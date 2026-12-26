import sys
NOSAVE2 = True
exec(open('/home/claude/tools/gen_l51s.py', encoding='utf-8').read())
SLIDES.clear()
LESSON.update(num='⁦٥-٢⁩', title='التتابع')
T = 'الدرس 5.2 — '
TOTAL_L = 8

def topbar52(n): return topbar(n)
def fstage(on, sawi_x=40, say=None, bubble_txt=None):
    fk = 'prop_fountain_on' if on else 'prop_fountain_dry'
    fh = 150; fw = round(fh * (900 / (842 if on else 790)))
    f = '<img src="%s" alt="النافورة" style="position:absolute;left:%dpx;bottom:34px;height:%dpx">' % (u(fk), 250 - fw // 2, fh)
    sh = '<div style="position:absolute;left:%dpx;bottom:28px;width:%dpx;height:12px;border-radius:50%%;background:rgba(36,15,96,.2);filter:blur(2px)"></div>' % (250 - fw // 2 + 10, fw - 20)
    sign = ''
    if bubble_txt:
        sign = ('<div dir="rtl" style="position:absolute;left:%dpx;top:20px;background:#fff;border-radius:16px;padding:6px 14px;font:800 16px Alexandria,sans-serif;color:%s;box-shadow:0 3px 0 %s">%s'
                '<span style="position:absolute;bottom:-7px;left:50%%;margin-left:-7px;width:14px;height:14px;background:#fff;transform:rotate(45deg);border-radius:3px"></span></div>') % (250 - 62, INK, BORDER, bubble_txt)
    return ('<div role="img" aria-label="نافورة في ساحة الألعاب" style="position:relative;width:500px;height:300px;flex:none;border-radius:24px;overflow:hidden;border:3px solid #fff;box-shadow:0 0 0 2px %s,0 6px 0 %s">'
            '<img src="%s" alt="" style="position:absolute;inset:0;width:100%%;height:100%%;object-fit:cover;object-position:center bottom">%s%s%s%s</div>') % (
        BORDER, BORDER, u('bg_l2_stage2_lit'), sh, f, sawi_in_stage(sawi_x, say), sign)

WATER = lambda **k: blk('looks', 'رشّ الماء', **k)
SAY = lambda t, **k: blk('looks', 'قل', t, **k)
FLAG_B = lambda **k: blk('event', 'عند الضغط على العلم الأخضر', hat=True, w=212, **k)
PAL52 = palette([blk('event', 'عند الضغط على العلم الأخضر', hat=True, w=262), blk('looks', 'قل', '&nbsp;', w=262), blk('looks', 'رشّ الماء', w=262), blk('control', 'انتظر', '1', w=262, suf='ثانية')])

# 1 — opening story at the dry fountain
def scene_page(inner):
    return ('<div dir="rtl" style="width:1280px;height:720px;position:relative;overflow:hidden;font-family:Alexandria,sans-serif;color:#262039;background:#DCEEFC">'
            '<img src="%s" alt="" style="position:absolute;inset:-12px;width:1304px;height:744px;object-fit:cover;filter:blur(0.8px)">%s</div>') % (u('bg_l2_stage2_lit'), inner)
fountain_big = ('<img src="%s" alt="نافورة جافة في الساحة" style="position:absolute;left:%dpx;bottom:%dpx;height:300px">') % (u('prop_fountain_dry'), 640 - round(300 * 900 / 790 / 2), 110)
sign = ('<div dir="rtl" style="position:absolute;left:545px;top:206px;width:190px;background:#fff;border-radius:20px;padding:10px 16px;text-align:center;font:800 26px/1.4 %s;color:%s;box-shadow:0 5px 0 %s">انتهى العرض!'
        '<span style="position:absolute;bottom:-9px;left:50%%;margin-left:-9px;width:18px;height:18px;background:#fff;transform:rotate(45deg);border-radius:3px"></span></div>') % (HEAD, INK, BORDER)
put(1, '1 — قصة الافتتاح: النافورة تقول «انتهى العرض!»', T + 'الشريحة 1', scene_page(
    topbar(1) + fountain_big + sign + at('sawi', 'ساوي', 320, 320) + at('adam', 'آدم', 1170, 350) + at('salma', 'سلمى', 1000, 350) +
    speech('سلمى', 'النافورة تقول «انتهى العرض» ثم ترش الماء! هذا غريب!', 1030, 480, '١ من ٣') + nextbtn()))

# 2 — explain: two programs side by side
def prog(order, w=250):
    m = {'a': SAY('أهلاً بكم!', tab=True), 'w': WATER(), 'e': SAY('انتهى العرض!', tab=False)}
    return stack(FLAG_B(), *[m[c] for c in order])
def result(on, txt, ok):
    col, bg, ic = ('#16A36F', '#E6F7EF', 'check') if ok else ('#E5534B', '#FDECEC', 'retry')
    return ('<div style="width:310px"><div style="position:relative;width:310px;height:186px;border-radius:20px;overflow:hidden;border:3px solid %s;background:#fff">'
            '<img src="%s" alt="" style="position:absolute;inset:0;width:100%%;height:100%%;object-fit:cover;object-position:center bottom">'
            '<img src="%s" alt="" style="position:absolute;left:105px;bottom:14px;height:110px"></div></div>') % (col, u('bg_l2_stage2_lit'), u('prop_fountain_on' if on else 'prop_fountain_dry'))
two = ('<div style="display:flex;gap:36px;align-items:flex-start;zoom:1">'
       '<div style="display:flex;flex-direction:column;align-items:center;gap:18px">%s%s</div>'
       '<div style="width:3px;height:300px;background:#E3DAF3;border-radius:2px;align-self:center"></div>'
       '<div style="display:flex;flex-direction:column;align-items:center;gap:18px">%s%s</div></div>') % (
    prog('awe'), result(True, '', True), prog('ewa'), result(False, '', False))
put(2, '2 — الشرح: برنامجان بترتيبين مختلفين', T + 'الشريحة 2', page2(topbar(2) + cpanel_(two) + at('sawi_point_editor', 'ساوي يشير إلى البرنامجين', COL_CX, 285) +
    bubble('ساوي', 'في البرمجة، الكمبيوتر ينفذ البلوكات من الأعلى إلى الأسفل، واحداً بعد الآخر. هذا هو التتابع.', P_TOP, COL_RIGHT, COL_W, 160, '١ من ٢', 21) + nextbtn(), False))

# 3 — activity: fix the fountain (3 boards)
T3 = task('رتّب بلوكات النافورة: ترحّب أولاً، ثم ترش الماء، ثم تقول «انتهى العرض!».')
wrong = stack(SAY('انتهى العرض!'), WATER(), SAY('أهلاً بكم!', tab=False))
right = stack(FLAG_B(), SAY('أهلاً بكم!'), WATER(), blk('control', 'انتظر', '2', suf='ثانية'), SAY('انتهى العرض!', tab=False))
put(3, '3 — أصلح النافورة: البلوكات بترتيب خاطئ', T + 'الشريحة 3', page2(topbar(3) + editor(T3, PAL52, workspace(wrong), fstage(False, 360)) + disable_next.fix(nextbtn()), False), False)
put(4, '3ب — أصلح النافورة: النجاح (تضيء النافورة)', T + 'الشريحة 3: النجاح', page2(topbar(3) + editor(T3, PAL52, workspace(right), fstage(True, 360, bubble_txt='انتهى العرض!')) +
    ('<div style="position:absolute;top:504px;left:574px;width:396px;box-sizing:border-box;background:#E6F7EF;border:3px solid #16A36F;border-radius:20px;padding:8px 14px;box-shadow:0 4px 0 #16A36F;display:flex;gap:10px;align-items:center">'
     '<span style="width:46px;height:46px;border-radius:50%%;background:#EDE6F9;overflow:hidden;flex:none;display:block"><img src="%s" alt="سلمى" style="width:46px;height:62px;object-fit:cover;object-position:top"></span>'
     '<b style="font:800 18px/1.5 Alexandria,sans-serif;color:#0E7A55">الآن العرض بالترتيب الصحيح!</b></div>') % u('salma') + nextbtn(), False))

# 5–6 — quizzes
def quiz_set(start, qn, question, labels, ok_i, ok_t, no_t, count):
    Q = qtitle(question, 30)
    def opts(states): return ''.join(option(labels[i], states[i], l) for i, l in enumerate('١٢٣'))
    none = [None, None, None]
    bad = list(none); bad[(ok_i + 1) % 3] = 'no'
    good = list(none); good[ok_i] = 'ok'
    cp = lambda inner: panel(inner, right=P_RIGHT, left=P_LEFT, top=P_TOP, height=380) + replay_btn(380)
    put(start, '%s — اختبار سريع: السؤال' % qn, T + 'السؤال ' + qn, pg7(qn_i(qn), cp(Q + opts(none)) + quiz_sawi(), False), False)
    put(start + 1, '%sب — حاول مرة أخرى' % qn, T + 'حاول مرة أخرى', pg7(qn_i(qn), cp(Q + opts(bad)) + plate('sawi_encourage', 'ساوي يشجّع') + colfb('no', 'جرّب مرة أخرى', no_t), False), False)
    put(start + 2, '%sج — إجابة صحيحة' % qn, T + 'إجابة صحيحة', pg7(qn_i(qn), cp(Q + opts(good)) + at('sawi_celebrate', 'ساوي يحتفل', COL_CX, H_SAWI) + colfb('ok', 'إجابة صحيحة!', ok_t), True))
def qn_i(qn): return {'5': 5, '6': 6}[qn]
quiz_set(5, '5', 'بأي ترتيب ينفذ الكمبيوتر البلوكات؟', ['من الأعلى إلى الأسفل، واحداً بعد الآخر', 'كلها في نفس اللحظة', 'بترتيب عشوائي'], 0, 'أحسنت! هذا هو التتابع.', 'تذكّر النافورة: نفذت البلوكات واحداً بعد الآخر، من الأعلى.', '')
quiz_set(8, '6', 'ما أفضل شيء تفعله قبل بناء برنامج؟', ['أقول خطتي بالكلمات', 'أضع البلوكات عشوائياً وأجرّب', 'أبدأ بأصعب جزء'], 0, 'صحيح! الخطة توفر عليك أخطاء كثيرة.', 'التجربة جيدة، لكن الخطة أولاً تجعل البناء أسرع.', '')

# 7 — off-screen: draw a maze and write the exit plan with arrows
maze = ('<svg width="170" height="130" viewBox="0 0 170 130" aria-hidden="true"><rect x="4" y="4" width="162" height="122" rx="10" fill="none" stroke="#C9BCE6" stroke-width="3"/><path d="M20 20H150V48H44V76H150V104H44" fill="none" stroke="#6D2EC1" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="20" cy="20" r="8" fill="#16A36F"/><circle cx="44" cy="104" r="8" fill="#FFBE21"/></svg>')
arrows = '<span dir="ltr" style="font:800 44px %s;color:%s;letter-spacing:6px">➡ ⬇ ⬅ ⬇ ➡</span>' % (HEAD, INK)
off = panel('<div style="display:flex;align-items:center;gap:12px">%s%s</div>' % (icon('home', ORG, 40), qtitle('نشاط بلا شاشة', 34)) +
            '<p style="margin:0;font:700 25px/1.9 Alexandria,sans-serif;color:%s"><span style="%s">ارسم متاهة على ورقة</span>، واكتب لصديقك أو أخيك خطة الخروج منها بالأسهم. هل يصل بخطتك؟</p>' % (INK, HL) +
            '<div style="display:flex;gap:22px;margin:auto 0;padding:0 10px"><div style="flex:1;background:#FFF9E6;border:3px solid #F2C94C;border-radius:14px;box-shadow:0 6px 0 #E0B73E;padding:26px 10px;display:grid;place-items:center;transform:rotate(-1.5deg)">%s</div>'
            '<div style="flex:1;background:#FFF9E6;border:3px solid #F2C94C;border-radius:14px;box-shadow:0 6px 0 #E0B73E;padding:26px 10px;display:grid;place-items:center;transform:rotate(1deg)">%s</div></div>' % (maze, arrows),
            right=P_RIGHT, left=P_LEFT, top=P_TOP, height=P_BOTTOM - P_TOP)
put(11, '7 — نشاط بلا شاشة', T + 'الشريحة 7', page2(topbar(7) + off + at('adam_point', 'آدم', COL_CX, H_KID, flip=True) + nextbtn(), False))

# 8 — closing
close52 = close.replace('كتبت أول برنامج حقيقي!', 'أضأنا النافورة والممرات!').replace('وفي الدرس القادم نكتشف لماذا ترتيب البلوكات مهم جداً.', 'هل هناك طريقة أذكى؟ نكتشفها في الدرس القادم.').replace('نجمة الدرس الأول', 'نجمة الدرس الثاني')
put(12, '8 — الختام', T + 'الشريحة 8', gate_page(topbar(8) + close52 + at('sawi_balloons', 'ساوي يحمل بالونات', COL_CX, H_SAWI) +
    bubble('ساوي', 'أضأنا النافورة والممرات! لكن بعض الألعاب تحتاج أن نكرر الأوامر كثيراً. هل هناك طريقة أذكى؟ نكتشفها في الدرس القادم.', P_TOP, COL_RIGHT, COL_W, 160, '١ من ١', 17) + btns, True))

if __name__ == '__main__' and not globals().get('NOSAVE3'):
    for i, name, title, body, done in SLIDES:
        save('L52-%02d' % i, name, body)
    print('saved', len(SLIDES))
