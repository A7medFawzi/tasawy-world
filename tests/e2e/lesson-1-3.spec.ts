import { expect, test, type Page } from '@playwright/test';

/** Lesson 1.3 «لغة الصفر والواحد», the seven-station script (26 Dec 2026). */

test.beforeEach(({}, info) => {
  test.skip(info.project.name === 'phone', 'upright phones show the rotate hint');
});

async function openAt(page: Page, slideId: string, kind: 'activity' | 'scene' = 'activity') {
  await page.addInitScript(() => {
    (window as unknown as { __TASAWY_TIME_SCALE__: number }).__TASAWY_TIME_SCALE__ = 0.02;
  });
  await page.goto('/lesson/L1-U1-1.3');
  await page.evaluate(
    (slide) =>
      localStorage.setItem(
        'tasawy.guest.progress',
        JSON.stringify({ v: 1, lessons: { 'L1-U1-1.3': { lessonVersion: 2, status: 'started', lastSlideId: slide, doneSlides: [], stars: 0, updatedAt: '' } } }),
      ),
    slideId,
  );
  await page.reload();
  const start = page.getByRole('button', { name: 'ابدأ' });
  await expect(start).toHaveAttribute('aria-disabled', 'false', { timeout: 15_000 });
  await start.click({ force: true });
  if (kind === 'scene') await expect(next(page)).toHaveAttribute('aria-disabled', 'false', { timeout: 20_000 });
  else await expect(page.locator('[data-input-open="true"]')).toHaveCount(1, { timeout: 20_000 });
}

const next = (page: Page) => page.getByRole('button', { name: 'التالي', exact: true });
const SMILE = [
  [0, 1, 0, 1, 0],
  [1, 0, 1, 0, 1],
  [0, 0, 0, 0, 0],
  [1, 0, 0, 0, 1],
  [0, 1, 1, 1, 0],
];

test('s1: «قطّة» is written on Salma\'s whiteboard: it enters with her and sits inside the board', async ({ page }) => {
  await openAt(page, 's1', 'scene');
  const salma = page.getByTestId('figure').filter({ has: page.getByAltText('سلمى تكتب على السبورة') });
  const word = salma.getByTestId('writing');
  await expect(word).toHaveText('قطّة');
  // part of her figure: no word floating on the scene before she appears
  await expect(page.locator('[data-scene-card="board"]')).toHaveCount(0);
  // inside the white of the board: right of the marker, clear of the board's right frame
  const img = (await salma.getByAltText('سلمى تكتب على السبورة').boundingBox())!;
  const box = (await word.boundingBox())!;
  const frameRight = img.x + (1040 / 1099) * img.width;
  const markerTip = img.x + (718 / 1099) * img.width;
  expect(box.x).toBeGreaterThan(markerTip);
  expect(box.x + box.width).toBeLessThan(frameRight - 4);
});

test('s3: the light switch turns the lamp on and off; Next enables after the first tap, then Sawi says three bubble pages', async ({ page }) => {
  await openAt(page, 's3');
  const toggle = page.getByRole('button', { name: 'مفتاح نور' });
  const lamp = page.getByTestId('lamp');
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await expect(toggle.getByTestId('tap-cue')).toHaveCount(1);
  await expect(lamp).toContainText('0');
  await expect(next(page)).toHaveAttribute('aria-disabled', 'true');
  await toggle.click();
  await expect(page.getByTestId('tap-cue')).toHaveCount(0);
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await expect(lamp).toContainText('1');
  await expect(lamp).toContainText('مضاء');
  await expect(next(page)).toHaveAttribute('aria-disabled', 'false');
  const bubble = page.getByTestId('bubble');
  await expect(bubble).toContainText('من ٣');
  await expect(bubble).toContainText('هذه لغتي كلّها!', { timeout: 10_000 });
  await toggle.click();
  await expect(lamp).toContainText('مطفأ');
  await expect(next(page)).toHaveAttribute('aria-disabled', 'false');
});

test('s7: drawing the smile puts it on Sawi\'s own face, then his line plays', async ({ page }) => {
  await openAt(page, 's7');
  const cells = page.getByRole('group', { name: 'شبكة خمسة في خمسة' }).getByRole('button');
  await expect(page.getByTestId('face-screen')).toHaveCount(0);
  for (let i = 0; i < 25; i++) if (SMILE[Math.floor(i / 5)]![i % 5]) await cells.nth(i).click();
  const face = page.getByTestId('figure').getByTestId('face-screen');
  await expect(face).toBeVisible();
  // the lamps on his face are the child's smile
  const lit = await face.locator('span[data-on]').evaluateAll((els) => els.map((e) => [...e.parentElement!.children].indexOf(e)));
  expect(lit).toEqual(SMILE.flat().flatMap((v, i) => (v ? [i] : [])));
  await expect(page.getByRole('status')).toContainText('شكرًا! هذه ابتسامتي بلغتي.');
  await expect(next(page)).toHaveAttribute('aria-disabled', 'false');
});
