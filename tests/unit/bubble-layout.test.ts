import { describe, expect, it } from 'vitest';
import { bubbleProblems, placeBubble, type Box } from '@/engine/bubble-layout';

const fig = (left: number, width: number, height: number, bottom = 664): Box => ({ left, right: left + width, top: bottom - height, bottom });

describe('placeBubble', () => {
  const sawi = fig(1000, 214, 320); // head at y 344
  const salma = fig(600, 245, 350); // head at y 314
  const noor = fig(200, 270, 360); // head at y 304

  it('puts the bubble above the speaker with the tail pointing at them', () => {
    const p = placeBubble({ width: 460, height: 160, top: 96, figures: [sawi, salma, noor], obstacles: [], speaker: salma })!;
    const centre = (salma.left + salma.right) / 2;
    expect(Math.abs(p.left + p.tail! - centre)).toBeLessThanOrEqual(1);
  });

  it('keeps 30 px above every head it passes over', () => {
    const p = placeBubble({ width: 460, height: 170, top: 96, figures: [sawi, salma, noor], obstacles: [], speaker: noor })!;
    const box = { left: p.left, right: p.left + 460, top: 96, bottom: 266 };
    expect(bubbleProblems(box, [sawi, salma, noor], [])).toEqual([]);
  });

  it('returns null when a tall bubble cannot clear the speaker’s head', () => {
    expect(placeBubble({ width: 460, height: 260, top: 96, figures: [noor], obstacles: [], speaker: noor })).toBeNull();
  });

  it('keeps 24 px from other blocks', () => {
    const card = { left: 930, top: 110, right: 1220, bottom: 180 };
    const p = placeBubble({ width: 460, height: 150, top: 96, figures: [sawi], obstacles: [card], speaker: sawi });
    if (p) expect(bubbleProblems({ left: p.left, right: p.left + 460, top: 96, bottom: 246 }, [sawi], [card])).toEqual([]);
  });

  it('puts the narrator at the top right, without a tail', () => {
    const p = placeBubble({ width: 460, height: 150, top: 96, figures: [], obstacles: [], speaker: null })!;
    expect(p).toEqual({ left: 1280 - 24 - 460, tail: null });
  });
});
