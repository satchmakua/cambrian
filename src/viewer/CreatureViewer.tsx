/**
 * The 3D viewport: the current creature, explicitly centered and framed, with an orbit
 * camera that slowly auto-rotates (DESIGN §7). On the breeder it is shown where it would
 * live, on a forest floor or by a lake (StageSet), under the set's lights and through its
 * post-processing (StagePost); the main menu's backdrop is lit studio-style on a clear
 * canvas.
 *
 * Centering is deterministic: the creature grows from the origin at its *back* (extending +Z,
 * with a tail behind and legs below), so its bounding-box centre is far from the origin. We offset
 * the creature group by −centre so its centre sits at the origin, point OrbitControls' target at the
 * origin, and frame the camera by the creature's size — so it never lists off-screen as it rotates.
 *
 * The stage never holds the page. Nothing is drawn until its shaders are compiled (off the page's
 * thread, where the browser can); it then starts still, and turns only once a frame has been
 * measured cheap (FramePace). Where a frame is dear the creature stays a picture — redrawn on a drag
 * or a change, a walk stepped a frame at a time — and says so; and if that was the stage's
 * first measurement, the graphics are lowered once, if the player lets the game adjust them. Where
 * the browser is known to draw without a graphics card, or in safe mode, it is a picture from the
 * start and nothing is measured.
 */
import {
  type CSSProperties,
  type ReactElement,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type { PerspectiveCamera } from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, ContactShadows } from '@react-three/drei';
import { StudioEnvironment } from './StudioEnvironment';
import { DrawnWhole, KeepPrograms, WarmShaders } from './programs';
import { FramePace, type PaceVerdict } from './FramePace';
import { PACE, type Pace, type StageStatus } from './pace';
import { clearingOf, lensFor, type StageRect } from './clearing';
import { StageSet } from './StageSet';
import { StagePost } from './StagePost';
import {
  SCENE_LOOKS,
  STAGE_SCENES,
  SCENE_FRAME,
  coatColour,
  placeOf,
  swims,
  type StagePlace,
  type StageScene,
} from './stageLook';

// Dev/headless: a URL `view` param picks a canonical camera angle for reproducible face shots.
// The creature faces +Z, so 'front' looks back along +Z at the head; 'side' from +X. `head=1`
// tightens the frame onto the face (eye/mouth nodes) so mouth detail is inspectable.
function devView(): 'front' | 'side' | 'default' {
  if (!import.meta.env.DEV) return 'default';
  const v = new URLSearchParams(location.search).get('view');
  return v === 'front' || v === 'side' ? v : 'default';
}
function devHead(): boolean {
  return import.meta.env.DEV && new URLSearchParams(location.search).get('head') === '1';
}

// Dev/headless: ?forcestage=1 measures the stage even where the browser draws in software (with the
// menu's ?menu=1&forcestage=1, which mounts its backdrop there), to see what the frame pacing makes of it.
const DEV_MEASURE = import.meta.env.DEV && typeof location !== 'undefined' && new URLSearchParams(location.search).get('forcestage') === '1';

/**
 * Dev builds take `?stageset=<scene>` (any of stageLook.ts `STAGE_SCENES`: forest,
 * meadow, desert, ice, volcanic, alien…) to show every creature in one scene, to compare
 * them; otherwise each is shown where it would live (stageLook.ts `placeOf`).
 */
export const SCENE_OVERRIDE: StageScene | null = ((): StageScene | null => {
  if (!import.meta.env.DEV || typeof location === 'undefined') return null;
  const v = new URLSearchParams(location.search).get('stageset');
  return STAGE_SCENES.find((s) => s === v) ?? null;
})();

// Dev/headless: ?failstage=1 makes this viewport fail to draw, to see what the screens around it do.
const DEV_FAIL = import.meta.env.DEV && typeof location !== 'undefined' && new URLSearchParams(location.search).get('failstage') === '1';

interface Focus {
  pt: [number, number, number]; // orbit target, in centered (world) space
  r: number; // focus radius (frame distance derives from it)
}

/**
 * Re-frame the camera (distance + clip planes) whenever the creature's size changes, and keep the
 * orbit target pinned at the origin — so a tiny critter and a long serpent are both well-framed.
 */
function Framer({
  size,
  focus,
  view: set,
}: {
  size: number;
  focus: Focus | null;
  view: { elevation: number; distance: number } | null;
}) {
  const camera = useThree((s) => s.camera);
  const controls = useThree((s) => s.controls) as { target: { set: (x: number, y: number, z: number) => void }; update: () => void } | null;
  useEffect(() => {
    const view = devView();
    const head = devHead() && focus;
    // head-focus: orbit the face and pull in close; otherwise frame the whole body from the origin
    const [tx, ty, tz] = head ? focus.pt : [0, 0, 0];
    // head distance must clear the whole body (a small face on a fluffy body would otherwise clip
    // the camera inside the fur), so floor it at a fraction of the body size
    const far = set && view === 'default' ? set.distance : 1.65;
    const d = head ? Math.max(focus.r * 4.0, size * 0.85) : size * far;
    if (view === 'front') camera.position.set(tx + d * 0.2, ty + d * 0.3, tz + d * 0.95);
    else if (view === 'side') camera.position.set(tx + d * 1.0, ty + d * 0.28, tz + d * 0.16);
    else if (set && !head && view === 'default') {
      // (a set's own view: lower, and nearer, so the creature stands large against its
      // horizon)
      const level = Math.cos(set.elevation);
      camera.position.set(
        d * Math.sin(BEARING) * level,
        d * Math.sin(set.elevation),
        d * Math.cos(BEARING) * level,
      );
    } else camera.position.set(tx + d * 0.52, ty + d * 0.42, tz + d * 0.78);
    (camera as { near: number; far: number }).near = Math.max(0.02, size * 0.01);
    (camera as { near: number; far: number }).far = size * 30;
    camera.updateProjectionMatrix();
    if (controls) {
      controls.target.set(tx, ty, tz);
      controls.update();
    }
  }, [size, camera, controls, focus, set]);
  return null;
}

/** the camera's bearing at the start, from the creature's front (+Z) to its right (+X) */
const BEARING = Math.atan2(0.52, 0.78);

/**
 * Frames the creature in the part of the stage its cards leave open (clearing.ts): the camera's
 * picture is shifted there, and drawn smaller where that part is smaller than the stage. Measured
 * again whenever the stage or a card changes size, or a card comes or goes. The orbit still turns
 * about the creature's middle. (The plant breeder's stage frames its plant the same way.)
 *
 * @returns Nothing drawn.
 */
export function Lens({
  covers,
  onClearing,
}: {
  covers: readonly (HTMLElement | null)[];
  onClearing?: (clearing: StageRect) => void;
}): null {
  const camera = useThree((s) => s.camera) as PerspectiveCamera;
  const canvas = useThree((s) => s.gl.domElement);
  const invalidate = useThree((s) => s.invalidate);
  const { width, height } = useThree((s) => s.size);
  useLayoutEffect(() => {
    const fit = () => {
      const stage = canvas.getBoundingClientRect();
      const rects: StageRect[] = [];
      for (const el of covers) {
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.width > 0 && r.height > 0) rects.push({ x: r.left - stage.left, y: r.top - stage.top, w: r.width, h: r.height });
      }
      const clearing = clearingOf(width, height, rects);
      const lens = lensFor(width, height, clearing);
      if (lens) camera.setViewOffset(lens.fullWidth, lens.fullHeight, lens.x, lens.y, lens.width, lens.height);
      else camera.clearViewOffset();
      onClearing?.(clearing);
      invalidate();
    };
    fit();
    const watch = new ResizeObserver(fit);
    for (const el of covers) if (el) watch.observe(el);
    return () => {
      watch.disconnect();
      camera.clearViewOffset();
    };
  }, [camera, canvas, invalidate, width, height, covers, onClearing]);
  return null;
}
import type { Phenotype } from '../engine/grow';
import type { SkinMode, StageMotion } from '../ui/store';
import { CreatureMesh } from './CreatureMesh';
import { createRig, poseRig } from './rig';
import { traitsOf, type Traits } from '../sim/traits';
import { noGpu } from '../ui/gpu';
import { HARNESS, dprOf, useQuality, useSettings } from '../ui/settings';
import { useStore } from '../ui/store';

/** The breeder's stage: one creature under the studio lights, turning slowly, standing or in motion. */
export function CreatureViewer({
  phenotype,
  skinMode = 'capsules',
  motion = 'stand',
  backdrop = false,
  paused = false,
  onSlow,
  onShown,
  onStatus,
  covers,
}: {
  phenotype: Phenotype;
  skinMode?: SkinMode;
  /** standing, or walking or running in place on its own gait (a smooth skin's rig: the capsule kit stands) */
  motion?: StageMotion;
  /**
   * the main menu's backdrop: drawn cheaply until it is known to be cheap — the coat goes without
   * its shells of fur, which are most of a frame, unless a frame was measured with room to spare
   */
  backdrop?: boolean;
  /** hold still: something over the stage (a menu's panel) should have the machine to itself */
  paused?: boolean;
  /** the stage's first measurement found it too slow to loop (the menu takes its backdrop down) */
  onSlow?: () => void;
  /** the stage has drawn its first frame */
  onShown?: () => void;
  /** told each change in what the stage is doing (the loading screen waits for 'ready') */
  onStatus?: (status: StageStatus) => void;
  /** cards laid over the stage (null: not up): the creature is framed in the part they leave open (a stable array) */
  covers?: readonly (HTMLElement | null)[];
}): ReactElement {
  if (DEV_FAIL) throw new Error('the stage failed to draw (dev: ?failstage=1)');
  const quality = useQuality();
  const spin = useSettings((s) => s.gameplay.spin);
  // (the stage holds still while the game menu is over it)
  const menuOpen = useStore((s) => s.menuOpen);
  // Dev-only: freezing stops the auto-rotate and switches to on-demand rendering so the
  // page can go idle (a continuous loop otherwise blocks headless captures).
  const [frozen, setFrozen] = useState(false);
  useEffect(() => {
    (window as unknown as { __cambrianFreeze?: (v?: boolean) => void }).__cambrianFreeze = (v = true) =>
      setFrozen(!!v);
  }, []);

  // nothing is drawn until the shaders are ready (WarmShaders); then the stage is measured before
  // it is let loop (FramePace) — unless it is known beforehand to be a picture
  const [warm, setWarm] = useState(false);
  const [shown, setShown] = useState(false); // its first frame has been drawn
  const [measured] = useState(() => !noGpu() || DEV_MEASURE);
  const [pace, setPace] = useState<Pace>(measured ? 'probing' : 'still');
  // a frame has been drawn whole (nothing in it held back for a shader still building)
  const [whole, setWhole] = useState(false);
  // the options the last verdict holds for (a stage lowered from still is measured again at the new ones)
  const [verdictFor, setVerdictFor] = useState<string | null>(null);
  const [lowered, setLowered] = useState(false);
  // (the backdrop's fur: put on once, after a frame without it was timed with room to spare)
  const [lush, setLush] = useState(false);
  const lushTried = useRef(false);
  const slow = useRef(onSlow);
  slow.current = onSlow;
  const onPace = useCallback(
    (p: Pace, verdict: PaceVerdict) => {
      setPace(p);
      let again = false;
      if (p === 'still') {
        setLush(false);
        // (too slow as it is, on its first measurement: start lower, if the game may. The stage is
        // still by now, so the options' change is drawn once, not in a loop — and measured again. A
        // stage that has looped and then slowed is only held still: whatever slowed it may pass)
        if (verdict.first) {
          again = useSettings.getState().autoLower('slow');
          if (again) setLowered(true);
          slow.current?.();
        }
      } else if (p === 'live') {
        // (cheap enough to loop, but not to turn smoothly — under thirty frames a second the turntable
        // judders: the game's own stage starts lower, if the game may. It keeps looping meanwhile, and
        // lower options only make its frames cheaper)
        if (!backdrop && verdict.first && verdict.ms > PACE.smoothMs && useSettings.getState().autoLower('slow')) setLowered(true);
        if (backdrop && !lushTried.current && verdict.ms <= PACE.roomyMs && useSettings.getState().quality.furShells > 0) {
          // (the fur's shaders are compiled as the first were: nothing is drawn until they are ready,
          // so the turntable starts with the coat on, not with a hitch a moment after)
          lushTried.current = true;
          setLush(true);
          setWarm(false);
        }
      }
      if (!again) setVerdictFor(JSON.stringify(useSettings.getState().quality));
    },
    [backdrop],
  );
  // the breeder's set, from where the creature would live, and how much post-processing
  // the graphics allow
  const place = useMemo((): StagePlace => {
    const g = phenotype.genomeRef;
    const own = placeOf(traitsOf(phenotype), {
      covering: g.covering.type,
      coat: coatColour(g.palette),
    });
    const scene = SCENE_OVERRIDE ?? own.scene;
    return { scene, wades: own.wades && SCENE_FRAME[scene] === 'lake' };
  }, [phenotype]);
  const look = SCENE_LOOKS[place.scene];
  const post = backdrop ? 'off' : quality.stagePost;
  const [postReady, setPostReady] = useState(false);
  // (shown once the creature's shaders are built, and the post-processing's with them)
  const ready = warm && (post === 'off' || postReady);
  // the vignette centred on the part of the stage the creature stands in (clearing.ts)
  const vignette = useRef<HTMLDivElement>(null);
  const onClearing = useCallback((c: StageRect) => {
    const el = vignette.current;
    if (!el) return;
    el.style.setProperty('--vx', `${c.x + c.w / 2}px`);
    el.style.setProperty('--vy', `${c.y + c.h / 2}px`);
    el.style.setProperty('--vw', `${c.w * 0.72}px`);
    el.style.setProperty('--vh', `${c.h * 0.8}px`);
  }, []);
  // what the stage is doing, for the loading screen
  const stageKey = JSON.stringify(quality);
  const step: StageStatus['step'] =
    !ready || !shown || !whole
      ? 'shaders'
      : measured && (pace === 'probing' || verdictFor !== stageKey)
        ? 'measuring'
        : 'ready';
  const status = useMemo<StageStatus>(() => ({ step, still: pace === 'still', lowered }), [step, pace, lowered]);
  const told = useRef(onStatus);
  told.current = onStatus;
  useEffect(() => {
    told.current?.(status);
  }, [status]);
  const idle = frozen || menuOpen || paused;
  const hold = idle || pace !== 'live';
  // (a line on the stage where it is a picture, or not yet drawn — never on the menu's backdrop, nor
  // in a capture)
  const says = backdrop || HARNESS ? null : !shown ? 'wait' : pace === 'still' ? 'still' : null;

  // Dev-only handle so a headless harness can read creature state behind the loop.
  useEffect(() => {
    const { min, max } = phenotype.bounds;
    const dims = [max[0] - min[0], max[1] - min[1], max[2] - min[2]];
    const terminals: Record<string, number> = {};
    for (const n of phenotype.nodes) {
      if (n.terminal && n.terminal !== 'none') terminals[n.terminal] = (terminals[n.terminal] ?? 0) + 1;
    }
    (window as unknown as { __cambrian?: unknown }).__cambrian = {
      nodeCount: phenotype.nodes.length,
      edgeCount: phenotype.edges.length,
      seed: phenotype.genomeRef.seed,
      symmetry: phenotype.genomeRef.symmetry,
      dims: dims.map((d) => +d.toFixed(2)),
      maxRadius: +Math.max(...phenotype.nodes.map((n) => n.radius)).toFixed(2),
      terminals,
      covering: phenotype.genomeRef.covering.type,
      skin: skinMode,
      motion,
      pace,
      stage: place.scene,
    };
  }, [phenotype, skinMode, motion, pace, place]);

  // explicit framing from the creature's bounds
  const { center, size, groundY, height, footprint } = useMemo(() => {
    const { min, max } = phenotype.bounds;
    const c: [number, number, number] = [(min[0] + max[0]) / 2, (min[1] + max[1]) / 2, (min[2] + max[2]) / 2];
    const s = Math.max(max[0] - min[0], max[1] - min[1], max[2] - min[2], 0.6);
    // (on a set the ground is where its feet are; the backdrop's shadow lies a little
    // below them)
    const drop = backdrop ? 0.04 : s * 0.004;
    const height = max[1] - min[1];
    const footprint = [max[0] - min[0], max[2] - min[2]] as const;
    return { center: c, size: s, groundY: -height / 2 - drop, height, footprint };
  }, [phenotype, backdrop]);


  // Dev/headless: the face centroid (eye/mouth nodes) in centered space, for the head-focus camera.
  const faceFocus = useMemo<Focus | null>(() => {
    const face = phenotype.nodes.filter((n) => n.terminal === 'mouth' || n.terminal === 'eye');
    if (face.length === 0) return null;
    const acc = [0, 0, 0];
    for (const n of face) for (let a = 0; a < 3; a++) acc[a] += n.pos[a];
    const pt: [number, number, number] = [
      acc[0] / face.length - center[0],
      acc[1] / face.length - center[1],
      acc[2] / face.length - center[2],
    ];
    let r = 0.2;
    for (const n of face) {
      const dx = n.pos[0] - center[0] - pt[0], dy = n.pos[1] - center[1] - pt[1], dz = n.pos[2] - center[2] - pt[2];
      r = Math.max(r, Math.hypot(dx, dy, dz) + n.radius);
    }
    return { pt, r };
  }, [phenotype, center]);

  const dist = size * 1.65;
  const alive = !frozen && skinMode !== 'capsules';
  const moving = alive && motion !== 'stand';

  return (
    <>
      <Canvas
        key="creature-canvas"
        frameloop={!ready ? 'never' : hold ? 'demand' : 'always'}
        gl={{ preserveDrawingBuffer: import.meta.env.DEV }}
        shadows={quality.shadows}
        dpr={dprOf(quality, 2)}
        camera={{ position: [dist * 0.52, dist * 0.42, dist * 0.78], fov: 42 }}
      >
        <KeepPrograms />
        <DrawnWhole onChange={setWhole} />
        {/* (a long wait: where the browser compiles off the page's thread the menu stays usable
            meanwhile, and drawing any sooner would make the page wait for the compiler instead) */}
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
        {moving && pace === 'still' && !idle && <StepFrames />}
        {backdrop ? (
          // (the menu's backdrop is drawn on a clear canvas, under the studio's lights:
          // the menu's own sea-blue shows through it)
          <>
            <hemisphereLight args={['#cfe0ff', '#2a2620', 0.55]} />
            <ambientLight intensity={0.22} />
            <directionalLight
              position={[size * 1.2, size * 1.8, size * 1.0]}
              intensity={1.15}
              castShadow={quality.shadows}
              shadow-mapSize={[1024, 1024]}
              shadow-bias={-0.0004}
            />
            <directionalLight
              position={[-size * 1.0, size * 0.6, -size * 0.8]}
              intensity={0.35}
              color="#a7c0ff"
            />
            <StudioEnvironment />
          </>
        ) : (
          <StageSet
            scene={place.scene}
            look={look}
            wades={place.wades}
            size={size}
            groundY={groundY}
            height={height}
            footprint={footprint}
            shadows={quality.shadows}
            blob={quality.contactShadow === 0}
            lite={quality.plantLite}
          />
        )}
        {post !== 'off' && (
          <StagePost
            key={post}
            level={post}
            look={look}
            size={size}
            onReady={setPostReady}
          />
        )}

        {/* centre the creature at the origin so the auto-rotate orbits its middle, not its tail */}
        <group position={[-center[0], -center[1], -center[2]]}>
          <IdleCreature phenotype={phenotype} skinMode={skinMode} motion={motion} alive={alive} best={quality.heroSkin} fur={backdrop && !lush ? 0 : quality.furShells} />
        </group>
        {/* (none for a swimmer in the shallows: it would lie on the water) */}
        {quality.contactShadow > 0 && (backdrop || !place.wades) && (
          <ContactShadows
            key={quality.contactShadow}
            position={[0, groundY + (backdrop ? 0 : size * 0.002), 0]}
            scale={size * 2.4}
            blur={2.2}
            opacity={backdrop ? 0.5 : 0.62}
            far={size}
            resolution={quality.contactShadow}
          />
        )}

        <OrbitControls
          makeDefault
          target={[0, 0, 0]}
          autoRotate={!hold && spin}
          autoRotateSpeed={0.8}
          // (held, the turn stops dead: left to coast, its easing asks for frame after frame — on a slow
          // machine, for many seconds — behind a menu that should have the machine to itself)
          enableDamping={!hold}
          enablePan={false}
          minDistance={size * 0.7}
          maxDistance={size * 7}
          // (on a set, never below its ground)
          maxPolarAngle={backdrop ? Math.PI : Math.PI / 2 - 0.04}
        />
        <Framer size={size} focus={faceFocus} view={backdrop ? null : look.camera} />
        {covers && covers.length > 0 && <Lens covers={covers} onClearing={onClearing} />}
      </Canvas>
      {!backdrop && (
        <div
          ref={vignette}
          className="stage-vignette"
          style={{ '--edge': look.vignette } as CSSProperties}
        />
      )}
      {says === 'wait' && <p className="stage-says">Preparing…</p>}
      {says === 'still' && <p className="stage-says">Drawing is slow on this machine, so the creature holds still. Drag to turn it.</p>}
    </>
  );
}

/**
 * Tells when the canvas has drawn its first frame.
 *
 * @returns Nothing drawn.
 */
export function FirstFrame({ onDrawn }: { onDrawn: () => void }): null {
  const told = useRef(false);
  useFrame(() => {
    if (told.current) return;
    told.current = true;
    onDrawn();
  });
  return null;
}

/**
 * A walk on a stage that does not loop: drawn a frame at a time, the page left to itself for twice
 * as long as each took (and a quarter of a second at the least) before the next — the gait keeps its
 * own speed, at whatever frame rate that comes to.
 */
function StepFrames(): null {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    let raf = 0;
    let timer = 0;
    const step = () => {
      const t0 = performance.now();
      invalidate();
      // (the frame is drawn in the browser's next frame; the one after that is when the page was free again)
      raf = requestAnimationFrame(() => {
        raf = requestAnimationFrame(() => {
          timer = window.setTimeout(step, Math.max(250, (performance.now() - t0) * 2));
        });
      });
    };
    step();
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [invalidate]);
  return null;
}

/**
 * Whether a body swims on the stage (it sculls at rest, and swims where a walker walks).
 *
 * @param t - The body's traits.
 */
export function swimsOnStage(t: Traits): boolean {
  return swims(t);
}

/** a walk on the stage, as a share of its cruising speed (the run is its sprint) */
const STROLL = 0.6;
/**
 * the longest frame the gait is moved on by: a stage stepped a frame at a time keeps its pace, and one
 * back from a hidden tab does not leap
 */
const STEP_MAX = 0.3;

/**
 * The hero creature, alive: on a smooth skin it is rigged and idles — breathes, shifts its weight,
 * glances about, swishes its tail, blinks (the eyes blink on their own) — or walks or runs in place on
 * its own gait, the one it has in the valley (rig.ts: trot, bound, stride, waddle, scuttle, sprawl; a
 * swimmer swims). Frozen headless captures and the capsule kit stay static.
 */
function IdleCreature({ phenotype, skinMode, motion, alive, best, fur }: { phenotype: Phenotype; skinMode: SkinMode; motion: StageMotion; alive: boolean; best: 'high' | 'low'; fur: number }) {
  const rig = useMemo(() => (alive ? createRig(phenotype) : null), [phenotype, alive]);
  const traits = useMemo(() => traitsOf(phenotype), [phenotype]);
  const swim = swimsOnStage(traits);
  useFrame((_, dt) => {
    if (!rig) return;
    // (a body's speeds in its own units, as the valley gives them at full growth)
    const speed = motion === 'run' ? traits.sprint : motion === 'walk' ? traits.speed * STROLL : swim ? 0.25 : 0;
    // at rest a swimmer sculls slowly with its fins and tail, and a walker stands
    poseRig(rig, { dt: Math.min(dt, STEP_MAX), speed, cruise: traits.speed, sleep: 0, eat: 0, swim, turn: 0, idle: motion === 'stand' ? 1 : 0 });
    if (import.meta.env.DEV) (window as unknown as { __cambrianGait?: unknown }).__cambrianGait = { gait: rig.template.gait, motion, phase: +rig.phase.toFixed(3) };
  });
  // A pick should show the new creature at once: its skin is first built at the thumbnails' quality
  // (a fraction of the cost), and the full one replaces it a moment later — off the click's frame.
  // (Frozen headless captures go straight to full quality.)
  const [full, setFull] = useState(!alive);
  useEffect(() => {
    if (!alive) {
      setFull(true);
      return;
    }
    setFull(false);
    const t = setTimeout(() => setFull(true), 150);
    return () => clearTimeout(t);
  }, [phenotype, alive]);
  // (the full skin is a graphics option: at low creature detail the hero keeps the thumbnails' skin)
  return <CreatureMesh phenotype={phenotype} skinMode={skinMode} rig={rig} carved={!rig} quality={full ? best : 'low'} fur={fur} />;
}
