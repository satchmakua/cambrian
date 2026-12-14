/**
 * The breeder's set, drawn (stageLook.ts has its looks). In every scene but the plain
 * one: a sky, a floor lit where the creature stands and lost in haze beyond, the scene's
 * own things about it (the desert's stones; the forest's trunks and ferns; the meadow's
 * grass and lake: StageScenery.tsx), specks drifting in the light. In every scene, the
 * set's lights: a key in front, a cool rim behind, the sky's and the floor's light, and a
 * little ambient.
 *
 * Everything here but the creature's shadow is built in the set's frame and turned with
 * the camera's bearing each frame, with the environment the creature reflects: as the
 * camera goes round, the creature seems to turn on the spot under lights that keep their
 * places, its rim light always behind.
 *
 * Cheap by design, since a laptop's built-in graphics draw it at Low: every surface is a
 * small shader of its own (stageShaders.ts), lit by the set's lights in the set's frame,
 * so none of the creature's programs changes for them (the same lights, no fog), and
 * nothing here waits on a long shader build. The creature's shadow from the key light is
 * laid on the floor where shadows are drawn; where there is no soft contact shadow (Low),
 * a blob of shade under its footprint stands in for both.
 */
import { type ReactElement, type RefObject, useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { stonesOf, type SetLook, type StageScene } from './stageLook';
import { setEnvTexture, StudioEnvironment } from './StudioEnvironment';
import { ForestScenery, MeadowScenery } from './StageScenery';
import {
  GROUND_FRAG,
  GROUND_VERT,
  MOTE_FRAG,
  MOTE_VERT,
  SKY_FRAG,
  SKY_VERT,
  blobTexture,
  floorGeometry,
  floorTextures,
  lin,
  litUniforms,
  moteGeometry,
  skyUniforms,
  type FloorKind,
} from './stageShaders';

/**
 * the sky's radius and the floor's, × the creature's size (inside the camera's far plane:
 * Framer sets it at 30)
 */
const SKY_R = 18;
const GROUND_R = 16;

/** the menus' blue, behind the plain scene */
const PLAIN_BLUE = '#0d2338';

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
    // a lump: each corner pushed in or out by a hash of where it is (the same corner on
    // every face alike)
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i);
      const yy = p.getY(i);
      const z = p.getZ(i);
      const h =
        Math.sin(x * 12.9898 + yy * 78.233 + z * 37.719 + s.seed * 0.001) * 43758.5453;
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
    const a = g.getAttribute('position') as THREE.BufferAttribute;
    pos.set(a.array as Float32Array, at);
    at += g.getAttribute('position').count * 3;
    g.dispose();
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  // (not indexed: each face keeps its own normal, as cut faces)
  out.computeVertexNormals();
  return out;
}

/**
 * The set's props: the scene and its look, the creature's size and footing, what is
 * drawn.
 */
export interface StageSetProps {
  scene: StageScene;
  look: SetLook;
  /** the creature's size (its largest extent) */
  size: number;
  /** the floor's height under the creature's middle */
  groundY: number;
  /**
   * the creature's footprint, across (x) and along (z), for its shade where there is none
   */
  footprint: readonly [number, number];
  /** the key light casts the creature's shadows on itself */
  shadows: boolean;
  /** no soft contact shadow is drawn (Low): a blob of shade stands in */
  blob: boolean;
}

/**
 * The set's lights, inside its turning frame. (The key's shadow camera is drawn tight
 * round the creature, so its depth is fine: its bias is set to throw a limb's shadow and
 * the creature's on the floor, but not to shade a body by its own curve. There the light
 * already falls off, and a hard edge left the fur's tips lit as grains across a dark
 * flank.)
 *
 * @returns The lights.
 */
function SetLights({
  look,
  size,
  shadows,
}: {
  look: SetLook;
  size: number;
  shadows: boolean;
}): ReactElement {
  const key = look.key.dir;
  const rim = look.rim.dir;
  const kd = (2.4 * size) / Math.hypot(key[0], key[1], key[2]);
  const rd = (2.4 * size) / Math.hypot(rim[0], rim[1], rim[2]);
  const reach = size * 1.4;
  return (
    <>
      <hemisphereLight args={[look.hemi.sky, look.hemi.ground, look.hemi.intensity]} />
      <ambientLight intensity={look.ambient} />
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
      <directionalLight
        position={[rim[0] * rd, rim[1] * rd, rim[2] * rd]}
        color={look.rim.color}
        intensity={look.rim.intensity}
      />
    </>
  );
}

/**
 * Turns the set's frame with the camera's bearing about the creature (the orbit's target
 * is its middle, the origin), and the environment the creature reflects with it.
 *
 * @param turn - The set's frame.
 * @param env - The environment turns too (not where it is the studio's).
 * @param each - Anything else to do each frame.
 */
function useTurn(
  turn: RefObject<THREE.Group>,
  env: boolean,
  each?: (state: {
    camera: THREE.Camera;
    clock: THREE.Clock;
    gl: THREE.WebGLRenderer;
  }) => void,
): void {
  const scene = useThree((s) => s.scene);
  useFrame((state) => {
    const g = turn.current;
    if (!g) return;
    const c = state.camera.position;
    const bearing = Math.atan2(c.x, c.z);
    g.rotation.y = bearing;
    if (env) scene.environmentRotation.set(0, bearing, 0);
    each?.(state);
  });
}

/**
 * The plain scene: the menus' blue behind the creature, the studio's reflections in it,
 * and the set's lights on it, nothing else.
 *
 * @returns The plain set.
 */
function PlainSet({ look, size, shadows }: StageSetProps): ReactElement {
  const turn = useRef<THREE.Group>(null);
  useTurn(turn, false);
  return (
    <>
      <color attach="background" args={[PLAIN_BLUE]} />
      <StudioEnvironment />
      <group ref={turn}>
        <SetLights look={look} size={size} shadows={shadows} />
      </group>
    </>
  );
}

/**
 * A scene with a floor and a sky: the desert, the forest or the meadow.
 *
 * @returns The set.
 */
function FloorSet({
  scene: where,
  look,
  size,
  groundY,
  footprint,
  shadows,
  blob,
}: StageSetProps): ReactElement {
  const floor: FloorKind =
    where === 'desert' ? 'barren' : where === 'forest' ? 'forest' : 'meadow';
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  const turn = useRef<THREE.Group>(null);
  const tex = floorTextures(floor);
  const leaves = where === 'forest' ? tex.albedo : null;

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

  const mats = useMemo(() => {
    const dapple: Record<string, THREE.IUniform> = leaves
      ? { uLeaves: { value: leaves }, uDappleScale: { value: 3.1 * size } }
      : {};
    const surface = (stone: boolean): THREE.ShaderMaterial =>
      new THREE.ShaderMaterial({
        vertexShader: GROUND_VERT,
        fragmentShader: GROUND_FRAG,
        defines: stone
          ? { STONE: '' }
          : where === 'forest'
            ? { DAPPLE: '' }
            : where === 'meadow'
              ? { LAKE: '' }
              : {},
        uniforms: {
          ...litUniforms(look, size, stone ? 1 : 0.6),
          ...dapple,
          uAlbedo: { value: tex.albedo },
          uNormal: { value: tex.normal },
          uMean: { value: tex.mean },
          uTint: { value: lin(look.ground.tint) },
          uTile: { value: look.ground.tile * size * (stone ? 0.6 : 1) },
          uSize: { value: size },
          uMud: { value: lin('#4a3c2a') },
        },
      });
    return {
      sky: new THREE.ShaderMaterial({
        vertexShader: SKY_VERT,
        fragmentShader: SKY_FRAG,
        side: THREE.BackSide,
        depthWrite: false,
        defines: leaves ? { CANOPY: '' } : {},
        uniforms: {
          ...skyUniforms(look),
          uLeaves: { value: leaves },
          uGap: { value: lin('#eef4d2', 1.3) },
        },
      }),
      ground: surface(false),
      stone: surface(true),
      motes: new THREE.ShaderMaterial({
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
    };
  }, [look, size, tex, leaves, where]);
  const geo = useMemo(
    () => ({
      sky: new THREE.SphereGeometry(SKY_R * size, 48, 24),
      // (finer where the meadow's floor bends down under its lake)
      ground:
        where === 'meadow'
          ? floorGeometry(GROUND_R * size, groundY, 60, 160)
          : floorGeometry(GROUND_R * size, groundY),
      stones: where === 'desert' ? stoneGeometry(size, groundY) : null,
      motes: look.motes.count > 0 ? moteGeometry(size, groundY, look.motes.count) : null,
    }),
    [size, groundY, look, where],
  );
  useEffect(
    () => () => {
      for (const m of Object.values(mats)) m.dispose();
    },
    [mats],
  );
  useEffect(
    () => () => {
      geo.sky.dispose();
      geo.ground.dispose();
      geo.stones?.dispose();
      geo.motes?.dispose();
    },
    [geo],
  );

  const px = useMemo(() => new THREE.Vector2(), []);
  useTurn(turn, true, (state) => {
    mats.motes.uniforms.uTime.value = state.clock.elapsedTime;
    const cam = state.camera as THREE.PerspectiveCamera;
    state.gl.getDrawingBufferSize(px);
    const half = Math.tan(THREE.MathUtils.degToRad(cam.fov) / 2);
    mats.motes.uniforms.uPx.value = px.y / (2 * half);
  });

  return (
    <>
      <color attach="background" args={[look.sky.horizon]} />
      <group ref={turn}>
        <SetLights look={look} size={size} shadows={shadows} />
        {/* (the sky is drawn after the solid things, so that only the pixels left
            uncovered pay for it: drawn first, it was shaded under the whole floor, on a
            built-in GPU a millisecond a frame) */}
        <mesh
          geometry={geo.sky}
          material={mats.sky}
          renderOrder={1}
          frustumCulled={false}
          userData={{ noAO: true }}
        />
        <mesh geometry={geo.ground} material={mats.ground} />
        {geo.stones && <mesh geometry={geo.stones} material={mats.stone} />}
        {where === 'forest' && (
          <ForestScenery look={look} size={size} groundY={groundY} />
        )}
        {where === 'meadow' && (
          <MeadowScenery look={look} size={size} groundY={groundY} />
        )}
        {geo.motes && (
          <points
            geometry={geo.motes}
            material={mats.motes}
            frustumCulled={false}
            userData={{ noAO: true }}
          />
        )}
      </group>
      {/* (the key light's shadow of the creature, laid on the floor where shadows are
          drawn) */}
      {shadows && (
        <mesh
          position={[0, groundY + size * 0.0015, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          receiveShadow
          renderOrder={1}
          userData={{ noAO: true }}
        >
          <planeGeometry args={[size * 3.2, size * 3.2]} />
          <shadowMaterial transparent opacity={0.5} depthWrite={false} />
        </mesh>
      )}
      {blob && (
        <mesh
          position={[0, groundY + size * 0.003, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[footprint[0] * 1.3, footprint[1] * 1.3, 1]}
          renderOrder={1}
          userData={{ noAO: true }}
        >
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial
            color={0x000000}
            alphaMap={blobTexture()}
            transparent
            opacity={0.62}
            depthWrite={false}
          />
        </mesh>
      )}
    </>
  );
}

/**
 * The breeder's set: its sky, floor, the scene's things and its lights, turned with the
 * camera's bearing. (The plain scene is the lights alone, on the menus' blue.)
 *
 * @param props - The scene, its look, and the creature's size and footing.
 * @returns The set.
 */
export function StageSet(props: StageSetProps): ReactElement {
  return props.scene === 'plain' ? <PlainSet {...props} /> : <FloorSet {...props} />;
}
