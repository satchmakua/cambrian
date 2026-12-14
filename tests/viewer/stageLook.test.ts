import { describe, it, expect } from 'vitest';
import {
  SCENE_LOOKS,
  SET_LOOKS,
  STAGE_SCENES,
  farShoreZ,
  fernsOf,
  floorTexels,
  groundTexels,
  lookOf,
  setOf,
  shoreZ,
  stonesOf,
  swims,
  trunksOf,
  type GroundTexels,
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
function shadeAt(t: GroundTexels, x: number, y: number): number {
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
function wraps(t: GroundTexels): boolean {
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
  it('a body is shown in its own habitat: water, air, or ground for the rest', () => {
    type Body = Pick<Traits, 'habitat' | 'locomotion'>;
    const body = (
      habitat: Body['habitat'],
      locomotion: Body['locomotion'],
      flies: boolean,
    ): string => setOf({ habitat, locomotion, flies });
    expect(body('water', 'drift', false)).toBe('water');
    expect(body('amphibious', 'swim', false)).toBe('water');
    expect(body('land', 'walk', true)).toBe('air');
    expect(body('land', 'walk', false)).toBe('ground');
    expect(body('amphibious', 'walk', false)).toBe('ground');
    // (a swimmer that could also fly is shown in the water, where it lives)
    expect(body('water', 'swim', true)).toBe('water');
    expect(swims({ habitat: 'land', locomotion: 'walk' })).toBe(false);
  });

  it('every floored look hazes before it is whole, round a pool of light', () => {
    const floored = [...Object.values(SET_LOOKS), SCENE_LOOKS.forest, SCENE_LOOKS.meadow];
    for (const look of floored) {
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

  it('the plain scene is the lights alone: no glow, no specks, no vignette', () => {
    const plain = SCENE_LOOKS.plain;
    expect(plain.bloom.strength).toBe(0);
    expect(plain.motes.count).toBe(0);
    expect(plain.vignette).toBe(0);
    expect(plain.key.dir[2]).toBeGreaterThan(0);
    expect(plain.rim.dir[2]).toBeLessThan(0);
  });

  it('every scene is offered; the desert goes by habitat, the rest look alike', () => {
    expect([...STAGE_SCENES].sort()).toEqual(['desert', 'forest', 'meadow', 'plain']);
    expect(lookOf('desert', 'water')).toBe(SET_LOOKS.water);
    expect(lookOf('desert', 'ground')).toBe(SET_LOOKS.ground);
    for (const set of ['ground', 'water', 'air'] as const) {
      expect(lookOf('forest', set)).toBe(SCENE_LOOKS.forest);
      expect(lookOf('meadow', set)).toBe(SCENE_LOOKS.meadow);
      expect(lookOf('plain', set)).toBe(SCENE_LOOKS.plain);
    }
  });

  it("the ground's tile is the same for the same seed, and wraps: its edges meet", () => {
    const a = groundTexels(64, 7);
    const b = groundTexels(64, 7);
    expect(a.albedo).toEqual(b.albedo);
    expect(a.normal).toEqual(b.normal);
    expect(groundTexels(64, 8).albedo).not.toEqual(a.albedo);
    expect(wraps(a)).toBe(true);
    // every normal points up out of the ground
    for (let i = 0; i < a.size * a.size; i++)
      expect(a.normal[i * 4 + 2]).toBeGreaterThan(128);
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

  it('no stone stands in front of the camera, near the creature, or on another', () => {
    const clear = 2.4;
    const stones = stonesOf(11, clear);
    expect(stones.length).toBeGreaterThanOrEqual(10);
    for (const s of stones) {
      expect(Math.hypot(s.x, s.z)).toBeGreaterThanOrEqual(clear);
      // within ±125° of straight behind (−Z): none in the quarter in front of the camera
      expect(offBehind(s.x, s.z)).toBeLessThanOrEqual(2.19);
    }
    for (let i = 0; i < stones.length; i++)
      for (let j = i + 1; j < stones.length; j++) {
        const a = stones[i];
        const b = stones[j];
        expect(Math.hypot(a.x - b.x, a.z - b.z)).toBeGreaterThanOrEqual(a.r + b.r);
      }
    expect(stonesOf(11, clear)).toEqual(stones);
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

  it('the post-processing follows the graphics level: none at Low, all at High', () => {
    expect(qualityOf(PRESETS.low).stagePost).toBe('off');
    expect(qualityOf(PRESETS.medium).stagePost).toBe('glow');
    expect(qualityOf(PRESETS.high).stagePost).toBe('full');
  });
});
