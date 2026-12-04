import { describe, expect, it } from 'vitest';
import { MAX_BUBBLE_WORDS, segmentsOf } from '@/engine/speech';
import type { Line } from '@/lib/lesson-types';

const line = (speaker: Line['speaker'], sentences: string[]): Line => ({
  speaker,
  text: sentences.join(' '),
  sentences,
  audio: 'x.mp3',
});

describe('bubble segments', () => {
  it('shows a single line sentence by sentence (board L11-03 «٢ من ٤»)', () => {
    expect(segmentsOf([line('sawi', ['أ.', 'ب.', 'ج.', 'د.'])])).toHaveLength(4);
  });
  it('shows one bubble per line when a slide has several lines (board L11-01 «١ من ٥»)', () => {
    const segs = segmentsOf([line('sawi', ['مرحبًا!', 'أنا ساوي.']), line('salma', ['أهلًا!'])]);
    expect(segs.map((s) => s.speaker)).toEqual(['sawi', 'salma']);
  });
  it('splits a long line so the bubble stays small', () => {
    const long = Array.from({ length: MAX_BUBBLE_WORDS + 2 }, () => 'كلمة');
    const segs = segmentsOf([line('sawi', [long.slice(0, 10).join(' ') + '.', long.slice(10).join(' ') + '.']), line('adam', ['نعم.'])]);
    expect(segs).toHaveLength(3);
  });
});

describe('splitAtPauses', () => {
  it('prefers a sentence end, then a comma, then a clause starting with «و»', async () => {
    const { splitAtPauses } = await import('@/engine/speech');
    expect(splitAtPauses('قرار حكيم. وفي الدرس القادم نتعلّم كيف نصنع قفلًا قويًا.', 7)[0]).toBe('قرار حكيم.');
    expect(splitAtPauses('اجلس مع والديك واختاروا معًا جملة سرّ عائلية مضحكة.', 7)).toEqual(['اجلس مع والديك', 'واختاروا معًا جملة سرّ عائلية مضحكة.']);
    expect(splitAtPauses('قصيرة جدًا', 7)).toEqual(['قصيرة جدًا']);
  });
});
