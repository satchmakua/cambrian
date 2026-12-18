/**
 * The bestiary, on the main menu: every species that has lived in the player's worlds (ui/bestiary.ts), a
 * page each, framed in its grade's colour, its portrait drawn from its genome when the page is shown (the
 * portraits' one offscreen stage, viewer/portrait.tsx). Filtered by kind, by where it lived and by grade;
 * and the checklist of every form there could be, each kind on land, in the water and in the air, in each
 * covering, the ones found lit in the colour of the best grade found in them.
 *
 * Fetched when first opened, with the portraits' renderer: the menu's first paint touches no WebGL.
 */
import { type ReactElement, useMemo, useState } from 'react';
import { decodeGenome } from '../../engine/share';
import type { Genome } from '../../engine/genome';
import { usePortrait } from '../../viewer/portrait';
import { TIERS, type Tier } from '../../sim/rarity';
import { kindWords } from '../../world/speciesWords';
import { taxonOf } from '../../sim/taxa';

const capital = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);
/**
 * What a page is headed by: the player's name, the binomial, or (a page from before
 * both) the group.
 *
 * @param e - The page.
 * @returns The name.
 */
const shownOf = (e: BestiaryEntry): string => e.called ?? e.latin ?? taxonOf(e.kind);
import { COVERINGS, FORM_COUNT, formKey, formsFound, KINDS, REALMS, type BestiaryEntry, type Realm } from '../bestiary';
import { useProfile } from '../profile';
import { Icon } from './icons';

/** how many pages are shown at first, and how many more each time */
const PAGE = 24;

const REALM_WORDS: Record<Realm, string> = { land: 'on land', water: 'in the water', air: 'in the air' };
const HABITAT_WORDS: Record<BestiaryEntry['habitat'], string> = { land: 'on land', water: 'in the water', amphibious: 'in and out of the water' };
const COVER_SHORT: Record<string, string> = { fur: 'Fu', feathers: 'Fe', scales: 'Sc', skin: 'Sk', chitin: 'Ch', plates: 'Pl', slime: 'Sl', crystal: 'Cr' };

/** One page: the species' portrait, its binomial and kind, its grade, and where and when it was first seen. */
function Page({ e }: { e: BestiaryEntry }): ReactElement {
  const genome = useMemo<Genome | null>(() => {
    try {
      return e.code ? decodeGenome(e.code) : null;
    } catch {
      return null;
    }
  }, [e.code]);
  const url = usePortrait(genome);
  const t = TIERS[e.tier];
  const [copied, setCopied] = useState(false);
  const copy = () => {
    if (!e.code) return;
    void navigator.clipboard?.writeText(e.code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    });
  };
  return (
    <article className={`bst-page tier-${t.id}${e.extinct ? ' gone' : ''}`} title={`${t.name}: ${t.says}`}>
      <div className="bst-shot">
        {url ? <img src={url} alt="" /> : <div className={genome ? 'ph' : 'ph lost'}>{genome ? '' : 'no specimen kept'}</div>}
        <span className="bst-tier">{t.name}</span>
      </div>
      <h4>{e.called ?? (e.latin ? <i>{e.latin}</i> : taxonOf(e.kind))}</h4>
      <p className="bst-kind">
        {e.called && e.latin ? (
          <>
            <i>{e.latin}</i>, {kindWords(e.kind)}
          </>
        ) : (
          capital(kindWords(e.kind))
        )}
        {e.bred && <em> · bred</em>}
      </p>
      <p className="bst-where">
        {HABITAT_WORDS[e.habitat]}
        {e.realm === 'air' && ', flying'} · {e.world || 'a world'}{e.planet ? ' (a planet)' : ''}, day {e.day}
      </p>
      {e.ancestor && (
        <p className="bst-from">
          from the {e.ancestor}
        </p>
      )}
      <p className="bst-end">
        {e.became ? (
          <>
            became the {e.became}
          </>
        ) : e.extinct ? (
          'died out'
        ) : (
          'living when last seen'
        )}
        {e.code && (
          <button className="plain bst-copy" onClick={copy} title="copy its genome as a code, to open in the breeder">
            <Icon name="copy" /> {copied ? 'copied' : 'code'}
          </button>
        )}
      </p>
    </article>
  );
}

/** The checklist: each kind's row, its forms by realm and covering, lit where one was found. */
function Checklist({ found }: { found: Map<string, Tier> }): ReactElement {
  return (
    <div className="bst-check" role="table" aria-label="The checklist of forms">
      <div className="bst-check-row head" role="row">
        <span className="bst-check-kind" />
        {REALMS.map((r) => (
          <span key={r} className="bst-check-realm" role="columnheader">
            {r}
          </span>
        ))}
      </div>
      <div className="bst-check-row sub" role="row">
        <span className="bst-check-kind" />
        {REALMS.map((r) => (
          <span key={r} className="bst-check-group">
            {COVERINGS.map((c) => (
              <span key={c} className="bst-check-cov" title={c}>
                {COVER_SHORT[c]}
              </span>
            ))}
          </span>
        ))}
      </div>
      {KINDS.map((k) => (
        <div key={k} className="bst-check-row" role="row">
          <span className="bst-check-kind">{taxonOf(k)}</span>
          {REALMS.map((r) => (
            <span key={r} className="bst-check-group">
              {COVERINGS.map((c) => {
                const t = found.get(formKey(k, r, c));
                return <i key={c} className={t === undefined ? 'cell' : `cell lit tier-${TIERS[t].id}`} title={`${taxonOf(k)}, ${REALM_WORDS[r]}, ${c}: ${t === undefined ? 'not found yet' : `found (${TIERS[t].name})`}`} />;
              })}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

/** The Bestiary screen: every species the player's worlds have known, and the checklist of forms. */
export default function BestiaryPanel(): ReactElement {
  const list = useProfile((s) => s.bestiary);
  const [kind, setKind] = useState<string>('all');
  const [realm, setRealm] = useState<Realm | 'all'>('all');
  const [tier, setTier] = useState<Tier | 'all'>('all');
  const [order, setOrder] = useState<'newest' | 'rarest'>('newest');
  const [shown, setShown] = useState(PAGE);
  const found = useMemo(() => formsFound(list), [list]);
  const kinds = useMemo(() => {
    const n = new Map<string, number>();
    for (const e of list) n.set(e.kind, (n.get(e.kind) ?? 0) + 1);
    return [...n.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  }, [list]);
  const byTier = useMemo(() => TIERS.map((_, i) => list.filter((e) => e.tier === i).length), [list]);
  const pages = useMemo(
    () =>
      list
        .filter((e) => (kind === 'all' || e.kind === kind) && (realm === 'all' || e.realm === realm) && (tier === 'all' || e.tier === tier))
        .sort((a, b) => (order === 'rarest' ? b.tier - a.tier : 0) || b.found - a.found || shownOf(a).localeCompare(shownOf(b))),
    [list, kind, realm, tier, order],
  );
  return (
    <div className="bestiary-screen">
      <p className="bst-sum">
        <b>{list.length}</b> species in your worlds · <b>{found.size}</b> of {FORM_COUNT} forms found
        {byTier.slice(2).some((n) => n > 0) && (
          <small>
            {' '}
            ·{' '}
            {TIERS.slice(2)
              .map((t, i) => (byTier[i + 2] > 0 ? `${byTier[i + 2]} ${t.name}` : ''))
              .filter(Boolean)
              .join(', ')}
          </small>
        )}
      </p>

      <div className="bst-filters">
        <label>
          <span>Kind</span>
          <select value={kind} onChange={(ev) => (setKind(ev.target.value), setShown(PAGE))} aria-label="Kind">
            <option value="all">every kind</option>
            {kinds.map(([k, n]) => (
              <option key={k} value={k}>
                {taxonOf(k)} ({n})
              </option>
            ))}
          </select>
        </label>
        <div className="seg" role="group" aria-label="Where it lived">
          {(['all', ...REALMS] as const).map((r) => (
            <button key={r} className={realm === r ? 'active' : ''} onClick={() => (setRealm(r), setShown(PAGE))}>
              {r === 'all' ? 'anywhere' : r}
            </button>
          ))}
        </div>
        <div className="seg bst-tiers" role="group" aria-label="Grade">
          <button className={tier === 'all' ? 'active' : ''} onClick={() => (setTier('all'), setShown(PAGE))}>
            every grade
          </button>
          {TIERS.map((t, i) => (
            <button key={t.id} className={`tier-${t.id}${tier === i ? ' active' : ''}`} onClick={() => (setTier(i as Tier), setShown(PAGE))} title={`${t.name}: ${t.says} (${byTier[i]})`}>
              <b /> {t.name}
            </button>
          ))}
        </div>
        <div className="seg" role="group" aria-label="Order">
          {(['newest', 'rarest'] as const).map((o) => (
            <button key={o} className={order === o ? 'active' : ''} onClick={() => setOrder(o)}>
              {o}
            </button>
          ))}
        </div>
      </div>

      {list.length === 0 ? (
        <p className="bst-empty">Nothing yet. Every species that lives in your worlds is written in here as it is first seen: the stocks you start from, every one that branches off them, every line you breed and release.</p>
      ) : pages.length === 0 ? (
        <p className="bst-empty">No species of yours is all of that.</p>
      ) : (
        <div className="bst-grid">
          {pages.slice(0, shown).map((e) => (
            <Page key={e.key} e={e} />
          ))}
        </div>
      )}
      {pages.length > shown && (
        <div className="bst-more">
          <button onClick={() => setShown(shown + PAGE)}>
            {Math.min(PAGE, pages.length - shown)} more of {pages.length - shown}
          </button>
        </div>
      )}

      <section className="bst-list">
        <h3>
          The checklist <small>· every kind on land, in the water and in the air, in every covering · {found.size} of {FORM_COUNT} found</small>
        </h3>
        <Checklist found={found} />
      </section>
    </div>
  );
}
