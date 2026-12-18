import { describe, expect, it } from 'vitest';
import {
  calledOf,
  cleanName,
  latinOf,
  looseLatin,
  NAME_MAX,
  renameSpecies,
  shownName,
  shownText,
} from '../../src/sim/called';
import { populateCast } from '../../src/sim/cast';
import { loadWorld, saveWorld } from '../../src/sim/persist';
import { speciesFor } from '../../src/sim/species';
import {
  createWorld,
  stepWorld,
  DAY_LENGTH,
  STEP,
  type World,
} from '../../src/sim/world';
import { pluralOf } from '../../src/sim/names';
import { aName } from '../../src/sim/model';
import { glossOf, ofTaxon, TAXA, taxonOf } from '../../src/sim/taxa';
import { genomeOfMorphotype, MORPHOTYPE_IDS } from '../../src/engine/random';

/** a valley with its starter cast in it */
function valley(seed = 5): World {
  const w = createWorld(seed);
  populateCast(w, 'standard');
  return w;
}

/** the same valley as a world saved before binomials (none of its species has one) */
function before(seed = 5): World {
  const w = valley(seed);
  for (const sp of w.species) delete sp.latin;
  return w;
}

describe('a name the player types', () => {
  it('is trimmed, its spaces made one, its control characters taken out', () => {
    expect(cleanName('  Old   Bone\tback \n')).toBe('Old Bone back');
    expect(cleanName('Gl\u0000ass\u200bfin')).toBe('Gl ass fin');
  });

  it('is cut to the longest a name may be, never in half a character', () => {
    expect(cleanName('x'.repeat(NAME_MAX + 20))).toHaveLength(NAME_MAX);
    const toothy = cleanName('🦷'.repeat(NAME_MAX + 3))!;
    expect([...toothy]).toHaveLength(NAME_MAX);
  });

  it('is refused when nothing is left of it', () => {
    expect(cleanName('')).toBeNull();
    expect(cleanName('   \t ')).toBeNull();
    expect(cleanName('\u0001\u0002')).toBeNull();
  });
});

describe('what a species is called', () => {
  it('is its binomial until named; then the name, the binomial kept beside it', () => {
    const w = valley();
    const sp = w.species[0];
    expect(shownName(w, sp)).toBe(sp.latin);
    expect(renameSpecies(w, sp.id, '  Moss-tooth ')).toBe(true);
    expect(shownName(w, sp)).toBe('Moss-tooth');
    expect(calledOf(w, sp.id)).toBe('Moss-tooth');
    expect(latinOf(w, sp)).toBe(sp.latin);
    // (taken back: its binomial again, and no names left in the world at all)
    expect(renameSpecies(w, sp.id, null)).toBe(true);
    expect(shownName(w, sp)).toBe(sp.latin);
    expect(w.called).toBeUndefined();
  });

  it('refuses an empty name, a species not in the world, and the name it has', () => {
    const w = valley();
    const sp = w.species[0];
    expect(renameSpecies(w, sp.id, '   ')).toBe(false);
    expect(renameSpecies(w, 99_999, 'Nobody')).toBe(false);
    expect(renameSpecies(w, sp.id, null)).toBe(false);
    renameSpecies(w, sp.id, 'Moss-tooth');
    expect(renameSpecies(w, sp.id, 'Moss-tooth')).toBe(false);
    expect(w.called).toEqual({ [sp.id]: 'Moss-tooth' });
  });

  it('is kept with the world, and a world never named saves as it always did', () => {
    const w = valley();
    expect(saveWorld(w)).not.toContain('"called"');
    renameSpecies(w, w.species[2].id, 'Glassfin');
    const again = loadWorld(saveWorld(w));
    expect(again.called).toEqual({ [w.species[2].id]: 'Glassfin' });
    expect(shownName(again, again.species[2])).toBe('Glassfin');
    // (a save's names held to what a typed name may be: one for no species, or no
    // name, is dropped)
    const saved = JSON.parse(saveWorld(w)) as Record<string, unknown>;
    const [two, three] = [w.species[2].id, w.species[3].id];
    saved.called = { [two]: ' Glass  fin ', 4040: 'Ghost', [three]: '   ', x: 'y' };
    expect(loadWorld(JSON.stringify(saved)).called).toEqual({ [two]: 'Glass fin' });
  });

  it('changes nothing the world runs on: named, a world runs as it does unnamed', () => {
    const a = valley(9), b = valley(9);
    for (const sp of b.species) renameSpecies(b, sp.id, `Line ${sp.id}`);
    for (let t = 0; t < DAY_LENGTH * 2; t += STEP) {
      stepWorld(a, STEP);
      stepWorld(b, STEP);
    }
    const { called, ...rest } = JSON.parse(saveWorld(b)) as Record<string, unknown>;
    expect(called).toBeDefined();
    expect(JSON.stringify(rest)).toBe(saveWorld(a));
  });

  it('a renamed species’ daughter takes a binomial of its own on its genus', () => {
    const w = valley();
    const parent = w.species[0];
    renameSpecies(w, parent.id, 'Bob');
    const daughter = speciesFor(w, parent.founder, parent.id);
    expect(daughter.latin).toBeDefined();
    expect(daughter.latin).not.toBe(parent.latin);
    expect(daughter.latin!.split(' ')[0]).toBe(parent.latin!.split(' ')[0]);
    expect(shownName(w, daughter)).toBe(daughter.latin);
  });
});

describe('a world saved before binomials', () => {
  it('gives each species one, the same each time, none twice, drawing nothing', () => {
    const w = before();
    const rng = w.rng.state.a;
    const given = w.species.map((sp) => latinOf(w, sp));
    expect(w.rng.state.a).toBe(rng);
    for (const l of given) expect(l).toMatch(/^[A-Z][a-z]+ [a-z]+$/);
    expect(new Set(given).size).toBe(given.length);
    expect(before().species.map((sp) => latinOf(before(), sp))).toEqual(given);
    expect(w.species.map((sp) => shownName(w, sp))).toEqual(given);
  });

  it('never writes them into the save', () => {
    const w = before();
    const saved = saveWorld(w);
    for (const sp of w.species) latinOf(w, sp);
    expect(saveWorld(w)).toBe(saved);
    expect(saved).not.toContain('"latin"');
  });

  it('gives a daughter its parent’s given genus', () => {
    const w = before();
    const parent = w.species[1];
    const daughter = speciesFor(w, parent.founder, parent.id);
    delete daughter.latin;
    expect(latinOf(w, daughter).split(' ')[0]).toBe(latinOf(w, parent).split(' ')[0]);
    expect(latinOf(w, daughter)).not.toBe(latinOf(w, parent));
  });
});

describe('a line the simulation wrote, as the player reads it', () => {
  it('names each species by its shown name, with the article that name takes', () => {
    const w = valley();
    const [a, b] = w.species;
    const line = `${aName(a.name)} killed ${aName(b.name)}`;
    expect(shownText(w, line)).toBe(`${aName(a.latin!)} killed ${aName(b.latin!)}`);
    expect(shownText(w, `${capitalA(aName(a.name))} died`)).toBe(
      `${capitalA(aName(a.latin!))} died`,
    );
    expect(shownText(w, `the ${a.name} branched off the ${b.name}`)).toBe(
      `the ${a.latin} branched off the ${b.latin}`,
    );
  });

  it('takes a plural back to the name, which has none', () => {
    const w = valley();
    const sp = w.species[0];
    const six = `6 ${pluralOf(sp.name)} released`;
    expect(shownText(w, six)).toBe(`6 ${sp.latin} released`);
    expect(shownText(w, `a plague breaks out among the ${pluralOf(sp.name)}`)).toBe(
      `a plague breaks out among the ${sp.latin}`,
    );
  });

  it('uses the player’s name, written before or after it was given', () => {
    const w = valley();
    const sp = w.species[0];
    const line = `the ${sp.name} went extinct`;
    renameSpecies(w, sp.id, 'Old Tom');
    expect(shownText(w, line)).toBe('the Old Tom went extinct');
    expect(shownText(w, `${aName(sp.name)} hatched`)).toBe('an Old Tom hatched');
  });

  it('names a kind by its group where a line says what a species is', () => {
    const w = valley();
    expect(shownText(w, 'the X is a dragon: no founder was')).toBe(
      'the X is one of the Draconia: no founder was',
    );
    expect(shownText(w, 'the X is an arthro-alien: no founder was')).toBe(
      'the X is one of the Xenarthropoda: no founder was',
    );
  });

  it('leaves a line that names no species as it was', () => {
    const w = valley();
    const line = 'the ice age ends: the snow melts back to the winters';
    expect(shownText(w, line)).toBe(line);
  });

  it('shows no common name in the journal of a world run a while', () => {
    const w = valley(3);
    for (let t = 0; t < DAY_LENGTH * 3; t += STEP) stepWorld(w, STEP);
    const english = w.species.map((sp) => sp.name);
    for (const e of w.events) {
      for (const n of english) expect(shownText(w, e.text)).not.toContain(n);
    }
  });
});

describe('a creature of no species yet', () => {
  it('has a binomial of its own, the same each time', () => {
    const g = genomeOfMorphotype(77, 'ungulate');
    const l = looseLatin(g, 'ungulate');
    expect(l).toMatch(/^[A-Z][a-z]+ [a-z]+$/);
    expect(looseLatin(genomeOfMorphotype(77, 'ungulate'), 'ungulate')).toBe(l);
  });
});

describe('each kind’s group', () => {
  it('every kind has one, Latin in form, none alike, none its id or plain word', () => {
    const names = MORPHOTYPE_IDS.map(taxonOf);
    expect(new Set(names).size).toBe(names.length);
    for (const id of MORPHOTYPE_IDS) {
      expect(TAXA[id]).toBeDefined();
      const n = taxonOf(id);
      expect(n).toMatch(/^[A-Z][a-z]+(a|ae|es|i|ia|ea|oidea|zoa|ura|poda)$/);
      expect(n.toLowerCase()).not.toBe(id);
      expect(n.toLowerCase()).not.toContain(glossOf(id).toLowerCase());
      expect(ofTaxon(id)).toBe(`of the ${n}`);
    }
  });

  it('a kind it does not know is given one all the same', () => {
    expect(taxonOf('gloop')).toBe('Gloopoidea');
  });
});

const capitalA = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);
