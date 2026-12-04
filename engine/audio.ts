import manifest from '@/content/audio/manifest.json';

/**
 * Voice lines (CLAUDE.md §9). A line plays only when the child has just tapped (Next, the start
 * button or «اسمع مرة أخرى»), never on page load (founder decision, 4 Dec 2026).
 * Lines without a file fall back to text with estimated timing, and no request is made for them.
 */

const available = new Set<string>((manifest as { files: string[] }).files);

/** URL of a line's audio file, or null if it has not been generated yet. */
export function audioUrl(lessonId: string, file: string): string | null {
  if (!available.has(file)) return null;
  const [level, unit, number] = lessonId.split('-');
  return `/audio/${level}/${unit}/${number}/${file}`;
}

let current: HTMLAudioElement | null = null;

export function stopVoice(): void {
  if (current) {
    current.pause();
    current = null;
  }
}

/** Plays a line and resolves with its duration in ms (or null if it cannot play). */
export function playVoice(url: string): Promise<number | null> {
  stopVoice();
  const audio = new Audio(url);
  current = audio;
  return new Promise((resolve) => {
    const fail = () => resolve(null);
    audio.addEventListener('loadedmetadata', () => resolve(Number.isFinite(audio.duration) ? audio.duration * 1000 : null), { once: true });
    audio.addEventListener('error', fail, { once: true });
    audio.play().catch(fail);
  });
}
