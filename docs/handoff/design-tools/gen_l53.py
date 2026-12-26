import math
NOSAVE3 = True
exec(open('/home/claude/tools/gen_l52.py', encoding='utf-8').read())
SLIDES.clear()
LESSON.update(num='⁦٥-٣⁩', title='التكرار')
T = 'الدرس 5.3 — '
CAT['pen'] = ('#6FD39B', '#33A06A', INK)
GLYPH['pen'] = '<path d="M4 20l3-1L19 7l-2-2L5 17z" stroke-width="2.4"/><path d="M15 5l4 4" stroke-width="2.4"/>'
TOTAL = 9
# ---------- blocks
PEN = lambda **k: blk('pen', 'ضع القلم', **k)
MV = lambda n, **k: blk('motion', 'تحرّك', str(n), suf='خطوة', **k)
TN = lambda n, **k: blk('motion', 'استدر', str(n), suf='درجة', **k)
def rep(n, *inner, w=None, tab=True):
    top = blk('control', 'كرّر', str(n), suf='مرات', tab=False)
    bg, dk, tx = CAT['control']
    inner_html = ''.join('<div style="margin-top:%dpx;position:relative;z-index:%d">%s</div>' % (0 if i == 0 else -1, 9 - i, b) for i, b in enumerate(inner))
    return ('<div style="display:flex;flex-direction:column;align-items:stretch;position:relative">%s'
            '<div style="display:flex;margin-top:-1px"><div style="width:26px;flex:none;background:%s;box-shadow:inset 2px 0 0 rgba(255,255,255,.3),0 4px 0 %s"></div>'
            '<div style="padding:6px 0 6px 0;margin:0 6px 0 0">%s</div></div>'
            '<div style="height:24px;background:%s;border-radius:0 0 14px 14px;margin-top:-1px;box-shadow:0 4px 0 %s;position:relative">%s</div></div>') % (
        top, bg, dk, inner_html, bg, dk, ('<span style="position:absolute;right:24px;bottom:-8px;width:36px;height:10px;background:%s;border-radius:0 0 9px 9px;box-shadow:0 3px 0 %s"></span>' % (bg, dk)) if tab else '')
REP_PAL = lambda: blk('control', 'كرّر', '&nbsp;', suf='مرات', w=262)
PAL53 = palette([blk('event', 'عند الضغط على العلم الأخضر', hat=True, w=262), blk('pen', 'ضع القلم', w=262), blk('motion', 'تحرّك', '&nbsp;', w=262, suf='خطوة'), blk('motion', 'استدر', '&nbsp;', w=262, suf='درجة'), REP_PAL()])
# ---------- stage with floor drawing (top-down overlay)
def shape(kind, lit):
    cx, cy = 250, 150
    if kind == 'square': pts = [(175, 75), (325, 75), (325, 225), (175, 225), (175, 75)]; paths = [pts]
    elif kind == 'triangle': paths = [[(250, 62), (338, 212), (162, 212), (250, 62)]]
    elif kind == 'star':
        r = 100; pts = [(cx + r * math.sin(math.radians(144 * k)), cy - r * math.cos(math.radians(144 * k))) for k in range(6)]; paths = [pts]
    else:  # flower: 6 small squares around the centre
        paths = []
        for k in range(6):
            a = math.radians(60 * k); s = 52
            base = [(0, 0), (0, -s), (s, -s), (s, 0), (0, 0)]
            paths.append([(cx + x * math.cos(a) - y * math.sin(a), cy + x * math.sin(a) + y * math.cos(a)) for x, y in base])
    col, wd, op, dash = ('#FFD23F', 8, 1, '') if lit else ('#fff', 5, .75, 'stroke-dasharray="3 12"')
    glow = '<filter id="g" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>' if lit else ''
    ps = ''.join('<polyline points="%s" fill="none" stroke="%s" stroke-width="%d" stroke-linecap="round" stroke-linejoin="round" opacity="%s" %s %s/>' % (' '.join('%.1f,%.1f' % p for p in pts), col, wd, op, dash, 'filter="url(#g)"' if lit else '') for pts in paths)
    return '<svg width="500" height="300" viewBox="0 0 500 300" style="position:absolute;inset:0" aria-hidden="true"><defs>%s</defs>%s</svg>' % (glow, ps)
def dstage(kind, lit, sawi_x=18, say=None):
    return ('<div role="img" aria-label="أرض الساحة: ساوي والشكل" style="position:relative;width:500px;height:300px;flex:none;border-radius:24px;overflow:hidden;border:3px solid #fff;box-shadow:0 0 0 2px %s,0 6px 0 %s">'
            '<img src="%s" alt="" style="position:absolute;inset:0;width:100%%;height:100%%;object-fit:cover;object-position:center bottom;%s">%s%s</div>') % (
        BORDER, BORDER, u('bg_l2_stage2_lit'), 'filter:brightness(.82) saturate(.9)' if not lit else '', shape(kind, lit), sawi_in_stage(sawi_x, say, 110))
dis = disable_next.fix(nextbtn())
def person_card(key, text):
    return ('<div style="position:absolute;top:504px;left:574px;width:396px;box-sizing:border-box;background:#E6F7EF;border:3px solid #16A36F;border-radius:20px;padding:8px 14px;box-shadow:0 4px 0 #16A36F;display:flex;gap:10px;align-items:center">'
            '<span style="width:46px;height:46px;border-radius:50%%;background:#EDE6F9;overflow:hidden;flex:none;display:block"><img src="%s" alt="" style="width:46px;height:60px;object-fit:cover;object-position:top"></span>'
            '<b style="font:800 18px/1.5 Alexandria,sans-serif;color:#0E7A55">%s</b></div>') % (u(key), text)

# ---------- 1: story
floor_sq = '<svg width="1280" height="720" viewBox="0 0 1280 720" style="position:absolute;inset:0" aria-hidden="true"><polygon points="470,470 810,470 880,600 400,600" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="4 16" stroke-linecap="round" opacity=".8"/></svg>'
screen = ('<div style="position:absolute;left:46px;top:150px;width:300px;height:300px;background:#fff;border-radius:22px;border:4px solid #B9AFCB;box-shadow:0 6px 0 #B9AFCB;overflow:hidden"><div style="zoom:.62;padding:12px 14px;display:flex;flex-direction:column;align-items:flex-start;gap:0">%s</div></div>') % stack(FLAG_B(), MV(100), TN(90), MV(100), TN(90), MV(100), TN(90), MV(100), TN(90, tab=False))
put(1, '1 — قصة الافتتاح: مربع باهت على الأرض وبرنامج طويل', T + 'الشريحة 1', scene_page(topbar(1) + floor_sq + screen + at('adam', 'آدم ينظر إلى البرنامج', 450, 350) + at('salma', 'سلمى', 800, 350) + at('sawi', 'ساوي', 1000, 320) +
    speech('آدم', 'يجب أن نرسم مربعاً مضيئاً على الأرض. كتبت البرنامج، لكنه طويل جداً: تحرّك، استدر، تحرّك، استدر، تحرّك، استدر، تحرّك، استدر!', 700, 600, '١ من ٣', 22, 80) + nextbtn()))

# ---------- 2: explain (long vs short)
def sq_result(lit=True):
    return ('<div style="position:relative;width:250px;height:150px;border-radius:18px;overflow:hidden;border:3px solid #16A36F;background:#fff"><img src="%s" alt="" style="position:absolute;inset:0;width:100%%;height:100%%;object-fit:cover;object-position:center bottom">'
            '<svg width="250" height="150" viewBox="0 0 250 150" style="position:absolute;inset:0" aria-hidden="true"><rect x="85" y="30" width="80" height="80" fill="none" stroke="#FFD23F" stroke-width="6" stroke-linejoin="round"/></svg></div>') % u('bg_l2_stage2_lit')
long_p = '<div style="zoom:.52;display:flex;flex-direction:column;align-items:flex-start">%s</div>' % stack(FLAG_B(), MV(100), TN(90), MV(100), TN(90), MV(100), TN(90), MV(100), TN(90, tab=False))
short_p = '<div style="zoom:.8">%s</div>' % stack(FLAG_B(), PEN(), rep(4, MV(100), TN(90, tab=False), tab=False))
two = ('<div style="display:flex;gap:34px;align-items:flex-start;zoom:1"><div style="display:flex;flex-direction:column;align-items:center;gap:14px;width:300px">%s%s</div>'
       '<div style="width:3px;height:330px;background:#E3DAF3;border-radius:2px;align-self:center"></div>'
       '<div style="display:flex;flex-direction:column;align-items:center;gap:14px;width:300px">%s%s</div></div>') % (short_p, sq_result(), long_p, sq_result())
put(2, '2 — الشرح: برنامج طويل وبرنامج قصير بنفس النتيجة', T + 'الشريحة 2', page2(topbar(2) + cpanel_(two) + at('sawi_point_editor', 'ساوي يشير إلى البرنامجين', COL_CX, 285) +
    bubble('ساوي', 'بلوك «كرّر» مثل حضن يضم بلوكات بداخله، وينفذها أكثر من مرة.', P_TOP, COL_RIGHT, COL_W, 160, '١ من ٢', 21) + nextbtn(), False))

# ---------- 3: explain (pen)
pen_blocks = '<div style="zoom:1.1">%s</div>' % stack(blk('pen', 'ضع القلم'), blk('pen', 'ارفع القلم'), blk('pen', 'امسح الرسم', tab=False))
pen_stage = ('<div style="position:relative;width:340px;height:230px;border-radius:20px;overflow:hidden;border:3px solid #E3DAF3"><img src="%s" alt="" style="position:absolute;inset:0;width:100%%;height:100%%;object-fit:cover;object-position:center bottom">'
             '<svg width="340" height="230" viewBox="0 0 340 230" style="position:absolute;inset:0" aria-hidden="true"><path d="M70 170H250" stroke="#FFD23F" stroke-width="7" stroke-linecap="round"/></svg>'
             '<img src="%s" alt="ساوي" style="position:absolute;left:230px;bottom:42px;height:130px"></div>') % (u('bg_l2_stage2_lit'), u('sawi_idle'))
put(3, '3 — الشرح: بلوكات القلم وخط خلف ساوي', T + 'الشريحة 3', page2(topbar(3) + cpanel_('<div style="display:flex;gap:40px;align-items:center">%s%s</div>' % (pen_blocks, pen_stage)) + at('sawi_hold_block', 'ساوي', COL_CX, 320) +
    bubble('ساوي', 'عندما أضع القلم، أترك خطاً مضيئاً خلفي وأنا أتحرك. وعندما أرفعه، أتحرك دون أن أرسم.', P_TOP, COL_RIGHT, COL_W, 160, '١ من ١', 21) + nextbtn(), False))

# ---------- 4: square activity
T4 = task('ارسم المربع المضيء على أرض الساحة باستخدام «كرّر».')
sol = stack(FLAG_B(), PEN(), rep(4, MV(100), TN(90, tab=False), tab=False))
put(4, '4 — المربع المضيء: المهمة (مساحة فارغة)', T + 'الشريحة 4', page2(topbar(4) + editor(T4, PAL53, workspace(stack(blk('event', 'عند الضغط على العلم الأخضر', hat=True, ghost=True, w=212))), dstage('square', False)) + dis, False), False)
put(5, '4ب — تلميح ١', T + 'الشريحة 4: تلميح', page2(topbar(4) + editor(T4, PAL53, workspace('<div style="zoom:.8">%s</div>' % stack(FLAG_B(), PEN(tab=False))), dstage('square', False)) + fcard('hint', 'كم ضلعاً للمربع؟') + dis, False), False)
put(6, '4ج — النجاح: يضيء المربع', T + 'الشريحة 4: النجاح', page2(topbar(4) + editor(T4, PAL53, workspace('<div style="zoom:.8">%s</div>' % sol), dstage('square', True, 18)) + person_card('adam_idle', 'برنامج قصير ونتيجة رائعة!') + nextbtn(), False), True)

# ---------- 5: shapes challenge
def chal(i, name, kind, prog, ok_card=None, hint=None):
    t = task(name)
    inner = editor(t, PAL53, workspace('<div style="zoom:%s">%s</div>' % ('.6' if kind == 'flower' else '.8', prog)), dstage(kind, bool(ok_card), 18))
    return page2(topbar(5) + inner + (ok_card or '') + (fcard('hint', hint) if hint else '') + (nextbtn() if ok_card else dis), False)
tri = stack(FLAG_B(), PEN(), rep(3, MV(100), TN(120, tab=False), tab=False))
star = stack(FLAG_B(), PEN(), rep(5, MV(100), TN(144, tab=False), tab=False))
flower = stack(FLAG_B(), PEN(), rep(6, rep(4, MV(30), TN(90, tab=False), tab=False), TN(60, tab=False), tab=False))
put(7, '5 — تحدي الأشكال ١: مثلث', T + 'الشريحة 5: مثلث', chal(1, 'مثلث', 'triangle', tri, person_card('salma_idea', 'ممتاز!')) if False else chal(1, 'مثلث', 'triangle', tri), False)
put(8, '5ب — تحدي الأشكال ٢: نجمة', T + 'الشريحة 5: نجمة', chal(2, 'نجمة', 'star', star), False)
put(9, '5ج — التحدي الإضافي: زهرة (تكرار داخل تكرار)', T + 'الشريحة 5: زهرة', chal(3, 'زهرة (تحدٍّ إضافي)', 'flower', flower, person_card('salma', 'انظروا! زهرة من الضوء!')), True)

# ---------- 6,7: quizzes
def quiz_set(start, qn, question, labels, ok_i, bad_i, ok_t, no_t, ph=380):
    Q = qtitle(question, 30)
    cp = lambda inner: panel(inner, right=P_RIGHT, left=P_LEFT, top=P_TOP, height=ph) + replay_btn(ph)
    def opts(states): return ''.join(option(labels[i], states[i], l) for i, l in enumerate('١٢٣'))
    none = [None] * 3; bad = list(none); bad[bad_i] = 'no'; good = list(none); good[ok_i] = 'ok'
    n = int(qn)
    put(start, '%s — اختبار: السؤال' % qn, T + 'السؤال ' + qn, pg7(n, cp(Q + opts(none)) + quiz_sawi(), False), False)
    put(start + 1, '%sب — حاول مرة أخرى' % qn, T + 'حاول مرة أخرى', pg7(n, cp(Q + opts(bad)) + plate('sawi_encourage', 'ساوي يشجّع') + colfb('no', 'جرّب مرة أخرى', no_t), False), False)
    put(start + 2, '%sج — إجابة صحيحة' % qn, T + 'إجابة صحيحة', pg7(n, cp(Q + opts(good)) + at('sawi_celebrate', 'ساوي يحتفل', COL_CX, H_SAWI) + colfb('ok', 'إجابة صحيحة!', ok_t), True))
quiz_set(10, '6', 'كم مرة نكرر «تحرّك واستدر» لرسم مثلث؟', ['3 مرات', '4 مرات', '6 مرات'], 0, 1, 'صحيح! للمثلث ثلاثة أضلاع.', 'عدّ أضلاع المثلث.')
quiz_set(13, '7', 'ما فائدة بلوك «كرّر»؟', ['يجعل البرنامج أقصر وأسهل في التعديل', 'يجعل الكمبيوتر أسرع دائماً', 'يجعل البرنامج لا ينتهي أبداً'], 0, 2, 'أحسنت!', 'هذا صحيح فقط مع «كرّر دائماً». أما «كرّر 4 مرات» فينتهي بعد أربع مرات.')

# ---------- 8: off-screen
def paper(t, rot): return ('<div style="flex:1;background:#FFF9E6;border:3px solid #F2C94C;border-radius:14px;box-shadow:0 6px 0 #E0B73E;padding:46px 10px;text-align:center;transform:rotate(%sdeg);font:800 38px/1.4 %s;color:%s">%s</div>') % (rot, HEAD, INK, t)
off = panel('<div style="display:flex;align-items:center;gap:12px">%s%s</div>' % (icon('home', ORG, 40), qtitle('نشاط بلا شاشة', 34)) +
            '<p style="margin:0;font:700 25px/1.9 Alexandria,sans-serif;color:%s"><span style="%s">اخترع رقصة من حركتين</span>، مثل: قفزة ودورة. ثم قل لأسرتك: «كرّروا الرقصة 5 مرات!» وارقصوا معاً.</p>' % (INK, HL) +
            '<div style="display:flex;gap:22px;margin:auto 0;padding:0 10px">%s%s</div>' % (paper('قفزة', -2), paper('دورة', 1.5)),
            right=P_RIGHT, left=P_LEFT, top=P_TOP, height=P_BOTTOM - P_TOP)
put(16, '8 — نشاط بلا شاشة', T + 'الشريحة 8', page2(topbar(8) + off + at('salma_idea', 'سلمى', COL_CX, H_KID) + nextbtn(), False))

# ---------- 9: closing
close53 = close.replace('كتبت أول برنامج حقيقي!', 'الساحة تتلألأ!').replace('وفي الدرس القادم نكتشف لماذا ترتيب البلوكات مهم جداً.', 'في الدرس القادم نتعلم كيف يتخذ البرنامج قرارات.').replace('نجمة الدرس الأول', 'نجمة الدرس الثالث')
put(17, '9 — الختام', T + 'الشريحة 9', gate_page(topbar(9) + close53 + at('sawi_balloons', 'ساوي يحمل بالونات', COL_CX, H_SAWI) +
    bubble('ساوي', 'الساحة تتلألأ! لكن ماذا لو أردنا أن تتصرف اللعبة بحسب ما يحدث؟ في الدرس القادم نتعلم كيف يتخذ البرنامج قرارات.', P_TOP, COL_RIGHT, COL_W, 160, '١ من ١', 17) + btns, True))

# ---------- extra boards: challenge hints + quiz 7 second wrong answer
put(18, '5د — تلميح المثلث', T + 'الشريحة 5: تلميح المثلث', chal(1, 'مثلث', 'triangle', stack(FLAG_B(), PEN(tab=False)), hint='كم ضلعاً للمثلث؟ كرّر بعددها، واستدر 120 درجة.'), False)
put(19, '5هـ — تلميح النجمة', T + 'الشريحة 5: تلميح النجمة', chal(2, 'نجمة', 'star', stack(FLAG_B(), PEN(tab=False)), hint='عدّ رؤوس النجمة، وكرّر بعددها، واستدر 144 درجة.'), False)
put(20, '5و — تلميح الزهرة', T + 'الشريحة 5: تلميح الزهرة', chal(3, 'زهرة (تحدٍّ إضافي)', 'flower', stack(FLAG_B(), PEN(tab=False)), hint='ضع «كرّر» داخل «كرّر»: مربع صغير، ثم استدر 60 درجة. وكرّر ذلك 6 مرات.'), False)
_L7 = ['يجعل البرنامج أقصر وأسهل في التعديل', 'يجعل الكمبيوتر أسرع دائماً', 'يجعل البرنامج لا ينتهي أبداً']
_cp = lambda inner: panel(inner, right=P_RIGHT, left=P_LEFT, top=P_TOP, height=380) + replay_btn(380)
_st = [None, 'no', None]
put(21, '7د — حاول مرة أخرى (الخيار الثاني)', T + 'السؤال 7: خيار «أسرع دائماً»', pg7(7, _cp(qtitle('ما فائدة بلوك «كرّر»؟', 30) + ''.join(option(_L7[i], _st[i], l) for i, l in enumerate('١٢٣'))) + plate('sawi_encourage', 'ساوي يشجّع') + colfb('no', 'جرّب مرة أخرى', '«كرّر» يختصر كتابة البرنامج، لكنه لا يغيّر سرعة الكمبيوتر.'), False), False)

if __name__ == '__main__' and not globals().get('NOSAVE4'):
    for i, name, title, body, done in SLIDES: save('L53-%02d' % i, name, body)
    print('saved', len(SLIDES))
