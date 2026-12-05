#!/usr/bin/env node
/**
 * Board comparison: screenshot every lesson slide in its final state at 1280×720 and put it
 * next to its design board (design/screens/lesson-<u>-<l>/<board>.webp), with a difference
 * percentage per slide. Output: compare-report/index.html (+ images).
 *
 * Usage:
 *   npm run build && node scripts/next.mjs start -p 3100   (in another shell)
 *   node scripts/compare-boards.mjs [--units 1,2,3] [--lesson L1-U2-2.1] [--base http://localhost:3100]
 *
 * "Final state" = the narration of the slide has finished and the panel is open. When the
 * board shows a picked quiz answer (option background #E6F7EF correct / #FDECEC try again in
 * design/source/<board>.dc.html), the same option is tapped first so both show the same moment.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { chromium } from '@playwright/test';
import { comparePage } from './lib/compare-page.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const args = process.argv.slice(2);
const arg = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : fallback;
};
const BASE = arg('base', 'http://localhost:3100');
const UNITS = arg('units', '1,2,3').split(',').map(Number);
const ONLY = arg('lesson', null);
const OUT = path.resolve(ROOT, arg('out', 'compare-report'));
const SIZE = { width: 1280, height: 720 };

const strip = (s) => s.replace(/[ً-ْٰ]/g, '').replace(/\s+/g, ' ').trim();
const decode = (s) =>
  s
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));

/** The quiz option the board shows as picked, if any. */
function boardPick(boardId) {
  const file = path.join(ROOT, 'design/source', `${boardId}.dc.html`);
  if (!fs.existsSync(file)) return null;
  const src = fs.readFileSync(file, 'utf8');
  for (const [bg, state] of [
    ['#E6F7EF', 'correct'],
    ['#FDECEC', 'retry'],
  ]) {
    const m = src.match(new RegExp(`<button style="[^"]*background:${bg}[^"]*"[^>]*>([\\s\\S]*?)</button>`, 'i'));
    if (m) {
      const text = decode(m[1].replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, ' '));
      return { state, text: strip(text) };
    }
  }
  return null;
}

function lessons() {
  const dir = path.join(ROOT, 'content/lessons/L1');
  return fs
    .readdirSync(dir, { recursive: true })
    .filter((f) => String(f).endsWith('.json'))
    .map((f) => JSON.parse(fs.readFileSync(path.join(dir, String(f)), 'utf8')))
    .filter((l) => UNITS.includes(l.unit) && (!ONLY || l.id === ONLY))
    .sort((a, b) => a.id.localeCompare(b.id, 'en', { numeric: true }));
}

async function finalState(page, lesson, slide, pick) {
  await page.goto(`${BASE}/lesson/${lesson.id}`);
  await page.evaluate(
    ([id, slideId, version]) =>
      localStorage.setItem(
        'tasawy.guest.progress',
        JSON.stringify({ v: 1, lessons: { [id]: { lessonVersion: version, status: 'started', lastSlideId: slideId, doneSlides: [], stars: 0, updatedAt: '' } } }),
      ),
    [lesson.id, slide.id, lesson.version],
  );
  await page.reload();
  const start = page.getByRole('button', { name: 'ابدأ' });
  await start.waitFor({ timeout: 20_000 });
  for (let t = 0; t < 200 && (await start.getAttribute('aria-disabled')) !== 'false'; t++) await page.waitForTimeout(100);
  await start.click({ force: true });
  // Narration finished and, when the slide has a panel, input open.
  await page.waitForFunction(
    () => {
      const s = document.querySelector('[data-template]');
      if (!s || s.getAttribute('data-ready') !== 'true') return false;
      const panel = s.querySelector('[data-input-open]');
      return s.getAttribute('data-line-done') === 'true' && (!panel || panel.getAttribute('data-input-open') === 'true' || panel.getAttribute('data-visible') === 'true');
    },
    null,
    { timeout: 60_000 },
  );
  await page.waitForTimeout(400);
  let picked = null;
  if (pick) {
    picked = await page.evaluate((want) => {
      const norm = (s) => s.replace(/[\u064B-\u0652\u0670]/g, '').replace(/^[\s\p{N}]+(?=\S)/u, '').replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim();
      const w = norm(want.text);
      const buttons = [...document.querySelectorAll('[data-template] button')].filter((x) => norm(x.textContent || ''));
      const b =
        buttons.find((x) => norm(x.textContent || '') === w) ||
        buttons.find((x) => norm(x.textContent || '').includes(w) || w.includes(norm(x.textContent || ''))) ||
        buttons.find((x) => norm(x.textContent || '').split(' ').slice(0, 2).join(' ') === w.split(' ').slice(0, 2).join(' '));
      if (!b) return null;
      b.click();
      return norm(b.textContent || '');
    }, pick);
    if (picked) {
      // Feedback card read to the end (time scale makes this short).
      await page.waitForTimeout(600);
      await page
        .waitForFunction(() => document.querySelector('[data-template]')?.getAttribute('data-line-done') === 'true', null, { timeout: 30_000 })
        .catch(() => {});
    }
  }
  await page.waitForTimeout(1200);
  return { picked };
}

/** Percentage of pixels that differ clearly (any channel > 48 after a light blur), at 640×360. */
async function diff(page, a, b) {
  return page.evaluate(
    async ([srcA, srcB]) => {
      const load = (src) =>
        new Promise((res, rej) => {
          const i = new Image();
          i.onload = () => res(i);
          i.onerror = rej;
          i.src = src;
        });
      const [ia, ib] = await Promise.all([load(srcA), load(srcB)]);
      const W = 640;
      const H = 360;
      const read = (img) => {
        const c = new OffscreenCanvas(W, H);
        const x = c.getContext('2d');
        x.filter = 'blur(1px)';
        x.drawImage(img, 0, 0, W, H);
        return x.getImageData(0, 0, W, H).data;
      };
      const da = read(ia);
      const db = read(ib);
      const heat = new OffscreenCanvas(W, H);
      const hx = heat.getContext('2d');
      const out = hx.createImageData(W, H);
      let n = 0;
      for (let p = 0; p < da.length; p += 4) {
        const d = Math.max(Math.abs(da[p] - db[p]), Math.abs(da[p + 1] - db[p + 1]), Math.abs(da[p + 2] - db[p + 2]));
        const g = (da[p] + da[p + 1] + da[p + 2]) / 3;
        if (d > 48) {
          n++;
          out.data.set([230, 40, 60, 255], p);
        } else out.data.set([g * 0.35 + 160, g * 0.35 + 160, g * 0.35 + 160, 255], p);
      }
      hx.putImageData(out, 0, 0);
      const blob = await heat.convertToBlob({ type: 'image/webp', quality: 0.7 });
      const buf = new Uint8Array(await blob.arrayBuffer());
      let bin = '';
      for (let i = 0; i < buf.length; i += 0x8000) bin += String.fromCharCode(...buf.subarray(i, i + 0x8000));
      return { pct: (n / (W * H)) * 100, heat: btoa(bin) };
    },
    [a, b],
  );
}

const dataUrl = (file, type) => `data:${type};base64,${fs.readFileSync(file).toString('base64')}`;

function writePage(rows) {
  let commit = '';
  try {
    commit = execSync('git rev-parse --short HEAD', { cwd: ROOT }).toString().trim();
  } catch {}
  const d = new Date();
  const date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const body = comparePage(rows, { date, commit });
  // page.html: the body only (for publishing as a page); index.html: a full document to open locally.
  fs.writeFileSync(path.join(OUT, 'page.html'), body);
  fs.writeFileSync(path.join(OUT, 'index.html'), `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>${body}</body></html>`);
}

async function main() {
  if (args.includes('--page-only')) {
    writePage(JSON.parse(fs.readFileSync(path.join(OUT, 'results.json'), 'utf8')));
    console.log(`page → ${path.relative(ROOT, OUT)}/index.html`);
    return;
  }
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(path.join(OUT, 'img'), { recursive: true });
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: SIZE, deviceScaleFactor: 1, locale: 'ar', reducedMotion: 'reduce' });
  await context.addInitScript(() => {
    window.__TASAWY_TIME_SCALE__ = 0.05;
  });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  const rows = [];
  for (const lesson of lessons()) {
    const page_ = `lesson-${lesson.unit}-${lesson.id.split('.').pop()}`;
    for (const slide of lesson.slides) {
      const boardId = (slide.board || []).at(-1);
      const boardFile = boardId && path.join(ROOT, 'design/screens', page_, `${boardId}.webp`);
      const row = { lesson: lesson.id, title: lesson.title, slide: slide.id, template: slide.template, board: boardId, page: page_ };
      errors.length = 0;
      try {
        const pick = boardId ? boardPick(boardId) : null;
        const { picked } = await finalState(page, lesson, slide, pick);
        row.state = pick ? (picked ? `${pick.state === 'correct' ? 'إجابة صحيحة' : 'حاول مرة أخرى'}: ${pick.text}` : `لم أجد الخيار: ${pick.text}`) : '';
        const shot = path.join(OUT, 'img', `${boardId || lesson.id + '-' + slide.id}-app.webp`);
        const png = await page.locator('[data-testid="stage"]').screenshot({ type: 'png' });
        fs.writeFileSync(shot + '.png', png);
        // webp via the browser keeps the report small
        const webp = await page.evaluate(async (src) => {
          const i = new Image();
          await new Promise((r) => ((i.onload = r), (i.src = src)));
          const c = new OffscreenCanvas(i.width, i.height);
          c.getContext('2d').drawImage(i, 0, 0);
          const buf = new Uint8Array(await (await c.convertToBlob({ type: 'image/webp', quality: 0.82 })).arrayBuffer());
          let bin = '';
          for (let k = 0; k < buf.length; k += 0x8000) bin += String.fromCharCode(...buf.subarray(k, k + 0x8000));
          return btoa(bin);
        }, `data:image/png;base64,${png.toString('base64')}`);
        fs.writeFileSync(shot, Buffer.from(webp, 'base64'));
        fs.rmSync(shot + '.png');
        row.app = `img/${path.basename(shot)}`;
        if (boardFile && fs.existsSync(boardFile)) {
          fs.copyFileSync(boardFile, path.join(OUT, 'img', `${boardId}-board.webp`));
          row.boardImg = `img/${boardId}-board.webp`;
          const d = await diff(page, dataUrl(shot, 'image/webp'), dataUrl(boardFile, 'image/webp'));
          row.diff = Math.round(d.pct * 10) / 10;
          fs.writeFileSync(path.join(OUT, 'img', `${boardId}-diff.webp`), Buffer.from(d.heat, 'base64'));
          row.diffImg = `img/${boardId}-diff.webp`;
        }
        if (errors.length) row.error = errors.join(' | ').slice(0, 200);
      } catch (e) {
        row.error = String(e.message || e).split('\n')[0].slice(0, 200);
      }
      rows.push(row);
      console.log(`${lesson.id} ${slide.id} ${boardId ?? '-'} ${row.diff ?? '?'}% ${row.state ?? ''} ${row.error ?? ''}`);
    }
  }
  await browser.close();
  fs.writeFileSync(path.join(OUT, 'results.json'), JSON.stringify(rows, null, 2));
  writePage(rows);
  console.log(`\n${rows.length} slides → ${path.relative(ROOT, OUT)}/index.html`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
