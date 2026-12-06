import { describe, expect, it } from 'vitest';
import { getLesson, getLessonIds } from '../../lib/lessons';
import { longestRun, mixed, quizOrder } from '../../lib/mix';

describe('mixed order of options and cards', () => {
  it('is stable for the same content and never the source order', () => {
    const items = ['a', 'b', 'c', 'd'];
    expect(mixed(items, 'x')).toEqual(mixed(items, 'x'));
    for (const seed of ['1', '2', '3', '4', '5']) expect(mixed(items, seed)).not.toEqual(items);
  });

  it('never puts three cards of one bucket side by side', () => {
    const cards = ['a1', 'a2', 'a3', 'a4', 'b1', 'b2', 'b3', 'b4'];
    for (const seed of ['L1', 'L2', 'L3', 'L4', 'L5']) {
      const out = mixed(cards, seed, (c) => c[0]!);
      expect(longestRun(out, (c) => c[0]!)).toBeLessThanOrEqual(2);
    }
  });

  it('spreads the right answer of the Level 1 quizzes over all positions', () => {
    const at = new Map<number, number>();
    for (const id of getLessonIds()) {
      for (const s of getLesson(id)!.slides) {
        if (!s.quiz || s.quiz.explore) continue;
        const shownAt = quizOrder(s.quiz.options).findIndex((o) => o.correct);
        at.set(shownAt, (at.get(shownAt) ?? 0) + 1);
      }
    }
    const total = [...at.values()].reduce((a, b) => a + b, 0);
    expect(total).toBeGreaterThan(20);
    // no position holds most of the right answers, as the first one did before
    for (const n of at.values()) expect(n / total).toBeLessThan(0.5);
  });
});
