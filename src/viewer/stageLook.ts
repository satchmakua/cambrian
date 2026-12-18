/**
 * The breeder's set: where its creature is shown. Not a void but a small piece of the
 * world it would live in. A walker that cannot fly stands on a forest floor in daylight:
 * moss and fallen leaves, ferns, trunks going back into a green haze. Every other body is
 * shown by a lake in the morning: a flier or a shore-dweller on the meadow's grass, a
 * swimmer in the shallows, the far shore's trees pale in the haze.
 *
 * A body known by more than its traits (its covering and its coat) is shown on the
 * ground it was bred for, one of the planet's kinds: a desert's dunes, the ice, a
 * volcanic field, an alien grove and the rest, each with its own floor, light, plants
 * and stones.
 *
 * The set is built in its own frame, with the camera on +Z looking back at the creature,
 * and turns with the camera's bearing (StageSet.tsx): as the camera goes round, the
 * creature turns on the spot, under a key light that stays in front of it and a cool rim
 * light that stays behind. So every look here is written once, as seen.
 *
 * Pure: where a body is shown, each scene's colours and lights, its floor's texels and
 * where its trees, ferns and shores lie, all tested without a browser. Colours are sRGB
 * hex strings, as three's `Color` reads them.
 */
import type { GroundFlora, GroundSpecies, PlantRole } from '../engine/flora';
import type { CoveringType } from '../engine/genome';
import type { PlantGenome } from '../engine/plant';
import { mulberry32 } from '../engine/rng';
import { BIOME_COLOUR } from '../sim/palette';
import type { Biome } from '../sim/terrain';
import type { Traits } from '../sim/traits';

/**
 * Whether a body swims on the stage: it lives in the water, or moves by swimming.
 *
 * @param t - The body's traits.
 * @returns True for a swimmer.
 */
export function swims(t: Pick<Traits, 'habitat' | 'locomotion'>): boolean {
  return t.habitat === 'water' || t.locomotion === 'swim';
}

/**
 * Where the stage is set: a forest floor, a lakeshore meadow, or one of the planet's
 * other kinds of ground.
 */
export type StageScene =
  | 'forest'
  | 'meadow'
  | 'jungle'
  | 'taiga'
  | 'marsh'
  | 'savanna'
  | 'tundra'
  | 'ice'
  | 'desert'
  | 'volcanic'
  | 'alien';

/** Every scene. */
export const STAGE_SCENES: readonly StageScene[] = [
  'forest',
  'meadow',
  'jungle',
  'taiga',
  'marsh',
  'savanna',
  'tundra',
  'ice',
  'desert',
  'volcanic',
  'alien',
];

/**
 * How a scene is built: under a canopy (trunks, ferns, light in patches), by a lake (the
 * meadow's grass and water), or open ground under the sky.
 */
export type SceneFrame = 'canopy' | 'lake' | 'open';

/** Each scene's frame. */
export const SCENE_FRAME: Record<StageScene, SceneFrame> = {
  forest: 'canopy',
  jungle: 'canopy',
  taiga: 'canopy',
  meadow: 'lake',
  marsh: 'lake',
  savanna: 'open',
  tundra: 'open',
  ice: 'open',
  desert: 'open',
  volcanic: 'open',
  alien: 'open',
};

/** The planet's ground each scene shows (its plants are that ground's). */
export const SCENE_GROUND: Record<StageScene, Biome> = {
  forest: 'wood',
  meadow: 'meadow',
  jungle: 'jungle',
  taiga: 'taiga',
  marsh: 'marsh',
  savanna: 'savanna',
  tundra: 'tundra',
  ice: 'ice',
  desert: 'desert',
  volcanic: 'volcanic',
  alien: 'alien',
};

/**
 * The grounds a walker of each covering may be bred for, the likeliest first: a coat of
 * fur for the cold, scales for the heat, plates for bare rock, slime for the wet.
 */
export const COVERING_GROUNDS: Record<CoveringType, readonly StageScene[]> = {
  fur: ['taiga', 'tundra', 'ice', 'forest'],
  feathers: ['savanna', 'meadow', 'tundra'],
  scales: ['desert', 'savanna', 'jungle'],
  plates: ['volcanic', 'desert', 'tundra'],
  chitin: ['jungle', 'forest', 'desert'],
  slime: ['marsh', 'jungle'],
  skin: ['forest', 'jungle', 'savanna', 'meadow'],
  crystal: ['alien'],
};

/** What else shows where a body was bred for: its covering, and its coat's colour. */
export interface BodyLook {
  covering: CoveringType;
  /** the coat's colour, sRGB, each 0…1 */
  coat: readonly [number, number, number];
}

/** Where a body is shown: its scene, and whether it is in the meadow's shallows. */
export interface StagePlace {
  scene: StageScene;
  /** it rests in the lake's shallows, the shore between it and the camera (a swimmer) */
  wades: boolean;
}

/**
 * Where a body is shown on the stage.
 *
 * Known only by its traits: one that walks on land and neither flies nor glides stands
 * on the forest floor; every other is shown in the meadow, a flier under open sky, a
 * shore-dweller on the grass by the lake, a swimmer in the lake's shallows.
 *
 * Known by its covering and coat too, it is shown where it was bred for: a swimmer of
 * open water in the meadow's lake and one that also walks in the marsh's; a flier in the
 * meadow, a glider in the jungle; a crystal body in an alien grove; any other walker on
 * whichever of its covering's grounds its coat would hide best on (the colour nearest
 * the ground's, as the world's hunters see it).
 *
 * @param t - The body's traits.
 * @param look - Its covering and coat, if known.
 * @returns Its place.
 */
export function placeOf(
  t: Pick<Traits, 'habitat' | 'locomotion' | 'flies' | 'glides'>,
  look?: BodyLook,
): StagePlace {
  if (!look) {
    if (swims(t)) return { scene: 'meadow', wades: true };
    const grounded = t.habitat === 'land' && !t.flies && !t.glides;
    return { scene: grounded ? 'forest' : 'meadow', wades: false };
  }
  if (swims(t)) return { scene: t.habitat === 'water' ? 'meadow' : 'marsh', wades: true };
  if (t.flies) return { scene: 'meadow', wades: false };
  if (t.glides) return { scene: 'jungle', wades: false };
  if (t.habitat === 'amphibious') return { scene: 'marsh', wades: false };
  const grounds = COVERING_GROUNDS[look.covering];
  let best = grounds[0];
  let near = Infinity;
  for (const g of grounds) {
    const c = BIOME_COLOUR[SCENE_GROUND[g]];
    const d = Math.hypot(
      ((c >> 16) & 255) / 255 - look.coat[0],
      ((c >> 8) & 255) / 255 - look.coat[1],
      (c & 255) / 255 - look.coat[2],
    );
    // (the likeliest ground wins a near tie)
    if (d < near - 0.02) {
      near = d;
      best = g;
    }
  }
  return { scene: best, wades: false };
}

/**
 * Where a plant is shown on the plant breeder's stage: on the ground its genes call for.
 * Anything that glows, or is of a plan not of the world we know, in an alien grove; a
 * leafless, charred thing on a volcanic field; a cactus, or a leafless thorned thing, in
 * the desert; a conifer in the boreal forest; a palm, a vine or a broad-leaved giant in
 * the jungle; a reed in the marsh; a fern or a fungus on the forest floor; a flat-topped
 * tree on the savanna; a low scrub that drops its leaves on the tundra; any other on the
 * lakeshore meadow.
 *
 * @param g - The plant's genes (only these are read).
 * @returns The scene.
 */
export function plantScene(
  g: Pick<
    PlantGenome,
    'plan' | 'glow' | 'leaf' | 'crown' | 'thorns' | 'bark' | 'stem' | 'deciduous'
  >,
): StageScene {
  const alien = g.plan === 'coil' || g.plan === 'spire' || g.plan === 'bladder';
  if (alien || g.glow > 0.35) return 'alien';
  const leafless = g.leaf.count === 0 && g.crown.fill < 0.05;
  if (leafless && g.bark.light < 0.12) return 'volcanic';
  if (g.plan === 'cactus' || (leafless && g.thorns.density > 0.4)) return 'desert';
  if (g.plan === 'conifer') return 'taiga';
  if (g.plan === 'palm' || g.plan === 'vine') return 'jungle';
  if (g.plan === 'reed') return 'marsh';
  if (g.plan === 'fern' || g.plan === 'fungus') return 'forest';
  if (g.crown.shape === 'umbrella') return 'savanna';
  if (g.leaf.shape === 'broad' && g.leaf.length > 1.2) return 'jungle';
  if (g.deciduous && g.stem.height < 1.2) return 'tundra';
  return 'meadow';
}

/**
 * the meadow's near shore, at the middle of the set (× the creature's size): behind it
 */
export const SHORE = -2.5;
/** the near shore about a swimmer: in front of it, between it and the camera */
export const WADING_SHORE = 0.6;
/** the lake's surface, under the meadow's floor (× the creature's size) */
export const LAKE_LEVEL = -0.06;
/**
 * how deep the lake's bed lies under the meadow's floor (× size), past the 0.55 beyond
 * the shore it falls over (stageShaders.ts has the same)
 */
export const LAKE_DEPTH = 0.24;
/** how deep a swimmer rests in the lake: the water over its underside, × its height */
export const WADING_DEPTH = 0.15;

/**
 * The meadow's floor about a swimmer, raised so that the lake's surface lies a little
 * over the creature's underside (and its bed below it).
 *
 * @param groundY - The creature's underside.
 * @param height - The creature's height.
 * @param size - The creature's size (its largest extent).
 * @returns The floor's height.
 */
export function wadingFloor(groundY: number, height: number, size: number): number {
  return groundY + WADING_DEPTH * height - LAKE_LEVEL * size;
}


/**
 * A light of the set's rig: where it shines from (in the set's frame), its colour, and
 * how bright.
 */
export interface SetLight {
  /**
   * from the creature's middle toward the light, in the set's frame (camera on +Z); need
   * not be unit length
   */
  dir: readonly [number, number, number];
  color: string;
  intensity: number;
}

/**
 * How a set looks and is lit, as seen from the camera's side (the set's frame: camera on
 * +Z, up +Y).
 */
export interface SetLook {
  sky: {
    /** straight up */
    zenith: string;
    /** at the horizon (and the haze the ground fades into) */
    horizon: string;
    /** below the horizon, where no ground reaches */
    below: string;
    /**
     * a glow low on the horizon (where the sun is, or light through the trees)
     */
    glow: string;
    /** the glow's bearing on the ground plane, (x, z) in the set's frame */
    glowAt: readonly [number, number];
    /** how tightly the glow gathers about its bearing (a power: higher is narrower) */
    glowTight: number;
    /** how quickly it fades upward from the horizon */
    glowFall: number;
    /** the sky's brightness, × (a bright day's sky is brighter than white) */
    bright?: number;
  };
  /**
   * the haze the ground fades into: none nearer than `near`, all of it by `far` (× the
   * creature's size)
   */
  haze: { near: number; far: number };
  ground: {
    /** what the floor's texels are multiplied by (in sRGB) */
    tint: string;
    /**
     * the pool of light the creature stands in: full to `inner`, gone by `outer` (× its
     * size)
     */
    inner: number;
    outer: number;
    /** the key light's share outside the pool */
    dim: number;
    /** one tile of the ground's texture, × the creature's size */
    tile: number;
  };
  key: SetLight;
  rim: SetLight;
  /** the sky's light from above and the ground's from below */
  hemi: { sky: string; ground: string; intensity: number };
  ambient: number;
  /**
   * the camera's height above the creature's middle (radians) and its distance (× the
   * creature's size)
   */
  camera: { elevation: number; distance: number };
  /** specks drifting in the light (dust, spores, marine snow) */
  motes: { count: number; color: string; size: number; opacity: number };
  /**
   * bloom: only what is brighter than the threshold (a glowing eye, a wet glint) spreads
   */
  bloom: { strength: number; radius: number; threshold: number };
  /**
   * the grade, in display terms: shadows and highlights tinted, saturation and contrast
   */
  grade: {
    shadows: readonly [number, number, number];
    highlights: readonly [number, number, number];
    saturation: number;
    contrast: number;
  };
  /** how dark the frame's edges go (0…1) */
  vignette: number;
}

/**
 * A floor's texture, one tile of it: colour (sRGB) and the surface's slope, as RGBA
 * texels a row at a time.
 */
export interface FloorTexels {
  size: number;
  /** moss, leaves or grass: sRGB (alpha: as `floorTexels` gives it) */
  albedo: Uint8Array;
  /**
   * the surface's normal, tangent-space (x along the tile's u, y along v, z up), packed
   * 0…255
   */
  normal: Uint8Array;
}

/**
 * The breeder stage's post-processing, by graphics level: none, bloom and a grade, or
 * those and crease shading too.
 */
export type PostLevel = 'off' | 'glow' | 'full';

/** the two scenes every other is varied from */
const BASE_LOOKS: Record<'forest' | 'meadow', SetLook> = {
  forest: {
    sky: {
      zenith: '#1f2e1b',
      horizon: '#7b9772',
      below: '#3b4630',
      glow: '#b9cf8e',
      glowAt: [0.3, -1],
      glowTight: 2,
      glowFall: 3,
    },
    haze: { near: 2.2, far: 12 },
    ground: { tint: '#ffffff', inner: 1.3, outer: 3.6, dim: 0.5, tile: 1.7 },
    key: { dir: [-0.3, 1.7, 0.55], color: '#fff2d8', intensity: 2.0 },
    rim: { dir: [0.7, 0.8, -1], color: '#c4e0b0', intensity: 1.3 },
    hemi: { sky: '#a9c896', ground: '#4b4226', intensity: 0.6 },
    ambient: 0.12,
    camera: { elevation: 0.24, distance: 1.38 },
    motes: { count: 70, color: '#f2ecbe', size: 0.006, opacity: 0.32 },
    bloom: { strength: 0.3, radius: 0.45, threshold: 0.92 },
    grade: {
      shadows: [0.94, 1.02, 1.0],
      highlights: [1.04, 1.02, 0.94],
      saturation: 1.0,
      contrast: 1.05,
    },
    vignette: 0.45,
  },
  meadow: {
    sky: {
      zenith: '#4a82c4',
      horizon: '#9dbfe0',
      below: '#7d8b6a',
      glow: '#ffe6bd',
      glowAt: [-1, -0.25],
      glowTight: 3,
      glowFall: 2.5,
      bright: 1.5,
    },
    haze: { near: 4, far: 28 },
    ground: { tint: '#ffffff', inner: 2.2, outer: 7, dim: 0.8, tile: 1.4 },
    key: { dir: [-0.62, 0.62, 0.62], color: '#fff0da', intensity: 2.1 },
    rim: { dir: [0.8, 0.7, -1], color: '#d2e4ff', intensity: 1.2 },
    hemi: { sky: '#bcd6f2', ground: '#5c6c3a', intensity: 0.62 },
    ambient: 0.14,
    camera: { elevation: 0.24, distance: 1.38 },
    motes: { count: 26, color: '#fff8dc', size: 0.005, opacity: 0.22 },
    bloom: { strength: 0.26, radius: 0.4, threshold: 0.94 },
    grade: {
      shadows: [0.96, 1.0, 1.04],
      highlights: [1.03, 1.01, 0.96],
      saturation: 1.02,
      contrast: 1.03,
    },
    vignette: 0.32,
  },
};

/** A look's parts to change: each part merged over the base's. */
interface LookChange {
  sky?: Partial<SetLook['sky']>;
  haze?: Partial<SetLook['haze']>;
  ground?: Partial<SetLook['ground']>;
  key?: Partial<SetLight>;
  rim?: Partial<SetLight>;
  hemi?: Partial<SetLook['hemi']>;
  ambient?: number;
  motes?: Partial<SetLook['motes']>;
  bloom?: Partial<SetLook['bloom']>;
  grade?: Partial<SetLook['grade']>;
  vignette?: number;
}

/**
 * A look varied from another.
 *
 * @param base - The look varied.
 * @param o - What changes.
 * @returns The new look.
 */
function varied(base: SetLook, o: LookChange): SetLook {
  return {
    sky: { ...base.sky, ...o.sky },
    haze: { ...base.haze, ...o.haze },
    ground: { ...base.ground, ...o.ground },
    key: { ...base.key, ...o.key },
    rim: { ...base.rim, ...o.rim },
    hemi: { ...base.hemi, ...o.hemi },
    ambient: o.ambient ?? base.ambient,
    camera: base.camera,
    motes: { ...base.motes, ...o.motes },
    bloom: { ...base.bloom, ...o.bloom },
    grade: { ...base.grade, ...o.grade },
    vignette: o.vignette ?? base.vignette,
  };
}

const { forest: FOREST, meadow: MEADOW } = BASE_LOOKS;

/**
 * Each scene's look, the same for every body shown in it.
 *
 * - the forest floor in daylight: moss and leaf litter, light through the canopy in
 *   patches, the far trunks lost in a green haze;
 * - the meadow: a lakeshore in the morning, the far shore pale in the haze;
 * - the jungle: darker and closer, the haze thick and green, spores in the air;
 * - the boreal forest: a grey-blue light through the needles, a cool haze;
 * - the marsh: a pale overcast morning, mist low over the water;
 * - the savanna: a low gold sun, dust in it;
 * - the tundra: a low sun across a wide grey land;
 * - the ice: a blue sky over snow, glare, snow-glitter in the air;
 * - a desert: a high white sun, the horizon hot and pale;
 * - a volcanic field: an ash-dark sky, a red glow behind, embers rising;
 * - an alien grove: a violet dusk, a cold green light, spores drifting aglow.
 */
export const SCENE_LOOKS: Record<StageScene, SetLook> = {
  forest: FOREST,
  meadow: MEADOW,
  jungle: varied(FOREST, {
    sky: { zenith: '#101c12', horizon: '#4d6b45', below: '#22301c', glow: '#9fbf6a' },
    haze: { near: 1.6, far: 9 },
    ground: { dim: 0.42 },
    key: { color: '#ffeccc', intensity: 1.7 },
    hemi: { sky: '#7fa36c', ground: '#2c2a16', intensity: 0.5 },
    motes: { count: 110, color: '#d8e8a0', opacity: 0.28 },
    grade: { saturation: 1.08, contrast: 1.08 },
    vignette: 0.55,
  }),
  taiga: varied(FOREST, {
    sky: { zenith: '#2a3340', horizon: '#8a9aa0', below: '#3a4036', glow: '#d8dcc8' },
    haze: { near: 2.4, far: 13 },
    key: { color: '#f4ecdc', intensity: 1.8 },
    rim: { color: '#c8d8e8' },
    hemi: { sky: '#b0bcc4', ground: '#4a3a26' },
    motes: { count: 40, color: '#eef0e8' },
    grade: { shadows: [0.94, 0.99, 1.05], saturation: 0.9 },
  }),
  marsh: varied(MEADOW, {
    sky: {
      zenith: '#5e6f78',
      horizon: '#aab4a8',
      below: '#5c6448',
      glow: '#e8e0c0',
      bright: 1.2,
    },
    haze: { near: 2.5, far: 16 },
    key: { color: '#f4ecd8', intensity: 1.7 },
    hemi: { sky: '#b8c4bc', ground: '#4c5430' },
    motes: { count: 60, color: '#f0f0e0', size: 0.006, opacity: 0.2 },
    grade: { saturation: 0.88 },
  }),
  savanna: varied(MEADOW, {
    sky: {
      zenith: '#5a8ac0',
      horizon: '#e8d4a8',
      below: '#9a8050',
      glow: '#ffd890',
      glowAt: [-1, -0.2],
      glowTight: 2.5,
      bright: 1.6,
    },
    haze: { near: 5, far: 28 },
    key: { dir: [-0.75, 0.5, 0.55], color: '#ffe2b0', intensity: 2.3 },
    rim: { color: '#ffe0c0' },
    hemi: { sky: '#d0dcec', ground: '#8a6a38' },
    motes: { count: 30, color: '#f8e4a8' },
    grade: { highlights: [1.06, 1.0, 0.9], saturation: 1.05 },
  }),
  tundra: varied(MEADOW, {
    sky: {
      zenith: '#5d7896',
      horizon: '#c3ccd0',
      below: '#77786a',
      glow: '#f2e4c8',
      glowAt: [-1, -0.3],
      bright: 1.4,
    },
    haze: { near: 4, far: 26 },
    ground: { dim: 0.75, tile: 1.5 },
    key: { dir: [-0.7, 0.45, 0.6], color: '#ffe6c8', intensity: 2.0 },
    rim: { color: '#d4e2f4' },
    hemi: { sky: '#c8d4e0', ground: '#6a6650' },
    motes: { count: 20 },
    grade: { saturation: 0.85 },
  }),
  ice: varied(MEADOW, {
    sky: {
      zenith: '#3f6fae',
      horizon: '#cfe0f0',
      below: '#b8c8d8',
      glow: '#fff4e0',
      bright: 1.7,
    },
    haze: { near: 5, far: 30 },
    key: { color: '#fff6ea', intensity: 2.2 },
    rim: { color: '#c4dcff', intensity: 1.4 },
    hemi: { sky: '#d4e4f8', ground: '#a8b8cc', intensity: 0.75 },
    motes: { count: 50, color: '#ffffff', size: 0.004, opacity: 0.35 },
    bloom: { strength: 0.32, threshold: 0.88 },
    grade: {
      shadows: [0.92, 0.98, 1.08],
      highlights: [1.02, 1.02, 1.0],
      saturation: 0.9,
      contrast: 1.04,
    },
  }),
  desert: varied(MEADOW, {
    sky: {
      zenith: '#4f86c2',
      horizon: '#e6d6b8',
      below: '#b89a70',
      glow: '#fff0d0',
      glowAt: [-0.6, -1],
      bright: 1.7,
    },
    haze: { near: 4, far: 24 },
    key: { dir: [-0.4, 1.2, 0.5], color: '#fff4e0', intensity: 2.5 },
    rim: { color: '#ffe8c8', intensity: 1.0 },
    hemi: { sky: '#d8e0ec', ground: '#a07a4c', intensity: 0.7 },
    motes: { count: 30, color: '#f0dcb0' },
    grade: { highlights: [1.05, 1.01, 0.93], contrast: 1.06 },
    vignette: 0.3,
  }),
  volcanic: varied(MEADOW, {
    sky: {
      zenith: '#2a2628',
      horizon: '#6a5a52',
      below: '#2a2220',
      glow: '#ff7a3a',
      glowAt: [0.5, -1],
      glowTight: 2,
      glowFall: 3,
      bright: 1.0,
    },
    haze: { near: 2.5, far: 14 },
    ground: { dim: 0.5, tile: 2.6 },
    key: { dir: [-0.3, 1.4, 0.5], color: '#ffd8b8', intensity: 1.6 },
    rim: { color: '#ff8a50', intensity: 1.6 },
    hemi: { sky: '#7a6e6a', ground: '#5a2a18', intensity: 0.55 },
    motes: { count: 80, color: '#ff9a50', size: 0.005, opacity: 0.5 },
    bloom: { strength: 0.4, threshold: 0.8 },
    grade: {
      shadows: [1.0, 0.96, 0.94],
      highlights: [1.06, 0.98, 0.9],
      saturation: 0.9,
      contrast: 1.1,
    },
    vignette: 0.5,
  }),
  alien: varied(MEADOW, {
    sky: {
      zenith: '#1c1430',
      horizon: '#5a4a78',
      below: '#2a2038',
      glow: '#9ae8d0',
      glowTight: 2.5,
      bright: 1.0,
    },
    haze: { near: 2.2, far: 12 },
    ground: { tile: 2.6 },
    key: { dir: [-0.3, 1.5, 0.6], color: '#e8dcff', intensity: 1.5 },
    rim: { color: '#7af0d8', intensity: 1.6 },
    hemi: { sky: '#8a7ab0', ground: '#2a4a44', intensity: 0.6 },
    motes: { count: 90, color: '#a8ffe0', size: 0.006, opacity: 0.45 },
    bloom: { strength: 0.45, threshold: 0.82 },
    grade: {
      shadows: [1.0, 0.95, 1.08],
      highlights: [1.0, 1.04, 1.02],
      saturation: 1.05,
      contrast: 1.08,
    },
    vignette: 0.5,
  }),
};

/** the light a volcanic field's cracks and an alien grove's veins give (linear) */
export const STAGE_GLOW: Record<'volcanic' | 'alien', readonly [number, number, number]> =
  {
  volcanic: [0.8, 0.13, 0.02],
  alien: [0.16, 0.6, 0.48],
};

/** each floor's marks (leaves, flowers, stones…): cells a side of the tile */
const MARKS: Record<StageScene, number> = {
  forest: 28,
  meadow: 40,
  jungle: 16,
  taiga: 60,
  marsh: 40,
  savanna: 40,
  tundra: 22,
  ice: 40,
  desert: 26,
  volcanic: 30,
  alien: 34,
};

/** A texel of a floor: its colour (0…255 sRGB), relief, and glow (0…1). */
interface Texel {
  r: number;
  g: number;
  b: number;
  h: number;
  glow: number;
}

/**
 * A texel of every floor but the forest's and the meadow's.
 *
 * @param kind - Which floor.
 * @param broad - Broad noise there (0…1).
 * @param fine - Fine noise there.
 * @param lump - Middling noise there.
 * @param mark - The mark there: its height (0 none), hue (0…4) and draw (0…1).
 * @param at - Noise of the given lattice there (0 broadest … 4 finest).
 * @returns The texel.
 */
function strangeFloor(
  kind: Exclude<StageScene, 'forest' | 'meadow'>,
  broad: number,
  fine: number,
  lump: number,
  mark: { h: number; hue: number; keep: number },
  at: (lattice: number) => number,
): Texel {
  const mix = (a: number, b: number, k: number): number => a + (b - a) * k;
  const cut = (lo: number, hi: number, v: number): number =>
    Math.min(1, Math.max(0, (v - lo) / (hi - lo)));
  const f = fine - 0.5;
  const out: Texel = { r: 0, g: 0, b: 0, h: 0, glow: 0 };
  const paint = (c: readonly number[], k: number): void => {
    out.r = mix(out.r, c[0], k);
    out.g = mix(out.g, c[1], k);
    out.b = mix(out.b, c[2], k);
  };
  // a thin line where a noise crosses its middle: a crack, a vein
  const line = (v: number, w: number): number => 1 - cut(0, w, Math.abs(v - 0.5));
  switch (kind) {
    case 'jungle': {
      // near-black wet litter, dark moss, broad dead leaves lying flat
      paint([30 + f * 14, 26 + f * 12, 16 + f * 8], 1);
      paint([38 + fine * 30, 62 + fine * 34, 22 + fine * 10], cut(0.42, 0.7, broad));
      if (mark.h > 0 && mark.keep < 0.5) {
        const leaf = [
          [70, 52, 26],
          [58, 64, 28],
          [84, 60, 30],
          [46, 40, 22],
          [76, 72, 34],
        ][mark.hue];
        paint(leaf, Math.min(1, mark.h * 3));
        out.h += mark.h * 0.15;
      }
      break;
    }
    case 'taiga': {
      // fallen needles, rust-brown, and mats of grey-green moss
      paint([92 + f * 30, 54 + f * 18, 30 + f * 10], 1);
      const moss = cut(0.5, 0.72, broad) * 0.85;
      paint([84 + fine * 30, 96 + fine * 30, 62 + fine * 14], moss);
      if (mark.h > 0 && mark.keep < 0.7) {
        paint([66, 38, 22], Math.min(1, mark.h * 2) * 0.7);
      }
      out.h += fine * 0.1;
      break;
    }
    case 'marsh': {
      // wet dark grass, black mud between, sedge gone yellow in patches
      paint([46 + broad * 24 + f * 20, 66 + broad * 26 + f * 24, 34 + f * 10], 1);
      paint([36, 34, 24], cut(0.6, 0.75, lump) * 0.8);
      paint([132, 124, 66], cut(0.68, 0.85, broad) * 0.5);
      break;
    }
    case 'savanna': {
      // dry gold grass, greener where it holds water, red earth bare in patches
      paint([172 + f * 30, 144 + f * 26, 78 + f * 14], 1);
      paint([122, 124, 62], cut(0.55, 0.8, broad) * 0.6);
      paint([150, 84, 50], cut(0.66, 0.8, lump) * 0.7);
      out.h += fine * 0.12;
      break;
    }
    case 'tundra': {
      // low brown-green growth, pale lichen, rust, grey stones
      paint([96 + f * 24, 94 + f * 22, 66 + f * 14], 1);
      paint([150, 150, 124], cut(0.5, 0.8, at(2)) * 0.45);
      paint([120, 72, 48], cut(0.62, 0.85, at(1)) * 0.35);
      if (mark.h > 0 && mark.keep < 0.4) {
        const grey = 104 + mark.hue * 12;
        paint([grey, grey, grey - 6], Math.min(1, mark.h * 4));
        out.h += mark.h * 0.4;
      }
      break;
    }
    case 'ice': {
      // snow, blue in its hollows, its crust a little rough
      const hollow = cut(0.35, 0.65, broad);
      paint([228 + f * 16, 234 + f * 14, 244 + f * 8], 1);
      paint([176, 200, 234], (1 - hollow) * 0.55);
      out.h += broad * 0.6 + fine * 0.08;
      break;
    }
    case 'desert': {
      // sand in ripples (across the tile, so they wrap), a few pebbles
      const ripple = 0.5 + 0.5 * Math.sin((lump * 2 + broad * 3) * Math.PI * 2);
      paint([204 + f * 18, 164 + f * 16, 112 + f * 12], 1);
      paint([176, 136, 92], (1 - ripple) * 0.35);
      out.h += ripple * 0.18;
      if (mark.h > 0 && mark.keep < 0.18) {
        paint([132 + mark.hue * 8, 98, 70], Math.min(1, mark.h * 4));
        out.h += mark.h * 0.3;
      }
      break;
    }
    case 'volcanic': {
      // black rock, grey ash drifted over it, a few cracks of lava where the ash is thin
      const ash = cut(0.6, 0.78, broad);
      paint([20 + f * 16, 18 + f * 14, 17 + f * 12], 1);
      paint([92 + f * 20, 88 + f * 18, 84 + f * 16], ash);
      const crack = line(at(2), 0.026) * (1 - ash) * cut(0.56, 0.7, at(1));
      paint([90, 22, 8], crack);
      out.glow = crack;
      out.h += (1 - ash) * fine * 0.5 - crack * 0.4;
      break;
    }
    case 'alien': {
      // a bruised floor, violet and dark, veins and spores that glow
      paint([52 + f * 20, 36 + f * 16, 64 + f * 22], 1);
      paint([30, 58, 60], cut(0.55, 0.8, broad) * 0.6);
      const vein = line(at(2), 0.024) * cut(0.5, 0.66, at(0));
      const spore = mark.h > 0 && mark.keep < 0.1 ? Math.min(1, mark.h * 3) : 0;
      const g = Math.max(vein, spore);
      paint([90, 220, 190], g * 0.6);
      out.glow = g;
      out.h += fine * 0.15 + spore * 0.2;
      break;
    }
  }
  return out;
}

/**
 * One tile of a scene's floor. It tiles, and the same size and seed give the same
 * texels.
 *
 * - the forest's moss and fallen leaves; the jungle's dark litter and broad dead leaves;
 *   the boreal forest's rust of needles and moss;
 * - the meadow's grass in patches with a few flowers; the marsh's wet, darker grass;
 *   the savanna's gold grass and red earth;
 * - the tundra's lichen, rust and stones; the ice's snow, blue in its hollows;
 * - a desert's sand in ripples, a few pebbles;
 * - a volcanic field's black rock and ash, cracks of lava in it;
 * - an alien grove's bruised floor, veins and spores in it.
 *
 * Its alpha: under a canopy, a pattern of light through leaves (read at another scale
 * for the sun's patches on the ground); on a volcanic field or in an alien grove, where
 * the floor glows (255 none, 0 most); elsewhere whole.
 *
 * @param kind - Which floor.
 * @param size - Texels a side (a power of two, 16 or more).
 * @param seed - The seed.
 * @returns The texels.
 */
export function floorTexels(kind: StageScene, size = 256, seed = 5): FloorTexels {
  const n = size;
  const rnd = mulberry32(seed);
  const lattices = [4, 8, 16, 32, 64].map((p) => ({
    p,
    v: Float32Array.from({ length: p * p }, () => rnd()),
  }));
  const noise = (x: number, y: number, l: { p: number; v: Float32Array }): number => {
    const fx = (x / n) * l.p;
    const fy = (y / n) * l.p;
    const x0 = Math.floor(fx);
    const y0 = Math.floor(fy);
    const sx = (fx - x0) * (fx - x0) * (3 - 2 * (fx - x0));
    const sy = (fy - y0) * (fy - y0) * (3 - 2 * (fy - y0));
    const at = (i: number, j: number): number =>
      l.v[(((j % l.p) + l.p) % l.p) * l.p + (((i % l.p) + l.p) % l.p)];
    const a = at(x0, y0) + (at(x0 + 1, y0) - at(x0, y0)) * sx;
    const b = at(x0, y0 + 1) + (at(x0 + 1, y0 + 1) - at(x0, y0 + 1)) * sx;
    return a + (b - a) * sy;
  };
  // leaves, flowers, needles, stones or spores: one to a cell of a grid that wraps
  const G = MARKS[kind];
  const long = kind === 'forest' || kind === 'jungle' || kind === 'taiga';
  const LEAF = [
    [108, 78, 46],
    [124, 90, 52],
    [92, 64, 40],
    [78, 56, 36],
    [116, 96, 60],
  ];
  const FLOWER = [
    [236, 232, 214],
    [238, 204, 90],
    [196, 170, 220],
  ];
  const marks = Array.from({ length: G * G }, () => ({
    x: rnd(),
    y: rnd(),
    turn: rnd() * Math.PI,
    len: 0.3 + rnd() * 0.3,
    wide: 0.14 + rnd() * 0.12,
    hue: Math.floor(rnd() * 5),
    keep: rnd(),
  }));
  const markAt = (x: number, y: number): { h: number; hue: number; keep: number } => {
    const gx = (x / n) * G;
    const gy = (y / n) * G;
    const cx = Math.floor(gx);
    const cy = Math.floor(gy);
    let h = 0;
    let hue = 0;
    let keep = 1;
    for (let j = -1; j <= 1; j++)
      for (let i = -1; i <= 1; i++) {
        const m = marks[((((cy + j) % G) + G) % G) * G + ((((cx + i) % G) + G) % G)];
        const dx = gx - (cx + i + m.x);
        const dy = gy - (cy + j + m.y);
        const u = (dx * Math.cos(m.turn) + dy * Math.sin(m.turn)) / m.len;
        const v = (-dx * Math.sin(m.turn) + dy * Math.cos(m.turn)) / m.wide;
        const d = long ? u * u + v * v : (dx * dx + dy * dy) / 0.012;
        if (d < 1 && 1 - d > h) {
          h = 1 - d;
          hue = m.hue;
          keep = m.keep;
        }
      }
    return { h, hue, keep };
  };
  const albedo = new Uint8Array(n * n * 4);
  const height = new Float32Array(n * n);
  const glowAt = new Float32Array(n * n);
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const i = y * n + x;
      const broad = noise(x, y, lattices[0]) * 0.6 + noise(x, y, lattices[1]) * 0.4;
      const fine = noise(x, y, lattices[3]) * 0.5 + noise(x, y, lattices[4]) * 0.5;
      const lump = noise(x, y, lattices[2]);
      let r: number;
      let g: number;
      let b: number;
      let h = lump * 0.4 + fine * 0.25;
      if (kind === 'forest') {
        // dark damp soil, moss over most of it, fallen leaves lying in the hollows
        const moss = Math.min(1, Math.max(0, (broad - 0.36) * 3.2));
        r = 54 + (fine - 0.5) * 18;
        g = 42 + (fine - 0.5) * 16;
        b = 30 + (fine - 0.5) * 12;
        const mr = 70 + fine * 52;
        const mg = 92 + fine * 54;
        const mb = 34 + fine * 18;
        r += (mr - r) * moss;
        g += (mg - g) * moss;
        b += (mb - b) * moss;
        h += moss * fine * 0.35;
        const leaf = markAt(x, y);
        // (more of them where the moss is thin)
        if (leaf.h > 0 && leaf.keep < 0.12 + (1 - moss) * 0.55) {
          const c = LEAF[leaf.hue];
          const s = Math.min(1, leaf.h * 3);
          // (a darker vein down its middle)
          const vein = leaf.h > 0.9 ? 0.82 : 1;
          r += (c[0] * vein - r) * s;
          g += (c[1] * vein - g) * s;
          b += (c[2] * vein - b) * s;
          h += leaf.h * 0.12;
        }
      } else if (kind !== 'meadow') {
        const c = strangeFloor(kind, broad, fine, lump, markAt(x, y), (l) =>
          noise(x, y, lattices[l]),
        );
        r = c.r;
        g = c.g;
        b = c.b;
        h += c.h;
        glowAt[i] = c.glow;
      } else {
        // grass in patches, lusher and yellower, a few flowers in the grass
        const lush = broad;
        r = 62 + lush * 40 + (fine - 0.5) * 26;
        g = 92 + lush * 34 + (fine - 0.5) * 30;
        b = 34 + lush * 10 + (fine - 0.5) * 12;
        const dry = Math.max(0, lump - 0.62) * 2.2;
        r += (150 - r) * dry * 0.5;
        g += (140 - g) * dry * 0.5;
        b += (76 - b) * dry * 0.5;
        const f = markAt(x, y);
        if (f.h > 0 && f.hue < 3 && f.keep < 0.3 && lump > 0.5) {
          const c = FLOWER[f.hue];
          const s = Math.min(1, f.h * 2.5);
          r += (c[0] - r) * s;
          g += (c[1] - g) * s;
          b += (c[2] - b) * s;
        }
      }
      height[i] = h;
      albedo[i * 4] = Math.round(Math.min(255, Math.max(0, r)));
      albedo[i * 4 + 1] = Math.round(Math.min(255, Math.max(0, g)));
      albedo[i * 4 + 2] = Math.round(Math.min(255, Math.max(0, b)));
      // (the forest's light through leaves: broad blots, smooth so it can be cut sharp or
      // soft)
      const dapple = noise(x, y, lattices[1]) * 0.55 + noise(x, y, lattices[2]) * 0.45;
      albedo[i * 4 + 3] =
        SCENE_FRAME[kind] === 'canopy'
          ? Math.round(dapple * 255)
          : Math.round((1 - Math.min(1, glowAt[i])) * 255);
    }
  const normal = new Uint8Array(n * n * 4);
  const k = n / 40;
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const hx = height[y * n + ((x + 1) % n)] - height[y * n + ((x + n - 1) % n)];
      const hy = height[((y + 1) % n) * n + x] - height[((y + n - 1) % n) * n + x];
      const nx = -hx * k;
      const ny = -hy * k;
      const len = Math.hypot(nx, ny, 1);
      const i = (y * n + x) * 4;
      normal[i] = Math.round(((nx / len) * 0.5 + 0.5) * 255);
      normal[i + 1] = Math.round(((ny / len) * 0.5 + 0.5) * 255);
      normal[i + 2] = Math.round(((1 / len) * 0.5 + 0.5) * 255);
      normal[i + 3] = 255;
    }
  return { size: n, albedo, normal };
}

/**
 * A tree trunk of the forest: where it stands, how thick, how it leans. × the creature's
 * size.
 */
export interface Trunk {
  x: number;
  z: number;
  /** its radius at breast height */
  r: number;
  /** its lean from upright, toward (x, z) of `leanTo` (radians) */
  lean: number;
  leanTo: number;
  seed: number;
}

/**
 * The forest's trunks: a few close behind and beside the creature, more further back, the
 * furthest lost in the haze. None in the quarter in front of the camera, none within
 * `clear`.
 *
 * @param seed - The seed.
 * @param clear - The open floor left about the creature, × its size.
 * @returns The trunks.
 */
export function trunksOf(seed = 23, clear = 2.4): Trunk[] {
  const rnd = mulberry32(seed);
  const out: Trunk[] = [];
  const bands = [
    { count: 4, near: clear, far: clear + 3, r: [0.16, 0.3] },
    { count: 9, near: clear + 3, far: 9.5, r: [0.2, 0.42] },
    { count: 14, near: 9.5, far: 15, r: [0.25, 0.55] },
  ];
  for (const band of bands) {
    let placed = 0;
    for (let tries = 0; placed < band.count && tries < 600; tries++) {
      const bearing = Math.PI + (rnd() * 2 - 1) * 2.0;
      const dist = band.near + rnd() * (band.far - band.near);
      const x = Math.sin(bearing) * dist;
      const z = Math.cos(bearing) * dist;
      const r = band.r[0] + rnd() * (band.r[1] - band.r[0]);
      if (out.some((t) => Math.hypot(t.x - x, t.z - z) < (t.r + r) * 4)) continue;
      const lean = rnd() * 0.08;
      out.push({ x, z, r, lean, leanTo: rnd() * Math.PI * 2, seed: rnd() * 1e6 });
      placed++;
    }
  }
  return out;
}

/**
 * A fern on the forest floor: where it grows, how big, how turned. × the creature's size.
 */
export interface Fern {
  x: number;
  z: number;
  scale: number;
  turn: number;
  seed: number;
}

/**
 * The ferns about the forest's floor, round the back and the sides, none in front of the
 * camera or within `clear` of the creature's middle.
 *
 * @param seed - The seed.
 * @param clear - The open floor left about the creature, × its size.
 * @returns The ferns.
 */
export function fernsOf(seed = 31, clear = 1.1): Fern[] {
  const rnd = mulberry32(seed);
  const out: Fern[] = [];
  for (let tries = 0; out.length < 22 && tries < 800; tries++) {
    const bearing = Math.PI + (rnd() * 2 - 1) * 2.05;
    const dist = clear + rnd() * rnd() * 5;
    const x = Math.sin(bearing) * dist;
    const z = Math.cos(bearing) * dist;
    const scale = 0.32 + rnd() * 0.4 + dist * 0.04;
    if (out.some((f) => Math.hypot(f.x - x, f.z - z) < (f.scale + scale) * 0.7)) continue;
    out.push({ x, z, scale, turn: rnd() * Math.PI * 2, seed: rnd() * 1e6 });
  }
  return out;
}

/**
 * The meadow's near shore, as a distance along the set's −Z at `x` (both × the creature's
 * size): the lake lies beyond it, behind the creature. The shader has the same curve.
 *
 * @param x - Across the set.
 * @param base - Where it crosses the middle of the set, before its bends.
 * @returns The shore's z.
 */
export function shoreZ(x: number, base = SHORE): number {
  return base + 0.35 * Math.sin(0.55 * x + 1.7) + 0.2 * Math.sin(1.3 * x);
}

/**
 * The lake's far shore, as for `shoreZ`.
 *
 * @param x - Across the set.
 * @returns The far shore's z.
 */
export function farShoreZ(x: number): number {
  return -10.5 + 0.8 * Math.sin(0.21 * x + 0.4);
}

/** What stands about a scene: a plant of a role, or a stone. */
export type PropKind = 'tree' | 'pine' | 'bush' | 'under' | 'rock';

/** A plant or a stone of a scene: where, how big (× the creature's size), how turned. */
export interface StageProp {
  kind: PropKind;
  x: number;
  z: number;
  /** its height, × the creature's size */
  scale: number;
  turn: number;
  /** which of the ground's species or stones (0…1) */
  pick: number;
}

/** How many of a kind stand about a scene, between two distances, and how tall. */
interface PropBand {
  kind: PropKind;
  count: number;
  near: number;
  far: number;
  /** height, × the creature's size, nearest to furthest */
  tall: readonly [number, number];
}

/**
 * Each scene's plants and stones (the forest's and the meadow's are their own trunks,
 * ferns and grass). Trees stand back, a few; the low plants and stones come close.
 */
const SCENE_PROPS: Record<StageScene, readonly PropBand[]> = {
  forest: [],
  meadow: [],
  jungle: [
    { kind: 'tree', count: 7, near: 3, far: 12, tall: [5, 8] },
    { kind: 'bush', count: 6, near: 1.6, far: 6, tall: [1, 1.6] },
    { kind: 'under', count: 26, near: 1, far: 5, tall: [0.5, 0.9] },
  ],
  taiga: [
    { kind: 'pine', count: 14, near: 2.8, far: 13, tall: [5, 9] },
    { kind: 'under', count: 12, near: 1, far: 5, tall: [0.35, 0.6] },
    { kind: 'rock', count: 4, near: 1.4, far: 6, tall: [0.25, 0.5] },
  ],
  marsh: [
    { kind: 'under', count: 30, near: 0.9, far: 5.5, tall: [0.6, 1.1] },
    { kind: 'bush', count: 4, near: 2, far: 8, tall: [0.9, 1.4] },
  ],
  savanna: [
    { kind: 'tree', count: 3, near: 4, far: 12, tall: [5, 7] },
    { kind: 'bush', count: 3, near: 2.5, far: 9, tall: [0.9, 1.3] },
    { kind: 'under', count: 40, near: 1, far: 6, tall: [0.6, 1.1] },
    { kind: 'rock', count: 2, near: 2, far: 8, tall: [0.3, 0.6] },
  ],
  tundra: [
    { kind: 'under', count: 24, near: 1, far: 6, tall: [0.25, 0.45] },
    { kind: 'rock', count: 12, near: 1.2, far: 9, tall: [0.2, 0.7] },
  ],
  ice: [
    { kind: 'pine', count: 3, near: 8, far: 13, tall: [5, 7] },
    { kind: 'rock', count: 8, near: 1.6, far: 10, tall: [0.25, 0.9] },
  ],
  desert: [
    { kind: 'under', count: 7, near: 1.4, far: 7, tall: [0.5, 1.2] },
    { kind: 'bush', count: 1, near: 3, far: 8, tall: [0.8, 1.1] },
    { kind: 'rock', count: 14, near: 1.2, far: 10, tall: [0.2, 0.8] },
  ],
  volcanic: [
    { kind: 'pine', count: 4, near: 3, far: 12, tall: [4, 6] },
    { kind: 'under', count: 6, near: 1.2, far: 5, tall: [0.3, 0.5] },
    { kind: 'rock', count: 22, near: 1.2, far: 11, tall: [0.2, 1.0] },
  ],
  alien: [
    { kind: 'tree', count: 7, near: 3, far: 12, tall: [5, 8] },
    { kind: 'bush', count: 8, near: 1.6, far: 7, tall: [1, 1.6] },
    { kind: 'under', count: 24, near: 1, far: 5, tall: [0.5, 1] },
  ],
};

/**
 * A scene's plants and stones, round the back and the sides, none in the quarter in front
 * of the camera, none within a band's nearest of the creature, none crowding another.
 * By a lake, nothing but the low plants stands in the water (reeds may).
 *
 * @param scene - The scene.
 * @param shore - Where the lake's near shore crosses the middle of the set (a lake's).
 * @param seed - The seed.
 * @returns The plants and stones, × the creature's size.
 */
export function propsOf(scene: StageScene, shore = SHORE, seed = 41): StageProp[] {
  const rnd = mulberry32(seed);
  const out: StageProp[] = [];
  const lake = SCENE_FRAME[scene] === 'lake';
  for (const band of SCENE_PROPS[scene]) {
    let placed = 0;
    for (let tries = 0; placed < band.count && tries < 900; tries++) {
      const bearing = Math.PI + (rnd() * 2 - 1) * 2.0;
      const k = rnd();
      const dist = band.near + k * (band.far - band.near);
      const x = Math.sin(bearing) * dist;
      const z = Math.cos(bearing) * dist;
      const [short, tall] = band.tall;
      const scale = short + (tall - short) * (0.5 * k + 0.5 * rnd());
      const pick = rnd();
      const turn = rnd() * Math.PI * 2;
      const wet = z < shoreZ(x, shore) && z > farShoreZ(x);
      if (lake && band.kind !== 'under' && wet) continue;
      const room = band.kind === 'tree' || band.kind === 'pine' ? 0.5 : 0.35;
      if (out.some((p) => Math.hypot(p.x - x, p.z - z) < (p.scale + scale) * room * 0.5))
        continue;
      out.push({ kind: band.kind, x, z, scale, turn, pick });
      placed++;
    }
  }
  return out;
}

/**
 * A ground's own species of a role, or, where it has none, the flora's common ones.
 *
 * @param flora - The flora.
 * @param role - The role.
 * @param ground - The ground.
 * @returns The species.
 */
export function stageSpecies(
  flora: GroundFlora,
  role: PlantRole,
  ground: string,
): GroundSpecies[] {
  const own = flora[role].filter((s) => s.grounds.includes(ground));
  return own.length > 0 ? own : flora[role].filter((s) => s.grounds.length === 0);
}

/**
 * A body's coat colour, as the world's hunters see it (sim/selection.ts): its first hue
 * at its saturation and lightness, in sRGB.
 *
 * @param palette - The genome's palette.
 * @returns The colour, each channel 0…1.
 */
export function coatColour(palette: {
  hueA: number;
  sat: number;
  light: number;
}): [number, number, number] {
  const h = ((palette.hueA % 1) + 1) % 1;
  const s = Math.min(1, palette.sat);
  const l = Math.min(1, Math.max(0, palette.light));
  const f = (n: number): number => {
    const k = (n + h * 12) % 12;
    const a = s * Math.min(l, 1 - l);
    return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
  };
  return [f(0), f(8), f(4)];
}
