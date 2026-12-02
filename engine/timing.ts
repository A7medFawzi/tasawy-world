/**
 * Every timing of the lesson reveal sequence lives here (CLAUDE.md §8 «Reveal sequence»),
 * so it can be tuned in one place. Values follow the approved boards Seq-Quiz and L11-Motion.
 * Under prefers-reduced-motion every step appears at once, in the same order, without movement.
 */
export const TIMING = {
  /** 2. The speaking character enters. */
  characterIn: 300,
  /** 3. The speech bubble pops in and the line starts. */
  bubbleIn: 900,
  /** Estimated time per word until real TTS word timings exist (board Seq-Quiz: 430 ms). */
  msPerWord: 430,
  /** Read-along speed for feedback texts (board Seq-Quiz: 330 ms). */
  msPerFeedbackWord: 330,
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
  /** Animation lengths (CSS uses the same values). */
  bubblePop: 450,
  panelSlide: 400,
  shake: 450,
  confetti: 900,
} as const;

export type TimingKey = keyof typeof TIMING;
