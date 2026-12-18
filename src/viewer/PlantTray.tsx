/**
 * The plant breeder's tray: nine seedlings of the plant on the stage, each a click to
 * take as the next plant. Drawn as the creature litter is (OffspringGallery.tsx): one
 * canvas laid over the nine buttons, each seedling drawn in its own scene into its
 * button's rectangle (scissor.ts), and only again when it changes or moves.
 */
import {
  type MutableRefObject,
  type ReactElement,
  type RefObject,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Canvas, createPortal, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { growPlant } from '../engine/growPlant';
import type { PlantGenome } from '../engine/plant';
import { plantChange } from '../engine/plantBreed';
import { plantMeshes } from '../world/plantMesh';
import { plantMaterial } from '../world/plantLook';
import { KeepPrograms } from './programs';
import { scissorRect } from './scissor';
import { StudioEnvironment } from './StudioEnvironment';
import { dprOf, useQuality } from '../ui/settings';
import { Icon } from '../ui/menu/icons';

/** a seedling in its slot is drawn with no more than this (it is small) */
const THUMB_BUDGET = { near: 1400, far: 200 };
const IN_LEAF = new THREE.Color(1, 0, 0);

/** The tray's props. */
interface Props {
  tray: PlantGenome[];
  /** the plant they are seedlings of: each one's change is told against it */
  parent: PlantGenome;
  generation: number;
  onPick: (child: PlantGenome) => void;
  onRetray: () => void;
}

/** The plant breeder's tray of nine seedlings. */
export function PlantTray({
  tray,
  parent,
  generation,
  onPick,
  onRetray,
}: Props): ReactElement {
  const body = useRef<HTMLDivElement>(null);
  const quality = useQuality();
  const slots = useRef<(HTMLElement | null)[]>([]);
  const changes = useMemo(() => tray.map((g) => plantChange(parent, g)), [tray, parent]);
  const mat = useMemo(() => plantMaterial({ sway: 0 }), []);
  useEffect(() => () => mat.dispose(), [mat]);
  return (
    <div className="gallery-body plant-tray" ref={body} data-guide="tray">
      <div className="gallery-head">
        <span>
          Generation {generation} → {generation + 1}
        </span>
        <button
          className="reroll"
          onClick={onRetray}
          title="a new tray from the same plant"
        >
          <Icon name="again" /> new tray
        </button>
      </div>
      <p className="gallery-hint">
        Pick the seedling you would grow on: it takes the stage, and its own seedlings
        fill the tray. Under each, what it changed.
      </p>
      <div className="grid">
        {tray.map((g, i) => (
          <button
            key={i}
            className="young"
            onClick={() => onPick(g)}
            title="grow this one on"
          >
            <span
              ref={(el) => {
                slots.current[i] = el;
              }}
              className="thumb"
              data-seed={g.seed}
            />
            <span className="tells" title={changes[i]}>
              <span>{changes[i]}</span>
            </span>
          </button>
        ))}
      </div>
      <Canvas
        className="gallery-canvas"
        style={{ pointerEvents: 'none' }}
        frameloop="demand"
        dpr={dprOf(quality, 1.75)}
        gl={{ antialias: true, preserveDrawingBuffer: true }}
      >
        <KeepPrograms />
        <Relayout target={body} />
        {tray.map((g, i) => (
          <Seedling key={i} slot={i} genome={g} track={slots} material={mat} />
        ))}
      </Canvas>
    </div>
  );
}

/**
 * Redraw when the tray's layout changes: the seedlings' rectangles move inside the
 * canvas, and an on-demand canvas would otherwise keep the old frame.
 *
 * @returns Nothing drawn.
 */
function Relayout({ target }: { target: RefObject<HTMLElement> }): null {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    const el = target.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => invalidate());
    ro.observe(el);
    return () => ro.disconnect();
  }, [target, invalidate]);
  return null;
}

/**
 * One seedling, in a scene of its own, drawn into its slot's rectangle of the tray's
 * canvas.
 *
 * @returns Its scene, in a portal.
 */
function Seedling({
  genome,
  slot,
  track,
  material,
}: {
  genome: PlantGenome;
  slot: number;
  track: MutableRefObject<(HTMLElement | null)[]>;
  material: THREE.Material;
}): ReactElement {
  const [scene] = useState(() => new THREE.Scene());
  const built = useMemo(() => {
    const meshes = plantMeshes(growPlant(genome), { fruit: true, budget: THUMB_BUDGET });
    const mesh = new THREE.InstancedMesh(meshes.near, material, 1);
    mesh.setMatrixAt(0, new THREE.Matrix4());
    mesh.setColorAt(0, IN_LEAF);
    mesh.computeBoundingSphere();
    // (framed on the plant: its height and its reach, whichever is the more)
    const size = Math.max(1, meshes.aspect * 2);
    const cam = new THREE.PerspectiveCamera(32, 1, 0.01, size * 40);
    const d = size * 1.9;
    cam.position.set(d * 0.55, 0.5 + d * 0.22, d * 0.8);
    cam.lookAt(0, 0.48, 0);
    return { meshes, mesh, cam, size };
  }, [genome, material]);
  useEffect(
    () => () => {
      built.mesh.dispose();
      built.meshes.near.dispose();
      built.meshes.far.dispose();
    },
    [built],
  );

  const invalidate = useThree((s) => s.invalidate);
  const dirty = useRef(true);
  const drawn = useRef({ left: NaN, bottom: NaN, width: NaN, height: NaN, cw: 0, ch: 0 });
  useEffect(() => {
    dirty.current = true;
    invalidate();
  }, [built, invalidate]);

  useFrame(({ gl }) => {
    const el = track.current[slot];
    if (!el) return;
    const r = scissorRect(
      el.getBoundingClientRect(),
      gl.domElement.getBoundingClientRect(),
    );
    if (!r) return;
    const cw = gl.domElement.width;
    const ch = gl.domElement.height;
    const d = drawn.current;
    const same =
      d.left === r.left &&
      d.bottom === r.bottom &&
      d.width === r.width &&
      d.height === r.height &&
      d.cw === cw &&
      d.ch === ch;
    if (!dirty.current && same) return;
    dirty.current = false;
    Object.assign(d, r, { cw, ch });
    const cam = built.cam;
    const aspect = r.width / r.height;
    if (cam.aspect !== aspect) {
      cam.aspect = aspect;
      cam.updateProjectionMatrix();
    }
    const autoClear = gl.autoClear;
    gl.autoClear = false;
    gl.setViewport(r.left, r.bottom, r.width, r.height);
    gl.setScissor(r.left, r.bottom, r.width, r.height);
    gl.setScissorTest(true);
    gl.clear(true, true, true);
    gl.render(scene, cam);
    gl.setScissorTest(false);
    gl.autoClear = autoClear;
    el.dataset.drawn = String(genome.seed);
  }, 1);

  return createPortal(
    <>
      <StudioEnvironment />
      <hemisphereLight args={['#d8e4ff', '#2a2218', 0.7]} />
      <ambientLight intensity={0.2} />
      <directionalLight position={[2.2, 3.4, 2.6]} intensity={1.5} color="#fff1dc" />
      <directionalLight position={[-2, 1.2, -2.4]} intensity={0.45} color="#9fb8ff" />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.004, 0]}>
        <circleGeometry args={[Math.max(0.3, built.size * 0.38), 32]} />
        <meshStandardMaterial color="#2c2a20" roughness={1} />
      </mesh>
      <primitive object={built.mesh} />
    </>,
    scene,
  );
}
