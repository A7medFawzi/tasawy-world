import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getLesson, getLessonIds } from '@/lib/lessons';
import { getLevel, getUnitsForLevel } from '@/lib/content';
import { LessonPlayer } from '@/components/lesson/LessonPlayer';

export const dynamicParams = false;

export function generateStaticParams() {
  return getLessonIds().map((id) => ({ id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const lesson = getLesson((await params).id);
  return { title: lesson ? `${lesson.title} · عالم تَسَاوِي` : 'عالم تَسَاوِي' };
}

export default async function LessonPage({ params }: { params: Promise<{ id: string }> }) {
  const lesson = getLesson((await params).id);
  if (!lesson) notFound();
  const level = getLevel(lesson.level)!;
  const units = getUnitsForLevel(level);
  const unit = units.find((u) => u.unit === lesson.unit)!;

  // Path order across the level; only lessons that exist as content can be linked.
  const order = units.flatMap((u) => u.lessons.map((l) => l.id));
  const available = new Set(getLessonIds());
  const nextId = order[order.indexOf(lesson.id) + 1];
  const nextUnit = units.find((u) => u.unit === lesson.unit + 1);

  return (
    <LessonPlayer
      lesson={lesson}
      unit={unit}
      mapHref={`/map/${lesson.level}`}
      nextLessonHref={nextId && available.has(nextId) && nextId.startsWith(`${unit.id}-`) ? `/lesson/${nextId}` : null}
      nextUnitHref={nextUnit && available.has(nextUnit.lessons[0]!.id) ? `/lesson/${nextUnit.lessons[0]!.id}` : null}
    />
  );
}
