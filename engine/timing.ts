/**
 * Every timing of the lesson reveal sequence lives here (CLAUDE.md §8 «Reveal sequence»),
 * so it can be tuned in one place. Values follow the approved boards Seq-Quiz and L11-Motion.
 * Under prefers-reduced-motion every step appears at once, in the same order, without movement.
 */
export const TIMING = {
  /** order with «شغّل» (4.1 s3): Sawi carries out one card per step. */
  orderRunStep: 700,
  /** grid (4.2 s4): Sawi moves one cell per arrow. */
  gridStep: 450,
  /** grid: the next stage appears this long after a stage is solved. */
  gridNextStage: 2200,
  /** grid: after a mistake Sawi stays where he stopped this long, then goes back to the start (the arrows stay). */
  gridBack: 1500,
  /** 2. The speaking character enters. */
  characterIn: 300,
  /** 3. The speech bubble pops in and the line starts. */
  bubbleIn: 900,
  /** Estimated time per word until real TTS word timings exist (board Seq-Quiz: 430 ms). */
  msPerWord: 430,
  /** Read-along speed for feedback texts (board Seq-Quiz: 330 ms). */
  msPerFeedbackWord: 330,
  /** 1.3 s5: Sawi's face shows the child's smile this long before he says his line. */
  faceBeforeLine: 900,
  /** Pause between two sentences in the bubble. */
  betweenSentences: 350,
  /** 4. The panel slides in this long after the line ends. */
  panelAfterLine: 300,
  /** Panel items appear one by one. */
  itemStagger: 160,
  /** Time from the panel starting to slide in until its first item. */
  firstItem: 350,
  /** 5. Input opens after the last item has appeared. */
  inputAfterLastItem: 200,
  /** Activity guidance (tap hand, pulsing target) shows only after the child has not touched the
   *  activity for this long, so they try on their own first; any tap or key restarts the wait. */
  cueAfterIdle: 6000,
  /** Animation lengths (CSS uses the same values). */
  bubblePop: 450,
  panelSlide: 400,
  shake: 450,
  confetti: 900,
} as const;

export type TimingKey = keyof typeof TIMING;

/**
 * Test hook: end-to-end tests set `window.__TASAWY_TIME_SCALE__` (e.g. 0.05) before the page loads
 * to run the sequence faster on the real clock. Users never set it, so it is always 1 for them.
 */
export function scaled(ms: number): number {
  const k = (globalThis as { __TASAWY_TIME_SCALE__?: number }).__TASAWY_TIME_SCALE__;
  return typeof k === 'number' && k > 0 && k <= 1 ? ms * k : ms;
}
