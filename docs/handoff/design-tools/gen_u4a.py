import sys
_u3b = open('/home/claude/tools/gen_u3b.py', encoding='utf-8').read()
exec(_u3b[:_u3b.index('# ================= lesson 3.2')])
for k, (b, p, a) in {'bg_park': ('08f57304f1a8cac4ba59a106dd18f75c', 'backgrounds/bg_park', None), 'bg_cloudy': ('5f6812af8ce2eb0a910c7fb75788a8fe', 'backgrounds/bg_street_cloudy', None),
                     'p_bread': ('d679b7c021772ddb057dae0118667bab', 'props/prop_bread_bag', None), 'p_cheese': ('49160c958fd63df57e2a8fe6117c6992', 'props/prop_cheese_box', None),
                     'p_sandw': ('f6e70f3b244a06c11c70de3f741ad1d3', 'props/prop_sandwiches', None), 'p_balloons': ('5fd3cd3e98568a12e12daf60ecc7cb1f', 'props/prop_balloons', None),
                     'adam_socks': ('c24133676420aa0ddcc91a41ea5105e3', 'characters/adam_socks', 788 / 1447), 'salma': ('3d0b5e6d536f79b0e222ea796f64bfdf', 'characters/salma', None),
                     'sawi_oops': ('18cb8781f5a6653b1f38710169716d89', 'characters/sawi_oops', 492 / 1000)}.items():
    B[k] = b; L[k] = '/home/claude/tasawy-assets/%s.webp' % p
    if a: ASPECT[k] = a
L['salma'] = '/home/claude/scene/assets/salma.webp'
BGP = 'bg_park'
TOTAL = 8
def img(key, x, y, h, extra=''):
    return '<img src="%s" alt="" style="position:absolute;left:%dpx;top:%dpx;height:%dpx;%s">' % (u(key), x, y, h, extra)

# ================= lesson 4.1 =================
S = []
LESSON.update(num='⁦٤-١⁩', title='التعليمات الدقيقة')
T = 'الدرس 4.1 — '
# picnic table top in bg_park is at about y 470, x 910-1210
stack = img('p_bread', 1080, 292, 170) + img('p_cheese', 988, 368, 82, 'transform:rotate(-3deg)')  # positions set by Ahmed on the canvas
S.append(('1 — قصة الافتتاح', T + 'الشريحة 1: قصة الافتتاح', stage(
    shadow(193, 676, 90) + shadow(480, 676, 80) + shadow(760, 680, 90) +
    char('salma', 'سلمى', 1000, 40, 350) + char('adam_celebrate', 'آدم يضحك', 700, 40, 350) + char('sawi_idle', 'ساوي فخور بشطيرته', 420, 44, 320) +
    stack + topbar(1) + scene_bubble('آدم', 'ساوي! لم تفتح الكيس ولا العلبة!', 520, 420, 170, '٥ من ٦', 100, 26) + nextbtn(), BGP, 1)))
def recipe_line(n, t):
    return '<div style="display:flex;align-items:center;gap:12px"><span style="width:34px;height:34px;flex:none;border-radius:50%%;background:%s;display:grid;place-items:center;font:800 17px Alexandria,sans-serif;color:%s">%s</span><span style="font:800 20px Alexandria,sans-serif;color:%s">%s</span></div>' % (GOLD, INK, n, INK, t)
recipe = ('<div style="flex:1.2;background:#FFFBF2;border:3px solid %s;border-radius:24px;padding:16px 20px;display:flex;flex-direction:column;gap:10px;box-shadow:0 6px 0 %s;transform:rotate(-0.8deg)">'
          '<b style="font:800 22px %s;color:%s">وصفة الشطيرة</b>%s%s%s<span style="font:800 20px Alexandria,sans-serif;color:%s;padding-right:46px">…</span></div>') % (
    GOLD, GOLD, HEAD, INK, recipe_line('١', 'افتح كيس الخبز.'), recipe_line('٢', 'أخرج شريحتين.'), recipe_line('٣', 'افتح علبة الجبن.'), MUTED)
S.append(('2 — الشرح: الخوارزمية', T + 'الشريحة 2: الشرح', stage(
    topbar(2) +
    cpanel('<div style="display:flex;gap:18px;align-items:center;height:100%%">'
           '<div style="flex:1;display:flex;flex-direction:column;gap:14px"><span style="align-self:flex-start;background:#EDE6F9;color:%s;border-radius:999px;padding:4px 14px;font:800 16px Alexandria,sans-serif">كلمة جديدة</span>'
           '<h2 style="margin:0;font:800 48px/1.3 %s;color:%s">خوارزمية</h2><p style="margin:0;font:700 21px/1.7 Alexandria,sans-serif;color:%s">خطوات واضحة ومرتّبة، مثل وصفة الطعام.</p></div>%s</div>' % (PUR, HEAD, INK, INK, recipe), height=440) +
    colchar('sawi_point', 'ساوي يشرح', H_SAWI) + colbubble('ساوي', 'أنا كمبيوتر، أنفّذ ما تقولونه بالضبط، لا أكثر ولا أقل.', '١ من ٢') + nextbtn(), BGP, 7, True)))
def card_(t, n=None, st=None):
    if st == 'ok':
        return '<div style="display:flex;align-items:center;gap:10px;background:%s;border:3px solid %s;border-radius:16px;padding:8px 12px;font:800 18px Alexandria,sans-serif;color:%s"><span style="width:30px;height:30px;flex:none;border-radius:50%%;background:%s;color:#fff;display:grid;place-items:center;font-size:15px">%s</span>%s</div>' % (OKBG, OK, OKTX, OK, n, t)
    return '<div style="display:flex;align-items:center;gap:10px;background:#F8F6FC;border:3px dashed #B9AFCB;border-radius:16px;padding:8px 12px;height:30px;font:800 15px Alexandria,sans-serif;color:#B9AFCB"><span style="width:30px;height:30px;flex:none;border-radius:50%%;border:3px dashed #B9AFCB;box-sizing:border-box;display:grid;place-items:center">%s</span></div>' % n
runbtn = '<span style="display:inline-flex;align-items:center;gap:8px;background:%s;color:#fff;border-radius:14px;padding:10px 20px;font:800 18px Alexandria,sans-serif;box-shadow:0 4px 0 %s">%sشغّل</span>' % (OK, OKTX, ic('<path d="M8 5v14l11-7z"></path>', '#fff', 18))
S.append(('3 — نشاط روبوت الشطيرة', T + 'الشريحة 3: نشاط روبوت الشطيرة', stage(
    topbar(3) +
    cpanel('<div style="display:flex;align-items:center;justify-content:space-between">%s%s</div>' % (qtitle('اكتب لساوي خطوات الشطيرة.', 28), runbtn) +
           '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px 12px">%s%s%s%s%s%s</div>' % (
               card_('افتح كيس الخبز.', '١', 'ok'), card_('', '٤'), card_('أخرج شريحتين من الخبز.', '٢', 'ok'), card_('', '٥'), card_('افتح علبة الجبن.', '٣', 'ok'), card_('', '٦')) +
           '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">%s%s%s</div>' % (chip_('قدّم الشطيرة.'), chip_('ضع الجبن على شريحة.'), chip_('ضع الشريحة الثانية فوقها.')), height=440) +
    plate('sawi_curious', 'ساوي ينتظر') + colbubble('ساوي', 'بقيت ثلاث خطوات. ثم اضغط «شغّل»!') + nextbtn(), BGP, 7, True)))
S.append(('4 — اختبار (إجابة صحيحة)', T + 'الشريحة 4: اختبار سريع', stage(
    topbar(4) +
    cpanel(qtitle('لماذا وضع ساوي العلبة المغلقة فوق الكيس المغلق؟', 28) + option('لأننا لم نكتب له كل الخطوات', 'ok') + option('لأنه أراد أن يمزح', letter='٢') + option('لأن ساوي لا يحب الجبن', letter='٣'), height=420) +
    colchar('sawi_celebrate', 'ساوي يحتفل', H_SAWI) + feedcard('ok', 'صحيح!', 'الكمبيوتر ينفّذ ما كتبناه فقط.') + nextbtn(), BGP, 7, True)))
S.append(('5 — اختبار (حاول مرة أخرى)', T + 'الشريحة 5: اختبار سريع', stage(
    topbar(5) +
    cpanel(qtitle('أيّ تعليمة أوضح لساوي؟') + option('«تقدّم خطوتين إلى الأمام»', letter='١') + option('«تحرّك قليلًا»', 'no') + option('«اذهب هناك»', letter='٣'), height=400) +
    plate('sawi_encourage', 'ساوي يشجّع') + feedcard('no', 'جرّب مرة أخرى', 'كم هو «قليلًا»؟ ساوي لن يفهم. التعليمة الواضحة تقول ماذا وكم.') + nextbtn(), BGP, 7, True)))
S.append(('6 — تأمل', T + 'الشريحة 6: تأمل', stage(
    shadow(1060, 676, 80) + char('adam_confident', 'آدم', 160, 40, 350) +
    topbar(6) + reflect('فكّر في شيء تفعله كل يوم، مثل غسل يديك. كم خطوة فيه؟ عدّها في عقلك!', 'لا تكتب الإجابة هنا. فكّر، أو تكلّم مع أسرتك.') + nextbtn(), BGP, 1)))
S.append(('7 — نشاط بلا شاشة', T + 'الشريحة 7: نشاط بلا شاشة', stage(
    topbar(7) +
    offscreen('لعبة: أنا الروبوت', [(1, 'اكتب لأحد والديك تعليمات لرسم بيت.'), (2, 'هو ينفّذها بالحرف، مثل ساوي!'), (3, 'اضحكوا، ثم صحّحوا التعليمات.')],
              'نفّذوا تعليمات طفلكم بالحرف تمامًا، حتى لو كانت النتيجة مضحكة. هذا هو الدرس.') +
    colchar('salma_idea', 'سلمى عندها فكرة', H_KID) + colbubble('سلمى', 'إذا قلت «ارسم مربعًا» ولم تقل أين؟') + nextbtn(), BGP, 7, True)))
S.append(('8 — الختام', T + 'الشريحة 8: الختام', stage(
    topbar(8) + closing('الآن تعرف أنني أحتاج تعليمات دقيقة.', 'حصلت على نجمة الدرس ⁦٤-١⁩', 'sawi_celebrate', 'وفي الدرس القادم نكتشف شيئًا مهمًا: ترتيب الخطوات!', '١ من ١'), BGP, 2)))
S41 = S

# ================= lesson 4.4 =================
S = []
LESSON.update(num='⁦٤-٤⁩', title='أقسّم المشكلة الكبيرة')
T = 'الدرس 4.4 — '
bigsign = ('<div style="position:absolute;left:600px;top:118px;width:300px;box-sizing:border-box;background:#FFFBF2;border:4px solid %s;border-radius:22px;padding:14px 18px;text-align:center;box-shadow:0 8px 0 %s,0 18px 36px rgba(36,15,96,.14)">'
           '<b style="display:block;font:800 30px %s;color:%s">تنظيم النزهة</b><span style="font:700 15px Alexandria,sans-serif;color:%s">مهمة كبيرة جدًا!</span></div>') % (GOLD, GOLD, HEAD, INK, MUTED)
S.append(('1 — قصة الافتتاح', T + 'الشريحة 1: قصة الافتتاح', stage(
    shadow(1094, 676, 80) + shadow(700, 680, 80) + shadow(193, 676, 90) +
    char('adam_confused', 'آدم محتار', 110, 40, 350) + char('salma_thinking', 'سلمى تفكّر', 470, 40, 350) + char('sawi_idle', 'ساوي', 1000, 44, 320) +
    bigsign + topbar(1) + scene_bubble('ساوي', 'عندما أواجه مشكلة كبيرة، أقسّمها إلى مشكلات صغيرة!', 930, 330, 220, '٣ من ٣', 100, 23) + nextbtn(), BGP, 1)))
def node(t, w, c, bg, big=False):
    return '<span style="display:block;width:%dpx;box-sizing:border-box;border:3px solid %s;background:%s;border-radius:16px;padding:%s;text-align:center;font:800 %dpx %s;color:%s">%s</span>' % (
        w, c, bg, '10px 8px' if big else '7px 6px', 24 if big else 17, HEAD, INK, t)
L2 = [(96, 'دعوة الجيران', '#F7A9C4', '#FDE7EF'), (272, 'الزينة', '#9EE0D6', '#E3F6F2'), (448, 'الألعاب', '#B9D7FF', '#E6F0FF'), (624, 'الطعام', GOLD, '#FFF3CF')]
L3 = [(528, 'عصير'), (624, 'فاكهة'), (720, 'شطائر')]
tree = ('<div style="position:relative;height:290px">'
        '<svg width="764" height="290" viewBox="0 0 764 290" style="position:absolute;inset:0" aria-hidden="true" fill="none" stroke-width="3" stroke-linecap="round">'
        '<path d="M382 58v24M96 82H624%s" stroke="#B9AFCB"></path>' % ''.join('M%d 82v22' % x for x, *_ in L2) +
        '<path d="M624 148v26M528 174H720%s" stroke="%s"></path></svg>' % (''.join('M%d 174v22' % x for x, _ in L3), GOLD) +
        '<div style="position:absolute;left:252px;top:0">%s</div>' % node('تنظيم النزهة', 260, PUR, '#EDE6F9', True) +
        ''.join('<div style="position:absolute;left:%dpx;top:104px">%s</div>' % (x - 74, node(t, 148, c, bg)) for x, t, c, bg in L2) +
        ''.join('<div style="position:absolute;left:%dpx;top:196px">%s</div>' % (x - 44, node(t, 88, GOLD, '#fff')) for x, t in L3) + '</div>')
S.append(('2 — الشرح: التقسيم', T + 'الشريحة 2: الشرح', stage(
    topbar(2) + cpanel(qtitle('مهمة كبيرة… مهام صغيرة') + tree, height=440) +
    colchar('sawi_point', 'ساوي يشرح', H_SAWI) + colbubble('ساوي', 'وكل جزء نقسّمه أيضًا: الطعام شطائر وفاكهة وعصير.', '٢ من ٣') + nextbtn(), BGP, 7, True)))
def bin5(title, color, items):
    return ('<div style="flex:1;border:3px dashed %s;border-radius:22px;background:#F8F6FC;padding:10px 10px;display:flex;flex-direction:column;gap:8px;min-height:150px">'
            '<h3 style="margin:0;text-align:center;font:800 19px %s;color:%s">%s</h3><div style="display:flex;flex-direction:column;gap:6px">%s</div></div>') % (color, HEAD, INK, title, items)
S.append(('3 — نشاط تقسيم المهام', T + 'الشريحة 3: نشاط تقسيم المهام', stage(
    topbar(3) +
    cpanel(qtitle('ضع كل مهمة صغيرة تحت مشكلتها الكبيرة.', 26) +
           '<div style="display:flex;gap:10px">%s%s%s</div>' % (bin5('تنظيم النزهة', GOLD, actchip('أصنع الشطائر', 'ok') + actchip('أدعو الجيران', 'ok')),
                                                           bin5('ترتيب الغرفة', '#9EE0D6', actchip('أرتّب السرير', 'ok')),
                                                           bin5('بناء برج مكعبات', '#B9D7FF', actchip('أضع قاعدة ثابتة', 'ok'))) +
           '<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">%s%s%s</div>' % (actchip('أعلّق البالونات'), actchip('أجمع الألعاب'), actchip('أضع المكعبات واحدًا فوق الآخر')), height=440) +
    plate('sawi_curious', 'ساوي يتابع') + colbubble('ساوي', 'لأيّ مشكلة كبيرة تساعد هذه المهمة؟') + nextbtn(), BGP, 7, True)))
S.append(('4 — اختبار (إجابة صحيحة)', T + 'الشريحة 4: اختبار سريع', stage(
    topbar(4) +
    cpanel(qtitle('أيّ مهمة صغيرة تنتمي إلى «بناء برج من المكعبات»؟', 28) + option('أضع قاعدة ثابتة', 'ok') + option('أرتّب السرير', letter='٢') + option('أصنع العصير', letter='٣'), height=420) +
    colchar('sawi_celebrate', 'ساوي يحتفل', H_SAWI) + feedcard('ok', 'أحسنت!', 'البرج يحتاج قاعدة ثابتة أولًا.') + nextbtn(), BGP, 7, True)))
S.append(('5 — اختبار (حاول مرة أخرى)', T + 'الشريحة 5: اختبار سريع', stage(
    topbar(5) +
    cpanel(qtitle('لماذا نقسّم المهمة الكبيرة إلى أجزاء؟') + option('لأن الأجزاء الصغيرة أسهل في التنفيذ', letter='١') + option('لأننا نحب العدّ', 'no') + option('لأن المهمة الكبيرة لا تُحلّ أبدًا', letter='٣'), height=400) +
    plate('sawi_encourage', 'ساوي يشجّع') + feedcard('no', 'جرّب مرة أخرى', 'المهمة الكبيرة يمكن حلّها، لكنها أسهل بكثير إذا قسّمناها.') + nextbtn(), BGP, 7, True)))
S.append(('6 — تأمل', T + 'الشريحة 6: تأمل', stage(
    shadow(1060, 676, 80) + char('salma_thinking', 'سلمى تفكّر', 170, 40, 350) +
    topbar(6) + reflect('هل هناك شيء كبير تريد أن تفعله، مثل ركوب الدراجة؟ كيف تقسّمه إلى خطوات صغيرة؟', 'لا تكتب الإجابة هنا. فكّر، أو تكلّم مع أسرتك.') + nextbtn(), BGP, 1)))
S.append(('7 — نشاط بلا شاشة', T + 'الشريحة 7: نشاط بلا شاشة', stage(
    topbar(7) +
    offscreen('طاولة العشاء', [(1, 'اختر مهمة كبيرة في بيتك، مثل تحضير طاولة العشاء.'), (2, 'اكتب أو ارسم لها خمس خطوات صغيرة.'), (3, 'نفّذها مع أسرتك!')],
              'عندما يشعر طفلكم أن مهمة ما صعبة جدًا، ساعدوه على تقسيمها بسؤال: ما أول خطوة صغيرة؟') +
    colchar('adam_confident', 'آدم', H_KID) + colbubble('آدم', 'خمس خطوات صغيرة، وننتهي!') + nextbtn(), BGP, 7, True)))
S.append(('8 — الختام', T + 'الشريحة 8: الختام', stage(
    topbar(8) + closing('تقسّم المهمة الكبيرة إلى خطوات صغيرة.', 'حصلت على نجمة الدرس ⁦٤-٤⁩', 'sawi_celebrate', 'النزهة جاهزة تقريبًا! وفي الدرس الأخير: يومك كله خوارزمية!', '١ من ١'), BGP, 2)))
S44 = S

import json
for prefix, SS in [('L41', S41), ('L44', S44)]:
    TT = []
    for i, (bt, t, b) in enumerate(SS, 1):
        name = '%s-%02d' % (prefix, i)
        save(name, t, b); TT.append((name, bt))
    json.dump(TT, open('/home/claude/tools/%s_titles.json' % prefix.lower(), 'w', encoding='utf-8'), ensure_ascii=False)
print('ok', len(S41), len(S44))
