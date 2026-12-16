import { describe, expect, it } from 'vitest';
import { grow } from '../../src/engine/grow';
import { runGenerations, ZERO_PRESSURE } from '../../src/engine/pressures';
import { genomeOfMorphotype, MORPHOTYPE_IDS } from '../../src/engine/random';
import { PUSH_AXES, PUSHES, pushOf } from '../../src/sim/pushes';
import {
  barOf,
  gainAndLoss,
  livingWords,
  MENAGERIE,
  STAT,
  STAT_IDS,
  statChanges,
  statsOf,
  statsOfBody,
  type StatId,
  type Stats,
} from '../../src/sim/stats';
import { DAY_LENGTH } from '../../src/sim/world';
import { traitsOf } from '../../src/sim/traits';

const body = (seed: number, kind: string) => grow(genomeOfMorphotype(seed, kind));
const all = MORPHOTYPE_IDS.flatMap((id) =>
  Array.from({ length: 16 }, (_, s) => body(s * 131 + 7, id)),
);
const stats = all.map(statsOfBody);

/** The table as it should stand now. */
function measured(id: StatId): number[] {
  const v = stats.map((s) => s[id]).filter((x) => x > 0);
  v.sort((a, b) => a - b);
  return Array.from({ length: 11 }, (_, i) => {
    return +v[Math.round((i / 10) * (v.length - 1))].toFixed(2);
  });
}

describe("a body's stats", () => {
  it('are finite and never negative, and each is said in words', () => {
    for (const s of stats) {
      for (const id of STAT_IDS) {
        expect(Number.isFinite(s[id])).toBe(true);
        expect(s[id]).toBeGreaterThanOrEqual(0);
        if (s[id] === 0) expect(STAT[id].none).toBeTruthy();
        else expect(STAT[id].fmt(s[id])).not.toMatch(/NaN|undefined/);
      }
    }
  });

  it('say what the world does with the body: a land animal wades, a swimmer swims', () => {
    for (const p of all) {
      const t = traitsOf(p),
        s = statsOf(t);
      expect(s.flight > 0).toBe(t.flies || t.glides);
      if (t.habitat === 'land') expect(s.swim).toBe(0);
      if (t.locomotion === 'swim') expect(s.swim).toBe(t.sprint);
      expect(s.swim).toBeLessThanOrEqual(t.sprint);
      expect(s.toughness).toBeGreaterThanOrEqual(t.maxHealth);
      expect(s.lifespan).toBeCloseTo(t.lifespan / DAY_LENGTH, 9);
      expect(livingWords(t)).toMatch(/^lives .* eats /);
    }
  });
});

describe("the menagerie's range", () => {
  it('is what the generator makes now (if bodies or traits changed: paste the printed table)', () => {
    const now = Object.fromEntries(STAT_IDS.map((id) => [id, measured(id)]));
    const same = STAT_IDS.every((id) => MENAGERIE[id].join() === now[id].join());
    if (!same)
      console.log(STAT_IDS.map((id) => `  ${id}: [${now[id].join(', ')}],`).join('\n'));
    expect(same).toBe(true);
  });

  it('a bar never goes down as its stat goes up, and stays between empty and full', () => {
    for (const id of STAT_IDS) {
      const top = MENAGERIE[id][10] * 1.3;
      let last = 0;
      expect(barOf(id, 0)).toBe(0);
      for (let i = 1; i <= 400; i++) {
        const b = barOf(id, (i / 400) * top);
        expect(b).toBeGreaterThanOrEqual(last);
        expect(b).toBeLessThanOrEqual(1);
        expect(b).toBeGreaterThan(0);
        last = b;
      }
      expect(last).toBe(1);
    }
  });

  it('half full is the middle of the animals', () => {
    for (const id of ['sprint', 'strength', 'toughness'] as const) {
      const under = stats.filter((s) => barOf(id, s[id]) < 0.5).length / stats.length;
      expect(under).toBeGreaterThan(0.45);
      expect(under).toBeLessThan(0.55);
    }
  });
});

describe('what changed between two bodies', () => {
  const base: Stats = statsOfBody(body(7, 'felid'));

  it('says nothing of a body against itself', () => {
    expect(statChanges(base, { ...base })).toEqual([]);
    expect(gainAndLoss(base, { ...base })).toEqual({ gain: null, loss: null });
  });

  it('gives the biggest gain and the biggest loss, as shares of what was', () => {
    const to = { ...base, sprint: base.sprint * 1.18, sight: base.sight * 0.91 };
    const { gain, loss } = gainAndLoss(base, to);
    expect(gain!.text).toBe('+18% sprint');
    expect(loss!.text).toBe('−9% sight');
  });

  it('leaves out what is too small to matter', () => {
    expect(statChanges(base, { ...base, sight: base.sight * 1.01 })).toEqual([]);
  });

  it('puts taking to the air, or losing it, before any number', () => {
    const flier = { ...base, flight: 9, strength: base.strength * 4 };
    expect(gainAndLoss(base, flier).gain!.text).toBe('takes to the air');
    expect(gainAndLoss(flier, base).loss!.text).toBe('loses the air');
    expect(statChanges(base, flier)[1].text).toBe('×4 strength');
  });

  it('counts young in young', () => {
    const c = statChanges(base, { ...base, young: base.young + 1 });
    expect(c.map((x) => x.text)).toEqual(['+1 young']);
  });
});

describe('what each pressure pushes', () => {
  it('is what its runs do, more often than the other way', () => {
    // (bodies and runs the table was not written from: two seeds of every kind there is)
    const starts = MORPHOTYPE_IDS.flatMap((k) =>
      [5, 19].map((s) => genomeOfMorphotype(s, k)),
    );
    const weak: string[] = [];
    for (const axis of PUSH_AXES) {
      for (const way of ['low', 'high'] as const) {
        const { up, down } = PUSHES[axis][way];
        if (up.length + down.length === 0) continue;
        const score = new Map<StatId, number>();
        starts.forEach((g, i) => {
          const aim = { ...ZERO_PRESSURE, [axis]: way === 'low' ? -1 : 1 };
          const path = runGenerations(g, aim, 15, 40 + i);
          const a = statsOfBody(grow(g)),
            b = statsOfBody(grow(path[path.length - 1]));
          for (const id of STAT_IDS) {
            score.set(id, (score.get(id) ?? 0) + Math.sign(b[id] - a[id]));
          }
        });
        // (at least one run in five more that way than the other)
        const sure = starts.length / 5;
        for (const id of up)
          if (score.get(id)! < sure) weak.push(`${axis} ${way} +${id} ${score.get(id)}`);
        for (const id of down)
          if (score.get(id)! > -sure) weak.push(`${axis} ${way} −${id} ${score.get(id)}`);
      }
    }
    expect(weak).toEqual([]);
  }, 60000);

  it('tells of the end a slider leans to, and nothing of novelty', () => {
    expect(pushOf('size', -0.4)).toBe(PUSHES.size.low);
    expect(pushOf('size', 0)).toBe(PUSHES.size.high);
    expect(pushOf('novelty', 1)).toBeNull();
  });
});
