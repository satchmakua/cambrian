/**
 * The breeder's set, drawn (stageLook.ts has its looks): a sky, a floor lit where the
 * creature stands and lost in haze beyond, the scene's own things about it (a canopy's
 * trunks and ferns, a lake's grass and water: StageScenery.tsx; each ground's own plants
 * and stones: StageProps.tsx), specks drifting in
 * the light, and the set's lights: a key in front, a cool rim behind, the sky's and the
 * floor's light, and a little ambient.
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
 * a blob of shade under its footprint stands in for both. A swimmer in the shallows has
 * neither: its shadow would lie on the water.
 */
import { type ReactElement, useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import {
  SCENE_FRAME,
  SHORE,
  STAGE_GLOW,
  WADING_SHORE,
  wadingFloor,
  type SetLook,
  type StageScene,
} from './stageLook';
import { StageProps } from './StageProps';
import { setEnvTexture } from './StudioEnvironment';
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
} from './stageShaders';

/**
 * the sky's radius and the floor's, × the creature's size (inside the camera's far plane:
 * Framer sets it at 30)
 */
const SKY_R = 18;
const GROUND_R = 16;

/**
 * The set's props: the scene and its look, the creature's size and footing, what is
 * drawn.
 */
export interface StageSetProps {
  scene: StageScene;
  look: SetLook;
  /** the creature rests in the meadow's shallows (a swimmer) */
  wades: boolean;
  /** the creature's size (its largest extent) */
  size: number;
  /** the height of the creature's underside, where its feet meet the floor */
  groundY: number;
  /** the creature's height, underside to top */
  height: number;
  /**
   * the creature's footprint, across (x) and along (z), for its shade where there is none
   */
  footprint: readonly [number, number];
  /** the key light casts the creature's shadows on itself */
  shadows: boolean;
  /** no soft contact shadow is drawn (Low): a blob of shade stands in */
  blob: boolean;
  /** the plants' light form, for a weak graphics chip */
  lite?: boolean;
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
 * The breeder's set: its sky, floor, the scene's things and its lights, turned with the
 * camera's bearing.
 *
 * @param props - The scene, its look, and the creature's size and footing.
 * @returns The set.
 */
export function StageSet({
  scene: where,
  look,
  wades,
  size,
  groundY,
  height,
  footprint,
  shadows,
  blob,
  lite = false,
}: StageSetProps): ReactElement {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  const turn = useRef<THREE.Group>(null);
  const tex = floorTextures(where);
  const frame = SCENE_FRAME[where];
  const leaves = frame === 'canopy' ? floorTextures('forest').albedo : null;
  const glow = where === 'volcanic' || where === 'alien' ? STAGE_GLOW[where] : null;
  // (about a swimmer the meadow is raised, its lake's surface over the creature's
  // underside, and its near shore runs in front of it)
  const floorY = wades ? wadingFloor(groundY, height, size) : groundY;
  const shore = wades ? WADING_SHORE : SHORE;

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
      ground: new THREE.ShaderMaterial({
        vertexShader: GROUND_VERT,
        fragmentShader: GROUND_FRAG,
        defines: {
          ...(frame === 'canopy' ? { DAPPLE: '' } : {}),
          ...(frame === 'lake' ? { LAKE: '' } : {}),
          ...(glow ? { GLOW: '' } : {}),
        },
        uniforms: {
          ...litUniforms(look, size, 0.6),
          ...dapple,
          uGlowCol: { value: new THREE.Color(...(glow ?? [0, 0, 0])) },
          uTime: { value: 0 },
          uAlbedo: { value: tex.albedo },
          uNormal: { value: tex.normal },
          uMean: { value: tex.mean },
          uTint: { value: lin(look.ground.tint) },
          uTile: { value: look.ground.tile * size },
          uSize: { value: size },
          uShore: { value: shore },
          uMud: { value: lin('#4a3c2a') },
        },
      }),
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
  }, [look, size, tex, leaves, frame, glow, shore]);
  const geo = useMemo(
    () => ({
      sky: new THREE.SphereGeometry(SKY_R * size, 48, 24),
      // (finer where the meadow's floor bends down under its lake)
      ground:
        frame === 'lake'
          ? floorGeometry(GROUND_R * size, floorY, 60, 160)
          : floorGeometry(GROUND_R * size, floorY),
      motes: look.motes.count > 0 ? moteGeometry(size, floorY, look.motes.count) : null,
    }),
    [size, floorY, look, frame],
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
      geo.motes?.dispose();
    },
    [geo],
  );

  // The set turns with the camera's bearing about the creature (the orbit's target is its
  // middle, the origin), and the environment with it.
  const px = useMemo(() => new THREE.Vector2(), []);
  useFrame((state) => {
    const g = turn.current;
    if (!g) return;
    const c = state.camera.position;
    const bearing = Math.atan2(c.x, c.z);
    g.rotation.y = bearing;
    scene.environmentRotation.set(0, bearing, 0);
    mats.motes.uniforms.uTime.value = state.clock.elapsedTime;
    mats.ground.uniforms.uTime.value = state.clock.elapsedTime;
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
        {frame === 'canopy' && <ForestScenery look={look} size={size} groundY={floorY} />}
        {frame === 'lake' && (
          <MeadowScenery look={look} size={size} groundY={floorY} shore={shore} />
        )}
        <StageProps
          scene={where}
          look={look}
          size={size}
          groundY={floorY}
          shore={shore}
          lite={lite}
        />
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
      {shadows && !wades && (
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
      {blob && !wades && (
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
