/**
 * A grown plant (engine/growPlant.ts) as meshes to draw: one near and one far level of
 * detail, each a single geometry, so a species is drawn as one instanced mesh however
 * many stand.
 *
 * Both are scaled to stand one unit tall on their root at the origin: an instance's
 * matrix scales a species to each plant's height. Besides position and normal, each
 * vertex carries its colour and `aPlant` = (leafy, glow, gloss, drop): leafy parts take
 * the seasons' colours, glow is light of its own, gloss is how glassy it is, and drop is
 * when a deciduous leaf falls (0…1 through the autumn; 2: never). The material
 * (plantLook.ts) reads them.
 *
 * A crown's mass is marked leafy 0.75 (a leaf is 1), so the material speckles it with
 * leaves.
 *
 * Near: every stem with sides by its thickness (fluted where the plant has ribs), every
 * leaf in its own outline (thinned, and the rest enlarged to keep the cover, past
 * LEAF_NEAR), the crown's mass, caps, bladders, flowers, thorns and, unless the
 * simulation draws them, fruit. Far: the trunk and boughs as three-sided rods, big
 * leaves (fronds) whole, small leaves gathered into a few lobes of a crown, caps and
 * bladders coarse.
 */
import * as THREE from 'three';
import type { P3, PlantForm, PlantLeaf, PlantPart } from '../engine/growPlant';
import type { LeafShape } from '../engine/plant';

/** the most leaves drawn near; past it every k-th is kept, and grown to keep the cover */
export const LEAF_NEAR = 300;
/** a leaf this long (as a share of the plant's height) is kept whole far off */
const BIG_LEAF = 0.12;

/** A species' meshes. */
export interface PlantMeshes {
  near: THREE.BufferGeometry;
  far: THREE.BufferGeometry;
  /** its reach from its axis, against its height */
  aspect: number;
  /** its own height, as grown (bu) */
  height: number;
  /** where fruit hangs on it (x, y, z per fruit, one unit tall) */
  fruitSites: Float32Array;
  /** triangles near and far */
  tris: { near: number; far: number };
}

/** Options for meshing a plant. */
export interface PlantMeshOptions {
  /** mesh its fruit (false: the simulation's fruit is drawn on it live) */
  fruit?: boolean;
  /** the most triangles near and far, roughly (default 2,200 and 300) */
  budget?: { near: number; far: number };
}

const UP: P3 = [0, 1, 0];
const tmp = new THREE.Color();

/** One geometry being built: its vertices and triangles. */
class Builder {
  pos: number[] = [];
  nrm: number[] = [];
  col: number[] = [];
  mat: number[] = [];
  idx: number[] = [];

  /**
   * Add a vertex.
   *
   * @param p - Its position.
   * @param n - Its normal.
   * @param c - Its colour.
   * @param m - Its leafy, glow, gloss and drop.
   * @returns Its index.
   */
  vert(p: P3, n: P3, c: THREE.Color, m: readonly number[]): number {
    this.pos.push(p[0], p[1], p[2]);
    this.nrm.push(n[0], n[1], n[2]);
    this.col.push(c.r, c.g, c.b);
    this.mat.push(m[0], m[1], m[2], m[3]);
    return this.pos.length / 3 - 1;
  }

  /**
   * Add a triangle.
   *
   * @param a - A vertex.
   * @param b - A vertex.
   * @param c - A vertex.
   */
  tri(a: number, b: number, c: number): void {
    this.idx.push(a, b, c);
  }

  /**
   * The geometry, scaled by `s`.
   *
   * @param s - The scale.
   * @returns The geometry.
   */
  build(s: number): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry();
    g.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(
        this.pos.map((v) => v * s),
        3,
      ),
    );
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nrm, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    g.setAttribute('aPlant', new THREE.Float32BufferAttribute(this.mat, 4));
    const n = this.pos.length / 3;
    g.setIndex(
      n > 65535
        ? new THREE.Uint32BufferAttribute(this.idx, 1)
        : new THREE.Uint16BufferAttribute(this.idx, 1),
    );
    g.computeBoundingSphere();
    g.computeBoundingBox();
    return g;
  }
}

const add = (a: P3, b: P3): P3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a: P3, b: P3): P3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const mul = (a: P3, s: number): P3 => [a[0] * s, a[1] * s, a[2] * s];
const cross = (a: P3, b: P3): P3 => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const norm = (v: P3): P3 => {
  const l = Math.hypot(v[0], v[1], v[2]);
  return l > 1e-9 ? [v[0] / l, v[1] / l, v[2] / l] : [0, 1, 0];
};
const perpOf = (d: P3): P3 => norm(cross(d, Math.abs(d[1]) < 0.9 ? UP : [1, 0, 0]));
/**
 * A small well-mixed hash of an index.
 *
 * @param i - The index.
 * @param salt - A salt.
 * @returns A fraction, 0…1.
 */
const hash = (i: number, salt = 0): number => {
  let h = Math.imul(i ^ 0x9e3779b9, 0x85ebca6b) ^ Math.imul(salt + 1, 0xc2b2ae35);
  h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d);
  return ((h ^ (h >>> 13)) >>> 0) / 4294967296;
};

/**
 * A colour from hue, saturation and lightness, lighter or darker by `k`.
 *
 * @param hsl - The colour.
 * @param k - Its lightness times this.
 * @param dh - Its hue moved by this.
 * @returns The colour (a shared one: use it at once).
 */
function shade(hsl: P3, k = 1, dh = 0): THREE.Color {
  return tmp.setHSL((((hsl[0] + dh) % 1) + 1) % 1, hsl[1], Math.min(0.95, hsl[2] * k));
}

/**
 * A tapered tube from a to b, `sides` round, its radius rippled by `ribs` flutes.
 *
 * @param b - The builder.
 * @param a0 - The foot.
 * @param a1 - The head.
 * @param r0 - The foot's radius.
 * @param r1 - The head's radius.
 * @param sides - How many sides.
 * @param ribs - Flutes round it (0: round).
 * @param c0 - The foot's colour.
 * @param c1 - The head's colour.
 * @param m - Its leafy, glow, gloss and drop.
 */
function tube(
  b: Builder,
  a0: P3,
  a1: P3,
  r0: number,
  r1: number,
  sides: number,
  ribs: number,
  c0: THREE.Color,
  c1: THREE.Color,
  m: readonly number[],
): void {
  const d = norm(sub(a1, a0));
  // each link reaches a little past its ends, so the links of a bent stem leave no gap
  const p0 = sub(a0, mul(d, r0 * 0.4)), p1 = add(a1, mul(d, r1 * 0.4));
  const u = perpOf(d), v = norm(cross(d, u));
  const base = b.pos.length / 3;
  const cc0 = c0.clone(), cc1 = c1.clone();
  for (let ring = 0; ring < 2; ring++) {
    const p = ring ? p1 : p0, r = ring ? r1 : r0;
    for (let i = 0; i < sides; i++) {
      const th = (i / sides) * Math.PI * 2;
      const rib = ribs > 0 ? 1 + 0.14 * Math.cos(th * ribs) : 1;
      const n = add(mul(u, Math.cos(th)), mul(v, Math.sin(th)));
      const k = ribs > 0 ? 0.85 + 0.15 * Math.cos(th * ribs) : 1;
      const c = ring ? cc1 : cc0;
      b.vert(add(p, mul(n, r * rib)), n, tmp.copy(c).multiplyScalar(k), m);
    }
  }
  for (let i = 0; i < sides; i++) {
    const j = (i + 1) % sides;
    b.tri(base + i, base + j, base + sides + i);
    b.tri(base + j, base + sides + j, base + sides + i);
  }
}

/**
 * A leaf's half-width along its length, for each outline, at row `i` of `n` (t = i / n).
 */
const OUTLINE: Record<
  LeafShape,
  { rows: number; w: (t: number, i: number) => number }
> = {
  broad: { rows: 4, w: (t) => Math.pow(Math.sin(Math.PI * t), 0.75) },
  lance: { rows: 4, w: (t) => Math.sin(Math.PI * Math.pow(t, 0.8)) },
  needle: { rows: 8, w: (t, i) => (1 - t * 0.6) * (i % 2 ? 1 : 0.3) * (t < 1 ? 1 : 0) },
  frond: {
    rows: 10,
    w: (t, i) =>
      Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.06)), 0.45) * (i % 2 ? 1 : 0.12),
  },
  fan: {
    rows: 4,
    w: (t) =>
      t < 1 ? Math.pow(Math.sin(Math.PI * 0.5 * Math.min(1, t * 1.3)), 0.7) : 0.55,
  },
  blade: { rows: 3, w: (t) => Math.pow(1 - t, 0.6) * 0.5 },
  scale: { rows: 2, w: (t) => 1 - Math.abs(2 * t - 1) },
};

/**
 * A leaf in its outline: a strip along its curled midrib.
 *
 * @param b - The builder.
 * @param l - The leaf.
 * @param shape - Its outline.
 * @param grow - Its size times this.
 * @param rows - Rows along it (0: its outline's own).
 * @param colour - Its colour.
 * @param m - Its leafy, glow, gloss and drop.
 * @param i - Its index (its own shade).
 */
function leaf(
  b: Builder,
  l: PlantLeaf,
  shape: LeafShape,
  grow: number,
  rows: number,
  colour: P3,
  m: readonly number[],
  i: number,
): void {
  const o = OUTLINE[shape];
  const n = rows || o.rows;
  const L = l.length * grow, W = l.width * grow * 0.5;
  const side = norm(cross(l.dir, l.face));
  const dk = 0.85 + 0.3 * hash(i, 3), dh = (hash(i, 5) - 0.5) * 0.04;
  const base = b.pos.length / 3;
  for (let r = 0; r <= n; r++) {
    const t = r / n;
    const c: P3 = add(add(l.at, mul(l.dir, L * t)), [0, -l.droop * L * t * t * 0.45, 0]);
    const w = W * o.w(t, r);
    const col = shade(colour, dk * (0.72 + 0.38 * t), dh);
    b.vert(sub(c, mul(side, w)), norm(sub(l.face, mul(side, 0.35))), col, m);
    b.vert(add(c, mul(side, w)), norm(add(l.face, mul(side, 0.35))), col, m);
  }
  for (let r = 0; r < n; r++) {
    const a = base + r * 2;
    b.tri(a, a + 1, a + 2);
    b.tri(a + 1, a + 3, a + 2);
  }
}

/** a unit icosphere's points and triangles at each detail, made once */
const SPHERES = new Map<number, { pts: P3[]; tris: number[] }>();
function sphereOf(detail: number): { pts: P3[]; tris: number[] } {
  let s = SPHERES.get(detail);
  if (s) return s;
  const g = new THREE.IcosahedronGeometry(1, detail);
  // weld the icosahedron's repeated corners, so lobes are smooth and cheap
  const pos = g.getAttribute('position') as THREE.BufferAttribute;
  const key = (i: number) =>
    `${pos.getX(i).toFixed(4)},${pos.getY(i).toFixed(4)},${pos.getZ(i).toFixed(4)}`;
  const seen = new Map<string, number>();
  const pts: P3[] = [];
  const tris: number[] = [];
  for (let i = 0; i < pos.count; i++) {
    const k = key(i);
    let j = seen.get(k);
    if (j === undefined) {
      j = pts.length;
      seen.set(k, j);
      pts.push(norm([pos.getX(i), pos.getY(i), pos.getZ(i)]));
    }
    tris.push(j);
  }
  g.dispose();
  s = { pts, tris };
  SPHERES.set(detail, s);
  return s;
}

/**
 * An ellipsoid (a crown's lobe, a fruit, a bladder), lumpy if `lumpy`.
 *
 * @param b - The builder.
 * @param p - The part.
 * @param detail - Its sphere's detail.
 * @param colour - Its colour.
 * @param k - Its lightness times this, toward its underside.
 * @param m - Its leafy, glow, gloss and drop.
 * @param lumpy - How lumpy its outline is.
 * @param seed - Its own lumps.
 */
function blob(
  b: Builder,
  p: PlantPart,
  detail: number,
  colour: P3,
  k: number,
  m: readonly number[],
  lumpy: number,
  seed: number,
): void {
  const s = sphereOf(detail);
  const ax = p.axis, u = perpOf(ax), v = norm(cross(ax, u));
  const base = b.pos.length / 3;
  for (const q of s.pts) {
    const bump =
      lumpy > 0
        ? 1 +
          lumpy *
            (Math.sin(q[0] * 5.1 + seed) *
              Math.sin(q[1] * 4.3 + seed * 1.7) *
              Math.sin(q[2] * 4.7 + seed * 0.6))
        : 1;
    const local = add(
      add(mul(u, q[0] * p.r[0] * bump), mul(ax, q[1] * p.r[1] * bump)),
      mul(v, q[2] * p.r[2] * bump),
    );
    const n = norm(
      add(mul(u, q[0] / p.r[0]), add(mul(ax, q[1] / p.r[1]), mul(v, q[2] / p.r[2]))),
    );
    const soft = norm(add(mul(n, 0.6), mul(q, 0.4)));
    b.vert(
      add(p.at, local),
      soft,
      shade(colour, k * (0.62 + 0.45 * (q[1] * 0.5 + 0.5))),
      m,
    );
  }
  for (let i = 0; i < s.tris.length; i += 3) {
    b.tri(base + s.tris[i], base + s.tris[i + 1], base + s.tris[i + 2]);
  }
}

/**
 * A fungus's cap: a dome along its axis, gills under it.
 *
 * @param b - The builder.
 * @param p - The cap.
 * @param round - Sides round it.
 * @param rings - Rings up its dome.
 * @param colour - The dome's colour.
 * @param gills - The gills' colour.
 * @param m - Its leafy, glow, gloss and drop.
 */
function cap(
  b: Builder,
  p: PlantPart,
  round: number,
  rings: number,
  colour: P3,
  gills: P3,
  m: readonly number[],
): void {
  const ax = p.axis, u = perpOf(ax), v = norm(cross(ax, u));
  const base = b.pos.length / 3;
  const R = p.r[0], Hc = p.r[1];
  // the dome, from its rim (ring 0) to its top
  for (let k = 0; k <= rings; k++) {
    const phi = (k / rings) * Math.PI * 0.5;
    const rr = Math.cos(phi) * R, yy = Math.sin(phi) * Hc;
    for (let i = 0; i < round; i++) {
      const th = (i / round) * Math.PI * 2;
      const out = add(mul(u, Math.cos(th)), mul(v, Math.sin(th)));
      const n = norm(
        add(mul(out, Math.cos(phi) / R), mul(ax, Math.sin(phi) / Math.max(Hc, 1e-3))),
      );
      const spot = hash(i * 31 + k, 7) > 0.85 ? 1.35 : 1;
      b.vert(
        add(p.at, add(mul(out, rr * (1 + 0.04 * Math.sin(th * 5))), mul(ax, yy))),
        n,
        shade(colour, (0.8 + 0.25 * (k / rings)) * spot),
        m,
      );
    }
  }
  for (let k = 0; k < rings; k++) {
    for (let i = 0; i < round; i++) {
      const j = (i + 1) % round;
      const a = base + k * round;
      b.tri(a + i, a + j, a + round + i);
      b.tri(a + j, a + round + j, a + round + i);
    }
  }
  // the gills: from the rim in to the stem, a little up under the dome
  const g0 = b.pos.length / 3;
  const down = mul(ax, -1);
  for (let i = 0; i < round; i++) {
    const th = (i / round) * Math.PI * 2;
    const out = add(mul(u, Math.cos(th)), mul(v, Math.sin(th)));
    b.vert(add(p.at, mul(out, R)), down, shade(gills, i % 2 ? 0.7 : 0.5), m);
  }
  const mid = b.vert(add(p.at, mul(ax, Hc * 0.3)), down, shade(gills, 0.4), m);
  for (let i = 0; i < round; i++) b.tri(g0 + i, mid, g0 + ((i + 1) % round));
}

/**
 * A flower: a ring of petals about a heart.
 *
 * @param b - The builder.
 * @param at - Where it opens.
 * @param face - The way it faces.
 * @param size - Its size.
 * @param petals - Its petals.
 * @param colour - Its petals' colour.
 * @param m - Its leafy, glow, gloss and drop.
 */
function flower(
  b: Builder,
  at: P3,
  face: P3,
  size: number,
  petals: number,
  colour: P3,
  m: readonly number[],
): void {
  const u = perpOf(face), v = norm(cross(face, u));
  const heart = b.vert(
    add(at, mul(face, size * 0.15)),
    face,
    tmp.setHSL(0.13, 0.7, 0.5),
    m,
  );
  for (let i = 0; i < petals; i++) {
    const th = (i / petals) * Math.PI * 2;
    const half = Math.PI / petals;
    const dir = (a: number) => add(mul(u, Math.cos(a)), mul(v, Math.sin(a)));
    const c = shade(colour, 0.9 + 0.2 * hash(i, 9));
    const l = b.vert(add(at, mul(dir(th - half * 0.7), size * 0.55)), face, c, m);
    const r = b.vert(add(at, mul(dir(th + half * 0.7), size * 0.55)), face, c, m);
    const tip = b.vert(
      add(add(at, mul(dir(th), size)), mul(face, -size * 0.12)),
      face,
      shade(colour, 1.15),
      m,
    );
    b.tri(heart, l, tip);
    b.tri(heart, tip, r);
  }
}

/**
 * Leaves gathered into a few lobes of a crown (far off, where single leaves are a
 * pixel).
 *
 * @param leaves - The leaves.
 * @param fill - How full the crown is.
 * @returns The lobes.
 */
function lobesOf(leaves: readonly PlantLeaf[], fill: number): PlantPart[] {
  const n = Math.min(5, Math.max(1, Math.round(leaves.length / 24)));
  // seeds spread far apart (farthest-point), then each leaf to its nearest seed
  const pts = leaves.map((l) => add(l.at, mul(l.dir, l.length * 0.5)));
  const seeds: P3[] = [pts[0]];
  while (seeds.length < n) {
    let best = 0, far = -1;
    pts.forEach((p, i) => {
      const d = Math.min(
        ...seeds.map((s) => Math.hypot(p[0] - s[0], p[1] - s[1], p[2] - s[2])),
      );
      if (d > far) {
        far = d;
        best = i;
      }
    });
    seeds.push(pts[best]);
  }
  const groups: P3[][] = seeds.map(() => []);
  for (const p of pts) {
    let k = 0, dk = Infinity;
    seeds.forEach((s, i) => {
      const d = Math.hypot(p[0] - s[0], p[1] - s[1], p[2] - s[2]);
      if (d < dk) {
        dk = d;
        k = i;
      }
    });
    groups[k].push(p);
  }
  const len = leaves.reduce((s, l) => s + l.length, 0) / leaves.length;
  return groups
    .filter((g) => g.length > 0)
    .map((g) => {
      const c = mul(g.reduce((s, p) => add(s, p), [0, 0, 0] as P3), 1 / g.length);
      const sd = [0, 1, 2].map((a) =>
        Math.sqrt(g.reduce((s, p) => s + (p[a] - c[a]) ** 2, 0) / g.length),
      );
      const r = sd.map((s) => s * (1.1 + 0.5 * fill) + len * 0.45) as P3;
      return { kind: 'mass', at: c, r, axis: UP } as PlantPart;
    });
}

/** how far over its budget a plant's mesh may run before it is meshed again, tighter */
export const BUDGET_SLACK = 1.15;

/**
 * The near and far meshes of a grown plant, one unit tall, within its budget.
 *
 * The budget is shared out between a plant's parts as it is meshed, and some parts keep
 * a floor of their own (a trunk is never dropped, a ribbed stem keeps its ribs), so a
 * coiled, many-stemmed or ribbed plant can come out well over it. Such a plant is meshed
 * again against a budget cut by as much as it ran over, up to three times.
 *
 * @param f - The plant's form.
 * @param opts - Options.
 * @returns The meshes.
 */
export function plantMeshes(f: PlantForm, opts: PlantMeshOptions = {}): PlantMeshes {
  const budget = opts.budget ?? { near: 2200, far: 300 };
  let at = budget;
  let out = meshOnce(f, { ...opts, budget: at });
  for (let k = 0; k < 3; k++) {
    const near = out.tris.near / budget.near;
    const far = out.tris.far / budget.far;
    if (near <= BUDGET_SLACK && far <= BUDGET_SLACK) break;
    const cut = (by: number, was: number, whole: number): number =>
      by > BUDGET_SLACK ? Math.max(whole * 0.1, (was * 0.95) / by) : was;
    at = { near: cut(near, at.near, budget.near), far: cut(far, at.far, budget.far) };
    const again = meshOnce(f, { ...opts, budget: at });
    out.near.dispose();
    out.far.dispose();
    out = again;
  }
  return out;
}

/**
 * The near and far meshes of a grown plant, one unit tall, its budget shared out once.
 *
 * @param f - The plant's form.
 * @param opts - Options.
 * @returns The meshes.
 */
function meshOnce(f: PlantForm, opts: PlantMeshOptions): PlantMeshes {
  const s = 1 / f.height;
  const near = new Builder(), far = new Builder();
  const C = f.colours;
  const budget = opts.budget ?? { near: 2200, far: 300 };
  const barkGlow = f.glow * (f.gloss > 0.6 ? 0.55 : 0.08);
  const bark = [0, barkGlow, f.gloss, 2];
  const drop = (i: number) => (f.deciduous ? 0.05 + 0.9 * hash(i, 11) : 2);

  // stems: sides by thickness (a thread three, a trunk seven), fluted where ribbed; a
  // step fewer sides, and again, while the stems would take more than 40% of the near
  // budget
  const SIDES = [
    [7, 5, 4, 3],
    [5, 4, 3, 3],
    [4, 3, 3, 3],
  ];
  const sidesOf = (st: PlantForm['stems'][number], level: number) => {
    const rn = st.ra * s;
    const k = rn > 0.03 ? 0 : rn > 0.012 ? 1 : rn > 0.005 ? 2 : 3;
    const ribbed = f.ribs > 0 && st.depth >= 0 && rn > 0.01;
    const sides = SIDES[level][k];
    return {
      n: ribbed ? Math.max(sides, Math.min(24 - level * 6, f.ribs * 2)) : sides,
      ribbed,
    };
  };
  let level = 0;
  while (
    level < 2 &&
    f.stems.reduce((t, st) => t + 2 * sidesOf(st, level).n, 0) > budget.near * 0.4
  )
    level++;
  // still over at the fewest sides: the thinnest twigs go, the trunks and boughs stay
  const stemCost = (st: PlantForm['stems'][number]) => 2 * sidesOf(st, level).n;
  let stemTris = f.stems.reduce((t, st) => t + stemCost(st), 0);
  const gone = new Set<number>();
  if (stemTris > budget.near * 0.5) {
    const twigs = f.stems
      .map((st, i) => ({ st, i }))
      .filter(({ st }) => st.depth >= 2)
      .sort((p, q) => p.st.ra - q.st.ra);
    for (const { st, i } of twigs) {
      if (stemTris <= budget.near * 0.5) break;
      gone.add(i);
      stemTris -= stemCost(st);
    }
  }
  const thorns = C.bark;
  for (const [i, st] of f.stems.entries()) {
    if (gone.has(i)) continue;
    const { n, ribbed } = sidesOf(st, level);
    const foot = shade(C.bark, st.depth <= 0 ? 0.85 : 1).clone();
    const head = shade(C.bark, st.depth <= 0 ? 1 : 1.1).clone();
    tube(near, st.a, st.b, st.ra, st.rb, n, ribbed ? f.ribs : 0, foot, head, bark);
  }
  // far: the trunks, and the boughs thickest first, within half the far budget
  const farStems = f.stems
    .filter((st) => st.depth <= 0 || (st.depth === 1 && st.ra * s > 0.008))
    .sort((p, q) => (p.depth === q.depth ? q.ra - p.ra : p.depth - q.depth));
  const ribFar = f.ribs > 0 ? 6 : 3;
  for (const st of farStems.slice(
    0,
    Math.max(4, Math.floor((budget.far * 0.5) / (2 * ribFar))),
  )) {
    const c = shade(C.bark).clone();
    tube(far, st.a, st.b, st.ra, st.rb, st.ra * s > 0.004 ? ribFar : 3, 0, c, c, bark);
  }

  // the crown's mass: near as the genes say; far, the small leaves gathered into lobes
  const massM = (i: number) => [
    0.75,
    f.glow * 0.2,
    0,
    f.deciduous ? 0.35 + 0.5 * hash(i, 13) : 2,
  ];
  const masses = f.parts.filter((p) => p.kind === 'mass');
  const massDetail = budget.near >= 1500 ? 1 : 0;
  masses.forEach((p, i) =>
    blob(near, p, massDetail, C.leaf, 0.85, massM(i), 0.22, i * 1.7),
  );
  const leafM = (i: number) => [1, f.glow * 0.35, f.gloss * 0.6, drop(i)];
  const big = f.leaves.filter((l) => l.length * s > BIG_LEAF);
  big
    .slice(0, 14)
    .forEach((l, i) =>
      leaf(far, l, f.leafShape, 1, f.leafShape === 'frond' ? 4 : 2, C.leaf, leafM(i), i),
    );
  const small = f.leaves.filter((l) => l.length * s <= BIG_LEAF);
  if (small.length >= 6) {
    const fill = masses.length > 0 ? 0.6 : 0.25;
    lobesOf(small, fill).forEach((p, i) =>
      blob(far, p, 0, C.leaf, 0.9, massM(i), 0.1, i * 2.3),
    );
  }

  // caps, bladders, fruit: in what the stems and crown leave (at least 30% of the near
  // budget and 25% of the far), first in fewer sides, then thinned to every k-th
  const gills: P3 = [C.leaf[0], C.leaf[1] * 0.5, Math.min(0.85, C.bark[2] * 1.05)];
  const sites: number[] = [];
  for (const p of f.parts) {
    if (p.kind === 'fruit') sites.push(p.at[0] * s, p.at[1] * s, p.at[2] * s);
  }
  const capM = [0, f.glow, f.gloss * 0.5, 2];
  const podM = [0, Math.max(f.glow, 0.15), Math.max(f.gloss, 0.4), 2];
  const podCol: P3 = f.glow > 0.05 ? C.glow : C.leaf;
  const fruitM = [0, 0, 0.55, 2];
  const showFruit = opts.fruit !== false;
  const DETAIL = [
    { round: 14, rings: 4, pod: 1 },
    { round: 8, rings: 2, pod: 0 },
    { round: 6, rings: 2, pod: 0 },
  ];
  type Part = PlantForm['parts'][number];
  const drawPart = (
    to: Builder,
    p: Part,
    i: number,
    d: (typeof DETAIL)[number],
    isFar: boolean,
  ) => {
    if (p.kind === 'cap') cap(to, p, d.round, d.rings, C.leaf, gills, capM);
    else if (p.kind === 'pod') {
      if (!isFar || p.r[0] * s > 0.012) {
        blob(to, p, d.pod, podCol, 1, podM, isFar ? 0 : 0.05, i);
      }
    } else if (p.kind === 'fruit' && showFruit && (!isFar || p.r[0] * s > 0.02)) {
      blob(to, p, 0, C.fruit, 1.1, fruitM, 0, i);
    }
  };
  const extra = f.parts.map((p, i) => ({ p, i })).filter(({ p }) => p.kind !== 'mass');
  const costOf = (d: (typeof DETAIL)[number], isFar: boolean): number => {
    const t = new Builder();
    for (const { p, i } of extra) drawPart(t, p, i, d, isFar);
    return t.idx.length / 3;
  };
  const placeParts = (
    to: Builder,
    room: number,
    levels: (typeof DETAIL)[number][],
    isFar: boolean,
  ) => {
    let d = levels[0], cost = costOf(d, isFar);
    for (const l of levels.slice(1)) {
      if (cost <= room) break;
      d = l;
      cost = costOf(d, isFar);
    }
    const step = Math.max(1, Math.ceil(cost / Math.max(room, 1)));
    extra.forEach(({ p, i }, k) => {
      if (k % step === 0) drawPart(to, p, i, d, isFar);
    });
  };
  if (extra.length > 0) {
    const nearRoom = Math.max(
      budget.near * 0.3,
      (budget.near * 2) / 3 - near.idx.length / 3,
    );
    const farRoom = Math.max(budget.far * 0.25, budget.far - far.idx.length / 3);
    placeParts(near, nearRoom, DETAIL, false);
    placeParts(far, farRoom, [{ round: 7, rings: 2, pod: 0 }, DETAIL[2]], true);
  }

  // flowers and thorns: near only
  f.flowers
    .slice(0, 24)
    .forEach((fl, i) =>
      flower(near, fl.at, fl.face, fl.size, fl.petals, C.flower, [
        0,
        f.glow * 0.5,
        0.25,
        drop(i + 997),
      ]),
    );
  const thornCol = shade(thorns, 1.5).clone();
  const thornStep = Math.max(
    1,
    Math.ceil(f.thorns.length / Math.max(8, budget.near * 0.04)),
  );
  for (const t of f.thorns.filter((_, i) => i % thornStep === 0)) {
    const u = perpOf(t.dir), v = norm(cross(t.dir, u));
    const tip = add(t.at, mul(t.dir, t.length));
    const a = near.vert(tip, t.dir, thornCol, bark);
    const ring = [0, 1, 2].map((k) => {
      const th = (k / 3) * Math.PI * 2;
      const o = add(mul(u, Math.cos(th)), mul(v, Math.sin(th)));
      return near.vert(add(t.at, mul(o, t.r)), o, thornCol, bark);
    });
    for (let k = 0; k < 3; k++) near.tri(ring[k], ring[(k + 1) % 3], a);
  }

  // leaves last, in what the budget leaves them (at least a third of it): thinned, the
  // rest grown to keep the cover, and in fewer rows when even a third is tight
  if (f.leaves.length > 0) {
    const allow = Math.max(budget.near / 3, budget.near - near.idx.length / 3);
    const own = OUTLINE[f.leafShape].rows;
    const tight = allow / (2 * own) < Math.min(f.leaves.length, 120);
    const rows = tight ? Math.max(2, 2 * Math.round(own / 4)) : own;
    const kept = Math.max(1, Math.min(LEAF_NEAR, Math.floor(allow / (2 * rows))));
    const step = Math.max(1, Math.ceil(f.leaves.length / kept));
    const grow = Math.sqrt(step);
    f.leaves.forEach((l, i) => {
      if (i % step === 0) leaf(near, l, f.leafShape, grow, rows, C.leaf, leafM(i), i);
    });
  }

  // a plant of threads alone (a reed bed far off) is still drawn far: its stems,
  // three-sided
  if (far.idx.length === 0) {
    for (const st of f.stems) {
      tube(
        far,
        st.a,
        st.b,
        st.ra,
        st.rb,
        3,
        0,
        shade(C.bark).clone(),
        shade(C.bark).clone(),
        bark,
      );
    }
  }
  const nearG = near.build(s), farG = far.build(s);
  return {
    near: nearG,
    far: farG,
    aspect: f.reach / f.height,
    height: f.height,
    fruitSites: new Float32Array(sites),
    tris: { near: near.idx.length / 3, far: far.idx.length / 3 },
  };
}
