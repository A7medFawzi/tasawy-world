import { expect, test, type Page } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

/** «ابدأ» enables once the first two slides' pictures have loaded. */
async function tapStart(page: Page) {
  const start = page.getByRole('button', { name: 'ابدأ' });
  await expect(start).toHaveAttribute('aria-disabled', 'false', { timeout: 15_000 });
  await start.click({ force: true });
}


/**
 * Founder's quality bar (decisions log): nothing touches or overlaps anything else.
 * For every slide of every lesson and every sentence in its bubble:
 * - a bubble that passes over a character keeps its body ≥ 30 px above the top of that character;
 * - its hanging «اسمع مرة أخرى» button may sit in that gap but stays ≥ 8 px clear of every character's box;
 * - it keeps ≥ 24 px from other blocks (scene cards, reflection card);
 * - it stays inside the stage.
 */

const LESSONS = fs
  .readdirSync(path.join(__dirname, '../../content/lessons/L1'), { recursive: true })
  .filter((f) => String(f).endsWith('.json'))
  .map((f) => JSON.parse(fs.readFileSync(path.join(__dirname, '../../content/lessons/L1', String(f)), 'utf8')));

test.use({ viewport: { width: 1280, height: 720 }, reducedMotion: 'reduce' });
test.describe.configure({ mode: 'parallel' });

async function openAt(page: Page, id: string, slideId: string) {
  await page.goto(`/lesson/${id}`);
  await page.evaluate(
    ([lesson, slide]) =>
      localStorage.setItem(
        'tasawy.guest.progress',
        JSON.stringify({ v: 1, lessons: { [lesson!]: { lessonVersion: 1, status: 'started', lastSlideId: slide, doneSlides: [], stars: 0, updatedAt: '' } } }),
      ),
    [id, slideId],
  );
  await page.reload();
  await tapStart(page);
}

const HANG = 20; // «اسمع مرة أخرى» hangs below the bubble

for (const lesson of LESSONS) {
  test(`bubbles keep clear of heads and blocks: ${lesson.id}`, async ({ page }, info) => {
    test.skip(info.project.name !== 'desktop', 'layout is in design pixels; one viewport is enough');
    test.setTimeout(240_000);
    // Real clock (the virtual clock freezes style recalculation), sped up 20× through the test hook.
    await page.addInitScript(() => {
      (window as unknown as { __TASAWY_TIME_SCALE__: number }).__TASAWY_TIME_SCALE__ = 0.05;
    });
    const problems: string[] = [];
    // Any page error (e.g. React «Maximum update depth exceeded») fails the test too.
    page.on('pageerror', (e) => problems.push(`${lesson.id}: page error: ${e.message.slice(0, 160)}`));
    for (const slide of lesson.slides) {
      if (!slide.lines.length) continue;
      await openAt(page, lesson.id, slide.id);
      // A problem counts when two consecutive observations of the same sentence show it
      // (a sentence switch can be caught mid-way when the sequence runs 20× faster).
      const seen = new Map<string, string[]>();
      let prev: { text: string; out: string[] } | null = null;
      for (let t = 0; t < 400; t++) {
        await page.waitForTimeout(60);
        const found = await page.evaluate((hang) => {
          const bubble = [...document.querySelectorAll<HTMLElement>('[data-testid="bubble"]')].find(
            (b) => b.dataset.visible !== 'false' && getComputedStyle(b).visibility !== 'hidden',
          );
          if (!bubble) return null;
          // Layout boxes, not getBoundingClientRect: the virtual clock freezes CSS animations mid-way,
          // and entrance/talk transforms are not part of the layout (stage scale is 1 here).
          const layout = (el: HTMLElement) => {
            let x = 0;
            let y = 0;
            for (let n: HTMLElement | null = el; n && n.dataset.testid !== 'stage'; n = n.offsetParent as HTMLElement | null) {
              x += n.offsetLeft;
              y += n.offsetTop;
            }
            return { left: x, top: y, right: x + el.offsetWidth, bottom: y + el.offsetHeight };
          };
          // CLAUDE.md §8 (5 Dec 2026): the gap is measured from the bubble body; the hanging replay
          // button may sit in it but keeps 8 px from every character's box.
          const b = layout(bubble);
          const replayEl = [...bubble.querySelectorAll<HTMLElement>('button')].find((x) => x.textContent?.includes('اسمع مرة أخرى'));
          const replay = replayEl ? layout(replayEl) : null;
          // other blocks: 24 px from the bubble including its button (unchanged)
          const box = { left: b.left, right: b.right, top: b.top, bottom: b.bottom + hang };
          const out: string[] = [];
          if (box.left < 23.5 || box.right > 1256.5) out.push('bubble leaves the stage');
          for (const f of document.querySelectorAll<HTMLElement>('[data-testid="figure"]')) {
            if (f.dataset.visible === 'false') continue;
            const r = layout(f);
            const name = f.querySelector('img')?.alt;
            const overX = b.left < r.right && b.right > r.left;
            if (overX && b.bottom + 30 > r.top + 0.5) out.push(`bubble is ${Math.round(r.top - b.bottom)}px above «${name}»`);
            if (replay && replay.left < r.right + 7.5 && replay.right > r.left - 7.5 && replay.top < r.bottom + 7.5 && replay.bottom > r.top - 7.5)
              out.push(`replay button is ${Math.round(r.top - replay.bottom)}px from «${name}»`);
          }
          for (const o of document.querySelectorAll<HTMLElement>('[data-obstacle]')) {
            const r = layout(o);
            if (box.left < r.right + 24 && box.right > r.left - 24 && box.top < r.bottom + 24 && box.bottom > r.top - 24) out.push('bubble touches a card');
          }
          return { text: (bubble.querySelector('p')?.textContent ?? '').slice(0, 40), out };
        }, HANG);
        if (found) {
          if (prev && prev.text === found.text) {
            const both = found.out.filter((p) => prev!.out.some((q) => q.split(' ')[0] === p.split(' ')[0] && q.endsWith(p.split('above')[1] ?? '')));
            seen.set(found.text, both);
          } else if (!seen.has(found.text)) seen.set(found.text, []);
          prev = found;
        }
        if (await page.locator('[data-line-done="true"]').count()) break;
      }
      for (const [text, out] of seen) for (const p of out) problems.push(`${lesson.id} ${slide.id} «${text.replace(/\s+/g, ' ')}…»: ${p}`);
    }
    expect(problems).toEqual([]);
  });
}
