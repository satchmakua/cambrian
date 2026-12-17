/**
 * Plant mutation — the creatures' four kinds of mutation (mutate.ts), on a plant's
 * genes.
 *
 * `mutatePlant(parent, streamSeed, n)` makes the n-th offspring deterministically, as
 * `mutate` does, with the same rates (`MutationRates`) and the same point steps
 * (`jitter`, `jitterScale`):
 *   - point        — every numeric gene may be jittered inside its bounds
 *   - structural   — a leap: a fork more or less, a stem more or less, a new leaf or
 *                    crown shape, flowers, fruit, thorns, bladders, a cap, roots or a
 *                    coil gained or lost, leaves kept or dropped in winter
 *   - duplication  — a whorl gains a bough, or the clump its stems again
 *   - macro        — several structural leaps at once
 */
import { mulberry32, mix32, type Rng } from './rng';
import { PLANT_BOUNDS as B } from './bounds';
import { DEFAULT_RATES, jitter, jitterScale, type MutationRates } from './mutate';
import {
  CROWN_SHAPES,
  LEAF_SHAPES,
  PLANT_GENES,
  clampPlant,
  type PlantGenome,
} from './plant';

const OP_SALT = 0x7a17c0de;

/**
 * The `n`th child of a plant in a mutation stream: a copy of its genome, mutated, inside
 * its bounds. The same parent, stream and `n` always make the same child.
 *
 * @param parent - The parent.
 * @param streamSeed - The stream's seed.
 * @param n - Which child in the stream.
 * @param rates - How often and how far each kind of mutation strikes.
 * @returns The child.
 */
export function mutatePlant(
  parent: PlantGenome,
  streamSeed: number,
  n: number,
  rates: MutationRates = DEFAULT_RATES,
): PlantGenome {
  const g = structuredClone(parent) as PlantGenome;
  g.seed = mix32(parent.seed, streamSeed, n);
  const rng = mulberry32(mix32(streamSeed, parent.seed, n, OP_SALT));
  for (const r of PLANT_GENES) {
    const v = r.get(g);
    const next = r.scale
      ? jitterScale(rng, v, r.bound, rates.point, rates.pointSigma * r.step)
      : jitter(rng, v, r.bound, rates.point, rates.pointSigma * r.step);
    r.set(g, r.whole ? Math.round(next) : next);
  }
  if (rng() < rates.structural) structural(g, rng);
  if (rng() < rates.duplication) duplication(g, rng);
  if (rng() < rates.macro) {
    const k = 3 + Math.floor(rng() * 3);
    for (let i = 0; i < k; i++) structural(g, rng);
  }
  return clampPlant(g);
}

const pick = <T>(rng: Rng, xs: readonly T[]): T =>
  xs[Math.floor(rng() * xs.length) % xs.length];
const within = (rng: Rng, b: readonly [number, number]): number =>
  b[0] + (b[1] - b[0]) * rng();

/** The structural leaps: each changes one feature of the plant outright. */
const LEAPS: readonly ((g: PlantGenome, rng: Rng) => void)[] = [
  (g, rng) => (g.branch.order += rng() < 0.5 ? -1 : 1),
  (g, rng) => (g.stem.count += rng() < 0.5 ? -1 : 1 + Math.floor(rng() * 2)),
  (g, rng) => (g.leaf.shape = pick(rng, LEAF_SHAPES)),
  (g, rng) => (g.crown.shape = pick(rng, CROWN_SHAPES)),
  (g, rng) => (g.leaf.count = g.leaf.count > 0 ? 0 : Math.round(within(rng, [3, 12]))),
  (g, rng) => {
    g.flower.count = g.flower.count > 0 ? 0 : Math.round(within(rng, [3, 16]));
    g.flower.hue = rng();
  },
  (g, rng) => {
    g.fruit.count = g.fruit.count > 0 ? 0 : Math.round(within(rng, [3, 14]));
    g.fruit.hue = rng();
  },
  (g, rng) => (g.thorns.density = g.thorns.density > 0 ? 0 : within(rng, [0.3, 0.9])),
  (g, rng) => {
    g.pods.count = g.pods.count > 0 ? 0 : Math.round(within(rng, [2, 10]));
    g.pods.size = within(rng, [0.06, 0.3]) * Math.max(1, g.stem.height / 3);
  },
  (g, rng) =>
    (g.cap.size =
      g.cap.size > 0 ? 0 : within(rng, [0.1, 0.5]) * Math.max(1, g.stem.height / 2)),
  (g, rng) => (g.roots.count = g.roots.count > 0 ? 0 : Math.round(within(rng, [3, 7]))),
  (g, rng) => {
    g.stem.coil = g.stem.coil > 0.05 ? 0 : within(rng, [0.3, 0.9]);
    g.stem.turns = within(rng, [1.5, 5]);
  },
  (g, rng) => (g.stem.ribs = g.stem.ribs > 0 ? 0 : Math.round(within(rng, [4, 10]))),
  (g, rng) => (g.glow = g.glow > 0.05 ? 0 : within(rng, [0.2, 0.7])),
  (g) => (g.deciduous = !g.deciduous),
];

/**
 * One structural leap.
 *
 * @param g - The genome, changed in place.
 * @param rng - The random source.
 */
function structural(g: PlantGenome, rng: Rng): void {
  pick(rng, LEAPS)(g, rng);
}

/**
 * A duplication: a whorl gains a bough, or the clump doubles its stems.
 *
 * @param g - The genome, changed in place.
 * @param rng - The random source.
 */
function duplication(g: PlantGenome, rng: Rng): void {
  if (rng() < 0.5) g.branch.count = Math.min(B.branch.count[1], g.branch.count + 1);
  else g.stem.count = Math.min(B.stem.count[1], g.stem.count * 2);
}
