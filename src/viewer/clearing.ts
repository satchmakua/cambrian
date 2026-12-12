/**
 * The clearing: the part of a stage that nothing is laid over, and the lens that frames a creature in
 * it. The breeder's controls are a card of glass over the top of its stage; framed on the whole
 * canvas, the creature stood half behind the card. Here the camera's picture is shifted (and, where
 * the open part is smaller than the stage, drawn smaller) so the creature stands in the middle of
 * what can be seen, still turning about its own middle. Pure: the stage hands in what it measured.
 */

/** A rectangle on the stage, in CSS pixels from its top left corner. */
export interface StageRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** What a camera's `setViewOffset` takes: the frame the creature is fitted to, and where the canvas lies in it. */
export interface Lens {
  fullWidth: number;
  fullHeight: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

/** room kept between a card and the clearing beside it, in CSS pixels */
export const CLEARING_GAP = 10;

/**
 * the least the creature is drawn at, as a share of its size on the whole stage: where the clearing
 * is smaller than that (a narrow window, the card stacked tall) it stands partly behind the card
 * rather than shrink to a speck
 */
export const LEAST_FIT = 0.5;

/**
 * The largest part of the stage that no cover overlaps, judged by how big a creature framed in it
 * could be drawn (the stage's own shape, scaled down to fit inside it). Its sides are the stage's or
 * a cover's (kept `CLEARING_GAP` off it). Where nothing is open, the whole stage.
 *
 * @param w - The stage's width.
 * @param h - The stage's height.
 * @param covers - What lies over the stage, in its own coordinates (what reaches past its edges is cut off).
 * @returns The clearing.
 */
export function clearingOf(w: number, h: number, covers: readonly StageRect[]): StageRect {
  const whole = { x: 0, y: 0, w, h };
  if (!(w > 0 && h > 0)) return whole;
  const boxes = covers
    .map((c) => ({
      l: Math.max(0, c.x - CLEARING_GAP),
      t: Math.max(0, c.y - CLEARING_GAP),
      r: Math.min(w, c.x + c.w + CLEARING_GAP),
      b: Math.min(h, c.y + c.h + CLEARING_GAP),
    }))
    .filter((c) => c.r > c.l && c.b > c.t);
  if (boxes.length === 0) return whole;
  const lefts = [0, ...boxes.map((c) => c.r)];
  const rights = [w, ...boxes.map((c) => c.l)];
  const tops = [0, ...boxes.map((c) => c.b)];
  const bottoms = [h, ...boxes.map((c) => c.t)];
  let best: StageRect | null = null;
  let bestFit = 0;
  let bestArea = 0;
  for (const l of lefts)
    for (const r of rights) {
      if (r <= l) continue;
      for (const t of tops)
        for (const b of bottoms) {
          if (b <= t) continue;
          if (boxes.some((c) => c.l < r && c.r > l && c.t < b && c.b > t)) continue;
          const fit = Math.min((r - l) / w, (b - t) / h);
          const area = (r - l) * (b - t);
          // (the larger frame; between equals, the one with more room around it)
          if (fit > bestFit + 1e-9 || (Math.abs(fit - bestFit) <= 1e-9 && area > bestArea)) {
            best = { x: l, y: t, w: r - l, h: b - t };
            bestFit = fit;
            bestArea = area;
          }
        }
    }
  return best ?? whole;
}

/**
 * The lens that frames a creature in the clearing as it was framed on the whole stage: the camera's
 * picture shifted so the creature's middle (the middle of the picture) falls in the middle of the
 * clearing, and scaled so the creature fits there (never below `LEAST_FIT`). The stage's shape is
 * kept, so nothing is stretched. Null where the clearing is the whole stage: no lens.
 *
 * @param w - The stage's width.
 * @param h - The stage's height.
 * @param clearing - The clearing (clearingOf).
 * @returns The lens, or null.
 */
export function lensFor(w: number, h: number, clearing: StageRect): Lens | null {
  if (!(w > 0 && h > 0)) return null;
  const k = Math.min(1, Math.max(LEAST_FIT, Math.min(clearing.w / w, clearing.h / h)));
  const cx = clearing.x + clearing.w / 2;
  const cy = clearing.y + clearing.h / 2;
  if (k === 1 && Math.abs(cx - w / 2) < 0.5 && Math.abs(cy - h / 2) < 0.5) return null;
  // the frame the creature is fitted to: the stage's shape at k of its size, centred on the clearing;
  // the canvas is the window onto it from (−frame's corner)
  const fw = k * w;
  const fh = k * h;
  return { fullWidth: fw, fullHeight: fh, x: fw / 2 - cx, y: fh / 2 - cy, width: w, height: h };
}
