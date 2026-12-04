import type { Line } from '@/lib/lesson-types';

/** One sentence of a line, as shown in the bubble. */
export interface Segment {
  lineIndex: number;
  /** First sentence of the line that this segment shows (0 when the whole line is shown). */
  sentence: number;
  speaker: Line['speaker'];
  text: string;
  words: string[];
  /** 0-based index across the whole slide (one per bubble). */
  index: number;
  /**
   * Stable index of the sentence (or whole line) this bubble belongs to, before any split at pauses.
   * Panel parts appear when `at` ≤ this value, so splitting a long sentence never shifts them.
   */
  base: number;
}

export function splitWords(text: string): string[] {
  return text.split(/\s+/).filter(Boolean);
}

/** A line longer than this many words is shown one sentence at a time, so the bubble stays small. */
export const MAX_BUBBLE_WORDS = 18;

/**
 * Splits text longer than `max` words so a bubble never grows tall enough to reach a character's
 * head. Split points, best first: the end of a sentence, a pause («،» «:» «؛»), the start of a
 * clause («و…»), and only then the middle. The split nearest the middle wins within each kind.
 */
export function splitAtPauses(text: string, max: number): string[] {
  const words = splitWords(text);
  if (words.length <= max) return [text];
  const mid = words.length / 2;
  const nearest = (cuts: number[]) => cuts.reduce((best, c) => (Math.abs(c - mid) < Math.abs(best - mid) ? c : best));
  const after = (re: RegExp) => words.map((w, i) => (re.test(w) && i < words.length - 1 ? i + 1 : -1)).filter((i) => i > 0);
  const before = (re: RegExp) => words.map((w, i) => (i > 1 && i < words.length - 1 && re.test(w) ? i : -1)).filter((i) => i > 0);
  const kinds = [after(/[.!؟?]$/), after(/[،:؛]$/), before(/^و[\u0621-\u064A]{3,}/)];
  const found = kinds.find((k) => k.length);
  const cut = found ? nearest(found) : Math.ceil(mid);
  return [...splitAtPauses(words.slice(0, cut).join(' '), max), ...splitAtPauses(words.slice(cut).join(' '), max)];
}

/**
 * The bubble's sequence («١ من N»), as on the boards: one bubble per line when a slide has several
 * lines (L11-01 «١ من ٥»); a single line, or a long one, is shown sentence by sentence (L11-03 «٢ من ٤»).
 * `maxWords(line)` caps a bubble's length; longer sentences split at their pauses.
 */
export function segmentsOf(lines: Line[], maxWords: (lineIndex: number) => number = () => Infinity): Segment[] {
  const out: Segment[] = [];
  let base = 0;
  lines.forEach((line, lineIndex) => {
    const whole = splitWords(line.text);
    const max = maxWords(lineIndex);
    const bySentence = lines.length === 1 || whole.length > MAX_BUBBLE_WORDS;
    const sentences = bySentence ? line.sentences : [line.text];
    sentences.forEach((sentence, k) => {
      for (const text of splitAtPauses(sentence, max)) {
        out.push({ lineIndex, sentence: bySentence ? k : 0, speaker: line.speaker, text, words: splitWords(text), index: out.length, base });
      }
      base++;
    });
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
