'use client';

import { getActiveChild, guestChosen } from '@/lib/child-session';
import { SIGNUP_ENABLED } from '@/lib/features';
import { getDeviceId } from '@/lib/supabase';
import { useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { completedLessonIds, loadProgress } from '@/engine/progress';
import type { Level, Unit } from '@/lib/content-types';
import { buildLevelMap } from '@/engine/level-map';
import { Stage } from '@/components/Stage/Stage';
import { LevelMap } from './LevelMap';
import { OfflineDialog } from '@/components/Offline/OfflineDialog';
import { topUpAudio } from '@/lib/offline';

/**
 * The level map screen. Progress comes from guest progress on this device (CLAUDE.md §3 rule 9).
 *
 * `?demo=board` shows the state drawn on board Map-L1 (unit 1 done, lesson 2.1 current)
 * so the screen can be compared with the design. `?demo=<lesson id>` (e.g. `?demo=L1-U4-4.4`)
 * previews the map with that lesson current. Both read and store nothing.
 */
export function MapScreen({ level, units, available }: { level: Level; units: Unit[]; available: string[] }) {
  const router = useRouter();
  const demo = useSearchParams().get('demo');
  const [saved, setSaved] = useState<string[]>([]);
  const [offlineOpen, setOfflineOpen] = useState(false);
  // audio recorded since a unit was downloaded is fetched when the child is online (quietly, nothing is shown)
  useEffect(() => void topUpAudio(), []);
  // A family device with nobody chosen (the installed app opens here): ask who is learning. Offline, the map stays.
  useEffect(() => {
    if (SIGNUP_ENABLED && !demo && navigator.onLine && getDeviceId() && !getActiveChild() && !guestChosen()) router.replace('/who');
  }, [demo, router]);
  useEffect(() => {
    const read = () => setSaved([...completedLessonIds(loadProgress())]);
    read();
    window.addEventListener('tasawy:progress', read); // a signed-in child's progress arrived from the server
    return () => window.removeEventListener('tasawy:progress', read);
  }, []);
  const view = useMemo(() => {
    const completed = new Set<string>(demo ? demoCompleted(demo, units) : saved);
    return buildLevelMap(level, units, completed);
  }, [demo, saved, level, units]);
  const lessons = new Set(available);

  return (
    <main className="tasawi-kids">
      <Stage label={`خريطة ${level.title}`}>
        <LevelMap
          level={level}
          view={view}
          isAvailable={(id) => lessons.has(id)}
          onOpenLesson={(id) => lessons.has(id) && router.push(`/lesson/${id}`)}
          onOpenParents={() => router.push('/parents')}
          onOpenOffline={() => setOfflineOpen(true)}
        />
        {offlineOpen && <OfflineDialog units={units} onClose={() => setOfflineOpen(false)} />}
      </Stage>
    </main>
  );
}

function demoCompleted(demo: string | null, units: Unit[]): string[] {
  if (!demo) return [];
  const ids = units.flatMap((u) => u.lessons.map((l) => l.id));
  if (demo === 'board') return units[0]?.lessons.map((l) => l.id) ?? [];
  const i = ids.indexOf(demo);
  return i > 0 ? ids.slice(0, i) : [];
}
