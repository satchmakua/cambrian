/**
 * The plant genome: what a plant is grown from, as the creature's genome (genome.ts) is
 * what a body is grown from.
 *
 * A plant is a stem or several from one root, forking into boughs a few times over, with
 * leaves on its outermost stems; around that, a crown's mass of leaves, roots, flowers,
 * fruit, thorns, glowing bladders (pods) and a fungus's cap. Every number is bounded by
 * `PLANT_BOUNDS` (bounds.ts) and every growth by `PLANT_CAPS`, so any genome grows
 * (growPlant.ts) into a form that meshes and draws; the shapes of a leaf and a crown are
 * words, as a creature's covering is.
 */
import { PLANT_BOUNDS as B, clamp } from './bounds';

/**
 * The plans a plant is drawn from (plantPlans.ts): eight of the world we know, three not.
 */
export type PlantPlanId =
  | 'broadleaf'
  | 'conifer'
  | 'palm'
  | 'fern'
  | 'reed'
  | 'cactus'
  | 'vine'
  | 'fungus'
  | 'coil'
  | 'spire'
  | 'bladder';

/** Every plan, natural ones first. */
export const PLANT_PLAN_IDS: readonly PlantPlanId[] = [
  'broadleaf',
  'conifer',
  'palm',
  'fern',
  'reed',
  'cactus',
  'vine',
  'fungus',
  'coil',
  'spire',
  'bladder',
];

/**
 * A leaf's outline: broad (an oak's, a beech's), lance (willow), needle (a conifer's
 * spray), frond (pinnate, a palm's or a fern's), fan (palmate), blade (grass, reed) or
 * scale (tiny, pressed to the stem).
 */
export type LeafShape =
  | 'broad'
  | 'lance'
  | 'needle'
  | 'frond'
  | 'fan'
  | 'blade'
  | 'scale';

/** Every leaf shape. */
export const LEAF_SHAPES: readonly LeafShape[] = [
  'broad',
  'lance',
  'needle',
  'frond',
  'fan',
  'blade',
  'scale',
];

/**
 * How boughs' lengths run up the trunk: round (longest in the middle), cone (longest at
 * the foot, a fir's), column (all short), umbrella (only near the top, reaching wide) or
 * weeping (long, hanging).
 */
export type CrownShape = 'round' | 'cone' | 'column' | 'umbrella' | 'weeping';

/** Every crown shape. */
export const CROWN_SHAPES: readonly CrownShape[] = [
  'round',
  'cone',
  'column',
  'umbrella',
  'weeping',
];

/**
 * A colour as hue, saturation and lightness, each 0…1 (lightness bounded by
 * PLANT_BOUNDS).
 */
export interface PlantColour {
  hue: number;
  sat: number;
  light: number;
}

/** A plant genome. Numbers are bounded by `PLANT_BOUNDS`, counts are whole. */
export interface PlantGenome {
  version: 1;
  /** the plan it was first drawn from: a name only, growth reads the genes */
  plan: PlantPlanId;
  /** the seed of its growth's small irregularities */
  seed: number;
  stem: {
    height: number;
    girth: number;
    taper: number;
    count: number;
    splay: number;
    bend: number;
    wiggle: number;
    links: number;
    coil: number;
    turns: number;
    ribs: number;
  };
  branch: {
    order: number;
    count: number;
    nodes: number;
    start: number;
    angle: number;
    length: number;
    droop: number;
    girth: number;
  };
  leaf: {
    shape: LeafShape;
    length: number;
    width: number;
    count: number;
    zone: number;
    angle: number;
    droop: number;
  };
  crown: { shape: CrownShape; fill: number; width: number };
  roots: { count: number; length: number; rise: number };
  flower: { count: number; size: number; petals: number; hue: number };
  fruit: { count: number; size: number; hue: number };
  thorns: { density: number; length: number };
  pods: { count: number; size: number };
  cap: { size: number; flat: number };
  /** bark (and a cactus's or a fungus's flesh) */
  bark: PlantColour;
  /** leaves, crown and cap */
  leafColour: PlantColour;
  /** light of its own (0…1) and its hue */
  glow: number;
  glowHue: number;
  /** matte (0) to glass (1) */
  gloss: number;
  /** drops its leaves for the winter */
  deciduous: boolean;
}

/** A bound, by its path in PLANT_BOUNDS, and whether the gene is a whole number. */
interface GeneRef {
  get: (g: PlantGenome) => number;
  set: (g: PlantGenome, v: number) => void;
  bound: readonly [number, number];
  whole: boolean;
  /** a size, varied by a share of itself (mutatePlant) */
  scale: boolean;
  /**
   * how far a point mutation steps it, against other genes (a hue steps a third as far)
   */
  step: number;
}

const ref = (
  get: (g: PlantGenome) => number,
  set: (g: PlantGenome, v: number) => void,
  bound: readonly [number, number],
  kind: 'real' | 'whole' | 'scale' | 'hue' = 'real',
): GeneRef => ({
  get,
  set,
  bound,
  whole: kind === 'whole',
  scale: kind === 'scale',
  step: kind === 'hue' ? 0.35 : 1,
});

/**
 * Every numeric gene of a plant, with its bounds: what clamping and point mutation walk.
 */
export const PLANT_GENES: readonly GeneRef[] = [
  ref((g) => g.stem.height, (g, v) => (g.stem.height = v), B.stem.height, 'scale'),
  ref((g) => g.stem.girth, (g, v) => (g.stem.girth = v), B.stem.girth, 'scale'),
  ref((g) => g.stem.taper, (g, v) => (g.stem.taper = v), B.stem.taper),
  ref((g) => g.stem.count, (g, v) => (g.stem.count = v), B.stem.count, 'whole'),
  ref((g) => g.stem.splay, (g, v) => (g.stem.splay = v), B.stem.splay),
  ref((g) => g.stem.bend, (g, v) => (g.stem.bend = v), B.stem.bend),
  ref((g) => g.stem.wiggle, (g, v) => (g.stem.wiggle = v), B.stem.wiggle),
  ref((g) => g.stem.links, (g, v) => (g.stem.links = v), B.stem.links, 'whole'),
  ref((g) => g.stem.coil, (g, v) => (g.stem.coil = v), B.stem.coil),
  ref((g) => g.stem.turns, (g, v) => (g.stem.turns = v), B.stem.turns),
  ref((g) => g.stem.ribs, (g, v) => (g.stem.ribs = v), B.stem.ribs, 'whole'),
  ref((g) => g.branch.order, (g, v) => (g.branch.order = v), B.branch.order, 'whole'),
  ref((g) => g.branch.count, (g, v) => (g.branch.count = v), B.branch.count, 'whole'),
  ref((g) => g.branch.nodes, (g, v) => (g.branch.nodes = v), B.branch.nodes, 'whole'),
  ref((g) => g.branch.start, (g, v) => (g.branch.start = v), B.branch.start),
  ref((g) => g.branch.angle, (g, v) => (g.branch.angle = v), B.branch.angle),
  ref((g) => g.branch.length, (g, v) => (g.branch.length = v), B.branch.length),
  ref((g) => g.branch.droop, (g, v) => (g.branch.droop = v), B.branch.droop),
  ref((g) => g.branch.girth, (g, v) => (g.branch.girth = v), B.branch.girth),
  ref((g) => g.leaf.length, (g, v) => (g.leaf.length = v), B.leaf.length, 'scale'),
  ref((g) => g.leaf.width, (g, v) => (g.leaf.width = v), B.leaf.width),
  ref((g) => g.leaf.count, (g, v) => (g.leaf.count = v), B.leaf.count, 'whole'),
  ref((g) => g.leaf.zone, (g, v) => (g.leaf.zone = v), B.leaf.zone),
  ref((g) => g.leaf.angle, (g, v) => (g.leaf.angle = v), B.leaf.angle),
  ref((g) => g.leaf.droop, (g, v) => (g.leaf.droop = v), B.leaf.droop),
  ref((g) => g.crown.fill, (g, v) => (g.crown.fill = v), B.crown.fill),
  ref((g) => g.crown.width, (g, v) => (g.crown.width = v), B.crown.width),
  ref((g) => g.roots.count, (g, v) => (g.roots.count = v), B.roots.count, 'whole'),
  ref((g) => g.roots.length, (g, v) => (g.roots.length = v), B.roots.length),
  ref((g) => g.roots.rise, (g, v) => (g.roots.rise = v), B.roots.rise),
  ref((g) => g.flower.count, (g, v) => (g.flower.count = v), B.flower.count, 'whole'),
  ref((g) => g.flower.size, (g, v) => (g.flower.size = v), B.flower.size, 'scale'),
  ref((g) => g.flower.petals, (g, v) => (g.flower.petals = v), B.flower.petals, 'whole'),
  ref((g) => g.flower.hue, (g, v) => (g.flower.hue = v), B.flower.hue, 'hue'),
  ref((g) => g.fruit.count, (g, v) => (g.fruit.count = v), B.fruit.count, 'whole'),
  ref((g) => g.fruit.size, (g, v) => (g.fruit.size = v), B.fruit.size, 'scale'),
  ref((g) => g.fruit.hue, (g, v) => (g.fruit.hue = v), B.fruit.hue, 'hue'),
  ref((g) => g.thorns.density, (g, v) => (g.thorns.density = v), B.thorns.density),
  ref((g) => g.thorns.length, (g, v) => (g.thorns.length = v), B.thorns.length, 'scale'),
  ref((g) => g.pods.count, (g, v) => (g.pods.count = v), B.pods.count, 'whole'),
  ref((g) => g.pods.size, (g, v) => (g.pods.size = v), B.pods.size, 'scale'),
  ref((g) => g.cap.size, (g, v) => (g.cap.size = v), B.cap.size),
  ref((g) => g.cap.flat, (g, v) => (g.cap.flat = v), B.cap.flat),
  ref((g) => g.bark.hue, (g, v) => (g.bark.hue = v), B.colour.hue, 'hue'),
  ref((g) => g.bark.sat, (g, v) => (g.bark.sat = v), B.colour.sat),
  ref((g) => g.bark.light, (g, v) => (g.bark.light = v), B.colour.light),
  ref((g) => g.leafColour.hue, (g, v) => (g.leafColour.hue = v), B.colour.hue, 'hue'),
  ref((g) => g.leafColour.sat, (g, v) => (g.leafColour.sat = v), B.colour.sat),
  ref((g) => g.leafColour.light, (g, v) => (g.leafColour.light = v), B.colour.light),
  ref((g) => g.glow, (g, v) => (g.glow = v), B.colour.glow),
  ref((g) => g.glowHue, (g, v) => (g.glowHue = v), B.colour.hue, 'hue'),
  ref((g) => g.gloss, (g, v) => (g.gloss = v), B.colour.gloss),
];

/**
 * A copy of a plant genome with every gene inside its bounds and every count whole (a NaN
 * gene takes its bound's low end). What any made or mutated genome passes through.
 *
 * @param g - The genome.
 * @returns The bounded copy.
 */
export function clampPlant(g: PlantGenome): PlantGenome {
  const out = structuredClone(g) as PlantGenome;
  for (const r of PLANT_GENES) {
    const v = r.get(out);
    const c = Number.isFinite(v) ? clamp(v, r.bound) : r.bound[0];
    r.set(out, r.whole ? Math.round(c) : c);
  }
  out.seed = out.seed >>> 0;
  if (!LEAF_SHAPES.includes(out.leaf.shape)) out.leaf.shape = 'broad';
  if (!CROWN_SHAPES.includes(out.crown.shape)) out.crown.shape = 'round';
  if (!PLANT_PLAN_IDS.includes(out.plan)) out.plan = 'broadleaf';
  out.deciduous = !!out.deciduous;
  return out;
}
