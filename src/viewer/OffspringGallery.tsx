/**
 * The breeder gallery (DESIGN §7): a 3×3 grid of mutant offspring of the current
 * parent. Click one → it becomes the next parent. This is the feel-good core loop.
 */
import { type ReactElement, useCallback, useEffect, useRef, type RefObject } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OffspringThumb } from './OffspringThumb';
import { KeepPrograms } from './programs';
import type { Genome } from '../engine/genome';
import { TIERS, tierOfBody } from '../sim/rarity';
import { bodyOf } from '../sim/model';
import { gainAndLoss, statsOfBody } from '../sim/stats';
import { usePeek } from '../ui/peek';
import { dprOf, useQuality } from '../ui/settings';
import { Icon } from '../ui/menu/icons';

interface Props {
  offspring: Genome[];
  /** the creature they are the young of: what each one's gain and loss are told against */
  parent: Genome;
  generation: number;
  onPick: (child: Genome) => void;
  onReroll: () => void;
  /**
   * how many of the litter are on screen in their skins, of how many (the loading screen waits for
   * them all)
   */
  onProgress?: (drawn: number, total: number) => void;
}

/** The breeder's litter: nine thumbnails on one canvas, each a click to pick as the next parent. */
export function OffspringGallery({ offspring, parent, generation, onPick, onReroll, onProgress }: Props): ReactElement {
  const body = useRef<HTMLDivElement>(null);
  const quality = useQuality();
  // the nine buttons; each thumbnail's scene draws itself into its button's rectangle of the canvas
  const slots = useRef<(HTMLElement | null)[]>([]);
  // the seed each slot last showed in its skin
  const skinned = useRef<number[]>([]);
  const litter = useRef(offspring);
  litter.current = offspring;
  const progress = useRef(onProgress);
  progress.current = onProgress;
  const tell = useCallback(() => {
    const l = litter.current;
    progress.current?.(l.filter((g, i) => skinned.current[i] === g.seed).length, l.length);
  }, []);
  // (a new litter starts the count again)
  useEffect(tell, [offspring, tell]);
  const onDrawn = useCallback(
    (slot: number, seed: number, skin: boolean) => {
      const was = skinned.current[slot];
      skinned.current[slot] = skin ? seed : -1;
      if (skinned.current[slot] !== was) tell();
    },
    [tell],
  );
  const look = usePeek((s) => s.look);
  const own = statsOfBody(bodyOf(parent).phenotype);
  return (
    <div className="gallery-body" ref={body} data-guide="litter">
      <div className="gallery-head">
        <span>
          Generation {generation} → {generation + 1}
        </span>
        <button className="reroll" onClick={onReroll} title="new litter from the same parent">
          <Icon name="again" /> new litter
        </button>
      </div>
      <p className="gallery-hint">Pick the offspring you like: it becomes the next parent. Under each, its biggest gain and loss.</p>
      <div className="grid">
        {/* Stable key by slot — the 9 buttons and their scenes persist and just swap contents */}
        {offspring.map((g, i) => {
          // (framed in its grade from Scarce up: rarity.ts)
          const t = tierOfBody(g);
          // (what choosing it would win and cost: its stats against its parent's)
          const { gain, loss } = gainAndLoss(own, statsOfBody(bodyOf(g).phenotype));
          return (
            <button
              key={i}
              className="young"
              onClick={() => onPick(g)}
              onPointerEnter={() => look(g)}
              onPointerLeave={() => look(null)}
              onFocus={(e) => e.currentTarget.matches(':focus-visible') && look(g)}
              onBlur={() => look(null)}
              title={t > 0 ? `promote this creature (${TIERS[t].name}: ${TIERS[t].says})` : 'promote this creature'}
            >
              <span
                ref={(el) => {
                  slots.current[i] = el;
                }}
                className={t > 0 ? `thumb graded tier-${TIERS[t].id}` : 'thumb'}
                data-seed={g.seed}
              />
              <span className="tells">
                {gain && <span className="up">{gain.text}</span>}
                {loss && <span className="down">{loss.text}</span>}
                {!gain && !loss && <span>much the same</span>}
              </span>
            </button>
          );
        })}
      </div>
      {/* one canvas for all nine, laid over the gallery (clicks pass through to the buttons) */}
      {/* (inline: the canvas wrapper's own inline pointer-events would beat the stylesheet) */}
      {/* (the drawing buffer is kept between frames: each thumbnail redraws only when it changes) */}
      <Canvas className="gallery-canvas" style={{ pointerEvents: 'none' }} frameloop="demand" dpr={dprOf(quality, 1.75)} gl={{ antialias: true, preserveDrawingBuffer: true }}>
        <KeepPrograms />
        <Relayout target={body} />
        {offspring.map((g, i) => (
          <OffspringThumb key={i} slot={i} genome={g} track={slots} onDrawn={onDrawn} />
        ))}
      </Canvas>
    </div>
  );
}

/**
 * Redraw when the gallery's layout changes (a resize, a wrapping hint line): the thumbnails' rectangles
 * move inside the canvas, and an on-demand canvas would otherwise keep the old frame.
 */
function Relayout({ target }: { target: RefObject<HTMLElement> }) {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    const el = target.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => invalidate());
    ro.observe(el);
    return () => ro.disconnect();
  }, [target, invalidate]);
  return null;
}
