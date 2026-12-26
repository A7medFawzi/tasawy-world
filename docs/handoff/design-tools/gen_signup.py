import sys
_src = open('/home/claude/tools/gen_parents.py', encoding='utf-8').read()
exec(_src.split("# ---------- 1. grown-up check")[0])
exec(_src[_src.index("def row(title"):_src.index("settings = shell")])
B['sawi_av'] = '4ed771c90dc9a901934750b7e4a1978a'; L['sawi_av'] = '/home/claude/tasawy-assets/characters/sawi_avatar.webp'
# picture PIN icons + tiles live in gen_login
_lg = open('/home/claude/tools/gen_login.py', encoding='utf-8').read()
exec(_lg[_lg.index("# ---------- picture PIN icons"):_lg.index("# ---------- 2. picture PIN (young)")])
B['sawi_celebrate'] = 'de5d72dfe1ee9f106acccb7f64ed07b7'; L['sawi_celebrate'] = '/home/claude/tasawy-assets/characters/sawi_celebrate.webp'
F = PARENT_FONT
STEPS = ['حسابك', 'الموافقة', 'طفلك', 'الرمز السرّي']

def stepper(n):
    out = ''
    for i, t in enumerate(STEPS, 1):
        done, cur = i < n, i == n
        dot = ('<span style="width:30px;height:30px;border-radius:50%%;display:grid;place-items:center;font:800 14px %s;%s">%s</span>') % (
            F, 'background:%s;color:#fff' % GREEN if done else ('background:%s;color:#fff' % PUR if cur else 'background:#fff;color:%s;border:2px solid %s;box-sizing:border-box' % (MUTED, BORDER)),
            svg('<path d="M5 12.5l4.5 4.5L19 7.5"></path>', '#fff', 16, 3) if done else ar(i))
        out += '<div style="display:flex;align-items:center;gap:8px">%s<span style="font:%s 15px %s;color:%s">%s</span></div>' % (dot, 800 if cur else 500, F, INK if cur or done else MUTED, t)
        if i < len(STEPS):
            out += '<span style="width:34px;height:2px;border-radius:2px;background:%s"></span>' % (GREEN if done else BORDER)
    return out

def page_(n, form, side):
    return ('<div dir="rtl" style="width:1280px;height:720px;position:relative;overflow:hidden;font-family:%s;color:%s;background:#F8F6FC">'
            '<header style="position:absolute;top:24px;right:40px;left:40px;height:44px;display:flex;align-items:center;gap:24px">'
            '<div style="display:flex;align-items:center;gap:10px"><span style="width:40px;height:40px;border-radius:12px;background:%s;display:grid;place-items:center;overflow:hidden">'
            '<img src="%s" alt="" style="width:40px;height:40px"></span><b style="font:800 20px %s;color:%s">عالم تساوي</b></div>'
            '<div style="margin-right:auto;display:flex;align-items:center;gap:10px">%s</div></header>'
            '<section style="position:absolute;top:92px;right:40px;width:780px;bottom:28px;box-sizing:border-box;background:#fff;border-radius:28px;padding:28px 34px;'
            'box-shadow:0 1px 0 %s,0 14px 30px rgba(36,15,96,.06);display:flex;flex-direction:column">%s</section>'
            '<aside style="position:absolute;top:92px;left:40px;width:400px;bottom:28px;box-sizing:border-box;background:#EDE6F9;border-radius:28px;padding:28px;'
            'display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:16px;overflow:hidden">%s</aside></div>') % (
        F, INK, '#EDE6F9', u('sawi_av'), HEAD, INK, stepper(n), BORDER, form, side)

def title(t, sub):
    return ('<h1 style="margin:0;font:800 28px/1.4 %s;color:%s">%s</h1><p style="margin:6px 0 22px;font:500 15px/1.7 %s;color:%s">%s</p>') % (HEAD, INK, t, F, MUTED, sub)

def field(label, value, helper=None, opt=False, icon_=None, ltr=False, placeholder=False, focus=False):
    o = ' <span style="font-weight:500;color:%s">(اختياري)</span>' % MUTED if opt else ''
    ic = '<span style="flex:none;display:block">%s</span>' % icon_ if icon_ else ''
    val = '<span style="flex:1;font:%s 16px %s;color:%s;%s">%s</span>' % (500, F, '#9A92AB' if placeholder else INK, 'direction:ltr;text-align:right' if ltr else '', value)
    h = '<span style="display:block;margin-top:6px;font:500 13px/1.6 %s;color:%s">%s</span>' % (F, MUTED, helper) if helper else ''
    return ('<label style="display:block"><span style="display:block;margin-bottom:8px;font:800 15px %s;color:%s">%s%s</span>'
            '<span style="display:flex;align-items:center;gap:10px;box-sizing:border-box;height:50px;border:2px solid %s;border-radius:14px;padding:0 14px;background:#fff">%s%s</span>%s</label>') % (
        F, INK, label, o, PUR if focus else BORDER, val, ic, h)

def check(text, on=True):
    box = ('<span style="width:24px;height:24px;flex:none;border-radius:7px;display:grid;place-items:center;%s">%s</span>') % (
        'background:%s' % PUR if on else 'border:2px solid %s;box-sizing:border-box' % BORDER, svg('<path d="M5 12.5l4.5 4.5L19 7.5"></path>', '#fff', 16, 3) if on else '')
    return '<div style="display:flex;align-items:flex-start;gap:12px">%s<span style="font:500 15px/1.65 %s;color:%s">%s</span></div>' % (box, F, INK, text)

def actions(primary, secondary=None):
    sec = '<span style="font:700 15px %s;color:%s">%s</span>' % (F, PUR, secondary) if secondary else ''
    return ('<div style="margin-top:auto;display:flex;align-items:center;justify-content:space-between;gap:16px;padding-top:18px">%s'
            '<button style="background:%s;color:#fff;border:0;border-radius:14px;padding:14px 28px;font:800 17px %s;box-shadow:0 4px 0 %s;display:flex;align-items:center;gap:10px">%s%s</button></div>') % (
        sec, PUR, F, INK, primary, svg('<path d="M15 5l-7 7 7 7"></path>', '#fff', 18, 2.6))

def side_sawi(key, h, line1, line2):
    return ('<img src="%s" alt="" style="height:%dpx;filter:drop-shadow(0 12px 18px rgba(36,15,96,.18))">'
            '<b style="font:800 22px/1.5 %s;color:%s">%s</b><p style="margin:0;font:500 15px/1.8 %s;color:%s;max-width:300px">%s</p>') % (u(key), h, HEAD, INK, line1, F, MUTED, line2)

CHEV = svg('<path d="M6 9l6 6 6-6"></path>', MUTED, 18)
# ---------- 1. parent account ----------
g = '<div style="display:grid;grid-template-columns:1fr 1fr;gap:18px 20px">%s</div>'
s1 = page_(1,
    title('أنشئ حساب العائلة', 'حساب واحد لوليّ الأمر، تضيف إليه أطفالك بعد ذلك.') +
    g % (field('الاسم الكامل', 'أحمد فوزي محمد') + field('البريد الإلكتروني', 'ahmed@example.com', ltr=True) +
         field('كلمة المرور', '••••••••••', '٨ أحرف على الأقل، منها رقم.', icon_=svg(IC['lock'], MUTED, 18)) +
         field('البلد', 'مصر', icon_=CHEV) +
         field('المدينة أو المحافظة', 'الإسكندرية', opt=True, icon_=CHEV) +
         field('رقم واتساب', '+20 10 1234 5678', opt=True, ltr=True, focus=True)) +
    '<div style="margin-top:18px">%s</div>' % check('أوافق على استلام رسائل المتابعة على واتساب. <span style="color:%s">لا تحتوي الرسائل أيّ بيانات عن أطفالي، ويمكنني إيقافها في أي وقت.</span>' % MUTED) +
    actions('التالي', 'لديك حساب؟ سجّل الدخول'),
    side_sawi('sawi_idle', 250, 'أهلًا بكم في عالم تساوي!', 'منصة غير ربحية تعلّم الأطفال من ٦ إلى ١٢ سنة استخدام التكنولوجيا بأمان.'))

# ---------- 2. guardian consent ----------
mini = lambda t, ok: '<li style="display:flex;align-items:center;gap:8px;font:500 14px %s;color:%s">%s%s</li>' % (
    F, INK, svg('<path d="M5 12.5l4.5 4.5L19 7.5"></path>', GREEN, 16, 3) if ok else svg('<path d="M6 6l12 12M18 6L6 18"></path>', MUTED, 15, 3), t)
box2 = lambda h, items, ok: ('<div style="flex:1;background:#F8F6FC;border-radius:18px;padding:16px 18px"><b style="display:block;margin-bottom:10px;font:800 15px %s;color:%s">%s</b>'
                             '<ul style="list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:7px">%s</ul></div>') % (F, INK, h, ''.join(mini(t, ok) for t in items))
s2 = page_(2,
    title('موافقة وليّ الأمر', 'قبل إضافة أطفالك، اقرأ ما نحفظه عنهم ووافق عليه. الأطفال لا يسجّلون بأنفسهم.') +
    '<div style="display:flex;gap:14px">%s%s</div>' % (
        box2('ما نحفظه عن طفلك', ['الاسم في المنصة والأفاتار', 'الاسم على الشهادة', 'العمر والصف، والمدرسة (اختياري)', 'التقدّم والشارات'], True),
        box2('ما لا نجمعه أبدًا', ['هاتفه أو بريده', 'صورته أو صوته', 'موقعه الدقيق', 'ما يكتبه في التأمّل'], False)) +
    '<div style="display:flex;flex-direction:column;gap:14px;margin-top:22px">%s%s%s</div>' % (
        check('أنا وليّ أمر الأطفال الذين سأضيفهم، وعمري ١٨ سنة أو أكثر.'),
        check('قرأت <span style="color:%s;font-weight:700;text-decoration:underline">سياسة الخصوصية</span> وأوافق على معالجة بيانات أطفالي كما هو موضّح.' % PUR),
        check('أعرف أن الاسم الذي أكتبه للشهادة يُطبع عليها ويظهر لمن يتحقّق منها، وأستطيع تنزيل بيانات أطفالي أو حذفها في أي وقت.')) +
    '<p style="margin:16px 0 0;font:500 13px %s;color:%s">سياسة الخصوصية، الإصدار ١٫٠. نحفظ نوع موافقتك ونسختها وتاريخها في سجلّ الموافقة.</p>' % (F, MUTED) +
    actions('أوافق وأتابع', 'رجوع'),
    '<span style="width:120px;height:120px;border-radius:36px;background:#fff;display:grid;place-items:center;box-shadow:0 8px 0 %s">%s</span>'
    '<b style="font:800 22px/1.5 %s;color:%s">أمان أطفالك أولًا</b>'
    '<ul style="list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px;text-align:right">%s</ul>' % (
        BORDER, svg(IC['shield'], PUR, 64, 1.8), HEAD, INK,
        ''.join('<li style="display:flex;align-items:center;gap:10px;font:700 16px %s;color:%s">%s%s</li>' % (F, INK, svg('<path d="M5 12.5l4.5 4.5L19 7.5"></path>', GREEN, 18, 3), t)
                for t in ['لا إعلانات ولا أدوات تتبّع', 'لا كاميرا ولا ميكروفون', 'لا روابط خارجية للأطفال', 'لا مقارنة ولا ترتيب بين الأطفال'])))

# ---------- 3. add a child ----------
def avpick(key, on):
    return ('<span style="padding:3px;border-radius:50%%;border:3px solid %s;display:block">%s</span>') % (PUR if on else 'transparent', avatar(key, 58, '#fff'))
young = ['fennec', 'camel', 'hoopoe', 'owl', 'cat', 'turtle']
sugg = ('<div style="position:absolute;top:84px;right:0;left:0;z-index:2;background:#fff;border:2px solid %s;border-radius:14px;box-shadow:0 14px 30px rgba(36,15,96,.12);overflow:hidden">'
        '%s%s<div style="display:flex;align-items:center;gap:8px;padding:11px 14px;border-top:2px solid #F3EDF9;font:700 14px %s;color:%s">%sأضف «مدرسة الن…» كمدرسة جديدة</div></div>') % (
    BORDER,
    '<div style="padding:11px 14px;background:#F3EDF9;font:700 15px %s;color:%s">مدرسة النصر <span style="font-weight:500;color:%s">· الإسكندرية</span></div>' % (F, INK, MUTED),
    '<div style="padding:11px 14px;font:500 15px %s;color:%s">مدرسة النصر للغات <span style="color:%s">· الإسكندرية</span></div>' % (F, INK, MUTED),
    F, PUR, svg(IC['plus'], PUR, 16))
s3 = page_(3,
    title('أضف طفلك', 'يمكنك إضافة باقي أطفالك بعد ذلك، أو من ركن الأهل في أي وقت.') +
    '<div style="display:grid;grid-template-columns:1fr 1fr;gap:18px 20px">' +
    field('اسم طفلك في المنصة', 'لولو', 'اسمه أو لقب يحبّه. يراه طفلك في كل الشاشات.') +
    field('العمر', '٧ سنوات', 'يحدّد حجم الخط والأزرار وطريقة الرمز السرّي.', icon_=CHEV) +
    field('الصف الدراسي', 'الثاني الابتدائي', 'لتحسين المحتوى والإحصاءات العامة.', icon_=CHEV) +
    field('المدرسة', 'مدرسة النصر · الإسكندرية', 'نقترح المدارس المضافة، والجديدة تُراجَع قبل اعتمادها.', opt=True, icon_=svg('<circle cx="11" cy="11" r="7"></circle><path d="M20 20l-3.5-3.5"></path>', MUTED, 18)) +
    '<div style="grid-column:1 / -1;display:flex;align-items:center;gap:18px;background:#F8F6FC;border-radius:16px;padding:12px 16px">'
    '<div style="flex:none">%s</div><div style="flex:1">%s</div></div>' % (
        check('<b>أريد اسمًا مختلفًا<br>على الشهادة</b>'),
        field('الاسم على الشهادة', 'ليلى محمد أحمد', 'يُطبع على الشهادة ويظهر عند التحقّق منها.', icon_=svg(IC['lock'], MUTED, 18))) +
    '</div>' + actions('التالي: الرمز السرّي', 'رجوع'),
    '<span style="padding:5px;border-radius:50%%;background:#fff;box-shadow:0 6px 0 %s;display:block">%s</span>'
    '<b style="font:800 26px %s;color:%s">لولو</b>%s'
    '<div style="width:100%%;border-top:2px solid #DCD1EE;padding-top:14px;display:flex;flex-direction:column;align-items:center;gap:12px">'
    '<span style="display:flex;align-items:center;gap:12px;font:800 15px %s;color:%s">اختر الأفاتار %s</span>'
    '<div style="display:grid;grid-template-columns:repeat(3,auto);gap:8px 12px">%s</div></div>' % (
        BORDER, avatar('fennec', 128), HEAD, INK, chip('٧ سنوات · الصف الثاني'), F, INK, seg(['للصغار', 'للأكبر سنًّا'], 'للصغار'),
        ''.join(avpick(k, k == 'fennec') for k in young)))

# ---------- 4. set the PIN together ----------
def tile(k, on):
    return ('<span aria-label="%s" style="width:92px;height:80px;box-sizing:border-box;background:#fff;border:3px solid %s;border-radius:20px;display:grid;place-items:center;box-shadow:0 4px 0 %s">%s</span>') % (
        PIC[k][0], PUR if on else BORDER, PUR if on else BORDER, picsvg(k, 48))
def pslot(k):
    return '<span style="width:70px;height:70px;border-radius:20px;background:#fff;border:3px solid %s;display:grid;place-items:center;box-shadow:0 4px 0 %s">%s</span>' % (PUR, PUR, picsvg(k, 44))
chosen = ['star', 'fish', 'heart']
s4 = page_(4,
    title('اختاروا رمز لولو السرّي معًا', 'اجلس مع طفلك، ودعه يختار ثلاث صور بالترتيب ويحفظها. لا تكتبوها في مكان ظاهر.') +
    '<div style="display:flex;align-items:center;gap:14px;margin-bottom:18px"><span style="font:800 15px %s;color:%s">نوع الرمز</span>%s'
    '<span style="font:500 13px %s;color:%s">مقترح للصف الثاني</span></div>' % (F, INK, seg(['صور', 'أرقام'], 'صور'), F, MUTED) +
    '<div style="display:flex;align-items:center;gap:34px">'
    '<div style="display:flex;flex-direction:column;align-items:center;gap:10px"><div style="display:flex;gap:10px">%s</div>'
    '<span style="display:flex;align-items:center;gap:6px;font:700 14px %s;color:%s">%sتمّ اختيار ٣ صور</span></div>'
    '<div style="display:grid;grid-template-columns:repeat(3,92px);gap:12px">%s</div></div>' % (
        ''.join(pslot(k) for k in chosen), F, GREEN, svg('<path d="M5 12.5l4.5 4.5L19 7.5"></path>', GREEN, 16, 3),
        ''.join(tile(k, k in chosen) for k in ['star', 'moon', 'sun', 'apple', 'fish', 'flower', 'car', 'tree', 'heart'])) +
    actions('تمّ! ابدأ مع لولو', 'رجوع'),
    side_sawi('sawi_celebrate', 260, 'كلّ شيء جاهز تقريبًا!', 'بعد هذه الخطوة سلّموا الجهاز للولو: تضغط على صورتها، ثم تختار صورها الثلاث بالترتيب.'))

save('Signup-1-Account', 'التسجيل: حساب العائلة', s1)
save('Signup-2-Consent', 'التسجيل: موافقة وليّ الأمر', s2)
save('Signup-3-Child', 'التسجيل: إضافة طفل', s3)
save('Signup-4-PIN', 'التسجيل: الرمز السرّي', s4)
