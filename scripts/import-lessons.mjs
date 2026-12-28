#!/usr/bin/env node
// Imports Level 1 lessons from the lesson scripts into lesson JSON (CLAUDE.md §7, build plan step 2).
//
//   docs/handoff/lesson-scripts-L1.md   → all kid-facing voiced text, questions, options, feedback
//   content/staging/<lesson id>.json     → layout per slide from the design boards: template,
//                                          background, characters and poses, panel layout
//   design/source/<board>.dc.html        → geometry only (bubble boxes, panel heights, picture sizes)
// Text never comes from the boards (decisions log, 5 Dec 2026).
//   content/lessons/L1/U<n>/<n.m>.json   ← output (do not edit by hand; re-run this script)
//
// Usage: node scripts/import-lessons.mjs [--check]   (--check fails if the output is out of date)
import fs from 'node:fs';
import path from 'node:path';
import { parseLessonScripts, splitSentences } from './lib/parse-scripts.mjs';
import { boardBubble, boardBuckets, boardReflection, boardCast, boardPanel, boardPanelTitleSize, boardProps } from './lib/boards.mjs';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SCRIPTS = path.join(root, 'docs/handoff/lesson-scripts-L1.md');
const STAGING = path.join(root, 'content/staging');
const OUT = path.join(root, 'content/lessons/L1');
const check = process.argv.includes('--check');

// Lessons already rebuilt from the seven-station scripts (founder, 26 Dec 2026: one at a time, each checked
// on the preview). The others keep their JSON as it is: their scripts are not on boards or staging yet, so
// they are neither rewritten nor checked.
const REBUILT = new Set(['1.1', '1.2', '1.3', '1.4']);
const LESSON_VERSION = 2;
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

/** A card drawn inside a question panel; every text in it must be part of the doc's prompt. */
function promptCard(card, prompt, where, message = null) {
  const plainPrompt = stripTashkeel(prompt ?? '');
  for (const t of [card.from, card.text, card.button].filter(Boolean)) {
    if (!plainPrompt.includes(stripTashkeel(t))) throw new Error(`${where}: card text «${t}» is not in the scripts' prompt`);
  }
  // The message itself is an on-screen text from «نصوص الشاشة» (L34-04).
  // L33-08: the doc's prompt holds where it was written, the message and the question.
  if (card.kind === 'message' && card.intro) {
    for (const t of [card.intro, card.message, card.question]) {
      if (!plainPrompt.includes(stripTashkeel(t))) throw new Error(`${where}: card text «${t}» is not in the scripts' prompt`);
    }
    return { kind: 'message', intro: vocalize(card.intro), message: vocalize(card.message), question: vocalize(card.question) };
  }
  return card.kind === 'message' && message ? { ...card, message } : card;
}
/** Share of the board text's words found in a line (tashkeel and punctuation ignored). */
function contains(line, boardText) {
  const w = (t) => stripTashkeel(t).replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter(Boolean);
  const B = w(boardText);
  const L = new Set(w(line));
  return B.length ? B.filter((x) => L.has(x)).length / B.length : 0;
}
/* ---------- on-screen texts (scripts doc «نصوص الشاشة») ---------- */
// Texts shown on screen but not voiced (panel titles, card labels, hints, buttons) come from the doc's
// «نصوص الشاشة» table, by board. A board text that is neither in the table nor in the voiced script is
// dropped and reported as TODO(content); a near copy of a table row is replaced by the table's wording.
const SCRIPTS_MD = fs.readFileSync(SCRIPTS, 'utf8');
const SCREEN_AT = SCRIPTS_MD.indexOf('## نصوص الشاشة');
const plain = (t) => stripTashkeel(t).replace(/\u0640/g, '').replace(/[«»"]/g, '').replace(/\s+/g, ' ').trim();
// «‖» (bubble split) is not part of the words.
const DOC_BODY = plain((SCREEN_AT >= 0 ? SCRIPTS_MD.slice(0, SCREEN_AT) : SCRIPTS_MD).replace(/\s*‖\s*/g, " "));
const SCREEN_TEXTS = SCREEN_AT < 0 ? [] : [...SCRIPTS_MD.slice(SCREEN_AT).matchAll(/^\| ([\d.]+|الكل) \| (L\d\d-s?\d\d[a-d]?|Print-Card) \| ([^|]+) \| (.+?) \|$/gm)]
  .map((m) => ({ lesson: m[1], board: m[2], where: m[3].trim(), text: m[4].trim(), used: false }));
if (!SCREEN_TEXTS.length) throw new Error('scripts doc: no «نصوص الشاشة» table');
const screenFixes = [];
const dice = (a, b) => {
  const x = plain(a).split(' ');
  const y = new Set(plain(b).split(' '));
  return (2 * x.filter((w) => y.has(w)).length) / (x.length + y.size);
};
// Board texts the founder approved although the scripts doc words them differently
// (Unit 1 review, 5 Dec 2026). Keep this list short; everything else comes from the doc.
const FOUNDER_TEXTS = new Set([
  // docs/handoff/activities.md, routine: the condition chip «يسأل: هل…؟» (boards L45-02, L45-04)
  'يسأل: هل…؟',
  'اضغط المربع ليتحوّل من 0 إلى 1.',
]);
/** The on-screen text to show for a board text, or null (TODO) if the doc does not have it. */
function screenText(boards, text, where) {
  if (FOUNDER_TEXTS.has(text)) return text;
  const rows = SCREEN_TEXTS.filter((r) => boards.includes(r.board));
  const exact = rows.find((r) => plain(r.text) === plain(text));
  if (exact) return ((exact.used = true), exact.text);
  if (DOC_BODY.includes(plain(text))) return text;
  const near = rows.map((r) => [r, dice(text, r.text)]).sort((a, b) => b[1] - a[1])[0];
  if (near && near[1] >= 0.6) {
    near[0].used = true;
    screenFixes.push(`${where}: «${text}» → «${near[0].text}»`);
    return near[0].text;
  }
  todos.push(`${where}: board text «${text}» is not in the scripts doc`);
  return null;
}
const SCREEN_SKIP = /^(board|boards|background|asset|template|alt|kind|shape|layout|src|image|prop|n|blur|cardImages)$/;
/** Every Arabic string in a staging slide, checked against the doc (keys of lookup tables are not shown). */
function checkScreenTexts(v, boards, where, key = '') {
  if (Array.isArray(v)) return v.map((x) => checkScreenTexts(x, boards, where));
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, SCREEN_SKIP.test(k) ? x : checkScreenTexts(x, boards, where, k)]));
  if (typeof v === 'string' && /[\u0600-\u06FF]/.test(v)) return screenText(boards, v, `${where}${key ? ` ${key}` : ''}`);
  return v;
}
/** A table row of a given kind for a board («عنوان نشاط البيت», «نص الرسالة في البطاقة»). */
function screenRow(boards, where) {
  const r = SCREEN_TEXTS.find((x) => boards.includes(x.board) && x.where === where);
  if (r) r.used = true;
  return r?.text ?? null;
}

const splitNotes = []; // board splits not yet in the doc (staging `breaks`)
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
const STANDING_HEIGHT = { sawi: 320, salma: 350, adam: 350, noor: 380, keeper: 380 };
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
  if (c.writing) {
    // the written word must be the scripts' word (1.3 s1: «قطة»), with light tashkeel
    if (!DOC_BODY.includes(plain(c.writing.text))) throw new Error(`character ${c.asset}: written word «${c.writing.text}» is not in the scripts doc`);
    out.writing = { text: vocalize(c.writing.text), box: c.writing.box };
  }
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
  if (fb.byDesc) fb.byDesc = fb.byDesc.map((d) => ({ ...d, text: vocalize(d.text) }));
  fb.correct = vocalize(fb.correct);
  fb.wrong = vocalize(fb.wrong);
  for (const x of [c.ack, c.success, c.retry, c.answer, c.after, ...(c.hints ?? [])]) if (x?.text) x.text = vocalize(x.text);
  if (c.buckets) c.buckets = c.buckets.map(vocalize);
  if (c.cards) for (const g of c.cards) { g.bucket = vocalize(g.bucket); g.items = g.items.map(vocalize); }
  if (c.order) c.order = c.order.map(vocalize);
  return c;
}

function line(lessonId, slideId, key, speaker, text, extra = {}) {
  // «‖» in a result line (success, retry, feedback): one audio file, but each part is its own bubble
  // page; `pages` holds the word index each later page starts at.
  const parts = text.split('‖').map((t) => t.trim());
  if (parts.length > 1) {
    if (parts.some((t) => !t)) throw new Error(`${lessonId} ${slideId} ${key}: empty part around «‖»`);
    const words = (t) => t.split(/\s+/).filter(Boolean).length;
    const pages = parts.slice(0, -1).reduce((acc, t) => [...acc, (acc.at(-1) ?? 0) + words(t)], []);
    const joined = parts.join(' ');
    return { speaker, text: joined, sentences: parts.flatMap(splitSentences), pages, audio: `${lessonId}-${slideId}-${key}-${speaker}.mp3`, ...extra };
  }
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
  // One option named by a description («الكتابة الطويلة»): it is the one wrong option left over.
  if (!option.correct && fb.byDesc?.length === 1) {
    const left = s.options.filter((o, i) => !o.correct && !fb.byIndex[i + 1] && !Object.keys(fb.byText).some((k) => bare(o.text).includes(bare(k)) || bare(k).includes(bare(o.text))));
    if (left.length === 1 && left[0] === option) {
      descNotes.push(`${s.number}: «${fb.byDesc[0].desc}» → «${option.text}»`);
      return fb.byDesc[0].text;
    }
  }
  return option.correct ? fb.correct : fb.wrong;
}
const descNotes = [];

/** Icons for icon-only options (2.1 s7 keys, 2.4 s7 drawing tools), by the option's name. */
const OPTION_ICONS = [
  [/المسح/, 'key-backspace'],
  [/الإدخال/, 'key-enter'],
  [/المسافة/, 'key-space'],
  [/التراجع/, 'tool-undo'],
  [/الممحاة/, 'tool-eraser'],
  [/دلو/, 'tool-bucket'],
];
function optionIcon(text, where) {
  const hit = OPTION_ICONS.find(([re]) => re.test(stripTashkeel(text)));
  if (!hit) throw new Error(`${where}: no icon for option «${text}»`);
  return hit[1];
}

/** When a mid-activity line is said, from the scripts' wording. */
const PROGRESS_WHEN = {
  'عند بقاء مفتاحين، ومنهما الإدخال': { remaining: 2, pending: 'الإدخال' },
  'بعد إتمام مهمتين': { done: 2 },
  'بعد ترتيب أول بطاقتين': { done: 2 },
  'بعد وضع ثلاث بطاقات': { done: 3 },
};

/**
 * Staging panels time their parts (`at`) in the old bubble units: one per sentence when a slide had a
 * single line (or a line over 18 words), else one per line. Bubbles are now whole lines and parts follow
 * the sentence being read, so `at` becomes the slide-wide index of that unit's first sentence.
 */
function retime(panel, lines, toSplit = (g) => g) {
  const first = [];
  let sentence = 0;
  for (const l of lines) {
    const bySentence = lines.length === 1 || l.text.split(/\s+/).filter(Boolean).length > 18;
    if (bySentence) l.sentences.forEach((_, k) => first.push(sentence + k));
    else first.push(sentence);
    sentence += l.sentences.length;
  }
  const fix = (o) => {
    if (Array.isArray(o)) o.forEach(fix);
    else if (o && typeof o === 'object') {
      if (typeof o.at === 'number') o.at = toSplit(first[o.at] ?? sentence);
      Object.values(o).forEach(fix);
    }
  };
  fix(panel);
  return panel;
}

function bucketId(i) {
  return `b${i + 1}`;
}

/**
 * A parent note's text, split for display when it lists devices («على أجهزتكم: ويندوز … ماك … الهاتف
 * والتابلت: …»): the intro, one row per device and the closing sentence. The words are the doc's, unchanged.
 */
function noteParts(text) {
  const lead = 'على أجهزتكم:';
  const at = text.indexOf(lead);
  if (at < 0) return null;
  const intro = text.slice(0, at).trim();
  const rest = text.slice(at + lead.length).trim();
  const sentences = rest.split(/(?<=\.)\s+/);
  const rows = [];
  const outro = [];
  for (const sentence of sentences) {
    // a device row starts with its name, then «:» or the RLM before a Latin shortcut
    const m = sentence.match(/^([^:\u200f]{2,20}?)(?::\s*|\s*\u200f)(.+)$/);
    if (m && !outro.length) rows.push({ device: m[1].trim(), text: m[2].trim() });
    else outro.push(sentence);
  }
  if (rows.length < 2) return null;
  return { intro, lead, rows, outro: outro.join(' ') || null };
}

/** Further parent notes of an off-screen slide, plus notes the staging borrows from another lesson. */
function moreNotesFor(s, staging) {
  const own = (s.parentNotes ?? []).slice(1);
  // e.g. 2.1 borrows 2.2's «لغة الكتابة» (founder, Dec 2026: show it in the lesson before too)
  const borrowed = (staging.borrowNotes ?? []).map(({ lesson, topic }) => {
    const from = lessons.find((l) => l.number === lesson);
    const note = from?.slides.flatMap((x) => x.parentNotes ?? []).find((n) => n.topic === topic);
    if (!note) throw new Error(`${staging.lesson}: no parent note «${topic}» in lesson ${lesson}`);
    return { ...note, from: lesson };
  });
  const all = [...own, ...borrowed].map((n) => {
    const parts = noteParts(n.text);
    return parts ? { ...n, parts } : n;
  });
  return all.length ? all : null;
}

/* ---------- closing slide of the lessons not rebuilt yet ---------- */

const MISSION_TITLE = 'مهمتك يا مستكشف';
// Built lesson → its lesson in the scripts (unit 3 grew there) and how its mission line starts.
const MISSIONS = {
  '1.4': ['1.4', 'حين ترسم'],
  '2.1': ['2.1', 'جرّب على جهاز'],
  '2.2': ['2.2', 'اكتب جملة قصيرة على جهاز'],
  '2.3': ['2.3', 'انظر إلى درج'],
  '2.4': ['2.4', 'فكّر في رسمة'],
  '3.1': ['3.1', 'اسأل أحد أهلك: كيف وصلتك'],
  '3.2': ['3.2', 'اكتب مع أسرتك قائمة'],
  '3.3': ['3.4', 'اصنع مع أحد أهلك'],
  '3.4': ['3.5', 'اتفق مع أسرتك على شخص'],
  '3.5': ['3.6', 'اتفق مع أسرتك على وقت'],
  '4.1': ['4.1', 'أخفِ لعبة'],
  '4.2': ['4.2', 'اكتب خطوات غسل'],
  '4.3': ['4.3', 'اكتب جملة قصيرة وفيها'],
  '4.4': ['4.4', 'اختر مهمة كبيرة'],
  '4.5': ['4.5', 'اكتب خطوات روتين'],
};

/**
 * Adds Sawi's mission line to the closing slide: after «مبروك…» where the slide gives a badge
 * or the certificate, else last (scripts doc). The label above the teaser is the doc's.
 */
function applyMissions() {
  const label = screenRow(['L11-s14', 'T4b-Next', 'T4b-Next-Mission'], 'فوق سؤال الدرس القادم');
  for (const [number, [docNumber, starts]] of Object.entries(MISSIONS)) {
    if (REBUILT.has(number) || BADGE_LESSONS[number]) continue;
    const found = lessons
      .find((l) => l.number === docNumber)
      .slides.flatMap((s) => s.lines)
      // the closing comes last: the same words may open an earlier activity
      .findLast((l) => stripTashkeel(l.text).startsWith(stripTashkeel(starts)));
    if (found?.speaker !== 'sawi') throw new Error(`${number}: no mission line starting «${starts}» in the scripts`);
    const unit = number.split('.')[0];
    const file = path.join(root, 'content', 'lessons', 'L1', `U${unit}`, `${number}.json`);
    const lesson = JSON.parse(fs.readFileSync(file, 'utf8'));
    const slide = lesson.slides.findLast((s) => s.closing || s.unitClosing || s.levelClosing);
    const added = line(lesson.id, slide.id, 'mission', found.speaker, vocalize(found.text));
    let at = slide.lines.findIndex((l) => l.audio === added.audio);
    if (at >= 0) slide.lines[at] = added;
    else at = slide.lines.push(added) - 1;
    slide.moods = { ...slide.moods, [at]: { column: figure({ asset: 'sawi_happy' }) } };
    // the teaser is what the slide said before the mission; a single line also carries the praise,
    // so the «أحسنت» card stays for it
    const from = at === 1 ? 0 : (slide.closing.next?.from ?? teaserStart(number, at));
    slide.closing.next = { title: MISSION_TITLE, why: added.text, label, teaser: slide.lines.slice(from, at).map((l) => l.text).join(' '), from: at === 1 ? 1 : from, missionLine: at };
    delete slide.closing.title;
    slide.panelHeight ??= 480;
    writeLesson(file, lesson);
  }
  for (const number of Object.keys(BADGE_LESSONS)) if (!REBUILT.has(number)) splitBadge(number);
}

// A unit's last lesson not rebuilt yet: the badge slide (board T4c-Badge), then the mission on its
// own slide (T4b-Next-Mission, no teaser). Where the built lesson's closing matches the scripts'
// badge lesson, the two slides take their lines from it; 1.4 and 3.5 stand in for 1.5 and 3.7
// until those are built, so their own lines are split the same way. 2.4 first shows the child's card
// on the library door (a scene with no panel).
const BADGE_LESSONS = { '1.4': {}, '2.4': { card: 14, badge: 15, mission: 16 }, '3.5': {}, '4.5': { badge: 13, mission: 15 } };

function splitBadge(number) {
  const unit = Number(number.split('.')[0]);
  const file = path.join(root, 'content', 'lessons', 'L1', `U${unit}`, `${number}.json`);
  const lesson = JSON.parse(fs.readFileSync(file, 'utf8'));
  const meta = JSON.parse(fs.readFileSync(path.join(root, `content/units/L1-U${unit}.json`), 'utf8'));
  const old = lesson.slides.find((s) => s.closing?.celebrate?.badge) ?? lesson.slides.find((s) => s.unitClosing || s.badgeCard);
  const oldMission = lesson.slides.find((s) => s.closing?.mission);
  const source = BADGE_LESSONS[number];
  const doc = lessons.find((l) => l.number === (MISSIONS[number]?.[0] ?? number));
  const missionStart = stripTashkeel(MISSIONS[number][1]);
  const remade = (slideId, list) =>
    list.map((l, k) =>
      line(lesson.id, slideId, stripTashkeel(l.text).startsWith(missionStart) ? 'mission' : pad(k + 1), l.speaker, l.text, l.parts ? { part: l.part, parts: l.parts } : {}),
    );
  const fromDoc = (n) =>
    doc.slides
      .find((s) => s.number === n)
      .lines.flatMap((l) => {
        const parts = l.text.split('‖').map((t) => t.trim());
        return parts.map((t, p) => ({ speaker: l.speaker, text: vocalize(t), ...(parts.length > 1 ? { part: p + 1, parts: parts.length } : {}) }));
      });

  let badgeLines;
  let missionLines;
  if (source.badge) {
    badgeLines = fromDoc(source.badge);
    missionLines = fromDoc(source.mission);
  } else {
    const kept = [...old.lines, ...(oldMission?.lines ?? [])].filter((l) => !stripTashkeel(l.text).startsWith(missionStart));
    const praise = kept.findIndex((l) => stripTashkeel(l.text).startsWith('مبروك')) + 1;
    if (!praise) throw new Error(`${number}: no «مبروك» line on the badge slide`);
    badgeLines = kept.slice(0, praise);
    const mission = doc.slides.flatMap((s) => s.lines).findLast((l) => stripTashkeel(l.text).startsWith(missionStart));
    missionLines = [...kept.slice(praise), { speaker: mission.speaker, text: vocalize(mission.text) }];
  }

  const inUnit = meta.lessons.findIndex((l) => l.number === number);
  const rows = (where) => SCREEN_TEXTS.filter((r) => r.board === 'L00-s01' && r.where === where).map((r) => ((r.used = true), r.text));
  const background = { ...old.background, blurPx: 7 };
  const common = { ...(old.station ? { station: old.station } : {}), background };
  // the card's scene takes the badge slide's place, and the badge moves one on
  const oldCard = lesson.slides.find((s) => s.doorCard);
  const place = source.card ? (oldCard ?? old) : old;
  const card = source.card && {
    id: place.id,
    number: place.number,
    name: 'بطاقة الطفل على باب المكتبة',
    board: ['L24-10'],
    template: 'scene',
    ...(old.station ? { station: old.station } : {}),
    background: { ...old.background, blurPx: 1 },
    lines: remade(place.id, fromDoc(source.card)),
    // the friends left of the door, the keeper who hung the card and Sawi right of it
    cast: [
      { asset: 'adam_celebrate', right: 912 },
      { asset: 'salma_celebrate', right: 748 },
      { asset: 'keeper_welcome', right: 285 },
      { asset: 'sawi_celebrate', right: 24 },
    ].map(({ right, ...c }) => ({ ...figure(c), right, bottom: 30 })),
    doorCard: (oldCard ?? old.unitClosing).doorCard,
  };
  const badgeNumber = place.number + (card ? 1 : 0);
  const badgeId = card ? `s${badgeNumber}` : old.id;
  const badge = {
    id: badgeId,
    number: badgeNumber,
    name: 'ختام الوحدة والشارة',
    board: ['T4c-Badge'],
    template: 'celebrate',
    ...common,
    lines: remade(badgeId, badgeLines),
    panelHeight: 480,
    column: figure({ asset: 'sawi_celebrate' }),
    closing: {
      summary: old.unitClosing?.summary ?? old.closing?.summary ?? null,
      celebrate: {
        title: rows('عنوان')[0],
        chip: rows('شريحة النجمة')[0].replace('{n}', rows('ترتيب الدرس')[inUnit]),
        badge: { name: meta.badge.name, image: meta.badge.image, stars: meta.lessons.length, line: rows('سطر الشارة') },
      },
    },
  };
  // 4.5: the certificate stands between the badge and the mission
  const before = lesson.slides.find((s) => s.levelClosing) ?? badge;
  const id = oldMission?.id ?? `s${before.number + 1}`;
  const lines = remade(id, missionLines);
  const at = lines.findIndex((l) => l.audio.includes('-mission-'));
  if (at !== lines.length - 1 || lines[at].speaker !== 'sawi') throw new Error(`${number}: the mission is not Sawi's last line`);
  const mission = {
    id,
    number: before.number + 1,
    name: MISSION_TITLE,
    board: ['T4b-Next-Mission'],
    template: 'unit-closing',
    ...common,
    lines,
    panelHeight: 480,
    column: figure({ asset: 'sawi_happy' }),
    closing: { summary: null, mission: { title: MISSION_TITLE, text: lines[at].text, line: at } },
  };
  lesson.slides = lesson.slides
    .filter((s) => s !== oldMission && !(oldCard && s === old))
    .flatMap((s) => (s === (oldCard ?? old) ? (card ? [card, badge] : [badge]) : [s]));
  lesson.slides.splice(lesson.slides.indexOf(before === old ? badge : before) + 1, 0, mission);
  writeLesson(file, lesson);
}

function writeLesson(file, lesson) {
  const json = `${JSON.stringify(lesson, null, 2)}\n`;
  if (!check) fs.writeFileSync(file, json);
  else if (fs.readFileSync(file, 'utf8') !== json) {
    console.error(`${path.relative(root, file)} is out of date: run npm run import-lessons`);
    process.exitCode = 1;
  }
}

/** The first teaser line of an old closing slide with more than one line before the mission. */
const teaserStart = (number, at) => ({ '3.1': at - 1, '3.2': 1, '3.3': 1 })[number] ?? at - 1;

const written = [];
const homework = [];
const replacedTitles = [];
for (const file of stagingFiles) {
  const staging = JSON.parse(fs.readFileSync(path.join(STAGING, file), 'utf8'));
  const lessonId = staging.lesson; // L1-U1-1.1
  const number = lessonId.split('-')[2];
  if (!REBUILT.has(number)) continue;
  const unit = Number(number.split('.')[0]);
  const script = lessons.find((l) => l.number === number);
  if (!script) throw new Error(`${file}: lesson ${number} is not in the scripts`);
  const unread = script.slides.flatMap((x) => (x.unread ?? []).map((name) => `s${x.number} «${name}»`));
  if (unread.length) throw new Error(`${lessonId}: voiced lines the importer does not read: ${unread.join(', ')}`);

  // Named lamp faces of this lesson (1.3 s4 «سعيد: 0 1 0 1 0 / …»), for panels and picture options.
  const faces = script.slides.flatMap((x) => x.faces ?? []);
  const faceGrid = (name) => {
    const f = faces.find((x) => plain(x.name) === plain(name));
    if (!f) throw new Error(`${lessonId}: no face «${name}» in the scripts`);
    return f.grid;
  };
  const slides = script.slides.flatMap((raw) => {
    let st = staging.slides.find((x) => x.n === raw.number);
    if (!st) throw new Error(`${lessonId}: no staging for slide ${raw.number}`);
    st = checkScreenTexts(st, [...(st.boards ?? [st.board]), 'L00-s01'], `${lessonId} s${raw.number}`);
    const s = vocalizeSlide(applyFounder(raw, st));
    const ad = st.activityData ? { ...st.activityData } : undefined;
    // An activity's panel title must be the scripts' words: kept only if every word is in this
    // slide's text in the scripts, else the first sentence of the slide's instruction line.
    if (ad?.prompt && !SCREEN_TEXTS.some((r) => (st.boards ?? [st.board]).includes(r.board) && plain(r.text) === plain(ad.prompt))) {
      const docText = [raw.screen ?? '', ...raw.lines.map((l) => l.text), ...(raw.tasks?.items ?? [])].join(' ');
      const w = (t) => stripTashkeel(t).replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter(Boolean);
      const have = new Set(w(docText));
      if (!w(ad.prompt).every((x) => have.has(x) || have.has('و' + x))) {
        const said = raw.lines.at(-1)?.text.replace(/\s*‖\s*/g, " ");
        const first = said ? splitSentences(said)[0] : null;
        replacedTitles.push(`${lessonId} s${raw.number}: «${ad.prompt}» → «${first ?? 'TODO(content)'}»`);
        ad.prompt = first ? vocalize(first) : null;
        if (!first) todos.push(`${lessonId} s${raw.number}: activity has no title in the scripts`);
      }
    }
    const id = `s${s.number}`;
    const base = {
      id,
      number: s.number,
      name: s.name,
      board: st.boards ?? [st.board],
      template: st.template,
      background: { src: `/art/backgrounds/${st.background}.webp`, blurPx: st.blur, ...(s.image ? { alt: s.image } : {}) },
      lines: [],
    };
    // «‖» inside a voiced line starts a new bubble for the same speaker (scripts doc): each part is
    // its own line with its own audio file (next line index). Staging keys (moods, columnCast) and
    // panel beats are authored against the whole scripts lines (`whole`); `partOf` maps them.
    // Staging `breaks` ({ line: [text a part ends with] }): the board splits a line the scripts doc
    // has not split yet (no «‖»). Same words; reported so the founder can add the «‖» to the doc.
    if (st.breaks) {
      s.lines = s.lines.map((l, i) => {
        let t = l.text;
        for (const after of st.breaks[i] ?? []) {
          // the line may carry light tashkeel already: match with or without it
          const esc = (c) => c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          const re = new RegExp([...stripTashkeel(after)].map((c) => `${esc(c)}[\u064B-\u0652]*`).join(''));
          const hit = t.match(re);
          if (!hit) throw new Error(`${lessonId} ${id}: break «${after}» is not in line ${i}: ${t}`);
          const end = hit.index + hit[0].length;
          t = `${t.slice(0, end)} ‖ ${t.slice(end).trim()}`;
          splitNotes.push(`${lessonId} ${id} (${st.board}): the board splits the line after «${after}»; add «‖» there in the doc`);
        }
        return { ...l, text: t };
      });
    }
    const whole = s.lines.map((l) => line(lessonId, id, '00', l.speaker, l.text.replace(/\s*‖\s*/g, ' ')));
    // Per scripts line: each sentence of the split parts with the word it starts at, so a sentence
    // of the whole line (staging keys, panel beats) maps to the part sentence holding its first word.
    const words = (t) => t.split(/\s+/).filter(Boolean).length;
    const partSentences = [];
    let globalSentence = 0;
    for (const l of s.lines) {
      const parts = l.text.split('‖').map((t) => t.trim());
      if (parts.some((t) => !t)) throw new Error(`${lessonId} ${id}: empty part around «‖»`);
      const list = [];
      let word = 0;
      for (const [p, t] of parts.entries()) {
        const extra = { ...(l.direction ? { direction: l.direction } : {}), ...(parts.length > 1 ? { part: p + 1, parts: parts.length } : {}) };
        const made = line(lessonId, id, pad(base.lines.length + 1), l.speaker, t, extra);
        made.sentences.forEach((x, k) => {
          list.push({ index: base.lines.length, sentence: k, word, global: globalSentence++ });
          word += words(x);
        });
        base.lines.push(made);
      }
      partSentences.push(list);
    }
    // Whole-line sentence k of scripts line l → { index: new line, sentence: inside that part, global }.
    const partOf = (l, k = 0) => {
      const list = partSentences[l];
      if (!list) return { index: base.lines.length + (l - partSentences.length), sentence: k, global: globalSentence + k };
      const start = whole[l].sentences.slice(0, k).reduce((n, x) => n + words(x), 0);
      const p = list.filter((x) => x.word <= start).at(-1) ?? list[0];
      return { index: p.index, sentence: p.sentence, global: p.global };
    };
    const remapKey = (k) => {
      const [l, sn] = k.split('.').map(Number);
      const p = partOf(l, sn || 0);
      return p.sentence ? `${p.index}.${p.sentence}` : String(p.index);
    };
    // Where each character stands comes from the board (its first board that draws that asset).
    const drawn = base.board.flatMap(boardCast);
    const placed = (c) => {
      const b = drawn.find((d) => d.asset === c.asset);
      return b ? { ...c, right: b.right, bottom: b.bottom, ...(CHARACTERS[c.asset]?.pose === 'sitting' ? { height: b.height } : {}) } : c;
    };
    if (st.cast) st = { ...st, cast: st.cast.map(placed) };
    if (st.cast) base.cast = st.cast.map(figure);
    // The bubble box each board draws (position, width, text size, tail), attached to the line it
    // belongs to. Only the geometry is used: the text is always the full line from the scripts.
    const bubbles = {};
    for (const b of base.board) {
      const bb = boardBubble(b);
      if (!bb) continue;
      // the board may print an earlier wording of a line the founder has since reworded in the doc:
      // in a scene, a line by the bubble's own speaker needs fewer shared words to keep its place
      const need = (l) => (base.template === 'scene' && l.speaker === bb.speaker ? 0.6 : 0.8);
      const scored = base.lines
        .map((l, i) => ({ i, v: contains(l.text, bb.text), need: need(l) }))
        .sort((x, y) => y.v - x.v);
      if (!scored.length || scored[0].v < scored[0].need) continue;
      const { text: _t, speaker: _s, ...box } = bb;
      bubbles[scored[0].i] = { board: b, ...box };
    }
    if (Object.keys(bubbles).length) base.boardBubbles = bubbles;
    // The panel's height as drawn on the board (top 110, x 40–876; never below y 590).
    const panelBox = base.board.map(boardPanel).filter(Boolean).at(-1);
    if (panelBox) base.panelHeight = panelBox.height;
    if (st.panelHeight) base.panelHeight = st.panelHeight; // templates T1..T5: 480, with no board per slide
    const titleSize = base.board.map(boardPanelTitleSize).filter(Boolean).at(-1);
    if (titleSize) base.panelTitleSize = titleSize;
    // Picture sizes as drawn on the board(s), by prop name.
    const props = Object.assign({}, ...base.board.map(boardProps));
    if (Object.keys(props).length) base.propSizes = props;
    if (st.column) base.column = figure(st.column);
    if (st.keepColumn) base.keepColumn = true;
    if (st.moods) {
      // Expression per moment: from line[.sentence] onwards, a character (or the column) changes pose.
      base.moods = Object.fromEntries(
        Object.entries(st.moods).map(([at, change]) => [
          remapKey(at),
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
    // Board L45-08: the unit badge card in the scene, before the level closing.
    if (st.badgeCard) base.badgeCard = st.badgeCard;
    if (st.sceneProps)
      base.sceneProps = st.sceneProps.map(({ prop, ...p }) => {
        if (!fs.existsSync(path.join(root, 'public/art/props', `${prop}.webp`))) throw new Error(`${lessonId} ${id}: prop ${prop} not found`);
        return { src: `/art/props/${prop}.webp`, ...p };
      });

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
          // Founder: a shorter board label for an option (L13-06 «سهم», like the other cards).
          // Feedback is still looked up by the doc's wording; pictures and grids by the shown label.
          const shown = st.founder?.optionText?.[plain(o.text)] ?? o.text;
          const fb = s.explore ? null : optionFeedback(s, o, i);
          if (!s.explore && !fb) todos.push(`${lessonId} ${id}: no feedback for option «${o.text}»`);
          const parts = fb ? splitTitle(fb) : null;
          return {
            id: OPTION_IDS[i],
            text: shown,
            ...(o.correct ? { correct: true } : {}),
            ...(fb
              ? { feedback: line(lessonId, id, `fb-${OPTION_IDS[i]}`, 'sawi', parts.body || fb, parts.title ? { title: parts.title } : {}) }
              : {}),
            ...((g) => (g ? { grid: g === 'code' ? s.grid : g === 'face' ? faceGrid(shown) : g } : {}))(byText(st.optionGrids, shown, `${lessonId}|${st.board}|optionGrids`)),
            // Picture from the board (L12-02, L14-08), by option text.
            ...((img) => (img ? { image: `/art/props/${img}.webp` } : {}))(byText(st.optionImages, shown, `${lessonId}|${st.board}|optionImages`)),
            // «طريقة العرض: … فقط، بلا كتابة»: an icon only; the name stays for alt text and feedback.
            ...(s.iconOnly ? { icon: optionIcon(o.text, `${lessonId} ${id}`) } : {}),
          };
        }),
        ...(s.grid ? { grid: s.grid } : {}),
        // 1.3 s6: light the grid row by row; the options appear once every row is lit.
        ...(s.rowReveal ? { rowReveal: true } : {}),
        ...(s.iconOnly ? { iconOnly: true } : {}),
        // The message or link the question is about, as a card in the panel (L34-04, L34-05).
        // Its words must come from the doc's «الشاشة» line.
        ...(st.promptCard ? { card: promptCard(st.promptCard, s.prompt, `${lessonId} ${id}`, screenRow(base.board, 'نص الرسالة في البطاقة')) } : {}),
        ...(s.ack ? { ack: line(lessonId, id, 'ack', s.ack.speaker, s.ack.text) } : {}),
        // From the boards, approved by the founder (Unit 1 review): a guide line, a picture, one row.
        ...(st.quizHint ? { hint: st.quizHint } : {}),
        ...(st.promptImage ? { promptImage: { src: `/art/props/${st.promptImage.prop}.webp`, height: st.promptImage.height } } : {}),
        ...(st.optionsRow ? { optionsRow: true } : {}),
      };
      if (!s.prompt) todos.push(`${lessonId} ${id}: quiz has no prompt`);
      if (!s.explore && !s.options.some((o) => o.correct)) todos.push(`${lessonId} ${id}: quiz has no correct option`);
    }

    if (s.kind === 'sort' && !ad) {
      const bucketTitles = s.buckets ?? s.cards.map((c) => c.bucket);
      // T3: «مهمتك وحدك: …» is a chip beside the title, as drawn
      const solo = st.solo ? { badge: st.solo.badge, note: st.solo.note } : null;
      const title = solo ? (s.prompt ?? '').replace(/^[^:]+:\s*/, '') : s.prompt;
      // T5: hints in order, one each time the child asks
      const hints = s.hints?.length
        ? {
            lines: s.hints.map((h, k) => line(lessonId, id, `hint${k + 1}`, h.speaker, h.text)),
            button: screenRow(['L00-s01'], 'زر التلميح'),
            title: screenRow(['L00-s01'], 'عنوان بطاقة التلميح'),
            left: screenRow(['L00-s01'], 'عداد التلميحات'),
            ...(st.hintFigure ? { figure: st.hintFigure } : {}),
          }
        : null;
      base.activity = 'sort';
      base.sort = {
        prompt: title ?? null,
        ...(st.sortLook ? { look: 'board' } : {}),
        ...(solo ? { solo } : {}),
        ...(hints ? { hints } : {}),
        // Bin colour and icon come from the board, matched by title; the title itself is the doc's.
        buckets: bucketTitles.map((title, i) => {
          const key = stripTashkeel(title).trim();
          const drawn = base.board.flatMap(boardBuckets).find((b) => stripTashkeel(b.title).trim() === key);
          return {
            id: bucketId(i),
            title,
            ...(drawn ? { border: drawn.border } : {}),
            ...(drawn?.prop ? { icon: { prop: drawn.prop, height: drawn.propHeight } } : {}),
            ...(drawn?.tile ? { icon: { tile: drawn.tile } } : {}),
          };
        }),
        cards: s.cards.flatMap((group) => {
          const b = bucketTitles.indexOf(group.bucket);
          if (b === -1) todos.push(`${lessonId} ${id}: card group «${group.bucket}» matches no bucket`);
          return group.items.map((text) => ({ text, bucket: bucketId(b) }));
        }).map((c, i) => ((img, icon) => ({ id: `c${i + 1}`, ...c, ...(img ? { image: img } : {}), ...(icon ? { icon } : {}) }))(
          byText(st.cardImages, c.text, `${lessonId}|${st.board}|cardImages`),
          byText(st.cardIcons, c.text, `${lessonId}|${st.board}|cardIcons`),
        )),
        success: s.success ? line(lessonId, id, 'ok', s.success.speaker, s.success.text) : null,
        retry: s.retry ? line(lessonId, id, 'retry', s.retry.speaker, s.retry.text) : null,
        ...(s.after ? { after: line(lessonId, id, 'after', s.after.speaker, s.after.text) } : {}),
      };
      if (!s.retry && !solo) todos.push(`${lessonId} ${id}: sort has no «عند الخطأ» line`);
    }

    if (s.kind === 'order') {
      base.activity = 'order';
      base.order = {
        prompt: s.prompt ?? null,
        steps: s.order.map((text, i) => ({ id: `t${i + 1}`, text })),
        ...(st.orderRun ? { run: true } : {}),
        success: s.success ? line(lessonId, id, 'ok', s.success.speaker, s.success.text) : null,
        retry: s.retry ? line(lessonId, id, 'retry', s.retry.speaker, s.retry.text) : null,
      };
    }

    if (s.kind === 'bits' && s.single) {
      // 1.3 s3 «bits، مصباح واحد»: one big lamp the child switches on and off (0 ↔ 1). «التالي»
      // enables after the first tap, then the «بعد أول ضغطة» line plays (one bubble page per «‖»).
      // The state words under the digit and the zoom on Sawi's eye are drawn as on board L13-03.
      const lamp = st.lamp ?? {};
      for (const w of [lamp.off, lamp.on]) if (w && !DOC_BODY.includes(plain(w))) todos.push(`${lessonId} ${id}: lamp word «${w}» is not in the scripts doc`);
      if (!s.nextAfterFirstTap) todos.push(`${lessonId} ${id}: one-lamp slide without «يتفعّل «التالي»: بعد أول ضغطة»`);
      base.activity = 'bits';
      base.bits = {
        // the doc's «الشاشة» title, also the board title row in «نصوص الشاشة»
        prompt: s.prompt ? screenText(base.board, s.prompt, `${lessonId} ${id} title`) : null,
        mode: 'lamp',
        size: 1,
        solution: null,
        ...(lamp.off ? { offLabel: lamp.off } : {}),
        ...(lamp.on ? { onLabel: lamp.on } : {}),
        ...(lamp.zoom ? { zoom: { alt: lamp.zoom.alt, eye: lamp.zoom.eye } } : {}),
        // «مفتاح نور كبير مثل مفتاح غرفة النوم»: a switch the child presses, the lamp beside it
        ...(lamp.switch ? { switchLabel: screenText(base.board, lamp.switch, `${lessonId} ${id} switch`) } : {}),
        hintAfterAttempts: null,
        nextAfterAttempts: null,
        attemptCells: null,
        success: s.success ? line(lessonId, id, 'ok', s.success.speaker, s.success.text) : null,
        retry: null,
      };
    }
    if (s.kind === 'bits' && s.row) {
      // 1.3 s4: a row of five lamps; «التالي» and Sawi's line after the second tap.
      if (!s.nextAfterTaps) todos.push(`${lessonId} ${id}: lamp row without «يتفعّل «التالي»: بعد ضغطتين»`);
      base.activity = 'bits';
      base.bits = {
        prompt: s.prompt ? screenText(base.board, s.prompt, `${lessonId} ${id} title`) : null,
        mode: 'row',
        size: 5,
        solution: null,
        nextAfterTaps: s.nextAfterTaps ?? 2,
        hintAfterAttempts: null,
        nextAfterAttempts: null,
        attemptCells: null,
        success: s.success ? line(lessonId, id, 'ok', s.success.speaker, s.success.text) : null,
        retry: null,
      };
    }
    // 1.3 s6 «(bits، 3×3)»: a worked example. Its grid is the staging's, checked against the spoken
    // rows («صفر، واحد، صفر»), which are the only place the doc writes it.
    if (s.kind === 'bits' && s.worked) {
      const grid = st.panel?.pixelRows ?? [];
      const spoken = raw.lines.map((l) => stripTashkeel(l.text).match(/(?:صفر|واحد)(?:، (?:صفر|واحد))+\.$/)?.[0]).filter(Boolean);
      const fromDoc = spoken.map((t) => t.slice(0, -1).split('، ').map((w) => (w === 'واحد' ? 1 : 0)));
      if (JSON.stringify(fromDoc) !== JSON.stringify(grid)) throw new Error(`${lessonId} ${id}: the worked grid does not match the spoken rows`);
    }
    if (s.kind === 'bits' && !s.single && !s.row && !s.worked) {
      // numbered hints, one each time the child asks; a hint with nothing said shows the target faintly
      const hints = s.hints?.length
        ? {
            lines: s.hints.map((h, k) => (h.ghost ? null : line(lessonId, id, `hint${k + 1}`, h.speaker, h.text))),
            button: screenRow(['L00-s01'], 'زر التلميح'),
            title: screenRow(['L00-s01'], 'عنوان بطاقة التلميح'),
            left: screenRow(['L00-s01'], 'عداد التلميحات'),
            ...(st.hintFigure ? { figure: st.hintFigure } : {}),
          }
        : null;
      // T3, as in the sort: «مهمتك وحدك» as a chip and the target picture beside the grid
      const solo = st.solo ? { badge: st.solo.badge, note: st.solo.note } : null;
      base.activity = 'bits';
      base.bits = {
        // 1.3 s7 «عند النجاح: البيت الذي رسمه الطفل يظهر في عمود الشخصية».
        ...(st.drawingOnSuccess ? { drawingOnSuccess: true } : {}),
        prompt: s.prompt ?? null,
        ...(hints ? { hints } : {}),
        ...(solo ? { solo } : {}),
        ...(st.targetAlt ? { targetAlt: screenText(base.board, st.targetAlt, `${lessonId} ${id} target`) } : {}),
        ...(st.bitsHint ? { hint: st.bitsHint } : {}),
        size: 5,
        solution: s.solution ?? null,
        // From the scripts' hint line: «يظهر بعد محاولتين … يتفعّل «التالي» … بعد 3 محاولات».
        // with hints the child asks for them, and a solo task has none: no automatic faint target
        hintAfterAttempts: s.hintAfterAttempts ?? (hints || solo ? null : 2),
        // founder rule (4 Dec): a solo drawing opens «التالي» after 3 tries, so a child is never stuck
        nextAfterAttempts: s.nextAfterAttempts ?? st.nextAfterAttempts ?? (Number((s.hint ?? '').match(/بعد (\d+) محاولات/)?.[1]) || null),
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
    if (s.kind === 'builder') {
      // 3.3 s5: one pick per row; no wrong answer; the sentence is never saved or sent.
      if (!s.rows?.length) todos.push(`${lessonId} ${id}: builder has no «الصفوف»`);
      base.activity = 'builder';
      base.builder = {
        prompt: s.prompt ?? null,
        rows: (s.rows ?? []).map((r) => ({ label: r.label, items: r.items.map(vocalize) })),
        success: ok,
      };
    }
    if (s.kind === 'grid') {
      // 4.2 s4 «خريطة ساوي»: stage names from the scripts; layouts from docs/handoff/grid-stages.md (staging).
      const layouts = st.gridStages ?? [];
      if (!s.stages?.length || layouts.length !== s.stages.length) throw new Error(`${lessonId} ${id}: ${s.stages?.length ?? 0} stages in the scripts, ${layouts.length} layouts in staging`);
      base.activity = 'grid';
      base.grid = {
        stages: s.stages.map((x, i) => ({ name: vocalize(x.name), ...layouts[i] })),
        hintAfter: 2,
        // short guidance under the arrows (doc «نصوص الشاشة», L42-04)
        tips: {
          build: screenRow(base.board, 'إرشاد: ابدأ ببناء الخطة'),
          run: screenRow(base.board, 'إرشاد: شغّل الخطة'),
          full: screenRow(base.board, 'إرشاد: الخطة ممتلئة'),
          again: screenRow(base.board, 'إرشاد: بعد الخطأ'),
        },
        success: ok,
        retry: s.retry ? line(lessonId, id, 'retry', s.retry.speaker, s.retry.text) : null,
      };
    }
    if (s.kind === 'debug') {
      // 4.3: s3 steps from the scripts with fixes; s4 plans from docs/handoff/grid-stages.md (staging).
      base.activity = 'debug';
      base.debug = { title: st.debugTitle ? screenText(base.board, st.debugTitle, `${lessonId} ${id} title`) : vocalize(s.name), success: ok };
      if (st.debugPlans) {
        // how to fix the plan: tap the wrong arrow, then pick the new one (doc «نصوص الشاشة», L43-04)
        base.debug.tips = {
          pick: screenRow(base.board, 'إرشاد: اختر السهم الخطأ'),
          replace: screenRow(base.board, 'إرشاد: اختر السهم الجديد'),
          run: screenRow(base.board, 'إرشاد: شغّل بعد التصحيح'),
        };
      }
      if (st.debugPlans) {
        base.debug.plans = st.debugPlans;
        base.debug.hints = (s.hints ?? []).map((h, k) => line(lessonId, id, `hint${k + 1}`, h.speaker, h.text));
        if (!base.debug.hints.length) todos.push(`${lessonId} ${id}: debug plans have no hints`);
      } else {
        if (!s.debugSteps?.length || s.debugSteps.filter((x) => x.wrong).length !== 1) throw new Error(`${lessonId} ${id}: debug needs steps with exactly one «(الخطأ)»`);
        base.debug.steps = s.debugSteps.map((x) => ({ ...x, text: vocalize(x.text) }));
        base.debug.fixes = s.options.map((o, i) => ({ id: `f${i + 1}`, text: vocalize(o.text), ...(o.correct ? { correct: true } : {}) }));
      }
    }
    if (s.kind === 'routine') {
      // 4.5 s4 in three rounds (steps, then the condition, then the repeat): cards and lines from the scripts.
      // Any order is accepted when waking up comes first, going out comes last, the condition comes before
      // going out and the repeat sits between waking and going out (scripts note).
      const rounds = s.rounds ?? [];
      if (rounds.length !== 3) throw new Error(`${lessonId} ${id}: routine needs three rounds, found ${rounds.length}`);
      const cards = rounds.flatMap((r) => r.cards);
      const steps = cards.filter((c) => c.kind === 'step');
      if (!steps.length || !cards.some((c) => c.kind === 'condition') || !cards.some((c) => c.kind === 'repeat')) {
        throw new Error(`${lessonId} ${id}: routine needs step, condition and repeat cards`);
      }
      if (!/^استيقظ/.test(stripTashkeel(steps[0].text).replace(/^أ/, 'ا')) || !/اخرج/.test(stripTashkeel(steps.at(-1).text).replace(/أ/g, 'ا'))) {
        throw new Error(`${lessonId} ${id}: routine steps must start with waking up and end with going out`);
      }
      const cardId = new Map(cards.map((c, i) => [c, `r${i + 1}`]));
      const rl = (r, key, f) => (f ? line(lessonId, id, `r${r.n}-${key}`, f.speaker, f.text) : null);
      // the round strip «1 · الخطوات» and the counter «٢ من ٣» come from the doc's «نصوص الشاشة»
      const stripRows = SCREEN_TEXTS.filter((x) => base.board.includes(x.board) && x.where === 'شريط الجولات');
      stripRows.forEach((x) => (x.used = true));
      const counterSample = screenRow(base.board, 'عدّاد بطاقة التكرار');
      const counter = counterSample ? counterSample.replace(/[٠-٩\d]+/, '{n}').replace(/[٠-٩\d]+/, '{times}') : null;
      if (!counter || stripRows.length !== 3) todos.push(`${lessonId} ${id}: routine round strip / counter rows are missing in «نصوص الشاشة»`);
      base.activity = 'routine';
      base.routine = {
        prompt: s.prompt ? vocalize(s.prompt) : null,
        cards: cards.map((c) => ({
          id: cardId.get(c),
          kind: c.kind,
          text: vocalize(c.text),
          ...(c.kind === 'repeat' ? { times: Number(c.text.match(/\d+/)?.[0] ?? 0) || 3 } : {}),
          ...(c === steps[0] ? { role: 'first' } : c === steps.at(-1) ? { role: 'last' } : {}),
        })),
        rounds: rounds.map((r, k) => ({
          name: vocalize(r.name),
          label: stripRows[k]?.text ?? null,
          cards: r.cards.map((c) => cardId.get(c)),
          // spoken when the round opens (round 1: the slide's own line)
          intro: k === 0 ? null : rl(r, 'intro', r.intro),
          after: rl(r, 'after', r.after),
          success: rl(r, 'ok', r.success ?? r.successCold),
          successSunny: rl(r, 'ok-sunny', r.successSunny),
          retry: rl(r, 'retry', r.retry),
          retryEarly: rl(r, 'retry-early', r.retryEarly),
          retryRepeat: rl(r, 'retry-repeat', r.retryRepeat),
        })),
        nextRound: screenRow(base.board, 'زر'),
        counter,
        // short guidance above the cards: what to do next (doc «نصوص الشاشة», L45-04)
        tips: {
          start: screenRow(base.board, 'إرشاد: ابدأ بالبطاقات'),
          more: screenRow(base.board, 'إرشاد: ضع باقي البطاقات'),
          order: screenRow(base.board, 'إرشاد: رتّب ثم شغّل'),
          again: screenRow(base.board, 'إرشاد: بعد الخطأ'),
          weather: screenRow(base.board, 'إرشاد: جرّب الطقس'),
          move: screenRow(base.board, 'إرشاد: اختر المكان الجديد'),
        },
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
      // Founder (Dec 2026): the keyboard sat on the panel's bottom edge. Typing panels take the full
      // content height (top 110, bottom 590) so the keyboard is wholly inside.
      base.panelHeight = 480;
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

    // Mid-activity line (scripts doc): shown in the column bubble once the activity reaches that point.
    if (s.progressLine) {
      const when = PROGRESS_WHEN[stripTashkeel(s.progressLine.when)];
      if (!when) throw new Error(`${lessonId} ${id}: unknown mid-activity moment «${s.progressLine.when}»`);
      base.progressLine = line(lessonId, id, 'progress', s.progressLine.speaker, vocalize(s.progressLine.text), { when });
    }

    if (st.panel) base.panel = retime(structuredClone(st.panel), whole, (g) => {
      // whole-line global sentence → sentence index across the split lines
      let l = 0;
      while (l < whole.length && g >= whole[l].sentences.length) g -= whole[l++].sentences.length;
      return l < whole.length ? partOf(l, g).global : globalSentence + g;
    });
    // `atPart: n`: appears with the n-th bubble part of the slide's line (a «‖» part has no full stop
    // of its own, so a whole-line sentence cannot point at it: L33-03, L33-04).
    if (base.panel) {
      const firstOf = base.lines.map((_, i) => partSentences.flat().find((x) => x.index === i)?.global ?? 0);
      const fix = (o) => {
        if (Array.isArray(o)) o.forEach(fix);
        else if (o && typeof o === 'object') {
          if (typeof o.atPart === 'number') {
            o.at = firstOf[o.atPart] ?? 0;
            delete o.atPart;
          }
          Object.values(o).forEach(fix);
        }
      };
      fix(base.panel);
    }
    if (s.screenWarning && base.panel) base.panel.warning = s.screenWarning;
    // T2: «فكّرتُ!» and Sawi's short answer after it.
    if (base.panel?.layout === 'detective') {
      if (!s.answer) todos.push(`${lessonId} ${id}: detective question has no answer`);
      else base.panel.answer = line(lessonId, id, 'answer', s.answer.speaker, s.answer.text);
    }
    // 4.2 s3: the explainer is a small task; its «عند الخطأ» line is said when Sawi does not reach the star.
    if (base.panel?.layout === 'grid') {
      if (retry) base.panel.retry = retry;
      if (s.retryOver) base.panel.retryOver = line(lessonId, id, 'retry-over', s.retryOver.speaker, s.retryOver.text);
      if (ok) base.panel.success = ok;
    }
    // 1.3 s4: each face card gets its lamp pattern from the scripts, by its name.
    if (base.panel?.layout === 'faces') for (const it of base.panel.items) it.grid = faceGrid(it.face ?? it.label);

    if (st.template === 'reflection') {
      const r = st.reflection ?? {};
      base.reflection = {
        question: r.question ?? s.prompt ?? whole[0]?.text ?? null,
        ...(r.label ? { label: r.label } : {}),
        ...(r.hint ? { hint: r.hint } : {}),
        ...(r.icon ? { icon: r.icon } : {}),
        // 4.3 s7 (board L43-07): the lesson message as a quote, signed by the speaker («الجدة نور»)
        ...(r.quote ? { quote: screenText(base.board, r.quote, `${lessonId} ${id} quote`) } : {}),
        ...(r.width ? { width: r.width } : {}),
        // card width and question size as drawn on the board
        ...(base.board.map(boardReflection).find(Boolean) ?? {}),
      };
    }

    if (st.template === 'offscreen') {
      // Scripts doc: «الشاشة» is the title, «خطوات على الشاشة» the numbered steps; each step appears
      // with the spoken sentence that says it. Without listed steps, the sentences after the first are
      // the steps (the first is the call to action in the bubble), plus any «خطوة على الشاشة».
      const said = base.lines.flatMap((l) => l.sentences);
      // Only when the first sentence goes to the bubble (ideaFirst, below) is it left out of the steps.
      // With a reaction («بعد الخطوات») in the bubble, every spoken sentence is read in the panel, so
      // each one is a step: 2.1 and 2.3 lost their first instruction (founder, Dec 2026).
      const ideaInBubble = Boolean(st.ideaFirst) && !s.afterSteps && said.length > 1;
      // A short sentence that starts with «و» continues the one before it (4.5 s7: «… ألعب في الحديقة.» + «وتكرارًا
      // واحدًا.»): it is shown as part of that step, not as a numbered step of its own. The step appears when
      // its last sentence is said.
      const joined = [];
      const joinedAt = [];
      const joinedFrom = [];
      (ideaInBubble ? said.slice(1) : said).forEach((t, k) => {
        const idx = k + (ideaInBubble ? 1 : 0);
        if (joined.length && !s.screenSteps?.length && /^و/.test(stripTashkeel(t)) && t.split(/\s+/).length <= 4) {
          joined[joined.length - 1] += ` ${t}`;
          joinedAt[joinedAt.length - 1] = idx;
        } else {
          joined.push(t);
          joinedAt.push(idx);
          joinedFrom.push(idx);
        }
      });
      const steps = s.screenSteps?.length
        ? s.screenSteps.map(vocalize)
        : [...joined, ...(s.screenStep ? [vocalize(s.screenStep)] : [])];
      const words = (t) => stripTashkeel(t).replace(/[أإآ]/g, 'ا').replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter(Boolean);
      let from = 0;
      const stepAt = steps.map((t, stepIndex) => {
        // a step that spans several sentences appears with its first one (and is read along until its last: `stepTo`)
        if (!s.screenSteps?.length && stepIndex < joined.length && joinedFrom[stepIndex] !== undefined && joinedAt[stepIndex] !== joinedFrom[stepIndex]) return joinedFrom[stepIndex];
        // The sentence (from the previous step's on) that shares most words with the step; none = not spoken.
        const w = new Set(words(t));
        let best = -1;
        let score = 0;
        said.forEach((x, k) => {
          if (k < from) return;
          const xs = words(x);
          const v = (2 * xs.filter((y) => w.has(y)).length) / Math.max(1, xs.length + w.size);
          if (v > score) [best, score] = [k, v];
        });
        // A step that is not spoken (2.2 «خطوة على الشاشة») appears with the line's last sentence.
        if (best < 0 || score < 0.4) return Math.max(0, said.length - 1);
        from = best;
        return best;
      });
      // «الشاشة» in the slide, else the table's «عنوان نشاط البيت» for this board.
      const offTitle = s.prompt ?? (screenRow(base.board, 'عنوان نشاط البيت') ?? screenRow(base.board, 'عنوان اللوحة'));
      base.offscreen = {
        title: offTitle,
        steps,
        // Sentence index (in the slide) at which each step appears.
        stepAt,
        // last sentence of each step (differs from `stepAt` only when a short «و» sentence was joined to it)
        ...(joinedAt.some((v, k) => v !== joinedFrom[k]) && !s.screenSteps?.length ? { stepTo: steps.map((_, k) => (k < joined.length && joinedAt[k] !== undefined ? joinedAt[k] : stepAt[k])) } : {}),
        // «**…**» is the doc's bold; the note is plain text on screen
        parentNote: s.parentNote?.split(/\s*(?=\*\*بعد [^*]*:\*\*)/)[0].replace(/\*\*/g, '') ?? null,
        // «**بعد …:**» sends the parent to the family's board and «حللناه معًا»: shown to a family account's child only
        ...(/\*\*بعد [^*]*:\*\*.*حللناه/.test(s.parentNote ?? '')
          ? { accountNote: s.parentNote.slice(s.parentNote.search(/\*\*بعد [^*]*:\*\*/)).replace(/\*\*/g, '') }
          : {}),
        // further notes with a topic (2.2: keyboard language shortcuts on real devices)
        ...(moreNotesFor(s, staging) ? { moreNotes: moreNotesFor(s, staging) } : {}),
        // a print button for the child's card (staging; 2.4: «اطبع بطاقتك مع أحد والديك»)
        ...(st.printCard
          ? {
              // texts from the doc's «نصوص الشاشة»: the button (L24-09) and the print sheet (board Print-Card)
              printCard: {
                button: screenRow(base.board, 'زر'),
                title: screenRow(['Print-Card'], 'عنوان ورقة الطباعة'),
                artist: screenRow(['Print-Card'], 'فوق اسم الطفل'),
                footer: screenRow(['Print-Card'], 'سطر في أسفل الورقة'),
              },
            }
          : {}),
        // Lines read along in the panel (the instruction with the steps), from `panelFrom` on; the
        // reaction («بعد الخطوات») is said first, in the bubble (CLAUDE.md §8).
        panelFrom: 0,
        panelLines: base.lines.length,
      };
      if (!offTitle) todos.push(`${lessonId} ${id}: off-screen activity has no «الشاشة» title`);
      if (!s.parentNote) todos.push(`${lessonId} ${id}: off-screen activity has no parent note`);
    }
    if (s.afterSteps) {
      const reaction = line(lessonId, id, pad(base.lines.length + 1), s.afterSteps.speaker, vocalize(s.afterSteps.text));
      if (base.offscreen) {
        // Founder (Unit 2 review, round 3): the character says the idea first, in the bubble; then the
        // steps appear in the panel and are read along there. The scripts' words are unchanged.
        base.lines = [reaction, ...base.lines].map((l, k) => ({ ...l, audio: `${lessonId}-${id}-${pad(k + 1)}-${l.speaker}.mp3` }));
        const shift = reaction.sentences.length;
        base.offscreen.stepAt = base.offscreen.stepAt.map((k) => k + shift);
        base.offscreen.panelFrom = 1;
      } else base.lines.push(reaction);
    }
    // Founder (Unit 1 review): the first sentence («حان وقت المغامرة!») is said in the bubble first,
    // as on boards L11-09…L14-10; the rest (the steps) is read along in the panel. Same words.
    if (st.ideaFirst && base.offscreen && base.offscreen.panelFrom === 0) {
      const [first, ...others] = base.lines;
      const head = first.sentences[0];
      if (first.sentences.length < 2 || !first.text.startsWith(head)) throw new Error(`${lessonId} ${id}: ideaFirst needs a first line of 2+ sentences`);
      const idea = line(lessonId, id, '', first.speaker, head);
      const rest = line(lessonId, id, '', first.speaker, first.text.slice(head.length).trim());
      base.lines = [idea, rest, ...others].map((l, k) => ({ ...l, audio: `${lessonId}-${id}-${pad(k + 1)}-${l.speaker}.mp3` }));
      base.offscreen.panelFrom = 1;
      base.offscreen.panelLines = base.lines.length - 1;
    }

    if (st.template === 'closing') base.closing = { summary: st.summary ?? null };
    // Board L45-09: the level certificate preview (activities.md §3). Its texts are fixed in the design.
    if (st.template === 'level-closing') {
      base.levelClosing = { level: 1 };
      // Board L45-09b: shown instead when not all 18 lessons are done on this device (no certificate).
      const lockedTitle = screenRow(['L45-09b'], 'عنوان اللوحة');
      const lockedLine = screenRow(['L45-09b'], 'سطر');
      const noorLine = screenRow(['L45-09b'], 'الجدة نور');
      if (!lockedTitle || !lockedLine || !noorLine) todos.push(`${lessonId} ${id}: L45-09b texts are missing in «نصوص الشاشة»`);
      else base.levelClosing.locked = { title: lockedTitle, line: lockedLine, noor: line(lessonId, id, 'locked', 'noor', noorLine) };
    }
    if (st.template === 'unit-closing')
      base.unitClosing = {
        summary: st.summary ?? null,
        // Board L24-10: tall badge card on the left (x 40–470) and the child's card on the door.
        layout: st.unitLayout ?? 'wide',
        ...(st.doorCard ? { doorCard: st.doorCard } : {}),
      };
    // Several characters in the column for one line (board L24-10: Adam and Salma celebrate together).
    // Founder (Unit 3 review): on board L34-06 Grandma Noor celebrates the correct answer, not Sawi.
    if (st.okFigure) base.okFigure = figure({ asset: st.okFigure });
    if (st.columnCast)
      base.columnCast = Object.fromEntries(Object.entries(st.columnCast).map(([line, figs]) => [remapKey(line), figs.map(figure)]));
    if (st.template === 'question' && s.kind !== 'quiz') todos.push(`${lessonId} ${id}: template question but kind ${s.kind}`);

    if (!st.closing2) return base;
    // The closing is two slides (decisions log, 26 Dec): the celebration (T4, or T4c with the unit badge in the
    // unit's last lesson), then why the lesson matters and the next lesson's question (T4b). Celebration and
    // story lines go first; from staging `nextFrom` (the «ومن يعرف…» line) on, the second.
    const cut = partOf(st.closing2.nextFrom).index;
    const rows = (where) => SCREEN_TEXTS.filter((r) => r.board === 'L00-s01' && r.where === where).map((r) => ((r.used = true), r.text));
    const inUnit = Number(number.split('.')[1]);
    const unitLessons = lessons.filter((l) => l.unit === unit).length;
    const meta = JSON.parse(fs.readFileSync(path.join(root, `content/units/L1-U${unit}.json`), 'utf8'));
    const badge = inUnit === unitLessons
      ? { name: meta.badge.name, image: meta.badge.image, stars: unitLessons, line: rows('سطر الشارة') }
      : null;
    const said = (from, to) => vocalize(raw.lines.slice(from, to).map((l) => l.text.replace(/\s*‖\s*/g, ' ')).join(' '));
    const celebrate = {
      ...base,
      template: 'celebrate',
      lines: base.lines.slice(0, cut),
      closing: { summary: null, celebrate: { title: rows('عنوان')[0], chip: rows('شريحة النجمة')[0].replace('{n}', rows('ترتيب الدرس')[inUnit - 1]), ...(badge ? { badge } : {}) } },
    };
    const nextId = `s${s.number + 1}`;
    const next = {
      ...base,
      id: nextId,
      number: s.number + 1,
      lines: base.lines.slice(cut).map((l, k) => ({ ...l, audio: `${lessonId}-${nextId}-${pad(k + 1)}-${l.speaker}.mp3` })),
      column: figure(st.closing2.column),
      moods: undefined,
      // scripts doc: the teaser comes first, the mission is the last line (board T4b-Next-Mission)
      closing: { summary: null, next: { title: s.prompt, why: said(s.lines.length - 1, s.lines.length), label: rows('فوق سؤال الدرس القادم')[0], teaser: said(st.closing2.nextFrom, st.closing2.nextFrom + 1), from: 0, missionLine: base.lines.length - cut - 1 } },
    };
    return [celebrate, next];
  });

  // The card on the door shows the card's line (scripts doc, 2.4 card activity).
  const cardLine = slides.find((s) => s.canvas?.task === 'card')?.canvas.cardText;
  for (const s of slides) if (s.unitClosing?.doorCard && cardLine) s.unitClosing.doorCard.text = cardLine;
  const offscreenSlide = slides.find((s) => s.offscreen);
  if (offscreenSlide?.offscreen.accountNote)
    homework.push({ lesson: lessonId, number, title: vocalize(script.title), activity: offscreenSlide.name.replace(/^[^،]*،\s*/, ''), note: `${offscreenSlide.offscreen.parentNote} ${offscreenSlide.offscreen.accountNote}` });
  const lesson = {
    id: lessonId,
    version: LESSON_VERSION,
    level: 1,
    unit,
    number,
    title: vocalize(script.title),
    goal: script.goal,
    slides,
    offScreen: offscreenSlide
      ? {
          slide: offscreenSlide.id,
          title: offscreenSlide.offscreen.title,
          parentNote: offscreenSlide.offscreen.parentNote,
          ...(offscreenSlide.offscreen.moreNotes ? { moreNotes: offscreenSlide.offscreen.moreNotes } : {}),
        }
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

// App UI texts that are not part of a lesson (offline play, install card, account pointer): the doc's
// «نصوص الشاشة» rows whose board is Off-*, Inst-* or Parents-*. They are written to content/ui/texts.json
// as { board: { where: [texts in order] } } so the app never hard-codes this Arabic.
{
  const ui = {};
  for (const m of SCRIPTS_MD.slice(SCREEN_AT).matchAll(/^\| [^|]+ \| ((?:Off|Inst|Parents|Signup|Login|A|D|M-Signup|M-Parents|Verify|Cert)-[\w-]+) \| ([^|]+) \| (.+?) \|$/gm)) {
    ((ui[m[1]] ??= {})[m[2].trim()] ??= []).push(m[3].trim());
  }
  const uiFile = path.join(root, 'content', 'ui', 'texts.json');
  const uiJson = JSON.stringify(ui, null, 2) + '\n';
  if (check) {
    if (!fs.existsSync(uiFile) || fs.readFileSync(uiFile, 'utf8') !== uiJson) {
      console.error('content/ui/texts.json is out of date: run npm run import-lessons');
      process.exitCode = 1;
    }
  } else {
    fs.mkdirSync(path.dirname(uiFile), { recursive: true });
    fs.writeFileSync(uiFile, uiJson);
  }
}

// The parents' area (T6 «حللناه معًا»): the homework of each rebuilt lesson, from its off-screen slide.
{
  const file = path.join(root, 'content', 'ui', 'homework.json');
  const json = JSON.stringify(homework.sort((a, b) => a.lesson.localeCompare(b.lesson)), null, 2) + '\n';
  if (!check) fs.writeFileSync(file, json);
  else if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== json) {
    console.error('content/ui/homework.json is out of date: run npm run import-lessons');
    process.exitCode = 1;
  }
}

applyMissions();

// Every key in a text-keyed staging table must match a text (a typo or a script change fails here).
const unused = [];
for (const file of stagingFiles) {
  const staging = JSON.parse(fs.readFileSync(path.join(STAGING, file), 'utf8'));
  if (!REBUILT.has(staging.lesson.split('-')[2])) continue;
  for (const st of staging.slides) {
    for (const table of ['cardImages', 'cardIcons', 'optionGrids', 'optionImages']) {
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
if (replacedTitles.length && !check) console.log(`Activity titles not in the scripts, replaced by the instruction's first sentence (${replacedTitles.length}):\n- ${replacedTitles.join('\n- ')}`);
if (screenFixes.length) console.log(`On-screen texts corrected to the «نصوص الشاشة» table — ${screenFixes.length}:\n- ${screenFixes.join('\n- ')}`);
const unusedScreen = SCREEN_TEXTS.filter((r) => !r.used);
if (unusedScreen.length) console.log(`«نصوص الشاشة» rows not shown anywhere — ${unusedScreen.length}:\n- ${unusedScreen.map((r) => `${r.board} ${r.where}: «${r.text}»`).join('\n- ')}`);
if (todos.length) console.log(`TODO(content) — ${todos.length}:\n- ${todos.join('\n- ')}`);
if (splitNotes.length) console.log(`Board splits missing «‖» in the doc — ${splitNotes.length}:\n- ${splitNotes.join("\n- ")}`);
