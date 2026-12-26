import sys
exec(open('/home/claude/tools/gen_common.py', encoding='utf-8').read())
AV = {'fennec': '5a773a4651217850a5f29a1ead9ed1e2', 'camel': '2a97aa546dd8c51179655b70ac8486a3', 'hoopoe': '938599372d9c50cea0b8f4dfeb55161f',
      'owl': 'a09fd4f13c4cbb9c6ccf9c9c22906e9e', 'cat': 'dc1a0aef314cfed21f8c0047e144c749', 'turtle': '86ebf01b8c347667f402af9c48335ffc',
      'fennec_cool': 'a5ee23fdad3277bebc1e7cf7c32a975c', 'camel_cool': '698be6de8593da9ca26a79b1ffe44e0c', 'hoopoe_cool': 'cd66bc478173b00da06d54c6a13f94dd',
      'owl_cool': 'b387eee296b52a16ceb3e929550f554d', 'cat_cool': 'c3381cb8108619fccc913808c02dcf65', 'turtle_cool': '26c67bfc4e898dd25462ed75eaf328b2'}
for k, b in AV.items():
    B['av_' + k] = b; L['av_' + k] = '/home/claude/tasawy-assets/avatars/av_%s.webp' % k
B['bg_map'] = '912e0e842498fa0c4419ca3874cd2f83'; L['bg_map'] = '/home/claude/tasawy-assets/backgrounds/bg_map_l1_v2.webp'
B['sawi_curious'] = '0b0c8cee3af81c6603a363e3e79997e0'
TINT = {'fennec': '#FCEBD0', 'camel': '#F6E2CC', 'hoopoe': '#FFE3D3', 'owl': '#DDF1EE', 'cat': '#ECEBF2', 'turtle': '#E3F3DA'}
AR = '٠١٢٣٤٥٦٧٨٩'

def avatar(key, d, ring='#fff'):
    base = key.replace('_cool', '')
    return ('<span style="width:%dpx;height:%dpx;flex:none;border-radius:50%%;background:%s;border:5px solid %s;box-sizing:border-box;overflow:hidden;display:block;box-shadow:0 5px 0 %s">'
            '<img src="%s" alt="" style="width:100%%;height:100%%;object-fit:contain;object-position:50%% 100%%;display:block;transform:translateY(6%%) scale(1.02)"></span>') % (
        d, d, TINT[base], ring, BORDER, u('av_' + key))

def backbtn(label):
    return ('<div style="position:absolute;top:22px;right:26px;display:flex;align-items:center;gap:12px">'
            '<button aria-label="رجوع" style="width:56px;height:56px;border-radius:50%%;border:0;background:#fff;display:grid;place-items:center;box-shadow:0 4px 0 %s">%s</button>'
            '<div style="background:#fff;border-radius:999px;padding:12px 22px;box-shadow:0 4px 0 %s;font:800 22px %s;color:%s">%s</div></div>') % (
        BORDER, icon('next', INK, 26).replace('M15 5l-7 7 7 7', 'M9 5l7 7-7 7'), BORDER, HEAD, INK, label)

parents = ('<button style="position:absolute;bottom:30px;left:34px;display:flex;align-items:center;gap:8px;background:#fff;border:3px solid %s;border-radius:999px;padding:11px 20px;'
           'box-shadow:0 4px 0 %s;font:700 18px Alexandria,sans-serif;color:%s"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="%s" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2.5"></rect><path d="M8 11V8a4 4 0 018 0v3"></path></svg>ركن الأهل</button>') % (BORDER, BORDER, INK, MUTED)

def bg(inner):
    return ('<div dir="rtl" style="width:1280px;height:720px;position:relative;overflow:hidden;font-family:Alexandria,sans-serif;color:#262039;background:#F8F6FC">'
            '<img src="%s" alt="" style="position:absolute;inset:-20px;width:1320px;height:760px;object-fit:cover;filter:blur(10px)">'
            '<div style="position:absolute;inset:0;background:rgba(248,246,252,.55)"></div>%s</div>') % (u('bg_map'), inner)

# ---------- 1. who is learning today ----------
KIDS = [('fennec', 'لولو', 'الصغار'), ('turtle_cool', 'سمسم', 'الكبار'), ('owl', 'زيزو', 'الصغار')]
def kidcard(key, name):
    return ('<button aria-label="%s" style="width:190px;box-sizing:border-box;background:#fff;border:3px solid %s;border-radius:30px;padding:22px 12px 18px;display:flex;flex-direction:column;align-items:center;gap:14px;'
            'box-shadow:0 7px 0 %s,0 18px 36px rgba(36,15,96,.10)">%s<b style="font:800 26px %s;color:%s">%s</b></button>') % (name, BORDER, BORDER, avatar(key, 140), HEAD, INK, name)
guest = ('<button style="width:190px;box-sizing:border-box;background:rgba(255,255,255,.7);border:3px dashed #B9AFCB;border-radius:30px;padding:22px 12px 18px;display:flex;flex-direction:column;align-items:center;gap:14px">'
         '<span style="width:140px;height:140px;border-radius:50%%;background:#EDE6F9;display:grid;place-items:center"><svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="%s" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"></circle><path d="M4 21c1-4.5 4.5-7 8-7s7 2.5 8 7"></path></svg></span>'
         '<b style="font:800 26px %s;color:%s">ضيف</b></button>') % (PUR, HEAD, MUTED)
s1 = bg(
    '<h1 style="position:absolute;top:96px;right:%dpx;left:40px;margin:0;text-align:center;font:800 44px/1.5 %s;color:%s">مَن سيتعلّم اليوم؟</h1>' % (P_RIGHT, HEAD, INK) +
    '<div style="position:absolute;top:210px;right:%dpx;left:40px;display:flex;justify-content:center;gap:22px">%s</div>' % (P_RIGHT, ''.join(kidcard(k, n) for k, n, _ in KIDS) + guest) +
    colbubble('ساوي', 'أهلًا بك! اضغط على صورتك لنبدأ.', size=22) + colchar('sawi_idle', 'ساوي يرحّب', H_SAWI) +
    parents)

# ---------- picture PIN icons (drawn in code) ----------
PIC = {
 'star': ('نجمة', '<path d="M32 8l7 15 16 2-12 11 3 16-14-8-14 8 3-16L9 25l16-2z" fill="#FFBE21" stroke="#E09A00" stroke-width="2.5" stroke-linejoin="round"></path>'),
 'moon': ('قمر', '<path d="M40 10a22 22 0 1 0 14 34A18 18 0 0 1 40 10z" fill="#5B8DEF" stroke="#3F6FD0" stroke-width="2.5" stroke-linejoin="round"></path>'),
 'sun': ('شمس', '<circle cx="32" cy="32" r="12" fill="#FE9A2E"></circle>' + ''.join('<rect x="30" y="6" width="4" height="10" rx="2" fill="#FE9A2E" transform="rotate(%d 32 32)"></rect>' % a for a in range(0, 360, 45))),
 'apple': ('تفاحة', '<path d="M32 22c-6-5-20-4-20 12 0 12 9 22 14 22 3 0 4-2 6-2s3 2 6 2c5 0 14-10 14-22 0-16-14-17-20-12z" fill="#F0605D"></path><path d="M32 22c0-6 2-10 6-12" stroke="#7A4B2A" stroke-width="3" stroke-linecap="round" fill="none"></path><path d="M36 14c4-4 10-4 12-2-3 4-8 5-12 2z" fill="#4CB36B"></path>'),
 'fish': ('سمكة', '<g transform="translate(32 32) scale(1.3) translate(-32 -32)"><path d="M8 32c8-12 26-14 38 0-12 14-30 12-38 0z" fill="#2BB3A3"></path><path d="M44 32l12-10v20z" fill="#1E9486"></path><circle cx="20" cy="30" r="3" fill="#fff"></circle><circle cx="20" cy="30" r="1.5" fill="#262039"></circle></g>'),
 'flower': ('وردة', ''.join('<circle cx="%d" cy="%d" r="9" fill="#F27BA8"></circle>' % (32 + round(12 * __import__('math').cos(a)), 28 + round(12 * __import__('math').sin(a))) for a in [i * 1.2566 for i in range(5)]) + '<circle cx="32" cy="28" r="7" fill="#FFBE21"></circle><path d="M32 40v18" stroke="#4CB36B" stroke-width="4" stroke-linecap="round"></path>'),
 'car': ('سيارة', '<path d="M10 38l5-12c1-3 3-4 6-4h20c3 0 5 1 6 4l5 12v8H10z" fill="#3A8DDE"></path><path d="M19 26h26l3 9H16z" fill="#CFE6FA"></path><circle cx="20" cy="46" r="6" fill="#262039"></circle><circle cx="44" cy="46" r="6" fill="#262039"></circle>'),
 'tree': ('شجرة', '<rect x="28" y="38" width="8" height="18" rx="2" fill="#A0673A"></rect><circle cx="32" cy="26" r="16" fill="#4CB36B"></circle><circle cx="24" cy="30" r="9" fill="#5CC27B"></circle>'),
 'heart': ('قلب', '<path d="M32 54S10 40 10 24c0-7 5-12 11-12 5 0 8 3 11 7 3-4 6-7 11-7 6 0 11 5 11 12 0 16-22 30-22 30z" fill="#E86A92"></path>'),
}
def picsvg(k, s):
    return '<svg width="%d" height="%d" viewBox="0 0 64 64" aria-hidden="true">%s</svg>' % (s, s, PIC[k][1])

def pintile(k):
    return ('<button aria-label="%s" style="width:112px;height:100px;box-sizing:border-box;background:#fff;border:3px solid %s;border-radius:24px;display:grid;place-items:center;box-shadow:0 5px 0 %s">%s</button>') % (
        PIC[k][0], BORDER, BORDER, picsvg(k, 62))
def slot(k=None, n=None):
    if k:
        return '<span style="width:76px;height:76px;border-radius:22px;background:#fff;border:3px solid %s;display:grid;place-items:center;box-shadow:0 4px 0 %s">%s</span>' % (PUR, PUR, picsvg(k, 46))
    return '<span style="width:76px;height:76px;box-sizing:border-box;border-radius:22px;background:#F8F6FC;border:3px dashed #B9AFCB;display:grid;place-items:center;font:800 24px Alexandria,sans-serif;color:#B9AFCB">%s</span>' % AR[n]

def who(key, name, sub):
    return ('<div style="width:300px;flex:none;display:flex;flex-direction:column;align-items:center;gap:12px;text-align:center">%s'
            '<b style="font:800 30px %s;color:%s">%s</b><p style="margin:0;font:700 20px/1.6 Alexandria,sans-serif;color:%s">%s</p></div>') % (avatar(key, 150), HEAD, INK, name, MUTED, sub)

# ---------- 2. picture PIN (young) ----------
grid = ''.join(pintile(k) for k in ['star', 'moon', 'sun', 'apple', 'fish', 'flower', 'car', 'tree', 'heart'])
s2 = bg(backbtn('الدخول') +
    cpanel('<div style="display:flex;align-items:center;gap:30px;height:100%%">%s'
           '<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:18px">'
           '<div style="display:flex;gap:12px">%s</div>'
           '<div style="display:grid;grid-template-columns:repeat(3,112px);gap:14px">%s</div></div></div>' % (
               who('fennec', 'لولو', 'اختر صورك السرّية<br>الثلاث بالترتيب'), slot('star') + slot('fish') + slot(n=3), grid)) +
    colbubble('ساوي', 'صورتان… بقيت واحدة!', size=22) + plate('sawi_curious', 'ساوي ينتظر'))

# ---------- 3. number PIN (older) ----------
def key(lbl, aria=None, kind='num'):
    st = 'width:96px;height:72px;box-sizing:border-box;border-radius:22px;display:grid;place-items:center;'
    if kind == 'num':
        return '<button style="%sbackground:#fff;border:3px solid %s;box-shadow:0 5px 0 %s;font:800 32px Alexandria,sans-serif;color:%s">%s</button>' % (st, BORDER, BORDER, INK, lbl)
    if kind == 'del':
        return ('<button aria-label="امسح" style="%sbackground:#EDE6F9;border:0;box-shadow:0 5px 0 %s"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="%s" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
                '<path d="M9 5h10a2 2 0 012 2v10a2 2 0 01-2 2H9l-6-7z"></path><path d="M12 9.5l5 5M17 9.5l-5 5"></path></svg></button>') % (st, BORDER, PUR)
    return '<span style="%s"></span>' % st
dots = ''.join('<span style="width:26px;height:26px;border-radius:50%%;%s"></span>' % ('background:%s' % PUR if i < 2 else 'background:#fff;border:3px solid #B9AFCB;box-sizing:border-box') for i in range(4))
pad = ''.join(key(AR[n]) for n in [1, 2, 3, 4, 5, 6, 7, 8, 9]) + key('', kind='blank') + key(AR[0]) + key('', kind='del')
s3 = bg(backbtn('الدخول') +
    cpanel('<div style="display:flex;align-items:center;gap:30px;height:100%%">%s'
           '<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:22px">'
           '<div aria-label="تمّ إدخال رقمين من أربعة" style="display:flex;gap:18px;direction:ltr">%s</div>'
           '<div style="display:grid;grid-template-columns:repeat(3,96px);gap:12px;direction:ltr">%s</div></div></div>' % (
               who('turtle_cool', 'سمسم', 'اكتب رقمك السرّي<br>(٤ أرقام)'), dots, pad)) +
    colbubble('ساوي', 'لا تُخبر أحدًا برقمك السرّي، إلّا أهلك.', size=22) + plate('sawi_curious', 'ساوي ينتظر'))

save('Login-1-Who', 'مَن سيتعلّم اليوم؟', s1)
save('Login-2-PicPIN', 'الرقم السرّي بالصور (الصغار)', s2)
save('Login-3-NumPIN', 'الرقم السرّي بالأرقام (الكبار)', s3)

# ---------- 4. too many tries: short wait (backoff) ----------
B['sawi_encourage'] = '94d86bae357b503430bf389b32caab1c'
R = 92; C = 2 * 3.14159 * R; frac = 24 / 30
ring = ('<div style="position:relative;width:220px;height:220px">'
        '<svg width="220" height="220" viewBox="0 0 220 220" aria-hidden="true" style="transform:rotate(-90deg)">'
        '<circle cx="110" cy="110" r="%d" fill="#FFF8E6" stroke="#F3EDF9" stroke-width="18"></circle>'
        '<circle cx="110" cy="110" r="%d" fill="none" stroke="%s" stroke-width="18" stroke-linecap="round" stroke-dasharray="%.1f %.1f"></circle></svg>'
        '<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center">'
        '<b style="font:800 54px/1.1 Alexandria,sans-serif;color:%s">٢٤</b><span style="font:700 18px Alexandria,sans-serif;color:%s">ثانية</span></div></div>') % (
    R, R, GOLD, C * frac, C, INK, MUTED)
help_ = ('<div style="display:flex;align-items:center;gap:14px;background:#F8F6FC;border-radius:22px;padding:14px 20px">'
         '<span style="width:48px;height:48px;flex:none;border-radius:50%%;background:#EDE6F9;display:grid;place-items:center"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="%s" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">'
         '<circle cx="8" cy="7" r="3"></circle><circle cx="17" cy="9" r="2.4"></circle><path d="M2.5 20c.6-3.8 2.8-6 5.5-6s4.9 2.2 5.5 6M13.5 20c.4-2.8 1.8-4.6 3.5-4.6s3.1 1.8 3.5 4.6"></path></svg></span>'
         '<p style="margin:0;font:700 19px/1.6 Alexandria,sans-serif;color:%s">نسيت صورك السرّية؟ اطلب المساعدة من أهلك.</p></div>') % (PUR, INK)
s4 = bg(backbtn('الدخول') +
    cpanel('<div style="display:flex;align-items:center;gap:30px;height:100%%">%s'
           '<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:18px;text-align:center">'
           '<h2 style="margin:0;font:800 32px/1.5 %s;color:%s">لنأخذ استراحة قصيرة</h2>%s'
           '<p style="margin:0;font:700 20px/1.6 Alexandria,sans-serif;color:%s">بعدها يمكنك المحاولة مرة أخرى.</p>%s</div></div>' % (
               who('fennec', 'لولو', ''), HEAD, INK, ring, MUTED, help_)) +
    colbubble('ساوي', 'لا بأس! كلّنا ننسى أحيانًا. سنحاول بعد قليل.', size=22) + plate('sawi_encourage', 'ساوي يشجّع'))
save('Login-4-Wait', 'استراحة قصيرة بعد محاولات كثيرة', s4)
