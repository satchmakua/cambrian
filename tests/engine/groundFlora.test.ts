import { describe, it, expect } from 'vitest';
import {
  floraOf,
  groundFloraOf,
  groveHue,
  PLANT_ROLES,
  speciesOn,
} from '../../src/engine/flora';
import { clampPlant } from '../../src/engine/plant';

/** each ground's own plants (src/engine/flora.ts `groundFloraOf`, `speciesOn`) */
describe("the grounds' own plants", () => {
  it("keep the world's common flora, and add each ground's own after it", () => {
    for (const seed of [1, 2, 3, 7]) {
      const g = groundFloraOf(seed);
      const base = floraOf(seed);
      expect(groundFloraOf(seed)).toEqual(g);
      for (const role of PLANT_ROLES) {
        const common = g[role].filter((s) => s.grounds.length === 0);
        expect(common.map((s) => s.genome)).toEqual(base[role].map((s) => s.genome));
      }
      const own = PLANT_ROLES.flatMap((r) => g[r].filter((s) => s.grounds.length > 0));
      const grounds = new Set(own.flatMap((s) => s.grounds));
      for (const want of ['jungle', 'savanna', 'taiga', 'tundra', 'desert', 'marsh']) {
        expect(grounds.has(want)).toBe(true);
      }
      expect(grounds.has('volcanic')).toBe(true);
      expect(grounds.has('alien')).toBe(true);
      // every species' genes in bounds, and its id its own
      const ids = PLANT_ROLES.flatMap((r) => g[r].map((s) => s.id));
      expect(new Set(ids).size).toBe(ids.length);
      for (const s of own)
        expect(clampPlant(structuredClone(s.genome))).toEqual(s.genome);
    }
  });

  it("an alien grove's plants glow in their world's own colour", () => {
    for (const seed of [1, 2, 3, 4]) {
      const hue = groveHue(seed);
      const alien = PLANT_ROLES.flatMap((r) =>
        groundFloraOf(seed)[r].filter((s) => s.grounds.includes('alien')),
      );
      expect(alien.length).toBeGreaterThanOrEqual(4);
      for (const s of alien) {
        expect(s.genome.glow).toBeGreaterThan(0.4);
        const d = Math.abs(((s.genome.glowHue - hue + 1.5) % 1) - 0.5);
        expect(d).toBeLessThan(0.05);
      }
    }
    // (worlds differ)
    const hues = new Set([1, 2, 3, 4, 5, 6, 7, 8].map((s) => groveHue(s).toFixed(2)));
    expect(hues.size).toBeGreaterThan(2);
  });

  it("stands a ground's own species there, mostly, and nowhere else", () => {
    const g = groundFloraOf(5);
    const draw = (list: typeof g.tree, ground: string, warmth = 0): number[] => {
      const out: number[] = [];
      for (let i = 0; i < 400; i++)
        out.push(speciesOn(list, (i + 0.5) / 400, warmth, ground));
      return out;
    };
    for (const role of PLANT_ROLES) {
      const list = g[role];
      for (const ground of ['jungle', 'taiga', 'desert', 'alien', 'volcanic']) {
        const ownIdx = list.flatMap((s, i) => (s.grounds.includes(ground) ? [i] : []));
        if (ownIdx.length === 0) continue;
        const picks = draw(list, ground);
        const own = picks.filter((i) => ownIdx.includes(i)).length;
        expect(own / picks.length).toBeGreaterThan(ground === 'alien' ? 0.9 : 0.6);
      }
      // on an ordinary meadow, no ground's own species stands
      for (const i of draw(list, 'meadow')) {
        if (i >= 0) expect(list[i].grounds).toHaveLength(0);
      }
    }
    expect(speciesOn([], 0.5, 0, 'meadow')).toBe(-1);
  });
});
