/**
 * A planet's grown plants of one role (its trees, its conifers or its bushes), each of a
 * species of the planet's own flora (engine/flora.ts), drawn instanced: a near and a far
 * mesh per species, sent only the plants the planet's curve doesn't hide (plantsSeen.ts).
 *
 * The plants' matrices, middles and colours are kept whole; the colour is the plant
 * material's (shade, turn, bare), as in the valley (plantLook.ts).
 */
import * as THREE from 'three';
import {
  plantDraw,
  speciesOn,
  type GroundSpecies,
  type PlantRole,
} from '../../engine/flora';
import type { PlantLook } from '../plantField';
import { pickPlants, picked, sendPicked, type Picked } from './plantsSeen';

/** one species' plants: their indices in the role's list, its meshes and its pick */
interface Kind {
  near: THREE.InstancedMesh;
  far: THREE.InstancedMesh;
  items: Uint32Array;
  mats: Float32Array;
  cols: Float32Array;
  at: Float32Array;
  skip: Uint8Array;
  pick: Picked;
}

/**
 * How warm a planet's ground is for its plants, on the flora's scale (-1 the cold, 0 the
 * temperate, 1 the hot), from its mean temperature (°C).
 *
 * @param celsius - The ground's mean temperature.
 * @returns The warmth, -1…1.
 */
export function plantWarmth(celsius: number): number {
  return Math.min(1, Math.max(-1, (celsius - 12) / 15));
}

/**
 * Which species of a role the `i`th plant of a planet is, given how warm its ground is
 * and what grows there (a ground's own species, `groundFloraOf`, stand on it and nowhere
 * else).
 *
 * @param species - The role's species, in the order of its looks.
 * @param seed - The planet's seed.
 * @param role - The role.
 * @param i - The plant's index among its role's.
 * @param warmth - Its ground's warmth (`plantWarmth`).
 * @param ground - Its ground.
 * @returns The index of its look (0 if the role has none).
 */
export function planetLookAt(
  species: readonly GroundSpecies[],
  seed: number,
  role: PlantRole,
  i: number,
  warmth: number,
  ground: string,
): number {
  return Math.max(0, speciesOn(species, plantDraw(seed, role, i), warmth, ground));
}

/** A planet's plants of one role, drawn by species. */
export class PlanetPlants {
  /** every species' meshes */
  readonly group = new THREE.Group();
  private readonly kinds: Kind[] = [];
  private fresh = true;

  /**
   * Make each species' meshes and keep its plants' matrices and middles.
   *
   * @param looks - The role's meshed species.
   * @param lookOf - Each plant's look (an index into `looks`).
   * @param matrices - Each plant's matrix (16 per plant).
   * @param at - Each plant's middle (3 per plant).
   * @param material - The plants' material.
   */
  constructor(
    looks: readonly PlantLook[],
    lookOf: readonly number[],
    matrices: Float32Array,
    at: Float32Array,
    material: THREE.Material,
  ) {
    looks.forEach((look, li) => {
      const mine = lookOf.flatMap((l, i) => (l === li ? [i] : []));
      const n = mine.length;
      if (n === 0) return;
      const make = (g: THREE.BufferGeometry) => {
        const m = new THREE.InstancedMesh(g, material, n);
        m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3);
        m.frustumCulled = false;
        m.count = 0;
        this.group.add(m);
        return m;
      };
      const k: Kind = {
        near: make(look.meshes.near),
        far: make(look.meshes.far),
        items: Uint32Array.from(mine),
        mats: new Float32Array(n * 16),
        cols: new Float32Array(n * 3),
        at: new Float32Array(n * 3),
        skip: new Uint8Array(n),
        pick: picked(n),
      };
      mine.forEach((i, j) => {
        k.mats.set(matrices.subarray(i * 16, i * 16 + 16), j * 16);
        k.at.set(at.subarray(i * 3, i * 3 + 3), j * 3);
        k.cols.set([1, 0, 0], j * 3);
      });
      this.kinds.push(k);
    });
  }

  /**
   * Set each plant's (shade, turn, bare).
   *
   * @param of - Each plant's three numbers, by its index in the role's list, or null to
   *   leave a plant as it is.
   */
  tint(of: (i: number) => readonly [number, number, number] | null): void {
    for (const k of this.kinds) {
      k.items.forEach((i, j) => {
        const c = of(i);
        if (!c) return;
        if (
          Math.abs(k.cols[j * 3] - c[0]) +
            Math.abs(k.cols[j * 3 + 1] - c[1]) +
            Math.abs(k.cols[j * 3 + 2] - c[2]) >
          1e-4
        ) {
          k.cols.set(c, j * 3);
          this.fresh = true;
        }
      });
    }
  }

  /**
   * Send each species' meshes the plants the planet's curve doesn't hide: near within
   * `near` of the camera, far past it.
   *
   * @param cam - The camera's position.
   * @param R - The planet's radius.
   * @param near - Within this distance a plant is drawn near (bu).
   * @param skip - Plants not to draw now (1), by index in the role's list.
   */
  pick(
    cam: readonly [number, number, number],
    R: number,
    near: number,
    skip: Uint8Array,
  ): void {
    for (const k of this.kinds) {
      for (let j = 0; j < k.items.length; j++) k.skip[j] = skip[k.items[j]];
      const moved = pickPlants(cam, k.at, R, near, k.skip, k.pick);
      if (!moved && !this.fresh) continue;
      sendPicked(k.near, k.mats, k.cols, [[k.pick.near, k.pick.nNear]]);
      sendPicked(k.far, k.mats, k.cols, [[k.pick.far, k.pick.nFar]]);
    }
    this.fresh = false;
  }

  /** Free the meshes (not the geometries or the material, which are shared). */
  dispose(): void {
    for (const k of this.kinds) {
      k.near.dispose();
      k.far.dispose();
    }
  }
}
