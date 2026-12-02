import { describe, expect, it } from 'vitest';
import { buildLevelMap } from '@/engine/level-map';
import { getLevel, getUnitsForLevel } from '@/lib/content';

const level = getLevel(1)!;
const units = getUnitsForLevel(level);
const unit1 = units[0]!.lessons.map((l) => l.id);

describe('buildLevelMap', () => {
  it('has 18 stations for level 1', () => {
    const view = buildLevelMap(level, units, new Set());
    expect(view.total).toBe(18);
  });

  it('makes the first lesson current for a new visitor', () => {
    const view = buildLevelMap(level, units, new Set());
    expect(view.stations.map((s) => s.state)).toEqual(['current', ...Array(17).fill('locked')]);
    expect(view.completedCount).toBe(0);
    expect(view.units.every((u) => !u.complete)).toBe(true);
  });

  it('matches board Map-L1 when unit 1 is complete', () => {
    const view = buildLevelMap(level, units, new Set(unit1));
    expect(view.completedCount).toBe(4);
    expect(view.current?.lessonId).toBe('L1-U2-2.1');
    expect(view.current?.index).toBe(5);
    expect(view.units.map((u) => u.complete)).toEqual([true, false, false, false]);
  });

  it('keeps lessons after the current one locked even if they were completed', () => {
    const view = buildLevelMap(level, units, new Set(['L1-U1-1.1', 'L1-U1-1.3']));
    expect(view.stations.slice(0, 3).map((s) => s.state)).toEqual(['done', 'current', 'locked']);
  });

  it('ignores unknown lesson ids in saved progress', () => {
    const view = buildLevelMap(level, units, new Set(['L9-U9-9.9']));
    expect(view.current?.lessonId).toBe('L1-U1-1.1');
  });

  it('has no current station once every lesson is done', () => {
    const all = new Set(units.flatMap((u) => u.lessons.map((l) => l.id)));
    const view = buildLevelMap(level, units, all);
    expect(view.current).toBeUndefined();
    expect(view.completedCount).toBe(18);
    expect(view.units.every((u) => u.complete)).toBe(true);
  });
});

describe('level map layout', () => {
  it('keeps stations far enough apart that their 96px tap areas never overlap', () => {
    const stations = level.map.stations;
    for (const a of stations) {
      for (const b of stations) {
        if (a === b) continue;
        expect(Math.hypot(a.x - b.x, a.y - b.y), `${a.lesson} ↔ ${b.lesson}`).toBeGreaterThanOrEqual(96);
      }
    }
  });
});
