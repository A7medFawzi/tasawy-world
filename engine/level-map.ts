import type { GuidePlacement, Level, StagePoint, Unit } from '@/lib/content-types';

export type StationState = 'done' | 'current' | 'locked';

export interface StationView extends StagePoint {
  lessonId: string;
  lessonNumber: string;
  /** 1-based position along the path. */
  index: number;
  unitId: string;
  state: StationState;
  guide: Required<GuidePlacement>;
}

export interface UnitView {
  unit: Unit;
  complete: boolean;
}

export interface LevelMapView {
  stations: StationView[];
  units: UnitView[];
  completedCount: number;
  total: number;
  current: StationView | undefined;
}

/**
 * Works out the state of every station on a level path.
 * Lessons unlock in path order: every completed lesson is "done", the first lesson
 * that is not completed is "current", and everything after it is "locked".
 * Progress is keyed by lesson id (never by index), so it survives content edits.
 */
export function buildLevelMap(level: Level, units: Unit[], completed: ReadonlySet<string>): LevelMapView {
  const lessonIndex = new Map<string, { unitId: string; number: string }>();
  for (const unit of units) {
    for (const lesson of unit.lessons) lessonIndex.set(lesson.id, { unitId: unit.id, number: lesson.number });
  }

  let currentAssigned = false;
  const stations: StationView[] = level.map.stations.map((station, i) => {
    const lesson = lessonIndex.get(station.lesson);
    if (!lesson) throw new Error(`Station ${station.lesson} is not a lesson of ${level.id}`);
    let state: StationState;
    if (completed.has(station.lesson) && !currentAssigned) state = 'done';
    else if (!currentAssigned) {
      state = 'current';
      currentAssigned = true;
    } else state = 'locked';
    const guide = { side: station.guide?.side ?? 'right', below: station.guide?.below ?? false } as const;
    return { x: station.x, y: station.y, guide, lessonId: station.lesson, lessonNumber: lesson.number, index: i + 1, unitId: lesson.unitId, state };
  });

  const unitViews = units.map((unit) => ({
    unit,
    complete: unit.lessons.every((l) => stations.find((s) => s.lessonId === l.id)?.state === 'done'),
  }));

  return {
    stations,
    units: unitViews,
    completedCount: stations.filter((s) => s.state === 'done').length,
    total: stations.length,
    current: stations.find((s) => s.state === 'current'),
  };
}
