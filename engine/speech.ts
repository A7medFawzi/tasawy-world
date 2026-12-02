import type { Line } from '@/lib/lesson-types';

/** One sentence of a line, as shown in the bubble. */
export interface Segment {
  lineIndex: number;
  speaker: Line['speaker'];
  text: string;
  words: string[];
  /** 0-based index across the whole slide; panel items with `at` ≤ this index are shown. */
  index: number;
}

export function splitWords(text: string): string[] {
  return text.split(/\s+/).filter(Boolean);
}

/** A line longer than this many words is shown one sentence at a time, so the bubble stays small. */
export const MAX_BUBBLE_WORDS = 18;

/**
 * The bubble's sequence («١ من N»), as on the boards: one bubble per line when a slide has several
 * lines (L11-01 «١ من ٥»); a single line, or a long one, is shown sentence by sentence (L11-03 «٢ من ٤»).
 */
export function segmentsOf(lines: Line[]): Segment[] {
  const out: Segment[] = [];
  lines.forEach((line, lineIndex) => {
    const whole = splitWords(line.text);
    const bySentence = lines.length === 1 || whole.length > MAX_BUBBLE_WORDS;
    const parts = bySentence ? line.sentences : [line.text];
    for (const text of parts) {
      out.push({ lineIndex, speaker: line.speaker, text, words: splitWords(text), index: out.length });
    }
  });
  return out;
}

/** Estimated duration of a sentence until real TTS word timings exist (build plan step 2). */
export function estimateMs(words: string[], msPerWord: number): number {
  return Math.max(1, words.length) * msPerWord;
}

export const SPEAKER_NAMES: Record<Line['speaker'], string> = {
  sawi: 'ساوي',
  salma: 'سلمى',
  adam: 'آدم',
  noor: 'الجدة نور',
  narrator: 'الراوي',
  'salma-adam': 'سلمى وآدم',
  'adam-salma': 'آدم وسلمى',
};
