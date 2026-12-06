/**
 * Mixed order for answer options and cards (founder, Dec 2026).
 *
 * The scripts list the right answer first and group cards by their bucket, so a child could solve
 * an activity from the order alone. The order is mixed here, at render time, so the content keeps
 * the order of the source documents.
 *
 * The mix is seeded by the items' text: the same slide shows the same order every time (on every
 * device, after a reload, in tests and in the board comparison); only the content changes it.
 */

/** A seeded Fisher–Yates shuffle (no Math.random, so server and browser render the same order). */
export function seededShuffle<T>(items: readonly T[], seed: string): T[] {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    h = (Math.imul(h, 1103515245) + 12345) >>> 0;
    const j = (h >>> 8) % (i + 1);
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

/** The longest run of neighbours that share a group. */
export function longestRun<T>(items: readonly T[], group: (x: T) => string): number {
  let best = 0;
  let run = 0;
  items.forEach((x, i) => {
    run = i > 0 && group(items[i - 1]!) === group(x) ? run + 1 : 1;
    best = Math.max(best, run);
  });
  return best;
}

/**
 * Items in a mixed order that never matches the source order, and, when `group` is given (the
 * bucket or folder a card belongs to), never puts more than two cards of one group side by side.
 */
export function mixed<T>(items: readonly T[], seed: string, group?: (x: T) => string): T[] {
  if (items.length < 2) return items.slice();
  let fallback: T[] | null = null;
  for (let attempt = 0; attempt < 60; attempt++) {
    const out = seededShuffle(items, `${seed}#${attempt}`);
    if (out.every((x, i) => x === items[i])) continue;
    fallback ??= out;
    if (!group || longestRun(out, group) <= 2) return out;
  }
  return fallback ?? [...items.slice(1), items[0]!];
}

/** The quiz options as shown: mixed, except «no wrong answer» questions, which keep the script order. */
export function quizOrder<T extends { text: string }>(options: readonly T[], explore?: boolean): T[] {
  return explore ? options.slice() : mixed(options, options.map((o) => o.text).join('|'));
}
