import sys
exec(open('/home/claude/tools/gen_l21.py', encoding='utf-8').read().split("TITLES = []")[0])
B.update({'adam_ask': '99a8dcda2f6f0c7ba9f34406f2cc1f30', 'adam_confused': '3d8bd1eddd3c6b8669d5d429cf46b758', 'p_drawer': 'fbf6c600031494026223588e42aa04c0',
          'bg_library': '2bff0e058b4cb39f0f7c30404e7bd9f6', 'badge_user': '39db9bdcb783288b3fe108f0c410188e', 'salma_worried2': 'd95b576ba2186740dccf29f44b6f2c11',
          'noor_explain': 'd470b99be886b4d58d5ec69b8b23787a', 'bg_noor': '330d55472cb3270f4ddc126a5d9af39a', 'salma_board': '84f22e8d2a05a19dc8c3da4a0afbcd43'})
for k, p in {'adam_ask': 'characters/adam_ask', 'adam_confused': 'characters/adam_confused', 'p_drawer': 'props/prop_drawer', 'bg_library': 'backgrounds/bg_library',
             'badge_user': 'props/badge_skilled_user', 'salma_worried2': 'characters/salma_worried_v2', 'noor_explain': 'characters/noor_explain',
             'bg_noor': 'backgrounds/bg_noor_day', 'salma_board': 'characters/salma_board'}.items():
    L[k] = '/home/claude/tasawy-assets/%s.webp' % p
ASPECT.update({'adam_ask': 627 / 1418, 'adam_confused': 642 / 1430, 'salma_worried2': 538 / 1415, 'noor_explain': 300 / 505, 'salma_board': 1099 / 1350})
H_NOOR = 380

def screen(inner, w, x, y, title_=''):
    return ('<div style="position:absolute;left:%dpx;top:%dpx;width:%dpx;box-sizing:border-box;background:#fff;border-radius:22px;box-shadow:0 8px 0 %s,0 20px 40px rgba(36,15,96,.14);overflow:hidden">'
            '<div style="height:34px;background:#F3EDF9;display:flex;align-items:center;gap:6px;padding:0 14px;direction:ltr">%s<span style="margin-left:auto;font:700 13px Alexandria,sans-serif;color:%s">%s</span></div>'
            '<div style="padding:16px 18px">%s</div></div>') % (x, y, w, BORDER, ''.join('<span style="width:11px;height:11px;border-radius:50%%;background:%s"></span>' % c for c in ['#FF8A65', GOLD, '#9EE0D6']), MUTED, title_, inner)

def kbd(hi_letter=None, rows=None, hi_special=None, scale=1.0):
    rows = rows or ROWS
    def k(c, w=50, special=None):
        hot = (c == hi_letter) or (special and special == hi_special)
        st = ('background:#FFF3CF;border:3px solid #E09A00;box-shadow:0 4px 0 #E09A00,0 0 0 6px rgba(255,190,33,.35)' if hot
              else 'background:#fff;border:2px solid %s;box-shadow:0 3px 0 %s' % (BORDER, BORDER))
        return '<span style="width:%dpx;height:44px;box-sizing:border-box;border-radius:10px;%s;display:grid;place-items:center;font:%s 18px Alexandria,sans-serif;color:%s">%s</span>' % (w, st, 800 if hot else 700, INK, c)
    out = '<div style="direction:ltr;align-self:center;background:#F3EDF9;border-radius:20px;padding:10px;display:flex;flex-direction:column;gap:6px;zoom:%s">' % scale
    out += '<div style="display:flex;gap:5px">%s%s</div>' % (''.join(k(c) for c in rows[0]), k('<span style="font-size:13px">⌫</span>', 110, 'back'))
    out += '<div style="display:flex;gap:5px">%s</div>' % ''.join(k(c) for c in rows[1])
    out += '<div style="display:flex;gap:5px">%s%s</div>' % (''.join(k(c) for c in rows[2]), k('<span style="font-size:13px">↵</span>', 64, 'enter'))
    out += '<div style="display:flex;gap:5px">%s</div>' % ''.join(k(c) for c in rows[3])
    out += '<div style="display:flex;gap:5px">%s%s</div></div>' % (k('<span style="font-size:14px">ع / E</span>', 100, 'lang'), k('<span style="font-size:13px">Space</span>', 380, 'space'))
    return out
EN = [list('1234567890'), list('qwertyuiop'), list('asdfghjkl'), list('zxcvbnm')]

def lettbox(c, st):
    bd, bg, tx = {'ok': (OK, OKBG, OKTX), 'next': ('#E09A00', '#FFF3CF', INK), 'todo': (BORDER, '#fff', '#B9AFCB')}[st]
    return '<span style="width:76px;height:84px;box-sizing:border-box;border-radius:18px;border:3px solid %s;background:%s;display:grid;place-items:center;font:800 40px %s;color:%s">%s</span>' % (bd, bg, HEAD, tx, c)

def spacepill():
    return '<span style="display:inline-block;width:34px;height:14px;margin:0 4px;vertical-align:middle;border-radius:999px;background:%s"></span>' % GOLD

S = []
LESSON.update(num='⁦٢-٢⁩', title='أكتب أول جملة')
T = 'الدرس 2.2 — '
# 1 story
glued = screen('<p style="margin:0;font:800 30px %s;color:%s;text-decoration:underline wavy %s;text-underline-offset:10px">أهلابكياساوي</p>' % (HEAD, INK, ORG), 300, 600, 110, 'بطاقة الترحيب')
S.append(('1 — قصة الافتتاح', T + 'الشريحة 1: قصة الافتتاح', stage(
    shadow(1094, 676, 80) + shadow(716, 680, 150) + shadow(193, 676, 90) +
    char('adam_confused', 'آدم محتار', 110, 40, 350) + char('salma_typing', 'سلمى تكتب', 400, 36, 330) + char('sawi_idle', 'ساوي', 1000, 44, 320) +
    topbar(1) + glued + scene_bubble('ساوي', 'نسيتِ المسافة يا سلمى. على مهلك، الدقّة أهمّ من السرعة.', 720, 450, 340, '٣ من ٣', 100, 26) + nextbtn(), BG, 1.5)))
# 2 explanation
def stepcard(n, big, label):
    return ('<div style="flex:1;background:#fff;border:3px solid %s;border-radius:24px;padding:14px 10px;display:flex;flex-direction:column;align-items:center;gap:8px;box-shadow:0 5px 0 %s">'
            '<span style="width:30px;height:30px;border-radius:50%%;background:%s;display:grid;place-items:center;font:800 16px Alexandria,sans-serif;color:%s">%s</span>'
            '<b style="font:800 34px/1.4 %s;color:%s">%s</b><span style="font:700 17px Alexandria,sans-serif;color:%s">%s</span></div>') % (BORDER, BORDER, GOLD, INK, n, HEAD, INK, big, MUTED, label)
arrow = '<span style="align-self:center">%s</span>' % icon('arrow', '#B9AFCB', 30)
S.append(('2 — الشرح', T + 'الشريحة 2: الشرح', stage(
    topbar(2) +
    cpanel(qtitle('من حرف، إلى كلمة، إلى جملة') +
           '<div style="display:flex;gap:10px">%s%s%s%s%s</div>' % (stepcard('١', 'س', 'حرف'), arrow, stepcard('٢', 'ساوي', 'كلمة'), arrow, stepcard('٣', 'أهلًا بك!', 'جملة')) +
           '<div style="background:#F8F6FC;border-radius:22px;padding:16px 20px;display:flex;flex-direction:column;gap:10px">'
           '<p style="margin:0;font:800 30px/1.6 %s;color:%s">أهلًا%sبك%sيا%sساوي<span style="color:%s">.</span></p>' % (HEAD, INK, spacepill(), spacepill(), spacepill(), ORG) +
           '<div style="display:flex;gap:20px;font:700 17px Alexandria,sans-serif;color:%s"><span style="display:flex;align-items:center;gap:6px">%s مسافة بعد كل كلمة</span>'
           '<span style="display:flex;align-items:center;gap:6px"><b style="color:%s;font-size:26px;line-height:0">.</b> نقطة في نهاية الجملة</span></div></div>' % (MUTED, spacepill(), ORG), height=440) +
    colchar('sawi_point', 'ساوي يشرح', H_SAWI) + colbubble('ساوي', 'ونضغط المسافة بعد كل كلمة، هكذا يقرأ الجميع ما نكتب.', '٢ من ٣') + nextbtn(), BG, 7, True)))
# 3 type the word
S.append(('3 — نشاط الكتابة الأولى', T + 'الشريحة 3: نشاط الكتابة الأولى', stage(
    topbar(3) +
    cpanel(qtitle('اكتب اسم صديقنا: ساوي', 28) +
           '<div style="display:flex;gap:10px;justify-content:center">%s%s%s%s</div>' % (lettbox('س', 'ok'), lettbox('ا', 'ok'), lettbox('و', 'next'), lettbox('ي', 'todo')) +
           kbd('و', scale=0.82), height=440) +
    plate('sawi_curious', 'ساوي يتابع') + colbubble('ساوي', 'اتبع المفتاح المضيء.') + nextbtn(), BG, 7, True)))
# 4 type the sentence
caret = '<span style="display:inline-block;width:3px;height:34px;background:%s;vertical-align:middle;margin:0 2px"></span>' % PUR
S.append(('4 — نشاط كتابة الجملة', T + 'الشريحة 4: نشاط كتابة الجملة', stage(
    topbar(4) +
    cpanel(qtitle('اكتب جملة الترحيب كاملة.', 28) +
           '<div style="background:#F8F6FC;border-radius:20px;padding:10px 18px;font:700 20px Alexandria,sans-serif;color:%s">المطلوب: <b style="font:800 24px %s;color:%s">أهلًا بك يا ساوي.</b></div>' % (MUTED, HEAD, INK) +
           '<div style="border:3px solid %s;border-radius:20px;padding:12px 18px;font:800 32px/1.4 %s;color:%s;background:#fff">أهلًا%sبك%sيا%s</div>' % (PUR, HEAD, INK, spacepill(), spacepill(), caret) +
           kbd(None, hi_special='space', scale=0.7), height=440) +
    plate('sawi_curious', 'ساوي يتابع') + colbubble('ساوي', 'لا تنسَ المسافات والنقطة.') + nextbtn(), BG, 7, True)))
# 5 switch language
S.append(('5 — تبديل اللغة', T + 'الشريحة 5: تبديل اللغة', stage(
    topbar(5) +
    cpanel('<div style="display:flex;align-items:center;justify-content:space-between">%s<span style="direction:ltr;display:flex;align-items:center;gap:8px;background:#E6F7EF;border:3px solid %s;border-radius:999px;padding:6px 16px;font:800 18px Alexandria,sans-serif;color:%s">ع %s EN</span></div>' % (
               qtitle('اضغط مفتاح اللغة، ثم اكتب Hello', 28), OK, OKTX, icon('arrow', OKTX, 18).replace('M19 12H5', 'M5 12h14').replace('M11 6l-6 6 6 6', 'M13 6l6 6-6 6')) +
           '<div style="display:flex;gap:10px;justify-content:center;direction:ltr">%s%s%s%s%s</div>' % (lettbox('H', 'ok'), lettbox('e', 'ok'), lettbox('l', 'next'), lettbox('l', 'todo'), lettbox('o', 'todo')) +
           kbd('l', EN, scale=0.92), height=440) +
    colchar('adam_point', 'آدم يشير', H_KID, True) + colbubble('آدم', 'ساوي يحبّ اللغتين!') + nextbtn(), BG, 7, True)))
# 6 safety at Grandma Noor's
S.append(('6 — درس أمان', T + 'الشريحة 6: درس أمان', stage(
    shadow(1094, 676, 90) + shadow(700, 680, 80) + shadow(193, 676, 90) +
    char('noor_explain', 'الجدة نور تشرح', 70, 44, 380) + char('adam_ask', 'آدم يسأل', 520, 40, 350) + char('sawi_idle', 'ساوي', 1000, 44, 320) +
    topbar(6) + scene_bubble('الجدة نور', 'العنوان ورقم الهاتف واسم المدرسة معلومات خاصة. لا نكتبها على الكمبيوتر أو الإنترنت إلا مع والدينا.', 40, 680, 120, '٢ من ٣', 100, 23) + nextbtn(), 'bg_noor', 1.5)))
# 7 quiz correct
S.append(('7 — اختبار (إجابة صحيحة)', T + 'الشريحة 7: اختبار سريع', stage(
    topbar(7) +
    cpanel(qtitle('ماذا نضغط بين كل كلمتين؟') + option('المسافة', 'ok') + option('الإدخال ↵', letter='٢') + option('المسح ⌫', letter='٣'), height=400) +
    colchar('sawi_celebrate', 'ساوي يحتفل', H_SAWI) + feedcard('ok', 'صحيح!', 'المسافة تفصل الكلمات حتى نقرأها.') + nextbtn(), BG, 7, True)))
# 8 quiz try again
S.append(('8 — اختبار (حاول مرة أخرى)', T + 'الشريحة 8: اختبار سريع', stage(
    topbar(8) +
    cpanel(qtitle('أيّ معلومة لا نكتبها على الإنترنت إلا مع والدينا؟') + option('عنوان البيت', letter='١') + option('لوني المفضّل', 'no') + option('اسم لعبتي المفضّلة', letter='٣'), height=400) +
    plate('sawi_encourage', 'ساوي يشجّع') + feedcard('no', 'جرّب مرة أخرى', 'لوني ولعبتي المفضّلة يمكن مشاركتهما. أمّا العنوان فمعلومة خاصة.') + nextbtn(), BG, 7, True)))
# 9 off-screen
S.append(('9 — نشاط بلا شاشة', T + 'الشريحة 9: نشاط بلا شاشة', stage(
    topbar(9) +
    offscreen('رسالة لمن تحب', [(1, 'اكتب جملة جميلة على ورقة لأحد أفراد أسرتك.'), (2, 'اترك مسافة بين الكلمات، ونقطة في آخر الجملة.'), (3, 'اقرأها له بصوت عالٍ.')],
              'لا تستعجلوا السرعة في الكتابة. الطفل يبني الدقّة أولًا.') +
    colchar('salma_board', 'سلمى تحمل لوحة', H_KID) + colbubble('سلمى', 'سأكتب رسالة لجدّتي نور!') + nextbtn(), BG, 7, True)))
# 10 closing
S.append(('10 — الختام', T + 'الشريحة 10: الختام', stage(
    topbar(10) + closing('كتبت جملة الترحيب بدقّة!', 'حصلت على نجمة الدرس ⁦٢-٢⁩', 'sawi_celebrate', 'لكن أين نضعها حتى لا تضيع؟ هذا درسنا القادم.', '١ من ١'), BG, 2)))
S22 = S

# ================= lesson 2.3 =================
S = []
LESSON.update(num='⁦٢-٣⁩', title='الملفات والمجلدات')
T = 'الدرس 2.3 — '
def doc(fill, inner='', s=56):
    return sv('<path d="M14 6h24l12 12v38a2 2 0 01-2 2H14a2 2 0 01-2-2V8a2 2 0 012-2z" fill="#fff" stroke="%s" stroke-width="3" stroke-linejoin="round"></path><path d="M38 6v12h12" fill="%s" stroke="%s" stroke-width="3" stroke-linejoin="round"></path>%s' % (fill, fill, fill, inner), s)
SUN = '<circle cx="31" cy="38" r="8" fill="#FFBE21"></circle>'
HOUSE = '<path d="M20 44l11-10 11 10v8H20z" fill="#FF8A65"></path>'
CAT = '<rect x="19" y="28" width="24" height="22" rx="3" fill="#B9D7FF"></rect><circle cx="31" cy="40" r="6" fill="#8C84A3"></circle><path d="M26 35l2-4 2 4M32 35l2-4 2 4" fill="#8C84A3"></path>'
GARDEN = '<rect x="19" y="28" width="24" height="22" rx="3" fill="#B9D7FF"></rect><path d="M19 50v-8c5-4 9-4 12 0s8 4 12 0v8z" fill="#4CB36B"></path>'
LINES = '<path d="M20 30h22M20 37h22M20 44h16" stroke="#B9AFCB" stroke-width="3" stroke-linecap="round"></path>'
def folder(color, s=64):
    return sv('<path d="M6 16a4 4 0 014-4h14l6 6h24a4 4 0 014 4v28a4 4 0 01-4 4H10a4 4 0 01-4-4z" fill="%s"></path><path d="M6 24h52v26a4 4 0 01-4 4H10a4 4 0 01-4-4z" fill="#fff" opacity=".28"></path>' % color, s)
def ficon(svgc, name, st=None, w=96):
    bd = OK if st == 'ok' else ('#E09A00' if st == 'sel' else 'transparent')
    bg = OKBG if st == 'ok' else ('#FFF3CF' if st == 'sel' else 'transparent')
    return '<div style="width:%dpx;display:flex;flex-direction:column;align-items:center;gap:4px;border:2px solid %s;background:%s;border-radius:14px;padding:6px 2px"><span>%s</span><span style="font:700 14px/1.3 Alexandria,sans-serif;color:%s;text-align:center">%s</span></div>' % (w, bd, bg, svgc, INK, name)
BIN = sv('<path d="M16 20h32l-3 34a3 3 0 01-3 3H22a3 3 0 01-3-3z" fill="#DDF0FB" stroke="%s" stroke-width="3" stroke-linejoin="round"></path><path d="M12 20h40M26 14h12" stroke="%s" stroke-width="3" stroke-linecap="round"></path><path d="M27 28v22M37 28v22" stroke="#7CC3EA" stroke-width="3" stroke-linecap="round"></path>' % (INK, INK), 72)
# 1 story: messy desktop
messy = screen('<div style="display:grid;grid-template-columns:repeat(4,80px);gap:8px 10px;direction:rtl">' + ''.join(
    ficon(doc(c, i, 40), n, w=80) for c, i, n in [('#B9AFCB', LINES, '123'), ('#FF8A65', '', 'ججج'), ('#7CC3EA', SUN, 'جديد ٥'), ('#B9AFCB', '', 'ملف'), ('#9EE0D6', LINES, 'ااا'),
                                                   ('#FFBE21', '', 'جديد ٢'), ('#F7A9C4', CAT, '٧٧٧'), ('#B9AFCB', LINES, 'بلا اسم')]) + '</div>', 380, 730, 100, 'سطح المكتب')
S.append(('1 — قصة الافتتاح', T + 'الشريحة 1: قصة الافتتاح', stage(
    shadow(1094, 676, 80) + shadow(640, 680, 70) + shadow(193, 676, 90) +
    char('adam_confused', 'آدم محتار', 110, 40, 350) + char('salma_thinking', 'سلمى تفكّر', 570, 40, 350) + char('sawi_idle', 'ساوي', 1000, 44, 320) +
    topbar(1) + messy + scene_bubble('ساوي', 'هذه فوضى! نحتاج أن نرتّب أشياءنا مثل غرفتكم.', 580, 420, 330, '٣ من ٣', 100, 26) + nextbtn(), BG, 1.5)))
# 2 file vs folder
def namechip(t, good):
    c = OK if good else NO
    return '<span style="display:flex;align-items:center;gap:8px;background:%s;border:3px solid %s;border-radius:16px;padding:8px 14px;font:800 19px Alexandria,sans-serif;color:%s"><span style="width:26px;height:26px;border-radius:50%%;background:%s;display:grid;place-items:center">%s</span>«%s»</span>' % (
        OKBG if good else '#FDECEC', c, OKTX if good else '#B3261E', c, icon('check' if good else 'x', '#fff', 16), t)
def analog(img_html, big, sub, bg, bd):
    return ('<div style="flex:1;background:%s;border:3px solid %s;border-radius:26px;padding:14px;display:flex;align-items:center;gap:14px">%s'
            '<div><b style="display:block;font:800 30px/1.4 %s;color:%s">%s</b><span style="font:700 19px Alexandria,sans-serif;color:%s">%s</span></div></div>') % (bg, bd, img_html, HEAD, INK, big, MUTED, sub)
S.append(('2 — الشرح: الملف والمجلد', T + 'الشريحة 2: الملف والمجلد', stage(
    topbar(2) +
    cpanel(qtitle('الملف مثل الورقة، والمجلد مثل الدرج') +
           '<div style="display:flex;gap:14px">%s%s</div>' % (
               analog(doc('#7CC3EA', SUN, 110), 'ملف', 'رسمة أو صورة أو كتابة', '#DDF0FB', '#7CC3EA'),
               analog('<img src="%s" alt="درج فيه أوراق" style="height:88px">' % u('p_drawer'), 'مجلد', 'للملفات المتشابهة', '#FFF3CF', GOLD)) +
           '<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap"><b style="font:800 20px Alexandria,sans-serif;color:%s">أعطِ كل ملف اسمًا واضحًا:</b>%s%s</div>' % (INK, namechip('بطاقة ساوي', True), namechip('123', False)), height=440) +
    colchar('sawi_point', 'ساوي يشرح', H_SAWI) + colbubble('ساوي', 'المجلد مثل الدرج، نضع فيه الملفات المتشابهة.', '٢ من ٣') + nextbtn(), BG, 7, True)))
# 3 recycle bin
flowarrow = lambda t, back=False: ('<div style="display:flex;flex-direction:column;align-items:center;gap:4px">%s<span style="font:800 16px Alexandria,sans-serif;color:%s">%s</span></div>' % (
    icon('arrow', ORG if not back else OK, 40) if not back else icon('arrow', OK, 40).replace('M19 12H5', 'M5 12h14').replace('M11 6l-6 6 6 6', 'M13 6l6 6-6 6'), ORG if not back else OKTX, t))
S.append(('3 — الشرح: سلة المحذوفات', T + 'الشريحة 3: سلة المحذوفات', stage(
    topbar(3) +
    cpanel(qtitle('المحذوف يذهب أولًا إلى سلة المحذوفات') +
           '<div style="display:flex;align-items:center;justify-content:center;gap:28px;background:#F8F6FC;border-radius:26px;padding:24px">'
           '%s<div style="display:flex;flex-direction:column;gap:18px">%s%s</div><div style="display:flex;flex-direction:column;align-items:center;gap:6px">%s<b style="font:800 19px Alexandria,sans-serif;color:%s">سلة المحذوفات</b></div></div>' % (
               ficon(doc('#F7A9C4', SUN, 80), 'رسمة الوردة', w=130), flowarrow('حذف'), flowarrow('استرجاع', True), BIN, INK) +
           '<div style="display:flex;align-items:center;gap:12px;background:#FFF3CF;border-radius:20px;padding:12px 18px">%s<p style="margin:0;font:700 19px/1.6 Alexandria,sans-serif;color:%s">نستطيع استرجاعه، ما دمنا لم نفرّغ السلة.</p></div>' % (icon('retry', INK, 26), INK), height=440) +
    colchar('sawi_point', 'ساوي يشرح', H_SAWI) + colbubble('ساوي', 'إذا حذفنا ملفًا، يذهب أولًا إلى السلة.', '١ من ٢') + nextbtn(), BG, 7, True)))
# 4 sort files into folders
def fzone(color, name, files):
    return ('<div style="flex:1;border:3px dashed %s;border-radius:22px;background:#fff;padding:10px;display:flex;flex-direction:column;align-items:center;gap:6px;min-height:178px">'
            '%s<b style="font:800 19px %s;color:%s">%s</b><div style="display:flex;gap:4px">%s</div></div>') % (color, folder(color, 54), HEAD, INK, name, files)
S.append(('4 — نشاط ترتيب الملفات', T + 'الشريحة 4: نشاط ترتيب الملفات', stage(
    topbar(4) +
    cpanel(qtitle('اسحب كل ملف إلى المجلد المناسب.', 28) +
           '<div style="display:flex;gap:12px">%s%s%s</div>' % (
               fzone('#FFBE21', 'رسوماتي', ficon(doc('#FFBE21', SUN, 40), 'شمس', 'ok', 74)),
               fzone('#7CC3EA', 'صوري', ficon(doc('#7CC3EA', CAT, 40), 'قطة', 'ok', 74)),
               fzone('#FF8A65', 'قصصي', ficon(doc('#FF8A65', LINES, 40), 'الأرنب', 'ok', 74))) +
           '<div style="background:#F3EDF9;border-radius:20px;padding:10px;display:flex;justify-content:center;gap:16px">%s%s%s</div>' % (
               ficon(doc('#FFBE21', HOUSE, 48), 'رسمة البيت', 'sel'), ficon(doc('#7CC3EA', GARDEN, 48), 'صورة الحديقة'), ficon(doc('#FF8A65', LINES, 48), 'قصة البحر')), height=440) +
    plate('sawi_curious', 'ساوي يتابع') + colbubble('ساوي', 'انظر إلى صورة الملف جيدًا.') + nextbtn(), BG, 7, True)))
# 5 make a new folder
newf = ('<div style="display:flex;flex-direction:column;align-items:center;gap:6px">%s'
        '<span style="border:3px solid %s;border-radius:12px;padding:4px 10px;font:800 17px Alexandria,sans-serif;color:%s;background:#fff">بطاقة التر%s</span></div>') % (folder(GOLD, 70), PUR, INK, caret.replace('34px', '20px'))
S.append(('5 — نشاط إنشاء مجلد', T + 'الشريحة 5: نشاط إنشاء مجلد', stage(
    topbar(5) +
    cpanel(qtitle('أنشئ مجلدًا جديدًا، وسمِّه: بطاقة الترحيب', 26) +
           '<div style="display:flex;align-items:center;gap:12px;background:#F8F6FC;border-radius:16px;padding:8px 12px">'
           '<span style="display:flex;align-items:center;gap:8px;background:%s;color:#fff;border-radius:12px;padding:8px 14px;font:800 16px Alexandria,sans-serif;box-shadow:0 4px 0 %s">%s مجلد جديد</span>'
           '<span style="font:700 15px Alexandria,sans-serif;color:%s">اقتراح للاسم:</span><span style="background:#fff;border:2px solid %s;border-radius:999px;padding:4px 14px;font:800 15px Alexandria,sans-serif;color:%s">بطاقة الترحيب</span></div>' % (PUR, INK, icon('plus' if False else 'home', '#fff', 18).replace('M4 11l8-7 8 7', 'M12 5v14').replace('M6 10v10h12V10', 'M5 12h14'), MUTED, BORDER, PUR) +
           '<div style="display:flex;align-items:flex-start;justify-content:center;gap:50px;padding:6px 0">%s%s</div>' % (newf, ficon(doc('#F7A9C4', HOUSE, 60), 'بطاقة ساوي', w=110)) +
           kbd('ر', scale=0.6), height=440) +
    plate('sawi_curious', 'ساوي يتابع') + colbubble('ساوي', 'ثم انقل إليه ملف «بطاقة ساوي».') + nextbtn(), BG, 7, True)))
# 6 restore from the bin
binwin = ('<div style="border:3px solid %s;border-radius:22px;overflow:hidden"><div style="display:flex;align-items:center;gap:10px;background:#DDF0FB;padding:8px 14px">%s<b style="font:800 19px %s;color:%s">سلة المحذوفات</b></div>'
          '<div style="display:flex;align-items:center;gap:24px;padding:18px 22px;background:#fff">%s%s'
          '<span style="margin-right:auto;display:flex;align-items:center;gap:8px;background:%s;color:#fff;border-radius:14px;padding:12px 20px;font:800 19px Alexandria,sans-serif;box-shadow:0 5px 0 %s,0 0 0 6px rgba(22,163,111,.22)">%sاسترجاع</span></div></div>') % (
    '#7CC3EA', BIN.replace('width="72" height="72"', 'width="34" height="34"'), HEAD, INK, ficon(doc('#F7A9C4', SUN, 60), 'رسمة الوردة', 'sel', 110), ficon(doc('#B9AFCB', LINES, 60), 'ملف قديم', w=110), OK, OKTX, icon('retry', '#fff', 20))
S.append(('6 — نشاط سلة المحذوفات', T + 'الشريحة 6: نشاط سلة المحذوفات', stage(
    topbar(6) +
    cpanel(qtitle('افتح السلة، واختر الرسمة، واضغط «استرجاع».', 26) + binwin +
           '<div style="display:flex;gap:10px">%s%s%s</div>' % (step('١', 'افتح السلة'), step('٢', 'اختر الرسمة'), step('٣', 'اضغط استرجاع')), height=440) +
    colchar('salma_worried2', 'سلمى قلقة', H_KID) + colbubble('سلمى', 'حذفت رسمة الوردة بالخطأ! هل تساعدني؟') + nextbtn(), BG, 7, True)))
# 7 quiz correct
S.append(('7 — اختبار (إجابة صحيحة)', T + 'الشريحة 7: اختبار سريع', stage(
    topbar(7) +
    cpanel(qtitle('أيّ اسم أفضل لرسمة بيتك؟') + option('«رسمة بيتي»', 'ok') + option('«123»', letter='٢') + option('«جديد»', letter='٣'), height=400) +
    colchar('sawi_celebrate', 'ساوي يحتفل', H_SAWI) + feedcard('ok', 'صحيح!', 'الاسم الواضح يساعدك أن تجدها بسرعة.') + nextbtn(), BG, 7, True)))
# 8 quiz try again
S.append(('8 — اختبار (حاول مرة أخرى)', T + 'الشريحة 8: اختبار سريع', stage(
    topbar(8) +
    cpanel(qtitle('حذفتَ ملفًا بالخطأ. أين تبحث عنه أولًا؟') + option('في سلة المحذوفات', letter='١') + option('لقد اختفى إلى الأبد', 'no') + option('في الطابعة', letter='٣'), height=400) +
    plate('sawi_encourage', 'ساوي يشجّع') + feedcard('no', 'جرّب مرة أخرى', 'لا تقلق، الملف المحذوف يذهب أولًا إلى السلة.') + nextbtn(), BG, 7, True)))
# 9 off-screen
S.append(('9 — نشاط بلا شاشة', T + 'الشريحة 9: نشاط بلا شاشة', stage(
    topbar(9) +
    offscreen('رتّب «مجلداتك» في البيت', [(1, 'ضع أدواتك وكتبك وألعابك في أدراج أو صناديق.'), (2, 'اكتب على كل واحد اسمًا: ألوان، كتب، ألعاب.'), (3, 'هكذا يعمل المجلد!')],
              'اسألوا طفلكم وهو يرتّب: في أيّ «مجلد» نضع هذا الشيء؟ ولماذا؟') +
    colchar('adam_confident', 'آدم', H_KID) + colbubble('آدم', 'سأرتّب أدراجي مثل المجلدات!') + nextbtn(), BG, 7, True)))
# 10 closing
S.append(('10 — الختام', T + 'الشريحة 10: الختام', stage(
    topbar(10) + closing('الآن أشياؤنا مرتّبة!', 'حصلت على نجمة الدرس ⁦٢-٣⁩', 'sawi_celebrate', 'في الدرس القادم نرسم بطاقة الترحيب ونزيّنها.', '١ من ١'), BG, 2)))
S23 = S

import json
for prefix, SS in [('L22', S22), ('L23', S23)]:
    TT = []
    for i, (bt, t, b) in enumerate(SS, 1):
        name = '%s-%02d' % (prefix, i)
        save(name, t, b); TT.append((name, bt))
    json.dump(TT, open('/home/claude/tools/%s_titles.json' % prefix.lower(), 'w', encoding='utf-8'), ensure_ascii=False)
print('ok', len(S22), len(S23))
