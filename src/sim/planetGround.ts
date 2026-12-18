/**
 * A planet's ground: its terrain and its climate, baked once from its spec (planetBake.ts: plates, the
 * rivers' carving, lakes, rivers, the sea let in to the share of land asked for; planetClimate.ts: warmth,
 * winds and rain), and read anywhere between the cells' middles — the ground's height, the water's surface
 * over it, its warmth, its rain — by the simulation, the planet's mesh and its trees alike. Places here are
 * unit vectors.
 *
 * The water has a surface of its own, not one level for all: the sea's at 0, each lake's at its brim, each
 * river's a little below its banks and falling toward the sea. Wet is where the ground lies under it.
 *
 * What grows where is a Whittaker diagram — the year's warmth against its rain — with the ground's own cases
 * on top (the shore's sand, the heights' and the cliffs' rock, the wet flats' marsh), and how much of it
 * grows is the climate's productivity, measured from the valley's own meadow (planetClimate.ts's
 * `lushness`): a temperate meadow feeds as the valley's does, a desert a fifth as well, a rainforest's floor
 * as well as a meadow, and the open sea, beyond its shelf, nothing.
 */
import { mulberry32 } from '../engine/rng';
import { apronOf, cellIndex, sampleAt, type Apron } from './cubeGrid';
import { bakePlanet, LAKE, LAND, RIVER, SEA, SPEC_DEFAULTS, SWIM_FLOW, type Bake, type PlanetSpec } from './planetBake';
import { lushness, waterLushness } from './planetClimate';
import { fbm } from './noise3';
import { anyTangent, randomPlace, step, turn, type Vec3 } from './sphere';
import type { Biome } from './terrain';
import type { Stand } from './stands';

export type { PlanetSpec } from './planetBake';

/** A planet's ground as the world reads it: its spec, its bake, and what grows and lives where. */
export interface PlanetGround extends PlanetSpec {
  continents: number;
  rugged: number;
  temperature: number;
  wetness: number;
  shelf: number;
  bake: Bake;
  /**
   * the ground's height, the water's surface, the damp, the warmth (°C), the rain (mm) and the slope,
   * laid out to be read between cells
   */
  aH: Apron;
  aL: Apron;
  aM: Apron;
  aT: Apron;
  aP: Apron;
  aS: Apron;
}

// (the last two grounds made: a world made again on the same planet, at another size, keeps its ground)
const MADE = new Map<string, PlanetGround>();

/**
 * what makes one ground another: everything in its spec but the tilt (its seasons, not its ground)
 *
 * @param spec - The spec.
 * @returns The key.
 */
function groundKey(spec: PlanetSpec): string {
  const s = { ...SPEC_DEFAULTS, ...spec };
  return [s.seed, s.radius, s.relief, s.land, s.continents, s.rugged, s.temperature, s.wetness, s.shelf].join(':');
}

/**
 * A planet's ground, from its spec: baked (a second or two at 300 bu), or the one already baked for it.
 *
 * @param spec - The spec.
 * @returns The ground.
 */
export function makePlanetGround(spec: PlanetSpec): PlanetGround {
  const s = { ...SPEC_DEFAULTS, ...spec };
  return MADE.get(groundKey(s)) ?? kept(groundOf(bakePlanet(s)));
}

/**
 * Is the ground for this spec already baked here (made, or adopted from a worker)?
 *
 * @param spec - The spec.
 * @returns True when it is.
 */
export function groundMade(spec: PlanetSpec): boolean {
  return MADE.has(groundKey(spec));
}

/**
 * A ground from a bake made elsewhere — a worker's, sent across — kept as if it had been baked here: the
 * same code on the same numbers, so the same planet, and the next world made on its spec bakes nothing.
 *
 * @param bake - The bake.
 * @returns The ground.
 */
export function adoptBake(bake: Bake): PlanetGround {
  return MADE.get(groundKey(bake.spec)) ?? kept(groundOf(bake));
}

function groundOf(bake: Bake): PlanetGround {
  const N = bake.grid.N;
  return {
    ...bake.spec,
    bake,
    aH: apronOf(N, bake.h),
    aL: apronOf(N, bake.level),
    aM: apronOf(N, bake.moist),
    aT: apronOf(N, bake.T),
    aP: apronOf(N, bake.P),
    aS: apronOf(N, bake.slope),
  };
}

function kept(g: PlanetGround): PlanetGround {
  MADE.set(groundKey(g), g);
  if (MADE.size > 2) MADE.delete(MADE.keys().next().value as string);
  return g;
}

/**
 * The ground's height at p (a unit vector), bu above the sea (under it, negative): what bodies stand on,
 * and what lies under the water.
 *
 * @param g - The ground.
 * @param p - The unit vector.
 * @returns The height, in bu.
 */
export function heightOn(g: PlanetGround, p: Vec3): number {
  return sampleAt(g.aH, p);
}

/**
 * The water's surface at p (bu): the sea's 0, a lake's brim, a river's water. Where it is above the
 * ground, p is wet; on dry ground away from any lake or river, the sea's. With the sea moved to `sea` (the
 * sea-level lever: levers.ts), the sea's surface stands there: risen, over every lake and river lower
 * than it (they all drain to the sea, down ground lower still, so all of it floods together); fallen,
 * under the lakes and rivers, which keep their own.
 *
 * @param g - The ground.
 * @param p - The unit vector.
 * @param sea - The sea's level, in bu.
 * @returns The water's surface, in bu.
 */
export function levelOn(g: PlanetGround, p: Vec3, sea = 0): number {
  const L = sampleAt(g.aL, p);
  if (sea === 0) return L;
  return L > 0 ? Math.max(L, sea) : sea;
}

/**
 * How lush the ground looks at p (∈ [0, 1]): its rain, and the water near it.
 *
 * @param g - The ground.
 * @param p - The unit vector.
 * @returns The lushness.
 */
export function moistOn(g: PlanetGround, p: Vec3): number {
  return sampleAt(g.aM, p);
}

/**
 * The year's mean warmth at p (°C): by latitude, and colder the higher.
 *
 * @param g - The ground.
 * @param p - The unit vector.
 * @returns The warmth, in degrees C.
 */
export function tempOn(g: PlanetGround, p: Vec3): number {
  return sampleAt(g.aT, p);
}

/**
 * The year's rain at p (mm): carried in off the sea on the winds, wrung out by the ranges.
 *
 * @param g - The ground.
 * @param p - The unit vector.
 * @returns The rain, in mm.
 */
export function rainOn(g: PlanetGround, p: Vec3): number {
  return sampleAt(g.aP, p);
}

/**
 * How steep the ground is at p (rise over run).
 *
 * @param g - The ground.
 * @param p - The unit vector.
 * @returns The slope.
 */
export function slopeOn(g: PlanetGround, p: Vec3): number {
  return sampleAt(g.aS, p);
}

/**
 * The water at p: which body it is (or runs into: a river's), and whether a swimmer can reach it from
 * others of its `reach` (−1 for both: dry ground, or a stream too shallow to swim).
 *
 * @param g - The ground.
 * @param p - The unit vector.
 * @returns The water body and its reach.
 */
export function waterOn(g: PlanetGround, p: Vec3): { body: number; reach: number } {
  const b = g.bake;
  const k = cellIndex(b.grid.N, p);
  const body = b.body[k];
  if (body < 0 || (b.kind[k] === RIVER && b.flow[k] < SWIM_FLOW)) return { body: -1, reach: -1 };
  return { body, reach: b.bodies[body].reach };
}

/**
 * a cell's kind, for tests and reports (LAND, SEA, LAKE, RIVER)
 *
 * @param g - The ground.
 * @param p - The unit vector.
 * @returns The kind.
 */
export function kindOn(g: PlanetGround, p: Vec3): number {
  const b = g.bake;
  return b.kind[cellIndex(b.grid.N, p)] ?? LAND;
}

/**
 * the Whittaker diagram's lines (°C a year, and mm): ice below the first, tundra below the second, the
 * boreal forest below the third, the tropics above the fourth; and the rain that makes a desert a
 * grassland, a grassland a forest
 */
export const ICE_BELOW = -10;
export const TUNDRA_BELOW = -1;
export const BOREAL_BELOW = 5;
export const TROPIC_ABOVE = 18;
/** a slope past this is a cliff: bare rock */
const CLIFF = 1;

// --- the strange grounds: volcanic fields and alien groves
// ----------------------------------------------

/**
 * A planet's strange grounds, as fields over its cells (0 … 1, the ground itself past a
 * half): its volcanic fields, about the hot spots where its plates meet, and its alien
 * groves, where something grew that grew nowhere else. Each is a few patches, ragged at
 * the edge, drawn from the planet's seed and its bake alone.
 */
export interface StrangeGround {
  /** each volcanic field's middle (a unit vector) and reach (radians) */
  fires: { at: Vec3; reach: number }[];
  /** each alien grove's middle and reach */
  groves: { at: Vec3; reach: number }[];
  /** the fields, laid out to be read between cells */
  aF: Apron;
  aA: Apron;
}

const STRANGE = new WeakMap<PlanetGround, StrangeGround>();
/** the strange grounds' salts */
const FIRE_SALT = 0xf17e, GROVE_SALT = 0xa11e;
/** a patch is its ground where its field passes this */
export const STRANGE_FROM = 0.5;

/**
 * Pick a planet's patches of one strange ground: `n` places, each the best scored of a
 * few drawn at random, apart from the others, with as much of its reach on dry ground as
 * can be found.
 *
 * @param rng - The draw.
 * @param n - How many.
 * @param score - What a place scores (≤ 0: never there).
 * @param dry - Whether a place is dry ground.
 * @param reach - Each one's reach, drawn (radians).
 * @returns The patches.
 */
function patches(
  rng: () => number,
  n: number,
  score: (p: Vec3) => number,
  dry: (p: Vec3) => boolean,
  reach: () => number,
): { at: Vec3; reach: number }[] {
  const out: { at: Vec3; reach: number }[] = [];
  for (let i = 0; i < n; i++) {
    const r = reach();
    let best: Vec3 | null = null, bs = 0;
    for (let tries = 0; tries < 240; tries++) {
      const p = randomPlace(rng);
      // (patches stand apart: a fifth of a radian at least)
      const near = (o: { at: Vec3 }): boolean =>
        o.at[0] * p[0] + o.at[1] * p[1] + o.at[2] * p[2] > 0.98;
      if (out.some(near)) continue;
      let s = score(p);
      if (s <= 0) continue;
      // (and half its reach out, the more of a ring of six on dry ground the better)
      const f = anyTangent(p);
      let ring = 0;
      for (let a = 0; a < 6; a++) {
        if (dry(step(p, turn(p, f, (a * Math.PI) / 3), 0.6 * r).p)) ring++;
      }
      s += ring / 3 + 0.05 * rng();
      if (s > bs) [best, bs] = [p, s];
    }
    if (best) out.push({ at: best, reach: r });
  }
  return out;
}

/**
 * A planet's volcanic fields and alien groves (`StrangeGround`), made once a ground.
 *
 * The fields lie where the ground is pushed up at the plates' seams, highest first: three
 * to six of them, more the more rugged the planet, each 30 to 60 bu across. The groves
 * lie in mild, wet country: one to three, each 50 to 90 bu across. On the simulation's
 * side each keeps the rules of a ground it already had: a volcanic field feeds and
 * shelters as bare rock does, an alien grove as a wood does.
 *
 * @param g - The ground.
 * @returns Its strange grounds.
 */
export function strangeOf(g: PlanetGround): StrangeGround {
  let out = STRANGE.get(g);
  if (out) return out;
  const { grid, plate, continental, h, level } = g.bake;
  const N = grid.N, R = g.radius;
  // (dry ground, by how high it stands, and whether its cell lies on a seam between
  // plates)
  const dry = (p: Vec3) => heightOn(g, p) - levelOn(g, p) > 0.8;
  const seam = (k: number): number => {
    let s = 0;
    for (let e = 0; e < 8; e++) {
      const q = grid.nbr[k * 8 + e];
      if (q < 0 || plate[q] === plate[k]) continue;
      s = Math.max(s, continental[plate[q]] !== continental[plate[k]] ? 1 : 0.6);
    }
    return s;
  };
  const rngF = mulberry32(g.seed ^ FIRE_SALT);
  const fires = patches(
    rngF,
    3 + Math.floor(3 * g.rugged * rngF() + rngF()),
    (p) => {
      if (!dry(p)) return 0;
      const k = cellIndex(N, p);
      return 0.4 + seam(k) + Math.min(1, (h[k] - level[k]) / (0.5 * g.relief));
    },
    dry,
    () => (14 + 16 * rngF()) / R,
  );
  const rngA = mulberry32(g.seed ^ GROVE_SALT);
  const groves = patches(
    rngA,
    1 + Math.floor(2.99 * rngA()),
    (p) => {
      if (!dry(p)) return 0;
      const T = tempOn(g, p), P = rainOn(g, p);
      if (T < TUNDRA_BELOW + 2 || P < 260) return 0;
      // (milder and wetter is likelier, and never on a cliff)
      const cliff = slopeOn(g, p) > CLIFF ? 2 : 0;
      return 1 - Math.abs(T - 15) / 25 + Math.min(1, P / 1500) - cliff;
    },
    dry,
    () => (24 + 20 * rngA()) / R,
  );
  const field = (list: { at: Vec3; reach: number }[], salt: number) => {
    const v = new Float32Array(grid.count);
    for (let k = 0; k < grid.count; k++) {
      const x = grid.pt[k * 3], y = grid.pt[k * 3 + 1], z = grid.pt[k * 3 + 2];
      let best = 0;
      for (const f of list) {
        const c = f.at[0] * x + f.at[1] * y + f.at[2] * z;
        const d = Math.sqrt(Math.max(0, 2 * (1 - c)));
        if (d > 1.8 * f.reach) continue;
        // (a ragged edge: the reach bent by noise a few bu across)
        const n = fbm(x * R * 0.06, y * R * 0.06, z * R * 0.06, salt, 3) - 0.5;
        best = Math.max(best, 1 - smoothstep(0.55, 1.35, d / f.reach + 0.9 * n));
      }
      v[k] = best;
    }
    return apronOf(N, v);
  };
  out = { fires, groves, aF: field(fires, FIRE_SALT), aA: field(groves, GROVE_SALT) };
  STRANGE.set(g, out);
  return out;
}

/**
 * How far into a volcanic field p is (0 … 1; the field itself past `STRANGE_FROM`).
 *
 * @param g - The ground.
 * @param p - The unit vector.
 * @returns The field's value there.
 */
export function fireOn(g: PlanetGround, p: Vec3): number {
  return sampleAt(strangeOf(g).aF, p);
}

/**
 * How far into an alien grove p is (0 … 1; the grove itself past `STRANGE_FROM`).
 *
 * @param g - The ground.
 * @param p - The unit vector.
 * @returns The field's value there.
 */
export function groveOn(g: PlanetGround, p: Vec3): number {
  return sampleAt(strangeOf(g).aA, p);
}

function smoothstep(a: number, b: number, x: number): number {
  const u = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return u * u * (3 - 2 * u);
}

/**
 * What grows at p: the water's depth from its own surface; then the volcanic fields, ice,
 * the shore, the heights and cliffs, the alien groves, the wet flats, and the Whittaker
 * diagram's lands.
 *
 * @param g - The ground.
 * @param p - The unit vector.
 * @param sea - The sea's level, in bu.
 * @returns The biome.
 */
export function biomeOn(g: PlanetGround, p: Vec3, sea = 0): Biome {
  const h = heightOn(g, p), L = levelOn(g, p, sea);
  if (h < L - 1.2) return 'deep';
  if (h < L) return 'shallow';
  const st = strangeOf(g);
  // (lava and ash down to the water's edge, and through the snow)
  if (sampleAt(st.aF, p) > STRANGE_FROM) return 'volcanic';
  const T = tempOn(g, p);
  if (T < ICE_BELOW) return 'ice';
  if (h < L + 0.45) return T < TUNDRA_BELOW ? 'tundra' : 'sand';
  const k = Math.max(0.2, g.relief / 14);
  const s = slopeOn(g, p);
  // (the valley's highlands are rock; in the warm the woods climb higher)
  if ((h > 7.5 * k && T < 14) || s > CLIFF) return 'rock';
  if (sampleAt(st.aA, p) > STRANGE_FROM) return 'alien';
  if (T < TUNDRA_BELOW) return 'tundra';
  const P = rainOn(g, p);
  if (h < L + 1.5 && P > 650 && s < 0.1) return 'marsh';
  if (T < BOREAL_BELOW) return P < 250 ? 'tundra' : 'taiga';
  if (T < TROPIC_ABOVE) return P < 250 ? 'desert' : P < 700 ? 'meadow' : 'wood';
  return P < 300 ? 'desert' : P < 1200 ? 'savanna' : 'jungle';
}

/**
 * the grass each ground grows at the valley's meadow's climate (world.ts's own numbers for its six: the
 * open grounds a meadow's, under trees about half of it, sand a twelfth)
 */
const GRASS: Partial<Record<Biome, number>> = {
  meadow: 0.6,
  savanna: 0.6,
  tundra: 0.6,
  marsh: 0.6,
  desert: 0.6,
  wood: 0.32,
  jungle: 0.32,
  taiga: 0.32,
  alien: 0.32,
  sand: 0.05,
};

/**
 * What grows for the grazers and the filter feeders at p: its ground's grass at the climate's
 * productivity, and algae in the shallows and the lakes (the valley's 1.25 and 0.8 at its warmth) — none
 * in the open sea beyond the shelf, as real oceans are mostly barren, so deep water parts coastal fish.
 *
 * @param g - The ground.
 * @param p - The unit vector.
 * @param sea - The sea's level, in bu.
 * @returns The grass and the algae.
 */
export function foodOn(g: PlanetGround, p: Vec3, sea = 0): { grass: number; algae: number } {
  const b = biomeOn(g, p, sea);
  const T = tempOn(g, p);
  const grass = (GRASS[b] ?? 0) * lushness(T, rainOn(g, p));
  let algae = 0;
  if (b === 'shallow') algae = 1.25 * waterLushness(T);
  else if (b === 'deep') {
    const kind = kindOn(g, p);
    algae = kind === LAKE || kind === RIVER ? 0.8 * waterLushness(T) : 0;
  }
  return { grass, algae };
}

const LANDS = new WeakMap<PlanetGround, { label: Int32Array; cells: number[] }>();

/**
 * A planet's lands at its sea's own level: each cell's land (a number shared by every cell of one land — its
 * lakes and rivers with it — the largest numbered 0; −1 for the sea) and how many cells each land holds.
 *
 * @param g - The ground.
 * @returns Each cell's land, and each land's size.
 */
export function landsOf(g: PlanetGround): { label: Int32Array; cells: number[] } {
  let out = LANDS.get(g);
  if (out) return out;
  const { grid, kind } = g.bake;
  const label = new Int32Array(grid.count).fill(-1);
  const sizes: number[] = [];
  const stack: number[] = [];
  for (let k0 = 0; k0 < grid.count; k0++) {
    if (kind[k0] === SEA || label[k0] >= 0) continue;
    const id = sizes.length;
    let n = 0;
    label[k0] = id;
    stack.push(k0);
    while (stack.length) {
      const k = stack.pop()!;
      n++;
      for (let e = 0; e < 8; e++) {
        const q = grid.nbr[k * 8 + e];
        if (q >= 0 && kind[q] !== SEA && label[q] < 0) {
          label[q] = id;
          stack.push(q);
        }
      }
    }
    sizes.push(n);
  }
  // (the largest first: renumbered by size, ties by the order found)
  const order = sizes.map((_, i) => i).sort((a, b) => sizes[b] - sizes[a] || a - b);
  const to = new Int32Array(sizes.length);
  order.forEach((old, i) => (to[old] = i));
  for (let k = 0; k < label.length; k++) if (label[k] >= 0) label[k] = to[label[k]];
  out = { label, cells: order.map((i) => sizes[i]) };
  LANDS.set(g, out);
  return out;
}

/**
 * Which land p is on (landsOf's number; −1: the sea's own, at its own level).
 *
 * @param g - The ground.
 * @param p - The unit vector.
 * @returns The land.
 */
export function landOn(g: PlanetGround, p: Vec3): number {
  return landsOf(g).label[cellIndex(g.bake.grid.N, p)];
}

/** A planet's tree: its place (on the sea's sphere, `radius` out) and the height of its ground. */
export interface PlanetStand extends Stand {
  h: number;
}

const STANDS = new WeakMap<PlanetGround, { trees: PlanetStand[]; pines: PlanetStand[] }>();

/**
 * Every tree of a planet, by what grows where: thick in the woods (broadleaves low, conifers high) and the
 * jungles, conifers through the boreal forest and up to the rock, a few over the meadows, the savanna and
 * the marshes, hardly any on the tundra, none on the sand, the deserts and the ice; at about the valley's
 * spacing, the same for the same planet every time. Broadleaves are where fliers roost.
 *
 * @param g - The ground.
 * @returns The broadleaves and the conifers.
 */
export function planetStands(g: PlanetGround): { trees: PlanetStand[]; pines: PlanetStand[] } {
  let out = STANDS.get(g);
  if (out) return out;
  const rng = mulberry32(g.seed ^ 0x7ee5);
  const trees: PlanetStand[] = [], pines: PlanetStand[] = [];
  const k = Math.max(0.2, g.relief / 14);
  // (about the valley's tries for its ground — so about its spacing — and never more than a laptop draws)
  const tries = Math.round(4 * Math.PI * g.radius * g.radius * 0.045);
  for (let i = 0; i < tries && trees.length + pines.length < 3000; i++) {
    const p = randomPlace(rng);
    const b = biomeOn(g, p);
    const h = heightOn(g, p);
    if (h - levelOn(g, p) < 0.6) continue;
    const at = (s: number): PlanetStand => ({ x: p[0] * g.radius, y: p[1] * g.radius, z: p[2] * g.radius, h, s, r: rng() * 6.28 });
    if (b === 'wood' || b === 'alien') {
      if (rng() < 0.6) (h > 4.2 * k || rng() < 0.18 ? pines : trees).push(at(0.8 + rng() * 0.9));
    } else if (b === 'jungle') {
      if (rng() < 0.7) trees.push(at(1 + rng() * 1.1));
    } else if (b === 'taiga') {
      if (rng() < 0.55) pines.push(at(0.7 + rng() * 0.8));
    } else if (b === 'rock' || b === 'volcanic') {
      if (h < 9.5 * k && rng() < 0.12) pines.push(at(0.6 + rng() * 0.5));
    } else if (b === 'savanna') {
      if (rng() < 0.05) trees.push(at(0.9 + rng() * 0.6));
    } else if (b === 'meadow' || b === 'marsh') {
      if (rng() < 0.03) trees.push(at(0.7 + rng() * 0.6));
    } else if (b === 'tundra') {
      if (rng() < 0.01) pines.push(at(0.4 + rng() * 0.3));
    }
  }
  out = { trees, pines };
  STANDS.set(g, out);
  return out;
}
