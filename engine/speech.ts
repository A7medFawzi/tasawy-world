import type { Line } from '@/lib/lesson-types';

/** One voiced line, as shown in its bubble (scripts doc: one line = one bubble, never split). */
export interface Segment {
  lineIndex: number;
  speaker: Line['speaker'];
  text: string;
  words: string[];
  /** 0-based index across the whole slide (one per bubble). */
  index: number;
  /** Slide-wide index of the line's first sentence. Panel parts appear when `at` ≤ the sentence reached. */
  base: number;
  /** Word index where each sentence of the line starts (first is 0). */
  starts: number[];
}

export function splitWords(text: string): string[] {
  return text.split(/\s+/).filter(Boolean);
}

/** Sentence of the line (0-based) that holds word `word` of the bubble. */
export function sentenceAt(seg: Segment, word: number): number {
  let k = 0;
  for (let i = 0; i < seg.starts.length; i++) if (word >= seg.starts[i]!) k = i;
  return k;
}

/** The bubble sequence («١ من N»): one bubble per voiced line. */
export function segmentsOf(lines: Line[]): Segment[] {
  let base = 0;
  return lines.map((line, lineIndex) => {
    const sentences = line.sentences?.length ? line.sentences : [line.text];
    const starts: number[] = [];
    let w = 0;
    for (const sentence of sentences) {
      starts.push(w);
      w += splitWords(sentence).length;
    }
    const seg = { lineIndex, speaker: line.speaker, text: line.text, words: splitWords(line.text), index: lineIndex, base, starts };
    base += sentences.length;
    return seg;
  });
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
  keeper: 'العم فهيم',
  'salma-adam': 'سلمى وآدم',
  'adam-salma': 'آدم وسلمى',
};
