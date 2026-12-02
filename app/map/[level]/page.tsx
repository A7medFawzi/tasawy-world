import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getLevel, getLevelNumbers, getUnitsForLevel } from '@/lib/content';
import { MapScreen } from '@/components/LevelMap/MapScreen';
import { getLessonIds } from '@/lib/lessons';

export const dynamicParams = false;

export function generateStaticParams() {
  return getLevelNumbers().map((n) => ({ level: String(n) }));
}

export async function generateMetadata({ params }: { params: Promise<{ level: string }> }): Promise<Metadata> {
  const level = getLevel(Number((await params).level));
  return { title: level ? `${level.title} · عالم تَسَاوِي` : 'عالم تَسَاوِي' };
}

export default async function LevelMapPage({ params }: { params: Promise<{ level: string }> }) {
  const level = getLevel(Number((await params).level));
  if (!level) notFound();
  return (
    <Suspense>
      <MapScreen level={level} units={getUnitsForLevel(level)} available={getLessonIds()} />
    </Suspense>
  );
}
