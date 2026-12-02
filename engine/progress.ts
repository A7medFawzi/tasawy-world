/**
 * Guest progress, stored on this device only (CLAUDE.md §3 rule 9). Keyed by lesson id and
 * slide id, never by index, so it survives content edits (§7). Nothing the child types is stored.
 */

export interface LessonProgress {
  lessonVersion: number;
  status: 'started' | 'completed';
  lastSlideId: string;
  /** Slides whose completion rule was met. */
  doneSlides: string[];
  stars: number;
  updatedAt: string;
}

export interface GuestProgress {
  v: 1;
  lessons: Record<string, LessonProgress>;
}

const KEY = 'tasawy.guest.progress';

export function emptyProgress(): GuestProgress {
  return { v: 1, lessons: {} };
}

export function parseProgress(raw: string | null): GuestProgress {
  if (!raw) return emptyProgress();
  try {
    const data = JSON.parse(raw) as Partial<GuestProgress>;
    if (data?.v !== 1 || typeof data.lessons !== 'object' || data.lessons === null) return emptyProgress();
    return { v: 1, lessons: data.lessons };
  } catch {
    return emptyProgress();
  }
}

export function loadProgress(): GuestProgress {
  try {
    return parseProgress(window.localStorage.getItem(KEY));
  } catch {
    return emptyProgress();
  }
}

export function saveProgress(progress: GuestProgress): void {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(progress));
  } catch {
    // Private mode or storage blocked: the lesson still works, progress just isn't kept.
  }
}

const now = () => new Date().toISOString();

export function markSlideDone(p: GuestProgress, lessonId: string, lessonVersion: number, slideId: string): GuestProgress {
  const prev = p.lessons[lessonId];
  const doneSlides = prev?.doneSlides.includes(slideId) ? prev.doneSlides : [...(prev?.doneSlides ?? []), slideId];
  return {
    ...p,
    lessons: {
      ...p.lessons,
      [lessonId]: {
        lessonVersion,
        status: prev?.status ?? 'started',
        lastSlideId: slideId,
        doneSlides,
        stars: prev?.stars ?? 0,
        updatedAt: now(),
      },
    },
  };
}

export function setLastSlide(p: GuestProgress, lessonId: string, lessonVersion: number, slideId: string): GuestProgress {
  const prev = p.lessons[lessonId];
  return {
    ...p,
    lessons: {
      ...p.lessons,
      [lessonId]: {
        lessonVersion,
        status: prev?.status ?? 'started',
        lastSlideId: slideId,
        doneSlides: prev?.doneSlides ?? [],
        stars: prev?.stars ?? 0,
        updatedAt: now(),
      },
    },
  };
}

/** One star per lesson (activities.md §3). */
export function completeLesson(p: GuestProgress, lessonId: string, lessonVersion: number, lastSlideId: string): GuestProgress {
  const prev = p.lessons[lessonId];
  return {
    ...p,
    lessons: {
      ...p.lessons,
      [lessonId]: {
        lessonVersion,
        status: 'completed',
        lastSlideId,
        doneSlides: prev?.doneSlides ?? [],
        stars: 1,
        updatedAt: now(),
      },
    },
  };
}

export function completedLessonIds(p: GuestProgress): Set<string> {
  return new Set(Object.entries(p.lessons).filter(([, l]) => l.status === 'completed').map(([id]) => id));
}

/**
 * Where to resume a lesson: the saved slide if it still exists in this version of the content,
 * else the first slide. A completed lesson starts again from the beginning.
 */
export function resumeSlideId(p: GuestProgress, lessonId: string, slideIds: string[]): string {
  const saved = p.lessons[lessonId];
  const first = slideIds[0]!;
  if (!saved || saved.status === 'completed') return first;
  return slideIds.includes(saved.lastSlideId) ? saved.lastSlideId : first;
}
