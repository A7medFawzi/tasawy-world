import { expect, test, type Page } from '@playwright/test';

/**
 * The founder's findings from the first review of Unit 2 (and 3.4), one test each, so they stay fixed.
 */

test.beforeEach(({}, info) => {
  test.skip(info.project.name === 'phone', 'upright phones show the rotate hint');
});

async function openAt(page: Page, id: string, slideId: string, timeScale = 0.02) {
  // Progress is written before any page script runs, so the lesson can only resume at `slideId`.
  await page.addInitScript(
    ([s, lesson, slide]) => {
      (window as unknown as { __TASAWY_TIME_SCALE__: number }).__TASAWY_TIME_SCALE__ = s as number;
      localStorage.setItem(
        'tasawy.guest.progress',
        JSON.stringify({ v: 1, lessons: { [lesson as string]: { lessonVersion: 1, status: 'started', lastSlideId: slide, doneSlides: [], stars: 0, updatedAt: '' } } }),
      );
    },
    [timeScale, id, slideId] as const,
  );
  await page.goto(`/lesson/${id}`);
  const start = page.getByRole('button', { name: 'ابدأ' });
  await expect(start).toHaveAttribute('aria-disabled', 'false', { timeout: 15_000 });
  await start.click({ force: true });
}

async function inputOpen(page: Page) {
  await expect(page.locator('[data-input-open="true"]')).toHaveCount(1, { timeout: 20_000 });
}

const next = (page: Page) => page.getByRole('button', { name: 'التالي', exact: true });
const keyboard = (page: Page) => page.getByRole('group', { name: 'لوحة المفاتيح' });
const key = (page: Page, k: string) => keyboard(page).getByRole('button', { name: k, exact: true });

type Rect = { x: number; y: number; width: number; height: number };
const overlap = (a: Rect, b: Rect, gap = 0) =>
  a.x < b.x + b.width + gap && a.x + a.width + gap > b.x && a.y < b.y + b.height + gap && a.y + a.height + gap > b.y;

test('2.1 bubble game: bubbles never overlap, one click pops one, and the progress fills', async ({ page }) => {
  await openAt(page, 'L1-U2-2.1', 's3');
  await inputOpen(page);
  const bar = page.getByRole('progressbar', { name: 'الفقاعات' });
  const total = Number(await bar.getAttribute('aria-valuemax'));
  expect(total).toBe(10);
  for (let i = 0; i < total; i++) {
    const bubbles = page.locator('[aria-label^="فقاعة"]');
    const boxes = await Promise.all((await bubbles.all()).map((b) => b.boundingBox()));
    // measured with the bubbles: the panel may still be sliding in on the first round
    const field = (await page.locator('[class*="clickField"]').boundingBox())!;
    for (const b of boxes) {
      // inside the play area
      expect(b!.x).toBeGreaterThanOrEqual(field.x - 0.5);
      expect(b!.x + b!.width).toBeLessThanOrEqual(field.x + field.width + 0.5);
      expect(b!.y + b!.height).toBeLessThanOrEqual(field.y + field.height + 0.5);
    }
    // round bubbles that now drift: the circles never touch (their square boxes may meet at the corners)
    const gap = (p: NonNullable<(typeof boxes)[0]>, q: NonNullable<(typeof boxes)[0]>) =>
      Math.hypot(p.x + p.width / 2 - (q.x + q.width / 2), p.y + p.height / 2 - (q.y + q.height / 2)) - (p.width + q.width) / 2;
    for (let a = 0; a < boxes.length; a++) for (let b = a + 1; b < boxes.length; b++) expect(gap(boxes[a]!, boxes[b]!)).toBeGreaterThan(0);
    const target = bubbles.first();
    const name = await target.getAttribute('aria-label');
    // a real mouse click on the drifting bubble's centre (nothing covers it)
    const tb = (await target.boundingBox())!;
    await page.mouse.click(tb.x + tb.width / 2, tb.y + tb.height / 2);
    // One click pops exactly that bubble and fills exactly one more dot.
    await expect(page.getByRole('button', { name: name!, exact: true })).toHaveCount(0);
    await expect(bar).toHaveAttribute('aria-valuenow', String(i + 1));
    await expect(bar.locator('[data-on="true"]')).toHaveCount(i + 1);
  }
  await expect(next(page)).toHaveAttribute('aria-disabled', 'false');
});

test('2.2 on-screen keyboard: each key types into the slots', async ({ page }) => {
  await openAt(page, 'L1-U2-2.2', 's3');
  await inputOpen(page);
  const done = page.locator('[class*="letterSlot"][data-state="done"]');
  const typed = 'ساوي';
  for (let i = 0; i < typed.length; i++) {
    await key(page, typed[i]!).click();
    await expect(done).toHaveCount(i + 1);
  }
  expect((await done.allTextContents()).join('')).toBe(typed);
  await expect(next(page)).toHaveAttribute('aria-disabled', 'false');
});

test('2.2 s5: the language key switches the keyboard to English and «Hello» can be typed', async ({ page }) => {
  await openAt(page, 'L1-U2-2.2', 's5');
  await inputOpen(page);
  await expect(key(page, 'ض')).toBeVisible(); // Arabic first
  await key(page, 'تبديل اللغة').click();
  await expect(key(page, 'q')).toBeVisible();
  await expect(key(page, 'ض')).toHaveCount(0);
  for (const k of 'hello') await key(page, k).click();
  const done = page.locator('[class*="letterSlot"][data-state="done"]');
  expect((await done.allTextContents()).join('')).toBe('Hello');
  await expect(next(page)).toHaveAttribute('aria-disabled', 'false');
});

test('2.3 rename: the on-screen keyboard types the new folder name (and ⌫ erases)', async ({ page }) => {
  await openAt(page, 'L1-U2-2.3', 's5');
  await inputOpen(page);
  await page.getByRole('button', { name: /مجلد جديد/ }).click();
  const value = page.getByTestId('name-value');
  for (const k of 'رسومي') await key(page, k).click();
  await expect(value).toHaveText('رسومي');
  await key(page, 'المسح').click();
  await expect(value).toHaveText('رسوم');
  await page.getByRole('button', { name: 'تمّ' }).click();
  await expect(page.getByRole('button', { name: 'رسوم', exact: true })).toBeVisible(); // the folder carries the typed name
  await page.getByRole('button', { name: 'بطاقة ساوي' }).click();
  await page.getByRole('button', { name: 'رسوم', exact: true }).click();
  await expect(next(page)).toHaveAttribute('aria-disabled', 'false');
});

test('2.4 save: the on-screen keyboard types the file name, and the card is saved under it', async ({ page }) => {
  await openAt(page, 'L1-U2-2.4', 's5');
  await inputOpen(page);
  const area = page.getByRole('img', { name: 'لوحة الرسم' });
  const box = (await area.boundingBox())!;
  await page.mouse.move(box.x + 40, box.y + 40);
  await page.mouse.down();
  await page.mouse.move(box.x + 160, box.y + 90, { steps: 8 });
  await page.mouse.up();
  await page.getByRole('button', { name: 'انتهيت' }).click();
  await expect(next(page)).toHaveAttribute('aria-disabled', 'false');
  await next(page).click({ force: true });
  await expect(page.locator('section[aria-label="حفظ العمل"][data-input-open="true"]')).toHaveCount(1, { timeout: 20_000 });
  await page.getByRole('button', { name: /^اسم الملف:/ }).click();
  for (const k of 'بطاقتي') await key(page, k).click();
  await expect(page.getByTestId('name-value')).toHaveText('بطاقتي');
  await page.getByRole('button', { name: 'تمّ' }).click();
  await expect(page.getByRole('button', { name: 'اسم الملف: بطاقتي' })).toBeVisible();
  await page.getByRole('button', { name: 'احفظ', exact: true }).click();
  await expect(page.getByText('تمّ الحفظ')).toBeVisible();
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('tasawy.guest.card') ?? 'null'));
  expect(saved?.name).toBe('بطاقتي');
  expect(saved?.image).toMatch(/^data:image\/png/);
});

test('L24-10: the welcome card hangs on the neighbourhood door at the end of Unit 2', async ({ page }) => {
  await openAt(page, 'L1-U2-2.4', 's10');
  const card = page.getByRole('img', { name: /بطاقة الترحيب على باب/ });
  await expect(card).toBeVisible();
  await expect(card).toContainText('أهلًا بك يا ساوي في حيّ المستكشفين!');
  // Where board L24-10 puts it: on the door (x 538–734, y 342–447 of the 1280×720 stage).
  const stage = (await page.getByTestId('stage').boundingBox())!;
  const s = stage.width / 1280;
  const b = (await card.boundingBox())!;
  expect(Math.abs((b.x - stage.x) / s - 538)).toBeLessThan(3);
  expect(Math.abs((b.y - stage.y) / s - 342)).toBeLessThan(3);
  expect(Math.abs(b.width / s - 196)).toBeLessThan(3);
  // Not hidden behind the closing panel or anything else.
  const hit = await page.evaluate(([x, y]) => document.elementFromPoint(x!, y!)?.closest('[role="img"]')?.getAttribute('aria-label') ?? null, [b.x + b.width / 2, b.y + b.height / 2]);
  expect(hit).toMatch(/بطاقة الترحيب على باب/);
});

test('L24-10: the card the child saved hangs on the door', async ({ page }) => {
  await page.addInitScript(() => {
    const png = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
    localStorage.setItem('tasawy.guest.card', JSON.stringify({ name: 'بطاقة تجربة', folder: 'بطاقة الترحيب', image: png, from: 'نجمة تجربة' }));
  });
  await openAt(page, 'L1-U2-2.4', 's10');
  const card = page.getByRole('img', { name: /بطاقة الترحيب على باب/ });
  await expect(card.locator('img')).toHaveAttribute('src', /^data:image\/png/);
  // as on board L24-10: the drawing, the card's line, and «من:» with the child's nickname
  await expect(card).toContainText('أهلًا بك يا ساوي في حيّ المستكشفين!');
  await expect(card).toContainText('من: نجمة تجربة');
});

for (const slideId of ['s4', 's5', 's7']) {
  test(`3.4 ${slideId}: no bubble covers the message or link card`, async ({ page }) => {
    await openAt(page, 'L1-U3-3.4', slideId, 0.05);
    const card = page.locator('[class*="promptCard"], [data-scene-card]');
    await expect(card.first()).toBeVisible({ timeout: 20_000 });
    for (let t = 0; t < 200; t++) {
      const bubbles = page.locator('[data-testid="bubble"][data-visible="true"]');
      for (const bubble of await bubbles.all()) {
        const b = await bubble.boundingBox();
        if (!b) continue;
        for (const c of await card.all()) {
          const r = await c.boundingBox();
          if (r) expect(overlap(b, r), `bubble «${(await bubble.textContent())?.slice(0, 30)}» covers the card`).toBe(false);
        }
      }
      if (await page.locator('[data-line-done="true"]').count()) break;
      await page.waitForTimeout(60);
    }
  });
}

for (const [lesson, slideId, names] of [
  ['L1-U2-2.1', 's7', ['المسح', 'الإدخال', 'المسافة']],
  ['L1-U2-2.4', 's7', ['التراجع', 'الممحاة', 'دلو التلوين']],
] as const) {
  test(`${lesson} ${slideId}: the options are icons only (names are for screen readers)`, async ({ page }) => {
    await openAt(page, lesson, slideId);
    await inputOpen(page);
    for (const name of names) {
      const option = page.getByRole('button', { name, exact: true });
      await expect(option).toBeVisible();
      // no visible words in the option (the A/B/C badge aside), only a picture: a key cap or a tool icon
      const words = await option.evaluate((el) => {
        const c = el.cloneNode(true) as HTMLElement;
        c.querySelectorAll('[class*="optionBadge"]').forEach((b) => b.remove());
        return (c.textContent ?? '').replace(/[^\p{L}]/gu, '');
      });
      expect(words, `option «${name}» shows text`).toBe('');
      expect(await option.locator('svg, [class*="optionKey"]').count()).toBeGreaterThan(0);
    }
  });
}

test('2.1 s5 key cards: name, keycap and use each on their own line; «ع / E» never splits', async ({ page }) => {
  await page.addInitScript(() => {
    (window as unknown as { __TASAWY_TIME_SCALE__: number }).__TASAWY_TIME_SCALE__ = 0.02;
  });
  await page.goto('/lesson/L1-U2-2.1');
  await page.evaluate(() =>
    localStorage.setItem(
      'tasawy.guest.progress',
      JSON.stringify({ v: 1, lessons: { 'L1-U2-2.1': { lessonVersion: 1, status: 'started', lastSlideId: 's5', doneSlides: [], stars: 0, updatedAt: '' } } }),
    ),
  );
  await page.reload();
  const start = page.getByRole('button', { name: 'ابدأ' });
  await expect(start).toHaveAttribute('aria-disabled', 'false', { timeout: 15_000 });
  await start.click({ force: true });
  await expect(next(page)).toHaveAttribute('aria-disabled', 'false', { timeout: 30_000 });
  const caps = page.locator('bdi[class*="keyCap"]');
  await expect(caps).toHaveText(['Space', 'Enter', 'Backspace', 'ع / E']);
  const heights = await caps.evaluateAll((els) => els.map((e) => e.getBoundingClientRect().height));
  // one line each, all the same height
  for (const h of heights) expect(Math.abs(h - heights[0]!)).toBeLessThan(1);
  const names = await page.locator('b[class*="keyName"]').evaluateAll((els) =>
    els.map((e) => e.getBoundingClientRect().height / parseFloat(getComputedStyle(e).lineHeight)),
  );
  for (const lines of names) expect(lines).toBeLessThan(1.5);
});

test('2.1 s6: each key looks like the real one, with its printed label over its Arabic name (founder, Dec 2026)', async ({ page }) => {
  await openAt(page, 'L1-U2-2.1', 's6');
  await inputOpen(page);
  const prints = page.locator('bdi[class*="keycapPrint"]');
  await expect(prints).toHaveText(['Space', '↵ Enter', '⌫ Backspace', 'ع / E']);
  for (const name of ['المسافة', 'الإدخال', 'المسح', 'تبديل اللغة']) await expect(page.locator('[class*="keycap"] b', { hasText: name })).toHaveCount(1);
  // widths as on a real keyboard: Space the widest, the language key the narrowest
  const widths = await page.locator('[data-key]').evaluateAll((els) => els.map((e) => e.getBoundingClientRect().width));
  expect(Math.max(...widths)).toBe(widths[0]);
  expect(Math.min(...widths)).toBe(widths[3]);
  // Latin labels read left to right: ↵ before Enter, ⌫ before Backspace
  const symbolFirst = await prints.evaluateAll((els) =>
    els.slice(1, 3).map((e) => {
      const t = e.firstChild!;
      const r = document.createRange();
      r.setStart(t, 0);
      r.setEnd(t, 1);
      const a = r.getBoundingClientRect().x;
      r.setStart(t, t.textContent!.length - 1);
      r.setEnd(t, t.textContent!.length);
      return a < r.getBoundingClientRect().x;
    }),
  );
  expect(symbolFirst).toEqual([true, true]);
});

for (const id of ['L1-U2-2.1', 'L1-U2-2.2']) {
  test(`${id} s9: the keyboard-language parent note is a button; it opens in rows per device and any tap closes it`, async ({ page }) => {
    await openAt(page, id, 's9');
    const more = page.getByRole('button', { name: 'ملاحظة للأهل: لغة الكتابة' });
    await expect(more).toBeVisible({ timeout: 30_000 });
    await expect(more).toHaveAttribute('aria-expanded', 'false');
    const card = page.getByRole('note');
    await expect(card).toHaveCount(0);
    await more.click();
    await expect(more).toHaveAttribute('aria-expanded', 'true');
    // one row per device, the shortcut keys drawn as keys
    for (const device of ['ويندوز', 'ماك', 'الهاتف والتابلت']) await expect(card.locator('b', { hasText: new RegExp(`^${device}$`) })).toHaveCount(1);
    await expect(card.locator('kbd')).toHaveText(['Alt', 'Shift', 'Control']);
    await expect(card).toContainText('زر «ع / E»');
    // the whole lesson stage stays where it is, the card stays on the stage
    expect(await page.getByTestId('stage').evaluate((s) => s.scrollTop)).toBe(0);
    const box = (await card.boundingBox())!;
    const stage = (await page.getByTestId('stage').boundingBox())!;
    expect(box.y).toBeGreaterThan(stage.y);
    // a tap anywhere closes it, even on the card itself
    await card.click();
    await expect(card).toHaveCount(0);
    await more.click();
    await page.mouse.click(stage.x + stage.width * 0.85, stage.y + stage.height * 0.85);
    await expect(card).toHaveCount(0);
    // and the button toggles it too, and Escape closes it
    await more.click();
    await more.click();
    await expect(card).toHaveCount(0);
    await more.click();
    await page.keyboard.press('Escape');
    await expect(card).toHaveCount(0);
  });
}

test('2.2 typing: the keyboard sits wholly inside the panel on every typing slide (founder, Dec 2026)', async ({ page }) => {
  for (const slide of ['s3', 's4', 's5']) {
    await openAt(page, 'L1-U2-2.2', slide);
    await inputOpen(page);
    const kb = (await keyboard(page).boundingBox())!;
    const panel = (await keyboard(page).locator('xpath=ancestor::*[contains(@class, "_panel")][1]').boundingBox())!;
    expect(kb.y + kb.height).toBeLessThanOrEqual(panel.y + panel.height - 8);
  }
});

test('2.2 s2: «مسافة بعد كل كلمة» and «نقطة في نهاية الجملة» are two separate tips', async ({ page }) => {
  await openAt(page, 'L1-U2-2.2', 's2');
  await expect(next(page)).toHaveAttribute('aria-disabled', 'false', { timeout: 40_000 });
  const tips = page.locator('[class*="sentenceTips"] > small');
  await expect(tips).toHaveText(['مسافة بعد كل كلمة', '. نقطة في نهاية الجملة']);
  const [a, b] = [(await tips.nth(0).boundingBox())!, (await tips.nth(1).boundingBox())!];
  // apart from each other, not one run of text (in stage px: phones draw the stage smaller)
  const scale = (await page.getByTestId('stage').boundingBox())!.width / 1280;
  expect((Math.max(a.x, b.x) - Math.min(a.x + a.width, b.x + b.width)) / scale).toBeGreaterThan(8);
});

test('closing slide: the end buttons wait until the line is said and the «أحسنت» card is up (founder, Dec 2026)', async ({ page }) => {
  await openAt(page, 'L1-U2-2.1', 's10', 0.3);
  const map = page.getByRole('button', { name: 'العودة إلى الخريطة' });
  const nextLesson = page.getByRole('button', { name: 'الدرس التالي' });
  const card = page.getByRole('heading', { name: 'أحسنت يا مستكشف!' });
  await expect(map).toHaveAttribute('aria-disabled', 'true');
  await expect(nextLesson).toHaveAttribute('aria-disabled', 'true');
  // a tap before then goes nowhere
  await nextLesson.click({ force: true });
  await expect(page).toHaveURL(/L1-U2-2\.1/);
  await expect(nextLesson).not.toHaveAttribute('aria-disabled', 'true', { timeout: 30_000 });
  await expect(map).not.toHaveAttribute('aria-disabled', 'true');
  await expect(card).toBeVisible();
});

test('2.2 s2: Sawi says «هكذا يستطيع الجميع أن يقرأ ما نكتب.» (founder wording)', async ({ page }) => {
  await openAt(page, 'L1-U2-2.2', 's2');
  await expect(page.getByTestId('bubble')).toContainText('هكذا يستطيع الجميع أن يقرأ ما نكتب.', { timeout: 30_000 });
});

test('2.3 s5 create a folder: a hand shows each next step, then a file glides into the new folder (founder, Dec 2026)', async ({ page }) => {
  await openAt(page, 'L1-U2-2.3', 's5');
  await inputOpen(page);
  const newFolder = page.getByRole('button', { name: /مجلد جديد/ });
  const suggestion = page.getByRole('button', { name: 'بطاقة الترحيب', exact: true }).first();
  const done = page.getByRole('button', { name: 'تمّ' });
  const cues = page.getByTestId('tap-cue');
  // 1. the new-folder button
  await expect(cues).toHaveCount(1);
  await expect(newFolder.getByTestId('tap-cue')).toHaveCount(1);
  await newFolder.click();
  // 2. the suggested name
  await expect(suggestion.getByTestId('tap-cue')).toHaveCount(1);
  await suggestion.click();
  // 3. ✓ once a name is typed
  await expect(done.getByTestId('tap-cue')).toHaveCount(1);
  await done.click();
  // 4. a faint copy of the file glides from the file to the folder, the folder marked as the place
  const hint = page.getByTestId('drag-hint');
  await expect(hint).toHaveCount(1);
  const folder = page.getByRole('button', { name: 'بطاقة الترحيب', exact: true }).last();
  await expect(folder).toHaveAttribute('data-cue', 'true');
  // gone once the file is in the folder
  const file = page.getByRole('button', { name: 'بطاقة ساوي' });
  await file.click();
  await folder.click();
  await expect(page.getByTestId('drag-hint')).toHaveCount(0);
  await expect(cues).toHaveCount(0);
  await expect(next(page)).toHaveAttribute('aria-disabled', 'false');
});

test('2.3: the off-screen panel shows the whole instruction; Sawi says the founder wording on s1', async ({ page }) => {
  await openAt(page, 'L1-U2-2.3', 's9');
  await expect(page.getByText('رتّب أدواتك وكتبك في أدراج أو صناديق', { exact: false })).toBeVisible({ timeout: 40_000 });
  await expect(page.getByText('هكذا يعمل المجلد!', { exact: true })).toBeVisible();
  await openAt(page, 'L1-U2-2.3', 's1');
  await expect(page.getByTestId('bubble')).toContainText('نحتاج أن نرتّب أعمالنا على الكمبيوتر، كما ترتّبون غرفتكم.', { timeout: 40_000 });
});

test('2.4 s5: once something is drawn, the empty signing line shows a pencil and then a hand', async ({ page }) => {
  await openAt(page, 'L1-U2-2.4', 's5');
  const sign = page.locator('label').filter({ has: page.getByRole('textbox', { name: 'من:' }) });
  // the pencil marks the empty line from the start; no hand before anything is drawn
  await expect(sign.locator('svg').first()).toBeVisible();
  await expect(sign.getByTestId('tap-cue')).toHaveCount(0);
  const area = page.getByRole('img', { name: 'لوحة الرسم' });
  const box = (await area.boundingBox())!;
  // the slide may still be fading in: draw once the drawing area is the topmost thing there
  await expect.poll(() => page.evaluate(([x, y]) => document.elementFromPoint(x!, y!)?.tagName, [box.x + 60, box.y + 60])).toBe('CANVAS');
  await page.mouse.move(box.x + 60, box.y + 60);
  await page.mouse.down();
  await page.mouse.move(box.x + 160, box.y + 100, { steps: 6 });
  await page.mouse.up();
  await expect(sign.getByTestId('tap-cue')).toBeVisible();
  await expect(sign).toHaveAttribute('data-cue', 'true');
  await page.getByRole('textbox', { name: 'من:' }).fill('نجمة تجربة');
  await expect(sign.getByTestId('tap-cue')).toHaveCount(0);
  await expect(sign.locator('svg')).toHaveCount(0);
});

test('2.4 s9: «اطبع بطاقتك» prints only the child\'s card, with the nickname', async ({ page }) => {
  await page.addInitScript(() => {
    const png = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
    localStorage.setItem('tasawy.guest.card', JSON.stringify({ name: 'بطاقة تجربة', folder: 'بطاقة الترحيب', image: png, from: 'نجمة تجربة' }));
    (window as unknown as { __printed: string[] }).__printed = [];
    window.print = () => (window as unknown as { __printed: string[] }).__printed.push(document.body.dataset.print ?? '');
  });
  await openAt(page, 'L1-U2-2.4', 's9');
  const button = page.getByRole('button', { name: 'اطبع بطاقتك' });
  await expect(button).toBeVisible({ timeout: 20_000 });
  await button.click();
  expect(await page.evaluate(() => (window as unknown as { __printed: string[] }).__printed)).toEqual(['card']);
  const sheet = page.getByTestId('print-card');
  await expect(sheet).toContainText('أهلًا بك يا ساوي في حيّ المستكشفين!');
  await expect(sheet).toContainText('من: نجمة تجربة');
  // board Print-Card: the logo, the pride title, «الرسّام», the footer line
  await expect(sheet.locator('img').first()).toHaveAttribute('src', '/art/brand/logo_h.webp');
  await expect(sheet).toContainText('رسمتُ هذه البطاقة بنفسي على الكمبيوتر!');
  await expect(sheet).toContainText('الرسّام');
  await expect(sheet).toContainText('من درس «أرسم بالكمبيوتر» في عالم تساوي');
  // the sheet only shows in print
  await expect(sheet).toBeHidden();
  await page.emulateMedia({ media: 'print' });
  await expect(sheet).toBeVisible();
  await expect(page.getByTestId('stage')).toBeHidden();
});

test('2.4 s9: the print button is disabled when there is no saved card on this device', async ({ page }) => {
  await openAt(page, 'L1-U2-2.4', 's9');
  await expect(page.getByRole('button', { name: 'اطبع بطاقتك' })).toHaveAttribute('aria-disabled', 'true', { timeout: 20_000 });
  await expect(page.getByTestId('print-card')).toHaveCount(0);
});

test('2.4 s5: the card has a triangle and a star too, and the bucket fills them', async ({ page }) => {
  await openAt(page, 'L1-U2-2.4', 's5');
  const area = page.getByRole('img', { name: 'لوحة الرسم' });
  const box = (await area.boundingBox())!;
  await expect.poll(() => page.evaluate(([x, y]) => document.elementFromPoint(x!, y!)?.tagName, [box.x + box.width / 2, box.y + box.height / 2])).toBe('CANVAS');
  const pixel = (x: number, y: number) =>
    area.evaluate((c, [px, py]) => Array.from((c as HTMLCanvasElement).getContext('2d')!.getImageData(px!, py!, 1, 1).data), [x, y]);
  for (const [name, fx] of [['مثلث', 0.3], ['نجمة', 0.7]] as const) {
    await page.getByRole('button', { name, exact: true }).click();
    await area.click({ position: { x: box.width * fx, y: box.height * 0.5 } });
  }
  await page.getByRole('button', { name: 'دلو التلوين' }).click();
  await page.getByRole('radio').first().click();
  for (const fx of [0.3, 0.7]) await area.click({ position: { x: box.width * fx, y: box.height * 0.5 } });
  // the centre of each shape is now filled (520×300 drawing coordinates)
  for (const fx of [0.3, 0.7]) expect((await pixel(Math.round(520 * fx), 150))[3]).toBeGreaterThan(0);
  // and the space outside them is not
  expect((await pixel(10, 10))[3]).toBe(0);
});
