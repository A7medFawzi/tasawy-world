exec(open('/home/claude/tools/gen_l7c.py', encoding='utf-8').read())
LESSON.update(num='⁦٧-٢⁩', title='العناوين والفقرات (HTML)')
T = 'الدرس 7.2 — '
TOTAL = 8
HEADTXT = 'مرحباً بكم في مكتبة المدينة'
PTXT = 'عندنا كتب عن الفضاء والحيوانات والقصص.'
# 1 story
put(1, '1 — قصة الافتتاح: أول شاشة', T + 'الشريحة 1', lib_page(topbar(1) + at('adam_point', 'آدم', 520, 350) + at('sawi_point', 'ساوي', 840, 320) +
    speech('آدم', 'أول شاشة يجب أن تقول: مرحباً بكم في مكتبة المدينة.', 520, 520, '١ من ٢', 26, 96) + nextbtn()))
# ---------- 7.2 v2 ----------
CODE2 = [tg('h1') + tx(HEADTXT) + cl('h1'), tg('p') + tx(PTXT) + cl('p')]
import json as _j7, os as _o7
_hf72 = '/home/claude/tools/hug72.json'
if _o7.path.exists(_hf72) and not _o7.environ.get('HUGAUTO'): HUG.update(_j7.load(open(_hf72)))
BLUE, PURP, PINK = '#2B7DE0', '#7B3FD1', '#E0529C'
def seg(code, label, col, sub='', dim=False):
    return ('<div style="display:flex;flex-direction:column;align-items:center;gap:8px;flex:none;opacity:%s"><div dir="ltr" style="font:600 30px/1.5 %s;white-space:nowrap">%s</div>'
            '<div style="height:8px;align-self:stretch;border-radius:4px;background:%s"></div>%s</div>') % (
        '.3' if dim else '1', MONO, code, col,
        ('<span style="background:%s;color:#fff;border-radius:14px;padding:2px 12px;font:800 18px/1.35 Alexandria;text-align:center">%s%s</span>' % (col, label, ('<br><small style="font:700 15px Alexandria">%s</small>' % sub) if sub else '')) if label else '<span style="height:30px"></span>')
def segrow(*segs): return '<div dir="ltr" style="display:flex;align-items:flex-start;justify-content:center;gap:0">%s</div>' % ''.join(segs)
mark2a = '<div style="display:flex;flex-direction:column;gap:26px;align-items:center">%s%s</div>' % (
    segrow(seg(tg('h1'), 'وسم البداية', BLUE), seg(tx(HEADTXT), 'النص', PURP), seg(cl('h1'), 'وسم النهاية', PINK, 'فيه شرطة مائلة /')),
    segrow(seg(tg('p'), '', BLUE, dim=True), seg(tx(PTXT), '', PURP, dim=True), seg(cl('p'), '', PINK, dim=True)))
put(2, '2 — الشرح: الوسوم (البداية والنهاية)', T + 'الشريحة 2', explain_h(2, mark2a, 'الوسم كلمة بين قوسين، مثل h1 أو p. ومعظم الوسوم لها بداية ونهاية، والنهاية فيها شرطة مائلة.', '١ من ٣', '72a', pose='sawi_point_editor', alt='ساوي يشير إلى الكود'))
def pair(code, shown, col, label):
    return ('<div dir="ltr" style="display:flex;align-items:center;gap:16px"><div style="width:430px;flex:none;background:#fff;border:3px solid %s;border-radius:18px;padding:12px 16px;font:600 22px/1.6 %s;text-align:left">%s</div>'
            '<span style="flex:none">%s</span><div dir="rtl" style="flex:1;position:relative;border:3px dashed %s;border-radius:16px;padding:22px 16px 10px;background:#fff">'
            '<span style="position:absolute;top:-17px;inset-inline-start:12px;background:%s;color:#fff;border-radius:999px;padding:2px 14px;font:800 18px Alexandria"><span dir="ltr">%s</span></span>%s</div></div>') % (
        BORDER, MONO, code, icon('next', ORG, 34).replace('<svg ', '<svg style="transform:scaleX(-1)" '), col, col, label[0], shown)
mark2b = '<div style="display:flex;flex-direction:column;gap:30px;width:100%%">%s%s</div>' % (
    pair(tg('h1') + tx(HEADTXT) + cl('h1'), H1('مرحباً بكم في مكتبة المدينة').replace('36px', '27px').replace('margin:0 0 10px', 'margin:0'), BLUE, ('h1 = عنوان كبير',)).replace('<span dir="ltr">h1 = عنوان كبير</span>', '<span dir="rtl"><span dir="ltr">h1</span> = عنوان كبير</span>'),
    pair(tg('p') + tx(PTXT) + cl('p'), PP(PTXT).replace('23px', '22px').replace('margin:0 0 10px', 'margin:0'), PURP, ('p = فقرة',)).replace('<span dir="ltr">p = فقرة</span>', '<span dir="rtl"><span dir="ltr">p</span> = فقرة</span>'))
put(3, '2ب — الشرح: h1 وp', T + 'الشريحة 2: h1 وp', explain_h(2, mark2b, 'الوسم h1 عنوان كبير، والوسم p فقرة.', '٢ من ٣', '72b', pose='sawi_point_editor', alt='ساوي يشير إلى الكود'))
def browser(inner, w=None):
    return ('<div dir="rtl" style="%sbackground:#fff;border:3px solid %s;border-radius:18px;overflow:hidden"><div dir="ltr" style="display:flex;align-items:center;gap:6px;background:#EDE6F9;padding:6px 12px">'
            '<i style="width:10px;height:10px;border-radius:50%%;background:#E5534B"></i><i style="width:10px;height:10px;border-radius:50%%;background:#FFBE21"></i><i style="width:10px;height:10px;border-radius:50%%;background:#16A36F"></i>'
            '<span style="margin-inline-start:10px;background:#fff;border-radius:999px;padding:1px 14px;font:600 15px %s;color:#706781">www.library.example</span></div><div style="padding:14px 20px">%s</div></div>') % ('width:%dpx;' % w if w else 'flex:1;', BORDER, MONO, inner)
def codebox(inner, label, col=BORDER):
    return '<div style="flex:1;display:flex;flex-direction:column;gap:6px"><span style="font:800 18px Alexandria;color:%s">%s</span><div dir="ltr" style="background:#fff;border:3px solid %s;border-radius:18px;padding:14px 18px;font:600 24px/1.7 %s;text-align:left">%s</div></div>' % (MUTED, label, col, MONO, inner)
mark2c = '<div style="display:flex;gap:18px;width:100%%;align-items:center">%s<span style="flex:none">%s</span><div style="flex:1;display:flex;flex-direction:column;gap:6px"><span style="font:800 18px Alexandria;color:#0E7A55">ما يراه الزائر</span>%s</div></div>' % (
    codebox(tg('h1') + tx('مرحباً بكم') + cl('h1') + '<br>' + tg('p') + tx('عندنا كتب...') + cl('p'), 'ما تكتبه'),
    icon('next', ORG, 40).replace('<svg ', '<svg style="transform:scaleX(-1)" '),
    browser(H1('مرحباً بكم').replace('36px', '30px') + PP('عندنا كتب...').replace('23px', '21px')))
put(4, '2ج — الشرح: الوسوم لا تظهر', T + 'الشريحة 2: الوسوم لا تظهر', explain_h(2, mark2c, 'والوسوم نفسها لا تظهر في الصفحة، فهي تعليمات للمتصفح.', '٣ من ٣', '72c', pose='sawi_point_editor', alt='ساوي يشير إلى الكود'))
# 3 code activity: h1 + p
DL = ('<span style="display:inline-flex;align-items:center;gap:8px;background:#6D2EC1;border-radius:999px;padding:0 16px;height:34px;box-shadow:0 4px 0 #4A1B8F;font:800 17px Alexandria;color:#fff;flex:none">'
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"/></svg>نزّل صفحتي</span>')
LIVE = '<span style="display:inline-flex;align-items:center;gap:6px;background:#fff;border-radius:999px;padding:0 10px;font:800 15px Alexandria;color:#0E7A55"><i style="width:9px;height:9px;border-radius:50%;background:#16A36F;box-shadow:0 0 0 4px #BDEBD6"></i>معاينة حيّة</span>'
def cpane(lines, glow=None, err=None, sel=None):
    rows = ''
    for i, ln in enumerate(lines, 1):
        bg = 'background:#FFF3CF;' if glow and i in glow else ('background:#FDECEC;' if err and i in err else '')
        rows += ('<div style="display:flex;align-items:baseline;gap:12px;%spadding:0 8px;border-radius:8px"><span style="width:20px;text-align:left;color:#706781;font:500 17px %s;direction:ltr;flex:none">%d</span>'
                 '<div dir="ltr" style="font:500 22px/1.6 %s;white-space:pre-wrap;word-break:break-word;text-align:left;flex:1">%s</div></div>') % (bg, MONO, i, MONO, ln)
    return ('<div style="flex:1.2;min-width:0;display:flex;flex-direction:column;background:#fff;border:3px solid %s;border-radius:18px;overflow:hidden"><div dir="ltr" style="background:#EDE6F9;padding:5px 12px 9px 16px;font:800 17px Alexandria;color:%s;display:flex;justify-content:space-between;align-items:center"><span style="display:flex;align-items:center;gap:10px"><span>index.html</span>%s</span><span dir="rtl">الكود</span></div>'
            '<div style="padding:8px 6px;display:flex;flex-direction:column;flex:1;min-height:0;overflow-y:auto">%s</div></div>') % (BORDER, INK, DL, rows)
def ppane(inner):
    return ('<div style="flex:1;min-width:0;display:flex;flex-direction:column;background:#fff;border:3px solid %s;border-radius:18px;overflow:hidden"><div style="background:#E6F7EF;padding:4px 16px;font:800 17px Alexandria;color:#0E7A55;display:flex;justify-content:space-between;align-items:center"><span>النتيجة</span>%s</div>'
            '<div dir="rtl" style="padding:12px 22px;flex:1;min-height:0;overflow-y:auto">%s</div></div>') % (BORDER, LIVE, inner)
def editor72(n, task_html, code_html, prev_html, strip_html=''):
    ok = 'background:#E6F7EF' in strip_html[:120]
    head = task_html
    inner = head + '<div style="display:flex;gap:14px;flex:1;min-height:0">%s%s</div>' % (code_html, prev_html) + (strip_html or '<div style="height:56px;flex:none"></div>')
    body = panel(inner, right=40, left=40, top=110, height=480).replace('padding:30px 36px;', 'padding:16px 20px;').replace('gap:18px', 'gap:12px')
    return page2(topbar(n) + body + (nextbtn() if ok else dis), False)
T3 = task('غيّر العنوان إلى: مرحباً بكم في مكتبة المدينة. ثم أضف فقرة تقول ماذا في المكتبة.')
WH = 'اكتب العنوان هنا'
SELW = '<span style="background:#D9C8F5;border-radius:4px">%s</span>' % WH
put(5, '3 — نشاط: العنوان والفقرة (الكود الابتدائي)', T + 'الشريحة 3', editor72(3, T3, cpane([tg('h1') + SELW + cl('h1')]), ppane(H1(WH))), False)
put(6, '3ب — العنوان تغيّر والفقرة ناقصة (تلميح)', T + 'الشريحة 3: الفقرة ناقصة', editor72(3, T3, cpane([tg('h1') + tx(HEADTXT) + cl('h1')]), ppane(H1(HEADTXT)),
    strip('hint', 'أضف سطراً جديداً يبدأ بوسم الفقرة p، وأنهِه بوسم النهاية.')), False)
put(7, '3ج — نجاح: h1 وp', T + 'الشريحة 3: نجاح', editor72(3, T3, cpane(CODE2, glow=[1, 2]), ppane(H1(HEADTXT) + PP(PTXT)), strip('ok', 'كتبت أول صفحة ويب!')), True)
# wall screen with magnified callout
def lens(inner_page):
    return ('<div style="position:absolute;left:56px;top:138px;width:460px;background:#fff;border:5px solid #FFBE21;border-radius:26px;padding:12px;box-shadow:0 10px 0 #E0A200,0 22px 40px rgba(36,15,96,.3)">'
            '<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;font:800 19px Alexandria;color:#240F60"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#240F60" stroke-width="2.6" stroke-linecap="round"><circle cx="10" cy="10" r="6.5"/><path d="M15 15l6 6"/></svg>شاشة المكتبة</div>%s</div>') % browser(inner_page).replace('flex:1;', '')
put(8, '3د — نجاح: تضيء أول شاشة في المكتبة', T + 'الشريحة 3: الشاشة تضيء', lib_page(topbar(3) + lens(H1(HEADTXT).replace('36px', '27px') + PP(PTXT).replace('23px', '20px')) + at('salma_celebrate', 'سلمى تحتفل', 780, 350) +
    speech('سلمى', 'كتبنا أول صفحة ويب!', 780, 400, None, 28, 96) + nextbtn(), True), True)
# 4 explain lists
def lcode(bgs, fs=26):
    rows = [tg('ul'), '&nbsp;&nbsp;' + tg('li') + tx('كتب الفضاء') + cl('li'), '&nbsp;&nbsp;' + tg('li') + tx('كتب الحيوانات') + cl('li'), cl('ul')]
    return ''.join('<div dir="ltr" style="font:600 %dpx/1.7 %s;text-align:left;background:%s;border-radius:8px;padding:0 10px">%s</div>' % (fs, MONO, bgs[i], r) for i, r in enumerate(rows))
LI1, LI2 = '#DDEBFF', '#FFE3F0'
list_expl = ('<div style="display:flex;gap:18px;width:100%%;align-items:center"><div style="flex:1.1;background:#fff;border:3px solid %s;border-radius:18px;padding:12px 12px">%s</div><span style="flex:none">%s</span>'
             '<div style="flex:1">%s</div></div>') % (BORDER, lcode(['#F3ECFF', LI1, LI2, '#F3ECFF']), icon('next', ORG, 36).replace('<svg ', '<svg style="transform:scaleX(-1)" '),
    browser('<div style="border:3px dashed #6D2EC1;border-radius:14px;padding:4px 8px"><div style="background:%s;border-radius:8px;padding:2px 12px;font:600 23px/1.8 Alexandria">•&nbsp; كتب الفضاء</div><div style="background:%s;border-radius:8px;padding:2px 12px;font:600 23px/1.8 Alexandria">•&nbsp; كتب الحيوانات</div></div>' % (LI1, LI2)))
put(9, '4 — الشرح: القوائم', T + 'الشريحة 4', explain_h(4, list_expl, 'الوسم ul يصنع قائمة نقطية، وبداخله وسم li لكل عنصر.', '١ من ١', '72d', pose='sawi_point_editor', alt='ساوي يشير إلى الكود'))
# 5 code activity: list
T5 = task('أضف قائمة بثلاثة أقسام في المكتبة.')
C5_BASE = CODE2
SEC = ['كتب الفضاء', 'كتب الحيوانات', 'كتب القصص']
put(10, '5 — نشاط: قائمة الأقسام (البداية)', T + 'الشريحة 5', editor72(5, T5, cpane(C5_BASE), ppane(H1(HEADTXT).replace('36px', '30px') + PP(PTXT))), False)
C5_MISS = C5_BASE + [tg('ul'), '  ' + tg('li') + tx(SEC[0]) + cl('li'), '  ' + tg('li') + tx(SEC[1]), '  ' + tg('li') + tx(SEC[2]) + cl('li'), cl('ul')]
put(11, '5ب — وسم ينقصه الإغلاق (تنبيه لطيف)', T + 'الشريحة 5: ينقص الإغلاق', editor72(5, T5, cpane(C5_MISS, err=[5]), ppane(H1(HEADTXT).replace('36px', '30px') + PP(PTXT).replace('23px', '21px') + UL(SEC[0], SEC[1] + ' ' + SEC[2]).replace('23px', '21px')),
    strip('hint', 'يبدو أن وسماً ينقصه الإغلاق. ابحث عن الشرطة المائلة.')), False)
C5_OK = C5_BASE + [tg('ul')] + ['  ' + tg('li') + tx(s) + cl('li') for s in SEC] + [cl('ul')]
put(12, '5ج — نجاح: ثلاثة أقسام', T + 'الشريحة 5: نجاح', editor72(5, T5, cpane(C5_OK, glow=[3, 4, 5, 6, 7]), ppane(H1(HEADTXT).replace('36px', '30px') + PP(PTXT).replace('23px', '21px') + UL(*SEC).replace('23px', '21px')), strip('ok', 'الآن الزوار يعرفون أقسام المكتبة!')), True)
# 6,7 quizzes
LT = lambda s: '<span dir="ltr">%s</span>' % s
quiz_set(13, '6', 'أي وسم نستخدمه لفقرة نص؟', [LT('p'), LT('h1'), LT('ul')], 0, 1, 'صحيح!', 'h1 للعنوان الكبير، وul للقائمة.', 400)
quiz_set(16, '7', 'هل تظهر الوسوم مثل %s للزائر في الصفحة؟' % LT('&lt;p&gt;'), ['لا، هي تعليمات للمتصفح فقط', 'نعم'], 0, 1, 'أحسنت! المتصفح يقرؤها وينفذها، ولا يعرضها.', 'انظر إلى النتيجة في الجهة الأخرى من المحرر: هل ترى الوسوم؟', 330)
# 8 closing
close72 = close55.replace('لعبتنا تعدّ النقاط!', 'كتبت صفحة فيها عنوان وفقرة وقائمة!').replace('في الدرس القادم نجعل الأسهم والأزرار تتحكم في الأشياء.', 'صفحتنا فيها كلام. لكنها تحتاج صوراً وروابط! هذا درسنا القادم.').replace('نجمة الدرس الخامس', 'نجمة الدرس الثاني')
put(19, '8 — الختام', T + 'الشريحة 8', lib_page(topbar(8) + close72 + at('sawi_balloons', 'ساوي يحمل بالونات', COL_CX, H_SAWI) +
    bubble('ساوي', 'صفحتنا فيها كلام. لكنها تحتاج صوراً وروابط! هذا درسنا القادم.', P_TOP, COL_RIGHT, COL_W, 160, '١ من ١', 24) + btns, True))
if __name__ == '__main__' and not globals().get('NOSAVE72'):
    for i, name, title, body, done in SLIDES: save('L72-%02d' % i, name, body)
    print('saved', len(SLIDES))
