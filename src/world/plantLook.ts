/**
 * The material grown plants are drawn with (plantMesh.ts's meshes), in the valley and on
 * a planet.
 *
 * A MeshStandardMaterial patched in onBeforeCompile, reading each vertex's colour and
 * `aPlant` (leafy, glow, gloss, drop) and each instance's colour, which here is not a
 * colour but three numbers: (shade, turn, bare) — the plant's own lightness, how far
 * its leaves have turned for the autumn, and how far they have fallen.
 *   - wind: the plant sways, more toward its top, each on its own phase; leaves flutter;
 *   - the year: a deciduous plant's leaves take their autumn colours as `turn` rises, and
 *     fall, each on its own day, as `bare` does (a fallen leaf folds to nothing); snow
 *     lies on whatever faces up (`PLANT_SNOW`);
 *   - leaves are lit through from behind at grazing angles; glass is glossy with a bright
 *     rim; glowing parts give light of their own, breathing slowly;
 *   - in the valley, the follow camera's sightline is kept clear (`cut`);
 *   - for a weak graphics chip (`lite`), a MeshLambertMaterial with the same patches but
 *     no gloss and no leaf cells: on a Radeon 610M the physical model cost a dense wood
 *     10–15 frames a second.
 */
import * as THREE from 'three';
import { FOLIAGE_CUT, FOLIAGE_TIME, SIGHT_CUT_GLSL } from './foliage';

/** how much snow lies on the plants' upper faces (0…1; the valley's winter) */
export const PLANT_SNOW = { value: 0 };

/** Options for a plant material. */
export interface PlantLookOptions {
  /** keep the follow camera's sightline clear (the valley) */
  cut?: boolean;
  /** how far it sways */
  sway?: number;
  /**
   * the light form for a weak graphics chip: lit without the physical model (no gloss),
   * and a crown's mass without its leaf cells
   */
  lite?: boolean;
}

/**
 * A linear colour as GLSL, from an sRGB hex.
 *
 * @param hex - The colour.
 * @returns A vec3 literal.
 */
function lin(hex: number): string {
  const c = new THREE.Color(hex);
  return `vec3(${c.r.toFixed(4)}, ${c.g.toFixed(4)}, ${c.b.toFixed(4)})`;
}

/**
 * a crown's mass in leaf-sized cells, each its own shade with dark gaps between (8 taps)
 */
const CELLS_GLSL = `
vec3 plantHash(vec3 p) {
  p = vec3(
    dot(p, vec3(127.1, 311.7, 74.7)),
    dot(p, vec3(269.5, 183.3, 246.1)),
    dot(p, vec3(113.5, 271.9, 124.6))
  );
  return fract(sin(p) * 43758.5453);
}
vec3 gPlantCell;
vec2 plantCells(vec3 x) {
  vec3 i = floor(x), f = fract(x);
  vec3 o0 = step(0.5, f) - 1.0;
  float d1 = 8.0, d2 = 8.0;
  for (int k = 0; k < 8; k++) {
    vec3 g = o0 + vec3(float(k & 1), float((k >> 1) & 1), float(k >> 2));
    vec3 h = plantHash(i + g);
    vec3 r = g + h - f;
    float d = dot(r, r);
    if (d < d1) { d2 = d1; d1 = d; gPlantCell = h; } else if (d < d2) d2 = d;
  }
  return vec2(sqrt(d1), sqrt(d2));
}
`;

const AUTUMN_GLSL = `
vec3 plantAutumn(float k) {
  float a = fract(k * 7.31), b = fract(k * 3.7);
  vec3 c = mix(${lin(0xd9822b)}, ${lin(0xc4422b)}, a);
  return mix(c, ${lin(0xe0b23a)}, step(0.62, b));
}
`;

/**
 * The plants' material.
 *
 * @param opts - Options.
 * @returns The material.
 */
export function plantMaterial(
  opts: PlantLookOptions = {},
): THREE.MeshStandardMaterial | THREE.MeshLambertMaterial {
  const cut = !!opts.cut;
  const sway = opts.sway ?? 1;
  const lite = !!opts.lite;
  const cells = !lite;
  const m = lite
    ? new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide })
    : new THREE.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.84,
        metalness: 0,
        side: THREE.DoubleSide,
      });
  m.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = FOLIAGE_TIME;
    shader.uniforms.uSnow = PLANT_SNOW;
    shader.uniforms.uSway = { value: sway };
    if (cut) shader.uniforms.uCut = FOLIAGE_CUT;
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        attribute vec4 aPlant;
        uniform float uTime;
        uniform float uSway;
        varying vec4 vPlant;
        varying vec3 vInst;
        varying vec3 vPlW;
        varying vec3 vPlN;`,
      )
      .replace(
        '#include <color_vertex>',
        `#ifdef USE_COLOR
          vColor = color.rgb;
        #endif
        #ifdef USE_INSTANCING_COLOR
          vInst = instanceColor;
        #else
          vInst = vec3(1.0, 0.0, 0.0);
        #endif
        vPlant = aPlant;`,
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        {
          vec3 root = vec3(0.0);
          #ifdef USE_INSTANCING
            root = instanceMatrix[3].xyz;
          #endif
          float ph = root.x * 0.21 + root.z * 0.17;
          float h = max(position.y, 0.0);
          float k = h * h * uSway;
          float w = sin(uTime * 1.1 + ph) * 0.6 + sin(uTime * 2.7 + ph * 1.7) * 0.25;
          transformed.x += w * 0.03 * k;
          transformed.z += cos(uTime * 0.9 + ph) * 0.02 * k;
          float flutter = sin(uTime * 3.3 + position.x * 41.0 + position.z * 37.0 + ph);
          transformed += objectNormal * aPlant.x * flutter * 0.0035 * uSway;
          // a fallen leaf folds to nothing: every corner of it to one point
          if (aPlant.w < vInst.z) transformed = vec3(0.0);
        }`,
      )
      .replace(
        '#include <worldpos_vertex>',
        `#include <worldpos_vertex>
        {
          vec4 wp = vec4(transformed, 1.0);
          vec3 nw = objectNormal;
          #ifdef USE_INSTANCING
            wp = instanceMatrix * wp;
            nw = mat3(instanceMatrix) * nw;
          #endif
          vPlW = (modelMatrix * wp).xyz;
          vPlN = normalize(mat3(modelMatrix) * nw);
        }`,
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `${cells ? '#define PLANT_CELLS' : ''}
        #include <common>
        uniform float uTime;
        uniform float uSnow;
        varying vec4 vPlant;
        varying vec3 vInst;
        varying vec3 vPlW;
        varying vec3 vPlN;
        ${AUTUMN_GLSL}
        ${cells ? CELLS_GLSL : ''}
        vec3 gPlantTilt = vec3(0.0);
        ${cut ? SIGHT_CUT_GLSL : ''}`,
      )
      .replace(
        '#include <clipping_planes_fragment>',
        `#include <clipping_planes_fragment>
        ${cut ? 'if (sightCut(vPlW)) discard;' : ''}`,
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        {
          float leafy = vPlant.x;
          // the autumn, on a deciduous plant's leaves (a drop of 2 never falls:
          // evergreen)
          float turn = clamp(vInst.y, 0.0, 1.0) * step(0.5, leafy) * step(vPlant.w, 1.5);
          diffuseColor.rgb = mix(diffuseColor.rgb, plantAutumn(vPlant.w) * 0.7, turn);
          diffuseColor.rgb *= vInst.x;
          // a crown's mass, in leaves: cells each their own shade, dark between, fading
          // far off
          float mass = step(0.6, leafy) * step(leafy, 0.9);
          #ifdef PLANT_CELLS
          if (mass > 0.5) {
            vec3 q = vPlW * 6.0;
            float fw = length(fwidth(q));
            vec2 F = plantCells(q);
            float near = 1.0 - smoothstep(0.35, 0.9, fw);
            float gap = mix(0.74, 1.0, smoothstep(0.0, 0.1 + fw, F.y - F.x));
            diffuseColor.rgb *= mix(0.9, gap * (0.8 + 0.4 * gPlantCell.y), near);
            gPlantTilt = (gPlantCell - 0.5) * 0.5 * near;
          }
          #else
          diffuseColor.rgb *= mix(1.0, 0.9, mass);
          #endif
          // snow on what faces up
          float lie = uSnow * smoothstep(0.25, 0.85, vPlN.y);
          diffuseColor.rgb = mix(diffuseColor.rgb, ${lin(0xdfe4ea)}, lie * 0.8);
        }`,
      )
      .replace(
        '#include <normal_fragment_maps>',
        `#include <normal_fragment_maps>
        normal = normalize(normal + gPlantTilt);`,
      )
      .replace(
        '#include <roughnessmap_fragment>',
        `#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, 0.1, vPlant.z);`,
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
        {
          float ndv = abs(dot(normalize(vNormal), normalize(vViewPosition)));
          float rim = pow(1.0 - ndv, 2.2);
          // leaves lit through from behind
          totalEmissiveRadiance +=
            diffuseColor.rgb * vec3(0.55, 0.7, 0.25) * rim * 0.3 * vPlant.x;
          // glass: a cold bright rim
          totalEmissiveRadiance +=
            ${lin(0xb8d4f0)} * pow(1.0 - ndv, 3.0) * vPlant.z * 0.45;
          // its own light, breathing slowly
          float breathe = 0.78 + 0.22 * sin(uTime * 0.9 + vPlW.x * 0.3 + vPlW.z * 0.23);
          totalEmissiveRadiance += diffuseColor.rgb * vPlant.y * 1.7 * breathe;
        }`,
      );
  };
  m.customProgramCacheKey = () => `plant${cut ? '|cut' : ''}${cells ? '|cells' : ''}`;
  return m;
}
