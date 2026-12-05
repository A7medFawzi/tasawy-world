import { expect, test, type Page } from '@playwright/test';

/** Founder decisions on Unit 3 (Dec 2026): board drawings and icons, idea first, Noor celebrates. */

test.beforeEach(({}, info) => {
  test.skip(info.project.name === 'phone', 'upright phones show the rotate hint');
});

async function openAt(page: Page, id: string, slideId: string) {
  await page.addInitScript(() => {
    (window as unknown as { __TASAWY_TIME_SCALE__: number }).__TASAWY_TIME_SCALE__ = 0.02;
  });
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
  const start = page.getByRole('button', { name: 'ابدأ' });
  await expect(start).toHaveAttribute('aria-disabled', 'false', { timeout: 15_000 });
  await start.click({ force: true });
  await expect(page.locator('[data-input-open="true"]')).toHaveCount(1, { timeout: 20_000 });
}

test('3.1 drawings: six devices on tiles round the globe; the message copied to ten devices', async ({ page }) => {
  await openAt(page, 'L1-U3-3.1', 's2');
  const net = page.locator('svg[data-mode="network"]');
  await expect(net).toBeVisible();
  await expect(net.locator('> g > svg')).toHaveCount(6);
  await openAt(page, 'L1-U3-3.1', 's3');
  const spread = page.locator('svg[data-mode="spread"]');
  await expect(spread).toBeVisible();
  await expect(spread.locator('> g > svg')).toHaveCount(11); // my phone + 1 + 3 + 6 messages
  await expect(spread.getByText('جهازي')).toBeVisible();
});

test('3.2 treasure box: a lock beside each private thing, a tick beside each shareable one', async ({ page }) => {
  await openAt(page, 'L1-U3-3.2', 's2');
  await expect(page.locator('li:has(svg)').filter({ hasText: 'كلمات السر' })).toHaveCount(1);
  await expect(page.locator('li:has(svg)').filter({ hasText: 'لوني المفضّل' })).toHaveCount(1);
  await expect(page.locator('li:has(svg)')).toHaveCount(10);
});

test('3.4 three steps and 3.5 screen friend: each card has its icon; the sweet on the note', async ({ page }) => {
  await openAt(page, 'L1-U3-3.4', 's2');
  await expect(page.locator('[data-look="steps"] svg')).toHaveCount(3);
  await openAt(page, 'L1-U3-3.5', 's2');
  await expect(page.locator('[data-look="tiles"] svg')).toHaveCount(3);
  await expect(page.locator('p, div').filter({ hasText: /^مثل الحلوى/ }).locator('svg')).toHaveCount(1);
});

test('3.5 house rules: each rule has its picture', async ({ page }) => {
  await openAt(page, 'L1-U3-3.5', 's5');
  await expect(page.getByRole('heading', { name: 'قواعد بيتنا' })).toBeVisible();
  await expect(page.locator('li:has(svg)')).toHaveCount(3);
});

test('3.4: Grandma Noor celebrates the right answer', async ({ page }) => {
  await openAt(page, 'L1-U3-3.4', 's6');
  await page.getByRole('button', { name: /أخبر شخصًا بالغًا أثق به/ }).click();
  await expect(page.locator('img[src*="noor_celebrate"]')).toBeVisible({ timeout: 10_000 });
  await expect(page.locator('img[src*="sawi_celebrate"]')).toHaveCount(0);
});

for (const [id, slide, idea, step] of [
  ['L1-U3-3.1', 's8', 'اجلسوا في دائرة.', 'يهمس أحدكم'],
  ['L1-U3-3.4', 's8', 'تمرّن مع أسرتك!', 'اختاروا موقفًا'],
] as const) {
  test(`off-screen ${id}: «${idea}» in the bubble first, then the steps in the panel`, async ({ page }) => {
    await page.addInitScript(() => {
      (window as unknown as { __TASAWY_TIME_SCALE__: number }).__TASAWY_TIME_SCALE__ = 0.3;
    });
    await page.goto(`/lesson/${id}`);
    await page.evaluate(
      ([lesson, s]) =>
        localStorage.setItem(
          'tasawy.guest.progress',
          JSON.stringify({ v: 1, lessons: { [lesson!]: { lessonVersion: 1, status: 'started', lastSlideId: s, doneSlides: [], stars: 0, updatedAt: '' } } }),
        ),
      [id, slide],
    );
    await page.reload();
    const start = page.getByRole('button', { name: 'ابدأ' });
    await expect(start).toHaveAttribute('aria-disabled', 'false', { timeout: 15_000 });
    await start.click({ force: true });
    const panel = page.locator('section[aria-label="نشاط بلا شاشة"]');
    await expect(page.getByText(idea, { exact: true })).toBeVisible({ timeout: 15_000 });
    await expect(panel).toHaveAttribute('data-visible', 'false');
    await expect(panel).toHaveAttribute('data-visible', 'true', { timeout: 30_000 });
    await expect(panel.getByText(step, { exact: false })).toBeVisible({ timeout: 30_000 });
  });
}
