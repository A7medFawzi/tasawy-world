import sys
NOSAVE = True
exec(open('/home/claude/tools/gen_l51v2.py', encoding='utf-8').read())
BL.update({'bg_l2_gate_dark': 'ee4cdaa14063f2e212b4b8311fc15996', 'bg_l2_gate_lit': 'f205df157389e15cda9c3b1b62d4110c'})
for k in ('bg_l2_gate_dark', 'bg_l2_gate_lit'):
    B[k] = BL[k]; L[k] = '/home/claude/tasawy-assets/backgrounds/%s.webp' % k
for _k, _v in {'sawi_hold_block': 'c70dcb6c88382add30aedb7661ff8dae', 'sawi_point_editor': 'ecf8245286197ee08b26ff4ab576d0d8', 'sawi_think_screen': '219f7a1b3a29b48523c4efcb9c551142'}.items():
    B[_k] = _v; L[_k] = '/home/claude/tasawy-assets/characters/%s.webp' % _k
ASPECT.update({'sawi_hold_block': 488 / 900, 'sawi_point_editor': 598 / 900, 'sawi_think_screen': 476 / 900, 'sawi': 331 / 495, 'salma': 466 / 664, 'adam': 244 / 502, 'sawi_celebrate': 373 / 495, 'salma_idea': 318 / 720, 'sawi_balloons': 1051 / 1444, 'sawi_point': 362 / 496})
P_TOP, P_BOTTOM, P_RIGHT, P_LEFT = 110, 590, 404, 40
SLIDES = []
def put(i, name, title, body, done=True): SLIDES.append((i, name, title, body, done))

def gate_page(inner, lit=False):
    return ('<div dir="rtl" style="width:1280px;height:720px;position:relative;overflow:hidden;font-family:Alexandria,sans-serif;color:#262039;background:#F8F6FC">'
            '<img src="%s" alt="" style="position:absolute;inset:-12px;width:1304px;height:744px;object-fit:cover;filter:blur(0.8px)">%s</div>') % (u('bg_l2_celebrate' if lit else 'bg_l2_gate_dark'), inner)
def at(key, alt, cx, h, feet=30, flip=False):
    w = ASPECT[key] * h; right = int(1280 - (cx + w / 2))
    return shadow(cx, 690 - feet + 2, int(w * 0.42)) + char(key, alt, right, feet, h, flip)
def replay_btn(ph=380):
    return ('<button style="position:absolute;top:%dpx;left:%dpx;background:%s;color:%s;border:0;border-radius:999px;padding:8px 18px 8px 14px;font:700 16px Alexandria,sans-serif;display:flex;gap:8px;align-items:center;box-shadow:0 4px 0 #c45700">%sاسمع مرة أخرى</button>'
            % (P_TOP + ph - 18, P_LEFT + 24, ORG, INK, icon('speaker', INK, 20)))
def quiz_sawi():
    return at('sawi_point_editor', 'ساوي يشير إلى السؤال', COL_CX, 320)

def speech(who, text, cx, width, count=None, size=26, top=96):
    left = max(20, min(1280 - 20 - width, cx - width // 2)); right = 1280 - (left + width)
    tail = max(24, min(width - 64, (left + width) - cx - 20))
    return bubble(who, text, top, right, width, tail, count, size)
def colfb(kind, title, text):
    c = {'ok': ('#E6F7EF', '#16A36F', '#0E7A55', 'check'), 'no': ('#FDECEC', '#E5534B', '#B3261E', 'retry')}[kind]
    return ('<div style="position:absolute;top:%dpx;right:%dpx;width:%dpx;box-sizing:border-box;background:%s;border:3px solid %s;border-radius:26px;padding:16px 20px;box-shadow:0 5px 0 %s">'
            '<div style="display:flex;align-items:center;gap:10px;margin-bottom:6px"><span style="width:38px;height:38px;border-radius:50%%;background:%s;display:grid;place-items:center">%s</span><b style="font:800 22px %s;color:%s">%s</b></div>'
            '<p style="margin:0;font:700 20px/1.7 Alexandria,sans-serif;color:%s">%s</p></div>') % (P_TOP, COL_RIGHT, COL_W, c[0], c[1], c[1], c[1], icon(c[3], '#fff', 22), HEAD, c[2], title, c[2], text)

# 1 opening story: dark city gate
put(1, '1 — قصة الافتتاح (المدينة مظلمة عند البوّابة)', T + 'الشريحة 1: قصة الافتتاح', gate_page(
    at('sawi', 'ساوي', 300, 320) + at('salma', 'سلمى', 640, 350) + at('adam', 'آدم', 980, 350) + topbar(1) +
    speech('آدم', 'واو! مدينة كاملة من البلوكات! لكن لماذا هي مظلمة؟', 980, 470, '١ من ٤') + nextbtn()))

# 2 explain: what is a program (two states)
BIG = lambda g: '<div style="zoom:1.55">%s</div>' % stack(blk('event', 'عند الضغط على العلم الأخضر', hat=True, w=226, glow=g), blk('motion', 'تحرّك', '10', suf='خطوات'), blk('looks', 'قل', 'مرحباً!', tab=False))
def explain(n, inner_ctr, say, count, who='ساوي', pose='sawi_hold_block', alt='ساوي يحمل بلوكاً'):
    return page2(topbar(n) + cpanel_(inner_ctr) + at(pose, alt, COL_CX, H_SAWI) + bubble(who, say, P_TOP, COL_RIGHT, COL_W, 160, count, 21) + nextbtn(), False)
def cpanel_(inner): return panel('<div style="flex:1;display:flex;align-items:center;justify-content:center">%s</div>' % inner, right=P_RIGHT, left=P_LEFT, top=P_TOP, height=P_BOTTOM - P_TOP)
put(2, '2 — الشرح: ما هو البرنامج؟', T + 'الشريحة 2: ما هو البرنامج', explain(2, BIG(False), 'البرنامج خطوات للكمبيوتر، مثل الخوارزمية التي تعلمتها.', '١ من ٤'))
put(3, '2ب — الشرح: نبدأ ببلوك أصفر', T + 'الشريحة 2: البلوك الأصفر', explain(2, BIG(True), 'ونبدأ دائماً ببلوك أصفر: «عند الضغط على العلم الأخضر».', '٣ من ٤', pose='sawi_point_editor', alt='ساوي يشير إلى البلوك الأصفر'))

# 3 explain: how to use the editor (miniature of the real editor, narrator)
MINI = ('<div style="zoom:.8;display:flex;gap:14px;width:976px;height:470px;direction:rtl;align-items:stretch">'
        '<div style="display:flex;width:236px;flex:none">%s</div>'
        '<div style="display:flex;width:316px;flex:none">%s</div>'
        '<div style="width:380px;flex:none;display:flex;flex-direction:column;justify-content:center;gap:12px"><div style="zoom:.74">%s</div><div style="zoom:.74">%s</div></div></div>') % (
    PAL5, workspace(stack(HAT(), blk('motion', 'تحرّك', '10', suf='خطوات'), blk('looks', 'قل', 'مرحباً!', tab=False))), stage_box(390), runbar())
put(4, '3 — الشرح: كيف نستخدم المحرر', T + 'الشريحة 3: المحرر', page2(topbar(3) + cpanel_(MINI) + at('sawi_point_editor', 'ساوي يشير إلى المحرر', COL_CX, 285) +
    bubble('الراوي', 'اسحب البلوك من القائمة إلى مساحة البناء، وألصقه تحت البلوك الذي قبله حتى تسمع صوت «تك».', P_TOP, COL_RIGHT, COL_W, 160, '١ من ٢', 21) + nextbtn(), False))

# 6 free play (Next always available)
T6 = task('جرّب! غيّر الأرقام والكلمات، ولاحظ ماذا يحدث.')
adam_card = ('<div style="position:absolute;top:490px;left:574px;width:396px;box-sizing:border-box;background:#fff;border:3px solid %s;border-radius:20px;padding:8px 14px;box-shadow:0 4px 0 %s;display:flex;gap:10px;align-items:center">'
             '<span style="width:46px;height:46px;border-radius:50%%;background:#EDE6F9;overflow:hidden;flex:none;display:block"><img src="%s" alt="آدم" style="width:46px;height:60px;object-fit:cover;object-position:top"></span>'
             '<b style="font:800 18px/1.5 Alexandria,sans-serif;color:%s">ماذا لو جعلته يتحرك 10 خطوات فقط؟ أو 300؟ جرّب!</b></div>') % (BORDER, BORDER, u('adam_idle'), INK)
put(5, '6 — تجربة حرة (بلا شرط نجاح، التالي متاح)', T + 'الشريحة 6: تجربة حرة', page2(topbar(6) + editor(T6, PAL5, workspace(stack(HAT(), blk('motion', 'تحرّك', '300', suf='خطوات'), blk('looks', 'قل', 'وصلت!', tab=False))), stage_box(250)) + adam_card + nextbtn(), False))

# 7 quick quiz (question, try again, correct)
Q = qtitle('ما أول بلوك نضعه في البرنامج عادة؟', 30)
def opts(a=None, b=None, c=None):
    return (option('عند الضغط على العلم الأخضر', a, '١') + option('قل مرحباً', b, '٢') + option('تحرّك 10 خطوات', c, '٣'))
def quiz(inner_col, state_opts, plate_html=None):
    return page2(topbar(7) + cpanel_q(Q + state_opts) + inner_col + nextbtn_state[0], False)
def cpanel_q(inner): return panel(inner, right=P_RIGHT, left=P_LEFT, top=P_TOP, height=380) + replay_btn(380)
dis = disable_next.fix(nextbtn())
pg7 = lambda n, inner, enabled: page2(topbar(n) + inner + (nextbtn() if enabled else dis), False)
put(6, '7 — اختبار سريع (السؤال)', T + 'الشريحة 7: اختبار سريع', pg7(7, cpanel_q(Q + opts()) + quiz_sawi(), False), False)
put(7, '7ب — اختبار سريع (حاول مرة أخرى)', T + 'الشريحة 7: حاول مرة أخرى', pg7(7, cpanel_q(Q + opts(None, 'no', None)) + plate('sawi_encourage', 'ساوي يشجّع') +
    colfb('no', 'جرّب مرة أخرى', 'هذا البلوك ينفذ أمراً، لكن البرنامج يحتاج أولاً أن يعرف متى يبدأ.'), False), False)
put(8, '7ج — اختبار سريع (إجابة صحيحة)', T + 'الشريحة 7: إجابة صحيحة', pg7(7, cpanel_q(Q + opts('ok', None, None)) + at('sawi_celebrate', 'ساوي يحتفل', COL_CX, H_SAWI) +
    colfb('ok', 'إجابة صحيحة!', 'صحيح! هذا البلوك يخبر البرنامج متى يبدأ.'), True))

# 8 off-screen activity
def paper(t, rot): return ('<div style="flex:1;background:#FFF9E6;border:3px solid #F2C94C;border-radius:14px;box-shadow:0 6px 0 #E0B73E;padding:46px 10px;text-align:center;transform:rotate(%sdeg);font:800 38px/1.4 %s;color:%s">%s</div>') % (rot, HEAD, INK, t)
off = panel('<div style="display:flex;align-items:center;gap:12px">%s%s</div>' % (icon('home', ORG, 40), qtitle('نشاط بلا شاشة', 34)) +
            '<p style="margin:0;font:700 25px/1.9 Alexandria,sans-serif;color:%s"><span style="%s">اكتب ثلاثة أوامر على ثلاث ورقات</span>، مثل: قف، صفّق، قل مرحباً. رتّبها، ثم دع أحد أفراد أسرتك ينفذها مثل الروبوت عندما تقول «ابدأ!».</p>' % (INK, HL) +
            '<div style="display:flex;gap:22px;margin:auto 0;padding:0 10px">%s%s%s</div>' % (paper('قف', -2), paper('صفّق', 1.5), paper('قل مرحباً', -1)),
            right=P_RIGHT, left=P_LEFT, top=P_TOP, height=P_BOTTOM - P_TOP)
put(9, '8 — نشاط بلا شاشة', T + 'الشريحة 8: نشاط بلا شاشة', page2(topbar(8) + off + at('salma_idea', 'سلمى', COL_CX, H_KID) + nextbtn(), False))

# 9 closing: city lights up
star = ('<div style="width:152px;height:152px;border-radius:50%%;background:#FFF3CF;display:grid;place-items:center">'
        '<svg width="96" height="96" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z" fill="%s" stroke="#E09A00" stroke-width="1" stroke-linejoin="round"></path></svg></div>') % GOLD
close = ('<div style="position:absolute;top:130px;right:%dpx;left:%dpx;height:420px;box-sizing:border-box;background:#fff;border-radius:44px;box-shadow:0 8px 0 %s;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;padding:0 40px">%s'
         '<div style="font:800 46px/1.3 %s;color:%s">كتبت أول برنامج حقيقي!</div>'
         '<div style="font:700 25px/1.6 Alexandria,sans-serif;color:%s">وفي الدرس القادم نكتشف لماذا ترتيب البلوكات مهم جداً.</div>'
         '<div style="background:#FFF3CF;border-radius:999px;padding:9px 28px;font:800 22px Alexandria,sans-serif;color:%s">حصلت على نجمة الدرس الأول</div></div>') % (P_RIGHT, P_LEFT, BORDER, star, HEAD, INK, MUTED, INK)
btns = ('<div style="position:absolute;bottom:30px;left:34px;display:flex;gap:14px;align-items:center">'
        '<button style="background:%s;color:#fff;border:0;border-radius:999px;padding:18px 36px;font:800 24px Alexandria,sans-serif;box-shadow:0 7px 0 %s">الدرس التالي</button>'
        '<button style="background:#fff;color:%s;border:3px solid %s;border-radius:999px;padding:15px 32px;font:800 24px Alexandria,sans-serif;box-shadow:0 5px 0 %s">العودة إلى الخريطة</button></div>') % (PUR, INK, INK, BORDER, BORDER)
put(10, '9 — الختام (تضيء المدينة)', T + 'الشريحة 9: الختام', gate_page(topbar(9) + close + at('sawi_balloons', 'ساوي يحمل بالونات', COL_CX, H_SAWI) +
    bubble('ساوي', 'كتبت أول برنامج حقيقي! وفي الدرس القادم نكتشف لماذا ترتيب البلوكات مهم جداً.', P_TOP, COL_RIGHT, COL_W, 160, '١ من ١', 21) + btns, True))

if __name__ == '__main__' and not globals().get('NOSAVE2'):
    for i, name, title, body, done in SLIDES:
        save('L51-S%02d' % i, name, body)
    print('saved', len(SLIDES))
