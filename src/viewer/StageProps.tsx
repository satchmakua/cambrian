/**
 * The plants and stones of the breeder's set (stageLook.ts `propsOf` places them): each
 * scene's own, grown from the same genes as a planet's (engine/flora.ts
 * `groundFloraOf`), so the jungle's trees, the boreal forest's conifers, the savanna's
 * tall grass, a desert's cacti, a volcanic field's charred trunks and an alien grove's
 * spires stand on the stage as they stand on a planet.
 *
 * Drawn in the set's turning frame, one instanced mesh to a species and to a stone's
 * shape, lit by the set's own lights, and faded into the set's haze as its floor is.
 */
import { type ReactElement, useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { groundFloraOf, type GroundFlora, type PlantRole } from '../engine/flora';
import { disposeLooks, plantLooks } from '../world/plantField';
import { plantMaterial } from '../world/plantLook';
import { rockGeometry } from '../world/rockShape';
import {
  SCENE_GROUND,
  propsOf,
  stageSpecies,
  type SetLook,
  type StageProp,
  type StageScene,
} from './stageLook';
import { lin } from './stageShaders';

/** the flora the stage's plants are grown from (any world's would do: one is enough) */
const STAGE_FLORA_SEED = 7;
let FLORA: GroundFlora | null = null;

/** each scene's stones, sRGB */
const ROCK_COLOUR: Partial<Record<StageScene, string>> = {
  taiga: '#5a5a54',
  savanna: '#7a5a40',
  tundra: '#6e6c66',
  ice: '#b8cce0',
  desert: '#8a6448',
  volcanic: '#1c1a18',
};

const ROCK_SHAPES = 3;

/**
 * A material faded into the set's haze by its distance from the creature, as the set's
 * floor is: before its tone mapping, so the haze is the floor's own colour.
 *
 * @param m - The material.
 * @param look - The set's look.
 * @param size - The creature's size.
 * @returns The same material.
 */
function hazed<M extends THREE.Material>(m: M, look: SetLook, size: number): M {
  const before = m.onBeforeCompile.bind(m);
  const key = m.customProgramCacheKey.bind(m);
  const haze = {
    uHazeCol: { value: lin(look.sky.horizon) },
    uHazeNear: { value: look.haze.near * size },
    uHazeFar: { value: look.haze.far * size },
  };
  m.onBeforeCompile = (shader, renderer) => {
    before(shader, renderer);
    Object.assign(shader.uniforms, haze);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vHzW;')
      .replace(
        '#include <project_vertex>',
        `#include <project_vertex>
        {
          vec4 hz = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            hz = instanceMatrix * hz;
          #endif
          vHzW = (modelMatrix * hz).xyz;
        }`,
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vHzW;
        uniform vec3 uHazeCol;
        uniform float uHazeNear;
        uniform float uHazeFar;`,
      )
      .replace(
        '#include <tonemapping_fragment>',
        `gl_FragColor.rgb = mix(gl_FragColor.rgb, uHazeCol,
          smoothstep(uHazeNear, uHazeFar, length(vHzW.xz)));
        #include <tonemapping_fragment>`,
      );
  };
  m.customProgramCacheKey = () => `${key()}|stage-haze`;
  return m;
}

/** One instanced mesh of the set: its geometry, material and where each stands. */
interface PropMesh {
  key: string;
  geometry: THREE.BufferGeometry;
  material: THREE.Material;
  /** the geometry's own height, which a prop's height is measured against */
  height: number;
  props: StageProp[];
}

/** The props of the set's plants and stones. */
export interface StagePropsProps {
  scene: StageScene;
  look: SetLook;
  /** the creature's size (its largest extent) */
  size: number;
  /** the floor's height */
  groundY: number;
  /** where a lake's near shore crosses the middle of the set */
  shore: number;
  /** the light form, for a weak graphics chip */
  lite: boolean;
}

/**
 * A scene's plants and stones.
 *
 * @param props - The scene, its look, the creature's size and the floor's height.
 * @returns The meshes.
 */
export function StageProps({
  scene,
  look,
  size,
  groundY,
  shore,
  lite,
}: StagePropsProps): ReactElement {
  const ground = SCENE_GROUND[scene];
  const placed = useMemo(() => propsOf(scene, shore), [scene, shore]);
  const built = useMemo(() => {
    FLORA ??= groundFloraOf(STAGE_FLORA_SEED);
    const flora = FLORA;
    const roles: PlantRole[] = ['tree', 'pine', 'bush', 'under'];
    const used = roles.filter((r) => placed.some((p) => p.kind === r));
    const chosen = {
      tree: used.includes('tree') ? stageSpecies(flora, 'tree', ground) : [],
      pine: used.includes('pine') ? stageSpecies(flora, 'pine', ground) : [],
      bush: used.includes('bush') ? stageSpecies(flora, 'bush', ground) : [],
      under: used.includes('under') ? stageSpecies(flora, 'under', ground) : [],
    };
    const looks = plantLooks(chosen, used);
    const plantMat = hazed(plantMaterial({ lite, sway: 0.6 }), look, size);
    const meshes: PropMesh[] = [];
    for (const role of used) {
      const list = looks[role];
      list.forEach((l, i) => {
        const g = l.meshes.near;
        g.computeBoundingBox();
        const box = g.boundingBox as THREE.Box3;
        meshes.push({
          key: `${role}-${i}`,
          geometry: g,
          material: plantMat,
          height: Math.max(1e-3, box.max.y - box.min.y),
          props: placed.filter(
            (p) =>
              p.kind === role &&
              Math.min(list.length - 1, Math.floor(p.pick * list.length)) === i,
          ),
        });
      });
    }
    const rocks = placed.filter((p) => p.kind === 'rock');
    let rockMat: THREE.Material | null = null;
    const rockGeos: THREE.BufferGeometry[] = [];
    if (rocks.length > 0) {
      rockMat = hazed(
        new THREE.MeshStandardMaterial({
          color: ROCK_COLOUR[scene] ?? '#6a6660',
          roughness: scene === 'ice' ? 0.35 : 0.9,
          flatShading: true,
        }),
        look,
        size,
      );
      for (let k = 0; k < ROCK_SHAPES; k++) {
        const g = rockGeometry(31 + k);
        rockGeos.push(g);
        meshes.push({
          key: `rock-${k}`,
          geometry: g,
          material: rockMat,
          height: 0.6,
          props: rocks.filter((p) => Math.floor(p.pick * ROCK_SHAPES) === k),
        });
      }
    }
    return { looks, plantMat, rockMat, rockGeos, meshes };
  }, [placed, ground, scene, look, size, lite]);
  useEffect(
    () => () => {
      disposeLooks(built.looks);
      built.plantMat.dispose();
      built.rockMat?.dispose();
      for (const g of built.rockGeos) g.dispose();
    },
    [built],
  );

  return (
    <>
      {built.meshes
        .filter((m) => m.props.length > 0)
        .map((m) => (
          <PropInstances key={m.key} mesh={m} size={size} groundY={groundY} />
        ))}
    </>
  );
}

const M = new THREE.Matrix4();
const Q = new THREE.Quaternion();
const P = new THREE.Vector3();
const S = new THREE.Vector3();
const UP = new THREE.Vector3(0, 1, 0);
/** (the plants' instance colour is (shade, turn, bare): their own shade, in leaf) */
const IN_LEAF = new THREE.Color(1, 0, 0);

/**
 * One species' or stone's instances on the set.
 *
 * @returns The instanced mesh.
 */
function PropInstances({
  mesh,
  size,
  groundY,
}: {
  mesh: PropMesh;
  size: number;
  groundY: number;
}): ReactElement {
  const inst = useMemo(() => {
    const im = new THREE.InstancedMesh(mesh.geometry, mesh.material, mesh.props.length);
    mesh.props.forEach((p, i) => {
      const k = (p.scale * size) / mesh.height;
      // (a stone sinks a little into the floor)
      const sink = mesh.key.startsWith('rock') ? 0.12 * k : 0;
      P.set(p.x * size, groundY - sink, p.z * size);
      Q.setFromAxisAngle(UP, p.turn);
      S.set(k, k, k);
      im.setMatrixAt(i, M.compose(P, Q, S));
      if (!sink) im.setColorAt(i, IN_LEAF);
    });
    im.instanceMatrix.needsUpdate = true;
    if (im.instanceColor) im.instanceColor.needsUpdate = true;
    im.computeBoundingSphere();
    return im;
  }, [mesh, size, groundY]);
  useEffect(
    () => () => {
      inst.dispose();
    },
    [inst],
  );
  return <primitive object={inst} />;
}
