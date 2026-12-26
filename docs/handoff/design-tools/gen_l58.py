NOSAVE7 = True
exec(open('/home/claude/tools/gen_l57.py', encoding='utf-8').read())
SLIDES.clear()
LESSON.update(num='⁦٥-٨⁩', title='لعبة قطف النجوم')
T = 'الدرس 5.8 — '
for _k, _p in (('salma_celebrate', 'characters'), ('adam_celebrate', 'characters'), ('prop_star', 'props'), ('prop_board_off', 'props'), ('prop_board_on', 'props'), ('badge_blocks_coder', 'props')):
    L[_k] = '/home/claude/tasawy-assets/%s/%s.webp' % (_p, _k)
ASPECT['adam_celebrate'] = 244 / 507
ASPECT['salma_celebrate'] = 413 / 714
import json as _j
for _k, _v in _j.load(open('/home/claude/tools/l2_blobs.json')).items():
    if _k in ('salma_celebrate', 'adam_celebrate', 'prop_star', 'prop_board_off', 'prop_board_on', 'badge_blocks_coder'): B[_k] = _v
# keyboard-event + motion helpers (same as 5.6)
KEY = lambda t: vbox('%s ▾' % t)
def EV(key, w=290, **k):
    h = blk('event', 'عند ضغط مفتاح', KEY(key), hat=True, w=w, **k)
    return h.replace('display:flex;align-items:center;gap:10px', 'display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px', 1).replace('<span>عند ضغط مفتاح</span>', '<span style="white-space:nowrap">عند ضغط مفتاح</span>')
MOVE = lambda n='10', **k: blk('motion', 'تحرّك', n, suf='خطوات', **k)
FLAGH = lambda w=262, **k: blk('event', 'عند الضغط على العلم الأخضر', hat=True, w=w, **k)
DOWN = lambda **k: blk('motion', 'تحرّك', 'إلى الأسفل', **k)
GOTOP = lambda **k: blk('motion', 'اذهب إلى', vbox('مكان عشوائي في الأعلى').replace('font:800 18px','font:800 15px').replace('padding:0 12px','padding:0 8px'), **k)
TOUCH = lambda: sense('هل تلمس', 'ساوي')
STOPG = lambda **k: blk('control', 'أوقف اللعبة', **k)
def scene58(bg, inner):
    return ('<div dir="rtl" style="width:1280px;height:720px;position:relative;overflow:hidden;font-family:Alexandria,sans-serif;color:#262039;background:#DCEEFC">'
            '<img src="%s" alt="" style="position:absolute;inset:-12px;width:1304px;height:744px;object-fit:cover;filter:blur(0.8px)">%s</div>') % (u(bg), inner)
def board_sign(left, top, h, lit):
    w = round(h * 900 / 638)
    shadow_ = '<div style="position:absolute;left:%dpx;top:%dpx;width:%dpx;height:30px;border-radius:50%%;background:rgba(20,15,40,.38);filter:blur(7px)"></div>' % (left + round(w * .02), top + h - 22, round(w * .96))
    glow_ = '<div style="position:absolute;left:%dpx;top:%dpx;width:%dpx;height:%dpx;border-radius:50%%;background:radial-gradient(circle,rgba(255,214,70,.55),rgba(255,214,70,0) 68%%)"></div>' % (left - round(w * .15), top - round(h * .2), round(w * 1.3), round(h * 1.1)) if lit else ''
    txt = ('<div style="position:absolute;left:%dpx;top:%dpx;width:%dpx;height:%dpx;display:grid;place-items:center;text-align:center;font:800 %dpx/1.25 %s;color:%s;%s">لعبة الساحة الكبرى</div>'
           % (left + round(w * .06), top + round(h * .1), round(w * .88), round(h * .52), round(h * .125), HEAD, '#240F60' if lit else '#8F8D9B', '' if lit else 'opacity:.9'))
    return shadow_ + glow_ + pimg('prop_board_on' if lit else 'prop_board_off', left, top, h) + txt
# ---- game stage 500x300: Sawi catches falling stars
def sstage(score=None, stars=(), sx=210, win=False, lit=False):
    sawi = pimg('sawi_celebrate' if win else 'sawi_idle', sx - 40, 165, 120)
    st = ''.join(pimg('prop_star', x, y, 34) for x, y in stars)
    glow = '<div style="position:absolute;left:%dpx;top:70px;width:300px;height:230px;border-radius:50%%;background:radial-gradient(circle,rgba(255,214,70,.75),rgba(255,214,70,0) 68%%)"></div>' % (sx - 150) if win else ''
    mon = monitor(10, 'النقاط', score) if score is not None else ''
    return ('<div role="img" aria-label="لعبة قطف النجوم: ساوي ونجوم تتساقط" style="position:relative;width:500px;height:300px;flex:none;border-radius:24px;overflow:hidden;border:3px solid #fff;box-shadow:0 0 0 2px %s,0 6px 0 %s">'
            '<img src="%s" alt="" style="position:absolute;inset:0;width:100%%;height:100%%;object-fit:cover;object-position:center bottom">%s%s%s%s</div>') % (BORDER, BORDER, u('bg_l2_stage2_lit'), glow, st, sawi, mon)
# ---- 1: opening
BX, BY, BH = 90, 200, 350
put(1, '1 — قصة الافتتاح: لوحة الساحة مطفأة', T + 'الشريحة 1', scene58('bg_l2_plaza_dark', topbar(1) + board_sign(BX, BY, BH, False) + at('adam', 'آدم', 700, 350) + at('salma', 'سلمى', 920, 350) + at('sawi', 'ساوي', 1135, 320) +
    speech('سلمى', 'هذه آخر لعبة في الساحة! أطفال المدينة ينتظرونها.', 930, 520, '١ من ٣', 24, 96) + nextbtn()))
# ---- 2: the plan
PLAN = [('ساوي يتحرك بالأسهم', 'أحداث', 'event'), ('النجوم تتساقط باستمرار', 'تكرار', 'control'), ('إذا قطف ساوي نجمة', 'شرط', 'sense'),
        ('تزيد النقاط', 'متغير', 'var'), ('يحتفل ساوي ببلوك خاص', 'دالة', 'my'), ('كل شيء بترتيب صحيح', 'تتابع', 'motion')]
def plan_card(t, idea, cat):
    bg, dk, tx = CAT[cat]
    return ('<div style="width:252px;height:168px;box-sizing:border-box;background:#fff;border:3px solid %s;border-radius:20px;box-shadow:0 5px 0 %s;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:16px 10px 14px;text-align:center">'
            '<span style="background:%s;color:%s;border-radius:999px;padding:2px 22px;font:800 24px/1.6 %s;box-shadow:0 3px 0 %s">%s</span>'
            '<span style="font:700 21px/1.5 Alexandria,sans-serif;color:%s">%s</span></div>') % (bg, dk, bg, tx, HEAD, dk, idea, INK, t)
grid_plan = ('<div style="display:flex;flex-direction:column;align-items:center;gap:18px"><span style="background:#EDE6F9;border-radius:999px;padding:4px 26px;font:800 28px/1.6 %s;color:%s">لعبة قطف النجوم</span>'
             '<div style="display:grid;grid-template-columns:repeat(3,252px);gap:18px">%s</div></div>') % (HEAD, DEEP if 'DEEP' in globals() else '#240F60', ''.join(plan_card(*p) for p in PLAN))
put(2, '2 — خطة اللعبة', T + 'الشريحة 2', page2(topbar(2) + cpanel_(grid_plan) + at('sawi_point_editor', 'ساوي يشير إلى الخطة', COL_CX, 285) +
    bubble('ساوي', 'قبل أن نبني، نخطط.', 110, COL_RIGHT, COL_W, 130, '١ من ٦', 22) + nextbtn(), False))
# ---- 3: build 1, movement
PAL3 = palette_z([EV('السهم الأيمن', 262), EV('السهم الأيسر', 262), MOVE('10', w=262), MOVE('-10', w=262)], .7, 14)
T3 = LONG('اجعل ساوي يتحرك يميناً ويساراً بالأسهم.')
EMPTY = workspace(stack(blk('event', 'عند ضغط مفتاح', hat=True, ghost=True, w=212)))
sol3 = '<div style="zoom:.6;display:flex;gap:18px;align-items:flex-start">%s%s</div>' % (stack(EV('السهم الأيمن', 260), MOVE('10', tab=False)), stack(EV('السهم الأيسر', 260), MOVE('-10', tab=False)))
put(3, '3 — البناء 1: الحركة', T + 'الشريحة 3', page2(topbar(3) + editor(T3, PAL3, EMPTY, sstage(None, sx=200)) + dis, False), False)
put(4, '3ب — النجاح', T + 'الشريحة 3: النجاح', page2(topbar(3) + editor(T3, PAL3, workspace(sol3), sstage(None, sx=300)) + person_card('salma', 'ساوي يتحرك بالأسهم!') + nextbtn(), False), True)
# ---- 4: build 2, stars and points
PAL4 = palette_z([FLAGH(340), vset('النقاط', '0', w=340), blk('control', 'كرّر دائماً', w=340), blk('control', 'إذا', '&nbsp;', suf='فإن', w=340), DOWN(w=340), sense('هل تلمس', 'ساوي', 340), vchg('النقاط', '1', w=340), GOTOP(w=372)], .56, 6)
T4 = LONG('النجمة تتساقط من الأعلى باستمرار. إذا لمست ساوي، تزيد النقاط 1 وتعود النجمة إلى الأعلى.')
sol4 = stack(FLAGH(212), vset('النقاط', '0', w=212), forever(DOWN(), ifb(TOUCH(), [vchg('النقاط', '1', tab=False), GOTOP(tab=False)], None, tab=False), tab=False))
put(5, '4 — البناء 2: النجوم والنقاط', T + 'الشريحة 4', page2(topbar(4) + editor(T4, PAL4, workspace(stack(blk('event', 'عند الضغط على العلم الأخضر', hat=True, ghost=True, w=212))), sstage('0', [(200, 24), (360, 80)])) + dis, False), False)
put(6, '4ب — النجاح', T + 'الشريحة 4: النجاح', page2(topbar(4) + editor(T4, PAL4, workspace(z(sol4, .62)), sstage('3', [(210, 50), (360, 120)])) + person_card('sawi_happy', 'النجوم تتساقط، والنقاط تزيد!') + nextbtn(), False), True)
# ---- 5: build 3, celebrate and win
PAL5 = palette_z([FLAGH(340), MKB(262), CALL(w=262), IF_P(), vbox('النقاط ▾') + ' = 10', SAY('فزت!'), STOPG(w=262)], .6, 10)
T5 = LONG('أنشئ بلوك «احتفل»، واجعل ساوي يحتفل ويقول «فزت!» عندما تصل النقاط إلى 10.')
sol5 = '<div style="display:flex;gap:12px;align-items:flex-start"><div>%s</div><div>%s</div></div>' % (
    z(stack(DEF(w=212), JUMP(w=212), TURN(w=212), SAYH(w=212, tab=False)), .52),
    z(stack(FLAGH(212), forever(DOWN(), ifb(vbox('النقاط ▾') + ' = 10', [CALL(tab=False), SAY('فزت!'), STOPG(tab=False)], None, tab=False), tab=False)), .5))
put(7, '5 — البناء 3: الاحتفال والفوز', T + 'الشريحة 5', page2(topbar(5) + editor(T5, PAL5, workspace(stack(blk('event', 'عند الضغط على العلم الأخضر', hat=True, ghost=True, w=212))), sstage('10', [(230, 24)])) + dis, False), False)
put(8, '5ب — النجاح', T + 'الشريحة 5: النجاح', page2(topbar(5) + editor(T5, PAL5, workspace(sol5), sstage('10', [], win=True)) + person_card('adam_celebrate', 'ساوي يحتفل ويقول «فزت!»') + nextbtn(), False), True)
# ---- 6: checklist
ITEMS = ['يتحرك ساوي بالأسهم.', 'النجوم تتساقط.', 'تزيد النقاط عند قطف نجمة.', 'اللعبة تنتهي بالفوز.', 'يوجد بلوك خاص.', 'جرّبها شخص آخر.', 'أضفت لمسة من اختياري (لون، أو صوت، أو سرعة).']
def chk(t, on):
    box = ('<span style="width:34px;height:34px;border-radius:10px;border:3px solid %s;background:%s;display:grid;place-items:center;flex:none">%s</span>') % ('#16A36F' if on else '#B9AFCB', '#E6F7EF' if on else '#fff', icon('check', '#16A36F', 22) if on else '')
    return '<div style="display:flex;align-items:center;gap:14px;font:700 24px/1.5 Alexandria,sans-serif;color:%s">%s<span>%s</span></div>' % (INK, box, t)
lst = '<div style="display:flex;flex-direction:column;gap:14px;align-items:flex-start;padding:0 20px">%s</div>' % ''.join(chk(t, i < 3) for i, t in enumerate(ITEMS))
put(9, '6 — قائمة التحقق', T + 'الشريحة 6', page2(topbar(6) + cpanel_(lst) + at('salma', 'سلمى', COL_CX, 350) + bubble('سلمى', 'إذا أكملت خمسة بنود على الأقل، تحصل على الشارة!', 110, COL_RIGHT, COL_W, 130, '١ من ١', 22) + nextbtn(), False))
# ---- 7: make it yours
T7 = LONG('أضف لمستك الخاصة: غيّر الألوان، أو اجعل النجوم أسرع كلما زادت النقاط، أو أضف حجراً يجب تجنبه.')
PAL7 = palette_z([COLOR(w=262), blk('motion', 'تحرّك', '12', suf='خطوات', w=262), blk('control', 'كرّر دائماً', w=262), IF_P(), sense('هل تلمس', 'الحجر', 262), vchg('النقاط', '1', w=262)], .6, 10)
put(10, '7 — اجعلها لعبتك', T + 'الشريحة 7', page2(topbar(7) + editor(T7, PAL7, workspace(z(sol4, .62)), sstage('3', [(210, 50), (360, 120)])) + nextbtn(), False), False)
# ---- 8: unit closing and badge (same plaza, lit; same layout as the unit-4 closing)
CEL = lambda: at('salma_celebrate', 'سلمى تحتفل', 700, 350) 
put(11, '8 — ختام الوحدة: الساحة مضيئة', T + 'الشريحة 8', scene58('bg_l2_plaza_lit', topbar(8) + board_sign(BX, BY, BH, True) + at('adam_celebrate', 'آدم يحتفل', 700, 350) + at('salma_celebrate', 'سلمى تحتفل', 920, 350) + at('sawi_balloons', 'ساوي يحمل بالونات', 1135, 320) +
    speech('ساوي', 'ساحة الألعاب كلها مضيئة! وأطفال المدينة يلعبون لعبتك!', 1000, 540, '١ من ٣', 24, 96) + nextbtn()))
card = ('<div style="position:absolute;top:110px;left:40px;width:380px;box-sizing:border-box;background:#fff;border-radius:30px;padding:18px 24px;box-shadow:0 8px 0 #DCD1EE,0 24px 50px rgba(36,15,96,.14);display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center">'
        '<img src="%s" alt="شارة مبرمج البلوكات" style="height:190px"><span style="font:700 16px Alexandria,sans-serif;color:#706781">حصلت على شارة</span>'
        '<h2 style="margin:0;font:800 32px %s;color:#240F60">مبرمج البلوكات</h2>'
        '<div style="display:inline-flex;align-items:center;gap:8px;background:#FFF3CF;border:2px solid #FFBE21;color:#240F60;border-radius:999px;padding:7px 16px;font:800 16px Alexandria,sans-serif">'
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#240F60" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 9V3h10v6"></path><rect x="3" y="9" width="18" height="8" rx="2"></rect><path d="M7 14h10v7H7z"></path></svg>اطبع شارتك</div></div>') % (u('badge_blocks_coder'), HEAD)
put(12, '8ب — الشارة', T + 'الشريحة 8: الشارة', scene58('bg_l2_plaza_lit', topbar(8) + card + at('salma_celebrate', 'سلمى تحتفل', 670, 350, feet=40) + at('adam_celebrate', 'آدم يحتفل', 870, 350, feet=40) + at('sawi_balloons', 'ساوي يحمل بالونات', 1110, 320, feet=44) +
    speech('آدم وسلمى', 'مبروك يا مبرمج البلوكات!', 760, 420, '٢ من ٣', 24, 100) + btns.replace('الدرس التالي', 'الوحدة التالية')))
if __name__ == '__main__':
    for i, name, title, body, done in SLIDES: save('L58-%02d' % i, name, body)
    print('saved', len(SLIDES))
