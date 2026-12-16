/**
 * The stat sheet: a body's ten stats (sim/stats.ts), each a number and a bar. The bar is
 * set against every kind of animal there is, half full being the middle of them. Given a
 * body to compare with (a parent, a founder), a tick marks where that one stands, and an
 * arrow says which way this one has gone.
 */
import { type ReactElement, useEffect, useMemo, useState } from 'react';
import type { Genome } from '../engine/genome';
import type { Phenotype } from '../engine/grow';
import { bodyOf } from '../sim/model';
import { traitsOf } from '../sim/traits';
import {
  barOf,
  livingWords,
  STAT,
  STAT_IDS,
  statChanges,
  statsOfBody,
  type Stats,
} from '../sim/stats';
import { Icon } from './menu/icons';
import { usePeek } from './peek';

/**
 * The ten stats, two to a line. `against`: another body's, marked on each bar; `than`:
 * what to call it ("its parent").
 */
export function StatSheet({
  stats,
  against,
  than = '',
}: {
  stats: Stats;
  against?: Stats | null;
  than?: string;
}): ReactElement {
  const changes = useMemo(
    () => new Map(against ? statChanges(against, stats).map((c) => [c.id, c]) : []),
    [against, stats],
  );
  return (
    <dl className="stat-sheet">
      {STAT_IDS.map((id) => {
        const s = STAT[id],
          v = stats[id],
          was = against?.[id];
        const c = changes.get(id);
        const can = v > 0;
        const beats = Math.round(barOf(id, v) * 100);
        const before =
          was === undefined ? '' : `; ${than}: ${was > 0 ? s.fmt(was) : 'none'}`;
        const more = can
          ? `${s.fmt(v)}, more than ${beats}% of animals${c ? `, ${c.text} on ${than}` : before}`
          : `it cannot${before}`;
        return (
          <div
            key={id}
            className={`stat${can ? '' : ' cannot'}${c ? (c.up ? ' up' : ' down') : ''}`}
            title={`${id}: ${s.says} (${more})`}
          >
            <dt>{id}</dt>
            <dd>
              {c && <i aria-hidden="true">{c.up ? '▲' : '▼'}</i>}
              {can ? s.fmt(v) : s.none}
            </dd>
            <span className="stat-bar" aria-hidden="true">
              <i style={{ width: `${barOf(id, v) * 100}%` }} />
              {was !== undefined && c && (
                <b style={{ left: `${barOf(id, was) * 100}%` }} />
              )}
            </span>
          </div>
        );
      })}
    </dl>
  );
}

const FOLD_KEY = 'cambrian.stats.folded';
/**
 * Whether the card starts folded: as it was left, or, the first time, where the window is
 * too narrow for it to stand beside the controls.
 *
 * @returns True when it does.
 */
function startsFolded(): boolean {
  try {
    const kept = localStorage.getItem(FOLD_KEY);
    if (kept !== null) return kept === '1';
  } catch {
    /* storage blocked: as if never set */
  }
  return typeof innerWidth === 'number' && innerWidth < 1280;
}

/**
 * The breeder's stat card: the creature on the stage against its parent, or, while one of
 * its young is pointed at, that one against the creature. `onCard` hands its element to
 * the stage, which frames the creature clear of it.
 */
export function StatCard({
  phenotype,
  parent,
  onCard,
}: {
  phenotype: Phenotype;
  parent: Genome | null;
  onCard: (el: HTMLElement | null) => void;
}): ReactElement {
  const young = usePeek((s) => s.young);
  const [folded, setFolded] = useState(startsFolded);
  // (a creature chosen is on the stage now, and no longer one of the litter)
  useEffect(() => usePeek.getState().look(null), [phenotype]);
  const own = statsOfBody(phenotype);
  const shown = young ? bodyOf(young).phenotype : phenotype;
  const stats = statsOfBody(shown);
  const against = young ? own : parent ? statsOfBody(bodyOf(parent).phenotype) : null;
  const traits = useMemo(() => traitsOf(shown), [shown]);
  const fold = () => {
    setFolded(!folded);
    try {
      localStorage.setItem(FOLD_KEY, folded ? '0' : '1');
    } catch {
      /* not kept: it lasts until the page closes */
    }
  };
  return (
    <section
      ref={onCard}
      className={`stat-card glass${folded ? ' shut' : ''}${young ? ' peeking' : ''}`}
      aria-label="Stats"
    >
      <header>
        <button
          className="fold"
          onClick={fold}
          title={folded ? 'show its stats' : 'fold its stats away'}
          aria-label={folded ? 'Show the stats' : 'Fold the stats'}
          aria-expanded={!folded}
        >
          <Icon name={folded ? 'unfold' : 'fold'} />
        </button>
        <h2>{young ? 'This young one' : 'Stats'}</h2>
        {!folded && (
          <small>
            {young ? 'against its parent' : against ? 'the tick is its parent' : ''}
          </small>
        )}
      </header>
      {!folded && (
        <>
          <StatSheet stats={stats} against={against} than="its parent" />
          <p>
            It {livingWords(traits)}; awake by {traits.nocturnal ? 'night' : 'day'}.
          </p>
        </>
      )}
    </section>
  );
}
