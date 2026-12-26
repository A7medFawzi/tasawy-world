NOSAVE73 = True
exec(open('/home/claude/tools/gen_l73.py', encoding='utf-8').read())
SLIDES.clear()
def cs(s): return '<span style="color:#6D2EC1;font-weight:700">%s</span> {' % s
def cp(k, v): return '<span style="color:#B45309">%s</span>: <span style="color:#0E7A55">%s</span>;' % (k, v)
def r1(sel, *ps): return cs(sel) + ' ' + ' '.join(ps) + ' }'
LESSON.update(num='⁦٧-٥⁩', title='أصمم صفحة عن نفسي')
T = 'الدرس 7.5 — '
TOTAL = 7
_shim_put = put
put = _put0
load_hug('hug75')
def tx(t): return '<bdi dir="rtl" style="color:#262039">%s</bdi>' % t
def task2(text):
    return ('<div style="display:flex;align-items:center;gap:14px;background:#F8F6FC;border-radius:20px;padding:8px 18px;box-sizing:border-box;flex:none">'
            '<span style="width:40px;height:40px;border-radius:50%%;background:%s;display:grid;place-items:center;flex:none">%s</span>'
            '<p style="margin:0;font:800 20px/1.5 Alexandria,sans-serif;color:%s">%s</p></div>') % (GOLD, icon('star', INK, 22), INK, text)
W75 = 720
def story(i, name, who, text, cnt):
    put(i, name, T + 'الشريحة 1', lib_page(topbar(1) + at('adam_idle', 'آدم', 390, 350) + at('salma_idea', 'سلمى', 700, 350) + at('sawi_point', 'ساوي', 1030, 320) +
        speech(who[0], text, who[1], max(380, min(W75, 60 + 13 * len(text) * (1 if len(text) < 40 else 0.55))), cnt, 24, 96) + nextbtn()))
story(1, '1 — قصة الافتتاح: ركن مبدعو المدينة', ('آدم', 400), 'المكتبة فيها ركن اسمه «مبدعو المدينة». كل طفل يضع فيه صفحة عن نفسه!', '١ من ٣')
story(2, '1ب — سلمى تسأل', ('سلمى', 700), 'هل أكتب عنواني ومدرستي؟', '٢ من ٣')
story(3, '1ج — ساوي: لا معلومات خاصة', ('ساوي', 860), 'تذكّري ما تعلمناه في حي المستكشفين: لا معلومات خاصة. نكتب عن هواياتنا وما نحب وما صنعنا.', '٣ من ٣')
# 2 explain plan: a hand-drawn page on paper
def lab75(t, col): return '<span style="position:absolute;top:-17px;inset-inline-start:14px;background:%s;color:#fff;border-radius:999px;padding:1px 16px;font:800 18px Alexandria">%s</span>' % (col, t)
def box75(col, inner, h=None): return '<div style="position:relative;border:3px dashed %s;border-radius:14px;padding:20px 16px 12px;%s">%s</div>' % (col, ('height:%dpx;' % h) if h else '', inner)
LN = lambda w, c='#B9A9D8': '<i style="display:block;height:8px;border-radius:5px;background:%s;width:%s"></i>' % (c, w)
sec1 = box75('#2B7DE0', lab75('من أنا', '#2B7DE0') + '<div style="display:flex;gap:14px;align-items:center"><i style="width:46px;height:46px;border-radius:50%;background:#CFE2FA;flex:none"></i><div style="flex:1;display:flex;flex-direction:column;gap:8px">' + LN('55%', '#2B7DE0') + LN('85%') + '</div></div>')
sec2 = box75('#7B3FD1', lab75('هواياتي', '#7B3FD1') + '<div style="display:flex;flex-direction:column;gap:8px">' + ''.join('<div style="display:flex;gap:10px;align-items:center"><i style="width:12px;height:12px;border-radius:50%%;background:#7B3FD1;flex:none"></i>%s</div>' % LN(w) for w in ('60%', '45%', '70%')) + '</div>')
sec3 = box75('#E08A00', lab75('ما صنعت', '#E08A00') + '<div style="display:flex;gap:12px"><i style="flex:1;height:58px;border-radius:10px;background:#FFE3C8;border:2px solid #E08A00"></i><i style="flex:1;height:58px;border-radius:10px;background:#FFE3C8;border:2px solid #E08A00"></i></div>')
paper = '<div style="width:560px;transform:rotate(-1deg);background:#FFFDF6;border:3px solid #DCD1EE;border-radius:12px;padding:26px 28px 22px;box-shadow:0 8px 0 #E7DFF3;display:flex;flex-direction:column;gap:26px;background-image:linear-gradient(#EFE8D6 1px,transparent 1px);background-size:100%% 30px">%s%s%s</div>' % (sec1, sec2, sec3)
put(4, '2 — الشرح: الخطة أولاً', T + 'الشريحة 2', explain_h(2, paper, 'المصممون يرسمون صفحاتهم على الورق قبل أن يكتبوا الكود. ارسم أقسامك أولاً.', '١ من ١', '75a', pose='sawi_point_editor', alt='ساوي يشير إلى الورقة'))
# 3 canvas plan
PAPER = 'background:#FFFDF6;background-image:radial-gradient(#E3D9F0 1.5px,transparent 1.6px);background-size:26px 26px'
def wire(stage):
    b = lambda x, y, w, h, t, c: '<div style="position:absolute;left:%dpx;top:%dpx;width:%dpx;height:%dpx;border:4px solid %s;border-radius:14px;display:grid;place-items:center;font:800 22px Alexandria;color:%s;background:#fff">%s</div>' % (x, y, w, h, c, c, t)
    inner = (b(0, 0, 520, 56, 'العنوان', '#2B7DE0') + b(0, 74, 520, 86, 'قائمة هواياتي', '#7B3FD1') + b(0, 178, 250, 90, 'صورة', '#E08A00') + b(270, 178, 250, 90, 'صورة', '#E08A00')) if stage else ''
    return '<div style="position:relative;flex:1;%s;border:3px solid %s;border-radius:16px;min-height:0;display:flex;align-items:center;justify-content:center"><div style="position:relative;width:520px;height:268px">%s</div></div>' % (PAPER, BORDER, inner)
def chip75(t, ghost=False): return '<span style="%sborder-radius:999px;padding:6px 18px;font:800 18px Alexandria;color:%s">%s</span>' % ('border:3px solid %s;' % BORDER if ghost else 'background:#EDE6F9;', INK, t)
def cv_panel(stage):
    inner = task2('ارسم تخطيط صفحتك: أين العنوان؟ وأين القائمة؟ وأين الصور؟') + wire(stage) + '<div style="display:flex;gap:10px">' + chip75('قلم') + chip75('تراجع') + '<span style="margin-inline-start:auto">' + chip75('تخطَّ هذه الخطوة', True) + '</span></div>'
    return panel(inner, right=40, left=40, top=110, height=480).replace('padding:30px 36px;', 'padding:16px 20px;').replace('gap:18px', 'gap:12px')
put(5, '3 — نشاط: ارسم تخطيط صفحتك', T + 'الشريحة 3', page2(topbar(3) + cv_panel(0) + dis, False))
put(6, '3ب — التخطيط جاهز', T + 'الشريحة 3: جاهز', page2(topbar(3) + cv_panel(1) + nextbtn(), True), True)
# 4 build page with checklist
ITEMS = ['عنوان h1 بالاسم المستعار', 'فقرة واحدة على الأقل', 'قائمة هوايات', 'صورة لها وصف alt', 'ألوان مقروءة', 'لا معلومات خاصة']
def checklist(n):
    rows = ''.join('<div style="display:flex;gap:8px;align-items:center;background:#fff;border:3px solid %s;border-radius:12px;padding:0 8px;flex:1;min-height:0"><span style="width:22px;height:22px;flex:none;border-radius:7px;border:3px solid %s;background:%s;display:grid;place-items:center">%s</span><span style="font:700 16px/1.2 Alexandria;color:%s">%s</span></div>' % ('#16A36F' if i < n else BORDER, '#16A36F' if i < n else '#B7AACC', '#16A36F' if i < n else '#fff', icon('check', '#fff', 15) if i < n else '', INK, t) for i, t in enumerate(ITEMS))
    return '<div style="width:272px;flex:none;display:flex;flex-direction:column;gap:4px;min-height:0"><div style="background:#FFF3CF;border-radius:12px 12px 0 0;padding:4px 8px;font:800 17px Alexandria;color:%s;text-align:center">قائمة التحقق</div>%s</div>' % (INK, rows)
TASK4 = task2('ابنِ صفحتك بالأقسام الثلاثة: عنوان بالاسم المستعار، وفقرة عنك، وقائمة هوايات، وصورة أو أكثر من مشاريعك مع وصف لكل صورة، وألوان من اختيارك.')
def li(t): return tg('li') + tx(t) + cl('li')
CODE_OK = [tg('h1') + tx('نجم الفضاء') + cl('h1'), tg('p') + tx('أحب الرسم والكتب.') + cl('p'), tg('ul') + li('الرسم') + cl('ul'),
           '<span dir="ltr" style="color:#6D2EC1;font-weight:700">&lt;img src="book.png" alt="<bdi dir="rtl">كتاب</bdi>"&gt;</span>', r1('body', cp('background-color', '#FFF9E6'))]
PV = lambda extra='': '<div style="background:#FFF9E6;border-radius:12px;padding:8px 12px;direction:rtl"><div style="font:800 28px/1.4 %s;color:#1F3A8A">نجم الفضاء</div><div style="font:600 20px/1.6 Alexandria;color:#262039">أحب الرسم والكتب.</div><div style="font:600 20px/1.6 Alexandria;color:#262039">• الرسم</div>%s</div>' % (HEAD, extra)
put(7, '4 — نشاط: ابنِ صفحتك (البداية)', T + 'الشريحة 4', editor72(4, TASK4, cpane([tg('h1') + tx('') + cl('h1')]), ppane('') + checklist(0), ''), False)
BADNUM = 'رقمي ٠١٢٣٤٥٦٧٨٩'
put(8, '4ب — تنبيه لطيف: معلومة خاصة؟', T + 'الشريحة 4: تنبيه', editor72(4, TASK4, cpane([tg('h1') + tx('نجم الفضاء') + cl('h1'), tg('p') + tx(BADNUM) + cl('p')], err=[2]),
    ppane('<div style="background:#FFF9E6;border-radius:12px;padding:8px 12px;direction:rtl"><div style="font:800 28px/1.4 %s;color:#1F3A8A">نجم الفضاء</div><div style="font:600 20px/1.6 Alexandria;color:#262039">%s</div></div>' % (HEAD, BADNUM)) + checklist(2),
    strip('hint', 'هل هذه معلومة خاصة؟ تذكّر صندوق الكنز.')), False)
put(9, '4ج — نجاح: صفحتي جاهزة', T + 'الشريحة 4: نجاح', editor72(4, TASK4, cpane(CODE_OK, glow=[4]), ppane(PV(IMG('prop_book', 60))) + checklist(6), strip('ok', 'صفحتك جاهزة وكل بنود القائمة مكتملة!')), True)
# 5 ask Sawi: what the button shows
def dn(col): return '<div style="text-align:center;line-height:0">%s</div>' % icon('next', col, 30).replace('<svg ', '<svg style="transform:rotate(-90deg)" ')
askbtn = '<span style="background:#6D2EC1;color:#fff;border-radius:999px;padding:8px 28px;font:800 24px Alexandria;box-shadow:0 5px 0 #4A1E8C">اسأل ساوي</span>'
ask = ('<div style="display:flex;flex-direction:column;align-items:center;gap:6px;width:100%%">'
       '<div dir="ltr" style="width:100%%;box-sizing:border-box;background:#fff;border:3px solid %s;border-radius:16px;padding:8px 14px;font:600 24px/1.5 %s;text-align:left"><div style="background:#FFF3CF;border-radius:8px;padding:0 10px">%s</div></div>'
       '%s%s%s'
       '<div style="width:100%%;box-sizing:border-box;background:#F3ECFF;border:3px solid #6D2EC1;border-radius:18px;padding:12px 18px;font:700 22px/1.7 Alexandria;color:%s">هذا وسم الفقرة. اكتب نصك بعده، ولا تنسَ وسم الإغلاق في النهاية.</div></div>') % (BORDER, MONO, tg('p') + tx('أحب الرسم والكتب.') + cl('p'), dn(ORG), askbtn, dn(ORG), INK)
put(10, '5 — الشرح: اسأل ساوي', T + 'الشريحة 5', page2(topbar(5) + hp(panel('<div style="flex:1;display:flex;align-items:center;justify-content:center">%s</div>' % ask, right=P_RIGHT, left=P_LEFT, top=P_TOP, height=P_BOTTOM - P_TOP), '75b') + plate('sawi_happy', 'ساوي') +
    bubble('ساوي', 'إذا لم تفهم سطراً، أو لم يظهر شيء كما تريد، اضغط زر «اسأل ساوي». سأشرح لك ما يفعله السطر، لكنني لن أكتب الصفحة عنك. فهي صفحتك أنت!', P_TOP, COL_RIGHT, COL_W, 160, '١ من ١', 21) + nextbtn(), False))
quiz_set(11, '6', 'أي شيء لا نكتبه في صفحتنا عن أنفسنا؟', ['عنوان البيت', 'هوايتي المفضلة', 'رسمة صنعتها'], 0, 1, 'صحيح! العنوان معلومة خاصة.', 'هذا آمن تماماً. ابحث عن المعلومة الخاصة.', 440)
close75 = close55.replace('لعبتنا تعدّ النقاط!', 'صفحتك جاهزة!').replace('في الدرس القادم نجعل الأسهم والأزرار تتحكم في الأشياء.', 'في الدرس الأخير من الوحدة نختبرها ونعرضها على أسرتك.')
put(14, '7 — الختام', T + 'الشريحة 7', lib_page(topbar(7) + close75 + at('sawi_balloons', 'ساوي يحمل بالونات', COL_CX, H_SAWI) +
    bubble('ساوي', 'صفحتك جاهزة! في الدرس الأخير من الوحدة نختبرها ونعرضها على أسرتك.', P_TOP, COL_RIGHT, COL_W, 160, '١ من ١', 22) + btns, True))
put = _shim_put   # 7.6 builds on this file and expects the shifted put
if __name__ == '__main__' and not globals().get('NOSAVE75'):
    for i, name, title, body, done in SLIDES: save('L75-%02d' % i, name, body)
    print('saved', len(SLIDES))
