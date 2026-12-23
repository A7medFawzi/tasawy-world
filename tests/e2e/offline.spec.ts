import { expect, test } from '@playwright/test';

/** Offline play (build step 4): the manifest, the service worker, the download dialog and the calm panel. */

test.beforeEach(({}, info) => {
  test.skip(info.project.name !== 'desktop', 'one viewport is enough for the offline flow');
});

test('the app is installable: manifest with the icons, and a service worker', async ({ page, request }) => {
  await page.goto('/map/1');
  await expect(page.locator('link[rel="manifest"]')).toHaveAttribute('href', '/manifest.webmanifest');
  const manifest = await (await request.get('/manifest.webmanifest')).json();
  expect(manifest.name).toBe('عالم تساوي');
  expect(manifest.icons.map((i: { purpose: string }) => i.purpose)).toEqual(['any', 'any', 'maskable']);
  for (const icon of manifest.icons) expect((await request.get(icon.src)).ok()).toBe(true);
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
});

test('a downloaded unit plays offline; a lesson that was not downloaded shows the calm panel', async ({ page, context }) => {
  test.setTimeout(120_000);
  await page.goto('/map/1');
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
  await page.getByRole('button', { name: /العب بدون إنترنت/ }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  // unit 1 («بوّابة الحيّ»): download it
  await dialog.getByRole('button', { name: /حمّل.*بوّابة/ }).click();
  await expect(dialog.getByText('جاهزة بدون إنترنت')).toBeVisible({ timeout: 90_000 });
  await dialog.getByRole('button', { name: 'إغلاق' }).click();

  await context.setOffline(true);
  // the map opens from the saved shell, and a downloaded lesson opens and starts
  await page.goto('/map/1');
  await expect(page.getByTestId('level-pill')).toBeVisible();
  await page.goto('/lesson/L1-U1-1.1');
  await expect(page.getByRole('button', { name: 'ابدأ' })).toBeVisible({ timeout: 15_000 });
  await expect(page.getByTestId('offline-panel')).toHaveCount(0);

  // a lesson of a unit that was not downloaded: the calm panel, with a way back to the map
  await page.goto('/lesson/L1-U2-2.1');
  await expect(page.getByRole('heading', { name: 'لا يوجد إنترنت الآن' })).toBeVisible({ timeout: 15_000 });
  await expect(page.getByRole('button', { name: 'العودة إلى الخريطة' })).toBeVisible();
  await context.setOffline(false);
});

test('connection lost inside a lesson: the calm panel only when the unit was not downloaded', async ({ page, context }) => {
  await page.goto('/lesson/L1-U1-1.1');
  await expect(page.getByRole('button', { name: 'ابدأ' })).toBeVisible();
  await context.setOffline(true);
  await expect(page.getByRole('heading', { name: 'لا يوجد إنترنت الآن' })).toBeVisible({ timeout: 10_000 });
  await context.setOffline(false);
  await expect(page.getByRole('button', { name: 'ابدأ' })).toBeVisible({ timeout: 10_000 });
  // a downloaded unit: nothing shows when the connection drops
  await page.evaluate(() => localStorage.setItem('tasawy.offline.units', JSON.stringify(['L1-U1'])));
  await page.reload();
  await expect(page.getByRole('button', { name: 'ابدأ' })).toBeVisible();
  await context.setOffline(true);
  await page.waitForTimeout(800);
  await expect(page.getByTestId('offline-panel')).toHaveCount(0);
  await context.setOffline(false);
});

test('install card (parents only): «تثبيت» with the browser prompt, «لاحقًا» hides it on this device', async ({ page }) => {
  await page.goto('/parents');
  const fire = () =>
    page.evaluate(() => {
      const e = new Event('beforeinstallprompt', { cancelable: true }) as Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };
      e.prompt = async () => undefined;
      e.userChoice = Promise.resolve({ outcome: 'accepted' });
      window.dispatchEvent(e);
    });
  const card = page.getByTestId('install-card');
  // the page listens once it has hydrated: fire the event until the card shows
  await expect(async () => {
    await fire();
    await expect(card.getByRole('button', { name: 'تثبيت' })).toBeVisible({ timeout: 400 });
  }).toPass({ timeout: 10_000 });
  await expect(card.getByRole('button', { name: 'كيف أثبّت؟' })).toHaveCount(0);
  await card.getByRole('button', { name: 'لاحقًا' }).click();
  await expect(card).toHaveCount(0);
  await page.reload();
  await page.waitForLoadState('networkidle');
  await fire();
  await page.waitForTimeout(500);
  await expect(page.getByTestId('install-card')).toHaveCount(0); // remembered on this device
});

test('install card on iPhone: «كيف أثبّت؟» opens the three steps; the account page has the pointer', async ({ browser }) => {
  const context = await browser.newContext({
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
    viewport: { width: 844, height: 390 },
  });
  const page = await context.newPage();
  await page.goto('/parents');
  await page.getByRole('button', { name: 'كيف أثبّت؟' }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByRole('heading', { name: 'تثبيت عالم تساوي على الآيفون والآيباد' })).toBeVisible();
  await expect(dialog.getByRole('listitem')).toHaveCount(3);
  await page.setViewportSize({ width: 390, height: 844 }); // held upright, the window stays inside the screen
  const box = (await dialog.boundingBox())!;
  expect(box.x).toBeGreaterThanOrEqual(0);
  expect(box.x + box.width).toBeLessThanOrEqual(390);
  await dialog.getByRole('button', { name: 'فهمت' }).click();
  await expect(dialog).toHaveCount(0);
  await page.goto('/parents/account');
  await expect(page.getByRole('heading', { name: 'تثبيت التطبيق' })).toBeVisible();
  await context.close();
});
