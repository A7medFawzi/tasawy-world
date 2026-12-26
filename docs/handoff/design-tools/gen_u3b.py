import sys
_u3a = open('/home/claude/tools/gen_u3a.py', encoding='utf-8').read()
exec(_u3a[:_u3a.index('\nS = []\n')])
for k, (b, p, a) in {'chest': ('7d538505ce0d4573efa6330575a608ae', 'props/prop_chest_locked', None), 'salma_relieved': ('d8f5b1ac3923e5904c8da4e85bfc9395', 'characters/salma_relieved', 516 / 1412),
                     'p_key': ('c91a5b68b22cc43e026ad8a09af97bc0', 'props/prop_key', None), 'badge_guard': ('eb30e4ae7816cdf197e064f6edeede3c', 'props/badge_guardian', None),
                     'box_open': ('a991426dd329a611b4e41dfce6f9f3f0', 'props/prop_box_open', None), 'salma_thinking': ('348c9f14c9810f3d10b49d727f25e2de', 'characters/salma_thinking', 293 / 720)}.items():
    B[k] = b; L[k] = '/home/claude/tasawy-assets/%s.webp' % p
    if a: ASPECT[k] = a
_l14 = open('/home/claude/tools/gen_l14.py', encoding='utf-8').read()
exec(_l14[_l14.index('def ICON'):_l14.index('def actcard')])
# reflect() and helpers from 3.1 live after the split; pull them in
exec(_u3a[_u3a.index('def reflect('):_u3a.index("S.append(('7 — تأمل'")])
exec(_u3a[_u3a.index('def actchip('):_u3a.index('TREE =')])
TREE = '<path d="M12 22v-6M7 16h10l-5-12z"></path>'
USER = '<circle cx="12" cy="9" r="4"></circle><path d="M5 20c1-4 4-6 7-6s6 2 7 6"></path>'

def chatcard(msgs, w=330, status=None):
    body = ''.join('<div style="align-self:flex-end;max-width:85%%;background:#F3F1F6;border-radius:16px 16px 16px 4px;padding:9px 13px;font:700 16px/1.6 Alexandria,sans-serif;color:%s">%s</div>' % (INK, m) for m in msgs)
    st = ('<div style="display:flex;align-items:center;justify-content:center;gap:6px;background:%s;border-radius:12px;padding:6px 10px;font:800 14px Alexandria,sans-serif;color:%s">%s%s</div>' % (OKBG, OKTX, icon('check', OKTX, 16), status)) if status else ''
    return ('<div style="width:%dpx;box-sizing:border-box;background:#fff;border-radius:22px;overflow:hidden;box-shadow:0 8px 0 %s,0 18px 36px rgba(36,15,96,.14)">'
            '<div style="display:flex;align-items:center;gap:10px;background:#F8F6FC;padding:10px 14px"><span style="width:38px;height:38px;border-radius:50%%;background:#EEEAF3;display:grid;place-items:center">%s</span>'
            '<b style="font:800 16px Alexandria,sans-serif;color:%s">شخص لا أعرفه</b></div><div style="padding:12px 14px;display:flex;flex-direction:column;gap:8px">%s%s</div></div>') % (
        w, BORDER, ic(USER, '#B9AFCB', 22), MUTED, body, st)
def at(x, y, inner):
    return '<div style="position:absolute;left:%dpx;top:%dpx">%s</div>' % (x, y, inner)

# ================= lesson 3.2 =================
S = []
TOTAL = 9
LESSON.update(num='⁦٣-٢⁩', title='معلوماتي الخاصة')
T = 'الدرس 3.2 — '
S.append(('1 — قصة الافتتاح', T + 'الشريحة 1: قصة الافتتاح', stage(
    shadow(1110, 676, 80) + shadow(760, 680, 80) + shadow(320, 676, 110) +
    char('salma_wt', 'سلمى تنظر إلى الرسالة', 120, 40, 350) + char('adam_idle', 'آدم', 440, 40, 350) + char('noor_explain', 'الجدة نور', 870, 44, 380) +
    topbar(1) + at(880, 104, chatcard(['مرحبًا! في أي مدرسة تدرسين؟ وأين تسكنين؟'], 340)) +
    scene_bubble('الجدة نور', 'توقّفا لحظة. هذه معلومات خاصة.', 790, 420, 340, '٣ من ٤', 100, 26) + nextbtn(), BGN, 1.5)))
def listcol(items, ok):
    return ''.join('<li style="display:flex;align-items:center;gap:8px;font:800 17px/1.5 Alexandria,sans-serif;color:%s">%s%s</li>' % (
        INK, ic('<rect x="5" y="11" width="14" height="10" rx="2.5"></rect><path d="M8 11V8a4 4 0 018 0v3"></path>', '#E09A00', 18) if not ok else icon('check', OK, 18), t) for t in items)
def bigbox(img, title, items, ok, bg, bd):
    return ('<div style="flex:1;background:%s;border:3px solid %s;border-radius:24px;padding:12px 14px;display:flex;gap:10px;align-items:center">'
            '<img src="%s" alt="" style="width:120px;flex:none"><div><b style="display:block;margin-bottom:6px;font:800 21px %s;color:%s">%s</b><ul style="list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:3px">%s</ul></div></div>') % (
        bg, bd, u(img), HEAD, INK, title, listcol(items, ok))
S.append(('2 — الشرح: صندوقان', T + 'الشريحة 2: الشرح', stage(
    topbar(2) +
    cpanel(qtitle('كنز في صندوق مقفل') + '<div style="display:flex;gap:12px">%s%s</div>' % (
        bigbox('chest', 'معلومات خاصة', ['الاسم الكامل', 'العنوان', 'المدرسة', 'رقم الهاتف', 'الصور', 'مكاني الآن', 'كلمات السر'], False, '#FFF3CF', GOLD),
        bigbox('box_open', 'يمكن مشاركتها', ['لوني المفضّل', 'لعبتي المفضّلة', 'حيواني المفضّل'], True, OKBG, OK)), height=440) +
    colchar('noor_explain', 'الجدة نور تشرح', H_NOOR) + colbubble('الجدة نور', 'لا نعطي الكنز لأحد على الإنترنت إلا بإذن والدينا.', '١ من ٢') + nextbtn(), BGN, 7, True)))
S.append(('3 — الشرح: القاعدة', T + 'الشريحة 3: القاعدة', stage(
    topbar(3) +
    cpanel('<div style="height:100%%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;text-align:center">'
           '<span style="width:120px;height:120px;border-radius:36px;background:#FFF3CF;display:grid;place-items:center;box-shadow:0 0 0 10px rgba(255,190,33,.22)">%s</span>'
           '<h2 style="margin:0;font:800 40px/1.6 %s;color:%s">إذا لم أكن متأكّدًا،<br>أسأل أهلي أولًا.</h2></div>' % (ic('<path d="M9.5 9a2.5 2.5 0 015 0c0 2-2.5 2-2.5 4M12 17h.01"></path><circle cx="12" cy="12" r="9"></circle>', '#E09A00', 64, 2), HEAD, INK), height=440) +
    colchar('sawi_point', 'ساوي يشرح', H_SAWI) + colbubble('ساوي', 'هذه القاعدة لا تخطئ أبدًا.', '٢ من ٢') + nextbtn(), BGN, 7, True)))
def bin3(img, title, color, items):
    return ('<div style="flex:1;border:3px dashed %s;border-radius:24px;background:#F8F6FC;padding:10px 14px;display:flex;flex-direction:column;gap:8px;min-height:150px">'
            '<div style="display:flex;align-items:center;gap:10px"><img src="%s" alt="" style="height:52px"><h3 style="margin:0;font:800 21px %s;color:%s">%s</h3></div>'
            '<div style="display:flex;flex-wrap:wrap;gap:8px">%s</div></div>') % (color, u(img), HEAD, INK, title, items)
S.append(('4 — نشاط التصنيف', T + 'الشريحة 4: نشاط التصنيف', stage(
    topbar(4) +
    cpanel(qtitle('أشاركه، أم أسأل أهلي أولًا؟', 28) +
           '<div style="display:flex;gap:12px">%s%s</div>' % (bin3('box_open', 'أشاركه بأمان', OK, actchip('لوني المفضّل', 'ok') + actchip('طعامي المفضّل', 'ok')),
                                                         bin3('chest', 'أسأل أهلي أولًا', GOLD, actchip('عنوان بيتي', 'ok') + actchip('اسم مدرستي', 'ok'))) +
           '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">%s%s%s%s</div>' % (actchip('رقم هاتف أمي'), actchip('لعبتي المفضّلة'), actchip('صورتي مع اسمي الكامل'), actchip('حيواني المفضّل')), height=440) +
    plate('sawi_curious', 'ساوي يتابع') + colbubble('ساوي', 'هل يعرف غريب مكاني من هذه المعلومة؟') + nextbtn(), BGN, 7, True)))
S.append(('5 — اختبار (إجابة صحيحة)', T + 'الشريحة 5: اختبار سريع', stage(
    topbar(5) +
    cpanel(qtitle('الشخص الغريب سأل سلمى عن مدرستها. ماذا تفعل؟', 28) + option('لا تخبره، وتخبر أهلها', 'ok') + option('تخبره لأنه لطيف', letter='٢') + option('تخبره باسم المدرسة فقط', letter='٣'), height=420) +
    colchar('sawi_celebrate', 'ساوي يحتفل', H_SAWI) + feedcard('ok', 'صحيح!', 'اسم المدرسة معلومة خاصة، والأهل يجب أن يعرفوا.') + nextbtn(), BGN, 7, True)))
S.append(('6 — اختبار (حاول مرة أخرى)', T + 'الشريحة 6: اختبار سريع', stage(
    topbar(6) +
    cpanel(qtitle('أيّ معلومة يمكن مشاركتها بأمان؟') + option('حيواني المفضّل', letter='١') + option('رقم هاتف أبي', 'no') + option('المكان الذي أنا فيه الآن', letter='٣'), height=400) +
    plate('sawi_encourage', 'ساوي يشجّع') + feedcard('no', 'جرّب مرة أخرى', 'هذه معلومة خاصة. ابحث عن معلومة لا تدلّ على مكانك ولا على أسرتك.') + nextbtn(), BGN, 7, True)))
S.append(('7 — تأمل', T + 'الشريحة 7: تأمل', stage(
    shadow(1050, 672, 80) + char('salma_thinking', 'سلمى تفكّر', 170, 40, 350) +
    topbar(7) + reflect('هل شاركت يومًا معلومة خاصة دون أن تنتبه؟ إن حدث، أخبر أهلك. لن يلومك أحد، بل سيساعدونك.', 'لا تكتب الإجابة هنا. فكّر، أو تكلّم مع أسرتك.') + nextbtn(), BGN, 1.5)))
S.append(('8 — نشاط بلا شاشة', T + 'الشريحة 8: نشاط بلا شاشة', stage(
    topbar(8) +
    offscreen('صندوق كنزي', [(1, 'ارسم صندوق كنز على ورقة.'), (2, 'اكتب بداخله المعلومات الخاصة التي تحميها، وخارجه ما تحب أن تشاركه.'), (3, 'اعرضه على أسرتك.')],
              'راجعوا مع طفلكم ما يظهر عنه في حسابات الأسرة على الإنترنت، مثل الصور.') +
    colchar('adam_confident', 'آدم', H_KID) + colbubble('آدم', 'سأرسم صندوق كنزي!') + nextbtn(), BGN, 7, True)))
S.append(('9 — الختام', T + 'الشريحة 9: الختام', stage(
    topbar(9) + closing2('لن تخبر الغريب بشيء. أنت حارس الكنز!', 'حصلت على نجمة الدرس ⁦٣-٢⁩', 'noor_welcome', 'قرار حكيم. في الدرس القادم نصنع قفلًا قويًا لحساباتنا.', '٢ من ٢', 'الجدة نور', H_NOOR), BGN, 2)))
S32 = S

# ================= lesson 3.3 =================
S = []
TOTAL = 8
LESSON.update(num='⁦٣-٣⁩', title='كلمة السرّ القوية')
T = 'الدرس 3.3 — '
LOCK = '<rect x="5" y="11" width="14" height="10" rx="2.5"></rect><path d="M8 11V8a4 4 0 018 0v3"></path>'
UNLOCK = '<rect x="5" y="11" width="14" height="10" rx="2.5"></rect><path d="M8 11V8a4 4 0 017.5-2"></path>'
pwcard = ('<div style="width:300px;box-sizing:border-box;background:#fff;border-radius:22px;padding:14px 16px;box-shadow:0 8px 0 %s,0 18px 36px rgba(36,15,96,.14);display:flex;flex-direction:column;gap:8px">'
          '<div style="display:flex;align-items:center;gap:8px;font:800 16px Alexandria,sans-serif;color:%s">%sكلمة السرّ للعبتي</div>'
          '<div style="border:3px solid %s;border-radius:14px;padding:8px 12px;font:800 24px %s;color:%s">آدم</div></div>') % (BORDER, MUTED, ic(LOCK, MUTED, 20), NO, HEAD, INK)
S.append(('1 — قصة الافتتاح', T + 'الشريحة 1: قصة الافتتاح', stage(
    shadow(1110, 676, 80) + shadow(320, 676, 110) +
    char('adam_handheld', 'آدم يكتب كلمة السر', 120, 40, 350) + char('noor_welcome', 'الجدة نور', 840, 44, 380) +
    topbar(1) + at(720, 160, pwcard) +
    scene_bubble('الجدة نور', 'وسهلة أيضًا على أي شخص يريد أن يخمّنها يا آدم!', 760, 460, 360, '٢ من ٣', 100, 26) + nextbtn(), BGN, 1.5)))
lockscreen = ('<div style="flex:1;background:#DDF0FB;border:3px solid #7CC3EA;border-radius:26px;padding:16px;display:flex;flex-direction:column;align-items:center;gap:10px">'
              '<span style="width:90px;height:90px;border-radius:26px;background:#fff;display:grid;place-items:center">%s</span>'
              '<div style="display:flex;gap:8px">%s</div><b style="font:800 22px %s;color:%s">كلمة السرّ</b></div>') % (
    ic(LOCK, PUR, 54), ''.join('<span style="width:18px;height:18px;border-radius:50%%;background:%s"></span>' % PUR for _ in range(6)), HEAD, INK)
S.append(('2 — الشرح: مثل مفتاح البيت', T + 'الشريحة 2: الشرح', stage(
    topbar(2) +
    cpanel(qtitle('كلمة السرّ مثل مفتاح البيت') +
           '<div style="display:flex;gap:14px;align-items:stretch"><div style="flex:1;background:#FFF3CF;border:3px solid %s;border-radius:26px;padding:16px;display:flex;flex-direction:column;align-items:center;gap:10px"><img src="%s" alt="مفتاح بيت" style="height:110px"><b style="font:800 22px %s;color:%s">مفتاح البيت</b></div>' % (GOLD, u('p_key'), HEAD, INK) +
           '<span style="align-self:center;font:800 40px %s;color:%s">=</span>%s</div>' % (HEAD, MUTED, lockscreen) +
           '<div style="display:flex;align-items:center;gap:12px;background:%s;border-radius:20px;padding:12px 18px">%s<p style="margin:0;font:800 20px Alexandria,sans-serif;color:%s">نعطيه فقط لوالدينا.</p></div>' % (OKBG, icon('check', OKTX, 26), OKTX), height=440) +
    colchar('sawi_point', 'ساوي يشرح', H_SAWI) + colbubble('ساوي', 'لا نعطي مفتاح البيت لغريب، ولا لصديق في المدرسة.', '١ من ٢') + nextbtn(), BGN, 7, True)))
def trait(t):
    return '<div style="flex:1;display:flex;align-items:center;gap:10px;background:%s;border:3px solid %s;border-radius:18px;padding:12px 14px;font:800 21px Alexandria,sans-serif;color:%s"><span style="width:32px;height:32px;border-radius:50%%;background:%s;display:grid;place-items:center">%s</span>%s</div>' % (OKBG, OK, OKTX, OK, icon('check', '#fff', 18), t)
S.append(('3 — الشرح: كلمة السر القوية', T + 'الشريحة 3: صفات كلمة السر القوية', stage(
    topbar(3) +
    cpanel(qtitle('كلمة السرّ القوية') + '<div style="display:flex;gap:10px">%s%s%s</div>' % (trait('طويلة'), trait('لا يخمّنها أحد'), trait('سرّية')) +
           '<div style="background:#F8F6FC;border-radius:22px;padding:16px 20px;display:flex;flex-direction:column;gap:10px"><span style="font:700 17px Alexandria,sans-serif;color:%s">فكرة جميلة: جملة من كلمات عشوائية مضحكة، مثل:</span>'
           '<b style="font:800 30px/1.5 %s;color:%s">قطّة تأكل موزًا تحت المطر</b>'
           '<span style="align-self:flex-start;display:flex;align-items:center;gap:8px;background:#FDECEC;border:2px solid %s;border-radius:999px;padding:5px 14px;font:800 16px Alexandria,sans-serif;color:#B3261E">%sلا تستخدم هذا المثال نفسه!</span></div>' % (MUTED, HEAD, INK, NO, icon('x', '#B3261E', 16)), height=440) +
    colchar('noor_explain', 'الجدة نور تشرح', H_NOOR) + colbubble('الجدة نور', 'اختاروها دائمًا مع والديكم.', '٣ من ٣') + nextbtn(), BGN, 7, True)))
def bin4(d, title, color, items):
    return ('<div style="flex:1;border:3px dashed %s;border-radius:24px;background:#F8F6FC;padding:10px 14px;display:flex;flex-direction:column;gap:8px;min-height:150px">'
            '<div style="display:flex;align-items:center;gap:10px"><span style="width:46px;height:46px;border-radius:14px;background:%s;display:grid;place-items:center">%s</span><h3 style="margin:0;font:800 21px %s;color:%s">%s</h3></div>'
            '<div style="display:flex;flex-wrap:wrap;gap:8px">%s</div></div>') % (color, color, ic(d, '#fff', 26), HEAD, INK, title, items)
S.append(('4 — نشاط اصنع قفلًا قويًا', T + 'الشريحة 4: نشاط اصنع قفلًا قويًا', stage(
    topbar(4) +
    cpanel(qtitle('أيّ كلمات السرّ قويّة؟', 28) +
           '<div style="display:flex;gap:12px">%s%s</div>' % (bin4(LOCK, 'قفل قوي', OK, actchip('فيل يقفز فوق القمر الأزرق', 'ok')),
                                                         bin4(UNLOCK, 'قفل ضعيف', '#FF8A65', actchip('12345', 'ok') + actchip('آدم', 'ok'))) +
           '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">%s%s%s</div>' % (actchip('تاريخ ميلادي'), actchip('سمكة ترسم بيتًا في الصحراء'), actchip('كلمة السر')), height=440) +
    plate('sawi_curious', 'ساوي يتابع') + colbubble('ساوي', 'هل يخمّنها شخص يعرفك بسهولة؟') + nextbtn(), BGN, 7, True)))
S.append(('5 — اختبار (إجابة صحيحة)', T + 'الشريحة 5: اختبار سريع', stage(
    topbar(5) +
    cpanel(qtitle('لمن يمكنني أن أعطي كلمة السرّ؟') + option('لوالديّ فقط', 'ok') + option('لصديقي المقرّب', letter='٢') + option('لأيّ شخص يطلبها بلطف', letter='٣'), height=400) +
    colchar('sawi_celebrate', 'ساوي يحتفل', H_SAWI) + feedcard('ok', 'صحيح!', 'كلمة السرّ بينك وبين والديك فقط.') + nextbtn(), BGN, 7, True)))
S.append(('6 — اختبار (حاول مرة أخرى)', T + 'الشريحة 6: اختبار سريع', stage(
    topbar(6) +
    cpanel(qtitle('أيّ كلمة سرّ أقوى؟') + option('جملة من أربع كلمات عشوائية', letter='١') + option('اسمي', 'no') + option('12345', letter='٣'), height=400) +
    plate('sawi_encourage', 'ساوي يشجّع') + feedcard('no', 'جرّب مرة أخرى', 'هذه سهلة التخمين. تذكّر مثال القطّة والموز!') + nextbtn(), BGN, 7, True)))
S.append(('7 — نشاط بلا شاشة', T + 'الشريحة 7: نشاط بلا شاشة', stage(
    topbar(7) +
    offscreen('جملة سرّ عائلية', [(1, 'اجلس مع والديك.'), (2, 'اختاروا معًا جملة سرّ عائلية مضحكة.'), (3, 'احفظوها، ولا تكتبوها في أي مكان على الإنترنت.')],
              'كلمات سرّ الطفل مسؤوليتكم. احفظوها في مكان آمن، ولا تستخدموا كلمة السرّ نفسها في أكثر من حساب.') +
    colchar('salma_idea', 'سلمى عندها فكرة', H_KID) + colbubble('سلمى', 'جملتنا ستكون الأكثر ضحكًا!') + nextbtn(), BGN, 7, True)))
TOTAL8 = 8
S.append(('8 — الختام', T + 'الشريحة 8: الختام', stage(
    topbar(8) + closing('الآن قفلك قوي!', 'حصلت على نجمة الدرس ⁦٣-٣⁩', 'sawi_celebrate', 'وفي الدرس القادم: ماذا نفعل مع رسالة الغريب؟', '١ من ١'), BGN, 2)))
S33 = S

# ================= lesson 3.4 =================
S = []
TOTAL = 9
LESSON.update(num='⁦٣-٤⁩', title='الغرباء والرسائل الغريبة')
T = 'الدرس 3.4 — '
S.append(('1 — قصة الافتتاح', T + 'الشريحة 1: قصة الافتتاح', stage(
    shadow(1000, 672, 150) + shadow(560, 680, 80) +
    char('noor_sitting', 'الجدة نور جالسة', 60, 40, 330) + char('salma_wt', 'سلمى تحمل جهازها', 640, 40, 350) +
    topbar(1) + scene_bubble('الجدة نور', 'أنا فخورة بكِ لأنكِ أخبرتني. هذا أذكى شيء فعلتِه!', 40, 470, 130, '٢ من ٣', 100, 26) + nextbtn(), BGN, 1.5)))
def sign(n, d, t, bg, c):
    return ('<div style="flex:1;background:%s;border:3px solid %s;border-radius:26px;padding:16px 10px;display:flex;flex-direction:column;align-items:center;gap:10px;box-shadow:0 5px 0 %s;text-align:center">'
            '<span style="width:30px;height:30px;border-radius:50%%;background:%s;color:#fff;display:grid;place-items:center;font:800 16px Alexandria,sans-serif">%s</span>'
            '<span style="width:92px;height:92px;border-radius:50%%;background:#fff;display:grid;place-items:center">%s</span><b style="font:800 22px/1.5 %s;color:%s">%s</b></div>') % (bg, c, c, c, n, ic(d, c, 52, 2.2), HEAD, INK, t)
HAND = '<path d="M9 11V5.5a1.5 1.5 0 013 0V11M12 10V4a1.5 1.5 0 013 0v7M15 10.5V7a1.5 1.5 0 013 0v7.5c0 4-2.5 6.5-6 6.5s-5-1.5-7-5l-1.5-2.5a1.5 1.5 0 012.5-1.5L9 14"></path>'
NOTAP = '<circle cx="12" cy="12" r="9"></circle><path d="M5.6 5.6l12.8 12.8"></path>'
TELL = '<path d="M4 5h16v11H9l-5 4z"></path><path d="M8 10h8M8 13h5"></path>'
S.append(('2 — الشرح: الخطوات الثلاث', T + 'الشريحة 2: قاعدة الخطوات الثلاث', stage(
    topbar(2) +
    cpanel(qtitle('الخطوات الثلاث') + '<div style="display:flex;gap:12px">%s%s%s</div>' % (
        sign('١', HAND, 'أتوقّف', '#FFF3CF', '#E09A00'), sign('٢', NOTAP, 'لا أردّ ولا أضغط', '#FDECEC', NO), sign('٣', TELL, 'أخبر شخصًا بالغًا أثق به', OKBG, OK)) +
           '<p style="margin:0;font:700 18px/1.6 Alexandria,sans-serif;color:%s;text-align:center">رسالة من شخص لا أعرفه، طلب صداقة غريب، رابط يقول «اضغط هنا»، أو شيء أخافني.</p>' % MUTED, height=440) +
    colchar('noor_explain', 'الجدة نور تشرح', H_NOOR) + colbubble('الجدة نور', 'أخبر أمّي أو أبي، أو شخصًا بالغًا أثق به.', '٣ من ٣') + nextbtn(), BGN, 7, True)))
S.append(('3 — الشرح: لن تُلام', T + 'الشريحة 3: لن تُلام', stage(
    topbar(3) +
    cpanel('<div style="height:100%%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;text-align:center">'
           '<span style="width:120px;height:120px;border-radius:50%%;background:#FDE7EF;display:grid;place-items:center;box-shadow:0 0 0 10px rgba(242,123,168,.18)">%s</span>'
           '<h2 style="margin:0;font:800 40px/1.6 %s;color:%s">لن يلومك أحد<br>إذا أخبرت أهلك.</h2></div>' % (
               sv('<path d="M32 54S10 40 10 24c0-7 5-12 11-12 5 0 8 3 11 7 3-4 6-7 11-7 6 0 11 5 11 12 0 16-22 30-22 30z" fill="#E86A92"></path>', 70), HEAD, INK), height=440) +
    colchar('sawi_point', 'ساوي', H_SAWI) + colbubble('ساوي', 'حتى لو ضغطت على شيء بالخطأ. أهلك موجودون ليساعدوك.', '٢ من ٢') + nextbtn(), BGN, 7, True)))
S.append(('4 — موقف ١ (إجابة صحيحة)', T + 'الشريحة 4: موقف ١', stage(
    topbar(4) +
    cpanel('<div style="display:flex;gap:16px;align-items:flex-start">%s%s</div>' % (chatcard(['أرسل لي صورتك!'], 230), qtitle('شخص لا تعرفه يطلب صورتك. ماذا تفعل؟', 26)) +
           option('أتوقّف، ولا أردّ، وأخبر أهلي', 'ok') + option('أرسل صورتي', letter='٢') + option('أردّ وأسأله من هو', letter='٣'), height=460) +
    colchar('sawi_celebrate', 'ساوي يحتفل', H_SAWI) + feedcard('ok', 'أحسنت!', 'هذه هي الخطوات الثلاث بالضبط.') + nextbtn(), BGN, 7, True)))
linkcard = ('<div style="width:230px;box-sizing:border-box;background:#fff;border-radius:22px;padding:12px 14px;box-shadow:0 8px 0 %s,0 18px 36px rgba(36,15,96,.14);display:flex;flex-direction:column;gap:8px;align-items:center;text-align:center">'
            '<span style="font:800 18px/1.5 Alexandria,sans-serif;color:%s">اضغط هنا لتربح هدية مجانية!</span>'
            '<span style="background:%s;color:#fff;border-radius:12px;padding:6px 16px;font:800 15px Alexandria,sans-serif;opacity:.85">اضغط هنا</span></div>') % (BORDER, INK, ORG)
S.append(('5 — موقف ٢ (حاول مرة أخرى)', T + 'الشريحة 5: موقف ٢', stage(
    topbar(5) +
    cpanel('<div style="display:flex;gap:16px;align-items:flex-start">%s%s</div>' % (linkcard, qtitle('ظهر لك هذا الرابط. ماذا تفعل؟', 26)) +
           option('لا أضغط، وأريه لأحد والديّ', letter='١') + option('أضغط فورًا', 'no') + option('أرسله لأصدقائي', letter='٣'), height=460) +
    plate('sawi_encourage', 'ساوي يشجّع') + feedcard('no', 'جرّب مرة أخرى', 'الروابط الغريبة قد تكون خدعة. لا تضغط، وأرِها لأهلك.') + nextbtn(), BGN, 7, True)))
S.append(('6 — موقف ٣ (إجابة صحيحة)', T + 'الشريحة 6: موقف ٣', stage(
    topbar(6) +
    cpanel(qtitle('رأيت على الشاشة شيئًا أخافك أو أحرجك. ماذا تفعل؟', 28) + option('أخبر شخصًا بالغًا أثق به', 'ok') + option('أخفيه حتى لا أُلام', letter='٢') + option('أشاهده مرّة أخرى', letter='٣'), height=420) +
    colchar('noor_celebrate', 'الجدة نور فخورة', H_NOOR) + feedcard('ok', 'أحسنت!', 'وتذكّر: لن يلومك أحد.') + nextbtn(), BGN, 7, True)))
S.append(('7 — ختام القصة', T + 'الشريحة 7: ختام القصة', stage(
    shadow(1000, 672, 150) + shadow(560, 680, 80) +
    char('noor_sitting', 'الجدة نور جالسة', 60, 40, 330) + char('salma_relieved', 'سلمى مرتاحة', 640, 40, 350) +
    topbar(7) + at(110, 320, chatcard(['مرحبًا! في أي مدرسة تدرسين؟'], 300, 'تمّ حظر المرسل والإبلاغ عنه')) +
    scene_bubble('الجدة نور', 'هذا هو الحارس الحقيقي: من يطلب المساعدة.', 40, 470, 130, '٣ من ٣', 100, 26) + nextbtn(), BGN, 1.5)))
S.append(('8 — نشاط بلا شاشة', T + 'الشريحة 8: نشاط بلا شاشة', stage(
    topbar(8) +
    offscreen('تمرّن على الخطوات الثلاث', [(1, 'اختاروا موقفًا مع أسرتك.'), (2, 'قل الخطوات بصوت عالٍ: أتوقّف، لا أردّ ولا أضغط، أخبر أهلي.'), (3, 'تبادلوا الأدوار.')],
              'اجعلوا الحوار مفتوحًا وآمنًا. كونوا أول من يسمع، دون عقاب ولا غضب، حتى يعود طفلكم إليكم دائمًا.') +
    colchar('adam_confident', 'آدم', H_KID) + colbubble('آدم', 'أتوقّف، لا أردّ، أخبر أهلي!') + nextbtn(), BGN, 7, True)))
S.append(('9 — الختام', T + 'الشريحة 9: الختام', stage(
    topbar(9) + closing('أنت الآن تعرف ماذا تفعل مع الغرباء.', 'حصلت على نجمة الدرس ⁦٣-٤⁩', 'sawi_celebrate', 'وفي الدرس الأخير: وقتنا أمام الشاشة.', '١ من ١'), BGN, 2)))
S34 = S

# ================= lesson 3.5, slide 9: unit closing =================
TOTAL = 9
LESSON.update(num='⁦٣-٥⁩', title='وقتي أمام الشاشة')
S359 = ('9 — ختام الوحدة والشارة', 'الدرس 3.5 — الشريحة 9: ختام الوحدة', stage(
    topbar(9) +
    '<div style="position:absolute;top:%dpx;right:%dpx;left:%dpx;height:%dpx;box-sizing:border-box;background:#fff;border-radius:34px;box-shadow:0 8px 0 %s,0 24px 50px rgba(36,15,96,.14);display:flex;align-items:center;gap:26px;padding:0 36px">' % (P_TOP + 20, P_RIGHT, 120, 420, BORDER) +
    '<img src="%s" alt="شارة حارس الأمان الرقمي" style="height:290px;flex:none">' % u('badge_guard') +
    '<div style="display:flex;flex-direction:column;gap:12px"><span style="font:700 18px Alexandria,sans-serif;color:%s">حصلت على شارة</span>' % MUTED +
    '<h2 style="margin:0;font:800 40px/1.4 %s;color:%s">حارس الأمان الرقمي</h2>' % (HEAD, INK) +
    '<p style="margin:0;font:700 19px/1.7 Alexandria,sans-serif;color:%s">تعرف كيف تسافر الرسائل، وكيف تحمي معلوماتك وكلمات سرّك، وماذا تفعل مع الغرباء، وكيف توازن يومك.</p>' % INK +
    '<div style="display:inline-flex;align-self:flex-start;align-items:center;gap:8px;background:#FFF3CF;border:2px solid %s;color:%s;border-radius:999px;padding:8px 18px;font:800 18px Alexandria,sans-serif">%sاطبع شارتك</div></div></div>' % (GOLD, INK, ICON('print', INK, 22)) +
    colchar('sawi_celebrate', 'ساوي يحتفل', H_SAWI) + colbubble('ساوي', 'والآن، أغلق الشاشة، واخرج لتلعب قليلًا!', '٣ من ٣') +
    '<div style="position:absolute;bottom:30px;left:34px;display:flex;gap:14px">'
    '<button style="background:#fff;color:%s;border:3px solid %s;border-radius:999px;padding:13px 24px;font:800 21px Alexandria,sans-serif;box-shadow:0 6px 0 %s">العودة إلى الخريطة</button>' % (INK, BORDER, BORDER) +
    '<button style="background:%s;color:#fff;border:0;border-radius:999px;padding:16px 28px;font:800 22px Alexandria,sans-serif;box-shadow:0 6px 0 %s">الوحدة التالية</button></div>' % (PUR, INK),
    'bg_noor_eve', 2))

import json
TOT = {'L32': 9, 'L33': 8, 'L34': 9}
for prefix, SS in [('L32', S32), ('L33', S33), ('L34', S34)]:
    TT = []
    for i, (bt, t, b) in enumerate(SS, 1):
        name = '%s-%02d' % (prefix, i)
        save(name, t, b); TT.append((name, bt))
    json.dump(TT, open('/home/claude/tools/%s_titles.json' % prefix.lower(), 'w', encoding='utf-8'), ensure_ascii=False)
save('L35-09', S359[1], S359[2])
print('ok', len(S32), len(S33), len(S34))
