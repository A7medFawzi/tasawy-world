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
  // «لونان فقط» waits for the scripts doc (TODO(content)); the two colour swatches show now.
  await expect(page.locator('p:has(> [aria-hidden="true"][style*="background"]) > span')).toHaveCount(2);
});

test('prompt pictures sit beside the question; speakers options in one row (1.2)', async ({ page }) => {
  await openAt(page, 'L1-U1-1.2', 's7');
  await expect(page.locator('img[src*="prop_phone"]')).toBeVisible();
  await openAt(page, 'L1-U1-1.2', 's8');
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
  await expect(page.getByText('اضغط المربعات لتحوّلها من صفر إلى واحد.', { exact: true })).toBeVisible();
  await expect(page.getByText('المربع المضيء هو الواحد.', { exact: true })).toBeVisible();
});

test('sort cards carry icon tiles (1.4)', async ({ page }) => {
  await openAt(page, 'L1-U1-1.4', 's6');
  await expect(page.locator('[data-icon] svg')).toHaveCount(6);
});
