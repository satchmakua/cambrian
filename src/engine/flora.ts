/**
 * A world's flora: the plant species it grows, drawn from its seed, so no two worlds
 * share a forest.
 *
 * The simulation decides where trees, conifers and fruit bushes stand (sim/stands.ts,
 * sim/planetGround.ts) and uses them as it always has; the flora only says what each of
 * them looks like. Each role a plant can stand in (a tree birds roost in, a conifer, a
 * fruit bush, the ground cover under them) gets a few species, each a plan's plant
 * mutated a little, and the number of species in a world is capped, so a varied forest
 * costs about what a uniform one does: a species is drawn as one mesh, many times over.
 */
import { mulberry32, mix32, unitHash } from './rng';
import { mutatePlant } from './mutatePlant';
import type { PlantGenome, PlantPlanId } from './plant';
import { PLANT_PLANS, plantFromPlan } from './plantPlans';

/** Where a plant stands: a tree, a conifer, a fruit bush, or ground cover. */
export type PlantRole = 'tree' | 'pine' | 'bush' | 'under';

/** Every role, in the order a world's species are drawn. */
export const PLANT_ROLES: readonly PlantRole[] = ['tree', 'pine', 'bush', 'under'];

/** One plant species of a world. */
export interface PlantSpecies {
  /** its place among the world's species (0 …) */
  id: number;
  role: PlantRole;
  plan: PlantPlanId;
  genome: PlantGenome;
  /** how common it is against the others of its role (the first is the commonest) */
  abundance: number;
  /** the warmth it suits, -1 (cold) … 1 (hot) */
  warmth: number;
}

/** A world's species, by role. */
export type Flora = Record<PlantRole, PlantSpecies[]>;

/** The most plant species one world grows. */
export const FLORA_MAX = 12;

/** How many species of each role a world grows (together no more than FLORA_MAX). */
export const FLORA_COUNTS: Readonly<Record<PlantRole, number>> = {
  tree: 3,
  pine: 2,
  bush: 3,
  under: 3,
};

/**
 * The plans that can stand in each role, and how likely each is. The first is the role's
 * own: most worlds' trees are mostly broadleaves.
 */
const ROLE_PLANS: Readonly<
  Record<PlantRole, readonly (readonly [PlantPlanId, number])[]>
> = {
  tree: [
    ['broadleaf', 5],
    ['palm', 1.1],
    ['fungus', 0.4],
    ['fern', 0.4],
    ['coil', 0.45],
    ['bladder', 0.35],
    ['spire', 0.3],
  ],
  pine: [
    ['conifer', 5],
    ['spire', 0.7],
    ['cactus', 0.6],
    ['coil', 0.3],
  ],
  bush: [
    ['broadleaf', 4],
    ['vine', 1.3],
    ['cactus', 1],
    ['bladder', 0.6],
    ['coil', 0.25],
  ],
  under: [
    ['fern', 3],
    ['reed', 2],
    ['fungus', 2],
    ['bladder', 0.3],
  ],
};

/** How often a role's first species is its own plan, whatever the draw. */
const OWN_FIRST = 0.7;
const FLORA_SALT = 0xf10a;
/**
 * a world's plants stray from their plans: gently, a step or two of the creatures'
 * mutation
 */
const WANDER = {
  point: 0.3,
  pointSigma: 0.03,
  structural: 0.08,
  duplication: 0.04,
  macro: 0,
};
/** a fruit bush must have somewhere to hang the fruit the simulation grows on it */
const BUSH_FRUIT = 12;
const ABUNDANCE = [1, 0.5, 0.3, 0.2];

/**
 * A world's flora, the same for the same seed every time.
 *
 * @param seed - The world's seed.
 * @param counts - How many species of each role.
 * @returns The species, by role.
 */
export function floraOf(
  seed: number,
  counts: Readonly<Record<PlantRole, number>> = FLORA_COUNTS,
): Flora {
  const rng = mulberry32(mix32(seed, FLORA_SALT));
  const out: Flora = { tree: [], pine: [], bush: [], under: [] };
  let id = 0;
  PLANT_ROLES.forEach((role, ri) => {
    const options = ROLE_PLANS[role];
    const taken = new Set<PlantPlanId>();
    for (let k = 0; k < counts[role] && id < FLORA_MAX; k++) {
      let plan: PlantPlanId;
      if (k === 0 && rng() < OWN_FIRST) plan = options[0][0];
      else {
        const left = options.filter(([p]) => !taken.has(p));
        const from = left.length > 0 ? left : options;
        let u = rng() * from.reduce((s, [, w]) => s + w, 0);
        plan = from[from.length - 1][0];
        for (const [p, w] of from) {
          if ((u -= w) <= 0) {
            plan = p;
            break;
          }
        }
      }
      taken.add(plan);
      const small = role === 'bush' || role === 'under';
      const sp = mix32(seed, FLORA_SALT, ri, k);
      let genome = plantFromPlan(plan, sp, small);
      const steps = 1 + Math.floor(rng() * 2);
      for (let s = 0; s < steps; s++) genome = mutatePlant(genome, sp, s, WANDER);
      if (role === 'bush') genome.fruit.count = Math.max(genome.fruit.count, BUSH_FRUIT);
      if (role === 'bush' && genome.fruit.size < 0.04) genome.fruit.size = 0.06;
      out[role].push({
        id: id++,
        role,
        plan,
        genome,
        abundance: (ABUNDANCE[k] ?? 0.15) * (PLANT_PLANS[plan].alien ? 0.45 : 1),
        warmth: PLANT_PLANS[plan].warmth,
      });
    }
  });
  return out;
}

/**
 * Which of a role's species stands at a place: drawn by `u` (a hash of the place, 0…1),
 * weighted by how common each is and how well the place's warmth suits it.
 *
 * @param list - The role's species.
 * @param u - The place's draw, 0…1.
 * @param warmth - The place's warmth, -1 (cold) … 1 (hot).
 * @returns The species' index in `list` (-1: the list is empty).
 */
export function speciesAt(list: readonly PlantSpecies[], u: number, warmth = 0): number {
  if (list.length === 0) return -1;
  const w = list.map(
    (s) => s.abundance * Math.exp(-(((warmth - s.warmth) / 0.55) ** 2)) + 1e-4,
  );
  let left = u * w.reduce((a, b) => a + b, 0);
  for (let i = 0; i < w.length; i++) if ((left -= w[i]) <= 0) return i;
  return w.length - 1;
}

/**
 * The draw for the `i`th plant of a role in a world: a well-mixed fraction, the same
 * every time.
 *
 * @param seed - The world's seed.
 * @param role - The role.
 * @param i - The plant's index among its role's.
 * @returns A fraction, 0…1.
 */
export function plantDraw(seed: number, role: PlantRole, i: number): number {
  return unitHash(seed, FLORA_SALT, PLANT_ROLES.indexOf(role), i);
}
