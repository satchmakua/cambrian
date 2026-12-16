import { describe, expect, it } from 'vitest';
// (first, on purpose: this module used to pull the whole world in before the day's length
// was known)
import '../../src/sim/discoveries';
import { createWorld } from '../../src/sim/world';
import { scenarioById, startScenario } from '../../src/sim/scenarios';

describe('the sim, whichever of its files is loaded first', () => {
  it("knows how long a year is: the ice age's scenario sets its years as numbers", () => {
    const w = createWorld(5);
    startScenario(w, 'ice-age');
    const [e] = w.levers.events;
    expect(Number.isFinite(e.from)).toBe(true);
    expect(e.until).toBeGreaterThan(e.from);
    expect(scenarioById('ice-age')!.progress(w)).toMatch(/the ice comes in year 4/);
  });
});
