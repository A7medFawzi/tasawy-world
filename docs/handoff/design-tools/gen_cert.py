import sys, math, hashlib
_u4b = open('/home/claude/tools/gen_u4b.py', encoding='utf-8').read()
exec(_u4b[:_u4b.index('# ================= lesson 4.2')])
for k, (b, p) in {'logo_h': ('3ef69733dd6bc414684853321e012a52', 'brand/logo_h'), 'logomark': ('cd769cb309a88d545ab22fa97a17f139', 'brand/logomark'),
                  'logo_v': ('2550104f2af7b5aa9fe419be8e7ae274', 'brand/logo_v'), 'wordmark': ('9e616975bc6f24842c9ab5570ea14fa6', 'brand/wordmark')}.items():
    B[k] = b; L[k] = '/home/claude/tasawy-assets/%s.webp' % p
W, H = 1280, 905   # A4 landscape
NAME = 'ليلى محمد أحمد'
CERT_ID = 'TSW-L1-7F3K-92QD'
DATE = '٢ ديسمبر ٢٠٢٦'
DEEP = '#240F60'
INTRO = 'تفخر منصّة عالم تساوي بأن تمنح هذه الشهادة إلى'
REASON = 'تقديرًا لإتمام رحلة «حيّ المستكشفين» بنجاح، وإتقان ١٨ درسًا في فهم مكوّنات الكمبيوتر وطريقة عمله، وحماية المعلومات الخاصة على الإنترنت، وحلّ المشكلات بالتفكير المنطقي خطوةً بخطوة.'
TAG = 'مستكشف رقمي صغير… وخطوة كبيرة نحو المستقبل'

def qr(seed, n=25, cell=4):
    h = hashlib.sha256(seed.encode()).digest() * 12
    bits = ''.join(format(x, '08b') for x in h)
    out, k = '', 0
    fz = lambda r, c: (r < 8 and c < 8) or (r < 8 and c >= n - 8) or (r >= n - 8 and c < 8)
    for r in range(n):
        for c in range(n):
            if fz(r, c): continue
            if bits[k] == '1': out += '<rect x="%d" y="%d" width="%d" height="%d"></rect>' % (c * cell, r * cell, cell, cell)
            k += 1
    f = lambda x, y: '<rect x="%d" y="%d" width="%d" height="%d"></rect><rect x="%d" y="%d" width="%d" height="%d" fill="#fff"></rect><rect x="%d" y="%d" width="%d" height="%d"></rect>' % (
        x * cell, y * cell, 7 * cell, 7 * cell, (x + 1) * cell, (y + 1) * cell, 5 * cell, 5 * cell, (x + 2) * cell, (y + 2) * cell, 3 * cell, 3 * cell)
    s = n * cell
    return '<svg width="%d" height="%d" viewBox="0 0 %d %d" aria-label="رمز التحقّق" fill="%s">%s%s%s%s</svg>' % (s, s, s, s, DEEP, out, f(0, 0), f(n - 7, 0), f(0, n - 7))

def seal(size=118):
    pts = []
    for i in range(48):
        r = 50 if i % 2 == 0 else 45
        a = i * math.pi / 24
        pts.append('%.1f,%.1f' % (55 + r * math.cos(a), 55 + r * math.sin(a)))
    return ('<svg width="%d" height="%d" viewBox="0 0 110 110" aria-hidden="true"><polygon points="%s" fill="#FFBE21"></polygon>'
            '<circle cx="55" cy="55" r="39" fill="#6D2EC1"></circle><circle cx="55" cy="55" r="34" fill="none" stroke="#FFE08A" stroke-width="1.2" stroke-dasharray="1.5 2.5"></circle>'
            '<path d="M55 36l5.6 11.5 12.6 1.8-9.1 8.9 2.2 12.6L55 64.9 43.7 70.8l2.2-12.6-9.1-8.9 12.6-1.8z" fill="#FFBE21"></path></svg>') % (size, size, ' '.join(pts))

def mbadge(k, name, w=150, h=82, color=INK):
    return '<div style="width:%dpx;display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center"><img src="%s" alt="" style="height:%dpx"><span style="white-space:nowrap;font:700 14px Alexandria,sans-serif;color:%s">%s</span></div>' % (w, u(k), h, color, name)
BADGES = [('badge_exp', 'مستكشف الكمبيوتر'), ('badge_user', 'مستخدم ماهر'), ('badge_guard', 'حارس الأمان الرقمي'), ('badge_steps', 'مفكّر الخطوات')]

def verify_block(align='right', dark=False):
    c1, c2 = ('#fff', '#D9CCF5') if dark else (INK, MUTED)
    return ('<div style="display:flex;align-items:center;gap:14px;direction:rtl">'
            '<div style="background:#fff;padding:7px;border-radius:10px;border:1.5px solid %s;line-height:0">%s</div>'
            '<div style="display:flex;flex-direction:column;gap:4px;text-align:right">'
            '<span style="font:500 12px Alexandria,sans-serif;color:%s">رقم الشهادة</span>'
            '<b style="direction:ltr;text-align:right;font:700 15px/1.2 ui-monospace,Menlo,monospace;color:%s;letter-spacing:.5px">%s</b>'
            '<span style="font:500 12px/1.5 Alexandria,sans-serif;color:%s">امسح الرمز للتحقّق<br>من أصالة الشهادة</span></div></div>') % (
        BORDER, qr(CERT_ID), c2, c1, CERT_ID, c2)
def signblock(dark=False):
    c1, c2, ln = ('#fff', '#D9CCF5', '#D9CCF5') if dark else (INK, MUTED, '#B9AFCB')
    return ('<div style="display:flex;flex-direction:column;align-items:center;gap:6px;width:190px">'
            '<b style="font:700 17px Alexandria,sans-serif;color:%s">%s</b><span style="width:180px;height:1.5px;background:%s"></span>'
            '<span style="font:500 12.5px Alexandria,sans-serif;color:%s">تاريخ الإتمام</span></div>') % (c1, DATE, ln, c2)

def corner(pos, flip):
    return ('<svg width="86" height="86" viewBox="0 0 86 86" aria-hidden="true" style="position:absolute;%s;transform:%s">'
            '<path d="M6 80V30A24 24 0 0130 6h50" fill="none" stroke="%s" stroke-width="2.5"></path><path d="M16 80V36a20 20 0 0120-20h44" fill="none" stroke="%s" stroke-width="1"></path>'
            '<rect x="22" y="22" width="12" height="12" rx="2" transform="rotate(45 28 28)" fill="%s"></rect></svg>') % (pos, flip, GOLD, PUR, ORG)

# ---------- design A: classic formal ----------
A = ('<div dir="rtl" style="width:%dpx;height:%dpx;box-sizing:border-box;background:#FFFDF7;padding:26px;font-family:Alexandria,sans-serif">'
     '<div style="position:relative;height:100%%;box-sizing:border-box;border:3px solid %s;padding:10px">'
     '<div style="position:relative;height:100%%;box-sizing:border-box;border:1px solid %s;padding:40px 110px 34px;display:flex;flex-direction:column;align-items:center;text-align:center;'
     'background:radial-gradient(ellipse at 50%% 38%%,rgba(237,230,249,.55),rgba(255,253,247,0) 62%%)">'
     '%s%s%s%s'
     '<img src="%s" alt="عالم تساوي" style="height:66px">'
     '<div style="margin-top:22px;display:flex;align-items:center;gap:18px"><span style="width:70px;height:2px;background:%s"></span>'
     '<h1 style="margin:0;font:800 52px/1.2 %s;color:%s">شهادة إتمام</h1><span style="width:70px;height:2px;background:%s"></span></div>'
     '<span style="margin-top:8px;font:700 18px Alexandria,sans-serif;color:%s;letter-spacing:.3px">المستوى الأول · حيّ المستكشفين</span>'
     '<span style="margin-top:28px;font:500 18px Alexandria,sans-serif;color:%s">%s</span>'
     '<b style="margin-top:10px;font:800 50px/1.3 %s;color:%s">%s</b>'
     '<span style="width:420px;height:3px;margin-top:6px;background:linear-gradient(90deg,transparent,%s 20%%,%s 80%%,transparent)"></span>'
     '<p style="margin:18px 0 0;max-width:720px;font:500 17px/1.85 Alexandria,sans-serif;color:%s">%s</p>'
     '<div style="display:flex;gap:26px;margin-top:22px">%s</div>'
     '<div style="margin-top:auto;width:100%%;display:grid;grid-template-columns:1fr auto 1fr;align-items:end">'
     '<div style="justify-self:start">%s</div><div style="display:flex;flex-direction:column;align-items:center;gap:6px">%s<span style="font:700 13px Alexandria,sans-serif;color:%s">%s</span></div>'
     '<div style="justify-self:end">%s</div></div>'
     '</div></div></div>') % (
    W, H, GOLD, PUR,
    corner('top:-2px;right:-2px', 'scaleX(-1)'), corner('top:-2px;left:-2px', 'none'), corner('bottom:-2px;right:-2px', 'scale(-1,-1)'), corner('bottom:-2px;left:-2px', 'scaleY(-1)'),
    u('logo_h'), GOLD, HEAD, DEEP, GOLD, PUR, MUTED, INTRO, HEAD, PUR, NAME, GOLD, GOLD, INK, REASON,
    ''.join(mbadge(k, n) for k, n in BADGES),
    verify_block(), seal(), PUR, TAG, signblock())

# ---------- design B: modern brand band ----------
band = ('<div style="width:380px;flex:none;box-sizing:border-box;background:linear-gradient(165deg,%s,%s);color:#fff;padding:44px 36px 36px;display:flex;flex-direction:column;align-items:center;gap:22px;position:relative;overflow:hidden">'
        '<div style="position:absolute;width:300px;height:300px;border-radius:50%%;border:2px solid rgba(255,255,255,.08);bottom:-120px;right:-120px"></div>'
        '<div style="background:#fff;border-radius:28px;padding:18px 22px;box-shadow:0 10px 30px rgba(0,0,0,.18)"><img src="%s" alt="عالم تساوي" style="height:150px;display:block"></div>'
        '<div style="margin:auto 0;padding-bottom:90px;display:flex;flex-direction:column;align-items:center;gap:22px">'
        '<span style="display:flex;align-items:center;gap:12px;font:800 18px Alexandria,sans-serif;color:#FFE08A"><span style="width:34px;height:2px;border-radius:2px;background:linear-gradient(90deg,transparent,#FFBE21)"></span>'
        '<span style="background:rgba(255,190,33,.14);border:1.5px solid rgba(255,190,33,.45);border-radius:999px;padding:6px 18px">الشارات الأربع</span>'
        '<span style="width:34px;height:2px;border-radius:2px;background:linear-gradient(90deg,#FFBE21,transparent)"></span></span>'
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:26px 14px">%s</div></div>'
        '<span style="font:600 13px/1.6 Alexandria,sans-serif;color:#CFC2EE;text-align:center">عالم تساوي · تعلّم رقمي آمن للأطفال</span></div>') % (
    PUR, DEEP, u('logo_v'), ''.join(mbadge(k, n, 138, 88, '#fff') for k, n in BADGES))
main = ('<div style="flex:1;box-sizing:border-box;padding:58px 64px 44px;display:flex;flex-direction:column;align-items:flex-start;text-align:right;position:relative;overflow:hidden">'
        '<img src="%s" alt="" aria-hidden="true" style="position:absolute;left:-70px;bottom:120px;width:420px;opacity:.045;filter:grayscale(1);pointer-events:none">'
        '<span style="display:inline-flex;align-items:center;gap:8px;background:#FFF3CF;border:1.5px solid %s;color:%s;border-radius:999px;padding:6px 16px;font:800 15px Alexandria,sans-serif">المستوى الأول · حيّ المستكشفين</span>'
        '<h1 style="margin:22px 0 0;font:800 64px/1.15 %s;color:%s">شهادة إتمام</h1>'
        '<span style="width:90px;height:6px;border-radius:6px;margin-top:16px;background:linear-gradient(90deg,%s,%s)"></span>'
        '<div style="margin:auto 0;padding-bottom:70px;display:flex;flex-direction:column;align-items:flex-start;position:relative">'
        '<span style="font:500 20px Alexandria,sans-serif;color:%s">%s</span>'
        '<b style="margin-top:22px;font:800 62px/1.3 %s;color:%s">%s</b>'
        '<p style="margin:26px 0 0;max-width:660px;font:500 19px/1.9 Alexandria,sans-serif;color:%s">%s</p>'
        '<div style="margin-top:34px;display:flex;align-items:center;gap:12px;background:#FFF6DB;border:1.5px solid #FFD66B;border-inline-start:6px solid %s;border-radius:12px;padding:14px 22px;font:800 19px Alexandria,sans-serif;color:%s">'
        '<span style="color:%s;font-size:22px">★</span>%s</div></div>'
        '<div style="width:100%%;display:flex;align-items:center;justify-content:space-between;padding-top:24px;border-top:1.5px solid %s;position:relative">'
        '%s%s%s</div></div>') % (
    u('logomark'), GOLD, '#8A5A00', HEAD, DEEP, ORG, GOLD, MUTED, INTRO, HEAD, PUR, NAME, INK, REASON, GOLD, DEEP, GOLD, TAG, '#EDE6F9', verify_block(), signblock(), seal(100))
Bd = '<div dir="rtl" style="width:%dpx;height:%dpx;display:flex;background:#fff;font-family:Alexandria,sans-serif;overflow:hidden">%s%s</div>' % (W, H, band, main)

def save_sized(name, title, body, w=W, h=H):
    save(name, title, body)
    ext = '.html' if LOCAL else '.dc.html'
    p = os.path.join(OUT, name + ext)
    s = open(p, encoding='utf-8').read().replace('"$preview":{"width":1280,"height":720}', '"$preview":{"width":%d,"height":%d}' % (w, h))
    open(p, 'w', encoding='utf-8').write(s)
open('/home/claude/tools/cert_b_fragment.html','w',encoding='utf-8').write(Bd)
save_sized('Cert-A', 'الشهادة: التصميم أ (رسمي كلاسيكي)', A)
save_sized('Cert-B', 'الشهادة: التصميم ب (عصري بهوية تساوي)', Bd)
print('ok')
