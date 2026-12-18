import { describe, it, expect } from 'vitest';
import { PLANT_GENES, PLANT_PLAN_IDS, clampPlant } from '../../src/engine/plant';
import { mutatePlant } from '../../src/engine/mutatePlant';
import { BUSH_FRUIT, floraOf, groundFloraOf } from '../../src/engine/flora';
import { toBase64Url } from '../../src/engine/share';
import { STAGE_SCENES, plantScene } from '../../src/viewer/stageLook';
import {
  PLANT_PREFIX,
  checkPlant,
  decodePlant,
  encodePlant,
  isPlantCode,
} from '../../src/engine/plantShare';
import {
  asRole,
  checkSown,
  defaultSlot,
  sow,
  sowInto,
  unsow,
  type SownPlant,
} from '../../src/engine/sow';
import {
  BREED_RATES,
  PLANT_TRAY,
  plantTray,
  roleOf,
  seedlingOf,
  traySeed,
} from '../../src/engine/plantBreed';

const raw = (o: unknown): string => PLANT_PREFIX + toBase64Url(JSON.stringify(o));

describe('plant codes (CAMP1:)', () => {
  it('round-trip every plan and its mutants exactly', () => {
    for (const plan of PLANT_PLAN_IDS) {
      let g = seedlingOf(plan, 11);
      for (let n = 0; n < 6; n++) {
        const code = encodePlant(g);
        expect(code.startsWith('CAMP1:')).toBe(true);
        expect(decodePlant(code)).toEqual(g);
        expect(encodePlant(decodePlant(code))).toBe(code);
        g = mutatePlant(g, 5, n, BREED_RATES);
      }
    }
  });

  it('write the same plant the same way, whatever order its keys came in', () => {
    const g = seedlingOf('spire', 3);
    const flip = (o: unknown): unknown =>
      o && typeof o === 'object'
        ? Object.fromEntries(
            Object.entries(o as Record<string, unknown>)
              .reverse()
              .map(([k, v]) => [k, flip(v)]),
          )
        : o;
    const shuffled = flip(g) as typeof g;
    expect(Object.keys(shuffled)[0]).not.toBe(Object.keys(g)[0]);
    expect(encodePlant(shuffled)).toBe(encodePlant(g));
  });

  it('bring numbers out of bounds back inside them', () => {
    const g = seedlingOf('coil', 2) as unknown as Record<string, Record<string, unknown>>;
    g.stem.count = 1e9;
    g.stem.height = -40;
    g.leaf.count = 3.7;
    const back = decodePlant(raw({ ...g, glow: 99 }));
    for (const r of PLANT_GENES) {
      const v = r.get(back);
      expect(v).toBeGreaterThanOrEqual(r.bound[0]);
      expect(v).toBeLessThanOrEqual(r.bound[1]);
      if (r.whole) expect(Number.isInteger(v)).toBe(true);
    }
    expect(back.stem.count).toBe(14);
    expect(back.leaf.count).toBe(4);
    expect(back).toEqual(clampPlant(back));
  });

  it('leave out what is not a gene, and refuse what is damaged', () => {
    const g = { ...seedlingOf('fern', 4), extra: 'ignored' };
    expect(decodePlant(raw(g))).not.toHaveProperty('extra');
    expect(() => decodePlant('CAM2:abc')).toThrow(/CAMP1/);
    expect(() => decodePlant('CAMP1:!!!')).toThrow(/damaged/);
    expect(() => decodePlant(raw([1, 2]))).toThrow(/no plant/);
    expect(() => decodePlant(raw({ ...g, version: 2 }))).toThrow(/version/);
    const noStem = { ...seedlingOf('fern', 4) } as Record<string, unknown>;
    delete noStem.stem;
    expect(() => decodePlant(raw(noStem))).toThrow(/plant\.stem/);
    const badWord = seedlingOf('fern', 4) as unknown as Record<
      string,
      Record<string, unknown>
    >;
    badWord.leaf.shape = 'cone';
    expect(() => decodePlant(raw(badWord))).toThrow(/plant\.leaf\.shape/);
    const badKind = seedlingOf('fern', 4) as unknown as Record<
      string,
      Record<string, unknown>
    >;
    badKind.stem.height = '3';
    expect(() => checkPlant(badKind)).toThrow(/plant\.stem\.height/);
    expect(isPlantCode(encodePlant(seedlingOf('reed', 1)))).toBe(true);
    expect(isPlantCode('hello')).toBe(false);
  });
});

describe('the plant breeder', () => {
  it('fills a tray the same way every time, each seedling inside its bounds', () => {
    const p = seedlingOf('bladder', 9);
    const a = plantTray(p, traySeed(p, 3));
    expect(a).toHaveLength(PLANT_TRAY);
    expect(plantTray(p, traySeed(p, 3))).toEqual(a);
    expect(plantTray(p, traySeed(p, 4))).not.toEqual(a);
    for (const g of a) expect(g).toEqual(clampPlant(g));
    // (a tray offers real choices: its seedlings differ from each other)
    expect(new Set(a.map((g) => encodePlant(g))).size).toBe(PLANT_TRAY);
  });

  it('starts from any of the eleven plans, and reads a role from the genes', () => {
    const roles = new Set(PLANT_PLAN_IDS.map((p) => roleOf(seedlingOf(p, 1))));
    expect(roleOf(seedlingOf('conifer', 1))).toBe('pine');
    expect(roleOf(seedlingOf('broadleaf', 1))).toBe('tree');
    expect(roleOf(seedlingOf('fern', 1))).toBe('under');
    expect(roleOf(seedlingOf('reed', 1))).toBe('under');
    expect(roles.size).toBeGreaterThanOrEqual(3);
  });
});

describe('sowing a plant in a world', () => {
  const mine = seedlingOf('spire', 21);
  const code = encodePlant(mine);

  it('puts it in one species’ place, its stand untouched, the flora unchanged', () => {
    const flora = floraOf(5);
    const before = JSON.stringify(flora);
    const out = sowInto(flora, [{ role: 'tree', slot: 1, plant: code }]);
    expect(JSON.stringify(flora)).toBe(before);
    const was = flora.tree[1];
    const now = out.tree[1];
    expect(now.sown).toBe(true);
    expect(now.genome).toEqual(mine);
    expect({ ...now, genome: was.genome, sown: undefined }).toEqual({
      ...was,
      sown: undefined,
    });
    expect(out.tree[0]).toBe(flora.tree[0]);
    expect(out.pine).toEqual(flora.pine);
  });

  it('keeps a ground’s own species’ grounds on a planet', () => {
    const flora = groundFloraOf(8);
    const i = flora.under.findIndex((s) => s.grounds.length > 0);
    const out = sowInto(flora, [{ role: 'under', slot: i, plant: code }]);
    expect(out.under[i].grounds).toEqual(flora.under[i].grounds);
    expect(out.under[i].genome).toEqual(mine);
  });

  it('gives a bush somewhere to hang its fruit', () => {
    const bare = { ...mine, fruit: { count: 0, size: 0.01, hue: 0.1 } };
    const b = asRole(bare, 'bush');
    expect(b.fruit.count).toBeGreaterThanOrEqual(BUSH_FRUIT);
    expect(b.fruit.size).toBeGreaterThanOrEqual(0.04);
    expect(asRole(bare, 'tree').fruit.count).toBe(0);
  });

  it('is the flora as it was with nothing sown, or a place it has not', () => {
    const flora = floraOf(6);
    expect(sowInto(flora, undefined)).toEqual(flora);
    expect(sowInto(flora, [{ role: 'pine', slot: 9, plant: code }])).toEqual(flora);
    expect(sowInto(flora, [{ role: 'pine', slot: 0, plant: 'CAMP1:bad' }])).toEqual(
      flora,
    );
  });

  it('replaces what was sown in the same place, and can be taken back', () => {
    const other = encodePlant(seedlingOf('coil', 2));
    let list = sow(undefined, { role: 'tree', slot: 0, plant: code });
    list = sow(list, { role: 'bush', slot: 1, plant: code });
    list = sow(list, { role: 'tree', slot: 0, plant: other });
    expect(list).toEqual([
      { role: 'bush', slot: 1, plant: code },
      { role: 'tree', slot: 0, plant: other },
    ]);
    expect(unsow(list, 'bush', 1)).toEqual([{ role: 'tree', slot: 0, plant: other }]);
  });

  it('reads back from a save only what is whole', () => {
    const good: SownPlant = { role: 'under', slot: 2, plant: code };
    expect(checkSown(undefined)).toBeUndefined();
    expect(checkSown([])).toBeUndefined();
    expect(
      checkSown([
        good,
        { role: 'cloud', slot: 0, plant: code },
        { role: 'tree', slot: 1.5, plant: code },
        { role: 'tree', slot: 99, plant: code },
        { role: 'tree', slot: 0, plant: 'CAMP1:x' },
        null,
      ]),
    ).toEqual([good]);
  });

  it('chooses by default the commonest place not sown already', () => {
    const sown = [{ role: 'tree' as const, slot: 0, plant: code }];
    expect(defaultSlot(3, 'tree', undefined)).toBe(0);
    expect(defaultSlot(3, 'tree', sown)).toBe(1);
    expect(defaultSlot(3, 'bush', sown)).toBe(0);
    expect(defaultSlot(3, 'tree', sown, [2, 0])).toBe(2);
    expect(defaultSlot(1, 'tree', sown)).toBe(0);
    expect(defaultSlot(0, 'tree', sown)).toBe(-1);
  });
});

describe('what a seedling changed', () => {
  it('names the biggest change, and says so when there is none', async () => {
    const { plantChange } = await import('../../src/engine/plantBreed');
    const p = seedlingOf('broadleaf', 3);
    expect(plantChange(p, p)).toBe('much the same');
    const taller = { ...p, stem: { ...p.stem, height: p.stem.height * 1.6 } };
    expect(plantChange(p, taller)).toMatch(/taller/);
    const lit = { ...p, glow: 0.6 };
    expect(plantChange(p, lit)).toMatch(/glows/);
    for (const g of plantTray(p, 1)) expect(plantChange(p, g).length).toBeGreaterThan(0);
  });
});

describe('the stage a plant stands on', () => {
  it('is a stage scene for every stock, alien for the three not of this earth', () => {
    for (const plan of PLANT_PLAN_IDS) {
      for (let seed = 1; seed <= 6; seed++) {
        const scene = plantScene(seedlingOf(plan, seed));
        expect(STAGE_SCENES).toContain(scene);
        if (plan === 'coil' || plan === 'spire' || plan === 'bladder') {
          expect(scene).toBe('alien');
        }
      }
    }
    expect(plantScene({ ...seedlingOf('conifer', 3), glow: 0 })).toBe('taiga');
    expect(plantScene({ ...seedlingOf('cactus', 3), glow: 0 })).toBe('desert');
  });
});
