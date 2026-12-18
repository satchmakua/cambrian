/**
 * Plant codes: a plant to copy and paste, as `CAM2:` (share.ts) is a creature.
 *
 *   encodePlant(genome) → "CAMP1:" + base64url( JSON(canonicalize(genome)) )
 *   decodePlant("CAMP1:…") → checkPlant( JSON.parse( … ) )
 *
 * The whole genome is written, every number as it is, so a plant is regrown exactly from
 * its code: a collection of them (or a world's cast) is kept as codes, not as meshes.
 * A code is whatever someone typed, edited or damaged. Its shape is checked against the
 * genome's own (a missing gene or a wrong kind of value is refused), and its numbers are
 * brought inside `PLANT_BOUNDS` (`clampPlant`), so a code that asks for a thousand stems
 * grows the nearest plant the game could make instead of hanging the page.
 */
import { canonicalize, fromBase64Url, toBase64Url } from './share';
import {
  CROWN_SHAPES,
  LEAF_SHAPES,
  PLANT_PLAN_IDS,
  clampPlant,
  type PlantGenome,
} from './plant';
import { plantFromPlan } from './plantPlans';

/** What every plant code starts with. */
export const PLANT_PREFIX = 'CAMP1:';

/** the words a plant's genes may be, by where the gene is */
const WORDS: Readonly<Record<string, readonly string[]>> = {
  'plant.plan': PLANT_PLAN_IDS,
  'plant.leaf.shape': LEAF_SHAPES,
  'plant.crown.shape': CROWN_SHAPES,
};

/** a genome whose shape every code must have (its values are never used) */
const SHAPE: PlantGenome = plantFromPlan('broadleaf', 1);

/**
 * A plant's code: `CAMP1:` and its genome's canonical JSON, in base64url.
 *
 * @param g - The plant's genome.
 * @returns The code.
 */
export function encodePlant(g: PlantGenome): string {
  return PLANT_PREFIX + toBase64Url(JSON.stringify(canonicalize(g)));
}

/**
 * A plant from its code, checked gene by gene and brought inside its bounds.
 *
 * @param input - The code (spaces about it are ignored).
 * @returns The genome.
 * @throws Error when the code lacks the `CAMP1:` prefix, cannot be read, or holds no
 *   plant.
 */
export function decodePlant(input: string): PlantGenome {
  const s = input.trim();
  if (!s.startsWith(PLANT_PREFIX)) {
    throw new Error('Not a plant code: it should start with "CAMP1:".');
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(fromBase64Url(s.slice(PLANT_PREFIX.length)));
  } catch {
    throw new Error('This plant code is damaged: it could not be read.');
  }
  return checkPlant(parsed);
}

/**
 * Is this text a plant code that reads?
 *
 * @param input - The text.
 * @returns True when `decodePlant` takes it.
 */
export function isPlantCode(input: string): boolean {
  try {
    decodePlant(input);
    return true;
  } catch {
    return false;
  }
}

/**
 * A plant genome from untrusted data: its shape checked against the genome's own (every
 * gene there, each a number, a word it may be, or yes or no), anything more left out,
 * and every number brought inside its bounds.
 *
 * @param o - The parsed data.
 * @returns The genome.
 * @throws Error naming the first gene that is missing or of the wrong kind.
 */
export function checkPlant(o: unknown): PlantGenome {
  if (!o || typeof o !== 'object' || Array.isArray(o)) {
    throw new Error('This plant code holds no plant.');
  }
  if ((o as { version?: unknown }).version !== 1) {
    throw new Error('This plant code is from another version of the game.');
  }
  return clampPlant(shaped(SHAPE, o, 'plant') as PlantGenome);
}

/**
 * `o` built again on the shape of `like`: each of its keys taken from `o`, checked to be
 * of the same kind.
 *
 * @param like - The shape.
 * @param o - The data.
 * @param path - Where in the plant this is, for the error.
 * @returns The copy.
 * @throws Error naming the first value that is missing or of the wrong kind.
 */
function shaped(like: unknown, o: unknown, path: string): unknown {
  if (typeof like === 'number') {
    if (typeof o !== 'number') throw wrong(path);
    return o;
  }
  if (typeof like === 'boolean') {
    if (typeof o !== 'boolean') throw wrong(path);
    return o;
  }
  if (typeof like === 'string') {
    if (typeof o !== 'string' || !(WORDS[path] ?? []).includes(o)) throw wrong(path);
    return o;
  }
  if (!o || typeof o !== 'object' || Array.isArray(o)) throw wrong(path);
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(like as Record<string, unknown>)) {
    out[k] = shaped(v, (o as Record<string, unknown>)[k], `${path}.${k}`);
  }
  return out;
}

/**
 * The error for a gene that is missing or of the wrong kind.
 *
 * @param path - The gene.
 * @returns The error.
 */
function wrong(path: string): Error {
  return new Error(`This plant code is damaged: ${path} is missing or wrong.`);
}
