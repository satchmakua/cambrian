/**
 * Plant plans — the plants' library, as the creatures have body plans (random.ts).
 *
 * Each plan draws a genome from its own ranges: eight of the world we know (broadleaf,
 * conifer, palm, fern, reed, cactus, vine, fungus) and three that are not (coil, glass
 * spire, glowing bladder). A plan is where a plant starts, not a cage: its genes are the
 * same as every other plant's, and mutation (mutatePlant.ts) walks them anywhere inside
 * their bounds.
 */
import { mulberry32, mix32, range, type Rng } from './rng';
import { PLANT_BOUNDS as B } from './bounds';
import {
  CROWN_SHAPES,
  LEAF_SHAPES,
  PLANT_PLAN_IDS,
  clampPlant,
  type PlantColour,
  type PlantGenome,
  type PlantPlanId,
} from './plant';

/** A plan: its name, whether it is of the world we know, and what climate suits it. */
export interface PlantPlan {
  id: PlantPlanId;
  /** a plain name for it */
  label: string;
  /** not of the world we know */
  alien: boolean;
  /** the warmth it suits, -1 (cold) … 1 (hot) */
  warmth: number;
  /**
   * Draw a genome of this plan.
   *
   * @param rng - The random source.
   * @param small - Grown as a shrub or ground cover, not a tree.
   * @returns The genome.
   */
  make: (rng: Rng, small: boolean) => PlantGenome;
}

const between = (rng: Rng, a: number, b: number): number => range(rng, a, b);
const whole = (rng: Rng, a: number, b: number): number => Math.round(range(rng, a, b));
const hsl = (
  rng: Rng,
  h: [number, number],
  s: [number, number],
  l: [number, number],
): PlantColour => ({
  hue: ((between(rng, h[0], h[1]) % 1) + 1) % 1,
  sat: between(rng, s[0], s[1]),
  light: between(rng, l[0], l[1]),
});

/**
 * A plain plant to start a plan from: one straight stem, nothing else.
 *
 * @param rng - The random source.
 * @param plan - The plan.
 * @returns The genome.
 */
function bare(rng: Rng, plan: PlantPlanId): PlantGenome {
  return {
    version: 1,
    plan,
    seed: Math.floor(rng() * 0xffffffff) >>> 0,
    stem: {
      height: 1,
      girth: 0.1,
      taper: 0.3,
      count: 1,
      splay: 0,
      bend: 0,
      wiggle: 0.1,
      links: 4,
      coil: 0,
      turns: 0,
      ribs: 0,
    },
    branch: {
      order: 0,
      count: 2,
      nodes: 3,
      start: 0.4,
      angle: 0.7,
      length: 0.5,
      droop: 0.1,
      girth: 0.55,
    },
    leaf: {
      shape: 'broad',
      length: 0.2,
      width: 0.5,
      count: 0,
      zone: 0.5,
      angle: 0.8,
      droop: 0.2,
    },
    crown: { shape: 'round', fill: 0, width: 1 },
    roots: { count: 0, length: 0.1, rise: 0 },
    flower: { count: 0, size: 0.08, petals: 5, hue: 0.9 },
    fruit: { count: 0, size: 0.08, hue: 0.0 },
    thorns: { density: 0, length: 0.05 },
    pods: { count: 0, size: 0.2 },
    cap: { size: 0, flat: 0.4 },
    bark: { hue: 0.08, sat: 0.3, light: 0.25 },
    leafColour: { hue: 0.27, sat: 0.5, light: 0.25 },
    glow: 0,
    glowHue: 0.5,
    gloss: 0,
    deciduous: false,
  };
}

const PLANS: readonly PlantPlan[] = [
  {
    id: 'broadleaf',
    label: 'Broadleaf',
    alien: false,
    warmth: 0,
    make(rng, small) {
      const g = bare(rng, 'broadleaf');
      g.stem = {
        ...g.stem,
        height: small ? between(rng, 1.1, 2) : between(rng, 6, 10),
        girth: small ? between(rng, 0.04, 0.07) : between(rng, 0.24, 0.42),
        taper: between(rng, 0.2, 0.32),
        count: small ? whole(rng, 3, 6) : 1,
        splay: small ? between(rng, 0.35, 0.6) : 0.05,
        wiggle: between(rng, 0.12, 0.28),
        links: whole(rng, 5, 7),
      };
      g.branch = {
        order: 2,
        count: whole(rng, 2, 3),
        nodes: small ? whole(rng, 2, 3) : whole(rng, 4, 6),
        start: small ? between(rng, 0.2, 0.35) : between(rng, 0.35, 0.5),
        angle: between(rng, 0.55, 0.95),
        length: between(rng, 0.42, 0.6),
        droop: between(rng, 0.05, 0.3),
        girth: 0.55,
      };
      const lance = rng() < 0.3;
      g.leaf = {
        shape: lance ? 'lance' : 'broad',
        length: small ? between(rng, 0.18, 0.28) : between(rng, 0.55, 0.85),
        width: lance ? between(rng, 0.28, 0.38) : between(rng, 0.55, 0.8),
        count: whole(rng, 8, 12),
        zone: between(rng, 0.55, 0.75),
        angle: between(rng, 0.6, 0.9),
        droop: between(rng, 0.1, 0.35),
      };
      g.crown = {
        shape: rng() < 0.15 ? 'weeping' : 'round',
        fill: between(rng, 0.55, 0.85),
        width: between(rng, 0.85, 1.2),
      };
      g.roots = { count: small ? 0 : whole(rng, 0, 4), length: 0.06, rise: 0.02 };
      if (rng() < 0.3) {
        g.flower = {
          count: whole(rng, 10, 24),
          size: between(rng, 0.06, 0.12),
          petals: 5,
          hue: between(rng, 0.85, 1.05) % 1,
        };
      }
      if (small) {
        g.fruit = {
          count: whole(rng, 12, 18),
          size: 0.06,
          hue: between(rng, 0.95, 1.05) % 1,
        };
      }
      g.bark = hsl(rng, [0.06, 0.1], [0.2, 0.4], [0.2, 0.32]);
      g.leafColour = hsl(rng, [0.22, 0.31], [0.42, 0.6], [0.27, 0.37]);
      g.deciduous = true;
      return g;
    },
  },
  {
    id: 'conifer',
    label: 'Conifer',
    alien: false,
    warmth: -0.6,
    make(rng, small) {
      const g = bare(rng, 'conifer');
      g.stem = {
        ...g.stem,
        height: small ? between(rng, 1.2, 2.2) : between(rng, 7, 12),
        girth: small ? 0.06 : between(rng, 0.2, 0.34),
        taper: 0.08,
        links: whole(rng, 8, 10),
        wiggle: 0.04,
      };
      g.branch = {
        order: 1,
        count: whole(rng, 4, 6),
        nodes: whole(rng, 7, 9),
        start: between(rng, 0.1, 0.2),
        angle: between(rng, 1.2, 1.45),
        length: between(rng, 0.32, 0.42),
        droop: between(rng, 0.3, 0.6),
        girth: 0.45,
      };
      g.leaf = {
        shape: 'needle',
        length: small ? between(rng, 0.3, 0.45) : between(rng, 1, 1.5),
        width: between(rng, 0.38, 0.5),
        count: whole(rng, 10, 14),
        zone: between(rng, 0.85, 1),
        angle: between(rng, 0.4, 0.6),
        droop: 0.1,
      };
      g.crown = {
        shape: 'cone',
        fill: between(rng, 0.55, 0.75),
        width: between(rng, 0.85, 1.15),
      };
      g.bark = hsl(rng, [0.05, 0.08], [0.25, 0.4], [0.18, 0.26]);
      g.leafColour = hsl(rng, [0.33, 0.42], [0.3, 0.45], [0.18, 0.25]);
      return g;
    },
  },
  {
    id: 'palm',
    label: 'Palm',
    alien: false,
    warmth: 0.8,
    make(rng, small) {
      const g = bare(rng, 'palm');
      g.stem = {
        ...g.stem,
        height: small ? between(rng, 1, 1.8) : between(rng, 6, 11),
        girth: small ? 0.07 : between(rng, 0.17, 0.27),
        taper: between(rng, 0.6, 0.8),
        count: small ? whole(rng, 1, 3) : 1,
        splay: between(rng, 0.12, 0.3),
        bend: between(rng, -0.15, 0.1),
        wiggle: 0.06,
        links: 7,
      };
      g.leaf = {
        shape: 'frond',
        length: small ? between(rng, 0.7, 1.1) : between(rng, 2.6, 4.2),
        width: between(rng, 0.22, 0.32),
        count: whole(rng, 9, 15),
        zone: 0.06,
        angle: between(rng, 0.9, 1.2),
        droop: between(rng, 0.6, 1),
      };
      g.crown = { shape: 'round', fill: 0, width: 1 };
      if (rng() < 0.6) {
        g.fruit = {
          count: whole(rng, 3, 7),
          size: between(rng, 0.12, 0.2),
          hue: between(rng, 0.07, 0.12),
        };
      }
      g.bark = hsl(rng, [0.07, 0.11], [0.15, 0.3], [0.3, 0.42]);
      g.leafColour = hsl(rng, [0.24, 0.33], [0.4, 0.6], [0.22, 0.32]);
      return g;
    },
  },
  {
    id: 'fern',
    label: 'Fern',
    alien: false,
    warmth: 0.2,
    make(rng, small) {
      const g = bare(rng, 'fern');
      const tree = !small && rng() < 0.5;
      g.stem = {
        ...g.stem,
        height: tree ? between(rng, 3, 5) : between(rng, 0.7, 1.5),
        girth: tree ? 0.12 : 0.02,
        taper: tree ? 0.8 : 0.3,
        count: tree ? 1 : whole(rng, 7, 12),
        splay: tree ? 0.05 : between(rng, 0.7, 1),
        bend: tree ? 0 : between(rng, 0.35, 0.7),
        links: 5,
        wiggle: 0.05,
      };
      g.leaf = tree
        ? {
            shape: 'frond',
            length: between(rng, 1.6, 2.4),
            width: 0.28,
            count: whole(rng, 10, 14),
            zone: 0.05,
            angle: 1.1,
            droop: 0.8,
          }
        : {
            shape: 'lance',
            length: between(rng, 0.1, 0.18),
            width: 0.32,
            count: whole(rng, 16, 22),
            zone: 0.9,
            angle: between(rng, 1.2, 1.45),
            droop: 0.15,
          };
      g.bark = hsl(rng, [0.08, 0.12], [0.3, 0.45], [0.18, 0.28]);
      g.leafColour = hsl(rng, [0.24, 0.32], [0.45, 0.65], [0.22, 0.32]);
      return g;
    },
  },
  {
    id: 'reed',
    label: 'Reed',
    alien: false,
    warmth: 0,
    make(rng) {
      const g = bare(rng, 'reed');
      g.stem = {
        ...g.stem,
        height: between(rng, 1.4, 2.8),
        girth: between(rng, 0.018, 0.03),
        taper: 0.5,
        count: whole(rng, 9, 14),
        splay: between(rng, 0.08, 0.25),
        bend: between(rng, 0.05, 0.2),
        links: 4,
        wiggle: 0.05,
      };
      g.leaf = {
        shape: 'blade',
        length: between(rng, 0.5, 0.9),
        width: 0.08,
        count: whole(rng, 2, 3),
        zone: 0.6,
        angle: between(rng, 0.2, 0.4),
        droop: 0.4,
      };
      g.fruit = { count: whole(rng, 6, 10), size: between(rng, 0.06, 0.09), hue: 0.07 };
      g.bark = hsl(rng, [0.13, 0.2], [0.3, 0.45], [0.35, 0.45]);
      g.leafColour = hsl(rng, [0.17, 0.25], [0.35, 0.5], [0.3, 0.4]);
      return g;
    },
  },
  {
    id: 'cactus',
    label: 'Cactus',
    alien: false,
    warmth: 0.9,
    make(rng, small) {
      const g = bare(rng, 'cactus');
      g.stem = {
        ...g.stem,
        height: small ? between(rng, 0.8, 1.5) : between(rng, 3, 5.5),
        girth: small ? between(rng, 0.14, 0.22) : between(rng, 0.3, 0.45),
        taper: between(rng, 0.7, 0.85),
        count: small ? whole(rng, 1, 3) : 1,
        splay: small ? 0.4 : 0,
        links: 5,
        wiggle: 0.04,
        ribs: whole(rng, 8, 12),
      };
      g.branch = {
        order: 1,
        count: whole(rng, 1, 2),
        nodes: whole(rng, 2, 3),
        start: between(rng, 0.3, 0.5),
        angle: 1.35,
        length: between(rng, 0.35, 0.55),
        droop: -0.9,
        girth: 0.7,
      };
      g.leaf = { ...g.leaf, count: 0 };
      g.thorns = { density: between(rng, 0.7, 1), length: between(rng, 0.04, 0.08) };
      g.flower = {
        count: whole(rng, 2, 6),
        size: between(rng, 0.1, 0.16),
        petals: whole(rng, 6, 9),
        hue: rng() < 0.5 ? between(rng, 0.88, 0.97) : between(rng, 0.1, 0.15),
      };
      g.fruit = {
        count: small ? whole(rng, 12, 16) : whole(rng, 0, 5),
        size: 0.08,
        hue: 0.98,
      };
      g.bark = hsl(rng, [0.27, 0.36], [0.25, 0.4], [0.25, 0.35]);
      g.leafColour = { ...g.bark };
      return g;
    },
  },
  {
    id: 'vine',
    label: 'Vine',
    alien: false,
    warmth: 0.4,
    make(rng) {
      const g = bare(rng, 'vine');
      g.stem = {
        ...g.stem,
        height: between(rng, 1.6, 3.2),
        girth: between(rng, 0.03, 0.05),
        taper: 0.5,
        count: whole(rng, 1, 3),
        splay: 0.15,
        links: 12,
        wiggle: 0.12,
        coil: between(rng, 0.55, 1),
        turns: between(rng, 2, 4),
      };
      g.branch = {
        order: 1,
        count: 1,
        nodes: whole(rng, 4, 6),
        start: 0.2,
        angle: 0.9,
        length: 0.3,
        droop: 0.8,
        girth: 0.6,
      };
      g.leaf = {
        shape: 'broad',
        length: between(rng, 0.14, 0.24),
        width: between(rng, 0.8, 1),
        count: whole(rng, 5, 7),
        zone: 1,
        angle: 1.1,
        droop: 0.4,
      };
      g.crown = { shape: 'weeping', fill: 0, width: 1 };
      g.fruit = { count: whole(rng, 12, 18), size: 0.05, hue: between(rng, 0.74, 0.82) };
      g.bark = hsl(rng, [0.07, 0.11], [0.3, 0.4], [0.2, 0.28]);
      g.leafColour = hsl(rng, [0.22, 0.3], [0.45, 0.6], [0.22, 0.3]);
      g.deciduous = true;
      return g;
    },
  },
  {
    id: 'fungus',
    label: 'Fungus',
    alien: false,
    warmth: 0,
    make(rng, small) {
      const g = bare(rng, 'fungus');
      const giant = !small;
      g.stem = {
        ...g.stem,
        height: giant ? between(rng, 3, 6) : between(rng, 0.3, 0.7),
        girth: giant ? between(rng, 0.25, 0.4) : between(rng, 0.03, 0.06),
        taper: between(rng, 0.65, 0.9),
        count: giant ? whole(rng, 1, 3) : whole(rng, 3, 7),
        splay: between(rng, 0.15, 0.5),
        bend: between(rng, -0.3, 0),
        links: 3,
        wiggle: 0.12,
      };
      g.leaf = { ...g.leaf, count: 0 };
      g.cap = {
        size: giant ? between(rng, 1.4, 2.6) : between(rng, 0.12, 0.25),
        flat: between(rng, 0.25, 0.5),
      };
      g.bark = hsl(rng, [0.08, 0.13], [0.1, 0.25], [0.62, 0.8]);
      g.leafColour =
        rng() < 0.5
          ? hsl(rng, [0.02, 0.1], [0.45, 0.7], [0.3, 0.45])
          : hsl(rng, [0.1, 0.14], [0.3, 0.5], [0.5, 0.65]);
      if (rng() < 0.35) {
        g.glow = between(rng, 0.25, 0.55);
        g.glowHue = between(rng, 0.3, 0.55);
      }
      return g;
    },
  },
  {
    id: 'coil',
    label: 'Coil',
    alien: true,
    warmth: 0,
    make(rng, small) {
      const g = bare(rng, 'coil');
      g.stem = {
        ...g.stem,
        height: small ? between(rng, 1, 1.8) : between(rng, 3, 6),
        girth: small ? 0.035 : between(rng, 0.07, 0.12),
        taper: between(rng, 0.06, 0.15),
        count: whole(rng, 3, 7),
        splay: between(rng, 0.25, 0.55),
        bend: between(rng, -0.2, 0.3),
        links: 12,
        wiggle: 0.04,
        coil: between(rng, 0.5, 1),
        turns: between(rng, 3, 6),
        ribs: rng() < 0.5 ? whole(rng, 3, 5) : 0,
      };
      g.leaf = {
        shape: 'scale',
        length: between(rng, 0.06, 0.12),
        width: 0.6,
        count: whole(rng, 8, 16),
        zone: 0.8,
        angle: 0.5,
        droop: -0.2,
      };
      g.pods = { count: whole(rng, 3, 7), size: small ? 0.07 : between(rng, 0.12, 0.2) };
      g.bark = hsl(rng, [0.7, 0.95], [0.25, 0.45], [0.2, 0.32]);
      g.leafColour = hsl(rng, [0.45, 0.6], [0.4, 0.6], [0.3, 0.45]);
      g.glow = between(rng, 0.45, 0.8);
      g.glowHue = between(rng, 0.42, 0.58);
      g.gloss = between(rng, 0.2, 0.4);
      return g;
    },
  },
  {
    id: 'spire',
    label: 'Glass spire',
    alien: true,
    warmth: -0.2,
    make(rng, small) {
      const g = bare(rng, 'spire');
      g.stem = {
        ...g.stem,
        height: small ? between(rng, 1, 2) : between(rng, 5, 11),
        girth: small ? between(rng, 0.09, 0.14) : between(rng, 0.35, 0.6),
        taper: 0.04,
        count: whole(rng, 3, 7),
        splay: between(rng, 0.1, 0.3),
        links: 3,
        wiggle: 0.03,
        ribs: whole(rng, 4, 6),
      };
      g.branch = {
        order: 1,
        count: whole(rng, 1, 2),
        nodes: 2,
        start: between(rng, 0.2, 0.45),
        angle: between(rng, 0.3, 0.5),
        length: between(rng, 0.22, 0.38),
        droop: -0.4,
        girth: 0.6,
      };
      g.leaf = { ...g.leaf, count: 0 };
      g.bark = hsl(rng, [0.52, 0.75], [0.25, 0.45], [0.55, 0.72]);
      g.leafColour = { ...g.bark };
      g.glow = between(rng, 0.15, 0.45);
      g.glowHue = between(rng, 0.5, 0.75);
      g.gloss = between(rng, 0.85, 1);
      return g;
    },
  },
  {
    id: 'bladder',
    label: 'Glowing bladder',
    alien: true,
    warmth: 0.3,
    make(rng, small) {
      const g = bare(rng, 'bladder');
      g.stem = {
        ...g.stem,
        height: small ? between(rng, 0.7, 1.3) : between(rng, 2.5, 4.5),
        girth: small ? 0.03 : between(rng, 0.06, 0.1),
        taper: 0.4,
        count: whole(rng, 2, 5),
        splay: between(rng, 0.4, 0.7),
        bend: between(rng, 0.2, 0.45),
        links: 5,
        wiggle: 0.1,
      };
      g.branch = {
        order: 1,
        count: 2,
        nodes: 2,
        start: 0.5,
        angle: 0.6,
        length: 0.4,
        droop: 0.4,
        girth: 0.6,
      };
      g.leaf = {
        shape: 'blade',
        length: between(rng, 0.3, 0.6),
        width: 0.12,
        count: whole(rng, 1, 3),
        zone: 0.5,
        angle: 0.5,
        droop: 0.6,
      };
      g.pods = {
        count: whole(rng, 8, 16),
        size: small ? between(rng, 0.09, 0.14) : between(rng, 0.25, 0.5),
      };
      g.bark = hsl(rng, [0.85, 1.1], [0.2, 0.4], [0.14, 0.22]);
      g.leafColour = hsl(rng, [0.85, 1.05], [0.3, 0.5], [0.2, 0.3]);
      g.glow = between(rng, 0.6, 1);
      g.glowHue = rng() < 0.5 ? between(rng, 0.28, 0.4) : between(rng, 0.05, 0.12);
      g.gloss = between(rng, 0.3, 0.6);
      return g;
    },
  },
];

/** Every plan, by its id. */
export const PLANT_PLANS: Readonly<Record<PlantPlanId, PlantPlan>> = Object.fromEntries(
  PLANS.map((p) => [p.id, p]),
) as Record<PlantPlanId, PlantPlan>;

const PLAN_SALT = 0x51a7;

/**
 * A plant of a plan, the same for the same seed every time.
 *
 * @param plan - The plan.
 * @param seed - The seed.
 * @param small - Grown as a shrub or ground cover, not a tree.
 * @returns The genome, inside its bounds.
 */
export function plantFromPlan(
  plan: PlantPlanId,
  seed: number,
  small = false,
): PlantGenome {
  const rng = mulberry32(mix32(seed, PLAN_SALT, PLANT_PLAN_IDS.indexOf(plan)));
  return clampPlant(PLANT_PLANS[plan].make(rng, small));
}

/**
 * A plant genome with every gene drawn anywhere inside its bounds: what the growth's fuzz
 * test grows, not what any world does.
 *
 * @param seed - The seed.
 * @returns The genome.
 */
export function randomPlantGenome(seed: number): PlantGenome {
  const rng = mulberry32(mix32(seed, PLAN_SALT, 0xf022));
  const r = (b: readonly [number, number]) => range(rng, b[0], b[1]);
  const w = (b: readonly [number, number]) => Math.round(range(rng, b[0], b[1]));
  const col = (): PlantColour => ({ hue: rng(), sat: rng(), light: r(B.colour.light) });
  return clampPlant({
    version: 1,
    plan: PLANT_PLAN_IDS[Math.floor(rng() * PLANT_PLAN_IDS.length)],
    seed: Math.floor(rng() * 0xffffffff) >>> 0,
    stem: {
      height: r(B.stem.height),
      girth: r(B.stem.girth),
      taper: r(B.stem.taper),
      count: w(B.stem.count),
      splay: r(B.stem.splay),
      bend: r(B.stem.bend),
      wiggle: r(B.stem.wiggle),
      links: w(B.stem.links),
      coil: r(B.stem.coil),
      turns: r(B.stem.turns),
      ribs: w(B.stem.ribs),
    },
    branch: {
      order: w(B.branch.order),
      count: w(B.branch.count),
      nodes: w(B.branch.nodes),
      start: r(B.branch.start),
      angle: r(B.branch.angle),
      length: r(B.branch.length),
      droop: r(B.branch.droop),
      girth: r(B.branch.girth),
    },
    leaf: {
      shape: LEAF_SHAPES[Math.floor(rng() * LEAF_SHAPES.length)],
      length: r(B.leaf.length),
      width: r(B.leaf.width),
      count: w(B.leaf.count),
      zone: r(B.leaf.zone),
      angle: r(B.leaf.angle),
      droop: r(B.leaf.droop),
    },
    crown: {
      shape: CROWN_SHAPES[Math.floor(rng() * CROWN_SHAPES.length)],
      fill: rng(),
      width: r(B.crown.width),
    },
    roots: { count: w(B.roots.count), length: r(B.roots.length), rise: r(B.roots.rise) },
    flower: {
      count: w(B.flower.count),
      size: r(B.flower.size),
      petals: w(B.flower.petals),
      hue: rng(),
    },
    fruit: { count: w(B.fruit.count), size: r(B.fruit.size), hue: rng() },
    thorns: { density: rng(), length: r(B.thorns.length) },
    pods: { count: w(B.pods.count), size: r(B.pods.size) },
    cap: { size: rng() < 0.3 ? r(B.cap.size) : 0, flat: r(B.cap.flat) },
    bark: col(),
    leafColour: col(),
    glow: rng() < 0.4 ? rng() : 0,
    glowHue: rng(),
    gloss: rng(),
    deciduous: rng() < 0.5,
  });
}
