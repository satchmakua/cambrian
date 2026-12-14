/**
 * The breeder's living scenes, drawn inside the set's turning frame (StageSet.tsx): a
 * forest floor in daylight, and a lakeshore meadow in the morning.
 *
 * The forest: moss and fallen leaves underfoot, ferns, a fallen log, trunks close by and
 * more going back into a green haze, light falling through the canopy in patches and in
 * shafts. The meadow: grass to the water's edge, the lake behind the creature with the
 * sky and the far shore's trees in it, the far shore pale in the haze.
 *
 * Both are built once for a creature's size, as a few meshes each, every one drawn by a
 * small shader of its own (stageShaders.ts), lit by the set's lights in the set's frame.
 * Because the set turns with the camera, a flat thing set across the view (a shaft of
 * light, the far treeline) is always seen face on.
 */
import { type ReactElement, useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { mulberry32 } from '../engine/rng';
import {
  LAKE_LEVEL,
  farShoreZ,
  fernsOf,
  shoreZ,
  trunksOf,
  type SetLook,
} from './stageLook';
import {
  BARK_FRAG,
  BARK_VERT,
  FERN_FRAG,
  FERN_VERT,
  GRASS_FRAG,
  GRASS_VERT,
  SHAFT_FRAG,
  SHAFT_VERT,
  TREELINE_FRAG,
  TREELINE_VERT,
  WATER_FRAG,
  WATER_VERT,
  floorTextures,
  lin,
  litUniforms,
  skyUniforms,
  unit,
} from './stageShaders';

/**
 * Parts as one mesh, each made non-indexed, with the attributes they all have.
 *
 * @param parts - The parts.
 * @param names - The attributes to keep.
 * @returns The merged geometry (the parts are disposed).
 */
function merged(
  parts: THREE.BufferGeometry[],
  names: readonly string[],
): THREE.BufferGeometry {
  const flat = parts.map((g) => (g.index ? g.toNonIndexed() : g));
  const out = new THREE.BufferGeometry();
  for (const name of names) {
    const first = flat[0].getAttribute(name) as THREE.BufferAttribute;
    let count = 0;
    for (const g of flat) count += g.getAttribute(name).count;
    const data = new Float32Array(count * first.itemSize);
    let at = 0;
    for (const g of flat) {
      const a = g.getAttribute(name) as THREE.BufferAttribute;
      data.set(a.array as Float32Array, at);
      at += a.count * a.itemSize;
    }
    out.setAttribute(name, new THREE.BufferAttribute(data, first.itemSize));
  }
  for (const g of parts) g.dispose();
  for (const g of flat) g.dispose();
  return out;
}

/**
 * The forest's trunks and a fallen log, as one mesh. `aTip` runs round each (0…1): the
 * bark's streaks run along it.
 *
 * @param size - The creature's size.
 * @param y - The floor's height.
 * @returns The bark.
 */
function barkGeometry(size: number, y: number): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  const round = (g: THREE.BufferGeometry): void => {
    const uv = g.getAttribute('uv') as THREE.BufferAttribute;
    const tip = new Float32Array(uv.count);
    for (let i = 0; i < uv.count; i++) tip[i] = uv.getX(i);
    g.setAttribute('aTip', new THREE.BufferAttribute(tip, 1));
  };
  const H = 16;
  for (const t of trunksOf(23, 2.4)) {
    const r = t.r * size;
    const g = new THREE.CylinderGeometry(r * 0.7, r, H * size, 12, 12, true);
    g.translate(0, (H * size) / 2, 0);
    // (the roots flare where the trunk meets the floor)
    const p = g.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) {
      const h = p.getY(i) / size;
      const flare = 1 + 0.9 * Math.pow(Math.max(0, 1 - h / 0.7), 2);
      p.setXYZ(i, p.getX(i) * flare, p.getY(i), p.getZ(i) * flare);
    }
    g.rotateX(t.lean * Math.cos(t.leanTo));
    g.rotateZ(t.lean * Math.sin(t.leanTo));
    g.translate(t.x * size, y - 0.15 * size, t.z * size);
    g.computeVertexNormals();
    round(g);
    parts.push(g);
  }
  // a fallen log behind and to the left, half sunk
  const log = new THREE.CylinderGeometry(0.17 * size, 0.21 * size, 2.8 * size, 12, 1);
  log.rotateZ(Math.PI / 2);
  log.rotateY(0.55);
  log.translate(-1.9 * size, y + 0.11 * size, -2.7 * size);
  round(log);
  parts.push(log);
  return merged(parts, ['position', 'normal', 'aTip']);
}

/**
 * The forest's ferns, as one mesh: each a ring of arching fronds, every frond its
 * leaflets in pairs down a curved stem. `aTip` is how far out along the frond (0…1).
 *
 * @param size - The creature's size.
 * @param y - The floor's height.
 * @returns The ferns.
 */
function fernGeometry(size: number, y: number): THREE.BufferGeometry {
  const pos: number[] = [];
  const nrm: number[] = [];
  const tip: number[] = [];
  const up = new THREE.Vector3(0, 1, 0);
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const c = new THREE.Vector3();
  const e1 = new THREE.Vector3();
  const e2 = new THREE.Vector3();
  const tri = (
    p: THREE.Vector3,
    q: THREE.Vector3,
    r: THREE.Vector3,
    tp: number[],
  ): void => {
    const n = e1.subVectors(q, p).cross(e2.subVectors(r, p)).normalize();
    if (n.y < 0) n.negate();
    for (const v of [p, q, r]) pos.push(v.x, v.y, v.z);
    for (let k = 0; k < 3; k++) nrm.push(n.x, n.y, n.z);
    tip.push(...tp);
  };
  for (const f of fernsOf(31, 1.1)) {
    const rnd = mulberry32(Math.floor(f.seed));
    const fronds = 9 + Math.floor(rnd() * 5);
    const base = new THREE.Vector3(f.x * size, y, f.z * size);
    for (let k = 0; k < fronds; k++) {
      const az = f.turn + (k / fronds) * Math.PI * 2 + (rnd() - 0.5) * 0.5;
      const dir = new THREE.Vector3(Math.sin(az), 0, Math.cos(az));
      const side = new THREE.Vector3().crossVectors(dir, up).normalize();
      const L = f.scale * size * (0.75 + rnd() * 0.35);
      const rise = 0.85 + rnd() * 0.3;
      const at = (t: number, out: THREE.Vector3): THREE.Vector3 =>
        out
          .copy(base)
          .addScaledVector(dir, L * 0.72 * t)
          .addScaledVector(up, L * rise * (0.9 * t - 0.82 * t * t));
      const S = 20;
      for (let i = 0; i < S; i++) {
        const t0 = i / S;
        const t1 = (i + 1) / S;
        at(t0, a);
        at(t1, b);
        const pl = L * (0.13 * Math.pow(1 - t0, 0.7) + 0.012);
        for (const s of [-1, 1]) {
          c.copy(a)
            .addScaledVector(side, s * pl)
            .addScaledVector(dir, pl * 0.35)
            .addScaledVector(up, -pl * 0.3);
          tri(a, c, b, [t0 * 0.6, Math.min(1, t0 * 0.6 + 0.45), t1 * 0.6]);
        }
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3));
  g.setAttribute('aTip', new THREE.Float32BufferAttribute(tip, 1));
  return g;
}

/**
 * Shafts of light through the canopy behind the creature, each a band slanting down from
 * the key light's side, wider at the top.
 *
 * @param size - The creature's size.
 * @param y - The floor's height.
 * @param key - Toward the key light, in the set's frame.
 * @returns The shafts.
 */
function shaftGeometry(
  size: number,
  y: number,
  key: THREE.Vector3,
): THREE.BufferGeometry {
  const rnd = mulberry32(0x5a4f7);
  const pos: number[] = [];
  const uv: number[] = [];
  const toward = new THREE.Vector3(0, 0, 1);
  const side = new THREE.Vector3().crossVectors(key, toward).normalize();
  for (let j = 0; j < 5; j++) {
    const foot = new THREE.Vector3(
      (rnd() * 2 - 1) * 4 * size,
      y + 0.1 * size,
      -(2.6 + rnd() * 5) * size,
    );
    const top = foot.clone().addScaledVector(key, 6 * size);
    const w = (0.35 + rnd() * 0.6) * size;
    const p = [
      foot.clone().addScaledVector(side, -w / 2),
      foot.clone().addScaledVector(side, w / 2),
      top.clone().addScaledVector(side, -w),
      top.clone().addScaledVector(side, w),
    ];
    for (const i of [0, 1, 2, 1, 3, 2]) {
      pos.push(p[i].x, p[i].y, p[i].z);
      uv.push(i % 2, i < 2 ? 0 : 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  return g;
}

/**
 * The meadow's grass about the creature, as one mesh of blades in tufts: short where it
 * stands and in front of the camera, longer beyond, none in the lake. Each blade's `aTip`
 * is 0 at its root and 1 at its tip; `aPhase` sets its sway, `aShade` its tone.
 *
 * @param size - The creature's size.
 * @param y - The floor's height.
 * @param shore - Where the near shore crosses the middle of the set (stageLook.ts).
 * @returns The grass.
 */
function grassGeometry(size: number, y: number, shore: number): THREE.BufferGeometry {
  const rnd = mulberry32(0x6a55);
  const pos: number[] = [];
  const tip: number[] = [];
  const phase: number[] = [];
  const shade: number[] = [];
  const camZ = 1.34;
  for (let n = 0; n < 7000; n++) {
    const r = 0.26 + 6.5 * Math.pow(rnd(), 1.6);
    const a = rnd() * Math.PI * 2;
    const x = Math.sin(a) * r;
    const z = Math.cos(a) * r;
    if (z < shoreZ(x, shore) + 0.15) continue;
    if (Math.hypot(x, z - camZ) < 0.7) continue;
    const grow = 1 + 1.6 * THREE.MathUtils.smoothstep(r, 0.6, 3);
    const h = (0.02 + 0.03 * rnd()) * grow * (z > 0.3 ? 0.45 : 1);
    const ph = x * 0.7 + z * 0.5 + rnd();
    const tone = 0.75 + 0.45 * rnd();
    for (let k = 0; k < 4; k++) {
      const ba = rnd() * Math.PI * 2;
      const bx = (x + Math.cos(ba) * 0.05 * rnd()) * size;
      const bz = (z + Math.sin(ba) * 0.05 * rnd()) * size;
      const hb = h * (0.7 + 0.5 * rnd()) * size;
      const lean = 0.45 * hb;
      const w = 0.0045 * size * (0.8 + 0.4 * rnd());
      const cx = -Math.sin(ba) * w;
      const cz = Math.cos(ba) * w;
      pos.push(bx - cx, y, bz - cz, bx + cx, y, bz + cz);
      pos.push(bx + Math.cos(ba) * lean, y + hb, bz + Math.sin(ba) * lean);
      tip.push(0, 0, 1);
      phase.push(ph, ph, ph);
      shade.push(tone, tone, tone);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('aTip', new THREE.Float32BufferAttribute(tip, 1));
  g.setAttribute('aPhase', new THREE.Float32BufferAttribute(phase, 1));
  g.setAttribute('aShade', new THREE.Float32BufferAttribute(shade, 1));
  return g;
}

/**
 * The far shore's trees: three rows of crowns along the shore, the furthest highest on
 * the hills, cut out against the sky, each crown its own shade of green (`aTone`). `aTop`
 * is 0 at a row's foot and 1 at the top of its
 * crowns.
 *
 * @param size - The creature's size.
 * @param y - The floor's height.
 * @returns The treeline.
 */
function treelineGeometry(size: number, y: number): THREE.BufferGeometry {
  const rnd = mulberry32(0x7ee5);
  const pos: number[] = [];
  const top: number[] = [];
  const tone: number[] = [];
  const idx: number[] = [];
  for (let row = 0; row < 3; row++) {
    const back = 0.7 + row * 1.5;
    const crowns: {
      x: number;
      rx: number;
      ry: number;
      cy: number;
      pine: boolean;
      tone: number;
    }[] = [];
    for (let x = -18; x < 18; x += 0.3 + rnd() * 0.45) {
      const rx = 0.25 + rnd() * 0.35;
      const pine = rnd() < 0.12;
      const ry = rx * (0.9 + rnd() * 0.3);
      const cy = 0.3 + rnd() * 0.3;
      crowns.push({ x, rx: pine ? rx * 0.6 : rx, ry, cy, pine, tone: 0.6 + rnd() * 0.8 });
    }
    const hillAt = (x: number): number =>
      Math.min(back * (0.12 + 0.05 * Math.sin(x * 0.37 + 1.1)), 1.3);
    const base = pos.length / 3;
    let cols = 0;
    for (let x = -18; x <= 18; x += 0.06) {
      let h = 0.2;
      let shade = 1;
      for (const c of crowns) {
        const u = (x - c.x) / c.rx;
        if (Math.abs(u) >= 1) continue;
        const reach = c.pine
          ? (1 - Math.abs(u)) * c.ry * 1.5
          : Math.sqrt(1 - u * u) * c.ry;
        const ch = c.cy + reach * (c.pine ? 1 : 0.85);
        if (ch > h) {
          h = ch;
          shade = c.tone;
        }
      }
      // (a crown's edge is leaves, not a line)
      if (h > 0.25) h += 0.02 * (Math.sin(x * 41.3 + row) + Math.sin(x * 67.1 + 1.3));
      const z = farShoreZ(x) - back;
      const foot = y + hillAt(x) * size;
      pos.push(x * size, foot - 0.4 * size, z * size);
      pos.push(x * size, foot + h * size, z * size);
      top.push(0, 1);
      tone.push(shade, shade);
      cols++;
    }
    for (let i = 0; i < cols - 1; i++) {
      const a = base + i * 2;
      idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('aTop', new THREE.Float32BufferAttribute(top, 1));
  g.setAttribute('aTone', new THREE.Float32BufferAttribute(tone, 1));
  g.setIndex(idx);
  return g;
}

/** The scenery's props: the set's look, the creature's size and where its feet are. */
export interface SceneryProps {
  look: SetLook;
  /** the creature's size (its largest extent) */
  size: number;
  /** the floor's height under the creature's middle */
  groundY: number;
}

/**
 * The forest's trunks, log, ferns and shafts of light. (Its floor and canopy are the
 * set's own floor and sky, with the forest's textures: StageSet.tsx.)
 *
 * @returns The forest's meshes.
 */
export function ForestScenery({ look, size, groundY }: SceneryProps): ReactElement {
  const leaves = floorTextures('forest').albedo;
  const mats = useMemo(() => {
    const dapple = { uLeaves: { value: leaves }, uDappleScale: { value: 3.1 * size } };
    return {
      bark: new THREE.ShaderMaterial({
        vertexShader: BARK_VERT,
        fragmentShader: BARK_FRAG,
        defines: { DAPPLE: '' },
        uniforms: {
          ...litUniforms(look, size),
          ...dapple,
          uBark: { value: lin('#5a4a3c') },
          uBarkDark: { value: lin('#2c241e') },
          uMoss: { value: lin('#5d7a2e') },
          uSize: { value: size },
          uGroundY: { value: groundY },
        },
      }),
      fern: new THREE.ShaderMaterial({
        vertexShader: FERN_VERT,
        fragmentShader: FERN_FRAG,
        side: THREE.DoubleSide,
        defines: { DAPPLE: '' },
        uniforms: {
          ...litUniforms(look, size, 0.8),
          ...dapple,
          uDark: { value: lin('#1d3311') },
          uLight: { value: lin('#5c8a2a') },
        },
      }),
      shaft: new THREE.ShaderMaterial({
        vertexShader: SHAFT_VERT,
        fragmentShader: SHAFT_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: { uColor: { value: lin('#fff3cf') }, uOpacity: { value: 0.11 } },
      }),
    };
  }, [look, size, groundY, leaves]);
  const geo = useMemo(
    () => ({
      bark: barkGeometry(size, groundY),
      fern: fernGeometry(size, groundY),
      shaft: shaftGeometry(size, groundY, unit(look.key.dir)),
    }),
    [size, groundY, look],
  );
  useEffect(
    () => () => {
      for (const m of Object.values(mats)) m.dispose();
    },
    [mats],
  );
  useEffect(
    () => () => {
      for (const g of Object.values(geo)) g.dispose();
    },
    [geo],
  );
  return (
    <>
      <mesh geometry={geo.bark} material={mats.bark} />
      <mesh geometry={geo.fern} material={mats.fern} />
      <mesh
        geometry={geo.shaft}
        material={mats.shaft}
        renderOrder={2}
        frustumCulled={false}
        userData={{ noAO: true }}
      />
    </>
  );
}

/**
 * The meadow's grass, lake and far shore. (Its floor, dipping under the lake, is the
 * set's own floor with the meadow's texture: StageSet.tsx.)
 *
 * @returns The meadow's meshes.
 */
export function MeadowScenery({
  look,
  size,
  groundY,
  shore,
}: SceneryProps & {
  /** where the near shore crosses the middle of the set (stageLook.ts `shoreZ`) */
  shore: number;
}): ReactElement {
  const mats = useMemo(
    () => ({
      grass: new THREE.ShaderMaterial({
        vertexShader: GRASS_VERT,
        fragmentShader: GRASS_FRAG,
        side: THREE.DoubleSide,
        uniforms: {
          ...litUniforms(look, size, 0.7),
          uTime: { value: 0 },
          uSize: { value: size },
          uRoot: { value: lin('#5e7f2e') },
          uTipCol: { value: lin('#a9c561') },
        },
      }),
      water: new THREE.ShaderMaterial({
        vertexShader: WATER_VERT,
        fragmentShader: WATER_FRAG,
        transparent: true,
        uniforms: {
          ...skyUniforms(look),
          uKeyDir: { value: unit(look.key.dir) },
          uKeyCol: { value: lin(look.key.color, look.key.intensity / Math.PI) },
          uHaze: { value: lin(look.sky.horizon) },
          uHazeNear: { value: look.haze.near * size },
          uHazeFar: { value: look.haze.far * size },
          uDeep: { value: lin('#27403f') },
          uTreeRefl: { value: lin('#56684f') },
          uTime: { value: 0 },
          uSize: { value: size },
          uLevel: { value: LAKE_LEVEL },
          uShore: { value: shore },
        },
      }),
      treeline: new THREE.ShaderMaterial({
        vertexShader: TREELINE_VERT,
        fragmentShader: TREELINE_FRAG,
        side: THREE.DoubleSide,
        uniforms: {
          ...litUniforms(look, size),
          uTree: { value: lin('#2d4529') },
          uTreeLit: { value: lin('#7e9a52') },
        },
      }),
    }),
    [look, size, shore],
  );
  const geo = useMemo(() => {
    // (from beyond the far shore to just past the near one's bends, and no nearer: where
    // the floor is above it the water is cut away, but its shader still runs there)
    const near = (shore + 0.6) * size;
    const far = -14.8 * size;
    const water = new THREE.PlaneGeometry(34 * size, near - far);
    water.rotateX(-Math.PI / 2);
    water.translate(0, groundY + LAKE_LEVEL * size, (near + far) / 2);
    return {
      grass: grassGeometry(size, groundY, shore),
      water,
      treeline: treelineGeometry(size, groundY),
    };
  }, [size, groundY, shore]);
  useEffect(
    () => () => {
      for (const m of Object.values(mats)) m.dispose();
    },
    [mats],
  );
  useEffect(
    () => () => {
      for (const g of Object.values(geo)) g.dispose();
    },
    [geo],
  );
  useFrame((state) => {
    mats.grass.uniforms.uTime.value = state.clock.elapsedTime;
    mats.water.uniforms.uTime.value = state.clock.elapsedTime;
  });
  return (
    <>
      {/* (the grass and the far trees go without the shade of nearby surfaces: the blades
          are too thin for it, and it darkened the trees' edges against the sky) */}
      <mesh
        geometry={geo.grass}
        material={mats.grass}
        frustumCulled={false}
        userData={{ noAO: true }}
      />
      <mesh
        geometry={geo.treeline}
        material={mats.treeline}
        frustumCulled={false}
        userData={{ noAO: true }}
      />
      <mesh geometry={geo.water} material={mats.water} userData={{ noAO: true }} />
    </>
  );
}
