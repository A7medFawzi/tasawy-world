import { expect, test, type Page } from '@playwright/test';

/** Unit 2 activities: click, typing, files, canvas (activities.md §2). */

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

const next = (page: Page) => page.getByRole('button', { name: 'التالي', exact: true });
const status = (page: Page) => page.getByRole('status').filter({ hasNotText: 'جارٍ التحميل' });

test('click: ten bubbles, one click each, no timer; Next after the last', async ({ page }) => {
  await openAt(page, 'L1-U2-2.1', 's3');
  for (let i = 1; i <= 10; i++) {
    await expect(next(page)).toHaveAttribute('aria-disabled', 'true');
    const b = (await page.locator('[aria-label^="فقاعة"]').first().boundingBox())!; // a few on screen, no timer
    await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
    await expect(page.getByRole('progressbar', { name: 'الفقاعات' })).toHaveAttribute('aria-valuenow', String(i));
  }
  await expect(page.getByRole('progressbar', { name: 'الفقاعات' })).toHaveAttribute('aria-valuenow', '10');
  await expect(next(page)).toHaveAttribute('aria-disabled', 'false');
});

test('click: one click pops a bubble, and the next one never appears where it was (founder, round 3)', async ({ page }) => {
  await openAt(page, 'L1-U2-2.1', 's3');
  const bubbles = page.locator('[aria-label^="فقاعة"]');
  const first = bubbles.first();
  const name = await first.getAttribute('aria-label');
  const b = (await first.boundingBox())!;
  const spot = { x: b.x + b.width / 2, y: b.y + b.height / 2 };
  await page.mouse.click(spot.x, spot.y);
  // a single click: that bubble is gone at once and the count moves
  await expect(page.locator(`[aria-label="${name}"]`)).toHaveCount(0);
  await expect(page.getByRole('progressbar', { name: 'الفقاعات' })).toHaveAttribute('aria-valuenow', '1');
  await expect(bubbles).toHaveCount(3); // the next one comes in (time scale 0.02)
  const newest = (await bubbles.last().boundingBox())!;
  expect(Math.hypot(newest.x + newest.width / 2 - spot.x, newest.y + newest.height / 2 - spot.y)).toBeGreaterThan(100);
});

test('click: the bubbles float slowly, start big and get smaller (scripts 2.1 s3)', async ({ page }) => {
  await openAt(page, 'L1-U2-2.1', 's3');
  const bubbles = page.locator('[aria-label^="فقاعة"]');
  const first = page.getByRole('button', { name: 'فقاعة ١', exact: true });
  const a = (await first.boundingBox())!;
  await page.waitForTimeout(700);
  const b = (await first.boundingBox())!;
  // it moved, slowly: a few px to a few dozen px in 0.7 s (stage scale ≤ 1)
  const moved = Math.hypot(b.x - a.x, b.y - a.y);
  expect(moved).toBeGreaterThan(5);
  expect(moved).toBeLessThan(60);
  // sizes shrink from the first bubble to the last
  const sizes: number[] = [];
  for (let i = 0; i < 10; i++) {
    const t = bubbles.first();
    const box = (await t.boundingBox())!;
    const n = Number((await t.getAttribute('aria-label'))!.replace('فقاعة ', '').replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))));
    sizes[n - 1] = box.width;
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    await expect(page.getByRole('progressbar', { name: 'الفقاعات' })).toHaveAttribute('aria-valuenow', String(i + 1));
  }
  expect(sizes[9]!).toBeLessThan(sizes[0]! * 0.6);
  for (let i = 1; i < 10; i++) expect(sizes[i]!).toBeLessThanOrEqual(sizes[i - 1]! + 0.5);
});

test('click: bubbles stay still under reduced motion and can be popped with the keyboard', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await openAt(page, 'L1-U2-2.1', 's3');
  const first = page.getByRole('button', { name: 'فقاعة ١', exact: true });
  const a = (await first.boundingBox())!;
  await page.waitForTimeout(500);
  expect((await first.boundingBox())!.x).toBeCloseTo(a.x, 0);
  await first.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('progressbar', { name: 'الفقاعات' })).toHaveAttribute('aria-valuenow', '1');
});

test('sort shapes to their shadows (tap the shape, then its shadow)', async ({ page }) => {
  await openAt(page, 'L1-U2-2.1', 's4');
  for (const shape of ['دائرة', 'مربع', 'مثلث']) {
    await page.getByLabel(shape, { exact: true }).click();
    await page.getByRole('button', { name: `ضع البطاقة في: ظلّ ${shape}` }).click();
  }
  await expect(next(page)).toHaveAttribute('aria-disabled', 'false');
});

test('typing: the next key glows; a wrong key never moves on; the physical keyboard works', async ({ page }) => {
  await openAt(page, 'L1-U2-2.2', 's3');
  const keyboard = page.getByRole('group', { name: 'لوحة المفاتيح' });
  await expect(keyboard.getByRole('button', { name: 'س', exact: true })).toHaveAttribute('data-glow', 'next');
  await keyboard.getByRole('button', { name: 'ب', exact: true }).click();
  await expect(status(page)).toContainText('جرّب هذا المفتاح');
  await expect(keyboard.getByRole('button', { name: 'س', exact: true })).toHaveAttribute('data-glow', 'hint');
  await keyboard.getByRole('button', { name: 'س', exact: true }).click({ force: true }); // the hinted key pulses
  // Arabic letters from a physical keyboard arrive as keydown events with the letter as the key.
  for (const key of 'اوي') await page.evaluate((k) => window.dispatchEvent(new KeyboardEvent('keydown', { key: k })), key);
  await expect(status(page)).toContainText('كتبت اسمي');
  await expect(next(page)).toHaveAttribute('aria-disabled', 'false');
});

test('typing: switch the language key first, then type Hello', async ({ page }) => {
  await openAt(page, 'L1-U2-2.2', 's5');
  const keyboard = page.getByRole('group', { name: 'لوحة المفاتيح' });
  await expect(keyboard.getByRole('button', { name: 'تبديل اللغة' })).toHaveAttribute('data-glow', 'next');
  await keyboard.getByRole('button', { name: 'تبديل اللغة' }).click();
  for (const k of 'hello') await keyboard.getByRole('button', { name: k, exact: true }).click();
  await expect(next(page)).toHaveAttribute('aria-disabled', 'false');
});

test('typing: the real keyboard switches the language too (founder, round 3)', async ({ page }) => {
  await openAt(page, 'L1-U2-2.2', 's5');
  const keyboard = page.getByRole('group', { name: 'لوحة المفاتيح' });
  const send = (key: string, alt = false) =>
    page.evaluate(
      ({ k, a }: { k: string; a: boolean }) => window.dispatchEvent(new KeyboardEvent('keydown', { key: k, altKey: a, shiftKey: a })),
      { k: key, a: alt },
    );
  // Alt+Shift on the real keyboard: the on-screen keyboard turns English
  await send('Shift', true);
  await expect(keyboard.getByRole('button', { name: 'h', exact: true })).toHaveAttribute('data-glow', 'next');
  // back to Arabic with an Arabic letter: the language key lights as the hint
  await send('ا');
  await expect(keyboard.getByRole('button', { name: 'تبديل اللغة' })).toHaveAttribute('data-glow', 'hint');
  // a Latin letter means the keyboard is in English: it switches and the letter counts
  for (const k of 'Hello') await send(k);
  await expect(next(page)).toHaveAttribute('aria-disabled', 'false');
});

test('files: organise six files into their folders (a wrong folder sends the file back)', async ({ page }) => {
  await openAt(page, 'L1-U2-2.3', 's4');
  await page.getByRole('button', { name: 'صورة قطة' }).click();
  await page.getByRole('button', { name: 'انقل إلى: رسوماتي' }).click();
  await expect(status(page)).toContainText('ليس في مكانه');
  const plan: [string, string][] = [
    ['رسمة شمس', 'رسوماتي'],
    ['رسمة بيت', 'رسوماتي'],
    ['صورة قطة', 'صوري'],
    ['صورة حديقة', 'صوري'],
    ['قصة الأرنب', 'قصصي'],
    ['قصة البحر', 'قصصي'],
  ];
  for (const [file, folder] of plan) {
    await page.getByRole('button', { name: file, exact: true }).click();
    await page.getByRole('button', { name: `انقل إلى: ${folder}` }).click();
  }
  await expect(next(page)).toHaveAttribute('aria-disabled', 'false');
});

test('files: create a folder, name it, move the card into it', async ({ page }) => {
  await openAt(page, 'L1-U2-2.3', 's5');
  await page.getByRole('button', { name: /مجلد جديد/ }).click();
  await page.getByRole('button', { name: 'بطاقة الترحيب', exact: true }).click(); // the suggestion
  await page.getByRole('button', { name: 'تمّ' }).click();
  await page.getByRole('button', { name: 'بطاقة ساوي' }).click();
  // the new folder (the suggestion chip in the toolbar carries the same name)
  await page.getByRole('button', { name: 'بطاقة الترحيب', exact: true }).and(page.locator('[data-drop="new"]')).click();
  await expect(next(page)).toHaveAttribute('aria-disabled', 'false');
});

test('files: the folder name can be typed on the real keyboard (founder, round 3)', async ({ page }) => {
  await openAt(page, 'L1-U2-2.3', 's5');
  await page.getByRole('button', { name: /مجلد جديد/ }).click();
  // Arabic letters from a real keyboard arrive as keydown events with the letter as the key.
  for (const key of 'بطاقتي') await page.evaluate((k) => window.dispatchEvent(new KeyboardEvent('keydown', { key: k })), key);
  await expect(page.getByTestId('name-value')).toHaveText('بطاقتي');
  await page.keyboard.press('Backspace');
  await page.keyboard.press('Space');
  await expect(page.getByTestId('name-value')).toHaveText('بطاقت ');
  await page.getByRole('button', { name: 'تمّ' }).click();
  await page.getByRole('button', { name: 'بطاقة ساوي' }).click();
  await page.getByRole('button', { name: 'بطاقت', exact: true }).and(page.locator('[data-drop="new"]')).click();
  await expect(next(page)).toHaveAttribute('aria-disabled', 'false');
});

test('off-screen: the character says the idea first, then the steps appear in the panel (founder, round 3)', async ({ page }) => {
  await page.addInitScript(() => {
    (window as unknown as { __TASAWY_TIME_SCALE__: number }).__TASAWY_TIME_SCALE__ = 0.3;
  });
  await page.goto('/lesson/L1-U2-2.2');
  await page.evaluate(() =>
    localStorage.setItem(
      'tasawy.guest.progress',
      JSON.stringify({ v: 1, lessons: { 'L1-U2-2.2': { lessonVersion: 1, status: 'started', lastSlideId: 's9', doneSlides: [], stars: 0, updatedAt: '' } } }),
    ),
  );
  await page.reload();
  const start = page.getByRole('button', { name: 'ابدأ' });
  await expect(start).toHaveAttribute('aria-disabled', 'false', { timeout: 15_000 });
  await start.click({ force: true });
  const panel = page.locator('section[aria-label="نشاط بلا شاشة"]');
  // Salma's idea in the bubble, while the panel waits
  await expect(page.getByText('سأكتب رسالة لجدّتي نور!')).toBeVisible({ timeout: 15_000 });
  await expect(panel).toHaveAttribute('data-visible', 'false');
  // then the panel comes in with the steps, and the idea stays in the bubble
  await expect(panel).toHaveAttribute('data-visible', 'true', { timeout: 30_000 });
  await expect(panel.getByText('اترك مسافة بين الكلمات', { exact: false })).toBeVisible({ timeout: 30_000 });
  await expect(page.getByText('سأكتب رسالة لجدّتي نور!')).toBeVisible();
  await expect(panel.getByRole('button', { name: 'اسمع مرة أخرى' })).toHaveCount(0);
});

test('files: open the bin, pick the drawing, restore it', async ({ page }) => {
  await openAt(page, 'L1-U2-2.3', 's6');
  await page.getByRole('button', { name: 'سلة المحذوفات' }).click();
  await page.getByRole('option', { name: 'رسمة الوردة' }).click();
  await page.getByRole('button', { name: 'استرجاع' }).click();
  await expect(status(page)).toContainText('عادت وردتي');
  await expect(next(page)).toHaveAttribute('aria-disabled', 'false');
});

test('canvas: undo removes the black line', async ({ page }) => {
  await openAt(page, 'L1-U2-2.4', 's3');
  // board L24-03: the whole toolbar is shown; only «التراجع» is lit
  for (const t of ['الفرشاة', 'الممحاة', 'دلو التلوين', 'الأشكال'])
    await expect(page.getByRole('button', { name: t, exact: true })).toHaveAttribute('aria-disabled', 'true');
  await page.getByRole('button', { name: 'التراجع' }).click({ force: true }); // it pulses
  await expect(status(page)).toContainText('اختفى الخط');
  await expect(next(page)).toHaveAttribute('aria-disabled', 'false');
});

test('canvas: the three tool tasks (keyboard alternative on the drawing area)', async ({ page }) => {
  await openAt(page, 'L1-U2-2.4', 's4');
  const area = page.getByRole('img', { name: 'لوحة الرسم' });
  await page.getByRole('button', { name: 'دائرة' }).click();
  await area.focus();
  await page.keyboard.press('Enter');
  await page.getByRole('button', { name: 'دلو التلوين' }).click();
  await area.focus();
  await page.keyboard.press('Enter');
  await page.getByRole('button', { name: 'الفرشاة' }).click();
  await area.focus();
  await page.keyboard.press('Enter');
  await page.getByRole('button', { name: 'الممحاة' }).click();
  await area.focus();
  await page.keyboard.press('Enter');
  await expect(status(page)).toContainText('الأدوات الآن');
  await expect(next(page)).toHaveAttribute('aria-disabled', 'false');
});

test('canvas: task 2 counts colouring any circle, not only the first one drawn', async ({ page }) => {
  await openAt(page, 'L1-U2-2.4', 's4');
  const area = page.getByRole('img', { name: 'لوحة الرسم' });
  const box = (await area.boundingBox())!;
  const tasks = page.locator('ol li');
  await page.getByRole('button', { name: 'دائرة' }).click();
  await area.click({ position: { x: box.width * 0.25, y: box.height * 0.3 } });
  await area.click({ position: { x: box.width * 0.7, y: box.height * 0.6 } });
  await expect(tasks.nth(0)).toHaveAttribute('data-state', 'done');
  // colour the second circle only
  await page.getByRole('button', { name: 'دلو التلوين' }).click();
  await area.click({ position: { x: box.width * 0.7, y: box.height * 0.6 } });
  await expect(tasks.nth(1)).toHaveAttribute('data-state', 'done');
});

test('canvas card and save: «انتهيت», then name it and save it on this device only', async ({ page }) => {
  await openAt(page, 'L1-U2-2.4', 's5');
  const area = page.getByRole('img', { name: 'لوحة الرسم' });
  const box = (await area.boundingBox())!;
  await page.mouse.move(box.x + 40, box.y + 40);
  await page.mouse.down();
  await page.mouse.move(box.x + 160, box.y + 90, { steps: 8 });
  await page.mouse.up();
  // the child signs with a nickname after «من:» (fake test name)
  const sign = page.getByRole('textbox', { name: 'من:' });
  await sign.fill('نجمة تجربة');
  await page.getByRole('button', { name: 'انتهيت' }).click();
  await expect(sign).toHaveAttribute('readonly', '');
  await expect(next(page)).toHaveAttribute('aria-disabled', 'false');
  await next(page).click({ force: true });
  // The save slide's own panel (the card slide's panel is still open for a moment after Next).
  await expect(page.locator('section[aria-label="حفظ العمل"][data-input-open="true"]')).toHaveCount(1, { timeout: 20_000 });
  await page.getByRole('button', { name: 'بطاقة ترحيب بساوي' }).click(); // the suggestion
  await page.getByRole('button', { name: 'احفظ', exact: true }).click();
  await expect(page.getByText('تمّ الحفظ')).toBeVisible();
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('tasawy.guest.card') ?? 'null'));
  expect(saved?.name).toBe('بطاقة ترحيب بساوي');
  expect(saved?.image).toMatch(/^data:image\/png/);
  expect(saved?.from).toBe('نجمة تجربة');
});
