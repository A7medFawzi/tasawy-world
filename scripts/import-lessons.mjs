#!/usr/bin/env node
// Imports Level 1 lessons from the lesson scripts into lesson JSON (CLAUDE.md §7, build plan step 2).
//
//   docs/handoff/lesson-scripts-L1.md   → all kid-facing voiced text, questions, options, feedback
//   content/staging/<lesson id>.json     → layout per slide from the design boards: template,
//                                          background, characters and poses, panel layout and board copy
//   content/lessons/L1/U<n>/<n.m>.json   ← output (do not edit by hand; re-run this script)
//
// Usage: node scripts/import-lessons.mjs [--check]   (--check fails if the output is out of date)
import fs from 'node:fs';
import path from 'node:path';
import { parseLessonScripts, splitSentences } from './lib/parse-scripts.mjs';
import { boardBubble, boardPanel, boardPanelTitleSize, boardProps, boardSteps } from './lib/boards.mjs';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SCRIPTS = path.join(root, 'docs/handoff/lesson-scripts-L1.md');
const STAGING = path.join(root, 'content/staging');
const OUT = path.join(root, 'content/lessons/L1');
const check = process.argv.includes('--check');

const LESSON_VERSION = 1;
const OPTION_IDS = ['a', 'b', 'c', 'd', 'e'];
const CORRECT_TITLES = ['إجابة صحيحة!', 'أحسنت!', 'صحيح!', 'رائع!', 'ممتاز!'];
const todos = [];

const { lessons } = parseLessonScripts(fs.readFileSync(SCRIPTS, 'utf8'));
const stagingFiles = fs.readdirSync(STAGING).filter((f) => f.endsWith('.json'));

const pad = (n) => String(n).padStart(2, '0');

/* ---------- light tashkeel (CLAUDE.md §8; content/tashkeel.json) ---------- */
const TASHKEEL = JSON.parse(fs.readFileSync(path.join(root, 'content/tashkeel.json'), 'utf8'));
const AR_LETTER = '\\u0621-\\u064A\\u064B-\\u0652';
const wordRe = new RegExp(`(^|[^${AR_LETTER}])(${Object.keys(TASHKEEL.words).sort((a, b) => b.length - a.length).join('|')})(?=$|[^${AR_LETTER}])`, 'g');
function vocalize(text) {
  if (typeof text !== 'string') return text;
  let out = text.replace(wordRe, (m, pre, w) => pre + TASHKEEL.words[w]);
  if (TASHKEEL.tanweenBeforeAlif) out = out.replace(/اً/g, 'ًا');
  return out;
}

/* ---------- text-keyed staging tables (cardImages, optionGrids, …) ---------- */
// Keys are compared without tashkeel: staging is written from the plain scripts, while the text
// has light tashkeel by the time it is looked up (founder feedback, 4 Dec 2026).
const stripTashkeel = (t) => String(t).replace(/[\u064B-\u0652]/g, '');
/** Share of the board text's words found in a line (tashkeel and punctuation ignored). */
function contains(line, boardText) {
  const w = (t) => stripTashkeel(t).replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter(Boolean);
  const B = w(boardText);
  const L = new Set(w(line));
  return B.length ? B.filter((x) => L.has(x)).length / B.length : 0;
}
const usedKeys = new Map(); // "lesson|board|table" -> Set of keys used
function byText(table, text, where) {
  if (!table) return undefined;
  const hit = Object.keys(table).find((k) => stripTashkeel(k) === stripTashkeel(text));
  if (hit !== undefined) {
    if (!usedKeys.has(where)) usedKeys.set(where, new Set());
    usedKeys.get(where).add(hit);
  }
  return hit === undefined ? undefined : table[hit];
}

/* ---------- characters: fixed heights so scale never changes (CLAUDE.md §8) ---------- */
const CHARACTERS = JSON.parse(fs.readFileSync(path.join(root, 'content/characters/map.json'), 'utf8')).assets;
const STANDING_HEIGHT = { sawi: 320, salma: 350, adam: 350, noor: 360 };
const PLATE_HEIGHT = 238;
function figure(c) {
  const meta = CHARACTERS[c.asset];
  if (!meta) throw new Error(`character ${c.asset} is not in content/characters/map.json`);
  const who = c.asset.split('_')[0];
  const plate = Boolean(meta.plate);
  const height = plate ? PLATE_HEIGHT : meta.pose === 'sitting' ? c.height : STANDING_HEIGHT[who];
  if (!Number.isFinite(height)) throw new Error(`character ${c.asset}: no height (a sitting pose needs the height from its board)`);
  const out = { asset: c.asset, alt: meta.alt, height, aspect: meta.aspect };
  if (plate) out.plate = true;
  if (c.right !== undefined) out.right = c.right;
  if (c.bottom !== undefined) out.bottom = c.bottom;
  return out;
}

/* ---------- founder decisions recorded in staging (applied before tashkeel) ---------- */
function applyFounder(s, st) {
  const f = st.founder;
  if (!f) return s;
  const c = structuredClone(s);
  for (const [i, speaker] of Object.entries(f.speakers ?? {})) c.lines[Number(i)].speaker = speaker;
  for (const [i, extra] of Object.entries(f.appendToLine ?? {})) c.lines[Number(i)].text += ` ${extra}`;
  for (const [from, to] of Object.entries(f.replaceInLines ?? {})) for (const l of c.lines) l.text = l.text.replace(from, to);
  if (f.retry) c.retry = f.retry;
  if (f.solution) c.solution = f.solution;
  if (f.bits) {
    c.prompt = f.bits.prompt;
    c.solution = f.bits.solution;
    c.success = f.bits.success;
    c.retry = f.bits.retry;
    c.hintAfterAttempts = f.bits.hintAfterAttempts;
    c.nextAfterAttempts = f.bits.nextAfterAttempts;
  }
  return c;
}

/** Light tashkeel on every kid-facing text from the scripts (parent notes and image descriptions stay as written). */
function vocalizeSlide(s) {
  const c = structuredClone(s);
  for (const l of c.lines) l.text = vocalize(l.text);
  c.prompt = vocalize(c.prompt);
  for (const o of c.options) o.text = vocalize(o.text);
  const fb = c.feedback;
  for (const k of Object.keys(fb.byIndex)) fb.byIndex[k] = vocalize(fb.byIndex[k]);
  fb.byText = Object.fromEntries(Object.entries(fb.byText).map(([k, v]) => [vocalize(k), vocalize(v)]));
  fb.correct = vocalize(fb.correct);
  fb.wrong = vocalize(fb.wrong);
  for (const x of [c.ack, c.success, c.retry]) if (x) x.text = vocalize(x.text);
  if (c.buckets) c.buckets = c.buckets.map(vocalize);
  if (c.cards) for (const g of c.cards) { g.bucket = vocalize(g.bucket); g.items = g.items.map(vocalize); }
  if (c.order) c.order = c.order.map(vocalize);
  return c;
}

function line(lessonId, slideId, key, speaker, text, extra = {}) {
  return { speaker, text, sentences: splitSentences(text), audio: `${lessonId}-${slideId}-${key}-${speaker}.mp3`, ...extra };
}

/** Splits «إجابة صحيحة! هذه هي الخطوات الثلاث.» into a title and the rest, as on the boards. */
function splitTitle(text) {
  const title = CORRECT_TITLES.find((t) => text.startsWith(t));
  if (!title) return { title: null, body: text };
  return { title, body: text.slice(title.length).trim() };
}

function optionFeedback(s, option, index) {
  const fb = s.feedback;
  if (fb.byIndex[index + 1]) return fb.byIndex[index + 1];
  const bare = (t) => t.replace(/[\u064B-\u0652]/g, '');
  const byText = Object.entries(fb.byText).find(([k]) => bare(option.text).includes(bare(k)) || bare(k).includes(bare(option.text)));
  if (byText) return byText[1];
  return option.correct ? fb.correct : fb.wrong;
}

function bucketId(i) {
  return `b${i + 1}`;
}

const written = [];
for (const file of stagingFiles) {
  const staging = JSON.parse(fs.readFileSync(path.join(STAGING, file), 'utf8'));
  const lessonId = staging.lesson; // L1-U1-1.1
  const number = lessonId.split('-')[2];
  const unit = Number(number.split('.')[0]);
  const script = lessons.find((l) => l.number === number);
  if (!script) throw new Error(`${file}: lesson ${number} is not in the scripts`);

  const slides = script.slides.map((raw) => {
    const st = staging.slides.find((x) => x.n === raw.number);
    if (!st) throw new Error(`${lessonId}: no staging for slide ${raw.number}`);
    const s = vocalizeSlide(applyFounder(raw, st));
    const ad = st.activityData;
    const id = `s${s.number}`;
    const base = {
      id,
      number: s.number,
      name: s.name,
      board: st.boards ?? [st.board],
      template: st.template,
      background: { src: `/art/backgrounds/${st.background}.webp`, blurPx: st.blur, ...(s.image ? { alt: s.image } : {}) },
      lines: s.lines.map((l, i) => line(lessonId, id, pad(i + 1), l.speaker, l.text, l.direction ? { direction: l.direction } : {})),
    };
    if (st.cast) base.cast = st.cast.map(figure);
    // Instruction lines: the scripts give them to «الراوي», the boards to Sawi. On an activity slide
    // whose board bubble is Sawi's, his column voice reads them (founder review, 5 Dec 2026).
    const boardSpeaker = base.board.map(boardBubble).filter(Boolean)[0]?.speaker;
    if (st.template === 'activity' && boardSpeaker === 'sawi')
      for (const l of base.lines) if (l.speaker === 'narrator') {
        l.speaker = 'sawi';
        l.audio = l.audio.replace(/-narrator\.mp3$/, '-sawi.mp3');
      }
    // The bubble each board draws (box, text size, tail), attached to the line it shows.
    const bubbles = {};
    for (const b of base.board) {
      const bb = boardBubble(b);
      if (!bb) continue;
      const scored = base.lines.map((l, i) => ({ i, v: contains(l.text, bb.text) })).sort((x, y) => y.v - x.v);
      if (!scored.length || scored[0].v < 0.8) continue;
      const { text: _t, speaker: _s, ...box } = bb;
      bubbles[scored[0].i] = { board: b, ...box };
    }
    if (Object.keys(bubbles).length) base.boardBubbles = bubbles;
    // The panel's height as drawn on the board (top 110, x 40–876; never below y 590).
    const panelBox = base.board.map(boardPanel).filter(Boolean).at(-1);
    if (panelBox) base.panelHeight = panelBox.height;
    const titleSize = base.board.map(boardPanelTitleSize).filter(Boolean).at(-1);
    if (titleSize) base.panelTitleSize = titleSize;
    // Picture sizes as drawn on the board(s), by prop name.
    const props = Object.assign({}, ...base.board.map(boardProps));
    if (Object.keys(props).length) base.propSizes = props;
    if (st.column) base.column = figure(st.column);
    if (st.moods) {
      // Expression per moment: from line[.sentence] onwards, a character (or the column) changes pose.
      base.moods = Object.fromEntries(
        Object.entries(st.moods).map(([at, change]) => [
          at,
          Object.fromEntries(
            Object.entries(change).map(([who, asset]) => {
              const prev = (st.cast ?? []).find((c) => c.asset.startsWith(`${who}_`));
              // A sitting pose keeps the height it has in the scene (fixed heights are for standing poses).
              return [who, figure({ asset, ...(prev ? { right: prev.right, bottom: prev.bottom, height: prev.height } : {}) })];
            }),
          ),
        ]),
      );
    }
    if (st.sceneCards) base.sceneCards = st.sceneCards;

    // A question or activity with no voiced line: the guide reads the prompt aloud (as in board Seq-Quiz).
    const guideSpeaker = st.column?.asset?.split('_')[0] ?? 'sawi';
    if (!base.lines.length && s.prompt && ['question', 'activity'].includes(st.template)) {
      base.lines.push(line(lessonId, id, '01', guideSpeaker, s.prompt, { readsPrompt: true }));
    }

    if (s.kind === 'quiz') {
      base.activity = 'quiz';
      base.quiz = {
        prompt: s.prompt ?? null,
        explore: s.explore,
        options: s.options.map((o, i) => {
          const fb = s.explore ? null : optionFeedback(s, o, i);
          if (!s.explore && !fb) todos.push(`${lessonId} ${id}: no feedback for option «${o.text}»`);
          const parts = fb ? splitTitle(fb) : null;
          return {
            id: OPTION_IDS[i],
            text: o.text,
            ...(o.correct ? { correct: true } : {}),
            ...(fb
              ? { feedback: line(lessonId, id, `fb-${OPTION_IDS[i]}`, 'sawi', parts.body || fb, parts.title ? { title: parts.title } : {}) }
              : {}),
            ...((g) => (g ? { grid: g === 'code' ? s.grid : g } : {}))(byText(st.optionGrids, o.text, `${lessonId}|${st.board}|optionGrids`)),
          };
        }),
        ...(s.grid ? { grid: s.grid } : {}),
        ...(s.ack ? { ack: line(lessonId, id, 'ack', s.ack.speaker, s.ack.text) } : {}),
      };
      if (!s.prompt) todos.push(`${lessonId} ${id}: quiz has no prompt`);
      if (!s.explore && !s.options.some((o) => o.correct)) todos.push(`${lessonId} ${id}: quiz has no correct option`);
    }

    if (s.kind === 'sort' && !ad) {
      const bucketTitles = s.buckets ?? s.cards.map((c) => c.bucket);
      base.activity = 'sort';
      base.sort = {
        prompt: s.prompt ?? null,
        buckets: bucketTitles.map((title, i) => ({ id: bucketId(i), title })),
        cards: s.cards.flatMap((group) => {
          const b = bucketTitles.indexOf(group.bucket);
          if (b === -1) todos.push(`${lessonId} ${id}: card group «${group.bucket}» matches no bucket`);
          return group.items.map((text) => ({ text, bucket: bucketId(b) }));
        }).map((c, i) => ((img) => ({ id: `c${i + 1}`, ...c, ...(img ? { image: img } : {}) }))(byText(st.cardImages, c.text, `${lessonId}|${st.board}|cardImages`))),
        success: s.success ? line(lessonId, id, 'ok', s.success.speaker, s.success.text) : null,
        retry: s.retry ? line(lessonId, id, 'retry', s.retry.speaker, s.retry.text) : null,
      };
      if (!s.retry) todos.push(`${lessonId} ${id}: sort has no «عند الخطأ» line`);
    }

    if (s.kind === 'order') {
      base.activity = 'order';
      base.order = {
        prompt: s.prompt ?? null,
        steps: s.order.map((text, i) => ({ id: `t${i + 1}`, text })),
        success: s.success ? line(lessonId, id, 'ok', s.success.speaker, s.success.text) : null,
        retry: s.retry ? line(lessonId, id, 'retry', s.retry.speaker, s.retry.text) : null,
      };
    }

    if (s.kind === 'bits') {
      base.activity = 'bits';
      base.bits = {
        prompt: s.prompt ?? null,
        size: 5,
        solution: s.solution ?? null,
        // From the scripts' hint line: «يظهر بعد محاولتين … يتفعّل «التالي» … بعد 3 محاولات».
        hintAfterAttempts: s.hintAfterAttempts ?? (/محاولتين/.test(s.hint ?? '') ? 2 : 2),
        nextAfterAttempts: s.nextAfterAttempts ?? (Number((s.hint ?? '').match(/بعد (\d+) محاولات/)?.[1]) || null),
        // «المحاولة = 9 مربعات»: how many lit cells make an attempt; must match the solution.
        attemptCells: Number((s.hint ?? '').match(/المحاولة = (\d+)/)?.[1]) || null,
        success: s.success ? line(lessonId, id, 'ok', s.success.speaker, s.success.text) : null,
        retry: s.retry ? line(lessonId, id, 'retry', s.retry.speaker, s.retry.text) : null,
      };
    }

    /* ---------- unit 2 activities (data drafted from the boards in staging.activityData) ---------- */
    const ok = s.success ? line(lessonId, id, 'ok', s.success.speaker, s.success.text) : null;
    const retry = s.retry ? line(lessonId, id, 'retry', s.retry.speaker, s.retry.text) : null;
    if (s.kind === 'click') {
      base.activity = 'click';
      base.click = { prompt: ad?.prompt ?? null, count: ad?.count ?? 10, success: ok };
    }
    if (s.kind === 'sort' && ad?.kind === 'sortShapes') {
      // 2.1 s4: drag each shape to its shadow (script: «دائرة ومربع ومثلث، وفي الجهة الأخرى ظلالها»).
      base.activity = 'sort';
      base.sort = {
        prompt: ad.prompt,
        layout: 'shapes',
        buckets: ad.cards.map((c, i) => ({ id: bucketId(i), title: `ظلّ ${c.text}`, shape: c.shape })),
        cards: ad.cards.map((c, i) => ({ id: `c${i + 1}`, text: c.text, bucket: bucketId(i), shape: c.shape })),
        success: ok,
        retry,
      };
    }
    if (s.kind === 'sort' && ad?.kind === 'sortPairs') {
      // 2.1 s6 «الأزواج»: each function is placed in front of its key (board L21-06).
      base.activity = 'sort';
      const keys = s.cards.map((c) => c.items[0]);
      base.sort = {
        prompt: ad.prompt,
        layout: 'pairs',
        buckets: keys.map((k, i) => ({ id: bucketId(i), title: k, keycap: byText(ad.keys, k, `${lessonId}|${st.board}|keys`) ?? null })),
        cards: s.cards.map((c, i) => ({ id: `c${i + 1}`, text: c.bucket, bucket: bucketId(i) })),
        success: ok,
        retry,
      };
    }
    if (s.kind === 'typing') {
      const target = ad?.target ?? s.prompt;
      base.activity = 'typing';
      base.typing = {
        prompt: ad?.prompt ?? null,
        // Keys are typed without tashkeel; the target is shown as written.
        target: stripTashkeel(target ?? ''),
        display: target ?? '',
        layout: ad?.layout ?? 'ar',
        switchFirst: Boolean(ad?.switchFirst),
        showTarget: Boolean(ad?.showTarget),
        success: ok,
        retry: s.feedback.wrong ? line(lessonId, id, 'retry', 'sawi', s.feedback.wrong) : null,
      };
      if (!target) todos.push(`${lessonId} ${id}: typing has no target text`);
    }
    if (s.kind === 'files') {
      base.activity = 'files';
      base.files = { ...ad, success: ok, retry };
      delete base.files.kind;
    }
    if (s.kind === 'canvas') {
      base.activity = 'canvas';
      base.canvas = {
        ...ad,
        tasks: (s.tasks?.items ?? []).map((t, i) => line(lessonId, id, `task-${i + 1}`, s.tasks.speaker, vocalize(t))),
        success: ok,
      };
      delete base.canvas.kind;
    }

    if (st.panel) base.panel = st.panel;
    if (s.screenWarning && base.panel) base.panel.warning = s.screenWarning;

    if (st.template === 'reflection') {
      const r = st.reflection ?? {};
      base.reflection = {
        question: r.question ?? s.prompt ?? s.lines[0]?.text ?? null,
        ...(r.label ? { label: r.label } : {}),
        ...(r.hint ? { hint: r.hint } : {}),
      };
    }

    if (st.template === 'offscreen') {
      const voice = s.lines[0]?.text ?? '';
      const sentences = splitSentences(voice);
      // The first sentence is the call to action in the bubble; the rest are the numbered steps.
      base.offscreen = {
        // 3.2, 3.3 and 3.4 have no title in the scripts; the board's title is used (approved by the founder, 4 Dec 2026).
        title: s.prompt ?? st.offscreenTitle ?? null,
        steps: [...(sentences.length > 1 ? sentences.slice(1) : sentences), ...(s.screenStep ? [vocalize(s.screenStep)] : [])],
        parentNote: s.parentNote ?? null,
      };
      // The board may split the same words into other steps (3.3: one sentence drawn as 3 steps).
      // Its split is used only when every word of every step is in the script's line.
      const drawn = base.board.flatMap(boardSteps);
      const said = [voice, s.screenStep ?? ''].join(' ');
      const has = (t) => {
        const w = (x) => stripTashkeel(x).replace(/[أإآ]/g, 'ا').replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter(Boolean);
        const L = new Set(w(said));
        return w(t).every((x) => L.has(x) || L.has('و' + x));
      };
      if (drawn.length && drawn.length !== base.offscreen.steps.length) {
        if (drawn.every(has)) base.offscreen.steps = drawn.map((t) => vocalize(t));
        else console.log("NOTE " + `${lessonId} ${id}: board steps (${drawn.length}) differ from the script (${base.offscreen.steps.length}); script kept`);
      }
      if (!s.prompt && !st.offscreenTitle) todos.push(`${lessonId} ${id}: off-screen activity has no title`);
      if (!s.parentNote) todos.push(`${lessonId} ${id}: off-screen activity has no parent note`);
    }

    if (st.template === 'closing') base.closing = { summary: st.summary ?? null };
    if (st.template === 'unit-closing')
      base.unitClosing = {
        summary: st.summary ?? null,
        // Board L24-10: tall badge card on the left (x 40–470) and the child's card on the door.
        layout: st.unitLayout ?? 'wide',
        ...(st.doorCard ? { doorCard: st.doorCard } : {}),
      };
    // Several characters in the column for one line (board L24-10: Adam and Salma celebrate together).
    if (st.columnCast)
      base.columnCast = Object.fromEntries(Object.entries(st.columnCast).map(([line, figs]) => [line, figs.map(figure)]));
    if (st.template === 'question' && s.kind !== 'quiz') todos.push(`${lessonId} ${id}: template question but kind ${s.kind}`);

    return base;
  });

  // The card on the door shows the card's printed line (from the card activity of the same lesson).
  const cardLine = slides.find((s) => s.canvas?.task === 'card')?.canvas.cardText;
  for (const s of slides) if (s.unitClosing?.doorCard && cardLine) s.unitClosing.doorCard.text = cardLine;
  const offscreenSlide = slides.find((s) => s.offscreen);
  const lesson = {
    id: lessonId,
    version: LESSON_VERSION,
    level: 1,
    unit,
    number,
    // The boards' title wins where it differs from the scripts (reported to the founder, 5 Dec 2026).
    title: staging.title ?? script.title,
    goal: script.goal,
    slides,
    offScreen: offscreenSlide
      ? { slide: offscreenSlide.id, title: offscreenSlide.offscreen.title, parentNote: offscreenSlide.offscreen.parentNote }
      : null,
  };
  if (!lesson.offScreen) todos.push(`${lessonId}: no off-screen activity slide`);

  const outFile = path.join(OUT, `U${unit}`, `${number}.json`);
  const json = JSON.stringify(lesson, null, 2) + '\n';
  if (check) {
    const current = fs.existsSync(outFile) ? fs.readFileSync(outFile, 'utf8') : '';
    if (current !== json) {
      console.error(`${path.relative(root, outFile)} is out of date: run npm run import-lessons`);
      process.exitCode = 1;
    }
  } else {
    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, json);
  }
  written.push(path.relative(root, outFile));
}

// Every key in a text-keyed staging table must match a text (a typo or a script change fails here).
const unused = [];
for (const file of stagingFiles) {
  const staging = JSON.parse(fs.readFileSync(path.join(STAGING, file), 'utf8'));
  for (const st of staging.slides) {
    for (const table of ['cardImages', 'optionGrids']) {
      for (const k of Object.keys(st[table] ?? {})) {
        if (!usedKeys.get(`${staging.lesson}|${st.board}|${table}`)?.has(k)) unused.push(`${staging.lesson} ${st.board} ${table}: «${k}» matches no text`);
      }
    }
  }
}
if (unused.length) {
  console.error(`Unused staging keys (${unused.length}):\n- ${unused.join('\n- ')}`);
  process.exitCode = 1;
}

console.log(`${check ? 'Checked' : 'Wrote'} ${written.length} lessons.`);
if (todos.length) console.log(`TODO(content) — ${todos.length}:\n- ${todos.join('\n- ')}`);
