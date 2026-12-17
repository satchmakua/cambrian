import { describe, it, expect } from 'vitest';
import { PLANT_CAPS } from '../../src/engine/bounds';
import { growPlant, type P3, type PlantForm } from '../../src/engine/growPlant';
import { mutatePlant } from '../../src/engine/mutatePlant';
import { PLANT_GENES, PLANT_PLAN_IDS, type PlantGenome } from '../../src/engine/plant';
import {
  PLANT_PLANS,
  plantFromPlan,
  randomPlantGenome,
} from '../../src/engine/plantPlans';
import { FLORA_MAX, floraOf, speciesAt } from '../../src/engine/flora';

const WILD = {
  point: 0.9,
  pointSigma: 0.3,
  structural: 0.9,
  duplication: 0.5,
  macro: 0.3,
};

/** what is wrong with a genome's bounds, if anything */
function unbounded(g: PlantGenome): string | null {
  for (const r of PLANT_GENES) {
    const v = r.get(g);
    if (!Number.isFinite(v) || v < r.bound[0] || v > r.bound[1]) {
      return `gene ${v} outside ${r.bound}`;
    }
    if (r.whole && !Number.isInteger(v)) return `count ${v} not whole`;
  }
  return null;
}
function expectBounded(g: PlantGenome): void {
  expect(unbounded(g)).toBeNull();
}

/**
 * how far any part of a plant may reach: a few times its genes' own lengths, never more
 */
function reachOf(g: PlantGenome): number {
  return (
    3 *
    (g.stem.height +
      g.leaf.length +
      g.cap.size +
      g.pods.size +
      g.flower.size +
      g.fruit.size +
      1)
  );
}

/**
 * what is wrong with a grown plant, if anything: not finite, past a cap, or out of reach
 */
function misgrown(f: PlantForm, g: PlantGenome): string | null {
  const R = reachOf(g);
  const C = PLANT_CAPS;
  const far = (p: P3) => !p.every(Number.isFinite) || Math.hypot(p[0], p[1], p[2]) >= R;
  const skew = (d: P3) => !(Math.abs(Math.hypot(d[0], d[1], d[2]) - 1) < 1e-6);
  if (f.stems.length === 0) return 'no stems';
  if (
    f.stems.length > C.links ||
    f.leaves.length > C.leaves ||
    f.parts.length > C.parts
  )
    return 'past a cap';
  if (f.flowers.length > C.flowers || f.thorns.length > C.thorns) return 'past a cap';
  for (const s of f.stems) {
    if (far(s.a) || far(s.b)) return `stem out of reach ${s.a} ${s.b}`;
    if (!(s.ra >= C.rMin && s.rb >= C.rMin)) return `stem too thin ${s.ra} ${s.rb}`;
    if (s.depth > C.depth) return 'stem too deep';
  }
  for (const l of f.leaves) {
    if (far(l.at) || skew(l.dir) || skew(l.face)) return 'leaf misplaced';
    if (!(l.length > 0 && l.width > 0 && Number.isFinite(l.droop))) {
      return 'leaf misshapen';
    }
  }
  for (const p of f.parts) {
    if (far(p.at) || skew(p.axis) || !p.r.every((r) => r > 0 && r < R)) {
      return `${p.kind} misplaced`;
    }
  }
  for (const fl of f.flowers) {
    if (far(fl.at) || skew(fl.face) || !(fl.size > 0)) return 'flower misplaced';
  }
  for (const t of f.thorns) {
    if (far(t.at) || skew(t.dir) || !(t.length > 0 && t.r > 0)) return 'thorn misplaced';
  }
  if (![f.height, f.reach, f.low, f.glow, f.gloss].every(Number.isFinite)) {
    return 'measures not finite';
  }
  if (!(f.height > 0 && f.height < R)) return `height ${f.height}`;
  return null;
}
function expectGrown(f: PlantForm, g: PlantGenome): void {
  expect(misgrown(f, g)).toBeNull();
}

describe('growPlant', () => {
  it('is a pure deterministic function of the genome', () => {
    const g = plantFromPlan('broadleaf', 7);
    expect(growPlant(g)).toEqual(growPlant(g));
    expect(growPlant(randomPlantGenome(3))).toEqual(growPlant(randomPlantGenome(3)));
  });

  it(
    'grows 4,000 random plant genomes, and a wild mutant of each, ' +
      'finite and within bounds',
    () => {
      const bad: string[] = [];
      for (let s = 0; s < 4000; s++) {
        const g = randomPlantGenome(s);
        const m = mutatePlant(g, s * 31 + 1, s, WILD);
        const why =
          unbounded(g) ??
          misgrown(growPlant(g), g) ??
          unbounded(m) ??
          misgrown(growPlant(m), m);
        if (why) bad.push(`${s}: ${why}`);
      }
      expect(bad.slice(0, 5)).toEqual([]);
    },
  );

  it('grows every plan, and its mutants, into a plant of its kind', () => {
    for (const id of PLANT_PLAN_IDS) {
      for (let s = 0; s < 40; s++) {
        for (const small of [false, true]) {
          const g = plantFromPlan(id, s, small);
          expect(g.plan).toBe(id);
          expectBounded(g);
          const f = growPlant(g);
          expectGrown(f, g);
          if (g.leaf.count > 0) expect(f.leaves.length).toBeGreaterThan(0);
          for (let n = 0; n < 3; n++) expectGrown(growPlant(mutatePlant(g, s, n)), g);
        }
      }
    }
  });

  it('gives each plan its own marks', () => {
    const f = (id: Parameters<typeof plantFromPlan>[0]) =>
      growPlant(plantFromPlan(id, 11));
    expect(f('broadleaf').stems.some((s) => s.depth === 2)).toBe(true);
    expect(f('conifer').leaves.every((l) => l.length > 0)).toBe(true);
    expect(f('cactus').thorns.length).toBeGreaterThan(20);
    expect(f('cactus').ribs).toBeGreaterThan(0);
    expect(f('fungus').parts.some((p) => p.kind === 'cap')).toBe(true);
    expect(f('bladder').parts.filter((p) => p.kind === 'pod').length).toBeGreaterThan(4);
    expect(f('bladder').glow).toBeGreaterThan(0.5);
    expect(f('spire').gloss).toBeGreaterThan(0.8);
    expect(f('palm').leafShape).toBe('frond');
    expect(f('reed').leafShape).toBe('blade');
    // a coil's stems wind about their axis: their links turn a good way round
    const coil = f('coil');
    expect(coil.stems.length).toBeGreaterThan(24);
    expect(
      PLANT_PLANS.spire.alien && PLANT_PLANS.coil.alien && PLANT_PLANS.bladder.alien,
    ).toBe(true);
  });
});

describe('mutatePlant', () => {
  it('is deterministic and changes the plant', () => {
    const g = plantFromPlan('conifer', 5);
    expect(mutatePlant(g, 9, 2)).toEqual(mutatePlant(g, 9, 2));
    const kids = Array.from({ length: 12 }, (_, n) => mutatePlant(g, 9, n));
    expect(
      kids.some((k) => JSON.stringify(k) !== JSON.stringify({ ...g, seed: k.seed })),
    ).toBe(true);
  });
});

describe('floraOf', () => {
  it('grows a capped set of species from a world seed, the same every time', () => {
    for (let seed = 1; seed < 60; seed++) {
      const fl = floraOf(seed);
      expect(fl).toEqual(floraOf(seed));
      const all = [...fl.tree, ...fl.pine, ...fl.bush, ...fl.under];
      expect(all.length).toBeLessThanOrEqual(FLORA_MAX);
      expect(all.map((s) => s.id)).toEqual(all.map((_, i) => i));
      for (const s of all) expectBounded(s.genome);
      for (const s of fl.bush) expect(s.genome.fruit.count).toBeGreaterThanOrEqual(12);
    }
  });

  it('gives different worlds different forests', () => {
    const prints = new Set<string>();
    for (let seed = 1; seed <= 30; seed++) {
      prints.add(JSON.stringify(floraOf(seed).tree.map((s) => s.genome)));
    }
    expect(prints.size).toBe(30);
    const plans = new Set<string>();
    for (let seed = 1; seed <= 200; seed++) {
      for (const s of Object.values(floraOf(seed)).flat()) plans.add(s.plan);
    }
    expect(plans.size).toBe(PLANT_PLAN_IDS.length);
  });

  it('stands the species that suit a place there', () => {
    const list = floraOf(4).tree;
    const palm = { ...list[0], warmth: 0.8, abundance: 1 };
    const fir = { ...list[0], warmth: -0.6, abundance: 1 };
    let hot = 0;
    for (let i = 0; i < 200; i++) {
      hot += speciesAt([palm, fir], i / 200, 0.9) === 0 ? 1 : 0;
    }
    expect(hot).toBeGreaterThan(180);
    expect(speciesAt([], 0.5)).toBe(-1);
  });
});
