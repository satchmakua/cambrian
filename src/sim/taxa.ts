/**
 * Taxa: what each kind of body is called where the player sees it. A kind's id ('otter',
 * 'ungulate', 'arthro-alien') stays what saves, profiles and links hold; on screen it is
 * a group's Latin name, a real taxon's where one fits (Lutrinae, Ungulata) and one coined
 * in the same way where the plan is nothing on Earth (Xenarthropoda, "strange jointed
 * feet"; Lithozoa, "stone animals").
 *
 * A gloss in plain words is kept beside each, for the one place a player must pick a kind
 * with nothing else to go on (the new game's cast). Pure: no world, no randomness.
 */

/** A kind's group name and its gloss. */
export interface Taxon {
  /** the group's Latin name: "Ungulata" */
  name: string;
  /** what its members are, in plain words: "hoofed grazers" */
  gloss: string;
}

/** Every kind's group. */
export const TAXA: Readonly<Record<string, Taxon>> = {
  felid: { name: 'Felidae', gloss: 'cats' },
  canid: { name: 'Canidae', gloss: 'wolves and hounds' },
  rodent: { name: 'Rodentia', gloss: 'gnawers' },
  ungulate: { name: 'Ungulata', gloss: 'hoofed grazers' },
  ursid: { name: 'Ursidae', gloss: 'bears' },
  lizard: { name: 'Lacertilia', gloss: 'lizards' },
  crocodilian: { name: 'Crocodylia', gloss: 'crocodiles' },
  serpent: { name: 'Serpentes', gloss: 'snakes' },
  anuran: { name: 'Anura', gloss: 'frogs and toads' },
  fish: { name: 'Teleostei', gloss: 'fish' },
  shark: { name: 'Selachii', gloss: 'sharks' },
  bird: { name: 'Passeres', gloss: 'songbirds' },
  raptor: { name: 'Accipitres', gloss: 'birds of prey' },
  crab: { name: 'Brachyura', gloss: 'crabs' },
  insectoid: { name: 'Hexapoda', gloss: 'six-legged insects' },
  arachnid: { name: 'Arachnida', gloss: 'spiders and their kin' },
  primate: { name: 'Simiae', gloss: 'apes and monkeys' },
  biped: { name: 'Dipoda', gloss: 'two-legged striders' },
  mustelid: { name: 'Mustelidae', gloss: 'weasels and their kin' },
  otter: { name: 'Lutrinae', gloss: 'otters' },
  pinniped: { name: 'Pinnipedia', gloss: 'seals' },
  chelonian: { name: 'Testudines', gloss: 'tortoises and turtles' },
  ratite: { name: 'Ratitae', gloss: 'flightless running birds' },
  dragon: { name: 'Draconia', gloss: 'dragons' },
  wyvern: { name: 'Pterodraconia', gloss: 'two-legged winged dragons' },
  cephalopod: { name: 'Cephalopoda', gloss: 'squid and cuttles' },
  horror: { name: 'Phobozoa', gloss: 'things with too many eyes' },
  slime: { name: 'Myxozoa', gloss: 'slimes' },
  urchin: { name: 'Echinoidea', gloss: 'sea urchins' },
  starfish: { name: 'Asteroidea', gloss: 'starfish' },
  chimera: { name: 'Teratozoa', gloss: 'beasts of many parts' },
  'arthro-alien': {
    name: 'Xenarthropoda',
    gloss: 'jointed creatures of nowhere on Earth',
  },
  crystalline: { name: 'Lithozoa', gloss: 'living crystal' },
};

/**
 * A kind's group name ("Ungulata"); a kind the table does not know is given a coined one
 * from its id.
 *
 * @param kind - The kind (a morphotype id).
 * @returns The group's Latin name.
 */
export function taxonOf(kind: string): string {
  const t = TAXA[kind];
  if (t) return t.name;
  const stem = kind.replace(/[^a-z]/gi, '');
  if (!stem) return 'Incertae sedis';
  return `${stem.charAt(0).toUpperCase()}${stem.slice(1).toLowerCase()}oidea`;
}

/**
 * A kind in plain words ("hoofed grazers"), for the rare place a player picks a kind with
 * no other cue.
 *
 * @param kind - The kind.
 * @returns The gloss (the id itself for a kind the table does not know).
 */
export function glossOf(kind: string): string {
  return TAXA[kind]?.gloss ?? kind;
}

/**
 * A member of a kind, as a card says it: "of the Ungulata".
 *
 * @param kind - The kind.
 * @returns The words.
 */
export function ofTaxon(kind: string): string {
  return `of the ${taxonOf(kind)}`;
}
