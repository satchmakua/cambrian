/**
 * The breeder's set, its parts in common: the floors' textures, the small shaders every
 * scene draws with, and the light they share. Every surface here is lit by the set's own
 * lights, passed in as uniforms in the set's frame (camera on +Z), so the creature's
 * programs never change for the set: the same four lights, no fog.
 *
 * The lake's shape (`LAKE_GLSL`) is the same curve as stageLook.ts `shoreZ` and
 * `farShoreZ`.
 */
import * as THREE from 'three';
import { LAKE_DEPTH, floorTexels, type SetLook, type StageScene } from './stageLook';

/**
 * A floor's textures: colour (alpha: the forest's light through leaves) and its relief.
 */
export interface FloorTextures {
  albedo: THREE.DataTexture;
  normal: THREE.DataTexture;
  /**
   * the colour's mean brightness, linear: a broad reading of it is measured against this
   */
  mean: number;
}

const FLOORS = new Map<StageScene, FloorTextures>();
let BLOB: THREE.DataTexture | null = null;

/**
 * A floor's textures, made once a session.
 *
 * @param kind - Which floor.
 * @returns Its textures.
 */
export function floorTextures(kind: StageScene): FloorTextures {
  const had = FLOORS.get(kind);
  if (had) return had;
  const t = floorTexels(kind, 256);
  const tile = (data: Uint8Array, srgb: boolean): THREE.DataTexture => {
    const tex = new THREE.DataTexture(data, t.size, t.size, THREE.RGBAFormat);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.magFilter = THREE.LinearFilter;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.generateMipmaps = true;
    tex.anisotropy = 4;
    if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  };
  let sum = 0;
  const px = t.size * t.size;
  const toLinear = (v: number): number => Math.pow(v / 255, 2.2);
  for (let i = 0; i < px; i++) {
    const c = t.albedo.subarray(i * 4, i * 4 + 3);
    sum += (toLinear(c[0]) + toLinear(c[1]) + toLinear(c[2])) / 3;
  }
  const out = {
    albedo: tile(t.albedo, true),
    normal: tile(t.normal, false),
    mean: sum / px,
  };
  FLOORS.set(kind, out);
  return out;
}

/**
 * A soft round shade, for the blob under a creature where no soft shadow is drawn.
 *
 * @returns The texture.
 */
export function blobTexture(): THREE.DataTexture {
  if (BLOB) return BLOB;
  const B = 64;
  const shade = new Uint8Array(B * B * 4);
  for (let y = 0; y < B; y++)
    for (let x = 0; x < B; x++) {
      const r = Math.hypot((x + 0.5) / B - 0.5, (y + 0.5) / B - 0.5) * 2;
      const a = Math.round(255 * Math.pow(Math.max(0, 1 - r), 1.6));
      shade.set([a, a, a, 255], (y * B + x) * 4);
    }
  BLOB = new THREE.DataTexture(shade, B, B, THREE.RGBAFormat);
  BLOB.magFilter = THREE.LinearFilter;
  BLOB.minFilter = THREE.LinearFilter;
  BLOB.needsUpdate = true;
  return BLOB;
}

/**
 * A colour, scaled.
 *
 * @param hex - The colour, sRGB.
 * @param k - The scale.
 * @returns The colour, linear, scaled.
 */
export function lin(hex: string, k = 1): THREE.Color {
  return new THREE.Color(hex).multiplyScalar(k);
}

/**
 * A direction, made unit length.
 *
 * @param d - The direction.
 * @returns It, as a unit vector.
 */
export function unit(d: readonly [number, number, number]): THREE.Vector3 {
  return new THREE.Vector3(d[0], d[1], d[2]).normalize();
}

/** a uniform's slot */
type U = { value: unknown };

/**
 * The glow's bearing, on the ground plane.
 *
 * @param look - The set's look.
 * @returns It, unit length.
 */
function glowAt(look: SetLook): THREE.Vector2 {
  return new THREE.Vector2(look.sky.glowAt[0], look.sky.glowAt[1]).normalize();
}

/**
 * The set's light and haze, as the surfaces' shaders read them. (Light colours come in
 * already divided by π, as three scales a matte surface's.)
 *
 * @param look - The set's look.
 * @param size - The creature's size.
 * @param rimShare - How much of the rim light this surface takes.
 * @returns The uniforms.
 */
export function litUniforms(
  look: SetLook,
  size: number,
  rimShare = 1,
): Record<string, U> {
  const fill = (look.hemi.intensity + look.ambient) / Math.PI;
  return {
    uKeyDir: { value: unit(look.key.dir) },
    uKeyCol: { value: lin(look.key.color, look.key.intensity / Math.PI) },
    uRimDir: { value: unit(look.rim.dir) },
    uRimCol: { value: lin(look.rim.color, (look.rim.intensity / Math.PI) * rimShare) },
    uSkyCol: { value: lin(look.hemi.sky, fill) },
    uGndCol: { value: lin(look.hemi.ground, fill) },
    uHaze: { value: lin(look.sky.horizon) },
    uHazeNear: { value: look.haze.near * size },
    uHazeFar: { value: look.haze.far * size },
    uGlow: { value: lin(look.sky.glow) },
    uGlowAt: { value: glowAt(look) },
    uGlowTight: { value: look.sky.glowTight },
    uInner: { value: look.ground.inner * size },
    uOuter: { value: look.ground.outer * size },
    uDim: { value: look.ground.dim },
  };
}

/**
 * The sky's colours, as the sky's shader and the water's reflection read them.
 *
 * @param look - The set's look.
 * @returns The uniforms.
 */
export function skyUniforms(look: SetLook): Record<string, U> {
  const bright = look.sky.bright ?? 1;
  return {
    uZenith: { value: lin(look.sky.zenith, bright) },
    uHorizon: { value: lin(look.sky.horizon, bright) },
    uBelow: { value: lin(look.sky.below, bright) },
    uGlow: { value: lin(look.sky.glow, bright) },
    uGlowAt: { value: glowAt(look) },
    uGlowTight: { value: look.sky.glowTight },
    uGlowFall: { value: look.sky.glowFall },
  };
}

/**
 * the camera, in the set's frame (the set only turns: its matrix's inverse is its
 * transpose)
 */
const CAM = 'transpose(mat3(modelMatrix)) * cameraPosition';

/** the set's light on a surface, and the haze over it */
const LIT_GLSL = /* glsl */ `
uniform vec3 uKeyDir;
uniform vec3 uKeyCol;
uniform vec3 uRimDir;
uniform vec3 uRimCol;
uniform vec3 uSkyCol;
uniform vec3 uGndCol;
uniform vec3 uHaze;
uniform float uHazeNear;
uniform float uHazeFar;
uniform vec3 uGlow;
uniform vec2 uGlowAt;
uniform float uGlowTight;
uniform float uInner;
uniform float uOuter;
uniform float uDim;
vec3 lightOf(vec3 n, float keyShare) {
  return mix(uGndCol, uSkyCol, n.y * 0.5 + 0.5)
    + uKeyCol * max(dot(n, uKeyDir), 0.0) * keyShare
    + uRimCol * max(dot(n, uRimDir), 0.0);
}
// (the haze is lit as the sky is at the horizon: brighter toward the glow)
vec3 hazeOf(vec3 p, vec3 cam) {
  vec2 away = p.xz - cam.xz;
  float l = length(away);
  vec2 dir = l > 1e-4 ? away / l : vec2(0.0, -1.0);
  return uHaze + uGlow * pow(max(dot(dir, uGlowAt), 0.0), uGlowTight);
}
float hazeAt(vec3 p) {
  return smoothstep(uHazeNear, uHazeFar, length(p.xz));
}
float poolAt(vec3 p) {
  return 1.0 - smoothstep(uInner, uOuter, length(p.xz));
}
#ifdef DAPPLE
uniform sampler2D uLeaves;
uniform float uDappleScale;
// patches of sun through the canopy: the forest floor's alpha, read broad
float sunAt(vec2 xz) {
  float a = texture2D(uLeaves, xz / uDappleScale + vec2(0.21, 0.67)).a;
  return smoothstep(0.5, 0.63, a);
}
#endif
`;

/** the lake: its floor's height (× size) at q (× size), from the shore curves */
const LAKE_GLSL = /* glsl */ `
uniform float uShore;
float shoreZ(float x) {
  return uShore + 0.35 * sin(0.55 * x + 1.7) + 0.2 * sin(1.3 * x);
}
float farZ(float x) {
  return -10.5 + 0.8 * sin(0.21 * x + 0.4);
}
float lakeH(vec2 q) {
  float s = shoreZ(q.x);
  float f = farZ(q.x);
  float lake = smoothstep(0.0, 0.55, s - q.y) * smoothstep(0.0, 1.4, q.y - f);
  float hills = max(0.0, f - q.y) * (0.12 + 0.05 * sin(q.x * 0.37 + 1.1));
  return -${LAKE_DEPTH.toFixed(3)} * lake + min(hills, 1.3);
}
`;

/** the sky, by direction */
const SKY_GLSL = /* glsl */ `
uniform vec3 uZenith;
uniform vec3 uHorizon;
uniform vec3 uBelow;
uniform vec3 uGlow;
uniform vec2 uGlowAt;
uniform float uGlowTight;
uniform float uGlowFall;
vec3 skyOf(vec3 d) {
  float e = d.y;
  vec3 c = e >= 0.0
    ? mix(uHorizon, uZenith, smoothstep(0.0, 0.55, e))
    : mix(uHorizon, uBelow, smoothstep(0.0, 0.12, -e));
  float hl = length(d.xz);
  float toward = hl > 1e-4 ? max(dot(d.xz / hl, uGlowAt), 0.0) : 0.0;
  c += uGlow * pow(toward, uGlowTight) * exp(-max(e, 0.0) * uGlowFall * 4.0)
    * smoothstep(-0.1, 0.0, e);
  return c;
}
`;

const OUT = /* glsl */ `
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`;

/** The sky, a sphere about the set: with CANOPY, the forest's leaves overhead. */
export const SKY_VERT = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = position - ${CAM};
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

export const SKY_FRAG = /* glsl */ `
${SKY_GLSL}
#ifdef CANOPY
uniform sampler2D uLeaves;
uniform vec3 uGap;
#endif
varying vec3 vDir;
void main() {
  vec3 d = normalize(vDir);
  vec3 c = skyOf(d);
#ifdef CANOPY
  // (the canopy, seen from under it: dark leaves, bright gaps, thickening overhead)
  if (d.y > 0.0) {
    vec2 q = d.xz / (d.y + 0.15) * 0.22;
    float gap = smoothstep(0.6, 0.74, texture2D(uLeaves, q).a);
    c = mix(c, mix(uZenith, uGap, gap), smoothstep(0.03, 0.3, d.y));
  }
#endif
  gl_FragColor = vec4(c, 1.0);
  ${OUT}
  #ifdef TONE_MAPPING
  // (drawn straight to the screen: a dark gradient bands in eight bits without a little
  // noise)
  float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  gl_FragColor.rgb += (grain - 0.5) / 255.0;
  #endif
}`;

/**
 * The floor: with DAPPLE, under a canopy, in patches of sun; with LAKE, by a lake; with
 * GLOW, glowing where its texture's alpha is low (a volcanic field's cracks, an alien
 * grove's veins), breathing slowly.
 */
export const GROUND_VERT = /* glsl */ `
varying vec3 vPos;
varying vec3 vNrm;
varying vec3 vCam;
#ifdef LAKE
uniform float uSize;
varying float vH;
${LAKE_GLSL}
#endif
void main() {
  vec3 p = position;
  vec3 nrm = normal;
#ifdef LAKE
  vec2 q = p.xz / uSize;
  float e = 0.05;
  float hx = lakeH(q + vec2(e, 0.0)) - lakeH(q - vec2(e, 0.0));
  float hz = lakeH(q + vec2(0.0, e)) - lakeH(q - vec2(0.0, e));
  nrm = normalize(vec3(-hx, 2.0 * e, -hz));
  vH = lakeH(q);
  p.y += vH * uSize;
#endif
  vPos = p;
  vNrm = nrm;
  vCam = ${CAM};
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`;

export const GROUND_FRAG = /* glsl */ `
uniform sampler2D uAlbedo;
uniform sampler2D uNormal;
uniform vec3 uTint;
uniform float uTile;
uniform float uMean;
${LIT_GLSL}
#ifdef LAKE
uniform vec3 uMud;
varying float vH;
#endif
#ifdef GLOW
uniform vec3 uGlowCol;
uniform float uTime;
#endif
varying vec3 vPos;
varying vec3 vNrm;
varying vec3 vCam;
void main() {
  vec2 p = vPos.xz / uTile;
  vec4 a4 = texture2D(uAlbedo, p);
  vec3 a = a4.rgb;
  // (a broad second reading breaks up the tile's repeat)
  vec3 b = texture2D(uAlbedo, p * 0.173 + vec2(0.37, 0.71)).rgb;
  vec3 albedo = a * uTint * clamp(dot(b, vec3(0.3333)) / uMean, 0.55, 1.5);
  vec3 t = texture2D(uNormal, p).xyz * 2.0 - 1.0;
  vec3 n = normalize(vNrm * t.z + vec3(t.x, 0.0, t.y));
  float lit = poolAt(vPos);
#ifdef DAPPLE
  lit = max(lit, sunAt(vPos.xz) * 0.95);
#endif
#ifdef LAKE
  // mud along the water's edge, darker where it is wet
  albedo = mix(albedo, uMud, 1.0 - smoothstep(-0.07, -0.01, vH));
  albedo *= mix(1.0, 0.6, 1.0 - smoothstep(-0.09, -0.04, vH));
#endif
  vec3 c = albedo * lightOf(n, mix(uDim, 1.0, lit));
#ifdef GLOW
  float breathe = 0.7 + 0.3 * sin(uTime * 0.9 + 3.0 * sin(p.x * 1.7 + p.y * 2.3));
  c += uGlowCol * (1.0 - a4.a) * breathe;
#endif
  c = mix(c, hazeOf(vPos, vCam), hazeAt(vPos));
  gl_FragColor = vec4(c, 1.0);
  ${OUT}
}`;

/** Specks drifting in the light: dust, pollen, spores. */
export const MOTE_VERT = /* glsl */ `
attribute vec4 aSeed;
uniform float uTime;
uniform float uPx;
uniform float uSize;
uniform float uInner;
uniform float uOuter;
varying float vA;
void main() {
  vec3 p = position;
  float t = uTime * aSeed.y + aSeed.x;
  p += vec3(sin(t * 0.7), sin(t * 0.43 + 1.3) * 0.6, cos(t * 0.53)) * aSeed.z;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = max(1.0, uSize * uPx / -mv.z);
  // (seen where the light falls, and fading as each drifts through its turn)
  vA = aSeed.w * (1.0 - smoothstep(uInner, uOuter, length(p.xz)))
    * (0.55 + 0.45 * sin(t * 1.7));
}`;

export const MOTE_FRAG = /* glsl */ `
uniform vec3 uColor;
uniform float uOpacity;
varying float vA;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.25, 0.0, dot(c, c)) * vA * uOpacity;
  gl_FragColor = vec4(uColor, a);
  ${OUT}
}`;

/** The meadow's lake: the sky and the far shore's trees in it, the shallows clear. */
export const WATER_VERT = /* glsl */ `
varying vec3 vPos;
varying vec3 vCam;
void main() {
  vPos = position;
  vCam = ${CAM};
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

export const WATER_FRAG = /* glsl */ `
${SKY_GLSL}
${LAKE_GLSL}
uniform vec3 uKeyDir;
uniform vec3 uKeyCol;
uniform vec3 uHaze;
uniform float uHazeNear;
uniform float uHazeFar;
uniform vec3 uDeep;
uniform vec3 uTreeRefl;
uniform float uTime;
uniform float uSize;
uniform float uLevel;
varying vec3 vPos;
varying vec3 vCam;
void main() {
  vec2 q = vPos.xz / uSize;
  float depth = uLevel - lakeH(q);
  if (depth <= 0.0) discard;
  vec2 w = q * 6.0;
  float t = uTime;
  vec2 slope = vec2(
    sin(w.x * 1.7 + t * 0.9) + 0.6 * sin(w.x * 3.1 - w.y * 1.3 + t * 1.4),
    sin(w.y * 2.3 - t * 0.7) + 0.5 * sin(w.y * 4.1 + w.x * 0.8 + t * 1.1)) * 0.02;
  vec3 n = normalize(vec3(slope.x, 1.0, slope.y));
  vec3 v = normalize(vCam - vPos);
  float fres = 0.02 + 0.98 * pow(1.0 - max(dot(n, v), 0.0), 5.0);
  vec3 r = reflect(-v, n);
  vec3 refl = skyOf(r);
  // (the far shore's trees, upside down, close under it)
  float f = farZ(q.x);
  refl = mix(refl, uTreeRefl, (1.0 - smoothstep(f + 0.3, f + 4.0, q.y)) * 0.9);
  vec3 c = mix(uDeep, refl, fres);
  c += uKeyCol * pow(max(dot(r, uKeyDir), 0.0), 300.0) * 3.0;
  c = mix(c, uHaze, smoothstep(uHazeNear, uHazeFar, length(vPos.xz)));
  // (seen steeply, close in, the water is clearer: what is in it shows through, darkened;
  // toward the far shore it is all reflection)
  float a = mix(0.35, 0.94, smoothstep(0.0, 0.06, depth)) * smoothstep(0.0, 0.008, depth);
  gl_FragColor = vec4(c, a * mix(0.5, 1.0, smoothstep(0.05, 0.5, fres)));
  ${OUT}
}`;

/** A treeline on the far shore: crowns cut out against the sky, lit along their tops. */
export const TREELINE_VERT = /* glsl */ `
attribute float aTop;
attribute float aTone;
varying float vTop;
varying float vTone;
varying vec3 vPos;
varying vec3 vCam;
void main() {
  vTop = aTop;
  vTone = aTone;
  vPos = position;
  vCam = ${CAM};
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

export const TREELINE_FRAG = /* glsl */ `
${LIT_GLSL}
uniform vec3 uTree;
uniform vec3 uTreeLit;
varying float vTop;
varying float vTone;
varying vec3 vPos;
varying vec3 vCam;
void main() {
  vec3 c = mix(uTree, uTreeLit, vTop * vTop) * vTone;
  c = mix(c, hazeOf(vPos, vCam), hazeAt(vPos));
  gl_FragColor = vec4(c, 1.0);
  ${OUT}
}`;

/** Grass blades, swaying, darker at the root and lit through at the tip. */
export const GRASS_VERT = /* glsl */ `
attribute float aTip;
attribute float aPhase;
attribute float aShade;
uniform float uTime;
uniform float uSize;
varying float vTip;
varying float vShade;
varying vec3 vPos;
varying vec3 vCam;
void main() {
  vec3 p = position;
  float sway = sin(uTime * 1.4 + aPhase) * 0.5 + sin(uTime * 0.8 + aPhase * 1.7) * 0.5;
  p.x += sway * aTip * aTip * uSize * 0.012;
  vTip = aTip;
  vShade = aShade;
  vPos = p;
  vCam = ${CAM};
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`;

export const GRASS_FRAG = /* glsl */ `
${LIT_GLSL}
uniform vec3 uRoot;
uniform vec3 uTipCol;
varying float vTip;
varying float vShade;
varying vec3 vPos;
varying vec3 vCam;
void main() {
  vec3 albedo = mix(uRoot, uTipCol, vTip) * vShade;
  // (lit as the floor it grows from is, and a little more toward the tip, where the key
  // shows through it)
  float key = mix(uDim, 1.0, poolAt(vPos));
  vec3 c = albedo * (lightOf(vec3(0.0, 1.0, 0.0), key) + uKeyCol * 0.25 * vTip);
  c = mix(c, hazeOf(vPos, vCam), hazeAt(vPos));
  gl_FragColor = vec4(c, 1.0);
  ${OUT}
}`;

/**
 * Fern fronds, and the forest's other leaves near the floor: lit through, in the sun's
 * patches.
 */
export const FERN_VERT = /* glsl */ `
attribute float aTip;
varying float vTip;
varying vec3 vPos;
varying vec3 vNrm;
varying vec3 vCam;
void main() {
  vTip = aTip;
  vPos = position;
  vNrm = normal;
  vCam = ${CAM};
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

export const FERN_FRAG = /* glsl */ `
${LIT_GLSL}
uniform vec3 uDark;
uniform vec3 uLight;
varying float vTip;
varying vec3 vPos;
varying vec3 vNrm;
varying vec3 vCam;
void main() {
  // (each leaflet's face toward the eye)
  vec3 n = normalize(vNrm);
  n *= sign(dot(n, vCam - vPos) + 1e-4);
  vec3 albedo = mix(uDark, uLight, vTip);
  float lit = poolAt(vPos);
#ifdef DAPPLE
  lit = max(lit, sunAt(vPos.xz) * 0.95);
#endif
  float key = mix(uDim, 1.0, lit);
  // (a leaf is thin: the key shows through it from behind, warmer)
  vec3 through = uKeyCol * max(dot(-n, uKeyDir), 0.0) * key * 0.45 * vec3(1.0, 1.05, 0.6);
  vec3 c = albedo * (lightOf(n, key) + through);
  c = mix(c, hazeOf(vPos, vCam), hazeAt(vPos));
  gl_FragColor = vec4(c, 1.0);
  ${OUT}
}`;

/** Bark: the forest's trunks and a fallen log, streaked, mossy at the foot and on top. */
export const BARK_VERT = FERN_VERT;

export const BARK_FRAG = /* glsl */ `
${LIT_GLSL}
uniform vec3 uBark;
uniform vec3 uBarkDark;
uniform vec3 uMoss;
uniform float uSize;
uniform float uGroundY;
varying float vTip;
varying vec3 vPos;
varying vec3 vNrm;
varying vec3 vCam;
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
void main() {
  vec3 n = normalize(vNrm);
  // vTip: how far round the trunk, 0…1 (for the bark's streaks, which run along it)
  float along = (vPos.y - uGroundY) / uSize;
  float streak = vnoise(vec2(vTip * 14.0, along * 1.1)) * 0.6
    + vnoise(vec2(vTip * 38.0, along * 3.2)) * 0.4;
  vec3 albedo = mix(uBarkDark, uBark, streak);
  float up = smoothstep(0.35, 0.85, n.y);
  float foot = 1.0 - smoothstep(0.0, 0.9, along);
  float patchy = smoothstep(0.25, 0.6, vnoise(vPos.xz / uSize * 3.0 + along * 2.0));
  albedo = mix(albedo, uMoss, max(up, foot) * patchy * 0.9);
  float lit = poolAt(vPos);
#ifdef DAPPLE
  lit = max(lit, sunAt(vPos.xz + vec2(along * 0.4 * uSize, 0.0)) * 0.8);
#endif
  vec3 c = albedo * lightOf(n, mix(uDim, 1.0, lit));
  // (darker up toward the canopy)
  c *= mix(1.0, 0.4, smoothstep(2.0, 8.0, along));
  c = mix(c, hazeOf(vPos, vCam), hazeAt(vPos));
  gl_FragColor = vec4(c, 1.0);
  ${OUT}
}`;

/**
 * A shaft of light through the canopy: a soft band, brightest in its middle, fading at
 * its ends.
 */
export const SHAFT_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

export const SHAFT_FRAG = /* glsl */ `
uniform vec3 uColor;
uniform float uOpacity;
varying vec2 vUv;
void main() {
  float across = exp(-pow((vUv.x - 0.5) * 3.4, 2.0) * 2.0);
  float along = smoothstep(0.0, 0.08, vUv.y) * (1.0 - smoothstep(0.45, 1.0, vUv.y));
  gl_FragColor = vec4(uColor, across * along * uOpacity);
  ${OUT}
}`;

/**
 * A disc of floor in rings, finer near the middle.
 *
 * @param radius - Its radius.
 * @param y - Its height.
 * @param rings - How many rings (more where the floor bends, as the meadow's at its
 *   lake).
 * @param segs - How many segments a ring.
 * @returns The disc.
 */
export function floorGeometry(
  radius: number,
  y: number,
  rings = 28,
  segs = 72,
): THREE.BufferGeometry {
  const pos: number[] = [0, y, 0];
  const nrm: number[] = [0, 1, 0];
  for (let i = 1; i <= rings; i++) {
    const r = radius * Math.pow(i / rings, 2);
    for (let j = 0; j < segs; j++) {
      const a = (j / segs) * Math.PI * 2;
      pos.push(Math.cos(a) * r, y, Math.sin(a) * r);
      nrm.push(0, 1, 0);
    }
  }
  const idx: number[] = [];
  for (let j = 0; j < segs; j++) idx.push(0, 1 + ((j + 1) % segs), 1 + j);
  for (let i = 1; i < rings; i++)
    for (let j = 0; j < segs; j++) {
      const a = 1 + (i - 1) * segs + j;
      const b = 1 + (i - 1) * segs + ((j + 1) % segs);
      const c = 1 + i * segs + j;
      const d = 1 + i * segs + ((j + 1) % segs);
      idx.push(a, b, c, b, d, c);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3));
  g.setIndex(idx);
  return g;
}

/**
 * Specks in the air about the creature, round its back and sides (none between it and the
 * camera).
 *
 * @param size - The creature's size.
 * @param y - The floor's height.
 * @param count - How many.
 * @returns The specks, each with its seed (phase, speed, reach, brightness).
 */
export function moteGeometry(
  size: number,
  y: number,
  count: number,
): THREE.BufferGeometry {
  const pos = new Float32Array(count * 3);
  const seed = new Float32Array(count * 4);
  let s = 0x2f6b9a1;
  const rnd = (): number => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = 0; i < count; i++) {
    const a = Math.PI + (rnd() * 2 - 1) * 2.0;
    const r = size * (0.35 + rnd() * 1.8);
    const up = size * (0.04 + rnd() * rnd() * 0.9);
    pos.set([Math.sin(a) * r, y + up, Math.cos(a) * r], i * 3);
    const reach = size * (0.05 + rnd() * 0.12);
    seed.set([rnd() * 100, 0.15 + rnd() * 0.35, reach, 0.4 + rnd() * 0.6], i * 4);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 4));
  return g;
}
