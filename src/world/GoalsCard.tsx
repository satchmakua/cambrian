/**
 * The goals card, and the insight bar on the World's top bar that opens it. The card
 * shows the three goals open now with how far along each is, what insight there is to
 * spend, and what it is being saved for, with the way to buy it without leaving the
 * world.
 */
import { type ReactElement, useMemo, useState } from 'react';
import { insightOf, savingFor, UNLOCKS, useProfile, type Unlock } from '../ui/profile';
import { openGoals, sightOf } from '../ui/goals';
import { UNLOCK_USE, unlockName, unlockSays } from '../ui/unlockWords';
import { Icon } from '../ui/menu/icons';
import { getWorld, useWorldUi } from './worldStore';

/** The insight there is, and how near it is to the next unlock: a button that opens the goals. */
export function InsightBar(): ReactElement {
  const profile = useProfile();
  const open = useWorldUi((s) => s.goalsOpen);
  const setOpen = useWorldUi((s) => s.setGoalsOpen);
  const have = insightOf(profile);
  const next = savingFor(profile);
  const enough = next !== null && have >= next.cost;
  const said = next
    ? `${have} of ${next.cost} insight toward: ${unlockName(next)}`
    : `${have} insight`;
  return (
    <button
      className={`insight-bar${open ? ' active' : ''}${enough ? ' enough' : ''}`}
      onClick={() => setOpen(!open)}
      aria-pressed={open}
      aria-label={`Goals and insight: ${said}`}
      data-guide="insight"
      title={`goals, and the insight they earn. ${said}${enough ? ': enough to open it' : ''}`}
    >
      <Icon name="insight" />
      <b>{next ? `${have}/${next.cost}` : have}</b>
      {next && (
        <span className="insight-gauge" aria-hidden="true">
          <i style={{ width: `${Math.min(1, have / next.cost) * 100}%` }} />
        </span>
      )}
    </button>
  );
}

/** The goals card. `time`: the world's clock, at each reading of which the standings are taken again. */
export function GoalsCard({
  time,
  onClose,
}: {
  time: number;
  onClose: () => void;
}): ReactElement {
  const profile = useProfile();
  const passed = useWorldUi((s) => s.passedGoals);
  const passGoal = useWorldUi((s) => s.passGoal);
  const w = getWorld();
  const goals = useMemo(
    () => openGoals(profile, sightOf(w, profile.bestiary), passed),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [profile, passed, w, time],
  );
  return (
    <div className="release-card goals-card" role="dialog" aria-label="Goals">
      <div className="critter-head">
        <h3>Goals</h3>
        <button
          onClick={onClose}
          className="round close"
          title="close"
          aria-label="Close"
        >
          <Icon name="close" />
        </button>
      </div>
      <ul className="goals-list">
        {goals.map((g) => (
          <li key={g.id}>
            <b>{g.title}</b>
            <span className="goal-pay" title="what it pays when you reach it">
              +{g.insight} <Icon name="insight" />
            </span>
            <p>{g.asks}</p>
            {g.standing && (
              <>
                <span className="goal-gauge" aria-hidden="true">
                  <i style={{ width: `${g.standing.f * 100}%` }} />
                </span>
                <small>{g.standing.text}</small>
              </>
            )}
            {!g.id.startsWith('scenario:') && (
              <button
                className="mini"
                onClick={() => passGoal(g.id)}
                title="put it aside for another (it still pays if you reach it)"
                aria-label={`Another goal in place of ${g.title}`}
              >
                <Icon name="again" />
              </button>
            )}
          </li>
        ))}
        {goals.length === 0 && <li className="quiet">Every goal there is, reached.</li>}
      </ul>
      {w.god.on && <p className="doing">God mode is on: nothing pays until it is off.</p>}
      <Spend />
    </div>
  );
}

/** What insight buys: what is there to spend, the unlock being saved for, and the way to buy it. */
function Spend(): ReactElement {
  const profile = useProfile();
  const [bought, setBought] = useState<Unlock | null>(null);
  const have = insightOf(profile);
  const next = savingFor(profile);
  const locked = UNLOCKS.filter((u) => !profile.unlocked.includes(u.id));
  const short = next ? next.cost - have : 0;
  return (
    <section className="goals-spend">
      <h4>
        <Icon name="insight" /> {have} insight to spend
      </h4>
      <p>
        Goals pay it, and so do discoveries: firsts your worlds reach by evolving. It
        opens new animals, planets and games.
      </p>
      {bought && (
        <p className="goals-bought">
          <b>{unlockName(bought)}</b> is yours.{' '}
          {bought.kind === 'kind'
            ? 'Find it in the breeder, in the list beside New random creature.'
            : 'Find it under New game.'}
        </p>
      )}
      {next && (
        <>
          <label>
            saving for
            <select
              value={next.id}
              onChange={(e) => {
                setBought(null);
                useProfile.getState().saveFor(e.target.value);
              }}
            >
              {locked.map((u) => (
                <option key={u.id} value={u.id} title={unlockSays(u)}>
                  {unlockName(u)} · {u.cost}
                </option>
              ))}
            </select>
            <button
              className="go"
              data-guide="spend"
              disabled={short > 0}
              onClick={() => useProfile.getState().buy(next.id) && setBought(next)}
              title={
                short > 0
                  ? `${short} more insight to go`
                  : `open it for ${next.cost} insight`
              }
            >
              {short > 0 ? `${short} to go` : `open for ${next.cost}`}
            </button>
          </label>
          <p className="doing">
            {unlockSays(next)} {UNLOCK_USE[next.kind]}
          </p>
        </>
      )}
    </section>
  );
}
