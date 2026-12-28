// Parses «نصوص دروس عالم تساوي» (docs/handoff/lesson-scripts-L1.md) into a text model.
// Kid-facing text comes only from this document (CLAUDE.md §2). This module never invents text:
// anything it cannot find is left out, and the importer marks it TODO(content).

const SPEAKERS = new Map([
  ['ساوي', 'sawi'],
  ['سلمى', 'salma'],
  ['آدم', 'adam'],
  ['الجدة نور', 'noor'],
  ['الراوي', 'narrator'],
  ['العم فهيم', 'keeper'],
  ['سلمى وآدم', 'salma-adam'],
  ['آدم وسلمى', 'adam-salma'],
]);

const WESTERN = (s) => s.replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));

/** Text between the first « and the last » on a line (quotes may nest: «زر «احفظ»»). */
export function quoted(line) {
  const a = line.indexOf('«');
  const b = line.lastIndexOf('»');
  if (a === -1 || b <= a) return null;
  return line.slice(a + 1, b).trim();
}

/** All top-level «…» segments on a line, respecting nesting. */
export function allQuoted(line) {
  const out = [];
  let depth = 0;
  let start = -1;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '«') {
      if (depth === 0) start = i + 1;
      depth++;
    } else if (ch === '»' && depth > 0) {
      depth--;
      if (depth === 0) out.push(line.slice(start, i).trim());
    }
  }
  return out;
}

/** Speaker id; a stage direction in brackets, e.g. «آدم (بحزن)», is dropped here (see speakerDirection). */
export function speakerId(name) {
  const id = SPEAKERS.get(name.replace(/\(.*\)/, '').trim());
  if (!id) throw new Error(`Unknown speaker «${name}»`);
  return id;
}

const isSpeaker = (name) => SPEAKERS.has(name.replace(/\(.*\)/, '').trim());

/** Splits a voiced line into sentences for the bubble («١ من ٤»). Ellipses do not end a sentence. */
export function splitSentences(text) {
  const parts = [];
  let buf = '';
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    buf += ch;
    const isEnd = ch === '.' || ch === '!' || ch === '؟' || ch === '?';
    if (!isEnd) continue;
    if (ch === '.' && (text[i + 1] === '.' || text[i - 1] === '.')) continue; // "..."
    const next = text[i + 1];
    if (next === undefined || next === ' ') {
      // keep a closing » that belongs to a nested quote with its sentence
      parts.push(buf.trim());
      buf = '';
    }
  }
  if (buf.trim()) parts.push(buf.trim());
  return parts.filter(Boolean);
}

function bulletKey(line) {
  const m = line.match(/^\s*-\s+\*\*(.+?):\*\*\s*(.*)$/);
  if (!m) return null;
  return { key: m[1].trim(), rest: m[2].trim(), indent: line.match(/^\s*/)[0].length };
}

function parseOptionsInline(rest) {
  // "مدخل ✅ / معالجة / مخرج." or «a» / «b» / «c»
  const cleaned = rest.replace(/\.$/, '');
  return cleaned.split(' / ').map((raw) => {
    const correct = raw.includes('✅');
    let text = raw.replace('✅', '').trim();
    if (text.startsWith('«') && text.endsWith('»')) text = text.slice(1, -1).trim();
    return { text, correct };
  });
}

function gridRows(lines) {
  return lines.map((l) => l.replace(/^\s*-\s+/, '').trim().split(/\s+/).map((d) => Number(WESTERN(d))));
}

/**
 * Returns { units: [...], lessons: [...] } where every lesson has
 * { number, title, goal, slides: [{ number, name, kind, explore, screen, image, lines, options, ... }] }.
 */
export function parseLessonScripts(markdown) {
  const lines = markdown.split('\n');
  const lessons = [];
  const units = [];
  let unit = null;
  let lesson = null;
  let slide = null;
  let block = null; // nested list owner: 'voice' | 'options' | 'cards' | 'grid' | 'solution'

  const finishSlide = () => {
    if (slide && lesson) lesson.slides.push(slide);
    slide = null;
    block = null;
  };

  for (const raw of lines) {
    const line = raw.replace(/\s+$/, '');
    let m;
    if ((m = line.match(/^## الوحدة (\d+): (.+)$/))) {
      finishSlide();
      lesson = null;
      unit = { number: Number(m[1]), title: m[2].trim() };
      units.push(unit);
      continue;
    }
    if ((m = line.match(/^## الدرس (\d+)\.(\d+): (.+)$/))) {
      finishSlide();
      lesson = { unit: Number(m[1]), number: `${m[1]}.${m[2]}`, title: m[3].trim(), goal: null, slides: [] };
      lessons.push(lesson);
      continue;
    }
    if (line.startsWith('## ')) {
      finishSlide();
      lesson = null;
      continue;
    }
    if (!lesson) continue;
    if ((m = line.match(/^\*\*الهدف:\*\*\s*(.+)$/))) {
      lesson.goal = m[1].trim();
      continue;
    }
    // «### الشريحة 5: … (info) · المحطة 2»: the seven-station scripts end the heading with the station.
    if ((m = line.match(/^### الشريحة (\d+): (.+?) \((.+)\)(?:\s*·\s*المحطة \d+)?$/))) {
      finishSlide();
      const kindRaw = m[3].trim();
      const explore = kindRaw.includes('بلا إجابة خاطئة');
      slide = {
        number: Number(m[1]),
        name: m[2].trim(),
        // «(bits، مصباح واحد)»: the kind is the first word, before a space or an Arabic comma.
        kind: kindRaw.split(/[\s،]/)[0],
        explore,
        ...(kindRaw.includes('مصباح واحد') ? { single: true } : {}),
        ...(kindRaw.includes('صف واحد') ? { row: true } : {}),
        // «(bits، 3×3)»: a worked example on a small grid, nothing for the child to press.
        ...(kindRaw.includes('3×3') ? { worked: true } : {}),
        lines: [],
        options: [],
        feedback: { byIndex: {}, byText: {}, correct: null, wrong: null },
      };
      continue;
    }
    if (!slide) continue;

    const b = bulletKey(line);
    const nested = /^\s{2,}-\s/.test(line) && (!b || b.indent >= 2);

    if (nested) {
      const item = line.replace(/^\s*-\s+/, '');
      if (block === 'discovery') {
        // 1.1 s7: the lines said on success, then «على الشاشة بعد ذلك» opens a detective slide of its own
        const dm = item.match(/^\*\*(.+?):\*\*\s*(.*)$/);
        if (!dm) continue;
        const [, key, rest] = dm;
        const who = key.replace(/\(.*\)/, '').trim();
        if (key === 'على الشاشة بعد ذلك') slide.detective = { screen: rest, lines: [] };
        else if (/^زر /.test(key)) continue;
        else if (/بعد الضغط/.test(key) && slide.detective) slide.detective.answer = { speaker: speakerId(who.replace(/^الصوت$/, '') || key.match(/\(([^،]+)،/)[1]), text: quoted(rest) };
        else if (slide.detective) slide.detective.lines.push({ speaker: speakerId(who), text: quoted(rest) });
        else if (!slide.success) slide.success = { speaker: speakerId(who), text: quoted(rest) };
        else slide.after = { speaker: speakerId(who), text: quoted(rest) };
      } else if (block === 'voice') {
        const vm = item.match(/^\*\*(.+?):\*\*\s*(.+)$/);
        if (vm && !isSpeaker(vm[1])) (slide.unread ??= []).push(vm[1]); // a new form the importer does not read yet
        else if (vm) {
          const direction = vm[1].match(/\((.+)\)/)?.[1];
          slide.lines.push({ speaker: speakerId(vm[1]), text: quoted(vm[2]), ...(direction ? { direction } : {}) });
        }
      } else if (block === 'cards') {
        const cm = item.match(/^(.+?):\s*(.+?)\.?$/);
        if (cm) slide.cards.push({ bucket: cm[1].trim(), items: cm[2].split('، ').map((s) => s.replace(/^«(.*)»([.]?)$/, '$1$2').trim()) });
      } else if (block === 'rows') {
        // «حيوان: «فيل»، «قرد»، …»: one row of word cards for the builder (3.3 s5).
        const rm = item.match(/^(.+?):\s*(.+?)\.?$/);
        if (rm) slide.rows.push({ label: rm[1].trim(), items: allQuoted(rm[2]) });
      } else if (block === 'faces') {
        // «سعيد: 0 1 0 1 0 / 1 0 1 0 1 / …»: a named 5×5 lamp face (1.3 s4).
        const fm = item.match(/^(.+?):\s*([01](?:[\s/]+[01])+)\s*$/);
        if (fm) slide.faces.push({ name: fm[1].trim(), grid: fm[2].split('/').map((r) => r.trim().split(/\s+/).map(Number)) });
      } else if (block === 'routine') {
        // 4.5 s4: «**خطوات (سماوية):** أستيقظ، أغسل وجهي، …» / «**شرط (برتقالية):** …» / «**تكرار (نعناعية):** …»
        const km = item.match(/^\*\*(.+?)(?:\s*\(.+?\))?:\*\*\s*(.+?)\.?$/);
        const kind = km && { 'خطوات': 'step', 'شرط': 'condition', 'تكرار': 'repeat' }[km[1].trim()];
        if (kind) {
          // a step list is split on «، »; a condition or repeat card is one sentence
          const texts = kind === 'step' ? km[2].split('، ').map((t) => t.trim()) : [km[2].trim()];
          for (const text of texts) slide.routineCards.push({ kind, text });
        }
      } else if (block === 'rounds') {
        // 4.5 s4, one bullet per field of the current round: «**الصوت (ساوي):** «…»», «**البطاقات (سماوية):** …»
        const rm = item.match(/^\*\*(.+?)(?:\s*\((.+?)\))?:\*\*\s*(.*)$/);
        const round = slide.rounds.at(-1);
        if (rm && round) {
          const [, name, paren, rest] = rm;
          const key = name.trim();
          const cardKind = { 'سماوية': 'step', 'برتقالية': 'condition', 'نعناعية': 'repeat' }[paren ?? ''];
          if ((key === 'البطاقات' || key === 'البطاقة الجديدة') && cardKind) {
            // «أستيقظ، …، أخرج إلى النزهة. لا يظهر زر الطقس.»: the cards end at the first full stop
            const text = rest.split('.')[0].trim();
            for (const t of cardKind === 'step' ? text.split('،').map((x) => x.trim()).filter(Boolean) : [text]) round.cards.push({ kind: cardKind, text: t });
          } else if (paren && quoted(rest)) {
            const field = { 'الصوت': 'intro', 'بعد أول تشغيل': 'after', 'عند النجاح': 'success', 'عند النجاح والجو بارد': 'successCold', 'عند النجاح والجو مشمس': 'successSunny', 'عند الخطأ': 'retry', 'عند الخطأ، الخروج مبكرًا': 'retryEarly', 'عند الخطأ، التكرار بعد الخروج': 'retryRepeat' }[key];
            if (field) round[field] = { speaker: speakerId(paren), text: quoted(rest) };
            // round 1's «الصوت» is what the slide says when it opens
            if (field === 'intro' && round.n === 1) slide.lines.push({ speaker: speakerId(paren), text: quoted(rest) });
          }
        }
      } else if (block === 'grid') {
        slide.grid.push(item);
      } else if (block === 'solution') {
        slide.solution.push(item);
      } else if (block === 'options') {
        // not used: options are numbered lists
      }
      continue;
    }

    // «التلميحات (تظهر بالترتيب …)»: numbered hints, shown one by one when the child asks.
    if ((m = line.match(/^\s+(\d+)\.\s+(.+)$/)) && block === 'hints') {
      // «3. تظهر صورة باهتة … خلف الشبكة.» (1.3 s7): a hint with nothing said, the target shown faintly
      slide.hints.push(quoted(m[2]) ? { speaker: 'sawi', text: quoted(m[2]) } : { ghost: true });
      continue;
    }
    // 4.3 s3: Salma's steps under «الشاشة»; «⬅️ **(الخطأ)**» marks the wrong one.
    if ((m = line.match(/^\s+(\d+)\.\s+(.+)$/)) && block === 'debugSteps') {
      const wrong = /\(الخطأ\)/.test(m[2]);
      slide.debugSteps.push({ text: m[2].replace(/⬅️.*$/, '').trim(), ...(wrong ? { wrong: true } : {}) });
      continue;
    }
    // «1. **خطوتان:** النجمة أمام ساوي مباشرة.»: one grid stage (4.2 s4).
    if ((m = line.match(/^\s+(\d+)\.\s+\*\*(.+?):\*\*\s*(.*)$/)) && block === 'stages') {
      slide.stages.push({ name: m[2].trim(), text: m[3].trim() });
      continue;
    }
    if ((m = line.match(/^\s+(\d+)\.\s+(.+)$/)) && block === 'tasks') {
      slide.tasks.items.push(quoted(m[2]) ?? m[2].trim());
      continue;
    }
    if ((m = line.match(/^\s+(\d+)\.\s+(.+)$/)) && block === 'options') {
      const text = m[2].replace('✅', '').replace(/\.$/, '.').trim();
      slide.options.push({ text: text.replace(/\s+$/, ''), correct: m[2].includes('✅') });
      continue;
    }

    // 4.5 s4: «- **الجولة 1: الخطوات.**» opens a round; its fields are the nested bullets below it.
    if ((m = line.match(/^-\s+\*\*الجولة\s+(\d+):\s*(.+?)\.?\*\*\s*$/))) {
      (slide.rounds ??= []).push({ n: Number(WESTERN(m[1])), name: m[2].trim(), cards: [] });
      block = 'rounds';
      continue;
    }

    if (!b) continue;
    block = null;
    const { key, rest } = b;

    if (key === 'الشاشة') {
      slide.screen = rest;
      // quiz prompt + inline options: «prompt» والخيارات: «a» / «b» / «c».
      const parts = allQuoted(rest);
      if (parts.length) slide.prompt = parts[0];
      const om = rest.match(/والخيارات:\s*(.+)$/);
      if (om) slide.options = parseOptionsInline(om[1]);
      // sort buckets: **«a»** و\*\*«b»\*\*
      const buckets = [...rest.matchAll(/\\?\*\\?\*«(.+?)»\\?\*\\?\*/g)].map((x) => x[1]);
      if (buckets.length >= 2) slide.buckets = buckets;
      if (rest.includes('وشبكة مكتوبة بالأرقام')) {
        slide.grid = [];
        block = 'grid';
      } else if (slide.kind === 'debug' && /خطوات/.test(rest) && rest.endsWith(':')) {
        slide.debugSteps = [];
        block = 'debugSteps';
      } else if (slide.kind === 'routine' && rest.endsWith(':')) {
        slide.routineCards = [];
        block = 'routine';
      } else if (slide.kind === 'grid' && /مراحل/.test(rest)) {
        slide.stages = [];
        block = 'stages';
      } else if (slide.kind !== 'grid' && /شبكة 5 × 5/.test(rest)) {
        slide.faces = [];
        block = 'faces';
      }
      continue;
    }
    if (key === 'وصف الصورة') {
      slide.image = rest;
      continue;
    }
    if (key === 'الصوت') {
      block = 'voice';
      continue;
    }
    // «الصوت (ساوي، بعد الضغط)»: the detective's answer, said after «فكّرتُ!».
    if ((m = key.match(/^الصوت \((.+)، بعد الضغط\)$/))) {
      slide.answer = { speaker: speakerId(m[1]), text: quoted(rest) };
      continue;
    }
    if ((m = key.match(/^الصوت \((.+)\)$/))) {
      const speaker = speakerId(m[1]);
      for (const q of [quoted(rest)].filter(Boolean)) slide.lines.push({ speaker, text: q });
      continue;
    }
    if ((m = key.match(/^بعد أي اختيار \((.+)\)$/))) {
      slide.ack = { speaker: speakerId(m[1]), text: quoted(rest) };
      continue;
    }
    if (/^الخيارات( \(صور[^)]*\))?$/.test(key)) {
      slide.optionImages = key.includes('صور');
      if (rest) slide.options = parseOptionsInline(rest);
      else block = 'options';
      continue;
    }
    // «الصفوف»: rows of word cards, one pick per row (builder, 3.3 s5).
    if (key === 'الصفوف') {
      slide.rows = [];
      block = 'rows';
      continue;
    }
    // «الصوت قبل النشاط (ساوي)»: the instruction, said before the activity opens.
    if ((m = key.match(/^الصوت قبل النشاط \((.+)\)$/))) {
      slide.lines.push({ speaker: speakerId(m[1]), text: quoted(rest) });
      continue;
    }
    // «عند اكتمال الجملة (ساوي)»: the builder's completion line.
    if ((m = key.match(/^عند اكتمال الجملة \((.+)\)$/))) {
      slide.success = { speaker: speakerId(m[1]), text: quoted(rest) };
      continue;
    }
    if (/^التلميحات \(تظهر/.test(key)) {
      slide.hints = [];
      block = 'hints';
      continue;
    }
    // «البطاقات» or «البطاقات (جديدة، …)»
    if (key === 'البطاقات' || /^البطاقات( الجديدة)? \(/.test(key)) {
      slide.cards = [];
      block = 'cards';
      continue;
    }
    if (key.startsWith('الحل الصحيح')) {
      slide.solution = [];
      block = 'solution';
      continue;
    }
    if (key.startsWith('تلميح')) {
      slide.hint = rest;
      continue;
    }
    if (key === 'الترتيب الصحيح') {
      slide.order = rest
        .split(/\s*\d+\.\s+/)
        .map((s) => s.trim())
        .filter(Boolean);
      continue;
    }
    if (key === 'عند الصواب') {
      slide.feedback.correct = quoted(rest);
      continue;
    }
    if (key === 'عند الخطأ') {
      slide.feedback.wrong = quoted(rest);
      continue;
    }
    if ((m = key.match(/^عند اختيار (\d+)$/))) {
      slide.feedback.byIndex[Number(m[1])] = quoted(rest);
      continue;
    }
    if ((m = key.match(/^عند اختيار «(.+)»$/))) {
      slide.feedback.byText[m[1]] = quoted(rest);
      continue;
    }
    // «عند اختيار الكتابة الطويلة» (4.5 s6): an option named by a description, not quoted.
    if ((m = key.match(/^عند اختيار (.+)$/))) {
      (slide.feedback.byDesc ??= []).push({ desc: m[1].trim(), text: quoted(rest) });
      continue;
    }
    // «بعد أول ضغطة (ساوي)» (1.3 s3, one lamp): said once the lamp is first lit.
    if ((m = key.match(/^بعد أول ضغطة \((.+)\)$/))) {
      slide.success = { speaker: speakerId(m[1]), text: quoted(rest) };
      continue;
    }
    // «بعد ضغطتين أو أكثر (ساوي)» (1.3 s4, the row of lamps): said after the second tap.
    if ((m = key.match(/^بعد ضغطتين(?: أو أكثر)? \((.+)\)$/))) {
      slide.success = { speaker: speakerId(m[1]), text: quoted(rest) };
      continue;
    }
    if (key.startsWith('يتفعّل «التالي»')) {
      if (/بعد ضغطتين/.test(rest)) slide.nextAfterTaps = 2;
      if (/بعد أول ضغطة/.test(rest)) slide.nextAfterFirstTap = true;
      continue;
    }
    // «في النهاية (ساوي)» (click, canvas) and «بعد الضغط (سلمى)» (undo) are success lines too.
    if ((m = key.match(/^(?:في النهاية|بعد الضغط) \((.+)\)$/))) {
      slide.success = { speaker: speakerId(m[1]), text: quoted(rest) };
      continue;
    }
    // «التعليمات (الراوي)»: one more voiced line on the slide.
    if ((m = key.match(/^التعليمات \((.+)\)$/))) {
      slide.lines.push({ speaker: speakerId(m[1]), text: quoted(rest) });
      continue;
    }
    // «المهام (الراوي)» followed by a numbered list: tasks read one at a time (canvas 2.4).
    if ((m = key.match(/^المهام \((.+)\)$/))) {
      slide.tasks = { speaker: speakerId(m[1]), items: [] };
      block = 'tasks';
      continue;
    }
    // «الأزواج»: «مفتاح ← وظيفة / …» — a sort with one card per box (2.1 s6).
    if (key === 'الأزواج') {
      const pairs = rest.replace(/\.$/, '').split(' / ').map((p) => p.split('←').map((x) => x.trim()));
      slide.buckets = pairs.map((p) => p[1]);
      slide.cards = pairs.map((p) => ({ bucket: p[1], items: [p[0]] }));
      continue;
    }
    // «خطوات على الشاشة: (1) «…» (2) «…»»: numbered steps in the panel, each shown with its spoken sentence.
    if (key === 'خطوات على الشاشة') {
      slide.screenSteps = allQuoted(rest);
      continue;
    }
    // «بعد الخطوات (سلمى)»: one more voiced line once the steps are read.
    if ((m = key.match(/^بعد الخطوات \((.+)\)$/))) {
      slide.afterSteps = { speaker: speakerId(m[1]), text: quoted(rest) };
      continue;
    }
    // «قبل التعليمات (سلمى)»: a voiced line before the instruction (kept in document order).
    if ((m = key.match(/^قبل التعليمات \((.+)\)$/))) {
      slide.lines.push({ speaker: speakerId(m[1]), text: quoted(rest) });
      continue;
    }
    // Mid-activity lines: «عند بقاء مفتاحين، ومنهما الإدخال (آدم)», «بعد إتمام مهمتين (ساوي)»,
    // «بعد ترتيب أول بطاقتين (ساوي)», «بعد وضع ثلاث بطاقات (ساوي)».
    if ((m = key.match(/^((?:عند بقاء|بعد إتمام|بعد ترتيب|بعد وضع) .+?) \(([^()]+)\)$/))) {
      slide.progressLine = { when: m[1].trim(), speaker: speakerId(m[2]), text: quoted(rest) };
      continue;
    }
    // «طريقة العرض: الخيارات صور … فقط، بلا كتابة»: icon-only options (names in alt text and feedback).
    if (key === 'طريقة العرض') {
      if (/فقط،? بلا كتابة/.test(rest)) slide.iconOnly = true;
      // 1.3 s6: a button beside each row lights its 1s; the options appear once every row is lit.
      if (/بجانب كل صف زر/.test(rest) && /بعد إضاءة الصفوف كلها/.test(rest)) slide.rowReveal = true;
      continue;
    }
    // 4.3 s3/s4 «التعليمات (ساوي)»: the instruction, said when the slide opens.
    if ((m = key.match(/^التعليمات \((.+)\)$/))) {
      slide.lines.push({ speaker: speakerId(m[1]), text: quoted(rest) });
      continue;
    }
    // 4.3 s3 «الخيارات للإصلاح»: the fixes for the wrong step.
    if (key === 'الخيارات للإصلاح') {
      slide.options = parseOptionsInline(rest);
      continue;
    }
    // 4.3 s4 «التلميحات المتدرجة (من ساوي)»: «أولاً: «…» ثم: «…» ثم: يتلون السهم الخاطئ.»
    if ((m = key.match(/^التلميحات المتدرجة \((?:من )?(.+)\)$/))) {
      slide.hints = allQuoted(rest).map((text) => ({ speaker: speakerId(m[1]), text }));
      continue;
    }
    if (key === 'خطوة على الشاشة') {
      slide.screenStep = quoted(rest);
      continue;
    }
    if ((m = key.match(/^عند الخطأ، تجاوز النجمة \((.+)\)$/))) {
      slide.retryOver = { speaker: speakerId(m[1]), text: quoted(rest) };
      continue;
    }
    if ((m = key.match(/^عند الخطأ، أقل من اللازم \((.+)\)$/))) {
      slide.retry = { speaker: speakerId(m[1]), text: quoted(rest) };
      continue;
    }
    if ((m = key.match(/^عند النجاح والجو مشمس \((.+)\)$/))) {
      slide.successSunny = { speaker: speakerId(m[1]), text: quoted(rest) };
      continue;
    }
    // «عند النجاح (لحظة الاكتشاف)» names a moment, not a speaker: its nested lines are not read yet.
    if (key === 'عند النجاح (لحظة الاكتشاف)') {
      block = 'discovery';
      continue;
    }
    if (((m = key.match(/^عند النجاح \((.+)\)$/) ?? key.match(/^عند نجاح كل مرحلة \((.+)\)$/))) && isSpeaker(m[1])) {
      slide.success = { speaker: speakerId(m[1]), text: quoted(rest) };
      continue;
    }
    if ((m = key.match(/^عند الخطأ \((.+)\)$/))) {
      slide.retry = { speaker: speakerId(m[1]), text: quoted(rest) };
      continue;
    }
    if (key.startsWith('ملاحظة للأهل')) {
      // «ملاحظة للأهل» and further ones with a topic, e.g. «ملاحظة للأهل (لغة الكتابة)» (2.2, PR #13)
      // «(مكتوبة على الشاشة)» says where it is shown, it is not a topic
      const named = key.match(/\((.+)\)/)?.[1] ?? null;
      const topic = named === 'مكتوبة على الشاشة' ? null : named;
      (slide.parentNotes ??= []).push({ topic, text: rest });
      slide.parentNote ??= rest;
      continue;
    }
    if (key === 'ملاحظة للكاتب') {
      // e.g. 3.3 s3: the screen must warn «لا تستخدم هذا المثال نفسه!»
      const warn = allQuoted(rest).find((q) => q.endsWith('!'));
      if (warn) slide.screenWarning = warn;
      continue;
    }
    // ملاحظة للبناء and other notes are for builders only.
  }
  finishSlide();

  for (const l of lessons) {
    if (l.slides.some((s) => s.detective)) {
      l.slides = l.slides.flatMap((s) => {
        if (!s.detective) return [s];
        const { screen, lines, answer } = s.detective;
        const extra = { ...s, name: 'سؤال المحقق', kind: 'info', screen, prompt: quoted(screen) ?? screen.replace(/^«|»\.?$/g, ''), lines, answer, options: [] };
        for (const k of ['detective', 'buckets', 'cards', 'hints', 'success', 'after', 'retry']) delete extra[k];
        return [s, extra];
      });
      l.slides.forEach((s, i) => (s.number = i + 1));
    }
    for (const s of l.slides) {
      if (s.grid) s.grid = gridRows(s.grid);
      if (s.solution) s.solution = gridRows(s.solution);
    }
  }
  return { units, lessons };
}
