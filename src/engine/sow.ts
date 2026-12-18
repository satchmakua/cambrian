/**
 * Sowing: a plant the player bred takes the place of one of a world's plant species.
 *
 * A world's flora (flora.ts) is drawn from its seed; the simulation decides where its
 * trees, conifers and fruit bushes stand and uses them as it always has. A sown plant
 * changes only what one species looks like: it stands wherever that species stood, as
 * common as it was, in the warmth and on the grounds it grew in, so the world's stands,
 * perches and food are untouched. What a world keeps of it is the role, the species'
 * place in its role and the plant's code (plantShare.ts): codes, so a cast built by hand
 * or a collection can name plants the same way.
 */
import { BUSH_FRUIT, PLANT_ROLES, type PlantRole, type PlantSpecies } from './flora';
import { decodePlant, isPlantCode } from './plantShare';
import { clampPlant, type PlantGenome } from './plant';

/** A plant sown in a world: in the place of the `slot`th species of its role. */
export interface SownPlant {
  role: PlantRole;
  /** the species' place among its role's in the world's flora (0: the commonest) */
  slot: number;
  /** the plant's code (`CAMP1:`) */
  plant: string;
}

/**
 * the most species of one role any flora has, and so the furthest slot that can be
 * sown
 */
export const SLOT_MAX = 15;

/**
 * A world's sown plants with one more: it replaces whatever was sown in the same place
 * before, and the list keeps the order they were sown in.
 *
 * @param list - The plants sown so far (absent: none).
 * @param entry - The plant sown now.
 * @returns The new list (the old one is not changed).
 */
export function sow(
  list: readonly SownPlant[] | undefined,
  entry: SownPlant,
): SownPlant[] {
  return [
    ...(list ?? []).filter((s) => s.role !== entry.role || s.slot !== entry.slot),
    { role: entry.role, slot: entry.slot, plant: entry.plant },
  ];
}

/**
 * A world's sown plants without the one in a place (the world's own species grows there
 * again).
 *
 * @param list - The plants sown so far.
 * @param role - The role.
 * @param slot - The place.
 * @returns The new list.
 */
export function unsow(
  list: readonly SownPlant[] | undefined,
  role: PlantRole,
  slot: number,
): SownPlant[] {
  return (list ?? []).filter((s) => s.role !== role || s.slot !== slot);
}

/**
 * A plant's genes made fit for a role: a fruit bush must have somewhere to hang the fruit
 * the simulation grows on it, as every world's own bushes do. Other roles take it as it
 * is.
 *
 * @param g - The plant.
 * @param role - The role it stands in.
 * @returns The genome (a copy, inside its bounds).
 */
export function asRole(g: PlantGenome, role: PlantRole): PlantGenome {
  const out = clampPlant(g);
  if (role === 'bush') {
    out.fruit.count = Math.max(out.fruit.count, BUSH_FRUIT);
    if (out.fruit.size < 0.04) out.fruit.size = 0.06;
  }
  return out;
}

/**
 * A flora with the player's plants sown in it: each sown plant's genome in place of its
 * species', and the species marked `sown`. Everything that decides where a species
 * stands (its plan's name, how common it is, its warmth, its grounds) is the world's
 * own. A sown plant whose place the flora has not, or whose code does not read, is left
 * out. Pure: the flora given is not changed.
 *
 * @param flora - The world's flora (`floraOf` or `groundFloraOf`).
 * @param sown - The plants sown in it (absent or empty: the flora as it is).
 * @returns The flora as it is drawn.
 */
export function sowInto<S extends PlantSpecies>(
  flora: Readonly<Record<PlantRole, S[]>>,
  sown: readonly SownPlant[] | undefined,
): Record<PlantRole, S[]> {
  const out = {} as Record<PlantRole, S[]>;
  for (const role of PLANT_ROLES) out[role] = [...flora[role]];
  for (const s of sown ?? []) {
    const list = out[s.role];
    const was = list?.[s.slot];
    if (!was) continue;
    let genome: PlantGenome;
    try {
      genome = decodePlant(s.plant);
    } catch {
      continue;
    }
    list[s.slot] = { ...was, genome: asRole(genome, s.role), sown: true };
  }
  return out;
}

/**
 * A world's sown plants from a save or a link: every entry that is one kept, in order,
 * the rest (a wrong role, a place out of range, a code that does not read) left out, and
 * a later entry in the same place winning.
 *
 * @param o - The parsed data (absent: none sown).
 * @returns The plants, or undefined where there are none.
 */
export function checkSown(o: unknown): SownPlant[] | undefined {
  if (!Array.isArray(o)) return undefined;
  let out: SownPlant[] = [];
  for (const e of o as unknown[]) {
    if (!e || typeof e !== 'object') continue;
    const { role, slot, plant } = e as Record<string, unknown>;
    if (!PLANT_ROLES.includes(role as PlantRole)) continue;
    if (typeof slot !== 'number' || !Number.isInteger(slot)) continue;
    if (slot < 0 || slot > SLOT_MAX) continue;
    if (typeof plant !== 'string' || !isPlantCode(plant)) continue;
    out = sow(out, { role: role as PlantRole, slot, plant });
  }
  return out.length > 0 ? out : undefined;
}

/**
 * Where a plant sown in a role is best put by default: the first of the role's species
 * the player has not sown already, the commonest first (`order`: the places to try, best
 * first; absent: the flora's own order). Where every one is theirs, the first.
 *
 * @param count - How many species the role has.
 * @param role - The role.
 * @param sown - The plants sown so far.
 * @param order - The places to try, best first.
 * @returns The place (-1: the role has none).
 */
export function defaultSlot(
  count: number,
  role: PlantRole,
  sown: readonly SownPlant[] | undefined,
  order?: readonly number[],
): number {
  const tries = (order ?? Array.from({ length: count }, (_, i) => i)).filter(
    (i) => i >= 0 && i < count,
  );
  if (tries.length === 0) return -1;
  const taken = new Set((sown ?? []).filter((s) => s.role === role).map((s) => s.slot));
  return tries.find((i) => !taken.has(i)) ?? tries[0];
}
