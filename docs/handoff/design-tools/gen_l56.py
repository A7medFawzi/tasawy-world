NOSAVE6 = True
exec(open('/home/claude/tools/gen_l55.py', encoding='utf-8').read())
import json as _j
SLIDES.clear()
LESSON.update(num='⁦٥-٦⁩', title='الأحداث')
T = 'الدرس 5.6 — '
TOTAL = 8
for _k, _v in _j.load(open('/home/claude/tools/l2_blobs.json')).items():
    B[_k] = _v
    if _k not in L: L[_k] = '/home/claude/tasawy-assets/%s/%s.webp' % ('backgrounds' if _k.startswith('bg_') else 'props', _k)
def scene_page(inner, lit=False):
    return ('<div dir="rtl" style="width:1280px;height:720px;position:relative;overflow:hidden;font-family:Alexandria,sans-serif;color:#262039;background:#DCEEFC">'
            '<img src="%s" alt="" style="position:absolute;inset:-12px;width:1304px;height:744px;object-fit:cover;filter:blur(0.8px)">%s</div>') % (u('bg_l2_track_lit' if lit else 'bg_l2_track_dark'), inner)
KEY = lambda t: vbox('%s ▾' % t)
EV_R = lambda w=290, **k: EV('السهم الأيمن', w, **k)
def EV(key, w=290, **k):
    h = blk('event', 'عند ضغط مفتاح', KEY(key), hat=True, w=w, **k)
    return h.replace('display:flex;align-items:center;gap:10px', 'display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px', 1).replace('<span>عند ضغط مفتاح</span>', '<span style="white-space:nowrap">عند ضغط مفتاح</span>')
EV_SP = lambda w=290, **k: blk('event', 'عند الضغط على المسافة', hat=True, w=w, **k)
EV_CL = lambda w=290, **k: blk('event', 'عند النقر على الشخصية', hat=True, w=w, **k)
FACE = lambda d, **k: blk('motion', 'استدر نحو', vbox(d + ' ▾'), **k)
MOVE = lambda **k: blk('motion', 'تحرّك', '10', suf='خطوات', **k)
JUMP = lambda **k: blk('motion', 'اقفز', **k)
def prog_key(key, d, w=290): return stack(EV(key, w), FACE(d), MOVE(tab=False))
DIRS = [('السهم الأيمن', 'اليمين'), ('السهم الأيسر', 'اليسار'), ('السهم الأعلى', 'الأعلى'), ('السهم الأسفل', 'الأسفل')]
def grid4(zm):
    cells = ''.join('<div>%s</div>' % prog_key(k, d) for k, d in DIRS)
    return '<div style="zoom:%s;display:grid;grid-template-columns:auto auto;gap:22px 30px;justify-content:start">%s</div>' % (zm, cells)
# ---- stage: race track seen from above, with the car and on-screen arrows
def dpad():
    def b(x, y, p): return '<div style="position:absolute;left:%dpx;top:%dpx;width:34px;height:34px;border-radius:50%%;background:#fff;box-shadow:0 3px 0 %s,0 5px 8px rgba(0,0,0,.25);display:grid;place-items:center"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="%s" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="%s"/></svg></div>' % (x, y, BORDER, INK, p)
    return ('<div style="position:absolute;left:193px;top:106px;width:114px;height:76px">'
            + b(40, 0, 'M6 15l6-6 6 6') + b(0, 40, 'M15 6l-6 6 6 6') + b(40, 40, 'M6 9l6 6 6-6') + b(80, 40, 'M9 6l6 6-6 6') + '</div>')
def tstage(lit, cx=250, cy=239, rot=90, jump=0, arrows=True):
    sh = '<div style="position:absolute;left:%dpx;top:%dpx;width:64px;height:30px;border-radius:50%%;background:rgba(0,0,0,.4);filter:blur(5px)"></div>' % (cx - 32, cy + 8) if jump else ''
    car = pimg('prop_car_topview', cx - 21, cy - 28, 56, 'transform:rotate(%ddeg);filter:drop-shadow(0 %dpx 3px rgba(0,0,0,.45));' % (rot, 3))
    return ('<div role="img" aria-label="حلبة السباق من الأعلى: السيارة على الحلبة" style="position:relative;width:500px;height:300px;flex:none;border-radius:24px;overflow:hidden;border:3px solid #fff;box-shadow:0 0 0 2px %s,0 6px 0 %s">'
            '<img src="%s" alt="" style="position:absolute;inset:0;width:100%%;height:100%%;object-fit:cover;object-position:center">%s%s%s</div>') % (BORDER, BORDER, u('bg_l2_track_rect_lit' if lit else 'bg_l2_track_rect_dark'), sh, car, dpad() if arrows else '')
PAL_E = palette_z([EV_R(), MOVE(w=290), FACE('اليمين', w=290)], .72, 12)
PAL_E2 = palette_z([EV_R(), EV_SP(), MOVE(w=290), FACE('اليمين', w=290), JUMP(w=290)], .66, 8)
# ---- 1: story
put(1, '1 — قصة الافتتاح: السيارة لا تتحرك', T + 'الشريحة 1', scene_page(topbar(1) + '<div style="position:absolute;left:505px;top:528px;width:270px;height:34px;border-radius:50%;background:rgba(0,0,0,.75);filter:blur(6px)"></div>' + pimg('prop_car_track', 472, 298, 262, 'filter:brightness(.85) saturate(.92);') +
    at('adam', 'آدم', 270, 350) + at('salma', 'سلمى', 950, 350) + at('sawi', 'ساوي', 1175, 320) +
    speech('آدم', 'سيارة السباق! أريد أن أقودها بالأسهم.', 330, 440, '١ من ٣', 24, 96) + nextbtn()))
# ---- 2: explain events
def evrow(hat, cmd): return '<div style="flex:none">%s</div>' % stack(hat, cmd)
ev3 = ('<div style="display:grid;grid-template-columns:auto auto;gap:26px 34px">%s%s%s%s</div>') % (
    stack(EV('السهم الأيمن', 340), MOVE(tab=False)), stack(EV_SP(340), JUMP(tab=False)), stack(EV_CL(340), blk('looks', 'قل', 'مرحباً!', tab=False)), stack(blk('event', 'عند الضغط على العلم الأخضر', hat=True, w=340), blk('motion', 'تحرّك', '10', suf='خطوات', tab=False)))
flagrow = ('<div style="margin-top:44px;display:flex;align-items:center;gap:12px;background:#FFF3CF;border:3px solid #F2C94C;border-radius:18px;padding:8px 26px;box-shadow:0 4px 0 #E0B73E">%s'
           '<b style="font:800 26px/1.5 Alexandria,sans-serif;color:%s">«العلم الأخضر» نفسه حدث!</b></div>') % (chip('event', INK), INK)
put(2, '2 — الشرح: بلوكات الأحداث', T + 'الشريحة 2', page2(topbar(2) + cpanel_('<div style="display:flex;flex-direction:column;align-items:center">%s%s</div>' % (ev3, flagrow)) +
    at('sawi_point_editor', 'ساوي يشير إلى البلوكات', COL_CX, 285) + bubble('ساوي', 'الحدث شيء يحدث، مثل ضغطة زر أو نقرة. وبلوك الحدث يقول: عندما يحدث هذا، نفّذ البلوكات التي تحتي. «العلم الأخضر» نفسه حدث! وهكذا نصنع ألعاباً يتحكم فيها اللاعب.', P_TOP, COL_RIGHT, COL_W, 160, '١ من ١', 17) + nextbtn(), False))
# ---- 3: drive with arrows
T3 = task('اجعل السيارة تتحرك بالأسهم الأربعة.')
EMPTY = workspace(stack(blk('event', 'عند ضغط مفتاح', hat=True, ghost=True, w=212)))
put(3, '3 — قيادة السيارة: المهمة', T + 'الشريحة 3', page2(topbar(3) + editor(T3, PAL_E, EMPTY, tstage(False)) + dis, False), False)
one = stack(EV('السهم الأيمن'), FACE('اليمين'), MOVE(tab=False))
put(4, '3ب — تلميح', T + 'الشريحة 3: تلميح', page2(topbar(3) + editor(T3, PAL_E, workspace('<div style="zoom:.7">%s</div>' % one), tstage(False)) +
    fcard('hint', 'لكل سهم حدث خاص به: اتجه نحوه، ثم تحرّك 10.') + dis, False), False)
put(5, '3ج — النجاح: آدم يقود', T + 'الشريحة 3: النجاح', page2(topbar(3) + editor(T3, PAL_E, workspace(grid4(.56)), tstage(False, 335, 239, 90)) + person_card('adam_idle', 'أنا أقود السيارة!') + nextbtn(), False), True)
# ---- 4: jump
T4 = task('أضف حدثاً: عند الضغط على المسافة، تقفز السيارة.')
mini = lambda: grid4(.5)
hold = lambda extra: workspace('<div style="display:flex;flex-direction:column;gap:18px">%s%s</div>' % (mini(), extra))
put(6, '4 — القفز بالمسافة: المهمة', T + 'الشريحة 4', page2(topbar(4) + editor(T4, PAL_E2, hold('<div style="zoom:.66">%s</div>' % stack(blk('event', 'عند الضغط على المسافة', hat=True, ghost=True, w=290))), tstage(False, 335, 239, 90)) + dis, False), False)
put(7, '4ب — تلميح', T + 'الشريحة 4: تلميح', page2(topbar(4) + editor(T4, PAL_E2, hold('<div style="zoom:.66">%s</div>' % stack(EV_SP())), tstage(False, 335, 239, 90)) +
    fcard('hint', 'ابحث عن حدث المسافة، وضع تحته بلوك «اقفز».') + dis, False), False)
put(8, '4ج — النجاح: تضيء الحلبة', T + 'الشريحة 4: النجاح', page2(topbar(4) + editor(T4, PAL_E2, hold('<div style="zoom:.66">%s</div>' % stack(EV_SP(), JUMP(tab=False))), tstage(True, 335, 239, 90, 1)) + person_card('salma', 'حلبة كاملة تعمل!') + nextbtn(), False), True)
# ---- 5, 6: quizzes
def quiz_set(start, qn, question, labels, ok_i, bad_i, ok_t, no_t, ph=380):
    Q = qtitle(question, 30)
    cp = lambda inner: panel(inner, right=P_RIGHT, left=P_LEFT, top=P_TOP, height=ph) + replay_btn(ph)
    nl = len(labels)
    def opts(states): return ''.join(option(labels[i], states[i], l) for i, l in enumerate('١٢٣'[:nl]))
    none = [None] * nl; bad = list(none); bad[bad_i] = 'no'; good = list(none); good[ok_i] = 'ok'
    n = int(qn)
    put(start, '%s — اختبار: السؤال' % qn, T + 'السؤال ' + qn, pg7(n, cp(Q + opts(none)) + quiz_sawi(), False), False)
    put(start + 1, '%sب — حاول مرة أخرى' % qn, T + 'حاول مرة أخرى', pg7(n, cp(Q + opts(bad)) + plate('sawi_encourage', 'ساوي يشجّع') + colfb('no', 'جرّب مرة أخرى', no_t), False), False)
    put(start + 2, '%sج — إجابة صحيحة' % qn, T + 'إجابة صحيحة', pg7(n, cp(Q + opts(good)) + at('sawi_celebrate', 'ساوي يحتفل', COL_CX, H_SAWI) + colfb('ok', 'إجابة صحيحة!', ok_t), True))
quiz_set(9, '5', 'ما الحدث في البرمجة؟', ['شيء يحدث، مثل ضغطة زر، فيبدأ جزء من البرنامج', 'بلوك يكرر الأوامر', 'صندوق يحفظ الأرقام'], 0, 1, 'صحيح!', 'هذا وصف بلوك آخر. الحدث هو ما يجعل البرنامج يستجيب لنا.')
quiz_set(12, '6', 'هل «عند الضغط على العلم الأخضر» حدث؟', ['نعم', 'لا'], 0, 1, 'أحسنت! الضغط على العلم شيء يحدث، فيبدأ البرنامج.', 'فكّر: ماذا يحدث عندما نضغط العلم؟')
# ---- 7: off-screen
card56 = lambda t, rot: ('<div style="flex:1;background:#FFF9E6;border:3px solid #F2C94C;border-radius:14px;box-shadow:0 6px 0 #E0B73E;padding:26px 12px;text-align:center;transform:rotate(%sdeg);font:800 26px/1.6 %s;color:%s">%s</div>') % (rot, HEAD, INK, t)
off6 = panel('<div style="display:flex;align-items:center;gap:12px">%s%s</div>' % (icon('home', ORG, 40), qtitle('نشاط بلا شاشة', 34)) +
             '<div style="display:flex;gap:22px;align-items:center;flex:1"><img src="%s" alt="جرس" style="height:190px;flex:none"><p style="margin:0;font:700 24px/1.9 Alexandria,sans-serif;color:%s"><span style="%s">لعبة الجرس:</span> اتفقوا على حركة لكل صوت. أنتم الآن برنامج يستجيب للأحداث!</p></div>' % (u('prop_bell'), INK, 'background:#FFF3CF;border-radius:10px;padding:0 8px') +
             '<div style="display:flex;gap:22px;margin:0 10px 18px">%s%s</div>' % (card56('تصفيقة واحدة: يقف الجميع', -2), card56('تصفيقتان: يجلس الجميع', 1.5)),
             right=P_RIGHT, left=P_LEFT, top=P_TOP, height=P_BOTTOM - P_TOP)
put(15, '7 — نشاط بلا شاشة: لعبة الجرس', T + 'الشريحة 7', page2(topbar(7) + off6 + at('adam_point', 'آدم', COL_CX, H_KID, flip=True) + nextbtn(), False))
# ---- 8: closing
close56 = close55.replace('لعبتنا تعدّ النقاط!', 'الساحة تضيء أكثر!').replace('في الدرس القادم نجعل الأسهم والأزرار تتحكم في الأشياء.', 'في الدرس القادم نصنع بلوكاتنا الخاصة.').replace('نجمة الدرس الخامس', 'نجمة الدرس السادس')
put(16, '8 — الختام', T + 'الشريحة 8', gate_page(topbar(8) + close56 + at('sawi_balloons', 'ساوي يحمل بالونات', COL_CX, H_SAWI) +
    bubble('ساوي', 'الساحة تضيء أكثر! لكن برامجنا أصبحت طويلة. في الدرس القادم نصنع بلوكاتنا الخاصة.', P_TOP, COL_RIGHT, COL_W, 160, '١ من ١', 20) + btns, True))
if __name__ == '__main__':
    for i, name, title, body, done in SLIDES: save('L56-%02d' % i, name, body)
    print('saved', len(SLIDES))
