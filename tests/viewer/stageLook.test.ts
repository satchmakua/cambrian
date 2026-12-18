import { describe, it, expect } from 'vitest';
import { groundFloraOf, PLANT_ROLES } from '../../src/engine/flora';
import { BIOME_COLOUR } from '../../src/sim/palette';
import {
  COVERING_GROUNDS,
  SCENE_FRAME,
  SCENE_GROUND,
  SCENE_LOOKS,
  STAGE_SCENES,
  coatColour,
  propsOf,
  stageSpecies,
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
  type BodyLook,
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
    expect(STAGE_SCENES).toHaveLength(11);
    expect(new Set(STAGE_SCENES).size).toBe(STAGE_SCENES.length);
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

describe("the breeder's set, a planet's every ground", () => {
  type Body = Pick<Traits, 'habitat' | 'locomotion' | 'flies' | 'glides'>;
  const walker: Body = {
    habitat: 'land',
    locomotion: 'walk',
    flies: false,
    glides: false,
  };
  /** a coat the colour of a ground (sRGB 0…1) */
  const like = (scene: keyof typeof SCENE_GROUND): [number, number, number] => {
    const c = BIOME_COLOUR[SCENE_GROUND[scene]];
    return [((c >> 16) & 255) / 255, ((c >> 8) & 255) / 255, (c & 255) / 255];
  };

  it('shows a body where it was bred for: by its covering, then its coat', () => {
    const at = (
      b: Body,
      covering: BodyLook['covering'],
      coat: [number, number, number],
    ): string => {
      const p = placeOf(b, { covering, coat });
      return p.wades ? `${p.scene}, wading` : p.scene;
    };
    // a furred walker on whichever cold ground its coat hides on
    expect(at(walker, 'fur', like('ice'))).toBe('ice');
    expect(at(walker, 'fur', like('tundra'))).toBe('tundra');
    expect(at(walker, 'fur', like('forest'))).toBe('forest');
    // scales in the heat, plates on bare rock, slime in the wet, crystal in a grove
    expect(at(walker, 'scales', like('desert'))).toBe('desert');
    expect(at(walker, 'plates', like('volcanic'))).toBe('volcanic');
    expect(at(walker, 'slime', like('marsh'))).toBe('marsh');
    expect(at(walker, 'crystal', [0.9, 0.2, 0.4])).toBe('alien');
    // water, air and both: the lake, the marsh, the meadow's sky, the jungle's
    const swimmer: Body = { ...walker, habitat: 'water', locomotion: 'swim' };
    expect(at(swimmer, 'scales', like('desert'))).toBe('meadow, wading');
    expect(at({ ...swimmer, habitat: 'amphibious' }, 'skin', like('forest'))).toBe(
      'marsh, wading',
    );
    const wader: Body = { ...walker, habitat: 'amphibious' };
    expect(at(wader, 'skin', like('forest'))).toBe('marsh');
    expect(at({ ...walker, flies: true }, 'feathers', like('desert'))).toBe('meadow');
    expect(at({ ...walker, glides: true }, 'fur', like('ice'))).toBe('jungle');
    // a coat matching none still lands on one of its covering's grounds
    for (const [covering, grounds] of Object.entries(COVERING_GROUNDS)) {
      const p = placeOf(walker, {
        covering: covering as keyof typeof COVERING_GROUNDS,
        coat: [0.5, 0.5, 0.5],
      });
      expect(grounds).toContain(p.scene);
    }
  });

  it("reads a coat's colour as the world's hunters do", () => {
    const red = coatColour({ hueA: 0, sat: 1, light: 0.5 });
    expect(red.map((v) => +v.toFixed(3))).toEqual([1, 0, 0]);
    const grey = coatColour({ hueA: 0.3, sat: 0, light: 0.4 });
    expect(grey.map((v) => +v.toFixed(3))).toEqual([0.4, 0.4, 0.4]);
    // (a hue past a turn is the same hue)
    expect(coatColour({ hueA: 1.25, sat: 0.6, light: 0.5 })).toEqual(
      coatColour({ hueA: 0.25, sat: 0.6, light: 0.5 }),
    );
  });

  it('gives every scene a floor of its own that wraps and lies flat', () => {
    const mean = (t: FloorTexels, ch: number): number => {
      let sum = 0;
      for (let i = 0; i < t.size * t.size; i++) sum += t.albedo[i * 4 + ch];
      return sum / (t.size * t.size);
    };
    const glowing = (t: FloorTexels): number => {
      let k = 0;
      for (let i = 0; i < t.size * t.size; i++) if (t.albedo[i * 4 + 3] < 128) k++;
      return k / (t.size * t.size);
    };
    for (const kind of STAGE_SCENES) {
      const a = floorTexels(kind, 64, 5);
      expect(floorTexels(kind, 64, 5).albedo).toEqual(a.albedo);
      expect(wraps(a)).toBe(true);
      for (let i = 0; i < a.size * a.size; i++)
        expect(a.normal[i * 4 + 2]).toBeGreaterThan(128);
      // (the alpha is light through leaves under a canopy, a glow where there is one)
      if (SCENE_FRAME[kind] !== 'canopy' && kind !== 'volcanic' && kind !== 'alien')
        expect(glowing(a)).toBe(0);
    }
    const t = (k: (typeof STAGE_SCENES)[number]): FloorTexels => floorTexels(k, 64, 5);
    // snow is bright and a little blue; sand warm; a volcanic field nearly black
    const ice = t('ice');
    expect(mean(ice, 0)).toBeGreaterThan(190);
    expect(mean(ice, 2)).toBeGreaterThan(mean(ice, 0));
    const sand = t('desert');
    expect(mean(sand, 0)).toBeGreaterThan(mean(sand, 1));
    expect(mean(sand, 1)).toBeGreaterThan(mean(sand, 2));
    expect(mean(t('volcanic'), 0)).toBeLessThan(60);
    // its cracks and a grove's veins glow, in thin lines, not all over
    for (const k of ['volcanic', 'alien'] as const) {
      expect(glowing(t(k))).toBeGreaterThan(0.005);
      expect(glowing(t(k))).toBeLessThan(0.15);
    }
    // the savanna's gold, the jungle's dark
    const gold = t('savanna');
    expect(mean(gold, 0)).toBeGreaterThan(mean(gold, 2) + 40);
    expect(mean(t('jungle'), 1)).toBeLessThan(mean(t('meadow'), 1));
  });

  it('stands plants and stones round the back, clear of the creature and lake', () => {
    for (const scene of STAGE_SCENES) {
      const props = propsOf(scene);
      expect(propsOf(scene)).toEqual(props);
      if (scene === 'forest' || scene === 'meadow') {
        expect(props).toHaveLength(0);
        continue;
      }
      expect(props.length).toBeGreaterThan(8);
      for (const p of props) {
        expect(Math.hypot(p.x, p.z)).toBeGreaterThanOrEqual(0.9);
        expect(offBehind(p.x, p.z)).toBeLessThanOrEqual(2.01);
        expect(p.scale).toBeGreaterThan(0);
        if (SCENE_FRAME[scene] === 'lake' && p.kind !== 'under') {
          const inLake = p.z < shoreZ(p.x) && p.z > farShoreZ(p.x);
          expect(inLake).toBe(false);
        }
      }
    }
    // trees stand back; the ice and the volcanic field are mostly stone
    for (const p of propsOf('jungle'))
      if (p.kind === 'tree') expect(Math.hypot(p.x, p.z)).toBeGreaterThanOrEqual(3);
    const stones = (s: (typeof STAGE_SCENES)[number]): number =>
      propsOf(s).filter((p) => p.kind === 'rock').length;
    expect(stones('volcanic')).toBeGreaterThan(propsOf('volcanic').length / 2);
    expect(stones('ice')).toBeGreaterThan(propsOf('ice').length / 2);
  });

  it("grows each scene's plants from its own ground's species", () => {
    const flora = groundFloraOf(7);
    for (const scene of STAGE_SCENES) {
      const ground = SCENE_GROUND[scene];
      for (const role of PLANT_ROLES) {
        const list = stageSpecies(flora, role, ground);
        expect(list.length).toBeGreaterThan(0);
        const own = flora[role].some((s) => s.grounds.includes(ground));
        for (const s of list) {
          if (own) expect(s.grounds).toContain(ground);
          else expect(s.grounds).toHaveLength(0);
        }
      }
    }
    // an alien grove's trees and a desert's cacti are their own
    const grove = stageSpecies(flora, 'tree', 'alien');
    expect(grove.every((s) => s.grounds.includes('alien'))).toBe(true);
    expect(stageSpecies(flora, 'under', 'desert').map((s) => s.plan)).toContain('cactus');
  });
});
