import { describe, it, expect } from 'vitest';
import {
  SCENE_LOOKS,
  STAGE_SCENES,
  LAKE_DEPTH,
  LAKE_LEVEL,
  WADING_SHORE,
  farShoreZ,
  fernsOf,
  floorTexels,
  placeOf,
  shoreZ,
  swims,
  trunksOf,
  wadingFloor,
  type FloorTexels,
} from '../../src/viewer/stageLook';
import { qualityOf, PRESETS } from '../../src/ui/settings';
import type { Traits } from '../../src/sim/traits';

/**
 * A tile's brightness at a texel.
 *
 * @param t - The tile.
 * @param x - Across.
 * @param y - Down.
 * @returns Its mean of red, green and blue.
 */
function shadeAt(t: FloorTexels, x: number, y: number): number {
  const i = (y * t.size + x) * 4;
  return (t.albedo[i] + t.albedo[i + 1] + t.albedo[i + 2]) / 3;
}

/**
 * Whether a tile wraps: across its seam, neighbours differ no more than neighbours
 * inside it do.
 *
 * @param t - The tile.
 * @returns It wraps.
 */
function wraps(t: FloorTexels): boolean {
  const n = t.size;
  let inside = 0;
  let seam = 0;
  for (let y = 0; y < n; y++) {
    inside += Math.abs(shadeAt(t, n / 2, y) - shadeAt(t, n / 2 - 1, y));
    seam += Math.abs(shadeAt(t, 0, y) - shadeAt(t, n - 1, y));
  }
  return seam < inside * 2.5 + n;
}

/**
 * How far a point on the floor is from straight behind the creature (−Z), in radians.
 *
 * @param x - Across.
 * @param z - Along.
 * @returns The angle off.
 */
function offBehind(x: number, z: number): number {
  return Math.abs(Math.atan2(x, -z));
}

describe("the breeder's set", () => {
  it('a walker of the land is shown in the forest, every other body by the lake', () => {
    type Body = Pick<Traits, 'habitat' | 'locomotion' | 'flies' | 'glides'>;
    const at = (
      habitat: Body['habitat'],
      locomotion: Body['locomotion'],
      flies = false,
      glides = false,
    ): string => {
      const p = placeOf({ habitat, locomotion, flies, glides });
      return p.wades ? `${p.scene}, wading` : p.scene;
    };
    expect(at('land', 'walk')).toBe('forest');
    expect(at('land', 'slither')).toBe('forest');
    expect(at('land', 'walk', true)).toBe('meadow');
    expect(at('land', 'walk', false, true)).toBe('meadow');
    expect(at('amphibious', 'walk')).toBe('meadow');
    expect(at('amphibious', 'slither')).toBe('meadow');
    expect(at('water', 'drift')).toBe('meadow, wading');
    expect(at('amphibious', 'swim')).toBe('meadow, wading');
    // (a swimmer that could also fly is shown in the water, where it lives)
    expect(at('water', 'swim', true)).toBe('meadow, wading');
    expect(swims({ habitat: 'land', locomotion: 'walk' })).toBe(false);
  });

  it('every look hazes before it is whole, round a pool of light', () => {
    expect([...STAGE_SCENES].sort()).toEqual(['forest', 'meadow']);
    for (const scene of STAGE_SCENES) {
      const look = SCENE_LOOKS[scene];
      expect(look.haze.near).toBeLessThan(look.haze.far);
      expect(look.ground.inner).toBeLessThan(look.ground.outer);
      expect(look.ground.dim).toBeGreaterThan(0);
      expect(look.ground.dim).toBeLessThan(1);
      // the key shines from the camera's side and the rim from behind
      expect(look.key.dir[2]).toBeGreaterThan(0);
      expect(look.rim.dir[2]).toBeLessThan(0);
      expect(look.camera.distance).toBeGreaterThan(1);
    }
  });

  it('the forest and meadow floors repeat by seed, wrap, and are mostly green', () => {
    for (const kind of ['forest', 'meadow'] as const) {
      const a = floorTexels(kind, 64, 5);
      expect(floorTexels(kind, 64, 5).albedo).toEqual(a.albedo);
      expect(floorTexels(kind, 64, 6).albedo).not.toEqual(a.albedo);
      expect(wraps(a)).toBe(true);
      for (let i = 0; i < a.size * a.size; i++)
        expect(a.normal[i * 4 + 2]).toBeGreaterThan(128);
      // more of it green than not
      let green = 0;
      for (let i = 0; i < a.size * a.size; i++) {
        const [r, g, b] = a.albedo.subarray(i * 4, i * 4 + 3);
        if (g > r && g > b) green++;
      }
      expect(green).toBeGreaterThan(a.size * a.size * 0.5);
    }
    // the forest's alpha is where the sun comes through its leaves: patches of both
    const forest = floorTexels('forest', 64, 5);
    let lit = 0;
    for (let i = 0; i < 64 * 64; i++) if (forest.albedo[i * 4 + 3] > 140) lit++;
    expect(lit).toBeGreaterThan(64 * 64 * 0.1);
    expect(lit).toBeLessThan(64 * 64 * 0.9);
    // the meadow's is whole
    const meadow = floorTexels('meadow', 64, 5);
    for (let i = 0; i < 64 * 64; i++) expect(meadow.albedo[i * 4 + 3]).toBe(255);
  });

  it("no trunk or fern stands in front of the camera or in the creature's way", () => {
    const trunks = trunksOf(23, 2.4);
    expect(trunks.length).toBeGreaterThanOrEqual(20);
    for (const t of trunks) {
      expect(Math.hypot(t.x, t.z)).toBeGreaterThanOrEqual(2.4);
      expect(offBehind(t.x, t.z)).toBeLessThanOrEqual(2.01);
    }
    for (let i = 0; i < trunks.length; i++)
      for (let j = i + 1; j < trunks.length; j++) {
        const a = trunks[i];
        const b = trunks[j];
        expect(Math.hypot(a.x - b.x, a.z - b.z)).toBeGreaterThanOrEqual(a.r + b.r);
      }
    expect(trunksOf(23, 2.4)).toEqual(trunks);
    const ferns = fernsOf(31, 1.1);
    expect(ferns.length).toBeGreaterThanOrEqual(12);
    for (const f of ferns) {
      expect(Math.hypot(f.x, f.z)).toBeGreaterThanOrEqual(1.1);
      expect(offBehind(f.x, f.z)).toBeLessThanOrEqual(2.06);
    }
    expect(fernsOf(31, 1.1)).toEqual(ferns);
  });

  it("the meadow's lake lies behind the creature, its far shore well beyond", () => {
    for (let x = -8; x <= 8; x += 0.25) {
      expect(shoreZ(x)).toBeLessThan(-1.8);
      expect(farShoreZ(x)).toBeLessThan(shoreZ(x) - 6);
    }
  });

  it('a swimmer rests in the lake, its bed below it, the shore out of its reach', () => {
    // a body 1 across, its underside at 0, of every height it may have
    for (const height of [0.2, 0.5, 1]) {
      const floor = wadingFloor(0, height, 1);
      // the water lies over its underside, but not over most of it
      expect(floor + LAKE_LEVEL).toBeGreaterThan(0);
      expect(floor + LAKE_LEVEL).toBeLessThan(height * 0.25);
      // (the lake's bed falls over the 0.55 past the shore, as stageShaders.ts has it)
      const bedAt = (x: number, z: number): number => {
        const k = Math.min(1, Math.max(0, (shoreZ(x, WADING_SHORE) - z) / 0.55));
        return floor - LAKE_DEPTH * k * k * (3 - 2 * k);
      };
      // below its underside over its footprint, however the set turns
      for (let x = -0.5; x <= 0.5; x += 0.05)
        for (let z = -0.5; z <= 0.5; z += 0.05)
          if (Math.hypot(x, z) <= 0.5) expect(bedAt(x, z)).toBeLessThan(0);
    }
  });

  it('the post-processing follows the graphics level: none at Low, all at High', () => {
    expect(qualityOf(PRESETS.low).stagePost).toBe('off');
    expect(qualityOf(PRESETS.medium).stagePost).toBe('glow');
    expect(qualityOf(PRESETS.high).stagePost).toBe('full');
  });
});
