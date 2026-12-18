import { describe, it, expect } from 'vitest';
import { groundFloraOf } from '../../src/engine/flora';
import {
  biomeOn,
  fireOn,
  heightOn,
  levelOn,
  makePlanetGround,
  strangeOf,
} from '../../src/sim/planetGround';
import type { Biome } from '../../src/sim/terrain';
import type { Vec3 } from '../../src/sim/sphere';
import {
  COVER,
  COVER_TILE,
  coverTile,
  tileKey,
  tileOf,
  tilesFor,
  tilesRound,
} from '../../src/world/planet/coverPlan';

/** a planet's ground cover (src/world/planet/coverPlan.ts) */
const g = makePlanetGround({ seed: 7, radius: 200, relief: 30, land: 0.6 });
const under = groundFloraOf(7).under;
const n = tilesFor(g.radius);

describe("a planet's ground cover", () => {
  it('cuts the planet into tiles about six bu a side, each place in one', () => {
    expect(((Math.PI / 2) * g.radius) / n).toBeCloseTo(COVER_TILE, 0);
    const p: Vec3 = [0.6, 0.48, 0.64];
    const t = tileOf(p, n);
    expect(t.i).toBeGreaterThanOrEqual(0);
    expect(t.i).toBeLessThan(n);
    expect(tileKey(t, n)).toBe(tileKey(tileOf(p, n), n));
  });

  it('finds the tiles round a place, nearest first, the place in the first', () => {
    const p: Vec3 = [0, 0, 1];
    const round = tilesRound(p, g.radius, 30, n);
    expect(tileKey(round[0], n)).toBe(tileKey(tileOf(p, n), n));
    // a disc of 30 bu holds about its area in tiles, and no tile twice
    const keys = round.map((t) => tileKey(t, n));
    expect(new Set(keys).size).toBe(keys.length);
    const area = (Math.PI * 30 * 30) / (COVER_TILE * COVER_TILE);
    expect(round.length).toBeGreaterThan(area * 0.7);
    expect(round.length).toBeLessThan(area * 2.2);
  });

  it("lays the same cover on a tile each time, only on land, each ground's own", () => {
    // a run of tiles through a volcanic field and round it
    const fire = strangeOf(g).fires[0].at;
    const tiles = tilesRound(fire, g.radius, 60, n);
    const seen: Partial<Record<Biome, number>> = {};
    let smoke = 0;
    for (const t of tiles) {
      const c = coverTile(g, under, t, n);
      expect(coverTile(g, under, t, n)).toEqual(c);
      for (const k of [...c.plants, ...c.rocks, ...c.wisps]) {
        expect(heightOn(g, k.p)).toBeGreaterThanOrEqual(levelOn(g, k.p));
        const b = biomeOn(g, k.p);
        seen[b] = (seen[b] ?? 0) + 1;
      }
      for (const w of c.wisps) {
        if (w.kind === 1) {
          smoke++;
          expect(biomeOn(g, w.p)).toBe('volcanic');
          expect(fireOn(g, w.p)).toBeGreaterThanOrEqual(0.7);
        }
      }
      for (const pl of c.plants) {
        expect(pl.kind).toBeGreaterThanOrEqual(0);
        expect(pl.kind).toBeLessThan(under.length);
        const b = biomeOn(g, pl.p);
        expect(pl.size).toBeGreaterThanOrEqual(COVER[b].tall[0]);
        expect(pl.size).toBeLessThanOrEqual(COVER[b].tall[1]);
      }
    }
    expect(seen.volcanic ?? 0).toBeGreaterThan(0);
    expect(smoke).toBeGreaterThan(0);
  });

  it('lays less where the graphics ask for less', () => {
    const t = tileOf(strangeOf(g).groves[0].at, n);
    const count = (thick: number): number => {
      const c = coverTile(g, under, t, n, thick);
      return c.plants.length + c.rocks.length + c.wisps.length;
    };
    expect(count(0.5)).toBeLessThan(count(1));
    expect(count(0)).toBe(0);
  });

  it('lays nothing on the water, and the densest ground first', () => {
    for (const b of ['deep', 'shallow'] as const) {
      expect(COVER[b].plants + COVER[b].rocks + COVER[b].wisps).toBe(0);
    }
    const most = Math.max(
      ...Object.values(COVER).map((c) => c.plants + c.rocks + c.wisps),
    );
    expect(most).toBeLessThanOrEqual(0.33);
    expect(COVER.marsh.plants).toBeGreaterThan(COVER.desert.plants);
    expect(COVER.volcanic.rocks).toBeGreaterThan(COVER.meadow.rocks);
  });
});
