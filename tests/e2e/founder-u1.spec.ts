import { expect, test, type Page } from '@playwright/test';

/** Founder decisions on Unit 1 (Dec 2026): hints, prompt pictures, icon tiles. */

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

test('question hints guide the child (1.1, 1.2, 1.3)', async ({ page }) => {
  await openAt(page, 'L1-U1-1.1', 's2');
  await expect(page.getByText('اختر ما تظنّه', { exact: true })).toBeVisible();
  await openAt(page, 'L1-U1-1.2', 's2');
  await expect(page.getByText('اختر طريقة', { exact: true })).toBeVisible();
  await openAt(page, 'L1-U1-1.3', 's2');
  // Founder: the two colour swatches only, no words.
  await expect(page.locator('p:has(> [aria-hidden="true"][style*="background"]) > span')).toHaveCount(2);
});

test('prompt pictures sit beside the question; speakers options in one row (1.2)', async ({ page }) => {
  await openAt(page, 'L1-U1-1.2', 's9');
  await expect(page.locator('img[src*="prop_phone"]')).toBeVisible();
  await openAt(page, 'L1-U1-1.2', 's10');
  await expect(page.locator('img[src*="prop_speakers"]')).toBeVisible();
  const opts = page.locator('[data-row="true"] button');
  await expect(opts).toHaveCount(2);
  const [a, b] = [await opts.nth(0).boundingBox(), await opts.nth(1).boundingBox()];
  // One row, not stacked (the items may still be fading up a few pixels).
  expect(Math.abs(a!.y - b!.y)).toBeLessThan(a!.height / 2);
  expect(Math.abs(a!.x - b!.x)).toBeGreaterThan(a!.width / 2);
});

test('bits grid shows the how-to line (1.3)', async ({ page }) => {
  await openAt(page, 'L1-U1-1.3', 's5');
  await expect(page.getByText('اضغط المربع ليتحوّل من 0 إلى 1.', { exact: true })).toBeVisible();
  await expect(page.getByText('المربع المضيء هو الواحد.', { exact: true })).toBeVisible();
});

test('picture options carry the short name under the picture, as on the board (1.3 s6: «متعجب», not «وجه متعجب»)', async ({ page }) => {
  await openAt(page, 'L1-U1-1.3', 's6');
  for (const d of ['١', '٢', '٣', '٤', '٥']) await page.getByRole('button', { name: `أضئ الصف ${d}` }).click();
  await expect(page.getByRole('button', { name: 'متعجب' })).toHaveCount(1);
  await expect(page.getByText('وجه متعجب')).toHaveCount(0);
});

for (const [id, slide, idea, step, name] of [
  ['L1-U1-1.1', 's13', 'حان وقت المغامرة!', 'تجوّل في بيتك', 'نشاط بلا شاشة والواجب، صياد الكمبيوتر'],
  ['L1-U1-1.2', 's13', 'العب مع أحد والديك!', 'هو يقول أمرًا', 'نشاط بلا شاشة والواجب، أنا الكمبيوتر'],
  ['L1-U1-1.3', 's9', 'خذ ورقة مربعات.', 'يكتب أحد والديك', 'نشاط بلا شاشة'],
  ['L1-U1-1.4', 's9', 'حان وقت المشروع!', 'خذ ورقة وارسم', 'مشروع الوحدة'],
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
    const panel = page.locator(`section[aria-label="${name}"]`);
    await expect(page.getByText(idea, { exact: true })).toBeVisible({ timeout: 15_000 });
    await expect(panel).toHaveAttribute('data-visible', 'false');
    await expect(panel).toHaveAttribute('data-visible', 'true', { timeout: 30_000 });
    await expect(panel.getByText(step, { exact: false })).toBeVisible({ timeout: 30_000 });
    await expect(page.getByText(idea, { exact: true })).toBeVisible();
  });
}

test('sort cards carry icon tiles (1.4)', async ({ page }) => {
  await openAt(page, 'L1-U1-1.4', 's6');
  await expect(page.locator('[data-icon] svg')).toHaveCount(6);
});

test('sort cards come mixed, not grouped by bucket (1.1)', async ({ page }) => {
  await openAt(page, 'L1-U1-1.1', 's6');
  const withComputer = ['الهاتف الذكي', 'التلفاز الذكي', 'الساعة الذكية', 'الغسّالة الحديثة'];
  const tray = await page.getByRole('group', { name: 'البطاقات' }).getByRole('button').allInnerTexts();
  const inB1 = tray.map((t) => withComputer.includes(t.trim()));
  expect(inB1.slice(0, 4)).not.toEqual([true, true, true, true]);
  // never three cards of one bucket side by side
  for (let i = 2; i < inB1.length; i++) expect(inB1[i] === inB1[i - 1] && inB1[i] === inB1[i - 2]).toBe(false);
});

test('a card dropped in the wrong bin follows the finger again on the second drag (1.1)', async ({ page }) => {
  await openAt(page, 'L1-U1-1.1', 's6');
  const card = page.getByRole('group', { name: 'البطاقات' }).getByRole('button', { name: 'الكرة' });
  const wrong = page.locator('[data-bucket="b1"]');
  const right = page.locator('[data-bucket="b2"]');
  async function dragTo(target: typeof wrong, check = false) {
    const a = (await card.boundingBox())!;
    const b = (await target.boundingBox())!;
    await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2);
    await page.mouse.down();
    const mid = { x: (a.x + a.width / 2 + b.x + b.width / 2) / 2, y: (a.y + a.height / 2 + b.y + b.height / 2) / 2 };
    await page.mouse.move(mid.x, mid.y, { steps: 8 });
    if (check) {
      // the card is under the finger, not left behind in the tray
      const offFinger = async () => {
        const now = (await card.boundingBox())!;
        return Math.hypot(now.x + now.width / 2 - mid.x, now.y + now.height / 2 - mid.y);
      };
      await expect.poll(offFinger, { timeout: 2000 }).toBeLessThan(6);
    }
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 8 });
    await page.mouse.up();
  }
  await dragTo(wrong);
  await expect(page.getByText('جرّب مرة أخرى').first()).toBeVisible();
  await page.waitForTimeout(600); // the shake has ended
  await dragTo(right, true);
  await expect(right.getByText('الكرة')).toBeVisible();
});
