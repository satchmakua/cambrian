import { describe, it, expect } from 'vitest';
import * as THREE from 'three';
import { FOLIAGE_CUT } from '../../src/world/foliage';
import { PLANT_SNOW, plantMaterial } from '../../src/world/plantLook';
import { withAir } from '../../src/viewer/airShader';

/**
 * Run a material's onBeforeCompile against three's real shader source for its kind.
 *
 * @param m - The material.
 * @returns The patched shader.
 */
function compiled(m: THREE.Material): {
  uniforms: Record<string, unknown>;
  vertexShader: string;
  fragmentShader: string;
} {
  const lib =
    m instanceof THREE.MeshLambertMaterial
      ? THREE.ShaderLib.lambert
      : THREE.ShaderLib.physical;
  const shader = {
    uniforms: {} as Record<string, unknown>,
    vertexShader: lib.vertexShader,
    fragmentShader: lib.fragmentShader,
  };
  (m.onBeforeCompile as (s: typeof shader) => void)(shader);
  return shader;
}

const braces = (src: string): number =>
  [...src].reduce((n, ch) => n + (ch === '{' ? 1 : ch === '}' ? -1 : 0), 0);

describe('the grown plants’ material', () => {
  const forms = [
    ['full', {}],
    ['light', { lite: true }],
    ['full, with the sightline cut', { cut: true }],
    ['light, with the sightline cut', { cut: true, lite: true }],
  ] as const;

  it.each(forms)('%s: every patch lands and keeps the source balanced', (_, opts) => {
    const m = plantMaterial(opts);
    const s = compiled(m);
    // the wind, the fallen leaf and the instance's (shade, turn, bare)
    expect(s.vertexShader).toContain('attribute vec4 aPlant;');
    expect(s.vertexShader).toContain('if (aPlant.w < vInst.z) transformed = vec3(0.0);');
    expect(s.vertexShader).toContain('vInst = instanceColor;');
    // the autumn, the snow and the plant's own light
    expect(s.fragmentShader).toContain('plantAutumn(vPlant.w)');
    expect(s.fragmentShader).toContain('float lie = uSnow');
    expect(s.fragmentShader).toContain('vPlant.y * 1.7 * breathe');
    expect(s.uniforms.uSnow).toBe(PLANT_SNOW);
    expect(braces(s.vertexShader)).toBe(0);
    expect(braces(s.fragmentShader)).toBe(0);
    m.dispose();
  });

  it('cuts along the sightline only in the material asked to', () => {
    const cut = compiled(plantMaterial({ cut: true }));
    expect(cut.uniforms.uCut).toBe(FOLIAGE_CUT);
    expect(cut.fragmentShader).toContain('if (sightCut(vPlW)) discard;');
    // (a fragment that may be discarded cannot be skipped early behind a nearer leaf)
    const open = compiled(plantMaterial({}));
    expect(open.fragmentShader).not.toContain('discard');
  });

  it('is light for a weak chip: no physical lighting, no leaf cells', () => {
    const lite = plantMaterial({ lite: true });
    expect(lite).toBeInstanceOf(THREE.MeshLambertMaterial);
    const ls = compiled(lite).fragmentShader;
    expect(ls).not.toContain('#define PLANT_CELLS');
    expect(ls).not.toContain('vec2 plantCells(vec3 x)');
    const full = plantMaterial({});
    expect(full).toBeInstanceOf(THREE.MeshStandardMaterial);
    const fs = compiled(full).fragmentShader;
    expect(fs).toContain('#define PLANT_CELLS');
    expect(fs).toContain('vec2 plantCells(vec3 x)');
  });

  it('keys its programs apart, and takes a planet’s air', () => {
    const keys = [{}, { cut: true }, { lite: true }, { cut: true, lite: true }].map((o) =>
      plantMaterial(o).customProgramCacheKey(),
    );
    expect(new Set(keys).size).toBe(keys.length);
    const aired = withAir(plantMaterial({ lite: true }), 3);
    const s = compiled(aired);
    expect(aired.customProgramCacheKey()).toContain('|air3');
    expect(s.vertexShader).toContain('attribute vec4 aPlant;');
    expect(braces(s.vertexShader)).toBe(0);
    expect(braces(s.fragmentShader)).toBe(0);
  });
});
