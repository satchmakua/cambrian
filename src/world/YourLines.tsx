/**
 * Your lines: the head of the census. Every line the player has let into this world, how
 * many of it live, how far it has come from the creature first let go, and the way to it;
 * and, while the creature in the breeder has never been let in here, the way to let it
 * in.
 */
import type { ReactElement } from 'react';
import type { Genome } from '../engine/genome';
import { howItDiffers } from '../sim/lineage';
import type { Line } from '../sim/lines';
import { dayNumber, DAY_LENGTH, speciesById } from '../sim/world';
import { usePortrait } from '../viewer/portrait';
import { Icon } from '../ui/menu/icons';
import { getWorld, useWorldUi } from './worldStore';

/** what the bar under a line shows */
const DRIFT_TITLE =
  'how far its bodies have come from the first one let go: full is a new species’ worth';

/**
 * How far a line has come, in words: "much as it was", "changing a little"…
 *
 * @param l - The line.
 * @returns The words.
 */
export function driftWords(l: Line): string {
  if (l.first !== l.name) return `was the ${l.first}`;
  if (l.drift < 0.12) return 'much as it was';
  if (l.drift < 0.3) return 'changing a little';
  if (l.drift < 0.6) return 'changed';
  if (l.drift < 0.9) return 'much changed';
  return 'close to a new species';
}

/**
 * The list. `waiting`: the breeder's creature, when it has never been let in here;
 * `onSee` goes to a line, `onRelease` opens the release card.
 */
export function YourLines({
  lines,
  waiting,
  onSee,
  onRelease,
}: {
  lines: readonly Line[];
  waiting: Genome | null;
  onSee: (l: Line) => void;
  onRelease: () => void;
}): ReactElement | null {
  const marks = useWorldUi((s) => s.marks);
  const setMarks = useWorldUi((s) => s.setMarks);
  if (lines.length === 0 && !waiting) return null;
  return (
    <section className="your-lines" aria-label="Your lines">
      <h4>
        Your lines
        {lines.some((l) => l.alive > 0) && (
          <button
            className={`mini${marks ? ' active' : ''}`}
            aria-pressed={marks}
            onClick={() => setMarks(!marks)}
            title={
              marks
                ? 'hide the stars over your animals'
                : 'put a star over each of your animals'
            }
            aria-label="Stars over your animals"
          >
            <Icon name={marks ? 'starred' : 'star'} />
          </button>
        )}
      </h4>
      <ul>
        {waiting && <Waiting genome={waiting} onRelease={onRelease} />}
        {lines.map((l) => (
          <Row key={l.root} l={l} onSee={() => onSee(l)} />
        ))}
      </ul>
    </section>
  );
}

function Waiting({
  genome,
  onRelease,
}: {
  genome: Genome;
  onRelease: () => void;
}): ReactElement {
  const url = usePortrait(genome);
  return (
    <li
      className="waiting"
      onClick={onRelease}
      title="the creature in your breeder has never been let in here"
    >
      <span className="sp-icon">{url && <img src={url} alt="" />}</span>
      <span className="line-said">
        <b>Your creature</b>
        <small>still in the breeder</small>
      </span>
      <button className="go">release</button>
    </li>
  );
}

function Row({ l, onSee }: { l: Line; onSee: () => void }): ReactElement {
  const w = getWorld();
  const sp = speciesById(w, l.lead);
  const root = speciesById(w, l.root);
  const now = sp?.film[sp.film.length - 1]?.genome ?? sp?.founder;
  const url = usePortrait(now);
  const gone = l.ended !== null;
  const kinds = l.species > 1 ? `${l.species} species · ` : '';
  const standing = `${kinds}gen ${l.generation} · ${driftWords(l)}`;
  const how = root && now ? howItDiffers(root.founder, now).join(', ') : '';
  const lasted = gone ? Math.max(1, Math.round((l.ended! - l.since) / DAY_LENGTH)) : 0;
  return (
    <li
      className={gone ? 'extinct' : ''}
      onClick={onSee}
      title={
        gone
          ? `died out on day ${dayNumber(l.ended!)}: its record`
          : `${how ? `since it was let go: ${how}. ` : ''}Click to fly to one of them`
      }
    >
      <span
        className="sp-icon"
        style={{ borderColor: `hsl(${Math.round(l.hue * 360)} 70% 55%)` }}
      >
        {url && <img src={url} alt="" />}
      </span>
      <span className="line-said">
        <b>{l.name}</b>
        <small>
          {gone ? `died out after ${lasted} day${lasted === 1 ? '' : 's'}` : standing}
        </small>
        {!gone && (
          <span
            className="drift"
            title={DRIFT_TITLE}
            role="img"
            aria-label={`drifted ${Math.round(l.drift * 100)}% of a new species’ worth`}
          >
            <i style={{ width: `${Math.min(100, l.drift * 100)}%` }} />
          </span>
        )}
      </span>
      <span className="sp-n">{gone ? '†' : l.alive}</span>
    </li>
  );
}
