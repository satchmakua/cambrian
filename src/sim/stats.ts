/**
 * A creature's stats: what its grown body can do, as ten numbers a player can read, each
 * set against every kind of animal the generator makes. Read from the body alone
 * (traits.ts), so a creature in the breeder and its copy in a world have the same ones,
 * and nothing about them is kept in a save. Nothing in the sim reads this file: it says
 * what the sim already does.
 */
import type { Phenotype } from '../engine/grow';
import { traitsOf, type Traits } from './traits';

/** The stats, in the order a sheet lists them. */
export const STAT_IDS = [
  'speed',
  'sprint',
  'swim',
  'flight',
  'sight',
  'strength',
  'toughness',
  'stamina',
  'lifespan',
  'young',
] as const;
/** One of the stats. */
export type StatId = (typeof STAT_IDS)[number];
/** A body's stats: each one's value (0 for what it cannot do). */
export type Stats = Record<StatId, number>;

/** sim seconds in a day (model.ts's DAY_LENGTH: this file must not pull the world in) */
const DAY = 240;

/** How a stat is said. */
export interface StatInfo {
  /** what the number is, in a sentence */
  says: string;
  /** how its value is written */
  fmt: (v: number) => string;
  /** what stands for a body that cannot do it at all (absent: every body has some) */
  none?: string;
}

/**
 * To a tenth.
 *
 * @param v - The value.
 * @returns It, written.
 */
const one = (v: number): string => v.toFixed(1);
/**
 * To the nearest whole.
 *
 * @param v - The value.
 * @returns It, written.
 */
const whole = (v: number): string => String(Math.round(v));
/**
 * Days, to a tenth.
 *
 * @param v - The days.
 * @returns Them, written.
 */
const days = (v: number): string => `${v.toFixed(1)} days`;

/** Each stat's words. */
export const STAT: Record<StatId, StatInfo> = {
  speed: { says: 'its everyday pace, where it is most at home', fmt: one },
  sprint: { says: 'its fastest, chasing or fleeing, where it is most at home', fmt: one },
  swim: { says: 'its fastest in the water', fmt: one, none: 'wades' },
  flight: { says: 'how fast it flies, or glides', fmt: one, none: 'no' },
  sight: { says: 'how far off it notices food, hunters and mates', fmt: whole },
  strength: { says: 'the harm its bite and weapons do in a second', fmt: whole },
  toughness: {
    says: 'the harm it can take before it dies: its health, stretched by its armour',
    fmt: whole,
  },
  stamina: { says: 'how long a full belly lasts it, at rest', fmt: days },
  lifespan: { says: 'how long it lives, if nothing kills it', fmt: days },
  young: { says: 'how many young it has at a time, with a mate', fmt: whole },
};

/**
 * A body's stats, from its traits.
 *
 * @param t - Its traits.
 * @param life - How many times as fast its world's lives go by (model.ts lifeClock: 1, or a Quick world's).
 * @returns The stats.
 */
export function statsOf(t: Traits, life = 1): Stats {
  const swimmer = t.locomotion === 'swim' || t.locomotion === 'drift';
  // (as motion.ts moves it: a swimmer at its own pace, a body of both worlds as well as
  // it swims, and a land animal only wades, kept to the shallows)
  const inWater = swimmer ? 1 : t.habitat === 'land' ? 0 : 0.3 + 0.7 * t.swim;
  return {
    speed: t.speed,
    sprint: t.sprint,
    swim: t.sprint * inWater,
    flight: t.flySpeed,
    sight: t.vision,
    strength: t.attack,
    toughness: t.maxHealth / (1 - t.defense),
    stamina: t.maxEnergy / t.metabolism / DAY,
    lifespan: t.lifespan / DAY / life,
    // (a pair that lays eggs lays one more than a litter: population.ts `breed`)
    young: t.litter + (t.oviparous ? 1 : 0),
  };
}

const OF_BODY = new WeakMap<Phenotype, Stats>();
/**
 * A grown body's stats (worked out once for each body).
 *
 * @param p - The body.
 * @returns The stats.
 */
export function statsOfBody(p: Phenotype): Stats {
  let s = OF_BODY.get(p);
  if (!s) OF_BODY.set(p, (s = statsOf(traitsOf(p))));
  return s;
}

/**
 * Where the menagerie stands on each stat: the least, every tenth part of the way up, and
 * the most, over sixteen bodies of each of the generator's kinds (`libraryForms`'
 * bodies), counting only those that can do it. Written down rather than worked out, so
 * that opening a sheet grows no bodies; `tests/sim/stats.test.ts` works them out again
 * and prints the table when they have moved.
 */
export const MENAGERIE: Record<StatId, readonly number[]> = {
  speed: [0.91, 1.2, 1.97, 2.25, 2.44, 2.94, 3.42, 3.98, 4.34, 4.7, 5.57],
  sprint: [1.69, 2.39, 3.67, 4.24, 4.61, 5.45, 6.46, 7.89, 8.68, 9.36, 11.69],
  swim: [1.69, 1.9, 2.09, 2.28, 2.37, 2.53, 2.67, 4.66, 8.19, 8.86, 11.69],
  flight: [5.82, 6.61, 7.13, 7.48, 8.11, 9.04, 9.44, 9.84, 10.21, 10.84, 12.4],
  sight: [15.66, 16.95, 17.39, 17.71, 18.12, 19.19, 20.25, 21.54, 22.96, 24.18, 32.52],
  strength: [0.79, 3.45, 6.17, 8.53, 10.08, 13.25, 15.2, 17.33, 20.67, 26.22, 64.82],
  toughness: [
    21.78, 44.54, 53.21, 66.65, 82.81, 94.9, 110.69, 137.58, 176.02, 237.31, 435.3,
  ],
  stamina: [0.94, 1.07, 1.21, 1.69, 1.99, 2.14, 2.37, 2.79, 3.35, 3.77, 4.97],
  lifespan: [2.86, 3.46, 3.73, 3.91, 4.19, 4.35, 4.53, 4.82, 5.05, 5.43, 6.67],
  young: [1, 1, 2, 2, 2, 2, 3, 3, 3, 4, 5],
};

/**
 * How full a stat's bar is: the share of the menagerie this body beats, 0 to 1. Half full
 * is the middle of all the animals that can do it at all. (By share and not by size: the
 * strongest is eighty times as strong as the weakest, and on a plain scale nearly every
 * bar would look empty.)
 *
 * @param id - The stat.
 * @param v - The body's value.
 * @returns 0 for what it cannot do, else a little over 0 up to 1.
 */
export function barOf(id: StatId, v: number): number {
  if (v <= 0) return 0;
  const q = MENAGERIE[id];
  const last = q.length - 1;
  if (v >= q[last]) return 1;
  if (v < q[0]) return LEAST_BAR;
  const i = q.findIndex((x) => x >= v);
  // (a value many share, as a litter of two is, stands in the middle of those who have
  // it)
  const at =
    q[i] === v ? (i + q.lastIndexOf(v)) / 2 : i - 1 + (v - q[i - 1]) / (q[i] - q[i - 1]);
  return Math.max(LEAST_BAR, at / last);
}
/** the least a bar shows of something it can do */
const LEAST_BAR = 0.03;

/** How one stat differs between two bodies. */
export interface StatChange {
  id: StatId;
  /** up or down */
  up: boolean;
  /** how far its bar moved (0 to 1): what the biggest is judged by */
  by: number;
  /** in words: "+18% sprint", "can fly", "+1 young" */
  text: string;
}

/** a change smaller than this share of the old value is not worth a word */
const WORTH_SAYING = 0.02;

/**
 * Every stat that differs between two bodies by enough to mention, the furthest moved
 * first.
 *
 * @param from - The body compared with (a parent, a founder).
 * @param to - The body itself.
 * @returns The changes.
 */
export function statChanges(from: Stats, to: Stats): StatChange[] {
  const out: StatChange[] = [];
  for (const id of STAT_IDS) {
    const a = from[id],
      b = to[id];
    if (a === b) continue;
    const up = b > a;
    const by = Math.abs(barOf(id, b) - barOf(id, a));
    if (id === 'young')
      out.push({ id, up, by, text: `${up ? '+' : '−'}${Math.abs(b - a)} young` });
    else if (a <= 0 || b <= 0) {
      const can =
        id === 'flight'
          ? up
            ? 'takes to the air'
            : 'loses the air'
          : up
            ? 'can swim'
            : 'cannot swim';
      // (a way of life won or lost outweighs any number)
      out.push({ id, up, by: 1 + by, text: can });
    } else {
      const r = b / a - 1;
      if (Math.abs(r) < WORTH_SAYING) continue;
      // (more than doubled reads better as "×3" than "+200%")
      const text =
        r >= 1
          ? `×${(b / a).toFixed(1).replace(/\.0$/, '')} ${id}`
          : `${up ? '+' : '−'}${Math.round(Math.abs(r) * 100)}% ${id}`;
      out.push({ id, up, by, text });
    }
  }
  return out.sort((x, y) => y.by - x.by);
}

/**
 * The biggest gain and the biggest loss between two bodies, for a young one's caption.
 * Its everyday pace and, for a swimmer, its swimming move with its sprint, so they are
 * left to the sheet.
 *
 * @param from - The parent.
 * @param to - The young one.
 * @returns Each, or null where nothing moved enough that way.
 */
export function gainAndLoss(
  from: Stats,
  to: Stats,
): { gain: StatChange | null; loss: StatChange | null } {
  const all = statChanges(from, to).filter(
    (c) => c.id !== 'speed' && !(c.id === 'swim' && c.by < 1),
  );
  return { gain: all.find((c) => c.up) ?? null, loss: all.find((c) => !c.up) ?? null };
}

/** how an animal of each habitat lives */
const LIVES: Record<Traits['habitat'], string> = {
  land: 'lives on land',
  water: 'lives in the water',
  amphibious: 'lives by the water and in it',
};
/** what each diet eats */
const EATS: Record<Traits['diet'], string> = {
  herbivore: 'plants',
  omnivore: 'plants and meat',
  carnivore: 'other animals',
  filter: 'what it filters from the water',
  nectar: 'nectar and fruit',
};

/**
 * How a body makes its living: "lives on land, flies and eats plants and meat".
 *
 * @param t - Its traits.
 * @returns The words, with no capital and no full stop.
 */
export function livingWords(t: Traits): string {
  const air = t.flies ? ', flies' : t.glides ? ', glides' : '';
  return `${LIVES[t.habitat]}${air} and eats ${EATS[t.diet]}`;
}
