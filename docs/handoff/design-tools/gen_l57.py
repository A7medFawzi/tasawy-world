NOSAVE6 = True
exec(open('/home/claude/tools/gen_l55.py', encoding='utf-8').read())
SLIDES.clear()
LESSON.update(num='⁦٥-٧⁩', title='الدوال (بلوكاتي الخاصة)')
T = 'الدرس 5.7 — '
TOTAL = 8
for _k, _p in (('sawi_dance', 'characters'),):
    L[_k] = '/home/claude/tasawy-assets/%s/%s.webp' % (_p, _k)
ASPECT['sawi_dance'] = 480 / 640
import json as _j
for _k, _v in _j.load(open('/home/claude/tools/l2_blobs.json')).items():
    if _k.startswith('sawi_dance') or _k == 'sawi_dance': B[_k] = _v
# ---- pink "my blocks" category
CAT['my'] = ('#E8559A', '#B02F6E', '#fff')
GLYPH['my'] = '<path d="M5 9h4a2 2 0 1 1 4 0h4v4a2 2 0 1 1 0 4v3H5z" stroke-width="2.4"/>'
CALL = lambda **k: blk('my', 'احتفل', **k)
DEF = lambda **k: blk('my', 'عرّف', vbox('احتفل'), hat=True, **k)
MKB = lambda w=None: '<div style="width:%dpx;box-sizing:border-box;background:#fff;border:3px solid #B02F6E;color:#8A1F55;border-radius:14px;padding:8px 12px;text-align:center;font:800 18px Alexandria,sans-serif;box-shadow:0 4px 0 #B02F6E">أنشئ بلوكاً خاصاً</div>' % (w or 262)
TURN = lambda **k: blk('motion', 'استدر', '360', **k)
SAYH = lambda **k: blk('looks', 'قل', 'يا هوو!', **k)
COLOR = lambda **k: blk('looks', 'غيّر اللون', **k)
JUMP = lambda **k: blk('motion', 'اقفز', **k)
HL57 = lambda inner: '<div style="background:rgba(255,190,33,.28);border:2px dashed #E0A800;border-radius:12px;padding:5px 6px 2px;margin:3px 0">%s</div>' % inner
def trio_h(): return HL57(JUMP() + TURN() + SAYH(tab=False))
# ---- opening: a long program with the same three blocks everywhere
def long_prog():
    flag = HEAD_FLAG()
    rows = ''.join('<div style="margin:2px 0">%s</div>' % x for x in (flag, trio_h(), blk('control', 'كرّر دائماً'), '<div style="margin-inline-start:34px">%s</div>' % blk('control', 'إذا', sense('هل تلمس', 'الفاكهة'), suf='فإن'),
                   '<div style="margin-inline-start:68px">%s</div>' % trio_h(), '<div style="margin-inline-start:34px">%s</div>' % blk('control', 'إذا', vbox('النقاط ▾') + '= 10', suf='فإن'), '<div style="margin-inline-start:68px">%s</div>' % trio_h()))
    return '<div style="zoom:.62;width:420px">%s</div>' % rows
card57 = ('<div style="position:absolute;left:40px;top:110px;width:400px;height:480px;box-sizing:border-box;background:rgba(255,255,255,.94);border:3px solid %s;border-radius:24px;box-shadow:0 6px 0 %s;padding:16px 14px;overflow:hidden">%s</div>') % (BORDER, BORDER, long_prog())
put(1, '1 — قصة الافتتاح: الرقصة مكررة في كل مكان', T + 'الشريحة 1', scene_page(topbar(1) + card57 + at('adam', 'آدم', 690, 350) + at('salma', 'سلمى', 905, 350) + at('sawi_dance', 'ساوي يرقص', 1130, 320) +
    speech('آدم', 'أريد أن يحتفل ساوي عند كل فاكهة، وعند الفوز، وعند بداية اللعبة. كتبت نفس البلوكات الثلاثة في كل مكان!', 760, 560, '١ من ٣', 22, 96) + nextbtn()))
# ---- 2: explain
dfn = stack(DEF(w=300), JUMP(w=300), TURN(w=300), SAYH(w=300, tab=False))
SC10 = lambda: vbox('النقاط ▾') + ' = 10'
use = stack(HEAD_FLAG(), CALL(), forever(ifb(HIT_FRUIT(), [CALL(tab=False)], None, tab=False), ifb(SC10(), [CALL(tab=False)], None, tab=False), tab=False))
arrow57 = '<svg width="60" height="40" viewBox="0 0 60 40" aria-hidden="true"><path d="M52 20H10M20 8L8 20l12 12" fill="none" stroke="#B9AFCB" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
ex = ('<div style="display:flex;flex-direction:column;align-items:center;gap:14px"><div style="display:flex;align-items:center;gap:20px">'
      '<div style="text-align:center">%s</div>%s'
      '<div style="text-align:center"><div style="zoom:.8">%s</div></div></div></div>') % ('<div style="zoom:.82">%s</div>' % dfn, arrow57, use)
put(2, '2 — الشرح: الدالة', T + 'الشريحة 2', page2(topbar(2) + cpanel_(ex) + at('sawi_point_editor', 'ساوي يشير إلى البلوكات', COL_CX, 285) +
    bubble('ساوي', 'عندما تتكرر مجموعة من البلوكات في أماكن كثيرة، نعطيها اسماً ونصنع منها بلوكاً خاصاً. يسميه المبرمجون «دالة».', 110, COL_RIGHT, COL_W, 200, '١ من ٣', 18) + nextbtn(), False))
# ---- 3: make the block
PAL_M = palette_z([HEAD_FLAG(), MKB(262), JUMP(w=262), TURN(w=262), SAYH(w=262), COLOR(w=262), blk('control', 'كرّر دائماً', w=262), blk('control', 'إذا', '&nbsp;', suf='فإن', w=262), sense('هل تلمس', 'الفاكهة', 262)], .6, 4)
PAL_M2 = palette_z([HEAD_FLAG(), MKB(262), CALL(w=262), JUMP(w=262), TURN(w=262), SAYH(w=262), COLOR(w=262), blk('control', 'كرّر دائماً', w=262), blk('control', 'إذا', '&nbsp;', suf='فإن', w=262), sense('هل تلمس', 'الفاكهة', 262)], .54, 3)
T3 = LONG('اضغط «أنشئ بلوكاً خاصاً»، وسمّه «احتفل»، وضع بداخله رقصة من اختيارك. ثم استخدمه في ثلاثة أماكن: عند بداية اللعبة، وعند كل فاكهة، وعند الوصول إلى 10 نقاط.')
EMPTY7 = workspace(stack(blk('event', 'عند الضغط على العلم الأخضر', hat=True, ghost=True, w=212)))
put(3, '3 — اصنع بلوك «احتفل»: المهمة', T + 'الشريحة 3', page2(topbar(3) + editor(T3, PAL_M, EMPTY7, gstage5('0')) + dis, False), False)
dfn_h = stack(DEF(w=212), JUMP(w=212), TURN(w=212), SAYH(w=212, tab=False))
put(4, '3ب — تلميح', T + 'الشريحة 3: تلميح', page2(topbar(3) + editor(T3, PAL_M2, workspace(z(dfn_h, .68)), gstage5('0')) + fcard('hint', 'الرقصة يمكن أن تكون: قفز، ثم استدر، ثم قل شيئاً.') + dis, False), False)
HINT1_BODY = page2(topbar(3) + editor(T3, PAL_M, workspace(z(stack(DEF(w=212, tab=False)), .8)), gstage5('0')) + fcard('hint', 'ابدأ بإنشاء البلوك فقط، ثم فكّر أين تستخدمه.') + dis, False)
HALO = lambda **k: '<div style="display:block;border-radius:12px;box-shadow:0 0 0 7px #FFBE21,0 0 22px 10px rgba(255,190,33,.9)">%s</div>' % CALL(**k)
prog7 = stack(blk("event", "عند الضغط على العلم الأخضر", hat=True, w=212), CALL(w=212), forever(ifb(HIT_FRUIT(), [CALL(tab=False)], None, tab=False), ifb(SC10(), [CALL(tab=False)], None, tab=False), tab=False))
prog7h = stack(blk("event", "عند الضغط على العلم الأخضر", hat=True, w=212), HALO(w=212), forever(ifb(HIT_FRUIT(), [HALO(tab=False)], None, tab=False), ifb(SC10(), [HALO(tab=False)], None, tab=False), tab=False))
ws7 = workspace('<div style="display:flex;gap:12px;align-items:flex-start"><div>%s</div><div>%s</div></div>' % (z(dfn_h, .56), z(prog7h, .5)))
put(5, '3ج — النجاح', T + 'الشريحة 3: النجاح', page2(topbar(3) + editor(T3, PAL_M2, ws7, gstage5('10')) + person_card('sawi_happy', 'يا هوو! كتبتُ الرقصة مرة واحدة، واستخدمتها ثلاث مرات!') + nextbtn(), False), True)
# ---- 4: edit once
T4 = LONG('غيّر رقصة «احتفل» لتضيف «غيّر اللون». ثم شغّل اللعبة: هل تغيّر الاحتفال في الأماكن الثلاثة؟')
dfn2 = stack(DEF(w=212), JUMP(w=212), TURN(w=212), SAYH(w=212), COLOR(w=212, tab=False))
ws8 = lambda d: workspace('<div style="display:flex;gap:12px;align-items:flex-start"><div>%s</div><div>%s</div></div>' % (z(d, .56), z(prog7, .5)))
put(6, '4 — عدّل مرة واحدة: المهمة', T + 'الشريحة 4', page2(topbar(4) + editor(T4, PAL_M2, ws8(dfn_h), gstage5('10')) + dis, False), False)
put(7, '4ب — النجاح', T + 'الشريحة 4: النجاح', page2(topbar(4) + editor(T4, PAL_M2, ws8(dfn2), gstage5('10')) + person_card('salma', 'عدّلناه مرة واحدة فتغيّر في كل مكان! هذه قوة الدوال.') + nextbtn(), False), True)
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
quiz_set(8, '5', 'لماذا نصنع بلوكاً خاصاً؟', ['لنكتب المجموعة مرة واحدة ونستخدمها كثيراً', 'لأن البلوكات العادية لا تعمل', 'لنجعل البرنامج أطول'], 0, 2, 'صحيح!', 'البلوك الخاص يجعل البرنامج أقصر لا أطول.')
quiz_set(11, '6', 'عدّلت البلوك الخاص «احتفل». ماذا يحدث؟', ['يتغير الاحتفال في كل مكان استُخدم فيه', 'يتغير في مكان واحد فقط', 'يتوقف البرنامج'], 0, 1, 'أحسنت!', 'تذكّر تجربة الشريحة السابقة.')
# ---- 7: off-screen
mv = lambda t, rot: ('<div style="flex:1;background:#FFE3F0;border:3px solid #E8559A;border-radius:14px;box-shadow:0 6px 0 #B02F6E;padding:22px 8px;text-align:center;transform:rotate(%sdeg);font:800 24px/1.6 %s;color:#8A1F55">%s</div>') % (rot, HEAD, t)
off7 = panel('<div style="display:flex;align-items:center;gap:12px">%s%s</div>' % (icon('home', ORG, 40), qtitle('نشاط بلا شاشة', 34)) +
             '<p style="margin:0;font:700 24px/1.9 Alexandria,sans-serif;color:%s">اخترعوا في البيت حركة مركبة وأعطوها اسماً، مثل <span style="%s">«تحية الأبطال»</span>. وكلما قال أحد «تحية الأبطال!»، يؤديها الجميع. هذه دالة!</p>' % (INK, 'background:#FFE3F0;border-radius:10px;padding:0 8px') +
             '<div style="display:flex;gap:18px;margin:24px 10px 18px">%s%s%s</div>' % (mv('انحناءة', -2), mv('تصفيقتان', 1.5), mv('رفع اليدين', -1)),
             right=P_RIGHT, left=P_LEFT, top=P_TOP, height=P_BOTTOM - P_TOP)
put(14, '7 — نشاط بلا شاشة: تحية الأبطال', T + 'الشريحة 7', page2(topbar(7) + off7 + at('adam_point', 'آدم', COL_CX, H_KID, flip=True) + nextbtn(), False))
# ---- 8: closing
close57 = close55.replace('لعبتنا تعدّ النقاط!', 'تعلمت كل أدوات المبرمج!').replace('في الدرس القادم نجعل الأسهم والأزرار تتحكم في الأشياء.', 'في الدرس القادم نجمعها كلها في لعبة واحدة.').replace('نجمة الدرس الخامس', 'نجمة الدرس السابع')
put(15, '8 — الختام', T + 'الشريحة 8', gate_page(topbar(8) + close57 + at('sawi_balloons', 'ساوي يحمل بالونات', COL_CX, H_SAWI) +
    bubble('ساوي', 'تعلمت كل أدوات المبرمج! في الدرس القادم نجمعها كلها في لعبة واحدة، لنضيء الساحة بالكامل.', P_TOP, COL_RIGHT, COL_W, 160, '١ من ١', 18) + btns, True))
if __name__ == '__main__' and not globals().get('NOSAVE7'):
    for i, name, title, body, done in SLIDES: save('L57-%02d' % i, name, body)
    save('L57-03b', '3ب — تلميح أول', HINT1_BODY)
    print('saved', len(SLIDES))
