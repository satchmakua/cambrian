/**
 * While you were away: the head of a pass of time run for the page's being closed
 * (sim/away.ts). How the player's own lines fared, the species that changed its form the
 * most, and the turns the world's story took, each with a button that flies the camera
 * there, or opens the record of what is no longer there to fly to.
 */
import type { ReactElement } from 'react';
import type { AwayDigest as Digest, AwayLine } from '../sim/away';
import { replayOf, type Moment } from '../sim/moments';
import { dayNumber, speciesById } from '../sim/world';
import { KIND_WORD, Morph, whenWords } from './Moments';
import { getWorld } from './worldStore';
import { Icon } from '../ui/menu/icons';

/**
 * Has a species any of its own alive, to fly to?
 *
 * @param id - The species' id.
 * @returns True when it has.
 */
function living(id: number): boolean {
  return (speciesById(getWorld(), id)?.alive ?? 0) > 0;
}

/**
 * The button by an entry: "fly there" where there is someone to fly to, else "its
 * record".
 *
 * @param props - The species, and what to do.
 * @returns The button.
 */
function SeeButton({
  id,
  onSee,
}: {
  id: number;
  onSee: (id: number) => void;
}): ReactElement {
  const here = living(id);
  return (
    <button
      className="see"
      onClick={() => onSee(id)}
      title={here ? 'the camera goes to one of them' : 'none lives now: open its record'}
    >
      {here ? 'fly there' : 'its record'}
    </button>
  );
}

/**
 * One of the player's lines as it fared: how many then and now, its best, and any end.
 *
 * @param l - The line.
 * @returns Its words.
 */
function lineWords(l: AwayLine): string {
  const parts = [`${l.before} → ${l.after} alive`];
  if (l.peak > Math.max(l.before, l.after)) parts.push(`${l.peak} at most`);
  if (l.species > 1) parts.push(`${l.species} species`);
  for (const r of l.back) {
    parts.push(`died out on day ${dayNumber(r.lost)}, back on day ${dayNumber(r.back)}`);
  }
  if (l.ended !== null) parts.push(`the last died on day ${dayNumber(l.ended)}`);
  return parts.join(' · ');
}

/**
 * How far a body moved, in words: against the distance at which a species takes a new
 * name.
 *
 * @param drift - The distance, as a fraction of that.
 * @returns The words.
 */
function driftWords(drift: number): string {
  if (drift >= 1) return 'far enough to be a new species';
  return `${Math.round(drift * 100)}% of the way to a new species`;
}

/**
 * The digest at the head of a pass of time away.
 *
 * @param props - The digest, the pass's moments, and what a button does with a species.
 * @returns The digest.
 */
export function AwayDigest({
  digest,
  moments,
  onSee,
}: {
  digest: Digest;
  moments: readonly Moment[];
  onSee: (species: number) => void;
}): ReactElement {
  const shown = replayOf(moments);
  const c = digest.change;
  const fromWords = c && c.from !== c.species ? ` (from the ${c.fromName})` : '';
  return (
    <div className="away-digest">
      {digest.lines.length > 0 && (
        <section className="away-lines">
          <h4>
            <Icon name="starred" /> Your lines
          </h4>
          <ul>
            {digest.lines.map((l) => (
              <li key={l.root} className={l.ended !== null ? 'ended' : ''}>
                <span>
                  <b>{l.name}</b> <small>{lineWords(l)}</small>
                </span>
                <SeeButton id={l.lead} onSee={onSee} />
              </li>
            ))}
          </ul>
        </section>
      )}
      <section className="away-change">
        <h4>The biggest change in form</h4>
        {c ? (
          <div className="away-change-row">
            {c.frames.length > 0 && <Morph frames={c.frames} step={700} />}
            <p>
              The <b>{c.name}</b>
              {fromWords} moved {driftWords(c.drift)}.
              <br />
              <SeeButton id={c.species} onSee={onSee} />
            </p>
          </div>
        ) : (
          <p className="quiet">No species changed its form enough to see.</p>
        )}
      </section>
      <section className="away-moments">
        <h4>
          What happened
          {moments.length > shown.length && (
            <small>
              {' '}
              · {shown.length} of {moments.length}
            </small>
          )}
        </h4>
        {shown.length === 0 ? (
          <p className="quiet">No species arose, changed its name or died out.</p>
        ) : (
          <ul>
            {shown.map((m) => (
              <li key={m.key} className={`away-moment moment-${m.kind}`}>
                <span>
                  <b>{KIND_WORD[m.kind]}</b>{' '}
                  {m.yours && (
                    <span className="mine" title="one of your lines">
                      <Icon name="starred" />{' '}
                    </span>
                  )}
                  <small>{whenWords(m.t)}</small>
                  <br />
                  {m.text.charAt(0).toUpperCase() + m.text.slice(1)}.
                </span>
                {m.species >= 0 && <SeeButton id={m.species} onSee={onSee} />}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
