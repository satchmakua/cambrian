/**
 * The breeder stage's post-processing, from three's own passes: the scene drawn into a
 * multisampled half-float target; at High, shading in the creases (GTAOPass); bloom on
 * what is brighter than white (a glowing eye, a wet glint: UnrealBloomPass with a high
 * threshold); the tone mapping and the screen's colour space (OutputPass); then the set's
 * grade, in display terms, with a dither against banding. Off at Low (stageLook.ts
 * PostLevel): there the set and its lights are all.
 *
 * Built before it is needed. On mount the chain is drawn once, off screen, so that every
 * program it uses is asked for (where the browser builds programs off the page's thread a
 * draw whose program is still building is skipped — programs.ts guardDraws — and nothing
 * waits); `onReady` is told once they are all built. Until then nothing is drawn: the
 * canvas keeps its last picture. The creature's own programs are built only for the
 * target it is drawn into here: while the chain is in place, whatever compiles on its
 * renderer compiles with that target bound.
 */
import { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import type { Pass } from 'three/examples/jsm/postprocessing/Pass.js';
import { heldDraws, pinPrograms, shadersSettled } from './programs';
import type { PostLevel, SetLook } from './stageLook';

/**
 * Crease shading that leaves out what has no surface to shade: the sky, the specks, the
 * shadow laid on the ground, anything see-through. Points and lines are left out by the
 * pass itself. (A coat's pile is drawn in that pass without its own shader, so it lies on
 * the skin and adds nothing.)
 */
class StageGTAOPass extends GTAOPass {
  overrideVisibility(): void {
    super.overrideVisibility();
    this.scene.traverse((o) => {
      const m = (o as THREE.Mesh).material as
        | THREE.Material
        | THREE.Material[]
        | undefined;
      const seeThrough = Array.isArray(m)
        ? m.some((x) => x.transparent)
        : !!m?.transparent;
      if (o.userData.noAO || seeThrough) o.visible = false;
    });
  }
}

// The grade: a raw shader, so its program is the same whether it draws to the screen or
// to a target.
const GRADE_VERT = /* glsl */ `
precision highp float;
attribute vec3 position;
attribute vec2 uv;
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const GRADE_FRAG = /* glsl */ `
precision highp float;
uniform sampler2D tDiffuse;
uniform vec3 uShadows;
uniform vec3 uHighlights;
uniform float uSaturation;
uniform float uContrast;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tDiffuse, vUv).rgb;
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c *= mix(uShadows, uHighlights, smoothstep(0.05, 0.75, l));
  c = mix(vec3(l), c, uSaturation);
  c = (c - 0.5) * uContrast + 0.5;
  float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  c += (grain - 0.5) / 255.0;
  gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
}`;

interface Chain {
  composer: EffectComposer;
  passes: Pass[];
}

function chainOf(
  gl: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.Camera,
  level: PostLevel,
  look: SetLook,
  size: number,
): Chain {
  const target = new THREE.WebGLRenderTarget(1, 1, {
    type: THREE.HalfFloatType,
    samples: 4,
  });
  const composer = new EffectComposer(gl, target);
  const passes: Pass[] = [new RenderPass(scene, camera)];
  if (level === 'full') {
    const ao = new StageGTAOPass(scene, camera, 1, 1);
    // (in the creature's own units: a crease is a fraction of the body, whatever its
    // size)
    ao.updateGtaoMaterial({
      radius: size * 0.16,
      distanceExponent: 1.4,
      thickness: size * 0.12,
      scale: 1,
      samples: 12,
    });
    ao.updatePdMaterial({
      lumaPhi: 10,
      depthPhi: 2,
      normalPhi: 3,
      radius: 6,
      rings: 2,
      samples: 12,
    });
    ao.blendIntensity = 0.85;
    passes.push(ao);
  }
  const { strength, radius, threshold } = look.bloom;
  passes.push(new UnrealBloomPass(new THREE.Vector2(1, 1), strength, radius, threshold));
  passes.push(new OutputPass());
  const grade = new THREE.RawShaderMaterial({
    vertexShader: GRADE_VERT,
    fragmentShader: GRADE_FRAG,
    uniforms: {
      tDiffuse: { value: null },
      uShadows: { value: new THREE.Vector3(...look.grade.shadows) },
      uHighlights: { value: new THREE.Vector3(...look.grade.highlights) },
      uSaturation: { value: look.grade.saturation },
      uContrast: { value: look.grade.contrast },
    },
    depthTest: false,
    depthWrite: false,
  });
  passes.push(new ShaderPass(grade));
  for (const p of passes) composer.addPass(p);
  return { composer, passes };
}

/**
 * The post-processing's props: how much, the set's look (its bloom and grade), the
 * creature's size, and who to tell.
 */
export interface StagePostProps {
  level: Exclude<PostLevel, 'off'>;
  look: SetLook;
  size: number;
  /**
   * told true once every program of the chain is built (and false while it is being built
   * again)
   */
  onReady: (ready: boolean) => void;
}

/**
 * Draws the stage through its post-processing chain (in place of the canvas's own draw)
 * once the chain is built.
 */
export function StagePost({ level, look, size, onReady }: StagePostProps): null {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  const camera = useThree((s) => s.camera);
  const width = useThree((s) => s.size.width);
  const height = useThree((s) => s.size.height);
  const dpr = useThree((s) => s.viewport.dpr);
  const chain = useMemo(
    () => chainOf(gl, scene, camera, level, look, size),
    [gl, scene, camera, level, look, size],
  );
  const [ready, setReady] = useState(false);

  useLayoutEffect(() => {
    chain.composer.setPixelRatio(dpr);
    chain.composer.setSize(width, height);
  }, [chain, width, height, dpr]);

  // Every program asked for on this renderer while the chain is in place is built for the
  // target the scene is drawn into here. (three keys a program by the bound target's tone
  // mapping and colour space, and the stage's warm-up and the draw guard ask between
  // frames, with none bound: each of the creature's programs was built twice, once for
  // the screen that nothing here draws to — on Direct3D a furred creature's four fur
  // programs, 7 s more.)
  useLayoutEffect(() => {
    const own = gl.compile;
    gl.compile = (s, c, t) => {
      const was = gl.getRenderTarget();
      const face = gl.getActiveCubeFace();
      const mip = gl.getActiveMipmapLevel();
      gl.setRenderTarget(chain.composer.readBuffer);
      try {
        return own.call(gl, s, c, t);
      } finally {
        gl.setRenderTarget(was, face, mip);
      }
    };
    return () => {
      gl.compile = own;
    };
  }, [gl, chain]);

  useEffect(() => {
    let on = true;
    setReady(false);
    onReady(false);
    const { composer } = chain;
    // drawn once off screen: every program asked for; then again once they are built,
    // until a draw holds nothing back
    const trial = (): number => {
      const held = heldDraws(gl);
      composer.renderToScreen = false;
      try {
        composer.render(0);
      } finally {
        composer.renderToScreen = true;
        gl.setRenderTarget(null);
      }
      pinPrograms(gl);
      return heldDraws(gl) - held;
    };
    const raf = requestAnimationFrame(async () => {
      for (let i = 0; on && i < 6; i++) {
        if (trial() === 0) break;
        await shadersSettled(gl);
      }
      if (!on) return;
      setReady(true);
      onReady(true);
    });
    return () => {
      on = false;
      cancelAnimationFrame(raf);
    };
    // (onReady is the stage's own setter: stable)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chain, gl]);

  useEffect(
    () => () => {
      for (const p of chain.passes) p.dispose();
      chain.composer.dispose();
    },
    [chain],
  );

  // (taking over the canvas's draw; until the chain is built the last picture stays as it
  // was)
  useFrame((_, dt) => {
    if (ready) chain.composer.render(dt);
  }, 1);
  return null;
}
