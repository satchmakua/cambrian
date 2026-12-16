import { describe, expect, it } from 'vitest';
import { genomeOfMorphotype } from '../../src/engine/random';
import { DISCOVERIES } from '../../src/sim/discoveries';
import { adopt } from '../../src/sim/lines';
import { SCENARIOS, startScenario } from '../../src/sim/scenarios';
import {
  createWorld,
  DAY_LENGTH,
  release,
  worldHash,
  YEAR_DAYS,
  type World,
} from '../../src/sim/world';
import { saveWorld } from '../../src/sim/persist';
import type { BestiaryEntry } from '../../src/ui/bestiary';
import { COVERINGS, KINDS } from '../../src/ui/bestiary';
import {
  GOALS,
  goalById,
  openGoals,
  reached,
  sightOf,
  standingOf,
} from '../../src/ui/goals';
import {
  buy,
  checkProfile,
  emptyProfile,
  insightOf,
  parseProfile,
  payGoals,
  savingFor,
  serializeProfile,
  UNLOCKS,
} from '../../src/ui/profile';
import { unlockName, unlockSays } from '../../src/ui/unlockWords';

const FELID = genomeOfMorphotype(7, 'felid');
function world(n = 6): World {
  const w = createWorld(5);
  release(w, genomeOfMorphotype(3, 'ungulate'), 8);
  adopt(w, release(w, FELID, n)[0].species);
  return w;
}
/** A bestiary of so many different forms, the strangest of them of a grade. */
const book = (n: number, tier = 0): BestiaryEntry[] =>
  Array.from({ length: n }, (_, i) => ({
    kind: KINDS[i % KINDS.length],
    realm: 'land',
    covering: COVERINGS[Math.floor(i / KINDS.length)],
    tier: i === 0 ? tier : 0,
  })) as BestiaryEntry[];

describe('the goals', () => {
  it('each has an id of its own, words, and something to pay', () => {
    const ids = [...GOALS.map((g) => g.id), ...DISCOVERIES.map((d) => d.id)];
    expect(new Set(ids).size).toBe(ids.length);
    for (const g of GOALS) {
      expect(g.insight).toBeGreaterThan(0);
      expect(g.title.length).toBeGreaterThan(3);
      expect(g.asks).toMatch(/\.$/);
    }
    for (const sc of SCENARIOS) expect(goalById(`scenario:${sc.id}`)).toBeDefined();
  });

  it('with the discoveries, pay enough to open everything there is', () => {
    const pays = [...GOALS, ...DISCOVERIES].reduce((n, g) => n + g.insight, 0);
    expect(pays).toBeGreaterThanOrEqual(UNLOCKS.reduce((n, u) => n + u.cost, 0));
  });

  it('a new player has three open: their line, a discovery, the bestiary', () => {
    const w = world();
    const gs = openGoals(emptyProfile(), sightOf(w, []));
    expect(gs.map((g) => g.id)).toEqual(['own-first', 'gen-10', 'forms-12']);
  });

  it('a goal paid gives its place to the next of its own sort', () => {
    const s = sightOf(world(), []);
    const p = { ...emptyProfile(), goals: ['own-first'] };
    expect(openGoals(p, s).map((g) => g.id)).toEqual(['own-dozen', 'gen-10', 'forms-12']);
    expect(openGoals(p, s)[0].standing).toEqual({ f: 0.5, text: '6 of 12 alive' });
  });

  it('one put aside comes back only after the others', () => {
    const s = sightOf(world(), []);
    const first = (passed: string[]) => openGoals(emptyProfile(), s, passed)[1].id;
    expect(first(['gen-10'])).toBe('glide');
    const all = DISCOVERIES.filter((d) => !d.planet).map((d) => d.id);
    expect(first(all)).toBe('gen-10');
  });

  it("a planet's discoveries are asked for only on a planet", () => {
    const only = DISCOVERIES.filter((d) => d.planet).map((d) => d.id);
    const ids = openGoals(emptyProfile(), sightOf(world(), []), [], 99).map((g) => g.id);
    for (const id of only) expect(ids).not.toContain(id);
  });

  it('a scenario being played is the first of them, and pays once it is won', () => {
    const w = world();
    startScenario(w, 'ice-age');
    const p = emptyProfile();
    const [g] = openGoals(p, sightOf(w, []));
    expect(g.id).toBe('scenario:ice-age');
    expect(g.standing!.text).toMatch(/the ice comes/);
    expect(reached(p, sightOf(w, []))).not.toContain('scenario:ice-age');
    w.scenario!.status = 'won';
    expect(reached(p, sightOf(w, []))).toContain('scenario:ice-age');
  });

  it('are still three when one sort has run out, and none when all have', () => {
    const s = sightOf(world(), []);
    const own = GOALS.filter((g) => g.id.startsWith('own-')).map((g) => g.id);
    expect(openGoals({ ...emptyProfile(), goals: own }, s)).toHaveLength(3);
    const codex = Object.fromEntries(
      DISCOVERIES.map((d) => [d.id, { first: 0, text: '', times: 1 }]),
    );
    expect(openGoals({ goals: GOALS.map((g) => g.id), codex }, s)).toEqual([]);
  });
});

describe('what is reached', () => {
  it('is judged whether or not it was one of the three shown', () => {
    const w = world(12);
    expect(reached(emptyProfile(), sightOf(w, book(21, 3)))).toEqual([
      'own-first',
      'own-dozen',
      'forms-12',
      'grade-rare',
      'forms-20',
      'grade-aberrant',
    ]);
  });

  it('ten years counts for a line that is alive, and not for one that died on the way', () => {
    const w = world();
    w.time += 10 * YEAR_DAYS * DAY_LENGTH;
    expect(reached(emptyProfile(), sightOf(w, []))).toContain('own-decade');
    for (const c of w.creatures) c.alive = false;
    expect(reached(emptyProfile(), sightOf(w, []))).not.toContain('own-decade');
  });

  it('nothing in god mode', () => {
    const w = world(12);
    w.god.on = true;
    expect(reached(emptyProfile(), sightOf(w, book(50, 4)))).toEqual([]);
  });

  it('the first goal is an unlock’s worth, and the guided game can end on spending it', () => {
    expect(goalById('own-first')!.insight).toBeGreaterThanOrEqual(
      Math.min(...UNLOCKS.map((u) => u.cost)),
    );
  });

  it('reading them changes nothing in the world', () => {
    const w = world();
    const before = [worldHash(w), saveWorld(w)];
    openGoals(emptyProfile(), sightOf(w, []), [], 99);
    expect([worldHash(w), saveWorld(w)]).toEqual(before);
  });

  it('how near a discovery is, where that can be measured', () => {
    const w = world();
    expect(standingOf('gen-10', w)).toEqual({ f: 0, text: '0 of 10 generations' });
    w.creatures[0].generation = 4;
    expect(standingOf('gen-10', w)!.f).toBeCloseTo(0.4);
    expect(standingOf('new-plan', w)).toBeNull();
    for (const d of DISCOVERIES) {
      const s = standingOf(d.id, w);
      if (s) expect(s.f).toBeGreaterThanOrEqual(0);
      if (s) expect(s.f).toBeLessThan(1);
    }
  });
});

describe('the insight they pay', () => {
  it('comes once, and is there to spend', () => {
    const r = payGoals(emptyProfile(), ['own-first', 'own-first', 'nonsense'])!;
    expect(r.gained).toBe(1);
    expect(insightOf(r.profile)).toBe(1);
    expect(payGoals(r.profile, ['own-first'])).toBeNull();
    // (enough for the first thing there is to save for: the loop closes in the first
    // game)
    const next = savingFor(r.profile)!;
    expect(next.cost).toBe(1);
    expect(buy(r.profile, next.id)).not.toBeNull();
  });

  it('what is saved for is the one chosen, until it is bought', () => {
    const p = { ...emptyProfile(), earned: 9, saving: 'kind:dragon' };
    expect(savingFor(p)!.id).toBe('kind:dragon');
    expect(savingFor(buy(p, 'kind:dragon')!)!.cost).toBe(1);
    expect(savingFor({ ...p, unlocked: UNLOCKS.map((u) => u.id) })).toBeNull();
  });

  it('is kept in the profile and its file, and a damaged one is mended', () => {
    const p = {
      ...emptyProfile(),
      earned: 3,
      goals: ['own-first', 'own-thirty'],
      saving: 'planet:ice',
    };
    expect(parseProfile(serializeProfile(p))).toMatchObject({
      goals: p.goals,
      saving: 'planet:ice',
    });
    expect(
      checkProfile({ goals: ['own-first', 'own-first', 7, 'x'], saving: 'x' }),
    ).toMatchObject({
      goals: ['own-first'],
      saving: null,
    });
    // (a profile from before there were goals)
    expect(checkProfile({ earned: 2 })).toMatchObject({ goals: [], saving: null });
  });
});

describe('every unlock', () => {
  it('says what it is and what it does while it is locked', () => {
    for (const u of UNLOCKS) {
      expect(unlockName(u).length).toBeGreaterThan(2);
      const says = unlockSays(u);
      expect(says.length, u.id).toBeGreaterThan(30);
      expect(says, u.id).not.toMatch(/undefined|NaN|\.\./);
    }
  });
});
