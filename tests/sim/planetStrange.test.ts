import { describe, it, expect } from 'vitest';
import { cellCentre } from '../../src/sim/cubeGrid';
import {
  biomeOn,
  fireOn,
  foodOn,
  groveOn,
  heightOn,
  levelOn,
  makePlanetGround,
  planetStands,
  STRANGE_FROM,
  strangeOf,
} from '../../src/sim/planetGround';
import { arc } from '../../src/sim/sphere';

/**
 * a planet's strange grounds (src/sim/planetGround.ts `strangeOf`): its volcanic fields
 * and alien groves
 */
const specs = [7, 8, 9].map((seed) => ({ seed, radius: 200, relief: 30, land: 0.6 }));

describe('a planet’s volcanic fields and alien groves', () => {
  for (const spec of specs) {
    const g = makePlanetGround(spec);
    const N = g.bake.grid.N;

    it(`are a few patches of its land, the same every time (seed ${spec.seed})`, () => {
      const st = strangeOf(g);
      expect(st.fires.length).toBeGreaterThanOrEqual(3);
      expect(st.fires.length).toBeLessThanOrEqual(6);
      expect(st.groves.length).toBeGreaterThanOrEqual(1);
      expect(st.groves.length).toBeLessThanOrEqual(3);
      // (made again from the same bake: the same patches)
      const again = strangeOf(makePlanetGround({ ...spec }));
      expect(again.fires.map((f) => f.at)).toEqual(st.fires.map((f) => f.at));
      let land = 0,
        fire = 0,
        grove = 0;
      for (let k = 0; k < g.bake.grid.count; k += 2) {
        const p = cellCentre(N, k);
        const b = biomeOn(g, p);
        if (b === 'deep' || b === 'shallow') {
          // (never under water, whatever the field says)
          continue;
        }
        land++;
        if (b === 'volcanic') {
          fire++;
          expect(fireOn(g, p)).toBeGreaterThan(STRANGE_FROM);
          expect(heightOn(g, p)).toBeGreaterThanOrEqual(levelOn(g, p));
        }
        if (b === 'alien') {
          grove++;
          expect(groveOn(g, p)).toBeGreaterThan(STRANGE_FROM);
        }
      }
      // (each about a hundredth of the land: there to be found, not a planet's look)
      expect(fire / land).toBeGreaterThan(0.002);
      expect(fire / land).toBeLessThan(0.04);
      expect(grove / land).toBeGreaterThan(0.001);
      expect(grove / land).toBeLessThan(0.04);
    });

    it(`keep the rules of grounds the simulation had (seed ${spec.seed})`, () => {
      const st = strangeOf(g);
      // a volcanic field grows no grass, as bare rock; a grove's as a wood's
      for (const f of st.fires) {
        if (biomeOn(g, f.at) !== 'volcanic') continue;
        expect(foodOn(g, f.at).grass).toBe(0);
      }
      const { trees } = planetStands(g);
      // (the groves' trees stand there as a wood's would: some of them do)
      const inGrove = trees.filter((t) => {
        const p: [number, number, number] = [
          t.x / g.radius,
          t.y / g.radius,
          t.z / g.radius,
        ];
        return st.groves.some((v) => arc(p, v.at) < v.reach * 0.6);
      });
      const grove = st.groves.some((v) => biomeOn(g, v.at) === 'alien');
      if (grove) expect(inGrove.length).toBeGreaterThan(0);
    });
  }
});
