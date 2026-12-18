/**
 * The sowing card: the plant breeder's plant, sent to the world, takes the place of one
 * of its plant species (engine/sow.ts). The card says which role it would stand in (a
 * tree, a conifer, a bush or ground cover, read from its genes, and changed with a
 * click), lists the role's species there, the commonest first (on a planet, the grounds'
 * own first, by how much of the land is theirs), and sows it in the one chosen. The
 * camera then goes to look at one.
 */
import { type ReactElement, useMemo, useState } from 'react';
import {
  floraOf,
  groundFloraOf,
  type GroundSpecies,
  type PlantRole,
} from '../engine/flora';
import { roleOf } from '../engine/plantBreed';
import { PLANT_PLANS } from '../engine/plantPlans';
import type { PlantGenome } from '../engine/plant';
import { defaultSlot } from '../engine/sow';
import { biomeOn, type PlanetGround } from '../sim/planetGround';
import type { PlanetSurface } from '../sim/planetSurface';
import type { Vec3 } from '../sim/sphere';
import { Icon } from '../ui/menu/icons';
import { askToSee } from './sown';
import { getWorld, isPlanet, useWorldUi } from './worldStore';

/** each role's name, one and many */
const ROLE_WORDS: Record<PlantRole, readonly [string, string]> = {
  tree: ['tree', 'trees'],
  pine: ['conifer', 'conifers'],
  bush: ['fruit bush', 'fruit bushes'],
  under: ['ground cover', 'ground cover'],
};

/** what each role is to the animals, said so the player knows nothing about it changes */
const ROLE_USE: Record<PlantRole, string> = {
  tree: 'Birds roost in it as they did in the trees it replaces.',
  pine: 'It stands where the conifers stood, and shelters what they sheltered.',
  bush: 'It bears the fruit the bushes bore, and the grazers feed from it as before.',
  under: 'It grows underfoot where the old cover grew.',
};

/** a ground's name, as the card says it */
const GROUND_WORDS: Record<string, string> = {
  wood: 'woodland',
  meadow: 'meadow',
  jungle: 'jungle',
  taiga: 'boreal forest',
  marsh: 'marsh',
  savanna: 'savanna',
  tundra: 'tundra',
  ice: 'ice',
  desert: 'desert',
  volcanic: 'volcanic fields',
  alien: 'alien groves',
  sand: 'shore',
  rock: 'bare rock',
};

/**
 * Where a planet's ground species grows, as the card says it.
 *
 * @param grounds - The grounds it is the own species of.
 * @param share - How much of the land those grounds cover (0…1), or null when unknown.
 * @returns The words, such as "the marsh's own, 12% of the land".
 */
function ownWords(grounds: readonly string[], share: number | null): string {
  const own = `the ${grounds.map((g) => GROUND_WORDS[g] ?? g).join(' and ')}'s own`;
  if (share === null) return own;
  return `${own}, ${Math.max(1, Math.round(share * 100))}% of the land`;
}

/** One species a sown plant could take the place of. */
interface Place {
  slot: number;
  /** its plan's name */
  name: string;
  /** where it grows, or how common it is */
  where: string;
  /** a plant the player sowed already stands in this place */
  yours: boolean;
}

/**
 * How much of a planet's land each ground covers, sampled at points spread evenly over
 * it.
 *
 * @param g - The planet's ground.
 * @returns Each ground's share of the land, 0…1.
 */
function landShares(g: PlanetGround): Record<string, number> {
  const N = 1500;
  const n: Record<string, number> = {};
  let land = 0;
  for (let i = 0; i < N; i++) {
    const y = 1 - (2 * (i + 0.5)) / N;
    const r = Math.sqrt(1 - y * y);
    const a = i * 2.399963229728653;
    const p: Vec3 = [Math.cos(a) * r, y, Math.sin(a) * r];
    const b = biomeOn(g, p);
    if (b === 'deep' || b === 'shallow') continue;
    land++;
    n[b] = (n[b] ?? 0) + 1;
  }
  for (const k of Object.keys(n)) n[k] /= Math.max(1, land);
  return n;
}

/** The card that sows the plant breeder's plant in the world on screen. */
export function SowCard({
  genome,
  onClose,
}: {
  genome: PlantGenome;
  onClose: () => void;
}): ReactElement {
  const w = getWorld();
  const planet = isPlanet(w);
  const home = planet ? 'world' : 'valley';
  const ground = planet ? (w.surface as PlanetSurface).ground : null;
  const flora = useMemo(
    () => (ground ? groundFloraOf(ground.seed) : floraOf(w.terrain.seed)),
    [ground, w.terrain.seed],
  );
  const shares = useMemo(() => (ground ? landShares(ground) : null), [ground]);
  const natural = useMemo(() => roleOf(genome), [genome]);
  const [role, setRole] = useState<PlantRole>(natural);
  useWorldUi((s) => s.sownAt);
  const sown = w.sown;

  // the role's species, and the order a plant is best put in them: a valley's commonest
  // first; a planet's grounds' own first, the most widespread ground first, then those
  // of no ground of their own
  const { places, order } = useMemo(() => {
    // (a valley's species have no grounds of their own)
    const list = flora[role] as Partial<GroundSpecies>[];
    const own = (s: Partial<GroundSpecies>): readonly string[] => s.grounds ?? [];
    const share = (s: Partial<GroundSpecies>) =>
      own(s).reduce((m, g) => Math.max(m, shares?.[g] ?? 0), 0);
    const rank = list
      .map((s, i) => ({ s, i }))
      .filter(({ s }) => !shares || own(s).length === 0 || share(s) > 0)
      .sort((a, b) => (shares ? share(b.s) - share(a.s) || a.i - b.i : a.i - b.i));
    const out: Place[] = rank.map(({ s, i }) => ({
      slot: i,
      name: s.plan ? PLANT_PLANS[s.plan].label : '',
      where:
        own(s).length > 0
          ? ownWords(own(s), shares ? share(s) : null)
          : i === 0
            ? `the ${home}'s commonest`
            : i === 1
              ? 'common'
              : 'rarer',
      yours: (sown ?? []).some((x) => x.role === role && x.slot === i),
    }));
    return { places: out, order: out.map((p) => p.slot) };
  }, [flora, role, shares, sown, home]);
  const [chosen, setChosen] = useState<Partial<Record<PlantRole, number>>>({});
  const slot = chosen[role] ?? defaultSlot(flora[role].length, role, sown, order);
  const words = ROLE_WORDS[role];
  const label = PLANT_PLANS[genome.plan].label.toLowerCase();

  const sowIt = () => {
    if (slot < 0) return;
    const was = places.find((p) => p.slot === slot);
    useWorldUi.getState().sowPlant(genome, role, slot);
    askToSee(role, slot);
    useWorldUi
      .getState()
      .notify(
        `Your ${label} grows wherever the ${was ? was.name.toLowerCase() : words[0]} ` +
          'grew. The camera goes to one.',
      );
    onClose();
  };

  return (
    <div className="release-card sow-card" data-guide="sow">
      <div className="critter-head">
        <h3>
          Sow your {label}
          <small>
            it takes one species&apos; place among the {home}&apos;s {words[1]}
          </small>
        </h3>
        <button
          onClick={onClose}
          className="round close"
          title="close"
          aria-label="Close"
        >
          <Icon name="close" />
        </button>
      </div>
      <p className="doing">
        It grows wherever the one it replaces grew, as thickly. {ROLE_USE[role]}
      </p>
      <div className="seg sow-roles" role="radiogroup" aria-label="Stands as">
        {(['tree', 'pine', 'bush', 'under'] as const).map((r) => (
          <button
            key={r}
            role="radio"
            aria-checked={role === r}
            className={role === r ? 'active' : ''}
            onClick={() => setRole(r)}
            title={
              r === natural
                ? 'what its genes make it'
                : `sow it as ${ROLE_WORDS[r][0]} all the same`
            }
          >
            {ROLE_WORDS[r][0]}
          </button>
        ))}
      </div>
      {places.length === 0 ? (
        <p className="doing">
          This {home} grows no {words[1]}: choose another way for it to stand.
        </p>
      ) : (
        <ul className="sow-places" role="listbox" aria-label="In the place of">
          {places.map((p) => (
            <li key={p.slot}>
              <button
                role="option"
                aria-selected={slot === p.slot}
                className={slot === p.slot ? 'active' : ''}
                onClick={() => setChosen((c) => ({ ...c, [role]: p.slot }))}
              >
                <b>{p.name}</b>
                <span>{p.where}</span>
                {p.yours && <em>yours now</em>}
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="release-row">
        <button
          className="go"
          onClick={sowIt}
          disabled={slot < 0}
          title="it takes this species' place for good, kept with the world"
        >
          <Icon name="sprout" /> Sow it here
        </button>
        <button onClick={onClose}>not now</button>
      </div>
    </div>
  );
}
