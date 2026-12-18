import { describe, expect, it } from 'vitest';
import { latinOf } from '../../src/sim/called';
import { genomeOfMorphotype } from '../../src/engine/random';
import { decodeGenome } from '../../src/engine/share';
import { createWorld, release, type World } from '../../src/sim/world';
import { starterCast } from '../../src/sim/cast';
import { speciesTier } from '../../src/sim/rarity';
import { BESTIARY_MAX, CODE_BUDGET, checkBestiary, formKey, FORM_COUNT, formsFound, recordWorld, trimBestiary, type BestiaryEntry } from '../../src/ui/bestiary';
import { bestiaryOfFile, emptyProfile, serializeProfile } from '../../src/ui/profile';

/** a valley with the standard cast let go in it */
function valley(seed: number): World {
  const w = createWorld(seed);
  starterCast('standard').forEach(([kind, k], i) => release(w, genomeOfMorphotype((w.seed * 97 + i * 13) >>> 0, kind), k, undefined, kind));
  return w;
}

const at = { world: 'Test valley', now: 1_000_000 };

/** a made-up page */
const page = (i: number, over: Partial<BestiaryEntry> = {}): BestiaryEntry => ({
  key: `9:${i}:x`,
  name: `Species ${i}`,
  latin: null,
  called: null,
  kind: 'felid',
  tier: 0,
  realm: 'land',
  habitat: 'land',
  covering: 'fur',
  world: 'A valley',
  planet: false,
  day: 1,
  found: i,
  ancestor: null,
  bred: false,
  extinct: false,
  became: null,
  code: `CAM2:${'x'.repeat(995)}`,
  ...over,
});

describe('writing a world into the bestiary', () => {
  it('writes each species once, as it was founded', () => {
    const w = valley(21);
    const list = recordWorld([], w, at)!;
    expect(list).toHaveLength(w.species.length);
    for (const [i, sp] of w.species.entries()) {
      const e = list[i];
      expect(e.name).toBe(sp.name);
      expect(e.latin).toBe(sp.latin ?? null);
      expect(e.kind).toBe(sp.kind);
      expect(e.tier).toBe(speciesTier(sp));
      expect(e.world).toBe('Test valley');
      expect(e.day).toBe(1);
      expect(e.extinct).toBe(false);
      // (its founder kept as a code the breeder opens)
      expect(e.code!.startsWith('CAM2:')).toBe(true);
      expect(decodeGenome(e.code!).seed).toBe(sp.founder.seed);
    }
    expect(new Set(list.map((e) => e.key)).size).toBe(list.length);
    // (nothing has changed since: nothing to write)
    expect(recordWorld(list, w, at)).toBeNull();
  });

  it('writes how a species ended: died out, or its whole line became another', () => {
    const w = valley(22);
    const list = recordWorld([], w, at)!;
    const [a, b] = w.species;
    a.extinctAt = w.time;
    const after = recordWorld(list, w, at)!;
    expect(after.find((e) => e.name === a.name)!.extinct).toBe(true);
    b.extinctAt = w.time;
    b.evolvedInto = a.id;
    const later = recordWorld(after, w, at)!;
    const eb = later.find((e) => e.name === b.name)!;
    expect(eb.extinct).toBe(false);
    expect(eb.became).toBe(latinOf(w, a));
    expect(later).toHaveLength(list.length);
  });

  it('knows a world replayed from the same seed', () => {
    const list = recordWorld([], valley(23), at)!;
    expect(recordWorld(list, valley(23), { world: 'Again', now: 2_000_000 })).toBeNull();
    // (a different world's species are new)
    expect(recordWorld(list, valley(24), at)!.length).toBeGreaterThan(list.length);
  });
});

describe('the bestiary’s bounds', () => {
  it('lets go of pages past its size, keeping the first page of every form', () => {
    const list = Array.from({ length: BESTIARY_MAX + 40 }, (_, i) => page(i, { code: null }));
    // (the one ursid: among the oldest pages, but the first of its form)
    list[1] = page(1, { kind: 'ursid', code: null });
    const out = trimBestiary(list);
    expect(out).toHaveLength(BESTIARY_MAX);
    expect(out.some((e) => e.kind === 'ursid')).toBe(true);
    expect(out.some((e) => e.key === list[0].key)).toBe(true);
  });

  it('lets go of the commonest codes past its budget, and keeps the rare ones', () => {
    const n = Math.ceil(CODE_BUDGET / 1000) + 50;
    const list = Array.from({ length: n }, (_, i) => page(i, { tier: i % 10 === 0 ? 3 : 0 }));
    const out = trimBestiary(list);
    expect(out).toHaveLength(n);
    expect(out.reduce((s, e) => s + (e.code?.length ?? 0), 0)).toBeLessThanOrEqual(CODE_BUDGET);
    expect(out.filter((e) => e.tier === 3).every((e) => e.code)).toBe(true);
    expect(out.some((e) => e.code === null)).toBe(true);
  });

  it('counts each form once, with the best grade found in it', () => {
    expect(FORM_COUNT).toBe(33 * 3 * 8);
    const found = formsFound([page(1), page(2, { tier: 2 }), page(3, { realm: 'water' })]);
    expect(found.size).toBe(2);
    expect(found.get(formKey('felid', 'land', 'fur'))).toBe(2);
  });
});

describe('a bestiary read back', () => {
  it('keeps good pages and drops or mends bad ones', () => {
    expect(checkBestiary(null)).toEqual([]);
    expect(checkBestiary({ not: 'a list' })).toEqual([]);
    const good = page(1);
    const out = checkBestiary([good, { ...page(2), name: 7 }, good, { ...page(3), tier: 99, code: 'javascript:alert(1)', realm: 'space', day: -5 }, 'junk', null]);
    expect(out.map((e) => e.key)).toEqual([good.key, page(3).key]);
    expect(out[0]).toEqual(good);
    expect(out[1].tier).toBe(4);
    expect(out[1].code).toBeNull();
    expect(out[1].realm).toBe('land');
    expect(out[1].day).toBe(1);
  });

  it('travels in a profile file, and a file from before it has none', () => {
    const list = recordWorld([], valley(25), at)!;
    const text = serializeProfile(emptyProfile(), list);
    expect(bestiaryOfFile(text)).toEqual(list);
    expect(bestiaryOfFile(serializeProfile(emptyProfile()))).toEqual([]);
    expect(bestiaryOfFile('not json')).toEqual([]);
  });
});
