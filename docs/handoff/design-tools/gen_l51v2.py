import sys, json
exec(open('/home/claude/tools/gen_lib.py', encoding='utf-8').read())
import disable_next
TOTAL = 9
LESSON.update(num='⁦٥-١⁩', title='أول برنامج')
T = 'الدرس 5.1 — '
BL = json.load(open('/home/claude/tools/l2_blobs.json'))
BL.update({'bg_l2_plaza_dark': '791db82d0b0b8156e36e7aae07d57332', 'bg_l2_plaza_lit': '4544b0871437d287cd0c140d25d06308', 'bg_l2_stage_dark': '5bdc58859fa0f8291aef0f69426f3c70', 'bg_l2_stage_lit': 'f7f639b2d6fd80ec90a3db43c324af3b'})
for k, v in BL.items():
    B[k] = v; L[k] = '/home/claude/tasawy-assets/%s/%s.webp' % ('backgrounds' if k.startswith('bg_') else 'props', k)

CAT = {'event': ('#FFBE21', '#D99400', INK), 'motion': ('#2B7DE0', '#17559F', '#fff'),
       'looks': ('#7B3FD1', '#52279A', '#fff'), 'control': ('#FF8A1F', '#C85F00', INK)}
GLYPH = {
 'event': '<path d="M6 3v18" stroke-width="2.6"/><path d="M8 4h11l-3 4.2 3 4.2H8z" fill="currentColor"/>',
 'motion': '<path d="M4 12h15M13 6l6 6-6 6" stroke-width="2.8"/>',
 'looks': '<path d="M4 6a3 3 0 013-3h10a3 3 0 013 3v7a3 3 0 01-3 3h-6l-5 4v-4a3 3 0 01-2-3z" stroke-width="2.4"/>',
 'control': '<path d="M7 3h10M7 21h10M8 3c0 6 8 6 8 9s-8 3-8 9" stroke-width="2.4"/>'}
def chip(cat, tx):
    return ('<span aria-hidden="true" style="width:32px;height:32px;border-radius:50%%;flex:none;background:rgba(255,255,255,.3);display:grid;place-items:center;color:%s">'
            '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">%s</svg></span>') % (tx, GLYPH[cat])

def blk(cat, label, val=None, hat=False, glow=False, ghost=False, w=None, tab=True, suf=''):
    bg, dk, tx = CAT[cat]
    ws = 'width:%dpx;' % w if w else ''
    if ghost:
        return '<div style="box-sizing:border-box;%sheight:62px;border-radius:28px 28px 14px 14px;border:3px dashed #B9AFCB;background:rgba(237,230,249,.55)"></div>' % (ws or 'width:100%;')
    v = ''
    if val is not None:
        v = '<span style="background:#fff;color:%s;border-radius:11px;padding:0 12px;font:800 18px/1.7 Alexandria,sans-serif;min-width:44px;white-space:nowrap;text-align:center;box-shadow:inset 0 2px 0 #E7E0F4">%s</span>' % (INK, val)
    rad = 'border-radius:30px 30px 14px 14px;' if hat else 'border-radius:14px;'
    ring = ',0 0 0 7px rgba(22,163,111,.4)' if glow else ''
    tabel = '<span style="position:absolute;right:24px;bottom:-8px;width:36px;height:10px;background:%s;border-radius:0 0 9px 9px;box-shadow:0 3px 0 %s"></span>' % (bg, dk) if tab else ''
    return ('<div style="position:relative;box-sizing:border-box;%sdisplay:flex;align-items:center;gap:10px;background:%s;color:%s;%spadding:8px 12px 8px 14px;min-height:50px;'
            'box-shadow:inset 0 2px 0 rgba(255,255,255,.38),0 4px 0 %s%s;font:800 18px/1.4 Alexandria,sans-serif">%s<span>%s</span>%s%s%s</div>') % (ws, bg, tx, rad, dk, ring, chip(cat, tx), label, v, ('<span style="white-space:nowrap">%s</span>' % suf) if suf else '', tabel)

def stack(*blocks):
    out = ''.join('<div style="margin-top:%dpx;position:relative;z-index:%d">%s</div>' % (0 if i == 0 else -1, 20 - i, b) for i, b in enumerate(blocks))
    return '<div style="display:flex;flex-direction:column;align-items:flex-start">%s</div>' % out

def palette(items, z=.76):
    rows = ''.join('<div style="margin-bottom:%dpx;zoom:%s">%s</div>' % (round(14 * z / .76), z, b) for b in items)
    return ('<div style="width:236px;flex:none;box-sizing:border-box;background:#F3EDF9;border-radius:22px;padding:14px 12px 4px">'
            '<b style="display:block;font:800 18px %s;color:%s;margin:0 4px 12px">البلوكات</b>%s</div>') % (HEAD, INK, rows)

def workspace(inner):
    return ('<div style="flex:1;min-width:0;box-sizing:border-box;position:relative;background-color:#fff;border:2px solid #E3DAF3;border-radius:22px;padding:18px;'
            'background-image:radial-gradient(#E7E0F4 1.6px,transparent 1.6px);background-size:22px 22px;display:flex;flex-direction:column;align-items:flex-start">%s</div>') % inner

def sawi_in_stage(left, say=None, h=150):
    w = round(h * 269 / 495)
    s = ('<div style="position:absolute;left:%dpx;bottom:26px;width:%dpx;height:12px;border-radius:50%%;background:rgba(36,15,96,.22);filter:blur(2px)"></div>'
         '<img src="%s" alt="ساوي" style="position:absolute;left:%dpx;bottom:30px;height:%dpx">') % (left + 6, w - 12, u('sawi_idle'), left, h)
    if say:
        bl = min(max(left - 40, 12), 500 - 228)
        s += ('<div dir="rtl" style="position:absolute;left:%dpx;bottom:%dpx;box-sizing:border-box;width:max-content;max-width:216px;background:#fff;border-radius:18px;padding:8px 14px;font:700 16px/1.55 Alexandria,sans-serif;color:%s;box-shadow:0 4px 0 %s">%s'
              '<span style="position:absolute;bottom:-8px;left:%dpx;width:16px;height:16px;background:#fff;transform:rotate(45deg);border-radius:3px"></span></div>') % (bl, 30 + h + 14, INK, BORDER, say, max(left + 30 - bl, 18))
    return s

def swing_in_stage(lit, left=16, h=172):
    sc = h / 651.0
    seat = ('<img src="%s" alt="" style="position:absolute;left:%dpx;top:%dpx;width:%dpx;transform-origin:%dpx %dpx;transform:rotate(%sdeg)">') % (
        u('prop_swing_seat'), round(313 * sc), round(96 * sc), round(297 * sc), round((460 - 313) * sc), round((81 - 96) * sc), '-7' if lit else '0')
    glow = '<div style="position:absolute;left:-30px;top:-10px;width:%dpx;height:%dpx;border-radius:50%%;background:radial-gradient(rgba(255,190,33,.6),transparent 68%%)"></div>' % (round(900 * sc) + 60, h + 40) if lit else ''
    sparks = ''
    if lit:
        for x, y, s_ in ((8, 6, 20), (150, -6, 16), (96, -18, 14)):
            sparks += '<svg width="%d" height="%d" viewBox="0 0 24 24" style="position:absolute;left:%dpx;top:%dpx" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z" fill="#FFBE21"/></svg>' % (s_, s_, x, y)
    return ('<div style="position:absolute;left:%dpx;bottom:34px;width:%dpx;height:%dpx">%s'
            '<img src="%s" alt="" style="position:absolute;left:0;top:0;height:%dpx">%s%s</div>') % (left, round(900 * sc), h, glow, u('prop_swing_frame'), h, seat, sparks)

def stage_box(sawi_x, say=None, lit=False):
    return ('<div role="img" aria-label="ساحة الألعاب في مدينة البلوكات: ساوي والمرجيحة" style="position:relative;width:500px;height:300px;flex:none;border-radius:24px;overflow:hidden;'
            'border:3px solid #fff;box-shadow:0 0 0 2px %s,0 6px 0 %s"><img src="%s" alt="" style="position:absolute;inset:0;width:100%%;height:100%%;object-fit:cover;object-position:center bottom">%s%s</div>') % (
        BORDER, BORDER, u('bg_l2_stage_lit' if lit else 'bg_l2_stage_dark'), swing_in_stage(lit), sawi_in_stage(sawi_x, say))

def btn(label, bg, dk, icon_svg, running=False):
    ring = ',0 0 0 7px rgba(22,163,111,.35)' if running else ''
    return ('<button style="flex:1;height:56px;border:0;border-radius:999px;background:%s;color:#fff;display:flex;align-items:center;justify-content:center;gap:12px;font:800 22px Alexandria,sans-serif;box-shadow:0 6px 0 %s%s">%s%s</button>') % (bg, dk, ring, icon_svg, label)
FLAG = '<svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3v18" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/><path d="M8 4h11l-3 4.2 3 4.2H8z" fill="#fff"/></svg>'
SQ = '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="3" fill="#fff"/></svg>'
def runbar(running=False):
    return '<div style="display:flex;gap:14px;width:500px">%s%s</div>' % (btn('تشغيل', '#16A36F', '#0E7A55', FLAG, running), btn('إيقاف', '#E5534B', '#B3261E', SQ))

def task(text):
    return ('<div style="display:flex;align-items:center;gap:14px;background:#F8F6FC;border-radius:20px;padding:10px 20px;height:62px;box-sizing:border-box">'
            '<span style="width:42px;height:42px;border-radius:50%%;background:%s;display:grid;place-items:center;flex:none">%s</span>'
            '<p style="margin:0;font:800 22px/1.5 Alexandria,sans-serif;color:%s">%s</p></div>') % (GOLD, icon('star', INK, 24), INK, text)

def editor(task_html, pal, ws, stg, running=False):
    right = '<div style="width:500px;flex:none;display:flex;flex-direction:column;gap:12px">%s%s</div>' % (stg, runbar(running))
    return panel(task_html + '<div style="display:flex;gap:14px;flex:1;min-height:0">%s%s%s</div>' % (pal, ws, right), right=40, left=40, top=110, height=480).replace(
        'padding:30px 36px;', 'padding:16px 20px;').replace('gap:18px', 'gap:12px')

def fcard(kind, text):
    c = {'ok': ('#E6F7EF', '#16A36F', '#0E7A55', 'check'), 'far': ('#FDECEC', '#E5534B', '#B3261E', 'retry'), 'hint': ('#FFF3CF', '#F2C94C', INK, None)}[kind]
    ic = ('<span style="width:34px;height:34px;border-radius:50%%;background:%s;display:grid;place-items:center;flex:none">%s</span>' % (c[1], icon(c[3], '#fff', 20))) if c[3] else \
         '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E09A00" stroke-width="2.4" stroke-linecap="round" aria-hidden="true" style="flex:none"><path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.9.7 1.5 1.6 1.5 2.6h4c0-1 .6-1.9 1.5-2.6A6 6 0 0012 3z"/></svg>'
    return ('<div style="position:absolute;bottom:152px;left:574px;width:396px;box-sizing:border-box;background:%s;border:3px solid %s;border-radius:20px;padding:8px 14px;box-shadow:0 4px 0 %s;display:flex;gap:10px;align-items:center">%s'
            '<b style="font:800 18px/1.5 Alexandria,sans-serif;color:%s">%s</b></div>') % (c[0], c[1], c[1], ic, c[2], text)

def page2(inner, lit):
    return ('<div dir="rtl" style="width:1280px;height:720px;position:relative;overflow:hidden;font-family:Alexandria,sans-serif;color:#262039;background:#DCEEFC">'
            '<img src="%s" alt="" style="position:absolute;inset:-12px;width:1304px;height:744px;object-fit:cover;filter:blur(0.8px)">%s</div>') % (u('bg_l2_soft'), inner)

HAT = lambda **k: blk('event', 'عند الضغط على العلم الأخضر', hat=True, w=212, **k)
PAL4 = palette([blk('event', 'عند الضغط على العلم الأخضر', hat=True, w=262), blk('looks', 'قل', '&nbsp;', w=262)])
PAL5 = palette([blk('event', 'عند الضغط على العلم الأخضر', hat=True, w=262), blk('motion', 'تحرّك', '10', w=262, suf='خطوات'), blk('looks', 'قل', '&nbsp;', w=262), blk('control', 'انتظر', '1', w=262, suf='ثانية')])
SAY1 = 'مرحباً يا مدينة البلوكات!'
T4 = task('اجعل ساوي يقول «%s»' % SAY1)
T5 = task('المرجيحة بعيدة عن ساوي. اجعله يتحرك حتى يصل إليها، ثم يقول «وصلت!»')
S = []
def add(name, title, n, task_html, pal, ws, stg, lit=False, running=False, extra='', done=False):
    body = page2(topbar(n) + editor(task_html, pal, workspace(ws), stg, running) + extra + nextbtn(), lit)
    S.append((name, title, body, done))
S.append  # noqa
add('4 — نشاط أول برنامج (مهمة، مساحة بناء فارغة)', T + 'الشريحة 4: أول برنامج', 4, T4, PAL4, stack(blk('event', 'عند الضغط على العلم الأخضر', hat=True, ghost=True, w=212)), stage_box(330), extra=fcard('hint', 'تلميح: ابدأ بالبلوك الأصفر.'))
add('4ب — البرنامج جاهز قبل التشغيل', T + 'الشريحة 4: البرنامج جاهز', 4, T4, PAL4, stack(HAT(), blk('looks', 'قل', SAY1, tab=False)), stage_box(330), running=True)
add('4ج — بعد النجاح', T + 'الشريحة 4: نجاح', 4, T4, PAL4, stack(HAT(), blk('looks', 'قل', SAY1, glow=True, tab=False)), stage_box(330, SAY1, True), lit=True, extra=fcard('ok', 'مرحباً يا مدينة البلوكات! هذا أول برنامج لك!'), done=True)
add('5 — الوصول للمرجيحة (مساحة بناء فيها برنامج جزئي)', T + 'الشريحة 5: المرجيحة', 5, T5, PAL5, stack(HAT(), blk('motion', 'تحرّك', '10', suf='خطوات'), blk('looks', 'قل', 'وصلت!', tab=False)), stage_box(390))
add('5ب — لم يصل بعد (ساوي يوضّح)', T + 'الشريحة 5: لم يصل', 5, T5, PAL5, stack(HAT(), blk('motion', 'تحرّك', '10', suf='خطوات'), blk('looks', 'قل', 'وصلت!', tab=False)), stage_box(300, 'ما زلت بعيداً، أحتاج خطوات أكثر.'), extra=fcard('far', 'ما زلت بعيداً، أحتاج خطوات أكثر.'))
add('5ج — وصل: المرجيحة تضيء', T + 'الشريحة 5: نجاح', 5, T5, PAL5, stack(HAT(), blk('motion', 'تحرّك', '100', suf='خطوات'), blk('looks', 'قل', 'وصلت!', glow=True, tab=False)), stage_box(250, 'وصلت!', True), lit=True, extra=fcard('ok', 'أضاءت المرجيحة!'), done=True)

if __name__ == '__main__' and not globals().get('NOSAVE'):
    ids = ['L51-04', 'L51-04b', 'L51-04c', 'L51-05', 'L51-05b', 'L51-05c']
    for i, (name, title, body, done) in zip(ids, S):
        save(i, name, body if done else disable_next.fix(body))
    print('saved', len(S))
