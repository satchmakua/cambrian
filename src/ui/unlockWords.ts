/**
 * What each unlock is called and what it does, said while it is still locked: the codex,
 * the goals card and the new-game screen say the same words.
 */
import { grow } from '../engine/grow';
import { genomeOfMorphotype } from '../engine/random';
import { PLANET_PRESETS } from '../sim/planetDesign';
import { SCENARIOS } from '../sim/scenarios';
import { barOf, livingWords, STAT_IDS, statsOfBody, type StatId } from '../sim/stats';
import { traitsOf } from '../sim/traits';
import type { Unlock, UnlockKind } from './profile';

/** what the locked kinds are, in common words */
const KIND_PLAIN: Record<string, string> = {
  ursid: 'bears',
  lizard: 'lizards',
  primate: 'apes and monkeys',
  mustelid: 'weasels and their kin',
  raptor: 'birds of prey',
  crab: 'crabs',
  chelonian: 'tortoises and turtles',
  pinniped: 'seals',
  crocodilian: 'crocodiles',
  serpent: 'snakes',
  shark: 'sharks',
  arachnid: 'spiders',
  ratite: 'ostriches and their kin',
  biped: 'two-legged striders',
  starfish: 'starfish',
  urchin: 'sea urchins',
  dragon: 'dragons',
  wyvern: 'wyverns',
  horror: 'things with too many eyes',
  slime: 'slimes',
  chimera: 'beasts of many parts',
  'arthro-alien': 'jointed creatures of nowhere on Earth',
  crystalline: 'living crystal',
};

/**
 * An unlock's name.
 *
 * @param u - The unlock.
 * @returns The name.
 */
export function unlockName(u: Unlock): string {
  if (u.kind === 'planet')
    return PLANET_PRESETS.find((p) => p.id === u.ref)?.title ?? u.ref;
  if (u.kind === 'scenario') return SCENARIOS.find((s) => s.id === u.ref)?.title ?? u.ref;
  if (u.kind === 'extremes') return 'The sliders’ far ends';
  return u.ref;
}

const SAID = new Map<string, string>();
/**
 * What a kind is good at: how most of its founders live, and the two stats they stand
 * highest in.
 *
 * @param kind - The kind.
 * @returns The words, as a sentence.
 */
function kindSays(kind: string): string {
  const said = SAID.get(kind);
  if (said) return said;
  const bodies = [1, 2, 3, 4, 5].map((s) => grow(genomeOfMorphotype(s, kind)));
  const ways = bodies.map((b) => livingWords(traitsOf(b)));
  const way = ways.reduce((a, b) =>
    ways.filter((x) => x === b).length > ways.filter((x) => x === a).length ? b : a,
  );
  const bar = (id: StatId): number =>
    bodies.reduce((n, b) => n + barOf(id, statsOfBody(b)[id]), 0) / bodies.length;
  const [a, b] = STAT_IDS.filter((id) => id !== 'speed' && id !== 'young')
    .map((id) => [id, bar(id)] as const)
    .sort((x, y) => y[1] - x[1]);
  const words = `${capital(way)}. Best at ${a[0]} and ${b[0]}.`;
  SAID.set(kind, words);
  return words;
}

/** what an unlock of each sort is for */
export const UNLOCK_USE: Record<UnlockKind, string> = {
  kind: 'Begin a line from one, and roll for them in the breeder.',
  planet: 'A planet to play on, or to start your own design from.',
  extremes: 'For planets of your own design.',
  scenario: 'A game with a goal to win or lose.',
};

/**
 * What an unlock is.
 *
 * @param u - The unlock.
 * @returns The words, a sentence or two.
 */
export function unlockSays(u: Unlock): string {
  switch (u.kind) {
    case 'kind':
      return `${capital(KIND_PLAIN[u.ref] ?? u.ref)}. ${kindSays(u.ref)}`;
    case 'planet':
      return PLANET_PRESETS.find((p) => p.id === u.ref)?.blurb ?? '';
    case 'scenario':
      return SCENARIOS.find((s) => s.id === u.ref)?.goal ?? '';
    case 'extremes':
      return 'The designer’s sliders reach all the way: twice the heat, cold, wet and drought, higher mountains, and land from a fifth of the world to four fifths.';
  }
}

const capital = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);
