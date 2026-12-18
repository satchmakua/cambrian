/**
 * What lies on a planet's ground near the camera, by what the ground is: the marsh's
 * reeds and mist, the savanna's tall grass, the tundra's scrub and stones, the desert's
 * cactus and rock, a jungle's ferns, a volcanic field's boulders and smoke, an alien
 * grove's glowing growths. None of it is the simulation's (it neither feeds nor hides
 * anything): it is the ground's look, made only where the camera is.
 *
 * The planet is cut into tiles on its cube faces, about `COVER_TILE` bu a side; a tile's
 * cover is drawn from the planet's seed and the tile alone, so it is the same each time
 * the camera comes back. Pure: tested in Node.
 */
import { unitHash } from '../../engine/rng';
import { speciesOn, type GroundSpecies } from '../../engine/flora';
import {
  biomeOn,
  fireOn,
  heightOn,
  levelOn,
  tempOn,
  type PlanetGround,
} from '../../sim/planetGround';
import { cubeToSphere, sphereToCube, type Vec3 } from '../../sim/sphere';
import type { Biome } from '../../sim/terrain';
import { plantWarmth } from './planetPlants';

/** about how wide a tile is (bu) */
export const COVER_TILE = 6;

/** What one ground lays on itself: how thick each kind of thing lies, and how big. */
export interface GroundCover {
  /** plants a bu², and how tall (bu) */
  plants: number;
  tall: readonly [number, number];
  /** rocks a bu², and how big across (bu) */
  rocks: number;
  rockSize: readonly [number, number];
  /** the rocks' colour (sRGB, 0…1) */
  rockColour: readonly [number, number, number];
  /** mist or smoke a bu² */
  wisps: number;
}

const NONE: GroundCover = {
  plants: 0,
  tall: [0, 0],
  rocks: 0,
  rockSize: [0, 0],
  rockColour: [0.5, 0.5, 0.5],
  wisps: 0,
};
const GREY: readonly [number, number, number] = [0.46, 0.45, 0.42];

/** Each ground's cover. */
export const COVER: Readonly<Record<Biome, GroundCover>> = {
  deep: NONE,
  shallow: NONE,
  sand: {
    ...NONE,
    plants: 0.004,
    tall: [0.3, 0.6],
    rocks: 0.008,
    rockSize: [0.2, 0.6],
    rockColour: [0.62, 0.56, 0.45],
  },
  meadow: {
    ...NONE,
    plants: 0.03,
    tall: [0.4, 0.8],
    rocks: 0.002,
    rockSize: [0.3, 0.9],
    rockColour: GREY,
  },
  wood: {
    ...NONE,
    plants: 0.07,
    tall: [0.4, 1],
    rocks: 0.003,
    rockSize: [0.3, 1],
    rockColour: [0.4, 0.42, 0.36],
  },
  rock: {
    ...NONE,
    plants: 0.004,
    tall: [0.3, 0.6],
    rocks: 0.035,
    rockSize: [0.4, 2.2],
    rockColour: GREY,
  },
  marsh: { ...NONE, plants: 0.32, tall: [0.7, 1.5], wisps: 0.004 },
  desert: {
    ...NONE,
    plants: 0.012,
    tall: [0.6, 1.8],
    rocks: 0.03,
    rockSize: [0.3, 1.8],
    rockColour: [0.56, 0.4, 0.28],
  },
  savanna: {
    ...NONE,
    plants: 0.26,
    tall: [0.6, 1.2],
    rocks: 0.002,
    rockSize: [0.4, 1.2],
    rockColour: [0.5, 0.36, 0.26],
  },
  jungle: {
    ...NONE,
    plants: 0.2,
    tall: [0.9, 2.2],
    rocks: 0.002,
    rockSize: [0.4, 1.1],
    rockColour: [0.28, 0.3, 0.24],
  },
  taiga: {
    ...NONE,
    plants: 0.07,
    tall: [0.4, 0.9],
    rocks: 0.006,
    rockSize: [0.3, 1.2],
    rockColour: [0.42, 0.43, 0.42],
  },
  tundra: {
    ...NONE,
    plants: 0.13,
    tall: [0.2, 0.45],
    rocks: 0.02,
    rockSize: [0.2, 0.8],
    rockColour: [0.5, 0.49, 0.46],
  },
  ice: { ...NONE, rocks: 0.003, rockSize: [0.6, 2.4], rockColour: [0.78, 0.86, 0.95] },
  volcanic: {
    ...NONE,
    plants: 0.01,
    tall: [0.2, 0.5],
    rocks: 0.05,
    rockSize: [0.3, 2],
    rockColour: [0.1, 0.09, 0.085],
    wisps: 0.003,
  },
  alien: {
    ...NONE,
    plants: 0.18,
    tall: [0.5, 1.6],
    rocks: 0.002,
    rockSize: [0.3, 1],
    rockColour: [0.24, 0.2, 0.3],
  },
};

/** the most of anything one tile can hold, a bu² (the densest ground's plants) */
const MOST = 0.32;

/**
 * A tile on a cube face: the face, its column and row, and the tiles along a face's edge.
 */
export interface Tile {
  face: number;
  i: number;
  j: number;
}

/**
 * How many tiles lie along a cube face's edge, for a planet's radius.
 *
 * @param radius - The planet's radius (bu).
 * @returns The tiles a side.
 */
export function tilesFor(radius: number): number {
  return Math.max(8, Math.round(((Math.PI / 2) * radius) / COVER_TILE));
}

/**
 * The tile holding a place.
 *
 * @param p - The unit vector.
 * @param n - The tiles a side (`tilesFor`).
 * @returns The tile.
 */
export function tileOf(p: Vec3, n: number): Tile {
  const { face, s, t } = sphereToCube(p);
  const i = Math.min(n - 1, Math.max(0, Math.floor(((s + 1) / 2) * n)));
  const j = Math.min(n - 1, Math.max(0, Math.floor(((t + 1) / 2) * n)));
  return { face, i, j };
}

/**
 * A tile's key, for keeping tiles in a map.
 *
 * @param t - The tile.
 * @param n - The tiles a side.
 * @returns The key.
 */
export function tileKey(t: Tile, n: number): number {
  return (t.face * n + t.j) * n + t.i;
}

/** One thing a tile holds: where (a unit vector), its ground's height, size and turn. */
export interface CoverThing {
  p: Vec3;
  /** the ground's height there (bu) */
  h: number;
  /** its height (plants), its width (rocks) or its reach (wisps), in bu */
  size: number;
  /** its turn about its up (radians) */
  turn: number;
  /**
   * a plant's species (its index in the role's list); a rock's shape; a wisp's kind (0
   * mist, 1 smoke)
   */
  kind: number;
  /** a rock's colour; a wisp's phase in [0], the rest unused */
  colour: [number, number, number];
}

/** What a tile holds. */
export interface TileCover {
  plants: CoverThing[];
  rocks: CoverThing[];
  wisps: CoverThing[];
}

/** how many shapes of rock there are */
export const ROCK_SHAPES = 3;
const SALT = 0xc0fe;

/**
 * A tile's cover: tried at the densest ground's rate at places drawn in it, each kept
 * with its own ground's chance, the plants of the species that ground asks for.
 *
 * @param g - The planet's ground.
 * @param under - The ground cover's species (`groundFloraOf(seed).under`).
 * @param t - The tile.
 * @param n - The tiles a side.
 * @param thick - How thick the cover is laid, 0…1 (the graphics' share).
 * @returns The tile's cover.
 */
export function coverTile(
  g: PlanetGround,
  under: readonly GroundSpecies[],
  t: Tile,
  n: number,
  thick = 1,
): TileCover {
  const out: TileCover = { plants: [], rocks: [], wisps: [] };
  const side = ((Math.PI / 2) * g.radius) / n;
  const tries = Math.round(MOST * side * side);
  const u = (k: number, e: number) => unitHash(g.seed, SALT, t.face, t.i, t.j, k * 8 + e);
  for (let k = 0; k < tries; k++) {
    const s = -1 + (2 * (t.i + u(k, 0))) / n;
    const tt = -1 + (2 * (t.j + u(k, 1))) / n;
    const p = cubeToSphere(t.face, s, tt) as Vec3;
    const b = biomeOn(g, p);
    const c = COVER[b];
    const h = heightOn(g, p);
    if (h < levelOn(g, p)) continue;
    const pick = u(k, 2) * MOST;
    const size = u(k, 3);
    const turn = u(k, 4) * Math.PI * 2;
    if (pick < c.plants * thick) {
      const kind = speciesOn(under, u(k, 5), plantWarmth(tempOn(g, p)), b);
      if (kind >= 0) {
        const tall = c.tall[0] + (c.tall[1] - c.tall[0]) * size;
        out.plants.push({ p, h, size: tall, turn, kind, colour: [0, 0, 0] });
      }
    } else if (pick < (c.plants + c.rocks) * thick) {
      const wide = c.rockSize[0] + (c.rockSize[1] - c.rockSize[0]) * size * size;
      const shade = 0.85 + 0.3 * u(k, 6);
      const col: [number, number, number] = [
        c.rockColour[0] * shade,
        c.rockColour[1] * shade,
        c.rockColour[2] * shade,
      ];
      out.rocks.push({
        p,
        h,
        size: wide,
        turn,
        kind: Math.floor(u(k, 5) * ROCK_SHAPES),
        colour: col,
      });
    } else if (pick < (c.plants + c.rocks + c.wisps) * thick) {
      // (smoke only where the field runs hot: over the lava, not its ashy rim)
      const smoke = b === 'volcanic';
      if (smoke && fireOn(g, p) < 0.7) continue;
      out.wisps.push({
        p,
        h,
        size: smoke ? 2.5 + 3 * size : 4 + 5 * size,
        turn,
        kind: smoke ? 1 : 0,
        colour: [u(k, 6), 0, 0],
      });
    }
  }
  return out;
}

/**
 * The tiles round a place, out to `reach` bu: every tile any point of the disc lies in.
 *
 * @param p - The place (a unit vector).
 * @param radius - The planet's radius.
 * @param reach - How far round (bu).
 * @param n - The tiles a side.
 * @returns The tiles, nearest first.
 */
export function tilesRound(p: Vec3, radius: number, reach: number, n: number): Tile[] {
  // (a tangent frame at p, and the disc sampled at a third of a tile)
  const a: Vec3 = Math.abs(p[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
  const e1 = norm(cross(a, p));
  const e2 = cross(p, e1);
  const step = COVER_TILE / 3;
  const seen = new Map<number, { t: Tile; d: number }>();
  for (let y = -reach; y <= reach; y += step) {
    for (let x = -reach; x <= reach; x += step) {
      const d = Math.hypot(x, y);
      if (d > reach) continue;
      const q = norm([
        p[0] + (e1[0] * x + e2[0] * y) / radius,
        p[1] + (e1[1] * x + e2[1] * y) / radius,
        p[2] + (e1[2] * x + e2[2] * y) / radius,
      ]);
      const t = tileOf(q, n);
      const k = tileKey(t, n);
      const was = seen.get(k);
      if (!was || d < was.d) seen.set(k, { t, d });
    }
  }
  return [...seen.values()].sort((u, v) => u.d - v.d).map((v) => v.t);
}

function cross(a: Vec3, b: Vec3): Vec3 {
  return [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
}

function norm(a: Vec3): Vec3 {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
}
