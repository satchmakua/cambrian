/**
 * The game's screens — the breeder, and (each fetched when first opened) the Studio and the valley —
 * with the in-game menu over them.
 *
 * They live apart from the app's root so the main menu can come up without them: this file brings
 * the 3D library and the creature renderer with it, and is fetched when a game is entered.
 */
import { type ReactElement, lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { grow } from '../engine/grow';
import { coherence, describe } from '../engine/morphospace';
import { CreatureViewer } from '../viewer/CreatureViewer';
import { OffspringGallery } from '../viewer/OffspringGallery';
import { PressurePanel } from '../viewer/PressurePanel';
import { ShareBar } from '../viewer/ShareBar';
import { LineageTree } from '../viewer/LineageTree';
import { Menagerie } from '../viewer/Menagerie';
import { binKey, MENAGERIE_GRID } from '../viewer/archive';
import { downloadCreatureGlb } from '../viewer/exportGltf';
import { MORPHOTYPE_IDS } from '../engine/random';
import { traitsOf } from '../sim/traits';
import { swimsOnStage } from '../viewer/CreatureViewer';
// The valley and the Studio are loaded when they are first opened: neither is needed to draw the
// breeder.
// (a fetch that fails is tried once more; one that keeps failing is shown by the screen boundary)
// (the valley kept in the browser is read before the screen opens: it resumes, rather than starting afresh)
const WorldView = lazy(fetching(() => Promise.all([import('../world/WorldView'), valleyReady()]).then(([m]) => ({ default: m.WorldView }))));
const Studio = lazy(fetching(() => import('../viewer/Studio').then((m) => ({ default: m.Studio }))));
const PlantScreen = lazy(
  fetching(() => import('./PlantScreen').then((m) => ({ default: m.PlantScreen }))),
);
import { useStore, type GameView } from './store';
import { isOpen, lockedName, useProfile, unlockOf } from './profile';
import { unlockSays } from './unlockWords';
import { NameEditor } from './NameEditor';
import { glossOf, taxonOf } from '../sim/taxa';
import { useWorldUi, valleyReady } from '../world/worldStore';
import { fetching } from './ScreenBoundary';
import { noGpu, settleGraphics, slowGpuHint } from './gpu';
import { typingIn } from './keys';
import { statChanges, statsOfBody } from '../sim/stats';
import { StatCard } from './StatSheet';
import { PauseMenu } from './menu/PauseMenu';
import { Icon } from './menu/icons';
import { LoweredNotice, VALLEY_SLOW, useSlowMachine } from './menu/panels';
import { HARNESS } from './settings';
import { LoadingGate } from './LoadingGate';
import { Guide } from './GuideCard';
import { NO_REPORTS, foundSlow, gateSteps, type GateReports } from './gate';
import type { StageStatus } from '../viewer/pace';

// Before any of these screens mounts a canvas: a browser drawing without a graphics card starts at
// the Low quality. (Here — run once, when this code arrives — and not at the page's start: see gpu.ts.)
settleGraphics();

// Dev/headless: ?bare=1 renders just the creature full-bleed (no UI chrome) for clean face shots.
const BARE = import.meta.env.DEV && typeof location !== 'undefined' && new URLSearchParams(location.search).get('bare') === '1';

/**
 * Each screen is shown from behind a loading screen, once it is ready to play (a capture harness's
 * page goes without: it shoots the screen as it comes).
 */
const GATED = !BARE && !HARNESS;
/**
 * how long a screen must have been ready, without a break, before the loading screen lifts (ms): a
 * canvas can draw a first frame whole before what it shows has arrived in it
 */
const READY_HOLD_MS = 300;
/**
 * …and where the drawing was found slow on built-in graphics, long enough to read the line saying
 * what draws it (ms)
 */
const HINT_HOLD_MS = 4000;

/** The game being played: whichever of its screens is up. */
export function Game(): ReactElement {
  const nodes = useStore((s) => s.nodes);
  const currentId = useStore((s) => s.currentId);
  const offspring = useStore((s) => s.offspring);
  const symmetryMode = useStore((s) => s.symmetryMode);
  const pressure = useStore((s) => s.pressure);
  const newCreature = useStore((s) => s.newCreature);
  const promote = useStore((s) => s.promote);
  const selectNode = useStore((s) => s.selectNode);
  const reroll = useStore((s) => s.reroll);
  const importString = useStore((s) => s.importString);
  const setSymmetryMode = useStore((s) => s.setSymmetryMode);
  const setPressure = useStore((s) => s.setPressure);
  const setCoherence = useStore((s) => s.setCoherence);
  const runDirected = useStore((s) => s.runDirected);
  const menagerie = useStore((s) => s.menagerie);
  const loadCell = useStore((s) => s.loadCell);
  const skinMode = useStore((s) => s.skinMode);
  const setSkinMode = useStore((s) => s.setSkinMode);
  const morphoFilter = useStore((s) => s.morphoFilter);
  const profile = useProfile();
  const setMorphoFilter = useStore((s) => s.setMorphoFilter);
  const motion = useStore((s) => s.motion);
  const setMotion = useStore((s) => s.setMotion);
  const view = useStore((s) => s.view);
  const setView = useStore((s) => s.setView);
  const worldEpoch = useWorldUi((s) => s.epoch);
  const adopt = useStore((s) => s.adopt);

  const current = nodes[currentId];
  const genome = current.genome;
  // the lineage's first creature: if it was taken home from the valley, the line released is a branch
  // of its species there
  const lineageRoot = useMemo(() => {
    let n = current;
    for (let i = 0; i < 1e6 && n.parentId !== null && nodes[n.parentId]; i++) n = nodes[n.parentId];
    return n.genome;
  }, [nodes, current]);
  const generation = current.generation;
  const phenotype = useMemo(() => grow(genome), [genome]);
  // every hook runs before the screen-switching returns below (rules of hooks)
  const vibe = useMemo(() => coherence(phenotype), [phenotype]);
  // (what the creature is called: the player's name for it, or nothing yet. A world
  // names the species it founds by its own lights: a binomial here would change on
  // release)
  const renameCreature = useStore((s) => s.renameCreature);
  // (a swimmer swims in place where a walker walks)
  const swimmer = useMemo(() => swimsOnStage(traitsOf(phenotype)), [phenotype]);
  const currentCell = useMemo(() => binKey(describe(phenotype)), [phenotype]);

  // (a directed run, and what it did to the stats: the three that moved furthest)
  const runAndTell = useCallback(
    (generations: number) => {
      const changed = runDirected(generations);
      const s = useStore.getState();
      const now = statsOfBody(grow(s.nodes[s.currentId].genome));
      const moved = statChanges(statsOfBody(phenotype), now).filter((c) => c.id !== 'speed').slice(0, 3);
      return { changed, stats: moved.length > 0 ? `Its stats since: ${moved.map((c) => c.text).join(', ')}.` : '' };
    },
    [runDirected, phenotype],
  );

  // the in-game menu: Esc (or a screen's ☰) opens it over whichever screen is up
  // (dev: ?pause=1 opens it, for inspection captures)
  const [paused, setPaused] = useState(() => import.meta.env.DEV && typeof location !== 'undefined' && new URLSearchParams(location.search).get('pause') === '1');
  const [menuAt, setMenuAt] = useState<'home' | 'settings'>('home'); // the screen the menu opens on
  const openMenu = useCallback(() => {
    setMenuAt('home');
    setPaused(true);
  }, []);
  const openSettings = useCallback(() => {
    setMenuAt('settings');
    setPaused(true);
  }, []);
  const closeMenu = useCallback(() => setPaused(false), []);
  const slowMachine = useSlowMachine();
  // Where the browser draws without a graphics card every first frame holds the page for seconds:
  // the creature is drawn first, and the litter only after it — a click gets in between the two.
  // (and not under the open menu, which should have the machine to itself)
  const [litterOn, setLitterOn] = useState(() => !noGpu());
  const [heroShown, setHeroShown] = useState(false);
  const onHeroShown = useCallback(() => setHeroShown(true), []);
  useEffect(() => {
    if (litterOn || !heroShown || paused) return;
    const t = setTimeout(() => setLitterOn(true), 300);
    return () => clearTimeout(t);
  }, [litterOn, heroShown, paused]);
  // (the screens read this to stop drawing while the menu is over them — and it is taken down with
  // the game's screens when the player leaves for the main menu, whose own stage reads it too)
  const setMenuOpen = useStore((s) => s.setMenuOpen);
  useEffect(() => {
    setMenuOpen(paused);
    return () => setMenuOpen(false);
  }, [paused, setMenuOpen]);

  // The loading screen (gate.ts, LoadingGate): a screen is mounted behind it and let in only once it is
  // ready to play — its shaders built, its first frames drawn whole and measured (and the graphics
  // lowered and measured again, where they were slow). What the screens report is kept for the screen
  // being opened (a screen changed to, or a valley loaded, starts with nothing reported), and only
  // until it is let in: after that a pick's new shaders are the stage's own business.
  const gameView: GameView = view === 'menu' ? 'breed' : view;
  const gateKey = gameView === 'world' ? `world:${worldEpoch}` : gameView;
  // (a plant sent to the world to be sown is put away when the game goes to another
  // screen; not on the world view's own remount, which a new world brings)
  useEffect(() => {
    if (view !== 'world' && view !== 'menu') useWorldUi.getState().setSowing(null);
  }, [view]);
  const [reports, setReports] = useState<GateReports>(NO_REPORTS);
  const [reportsFor, setReportsFor] = useState(gateKey);
  if (reportsFor !== gateKey) {
    setReportsFor(gateKey);
    setReports(NO_REPORTS);
  }
  const [entered, setEntered] = useState<string | null>(null);
  const gated = GATED && entered !== gateKey;
  const { steps, ready } = gateSteps(gameView, reports);
  const hint = foundSlow(reports) ? slowGpuHint() : null;
  useEffect(() => {
    if (!gated || !ready) return;
    const t = setTimeout(() => setEntered(gateKey), hint ? HINT_HOLD_MS : READY_HOLD_MS);
    return () => clearTimeout(t);
  }, [gated, ready, gateKey, hint]);
  const listening = useRef(gated);
  listening.current = gated;
  const onHeroStatus = useCallback((hero: StageStatus) => listening.current && setReports((r) => ({ ...r, hero })), []);
  const onLitter = useCallback((drawn: number, total: number) => listening.current && setReports((r) => (r.litter.drawn === drawn && r.litter.total === total ? r : { ...r, litter: { drawn, total } })), []);
  const onWorldStatus = useCallback((world: StageStatus) => listening.current && setReports((r) => ({ ...r, world })), []);
  const onStudioStatus = useCallback((studio: StageStatus) => listening.current && setReports((r) => ({ ...r, studio })), []);
  // (nothing behind it can be clicked, focused or pressed with a key while it is up)
  const behind = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (behind.current) behind.current.inert = gated;
  }, [gated]);
  // (the cards over the breeder's stage, its own and the guide's: the creature is framed in what they leave open)
  const [hudCard, setHudCard] = useState<HTMLElement | null>(null);
  const [guideCard, setGuideCard] = useState<HTMLElement | null>(null);
  const [statCard, setStatCard] = useState<HTMLElement | null>(null);
  const stageCovers = useMemo(() => [hudCard, statCard, guideCard], [hudCard, statCard, guideCard]);
  const gate = GATED ? (
    <LoadingGate
      key={gateKey}
      screen={gameView}
      steps={steps}
      open={!gated}
      hint={hint}
      onMenu={() => setView('menu')}
      onEnter={() => setEntered(gateKey)}
    />
  ) : null;

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      // (the open menu handles its own Esc; a key held down opens it once, not on every repeat; and the
      // loading screen has no menu behind it)
      if (e.key !== 'Escape' || e.repeat || paused || gated || typingIn(e.target)) return;
      openMenu();
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [paused, gated, openMenu]);
  const pause = paused ? <PauseMenu onClose={closeMenu} start={menuAt} /> : null;

  if (BARE) {
    return (
      <div style={{ position: 'fixed', inset: 0, background: '#0d2338' }}>
        <CreatureViewer phenotype={phenotype} skinMode={skinMode} />
      </div>
    );
  }
  const screen = (s: JSX.Element) => (
    <>
      <div ref={behind} className="screen-behind">
        {s}
      </div>
      {/* (the guided first game's card, over whichever screen is up: not over the menu or a loading screen) */}
      <Guide hidden={paused || gated} onCard={view === 'breed' ? setGuideCard : undefined} />
      {pause}
      {gate}
    </>
  );
  if (view === 'world') {
    return screen(
      <Suspense fallback={<ScreenLoading />}>
        <WorldView
          key={worldEpoch}
          founder={genome}
          lineageRoot={lineageRoot}
          onExit={() => setView('breed')}
          onPlants={() => setView('plants')}
          onMenu={openMenu}
          onAdopt={(g) => {
            adopt(g);
            setView('breed');
          }}
          onStatus={onWorldStatus}
        />
      </Suspense>,
    );
  }
  if (view === 'plants') {
    return screen(
      <Suspense fallback={<ScreenLoading />}>
        <PlantScreen
          onView={setView}
          onMenu={openMenu}
          onSettings={openSettings}
          onStatus={onHeroStatus}
        />
      </Suspense>,
    );
  }
  if (view === 'studio') {
    return screen(
      <Suspense fallback={<ScreenLoading />}>
        <Studio genome={genome} skinMode={skinMode} onSkinMode={setSkinMode} onAdopt={adopt} onExit={() => setView('breed')} onMenu={openMenu} onStatus={onStudioStatus} />
      </Suspense>,
    );
  }
  const menagerieCount = Object.keys(menagerie).length;

  return screen(
    <div className="app">
      <div className="top">
        <main className="stage-wrap">
          <CreatureViewer phenotype={phenotype} skinMode={skinMode} motion={motion} onShown={onHeroShown} onStatus={onHeroStatus} covers={stageCovers} />
          <div className="stage-cards">
          {/* (wide and short, across the top of the stage: the creature stands in the open below it) */}
          <header ref={setHudCard} className="hud glass">
            <div className="title-row">
              <h1>Cambrian</h1>
              <nav className="view-tabs">
                <button className="active">Breed</button>
                <button
                  onClick={() => setView('plants')}
                  title="breed plants, and sow them in the world"
                >
                  Plants
                </button>
                <button onClick={() => setView('studio')} title="inspect this creature from every angle">Studio</button>
                <button onClick={() => setView('world')} data-guide="world-tab" title={slowMachine ? VALLEY_SLOW : 'release creatures into a living ecosystem'}>
                  World{slowMachine && <small> · slow here</small>}
                </button>
                <button
                  className="go release"
                  onClick={() => {
                    useWorldUi.getState().setArriving(true);
                    setView('world');
                  }}
                  data-guide="send"
                  title="take this creature to the world and let it go: you say how many, and where"
                >
                  <Icon name="go" /> Release
                </button>
                <button className="menu-btn" onClick={openMenu} title="menu: save, load, settings, exit (Esc)" aria-label="Menu">
                  <Icon name="menu" />
                </button>
              </nav>
            </div>
            <div className="tag-row">
              <h2 className="creature-name">
                <NameEditor
                  name={current.name ?? ''}
                  given="no name"
                  renamed={!!current.name}
                  onRename={renameCreature}
                  what="creature"
                >
                  {current.name ?? <span className="unnamed">unnamed</span>}
                </NameEditor>
              </h2>
              <p className="tag" title={glossOf(vibe.nearest)}>
                {vibe.score > 0.55 ? '≈ ' : '~ valley near '}
                {taxonOf(vibe.nearest)} · {Math.round(vibe.score * 100)}%
              </p>
              <dl className="stats">
                <div>
                  <dt>generation</dt>
                  <dd>{generation}</dd>
                </div>
                <div>
                  <dt>seed</dt>
                  <dd>{hex(genome.seed)}</dd>
                </div>
                <div>
                  <dt>nodes</dt>
                  <dd>{phenotype.nodes.length}</dd>
                </div>
              </dl>
            </div>
            {/* (two to a line: a new creature and its symmetry, then how it is drawn and how it moves) */}
            <div className="hud-controls">
              <div className="roll-row">
                <button onClick={newCreature}>New random creature</button>
                <select
                  className="morpho-filter"
                  value={morphoFilter ?? ''}
                  onChange={(e) => setMorphoFilter(e.target.value || null)}
                  title="Bias new rolls to one morphotype"
                >
                  <option value="">any kind</option>
                  {MORPHOTYPE_IDS.map((id) => (
                    <option key={id} value={id} disabled={!isOpen(profile, 'kind', id)} title={kindTitle(id)}>
                      {lockedName(profile, 'kind', id)}
                    </option>
                  ))}
                </select>
              </div>
              <div className="modes far">
                <span>Symmetry</span>
                <div className="seg" role="radiogroup" aria-label="Symmetry">
                  {(['auto', 'bilateral', 'radial'] as const).map((m) => (
                    <button
                      key={m}
                      role="radio"
                      aria-checked={symmetryMode === m}
                      className={symmetryMode === m ? 'active' : ''}
                      onClick={() => setSymmetryMode(m)}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
              <div className="modes">
                <span>Skin</span>
                <div className="seg" role="radiogroup" aria-label="Skin">
                  {(['capsules', 'smooth', 'hybrid'] as const).map((m) => (
                    <button key={m} role="radio" aria-checked={skinMode === m} className={skinMode === m ? 'active' : ''} onClick={() => setSkinMode(m)}>
                      {m}
                    </button>
                  ))}
                </div>
              </div>
              {/* (its own gait, in place: the rig the valley moves it with, which the capsule kit has not) */}
              <div className="modes far">
                <span>Motion</span>
                <div className="seg" role="radiogroup" aria-label="Motion">
                  {(['stand', 'walk', 'run'] as const).map((m, i) => (
                    <button
                      key={m}
                      role="radio"
                      aria-checked={(skinMode === 'capsules' ? 'stand' : motion) === m}
                      className={(skinMode === 'capsules' ? 'stand' : motion) === m ? 'active' : ''}
                      onClick={() => setMotion(m)}
                      disabled={skinMode === 'capsules' && m !== 'stand'}
                      title={skinMode === 'capsules' ? 'the capsule kit has no skeleton to move: choose the smooth or hybrid skin' : MOTION_TITLE[i]}
                    >
                      {swimmer ? SWIM_WORDS[i] : m}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            {/* (the game lowered the graphics itself — perhaps a moment ago, on this very stage) */}
            <LoweredNotice onSettings={openSettings} />
          </header>
          <StatCard phenotype={phenotype} parent={current.parentId !== null ? nodes[current.parentId]?.genome ?? null : null} onCard={setStatCard} />
          </div>
        </main>

        <aside className="gallery">
          {litterOn ? <OffspringGallery offspring={offspring} parent={genome} generation={generation} onPick={promote} onReroll={reroll} onProgress={onLitter} /> : <p className="gallery-hint">Preparing the litter…</p>}
          <PressurePanel
            pressure={pressure}
            onChange={setPressure}
            onRun={runAndTell}
            coherence={genome.coherence ?? 1}
            onCoherence={setCoherence}
          />
          <ShareBar
          genome={genome}
          onImport={importString}
          onExport={() => downloadCreatureGlb(phenotype, skinMode !== 'capsules', `cambrian-${hex(genome.seed)}.glb`)}
        />
        </aside>
      </div>

      <section className="bottom">
        <div className="lineage">
          <div className="lineage-head">
            <b>Lineage</b>
            <span>click a creature to go back to it, or to branch a new line from it</span>
          </div>
          <div className="lineage-scroll">
            <LineageTree nodes={nodes} currentId={currentId} onSelect={selectNode} />
          </div>
        </div>
        <div className="menagerie">
          <div className="lineage-head">
            <b>Menagerie</b>
            <span>
              {menagerieCount} of {MENAGERIE_GRID * MENAGERIE_GRID}
            </span>
          </div>
          <div className="menagerie-scroll">
            <Menagerie entries={menagerie} currentKey={currentCell} onLoad={loadCell} />
          </div>
        </div>
      </section>
    </div>,
  );
}

/**
 * What a kind is, for its line in the list: its gloss in plain words (the one place,
 * with the new game's cast, a kind is picked with nothing else to go on), and, if it
 * is locked, what it is good at.
 *
 * @param id - The kind.
 * @returns The words.
 */
function kindTitle(id: string): string {
  const u = unlockOf('kind', id);
  const gloss = glossOf(id);
  return `${gloss.charAt(0).toUpperCase()}${gloss.slice(1)}.${u ? ` ${unlockSays(u)}` : ''}`;
}

/**
 * Shown for the moment a screen's code is fetched, the first time it is opened (behind the loading
 * screen, where there is one).
 */
function ScreenLoading() {
  return <div className="screen-loading">Loading…</div>;
}

/** the motion buttons' words for a swimmer, and what each shows */
const SWIM_WORDS = ['hold', 'swim', 'dart'] as const;
const MOTION_TITLE = ['at rest', 'its own gait, at a stroll, in place', 'its own gait, at its sprint, in place'] as const;

function hex(n: number): string {
  return '0x' + (n >>> 0).toString(16).padStart(8, '0');
}
