import sys, json
sys.path.insert(0, '/home/claude/tools')
import gen_pm_lib as L
from gen_pm_lib import *
from gen_pm import signup, title_block, topbar, tabbar, card as _c, p3
L._IC['alert'] = '<circle cx="12" cy="12" r="9"></circle><path d="M12 7.5v5.5M12 16.5v.1"></path>'
L._IC['logout'] = '<path d="M10 4H5v16h5M15 8l4 4-4 4M19 12H9"></path>'
L._IC['swap'] = '<path d="M5 9h13l-3-3M19 15H6l3 3"></path>'
L._IC['unlock'] = '<rect x="5" y="11" width="14" height="9" rx="2"></rect><path d="M8 11V8a4 4 0 017.5-2"></path>'


def err_msg(t):
    return f'<span style="display:flex;align-items:center;gap:6px;font:700 13px/1.5 Alexandria,sans-serif;color:{RED_T}">{ic("alert", 16, RED_T, 2.4)}{t}</span>'


def field_e(label, value, err=None, optional=False, icon=None, chev=False, ph=False, hint=None, dir_ltr=False):
    opt = f' <span style="font:500 13px Alexandria,sans-serif;color:{MUTED}">(اختياري)</span>' if optional else ''
    bd = f'2px solid {RED}' if err else f'2px solid {BORDER}'
    bg = RED_BG if err else '#fff'
    col = MUTED if ph else INK
    ic1 = ic(icon, 18, MUTED) if icon else ''
    ic2 = ic('chev', 18, MUTED) if chev else ''
    ltr = 'direction:ltr;text-align:right;' if dir_ltr else ''
    m = err_msg(err) if err else (f'<span style="font:500 12.5px/1.6 Alexandria,sans-serif;color:{MUTED}">{hint}</span>' if hint else '')
    return (f'<label style="display:flex;flex-direction:column;gap:6px"><span style="font:800 15px Alexandria,sans-serif;color:{DEEP}">{label}{opt}</span>'
            f'<span style="height:52px;box-sizing:border-box;border:{bd};border-radius:14px;background:{bg};display:flex;align-items:center;gap:10px;padding:0 14px;'
            f'font:500 16px Alexandria,sans-serif;color:{col}">{ic1}<span style="flex:1;{ltr}">{value}</span>{ic2}</span>{m}</label>')


def err_box(t):
    return (f'<div style="display:flex;gap:10px;align-items:flex-start;background:{RED_BG};border:1.5px solid #F3C3C0;border-radius:14px;padding:12px 14px">'
            f'{ic("alert", 20, RED_T, 2.4)}<span style="font:700 14px/1.6 Alexandria,sans-serif;color:{RED_T}">{t}</span></div>')


def header_logo():
    return (f'<header style="flex:none;height:60px;display:flex;align-items:center;gap:10px;padding:0 20px;background:#fff;box-shadow:0 1px 0 {BORDER}">'
            f'<span style="width:34px;height:34px;border-radius:11px;background:{LILAC};display:grid;place-items:center;overflow:hidden"><img src="/_blob/{SAWI["av"]}" alt="" style="width:100%;height:100%;object-fit:cover"></span>'
            f'<b style="font:800 18px {BAL};color:{DEEP}">عالم تساوي</b></header>')


def auth(inner, bottom=''):
    return header_logo() + f'<main style="flex:1;display:flex;flex-direction:column;gap:16px;padding:22px 20px 24px">{inner}</main>' + bottom


def link(t):
    return f'<span style="font:800 15px Alexandria,sans-serif;color:{PUR};height:40px;display:grid;place-items:center">{t}</span>'


def a_signin(err=False):
    f = (title_block('أهلًا بعودتك', 'سجّل الدخول إلى حساب العائلة.')
         + (err_box('البريد الإلكتروني أو كلمة المرور غير صحيحة.') if err else '')
         + f'<div style="display:flex;flex-direction:column;gap:14px">'
         + field_e('البريد الإلكتروني', 'ahmed@example.com', dir_ltr=True)
         + field_e('كلمة المرور', '••••••••••', icon='lock')
         + f'<span style="font:800 14px Alexandria,sans-serif;color:{PUR}">نسيت كلمة المرور؟</span></div>'
         + card(checkbox('<b style="color:#240F60">هذا جهاز العائلة، ويمكن لأطفالي الدخول منه.</b><br><span style="color:#706781;font-size:13px">لا تفعّل هذا على جهاز عام أو جهاز مدرسة.</span>', on=True), pad='14px 16px', extra=f'background:{LILAC};box-shadow:none')
         + btn('دخول') + f'<div style="text-align:center">{link("ليس لديك حساب؟ أنشئ حساب العائلة")}</div>')
    return auth(f)


def a_forgot():
    f = (title_block('نسيت كلمة المرور؟', 'اكتب بريدك الإلكتروني، وسنرسل إليه رابطًا لتعيين كلمة مرور جديدة.')
         + field_e('البريد الإلكتروني', 'ahmed@example.com', dir_ltr=True) + btn('أرسل الرابط')
         + f'<div style="text-align:center">{link("رجوع إلى تسجيل الدخول")}</div>')
    return auth(f)


def a_sent():
    f = (card(f'<div style="display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center"><span style="width:64px;height:64px;border-radius:20px;background:{GREEN_BG};display:grid;place-items:center">{ic("mail", 32, GREEN, 2.2)}</span>'
              f'{h1("تحقّق من بريدك", 26)}{p("إذا كان هذا البريد مسجّلًا لدينا، فقد أرسلنا إليه رابط تعيين كلمة المرور. قد يصل خلال دقائق، وتفقّد مجلد الرسائل غير المرغوبة.", 14.5)}</div>'
              + btn('رجوع إلى تسجيل الدخول'), pad='26px 20px', gap=18))
    return auth(f)


def a_reset(err=False):
    f = (title_block('كلمة مرور جديدة', 'اختر كلمة مرور جديدة لحساب العائلة.')
         + f'<div style="display:flex;flex-direction:column;gap:14px">'
         + field_e('كلمة المرور الجديدة', '••••••••••', icon='lock', hint='٨ أحرف على الأقل، منها رقم.')
         + field_e('أعد كتابة كلمة المرور', '•••••••••' if err else '••••••••••', icon='lock', err='كلمتا المرور غير متطابقتين.' if err else None)
         + '</div>' + btn('حفظ كلمة المرور'))
    return auth(f)


def s1_errors():
    welcome = ''
    form = (title_block('أنشئ حساب العائلة', 'حساب واحد لوليّ الأمر، تضيف إليه أطفالك بعد ذلك.')
            + '<div style="display:flex;flex-direction:column;gap:14px">'
            + field_e('الاسم الكامل', 'الاسم الكامل', err='اكتب اسمك الكامل.', ph=True)
            + field_e('البريد الإلكتروني', 'ahmed@example.com', err='هذا البريد مسجّل لدينا. سجّل الدخول بدلًا من ذلك.', dir_ltr=True)
            + field_e('كلمة المرور', '••••', icon='lock', err='كلمة المرور ٨ أحرف على الأقل، منها رقم.')
            + field_e('البلد', 'اختر البلد', err='اختر البلد.', chev=True, ph=True)
            + field_e('المدينة أو المحافظة', 'الإسكندرية', optional=True, chev=True)
            + field_e('رقم واتساب', '+20 10 12', optional=True, err='اكتب رقم واتساب صحيحًا.', dir_ltr=True)
            + '</div>')
    return signup(1, form, btn('التالي', icon_after='next'), 'لديك حساب؟ سجّل الدخول')


def closed():
    f = (card(f'<div style="display:flex;flex-direction:column;align-items:center;gap:12px;text-align:center"><img src="/_blob/{SAWI["idle"]}" alt="" style="height:150px">'
              f'{h1("التسجيل مقفول حاليًا", 26)}{p("نجهّز حسابات العائلة، وسنفتحها قريبًا. يمكنكم اللعب الآن بدون حساب.", 15)}</div>'
              + btn('العودة إلى الخريطة'), pad='26px 20px', gap=20))
    return header_logo() + f'<main style="flex:1;display:flex;flex-direction:column;justify-content:center;padding:0 20px 90px">{f}</main>'


def skeleton():
    bars = ''.join(f'<div style="height:{h}px;border-radius:22px;background:#fff;box-shadow:0 1px 0 {BORDER}"></div>' for h in (120, 190, 150, 190))
    return topbar() + f'<main style="flex:1;display:flex;flex-direction:column;gap:14px;padding:18px 16px">{bars}</main>'


def sheet(icon, icol, ibg, title, body, extra, primary, cancel='إلغاء'):
    sh = (f'<div style="position:absolute;left:0;right:0;bottom:0;background:#fff;border-radius:28px 28px 0 0;padding:10px 20px 24px;display:flex;flex-direction:column;gap:14px;box-shadow:0 -10px 40px rgba(36,15,96,.25)">'
          f'<span style="align-self:center;width:44px;height:5px;border-radius:3px;background:{BORDER}"></span>'
          f'<div style="display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center"><span style="width:56px;height:56px;border-radius:18px;background:{ibg};display:grid;place-items:center">{ic(icon, 28, icol, 2.2)}</span>'
          f'{h1(title, 22)}{p(body, 14)}</div>{extra}{primary}{btn(cancel, kind="outline", h=50, size=16)}</div>')
    return skeleton() + f'<div style="position:absolute;inset:0;background:rgba(36,15,96,.55)"></div>' + sh


def danger_btn(t):
    return (f'<button style="width:100%;height:56px;box-sizing:border-box;border-radius:16px;background:{RED_T};color:#fff;border:0;box-shadow:0 4px 0 #7A1A15;'
            f'font:800 18px Alexandria,sans-serif;display:flex;align-items:center;justify-content:center;gap:10px">{t}</button>')


def d_child():
    return sheet('trash', RED_T, RED_BG, 'حذف ملف لولو؟', 'سيُحذف تقدّمه وشاراته وإبداعاته نهائيًا من خوادمنا، ولا يمكن التراجع.',
                 field_e('اكتب كلمة مرورك للتأكيد', '••••••••', icon='lock'), danger_btn('حذف الملف نهائيًا'))


def d_account():
    return sheet('trash', RED_T, RED_BG, 'حذف الحساب بالكامل؟',
                 'سيُحذف حسابك وكلّ ملفات الأطفال نهائيًا، ولا يمكن التراجع. وستظهر شهاداتهم غير صالحة عند التحقّق منها. نصيحة: نزّل بيانات العائلة قبل الحذف.',
                 field_e('اكتب كلمة مرورك للتأكيد', '••••••••', icon='lock'), danger_btn('حذف الحساب نهائيًا'))


def d_signout():
    return sheet('logout', PUR, LILAC, 'الخروج من كل الأجهزة؟', 'سيُسجَّل خروجك من حساب العائلة على كل الأجهزة، وتحتاج إلى تسجيل الدخول من جديد.', '', btn('خروج من الكلّ'))


def kid_pick(key, name, sel):
    ring = f'border:2.5px solid {PUR};background:#FBF7FF' if sel else f'border:2px solid {BORDER};background:#fff'
    dot = (f'<span style="width:24px;height:24px;border-radius:50%;background:{PUR};display:grid;place-items:center">{ic("check", 14, "#fff", 3.2)}</span>' if sel
           else f'<span style="width:24px;height:24px;border-radius:50%;border:2px solid {BORDER};box-sizing:border-box"></span>')
    return (f'<div style="display:flex;align-items:center;gap:12px;border-radius:16px;padding:8px 14px;{ring}">{avatar(key, 48, 4)}<b style="flex:1;font:800 17px {BAL};color:{DEEP}">{name}</b>{dot}</div>')


def d_transfer():
    kids = kid_pick('fennec', 'لولو', True) + kid_pick('turtle_cool', 'سمسم', False) + kid_pick('owl', 'زيزو', False)
    extra = f'<div style="display:flex;flex-direction:column;gap:8px">{kids}</div>' + p('نحتفظ بأفضل نتيجة لكل درس، ولا نمسح شيئًا من الجهاز إلا بعد تأكيدك.', 12.5)
    return sheet('swap', PUR, LILAC, 'نقل تقدّم هذا الجهاز', 'وجدنا تقدّمًا محفوظًا على هذا الجهاز. اختر الطفل الذي سننقله إليه.', extra, btn('انقل التقدّم'), 'لاحقًا')


def d_transfer_done():
    s = sheet('check', GREEN, GREEN_BG, 'تم نقل التقدّم إلى لولو.', 'يمكنك الآن مسح التقدّم من هذا الجهاز، أو إبقاؤه عليه.', '', btn('امسحه من هذا الجهاز'), 'أبقِه على الجهاز')
    return s


def locked():
    banner = (f'<div style="display:flex;flex-direction:column;gap:10px;background:#FFF6DD;border:1.5px solid #F2D58A;border-radius:18px;padding:14px 16px">'
              f'<div style="display:flex;align-items:center;gap:10px">{ic("clock", 22, "#8A5A00", 2.4)}<b style="font:800 15.5px/1.6 Alexandria,sans-serif;color:#5C3B00">لولو في استراحة قصيرة بعد محاولات رمز خاطئة.</b></div>'
              + btn('فكّ القفل', icon='unlock', kind='outline', h=46, size=15.5) + '</div>')
    prof = card(f'<div style="display:flex;align-items:center;gap:14px">{avatar("fennec", 72, 5)}<div style="display:flex;flex-direction:column;gap:6px"><b style="font:800 22px {BAL};color:{DEEP}">لولو</b>{chip("٦–٨ سنوات")}</div></div>', gap=10)
    main = f'<main style="flex:1;display:flex;flex-direction:column;gap:14px;padding:18px 16px 22px">{banner}{prof}</main>'
    return topbar(crumbs=['أطفالي', 'لولو']) + main + tabbar(0)


# kid screen: copy Off-3 and swap texts
def kid_noparent():
    h = open(P + 'Off-3.dc.html', encoding='utf-8').read()
    for a, b in [('لا يوجد إنترنت الآن', 'هذا الجهاز يحتاج إلى أهلك'),
                 ('يمكنك أن تلعب الدروس التي حمّلتها.', 'اطلب منهم فتح حساب العائلة هنا، ثم نبدأ معًا.'),
                 ('لا بأس! سأنتظرك هنا.', 'لا بأس! يمكنك أن تلعب كضيف الآن.'),
                 ('العودة إلى الخريطة', 'العب كضيف')]:
        assert h.count(a) == 1, a
        h = h.replace(a, b)
    import re as _re
    m = _re.search(r'(<svg width="96" height="96"[^>]*>)[\s\S]*?(</svg>)', h)
    people = '<circle cx="8" cy="7" r="3"></circle><circle cx="17" cy="9" r="2.4"></circle><path d="M2.5 20c.6-3.8 2.8-6 5.5-6s4.9 2.2 5.5 6M13.5 20c.4-2.8 1.8-4.6 3.5-4.6s3.1 1.8 3.5 4.6"></path>'
    return h[:m.start()] + m.group(1) + people + m.group(2) + h[m.end():]


BOARDS = [
    ('A-Signin', 'auth-m', 'تسجيل دخول الأهل (موبايل)', lambda: a_signin(False), 0, 0),
    ('A-Signin-Error', 'auth-m', 'تسجيل دخول الأهل: بيانات غير صحيحة (موبايل)', lambda: a_signin(True), 470, 0),
    ('A-Forgot', 'auth-m', 'نسيت كلمة المرور (موبايل)', a_forgot, 940, 0),
    ('A-Forgot-Sent', 'auth-m', 'تحقّق من بريدك (موبايل)', a_sent, 1410, 0),
    ('A-Reset', 'auth-m', 'كلمة مرور جديدة (موبايل)', lambda: a_reset(False), 1880, 0),
    ('A-Reset-Error', 'auth-m', 'كلمة مرور جديدة: غير متطابقتين (موبايل)', lambda: a_reset(True), 2350, 0),
    ('A-Closed', 'auth-m', 'التسجيل مقفول حاليًا (موبايل)', closed, 2820, 0),
    ('M-Signup-1-Errors', 'signup-m', '١ — حساب العائلة: رسائل الخطأ (موبايل)', s1_errors, 1880, 0),
    ('D-DeleteChild', 'auth-m', 'تأكيد حذف ملف الطفل (موبايل)', d_child, 0, 1300),
    ('D-DeleteAccount', 'auth-m', 'تأكيد حذف الحساب (موبايل)', d_account, 470, 1300),
    ('D-SignOutAll', 'auth-m', 'تأكيد الخروج من كل الأجهزة (موبايل)', d_signout, 940, 1300),
    ('D-Transfer', 'auth-m', 'نقل تقدّم الجهاز إلى طفل (موبايل)', d_transfer, 1410, 1300),
    ('D-Transfer-Done', 'auth-m', 'تم نقل التقدّم (موبايل)', d_transfer_done, 1880, 1300),
    ('M-Parents-3-Locked', 'parents-m', 'إعدادات الطفل: طفل في استراحة (موبايل)', locked, 3290, 0),
]
FIXED = {'A-Signin', 'A-Signin-Error', 'A-Forgot', 'A-Forgot-Sent', 'A-Reset', 'A-Reset-Error', 'A-Closed', 'D-DeleteChild', 'D-DeleteAccount', 'D-SignOutAll', 'D-Transfer', 'D-Transfer-Done'}

if __name__ == '__main__':
    c = json.load(open(P + 'canvas.json'))
    pages = [x['id'] for x in c['pages']]
    if 'auth-m' not in pages:
        c['pages'].append({'id': 'auth-m', 'name': 'الدخول والحالات والتأكيدات (موبايل)'})
    for name, page, title, fn, x, y in BOARDS:
        body = fn()
        H = 844 if name in FIXED else measure(body, title)
        open(P + name + '.dc.html', 'w', encoding='utf-8').write(build_file(title, 390, H, body))
        c['boards'][name + '.dc.html'] = {'h': H, 'page': page, 'title': title, 'w': 390, 'x': x, 'y': y}
        if name + '.dc.html' not in c['order']: c['order'].append(name + '.dc.html')
        print(name, H)
    open(P + 'Login-5-NoParent.dc.html', 'w', encoding='utf-8').write(kid_noparent())
    c['boards']['Login-5-NoParent.dc.html'] = {'h': 720, 'page': 'login', 'title': 'الدخول ٥ — لا يوجد حساب أهل على هذا الجهاز', 'w': 1280, 'x': 1360, 'y': 1200}
    if 'Login-5-NoParent.dc.html' not in c['order']: c['order'].append('Login-5-NoParent.dc.html')
    json.dump(c, open(P + 'canvas.json', 'w'), ensure_ascii=False, indent=1)
