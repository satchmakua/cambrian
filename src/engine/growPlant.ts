/**
 * growPlant — a plant genome grown into its form, as `grow` grows a body (grow.ts).
 *
 * A pure function of the genome: the same genome always grows the same plant, on any
 * machine. Stems are grown breadth first (the trunks, then every bough, then every twig),
 * each a chain of links that bows, kinks and coils as its genes say; the outermost stems
 * carry the leaves. Flowers, fruit, bladders and caps go at the stems' tips, thorns along
 * them, roots round the foot, and a crown's mass inside the leaves. Every count is capped
 * (`PLANT_CAPS`), so a genome however wild grows a finite form: past a cap, growth stops,
 * and a stem that can no longer fork bears leaves instead.
 *
 * The form is plain numbers in bu, standing on y = 0 with its root at the origin (+Y up).
 * The viewer meshes it (world/plantMesh.ts).
 */
import { PLANT_CAPS as CAPS } from './bounds';
import { mulberry32, mix32 } from './rng';
import {
  clampPlant,
  type CrownShape,
  type LeafShape,
  type PlantGenome,
} from './plant';

/** A point or a direction. */
export type P3 = [number, number, number];

/** One link of a stem: a tapered cylinder from `a` (radius `ra`) to `b` (radius `rb`). */
export interface PlantStem {
  a: P3;
  b: P3;
  ra: number;
  rb: number;
  /** 0 a trunk, 1 a bough, 2 a twig …; -1 a root */
  depth: number;
}

/**
 * A leaf: its base, the way its midrib runs, the way its face looks, and its size (bu).
 */
export interface PlantLeaf {
  at: P3;
  dir: P3;
  face: P3;
  length: number;
  width: number;
  /** how far it curls down along its length */
  droop: number;
}

/**
 * What a round part is: a crown's mass of leaves, a fruit, a glowing bladder or a cap.
 */
export type PlantPartKind = 'mass' | 'fruit' | 'pod' | 'cap';

/** A round part: an ellipsoid at `at` with radii `r` (across, along `axis`, across). */
export interface PlantPart {
  kind: PlantPartKind;
  at: P3;
  r: P3;
  /** the way its second radius points (a cap's up, a pod's length) */
  axis: P3;
}

/** A flower: where it opens, the way it faces, its size (bu) and its petals. */
export interface PlantFlower {
  at: P3;
  face: P3;
  size: number;
  petals: number;
}

/** A thorn: its foot, the way it points, its length and its foot's radius. */
export interface PlantThorn {
  at: P3;
  dir: P3;
  length: number;
  r: number;
}

/** A plant grown: its parts in bu, what they are coloured, and how far it reaches. */
export interface PlantForm {
  stems: PlantStem[];
  leaves: PlantLeaf[];
  parts: PlantPart[];
  flowers: PlantFlower[];
  thorns: PlantThorn[];
  /** the leaves' outline (every leaf of a plant has the same) */
  leafShape: LeafShape;
  /** flutes round its stems (0: round) */
  ribs: number;
  /** hue, saturation, lightness of the bark, leaves, flowers, fruit and glow */
  colours: { bark: P3; leaf: P3; flower: P3; fruit: P3; glow: P3 };
  /** light of its own (0…1) and gloss (0…1) */
  glow: number;
  gloss: number;
  deciduous: boolean;
  /** the top of it (bu) */
  height: number;
  /** its furthest reach from its upright axis (bu) */
  reach: number;
  /** the lowest point of it (bu; a root may go a little under the ground) */
  low: number;
}

const SALT = 0x91a47;
const GOLDEN = 2.399963229728653; // radians

const add = (a: P3, b: P3): P3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a: P3, b: P3): P3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const mul = (a: P3, s: number): P3 => [a[0] * s, a[1] * s, a[2] * s];
const dot = (a: P3, b: P3): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: P3, b: P3): P3 => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const lerp3 = (a: P3, b: P3, t: number): P3 => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];

/**
 * A unit vector the way of `v` (straight up if `v` is nothing).
 *
 * @param v - The vector.
 * @returns The unit vector.
 */
function norm(v: P3): P3 {
  const l = Math.hypot(v[0], v[1], v[2]);
  return l > 1e-9 ? [v[0] / l, v[1] / l, v[2] / l] : [0, 1, 0];
}

/**
 * A unit vector square to `d`.
 *
 * @param d - A unit vector.
 * @returns A unit vector square to it.
 */
function perpOf(d: P3): P3 {
  const ax: P3 = Math.abs(d[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
  return norm(cross(d, ax));
}

/**
 * `v` turned `angle` radians about the unit `axis` (Rodrigues).
 *
 * @param v - The vector.
 * @param axis - The unit axis.
 * @param angle - The angle.
 * @returns The turned vector.
 */
function turn(v: P3, axis: P3, angle: number): P3 {
  const c = Math.cos(angle), s = Math.sin(angle);
  const k = dot(axis, v) * (1 - c);
  const x = cross(axis, v);
  return [
    v[0] * c + x[0] * s + axis[0] * k,
    v[1] * c + x[1] * s + axis[1] * k,
    v[2] * c + x[2] * s + axis[2] * k,
  ];
}

/**
 * The direction `angle` radians off `d`, round it by `az`.
 *
 * @param d - The unit direction.
 * @param az - How far round it.
 * @param angle - How far off it.
 * @returns The unit direction.
 */
function offAxis(d: P3, az: number, angle: number): P3 {
  const side = turn(perpOf(d), d, az);
  return norm(turn(d, norm(cross(d, side)), angle));
}

/**
 * How long a trunk's boughs are at `t` of the way up it, for a crown's shape.
 *
 * @param shape - The crown's shape.
 * @param t - How far up (0…1).
 * @returns A share of the bough's length.
 */
function profile(shape: CrownShape, t: number): number {
  switch (shape) {
    case 'cone':
      return 1.08 - 0.92 * t;
    case 'column':
      return 0.42;
    case 'umbrella':
      return t < 0.55 ? 0.22 : 1.1;
    case 'weeping':
      return 0.9;
    default:
      return 0.3 + 0.75 * Math.sin(Math.PI * (0.08 + 0.84 * t));
  }
}

/** A stem waiting to be grown. */
interface Bud {
  at: P3;
  dir: P3;
  len: number;
  r: number;
  depth: number;
  /** its own small turn (radians), so neighbouring stems differ */
  phase: number;
}

/** A grown stem's line: its points, and its radius at each. */
interface Line {
  pts: P3[];
  rs: number[];
}

/**
 * The point, direction and radius `t` of the way along a stem's line.
 *
 * @param l - The line.
 * @param t - How far along (0…1).
 * @returns Where, which way and how thick.
 */
function along(l: Line, t: number): { at: P3; dir: P3; r: number } {
  const n = l.pts.length - 1;
  const u = Math.min(n - 1e-6, Math.max(0, t * n));
  const k = Math.floor(u), f = u - k;
  return {
    at: lerp3(l.pts[k], l.pts[k + 1], f),
    dir: norm(sub(l.pts[k + 1], l.pts[k])),
    r: l.rs[k] + (l.rs[k + 1] - l.rs[k]) * f,
  };
}

/**
 * Grow a plant from its genome.
 *
 * @param genome - The genome (clamped to its bounds first).
 * @returns The plant's form.
 */
export function growPlant(genome: PlantGenome): PlantForm {
  const g = clampPlant(genome);
  const rng = mulberry32(mix32(g.seed, SALT));
  const H = g.stem.height;
  const order = Math.min(CAPS.depth, g.branch.order);
  const f: PlantForm = {
    stems: [],
    leaves: [],
    parts: [],
    flowers: [],
    thorns: [],
    leafShape: g.leaf.shape,
    ribs: g.stem.ribs,
    colours: {
      bark: [g.bark.hue, g.bark.sat, g.bark.light],
      leaf: [g.leafColour.hue, g.leafColour.sat, g.leafColour.light],
      flower: [g.flower.hue, 0.55 + 0.3 * g.leafColour.sat, 0.62],
      fruit: [g.fruit.hue, 0.7, 0.42],
      glow: [g.glowHue, 0.85, 0.6],
    },
    glow: g.glow,
    gloss: g.gloss,
    deciduous: g.deciduous,
    height: 0,
    reach: 0,
    low: 0,
  };
  /** the outermost stems' tips: where flowers, fruit and bladders go */
  const tips: { at: P3; dir: P3; r: number; depth: number }[] = [];
  /** the stems to grow, trunks first, then every bough, then every twig */
  const queue: Bud[] = [];
  /** the outermost stems, which bear the leaves */
  const leafy: { line: Line; phase: number }[] = [];

  // the stems from the root: one leaning a little, or a clump fanning out
  const n = g.stem.count;
  for (let s = 0; s < n; s++) {
    const az = s * GOLDEN + rng() * 0.5;
    const out =
      n === 1 ? g.stem.splay * 0.25 * rng() : g.stem.splay * (0.5 + 0.5 * rng());
    const dir: P3 = [
      Math.sin(out) * Math.cos(az),
      Math.cos(out),
      Math.sin(out) * Math.sin(az),
    ];
    const spread = n === 1 ? 0 : g.stem.girth * 1.5 * Math.sqrt(n) * Math.sqrt(rng());
    const at: P3 = [Math.cos(az) * spread, 0, Math.sin(az) * spread];
    const len = H * (n === 1 ? 1 : 0.62 + 0.38 * rng());
    queue.push({
      at,
      dir,
      len,
      r: g.stem.girth * (n > 1 ? 0.85 : 1),
      depth: 0,
      phase: az,
    });
  }

  for (let q = 0; q < queue.length; q++) {
    const bud = queue[q];
    if (f.stems.length >= CAPS.links) break;
    const line = growStem(g, bud, rng, f);
    // a stem forks if its depth allows and there is room for its boughs' links
    const forks = bud.depth < order && f.stems.length + 8 < CAPS.links;
    if (forks) {
      const nodes =
        bud.depth === 0 ? g.branch.nodes : Math.max(1, Math.round(g.branch.nodes * 0.6));
      for (let i = 0; i < nodes; i++) {
        const jit = (rng() - 0.5) * 0.5;
        const t = Math.min(
          0.97,
          g.branch.start + ((1 - g.branch.start) * (i + 0.5 + jit)) / nodes,
        );
        const here = along(line, t);
        const reach =
          bud.depth === 0 ? profile(g.crown.shape, t) * g.crown.width : 1 - 0.45 * t;
        for (let c = 0; c < g.branch.count; c++) {
          const az =
            bud.phase +
            (i * g.branch.count + c) * GOLDEN +
            (c * 2 * Math.PI) / g.branch.count;
          let angle = g.branch.angle * (0.85 + 0.3 * rng());
          if (g.crown.shape === 'umbrella' && bud.depth === 0) {
            angle = Math.max(angle, 1.15);
          }
          const dir = offAxis(here.dir, az, angle);
          const len = bud.len * g.branch.length * reach * (0.85 + 0.3 * rng());
          if (len < 0.015) continue;
          const at = add(
            here.at,
            mul(sub(dir, mul(here.dir, dot(dir, here.dir))), here.r * 0.5),
          );
          const r = Math.max(CAPS.rMin, here.r * g.branch.girth);
          queue.push({ at, dir, len, r, depth: bud.depth + 1, phase: az });
        }
      }
    }
    if (!forks) {
      const tip = along(line, 1);
      tips.push({
        at: line.pts[line.pts.length - 1],
        dir: tip.dir,
        r: tip.r,
        depth: bud.depth,
      });
      leafy.push({ line, phase: bud.phase });
    }
  }
  // the leaves, shared out evenly when there are more than the cap allows (none left
  // bare)
  const each = Math.min(
    g.leaf.count,
    Math.floor(CAPS.leaves / Math.max(1, leafy.length)),
  );
  for (const l of leafy) growLeaves(g, l.line, l.phase, each, rng, f);

  growRoots(g, rng, f);
  growMass(g, rng, f);
  growTips(g, tips, rng, f);
  measure(f);
  return f;
}

/**
 * Grow one stem: a chain of links that bows, kinks and coils.
 *
 * @param g - The genome.
 * @param bud - The stem to grow.
 * @param rng - The random source.
 * @param f - The form, its links and thorns added to.
 * @returns The stem's line.
 */
function growStem(g: PlantGenome, bud: Bud, rng: () => number, f: PlantForm): Line {
  const trunk = bud.depth === 0;
  const links = trunk
    ? g.stem.links
    : Math.max(2, Math.round(g.stem.links * 0.6 ** bud.depth));
  const taper = trunk ? g.stem.taper : Math.max(g.stem.taper, 0.3);
  const rTip = Math.max(CAPS.rMin, bud.r * taper);
  const weep = g.crown.shape === 'weeping' && !trunk ? 0.7 : 0;
  const bend = (trunk ? g.stem.bend : g.branch.droop + weep) * 1.6;
  const wiggle = g.stem.wiggle * (trunk ? 1 : 1.15);
  const coil = trunk ? g.stem.coil * bud.len * 0.18 : 0;
  const u0 = perpOf(bud.dir), v0 = norm(cross(bud.dir, u0));
  const pts: P3[] = [bud.at];
  const rs: number[] = [bud.r];
  let axis = bud.at;
  let d = bud.dir;
  // a coiled stem is cut finer, so its helix winds smoothly (each turn some eight links)
  const fine =
    coil > 0 ? Math.max(1, Math.min(4, Math.ceil((g.stem.turns * 8) / links))) : 1;
  const n = links * fine;
  const step = bud.len / n;
  for (let k = 1; k <= n; k++) {
    const t = k / n;
    d = norm(add(d, [0, -bend / n, 0]));
    if (wiggle > 0 && k % fine === 0) {
      d = norm(
        turn(d, turn(perpOf(d), d, rng() * 6.283), (rng() - 0.5) * 2 * wiggle),
      );
    }
    axis = add(axis, mul(d, step));
    let p = axis;
    if (coil > 0) {
      const th = g.stem.turns * 2 * Math.PI * t + bud.phase;
      const amp = coil * Math.min(1, t * 3);
      p = add(p, add(mul(u0, Math.cos(th) * amp), mul(v0, Math.sin(th) * amp)));
    }
    pts.push(p);
    rs.push(Math.max(CAPS.rMin, bud.r + (rTip - bud.r) * t));
  }
  for (let k = 1; k < pts.length && f.stems.length < CAPS.links; k++) {
    f.stems.push({
      a: pts[k - 1],
      b: pts[k],
      ra: rs[k - 1],
      rb: rs[k],
      depth: bud.depth,
    });
    growThorns(g, pts[k - 1], pts[k], rs[k - 1], rng, f);
  }
  return { pts, rs };
}

/**
 * Thorns along one link of a stem.
 *
 * @param g - The genome.
 * @param a - The link's foot.
 * @param b - Its head.
 * @param r - Its radius.
 * @param rng - The random source.
 * @param f - The form, its thorns added to.
 */
function growThorns(
  g: PlantGenome,
  a: P3,
  b: P3,
  r: number,
  rng: () => number,
  f: PlantForm,
): void {
  if (g.thorns.density <= 0) return;
  const seg = sub(b, a);
  const len = Math.hypot(seg[0], seg[1], seg[2]);
  if (len < 1e-6) return;
  const d = mul(seg, 1 / len);
  const spacing = Math.max(0.05, g.thorns.length * 2.2);
  const m = Math.floor((g.thorns.density * len) / spacing + rng());
  for (let i = 0; i < m && f.thorns.length < CAPS.thorns; i++) {
    const side = turn(perpOf(d), d, rng() * 6.283);
    const at = add(lerp3(a, b, rng()), mul(side, r * 0.95));
    const dir = norm(add(side, mul(d, 0.35)));
    const length = g.thorns.length * (0.7 + 0.6 * rng());
    f.thorns.push({ at, dir, length, r: Math.max(CAPS.rMin, length * 0.18) });
  }
}

/**
 * The leaves of one of the outermost stems, set round it up the share of it its genes
 * say.
 *
 * @param g - The genome.
 * @param line - The stem's line.
 * @param phase - The stem's own turn.
 * @param n - How many leaves.
 * @param rng - The random source.
 * @param f - The form, its leaves added to.
 */
function growLeaves(
  g: PlantGenome,
  line: Line,
  phase: number,
  n: number,
  rng: () => number,
  f: PlantForm,
): void {
  for (let j = 0; j < n && f.leaves.length < CAPS.leaves; j++) {
    const t = 1 - (g.leaf.zone * (j + 0.3 + 0.4 * rng())) / n;
    const here = along(line, t);
    const az = phase + j * GOLDEN;
    const dir = offAxis(here.dir, az, g.leaf.angle * (0.85 + 0.3 * rng()));
    const side = norm(sub(dir, mul(here.dir, dot(dir, here.dir))));
    // the face looks up as far as it can, square to the midrib
    const up = sub([0, 1, 0], mul(dir, dir[1]));
    const face = Math.hypot(up[0], up[1], up[2]) > 0.05 ? norm(up) : perpOf(dir);
    const length = g.leaf.length * (0.8 + 0.4 * rng());
    f.leaves.push({
      at: add(here.at, mul(side, here.r * 0.8)),
      dir,
      face,
      length,
      width: length * g.leaf.width,
      droop: g.leaf.droop,
    });
  }
}

/**
 * Roots round the foot: buttresses hugging the ground, or stilts arching out from up the
 * trunk.
 *
 * @param g - The genome.
 * @param rng - The random source.
 * @param f - The form, its roots added to.
 */
function growRoots(g: PlantGenome, rng: () => number, f: PlantForm): void {
  const H = g.stem.height;
  for (let i = 0; i < g.roots.count && f.stems.length + 3 <= CAPS.links; i++) {
    const az = (i / g.roots.count) * 2 * Math.PI + rng() * 0.5;
    const out: P3 = [Math.cos(az), 0, Math.sin(az)];
    const top = Math.max(g.stem.girth * 0.6, g.roots.rise * H * (0.6 + 0.4 * rng()));
    const far = g.stem.girth + g.roots.length * H * (0.7 + 0.5 * rng());
    const a: P3 = add(mul(out, g.stem.girth * 0.6), [0, top, 0]);
    const m1: P3 = add(mul(out, g.stem.girth * 0.6 + far * 0.45), [0, top * 0.75, 0]);
    const m2: P3 = add(mul(out, g.stem.girth * 0.6 + far * 0.8), [0, top * 0.3, 0]);
    const b: P3 = add(mul(out, g.stem.girth * 0.6 + far), [0, -0.04 * H, 0]);
    const r0 = Math.max(CAPS.rMin, g.stem.girth * 0.5),
      r3 = Math.max(CAPS.rMin, g.stem.girth * 0.12);
    const pts = [a, m1, m2, b];
    for (let k = 1; k < 4; k++) {
      const ra = Math.max(CAPS.rMin, r0 + ((r3 - r0) * (k - 1)) / 3);
      const rb = Math.max(CAPS.rMin, r0 + ((r3 - r0) * k) / 3);
      f.stems.push({ a: pts[k - 1], b: pts[k], ra, rb, depth: -1 });
    }
  }
}

/**
 * The crown's mass of leaves: a few lobes filling the leaves' cloud, as full as
 * `crown.fill`.
 *
 * @param g - The genome.
 * @param rng - The random source.
 * @param f - The form, its masses added to.
 */
function growMass(g: PlantGenome, rng: () => number, f: PlantForm): void {
  const L = f.leaves;
  if (g.crown.fill <= 0.02 || L.length < 4) return;
  // the leaves in slices up the crown, each slice a lobe or three: so a fir's mass is a
  // cone and an oak's a dome, as their leaves are
  const ys = L.map((l) => l.at[1]).sort((p, q) => p - q);
  const slices = 2 + Math.round(g.crown.fill * 2);
  for (let k = 0; k < slices && f.parts.length < CAPS.parts; k++) {
    const lo = ys[Math.floor((k / slices) * (ys.length - 1))];
    const hi = ys[Math.floor(((k + 1) / slices) * (ys.length - 1))];
    const inSlice = L.filter((l) => l.at[1] >= lo && l.at[1] <= hi);
    if (inSlice.length < 2) continue;
    let c: P3 = [0, 0, 0];
    for (const l of inSlice) c = add(c, l.at);
    c = mul(c, 1 / inSlice.length);
    let h = 0;
    for (const l of inSlice) h += (l.at[0] - c[0]) ** 2 + (l.at[2] - c[2]) ** 2;
    const across =
      Math.sqrt(h / inSlice.length) * (0.45 + 0.4 * g.crown.fill) + g.leaf.length * 0.2;
    const up = Math.max((hi - lo) * 0.75, across * 0.6);
    const lobes = across > up * 1.6 ? 3 : 1;
    for (let i = 0; i < lobes && f.parts.length < CAPS.parts; i++) {
      const a = rng() * 6.283;
      const off: P3 =
        lobes === 1
          ? [0, 0, 0]
          : [Math.cos(a) * across * 0.45, 0, Math.sin(a) * across * 0.45];
      const rr = lobes === 1 ? across : across * 0.72;
      const r: P3 = [
        Math.max(CAPS.rMin, rr),
        Math.max(CAPS.rMin, up),
        Math.max(CAPS.rMin, rr),
      ];
      f.parts.push({ kind: 'mass', at: add(c, off), r, axis: [0, 1, 0] });
    }
  }
}

/**
 * What grows at the outermost stems' tips: caps, bladders, flowers and fruit.
 *
 * @param g - The genome.
 * @param tips - The tips.
 * @param rng - The random source.
 * @param f - The form, its parts and flowers added to.
 */
function growTips(
  g: PlantGenome,
  tips: { at: P3; dir: P3; r: number; depth: number }[],
  rng: () => number,
  f: PlantForm,
): void {
  if (tips.length === 0) return;
  const pick = () => tips[Math.floor(rng() * tips.length) % tips.length];
  if (g.cap.size > 0.02) {
    for (const t of tips) {
      if (f.parts.length >= CAPS.parts) break;
      const s = g.cap.size * (0.65 + 0.35 * rng());
      const axis = norm(lerp3(t.dir, [0, 1, 0], 0.6));
      f.parts.push({ kind: 'cap', at: t.at, r: [s, s * g.cap.flat, s], axis });
    }
  }
  for (let i = 0; i < g.pods.count && f.parts.length < CAPS.parts; i++) {
    const t = i < tips.length ? tips[i] : pick();
    const s = g.pods.size * (0.7 + 0.5 * rng());
    const axis = norm(lerp3(t.dir, [0, 1, 0], 0.3));
    const at = add(
      t.at,
      add(mul(axis, s * 0.9), i < tips.length ? [0, 0, 0] : jitter(rng, s * 1.2)),
    );
    f.parts.push({ kind: 'pod', at, r: [s * 0.8, s * 1.15, s * 0.8], axis });
  }
  for (let i = 0; i < g.flower.count && f.flowers.length < CAPS.flowers; i++) {
    const t = i < tips.length ? tips[i] : pick();
    const size = g.flower.size * (0.75 + 0.5 * rng());
    const face = norm(lerp3(t.dir, [0, 1, 0], 0.4));
    const at = add(
      t.at,
      i < tips.length ? mul(face, size * 0.1) : jitter(rng, size * 1.5),
    );
    f.flowers.push({ at, face, size, petals: g.flower.petals });
  }
  for (let i = 0; i < g.fruit.count && f.parts.length < CAPS.parts; i++) {
    const t = pick();
    const s = g.fruit.size * (0.8 + 0.4 * rng());
    const at = add(t.at, add(jitter(rng, s * 2 + t.r * 2), [0, -s * 1.1, 0]));
    f.parts.push({ kind: 'fruit', at, r: [s, s * 1.08, s], axis: [0, 1, 0] });
  }
}

/**
 * A small random offset, within `s` each way.
 *
 * @param rng - The random source.
 * @param s - How far.
 * @returns The offset.
 */
function jitter(rng: () => number, s: number): P3 {
  return [(rng() - 0.5) * 2 * s, (rng() - 0.5) * s, (rng() - 0.5) * 2 * s];
}

/**
 * The form's height, reach and lowest point, from everything in it.
 *
 * @param f - The form, measured in place.
 */
function measure(f: PlantForm): void {
  let top = 0, reach = 0, low = 0;
  const see = (p: P3, r: number) => {
    top = Math.max(top, p[1] + r);
    low = Math.min(low, p[1] - r);
    reach = Math.max(reach, Math.hypot(p[0], p[2]) + r);
  };
  for (const s of f.stems) {
    see(s.a, s.ra);
    see(s.b, s.rb);
  }
  for (const l of f.leaves) {
    see(l.at, 0);
    see(add(l.at, mul(l.dir, l.length)), l.width * 0.5);
  }
  for (const p of f.parts) see(p.at, Math.max(p.r[0], p.r[1], p.r[2]));
  for (const fl of f.flowers) see(fl.at, fl.size);
  for (const t of f.thorns) see(add(t.at, mul(t.dir, t.length)), 0);
  f.height = Math.max(top, 0.05);
  f.reach = Math.max(reach, 0.02);
  f.low = low;
}
