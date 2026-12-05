import { describe, expect, it } from 'vitest';
import { segmentsOf, sentenceAt } from '@/engine/speech';
import type { Line } from '@/lib/lesson-types';

const line = (speaker: Line['speaker'], sentences: string[]): Line => ({
  speaker,
  text: sentences.join(' '),
  sentences,
  audio: 'x.mp3',
});

// Scripts doc (rev 49): every voiced line is one bubble, as written, never split.
describe('bubble segments', () => {
  it('shows a single line in one bubble, however many sentences it has', () => {
    expect(segmentsOf([line('sawi', ['أ.', 'ب.', 'ج.', 'د.'])])).toHaveLength(1);
  });
  it('shows one bubble per line', () => {
    const segs = segmentsOf([line('sawi', ['مرحبًا!', 'أنا ساوي.']), line('salma', ['أهلًا!'])]);
    expect(segs.map((s) => s.speaker)).toEqual(['sawi', 'salma']);
  });
  it('never splits a long line', () => {
    const long = Array.from({ length: 30 }, () => 'كلمة');
    const segs = segmentsOf([line('sawi', [long.slice(0, 10).join(' ') + '.', long.slice(10).join(' ') + '.']), line('adam', ['نعم.'])]);
    expect(segs).toHaveLength(2);
    expect(segs[0]!.words).toHaveLength(30);
  });
  it('keeps sentence positions so panel parts follow the voice inside a bubble', () => {
    const segs = segmentsOf([line('sawi', ['مرحبًا يا صديقي!', 'أنا ساوي.']), line('salma', ['أهلًا!', 'كيف حالك؟'])]);
    expect(segs[0]!.starts).toEqual([0, 3]);
    expect(segs[1]!.base).toBe(2);
    expect(sentenceAt(segs[0]!, 2)).toBe(0);
    expect(sentenceAt(segs[0]!, 3)).toBe(1);
  });
});
