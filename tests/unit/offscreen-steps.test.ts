import { describe, expect, it } from 'vitest';
import { getLesson, getLessonIds } from '../../lib/lessons';

const plain = (t: string) => t.replace(/[ً-ْ]/g, '').replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim();

describe('off-screen slides', () => {
  // Founder (Dec 2026): 2.1 and 2.3 lost their first instruction. Every sentence read in the panel
  // must be on screen as a step (or the steps come from the doc's «خطوات على الشاشة»).
  for (const id of getLessonIds()) {
    const lesson = getLesson(id)!;
    for (const s of lesson.slides) {
      if (!s.offscreen) continue;
      it(`${id} ${s.id}: every sentence read in the panel is shown`, () => {
        const off = s.offscreen!;
        const read = s.lines.slice(off.panelFrom, off.panelFrom + off.panelLines).flatMap((l) => l.sentences ?? [l.text]);
        const shown = plain(off.steps.join(' '));
        const missing = read.filter((x) => {
          const words = plain(x).split(' ');
          const hit = words.filter((w) => shown.split(' ').includes(w)).length;
          return hit / words.length < 0.6;
        });
        expect(missing).toEqual([]);
      });
    }
  }
});
