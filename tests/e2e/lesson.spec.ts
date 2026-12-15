import { expect, test, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

/** «ابدأ» enables once the first two slides' pictures have loaded. */
async function tapStart(page: Page) {
  const start = page.getByRole('button', { name: 'ابدأ' });
  await expect(start).toHaveAttribute('aria-disabled', 'false', { timeout: 15_000 });
  await start.click({ force: true });
}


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
  await tapStart(page);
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
  await tapStart(page);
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
  await expect(slideNow(page)).toHaveAccessibleName(/الشريحة ٢ من/);
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('tasawy.guest.progress')!));
  expect(saved.lessons['L1-U1-1.1'].lastSlideId).toBe('s2');
  await page.reload();
  await expect(slideNow(page)).toHaveAccessibleName(/الشريحة ٢ من/);
});

/** Which slide is showing: the dots' pill on phones, the current dot where the dots are buttons. */
const slideNow = (page: Page) =>
  page.getByRole('button', { name: /^شرائح الدرس/ }).or(page.getByRole('navigation', { name: 'شرائح الدرس' }).locator('[aria-current="step"]'));

/** The slide buttons: the dots themselves on bigger screens; on phones, the circles the pill opens. */
async function slideButtons(page: Page) {
  const pill = page.getByRole('button', { name: /^شرائح الدرس/ });
  if ((await pill.count()) && (await pill.getAttribute('aria-expanded')) !== 'true') await pill.click();
  return page.getByRole('navigation', { name: 'شرائح الدرس' }).getByRole('button');
}

test('the progress dots open a finished slide again, but never skip ahead', async ({ page }) => {
  await openLesson(page, 'L1-U1-1.1');
  // on slide 1: slide 2 is not open yet
  await expect((await slideButtons(page)).nth(1)).toHaveAttribute('aria-disabled', 'true');
  const pill = page.getByRole('button', { name: /^شرائح الدرس/ });
  if (await pill.count()) await pill.click(); // close the circles again
  await finishSlide(page);
  await next(page).click({ force: true });
  await page.clock.runFor(500);
  await expect(slideNow(page)).toHaveAccessibleName(/الشريحة ٢ من/);
  // slide 3 is ahead of the first unfinished slide (2): closed
  await expect((await slideButtons(page)).nth(2)).toHaveAttribute('aria-disabled', 'true');
  // back to slide 1: shown finished, «التالي» ready at once
  await (await slideButtons(page)).nth(0).click();
  await page.clock.runFor(500);
  await expect(slideNow(page)).toHaveAccessibleName(/الشريحة ١ من/);
  await expect(next(page)).toHaveAttribute('aria-disabled', 'false');
  // and forward again to where the child was
  await (await slideButtons(page)).nth(1).click();
  await page.clock.runFor(500);
  await expect(slideNow(page)).toHaveAccessibleName(/الشريحة ٢ من/);
});

// TODO(founder): all 18 Level 1 lessons now have content, so no lesson is "not ready" any more.
// Re-enable the last two lines (point them at a lesson without a content file) when Level 2 is added.
test('the map opens the current lesson; a lesson whose content is not ready stays closed', async ({ page }) => {
  await page.goto('/map/1');
  await page.getByRole('button', { name: /الدرس .*١-١.*الدرس الحالي/ }).click();
  await expect(page).toHaveURL(/\/lesson\/L1-U1-1\.1$/);
  // TODO: not-ready state (no target while every L1 lesson has content)
  // await page.goto('/map/1?demo=<lesson without content>');
  // await expect(page.getByRole('button', { name: /<lesson label>/ })).toHaveAttribute('aria-disabled', 'true');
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
  await tapStart(page);
  await page.clock.runFor(2_000);
  await expect(page.locator('[data-testid="bubble"][data-visible="true"]')).toHaveCount(1);
});

// Scripts rev 107: the drawing in 1.3 s5 is a smile for Sawi (ten lit cells).
const SMILE_CELLS = [1, 3, 5, 7, 9, 15, 19, 21, 22, 23];

test('bits: draw the smile; Next enables on success', async ({ page }) => {
  await openAt(page, 'L1-U1-1.3', 's5');
  await finishSlide(page);
  await expect(page.getByRole('heading', { name: 'ارسم ابتسامة لساوي!' })).toBeVisible();
  const cells = page.getByRole('group', { name: 'شبكة خمسة في خمسة' }).getByRole('button');
  await expect(next(page)).toHaveAttribute('aria-disabled', 'true');
  for (const i of SMILE_CELLS) await cells.nth(i).click();
  // the whole line is announced once, though it shows one bubble page at a time
  await expect(page.getByRole('status')).toContainText('شكرًا! هذه ابتسامتي بلغتي. هكذا أرسم كلّ الصور!');
  await expect(next(page)).toHaveAttribute('aria-disabled', 'false');
});

test('bits: two wrong drawings show the faint shape; three enable Next', async ({ page }) => {
  await openAt(page, 'L1-U1-1.3', 's5');
  await finishSlide(page);
  const cells = page.getByRole('group', { name: 'شبكة خمسة في خمسة' }).getByRole('button');
  const wrongTen = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]; // ten lit cells that are not the smile
  for (let attempt = 1; attempt <= 3; attempt++) {
    for (const i of wrongTen) await cells.nth(i).click(); // light ten → an attempt
    await expect(page.getByRole('status')).toContainText('جرّب مرة أخرى');
    if (attempt === 2) await expect(page.locator('[data-hint]')).not.toHaveCount(0);
    if (attempt < 3) {
      await expect(next(page)).toHaveAttribute('aria-disabled', 'true');
      for (const i of wrongTen) await cells.nth(i).click(); // clear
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

test('slow network: «ابدأ» waits for the first slides; the background shows first; characters only once loaded', async ({ page }) => {
  const delayed = new Set<string>();
  await page.route('**/art/**', async (route) => {
    delayed.add(new URL(route.request().url()).pathname);
    await new Promise((r) => setTimeout(r, 1500));
    await route.continue();
  });
  await page.goto('/lesson/L1-U1-1.4');
  const start = page.getByRole('button', { name: 'ابدأ' });
  await expect(start).toHaveAttribute('aria-disabled', 'true');
  await expect(start).toHaveAttribute('aria-disabled', 'false', { timeout: 15_000 });
  await start.click({ force: true });
  // Characters are never visible without their picture; the slide itself is visible once its background is ready.
  await expect(page.locator('[data-template][data-ready="true"]')).toHaveCount(1);
  const unloaded = await page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>('[data-testid="figure"][data-visible="true"] img')].filter((i) => !(i as HTMLImageElement).complete).length,
  );
  expect(unloaded).toBe(0);
  // Character pictures come from the 720 px copies when the original is taller.
  expect([...delayed].some((p) => p.startsWith('/art/characters/720/'))).toBe(true);
});

test('slow background: the slide waits for it and shows a loading indicator after 0.6 s', async ({ page }) => {
  let release: () => void = () => {};
  const gate = new Promise<void>((r) => (release = r));
  await page.route('**/art/backgrounds/bg_salma_home.webp', async (route) => {
    await gate;
    await route.continue();
  });
  await page.goto('/lesson/L1-U1-1.1');
  await page.evaluate(() =>
    localStorage.setItem(
      'tasawy.guest.progress',
      JSON.stringify({ v: 1, lessons: { 'L1-U1-1.1': { lessonVersion: 1, status: 'started', lastSlideId: 's8', doneSlides: [], stars: 0, updatedAt: '' } } }),
    ),
  );
  await page.reload({ waitUntil: 'domcontentloaded' }); // «load» would wait for the held-back picture
  // s8's background is held back: the slide stays hidden and, after 0.6 s, the indicator shows.
  await expect(page.getByRole('status').filter({ hasText: 'جارٍ التحميل' })).toBeVisible();
  await expect(page.locator('[data-template][data-ready="true"]')).toHaveCount(0);
  release();
  await expect(page.locator('[data-template][data-ready="true"]')).toHaveCount(1);
  await expect(page.getByRole('status').filter({ hasText: 'جارٍ التحميل' })).toHaveCount(0);
});
