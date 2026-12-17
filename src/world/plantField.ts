/**
 * A world's grown plants, ready to draw: each species meshed once (plantMesh.ts), and a
 * field of them over the valley drawn as instanced meshes, a square at a time.
 *
 * `plantLooks` meshes a world's flora (engine/flora.ts). A `PlantField` takes the plants
 * of one role (where each stands, how tall, which species): each species is two
 * instanced meshes, near and far, sent only the plants the camera can see, each in the
 * detail its distance calls for (as a planet's plants are: planet/plantsSeen.ts). Each
 * instance's colour carries (shade, turn, bare) for the material (plantLook.ts), set by
 * `tint`.
 */
import * as THREE from 'three';
import {
  PLANT_ROLES,
  type Flora,
  type PlantRole,
  type PlantSpecies,
} from '../engine/flora';
import { growPlant } from '../engine/growPlant';
import { sendPicked } from './planet/plantsSeen';
import { plantMeshes, type PlantMeshes } from './plantMesh';

/**
 * The most triangles one plant of each role is drawn with, near and far: a tree's worth
 * of leaves near, a few lobes far; a bush and the ground cover less, as there are more of
 * them.
 */
export const BUDGET: Readonly<Record<PlantRole, { near: number; far: number }>> = {
  tree: { near: 1800, far: 280 },
  pine: { near: 1800, far: 280 },
  bush: { near: 900, far: 160 },
  under: { near: 500, far: 110 },
};

/** A species meshed: its meshes and its fruit's colour. */
export interface PlantLook {
  species: PlantSpecies;
  meshes: PlantMeshes;
  fruit: THREE.Color;
}

/**
 * Every species of a flora, meshed (or only those of the roles asked for; the rest left
 * empty). A fruit bush's fruit is left off its mesh (the simulation's is drawn on it, as
 * much as it holds).
 *
 * @param flora - The flora.
 * @param roles - The roles to mesh.
 * @returns The meshed species, by role.
 */
export function plantLooks(
  flora: Flora,
  roles: readonly PlantRole[] = PLANT_ROLES,
): Record<PlantRole, PlantLook[]> {
  const look = (s: PlantSpecies): PlantLook => ({
    species: s,
    meshes: plantMeshes(growPlant(s.genome), {
      fruit: s.role !== 'bush',
      budget: BUDGET[s.role],
    }),
    fruit: new THREE.Color().setHSL(s.genome.fruit.hue, 0.72, 0.42),
  });
  const of = (r: PlantRole) => (roles.includes(r) ? flora[r].map(look) : []);
  return { tree: of('tree'), pine: of('pine'), bush: of('bush'), under: of('under') };
}

/**
 * Free the meshes of a flora's looks.
 *
 * @param looks - The looks.
 */
export function disposeLooks(looks: Record<PlantRole, PlantLook[]>): void {
  for (const list of Object.values(looks)) {
    for (const l of list) {
      l.meshes.near.dispose();
      l.meshes.far.dispose();
    }
  }
}

/** One plant set in a field: where it stands, how tall, its turn, and its species. */
export interface Planted {
  x: number;
  y: number;
  z: number;
  /** its height (bu) */
  h: number;
  /** its turn about its upright (radians) */
  r: number;
  /** its species: an index into the role's looks */
  look: number;
}

/**
 * One species of a field: its near and far meshes, and every one of its plants kept
 * whole.
 */
interface Kind {
  near: THREE.InstancedMesh;
  far: THREE.InstancedMesh;
  /** its plants, as indices into the field's list */
  items: number[];
  /**
   * each plant's matrix (16), its (shade, turn, bare) (3), and its bounds' middle and
   * radius
   */
  mats: Float32Array;
  cols: Float32Array;
  mid: Float32Array;
  reach: Float32Array;
  /** the picked: near and far, as indices into `items` */
  pickNear: Uint32Array;
  pickFar: Uint32Array;
}

const M = new THREE.Matrix4();
const Q = new THREE.Quaternion();
const P = new THREE.Vector3();
const S = new THREE.Vector3();
const Y = new THREE.Vector3(0, 1, 0);
const FRUSTUM = new THREE.Frustum();
const VIEW = new THREE.Matrix4();
const BALL = new THREE.Sphere();
/**
 * how often the pick is made while the camera stays put (s), and how far it may move (bu)
 */
const PICK_EVERY = 0.2;
const PICK_MOVE = 1.5;
/** room round each plant in the view test, so a shadow cast in from outside it is kept */
const SHADOW_ROOM = 6;

/**
 * The plants of one role over a valley: each species two instanced meshes, near and far,
 * sent only the plants in the camera's view (and a little round it), each in the level of
 * detail its distance calls for.
 */
export class PlantField {
  /** what to add to the scene */
  readonly group = new THREE.Group();
  private readonly kinds: Kind[] = [];
  private since = Infinity;
  private readonly from = new THREE.Vector3(1e9, 0, 0);
  private readonly facing = new THREE.Quaternion();
  private fresh = true;

  /**
   * Make each species' meshes and keep its plants' matrices.
   *
   * @param items - The plants.
   * @param looks - The role's meshed species.
   * @param material - The plants' material.
   * @param shadows - Whether they cast and receive shadows.
   */
  constructor(
    readonly items: readonly Planted[],
    looks: readonly PlantLook[],
    material: THREE.Material,
    shadows: { cast?: boolean; receive?: boolean } = {},
  ) {
    looks.forEach((look, li) => {
      const mine = items.flatMap((p, i) => (p.look === li ? [i] : []));
      if (mine.length === 0) return;
      const n = mine.length;
      const make = (g: THREE.BufferGeometry, far: boolean) => {
        const m = new THREE.InstancedMesh(g, material, n);
        m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3);
        m.frustumCulled = false;
        m.castShadow = !!shadows.cast;
        m.receiveShadow = !!shadows.receive && !far;
        m.count = 0;
        this.group.add(m);
        return m;
      };
      const k: Kind = {
        near: make(look.meshes.near, false),
        far: make(look.meshes.far, true),
        items: mine,
        mats: new Float32Array(n * 16),
        cols: new Float32Array(n * 3),
        mid: new Float32Array(n * 3),
        reach: new Float32Array(n),
        pickNear: new Uint32Array(n),
        pickFar: new Uint32Array(n),
      };
      mine.forEach((i, j) => {
        const p = items[i];
        Q.setFromAxisAngle(Y, p.r);
        P.set(p.x, p.y - 0.02 * p.h, p.z);
        S.setScalar(p.h);
        M.compose(P, Q, S).toArray(k.mats, j * 16);
        k.cols.set([1, 0, 0], j * 3);
        k.mid.set([p.x, p.y + p.h * 0.5, p.z], j * 3);
        k.reach[j] = p.h * Math.max(0.55, look.meshes.aspect) + 0.5;
      });
      this.kinds.push(k);
    });
  }

  /**
   * Send each species' meshes the plants in view: near within `nearAt` of the camera,
   * far past it, none past `cut`. Made a few times a second, and at once when the camera
   * moves or turns a good way, or the plants' colours change.
   *
   * @param camera - The camera.
   * @param nearAt - Within this distance (bu) a plant is drawn near.
   * @param dt - The frame's time (s).
   * @param cut - Past this distance a plant is not drawn.
   */
  lod(camera: THREE.Camera, nearAt: number, dt: number, cut = Infinity): void {
    this.since += dt;
    const cam = camera.position;
    const turned = Math.abs(this.facing.dot(camera.quaternion)) < 0.9995;
    if (
      !this.fresh &&
      !turned &&
      this.since < PICK_EVERY &&
      cam.distanceToSquared(this.from) < PICK_MOVE ** 2
    )
      return;
    this.since = 0;
    this.from.copy(cam);
    this.facing.copy(camera.quaternion);
    this.fresh = false;
    camera.updateMatrixWorld();
    FRUSTUM.setFromProjectionMatrix(
      VIEW.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse),
    );
    const n2 = nearAt * nearAt, c2 = cut * cut;
    for (const k of this.kinds) {
      let nn = 0, nf = 0;
      for (let j = 0; j < k.items.length; j++) {
        BALL.center.fromArray(k.mid, j * 3);
        BALL.radius = k.reach[j] + SHADOW_ROOM;
        if (!FRUSTUM.intersectsSphere(BALL)) continue;
        const d2 = BALL.center.distanceToSquared(cam);
        if (d2 < n2) k.pickNear[nn++] = j;
        else if (d2 < c2) k.pickFar[nf++] = j;
      }
      sendPicked(k.near, k.mats, k.cols, [[k.pickNear, nn]]);
      sendPicked(k.far, k.mats, k.cols, [[k.pickFar, nf]]);
    }
  }

  /**
   * Set each plant's (shade, turn, bare) for the season.
   *
   * @param of - Each plant's three numbers, by its index in the field's list.
   */
  tint(of: (i: number) => readonly [number, number, number]): void {
    for (const k of this.kinds) k.items.forEach((i, j) => k.cols.set(of(i), j * 3));
    this.fresh = true;
  }

  /**
   * Draw every species in this material from now on (a material is swapped, not rebuilt,
   * when the follow camera's sightline cut comes on or goes off).
   *
   * @param material - The material.
   */
  wear(material: THREE.Material): void {
    for (const k of this.kinds) {
      if (k.near.material !== material) k.near.material = material;
      if (k.far.material !== material) k.far.material = material;
    }
  }

  /** Free the meshes (not the geometries or the material, which are shared). */
  dispose(): void {
    for (const k of this.kinds) {
      k.near.dispose();
      k.far.dispose();
    }
  }
}
