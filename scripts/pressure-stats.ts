/**
 * Which stats each of the breeder's pressures pushes: every slider run both ways from two
 * bodies of each of sixteen kinds, and the stats of what it bred set against what it
 * began with. `src/sim/pushes.ts` is written from this table.
 *
 *   npx vite-node scripts/pressure-stats.ts
 */
import { genomeOfMorphotype } from '../src/engine/random';
import { grow } from '../src/engine/grow';
import { runGenerations, ZERO_PRESSURE } from '../src/engine/pressures';
import { STAT_IDS, statsOfBody, type StatId } from '../src/sim/stats';
import { PUSH_AXES } from '../src/sim/pushes';

const KINDS = [
  'felid',
  'canid',
  'ungulate',
  'rodent',
  'crab',
  'insect',
  'raptor',
  'songbird',
  'shark',
  'fish',
  'crocodile',
  'serpent',
  'ursid',
  'anuran',
  'dragon',
  'primate',
];
const GENERATIONS = 15;
const starts = KINDS.flatMap((k) => [
  genomeOfMorphotype(3, k),
  genomeOfMorphotype(11, k),
]);
for (const axis of PUSH_AXES) {
  for (const way of [-1, 1]) {
    const up = new Map<StatId, number>(),
      down = new Map<StatId, number>();
    const moved = new Map<StatId, number[]>(STAT_IDS.map((id) => [id, []]));
    starts.forEach((g, i) => {
      const path = runGenerations(
        g,
        { ...ZERO_PRESSURE, [axis]: way },
        GENERATIONS,
        900 + i,
      );
      const a = statsOfBody(grow(g)),
        b = statsOfBody(grow(path[path.length - 1]));
      for (const id of STAT_IDS) {
        const r = a[id] > 0 ? b[id] / a[id] - 1 : b[id] > 0 ? 1 : 0;
        moved.get(id)!.push(r);
        if (r > 0.02) up.set(id, (up.get(id) ?? 0) + 1);
        if (r < -0.02) down.set(id, (down.get(id) ?? 0) + 1);
      }
    });
    const said = STAT_IDS.map((id) => {
      const u = up.get(id) ?? 0,
        d = down.get(id) ?? 0;
      const med = moved.get(id)!.sort((x, y) => x - y)[starts.length >> 1];
      const sure = Math.abs(u - d) / starts.length >= 0.4;
      return `${sure ? (u > d ? '+' : '−') : ' '}${id} ${u}/${d} ${Math.round(med * 100)}%`;
    });
    console.log(`${axis} ${way > 0 ? 'high' : 'low'}:  ${said.join('  ')}`);
  }
}
