import type { Lesson } from './lesson-types';
import l11 from '@/content/lessons/L1/U1/1.1.json';
import l12 from '@/content/lessons/L1/U1/1.2.json';
import l13 from '@/content/lessons/L1/U1/1.3.json';
import l14 from '@/content/lessons/L1/U1/1.4.json';
import l21 from '@/content/lessons/L1/U2/2.1.json';
import l22 from '@/content/lessons/L1/U2/2.2.json';
import l23 from '@/content/lessons/L1/U2/2.3.json';
import l24 from '@/content/lessons/L1/U2/2.4.json';
import l31 from '@/content/lessons/L1/U3/3.1.json';
import l32 from '@/content/lessons/L1/U3/3.2.json';
import l33 from '@/content/lessons/L1/U3/3.3.json';
import l34 from '@/content/lessons/L1/U3/3.4.json';
import l35 from '@/content/lessons/L1/U3/3.5.json';
import l41 from '@/content/lessons/L1/U4/4.1.json';
import l42 from '@/content/lessons/L1/U4/4.2.json';
import l43 from '@/content/lessons/L1/U4/4.3.json';
import l44 from '@/content/lessons/L1/U4/4.4.json';
import l45 from '@/content/lessons/L1/U4/4.5.json';

// JSON imports widen string unions; scripts/validate-content.mjs checks the shape.
const all = [l11, l12, l13, l14, l21, l22, l23, l24, l31, l32, l33, l34, l35, l41, l42, l43, l44, l45] as unknown as Lesson[];
const byId = new Map(all.map((l) => [l.id, l]));

export function getLesson(id: string): Lesson | undefined {
  return byId.get(id);
}

/** Ids of lessons that exist as content (unit 4 arrives in the next part of step 3). */
export function getLessonIds(): string[] {
  return all.map((l) => l.id);
}
