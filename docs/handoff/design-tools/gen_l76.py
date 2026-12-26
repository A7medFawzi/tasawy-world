NOSAVE75 = True
exec(open('/home/claude/tools/gen_l75.py', encoding='utf-8').read())
SLIDES.clear()
LESSON.update(num='⁦٧-٦⁩', title='أعرض صفحتي')
T = 'الدرس 7.6 — '
TOTAL = 7
put = _put0
load_hug('hug76')
def lens76(inner, title='شاشة المكتبة', left=40, top=300, width=400):
    return ('<div style="position:absolute;left:%dpx;top:%dpx;width:%dpx;background:#fff;border:5px solid #FFBE21;border-radius:26px;padding:12px;box-shadow:0 10px 0 #E0A200,0 22px 40px rgba(36,15,96,.3)">'
            '<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;font:800 19px Alexandria;color:#240F60"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#240F60" stroke-width="2.6" stroke-linecap="round"><circle cx="10" cy="10" r="6.5"/><path d="M15 15l6 6"/></svg>%s</div>%s</div>') % (left, top, width, title, browser(inner).replace('flex:1;', ''))
def apage(fit, imgh=70, size=24):
    img = '<img src="%s" alt="" style="display:block;%s">' % (u('prop_book'), ('max-width:100%%;max-height:%dpx;width:auto;height:auto' % imgh) if fit else ('width:%dpx;max-width:none' % (imgh * 4)))
    return '<div style="background:#FFF9E6;direction:rtl;padding:4px 8px"><div style="font:800 %dpx %s;color:#1F3A8A">أنا آدم</div><div style="font:600 %dpx Alexandria;color:#262039">أحب الرسم.</div>%s</div>' % (size, HEAD, size - 7, img)
def phone(inner, w=138, h=196):
    return '<div style="width:%dpx;height:%dpx;border:5px solid #262039;border-radius:24px;background:#FFF9E6;overflow:hidden;flex:none;position:relative"><i style="position:absolute;top:5px;left:50%%;margin-left:-14px;width:28px;height:5px;border-radius:3px;background:#262039"></i><div style="padding-top:14px">%s</div></div>' % (w, h, inner)
# 1 story: the page on a computer, then on a phone
def s1(i, name, who, cx, text, cnt):
    put(i, name, T + 'الشريحة 1', lib_page(topbar(1) + lens76(apage(True, 70, 24), 'على الحاسوب') +
        '<div style="position:absolute;left:810px;top:316px;display:flex;flex-direction:column;align-items:center;gap:6px"><div style="font:800 19px Alexandria;color:#240F60;background:#fff;border:3px solid #FFBE21;border-radius:999px;padding:0 14px">على الهاتف</div>' + phone(apage(False, 60, 20), 124, 210) + '</div>' +
        at('adam_handheld', 'آدم يحمل هاتفاً', 640, 350) + at('sawi_point', 'ساوي', 1130, 320) +
        speech(who, text, cx, max(380, min(720, 60 + 13 * len(text) * (1 if len(text) < 40 else .55))), cnt, 24, 96) + nextbtn()))
s1(1, '1 — قصة الافتتاح: صفحة آدم', 'آدم', 700, 'صفحتي جميلة على الحاسوب، لكنها مكسورة على الهاتف!', '١ من ٢')
s1(2, '1ب — ساوي: نختبر على شاشات مختلفة', 'ساوي', 1000, 'لهذا نختبر صفحاتنا على شاشات مختلفة قبل عرضها.', '٢ من ٢')
# 2 device preview activity
def devbtns(act):
    b = lambda t, on: '<span style="padding:4px 14px;border-radius:999px;font:800 17px Alexandria;background:%s;color:%s;border:3px solid %s">%s</span>' % ('#6D2EC1' if on else '#fff', '#fff' if on else INK, '#6D2EC1' if on else BORDER, t)
    return '<div style="display:flex;gap:6px;margin-bottom:8px;justify-content:center">%s%s%s</div>' % (b('حاسوب', act == 0), b('جهاز لوحي', act == 1), b('هاتف', act == 2))
def dev_prev(act, fit):
    if act == 0: stage = '<div style="width:300px;height:176px;border:5px solid #262039;border-radius:12px;background:#FFF9E6;overflow:hidden;padding-top:4px">%s</div>' % apage(True, 60, 22)
    else: stage = phone(apage(fit, 46, 17), 118, 176)
    return '<div style="display:flex;flex-direction:column;align-items:center">%s%s</div>' % (devbtns(act), stage)
T2 = task2('اضغط أزرار المعاينة: حاسوب، وجهاز لوحي، وهاتف. هل تبدو صفحتك جيدة على كلها؟')
IMGL = '<span dir="ltr" style="color:#6D2EC1;font-weight:700">&lt;img src="book.png" alt="<bdi dir="rtl">كتاب</bdi>"&gt;</span>'
C_BAD = [tg('h1') + tx('أنا آدم') + cl('h1'), IMGL]
C_OK = C_BAD + [r1('img', cp('max-width', '100%'))]
TIP = 'إذا كانت الصورة كبيرة، أضف هذه القاعدة: <span dir="ltr" style="font-family:%s;font-size:19px">img { max-width: 100%%; }</span>' % MONO
put(3, '2 — نشاط: المعاينة على الحاسوب (تبدو جيدة)', T + 'الشريحة 2', editor72(2, T2, cpane(C_BAD), ppane(dev_prev(0, False)), ''), False)
put(4, '2ب — المعاينة على الهاتف (الصورة تخرج)', T + 'الشريحة 2: هاتف', editor72(2, T2, cpane(C_BAD), ppane(dev_prev(2, False)), strip('hint', TIP)), False)
put(5, '2ج — نجاح: الصورة داخل الشاشة', T + 'الشريحة 2: نجاح', editor72(2, T2, cpane(C_OK, glow=[3]), ppane(dev_prev(2, True)), strip('ok', 'الآن تبدو صفحتك جيدة على الهاتف!')), True)
# 3 family feedback
def qcard(t, ic, n=None):
    badge = ('<span style="width:44px;height:44px;border-radius:50%%;background:#6D2EC1;color:#fff;display:grid;place-items:center;flex:none;font:800 24px Alexandria">%s</span>' % n) if n else '<span style="width:44px;height:44px;border-radius:50%%;background:#FFF3CF;display:grid;place-items:center;flex:none">%s</span>' % icon(ic, '#240F60', 24)
    return '<div style="display:flex;align-items:center;gap:14px;background:#fff;border:3px solid %s;border-radius:18px;padding:12px 20px">%s<b style="font:800 26px Alexandria;color:%s">%s</b></div>' % (BORDER, badge, INK, t)
BTN = '<span style="white-space:nowrap;background:#6D2EC1;color:#fff;border-radius:999px;padding:8px 24px;font:800 22px Alexandria;box-shadow:0 5px 0 #4A1E8C">اعرض على أسرتي</span>'
thumb = '<div style="width:250px;display:flex;flex-direction:column;align-items:center;gap:14px"><div style="width:100%%;box-sizing:border-box;border:4px solid #240F60;border-radius:16px;overflow:hidden;background:#FFF9E6;padding:6px 4px">%s</div>%s</div>' % (apage(True, 60, 24), BTN)
fam = '<div style="display:flex;gap:26px;align-items:center;width:100%%">%s<div style="flex:1;display:flex;flex-direction:column;gap:14px">%s%s</div></div>' % (thumb, qcard('ما الذي أعجبكم؟', 'star', '١'), qcard('وما الذي يمكن أن أحسّنه؟', 'star', '٢'))
put(6, '3 — ملاحظات الأسرة', T + 'الشريحة 3', explain_h(3, fam, 'اعرض صفحتك على أسرتك، واسألهم سؤالين: ما الذي أعجبكم؟ وما الذي يمكن أن أحسّنه؟ ثم عدّل صفحتك.', '١ من ١', '76a', who='سلمى', pose='salma_idea', alt='سلمى'))
# 4 Noor: publishing is the family's decision
def tagc(t, svgpath, col): return '<div style="display:flex;align-items:center;gap:12px;background:#fff;border:3px solid %s;border-radius:18px;padding:12px 18px"><span style="width:48px;height:48px;border-radius:50%%;background:%s;display:grid;place-items:center;flex:none"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">%s</svg></span><b style="font:800 24px/1.4 Alexandria;color:%s">%s</b></div>' % (col, col, svgpath, INK, t)
HOME = '<path d="M3 11l9-7 9 7M5 10v10h14V10"/>'
WORLD = '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>'
LOCK = '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>'
pub = '<div style="display:flex;gap:22px;align-items:center;width:100%%"><div style="width:200px;border:4px solid #240F60;border-radius:16px;overflow:hidden;background:#FFF9E6;padding:6px 4px;flex:none">%s</div><div style="flex:1;display:flex;flex-direction:column;gap:14px">%s%s</div></div>' % (apage(True, 56, 22), tagc('محفوظة في عالم تساوي، ويراها أهلي', HOME, '#16A36F'), tagc('نشرها على الإنترنت: قرار أهلي وحدهم', LOCK, '#6D2EC1'))
put(7, '4 — النشر قرار الأهل', T + 'الشريحة 4', explain_h(4, pub, 'صفحتك محفوظة في عالم تساوي، ويراها أهلك. أما نشرها على الإنترنت لأي أحد، فهذا قرار أهلك وحدهم.', '١ من ٢', '76b', who='الجدة نور', pose='noor_explain', alt='الجدة نور'))
NQ = '<div style="display:flex;flex-direction:column;gap:12px;width:100%%">%s</div>' % ''.join(qcard(t, 'star', n) for t, n in [('هل فيها شيء خاص؟', '١'), ('هل تؤذي أحداً؟', '٢'), ('هل وافق أهلي؟', '٣')])
put(8, '4ب — الأسئلة الثلاثة', T + 'الشريحة 4: الأسئلة الثلاثة', explain_h(4, NQ, 'تذكّر الأسئلة الثلاثة: هل فيها شيء خاص؟ هل تؤذي أحداً؟ هل وافق أهلي؟', '٢ من ٢', '76c', who='الجدة نور', pose='noor_explain', alt='الجدة نور'))
# 5 Adam presentation
AQ = '<div style="display:flex;flex-direction:column;gap:12px;width:100%%"><div style="align-self:center;background:#FFF3CF;border:3px solid #FFBE21;border-radius:999px;padding:4px 20px;font:800 22px Alexandria;color:#240F60">ثلاث دقائق</div>%s</div>' % ''.join(qcard(t, 'star', n) for t, n in [('ماذا صنعت؟', '١'), ('ما أصعب جزء؟', '٢'), ('ماذا ستحسّن؟', '٣')])
put(9, '5 — مشروع الوحدة: العرض', T + 'الشريحة 5', explain_h(5, AQ, 'اعرض صفحتك على أسرتك في ثلاث دقائق: ماذا صنعت؟ ما أصعب جزء؟ ماذا ستحسّن؟', '١ من ١', '76d', who='آدم', pose='adam_point', alt='آدم'))
quiz_set(10, '6', 'من يقرر نشر صفحتك على الإنترنت لأي شخص؟', ['أهلي', 'أنا وحدي', 'أي صديق'], 0, 1, 'صحيح!', 'النشر للجميع قرار كبير، والأهل هم من يقررونه.', 440)
L['badge_web_designer'] = '/home/claude/tasawy-assets/props/badge_web_designer.webp'
B['badge_web_designer'] = 'aa9948b528fbbb7071675e04d7095d69'
BADGE = '<img src="%s" alt="شارة مصمم الويب الصغير" style="height:215px;display:block">' % u('badge_web_designer')
cardw = ('<div style="position:absolute;top:110px;left:40px;width:380px;box-sizing:border-box;background:#fff;border-radius:30px;padding:18px 24px;box-shadow:0 8px 0 #DCD1EE,0 24px 50px rgba(36,15,96,.14);display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center">%s<span style="font:700 16px Alexandria,sans-serif;color:#706781">حصلت على شارة</span><h2 style="margin:0;font:800 32px %s;color:#240F60">مصمم الويب الصغير</h2>'
         '<div style="display:inline-flex;align-items:center;gap:8px;background:#FFF3CF;border:2px solid #FFBE21;color:#240F60;border-radius:999px;padding:7px 16px;font:800 16px Alexandria,sans-serif">اطبع شارتك</div></div>') % (BADGE, HEAD)
put(13, '7 — ختام الوحدة: المكتبة مضيئة', T + 'الشريحة 7', lib_page(topbar(7) + lens76('<div style="background:#FFF9E6;direction:rtl;padding:4px 8px"><div style="font:800 22px %s;color:#6D2EC1;margin-bottom:2px">مبدعو المدينة</div>%s</div>' % (HEAD, apage(True, 50, 22).replace('background:#FFF9E6;', '')), 'ركن مبدعو المدينة') + at('salma_celebrate', 'سلمى تحتفل', 640, 350) + at('adam_celebrate', 'آدم يحتفل', 880, 350) + at('sawi_balloons', 'ساوي يحمل بالونات', 1130, 320) +
    speech('ساوي', 'المكتبة كلها مضيئة بصفحاتكم!', 1000, 380, '١ من ٣', 24, 96) + nextbtn(), True), True)
put(14, '7ب — الشارة ومهمة السوق', T + 'الشريحة 7: الشارة', lib_page(topbar(7) + cardw + at('salma_celebrate', 'سلمى تحتفل', 670, 350) + at('adam_celebrate', 'آدم يحتفل', 870, 350) + at('sawi_balloons', 'ساوي يحمل بالونات', 1110, 320) +
    speech('ساوي', 'بقي مكان واحد مظلم في المدينة: السوق. وأهله يحتاجون من يساعدهم في فهم أرقامهم. هذه مهمتنا الأخيرة في مدينة البلوكات!', 1000, 500, '٣ من ٣', 20, 96) + btns.replace('الدرس التالي', 'الوحدة التالية'), True), True)
if __name__ == '__main__' and not globals().get('NOSAVE76'):
    for i, name, title, body, done in SLIDES: save('L76-%02d' % i, name, body)
    print('saved', len(SLIDES))
