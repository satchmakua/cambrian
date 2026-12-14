/**
 * A procedural studio environment map — image-based lighting with no network fetch.
 *
 * drei's `<Environment preset=…>` downloads an HDR from a CDN; when that fetch fails (offline, a
 * firewall, a headless capture) the loader *throws*, and a Suspense boundary does not catch throws,
 * so the whole canvas unmounted. Here the env map is a tiny scene of emissive panels — a big overhead
 * softbox, a key from front-right, a cool rim from behind-left, a warm ground bounce, and thin strip
 * lights for crisp catch-lights in eyes and wet skin — prefiltered ONCE per renderer with PMREM and
 * shared by every scene that renders on it (the main stage, the Studio plates, the Bestiary, the
 * World). Deterministic, offline, and cheap to reuse across many viewports.
 */
import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { SetLook } from './stageLook';

const CACHE = new WeakMap<THREE.WebGLRenderer, THREE.Texture>();
const SET_CACHE = new WeakMap<THREE.WebGLRenderer, Map<SetLook, THREE.Texture>>();

function panel(
  scene: THREE.Scene,
  color: THREE.ColorRepresentation,
  intensity: number,
  size: [number, number],
  pos: [number, number, number],
  look: [number, number, number] = [0, 0, 0],
): void {
  const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(intensity), side: THREE.DoubleSide });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size[0], size[1]), mat);
  m.position.set(...pos);
  m.lookAt(...look);
  scene.add(m);
}

/**
 * The prefiltered studio environment texture for this renderer (built on first use, then cached).
 *
 * @param gl - The renderer.
 */
export function studioEnvTexture(gl: THREE.WebGLRenderer): THREE.Texture {
  const hit = CACHE.get(gl);
  if (hit) return hit;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x14161c); // dim backdrop so reflections aren't pitch black
  panel(scene, 0xfff6ea, 2.2, [10, 6], [0, 6, 0]); // overhead softbox — the main highlight on backs
  panel(scene, 0xffffff, 1.6, [4, 3], [5, 2.5, 4]); // key, front-right
  panel(scene, 0xa9c4ff, 1.4, [5, 2.5], [-5, 2, -4]); // cool rim, behind-left
  panel(scene, 0xc9a37a, 0.5, [12, 12], [0, -4, 0]); // warm ground bounce — belly fill
  panel(scene, 0xffffff, 2.5, [0.4, 3], [-3, 3.5, 5]); // strip — eye catch-light
  panel(scene, 0xffe2c0, 1.2, [1.6, 1.6], [3, 1, -5]); // warm kicker
  const pmrem = new THREE.PMREMGenerator(gl);
  const tex = pmrem.fromScene(scene, 0.03).texture;
  pmrem.dispose();
  scene.traverse((o) => {
    if (o instanceof THREE.Mesh) {
      o.geometry.dispose();
      (o.material as THREE.Material).dispose();
    }
  });
  CACHE.set(gl, tex);
  return tex;
}

/**
 * The prefiltered environment of one of the breeder's sets (stageLook.ts), for this
 * renderer (built on first use, then cached): what a wet eye or a glossy shell reflects
 * there. The same panels as the studio's, in the set's frame (camera on +Z) and in its
 * colours: its sky overhead, the key light in front, the rim light behind, the glow low
 * on the horizon, the ground's bounce below, and a thin strip beside the key for the
 * catch-light in an eye. The set turns this with itself (`scene.environmentRotation`).
 *
 * @param gl - The renderer.
 * @param look - The set's look.
 * @returns The texture.
 */
export function setEnvTexture(gl: THREE.WebGLRenderer, look: SetLook): THREE.Texture {
  let byLook = SET_CACHE.get(gl);
  if (!byLook) SET_CACHE.set(gl, (byLook = new Map()));
  const hit = byLook.get(look);
  if (hit) return hit;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(look.sky.horizon).multiplyScalar(0.7);
  type V3 = [number, number, number];
  const at = (d: readonly [number, number, number], r: number): V3 => {
    const l = Math.hypot(d[0], d[1], d[2]) || 1;
    return [(d[0] / l) * r, (d[1] / l) * r, (d[2] / l) * r];
  };
  panel(scene, look.hemi.sky, 0.9, [10, 6], [0, 6, 0]); // the sky overhead
  panel(scene, look.key.color, 1.8, [4, 3], at(look.key.dir, 6)); // the key, in front
  panel(scene, look.rim.color, 1.6, [5, 2.5], at(look.rim.dir, 6)); // the rim, behind
  // the glow on the horizon
  const [gx, gz] = look.sky.glowAt;
  panel(scene, look.sky.glow, 1.3, [9, 1.4], [gx * 6, 0.5, gz * 6]);
  panel(scene, look.hemi.ground, 0.8, [12, 12], [0, -4, 0]); // the ground's bounce
  const [kx, ky, kz] = at(look.key.dir, 5);
  panel(scene, 0xffffff, 2.2, [0.4, 3], [kx + 1.2, ky, kz]); // strip — eye catch-light
  const pmrem = new THREE.PMREMGenerator(gl);
  const tex = pmrem.fromScene(scene, 0.03).texture;
  pmrem.dispose();
  scene.traverse((o) => {
    if (o instanceof THREE.Mesh) {
      o.geometry.dispose();
      (o.material as THREE.Material).dispose();
    }
  });
  byLook.set(look, tex);
  return tex;
}

/** Light the enclosing scene (or View portal) with the shared studio environment. */
export function StudioEnvironment(): null {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    const prev = scene.environment;
    scene.environment = studioEnvTexture(gl);
    invalidate();
    return () => {
      scene.environment = prev;
    };
  }, [gl, scene, invalidate]);
  return null;
}
