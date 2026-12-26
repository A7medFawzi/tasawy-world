import sys, math
_cs = open('/home/claude/tools/gen_cert.py', encoding='utf-8').read()
exec(_cs[:_cs.index("open('/home/claude/tools/cert_b_fragment.html'")])

BW, BH = 905, 1280  # A4 portrait
CHILD = 'لولو'
DATE_B = '١٨ نوفمبر ٢٠٢٦'
UNITS = [
    (1, 'بوّابة الحيّ', 'badge_exp', 'مستكشف الكمبيوتر', '#C45700', '#FFF1E6',
     'أنت الآن تعرف كيف يعمل الكمبيوتر: يستقبل، ويفكّر، ويُخرج، ويحفظ.'),
    (2, 'بيت سلمى', 'badge_user', 'مستخدم ماهر', '#1D5FB4', '#E9F3FF',
     'تستخدم الماوس ولوحة المفاتيح، وتنظّم ملفاتك، وترسم وتحفظ.'),
    (3, 'بيت الجدّة نور', 'badge_guard', 'حارس الأمان الرقمي', '#0E7A55', '#E6F7EF',
     'تعرف كيف تسافر الرسائل، وكيف تحمي معلوماتك وكلمات سرّك، وماذا تفعل مع الغرباء، وكيف توازن يومك.'),
    (4, 'الحديقة', 'badge_steps', 'مفكّر الخطوات', PUR, '#EDE6F9',
     'تكتب الخطوات بالترتيب، وتجد الأخطاء وتصلحها، وتستخدم الشرط والتكرار.'),
]
AR = '٠١٢٣٤٥٦٧٨٩'

def rays(color, n=24, r1=160, r2=232):
    out = []
    for i in range(n):
        a1 = (i - 0.22) * 2 * math.pi / n; a2 = (i + 0.22) * 2 * math.pi / n
        out.append('<polygon points="0,0 %.1f,%.1f %.1f,%.1f" fill="%s" opacity="%s"></polygon>' % (
            r2 * math.cos(a1), r2 * math.sin(a1), r2 * math.cos(a2), r2 * math.sin(a2), color, '.16' if i % 2 else '.08'))
    return ('<svg width="600" height="600" viewBox="-300 -300 600 600" aria-hidden="true" style="position:absolute;left:50%%;top:50%%;transform:translate(-50%%,-50%%)">'
            '%s<circle r="%d" fill="#fff" opacity=".9"></circle></svg>') % (''.join(out), r1)

def sparkles(color):
    pts = [(120, 330, 16, GOLD), (790, 300, 20, GOLD), (150, 600, 12, color), (760, 620, 14, color), (95, 470, 9, ORG), (820, 470, 10, ORG)]
    return ''.join('<svg width="%d" height="%d" viewBox="0 0 24 24" aria-hidden="true" style="position:absolute;left:%dpx;top:%dpx">'
                   '<path d="M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" fill="%s"></path></svg>' % (s * 2, s * 2, x, y, c) for x, y, s, c in pts)

def collection(cur):
    items = []
    for i, (n, place, key, name, col, bg, _) in enumerate(UNITS):
        earned = n <= cur
        items.append('<div style="display:flex;flex-direction:column;align-items:center;gap:6px;width:120px">'
                     '<img src="%s" alt="" style="height:66px;%s">'
                     '<span style="font:700 12.5px Alexandria,sans-serif;color:%s;white-space:nowrap">%s</span></div>' % (
                         u(key), '' if earned else 'filter:grayscale(1);opacity:.32', INK if earned else '#A69FBA', name))
    return '<div style="display:flex;justify-content:center;gap:10px">%s</div>' % ''.join(items)

def sheet(n, place, key, name, col, bg, desc):
    frame = ('<div style="position:absolute;inset:26px;border:3px solid %s;border-radius:26px"></div>'
             '<div style="position:absolute;inset:36px;border:1.5px solid %s;border-radius:20px;opacity:.55"></div>') % (GOLD, col)
    return ('<div dir="rtl" style="width:%dpx;height:%dpx;position:relative;overflow:hidden;box-sizing:border-box;'
            'background:radial-gradient(circle at 50%% 36%%, %s 0%%, #FFFDF8 58%%);font-family:Alexandria,sans-serif;color:%s">'
            '%s%s'
            '<div style="position:absolute;inset:36px;display:flex;flex-direction:column;align-items:center;padding:48px 64px 26px;text-align:center">'
            '<img src="%s" alt="عالم تساوي" style="height:58px">'
            '<span style="margin-top:30px;display:inline-flex;align-items:center;gap:8px;background:%s;color:%s;border:1.5px solid %s;border-radius:999px;padding:7px 18px;font:800 16px Alexandria,sans-serif">'
            'المستوى الأول · الوحدة %s · %s</span>'
            '<div style="position:relative;width:600px;height:480px;margin-top:14px">%s'
            '<img src="%s" alt="شارة %s" style="position:absolute;left:50%%;top:50%%;transform:translate(-50%%,-50%%);height:350px;filter:drop-shadow(0 14px 18px rgba(36,15,96,.18))"></div>'
            '<span style="font:800 22px %s;color:%s">حصلت على شارة</span>'
            '<h1 style="margin:4px 0 0;font:800 60px/1.3 %s;color:%s">%s</h1>'
            '<div style="margin-top:26px;display:flex;align-items:center;gap:14px"><span style="width:60px;height:2px;background:linear-gradient(90deg,transparent,%s)"></span>'
            '<span style="font:500 19px Alexandria,sans-serif;color:%s">بطل هذه الشارة</span>'
            '<span style="width:60px;height:2px;background:linear-gradient(90deg,%s,transparent)"></span></div>'
            '<b style="margin-top:6px;font:800 54px/1.35 %s;color:%s">%s</b>'
            '<p style="margin:20px 0 0;max-width:700px;text-wrap:balance;font:500 22px/1.85 Alexandria,sans-serif;color:%s">%s</p>'
            '<div style="margin-top:auto;width:100%%;padding-top:22px;border-top:1.5px solid %s;display:flex;flex-direction:column;align-items:center;gap:14px">'
            '%s'
            '<div style="width:100%%;margin-top:14px;display:flex;justify-content:center;align-items:center;font:500 14px Alexandria,sans-serif;color:%s">'
            '<span>%s</span></div></div>'
            '</div></div>') % (
        BW, BH, bg, INK, frame, sparkles(col), u('logo_h'),
        bg, col, col, AR[n], place,
        rays(col), u(key), name,
        HEAD, MUTED, HEAD, col, name,
        GOLD, MUTED, GOLD, HEAD, PUR, CHILD,
        INK, desc, '#EDE6F9', collection(n), MUTED, DATE_B)

for unit in UNITS:
    save_sized('Badge-U%d' % unit[0], 'ورقة الشارة للطباعة: الوحدة %d' % unit[0], sheet(*unit), BW, BH)
print('ok')
