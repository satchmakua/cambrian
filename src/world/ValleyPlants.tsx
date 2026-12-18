/**
 * The valley's grown plants (viewer only): its trees, conifers, fruit bushes and the
 * ferns, reeds and toadstools under them, each of a species of the valley's own flora
 * (engine/flora.ts), drawn from its seed.
 *
 * Where trees and bushes stand, and how big they are, is the simulation's, as before
 * (sim/stands.ts, `world.plants`): a bird roosts in the crown it always did, and a bush
 * holds the fruit the simulation gives it, drawn where its species hangs fruit. Only
 * their looks are grown. The ground cover is the viewer's own, scattered from the seed
 * like the grass.
 */
import { type ReactElement, useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { floraOf, plantDraw, speciesAt, type PlantSpecies } from '../engine/flora';
import { mulberry32 } from '../engine/rng';
import { standsOf } from '../sim/stands';
import { yearLook } from '../sim/seasonLook';
import { biomeAt, heightAt, normalAt, WATER_LEVEL, type Terrain } from '../sim/terrain';
import type { World } from '../sim/world';
import { useQuality } from '../ui/settings';
import { FOLIAGE_CUT, FOLIAGE_TIME, withSightCut } from './foliage';
import { PLANT_SNOW, plantMaterial } from './plantLook';
import {
  disposeLooks,
  plantLooks,
  PlantField,
  type PlantLook,
  type Planted,
} from './plantField';
import { tellShown, useSownFlora, type Shown } from './sown';

/**
 * a tree stands 6 s tall: a bird roosting at sim/stands.ts's perchHeight is in its upper
 * crown
 */
export const TREE_TALL = 6;
/** a conifer stands 4.8 s tall */
export const PINE_TALL = 4.8;
/** a fruit bush stands 1.7 × its size tall */
export const BUSH_TALL = 1.7;
/** past this distance the ground cover is not drawn (bu) */
const UNDER_CUT = 110;

/**
 * The species of `list` that stands at the `i`th plant of its role.
 *
 * @param list - The role's looks.
 * @param seed - The valley's seed.
 * @param role - The role.
 * @param i - The plant's index.
 * @returns Its look's index (0 if the role has none).
 */
function lookAt(
  list: readonly PlantLook[],
  seed: number,
  role: PlantSpecies['role'],
  i: number,
): number {
  return Math.max(
    0,
    speciesAt(
      list.map((l) => l.species),
      plantDraw(seed, role, i),
    ),
  );
}

/**
 * The ground cover: ferns and toadstools in the woods, reeds along the shore.
 *
 * @param terrain - The valley's terrain.
 * @param looks - The ground cover's looks.
 * @param most - How many at most.
 * @returns The plants.
 */
function understory(
  terrain: Terrain,
  looks: readonly PlantLook[],
  most: number,
): Planted[] {
  const rng = mulberry32(terrain.seed ^ 0x5d7e);
  const reeds = looks.flatMap((l, i) => (l.species.plan === 'reed' ? [i] : []));
  const rest = looks.flatMap((l, i) => (l.species.plan === 'reed' ? [] : [i]));
  const out: Planted[] = [];
  for (let k = 0; k < most * 8 && out.length < most; k++) {
    const x = (rng() - 0.5) * terrain.size * 0.97;
    const z = (rng() - 0.5) * terrain.size * 0.97;
    const y = heightAt(terrain, x, z);
    const b = biomeAt(terrain, x, z);
    const u = rng();
    let from: number[];
    if (
      y > WATER_LEVEL - 0.15 &&
      y < WATER_LEVEL + 0.7 &&
      (b === 'sand' || b === 'meadow')
    )
      from = reeds;
    else if (b === 'wood' || (b === 'meadow' && u < 0.04)) from = rest;
    else continue;
    if (from.length === 0 || normalAt(terrain, x, z)[1] < 0.75) continue;
    const pick =
      from[
        Math.max(
          0,
          speciesAt(
            from.map((i) => looks[i].species),
            rng(),
          ),
        )
      ];
    const h = Math.min(3.2, looks[pick].meshes.height * (0.7 + 0.6 * rng()));
    out.push({ x, y, z, h, r: rng() * 6.283, look: pick });
  }
  return out;
}

/**
 * The valley's plant materials: one that keeps the follow camera's sightline clear, and
 * one without the cut for when no creature is followed (a fragment that may be discarded
 * cannot be skipped early behind a nearer leaf, which a weak chip feels in a dense wood).
 *
 * @param sway - How far the plants sway.
 * @param lite - The light form, for a weak chip (plantLook.ts).
 * @returns The two materials.
 */
function usePlantMaterials(
  sway: number,
  lite: boolean,
): { cut: THREE.Material; open: THREE.Material } {
  const mats = useMemo(
    () => ({
      cut: plantMaterial({ cut: true, sway, lite }),
      open: plantMaterial({ sway, lite }),
    }),
    [sway, lite],
  );
  useEffect(
    () => () => {
      mats.cut.dispose();
      mats.open.dispose();
    },
    [mats],
  );
  return mats;
}

/**
 * The material a valley plant wears this frame: with the sightline cut only while it is
 * on.
 *
 * @param mats - The two materials.
 * @returns The one to wear.
 */
function wornNow(mats: { cut: THREE.Material; open: THREE.Material }): THREE.Material {
  return FOLIAGE_CUT.value.w > 0 ? mats.cut : mats.open;
}

/** The valley's trees, conifers and ground cover, of its own species. */
export function ValleyTrees({
  terrain,
  world,
}: {
  terrain: Terrain;
  world?: World;
}): ReactElement {
  const q = useQuality();
  const seed = terrain.seed;
  // (the world's own species, with any plant the player sowed in one's place)
  const flora = useSownFlora(() => floraOf(seed), [seed], world);
  const looks = useMemo(() => plantLooks(flora, ['tree', 'pine', 'under']), [flora]);
  useEffect(() => () => disposeLooks(looks), [looks]);
  const mats = usePlantMaterials(1, q.plantLite);
  const fields = useMemo(() => {
    const mat = mats.open;
    const { trees, pines } = standsOf(terrain);
    const T = trees.map(
      (t, i): Planted => ({
        x: t.x,
        y: t.y,
        z: t.z,
        h: TREE_TALL * t.s,
        r: t.r,
        look: lookAt(looks.tree, seed, 'tree', i),
      }),
    );
    const P = pines.map(
      (t, i): Planted => ({
        x: t.x,
        y: t.y,
        z: t.z,
        h: PINE_TALL * t.s,
        r: t.r,
        look: lookAt(looks.pine, seed, 'pine', i),
      }),
    );
    const shade = { cast: true, receive: true };
    return {
      trees: new PlantField(T, looks.tree, mat, shade),
      pines: new PlantField(P, looks.pine, mat, shade),
      under: new PlantField(
        understory(terrain, looks.under, q.understory),
        looks.under,
        mat,
        { receive: true },
      ),
    };
  }, [terrain, looks, mats, seed, q.understory]);
  useEffect(() => () => Object.values(fields).forEach((f) => f.dispose()), [fields]);
  // (where each species stands, for the camera sent to look at a sown one)
  useEffect(() => {
    const shown = (list: readonly Planted[]) => (): Shown[] =>
      list.map((p) => ({ look: p.look, at: [p.x, p.y, p.z], h: p.h }));
    const sown = (list: readonly PlantLook[]) => list.map((l) => !!l.species.sown);
    const back = [
      tellShown('valley-tree', 'tree', shown(fields.trees.items), sown(looks.tree)),
      tellShown('valley-pine', 'pine', shown(fields.pines.items), sown(looks.pine)),
      tellShown('valley-under', 'under', shown(fields.under.items), sown(looks.under)),
    ];
    return () => back.forEach((b) => b());
  }, [fields, looks]);
  // (dev: a handle for headless checks — the species, the plants, the camera and its
  // controls)
  const three = useThree();
  useEffect(() => {
    if (!import.meta.env.DEV) return;
    (window as unknown as { __valleyPlants?: unknown }).__valleyPlants = {
      looks: Object.fromEntries(
        Object.entries(looks).map(([k, v]) => [
          k,
          v.map((l) => ({
            plan: l.species.plan,
            tris: l.meshes.tris,
            sown: !!l.species.sown,
          })),
        ]),
      ),
      trees: fields.trees.items,
      pines: fields.pines.items,
      under: fields.under.items.length,
      groups: Object.values(fields).map((f) => f.group),
      three,
    };
  }, [looks, fields, three]);

  // the seasons: each plant turns and drops its leaves on its own few days
  const key = useRef(-1);
  useEffect(() => {
    key.current = -1;
  }, [fields]);
  useFrame((st, dt) => {
    FOLIAGE_TIME.value = st.clock.elapsedTime;
    const worn = wornNow(mats);
    Object.values(fields).forEach((f) => f.wear(worn));
    fields.trees.lod(st.camera, q.plantNear, dt);
    fields.pines.lod(st.camera, q.plantNear, dt);
    fields.under.lod(st.camera, q.plantNear * 0.6, dt, UNDER_CUT);
    const time = world?.time ?? 0;
    const k = Math.round(time / 6);
    if (k === key.current) return;
    key.current = k;
    const { turn, bare, snow } = yearLook(time);
    PLANT_SNOW.value = snow;
    const year = (i: number): readonly [number, number, number] => {
      const own = ((i * 13) % 7) / 7;
      return [
        0.88 + 0.24 * (((i * 7) % 11) / 11),
        turn * (0.7 + 0.3 * own),
        bare * (0.8 + 0.2 * own),
      ];
    };
    for (const f of Object.values(fields)) f.tint(year);
  });
  return (
    <>
      <primitive object={fields.trees.group} />
      <primitive object={fields.pines.group} />
      <primitive object={fields.under.group} />
    </>
  );
}

const MAX_FRUIT_PER_BUSH = 8;
/** where fruit hangs on a bush whose species has no fruit of its own */
const FRUIT_SLOTS: [number, number, number][] = Array.from(
  { length: MAX_FRUIT_PER_BUSH },
  (_, i) => {
    const a = i * 2.399;
    const r = 0.32 + (0.12 * ((i * 7) % 3)) / 2;
    return [Math.sin(a) * r, 0.45 + 0.18 * Math.cos(i * 1.7), Math.cos(a) * r];
  },
);

/** The valley's fruit bushes, of its own species, and the fruit each holds. */
export function FruitBushes({ world }: { world: World }): ReactElement {
  const q = useQuality();
  const terrain = world.terrain;
  const seed = terrain.seed;
  const plants = world.plants;
  const flora = useSownFlora(() => floraOf(seed), [seed], world);
  const looks = useMemo(() => plantLooks(flora, ['bush']).bush, [flora]);
  useEffect(
    () => () =>
      looks.forEach((l) => {
        l.meshes.near.dispose();
        l.meshes.far.dispose();
      }),
    [looks],
  );
  const mats = usePlantMaterials(0.5, q.plantLite);
  const items = useMemo(
    () =>
      plants.map((p): Planted => ({
        x: p.x,
        y: heightAt(terrain, p.x, p.z),
        z: p.z,
        h: BUSH_TALL * p.size,
        r: (p.id * 1.37) % 6.28,
        look: lookAt(looks, seed, 'bush', p.id),
      })),
    [plants, terrain, looks, seed],
  );
  const field = useMemo(
    () => new PlantField(items, looks, mats.open, { cast: true, receive: true }),
    [items, looks, mats],
  );
  useEffect(() => () => field.dispose(), [field]);
  useEffect(
    () =>
      tellShown(
        'valley-bush',
        'bush',
        () => items.map((p) => ({ look: p.look, at: [p.x, p.y, p.z], h: p.h })),
        looks.map((l) => !!l.species.sown),
      ),
    [items, looks],
  );

  // (the berries go with their leaves along the follow camera's sightline)
  const berryMat = useMemo(
    () =>
      withSightCut(
        new THREE.MeshStandardMaterial({ roughness: 0.35, emissive: 0x220808 }),
      ),
    [],
  );
  const berry = useMemo(() => new THREE.SphereGeometry(0.16, 6, 5), []);
  useEffect(() => () => {
    berryMat.dispose();
    berry.dispose();
  }, [berryMat, berry]);
  const fruitRef = useRef<THREE.InstancedMesh>(null);

  const key = useRef(-1);
  const timer = useRef(1);
  const o = useMemo(() => new THREE.Object3D(), []);
  useEffect(() => {
    key.current = -1;
  }, [field]);
  useFrame((st, dt) => {
    field.wear(wornNow(mats));
    field.lod(st.camera, q.plantNear, dt);
    const k = Math.round(world.time / 6);
    if (k !== key.current) {
      key.current = k;
      const { turn, bare } = yearLook(world.time);
      field.tint((i) => {
        const own = ((plants[i].id * 13) % 7) / 7;
        return [
          0.88 + 0.24 * (((plants[i].id * 7) % 11) / 11),
          turn * (0.7 + 0.3 * own),
          bare * (0.8 + 0.2 * own),
        ];
      });
    }
    // fruit: as many as each bush holds, where its species hangs them (twice a second;
    // only the fruit that is there is drawn)
    timer.current += dt;
    if (timer.current < 0.5) return;
    timer.current = 0;
    const m = fruitRef.current;
    if (!m) return;
    let n = 0;
    plants.forEach((p, i) => {
      const it = items[i];
      const look = looks[it.look];
      const sites = look?.meshes.fruitSites;
      const ns = sites ? sites.length / 3 : 0;
      const held = Math.min(MAX_FRUIT_PER_BUSH, Math.floor(p.fruit));
      const c = Math.cos(it.r), s = Math.sin(it.r);
      for (let f = 0; f < held; f++) {
        const [fx, fy, fz] =
          ns > 0 && sites
            ? [sites[(f % ns) * 3], sites[(f % ns) * 3 + 1], sites[(f % ns) * 3 + 2]]
            : FRUIT_SLOTS[f];
        // the site turned with the bush (a turn about +Y)
        o.position.set(
          it.x + (fx * c + fz * s) * it.h,
          it.y + fy * it.h,
          it.z + (-fx * s + fz * c) * it.h,
        );
        o.scale.setScalar(0.6 + p.size * 0.3);
        o.updateMatrix();
        m.setMatrixAt(n, o.matrix);
        if (look) m.setColorAt(n, look.fruit);
        n++;
      }
    });
    m.count = n;
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  });

  return (
    <>
      <primitive object={field.group} />
      <instancedMesh
        ref={fruitRef}
        args={[berry, berryMat, Math.max(1, plants.length * MAX_FRUIT_PER_BUSH)]}
        frustumCulled={false}
      />
    </>
  );
}
