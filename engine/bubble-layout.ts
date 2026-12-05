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
  /** Second round, after every width failed above the speaker: may move aside of a card. */
  aside?: boolean;
}

export interface BubblePlacement {
  left: number;
  /** Tail x in px from the bubble's left edge; null = no tail. */
  tail: number | null;
  /** The speaker stands to the right of the tail (bubble moved aside): the tail leans right. */
  leanRight?: boolean;
}

/** How far (bubble edge to speaker's centre) a bubble may move aside when a card takes the speaker's sky. */
export const ASIDE_REACH = 360;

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
  // A scene card takes the speaker's sky (e.g. the stranger's message over Salma): the bubble moves
  // to the nearest free sky beside it, never over the card; its tail sits at the edge nearest the
  // speaker and leans toward them. Every other rule above still holds.
  if (!q.aside || centre === null || !q.obstacles.length) return null;
  const sp = q.speaker!;
  let best: BubblePlacement | null = null;
  let bestGap = Infinity;
  for (let left = minLeft; left <= maxLeft; left += 4) {
    const tail = Math.min(Math.max(centre - left, TAIL_INSET), q.width - TAIL_INSET);
    const gap = Math.abs(centre - (left + tail));
    if (gap > ASIDE_REACH || gap >= bestGap) continue;
    // nobody may stand between the tail and the speaker (the tail would seem to point at them)
    const [a, b] = [Math.min(centre, left + tail), Math.max(centre, left + tail)];
    if (q.figures.some((f) => (f.left < sp.left - 1 || f.right > sp.right + 1) && (f.left + f.right) / 2 > a && (f.left + f.right) / 2 < b)) continue;
    const box = { left, top: q.top, right: left + q.width, bottom: q.top + q.height };
    if (bubbleProblems(box, q.figures, q.obstacles).length) continue;
    best = { left, tail: Math.round(tail), ...(centre > left + tail ? { leanRight: true } : {}) };
    bestGap = gap;
  }
  return best;
}

/**
 * Last resort, when no bubble fits above or beside the speaker without touching a scene card
 * (the card sits in a far-side speaker's sky, e.g. 3.3 s1): the card steps sideways while that
 * line plays, by the least amount that keeps it 24 px from the bubble and its button, inside the
 * stage, and off every character. Returns the x shift (0 = no conflict) or null if it cannot move.
 */
export function cardShift(card: Box, bubble: Box, figures: Box[]): number | null {
  const whole = { ...bubble, bottom: bubble.bottom + REPLAY.hang };
  if (!(overlapsX(whole, card, BLOCK_GAP) && overlapsY(whole, card, BLOCK_GAP))) return 0;
  const moves = [whole.left - BLOCK_GAP - card.right, whole.right + BLOCK_GAP - card.left].sort((a, b) => Math.abs(a) - Math.abs(b));
  for (const dx of moves) {
    const moved = { ...card, left: card.left + dx, right: card.right + dx };
    if (moved.left < STAGE_MARGIN - 0.5 || moved.right > 1280 - STAGE_MARGIN + 0.5) continue;
    if (figures.some((f) => overlapsX(moved, f) && overlapsY(moved, f))) continue;
    return dx;
  }
  return null;
}
