/**
 * The plant breeder's state: its family tree of plants, the one on the stage, and the
 * tray of its seedlings, kept in the browser under its own key (as the creature
 * breeder's lineage is, store.ts). The rules are the engine's (plantBreed.ts); this only
 * holds what was picked.
 */
import { create } from 'zustand';
import type { LineageNode } from '../engine/lineage';
import { PLANT_PLAN_IDS, type PlantGenome, type PlantPlanId } from '../engine/plant';
import { plantTray, seedlingOf, traySeed } from '../engine/plantBreed';
import { checkPlant, decodePlant } from '../engine/plantShare';

/** The browser key the plant breeder is kept under. */
export const PLANTS_KEY = 'cambrian.plants.v1';

/** One plant of the family tree. */
export type PlantNode = LineageNode<PlantGenome>;

/** What the plant breeder holds. */
export interface PlantSession {
  nodes: Record<string, PlantNode>;
  currentId: string;
  /** the next member's id */
  counter: number;
  /** the tray's seed */
  streamSeed: number;
  /** the current plant's seedlings */
  tray: PlantGenome[];
}

/** The plant breeder's state and what it does. */
export interface PlantStore extends PlantSession {
  /** Start a new family from a plan's seedling (a random one when no seed is given). */
  startFrom: (plan: PlantPlanId, seed?: number) => void;
  /** A seedling becomes the next plant: it joins the tree under the current one. */
  pick: (child: PlantGenome) => void;
  /** Go back to a plant of the tree (to branch a new line from it). */
  select: (id: string) => void;
  /** A new tray from the same plant. */
  retray: () => void;
  /**
   * A new family from a plant code.
   *
   * @throws Error when the code does not read.
   */
  importCode: (code: string) => void;
}

// (UI only: which plant a fresh family starts from; every plant itself is grown from
// the seeded engine)
const seed32 = (): number => (Math.random() * 0xffffffff) >>> 0;

/**
 * The session with its tray filled for its current plant.
 *
 * @param nodes - The tree.
 * @param currentId - The current plant.
 * @param counter - The next id.
 * @param streamSeed - The tray's seed (absent: the plant's own for its generation).
 * @returns The session.
 */
function withTray(
  nodes: Record<string, PlantNode>,
  currentId: string,
  counter: number,
  streamSeed?: number,
): PlantSession {
  const cur = nodes[currentId];
  const ss = streamSeed ?? traySeed(cur.genome, cur.generation);
  return { nodes, currentId, counter, streamSeed: ss, tray: plantTray(cur.genome, ss) };
}

/**
 * A new family rooted at one plant.
 *
 * @param genome - The plant.
 * @returns The session.
 */
function rootedAt(genome: PlantGenome): PlantSession {
  return withTray({ '0': { id: '0', genome, parentId: null, generation: 0 } }, '0', 1);
}

/**
 * A kept session read back, every plant checked and brought inside its bounds (null:
 * nothing kept, or nothing that reads).
 *
 * @param raw - What the browser held.
 * @returns The session, or null.
 */
export function readPlants(raw: string | null): PlantSession | null {
  if (!raw) return null;
  try {
    const o = JSON.parse(raw) as {
      nodes?: Record<
        string,
        { id?: unknown; parentId?: unknown; generation?: unknown; genome?: unknown }
      >;
      currentId?: unknown;
      counter?: unknown;
      streamSeed?: unknown;
    };
    const nodes: Record<string, PlantNode> = {};
    for (const [id, n] of Object.entries(o.nodes ?? {})) {
      nodes[id] = {
        id,
        parentId: typeof n.parentId === 'string' ? n.parentId : null,
        generation:
          typeof n.generation === 'number' ? Math.max(0, Math.round(n.generation)) : 0,
        genome: checkPlant(n.genome),
      };
    }
    const cur =
      typeof o.currentId === 'string' && nodes[o.currentId] ? o.currentId : null;
    if (!cur) return null;
    const counter = Math.max(
      typeof o.counter === 'number' ? o.counter : 0,
      ...Object.keys(nodes)
        .map((k) => Number(k) + 1)
        .filter(Number.isFinite),
    );
    const ss = typeof o.streamSeed === 'number' ? o.streamSeed >>> 0 : undefined;
    return withTray(nodes, cur, counter, ss);
  } catch {
    return null;
  }
}

/**
 * What the browser keeps of a session: the tree, the current plant and the tray's seed
 * (the tray is grown again from it).
 *
 * @param s - The session.
 * @returns The JSON.
 */
export function writePlants(s: PlantSession): string {
  return JSON.stringify({
    nodes: s.nodes,
    currentId: s.currentId,
    counter: s.counter,
    streamSeed: s.streamSeed,
  });
}

/**
 * Keep the session in the browser (a full store keeps the last one that fit).
 *
 * @param s - The session.
 */
function keep(s: PlantSession): void {
  try {
    if (typeof localStorage !== 'undefined')
      localStorage.setItem(PLANTS_KEY, writePlants(s));
  } catch {
    /* not kept: it lasts until the page closes */
  }
}

/**
 * The session the page opens with: the one kept in the browser, or a fresh broadleaf.
 *
 * @returns The session.
 */
function initial(): PlantSession {
  let kept: string | null = null;
  try {
    kept = typeof localStorage !== 'undefined' ? localStorage.getItem(PLANTS_KEY) : null;
  } catch {
    /* none */
  }
  return readPlants(kept) ?? rootedAt(seedlingOf(PLANT_PLAN_IDS[0], seed32()));
}

/** The plant breeder's store. */
export const usePlants = create<PlantStore>()((set, get) => {
  const commit = (s: PlantSession): void => {
    set(s);
    keep(s);
  };
  return {
    ...initial(),
    startFrom: (plan, seed) => commit(rootedAt(seedlingOf(plan, seed ?? seed32()))),
    pick: (child) => {
      const s = get();
      const id = String(s.counter);
      const node: PlantNode = {
        id,
        genome: child,
        parentId: s.currentId,
        generation: s.nodes[s.currentId].generation + 1,
      };
      commit(withTray({ ...s.nodes, [id]: node }, id, s.counter + 1));
    },
    select: (id) => {
      const s = get();
      if (s.nodes[id]) commit(withTray(s.nodes, id, s.counter));
    },
    retray: () => {
      const s = get();
      commit(withTray(s.nodes, s.currentId, s.counter, seed32()));
    },
    importCode: (code) => commit(rootedAt(decodePlant(code))),
  };
});
