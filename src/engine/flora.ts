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
import { clampPlant, type PlantGenome, type PlantPlanId } from './plant';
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
  /** a plant the player bred and sowed in its place (sow.ts): its looks are theirs */
  sown?: boolean;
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
export const BUSH_FRUIT = 12;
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

// --- the grounds' own plants
// -------------------------------------------------------------

/**
 * A plant species that grows on some grounds only (their names are the simulation's: a
 * planet's 'savanna', 'taiga', 'alien' and the rest), or anywhere (none listed).
 */
export interface GroundSpecies extends PlantSpecies {
  /** the grounds it grows on; empty: any, by warmth alone */
  grounds: readonly string[];
}

/** A world's plants by role, each species with the grounds it grows on. */
export type GroundFlora = Record<PlantRole, GroundSpecies[]>;

/** a recipe for one of the grounds' own species */
interface GroundRecipe {
  role: PlantRole;
  grounds: readonly string[];
  /** the plans it may be drawn from, and how likely each is */
  plans: readonly (readonly [PlantPlanId, number])[];
  /** its genes moved toward what its ground asks of it */
  tweak?: (g: PlantGenome, rng: () => number, glowHue: number) => void;
}

const GROUND_SALT = 0x6e0d;
const between = (rng: () => number, a: number, b: number): number => a + (b - a) * rng();

/**
 * An alien plant takes its world's glow, and something of glass or flesh.
 *
 * @param g - Its genes, changed.
 * @param rng - The draw.
 * @param glowHue - Its world's glow.
 */
function strange(g: PlantGenome, rng: () => number, glowHue: number): void {
  g.glow = Math.max(g.glow, between(rng, 0.45, 0.85));
  g.glowHue = (glowHue + between(rng, -0.04, 0.04) + 1) % 1;
  g.leafColour = {
    hue: (glowHue + 0.5 + between(rng, -0.12, 0.12) + 1) % 1,
    sat: between(rng, 0.25, 0.5),
    light: between(rng, 0.14, 0.26),
  };
  g.bark = {
    hue: (glowHue + 0.55) % 1,
    sat: between(rng, 0.1, 0.3),
    light: between(rng, 0.1, 0.2),
  };
  g.deciduous = false;
}

/**
 * A dead thing of ash and char: no leaves, black bark.
 *
 * @param g - Its genes, changed.
 * @param rng - The draw.
 */
function charred(g: PlantGenome, rng: () => number): void {
  g.leaf.count = 0;
  g.crown.fill = 0;
  g.flower.count = 0;
  g.fruit.count = 0;
  g.bark = { hue: 0.06, sat: between(rng, 0.05, 0.15), light: between(rng, 0.05, 0.1) };
  g.stem.wiggle = Math.max(g.stem.wiggle, between(rng, 0.2, 0.4));
  g.deciduous = false;
}

/**
 * The grounds' own plants: what each kind of ground asks for, beyond what grows anywhere.
 * A savanna's lone flat-crowned trees and its tall gold grass; a jungle's dark,
 * broad-leaved giants and its ferns; the boreal forest's narrow dark conifers; the
 * tundra's low scrub; the desert's cactus; the marsh's reeds; a volcanic field's dead
 * snags and the fungus in its ash; and an alien grove's own: trees, spires, bushes and
 * ground cover that glow in the world's colour, coil or turn to glass.
 */
const GROUND_RECIPES: readonly GroundRecipe[] = [
  {
    role: 'tree',
    grounds: ['savanna'],
    plans: [['broadleaf', 1]],
    tweak(g, rng) {
      g.crown = {
        shape: 'umbrella',
        fill: between(rng, 0.45, 0.65),
        width: between(rng, 1.5, 2),
      };
      g.branch.angle = between(rng, 1, 1.3);
      g.branch.start = between(rng, 0.45, 0.6);
      g.leaf.length *= 0.5;
      g.leafColour = {
        hue: between(rng, 0.17, 0.23),
        sat: between(rng, 0.25, 0.4),
        light: 0.27,
      };
      g.thorns = { density: between(rng, 0.2, 0.5), length: 0.06 };
      g.deciduous = false;
    },
  },
  {
    role: 'tree',
    grounds: ['jungle'],
    plans: [
      ['broadleaf', 1],
      ['palm', 1],
    ],
    tweak(g, rng) {
      g.leaf.length = Math.min(5, g.leaf.length * between(rng, 1.4, 1.9));
      g.leaf.droop = Math.max(g.leaf.droop, between(rng, 0.4, 0.7));
      g.leafColour = {
        hue: between(rng, 0.27, 0.34),
        sat: between(rng, 0.5, 0.7),
        light: 0.17,
      };
      g.roots = {
        count: 8,
        length: between(rng, 0.12, 0.2),
        rise: between(rng, 0.08, 0.16),
      };
      g.deciduous = false;
    },
  },
  {
    role: 'tree',
    grounds: ['alien'],
    plans: [
      ['coil', 1],
      ['bladder', 1],
      ['spire', 0.8],
    ],
    tweak: strange,
  },
  {
    role: 'pine',
    grounds: ['taiga'],
    plans: [['conifer', 1]],
    tweak(g, rng) {
      g.crown.shape = 'column';
      g.crown.width = between(rng, 0.45, 0.65);
      g.leafColour = {
        hue: between(rng, 0.38, 0.45),
        sat: between(rng, 0.3, 0.45),
        light: 0.17,
      };
    },
  },
  {
    role: 'pine',
    grounds: ['volcanic'],
    plans: [['conifer', 1], ['broadleaf', 1]],
    tweak: charred,
  },
  {
    role: 'pine',
    grounds: ['alien'],
    plans: [['spire', 1], ['coil', 0.6]],
    tweak: strange,
  },
  {
    role: 'bush',
    grounds: ['alien'],
    plans: [['bladder', 1], ['coil', 0.5]],
    tweak: strange,
  },
  {
    role: 'under',
    grounds: ['marsh'],
    plans: [['reed', 1]],
    tweak(g, rng) {
      g.stem.count = Math.max(g.stem.count, 9);
      g.leafColour = {
        hue: between(rng, 0.2, 0.26),
        sat: 0.35,
        light: between(rng, 0.3, 0.38),
      };
    },
  },
  {
    role: 'under',
    grounds: ['savanna'],
    plans: [['reed', 1]],
    tweak(g, rng) {
      g.stem.count = 14;
      g.stem.splay = between(rng, 0.35, 0.55);
      g.flower.count = 0;
      g.bark = { hue: 0.12, sat: 0.4, light: 0.42 };
      g.leafColour = {
        hue: between(rng, 0.1, 0.14),
        sat: between(rng, 0.4, 0.55),
        light: 0.5,
      };
    },
  },
  {
    role: 'under',
    grounds: ['tundra'],
    plans: [['broadleaf', 1]],
    tweak(g, rng) {
      g.stem.count = 6;
      g.stem.splay = 1.1;
      g.leaf.length = 0.08;
      g.crown.fill = 0;
      g.leafColour = { hue: between(rng, 0.03, 0.09), sat: 0.4, light: 0.26 };
      g.flower.count = 0;
      g.deciduous = true;
    },
  },
  { role: 'under', grounds: ['desert'], plans: [['cactus', 1]] },
  {
    role: 'under',
    grounds: ['jungle'],
    plans: [['fern', 1]],
    tweak(g, rng) {
      g.leafColour = { hue: between(rng, 0.28, 0.34), sat: 0.6, light: 0.18 };
      g.leaf.length = Math.min(5, g.leaf.length * 1.5);
    },
  },
  {
    role: 'under',
    grounds: ['taiga'],
    plans: [['fern', 1], ['fungus', 0.6]],
    tweak(g, rng) {
      g.leafColour = { hue: between(rng, 0.3, 0.4), sat: 0.35, light: 0.2 };
    },
  },
  {
    role: 'under',
    grounds: ['volcanic'],
    plans: [['fungus', 1]],
    tweak(g, rng) {
      g.leafColour = { hue: 0.1, sat: 0.08, light: between(rng, 0.5, 0.62) };
      g.bark = { hue: 0.1, sat: 0.05, light: 0.45 };
    },
  },
  {
    role: 'under',
    grounds: ['alien'],
    plans: [['bladder', 1], ['fungus', 1]],
    tweak: strange,
  },
  {
    role: 'under',
    grounds: ['alien'],
    plans: [['coil', 1], ['spire', 1], ['fern', 0.4]],
    tweak: strange,
  },
];

/** the glows an alien grove may have: cold blue-green, violet, a sick magenta, amber */
const GLOWS = [0.47, 0.53, 0.76, 0.84, 0.9, 0.11, 0.24];

/**
 * The hue an alien grove glows in, a world's own, from its seed.
 *
 * @param seed - The world's seed.
 * @returns The hue, 0…1.
 */
export function groveHue(seed: number): number {
  const i = Math.floor(unitHash(seed, GROUND_SALT, 1) * GLOWS.length);
  return (GLOWS[i] + (unitHash(seed, GROUND_SALT, 2) - 0.5) * 0.05 + 1) % 1;
}

/**
 * A world's plants with each ground's own: the flora that grows anywhere (`floraOf`, its
 * species listing no grounds) and, after it, a species for each ground's own forms, each
 * a plan's founder walked a step or two as the rest are. The same seed always gives the
 * same plants.
 *
 * @param seed - The world's seed.
 * @returns The species, by role.
 */
export function groundFloraOf(seed: number): GroundFlora {
  const base = floraOf(seed);
  const out: GroundFlora = { tree: [], pine: [], bush: [], under: [] };
  for (const role of PLANT_ROLES) {
    out[role] = base[role].map((s) => ({ ...s, grounds: [] }));
  }
  let id = PLANT_ROLES.reduce((n, r) => n + base[r].length, 0);
  const hue = groveHue(seed);
  GROUND_RECIPES.forEach((r, i) => {
    const rng = mulberry32(mix32(seed, GROUND_SALT, i));
    let u = rng() * r.plans.reduce((s, [, w]) => s + w, 0);
    let plan = r.plans[r.plans.length - 1][0];
    for (const [p, w] of r.plans) {
      if ((u -= w) <= 0) {
        plan = p;
        break;
      }
    }
    const small = r.role === 'bush' || r.role === 'under';
    const sp = mix32(seed, GROUND_SALT, i, 7);
    let genome = plantFromPlan(plan, sp, small);
    const steps = 1 + Math.floor(rng() * 2);
    for (let s = 0; s < steps; s++) genome = mutatePlant(genome, sp, s, WANDER);
    r.tweak?.(genome, rng, hue);
    if (r.role === 'bush') {
      genome.fruit.count = Math.max(genome.fruit.count, BUSH_FRUIT);
      if (genome.fruit.size < 0.04) genome.fruit.size = 0.06;
    }
    out[r.role].push({
      id: id++,
      role: r.role,
      plan,
      genome: clampPlant(genome),
      abundance: 1,
      warmth: PLANT_PLANS[plan].warmth,
      grounds: r.grounds,
    });
  });
  return out;
}

/** how much a ground's own species outweighs the rest of its role there */
const OWN_GROUND = 6;
/**
 * on its own grounds, how much of the rest of the role still grows: an alien grove and a
 * volcanic field hardly any, elsewhere some, among the ground's own
 */
const STRANGERS: Readonly<Record<string, number>> = { alien: 0.03, volcanic: 0.05 };

/**
 * Which of a role's species stands at a place: drawn by `u`, weighted by how common each
 * is, how well the place's warmth suits it, and whether the place's ground is one it
 * grows on. A ground's own species outweigh the rest there, and grow nowhere else.
 *
 * @param list - The role's species.
 * @param u - The place's draw, 0…1.
 * @param warmth - The place's warmth, -1 (cold) … 1 (hot).
 * @param ground - The place's ground.
 * @returns The species' index in `list` (-1: none grows there).
 */
export function speciesOn(
  list: readonly GroundSpecies[],
  u: number,
  warmth: number,
  ground: string,
): number {
  if (list.length === 0) return -1;
  const own = list.some((s) => s.grounds.includes(ground));
  const rest = own ? (STRANGERS[ground] ?? 0.25) : 1;
  const w = list.map((s) => {
    if (s.grounds.length > 0) return s.grounds.includes(ground) ? OWN_GROUND : 0;
    return rest * s.abundance * Math.exp(-(((warmth - s.warmth) / 0.55) ** 2)) + 1e-4;
  });
  const sum = w.reduce((a, b) => a + b, 0);
  let left = u * sum;
  for (let i = 0; i < w.length; i++) if ((left -= w[i]) <= 0 && w[i] > 0) return i;
  for (let i = w.length - 1; i >= 0; i--) if (w[i] > 0) return i;
  return -1;
}
