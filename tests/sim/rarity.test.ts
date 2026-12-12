import { describe, expect, it } from 'vitest';
import { genomeOfMorphotype, MORPHOTYPE_IDS } from '../../src/engine/random';
import { mutate, DEFAULT_RATES } from '../../src/engine/mutate';
import { coherence } from '../../src/engine/morphospace';
import { gradeOf, speciesTier, tierOf, tierOfBody, tierOfScore, TIER_FROM, TIERS } from '../../src/sim/rarity';
import { bodyOf } from '../../src/sim/world';

describe('the five grades', () => {
  it('are named once each and cut at rising scores', () => {
    expect(TIERS.map((t) => t.id)).toEqual(['common', 'scarce', 'rare', 'aberrant', 'incertae']);
    for (let i = 1; i < TIER_FROM.length; i++) expect(TIER_FROM[i]).toBeGreaterThan(TIER_FROM[i - 1]);
    expect(tierOfScore(0)).toBe(0);
    TIER_FROM.forEach((from, i) => {
      expect(tierOfScore(from)).toBe(i + 1);
      expect(tierOfScore(from - 1e-9)).toBe(i);
    });
    expect(tierOfScore(5)).toBe(4);
  });
});

describe('a grade', () => {
  it('is the same for the same body, however it was made', () => {
    const a = genomeOfMorphotype(4242, 'cephalopod');
    const b = genomeOfMorphotype(4242, 'cephalopod');
    expect(b).not.toBe(a);
    expect(gradeOf(b, 'cephalopod')).toEqual(gradeOf(a, 'cephalopod'));
    expect(gradeOf(b)).toEqual(gradeOf(a));
  });

  it('leaves the generator’s founders nearly all Common, and none past Rare', () => {
    const tiers: number[] = [];
    for (const kind of MORPHOTYPE_IDS) for (let s = 0; s < 3; s++) tiers.push(tierOf(genomeOfMorphotype(s * 7919 + 3, kind), kind));
    expect(tiers.filter((t) => t === 0).length / tiers.length).toBeGreaterThan(0.88);
    expect(Math.max(...tiers)).toBeLessThanOrEqual(2);
  });

  it('climbs as a line is mutated away from its founder', () => {
    const at = (gens: number): number => {
      let sum = 0;
      let n = 0;
      for (const kind of ['felid', 'fish', 'bird', 'crab', 'slime']) {
        for (let s = 0; s < 4; s++) {
          let g = genomeOfMorphotype(s * 31 + 1, kind);
          for (let k = 0; k < gens; k++) g = mutate(g, (s * 1000 + k * 17 + kind.length) >>> 0, 1, DEFAULT_RATES);
          sum += gradeOf(g, kind).score;
          n++;
        }
      }
      return sum / n;
    };
    const none = at(0), six = at(6), twelve = at(12);
    expect(six).toBeGreaterThan(none);
    expect(twelve).toBeGreaterThan(six);
    expect(twelve).toBeGreaterThanOrEqual(TIER_FROM[0]);
  });

  it('counts a body that has left every way of life its kind’s founders have', () => {
    // (a fish, graded as if it were a cat: a cat in the water for good has gone back to the sea)
    const fish = genomeOfMorphotype(17, 'fish');
    expect(bodyOf(fish).traits.habitat).toBe('water');
    expect(gradeOf(fish, 'fish').way).toBe(0);
    expect(gradeOf(fish, 'felid').way).toBe(0.8);
    // (a flying bird, graded as a rodent: a rodent on the wing)
    let bird = genomeOfMorphotype(1, 'bird');
    for (let s = 2; !bodyOf(bird).traits.flies && s < 40; s++) bird = genomeOfMorphotype(s, 'bird');
    expect(bodyOf(bird).traits.flies).toBe(true);
    expect(gradeOf(bird, 'bird').way).toBe(0);
    expect(gradeOf(bird, 'rodent').way).toBe(1);
    expect(gradeOf(bird, 'rodent').score).toBeGreaterThan(gradeOf(bird, 'bird').score);
  });

  it('grades a species by its founder, and a loose body as the kind it reads as', () => {
    const g = genomeOfMorphotype(99, 'urchin');
    expect(speciesTier({ founder: g, kind: 'urchin' })).toBe(tierOf(g, 'urchin'));
    expect(tierOfBody(g)).toBe(tierOf(g, coherence(bodyOf(g).phenotype).nearest));
  });
});
