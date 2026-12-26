import sys, json
sys.path.insert(0, '/home/claude/tools')
from gen_pm_lib import *

NAMES = ['حسابك', 'الموافقة', 'طفلك', 'الرمز السرّي']


def stepper(cur):
    out = ''
    for i, n in enumerate(NAMES, 1):
        if i < cur:
            c = f'<span style="width:28px;height:28px;flex:none;border-radius:50%;background:{GREEN};display:grid;place-items:center">{ic("check", 16, "#fff", 3)}</span>'
        elif i == cur:
            c = (f'<span style="display:flex;align-items:center;gap:8px;flex:none"><span style="width:28px;height:28px;border-radius:50%;background:{PUR};color:#fff;'
                 f'display:grid;place-items:center;font:800 14px Alexandria,sans-serif">{"١٢٣٤"[i - 1]}</span><b style="font:800 15px Alexandria,sans-serif;color:{DEEP}">{n}</b></span>')
        else:
            c = (f'<span style="width:28px;height:28px;flex:none;border-radius:50%;background:#fff;border:2px solid {BORDER};box-sizing:border-box;color:{MUTED};'
                 f'display:grid;place-items:center;font:800 13px Alexandria,sans-serif">{"١٢٣٤"[i - 1]}</span>')
        out += c
        if i < 4:
            col = GREEN if i < cur else BORDER
            out += f'<span style="flex:1;height:2px;background:{col};min-width:8px"></span>'
    return f'<div style="display:flex;align-items:center;gap:6px;padding:14px 20px 4px">{out}</div>'


def signup(cur, content, primary, secondary):
    head = (f'<header style="flex:none;height:60px;display:flex;align-items:center;gap:10px;padding:0 20px;background:#fff;box-shadow:0 1px 0 {BORDER}">'
            f'<span style="width:34px;height:34px;border-radius:11px;background:{LILAC};display:grid;place-items:center;overflow:hidden"><img src="/_blob/{SAWI["av"]}" alt="" style="width:100%;height:100%;object-fit:cover"></span>'
            f'<b style="font:800 18px {BAL};color:{DEEP}">عالم تساوي</b></header>')
    main = f'<main style="flex:1;display:flex;flex-direction:column;gap:16px;padding:14px 20px 22px">{content}</main>'
    foot = (f'<footer style="flex:none;background:#fff;box-shadow:0 -1px 0 {BORDER};padding:12px 20px 18px;display:flex;flex-direction:column;align-items:center;gap:6px">'
            f'{primary}<span style="font:800 15px Alexandria,sans-serif;color:{PUR};height:40px;display:grid;place-items:center">{secondary}</span></footer>')
    return head + stepper(cur) + main + foot


def title_block(t, s):
    return f'<div style="display:flex;flex-direction:column;gap:4px;padding-top:6px">{h1(t, 26)}{sub(s)}</div>'


# ---------------- SIGNUP ----------------
def s1():
    welcome = card(
        f'<div style="display:flex;align-items:center;gap:14px"><img src="/_blob/{SAWI["idle"]}" alt="" style="height:76px;flex:none">'
        f'<div style="display:flex;flex-direction:column;gap:2px"><b style="font:800 16.5px {BAL};color:{DEEP}">أهلًا بكم في عالم تساوي!</b>'
        f'{p("منصة غير ربحية تعلّم الأطفال من ٦ إلى ١٢ سنة استخدام التكنولوجيا بأمان.", 13)}</div></div>',
        pad='12px 16px', extra=f'background:{LILAC};box-shadow:none')
    form = (title_block('أنشئ حساب العائلة', 'حساب واحد لوليّ الأمر، تضيف إليه أطفالك بعد ذلك.')
            + f'<div style="display:flex;flex-direction:column;gap:14px">'
            + field('الاسم الكامل', 'أحمد فوزي محمد')
            + field('البريد الإلكتروني', 'ahmed@example.com', dir_ltr=True)
            + field('كلمة المرور', '••••••••••', hint='٨ أحرف على الأقل، منها رقم.', icon='lock')
            + field('البلد', 'مصر', chev=True)
            + field('المدينة أو المحافظة', 'الإسكندرية', optional=True, chev=True)
            + field('رقم واتساب', '+20 10 1234 5678', optional=True, focus=True, dir_ltr=True)
            + '</div>'
            + checkbox('<b style="color:#240F60">أوافق على استلام رسائل المتابعة على واتساب.</b> لا تحتوي الرسائل أيّ بيانات عن أطفالي، ويمكنني إيقافها في أي وقت.'))
    return signup(1, welcome + form, btn('التالي', icon_after='next'), 'لديك حساب؟ سجّل الدخول')


def s2():
    safe = card(
        f'<div style="display:flex;align-items:center;gap:10px">{ic("shield", 24, PUR)}{h2("أمان أطفالك أولًا")}</div>'
        + check_row('لا إعلانات ولا أدوات تتبّع') + check_row('لا كاميرا ولا ميكروفون')
        + check_row('لا روابط خارجية للأطفال') + check_row('لا مقارنة ولا ترتيب بين الأطفال'),
        gap=10, extra=f'background:{LILAC};box-shadow:none')
    keep = card(h2('ما نحفظه عن طفلك') + check_row('الاسم في المنصة والأفاتار') + check_row('الاسم على الشهادة')
                + check_row('العمر والصف، والمدرسة (اختياري)') + check_row('التقدّم والشارات'), gap=10)
    never = card(h2('ما لا نجمعه أبدًا') + check_row('هاتفه أو بريده', 'no') + check_row('صورته أو صوته', 'no')
                 + check_row('موقعه الدقيق', 'no') + check_row('ما يكتبه في التأمّل', 'no'), gap=10)
    checks = (f'<div style="display:flex;flex-direction:column;gap:14px">'
              + checkbox('أنا وليّ أمر الأطفال الذين سأضيفهم، وعمري ١٨ سنة أو أكثر.')
              + checkbox(f'قرأت <u style="color:{PUR};font-weight:700">سياسة الخصوصية</u> وأوافق على معالجة بيانات أطفالي كما هو موضّح.')
              + checkbox('أعرف أن الاسم الذي أكتبه للشهادة يُطبع عليها ويظهر لمن يتحقّق منها، وأستطيع تنزيل بيانات أطفالي أو حذفها في أي وقت.')
              + p('سياسة الخصوصية، الإصدار ١٫٠. نحفظ نوع موافقتك ونسختها وتاريخها في سجلّ الموافقة.', 12.5) + '</div>')
    return signup(2, title_block('موافقة وليّ الأمر', 'قبل إضافة أطفالك، اقرأ ما نحفظه عنهم ووافق عليه. الأطفال لا يسجّلون بأنفسهم.')
                  + safe + keep + never + checks, btn('أوافق وأتابع', icon_after='next'), 'رجوع')


def s3():
    prev = (f'<div style="display:flex;flex-direction:column;align-items:center;gap:6px">{avatar("fennec", 96, 6)}'
            f'<b style="font:800 20px {BAL};color:{DEEP}">لولو</b>{p("٧ سنوات · الصف الثاني", 13, PUR, 700)}</div>')
    av_cells = ''
    for i, k in enumerate(['fennec', 'camel', 'hoopoe', 'turtle', 'owl', 'cat']):
        sel = i == 0
        ring = f'box-shadow:0 0 0 3px {PUR}' if sel else ''
        av_cells += f'<span style="display:grid;place-items:center;border-radius:50%;{ring}">{avatar(k, 80, 5)}</span>'
    picker = card(f'<div style="display:flex;align-items:center;justify-content:space-between">{h2("اختر الأفاتار")}</div>'
                  + seg(['للصغار', 'للأكبر سنًّا'], 0)
                  + f'<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;justify-items:center;padding:4px 0">{av_cells}</div>', gap=12)
    form = (f'<div style="display:flex;flex-direction:column;gap:14px">'
            + field('اسم طفلك في المنصة', 'لولو', hint='اسمه أو لقب يحبّه. يراه طفلك في كل الشاشات.')
            + field('العمر', '٧ سنوات', hint='يحدّد حجم الخط والأزرار وطريقة الرمز السرّي.', chev=True)
            + field('الصف الدراسي', 'الثاني الابتدائي', hint='لتحسين المحتوى والإحصاءات العامة.', chev=True)
            + field('المدرسة', 'مدرسة النصر · الإسكندرية', optional=True, icon='search', hint='نقترح المدارس المضافة، والجديدة تُراجَع قبل اعتمادها.')
            + '</div>')
    cert = card(checkbox('<b style="color:#240F60">أريد اسمًا مختلفًا على الشهادة</b>')
                + field('الاسم على الشهادة', 'ليلى محمد أحمد', hint='يُطبع على الشهادة ويظهر عند التحقّق منها.', icon='lock'),
                gap=14, extra=f'background:{CREAM};box-shadow:none;border:2px solid {BORDER}')
    return signup(3, title_block('أضف طفلك', 'يمكنك إضافة باقي أطفالك بعد ذلك، أو من ركن الأهل في أي وقت.') + prev + picker + form + cert,
                  btn('التالي: الرمز السرّي', icon_after='next'), 'رجوع')


def s4():
    sv = pic_icons()
    sel = {0, 4, 8}
    grid = ''
    for i, s in enumerate(sv):
        s2_ = s.replace('width="48" height="48"', 'width="52" height="52"')
        on = i in sel
        bd = f'3px solid {PUR}' if on else f'3px solid {BORDER}'
        grid += (f'<span style="height:92px;border-radius:22px;background:#fff;border:{bd};box-sizing:border-box;display:grid;place-items:center;'
                 f'box-shadow:0 5px 0 {"#B9A2E6" if on else BORDER}">{s2_}</span>')
    chosen = ''
    for i in [0, 4, 8]:
        chosen += (f'<span style="width:64px;height:64px;border-radius:18px;background:#fff;border:3px solid {PUR};box-sizing:border-box;display:grid;place-items:center">'
                   + sv[i].replace('width="48" height="48"', 'width="40" height="40"') + '</span>')
    main = (title_block('اختاروا رمز لولو السرّي معًا', 'اجلس مع طفلك، ودعه يختار ثلاث صور بالترتيب ويحفظها. لا تكتبوها في مكان ظاهر.')
            + f'<div style="display:flex;align-items:center;justify-content:space-between;gap:10px"><b style="font:800 15px Alexandria,sans-serif;color:{DEEP}">نوع الرمز</b>'
              f'<div style="width:170px">{seg(["صور", "أرقام"], 0)}</div></div>'
            + p('مقترح للصف الثاني', 12.5)
            + f'<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px">{grid}</div>'
            + f'<div style="display:flex;flex-direction:column;align-items:center;gap:8px"><div style="display:flex;gap:12px">{chosen}</div>'
              f'<span style="display:flex;align-items:center;gap:6px;font:800 14px Alexandria,sans-serif;color:{GREEN_T}">{ic("check", 16, GREEN, 3)}تمّ اختيار ٣ صور</span></div>'
            + card(f'<div style="display:flex;align-items:center;gap:12px"><img src="/_blob/{SAWI["cel"]}" alt="" style="height:96px;flex:none">'
                   f'<div style="display:flex;flex-direction:column;gap:4px"><b style="font:800 16.5px {BAL};color:{DEEP}">كلّ شيء جاهز تقريبًا!</b>'
                   f'{p("بعد هذه الخطوة سلّموا الجهاز للولو: تضغط على صورتها، ثم تختار صورها الثلاث بالترتيب.", 13)}</div></div>',
                   pad='12px 14px', extra=f'background:{LILAC};box-shadow:none'))
    return signup(4, main, btn('تمّ! ابدأ مع لولو', icon_after='next'), 'رجوع')


# ---------------- PARENTS ----------------
TABS = [('people', 'أطفالي'), ('home', 'أنشطة بلا شاشة'), ('shield', 'الخصوصية'), ('gear', 'إعدادات الحساب')]


def tabbar(active):
    out = ''
    for i, (icn, lab) in enumerate(TABS):
        on = i == active
        col = PUR if on else MUTED
        pill = f'background:{LILAC}' if on else ''
        out += (f'<span style="flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;padding:6px 0 0">'
                f'<span style="width:58px;height:32px;border-radius:16px;display:grid;place-items:center;{pill}">{ic(icn, 24, col, 2.2)}</span>'
                f'<span style="font:{800 if on else 500} 11.5px Alexandria,sans-serif;color:{col};white-space:nowrap">{lab}</span></span>')
    return (f'<nav style="flex:none;background:#fff;box-shadow:0 -1px 0 {BORDER};display:flex;padding:4px 6px 20px;height:76px;box-sizing:border-box">{out}</nav>')


def topbar(title=None, crumbs=None):
    if crumbs:
        cs = ''
        for i, c in enumerate(crumbs):
            last = i == len(crumbs) - 1
            cs += (f'<span style="font:{800 if last else 500} 15px Alexandria,sans-serif;color:{DEEP if last else MUTED}">{c}</span>')
            if not last:
                cs += ic('next', 14, MUTED, 2.4)
        return (f'<header style="flex:none;height:60px;display:flex;align-items:center;gap:8px;padding:0 14px;background:#fff;box-shadow:0 1px 0 {BORDER}">'
                f'<span style="width:40px;height:40px;border-radius:12px;background:{LILAC};display:grid;place-items:center">{ic("back", 20, PUR, 2.6)}</span>{cs}</header>')
    return (f'<header style="flex:none;height:60px;display:flex;align-items:center;gap:10px;padding:0 20px;background:#fff;box-shadow:0 1px 0 {BORDER}">'
            f'<span style="width:38px;height:38px;border-radius:12px;background:{PUR};display:grid;place-items:center">{ic("shield", 22, "#fff", 2.2)}</span>'
            f'<div style="display:flex;flex-direction:column;line-height:1.25"><b style="font:800 17px {BAL};color:{DEEP}">ركن الأهل</b>{p("عالم تساوي", 12)}</div></header>')


def pscreen(tab, content, top=None, crumbs=None):
    main = f'<main style="flex:1;display:flex;flex-direction:column;gap:14px;padding:18px 16px 22px">{content}</main>'
    return topbar(crumbs=crumbs) + main + tabbar(tab) if crumbs else topbar() + main + tabbar(tab)


def ptitle(t, s):
    return f'<div style="display:flex;flex-direction:column;gap:2px;padding:0 4px">{h1(t, 26)}{sub(s, 14)}</div>'


def p1():
    body = (f'<header style="flex:none;height:60px;display:flex;align-items:center;padding:0 14px">'
            f'<span style="height:40px;padding:0 14px;border-radius:999px;background:#fff;border:2px solid {BORDER};display:flex;align-items:center;gap:6px;font:800 14px Alexandria,sans-serif;color:{DEEP}">{ic("back", 14, DEEP, 2.6)}رجوع</span></header>'
            f'<main style="flex:1;display:flex;flex-direction:column;justify-content:center;padding:0 20px 80px">'
            + card(f'<div style="display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center">'
                   f'<span style="width:64px;height:64px;border-radius:20px;background:{LILAC};display:grid;place-items:center">{ic("lock", 32, PUR, 2.2)}</span>'
                   f'{h1("ركن الأهل", 28)}{p("هذه المنطقة للكبار فقط.", 15)}{p("اكتب كلمة مرور حساب العائلة للمتابعة.", 15)}'
                   f'<span style="background:{CREAM};border-radius:999px;padding:5px 14px;font:500 13px Alexandria,sans-serif;color:{MUTED}">الحساب: <span dir="ltr">a•••••@example.com</span></span></div>'
                   + f'<span style="height:54px;box-sizing:border-box;border:2px solid {PUR};border-radius:14px;background:#fff;display:flex;align-items:center;gap:10px;padding:0 14px;font:500 18px Alexandria,sans-serif;color:{INK}">{ic("lock", 18, MUTED)}<span style="flex:1;letter-spacing:2px">••••••••</span></span>'
                   + btn('دخول') + f'<div style="text-align:center">{p("نسيت كلمة المرور؟ ستصلك رسالة على بريدك المسجّل.", 12.5)}</div>',
                   pad='24px 20px', gap=14) + '</main>')
    return body


def child_card(av, name, band, pin, done, lesson_txt, badges, when):
    frac = done / 18
    return card(
        f'<div style="display:flex;align-items:center;gap:14px">{avatar(av, 64, 5)}<div style="flex:1;display:flex;flex-direction:column;gap:6px">'
        f'<b style="font:800 21px {BAL};color:{DEEP}">{name}</b><div style="display:flex;gap:6px">{chip(band)}{chip(pin, "#F3EFF8", MUTED)}</div></div></div>'
        f'<div style="display:flex;flex-direction:column;gap:6px"><div style="display:flex;justify-content:space-between;font:800 14px Alexandria,sans-serif;color:{DEEP}"><span>المستوى الأول</span><span>{str(done).translate(str.maketrans('0123456789','٠١٢٣٤٥٦٧٨٩'))} من ١٨ درسًا</span></div>'
        f'<div style="height:10px;border-radius:999px;background:#F1EBFA;overflow:hidden"><div style="height:100%;width:{max(frac, .06) * 100:.0f}%;background:{PUR};border-radius:999px"></div></div>'
        f'{p(lesson_txt, 13)}</div>'
        f'<div style="display:flex;gap:8px">{chip(badges, "#FFF6DD", "#8A5A00", 13, "star")}{chip(when, "#F3EFF8", MUTED, 13, "clock")}</div>'
        + btn('الإعدادات والتفاصيل', kind='outline', h=48, size=16), gap=12)


def p2():
    head = (f'<div style="display:flex;align-items:flex-end;justify-content:space-between;gap:10px;padding:0 4px">'
            f'<div style="display:flex;flex-direction:column;gap:2px;flex:1">{h1("أطفالي", 26)}{sub("تقدّم كلّ طفل وحده، بلا مقارنة بين الإخوة.", 13.5)}</div>'
            f'<span style="flex:none">{btn("إضافة طفل", icon="plus", full=False, h=44, size=15)}</span></div>')
    week = card(
        f'<div style="display:flex;align-items:center;gap:10px"><span style="width:44px;height:44px;border-radius:14px;background:#FFF0E3;display:grid;place-items:center">{ic("home", 24, "#FE7101")}</span>'
        f'{chip("من الدرس ١-٤", "#FFF0E3", "#8A3E00")}</div>'
        f'{h2("نشاط هذا الأسبوع مع لولو: كمبيوتر من خيالي", 16.5)}{p("ارسموا معًا كمبيوترًا من خيالها، واكتبوا أسماء أجزائه، ثم قارنوه بجهاز حقيقي في البيت.", 13.5)}'
        + btn('عرض الخطوات', kind='outline', h=48, size=16, ), gap=10)
    cards = (child_card('fennec', 'لولو', '٦–٨ سنوات', 'رمز: صور', 4, 'الآن في الوحدة ٢: بيت سلمى', 'شارة واحدة', 'اليوم')
             + child_card('turtle_cool', 'سمسم', '٩–١٢ سنة', 'رمز: أرقام', 9, 'الآن في الوحدة ٣: بيت الجدّة نور', 'شارتان', 'أمس')
             + child_card('owl', 'زيزو', '٦–٨ سنوات', 'رمز: صور', 1, 'الآن في الوحدة ١: بوّابة الحيّ', 'لا شارات بعد', 'منذ ٣ أيام'))
    return pscreen(0, head + cards + week)


def toggle_row(t, d, on=True, border=True):
    b = 'border-bottom:1.5px solid #F3EDF9;' if border else ''
    return (f'<div style="display:flex;align-items:center;gap:12px;padding:12px 0;{b}"><div style="flex:1;display:flex;flex-direction:column;gap:2px">{h2(t, 15.5)}{p(d, 13)}</div>{toggle(on)}</div>')


def p3():
    prof = card(
        f'<div style="display:flex;flex-direction:column;align-items:center;gap:6px">{avatar("fennec", 96, 6)}<b style="font:800 24px {BAL};color:{DEEP}">لولو</b>{chip("٦–٨ سنوات")}</div>'
        + row_kv('على الشهادة', 'ليلى محمد أحمد') + row_kv('العمر', '٧ سنوات') + row_kv('الصف', 'الثاني الابتدائي') + row_kv('المدرسة', 'مدرسة النصر', border=False)
        + btn('تعديل البيانات', kind='outline', h=46, size=15.5)
        + f'<div style="display:flex;gap:10px;background:{CREAM};border-radius:14px;padding:10px 12px">{ic("eyeoff", 20, MUTED)}{p("الاسم على الشهادة محفوظ ومشفّر، ولا يظهر داخل المنصة. وما يكتبه طفلك في التأمّل لا يُحفَظ.", 12.5)}</div>', gap=10)
    cert_link = card(f'<div style="display:flex;align-items:center;gap:12px"><div style="flex:1">{h2("الشهادات", 16)}</div>{ic("next", 20, MUTED, 2.4)}</div>', pad='14px 18px')
    sett = card(
        h2('إعدادات الطفل', 18)
        + f'<div style="display:flex;flex-direction:column;gap:8px;padding:6px 0 12px;border-bottom:1.5px solid #F3EDF9">{h2("الفئة العمرية", 15.5)}{p("تغيّر حجم الخط والأزرار وطريقة الرمز السرّي المقترحة.", 13)}{seg(["٦–٨", "٩–١٢"], 0)}</div>'
        + f'<div style="display:flex;flex-direction:column;gap:8px;padding:6px 0 12px;border-bottom:1.5px solid #F3EDF9">{h2("طريقة الرمز السرّي", 15.5)}{p("الصور أسهل للصغار، والأرقام للأكبر سنًّا.", 13)}{seg(["صور", "أرقام"], 0)}</div>'
        + f'<div style="display:flex;flex-direction:column;gap:8px;padding:6px 0 12px;border-bottom:1.5px solid #F3EDF9">{h2("تغيير الرمز السرّي", 15.5)}{p("إذا نسيه طفلك أو عرفه أحد غيره.", 13)}{btn("تعيين رمز جديد", kind="outline", h=44, size=15)}</div>'
        + toggle_row('الاسم عند التحقّق من الشهادة', 'يظهر مع المستوى والتاريخ فقط لمن يمسح الرمز. إذا أوقفته تظهر الشهادة صحيحة بلا اسم.')
        + toggle_row('القراءة بصوت عالٍ', 'تُقرأ الجمل تلقائيًا مع إضاءة الكلمة.')
        + toggle_row('المؤثرات الصوتية', 'أصوات الاحتفال والنقر داخل الدروس.', border=False), gap=0)
    danger = card(f'<div style="display:flex;flex-direction:column;gap:6px">{h2("حذف ملف الطفل", 15.5)}{p("يحذف تقدّمه وشاراته وإبداعاته نهائيًا من خوادمنا.", 13)}</div>' + btn('حذف نهائي', kind='danger', h=46, size=15.5), gap=10)
    return pscreen(0, prof + cert_link + sett + danger, crumbs=['أطفالي', 'لولو'])


def list_card(t, items, kind='ok', note=None):
    return card(h2(t) + ''.join(check_row(i, kind) for i in items) + (f'<div style="padding-top:2px">{p(note, 12.5)}</div>' if note else ''), gap=10)


def p4():
    c1 = list_card('عنك (وليّ الأمر)', ['الاسم والبريد الإلكتروني', 'البلد والمدينة', 'واتساب (اختياري، بموافقتك)'], note='رسائل واتساب لا تحمل أيّ بيانات عن طفلك.')
    c2 = list_card('عن كلّ طفل', ['الاسم في المنصة والأفاتار', 'الاسم على الشهادة (مشفّرًا)', 'العمر والصف الدراسي', 'المدرسة (اختياري، للإحصاءات)', 'الرمز السرّي (مشفّرًا)', 'التقدّم والشارات وإبداعاته'])
    c3 = list_card('ما لا نجمعه أبدًا', ['وثائق هويته', 'صورته أو صوته', 'موقعه الدقيق', 'هاتفه أو بريده', 'ما يكتبه في التأمّل', 'إعلانات أو تتبّع'], 'no')
    log = card(h2('سجلّ الموافقة') + p('أنت أنشأت الحساب ووافقت عليه، ولا يسجّل الأطفال بأنفسهم.', 13)
               + row_kv('نوع الموافقة', 'موافقة وليّ الأمر') + row_kv('النسخة', 'سياسة الخصوصية ١٫٠') + row_kv('التاريخ', '١ ديسمبر ٢٠٢٦') + row_kv('رسائل واتساب', 'موافق', border=False)
               + btn('قراءة سياسة الخصوصية', kind='outline', h=46, size=15.5), gap=8)
    ctl = card(h2('بياناتك تحت تحكّمك')
               + f'<div style="display:flex;flex-direction:column;gap:6px;padding:4px 0 12px;border-bottom:1.5px solid #F3EDF9">{h2("تنزيل بيانات العائلة", 15.5)}{p("ملف بكلّ ما نحفظه عن أطفالك.", 13)}{btn("تنزيل", icon="down", kind="outline", h=44, size=15)}</div>'
               + f'<div style="display:flex;flex-direction:column;gap:6px;padding:12px 0 0"><b style="font:800 15.5px Alexandria,sans-serif;color:{RED_T}">حذف الحساب بالكامل</b>{p("يحذف حسابك وكلّ ملفات الأطفال نهائيًا، ويُطلب تأكيد بكلمة المرور.", 13)}{btn("حذف الحساب", kind="danger", h=44, size=15)}</div>', gap=8)
    return pscreen(2, ptitle('الخصوصية والبيانات', 'ما نحفظه ولماذا، وما لا نجمعه أبدًا، وتحكّمك الكامل في بيانات عائلتك.') + c1 + c2 + c3 + log + ctl)


def cert_preview():
    bs = ''.join(f'<img src="/_blob/{BADGES[k][0]}" alt="" style="height:34px">' for k in ['exp', 'user', 'guard', 'steps'])
    return (f'<div style="width:100%;aspect-ratio:1.414;border-radius:12px;overflow:hidden;display:flex;box-shadow:0 1px 0 {BORDER},0 6px 16px rgba(36,15,96,.12);background:#fff;border:1.5px solid {BORDER};box-sizing:border-box">'
            f'<div style="width:74px;background:linear-gradient(180deg,#3B1A86,#6D2EC1);display:grid;place-items:center"><img src="/_blob/{LOGO_V}" alt="" style="width:54px"></div>'
            f'<div style="flex:1;padding:12px 12px 10px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;text-align:center">'
            f'<span style="background:#FFF0E3;color:#8A3E00;border-radius:999px;padding:2px 10px;font:700 8.5px Alexandria,sans-serif">المستوى الأول · حيّ المستكشفين</span>'
            f'<b style="font:800 20px {BAL};color:{DEEP}">شهادة إتمام</b>'
            f'<span style="font:500 8.5px Alexandria,sans-serif;color:{MUTED}">تفخر منصّة عالم تساوي بأن تمنح هذه الشهادة إلى</span>'
            f'<b style="font:800 18px {BAL};color:{PUR}">ليلى محمد أحمد</b><div style="display:flex;gap:6px">{bs}</div>'
            f'<span style="font:700 8px Alexandria,sans-serif;color:{MUTED};direction:ltr">TSW-L1-7F3K-92QD</span></div></div>')


def p5():
    lv = f'<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">{chip("المستوى الأول", LILAC, PUR, 13.5, "check")}{chip("المستوى الثاني · بعد إتمامه", "#F3EFF8", MUTED, 13.5, "lock")}</div>'
    prev = card(lv + cert_preview() + f'<div style="display:flex;justify-content:space-between">{p("رقم الشهادة", 12.5)}<span dir="ltr" style="font:700 12.5px Alexandria,sans-serif;color:{DEEP}">TSW-L1-7F3K-92QD</span></div>'
                + f'<div style="display:flex;justify-content:space-between">{p("صدرت في", 12.5)}{p("٢ ديسمبر ٢٠٢٦", 12.5, DEEP, 700)}</div>', gap=10)
    share = card(
        f'<div style="display:flex;align-items:center;gap:12px">{avatar("fennec", 56, 4)}<div style="display:flex;flex-direction:column;gap:2px">{h1("شاركوا الفرحة!", 20)}{p("أنهى طفلك المستوى الأول. اطبع شهادته أو أرسلها لأسرتك وأصدقائك.", 13)}</div></div>'
        + btn('طباعة الشهادة', icon='print', h=52, size=17)
        + f'<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">{btn("تنزيل PDF", icon="file", kind="outline", h=46, size=14.5)}{btn("تنزيل صورة", icon="image", kind="outline", h=46, size=14.5)}{btn("مشاركة", icon="share", kind="outline", h=46, size=14.5)}{btn("رابط التحقّق", icon="link", kind="outline", h=46, size=14.5)}</div>'
        + p('المشاركة تتمّ من جهازك أنت، ولا ننشر شيئًا نيابةً عنك.', 12.5), gap=12)
    name = card(
        f'<div style="display:flex;align-items:center;gap:10px"><div style="flex:1;display:flex;flex-direction:column;gap:2px">{p("الاسم على الشهادة", 12.5)}<b style="font:800 17px {BAL};color:{DEEP}">ليلى محمد أحمد</b></div>'
        f'<span style="display:flex;align-items:center;gap:6px;font:800 14px Alexandria,sans-serif;color:{PUR}">{ic("pencil", 16, PUR, 2.4)}تعديل</span></div>'
        f'<div style="display:flex;align-items:center;gap:12px;padding-top:12px;border-top:1.5px solid #F3EDF9"><b style="flex:1;font:800 15px Alexandria,sans-serif;color:{DEEP}">إظهار الاسم عند التحقّق</b>{toggle(True)}</div>', gap=12)
    how = card(f'<div style="display:flex;align-items:center;gap:10px">{ic("shield", 22, PUR)}{h2("كيف يتحقّق أيّ شخص من الشهادة؟", 15.5)}</div>'
               + p('يمسح الرمز المطبوع عليها، فتفتح صفحة تؤكّد أنها صادرة من عالم تساوي، وتعرض الاسم والمستوى والتاريخ فقط. يمكنك إخفاء الاسم من هنا في أي وقت.', 13),
               gap=8, extra=f'background:{LILAC};box-shadow:none')
    return pscreen(0, prev + share + name + how, crumbs=['أطفالي', 'لولو', 'الشهادات'])


def act_card(unit, title, text, meta, done, steps=None, week=False):
    badge_img = {1: 'exp', 2: 'user', 3: 'guard', 4: 'steps'}[unit]
    done_btn = f'<span style="display:inline-flex;align-items:center;gap:6px;height:40px;padding:0 16px;border-radius:12px;background:{GREEN_BG};color:{GREEN_T};font:800 14.5px Alexandria,sans-serif">جرّبناه{ic("check", 16, GREEN, 3)}</span>'
    todo_btn = f'<span style="display:inline-flex;align-items:center;height:40px;padding:0 16px;border-radius:12px;border:2px solid {BORDER};color:{PUR};font:800 14.5px Alexandria,sans-serif">جرّبناه؟</span>'
    top = ''
    if week:
        top = f'<div style="display:flex;gap:6px">{chip("مقترح لهذا الأسبوع", "#FE7101", "#fff", 12, "star")}</div>'
    st = ''
    if steps:
        for i, t in enumerate(steps, 1):
            st += f'<div style="display:flex;gap:10px;align-items:flex-start"><span style="width:24px;height:24px;flex:none;border-radius:50%;background:{LILAC};color:{PUR};display:grid;place-items:center;font:800 13px Alexandria,sans-serif">{"١٢٣"[i - 1]}</span><span style="font:500 13.5px/1.7 Alexandria,sans-serif;color:{INK}">{t}</span></div>'
    inner = (top + f'<div style="display:flex;align-items:center;gap:12px"><img src="/_blob/{BADGES[badge_img][0]}" alt="" style="height:{64 if week else 48}px;flex:none"><div style="flex:1;display:flex;flex-direction:column;gap:3px">'
             f'<div>{chip(f"الوحدة {"١٢٣٤"[unit - 1]}", LILAC, PUR, 12)}</div><b style="font:800 {17 if week else 16}px {BAL};color:{DEEP}">{title}</b></div></div>'
             + p(text, 13.5) + st
             + f'<div style="display:flex;align-items:center;justify-content:space-between;gap:8px"><div style="display:flex;gap:10px">{p(meta[0], 12.5)}{p(meta[1], 12.5)}</div>{done_btn if done else todo_btn}</div>')
    return card(inner, gap=10, extra=(f'background:#FBF7FF;border:2px solid {BORDER}' if week else ''))


def p6():
    filt = f'<div style="display:flex;gap:8px;align-items:center;overflow:hidden"><span style="font:800 14px Alexandria,sans-serif;color:{DEEP};flex:none">الوحدة</span>'
    for i, t in enumerate(['الكل', '١', '٢', '٣', '٤']):
        on = i == 0
        filt += f'<span style="min-width:40px;height:36px;padding:0 14px;box-sizing:border-box;border-radius:999px;display:grid;place-items:center;font:800 14px Alexandria,sans-serif;{"background:#6D2EC1;color:#fff" if on else "background:#fff;color:#240F60;border:2px solid #DCD1EE"}">{t}</span>'
    filt += '</div>'
    wk = act_card(4, 'روتين الصباح بالبطاقات', 'أنهى طفلك درس «روتيني خوارزمية». حوّلوا ما تعلّمه إلى لعبة على طاولة الإفطار.', ('١٥ دقيقة', 'ورق وقلم'), False,
                  ['اكتبوا معًا خطوات الصباح على بطاقات: أستيقظ، أغسل وجهي، أرتدي ملابسي…', 'اخلطوا البطاقات، ودعوا طفلك يرتّبها بالترتيب الصحيح.', 'أضيفوا بطاقة شرط: «هل الجو بارد؟ ألبس معطفي» وبطاقة تكرار: «أفرّش أسناني ٣ مرات».'], week=True)
    others = (act_card(1, 'صيد الأجهزة في البيت', 'ابحثوا في البيت عن أجهزة إدخال وإخراج.', ('١٠ دقائق', 'ورقة وقلم'), True)
              + act_card(2, 'علب مثل المجلّدات', 'رتّبوا الألعاب في علب مسمّاة كالمجلّدات.', ('١٥ دقيقة', 'علب وألعاب'), True)
              + act_card(3, 'خاص أم عام؟', 'لعبة بطاقات: ماذا نشارك، وماذا نحفظ؟', ('١٠ دقائق', 'بطاقات ورقية'), False)
              + act_card(4, 'الروبوت البشري', 'أوامر خطوة بخطوة ليصل «الروبوت» إلى هدفه.', ('٢٠ دقيقة', 'شريط لاصق'), False))
    return pscreen(1, ptitle('أنشطة بلا شاشة', 'أنشطة قصيرة تفعلونها معًا في البيت، وكلّ نشاط مرتبط بدرس أنهاه طفلك.') + filt + wk + others)


def p7():
    acc = card(f'<div style="display:flex;align-items:center;gap:10px"><span style="width:34px;height:34px;border-radius:10px;background:{LILAC};display:grid;place-items:center">{ic("user", 20, PUR)}</span>{h2("بيانات الحساب", 17)}</div>'
               + row_kv('الاسم الكامل', 'أحمد فوزي محمد', 'تعديل') + row_kv('البريد الإلكتروني', '<span dir="ltr">ahmed@example.com</span>', 'تعديل')
               + row_kv('البلد', 'مصر', 'تعديل') + row_kv('المدينة', 'الإسكندرية', 'تعديل') + row_kv('كلمة المرور', '••••••••', 'تغيير', border=False), gap=2)
    sec = card(f'<div style="display:flex;align-items:center;gap:10px"><span style="width:34px;height:34px;border-radius:10px;background:{LILAC};display:grid;place-items:center">{ic("lock", 20, PUR)}</span>{h2("الأمان", 17)}</div>'
               + toggle_row('سؤال الكبار عند الدخول', 'مسألة حسابية بسيطة قبل فتح ركن الأهل.')
               + f'<div style="display:flex;flex-direction:column;gap:6px;padding:12px 0;border-bottom:1.5px solid #F3EDF9">{h2("رمز ركن الأهل", 15.5)}{p("أربعة أرقام بدل السؤال، لو كان طفلك يعرف الحلّ.", 13)}{btn("تعيين رمز", kind="outline", h=44, size=15)}</div>'
               + f'<div style="display:flex;flex-direction:column;gap:6px;padding:12px 0 0">{h2("الأجهزة المسجّلة", 15.5)}{p("هذا الجهاز وجهاز آخر.", 13)}{btn("خروج من الكلّ", kind="danger", h=44, size=15)}</div>', gap=2)
    con = card(f'<div style="display:flex;align-items:center;gap:10px"><span style="width:34px;height:34px;border-radius:10px;background:{LILAC};display:grid;place-items:center">{ic("mail", 20, PUR)}</span>{h2("التواصل معك", 17)}</div>'
               + toggle_row('ملخّص أسبوعي بالبريد', 'تقدّم أطفالك ونشاط مقترح بلا شاشة، كلّ أحد.')
               + toggle_row('تنبيه عند إتمام مستوى', 'لتطبع الشهادة وتحتفلوا معًا.')
               + toggle_row('رسائل واتساب', '<span dir="ltr">+20 ••• ••• 4512</span> · تذكير فقط، بلا بيانات عن طفلك.', border=False), gap=2)
    tm = card(f'<div style="display:flex;align-items:center;gap:10px"><span style="width:34px;height:34px;border-radius:10px;background:{LILAC};display:grid;place-items:center">{ic("clock", 20, PUR)}</span>{h2("وقت التعلّم", 17)}</div>'
              + f'{h2("تذكير بالاستراحة", 15.5)}{p("يقترح ساوي على طفلك استراحة قصيرة بعد المدّة التي تختارها.", 13)}{seg(["بعد ٢٠ دقيقة", "بعد ٣٠ دقيقة", "إيقاف"], 0)}', gap=10)
    ins = card(f'<div style="display:flex;align-items:center;gap:10px"><span style="width:34px;height:34px;border-radius:10px;background:{LILAC};display:grid;place-items:center">{ic("cloud", 20, PUR)}</span>{h2("تثبيت التطبيق", 17)}</div>'
               + p('للتثبيت، افتح عالم تساوي من Chrome أو Edge، أو من الآيفون والآيباد.', 13), gap=8)
    return pscreen(3, ptitle('إعدادات الحساب', 'بياناتك، وطريقة تواصلنا معك، وحماية ركن الأهل. حذف الحساب من صفحة الخصوصية.') + acc + sec + con + tm + ins)


BOARDS = [
    ('M-Signup-1-Account', 'signup-m', '١ — حساب العائلة (موبايل)', s1, 0, 0),
    ('M-Signup-2-Consent', 'signup-m', '٢ — موافقة وليّ الأمر (موبايل)', s2, 470, 0),
    ('M-Signup-3-Child', 'signup-m', '٣ — إضافة طفل (موبايل)', s3, 940, 0),
    ('M-Signup-4-PIN', 'signup-m', '٤ — الرمز السرّي معًا (موبايل)', s4, 1410, 0),
    ('M-Parents-1-Gate', 'parents-m', 'تأكيد الكبار قبل الدخول (موبايل)', p1, 0, 0),
    ('M-Parents-2-Home', 'parents-m', 'أطفالي (موبايل)', p2, 470, 0),
    ('M-Parents-3-Child', 'parents-m', 'إعدادات طفل واحد (موبايل)', p3, 940, 0),
    ('M-Parents-4-Privacy', 'parents-m', 'الخصوصية والبيانات (موبايل)', p4, 1410, 0),
    ('M-Parents-5-Certificates', 'parents-m', 'شهادات الطفل (موبايل)', p5, 1880, 0),
    ('M-Parents-6-Offline', 'parents-m', 'أنشطة بلا شاشة (موبايل)', p6, 2350, 0),
    ('M-Parents-7-Account', 'parents-m', 'إعدادات الحساب (موبايل)', p7, 2820, 0),
]

if __name__ == '__main__':
    only = sys.argv[1:]
    c = json.load(open(P + 'canvas.json'))
    pages = [x['id'] for x in c['pages']]
    for pid, nm in [('signup-m', 'التسجيل (موبايل)'), ('parents-m', 'ركن الأهل (موبايل)')]:
        if pid not in pages:
            c['pages'].append({'id': pid, 'name': nm})
    for name, page, title, fn, x, y in BOARDS:
        if only and name not in only: continue
        body = fn()
        H = measure(body, title)
        open(P + name + '.dc.html', 'w', encoding='utf-8').write(build_file(title, 390, H, body))
        c['boards'][name + '.dc.html'] = {'h': H, 'page': page, 'title': title, 'w': 390, 'x': x, 'y': y}
        if name + '.dc.html' not in c['order']: c['order'].append(name + '.dc.html')
        print(name, H)
    json.dump(c, open(P + 'canvas.json', 'w'), ensure_ascii=False, indent=1)
