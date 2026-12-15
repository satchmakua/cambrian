/**
 * The stars over the player's own: a small gold star above each living animal of a line
 * let in from the breeder (or adopted), and above its young after it, the same size on
 * screen from close by and from far off, so a herd of them is found at a glance. One set
 * of points for all of them, whatever the world.
 */
import { type ReactElement, useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { Creature, World } from '../sim/world';
import { lineRoots } from '../sim/lines';
import { useWorldUi } from './worldStore';

/** a star's width on screen (CSS px), and how often (s) who is marked is read again */
const STAR_PX = 17;
const READ_EVERY = 0.5;
/** how far over a head a star hangs (bu) */
export const STAR_OVER = 0.9;
/** the most marked at once */
const MOST = 2048;

let STAR: THREE.CanvasTexture | null = null;
/**
 * The star, drawn once: gold with a dark rim, so it reads against grass, water and sky
 * alike.
 *
 * @returns Its texture.
 */
function starTexture(): THREE.CanvasTexture {
  if (STAR) return STAR;
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!;
  g.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 5 - Math.PI / 2;
    const r = i % 2 === 0 ? 27 : 12.5;
    g.lineTo(32 + Math.cos(a) * r, 33 + Math.sin(a) * r);
  }
  g.closePath();
  g.lineJoin = 'round';
  g.lineWidth = 8;
  g.strokeStyle = '#3a2503';
  g.stroke();
  const gold = g.createLinearGradient(0, 6, 0, 58);
  gold.addColorStop(0, '#ffe98a');
  gold.addColorStop(1, '#ffb21e');
  g.fillStyle = gold;
  g.fill();
  STAR = new THREE.CanvasTexture(c);
  STAR.colorSpace = THREE.SRGBColorSpace;
  return STAR;
}

/**
 * The stars. `place` sets a point to just over a creature's head where the world draws
 * it, and returns false where it is out of sight (beyond a planet's horizon).
 */
export function LineMarks({
  world,
  place,
}: {
  world: World;
  place: (c: Creature, out: THREE.Vector3, camera: THREE.Camera) => boolean;
}): ReactElement {
  const ref = useRef<THREE.Points>(null);
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute(
      'position',
      new THREE.BufferAttribute(new Float32Array(MOST * 3), 3).setUsage(
        THREE.DynamicDrawUsage,
      ),
    );
    g.setDrawRange(0, 0);
    return g;
  }, []);
  const mat = useMemo(
    () =>
      new THREE.PointsMaterial({
        map: starTexture(),
        size: STAR_PX,
        sizeAttenuation: false,
        transparent: true,
        alphaTest: 0.05,
        depthWrite: false,
        fog: false,
        toneMapped: false,
      }),
    [],
  );
  useEffect(
    () => () => {
      geo.dispose();
      mat.dispose();
    },
    [geo, mat],
  );
  const mine = useRef<{ in: number; species: ReadonlyMap<number, number> }>({
    in: 0,
    species: new Map(),
  });
  // (where each star is: eased toward its animal as the animal's own body is, or it ran
  // ahead of it)
  const eased = useRef(new Map<number, THREE.Vector3>());
  const at = useMemo(() => new THREE.Vector3(), []);
  useEffect(() => {
    mine.current.in = 0;
    eased.current.clear();
  }, [world]);
  useFrame((st, dt) => {
    const pts = ref.current;
    if (!pts) return;
    const ui = useWorldUi.getState();
    const M = mine.current;
    M.in -= dt;
    if (M.in <= 0) {
      M.in = READ_EVERY;
      M.species = lineRoots(world);
      for (const id of eased.current.keys())
        if (!world.creatures.some((c) => c.id === id && c.alive))
          eased.current.delete(id);
    }
    const on = ui.marks && ui.hud && !ui.photo && M.species.size > 0;
    pts.visible = on;
    if (!on) return;
    const pos = geo.getAttribute('position') as THREE.BufferAttribute;
    const k = Math.min(1, dt * 10);
    let n = 0;
    for (const c of world.creatures) {
      if (n >= MOST) break;
      if (!c.alive || !M.species.has(c.species) || !place(c, at, st.camera)) continue;
      const e = eased.current.get(c.id);
      if (e) e.lerp(at, k);
      else eased.current.set(c.id, at.clone());
      const p = e ?? at;
      pos.setXYZ(n++, p.x, p.y, p.z);
    }
    geo.setDrawRange(0, n);
    pos.needsUpdate = true;
  });
  // (spread over the whole world: never culled as one; drawn after a planet's air, or the
  // air paints them out; and left out of stills, as every marker is)
  return (
    <points
      ref={ref}
      geometry={geo}
      material={mat}
      frustumCulled={false}
      renderOrder={6}
      userData={{ marker: true }}
      visible={false}
    />
  );
}
