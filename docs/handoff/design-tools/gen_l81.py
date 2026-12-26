NOSAVE76 = True
exec(open('/home/claude/tools/gen_l76.py', encoding='utf-8').read())
SLIDES.clear()
import json as _j8, os as _o8
for _k, _v in _j8.load(open('/home/claude/tools/l7_blobs.json')).items():
    B[_k] = _v
    for _d in ('characters', 'props', 'backgrounds'):
        _p = '/home/claude/tasawy-assets/%s/%s.webp' % (_d, _k)
        if _o8.path.exists(_p):
            L[_k] = _p
            if _d != 'backgrounds' and _k not in ASPECT:
                from PIL import Image as _I8
                _w, _h = _I8.open(_p).size; ASPECT[_k] = _w / _h
            break
LESSON.update(num='⁦٨-١⁩', title='ما هي البيانات؟')
T = 'الدرس 8.1 — '
TOTAL = 5
put = _put0
load_hug('hug81')
def mk_page(inner, lit=False):
    return ('<div dir="rtl" style="width:1280px;height:720px;position:relative;overflow:hidden;font-family:Alexandria,sans-serif;color:#262039;background:#3A4A6B">'
            '<img src="%s" alt="" style="position:absolute;inset:-12px;width:1304px;height:744px;object-fit:cover;filter:blur(0.8px)">%s</div>') % (u('bg_l2_market_lit' if lit else 'bg_l2_market_dark'), inner)
def sbub(who, text, cx, cnt):
    return speech(who, text, cx, max(380, min(700, 60 + 13 * len(text) * (1 if len(text) < 40 else .55))), cnt, 24, 96)
def story(i, name, who, cx, text, cnt, shop='shopkeeper_sad'):
    put(i, name, T + 'الشريحة 1', mk_page(topbar(1) + at('prop_crate_bananas', 'صناديق موز كثيرة', 330, 190, feet=24) + at(shop, 'صاحب محل الفاكهة', 560, 340) + at('adam_idle', 'آدم', 840, 350) + at('sawi_point', 'ساوي', 1100, 320) +
        sbub(who, text, cx, cnt) + nextbtn()))
story(1, '1 — قصة الافتتاح: موز كثير', 'صاحب المحل', 560, 'اشتريت موزاً كثيراً، لكن الناس يسألون عن التفاح!', '١ من ٣')
story(2, '1ب — آدم', 'آدم', 840, 'لو كان يعرف ماذا يحب الناس، لاشترى الصحيح.', '٢ من ٣')
story(3, '1ج — ساوي: بيانات', 'ساوي', 1060, 'هو يحتاج بيانات!', '٣ من ٣')
# 2 explain: examples then table
def dcard(t, sub, col, svg):
    return ('<div style="display:flex;align-items:center;gap:12px;background:#fff;border:3px solid %s;border-radius:18px;padding:10px 16px"><span style="width:50px;height:50px;border-radius:50%%;background:%s;display:grid;place-items:center;flex:none"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">%s</svg></span>'
            '<div><b style="display:block;font:800 22px Alexandria;color:%s">%s</b><span style="font:700 20px Alexandria;color:#706781">%s</span></div></div>') % (BORDER, col, svg, INK, t, sub)
EX = '<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;width:100%%">%s</div>' % ''.join([
    dcard('درجة الحرارة اليوم', '٢٨ درجة', '#E5534B', '<path d="M10 14V5a2 2 0 014 0v9a4 4 0 11-4 0z"/>'),
    dcard('عدد خطواتك', '٤٢٠٠ خطوة', '#16A36F', '<path d="M6 20c0-3 1-5 3-5s3 2 3 5M13 12c0-3 1-5 3-5s3 2 3 5"/>'),
    dcard('فاكهتك المفضلة', 'التفاح', '#E08A00', '<circle cx="12" cy="14" r="6"/><path d="M12 8c0-2 1-4 3-4"/>'),
    dcard('طول النبتة كل أسبوع', '١٢ سنتيمتراً', '#6D2EC1', '<path d="M12 21V9M12 13c-4 0-6-2-6-6 4 0 6 2 6 6zM12 15c3 0 5-2 5-5-3 0-5 2-5 5z"/>')])
def tbl(rows, hdr=('الاسم', 'النوع', 'الوزن (كجم)', 'اللون'), hi_rows=(), hi_col=None, extra=None, size=22, rh=43, marks=None):
    th = ''.join('<th style="padding:4px 10px;background:#6D2EC1;color:#fff;font:800 %dpx Alexandria;text-align:center%s">%s</th>' % (size, ';outline:4px solid #FFBE21;outline-offset:-4px' if hi_col == j else '', h) for j, h in enumerate(hdr))
    body = ''
    for i, r in enumerate(rows):
        bg = '#FFF3CF' if i in hi_rows else ('#fff' if i % 2 == 0 else '#F8F6FC')
        body += '<tr style="background:%s;height:%dpx">%s</tr>' % (bg, rh, ''.join('<td style="padding:2px 10px;border:2px solid #EDE6F9;font:700 %dpx Alexandria;color:%s;text-align:center%s">%s</td>' % (size, INK, ';outline:4px solid #FFBE21;outline-offset:-4px;background:#FFF3CF' if hi_col == j else '', c) for j, c in enumerate(r)))
    return '<table style="border-collapse:collapse;width:100%%;border-radius:14px;overflow:hidden"><tr>%s</tr>%s%s</table>' % (th, body, extra or '')
PETS = [('ميمي', 'قطة', '٤', 'رمادي'), ('بوبي', 'كلب', '١٢', 'بني'), ('لولو', 'أرنب', '٢', 'أبيض'), ('ريما', 'قطة', '٥', 'أسود'), ('سلحوف', 'سلحفاة', '١', 'أخضر'), ('رادار', 'كلب', '٨', 'ذهبي')]
mini = tbl([('تفاح', '١٢'), ('موز', '٣'), ('برتقال', '٧')], ('الفاكهة', 'العدد'), size=22, rh=38)
lab = lambda t, c: '<span style="background:%s;color:#fff;border-radius:999px;padding:2px 16px;font:800 18px Alexandria">%s</span>' % (c, t)
put(4, '2 — الشرح: أمثلة على البيانات', T + 'الشريحة 2', explain_h(2, EX, 'البيانات معلومات نسجلها بأرقام أو كلمات لنفهم شيئاً.', '١ من ٢', '81a', pose='sawi_point', alt='ساوي'))
TB = '<div style="width:100%%;display:flex;flex-direction:column;gap:10px"><div style="display:flex;justify-content:space-between">%s%s</div>%s</div>' % (lab('كل عمود صفة نسجلها', '#E08A00'), lab('كل صف شيء أو شخص', '#2B7DE0'), mini)
put(5, '2ب — الشرح: الجدول', T + 'الشريحة 2: الجدول', explain_h(2, TB, 'ونرتبها في جدول: كل صف شيء أو شخص، وكل عمود صفة نسجلها.', '٢ من ٢', '81b', pose='sawi_point', alt='ساوي'))
# 3 table activity
def tpanel(q, body, hint=''):
    return panel('<div style="width:100%%;display:flex;flex-direction:column;gap:10px;justify-content:center">%s%s</div>' % (task2(q), body), right=P_RIGHT, left=P_LEFT, top=P_TOP, height=480) + replay_btn(480)
def chips(labels, states=None):
    states = states or [None] * len(labels)
    f = {None: ('#fff', BORDER, INK), 'no': ('#FDECEC', '#E5534B', '#B3261E'), 'ok': ('#E6F7EF', '#16A36F', '#0E7A55')}
    return '<div style="display:flex;gap:12px;justify-content:center;margin-top:4px">%s</div>' % ''.join('<span style="min-width:120px;text-align:center;background:%s;border:3px solid %s;border-radius:16px;padding:6px 18px;font:800 22px Alexandria;color:%s;box-shadow:0 4px 0 %s">%s</span>' % (f[s][0], f[s][1], f[s][2], f[s][1], t) for t, s in zip(labels, states))
SC = at('sawi_point_editor', 'ساوي يشير إلى الجدول', COL_CX, 320)
Q1 = 'من الأثقل؟ اضغط اسمه.'
put(6, '3 — نشاط: من الأثقل؟', T + 'الشريحة 3', pg7(3, tpanel(Q1, tbl(PETS, hi_col=2) + chips(['ميمي', 'بوبي', 'لولو', 'رادار'])) + SC, False), False)
put(7, '3ب — حاول مرة أخرى', T + 'الشريحة 3: حاول مرة أخرى', pg7(3, tpanel(Q1, tbl(PETS, hi_col=2) + chips(['ميمي', 'بوبي', 'لولو', 'رادار'], [None, None, 'no', None])) + plate('sawi_encourage', 'ساوي يشجّع') + colfb('no', 'جرّب مرة أخرى', 'انظر إلى عمود الوزن، وابحث عن أكبر رقم.'), False), False)
put(8, '3ج — إجابة صحيحة', T + 'الشريحة 3: إجابة صحيحة', pg7(3, tpanel(Q1, tbl(PETS, hi_col=2, hi_rows=(1,)) + chips(['ميمي', 'بوبي', 'لولو', 'رادار'], [None, 'ok', None, None])) + at('sawi_celebrate', 'ساوي يحتفل', COL_CX, H_SAWI) + colfb('ok', 'إجابة صحيحة!', 'بوبي الكلب، ووزنه ١٢ كجم.'), True))
Q2 = 'كم قطة في الجدول؟'
put(9, '3د — كم قطة؟', T + 'الشريحة 3: السؤال الثاني', pg7(3, tpanel(Q2, tbl(PETS, hi_col=1) + chips(['١', '٢', '٣', '٤'])) + SC, False), False)
Q3 = 'ما لون الأرنب؟'
put(10, '3هـ — ما لون الأرنب؟', T + 'الشريحة 3: السؤال الثالث', pg7(3, tpanel(Q3, tbl(PETS, hi_rows=(2,)) + chips(['رمادي', 'أبيض', 'بني', 'أخضر'])) + SC, False), False)
NEWR = '<tr style="height:40px;background:#fff">%s</tr>'
Q4 = 'أضف صفاً لحيوان من اختيارك.'
cell_e = '<td style="border:3px dashed #6D2EC1;background:#F3EBFF;height:34px"></td>'
put(11, '3و — المهمة: أضف صفاً', T + 'الشريحة 3: المهمة', pg7(3, tpanel(Q4, tbl(PETS, extra=NEWR % (cell_e * 4), rh=42, size=21)) + SC, False), False)
cell_f = lambda t: '<td style="border:3px solid #16A36F;background:#E6F7EF;font:800 20px Alexandria;color:#0E7A55;text-align:center">%s</td>' % t
put(12, '3ز — نجاح: الجدول يجيب بسرعة', T + 'الشريحة 3: نجاح', pg7(3, tpanel(Q4, tbl(PETS, extra=NEWR % ''.join(cell_f(t) for t in ('جوجو', 'ببغاء', '١', 'أخضر')), rh=42, size=21)) + at('salma_celebrate', 'سلمى تحتفل', COL_CX, H_KID) + colfb('ok', 'أحسنت!', 'الجدول يجيب عن أسئلة كثيرة بسرعة!'), True))
# 4 quick quiz
quiz_set(13, '4', 'في جدول الحيوانات، ماذا يمثل عمود «الوزن»؟', ['صفة نسجلها لكل حيوان', 'حيواناً واحداً', 'عدد الحيوانات'], 0, 1, 'صحيح! العمود صفة، والصف حيوان.', 'الصف يمثل حيواناً واحداً، والعمود صفة نسجلها لكل الحيوانات.', 440)
# 5 closing
close81 = close61.replace('الآن نعرف كيف نصف الخطأ!', 'الآن نعرف ما هي البيانات!').replace('في الدرس القادم نتعلم كيف نجده بالضبط.', 'في الدرس القادم نجمع بياناتنا بأنفسنا!').replace('نجمة الدرس الأول', 'نجمة الدرس الأول')
put(16, '5 — الختام', T + 'الشريحة 5', mk_page(topbar(5) + close81.replace('right:404px', 'right:404px') + at('sawi_balloons', 'ساوي يحمل بالونات', COL_CX, H_SAWI) +
    bubble('ساوي', 'في الدرس القادم نجمع بياناتنا بأنفسنا!', P_TOP, COL_RIGHT, COL_W, 160, '١ من ١', 20) + btns, True), True)
if __name__ == '__main__' and not globals().get('NOSAVE81'):
    import sys
    for i, name, title, body, done in SLIDES: save('L81-%02d' % i, name, body)
    print('saved', len(SLIDES))
