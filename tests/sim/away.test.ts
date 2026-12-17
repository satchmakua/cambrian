import { describe, expect, it } from 'vitest';
import {
  atPeaks,
  AWAY_MOST_DAYS,
  awayDigest,
  awaySeconds,
  biggestChange,
  CHANGE_LEAST,
  watchPass,
  watchStep,
} from '../../src/sim/away';
import {
  chronicle,
  FAST_STEP,
  runFor,
  snapshotForChronicle,
} from '../../src/sim/fastForward';
import { adopt, linesOf } from '../../src/sim/lines';
import { returnMoments } from '../../src/sim/moments';
import { loadWorld, saveWorld } from '../../src/sim/persist';
import { killCreature } from '../../src/sim/population';
import { immigrate } from '../../src/sim/species';
import {
  createWorld,
  DAY_LENGTH,
  release,
  worldHash,
  type Species,
  type World,
} from '../../src/sim/world';
import { genomeOfMorphotype } from '../../src/engine/random';

const MIN = 60_000;
const HOUR = 60 * MIN;
const speciesOf = (w: World, id: number): Species => w.species.find((s) => s.id === id)!;
const endOf = (w: World, species: number): void => {
  for (const c of w.creatures) {
    if (c.alive && c.species === species) killCreature(w, c, false);
  }
};

/** A valley with one of the player's lines (canids) and a stranger's herd beside it. */
function settled(): { w: World; mine: number; other: number } {
  const w = createWorld(5);
  const mine = release(w, genomeOfMorphotype(21, 'canid'), 5)[0].species;
  const other = release(w, genomeOfMorphotype(23, 'ungulate'), 4)[0].species;
  adopt(w, mine);
  return { w, mine, other };
}

/**
 * Bring a lost founding stock back as the world does: strays at a dawn whose roll lets
 * them in (species.ts immigrate).
 */
function strays(w: World, id: number): void {
  for (let d = 2; d < 40 && speciesOf(w, id).alive === 0; d++) {
    w.time = d * DAY_LENGTH;
    immigrate(w);
  }
}

describe('the time owed for an absence', () => {
  it('is ten days an hour, in whole tenths of a day', () => {
    expect(awaySeconds(HOUR)).toBe(10 * DAY_LENGTH);
    expect(awaySeconds(30 * MIN)).toBe(5 * DAY_LENGTH);
    // (7 minutes: 1.17 days, counted as 1.1)
    expect(awaySeconds(7 * MIN)).toBe(11 * (DAY_LENGTH / 10));
    expect(Number.isInteger(awaySeconds(17 * MIN + 13_000))).toBe(true);
  });

  it('is nothing under a day (six minutes), nor for a clock that went back', () => {
    expect(awaySeconds(5 * MIN)).toBe(0);
    expect(awaySeconds(0)).toBe(0);
    expect(awaySeconds(-3 * HOUR)).toBe(0);
    expect(awaySeconds(Number.NaN)).toBe(0);
    expect(awaySeconds(6 * MIN)).toBe(DAY_LENGTH);
  });

  it('is at most a year a visit', () => {
    expect(awaySeconds(2 * HOUR)).toBe(AWAY_MOST_DAYS * DAY_LENGTH);
    expect(awaySeconds(400 * 24 * HOUR)).toBe(AWAY_MOST_DAYS * DAY_LENGTH);
  });

  it('runs the same from the same save: a function of it and the days', () => {
    const { w } = settled();
    runFor(w, 30);
    const save = saveWorld(w);
    const once = loadWorld(save);
    const twice = loadWorld(save);
    runFor(once, awaySeconds(6 * MIN), undefined, undefined, undefined, FAST_STEP);
    runFor(twice, awaySeconds(6 * MIN), undefined, undefined, undefined, FAST_STEP);
    expect(worldHash(once)).toBe(worldHash(twice));
    expect(once.time).toBeCloseTo(w.time + DAY_LENGTH, 6);
  });
});

describe("a pass's watch over the player's lines", () => {
  it('keeps the most of each line alive at once, which goals then judge on', () => {
    const { w, mine } = settled();
    const watch = watchPass(w);
    expect(watch.start[mine]).toBe(5);
    // (thirty of them at the peak, then most die)
    const sp = speciesOf(w, mine);
    const more = release(w, sp.founder, 25, undefined, undefined, sp);
    watchStep(watch, w);
    const line = linesOf(w)[0];
    for (const c of w.creatures.filter((x) => x.alive && x.species !== mine)) {
      if (more.some((m) => m.species === c.species)) killCreature(w, c, false);
    }
    watchStep(watch, w);
    expect(watch.peaks[mine].alive).toBe(30);
    expect(watch.peaks[mine].species).toBe(2);
    const now = linesOf(w)[0];
    expect(now.alive).toBeLessThan(line.alive);
    const [judged] = atPeaks([now], watch.peaks);
    expect(judged.alive).toBe(30);
    expect(judged.species).toBe(2);
    // (a line the pass did not see is left as it is)
    expect(atPeaks([now], {})[0]).toEqual(now);
  });

  it('sees a line die out and come back, which the record alone forgets', () => {
    const { w, mine } = settled();
    const mark = snapshotForChronicle(w);
    const watch = watchPass(w);
    w.time += 10;
    endOf(w, mine);
    const lost = speciesOf(w, mine).extinctAt!;
    watchStep(watch, w);
    expect(watch.gone[mine]).toEqual({ t: lost, species: mine });
    strays(w, mine);
    expect(speciesOf(w, mine).extinctAt).toBeNull();
    watchStep(watch, w);
    expect(watch.gone[mine]).toBeUndefined();
    expect(watch.returns).toEqual([{ root: mine, species: mine, lost, back: w.time }]);
    // the record alone: no word of the loss
    const plain = chronicle(mark, w);
    expect(plain.moments.some((m) => m.kind === 'lost')).toBe(false);
    // with the watch: the loss, and the return, told once
    const told = chronicle(mark, w, watch);
    const back = told.moments.filter((m) => m.kind === 'lost');
    expect(back).toHaveLength(1);
    expect(back[0]).toMatchObject({ species: mine, yours: true, t: lost });
    expect(back[0].title).toBe('Your line came back');
    expect(back[0].text).toMatch(/wandered back in on day \d+/);
  });

  it('does not tell again of a line lost before the pass began', () => {
    const { w, mine } = settled();
    endOf(w, mine);
    w.time = DAY_LENGTH / 2;
    const watch = watchPass(w);
    strays(w, mine);
    watchStep(watch, w);
    expect(watch.returns).toHaveLength(1);
    expect(returnMoments(w, watch.returns, watch.from)).toEqual([]);
  });

  it('is plain data, as it crosses from the worker', () => {
    const { w, mine } = settled();
    const watch = watchPass(w);
    endOf(w, mine);
    watchStep(watch, w);
    expect(JSON.parse(JSON.stringify(watch))).toEqual(watch);
  });
});

describe('while you were away', () => {
  it("tells how each of the player's lines fared", () => {
    const { w, mine } = settled();
    const watch = watchPass(w);
    endOf(w, mine);
    watchStep(watch, w);
    strays(w, mine);
    watchStep(watch, w);
    const d = awayDigest(w, linesOf(w), watch, 3);
    expect(d.days).toBe(3);
    expect(d.lines).toHaveLength(1);
    expect(d.lines[0]).toMatchObject({ root: mine, before: 5, peak: 5, ended: null });
    expect(d.lines[0].after).toBeGreaterThan(0);
    expect(d.lines[0].back).toHaveLength(1);
  });

  it('names the species whose form changed the most, and nothing where none did', () => {
    const { w, mine, other } = settled();
    const since = w.time;
    expect(biggestChange(w, since)).toBeNull();
    // the herd's typical body moves a little, the canids' a long way (a frame each)
    const herd = speciesOf(w, other);
    herd.film.push({ t: since + 10, gen: 2, genome: herd.founder });
    const canid = speciesOf(w, mine);
    canid.film.push({ t: since + 20, gen: 4, genome: genomeOfMorphotype(21, 'spider') });
    const c = biggestChange(w, since)!;
    expect(c).toMatchObject({ species: mine, from: mine });
    expect(c.drift).toBeGreaterThan(CHANGE_LEAST);
    expect(c.frames[0].genome).toBe(canid.founder);
    const last = canid.film[canid.film.length - 1];
    expect(c.frames[c.frames.length - 1].genome).toBe(last.genome);
  });

  it("measures a species that arose meanwhile from its ancestor's body", () => {
    const { w, mine } = settled();
    const since = w.time;
    w.time += DAY_LENGTH;
    const parent = speciesOf(w, mine);
    const felid = genomeOfMorphotype(31, 'felid');
    const young = release(w, felid, 3, undefined, undefined, parent)[0];
    const c = biggestChange(w, since)!;
    expect(c).toMatchObject({ species: young.species, from: mine });
    expect(c.drift).toBeGreaterThan(CHANGE_LEAST);
  });
});
