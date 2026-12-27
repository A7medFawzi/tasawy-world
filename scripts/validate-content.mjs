#!/usr/bin/env node
// Content validation (CLAUDE.md §7). Run in CI: `npm run validate-content`.
// Step 1 covers levels and units. Lesson checks (schema, audio, alt text per slide) arrive in step 2.
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const errors = [];
const fail = (file, msg) => errors.push(`${path.relative(root, file)}: ${msg}`);

const readJson = (file) => {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (e) {
    fail(file, `invalid JSON (${e.message})`);
    return null;
  }
};
const listJson = (dir) =>
  fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.json')).map((f) => path.join(dir, f)) : [];

const STAGE = { w: 1280, h: 720 };
const ARABIC = /[؀-ۿ]/;
const RETIRED = /روبي/;

function checkImage(file, where, img) {
  if (!img || typeof img.src !== 'string') return fail(file, `${where}: missing image src`);
  if (!img.src.startsWith('/')) fail(file, `${where}: image src must be a local path (${img.src})`);
  else if (!fs.existsSync(path.join(root, 'public', img.src))) fail(file, `${where}: image not found: ${img.src}`);
  if (typeof img.alt !== 'string' || !ARABIC.test(img.alt)) fail(file, `${where}: image needs Arabic alt text`);
}
function checkPoint(file, where, p) {
  if (!Number.isFinite(p.x) || !Number.isFinite(p.y) || p.x < 0 || p.y < 0 || p.x > STAGE.w || p.y > STAGE.h)
    fail(file, `${where}: position (${p.x}, ${p.y}) is outside the ${STAGE.w}×${STAGE.h} stage`);
}
function checkText(file, where, text) {
  if (typeof text !== 'string' || !text.trim()) return fail(file, `${where}: missing text`);
  if (RETIRED.test(text)) fail(file, `${where}: uses a retired name («روبي»)`);
  if (text.includes("‖")) fail(file, `${where}: «‖» (bubble split) must be removed by the importer`);
}

// Units
const units = new Map();
const lessonIds = new Set();
for (const file of listJson(path.join(root, 'content/units'))) {
  const u = readJson(file);
  if (!u) continue;
  if (path.basename(file, '.json') !== u.id) fail(file, `file name must match id "${u.id}"`);
  if (units.has(u.id)) fail(file, `duplicate unit id ${u.id}`);
  units.set(u.id, u);
  for (const key of ['title', 'place', 'sign']) checkText(file, key, u[key]);
  checkText(file, 'badge.name', u.badge?.name);
  checkImage(file, 'badge.image', u.badge?.image);
  if (!Array.isArray(u.lessons) || u.lessons.length === 0) fail(file, 'unit has no lessons');
  for (const l of u.lessons ?? []) {
    if (!/^L\d+-U\d+-\d+\.\d+$/.test(l.id)) fail(file, `lesson id "${l.id}" does not match L<n>-U<n>-<u>.<l>`);
    if (!l.id.startsWith(`${u.id}-`)) fail(file, `lesson ${l.id} is not in unit ${u.id}`);
    if (!l.id.endsWith(`-${l.number}`)) fail(file, `lesson ${l.id} has number ${l.number}`);
    if (lessonIds.has(l.id)) fail(file, `duplicate lesson id ${l.id}`);
    lessonIds.add(l.id);
    checkText(file, `lesson ${l.id} title`, l.title);
  }
}

// Levels
for (const file of listJson(path.join(root, 'content/levels'))) {
  const lv = readJson(file);
  if (!lv) continue;
  if (path.basename(file, '.json') !== lv.id) fail(file, `file name must match id "${lv.id}"`);
  checkText(file, 'title', lv.title);
  const levelLessons = [];
  for (const id of lv.units ?? []) {
    const u = units.get(id);
    if (!u) fail(file, `unit ${id} has no file in content/units`);
    else {
      if (u.level !== lv.level) fail(file, `unit ${id} belongs to level ${u.level}`);
      levelLessons.push(...u.lessons.map((l) => l.id));
    }
  }
  const map = lv.map;
  if (!map) {
    fail(file, 'missing map');
    continue;
  }
  checkImage(file, 'map.background', map.background);
  checkImage(file, 'map.guide.image', map.guide?.image);
  checkText(file, 'map.guide.bubbleStart', map.guide?.bubbleStart);
  checkText(file, 'map.guide.bubbleContinue', map.guide?.bubbleContinue);
  for (const kind of ['signs', 'badges']) {
    const seen = new Set();
    for (const item of map[kind] ?? []) {
      checkPoint(file, `map.${kind} ${item.unit}`, item);
      if (!lv.units.includes(item.unit)) fail(file, `map.${kind}: ${item.unit} is not a unit of this level`);
      if (seen.has(item.unit)) fail(file, `map.${kind}: duplicate ${item.unit}`);
      seen.add(item.unit);
    }
    for (const id of lv.units) if (!seen.has(id)) fail(file, `map.${kind}: no entry for ${id}`);
  }
  const stationIds = (map.stations ?? []).map((s) => s.lesson);
  for (const s of map.stations ?? []) {
    checkPoint(file, `map.stations ${s.lesson}`, s);
    if (s.guide !== undefined) {
      const { side, below, ...rest } = s.guide;
      if (side !== undefined && side !== 'left' && side !== 'right') fail(file, `map.stations ${s.lesson}: guide.side must be "left" or "right"`);
      if (below !== undefined && typeof below !== 'boolean') fail(file, `map.stations ${s.lesson}: guide.below must be true or false`);
      if (Object.keys(rest).length) fail(file, `map.stations ${s.lesson}: unknown guide keys ${Object.keys(rest).join(', ')}`);
    }
  }
  if (JSON.stringify(stationIds) !== JSON.stringify(levelLessons))
    fail(file, 'map.stations must list every lesson of the level exactly once, in unit order');
}

// Lessons (CLAUDE.md §7): ids, speakers, audio names, alt text, quiz feedback, activities.
const SPEAKERS = new Set(['sawi', 'salma', 'adam', 'noor', 'narrator', 'keeper', 'salma-adam', 'adam-salma']);
const TEMPLATES = new Set(['scene', 'explain', 'question', 'activity', 'reflection', 'offscreen', 'celebrate', 'closing', 'unit-closing', 'level-closing']);
const charMap = readJson(path.join(root, 'content/characters/map.json'))?.assets ?? {};
const lessonsDir = path.join(root, 'content/lessons');
let lessonCount = 0;
let missingArt = new Set();
const lessonFiles = fs.existsSync(lessonsDir)
  ? fs.readdirSync(lessonsDir, { recursive: true }).filter((f) => String(f).endsWith('.json')).map((f) => path.join(lessonsDir, String(f)))
  : [];
for (const file of lessonFiles) {
  const l = readJson(file);
  if (!l) continue;
  lessonCount++;
  if (!lessonIds.has(l.id)) fail(file, `lesson ${l.id} is not listed in content/units`);
  if (!Number.isInteger(l.version) || l.version < 1) fail(file, 'version must be a positive integer');
  checkText(file, 'title', l.title);
  if (!l.offScreen) fail(file, 'every lesson ends with an off-screen activity (CLAUDE.md §3 rule 12)');
  const slideIds = new Set();
  const audio = new Set();
  const checkLine = (where, line) => {
    if (!line) return;
    if (!SPEAKERS.has(line.speaker)) fail(file, `${where}: unknown speaker ${line.speaker}`);
    checkText(file, where, line.text);
    if (!Array.isArray(line.sentences) || !line.sentences.length) fail(file, `${where}: no sentences`);
    if (!/^L\d+-U\d+-\d+\.\d+-s\d+-[\w-]+-[a-z-]+\.mp3$/.test(line.audio ?? '')) fail(file, `${where}: bad audio name ${line.audio}`);
    if (audio.has(line.audio)) fail(file, `${where}: duplicate audio name ${line.audio}`);
    audio.add(line.audio);
  };
  for (const s of l.slides ?? []) {
    const at = `${l.id} ${s.id}`;
    if (!s.id || slideIds.has(s.id)) fail(file, `${at}: missing or duplicate slide id`);
    slideIds.add(s.id);
    if (!TEMPLATES.has(s.template)) fail(file, `${at}: unknown template ${s.template}`);
    if (!fs.existsSync(path.join(root, 'public', s.background?.src ?? ''))) fail(file, `${at}: background not found ${s.background?.src}`);
    for (const c of [
      ...(s.cast ?? []),
      ...(s.column ? [s.column] : []),
      ...Object.values(s.moods ?? {}).flatMap((m) => Object.values(m)),
    ]) {
      for (const k of ['height', 'aspect']) if (!Number.isFinite(c[k]) || c[k] <= 0) fail(file, `${at}: character ${c.asset} has no valid ${k}`);
      if (!charMap[c.asset]) fail(file, `${at}: character ${c.asset} is not in content/characters/map.json`);
      else if (charMap[c.asset].missing) missingArt.add(c.asset);
      if (!ARABIC.test(c.alt ?? '')) fail(file, `${at}: character ${c.asset} needs Arabic alt text`);
    }
    s.lines?.forEach((line, i) => checkLine(`${at} line ${i + 1}`, line));
    if (s.quiz) {
      if (!s.quiz.options?.length) fail(file, `${at}: quiz without options`);
      if (!s.quiz.explore) {
        if (s.quiz.options.filter((o) => o.correct).length !== 1) fail(file, `${at}: a quiz needs exactly one correct option`);
        for (const o of s.quiz.options) {
          if (!o.feedback) fail(file, `${at}: option «${o.text}» has no feedback (CLAUDE.md §7)`);
          checkLine(`${at} option ${o.id}`, o.feedback);
        }
      } else checkLine(`${at} ack`, s.quiz.ack);
    }
    if (s.sort) {
      const buckets = new Set(s.sort.buckets.map((b) => b.id));
      for (const c of s.sort.cards) if (!buckets.has(c.bucket)) fail(file, `${at}: card «${c.text}» has no bucket`);
      checkLine(`${at} success`, s.sort.success);
      checkLine(`${at} retry`, s.sort.retry);
    }
    if (s.sort) {
      // A sort whose cards have pictures needs a picture on every card (founder feedback, 4 Dec 2026).
      const withImage = s.sort.cards.filter((c) => c.image);
      if (withImage.length && withImage.length < s.sort.cards.length)
        for (const c of s.sort.cards.filter((c) => !c.image)) fail(file, `${at}: card «${c.text}» has no picture while the other cards do`);
      for (const c of withImage) if (!fs.existsSync(path.join(root, 'public/art/props', `${c.image}.webp`))) fail(file, `${at}: card picture not found ${c.image}`);
    }
    for (const h of s.sort?.hints?.lines ?? []) checkLine(`${at} hint`, h);
    for (const h of s.bits?.hints?.lines ?? []) if (h) checkLine(`${at} hint`, h);
    checkLine(`${at} answer`, s.panel?.answer);
    if (s.builder) {
      if (!s.builder.rows?.length || s.builder.rows.some((r) => !r.items?.length)) fail(file, `${at}: builder needs rows of cards`);
      checkLine(`${at} success`, s.builder.success);
    }
    if (s.order && (s.order.steps?.length ?? 0) < 2) fail(file, `${at}: order needs at least two steps`);
    if (s.bits?.solution && s.bits.solution.flat().length !== s.bits.size ** 2) fail(file, `${at}: bits solution size`);
    if (s.bits?.solution && s.bits.attemptCells && s.bits.solution.flat().filter(Boolean).length !== s.bits.attemptCells)
      fail(file, `${at}: the solution has ${s.bits.solution.flat().filter(Boolean).length} lit cells but the scripts say an attempt is ${s.bits.attemptCells}`);
    for (const it of [...(s.panel?.items ?? []), ...(s.panel?.groups ?? [])]) {
      if (it.image && !it.image.includes(':') && it.image !== 'pixels' && it.image !== 'sheet' && !fs.existsSync(path.join(root, 'public/art/props', `${it.image}.webp`)))
        fail(file, `${at}: panel image not found ${it.image}`);
    }
    for (const step of s.panel?.steps ?? []) {
      if (!ARABIC.test(step.alt ?? '')) fail(file, `${at}: picture ${step.image ?? 'lens'} needs Arabic alt text`);
      if (step.image && !fs.existsSync(path.join(root, 'public/art/props', `${step.image}.webp`))) fail(file, `${at}: panel image not found ${step.image}`);
    }
  }
}

// Text-keyed staging tables: every key must match a text of its slide (compared without tashkeel).
const bare = (t) => String(t).replace(/[\u064B-\u0652]/g, '');
const stagingDir = path.join(root, 'content/staging');
for (const file of listJson(stagingDir)) {
  const st = readJson(file);
  if (!st) continue;
  const lessonFile = lessonFiles.find((f) => readJson(f)?.id === st.lesson);
  const lesson = lessonFile ? readJson(lessonFile) : null;
  if (!lesson) {
    fail(file, `staging for ${st.lesson} has no lesson file`);
    continue;
  }
  for (const ss of st.slides) {
    const slide = lesson.slides.find((x) => x.number === ss.n);
    const texts = {
      cardImages: (slide?.sort?.cards ?? []).map((c) => c.text),
      optionGrids: (slide?.quiz?.options ?? []).map((o) => o.text),
    };
    for (const [table, list] of Object.entries(texts)) {
      for (const k of Object.keys(ss[table] ?? {})) {
        if (!list.some((t) => bare(t) === bare(k))) fail(file, `${ss.board} ${table}: key «${k}» matches no text on the slide`);
      }
    }
  }
}

if (errors.length) {
  console.error(`Content validation failed (${errors.length}):\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log(`Content OK: ${units.size} units, ${lessonIds.size} lessons on the map, ${lessonCount} lesson files.`);
if (missingArt.size) console.log(`Art still missing (stand-ins shown; on the art request list): ${[...missingArt].join(', ')}`);
