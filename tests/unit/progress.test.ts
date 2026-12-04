import { describe, expect, it } from 'vitest';
import {
  completeLesson,
  completedLessonIds,
  emptyProgress,
  markSlideDone,
  parseProgress,
  resumeSlideId,
  setLastSlide,
} from '@/engine/progress';

const ids = ['s1', 's2', 's3'];

describe('guest progress', () => {
  it('ignores broken or foreign storage', () => {
    expect(parseProgress('not json')).toEqual(emptyProgress());
    expect(parseProgress('{"v":9}')).toEqual(emptyProgress());
    expect(parseProgress(null)).toEqual(emptyProgress());
  });

  it('resumes at the saved slide id', () => {
    const p = setLastSlide(emptyProgress(), 'L1-U1-1.1', 1, 's2');
    expect(resumeSlideId(p, 'L1-U1-1.1', ids)).toBe('s2');
  });

  it('survives content edits: an unknown saved slide restarts at the first slide', () => {
    const p = setLastSlide(emptyProgress(), 'L1-U1-1.1', 1, 's9');
    expect(resumeSlideId(p, 'L1-U1-1.1', ids)).toBe('s1');
  });

  it('gives one star and restarts a completed lesson from the beginning', () => {
    let p = markSlideDone(emptyProgress(), 'L1-U1-1.1', 1, 's1');
    p = completeLesson(p, 'L1-U1-1.1', 1, 's3');
    expect(p.lessons['L1-U1-1.1']!.stars).toBe(1);
    expect(completedLessonIds(p)).toEqual(new Set(['L1-U1-1.1']));
    expect(resumeSlideId(p, 'L1-U1-1.1', ids)).toBe('s1');
  });

  it('stores ids and states only, never anything typed', () => {
    const p = markSlideDone(emptyProgress(), 'L1-U1-1.1', 1, 's1');
    expect(Object.keys(p.lessons['L1-U1-1.1']!).sort()).toEqual(['doneSlides', 'lastSlideId', 'lessonVersion', 'stars', 'status', 'updatedAt']);
  });
});
