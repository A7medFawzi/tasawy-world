import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
// @ts-expect-error plain ESM module without types
import { allQuoted, parseLessonScripts, quoted, splitSentences } from '../../scripts/lib/parse-scripts.mjs';

const md = fs.readFileSync(path.join(__dirname, '../../docs/handoff/lesson-scripts-L1.md'), 'utf8');
const { lessons } = parseLessonScripts(md);
const lesson = (n: string) => lessons.find((l: { number: string }) => l.number === n);

describe('quoting helpers', () => {
  it('keeps nested guillemets inside a quote', () => {
    expect(quoted('**ساوي:** «اضغط زر «احفظ»، الآن.»')).toBe('اضغط زر «احفظ»، الآن.');
    expect(allQuoted('«أ» / «ب «ج»»')).toEqual(['أ', 'ب «ج»']);
  });
  it('splits sentences but not ellipses', () => {
    expect(splitSentences('لا أعرف... منذ الظهر. عيناي متعبتان!')).toEqual(['لا أعرف... منذ الظهر.', 'عيناي متعبتان!']);
  });
});

describe('lesson scripts', () => {
  it('finds all 21 Level 1 lessons, each of 13 to 16 slides', () => {
    expect(lessons).toHaveLength(21);
    for (const l of lessons) expect([13, 14, 15, 16]).toContain(l.slides.length);
  });
  it('reads a slide heading that ends with its station', () => {
    const l = lesson('1.1');
    expect(l.title).toBe('ما هو الكمبيوتر؟');
    expect(l.slides[0]).toMatchObject({ number: 1, name: 'قصة الافتتاح', kind: 'info' });
    expect(l.slides[0].lines.map((x: { speaker: string }) => x.speaker)).toEqual(['sawi', 'salma', 'sawi', 'adam', 'sawi']);
  });
  it('reads quiz options, the correct one and feedback per option', () => {
    const s = lesson('1.2').slides[8];
    expect(s.options.map((o: { correct: boolean }) => o.correct)).toEqual([false, false, true]);
    expect(s.feedback.byText['مُدخَل']).toContain('فكّر مرة أخرى');
  });
  it('reads explore questions', () => {
    const s = lesson('1.2').slides[1];
    expect(s.explore).toBe(true);
    expect(s.ack.text).toContain('لإدخال المعلومات');
  });
  it('reads sort buckets, cards and the three hints in order', () => {
    const s = lesson('1.2').slides[6];
    expect(s.buckets).toEqual(['مُدخَلات', 'مُخرَجات']);
    expect(s.cards[1].items).toEqual(['الشاشة', 'السماعات', 'الطابعة']);
    expect(s.hints).toHaveLength(3);
    expect(s.hints[2].text).toContain('تذكّر جسمنا');
  });
  it('reads «البطاقات (جديدة …)» on the independent task', () => {
    const s = lesson('1.2').slides[11];
    expect(s.cards.flatMap((c: { items: string[] }) => c.items)).toHaveLength(8);
    expect(s.hints).toBeUndefined();
  });
  it('reads every voiced line of lesson 1.2', () => {
    expect(lesson('1.2').slides.filter((s: { unread?: string[] }) => s.unread)).toEqual([]);
  });
  it('reads the order steps and the bits solution', () => {
    expect(lesson('3.1').slides[5].order).toHaveLength(4);
    expect(lesson('1.3').slides[6].solution).toEqual([
      [0, 0, 1, 0, 0],
      [0, 1, 1, 1, 0],
      [1, 0, 1, 0, 1],
      [0, 0, 1, 0, 0],
      [0, 0, 1, 0, 0],
    ]);
  });
  it('reads the one-lamp slide', () => {
    const s = lesson('1.3').slides[2];
    expect(s.kind).toBe('bits');
    expect(s.single).toBe(true);
    expect(s.nextAfterFirstTap).toBe(true);
    expect(s.success.text.split('‖')).toHaveLength(3);
  });
  it('keeps every parent note: 2.2 has a second one about the keyboard language (PR #13)', () => {
    const off = lesson('2.2').slides.find((x: { parentNotes?: unknown[] }) => x.parentNotes);
    expect(off.parentNotes).toHaveLength(2);
    expect(off.parentNote).toBe(off.parentNotes[0].text);
    expect(off.parentNotes[1].topic).toBe('لغة الكتابة');
    expect(off.parentNotes[1].text).toContain('Alt + Shift');
  });
});
