/**
 * Foliage: the sightline cut every leafy thing shares, the wind's clock, and the leafy
 * crown material.
 *
 * The cut keeps the follow camera's view of its creature clear: leaves on the sightline
 * are left out, in a tunnel that widens toward the creature (`FOLIAGE_CUT`,
 * `SIGHT_CUT_GLSL`, `withSightCut`). The grown plants (plantLook.ts) and the fruit
 * bushes' berries use it.
 *
 * The crown material (a MeshStandardMaterial patched in onBeforeCompile; instance colour
 * carries each tree's own green and the season's tint):
 *   - leaf clusters: a world-space voronoi of leaf cells, each its own shade, with dark
 *     gaps between them (anti-aliased: the pattern fades to its mean once a cell nears a
 *     pixel);
 *   - self-shadow: darker toward the underside and the core of the crown;
 *   - translucency: a soft yellow-green glow at grazing angles, as leaves lit from behind;
 *   - wind: the crown sways, more toward its top, each tree on its own phase.
 */
import * as THREE from 'three';

export const FOLIAGE_TIME = { value: 0 };

/**
 * The line of sight kept clear through the leaves: the followed creature's centre (xyz) and how wide
 * a hole to cut (w; 0 = none). Leaves between the camera and that point are dissolved in a soft
 * dithered tunnel, so a creature walking behind a bush or under a crown stays in view. (The follow
 * camera kept ending up behind foliage, the animal you were watching hidden by a wall of leaves.)
 */
export const FOLIAGE_CUT = { value: new THREE.Vector4(0, 0, 0, 0) };

/**
 * GLSL: true where a fragment at world position `w` lies in the see-through tunnel (needs uCut). Leaves
 * within uCut.w of the sightline from the camera to the followed creature, in front of it, are cut —
 * the tunnel widening toward the creature — with an ordered (Bayer) dither across a thin soft edge,
 * which reads as a clean fade where a random per-pixel dither left a speckle of stray leaf pixels.
 */
export const SIGHT_CUT_GLSL = `
uniform vec4 uCut;
float bayer4(vec2 p) {
  vec2 q = mod(floor(p), 4.0);
  int i = int(q.x) + int(q.y) * 4;
  // the 4×4 Bayer matrix, row-major, as thresholds in (0, 1)
  float m[16] = float[16](0.0, 8.0, 2.0, 10.0, 12.0, 4.0, 14.0, 6.0, 3.0, 11.0, 1.0, 9.0, 15.0, 7.0, 13.0, 5.0);
  return (m[i] + 0.5) / 16.0;
}
bool sightCut(vec3 w) {
  if (uCut.w <= 0.0) return false;
  vec3 seg = uCut.xyz - cameraPosition;
  float len2 = max(dot(seg, seg), 1e-4);
  float t = dot(w - cameraPosition, seg) / len2;
  if (t <= 0.0 || t >= 0.97) return false;
  float d = length(w - (cameraPosition + seg * t));
  float r = uCut.w * mix(0.6, 1.0, t);
  float keep = smoothstep(r * 0.8, r, d);
  return keep < bayer4(gl_FragCoord.xy);
}
`;

/**
 * Let a plain (instanced) material be seen through along the follow camera's sightline too (tree trunks).
 *
 * @param m - The material.
 * @returns The material.
 */
export function withSightCut(m: THREE.Material): THREE.Material {
  m.onBeforeCompile = (shader) => {
    shader.uniforms.uCut = FOLIAGE_CUT;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vCutW;')
      .replace(
        '#include <worldpos_vertex>',
        `#include <worldpos_vertex>
        {
          vec4 wp = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            wp = instanceMatrix * wp;
          #endif
          vCutW = (modelMatrix * wp).xyz;
        }`,
      );
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vCutW;\n' + SIGHT_CUT_GLSL)
      .replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif (sightCut(vCutW)) discard;');
  };
  return m;
}

/**
 * The leafy material. `leaf` sets the leaf-cell size (cells per bu): broadleaf ~3, needles ~7.
 *
 * @param leaf - The leaf cells per bu.
 * @param sway - How far it sways.
 * @returns The material.
 */
export function foliageMaterial(leaf = 3, sway = 1): THREE.MeshStandardMaterial {
  const m = new THREE.MeshStandardMaterial({ roughness: 0.82, metalness: 0 });
  m.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = FOLIAGE_TIME;
    shader.uniforms.uCut = FOLIAGE_CUT;
    shader.uniforms.uLeaf = { value: leaf };
    shader.uniforms.uSway = { value: sway };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uTime;\nuniform float uSway;\nvarying vec3 vFolW;\nvarying vec3 vFolL;')
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vFolL = position;
        {
          // wind: the crown sways, more toward its top; each instance on its own phase
          vec3 base = vec3(0.0);
          #ifdef USE_INSTANCING
            base = instanceMatrix[3].xyz;
          #endif
          float ph = base.x * 0.21 + base.z * 0.17;
          float h = clamp(position.y * 0.5 + 0.5, 0.0, 1.5);
          float w = sin(uTime * 1.1 + ph) * 0.6 + sin(uTime * 2.7 + ph * 1.7) * 0.25;
          transformed.x += w * 0.05 * h * uSway;
          transformed.z += cos(uTime * 0.9 + ph) * 0.03 * h * uSway;
        }`,
      )
      .replace(
        '#include <worldpos_vertex>',
        `#include <worldpos_vertex>
        {
          vec4 wp = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            wp = instanceMatrix * wp;
          #endif
          vFolW = (modelMatrix * wp).xyz;
        }`,
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uLeaf;
        varying vec3 vFolW;
        ${SIGHT_CUT_GLSL}
        varying vec3 vFolL;
        vec3 fHash3(vec3 p) {
          p = vec3(dot(p, vec3(127.1, 311.7, 74.7)), dot(p, vec3(269.5, 183.3, 246.1)), dot(p, vec3(113.5, 271.9, 124.6)));
          return fract(sin(p) * 43758.5453);
        }
        vec3 gLeafTilt = vec3(0.0);
        float gLeafAmt = 0.0;
        // (F1, F2) of a voronoi; the nearest cell's hash in gCell
        vec3 gCell;
        vec2 fVoronoi(vec3 x) {
          vec3 i = floor(x), f = fract(x);
          float d1 = 8.0, d2 = 8.0;
          for (int k = 0; k < 27; k++) {
            vec3 g = vec3(float(k % 3) - 1.0, float((k / 3) % 3) - 1.0, float(k / 9) - 1.0);
            vec3 o = fHash3(i + g);
            vec3 r = g + o - f;
            float d = dot(r, r);
            if (d < d1) { d2 = d1; d1 = d; gCell = o; } else if (d < d2) d2 = d;
          }
          return vec2(sqrt(d1), sqrt(d2));
        }
        float fNoise(vec3 p) {
          vec3 i = floor(p), f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          float a = fHash3(i).x, b = fHash3(i + vec3(1, 0, 0)).x, c = fHash3(i + vec3(0, 1, 0)).x, d = fHash3(i + vec3(1, 1, 0)).x;
          float e = fHash3(i + vec3(0, 0, 1)).x, g = fHash3(i + vec3(1, 0, 1)).x, h = fHash3(i + vec3(0, 1, 1)).x, k = fHash3(i + vec3(1, 1, 1)).x;
          return mix(mix(mix(a, b, f.x), mix(c, d, f.x), f.y), mix(mix(e, g, f.x), mix(h, k, f.x), f.y), f.z);
        }`,
      )
      .replace(
        '#include <clipping_planes_fragment>',
        `#include <clipping_planes_fragment>
        if (sightCut(vFolW)) discard;`,
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        {
          vec3 q = vFolW * uLeaf;
          float fw = length(fwidth(q));
          vec2 F = fVoronoi(q);
          // small leaves, each its own shade, a faint shadow where they overlap; up close each tilts
          // the normal its own way, so the crown glints leaf by leaf
          float near = 1.0 - smoothstep(0.3, 0.85, fw);
          float gap = mix(0.78, 1.0, smoothstep(0.0, 0.1 + fw, F.y - F.x));
          float shade = 0.86 + 0.28 * gCell.y;
          diffuseColor.rgb *= mix(0.95, gap * shade, near);
          gLeafTilt = (gCell - 0.5) * 2.0;
          gLeafAmt = near;
          // larger clumps of leaves: soft lighter and darker masses
          float clump = fNoise(vFolW * 0.9) * 0.65 + fNoise(vFolW * 2.1) * 0.35;
          diffuseColor.rgb *= 0.78 + 0.42 * clump;
          // self-shadow: the underside and the core of the crown are darker
          float under = smoothstep(-1.1, 0.7, vFolL.y);
          diffuseColor.rgb *= mix(0.48, 1.05, under);
        }`,
      )
      .replace(
        '#include <normal_fragment_maps>',
        `#include <normal_fragment_maps>
        normal = normalize(normal + gLeafTilt * 0.38 * gLeafAmt);`,
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
        {
          // leaves lit through from behind: a soft warm-green glow at grazing angles
          float ndv = abs(dot(normalize(vNormal), normalize(vViewPosition)));
          totalEmissiveRadiance += diffuseColor.rgb * vec3(0.55, 0.7, 0.25) * pow(1.0 - ndv, 2.2) * 0.35;
        }`,
      );
  };
  return m;
}
