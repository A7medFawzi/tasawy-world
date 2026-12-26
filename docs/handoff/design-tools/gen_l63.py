NOSAVE62 = True
exec(open('/home/claude/tools/gen_l62.py', encoding='utf-8').read())
SLIDES.clear()
LESSON.update(num='⁦٦-٣⁩', title='أختبر برنامجي قبل أن أعرضه')
T = 'الدرس 6.3 — '
TOTAL = 7
L['prop_star'] = '/home/claude/tasawy-assets/props/prop_star.webp'
try: B['prop_star']
except KeyError: pass
def sstage(lit=True, sawi=True, stars=2):
    st = ''.join(pimg('prop_star', x, y, 44) for x, y in [(110, 60), (330, 90), (210, 150)][:stars])
    sw = pimg('sawi', 230, 130, 140) if sawi else ''
    return ('<div role="img" aria-label="لعبة قطف النجوم" style="position:relative;width:500px;height:300px;flex:none;border-radius:24px;overflow:hidden;border:3px solid #fff;box-shadow:0 0 0 2px %s,0 6px 0 %s">'
            '<img src="%s" alt="" style="position:absolute;inset:0;width:100%%;height:100%%;object-fit:cover">%s%s</div>') % (BORDER, BORDER, u('bg_l2_clock_lit'), st, sw)
# ---- 1 story
put(1, '1 — قصة الافتتاح: ساوي يختفي', T + 'الشريحة 1', scene_page(topbar(1) + '<div style="position:absolute;left:485px;top:320px;transform:scale(.62);transform-origin:top left">' + sstage(True, False, 3) + '</div>' +
    at('adam', 'آدم', 200, 350) + at('salma', 'سلمى', 900, 350) + at('sawi_oops', 'ساوي', 1150, 320) +
    speech('آدم', 'لعبتي عملت معي تماماً! لماذا اختفى ساوي معها؟', 260, 360, '١ من ٣', 24, 96) + nextbtn(), True))
# ---- 2 explain: two kinds of tests
def tcard(title, items, col):
    li = ''.join('<li style="margin:6px 0">%s</li>' % x for x in items)
    return ('<div style="flex:1;background:#fff;border:3px solid %s;border-radius:22px;box-shadow:0 6px 0 %s;padding:16px 18px;min-height:250px"><b style="display:block;font:800 24px %s;color:%s;margin-bottom:6px">%s</b>'
            '<ul style="margin:0;padding-inline-start:22px;font:700 20px/1.6 Alexandria;color:%s">%s</ul></div>') % (col, col, HEAD, col, title, INK, li)
two = '<div style="display:flex;gap:18px;width:100%%">%s%s</div>' % (tcard('الحالات العادية', ['ألعب كما أتوقع'], '#16A36F'), tcard('الحالات الغريبة', ['أضغط زرين معاً', 'أبدأ اللعبة مرتين', 'لا أفعل شيئاً'], '#E06A00'))
put(2, '2 — الشرح: الحالات العادية والغريبة', T + 'الشريحة 2', page2(topbar(2) + cpanel_(two) + at('sawi_point_editor', 'ساوي يشير إلى البطاقات', COL_CX, 285) +
    bubble('ساوي', 'نختبر الحالات العادية، ثم الحالات الغريبة. ثم نطلب من شخص آخر أن يجرّب برنامجنا دون أن نشرح له.', P_TOP, COL_RIGHT, COL_W, 160, '١ من ٢', 18) + nextbtn(), False), False)
# ---- 3 survey checklist
ITEMS = ['أتحرك يميناً ويساراً.', 'أقطف نجمة فتزيد النقاط.', 'أصل إلى 10 فأفوز.', 'أضغط السهمين معاً.', 'أبدأ اللعبة مرة ثانية: هل تعود النقاط إلى صفر؟']
def pill(t, on, ok):
    c = ('#16A36F', '#E6F7EF', '#0E7A55') if ok else ('#E5534B', '#FDECEC', '#B3261E')
    st = ('background:%s;border:3px solid %s;color:%s' % (c[1], c[0], c[2])) if on else 'background:#fff;border:3px solid #DCD1EE;color:#706781'
    return '<span style="%s;border-radius:999px;padding:4px 16px;font:800 18px Alexandria">%s</span>' % (st, t)
def srow(i, text, res):
    return ('<div style="display:flex;align-items:center;gap:12px;background:#F8F6FC;border-radius:16px;padding:8px 14px"><span style="width:34px;height:34px;border-radius:50%%;background:#EDE6F9;display:grid;place-items:center;font:800 18px Alexandria;color:#6D2EC1;flex:none">%s</span>'
            '<b style="flex:1;font:800 20px/1.5 Alexandria;color:%s">%s</b>%s%s</div>') % ('١٢٣٤٥'[i], INK, text, pill('نجح', res == 'ok', True), pill('لم ينجح', res == 'no', False))
def survey(res): return panel(qtitle('قائمة اختبار لعبة قطف النجوم', 28) + '<div style="display:flex;flex-direction:column;gap:8px">%s</div>' % ''.join(srow(i, t, res[i]) for i, t in enumerate(ITEMS)), right=P_RIGHT, left=P_LEFT, top=P_TOP, height=480)
put(3, '3 — قائمة الاختبار: المهمة', T + 'الشريحة 3', page2(topbar(3) + survey([None] * 5) + at('sawi_magnifier', 'ساوي بعدسة مكبرة', COL_CX, 320) + dis, False), False)
put(4, '3ب — بعض الحالات اختُبرت', T + 'الشريحة 3: أثناء الاختبار', page2(topbar(3) + survey(['ok', 'ok', 'ok', 'no', None]) + at('sawi_magnifier', 'ساوي بعدسة مكبرة', COL_CX, 320) + dis, False), False)
put(5, '3ج — بعد الانتهاء', T + 'الشريحة 3: بعد الانتهاء', page2(topbar(3) + survey(['ok', 'ok', 'ok', 'no', 'ok']) + at('sawi_celebrate', 'ساوي يحتفل', COL_CX, H_SAWI) +
    colfb('ok', 'أحسنت!', 'إذا وجدت حالة لم تنجح، فقد وجدت خطأً قبل أن يجده غيرك. هذا نجاح!') + nextbtn(), False), True)
# ---- 4 blocks: fix what you found
T4 = task('أصلح أي خطأ وجدته في قائمة الاختبار، ثم اختبر مرة أخرى.')
def EVK(k, w=290, **kw):
    h = blk('event', 'عند ضغط مفتاح', vbox(k + ' ▾'), hat=True, w=w, **kw)
    return h.replace('display:flex;align-items:center;gap:10px', 'display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px', 1).replace('<span>عند ضغط مفتاح</span>', '<span style="white-space:nowrap">عند ضغط مفتاح</span>')
PAL_S = palette_z([EVK('السهم الأيمن'), blk('motion', 'تحرّك', '10', suf='خطوات', w=290), blk('motion', 'تحرّك', '-10', suf='خطوات', w=290), blk('looks', 'أظهر', w=290)], .72, 10)
ws63 = workspace('<div style="zoom:.7;display:flex;flex-direction:column;gap:18px">%s%s</div>' % (stack(EVK('السهم الأيمن'), blk('motion', 'تحرّك', '10', suf='خطوات', tab=False)), stack(EVK('السهم الأيسر'), blk('motion', 'تحرّك', '-10', suf='خطوات', tab=False))))
tip = ('<div style="position:absolute;bottom:152px;left:574px;width:396px;box-sizing:border-box;background:#FFF3CF;border:3px solid #F2C94C;border-radius:20px;padding:8px 14px;box-shadow:0 4px 0 #F2C94C;display:flex;gap:10px;align-items:center">'
       '<b style="font:800 18px/1.5 Alexandria;color:%s">لا تنس الخطوة 5 من طريقة المحقق: تأكد أن الإصلاح لم يكسر شيئاً آخر.</b></div>') % INK
put(6, '4 — أصلح ما وجدته', T + 'الشريحة 4', page2(topbar(4) + editor(T4, PAL_S, ws63, sstage()) + tip + nextbtn(), False), True)
# ---- 5 quiz
quiz_set(7, '5', 'لماذا نترك صديقاً يجرّب لعبتنا دون أن نشرح له؟', ['لنكتشف ما لم نلاحظه نحن', 'حتى يتعب', 'لأن الشرح ممنوع'], 0, 1, 'صحيح! الآخرون يستخدمون البرنامج بطرق لم نتوقعها.', 'فكّر في الطفل الذي ضغط السهمين معاً.')
# ---- 6 off-screen
off63 = panel('<div style="display:flex;align-items:center;gap:12px">%s%s</div>' % (icon('home', ORG, 40), qtitle('نشاط بلا شاشة', 34)) +
              '<div style="display:flex;gap:22px;align-items:center;flex:1"><img src="%s" alt="ساوي" style="height:190px;flex:none"><p style="margin:0;font:700 24px/1.9 Alexandria,sans-serif;color:%s">اطلب من أحد أفراد أسرتك أن يلعب لعبتك في عالم تساوي دون أن تشرح له شيئاً. <span style="background:#FFF3CF;border-radius:10px;padding:0 8px">راقب بصمت، واكتب أين احتار أو تعثّر.</span></p></div>' % (u('sawi_magnifier'), INK),
              right=P_RIGHT, left=P_LEFT, top=P_TOP, height=P_BOTTOM - P_TOP)
put(10, '6 — نشاط بلا شاشة: صديق يجرّب لعبتك', T + 'الشريحة 6', page2(topbar(6) + off63 + at('salma_idea', 'سلمى', COL_CX, H_KID) + nextbtn(), False))
# ---- 7 closing
close63 = close55.replace('لعبتنا تعدّ النقاط!', 'برامجنا أصبحت قوية!').replace('في الدرس القادم نجعل الأسهم والأزرار تتحكم في الأشياء.', 'في الدرس الأخير من هذه الوحدة نجعلها جميلة ومرتبة.').replace('نجمة الدرس الخامس', 'نجمة الدرس الثالث')
put(11, '7 — الختام', T + 'الشريحة 7', gate_page(topbar(7) + close63 + at('sawi_balloons', 'ساوي يحمل بالونات', COL_CX, H_SAWI) +
    bubble('ساوي', 'برامجنا أصبحت قوية! وفي الدرس الأخير من هذه الوحدة نجعلها أيضاً جميلة ومرتبة.', P_TOP, COL_RIGHT, COL_W, 160, '١ من ١', 18) + btns, True))
if __name__ == '__main__' and not globals().get('NOSAVE63'):
    for i, name, title, body, done in SLIDES: save('L63-%02d' % i, name, body)
    print('saved', len(SLIDES))
