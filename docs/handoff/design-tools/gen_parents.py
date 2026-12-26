import sys
exec(open('/home/claude/tools/gen_login.py', encoding='utf-8').read().split("# ---------- 1. who is learning today")[0])
GREEN = '#16A36F'

def svg(d, c=INK, s=22, w=2.2):
    return '<svg width="%d" height="%d" viewBox="0 0 24 24" fill="none" stroke="%s" stroke-width="%s" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">%s</svg>' % (s, s, c, w, d)
IC = {
 'kids': '<circle cx="8" cy="7" r="3"></circle><circle cx="17" cy="9" r="2.4"></circle><path d="M2.5 20c.6-3.8 2.8-6 5.5-6s4.9 2.2 5.5 6M13.5 20c.4-2.8 1.8-4.6 3.5-4.6s3.1 1.8 3.5 4.6"></path>',
 'home': '<path d="M4 11l8-7 8 7"></path><path d="M6 10v10h12V10"></path>',
 'shield': '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"></path><path d="M9 12l2 2 4-4"></path>',
 'gear': '<circle cx="12" cy="12" r="3"></circle><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"></path>',
 'user': '<circle cx="12" cy="8" r="4"></circle><path d="M4 21c1-4.5 4.5-7 8-7s7 2.5 8 7"></path>',
 'plus': '<path d="M12 5v14M5 12h14"></path>',
 'back': '<path d="M9 5l7 7-7 7"></path>',
 'lock': '<rect x="5" y="11" width="14" height="10" rx="2.5"></rect><path d="M8 11V8a4 4 0 018 0v3"></path>',
 'star': '<path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z"></path>',
 'clock': '<circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path>',
 'eyeoff': '<path d="M3 3l18 18"></path><path d="M10.6 5.1A10 10 0 0112 5c5 0 9 4.5 10 7-.4 1-1.2 2.3-2.4 3.5M6.6 6.6C4.4 8 2.9 10 2 12c1 2.5 5 7 10 7 1.9 0 3.6-.6 5-1.5"></path>',
 'trash': '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"></path>',
}
PARENT_FONT = 'Alexandria,sans-serif'

def shell(active, main):
    nav = [('kids', 'أطفالي'), ('home', 'أنشطة بلا شاشة'), ('shield', 'الخصوصية'), ('gear', 'إعدادات الحساب')]
    items = ''.join(
        '<div style="display:flex;align-items:center;gap:12px;padding:12px 16px;border-radius:16px;%s;font:%s 17px %s">%s%s</div>' % (
            'background:#EDE6F9;color:%s' % PUR if k == active else 'color:%s' % INK, 800 if k == active else 500, PARENT_FONT,
            svg(IC[k], PUR if k == active else MUTED), t) for k, t in nav)
    side = ('<aside style="position:absolute;top:24px;right:24px;bottom:24px;width:250px;box-sizing:border-box;background:#fff;border-radius:28px;padding:24px 16px;'
            'box-shadow:0 1px 0 %s,0 14px 30px rgba(36,15,96,.06);display:flex;flex-direction:column;gap:6px">'
            '<div style="display:flex;align-items:center;gap:10px;padding:0 8px 18px;border-bottom:2px solid #F3EDF9;margin-bottom:10px">'
            '<span style="width:42px;height:42px;border-radius:14px;background:%s;display:grid;place-items:center">%s</span>'
            '<div><b style="display:block;font:800 19px %s;color:%s">ركن الأهل</b><span style="font:500 13px %s;color:%s">عالم تساوي</span></div></div>%s'
            '<button style="margin-top:auto;display:flex;align-items:center;justify-content:center;gap:10px;background:%s;color:#fff;border:0;border-radius:16px;padding:14px;font:800 16px %s;box-shadow:0 4px 0 %s">'
            'العودة للأطفال</button></aside>') % (
        BORDER, PUR, svg(IC['shield'], '#fff', 24), HEAD, INK, PARENT_FONT, MUTED, items, ORG, PARENT_FONT, '#C45700')
    return ('<div dir="rtl" style="width:1280px;height:720px;position:relative;overflow:hidden;font-family:%s;color:%s;background:#F8F6FC">%s'
            '<main style="position:absolute;top:24px;right:298px;left:40px;bottom:24px">%s</main></div>') % (PARENT_FONT, INK, side, main)

def card(inner, extra=''):
    return '<div style="background:#fff;border-radius:24px;padding:20px 22px;box-sizing:border-box;box-shadow:0 1px 0 %s,0 10px 24px rgba(36,15,96,.05);%s">%s</div>' % (BORDER, extra, inner)
def chip(t, bg='#EDE6F9', fg=PUR):
    return '<span style="background:%s;color:%s;border-radius:999px;padding:4px 12px;font:700 13px %s;white-space:nowrap">%s</span>' % (bg, fg, PARENT_FONT, t)
def bar(done, total):
    return ('<div style="height:10px;border-radius:999px;background:#F3EDF9;overflow:hidden"><div style="width:%d%%;height:100%%;background:%s;border-radius:999px"></div></div>') % (round(100 * done / total), PUR)
def ar(n): return ''.join(AR[int(c)] for c in str(n))

# ---------- 1. grown-up check ----------
gate = ('<div dir="rtl" style="width:1280px;height:720px;position:relative;overflow:hidden;font-family:%s;color:%s;background:#F8F6FC">'
        '<div style="position:absolute;top:50%%;left:50%%;width:520px;transform:translate(-50%%,-50%%)">%s</div>'
        '<button style="position:absolute;top:24px;right:24px;display:flex;align-items:center;gap:8px;background:#fff;border:2px solid %s;border-radius:999px;padding:10px 18px;font:700 16px %s;color:%s">%sرجوع</button></div>') % (
    PARENT_FONT, INK,
    card('<div style="display:flex;flex-direction:column;align-items:center;gap:16px;text-align:center;padding:14px 10px">'
         '<span style="width:72px;height:72px;border-radius:22px;background:#EDE6F9;display:grid;place-items:center">%s</span>'
         '<h1 style="margin:0;font:800 30px/1.4 %s;color:%s">ركن الأهل</h1>'
         '<p style="margin:0;font:500 17px/1.8 %s;color:%s">هذه المنطقة للكبار فقط.<br>اكتب كلمة مرور حساب العائلة للمتابعة.</p>'
         '<div style="display:flex;align-items:center;gap:8px;background:#F8F6FC;border-radius:999px;padding:6px 14px;font:700 14px Alexandria,sans-serif;color:#240F60"><span style="color:#706781;font-weight:500">الحساب:</span><span dir="ltr">a•••••@example.com</span></div>'
         '<div style="width:100%%;box-sizing:border-box;border:2px solid %s;border-radius:16px;padding:14px 18px;text-align:right;display:flex;align-items:center;gap:10px">%s'
         '<span style="font:800 22px %s;letter-spacing:4px;color:%s">••••••••</span></div>'
         '<button style="width:100%%;background:%s;color:#fff;border:0;border-radius:16px;padding:15px;font:800 18px %s;box-shadow:0 4px 0 %s">دخول</button>'
         '<span style="font:500 14px %s;color:%s">نسيت كلمة المرور؟ ستصلك رسالة على بريدك المسجّل.</span></div>' % (
             svg(IC['lock'], PUR, 36), HEAD, INK, PARENT_FONT, MUTED, PUR, svg(IC['lock'], MUTED, 20), PARENT_FONT, INK, PUR, PARENT_FONT, INK, PARENT_FONT, MUTED)),
    BORDER, PARENT_FONT, INK, svg(IC['back'], INK, 18))

# ---------- 2. home: my children ----------
KIDS2 = [('fennec', 'لولو', '٦–٨ سنوات', 'صور', 4, 'الوحدة ٢: بيت سلمى', 1, 'اليوم'),
         ('turtle_cool', 'سمسم', '٩–١٢ سنة', 'أرقام', 9, 'الوحدة ٣: بيت الجدّة نور', 2, 'أمس'),
         ('owl', 'زيزو', '٦–٨ سنوات', 'صور', 1, 'الوحدة ١: بوّابة الحيّ', 0, 'منذ ٣ أيام')]
def kid(av, name, band, pin, done, unit, badges, last):
    return card(
        '<div style="display:flex;align-items:center;gap:14px">%s<div style="flex:1"><b style="display:block;font:800 22px %s;color:%s">%s</b>'
        '<div style="display:flex;gap:6px;margin-top:4px">%s%s</div></div></div>'
        '<div style="display:flex;flex-direction:column;gap:8px"><div style="display:flex;justify-content:space-between;font:700 14px %s;color:%s"><span>المستوى الأول</span><span>%s من ١٨ درسًا</span></div>%s'
        '<span style="font:500 14px %s;color:%s">الآن في %s</span></div>'
        '<div style="display:flex;gap:10px">'
        '<div style="flex:1;background:#FFF8E6;border-radius:14px;padding:10px;display:flex;align-items:center;gap:8px;white-space:nowrap;font:700 14px %s;color:%s">%s%s</div>'
        '<div style="flex:1;background:#F8F6FC;border-radius:14px;padding:10px;display:flex;align-items:center;gap:8px;white-space:nowrap;font:700 14px %s;color:%s">%s%s</div></div>'
        '<button style="background:#fff;border:2px solid %s;border-radius:14px;padding:10px;font:800 15px %s;color:%s">الإعدادات والتفاصيل</button>' % (
            avatar(av, 72), HEAD, INK, name, chip(band), chip('رمز: ' + pin, '#F3F1F6', MUTED),
            PARENT_FONT, INK, ar(done), bar(done, 18), PARENT_FONT, MUTED, unit,
            PARENT_FONT, INK, svg(IC['star'], '#E09A00', 18), {0:'لا شارات بعد',1:'شارة واحدة',2:'شارتان'}.get(badges, ar(badges)+' شارات'), PARENT_FONT, INK, svg(IC['clock'], MUTED, 18), last,
            BORDER, PARENT_FONT, PUR),
        'flex:1;display:flex;flex-direction:column;gap:16px')
home = shell('kids',
    '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:18px">'
    '<div><h1 style="margin:0;font:800 30px/1.4 %s;color:%s">أطفالي</h1><p style="margin:0;font:500 15px %s;color:%s">تقدّم كلّ طفل وحده، بلا مقارنة بين الإخوة.</p></div>'
    '<button style="display:flex;align-items:center;gap:8px;background:%s;color:#fff;border:0;border-radius:14px;padding:12px 18px;font:800 16px %s;box-shadow:0 4px 0 %s">%sإضافة طفل</button></div>' % (
        HEAD, INK, PARENT_FONT, MUTED, PUR, PARENT_FONT, INK, svg(IC['plus'], '#fff', 18)) +
    '<div style="display:flex;gap:18px">%s</div>' % ''.join(kid(*k) for k in KIDS2) +
    '<div style="margin-top:18px">' + card(
        '<div style="display:flex;align-items:center;gap:18px"><span style="width:56px;height:56px;flex:none;border-radius:18px;background:#FFF0E3;display:grid;place-items:center">%s</span>'
        '<div style="flex:1"><div style="display:flex;align-items:center;gap:8px">%s<b style="font:800 19px %s;color:%s">نشاط هذا الأسبوع مع لولو: كمبيوتر من خيالي</b></div>'
        '<p style="margin:4px 0 0;font:500 15px/1.7 %s;color:%s">ارسموا معًا كمبيوترًا من خيالها، واكتبوا أسماء أجزائه، ثم قارنوه بجهاز حقيقي في البيت.</p></div>'
        '<button style="background:#FFF0E3;border:0;border-radius:14px;padding:12px 16px;font:800 15px %s;color:#8A3D00;white-space:nowrap">عرض الخطوات</button></div>' % (
            svg(IC['home'], ORG, 30), chip('من الدرس ١-٤', '#FFF0E3', '#8A3D00'), HEAD, INK, PARENT_FONT, MUTED, PARENT_FONT)) + '</div>')

# ---------- 3. one child's settings ----------
def row(title, sub, ctl):
    return ('<div style="display:flex;align-items:center;gap:16px;padding:12px 0;border-bottom:2px solid #F3EDF9">'
            '<div style="flex:1"><b style="display:block;margin-bottom:6px;font:800 16px/1.5 %s;color:%s">%s</b><span style="display:block;font:500 14px/1.7 %s;color:%s">%s</span></div>%s</div>') % (
        PARENT_FONT, INK, title, PARENT_FONT, MUTED, sub, ctl)
def seg(opts, on):
    return '<div style="display:flex;background:#F3EDF9;border-radius:12px;padding:4px;gap:4px">%s</div>' % ''.join(
        '<span style="padding:8px 14px;border-radius:9px;font:700 14px %s;%s">%s</span>' % (PARENT_FONT, 'background:#fff;color:%s;box-shadow:0 2px 0 %s' % (PUR, BORDER) if o == on else 'color:%s' % MUTED, o) for o in opts)
def toggle(on):
    return '<span style="width:52px;height:30px;border-radius:999px;background:%s;position:relative;flex:none"><span style="position:absolute;top:3px;%s:3px;width:24px;height:24px;border-radius:50%%;background:#fff"></span></span>' % (
        GREEN if on else '#D6D0E0', 'left' if on else 'right')
def linkbtn(t, c=PUR, bd=BORDER):
    return '<button style="background:#fff;border:2px solid %s;border-radius:12px;padding:9px 14px;font:800 14px %s;color:%s;white-space:nowrap">%s</button>' % (bd, PARENT_FONT, c, t)
def kv(k, v):
    return '<div style="display:flex;justify-content:space-between;gap:12px;padding:7px 0;border-bottom:2px solid #F3EDF9;font:500 15px %s"><span style="color:%s">%s</span><b style="color:%s;font-weight:700">%s</b></div>' % (PARENT_FONT, MUTED, k, INK, v)
settings = shell('kids',
    '<div style="display:flex;align-items:center;gap:10px;margin-bottom:14px;font:700 15px %s;color:%s">%s<span>أطفالي</span><span>/</span><b style="color:%s">لولو</b></div>' % (
        PARENT_FONT, MUTED, svg(IC['back'], MUTED, 16), INK) +
    '<div style="display:flex;gap:18px;align-items:flex-start">' +
    card('<div style="display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center">%s<b style="font:800 24px %s;color:%s">لولو</b>%s</div>'
         '<div style="margin-top:12px">%s%s%s%s</div>'
         '<button style="width:100%%;margin-top:12px;background:#fff;border:2px solid %s;border-radius:12px;padding:9px;font:800 14px %s;color:%s">تعديل البيانات</button>'
         '<div style="margin-top:12px;background:#F8F6FC;border-radius:14px;padding:10px 12px;display:flex;gap:8px;align-items:flex-start"><span style="flex:none;display:block;width:20px">%s</span>'
         '<p style="margin:0;font:500 12.5px/1.75 %s;color:%s">الاسم على الشهادة محفوظ ومشفّر، ولا يظهر داخل المنصة. وما يكتبه طفلك في التأمّل لا يُحفَظ.</p></div>' % (
             avatar('fennec', 96), HEAD, INK, chip('٦–٨ سنوات'),
             kv('على الشهادة', 'ليلى محمد أحمد'), kv('العمر', '٧ سنوات'), kv('الصف', 'الثاني الابتدائي'), kv('المدرسة', 'مدرسة النصر'),
             BORDER, PARENT_FONT, PUR, svg(IC['eyeoff'], PUR, 20), PARENT_FONT, MUTED), 'width:280px;flex:none;padding:18px 18px') +
    card('<h2 style="margin:0 0 4px;font:800 21px %s;color:%s">إعدادات الطفل</h2>' % (HEAD, INK) +
         row('الفئة العمرية', 'تغيّر حجم الخط والأزرار وطريقة الرمز السرّي المقترحة.', seg(['٦–٨', '٩–١٢'], '٦–٨')) +
         row('طريقة الرمز السرّي', 'الصور أسهل للصغار، والأرقام للأكبر سنًّا.', seg(['صور', 'أرقام'], 'صور')) +
         row('تغيير الرمز السرّي', 'إذا نسيه طفلك أو عرفه أحد غيره.', linkbtn('تعيين رمز جديد')) +
         row('الاسم عند التحقّق من الشهادة', 'يظهر مع المستوى والتاريخ فقط لمن يمسح الرمز. إذا أوقفته تظهر الشهادة صحيحة بلا اسم.', toggle(True)) +
         row('القراءة بصوت عالٍ', 'تُقرأ الجمل تلقائيًا مع إضاءة الكلمة.', toggle(True)) +
         row('المؤثرات الصوتية', 'أصوات الاحتفال والنقر داخل الدروس.', toggle(True)) +
         '<div style="display:flex;align-items:center;gap:16px;padding-top:14px"><div style="flex:1"><b style="display:block;margin-bottom:6px;font:800 16px/1.5 %s;color:#B3261E">حذف ملف الطفل</b>'
         '<span style="display:block;font:500 14px/1.7 %s;color:%s">يحذف تقدّمه وشاراته وإبداعاته نهائيًا من خوادمنا.</span></div>%s</div>' % (
             PARENT_FONT, PARENT_FONT, MUTED, linkbtn('حذف نهائي', '#B3261E', '#F3C4C1')), 'flex:1') +
    '</div>')

save('Parents-1-Gate', 'ركن الأهل: تأكيد الكبار', gate)
save('Parents-2-Home', 'ركن الأهل: أطفالي', home)
save('Parents-3-Child', 'ركن الأهل: إعدادات الطفل', settings)

# ---------- 4. privacy & data ----------
def li(t, ok=True):
    mark = ('<span style="width:24px;height:24px;flex:none;border-radius:50%%;background:%s;display:grid;place-items:center">%s</span>') % (
        '#E6F7EF' if ok else '#F3F1F6', svg('<path d="M5 12.5l4.5 4.5L19 7.5"></path>', GREEN, 15, 3) if ok else svg('<path d="M6 6l12 12M18 6L6 18"></path>', MUTED, 14, 3))
    return '<li style="display:flex;align-items:center;gap:10px;font:500 15px/1.5 %s;color:%s">%s%s</li>' % (PARENT_FONT, INK, mark, t)
def ul(items, ok, cols=1):
    return '<ul style="list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(%d,1fr);gap:7px 16px">%s</ul>' % (cols, ''.join(li(t, ok) for t in items))
def h3(t, sub=None):
    return ('<h2 style="margin:0 0 %dpx;font:800 19px/1.5 %s;color:%s">%s</h2>' % (6 if sub else 14, HEAD, INK, t) +
            ('<p style="margin:0 0 14px;font:500 14px/1.7 %s;color:%s">%s</p>' % (PARENT_FONT, MUTED, sub) if sub else ''))
privacy = shell('shield',
    '<div style="margin-bottom:12px"><h1 style="margin:0;font:800 30px/1.4 %s;color:%s">الخصوصية والبيانات</h1>'
    '<p style="margin:2px 0 0;font:500 15px %s;color:%s">ما نحفظه ولماذا، وما لا نجمعه أبدًا، وتحكّمك الكامل في بيانات عائلتك.</p></div>' % (HEAD, INK, PARENT_FONT, MUTED) +
    '<div style="display:flex;gap:16px;margin-bottom:16px">' +
    card(h3('عنك (وليّ الأمر)') + ul(['الاسم والبريد الإلكتروني', 'البلد والمدينة', 'واتساب (اختياري، بموافقتك)'], True) +
         '<p style="margin:12px 0 0;font:500 13px/1.7 %s;color:%s">رسائل واتساب لا تحمل أيّ بيانات عن طفلك.</p>' % (PARENT_FONT, MUTED), 'flex:1') +
    card(h3('عن كلّ طفل') + ul(['الاسم في المنصة والأفاتار', 'الاسم على الشهادة (مشفّرًا)', 'العمر والصف الدراسي', 'المدرسة (اختياري، للإحصاءات)', 'الرمز السرّي (مشفّرًا)', 'التقدّم والشارات وإبداعاته'], True), 'flex:1.25') +
    card(h3('ما لا نجمعه أبدًا') + ul(['وثائق هويته', 'صورته أو صوته', 'موقعه الدقيق', 'هاتفه أو بريده', 'ما يكتبه في التأمّل', 'إعلانات أو تتبّع'], False), 'flex:1') +
    '</div><div style="display:flex;gap:16px">' +
    card(h3('سجلّ الموافقة', 'أنت أنشأت الحساب ووافقت عليه، ولا يسجّل الأطفال بأنفسهم.') +
         kv('نوع الموافقة', 'موافقة وليّ الأمر') + kv('النسخة', 'سياسة الخصوصية ١٫٠') + kv('التاريخ', '١ ديسمبر ٢٠٢٦') + kv('رسائل واتساب', 'موافق') +
         '<div style="margin-top:12px">%s</div>' % linkbtn('قراءة سياسة الخصوصية'), 'flex:1') +
    card(h3('بياناتك تحت تحكّمك') +
         '<div style="display:flex;align-items:center;gap:14px;padding-bottom:14px;border-bottom:2px solid #F3EDF9">'
         '<div style="flex:1"><b style="display:block;margin-bottom:6px;font:800 16px/1.5 %s;color:%s">تنزيل بيانات العائلة</b><span style="display:block;font:500 14px/1.7 %s;color:%s">ملف بكلّ ما نحفظه عن أطفالك.</span></div>%s</div>'
         '<div style="display:flex;align-items:center;gap:14px;padding-top:14px">'
         '<div style="flex:1"><b style="display:block;margin-bottom:6px;font:800 16px/1.5 %s;color:#B3261E">حذف الحساب بالكامل</b><span style="display:block;font:500 14px/1.7 %s;color:%s">يحذف حسابك وكلّ ملفات الأطفال نهائيًا، ويُطلب تأكيد بكلمة المرور.</span></div>%s</div>' % (
             PARENT_FONT, INK, PARENT_FONT, MUTED, linkbtn('تنزيل'), PARENT_FONT, PARENT_FONT, MUTED, linkbtn('حذف الحساب', '#B3261E', '#F3C4C1')), 'flex:1') +
    '</div>')
save('Parents-4-Privacy', 'ركن الأهل: الخصوصية والبيانات', privacy)
