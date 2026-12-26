import sys
exec(open('/home/claude/tools/gen_common.py', encoding='utf-8').read())

NEW = {
 'p_keyboard': '84ebe71e41ee443e251e8ba1bab14e3f', 'p_mouse': '842833afa3f96aad3ca383cb26caf12a', 'p_mic': '82dce51469ad03c0766f2d8c4bbef9ea',
 'p_camera': '998f81eb5eaa97453dff00b4583e4373', 'p_touch': '35277541ace0fd5c40f9211407167448', 'p_monitor': 'dfa5c53f442a66002951152060b4ff84',
 'p_speakers': '8914b7b4fe4dff973661ffe94d3771ce', 'p_printer': '78eac64c6c0124e4bd114e722f902d24', 'p_bulb_on': '37ca35c4f791aea2bae2b79834bcbd9d',
 'p_bulb_off': '12369ea8cc085a4942f310817fa81126',
 'sawi_mic_off': '360471f8a25f56e3be714c1683b34aea', 'salma_board': '84f22e8d2a05a19dc8c3da4a0afbcd43', 'adam_idle': 'f1442cf242b683ec7bbd669a27c2d3f7',
 'salma_thinking': '348c9f14c9810f3d10b49d727f25e2de', 'salma_idea': 'f9c7d9cfa1c3ea944a4667ec6f032fd0', 'bg_nodesk': 'f5b939e7e1cb78cb807c0f68011c634d',
 'sawi_curious': '0b0c8cee3af81c6603a363e3e79997e0', 'sawi_encourage': '94d86bae357b503430bf389b32caab1c',
}
B.update(NEW)
LP = {'p_keyboard': 'props/prop_keyboard', 'p_mouse': 'props/prop_mouse', 'p_mic': 'props/prop_mic', 'p_camera': 'props/prop_camera', 'p_touch': 'props/prop_tablet_touch',
      'p_monitor': 'props/prop_monitor', 'p_speakers': 'props/prop_speakers', 'p_printer': 'props/prop_printer', 'p_bulb_on': 'props/prop_bulb_on', 'p_bulb_off': 'props/prop_bulb_off',
      'sawi_mic_off': 'characters/sawi_mic_off', 'salma_board': 'characters/salma_board', 'adam_idle': 'characters/adam_idle', 'salma_thinking': 'characters/salma_thinking',
      'salma_idea': 'characters/salma_idea', 'bg_nodesk': 'backgrounds/bg_salma_home_nodesk', 'sawi_curious': 'characters/sawi_curious', 'sawi_encourage': 'characters/sawi_encourage'}
for k, v in LP.items():
    L[k] = '/home/claude/tasawy-assets/%s.webp' % v
ASPECT.update({'salma_thinking': 293 / 720, 'salma_idea': 318 / 720, 'adam_idle': 187 / 501, 'sawi_mic_off': 466 / 900})

LESSON = {'num': '١', 'title': ''}
def topbar(n):
    dots = ''.join('<span style="width:%dpx;height:14px;border-radius:999px;background:%s"></span>' % (34 if i == n else 14, PUR if i <= n else BORDER) for i in range(1, TOTAL + 1))
    return ('<div style="position:absolute;top:22px;right:26px;left:26px;display:flex;align-items:center;gap:14px">'
            '<button aria-label="خروج من الدرس" style="width:56px;height:56px;border-radius:50%%;border:0;background:#fff;display:grid;place-items:center;box-shadow:0 4px 0 %s">%s</button>'
            '<div style="background:#fff;border-radius:999px;padding:10px 22px;display:flex;align-items:center;gap:12px;box-shadow:0 4px 0 %s">'
            '<span style="background:#EDE6F9;color:%s;font-weight:700;border-radius:999px;padding:3px 12px;font-size:15px">الدرس %s</span>'
            '<h1 style="margin:0;font-family:%s;font-weight:800;font-size:26px;color:%s;line-height:1.2">%s</h1></div>'
            '<div aria-label="الشريحة %d من %d" style="margin-right:auto;display:flex;gap:7px;background:#fff;padding:12px 16px;border-radius:999px;box-shadow:0 4px 0 %s">%s</div></div>'
            ) % (BORDER, icon('x'), BORDER, PUR, LESSON['num'], HEAD, INK, LESSON['title'], n, TOTAL, BORDER, dots)

# ---------- shared slide pieces ----------
AR = '٠١٢٣٤٥٦٧٨٩'
def step(n, t):
    n = ''.join(AR[int(c)] if c.isdigit() else c for c in n)
    return ('<div style="display:flex;align-items:center;gap:14px"><span style="width:44px;height:44px;flex:none;border-radius:50%%;background:%s;color:%s;display:grid;place-items:center;font:800 21px Alexandria,sans-serif">%s</span>'
            '<p style="margin:0;font:700 21px/1.6 Alexandria,sans-serif;color:%s">%s</p></div>') % (GOLD, INK, n, INK, t)
def imgcard(key, label, sub=None, h=96, w=None, state=None):
    bd, bg = BORDER, '#fff'
    if state == 'ok': bd, bg = '#16A36F', '#E6F7EF'
    ws = 'width:%dpx;' % w if w else 'flex:1;'
    s = ('<div style="%sbox-sizing:border-box;background:%s;border:3px solid %s;border-radius:22px;padding:10px 8px;display:flex;flex-direction:column;align-items:center;gap:4px;box-shadow:0 5px 0 %s;text-align:center">'
         '<div style="height:%dpx;display:grid;place-items:center"><img src="%s" alt="%s" style="max-height:%dpx;max-width:100%%;object-fit:contain"></div>'
         '<span style="font:800 19px/1.5 Alexandria,sans-serif;color:%s">%s</span>') % (ws, bg, bd, bd, h, u(key), label, h, INK, label)
    if sub: s += '<span style="font:700 16px/1.5 Alexandria,sans-serif;color:%s">%s</span>' % (MUTED, sub)
    return s + '</div>'

def imgoption(key, label, state=None, letter=None):
    bd, bg, tx = BORDER, '#fff', INK
    badge = '<span style="width:36px;height:36px;border-radius:50%%;background:#EDE6F9;color:%s;display:grid;place-items:center;font:800 18px Alexandria,sans-serif">%s</span>' % (PUR, letter or '')
    if state == 'ok':
        bd, bg, tx = '#16A36F', '#E6F7EF', '#0E7A55'
        badge = '<span style="width:36px;height:36px;border-radius:50%%;background:#16A36F;display:grid;place-items:center">%s</span>' % icon('check', '#fff', 22)
    return ('<button style="flex:1;box-sizing:border-box;background:%s;border:3px solid %s;border-radius:24px;padding:12px 10px;display:flex;flex-direction:column;align-items:center;gap:6px;box-shadow:0 5px 0 %s;font:800 22px/1.5 Alexandria,sans-serif;color:%s">'
            '%s<img src="%s" alt="" style="height:110px;max-width:100%%;object-fit:contain">%s</button>') % (bg, bd, bd, tx, badge, u(key), label)

def feedcard(kind, title, text):
    if kind == 'ok': bg, bd, tx, ic = '#E6F7EF', '#16A36F', '#0E7A55', icon('check', '#fff', 22)
    else: bg, bd, tx, ic = '#FDECEC', '#E5534B', '#B3261E', icon('retry', '#fff', 22)
    return ('<div style="position:absolute;top:%dpx;right:%dpx;width:%dpx;box-sizing:border-box;background:%s;border:3px solid %s;border-radius:26px;padding:16px 20px;box-shadow:0 5px 0 %s">'
            '<div style="display:flex;align-items:center;gap:10px;margin-bottom:6px"><span style="width:38px;height:38px;border-radius:50%%;background:%s;display:grid;place-items:center">%s</span><b style="font:800 22px %s;color:%s">%s</b></div>'
            '<p style="margin:0;font:700 19px/1.65 Alexandria,sans-serif;color:%s">%s</p></div>') % (P_TOP, COL_RIGHT, COL_W, bg, bd, bd, bd, ic, HEAD, tx, title, tx, text)

def offscreen(title, steps, note):
    return cpanel('<div style="display:flex;align-items:center;gap:12px">%s%s</div>' % (icon('home', ORG, 40), qtitle(title, 34)) +
                  ''.join(step(str(n), t) for n, t in steps) +
                  '<div style="margin-top:auto;background:#FFF0E3;border-radius:20px;padding:14px 18px;font:500 17px/1.8 Alexandria,sans-serif;color:%s"><b style="font-weight:800">ملاحظة للأهل:</b> %s</div>' % (INK, note))

def closing(line1, badge, key, bub, count):
    star = ('<div style="width:132px;height:132px;border-radius:50%%;background:#FFF3CF;display:grid;place-items:center;box-shadow:0 0 0 10px rgba(255,190,33,.25)">'
            '<svg width="84" height="84" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z" fill="%s" stroke="#E09A00" stroke-width="1" stroke-linejoin="round"></path></svg></div>') % GOLD
    return ('<div style="position:absolute;top:%dpx;right:%dpx;left:%dpx;height:%dpx;box-sizing:border-box;background:#fff;border-radius:34px;box-shadow:0 8px 0 %s,0 24px 50px rgba(36,15,96,.14);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;padding:0 30px">' % (P_TOP + 20, P_RIGHT, 120, 420, BORDER) +
            star + '<h2 style="margin:0;font:800 46px/1.5 %s;color:%s">أحسنت يا مستكشف!</h2>' % (HEAD, INK) +
            '<p style="margin:0;font:700 22px/1.6 Alexandria,sans-serif;color:%s">%s</p>' % (MUTED, line1) +
            '<div style="background:#FFF3CF;border-radius:999px;padding:8px 22px;font:800 19px Alexandria,sans-serif;color:%s">%s</div></div>' % (INK, badge) +
            colchar(key, 'ساوي يحتفل', H_SAWI) + colbubble('ساوي', bub, count) +
            '<div style="position:absolute;bottom:30px;left:34px;display:flex;gap:14px">'
            '<button style="background:#fff;color:%s;border:3px solid %s;border-radius:999px;padding:13px 24px;font:800 21px Alexandria,sans-serif;box-shadow:0 6px 0 %s">العودة إلى الخريطة</button>' % (INK, BORDER, BORDER) +
            '<button style="background:%s;color:#fff;border:0;border-radius:999px;padding:16px 28px;font:800 22px Alexandria,sans-serif;box-shadow:0 6px 0 %s">الدرس التالي</button></div>' % (PUR, INK))

def pixgrid(rows, cell=56, digits=True, lit=GOLD, hint=None):
    cells = ''
    for r, row in enumerate(rows):
        for c, v in enumerate(row):
            on = v == 1
            bg = lit if on else ('#F3EFFA' if not hint or hint[r][c] == 0 else '#EFE4C8')
            cells += ('<div style="width:%dpx;height:%dpx;border-radius:10px;background:%s;border:2px solid %s;display:grid;place-items:center;font:800 %dpx Alexandria,sans-serif;color:%s">%s</div>'
                      ) % (cell, cell, bg, '#E09A00' if on else BORDER, int(cell * .42), INK if on else '#B5ABC9', (str(v) if digits else ''))
    n = len(rows[0])
    return '<div style="display:grid;grid-template-columns:repeat(%d,%dpx);gap:6px;direction:ltr">%s</div>' % (n, cell, cells)

def minipix(rows, cell=18):
    cells = ''.join('<div style="width:%dpx;height:%dpx;border-radius:4px;background:%s"></div>' % (cell, cell, PUR if v else '#E7E0F4') for row in rows for v in row)
    return '<div style="display:grid;grid-template-columns:repeat(%d,%dpx);gap:3px;direction:ltr">%s</div>' % (len(rows[0]), cell, cells)

ARROW = [[0,0,1,0,0],[0,1,1,1,0],[1,1,1,1,1],[0,0,1,0,0],[0,0,1,0,0]]
HEART = [[0,1,0,1,0],[1,1,1,1,1],[1,1,1,1,1],[0,1,1,1,0],[0,0,1,0,0]]
SQUARE = [[1,1,1,1,1],[1,0,0,0,1],[1,0,0,0,1],[1,0,0,0,1],[1,1,1,1,1]]

def scene_bubble(who, text, right, width, tail, count=None, top=96, size=26):
    return bubble(who, text, top, right, width, tail, count, size)

def emit(prefix, slides):
    for i, (t, b) in enumerate(slides, 1):
        save('%s-%02d' % (prefix, i), t, b)

# ================= Lesson 1.2 =================
LESSON.update(num='٢', title='أجزاء الكمبيوتر')
T = 'الدرس 1.2 — '
S12 = []
S12.append((T + 'الشريحة 1: قصة الافتتاح', stage(
    shadow(1110, 660, 95) + shadow(680, 666, 120) + shadow(430, 666, 90) +
    '<div style="position:absolute;left:84px;top:370px;width:192px;height:56px;display:flex;align-items:center;justify-content:center;font:800 24px/1.3 %s;color:%s;white-space:nowrap">حيّ المستكشفين</div>' % (HEAD, INK) +
    char('sawi_mic_off', 'ساوي محتار ولا يسمع', 50, 62, 330) + char('salma', 'سلمى تلوّح', 459, 56, 400) + char('adam_point', 'آدم يشير إلى ساوي', 751, 56, 410) +
    topbar(1) + scene_bubble('سلمى', 'ساوي؟ هل تسمعني؟', 480, 400, 140, '٣ من ٦') + nextbtn(), 'bg_street')))

S12.append((T + 'الشريحة 2: سؤال استكشافي', stage(
    topbar(2) +
    cpanel(qtitle('كيف يعرف الكمبيوتر ما نريده منه؟') +
           '<p style="margin:-8px 0 0;font:500 18px Alexandria,sans-serif;color:%s">اختر طريقة</p>' % MUTED +
           '<div style="display:flex;gap:16px;flex:1">' + imgoption('p_keyboard', 'نكتب له', letter='١') + imgoption('p_mic', 'نتكلّم معه', letter='٢') + imgoption('p_touch', 'نلمس الشاشة', letter='٣') + '</div>',
           height=420) +
    plate('sawi_curious', 'ساوي فضولي') + colbubble('ساوي', 'كلّ الطرق صحيحة! اختر واحدة.') + nextbtn(), 'bg_street', 7, True)))

S12.append((T + 'الشريحة 3: المدخلات', stage(
    topbar(3) +
    cpanel(qtitle('المُدخَلات: كيف تدخل المعلومات؟') +
           '<div style="display:flex;gap:10px;justify-content:center">' +
           imgcard('p_keyboard', 'لوحة المفاتيح', 'نكتب بها', 90) + imgcard('p_mouse', 'الماوس', 'نختار به', 90) + imgcard('p_mic', 'الميكروفون', 'يسمع صوتنا', 90) +
           imgcard('p_camera', 'الكاميرا', 'ترى الصور', 90) + imgcard('p_touch', 'شاشة اللمس', 'نلمسها', 90) + '</div>', height=330) +
    colchar('sawi_point', 'ساوي يشرح', H_SAWI) + colbubble('ساوي', 'لوحة المفاتيح نكتب بها، والماوس نختار به.', '٢ من ٥') + nextbtn(), 'bg_street', 7, True)))

S12.append((T + 'الشريحة 4: المخرجات', stage(
    topbar(4) +
    cpanel(qtitle('المُخرَجات: كيف تخرج النتيجة؟') +
           '<div style="display:flex;gap:16px">' + imgcard('p_monitor', 'الشاشة', 'نرى عليها', 130) + imgcard('p_speakers', 'السمّاعات', 'نسمع منها', 130) + imgcard('p_printer', 'الطابعة', 'تطبع على الورق', 130) + '</div>',
           height=400) +
    colchar('sawi_point', 'ساوي يشرح', H_SAWI) + colbubble('ساوي', 'المخرجات أجزاء تُخرج النتيجة لنا.', '١ من ٤') + nextbtn(), 'bg_street', 7, True)))

# analogy: Adam with labelled arrows (inputs = gold, outputs = mint)
def tag(text, sub, color, bd):
    return ('<div style="background:%s;border:3px solid %s;border-radius:18px;padding:6px 14px;text-align:center">'
            '<b style="display:block;font:800 20px/1.4 Alexandria,sans-serif;color:%s">%s</b><span style="font:700 15px/1.4 Alexandria,sans-serif;color:#262039">%s</span></div>') % (color, bd, INK, text, sub)
body = ('<div style="position:relative;height:380px">'
        '<img src="%s" alt="آدم" style="position:absolute;left:50%%;transform:translateX(-50%%);top:0;height:380px">' % u('adam_idle') +
        '<svg width="756" height="380" viewBox="0 0 756 380" aria-hidden="true" style="position:absolute;inset:0">'
        '<path d="M520 52 Q450 50 390 58" stroke="#E09A00" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="2 9"></path><circle cx="390" cy="58" r="7" fill="#E09A00"></circle>'
        '<path d="M520 150 Q470 110 424 78" stroke="#E09A00" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="2 9"></path><circle cx="424" cy="78" r="7" fill="#E09A00"></circle>'
        '<path d="M236 70 Q310 90 378 96" stroke="#2E9E6A" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="2 9"></path><circle cx="378" cy="96" r="7" fill="#2E9E6A"></circle>'
        '<path d="M236 200 Q295 202 330 214" stroke="#2E9E6A" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="2 9"></path><circle cx="330" cy="214" r="7" fill="#2E9E6A"></circle>'
        '</svg>'
        '<div style="position:absolute;right:0;top:20px;width:210px">' + tag('العين', 'مثل الكاميرا', '#FFF3CF', GOLD) + '</div>'
        '<div style="position:absolute;right:0;top:120px;width:210px">' + tag('الأذن', 'مثل الميكروفون', '#FFF3CF', GOLD) + '</div>'
        '<div style="position:absolute;left:0;top:40px;width:220px">' + tag('الفم', 'مثل السمّاعة', '#DDF5E7', '#5DC28E') + '</div>'
        '<div style="position:absolute;left:0;top:170px;width:220px">' + tag('اليدان', 'مثل الطابعة', '#DDF5E7', '#5DC28E') + '</div>'
        '<div style="position:absolute;right:0;bottom:0;font:800 22px %s;color:#B07A00">مُدخَلات</div>' % HEAD +
        '<div style="position:absolute;left:0;bottom:0;font:800 22px %s;color:#1F7A55">مُخرَجات</div></div>' % HEAD)
S12.append((T + 'الشريحة 5: تشبيه', stage(
    topbar(5) + cpanel(qtitle('جسمنا يشبه الكمبيوتر!', 28) + body) +
    plate('sawi_happy', 'ساوي سعيد') + colbubble('ساوي', 'فكرة ذكية يا آدم!', '٢ من ٢') + nextbtn(), 'bg_street', 7, True)))

def drop2(title, cards, color):
    return ('<div style="flex:1;border:3px dashed %s;border-radius:26px;background:#F8F6FC;padding:12px 14px;display:flex;flex-direction:column;gap:8px;min-height:150px">'
            '<h3 style="margin:0;font:800 22px/1.5 %s;color:%s">%s</h3><div style="display:flex;flex-wrap:wrap;gap:10px">%s</div></div>') % (color, HEAD, INK, title, cards)
S12.append((T + 'الشريحة 6: نشاط التصنيف', stage(
    topbar(6) +
    cpanel(qtitle('مُدخَلات أم مُخرَجات؟', 28) +
           '<div style="display:flex;gap:16px">' + drop2('مُدخَلات', propcard('p_keyboard', 'لوحة المفاتيح', 'ok'), GOLD) + drop2('مُخرَجات', propcard('p_monitor', 'الشاشة', 'ok'), '#5DC28E') + '</div>' +
           '<div style="display:flex;gap:10px;justify-content:center">' + ''.join(propcard(k, l) for k, l in [('p_mouse', 'الماوس'), ('p_speakers', 'السمّاعات'), ('p_mic', 'الميكروفون'), ('p_printer', 'الطابعة')]) + '</div>') +
    colchar('sawi_point', 'ساوي', H_SAWI) + colbubble('ساوي', 'هل يُدخل المعلومة، أم يُخرج النتيجة؟') + nextbtn(), 'bg_street', 7, True)))

S12.append((T + 'الشريحة 7: اختبار سريع (إجابة صحيحة)', stage(
    topbar(7) +
    cpanel('<div style="display:flex;align-items:center;gap:18px"><img src="%s" alt="هاتف" style="height:110px">%s</div>' % (u('p_phone'), qtitle('شاشة اللمس في الهاتف: مُدخَل أم مُخرَج؟', 30)) +
           option('مُدخَل', letter='١') + option('مُخرَج', letter='٢') + option('الاثنان معًا', 'ok')) +
    colchar('sawi_celebrate', 'ساوي يحتفل', H_SAWI) + feedcard('ok', 'رائع!', 'نلمسها فنُدخل الأوامر، ونرى عليها النتيجة.') + nextbtn(), 'bg_street', 7, True)))

S12.append((T + 'الشريحة 8: اختبار سريع', stage(
    topbar(8) +
    cpanel('<div style="display:flex;align-items:center;gap:18px"><img src="%s" alt="سمّاعات" style="height:120px">%s</div>' % (u('p_speakers'), qtitle('تسمع أغنية من السمّاعة. السمّاعة هنا...', 30)) +
           '<div style="display:flex;gap:16px">' + option('مُدخَل', letter='١') + option('مُخرَج', letter='٢') + '</div>', height=300) +
    plate('sawi_curious', 'ساوي فضولي') + colbubble('ساوي', 'فكّر: هل الصوت يدخل أم يخرج؟') + nextbtn(), 'bg_street', 7, True)))

S12.append((T + 'الشريحة 9: نشاط بلا شاشة', stage(
    topbar(9) +
    offscreen('لعبة: أنا الكمبيوتر', [(1, 'يقول أحد والديك أمرًا، مثل: ارسم شمسًا. هذا هو المُدخَل.'), (2, 'أنت تفكّر. وهذه هي المُعالَجة.'), (3, 'ثم ترسم. وهذا هو المُخرَج.'), (4, 'تبادلا الأدوار!')],
              'دعوا طفلكم يسمّي أجزاء الأجهزة في بيتكم.') +
    colchar('salma_idea', 'سلمى لديها فكرة', H_KID) + colbubble('سلمى', 'العب مع أحد والديك!') + nextbtn(), 'bg_street', 7, True)))

S12.append((T + 'الشريحة 10: الختام', stage(
    topbar(10) + closing('الآن تعرف كيف تدخل المعلومات وكيف تخرج.', 'حصلت على نجمة الدرس الثاني', 'sawi_celebrate', 'شكرًا لأنك ساعدتني أسمع من جديد!', '١ من ٣'), 'bg_street', 2)))
emit('L12', S12)

# ================= Lesson 1.3 =================
LESSON.update(num='٣', title='لغة الصفر والواحد')
T = 'الدرس 1.3 — '
S13 = []
# salma_board 1099x1350 shown at 400px high -> scale .2963 ; board white area approx x 600-1060, y 100-700 in source
BH = 400; sc = BH / 1350.0; bw = 1099 * sc
bx_right = 520  # right offset of salma_board image
S13.append((T + 'الشريحة 1: قصة الافتتاح', stage(
    shadow(1110, 668, 95) + shadow(int(1280 - bx_right - bw / 2), 672, 150) + shadow(250, 672, 80) +
    char('salma_board', 'سلمى تكتب على السبورة', bx_right, 46, BH) +
    '<div style="position:absolute;right:%dpx;bottom:%dpx;width:%dpx;height:%dpx;display:grid;place-items:center;font:800 44px %s;color:%s;transform:rotate(-2deg)">قطّة</div>'
    % (int(bx_right + (1099 - 1000) * sc), int(46 + (1350 - 560) * sc), int(330 * sc), int(260 * sc), HEAD, PUR) +
    char('sawi_loading', 'ساوي يفكّر', 60, 62, 320) + char('adam_idle', 'آدم يستمع', 960, 52, 360) +
    topbar(1) + scene_bubble('ساوي', 'أنا لا أفهم الحروف كما تفهمينها يا سلمى.', 30, 380, 120, '٢ من ٤', 96, 24) + nextbtn(), 'bg_nodesk', 1.5)))

S13.append((T + 'الشريحة 2: سؤال استكشافي', stage(
    topbar(2) +
    cpanel(qtitle('هل يمكن أن نرسم صورة بلونين فقط؟') +
           '<div style="display:flex;gap:10px;align-items:center;margin:-4px 0 4px"><span style="width:36px;height:36px;border-radius:10px;background:%s"></span><span style="width:36px;height:36px;border-radius:10px;background:#F3EFFA;border:2px solid %s"></span>'
           '<span style="font:500 18px Alexandria,sans-serif;color:%s">لونان فقط</span></div>' % (GOLD, BORDER, MUTED) +
           option('نعم', letter='١') + option('لا', letter='٢') + option('لست متأكدًا', letter='٣'), height=430) +
    plate('sawi_curious', 'ساوي فضولي') + colbubble('ساوي', 'سنجرّب معًا بعد قليل!') + nextbtn(), 'bg_nodesk', 7, True)))

def bulbcard(key, digit, label, on):
    return ('<div style="flex:1;background:%s;border:3px solid %s;border-radius:28px;padding:16px;display:flex;flex-direction:column;align-items:center;gap:6px">'
            '<img src="%s" alt="%s" style="height:170px"><div style="font:800 64px/1 Alexandria,sans-serif;color:%s">%s</div>'
            '<span style="font:800 22px %s;color:%s">%s</span></div>') % ('#FFF3CF' if on else '#F1EEF6', GOLD if on else BORDER, u(key), label, INK, digit, HEAD, INK, label)
S13.append((T + 'الشريحة 3: المصباح', stage(
    topbar(3) +
    cpanel(qtitle('المصباح يتكلّم بلغة الكمبيوتر') + '<div style="display:flex;gap:20px">' + bulbcard('p_bulb_off', '0', 'مطفأ', False) + bulbcard('p_bulb_on', '1', 'مضاء', True) + '</div>', height=440) +
    colchar('sawi_point', 'ساوي يشرح', H_SAWI) + colbubble('ساوي', 'إذا كان مطفأً فهو صفر، وإذا كان مضاءً فهو واحد.', '٢ من ٣') + nextbtn(), 'bg_nodesk', 7, True)))

row5 = ''.join('<img src="%s" alt="" style="height:54px">' % u('p_bulb_on' if v else 'p_bulb_off') for v in [1, 0, 1, 1, 0])
def stagebox(n, inner, label):
    return ('<div style="flex:1;background:#F8F6FC;border:3px solid %s;border-radius:24px;padding:14px 10px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:8px;min-height:250px">'
            '<span style="width:34px;height:34px;border-radius:50%%;background:%s;color:#fff;display:grid;place-items:center;font:800 17px Alexandria,sans-serif">%s</span>'
            '<div style="flex:1;display:grid;place-items:center">%s</div><span style="font:800 19px/1.5 %s;color:%s;text-align:center">%s</span></div>') % (BORDER, PUR, n, inner, HEAD, INK, label)
arrowL = '<div style="display:grid;place-items:center;flex:none">%s</div>' % icon('arrow', PUR, 34)
S13.append((T + 'الشريحة 4: من المصباح إلى الصورة', stage(
    topbar(4) +
    cpanel(qtitle('من مصباح واحد إلى صورة كاملة') +
           '<div style="display:flex;gap:8px;align-items:stretch">' + stagebox('١', '<img src="%s" alt="مصباح" style="height:110px">' % u('p_bulb_on'), 'مصباح واحد: نعم أو لا') + arrowL +
           stagebox('٢', '<div style="display:flex;gap:2px;direction:ltr">%s</div>' % row5, 'صفّ مصابيح: يقول أكثر') + arrowL +
           stagebox('٣', minipix(ARROW, 22), 'شبكة مربعات: صورة!') + '</div>', height=440) +
    colchar('adam_point', 'آدم يسأل', H_KID, True) + colbubble('آدم', 'إذن كلّ صورة على الشاشة مصنوعة من مربعات صغيرة؟', '٢ من ٣', 21) + nextbtn(), 'bg_nodesk', 7, True)))

partial = [[0,1,0,1,0],[1,1,1,0,0],[1,1,0,0,0],[0,0,0,0,0],[0,0,0,0,0]]
S13.append((T + 'الشريحة 5: نشاط الرسم', stage(
    topbar(5) +
    cpanel('<div style="display:flex;gap:30px;align-items:center;height:100%">'
           '<div style="flex:1;display:flex;flex-direction:column;gap:14px">' + qtitle('ارسم قلبًا بالأصفار والآحاد!', 30) +
           '<p style="margin:0;font:700 20px/1.8 Alexandria,sans-serif;color:%s">اضغط المربع ليتحوّل من <b style="color:%s">0</b> إلى <b style="color:#B07A00">1</b>.<br>المربع المضيء هو الواحد.</p>' % (INK, MUTED) +
           '<div style="display:flex;gap:10px;align-items:center"><span style="width:30px;height:30px;border-radius:8px;background:%s;border:2px solid #E09A00"></span><span style="font:700 17px Alexandria,sans-serif">= 1</span>'
           '<span style="width:30px;height:30px;border-radius:8px;background:#F3EFFA;border:2px solid %s;margin-right:14px"></span><span style="font:700 17px Alexandria,sans-serif">= 0</span></div></div>' % (GOLD, BORDER) +
           pixgrid(partial, 64) + '</div>') +
    colchar('sawi_point', 'ساوي', H_SAWI) + colbubble('ساوي', 'اضغط المربعات وارسم قلبًا!') + nextbtn(), 'bg_nodesk', 7, True)))

def picopt(rows, label, letter):
    return ('<button style="flex:1;background:#fff;border:3px solid %s;border-radius:22px;padding:12px;display:flex;flex-direction:column;align-items:center;gap:8px;box-shadow:0 5px 0 %s;font:800 20px Alexandria,sans-serif;color:%s">'
            '<span style="width:34px;height:34px;border-radius:50%%;background:#EDE6F9;color:%s;display:grid;place-items:center;font:800 17px Alexandria,sans-serif">%s</span>%s%s</button>') % (BORDER, BORDER, INK, PUR, letter, minipix(rows, 16), label)
S13.append((T + 'الشريحة 6: اقرأ الرمز', stage(
    topbar(6) +
    cpanel(qtitle('اقرأ رمز ساوي: أيّ صورة يرسمها؟', 28) +
           '<div style="display:flex;gap:26px;align-items:center">' + pixgrid([[v if False else v for v in r] for r in ARROW], 50, True, '#fff') +
           '<div style="flex:1;display:flex;gap:12px">' + picopt(ARROW, 'سهم', '١') + picopt(HEART, 'قلب', '٢') + picopt(SQUARE, 'مربع', '٣') + '</div></div>') +
    plate('sawi_think', 'ساوي يفكّر') + colbubble('ساوي', 'لوّن في عقلك كلّ مربع فيه 1.') + nextbtn(), 'bg_nodesk', 7, True)))

S13.append((T + 'الشريحة 7: اختبار سريع (حاول مرة أخرى)', stage(
    topbar(7) +
    cpanel(qtitle('كيف يخزّن الكمبيوتر الصور والأصوات والألعاب؟', 30) +
           option('بالأصفار والآحاد', letter='١') + option('بالحروف فقط', 'no') + option('بالألوان فقط', letter='٣'), height=420) +
    plate('sawi_encourage', 'ساوي يشجّع') + feedcard('no', 'جرّب مرة أخرى', 'تذكّر المصابيح: مطفأ ومضاء. الكمبيوتر يحوّل كلّ شيء إلى صفر وواحد.') + nextbtn(), 'bg_nodesk', 7, True)))

S13.append((T + 'الشريحة 8: تأمل', stage(
    shadow(1040, 676, 90) + char('salma_thinking', 'سلمى تفكّر', 150, 40, 380) +
    topbar(8) +
    '<div style="position:absolute;top:%dpx;left:40px;width:500px;box-sizing:border-box;background:#fff;border-radius:30px;padding:26px 30px;box-shadow:0 8px 0 %s">' % (P_TOP, BORDER) +
    qtitle('انظر إلى أيّ شاشة في بيتك عن قرب، دون أن تلمسها.', 26) +
    '<div style="display:flex;align-items:center;gap:16px;margin-top:14px">' + minipix(HEART, 14) +
    '<p style="margin:0;font:500 18px/1.7 Alexandria,sans-serif;color:%s">هل ترى أنها مصنوعة من نقاط صغيرة؟ لا تحتاج أن تكتب شيئًا هنا.</p></div></div>' % MUTED +
    bubble('سلمى', 'هل ترى النقاط الصغيرة؟', P_TOP, 70, 400, 150, None, 26) + nextbtn(), 'bg_nodesk', 1.5)))

S13.append((T + 'الشريحة 9: نشاط بلا شاشة', stage(
    topbar(9) +
    offscreen('رسائل سرية بالمربعات', [(1, 'خذ ورقة مربعات.'), (2, 'يكتب أحد والديك رمزًا من أصفار وآحاد.'), (3, 'لوّن كلّ مربع فيه واحد. ماذا ظهر؟'), (4, 'اكتب أنت رمزًا ليحلّه هو!')],
              'لا تحتاجون لشرح تقني. يكفي أن يربط طفلكم الصورة بالنقاط.') +
    colchar('adam_confident', 'آدم', H_KID) + colbubble('آدم', 'خذ ورقة مربعات!') + nextbtn(), 'bg_nodesk', 7, True)))

S13.append((T + 'الشريحة 10: الختام', stage(
    topbar(10) + closing('الآن تعرف لغتي السرية: صفر وواحد!', 'حصلت على نجمة الدرس الثالث', 'sawi_balloons', 'في الدرس القادم: أين أفكّر، وأين أحفظ أشيائي!', '٢ من ٢'), 'bg_nodesk', 2)))
emit('L13', S13)
print('ok', len(S12), len(S13))
