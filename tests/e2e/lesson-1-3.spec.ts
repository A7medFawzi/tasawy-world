import { expect, test, type Page } from '@playwright/test';

/** Lesson 1.3 reworked around Sawi's face (scripts rev 107, boards L13-01 … L13-08). */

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
        JSON.stringify({ v: 1, lessons: { 'L1-U1-1.3': { lessonVersion: 1, status: 'started', lastSlideId: slide, doneSlides: [], stars: 0, updatedAt: '' } } }),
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

test('s3: one lamp switches between 0 and 1; Next enables after the first tap, then Sawi says three bubble pages', async ({ page }) => {
  await openAt(page, 's3');
  const lamp = page.getByRole('button', { name: /مصباح/ });
  await expect(lamp).toHaveAttribute('aria-pressed', 'false');
  await expect(lamp).toContainText('0');
  await expect(next(page)).toHaveAttribute('aria-disabled', 'true');
  await lamp.click();
  await expect(lamp).toHaveAttribute('aria-pressed', 'true');
  await expect(lamp).toContainText('1');
  await expect(lamp).toContainText('مضاء');
  await expect(next(page)).toHaveAttribute('aria-disabled', 'false');
  // «مضاء يعني واحد. ‖ ومطفأ يعني صفر. ‖ هكذا أبتسم وأتعجب!»: one bubble page per part
  const bubble = page.getByTestId('bubble');
  await expect(bubble).toContainText('من ٣');
  await expect(bubble).toContainText('هكذا أبتسم وأتعجب!', { timeout: 10_000 });
  await expect(bubble).toContainText('٣ من ٣');
  // tapping again switches it off and on; Next stays enabled
  await lamp.click();
  await expect(lamp).toHaveAttribute('aria-pressed', 'false');
  await expect(lamp).toContainText('0');
  await expect(lamp).toContainText('مطفأ');
  await expect(next(page)).toHaveAttribute('aria-disabled', 'false');
  await lamp.click();
  await expect(lamp).toContainText('1');
});

test('s5: drawing the smile puts it on Sawi\'s own face, then his line plays', async ({ page }) => {
  await openAt(page, 's5');
  const cells = page.getByRole('group', { name: 'شبكة خمسة في خمسة' }).getByRole('button');
  await expect(page.getByTestId('face-screen')).toHaveCount(0);
  for (let i = 0; i < 25; i++) if (SMILE[Math.floor(i / 5)]![i % 5]) await cells.nth(i).click();
  const face = page.getByTestId('figure').getByTestId('face-screen');
  await expect(face).toBeVisible();
  // the lamps on his face are the child's smile
  const lit = await face.locator('span[data-on]').evaluateAll((els) => els.map((e) => [...e.parentElement!.children].indexOf(e)));
  expect(lit).toEqual(SMILE.flat().flatMap((v, i) => (v ? [i] : [])));
  // «شكرًا! هذه ابتسامتي بلغتي. ‖ هكذا أرسم كلّ الصور!»: the last bubble page stays
  await expect(page.getByText('هكذا أرسم كلّ الصور!', { exact: true })).toBeVisible({ timeout: 10_000 });
  await expect(next(page)).toHaveAttribute('aria-disabled', 'false');
});

test('s6: the three faces stay hidden until every row of the code is lit', async ({ page }) => {
  await openAt(page, 's6');
  // by the face's name under its picture (the options are hidden from screen readers until shown)
  const option = (name: string) => page.locator('button').filter({ has: page.locator(`span:text-is("${name}")`) });
  const options = page.locator('button').filter({ has: page.locator('span:text-is("متعجب"), span:text-is("سعيد"), span:text-is("حزين")') });
  await expect(options).toHaveCount(3);
  const rows = ['١', '٢', '٣', '٤', '٥'].map((d) => page.getByRole('button', { name: `أضئ الصف ${d}` }));
  for (const [i, row] of rows.entries()) {
    for (const o of await options.all()) {
      await expect(o).toHaveAttribute('data-shown', 'false');
      await expect(o).toHaveAttribute('aria-disabled', 'true');
    }
    await row.click();
    await expect(row).toHaveAttribute('aria-pressed', 'true');
    // not offered to screen readers or keyboards before every row is lit
    if (i < rows.length - 1) await expect(page.getByRole('button', { name: 'متعجب' })).toHaveCount(0);
    if (i < rows.length - 1) await expect(option('متعجب')).toHaveAttribute('tabindex', '-1');
  }
  // all rows lit: the 1s are gold, the faces appear
  await expect(page.locator('span[data-lit]')).toHaveCount(10);
  const surprised = page.getByRole('button', { name: 'متعجب' });
  await expect(surprised).toHaveAttribute('data-shown', 'true');
  await expect(option('سعيد')).toHaveAttribute('data-shown', 'true');
  await expect(next(page)).toHaveAttribute('aria-disabled', 'true');
  await surprised.click();
  await expect(next(page)).toHaveAttribute('aria-disabled', 'false');
  // Sawi celebrates full body, as on L13-06
  await expect(page.locator('img[src*="sawi_celebrate"]')).toBeVisible();
});

test('s8: the reflection card asks the new question with the tiles and notebook pictures', async ({ page }) => {
  await openAt(page, 's8', 'scene');
  await expect(page.getByRole('heading', { name: 'فكّر: أين ترى في بيتك صورة مصنوعة من مربعات صغيرة؟' })).toBeVisible();
  await expect(page.getByText('فكّر، ثم أخبر أحدًا من أسرتك. لا تحتاج أن تكتب شيئًا هنا.')).toBeVisible();
});

test('guidance without words: a hand taps on the lamp (s3) and on the next row to light (s6) until done', async ({ page }) => {
  await openAt(page, 's3');
  const lamp = page.getByRole('button', { name: /مصباح/ });
  await expect(lamp.getByTestId('tap-cue')).toHaveCount(1);
  await lamp.click();
  await expect(page.getByTestId('tap-cue')).toHaveCount(0);

  await openAt(page, 's6');
  const rows = ['١', '٢', '٣', '٤', '٥'].map((d) => page.getByRole('button', { name: `أضئ الصف ${d}` }));
  for (const [i, row] of rows.entries()) {
    // only the next row to light carries the hand
    await expect(page.getByTestId('tap-cue')).toHaveCount(1);
    await expect(row.getByTestId('tap-cue')).toHaveCount(1);
    await expect(row).toHaveAttribute('data-cue', 'true');
    await row.click();
    if (i < rows.length - 1) await expect(rows[i + 1]!.getByTestId('tap-cue')).toHaveCount(1);
  }
  await expect(page.getByTestId('tap-cue')).toHaveCount(0);
});

test('s5: after two wrong tries the faded smile shows where the 1s go and marks the lit squares that should be 0', async ({ page }) => {
  await openAt(page, 's5');
  const cells = page.getByRole('group', { name: 'شبكة خمسة في خمسة' }).getByRole('button');
  const first10 = [...Array(10).keys()];
  const smile = SMILE.flat();
  // try 1: light the top two rows, then clear them; try 2: light them again
  for (const i of first10) await cells.nth(i).click();
  await expect(page.locator('[data-hint], [data-wrong]')).toHaveCount(0);
  for (const i of first10) await cells.nth(i).click();
  for (const i of first10) await cells.nth(i).click();
  // missing 1s of the smile are faded, lit squares that should be 0 are marked
  const missing = smile.flatMap((v, i) => (v && !first10.includes(i) ? [i] : []));
  const wrongLit = first10.filter((i) => !smile[i]);
  for (const i of missing) await expect(cells.nth(i)).toHaveAttribute('data-hint', 'true');
  for (const i of wrongLit) await expect(cells.nth(i)).toHaveAttribute('data-wrong', 'true');
  await expect(page.locator('[data-wrong]')).toHaveCount(wrongLit.length);
});

test('guidance waits: the hand shows only after the child has been idle, and a tap hides it again', async ({ page }) => {
  await openAt(page, 's6');
  const rows = ['١', '٢', '٣', '٤', '٥'].map((d) => page.getByRole('button', { name: `أضئ الصف ${d}` }));
  // the test clock runs fast (idle wait ≈ 0.1 s): the hand shows
  await expect(rows[0]!.getByTestId('tap-cue')).toBeVisible();
  // real speed from here on: after a tap, the next hand waits the full idle time (6 s)
  await page.evaluate(() => ((window as unknown as { __TASAWY_TIME_SCALE__: number }).__TASAWY_TIME_SCALE__ = 1));
  await rows[0]!.click();
  const nextCue = rows[1]!.getByTestId('tap-cue');
  await expect(nextCue).toHaveCount(1);
  await expect(nextCue).toBeHidden();
  await page.waitForTimeout(3000);
  await expect(nextCue).toBeHidden();
  await expect(nextCue).toBeVisible({ timeout: 6000 });
});
