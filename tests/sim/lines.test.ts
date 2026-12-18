import { describe, expect, it } from 'vitest';
import { shownName } from '../../src/sim/called';
import {
  createWorld,
  DAY_LENGTH,
  release,
  worldHash,
  type Species,
  type World,
} from '../../src/sim/world';
import { killCreature } from '../../src/sim/population';
import { adopt, letGo, lineRoots, linesOf, wasLetIn } from '../../src/sim/lines';
import { momentsSince } from '../../src/sim/moments';
import { snapshotForChronicle } from '../../src/sim/fastForward';
import { loadWorld, saveWorld } from '../../src/sim/persist';
import { genomeOfMorphotype } from '../../src/engine/random';

const A = genomeOfMorphotype(21, 'canid');
const B = genomeOfMorphotype(22, 'felid');
const C = genomeOfMorphotype(23, 'ungulate');
const speciesOf = (w: World, id: number): Species => w.species.find((s) => s.id === id)!;

/**
 * A world with two of the player's: canids with a branch, and a stranger's herd beside
 * them.
 */
function settled(): { w: World; root: number; branch: number; other: number } {
  const w = createWorld(5);
  const root = release(w, A, 5)[0].species;
  const branch = release(w, B, 3, undefined, undefined, speciesOf(w, root))[0].species;
  const other = release(w, C, 4)[0].species;
  adopt(w, root);
  return { w, root, branch, other };
}
const end = (w: World, species: number): void => {
  for (const c of w.creatures)
    if (c.alive && c.species === species) killCreature(w, c, false);
};

describe("the player's lines", () => {
  it('a world with none of theirs has no lines', () => {
    const w = createWorld(5);
    release(w, C, 4);
    expect(linesOf(w)).toEqual([]);
    expect(lineRoots(w).size).toBe(0);
  });

  it('a line is the species let in and all descended from it, and no other', () => {
    const { w, root, branch, other } = settled();
    expect([...lineRoots(w)]).toEqual([
      [root, root],
      [branch, root],
    ]);
    expect(lineRoots(w).has(other)).toBe(false);
    const [l, ...rest] = linesOf(w);
    expect(rest).toEqual([]);
    expect(l).toMatchObject({
      root,
      lead: root,
      alive: 8,
      species: 2,
      generation: 0,
      ended: null,
    });
    expect(l.name).toBe(shownName(w, speciesOf(w, root)));
    // (counted afresh: the many of the branch speak for it)
    for (const c of w.creatures.filter((x) => x.species === root).slice(0, 3))
      killCreature(w, c, false);
    expect(linesOf(w)[0]).toMatchObject({
      lead: branch,
      alive: 5,
      first: shownName(w, speciesOf(w, root)),
    });
  });

  it('a branch let in from the breeder is a line of its own, counted once', () => {
    const { w, root, branch } = settled();
    expect(adopt(w, branch)).toBe(true);
    expect(adopt(w, branch)).toBe(false);
    const ls = linesOf(w);
    expect(ls.map((l) => [l.root, l.alive])).toEqual([
      [root, 5],
      [branch, 3],
    ]);
  });

  it('drift is measured from the first one let go', () => {
    const { w, root } = settled();
    const near = linesOf(w)[0].drift;
    for (const c of w.creatures) if (c.species === root) killCreature(w, c, false);
    // (only the cats bred from it are left: a long way from a dog)
    expect(linesOf(w)[0].drift).toBeGreaterThan(near);
    expect(linesOf(w)[0].drift).toBeGreaterThan(0.3);
  });

  it('a line that has died out stays on the list, after the living', () => {
    const { w, root, branch, other } = settled();
    adopt(w, other);
    w.time += 2 * DAY_LENGTH;
    end(w, root);
    end(w, branch);
    const ls = linesOf(w);
    expect(ls.map((l) => l.root)).toEqual([other, root]);
    expect(ls[1].alive).toBe(0);
    expect(ls[1].ended).toBe(w.time);
  });

  it('is let go from any of its species, and kept in a save', () => {
    const { w, branch, other } = settled();
    expect(linesOf(loadWorld(saveWorld(w)))).toEqual(linesOf(w));
    expect(letGo(w, other)).toBe(false);
    expect(letGo(w, branch)).toBe(true);
    expect(linesOf(w)).toEqual([]);
  });

  it('reading the lines changes nothing in the world', () => {
    const { w } = settled();
    const before = worldHash(w);
    const save = saveWorld(w);
    linesOf(w);
    expect(worldHash(w)).toBe(before);
    expect(saveWorld(w)).toBe(save);
  });

  it('knows whether a creature has ever been let in, by its genes', () => {
    const { w, root } = settled();
    expect(wasLetIn(w, structuredClone(A))).toBe(true);
    end(w, root);
    expect(wasLetIn(w, structuredClone(A))).toBe(true);
    expect(wasLetIn(w, genomeOfMorphotype(99, 'felid'))).toBe(false);
  });

  it("the last of the player's own dying is a moment, where a stranger's is not", () => {
    const { w, root, branch, other } = settled();
    expect(w.god.immigration).toBe(true);
    const mark = snapshotForChronicle(w);
    w.time += DAY_LENGTH;
    end(w, branch);
    end(w, other);
    end(w, root);
    const lost = momentsSince(mark, w).filter((m) => m.kind === 'lost');
    expect(lost.length).toBeGreaterThan(0);
    expect(lost.every((m) => m.yours)).toBe(true);
    expect(lost.some((m) => m.species === other)).toBe(false);
  });
});
