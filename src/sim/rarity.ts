/**
 * Rarity: how unusual a form is, in five grades a naturalist's catalogue would use. Common, Scarce, Rare,
 * Aberrant (the collector's word for a strange variety), and Incertae sedis ("of uncertain place": the
 * taxonomist's word for an animal that fits no known plan, as many of the Burgess Shale's did).
 *
 * A body is graded by four things, each 0 to 1:
 * - **odd:** how far it lies from the nearest of the known plans in morphospace (1 − coherence's score);
 * - **cell:** how few of the library's known forms share its cell of the menagerie's grid (limbs × elongation,
 *   viewer/archive.ts): a form in a cell no plan reaches is rarer than one in a crowded cell;
 * - **shift:** for a species or one of its members, how much nearer it now reads to another plan than to its
 *   own kind's, past a neighbour's reach (a rodent line grown into something bird-like; a cat drifted toward a
 *   dog's shape is not);
 * - **way:** for a species or one of its members, whether it has left its kind's way of life: flown, glided,
 *   gone back to the water or come ashore.
 *
 * Their weighted sum is its score; the grades are cut from it at fixed thresholds, tuned so that nearly all of
 * the generator's founders are Common (none past Rare), a line bred or evolved for many generations climbs
 * the grades, and a fifth of a percent of wholly random bodies fit no plan.
 *
 * Pure and deterministic: graded from the body alone (and its kind), never from the player's own archive or
 * anything else that changes as they play. Nothing is stored in a save.
 */
import type { Genome } from '../engine/genome';
import { genomeOfMorphotype } from '../engine/random';
import type { Phenotype } from '../engine/grow';
import { coherence, libraryForms, nearestKinds } from '../engine/morphospace';
import { binKey } from '../viewer/archive';
import { bodyOf, descriptorOf } from './model';
import type { Traits } from './traits';

/** A grade, 0 (Common) to 4 (Incertae sedis). */
export type Tier = 0 | 1 | 2 | 3 | 4;

/** A grade's name, its colour, and what it says of a form. */
export interface TierInfo {
  id: 'common' | 'scarce' | 'rare' | 'aberrant' | 'incertae';
  name: string;
  /** its frame's colour, a pigment of the natural-history cabinet */
  colour: string;
  says: string;
}

/** The five grades, Common first. */
export const TIERS: readonly TierInfo[] = [
  { id: 'common', name: 'Common', colour: '#a9b8c6', says: 'a plain member of a known plan' },
  { id: 'scarce', name: 'Scarce', colour: '#43d3a3', says: 'a form a little off its plan' },
  { id: 'rare', name: 'Rare', colour: '#ff8a4c', says: 'a form few of its plan take' },
  { id: 'aberrant', name: 'Aberrant', colour: '#e65aa8', says: 'a strange variety, far from its plan' },
  { id: 'incertae', name: 'Incertae sedis', colour: '#f1ecff', says: 'of uncertain place: it fits no known plan' },
];

/** The score each grade starts at (Scarce, Rare, Aberrant, Incertae sedis). */
export const TIER_FROM: readonly [number, number, number, number] = [0.08, 0.2, 0.38, 0.7];

/** how much nearer another plan must be than its own before a body has shifted at all (identity distance) */
const SHIFT_NEAR = 0.15;

/** How much each part weighs in a score. */
const W = { odd: 0.55, cell: 0.25, shift: 0.3, way: 0.4 };

/** What a grade was drawn from. */
export interface Grade {
  tier: Tier;
  score: number;
  odd: number;
  cell: number;
  shift: number;
  way: number;
}

let CELLS: Map<string, number> | null = null;
/**
 * How many of the library's known forms fall in each cell of the menagerie's grid.
 *
 * @returns The counts, by the cell's key.
 */
function cells(): Map<string, number> {
  if (CELLS) return CELLS;
  CELLS = new Map();
  for (const d of libraryForms()) {
    const k = binKey(d as number[]);
    CELLS.set(k, (CELLS.get(k) ?? 0) + 1);
  }
  return CELLS;
}

/**
 * The grade a score falls in.
 *
 * @param score - The score.
 * @returns The grade.
 */
export function tierOfScore(score: number): Tier {
  let t = 0;
  while (t < 4 && score >= TIER_FROM[t]) t++;
  return t as Tier;
}

/** how much of its kind's own strangeness a member of it keeps: the strange plans stay a little rarer */
const KIND_KEEPS = 0.2;
/** how many of a kind's founders are grown to learn its reach */
const REACH_N = 12;

/** What a kind's own founders are, for grading its members. */
interface KindRef {
  /** how strange the kind's founders are, by their form alone (the median) */
  strange: number;
  /** how far its founders' forms reach (the tenth strangest of twelve) */
  reach: number;
  /** the ways its founders live: whether any flies, glides, lives only in the water, or lives out of it */
  ways: { flies: boolean; glides: boolean; water: boolean; dry: boolean };
}
const REFS = new Map<string, KindRef>();
/**
 * A kind's founders: how strange their forms are, and how far they reach (grown once, kept).
 *
 * @param kind - The kind.
 * @returns Its reference.
 */
function kindRef(kind: string): KindRef {
  let r = REFS.get(kind);
  if (r) return r;
  const forms: number[] = [];
  const ways = { flies: false, glides: false, water: false, dry: false };
  for (let s = 0; s < REACH_N; s++) {
    const g = genomeOfMorphotype(s * 131 + 7, kind);
    const free = gradeOf(g);
    forms.push(W.odd * free.odd + W.cell * free.cell);
    const t = bodyOf(g).traits;
    ways.flies ||= t.flies;
    ways.glides ||= t.glides;
    ways.water ||= t.habitat === 'water';
    ways.dry ||= t.habitat !== 'water';
  }
  forms.sort((a, c) => a - c);
  r = { strange: (forms[REACH_N / 2 - 1] + forms[REACH_N / 2]) / 2, reach: forms[REACH_N - 3], ways };
  REFS.set(kind, r);
  return r;
}

/**
 * How far a body has left its kind's ways of life: only a step outside all of its founders' ways counts
 * (a pinniped hauled out on land still lives as some pinnipeds do).
 *
 * @param t - The body's traits.
 * @param ways - Its kind's founders' ways.
 * @returns 1 taken to the air, 0.6 gliding, 0.8 gone to sea or come ashore, 0 living as its kind does.
 */
function wayLeft(t: Traits, ways: KindRef['ways']): number {
  if (t.flies && !ways.flies) return 1;
  if (t.glides && !ways.glides && !ways.flies) return 0.6;
  if (t.habitat === 'water' ? !ways.water : !ways.dry) return 0.8;
  return 0;
}

const GRADES = new WeakMap<Phenotype, Map<string, Grade>>();
/**
 * How unusual a body's form is: its score, its grade, and what they were drawn from.
 *
 * @param genome - The body's genome.
 * @param kind - The kind it belongs to (its species'), if it has one: then leaving its kind's plan or way of
 *   life counts too.
 * @returns The grade.
 */
export function gradeOf(genome: Genome, kind?: string): Grade {
  const p = bodyOf(genome).phenotype;
  let byKind = GRADES.get(p);
  const key = kind ?? '';
  const hit = byKind?.get(key);
  if (hit) return hit;
  const odd = 1 - coherence(p).score;
  const cell = 1 / (1 + (cells().get(binKey(descriptorOf(genome))) ?? 0) / 3);
  let form = W.odd * odd + W.cell * cell;
  let shift = 0, way = 0;
  if (kind) {
    // (as one of its kind: only what lies past the reach of its kind's own founders counts — a broad plan's
    // founders are not each a rarity — keeping a little of how strange the kind itself is)
    const ref = kindRef(kind);
    form = KIND_KEEPS * ref.strange + Math.max(0, form - ref.reach);
    const all = nearestKinds(p, 64);
    const own = all.find((k) => k.id === kind);
    // (past a neighbouring plan's reach: a cat drifted dog-ward has not left the carnivores' basins)
    if (own) shift = Math.min(1, Math.max(0, (own.dist - all[0].dist - SHIFT_NEAR) / 0.5));
    way = wayLeft(bodyOf(genome).traits, ref.ways);
  }
  const score = form + W.shift * shift + W.way * way;
  const g: Grade = { tier: tierOfScore(score), score, odd, cell, shift, way };
  if (!byKind) GRADES.set(p, (byKind = new Map()));
  byKind.set(key, g);
  return g;
}

/**
 * A body's grade alone.
 *
 * @param genome - The body's genome.
 * @param kind - Its kind, if it has one.
 * @returns The grade, 0 (Common) to 4 (Incertae sedis).
 */
export function tierOf(genome: Genome, kind?: string): Tier {
  return gradeOf(genome, kind).tier;
}

/**
 * A species' grade: its typical body's (its founder's), as one of its kind.
 *
 * @param sp - The species.
 * @param sp.founder - Its founder.
 * @param sp.kind - Its kind.
 * @returns The grade, 0 to 4.
 */
export function speciesTier(sp: { founder: Genome; kind: string }): Tier {
  return tierOf(sp.founder, sp.kind);
}

/**
 * A creature's grade outside any world (one of a breeder's litter): as one of the kind it reads as, which
 * is the kind a valley would give its line were it let go there.
 *
 * @param genome - Its genome.
 * @returns The grade, 0 to 4.
 */
export function tierOfBody(genome: Genome): Tier {
  return tierOf(genome, coherence(bodyOf(genome).phenotype).nearest);
}
