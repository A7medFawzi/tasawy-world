/**
 * The comparison page (compare-report/index.html): every slide next to its board, with the
 * difference percentage. Arabic, RTL, Tasawy palette. Reads rows produced by compare-boards.mjs.
 */
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export function comparePage(rows, { date, commit } = {}) {
  const data = JSON.stringify(rows).replace(/</g, '\\u003c');
  return `<title>مقارنة الشرائح باللوحات</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Alexandria:wght@400;600;700&display=swap" rel="stylesheet">
<style>
/* VOICE work: a review sheet the founder scans slide by slide
   IDEA a print proof sheet: our render beside the approved board, with a red-ink diff
   PICTURE strip of bars, one per slide, height = difference; tap a bar to jump to that slide
   COLOUR cream ground, deep purple ink, purple lead, gold/retry-red for flags
   TYPE Alexandria throughout
   LAYOUT title + figures + strip across the top; then one card per slide, two images side by side (stacked on phones) */
:root{color-scheme:light dark;--bg:light-dark(#F8F6FC,#130a2e);--card:light-dark(#fff,#1d1240);--ink:light-dark(#262039,#efeaf9);--deep:light-dark(#240F60,#d9ccf7);--muted:light-dark(#706781,#b3a9c8);--line:light-dark(#DCD1EE,#3a2c63);--purple:light-dark(#6D2EC1,#a77cf0);--ok:light-dark(#0E7A55,#5fd3a5);--okbg:light-dark(#E6F7EF,#123a2c);--mid:light-dark(#8a5a00,#ffd36a);--midbg:light-dark(#FFF4D6,#3a2f10);--bad:light-dark(#B3261E,#ff8a82);--badbg:light-dark(#FDECEC,#3d1717)}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}
body{background:var(--bg);color:var(--ink);font:16px/1.6 Alexandria,system-ui,sans-serif;margin:0;overflow-x:clip}
.band{padding-block:28px;padding-left:max(4vw,16px,env(safe-area-inset-left,0px));padding-right:max(4vw,16px,env(safe-area-inset-right,0px))}
.wrap{max-width:1400px;margin-inline:auto}
h1{font-size:clamp(28px,4vw,44px);line-height:1.15;color:var(--deep);margin:0 0 6px}
.sub{color:var(--muted);margin:0 0 20px;font-size:15px}
.figs{display:grid;grid-template-columns:repeat(auto-fit,minmax(9em,1fr));gap:12px;margin-bottom:22px}
.fig{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px 16px}
.fig b{display:block;font-size:30px;color:var(--deep);line-height:1.2;font-variant-numeric:tabular-nums}
.fig span{font-size:13px;color:var(--muted)}
.strip{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px 14px 8px;overflow-x:auto}
.bars{display:flex;align-items:flex-end;gap:3px;height:150px;min-width:640px;border-bottom:1px solid var(--line)}
.bars a{flex:1;border-radius:3px 3px 0 0;min-height:3px;display:block}
.bars a:hover,.bars a:focus-visible{outline:2px solid var(--deep);outline-offset:1px}
.bars .gap{flex:0 0 10px;background:none}
.legend{display:flex;flex-wrap:wrap;gap:16px;font-size:13px;color:var(--muted);padding-top:8px}
.legend i{display:inline-block;width:12px;height:12px;border-radius:3px;margin-inline-end:6px;vertical-align:-1px}
.t-ok{background:var(--ok)}.t-mid{background:var(--mid)}.t-bad{background:var(--bad)}
.tools{display:flex;flex-wrap:wrap;gap:8px;margin:24px 0 8px;align-items:center}
.tools button{font:inherit;font-size:14px;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:999px;padding:8px 16px;min-height:40px;cursor:pointer}
.tools button[aria-pressed=true]{background:var(--purple);border-color:var(--purple);color:#fff}
.tools .sep{width:1px;height:28px;background:var(--line);margin-inline:6px}
.lesson-h{font-size:22px;color:var(--deep);margin:28px 0 10px}
.card{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:14px;margin-bottom:16px;scroll-margin-top:16px}
.head{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;margin-bottom:10px}
.head h3{margin:0;font-size:17px;color:var(--deep)}
.pill{font-size:13px;border-radius:999px;padding:2px 10px;white-space:nowrap;font-variant-numeric:tabular-nums}
.p-ok{background:var(--okbg);color:var(--ok)}.p-mid{background:var(--midbg);color:var(--mid)}.p-bad{background:var(--badbg);color:var(--bad)}
.meta{font-size:13px;color:var(--muted)}
.err{font-size:13px;color:var(--bad)}
.pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
figure{margin:0}
figure img{width:100%;aspect-ratio:16/9;display:block;border-radius:8px;border:1px solid var(--line);background:#ddd}
figcaption{font-size:13px;color:var(--muted);margin-top:4px;display:flex;justify-content:space-between;gap:8px}
figcaption button{font:inherit;font-size:13px;border:0;background:none;color:var(--purple);cursor:pointer;padding:0;text-decoration:underline}
.note{font-size:13px;color:var(--muted);max-width:70ch}
.grp{font-size:12px;border-radius:999px;padding:2px 10px;white-space:nowrap}
.g-fix{background:var(--badbg);color:var(--bad)}.g-accepted{background:var(--okbg);color:var(--ok)}
.change{font-size:14px;color:var(--ink);background:var(--okbg);border-radius:8px;padding:6px 10px;margin:0 0 10px}
.change b,.reason b{font-weight:700}
td.why{min-width:18em}
.reason{font-size:14px;color:var(--ink);background:var(--midbg);border-radius:8px;padding:6px 10px;margin:0 0 10px}
.lines{font-size:13px;color:var(--muted);margin:0 0 10px;display:grid;gap:2px}
.lines b{color:var(--ink);font-weight:600}
.warn{color:var(--bad)}
h2.sec{font-size:22px;color:var(--deep);margin:28px 0 6px}
.scroll{overflow-x:auto;background:var(--card);border:1px solid var(--line);border-radius:14px}
table{border-collapse:collapse;width:100%;font-size:14px}
th,td{padding:8px 12px;text-align:start;border-bottom:1px solid var(--line);vertical-align:top}
th{color:var(--muted);font-weight:600;font-size:13px}
td.n{white-space:nowrap;font-variant-numeric:tabular-nums}
td a{color:var(--purple)}
@media(max-width:700px){.pair{grid-template-columns:minmax(0,1fr)}}
</style>
<div class="band" dir="rtl" lang="ar"><div class="wrap">
  <h1>مقارنة الشرائح باللوحات</h1>
  <p class="sub" id="sub"></p>
  <div class="figs" id="figs"></div>
  <div class="strip"><div class="bars" id="bars" role="list" aria-label="نسبة الاختلاف لكل شريحة"></div>
    <div class="legend"><span><i class="t-ok"></i>قريبة من اللوحة (أقل من 8٪)</span><span><i class="t-mid"></i>تحتاج نظرة (8–14٪)</span><span><i class="t-bad"></i>اختلاف واضح (أكثر من 14٪)</span></div>
  </div>
  <p class="note">نسبة الاختلاف = نسبة النقاط التي يختلف لونها بوضوح بين الصورتين (بعد تصغيرهما ونعومة خفيفة). الخلفية والشخصيات متطابقة غالبًا، فأي رقم كبير يعني أن عنصرًا تحرّك أو تغيّر شكله أو حجمه. «خريطة الاختلاف» تلوّن الفروق بالأحمر.</p>
  <section id="groups"></section>
  <section id="mm"></section>
  <div class="tools" id="tools"></div>
  <div id="list"></div>
</div></div>
<script>
{
const rows = ${data};
const date = ${JSON.stringify(esc(date || ''))}, commit = ${JSON.stringify(esc(commit || ''))};
const e = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const tone = (d) => d == null ? 'bad' : d < 8 ? 'ok' : d <= 14 ? 'mid' : 'bad';
const num = (d) => d == null ? '—' : d.toLocaleString('ar-EG', {maximumFractionDigits: 1}) + '٪';
const lessonNo = (id) => id.split('-').pop();
const slideNo = (id) => Number(id.slice(1)).toLocaleString('ar-EG');
const units = [...new Set(rows.map(r => r.lesson.split('-')[1]))];
let unit = 'all', order = 'seq';
const withDiff = rows.filter(r => r.diff != null);
const sorted = withDiff.map(r => r.diff).sort((a,b) => a-b);
const median = sorted.length ? sorted[Math.floor(sorted.length/2)] : null;
document.getElementById('sub').textContent = 'كل شريحة في حالتها النهائية بمقاس 1280×720 بجانب لوحتها' + (date ? ' · ' + date : '') + (commit ? ' · ' + commit : '');
document.getElementById('figs').innerHTML = [
  [rows.length.toLocaleString('ar-EG'), 'شريحة'],
  [num(median), 'متوسط الاختلاف (الوسيط)'],
  [rows.filter(r => tone(r.diff) === 'ok').length.toLocaleString('ar-EG'), 'قريبة من اللوحة'],
  [rows.filter(r => tone(r.diff) === 'mid').length.toLocaleString('ar-EG'), 'تحتاج نظرة'],
  [rows.filter(r => tone(r.diff) === 'bad').length.toLocaleString('ar-EG'), 'اختلاف واضح'],
].map(([b, s]) => '<div class="fig"><b>' + b + '</b><span>' + s + '</span></div>').join('');
const max = Math.max(20, ...withDiff.map(r => r.diff));
const key = (r) => r.board || (r.lesson + '-' + r.slide);
let prev = null;
document.getElementById('bars').innerHTML = rows.map(r => {
  const gap = prev && prev !== r.lesson ? '<span class="gap"></span>' : ''; prev = r.lesson;
  const h = r.diff == null ? 100 : Math.max(2, r.diff / max * 100);
  return gap + '<a role="listitem" href="#s-' + e(key(r)) + '" class="t-' + tone(r.diff) + '" style="height:' + h + '%" title="' + e(lessonNo(r.lesson) + ' · ' + r.slide + ' · ' + (r.board || '') + ' · ' + num(r.diff)) + '" aria-label="' + e('الدرس ' + lessonNo(r.lesson) + ' الشريحة ' + slideNo(r.slide) + ': ' + num(r.diff)) + '"></a>';
}).join('');
function tools() {
  const b = (k, v, label, cur) => '<button type="button" data-k="' + k + '" data-v="' + v + '" aria-pressed="' + (cur === v) + '">' + label + '</button>';
  document.getElementById('tools').innerHTML = b('unit', 'all', 'كل الوحدات', unit) + units.map(u => b('unit', u, 'الوحدة ' + Number(u.slice(1)).toLocaleString('ar-EG'), unit)).join('') + '<span class="sep"></span>' + b('order', 'seq', 'بالترتيب', order) + b('order', 'diff', 'الأكبر اختلافًا أولًا', order);
}
function list() {
  let rs = rows.filter(r => unit === 'all' || r.lesson.split('-')[1] === unit);
  if (order === 'diff') rs = [...rs].sort((a, b) => (b.diff ?? 999) - (a.diff ?? 999));
  let last = null, html = '';
  for (const r of rs) {
    if (order === 'seq' && r.lesson !== last) { html += '<h2 class="lesson-h">الدرس ' + e(lessonNo(r.lesson)) + ': ' + e(r.title) + '</h2>'; last = r.lesson; }
    html += '<article class="card" id="s-' + e(key(r)) + '"><div class="head"><h3>' + (order === 'diff' ? 'الدرس ' + e(lessonNo(r.lesson)) + ' · ' : '') + 'الشريحة ' + slideNo(r.slide) + '</h3>' +
      '<span class="pill p-' + tone(r.diff) + '">' + num(r.diff) + '</span>' +
      '<span class="meta">' + e(r.board || 'بلا لوحة') + ' · ' + e(r.template) + (r.state ? ' · ' + e(r.state) : '') + '</span>' +
      (r.group ? '<span class="grp g-' + e(r.group) + '">' + (r.group === 'fix' ? 'للإصلاح' : 'مقبول') + '</span>' : '') +
      (r.error ? '<span class="err">' + e(r.error) + '</span>' : '') + '</div>' +
      (r.reason ? '<p class="reason"><b>' + (r.group === 'fix' ? 'الفرق: ' : r.group === 'accepted' ? 'سبب القبول: ' : '') + '</b>' + e(r.reason) + '</p>' : '') +
      (r.change ? '<p class="change"><b>ما تغيّر: </b>' + e(r.change) + '</p>' : '') +
      (r.boardLine ? '<div class="lines"><span>اللوحة: <b>' + e(r.boardLine.speaker || '') + '</b>' + (r.boardLine.m ? ' (' + r.boardLine.n.toLocaleString('ar-EG') + ' من ' + r.boardLine.m.toLocaleString('ar-EG') + ')' : '') + ': ' + e(r.boardLine.text) + '</span>' +
        (r.appLine ? '<span' + (r.appLine.score < 0.6 ? ' class="warn"' : '') + '>المنصة: (' + r.appLine.k.toLocaleString('ar-EG') + ' من ' + r.appLine.total.toLocaleString('ar-EG') + '): ' + e(r.appLine.text) + '</span>' : '') + '</div>' : '') +
      '<div class="pair"><figure><img loading="lazy" src="' + e(r.app || '') + '" data-app="' + e(r.app || '') + '" data-diff="' + e(r.diffImg || '') + '" alt="الشريحة في المنصة"><figcaption><span>المنصة</span>' + (r.diffImg ? '<button type="button" data-swap>خريطة الاختلاف</button>' : '') + '</figcaption></figure>' +
      '<figure><img loading="lazy" src="' + e(r.boardImg || '') + '" alt="اللوحة"><figcaption><span>اللوحة ' + e(r.board || '') + '</span></figcaption></figure></div></article>';
  }
  document.getElementById('list').innerHTML = html;
}
document.addEventListener('click', (ev) => {
  const t = ev.target.closest('button');
  if (!t) return;
  if (t.dataset.k === 'unit') { unit = t.dataset.v; tools(); list(); }
  else if (t.dataset.k === 'order') { order = t.dataset.v; tools(); list(); }
  else if ('swap' in t.dataset) {
    const img = t.closest('figure').querySelector('img');
    const onDiff = img.getAttribute('src') === img.dataset.diff;
    img.src = onDiff ? img.dataset.app : img.dataset.diff;
    t.textContent = onDiff ? 'خريطة الاختلاف' : 'صورة المنصة';
    t.closest('figcaption').firstChild.textContent = onDiff ? 'المنصة' : 'الاختلاف بالأحمر';
  }
});
function mismatches() {
  const rs = rows.filter(r => r.boardLine && r.boardLine.m && r.appLine && r.boardLine.m !== r.appLine.total);
  const moved = rows.filter(r => r.listedSlide && r.listedSlide !== r.slide);
  let h = '<h2 class="sec">عدد جمل الفقاعة: اللوحة والمنصة</h2><p class="note">في ' + rs.length.toLocaleString('ar-EG') + ' لوحة لا يطابق «ن من م» في اللوحة عدد الفقاعات في المنصة. العمود الأخير يبيّن عدد أسطر الشريحة في مستند النصوص. لم أدمج ولم أقسم أي شريحة.</p>';
  h += '<div class="scroll"><table><thead><tr><th>اللوحة</th><th>الشريحة</th><th>اللوحة</th><th>المنصة</th><th>أسطر النص</th><th>الجملة في اللوحة</th></tr></thead><tbody>' +
    rs.map(r => '<tr><td class="n"><a href="#s-' + e(r.board) + '">' + e(r.board) + '</a></td><td class="n">' + e(lessonNo(r.lesson)) + ' · ' + slideNo(r.slide) + '</td><td class="n">' + (r.boardLine.n || '').toLocaleString('ar-EG') + ' من ' + r.boardLine.m.toLocaleString('ar-EG') + '</td><td class="n">' + r.appLine.total.toLocaleString('ar-EG') + '</td><td class="n">' + (r.scriptLines ?? 0).toLocaleString('ar-EG') + '</td><td>' + e(r.boardLine.text) + '</td></tr>').join('') +
    '</tbody></table></div>';
  if (moved.length) h += '<p class="note warn">لوحات نُسبت لشريحة غير المسجّلة لها (بالمحتوى): ' + moved.map(r => e(r.board) + ' → ' + e(r.slide) + ' (كانت ' + e(r.listedSlide) + ')').join('، ') + '</p>';
  document.getElementById('mm').innerHTML = h;
}
function groups() {
  // Slides over 10%: «للإصلاح» first (with what changed), then «مقبول» (a decision explains the difference).
  const over = rows.filter(r => r.diff != null && r.diff > 10);
  const fix = rows.filter(r => r.group === 'fix');
  const ok = over.filter(r => r.group !== 'fix');
  const table = (rs, cols) => '<div class="scroll"><table><thead><tr><th>اللوحة</th><th>الشريحة</th><th>الاختلاف</th>' + cols.map(c => '<th>' + c[0] + '</th>').join('') + '</tr></thead><tbody>' +
    rs.map(r => '<tr><td class="n"><a href="#s-' + e(r.board) + '">' + e(r.board) + '</a></td><td class="n">' + e(lessonNo(r.lesson)) + ' · ' + slideNo(r.slide) + '</td><td class="n"><span class="pill p-' + tone(r.diff) + '">' + num(r.diff) + '</span></td>' + cols.map(c => '<td class="why">' + e(c[1](r) || '—') + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
  let h = '<h2 class="sec">للإصلاح: فروق القالب أو التخطيط أو اللون أو الأيقونة أو الحالة</h2><p class="note">' + fix.length.toLocaleString('ar-EG') + ' لوحة. لكل واحدة: الفرق الذي ظهر في المقارنة السابقة، وما تغيّر في هذه النسخة، والنسبة بعد التغيير.</p>' +
    table(fix, [['الفرق', r => r.reason], ['ما تغيّر', r => r.change]]);
  h += '<h2 class="sec">مقبول: الفرق ناتج عن قرار</h2><p class="note">' + ok.length.toLocaleString('ar-EG') + ' لوحة فوق ١٠٪، والفرق فيها مقصود (مثل ساوي في دائرته لأن جملة المستند أطول من نص اللوحة القصير، أو جملة مقسومة تظهر جزءًا «ن من م»).</p>' +
    table(ok, [['السبب', r => r.reason]]);
  document.getElementById('groups').innerHTML = h;
}
groups(); mismatches(); tools(); list();
}
</script>
`;
}
