/**
 * The World store under a game being swapped: what a fast-forward in flight does when its valley is
 * replaced, and what the browser is left holding. A worker and a storage stand in for the browser's
 * (neither exists in node): the worker is a stub the test answers for; the storage can be made to
 * refuse writes, as a full one does.
 */
import { describe, it, expect, beforeEach, vi } from 'vitest';

const env = vi.hoisted(() => {
  const kept = new Map<string, string>();
  const state = { full: false };
  const storage = {
    getItem: (k: string) => (kept.has(k) ? kept.get(k)! : null),
    setItem: (k: string, v: string) => {
      if (state.full) throw new Error('QuotaExceededError');
      kept.set(k, String(v));
    },
    removeItem: (k: string) => void kept.delete(k),
  };
  class FakeWorker {
    static made: FakeWorker[] = [];
    onmessage: ((e: { data: unknown }) => void) | null = null;
    onerror: (() => void) | null = null;
    posted: { type: string; json?: string; seconds?: number }[] = [];
    terminated = false;
    constructor() {
      FakeWorker.made.push(this);
    }
    postMessage(m: { type: string }) {
      this.posted.push(m);
    }
    terminate() {
      this.terminated = true;
    }
    /** what the real worker would send back */
    say(data: unknown) {
      this.onmessage?.({ data });
    }
  }
  (globalThis as unknown as { localStorage: unknown }).localStorage = storage;
  (globalThis as unknown as { Worker: unknown }).Worker = FakeWorker;
  // the valley's own store (the browser's IndexedDB): one that refuses to take a valley when full
  const valley = { json: null as string | null, at: null as number | null };
  const valleyStore = {
    get: async () => valley.json,
    keptAt: async () => valley.at,
    put: async (json: string, keptAt?: number) => {
      if (state.full) throw new Error('QuotaExceededError');
      valley.json = json;
      valley.at = keptAt ?? null;
    },
    clear: async () => {
      valley.json = null;
    },
  };
  return { kept, state, FakeWorker, valley, valleyStore };
});

import { loadWorld, saveWorld } from '../../src/sim/persist';
import { FAST_STEP, runFor } from '../../src/sim/fastForward';
import { liveCount, stepWorld } from '../../src/sim/world';
import { genomeOfMorphotype } from '../../src/engine/random';
import {
  autosave,
  getWorld,
  installWorld,
  oweFor,
  populate,
  takeOwed,
  useWorldUi,
  valleyKept,
} from '../../src/world/worldStore';
import { watchPass, watchStep, type PassWatch } from '../../src/sim/away';
import { useSettings } from '../../src/ui/settings';
import { DAY_LENGTH, STEP, YEAR_DAYS } from '../../src/sim/world';
import { setValleyStore } from '../../src/ui/valleyStore';

setValleyStore(env.valleyStore);
/** the valley the browser holds, once every write asked for has landed */
const keptValley = async () => {
  await valleyKept();
  return env.valley.json;
};

const SETUP = { worldSeed: 77, ecosystem: 'sparse' } as const;

/** A valley of seed 77 that has been lived in for a while, put in place as a game's. */
function livedIn(): string {
  installWorld(SETUP, null);
  const w = getWorld();
  populate(w, null);
  for (let i = 0; i < 120; i++) stepWorld(w);
  return saveWorld(w);
}

/** What the worker would answer after running `json` on for `seconds`, and what it saw */
function watchedOn(
  json: string,
  seconds: number,
  dt = STEP,
): { json: string; watch: PassWatch } {
  const w = loadWorld(json);
  const watch = watchPass(w);
  runFor(w, seconds, undefined, undefined, undefined, dt);
  watchStep(watch, w);
  return { json: saveWorld(w), watch };
}

/** What the worker would answer after running `json` on for `seconds`. */
function ranOn(json: string, seconds: number): string {
  const w = loadWorld(json);
  runFor(w, seconds);
  return saveWorld(w);
}

beforeEach(async () => {
  env.state.full = false;
  env.kept.clear();
  await valleyKept();
  env.valley.json = null;
  env.FakeWorker.made.length = 0;
});

describe('a fast-forward and the valley it set out from', () => {
  it('lands on the valley it was run from, and hands the transport back', () => {
    const before = livedIn();
    const w = getWorld();
    const t0 = w.time;
    useWorldUi.getState().fastForward(60, 'a minute');
    const worker = env.FakeWorker.made[0];
    expect(useWorldUi.getState().ff).not.toBeNull();
    expect(useWorldUi.getState().running).toBe(false);
    expect(worker.posted[0]).toMatchObject({ type: 'run', seconds: 60 });
    worker.say({ type: 'progress', f: 0.5, time: t0 + 30, pop: 12, species: 5 });
    expect(useWorldUi.getState().ff?.f).toBe(0.5);
    worker.say({ type: 'done', json: ranOn(before, 60) });
    expect(getWorld()).toBe(w); // the same valley object (the view holding it carries on)
    expect(w.time).toBeCloseTo(t0 + 60, 3);
    expect(useWorldUi.getState().ff).toBeNull();
    expect(useWorldUi.getState().running).toBe(true);
    expect(useWorldUi.getState().chronicle?.span).toBe('a minute');
    expect(worker.terminated).toBe(true);
  });

  it('is abandoned when a game is loaded over it: an earlier save of the same valley stays as saved', () => {
    const early = livedIn();
    const t = loadWorld(early).time;
    for (let i = 0; i < 100; i++) stepWorld(getWorld());
    useWorldUi.getState().fastForward(600, 'ten minutes');
    const worker = env.FakeWorker.made[0];
    // the player opens the menu and loads the earlier save (same seed) while the run is going
    installWorld(SETUP, early);
    expect(worker.terminated).toBe(true);
    expect(useWorldUi.getState().ff).toBeNull();
    expect(useWorldUi.getState().running).toBe(true);
    // a result already on its way must not land on the loaded valley
    worker.say({ type: 'done', json: ranOn(early, 600) });
    expect(getWorld().time).toBe(t);
    expect(useWorldUi.getState().chronicle).toBeNull();
    // …and the next run starts cleanly
    useWorldUi.getState().fastForward(60, 'a minute');
    expect(env.FakeWorker.made.length).toBe(2);
    expect(useWorldUi.getState().ff).not.toBeNull();
    env.FakeWorker.made[1].say({ type: 'error', message: 'stopped' });
    expect(useWorldUi.getState().ff).toBeNull();
  });

  it('is abandoned when another game is started over it: no overlay left behind, nothing thrown', () => {
    const old = livedIn();
    useWorldUi.getState().fastForward(600, 'ten minutes');
    const worker = env.FakeWorker.made[0];
    installWorld({ worldSeed: 5, ecosystem: 'standard' }, null); // a different valley altogether
    expect(useWorldUi.getState().ff).toBeNull();
    expect(() => worker.say({ type: 'done', json: ranOn(old, 600) })).not.toThrow();
    expect(getWorld().seed).toBe(5);
    expect(getWorld().creatures.length).toBe(0); // still the fresh, unvisited valley
    expect(useWorldUi.getState().ff).toBeNull();
  });

  it('a new world or an opened one from the World menu abandons it too', () => {
    const old = livedIn();
    useWorldUi.getState().setRunning(false);
    useWorldUi.getState().fastForward(600, 'ten minutes');
    useWorldUi.getState().reset(9);
    expect(env.FakeWorker.made[0].terminated).toBe(true);
    expect(useWorldUi.getState().ff).toBeNull();
    expect(useWorldUi.getState().running).toBe(false); // as it was before the run
    useWorldUi.getState().fastForward(600, 'ten minutes');
    useWorldUi.getState().open(old);
    expect(env.FakeWorker.made[1].terminated).toBe(true);
    expect(useWorldUi.getState().ff).toBeNull();
    expect(getWorld().seed).toBe(77);
    // an opened file that will not load leaves a run in progress alone
    useWorldUi.getState().fastForward(600, 'ten minutes');
    expect(() => useWorldUi.getState().open('nonsense')).toThrow();
    expect(env.FakeWorker.made[2].terminated).toBe(false);
    expect(useWorldUi.getState().ff).not.toBeNull();
    env.FakeWorker.made[2].say({ type: 'error', message: 'x' });
  });

  it('a worker that dies, or a result that will not read back, gives the valley back as it was', () => {
    livedIn();
    const t = getWorld().time;
    useWorldUi.getState().fastForward(600, 'ten minutes');
    env.FakeWorker.made[0].onerror?.();
    expect(useWorldUi.getState().ff).toBeNull();
    expect(useWorldUi.getState().running).toBe(true);
    useWorldUi.getState().fastForward(600, 'ten minutes');
    expect(() => env.FakeWorker.made[1].say({ type: 'done', json: '{"broken":' })).not.toThrow();
    expect(useWorldUi.getState().ff).toBeNull();
    expect(getWorld().time).toBe(t);
  });
});

describe('what the browser keeps of the valley', () => {
  it('a valley where everything has died is kept as it is (not brought back to life on Continue)', async () => {
    livedIn();
    const w = getWorld();
    w.creatures = [];
    w.eggs = [];
    expect(w.species.length).toBeGreaterThan(0);
    autosave();
    const kept = await keptValley();
    expect(kept).toBeTruthy();
    expect(loadWorld(kept!).creatures.length).toBe(0);
    // …while a valley nobody has opened is not written at all
    installWorld({ worldSeed: 3, ecosystem: 'standard' }, null);
    autosave();
    expect(await keptValley()).toBeNull();
    // (and the browser's small store is not where it is kept any more)
    expect(env.kept.has('cambrian.world')).toBe(false);
  });

  it('a game put in place never leaves the last game’s valley behind, even when the store is full', async () => {
    const old = livedIn();
    autosave();
    expect(await keptValley()).toBe(old);
    // another game's valley is loaded while the browser's store refuses writes
    installWorld({ worldSeed: 5, ecosystem: 'standard' }, null);
    const other = getWorld();
    populate(other, null);
    const otherJson = saveWorld(other);
    installWorld(SETUP, old);
    env.state.full = true;
    installWorld({ worldSeed: 5, ecosystem: 'standard' }, otherJson);
    expect(await keptValley()).toBeNull(); // not the old game's valley
    // once there is room again the next autosave writes the right one
    env.state.full = false;
    autosave();
    expect(loadWorld((await keptValley())!).seed).toBe(5);
  });
});

describe("letting the breeder's creature into the world", () => {
  const MINE = genomeOfMorphotype(41, 'felid');
  const opened = () => {
    installWorld(SETUP, null);
    const w = getWorld();
    populate(w, null);
    useWorldUi.setState({ notice: null, follow: false, selected: null });
    return w;
  };
  const ui = () => useWorldUi.getState();

  it('it is one of the player\'s lines, and the camera goes to one of them', () => {
    const w = opened();
    ui().releaseGenome(MINE, 4, null, null, true);
    const [line] = ui().snapshot!.lines;
    expect(line.alive).toBe(4);
    const followed = w.creatures.find((c) => c.id === ui().selected)!;
    expect(followed.species).toBe(line.root);
    expect(ui().follow).toBe(true);
    expect(ui().notice).toBeNull();
  });

  it('it is kept in the browser there and then', async () => {
    const w = opened();
    expect(await keptValley()).toBeNull();
    ui().releaseGenome(MINE, 4, null, null, true);
    expect(loadWorld((await keptValley())!).adopted).toEqual(w.adopted);
  });

  it('strangers let in are nobody\'s line, and a click on the ground leaves the camera where it is', () => {
    opened();
    ui().releaseGenome(genomeOfMorphotype(42, 'canid'), 6);
    expect(ui().snapshot!.lines).toEqual([]);
    ui().releaseGenome(MINE, 3, { x: 0, z: 0 }, null, true);
    expect(ui().snapshot!.lines).toHaveLength(1);
    expect(ui().follow).toBe(false);
  });

  it('the first opening lets it in as the player\'s own', () => {
    installWorld(SETUP, null);
    const mine = populate(getWorld(), MINE);
    expect(mine.length).toBeGreaterThan(0);
    expect(getWorld().adopted).toEqual([mine[0].species]);
  });

  it('a full world says so, and takes what it has room for', () => {
    const w = opened();
    w.cap = liveCount(w) + 2;
    ui().releaseGenome(MINE, 6, null, null, true);
    expect(ui().notice).toMatch(/room for 2 of the 6/);
    expect(ui().snapshot!.lines[0].alive).toBe(2);
    const had = liveCount(w);
    ui().releaseGenome(MINE, 6, null, null, true);
    expect(ui().notice).toMatch(/is full/);
    expect(liveCount(w)).toBe(had);
  });

  it('a line is let go from the card of any of its species', () => {
    const w = opened();
    ui().releaseGenome(MINE, 4, null, null, true);
    const root = w.adopted[0];
    const child = w.species.find((s) => s.id !== root)!;
    child.parent = root;
    // (listed after its parent, as a species born here is)
    w.species.splice(w.species.indexOf(child), 1);
    w.species.push(child);
    ui().adoptLine(child.id, false);
    expect(w.adopted).toEqual([]);
  });
});

describe('a world that keeps living while the page is closed', () => {
  const HOUR = 3_600_000;
  const MIN = 60_000;
  /** when the browser last kept the valley, once every write asked for has landed */
  const keptAt = async () => {
    await valleyKept();
    return env.valley.at;
  };

  it('owes ten days an hour, up to a year, taken once', () => {
    livedIn();
    oweFor(30 * MIN);
    expect(takeOwed()).toBe(5 * DAY_LENGTH);
    expect(takeOwed()).toBe(0);
    oweFor(30 * HOUR);
    expect(takeOwed()).toBe(YEAR_DAYS * DAY_LENGTH);
    oweFor(4 * MIN);
    expect(takeOwed()).toBe(0);
  });

  it('owes nothing with the setting off: the world is kept as it was left', () => {
    livedIn();
    useSettings.getState().setGameplay({ catchUp: false });
    try {
      oweFor(5 * HOUR);
      expect(takeOwed()).toBe(0);
    } finally {
      useSettings.getState().setGameplay({ catchUp: true });
    }
  });

  it('owes nothing once another world is put in place', () => {
    const json = livedIn();
    oweFor(HOUR);
    installWorld(SETUP, json);
    expect(takeOwed()).toBe(0);
  });

  it('keeps the old time while a pass is owed: a page closed first owes it', async () => {
    livedIn();
    const before = Date.now();
    oweFor(12 * MIN);
    autosave();
    const held = (await keptAt())!;
    expect(held).toBeLessThanOrEqual(before - 12 * MIN + 1000);
    expect(held).toBeGreaterThan(before - 12 * MIN - 1000);
    // the pass runs and lands: kept now with the time now, and nothing owed again
    const owed = takeOwed();
    const json = saveWorld(getWorld());
    useWorldUi.getState().fastForward(owed, 'two days', true, true);
    autosave();
    expect(await keptAt()).toBe(held);
    const ran = watchedOn(json, owed, FAST_STEP);
    env.FakeWorker.made[0].say({ type: 'done', ...ran });
    expect(await keptAt()).toBeGreaterThanOrEqual(before);
    const chron = useWorldUi.getState().chronicle!;
    expect(chron.away).toBeDefined();
    expect(chron.away!.days).toBeCloseTo(2, 3);
    expect(useWorldUi.getState().peaks).toEqual(ran.watch.peaks);
    expect(takeOwed()).toBe(0);
  });

  it('lets the time go when the pass fails, not owe it on every visit', async () => {
    livedIn();
    const before = Date.now();
    oweFor(HOUR);
    useWorldUi.getState().fastForward(takeOwed(), 'ten days', true, true);
    env.FakeWorker.made[0].say({ type: 'error', message: 'stopped' });
    autosave();
    expect(await keptAt()).toBeGreaterThanOrEqual(before);
  });

  it('an ordinary pass of time says nothing of being away', () => {
    const json = livedIn();
    useWorldUi.getState().fastForward(60, 'a minute');
    env.FakeWorker.made[0].say({ type: 'done', ...watchedOn(json, 60) });
    expect(useWorldUi.getState().chronicle?.away).toBeUndefined();
  });
});
