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
import { STATES } from './lib/compare-states.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const args = process.argv.slice(2);
const arg = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : fallback;
};
const BASE = arg('base', 'http://localhost:3100');
const UNITS = arg('units', '1,2,3').split(',').map(Number);
const ONLY = arg('lesson', null);
// --boards L13-09,L32-04: capture these boards again and update their rows in the last report.
const BOARDS = arg('boards', null)?.split(',');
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

const SPEAKERS = { 'ساوي': 'sawi', 'سلمى': 'salma', 'آدم': 'adam', 'الجدة نور': 'noor', 'الراوي': 'narrator', 'سلمى وآدم': 'salma-adam', 'آدم وسلمى': 'adam-salma' };
const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
const toNum = (s) => Number(String(s).replace(/[٠-٩]/g, (d) => AR_DIGITS.indexOf(d)));
const words = (s) => strip(s).replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter(Boolean);

/** Text nodes of a board, in document order (no svg, style or script). */
function boardNodes(boardId) {
  const file = path.join(ROOT, 'design/source', `${boardId}.dc.html`);
  if (!fs.existsSync(file)) return [];
  const src = fs
    .readFileSync(file, 'utf8')
    .replace(/<svg[\s\S]*?<\/svg>/g, '')
    .replace(/<style[\s\S]*?<\/style>/g, '')
    .replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/<title[\s\S]*?<\/title>/g, '');
  return [...src.matchAll(/>([^<]+)</g)].map((m) => decode(m[1]).replace(/[\u2066-\u2069]/g, '').trim()).filter(Boolean);
}

/** The bubble a board shows: speaker, «n من m» and the sentence. */
function boardBubble(boardId) {
  const n = boardNodes(boardId);
  const ci = n.findIndex((x) => /^[٠-٩\d]+ من [٠-٩\d]+$/.test(x));
  const si = n.findIndex((x) => x in SPEAKERS);
  if (si < 0 && ci < 0) return { nodes: n };
  const from = ci >= 0 ? ci + 1 : si + 1;
  const end = n.findIndex((x, i) => i >= from && (x === 'اسمع مرة أخرى' || x === 'التالي'));
  const text = n.slice(from, end > from ? end : from + 1).join(' ').replace(/\s+/g, ' ').trim();
  const [cn, cm] = ci >= 0 ? n[ci].split(' من ').map(toNum) : [null, null];
  return { nodes: n, speaker: si >= 0 ? SPEAKERS[n[si]] : null, speakerName: si >= 0 ? n[si] : null, n: cn, m: cm, text };
}

/** Word overlap (Dice) of two texts, tashkeel and punctuation ignored. */
function overlap(a, b) {
  const A = words(a);
  const B = new Set(words(b));
  if (!A.length || !B.size) return 0;
  return (2 * A.filter((w) => B.has(w)).length) / (A.length + B.size);
}

/** Every text a slide can show (lines, prompt, options, panel), for mapping boards by content. */
function slideText(slide) {
  return JSON.stringify(slide, (k, v) => (k === 'audio' || k === 'src' || k === 'board' || k === 'alt' ? undefined : v))
    .replace(/"[a-zA-Z]+":/g, ' ')
    .replace(/[{}\[\]",]/g, ' ');
}

/** Boards of a lesson page (L11-01…), each mapped to the slide whose content it shows. */
function boardsOf(lesson, pageDir) {
  const dir = path.join(ROOT, 'design/screens', pageDir);
  if (!fs.existsSync(dir)) return [];
  const prefix = `L${lesson.unit}${lesson.id.split('.').pop()}-`;
  return fs
    .readdirSync(dir)
    .filter((f) => f.startsWith(prefix) && /^L\d\d-\d\d\.webp$/.test(f))
    .sort()
    .map((f) => {
      const id = f.replace('.webp', '');
      const bubble = boardBubble(id);
      const listed = lesson.slides.find((s) => (s.board || []).includes(id));
      // Content: the bubble sentence against the slide's lines; else all board text against all slide text.
      const score = (s) =>
        bubble.text
          ? Math.max(...s.lines.map((l) => overlap(bubble.text, l.text)), overlap(bubble.text, slideText(s)) * 0.8) + (listed === s ? 0.05 : 0)
          : overlap(bubble.nodes.join(' '), slideText(s)) + (listed === s ? 0.05 : 0);
      const ranked = lesson.slides.map((s) => ({ s, v: score(s) })).sort((a, b) => b.v - a.v);
      // Keep the slide the staging lists unless another slide's content clearly matches better.
      const own = listed ? ranked.find((r) => r.s === listed) : null;
      const pick = own && !(ranked[0].v >= 0.75 && ranked[0].v - own.v >= 0.3) ? own : ranked[0];
      return { id, bubble, slide: pick.s, listed, score: pick.v };
    });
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

async function finalState(page, lesson, slide, pick, bubble, action, retried = false) {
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
  // Show the sentence the board shows, once everything has been revealed (useNarration hook).
  await page.evaluate((b) => {
    window.__TASAWY_PICKED__ = null;
    if (!b || !b.text) return;
    const n = (s) => String(s || '').replace(/[\u064B-\u0652\u0670]/g, '').replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter(Boolean);
    const dice = (a, c) => {
      const A = n(a);
      const B = new Set(n(c));
      return A.length && B.size ? (2 * A.filter((w) => B.has(w)).length) / (A.length + B.size) : 0;
    };
    window.__TASAWY_PICK_SEGMENT__ = (segs) => {
      let best = -1;
      let bestV = -1;
      segs.forEach((g, k) => {
        const v = dice(g.text, b.text) + (b.speaker && g.speaker === b.speaker ? 0.15 : 0) + (b.m === segs.length && k === b.n - 1 ? 0.1 : 0);
        if (v > bestV) [best, bestV] = [k, v];
      });
      window.__TASAWY_PICKED__ = { k: best, total: segs.length, text: segs[best]?.text, speaker: segs[best]?.speaker, score: bestV };
      return best;
    };
  }, bubble);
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
  // The lesson must be on the slide asked for (a resume can land elsewhere under load).
  const at = await page.getByRole('progressbar', { name: 'تقدّم الدرس' }).getAttribute('aria-valuenow');
  const want = lesson.slides.findIndex((x) => x.id === slide.id) + 1;
  if (Number(at) !== want) {
    if (!retried) return finalState(page, lesson, slide, pick, bubble, action, true);
    throw new Error(`opened slide ${at}, not ${want}`);
  }
  let stateError = null;
  if (action) {
    try {
      const { ui } = await import('./lib/compare-states.mjs');
      await action(ui(page));
    } catch (e) {
      stateError = String(e.message || e).split('\n')[0];
    }
    await page.waitForTimeout(600);
  }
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
  const seg = await page.evaluate(() => window.__TASAWY_PICKED__);
  return { picked, seg, stateError };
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

const NOTES_FILE = path.join(ROOT, 'scripts/compare-notes.json');
const NOTES = fs.existsSync(NOTES_FILE) ? JSON.parse(fs.readFileSync(NOTES_FILE, 'utf8')) : {};
/**
 * A note is a reason string, or { group: 'fix' | 'accepted', reason, change }:
 * «accepted» differences come from a decision (e.g. Sawi in his plate for a long doc line);
 * «fix» ones are template, layout, colour, icon or state differences, with what was changed.
 */
function applyNote(row) {
  const n = NOTES[row.board];
  delete row.reason;
  delete row.group;
  delete row.change;
  if (!n) return row;
  if (typeof n === 'string') row.reason = n;
  else Object.assign(row, { reason: n.reason, group: n.group, ...(n.change ? { change: n.change } : {}) });
  return row;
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
    const rows = JSON.parse(fs.readFileSync(path.join(OUT, 'results.json'), 'utf8'));
    for (const r of rows) applyNote(r);
    writePage(rows);
    console.log(`page → ${path.relative(ROOT, OUT)}/index.html`);
    return;
  }
  const kept = BOARDS ? JSON.parse(fs.readFileSync(path.join(OUT, 'results.json'), 'utf8')) : [];
  if (!BOARDS) fs.rmSync(OUT, { recursive: true, force: true });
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
    const pageDir = `lesson-${lesson.unit}-${lesson.id.split('.').pop()}`;
    for (const board of boardsOf(lesson, pageDir)) {
      const { id: boardId, slide, bubble } = board;
      if (BOARDS && !BOARDS.includes(boardId)) {
        const r = kept.find((k) => k.board === boardId);
        if (r) rows.push(r);
        continue;
      }
      const boardFile = path.join(ROOT, 'design/screens', pageDir, `${boardId}.webp`);
      const row = {
        lesson: lesson.id,
        title: lesson.title,
        slide: slide.id,
        template: slide.template,
        board: boardId,
        page: pageDir,
        listedSlide: board.listed?.id ?? null,
        mapScore: Math.round(board.score * 100) / 100,
        boardLine: bubble.text ? { speaker: bubble.speakerName, n: bubble.n, m: bubble.m, text: bubble.text } : null,
        scriptLines: slide.lines.length,
      };
      errors.length = 0;
      try {
        const pick = boardPick(boardId);
        const { picked, seg, stateError } = await finalState(page, lesson, slide, pick, bubble, STATES[boardId]);
        row.state = pick && (picked || !STATES[boardId]) ? (picked ? `${pick.state === 'correct' ? 'إجابة صحيحة' : 'حاول مرة أخرى'}: ${pick.text}` : `لم أجد الخيار: ${pick.text}`) : STATES[boardId] ? 'حالة النشاط كما في اللوحة' : '';
        if (stateError) row.error = `state: ${stateError}`;
        if (seg) row.appLine = { k: seg.k + 1, total: seg.total, text: seg.text, speaker: seg.speaker, score: Math.round(seg.score * 100) / 100 };
        const shot = path.join(OUT, 'img', `${boardId}-app.webp`);
        const png = await page.locator('[data-testid="stage"]').screenshot({ type: 'png' });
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
        row.app = `img/${path.basename(shot)}`;
        fs.copyFileSync(boardFile, path.join(OUT, 'img', `${boardId}-board.webp`));
        row.boardImg = `img/${boardId}-board.webp`;
        const d = await diff(page, dataUrl(shot, 'image/webp'), dataUrl(boardFile, 'image/webp'));
        row.diff = Math.round(d.pct * 10) / 10;
        fs.writeFileSync(path.join(OUT, 'img', `${boardId}-diff.webp`), Buffer.from(d.heat, 'base64'));
        row.diffImg = `img/${boardId}-diff.webp`;
        if (errors.length) row.error = [row.error, errors.join(' | ')].filter(Boolean).join(' | ').slice(0, 200);
      } catch (e) {
        row.error = String(e.message || e).split('\n')[0].slice(0, 200);
      }
      applyNote(row);
      rows.push(row);
      const bl = row.boardLine ? `${row.boardLine.n ?? '-'}/${row.boardLine.m ?? '-'}` : '';
      const al = row.appLine ? `${row.appLine.k}/${row.appLine.total}` : '';
      console.log(`${lesson.id} ${slide.id}${board.listed && board.listed !== slide ? `(listed ${board.listed.id})` : ''} ${boardId} ${row.diff ?? '?'}% board ${bl} app ${al} ${row.state ?? ''} ${row.error ?? ''}`);
    }
  }
  await browser.close();
  // Rows of boards outside this run stay in the report.
  if (BOARDS) for (const k of kept) if (!rows.some((r) => r.board === k.board)) rows.push(k);
  rows.sort((a, b) => a.board.localeCompare(b.board));
  fs.writeFileSync(path.join(OUT, 'results.json'), JSON.stringify(rows, null, 2));
  writePage(rows);
  console.log(`\n${rows.length} slides → ${path.relative(ROOT, OUT)}/index.html`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
