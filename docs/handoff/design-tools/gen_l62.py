NOSAVE61 = True
exec(open('/home/claude/tools/gen_l61.py', encoding='utf-8').read())
SLIDES.clear()
LESSON.update(num='⁦٦-٢⁩', title='أبحث عن الخطأ خطوة خطوة')
T = 'الدرس 6.2 — '
TOTAL = 8
RING = lambda **k: blk('looks', 'رنّ الجرس', **k)
WAIT1 = lambda **k: blk('control', 'انتظر', '1', suf='ثانية', **k)
TURNN = lambda n, **k: blk('motion', 'استدر', str(n), suf='درجة', **k)
EV_SPACE = lambda w=262, **k: blk('event', 'عند الضغط على المسافة', hat=True, w=w, **k)
COLY = lambda **k: blk('looks', 'غيّر اللون إلى أصفر', **k)
def cstage(lit=False, hour=70, minute=-110, bell=False, ring=False):
    tw = 280; left = 250 - tw * 338 / 1100 / 2
    b = pimg('prop_bell', 340, 40, 70, 'transform:rotate(%ddeg)' % (14 if ring else 0)) if bell else ''
    t = tower(left, 10, tw, hour, minute, lit=lit)
    return ('<div role="img" aria-label="ساحة برج الساعة" style="position:relative;width:500px;height:300px;flex:none;border-radius:24px;overflow:hidden;border:3px solid #fff;box-shadow:0 0 0 2px %s,0 6px 0 %s">'
            '<img src="%s" alt="" style="position:absolute;inset:0;width:100%%;height:100%%;object-fit:cover">%s%s</div>') % (BORDER, BORDER, u('bg_l2_clock_lit' if lit else 'bg_l2_clock_dark'), t, b)
STEPBTN = '<div style="position:absolute;bottom:152px;left:300px"></div>'
PAL_BELL = palette_z([HF(290), RING(w=262), WAIT1(w=262), blk('control', 'كرّر', '&nbsp;', suf='مرات', w=262), blk('control', 'كرّر دائماً', w=262)], .72, 10)
# ---- 1 story
put(1, '1 — قصة الافتتاح: المحقق لا يخمّن', T + 'الشريحة 1', scene_page(topbar(1) + tower(563, 104, 520) + BELL + at('salma', 'سلمى', 330, 350) + at('adam', 'آدم', 960, 350) + at('sawi_magnifier', 'ساوي بعدسة مكبرة', 1160, 320) +
    speech('سلمى', 'برنامج الجرس طويل جداً! كيف نعرف أين الخطأ؟', 330, 340, '١ من ٢', 24, 96) + nextbtn()))
# ---- 2 explain: detective method
steps = ['أكرر المشكلة: أشغّل البرنامج وأراقب.', 'أضيّق المكان: أنفذه خطوة خطوة، أو أشغّل جزءاً واحداً.', 'أخمّن السبب.', 'أغيّر شيئاً واحداً فقط وأجرّب.', 'أتأكد أن الإصلاح لم يكسر شيئاً آخر.']
MAG = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="6"/><path d="M15 15l6 6"/></svg>'
rows = ''.join('<div style="display:flex;align-items:center;gap:14px;background:#F8F6FC;border-radius:16px;padding:8px 14px"><span style="width:42px;height:42px;border-radius:50%%;background:#6D2EC1;display:grid;place-items:center;flex:none">%s</span><b style="font:800 21px/1.5 Alexandria;color:%s">%s</b></div>' % (MAG, INK, t) for t in steps)
put(2, '2 — الشرح: طريقة المحقق', T + 'الشريحة 2', page2(topbar(2) + panel('<div style="display:flex;flex-direction:column;gap:10px;justify-content:center;flex:1">%s</div>' % rows, right=P_RIGHT, left=P_LEFT, top=P_TOP, height=480) +
    at('sawi_magnifier', 'ساوي بعدسة مكبرة', COL_CX, 320) +
    bubble('ساوي', 'وهناك حيلة يحبها المبرمجون: اشرح برنامجك بصوت عالٍ لصديق، أو حتى لدمية!', P_TOP, COL_RIGHT, COL_W, 160, '١ من ١', 18) + nextbtn(), False), False)
# ---- 3 debug the bell
T3 = task('الجرس يجب أن يرن 3 مرات فقط عند كل ساعة. استخدم «خطوة خطوة» لتجد الخطأ.')
bad3 = lambda g1=False, g2=False: workspace('<div style="zoom:.74">%s</div>' % stack(HF(), forever(RING(glow=g1), WAIT1(tab=False), tab=False)).replace('', ''))
def ws3(glowring=False, forever_hi=False):
    inner = stack(HF(), forever(RING(glow=glowring), WAIT1(tab=False), tab=False))
    if forever_hi: inner = inner.replace('كرّر دائماً', '<span style="background:#FFE27A;border-radius:8px;padding:0 8px;box-shadow:0 0 0 4px #FFBE21">كرّر دائماً</span>', 1)
    return workspace('<div style="zoom:.74">%s</div>' % inner)
put(3, '3 — أصلح الجرس: المهمة', T + 'الشريحة 3', page2(topbar(3) + editor(T3, PAL_BELL, ws3(), cstage(False, 70, -110, True, True)) + dis, False), False)
put(4, '3ب — خطوة خطوة وتلميح أول', T + 'الشريحة 3: تلميح أول', page2(topbar(3) + editor(T3, PAL_BELL, ws3(True), cstage(False, 70, -110, True, True)) + fcard('hint', 'راقب أي بلوك يضيء مرة بعد مرة.') + dis, False), False)
put(5, '3ج — تلميح ثانٍ', T + 'الشريحة 3: تلميح ثانٍ', page2(topbar(3) + editor(T3, PAL_BELL, ws3(False, True), cstage(False, 70, -110, True, True)) + fcard('hint', 'المشكلة في نوع التكرار.') + dis, False), False)
good3 = workspace('<div style="zoom:.74">%s</div>' % stack(HF(), rep(3, RING(), WAIT1(tab=False), tab=False)))
put(6, '3د — النجاح: يرن 3 مرات ويسكت', T + 'الشريحة 3: النجاح', page2(topbar(3) + editor(T3, PAL_BELL, good3, cstage(True, 70, -110, True, False)) + person_card('adam', 'أخيراً هدوء!') + nextbtn(), True), True)
# ---- 4 debug hands
T4 = task('العقارب تدور للخلف. جد الخطأ.')
PAL_H = palette_z([HF(290), TURNN('&nbsp;', w=262), WAIT1(w=262), blk('control', 'كرّر دائماً', w=262)], .72, 10)
def ws4(n, glow=False): return workspace('<div style="zoom:.74">%s</div>' % stack(HF(), forever(TURNN(n, glow=glow), WAIT1(tab=False), tab=False)))
put(7, '4 — أصلح العقارب: المهمة', T + 'الشريحة 4', page2(topbar(4) + editor(T4, PAL_H, ws4(-6), cstage(False, 70, -110)) + dis, False), False)
put(8, '4ب — تلميحات', T + 'الشريحة 4: تلميح', page2(topbar(4) + editor(T4, PAL_H, ws4(-6, True), cstage(False, 70, -110)) + fcard('hint', 'راقب اتجاه دوران العقارب.') + dis, False), False)
put(9, '4ج — النجاح: العقارب في الاتجاه الصحيح', T + 'الشريحة 4: النجاح', page2(topbar(4) + editor(T4, PAL_H, ws4(6), cstage(True, 70, 150)) + person_card('salma', 'العقارب تدور في الاتجاه الصحيح!') + nextbtn(), True), True)
# ---- 5 debug lights
T5 = task('أضواء البرج يجب أن تضيء عند الضغط على المسافة، لكنها لا تضيء أبداً.')
PAL_L = palette_z([EV_SPACE(), COLY(w=262), WAIT1(w=262)], .72, 10)
def ws5(connected, ring=False):
    ev = EV_SPACE(w=300); c = COLY(tab=False)
    if connected: return workspace('<div style="zoom:.78">%s</div>' % stack(EV_SPACE(w=300), COLY(tab=False, glow=ring)))
    return workspace('<div style="zoom:.78;display:flex;flex-direction:column;gap:46px">%s%s</div>' % (stack(EV_SPACE(w=300, tab=False)), COLY(tab=False)))
put(10, '5 — أصلح الأضواء: المهمة', T + 'الشريحة 5', page2(topbar(5) + editor(T5, PAL_L, ws5(False), cstage(False, 70, 150)) + dis, False), False)
put(11, '5ب — تلميحات', T + 'الشريحة 5: تلميح', page2(topbar(5) + editor(T5, PAL_L, ws5(False), cstage(False, 70, 150)) + fcard('hint', 'هل البلوك مرتبط بحدث؟') + dis, False), False)
put(12, '5ج — النجاح: يضيء البرج', T + 'الشريحة 5: النجاح', page2(topbar(5) + editor(T5, PAL_L, ws5(True, True), cstage(True, 70, 150)) + person_card('sawi_celebrate', 'أنتم محققون حقيقيون!') + nextbtn(), True), True)
# ---- 6 quiz
quiz_set(13, '6', 'لماذا نغيّر شيئاً واحداً فقط في كل مرة؟', ['لنعرف أي تغيير أصلح الخطأ', 'لأن التغيير متعب', 'لأن البرنامج لا يقبل أكثر من تغيير'], 0, 1, 'أحسنت!', 'فكّر: إذا غيّرت ثلاثة أشياء ونجح البرنامج، كيف تعرف أيها السبب؟')
# ---- 7 off-screen
off62 = panel('<div style="display:flex;align-items:center;gap:12px">%s%s</div>' % (icon('home', ORG, 40), qtitle('نشاط بلا شاشة', 34)) +
              '<div style="display:flex;gap:22px;align-items:center;flex:1"><img src="%s" alt="عدسة مكبرة" style="height:170px;flex:none"><p style="margin:0;font:700 24px/1.9 Alexandria,sans-serif;color:%s">اطلب من أحد والديك أن يكتب لك خطوات تحضير شيء بسيط، ويخفي فيها خطأً. استخدم طريقة المحقق لتجده: <span style="background:#FFF3CF;border-radius:10px;padding:0 8px">اقرأ كل خطوة بصوت عالٍ وتخيّلها.</span></p></div>' % (u('sawi_magnifier'), INK),
              right=P_RIGHT, left=P_LEFT, top=P_TOP, height=P_BOTTOM - P_TOP)
put(16, '7 — نشاط بلا شاشة: خطأ مخفي في الخطوات', T + 'الشريحة 7', page2(topbar(7) + off62 + at('adam_point', 'آدم', COL_CX, H_KID, flip=True) + nextbtn(), False))
# ---- 8 closing
close62 = close55.replace('لعبتنا تعدّ النقاط!', 'أصلحنا البرج!').replace('في الدرس القادم نجعل الأسهم والأزرار تتحكم في الأشياء.', 'في الدرس القادم نتعلم كيف نختبر برامجنا.').replace('نجمة الدرس الخامس', 'نجمة الدرس الثاني')
put(17, '8 — الختام', T + 'الشريحة 8', gate_page(topbar(8) + close62 + at('sawi_balloons', 'ساوي يحمل بالونات', COL_CX, H_SAWI) +
    bubble('ساوي', 'أصلحنا البرج! لكن كيف نتأكد أن برامجنا الجديدة لن تخطئ؟ هذا ما نتعلمه في الدرس القادم.', P_TOP, COL_RIGHT, COL_W, 160, '١ من ١', 18) + btns, True))
if __name__ == '__main__' and not globals().get('NOSAVE62'):
    for i, name, title, body, done in SLIDES: save('L62-%02d' % i, name, body)
    print('saved', len(SLIDES))
