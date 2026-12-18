import { describe, it, expect } from 'vitest';
import {
  detailWeights,
  GROUND_DETAIL,
  NOISE_SIDE,
  NOISE_STEP,
  noiseTexels,
} from '../../src/world/planet/groundLook';

/** each ground's look close to (src/world/planet/groundLook.ts) */
describe("the ground's detail", () => {
  it("weighs each ground's look by the year's warmth and rain", () => {
    const top = (T: number, P: number): string => {
      const w = detailWeights(T, P);
      return Object.entries(w).sort((a, b) => b[1] - a[1])[0][0];
    };
    expect(top(28, 100)).toBe('desert');
    expect(top(12, 120)).toBe('desert');
    expect(top(26, 2400)).toBe('jungle');
    expect(top(25, 700)).toBe('savanna');
    expect(top(12, 1200)).toBe('wood');
    expect(top(1, 600)).toBe('taiga');
    expect(top(1, 100)).toBe('tundra');
    expect(top(-20, 300)).toBe('ice');
    for (const T of [-30, -5, 0, 5, 12, 18, 30])
      for (const P of [0, 250, 500, 1200, 3000]) {
        const w = detailWeights(T, P);
        for (const v of Object.values(w)) {
          expect(v).toBeGreaterThanOrEqual(0);
          expect(v).toBeLessThanOrEqual(1);
        }
      }
  });

  it('gives the shader every ground, and the strange grounds their glow', () => {
    for (const word of [
      'desert',
      'jungle',
      'savanna',
      'taiga',
      'tundra',
      'marsh',
      'snow',
    ])
      expect(GROUND_DETAIL).toContain(`if (${word} > 0.01)`);
    expect(GROUND_DETAIL).toContain('if (vol > 0.01)');
    expect(GROUND_DETAIL).toContain('if (alien > 0.01)');
    expect(GROUND_DETAIL).toContain('glow +=');
  });

  it('reads its noise from a texture whose green is the next layer of its red', () => {
    const t = noiseTexels();
    const n = NOISE_SIDE;
    const [dx, dy] = NOISE_STEP;
    expect(t.length).toBe(n * n * 4);
    for (const [x, y] of [[0, 0], [250, 3], [100, 240], [255, 255]]) {
      const up = (((y + dy) % n) * n + ((x + dx) % n)) * 4;
      expect(t[(y * n + x) * 4 + 1]).toBe(t[up]);
    }
    // (spread over the whole range, and the same each time)
    const reds = Array.from({ length: n * n }, (_, i) => t[i * 4]);
    const mean = reds.reduce((a, b) => a + b, 0) / reds.length;
    expect(mean).toBeGreaterThan(120);
    expect(mean).toBeLessThan(135);
    expect(noiseTexels()).toEqual(t);
    expect(GROUND_DETAIL).toContain('uniform sampler2D uNoise;');
  });
});
