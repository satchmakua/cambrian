/**
 * Growth invariants and per-gene bounds (DESIGN §4.3–§4.4).
 *
 * Bounded genes are what keep *most* mutations viable (Pillar 1), and the growth
 * caps are what keep *any* evolved skeleton meshable without exploding (Pillar 2).
 * Everything tunable lives here, in one place.
 */

/** Hard growth invariants — enforced by grow(), asserted by the fuzz test. */
export const R_MIN = 0.04; // minimum capsule radius (bu); no node may be thinner
export const NODE_MAX = 640; // total skeleton nodes; expansion stops if this is hit
export const DEPTH_MAX = 4; // maximum SegmentGene `child` recursion depth

/** Inclusive numeric bounds for every mutable gene. [min, max]. */
export const GENE_BOUNDS = {
  segment: {
    size: [0.15, 2.5] as [number, number], // ellipsoid radius per axis (bu)
    repeat: [1, 24] as [number, number], // links in this segment chain (spine length)
    taper: [0.6, 1.15] as [number, number], // per-link size multiplier
    curvePitch: [-0.5, 0.5] as [number, number], // radians per link
    curveYaw: [-0.5, 0.5] as [number, number],
    appendageCount: [0, 16] as [number, number], // legs+wings+fins+tail+spines can stack (NODE_MAX is the real cap)
  },
  appendage: {
    style: [0, 1] as [number, number], // selects render variant (eye/mouth/etc. style)
    attachT: [0, 1] as [number, number], // position along the segment chain
    attachAzimuth: [0, Math.PI * 2] as [number, number], // angle around the body axis
    attachElevation: [-Math.PI / 2, Math.PI / 2] as [number, number], // tilt fwd/back (v2 aim)
    roll: [-Math.PI, Math.PI] as [number, number], // roll about the part axis (v2 aim)
    segments: [1, 6] as [number, number], // limb length (its own recursion depth)
    length: [0.2, 2.0] as [number, number], // per limb-segment (bu)
    thickness: [0.05, 0.6] as [number, number], // limb radius (bu)
    taper: [0.5, 1.0] as [number, number], // limb thinning toward the tip
    curlPitch: [-0.6, 0.6] as [number, number], // radians per limb segment
    curlYaw: [-0.6, 0.6] as [number, number],
    form: [0, 1] as [number, number], // fin (0) ↔ leg (1): see AppendageGene.form
  },
  radialCount: [3, 12] as [number, number], // up to 12 for many-tentacled cephalopods (v2)
  covering: {
    patternScale: [0.5, 12] as [number, number], // pattern spatial frequency
    patternContrast: [0, 1] as [number, number], // pattern strength
    sheen: [0, 1] as [number, number], // matte ↔ wet/iridescent
  },
  palette: {
    hue: [0, 1] as [number, number],
    sat: [0, 1] as [number, number],
    light: [0.2, 0.8] as [number, number],
  },
  temper: [-1, 1] as [number, number], // each tendency of a temperament (Genome.temper)
} as const;

/**
 * Clamp a value to an inclusive [min, max] bound.
 *
 * @param value - The value.
 * @returns The clamped value.
 */
export function clamp(value: number, [min, max]: readonly [number, number]): number {
  return value < min ? min : value > max ? max : value;
}

/**
 * A plant's growth caps, the counterpart of R_MIN, NODE_MAX and DEPTH_MAX: what keeps any
 * plant genome, however mutated, growing into a form that meshes and draws.
 */
export const PLANT_CAPS = {
  /** the thinnest a stem may be (bu) */
  rMin: 0.006,
  /** stem links in all (trunk, boughs, twigs, roots) */
  links: 420,
  /** leaves in all */
  leaves: 720,
  /** round parts in all: crown masses, fruit, pods, caps */
  parts: 160,
  /** flowers in all */
  flowers: 64,
  /** thorns in all */
  thorns: 260,
  /** how deep branches may fork from the trunk */
  depth: 3,
} as const;

/** Inclusive bounds for every numeric gene of a plant (PlantGenome). [min, max]. */
export const PLANT_BOUNDS = {
  stem: {
    height: [0.3, 14] as [number, number], // the main stem's length (bu)
    girth: [0.015, 1.2] as [number, number], // its radius at the root (bu)
    taper: [0.04, 1] as [number, number], // radius at the tip, as a share of the root's
    count: [1, 14] as [number, number], // stems from one root (a tree 1, a reed bed many)
    // how far the stems lean out from upright (radians)
    splay: [0, 1.35] as [number, number],
    bend: [-1, 1] as [number, number], // how they bow: down (+) or up (-)
    wiggle: [0, 0.6] as [number, number], // a kink at each link (radians)
    links: [2, 12] as [number, number], // links in the main stem
    coil: [0, 1] as [number, number], // a helix's width, as a share of the stem's length
    turns: [0, 7] as [number, number], // the helix's turns over the stem
    ribs: [0, 12] as [number, number], // flutes round the stem (0: round)
  },
  branch: {
    order: [0, 3] as [number, number], // how many times boughs fork from the trunk
    count: [1, 7] as [number, number], // boughs at each fork (a whorl)
    nodes: [1, 9] as [number, number], // forks along a stem
    start: [0, 0.95] as [number, number], // where along the stem the forks begin
    angle: [0.1, 1.65] as [number, number], // a bough's angle from its parent (radians)
    // a bough's length, as a share of its parent's
    length: [0.12, 0.95] as [number, number],
    droop: [-1, 1] as [number, number], // how boughs bow: down (+) or up (-)
    // a bough's radius, as a share of its parent's there
    girth: [0.25, 0.95] as [number, number],
  },
  leaf: {
    length: [0.02, 5] as [number, number], // bu
    width: [0.04, 1.1] as [number, number], // as a share of its length
    count: [0, 26] as [number, number], // on each leafy stem
    // the share of the stem, from its tip, that bears them
    zone: [0.03, 1] as [number, number],
    angle: [0.08, 1.6] as [number, number], // from the stem (radians)
    droop: [-0.5, 1.3] as [number, number], // how a leaf curls down along its length
  },
  crown: {
    fill: [0, 1] as [number, number], // the mass of leaves inside the crown
    width: [0.3, 2.2] as [number, number], // boughs' reach, against the crown shape's own
  },
  roots: {
    count: [0, 10] as [number, number],
    // reach from the trunk, as a share of the height
    length: [0.03, 0.6] as [number, number],
    rise: [0, 0.4] as [number, number], // how high up the trunk they leave it (stilts)
  },
  flower: {
    count: [0, 40] as [number, number],
    size: [0.02, 0.7] as [number, number], // bu
    petals: [3, 9] as [number, number],
    hue: [0, 1] as [number, number],
  },
  fruit: {
    count: [0, 40] as [number, number],
    size: [0.03, 0.6] as [number, number], // bu
    hue: [0, 1] as [number, number],
  },
  thorns: {
    density: [0, 1] as [number, number],
    length: [0.01, 0.35] as [number, number], // bu
  },
  pods: {
    count: [0, 24] as [number, number], // bladders at the stems' tips
    size: [0.04, 1.3] as [number, number], // bu
  },
  cap: {
    size: [0, 3.5] as [number, number], // a fungus's cap on each stem (bu; 0: none)
    flat: [0.12, 1] as [number, number], // its height, as a share of its width
  },
  colour: {
    hue: [0, 1] as [number, number],
    sat: [0, 1] as [number, number],
    light: [0.06, 0.9] as [number, number],
    glow: [0, 1] as [number, number], // light of its own
    gloss: [0, 1] as [number, number], // matte bark (0) to glass (1)
  },
} as const;
