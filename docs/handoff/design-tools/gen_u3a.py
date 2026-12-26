import sys
_src = open('/home/claude/tools/gen_l24.py', encoding='utf-8').read()
exec(_src[:_src.index("LESSON.update(")])
_lib = open('/home/claude/tools/gen_lib.py', encoding='utf-8').read()
_c = _lib[_lib.index('def closing('):_lib.index('def pixgrid')]
exec(_c.replace('def closing(line1, badge, key, bub, count):', 'def closing2(line1, badge, key, bub, count, who, h):')
       .replace("colchar(key, 'ساوي يحتفل', H_SAWI) + colbubble('ساوي', bub, count)", "colchar(key, who, h) + colbubble(who, bub, count)"))
NEWB = {'salma_wt': ('82f3449c9ffd083e1c65d79865be3911', 'characters/salma_worried_tablet', 511 / 1378), 'adam_tired': ('00a297c41fdb7a087f2a00b5df3cdc4c', 'characters/adam_tired', 559 / 1407),
        'adam_handheld': ('14d755a40ee3b3ef5cf4fb7001cdd079', 'characters/adam_handheld', 497 / 1381), 'noor_sitting': ('e91b27032055611b6ce2d71d75c4c4d3', 'characters/noor_sitting', 1157 / 1309),
        'noor_neutral': ('c753523d4bb5f30eca3b4b503255f79d', 'characters/noor_neutral', 237 / 491), 'bg_noor_eve': ('f0ac32e28c5694939c3e560a0f3d9b10', 'backgrounds/bg_noor_evening', None),
        'noor_welcome': ('e8c2aa824af768f72f9f11ee04aac5d2', 'characters/noor_welcome', 369 / 492), 'noor_reading': ('d09eec6da100f38a0f960684d7ef43fc', 'characters/noor_reading', 241 / 493),
        'noor_celebrate': ('ac400a6c7998f929b2cb8135b171f468', 'characters/noor_celebrate', 298 / 498)}
for k, (b, p, a) in NEWB.items():
    B[k] = b; L[k] = '/home/claude/tasawy-assets/%s.webp' % p
    if a: ASPECT[k] = a
TOTAL = 9
H_NOOR = 380
BGN = 'bg_noor'

def ic(d, c=INK, s=30, w=2.2):
    return '<svg width="%d" height="%d" viewBox="0 0 24 24" fill="none" stroke="%s" stroke-width="%s" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">%s</svg>' % (s, s, c, w, d)
PHONE = '<rect x="7" y="2.5" width="10" height="19" rx="2.5"></rect><path d="M11 18.5h2"></path>'
LAPTOP = '<rect x="4" y="5" width="16" height="11" rx="1.5"></rect><path d="M2 19h20"></path>'
TABLET = '<rect x="4" y="3" width="16" height="18" rx="2.5"></rect><path d="M11 18h2"></path>'
MAIL = '<rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="M3 7l9 6 9-6"></path>'
def dev(x, y, d, c, glow=False):
    return ('<div style="position:absolute;left:%dpx;top:%dpx;width:64px;height:64px;border-radius:20px;background:#fff;border:3px solid %s;display:grid;place-items:center;box-shadow:0 5px 0 %s%s">%s</div>') % (
        x - 32, y - 32, c, c, ',0 0 0 8px rgba(255,190,33,.35)' if glow else '', ic(d, INK, 32))

S = []
# ================= lesson 3.1 =================
LESSON.update(num='⁦٣-١⁩', title='ما هو الإنترنت؟')
T = 'الدرس 3.1 — '
notif = ('<div style="position:absolute;left:930px;top:110px;width:290px;box-sizing:border-box;background:#fff;border-radius:20px;padding:12px 14px;display:flex;align-items:center;gap:12px;box-shadow:0 8px 0 %s,0 18px 36px rgba(36,15,96,.14)">'
         '<span style="width:46px;height:46px;flex:none;border-radius:50%%;background:#EEEAF3;display:grid;place-items:center">%s</span>'
         '<div><b style="display:block;font:800 16px Alexandria,sans-serif;color:%s">رسالة جديدة</b><span style="font:700 14px Alexandria,sans-serif;color:%s">من: شخص لا أعرفه</span></div></div>') % (
    BORDER, ic('<circle cx="12" cy="9" r="4"></circle><path d="M5 20c1-4 4-6 7-6s6 2 7 6"></path>', '#B9AFCB', 26), INK, MUTED)
S.append(('1 — قصة الافتتاح', T + 'الشريحة 1: قصة الافتتاح', stage(
    shadow(1110, 676, 80) + shadow(760, 680, 80) + shadow(320, 676, 110) +
    char('salma_wt', 'سلمى قلقة تنظر إلى جهازها', 120, 40, 350) + char('adam_idle', 'آدم', 440, 40, 350) + char('noor_welcome', 'الجدة نور', 840, 44, 380) +
    topbar(1) + notif + scene_bubble('الجدة نور', 'أحسنتِ أنكِ جئتِ إليّ يا سلمى!', 760, 470, 360, '٣ من ٤', 100, 24) + nextbtn(), BGN, 1.5)))
# 2 the network
lines2 = ''.join('<line x1="%d" y1="%d" x2="%d" y2="%d" stroke="%s" stroke-width="5" stroke-linecap="round" opacity=".75"></line>' % (a + (c,)) for a, c in [
    ((382, 150, 120, 70), '#FFD36B'), ((382, 150, 120, 230), '#9EE0D6'), ((382, 150, 640, 70), '#FFD36B'), ((382, 150, 640, 230), '#9EE0D6'), ((382, 150, 250, 40), '#B9D7FF'), ((382, 150, 520, 260), '#B9D7FF'),
    ((120, 70, 250, 40), '#EDE6F9'), ((640, 230, 520, 260), '#EDE6F9')])
net = ('<div style="position:relative;height:300px;border-radius:24px;background:radial-gradient(circle at 50%% 50%%,#F3EDF9,#fff 70%%)"><svg width="764" height="300" viewBox="0 0 764 300" style="position:absolute;inset:0" aria-hidden="true">%s</svg>'
       '<div style="position:absolute;left:332px;top:100px;width:100px;height:100px;border-radius:50%%;background:%s;display:grid;place-items:center;box-shadow:0 0 0 12px rgba(109,46,193,.15)">%s</div>%s</div>') % (
    lines2, PUR, ic('<circle cx="12" cy="12" r="9"></circle><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"></path>', '#fff', 54, 1.8),
    dev(120, 70, PHONE, '#FFD36B') + dev(120, 230, LAPTOP, '#9EE0D6') + dev(640, 70, TABLET, '#FFD36B') + dev(640, 230, PHONE, '#9EE0D6') + dev(250, 40, LAPTOP, '#B9D7FF') + dev(520, 260, TABLET, '#B9D7FF'))
S.append(('2 — الشرح: الإنترنت شبكة', T + 'الشريحة 2: الشرح', stage(
    topbar(2) + cpanel(qtitle('الإنترنت شبكة كبيرة تربط الأجهزة') + net, height=440) +
    colchar('sawi_point', 'ساوي يشرح', H_SAWI) + colbubble('ساوي', 'عندما ترسل رسالة، تسافر عبر الشبكة حتى تصل إلى جهاز آخر.', '٢ من ٢') + nextbtn(), BGN, 7, True)))
# 3 a message can't come back
def env(x, y, c='#FFBE21', s=46):
    return '<div style="position:absolute;left:%dpx;top:%dpx;width:%dpx;height:%dpx;border-radius:12px;background:%s;display:grid;place-items:center;box-shadow:0 4px 0 rgba(36,15,96,.12)">%s</div>' % (x, y, s, s, c, ic(MAIL, INK, s * 0.6))
fan = ('<div style="position:relative;height:290px">'
       '<svg width="764" height="290" viewBox="0 0 764 290" style="position:absolute;inset:0" aria-hidden="true">'
       + ''.join('<path d="M640 145 C 520 145, 420 %d, 300 %d" fill="none" stroke="#DCD1EE" stroke-width="4" stroke-dasharray="3 10" stroke-linecap="round"></path>' % (y, y) for y in [40, 145, 250])
       + ''.join('<path d="M260 %d C 200 %d, 160 %d, 110 %d" fill="none" stroke="#DCD1EE" stroke-width="4" stroke-dasharray="3 10" stroke-linecap="round"></path>' % (a, a, b, b) for a, b in [(40, 10), (40, 80), (145, 120), (145, 175), (250, 215), (250, 280)])
       + '</svg>' + dev(680, 145, PHONE, PUR) + '<span style="position:absolute;left:640px;top:190px;width:80px;text-align:center;font:800 15px Alexandria,sans-serif;color:%s">جهازي</span>' % INK
       + env(470, 122) + env(276, 17, '#FFD36B', 40) + env(276, 122, '#FFD36B', 40) + env(276, 227, '#FFD36B', 40)
       + ''.join(env(80, y, '#FFE6A8', 34) for y in [-6, 64, 104, 160, 200, 264]) + '</div>')
S.append(('3 — الشرح: الرسالة لا تعود', T + 'الشريحة 3: الرسالة لا تعود', stage(
    topbar(3) + cpanel(qtitle('الرسالة قد تُنسخ وتصل إلى كثيرين') + fan, height=440) +
    colchar('noor_explain', 'الجدة نور تشرح', H_NOOR) + colbubble('الجدة نور', 'لذلك نفكّر جيدًا قبل أن نرسل أي شيء.', '٢ من ٢') + nextbtn(), BGN, 7, True)))
# 4 order the journey
def ostep(n, t, st):
    if st == 'ok':
        num = '<span style="width:40px;height:40px;flex:none;border-radius:50%%;background:%s;color:#fff;display:grid;place-items:center;font:800 19px Alexandria,sans-serif">%s</span>' % (OK, n)
        return '<div style="display:flex;align-items:center;gap:12px;background:%s;border:3px solid %s;border-radius:18px;padding:10px 14px;font:800 20px Alexandria,sans-serif;color:%s">%s%s</div>' % (OKBG, OK, OKTX, num, t)
    return '<div style="display:flex;align-items:center;gap:12px;background:#F8F6FC;border:3px dashed #B9AFCB;border-radius:18px;padding:10px 14px;height:46px;font:800 19px Alexandria,sans-serif;color:#B9AFCB"><span style="width:40px;height:40px;flex:none;border-radius:50%%;border:3px dashed #B9AFCB;box-sizing:border-box;display:grid;place-items:center">%s</span></div>' % n
S.append(('4 — نشاط رحلة الرسالة', T + 'الشريحة 4: نشاط رحلة الرسالة', stage(
    topbar(4) +
    cpanel(qtitle('رتّب رحلة الرسالة.', 28) + ostep('١', 'أكتب الرسالة على جهازي.', 'ok') + ostep('٢', 'أضغط «إرسال».', 'ok') + ostep('٣', '', None) + ostep('٤', '', None) +
           '<div style="display:flex;gap:12px;justify-content:center">%s%s</div>' % (chip_('تصل إلى جهاز صديقي.'), chip_('تسافر عبر الإنترنت.')), height=440) +
    plate('sawi_curious', 'ساوي يتابع') + colbubble('ساوي', 'ماذا يحدث بعد أن نضغط «إرسال»؟') + nextbtn(), BGN, 7, True)))
# 5 quiz correct
S.append(('5 — اختبار (إجابة صحيحة)', T + 'الشريحة 5: اختبار سريع', stage(
    topbar(5) +
    cpanel(qtitle('ماذا يحدث عندما ترسل صورة عبر الإنترنت؟') + option('تسافر إلى جهاز آخر، وقد يراها آخرون', 'ok') + option('تبقى على جهازي فقط', letter='٢') + option('تختفي بعد قليل', letter='٣'), height=400) +
    colchar('sawi_celebrate', 'ساوي يحتفل', H_SAWI) + feedcard('ok', 'صحيح!', 'لذلك نختار ما نرسله بعناية.') + nextbtn(), BGN, 7, True)))
# 6 quiz try again
S.append(('6 — اختبار (حاول مرة أخرى)', T + 'الشريحة 6: اختبار سريع', stage(
    topbar(6) +
    cpanel(qtitle('ماذا أفعل قبل أن أرسل أي شيء؟') + option('أفكّر: هل يصحّ أن يراه الآخرون؟', letter='١') + option('أرسله بسرعة', 'no') + option('أرسله لكل أصدقائي', letter='٣'), height=400) +
    plate('sawi_encourage', 'ساوي يشجّع') + feedcard('no', 'جرّب مرة أخرى', 'تذكّر كلام الجدة نور: الرسالة قد لا تعود.') + nextbtn(), BGN, 7, True)))
# 7 reflection
def reflect(q, note):
    return ('<div style="position:absolute;top:%dpx;left:40px;width:520px;box-sizing:border-box;background:#fff;border-radius:30px;padding:26px 30px;box-shadow:0 8px 0 %s;display:flex;flex-direction:column;gap:16px">'
            '<span style="align-self:flex-start;background:#EDE6F9;color:%s;border-radius:999px;padding:4px 14px;font:800 15px Alexandria,sans-serif">لحظة تفكير</span>%s'
            '<div style="display:flex;align-items:center;gap:10px;background:#F8F6FC;border-radius:16px;padding:10px 14px">%s<p style="margin:0;font:700 16px/1.6 Alexandria,sans-serif;color:%s">%s</p></div></div>') % (
        P_TOP, BORDER, PUR, qtitle(q, 27), ic('<path d="M12 3a9 9 0 100 18 9 9 0 000-18z"></path><path d="M9 10h.01M15 10h.01M8.5 14.5c2 2 5 2 7 0"></path>', PUR, 26), MUTED, note)
S.append(('7 — تأمل', T + 'الشريحة 7: تأمل', stage(
    shadow(1000, 672, 140) + char('noor_sitting', 'الجدة نور جالسة', 110, 40, 330) +
    topbar(7) + reflect('ما الأشياء التي ترسلها أسرتك عبر الإنترنت؟ اسألهم: كيف يقرّرون ماذا يرسلون؟', 'لا تكتب الإجابة هنا. فكّر، أو تكلّم مع أسرتك.') + nextbtn(), BGN, 1.5)))
# 8 off-screen
S.append(('8 — نشاط بلا شاشة', T + 'الشريحة 8: نشاط بلا شاشة', stage(
    topbar(8) +
    offscreen('لعبة الهمس', [(1, 'اجلسوا في دائرة.'), (2, 'يهمس أحدكم جملة في أذن الذي بجانبه، وهكذا حتى آخر واحد.'), (3, 'قارنوا الجملة الأولى بالأخيرة. هل تغيّرت؟')],
              'تحدّثوا مع طفلكم عن مثال حقيقي: صورة أو رسالة انتشرت أكثر مما أراد صاحبها.') +
    colchar('adam_confident', 'آدم', H_KID) + colbubble('آدم', 'هكذا تتغيّر الرسائل وهي تنتقل!') + nextbtn(), BGN, 7, True)))
# 9 closing
S.append(('9 — الختام', T + 'الشريحة 9: الختام', stage(
    topbar(9) + closing2('الآن تعرف كيف تسافر الرسائل.', 'حصلت على نجمة الدرس ⁦٣-١⁩', 'noor_welcome', 'لا تردّي الآن. أولًا نتعلّم: ما المعلومات الخاصة؟', '٢ من ٢', 'الجدة نور', H_NOOR), BGN, 2)))
S31 = S

# ================= lesson 3.5 =================
S = []
LESSON.update(num='⁦٣-٥⁩', title='وقتي أمام الشاشة')
T = 'الدرس 3.5 — '
S.append(('1 — قصة الافتتاح', T + 'الشريحة 1: قصة الافتتاح', stage(
    shadow(1110, 676, 80) + shadow(720, 680, 90) + shadow(193, 676, 90) +
    char('adam_tired', 'آدم متعب من الشاشة', 120, 40, 350) + char('noor_neutral', 'الجدة نور', 480, 44, 380) + char('sawi_loading', 'ساوي يشحن', 1000, 44, 320) +
    topbar(1) + scene_bubble('ساوي', 'حتى أنا أحتاج أن أرتاح وأشحن بطاريتي!', 700, 440, 340, '٣ من ٣', 100, 26) + nextbtn(), 'bg_noor_eve', 1.5)))
def usecard(d, t, c):
    return ('<div style="flex:1;background:#fff;border:3px solid %s;border-radius:24px;padding:16px 10px;display:flex;flex-direction:column;align-items:center;gap:10px;box-shadow:0 5px 0 %s;text-align:center">'
            '<span style="width:70px;height:70px;border-radius:22px;background:%s;display:grid;place-items:center">%s</span><b style="font:800 19px/1.5 Alexandria,sans-serif;color:%s">%s</b></div>') % (BORDER, BORDER, c, ic(d, INK, 36), INK, t)
CODE = '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 6l-3 12"></path>'
BRUSH = '<path d="M14 4l6 6-9 9H5v-6z"></path>'
VIDEO = '<rect x="3" y="6" width="13" height="12" rx="2"></rect><path d="M16 10l5-3v10l-5-3z"></path>'
S.append(('2 — الشرح: الشاشة صديق بحدود', T + 'الشريحة 2: الشاشة صديق بحدود', stage(
    topbar(2) +
    cpanel(qtitle('الشاشة صديق… بحدود') + '<div style="display:flex;gap:12px">%s%s%s</div>' % (usecard(CODE, 'نتعلّم البرمجة', '#DDF0FB'), usecard(BRUSH, 'نرسم ونصنع', '#FFF3CF'), usecard(VIDEO, 'نكلّم من نحب', '#E6F7EF')) +
           '<div style="display:flex;align-items:center;gap:14px;background:#FFF0E3;border-radius:20px;padding:14px 18px">%s<p style="margin:0;font:700 20px/1.6 Alexandria,sans-serif;color:%s">مثل الحلوى: القليل منها جميل، والكثير يتعبنا.</p></div>' % (
               ic('<circle cx="12" cy="12" r="5"></circle><path d="M7 12L3 9v6zM17 12l4-3v6z"></path>', ORG, 30), INK), height=440) +
    colchar('noor_explain', 'الجدة نور تشرح', H_NOOR) + colbubble('الجدة نور', 'الشاشة ليست شيئًا سيئًا. نتعلّم بها، ونكلّم من نحب.', '١ من ٢') + nextbtn(), BGN, 7, True)))
# 3 balanced day (illustrative shares, not hours)
import math
PARTS = [('نوم', 0.36, '#B9D7FF'), ('مدرسة وتعلّم', 0.24, '#FFD36B'), ('حركة ولعب', 0.16, '#9EE0D6'), ('أسرة وأصدقاء', 0.14, '#F7A9C4'), ('شاشة', 0.10, '#C9B8EC')]
def donut():
    out, a0 = '', -math.pi / 2
    for name, f, c in PARTS:
        a1 = a0 + f * 2 * math.pi
        big = 1 if f > 0.5 else 0
        x0, y0 = 110 + 100 * math.cos(a0), 110 + 100 * math.sin(a0)
        x1, y1 = 110 + 100 * math.cos(a1), 110 + 100 * math.sin(a1)
        out += '<path d="M%.1f %.1f A100 100 0 %d 1 %.1f %.1f" fill="none" stroke="%s" stroke-width="44"></path>' % (x0, y0, big, x1, y1, c)
        a0 = a1
    return '<svg width="240" height="240" viewBox="-28 -28 276 276" aria-hidden="true">%s<circle cx="110" cy="110" r="78" fill="#fff"></circle></svg>' % out
legend3 = ''.join('<div style="display:flex;align-items:center;gap:10px;font:800 19px Alexandria,sans-serif;color:%s"><span style="width:22px;height:22px;border-radius:7px;background:%s"></span>%s</div>' % (INK, c, n) for n, f, c in PARTS)
S.append(('3 — الشرح: اليوم المتوازن', T + 'الشريحة 3: اليوم المتوازن', stage(
    topbar(3) +
    cpanel(qtitle('يومي المتوازن') + '<div style="display:flex;align-items:center;justify-content:center;gap:40px">%s<div style="display:flex;flex-direction:column;gap:14px">%s</div></div>' % (donut(), legend3) +
           '<p style="margin:0;font:700 19px/1.6 Alexandria,sans-serif;color:%s;text-align:center">الشاشة جزء من يومك، لكنها ليست كلّ يومك.</p>' % INK, height=440) +
    colchar('sawi_point', 'ساوي يشرح', H_SAWI) + colbubble('ساوي', 'جسمك وعقلك يحتاجان نومًا وحركة ووقتًا مع من تحب.', '١ من ٢') + nextbtn(), BGN, 7, True)))
# 4 sort activities
def actchip(t, st=None):
    if st == 'ok':
        return '<span style="display:flex;align-items:center;gap:6px;background:%s;border:2px solid %s;border-radius:14px;padding:7px 12px;font:800 16px Alexandria,sans-serif;color:%s">%s%s</span>' % (OKBG, OK, OKTX, icon('check', OKTX, 16), t)
    return '<span style="background:#fff;border:3px solid %s;border-radius:16px;padding:9px 14px;box-shadow:0 4px 0 %s;font:800 17px Alexandria,sans-serif;color:%s">%s</span>' % (BORDER, BORDER, INK, t)
def bin2(title, d, color, items):
    return ('<div style="flex:1;border:3px dashed %s;border-radius:24px;background:#F8F6FC;padding:12px 14px;display:flex;flex-direction:column;gap:10px;min-height:150px">'
            '<div style="display:flex;align-items:center;gap:10px"><span style="width:40px;height:40px;border-radius:12px;background:%s;display:grid;place-items:center">%s</span><h3 style="margin:0;font:800 21px %s;color:%s">%s</h3></div>'
            '<div style="display:flex;flex-wrap:wrap;gap:8px">%s</div></div>') % (color, color, ic(d, INK, 24), HEAD, INK, title, items)
TREE = '<path d="M12 22v-6M7 16h10l-5-12z"></path>'
S.append(('4 — نشاط يومي المتوازن', T + 'الشريحة 4: نشاط يومي المتوازن', stage(
    topbar(4) +
    cpanel(qtitle('ضع كل نشاط في مكانه.', 28) +
           '<div style="display:flex;gap:14px">%s%s</div>' % (bin2('بعيد عن الشاشة', TREE, '#9EE0D6', actchip('ألعب الكرة في الحديقة', 'ok') + actchip('أقرأ قصة ورقية', 'ok')),
                                                         bin2('على الشاشة', LAPTOP, '#C9B8EC', actchip('أرسم على الكمبيوتر', 'ok'))) +
           '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">%s%s%s</div>' % (actchip('أتناول العشاء مع أسرتي'), actchip('أنام مبكرًا'), actchip('أتعلّم البرمجة في عالم تساوي')), height=440) +
    plate('sawi_curious', 'ساوي يتابع') + colbubble('ساوي', 'بقيت ثلاثة أنشطة. أين تضعها؟') + nextbtn(), BGN, 7, True)))
# 5 family agreement
def rule(d, t):
    return '<div style="display:flex;align-items:center;gap:14px"><span style="width:50px;height:50px;flex:none;border-radius:16px;background:#FFF0E3;display:grid;place-items:center">%s</span><p style="margin:0;font:800 21px/1.5 Alexandria,sans-serif;color:%s">%s</p></div>' % (ic(d, ORG, 28), INK, t)
paper = ('<div style="background:#FFFBF2;border:3px solid %s;border-radius:22px;padding:18px 24px;display:flex;flex-direction:column;gap:14px;box-shadow:0 6px 0 %s;transform:rotate(-0.6deg)">'
         '<h3 style="margin:0;text-align:center;font:800 28px %s;color:%s">قواعد بيتنا</h3>%s%s%s</div>') % (
    GOLD, GOLD, HEAD, INK, rule('<path d="M4 11h16M6 11v8M18 11v8M8 4v4M12 4v4M16 4v4"></path>', 'لا شاشات على مائدة الطعام.'),
    rule('<path d="M3 18v-7a2 2 0 012-2h14a2 2 0 012 2v7M3 14h18M7 9V6"></path>', 'لا شاشات في غرفة النوم قبل النوم.'),
    rule('<circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path>', 'نتّفق على الوقت قبل أن نبدأ.'))
S.append(('5 — الشرح: اتفاق الأسرة', T + 'الشريحة 5: اتفاق الأسرة', stage(
    topbar(5) + cpanel(qtitle('الأسرة كلّها تتّفق معًا') + paper, height=440) +
    colchar('noor_explain', 'الجدة نور تشرح', H_NOOR) + colbubble('الجدة نور', 'نتّفق على وقت الشاشة قبل أن نبدأ، لا بعد أن نبدأ.', '٢ من ٢') + nextbtn(), BGN, 7, True)))
S.append(('6 — اختبار (إجابة صحيحة)', T + 'الشريحة 6: اختبار سريع', stage(
    topbar(6) +
    cpanel(qtitle('أيّ عادة تساعدك على يوم متوازن؟') + option('أتّفق مع أهلي على الوقت قبل أن أبدأ', 'ok') + option('أستخدم الشاشة حتى أتعب', letter='٢') + option('أستخدمها في السرير ليلًا', letter='٣'), height=400) +
    colchar('sawi_celebrate', 'ساوي يحتفل', H_SAWI) + feedcard('ok', 'أحسنت!', 'الاتفاق مسبقًا يجعل التوقّف أسهل.') + nextbtn(), BGN, 7, True)))
S.append(('7 — اختبار (حاول مرة أخرى)', T + 'الشريحة 7: اختبار سريع', stage(
    topbar(7) +
    cpanel(qtitle('انتهى وقتك المتّفق عليه، وأنت في منتصف لعبة. ماذا تفعل؟', 28) + option('أنهي ما أنا فيه بسرعة، وأتوقّف كما اتفقنا', letter='١') + option('أستمرّ ساعة أخرى', 'no') + option('أغضب وأرفض', letter='٣'), height=420) +
    plate('sawi_encourage', 'ساوي يشجّع') + feedcard('no', 'جرّب مرة أخرى', 'صعب أن نتوقّف، نعرف ذلك. لكنّ الاتفاق اتفاق، ويمكنك أن تكمل غدًا.') + nextbtn(), BGN, 7, True)))
S.append(('8 — مشروع الوحدة: قواعد بيتنا', T + 'الشريحة 8: مشروع الوحدة', stage(
    topbar(8) +
    offscreen('مشروعك: قواعد بيتنا الرقمية', [(1, 'اجلس مع أسرتك.'), (2, 'اكتبوا معًا ثلاث قواعد، مثل: نفكّر قبل أن نرسل، ونحمي معلوماتنا الخاصة.'), (3, 'علّقوها في مكان واضح.')],
              'القواعد التي يشارك الطفل في كتابتها يلتزم بها أكثر، وكونوا قدوة. تجدون استمارة خطة الأسرة الرقمية في ركن الأهل.') +
    colchar('salma_board', 'سلمى تحمل لوحة', H_KID) + colbubble('سلمى', 'هيّا نكتب قواعد بيتنا!') + nextbtn(), BGN, 7, True)))
S35 = S

import json
for prefix, SS in [('L31', S31), ('L35', S35)]:
    TT = []
    for i, (bt, t, b) in enumerate(SS, 1):
        name = '%s-%02d' % (prefix, i)
        save(name, t, b); TT.append((name, bt))
    json.dump(TT, open('/home/claude/tools/%s_titles.json' % prefix.lower(), 'w', encoding='utf-8'), ensure_ascii=False)
print('ok', len(S31), len(S35))
