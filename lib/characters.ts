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
export const STANDING_HEIGHT: Record<string, number> = { sawi: 320, salma: 350, adam: 350, noor: 380, keeper: 380 };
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

/* ---------- the column follows whoever is speaking (founder, 27 Dec 2026) ---------- */

type Moment = 'celebrate' | 'greet' | 'ask' | 'explain';
const POSES: Record<string, Record<Moment, string>> = {
  sawi: { celebrate: 'sawi_celebrate', greet: 'sawi_wave', ask: 'sawi_curious', explain: 'sawi_point' },
  salma: { celebrate: 'salma_celebrate', greet: 'salma_welcome', ask: 'salma_thinking', explain: 'salma_idea' },
  adam: { celebrate: 'adam_celebrate', greet: 'adam_wave', ask: 'adam_ask', explain: 'adam_point' },
  noor: { celebrate: 'noor_celebrate', greet: 'noor_welcome', ask: 'noor_neutral', explain: 'noor_explain' },
  keeper: { celebrate: 'keeper_happy', greet: 'keeper_welcome', ask: 'keeper_idle', explain: 'keeper_point' },
};
function momentOf(text: string, celebrating: boolean): Moment {
  const bare = text.replace(/[\u064B-\u0652]/g, '');
  if (celebrating) return 'celebrate';
  if (/إلى اللقاء|مرحبا|أهلا|صباح الخير|مساء الخير/.test(bare)) return 'greet';
  return /؟[»‖\s]*$/.test(bare) ? 'ask' : 'explain';
}
const whoIs = (asset: string) => asset.split('_')[0]!;

/**
 * The column character for a line: the pose already chosen if it is the speaker's, else the slide's own column
 * character if that is the speaker, else a pose of the speaker's for the moment. A speaker is never stood in for
 * by someone else. Lines said together or by the narrator keep the chosen pose, as does a slide marked
 * `keepColumn` (the slide is about that character, another one only comments).
 */
export function speakerColumn(slide: Slide, chosen: CharacterImage, speaker: string | undefined, text: string, celebrating = false): CharacterImage {
  const poses = speaker ? POSES[speaker] : undefined;
  if (!poses || slide.keepColumn || whoIs(chosen.asset) === speaker) return chosen;
  // Noor (380 px) under a long question leaves no room for the bubble (3.4 s6): the picture stays
  // until the lesson is rebuilt and the line split into two bubbles.
  if (speaker === 'noor' && slide.template === 'question' && text.length > 40) return chosen;
  const moment = momentOf(text, celebrating || slide.template === 'celebrate');
  // the slide's own picture of the speaker, unless it celebrates and there is nothing to celebrate yet (3.4)
  if (slide.column && whoIs(slide.column.asset) === speaker && (moment === 'celebrate' || !slide.column.asset.endsWith('_celebrate'))) return slide.column;
  return figure(poses[moment]);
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
  // a question opens on Sawi (LessonPlayer columnCharacter), then the column follows the speaker
  const base = slide.activity && slide.template === 'question' ? figure('sawi_curious') : slide.column;
  if (base) for (const l of slide.lines) add(speakerColumn(slide, base, l.speaker, l.text));
  for (const change of Object.values(slide.moods ?? {})) Object.values(change).forEach(add);
  // 4.5 routine: Sawi shows full-body in the column after a run (cold: coat, sunny: no coat)
  if (slide.routine) ['sawi_coat', 'sawi_light'].forEach((a) => out.add(characterSrc(a)));
  for (const it of slide.panel?.items ?? []) if (it.image?.startsWith('prop_')) out.add(propSrc(it.image));
  if (slide.panel?.image) out.add(slide.panel.image.startsWith('prop_') ? propSrc(slide.panel.image) : characterSrc(slide.panel.image));
  for (const c of slide.sort?.cards ?? []) if (c.image) out.add(propSrc(c.image));
  for (const o of slide.quiz?.options ?? []) if (o.image) out.add(o.image);
  if (slide.activity) ['sawi_curious', 'sawi_celebrate', 'sawi_encourage'].forEach((a) => out.add(characterSrc(a)));
  // Sawi may talk from his plate portrait on a long column line (CLAUDE.md §8).
  if (slide.template !== 'scene' && slide.template !== 'reflection' && slide.lines.some((l) => l.speaker === 'sawi')) out.add(characterSrc('sawi_happy'));
  return [...out];
}

/* ---------- image loading (founder feedback, 4 Dec 2026) ---------- */

/** Longest wait for a slide's background before the slide starts anyway. */
export const LOAD_LIMIT_MS = 12_000;
/** Show a small loading indicator if loading takes longer than this. */
export const LOAD_INDICATOR_MS = 600;

const loads = new Map<string, Promise<boolean>>();
const loaded = new Set<string>();

/** Loads and decodes one image once per page; resolves true when it can be shown. */
export function loadImage(src: string): Promise<boolean> {
  let p = loads.get(src);
  if (!p) {
    p = new Promise<boolean>((resolve) => {
      const img = new Image();
      img.onload = () => {
        img
          .decode()
          .catch(() => undefined)
          .then(() => {
            loaded.add(src);
            resolve(true);
          });
      };
      img.onerror = () => resolve(false);
      img.src = src;
    });
    loads.set(src, p);
  }
  return p;
}

export function isImageLoaded(src: string): boolean {
  return loaded.has(src);
}

/** Resolves when every image has loaded (or failed), or after `timeoutMs`. */
export function preload(srcs: string[], timeoutMs = LOAD_LIMIT_MS): Promise<void> {
  const all = Promise.all(srcs.map(loadImage)).then(() => undefined);
  return Promise.race([all, new Promise<void>((r) => window.setTimeout(r, timeoutMs))]);
}

/**
 * Loads the images of the first `firstCount` slides behind the «ابدأ» screen (founder, 22 Dec: the first
 * page stays light; the rest of the lesson is fetched slide by slide with `preloadSlide`, or all at once when
 * the child downloads the unit for offline play).
 */
export async function preloadLesson(slides: Slide[], startIndex: number, onFirstReady: () => void, firstCount = 2): Promise<void> {
  const order = [...slides.slice(startIndex), ...slides.slice(0, startIndex)];
  await preload(order.slice(0, firstCount).flatMap(slideImages));
  onFirstReady();
}

/** Loads one slide's images in the background (the next slide while the child is on this one). */
export function preloadSlide(slide: Slide | undefined): void {
  if (slide) void Promise.all(slideImages(slide).map(loadImage));
}
