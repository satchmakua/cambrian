/**
 * The plant breeder's rules: what a tray of seedlings is, what a plan's first seedling
 * is, and what role a plant would stand in, read from its genes. Pure, as the creatures'
 * selection.ts is.
 */
import { mix32 } from './rng';
import { type MutationRates } from './mutate';
import { mutatePlant } from './mutatePlant';
import { growPlant } from './growPlant';
import { type PlantGenome, type PlantPlanId } from './plant';
import { plantFromPlan } from './plantPlans';
import { type PlantRole } from './flora';

/** How many seedlings a tray holds. */
export const PLANT_TRAY = 9;

/**
 * How a tray's seedlings stray from their parent: further than a world's own plants
 * wander (flora.ts), so each tray offers real choices, and now and then a leap.
 */
export const BREED_RATES: MutationRates = {
  point: 0.45,
  pointSigma: 0.1,
  structural: 0.35,
  duplication: 0.12,
  macro: 0.04,
};

/** the plans first grown as ground cover, not as trees */
const LOW_PLANS: readonly PlantPlanId[] = ['fern', 'reed'];

/**
 * A plan's first seedling: its founder for `seed`, at the size the plan is most often
 * seen (ferns and reeds low, the rest as trees).
 *
 * @param plan - The plan.
 * @param seed - The seed.
 * @returns The genome.
 */
export function seedlingOf(plan: PlantPlanId, seed: number): PlantGenome {
  return plantFromPlan(plan, seed >>> 0, LOW_PLANS.includes(plan));
}

/**
 * A tray of seedlings from one parent, the same for the same parent and stream.
 *
 * @param parent - The parent.
 * @param streamSeed - The tray's seed.
 * @param n - How many.
 * @returns The seedlings.
 */
export function plantTray(
  parent: PlantGenome,
  streamSeed: number,
  n = PLANT_TRAY,
): PlantGenome[] {
  return Array.from({ length: n }, (_, i) =>
    mutatePlant(parent, streamSeed, i, BREED_RATES),
  );
}

/**
 * The tray's seed for a parent at a generation, when nobody asked for another.
 *
 * @param parent - The parent.
 * @param generation - Its generation.
 * @returns The seed.
 */
export function traySeed(parent: PlantGenome, generation: number): number {
  return mix32(parent.seed, generation, 0x7ea);
}

/** the plans that make ground cover at any height they reach as a bush */
const COVER_PLANS: readonly PlantPlanId[] = ['fern', 'reed', 'fungus'];

/**
 * The role a plant would stand in, by how tall it grows and what it is: a tall needled,
 * cone-crowned or conifer-born plant is a conifer and any other tall one a tree; a
 * middling one a bush (ferns, reeds and toadstools are ground cover at that height); a
 * low one ground cover.
 *
 * @param g - The plant.
 * @returns Its role.
 */
export function roleOf(g: PlantGenome): PlantRole {
  const h = growPlant(g).height;
  if (h >= 3.5) {
    const needled = g.leaf.shape === 'needle' || g.leaf.shape === 'scale';
    const narrow = g.crown.shape === 'cone' || g.crown.shape === 'column';
    return g.plan === 'conifer' || (needled && narrow) ? 'pine' : 'tree';
  }
  if (h >= 1.2 && !COVER_PLANS.includes(g.plan)) return 'bush';
  return 'under';
}

/** a change a seedling may show against its parent: the words, and how far it went */
type Change = { says: string; by: number };

/**
 * What most sets a seedling apart from its parent, in a few words ("taller", "thorned",
 * "a new crown"): the two biggest of the changes a player can see, or "much the same".
 *
 * @param parent - The parent.
 * @param child - The seedling.
 * @returns The words.
 */
export function plantChange(parent: PlantGenome, child: PlantGenome): string {
  const a = growPlant(parent);
  const b = growPlant(child);
  const out: Change[] = [];
  const gained = (was: number, now: number, on: string, off: string, by = 1): void => {
    if (was <= 0 && now > 0) out.push({ says: on, by });
    else if (was > 0 && now <= 0) out.push({ says: off, by });
  };
  const tall = b.height / Math.max(0.01, a.height);
  if (tall > 1.15) out.push({ says: 'taller', by: tall - 1 });
  if (tall < 0.87) out.push({ says: 'shorter', by: 1 / tall - 1 });
  const wide = b.reach / Math.max(0.01, a.reach);
  if (wide > 1.2) out.push({ says: 'wider', by: (wide - 1) * 0.8 });
  if (wide < 0.83) out.push({ says: 'narrower', by: (1 / wide - 1) * 0.8 });
  const stems = child.stem.count - parent.stem.count;
  if (stems !== 0)
    out.push({
      says: stems > 0 ? 'more stems' : 'fewer stems',
      by: Math.abs(stems) * 0.25,
    });
  const forks = child.branch.order - parent.branch.order;
  if (forks !== 0) out.push({ says: forks > 0 ? 'forks more' : 'forks less', by: 0.6 });
  gained(parent.leaf.count, child.leaf.count, 'in leaf', 'leafless', 1.2);
  gained(parent.flower.count, child.flower.count, 'flowers', 'no flowers');
  gained(parent.fruit.count, child.fruit.count, 'fruits', 'no fruit', 0.8);
  gained(parent.thorns.density, child.thorns.density, 'thorned', 'no thorns');
  gained(parent.pods.count, child.pods.count, 'bladders', 'no bladders', 1.1);
  gained(parent.cap.size, child.cap.size, 'a cap', 'no cap', 1.1);
  gained(parent.glow - 0.05, child.glow - 0.05, 'glows', 'dark', 1.3);
  gained(parent.stem.coil - 0.05, child.stem.coil - 0.05, 'coils', 'uncoiled', 1.1);
  gained(parent.roots.count, child.roots.count, 'roots show', 'roots hidden', 0.4);
  if (child.leaf.shape !== parent.leaf.shape)
    out.push({ says: `${child.leaf.shape} leaves`, by: 0.9 });
  if (child.crown.shape !== parent.crown.shape)
    out.push({ says: `${child.crown.shape} crown`, by: 0.7 });
  if (child.deciduous !== parent.deciduous) {
    out.push({ says: child.deciduous ? 'drops its leaves' : 'evergreen', by: 0.3 });
  }
  const hue = Math.abs(((child.leafColour.hue - parent.leafColour.hue + 1.5) % 1) - 0.5);
  if (hue > 0.06) out.push({ says: 'new colour', by: hue * 3 });
  if (out.length === 0) return 'much the same';
  return out
    .sort((x, y) => y.by - x.by)
    .slice(0, 2)
    .map((c) => c.says)
    .join(', ');
}
