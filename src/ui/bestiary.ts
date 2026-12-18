/**
 * The bestiary: every species that has lived in the player's worlds, kept across games beside the profile
 * (ui/profile.ts holds it and keeps it in localStorage under its own key). Each page is the species as it
 * was founded: its binomial and kind, its grade, where it lived, the world and the day it was first seen,
 * the species it came from, how it ended, and its founder's genome as a `CAM2:` code, from which its
 * portrait is drawn when the page is shown. No picture is kept.
 *
 * Its checklist is every form there could be: each kind of animal, living on land, in the water or in the
 * air, in each covering. A form is found when any species of the bestiary is it.
 *
 * Bounded: at most `BESTIARY_MAX` pages, and at most `CODE_BUDGET` characters of codes (a code is a few
 * kilobytes). Past them the commonest, oldest pages go first, their codes before themselves; the first page
 * of each form found is kept to the last. A page without its code keeps its words.
 *
 * Plain functions over a world and a list: tested headlessly.
 */
import type { CoveringType } from '../engine/genome';
import { MORPHOTYPE_IDS } from '../engine/random';
import { encodeGenome } from '../engine/share';
import { speciesTier, type Tier } from '../sim/rarity';
import { calledOf, cleanName, latinOf } from '../sim/called';
import { bodyOf, dayNumber, speciesById, type Species, type World } from '../sim/world';

/** Where a species lives, as the checklist sorts it. */
export type Realm = 'land' | 'water' | 'air';
/** The realms, in the checklist's order. */
export const REALMS: readonly Realm[] = ['land', 'water', 'air'];
/** The coverings, in the checklist's order. */
export const COVERINGS: readonly CoveringType[] = ['fur', 'feathers', 'scales', 'skin', 'chitin', 'plates', 'slime', 'crystal'];
/** The kinds, in the checklist's order. */
export const KINDS: readonly string[] = MORPHOTYPE_IDS;

/** How many forms the checklist holds: every kind, in every realm, in every covering. */
export const FORM_COUNT = KINDS.length * REALMS.length * COVERINGS.length;

/** at most this many pages */
export const BESTIARY_MAX = 1200;
/** at most this many characters of codes, in all */
export const CODE_BUDGET = 480_000;

/** One page of the bestiary: a species, as it was founded, and how it ended. */
export interface BestiaryEntry {
  /** how it is known again: its world's seed, its id there, and its founder's hash */
  key: string;
  /**
   * its common name, as its world keeps it and never shows it (from a world before
   * names: "rodent α"); the page shows the player's name for it, else its binomial
   */
  name: string;
  /** its binomial: "Dolichocerus cinereus" (none on a page from before binomials) */
  latin: string | null;
  /** the name the player gave it in its world (null: none) */
  called: string | null;
  kind: string;
  tier: Tier;
  realm: Realm;
  /** land, water, or in and out of the water (as its card says) */
  habitat: 'land' | 'water' | 'amphibious';
  covering: CoveringType;
  /** the game it lived in (its name), on a planet or in a valley */
  world: string;
  planet: boolean;
  /** the day it was first seen in its world */
  day: number;
  /** when it was written in (the browser's clock) */
  found: number;
  /** the species it came from (its binomial), if any */
  ancestor: string | null;
  /** bred by the player, in the breeder */
  bred: boolean;
  /** died out (not just renamed) */
  extinct: boolean;
  /** what its whole line became (its binomial), if that is how its name ended */
  became: string | null;
  /** its founder, as a `CAM2:` code (null once let go: see trimBestiary) */
  code: string | null;
}

/**
 * Where a body lives, for the checklist: in the air if it flies or glides, else in the water if it cannot
 * walk, else on land.
 *
 * @param t - Its traits.
 * @param t.flies - Whether it flies.
 * @param t.glides - Whether it glides.
 * @param t.habitat - Its habitat.
 * @returns Its realm.
 */
export function realmOf(t: { flies: boolean; glides: boolean; habitat: string }): Realm {
  return t.flies || t.glides ? 'air' : t.habitat === 'water' ? 'water' : 'land';
}

/**
 * A checklist form's key: its kind, realm and covering.
 *
 * @param kind - The kind.
 * @param realm - The realm.
 * @param covering - The covering.
 * @returns The key.
 */
export const formKey = (kind: string, realm: Realm, covering: CoveringType): string => `${kind}|${realm}|${covering}`;

/**
 * FNV-1a over a string.
 *
 * @param s - The string.
 * @returns Its hash, as 7 base-36 digits or fewer.
 */
function hashOf(s: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(36);
}

/** each species' code and key, made once (a code is the whole genome written out) */
const MADE = new WeakMap<Species, { code: string; key: string }>();
function codeOf(w: World, sp: Species): { code: string; key: string } {
  let m = MADE.get(sp);
  if (!m) {
    const code = encodeGenome(sp.founder);
    m = { code, key: `${w.seed >>> 0}:${sp.id}:${hashOf(code)}` };
    MADE.set(sp, m);
  }
  return m;
}

/**
 * A species' page.
 *
 * @param w - Its world.
 * @param sp - The species.
 * @param at - The game's name and the browser's clock.
 * @param at.world - The game's name.
 * @param at.now - The time.
 * @returns The page.
 */
export function entryOf(w: World, sp: Species, at: { world: string; now: number }): BestiaryEntry {
  const t = bodyOf(sp.founder).traits;
  const { code, key } = codeOf(w, sp);
  return {
    key,
    name: sp.name.slice(0, 80),
    latin: latinOf(w, sp).slice(0, 80),
    called: calledOf(w, sp.id) ?? null,
    kind: sp.kind,
    tier: speciesTier(sp),
    realm: realmOf(t),
    habitat: t.habitat,
    covering: sp.founder.covering.type,
    world: at.world.slice(0, 60),
    planet: w.surface.kind === 'planet',
    day: dayNumber(sp.firstSeen),
    found: at.now,
    ancestor: nameOf(w, sp.parent),
    bred: sp.bred,
    extinct: sp.extinctAt !== null && sp.evolvedInto === null,
    became: nameOf(w, sp.evolvedInto),
    code,
  };
}

/**
 * A species' binomial, by its id.
 *
 * @param w - Its world.
 * @param id - Its id, or null.
 * @returns The binomial, or null where there is no such species.
 */
function nameOf(w: World, id: number | null): string | null {
  const sp = id === null ? undefined : speciesById(w, id);
  return sp ? latinOf(w, sp).slice(0, 80) : null;
}

/** what each species was last written in as (by its object): its key, and how it had ended */
const NOTED = new WeakMap<Species, string>();
const endOf = (w: World, sp: Species): string =>
  `${sp.extinctAt !== null}:${sp.evolvedInto ?? ''}:${calledOf(w, sp.id) ?? ''}`;

/**
 * Write a world's species into the bestiary: each it does not hold yet, and how each it holds has ended
 * (died out, wandered back in, become another). A world replayed from the same seed writes the same pages.
 *
 * @param list - The bestiary.
 * @param w - The world.
 * @param at - The game's name and the browser's clock.
 * @param at.world - The game's name.
 * @param at.now - The time.
 * @returns The bestiary changed (trimmed to its bounds), or null when nothing changed.
 */
export function recordWorld(list: readonly BestiaryEntry[], w: World, at: { world: string; now: number }): BestiaryEntry[] | null {
  let out: BestiaryEntry[] | null = null;
  let index: Map<string, number> | null = null;
  for (const sp of w.species) {
    const end = endOf(w, sp);
    if (NOTED.get(sp) === end) continue;
    if (!index) index = new Map(list.map((e, i) => [e.key, i]));
    const { key } = codeOf(w, sp);
    const i = index.get(key);
    if (i === undefined) {
      if (!out) out = [...list];
      index.set(key, out.length);
      out.push(entryOf(w, sp, at));
    } else {
      const e = (out ?? list)[i];
      const extinct = sp.extinctAt !== null && sp.evolvedInto === null;
      const became = nameOf(w, sp.evolvedInto);
      // (and its names as the page shows them: a page from before binomials takes them)
      const latin = latinOf(w, sp).slice(0, 80);
      const called = calledOf(w, sp.id) ?? null;
      const ancestor = nameOf(w, sp.parent);
      if (e.extinct !== extinct || e.became !== became || e.latin !== latin || e.called !== called || e.ancestor !== ancestor) {
        if (!out) out = [...list];
        out[i] = { ...e, extinct, became, latin, called, ancestor };
      }
    }
    NOTED.set(sp, end);
  }
  return out ? trimBestiary(out) : null;
}

/**
 * The bestiary held to its bounds: past `CODE_BUDGET` the codes of the commonest, oldest pages are let go,
 * and past `BESTIARY_MAX` those pages themselves (the extinct before the living); the first page of each
 * form found goes last.
 *
 * @param list - The bestiary.
 * @returns The bestiary within its bounds (the same list when it was).
 */
export function trimBestiary(list: BestiaryEntry[]): BestiaryEntry[] {
  let codes = 0;
  for (const e of list) codes += e.code?.length ?? 0;
  if (codes <= CODE_BUDGET && list.length <= BESTIARY_MAX) return list;
  const first = new Set<string>();
  const seen = new Set<string>();
  for (const e of [...list].sort((a, b) => a.found - b.found)) {
    const f = formKey(e.kind, e.realm, e.covering);
    if (!seen.has(f)) {
      seen.add(f);
      first.add(e.key);
    }
  }
  // (the order things are let go in: the commonest first, a form's first page last, the extinct first, the oldest first)
  const order = list
    .map((e, i) => ({ e, i }))
    .sort((a, b) => Number(first.has(a.e.key)) - Number(first.has(b.e.key)) || a.e.tier - b.e.tier || Number(b.e.extinct) - Number(a.e.extinct) || a.e.found - b.e.found || a.i - b.i);
  const out = list.slice();
  const dropped = new Set<number>();
  let n = list.length;
  for (const { i } of order) {
    if (n <= BESTIARY_MAX) break;
    dropped.add(i);
    codes -= out[i].code?.length ?? 0;
    n--;
  }
  for (const { i } of order) {
    if (codes <= CODE_BUDGET) break;
    if (dropped.has(i) || !out[i].code) continue;
    codes -= out[i].code!.length;
    out[i] = { ...out[i], code: null };
  }
  return out.filter((_, i) => !dropped.has(i));
}

/**
 * The forms found, each with the best grade of the species found in it.
 *
 * @param list - The bestiary.
 * @returns The best grade, by form key.
 */
export function formsFound(list: readonly BestiaryEntry[]): Map<string, Tier> {
  const out = new Map<string, Tier>();
  for (const e of list) {
    const k = formKey(e.kind, e.realm, e.covering);
    const had = out.get(k);
    if (had === undefined || e.tier > had) out.set(k, e.tier);
  }
  return out;
}

const str = (v: unknown, max: number): string | null => (typeof v === 'string' ? v.slice(0, max) : null);
const num = (v: unknown, lo: number, hi: number): number => (typeof v === 'number' && Number.isFinite(v) ? Math.min(hi, Math.max(lo, Math.round(v))) : lo);

/**
 * A bestiary from anything read back: each page checked field by field, the ones that will not read left
 * out, held to its bounds.
 *
 * @param v - The value read.
 * @returns The bestiary.
 */
export function checkBestiary(v: unknown): BestiaryEntry[] {
  if (!Array.isArray(v)) return [];
  const out: BestiaryEntry[] = [];
  const keys = new Set<string>();
  for (const x of v.slice(0, BESTIARY_MAX * 2)) {
    if (!x || typeof x !== 'object') continue;
    const o = x as Record<string, unknown>;
    const key = str(o.key, 80), name = str(o.name, 80), kind = str(o.kind, 40);
    if (!key || !name || !kind || keys.has(key)) continue;
    const realm = REALMS.includes(o.realm as Realm) ? (o.realm as Realm) : 'land';
    const covering = COVERINGS.includes(o.covering as CoveringType) ? (o.covering as CoveringType) : 'skin';
    const code = typeof o.code === 'string' && o.code.startsWith('CAM2:') && o.code.length < 40_000 ? o.code : null;
    keys.add(key);
    out.push({
      key,
      name,
      latin: str(o.latin, 80),
      called: typeof o.called === 'string' ? cleanName(o.called) : null,
      kind,
      tier: num(o.tier, 0, 4) as Tier,
      realm,
      habitat: o.habitat === 'water' || o.habitat === 'amphibious' ? o.habitat : 'land',
      covering,
      world: str(o.world, 60) ?? '',
      planet: o.planet === true,
      day: num(o.day, 1, 1e7),
      found: num(o.found, 0, 8.64e15),
      ancestor: str(o.ancestor, 80),
      bred: o.bred === true,
      extinct: o.extinct === true,
      became: str(o.became, 80),
      code,
    });
  }
  return trimBestiary(out);
}
