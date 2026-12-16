/**
 * The goals: what there is to try for in a world, what each pays in insight, and how far
 * along it is. Three are open at a time. They come from the discoveries not yet made
 * (sim/discoveries.ts: those pay by the codex), and from what is listed here: the
 * player's own lines, the bestiary, and the scenarios. Each of these pays once, ever; the
 * profile keeps which have.
 *
 * Pure: a goal reads the world, the player's lines and the bestiary, and changes none of
 * them.
 */
import { DISCOVERIES, ESTABLISHED } from '../sim/discoveries';
import { linesOf, type Line } from '../sim/lines';
import { bodyOf, DAY_LENGTH, YEAR_DAYS, type Species, type World } from '../sim/model';
import type { PlanetSurface } from '../sim/planetSurface';
import type { Tier } from '../sim/rarity';
import { SCENARIOS } from '../sim/scenarios';
import { lineRoot } from '../sim/species';
import type { Traits } from '../sim/traits';
import type { BestiaryEntry } from './bestiary';
import { formsFound } from './bestiary';
import type { Profile } from './profile';

/** How far along a goal is. */
export interface GoalStanding {
  /** 0 to 1 */
  f: number;
  /** in words: "generation 6 of 10" */
  text: string;
}

/** A goal. */
export interface Goal {
  id: string;
  title: string;
  /** what it asks, in a sentence */
  asks: string;
  /** the insight it pays */
  insight: number;
}

/** What a goal is judged on. */
export interface GoalSight {
  w: World;
  lines: readonly Line[];
  /** how many of the checklist's forms the bestiary holds, and its best grade */
  forms: number;
  best: Tier;
}

interface Task extends Goal {
  at: (s: GoalSight) => GoalStanding;
}

const YEAR = DAY_LENGTH * YEAR_DAYS;

/**
 * So many of so many, as a standing.
 *
 * @param n - How many there are.
 * @param of - How many it takes.
 * @param what - What they are.
 * @returns The standing.
 */
function count(n: number, of: number, what: string): GoalStanding {
  return { f: Math.min(1, n / of), text: `${Math.min(n, of)} of ${of} ${what}` };
}

/**
 * The best of the player's lines, on some measure.
 *
 * @param lines - The lines.
 * @param by - The measure.
 * @returns The most any of them has (0: none).
 */
const best = (lines: readonly Line[], by: (l: Line) => number): number =>
  lines.reduce((m, l) => Math.max(m, by(l)), 0);

/** the player's own lines: the first goals, reached in the first days and years */
const OWN: readonly Task[] = [
  {
    id: 'own-first',
    title: 'A line of your own',
    asks: 'Let a creature you have bred into a world, or adopt a line living there.',
    insight: 1,
    at: ({ lines }) => count(lines.length, 1, 'line'),
  },
  {
    id: 'own-dozen',
    title: 'A dozen of yours',
    asks: 'Bring one of your lines to twelve animals alive at once.',
    insight: 1,
    at: ({ lines }) =>
      count(
        best(lines, (l) => l.alive),
        12,
        'alive',
      ),
  },
  {
    id: 'own-thirty',
    title: 'A people of your own',
    asks: 'Bring one of your lines to thirty animals alive at once.',
    insight: 2,
    at: ({ lines }) =>
      count(
        best(lines, (l) => l.alive),
        30,
        'alive',
      ),
  },
  {
    id: 'own-split',
    title: 'One line, two species',
    asks: 'One of your lines splits, and both branches live.',
    insight: 2,
    at: ({ lines }) =>
      count(
        best(lines, (l) => l.species),
        2,
        'species living',
      ),
  },
  {
    id: 'own-decade',
    title: 'Ten years on',
    asks: 'One of your lines is still alive ten years after it began.',
    insight: 2,
    at: ({ w, lines }) => {
      const years = best(lines, (l) =>
        l.ended === null ? (w.time - l.since) / YEAR : 0,
      );
      return count(Math.floor(years + 1e-9), 10, 'years');
    },
  },
];

/** how many of the checklist's forms, and what finding them pays */
const FORMS: readonly (readonly [number, number])[] = [
  [12, 1],
  [20, 1],
  [30, 2],
  [45, 2],
  [60, 2],
  [80, 3],
  [110, 3],
  [150, 4],
];

const graded = (id: string, tier: Tier, name: string, insight: number): Task => ({
  id,
  title: `${name} in the bestiary`,
  asks: `A species graded ${name.replace(/^An? /, '')} or stranger lives in one of your worlds.`,
  insight,
  at: ({ best: b }) => ({
    f: b >= tier ? 1 : b / tier,
    text: `strangest yet: ${['Common', 'Scarce', 'Rare', 'Aberrant', 'Incertae sedis'][b]}`,
  }),
});

const forms = ([n, insight]: readonly [number, number]): Task => ({
  id: `forms-${n}`,
  title: `${n} forms of life`,
  asks: `Find ${n} of the bestiary’s forms, across all your worlds: each kind counts again on land, in water or air, and in each covering.`,
  insight,
  at: ({ forms: have }) => count(have, n, 'forms'),
});

/** the bestiary's: a few forms, then a strange one, and so on up */
const BOOK: readonly Task[] = [
  forms(FORMS[0]),
  graded('grade-rare', 2, 'A Rare species', 1),
  forms(FORMS[1]),
  graded('grade-aberrant', 3, 'An Aberrant species', 2),
  ...FORMS.slice(2, 5).map(forms),
  graded('grade-incertae', 4, 'An Incertae sedis species', 3),
  ...FORMS.slice(5).map(forms),
];

/** what winning each scenario pays */
const SCENARIO_WORTH: Record<string, number> = {
  'three-levels': 4,
  'ice-age': 3,
  'take-wing': 3,
  across: 4,
  'ice-cap': 4,
};

const PLAYED: readonly Task[] = SCENARIOS.map((sc) => ({
  id: `scenario:${sc.id}`,
  title: sc.title,
  asks: sc.goal,
  insight: SCENARIO_WORTH[sc.id] ?? 3,
  at: ({ w }) => {
    const here = w.scenario?.id === sc.id ? w.scenario : null;
    return {
      f: here?.status === 'won' ? 1 : 0,
      text: here ? sc.progress(w) : 'not being played here',
    };
  },
}));

/** Every goal the profile itself pays for (a discovery is paid by the codex). */
export const GOALS: readonly Goal[] = [...OWN, ...BOOK, ...PLAYED];
const TASKS = new Map([...OWN, ...BOOK, ...PLAYED].map((t) => [t.id, t]));

/**
 * The goal with an id.
 *
 * @param id - The id.
 * @returns The goal, or undefined.
 */
export function goalById(id: string): Goal | undefined {
  return TASKS.get(id);
}

/**
 * What the goals are judged on, gathered once for all of them.
 *
 * @param w - The world.
 * @param bestiary - The player's bestiary.
 * @param lines - The player's lines in it (absent: worked out here).
 * @returns What they see.
 */
export function sightOf(
  w: World,
  bestiary: readonly BestiaryEntry[],
  lines: readonly Line[] = linesOf(w),
): GoalSight {
  const found = formsFound(bestiary);
  let top: Tier = 0;
  for (const t of found.values()) if (t > top) top = t;
  return { w, lines, forms: found.size, best: top };
}

/**
 * The goals reached and not yet paid, whether or not they were among the three shown.
 * None while god mode is on: what it does is the player's hand, as with discoveries.
 *
 * @param p - The player's profile.
 * @param s - What they are judged on.
 * @returns Their ids.
 */
export function reached(p: Pick<Profile, 'goals'>, s: GoalSight): string[] {
  if (s.w.god.on) return [];
  const out: string[] = [];
  for (const t of TASKS.values()) {
    if (!p.goals.includes(t.id) && t.at(s).f >= 1) out.push(t.id);
  }
  return out;
}

/** A goal on the card: what it is, and how far along. */
export interface OpenGoal extends Goal {
  /** null: there is no measuring it, only its being reached */
  standing: GoalStanding | null;
}

/**
 * The goals open now, the first three: the scenario being played, one of the player's own
 * lines, a discovery, and one of the bestiary's, with more discoveries where one of those
 * has run out. `passed`: those the player has put aside, offered again only once nothing
 * else is left.
 *
 * @param p - The player's profile.
 * @param s - What they are judged on.
 * @param passed - The ids put aside, the latest last.
 * @param n - How many.
 * @returns The goals.
 */
export function openGoals(
  p: Pick<Profile, 'goals' | 'codex'>,
  s: GoalSight,
  passed: readonly string[] = [],
  n = 3,
): OpenGoal[] {
  const planet = s.w.surface.kind === 'planet';
  const going = s.w.scenario?.status === 'going' ? `scenario:${s.w.scenario.id}` : null;
  const left = (ts: readonly Task[]): OpenGoal[] =>
    ts
      .filter((t) => !p.goals.includes(t.id))
      .map((t) => ({ ...pick(t), standing: t.at(s) }));
  const found: OpenGoal[] = DISCOVERIES.filter(
    (d) => !p.codex[d.id] && (planet || !d.planet),
  ).map((d) => ({
    id: d.id,
    title: d.title,
    asks: d.hint,
    insight: d.insight,
    standing: standingOf(d.id, s.w),
  }));
  // (put aside: to the back of its own queue)
  const queue = (gs: OpenGoal[]): OpenGoal[] =>
    [...gs].sort((a, b) => passed.indexOf(a.id) - passed.indexOf(b.id));
  const families = [
    left(PLAYED).filter((g) => g.id === going),
    queue(left(OWN)),
    queue(found),
    queue(left(BOOK)),
  ];
  const out: OpenGoal[] = [];
  for (const f of families) if (f.length > 0 && out.length < n) out.push(f.shift()!);
  // (a family run dry leaves its place to the others, in turn: discoveries first)
  for (const f of [families[2], families[1], families[3]]) {
    while (out.length < n && f.length > 0) out.push(f.shift()!);
  }
  return out;
}

const pick = ({ id, title, asks, insight }: Goal): Goal => ({ id, title, asks, insight });

/**
 * How near a world is to a discovery, where that can be measured. It is judged by
 * `sim/discoveries.ts` alone: this only says how far there is to go, on the same terms (a
 * kind's members, against its line's founder).
 *
 * @param id - The discovery's id.
 * @param w - The world.
 * @returns The standing, or null.
 */
export function standingOf(id: string, w: World): GoalStanding | null {
  const members = new Map<number, Traits[]>();
  let generation = 0;
  for (const c of w.creatures) {
    if (!c.alive) continue;
    generation = Math.max(generation, c.generation);
    const l = members.get(c.species);
    if (l) l.push(c.traits);
    else members.set(c.species, [c.traits]);
  }
  // (the most of any one kind's members that pass, against the founder of their line)
  const most = (test: (t: Traits, root: Traits) => boolean): number => {
    let n = 0;
    for (const s of w.species) {
      const ms = members.get(s.id);
      if (ms) n = Math.max(n, countOf(ms, rootOf(w, s), test));
    }
    return n;
  };
  const kind = (n: number, what: string): GoalStanding => count(n, ESTABLISHED, what);
  switch (id) {
    case 'gen-10':
      return count(generation, 10, 'generations');
    case 'gen-100':
      return count(generation, 100, 'generations');
    case 'glide':
      return kind(
        most((t, r) => t.glides && !r.glides && !r.flies),
        'of a kind gliding',
      );
    case 'flight':
      return kind(
        most((t, r) => t.flies && !r.flies),
        'of a kind flying',
      );
    case 'ashore':
      return kind(
        most((t, r) => t.habitat !== 'water' && r.habitat === 'water'),
        'of a kind ashore',
      );
    case 'to-sea':
      return kind(
        most((t, r) => t.habitat === 'water' && r.habitat === 'land'),
        'of a kind at sea',
      );
    case 'hunter':
      return kind(
        most((t, r) => t.diet === 'carnivore' && r.diet !== 'carnivore'),
        'of a kind hunting',
      );
    case 'giant': {
      let x = 1;
      for (const s of w.species) {
        const ms = members.get(s.id);
        if (!ms || ms.length < ESTABLISHED) continue;
        const mid = ms.map((t) => t.mass).sort((a, b) => a - b)[ms.length >> 1];
        x = Math.max(x, mid / rootOf(w, s).mass);
      }
      return {
        f: Math.min(1, (x - 1) / 2),
        text: `the most any has grown: ×${x.toFixed(1)}`,
      };
    }
    case 'radiation': {
      const lines = new Map<number, number>();
      for (const s of w.species) {
        if (!members.has(s.id)) continue;
        const r = lineRoot(w, s).id;
        lines.set(r, (lines.get(r) ?? 0) + 1);
      }
      return count(Math.max(0, ...lines.values()), 5, 'species of one line');
    }
    case 'century': {
      let years = 0;
      for (const s of w.species) {
        if (members.has(s.id))
          years = Math.max(years, (w.time - lineRoot(w, s).firstSeen) / YEAR);
      }
      return count(Math.floor(years), 100, 'years');
    }
    case 'ice':
    case 'desert': {
      if (w.surface.kind !== 'planet') return null;
      const S = w.surface as PlanetSurface;
      const on = new Map<number, number>();
      for (const c of w.creatures) {
        if (!c.alive || c.traits.habitat === 'water') continue;
        if (id === 'ice' ? S.warmthAt(c) >= -6 : S.biome(c) !== 'desert') continue;
        on.set(c.species, (on.get(c.species) ?? 0) + 1);
      }
      return kind(
        Math.max(0, ...on.values()),
        id === 'ice' ? 'of a kind on the ice' : 'of a kind there',
      );
    }
    default:
      return null;
  }
}

const rootOf = (w: World, s: Species): Traits => bodyOf(lineRoot(w, s).founder).traits;
const countOf = (
  ms: readonly Traits[],
  root: Traits,
  test: (t: Traits, root: Traits) => boolean,
): number => ms.reduce((n, t) => n + (test(t, root) ? 1 : 0), 0);
