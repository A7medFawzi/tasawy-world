import { expect, test, type Page } from '@playwright/test';

/** Founder decisions on Unit 3 (Dec 2026): board drawings and icons, idea first, Noor celebrates. */

test.beforeEach(({}, info) => {
  test.skip(info.project.name === 'phone', 'upright phones show the rotate hint');
});

async function openAt(page: Page, id: string, slideId: string, kind: 'activity' | 'scene' = 'activity') {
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
  if (kind === 'scene')
    await expect(page.getByRole('button', { name: 'التالي', exact: true })).toHaveAttribute('aria-disabled', 'false', { timeout: 20_000 });
  else await expect(page.locator('[data-input-open="true"]')).toHaveCount(1, { timeout: 20_000 });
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

test('order: cards are dragged into the slot under the finger; tapping still works', async ({ page }) => {
  await openAt(page, 'L1-U3-3.1', 's4');
  const slot = (n: number) => page.locator(`[data-slot="${n}"]`);
  const card = (t: string) => page.getByRole('button', { name: t, exact: true });
  async function dragTo(t: string, n: number) {
    const from = (await card(t).boundingBox())!;
    const to = (await slot(n).boundingBox())!;
    await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2);
    await page.mouse.down();
    await page.mouse.move(to.x + to.width / 2, to.y + to.height / 2, { steps: 8 });
    await page.mouse.up();
  }
  // the last step straight into slot 4, then the third into slot 3
  await dragTo('تصل إلى جهاز صديقي.', 3);
  await expect(slot(3)).toContainText('تصل إلى جهاز صديقي.');
  await dragTo('تسافر عبر الإنترنت.', 2);
  await expect(slot(2)).toContainText('تسافر عبر الإنترنت.');
  // a tap fills the first empty slot
  await card('أكتب الرسالة على جهازي.').click();
  await expect(slot(0)).toContainText('أكتب الرسالة على جهازي.');
  await dragTo('أضغط «إرسال».', 1);
  await expect(page.getByRole('button', { name: 'التالي', exact: true })).toHaveAttribute('aria-disabled', 'false', { timeout: 10_000 });
});

test('message cards show the unknown sender as a grey person (3.1, 3.4)', async ({ page }) => {
  await openAt(page, 'L1-U3-3.1', 's1', 'scene');
  await expect(page.locator('[data-scene-card="notice"] svg')).toHaveCount(1);
  await openAt(page, 'L1-U3-3.4', 's7', 'scene');
  await expect(page.locator('[data-scene-card="message"] svg').first()).toBeVisible();
  // the question stays on one line, as on board L34-07
  const q = page.getByText('مرحبًا! في أي مدرسة تدرسين؟', { exact: true });
  const lines = await q.evaluate((el) => {
    const cs = getComputedStyle(el);
    const inner = (el as HTMLElement).offsetHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    return Math.round(inner / parseFloat(cs.lineHeight));
  });
  expect(lines).toBe(1);
});

test('the bubble counter counts only bubble pages, not the steps read in the panel', async ({ page }) => {
  await openAt(page, 'L1-U3-3.4', 's8');
  const bubble = page.getByTestId('bubble').filter({ hasText: 'تمرّن مع أسرتك!' });
  await expect(bubble).toBeVisible({ timeout: 15_000 });
  await expect(bubble).not.toContainText('من');
});

// Founder (18 and 20 Dec): the 4.2 s3 explainer is a small task: one arrow on the board, the child adds the
// second, presses «شغّل», Sawi reaches the star, and only then does Next open.
test('4.2 s3: Next waits until the child gets Sawi to the star (one arrow shown, add a second)', async ({ page }) => {
  await openAt(page, 'L1-U4-4.2', 's3', 'scene').catch(() => {});
  const next = page.getByRole('button', { name: 'التالي', exact: true });
  const pad = page.getByRole('group', { name: 'الأسهم' });
  const chips = page.locator('ol li[aria-label="يمين"]');
  await expect(pad).toBeVisible({ timeout: 20_000 });
  await expect(chips).toHaveCount(1);
  await expect(next).toHaveAttribute('aria-disabled', 'true');
  // one arrow is not enough: Sawi stops short and Next stays closed
  await page.getByRole('button', { name: 'شغّل' }).click();
  await expect(page.getByText('لم أصل إلى النجمة بعد.')).toBeVisible({ timeout: 10_000 }); // Sawi's line for a mistake
  await page.waitForTimeout(600);
  await expect(next).toHaveAttribute('aria-disabled', 'true');
  await pad.getByRole('button', { name: 'يمين' }).click();
  await expect(chips).toHaveCount(2);
  // a third arrow is accepted (every arrow is carried out): Sawi passes the star and leaves it, so it fails
  await pad.getByRole('button', { name: 'يمين' }).click();
  await expect(chips).toHaveCount(3);
  await page.getByRole('button', { name: 'شغّل' }).click();
  await expect(page.getByText('تجاوزت النجمة!')).toBeVisible({ timeout: 10_000 });
  await expect(next).toHaveAttribute('aria-disabled', 'true');
  await expect(chips).toHaveCount(1, { timeout: 10_000 }); // back to the board's one arrow
  // exactly the right number: Sawi finishes on the star, says the success line, and Next opens
  await pad.getByRole('button', { name: 'يمين' }).click();
  await expect(chips).toHaveCount(2);
  await page.getByRole('button', { name: 'شغّل' }).click();
  await expect(page.getByText('أحسنت! وصلت إلى النجمة')).toBeVisible({ timeout: 10_000 });
  await expect(next).toHaveAttribute('aria-disabled', 'false', { timeout: 10_000 });
});
