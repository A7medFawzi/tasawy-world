import sys
_u4a = open('/home/claude/tools/gen_u4a.py', encoding='utf-8').read()
exec(_u4a[:_u4a.index('# ================= lesson 4.1')])
for k, (b, p, a) in {'p_coat': ('46b6df05c55a63a40edf2c3ddd614343', 'props/prop_coat', None), 'p_bug': ('702c9409034e72043529fdcbdd1398be', 'props/prop_bug', None),
                     'adam_cold': ('a73bfb631f74d3ca08770f39094c42c9', 'characters/adam_cold', 485 / 1408), 'badge_steps': ('ca4c2682b36a9a08053a487e9cb9a355', 'props/badge_steps', None),
                     'p_sock': ('fc4424f39c61eae043f36222fa7178ec', 'props/prop_sock', None), 'p_shoe': ('63d96c1efd93f9f45fcbaa1c42e1f77d', 'props/prop_shoe', None),
                     'sawi_av': ('4ed771c90dc9a901934750b7e4a1978a', 'characters/sawi_avatar', None), 'badge_exp': ('631be1795da60beac477e231d6e0ab79', 'props/badge_explorer', None)}.items():
    B[k] = b; L[k] = '/home/claude/tasawy-assets/%s.webp' % p
    if a: ASPECT[k] = a

_lg = open('/home/claude/tools/gen_login.py', encoding='utf-8').read()
exec(_lg[_lg.index('AV = {'):_lg.index('def backbtn')])
ARW = {'up': 'M12 19V5M6 11l6-6 6 6', 'down': 'M12 5v14M6 13l6 6 6-6', 'right': 'M5 12h14M13 6l6 6-6 6', 'left': 'M19 12H5M11 6l-6 6 6 6'}
def arrowkey(d, st=None, s=46):
    bd, bg, c = {'bad': (NO, '#FDECEC', '#B3261E'), 'fix': (OK, OKBG, OKTX), 'ghost': ('#DCD1EE', '#F8F6FC', '#B9AFCB')}.get(st, (PUR, '#fff', PUR))
    return '<span style="width:%dpx;height:%dpx;flex:none;box-sizing:border-box;border-radius:12px;background:%s;border:3px solid %s;display:grid;place-items:center">%s</span>' % (s, s, bg, bd, ic('<path d="%s"></path>' % ARW[d], c, s * 0.55, 2.8))
STAR_SVG = sv('<path d="M32 8l7 15 16 2-12 11 3 16-14-8-14 8 3-16L9 25l16-2z" fill="#FFBE21" stroke="#E09A00" stroke-width="3" stroke-linejoin="round"></path>', 40)
TREE_SVG = sv('<rect x="28" y="38" width="8" height="18" rx="2" fill="#A0673A"></rect><circle cx="32" cy="26" r="17" fill="#4CB36B"></circle>', 44)
DOOR_SVG = sv('<rect x="16" y="8" width="32" height="50" rx="4" fill="#C98A4B" stroke="#8A5A2B" stroke-width="3"></rect><circle cx="40" cy="34" r="3" fill="#FFBE21"></circle>', 42)
def grid(sawi, star, extra=None, path=None, cell=62, bad_at=None):
    """5x5 grid; coordinates (col,row) with col 0 at the visual left."""
    extra = extra or {}
    g = ''
    for r in range(5):
        for c in range(5):
            inner = ''
            if (c, r) == sawi: inner = '<img src="%s" alt="ساوي" style="width:%dpx">' % (u('sawi_av'), cell - 8)
            elif (c, r) == star: inner = STAR_SVG
            elif (c, r) in extra: inner = extra[(c, r)]
            onpath = path and (c, r) in path and (c, r) not in (sawi, star)
            bg = '#FFF3CF' if onpath else ('#FDECEC' if bad_at == (c, r) else ('#fff' if (r + c) % 2 == 0 else '#F8F6FC'))
            g += '<span style="width:%dpx;height:%dpx;border-radius:10px;background:%s;display:grid;place-items:center;%s">%s</span>' % (
                cell, cell, bg, 'outline:3px dashed %s;outline-offset:-3px' % NO if bad_at == (c, r) else '', inner)
    return '<div style="direction:ltr;display:grid;grid-template-columns:repeat(5,%dpx);gap:5px;background:#E3F6F2;border-radius:18px;padding:8px">%s</div>' % (cell, g)
def arrowbar(dirs, states=None, extra=''):
    states = states or {}
    return '<div style="direction:ltr;display:flex;align-items:center;gap:6px;flex-wrap:wrap;background:#F8F6FC;border-radius:16px;padding:8px 10px;min-height:50px">%s%s</div>' % (''.join(arrowkey(d, states.get(i), 40) for i, d in enumerate(dirs)), extra)
def runbtn_(t='شغّل'):
    return '<span style="display:inline-flex;align-items:center;gap:8px;background:%s;color:#fff;border-radius:14px;padding:10px 18px;font:800 18px Alexandria,sans-serif;box-shadow:0 4px 0 %s">%s%s</span>' % (OK, OKTX, ic('<path d="M8 5v14l11-7z"></path>', '#fff', 18), t)

# ================= lesson 4.2 =================
S = []
TOTAL = 8
LESSON.update(num='⁦٤-٢⁩', title='الترتيب مهم')
T = 'الدرس 4.2 — '
S.append(('1 — قصة الافتتاح', T + 'الشريحة 1: قصة الافتتاح', stage(
    shadow(1094, 676, 80) + shadow(700, 680, 80) + shadow(193, 676, 90) +
    char('salma_celebrate', 'سلمى تضحك', 110, 40, 350) + char('adam_socks', 'آدم يلبس الشراب بعد الحذاء', 470, 40, 330) + char('sawi_idle', 'ساوي', 1000, 44, 320) +
    topbar(1) + scene_bubble('ساوي', 'الخطوات صحيحة، لكن الترتيب خطأ. والترتيب مهمّ جدًا!', 720, 420, 340, '٣ من ٣', 100, 25) + nextbtn(), BGP, 1)))
def seqrow(a, b, ok):
    mark = '<span style="width:46px;height:46px;flex:none;border-radius:50%%;background:%s;display:grid;place-items:center">%s</span>' % (OK if ok else NO, icon('check' if ok else 'x', '#fff', 26))
    num = lambda n: '<span style="width:28px;height:28px;border-radius:50%%;background:%s;display:grid;place-items:center;font:800 15px Alexandria,sans-serif;color:%s">%s</span>' % (GOLD, INK, n)
    tile = lambda k, n: '<div style="width:150px;height:118px;box-sizing:border-box;background:#fff;border:3px solid %s;border-radius:20px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px">%s<img src="%s" alt="" style="height:70px"></div>' % (BORDER, num(n), u(k))
    return ('<div style="display:flex;align-items:center;gap:14px;background:%s;border:3px solid %s;border-radius:24px;padding:10px 16px">%s%s%s<span style="flex:1"></span>%s</div>') % (
        OKBG if ok else '#FDECEC', OK if ok else NO, tile(a, '١'), icon('arrow', '#B9AFCB', 30), tile(b, '٢'), mark)
S.append(('2 — الشرح: التتابع', T + 'الشريحة 2: الشرح', stage(
    topbar(2) + cpanel(qtitle('نفس الخطوات… بترتيب مختلف') + seqrow('p_sock', 'p_shoe', True) + seqrow('p_shoe', 'p_sock', False), height=440) +
    colchar('sawi_point', 'ساوي يشرح', H_SAWI) + colbubble('ساوي', 'ترتيب الخطوات اسمه التتابع، وهو من أهم أسرار البرمجة.', '٢ من ٢') + nextbtn(), BGP, 7, True)))
pad = '<div style="display:grid;grid-template-columns:repeat(3,48px);gap:6px;direction:ltr"><span></span>%s<span></span>%s%s%s</div>' % (arrowkey('up', None, 48), arrowkey('left', None, 48), arrowkey('down', None, 48), arrowkey('right', None, 48))
S.append(('3 — الشرح: كيف نوجّه ساوي', T + 'الشريحة 3: كيف نوجّه ساوي', stage(
    topbar(3) +
    cpanel('<div style="display:flex;gap:22px;align-items:center;height:100%%">%s<div style="flex:1;display:flex;flex-direction:column;gap:14px">%s'
           '<span style="font:700 17px Alexandria,sans-serif;color:%s">الأوامر بالترتيب:</span>%s%s<div>%s</div></div></div>' % (
               grid((0, 4), (2, 4), path=[(1, 4)], cell=58), qtitle('ساعد ساوي ليصل إلى النجمة', 26), MUTED, arrowbar(['right', 'right']), pad, runbtn_()), height=440) +
    plate('sawi_curious', 'ساوي ينتظر') + colbubble('ساوي', 'اضغط الأسهم بالترتيب، ثم «شغّل». أمشي خطوة لكل سهم.') + nextbtn(), BGP, 7, True)))
def stagepills(cur):
    out = ''
    for i, n in enumerate(['١', '٢', '٣', '٤', '٥', '٦']):
        st = 'background:%s;color:#fff' % OK if i < cur else ('background:%s;color:#fff;box-shadow:0 0 0 5px rgba(109,46,193,.2)' % PUR if i == cur else 'background:#fff;color:#B9AFCB;border:2px solid %s;box-sizing:border-box' % BORDER)
        out += '<span style="width:32px;height:32px;border-radius:50%%;%s;display:grid;place-items:center;font:800 15px Alexandria,sans-serif">%s</span>' % (st, n)
    return '<div style="display:flex;gap:8px;align-items:center"><span style="font:800 15px Alexandria,sans-serif;color:%s">المرحلة</span>%s</div>' % (MUTED, out)
S.append(('4 — نشاط خريطة ساوي', T + 'الشريحة 4: خريطة ساوي', stage(
    topbar(4) +
    cpanel('<div style="display:flex;gap:22px;align-items:center;height:100%%">%s<div style="flex:1;display:flex;flex-direction:column;gap:14px">%s%s'
           '<span style="font:700 16px/1.6 Alexandria,sans-serif;color:%s">شجرة في الطريق! التفّ حولها.</span>%s<div>%s</div></div></div>' % (
               grid((0, 3), (4, 3), {(2, 3): TREE_SVG}, path=[(1, 3), (1, 2), (2, 2)], cell=58), stagepills(3), qtitle('المرحلة ٤: العقبة', 26), MUTED,
               arrowbar(['right', 'up', 'right']), runbtn_()), height=440) +
    plate('sawi_curious', 'ساوي ينتظر') + colbubble('ساوي', 'أكمل الطريق: إلى أين بعد ذلك؟') + nextbtn(), BGP, 7, True)))
def card_(t, n=None, st=None):
    if st == 'ok':
        return '<div style="display:flex;align-items:center;gap:10px;background:%s;border:3px solid %s;border-radius:16px;padding:8px 12px;font:800 18px Alexandria,sans-serif;color:%s"><span style="width:30px;height:30px;flex:none;border-radius:50%%;background:%s;color:#fff;display:grid;place-items:center;font-size:15px">%s</span>%s</div>' % (OKBG, OK, OKTX, OK, n, t)
    return '<div style="display:flex;align-items:center;gap:10px;background:#F8F6FC;border:3px dashed #B9AFCB;border-radius:16px;padding:8px 12px;height:30px;font:800 15px Alexandria,sans-serif;color:#B9AFCB"><span style="width:30px;height:30px;flex:none;border-radius:50%%;border:3px dashed #B9AFCB;box-sizing:border-box;display:grid;place-items:center">%s</span></div>' % n
S.append(('5 — نشاط ترتيب غسل اليدين', T + 'الشريحة 5: رتّب خطوات غسل اليدين', stage(
    topbar(5) +
    cpanel(qtitle('رتّب خطوات غسل اليدين.', 28) + card_('أفتح الصنبور.', '١', 'ok') + card_('أضع الصابون.', '٢', 'ok') + card_('', '٣') + card_('', '٤') + card_('', '٥') +
           '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">%s%s%s</div>' % (chip_('أجفّفهما.'), chip_('أفرك يديّ.'), chip_('أشطفهما بالماء.')), height=460) +
    plate('sawi_curious', 'ساوي يتابع') + colbubble('ساوي', 'هل نجفّف أيدينا قبل أن نغسلها؟') + nextbtn(), BGP, 7, True)))
S.append(('6 — اختبار (إجابة صحيحة)', T + 'الشريحة 6: اختبار سريع', stage(
    topbar(6) +
    cpanel(qtitle('ماذا يحدث إذا بدّلنا ترتيب خطوتين في الخوارزمية؟', 28) + option('قد تتغيّر النتيجة', 'ok') + option('لا يتغيّر شيء أبدًا', letter='٢') + option('يتوقّف الكمبيوتر عن العمل', letter='٣'), height=420) +
    colchar('sawi_celebrate', 'ساوي يحتفل', H_SAWI) + feedcard('ok', 'صحيح!', 'تذكّر جورب آدم وحذاءه.') + nextbtn(), BGP, 7, True)))
S.append(('7 — نشاط بلا شاشة', T + 'الشريحة 7: نشاط بلا شاشة', stage(
    topbar(7) +
    offscreen('الأرض الملوّنة', [(1, 'ارسموا مربعات على الأرض، وضعوا لعبة في أحدها.'), (2, 'يكتب أحد أفراد أسرتك بطاقات أسهم.'), (3, 'امشِ حسبها بالترتيب حتى تصل إلى اللعبة!')],
              'استخدموا الطباشير أو الشريط اللاصق، وتبادلوا الأدوار: مرّة يكتب الطفل الأسهم، ومرّة يمشي.') +
    colchar('adam_confident', 'آدم', H_KID) + colbubble('آدم', 'أنا أمشي، وأنت تكتب الأسهم!') + nextbtn(), BGP, 7, True)))
S.append(('8 — الختام', T + 'الشريحة 8: الختام', stage(
    topbar(8) + closing('الترتيب سرّ النجاح!', 'حصلت على نجمة الدرس ⁦٤-٢⁩', 'sawi_celebrate', 'لكن ماذا لو أخطأنا في الخطوات؟ هذا درسنا القادم.', '١ من ١'), BGP, 2)))
S42 = S

# ================= lesson 4.3 =================
S = []
TOTAL = 9
LESSON.update(num='⁦٤-٣⁩', title='الأخطاء ليست نهاية العالم')
T = 'الدرس 4.3 — '
S.append(('1 — قصة الافتتاح', T + 'الشريحة 1: قصة الافتتاح', stage(
    shadow(1100, 676, 80) + shadow(760, 676, 80) + shadow(430, 680, 90) +
    img('p_balloons', 600, 545, 150, 'transform:rotate(-82deg)') +
    char('salma_worried2', 'سلمى منزعجة', 1000, 40, 350) + char('adam_tired', 'آدم حزين', 690, 40, 350) + char('sawi_oops', 'ساوي', 360, 44, 320) +
    topbar(1) + scene_bubble('ساوي', 'انتظرا! لا نحتاج أن نبدأ من الصفر. لنبحث عن الخطوة الخاطئة فقط.', 300, 420, 120, '٣ من ٣', 100, 24) + nextbtn(), BGP, 1)))
def fixstep(n, t):
    return '<div style="flex:1;background:#fff;border:3px solid %s;border-radius:22px;padding:12px 8px;display:flex;flex-direction:column;align-items:center;gap:6px;box-shadow:0 5px 0 %s;text-align:center"><span style="width:32px;height:32px;border-radius:50%%;background:%s;display:grid;place-items:center;font:800 16px Alexandria,sans-serif;color:%s">%s</span><b style="font:800 19px/1.5 Alexandria,sans-serif;color:%s">%s</b></div>' % (BORDER, BORDER, GOLD, INK, n, INK, t)
S.append(('2 — الشرح: الخطأ البرمجي', T + 'الشريحة 2: الشرح', stage(
    topbar(2) +
    cpanel('<div style="display:flex;align-items:center;gap:18px"><img src="%s" alt="حشرة لطيفة" style="height:120px"><div><span style="background:#EDE6F9;color:%s;border-radius:999px;padding:4px 14px;font:800 15px Alexandria,sans-serif">كلمة جديدة</span>'
           '<h2 style="margin:8px 0 0;font:800 38px/1.3 %s;color:%s">خطأ برمجي <span style="font:700 22px sans-serif;color:%s">Bug</span></h2></div></div>' % (u('p_bug'), PUR, HEAD, INK, MUTED) +
           '<div style="display:flex;gap:10px;align-items:center">%s%s%s%s%s</div>' % (fixstep('١', 'اقرأ بهدوء'), icon('arrow', '#B9AFCB', 26), fixstep('٢', 'اختبر خطوة خطوة'), icon('arrow', '#B9AFCB', 26), fixstep('٣', 'غيّر خطوة واحدة')), height=440) +
    colchar('sawi_point', 'ساوي يشرح', H_SAWI) + colbubble('ساوي', 'حتى أمهر المبرمجين في العالم يخطئون كل يوم!', '١ من ٣') + nextbtn(), BGP, 7, True)))
def dstep(n, t, st=None):
    sty = {'done': ('#fff', BORDER, INK), 'bad': ('#FDECEC', NO, '#B3261E'), 'todo': ('#F8F6FC', BORDER, '#B9AFCB')}[st]
    mark = {'done': icon('check', OK, 18), 'bad': icon('x', NO, 18), 'todo': ''}[st]
    return '<div style="display:flex;align-items:center;gap:10px;background:%s;border:3px solid %s;border-radius:16px;padding:5px 12px;font:800 18px Alexandria,sans-serif;color:%s"><span style="width:30px;height:30px;flex:none;border-radius:50%%;background:#F3EDF9;color:%s;display:grid;place-items:center;font-size:15px">%s</span><span style="flex:1">%s</span>%s</div>' % (
        sty[0], sty[1], sty[2], PUR, n, t, mark)
S.append(('3 — نشاط اكتشاف خطأ الزينة', T + 'الشريحة 3: اكتشاف خطأ الزينة', stage(
    topbar(3) +
    cpanel('<div style="display:flex;align-items:center;justify-content:space-between">%s%s</div>' % (qtitle('أين بدأ الخطأ؟', 28), runbtn_('شغّل خطوة')) +
           dstep('١', 'خذ البالونات.', 'done') + dstep('٢', 'امشِ إلى الشجرة.', 'done') + dstep('٣', 'ضع البالونات على الأرض.', 'bad') + dstep('٤', 'اربط البالونات بالخيط.', 'todo') +
           '<div style="background:#F8F6FC;border-radius:16px;padding:10px 12px;display:flex;flex-direction:column;gap:8px"><span style="font:800 15px Alexandria,sans-serif;color:%s">اختر الخطوة الصحيحة بدلًا منها:</span>'
           '<div style="display:flex;gap:8px;flex-wrap:wrap">%s%s%s</div></div>' % (MUTED, actchip('علّق البالونات على أغصان الشجرة'), actchip('ارمِ البالونات في الهواء'), actchip('اترك البالونات')), height=470) +
    plate('sawi_curious', 'ساوي يتابع') + colbubble('ساوي', 'توقّفت عند الخطوة الثالثة!') + nextbtn(), BGP, 7, True)))
S.append(('4 — نشاط أصلح خطة ساوي', T + 'الشريحة 4: أصلح خطة ساوي', stage(
    topbar(4) +
    cpanel('<div style="display:flex;gap:22px;align-items:center;height:100%%">%s<div style="flex:1;display:flex;flex-direction:column;gap:14px">%s'
           '<span style="font:700 16px/1.6 Alexandria,sans-serif;color:%s">الخطّة ٢ من ٣. سهم واحد خطأ.</span>%s'
           '<div style="display:flex;align-items:center;gap:10px;background:#FFF3CF;border-radius:14px;padding:8px 12px;font:700 15px/1.5 Alexandria,sans-serif;color:%s">%sالخطأ في النصف الثاني من الخطّة.</div><div>%s</div></div></div>' % (
               grid((0, 4), (3, 2), path=[(1, 4), (2, 4), (2, 3)], bad_at=(2, 2), cell=58), qtitle('أين توقّف ساوي؟', 26), MUTED,
               arrowbar(['right', 'right', 'up', 'up', 'right'], {3: 'bad'}), INK, ic('<path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0012 3z"></path>', '#E09A00', 20), runbtn_()), height=440) +
    plate('sawi_curious', 'ساوي يتابع') + colbubble('ساوي', 'راقبني جيدًا، أين انحرفت؟') + nextbtn(), BGP, 7, True)))
S.append(('5 — اختبار (إجابة صحيحة)', T + 'الشريحة 5: اختبار سريع', stage(
    topbar(5) +
    cpanel(qtitle('اكتشفت خطأً في خطواتك. ما أول شيء تفعله؟') + option('أقرأ الخطوات وأتتبّعها بهدوء', 'ok') + option('أمسح كل شيء وأبدأ من جديد', letter='٢') + option('أغضب وأترك اللعبة', letter='٣'), height=400) +
    colchar('sawi_celebrate', 'ساوي يحتفل', H_SAWI) + feedcard('ok', 'صحيح!', 'البحث الهادئ يجد الخطأ بسرعة.') + nextbtn(), BGP, 7, True)))
S.append(('6 — اختبار (حاول مرة أخرى)', T + 'الشريحة 6: اختبار سريع', stage(
    topbar(6) +
    cpanel(qtitle('لماذا نغيّر خطوة واحدة فقط في كل مرة؟') + option('لنعرف أيّ تغيير أصلح الخطأ', letter='١') + option('لأن التغيير متعب', 'no') + option('لا يهمّ', letter='٣'), height=400) +
    plate('sawi_encourage', 'ساوي يشجّع') + feedcard('no', 'جرّب مرة أخرى', 'إذا غيّرنا أشياء كثيرة معًا، لن نعرف أيّها أصلح الخطأ.') + nextbtn(), BGP, 7, True)))
quote = ('<div style="position:absolute;top:%dpx;left:40px;width:640px;box-sizing:border-box;background:#fff;border-radius:34px;padding:30px 36px;box-shadow:0 8px 0 %s,0 24px 50px rgba(36,15,96,.12);display:flex;flex-direction:column;gap:14px">'
         '<span style="font:800 80px/0.6 Georgia,serif;color:%s">”</span><p style="margin:0;font:800 30px/1.7 %s;color:%s">الخطأ ليس فشلًا. الخطأ معلّم صغير يخبرنا أين نتحسّن.</p>'
         '<p style="margin:0;font:700 20px/1.6 Alexandria,sans-serif;color:%s">ومن لا يخطئ أبدًا، لا يتعلّم أبدًا.</p><b style="font:800 18px Alexandria,sans-serif;color:%s">الجدة نور</b></div>') % (P_TOP + 30, BORDER, GOLD, HEAD, INK, MUTED, PUR)
S.append(('7 — رسالة الدرس', T + 'الشريحة 7: رسالة الدرس', stage(
    shadow(1094, 676, 90) + char('noor_celebrate', 'الجدة نور', 90, 44, 380) + topbar(7) + quote + nextbtn(), BGP, 1)))
S.append(('8 — نشاط بلا شاشة', T + 'الشريحة 8: نشاط بلا شاشة', stage(
    topbar(8) +
    offscreen('ابحث عن الغلطة', [(1, 'اطلب من أحد والديك أن يكتب وصفة بسيطة، مثل كوب حليب.'), (2, 'يضع فيها خطوة في غير مكانها.'), (3, 'هل تستطيع أن تجدها وتصلحها؟')],
              'احتفلوا بأخطاء طفلكم عندما يكتشفها ويصلحها، أكثر من احتفالكم بالإجابة الصحيحة من أول مرة.') +
    colchar('salma_idea', 'سلمى عندها فكرة', H_KID) + colbubble('سلمى', 'سأكون محقّقة أخطاء!') + nextbtn(), BGP, 7, True)))
S.append(('9 — الختام', T + 'الشريحة 9: الختام', stage(
    topbar(9) + closing('الآن لا تخاف من الأخطاء!', 'حصلت على نجمة الدرس ⁦٤-٣⁩', 'sawi_celebrate', 'وفي الدرس القادم ننظّم النزهة كلها، رغم أنها مهمة كبيرة جدًا.', '١ من ١'), BGP, 2)))
S43 = S

QCHIP = '<span style="display:flex;align-items:center;gap:8px;background:#FFF0E3;border:2px solid %s;border-radius:999px;padding:6px 14px;font:800 18px Alexandria,sans-serif;color:#C45700">%s يسأل: هل…؟</span>' % (ORG, ic('<circle cx="12" cy="12" r="9"></circle><path d="M9.5 9a2.5 2.5 0 015 0c0 2-2.5 2-2.5 4M12 17h.01"></path>', '#C45700', 20))
RCHIP = '<span style="display:flex;align-items:center;gap:8px;background:#E3F6F2;border:2px solid #2BB3A3;border-radius:999px;padding:6px 14px;font:800 18px Alexandria,sans-serif;color:#1E8A7E">%s يسأل: كم مرة؟</span>' % ic('<path d="M17 2l4 4-4 4"></path><path d="M3 11v-1a4 4 0 014-4h14M7 22l-4-4 4-4"></path><path d="M21 13v1a4 4 0 01-4 4H3"></path>', '#1E8A7E', 20)
CONTRAST = ('<div style="display:flex;gap:10px">'
            '<div style="flex:1;display:flex;align-items:center;gap:10px;background:#FFF0E3;border-radius:16px;padding:8px 12px"><b style="font:800 17px Alexandria,sans-serif;color:#C45700">الشرط</b><span style="font:700 15px Alexandria,sans-serif;color:%s">هل؟ نفعلها أو لا نفعلها.</span></div>'
            '<div style="flex:1;display:flex;align-items:center;gap:10px;background:#E3F6F2;border-radius:16px;padding:8px 12px"><b style="font:800 17px Alexandria,sans-serif;color:#1E8A7E">التكرار</b><span style="font:700 15px Alexandria,sans-serif;color:%s">كم مرة؟ نفعلها أكثر من مرة.</span></div></div>') % (INK, INK)
# ================= lesson 4.5 =================
S = []
TOTAL = 9
LESSON.update(num='⁦٤-٥⁩', title='روتيني خوارزمية')
T = 'الدرس 4.5 — '
S.append(('1 — قصة الافتتاح', T + 'الشريحة 1: قصة الافتتاح', stage(
    shadow(1094, 676, 80) + shadow(700, 680, 80) + shadow(193, 676, 90) +
    char('salma', 'سلمى', 110, 40, 350) + char('adam_cold', 'آدم يشعر بالبرد', 480, 40, 350) + char('sawi_idle', 'ساوي', 1000, 44, 320) +
    topbar(1) + scene_bubble('ساوي', 'روتينك ينقصه سؤال صغير يا آدم: هل الجو بارد؟', 720, 420, 340, '٣ من ٣', 100, 25) + nextbtn(), 'bg_cloudy', 1)))
CLOUD = sv('<path d="M18 46h30a10 10 0 000-20 14 14 0 00-27-2 10 10 0 00-3 22z" fill="#B9D7FF" stroke="#7CA7E0" stroke-width="3"></path><path d="M24 54l-3 6M34 54l-3 6M44 54l-3 6" stroke="#7CC3EA" stroke-width="3" stroke-linecap="round"></path>', 70)
SUN = sv('<circle cx="32" cy="32" r="12" fill="#FFBE21"></circle>' + ''.join('<rect x="30" y="4" width="4" height="10" rx="2" fill="#FFBE21" transform="rotate(%d 32 32)"></rect>' % a for a in range(0, 360, 45)), 70)
def branch(sky, res, label):
    return ('<div style="flex:1;background:#fff;border:3px solid %s;border-radius:22px;padding:12px;display:flex;align-items:center;justify-content:center;gap:12px">%s%s%s'
            '<span style="font:800 18px Alexandria,sans-serif;color:%s">%s</span></div>') % (BORDER, sky, icon('arrow', '#B9AFCB', 26), res, INK, label)
nocoat = '<span style="position:relative;display:block"><img src="%s" alt="" style="height:70px;opacity:.3"><span style="position:absolute;inset:0;display:grid;place-items:center">%s</span></span>' % (u('p_coat'), icon('x', NO, 40))
S.append(('2 — الشرح: الشرط', T + 'الشريحة 2: الشرط', stage(
    topbar(2) +
    cpanel('<div style="display:flex;align-items:center;justify-content:space-between">%s%s</div>' % (qtitle('الشرط: خطوة تسأل سؤالًا'), QCHIP) +
           '<div style="background:#FFF0E3;border:3px solid %s;border-radius:22px;padding:14px 20px;font:800 26px/1.5 %s;color:%s;box-shadow:0 5px 0 %s"><span style="color:%s">إذا</span> كان الجو باردًا، <span style="color:%s">فإنّي</span> ألبس معطفًا.</div>' % (ORG, HEAD, INK, ORG, '#C45700', '#C45700') +
           '<div style="display:flex;gap:12px">%s%s</div>' % (branch(CLOUD, '<img src="%s" alt="معطف" style="height:70px">' % u('p_coat'), 'ألبس المعطف'), branch(SUN, nocoat, 'لا ألبسه')), height=440) +
    colchar('sawi_point', 'ساوي يشرح', H_SAWI) + colbubble('ساوي', 'إذا كان الجواب «نعم» نفعلها، وإذا كان «لا» نتركها.', '٢ من ٣') + nextbtn(), BGP, 7, True)))
MINT, MINTD = '#E3F6F2', '#2BB3A3'
def jump(i):
    return '<div style="display:flex;flex-direction:column;align-items:center;gap:6px"><img src="%s" alt="" style="height:118px;transform:translateY(%dpx)"><span style="width:30px;height:30px;border-radius:50%%;background:%s;color:#fff;display:grid;place-items:center;font:800 15px Alexandria,sans-serif">%s</span></div>' % (
        u('sawi_celebrate'), -14 if i == 1 else 0, MINTD, '١٢٣'[i])
S.append(('3 — الشرح: التكرار', T + 'الشريحة 3: التكرار', stage(
    topbar(3) +
    cpanel('<div style="display:flex;align-items:center;justify-content:space-between">%s%s</div>' % (qtitle('التكرار: نفس الخطوة عدّة مرات'), RCHIP) +
           '<div style="display:flex;align-items:center;gap:14px"><div style="flex:1;background:%s;border:3px solid %s;border-radius:22px;padding:14px 18px;font:800 26px/1.5 %s;color:%s;box-shadow:0 5px 0 %s">كرّر ٣ مرات: <span style="color:%s">أقفز</span></div>' % (MINT, MINTD, HEAD, INK, MINTD, '#1E8A7E') +
           '<div style="flex:none;font:700 16px/1.6 Alexandria,sans-serif;color:%s">بدل:<br><s>أقفز، أقفز، أقفز</s></div></div>' % MUTED +
           '<div style="display:flex;justify-content:center;gap:30px">%s%s%s</div>' % (jump(0), jump(1), jump(2)) + CONTRAST, height=470) +
    plate('sawi_curious', 'ساوي') + colbubble('ساوي', 'الشرط يسأل: هل؟ والتكرار يسأل: كم مرة؟', '٢ من ٢') + nextbtn(), BGP, 7, True)))
def rcard(t, kind, filled=True):
    c = {'step': ('#E6F0FF', '#7CA7E0'), 'if': ('#FFF0E3', ORG), 'rep': (MINT, MINTD)}[kind]
    return '<span style="background:%s;border:3px solid %s;border-radius:14px;padding:7px 12px;font:800 16px Alexandria,sans-serif;color:%s;white-space:nowrap">%s</span>' % (c[0], c[1], INK, t)
track = ('<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;background:#F8F6FC;border-radius:18px;padding:10px">%s</div>') % (
    (icon('arrow', '#B9AFCB', 16)).join([rcard('أستيقظ', 'step'), rcard('كرّر ٣ مرات: أتمطّى', 'rep'), rcard('أغسل وجهي', 'step'), rcard('أنظّف أسناني', 'step'), rcard('أفطر', 'step'),
                                         rcard('ألبس ملابسي', 'step'), rcard('إذا كان الجو باردًا، ألبس معطفًا', 'if'),
                                         '<span style="width:120px;height:36px;border-radius:14px;border:3px dashed #B9AFCB"></span>']))
weather = ('<div style="display:flex;align-items:center;gap:8px;background:#fff;border:2px solid %s;border-radius:999px;padding:4px"><span style="display:flex;align-items:center;gap:6px;background:#E6F0FF;border-radius:999px;padding:5px 12px;font:800 15px Alexandria,sans-serif;color:%s">%sبارد</span>'
           '<span style="display:flex;align-items:center;gap:6px;padding:5px 12px;font:800 15px Alexandria,sans-serif;color:%s">%sمشمس</span></div>') % (
    BORDER, INK, CLOUD.replace('width="70" height="70"', 'width="22" height="22"'), MUTED, SUN.replace('width="70" height="70"', 'width="22" height="22"'))
S.append(('4 — نشاط أبني روتيني', T + 'الشريحة 4: نشاط أبني روتيني', stage(
    topbar(4) +
    cpanel('<div style="display:flex;align-items:center;justify-content:space-between">%s%s</div>' % (qtitle('ابنِ روتين صباح ساوي.', 28), weather) + track +
           '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px"><div style="display:flex;gap:8px">%s</div>%s</div>' % (rcard('أخرج إلى النزهة', 'step'), runbtn_()) +
           '<div style="display:flex;gap:14px;font:700 14px Alexandria,sans-serif;color:%s">%s%s%s</div>' % (MUTED, *['<span style="display:flex;align-items:center;gap:6px"><span style="width:14px;height:14px;border-radius:4px;background:%s"></span>%s</span>' % (c, t) for c, t in [('#7CA7E0', 'خطوة'), (ORG, 'شرط: هل؟'), (MINTD, 'تكرار: كم مرة؟')]]), height=470) +
    plate('sawi_curious', 'ساوي ينتظر') + colbubble('ساوي', 'بقيت بطاقة واحدة. ثم جرّب تغيير الطقس!') + nextbtn(), BGP, 7, True)))
S.append(('5 — اختبار (إجابة صحيحة)', T + 'الشريحة 5: اختبار سريع', stage(
    topbar(5) +
    cpanel(qtitle('أيّ جملة فيها شرط؟') + option('إذا أمطرت، فإنّي أحمل مظلّة', 'ok') + option('أنظّف أسناني كل صباح', letter='٢') + option('أقرأ قصة', letter='٣'), height=400) +
    colchar('sawi_celebrate', 'ساوي يحتفل', H_SAWI) + feedcard('ok', 'صحيح!', 'الشرط يبدأ بـ«إذا»، ويحدث فقط عندما يكون الشيء صحيحًا.') + nextbtn(), BGP, 7, True)))
S.append(('6 — اختبار (حاول مرة أخرى)', T + 'الشريحة 6: اختبار سريع', stage(
    topbar(6) +
    cpanel(qtitle('ساوي يريد أن يصفّق ٥ مرات. ما أقصر طريقة؟') + option('كرّر ٥ مرات: صفّق', letter='١') + option('صفّق، صفّق، صفّق، صفّق، صفّق', 'no') + option('صفّق قليلًا', letter='٣'), height=400) +
    plate('sawi_encourage', 'ساوي يشجّع') + feedcard('no', 'جرّب مرة أخرى', 'هذه صحيحة لكنها طويلة. هناك طريقة أقصر!') + nextbtn(), BGP, 7, True)))
S.append(('7 — مشروع الوحدة', T + 'الشريحة 7: مشروع خوارزمية يومي', stage(
    topbar(7) +
    offscreen('مشروعك: خوارزمية يومي', [(1, 'ارسم روتين يومك من الصباح حتى النوم كبطاقات.'), (2, 'ضع فيه شرطًا واحدًا وتكرارًا واحدًا على الأقل.'), (3, 'اشرحه لأسرتك!')],
              'اسألوا طفلكم: أين الشرط في روتينك؟ وأين التكرار؟ وإذا وجدتم خطوة في غير مكانها، فهذا تدريب على تصحيح الأخطاء.') +
    colchar('adam_confident', 'آدم', H_KID) + colbubble('آدم', 'إذا انتهيت من واجبي، ألعب في الحديقة!') + nextbtn(), BGP, 7, True)))
# 8 unit closing in the park
picnic = img('p_sandw', 1150, 428, 66)
gbadge = ('<div style="position:absolute;top:110px;left:450px;width:380px;box-sizing:border-box;background:#fff;border-radius:30px;padding:18px 24px;box-shadow:0 8px 0 %s,0 24px 50px rgba(36,15,96,.14);display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center">'
          '<img src="%s" alt="شارة مفكّر الخطوات" style="height:170px"><span style="font:700 16px Alexandria,sans-serif;color:%s">حصلت على شارة</span><h2 style="margin:0;font:800 32px %s;color:%s">مفكّر الخطوات</h2>'
          '<div style="display:inline-flex;align-items:center;gap:8px;background:#FFF3CF;border:2px solid %s;color:%s;border-radius:999px;padding:7px 16px;font:800 16px Alexandria,sans-serif">%sاطبع شارتك</div></div>') % (
    BORDER, u('badge_steps'), MUTED, HEAD, INK, GOLD, INK, ICON('print', INK, 18))
S.append(('8 — ختام الوحدة والشارة', T + 'الشريحة 8: ختام الوحدة', stage(
    shadow(130, 676, 80) + shadow(355, 676, 80) + shadow(890, 680, 80) +
    picnic + char('salma_celebrate', 'سلمى تحتفل', 1060, 40, 350) + char('adam_celebrate', 'آدم يحتفل', 840, 40, 350) + char('sawi_balloons', 'ساوي يحتفل', 300, 44, 320) +
    topbar(8) + gbadge + scene_bubble('سلمى', 'نجحت النزهة! كل شيء كان بالترتيب.', 880, 340, 230, '١ من ٣', 100, 24) + nextbtn(), BGP, 0)))
# 9 level certificate
def cbadge(k, name):
    return '<div style="width:118px;display:flex;flex-direction:column;align-items:center;gap:3px;text-align:center"><img src="%s" alt="" style="height:68px"><span style="white-space:nowrap;font:700 11.5px/1.35 Alexandria,sans-serif;color:%s">%s</span></div>' % (u(k), INK, name)
import hashlib
CERT_ID = 'TSW-L1-7F3K-92QD'
def qr(seed, n=21, cell=3):
    h = hashlib.sha256(seed.encode()).digest() * 8
    bits = ''.join(format(x, '08b') for x in h)
    rects = ''
    def finder(x, y):
        return ('<rect x="%d" y="%d" width="%d" height="%d" fill="#262039"></rect><rect x="%d" y="%d" width="%d" height="%d" fill="#fff"></rect><rect x="%d" y="%d" width="%d" height="%d" fill="#262039"></rect>') % (
            x * cell, y * cell, 7 * cell, 7 * cell, (x + 1) * cell, (y + 1) * cell, 5 * cell, 5 * cell, (x + 2) * cell, (y + 2) * cell, 3 * cell, 3 * cell)
    k = 0
    for r in range(n):
        for c in range(n):
            if (r < 8 and c < 8) or (r < 8 and c >= n - 8) or (r >= n - 8 and c < 8): continue
            if bits[k] == '1': rects += '<rect x="%d" y="%d" width="%d" height="%d" fill="#262039"></rect>' % (c * cell, r * cell, cell, cell)
            k += 1
    return '<svg width="%d" height="%d" viewBox="0 0 %d %d" aria-hidden="true" style="background:#fff">%s%s%s%s</svg>' % (n * cell, n * cell, n * cell, n * cell, rects, finder(0, 0), finder(n - 7, 0), finder(0, n - 7))
def corner(rot):
    return ('<svg width="40" height="40" viewBox="0 0 54 54" aria-hidden="true" style="position:absolute;%s"><path d="M4 50V18A14 14 0 0118 4h32" fill="none" stroke="%s" stroke-width="3"></path>'
            '<path d="M12 50V22a10 10 0 0110-10h28" fill="none" stroke="%s" stroke-width="1.5"></path><circle cx="18" cy="18" r="4" fill="%s"></circle></svg>') % (rot, GOLD, PUR, GOLD)
SEAL = ('<svg width="82" height="82" viewBox="0 0 100 100" aria-hidden="true">'
        + ''.join('<circle cx="%.1f" cy="%.1f" r="9" fill="#FFBE21"></circle>' % (50 + 40 * __import__('math').cos(i * 0.3927), 50 + 40 * __import__('math').sin(i * 0.3927)) for i in range(16))
        + '<circle cx="50" cy="50" r="40" fill="#FFBE21"></circle><circle cx="50" cy="50" r="32" fill="#6D2EC1"></circle><circle cx="50" cy="50" r="27" fill="none" stroke="#FFE08A" stroke-width="1.5" stroke-dasharray="2 3"></circle>'
        '<path d="M50 32l5.3 11 12 1.6-8.8 8.4 2.2 12L50 59.2 39.3 65l2.2-12-8.8-8.4 12-1.6z" fill="#FFBE21"></path></svg>')
cert = ('<div style="position:absolute;top:96px;left:40px;width:836px;height:520px;box-sizing:border-box;background:#fff;border-radius:18px;padding:12px;box-shadow:0 8px 0 %s,0 24px 50px rgba(36,15,96,.16)">'
        '<div style="position:relative;height:100%%;box-sizing:border-box;border:2px solid %s;box-shadow:inset 0 0 0 6px #FFFDF8,inset 0 0 0 7px #DCD1EE;border-radius:10px;padding:18px 56px 14px;'
        'background:#FFFDF8;display:flex;flex-direction:column;align-items:center;text-align:center">'
        '%s%s%s%s'
        '<div style="display:flex;align-items:center;gap:10px"><img src="%s" alt="" style="width:34px;height:34px;border-radius:50%%;background:#EDE6F9"><span style="font:800 16px %s;color:%s">عالم تساوي</span></div>'
        '<h1 style="margin:6px 0 0;font:800 38px/1.25 %s;color:%s">شهادة إتمام</h1>'
        '<span style="font:700 16px Alexandria,sans-serif;color:%s;letter-spacing:.3px">المستوى الأول · حيّ المستكشفين</span>'
        '<span style="margin-top:8px;font:500 15px Alexandria,sans-serif;color:%s">تشهد منصّة عالم تساوي بأنّ</span>'
        '<b style="margin-top:2px;font:800 34px/1.3 %s;color:%s;padding:0 48px 4px;border-bottom:2px solid %s">لولو</b>'
        '<p style="margin:6px 0 0;max-width:600px;font:500 14px/1.7 Alexandria,sans-serif;color:%s">أتمّ بنجاح ١٨ درسًا في أساسيات الكمبيوتر والاستخدام الآمن للتكنولوجيا والتفكير بالخطوات، وحصل على الشارات الأربع.</p>'
        '<div style="display:flex;gap:10px;margin-top:16px">%s%s%s%s</div>'
        '<div style="margin-top:auto;width:100%%;display:flex;align-items:flex-end;justify-content:space-between">'
        '<div style="display:flex;align-items:center;gap:10px;text-align:right">%s<div style="display:flex;flex-direction:column;gap:2px"><span style="font:500 11px Alexandria,sans-serif;color:%s">رقم الشهادة</span>'
        '<b style="direction:ltr;font:700 13px monospace;color:%s">%s</b><span style="font:500 11px/1.5 Alexandria,sans-serif;color:%s">امسح الرمز للتحقّق منها</span></div></div>'
        '<div>%s</div>'
        '<div style="display:flex;flex-direction:column;align-items:center;gap:4px;width:150px"><b style="font:700 15px Alexandria,sans-serif;color:%s">٢ ديسمبر ٢٠٢٦</b><span style="width:140px;height:1.5px;background:%s"></span><span style="font:500 12px Alexandria,sans-serif;color:%s">تاريخ الإتمام</span></div>'
        '</div></div></div>') % (
    GOLD, GOLD, corner('top:10px;right:10px;transform:scaleX(-1)'), corner('top:10px;left:10px'), corner('bottom:10px;right:10px;transform:scale(-1,-1)'), corner('bottom:10px;left:10px;transform:scaleY(-1)'),
    u('sawi_av'), HEAD, PUR, HEAD, INK, MUTED, MUTED, HEAD, PUR, GOLD, INK,
    cbadge('badge_exp', 'مستكشف الكمبيوتر'), cbadge('badge_user', 'مستخدم ماهر'), cbadge('badge_guard', 'حارس الأمان الرقمي'), cbadge('badge_steps', 'مفكّر الخطوات'),
    qr(CERT_ID), MUTED, INK, CERT_ID, MUTED, SEAL, INK, INK, MUTED)
import os as _os
if _os.path.exists('/home/claude/tools/cert_b_fragment.html'):
    _cb = open('/home/claude/tools/cert_b_fragment.html', encoding='utf-8').read()
    _sc = 516 / 905
    cert = ('<div style="position:absolute;top:98px;left:%dpx;width:%dpx;height:516px;border-radius:14px;overflow:hidden;box-shadow:0 8px 0 %s,0 24px 50px rgba(36,15,96,.18)">'
            '<div style="position:absolute;top:0;left:0;width:1280px;height:905px;transform:scale(%.4f);transform-origin:top left">%s</div></div>') % (
        40 + (836 - round(1280 * _sc)) // 2, round(1280 * _sc), GOLD, _sc, _cb)
S.append(('9 — ختام المستوى والشهادة', T + 'الشريحة 9: شهادة المستكشف', stage(
    topbar(9) + cert + colchar('noor_celebrate', 'الجدة نور فخورة', 350) + colbubble('الجدة نور', 'مبروك يا بطل! أنت الآن مستكشف رقمي حقيقي!', '١ من ٥', size=23) +
    '<div style="position:absolute;bottom:30px;left:40px;display:flex;gap:14px">'
    '<button style="background:#fff;color:%s;border:3px solid %s;border-radius:999px;padding:13px 24px;font:800 21px Alexandria,sans-serif;box-shadow:0 6px 0 %s;display:flex;align-items:center;gap:8px">%sاطبع شهادتك</button>' % (INK, GOLD, GOLD, ICON('print', INK, 22)) +
    '<span style="align-self:center;background:rgba(255,255,255,.92);border-radius:14px;padding:9px 16px;font:700 16px Alexandria,sans-serif;color:%s">★ اعرضها على أسرتك وأصدقائك</span>' % PUR +
    '<button style="background:%s;color:#fff;border:0;border-radius:999px;padding:16px 28px;font:800 22px Alexandria,sans-serif;box-shadow:0 6px 0 %s">العودة إلى الخريطة</button></div>' % (PUR, INK),
    BGP, 3)))
S45 = S

import json
for prefix, SS in [('L42', S42), ('L43', S43), ('L45', S45)]:
    TT = []
    for i, (bt, t, b) in enumerate(SS, 1):
        name = '%s-%02d' % (prefix, i)
        save(name, t, b); TT.append((name, bt))
    json.dump(TT, open('/home/claude/tools/%s_titles.json' % prefix.lower(), 'w', encoding='utf-8'), ensure_ascii=False)
print('ok', len(S42), len(S43), len(S45))
