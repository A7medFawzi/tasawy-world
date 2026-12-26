import sys
_cs = open('/home/claude/tools/gen_cert.py', encoding='utf-8').read()
exec(_cs[:_cs.index("save_sized('Cert-A'")])
MW, MH = 390, 844
GREEN, GREEN_BG, GREEN_D = '#16A36F', '#E6F7EF', '#0E7A55'
RED, RED_BG = '#E5534B', '#FDECEB'

def ic(path, color, size, sw=2.4):
    return '<svg width="%d" height="%d" viewBox="0 0 24 24" fill="none" stroke="%s" stroke-width="%s" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">%s</svg>' % (size, size, color, sw, path)
CHECK = '<path d="M5 12.5l4.5 4.5L19 7.5"></path>'
CROSS = '<path d="M7 7l10 10M17 7L7 17"></path>'
EYEOFF = '<path d="M3 3l18 18"></path><path d="M10.6 5.1A10 10 0 0112 5c5 0 9 4.5 10 7-.4 1-1.2 2.3-2.4 3.5M6.6 6.6C4.4 8 2.9 10 2 12c1 2.5 5 7 10 7 1.8 0 3.4-.5 4.8-1.3"></path><path d="M9.9 9.9a3 3 0 004.2 4.2"></path>'
SHIELD = '<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"></path>'

def shell(body):
    return ('<div dir="rtl" style="width:%dpx;height:%dpx;box-sizing:border-box;background:#F8F6FC;font-family:Alexandria,sans-serif;color:%s;display:flex;flex-direction:column;overflow:hidden">'
            '<header style="flex:none;height:64px;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 1px 0 %s">'
            '<img src="%s" alt="عالم تساوي" style="height:34px;display:block"></header>'
            '<main style="flex:1;padding:16px 20px 0;display:flex;flex-direction:column;gap:12px">%s</main>'
            '<footer style="flex:none;padding:14px 20px 20px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:8px">'
            '<span style="display:inline-flex;align-items:center;justify-content:center;height:44px;padding:0 22px;border:2px solid %s;border-radius:999px;font:800 15px Alexandria,sans-serif;color:%s;background:#fff">تعرّف على عالم تساوي</span>'
            '<span style="font:500 12px/1.6 Alexandria,sans-serif;color:%s">منصّة غير ربحية تعلّم الأطفال التكنولوجيا بأمان.</span></footer></div>') % (
        MW, MH, INK, BORDER, u('logo_h'), body, BORDER, PUR, MUTED)

def status(ok, title, sub):
    col, bg = (GREEN, GREEN_BG) if ok else (RED, RED_BG)
    return ('<section style="background:#fff;border-radius:22px;padding:16px 18px;display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;box-shadow:0 1px 0 %s">'
            '<span style="width:56px;height:56px;border-radius:50%%;background:%s;display:grid;place-items:center"><span style="width:40px;height:40px;border-radius:50%%;background:%s;display:grid;place-items:center">%s</span></span>'
            '<h1 style="margin:2px 0 0;font:800 23px/1.3 %s;color:%s">%s</h1>'
            '<p style="margin:0;font:500 14px/1.7 Alexandria,sans-serif;color:%s">%s</p></section>') % (
        BORDER, bg, col, ic(CHECK if ok else CROSS, '#fff', 26, 3), HEAD, GREEN_D if ok else '#B3261E', title, MUTED, sub)

def kv(k, v, ltr=False, muted=False):
    return ('<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 0;border-bottom:1.5px solid #F3EDF9">'
            '<span style="flex:none;font:500 13.5px Alexandria,sans-serif;color:%s">%s</span>'
            '<b style="text-align:left;font:%s;color:%s;%s">%s</b></div>') % (
        MUTED, k, '700 14px ui-monospace,Menlo,monospace' if ltr else '800 15px Alexandria,sans-serif', MUTED if muted else INK, 'direction:ltr' if ltr else '', v)

def details(name_html, hidden=False):
    rows = kv('الاسم', name_html, muted=hidden) + kv('المستوى', 'الأول · حيّ المستكشفين') + kv('تاريخ الإتمام', DATE) + kv('رقم الشهادة', CERT_ID, ltr=True)
    return '<section style="background:#fff;border-radius:22px;padding:6px 18px 4px;box-shadow:0 1px 0 %s">%s</section>' % (BORDER, rows.replace('border-bottom:1.5px solid #F3EDF9">' + '<span style="flex:none;font:500 13.5px Alexandria,sans-serif;color:%s">رقم' % MUTED, 'border-bottom:0">' + '<span style="flex:none;font:500 13.5px Alexandria,sans-serif;color:%s">رقم' % MUTED))

TW = MW - 40
TS = TW / 1280
thumb = ('<section style="display:flex;flex-direction:column;gap:8px"><span style="font:800 14px Alexandria,sans-serif;color:%s">صورة الشهادة كما صدرت</span>'
         '<div style="position:relative;width:%dpx;height:%dpx;border-radius:12px;overflow:hidden;box-shadow:0 6px 18px rgba(36,15,96,.14)">'
         '<div style="position:absolute;top:0;left:0;width:1280px;height:905px;transform:scale(%.4f);transform-origin:top left">%s</div></div>'
         '<span style="font:500 12px/1.6 Alexandria,sans-serif;color:%s">قارن الاسم والرقم بالشهادة التي معك.</span></section>') % (
    INK, TW, round(905 * TS), TS, Bd, MUTED)

# 1. valid
v1 = shell(status(True, 'شهادة صحيحة', 'صادرة من منصّة عالم تساوي ومسجّلة لدينا.') + details(NAME) + thumb)

# 2. valid, name hidden by parent
note = ('<section style="background:#EDE6F9;border-radius:18px;padding:14px 16px;display:flex;gap:10px;align-items:flex-start">'
        '<span style="flex:none;display:block">%s</span><p style="margin:0;font:500 13.5px/1.75 Alexandria,sans-serif;color:%s">'
        'اختار وليّ الأمر إخفاء الاسم حفاظًا على خصوصية الطفل. الشهادة صحيحة ومسجّلة.</p></section>') % (ic(SHIELD, PUR, 20, 2), INK)
hidden_name = '<span style="display:inline-flex;align-items:center;gap:6px">%sمخفي بطلب وليّ الأمر</span>' % ic(EYEOFF, MUTED, 16, 2)
v2 = shell(status(True, 'شهادة صحيحة', 'صادرة من منصّة عالم تساوي ومسجّلة لدينا.') + details(hidden_name, True) + note)

# 3. not found
form = ('<section style="background:#fff;border-radius:22px;padding:18px;display:flex;flex-direction:column;gap:12px;box-shadow:0 1px 0 %s">'
        '<label style="font:800 15px Alexandria,sans-serif;color:%s">اكتب رقم الشهادة</label>'
        '<span style="height:50px;box-sizing:border-box;border:2px solid %s;border-radius:14px;padding:0 14px;display:flex;align-items:center;justify-content:flex-end;direction:ltr;font:700 16px ui-monospace,Menlo,monospace;color:%s">TSW-L1-7F3K-92QB</span>'
        '<span style="font:500 12.5px/1.6 Alexandria,sans-serif;color:%s">تجده أسفل الشهادة بجوار الرمز.</span>'
        '<span style="height:52px;border-radius:999px;background:%s;color:#fff;display:flex;align-items:center;justify-content:center;font:800 17px Alexandria,sans-serif;box-shadow:0 5px 0 %s">تحقّق</span></section>') % (
    BORDER, INK, PUR, INK, MUTED, PUR, DEEP)
tips = ('<section style="background:#FFF6DB;border:1.5px solid #FFD66B;border-radius:18px;padding:14px 16px">'
        '<b style="display:block;margin-bottom:6px;font:800 14px Alexandria,sans-serif;color:%s">لماذا قد يحدث هذا؟</b>'
        '<ul style="margin:0;padding:0 18px 0 0;font:500 13px/1.8 Alexandria,sans-serif;color:%s">'
        '<li>خطأ في كتابة الرقم.</li><li>صورة الرمز غير واضحة، فامسحه مرة أخرى.</li><li>الشهادة منسوخة أو معدّلة.</li></ul></section>') % (INK, INK)
v3 = shell(status(False, 'لم نجد هذه الشهادة', 'الرقم غير مسجّل لدينا. تأكّد منه وحاول مجددًا.') + form + tips)

save_sized('Verify-1-Valid', 'التحقق: شهادة صحيحة', v1, MW, MH)
save_sized('Verify-2-Hidden', 'التحقق: صحيحة والاسم مخفي', v2, MW, MH)
save_sized('Verify-3-NotFound', 'التحقق: غير موجودة', v3, MW, MH)
print('ok')
