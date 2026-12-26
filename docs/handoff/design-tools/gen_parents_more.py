import sys
_gp = open('/home/claude/tools/gen_parents.py', encoding='utf-8').read()
exec(_gp[:_gp.index("save('Parents-1-Gate'")])
P = PARENT_FONT
BADGE = {'badge_exp': '631be1795da60beac477e231d6e0ab79', 'badge_user': '39db9bdcb783288b3fe108f0c410188e',
         'badge_guard': 'eb30e4ae7816cdf197e064f6edeede3c', 'badge_steps': 'ca4c2682b36a9a08053a487e9cb9a355'}
FN = {'badge_exp': 'badge_explorer', 'badge_user': 'badge_skilled_user', 'badge_guard': 'badge_guardian', 'badge_steps': 'badge_steps'}
for k, b in BADGE.items():
    B[k] = b; L[k] = '/home/claude/tasawy-assets/props/%s.webp' % FN[k]

I3 = {
 'clock': '<circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path>',
 'box': '<path d="M3 7l9-4 9 4-9 4z"></path><path d="M3 7v10l9 4 9-4V7"></path>',
 'check': '<path d="M5 12.5l4.5 4.5L19 7.5"></path>',
 'spark': '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"></path>',
 'mail': '<rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="M3 7l9 6 9-6"></path>',
 'chat': '<path d="M4 20l1.5-4A8 8 0 1112 20a8 8 0 01-4-1z"></path>',
 'lock': '<rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V8a4 4 0 018 0v3"></path>',
 'out': '<path d="M15 4h4v16h-4"></path><path d="M10 8l-4 4 4 4M6 12h10"></path>',
}
UNIT = {1: ('الوحدة ١', '#FFF1E6', '#C45700', 'badge_exp'), 2: ('الوحدة ٢', '#E9F3FF', '#1D5FB4', 'badge_user'),
        3: ('الوحدة ٣', '#E6F7EF', '#0E7A55', 'badge_guard'), 4: ('الوحدة ٤', '#EDE6F9', PUR, 'badge_steps')}

def meta(icon, t):
    return '<span style="display:inline-flex;align-items:center;gap:5px;font:500 13px %s;color:%s">%s%s</span>' % (P, MUTED, svg(icon, MUTED, 15, 2.2), t)
def utag(n):
    t, bg, fg, _ = UNIT[n]
    return '<span style="background:%s;color:%s;border-radius:999px;padding:3px 10px;font:800 12px %s">%s</span>' % (bg, fg, P, t)
def done_chip(on):
    if on:
        return '<span style="display:inline-flex;align-items:center;gap:5px;background:#E6F7EF;color:#0E7A55;border-radius:10px;padding:6px 10px;font:800 13px %s">%sجرّبناه</span>' % (P, svg(I3['check'], '#0E7A55', 14, 3))
    return '<span style="display:inline-flex;align-items:center;gap:5px;border:2px solid %s;color:%s;border-radius:10px;padding:4px 10px;font:800 13px %s">جرّبناه؟</span>' % (BORDER, PUR, P)

def acard(n, title, desc, mins, mats, lesson, done=False):
    return card(
        '<div style="display:flex;gap:14px;align-items:flex-start">'
        '<img src="%s" alt="" style="width:54px;height:54px;flex:none;object-fit:contain">'
        '<div style="flex:1;min-width:0"><div style="display:flex;align-items:center;gap:8px;margin-bottom:4px">%s</div>'
        '<b style="display:block;font:800 17px/1.5 %s;color:%s">%s</b>'
        '<p style="margin:2px 0 0;font:500 13.5px/1.7 %s;color:%s">%s</p></div></div>'
        '<div style="display:flex;align-items:center;gap:14px;margin-top:8px;padding-top:8px;border-top:2px solid #F3EDF9">%s%s<span style="margin-right:auto">%s</span></div>' % (
            u(UNIT[n][3]), utag(n), HEAD, INK, title, P, MUTED, desc, meta(I3['clock'], mins), meta(I3['box'], mats), done_chip(done)),
        'padding:12px 16px')

def filt(opts, on):
    return '<div style="display:flex;gap:8px">%s</div>' % ''.join(
        '<span style="padding:7px 14px;border-radius:999px;font:%s 14px %s;%s">%s</span>' % (
            800 if o == on else 600, P, 'background:%s;color:#fff' % PUR if o == on else 'background:#fff;color:%s;box-shadow:inset 0 0 0 2px %s' % (INK, BORDER), o) for o in opts)

steps = ''.join('<li style="display:flex;gap:10px;align-items:flex-start;font:500 14px/1.7 %s;color:%s"><span style="flex:none;width:24px;height:24px;border-radius:50%%;background:#fff;color:%s;display:grid;place-items:center;font:800 13px %s">%s</span>%s</li>' % (
    P, INK, PUR, P, n, t) for n, t in [('١', 'اكتبوا معًا خطوات الصباح على بطاقات: أستيقظ، أغسل وجهي، أرتدي ملابسي…'),
                                        ('٢', 'اخلطوا البطاقات، ودعوا طفلك يرتّبها بالترتيب الصحيح.'),
                                        ('٣', 'أضيفوا بطاقة شرط: «هل الجو بارد؟ ألبس معطفي» وبطاقة تكرار: «أفرّش أسناني ٣ مرات».')])
featured = ('<div style="display:flex;gap:18px;background:linear-gradient(135deg,#F4EEFD,#EDE6F9);border-radius:24px;padding:14px 18px;box-shadow:0 1px 0 %s">'
            '<div style="flex:1"><div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">'
            '<span style="display:inline-flex;align-items:center;gap:6px;background:%s;color:#fff;border-radius:999px;padding:4px 12px;font:800 12.5px %s">%sمقترح لهذا الأسبوع</span>%s</div>'
            '<b style="display:block;font:800 21px/1.5 %s;color:%s">روتين الصباح بالبطاقات</b>'
            '<p style="margin:2px 0 10px;font:500 14px/1.7 %s;color:%s">أنهى طفلك درس «روتيني خوارزمية». حوّلوا ما تعلّمه إلى لعبة على طاولة الإفطار.</p>'
            '<ol style="list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:4px">%s</ol></div>'
            '<div style="width:190px;flex:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:#fff;border-radius:18px;padding:14px">'
            '<img src="%s" alt="" style="height:84px">'
            '%s%s<span style="margin-top:4px">%s</span></div></div>') % (
    BORDER, ORG, P, svg(I3['spark'], '#fff', 14, 2.4), utag(4), HEAD, INK, P, MUTED, steps, u('badge_steps'),
    meta(I3['clock'], '١٥ دقيقة'), meta(I3['box'], 'ورق وقلم'), done_chip(False))

offline = shell('home',
    '<div style="display:flex;align-items:flex-end;justify-content:space-between;gap:16px;margin-bottom:14px">'
    '<div><h1 style="margin:0;font:800 28px/1.4 %s;color:%s">أنشطة بلا شاشة</h1>'
    '<p style="margin:2px 0 0;font:500 14.5px %s;color:%s">أنشطة قصيرة تفعلونها معًا في البيت، وكلّ نشاط مرتبط بدرس أنهاه طفلك.</p></div>%s</div>' % (
        HEAD, INK, P, MUTED, '<div style="display:flex;align-items:center;gap:10px"><span style="font:700 14px %s;color:%s">الوحدة</span>%s</div>' % (P, MUTED, filt(['الكل', '١', '٢', '٣', '٤'], 'الكل'))) +
    featured +
    '<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px">%s%s%s%s</div>' % (
        acard(1, 'صيد الأجهزة في البيت', 'ابحثوا في البيت عن أجهزة إدخال وإخراج.', '١٠ دقائق', 'ورقة وقلم', '١-٣', True),
        acard(2, 'علب مثل المجلّدات', 'رتّبوا الألعاب في علب مسمّاة كالمجلّدات.', '١٥ دقيقة', 'علب وألعاب', '٢-٣', True),
        acard(3, 'خاص أم عام؟', 'لعبة بطاقات: ماذا نشارك، وماذا نحفظ؟', '١٠ دقائق', 'بطاقات ورقية', '٣-١'),
        acard(4, 'الروبوت البشري', 'أوامر خطوة بخطوة ليصل «الروبوت» إلى هدفه.', '٢٠ دقيقة', 'شريط لاصق', '٤-٢')))

# ---------- account settings ----------
def field_row(k, v, action='تعديل'):
    return ('<div style="display:flex;align-items:center;gap:14px;padding:11px 0;border-bottom:2px solid #F3EDF9">'
            '<span style="width:120px;flex:none;font:500 14px %s;color:%s">%s</span><b style="flex:1;font:700 15px %s;color:%s">%s</b>'
            '<span style="font:800 14px %s;color:%s">%s</span></div>') % (P, MUTED, k, P, INK, v, P, PUR, action)
def h2(icon, t):
    return '<div style="display:flex;align-items:center;gap:10px;margin-bottom:4px"><span style="width:34px;height:34px;border-radius:10px;background:#EDE6F9;display:grid;place-items:center">%s</span><h2 style="margin:0;font:800 18px %s;color:%s">%s</h2></div>' % (
        svg(icon, PUR, 18, 2.2), HEAD, INK, t)
def srow(t, sub, ctl, last=False):
    return ('<div style="display:flex;align-items:center;gap:14px;padding:11px 0;%s">'
            '<div style="flex:1"><b style="display:block;font:800 15px/1.5 %s;color:%s">%s</b><span style="display:block;margin-top:2px;font:500 13px/1.6 %s;color:%s">%s</span></div>%s</div>') % (
        '' if last else 'border-bottom:2px solid #F3EDF9', P, INK, t, P, MUTED, sub, ctl)

col1 = (card(h2(IC['user'], 'بيانات الحساب') +
             field_row('الاسم الكامل', 'أحمد فوزي محمد') +
             field_row('البريد الإلكتروني', '<span style="direction:ltr;display:inline-block">ahmed@example.com</span>') +
             field_row('البلد', 'مصر') +
             field_row('المدينة', 'الإسكندرية') +
             '<div style="display:flex;align-items:center;gap:14px;padding:11px 0 0"><span style="width:120px;flex:none;font:500 14px %s;color:%s">كلمة المرور</span><b style="flex:1;font:700 15px %s;color:%s;letter-spacing:2px">••••••••</b><span style="font:800 14px %s;color:%s">تغيير</span></div>' % (P, MUTED, P, INK, P, PUR)) +
        '<div style="height:14px"></div>' +
        card(h2(I3['lock'], 'الأمان') +
             srow('سؤال الكبار عند الدخول', 'مسألة حسابية بسيطة قبل فتح ركن الأهل.', toggle(True)) +
             srow('رمز ركن الأهل', 'أربعة أرقام بدل السؤال، لو كان طفلك يعرف الحلّ.', linkbtn('تعيين رمز')) +
             srow('الأجهزة المسجّلة', 'هذا الجهاز وجهاز آخر.', linkbtn('خروج من الكلّ', '#B3261E', '#F3C4C1'), True)))
col2 = (card(h2(I3['mail'], 'التواصل معك') +
             srow('ملخّص أسبوعي بالبريد', 'تقدّم أطفالك ونشاط مقترح بلا شاشة، كلّ أحد.', toggle(True)) +
             srow('تنبيه عند إتمام مستوى', 'لتطبع الشهادة وتحتفلوا معًا.', toggle(True)) +
             srow('رسائل واتساب', '<span style="direction:ltr;display:inline-block">+20 ••• ••• 4512</span> · تذكير فقط، بلا بيانات عن طفلك.', toggle(True), True)) +
        '<div style="height:14px"></div>' +
        card(h2(I3['clock'], 'وقت التعلّم') +
             ('<div style="padding:11px 0 2px"><b style="display:block;font:800 15px/1.5 %s;color:%s">تذكير بالاستراحة</b>'
              '<span style="display:block;margin:2px 0 12px;font:500 13px/1.6 %s;color:%s">يقترح ساوي على طفلك استراحة قصيرة بعد المدّة التي تختارها.</span>%s</div>' % (
                  P, INK, P, MUTED, seg(['بعد ٢٠ دقيقة', 'بعد ٣٠ دقيقة', 'إيقاف'], 'بعد ٢٠ دقيقة')))))

account = shell('gear',
    '<div style="margin-bottom:14px"><h1 style="margin:0;font:800 28px/1.4 %s;color:%s">إعدادات الحساب</h1>'
    '<p style="margin:2px 0 0;font:500 14.5px %s;color:%s">بياناتك، وطريقة تواصلنا معك، وحماية ركن الأهل. حذف الحساب من صفحة الخصوصية.</p></div>' % (HEAD, INK, P, MUTED) +
    '<div style="display:flex;gap:16px;align-items:flex-start"><div style="flex:1">%s</div><div style="flex:1">%s</div></div>' % (col1, col2))

save('Parents-6-Offline', 'ركن الأهل: أنشطة بلا شاشة', offline)
save('Parents-7-Account', 'ركن الأهل: إعدادات الحساب', account)
print('ok')
