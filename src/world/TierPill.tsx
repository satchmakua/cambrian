/**
 * A grade's name as a small pill in its colour, and the class that frames a card in it (src/sim/rarity.ts).
 */
import type { ReactElement } from 'react';
import { TIERS, type Tier } from '../sim/rarity';

/**
 * The classes that frame a card in its grade: none for Common, which keeps the plain glass edge.
 *
 * @param tier - The grade.
 * @returns The classes, with a leading space, or an empty string.
 */
export function gradedClass(tier: Tier): string {
  return tier > 0 ? ` graded tier-${TIERS[tier].id}` : '';
}

/**
 * A grade's name, in its colour.
 *
 * @param props - The pill's props.
 * @param props.tier - The grade.
 * @returns The pill.
 */
export function TierPill({ tier }: { tier: Tier }): ReactElement {
  const t = TIERS[tier];
  return (
    <span className={`tier-pill tier-${t.id}`} title={`${t.name}: ${t.says}`}>
      {t.name}
    </span>
  );
}
