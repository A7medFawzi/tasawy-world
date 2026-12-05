import { describe, expect, it } from 'vitest';
import { bubbleProblems, cardShift, placeBubble, type Box } from '@/engine/bubble-layout';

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

  it('moves aside, never over a card, when a card takes the speaker’s sky (3.2 s1)', () => {
    const message = { left: 880, top: 104, right: 1220, bottom: 259 };
    const speaker = fig(1080, 140, 350); // under the card
    expect(placeBubble({ width: 460, height: 126, top: 96, figures: [speaker], obstacles: [message], speaker })).toBeNull(); // first round
    const p = placeBubble({ width: 460, height: 126, top: 96, figures: [speaker], obstacles: [message], speaker, aside: true })!;
    expect(p).not.toBeNull();
    const box = { left: p.left, right: p.left + 460, top: 96, bottom: 222 };
    expect(bubbleProblems(box, [speaker], [message])).toEqual([]);
    expect(p.leanRight).toBe(true); // the tail sits at the right edge, leaning toward her
    expect(p.tail).toBe(460 - 44);
  });

  it('never moves aside so that the tail points past another character', () => {
    const message = { left: 880, top: 104, right: 1220, bottom: 259 };
    const speaker = fig(1080, 140, 350);
    const between = fig(900, 130, 350);
    expect(placeBubble({ width: 460, height: 126, top: 96, figures: [between, speaker], obstacles: [message], speaker, aside: true })).toBeNull();
  });

  it('as a last resort, moves the card aside (least shift, inside the stage, off every character)', () => {
    const card = { left: 720, top: 160, right: 1020, bottom: 278 };
    const bubble = { left: 896, top: 96, right: 1256, bottom: 222 };
    const noor = fig(240, 200, 380);
    expect(cardShift(card, bubble, [noor])).toBe(896 - 24 - 1020);
    expect(cardShift({ left: 100, top: 110, right: 300, bottom: 200 }, bubble, [])).toBe(0);
  });
});
