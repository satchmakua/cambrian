/**
 * Steps the world from the render loop (a valley's and a planet's alike): the sim runs on a fixed 20 Hz
 * clock, in a worker where one can run (simHost.ts: the page draws from a mirror of its world) or on the
 * page, and real time × the time-warp is handed to whichever steps it, capped so a slow frame can't spiral.
 * It also keeps the HUD's snapshot fresh a few times a second, and tells the cast when births and deaths
 * have changed its shape. `look`: what the scene follows each frame of the world as it is (the valley's
 * seasons and weather).
 */
import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import type { World } from '../sim/world';
import { getWorld, useWorldUi, bumpVersion, setHost } from './worldStore';
import { pageHost, workerHost, type SimHost } from './simHost';
import { capsuled } from './Actors';
import { STEP } from '../sim/world';
import { FAST_STEP } from '../sim/fastForward';

/**
 * The most steps a frame may ask for: what the longest frame counted (FRAME_MOST real seconds) holds at the
 * warp asked, and never fewer than 90. A slower frame than that drops the rest, as a slow machine must.
 */
const FRAME_MOST = 0.1;
const LEAST_STEPS = 90;
/**
 * From this time-warp up the world is stepped at a fast pass's coarse step (sim/fastForward.ts FAST_STEP),
 * which a machine keeps up with half as hard again: up to it, at its own, as the fingerprint knows it.
 */
export const COARSE_FROM = 250;
/** how long (real s) the time-warp actually reached is averaged over */
const ACHIEVED_OVER = 2;

/**
 * Steps the world each frame by real time times the time-warp, keeps the HUD's snapshot fresh, and tells the
 * cast when its shape has changed.
 */
export function SimDriver({ look }: { look?: (w: World, dt: number) => void }): null {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  const snapTimer = useRef(0);
  const lastShape = useRef('');
  // (how far the world's clock has really gone, against the real time: the warp reached)
  const reach = useRef({ t: NaN, real: 0, warp: 0 });
  // the valley is stepped in a worker (the page draws from a mirror of its world), or — where no worker
  // can run, or a dev page asks with ?worker=0 — by the page, as it always was
  const host = useMemo(() => {
    const page = import.meta.env.DEV && typeof location !== 'undefined' && new URLSearchParams(location.search).get('worker') === '0';
    return (page ? null : workerHost(getWorld, () => undefined)) ?? pageHost(getWorld);
  }, []);
  useEffect(() => {
    setHost(host);
    host.invalidate();
    if (import.meta.env.DEV) (window as unknown as { __simHost?: SimHost }).__simHost = host;
    return () => {
      setHost(null);
      host.dispose();
    };
  }, [host]);
  useFrame((_, dtRaw) => {
    const { running, speed, refresh } = useWorldUi.getState();
    const w = getWorld();
    look?.(w, dtRaw);
    const dt = Math.min(dtRaw, FRAME_MOST);
    const step = speed >= COARSE_FROM ? FAST_STEP : STEP;
    if (running) host.advance(dt * speed, Math.max(LEAST_STEPS, Math.ceil((FRAME_MOST * speed) / step)), step);
    // the warp reached: the world's clock against the real one, smoothed (none while it is held)
    const r = reach.current;
    if (!running || !Number.isFinite(r.t) || w.time < r.t) r.warp = 0;
    else if (dtRaw > 0) {
      const k = Math.min(1, dtRaw / ACHIEVED_OVER);
      r.warp += ((w.time - r.t) / dtRaw - r.warp) * k;
    }
    r.t = w.time;
    // re-render the actor list when births/deaths change the cast
    const shape = `${w.creatures.length}:${w.creatures[w.creatures.length - 1]?.id ?? 0}:${w.corpses.length}:${w.corpses[w.corpses.length - 1]?.id ?? 0}:${w.eggs.length}:${w.eggs[0]?.id ?? 0}`;
    if (shape !== lastShape.current) {
      lastShape.current = shape;
      bumpVersion();
    }
    snapTimer.current += dtRaw;
    if (snapTimer.current > 0.25) {
      snapTimer.current = 0;
      refresh();
      const reached = Math.round(reach.current.warp);
      if (useWorldUi.getState().reached !== reached) useWorldUi.setState({ reached });
      if (import.meta.env.DEV) {
        (window as unknown as { __worldScene?: unknown }).__worldScene = scene;
        (window as unknown as { __worldInfo?: unknown }).__worldInfo = {
          calls: gl.info.render.calls,
          triangles: gl.info.render.triangles,
          geometries: gl.info.memory.geometries,
          creatures: w.creatures.length,
          stepper: host.where,
          capsules: capsuled(),
        };
      }
    }
  });
  return null;
}
