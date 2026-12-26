import sys
exec(open('/home/claude/tools/gen_lib.py', encoding='utf-8').read())
B.update({'salma_mouse': 'bd1207f5b4eddbd08765e2f2fe62d2b9', 'salma_typing': '60d18992252fbb0bde468475e2086a70', 'bg_home': '13d84f998408b38c1a2576ac22881ced',
          'salma_celebrate': '70655f66aa3cedc32713636ce623e0aa', 'adam_celebrate': '9f366659e291be44b3fb6315b8b8a3cb', 'sawi_balloons': '99c81cb757324ce2adaf20495d5a12b4'})
for k in ['salma_mouse', 'salma_typing', 'salma_celebrate', 'adam_celebrate']:
    L[k] = '/home/claude/tasawy-assets/characters/%s.webp' % k
ASPECT.update({'salma_mouse': 1015 / 1360, 'salma_typing': 1188 / 1308, 'salma_celebrate': 413 / 714, 'adam_celebrate': 244 / 507})
LESSON.update(num='\u2066٢-١\u2069', title='الماوس ولوحة المفاتيح')
BG = 'bg_nodesk'
OK, OKBG, OKTX, NO = '#16A36F', '#E6F7EF', '#0E7A55', '#E5534B'

def sv(body, s=64, vb=64):
    return '<svg width="%d" height="%d" viewBox="0 0 %d %d" aria-hidden="true">%s</svg>' % (s, s, vb, vb, body)
MOUSE = '<rect x="20" y="10" width="24" height="40" rx="12" fill="#fff" stroke="%s" stroke-width="3"></rect><path d="M32 10v14M20 24h24" stroke="%s" stroke-width="3"></path><rect x="29.5" y="15" width="5" height="7" rx="2.5" fill="%s"></rect>' % (INK, INK, '%s')
def g_click(n):
    rings = ''.join('<path d="M%d %d a%d %d 0 0 1 %d -%d" fill="none" stroke="%s" stroke-width="3" stroke-linecap="round"></path>' % (14 - 5 * i, 16, 8 + 5 * i, 8 + 5 * i, 8 + 5 * i, 8 + 5 * i, ORG) for i in range(n))
    return sv(MOUSE % GOLD + rings)
G_DRAG = sv('<g transform="translate(-6 4)">' + (MOUSE % '#2BB3A3') + '</g><path d="M42 40h14M50 34l6 6-6 6" fill="none" stroke="%s" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"></path>' % ORG)

def gesture(ic, name, sub, n):
    return ('<div style="flex:1;background:#fff;border:3px solid %s;border-radius:24px;padding:14px 10px;display:flex;flex-direction:column;align-items:center;gap:8px;box-shadow:0 5px 0 %s;text-align:center">'
            '<span style="width:30px;height:30px;border-radius:50%%;background:%s;color:%s;display:grid;place-items:center;font:800 16px Alexandria,sans-serif">%s</span>%s'
            '<b style="font:800 21px/1.4 %s;color:%s">%s</b><span style="font:700 17px/1.5 Alexandria,sans-serif;color:%s">%s</span></div>') % (BORDER, BORDER, GOLD, INK, n, ic, HEAD, INK, name, MUTED, sub)

S = []
# 1 story
S.append(('1 — قصة الافتتاح', 'الدرس 2.1 — الشريحة 1: قصة الافتتاح', stage(
    shadow(1094, 676, 80) + shadow(716, 680, 150) + shadow(193, 676, 90) +
    char('adam_idle', 'آدم', 120, 40, 350) + char('salma_mouse', 'سلمى أمام الكمبيوتر', 430, 36, 360) + char('sawi_idle', 'ساوي', 1000, 44, 320) +
    topbar(1) + scene_bubble('ساوي', 'بأداتين سحريتين: الماوس ولوحة المفاتيح. هيّا أعرّفكما بهما!', 700, 470, 360, '٣ من ٣', 100, 26) + nextbtn(), BG, 1.5)))
# 2 mouse
S.append(('2 — الشرح: الماوس', 'الدرس 2.1 — الشريحة 2: الماوس', stage(
    topbar(2) +
    cpanel(qtitle('الماوس يحرّك السهم على الشاشة') +
           '<div style="display:flex;gap:14px;align-items:stretch">'
           '<div style="width:170px;flex:none;background:#DDF0FB;border:3px solid #7CC3EA;border-radius:24px;display:grid;place-items:center"><img src="%s" alt="ماوس" style="width:140px"></div>' % u('p_mouse') +
           gesture(g_click(1), 'نقرة واحدة', 'تختار الشيء', '١') + gesture(g_click(2), 'نقرتان سريعتان', 'تفتحان الشيء', '٢') + gesture(G_DRAG, 'اضغط واسحب', 'تنقل الشيء', '٣') + '</div>'
           '<div style="display:flex;align-items:center;gap:12px;background:#FFF3CF;border-radius:20px;padding:12px 18px">%s<p style="margin:0;font:700 20px Alexandria,sans-serif;color:%s">وعلى الهاتف، إصبعك هو الماوس!</p></div>' % (icon('hand', INK, 30), INK), height=440) +
    colchar('sawi_point', 'ساوي يشرح', H_SAWI) + colbubble('ساوي', 'عندما تحرّك الماوس، يتحرّك السهم على الشاشة.', '١ من ٤') + nextbtn(), BG, 7, True)))

# 3 bubble game (click)
def bub(x, y, d, c, popped=False):
    if popped:
        rays = ''.join('<span style="position:absolute;left:%dpx;top:%dpx;width:10px;height:10px;border-radius:50%%;background:%s"></span>' % (x + d // 2 - 5 + int(dx), y + d // 2 - 5 + int(dy), c)
                       for dx, dy in [(-38, 0), (38, 0), (0, -38), (0, 38), (-27, -27), (27, -27), (-27, 27), (27, 27)])
        return rays + '<span style="position:absolute;left:%dpx;top:%dpx;width:%dpx;height:%dpx;border-radius:50%%;border:3px dashed %s;opacity:.6"></span>' % (x + 10, y + 10, d - 20, d - 20, c)
    return ('<span style="position:absolute;left:%dpx;top:%dpx;width:%dpx;height:%dpx;border-radius:50%%;background:radial-gradient(circle at 32%% 28%%,#fff 0 12%%,%s 13%% 100%%);'
            'opacity:.92;box-shadow:inset -6px -8px 0 rgba(36,15,96,.08),0 6px 14px rgba(36,15,96,.10)"></span>') % (x, y, d, d, c)
CURSOR = '<svg width="34" height="40" viewBox="0 0 34 40" style="position:absolute;left:%dpx;top:%dpx" aria-hidden="true"><path d="M3 2l26 18-12 2 7 13-6 3-7-13-8 8z" fill="#fff" stroke="%s" stroke-width="3" stroke-linejoin="round"></path></svg>'
field = ('<div style="position:relative;height:280px;border-radius:26px;overflow:hidden;background:linear-gradient(#E4F4FC,#F6FBFE)">' +
         bub(60, 40, 110, '#FFD36B') + bub(230, 120, 96, '#9EE0D6') + bub(390, 30, 88, '#F7A9C4') + bub(520, 140, 104, '#B9D7FF') + bub(640, 40, 70, '#FFC48C') +
         bub(330, 170, 90, '#F7A9C4', True) + (CURSOR % (400, 205, INK)) + '</div>')
dots = ''.join('<span style="width:22px;height:22px;border-radius:50%%;background:%s;%s"></span>' % ('#FFD36B' if i < 4 else '#fff', '' if i < 4 else 'border:2px solid %s;box-sizing:border-box' % BORDER) for i in range(10))
S.append(('3 — لعبة صيد الفقاعات', 'الدرس 2.1 — الشريحة 3: لعبة صيد الفقاعات', stage(
    topbar(3) +
    cpanel('<div style="display:flex;align-items:center;justify-content:space-between">%s<div aria-label="اصطدت ٤ من ١٠" style="display:flex;gap:5px;direction:ltr">%s</div></div>' % (qtitle('اصطد الفقاعات بنقرة واحدة!', 28), dots) + field, height=440) +
    plate('sawi_curious', 'ساوي يتابع') + colbubble('ساوي', 'لا تستعجل، المهم أن تصيب.') + nextbtn(), BG, 7, True)))

# 4 drag shapes (sort)
SH = {'circle': '<circle cx="40" cy="40" r="32" fill="%s" stroke="%s" stroke-width="%s" %s></circle>',
      'square': '<rect x="10" y="10" width="60" height="60" rx="8" fill="%s" stroke="%s" stroke-width="%s" %s></rect>',
      'tri': '<path d="M40 8l34 62H6z" fill="%s" stroke="%s" stroke-width="%s" stroke-linejoin="round" %s></path>'}
def shape(k, fill, s=76):
    return sv(SH[k] % (fill, 'rgba(36,15,96,.15)', 3, ''), s, 80)
def ghost(k, s=76):
    return sv(SH[k] % ('#EEEAF3', '#B9AFCB', 3, 'stroke-dasharray="7 6"'), s, 80)
def cell(inner, st=None):
    bd = OK if st == 'ok' else BORDER
    bg = OKBG if st == 'ok' else '#fff'
    return '<div style="width:120px;height:96px;box-sizing:border-box;border:3px solid %s;background:%s;border-radius:24px;display:grid;place-items:center;position:relative">%s</div>' % (bd, bg, inner)
okdot = '<span style="position:absolute;top:-12px;left:-12px;width:34px;height:34px;border-radius:50%%;background:%s;display:grid;place-items:center">%s</span>' % (OK, icon('check', '#fff', 20))
S.append(('4 — لعبة اسحب الشكل', 'الدرس 2.1 — الشريحة 4: لعبة اسحب الشكل', stage(
    topbar(4) +
    cpanel(qtitle('اضغط على الشكل، واسحبه إلى ظلّه.', 28) +
           '<div style="position:relative;display:flex;justify-content:space-between;align-items:center;height:312px;padding:0 30px">'
           '<div style="display:flex;flex-direction:column;gap:10px">%s%s%s</div>' % (cell(''), cell(shape('square', '#2BB3A3')), cell(shape('tri', '#FF8A65'))) +
           '<svg width="300" height="200" viewBox="0 0 300 200" style="position:absolute;left:250px;top:40px" aria-hidden="true"><path d="M260 30 C 180 40, 120 120, 40 150" fill="none" stroke="#B9AFCB" stroke-width="4" stroke-dasharray="2 12" stroke-linecap="round"></path></svg>'
           '<div style="position:absolute;left:300px;top:140px;transform:rotate(-8deg);filter:drop-shadow(0 12px 14px rgba(36,15,96,.25))">%s</div>' % shape('circle', '#FFBE21', 90) +
           (CURSOR % (352, 186, INK)) +
           '<div style="display:flex;flex-direction:column;gap:10px">%s%s%s</div></div>' % (cell(ghost('circle')), cell(ghost('square')), cell(shape('tri', '#FF8A65') + okdot, 'ok')), height=440) +
    plate('sawi_curious', 'ساوي يتابع') + colbubble('ساوي', 'على الهاتف: اضغط الشكل، ثم اضغط ظلّه.') + nextbtn(), BG, 7, True)))

# 5 keyboard explanation
ROWS = [list('١٢٣٤٥٦٧٨٩٠'), list('ضصثقفغعهخحج'), list('شسيبلاتنمكط'), list('ءؤرىةوزظ')]
def key(lbl, w=50, hi=None, small=False):
    c = {'space': GOLD, 'enter': '#7CC3EA', 'back': '#FF8A65', 'lang': '#9EE0D6'}.get(hi)
    st = ('background:%s;border:3px solid %s;box-shadow:0 4px 0 %s,0 0 0 6px rgba(255,190,33,.35)' % ('#FFF3CF', '#E09A00', '#E09A00') if hi == 'space'
          else ('background:#fff;border:3px solid %s;box-shadow:0 4px 0 %s' % (c, c) if c else 'background:#fff;border:2px solid %s;box-shadow:0 3px 0 %s' % (BORDER, BORDER)))
    return '<span style="width:%dpx;height:46px;box-sizing:border-box;border-radius:10px;%s;display:grid;place-items:center;font:%s %dpx Alexandria,sans-serif;color:%s">%s</span>' % (
        w, st, 800 if hi else 700, 14 if small else 18, INK, lbl)
BACK = '<span style="display:flex;align-items:center;gap:4px">⌫ <span style="font-size:13px">Backspace</span></span>'
ENTER = '<span style="display:flex;align-items:center;gap:4px">↵ <span style="font-size:13px">Enter</span></span>'
kb = ('<div style="direction:ltr;align-self:center;background:#F3EDF9;border-radius:22px;padding:12px;display:flex;flex-direction:column;gap:7px">'
      '<div style="display:flex;gap:6px">%s%s</div>' % (''.join(key(c) for c in ROWS[0]), key(BACK, 130, 'back', True)) +
      '<div style="display:flex;gap:6px">%s%s</div>' % (''.join(key(c) for c in ROWS[1]), key('', 74)) +
      '<div style="display:flex;gap:6px">%s%s</div>' % (''.join(key(c) for c in ROWS[2]), key(ENTER, 74, 'enter', True)) +
      '<div style="display:flex;gap:6px">%s%s%s</div>' % (key('⇧', 106), ''.join(key(c) for c in ROWS[3]), key('⇧', 130)) +
      '<div style="display:flex;gap:6px">%s%s%s</div></div>' % (key('ع / E', 106, 'lang', True), key('<span style="font-size:14px">Space</span>', 400, 'space'), key('', 130)))
def legend(color, name, en, what, on=False):
    return ('<div style="flex:1;display:flex;align-items:center;gap:10px;background:%s;border:3px solid %s;border-radius:18px;padding:8px 12px">'
            '<span style="width:14px;height:14px;flex:none;border-radius:50%%;background:%s"></span>'
            '<div><b style="display:block;font:800 17px/1.4 Alexandria,sans-serif;color:%s">%s <span style="font:700 13px sans-serif;color:%s">%s</span></b>'
            '<span style="font:700 15px/1.4 Alexandria,sans-serif;color:%s">%s</span></div></div>') % (
        '#FFF3CF' if on else '#fff', '#E09A00' if on else BORDER, color, INK, name, MUTED, en, MUTED, what)
S.append(('5 — الشرح: لوحة المفاتيح', 'الدرس 2.1 — الشريحة 5: لوحة المفاتيح', stage(
    topbar(5) +
    cpanel(kb + '<div style="display:flex;gap:10px">%s%s%s%s</div>' % (
        legend(GOLD, 'المسافة', 'Space', 'فراغ بين الكلمات', True), legend('#7CC3EA', 'الإدخال', 'Enter', 'سطر جديد'),
        legend('#FF8A65', 'المسح', 'Backspace', 'يمسح حرفًا'), legend('#9EE0D6', 'تبديل اللغة', 'ع / E', 'عربي أو English')), height=440) +
    colchar('sawi_point', 'ساوي يشرح', H_SAWI) + colbubble('ساوي', 'المسافة تترك فراغًا بين الكلمات.', '٢ من ٥') + nextbtn(), BG, 7, True)))

# 6 match key to job (sort)
def keycap(lbl, color):
    return '<span style="width:150px;height:62px;flex:none;box-sizing:border-box;border-radius:14px;background:#fff;border:3px solid %s;box-shadow:0 5px 0 %s;display:grid;place-items:center;font:800 18px Alexandria,sans-serif;color:%s">%s</span>' % (color, color, INK, lbl)
def slot(txt=None):
    if txt:
        return '<span style="flex:1;height:58px;box-sizing:border-box;border-radius:16px;background:%s;border:3px solid %s;display:flex;align-items:center;gap:10px;padding:0 14px;font:800 19px Alexandria,sans-serif;color:%s"><span style="width:30px;height:30px;border-radius:50%%;background:%s;display:grid;place-items:center">%s</span>%s</span>' % (OKBG, OK, OKTX, OK, icon('check', '#fff', 18), txt)
    return '<span style="flex:1;height:58px;box-sizing:border-box;border-radius:16px;background:#F8F6FC;border:3px dashed #B9AFCB"></span>'
def pairrow(k, color, txt=None):
    return '<div style="display:flex;align-items:center;gap:14px">%s%s%s</div>' % (keycap(k, color), icon('arrow', '#B9AFCB', 26), slot(txt))
def chip_(t):
    return '<span style="background:#fff;border:3px solid %s;border-radius:16px;padding:10px 18px;box-shadow:0 5px 0 %s;font:800 19px Alexandria,sans-serif;color:%s">%s</span>' % (BORDER, BORDER, INK, t)
S.append(('6 — لعبة: ما وظيفة هذا المفتاح؟', 'الدرس 2.1 — الشريحة 6: ما وظيفة هذا المفتاح؟', stage(
    topbar(6) +
    cpanel(qtitle('ضع كل وظيفة أمام مفتاحها.', 28) +
           pairrow('المسافة', GOLD, 'فراغ بين الكلمات') + pairrow('المسح ⌫', '#FF8A65', 'يمسح حرفًا') + pairrow('الإدخال ↵', '#7CC3EA') + pairrow('تبديل اللغة', '#9EE0D6') +
           '<div style="display:flex;gap:12px;justify-content:center;padding-top:4px">%s%s</div>' % (chip_('عربي أو English'), chip_('سطر جديد')), height=440) +
    colchar('adam_point', 'آدم يشير', H_KID, True) + colbubble('آدم', 'بقي مفتاحان! أين نذهب إلى سطر جديد؟') + nextbtn(), BG, 7, True)))

# 7 quiz, correct
S.append(('7 — اختبار (إجابة صحيحة)', 'الدرس 2.1 — الشريحة 7: اختبار سريع', stage(
    topbar(7) +
    cpanel(qtitle('أيّ مفتاح يمسح الحرف الذي كتبته خطأً؟') + option('المسح ⌫', 'ok') + option('الإدخال ↵', letter='٢') + option('المسافة', letter='٣'), height=400) +
    colchar('sawi_celebrate', 'ساوي يحتفل', H_SAWI) + feedcard('ok', 'صحيح!', 'مفتاح المسح يمسح إلى الخلف.') + nextbtn(), BG, 7, True)))
# 8 quiz, try again
S.append(('8 — اختبار (حاول مرة أخرى)', 'الدرس 2.1 — الشريحة 8: اختبار سريع', stage(
    topbar(8) +
    cpanel(qtitle('ماذا يحدث عندما ننقر نقرتين سريعتين على ملف؟') + option('يُفتح', letter='١') + option('يُحذف', 'no') + option('يختفي', letter='٣'), height=400) +
    plate('sawi_encourage', 'ساوي يشجّع') + feedcard('no', 'جرّب مرة أخرى', 'لا تقلق، النقر لا يحذف شيئًا. النقرتان تفتحان الملف.') + nextbtn(), BG, 7, True)))
# 9 off-screen
S.append(('9 — نشاط بلا شاشة', 'الدرس 2.1 — الشريحة 9: نشاط بلا شاشة', stage(
    topbar(9) +
    offscreen('لوحة مفاتيح من الكرتون', [(1, 'ارسم الحروف على قطعة من الكرتون.'), (2, 'اكتب اسمك بالضغط على الحروف واحدًا واحدًا.'), (3, 'دع أحد والديك يجرّب!')],
              'اجلسوا بجانب طفلكم في البداية، واهتموا بجلسته: الظهر مستقيم، والشاشة أمام عينيه، والجلسة قصيرة.') +
    colchar('salma_idea', 'سلمى عندها فكرة', H_KID) + colbubble('سلمى', 'عندي فكرة! نصنع لوحة مفاتيح بأيدينا.') + nextbtn(), BG, 7, True)))
# 10 closing
S.append(('10 — الختام', 'الدرس 2.1 — الشريحة 10: الختام', stage(
    topbar(10) + closing('أصبحت ماهرًا بالماوس ولوحة المفاتيح!', 'حصلت على نجمة الدرس \u2066٢-١\u2069', 'sawi_celebrate', 'في الدرس القادم نكتب أول جملة في بطاقة الترحيب.', '١ من ١'), BG, 2)))

TITLES = []
for i, (bt, t, b) in enumerate(S, 1):
    name = 'L21-%02d' % i
    save(name, t, b); TITLES.append((name, bt))
import json
json.dump(TITLES, open('/home/claude/tools/l21_titles.json', 'w', encoding='utf-8'), ensure_ascii=False)
print('ok', len(S))
