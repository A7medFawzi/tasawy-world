NOSAVE5 = True
exec(open('/home/claude/tools/gen_l54.py', encoding='utf-8').read())
SLIDES.clear()
LESSON.update(num='⁦٥-٥⁩', title='المتغيرات')
T = 'الدرس 5.5 — '
TOTAL = 8
B['prop_box_empty'] = 'aa9f4788ce3fe6e32f089186e74bd717'; L['prop_box_empty'] = '/home/claude/tasawy-assets/props/prop_box_empty.webp'
B['prop_bag_cloth'] = 'b7fd8187346f31688e76e703d3581d1a'; L['prop_bag_cloth'] = '/home/claude/tasawy-assets/props/prop_bag_cloth.webp'
B['adam_count_fingers'] = 'b038b626bf93f4d38f50294b12958977'; L['adam_count_fingers'] = '/home/claude/tasawy-assets/characters/adam_count_fingers.webp'
ASPECT['adam_count_fingers'] = 242 / 700
# ---- variable blocks (dark orange)
CAT['var'] = ('#D9480F', '#9C3407', '#fff')
GLYPH['var'] = '<rect x="4" y="7" width="16" height="12" rx="2" stroke-width="2.4"/><path d="M8 11h8" stroke-width="2.4"/>'
def vbox(t): return '<span style="background:#fff;color:%s;border-radius:11px;padding:0 12px;font:800 18px/1.7 Alexandria,sans-serif;white-space:nowrap;box-shadow:inset 0 2px 0 #E7E0F4">%s</span>' % (INK, t)
VNAME = lambda n: vbox('%s ▾' % n)
def vset(n, v, **k): return blk('var', 'اجعل', VNAME(n), suf='= ' + vbox(v), **k)
def vchg(n, v, **k): return blk('var', 'غيّر', VNAME(n), suf='بمقدار ' + vbox(v), **k)
VSHOW = lambda **k: blk('var', 'أظهر المتغير', **k)
VMAKE = lambda w=None: '<div style="width:%dpx;box-sizing:border-box;background:#fff;border:3px solid #D9480F;color:#9C3407;border-radius:14px;padding:8px 12px;text-align:center;font:800 18px Alexandria,sans-serif;box-shadow:0 4px 0 #9C3407">أنشئ متغيراً</div>' % (w or 262)
HEAD_FLAG = lambda: blk('event', 'عند الضغط على العلم الأخضر', hat=True, w=330)
def _pal_v(name, setv, chgv, hit):
    return palette_z([HEAD_FLAG(), VMAKE(330), blk('var', 'اجعل', VNAME(name), suf='= ' + vbox(setv), w=330), blk('var', 'غيّر', VNAME(name), suf='بمقدار ' + vbox(chgv), w=330),
                      blk('var', 'أظهر المتغير', w=330), blk('control', 'كرّر دائماً', w=330), blk('control', 'إذا', '&nbsp;', suf='فإن', w=330), sense('هل تلمس', hit, 330)], .62, 5)
PAL_V = _pal_v('النقاط', '0', '1', 'الفاكهة')
PAL_V2 = _pal_v('الحياة', '3', '-1', 'الحجر')
LONG = lambda t: task(t).replace('font:800 22px/1.5', 'font:800 20px/1.25').replace('padding:10px 20px', 'padding:6px 20px')
# ---- stage with monitors
def monitor(left, label, value):
    return ('<div style="position:absolute;left:%dpx;top:8px;display:flex;align-items:center;gap:8px;background:#fff;border:2px solid #D9480F;border-radius:12px;height:32px;box-sizing:border-box;padding:0 10px;font:800 15px Alexandria,sans-serif;color:%s;box-shadow:0 3px 0 #9C3407"><span>%s</span><b style="background:#D9480F;color:#fff;border-radius:8px;padding:0 10px;min-width:22px;text-align:center">%s</b></div>') % (left, INK, label, value)
def hearts(left, alive, total=3):
    hs = ''.join('<svg width="22" height="20" viewBox="0 0 24 22" aria-hidden="true"><path d="M12 21C5 15 1 11.5 1 7a5.5 5.5 0 0110.2-2.8L12 5.2l.8-1A5.5 5.5 0 0123 7c0 4.5-4 8-11 14z" fill="%s"/></svg>' % ('#E5534B' if i < alive else '#CFC7DD') for i in range(total))
    return '<div style="position:absolute;left:%dpx;top:8px;display:flex;align-items:center;gap:6px;background:#fff;border:2px solid #D9480F;border-radius:12px;height:32px;box-sizing:border-box;padding:0 10px;font:800 15px Alexandria,sans-serif;color:%s;box-shadow:0 3px 0 #9C3407"><span>الحياة</span>%s</div>' % (left, INK, hs)
def gstage5(score=None, lives=None):
    h = gstage(False, .84)
    extra = (monitor(10, 'النقاط', score) if score is not None else '') + (hearts(150, lives) if lives is not None else '')
    return h[:h.rindex('</div>')] + extra + '</div>'
# ---- 1: story
def game_scene2():
    return (pimg('prop_tree_fruit', 30, 214, 400) + pimg('prop_fruit_apple', 440, 370, 56) + pimg('prop_fruit_pear', 520, 300, 62) + pimg('prop_basket_wicker', 470, 560, 100))
put(1, '1 — قصة الافتتاح: آدم ينسى العدد', T + 'الشريحة 1', scene_page(topbar(1) + game_scene2() + at('adam_count_fingers', 'آدم يعدّ على أصابعه', 690, 350) + at('salma', 'سلمى', 880, 350) + at('sawi', 'ساوي', 1130, 320) +
    speech('آدم', 'سبعة... ثمانية... أوه! نسيت كم فاكهة قطفت!', 700, 520, '١ من ٣', 24, 96) + nextbtn()))
# ---- 2: explain variable box
def vbox_img(w, name, num):
    h = round(w * 485 / 760)
    tile = '<div style="position:absolute;left:33%%;width:34%%;top:14%%;height:30%%;background:#FFF9E6;border:3px solid #F2C94C;border-radius:14px;display:grid;place-items:center;font:800 %dpx/1 %s;color:%s;box-shadow:inset 0 3px 0 #fff">%s</div>' % (round(w * .17), HEAD, INK, num)
    plate = '<div style="position:absolute;left:27%%;width:46%%;top:62%%;height:22%%;display:grid;place-items:center;font:800 %dpx/1 %s;color:#5A3A00">%s</div>' % (round(w * .105), HEAD, name)
    return '<div style="position:relative;width:%dpx;height:%dpx;flex:none"><img src="%s" alt="" style="position:absolute;inset:0;width:100%%;height:100%%">%s%s</div>' % (w, h, u('prop_box_empty'), tile, plate)
arrow = ('<div style="display:flex;flex-direction:column;align-items:center;gap:2px;width:48px;flex:none">%s'
         '<svg width="44" height="24" viewBox="0 0 44 24" aria-hidden="true"><path d="M40 12H6M14 4L5 12l9 8" fill="none" stroke="#B9AFCB" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></div>') % ('<img src="%s" alt="" style="height:30px">' % u('prop_fruit_apple'))
down = ('<div style="display:flex;align-items:center;gap:10px;height:56px"><img src="%s" alt="" style="height:36px"><svg width="26" height="44" viewBox="0 0 26 44" aria-hidden="true"><path d="M13 4v34M5 30l8 10 8-10" fill="none" stroke="#B9AFCB" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></div>') % u('prop_fruit_apple')
row = ('<div style="display:flex;flex-direction:column;align-items:center;gap:0">%s%s<div style="display:flex;align-items:center;gap:6px">%s</div></div>') % (
    vbox_img(230, 'النقاط', '0'), down, arrow.join(vbox_img(170, 'النقاط', n) for n in '123'))
put(2, '2 — الشرح: المتغير صندوق له اسم', T + 'الشريحة 2', page2(topbar(2) + cpanel_(row) + at('sawi_point_editor', 'ساوي يشير إلى الصندوق', COL_CX, 285) +
    bubble('ساوي', 'المتغير صندوق له اسم، مثل «النقاط»، وبداخله قيمة. القيمة تتغير أثناء البرنامج، ولهذا اسمه متغير. وفي بداية كل لعبة نجعل النقاط صفراً، حتى تبدأ كل لعبة من جديد.', P_TOP, COL_RIGHT, COL_W, 160, '١ من ١', 16) + nextbtn(), False))
# ---- 3: score counter
T3 = LONG('أضف متغيراً اسمه «النقاط» إلى لعبة القطف: يبدأ من صفر، ويزيد 1 مع كل فاكهة، ويظهر على الشاشة.')
sol3 = stack(FLAG_B(), vset('النقاط', '0'), VSHOW(), forever(ifb(HIT_FRUIT(), [vchg('النقاط', '1', tab=False)], None, tab=False), tab=False))
EMPTY = workspace(stack(blk('event', 'عند الضغط على العلم الأخضر', hat=True, ghost=True, w=212)))
put(3, '3 — عدّاد النقاط: المهمة', T + 'الشريحة 3', page2(topbar(3) + editor(T3, PAL_V, EMPTY, gstage5()) + dis, False), False)
h1 = stack(FLAG_B(), forever(ifb(HIT_FRUIT(), [vchg('النقاط', '1', tab=False)], None, tab=False), tab=False))
put(4, '3ب — تلميح ١', T + 'الشريحة 3: تلميح ١', page2(topbar(3) + editor(T3, PAL_V, workspace(z(h1, .7)), gstage5()) + fcard('hint', 'أين تضع «اجعل النقاط = 0»؟ قبل «كرّر» أم داخله؟') + dis, False), False)
h2 = stack(FLAG_B(), vset('النقاط', '0'), VSHOW(), forever(vchg('النقاط', '1', tab=False), tab=False))
put(5, '3ج — تلميح ٢', T + 'الشريحة 3: تلميح ٢', page2(topbar(3) + editor(T3, PAL_V, workspace(z(h2, .7)), gstage5()) + fcard('hint', 'الزيادة تحدث فقط عند لمس الفاكهة.') + dis, False), False)
put(6, '3د — النجاح: البرنامج يعدّ', T + 'الشريحة 3: النجاح', page2(topbar(3) + editor(T3, PAL_V, workspace(z(sol3, .66)), gstage5('5')) + person_card('adam_idle', 'الآن البرنامج يعدّ عني!') + nextbtn(), False), True)
# ---- 4: lives challenge
T4 = LONG('<span style="display:inline-block;background:#FFBE21;border-radius:12px;padding:0 12px;margin-inline-end:10px;font:800 16px/1.6 Alexandria,sans-serif;box-shadow:0 3px 0 #D99400">تحدٍّ إضافي</span>أضف متغيراً ثانياً اسمه «الحياة»: يبدأ بـ 3، وينقص 1 كلما لمست السلة حجراً.')
sol4 = stack(FLAG_B(), vset('النقاط', '0'), vset('الحياة', '3'), VSHOW(), forever(ifb(HIT_FRUIT(), [vchg('النقاط', '1', tab=False)], None), ifb(HIT_STONE(), [vchg('الحياة', '-1', tab=False)], None, tab=False), tab=False))
pill = ''
put(7, '4 — تحدٍّ إضافي: متغير الحياة', T + 'الشريحة 4', page2(topbar(4) + editor(T4, PAL_V2, workspace(z(sol3, .66)), gstage5('5', 3)) + pill + nextbtn(), False), False)
put(8, '4ب — تحدٍّ إضافي: النجاح', T + 'الشريحة 4: الحل', page2(topbar(4) + editor(T4, PAL_V2, workspace(z(sol4, .58)), gstage5('5', 2)) + pill + nextbtn(), False), True)
# ---- 5, 6: quizzes
quiz_set(9, '5', 'لماذا نجعل النقاط صفراً في بداية اللعبة؟', ['حتى تبدأ كل لعبة من الصفر', 'لأن الصفر رقم جميل', 'حتى لا تزيد النقاط أبداً'], 0, 1, 'صحيح! وإلا ستبدأ اللعبة الجديدة بنقاط اللعبة القديمة.', 'فكّر: ماذا يحدث لو لعبت مرتين ولم نصفّر النقاط؟')
quiz_set(12, '6', 'متغير «النقاط» قيمته 5، ثم نفذ البرنامج «غيّر النقاط بمقدار 1» مرتين. كم أصبحت؟', ['\u200f7', '\u200f6', '\u200f1'], 0, 1, 'أحسنت! 5 ثم 6 ثم 7.', 'ابدأ من 5، وأضف 1، ثم أضف 1 مرة أخرى.', ph=450)
# ---- 7: off-screen
bag = ('<div style="position:relative;width:287px;height:360px;flex:none"><img src="%s" alt="كيس قماش" style="width:100%%;height:100%%">'
       '<div style="position:absolute;left:67%%;top:50%%;width:26%%;height:26%%;display:grid;place-items:center;transform:rotate(-18deg);font:800 19px/1 %s;color:#7A4A1E">النقاط</div></div>') % (u('prop_bag_cloth'), HEAD)
off5 = panel('<div style="display:flex;align-items:center;gap:12px">%s%s</div>' % (icon('home', ORG, 40), qtitle('نشاط بلا شاشة', 34)) +
             '<div style="display:flex;gap:22px;align-items:center;flex:1">%s<p style="margin:0;font:700 25px/1.9 Alexandria,sans-serif;color:%s">خذ كيساً واكتب عليه «النقاط». العب مع أسرتك أي لعبة، وكلما نجح أحد، ضعوا حبة فول أو زراً في الكيس. في النهاية عدّوا: <span style="%s">هذا هو المتغير!</span></p></div>' % (bag, INK, HL),
             right=P_RIGHT, left=P_LEFT, top=P_TOP, height=P_BOTTOM - P_TOP)
put(15, '7 — نشاط بلا شاشة: كيس النقاط', T + 'الشريحة 7', page2(topbar(7) + off5 + at('salma_idea', 'سلمى', COL_CX, H_KID) + nextbtn(), False))
# ---- 8: closing
close55 = close54.replace('لعبتنا تتخذ قرارات!', 'لعبتنا تعدّ النقاط!').replace('في الدرس القادم نعلّمها أن تعدّ.', 'في الدرس القادم نجعل الأسهم والأزرار تتحكم في الأشياء.').replace('نجمة الدرس الرابع', 'نجمة الدرس الخامس')
put(16, '8 — الختام', T + 'الشريحة 8', gate_page(topbar(8) + close55 + at('sawi_balloons', 'ساوي يحمل بالونات', COL_CX, H_SAWI) +
    bubble('ساوي', 'لعبتنا تعدّ النقاط! لكنها تتحكم بالماوس فقط. في الدرس القادم نجعل الأسهم والأزرار تتحكم في الأشياء.', P_TOP, COL_RIGHT, COL_W, 160, '١ من ١', 18) + btns, True))

if __name__ == '__main__' and not globals().get('NOSAVE6'):
    for i, name, title, body, done in SLIDES: save('L55-%02d' % i, name, body)
    print('saved', len(SLIDES))
