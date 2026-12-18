/**
 * The plant breeder: a plant on its stage, a tray of its seedlings to grow on from, its
 * family tree, its code, and Sow, which takes it into the world to stand in the place of
 * one of the world's plant species (the world's sowing card, world/SowCard.tsx).
 *
 * Fetched when it is first opened, as the Studio and the World are: the creature
 * breeder does not need it.
 */
import { type ReactElement, useCallback, useMemo, useState } from 'react';
import { growPlant } from '../engine/growPlant';
import { PLANT_PLAN_IDS, type PlantPlanId } from '../engine/plant';
import { PLANT_PLANS } from '../engine/plantPlans';
import { roleOf } from '../engine/plantBreed';
import { encodePlant } from '../engine/plantShare';
import { PlantViewer } from '../viewer/PlantViewer';
import { PlantTray } from '../viewer/PlantTray';
import { FamilyTree } from '../viewer/LineageTree';
import { CodeBar } from '../viewer/ShareBar';
import type { StageStatus } from '../viewer/pace';
import { useWorldUi } from '../world/worldStore';
import { Icon } from './menu/icons';
import { LoweredNotice } from './menu/panels';
import { usePlants, type PlantNode } from './plantStore';
import type { GameView } from './store';

/** each role's name, as the stage's card says it */
const STANDS_AS: Record<ReturnType<typeof roleOf>, string> = {
  tree: 'a tree',
  pine: 'a conifer',
  bush: 'a fruit bush',
  under: 'ground cover',
};

/**
 * A member's dot on the family tree: its leaves' colour (its bark's, where it has none),
 * and its plan and generation.
 *
 * @param n - The member.
 * @returns Its colour and words.
 */
function paint(n: PlantNode): { fill: string; title: string } {
  const g = n.genome;
  const c = g.leaf.count > 0 || g.crown.fill > 0.05 ? g.leafColour : g.bark;
  return {
    fill: `hsl(${pct(c.hue * 3.6)} ${pct(c.sat)}% ${pct(Math.min(0.75, c.light))}%)`,
    title: `gen ${n.generation} · ${PLANT_PLANS[g.plan].label} · ${hex(g.seed)}`,
  };
}

/** The plant breeder's screen. */
export function PlantScreen({
  onView,
  onMenu,
  onSettings,
  onStatus,
}: {
  /** go to another of the game's screens */
  onView: (v: GameView) => void;
  onMenu: () => void;
  onSettings: () => void;
  onStatus?: (s: StageStatus) => void;
}): ReactElement {
  const nodes = usePlants((s) => s.nodes);
  const currentId = usePlants((s) => s.currentId);
  const tray = usePlants((s) => s.tray);
  const { startFrom, pick, select, retray, importCode } = usePlants.getState();
  const current = nodes[currentId];
  const genome = current.genome;
  const form = useMemo(() => growPlant(genome), [genome]);
  const role = useMemo(() => roleOf(genome), [genome]);
  const code = useMemo(() => encodePlant(genome), [genome]);
  const [hudCard, setHudCard] = useState<HTMLElement | null>(null);
  const covers = useMemo(() => [hudCard], [hudCard]);
  const generations = Object.keys(nodes).length;

  const sow = useCallback(() => {
    useWorldUi.getState().setSowing(genome);
    onView('world');
  }, [genome, onView]);

  return (
    <div className="app plant-breeder">
      <div className="top">
        <main className="stage-wrap">
          <PlantViewer genome={genome} covers={covers} onStatus={onStatus} />
          <div className="stage-cards">
            <header ref={setHudCard} className="hud glass">
              <div className="title-row">
                <h1>Cambrian</h1>
                <nav className="view-tabs">
                  <button onClick={() => onView('breed')} title="breed creatures">
                    Breed
                  </button>
                  <button className="active">Plants</button>
                  <button
                    onClick={() => onView('world')}
                    title="the world your plants are sown in"
                  >
                    World
                  </button>
                  <button
                    className="go release"
                    onClick={sow}
                    data-guide="sow"
                    title={
                      'take this plant to the world: it grows wherever one of its ' +
                      'plant species grew'
                    }
                  >
                    <Icon name="sprout" /> Sow
                  </button>
                  <button
                    className="menu-btn"
                    onClick={onMenu}
                    title="menu: save, load, settings, exit (Esc)"
                    aria-label="Menu"
                  >
                    <Icon name="menu" />
                  </button>
                </nav>
              </div>
              <div className="tag-row">
                <p className="tag">
                  {PLANT_PLANS[genome.plan].label} stock · it would stand as{' '}
                  {STANDS_AS[role]}
                </p>
                <dl className="stats">
                  <div>
                    <dt>generation</dt>
                    <dd>{current.generation}</dd>
                  </div>
                  <div>
                    <dt>tall</dt>
                    <dd>{form.height.toFixed(1)}</dd>
                  </div>
                  <div>
                    <dt>seed</dt>
                    <dd>{hex(genome.seed)}</dd>
                  </div>
                </dl>
              </div>
              <div className="hud-controls">
                <div className="roll-row">
                  <button
                    onClick={() => startFrom(genome.plan)}
                    title="a fresh seedling of the same stock, and a new family tree"
                  >
                    New seedling
                  </button>
                  <select
                    className="morpho-filter"
                    value=""
                    onChange={(e) =>
                      e.target.value && startFrom(e.target.value as PlantPlanId)
                    }
                    title="start a new family tree from another stock"
                    aria-label="Start from another stock"
                  >
                    <option value="">start from another stock…</option>
                    {PLANT_PLAN_IDS.map((id) => (
                      <option key={id} value={id}>
                        {PLANT_PLANS[id].label}
                        {PLANT_PLANS[id].alien ? ' (not of this earth)' : ''}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <LoweredNotice onSettings={onSettings} />
            </header>
          </div>
        </main>

        <aside className="gallery">
          <PlantTray
            tray={tray}
            parent={genome}
            generation={current.generation}
            onPick={pick}
            onRetray={retray}
          />
          <CodeBar
            code={code}
            label="Plant code"
            tag="CAMP1"
            loadTitle="grow the pasted plant as a new family tree"
            onImport={importCode}
          />
        </aside>
      </div>

      <section className="bottom">
        <div className="lineage">
          <div className="lineage-head">
            <b>Family tree</b>
            <span>
              {generations} kept · click a plant to go back to it, or to branch a new line
              from it
            </span>
          </div>
          <div className="lineage-scroll">
            <FamilyTree
              nodes={nodes}
              currentId={currentId}
              onSelect={select}
              paint={paint}
            />
          </div>
        </div>
      </section>
    </div>
  );
}

/**
 * A share as a whole percent.
 *
 * @param x - The share, 0…1.
 * @returns It × 100, rounded.
 */
function pct(x: number): number {
  return Math.round(x * 100);
}

/**
 * A seed as hex.
 *
 * @param n - The seed.
 * @returns Its hex.
 */
function hex(n: number): string {
  return '0x' + (n >>> 0).toString(16).padStart(8, '0');
}
