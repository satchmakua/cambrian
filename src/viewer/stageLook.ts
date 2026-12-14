/**
 * The breeder's set: where its creature is shown. Not a void but a small piece of the
 * creature's own habitat: a walker stands on a patch of ground under a dusk sky, its far
 * edge lost in haze; a swimmer hangs in dark water under a shaft of light; a flier holds
 * to a rock in open air.
 *
 * The set is built in its own frame, with the camera on +Z looking back at the creature,
 * and turns with the camera's bearing (StageSet.tsx): as the camera goes round, the
 * creature turns on the spot, under a key light that stays in front of it and a cool rim
 * light that stays behind. So every look here is written once, as seen.
 *
 * Pure: which set a body gets, each set's colours and lights, and the ground's texels and
 * stones, all tested without a browser. Colours are sRGB hex strings, as three's `Color`
 * reads them.
 */
import { mulberry32 } from '../engine/rng';
import type { Traits } from '../sim/traits';

/** The three sets: ground for a walker, water for a swimmer, air for a flier. */
export type SetKind = 'ground' | 'water' | 'air';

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
 * The set a body is shown in: water for a swimmer, air for one that flies, ground for
 * every other.
 *
 * @param t - The body's traits.
 * @returns The set.
 */
export function setOf(t: Pick<Traits, 'habitat' | 'locomotion' | 'flies'>): SetKind {
  if (swims(t)) return 'water';
  return t.flies ? 'air' : 'ground';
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
     * a glow low on the horizon behind the creature (a sun gone down, light from the
     * surface)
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
    /** what the ground's texels are multiplied by (its soil and stone, in sRGB) */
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
 * Each set's look. The ground is a barren plain at dusk: dark soil and stones in a pool
 * of warm light, a cold sky, the last of the sun low behind the creature, the rim light
 * coming from there.
 */
export const SET_LOOKS: Record<SetKind, SetLook> = {
  ground: {
    sky: {
      zenith: '#0a1119',
      horizon: '#2c3640',
      below: '#151a1f',
      glow: '#8a5c3a',
      glowAt: [0.55, -1],
      glowTight: 3,
      glowFall: 5,
    },
    haze: { near: 2.2, far: 14 },
    ground: { tint: '#ffffff', inner: 1.2, outer: 4.6, dim: 0.34, tile: 1.8 },
    key: { dir: [-0.41, 1.11, 0.91], color: '#ffe8cf', intensity: 1.7 },
    rim: { dir: [0.8, 0.62, -1], color: '#9cb8ff', intensity: 1.8 },
    hemi: { sky: '#7f93b0', ground: '#55432e', intensity: 0.42 },
    ambient: 0.12,
    camera: { elevation: 0.24, distance: 1.38 },
    motes: { count: 60, color: '#e2cfae', size: 0.007, opacity: 0.26 },
    bloom: { strength: 0.32, radius: 0.42, threshold: 0.92 },
    grade: {
      shadows: [0.95, 1.0, 1.07],
      highlights: [1.05, 1.0, 0.93],
      saturation: 0.9,
      contrast: 1.07,
    },
    vignette: 0.62,
  },
  water: {
    sky: {
      zenith: '#1c5466',
      horizon: '#0a2735',
      below: '#030d14',
      glow: '#2f7d86',
      glowAt: [0, -1],
      glowTight: 2,
      glowFall: 2.5,
    },
    haze: { near: 1.6, far: 9 },
    ground: { tint: '#b9b09a', inner: 1.0, outer: 3.0, dim: 0.18, tile: 1.4 },
    key: { dir: [-0.2, 1.4, 0.3], color: '#d7f3ff', intensity: 1.6 },
    rim: { dir: [0.7, 0.5, -1], color: '#6fd4c6', intensity: 1.1 },
    hemi: { sky: '#5ba3b4', ground: '#0b1a1e', intensity: 0.4 },
    ambient: 0.08,
    camera: { elevation: 0.14, distance: 1.36 },
    motes: { count: 260, color: '#cfe6e4', size: 0.01, opacity: 0.45 },
    bloom: { strength: 0.4, radius: 0.5, threshold: 0.9 },
    grade: {
      shadows: [0.9, 1.0, 1.08],
      highlights: [1.0, 1.02, 0.98],
      saturation: 0.88,
      contrast: 1.08,
    },
    vignette: 0.7,
  },
  air: {
    sky: {
      zenith: '#1a2a3d',
      horizon: '#6f7d87',
      below: '#3b4650',
      glow: '#b48a5a',
      glowAt: [0.6, -1],
      glowTight: 2.5,
      glowFall: 4,
    },
    haze: { near: 2.5, far: 12 },
    ground: { tint: '#c4beb4', inner: 0.8, outer: 2.6, dim: 0.35, tile: 0.9 },
    key: { dir: [-0.6, 1.0, 0.8], color: '#fff0dc', intensity: 1.8 },
    rim: { dir: [0.8, 0.5, -1], color: '#b0c8ff', intensity: 1.1 },
    hemi: { sky: '#a9bbd0', ground: '#3a3630', intensity: 0.45 },
    ambient: 0.12,
    camera: { elevation: 0.2, distance: 1.4 },
    motes: { count: 0, color: '#ffffff', size: 0.01, opacity: 0 },
    bloom: { strength: 0.3, radius: 0.4, threshold: 0.95 },
    grade: {
      shadows: [0.96, 1.0, 1.05],
      highlights: [1.04, 1.01, 0.95],
      saturation: 0.92,
      contrast: 1.05,
    },
    vignette: 0.5,
  },
};

/**
 * The ground's texture, one tile of it: colour (sRGB) and the surface's slope, as RGBA
 * texels a row at a time.
 */
export interface GroundTexels {
  size: number;
  /** soil, grit and stones: sRGB, alpha 255 */
  albedo: Uint8Array;
  /**
   * the surface's normal, tangent-space (x along the tile's u, y along v, z up), packed
   * 0…255
   */
  normal: Uint8Array;
}

/**
 * One tile of barren ground: dark soil in patches, grit, and small stones half sunk in
 * it. It tiles: what leaves one edge comes back at the other. The same size and seed give
 * the same texels.
 *
 * @param size - Texels a side (a power of two, 16 or more).
 * @param seed - The seed.
 * @returns The texels.
 */
export function groundTexels(size = 256, seed = 7): GroundTexels {
  const n = size;
  const rnd = mulberry32(seed);
  // value noise on a lattice that wraps with the tile
  const lattices = [4, 8, 16, 32, 64].map((p) => ({
    p,
    v: Float32Array.from({ length: p * p }, () => rnd()),
  }));
  const noise = (x: number, y: number, l: { p: number; v: Float32Array }): number => {
    const fx = (x / n) * l.p;
    const fy = (y / n) * l.p;
    const x0 = Math.floor(fx);
    const y0 = Math.floor(fy);
    const tx = fx - x0;
    const ty = fy - y0;
    const sx = tx * tx * (3 - 2 * tx);
    const sy = ty * ty * (3 - 2 * ty);
    const at = (i: number, j: number): number =>
      l.v[(((j % l.p) + l.p) % l.p) * l.p + (((i % l.p) + l.p) % l.p)];
    const a = at(x0, y0) + (at(x0 + 1, y0) - at(x0, y0)) * sx;
    const b = at(x0, y0 + 1) + (at(x0 + 1, y0 + 1) - at(x0, y0 + 1)) * sx;
    return a + (b - a) * sy;
  };
  // stones: one to a cell of a grid that wraps, each a low dome
  const G = 24;
  const stones = Array.from({ length: G * G }, () => ({
    x: rnd(),
    y: rnd(),
    r: 0.08 + rnd() * rnd() * 0.22,
    shade: rnd(),
    keep: rnd() < 0.16,
  }));
  const stoneAt = (x: number, y: number): { h: number; shade: number } => {
    const gx = (x / n) * G;
    const gy = (y / n) * G;
    const cx = Math.floor(gx);
    const cy = Math.floor(gy);
    let h = 0;
    let shade = 0;
    for (let j = -1; j <= 1; j++)
      for (let i = -1; i <= 1; i++) {
        const ci = cx + i;
        const cj = cy + j;
        const s = stones[(((cj % G) + G) % G) * G + (((ci % G) + G) % G)];
        if (!s.keep) continue;
        const dx = gx - (ci + s.x);
        const dy = gy - (cj + s.y);
        const d2 = (dx * dx + dy * dy) / (s.r * s.r);
        if (d2 >= 1) continue;
        const dome = Math.sqrt(1 - d2);
        if (dome > h) {
          h = dome;
          shade = s.shade;
        }
      }
    return { h, shade };
  };
  const height = new Float32Array(n * n);
  const albedo = new Uint8Array(n * n * 4);
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      // damp and dry soil
      const patch = noise(x, y, lattices[0]) * 0.6 + noise(x, y, lattices[1]) * 0.4;
      const grit = noise(x, y, lattices[3]) * 0.55 + noise(x, y, lattices[4]) * 0.45;
      const lump = noise(x, y, lattices[2]);
      const stone = stoneAt(x, y);
      const i = y * n + x;
      height[i] = lump * 0.45 + grit * 0.18 + stone.h * 0.06;
      // soil: a dark umber, darker where damp; grit lighter and greyer; stones a cold
      // grey-brown
      const damp = Math.min(1, Math.max(0, (patch - 0.38) * 2.2));
      let r = 104 - damp * 34 + (grit - 0.5) * 30;
      let g = 92 - damp * 30 + (grit - 0.5) * 28;
      let b = 78 - damp * 22 + (grit - 0.5) * 26;
      if (stone.h > 0) {
        const s = Math.min(1, stone.h * 2.2) * 0.8;
        const v = 0.7 + stone.shade * 0.45;
        r += (118 * v - r) * s;
        g += (112 * v - g) * s;
        b += (104 * v - b) * s;
      }
      albedo[i * 4] = Math.round(Math.min(255, Math.max(0, r)));
      albedo[i * 4 + 1] = Math.round(Math.min(255, Math.max(0, g)));
      albedo[i * 4 + 2] = Math.round(Math.min(255, Math.max(0, b)));
      albedo[i * 4 + 3] = 255;
    }
  // the slope, from the heights on either side (wrapping); steeper reads as rougher in a
  // low light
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
 * A stone of the set: where it lies (× the creature's size, in the set's frame), how big,
 * how turned and squat.
 */
export interface Stone {
  x: number;
  z: number;
  /** its radius, × the creature's size */
  r: number;
  /** turned about the vertical (radians) */
  turn: number;
  /** its height against its width */
  squat: number;
  /** its own seed, for its shape */
  seed: number;
}

/**
 * The stones about a walker's set: a few small ones near, larger ones further off, and
 * boulders on the edge of the haze — none in front of the camera (the set's +Z), so
 * nothing comes between it and the creature, and none within `clear` of the creature's
 * middle.
 *
 * @param seed - The seed.
 * @param clear - The open ground left about the creature, × its size.
 * @returns The stones.
 */
export function stonesOf(seed = 11, clear = 2.4): Stone[] {
  const rnd = mulberry32(seed);
  const out: Stone[] = [];
  const bands = [
    { count: 8, near: clear, far: clear + 2.6, r: [0.05, 0.16] },
    { count: 5, near: clear + 2.6, far: 9, r: [0.2, 0.45] },
    { count: 3, near: 10, far: 13, r: [0.6, 1.1] },
  ];
  for (const band of bands) {
    let placed = 0;
    for (let tries = 0; placed < band.count && tries < 400; tries++) {
      // bearings round the back and the sides: within ±125° of straight behind (−Z)
      const bearing = Math.PI + (rnd() * 2 - 1) * 2.18;
      const dist = band.near + rnd() * (band.far - band.near);
      const x = Math.sin(bearing) * dist;
      const z = Math.cos(bearing) * dist;
      const r = band.r[0] + rnd() * (band.r[1] - band.r[0]);
      if (out.some((s) => Math.hypot(s.x - x, s.z - z) < (s.r + r) * 1.4)) continue;
      out.push({
        x,
        z,
        r,
        turn: rnd() * Math.PI * 2,
        squat: 0.45 + rnd() * 0.35,
        seed: Math.floor(rnd() * 2 ** 31),
      });
      placed++;
    }
  }
  return out;
}

/**
 * The breeder stage's post-processing, by graphics level: none, bloom and a grade, or
 * those and crease shading too.
 */
export type PostLevel = 'off' | 'glow' | 'full';

/**
 * Where the stage is set: the barren plain at dusk, a forest floor, a lakeshore meadow,
 * or the plain blue of the menus under the set's lights.
 */
export type StageScene = 'desert' | 'forest' | 'meadow' | 'plain';

/** Every scene, in the order they are offered. */
export const STAGE_SCENES: readonly StageScene[] = [
  'forest',
  'meadow',
  'plain',
  'desert',
];

/**
 * The looks of the scenes that are the same for every body. The forest floor in daylight:
 * moss and leaf litter, light falling through the canopy in patches, the far trunks lost
 * in a green haze. The meadow: a lakeshore in the morning, the far shore and its trees
 * pale in the haze. The plain: the menus' blue, the creature lit by the set's key and rim
 * and nothing else.
 */
export const SCENE_LOOKS: Record<Exclude<StageScene, 'desert'>, SetLook> = {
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
  plain: {
    sky: {
      zenith: '#0d2338',
      horizon: '#0d2338',
      below: '#0d2338',
      glow: '#000000',
      glowAt: [0, -1],
      glowTight: 1,
      glowFall: 1,
    },
    haze: { near: 100, far: 200 },
    ground: { tint: '#ffffff', inner: 1, outer: 2, dim: 1, tile: 1 },
    key: { dir: [-0.41, 1.11, 0.91], color: '#ffe8cf', intensity: 1.5 },
    rim: { dir: [0.8, 0.62, -1], color: '#9cb8ff', intensity: 1.4 },
    hemi: { sky: '#cfe0ff', ground: '#2a2620', intensity: 0.5 },
    ambient: 0.18,
    camera: { elevation: 0.24, distance: 1.38 },
    motes: { count: 0, color: '#ffffff', size: 0.01, opacity: 0 },
    bloom: { strength: 0, radius: 0, threshold: 1 },
    grade: { shadows: [1, 1, 1], highlights: [1, 1, 1], saturation: 1, contrast: 1 },
    vignette: 0,
  },
};

/**
 * The look a body is shown under in a scene: the desert's own for its habitat, every
 * other scene's the same for every body.
 *
 * @param scene - The scene.
 * @param set - The body's set.
 * @returns The look.
 */
export function lookOf(scene: StageScene, set: SetKind): SetLook {
  return scene === 'desert' ? SET_LOOKS[set] : SCENE_LOOKS[scene];
}

/**
 * One tile of a living floor: the forest's moss and fallen leaves (its alpha a pattern of
 * light through leaves, read at another scale for the sun's patches on the ground), or
 * the meadow's grass in patches with a few flowers. It tiles, and the same size and seed
 * give the same texels.
 *
 * @param kind - Which floor.
 * @param size - Texels a side (a power of two, 16 or more).
 * @param seed - The seed.
 * @returns The texels.
 */
export function floorTexels(
  kind: 'forest' | 'meadow',
  size = 256,
  seed = 5,
): GroundTexels {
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
  // leaves (forest) or flowers (meadow): one to a cell of a grid that wraps
  const G = kind === 'forest' ? 28 : 40;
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
        const d = kind === 'forest' ? u * u + v * v : (dx * dx + dy * dy) / 0.012;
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
      albedo[i * 4 + 3] = kind === 'forest' ? Math.round(dapple * 255) : 255;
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
 * @returns The shore's z.
 */
export function shoreZ(x: number): number {
  return -2.5 + 0.35 * Math.sin(0.55 * x + 1.7) + 0.2 * Math.sin(1.3 * x);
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
