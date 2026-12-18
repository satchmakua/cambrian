/**
 * A stone's shape, shared by a planet's ground cover (planet/Cover.tsx) and the breeder's
 * stage (viewer/StageProps.tsx).
 */
import * as THREE from 'three';
import { unitHash } from '../engine/rng';

/**
 * A rock: a ball knocked about and squashed, a shape a seed. Its base is near y = 0 and
 * it stands about 0.6 tall.
 *
 * @param seed - The shape.
 * @returns The geometry, one unit across.
 */
export function rockGeometry(seed: number): THREE.BufferGeometry {
  const g = new THREE.IcosahedronGeometry(0.5, 1);
  const pos = g.getAttribute('position') as THREE.BufferAttribute;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const k =
      0.72 +
      0.5 *
        unitHash(seed, Math.round(v.x * 97), Math.round(v.y * 89), Math.round(v.z * 83));
    v.multiplyScalar(k);
    v.y = v.y * 0.62 + 0.12;
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  const out = g.toNonIndexed();
  g.dispose();
  out.computeVertexNormals();
  return out;
}
