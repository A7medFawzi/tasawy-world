/**
 * Where a speech bubble may sit (CLAUDE.md §8, founder's quality bar):
 * - in the sky above the speaker, its tail pointing at them;
 * - at least 30 px above any character's head it passes over, never covering a character;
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

/** Problems of a bubble box, as readable strings (empty = valid). Used by the layout and by tests. */
export function bubbleProblems(b: Box, figures: Box[], obstacles: Box[]): string[] {
  const out: string[] = [];
  if (b.left < STAGE_MARGIN - 0.5 || b.right > 1280 - STAGE_MARGIN + 0.5) out.push('outside the stage');
  figures.forEach((f, i) => {
    if (overlapsX(b, f) && b.bottom + HEAD_CLEARANCE > f.top + 0.5) out.push(`less than ${HEAD_CLEARANCE}px above figure ${i}`);
  });
  obstacles.forEach((o, i) => {
    if (overlapsX(b, o, BLOCK_GAP) && overlapsY(b, o, BLOCK_GAP)) out.push(`touches block ${i}`);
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
