/**
 * What each kind of a planet's ground looks like close to: the ground shader's detail
 * (planetMesh.ts `groundMaterial`), laid over each ground's colour where that ground is,
 * so a planet reads as many places and not one meadow in many colours.
 *
 * - a wood: leaf litter, fallen leaves, moss;
 * - a jungle: dark, wet, mottled;
 * - the boreal forest: a rust of fallen needles, moss mats;
 * - the tundra: lichen, rust and stones, frost in the cold;
 * - the ice: snowfields, blue in the hollows, a crust that glints;
 * - a desert: dunes and their ripples, rock, a shimmer low over the hot ground;
 * - a marsh: standing water in pools;
 * - a savanna: gold grass in drifts, red earth;
 * - a volcanic field: black rock under grey ash, cracks and pools of glowing lava;
 * - an alien grove: a bruised floor, and veins and spores aglow in the world's colour.
 *
 * The fine detail fades with distance, where it would only shimmer; the broad patches,
 * the lava and the glow carry on further out. The weights are the shader's own Whittaker
 * columns (planetMesh.ts `biomeColour`), restated here; `detailWeights` gives the same in
 * TypeScript, for tests.
 */
import { ICE_BELOW } from '../../sim/planetGround';

/** The weight of each ground's look at a place, 0 … 1. */
export interface DetailWeights {
  desert: number;
  wood: number;
  jungle: number;
  savanna: number;
  taiga: number;
  tundra: number;
  ice: number;
}

function smoothstep(a: number, b: number, x: number): number {
  const u = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return u * u * (3 - 2 * u);
}

/**
 * The weight of each ground's look on open land (not the shore, the rock, a volcanic
 * field or an alien grove) by the year's warmth and rain, as the ground shader weighs
 * them.
 *
 * @param T - The year's mean warmth (°C).
 * @param P - The year's rain (mm).
 * @returns The weights.
 */
export function detailWeights(T: number, P: number): DetailWeights {
  const cold = 1 - smoothstep(4, 6, T);
  const trop = smoothstep(17, 19, T);
  const temp = Math.max(0, 1 - cold - trop);
  const dryT = 1 - smoothstep(220, 290, P);
  const dryH = 1 - smoothstep(260, 340, P);
  const thaw = smoothstep(-2, 0, T);
  const lush = smoothstep(1100, 1300, P);
  const ice = 1 - smoothstep(ICE_BELOW - 2, ICE_BELOW + 2, T);
  return {
    desert: (temp * dryT + trop * dryH) * thaw,
    wood: temp * smoothstep(640, 760, P),
    jungle: trop * lush,
    savanna: trop * (1 - dryH) * (1 - lush),
    taiga: cold * (1 - dryT) * thaw * (1 - ice),
    tundra: Math.max(cold * dryT, 1 - thaw) * (1 - ice),
    ice,
  };
}

/** The side of the noise texture, in texels. */
export const NOISE_SIDE = 256;
/** How far the next layer of the noise is shifted in the texture, in texels. */
export const NOISE_STEP: readonly [number, number] = [37, 17];

/**
 * The noise texture's texels (RGBA, `NOISE_SIDE` square, tiling): red is a random value
 * per texel, and green is the red one layer up, `NOISE_STEP` along. So one filtered read
 * gives a lattice cell's four corners on two layers, and the shader's value noise costs
 * one read in place of eight hashes.
 *
 * @param seed - The seed (the same texture for every planet by default).
 * @returns The texels.
 */
export function noiseTexels(seed = 0x9e37): Uint8Array {
  const n = NOISE_SIDE;
  const red = new Uint8Array(n * n);
  let s = seed >>> 0;
  for (let i = 0; i < red.length; i++) {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    red[i] = ((t ^ (t >>> 14)) >>> 0) & 0xff;
  }
  const out = new Uint8Array(n * n * 4);
  const [dx, dy] = NOISE_STEP;
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const k = (y * n + x) * 4;
      out[k] = red[y * n + x];
      out[k + 1] = red[((y + dy) % n) * n + ((x + dx) % n)];
      out[k + 3] = 255;
    }
  }
  return out;
}

/** where the ice's look comes in, colder and colder (°C) */
const ICE_FROM = (ICE_BELOW - 2).toFixed(1);
const ICE_TO = (ICE_BELOW + 2).toFixed(1);

/**
 * The detail's GLSL: `groundDetail`, given the ground's colour so far, its roughness and
 * glow to change, the place, its climate and its strange grounds. Needs `uTime`, `uGlow`
 * (an alien grove's light) and `seasonWarmth` (the ground shader's own) in scope, and
 * sets the uniform `uNoise` to want the texture of `noiseTexels` (linear, repeating).
 */
export const GROUND_DETAIL = /* glsl */ `
float gHash(vec3 p) {
  p = fract(p * 0.3183099 + 0.1);
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}
uniform sampler2D uNoise;
// value noise from the noise texture: its filter blends a cell's four corners on a
// layer, red the layer and green the next, so one read is the whole cell
float gLattice(vec3 x) {
  vec3 i = floor(x), f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  vec2 uv = i.xy + vec2(${NOISE_STEP[0]}.0, ${NOISE_STEP[1]}.0) * i.z + f.xy;
  vec2 rg = texture2D(uNoise, (uv + 0.5) / ${NOISE_SIDE}.0).rg;
  return mix(rg.x, rg.y, f.z);
}
// value noise on two lattices turned against each other, so no square of either shows
// when the noise is cut at a level
float gNoise(vec3 x) {
  vec3 y = mat3(0.36, 0.48, -0.8, -0.8, 0.6, 0.0, 0.48, 0.64, 0.6) * x + 17.3;
  return clamp(0.5 + 1.35 * (0.5 * (gLattice(x) + gLattice(y)) - 0.5), 0.0, 1.0);
}
// a round fleck in some of the unit cells about q: leaves, stones, spores
float gFleck(vec3 q, float keep, float r) {
  vec3 i = floor(q);
  vec3 o = vec3(gHash(i + 1.7), gHash(i + 5.3), gHash(i + 9.1)) - 0.5;
  float d = length(fract(q) - 0.5 - 0.5 * o);
  return step(keep, gHash(i)) * (1.0 - smoothstep(0.6 * r, r, d));
}
// a thin line along a noise's middle: cracks, veins
float gVein(vec3 q, float w) {
  return 1.0 - smoothstep(0.0, w, abs(gNoise(q) - 0.5));
}
// q: the place (bu); up: the ground's up; look: from the camera to it; dist: how far;
// h, L: the ground and the water's surface; T, Tn: the year's warmth and now's; P: rain;
// slopeUp: the normal's lean toward up; fire, grove: the strange grounds' fields
void groundDetail(inout vec3 c, inout float rough, inout vec3 glow, vec3 q, vec3 up,
    vec3 look, float dist, float h, float L, float T, float Tn, float P, float slopeUp,
    float fire, float grove) {
  float a = h - L;
  if (a < 0.0) return;
  float near = 1.0 - smoothstep(60.0, 200.0, dist);
  float mid = 1.0 - smoothstep(160.0, 520.0, dist);
  float vol = smoothstep(0.45, 0.55, fire);
  float alien = smoothstep(0.45, 0.55, grove) * (1.0 - vol);
  float rockH = clamp((h - 7.5 * K) / (1.5 * K), 0.0, 1.0)
      * (1.0 - smoothstep(13.0, 15.0, T));
  float rock = max(rockH, smoothstep(0.86, 0.72, slopeUp));
  float open = smoothstep(0.15, 0.6, a) * (1.0 - rock) * (1.0 - vol) * (1.0 - alien);
  float cold = 1.0 - smoothstep(4.0, 6.0, T);
  float trop = smoothstep(17.0, 19.0, T);
  float temp = max(0.0, 1.0 - cold - trop);
  float dryT = 1.0 - smoothstep(220.0, 290.0, P);
  float dryH = 1.0 - smoothstep(260.0, 340.0, P);
  float thaw = smoothstep(-2.0, 0.0, T);
  float lush = smoothstep(1100.0, 1300.0, P);
  float iceW = 1.0 - smoothstep(${ICE_FROM}, ${ICE_TO}, T);
  float desert = open * (temp * dryT + trop * dryH) * thaw;
  float wood = open * temp * smoothstep(640.0, 760.0, P);
  float jungle = open * trop * lush;
  float savanna = open * trop * (1.0 - dryH) * (1.0 - lush);
  float taiga = open * cold * (1.0 - dryT) * thaw * (1.0 - iceW);
  float tundra = open * max(cold * dryT, 1.0 - thaw) * (1.0 - iceW);
  float marsh = (1.0 - smoothstep(1.2, 1.6, a)) * smoothstep(600.0, 700.0, P)
      * smoothstep(0.985, 0.995, slopeUp) * step(0.0, T) * (1.0 - vol) * (1.0 - alien);
  // the snow lying now, and the ice's own
  float snow = max(iceW, 0.9 * (1.0 - smoothstep(-5.0, 1.0, Tn))) * (1.0 - vol);

  if (wood > 0.01) {
    float litter = smoothstep(0.42, 0.75, gNoise(q * 1.7));
    c = mix(c, vec3(0.20, 0.13, 0.065), wood * near * 0.5 * litter);
    vec3 leaf = mix(vec3(0.42, 0.21, 0.06), vec3(0.50, 0.38, 0.10),
        gHash(floor(q * 6.0) + 3.1));
    c = mix(c, leaf, wood * near * gFleck(q * 6.0, 0.8, 0.3) * 0.75);
    float moss = smoothstep(0.55, 0.72, gNoise(q * 0.22));
    c = mix(c, vec3(0.11, 0.19, 0.05), wood * mid * 0.4 * moss);
  }
  if (jungle > 0.01) {
    c *= mix(1.0, 0.62, jungle);
    float deep = smoothstep(0.45, 0.8, gNoise(q * 0.35));
    c = mix(c, vec3(0.025, 0.06, 0.02), jungle * mid * 0.55 * deep);
    float mud = smoothstep(0.6, 0.8, gNoise(q * 2.1));
    c = mix(c, vec3(0.13, 0.08, 0.04), jungle * near * 0.5 * mud);
    rough = mix(rough, 0.5, jungle);
  }
  if (taiga > 0.01) {
    c *= mix(1.0, 0.84, taiga);
    float needles = smoothstep(0.38, 0.7, gNoise(q * 2.4));
    c = mix(c, vec3(0.25, 0.14, 0.06), taiga * near * 0.55 * needles);
    float moss = smoothstep(0.55, 0.7, gNoise(q * 0.3));
    c = mix(c, vec3(0.15, 0.22, 0.09), taiga * mid * 0.45 * moss);
  }
  if (tundra > 0.01) {
    float lichen = smoothstep(0.55, 0.75, gNoise(q * 0.9));
    c = mix(c, vec3(0.52, 0.53, 0.42), tundra * near * 0.5 * lichen);
    float rust = smoothstep(0.68, 0.85, gNoise(q * 1.3 + 7.0));
    c = mix(c, vec3(0.40, 0.20, 0.10), tundra * near * 0.35 * rust);
    c = mix(c, vec3(0.40, 0.40, 0.38), tundra * near * gFleck(q * 3.0, 0.9, 0.22));
    float rime = 0.6 * gNoise(q * 0.7) + 0.4 * gNoise(q * 2.6);
    float frost = tundra * (1.0 - smoothstep(-4.0, 3.0, Tn))
        * smoothstep(0.35, 0.8, rime);
    c = mix(c, vec3(0.84, 0.88, 0.93), 0.55 * frost);
    rough = mix(rough, 0.5, frost);
  }
  if (snow > 0.01) {
    float drift = gNoise(q * 0.45) + 0.5 * gNoise(q * 1.6);
    // (blue in the hollows, where the crust is old; a glint where it faces the sun)
    c = mix(c, c * vec3(0.74, 0.86, 1.1), snow * smoothstep(0.55, 1.05, drift));
    rough = mix(rough, 0.32, snow);
    rough = mix(rough, 0.04, snow * near * step(0.988, gHash(floor(q * 16.0))));
  }
  if (desert > 0.01) {
    vec3 wind = normalize(vec3(0.83, 0.17, 0.53));
    float ripple = sin(dot(q, wind) * 2.6 + 5.0 * gNoise(q * 0.07));
    float dune = sin(dot(q, wind) * 0.24 + 4.0 * gNoise(q * 0.018));
    c *= 1.0 + desert * (0.13 * ripple * near + 0.22 * dune * mid);
    float stone = smoothstep(0.72, 0.8, gNoise(q * 0.45));
    c = mix(c, vec3(0.30, 0.19, 0.12), desert * mid * 0.7 * stone);
    // the heat's shimmer: low over hot ground, glancing, the sky's light wavering in it
    float glance = 1.0 - abs(dot(look, up));
    float heat = desert * smoothstep(12.0, 24.0, T) * smoothstep(0.9, 0.99, glance)
        * smoothstep(20.0, 60.0, dist) * (1.0 - smoothstep(260.0, 520.0, dist));
    vec3 rise = q * 0.12 + vec3(0.0, uTime * 0.35, 0.0);
    float waver = 0.5 + 0.5 * sin(uTime * 2.7 + dist * 0.4 + 6.0 * gNoise(rise));
    c = mix(c, vec3(0.78, 0.82, 0.9), heat * waver * 0.55);
  }
  if (savanna > 0.01) {
    float drifts = smoothstep(0.38, 0.7, gNoise(q * 0.18));
    c = mix(c, vec3(0.58, 0.47, 0.21), savanna * mid * 0.5 * drifts);
    float earth = smoothstep(0.7, 0.82, gNoise(q * 0.6));
    c = mix(c, vec3(0.40, 0.21, 0.11), savanna * near * 0.4 * earth);
    float blade = gFleck(q * 5.0, 0.65, 0.3);
    c = mix(c, vec3(0.70, 0.60, 0.32), savanna * near * 0.35 * blade);
  }
  if (marsh > 0.01) {
    float wet = gNoise(q * 0.22) + 0.25 * gNoise(q * 0.9) - 0.1;
    float pool = marsh * smoothstep(0.55, 0.6, wet);
    c = mix(c, vec3(0.05, 0.075, 0.07), pool * 0.85);
    rough = mix(rough, 0.07, pool);
  }
  if (vol > 0.01) {
    // black rock, a little grey ash drifted over it, and lava in a few cracks and pools,
    // dull red under a crust more than bright: it smoulders
    float ash = smoothstep(0.7, 0.88, gNoise(q * 0.32) + 0.2 * gNoise(q * 1.9) - 0.1);
    float grain = 0.8 + 0.4 * gNoise(q * 3.1);
    vec3 basalt = mix(vec3(0.03, 0.028, 0.027) * grain, vec3(0.16, 0.155, 0.15), ash);
    c = mix(c, basalt, vol);
    rough = mix(rough, 0.85, vol);
    float pulse = 0.75 + 0.25 * sin(uTime * 0.9 + 6.0 * gNoise(q * 0.21));
    float crack = gVein(q * 0.31, 0.011) * near * (1.0 - ash)
        * smoothstep(0.7, 0.9, fire) * smoothstep(0.55, 0.75, gNoise(q * 0.09 + 5.0));
    // (a pool is small and mostly crusted over: only its seams glow bright)
    float pool = smoothstep(0.76, 0.86, gNoise(q * 0.3 + 11.0))
        * smoothstep(0.82, 0.97, fire);
    float seam = gVein(q * 1.1 + 3.0, 0.06);
    vec3 lava = mix(vec3(0.55, 0.06, 0.008), vec3(1.0, 0.24, 0.03), seam);
    c = mix(c, vec3(0.08, 0.015, 0.005), max(crack, pool * seam));
    glow += lava * max(crack * 0.6, pool * (0.02 + 0.8 * seam)) * pulse * vol;
  }
  if (alien > 0.01) {
    float mottle = gNoise(q * 0.3);
    vec3 bruise = uGlow * 0.1 + vec3(0.07, 0.045, 0.09);
    vec3 floorC = mix(vec3(0.13, 0.09, 0.17), bruise, smoothstep(0.5, 0.8, mottle));
    c = mix(c, floorC, alien);
    rough = mix(rough, 0.55, alien);
    float breathe = 0.55 + 0.45 * sin(uTime * 0.7 + 5.0 * gNoise(q * 0.15));
    float vein = gVein(q * 0.55 + 3.0, 0.012) * (0.25 + 0.75 * near);
    float spore = gFleck(q * 2.0, 0.97, 0.12) * near;
    float seep = 0.05 * smoothstep(0.6, 0.9, mottle);
    glow += uGlow * alien * breathe * (0.45 * vein + 0.9 * spore + seep);
  }
}
`;
