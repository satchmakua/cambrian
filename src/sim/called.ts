/**
 * What a species is called on screen: the name the player gave it, or else its binomial.
 * The English common name names.ts also gives (`Species.name`) stays in the save and in
 * the journal's lines as the simulation writes them; it is never shown. Every line a
 * player reads passes through `shownText`, which puts each species' shown name where its
 * common name was written.
 *
 * A player's name is a display-only override (`World.called`, by species id): nothing
 * that steps the world reads it, so a world runs, splits and names its new species as it
 * would have without it, and a renamed species' daughters still take their binomials from
 * the genus it was given. The generated binomial stays beside it (`latinOf`), for
 * anything that must publish only what the game gave.
 *
 * A world saved before binomials has none in its save. Its species are given one here,
 * the same pure way the simulation gives them (by a hash of the world's seed and the
 * species' id, never the world's random stream), and it is never written into the save.
 *
 * Pure: plain functions over a world. The rules for a name a player types (`cleanName`)
 * are the same for a species and for anything else the player names.
 */
import type { Genome } from '../engine/genome';
import { mix32 } from '../engine/rng';
import { aName, bodyOf, type Species, type World } from './model';
import { factsOf, nameSpecies, pluralOf } from './names';
import { TAXA, taxonOf } from './taxa';

/** control characters, and marks that turn or hide text: a name keeps none */
const UNSEEN = /[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2066-\u2069]/g;

/** The longest name a player may give (in characters, after it is trimmed). */
export const NAME_MAX = 32;

/**
 * A name as the player typed it, made fit to keep: control characters taken out, runs of
 * spaces made one, trimmed and cut to `NAME_MAX`. Null where nothing is left: an empty
 * name is refused.
 *
 * @param raw - What was typed.
 * @returns The name, or null.
 */
export function cleanName(raw: string): string | null {
  const flat = raw.replace(UNSEEN, ' ');
  const one = flat.replace(/\s+/g, ' ').trim();
  if (!one) return null;
  // (cut by whole characters, never half of a pair)
  const cut = [...one].slice(0, NAME_MAX).join('').trim();
  return cut || null;
}

/**
 * The name the player gave a species, if they gave one.
 *
 * @param w - The world.
 * @param id - The species' id.
 * @returns The name, or undefined.
 */
export function calledOf(w: Pick<World, 'called'>, id: number): string | undefined {
  return w.called?.[id];
}

/**
 * Give a species a name of the player's, or take it back (null: its own name again).
 * Changes nothing the world runs on. The caller keeps the world (`autosave`).
 *
 * @param w - The world.
 * @param id - The species' id.
 * @param raw - The name as typed, or null to clear it.
 * @returns True if anything changed (false: no such species, or an empty name).
 */
export function renameSpecies(w: World, id: number, raw: string | null): boolean {
  if (!w.species.some((s) => s.id === id)) return false;
  if (raw === null) {
    if (!w.called || !(id in w.called)) return false;
    const { [id]: _gone, ...rest } = w.called;
    if (Object.keys(rest).length > 0) w.called = rest;
    else delete w.called;
    return true;
  }
  const name = cleanName(raw);
  if (!name) return false;
  if (w.called?.[id] === name) return false;
  w.called = { ...w.called, [id]: name };
  return true;
}

// --- binomials for a world saved before them -----------------------------------------

/** each world's given binomials, by species id, and how many species it held then */
const GIVEN = new WeakMap<World, { count: number; latins: Map<number, string> }>();

/**
 * Binomials for the species of a world saved before binomials, given as the simulation
 * gives them (in order of founding, a daughter on its parent's genus, none twice in the
 * world), but never saved.
 *
 * @param w - The world.
 * @returns Each such species' binomial, by id (empty for a world whose species all have
 *   one).
 */
function givenLatins(w: World): Map<number, string> {
  const had = GIVEN.get(w);
  if (had && had.count === w.species.length) return had.latins;
  const latins = new Map<number, string>();
  if (w.species.some((s) => !s.latin)) {
    const names = new Set<string>();
    const taken = new Set<string>();
    const genera = new Set<string>();
    const take = (l: string): void => {
      taken.add(l);
      genera.add(l.split(' ')[0]);
    };
    for (const s of w.species) {
      names.add(s.name);
      if (s.latin) take(s.latin);
    }
    const byId = new Map(w.species.map((s) => [s.id, s]));
    for (const sp of [...w.species].sort((a, b) => a.id - b.id)) {
      if (sp.latin) continue;
      const body = bodyOf(sp.founder);
      const from = sp.parent !== null ? byId.get(sp.parent) : undefined;
      const was = from ? bodyOf(from.founder) : null;
      const fromLatin = from ? (from.latin ?? latins.get(from.id)) : undefined;
      const { latin } = nameSpecies({
        facts: factsOf(sp.founder, body.phenotype, body.traits, sp.kind, null),
        parent:
          from && was
            ? {
                name: from.name,
                latin: fromLatin,
                facts: factsOf(from.founder, was.phenotype, was.traits, from.kind, null),
              }
            : null,
        taken: { names, latins: taken, genera },
        seed: mix32(w.seed, sp.id, 0x4a3e),
      });
      latins.set(sp.id, latin);
      take(latin);
    }
  }
  GIVEN.set(w, { count: w.species.length, latins });
  return latins;
}

/**
 * A species' binomial: the one the world gave it, or, in a world saved before binomials,
 * one given now. Never the player's name: this is what the game named it.
 *
 * @param w - The world.
 * @param sp - The species.
 * @returns The binomial ("Dolichocerus cinereus").
 */
export function latinOf(w: World, sp: Species): string {
  return sp.latin ?? givenLatins(w).get(sp.id) ?? taxonOf(sp.kind);
}

/**
 * What a species is called on screen: the player's name for it, or its binomial.
 *
 * @param w - The world.
 * @param sp - The species.
 * @returns The name.
 */
export function shownName(w: World, sp: Species): string {
  return calledOf(w, sp.id) ?? latinOf(w, sp);
}

/**
 * The shown name of the species with an id.
 *
 * @param w - The world.
 * @param id - The species' id.
 * @param none - What to say where there is no such species.
 * @returns The name.
 */
export function shownNameOf(w: World, id: number | undefined, none: string): string {
  const sp = id === undefined ? undefined : w.species.find((s) => s.id === id);
  return sp ? shownName(w, sp) : none;
}

/**
 * A count of a species by its shown name: "1 Dolichocerus cinereus", "4 Dolichocerus
 * cinereus". A name is a name: it takes no plural.
 *
 * @param count - How many.
 * @param name - The shown name.
 * @returns The words.
 */
export function countOf(count: number, name: string): string {
  return `${count} ${name}`;
}

// --- the journal's lines, as the player reads them -----------------------------------

/** each world's way of putting shown names in a line, and what it was made from */
const TEXT = new WeakMap<
  World,
  { key: string; re: RegExp | null; to: Map<string, string> }
>();

const escape = (s: string): string => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** a kind said as what a species is (discoveries.ts: "is a dragon: no founder was") */
const KIND_SAID = new RegExp(
  `\\b(is )an? (${Object.keys(TAXA).map(escape).join('|')})(?![\\w-])`,
  'g',
);

/**
 * A line the simulation wrote (the journal, a discovery, a moment), as the player reads
 * it: each species' common name, in the singular or the plural and with any "a"/"an"
 * before it, made its shown name; and a kind said as a member of it ("is a dragon: no
 * founder was") made its group ("is one of the Draconia").
 *
 * @param w - The world.
 * @param text - The line.
 * @returns The line with shown names.
 */
export function shownText(w: World, text: string): string {
  const key = `${w.species.length}|${w.called ? Object.entries(w.called).join(';') : ''}`;
  let t = TEXT.get(w);
  if (!t || t.key !== key) {
    const to = new Map<string, string>();
    for (const sp of w.species) {
      const shown = shownName(w, sp);
      to.set(sp.name, shown);
      const pl = pluralOf(sp.name);
      if (pl !== sp.name && !to.has(pl)) to.set(pl, shown);
    }
    const forms = [...to.keys()]
      .filter((f) => f.length > 0)
      .sort((a, b) => b.length - a.length);
    const re =
      forms.length > 0
        ? new RegExp(
            `(\\b[Aa]n? )?(?<![\\w-])(${forms.map(escape).join('|')})(?![\\w-])`,
            'g',
          )
        : null;
    t = { key, re, to };
    TEXT.set(w, t);
  }
  const kinds = text.replace(
    KIND_SAID,
    (_all, is: string, kind: string) => `${is}one of the ${taxonOf(kind)}`,
  );
  if (!t.re) return kinds;
  const to = t.to;
  return kinds.replace(t.re, (_all, article: string | undefined, name: string) => {
    const shown = to.get(name) ?? name;
    if (!article) return shown;
    const a = aName(shown);
    return article.startsWith('A') ? a.charAt(0).toUpperCase() + a.slice(1) : a;
  });
}

// --- a creature not yet of any species -----------------------------------------------

/** each loose body's binomial, by genome */
const LOOSE = new WeakMap<object, string>();
/** no name taken: a creature in the breeder is named as if it were its world's first */
const NONE_TAKEN = {
  names: new Set<string>(),
  latins: new Set<string>(),
  genera: new Set<string>(),
};

/**
 * A binomial for a creature that belongs to no species yet (the one in the breeder),
 * given the way a founder's is, from its own body and its own seed: the same creature is
 * always named the same.
 *
 * @param genome - Its genome.
 * @param kind - The kind it reads as.
 * @returns The binomial.
 */
export function looseLatin(genome: Genome, kind: string): string {
  const had = LOOSE.get(genome);
  if (had) return had;
  const body = bodyOf(genome);
  const { latin } = nameSpecies({
    facts: factsOf(genome, body.phenotype, body.traits, kind, null),
    parent: null,
    taken: NONE_TAKEN,
    seed: mix32(genome.seed >>> 0, 0x1005e, 0x4a3e),
  });
  LOOSE.set(genome, latin);
  return latin;
}
