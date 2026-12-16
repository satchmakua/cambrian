/**
 * Weight and lift: how heavy a grown body is, and what its wings can carry of it. The sim
 * reads flight from them (sim/traits.ts), the viewer draws an open wing by them, and the
 * breeder's Wings pressure selects on them (pressures.ts), so a line bred for wings is
 * bred toward flying.
 */
import type { Phenotype } from './grow';

/**
 * A body's weight: its trunk's volume, and its limbs', which are thinner than they are
 * long.
 *
 * @param p - The grown body.
 * @returns The mass (bu³), never under 0.05.
 */
export function massOf(p: Phenotype): number {
  let mass = 0;
  for (const n of p.nodes) {
    const s = n.scale ?? [1, 1, 1];
    if (n.kind === 'spine') {
      mass += (4 / 3) * Math.PI * n.radius ** 3 * s[0] * s[1] * s[2] * 0.62;
    } else if (n.kind === 'limb' || n.kind === 'terminal') {
      mass += Math.PI * n.radius ** 2 * n.radius * 2 * 0.4;
    }
  }
  return Math.max(mass, 0.05);
}

/**
 * How far a wing opens, × the trunk's own span, from the wing's own size gene (its tip's
 * thickness over the trunk's girth: ~0.2–1 across every winged plan). The viewer draws
 * the wing by it (wingOpenSpan) and flight is reckoned from it, so what a wing looks like
 * and what it carries agree. Below WING_FLAP it shrinks toward a flap of skin: the first
 * step of a wing a line grows from nothing.
 */
export const WING_FLAP = 0.15;
/**
 * How far a wing opens, as a multiple of the trunk's span (see `WING_FLAP`).
 *
 * @param gene - The wing's size gene.
 * @returns The factor.
 */
export function wingSpanFactor(gene: number): number {
  return gene < WING_FLAP ? gene * ((0.55 + WING_FLAP) / WING_FLAP) : 0.55 + gene;
}

/**
 * What a body's wings carry: the open span they draw (as the viewer's wingOpenSpan sizes
 * it: off the trunk's length and girth, by the wing tip's thickness) squared, which is
 * the wing's area, against the body's weight. A bigger body needs disproportionately more
 * wing (area grows as the square, weight as the cube). From 0.4 a walker glides, from 0.8
 * it flies.
 *
 * @param p - The grown body.
 * @param s - Its linear size: the cube root of its mass.
 * @returns The lift, 0 without wings.
 */
export function wingLift(p: Phenotype, s: number): number {
  let wings = 0;
  let z0 = Infinity,
    z1 = -Infinity,
    girth = 0,
    tip = 0;
  for (const n of p.nodes) {
    if (n.kind === 'terminal' && n.part?.kind === 'wing') {
      wings++;
      tip = Math.max(tip, n.radius);
    }
    if (n.kind !== 'spine' || (n.segment ?? 0) !== 0) continue;
    z0 = Math.min(z0, n.pos[2] - n.radius);
    z1 = Math.max(z1, n.pos[2] + n.radius);
    girth = Math.max(girth, n.radius);
  }
  if (wings === 0) return 0;
  const trunk = Number.isFinite(z1 - z0) ? z1 - z0 : 1;
  const gene = Math.max(tip, 0.06) / Math.max(girth, 0.1);
  const span = Math.max(trunk * 1.15, girth * 3) * wingSpanFactor(gene);
  return (0.6 * (span / s) ** 2) / s;
}
