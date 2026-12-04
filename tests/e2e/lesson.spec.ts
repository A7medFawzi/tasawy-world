import { expect, test, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.beforeEach(({}, info) => {
  test.skip(info.project.name === 'phone', 'upright phones show the rotate hint');
});

/** Opens a lesson with a virtual clock, so the reveal sequence can be fast-forwarded. */
async function openLesson(page: Page, id: string) {
  await page.clock.install();
  await page.goto(`/lesson/${id}`);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await expect(page.getByTestId('stage')).toBeVisible();
  await page.getByRole('button', { name: 'ابدأ' }).click({ force: true });
}

const next = (page: Page) => page.getByRole('button', { name: 'التالي', exact: true });
const inputOpen = (page: Page) => page.locator('[data-input-open="true"]');

/** Opens a lesson at a given slide through saved guest progress (as a returning child would). */
async function openAt(page: Page, id: string, slideId: string) {
  await page.clock.install();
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
  await expect(page.getByTestId('stage')).toBeVisible();
  await page.getByRole('button', { name: 'ابدأ' }).click({ force: true });
}

async function finishSlide(page: Page) {
  await page.clock.runFor(60_000);
}

test('a scene slide enables Next only after its line has been read', async ({ page }) => {
  await openLesson(page, 'L1-U1-1.1');
  await expect(next(page)).toHaveAttribute('aria-disabled', 'true');
  await page.clock.runFor(1_000);
  await expect(page.getByText('ساوي', { exact: true }).first()).toBeVisible();
  await expect(next(page)).toHaveAttribute('aria-disabled', 'true');
  await finishSlide(page);
  await expect(next(page)).toHaveAttribute('aria-disabled', 'false');
});

test('quiz: options appear after the question; wrong answers explain, the right one enables Next', async ({ page }) => {
  await openAt(page, 'L1-U1-1.1', 's6');
  // slide 6: «أي جملة تصف الكمبيوتر؟»
  await expect(page.getByRole('heading', { name: 'أيّ جملة تصف الكمبيوتر؟' })).toBeVisible();
  await expect(inputOpen(page)).toHaveCount(0);
  await finishSlide(page);
  await expect(inputOpen(page)).toHaveCount(1);

  await page.getByRole('button', { name: /آلة تفكّر وتشعر/ }).click();
  await expect(page.getByRole('status')).toContainText('جرّب مرة أخرى');
  await expect(page.getByRole('status')).toContainText('الكمبيوتر لا يشعر مثلنا');
  await expect(next(page)).toHaveAttribute('aria-disabled', 'true');

  await page.getByRole('button', { name: /آلة تستقبل معلومات/ }).click();
  await expect(page.getByRole('status')).toContainText('إجابة صحيحة!');
  await expect(next(page)).toHaveAttribute('aria-disabled', 'false');
  await expect(page.getByRole('button', { name: /آلة تفكّر وتشعر/ })).toHaveAttribute('data-state', 'dim');
});

test('sort works with the keyboard (tap a card, then a box)', async ({ page }) => {
  await openAt(page, 'L1-U1-1.1', 's5');
  await finishSlide(page);
  const card = page.getByRole('button', { name: 'الكرة' });
  await card.focus();
  await page.keyboard.press('Enter');
  await expect(card).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: /ضع البطاقة في: فيه كمبيوتر/ }).click();
  await expect(page.getByRole('status')).toContainText('جرّب مرة أخرى'); // wrong box: the card goes back
  await card.focus();
  await page.keyboard.press('Enter');
  await page.getByRole('button', { name: /ضع البطاقة في: ليس فيه كمبيوتر/ }).click();
  await expect(page.getByRole('button', { name: 'الكرة' })).toHaveCount(0);
  await expect(next(page)).toHaveAttribute('aria-disabled', 'true'); // all cards must be placed
});

test('progress is kept on this device by slide id and the lesson resumes there', async ({ page }) => {
  await openLesson(page, 'L1-U1-1.1');
  await finishSlide(page);
  await next(page).click({ force: true });
  await page.clock.runFor(500); // 0.3 s fade between slides
  await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '2');
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('tasawy.guest.progress')!));
  expect(saved.lessons['L1-U1-1.1'].lastSlideId).toBe('s2');
  await page.reload();
  await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '2');
});

test('the map opens the current lesson; a lesson whose content is not ready stays closed', async ({ page }) => {
  await page.goto('/map/1');
  await page.getByRole('button', { name: /الدرس .*١-١.*الدرس الحالي/ }).click();
  await expect(page).toHaveURL(/\/lesson\/L1-U1-1\.1$/);
  await page.goto('/map/1?demo=board'); // lesson 2.1 is current, unit 2 arrives in step 3
  await expect(page.getByRole('button', { name: /٢-١/ })).toHaveAttribute('aria-disabled', 'true');
});

test('exit returns to the map', async ({ page }) => {
  await page.goto('/lesson/L1-U3-3.1');
  await page.getByRole('button', { name: 'خروج من الدرس' }).click();
  await expect(page).toHaveURL(/\/map\/1$/);
});

test('lesson slides pass axe (WCAG 2.2 AA)', async ({ page }) => {
  await openLesson(page, 'L1-U1-1.1');
  await finishSlide(page);
  for (let i = 0; i < 2; i++) {
    await page.waitForTimeout(700); // CSS entrance animations run on real time
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
    expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`)).toEqual([]);
    await next(page).click({ force: true });
    await page.clock.runFor(500);
    await finishSlide(page);
  }
});

test('the first slide waits for «ابدأ»: nothing is read before the child taps', async ({ page }) => {
  await page.clock.install();
  await page.goto('/lesson/L1-U1-1.1');
  await page.clock.runFor(10_000);
  await expect(page.locator('[data-testid="bubble"][data-visible="true"]')).toHaveCount(0);
  await page.getByRole('button', { name: 'ابدأ' }).click({ force: true });
  await page.clock.runFor(2_000);
  await expect(page.locator('[data-testid="bubble"][data-visible="true"]')).toHaveCount(1);
});

test('bits: draw the plus sign; Next enables on success', async ({ page }) => {
  await openAt(page, 'L1-U1-1.3', 's5');
  await finishSlide(page);
  await expect(page.getByRole('heading', { name: 'ارسم علامة زائد!' })).toBeVisible();
  const cells = page.getByRole('group', { name: 'شبكة خمسة في خمسة' }).getByRole('button');
  await expect(next(page)).toHaveAttribute('aria-disabled', 'true');
  for (const i of [2, 7, 10, 11, 12, 13, 14, 17, 22]) await cells.nth(i).click();
  await expect(page.getByRole('status')).toContainText('رسمت علامة زائد');
  await expect(next(page)).toHaveAttribute('aria-disabled', 'false');
});

test('bits: two wrong drawings show the faint shape; three enable Next', async ({ page }) => {
  await openAt(page, 'L1-U1-1.3', 's5');
  await finishSlide(page);
  const cells = page.getByRole('group', { name: 'شبكة خمسة في خمسة' }).getByRole('button');
  const wrongNine = [0, 1, 2, 3, 4, 5, 6, 8, 9]; // nine lit cells that are not the plus sign
  for (let attempt = 1; attempt <= 3; attempt++) {
    for (const i of wrongNine) await cells.nth(i).click(); // light nine → an attempt
    await expect(page.getByRole('status')).toContainText('جرّب مرة أخرى');
    if (attempt === 2) await expect(page.locator('[data-hint]')).not.toHaveCount(0);
    if (attempt < 3) {
      await expect(next(page)).toHaveAttribute('aria-disabled', 'true');
      for (const i of wrongNine) await cells.nth(i).click(); // clear
    }
  }
  await expect(next(page)).toHaveAttribute('aria-disabled', 'false');
});

test('a disabled Next is a clear grey button', async ({ page }) => {
  await openLesson(page, 'L1-U1-1.1');
  const bg = await next(page).evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(bg).toBe('rgb(217, 211, 228)'); // #D9D3E4
});

test('exit works before the lesson has started', async ({ page }) => {
  await page.goto('/lesson/L1-U1-1.1');
  await expect(page.getByRole('button', { name: 'ابدأ' })).toBeVisible();
  await page.getByRole('button', { name: 'خروج من الدرس' }).click();
  await expect(page).toHaveURL(/\/map\/1$/);
});
