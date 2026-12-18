/**
 * The player's sown plants in the world on screen (engine/sow.ts): the flora each plant
 * renderer draws with them sown in, where the plants of each species stand, and a
 * request to the camera to go and look at one.
 *
 * The renderers (ValleyPlants.tsx, planet/Trees.tsx, Bushes.tsx, Cover.tsx) say where
 * their plants stand, by species; the camera that draws the world (WorldScene.tsx's for a
 * valley, PlanetScene.tsx's for a planet) takes up a request to look at a place on its
 * next frame. Nothing here touches the simulation.
 */
import { useMemo } from 'react';
import { Vector3, type Camera } from 'three';
import type { PlantRole, PlantSpecies } from '../engine/flora';
import { sowInto, type SownPlant } from '../engine/sow';
import type { World } from '../sim/world';
import { useWorldUi } from './worldStore';

/**
 * The plants a world has sown, and a key that changes only when they do (a world
 * replaced by its own save, after a pass of time, keeps its key).
 *
 * @param world - The world (absent: none sown).
 * @returns The sown plants and their key.
 */
export function useSown(world: World | undefined): {
  sown: readonly SownPlant[] | undefined;
  key: string;
} {
  // (a plant sown, or a world put in place, draws again)
  useWorldUi((s) => s.sownAt);
  const sown = world?.sown;
  return { sown, key: JSON.stringify(sown ?? []) };
}

/**
 * A flora with the world's sown plants in it, made again only when the flora or the
 * sown plants change.
 *
 * @param make - Makes the world's own flora.
 * @param deps - What the flora is made from.
 * @param world - The world.
 * @returns The flora as it is drawn.
 */
export function useSownFlora<S extends PlantSpecies>(
  make: () => Record<PlantRole, S[]>,
  deps: readonly unknown[],
  world: World | undefined,
): Record<PlantRole, S[]> {
  const { sown, key } = useSown(world);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const flora = useMemo(make, deps);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(() => sowInto(flora, sown), [flora, key]);
}

/**
 * One plant on screen: which of its role's species it is, where it stands and how tall.
 */
export interface Shown {
  /** its species' place among its role's */
  look: number;
  /** where it stands, in the scene */
  at: readonly [number, number, number];
  /** how tall it stands */
  h: number;
}

/** each role's plants as their renderers last told them, by who told them */
const SHOWN = new Map<
  string,
  { role: PlantRole; list: () => Shown[]; sown: readonly boolean[] }
>();

/**
 * A renderer says where its plants of a role stand (asked only when needed), and which
 * of the role's species it draws as sown plants. Returns the way to take it back.
 *
 * @param who - The renderer.
 * @param role - The role.
 * @param list - Lists its plants.
 * @param sown - For each of the role's species, whether it is drawn as a sown plant.
 * @returns Takes the listing back.
 */
export function tellShown(
  who: string,
  role: PlantRole,
  list: () => Shown[],
  sown: readonly boolean[],
): () => void {
  SHOWN.set(who, { role, list, sown });
  return () => {
    if (SHOWN.get(who)?.list === list) SHOWN.delete(who);
  };
}

/**
 * The species of a role drawn as sown plants on screen now, by their places.
 *
 * @param role - The role.
 * @returns The places.
 */
export function drawnSown(role: PlantRole): number[] {
  const out = new Set<number>();
  for (const e of SHOWN.values()) {
    if (e.role === role) e.sown.forEach((s, i) => s && out.add(i));
  }
  return [...out].sort((a, b) => a - b);
}

/**
 * Every plant of a species on screen (a planet's ground cover only near the camera).
 *
 * @param role - The role.
 * @param slot - The species' place among its role's.
 * @returns The plants.
 */
export function shownOf(role: PlantRole, slot: number): Shown[] {
  const out: Shown[] = [];
  for (const e of SHOWN.values()) {
    if (e.role !== role) continue;
    for (const s of e.list()) if (s.look === slot) out.push(s);
  }
  return out;
}

/**
 * The plant of a species nearest a place (null: none is drawn).
 *
 * @param role - The role.
 * @param slot - The species' place.
 * @param near - The place.
 * @returns The plant.
 */
export function nearestShown(
  role: PlantRole,
  slot: number,
  near: readonly [number, number, number],
): Shown | null {
  let best: Shown | null = null;
  let d = Infinity;
  for (const s of shownOf(role, slot)) {
    const e =
      (s.at[0] - near[0]) ** 2 + (s.at[1] - near[1]) ** 2 + (s.at[2] - near[2]) ** 2;
    if (e < d) {
      d = e;
      best = s;
    }
  }
  return best;
}

/** A look the camera has been asked to take: at a sown species, from wherever it is. */
export interface SightAsked {
  role: PlantRole;
  slot: number;
  /** counted, so a camera can tell a new request */
  seq: number;
}

let ASKED: SightAsked | null = null;
let SEQ = 0;

/**
 * Ask the camera on screen to go and look at a sown species: the plant of it nearest
 * where the camera is looking (a planet's ground cover: a ground it grows on).
 *
 * @param role - The role.
 * @param slot - The species' place.
 */
export function askToSee(role: PlantRole, slot: number): void {
  ASKED = { role, slot, seq: ++SEQ };
}

/**
 * The camera takes up the look it was asked for (null: none asked since).
 *
 * @returns The request.
 */
export function takeSight(): SightAsked | null {
  const a = ASKED;
  ASKED = null;
  return a;
}

/** the camera drawing the world now (null: none) */
let EYE: Camera | null = null;
const P = new Vector3();

/**
 * The camera that draws the world says it is the one, for {@link inView}. Returns the
 * way to take it back.
 *
 * @param camera - The camera.
 * @returns Takes it back.
 */
export function tellEye(camera: Camera): () => void {
  EYE = camera;
  return () => {
    if (EYE === camera) EYE = null;
  };
}

/**
 * How many of a species' plants stand inside the camera's view now (in front of it and
 * within the frame: not whether something stands between).
 *
 * @param role - The role.
 * @param slot - The species' place.
 * @returns The plants in view, all its plants drawn, and the nearest in view's place on
 *   the screen (0…1 across and down; null: none in view).
 */
export function inView(
  role: PlantRole,
  slot: number,
): { inView: number; drawn: number; nearest: [number, number] | null } {
  const all = shownOf(role, slot);
  if (!EYE) return { inView: 0, drawn: all.length, nearest: null };
  EYE.updateMatrixWorld();
  let n = 0;
  let nearest: [number, number] | null = null;
  let d = Infinity;
  for (const s of all) {
    P.set(s.at[0], s.at[1], s.at[2]).project(EYE);
    if (Math.abs(P.x) > 1 || Math.abs(P.y) > 1 || P.z < -1 || P.z > 1) continue;
    n++;
    if (P.z < d) {
      d = P.z;
      nearest = [+((P.x + 1) / 2).toFixed(3), +((1 - P.y) / 2).toFixed(3)];
    }
  }
  return { inView: n, drawn: all.length, nearest };
}

// (for headless checks of the built game: which sown species are drawn, and whether the
// camera sees them; it reads only)
if (typeof window !== 'undefined') {
  (window as unknown as { __sown?: unknown }).__sown = { drawnSown, inView };
}
