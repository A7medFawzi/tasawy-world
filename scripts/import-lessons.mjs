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
  const byText = Object.entries(fb.byText).find(([k]) => option.text.includes(k) || k.includes(option.text));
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

  const slides = script.slides.map((s) => {
    const st = staging.slides.find((x) => x.n === s.number);
    if (!st) throw new Error(`${lessonId}: no staging for slide ${s.number}`);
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
    if (st.cast) base.cast = st.cast;
    if (st.column) base.column = st.column;
    if (st.castFromLine) base.castFromLine = st.castFromLine;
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
            ...(st.optionGrids?.[o.text] ? { grid: st.optionGrids[o.text] === 'code' ? s.grid : st.optionGrids[o.text] } : {}),
          };
        }),
        ...(s.grid ? { grid: s.grid } : {}),
        ...(s.ack ? { ack: line(lessonId, id, 'ack', s.ack.speaker, s.ack.text) } : {}),
      };
      if (!s.prompt) todos.push(`${lessonId} ${id}: quiz has no prompt`);
      if (!s.explore && !s.options.some((o) => o.correct)) todos.push(`${lessonId} ${id}: quiz has no correct option`);
    }

    if (s.kind === 'sort') {
      const bucketTitles = s.buckets ?? s.cards.map((c) => c.bucket);
      base.activity = 'sort';
      base.sort = {
        prompt: s.prompt ?? null,
        buckets: bucketTitles.map((title, i) => ({ id: bucketId(i), title })),
        cards: s.cards.flatMap((group) => {
          const b = bucketTitles.indexOf(group.bucket);
          if (b === -1) todos.push(`${lessonId} ${id}: card group «${group.bucket}» matches no bucket`);
          return group.items.map((text) => ({ text, bucket: bucketId(b) }));
        }).map((c, i) => ({ id: `c${i + 1}`, ...c, ...(st.cardImages?.[c.text] ? { image: st.cardImages[c.text] } : {}) })),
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
        hintAfterAttempts: 2,
        success: s.success ? line(lessonId, id, 'ok', s.success.speaker, s.success.text) : null,
        retry: s.retry ? line(lessonId, id, 'retry', s.retry.speaker, s.retry.text) : null,
      };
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
        // TODO(content): 3.2, 3.3 and 3.4 have no title in the scripts; the approved board's title is used.
        title: s.prompt ?? st.offscreenTitle ?? null,
        steps: sentences.length > 1 ? sentences.slice(1) : sentences,
        parentNote: s.parentNote ?? null,
      };
      if (!s.prompt) todos.push(`${lessonId} ${id}: off-screen title not in the scripts (using the board's «${st.offscreenTitle}»)`);
      if (!s.parentNote) todos.push(`${lessonId} ${id}: off-screen activity has no parent note`);
    }

    if (st.template === 'closing') base.closing = { summary: st.summary ?? null };
    if (st.template === 'unit-closing') base.unitClosing = { summary: st.summary ?? null };
    if (st.template === 'question' && s.kind !== 'quiz') todos.push(`${lessonId} ${id}: template question but kind ${s.kind}`);

    return base;
  });

  const offscreenSlide = slides.find((s) => s.offscreen);
  const lesson = {
    id: lessonId,
    version: LESSON_VERSION,
    level: 1,
    unit,
    number,
    title: script.title,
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

console.log(`${check ? 'Checked' : 'Wrote'} ${written.length} lessons.`);
if (todos.length) console.log(`TODO(content) — ${todos.length}:\n- ${todos.join('\n- ')}`);
