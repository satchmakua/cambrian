import { describe, it, expect } from 'vitest';
import { SET_LOOKS, groundTexels, setOf, stonesOf, swims } from '../../src/viewer/stageLook';
import { qualityOf, PRESETS } from '../../src/ui/settings';

describe("the breeder's set", () => {
  it('a body is shown in its own habitat: water for a swimmer, air for a flier, ground for the rest', () => {
    expect(setOf({ habitat: 'water', locomotion: 'drift', flies: false })).toBe('water');
    expect(setOf({ habitat: 'amphibious', locomotion: 'swim', flies: false })).toBe('water');
    expect(setOf({ habitat: 'land', locomotion: 'walk', flies: true })).toBe('air');
    expect(setOf({ habitat: 'land', locomotion: 'walk', flies: false })).toBe('ground');
    expect(setOf({ habitat: 'amphibious', locomotion: 'walk', flies: false })).toBe('ground');
    // (a swimmer that could also fly is shown in the water, where it lives)
    expect(setOf({ habitat: 'water', locomotion: 'swim', flies: true })).toBe('water');
    expect(swims({ habitat: 'land', locomotion: 'walk' })).toBe(false);
  });

  it('every set has its look, with the haze beginning before it is whole and a pool of light that fades', () => {
    for (const look of Object.values(SET_LOOKS)) {
      expect(look.haze.near).toBeLessThan(look.haze.far);
      expect(look.ground.inner).toBeLessThan(look.ground.outer);
      expect(look.ground.dim).toBeGreaterThan(0);
      expect(look.ground.dim).toBeLessThan(1);
      // the key shines from the camera's side and the rim from behind
      expect(look.key.dir[2]).toBeGreaterThan(0);
      expect(look.rim.dir[2]).toBeLessThan(0);
      expect(look.camera.distance).toBeGreaterThan(1);
    }
  });

  it("the ground's tile is the same for the same seed, and wraps: its edges meet", () => {
    const a = groundTexels(64, 7);
    const b = groundTexels(64, 7);
    expect(a.albedo).toEqual(b.albedo);
    expect(a.normal).toEqual(b.normal);
    expect(groundTexels(64, 8).albedo).not.toEqual(a.albedo);
    const n = a.size;
    const at = (x: number, y: number): number => {
      const i = (y * n + x) * 4;
      return (a.albedo[i] + a.albedo[i + 1] + a.albedo[i + 2]) / 3;
    };
    // across the seam, neighbours differ no more than neighbours inside the tile do
    let inside = 0;
    let seam = 0;
    for (let y = 0; y < n; y++) {
      inside += Math.abs(at(n / 2, y) - at(n / 2 - 1, y));
      seam += Math.abs(at(0, y) - at(n - 1, y));
    }
    expect(seam).toBeLessThan(inside * 2.5 + n);
    // every normal points up out of the ground
    for (let i = 0; i < n * n; i++) expect(a.normal[i * 4 + 2]).toBeGreaterThan(128);
  });

  it('no stone stands in front of the camera, near the creature, or on another stone', () => {
    const clear = 2.4;
    const stones = stonesOf(11, clear);
    expect(stones.length).toBeGreaterThanOrEqual(10);
    for (const s of stones) {
      expect(Math.hypot(s.x, s.z)).toBeGreaterThanOrEqual(clear);
      // within ±125° of straight behind (−Z): none in the quarter in front of the camera
      const off = Math.abs(Math.atan2(s.x, -s.z));
      expect(off).toBeLessThanOrEqual(2.19);
    }
    for (let i = 0; i < stones.length; i++)
      for (let j = i + 1; j < stones.length; j++) {
        const a = stones[i];
        const b = stones[j];
        expect(Math.hypot(a.x - b.x, a.z - b.z)).toBeGreaterThanOrEqual(a.r + b.r);
      }
    expect(stonesOf(11, clear)).toEqual(stones);
  });

  it('the post-processing follows the graphics level: none at Low, bloom and grade at Medium, all at High', () => {
    expect(qualityOf(PRESETS.low).stagePost).toBe('off');
    expect(qualityOf(PRESETS.medium).stagePost).toBe('glow');
    expect(qualityOf(PRESETS.high).stagePost).toBe('full');
  });
});
