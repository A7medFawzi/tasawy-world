import map from '@/content/characters/map.json';
import type { CharacterImage, Slide } from './lesson-types';

interface Entry {
  src: string;
  alt: string;
  aspect: number;
  plate?: boolean;
  pose?: 'sitting';
}

const assets = map.assets as Record<string, Entry>;

/** Fixed heights so scale never changes (CLAUDE.md §8); same rule as scripts/import-lessons.mjs. */
export const STANDING_HEIGHT: Record<string, number> = { sawi: 320, salma: 350, adam: 350, noor: 360 };
export const PLATE = { size: 260, image: 238, right: 72, bottom: 30 } as const;
/** Character column x 900–1256; feet on y 690 (bottom 30). */
export const COLUMN = { left: 900, right: 1256, feet: 690 } as const;

export function characterSrc(asset: string): string {
  return assets[asset]?.src ?? `/art/characters/${asset}.webp`;
}

export function propSrc(key: string): string {
  return `/art/props/${key}.webp`;
}

/** A character pose for the column (feedback states etc.), with the standard size. */
export function figure(asset: string): CharacterImage {
  const e = assets[asset];
  if (!e) throw new Error(`Unknown character asset ${asset}`);
  const who = asset.split('_')[0]!;
  return {
    asset,
    alt: e.alt,
    aspect: e.aspect,
    height: e.plate ? PLATE.image : (STANDING_HEIGHT[who] ?? 320),
    ...(e.plate ? { plate: true } : {}),
  };
}

/** Box of a full-body figure in stage px. */
export function figureBox(c: CharacterImage): { left: number; right: number; top: number; bottom: number } {
  const w = c.height * c.aspect;
  const right = 1280 - (c.right ?? 0);
  const bottom = 720 - (c.bottom ?? 0);
  return { left: right - w, right, top: bottom - c.height, bottom };
}

/** Column figure, centred in the character column with feet on y 690 (CLAUDE.md §8). */
export function columnPlacement(c: CharacterImage): { right: number; bottom: number } {
  if (c.plate) return { right: PLATE.right, bottom: PLATE.bottom };
  const w = c.height * c.aspect;
  const centre = (COLUMN.left + COLUMN.right) / 2;
  return { right: Math.round(1280 - centre - w / 2), bottom: 720 - COLUMN.feet };
}

/** Every image a slide may show, to preload it before the slide starts. */
export function slideImages(slide: Slide): string[] {
  const out = new Set<string>([slide.background.src]);
  const add = (c?: CharacterImage) => c && out.add(characterSrc(c.asset));
  slide.cast?.forEach(add);
  add(slide.column);
  for (const change of Object.values(slide.moods ?? {})) Object.values(change).forEach(add);
  for (const it of slide.panel?.items ?? []) if (it.image?.startsWith('prop_')) out.add(propSrc(it.image));
  if (slide.panel?.image) out.add(slide.panel.image.startsWith('prop_') ? propSrc(slide.panel.image) : characterSrc(slide.panel.image));
  for (const c of slide.sort?.cards ?? []) if (c.image) out.add(propSrc(c.image));
  if (slide.activity) ['sawi_curious', 'sawi_happy', 'sawi_encourage'].forEach((a) => out.add(characterSrc(a)));
  return [...out];
}

/** Resolves when every image is decoded (or failed), or after `timeoutMs`. */
export function preload(srcs: string[], timeoutMs = 2500): Promise<void> {
  const all = Promise.all(
    srcs.map((src) => {
      const img = new Image();
      img.src = src;
      return img.decode().catch(() => undefined);
    }),
  ).then(() => undefined);
  return Promise.race([all, new Promise<void>((r) => window.setTimeout(r, timeoutMs))]);
}
