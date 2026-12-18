/**
 * A world that keeps living: while its page is closed, the world goes on, and on coming
 * back the player is told what happened.
 *
 * The page alone reads the clock. It says how long the world was closed; this module
 * turns that into days of the world's time (`awaySeconds`), which a fast pass then runs
 * in the worker like any other. The world is a pure function of its save and that number.
 *
 * As a pass runs, it watches the player's lines (`watchPass`, `watchStep`): the most of
 * each alive at once, and a line that died out and was brought back by strays of its kind
 * before the pass ended. Both would otherwise be lost to the world as it is at the end.
 * After a pass of time away, `awayDigest` reads what the player wants to know first: how
 * their lines fared, and which species changed its form the most.
 *
 * Pure: nothing here reads a clock or changes a world.
 */
import { distance } from '../engine/morphospace';
import type { Genome } from '../engine/genome';
import { lineRoots, type Line } from './lines';
import { shownName } from './called';
import { lineFilm, MOMENT_FRAMES, thinned } from './moments';
import {
  DAY_LENGTH,
  descriptorOf,
  SPECIATION_DIST,
  speciesById,
  YEAR_DAYS,
  type FilmFrame,
  type Species,
  type World,
} from './model';

/** How many days of the world's time one real hour away is worth. */
export const AWAY_DAYS_PER_HOUR = 10;
/** The most a visit catches up, in days: one year. */
export const AWAY_MOST_DAYS = YEAR_DAYS;
/** The least worth a pass, in days: an absence shorter than this is let go. */
export const AWAY_LEAST_DAYS = 1;
/** a tenth of a day, in sim seconds: what a catch-up is counted in */
const TENTH = DAY_LENGTH / 10;
const HOUR_MS = 3_600_000;

/**
 * The world's time owed for an absence: ten days an hour, at most a year, nothing under a
 * day, in whole tenths of a day.
 *
 * @param closedMs - How long the page was closed, in real milliseconds.
 * @returns Sim seconds to run on (0: none).
 */
export function awaySeconds(closedMs: number): number {
  if (!Number.isFinite(closedMs) || closedMs <= 0) return 0;
  const days = (closedMs / HOUR_MS) * AWAY_DAYS_PER_HOUR;
  if (days < AWAY_LEAST_DAYS) return 0;
  return Math.min(AWAY_MOST_DAYS * DAY_LENGTH, Math.floor(days * 10) * TENTH);
}

/** One of the player's lines that died out during a pass, brought back by strays. */
export interface LineReturn {
  /** the line's first species */
  root: number;
  /** the last of its species to die */
  species: number;
  /** when its last died (sim time) */
  lost: number;
  /** when it lived again: the first look that found any of it */
  back: number;
}

/** What a pass saw of the player's lines as it went. Plain data: it leaves the worker. */
export interface PassWatch {
  /** when the pass began (sim time) */
  from: number;
  /** each line's count at the start, by its first species */
  start: Record<number, number>;
  /** the most of each line alive at once, and the most of its species living at once */
  peaks: Record<number, { alive: number; species: number }>;
  /** lines that died out and lived again meanwhile, in order */
  returns: LineReturn[];
  /** each line that is gone now: when it went, and its last species (absent: it lives) */
  gone: Record<number, { t: number; species: number }>;
}

/** A line's count: how many live, how many of its species do, and its last to die. */
interface LineCount {
  alive: number;
  species: number;
  last: Species;
}

/**
 * Each of the player's lines, as counted from the species record: how many live and how
 * many of its species do, and which of its species died last.
 *
 * @param w - The world.
 * @returns The counts, by line.
 */
function lineCounts(w: World): Map<number, LineCount> {
  const out = new Map<number, LineCount>();
  for (const [id, root] of lineRoots(w)) {
    const sp = speciesById(w, id);
    if (!sp) continue;
    const e = out.get(root);
    const living = sp.alive > 0 ? 1 : 0;
    if (!e) out.set(root, { alive: sp.alive, species: living, last: sp });
    else {
      e.alive += sp.alive;
      e.species += living;
      if ((sp.extinctAt ?? -1) > (e.last.extinctAt ?? -1)) e.last = sp;
    }
  }
  return out;
}

/**
 * Begin watching a pass: the player's lines as they stand.
 *
 * @param w - The world, before the pass.
 * @returns The watch.
 */
export function watchPass(w: World): PassWatch {
  const watch: PassWatch = { from: w.time, start: {}, peaks: {}, returns: [], gone: {} };
  for (const [root, c] of lineCounts(w)) watch.start[root] = c.alive;
  watchStep(watch, w);
  return watch;
}

/**
 * Look at the player's lines again, part way through a pass: raise their peaks, and note
 * a line that has died out or come back since the last look.
 *
 * @param watch - The watch.
 * @param w - The world.
 */
export function watchStep(watch: PassWatch, w: World): void {
  for (const [root, c] of lineCounts(w)) {
    const p = watch.peaks[root];
    if (!p) watch.peaks[root] = { alive: c.alive, species: c.species };
    else {
      p.alive = Math.max(p.alive, c.alive);
      p.species = Math.max(p.species, c.species);
    }
    const gone = watch.gone[root];
    if (c.alive > 0 && gone) {
      watch.returns.push({ root, species: gone.species, lost: gone.t, back: w.time });
      delete watch.gone[root];
    } else if (c.alive === 0 && !gone) {
      watch.gone[root] = { t: c.last.extinctAt ?? w.time, species: c.last.id };
    }
  }
}

/**
 * The player's lines as goals judge them after a pass: each at the most it reached during
 * it, so a line that came to thirty and fell back is not passed over.
 *
 * @param lines - The lines as they are now.
 * @param peaks - What the pass saw (PassWatch's).
 * @returns The lines, at their peaks.
 */
export function atPeaks(lines: readonly Line[], peaks: PassWatch['peaks']): Line[] {
  return lines.map((l) => {
    const p = peaks[l.root];
    if (!p) return l;
    const species = Math.max(l.species, p.species);
    return { ...l, alive: Math.max(l.alive, p.alive), species };
  });
}

/** How one of the player's lines fared while the player was away. */
export interface AwayLine {
  root: number;
  /** the species that speaks for it now (lines.ts) */
  lead: number;
  name: string;
  /** how many lived when the pass began, and now */
  before: number;
  after: number;
  /** the most alive at once meanwhile */
  peak: number;
  /** its species living now */
  species: number;
  /** when its last died (null: it lives) */
  ended: number | null;
  /** times it died out and came back meanwhile */
  back: LineReturn[];
}

/** The species whose form changed the most over a pass. */
export interface FormChange {
  species: number;
  name: string;
  /** the species it is measured from: itself, or its ancestor as the pass began */
  from: number;
  fromName: string;
  /** how far its body moved: 1 is as far as a species goes before it takes a new name */
  drift: number;
  /** the bodies it is shown by: the one it was measured from, then its line's since */
  frames: FilmFrame[];
}

/** What the player is shown first on coming back: their lines, and the biggest change. */
export interface AwayDigest {
  /** how many days went by */
  days: number;
  lines: AwayLine[];
  /** null: no species changed enough to see */
  change: FormChange | null;
}

/** the least change in form worth naming: a fifth of the way to a new name */
export const CHANGE_LEAST = 0.2;

/**
 * A species' typical body at a moment: the last frame of its film taken by then, or its
 * founder.
 *
 * @param sp - The species.
 * @param t - When (sim time).
 * @returns The body.
 */
function bodyAt(sp: Species, t: number): Genome {
  let g = sp.founder;
  for (const f of sp.film) if (f.t <= t) g = f.genome;
  return g;
}

/**
 * The species whose form changed the most since `since`: each living species' body
 * now, against its own body then, or, for one that arose since, against the body of its
 * nearest ancestor that was there then.
 *
 * @param w - The world.
 * @param since - When to measure from (sim time).
 * @returns The change, or null where none reaches CHANGE_LEAST.
 */
export function biggestChange(w: World, since: number): FormChange | null {
  let best: FormChange | null = null;
  for (const sp of w.species) {
    if (sp.alive <= 0) continue;
    let from: Species | undefined = sp;
    for (let i = 0; from && from.firstSeen > since && i < 64; i++) {
      from = from.parent !== null ? speciesById(w, from.parent) : undefined;
    }
    if (!from) continue;
    const now = sp.film[sp.film.length - 1]?.genome ?? sp.founder;
    const drift =
      distance(descriptorOf(now), descriptorOf(bodyAt(from, since))) / SPECIATION_DIST;
    if (drift >= CHANGE_LEAST && (!best || drift > best.drift)) {
      best = {
        species: sp.id,
        name: shownName(w, sp),
        from: from.id,
        fromName: shownName(w, from),
        drift,
        frames: [],
      };
    }
  }
  if (best) {
    const sp = speciesById(w, best.species)!;
    const start = speciesById(w, best.from)!;
    const then: FilmFrame = { t: since, gen: 0, genome: bodyAt(start, since) };
    const after = lineFilm(w, sp).filter((f) => f.t > since);
    best.frames = [then, ...thinned(after, MOMENT_FRAMES - 1)];
  }
  return best;
}

/**
 * What happened to the player's own while they were away, and the biggest change in form.
 *
 * @param w - The world, after the pass.
 * @param lines - The player's lines now (lines.ts `linesOf`).
 * @param watch - What the pass saw.
 * @param days - How many days went by.
 * @returns The digest.
 */
export function awayDigest(
  w: World,
  lines: readonly Line[],
  watch: PassWatch,
  days: number,
): AwayDigest {
  return {
    days,
    lines: lines.map((l) => ({
      root: l.root,
      lead: l.lead,
      name: l.name,
      before: watch.start[l.root] ?? 0,
      after: l.alive,
      peak: Math.max(l.alive, watch.peaks[l.root]?.alive ?? 0),
      species: l.species,
      ended: l.ended,
      back: watch.returns.filter((r) => r.root === l.root),
    })),
    change: biggestChange(w, watch.from),
  };
}
