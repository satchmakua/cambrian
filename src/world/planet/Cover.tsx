/**
 * What lies on a planet's ground about the camera (coverPlan.ts): each ground's own
 * plants (reeds, tall grass, scrub, cactus, ferns, glowing growths) grown from the
 * planet's genes, its rocks, and the marsh's mist and a volcanic field's smoke.
 *
 * Made only near the ground, a tile at a time as the camera comes to it, and kept a while
 * after. The plants are instanced by species, each near or far (as the trees are:
 * plantsSeen.ts), so a reed bed costs what one reed does a few hundred times over; the
 * rocks are three shapes, instanced; the mist and smoke are soft cards turned to the
 * camera, drifting and rising, drawn after the air (their render order past its 2).
 */
import { type ReactElement, useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { groundFloraOf } from '../../engine/flora';
import { unitHash } from '../../engine/rng';
import { heightOn, type PlanetGround } from '../../sim/planetGround';
import { swingAt, warmthNow } from '../../sim/planetSeasons';
import type { PlanetSurface } from '../../sim/planetSurface';
import { anyTangent, cross, turn, type Vec3 } from '../../sim/sphere';
import { tempOn } from '../../sim/planetGround';
import type { World } from '../../sim/world';
import { useQuality } from '../../ui/settings';
import { withAir } from '../../viewer/airShader';
import { disposeLooks, plantLooks } from '../plantField';
import { rockGeometry } from '../rockShape';
import { plantMaterial } from '../plantLook';
import {
  coverTile,
  ROCK_SHAPES,
  tileKey,
  tilesFor,
  tilesRound,
  type TileCover,
} from './coverPlan';
import { pickPlants, picked, sendPicked, type Picked } from './plantsSeen';
import { tellShown, useSownFlora, type Shown } from '../sown';

/** the most of each species, rock shape and wisp drawn at once */
const PLANT_CAP = 1600;
const ROCK_CAP = 900;
const WISP_CAP = 360;
/** tiles kept made (the nearest are always among them) */
const KEEP = 900;
/**
 * tiles made in one frame at most (a long flight down makes the rest over a few frames)
 */
const MAKE_PER_FRAME = 60;
/**
 * how often the cover is laid again while the camera stays put (s), and how far it may
 * move (bu)
 */
const LAY_EVERY = 1.5;
const LAY_MOVE = 2.5;

const O = new THREE.Object3D();
const BASIS = new THREE.Matrix4();
const VX = new THREE.Vector3();
const VY = new THREE.Vector3();
const VZ = new THREE.Vector3();
const TINT = new THREE.Color();

/**
 * A matrix standing at p on the planet's ground, `rise` up its own up, turned `spin`,
 * scaled.
 *
 * @param R - The planet's radius.
 * @param p - The unit vector.
 * @param h - The ground's height there.
 * @param rise - How far up its own up.
 * @param spin - The turn about its up.
 * @param sx - Its scale across.
 * @param sy - Its scale up.
 * @returns The matrix (shared: copy it out).
 */
function standAt(
  R: number,
  p: Vec3,
  h: number,
  rise: number,
  spin: number,
  sx: number,
  sy: number,
): THREE.Matrix4 {
  const f = turn(p, anyTangent(p), spin);
  const x = cross(p, f);
  BASIS.makeBasis(
    VX.set(x[0], x[1], x[2]),
    VY.set(p[0], p[1], p[2]),
    VZ.set(f[0], f[1], f[2]),
  );
  O.quaternion.setFromRotationMatrix(BASIS);
  O.position.set(p[0], p[1], p[2]).multiplyScalar(R + h + rise);
  O.scale.set(sx, sy, sx);
  O.updateMatrix();
  return O.matrix;
}

/** The mist's and the smoke's cards: turned to the camera, soft, drifting or rising. */
function wispMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uLight: { value: 1 } },
    vertexShader: /* glsl */ `
attribute vec4 aWisp; // kind (0 mist, 1 smoke), phase, reach, the ground's up as a code
varying vec2 vUv;
varying float vKind;
varying float vFade;
varying float vLife;
uniform float uTime;
void main() {
  vUv = uv;
  vKind = aWisp.x;
  vec4 base = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  vec3 up = normalize(base.xyz);
  float size = aWisp.z;
  vec3 at = base.xyz;
  if (vKind > 0.5) {
    // smoke: a puff rising from its vent over its life, growing, drifting downwind
    float life = fract(uTime * 0.06 + aWisp.y);
    vLife = life;
    vec3 wind = normalize(cross(up, vec3(0.3, 1.0, 0.2)));
    at += up * (life * 14.0 + 0.5) + wind * life * 5.0;
    size *= 0.5 + 1.4 * life;
  } else {
    // mist: low over the water, breathing in and out, drifting a little
    float t = uTime * 0.05 + aWisp.y * 6.283;
    vLife = 0.5 + 0.5 * sin(t);
    vec3 drift = normalize(cross(up, vec3(1.0, 0.2, 0.4)));
    at += up * (0.6 + 0.4 * sin(t * 0.7)) + drift * 2.0 * sin(t);
  }
  vec3 toCam = cameraPosition - at;
  float d = length(toCam);
  vec3 side = normalize(cross(up, toCam));
  vec3 rise = normalize(cross(toCam, side));
  float tall = vKind > 0.5 ? 2.0 : 0.9;
  vec3 p = at + side * (uv.x - 0.5) * size * 2.0 + rise * (uv.y - 0.5) * size * tall;
  // (gone near the lens, and faded far off where the ground's own haze takes over)
  vFade = smoothstep(1.5, 6.0, d) * (1.0 - smoothstep(40.0, 70.0, d));
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,
    fragmentShader: /* glsl */ `
varying vec2 vUv;
varying float vKind;
varying float vFade;
varying float vLife;
uniform float uTime;
uniform float uLight;
float h2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n2(vec2 x) {
  vec2 i = floor(x), f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x),
             mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y);
}
void main() {
  vec2 c = vUv - 0.5;
  float r = length(c * vec2(1.0, vKind > 0.5 ? 1.0 : 2.0)) * 2.0;
  float puff = 1.0 - smoothstep(0.35, 1.0, r);
  float n = n2(vUv * 4.0 + vec2(uTime * 0.05, -uTime * 0.08)) * 0.6
      + n2(vUv * 9.0 - uTime * 0.04) * 0.4;
  float a = puff * smoothstep(0.25, 0.75, n) * vFade;
  vec3 col;
  if (vKind > 0.5) {
    // grey-black smoke, lit dull red from the lava under it while it is low
    a *= smoothstep(0.0, 0.12, vLife) * (1.0 - smoothstep(0.55, 1.0, vLife)) * 0.75;
    col = mix(vec3(0.16, 0.15, 0.15), vec3(0.34, 0.33, 0.32), n) * (0.25 + 0.75 * uLight);
    col += vec3(0.9, 0.25, 0.05) * (1.0 - smoothstep(0.0, 0.3, vLife)) * 0.6;
  } else {
    a *= 0.32 * (0.6 + 0.4 * vLife);
    col = mix(vec3(0.62, 0.66, 0.66), vec3(0.84, 0.86, 0.85), n) * (0.06 + 0.94 * uLight);
  }
  if (a < 0.004) discard;
  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,
    transparent: true,
    depthWrite: false,
  });
}

/** one species' cover plants: near and far meshes, and what is laid now */
interface Kind {
  near: THREE.InstancedMesh;
  far: THREE.InstancedMesh;
  n: number;
  mats: Float32Array;
  cols: Float32Array;
  at: Float32Array;
  pick: Picked;
}

/** A planet's ground cover, mist and smoke about the camera. */
export function Cover({
  ground,
  world,
  tilt,
}: {
  ground: PlanetGround;
  world: World;
  tilt: number;
}): ReactElement {
  const q = useQuality();
  const R = ground.radius;
  const n = useMemo(() => tilesFor(R), [R]);
  // (a ground's own species, with any plant the player sowed in one's place)
  const flora = useSownFlora(() => groundFloraOf(ground.seed), [ground.seed], world);
  const under = flora.under;
  const looks = useMemo(
    () => plantLooks({ tree: [], pine: [], bush: [], under }, ['under']).under,
    [under],
  );
  useEffect(
    () => () => disposeLooks({ tree: [], pine: [], bush: [], under: looks }),
    [looks],
  );
  const mat = useMemo(
    () => withAir(plantMaterial({ sway: 0.7, lite: q.plantLite }), 2),
    [q.plantLite],
  );
  useEffect(() => () => mat.dispose(), [mat]);
  const rockMat = useMemo(
    () =>
      withAir(
        new THREE.MeshStandardMaterial({
          roughness: 0.9,
          metalness: 0,
          flatShading: true,
        }),
        2,
      ),
    [],
  );
  const rockGeos = useMemo(
    () => Array.from({ length: ROCK_SHAPES }, (_, i) => rockGeometry(i + 1)),
    [],
  );
  const wispMat = useMemo(() => wispMaterial(), []);
  const wispGeo = useMemo(() => new THREE.PlaneGeometry(1, 1), []);
  useEffect(
    () => () => {
      rockMat.dispose();
      rockGeos.forEach((g) => g.dispose());
      wispMat.dispose();
      wispGeo.dispose();
    },
    [rockMat, rockGeos, wispMat, wispGeo],
  );

  const parts = useMemo(() => {
    const group = new THREE.Group();
    group.name = 'planet-cover';
    const make = (g: THREE.BufferGeometry, m: THREE.Material, cap: number) => {
      const im = new THREE.InstancedMesh(g, m, cap);
      im.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3);
      im.frustumCulled = false;
      im.count = 0;
      im.visible = false;
      group.add(im);
      return im;
    };
    const kinds: Kind[] = looks.map((l) => ({
      near: make(l.meshes.near, mat, PLANT_CAP),
      far: make(l.meshes.far, mat, PLANT_CAP),
      n: 0,
      mats: new Float32Array(PLANT_CAP * 16),
      cols: new Float32Array(PLANT_CAP * 3),
      at: new Float32Array(PLANT_CAP * 3),
      pick: picked(PLANT_CAP),
    }));
    const rocks = rockGeos.map((g) => make(g, rockMat, ROCK_CAP));
    const wisps = new THREE.InstancedMesh(wispGeo, wispMat, WISP_CAP);
    const wispAttr = new THREE.InstancedBufferAttribute(
      new Float32Array(WISP_CAP * 4),
      4,
    );
    wispGeo.setAttribute('aWisp', wispAttr);
    wisps.frustumCulled = false;
    wisps.count = 0;
    wisps.renderOrder = 3;
    group.add(wisps);
    return { group, kinds, rocks, wisps, wispAttr };
  }, [looks, mat, rockGeos, rockMat, wispGeo, wispMat]);
  useEffect(
    () => () => {
      for (const k of parts.kinds) {
        k.near.dispose();
        k.far.dispose();
      }
      parts.rocks.forEach((r) => r.dispose());
      parts.wisps.dispose();
    },
    [parts],
  );
  // (the ground cover laid about the camera now, for the camera sent to look at a sown
  // one)
  useEffect(
    () =>
      tellShown(
        'planet-under',
        'under',
        () =>
          parts.kinds.flatMap((k, look) =>
            Array.from({ length: k.n }, (_, i): Shown => ({
              look,
              at: [k.at[i * 3], k.at[i * 3 + 1], k.at[i * 3 + 2]],
              h: 0,
            })),
          ),
        under.map((s) => !!s.sown),
      ),
    [parts, under],
  );

  const tiles = useRef(new Map<number, TileCover>());
  const shown = useRef(true);
  const pending = useRef(true);
  const since = useRef(LAY_EVERY);
  const from = useRef(new THREE.Vector3(1e9, 0, 0));
  useEffect(() => {
    tiles.current.clear();
    pending.current = true;
    since.current = LAY_EVERY;
  }, [ground, under, q.understory]);
  const thick = Math.max(0.5, Math.min(1, q.understory / 1400));
  const reach = Math.max(26, Math.min(55, q.plantNear * 0.85));

  useFrame((st, dt) => {
    wispMat.uniforms.uTime.value =
      (wispMat.uniforms.uTime.value as number) + Math.min(dt, 0.1);
    const cam = st.camera.position;
    const cl = cam.length() || 1;
    const p: Vec3 = [cam.x / cl, cam.y / cl, cam.z / cl];
    const sun = (world.surface as PlanetSurface).sunAt(world.time);
    wispMat.uniforms.uLight.value = smoothstep(
      -0.12,
      0.3,
      sun[0] * p[0] + sun[1] * p[1] + sun[2] * p[2],
    );
    since.current += dt;
    const moved = cam.distanceToSquared(from.current) > LAY_MOVE * LAY_MOVE;
    if (!moved && !pending.current && since.current < LAY_EVERY) return;
    since.current = 0;
    from.current.copy(cam);
    // far above the ground (a region's or an orbit's view) there is none to see
    if (cl - R - heightOn(ground, p) > reach * 1.6) {
      if (shown.current) {
        for (const k of parts.kinds) k.near.visible = k.far.visible = false;
        for (const r of parts.rocks) r.visible = false;
        parts.wisps.visible = false;
        shown.current = false;
      }
      return;
    }
    shown.current = true;
    // the tiles round the camera: those not made yet, made (the nearest first, a few a
    // frame)
    const want = tilesRound(p, R, reach, n);
    let made = 0;
    for (const t of want) {
      const key = tileKey(t, n);
      if (tiles.current.has(key)) continue;
      if (made >= MAKE_PER_FRAME) break;
      made++;
      tiles.current.set(key, coverTile(ground, under, t, n, thick));
    }
    const keys = want.map((t) => tileKey(t, n)).filter((k) => tiles.current.has(k));
    pending.current = keys.length < want.length;
    // (the oldest tiles let go)
    if (tiles.current.size > KEEP) {
      const keep = new Set(keys);
      for (const k of tiles.current.keys()) {
        if (tiles.current.size <= KEEP * 0.8) break;
        if (!keep.has(k)) tiles.current.delete(k);
      }
    }
    // lay them: each plant by its species, each rock by its shape, each wisp
    const sea = (world.surface as Partial<PlanetSurface>).seaLevel?.() ?? 0;
    for (const k of parts.kinds) k.n = 0;
    const rockN = parts.rocks.map(() => 0);
    let wispN = 0;
    const wispArr = parts.wispAttr.array as Float32Array;
    for (const key of keys) {
      const tc = tiles.current.get(key)!;
      for (const it of tc.plants) {
        const k = parts.kinds[it.kind];
        if (!k || k.n >= PLANT_CAP || it.h < sea + 0.1) continue;
        standAt(R, it.p, it.h, -0.03 * it.size, it.turn, it.size, it.size).toArray(
          k.mats,
          k.n * 16,
        );
        k.at[k.n * 3] = it.p[0] * (R + it.h + it.size * 0.5);
        k.at[k.n * 3 + 1] = it.p[1] * (R + it.h + it.size * 0.5);
        k.at[k.n * 3 + 2] = it.p[2] * (R + it.h + it.size * 0.5);
        const mean = tempOn(ground, it.p);
        const now =
          mean >= 18
            ? mean
            : warmthNow(mean, swingAt(tilt, it.p[1]), world.time, it.p[1]);
        k.cols[k.n * 3] = 0.86 + 0.28 * unitHash(key, it.kind, Math.round(it.turn * 1e4));
        k.cols[k.n * 3 + 1] = 1 - smoothstep(6, 11, now);
        k.cols[k.n * 3 + 2] = 1 - smoothstep(1, 5, now);
        k.n++;
      }
      for (const it of tc.rocks) {
        const m = parts.rocks[it.kind];
        const i = rockN[it.kind];
        if (i >= ROCK_CAP || it.h < sea + 0.1) continue;
        m.setMatrixAt(
          i,
          standAt(R, it.p, it.h, -0.12 * it.size, it.turn, it.size, it.size),
        );
        m.setColorAt(
          i,
          TINT.setRGB(it.colour[0], it.colour[1], it.colour[2], THREE.SRGBColorSpace),
        );
        rockN[it.kind]++;
      }
      for (const it of tc.wisps) {
        if (wispN >= WISP_CAP || it.h < sea - 0.5) continue;
        parts.wisps.setMatrixAt(wispN, standAt(R, it.p, it.h, 0, 0, 1, 1));
        wispArr.set([it.kind, it.colour[0], it.size, 0], wispN * 4);
        wispN++;
      }
    }
    parts.rocks.forEach((m, i) => {
      m.count = rockN[i];
      m.visible = rockN[i] > 0;
      m.instanceMatrix.needsUpdate = true;
      if (m.instanceColor) m.instanceColor.needsUpdate = true;
    });
    parts.wisps.count = wispN;
    parts.wisps.visible = wispN > 0;
    parts.wisps.instanceMatrix.needsUpdate = true;
    parts.wispAttr.needsUpdate = true;
    // each species' plants, near in their full shape and far in their coarse one
    const near = Math.min(14, reach * 0.4);
    for (const k of parts.kinds) {
      pickPlants([cam.x, cam.y, cam.z], k.at.subarray(0, k.n * 3), R, near, null, k.pick);
      sendPicked(k.near, k.mats, k.cols, [[k.pick.near, k.pick.nNear]]);
      sendPicked(k.far, k.mats, k.cols, [[k.pick.far, k.pick.nFar]]);
    }
  });
  return <primitive object={parts.group} />;
}

function smoothstep(a: number, b: number, x: number): number {
  const u = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return u * u * (3 - 2 * u);
}
