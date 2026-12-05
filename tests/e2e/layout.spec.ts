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
 * - a bubble that passes over a character stays ≥ 30 px above that character's head;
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
          const b = layout(bubble);
          const box = { left: b.left, right: b.right, top: b.top, bottom: b.bottom + hang };
          const out: string[] = [];
          if (box.left < 23.5 || box.right > 1256.5) out.push('bubble leaves the stage');
          // A bubble copied from its design board keeps the board's box (founder review, 5 Dec 2026).
          const fromBoard = !!bubble.closest('[data-board-box]');
          for (const f of fromBoard ? [] : document.querySelectorAll<HTMLElement>('[data-testid="figure"]')) {
            if (f.dataset.visible === 'false') continue;
            const r = layout(f);
            const overX = box.left < r.right && box.right > r.left;
            if (overX && box.bottom + 30 > r.top + 0.5) out.push(`bubble is ${Math.round(r.top - box.bottom)}px above «${f.querySelector('img')?.alt}»`);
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
