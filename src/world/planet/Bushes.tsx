/**
 * What grows and lies on a planet's ground, drawn where the simulation has it: each fruit
 * bush, of a species of the planet's own flora (engine/flora.ts) chosen by how warm its
 * ground is, its fruit showing where its species hangs it as it ripens and is eaten; each
 * carcass (shrinking as it is eaten and rots); each egg.
 *
 * Only the bushes the planet's curve doesn't hide are sent to be drawn, the far ones in a coarser shape
 * (plantsSeen.ts).
 */
import { type ReactElement, useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { withAir } from '../../viewer/airShader';
import { groundFloraOf } from '../../engine/flora';
import { unitHash } from '../../engine/rng';
import {
  biomeOn,
  heightOn,
  levelOn,
  tempOn,
  type PlanetGround,
} from '../../sim/planetGround';
import { anyTangent, cross, normalize, turn, type Vec3 } from '../../sim/sphere';
import type { World } from '../../sim/world';
import type { PlanetSurface } from '../../sim/planetSurface';
import { useQuality } from '../../ui/settings';
import { disposeLooks, plantLooks } from '../plantField';
import { plantMaterial } from '../plantLook';
import { BUSH_TALL } from '../ValleyPlants';
import { PICK_EVERY, PICK_MOVE, PLANT_NEAR, pickPlants, picked, sendPicked, type Picked } from './plantsSeen';
import { PlanetPlants, planetLookAt, plantWarmth } from './planetPlants';
import { tellShown, useSownFlora } from '../sown';

const O = new THREE.Object3D();
const BASIS = new THREE.Matrix4();
const VX = new THREE.Vector3();
const VY = new THREE.Vector3();
const VZ = new THREE.Vector3();
const UP = new THREE.Vector3();

/**
 * Set `O` standing at the unit vector p, `rise` bu above its ground (or floating, under the water there),
 * turned `spin` about its up.
 *
 * @param g - The ground.
 * @param p - The unit vector.
 * @param rise - How far above its ground.
 * @param spin - The turn about its up, in radians.
 */
function standOn(g: PlanetGround, p: Vec3, rise: number, spin: number): void {
  const f = turn(p, anyTangent(p), spin);
  const x = cross(p, f);
  BASIS.makeBasis(VX.set(x[0], x[1], x[2]), VY.set(p[0], p[1], p[2]), VZ.set(f[0], f[1], f[2]));
  O.quaternion.setFromRotationMatrix(BASIS);
  O.position.set(p[0], p[1], p[2]).multiplyScalar(g.radius + Math.max(heightOn(g, p), levelOn(g, p) - 0.3) + rise);
}

const MOST_REMAINS = 512;

/**
 * where a world's sea stands now (bu from its own level: the sea-level lever)
 *
 * @param w - The world.
 */
const seaOf = (w: World) => (w.surface as Partial<PlanetSurface>).seaLevel?.() ?? 0;

/** A planet's bushes and their fruit, and its carcasses. */
export function Bushes({ world, ground }: { world: World; ground: PlanetGround }): ReactElement {
  const q = useQuality();
  const plants = world.plants;
  const n = plants.length;
  // (a ground's own species, with any plant the player sowed in one's place)
  const flora = useSownFlora(() => groundFloraOf(ground.seed), [ground.seed], world).bush;
  const looks = useMemo(
    () => plantLooks({ tree: [], pine: [], bush: flora, under: [] }, ['bush']).bush,
    [flora],
  );
  useEffect(
    () => () => disposeLooks({ tree: [], pine: [], bush: looks, under: [] }),
    [looks],
  );
  // (seen through the air: viewer/airShader.ts)
  const bushMat = useMemo(
    () => withAir(plantMaterial({ sway: 0.5, lite: q.plantLite }), 2),
    [q.plantLite],
  );
  useEffect(() => () => bushMat.dispose(), [bushMat]);
  const geos = useMemo(
    () => ({
      berry: new THREE.SphereGeometry(1, 8, 6),
      // (far off, a few pixels across: coarser)
      berryFar: new THREE.SphereGeometry(1, 5, 3),
      carcass: new THREE.SphereGeometry(1, 10, 6),
      egg: new THREE.SphereGeometry(1, 10, 8),
    }),
    [],
  );
  const mats = useMemo(
    () => ({
      // (each seen through the air: viewer/airShader.ts)
      berry: withAir(
        new THREE.MeshStandardMaterial({ roughness: 0.35, emissive: 0x220808 }),
        2,
      ),
      carcass: withAir(new THREE.MeshStandardMaterial({ color: 0x6b4a3a, roughness: 0.85 }), 2),
      egg: withAir(new THREE.MeshStandardMaterial({ color: 0xe8dfc8, roughness: 0.5 }), 2),
    }),
    [],
  );
  useEffect(
    () => () => {
      Object.values(geos).forEach((x) => x.dispose());
      Object.values(mats).forEach((x) => x.dispose());
    },
    [geos, mats],
  );
  const berryRef = useRef<THREE.InstancedMesh>(null);
  const berryFarRef = useRef<THREE.InstancedMesh>(null);
  const carcassRef = useRef<THREE.InstancedMesh>(null);
  const eggRef = useRef<THREE.InstancedMesh>(null);
  // the bushes never move: each one's matrix, colour and middle kept whole (the meshes are sent only those
  // picked), and which the sea has risen over (not drawn)
  const units = useMemo(() => plants.map((p) => normalize([p.x, p.y ?? 0, p.z])), [plants]);
  const kept = useMemo(() => {
    const bush = new Float32Array(n * 16),
      at = new Float32Array(n * 3),
      fruit = new Float32Array(n * 3);
    const lookOf: number[] = [];
    plants.forEach((p, i) => {
      const look = planetLookAt(
        flora,
        ground.seed,
        'bush',
        p.id,
        plantWarmth(tempOn(ground, units[i])),
        biomeOn(ground, units[i]),
      );
      lookOf.push(look);
      const h = BUSH_TALL * p.size;
      standOn(ground, units[i], -0.02 * h, p.id * 2.4);
      O.scale.setScalar(h);
      O.updateMatrix();
      O.matrix.toArray(bush, i * 16);
      O.position
        .addScaledVector(UP.set(units[i][0], units[i][1], units[i][2]), h * 0.5)
        .toArray(at, i * 3);
      (looks[look]?.fruit ?? new THREE.Color(0xc8322e)).toArray(fruit, i * 3);
    });
    return {
      bush,
      at,
      fruit,
      lookOf,
      berry: new Float32Array(n * 16),
      drowned: new Uint8Array(n),
    };
  }, [plants, units, ground, n, looks, flora]);
  const set = useMemo(
    () => new PlanetPlants(looks, kept.lookOf, kept.bush, kept.at, bushMat),
    [looks, kept, bushMat],
  );
  // (where each species stands, for the camera sent to look at a sown one)
  useEffect(
    () =>
      tellShown(
        'planet-bush',
        'bush',
        () =>
          kept.lookOf.map((look, i) => ({
            look,
            at: [kept.at[i * 3], kept.at[i * 3 + 1], kept.at[i * 3 + 2]] as const,
            h: 0,
          })),
        flora.map((s) => !!s.sown),
      ),
    [kept, flora],
  );
  useEffect(() => {
    set.tint((i) => [0.88 + 0.24 * unitHash(ground.seed, 0xb05e, plants[i].id), 0, 0]);
    return () => set.dispose();
  }, [set, ground.seed, plants]);
  const pick = useRef<Picked>(picked(0));
  const placedFor = useRef(0);
  const since = useRef(PICK_EVERY);
  const from = useRef(new THREE.Vector3(1e9, 0, 0));
  const fresh = useRef(true);
  const tick = useRef(0);
  useLayoutEffect(() => {
    pick.current = picked(n);
    placedFor.current = Number.NaN;
    since.current = PICK_EVERY;
    from.current.set(1e9, 0, 0);
    fresh.current = true;
    tick.current = 0;
    // (nothing drawn until the first pick; the fruit given its colours' buffer from the
    // start)
    for (const m of [berryRef.current, berryFarRef.current]) {
      if (!m) continue;
      m.count = 0;
      if (!m.instanceColor) {
        m.instanceColor = new THREE.InstancedBufferAttribute(
          new Float32Array(Math.max(1, n) * 3),
          3,
        );
      }
    }
  }, [kept, set, n]);
  useFrame((st, dt) => {
    // the fruit, a couple of times a second: a cluster where the bush's species hangs its
    // fruit, as big as what is left on it (and the bushes the sea has risen over, as it
    // moves)
    tick.current -= dt;
    if (tick.current <= 0) {
      tick.current = 0.5;
      const sea = seaOf(world);
      if (sea !== placedFor.current) {
        placedFor.current = sea;
        units.forEach((u, i) => {
          kept.drowned[i] = sea > 0 && heightOn(ground, u) < sea ? 1 : 0;
        });
      }
      plants.forEach((p, i) => {
        const ripe = p.max > 0 ? Math.sqrt(Math.max(0, p.fruit) / p.max) : 0;
        const h = BUSH_TALL * p.size;
        const sites = looks[kept.lookOf[i]]?.meshes.fruitSites;
        standOn(ground, units[i], 0, p.id * 2.4);
        if (sites && sites.length >= 3) {
          O.position.add(
            VX.set(sites[0], sites[1], sites[2])
              .multiplyScalar(h)
              .applyQuaternion(O.quaternion),
          );
        } else {
          O.position.addScaledVector(
            UP.set(units[i][0], units[i][1], units[i][2]),
            h * 0.6,
          );
        }
        O.scale.setScalar(Math.max(1e-3, p.size * 0.3 * ripe));
        O.updateMatrix();
        O.matrix.toArray(kept.berry, i * 16);
      });
      fresh.current = true;
    }
    // the pick: a few times a second, at once when the camera has moved a good way or the fruit changed
    since.current += dt;
    const cam = st.camera.position;
    if (fresh.current || since.current >= PICK_EVERY || cam.distanceToSquared(from.current) >= PICK_MOVE * PICK_MOVE) {
      since.current = 0;
      from.current.copy(cam);
      const pk = pick.current;
      const near = Math.min(PLANT_NEAR, q.plantNear);
      const moved = pickPlants(
        [cam.x, cam.y, cam.z],
        kept.at,
        ground.radius,
        near,
        kept.drowned,
        pk,
      );
      if (moved || fresh.current) {
        sendPicked(berryRef.current, kept.berry, kept.fruit, [[pk.near, pk.nNear]]);
        sendPicked(berryFarRef.current, kept.berry, kept.fruit, [[pk.far, pk.nFar]]);
      }
      set.pick([cam.x, cam.y, cam.z], ground.radius, near, kept.drowned);
      fresh.current = false;
    }
    // the remains, every frame (there are few)
    const k = carcassRef.current, e = eggRef.current;
    if (k) {
      let n = 0;
      for (const c of world.corpses) {
        if (n >= MOST_REMAINS) break;
        const left = c.maxMeat > 0 ? Math.max(0.3, c.meat / c.maxMeat) : 1;
        const size = 0.5 * (0.4 + 0.6 * c.growth) * Math.cbrt(Math.max(1, c.maxMeat) / 30);
        standOn(ground, normalize([c.x, c.y, c.z]), size * 0.2, c.id);
        O.scale.set(size * 0.6 * left, size * 0.35 * left, size);
        O.updateMatrix();
        k.setMatrixAt(n++, O.matrix);
      }
      k.count = n;
      k.instanceMatrix.needsUpdate = true;
    }
    if (e) {
      let n = 0;
      for (const egg of world.eggs) {
        if (n >= MOST_REMAINS) break;
        standOn(ground, normalize([egg.x, egg.y, egg.z]), 0.12, egg.id);
        O.scale.set(0.16, 0.2, 0.16);
        O.updateMatrix();
        e.setMatrixAt(n++, O.matrix);
      }
      e.count = n;
      e.instanceMatrix.needsUpdate = true;
    }
  });
  return (
    <>
      <primitive object={set.group} />
      <instancedMesh ref={berryRef} args={[geos.berry, mats.berry, Math.max(1, n)]} frustumCulled={false} />
      <instancedMesh ref={berryFarRef} args={[geos.berryFar, mats.berry, Math.max(1, n)]} frustumCulled={false} />
      <instancedMesh ref={carcassRef} args={[geos.carcass, mats.carcass, MOST_REMAINS]} count={0} frustumCulled={false} />
      <instancedMesh ref={eggRef} args={[geos.egg, mats.egg, MOST_REMAINS]} count={0} frustumCulled={false} />
    </>
  );
}
