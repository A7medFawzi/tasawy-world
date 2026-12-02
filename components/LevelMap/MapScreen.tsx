'use client';

import { useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import type { Level, Unit } from '@/lib/content-types';
import { buildLevelMap } from '@/engine/level-map';
import { Stage } from '@/components/Stage/Stage';
import { LevelMap } from './LevelMap';

/**
 * The level map screen. Saved progress arrives in step 2 (guest mode, on-device only);
 * until then a new visitor sees the first lesson as current.
 *
 * `?demo=board` shows the state drawn on board Map-L1 (unit 1 done, lesson 2.1 current)
 * so the screen can be compared with the design. `?demo=<lesson id>` (e.g. `?demo=L1-U4-4.4`)
 * previews the map with that lesson current. Both read and store nothing.
 */
export function MapScreen({ level, units }: { level: Level; units: Unit[] }) {
  const demo = useSearchParams().get('demo');
  const view = useMemo(() => {
    const completed = new Set<string>(demoCompleted(demo, units));
    return buildLevelMap(level, units, completed);
  }, [demo, level, units]);

  return (
    <main className="tasawi-kids">
      <Stage label={`خريطة ${level.title}`}>
        <LevelMap level={level} view={view} />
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
