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
  checkText(file, 'map.guide.bubble', map.guide?.bubble);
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

if (errors.length) {
  console.error(`Content validation failed (${errors.length}):\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log(`Content OK: ${units.size} units, ${lessonIds.size} lessons.`);
