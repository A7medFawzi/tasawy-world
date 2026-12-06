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
  it('finds all 18 Level 1 lessons', () => {
    expect(lessons).toHaveLength(18);
  });
  it('reads lesson 1.1 slide by slide', () => {
    const l = lesson('1.1');
    expect(l.title).toBe('ما هو الكمبيوتر؟');
    expect(l.slides).toHaveLength(10);
    expect(l.slides[0].lines.map((x: { speaker: string }) => x.speaker)).toEqual(['sawi', 'salma', 'sawi', 'adam', 'sawi']);
  });
  it('reads quiz options, the correct one and feedback per option', () => {
    const s = lesson('1.1').slides[5];
    expect(s.options.map((o: { correct: boolean }) => o.correct)).toEqual([true, false, false]);
    expect(s.feedback.byIndex[2]).toContain('لا يشعر مثلنا');
  });
  it('reads explore questions', () => {
    const s = lesson('1.1').slides[1];
    expect(s.explore).toBe(true);
    expect(s.ack.text).toContain('تخمين جميل');
  });
  it('reads sort buckets and cards', () => {
    const s = lesson('3.2').slides[3];
    expect(s.buckets).toEqual(['أشاركه بأمان', 'أسأل أهلي أولاً']);
    expect(s.cards[1].items).toContain('عنوان بيتي');
  });
  it('reads the order steps and the bits solution', () => {
    expect(lesson('3.1').slides[3].order).toHaveLength(4);
    // scripts rev 107: the smile for Sawi (arc eyes, curved mouth)
    expect(lesson('1.3').slides[4].solution).toEqual([
      [0, 1, 0, 1, 0],
      [1, 0, 1, 0, 1],
      [0, 0, 0, 0, 0],
      [1, 0, 0, 0, 1],
      [0, 1, 1, 1, 0],
    ]);
  });

  it('reads lesson 1.3 around Sawi\'s face: one lamp, named faces, rows lit one by one', () => {
    const [s3, s4, , s6] = lesson('1.3').slides.slice(2, 6);
    expect(s3.kind).toBe('bits');
    expect(s3.single).toBe(true);
    expect(s3.nextAfterFirstTap).toBe(true);
    expect(s3.success.text.split('‖')).toHaveLength(3);
    expect(s4.faces.map((f: { name: string }) => f.name)).toEqual(['سعيد', 'متعجب', 'حزين']);
    expect(s4.faces[1].grid[4]).toEqual([0, 1, 1, 1, 0]);
    expect(s6.rowReveal).toBe(true);
  });

  it('keeps every parent note: 2.2 has a second one about the keyboard language (PR #13)', () => {
    const off = lesson('2.2').slides.find((x: { parentNotes?: unknown[] }) => x.parentNotes);
    expect(off.parentNotes).toHaveLength(2);
    expect(off.parentNote).toBe(off.parentNotes[0].text);
    expect(off.parentNotes[1].topic).toBe('لغة الكتابة');
    expect(off.parentNotes[1].text).toContain('Alt + Shift');
  });
});
