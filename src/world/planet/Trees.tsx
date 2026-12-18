/**
 * A planet's trees drawn: the simulation's own (planetGround.ts's planetStands — the
 * broadleaves its fliers roost in), each of a species of the planet's own flora
 * (engine/flora.ts), grown from its genes like the valley's, chosen by how warm its
 * ground is, and standing up the planet's own up. A deciduous species keeps its
 * hemisphere's seasons: its leaves turn as the ground cools and fall through its winter
 * (planetSeasons.ts's warmth now); the jungle's never do.
 *
 * Only the trees the planet's curve doesn't hide are sent to be drawn, the far ones in a
 * coarser shape (plantsSeen.ts, planetPlants.ts), and those on the camera's sightline are
 * left out.
 */
import { type ReactElement, useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { withAir } from '../../viewer/airShader';
import { groundFloraOf, type GroundSpecies } from '../../engine/flora';
import { unitHash } from '../../engine/rng';
import { anyTangent, cross, turn, type Vec3 } from '../../sim/sphere';
import {
  biomeOn,
  planetStands,
  tempOn,
  type PlanetGround,
  type PlanetStand,
} from '../../sim/planetGround';
import { swingAt, warmthNow } from '../../sim/planetSeasons';
import type { World } from '../../sim/world';
import type { PlanetSurface } from '../../sim/planetSurface';
import { useQuality } from '../../ui/settings';
import { disposeLooks, plantLooks } from '../plantField';
import { plantMaterial } from '../plantLook';
import { PINE_TALL, TREE_TALL } from '../ValleyPlants';
import { LOOK } from './GlobeCamera';
import { PICK_EVERY, PICK_MOVE, PLANT_NEAR } from './plantsSeen';
import { PlanetPlants, planetLookAt, plantWarmth } from './planetPlants';
import { tellShown, useSownFlora, type Shown } from '../sown';

/**
 * A role's placed plants as the camera's finder lists them (sown.ts).
 *
 * @param lookOf - Each plant's species.
 * @param at - Each plant's middle (x, y, z each).
 * @param count - How many.
 * @returns The plants.
 */
function shownFrom(
  lookOf: readonly number[],
  at: Float32Array,
  count = lookOf.length,
): Shown[] {
  const out: Shown[] = [];
  for (let i = 0; i < count; i++) {
    out.push({ look: lookOf[i], at: [at[i * 3], at[i * 3 + 1], at[i * 3 + 2]], h: 0 });
  }
  return out;
}

const O = new THREE.Object3D();
const BASIS = new THREE.Matrix4();
const VX = new THREE.Vector3();
const VY = new THREE.Vector3();
const VZ = new THREE.Vector3();

/**
 * A plant's matrix: standing at t on the planet's ground, `rise` bu up its own up, turned
 * t.r about its stem, `h` tall (the grown meshes are one unit tall).
 *
 * @param R - The planet's radius.
 * @param t - The plant.
 * @param rise - How far up its own up.
 * @param h - How tall.
 * @returns The matrix (shared: copy it out).
 */
function placeOn(R: number, t: PlanetStand, rise: number, h: number): THREE.Matrix4 {
  const p: Vec3 = [t.x / R, t.y / R, t.z / R];
  const f = turn(p, anyTangent(p), t.r);
  const x = cross(p, f);
  BASIS.makeBasis(VX.set(x[0], x[1], x[2]), VY.set(p[0], p[1], p[2]), VZ.set(f[0], f[1], f[2]));
  O.quaternion.setFromRotationMatrix(BASIS);
  O.position.set(p[0], p[1], p[2]).multiplyScalar(R + t.h + rise);
  O.scale.setScalar(h);
  O.updateMatrix();
  return O.matrix;
}

/** one role's plants as kept: matrices, middles, reach and ground, and each one's look */
interface Placed {
  lookOf: number[];
  matrices: Float32Array;
  at: Float32Array;
  reach: number[];
  under: number[];
  /** each plant's year's mean temperature (°C) and its own shade */
  warm: number[];
  shade: number[];
}

/**
 * Place one role's plants: each its species (by its ground's warmth and kind), its matrix
 * and middle.
 *
 * @param ground - The planet's ground.
 * @param stands - The plants.
 * @param looks - The role's meshed species.
 * @param species - The role's species, as its looks are.
 * @param role - The role.
 * @param tall - How tall a plant of size 1 stands.
 * @returns The placed plants.
 */
function place(
  ground: PlanetGround,
  stands: readonly PlanetStand[],
  looks: ReturnType<typeof plantLooks>['tree'],
  species: readonly GroundSpecies[],
  role: 'tree' | 'pine',
  tall: number,
): Placed {
  const R = ground.radius;
  const n = stands.length;
  const out: Placed = {
    lookOf: [],
    matrices: new Float32Array(n * 16),
    at: new Float32Array(n * 3),
    reach: [],
    under: [],
    warm: [],
    shade: [],
  };
  stands.forEach((t, i) => {
    const p: Vec3 = [t.x / R, t.y / R, t.z / R];
    const T = tempOn(ground, p);
    const warm = plantWarmth(T);
    const look = planetLookAt(species, ground.seed, role, i, warm, biomeOn(ground, p));
    const h = tall * t.s;
    placeOn(R, t, -0.02 * h, h).toArray(out.matrices, i * 16);
    for (let a = 0; a < 3; a++) out.at[i * 3 + a] = p[a] * (R + t.h + h * 0.5);
    out.lookOf.push(look);
    out.reach.push(h * Math.max(0.55, looks[look]?.meshes.aspect ?? 0.5) * 0.5 + 0.3);
    out.under.push(t.h);
    out.warm.push(T);
    out.shade.push(
      0.88 + 0.24 * unitHash(ground.seed, 0x5eed, i, role === 'tree' ? 1 : 2),
    );
  });
  return out;
}

/** A planet's trees and conifers, of its own species, by what grows where. */
export function Trees({
  ground,
  world,
  tilt,
}: {
  ground: PlanetGround;
  world: World;
  tilt: number;
}): ReactElement {
  const q = useQuality();
  const { trees, pines } = useMemo(() => planetStands(ground), [ground]);
  // (a ground's own species, with any plant the player sowed in one's place)
  const flora = useSownFlora(() => groundFloraOf(ground.seed), [ground.seed], world);
  const looks = useMemo(() => plantLooks(flora, ['tree', 'pine']), [flora]);
  useEffect(() => () => disposeLooks(looks), [looks]);
  // (seen through the air: viewer/airShader.ts)
  const mat = useMemo(
    () => withAir(plantMaterial({ lite: q.plantLite }), 3),
    [q.plantLite],
  );
  useEffect(() => () => mat.dispose(), [mat]);
  const placed = useMemo(
    () => ({
      tree: place(ground, trees, looks.tree, flora.tree, 'tree', TREE_TALL),
      pine: place(ground, pines, looks.pine, flora.pine, 'pine', PINE_TALL),
    }),
    [ground, trees, pines, looks, flora],
  );
  const sets = useMemo(
    () => ({
      tree: new PlanetPlants(
        looks.tree,
        placed.tree.lookOf,
        placed.tree.matrices,
        placed.tree.at,
        mat,
      ),
      pine: new PlanetPlants(
        looks.pine,
        placed.pine.lookOf,
        placed.pine.matrices,
        placed.pine.at,
        mat,
      ),
    }),
    [looks, placed, mat],
  );
  useEffect(
    () => () => {
      sets.tree.dispose();
      sets.pine.dispose();
    },
    [sets],
  );
  // (where each species stands, for the camera sent to look at a sown one)
  useEffect(() => {
    const back = (['tree', 'pine'] as const).map((role) =>
      tellShown(
        `planet-${role}`,
        role,
        () => shownFrom(placed[role].lookOf, placed[role].at),
        flora[role].map((s) => !!s.sown),
      ),
    );
    return () => back.forEach((b) => b());
  }, [placed, flora]);
  const skip = useMemo(
    () => ({ tree: new Uint8Array(trees.length), pine: new Uint8Array(pines.length) }),
    [trees, pines],
  );
  const since = useRef(PICK_EVERY);
  const from = useRef(new THREE.Vector3(1e9, 0, 0));
  const turned = useRef(0);
  useEffect(() => {
    since.current = PICK_EVERY;
    from.current.set(1e9, 0, 0);
    turned.current = 0;
  }, [sets]);

  useFrame((st, dt) => {
    // the seasons, a couple of times a second: leaves turn as the hemisphere cools, and
    // fall in its cold (a jungle's never)
    turned.current -= dt;
    let fresh = false;
    if (turned.current <= 0) {
      turned.current = 0.5;
      const R = ground.radius;
      for (const role of ['tree', 'pine'] as const) {
        const pl = placed[role];
        const list = role === 'tree' ? trees : pines;
        sets[role].tint((i) => {
          const mean = pl.warm[i];
          const y = list[i].y / R;
          const now =
            mean >= 18 ? mean : warmthNow(mean, swingAt(tilt, y), world.time, y);
          return [pl.shade[i], 1 - smoothstep(6, 11, now), 1 - smoothstep(1, 5, now)];
        });
      }
      fresh = true;
    }
    since.current += dt;
    const cam = st.camera.position;
    const still = cam.distanceToSquared(from.current) < PICK_MOVE * PICK_MOVE;
    if (since.current < PICK_EVERY && still && !fresh) return;
    since.current = 0;
    from.current.copy(cam);
    // The trees between the camera and what it looks at are left out, as the valley's
    // follow camera sees through the leaves on its sightline: a crown a few bu off the
    // lens filled the whole view. And those the sea has risen over: drowned, not drawn.
    const sea = (world.surface as Partial<PlanetSurface>).seaLevel?.() ?? 0;
    const ox = cam.x, oy = cam.y, oz = cam.z;
    const [tx, ty, tz] = LOOK.at;
    const dx = tx - ox, dy = ty - oy, dz = tz - oz;
    const L2 = dx * dx + dy * dy + dz * dz || 1;
    for (const role of ['tree', 'pine'] as const) {
      const pl = placed[role], sk = skip[role];
      for (let j = 0; j < sk.length; j++) {
        // the distance from the plant's middle to the sightline (lens to the point looked
        // at)
        const px = pl.at[j * 3] - ox,
          py = pl.at[j * 3 + 1] - oy,
          pz = pl.at[j * 3 + 2] - oz;
        const u = Math.max(0, Math.min(1, (px * dx + py * dy + pz * dz) / L2));
        const ex = px - dx * u, ey = py - dy * u, ez = pz - dz * u;
        const onLine = ex * ex + ey * ey + ez * ez < (pl.reach[j] + 0.6) ** 2;
        sk[j] = onLine || (sea > 0 && pl.under[j] < sea + 0.2) ? 1 : 0;
      }
      sets[role].pick([ox, oy, oz], ground.radius, Math.min(PLANT_NEAR, q.plantNear), sk);
    }
  });
  return (
    <>
      <primitive object={sets.tree.group} />
      <primitive object={sets.pine.group} />
    </>
  );
}

function smoothstep(a: number, b: number, x: number): number {
  const u = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return u * u * (3 - 2 * u);
}
