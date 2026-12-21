import { expect, test, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';
import path from 'node:path';

// Off-1 is Map-L1 with the «العب بدون إنترنت» pill added beside «ركن الأهل» (build step 4)
const BOARD = path.join(__dirname, '../../design/screens/map-l1/Off-1.webp');

async function openMap(page: Page, query = '') {
  await page.goto(`/map/1${query}`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await expect(page.getByTestId('stage')).toBeVisible();
}

/** Share of pixels whose largest channel difference exceeds `threshold` (compared in the browser, no extra deps). */
async function pixelDiff(page: Page, a: Buffer, b: Buffer, threshold = 40): Promise<number> {
  return page.evaluate(
    async ({ a, b, threshold }) => {
      const load = async (src: string) => {
        const img = new Image();
        img.src = src;
        await img.decode();
        const c = new OffscreenCanvas(1280, 720);
        const ctx = c.getContext('2d')!;
        ctx.drawImage(img, 0, 0, 1280, 720);
        return ctx.getImageData(0, 0, 1280, 720).data;
      };
      const [da, db] = await Promise.all([load(a), load(b)]);
      let bad = 0;
      for (let i = 0; i < da.length; i += 4) {
        const d = Math.max(Math.abs(da[i]! - db[i]!), Math.abs(da[i + 1]! - db[i + 1]!), Math.abs(da[i + 2]! - db[i + 2]!));
        if (d > threshold) bad++;
      }
      return bad / (da.length / 4);
    },
    { a: `data:image/png;base64,${a.toString('base64')}`, b: `data:image/webp;base64,${b.toString('base64')}`, threshold },
  );
}

test.describe('level 1 map', () => {
  test.beforeEach(({}, info) => {
    test.skip(info.project.name === 'phone', 'an upright phone shows the rotate hint instead (tested below)');
  });

  test('matches board Off-1 (Map-L1 with the offline pill) at 1280×720', async ({ page }, info) => {
    test.skip(info.project.name !== 'desktop', 'board comparison runs at the design size only');
    await openMap(page, '?demo=board');
    const shot = await page.screenshot();
    await info.attach('map-l1.png', { body: shot, contentType: 'image/png' });
    // Text antialiasing differs between machines; layout or colour changes push this far above 1%.
    expect(await pixelDiff(page, shot, fs.readFileSync(BOARD))).toBeLessThan(0.01);
  });

  test('shows the board state: unit 1 done, lesson 2.1 current', async ({ page }) => {
    await openMap(page, '?demo=board');
    await expect(page.getByRole('button', { name: /الدرس .*١-١.*، مكتمل/ })).toBeVisible();
    const current = page.getByRole('button', { name: /الدرس .*٢-١.*، الدرس الحالي/ });
    await expect(current).toHaveAttribute('aria-current', 'step');
    await expect(current).toHaveText('٥');
    await expect(page.getByRole('img', { name: 'شارة الوحدة ١، حصلت عليها' })).toBeVisible();
    await expect(page.getByText('٤ من ١٨')).toBeVisible();
    await expect(page.getByText('هيا نكمل!')).toBeVisible(); // some lessons done
  });

  test('a new visitor starts at lesson 1.1 with everything else locked', async ({ page }) => {
    await openMap(page);
    await expect(page.getByRole('button', { name: /الدرس .*١-١.*، الدرس الحالي/ })).toBeVisible();
    await expect(page.locator('[data-state="locked"]')).toHaveCount(17);
    await expect(page.locator('[data-state="locked"]').first()).toHaveAttribute('aria-disabled', 'true');
    await expect(page.getByText('٠ من ١٨')).toBeVisible();
    // Sawi and his bubble stay inside the stage next to the first station.
    const stage = (await page.getByTestId('stage').boundingBox())!;
    const bubble = (await page.getByText('هيا نبدأ!').boundingBox())!; // no lesson done yet
    expect(bubble.x).toBeGreaterThanOrEqual(stage.x);
    expect(bubble.x + bubble.width).toBeLessThanOrEqual(stage.x + stage.width);
  });

  // Founder's quality bar: nothing touches or overlaps anything else. Checked for every station.
  test('Sawi and his bubble never overlap the top bar, signs, badges or other stations', async ({ page }, info) => {
    test.skip(info.project.name !== 'desktop', 'layout is in design pixels; one viewport is enough');
    const lessons = JSON.parse(fs.readFileSync(path.join(__dirname, '../../content/levels/L1.json'), 'utf8'))
      .map.stations.map((s: { lesson: string }) => s.lesson) as string[];
    const problems: string[] = [];
    for (const lesson of lessons) {
      await openMap(page, `?demo=${lesson}`);
      problems.push(
        ...(await page.evaluate((lesson) => {
          const GAP = 4;
          const box = (el: Element) => el.getBoundingClientRect();
          const stage = box(document.querySelector('[data-testid="stage"]')!);
          const guide = ['guide-image', 'guide-bubble'].map((id) => [id, box(document.querySelector(`[data-testid="${id}"]`)!)] as const);
          const obstacles: [string, DOMRect][] = [];
          document.querySelectorAll('[data-testid="stage"] button, [data-testid="stage"] h1, [role="img"], [data-testid="map-sign"]').forEach((el) => {
            if (el.closest('[data-testid="guide"]')) return;
            obstacles.push([el.getAttribute('aria-label') ?? el.textContent ?? el.tagName, box(el.closest('[data-testid="level-pill"]') ?? el)]);
          });
          const out: string[] = [];
          for (const [id, g] of guide) {
            if (g.left < stage.left || g.right > stage.right || g.top < stage.top || g.bottom > stage.bottom) out.push(`${lesson}: ${id} leaves the stage`);
            for (const [name, o] of obstacles) {
              const hit = g.left < o.right + GAP && g.right > o.left - GAP && g.top < o.bottom + GAP && g.bottom > o.top - GAP;
              if (hit) out.push(`${lesson}: ${id} touches «${name.trim()}»`);
            }
          }
          return out;
        }, lesson)),
      );
    }
    expect(problems).toEqual([]);
  });

  test('every unit sign is shown in order', async ({ page }) => {
    await openMap(page);
    for (const sign of ['بوّابة الحيّ', 'بيت سلمى', 'بيت الجدّة نور', 'الحديقة']) {
      // Each sign also carries a hidden «الوحدة n:» prefix for screen readers.
      await expect(page.getByText(new RegExp(`: ${sign}$`))).toBeVisible();
    }
  });

  test('stations are reachable with the keyboard', async ({ page }) => {
    await openMap(page, '?demo=board');
    const current = page.getByRole('button', { name: /الدرس الحالي/ });
    for (let i = 0; i < 30; i++) {
      await page.keyboard.press('Tab');
      if (await current.evaluate((el) => el === document.activeElement)) break;
    }
    await expect(current).toBeFocused();
  });

  test('the stage keeps 16:9 and fits the viewport', async ({ page }) => {
    await openMap(page);
    const box = (await page.getByTestId('stage').boundingBox())!;
    const vp = page.viewportSize()!;
    expect(box.width / box.height).toBeCloseTo(16 / 9, 2);
    expect(box.width).toBeLessThanOrEqual(vp.width + 0.5);
    expect(box.height).toBeLessThanOrEqual(vp.height + 0.5);
    expect(Math.abs(box.x + box.width / 2 - vp.width / 2)).toBeLessThan(1);
  });

  test('passes axe (WCAG 2.2 AA)', async ({ page }) => {
    await openMap(page, '?demo=board');
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
    expect(results.violations).toEqual([]);
  });
});

test.describe('phone held upright', () => {
  test.beforeEach(({}, info) => {
    test.skip(info.project.name !== 'phone', 'portrait phone only');
  });

  test('shows the rotate hint instead of a tiny map', async ({ page }) => {
    await page.goto('/map/1');
    await expect(page.getByRole('img', { name: 'أدِر الجهاز لترى الخريطة' })).toBeVisible();
    await expect(page.getByTestId('stage')).toBeHidden();
  });

  test('shows the map once the phone is turned', async ({ page }) => {
    await page.goto('/map/1');
    await page.setViewportSize({ width: 915, height: 412 });
    await expect(page.getByTestId('stage')).toBeVisible();
    await expect(page.getByRole('img', { name: 'أدِر الجهاز لترى الخريطة' })).toBeHidden();
  });
});

test('stations have a tap area of at least 44px on a landscape phone', async ({ page }, info) => {
  test.skip(info.project.name !== 'phone-landscape', 'landscape phone only');
  await page.goto('/map/1');
  await expect(page.getByTestId('stage')).toBeVisible();
  const size = await page.locator('[data-state="locked"]').first().evaluate((el) => {
    const r = getComputedStyle(el, '::before');
    const scale = el.closest('[data-testid="stage"]')!.getBoundingClientRect().width / 1280;
    return parseFloat(r.width) * scale;
  });
  expect(size).toBeGreaterThanOrEqual(44);
});
