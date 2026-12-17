import { describe, expect, it } from 'vitest';
import { genomeOfMorphotype } from '../../src/engine/random';
import { starterCast } from '../../src/sim/cast';
import { loadWorld, saveWorld } from '../../src/sim/persist';
import { statsOf } from '../../src/sim/stats';
import {
  createWorld,
  DAY_LENGTH,
  lifeClock,
  QUICK,
  release,
  STEP,
  stepWorld,
  type World,
} from '../../src/sim/world';
import { FAST_STEP } from '../../src/sim/fastForward';
import { pageHost } from '../../src/world/simHost';
import { checkSetup } from '../../src/ui/saves';
import { readWorldCode, worldCode, worldFacts } from '../../src/ui/worldLink';

function valley(quick: boolean): World {
  const w = createWorld(9);
  if (quick) w.pace = 'quick';
  starterCast('standard').forEach(([k, n], i) =>
    release(w, genomeOfMorphotype(40 + i, k), n, undefined, k),
  );
  return w;
}
const run = (w: World, days: number): World => {
  for (let i = 0; i < (days * DAY_LENGTH) / STEP; i++) stepWorld(w);
  return w;
};

describe('a Quick world', () => {
  it('ages its animals faster, and is the same world at its own pace otherwise', () => {
    const a = valley(false),
      b = valley(true);
    expect(lifeClock(a)).toBe(1);
    expect(lifeClock(b)).toBe(QUICK.life);
    const ages = (w: World) => w.creatures.map((c) => c.age);
    const [a0, b0] = [ages(a), ages(b)];
    stepWorld(a);
    stepWorld(b);
    a.creatures.forEach((c, i) => expect(c.age - a0[i]).toBeCloseTo(STEP, 9));
    b.creatures.forEach((c, i) =>
      expect(c.age - b0[i]).toBeCloseTo(STEP * QUICK.life, 9),
    );
  });

  it('breeds through more generations in the same days', () => {
    const deepest = (w: World) =>
      Math.max(...w.creatures.filter((c) => c.alive).map((c) => c.generation));
    const a = run(valley(false), 8),
      b = run(valley(true), 8);
    expect(deepest(b)).toBeGreaterThan(deepest(a));
  });

  it('is kept in its save, and a world at its own pace saves as it always did', () => {
    const b = run(valley(true), 1);
    const back = loadWorld(saveWorld(b));
    expect(back.pace).toBe('quick');
    expect(saveWorld(back)).toBe(saveWorld(b));
    const a = valley(false);
    expect(saveWorld(a)).not.toMatch(/"pace"/);
    expect(loadWorld(saveWorld(a)).pace).toBeUndefined();
  });

  it('says its own lifespans: half as long', () => {
    const w = valley(true);
    const t = w.creatures[0].traits;
    expect(statsOf(t, lifeClock(w)).lifespan).toBeCloseTo(
      statsOf(t).lifespan / QUICK.life,
      9,
    );
  });

  it('is a set-up, carried in a world link, never in the weekly challenge', () => {
    expect(checkSetup({ worldSeed: 4, pace: 'quick' }).pace).toBe('quick');
    expect(checkSetup({ worldSeed: 4, pace: 'fast' }).pace).toBeUndefined();
    const week = checkSetup({
      worldSeed: 4,
      scenario: 'three-levels',
      challenge: '2026-W50',
      pace: 'quick',
    });
    expect(week.challenge).toBe('2026-W50');
    expect(week.pace).toBeUndefined();
    const setup = checkSetup({ worldSeed: 4, ecosystem: 'standard', pace: 'quick' });
    expect(readWorldCode(worldCode(setup)).pace).toBe('quick');
    expect(worldFacts(setup)).toContain('at a quick pace');
    expect(
      readWorldCode(worldCode({ worldSeed: 4, ecosystem: 'standard' })).pace,
    ).toBeUndefined();
  });
});

describe('the fastest speeds', () => {
  it('step coarser where asked, and keep time over many frames', () => {
    const fine = valley(false),
      coarse = valley(false);
    const a = pageHost(() => fine),
      b = pageHost(() => coarse);
    const t0 = fine.time;
    // (five seconds of sim time in frames of a twentieth: what is left of one carries on)
    for (let i = 0; i < 100; i++) {
      a.advance(0.05, 1000);
      b.advance(0.05, 1000, FAST_STEP);
    }
    expect(Math.abs(fine.time - t0 - 5)).toBeLessThanOrEqual(STEP);
    expect(Math.abs(coarse.time - t0 - 5)).toBeLessThanOrEqual(FAST_STEP);
    expect(coarse.stepCount).toBeLessThanOrEqual(fine.stepCount / 3);
  });
});
