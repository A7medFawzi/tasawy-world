NOSAVE63 = True
exec(open('/home/claude/tools/gen_l63.py', encoding='utf-8').read())
SLIDES.clear()
LESSON.update(num='⁦٦-٤⁩', title='أحسّن برنامجي')
T = 'الدرس 6.4 — '
TOTAL = 7
ASPECT['adam_celebrate'] = 244 / 507
ASPECT['salma_celebrate'] = 413 / 714
for _k in ('adam_celebrate', 'salma_celebrate'): L[_k] = '/home/claude/tasawy-assets/characters/%s.webp' % _k
FLAG6 = lambda w=262: HF()
def blinks(n): return [COLY(), WAIT1(), vchg('ع', 1)] * n
def mess(name='ع'):
    items = [vset(name, 0)] + [b for _ in range(4) for b in (COLY(), WAIT1(), vchg(name, 1))]
    return items
def messy_stack(name='ع', zoom=.5):
    return '<div style="zoom:%s">%s</div>' % (zoom, stack(HF(), *[x.replace('', '') for x in mess(name)[:-1]], mess(name)[-1].replace('', '')))
def task_messy(name='ع', zoom=.58):
    dots = '<div style="margin:6px 0 2px;text-align:center;font:800 26px Alexandria;color:#706781;letter-spacing:6px">⋮</div><div style="text-align:center;font:800 15px Alexandria;color:#706781;margin-bottom:6px">وتتكرر مرتين أخريين</div>'
    return '<div style="zoom:%s">%s%s</div>' % (zoom, stack(HF(), vset(name, 0), *[b for _ in range(2) for b in (COLY(), WAIT1(), vchg(name, 1))][:-1], [b for _ in range(2) for b in (COLY(), WAIT1(), vchg(name, 1))][-1]), dots)
def tidy_stack(name='عدد الومضات', zoom=.62):
    return '<div style="zoom:%s">%s</div>' % (zoom, stack(HF(), vset(name, 0), rep(4, COLY(), WAIT1(), vchg(name, 1), tab=False)))
# ---- 1 story: two programs with the same result
def pcard(title, inner, col):
    return ('<div style="flex:1;background:#fff;border:3px solid %s;border-radius:22px;box-shadow:0 6px 0 %s;padding:10px 10px 6px;display:flex;flex-direction:column;align-items:center;height:430px;box-sizing:border-box;overflow:hidden"><b style="font:800 20px %s;color:%s;margin-bottom:6px">%s</b>%s</div>') % (col, col, HEAD, col, title, inner)
two64 = '<div style="display:flex;gap:18px;width:100%%">%s%s</div>' % (pcard('الأول', messy_stack('س', .36), '#E5534B'), pcard('الثاني', tidy_stack('النقاط', .55), '#16A36F'))
put(1, '1 — قصة الافتتاح: برنامجان بنفس النتيجة', T + 'الشريحة 1', scene_page(topbar(1) + '<div style="position:absolute;left:410px;top:230px;width:500px">' + two64.replace('height:430px', 'height:350px') + '</div>' +
    at('salma', 'سلمى', 270, 350, feet=70) + at('adam', 'آدم', 1005, 350) + at('sawi_magnifier', 'ساوي بعدسة مكبرة', 1200, 320) +
    speech('سلمى', 'البرنامجان يعملان، لكن أيهما أفضل؟', 190, 300, '١ من ٣', 24, 96) + nextbtn(), True))
# ---- 2 explain: three tips
def tip3(ic, t, sub, col):
    return ('<div style="flex:1;background:#fff;border:3px solid %s;border-radius:22px;box-shadow:0 6px 0 %s;padding:18px 10px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:10px;min-height:250px"><span style="width:60px;height:60px;border-radius:50%%;background:%s;display:grid;place-items:center">%s</span>'
            '<b style="font:800 24px/1.5 %s;color:%s">%s</b><span style="font:700 18px/1.6 Alexandria;color:#706781">%s</span></div>') % (col, col, col, ic, HEAD, INK, t, sub)
tips3 = '<div style="display:flex;gap:16px;width:100%%">%s%s%s</div>' % (
    tip3(icon('retry', '#fff', 32), 'اختصر التكرار', 'استخدم «كرّر» والبلوكات الخاصة', '#FF8A1F'),
    tip3(icon('star', '#fff', 32), 'أسماء واضحة', '«النقاط» لا «س»', '#6D2EC1'),
    tip3(icon('check', '#fff', 32), 'رتّب البلوكات', 'كل مجموعة في مكانها', '#16A36F'))
put(2, '2 — الشرح: ثلاث نصائح', T + 'الشريحة 2', page2(topbar(2) + cpanel_(tips3) + at('sawi_point_editor', 'ساوي يشير إلى النصائح', COL_CX, 285) +
    bubble('ساوي', 'نبحث عن التكرار ونختصره، ونعطي الأسماء معنى، ونرتب البلوكات في مجموعات. هكذا يسهل إصلاحه وتطويره.', P_TOP, COL_RIGHT, COL_W, 160, '١ من ١', 18) + nextbtn(), False), False)
# ---- 3 quiz: which is clearer
cmp3 = ('<div style="display:flex;gap:14px;margin-bottom:10px"><div style="flex:1;background:#F8F6FC;border-radius:16px;padding:6px;height:172px;overflow:hidden;display:flex;justify-content:center">%s</div>'
        '<div style="flex:1;background:#F8F6FC;border-radius:16px;padding:6px;height:172px;overflow:hidden;display:flex;justify-content:center">%s</div></div>') % (
    '<div style="zoom:.3">%s</div>' % stack(HF(), *([COLY(), WAIT1()] * 4)[:-1], WAIT1(tab=False)),
    '<div style="zoom:.5">%s</div>' % stack(HF(), rep(4, COLY(), WAIT1(tab=False), tab=False)))
Q3 = qtitle('أيهما أوضح؟ الاثنان يعطيان النتيجة نفسها', 28) + cmp3
L3 = ['البرنامج الأول: ثماني بلوكات متكررة', 'البرنامج الثاني: «كرّر 4 مرات»']
def opts3(states): return ''.join(option(L3[i], states[i], l) for i, l in enumerate('١٢'))
cp3 = lambda inner: panel(inner, right=P_RIGHT, left=P_LEFT, top=P_TOP, height=480) + replay_btn(480)
put(3, '3 — اختبار: أيهما أوضح؟', T + 'الشريحة 3', pg7(3, cp3(Q3 + opts3([None, None])) + quiz_sawi(), False), False)
put(4, '3ب — حاول مرة أخرى', T + 'الشريحة 3: حاول مرة أخرى', pg7(3, cp3(Q3 + opts3(['no', None])) + plate('sawi_encourage', 'ساوي يشجّع') + colfb('no', 'جرّب مرة أخرى', 'البرنامج الأول يعمل، لكن البلوكات المتكررة تجعله طويلاً وصعب القراءة.'), False), False)
put(5, '3ج — إجابة صحيحة', T + 'الشريحة 3: إجابة صحيحة', pg7(3, cp3(Q3 + opts3([None, 'ok'])) + at('adam_celebrate', 'آدم يحتفل', COL_CX, 350) + colfb('ok', 'إجابة صحيحة!', 'الوضوح يوفر الوقت!'), True))
# ---- 4 blocks: clean the tower program
T4 = task('حسّن برنامج البرج: استخدم «كرّر»، وغيّر اسم المتغير إلى اسم واضح.')
PAL4b = palette_z([HF(290), COLY(w=262), WAIT1(w=262), blk('control', 'كرّر', '&nbsp;', suf='مرات', w=262), vchg('ع', 1, w=300)], .72, 8)
mw = lambda inner: workspace(inner)
put(6, '4 — نظّف برنامج البرج: المهمة', T + 'الشريحة 4', page2(topbar(4) + editor(T4, PAL4b, mw(task_messy()), cstage(False, 70, 150)) + dis, False), False)
put(7, '4ب — تلميحات', T + 'الشريحة 4: تلميح', page2(topbar(4) + editor(T4, PAL4b, mw(task_messy()), cstage(False, 70, 150)) + fcard('hint', 'انظر إلى البلوكات التي تتكرر.') + dis, False), False)
put(8, '4ج — النجاح: البرنامج نفسه وأجمل', T + 'الشريحة 4: النجاح', page2(topbar(4) + editor(T4, PAL4b, mw(tidy_stack('عدد الومضات', .7)), cstage(True, 70, 150)) + person_card('sawi_celebrate', 'البرنامج نفسه، لكنه أصبح أجمل وأسهل!') + nextbtn(), True), True)
# ---- 5 unit project
T5 = task('افتح لعبة قطف النجوم التي صنعتها، وحسّنها بالنصائح الثلاث.')
tip5 = ('<div style="position:absolute;bottom:152px;left:574px;width:396px;box-sizing:border-box;background:#FFF3CF;border:3px solid #F2C94C;border-radius:20px;padding:8px 14px;box-shadow:0 4px 0 #F2C94C"><b style="font:800 18px/1.5 Alexandria;color:%s">ثم اشرحها لأحد أفراد أسرتك في دقيقتين.</b></div>') % INK
put(9, '5 — مشروع الوحدة: أنظّف برنامجي', T + 'الشريحة 5', page2(topbar(5) + editor(T5, PAL4b, mw(tidy_stack('النقاط', .7)), sstage()) + tip5 + nextbtn(), False), True)
# ---- 6 quiz
quiz_set(10, '6', 'أي اسم أفضل لمتغير يحفظ عدد النجوم المقطوفة؟', ['النجوم المقطوفة', 'س', 'متغير1'], 0, 1, 'أحسنت! الاسم يخبرك بما في الصندوق.', 'هل ستتذكر بعد شهر ماذا يعني «س»؟')
# ---- 7 unit closing + badge
put(13, '7 — ختام الوحدة: البرج مضيء', T + 'الشريحة 7', scene_page(topbar(7) + tower(563, 104, 520, 70, 150, lit=True) + BELL.replace('rotate(14deg)', 'rotate(-10deg)') +
    at('adam_celebrate', 'آدم يحتفل', 260, 350) + at('salma_celebrate', 'سلمى تحتفل', 890, 350) + at('sawi_balloons', 'ساوي يحمل بالونات', 1180, 320) +
    speech('آدم وسلمى', 'مبروك يا محقق!', 960, 340, '١ من ٢', 24, 96) + nextbtn(), True))
cardb = ('<div style="position:absolute;top:110px;left:40px;width:380px;box-sizing:border-box;background:#fff;border-radius:30px;padding:18px 24px;box-shadow:0 8px 0 #DCD1EE,0 24px 50px rgba(36,15,96,.14);display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center">'
         '<img src="%s" alt="شارة المحقق المبرمج" style="height:190px"><span style="font:700 16px Alexandria,sans-serif;color:#706781">حصلت على شارة</span><h2 style="margin:0;font:800 32px %s;color:#240F60">المحقق المبرمج</h2>'
         '<div style="display:inline-flex;align-items:center;gap:8px;background:#FFF3CF;border:2px solid #FFBE21;color:#240F60;border-radius:999px;padding:7px 16px;font:800 16px Alexandria,sans-serif">'
         '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#240F60" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 9V3h10v6"></path><rect x="3" y="9" width="18" height="8" rx="2"></rect><path d="M7 14h10v7H7z"></path></svg>اطبع شارتك</div></div>') % (u('badge_detective_coder'), HEAD)
put(14, '7ب — الشارة', T + 'الشريحة 7: الشارة', scene_page(topbar(7) + cardb + at('salma_celebrate', 'سلمى تحتفل', 670, 350, feet=40) + at('adam_celebrate', 'آدم يحتفل', 870, 350, feet=40) + at('sawi_balloons', 'ساوي يحمل بالونات', 1110, 320, feet=44) +
    speech('ساوي', 'البرج يعمل بدقة! والآن، انظروا إلى مكتبة المدينة: لافتاتها وصفحاتها مطفأة. هناك سنتعلم كيف تُصنع صفحات الإنترنت.', 1030, 470, '٢ من ٢', 20, 96) + btns.replace('الدرس التالي', 'الوحدة التالية'), True))
if __name__ == '__main__' and not globals().get('NOSAVE64'):
    for i, name, title, body, done in SLIDES: save('L64-%02d' % i, name, body)
    print('saved', len(SLIDES))
