import { describe, expect, it } from 'vitest';
import { genomeOfMorphotype, MORPHOTYPE_IDS, randomGenome } from '../../src/engine/random';
import { coherence } from '../../src/engine/morphospace';
import { mix32, unitHash } from '../../src/engine/rng';
import { coatMain } from '../../src/viewer/palette';
import { aName, bodyOf } from '../../src/sim/model';
import { coatSeen, colourWords, counted, factsOf, genderOf, KIND_USUAL, nameSpecies, pluralOf, shiftOf, type NameFacts, type SpeciesNames } from '../../src/sim/names';
import type { Biome } from '../../src/sim/terrain';
import { createWorld, release, stepWorld, STEP, DAY_LENGTH } from '../../src/sim/world';
import { starterCast } from '../../src/sim/cast';

const BIOMES: Biome[] = [
  'deep',
  'shallow',
  'sand',
  'meadow',
  'wood',
  'rock',
  'marsh',
  'desert',
  'savanna',
  'jungle',
  'taiga',
  'tundra',
  'ice',
  'volcanic',
  'alien',
];

/** A world's worth of names, given one after another as a world gives them. */
function naming() {
  const names = new Set<string>(), latins = new Set<string>(), genera = new Set<string>();
  return {
    taken: { names, latins, genera },
    give(n: SpeciesNames): SpeciesNames {
      names.add(n.name);
      latins.add(n.latin);
      genera.add(n.latin.split(' ')[0]);
      return n;
    },
  };
}

/** A founder's facts: a random genome or a morphotype's, on a ground drawn from its seed. */
function founder(i: number): NameFacts {
  const g = i % 3 === 0 ? randomGenome(mix32(i, 0x7e57)) : genomeOfMorphotype(mix32(i, 0x7e58), MORPHOTYPE_IDS[i % MORPHOTYPE_IDS.length]);
  const { phenotype, traits } = bodyOf(g);
  const kind = i % 3 === 0 ? coherence(phenotype).nearest : MORPHOTYPE_IDS[i % MORPHOTYPE_IDS.length];
  return factsOf(g, phenotype, traits, kind, BIOMES[Math.floor(unitHash(i, 0x9b) * BIOMES.length)]);
}

const n = (f: NameFacts, k: keyof NameFacts['parts']) => f.parts[k] ?? 0;
const e = (f: NameFacts, k: keyof NameFacts['ends']) => f.ends[k] ?? 0;

/**
 * What each word that claims something says, restated here from what it means (not from names.ts's
 * tables): a name holding the word must be true of it.
 */
const CLAIMS: Record<string, (f: NameFacts) => boolean> = {
  Night: (f) => f.nocturnal,
  Dusk: (f) => f.nocturnal || f.temper.hours >= 0.5,
  Snow: (f) => f.ground === 'ice' || f.ground === 'tundra',
  Ice: (f) => f.ground === 'ice',
  Rime: (f) => f.ground === 'ice',
  Fen: (f) => f.ground === 'marsh',
  Cinder: (f) => f.ground === 'volcanic',
  Basalt: (f) => f.ground === 'volcanic',
  Scoria: (f) => f.ground === 'volcanic',
  Ashen: (f) => f.ground === 'volcanic',
  Glow: (f) => f.ground === 'alien',
  Lumen: (f) => f.ground === 'alien',
  Glass: (f) => f.ground === 'alien',
  Uncanny: (f) => f.ground === 'alien',
  Glasswood: (f) => f.ground === 'alien',
  Mire: (f) => f.ground === 'marsh',
  Bog: (f) => f.ground === 'marsh',
  Reed: (f) => f.ground === 'marsh',
  Dune: (f) => f.ground === 'desert',
  Deepwater: (f) => f.ground === 'deep',
  Scree: (f) => f.ground === 'rock',
  Crag: (f) => f.ground === 'rock',
  Giant: (f) => f.size >= 2.2,
  Great: (f) => f.size >= 1.5,
  Pygmy: (f) => f.size <= 0.45,
  Dwarf: (f) => f.size <= 0.65,
  Swift: (f) => f.speed >= 1.3,
  Horned: (f) => n(f, 'horn') > 0,
  Crested: (f) => n(f, 'crest') > 0 || e(f, 'crest') > 0,
  Spined: (f) => n(f, 'spine') > 0,
  Thorn: (f) => n(f, 'spine') > 0,
  'Club-tailed': (f) => e(f, 'club') > 0,
  'Sting-tailed': (f) => e(f, 'barb') > 0,
  'Many-eyed': (f) => e(f, 'eye') >= 4,
  'One-eyed': (f) => e(f, 'eye') === 1,
  'Stalk-eyed': (f) => n(f, 'eyestalk') > 0,
  'Six-legged': (f) => f.legs === 6,
  'Eight-legged': (f) => f.legs === 8,
  'Two-legged': (f) => f.legs === 2,
  Legless: (f) => f.legs === 0,
  'Stilt-legged': (f) => f.legReach >= 1.35,
  Stilt: (f) => f.legReach >= 1.35,
  Winged: (f) => f.winged,
  Gliding: (f) => f.glides,
  Flying: (f) => f.flies,
  Fanged: (f) => f.mouth === 'fanged',
  Beaked: (f) => f.mouth === 'beak',
  Spotted: (f) => f.pattern === 'spots',
  Freckled: (f) => f.pattern === 'spots',
  Striped: (f) => f.pattern === 'stripes',
  Barred: (f) => f.pattern === 'stripes',
  Banded: (f) => f.pattern === 'bands',
  Mottled: (f) => f.pattern === 'mottle',
  Netted: (f) => f.pattern === 'reticulate',
  Carrion: (f) => f.temper.scav >= 0.4,
};
const EPITHET_CLAIMS: Record<string, (f: NameFacts) => boolean> = {
  nivalis: (f) => f.ground === 'ice' || f.ground === 'tundra',
  glacialis: (f) => f.ground === 'ice',
  palustris: (f) => f.ground === 'marsh',
  ustulatus: (f) => f.ground === 'volcanic',
  vulcanius: (f) => f.ground === 'volcanic',
  peregrinus: (f) => f.ground === 'alien',
  nocturnus: (f) => f.nocturnal,
  cornutus: (f) => n(f, 'horn') > 0,
  giganteus: (f) => f.size >= 2.2,
  maculatus: (f) => f.pattern === 'spots',
  striatus: (f) => f.pattern === 'stripes',
  volans: (f) => f.flies,
  pallidus: (f) => f.coat.l > 0.6,
};

describe('species names', () => {
  it('colours a coat as the skin draws it', () => {
    for (let i = 0; i < 200; i++) {
      const pal = { hueA: unitHash(i, 1), hueB: unitHash(i, 2), sat: unitHash(i, 3), light: unitHash(i, 4) };
      const hsl = { h: 0, s: 0, l: 0 };
      coatMain(pal).getHSL(hsl, 'srgb');
      const seen = coatSeen(pal);
      // (the hue of a colour with no saturation to speak of is nothing to compare)
      if (seen.s > 0.05) expect(Math.abs(((seen.h - hsl.h + 1.5) % 1) - 0.5)).toBeLessThan(0.01);
      expect(seen.s).toBeCloseTo(hsl.s, 2);
      expect(seen.l).toBeCloseTo(hsl.l, 2);
    }
  });

  it('says only what is true, and never repeats a name, over 1,500 founders', () => {
    const world = naming();
    for (let i = 0; i < 1500; i++) {
      const f = founder(i);
      const got = world.give(nameSpecies({ facts: f, parent: null, taken: world.taken, seed: mix32(7, i) }));
      const tokens = got.name.split(/[ -]/);
      for (const t of tokens) if (CLAIMS[t]) expect(CLAIMS[t](f), `${got.name}: "${t}"`).toBe(true);
      for (const [w, ok] of Object.entries(CLAIMS)) if (w.includes('-') && got.name.includes(w)) expect(ok(f), `${got.name}: "${w}"`).toBe(true);
      // (a colour said of its coat is its coat's colour)
      const first = got.name.split(' ')[0];
      if (/-(backed|furred|coated|scaled|plumed|shelled|skinned|plated|hued)$/.test(first) && first !== 'Thorn-backed') expect(colourWords(f.coat)).toContain(first.split('-')[0]);
      const [genus, epithet] = got.latin.split(' ');
      expect(genus).toMatch(/^[A-Z][a-z]+$/);
      expect(epithet).toMatch(/^[a-z]+$/);
      if (EPITHET_CLAIMS[epithet.replace(/(a|um)$/, 'us').replace(/e$/, 'is')]) expect(EPITHET_CLAIMS[epithet.replace(/(a|um)$/, 'us').replace(/e$/, 'is')](f), got.latin).toBe(true);
      // (two words and a head: never a count, never a third word, while true ones are left)
      expect(got.name.split(' ').length, got.name).toBe(2);
    }
    expect(world.taken.names.size).toBe(1500);
    expect(world.taken.latins.size).toBe(1500);
  });

  it('agrees the second name with its genus', () => {
    const world = naming();
    let feminine = 0, neuter = 0;
    for (let i = 0; i < 600; i++) {
      const got = world.give(nameSpecies({ facts: founder(i), parent: null, taken: world.taken, seed: mix32(9, i) }));
      const [genus, epithet] = got.latin.split(' ');
      const g = genderOf(genus);
      // (-us is masculine alone; the invariant -pus and -gas are no adjective's)
      if (g !== 'm' && !/(pus|gas|cyclops)$/.test(epithet)) expect(epithet, got.latin).not.toMatch(/us$/);
      if (g === 'f') feminine++;
      if (g === 'n') neuter++;
    }
    expect(feminine).toBeGreaterThan(20);
    expect(neuter).toBeGreaterThan(5);
  });

  it('is the same for the same world, and varies between worlds', () => {
    const f = founder(5);
    const a = nameSpecies({ facts: f, parent: null, taken: naming().taken, seed: 1234 });
    expect(nameSpecies({ facts: f, parent: null, taken: naming().taken, seed: 1234 })).toEqual(a);
    const many = new Set<string>();
    for (let s = 0; s < 40; s++) many.add(nameSpecies({ facts: f, parent: null, taken: naming().taken, seed: s }).name);
    expect(many.size).toBeGreaterThan(5);
  });

  it('keeps a daughter in its parent’s genus and head, with what is new about it', () => {
    const world = naming();
    const mother = founder(4);
    const m = world.give(nameSpecies({ facts: mother, parent: null, taken: world.taken, seed: 1 }));
    const big = { ...mother, size: mother.size * 1.6 };
    const d = world.give(nameSpecies({ facts: big, parent: { ...m, facts: mother }, taken: world.taken, seed: 2 }));
    expect(d.name.split(' ').pop()).toBe(m.name.split(' ').pop());
    expect(d.latin.split(' ')[0]).toBe(m.latin.split(' ')[0]);
    expect(d.name).not.toBe(m.name);
    expect(d.latin).not.toBe(m.latin);
    // (half again as heavy as its mother: the greater, and major, by much the likeliest)
    const fresh = naming();
    fresh.give(m);
    let greater = 0;
    for (let s = 0; s < 30; s++) {
      const x = nameSpecies({ facts: big, parent: { ...m, facts: mother }, taken: fresh.taken, seed: 100 + s });
      if (x.name.startsWith('Greater ') || x.latin.endsWith(' major') || x.latin.endsWith(' majus')) greater++;
    }
    expect(greater).toBeGreaterThan(15);
  });

  it('gives a line that has changed its way of life a new head and a genus built on its old kind', () => {
    const world = naming();
    const g = genomeOfMorphotype(77, 'fish');
    const body = bodyOf(g);
    const fish = factsOf(g, body.phenotype, body.traits, 'fish', 'deep');
    expect(fish.habitat).toBe('water');
    const m = world.give(nameSpecies({ facts: fish, parent: null, taken: world.taken, seed: 3 }));
    const walker = { ...fish, habitat: 'amphibious' as const, legs: 4 };
    expect(shiftOf(fish, walker)).toBe('ashore');
    const d = world.give(nameSpecies({ facts: walker, parent: { ...m, facts: fish }, taken: world.taken, seed: 4 }));
    expect(d.latin.split(' ')[0]).toBe('Ichthyopus');
    expect(d.name.split(/[ -]/).pop()).toMatch(/^(crawler|walker|wader|Crawler|Walker|Wader)$/);
    // (a second line ashore cannot share it: a genus of its own, still a foot's)
    const d2 = nameSpecies({ facts: walker, parent: { ...m, facts: fish }, taken: world.taken, seed: 5 });
    expect(d2.latin.split(' ')[0]).not.toBe('Ichthyopus');
    expect(d2.latin.split(' ')[0]).toMatch(/pus$/);
  });

  it('treats a parent named before these names as no parent', () => {
    const f = founder(8);
    const got = nameSpecies({ facts: f, parent: { name: 'ungulate β', facts: f }, taken: naming().taken, seed: 6 });
    expect(got.name).not.toContain('β');
    expect(got.latin).toMatch(/^[A-Z][a-z]+ [a-z]+$/);
  });

  it('counts and articles a name as English does', () => {
    expect(pluralOf('Ash-backed Stilt-hart')).toBe('Ash-backed Stilt-harts');
    expect(pluralOf('Pale Inkfish')).toBe('Pale Inkfish');
    expect(pluralOf('Long-legged Fen-harvestman')).toBe('Long-legged Fen-harvestmen');
    expect(pluralOf('Ridge Wolf')).toBe('Ridge Wolves');
    expect(pluralOf('Rust Finch')).toBe('Rust Finches');
    expect(pluralOf('Coral Sand-mouse')).toBe('Coral Sand-mice');
    expect(pluralOf('rodent α')).toBe('rodent α');
    expect(counted(1, 'Pale Lynx')).toBe('1 Pale Lynx');
    expect(counted(4, 'Pale Lynx')).toBe('4 Pale Lynxes');
    expect(aName('Ash-backed Stilt-hart')).toBe('an Ash-backed Stilt-hart');
    expect(aName('One-eyed Gaper')).toBe('a One-eyed Gaper');
    expect(aName('ungulate α')).toBe('an ungulate α');
  });

  it('holds each kind’s usual body to its morphotype’s founders', () => {
    const median = (xs: number[]) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)];
    for (const id of MORPHOTYPE_IDS) {
      const mass: number[] = [], sprint: number[] = [];
      for (let i = 0; i < 40; i++) {
        const { traits } = bodyOf(genomeOfMorphotype(1000 + i * 7919, id));
        mass.push(traits.mass);
        sprint.push(traits.sprint);
      }
      const [m, s] = KIND_USUAL[id];
      expect(Math.abs(median(mass) / m - 1), `${id} mass`).toBeLessThan(0.03);
      expect(Math.abs(median(sprint) / s - 1), `${id} sprint`).toBeLessThan(0.03);
    }
  });

  it('names a valley’s species, every one apart, without touching its random stream', () => {
    const w = createWorld(21);
    starterCast('standard').forEach(([kind, k], i) => release(w, genomeOfMorphotype((w.seed * 97 + i * 13) >>> 0, kind), k, undefined, kind));
    // (a release says how many, in the plural; read now, as the journal keeps only its last 160 lines)
    const said = w.events.filter((x) => x.kind === 'release').map((x) => x.text);
    expect(said.length).toBe(w.species.length);
    for (const line of said) {
      expect(line).toMatch(/^\d+ \S.* released$/);
      expect(line).not.toMatch(/[α-ω]/);
    }
    for (let d = 0; d < 2; d++) for (let i = 0; i < DAY_LENGTH / STEP; i++) stepWorld(w);
    expect(w.species.every((s) => s.latin && /^[A-Z][a-z]+ [a-z]+$/.test(s.latin))).toBe(true);
    expect(new Set(w.species.map((s) => s.name)).size).toBe(w.species.length);
    expect(new Set(w.species.map((s) => s.latin)).size).toBe(w.species.length);
  });
});
