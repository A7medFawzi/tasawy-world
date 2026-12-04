import { expect, test, type Page } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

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
  await page.getByRole('button', { name: 'ابدأ' }).click();
}

const HANG = 20; // «اسمع مرة أخرى» hangs below the bubble

for (const lesson of LESSONS) {
  test(`bubbles keep clear of heads and blocks: ${lesson.id}`, async ({ page }, info) => {
    test.skip(info.project.name !== 'desktop', 'layout is in design pixels; one viewport is enough');
    test.setTimeout(240_000);
    await page.clock.install();
    const problems: string[] = [];
    for (const slide of lesson.slides) {
      if (!slide.lines.length) continue;
      await openAt(page, lesson.id, slide.id);
      // The last observation of each sentence counts (the layout settles within a frame).
      const seen = new Map<string, string[]>();
      for (let t = 0; t < 200; t++) {
        await page.clock.runFor(400);
        const found = await page.evaluate((hang) => {
          const bubble = [...document.querySelectorAll<HTMLElement>('[data-testid="bubble"]')].find(
            (b) => b.dataset.visible !== 'false' && getComputedStyle(b).visibility !== 'hidden',
          );
          if (!bubble) return null;
          const b = bubble.getBoundingClientRect();
          const box = { left: b.left, right: b.right, top: b.top, bottom: b.bottom + hang };
          const out: string[] = [];
          if (box.left < 23.5 || box.right > 1256.5) out.push('bubble leaves the stage');
          for (const f of document.querySelectorAll('[data-testid="figure"]')) {
            if ((f as HTMLElement).dataset.visible === 'false') continue;
            const r = (f.querySelector('img') ?? f).getBoundingClientRect();
            const top = f.getAttribute('class')?.includes('plate') ? f.getBoundingClientRect().top : r.top;
            const overX = box.left < r.right && box.right > r.left;
            if (overX && box.bottom + 30 > top + 0.5) out.push(`bubble is ${Math.round(top - box.bottom)}px above «${f.querySelector('img')?.alt}»`);
          }
          for (const o of document.querySelectorAll('[data-obstacle]')) {
            const r = o.getBoundingClientRect();
            if (box.left < r.right + 24 && box.right > r.left - 24 && box.top < r.bottom + 24 && box.bottom > r.top - 24) out.push('bubble touches a card');
          }
          return { text: (bubble.querySelector('p')?.textContent ?? '').slice(0, 40), out };
        }, HANG);
        if (found) seen.set(found.text, found.out);
        if (await page.locator('[data-line-done="true"]').count()) break;
      }
      for (const [text, out] of seen) for (const p of out) problems.push(`${lesson.id} ${slide.id} «${text.replace(/\s+/g, ' ')}…»: ${p}`);
    }
    expect(problems).toEqual([]);
  });
}
