/**
 * Names: what a species is called, the way a field guide would call it. Each species gets a common name
 * ("Ash-backed Stilt-hart") and, under it, a binomial (Dolichocerus cinereus).
 *
 * Every word is true of the founder it is given for. A colour word is its coat's colour as the skin draws
 * it; "Snow" goes on a body that lives on snow or ice, "Night" on one awake at night, and "Giant" on one far
 * bigger than its kind usually grows. Which of the true words a species gets is picked by hashes of the
 * world's seed and the species' id, never by the world's random stream. So naming takes nothing from the
 * simulation, and the same world always names its species the same way.
 *
 * Names carry descent. A species that branches off another, or that a whole line turns into, keeps its
 * parent's head noun and genus, and takes a new descriptive word and a new second name, preferring what is
 * new about it ("Snow Stilt-hart", Dolichocerus nivalis). A line whose way of life has changed outright,
 * such as a fish that walks ashore or a grazer that takes to the air, gets a new head noun and a new genus
 * built on its old kind (Ichthyopus, "fish-foot"). No two species in a world share a common name or a
 * binomial.
 *
 * Pure: no world and no randomness of its own. sim/species.ts gathers the facts and keeps the books.
 */
import type { CoveringType, Genome, Palette, PartKind, PatternType, Temper, Terminal } from '../engine/genome';
import type { Phenotype } from '../engine/grow';
import { unitHash } from '../engine/rng';
import type { Biome } from './terrain';
import type { Traits } from './traits';

// --- the facts a name is made from -------------------------------------------------------------------

/** A colour as the skin draws it: hue 0…1 (wrapping), saturation and lightness 0…1. */
export interface Seen {
  h: number;
  s: number;
  l: number;
}

/** Everything a name may say of a founder, read off its genome, its grown body and where it lives. */
export interface NameFacts {
  /** its line's kind (a morphotype id: 'ungulate', 'fish', …) */
  kind: string;
  covering: CoveringType;
  /** its coat's colour, as drawn */
  coat: Seen;
  /** its markings' colour, as drawn (null: no markings to see) */
  marks: Seen | null;
  /** its markings (null: none to see) */
  pattern: PatternType | null;
  diet: Traits['diet'];
  habitat: Traits['habitat'];
  mouth: Traits['mouth'];
  nocturnal: boolean;
  flies: boolean;
  glides: boolean;
  winged: boolean;
  legs: number;
  defense: number;
  /** its mass, sprint, leg reach and tail reach over its kind's usual (NaN: it has no legs, no tail) */
  size: number;
  speed: number;
  legReach: number;
  tailReach: number;
  /** how many of each part it grew (each limb, horn or fin once, not each of its joints; `eyestalk`: eyes on stalks) */
  parts: Partial<Record<PartKind, number>>;
  /** how many of each tip it grew (eyes, ears, a club, a sting…) */
  ends: Partial<Record<Terminal, number>>;
  temper: Readonly<Temper>;
  /** what grows where it lives (null: not known) */
  ground: Biome | null;
}

/**
 * A kind's usual body, from its morphotype's priors (40 founders of each grown and measured): its mass, its
 * sprint, its legs' reach and its tail's (each over the body's length; NaN where the kind has none).
 * tests/sim/names.test.ts grows founders again and holds these to them.
 */
export const KIND_USUAL: Readonly<Record<string, readonly [mass: number, sprint: number, legReach: number, tailReach: number]>> = {
  felid: [3.75, 9.2, 0.33, 0.4],
  canid: [3.13, 9.4, 0.34, 0.38],
  rodent: [0.8, 4.7, 0.28, 0.45],
  ungulate: [3.17, 9.4, 0.61, 0.19],
  ursid: [6.95, 7.0, 0.39, 0.16],
  lizard: [1.21, 4.1, 0.21, 0.39],
  crocodilian: [2.57, 4.5, 0.15, 0.47],
  serpent: [1.61, 8.1, NaN, 0.22],
  anuran: [1.94, 4.4, 0.68, NaN],
  fish: [6.51, 8.4, NaN, 0.1],
  shark: [6.26, 10.6, NaN, 0.14],
  bird: [0.65, 5.7, 0.57, 0.25],
  raptor: [2.65, 5.7, 0.58, 0.23],
  crab: [0.93, 3.6, 0.92, NaN],
  insectoid: [0.87, 4.5, 0.57, NaN],
  arachnid: [0.91, 5.6, 0.85, NaN],
  primate: [1.23, 5.8, 0.53, NaN],
  biped: [2.4, 10.0, 0.41, 0.43],
  mustelid: [1.52, 4.5, 0.14, 0.23],
  otter: [2.25, 4.3, 0.12, 0.26],
  pinniped: [8.34, 8.8, NaN, 0.09],
  chelonian: [2.24, 4.1, 0.46, 0.23],
  ratite: [0.77, 8.0, 0.91, 0.16],
  dragon: [4.44, 8.5, 0.29, 0.41],
  wyvern: [2.78, 9.6, 0.38, 0.43],
  cephalopod: [4.69, 2.2, NaN, NaN],
  horror: [4.41, 2.5, NaN, NaN],
  slime: [1.61, 3.6, NaN, NaN],
  urchin: [1.94, 2.0, NaN, NaN],
  starfish: [0.95, 1.8, NaN, NaN],
  chimera: [4.03, 8.0, 0.32, 0.37],
  'arthro-alien': [0.85, 3.4, 0.27, NaN],
  crystalline: [3.26, 5.9, 0.42, NaN],
};
/** every kind's together (for a kind the table does not know) */
const ANY_USUAL = [2.14, 5.5, 0.39, 0.28] as const;

const NEUTRAL: Readonly<Temper> = { bold: 0, herd: 0, hours: 0, roam: 0, care: 0, scav: 0 };

/**
 * Saturation as skin wears it (viewer/palette.ts `wornSat`, repeated here: the simulation draws nothing).
 *
 * @param s - The palette's saturation.
 * @returns The saturation worn.
 */
function worn(s: number): number {
  return s * (0.85 - 0.3 * s);
}
const unit = (v: number): number => Math.min(1, Math.max(0, v));
const wrap = (h: number): number => ((h % 1) + 1) % 1;

/**
 * The coat's colour as drawn: the palette's first hue, worn as the skin wears it (viewer/palette.ts
 * `coatMain`).
 *
 * @param p - The palette.
 * @returns The colour.
 */
export function coatSeen(p: Palette): Seen {
  return { h: wrap(p.hueA), s: unit(worn(p.sat)), l: unit(0.18 + p.light * 0.72) };
}

/**
 * The markings' colour as drawn: the palette's second hue, deep (viewer/palette.ts `coatPattern`).
 *
 * @param p - The palette.
 * @returns The colour.
 */
export function marksSeen(p: Palette): Seen {
  return { h: wrap(p.hueB), s: unit(worn(p.sat) * 1.25), l: unit(0.08 + p.light * 0.42) };
}

/** markings fainter than this are not there to the eye, and are not named */
const FAINT = 0.3;

/**
 * Each part's limbs, horns and fins counted once (the node where a chain of that part begins; eyes only where
 * they stand on stalks), each tip counted, and the mean reach of its legs and the longest tail's (from the
 * body to the tip).
 *
 * @param p - The grown body.
 * @returns The counts and reaches.
 */
function anatomy(p: Phenotype): { parts: Partial<Record<PartKind, number>>; ends: Partial<Record<Terminal, number>>; leg: number; tail: number } {
  const kids: number[][] = p.nodes.map(() => []);
  for (const [a, b] of p.edges) kids[a].push(b);
  const parts: Partial<Record<PartKind, number>> = {};
  const ends: Partial<Record<Terminal, number>> = {};
  const legs: number[] = [];
  let tail = NaN;
  for (const n of p.nodes) if (n.terminal && n.terminal !== 'none') ends[n.terminal] = (ends[n.terminal] ?? 0) + 1;
  for (const [a, b] of p.edges) {
    const kind = p.nodes[b].part?.kind;
    if (!kind || p.nodes[a].part?.kind === kind) continue;
    // (every eye is grown on an eye stalk part, and every mouth on a maw: a stalk is an eye carried on two
    // links or more, as grow.ts grows a stalk)
    if (kind === 'eyestalk') {
      if (kids[b].some((k) => p.nodes[k].part?.kind === 'eyestalk')) parts.eyestalk = (parts.eyestalk ?? 0) + 1;
      continue;
    }
    parts[kind] = (parts[kind] ?? 0) + 1;
    if (kind !== 'leg' && kind !== 'tail') continue;
    let len = dist(p, a, b);
    for (let cur = b; ; ) {
      const next = kids[cur].find((k) => p.nodes[k].part?.kind === kind);
      if (next === undefined) break;
      len += dist(p, cur, next);
      cur = next;
    }
    if (kind === 'leg') legs.push(len);
    else tail = Number.isNaN(tail) ? len : Math.max(tail, len);
  }
  return { parts, ends, leg: legs.length ? legs.reduce((s, x) => s + x, 0) / legs.length : NaN, tail };
}
const dist = (p: Phenotype, i: number, j: number): number => {
  const u = p.nodes[i].pos, v = p.nodes[j].pos;
  return Math.hypot(u[0] - v[0], u[1] - v[1], u[2] - v[2]);
};

/**
 * The facts a founder's names are made from.
 *
 * @param genome - The founder's genome.
 * @param phenotype - Its grown body.
 * @param traits - Its traits.
 * @param kind - Its line's kind.
 * @param ground - What grows where it lives (null: not known).
 * @returns The facts.
 */
export function factsOf(genome: Genome, phenotype: Phenotype, traits: Traits, kind: string, ground: Biome | null): NameFacts {
  const usual = KIND_USUAL[kind] ?? ANY_USUAL;
  const a = anatomy(phenotype);
  const len = Math.max(0.01, traits.length);
  const cov = genome.covering;
  const marked = cov.pattern !== 'plain' && cov.pattern !== 'gradient' && cov.patternContrast >= FAINT;
  return {
    kind,
    covering: cov.type,
    coat: coatSeen(genome.palette),
    marks: marked ? marksSeen(genome.palette) : null,
    pattern: marked ? cov.pattern : null,
    diet: traits.diet,
    habitat: traits.habitat,
    mouth: traits.mouth,
    nocturnal: traits.nocturnal,
    flies: traits.flies,
    glides: traits.glides,
    winged: traits.winged,
    legs: traits.legs,
    defense: traits.defense,
    size: traits.mass / usual[0],
    speed: traits.sprint / usual[1],
    legReach: a.leg / len / (Number.isNaN(usual[2]) ? ANY_USUAL[2] : usual[2]),
    tailReach: a.tail / len / (Number.isNaN(usual[3]) ? ANY_USUAL[3] : usual[3]),
    parts: a.parts,
    ends: a.ends,
    temper: genome.temper ?? NEUTRAL,
    ground,
  };
}

// --- colours ---------------------------------------------------------------------------------------

type Band = 'red' | 'rust' | 'brown' | 'yellow' | 'olive' | 'green' | 'cyan' | 'blue' | 'violet' | 'magenta' | 'grey';
type Tone = 'dark' | 'mid' | 'light';

/**
 * The band of hues a colour falls in (grey where it has too little colour to name).
 *
 * @param c - The colour.
 * @returns Its band.
 */
function bandOf(c: Seen): Band {
  if (c.s < 0.2) return 'grey';
  const h = c.h;
  if (h < 0.03 || h >= 0.96) return 'red';
  if (h < 0.07) return 'rust';
  if (h < 0.12) return 'brown';
  if (h < 0.19) return 'yellow';
  if (h < 0.27) return 'olive';
  if (h < 0.45) return 'green';
  if (h < 0.54) return 'cyan';
  if (h < 0.69) return 'blue';
  if (h < 0.8) return 'violet';
  return 'magenta';
}
const toneOf = (c: Seen): Tone => (c.l < 0.36 ? 'dark' : c.l > 0.6 ? 'light' : 'mid');
/**
 * Is a colour worn dull? (A coat's saturation is 0.2 to 0.55 as drawn.)
 *
 * @param c - The colour.
 * @returns True when it is dull.
 */
const dull = (c: Seen): boolean => c.s < 0.32;

/** what each band of colour is called, by tone, and when worn dull */
const COLOUR: Readonly<Record<Band, Readonly<Record<Tone | 'dull', readonly string[]>>>> = {
  red: { dark: ['Blood', 'Wine'], mid: ['Crimson', 'Ember'], light: ['Rose', 'Coral'], dull: ['Madder', 'Rust'] },
  rust: { dark: ['Rust', 'Umber'], mid: ['Copper', 'Rust', 'Ember'], light: ['Coral'], dull: ['Clay', 'Umber'] },
  brown: { dark: ['Umber', 'Sepia'], mid: ['Tawny', 'Ochre', 'Copper'], light: ['Fawn', 'Buff'], dull: ['Dun', 'Fawn'] },
  yellow: { dark: ['Bronze'], mid: ['Ochre', 'Gilded', 'Saffron'], light: ['Straw', 'Sulphur'], dull: ['Sand', 'Straw'] },
  olive: { dark: ['Olive'], mid: ['Olive', 'Lichen'], light: ['Lichen'], dull: ['Olive', 'Lichen'] },
  green: { dark: ['Moss', 'Fir'], mid: ['Moss', 'Jade'], light: ['Jade', 'Sage'], dull: ['Sage', 'Lichen'] },
  cyan: { dark: ['Verdigris'], mid: ['Verdigris'], light: ['Glacier'], dull: ['Verdigris'] },
  blue: { dark: ['Storm', 'Indigo'], mid: ['Cobalt', 'Slate'], light: ['Azure'], dull: ['Slate', 'Storm'] },
  violet: { dark: ['Bruise', 'Indigo'], mid: ['Violet', 'Bruise'], light: ['Heather'], dull: ['Heather', 'Bruise'] },
  magenta: { dark: ['Wine', 'Mulberry'], mid: ['Plum', 'Mulberry'], light: ['Rose'], dull: ['Plum', 'Wine'] },
  grey: { dark: ['Soot', 'Coal'], mid: ['Ash', 'Slate'], light: ['Pallid', 'Bone', 'Ash'], dull: [] },
};

/**
 * The words a colour may be called.
 *
 * @param c - The colour.
 * @returns The words.
 */
export function colourWords(c: Seen): string[] {
  const band = COLOUR[bandOf(c)];
  const tone = toneOf(c);
  const out = [...band[tone]];
  if (dull(c) && tone !== 'dark') for (const w of band.dull) if (!out.includes(w)) out.push(w);
  if (c.l < 0.3) out.push('Black', 'Sable');
  if (c.l > 0.62) out.push('Pale');
  return out;
}

/**
 * The word for a body's markings in their colour ("Black", "Rust"…), as a marking is said: dark.
 *
 * @param c - The markings' colour.
 * @returns The word.
 */
function markWord(c: Seen): string {
  return c.l < 0.24 || bandOf(c) === 'grey' ? 'Black' : COLOUR[bandOf(c)].dark[0];
}

/** what follows a colour, by covering: "Rust-furred", "Ash-scaled" */
const COAT_OF: Readonly<Record<CoveringType, readonly string[]>> = {
  fur: ['backed', 'furred', 'coated'],
  scales: ['scaled', 'backed'],
  feathers: ['backed', 'plumed'],
  chitin: ['backed', 'shelled'],
  slime: ['skinned'],
  skin: ['skinned', 'backed'],
  plates: ['plated', 'backed'],
  crystal: ['hued'],
};

// --- the words, each with when it is true ---------------------------------------------------------

/**
 * What a word speaks of. A name never says one thing twice: its descriptive word, its head's first half
 * and its head noun each speak of something different (no "Stilt-legged Stilt-hart").
 */
type Tag =
  | 'coat' | 'pattern' | 'size' | 'speed' | 'legs' | 'tail' | 'horns' | 'crest' | 'frill' | 'spines' | 'armour'
  | 'club' | 'barb' | 'arms' | 'eyes' | 'whiskers' | 'feelers' | 'gills' | 'pincers' | 'mouth' | 'fangs'
  | 'wings' | 'night' | 'temper' | 'carrion' | 'hunts' | 'ground' | 'herd' | 'shift' | 'none';

/** A word, what it speaks of, and when it is true. */
interface Word {
  w: string;
  tag: Tag;
  /** true of these facts (absent: always) */
  if?: (f: NameFacts) => boolean;
}

/** A head noun ('hart', 'prowler'), when it fits, what it speaks of, and its plural where that is not just -s. */
interface Head {
  w: string;
  tag?: Tag;
  if?: (f: NameFacts) => boolean;
  pl?: string;
}

const n = (f: NameFacts, k: PartKind): number => f.parts[k] ?? 0;
const e = (f: NameFacts, k: Terminal): number => f.ends[k] ?? 0;
const carnivore = (f: NameFacts): boolean => f.diet === 'carnivore';
const armoured = (f: NameFacts): boolean => n(f, 'plate') > 0 || e(f, 'carapace') > 0;
const longLegs = (f: NameFacts): boolean => f.legs >= 2 && f.legReach >= 1.35;
/** kinds that go on four legs (two, six or none is worth saying of them) */
const FOURS = new Set(['felid', 'canid', 'rodent', 'ungulate', 'ursid', 'lizard', 'crocodilian', 'mustelid', 'otter', 'chelonian', 'chimera', 'dragon']);
/** kinds whose wings are their own (a wing is worth saying of any other) */
const FLYERS = new Set(['bird', 'raptor', 'wyvern', 'dragon', 'insectoid', 'chimera']);

/** Each kind's head nouns. */
const HEADS: Readonly<Record<string, readonly Head[]>> = {
  felid: [{ w: 'cat' }, { w: 'prowler' }, { w: 'stalker', tag: 'hunts', if: carnivore }, { w: 'lynx', pl: 'lynxes' }, { w: 'pard' }, { w: 'sabre', tag: 'fangs', if: (f) => f.mouth === 'fanged' }],
  canid: [{ w: 'wolf', pl: 'wolves' }, { w: 'hound' }, { w: 'jackal' }, { w: 'courser', tag: 'speed', if: (f) => f.speed >= 0.9 }],
  rodent: [{ w: 'vole' }, { w: 'rat' }, { w: 'mouse', pl: 'mice', if: (f) => f.size <= 1.1 }, { w: 'gnawer' }, { w: 'jerboa', tag: 'legs', if: longLegs }, { w: 'dormouse', pl: 'dormice', tag: 'night', if: (f) => f.nocturnal }],
  ungulate: [{ w: 'hart' }, { w: 'buck' }, { w: 'stag', if: (f) => n(f, 'horn') > 0 }, { w: 'strider' }, { w: 'grazer', if: (f) => f.diet === 'herbivore' }, { w: 'elk', if: (f) => f.size >= 1.2 }, { w: 'horn', tag: 'horns', if: (f) => n(f, 'horn') > 0 }],
  ursid: [{ w: 'bear' }, { w: 'mauler', if: (f) => f.diet === 'carnivore' || f.diet === 'omnivore' }, { w: 'shambler' }],
  lizard: [{ w: 'skink' }, { w: 'monitor', if: (f) => f.size >= 1.2 }, { w: 'basker' }, { w: 'creeper' }, { w: 'gecko', if: (f) => f.size <= 1 }, { w: 'agama' }],
  crocodilian: [{ w: 'gavial' }, { w: 'mugger' }, { w: 'lurker', tag: 'hunts', if: carnivore }, { w: 'snapper' }, { w: 'caiman' }],
  serpent: [{ w: 'adder' }, { w: 'viper', tag: 'fangs', if: (f) => f.mouth === 'fanged' }, { w: 'racer', tag: 'speed', if: (f) => f.speed >= 1 }, { w: 'asp' }, { w: 'coil' }],
  anuran: [{ w: 'toad' }, { w: 'frog' }, { w: 'croaker' }, { w: 'leaper', tag: 'legs', if: longLegs }],
  fish: [
    { w: 'darter', tag: 'speed', if: (f) => f.speed >= 1 }, { w: 'gar' }, { w: 'perch', pl: 'perches' }, { w: 'minnow', if: (f) => f.size <= 0.8 },
    { w: 'gulper', tag: 'mouth', if: (f) => f.mouth === 'maw' }, { w: 'pike', tag: 'hunts', if: carnivore }, { w: 'shoaler', tag: 'herd', if: (f) => f.temper.herd >= 0.3 }, { w: 'loach', pl: 'loaches' }, { w: 'barb' },
  ],
  shark: [{ w: 'shark' }, { w: 'ripper', tag: 'hunts', if: carnivore }, { w: 'dogfish', pl: 'dogfish' }, { w: 'cruiser' }],
  bird: [
    { w: 'piper' }, { w: 'wren', if: (f) => f.size <= 1 }, { w: 'finch', pl: 'finches' }, { w: 'lark' }, { w: 'wader', tag: 'legs', if: longLegs },
    { w: 'thrush', pl: 'thrushes' }, { w: 'shrike', tag: 'hunts', if: carnivore }, { w: 'nightjar', tag: 'night', if: (f) => f.nocturnal },
  ],
  raptor: [{ w: 'hawk' }, { w: 'harrier' }, { w: 'kite' }, { w: 'eagle', if: (f) => f.size >= 1.2 }, { w: 'falcon', tag: 'speed', if: (f) => f.speed >= 1.1 }, { w: 'owl', tag: 'night', if: (f) => f.nocturnal }],
  crab: [{ w: 'crab' }, { w: 'scuttler' }, { w: 'crawler' }],
  insectoid: [
    { w: 'beetle', if: (f) => f.covering === 'chitin' || e(f, 'carapace') > 0 }, { w: 'borer' }, { w: 'mantis', pl: 'mantises', if: (f) => e(f, 'claw') > 0 || n(f, 'arm') > 0 },
    { w: 'weevil', tag: 'mouth', if: (f) => f.mouth === 'proboscis' }, { w: 'wasp', tag: 'barb', if: (f) => e(f, 'barb') > 0 }, { w: 'roach', pl: 'roaches' },
  ],
  arachnid: [
    { w: 'spider' }, { w: 'weaver' }, { w: 'tick', if: (f) => f.size <= 0.8 }, { w: 'harvestman', pl: 'harvestmen', tag: 'legs', if: longLegs },
    { w: 'scorpion', tag: 'barb', if: (f) => e(f, 'barb') > 0 },
  ],
  primate: [{ w: 'ape' }, { w: 'monkey' }, { w: 'loris', pl: 'lorises', tag: 'night', if: (f) => f.nocturnal }, { w: 'lemur' }, { w: 'tarsier', tag: 'night', if: (f) => f.nocturnal }],
  biped: [{ w: 'strider' }, { w: 'walker' }, { w: 'runner', tag: 'speed', if: (f) => f.speed >= 1 }, { w: 'treader' }, { w: 'stalker', tag: 'hunts', if: carnivore }],
  mustelid: [{ w: 'weasel' }, { w: 'marten' }, { w: 'stoat' }, { w: 'polecat' }, { w: 'wolverine', if: (f) => f.size >= 1.3 }, { w: 'mink', if: (f) => f.habitat === 'amphibious' }],
  otter: [{ w: 'otter' }, { w: 'mink' }],
  pinniped: [{ w: 'seal' }, { w: 'wallower' }],
  chelonian: [
    { w: 'tortoise', if: (f) => f.habitat === 'land' }, { w: 'terrapin', if: (f) => f.habitat === 'amphibious' }, { w: 'turtle', if: (f) => f.habitat === 'water' },
    { w: 'shellback' }, { w: 'snapper', tag: 'hunts', if: carnivore },
  ],
  ratite: [{ w: 'moa' }, { w: 'rhea' }, { w: 'strider' }, { w: 'cassowary', pl: 'cassowaries', tag: 'crest', if: (f) => e(f, 'crest') > 0 || n(f, 'crest') > 0 }],
  dragon: [{ w: 'drake' }, { w: 'wyrm' }, { w: 'dragon' }],
  wyvern: [{ w: 'wyvern' }, { w: 'wing', tag: 'wings' }],
  cephalopod: [{ w: 'squid', pl: 'squid' }, { w: 'cuttle' }, { w: 'inkfish', pl: 'inkfish' }, { w: 'octopod' }],
  horror: [{ w: 'maw' }, { w: 'gullet' }, { w: 'gaper' }],
  slime: [{ w: 'ooze' }, { w: 'slick' }, { w: 'sludge' }],
  urchin: [{ w: 'urchin' }, { w: 'burr' }],
  starfish: [{ w: 'star' }, { w: 'starfish', pl: 'starfish' }],
  chimera: [{ w: 'chimera' }, { w: 'mongrel' }],
  'arthro-alien': [{ w: 'crawler' }, { w: 'skitterer' }, { w: 'creeper' }],
  crystalline: [{ w: 'shard' }, { w: 'spire' }, { w: 'prism' }, { w: 'geode' }],
};
/** for a kind the table does not know */
const ANY_HEADS: readonly Head[] = [{ w: 'beast' }, { w: 'creature' }];

/** The way of life a line can change outright, and so take a new head and genus. */
export type Shift = 'ashore' | 'water' | 'flight' | 'glide' | 'legless' | 'hunter';

/** a changed line's head nouns: a fish ashore is a crawler, whatever fish it was */
const SHIFT_HEADS: Readonly<Record<Shift, readonly Head[]>> = {
  ashore: [{ w: 'crawler', tag: 'shift' }, { w: 'walker', tag: 'shift' }, { w: 'wader', tag: 'shift' }],
  water: [{ w: 'diver', tag: 'shift' }, { w: 'swimmer', tag: 'shift' }, { w: 'paddler', tag: 'shift' }],
  flight: [{ w: 'flyer', tag: 'shift' }, { w: 'wing', tag: 'shift' }, { w: 'soarer', tag: 'shift' }],
  glide: [{ w: 'glider', tag: 'shift' }, { w: 'wing', tag: 'shift' }],
  legless: [{ w: 'creeper', tag: 'shift' }, { w: 'worm', tag: 'shift' }, { w: 'slider', tag: 'shift' }],
  hunter: [{ w: 'stalker', tag: 'shift' }, { w: 'ripper', tag: 'shift' }, { w: 'reaver', tag: 'shift' }],
};

/** the first half of a head ("Fen-", "Stilt-"), by what grows where it lives */
const GROUND_HALF: Readonly<Record<Biome, readonly string[]>> = {
  deep: ['Deep'],
  shallow: ['Shoal', 'Shallows'],
  sand: ['Shore', 'Sand', 'Strand'],
  meadow: ['Meadow', 'Grass', 'Field'],
  wood: ['Wood', 'Thicket'],
  rock: ['Scree', 'Crag', 'Rock', 'Ridge'],
  marsh: ['Fen', 'Mire', 'Bog', 'Reed'],
  desert: ['Dune', 'Sand', 'Salt'],
  savanna: ['Bush', 'Veld', 'Grass'],
  jungle: ['Vine', 'Canopy', 'Jungle'],
  taiga: ['Pine', 'Taiga'],
  tundra: ['Tundra', 'Snow'],
  ice: ['Ice', 'Snow', 'Rime'],
  volcanic: ['Cinder', 'Basalt', 'Scoria'],
  alien: ['Glow', 'Lumen', 'Glass'],
};
/** …and by what its body is or does */
const BODY_HALF: readonly Word[] = [
  { w: 'Stilt', tag: 'legs', if: longLegs },
  { w: 'Thorn', tag: 'spines', if: (f) => n(f, 'spine') > 0 },
  { w: 'Shield', tag: 'armour', if: armoured },
  { w: 'Club', tag: 'club', if: (f) => e(f, 'club') > 0 },
  { w: 'Sting', tag: 'barb', if: (f) => e(f, 'barb') > 0 },
  { w: 'Night', tag: 'night', if: (f) => f.nocturnal },
  { w: 'Dusk', tag: 'night', if: (f) => f.nocturnal || f.temper.hours >= 0.5 },
  { w: 'Carrion', tag: 'carrion', if: (f) => f.temper.scav >= 0.4 },
];

/** a descriptive word, by what grows where it lives */
const GROUND_WORD: Readonly<Record<Biome, readonly string[]>> = {
  deep: ['Deepwater'],
  shallow: ['Shoal', 'Shallows'],
  sand: ['Shore', 'Strand'],
  meadow: ['Meadow'],
  wood: ['Woodland'],
  rock: ['Rock', 'Crag'],
  marsh: ['Marsh', 'Fen'],
  desert: ['Desert', 'Dune'],
  savanna: ['Savanna'],
  jungle: ['Jungle'],
  taiga: ['Taiga', 'Boreal'],
  tundra: ['Tundra', 'Snow'],
  ice: ['Snow', 'Ice', 'Rime'],
  volcanic: ['Ashen', 'Cinder'],
  alien: ['Uncanny', 'Glasswood'],
};

/** the descriptive words a body's shape, parts and habits may earn */
const BODY_WORDS: readonly Word[] = [
  { w: 'Horned', tag: 'horns', if: (f) => n(f, 'horn') > 0 && n(f, 'horn') < 4 },
  { w: 'Many-horned', tag: 'horns', if: (f) => n(f, 'horn') >= 4 },
  { w: 'Crested', tag: 'crest', if: (f) => n(f, 'crest') > 0 || e(f, 'crest') > 0 },
  { w: 'Frilled', tag: 'frill', if: (f) => n(f, 'frill') > 0 },
  { w: 'Hooded', tag: 'frill', if: (f) => n(f, 'frill') > 0 && (f.kind === 'serpent' || f.kind === 'lizard') },
  { w: 'Spined', tag: 'spines', if: (f) => n(f, 'spine') > 0 },
  { w: 'Thorn-backed', tag: 'spines', if: (f) => n(f, 'spine') >= 2 },
  { w: 'Plated', tag: 'armour', if: armoured },
  { w: 'Shielded', tag: 'armour', if: armoured },
  { w: 'Armoured', tag: 'armour', if: (f) => f.defense >= 0.45 && (KIND_DEFENCE[f.kind] ?? 0) < 0.3 },
  { w: 'Club-tailed', tag: 'club', if: (f) => e(f, 'club') > 0 },
  { w: 'Sting-tailed', tag: 'barb', if: (f) => e(f, 'barb') > 0 },
  { w: 'Many-armed', tag: 'arms', if: (f) => n(f, 'tentacle') >= 6 },
  { w: 'Tendrilled', tag: 'arms', if: (f) => n(f, 'tentacle') > 0 && f.kind !== 'cephalopod' },
  { w: 'Many-eyed', tag: 'eyes', if: (f) => e(f, 'eye') >= 4 },
  { w: 'One-eyed', tag: 'eyes', if: (f) => e(f, 'eye') === 1 },
  { w: 'Stalk-eyed', tag: 'eyes', if: (f) => n(f, 'eyestalk') > 0 },
  { w: 'Whiskered', tag: 'whiskers', if: (f) => n(f, 'whisker') > 0 || e(f, 'whisker') > 0 },
  { w: 'Feelered', tag: 'feelers', if: (f) => n(f, 'antenna') > 0 },
  { w: 'Gilled', tag: 'gills', if: (f) => f.habitat !== 'water' && (n(f, 'gill') > 0 || e(f, 'gill') > 0) },
  { w: 'Pincered', tag: 'pincers', if: (f) => e(f, 'pincer') > 0 && f.kind !== 'crab' && f.kind !== 'arachnid' },
  { w: 'Fanged', tag: 'fangs', if: (f) => f.mouth === 'fanged' },
  { w: 'Beaked', tag: 'mouth', if: (f) => f.mouth === 'beak' && f.kind !== 'bird' && f.kind !== 'raptor' && f.kind !== 'ratite' },
  { w: 'Sucker-mouthed', tag: 'mouth', if: (f) => f.mouth === 'sucker' || f.mouth === 'lamprey' },
  { w: 'Long-snouted', tag: 'mouth', if: (f) => f.mouth === 'proboscis' || f.mouth === 'trunk' },
  { w: 'Wide-mouthed', tag: 'mouth', if: (f) => f.mouth === 'maw' },
  { w: 'Sieve-mouthed', tag: 'mouth', if: (f) => f.mouth === 'baleen' },
  { w: 'Stilt-legged', tag: 'legs', if: longLegs },
  { w: 'Long-legged', tag: 'legs', if: longLegs },
  { w: 'Long-shanked', tag: 'legs', if: (f) => longLegs(f) && (f.kind === 'bird' || f.kind === 'ratite' || f.kind === 'biped') },
  { w: 'Short-legged', tag: 'legs', if: (f) => f.legs >= 2 && f.legReach <= 0.65 },
  { w: 'Two-legged', tag: 'legs', if: (f) => f.legs === 2 && FOURS.has(f.kind) },
  { w: 'Six-legged', tag: 'legs', if: (f) => f.legs === 6 && f.kind !== 'insectoid' },
  { w: 'Eight-legged', tag: 'legs', if: (f) => f.legs === 8 && f.kind !== 'arachnid' && f.kind !== 'crab' },
  { w: 'Many-legged', tag: 'legs', if: (f) => f.legs >= 10 && f.kind !== 'arthro-alien' },
  { w: 'Legless', tag: 'legs', if: (f) => f.legs === 0 && f.habitat !== 'water' && FOURS.has(f.kind) },
  { w: 'Long-tailed', tag: 'tail', if: (f) => f.tailReach >= 1.4 },
  { w: 'Bob-tailed', tag: 'tail', if: (f) => f.tailReach <= 0.5 },
  { w: 'Winged', tag: 'wings', if: (f) => f.winged && !FLYERS.has(f.kind) },
  { w: 'Gliding', tag: 'wings', if: (f) => f.glides },
  { w: 'Flying', tag: 'wings', if: (f) => f.flies && !FLYERS.has(f.kind) },
  { w: 'Giant', tag: 'size', if: (f) => f.size >= 2.2 },
  { w: 'Great', tag: 'size', if: (f) => f.size >= 1.5 && f.size < 2.2 },
  { w: 'Dwarf', tag: 'size', if: (f) => f.size <= 0.65 && f.size > 0.45 },
  { w: 'Pygmy', tag: 'size', if: (f) => f.size <= 0.45 },
  { w: 'Swift', tag: 'speed', if: (f) => f.speed >= 1.3 },
  { w: 'Lurking', tag: 'hunts', if: (f) => carnivore(f) && f.speed <= 0.85 },
  { w: 'Night', tag: 'night', if: (f) => f.nocturnal },
  { w: 'Dusk', tag: 'night', if: (f) => !f.nocturnal && f.temper.hours >= 0.5 },
  { w: 'Dawn', tag: 'night', if: (f) => !f.nocturnal && f.temper.hours <= -0.5 },
  { w: 'Bold', tag: 'temper', if: (f) => f.temper.bold >= 0.4 },
  { w: 'Shy', tag: 'temper', if: (f) => f.temper.bold <= -0.4 },
  { w: 'Wary', tag: 'temper', if: (f) => f.temper.bold <= -0.4 },
  { w: 'Herding', tag: 'herd', if: (f) => f.temper.herd >= 0.4 },
  { w: 'Solitary', tag: 'herd', if: (f) => f.temper.herd <= -0.4 },
  { w: 'Wandering', tag: 'temper', if: (f) => f.temper.roam >= 0.4 },
  { w: 'Roving', tag: 'temper', if: (f) => f.temper.roam >= 0.4 },
  { w: 'Brooding', tag: 'temper', if: (f) => f.temper.care >= 0.4 },
  { w: 'Carrion', tag: 'carrion', if: (f) => f.temper.scav >= 0.4 },
];
/**
 * What a kind's founders usually are or have (half of them or more, measured as KIND_USUAL is): a word that
 * says only this of one says little, and is seldom picked (USUAL_WEIGHT).
 */
const USUAL: Readonly<Record<string, readonly Tag[]>> = {
  felid: ['whiskers', 'night'],
  rodent: ['whiskers'],
  ungulate: ['horns'],
  lizard: ['night'],
  crocodilian: ['night'],
  serpent: ['night'],
  bird: ['wings'],
  crab: ['armour', 'pincers'],
  insectoid: ['feelers'],
  arachnid: ['eyes'],
  mustelid: ['whiskers'],
  otter: ['whiskers'],
  pinniped: ['whiskers'],
  chelonian: ['armour'],
  dragon: ['night', 'horns', 'spines'],
  wyvern: ['night', 'horns', 'barb'],
  cephalopod: ['arms', 'night'],
  horror: ['arms', 'night', 'eyes'],
  slime: ['feelers'],
  urchin: ['spines', 'eyes'],
  starfish: ['spines', 'eyes'],
  chimera: ['horns', 'night', 'wings'],
  'arthro-alien': ['feelers'],
  crystalline: ['spines', 'night', 'horns'],
};
/** a word that says only what its kind usually is weighs this share of its weight */
const USUAL_WEIGHT = 0.15;
/** each kind's usual mouths: a mouth word is said only of a mouth its kind does not usually have */
const USUAL_MOUTH: Readonly<Record<string, readonly string[]>> = {
  felid: ['fanged'], canid: ['fanged'], rodent: ['herbivore'], ungulate: ['herbivore'], ursid: ['maw'], lizard: ['fanged', 'maw'],
  crocodilian: ['fanged'], serpent: ['fanged'], anuran: ['maw'], fish: ['maw'], shark: ['fanged'], bird: ['beak'], raptor: ['beak'],
  crab: ['mandibles'], insectoid: ['mandibles'], arachnid: ['mandibles'], primate: ['maw'], biped: ['fanged'], mustelid: ['maw'],
  otter: ['maw'], pinniped: ['maw'], chelonian: ['beak'], ratite: ['beak'], dragon: ['fanged'], wyvern: ['fanged'], cephalopod: ['beak'],
  horror: ['lamprey'], slime: ['herbivore'], urchin: ['maw'], starfish: ['maw'], chimera: ['fanged', 'beak', 'maw'],
  'arthro-alien': ['mandibles'], crystalline: ['maw'],
};
/**
 * How much of its weight a word of this sort is worth for this body: all of it, a little where it says only
 * what the body's kind usually is, and nothing where it says of a mouth what its kind's mouths all are.
 *
 * @param tag - What the word speaks of.
 * @param f - The body's facts.
 * @returns The share of its weight, 0 to 1.
 */
function worth(tag: Tag, f: NameFacts): number {
  if ((tag === 'mouth' || tag === 'fangs') && USUAL_MOUTH[f.kind]?.includes(f.mouth)) return 0;
  // (most of the valley is meadow: a meadow word tells one meadow-dweller from another seldom)
  if (tag === 'ground' && f.ground === 'meadow') return 0.3;
  return USUAL[f.kind]?.includes(tag) ? USUAL_WEIGHT : 1;
}

/** a kind's usual armour (traits.defense), above which "Armoured" says nothing */
const KIND_DEFENCE: Readonly<Record<string, number>> = { crab: 0.58, chelonian: 0.5, starfish: 0.49, urchin: 0.42, dragon: 0.34, crystalline: 0.6, chimera: 0.24 };

/** what markings are called, by pattern; and as a marking of a colour ("Black-barred") */
const PATTERN_WORDS: Readonly<Partial<Record<PatternType, readonly string[]>>> = {
  spots: ['Spotted', 'Freckled', 'Speckled'],
  stripes: ['Striped', 'Barred'],
  bands: ['Banded', 'Ringed'],
  ocelli: ['Eye-spotted', 'Ocellate'],
  reticulate: ['Netted', 'Reticulate'],
  mottle: ['Mottled', 'Dappled', 'Marbled'],
};
const MARKED: Readonly<Partial<Record<PatternType, readonly string[]>>> = {
  spots: ['spotted'],
  stripes: ['barred', 'striped'],
  bands: ['banded'],
  reticulate: ['netted'],
  mottle: ['mottled'],
};

// --- the binomial ------------------------------------------------------------------------------------

type Gender = 'm' | 'f' | 'n';

/** Each kind's genus endings, and the gender each gives the name. */
const ENDINGS: Readonly<Record<string, readonly (readonly [string, Gender])[]>> = {
  felid: [['ailurus', 'm'], ['felis', 'f'], ['smilus', 'm'], ['pardus', 'm']],
  canid: [['cyon', 'm'], ['lycus', 'm'], ['thos', 'm']],
  rodent: [['mys', 'm'], ['myscus', 'm'], ['cricetus', 'm']],
  ungulate: [['cerus', 'm'], ['therium', 'n'], ['elaphus', 'm'], ['hippus', 'm']],
  ursid: [['arctos', 'm'], ['arctus', 'm'], ['ursus', 'm']],
  lizard: [['saurus', 'm'], ['scincus', 'm'], ['lacerta', 'f']],
  crocodilian: [['suchus', 'm'], ['champsa', 'f'], ['gavialis', 'm']],
  serpent: [['ophis', 'm'], ['echis', 'm'], ['elaps', 'm']],
  anuran: [['batrachus', 'm'], ['phrynus', 'm'], ['rana', 'f']],
  fish: [['ichthys', 'm'], ['perca', 'f'], ['esox', 'm']],
  shark: [['selache', 'f'], ['squalus', 'm'], ['lamna', 'f']],
  bird: [['ornis', 'm'], ['spiza', 'f'], ['turdus', 'm']],
  raptor: [['aetus', 'm'], ['hierax', 'm'], ['circus', 'm']],
  crab: [['carcinus', 'm'], ['grapsus', 'm'], ['cancer', 'm']],
  insectoid: [['cimex', 'm'], ['coris', 'f'], ['mantis', 'f'], ['carabus', 'm']],
  arachnid: [['arachne', 'f'], ['lycosa', 'f'], ['phalangium', 'n']],
  primate: [['pithecus', 'm'], ['cebus', 'm'], ['lemur', 'm']],
  biped: [['bates', 'm'], ['dromeus', 'm'], ['pedetes', 'm']],
  mustelid: [['gale', 'f'], ['ictis', 'f'], ['mustela', 'f']],
  otter: [['lutra', 'f'], ['enhydris', 'f'], ['pteronura', 'f']],
  pinniped: [['phoca', 'f'], ['otaria', 'f'], ['halichoerus', 'm']],
  chelonian: [['chelys', 'f'], ['emys', 'f'], ['testudo', 'f']],
  ratite: [['struthio', 'm'], ['dromaeus', 'm'], ['apteryx', 'f']],
  dragon: [['draco', 'm'], ['drakon', 'm'], ['saurus', 'm']],
  wyvern: [['drakon', 'm'], ['pteryx', 'f'], ['draco', 'm']],
  cephalopod: [['teuthis', 'f'], ['sepia', 'f'], ['polypus', 'm']],
  horror: [['phagus', 'm'], ['gorgo', 'f'], ['phobus', 'm']],
  slime: [['myxa', 'f'], ['gloea', 'f'], ['plasma', 'n']],
  urchin: [['echinus', 'm'], ['cidaris', 'f'], ['diadema', 'n']],
  starfish: [['aster', 'm'], ['asterias', 'm'], ['ophiura', 'f']],
  chimera: [['chimaera', 'f'], ['teras', 'n'], ['gryphus', 'm']],
  'arthro-alien': [['arthrus', 'm'], ['opsis', 'f'], ['scolex', 'm']],
  crystalline: [['lithus', 'm'], ['crystallus', 'm'], ['gemma', 'f']],
};
const ANY_ENDINGS: readonly (readonly [string, Gender])[] = [['therium', 'n'], ['zoon', 'n']];
/** endings that say something of the body: given only where it is true, and never after a root that says it too */
const ENDING_SAYS: Readonly<Record<string, readonly [Tag, (f: NameFacts) => boolean]>> = {
  cerus: ['horns', (f) => n(f, 'horn') > 0],
  smilus: ['fangs', (f) => f.mouth === 'fanged'],
  mantis: ['none', (f) => e(f, 'claw') > 0 || n(f, 'arm') > 0],
};

/** each kind as the first half of a changed line's genus (Ichthyo-pus: fish-foot) */
const STEM: Readonly<Record<string, string>> = {
  felid: 'Ailuro', canid: 'Cyno', rodent: 'Myo', ungulate: 'Elapho', ursid: 'Arcto', lizard: 'Sauro', crocodilian: 'Sucho',
  serpent: 'Ophio', anuran: 'Batracho', fish: 'Ichthyo', shark: 'Selacho', bird: 'Ornitho', raptor: 'Aeto', crab: 'Carcino',
  insectoid: 'Entomo', arachnid: 'Arachno', primate: 'Pitheco', biped: 'Dipodo', mustelid: 'Galeo', otter: 'Lutro', pinniped: 'Phoco',
  chelonian: 'Chelono', ratite: 'Struthio', dragon: 'Dracono', wyvern: 'Dracono', cephalopod: 'Teutho', horror: 'Phobo', slime: 'Myxo',
  urchin: 'Echino', starfish: 'Astero', chimera: 'Terato', 'arthro-alien': 'Arthro', crystalline: 'Crystallo',
};
/** a changed line's genus ending: foot, swimmer, wing, snake, robber */
const SHIFT_ENDING: Readonly<Record<Shift, readonly [string, Gender]>> = {
  ashore: ['pus', 'm'],
  water: ['nectes', 'm'],
  flight: ['pteryx', 'f'],
  glide: ['pteryx', 'f'],
  legless: ['ophis', 'm'],
  hunter: ['lestes', 'm'],
};

/** Greek first halves of a genus, each with when it is true */
const ROOTS: readonly Word[] = [
  { w: 'Dolicho', tag: 'legs', if: (f) => f.legs >= 2 && f.legReach >= 1.25 },
  { w: 'Brachy', tag: 'legs', if: (f) => f.legs >= 2 && f.legReach <= 0.7 },
  { w: 'Macro', tag: 'size', if: (f) => f.size >= 1.5 },
  { w: 'Mega', tag: 'size', if: (f) => f.size >= 2.2 },
  { w: 'Micro', tag: 'size', if: (f) => f.size <= 0.65 },
  { w: 'Nano', tag: 'size', if: (f) => f.size <= 0.45 },
  { w: 'Tachy', tag: 'speed', if: (f) => f.speed >= 1.25 },
  { w: 'Brady', tag: 'speed', if: (f) => f.speed <= 0.75 },
  { w: 'Cerato', tag: 'horns', if: (f) => n(f, 'horn') > 0 },
  { w: 'Lopho', tag: 'crest', if: (f) => n(f, 'crest') > 0 || e(f, 'crest') > 0 },
  { w: 'Acantho', tag: 'spines', if: (f) => n(f, 'spine') > 0 },
  { w: 'Thyreo', tag: 'armour', if: armoured },
  { w: 'Pachy', tag: 'armour', if: (f) => f.defense >= 0.45 },
  { w: 'Coryno', tag: 'club', if: (f) => e(f, 'club') > 0 },
  { w: 'Kentro', tag: 'barb', if: (f) => e(f, 'barb') > 0 },
  { w: 'Ommato', tag: 'eyes', if: (f) => e(f, 'eye') >= 4 },
  { w: 'Chaeto', tag: 'whiskers', if: (f) => n(f, 'whisker') > 0 || e(f, 'whisker') > 0 },
  { w: 'Odonto', tag: 'fangs', if: (f) => f.mouth === 'fanged' },
  { w: 'Rhyncho', tag: 'mouth', if: (f) => f.mouth === 'proboscis' || f.mouth === 'trunk' },
  { w: 'Chasmo', tag: 'mouth', if: (f) => f.mouth === 'maw' || f.mouth === 'lamprey' },
  { w: 'Ptero', tag: 'wings', if: (f) => f.winged && !FLYERS.has(f.kind) },
  { w: 'Hexa', tag: 'legs', if: (f) => f.legs === 6 && f.kind !== 'insectoid' },
  { w: 'Octo', tag: 'legs', if: (f) => f.legs === 8 && f.kind !== 'arachnid' && f.kind !== 'crab' },
  { w: 'Myrio', tag: 'legs', if: (f) => f.legs >= 10 && f.kind !== 'arthro-alien' },
  { w: 'Cirro', tag: 'arms', if: (f) => n(f, 'tentacle') > 0 },
  { w: 'Branchio', tag: 'gills', if: (f) => f.habitat !== 'water' && (n(f, 'gill') > 0 || e(f, 'gill') > 0) },
  { w: 'Melano', tag: 'coat', if: (f) => f.coat.l < 0.33 },
  { w: 'Leuco', tag: 'coat', if: (f) => f.coat.l > 0.62 },
  { w: 'Polio', tag: 'coat', if: (f) => bandOf(f.coat) === 'grey' },
  { w: 'Spodo', tag: 'coat', if: (f) => bandOf(f.coat) === 'grey' && f.coat.l >= 0.4 },
  { w: 'Erythro', tag: 'coat', if: (f) => (bandOf(f.coat) === 'red' || bandOf(f.coat) === 'rust') && toneOf(f.coat) !== 'dark' },
  { w: 'Pyrrho', tag: 'coat', if: (f) => bandOf(f.coat) === 'rust' && !dull(f.coat) },
  { w: 'Phaeo', tag: 'coat', if: (f) => (bandOf(f.coat) === 'brown' || bandOf(f.coat) === 'rust') && (dull(f.coat) || toneOf(f.coat) === 'dark') },
  { w: 'Xantho', tag: 'coat', if: (f) => bandOf(f.coat) === 'yellow' },
  { w: 'Chryso', tag: 'coat', if: (f) => bandOf(f.coat) === 'yellow' && !dull(f.coat) },
  { w: 'Chloro', tag: 'coat', if: (f) => bandOf(f.coat) === 'green' || bandOf(f.coat) === 'olive' },
  { w: 'Cyano', tag: 'coat', if: (f) => (bandOf(f.coat) === 'cyan' || bandOf(f.coat) === 'blue') && !dull(f.coat) },
  { w: 'Glauco', tag: 'coat', if: (f) => (bandOf(f.coat) === 'cyan' || bandOf(f.coat) === 'blue') && dull(f.coat) },
  { w: 'Iantho', tag: 'coat', if: (f) => bandOf(f.coat) === 'violet' },
  { w: 'Porphyro', tag: 'coat', if: (f) => bandOf(f.coat) === 'magenta' || bandOf(f.coat) === 'violet' },
  { w: 'Sticto', tag: 'pattern', if: (f) => f.pattern === 'spots' || f.pattern === 'ocelli' },
  { w: 'Grammo', tag: 'pattern', if: (f) => f.pattern === 'stripes' },
  { w: 'Zono', tag: 'pattern', if: (f) => f.pattern === 'bands' },
  { w: 'Poikilo', tag: 'pattern', if: (f) => f.pattern === 'mottle' || f.pattern === 'reticulate' },
  { w: 'Nycto', tag: 'night', if: (f) => f.nocturnal },
  { w: 'Sarco', tag: 'hunts', if: carnivore },
  { w: 'Necro', tag: 'carrion', if: (f) => f.temper.scav >= 0.4 },
  { w: 'Antho', tag: 'mouth', if: (f) => f.diet === 'nectar' },
  { w: 'Ethmo', tag: 'mouth', if: (f) => f.diet === 'filter' },
  { w: 'Limno', tag: 'ground', if: (f) => f.ground === 'marsh' || f.ground === 'shallow' },
  { w: 'Helo', tag: 'ground', if: (f) => f.ground === 'marsh' },
  { w: 'Bathy', tag: 'ground', if: (f) => f.ground === 'deep' },
  { w: 'Psammo', tag: 'ground', if: (f) => f.ground === 'sand' || f.ground === 'desert' },
  { w: 'Eremo', tag: 'ground', if: (f) => f.ground === 'desert' },
  { w: 'Oreo', tag: 'ground', if: (f) => f.ground === 'rock' },
  { w: 'Petro', tag: 'ground', if: (f) => f.ground === 'rock' },
  { w: 'Hylo', tag: 'ground', if: (f) => f.ground === 'wood' || f.ground === 'jungle' || f.ground === 'taiga' },
  { w: 'Chiono', tag: 'ground', if: (f) => f.ground === 'ice' || f.ground === 'tundra' },
  { w: 'Cryo', tag: 'ground', if: (f) => f.ground === 'ice' },
  { w: 'Pedio', tag: 'ground', if: (f) => f.ground === 'meadow' || f.ground === 'savanna' },
];
/** first halves that claim nothing, for when every true one is taken */
const PLAIN_ROOTS: readonly Word[] = [{ w: 'Neo', tag: 'none' }, { w: 'Para', tag: 'none' }, { w: 'Pseudo', tag: 'none' }, { w: 'Eo', tag: 'none' }];

/**
 * Latin second names (in the masculine; see `inflect`), each with when it is true. An irregular one gives
 * its three genders itself; one marked `same` is the same in all three.
 */
interface Epithet extends Word {
  forms?: readonly [string, string, string];
  same?: true;
}
const EPITHETS: readonly Epithet[] = [
  // its colour
  { w: 'cinereus', tag: 'coat', if: (f) => bandOf(f.coat) === 'grey' && f.coat.l >= 0.4 },
  { w: 'griseus', tag: 'coat', if: (f) => bandOf(f.coat) === 'grey' },
  { w: 'pallidus', tag: 'coat', if: (f) => f.coat.l > 0.6 },
  { w: 'albidus', tag: 'coat', if: (f) => f.coat.l > 0.64 && f.coat.s < 0.26 },
  { w: 'niger', tag: 'coat', if: (f) => f.coat.l < 0.3, forms: ['niger', 'nigra', 'nigrum'] },
  { w: 'ater', tag: 'coat', if: (f) => f.coat.l < 0.3 && f.coat.s < 0.26, forms: ['ater', 'atra', 'atrum'] },
  { w: 'fuscus', tag: 'coat', if: (f) => (bandOf(f.coat) === 'rust' || bandOf(f.coat) === 'brown') && f.coat.l < 0.42 },
  { w: 'rufus', tag: 'coat', if: (f) => bandOf(f.coat) === 'red' || bandOf(f.coat) === 'rust' },
  { w: 'sanguineus', tag: 'coat', if: (f) => bandOf(f.coat) === 'red' && !dull(f.coat) },
  { w: 'ferrugineus', tag: 'coat', if: (f) => bandOf(f.coat) === 'rust' || (bandOf(f.coat) === 'brown' && dull(f.coat)) },
  { w: 'aureus', tag: 'coat', if: (f) => bandOf(f.coat) === 'yellow' && !dull(f.coat) },
  { w: 'flavus', tag: 'coat', if: (f) => bandOf(f.coat) === 'yellow' },
  { w: 'ochraceus', tag: 'coat', if: (f) => bandOf(f.coat) === 'brown' || bandOf(f.coat) === 'yellow' },
  { w: 'fulvus', tag: 'coat', if: (f) => bandOf(f.coat) === 'brown' && toneOf(f.coat) === 'mid' },
  { w: 'viridis', tag: 'coat', if: (f) => bandOf(f.coat) === 'green' || bandOf(f.coat) === 'olive' },
  { w: 'olivaceus', tag: 'coat', if: (f) => bandOf(f.coat) === 'olive' },
  { w: 'caeruleus', tag: 'coat', if: (f) => bandOf(f.coat) === 'blue' },
  { w: 'cyaneus', tag: 'coat', if: (f) => (bandOf(f.coat) === 'cyan' || bandOf(f.coat) === 'blue') && !dull(f.coat) },
  { w: 'glaucus', tag: 'coat', if: (f) => (bandOf(f.coat) === 'cyan' || bandOf(f.coat) === 'blue') && dull(f.coat) },
  { w: 'violaceus', tag: 'coat', if: (f) => bandOf(f.coat) === 'violet' },
  { w: 'purpureus', tag: 'coat', if: (f) => bandOf(f.coat) === 'violet' || bandOf(f.coat) === 'magenta' },
  { w: 'roseus', tag: 'coat', if: (f) => (bandOf(f.coat) === 'magenta' || bandOf(f.coat) === 'red') && toneOf(f.coat) === 'light' },
  { w: 'plumbeus', tag: 'coat', if: (f) => bandOf(f.coat) === 'grey' && f.coat.l < 0.45 },
  { w: 'lividus', tag: 'coat', if: (f) => (bandOf(f.coat) === 'violet' || bandOf(f.coat) === 'blue') && dull(f.coat) },
  // its markings
  { w: 'maculatus', tag: 'pattern', if: (f) => f.pattern === 'spots' },
  { w: 'guttatus', tag: 'pattern', if: (f) => f.pattern === 'spots' },
  { w: 'punctatus', tag: 'pattern', if: (f) => f.pattern === 'spots' },
  { w: 'striatus', tag: 'pattern', if: (f) => f.pattern === 'stripes' },
  { w: 'lineatus', tag: 'pattern', if: (f) => f.pattern === 'stripes' },
  { w: 'fasciatus', tag: 'pattern', if: (f) => f.pattern === 'bands' },
  { w: 'annulatus', tag: 'pattern', if: (f) => f.pattern === 'bands' },
  { w: 'zonatus', tag: 'pattern', if: (f) => f.pattern === 'bands' },
  { w: 'ocellatus', tag: 'pattern', if: (f) => f.pattern === 'ocelli' },
  { w: 'reticulatus', tag: 'pattern', if: (f) => f.pattern === 'reticulate' },
  { w: 'marmoratus', tag: 'pattern', if: (f) => f.pattern === 'mottle' },
  { w: 'variegatus', tag: 'pattern', if: (f) => f.pattern === 'mottle' || f.pattern === 'reticulate' },
  // its body
  { w: 'cornutus', tag: 'horns', if: (f) => n(f, 'horn') > 0 },
  { w: 'bicornis', tag: 'horns', if: (f) => n(f, 'horn') === 2 },
  { w: 'multicornis', tag: 'horns', if: (f) => n(f, 'horn') >= 4 },
  { w: 'cristatus', tag: 'crest', if: (f) => n(f, 'crest') > 0 || e(f, 'crest') > 0 },
  { w: 'spinosus', tag: 'spines', if: (f) => n(f, 'spine') > 0 },
  { w: 'horridus', tag: 'spines', if: (f) => n(f, 'spine') >= 2 },
  { w: 'echinatus', tag: 'spines', if: (f) => n(f, 'spine') > 0 },
  { w: 'loricatus', tag: 'armour', if: armoured },
  { w: 'scutatus', tag: 'armour', if: armoured },
  { w: 'clavatus', tag: 'club', if: (f) => e(f, 'club') > 0 },
  { w: 'aculeatus', tag: 'barb', if: (f) => e(f, 'barb') > 0 },
  { w: 'longipes', tag: 'legs', if: longLegs, same: true },
  { w: 'brevipes', tag: 'legs', if: (f) => f.legs >= 2 && f.legReach <= 0.65, same: true },
  { w: 'multipes', tag: 'legs', if: (f) => f.legs >= 8 && f.kind !== 'arachnid' && f.kind !== 'crab' && f.kind !== 'arthro-alien', same: true },
  { w: 'hexapus', tag: 'legs', if: (f) => f.legs === 6 && f.kind !== 'insectoid', same: true },
  { w: 'apus', tag: 'legs', if: (f) => f.legs === 0 && FOURS.has(f.kind), same: true },
  { w: 'longicaudatus', tag: 'tail', if: (f) => f.tailReach >= 1.4 },
  { w: 'brevicaudatus', tag: 'tail', if: (f) => f.tailReach <= 0.5 },
  { w: 'alatus', tag: 'wings', if: (f) => f.winged },
  { w: 'volans', tag: 'wings', if: (f) => f.flies, same: true },
  { w: 'volitans', tag: 'wings', if: (f) => f.glides, same: true },
  { w: 'dentatus', tag: 'fangs', if: (f) => f.mouth === 'fanged' },
  { w: 'rostratus', tag: 'mouth', if: (f) => f.mouth === 'beak' || f.mouth === 'proboscis' },
  { w: 'proboscideus', tag: 'mouth', if: (f) => f.mouth === 'proboscis' || f.mouth === 'trunk' },
  { w: 'barbatus', tag: 'whiskers', if: (f) => n(f, 'whisker') > 0 || e(f, 'whisker') > 0 },
  { w: 'oculatus', tag: 'eyes', if: (f) => e(f, 'eye') >= 4 },
  { w: 'cyclops', tag: 'eyes', if: (f) => e(f, 'eye') === 1, same: true },
  { w: 'tentaculatus', tag: 'arms', if: (f) => n(f, 'tentacle') > 0 },
  { w: 'branchiatus', tag: 'gills', if: (f) => f.habitat !== 'water' && (n(f, 'gill') > 0 || e(f, 'gill') > 0) },
  { w: 'giganteus', tag: 'size', if: (f) => f.size >= 2.2 },
  { w: 'gigas', tag: 'size', if: (f) => f.size >= 2.2, same: true },
  { w: 'maximus', tag: 'size', if: (f) => f.size >= 1.5 },
  { w: 'magnus', tag: 'size', if: (f) => f.size >= 1.5 },
  { w: 'pumilus', tag: 'size', if: (f) => f.size <= 0.45 },
  { w: 'nanus', tag: 'size', if: (f) => f.size <= 0.65 },
  { w: 'minutus', tag: 'size', if: (f) => f.size <= 0.45 },
  { w: 'velox', tag: 'speed', if: (f) => f.speed >= 1.25, same: true },
  { w: 'celer', tag: 'speed', if: (f) => f.speed >= 1.25, forms: ['celer', 'celeris', 'celere'] },
  { w: 'tardus', tag: 'speed', if: (f) => f.speed <= 0.75 },
  { w: 'natans', tag: 'none', if: (f) => f.habitat === 'water', same: true },
  { w: 'reptans', tag: 'legs', if: (f) => f.legs === 0 && f.habitat !== 'water', same: true },
  // its habits
  { w: 'nocturnus', tag: 'night', if: (f) => f.nocturnal },
  { w: 'noctivagus', tag: 'night', if: (f) => f.nocturnal },
  { w: 'lucifugus', tag: 'night', if: (f) => f.nocturnal },
  { w: 'vespertinus', tag: 'night', if: (f) => !f.nocturnal && f.temper.hours >= 0.5 },
  { w: 'matutinus', tag: 'night', if: (f) => !f.nocturnal && f.temper.hours <= -0.5 },
  { w: 'ferox', tag: 'hunts', if: carnivore, same: true },
  { w: 'rapax', tag: 'hunts', if: carnivore, same: true },
  { w: 'vorax', tag: 'hunts', if: (f) => f.diet === 'carnivore' || f.diet === 'omnivore', same: true },
  { w: 'insidiosus', tag: 'hunts', if: (f) => carnivore(f) && f.speed <= 0.85 },
  { w: 'pascens', tag: 'mouth', if: (f) => f.diet === 'herbivore', same: true },
  { w: 'vulturinus', tag: 'carrion', if: (f) => f.temper.scav >= 0.4 },
  { w: 'gregarius', tag: 'herd', if: (f) => f.temper.herd >= 0.4 },
  { w: 'solitarius', tag: 'herd', if: (f) => f.temper.herd <= -0.4 },
  { w: 'vagans', tag: 'temper', if: (f) => f.temper.roam >= 0.4, same: true },
  { w: 'errans', tag: 'temper', if: (f) => f.temper.roam >= 0.4, same: true },
  { w: 'audax', tag: 'temper', if: (f) => f.temper.bold >= 0.4, same: true },
  { w: 'timidus', tag: 'temper', if: (f) => f.temper.bold <= -0.4 },
  { w: 'pavidus', tag: 'temper', if: (f) => f.temper.bold <= -0.4 },
  // where it lives
  { w: 'palustris', tag: 'ground', if: (f) => f.ground === 'marsh' },
  { w: 'uliginosus', tag: 'ground', if: (f) => f.ground === 'marsh' },
  { w: 'limosus', tag: 'ground', if: (f) => f.ground === 'marsh' || f.ground === 'shallow' },
  { w: 'lacustris', tag: 'ground', if: (f) => f.ground === 'shallow' || f.ground === 'deep' },
  { w: 'profundus', tag: 'ground', if: (f) => f.ground === 'deep' },
  { w: 'riparius', tag: 'ground', if: (f) => f.ground === 'sand' || f.ground === 'shallow' },
  { w: 'litoralis', tag: 'ground', if: (f) => f.ground === 'sand' },
  { w: 'arenarius', tag: 'ground', if: (f) => f.ground === 'sand' || f.ground === 'desert' },
  { w: 'eremicus', tag: 'ground', if: (f) => f.ground === 'desert' },
  { w: 'saxatilis', tag: 'ground', if: (f) => f.ground === 'rock' },
  { w: 'rupestris', tag: 'ground', if: (f) => f.ground === 'rock' },
  { w: 'montanus', tag: 'ground', if: (f) => f.ground === 'rock' },
  { w: 'pratensis', tag: 'ground', if: (f) => f.ground === 'meadow' },
  { w: 'campestris', tag: 'ground', if: (f) => f.ground === 'meadow' || f.ground === 'savanna' },
  { w: 'silvestris', tag: 'ground', if: (f) => f.ground === 'wood' || f.ground === 'taiga' || f.ground === 'jungle' },
  { w: 'silvaticus', tag: 'ground', if: (f) => f.ground === 'wood' },
  { w: 'ustulatus', tag: 'ground', if: (f) => f.ground === 'volcanic' },
  { w: 'vulcanius', tag: 'ground', if: (f) => f.ground === 'volcanic' },
  { w: 'peregrinus', tag: 'ground', if: (f) => f.ground === 'alien' },
  { w: 'nemoralis', tag: 'ground', if: (f) => f.ground === 'wood' },
  { w: 'umbratilis', tag: 'ground', if: (f) => f.ground === 'wood' || f.ground === 'jungle' },
  { w: 'tropicus', tag: 'ground', if: (f) => f.ground === 'jungle' },
  { w: 'borealis', tag: 'ground', if: (f) => f.ground === 'taiga' || f.ground === 'tundra' },
  { w: 'nivalis', tag: 'ground', if: (f) => f.ground === 'ice' || f.ground === 'tundra' },
  { w: 'glacialis', tag: 'ground', if: (f) => f.ground === 'ice' },
];
/** second names that claim nothing, for when every true one is taken in its genus */
const PLAIN_EPITHETS: readonly Epithet[] = [
  { w: 'novus', tag: 'none' }, { w: 'insolitus', tag: 'none' }, { w: 'mirabilis', tag: 'none' }, { w: 'ignotus', tag: 'none' },
  { w: 'obscurus', tag: 'none' }, { w: 'dubius', tag: 'none' }, { w: 'singularis', tag: 'none' }, { w: 'rarus', tag: 'none' },
];

/**
 * A Latin adjective in a gender: -us/-a/-um, -is/-is/-e, or as it is given.
 *
 * @param ep - The second name.
 * @param g - The genus' gender.
 * @returns The word in that gender.
 */
function inflect(ep: Epithet, g: Gender): string {
  const i = g === 'm' ? 0 : g === 'f' ? 1 : 2;
  if (ep.forms) return ep.forms[i];
  if (ep.same) return ep.w;
  if (ep.w.endsWith('us')) return ep.w.slice(0, -2) + ['us', 'a', 'um'][i];
  if (ep.w.endsWith('is')) return ep.w.slice(0, -2) + ['is', 'is', 'e'][i];
  return ep.w;
}

/**
 * A genus from a first half and an ending ("Argyro" + "ichthys": Argyrichthys).
 *
 * @param root - The first half.
 * @param ending - The ending.
 * @returns The genus.
 */
function join(root: string, ending: string): string {
  return /[aeiou]$/.test(root) && /^[aeiou]/.test(ending) ? root.slice(0, -1) + ending : root + ending;
}

/** every genus ending, longest first (a genus' gender is its ending's) */
const ALL_ENDINGS: readonly (readonly [string, Gender])[] = [...Object.values(ENDINGS).flat(), ...ANY_ENDINGS, ...Object.values(SHIFT_ENDING)].sort((a, b) => b[0].length - a[0].length);

/**
 * A genus' gender, by its ending (masculine where the ending is not one of these).
 *
 * @param genus - The genus.
 * @returns Its gender.
 */
export function genderOf(genus: string): Gender {
  const g = genus.toLowerCase();
  return ALL_ENDINGS.find(([end]) => g.endsWith(end))?.[1] ?? 'm';
}

// --- picking ---------------------------------------------------------------------------------------

/**
 * Words in an order: each next one drawn with its weight among those left, by hashes of `seed` and `salt`
 * (whole-number weights, so the draw is exact).
 *
 * @param items - The words and their weights.
 * @param seed - The naming's seed.
 * @param salt - What is being picked.
 * @returns The words, in order.
 */
function ordered<T>(items: readonly { v: T; weight: number }[], seed: number, salt: number): T[] {
  const left = items.filter((x) => x.weight > 0).map((x) => ({ ...x, weight: Math.max(1, Math.round(x.weight)) }));
  const out: T[] = [];
  for (let k = 0; left.length > 0; k++) {
    let total = 0;
    for (const x of left) total += x.weight;
    let r = Math.floor(unitHash(seed, salt, k) * total);
    let i = 0;
    while (r >= left[i].weight) r -= left[i++].weight;
    out.push(left[i].v);
    left.splice(i, 1);
  }
  return out;
}

/** how much each sort of word weighs, together, when a name is first given */
const WEIGHT: Readonly<Partial<Record<Tag, number>>> = { coat: 12, pattern: 10, size: 14, ground: 8, night: 5, temper: 6, herd: 4, hunts: 4 };
/** every other sort of word (the body's parts and build) */
const BODY_WEIGHT = 10;

/** A word picked to describe, and what it speaks of. */
interface Describer {
  w: string;
  tag: Tag;
}

/**
 * The descriptive words true of a body, each sort's weight shared among its words (a word new since its
 * parent weighing four times as much).
 *
 * @param f - The facts.
 * @param was - Its parent's facts (null: a founder).
 * @returns The words and their weights.
 */
function describers(f: NameFacts, was: NameFacts | null): { v: Describer; weight: number }[] {
  const out: Describer[] = [];
  const colours = colourWords(f.coat);
  for (const c of colours) {
    out.push({ w: c, tag: 'coat' });
    for (const s of COAT_OF[f.covering]) out.push({ w: `${c}-${s}`, tag: 'coat' });
  }
  if (f.pattern) {
    for (const w of PATTERN_WORDS[f.pattern] ?? []) out.push({ w, tag: 'pattern' });
    if (f.pattern === 'mottle' && f.covering === 'fur') out.push({ w: 'Brindled', tag: 'pattern' });
    if (f.marks) for (const m of MARKED[f.pattern] ?? []) out.push({ w: `${markWord(f.marks)}-${m}`, tag: 'pattern' });
  }
  for (const b of BODY_WORDS) if (!b.if || b.if(f)) out.push({ w: b.w, tag: b.tag });
  if (f.ground) for (const w of GROUND_WORD[f.ground]) out.push({ w, tag: 'ground' });
  if (was) {
    // (against its parent: a daughter half again as heavy is the greater, two thirds as heavy the lesser)
    const r = f.size / was.size;
    if (r >= 1.3) out.push({ w: 'Greater', tag: 'size' });
    if (r <= 0.77) out.push({ w: 'Lesser', tag: 'size' });
  }
  const before = was ? new Set(describers(was, null).map((x) => x.v.w)) : null;
  const count = new Map<Tag, number>();
  for (const p of out) count.set(p.tag, (count.get(p.tag) ?? 0) + 1);
  return out.map((p) => {
    const share = ((WEIGHT[p.tag] ?? BODY_WEIGHT) * worth(p.tag, f)) / (count.get(p.tag) ?? 1);
    const fresh = before && !before.has(p.w) ? 4 : 1;
    // (a word against its parent is all about what is new)
    const rel = p.w === 'Greater' || p.w === 'Lesser' ? 6 : 1;
    return { v: p, weight: share > 0 ? Math.max(1, Math.round(share * 6 * fresh * rel)) : 0 };
  });
}

/** A head picked: the whole of it as written ("Stilt-hart"), and what its two halves speak of. */
interface HeadPick {
  w: string;
  tags: Tag[];
}

/**
 * The heads a body may have, a first half or none before each fitting noun.
 *
 * @param f - The facts.
 * @param nouns - The nouns to choose among.
 * @returns The heads and their weights.
 */
function heads(f: NameFacts, nouns: readonly Head[]): { v: HeadPick; weight: number }[] {
  const out: { v: HeadPick; weight: number }[] = [];
  const halves: Describer[] = [];
  if (f.ground) for (const w of GROUND_HALF[f.ground]) halves.push({ w, tag: 'ground' });
  for (const b of BODY_HALF) if (!b.if || b.if(f)) halves.push({ w: b.w, tag: b.tag });
  for (const h of nouns) {
    if (h.if && !h.if(f)) continue;
    const t = h.tag ?? 'none';
    out.push({ v: { w: cap(h.w), tags: [t] }, weight: 12 });
    for (const half of halves) {
      if (half.tag === t) continue;
      out.push({ v: { w: `${half.w}-${h.w}`, tags: [t, half.tag] }, weight: Math.max(1, Math.round((24 * worth(half.tag, f)) / halves.length)) });
    }
  }
  return out;
}
const cap = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);

/**
 * A word's plural, by the rules English keeps (the heads that break them say so themselves).
 *
 * @param w - The word.
 * @returns Its plural.
 */
function pluralWord(w: string): string {
  if (/(s|x|z|ch|sh)$/.test(w)) return w + 'es';
  if (/[^aeiou]y$/.test(w)) return w.slice(0, -1) + 'ies';
  return w + 's';
}

/** every head noun's own plural, where it breaks the rules */
const PLURALS: ReadonlyMap<string, string> = new Map(
  [...Object.values(HEADS).flat(), ...Object.values(SHIFT_HEADS).flat()].filter((h) => h.pl).map((h) => [h.w, h.pl!] as const),
);

/**
 * A species' name in the plural ("Ash-backed Stilt-harts", "Pale Inkfish"). A name from before these names
 * ("rodent α") is its own plural.
 *
 * @param name - The species' name.
 * @returns The plural.
 */
export function pluralOf(name: string): string {
  if (/[α-ω]\d*$/.test(name)) return name;
  const m = /^(.*?)([A-Za-z]+)$/.exec(name);
  if (!m) return name;
  const [, before, last] = m;
  const lower = last.toLowerCase();
  const pl = PLURALS.get(lower) ?? pluralWord(lower);
  return before + (last === lower ? pl : cap(pl));
}

/**
 * A count of a species: "1 Ash-backed Stilt-hart", "4 Ash-backed Stilt-harts".
 *
 * @param count - How many.
 * @param name - The species' name.
 * @returns The words.
 */
export function counted(count: number, name: string): string {
  return `${count} ${count === 1 ? name : pluralOf(name)}`;
}

// --- naming --------------------------------------------------------------------------------------

/** A species' two names. */
export interface SpeciesNames {
  /** its common name: "Ash-backed Stilt-hart" */
  name: string;
  /** its binomial: "Dolichocerus cinereus" */
  latin: string;
}

/** What a new species is named from, and the names its world has used already. */
export interface Naming {
  facts: NameFacts;
  /** the species it came from, by branching off, by a whole line's change, or by breeding (none: a founder) */
  parent: { name: string; latin?: string; facts: NameFacts } | null;
  /** every common name, binomial and genus its world has given, its dead's included */
  taken: { names: ReadonlySet<string>; latins: ReadonlySet<string>; genera: ReadonlySet<string> };
  /** the naming's seed (from the world's seed and the species' id) */
  seed: number;
}

/**
 * The way of life a line has changed outright since its parent, if it has (the first that holds, in this
 * order: ashore, into the water, flight, gliding, legless, hunting).
 *
 * @param was - The parent's facts.
 * @param now - The new species' facts.
 * @returns The change, or null.
 */
export function shiftOf(was: NameFacts, now: NameFacts): Shift | null {
  if (was.habitat === 'water' && now.habitat !== 'water' && now.legs > 0) return 'ashore';
  if (was.habitat !== 'water' && now.habitat === 'water') return 'water';
  if (!was.flies && now.flies) return 'flight';
  if (!was.flies && !was.glides && now.glides) return 'glide';
  if (was.legs > 0 && now.legs === 0 && now.habitat !== 'water') return 'legless';
  if (was.diet !== 'carnivore' && now.diet === 'carnivore') return 'hunter';
  return null;
}

/**
 * A head's noun: its last half ("Stilt-hart": hart).
 *
 * @param head - The head, as written.
 * @returns The noun, lower case.
 */
function nounOf(head: string): string {
  const parts = head.split('-');
  return parts[parts.length - 1].toLowerCase();
}

/**
 * A new species' names: a founder's from its facts alone; a daughter's keeping its parent's head and genus
 * (a new head and genus where its way of life has changed outright), with a new descriptive word and second
 * name. Never a name its world has given before.
 *
 * @param nm - What it is named from.
 * @returns Its names.
 */
export function nameSpecies(nm: Naming): SpeciesNames {
  const { facts: f, taken, seed } = nm;
  const parent = nm.parent?.latin ? nm.parent : null;
  const was = parent ? parent.facts : null;
  const shift = was ? shiftOf(was, f) : null;
  const kept = parent && !shift;

  // the head: its parent's, or a new one
  let headChoices: HeadPick[];
  if (kept) {
    const head = parent.name.split(' ').pop()!;
    headChoices = [{ w: head, tags: [] }];
  } else {
    const nouns = shift ? SHIFT_HEADS[shift] : (HEADS[f.kind] ?? ANY_HEADS);
    headChoices = ordered(heads(f, nouns), seed, 0x4ead);
  }
  // (a head noun says one thing; its descriptive word must say another)
  const headTags = (h: HeadPick): Set<Tag> => {
    if (h.tags.length > 0) return new Set(h.tags);
    const noun = nounOf(h.w);
    const all = [...Object.values(HEADS).flat(), ...Object.values(SHIFT_HEADS).flat()];
    const t = new Set<Tag>(all.filter((x) => x.w === noun && x.tag).map((x) => x.tag!));
    for (const half of h.w.split('-').slice(0, -1)) {
      for (const b of BODY_HALF) if (b.w === half) t.add(b.tag);
      for (const g of Object.values(GROUND_HALF)) if (g.includes(half)) t.add('ground');
    }
    return t;
  };
  const was1 = parent ? parent.name.split(' ').slice(0, -1).join(' ') : null;
  const words = ordered(describers(f, was), seed, 0xde5c).filter((p) => p.w !== was1);
  let name: string | null = null;
  for (const h of headChoices.slice(0, 12)) {
    const tags = headTags(h);
    for (const p of words) {
      if (tags.has(p.tag)) continue;
      // (nor say the same word twice: "Snow Snow-star")
      if (h.w.split('-').includes(p.w)) continue;
      const c = `${p.w} ${h.w}`;
      if (!taken.names.has(c)) {
        name = c;
        break;
      }
    }
    if (name) break;
  }
  // (every one-word name taken: two words, then a count)
  if (!name) {
    const h = headChoices[0];
    const tags = headTags(h);
    const ok = words.filter((p) => !tags.has(p.tag));
    outer: for (const a of ok) for (const b of ok) {
      if (a.tag === b.tag) continue;
      const c = `${a.w} ${b.w} ${h.w}`;
      if (!taken.names.has(c)) {
        name = c;
        break outer;
      }
    }
    for (let k = 2; !name; k++) if (!taken.names.has(`${h.w} ${k}`)) name = `${h.w} ${k}`;
  }

  // the genus: its parent's, a changed line's, or a new one
  let genus: string | null = kept ? parent.latin!.split(' ')[0] : null;
  if (!genus && shift && was) {
    const [ending] = SHIFT_ENDING[shift];
    const stem = STEM[was.kind];
    if (stem && !taken.genera.has(join(stem, ending))) genus = join(stem, ending);
    else for (const r of ordered(rootsOf(f), seed, 0x5e1f)) if (!taken.genera.has(join(r.w, ending))) {
      genus = join(r.w, ending);
      break;
    }
  }
  if (!genus) {
    const endings = ENDINGS[f.kind] ?? ANY_ENDINGS;
    const roots = [...ordered(rootsOf(f), seed, 0x6e05), ...PLAIN_ROOTS];
    const fit = endings.filter(([end]) => !ENDING_SAYS[end] || ENDING_SAYS[end][1](f));
    const usable = fit.length > 0 ? fit : endings.filter(([end]) => !ENDING_SAYS[end]);
    outer: for (const r of roots) for (const [ending] of ordered(usable.map((x) => ({ v: x, weight: 1 })), seed, 0xe4d + r.w.length)) {
      if (ENDING_SAYS[ending]?.[0] === r.tag) continue;
      const g = join(r.w, ending);
      if (!taken.genera.has(g)) {
        genus = g;
        break outer;
      }
    }
    // (every new one taken: it joins a genus of its kind's, as most species in a field guide share theirs)
    if (!genus) {
      const kin = [...taken.genera].filter((g) => endings.some(([end]) => g.endsWith(end))).sort();
      genus = ordered(kin.map((g) => ({ v: g, weight: 1 })), seed, 0x9e4)[0] ?? null;
    }
    for (let k = 2; !genus; k++) if (!taken.genera.has(`${join('Neo', endings[0][0])}${k}`)) genus = `${join('Neo', endings[0][0])}${k}`;
  }
  const gender = genderOf(genus);
  const rootTag = ROOTS.find((r) => genus!.startsWith(r.w) || genus!.startsWith(r.w.slice(0, -1)))?.tag ?? null;
  const before = was ? new Set(EPITHETS.filter((x) => !x.if || x.if(was)).map((x) => x.w)) : null;
  const eps: { v: Epithet; weight: number }[] = EPITHETS.filter((x) => (!x.if || x.if(f)) && x.tag !== rootTag && worth(x.tag, f) > 0).map((x) => ({
    v: x,
    weight: Math.max(1, Math.round((WEIGHT[x.tag] ?? BODY_WEIGHT) * worth(x.tag, f) * 6 * (before && !before.has(x.w) ? 4 : 1))),
  }));
  if (was) {
    const r = f.size / was.size;
    if (r >= 1.3) eps.push({ v: { w: 'major', tag: 'size', forms: ['major', 'major', 'majus'] }, weight: 60 });
    if (r <= 0.77) eps.push({ v: { w: 'minor', tag: 'size', forms: ['minor', 'minor', 'minus'] }, weight: 60 });
  }
  let latin: string | null = null;
  for (const ep of [...ordered(eps, seed, 0xe917), ...PLAIN_EPITHETS]) {
    const c = `${genus} ${inflect(ep, gender)}`;
    if (!taken.latins.has(c)) {
      latin = c;
      break;
    }
  }
  for (let k = 2; !latin; k++) if (!taken.latins.has(`${genus} ${inflect(PLAIN_EPITHETS[0], gender)}${k}`)) latin = `${genus} ${inflect(PLAIN_EPITHETS[0], gender)}${k}`;
  return { name, latin };
}

/**
 * The first halves of a genus true of a body, each sort's weight shared among its roots.
 *
 * @param f - The facts.
 * @returns The roots and their weights.
 */
function rootsOf(f: NameFacts): { v: Word; weight: number }[] {
  const ok = ROOTS.filter((r) => !r.if || r.if(f));
  const count = new Map<Tag, number>();
  for (const r of ok) count.set(r.tag, (count.get(r.tag) ?? 0) + 1);
  return ok
    .map((r) => ({ v: r, weight: Math.round(((WEIGHT[r.tag] ?? BODY_WEIGHT) * 6 * worth(r.tag, f)) / (count.get(r.tag) ?? 1)) }))
    .map((x) => ({ ...x, weight: worth(x.v.tag, f) > 0 ? Math.max(1, x.weight) : 0 }));
}
