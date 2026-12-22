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

const GUEST_KEY = 'tasawy.guest.progress';

/**
 * Where progress is kept on this device. Guest: one key. A child who signed in with a PIN (lib/child-session): their
 * own key, a copy of what the server holds, so lessons keep working offline; lib/sync pushes the changes.
 */
function storageKey(): string {
  try {
    const raw = window.sessionStorage.getItem('tasawy.activeChild');
    const id = raw ? (JSON.parse(raw) as { id?: string }).id : undefined;
    return id ? `tasawy.child.${id}.progress` : GUEST_KEY;
  } catch {
    return GUEST_KEY;
  }
}

let saveListener: ((p: GuestProgress) => void) | null = null;
/** lib/sync registers here to push saved progress of a signed-in child; guests never have a listener. */
export function setSaveListener(fn: ((p: GuestProgress) => void) | null): void {
  saveListener = fn;
}

/** Progress kept under a given key (used for a child's cache and for the guest copy). */
export function loadProgressFor(key: string): GuestProgress {
  try {
    return parseProgress(window.localStorage.getItem(key));
  } catch {
    return emptyProgress();
  }
}
export function saveProgressFor(key: string, progress: GuestProgress): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(progress));
  } catch {
    /* storage blocked */
  }
}
export const childProgressKey = (childId: string) => `tasawy.child.${childId}.progress`;
export const GUEST_PROGRESS_KEY = GUEST_KEY;

/** Best result per lesson: completed beats started; then more stars; then the newer save. */
export function mergeLesson(a: LessonProgress | undefined, b: LessonProgress | undefined): LessonProgress | undefined {
  if (!a || !b) return a ?? b;
  const rank = (l: LessonProgress) => (l.status === 'completed' ? 1 : 0);
  let win = b, other = a;
  if (rank(a) !== rank(b)) { if (rank(a) > rank(b)) { win = a; other = b; } }
  else if (a.stars !== b.stars) { if (a.stars > b.stars) { win = a; other = b; } }
  else if (a.updatedAt > b.updatedAt) { win = a; other = b; }
  const sameSpot = win.lessonVersion === other.lessonVersion && win.lastSlideId === other.lastSlideId;
  return { ...win, stars: Math.max(win.stars, other.stars), doneSlides: sameSpot ? [...new Set([...win.doneSlides, ...other.doneSlides])] : win.doneSlides };
}
export function mergeProgress(a: GuestProgress, b: GuestProgress): GuestProgress {
  const lessons: Record<string, LessonProgress> = {};
  for (const id of new Set([...Object.keys(a.lessons), ...Object.keys(b.lessons)])) lessons[id] = mergeLesson(a.lessons[id], b.lessons[id])!;
  return { v: 1, lessons };
}
export const hasProgress = (p: GuestProgress) => Object.keys(p.lessons).length > 0;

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
    return parseProgress(window.localStorage.getItem(storageKey()));
  } catch {
    return emptyProgress();
  }
}

export function saveProgress(progress: GuestProgress): void {
  try {
    window.localStorage.setItem(storageKey(), JSON.stringify(progress));
  } catch {
    // Private mode or storage blocked: the lesson still works, progress just isn't kept.
  }
  saveListener?.(progress);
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
