/**
 * Where a speech bubble may sit (CLAUDE.md §8, founder's quality bar):
 * - in the sky above the speaker, its tail pointing at them;
 * - its body at least 30 px above the top of any character under it (CLAUDE.md §8, 5 Dec 2026);
 * - the «اسمع مرة أخرى» button, which hangs below the body, may sit in that gap but stays
 *   at least 8 px clear of every character's box;
 * - at least 24 px from any other block (scene cards, reflection card);
 * - inside the stage, 24 px from its edges.
 */

export interface Box {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

export const HEAD_CLEARANCE = 30;
/** «اسمع مرة أخرى»: 24 px from the bubble's left edge, hanging 18 px below the body, ≤ 180 px wide. */
export const REPLAY = { inset: 24, width: 180, hang: 18, clearance: 8 } as const;
export const BLOCK_GAP = 24;
export const STAGE_MARGIN = 24;
const TAIL_INSET = 44;

export interface BubbleQuery {
  width: number;
  height: number;
  top: number;
  figures: Box[];
  obstacles: Box[];
  /** Speaker's figure; null for the narrator (no tail; bubble prefers the top right). */
  speaker: Box | null;
}

export interface BubblePlacement {
  left: number;
  /** Tail x in px from the bubble's left edge; null = no tail. */
  tail: number | null;
}

const overlapsX = (a: Box, b: Box, gap = 0) => a.left < b.right + gap && a.right > b.left - gap;
const overlapsY = (a: Box, b: Box, gap = 0) => a.top < b.bottom + gap && a.bottom > b.top - gap;

/** The hanging «اسمع مرة أخرى» button of a bubble body (stage px). */
export function replayBox(b: Box): Box {
  return { left: b.left + REPLAY.inset, right: b.left + REPLAY.inset + REPLAY.width, top: b.bottom - 22, bottom: b.bottom + REPLAY.hang };
}

/**
 * Problems of a bubble, as readable strings (empty = valid). `b` is the bubble body (without the
 * hanging button). Used by the layout and by tests.
 */
export function bubbleProblems(b: Box, figures: Box[], obstacles: Box[]): string[] {
  const out: string[] = [];
  if (b.left < STAGE_MARGIN - 0.5 || b.right > 1280 - STAGE_MARGIN + 0.5) out.push('outside the stage');
  const button = replayBox(b);
  figures.forEach((f, i) => {
    if (overlapsX(b, f) && b.bottom + HEAD_CLEARANCE > f.top + 0.5) out.push(`less than ${HEAD_CLEARANCE}px above figure ${i}`);
    if (overlapsX(button, f, REPLAY.clearance - 0.5) && overlapsY(button, f, REPLAY.clearance - 0.5)) out.push(`replay button within ${REPLAY.clearance}px of figure ${i}`);
  });
  // other blocks keep 24 px from the bubble and its button
  const whole = { ...b, bottom: b.bottom + REPLAY.hang };
  obstacles.forEach((o, i) => {
    if (overlapsX(whole, o, BLOCK_GAP) && overlapsY(whole, o, BLOCK_GAP)) out.push(`touches block ${i}`);
  });
  return out;
}

/** Best left edge for a bubble of the given size, or null if no position is valid. */
export function placeBubble(q: BubbleQuery): BubblePlacement | null {
  const minLeft = STAGE_MARGIN;
  const maxLeft = 1280 - STAGE_MARGIN - q.width;
  const centre = q.speaker ? (q.speaker.left + q.speaker.right) / 2 : null;
  const ideal = centre === null ? maxLeft : centre - q.width / 2;
  const candidates: number[] = [];
  for (let left = minLeft; left <= maxLeft; left += 4) candidates.push(left);
  candidates.push(maxLeft);
  candidates.sort((a, b) => Math.abs(a - ideal) - Math.abs(b - ideal));
  for (const left of candidates) {
    if (centre !== null && (centre < left + TAIL_INSET || centre > left + q.width - TAIL_INSET)) continue;
    const box = { left, top: q.top, right: left + q.width, bottom: q.top + q.height };
    if (bubbleProblems(box, q.figures, q.obstacles).length === 0) {
      return { left, tail: centre === null ? null : Math.round(centre - left) };
    }
  }
  return null;
}
