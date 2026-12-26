NOSAVE4 = True
exec(open('/home/claude/tools/gen_l53.py', encoding='utf-8').read())
SLIDES.clear()
LESSON.update(num='⁦٥-٤⁩', title='الشروط')
T = 'الدرس 5.4 — '
# ---- new assets
NEW54 = {'prop_tree_fruit': ('ee1b56f060a5b612768ea77df465dc35', .951), 'prop_basket_wicker': ('dc8f464525754937d9b7b5a36986d85c', .931),
         'prop_fruit_apple': ('9ff824450b08643eadeb1918bf079dc3', .848), 'prop_fruit_orange': ('3ed463fdb0946402cd730fc6c454399f', .815),
         'prop_fruit_pear': ('f37d0d1b402d0f3fafacdf4553f47609', .765), 'prop_stone_round': ('3a0f504255a0099800f1b253773c4fe5', 1.148),
         'prop_stone_flat': ('a664110af3782ee59aa28380df37998c', 1.935)}
for k, (bid, asp) in NEW54.items():
    B[k] = bid; L[k] = '/home/claude/tasawy-assets/props/%s.webp' % k
def pimg(key, left, top, h, extra=''):
    return '<img src="%s" alt="" style="position:absolute;left:%dpx;top:%dpx;height:%dpx;%s">' % (u(key), left, top, h, extra)
# ---- sensing (sky-blue) block + C-blocks
CAT['sense'] = ('#4FC3F7', '#1E8FC0', INK)
def sense(label, val, w=None):
    ws = 'width:%dpx;' % w if w else ''
    fs = 15 if w else 18
    v = '<span style="background:#fff;color:%s;border-radius:11px;padding:0 12px;font:800 18px/1.7 Alexandria,sans-serif;white-space:nowrap;box-shadow:inset 0 2px 0 #E7E0F4">%s</span>' % (INK, val)
    return ('<div style="display:inline-block;%sfilter:drop-shadow(0 4px 0 #1E8FC0)"><div style="clip-path:polygon(18px 0,calc(100%% - 18px) 0,100%% 50%%,calc(100%% - 18px) 100%%,18px 100%%,0 50%%);background:#4FC3F7;color:%s;'
            'padding:8px %dpx;white-space:nowrap;display:flex;align-items:center;justify-content:center;gap:8px;min-height:50px;box-sizing:border-box;font:800 %dpx/1.4 Alexandria,sans-serif"><span>%s</span>%s<span>؟</span></div></div>') % (ws, INK, 22 if w else 32, fs, label, v)
SLOT = '<span style="display:inline-block;width:112px;height:36px;border-radius:18px;background:rgba(255,255,255,.55);box-shadow:inset 0 2px 0 rgba(0,0,0,.12)"></span>'
def hdr(parts, small=False):
    bg, dk, tx = CAT['control']
    return ('<div style="position:relative;box-sizing:border-box;display:flex;align-items:center;gap:10px;background:%s;color:%s;border-radius:14px;padding:6px 12px 6px 14px;min-height:%dpx;'
            'box-shadow:inset 0 2px 0 rgba(255,255,255,.38),0 4px 0 %s;font:800 18px/1.4 Alexandria,sans-serif">%s</div>') % (bg, tx, 36 if small else 50, dk, parts)
def cstack(segs, tab=True, last=True):
    bg, dk, tx = CAT['control']; out = ''
    for h, inner in segs:
        out += h
        if inner is not None:
            body = ''.join('<div style="position:relative;z-index:%d;margin-top:%dpx">%s</div>' % (9 - i, 0 if i == 0 else -1, b) for i, b in enumerate(inner)) if inner else '<div style="height:36px;width:160px"></div>'
            out += ('<div style="display:flex;margin-top:-1px"><div style="width:26px;flex:none;background:%s;box-shadow:inset 2px 0 0 rgba(255,255,255,.3)"></div><div style="padding:6px 0;margin:0 6px 0 0">%s</div></div>') % (bg, body)
    out += ('<div style="height:24px;background:%s;border-radius:0 0 14px 14px;margin-top:-1px;box-shadow:0 4px 0 %s;position:relative">%s</div>') % (bg, dk, ('<span style="position:absolute;right:24px;bottom:-8px;width:36px;height:10px;background:%s;border-radius:0 0 9px 9px;box-shadow:0 3px 0 %s"></span>' % (bg, dk)) if tab else '')
    return '<div style="display:flex;flex-direction:column;align-items:stretch;position:relative">%s</div>' % out
def chip_c(): return chip('control', INK)
def forever(*inner, tab=True): return cstack([(hdr(chip_c() + '<span>كرّر دائماً</span>'), list(inner))], tab=tab)
def ifb(cond, then, els=None, tab=True):
    segs = [(hdr(chip_c() + '<span>إذا</span>' + cond + '<span>فإن</span>'), then)]
    if els is not None: segs.append((hdr('<span>وإلا</span>', small=True), els))
    return cstack(segs, tab=tab)
HIT_EDGE = lambda: sense('هل تلمس', 'الحافة'); HIT_FRUIT = lambda: sense('هل تلمس', 'الفاكهة'); HIT_STONE = lambda: sense('هل تلمس', 'الحجر')
SAY = lambda t: blk('looks', 'قل', t, tab=False)
TURN = lambda n, **k: blk('motion', 'استدر', str(n), suf='درجة', **k)
STEP = lambda n, **k: blk('motion', 'تحرّك', str(n), suf='خطوات', **k)
FOREVER_P = lambda: blk('control', 'كرّر دائماً', w=262)
IF_P = lambda: blk('control', 'إذا', '&nbsp;', suf='فإن', w=262)
IFELSE_P = lambda: blk('control', 'إذا … فإن … وإلا', w=262)
def palette_z(items, z, gap=None):
    rows = ''.join('<div style="margin-bottom:%dpx;zoom:%s">%s</div>' % (round(14 * z / .76) if gap is None else gap, z, b) for b in items)
    return ('<div style="width:236px;flex:none;box-sizing:border-box;background:#F3EDF9;border-radius:22px;padding:14px 12px 4px">'
            '<b style="display:block;font:800 18px %s;color:%s;margin:0 4px 12px">البلوكات</b>%s</div>') % (HEAD, INK, rows)
dis = disable_next.fix(nextbtn())
HEAD_FLAG = lambda: blk('event', 'عند الضغط على العلم الأخضر', hat=True, w=262)
PAL_B = palette([HEAD_FLAG(), FOREVER_P(), blk('motion', 'تحرّك', '&nbsp;', w=262, suf='خطوات'), IF_P(), sense('هل تلمس', 'الحافة', 262), blk('motion', 'استدر', '&nbsp;', w=262, suf='درجة')])
PAL_F = palette_z([HEAD_FLAG(), FOREVER_P(), IF_P(), IFELSE_P(), sense('هل تلمس', 'الفاكهة', 262), sense('هل تلمس', 'الحجر', 262), blk('looks', 'قل', '&nbsp;', w=262)], .66)
# ---- stages
def bstage(sawi_x, mode):
    arr = ''
    if mode == 'out':
        arr = '<svg width="500" height="300" viewBox="0 0 500 300" style="position:absolute;inset:0" aria-hidden="true"><path d="M300 215H470" stroke="#fff" stroke-width="6" stroke-dasharray="3 12" stroke-linecap="round"/><path d="M458 200l16 15-16 15" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    elif mode == 'bounce':
        arr = ('<svg width="500" height="300" viewBox="0 0 500 300" style="position:absolute;inset:0" aria-hidden="true"><path d="M110 225H330" stroke="#FFD23F" stroke-width="6" stroke-dasharray="3 12" stroke-linecap="round"/>'
               '<path d="M122 210l-16 15 16 15" fill="none" stroke="#FFD23F" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>')
    edges = '<div style="position:absolute;top:0;bottom:0;right:0;width:8px;background:repeating-linear-gradient(180deg,#6D2EC1 0 14px,transparent 14px 24px);opacity:.85"></div><div style="position:absolute;top:0;bottom:0;left:0;width:8px;background:repeating-linear-gradient(180deg,#6D2EC1 0 14px,transparent 14px 24px);opacity:.85"></div>'
    return ('<div role="img" aria-label="ساحة العرض: ساوي والحافة" style="position:relative;width:500px;height:300px;flex:none;border-radius:24px;overflow:hidden;border:3px solid #fff;box-shadow:0 0 0 2px %s,0 6px 0 %s">'
            '<img src="%s" alt="" style="position:absolute;inset:0;width:100%%;height:100%%;object-fit:cover;object-position:center bottom">%s%s%s</div>') % (BORDER, BORDER, u('bg_l2_stage2_lit'), edges, arr, sawi_in_stage(sawi_x, None, 110))
def gstage(lit, k=1):
    tree_f = '' if lit else 'filter:brightness(.8) saturate(.85);'
    glow = '<div style="position:absolute;left:-40px;top:-20px;width:300px;height:290px;border-radius:50%;background:radial-gradient(circle,rgba(255,214,70,.8),rgba(255,214,70,0) 68%)"></div>' if lit else ''
    spark = ''.join('<svg width="22" height="22" viewBox="0 0 24 24" style="position:absolute;left:%dpx;top:%dpx" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z" fill="#FFD23F"/></svg>' % (x, y) for x, y in ((18, 30), (200, 20), (214, 150), (30, 160))) if lit else ''
    fall = ''.join('<div style="position:absolute;left:%dpx;top:%dpx;width:3px;height:22px;border-radius:2px;background:rgba(255,255,255,.75)"></div>' % (x, y) for x, y in ((268, 16), (350, 74), (428, 8), (294, 116), (440, 100)))
    props = (glow + pimg('prop_tree_fruit', 12, 44, 215, tree_f) + spark + fall + pimg('prop_fruit_apple', 262, 40, 40) + pimg('prop_fruit_orange', 342, 96, 38) + pimg('prop_fruit_pear', 420, 30, 44) +
             pimg('prop_stone_round', 262, 146, 34) + pimg('prop_stone_flat', 424, 128, 22) + pimg('prop_basket_wicker', 316, 214, 66))
    if k != 1: props = '<div style="position:absolute;inset:0;transform:scale(%s);transform-origin:50%% 100%%">%s</div>' % (k, props)
    return ('<div role="img" aria-label="لعبة قطف الفاكهة: شجرة وفواكه وأحجار تتساقط وسلة" style="position:relative;width:500px;height:300px;flex:none;border-radius:24px;overflow:hidden;border:3px solid #fff;box-shadow:0 0 0 2px %s,0 6px 0 %s">'
            '<img src="%s" alt="" style="position:absolute;inset:0;width:100%%;height:100%%;object-fit:cover;object-position:center bottom">%s</div>') % (BORDER, BORDER, u('bg_l2_stage2_lit'), props)

# ---- 1: story
def game_scene():
    return (pimg('prop_tree_fruit', 30, 214, 400) + pimg('prop_fruit_apple', 450, 300, 56) + pimg('prop_fruit_pear', 520, 230, 62) + pimg('prop_fruit_orange', 420, 470, 54) +
            pimg('prop_basket_wicker', 470, 560, 100))
put(1, '1 — قصة الافتتاح: لعبة قطف الفاكهة', T + 'الشريحة 1', scene_page(topbar(1) + game_scene() + at('adam', 'آدم', 700, 350) + at('salma', 'سلمى', 920, 350) + at('sawi', 'ساوي', 1130, 320) +
    speech('سلمى', 'هذه لعبة قطف الفاكهة! لكنها لا تعرف متى يقطف اللاعب فاكهة.', 930, 560, '١ من ٣', 22, 96) + nextbtn()))

# ---- 2: explain if
prog2 = '<div style="min-width:330px">%s</div>' % ifb(HIT_FRUIT(), [SAY('أحسنت!')], [])
def box(t, col, bg):
    return '<div style="border:3px solid %s;background:%s;border-radius:16px;padding:8px 16px;font:800 20px Alexandria,sans-serif;color:%s;text-align:center;min-width:150px">%s</div>' % (col, bg, INK, t)
flow = ('<div style="display:flex;flex-direction:column;align-items:center;gap:8px;width:360px">%s'
        '<svg width="300" height="56" viewBox="0 0 300 56" aria-hidden="true"><path d="M150 0V14H60V50M150 14H240V50" fill="none" stroke="#B9AFCB" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M52 42l8 10 8-10M232 42l8 10 8-10" fill="none" stroke="#B9AFCB" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>'
        '<div style="display:flex;gap:14px;width:100%%;justify-content:space-around;margin-top:-10px">'
        '<div style="display:flex;flex-direction:column;align-items:center;gap:8px"><b style="font:800 22px Alexandria,sans-serif;color:#0E7A55;background:#E6F7EF;border-radius:14px;padding:2px 16px">نعم</b>%s</div>'
        '<div style="display:flex;flex-direction:column;align-items:center;gap:8px"><b style="font:800 22px Alexandria,sans-serif;color:%s;background:#EDE6F9;border-radius:14px;padding:2px 16px">لا</b>%s</div></div></div>') % (
    HIT_FRUIT(), box('قل «أحسنت!»', '#16A36F', '#E6F7EF'), INK, box('لا شيء', '#B9AFCB', '#F8F6FC'))
two2 = '<div style="display:flex;gap:26px;align-items:center"><div style="zoom:.82">%s</div><div style="width:3px;height:240px;background:#E3DAF3;border-radius:2px"></div>%s</div>' % (prog2, flow)
put(2, '2 — الشرح: بلوك «إذا» والمساران', T + 'الشريحة 2', page2(topbar(2) + cpanel_(two2) + at('sawi_point_editor', 'ساوي يشير إلى الرسم', COL_CX, 285) +
    bubble('ساوي', 'بلوك «إذا» فيه سؤال، جوابه نعم أو لا. إذا كان الجواب نعم، ينفذ البلوكات التي بداخله. وإذا كان لا، يتخطاها، أو ينفذ ما في جزء «وإلا». هكذا تتخذ البرامج قراراتها!', P_TOP, COL_RIGHT, COL_W, 160, '١ من ١', 17) + nextbtn(), False))

# ---- 3: explain sensing
sn = '<div style="display:flex;flex-direction:column;gap:30px;align-items:center;zoom:1.7">%s%s</div>' % (HIT_FRUIT(), HIT_EDGE())
put(3, '3 — الشرح: بلوكات الاستشعار', T + 'الشريحة 3', page2(topbar(3) + cpanel_(sn) + at('sawi_hold_block', 'ساوي', COL_CX, 320) +
    bubble('ساوي', 'هذه بلوكات تسأل البرنامج عما يحدث الآن، ونضعها داخل «إذا».', P_TOP, COL_RIGHT, COL_W, 160, '١ من ١', 21) + nextbtn(), False))

# ---- 4: bounce
T4 = task('ساوي يمشي ويخرج من الشاشة! اجعله يرتد عندما يلمس الحافة.')
sol4 = stack(FLAG_B(), forever(STEP(5), ifb(HIT_EDGE(), [TURN(180, tab=False)], None, tab=False), tab=False))
z = lambda h, zm: '<div style="zoom:%s">%s</div>' % (zm, h)
put(4, '4 — الارتداد عن الحافة: المهمة', T + 'الشريحة 4', page2(topbar(4) + editor(T4, PAL_B, workspace(stack(blk('event', 'عند الضغط على العلم الأخضر', hat=True, ghost=True, w=212))), bstage(150, 'out')) + dis, False), False)
put(5, '4ب — تلميح', T + 'الشريحة 4: تلميح', page2(topbar(4) + editor(T4, PAL_B, workspace(z(stack(FLAG_B(), forever(STEP(5), tab=False)), .8)), bstage(150, 'out')) +
    fcard('hint', 'ضع «إذا» داخل «كرّر دائماً»، حتى يسأل البرنامج السؤال في كل لحظة.') + dis, False), False)
put(6, '4ج — النجاح', T + 'الشريحة 4: النجاح', page2(topbar(4) + editor(T4, PAL_B, workspace(z(sol4, .8)), bstage(330, 'bounce')) + person_card('sawi_idle', 'لن أخرج من الشاشة بعد الآن!') + nextbtn(), False), True)

# ---- 5: fruit game
T5 = task('أكمل لعبة القطف: إذا لمست السلة فاكهة، تقول «أحسنت!». وإلا إذا لمست حجراً، تقول «أوه!».').replace('font:800 22px/1.5', 'font:800 20px/1.25').replace('padding:10px 20px', 'padding:6px 20px')
sol5 = stack(FLAG_B(), forever(ifb(HIT_FRUIT(), [SAY('أحسنت!')], [ifb(HIT_STONE(), [SAY('أوه!')], None, tab=False)], tab=False), tab=False))
gh = stack(FLAG_B(), forever(blk('control', 'إذا', '&nbsp;', suf='فإن', tab=False), tab=False))
put(7, '5 — لعبة قطف الفاكهة: المهمة', T + 'الشريحة 5', page2(topbar(5) + editor(T5, PAL_F, workspace(stack(blk('event', 'عند الضغط على العلم الأخضر', hat=True, ghost=True, w=212))), gstage(False)) + dis, False), False)
put(8, '5ب — تلميح', T + 'الشريحة 5: تلميح', page2(topbar(5) + editor(T5, PAL_F, workspace(z(stack(FLAG_B(), forever(tab=False)), .7)), gstage(False)) +
    fcard('hint', 'ضع «إذا» داخل «كرّر دائماً»: اسأل عن الفاكهة، وفي «وإلا» عن الحجر.') + dis, False), False)
put(9, '5ج — النجاح: تضيء الشجرة', T + 'الشريحة 5: النجاح', page2(topbar(5) + editor(T5, PAL_F, workspace(z(sol5, .54)), gstage(True)) + person_card('salma', 'اللعبة تفهم الآن ماذا يحدث!') + nextbtn(), False), True)

# ---- 6, 7: quizzes
quiz_set(10, '6', 'ماذا يحدث إذا كان جواب الشرط «لا»؟', ['يتخطى البلوكات التي بداخل «إذا»، أو ينفذ «وإلا»', 'ينفذ البلوكات على كل حال', 'يتوقف البرنامج كله'], 0, 1, 'صحيح!', 'الشرط مثل باب: يُفتح فقط إذا كان الجواب نعم.')
quiz_set(13, '7', 'أي مثال هو شرط؟', ['إذا كانت الإشارة حمراء، أتوقف', 'أمشي إلى المدرسة', 'أكرر القفز 3 مرات'], 0, 1, 'أحسنت! الشرط فيه «إذا» وقرار.', 'ابحث عن الجملة التي فيها قرار يعتمد على ما يحدث.')

# ---- 8: off-screen
def paper(t, rot): return ('<div style="flex:1;background:#FFF9E6;border:3px solid #F2C94C;border-radius:14px;box-shadow:0 6px 0 #E0B73E;padding:34px 14px;text-align:center;transform:rotate(%sdeg);font:800 28px/1.6 %s;color:%s">%s</div>') % (rot, HEAD, INK, t)
off4 = panel('<div style="display:flex;align-items:center;gap:12px">%s%s</div>' % (icon('home', ORG, 40), qtitle('نشاط بلا شاشة', 34)) +
             '<p style="margin:0;font:700 24px/1.9 Alexandria,sans-serif;color:%s"><span style="%s">العبوا «إذا... فإن» مع أسرتكم:</span> اكتبوا قواعد على ورق، مثل: إذا رفعتُ يدي اليمنى، فإنكم تقفزون. إذا رفعتُ اليسرى، فإنكم تجلسون. ومن يخطئ يصبح هو القائد!</p>' % (INK, HL) +
             '<div style="display:flex;gap:22px;margin:auto 0;padding:0 10px">%s%s</div>' % (paper('إذا رفعتُ يدي اليمنى، فإنكم تقفزون', -2), paper('إذا رفعتُ اليسرى، فإنكم تجلسون', 1.5)),
             right=P_RIGHT, left=P_LEFT, top=P_TOP, height=P_BOTTOM - P_TOP)
put(16, '8 — نشاط بلا شاشة', T + 'الشريحة 8', page2(topbar(8) + off4 + at('adam_point', 'آدم', COL_CX, H_KID, flip=True) + nextbtn(), False))

# ---- 9: closing
close54 = close53.replace('الساحة تتلألأ!', 'لعبتنا تتخذ قرارات!').replace('في الدرس القادم نتعلم كيف يتخذ البرنامج قرارات.', 'في الدرس القادم نعلّمها أن تعدّ.').replace('نجمة الدرس الثالث', 'نجمة الدرس الرابع')
put(17, '9 — الختام', T + 'الشريحة 9', gate_page(topbar(9) + close54 + at('sawi_balloons', 'ساوي يحمل بالونات', COL_CX, H_SAWI) +
    bubble('ساوي', 'لعبتنا تتخذ قرارات! لكنها لا تعرف كم فاكهة قطفنا. في الدرس القادم نعلّمها أن تعدّ.', P_TOP, COL_RIGHT, COL_W, 160, '١ من ١', 20) + btns, True))

if __name__ == '__main__' and not globals().get('NOSAVE5'):
    for i, name, title, body, done in SLIDES: save('L54-%02d' % i, name, body)
    print('saved', len(SLIDES))
