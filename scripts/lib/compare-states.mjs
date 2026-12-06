/**
 * Activity states drawn on the design boards. Each entry brings the slide to the moment its board
 * shows (cards placed, letters typed, folder being named…), using the same taps a child makes.
 * Read from the boards in design/screens; keep in step with them.
 */

const norm = (s) =>
  String(s || '')
    .replace(/[ً-ْٰ]/g, '')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();

/** Helpers bound to a Playwright page. */
export function ui(page) {
  const slide = () => page.locator('[data-template]').last();
  const settle = (ms = 250) => page.waitForTimeout(ms);
  /** Click the button inside the slide whose text (or label) best matches. */
  async function tap(text, scope = 'button, [role="option"]') {
    const want = norm(text);
    const handle = await slide().evaluateHandle(
      (root, [w, sel]) => {
        const n = (s) => String(s || '').replace(/[ً-ْٰ]/g, '').replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim();
        const els = [...root.querySelectorAll(sel)];
        const label = (e) => n(e.getAttribute('aria-label') || '') + ' ' + n(e.textContent);
        return (
          els.find((e) => n(e.textContent) === w || n(e.getAttribute('aria-label')) === w) ||
          els.find((e) => label(e).includes(w)) ||
          // «رسمة البيت» on the board, «رسمة بيت» in the app: the most shared words, ignoring «ال».
          (() => {
            const ws = (t) => t.split(' ').map((x) => x.replace(/^ال/, '')).filter(Boolean);
            const want = ws(w);
            let best = null;
            let score = 0;
            for (const e of els) {
              const have = new Set(ws(label(e)));
              const v = want.filter((x) => have.has(x)).length / want.length;
              if (v > score) [best, score] = [e, v];
            }
            return score >= 0.99 ? best : null;
          })()
        );
      },
      [want, scope],
    );
    const el = handle.asElement();
    if (!el) throw new Error(`state: no control «${text}»`);
    await el.click({ force: true });
    await settle();
  }
  /** Tap a card, then the bucket / folder / slot that holds the given title. */
  async function place(card, target) {
    await tap(card);
    await tap(target, '[data-bucket], [data-drop]');
  }
  /** Type with the physical keyboard (the activities listen on window). */
  async function type(text) {
    // A focused text field (folder name) takes real key presses; the keyboard activities listen on window.
    const field = await page.evaluate(() => {
      const a = document.activeElement;
      return !!a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA');
    });
    if (field) {
      await page.keyboard.type(text, { delay: 40 });
      return settle();
    }
    for (const ch of text) {
      await page.evaluate((key) => window.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true })), ch);
      await settle(60);
    }
  }
  /** Drag on the drawing canvas, in canvas units (520×300). */
  async function draw(points) {
    const box = await slide().locator('canvas[role="img"]').first().boundingBox({ timeout: 2000 }).catch(() => null)
      || await slide().locator('svg[role="img"], [role="img"]').last().boundingBox();
    const at = ([x, y]) => [box.x + (x / 520) * box.width, box.y + (y / 300) * box.height];
    const [sx, sy] = at(points[0]);
    await page.mouse.move(sx, sy);
    await page.mouse.down();
    for (const p of points.slice(1)) {
      const [x, y] = at(p);
      await page.mouse.move(x, y, { steps: 4 });
    }
    await page.mouse.up();
    await settle();
  }
  return { page, slide, tap, place, type, draw, settle };
}

const sorts = (pairs) => async (u) => {
  for (const [card, bucket] of pairs) await u.place(card, bucket);
};

export const STATES = {
  // unit 1
  'L11-05': sorts([['الهاتف الذكي', 'فيه كمبيوتر'], ['الملعقة', 'ليس فيه كمبيوتر']]),
  'L12-06': sorts([['لوحة المفاتيح', 'مدخلات'], ['الشاشة', 'مخرجات']]),
  'L13-05': async (u) => {
    // Board: heart begun — row 1 cells 2 and 4, row 2 cells 1–3, row 3 cells 1–2 (counted from the left).
    const cells = await u.slide().locator('[aria-label^="الصف"]').all();
    const boxes = await Promise.all(cells.map(async (c) => ({ c, b: await c.boundingBox() })));
    boxes.sort((a, b) => a.b.y - b.b.y || a.b.x - b.b.x);
    for (const [r, col] of [[0, 1], [0, 3], [1, 0], [1, 1], [1, 2], [2, 0], [2, 1]]) await boxes[r * 5 + col].c.click({ force: true });
  },
  'L14-07': sorts([['ينفّذ الأوامر', 'المعالج يفكّر'], ['يحفظ الصور', 'التخزين يحفظ']]),
  // unit 2
  'L21-03': async (u) => {
    for (let i = 0; i < 4; i++) {
      const b = u.slide().locator('[aria-label^="فقاعة"]').first();
      await b.click({ force: true });
      await u.settle(500);
    }
  },
  // the shape's name sits on the card's picture (its shadow is «ظلّ مثلث»), so tap it by its exact label
  'L21-04': async (u) => {
    await u.slide().getByLabel('مثلث', { exact: true }).click({ force: true });
    await u.settle();
    await u.tap('ظل مثلث', '[data-bucket]');
  },
  // the options are icons only, so the picked answer is tapped by its name (board: «صحيح!»)
  'L21-07': async (u) => u.tap('المسح'),
  'L21-06': sorts([['فراغ بين الكلمات', 'المسافة'], ['يمسح حرفًا', 'المسح']]),
  'L22-03': async (u) => u.type('ساو'),
  'L22-04': async (u) => u.type('أهلا بك يا'),
  'L22-05': async (u) => {
    await u.tap('تبديل اللغة');
    await u.type('Hel');
  },
  'L23-04': async (u) => {
    await u.place('رسمة شمس', 'رسوماتي');
    await u.place('صورة قطة', 'صوري');
    await u.place('قصة الأرنب', 'قصصي');
    await u.tap('رسمة البيت');
  },
  'L23-05': async (u) => {
    await u.tap('مجلد جديد');
    // The name box has only the on-screen keyboard: tap its keys.
    for (const ch of 'بطاقة التر') {
      const key = u.slide().locator(`[aria-label="لوحة المفاتيح"] button[aria-label="${ch === ' ' ? 'المسافة' : ch}"]`).first();
      await key.click({ force: true });
      await u.settle(60);
    }
  },
  'L23-06': async (u) => {
    await u.tap('سلة المحذوفات');
    await u.tap('رسمة الوردة');
  },
  'L24-04': async (u) => {
    // a circle is placed with one tap (radius 50), then filled at the same point
    await u.tap('دائرة');
    await u.draw([[160, 150], [160, 150]]);
    await u.tap('أزرق');
    await u.tap('دلو التلوين');
    await u.draw([[160, 150], [160, 150]]);
    await u.tap('برتقالي');
    await u.tap('الفرشاة');
    await u.draw([[300, 60], [330, 120], [310, 190], [350, 240]]);
    await u.tap('الممحاة'); // board: two tasks done, the eraser picked for the third
  },
  'L24-05': async (u) => {
    await u.tap('دائرة');
    await u.draw([[180, 40], [200, 60], [215, 75]]);
    await u.tap('مربع');
    await u.draw([[260, 120], [300, 160], [330, 190]]);
  },
  'L24-06': async (u) => {
    await u.tap('بطاقة ترحيب بساوي');
    await u.tap('احفظ');
  },
  // unit 3
  'L31-04': async (u) => {
    await u.tap('أكتب الرسالة على جهازي');
    await u.tap('أضغط إرسال');
  },
  'L32-04': sorts([['لوني المفضل', 'أشاركه بأمان'], ['طعامي المفضل', 'أشاركه بأمان'], ['عنوان بيتي', 'أسأل أهلي أولا'], ['اسم مدرستي', 'أسأل أهلي أولا']]),
  'L33-04': sorts([['فيل يقفز فوق القمر الأزرق', 'قفل قوي'], ['12345', 'قفل ضعيف'], ['آدم', 'قفل ضعيف']]),
  'L35-04': sorts([['ألعب الكرة في الحديقة', 'بعيد عن الشاشة'], ['أقرأ قصة ورقية', 'بعيد عن الشاشة'], ['أرسم على الكمبيوتر', 'على الشاشة']]),
};
