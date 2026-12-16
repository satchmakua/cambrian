/**
 * Which stats each of the breeder's pressures pushes. A pressure selects on form (longer,
 * finnier, more limbs), and the stats come along with the body, so what it does to them
 * was measured: every slider run both ways for fifteen generations from thirty-two bodies
 * of sixteen kinds (`scripts/pressure-stats.ts`). A stat is named where it went one way
 * in at least two runs in five more than it went the other, and did so again on other
 * bodies of every kind (`tests/sim/stats.test.ts`). Everyday pace is left out: it goes
 * with the sprint.
 */
import type { Pressure } from '../engine/pressures';
import type { StatId } from './stats';

/** The pressures that push any stat (novelty goes wherever is new). */
export const PUSH_AXES = [
  'size',
  'limbCount',
  'bodyLength',
  'neck',
  'wings',
  'aquatic',
  'predator',
] as const satisfies readonly (keyof Pressure)[];
/** A pressure that pushes stats. */
export type PushAxis = (typeof PUSH_AXES)[number];

/** What one end of a slider usually does. */
export interface Push {
  up: readonly StatId[];
  down: readonly StatId[];
  /** what the stats alone would not tell */
  note?: string;
}

const NOTHING: Push = { up: [], down: [], note: 'few stats move' };

/** Each slider's two ends. */
export const PUSHES: Record<PushAxis, { low: Push; high: Push }> = {
  size: {
    low: {
      up: ['young', 'sight'],
      down: ['toughness', 'strength', 'sprint', 'lifespan'],
    },
    high: { up: ['toughness', 'strength', 'stamina', 'lifespan'], down: ['sight'] },
  },
  limbCount: {
    low: { up: [], down: ['sprint'] },
    high: { up: ['toughness', 'strength', 'stamina', 'sight'], down: ['sprint'] },
  },
  bodyLength: {
    low: NOTHING,
    high: { up: ['toughness', 'strength', 'swim', 'lifespan'], down: ['sight'] },
  },
  neck: {
    low: { up: ['toughness', 'strength', 'stamina', 'lifespan'], down: [] },
    high: { up: ['toughness', 'lifespan'], down: ['sight'] },
  },
  wings: {
    low: { up: [], down: [], note: 'a flier loses the air' },
    high: { up: ['flight'], down: [], note: 'half of all lines fly in 30 generations' },
  },
  aquatic: {
    low: NOTHING,
    high: { up: ['swim'], down: [] },
  },
  predator: {
    low: NOTHING,
    high: { up: ['strength', 'toughness', 'sight', 'swim'], down: ['sprint'] },
  },
};

/**
 * What a slider pushes as it stands.
 *
 * @param axis - The slider.
 * @param v - Its value, −1 to 1 (0: what its high end would do).
 * @returns The push, or null for one that pushes no stat in particular.
 */
export function pushOf(axis: keyof Pressure, v: number): Push | null {
  const p = PUSHES[axis as PushAxis] as { low: Push; high: Push } | undefined;
  return p ? (v < 0 ? p.low : p.high) : null;
}
