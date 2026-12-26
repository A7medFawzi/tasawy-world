import sys
exec(open('/home/claude/tools/gen_l11_base.py', encoding='utf-8').read())
B.update({'sawi_idle':'9df1daaf590ed3e55b04c80261915ce7','sawi_point':'f6c1fb7d92acc30138fae2a60d8c5962','sawi_celebrate':'de5d72dfe1ee9f106acccb7f64ed07b7',
          'adam_point':'52e40c963bb010c2abd2bdf2547c8e72','adam_confident':'c69775c5098f60de297794a3b3c3177c','sawi_loading':'a9b43c448fed338f7b451b1f037cfe47'})
for k in ['sawi_idle','sawi_point','sawi_celebrate','adam_point','adam_confident','sawi_loading']:
    L[k]='/home/claude/tasawy-assets/characters/%s.webp' % k
B.update({'p_spoon':'91ebd7d3b40dc3f052f9a87ca227d42d','p_process':'dc1a586b4b94d8ce30d284a6dad5f610','p_output':'ec1515af070aea6f82f01e403843fa44','p_input':'568b74924f86225156fb8027039bd013'})
for k in ['input','process','output']:
    L['p_'+k]='/home/claude/tasawy-assets/props/prop_%s.webp' % k
B['sawi_curious']='0b0c8cee3af81c6603a363e3e79997e0'; L['sawi_curious']='/home/claude/tasawy-assets/characters/sawi_curious.webp'
B['sawi_encourage']='94d86bae357b503430bf389b32caab1c'; L['sawi_encourage']='/home/claude/tasawy-assets/characters/sawi_encourage.webp'
ASPECT={'sawi_idle':269/495,'sawi_point':362/496,'sawi_celebrate':373/495,'adam_point':235/508,'adam_confident':202/499,'sawi_loading':756/1400,
        'sawi_balloons':1051/1444,'adam_hand':497/1381}

# ---------- layout system (1280x720 stage) ----------
# top bar: y 22-78 | content: y 110-590 | footer: y 628-690 (Next button, bottom-left only)
# character column (right): x 960-1256 -> panel right edge = 344 ; panel left = 40
P_TOP, P_BOTTOM, P_RIGHT, P_LEFT = 110, 590, 404, 40
COL_RIGHT, COL_W = 24, 356
COL_CX = 1280 - COL_RIGHT - COL_W // 2   # 1078
FEET = 30   # character feet sit on y=690, same line as the Next button bottom
H_SAWI, H_KID = 320, 350

def cpanel(inner, height=None, top=P_TOP, full=False):
    h = height or (P_BOTTOM - top)
    assert top + h <= P_BOTTOM, (top, h)
    return panel(inner, right=(40 if full else P_RIGHT), left=P_LEFT, top=top, height=h)

def colbubble(who, text, count=None, size=22, top=P_TOP):
    return bubble(who, text, top, COL_RIGHT, COL_W, 160, count, size)

def colchar(key, alt, h, flip=False):
    w = ASPECT[key] * h
    right = int(1280 - (COL_CX + w / 2))
    return shadow(COL_CX, 690 - 4, int(w * 0.42)) + char(key, alt, right, FEET, h, flip)

def plate(key, alt):  # expression portrait inside a round plate, sitting on the feet line
    d = 260
    return ('<div style="position:absolute;right:%dpx;bottom:%dpx;width:%dpx;height:%dpx;border-radius:50%%;background:#EDE6F9;border:6px solid #fff;'
            'box-shadow:0 8px 0 %s,0 18px 36px rgba(36,15,96,.14);overflow:hidden;display:flex;align-items:flex-end;justify-content:center">'
            '<img src="%s" alt="%s" style="height:%dpx;margin-bottom:-6px"></div>') % (1280 - COL_CX - d // 2, FEET, d, d, BORDER, u(key), alt, d - 22)

HL = 'background:linear-gradient(transparent 62%,rgba(255,190,33,.55) 62%)'

def propcard(key, label, state=None, w=116):
    bd, bg = BORDER, '#fff'
    if state == 'ok': bd, bg = '#16A36F', '#E6F7EF'
    return ('<div style="width:%dpx;box-sizing:border-box;background:%s;border:3px solid %s;border-radius:20px;padding:8px 6px 6px;display:flex;flex-direction:column;align-items:center;gap:2px;box-shadow:0 5px 0 %s">'
            '<img src="%s" alt="%s" style="height:62px;max-width:100px;object-fit:contain">'
            '<span style="font:700 15px/1.5 Alexandria,sans-serif;color:%s;text-align:center">%s</span></div>') % (w, bg, bd, bd, u(key), label, INK, label)

S = {}
# 1 opening story (founder's sign position kept: left 84)
S['L11-01'] = ('الدرس 1.1 — الشريحة 1: قصة الافتتاح', stage(
    shadow(1120, 660, 100) + shadow(680, 666, 120) + shadow(430, 666, 90) +
    '<div style="position:absolute;left:84px;top:370px;width:192px;height:56px;display:flex;align-items:center;justify-content:center;font:800 24px/1.3 %s;color:%s;white-space:nowrap">حيّ المستكشفين</div>' % (HEAD, INK) +
    char('sawi', 'ساوي يلوّح', 44, 62, 340) + char('salma', 'سلمى ترحّب', 459, 56, 400) + char('adam', 'آدم يلوّح', 751, 56, 410) +
    topbar(1) + bubble('ساوي', 'مرحبًا! أنا <span style="%s">ساوي</span>، روبوت جديد في حيّ المستكشفين.' % HL, 96, 24, 480, 116, '١ من ٥') +
    nextbtn(), 'bg_street'))

# 2 exploratory question
S['L11-02'] = ('الدرس 1.1 — الشريحة 2: سؤال استكشافي', stage(
    topbar(2) +
    cpanel(qtitle('كم جهازًا في بيتك تظنّ أنّ بداخله كمبيوترًا؟') +
           '<p style="margin:-8px 0 0;font:500 18px Alexandria,sans-serif;color:%s">اختر ما تظنّه</p>' % MUTED +
           option('جهاز أو اثنان', letter='١') + option('من ثلاثة إلى خمسة', letter='٢') + option('أكثر من خمسة', letter='٣'),
           height=400) +
    plate('sawi_curious', 'ساوي فضولي') + colbubble('ساوي', 'لا توجد إجابة خاطئة!') +
    nextbtn(), 'bg_street', 7, True))

# 3 explanation IPO
def ipo(sub):
    def box(color, bd, ic, title, line):
        return ('<div style="flex:1;background:%s;border:3px solid %s;border-radius:28px;padding:20px 14px;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center">'
                '<div style="width:100%%;height:104px;display:grid;place-items:center">%s</div>'
                '<h3 style="margin:0;font:800 30px/1.5 %s;color:%s">%s</h3><p style="margin:0;font:700 20px/1.6 Alexandria,sans-serif;color:#262039">%s</p></div>') % (color, bd, ic, HEAD, INK, title, line)
    arrow = '<div style="display:grid;place-items:center;flex:none">%s</div>' % icon('arrow', PUR, 38)
    return ('<div style="display:flex;align-items:stretch;gap:10px">' +
            box('#FFF3CF', GOLD, '<img src="%s" alt="لوحة مفاتيح وإصبع يضغط" style="max-height:100px;max-width:100%%">' % u('p_input'), 'مُدخَلات', sub[0]) + arrow +
            box('#DDF0FB', '#7CC3EA', '<img src="%s" alt="شريحة تفكر وتروس" style="max-height:100px;max-width:100%%">' % u('p_process'), 'مُعالَجة', sub[1]) + arrow +
            box('#DDF5E7', '#5DC28E', '<img src="%s" alt="شاشة وسماعة" style="max-height:100px;max-width:100%%">' % u('p_output'), 'مُخرَجات', sub[2]) + '</div>')

S['L11-03'] = ('الدرس 1.1 — الشريحة 3: الشرح', stage(
    topbar(3) +
    cpanel(qtitle('الكمبيوتر يعمل في ثلاث خطوات') + ipo(('يستقبل معلومات', 'يفكّر فيها', 'يعطي النتيجة')), height=400) +
    colchar('sawi_point', 'ساوي يشرح', H_SAWI) +
    colbubble('ساوي', 'أولًا: يستقبل معلومات، وهذه اسمها <span style="color:%s">مُدخَلات</span>.' % PUR, '٢ من ٤') +
    nextbtn(), 'bg_street', 7, True))

# 4 washing machine example (founder moved Adam lower: right 66, bottom 43)
washer = ('<div style="display:flex;align-items:center;justify-content:center;gap:22px;background:#F8F6FC;border-radius:24px;padding:12px 20px">'
          '<img src="%s" alt="غسّالة" style="height:120px">'
          '<p style="margin:0;font:800 26px/1.6 %s;color:%s">الغسّالة فيها كمبيوتر صغير!</p></div>') % (u('p_washer'), HEAD, INK)
S['L11-04'] = ('الدرس 1.1 — الشريحة 4: مثال من البيت', stage(
    topbar(4) +
    cpanel(ipo(('تضغط زرّ التشغيل', 'تختار البرنامج', 'تدور وتغسل')) + washer, height=440) +
    colchar('adam_point', 'آدم', H_KID, True) +
    colbubble('آدم', 'مثل الغسّالة في بيتنا؟', '١ من ٣') +
    nextbtn(), 'bg_street', 7, True))

# 5 sort activity with real props
def drop(title, cards, color):
    return ('<div style="flex:1;border:3px dashed %s;border-radius:26px;background:#F8F6FC;padding:12px 14px;display:flex;flex-direction:column;gap:8px;min-height:160px">'
            '<h3 style="margin:0;font:800 22px/1.5 %s;color:%s">%s</h3><div style="display:flex;flex-wrap:wrap;gap:10px">%s</div></div>') % (color, HEAD, INK, title, cards)
tray = ''.join(propcard(k, l) for k, l in [('p_tv', 'التلفاز الذكي'), ('p_ball', 'الكرة'), ('p_watch', 'الساعة الذكية'), ('p_book', 'الكتاب الورقي'), ('p_washer', 'الغسّالة الحديثة'), ('p_pillow', 'الوسادة')])
S['L11-05'] = ('الدرس 1.1 — الشريحة 5: نشاط التصنيف', stage(
    topbar(5) +
    cpanel(qtitle('ساعدني في تصنيف الأجهزة', 28) +
           '<div style="display:flex;gap:16px">' + drop('فيه كمبيوتر', propcard('p_phone', 'الهاتف الذكي', 'ok'), '#16A36F') +
           drop('ليس فيه كمبيوتر', propcard('p_spoon', 'الملعقة', 'ok'), MUTED) + '</div>' +
           '<div style="display:flex;gap:10px;justify-content:center">' + tray + '</div>') +
    colchar('sawi_point', 'ساوي', H_SAWI) +
    colbubble('ساوي', 'اسحب كلّ بطاقة إلى الصندوق المناسب.') +
    nextbtn(), 'bg_street', 7, True))

# 6 quiz, correct state
S['L11-06'] = ('الدرس 1.1 — الشريحة 6: اختبار سريع (إجابة صحيحة)', stage(
    topbar(6) +
    cpanel(qtitle('أيّ جملة تصف الكمبيوتر؟') +
           option('آلة تستقبل معلومات، وتعالجها، وتعطي نتيجة.', 'ok') +
           option('آلة تفكّر وتشعر مثل الإنسان تمامًا.', letter='٢') +
           option('شاشة كبيرة على المكتب فقط.', letter='٣')) +
    colchar('sawi_celebrate', 'ساوي يحتفل', H_SAWI) +
    '<div style="position:absolute;top:%dpx;right:%dpx;width:%dpx;box-sizing:border-box;background:#E6F7EF;border:3px solid #16A36F;border-radius:26px;padding:16px 20px;box-shadow:0 5px 0 #16A36F">' % (P_TOP, COL_RIGHT, COL_W) +
    '<div style="display:flex;align-items:center;gap:10px;margin-bottom:6px"><span style="width:38px;height:38px;border-radius:50%%;background:#16A36F;display:grid;place-items:center">%s</span><b style="font:800 22px %s;color:#0E7A55">إجابة صحيحة!</b></div>' % (icon('check', '#fff', 22), HEAD) +
    '<p style="margin:0;font:700 21px/1.7 Alexandria,sans-serif;color:#0E7A55">هذه هي الخطوات الثلاث.</p></div>' +
    nextbtn(), 'bg_street', 7, True))

# 7 quiz, try-again state
S['L11-07'] = ('الدرس 1.1 — الشريحة 7: اختبار سريع (حاول مرة أخرى)', stage(
    topbar(7) +
    cpanel(qtitle('تضغط زرّ التشغيل في الغسّالة. ماذا يكون الضغط على الزرّ؟', 30) +
           option('مُدخَل', letter='١') + option('مُعالَجة', letter='٢') + option('مُخرَج', 'no'), height=420) +
    plate('sawi_encourage', 'ساوي يشجّع') +
    '<div style="position:absolute;top:%dpx;right:%dpx;width:%dpx;box-sizing:border-box;background:#FDECEC;border:3px solid #E5534B;border-radius:26px;padding:16px 20px;box-shadow:0 5px 0 #E5534B">' % (P_TOP, COL_RIGHT, COL_W) +
    '<div style="display:flex;align-items:center;gap:10px;margin-bottom:6px"><span style="width:38px;height:38px;border-radius:50%%;background:#E5534B;display:grid;place-items:center">%s</span><b style="font:800 22px %s;color:#B3261E">جرّب مرة أخرى</b></div>' % (icon('retry', '#fff', 22), HEAD) +
    '<p style="margin:0;font:700 19px/1.65 Alexandria,sans-serif;color:#B3261E">المُخرَج هو النتيجة، مثل دوران الغسّالة. أمّا الضغط على الزرّ فهو مُدخَل.</p></div>' +
    nextbtn(), 'bg_street', 7, True))

# 8 reflection at Salma's home
S['L11-08'] = ('الدرس 1.1 — الشريحة 8: تأمل', stage(
    shadow(1016, 672, 140) + char('salma_sit', 'سلمى جالسة تفكّر', 140, 40, 360) +
    topbar(8) +
    '<div style="position:absolute;top:%dpx;left:40px;width:470px;box-sizing:border-box;background:#fff;border-radius:30px;padding:26px 30px;box-shadow:0 8px 0 %s">' % (P_TOP, BORDER) +
    qtitle('أيّ جهاز فاجأك أنّ بداخله كمبيوترًا؟', 28) +
    '<p style="margin:10px 0 0;font:500 18px/1.7 Alexandria,sans-serif;color:%s">فكّر قليلًا، ثم أخبر أحدًا من أسرتك. لا تحتاج أن تكتب شيئًا هنا.</p></div>' % MUTED +
    bubble('سلمى', 'أنا تفاجأت بالغسّالة! وأنت؟', P_TOP, 60, 430, 200, None, 26) +
    nextbtn(), 'bg_home', 1.5))

# 9 off-screen activity
def step(n, t):
    return ('<div style="display:flex;align-items:center;gap:14px"><span style="width:46px;height:46px;flex:none;border-radius:50%%;background:%s;color:%s;display:grid;place-items:center;font:800 22px Alexandria,sans-serif">%s</span>'
            '<p style="margin:0;font:700 23px/1.7 Alexandria,sans-serif;color:%s">%s</p></div>') % (GOLD, INK, n, INK, t)
S['L11-09'] = ('الدرس 1.1 — الشريحة 9: نشاط بلا شاشة', stage(
    topbar(9) +
    cpanel('<div style="display:flex;align-items:center;gap:12px">%s%s</div>' % (icon('home', ORG, 40), qtitle('صيّاد الكمبيوتر', 34)) +
           step('١', 'تجوّل في بيتك مع أحد والديك.') +
           step('٢', 'ارسم خمسة أجهزة تظنّ أنّ بداخلها كمبيوترًا.') +
           step('٣', 'ضع علامة صحّ على كلّ جهاز يستقبل أوامر منك.') +
           '<div style="margin-top:auto;background:#FFF0E3;border-radius:20px;padding:14px 18px;font:500 17px/1.8 Alexandria,sans-serif;color:%s"><b style="font-weight:800">ملاحظة للأهل:</b> اسألوا طفلكم أثناء استخدام أي جهاز: ما المدخل هنا؟ وما المخرج؟</div>' % INK) +
    colchar('adam_confident', 'آدم', H_KID) +
    colbubble('آدم', 'حان وقت المغامرة!') +
    nextbtn(), 'bg_street', 7, True))

# 10 closing: title inside a framed card
star = ('<div style="width:132px;height:132px;border-radius:50%%;background:#FFF3CF;display:grid;place-items:center;box-shadow:0 0 0 10px rgba(255,190,33,.25)">'
        '<svg width="84" height="84" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z" fill="%s" stroke="#E09A00" stroke-width="1" stroke-linejoin="round"></path></svg></div>') % GOLD
S['L11-10'] = ('الدرس 1.1 — الشريحة 10: الختام', stage(
    topbar(10) +
    '<div style="position:absolute;top:%dpx;right:%dpx;left:%dpx;height:%dpx;box-sizing:border-box;background:#fff;border-radius:34px;box-shadow:0 8px 0 %s,0 24px 50px rgba(36,15,96,.14);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center">' % (P_TOP + 20, P_RIGHT, 120, 420, BORDER) +
    star + '<h2 style="margin:0;font:800 46px/1.5 %s;color:%s">أحسنت يا مستكشف!</h2>' % (HEAD, INK) +
    '<p style="margin:0;font:700 22px/1.6 Alexandria,sans-serif;color:%s">الآن تعرف سرّ الكمبيوتر المختبئ.</p>' % MUTED +
    '<div style="background:#FFF3CF;border-radius:999px;padding:8px 22px;font:800 19px Alexandria,sans-serif;color:%s">حصلت على نجمة الدرس الأول</div></div>' % INK +
    colchar('sawi_balloons', 'ساوي يحمل بالونات', H_SAWI) +
    colbubble('ساوي', 'خذ استراحة، وجرّب نشاط صيّاد الكمبيوتر.', '٢ من ٣') +
    '<div style="position:absolute;bottom:30px;left:34px;display:flex;gap:14px">' +
    '<button style="background:#fff;color:%s;border:3px solid %s;border-radius:999px;padding:13px 24px;font:800 21px Alexandria,sans-serif;box-shadow:0 6px 0 %s">العودة إلى الخريطة</button>' % (INK, BORDER, BORDER) +
    '<button style="background:%s;color:#fff;border:0;border-radius:999px;padding:16px 28px;font:800 22px Alexandria,sans-serif;box-shadow:0 6px 0 %s">الدرس التالي</button></div>' % (PUR, INK),
    'bg_street', 2))

for k, (t, b) in S.items():
    save(k, t, b)
print('ok', len(S))
