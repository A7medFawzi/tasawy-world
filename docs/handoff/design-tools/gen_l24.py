import sys
_src = open('/home/claude/tools/gen_l22_23.py', encoding='utf-8').read()
exec(_src[:_src.index('\nS = []\n')])
_l14 = open('/home/claude/tools/gen_l14.py', encoding='utf-8').read()
exec(_l14[_l14.index('def ICON'):_l14.index('def actcard')])
exec(_src[_src.index('def doc(fill'):_src.index('def ficon')])
LESSON.update(num='⁦٢-٤⁩', title='أرسم بالكمبيوتر')
T = 'الدرس 2.4 — '
TOOLS = {
 'brush': ('الفرشاة', 'نرسم بها', '<path d="M14 4l6 6-9 9H5v-6z"></path><path d="M12 6l6 6"></path>'),
 'eraser': ('الممحاة', 'تمسح جزءًا صغيرًا', '<path d="M4 15l9-9 7 7-7 7H8z"></path><path d="M9 11l6 6M8 20h12"></path>'),
 'bucket': ('دلو التلوين', 'يملأ مساحة بلون', '<path d="M5 11l7-7 7 7-7 7z"></path><path d="M19 14c1 1.6 1.5 2.6 1.5 3.3a1.5 1.5 0 01-3 0c0-.7.5-1.7 1.5-3.3z"></path>'),
 'shapes': ('الأشكال', 'دائرة أو مربع بسهولة', '<circle cx="8" cy="8" r="4"></circle><rect x="12" y="12" width="8" height="8" rx="1"></rect>'),
 'undo': ('التراجع', 'يلغي آخر خطوة', '<path d="M9 14L4 9l5-5"></path><path d="M4 9h10.5a5.5 5.5 0 010 11H11"></path>'),
}
def ticon(k, color=INK, s=30):
    return '<svg width="%d" height="%d" viewBox="0 0 24 24" fill="none" stroke="%s" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">%s</svg>' % (s, s, color, TOOLS[k][2])
def toolbtn(k, state=None, s=56):
    if state == 'hot':
        st = 'background:#FFF3CF;border:3px solid #E09A00;box-shadow:0 4px 0 #E09A00,0 0 0 7px rgba(255,190,33,.35)'
    elif state == 'on':
        st = 'background:#EDE6F9;border:3px solid %s;box-shadow:0 4px 0 %s' % (PUR, PUR)
    else:
        st = 'background:#fff;border:2px solid %s;box-shadow:0 3px 0 %s' % (BORDER, BORDER)
    return '<span aria-label="%s" style="width:%dpx;height:%dpx;box-sizing:border-box;border-radius:16px;%s;display:grid;place-items:center">%s</span>' % (TOOLS[k][0], s, s, st, ticon(k, INK, s // 2))
SUNART = '<circle cx="150" cy="110" r="46" fill="#FFBE21"></circle>' + ''.join('<rect x="147" y="30" width="6" height="22" rx="3" fill="#FFBE21" transform="rotate(%d 150 110)"></rect>' % a for a in range(0, 360, 45))
SCRIBBLE = '<path d="M40 190 C 110 60, 190 230, 270 70" fill="none" stroke="#262039" stroke-width="12" stroke-linecap="round"></path>'
def paint(art, tools_state=None, w=420, h=250, cursor=None):
    tools_state = tools_state or {}
    bar = ''.join(toolbtn(k, tools_state.get(k), 48) for k in ['brush', 'eraser', 'bucket', 'shapes', 'undo'])
    cur = (CURSOR % (cursor[0], cursor[1], INK)) if cursor else ''
    return ('<div style="position:relative;display:flex;gap:10px;background:#F3EDF9;border-radius:22px;padding:10px">'
            '<div style="display:flex;flex-direction:column;gap:6px">%s</div>'
            '<div style="flex:1;background:#fff;border-radius:16px;overflow:hidden;display:grid;place-items:center"><svg width="%d" height="%d" viewBox="0 0 320 250" aria-hidden="true">%s</svg></div>%s</div>') % (bar, w, h, art, cur)

S = []
# 1 story
spoiled = screen('<svg width="260" height="190" viewBox="0 0 320 250" aria-hidden="true">%s%s</svg>' % (SUNART, SCRIBBLE), 300, 640, 104, 'لوحة الرسم')
S.append(('1 — قصة الافتتاح', T + 'الشريحة 1: قصة الافتتاح', stage(
    shadow(1110, 676, 80) + shadow(720, 680, 80) + shadow(193, 676, 90) +
    char('adam_idle', 'آدم', 120, 40, 350) + char('salma_worried2', 'سلمى حزينة', 480, 40, 350) + char('sawi_idle', 'ساوي', 1000, 44, 320) +
    topbar(1) + spoiled + scene_bubble('ساوي', 'لا تحزني. عندي زرّ سحري اسمه التراجع!', 700, 440, 340, '٤ من ٤', 100, 26) + nextbtn(), BG, 1.5)))
# 2 tools
def toolcard(k, hot=False):
    n, d, _ = TOOLS[k]
    return ('<div style="flex:1;background:%s;border:3px solid %s;border-radius:22px;padding:14px 8px;display:flex;flex-direction:column;align-items:center;gap:8px;box-shadow:0 5px 0 %s;text-align:center">%s'
            '<b style="font:800 20px/1.4 %s;color:%s">%s</b><span style="font:700 15px/1.5 Alexandria,sans-serif;color:%s">%s</span></div>') % (
        '#FFF3CF' if hot else '#fff', '#E09A00' if hot else BORDER, '#E09A00' if hot else BORDER, toolbtn(k, 'hot' if hot else None, 60), HEAD, INK, n, MUTED, d)
S.append(('2 — الشرح: أدوات الرسم', T + 'الشريحة 2: أدوات الرسم', stage(
    topbar(2) +
    cpanel(qtitle('أدوات الرسم') + '<div style="display:flex;gap:10px">%s</div>' % ''.join(toolcard(k, k == 'undo') for k in ['brush', 'eraser', 'bucket', 'shapes', 'undo']) +
           '<div style="display:flex;align-items:center;gap:14px;background:#FFF3CF;border-radius:20px;padding:14px 18px">%s<p style="margin:0;font:700 20px/1.6 Alexandria,sans-serif;color:%s">زرّ التراجع يلغي آخر خطوة فعلناها، مهما كانت.</p></div>' % (ticon('undo', INK, 32), INK), height=440) +
    colchar('sawi_point', 'ساوي يشرح', H_SAWI) + colbubble('ساوي', 'أمّا زرّ التراجع فيلغي آخر خطوة فعلناها.', '٥ من ٥') + nextbtn(), BG, 7, True)))
# 3 try undo
S.append(('3 — تجربة التراجع', T + 'الشريحة 3: تجربة التراجع', stage(
    topbar(3) +
    cpanel(qtitle('ساعد سلمى! اضغط زرّ التراجع.', 28) + paint(SUNART + SCRIBBLE, {'undo': 'hot'}, 480, 300, (722, 262)), height=440) +
    colchar('salma_worried2', 'سلمى قلقة', H_KID) + colbubble('سلمى', 'أرجوك، أعد لي شمسي!') + nextbtn(), BG, 7, True)))
# 4 practice tasks
def task(t, st):
    if st == 'done':
        mark = '<span style="width:34px;height:34px;flex:none;border-radius:50%%;background:%s;display:grid;place-items:center">%s</span>' % (OK, icon('check', '#fff', 20))
        col = OKTX
    elif st == 'now':
        mark = '<span style="width:34px;height:34px;flex:none;border-radius:50%%;background:%s;display:grid;place-items:center;font:800 17px Alexandria,sans-serif;color:%s">٣</span>' % (GOLD, INK)
        col = INK
    return '<div style="display:flex;align-items:center;gap:10px;background:%s;border-radius:16px;padding:10px 12px"><span>%s</span><span style="font:700 17px/1.5 Alexandria,sans-serif;color:%s">%s</span></div>' % (
        OKBG if st == 'done' else '#FFF3CF', mark, col, t)
art4 = '<circle cx="110" cy="120" r="60" fill="#7CC3EA" stroke="#262039" stroke-width="5"></circle><path d="M200 70 C 240 110, 220 160, 270 190" fill="none" stroke="#FF8A65" stroke-width="12" stroke-linecap="round" stroke-dasharray="1 0"></path><rect x="236" y="96" width="30" height="20" rx="4" fill="#fff" stroke="#262039" stroke-width="3" transform="rotate(-35 251 106)"></rect>'
S.append(('4 — تمرين الأدوات', T + 'الشريحة 4: تمرين الأدوات', stage(
    topbar(4) +
    cpanel(qtitle('ثلاث مهام صغيرة', 28) +
           '<div style="display:flex;gap:14px;align-items:stretch">%s<div style="width:250px;flex:none;display:flex;flex-direction:column;gap:10px">%s%s%s</div></div>' % (
               paint(art4, {'eraser': 'on'}, 300, 250), task('ارسم دائرة بأداة الأشكال.', 'done'), task('لوّنها بدلو التلوين.', 'done'), task('ارسم خطًّا بالفرشاة، ثم امسحه بالممحاة.', 'now')), height=440) +
    plate('sawi_curious', 'ساوي يتابع') + colbubble('ساوي', 'بقيت مهمة واحدة: امسح الخطّ بالممحاة.') + nextbtn(), BG, 7, True)))
# 5 unit project: the welcome card
kidart = ('<circle cx="70" cy="60" r="26" fill="#FFBE21"></circle><path d="M150 150l50-44 50 44v60h-100z" fill="#FF8A65"></path><rect x="186" y="170" width="28" height="40" rx="4" fill="#fff"></rect>'
          '<path d="M40 210c20-30 40-30 60 0" fill="none" stroke="#4CB36B" stroke-width="8" stroke-linecap="round"></path><circle cx="70" cy="190" r="10" fill="#F27BA8"></circle><circle cx="270" cy="70" r="8" fill="#9EE0D6"></circle>')
card = ('<div style="flex:1;background:#FFFBF2;border:4px solid %s;border-radius:24px;padding:14px;display:flex;flex-direction:column;gap:10px;box-shadow:0 6px 0 %s">'
        '<div style="background:#fff;border:3px dashed #B9AFCB;border-radius:16px;display:grid;place-items:center;height:236px"><svg width="360" height="226" viewBox="0 0 320 230" aria-hidden="true">%s</svg></div>'
        '<p style="margin:0;text-align:center;font:800 22px/1.5 %s;color:%s">أهلًا بك يا ساوي في حيّ المستكشفين!</p>'
        '<p style="margin:0;text-align:left;font:700 18px Alexandria,sans-serif;color:%s">من: <b style="color:%s">لولو</b></p></div>') % (GOLD, GOLD, kidart, HEAD, INK, MUTED, PUR)
side5 = ('<div style="width:150px;flex:none;display:flex;flex-direction:column;gap:8px;align-items:center;justify-content:center">'
         '<div style="display:grid;grid-template-columns:repeat(2,56px);gap:8px">%s</div>'
         '<div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center;width:130px">%s</div>'
         '<span style="margin-top:8px;display:flex;align-items:center;gap:6px;background:%s;color:#fff;border-radius:999px;padding:10px 18px;font:800 18px Alexandria,sans-serif;box-shadow:0 4px 0 %s">%sانتهيت</span></div>') % (
    ''.join(toolbtn(k, 'on' if k == 'brush' else None, 56) for k in ['brush', 'eraser', 'bucket', 'shapes']),
    ''.join('<span style="width:24px;height:24px;border-radius:50%%;background:%s;%s"></span>' % (c, 'outline:3px solid %s;outline-offset:2px' % PUR if c == '#FF8A65' else '') for c in ['#FFBE21', '#FF8A65', '#4CB36B', '#7CC3EA', '#F27BA8', '#262039']),
    OK, OKTX, icon('check', '#fff', 18))
S.append(('5 — مشروع الوحدة: بطاقة الترحيب', T + 'الشريحة 5: مشروع الوحدة', stage(
    topbar(5) +
    cpanel('<div style="display:flex;gap:16px;height:100%%">%s%s</div>' % (card, side5), height=480) +
    colchar('sawi_point', 'ساوي', H_SAWI, True) + colbubble('ساوي', 'ارسم أي شيء تحبّه، ووقّع باسمك في المنصّة.', '١ من ١') + nextbtn(), BG, 7, True)))
# 6 save
dialog = ('<div style="border:3px solid %s;border-radius:22px;overflow:hidden;background:#fff">'
          '<div style="background:#F3EDF9;padding:10px 16px;display:flex;align-items:center;gap:10px">%s<b style="font:800 20px %s;color:%s">احفظ بطاقتك</b></div>'
          '<div style="padding:16px 18px;display:flex;flex-direction:column;gap:14px">'
          '<label style="display:flex;align-items:center;gap:14px"><span style="width:110px;font:800 17px Alexandria,sans-serif;color:%s">اسم الملف</span>'
          '<span style="flex:1;border:3px solid %s;border-radius:14px;padding:10px 14px;font:800 20px Alexandria,sans-serif;color:%s">بطاقة ترحيب بساوي</span></label>'
          '<label style="display:flex;align-items:center;gap:14px"><span style="width:110px;font:800 17px Alexandria,sans-serif;color:%s">المجلد</span>'
          '<span style="flex:1;display:flex;align-items:center;gap:10px;border:3px solid %s;border-radius:14px;padding:6px 14px;font:800 20px Alexandria,sans-serif;color:%s">%sبطاقة الترحيب</span></label>'
          '<div style="display:flex;align-items:center;gap:14px"><span style="display:flex;align-items:center;gap:8px;background:%s;color:#fff;border-radius:14px;padding:12px 22px;font:800 19px Alexandria,sans-serif;box-shadow:0 5px 0 %s">%sاحفظ</span>'
          '<span style="display:flex;align-items:center;gap:8px;background:%s;border:2px solid %s;border-radius:999px;padding:8px 14px;font:800 16px Alexandria,sans-serif;color:%s">%sتمّ الحفظ</span></div></div></div>') % (
    BORDER, ICON('save', PUR, 26), HEAD, INK, MUTED, BORDER, INK, MUTED, BORDER, INK, folder(GOLD, 36), PUR, INK, ICON('save', '#fff', 20), OKBG, OK, OKTX, icon('check', OKTX, 16))
S.append(('6 — حفظ العمل', T + 'الشريحة 6: حفظ العمل', stage(
    topbar(6) +
    cpanel(qtitle('سمِّ بطاقتك اسمًا واضحًا، وضعها في مجلدها.', 26) + dialog +
           '<p style="margin:0;font:700 16px/1.7 Alexandria,sans-serif;color:%s">تُحفظ البطاقة في حساب عائلتك، ويمكن طباعتها أو تنزيلها صورة.</p>' % MUTED, height=440) +
    colchar('salma_celebrate', 'سلمى فرحانة', H_KID) + colbubble('سلمى', 'حفظتها! لن تضيع مثل وردتي.') + nextbtn(), BG, 7, True)))
# 7 quiz try again
S.append(('7 — اختبار (حاول مرة أخرى)', T + 'الشريحة 7: اختبار سريع', stage(
    topbar(7) +
    cpanel(qtitle('أيّ زرّ يلغي آخر خطوة فعلتها؟') + option('التراجع', letter='١') + option('الممحاة', 'no') + option('دلو التلوين', letter='٣'), height=400) +
    plate('sawi_encourage', 'ساوي يشجّع') + feedcard('no', 'جرّب مرة أخرى', 'الممحاة تمسح جزءًا بيدك، لكنّ التراجع يلغي الخطوة كلّها بضغطة.') + nextbtn(), BG, 7, True)))
# 8 quiz correct
S.append(('8 — اختبار (إجابة صحيحة)', T + 'الشريحة 8: اختبار سريع', stage(
    topbar(8) +
    cpanel(qtitle('لماذا نحفظ رسمتنا؟') + option('حتى لا تضيع إذا أغلقنا البرنامج', 'ok') + option('حتى تصبح ألوانها أجمل', letter='٢') + option('لا داعي للحفظ', letter='٣'), height=400) +
    colchar('sawi_celebrate', 'ساوي يحتفل', H_SAWI) + feedcard('ok', 'أحسنت!', 'الحفظ يرسل الرسمة إلى التخزين.') + nextbtn(), BG, 7, True)))
# 9 off-screen
S.append(('9 — نشاط بلا شاشة', T + 'الشريحة 9: نشاط بلا شاشة', stage(
    topbar(9) +
    offscreen('علّق بطاقتك في البيت', [(1, 'اطبع بطاقتك مع أحد والديك، أو ارسم نسخة منها على ورقة.'), (2, 'علّقها في مكان يراه الجميع.')],
              'اطلبوا من طفلكم أن يحكي لكم ماذا رسم، وكيف حفظه.') +
    colchar('salma_celebrate', 'سلمى فرحانة', H_KID) + colbubble('سلمى', 'سأعلّق بطاقتي على باب غرفتي!') + nextbtn(), BG, 7, True)))
# 10 unit closing on the library door
# the card sits exactly on the blank board of the library door (board face measured on the image: x 532-740, y 336-453)
doorcard = ('<div style="position:absolute;left:538px;top:342px;width:196px;height:105px;box-sizing:border-box;background:#FFFBF2;border:2px solid %s;border-radius:6px;'
            'position:absolute;padding:5px 18px 5px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;box-shadow:0 2px 6px rgba(36,15,96,.18)">'
            '<svg width="140" height="54" viewBox="20 20 290 200" aria-hidden="true">%s</svg>'
            '<span style="font:800 10.5px/1.2 %s;color:%s;white-space:nowrap">أهلًا بك يا ساوي في حيّ المستكشفين!</span>'
            '<span style="align-self:flex-end;font:700 9px/1.2 Alexandria,sans-serif;color:%s">من: <b style="color:%s">لولو</b></span>%s</div>') % (GOLD, kidart, HEAD, INK, MUTED, PUR, ''.join('<span style="position:absolute;%s;width:9px;height:9px;border-radius:50%%;background:radial-gradient(circle at 35%% 30%%,#FFE8A3,#E09A00);box-shadow:0 1px 2px rgba(0,0,0,.3)"></span>' % p for p in ['top:4px;left:4px', 'top:4px;right:4px', 'bottom:4px;left:4px', 'bottom:4px;right:4px']))
badgecard = ('<div style="position:absolute;top:110px;left:40px;width:430px;bottom:120px;box-sizing:border-box;background:#fff;border-radius:34px;box-shadow:0 8px 0 %s,0 24px 50px rgba(36,15,96,.14);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:20px 28px;text-align:center">'
             '<img src="%s" alt="شارة مستخدم ماهر" style="height:190px">'
             '<span style="font:700 17px Alexandria,sans-serif;color:%s">حصلت على شارة</span><h2 style="margin:0;font:800 38px/1.3 %s;color:%s">مستخدم ماهر</h2>'
             '<p style="margin:0;font:700 17px/1.7 Alexandria,sans-serif;color:%s">تستخدم الماوس ولوحة المفاتيح، وتنظّم ملفاتك، وترسم وتحفظ.</p>'
             '<div style="display:inline-flex;align-items:center;gap:8px;background:#FFF3CF;border:2px solid %s;color:%s;border-radius:999px;padding:8px 18px;font:800 17px Alexandria,sans-serif">%sاطبع شارتك</div></div>') % (
    BORDER, u('badge_user'), MUTED, HEAD, INK, INK, GOLD, INK, ICON('print', INK, 20))
S.append(('10 — ختام الوحدة والشارة', T + 'الشريحة 10: ختام الوحدة', stage(
    shadow(1138, 680, 90) + shadow(946, 680, 80) +
    doorcard + char('salma_celebrate', 'سلمى تحتفل', 40, 40, 350) + char('adam_celebrate', 'آدم يحتفل', 250, 40, 350) +
    topbar(10) + badgecard + scene_bubble('آدم وسلمى', 'مبروك يا مستخدم ماهر!', 24, 400, 170, '٢ من ٣', 100, 24) +
    '<div style="position:absolute;bottom:30px;left:34px;display:flex;gap:14px">'
    '<button style="background:#fff;color:%s;border:3px solid %s;border-radius:999px;padding:13px 24px;font:800 21px Alexandria,sans-serif;box-shadow:0 6px 0 %s">العودة إلى الخريطة</button>' % (INK, BORDER, BORDER) +
    '<button style="background:%s;color:#fff;border:0;border-radius:999px;padding:16px 28px;font:800 22px Alexandria,sans-serif;box-shadow:0 6px 0 %s">الوحدة التالية</button></div>' % (PUR, INK),
    'bg_library', 1)))

import json
TT = []
for i, (bt, t, b) in enumerate(S, 1):
    name = 'L24-%02d' % i
    save(name, t, b); TT.append((name, bt))
json.dump(TT, open('/home/claude/tools/l24_titles.json', 'w', encoding='utf-8'), ensure_ascii=False)
print('ok', len(S))
