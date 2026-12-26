exec(open('/home/claude/tools/gen_l7c.py', encoding='utf-8').read())
LESSON.update(num='⁦٧-٣⁩', title='الصور والروابط')
T = 'الدرس 7.3 — '
TOTAL = 8
HEADTXT = 'مرحباً بكم في مكتبة المدينة'
PTXT = 'عندنا كتب عن الفضاء والحيوانات والقصص.'
def IMG(key, h=110): return '<img src="%s" alt="" style="height:%dpx;margin:4px 0 10px;display:block">' % (u(key), h)
def at_attr(k, v): return ' <span style="color:#B45309">%s</span>=<span style="color:#0E7A55">"%s"</span>' % (k, v)
def imgtag(src, alt=None):
    return '<span dir="ltr" style="color:#6D2EC1;font-weight:700">&lt;img%s%s&gt;</span>' % (at_attr('src', src), at_attr('alt', alt) if alt is not None else '')
def atag(href, text): return '<span dir="ltr" style="color:#6D2EC1;font-weight:700">&lt;a%s&gt;</span>%s%s' % (at_attr('href', href), tx(text), cl('a'))
# 1 story
put(1, '1 — قصة الافتتاح: مكان فارغ لصورة', T + 'الشريحة 1', lib_page(topbar(1) + at('city_child_screen', 'طفل يستخدم قارئ الشاشة', 400, 330) + at('salma_idea', 'سلمى', 760, 350) + at('sawi_point', 'ساوي', 1040, 320) + '''<div style="position:absolute;left:250px;top:300px;background:#fff;border:3px solid #6D2EC1;border-radius:999px;padding:4px 16px;font:800 19px Alexandria;color:#240F60;box-shadow:0 5px 0 #DCD1EE;z-index:5;display:flex;align-items:center;gap:8px"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#6D2EC1" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14v-2a8 8 0 0116 0v2M4 14h3v5H5a1 1 0 01-1-1zM20 14h-3v5h2a1 1 0 001-1z"/></svg>يستمع بقارئ الشاشة</div>''' +
    speech('سلمى', 'نريد صورة لكتاب الفضاء!', 760, 460, '١ من ٢', 28, 96) + nextbtn()))
put(2, '1ب — قصة الافتتاح: ساوي يشرح الفكرة', T + 'الشريحة 1', lib_page(topbar(1) + at('city_child_screen', 'طفل يستخدم قارئ الشاشة', 400, 330) + at('salma_idea', 'سلمى', 760, 350) + at('sawi_point', 'ساوي', 1040, 320) + '''<div style="position:absolute;left:250px;top:300px;background:#fff;border:3px solid #6D2EC1;border-radius:999px;padding:4px 16px;font:800 19px Alexandria;color:#240F60;box-shadow:0 5px 0 #DCD1EE;z-index:5;display:flex;align-items:center;gap:8px"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#6D2EC1" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14v-2a8 8 0 0116 0v2M4 14h3v5H5a1 1 0 01-1-1zM20 14h-3v5h2a1 1 0 001-1z"/></svg>يستمع بقارئ الشاشة</div>''' +
    speech('ساوي', 'وسنكتب لها وصفاً أيضاً، حتى يعرف من لا يرى الصورة ماذا فيها.', 960, 520, '٢ من ٢', 26, 96) + nextbtn()))
_put0 = put
def put(i, *a, **k): return _put0(i + 1 if i >= 2 else i, *a, **k)
exec(open('/home/claude/tools/gen_l7d.py', encoding='utf-8').read())
load_hug('hug73')
ORGN = '#E08A00'
EXS = 'space.png'; EXA = 'صاروخ ينطلق نحو القمر'
def seg2(code, label, col, sub='', fs=22):
    return seg(code, label, col, sub).replace("font:600 30px", "font:600 %dpx" % fs)
def arrow_down(): return '<div style="text-align:center;line-height:0">%s</div>' % icon('next', ORG, 34).replace('<svg ', '<svg style="transform:rotate(-90deg)" ')
ROCKET = ('<svg width="150" height="100" viewBox="0 0 150 100" aria-hidden="true"><rect width="150" height="100" rx="10" fill="#1E2A6B"/><circle cx="118" cy="26" r="14" fill="#FFF4C2"/><circle cx="113" cy="22" r="3" fill="#F2E39A"/>'
          '<circle cx="22" cy="20" r="1.8" fill="#fff"/><circle cx="60" cy="14" r="1.4" fill="#fff"/><circle cx="90" cy="60" r="1.6" fill="#fff"/><circle cx="30" cy="70" r="1.6" fill="#fff"/>'
          '<g transform="rotate(35 70 55)"><path d="M70 22c10 10 12 28 8 44H62c-4-16-2-34 8-44z" fill="#fff"/><circle cx="70" cy="42" r="6" fill="#2B7DE0"/><path d="M62 66l-9 10 10-3zM78 66l9 10-10-3z" fill="#E5534B"/><path d="M66 68h8l-4 14z" fill="#FFBE21"/></g></svg>')
def picframe(inner, cap): return '<div style="display:flex;flex-direction:column;align-items:center;gap:4px">%s<span dir="ltr" style="font:700 15px %s;color:%s">%s</span></div>' % (inner, MONO, MUTED, cap)
def res_card(col, bg, chip, head, inner):
    return ('<div style="flex:1;border:3px solid %s;background:%s;border-radius:18px;padding:10px 12px;display:flex;flex-direction:column;align-items:center;gap:6px"><div style="display:flex;align-items:center;gap:8px"><span dir="ltr" style="background:%s;color:#fff;border-radius:999px;padding:0 12px;font:800 17px %s">%s</span><b style="font:800 19px Alexandria;color:%s">%s</b></div>%s</div>') % (col, bg, col, MONO, chip, INK, head, inner)
def dn(col): return '<div style="text-align:center;line-height:0">%s</div>' % icon('next', col, 30).replace('<svg ', '<svg style="transform:rotate(-90deg)" ')
mark3a = ('<div style="display:flex;flex-direction:column;gap:8px;align-items:center;width:100%%">%s'
          '<div dir="ltr" style="display:flex;gap:16px;width:100%%"><div style="flex:1">%s%s</div><div style="flex:1">%s%s</div></div>'
          '<span style="background:#E0529C;color:#fff;border-radius:999px;padding:2px 16px;font:800 17px Alexandria">وسم الصورة img بلا وسم إغلاق</span></div>') % (
    segrow(seg2(tg('img').replace('&gt;', ''), 'وسم الصورة', BLUE), seg2(at_attr('src', EXS), 'src', PURP, 'اسم ملف الصورة'), seg2(at_attr('alt', EXA) + '<span dir="ltr" style="color:#6D2EC1;font-weight:700">&gt;</span>', 'alt', ORGN, 'وصف الصورة بالكلمات'), fs=20) if False else
    segrow(seg2(tg('img').replace('&gt;', ''), 'وسم الصورة', BLUE, fs=20), seg2(at_attr('src', EXS), 'src', PURP, 'اسم ملف الصورة', fs=20), seg2(at_attr('alt', EXA) + '<span dir="ltr" style="color:#6D2EC1;font-weight:700">&gt;</span>', 'alt', ORGN, 'وصف الصورة بالكلمات', fs=20)),
    dn('#6D2EC1'), res_card('#6D2EC1', '#F3ECFF', 'src', 'الصورة نفسها', ROCKET),
    dn(ORGN), res_card(ORGN, '#FFF4E0', 'alt', 'الوصف بالكلمات', '<div style="background:#fff;border:3px dashed %s;border-radius:12px;padding:10px 14px;margin:auto 0;font:800 21px/1.5 Alexandria;color:%s;text-align:center">«%s»</div>' % (ORGN, INK, EXA)))
put(2, '2 — الشرح: وسم الصورة', T + 'الشريحة 2', explain_h(2, mark3a, 'وسم الصورة img ليس له إغلاق. فيه src وهو اسم ملف الصورة، وalt وهو وصف الصورة بالكلمات.', '١ من ٢', '73a', pose='sawi_point_editor', alt='ساوي يشير إلى الكود'))
BRK = '<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#706781" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex:none"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M4 17l5-5 3 3M14 11l2-2 4 4"/><path d="M3 3l18 18" stroke="#E5534B"/></svg>'
def case(ok, inner):
    c, bg, tc = ('#16A36F', '#E6F7EF', '#0E7A55') if ok else ('#E5534B', '#FDECEC', '#B3261E')
    chip = '<span style="display:inline-flex;align-items:center;gap:6px;background:%s;color:#fff;border-radius:999px;padding:0 12px;font:800 19px Alexandria">%s%s</span>' % (c, icon('check' if ok else 'retry', '#fff', 18), '<span dir="rtl">مع <span dir="ltr">alt</span></span>' if ok else '<span dir="rtl">بدون <span dir="ltr">alt</span></span>')
    return '<div style="flex:1;border:3px solid %s;background:%s;border-radius:18px;padding:8px 12px;display:flex;flex-direction:column;align-items:center;gap:4px;min-height:120px;justify-content:center;gap:10px">%s%s</div>' % (c, bg, chip, inner)
def srow(label, art, a, b):
    return '<div style="display:flex;gap:12px;align-items:stretch"><div style="width:150px;flex:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;background:#F3ECFF;border-radius:18px;padding:6px"><div style="line-height:0">%s</div><b style="font:800 18px/1.35 Alexandria;color:#240F60;text-align:center">%s</b></div>%s%s</div>' % (art, label, a, b)
Q = lambda t, col: '<div style="font:800 25px/1.45 Alexandria;color:%s;text-align:center">%s</div>' % (col, t)
mark3b = '<div style="display:flex;flex-direction:column;gap:14px;width:100%%">%s%s</div>' % (
    srow('قارئ الشاشة يقرأ للطفل', '<img src="%s" alt="" style="height:96px">' % u('city_child_screen'), case(False, Q('«صورة»', '#B3261E')), case(True, Q('«%s»' % EXA, '#0E7A55'))),
    srow('الصورة لم تُحمَّل', BRK.replace('width="40" height="40"', 'width="52" height="52"'), case(False, '<div style="align-self:stretch;border:3px dashed #B9A9D8;border-radius:12px;height:46px;background:#fff"></div>'), case(True, '<div style="width:100%%;box-sizing:border-box;border:3px dashed #B9A9D8;border-radius:12px;padding:6px 10px;background:#fff;font:700 23px/1.4 Alexandria;color:#240F60;text-align:center;align-self:stretch">%s</div>' % EXA)))
put(3, '2ب — الشرح: لماذا alt؟', T + 'الشريحة 2: لماذا alt', page2(topbar(2) + hp(panel('<div style="flex:1;display:flex;align-items:center;justify-content:center">%s</div>' % mark3b, right=P_RIGHT, left=P_LEFT, top=P_TOP, height=P_BOTTOM - P_TOP), '73b') + plate('sawi_happy', 'ساوي') + bubble('ساوي', 'الوصف يقرؤه برنامج قارئ الشاشة للأشخاص الذين لا يرون، ويظهر إذا لم تظهر الصورة. ولهذا نكتب alt دائماً: ليفهم كل زائر ما في الصورة.', P_TOP, COL_RIGHT, COL_W, 160, '٢ من ٢', 21) + nextbtn(), False))
# 3 code activity: add image
GAL = [('prop_book', 'book.png'), ('prop_star', 'star.png'), ('prop_bell', 'bell.png')]
def gallery(sel=None):
    cells = ''.join('<div style="background:#fff;border:3px solid %s;border-radius:14px;padding:2px 4px;text-align:center;%s"><img src="%s" alt="" style="height:40px"><div dir="ltr" style="font:700 14px Alexandria;color:%s">%s</div></div>' % ('#16A36F' if sel == f else BORDER, 'box-shadow:0 0 0 3px #BDEBD6;' if sel == f else '', u(k), INK, f) for k, f in GAL)
    return ('<div style="width:128px;flex:none;display:flex;flex-direction:column;gap:6px;overflow:hidden"><div style="background:#FFF3CF;border-radius:14px;padding:4px 6px;font:800 16px/1.3 Alexandria;color:%s;text-align:center">مكتبة صور تساوي</div>%s</div>') % (INK, cells)
T3 = task('أضف صورة من مكتبة صور تساوي، واكتب لها وصفاً واضحاً.')
BASE3 = [tg('h1') + tx(HEADTXT) + cl('h1'), tg('p') + tx(PTXT) + cl('p')]
PB = H1(HEADTXT).replace('36px', '28px') + PP(PTXT).replace('23px', '20px')
def IMG(key, h=120): return '<img src="%s" alt="" style="height:%dpx;margin:2px 0;display:block">' % (u(key), h)
put(4, '3 — نشاط: أضف صورة (البداية)', T + 'الشريحة 3', editor72(3, T3, cpane(BASE3), ppane(PB) + gallery()), False)
put(5, '3ب — alt قصير (تلميح)', T + 'الشريحة 3: الوصف قصير', editor72(3, T3, cpane(BASE3 + [imgtag('book.png', 'كتاب')], err=[3]), ppane(PB + IMG('prop_book', 100)) + gallery('book.png'),
    strip('hint', 'اكتب وصفاً واضحاً من ثلاث كلمات على الأقل.')), False)
ALT3 = 'كتاب عن الفضاء على الرف'
put(6, '3ج — نجاح: وصف رائع', T + 'الشريحة 3: نجاح', editor72(3, T3, cpane(BASE3 + [imgtag('book.png', ALT3)], glow=[3]), ppane(PB + IMG('prop_book', 100)) + gallery('book.png'),
    strip('ok', 'وصف رائع! الآن الجميع يعرف ماذا في الصورة.')), True)
# 4 explain links
HAND = '<svg width="34" height="34" viewBox="0 0 24 24" style="position:absolute;inset-inline-start:34px;top:20px" aria-hidden="true"><path d="M9 3v9l-2-2c-1-1-2.5 0-1.8 1.2L9 16c1 2 2.5 3 4.5 3H15c2.5 0 4-1.5 4-4v-3c0-1-1-1.5-1.7-1L16 12V9c0-1-1.5-1.3-2 0l-.5-1c-.5-1-2-1-2 .3L11 8V3.5C11 2 9 2 9 3z" fill="#fff" stroke="#240F60" stroke-width="1.5" stroke-linejoin="round"/></svg>'
LNK = '<span style="color:#2B7DE0;text-decoration:underline;font:800 24px Alexandria">قسم الحيوانات</span>'
mark4a = '<div style="display:flex;flex-direction:column;gap:14px;align-items:center;width:100%%">%s<div dir="ltr" style="display:flex;align-items:center;gap:12px;width:100%%;justify-content:center">%s<div style="display:flex;flex-direction:column;align-items:center;gap:2px"><span style="font:800 16px Alexandria;color:%s">page2.html</span>%s</div>%s</div></div>' % (
    segrow(seg2(tgs('a', [('href', 'page2.html')]), 'وسم البداية فيه href', BLUE, 'اسم الصفحة التي ننتقل إليها'), seg2(tx('قسم الحيوانات'), 'النص', PURP, 'ما يضغطه الزائر'), seg2(cl('a'), 'وسم النهاية', PINK)),
    browser('<div style="position:relative;min-height:52px;display:flex;align-items:center;justify-content:center">%s%s</div>' % (LNK, HAND), w=300),
    ORGN, icon('next', ORG, 40).replace('<svg ', '<svg style="transform:scaleX(-1)" '),
    browser(H1('قسم الحيوانات').replace('36px', '27px').replace('margin:0 0 10px', 'margin:0'), w=300, addr='www.library.example/page2'))
put(7, '4 — الشرح: الروابط', T + 'الشريحة 4', explain_h(4, mark4a, 'الرابط ينقلك إلى صفحة أخرى. الوسم a فيه href وهو اسم الصفحة التي ننتقل إليها، والنص بين البداية والنهاية هو ما يضغطه الزائر.', '١ من ٢', '73c', pose='sawi_point_editor', alt='ساوي يشير إلى الرابط'))
def row3(ok, head, code, note):
    c, bg, tc = ('#16A36F', '#E6F7EF', '#0E7A55') if ok else ('#E5534B', '#FDECEC', '#B3261E')
    ic = icon('check' if ok else 'retry', '#fff', 22)
    return ('<div style="display:flex;align-items:center;gap:14px;border:3px solid %s;background:%s;border-radius:18px;padding:12px 16px"><span style="width:38px;height:38px;border-radius:50%%;background:%s;display:grid;place-items:center;flex:none">%s</span>'
            '<div style="flex:1;display:flex;flex-direction:column;gap:2px"><b style="font:800 21px Alexandria;color:%s">%s</b><div dir="ltr" style="font:500 22px/1.6 %s;text-align:left">%s</div></div>'
            '<span style="font:800 17px Alexandria;color:%s;flex:none;max-width:150px;text-align:center">%s</span></div>') % (c, bg, c, ic, tc, head, MONO, code, tc, note)
mark4b = '<div style="display:flex;flex-direction:column;gap:16px;width:100%%">%s%s</div>' % (
    row3(True, 'صفحة من صفحاتك', atag('page2.html', 'قسم الحيوانات'), 'ننتقل داخل المكتبة'),
    row3(False, 'موقع خارجي', atag('https://...', 'موقع آخر'), 'لا نضعه في عالم تساوي'))
put(8, '4ب — الشرح: روابط داخل عالم تساوي فقط', T + 'الشريحة 4: بلا روابط خارجية', explain_h(4, mark4b, 'وفي عالم تساوي، نربط صفحاتنا ببعضها فقط، ولا نضع روابط لمواقع خارجية.', '٢ من ٢', '73d', pose='sawi_point_editor', alt='ساوي يشير إلى الرابط'))
# 5 code activity: two linked pages
T5 = task('أنشئ صفحة ثانية للمكتبة عن قسم الحيوانات، واربط الصفحة الأولى بها، والثانية بالأولى.')
FILES = ('index.html', 'animals.html')
P1_OK = BASE3 + [atag('animals.html', 'قسم الحيوانات')]
P2_OK = [tg('h1') + tx('قسم الحيوانات') + cl('h1'), atag('index.html', 'العودة إلى الصفحة الأولى')]
LINK = lambda t: '<p style="margin:0;font:700 22px/1.8 Alexandria"><span style="color:#2B7DE0;text-decoration:underline">%s</span></p>' % t
put(9, '5 — نشاط: صفحتان مترابطتان (البداية)', T + 'الشريحة 5', editor72(5, T5, cpane(BASE3, files=FILES, dl='نزّل صفحاتي'), ppane(PB), ''), False)
put(10, '5ب — الرابط الأول فقط (تلميح)', T + 'الشريحة 5: رابط واحد', editor72(5, T5, cpane(P1_OK, glow=[3], files=FILES, dl='نزّل صفحاتي'), ppane(PB + LINK('قسم الحيوانات')), strip('hint', 'ممتاز! الآن افتح صفحة الحيوانات وأضف رابطاً يعود إلى الصفحة الأولى.')), False)
put(11, '5ج — نجاح: رابطان بين الصفحتين', T + 'الشريحة 5: نجاح', editor72(5, T5, cpane(P2_OK, glow=[2], files=FILES, active=1, dl='نزّل صفحاتي'), ppane(H1('قسم الحيوانات').replace('36px', '30px') + LINK('العودة إلى الصفحة الأولى')), strip('ok', 'ننتقل بين صفحات المكتبة مثل موقع حقيقي!')), True)
# 6 quiz
quiz_set(12, '6', 'لماذا نكتب alt للصورة؟', ['ليفهم من لا يرى الصورة ما فيها، ولتظهر الكلمات إذا لم تُحمَّل', 'لتصبح الصورة أكبر', 'لا فائدة منه'], 0, 1, 'صحيح! هذا يجعل صفحتك لكل الناس.', 'تذكّر الطفل الذي يستخدم قارئ الشاشة.', 440)
# 7 off-screen
S_ = 'fill="none" stroke="#240F60" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"'
ART = {
 'pic': '<svg width="150" height="104" viewBox="0 0 150 104"><rect x="14" y="8" width="122" height="88" rx="10" fill="#fff" stroke="#240F60" stroke-width="3"/><circle cx="104" cy="32" r="9" fill="#FFBE21"/><path d="M22 86l32-34 24 22 18-16 30 28z" fill="#CDEFD9" stroke="#240F60" stroke-width="3" stroke-linejoin="round"/></svg>',
 'note': '<svg width="150" height="104" viewBox="0 0 150 104"><rect x="22" y="8" width="88" height="88" rx="8" fill="#FFF9E6" stroke="#240F60" stroke-width="3"/><path d="M34 32h64M34 48h64M34 64h40" %s/><g transform="rotate(35 118 62)"><rect x="112" y="26" width="12" height="56" rx="3" fill="#FFBE21" stroke="#240F60" stroke-width="3"/><path d="M112 82l6 12 6-12z" fill="#FFD8B8" stroke="#240F60" stroke-width="3" stroke-linejoin="round"/></g></svg>' % S_,
 'face': '<svg width="150" height="104" viewBox="0 0 150 104"><circle cx="58" cy="54" r="34" fill="#FFD8B8" stroke="#240F60" stroke-width="3"/><path d="M42 50q7 7 14 0M64 50q7 7 14 0" %s/><path d="M48 70q10 8 20 0" %s/><circle cx="116" cy="22" r="14" fill="#fff" stroke="#240F60" stroke-width="3"/><circle cx="96" cy="44" r="4" fill="#fff" stroke="#240F60" stroke-width="2.5"/><text x="116" y="29" text-anchor="middle" font-size="20" font-weight="800" font-family="Alexandria" fill="#6D2EC1">؟</text></svg>' % (S_, S_),
}
def step3(n, art, t):
    return ('<div style="flex:1;background:#F8F6FC;border:3px solid %s;border-radius:20px;padding:10px 8px 12px;display:flex;flex-direction:column;align-items:center;gap:6px;position:relative">'
            '<span style="position:absolute;top:-16px;inset-inline-start:14px;width:32px;height:32px;border-radius:50%%;background:#6D2EC1;color:#fff;display:grid;place-items:center;font:800 19px Alexandria">%s</span>%s'
            '<b style="font:800 20px/1.4 Alexandria;color:%s;text-align:center">%s</b></div>') % (BORDER, n, art, INK, t)
off = panel('<div style="display:flex;align-items:center;gap:12px">%s%s</div>' % (icon('home', ORG, 40), qtitle('نشاط بلا شاشة', 34)) +
            '<p style="margin:0;font:700 24px/1.8 Alexandria;color:%s">اختر صورة في كتاب أو مجلة في البيت، واكتب لها وصفاً في جملة. ثم اقرأ الوصف لأحد أفراد أسرتك وهو مغمض العينين: هل يتخيل الصورة؟</p>' % INK +
            '<div style="display:flex;gap:26px;margin:auto 0 0;padding:0 8px">%s%s%s</div>' % (step3('١', ART['pic'], 'صورة من كتاب أو مجلة'), step3('٢', ART['note'], 'وصف الصورة في جملة'), step3('٣', ART['face'], 'هل يتخيل الصورة؟')), right=P_RIGHT, left=P_LEFT, top=P_TOP, height=P_BOTTOM - P_TOP)
put(15, '7 — نشاط بلا شاشة: صف الصورة', T + 'الشريحة 7', page2(topbar(7) + off + at('salma_idea', 'سلمى', COL_CX, H_KID) + nextbtn(), False))
close73 = close55.replace('لعبتنا تعدّ النقاط!', 'صفحتنا فيها كلام وصور وروابط!').replace('في الدرس القادم نجعل الأسهم والأزرار تتحكم في الأشياء.', 'لكنها كلها أبيض وأسود! في الدرس القادم نلوّنها.').replace('نجمة الدرس الخامس', 'نجمة الدرس الثالث')
put(16, '8 — الختام', T + 'الشريحة 8', lib_page(topbar(8) + close73 + at('sawi_balloons', 'ساوي يحمل بالونات', COL_CX, H_SAWI) +
    bubble('ساوي', 'صفحاتنا فيها كلام وصور وروابط. لكنها كلها أبيض وأسود! في الدرس القادم نلوّنها.', P_TOP, COL_RIGHT, COL_W, 160, '١ من ١', 22) + btns, True))
if __name__ == '__main__' and not globals().get('NOSAVE73'):
    for i, name, title, body, done in SLIDES: save('L73-%02d' % i, name, body)
    print('saved', len(SLIDES))
