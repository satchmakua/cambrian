import { describe, expect, it } from 'vitest';
import { PerspectiveCamera, Vector3 } from 'three';
import { CLEARING_GAP, LEAST_FIT, clearingOf, lensFor } from '../../src/viewer/clearing';

const W = 944;
const H = 624;

/** where the orbit's target (the creature's middle) lands on the canvas, and how tall a unit at it is drawn */
function seen(w: number, h: number, lens: ReturnType<typeof lensFor>): { x: number; y: number; unit: number } {
  const cam = new PerspectiveCamera(42, w / h, 0.1, 100);
  cam.position.set(0, 0, 5);
  cam.lookAt(0, 0, 0);
  cam.updateMatrixWorld();
  if (lens) cam.setViewOffset(lens.fullWidth, lens.fullHeight, lens.x, lens.y, lens.width, lens.height);
  else cam.updateProjectionMatrix();
  const px = (v: Vector3) => {
    const p = v.clone().project(cam);
    return { x: ((p.x + 1) / 2) * w, y: ((1 - p.y) / 2) * h };
  };
  const mid = px(new Vector3(0, 0, 0));
  const up = px(new Vector3(0, 1, 0));
  return { x: mid.x, y: mid.y, unit: mid.y - up.y };
}

describe('the clearing', () => {
  it('is the whole stage when nothing covers it, and then there is no lens', () => {
    expect(clearingOf(W, H, [])).toEqual({ x: 0, y: 0, w: W, h: H });
    expect(lensFor(W, H, clearingOf(W, H, []))).toBeNull();
    // (a cover wholly off the stage is no cover)
    expect(clearingOf(W, H, [{ x: W + 20, y: 0, w: 100, h: 100 }])).toEqual({ x: 0, y: 0, w: W, h: H });
  });

  it('lies under a wide, short card across the top', () => {
    const card = { x: 12, y: 12, w: 660, h: 165 };
    const c = clearingOf(W, H, [card]);
    expect(c).toEqual({ x: 0, y: card.y + card.h + CLEARING_GAP, w: W, h: H - (card.y + card.h + CLEARING_GAP) });
  });

  it('lies beside a tall card, where that leaves more room', () => {
    const card = { x: 12, y: 12, w: 300, h: 560 };
    const c = clearingOf(W, H, [card]);
    expect(c.x).toBe(card.x + card.w + CLEARING_GAP);
    expect(c.y).toBe(0);
    expect(c.x + c.w).toBe(W);
    expect(c.h).toBe(H);
  });

  it('keeps clear of every card at once', () => {
    const covers = [
      { x: 12, y: 12, w: 660, h: 165 },
      { x: 24, y: 470, w: 340, h: 140 },
    ];
    const c = clearingOf(W, H, covers);
    for (const k of covers) {
      const overlaps = k.x < c.x + c.w && k.x + k.w > c.x && k.y < c.y + c.h && k.y + k.h > c.y;
      expect(overlaps).toBe(false);
    }
    expect(Math.min(c.w / W, c.h / H)).toBeGreaterThan(0.4);
  });

  it('is the whole stage when a card covers all of it', () => {
    expect(clearingOf(W, H, [{ x: -5, y: -5, w: W + 10, h: H + 10 }])).toEqual({ x: 0, y: 0, w: W, h: H });
  });
});

describe('the lens', () => {
  it('puts the creature in the middle of the clearing, drawn to fit it, unstretched', () => {
    const c = clearingOf(W, H, [{ x: 12, y: 12, w: 660, h: 165 }]);
    const lens = lensFor(W, H, c);
    expect(lens).not.toBeNull();
    const before = seen(W, H, null);
    const after = seen(W, H, lens);
    expect(before.x).toBeCloseTo(W / 2, 6);
    expect(before.y).toBeCloseTo(H / 2, 6);
    expect(after.x).toBeCloseTo(c.x + c.w / 2, 6);
    expect(after.y).toBeCloseTo(c.y + c.h / 2, 6);
    expect(after.unit / before.unit).toBeCloseTo(c.h / H, 6);
    // (the stage's own shape: the aspect the canvas is drawn at is unchanged)
    expect(lens!.fullWidth / lens!.fullHeight).toBeCloseTo(W / H, 9);
    expect(lens!.width).toBe(W);
    expect(lens!.height).toBe(H);
  });

  it('never draws the creature smaller than LEAST_FIT of its size', () => {
    const small = { x: W - 200, y: H - 150, w: 200, h: 150 };
    const after = seen(W, H, lensFor(W, H, small));
    const before = seen(W, H, null);
    expect(after.unit / before.unit).toBeCloseTo(LEAST_FIT, 6);
    expect(after.x).toBeCloseTo(small.x + small.w / 2, 6);
    expect(after.y).toBeCloseTo(small.y + small.h / 2, 6);
  });

  it('is no lens on a stage with no size yet', () => {
    expect(lensFor(0, 0, { x: 0, y: 0, w: 0, h: 0 })).toBeNull();
    expect(clearingOf(0, 0, [{ x: 0, y: 0, w: 10, h: 10 }])).toEqual({ x: 0, y: 0, w: 0, h: 0 });
  });
});
