/**
 * The breeder's set: where its creature is shown. Not a void but a small piece of the
 * world it would live in. A walker that cannot fly stands on a forest floor in daylight:
 * moss and fallen leaves, ferns, trunks going back into a green haze. Every other body is
 * shown by a lake in the morning: a flier or a shore-dweller on the meadow's grass, a
 * swimmer in the shallows, the far shore's trees pale in the haze.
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
import { mulberry32 } from '../engine/rng';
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

/** Where the stage is set: a forest floor, or a lakeshore meadow. */
export type StageScene = 'forest' | 'meadow';

/** Every scene. */
export const STAGE_SCENES: readonly StageScene[] = ['forest', 'meadow'];

/** Where a body is shown: its scene, and whether it is in the meadow's shallows. */
export interface StagePlace {
  scene: StageScene;
  /** it rests in the lake's shallows, the shore between it and the camera (a swimmer) */
  wades: boolean;
}

/**
 * Where a body is shown on the stage. One that walks on land and neither flies nor
 * glides stands on the forest floor. Every other is shown in the meadow: a flier under
 * open sky, a shore-dweller on the grass by the lake, a swimmer in the lake's shallows.
 *
 * @param t - The body's traits.
 * @returns Its place.
 */
export function placeOf(
  t: Pick<Traits, 'habitat' | 'locomotion' | 'flies' | 'glides'>,
): StagePlace {
  if (swims(t)) return { scene: 'meadow', wades: true };
  const grounded = t.habitat === 'land' && !t.flies && !t.glides;
  return { scene: grounded ? 'forest' : 'meadow', wades: false };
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

/**
 * Each scene's look, the same for every body shown in it. The forest floor in daylight:
 * moss and leaf litter, light falling through the canopy in patches, the far trunks lost
 * in a green haze. The meadow: a lakeshore in the morning, the far shore and its trees
 * pale in the haze.
 */
export const SCENE_LOOKS: Record<StageScene, SetLook> = {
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
): FloorTexels {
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
