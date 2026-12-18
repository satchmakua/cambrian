/**
 * The player's lines: each species let into the world from the breeder (or adopted on its
 * card), and every species descended from it. The world keeps only the first species of
 * each (`World.adopted`, saved with it); who belongs to which line, how many live and how
 * far the line has come are read off the record here. Pure: but for `adopt` and `letGo`,
 * it reads the world and changes nothing, and nothing in the simulation reads a line.
 */
import type { Genome } from '../engine/genome';
import { distance } from '../engine/morphospace';
import { encodeGenome } from '../engine/share';
import {
  descriptorOf,
  SPECIATION_DIST,
  speciesById,
  type Species,
  type World,
} from './model';
import { shownName } from './called';

/** One of the player's lines, as the list shows it. */
export interface Line {
  /** the species it began with */
  root: number;
  /** the species that speaks for it: its most numerous living one, or the last to go */
  lead: number;
  /** that species' name */
  name: string;
  /** the name it was let in under */
  first: string;
  hue: number;
  /** how many of it live, over all its species */
  alive: number;
  /** how many species of it live */
  species: number;
  /** the latest generation living (0: the ones let in; once it is gone, 0) */
  generation: number;
  /**
   * how far its bodies have come from the first one: 1 is as far as a species goes before
   * it takes a new name (SPECIATION_DIST), and a line that has changed its name is often
   * past it
   */
  drift: number;
  /** when it was let in (sim time) */
  since: number;
  /** when the last of it died (null: it lives) */
  ended: number | null;
}

/**
 * Which of the player's lines each species belongs to: the nearest adopted species among
 * itself and its ancestors, so a branch let in from the breeder is a line of its own and
 * not counted twice.
 *
 * @param w - The world.
 * @returns The line's first species' id, by species id (species in no line are left out).
 */
export function lineRoots(w: World): Map<number, number> {
  const out = new Map<number, number>();
  if (w.adopted.length === 0) return out;
  const mine = new Set(w.adopted);
  // (a species is listed after its parent: one pass reaches every descendant)
  for (const s of w.species) {
    if (mine.has(s.id)) out.set(s.id, s.id);
    else if (s.parent !== null) {
      const root = out.get(s.parent);
      if (root !== undefined) out.set(s.id, root);
    }
  }
  return out;
}

/**
 * The player's lines: the living first, the most numerous of them first, then the ones
 * that have died out, the latest first.
 *
 * @param w - The world.
 * @returns The lines ([] when the player has none here).
 */
export function linesOf(w: World): Line[] {
  const roots = lineRoots(w);
  if (roots.size === 0) return [];
  const members = new Map<number, Species[]>();
  for (const s of w.species) {
    const root = roots.get(s.id);
    if (root === undefined) continue;
    const l = members.get(root);
    if (l) l.push(s);
    else members.set(root, [s]);
  }
  // the living of each species: their generation, and their bodies' mean
  const living = new Map<number, { n: number; gen: number; sum: number[] }>();
  for (const c of w.creatures) {
    if (!c.alive || !roots.has(c.species)) continue;
    const d = descriptorOf(c.genome);
    const e = living.get(c.species);
    if (!e) living.set(c.species, { n: 1, gen: c.generation, sum: [...d] });
    else {
      e.n++;
      e.gen = Math.max(e.gen, c.generation);
      for (let i = 0; i < d.length; i++) e.sum[i] += d[i];
    }
  }
  const out: Line[] = [];
  for (const [id, all] of members) {
    const root = speciesById(w, id);
    if (!root) continue;
    const here = all.filter((s) => living.has(s.id));
    const count = (s: Species): number => living.get(s.id)?.n ?? 0;
    const lead = here.length
      ? here.reduce((a, b) => (count(b) > count(a) ? b : a))
      : all.reduce((a, b) => ((b.extinctAt ?? 0) >= (a.extinctAt ?? 0) ? b : a));
    const l = living.get(lead.id);
    const body = l
      ? l.sum.map((x) => x / l.n)
      : descriptorOf(lead.film[lead.film.length - 1]?.genome ?? lead.founder);
    out.push({
      root: id,
      lead: lead.id,
      name: shownName(w, lead),
      first: shownName(w, root),
      hue: lead.hue,
      alive: here.reduce((n, s) => n + count(s), 0),
      species: here.length,
      generation: here.reduce((g, s) => Math.max(g, living.get(s.id)?.gen ?? 0), 0),
      drift: distance(body, descriptorOf(root.founder)) / SPECIATION_DIST,
      since: root.firstSeen,
      ended: here.length ? null : (lead.extinctAt ?? w.time),
    });
  }
  return out.sort(
    (a, b) => b.alive - a.alive || (b.ended ?? 0) - (a.ended ?? 0) || b.root - a.root,
  );
}

/**
 * Makes a species the first of one of the player's lines.
 *
 * @param w - The world.
 * @param id - The species' id.
 * @returns True if it was not one already.
 */
export function adopt(w: World, id: number): boolean {
  if (w.adopted.includes(id)) return false;
  w.adopted = [...w.adopted, id];
  return true;
}

/**
 * Lets go of the line a species belongs to, whichever of its species the line began with.
 *
 * @param w - The world.
 * @param id - The species' id.
 * @returns True if it was in one.
 */
export function letGo(w: World, id: number): boolean {
  const root = lineRoots(w).get(id);
  if (root === undefined) return false;
  w.adopted = w.adopted.filter((x) => x !== root);
  return true;
}

/**
 * Has this genome been let into the world (whether or not any of it still lives)?
 *
 * @param w - The world.
 * @param g - The genome.
 * @returns True when a species was founded by it.
 */
export function wasLetIn(w: World, g: Genome): boolean {
  const key = encodeGenome(g);
  return w.species.some(
    (s) =>
      s.founder === g || (s.founder.seed === g.seed && encodeGenome(s.founder) === key),
  );
}
