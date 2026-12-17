/**
 * The plant lab (dev: /?lab=plants): a contact sheet of every plant plan and its
 * mutants.
 *
 * A row for each plan, its founder first, then mutants of it (mutatePlant, a little
 * wilder than a world's own). `small=1` grows the plans as shrubs and ground cover,
 * `far=1` shows the far level of detail, `seed=` draws other founders, `plan=` shows one
 * plan's row alone. Each plant stands in a framed cell of one canvas, drawn with the
 * game's own plant material; the cell's caption gives its triangles near and far.
 * `window.__plantLab.ready` is set once it is drawn.
 */
import { type ReactElement, useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { growPlant } from '../engine/growPlant';
import { mutatePlant } from '../engine/mutatePlant';
import { PLANT_PLAN_IDS, type PlantGenome, type PlantPlanId } from '../engine/plant';
import { PLANT_PLANS, plantFromPlan } from '../engine/plantPlans';
import { plantMeshes } from '../world/plantMesh';
import { plantMaterial } from '../world/plantLook';

/**
 * mutants a little wilder than a world's own, so the sheet shows how far a plan can go
 */
const SHEET_RATES = {
  point: 0.5,
  pointSigma: 0.12,
  structural: 0.55,
  duplication: 0.2,
  macro: 0.06,
};
const COLS = 6;
const CELL = 260;

/** One cell of the sheet. */
interface Cell {
  plan: PlantPlanId;
  label: string;
  genome: PlantGenome;
}

const q = new URLSearchParams(location.search);

/** The plant lab's contact sheet. */
export default function PlantLab(): ReactElement {
  const small = q.get('small') === '1';
  const far = q.get('far') === '1';
  const seed = Number(q.get('seed') ?? 1);
  const only = q.get('plan') as PlantPlanId | null;
  const cells = useMemo(() => {
    const out: Cell[] = [];
    for (const plan of PLANT_PLAN_IDS.filter((p) => !only || p === only)) {
      const g = plantFromPlan(plan, seed, small);
      out.push({ plan, label: PLANT_PLANS[plan].label, genome: g });
      for (let n = 0; n < COLS - 1; n++) {
        out.push({
          plan,
          label: `mutant ${n + 1}`,
          genome: mutatePlant(g, seed * 977 + 13, n, SHEET_RATES),
        });
      }
    }
    return out;
  }, [small, seed, only]);
  const rows = Math.ceil(cells.length / COLS);
  const ref = useRef<HTMLCanvasElement>(null);
  const captions = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const W = COLS * CELL, H = rows * CELL;
    const gl = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      preserveDrawingBuffer: true,
    });
    gl.setPixelRatio(1);
    gl.setSize(W, H, false);
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.setScissorTest(true);
    const scene = new THREE.Scene();
    scene.add(new THREE.HemisphereLight(0xcfe0ff, 0x3a3226, 1.1));
    const sun = new THREE.DirectionalLight(0xfff1d8, 2.2);
    sun.position.set(3, 6, 4);
    scene.add(sun);
    const mat = plantMaterial({ sway: 0 });
    const ground = new THREE.MeshStandardMaterial({ color: 0x3b3a2c, roughness: 1 });
    const disk = new THREE.CircleGeometry(1, 40).rotateX(-Math.PI / 2);
    const made: THREE.BufferGeometry[] = [disk];
    const frames: { at: THREE.Vector3; size: number }[] = [];
    const notes: string[] = [];
    const tris: { near: number; far: number }[] = [];
    cells.forEach((c, i) => {
      const meshes = plantMeshes(growPlant(c.genome), { fruit: true });
      made.push(meshes.near, meshes.far);
      const at = new THREE.Vector3((i % COLS) * 20, 0, Math.floor(i / COLS) * 20);
      const mesh = new THREE.Mesh(far ? meshes.far : meshes.near, mat);
      mesh.position.copy(at);
      scene.add(mesh);
      const d = new THREE.Mesh(disk, ground);
      d.position.copy(at).add(new THREE.Vector3(0, -0.005, 0));
      d.scale.setScalar(Math.max(0.35, meshes.aspect * 1.2));
      scene.add(d);
      frames.push({ at, size: Math.max(1, meshes.aspect * 1.6) });
      tris.push(meshes.tris);
      notes.push(`${meshes.tris.near} / ${meshes.tris.far} tris`);
    });
    const cam = new THREE.PerspectiveCamera(30, 1, 0.05, 200);
    const draw = () => {
      frames.forEach((f, i) => {
        const x = (i % COLS) * CELL,
          y = H - (Math.floor(i / COLS) + 1) * CELL;
        gl.setViewport(x, y, CELL, CELL);
        gl.setScissor(x, y, CELL, CELL);
        gl.setClearColor(i % 2 ? 0x283035 : 0x2c3439);
        gl.clear();
        const look = f.at.clone().add(new THREE.Vector3(0, 0.45, 0));
        const dist = 2.3 * f.size;
        cam.position
          .copy(look)
          .add(new THREE.Vector3(dist * 0.62, dist * 0.32, dist * 0.72));
        cam.lookAt(look);
        cam.updateProjectionMatrix();
        gl.render(scene, cam);
      });
    };
    draw();
    if (captions.current) {
      [...captions.current.children].forEach((el, i) => {
        const t = el.querySelector('i');
        if (t) t.textContent = notes[i] ?? '';
      });
    }
    (window as unknown as { __plantLab: unknown }).__plantLab = {
      ready: true,
      tris,
      cells: cells.length,
    };
    return () => {
      made.forEach((g) => g.dispose());
      mat.dispose();
      ground.dispose();
      gl.dispose();
    };
  }, [cells, rows, far]);

  return (
    <div
      style={{ background: '#1d2326', minHeight: '100vh', padding: 12, color: '#d8e0d0' }}
    >
      <div style={{ font: '600 15px Signika, sans-serif', marginBottom: 8 }}>
        Plant plans and their mutants{small ? ' · shrubs and ground cover' : ''}
        {far ? ' · far level of detail' : ''} · seed {seed}
      </div>
      <div style={{ position: 'relative', width: COLS * CELL, height: rows * CELL }}>
        <canvas
          ref={ref}
          style={{ width: COLS * CELL, height: rows * CELL, display: 'block' }}
        />
        <div
          ref={captions}
          style={{
            position: 'absolute',
            inset: 0,
            display: 'grid',
            gridTemplateColumns: `repeat(${COLS}, ${CELL}px)`,
            gridAutoRows: `${CELL}px`,
            pointerEvents: 'none',
          }}
        >
          {cells.map((c, i) => (
            <div key={i} style={{ font: '12px Asap, sans-serif', padding: '6px 8px' }}>
              <b style={{ color: i % COLS === 0 ? '#f0d690' : '#c8d2c0' }}>{c.label}</b>
              <i
                style={{
                  display: 'block',
                  fontStyle: 'normal',
                  opacity: 0.6,
                  fontSize: 11,
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
