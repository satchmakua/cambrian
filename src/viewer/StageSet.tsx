/**
 * The breeder's set, drawn (stageLook.ts has its looks): a sky, a patch of ground lit where the creature
 * stands and lost in haze beyond, stones round the back, specks drifting in the light, and the set's
 * lights — a key in front, a cool rim behind, the sky's and the ground's light, and a little ambient.
 *
 * Everything here but the creature's shadow is built in the set's frame and turned with the camera's
 * bearing each frame, with the environment the creature reflects: as the camera goes round, the
 * creature seems to turn on the spot under lights that keep their places, its rim light always behind.
 *
 * Cheap by design, since a laptop's built-in graphics draw it at Low: the ground, stones and sky are
 * small shaders of their own (two texture reads at most), lit by the set's lights in the set's frame
 * — so none of the creature's programs changes for them (the same lights, no fog), and nothing here
 * waits on a long shader build. The creature's shadow from the key light is laid on the ground where
 * shadows are drawn; where there is no soft contact shadow (Low), a blob of shade under its footprint
 * stands in for both.
 */
import { type ReactElement, useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { SET_LOOKS, groundTexels, stonesOf, type SetLook, type SetKind } from './stageLook';
import { setEnvTexture } from './StudioEnvironment';

/** the sky's radius and the ground's, × the creature's size (inside the camera's far plane: Framer sets it at 30) */
const SKY_R = 18;
const GROUND_R = 16;

let TEXTURES: { albedo: THREE.DataTexture; normal: THREE.DataTexture; blob: THREE.DataTexture } | null = null;
/** the ground's two textures and the blob's shade, made once a session */
function textures(): NonNullable<typeof TEXTURES> {
  if (TEXTURES) return TEXTURES;
  const t = groundTexels(256, 7);
  const tile = (data: Uint8Array, srgb: boolean) => {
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
  const B = 64;
  const shade = new Uint8Array(B * B * 4);
  for (let y = 0; y < B; y++)
    for (let x = 0; x < B; x++) {
      const r = Math.hypot((x + 0.5) / B - 0.5, (y + 0.5) / B - 0.5) * 2;
      const a = Math.round(255 * Math.pow(Math.max(0, 1 - r), 1.6));
      shade.set([a, a, a, 255], (y * B + x) * 4);
    }
  const blob = new THREE.DataTexture(shade, B, B, THREE.RGBAFormat);
  blob.magFilter = THREE.LinearFilter;
  blob.minFilter = THREE.LinearFilter;
  blob.needsUpdate = true;
  TEXTURES = { albedo: tile(t.albedo, true), normal: tile(t.normal, false), blob };
  return TEXTURES;
}

const SKY_VERT = /* glsl */ `
varying vec3 vDir;
void main() {
  // (the set only turns: its matrix's inverse is its transpose)
  vec3 cam = transpose(mat3(modelMatrix)) * cameraPosition;
  vDir = position - cam;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const SKY_FRAG = /* glsl */ `
uniform vec3 uZenith;
uniform vec3 uHorizon;
uniform vec3 uBelow;
uniform vec3 uGlow;
uniform vec2 uGlowAt;
uniform float uGlowTight;
uniform float uGlowFall;
varying vec3 vDir;
void main() {
  vec3 d = normalize(vDir);
  float e = d.y;
  vec3 c = e >= 0.0 ? mix(uHorizon, uZenith, smoothstep(0.0, 0.55, e)) : mix(uHorizon, uBelow, smoothstep(0.0, 0.12, -e));
  float hl = length(d.xz);
  float toward = hl > 1e-4 ? max(dot(d.xz / hl, uGlowAt), 0.0) : 0.0;
  c += uGlow * pow(toward, uGlowTight) * exp(-max(e, 0.0) * uGlowFall * 4.0) * smoothstep(-0.1, 0.0, e);
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #ifdef TONE_MAPPING
  // (drawn straight to the screen: a dark gradient bands in eight bits without a little noise)
  gl_FragColor.rgb += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
  #endif
}`;

const GROUND_VERT = /* glsl */ `
varying vec3 vPos;
varying vec3 vNrm;
varying vec3 vCam;
void main() {
  vPos = position;
  vNrm = normal;
  vCam = transpose(mat3(modelMatrix)) * cameraPosition;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

// The ground and its stones: the set's lights in the set's frame, a pool of key light where the
// creature stands, and the haze beyond. (Its light is scaled as three scales a matte surface's: the
// colours come in already divided by π.)
const GROUND_FRAG = /* glsl */ `
uniform sampler2D uAlbedo;
uniform sampler2D uNormal;
uniform vec3 uTint;
uniform float uTile;
uniform vec3 uKeyDir;
uniform vec3 uKeyCol;
uniform vec3 uRimDir;
uniform vec3 uRimCol;
uniform vec3 uSkyCol;
uniform vec3 uGndCol;
uniform float uInner;
uniform float uOuter;
uniform float uDim;
uniform vec3 uHaze;
uniform float uHazeNear;
uniform float uHazeFar;
uniform vec3 uGlow;
uniform vec2 uGlowAt;
uniform float uGlowTight;
varying vec3 vPos;
varying vec3 vNrm;
varying vec3 vCam;
void main() {
  vec2 p = vPos.xz / uTile;
#ifdef STONE
  vec3 n = normalize(vNrm);
  vec3 a = texture2D(uAlbedo, p * 0.7 + vPos.y / uTile * 0.5).rgb;
  vec3 albedo = mix(vec3(dot(a, vec3(0.3333))), a, 0.45) * uTint * 1.25;
#else
  vec3 a = texture2D(uAlbedo, p).rgb;
  // (a broad second reading breaks up the tile's repeat)
  vec3 b = texture2D(uAlbedo, p * 0.173 + vec2(0.37, 0.71)).rgb;
  vec3 albedo = a * uTint * clamp(dot(b, vec3(0.3333)) / 0.04, 0.55, 1.5);
  vec3 t = texture2D(uNormal, p).xyz * 2.0 - 1.0;
  vec3 n = normalize(vec3(t.x, t.z, t.y));
#endif
  float r = length(vPos.xz);
  float pool = 1.0 - smoothstep(uInner, uOuter, r);
  float key = max(dot(n, uKeyDir), 0.0) * mix(uDim, 1.0, pool);
  float rim = max(dot(n, uRimDir), 0.0);
  vec3 light = mix(uGndCol, uSkyCol, n.y * 0.5 + 0.5) + uKeyCol * key + uRimCol * rim;
  vec3 c = albedo * light;
  // the haze, lit as the sky is at the horizon (the glow toward its bearing)
  vec2 away = vPos.xz - vCam.xz;
  vec3 haze = uHaze + uGlow * pow(max(dot(normalize(away), uGlowAt), 0.0), uGlowTight);
  c = mix(c, haze, smoothstep(uHazeNear, uHazeFar, r));
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

const MOTE_VERT = /* glsl */ `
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
  vA = aSeed.w * (1.0 - smoothstep(uInner, uOuter, length(p.xz))) * (0.55 + 0.45 * sin(t * 1.7));
}`;

const MOTE_FRAG = /* glsl */ `
uniform vec3 uColor;
uniform float uOpacity;
varying float vA;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.25, 0.0, dot(c, c)) * vA * uOpacity;
  gl_FragColor = vec4(uColor, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

/**
 * A colour, scaled.
 *
 * @param hex - The colour, sRGB.
 * @param k - The scale.
 * @returns The colour, linear, scaled.
 */
function lin(hex: string, k = 1): THREE.Color {
  return new THREE.Color(hex).multiplyScalar(k);
}

function unit(d: readonly [number, number, number]): THREE.Vector3 {
  return new THREE.Vector3(d[0], d[1], d[2]).normalize();
}

/**
 * A disc of ground in rings, finer near the middle.
 *
 * @param radius - Its radius.
 * @param y - Its height.
 * @returns The disc.
 */
function groundGeometry(radius: number, y: number): THREE.BufferGeometry {
  const rings = 28;
  const segs = 72;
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
 * The set's stones as one mesh: rough, flat-faced lumps half sunk in the ground.
 *
 * @param size - The creature's size.
 * @param y - The ground's height.
 * @returns The stones.
 */
function stoneGeometry(size: number, y: number): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  for (const s of stonesOf(11, 2.4)) {
    const g = new THREE.IcosahedronGeometry(1, 0);
    const p = g.getAttribute('position') as THREE.BufferAttribute;
    // a lump: each corner pushed in or out by a hash of where it is (the same corner on every face alike)
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i);
      const yy = p.getY(i);
      const z = p.getZ(i);
      const h = Math.sin(x * 12.9898 + yy * 78.233 + z * 37.719 + s.seed * 0.001) * 43758.5453;
      const k = 0.62 + (h - Math.floor(h)) * 0.7;
      // (flattened on top, as weathered stone is)
      p.setXYZ(i, x * k, Math.min(yy * k, 0.55 + (h - Math.floor(h)) * 0.2), z * k);
    }
    g.scale(s.r * size, s.r * size * s.squat, s.r * size * (0.8 + (s.seed % 7) * 0.05));
    g.rotateY(s.turn);
    g.rotateZ(((s.seed % 13) / 13 - 0.5) * 0.5);
    g.translate(s.x * size, y + s.r * size * s.squat * 0.3, s.z * size);
    parts.push(g.index ? g.toNonIndexed() : g);
  }
  let count = 0;
  for (const g of parts) count += g.getAttribute('position').count;
  const pos = new Float32Array(count * 3);
  let at = 0;
  for (const g of parts) {
    pos.set((g.getAttribute('position') as THREE.BufferAttribute).array as Float32Array, at);
    at += g.getAttribute('position').count * 3;
    g.dispose();
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.computeVertexNormals(); // (not indexed: each face keeps its own normal — cut faces)
  return out;
}

/**
 * Specks in the air about the creature, round its back and sides (none between it and the camera).
 *
 * @param size - The creature's size.
 * @param y - The ground's height.
 * @param count - How many.
 * @returns The specks, each with its seed (phase, speed, reach, brightness).
 */
function moteGeometry(size: number, y: number, count: number): THREE.BufferGeometry {
  const pos = new Float32Array(count * 3);
  const seed = new Float32Array(count * 4);
  let s = 0x2f6b9a1;
  const rnd = () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = 0; i < count; i++) {
    const a = Math.PI + (rnd() * 2 - 1) * 2.0;
    const r = size * (0.35 + rnd() * 1.8);
    pos.set([Math.sin(a) * r, y + size * (0.04 + rnd() * rnd() * 0.9), Math.cos(a) * r], i * 3);
    seed.set([rnd() * 100, 0.15 + rnd() * 0.35, size * (0.05 + rnd() * 0.12), 0.4 + rnd() * 0.6], i * 4);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 4));
  return g;
}

/** The set's props: which set, how big the creature is and where its feet are, and what is drawn. */
export interface StageSetProps {
  set: SetKind;
  /** the creature's size (its largest extent) */
  size: number;
  /** the ground's height under the creature's middle */
  groundY: number;
  /** the creature's footprint, across (x) and along (z), for its shade where there is no soft shadow */
  footprint: readonly [number, number];
  /** the key light casts the creature's shadows on itself */
  shadows: boolean;
  /** no soft contact shadow is drawn (Low): a blob of shade stands in */
  blob: boolean;
}

/** The breeder's set: its sky, ground, stones, motes and lights, turned with the camera's bearing. */
export function StageSet({ set, size, groundY, footprint, shadows, blob }: StageSetProps): ReactElement {
  const look: SetLook = SET_LOOKS[set];
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  const turn = useRef<THREE.Group>(null);
  const tex = textures();

  // the creature's reflections are the set's own, turned with it
  useEffect(() => {
    const prev = scene.environment;
    const prevTurn = scene.environmentRotation.clone();
    scene.environment = setEnvTexture(gl, look);
    return () => {
      scene.environment = prev;
      scene.environmentRotation.copy(prevTurn);
    };
  }, [gl, scene, look]);

  const sky = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: SKY_VERT,
        fragmentShader: SKY_FRAG,
        side: THREE.BackSide,
        depthWrite: false,
        uniforms: {
          uZenith: { value: lin(look.sky.zenith) },
          uHorizon: { value: lin(look.sky.horizon) },
          uBelow: { value: lin(look.sky.below) },
          uGlow: { value: lin(look.sky.glow) },
          uGlowAt: { value: new THREE.Vector2(look.sky.glowAt[0], look.sky.glowAt[1]).normalize() },
          uGlowTight: { value: look.sky.glowTight },
          uGlowFall: { value: look.sky.glowFall },
        },
      }),
    [look],
  );
  const surface = useMemo(() => {
    const uniforms = (stone: boolean) => ({
      uAlbedo: { value: tex.albedo },
      uNormal: { value: tex.normal },
      uTint: { value: lin(look.ground.tint) },
      uTile: { value: look.ground.tile * size * (stone ? 0.6 : 1) },
      uKeyDir: { value: unit(look.key.dir) },
      uKeyCol: { value: lin(look.key.color, look.key.intensity / Math.PI) },
      uRimDir: { value: unit(look.rim.dir) },
      uRimCol: { value: lin(look.rim.color, (look.rim.intensity / Math.PI) * (stone ? 1 : 0.6)) },
      uSkyCol: { value: lin(look.hemi.sky, (look.hemi.intensity + look.ambient) / Math.PI) },
      uGndCol: { value: lin(look.hemi.ground, (look.hemi.intensity + look.ambient) / Math.PI) },
      uInner: { value: look.ground.inner * size },
      uOuter: { value: look.ground.outer * size },
      uDim: { value: look.ground.dim },
      uHaze: { value: lin(look.sky.horizon) },
      uHazeNear: { value: look.haze.near * size },
      uHazeFar: { value: look.haze.far * size },
      uGlow: { value: lin(look.sky.glow) },
      uGlowAt: { value: new THREE.Vector2(look.sky.glowAt[0], look.sky.glowAt[1]).normalize() },
      uGlowTight: { value: look.sky.glowTight },
    });
    return {
      ground: new THREE.ShaderMaterial({ vertexShader: GROUND_VERT, fragmentShader: GROUND_FRAG, uniforms: uniforms(false) }),
      stone: new THREE.ShaderMaterial({ vertexShader: GROUND_VERT, fragmentShader: GROUND_FRAG, uniforms: uniforms(true), defines: { STONE: '' } }),
    };
  }, [look, size, tex]);
  const motes = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: MOTE_VERT,
        fragmentShader: MOTE_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uPx: { value: 900 },
          uSize: { value: look.motes.size * size },
          uInner: { value: look.ground.inner * size * 1.4 },
          uOuter: { value: look.ground.outer * size },
          uColor: { value: lin(look.motes.color) },
          uOpacity: { value: look.motes.opacity },
        },
      }),
    [look, size],
  );
  const geo = useMemo(
    () => ({
      sky: new THREE.SphereGeometry(SKY_R * size, 48, 24),
      ground: groundGeometry(GROUND_R * size, groundY),
      stones: stoneGeometry(size, groundY),
      motes: look.motes.count > 0 ? moteGeometry(size, groundY, look.motes.count) : null,
    }),
    [size, groundY, look],
  );
  useEffect(
    () => () => {
      sky.dispose();
      surface.ground.dispose();
      surface.stone.dispose();
      motes.dispose();
    },
    [sky, surface, motes],
  );
  useEffect(
    () => () => {
      geo.sky.dispose();
      geo.ground.dispose();
      geo.stones.dispose();
      geo.motes?.dispose();
    },
    [geo],
  );

  // The set turns with the camera's bearing about the creature (the orbit's target is its middle, the
  // origin), and the environment with it.
  const px = useMemo(() => new THREE.Vector2(), []);
  useFrame((state) => {
    const g = turn.current;
    if (!g) return;
    const c = state.camera.position;
    const bearing = Math.atan2(c.x, c.z);
    g.rotation.y = bearing;
    scene.environmentRotation.set(0, bearing, 0);
    motes.uniforms.uTime.value = state.clock.elapsedTime;
    const cam = state.camera as THREE.PerspectiveCamera;
    state.gl.getDrawingBufferSize(px);
    motes.uniforms.uPx.value = px.y / (2 * Math.tan(THREE.MathUtils.degToRad(cam.fov) / 2));
  });

  const key = look.key.dir;
  const rim = look.rim.dir;
  const kd = 2.4 * size / Math.hypot(key[0], key[1], key[2]);
  const rd = 2.4 * size / Math.hypot(rim[0], rim[1], rim[2]);
  const reach = size * 1.4;
  return (
    <>
      <color attach="background" args={[look.sky.horizon]} />
      <group ref={turn}>
        <hemisphereLight args={[look.hemi.sky, look.hemi.ground, look.hemi.intensity]} />
        <ambientLight intensity={look.ambient} />
        {/* (the key's shadow camera is drawn tight round the creature, so its depth is fine: its bias is
            set to throw a limb's shadow and the creature's on the ground, but not to shade a body by its
            own curve — there the light already falls off, and a hard edge left the fur's tips lit as grains
            across a dark flank) */}
        <directionalLight
          position={[key[0] * kd, key[1] * kd, key[2] * kd]}
          color={look.key.color}
          intensity={look.key.intensity}
          castShadow={shadows}
          shadow-mapSize={[1024, 1024]}
          shadow-bias={-0.006}
          shadow-normalBias={size * 0.02}
          shadow-camera-left={-reach}
          shadow-camera-right={reach}
          shadow-camera-top={reach}
          shadow-camera-bottom={-reach}
          shadow-camera-near={size * 0.2}
          shadow-camera-far={size * 6}
        />
        <directionalLight position={[rim[0] * rd, rim[1] * rd, rim[2] * rd]} color={look.rim.color} intensity={look.rim.intensity} />
        {/* (the sky is drawn after the solid things, so that only the pixels left uncovered pay for it: drawn
            first, it was shaded under the whole ground, on a built-in GPU a millisecond a frame) */}
        <mesh geometry={geo.sky} material={sky} renderOrder={1} frustumCulled={false} userData={{ noAO: true }} />
        <mesh geometry={geo.ground} material={surface.ground} />
        <mesh geometry={geo.stones} material={surface.stone} />
        {geo.motes && <points geometry={geo.motes} material={motes} frustumCulled={false} userData={{ noAO: true }} />}
      </group>
      {/* (the key light's shadow of the creature, laid on the ground where shadows are drawn) */}
      {shadows && (
        <mesh position={[0, groundY + size * 0.0015, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow renderOrder={1} userData={{ noAO: true }}>
          <planeGeometry args={[size * 3.2, size * 3.2]} />
          <shadowMaterial transparent opacity={0.5} depthWrite={false} />
        </mesh>
      )}
      {blob && (
        <mesh position={[0, groundY + size * 0.003, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[footprint[0] * 1.3, footprint[1] * 1.3, 1]} renderOrder={1} userData={{ noAO: true }}>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial color={0x000000} alphaMap={tex.blob} transparent opacity={0.62} depthWrite={false} />
        </mesh>
      )}
    </>
  );
}
