import type { Level, Unit } from './content-types';
import level1 from '@/content/levels/L1.json';
import u1 from '@/content/units/L1-U1.json';
import u2 from '@/content/units/L1-U2.json';
import u3 from '@/content/units/L1-U3.json';
import u4 from '@/content/units/L1-U4.json';

// JSON imports widen string unions; scripts/validate-content.mjs checks the shape.
const levels: Record<string, Level> = { L1: level1 as Level };
const units: Record<string, Unit> = Object.fromEntries(
  ([u1, u2, u3, u4] as Unit[]).map((u) => [u.id, u]),
);

export function getLevel(levelNumber: number): Level | undefined {
  return levels[`L${levelNumber}`];
}

export function getLevelNumbers(): number[] {
  return Object.values(levels).map((l) => l.level);
}

export function getUnitsForLevel(level: Level): Unit[] {
  return level.units.map((id) => {
    const unit = units[id];
    if (!unit) throw new Error(`Unit ${id} listed in ${level.id} has no file in content/units`);
    return unit;
  });
}
