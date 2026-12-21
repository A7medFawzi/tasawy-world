import { childProgressKey, GUEST_PROGRESS_KEY, hasProgress, loadProgressFor, mergeProgress, saveProgressFor, type GuestProgress, type LessonProgress } from '@/engine/progress';
import { getSupabase } from '@/lib/supabase';

/**
 * Progress sync for a child who signed in with a PIN: the server's `progress` rows and the device copy are merged
 * (best result per lesson, never losing a completed lesson), then whatever the server lacks is pushed. Only lesson id,
 * version, last slide id, status and stars travel: nothing the child typed. Needs the parent's session (RLS).
 * Not stored on the server yet: the list of finished slides (it stays on the device); see status.md.
 */
interface Row { lesson_id: string; lesson_version: number; last_slide_id: string | null; status: 'started' | 'completed'; stars: number; updated_at: string }

const toLesson = (r: Row): LessonProgress => ({ lessonVersion: r.lesson_version, status: r.status, lastSlideId: r.last_slide_id ?? '', doneSlides: [], stars: r.stars, updatedAt: r.updated_at });
const toRow = (childId: string, id: string, l: LessonProgress) => ({ profile_id: childId, lesson_id: id, lesson_version: l.lessonVersion, last_slide_id: l.lastSlideId, status: l.status, stars: l.stars, updated_at: l.updatedAt });

const sameOnServer = (a: LessonProgress | undefined, b: LessonProgress | undefined) =>
  !!a && !!b && a.status === b.status && a.stars === b.stars && a.lastSlideId === b.lastSlideId && a.lessonVersion === b.lessonVersion;

/** What the server is known to hold for the child in this tab, to push only the lessons that changed. */
const known = new Map<string, Record<string, LessonProgress>>();

export async function pushLessons(childId: string, lessons: Record<string, LessonProgress>): Promise<boolean> {
  const ids = Object.keys(lessons);
  if (!ids.length) return true;
  const sb = await getSupabase();
  const { error } = await sb.from('progress').upsert(ids.map((id) => toRow(childId, id, lessons[id]!)), { onConflict: 'profile_id,lesson_id' });
  if (error) return false;
  known.set(childId, { ...(known.get(childId) ?? {}), ...lessons });
  return true;
}

/** Pull, merge into the device copy, push what the server lacks. Returns the merged progress (or null when offline). */
export async function syncChild(childId: string): Promise<GuestProgress | null> {
  try {
    const sb = await getSupabase();
    const { data, error } = await sb.from('progress').select('lesson_id, lesson_version, last_slide_id, status, stars, updated_at').eq('profile_id', childId);
    if (error) return null;
    const remote: GuestProgress = { v: 1, lessons: Object.fromEntries((data as Row[]).map((r) => [r.lesson_id, toLesson(r)])) };
    const merged = mergeProgress(loadProgressFor(childProgressKey(childId)), remote);
    saveProgressFor(childProgressKey(childId), merged);
    known.set(childId, remote.lessons);
    const stale: Record<string, LessonProgress> = {};
    for (const [id, l] of Object.entries(merged.lessons)) if (!sameOnServer(l, remote.lessons[id])) stale[id] = l;
    await pushLessons(childId, stale);
    return merged;
  } catch {
    return null;
  }
}

/** Called after every save of a signed-in child: pushes the lessons that changed since the server last had them. */
let timer: ReturnType<typeof setTimeout> | null = null;
export function queuePush(childId: string, p: GuestProgress) {
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => {
    const k = known.get(childId) ?? {};
    const changed: Record<string, LessonProgress> = {};
    for (const [id, l] of Object.entries(p.lessons)) if (!sameOnServer(l, k[id]) || (k[id] && l.updatedAt > k[id]!.updatedAt && l.status !== k[id]!.status)) changed[id] = l;
    void pushLessons(childId, changed);
  }, 800);
}

/** Moves the guest progress of this device into a child's progress (merge). The guest copy stays until the parent says so. */
export async function transferGuestToChild(childId: string): Promise<boolean> {
  const guest = loadProgressFor(GUEST_PROGRESS_KEY);
  if (!hasProgress(guest)) return true;
  const sb = await getSupabase();
  const { data, error } = await sb.from('progress').select('lesson_id, lesson_version, last_slide_id, status, stars, updated_at').eq('profile_id', childId);
  if (error) return false;
  const remote: GuestProgress = { v: 1, lessons: Object.fromEntries((data as Row[]).map((r) => [r.lesson_id, toLesson(r)])) };
  const merged = mergeProgress(mergeProgress(loadProgressFor(childProgressKey(childId)), remote), guest);
  const ok = await pushLessons(childId, merged.lessons);
  if (ok) saveProgressFor(childProgressKey(childId), merged);
  return ok;
}

export const clearGuestProgress = () => { try { window.localStorage.removeItem(GUEST_PROGRESS_KEY); } catch { /* ignore */ } };
export const guestHasProgress = () => hasProgress(loadProgressFor(GUEST_PROGRESS_KEY));
