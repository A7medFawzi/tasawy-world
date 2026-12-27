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

// The column follows whoever says the current sentence (founder, Dec 2026): Sawi answers. Noor's long question keeps the
// question picture (no room for a 380 px figure under the bubble).
test('3.4: the column shows the speaker of the feedback', async ({ page }) => {
  await openAt(page, 'L1-U3-3.4', 's6');
  await expect(page.locator('img[src*="sawi_curious"]')).toBeVisible({ timeout: 10_000 });
  await page.getByRole('button', { name: /أخبر شخصًا بالغًا أثق به/ }).click();
  await expect(page.locator('img[src*="sawi_celebrate"]')).toBeVisible({ timeout: 10_000 });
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

// Founder (22 Dec): in the routine activity, putting the condition before «أخرج» meant taking down every card
// after it. A card of the routine can now be picked up and put in a gap.
test('4.5 s4: a card of the routine can be moved to a gap without taking the others down', async ({ page }) => {
  await openAt(page, 'L1-U4-4.5', 's4');
  const tray = page.getByRole('group', { name: 'البطاقات' });
  const track = page.getByRole('list', { name: 'ابنِ روتين صباح ساوي.' });
  const nextRound = page.getByRole('button', { name: /الجولة التالية/ });
  const run = page.getByRole('button', { name: 'شغّل' });
  for (const t of [/أستيقظ/, /أغسل/, /أنظّف/, /أفطر/, /ألبس ملابسي/, /أخرج/]) await tray.getByRole('button', { name: t }).click();
  await run.click();
  await expect(nextRound).toBeVisible({ timeout: 10_000 });
  await nextRound.click();
  await tray.getByRole('button', { name: /إذا/ }).click(); // lands after «أخرج»
  await run.click();
  await expect(page.getByText('الشرط يأتي قبل الخروج').first()).toBeVisible({ timeout: 10_000 });
  await track.getByRole('button', { name: /إذا/ }).click(); // pick it up
  await page.getByRole('button', { name: 'مكان جديد' }).nth(5).click(); // the gap before «أخرج»
  const names = await track.getByRole('button').allTextContents();
  expect(names.map((n) => n.trim()).slice(-2)).toEqual([expect.stringContaining('إذا'), expect.stringContaining('أخرج')]);
  await run.click();
  // success: the cold line, which a moment later is followed by «الآن غيّر الطقس…»
  await expect(page.getByText(/لبست المعطف لأن الجو بارد|الآن غيّر الطقس من الزر/).first()).toBeVisible({ timeout: 10_000 });
});

// Founder (22 Dec): on 4.5 s7 the voice read the first step and then lit the title. A step made of two
// sentences left the middle sentence without a step, so the title took it.
test('4.5 s7: every sentence is read along on a step, never on the title', async ({ page }) => {
  await page.addInitScript(() => {
    (window as unknown as { __TASAWY_TIME_SCALE__: number }).__TASAWY_TIME_SCALE__ = 0.2;
    localStorage.setItem(
      'tasawy.guest.progress',
      JSON.stringify({ v: 1, lessons: { 'L1-U4-4.5': { lessonVersion: 1, status: 'started', lastSlideId: 's7', doneSlides: [], stars: 0, updatedAt: '' } } }),
    );
  });
  await page.goto('/lesson/L1-U4-4.5');
  const start = page.getByRole('button', { name: 'ابدأ' });
  await expect(start).toHaveAttribute('aria-disabled', 'false', { timeout: 15_000 });
  await start.click({ force: true });
  const title = page.locator('h2[data-offscreen] [data-state="now"]');
  let lit = 0;
  let seen = 0;
  for (let t = 0; t < 200; t++) {
    await page.waitForTimeout(50);
    lit += await title.count();
    seen += await page.locator('ol li [data-state="now"]').count();
    if (await page.locator('[data-line-done="true"]').count()) break;
  }
  expect(seen).toBeGreaterThan(0);
  expect(lit).toBe(0);
});
