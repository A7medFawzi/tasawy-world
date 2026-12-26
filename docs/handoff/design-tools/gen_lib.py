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

