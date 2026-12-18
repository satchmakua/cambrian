/**
 * The plant breeder's stage: one plant, grown from its genes (engine/growPlant.ts) and
 * meshed as a world's plants are (world/plantMesh.ts), standing on the scene its ground
 * calls for (stageLook.ts `plantScene`), among that ground's own plants and under its
 * lights, with an orbit camera turning slowly round it.
 *
 * It runs as the creature's stage does (CreatureViewer.tsx): nothing is drawn until its
 * shaders are built; then its frames are measured (FramePace), and where they are dear
 * it holds still and is redrawn only on a drag. The cards over it leave it a clearing to
 * stand in (`Lens`).
 */
import {
  type CSSProperties,
  type ReactElement,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { growPlant } from '../engine/growPlant';
import type { PlantGenome } from '../engine/plant';
import { plantMeshes } from '../world/plantMesh';
import { plantMaterial } from '../world/plantLook';
import { DrawnWhole, KeepPrograms, WarmShaders } from './programs';
import { FramePace, type PaceVerdict } from './FramePace';
import type { Pace, StageStatus } from './pace';
import type { StageRect } from './clearing';
import { StageSet } from './StageSet';
import { StagePost } from './StagePost';
import { FirstFrame, Lens, SCENE_OVERRIDE } from './CreatureViewer';
import { SCENE_LOOKS, plantScene, type StageScene } from './stageLook';
import { noGpu } from '../ui/gpu';
import { HARNESS, dprOf, useQuality, useSettings } from '../ui/settings';
import { useStore } from '../ui/store';

/**
 * the stage's size: a plant's largest extent stands this tall or wide (the set is built
 * round it)
 */
const SIZE = 1.6;
/**
 * the triangles the stage's one plant is drawn with: more than a world's, it is seen
 * up close
 */
const HERO_BUDGET = { near: 6000, far: 600 };
/** the camera's bearing at the start, from the plant's front (+Z) to its right (+X) */
const BEARING = Math.atan2(0.52, 0.78);
/** the plants' instance colour is (shade, turn, bare): its own shade, in leaf */
const IN_LEAF = new THREE.Color(1, 0, 0);

/**
 * Frames the camera on the plant: from the set's own height and distance, at the start's
 * bearing, the orbit's target at the plant's middle.
 *
 * @returns Nothing drawn.
 */
function Framer({ elevation, distance }: { elevation: number; distance: number }): null {
  const camera = useThree((s) => s.camera);
  const controls = useThree((s) => s.controls) as {
    target: THREE.Vector3;
    update: () => void;
  } | null;
  useEffect(() => {
    const d = SIZE * distance * 1.15;
    const level = Math.cos(elevation);
    camera.position.set(
      d * Math.sin(BEARING) * level,
      d * Math.sin(elevation),
      d * Math.cos(BEARING) * level,
    );
    (camera as THREE.PerspectiveCamera).near = SIZE * 0.01;
    (camera as THREE.PerspectiveCamera).far = SIZE * 30;
    (camera as THREE.PerspectiveCamera).updateProjectionMatrix();
    if (controls) {
      controls.target.set(0, 0, 0);
      controls.update();
    }
  }, [camera, controls, elevation, distance]);
  return null;
}

/** The plant breeder's stage: one plant on its ground, turning slowly. */
export function PlantViewer({
  genome,
  onShown,
  onStatus,
  covers,
}: {
  genome: PlantGenome;
  /** the stage has drawn its first frame */
  onShown?: () => void;
  /**
   * told each change in what the stage is doing (the loading screen waits for
   * 'ready')
   */
  onStatus?: (status: StageStatus) => void;
  /**
   * cards laid over the stage (null: not up): the plant stands in the part they leave
   * open
   */
  covers?: readonly (HTMLElement | null)[];
}): ReactElement {
  const quality = useQuality();
  const spin = useSettings((s) => s.gameplay.spin);
  const menuOpen = useStore((s) => s.menuOpen);
  const [warm, setWarm] = useState(false);
  const [shown, setShown] = useState(false);
  const [measured] = useState(() => !noGpu());
  const [pace, setPace] = useState<Pace>(measured ? 'probing' : 'still');
  const [whole, setWhole] = useState(false);
  const [verdictFor, setVerdictFor] = useState<string | null>(null);
  const [lowered, setLowered] = useState(false);
  const onPace = useCallback((p: Pace, verdict: PaceVerdict) => {
    setPace(p);
    let again = false;
    // (too slow on its first measurement: start lower, if the game may, and measure
    // again)
    if (p === 'still' && verdict.first) {
      again = useSettings.getState().autoLower('slow');
      if (again) setLowered(true);
    }
    if (!again) setVerdictFor(JSON.stringify(useSettings.getState().quality));
  }, []);

  const scene: StageScene = SCENE_OVERRIDE ?? plantScene(genome);
  const look = SCENE_LOOKS[scene];
  const post = quality.stagePost;
  const [postReady, setPostReady] = useState(false);
  const ready = warm && (post === 'off' || postReady);

  // the plant: grown, meshed once, stood with its foot on the floor and its middle at
  // the origin
  const plant = useMemo(() => {
    const form = growPlant(genome);
    const meshes = plantMeshes(form, { fruit: true, budget: HERO_BUDGET });
    const k = SIZE / Math.max(1, 2 * meshes.aspect);
    return { form, meshes, k };
  }, [genome]);
  const mat = useMemo(
    () => plantMaterial({ sway: 0.5, lite: quality.plantLite }),
    [quality.plantLite],
  );
  const mesh = useMemo(() => {
    const im = new THREE.InstancedMesh(plant.meshes.near, mat, 1);
    im.setMatrixAt(0, new THREE.Matrix4().makeScale(plant.k, plant.k, plant.k));
    im.setColorAt(0, IN_LEAF);
    im.castShadow = quality.shadows;
    im.receiveShadow = quality.shadows;
    im.computeBoundingSphere();
    return im;
  }, [plant, mat, quality.shadows]);
  useEffect(
    () => () => {
      plant.meshes.near.dispose();
      plant.meshes.far.dispose();
    },
    [plant],
  );
  useEffect(() => () => mat.dispose(), [mat]);
  useEffect(
    () => () => {
      mesh.dispose();
    },
    [mesh],
  );
  const height = plant.k;
  const groundY = -height / 2;
  const footprint = [
    plant.k * plant.meshes.aspect * 2,
    plant.k * plant.meshes.aspect * 2,
  ] as const;

  // the vignette centred on the part of the stage the plant stands in
  const vignette = useRef<HTMLDivElement>(null);
  const onClearing = useCallback((c: StageRect) => {
    const el = vignette.current;
    if (!el) return;
    el.style.setProperty('--vx', `${c.x + c.w / 2}px`);
    el.style.setProperty('--vy', `${c.y + c.h / 2}px`);
    el.style.setProperty('--vw', `${c.w * 0.72}px`);
    el.style.setProperty('--vh', `${c.h * 0.8}px`);
  }, []);

  const stageKey = JSON.stringify(quality);
  const step: StageStatus['step'] =
    !ready || !shown || !whole
      ? 'shaders'
      : measured && (pace === 'probing' || verdictFor !== stageKey)
        ? 'measuring'
        : 'ready';
  const status = useMemo<StageStatus>(
    () => ({ step, still: pace === 'still', lowered }),
    [step, pace, lowered],
  );
  const told = useRef(onStatus);
  told.current = onStatus;
  useEffect(() => {
    told.current?.(status);
  }, [status]);
  const idle = menuOpen;
  const hold = idle || pace !== 'live';
  const says = HARNESS ? null : !shown ? 'wait' : pace === 'still' ? 'still' : null;

  // (dev: what the stage shows, for headless checks)
  useEffect(() => {
    if (!import.meta.env.DEV) return;
    (window as unknown as { __plantStage?: unknown }).__plantStage = {
      plan: genome.plan,
      seed: genome.seed,
      scene,
      height: +plant.form.height.toFixed(2),
      tris: plant.meshes.tris,
      pace,
      step,
    };
  }, [genome, scene, plant, pace, step]);

  return (
    <>
      <Canvas
        key="plant-canvas"
        frameloop={!ready ? 'never' : hold ? 'demand' : 'always'}
        gl={{ preserveDrawingBuffer: import.meta.env.DEV }}
        shadows={quality.shadows}
        dpr={dprOf(quality, 2)}
        camera={{ position: [SIZE * 1.2, SIZE * 0.6, SIZE * 1.6], fov: 42 }}
      >
        <KeepPrograms />
        <DrawnWhole onChange={setWhole} />
        {!warm && <WarmShaders onReady={() => setWarm(true)} timeoutMs={20000} patient />}
        {measured && (
          <FramePace pace={pace} idle={idle || !ready} stage={stageKey} onPace={onPace} />
        )}
        {!shown && (
          <FirstFrame
            onDrawn={() => {
              setShown(true);
              onShown?.();
            }}
          />
        )}
        <StageSet
          scene={scene}
          look={look}
          wades={false}
          size={SIZE}
          groundY={groundY}
          height={height}
          footprint={footprint}
          shadows={quality.shadows}
          blob={quality.contactShadow === 0}
          lite={quality.plantLite}
        />
        {post !== 'off' && (
          <StagePost
            key={post}
            level={post}
            look={look}
            size={SIZE}
            onReady={setPostReady}
          />
        )}
        {/* (its foot on the floor: a grown plant's mesh stands from 0 to 1, its roots a
            little under) */}
        <group position={[0, groundY, 0]}>
          <primitive object={mesh} />
        </group>
        {quality.contactShadow > 0 && (
          <ContactShadows
            key={quality.contactShadow}
            position={[0, groundY + SIZE * 0.002, 0]}
            scale={SIZE * 2.4}
            blur={2.2}
            opacity={0.55}
            far={SIZE}
            resolution={quality.contactShadow}
          />
        )}
        <OrbitControls
          makeDefault
          target={[0, 0, 0]}
          autoRotate={!hold && spin}
          autoRotateSpeed={0.6}
          enableDamping={!hold}
          enablePan={false}
          minDistance={SIZE * 0.6}
          maxDistance={SIZE * 6}
          maxPolarAngle={Math.PI / 2 - 0.04}
        />
        <Framer elevation={look.camera.elevation} distance={look.camera.distance} />
        {covers && covers.length > 0 && <Lens covers={covers} onClearing={onClearing} />}
      </Canvas>
      <div
        ref={vignette}
        className="stage-vignette"
        style={{ '--edge': look.vignette } as CSSProperties}
      />
      {says === 'wait' && <p className="stage-says">Preparing…</p>}
      {says === 'still' && (
        <p className="stage-says">
          Drawing is slow on this machine, so the plant holds still. Drag to turn it.
        </p>
      )}
    </>
  );
}
