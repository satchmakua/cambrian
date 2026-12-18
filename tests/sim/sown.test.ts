import { describe, expect, it } from 'vitest';
import {
  createPlanet,
  createWorld,
  release,
  stepWorld,
  STEP,
  worldHash,
} from '../../src/sim/world';
import { loadWorld, saveWorld } from '../../src/sim/persist';
import { genomeOfMorphotype } from '../../src/engine/random';
import { encodePlant } from '../../src/engine/plantShare';
import { seedlingOf } from '../../src/engine/plantBreed';
import { sow } from '../../src/engine/sow';
import { PLANET_PRESETS, specOf } from '../../src/sim/planetDesign';

const code = encodePlant(seedlingOf('bladder', 4));

function living(seed: number) {
  const w = createWorld(seed);
  release(w, genomeOfMorphotype(seed * 97, 'rodent'), 8, undefined, 'rodent');
  release(w, genomeOfMorphotype(seed * 97 + 13, 'bird'), 5, undefined, 'bird');
  return w;
}
const run = (w: ReturnType<typeof createWorld>, seconds: number) => {
  for (let i = 0; i < seconds / STEP; i++) stepWorld(w);
};

describe('a world’s sown plants', () => {
  it('are kept in its save and come back from it', () => {
    const w = living(2);
    w.sown = sow(sow(w.sown, { role: 'tree', slot: 0, plant: code }), {
      role: 'under',
      slot: 2,
      plant: code,
    });
    const back = loadWorld(saveWorld(w));
    expect(back.sown).toEqual(w.sown);
    expect(saveWorld(back)).toBe(saveWorld(w));
  });

  it('leave a world without any saving as it always did', () => {
    const w = living(3);
    expect(saveWorld(w)).not.toMatch(/"sown"/);
    expect(loadWorld(saveWorld(w)).sown).toBeUndefined();
    w.sown = [];
    expect(saveWorld(w)).not.toMatch(/"sown"/);
  });

  it('are never read by the simulation: a sown world runs as an unsown one', () => {
    const a = living(4);
    const b = living(4);
    b.sown = sow(undefined, { role: 'bush', slot: 0, plant: code });
    run(a, 240);
    run(b, 240);
    expect(worldHash(b)).toBe(worldHash(a));
  });

  it('drop out of a save one by one where their codes no longer read', () => {
    const w = living(5);
    w.sown = sow(undefined, { role: 'pine', slot: 1, plant: code });
    const json = JSON.parse(saveWorld(w));
    json.sown.push({ role: 'tree', slot: 0, plant: 'CAMP1:broken' }, { role: 'x' });
    expect(loadWorld(JSON.stringify(json)).sown).toEqual(w.sown);
    json.sown = 'nonsense';
    expect(loadWorld(JSON.stringify(json)).sown).toBeUndefined();
  });

  it('are kept on a planet too', () => {
    const design = {
      ...PLANET_PRESETS.find((p) => p.id === 'archipelago')!.design,
      radius: 200,
    };
    const w = createPlanet(specOf(5, design));
    w.sown = sow(undefined, { role: 'under', slot: 4, plant: code });
    const back = loadWorld(saveWorld(w));
    expect(back.sown).toEqual(w.sown);
  });
});
