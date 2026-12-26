import re, json, os
P = '/home/claude/canvas/project/'
old = {i: open('/home/claude/tools/l33_orig/L33-%02d.dc.html' % i, encoding='utf-8').read() for i in range(1, 9)}

def dots(n, total=10):
    s = ''
    for i in range(1, total + 1):
        w = 34 if i == n else 14
        c = '#6D2EC1' if i <= n else '#DCD1EE'
        s += '<span style="width:%dpx;height:14px;border-radius:999px;background:%s"></span>' % (w, c)
    return s

def set_dots(h, n, title):
    h = re.sub(r'aria-label="الشريحة \d+ من 8"', 'aria-label="الشريحة %d من 10"' % n, h)
    h = re.sub(r'(aria-label="الشريحة \d+ من 10"[^>]*>)(?:<span[^>]*></span>)+', lambda m: m.group(1) + dots(n), h)
    h = re.sub(r'<title>[^<]*</title>', '<title>الدرس 3.3 — الشريحة %d: %s</title>' % (n, title), h)
    return h

CHECK = '<path d="M5 12.5l4.5 4.5L19 7.5"></path>'
X = '<path d="M6 6l12 12M18 6L6 18"></path>'
RETRY = '<path d="M20 12a8 8 0 11-2.3-5.6"></path><path d="M20 4v5h-5"></path>'
def ico(path, size, color, sw=2.4):
    return '<svg width="%d" height="%d" viewBox="0 0 24 24" fill="none" stroke="%s" stroke-width="%s" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">%s</svg>' % (size, size, color, sw, path)
LOCK = '<rect x="5" y="11" width="14" height="10" rx="2.5"></rect><path d="M8 11V8a4 4 0 018 0v3"></path>'
LOCK_OPEN = '<rect x="5" y="11" width="14" height="10" rx="2.5"></rect><path d="M8 11V8a4 4 0 017.5-2"></path>'

import sys; sys.path.insert(0, '/home/claude/tools'); from disable_next import fix
out = {}

# ---------- 1: story ----------
h = set_dots(old[1], 1, 'قصة الافتتاح')
# Salma between Adam and Noor
salma = ('<div style="position:absolute;left:785px;top:664px;width:150px;height:24px;border-radius:50%;background:rgba(58,28,112,.22);filter:blur(7px)"></div>'
         '<img src="/_blob/70655f66aa3cedc32713636ce623e0aa" alt="سلمى فرحانة لأنها خمّنت كلمة السر" style="position:absolute;right:330px;bottom:40px;height:350px;filter:drop-shadow(0 10px 14px rgba(36,15,96,.18))">')
h = h.replace('<img src="/_blob/14d755a40ee3b3ef5cf4fb7001cdd079"', salma + '<img src="/_blob/3d8bd1eddd3c6b8669d5d429cf46b758"', 1)
h = h.replace('alt="آدم يكتب كلمة السر"', 'alt="آدم متفاجئ"')
# lock popup: open, green
pop_old = re.search(r'<div style="position:absolute;left:720px;top:160px">[\s\S]*?آدم</div></div></div>', h).group(0)
pop = ('<div style="position:absolute;left:470px;top:250px"><div style="width:270px;box-sizing:border-box;background:#fff;border-radius:22px;padding:14px 16px;box-shadow:0 8px 0 #DCD1EE,0 18px 36px rgba(36,15,96,.14);display:flex;flex-direction:column;gap:8px">'
       '<div style="display:flex;align-items:center;gap:8px;font:800 16px Alexandria,sans-serif;color:#706781">' + ico(LOCK_OPEN, 20, '#706781', 2.2) + 'كلمة السرّ للعبتي</div>'
       '<div style="display:flex;align-items:center;justify-content:space-between;border:3px solid #16A36F;background:#E6F7EF;border-radius:14px;padding:8px 12px"><span style="font:800 24px \'Baloo Bhaijaan 2\',Alexandria,sans-serif;color:#240F60">آدم</span>'
       '<span style="width:40px;height:40px;border-radius:12px;background:#16A36F;display:grid;place-items:center">' + ico(LOCK_OPEN, 24, '#fff', 2.2) + '</span></div></div></div>')
h = h.replace(pop_old, pop)
# bubble: Adam line 3 of 4, above Adam
b_old = re.search(r'<div style="position:absolute;top:100px;right:760px;width:460px;[\s\S]*?اسمع مرة أخرى</button></div>', h).group(0)
b = b_old.replace('right:760px;width:460px', 'right:60px;width:420px').replace('>الجدة نور<', '>آدم<').replace('٢ من ٣', '٣ من ٤')
b = re.sub(r'(<p style="margin:0;font-size:26px[^>]*>)[^<]*', r'\1يا إلهي! عرفتِها من أول مرة!', b)
b = b.replace('right:360px"><path', 'right:120px"><path')
h = h.replace(b_old, b)
out[1] = h

# ---------- 2: key ----------
h = set_dots(old[2], 2, 'الشرح: مثل مفتاح البيت')
h = h.replace('<h2 style="margin:0;font-family:\'Baloo Bhaijaan 2\',Alexandria,sans-serif;font-weight:800;font-size:32px;line-height:1.6;color:#240F60">كلمة السرّ مثل مفتاح البيت</h2>',
              '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px"><h2 style="margin:0;font-family:\'Baloo Bhaijaan 2\',Alexandria,sans-serif;font-weight:800;font-size:32px;line-height:1.6;color:#240F60">كلمة السرّ مثل مفتاح البيت</h2>'
              '<span style="background:#EDE6F9;border-radius:999px;padding:6px 16px;font:700 17px Alexandria,sans-serif;color:#240F60">وتُسمّى أيضًا: <b style="font-weight:800;color:#6D2EC1">كلمة المرور</b></span></div>')
h = h.replace('نعطيه فقط لوالدينا.', 'يعرفه أبي وأمي فقط.')
h = h.replace('١ من ٢', '٢ من ٣').replace('لا نعطي مفتاح البيت لغريب، ولا لصديق في المدرسة.', 'لا نعطيه لغريب، ولا لصديق.')
out[2] = h

# ---------- 3: easy to guess ----------
h = set_dots(old[3], 3, 'الشرح: كلمات سر يسهل تخمينها')
panel_old = re.search(r'<div style="position:absolute;top:110px;right:404px;left:40px;height:440px;[\s\S]*?لا تستخدم هذا المثال نفسه!</span></div></div>', h).group(0)
def weak(t, latin=False):
    f = "800 46px Montserrat,Alexandria,sans-serif" if latin else "800 34px 'Baloo Bhaijaan 2',Alexandria,sans-serif"
    return ('<div style="position:relative;background:#FDECEC;border:3px solid #E5534B;border-radius:26px;box-shadow:0 5px 0 #E5534B;display:grid;place-items:center;height:118px">'
            '<span style="position:absolute;top:12px;right:12px;width:38px;height:38px;border-radius:50%;background:#E5534B;display:grid;place-items:center">' + ico(X, 22, '#fff', 3) + '</span>'
            '<b dir="auto" style="font:%s;color:#B3261E">%s</b></div>' % (f, t))
def weak(t, latin=False):
    f = "800 30px Montserrat,Alexandria,sans-serif" if latin else "800 26px 'Baloo Bhaijaan 2',Alexandria,sans-serif"
    return ('<div style="position:relative;background:#FDECEC;border:3px solid #E5534B;border-radius:22px;box-shadow:0 5px 0 #E5534B;display:grid;place-items:center;height:84px">'
            '<span style="position:absolute;top:-12px;right:-10px;width:32px;height:32px;border-radius:50%;background:#E5534B;border:3px solid #fff;display:grid;place-items:center">' + ico(X, 16, '#fff', 3) + '</span>'
            '<b dir="auto" style="font:%s;color:#B3261E">%s</b></div>' % (f, t))
def group(label, icon, cards, cols):
    return ('<div style="background:#F8F6FC;border-radius:24px;padding:14px 18px 20px;display:flex;flex-direction:column;gap:14px">'
            '<div style="display:flex;align-items:center;gap:10px;font:800 19px Alexandria,sans-serif;color:#240F60"><span style="width:34px;height:34px;border-radius:10px;background:#EDE6F9;display:grid;place-items:center">' + icon + '</span>' + label + '</div>'
            '<div style="display:grid;grid-template-columns:repeat(%d,1fr);gap:16px">' % cols + ''.join(cards) + '</div></div>')
USER = '<circle cx="12" cy="8" r="4"></circle><path d="M4.5 20a7.5 7.5 0 0115 0"></path>'
SEQ = '<path d="M4 17l5-5 4 4 7-8"></path><path d="M15 8h5v5"></path>'
panel = ('<div style="position:absolute;top:110px;right:404px;left:40px;height:460px;box-sizing:border-box;background:#fff;border-radius:34px;padding:26px 32px;box-shadow:0 8px 0 #DCD1EE,0 24px 50px rgba(36,15,96,.12);display:flex;flex-direction:column;gap:16px">'
         '<h2 style="margin:0;font-family:\'Baloo Bhaijaan 2\',Alexandria,sans-serif;font-weight:800;font-size:30px;line-height:1.5;color:#240F60">كلمات سرّ يسهل تخمينها</h2>'
         + group('عنك', ico(USER, 20, '#6D2EC1', 2.2), [weak('اسمي'), weak('تاريخ ميلادي')], 2)
         + group('متتالية أو مكرّرة', ico(SEQ, 20, '#6D2EC1', 2.2), [weak('123456', True), weak('أ ب ت ث'), weak('abcd', True), weak('0000', True)], 4)
         + '</div>')
h = h.replace(panel_old, panel)
h = h.replace('٣ من ٣', '٣ من ٣').replace('اختاروها دائمًا مع والديكم.', 'يخمّنها أي أحد بسهولة.')
out[3] = h

# ---------- 4: mix to strengthen (new) ----------
h = set_dots(old[3], 4, 'الشرح: اخلط لتقوّي القفل')
panel_old = re.search(r'<div style="position:absolute;top:110px;right:404px;left:40px;height:440px;[\s\S]*?لا تستخدم هذا المثال نفسه!</span></div></div>', h).group(0)
def ingr(label, sample, bg, bd, fg):
    return ('<div style="flex:1;display:flex;align-items:center;justify-content:space-between;gap:8px;background:%s;border:3px solid %s;border-radius:18px;padding:8px 14px">'
            '<b style="font:800 20px Alexandria,sans-serif;color:#240F60">%s</b><span dir="ltr" style="font:800 22px Montserrat,Alexandria,sans-serif;color:%s;letter-spacing:2px">%s</span></div>') % (bg, bd, label, fg, sample)
def step(pw, n, label=None):
    segs = ''.join('<span style="width:30px;height:16px;border-radius:6px;background:%s"></span>' % ('#16A36F' if i < n else '#EDE6F9') for i in range(4))
    col = '#B3261E' if n == 1 else '#0E7A55'
    lab = ('<b style="width:84px;font:800 16px Alexandria,sans-serif;color:%s">%s</b>' % (col, label)) if label else '<span style="width:84px"></span>'
    return ('<div style="display:flex;align-items:center;gap:14px;background:#F8F6FC;border-radius:16px;padding:6px 16px">'
            '<span style="flex:1;font:800 26px \'Baloo Bhaijaan 2\',Alexandria,sans-serif;color:#240F60">%s</span>'
            '<span style="display:flex;align-items:center;gap:8px">' + ico(LOCK, 22, col, 2.2) + '<span dir="ltr" style="display:flex;gap:4px">%s</span></span>%s</div>') % (pw, segs, lab)
panel = ('<div style="position:absolute;top:110px;right:404px;left:40px;height:460px;box-sizing:border-box;background:#fff;border-radius:34px;padding:26px 32px;box-shadow:0 8px 0 #DCD1EE,0 24px 50px rgba(36,15,96,.12);display:flex;flex-direction:column;gap:14px">'
         '<div style="display:flex;align-items:center;justify-content:space-between"><h2 style="margin:0;font-family:\'Baloo Bhaijaan 2\',Alexandria,sans-serif;font-weight:800;font-size:30px;line-height:1.5;color:#240F60">اخلط لتقوّي القفل</h2>'
         '<span style="background:#FFF0E3;border-radius:999px;padding:5px 14px;font:700 15px Alexandria,sans-serif;color:#240F60">مثال فقط</span></div>'
         '<div style="display:flex;gap:12px">' + ingr('حروف', 'أ ب ج', '#EDE6F9', '#C9B5EC', '#6D2EC1') + ingr('أرقام', '7 3 9', '#DDF0FB', '#7CC3EA', '#1F6E99') + ingr('رموز', '! # @', '#FFF0E3', '#FFB37A', '#B34F00') + '</div>'
         + step('قمر', 1, 'ضعيف') + step('قمر7', 2) + step('قمر7!', 3) + step('قمر7!يطير', 4, 'قوي جدًا') + '</div>')
h = h.replace(panel_old, panel)
h = h.replace('٣ من ٣', '٣ من ٣').replace('اختاروها دائمًا مع والديكم.', 'كل إضافة تجعل القفل أقوى!')
h = h.replace('alt="الجدة نور تشرح"', 'alt="الجدة نور تشرح"')
out[4] = h

# ---------- 5: builder ----------
h = set_dots(old[4], 5, 'نشاط ابنِ جملة سر')
panel_old = re.search(r'<div style="position:absolute;top:110px;right:404px;left:40px;height:440px;[\s\S]*?</div>(?=<div style="position:absolute;right:72px)', h).group(0)
rows = [('حيوان', ['فيل', 'قرد', 'بطريق', 'ديناصور'], 0),
        ('فعل', ['يأكل', 'يرسم', 'يحمل', 'يلوّن'], 2),
        ('شيء', ['كعكة', 'بالونًا', 'مظلة', 'حذاءً'], 2),
        ('مكان', ['فوق السطح', 'في المطبخ', 'على الشاطئ', 'داخل الحافلة'], 2),
        ('رقم أو رمز', ['7', '3', '!', '#'], None)]
rh = ''
for lab, opts, sel in rows:
    cards = ''
    for i, o in enumerate(opts):
        if i == sel:
            st = 'background:#6D2EC1;border:3px solid #6D2EC1;color:#fff;box-shadow:0 4px 0 #240F60'
        elif sel is not None:
            st = 'background:#fff;border:3px solid #DCD1EE;color:#706781;box-shadow:0 4px 0 #DCD1EE;opacity:.6'
        else:
            st = 'background:#fff;border:3px solid #DCD1EE;color:#240F60;box-shadow:0 4px 0 #DCD1EE'
        cards += '<button style="flex:1;min-width:0;min-height:48px;padding:0 4px;white-space:nowrap;border-radius:16px;font:800 %dpx Alexandria,sans-serif;%s">%s</button>' % (16 if lab == 'مكان' else (22 if lab == 'رقم أو رمز' else 19), st, o)
    rh += ('<div style="display:flex;align-items:center;gap:8px"><span style="flex:none;width:52px;font:700 15px Alexandria,sans-serif;color:#706781">%s</span>%s</div>' % (lab, cards))
meter = ''
for i in range(5):
    meter = '<span style="height:40px;border-radius:12px;background:%s"></span>' % ('#16A36F' if i < 4 else '#EDE6F9') + meter
panel = ('<div style="position:absolute;top:110px;right:404px;left:40px;height:480px;box-sizing:border-box;background:#fff;border-radius:34px;padding:26px 30px;box-shadow:0 8px 0 #DCD1EE,0 24px 50px rgba(36,15,96,.12);display:flex;gap:22px">'
         '<div style="flex:1;display:flex;flex-direction:column;gap:10px">'
         '<h2 style="margin:0;font-family:\'Baloo Bhaijaan 2\',Alexandria,sans-serif;font-weight:800;font-size:28px;line-height:1.5;color:#240F60">ابنِ جملة سرّ مضحكة</h2>'
         '<div style="display:flex;align-items:center;gap:10px;background:#FFF3CF;border:3px dashed #FFBE21;border-radius:18px;padding:8px 16px;font:800 24px/1.6 \'Baloo Bhaijaan 2\',Alexandria,sans-serif;color:#240F60">فيل يحمل مظلة على الشاطئ <span style="display:inline-block;width:44px;height:6px;border-radius:3px;background:#E0C27A;margin-top:18px"></span></div>'
         + rh + '</div>'
         '<div style="flex:none;width:96px;display:flex;flex-direction:column;align-items:center;gap:10px;background:#F8F6FC;border-radius:24px;padding:14px 10px">'
         '<span style="width:56px;height:56px;border-radius:18px;background:#16A36F;display:grid;place-items:center">' + ico(LOCK, 32, '#fff', 2.2) + '</span>'
         '<div style="display:flex;flex-direction:column;gap:6px;width:46px;flex:1;justify-content:flex-end">' + meter + '</div>'
         '<b style="font:800 18px Alexandria,sans-serif;color:#0E7A55">⁦٤/٥⁩</b></div></div>')
h = h.replace(panel_old, panel)
h = h.replace('هل يخمّنها شخص يعرفك بسهولة؟', 'كلما كانت الجملة أغرب، صار القفل أقوى!')
h = h.replace('<b style="font-weight:800;color:#6D2EC1;font-size:19px">ساوي</b></div>', '<b style="font-weight:800;color:#6D2EC1;font-size:19px">ساوي</b><span style="margin-right:auto;background:#F8F6FC;border-radius:999px;padding:4px 12px;font-size:14px;color:#706781;font-weight:500">٢ من ٢</span></div>')
out[5] = fix(h)

# ---------- 6: sort ----------
h = set_dots(old[4], 6, 'نشاط قفل قوي أم ضعيف')
h = h.replace('>كلمة السر</span>', '>0000</span>')
TRAY = '<span style="background:#fff;border:3px solid #DCD1EE;border-radius:16px;padding:9px 14px;box-shadow:0 4px 0 #DCD1EE;font:800 17px Alexandria,sans-serif;color:#240F60">%s</span>'
h = h.replace('>0000</span>', '>0000</span>' + TRAY % 'أ ب ت ث' + TRAY % 'بطريق!يرقص3')
out[6] = fix(h)

# ---------- 6: quiz who ----------
out[7] = set_dots(old[5], 7, 'اختبار (إجابة صحيحة)')

# ---------- 7: scenario quiz (try again) ----------
h = set_dots(old[6], 8, 'اختبار موقف (حاول مرة أخرى)')
panel_old = re.search(r'<div style="position:absolute;top:110px;right:404px;left:40px;height:400px;[\s\S]*?12345</button></div>', h).group(0)
def opt(n, t, state=None):
    if state == 'retry':
        return ('<button style="display:flex;align-items:center;gap:14px;width:100%;box-sizing:border-box;background:#FDECEC;border:3px solid #E5534B;border-radius:22px;padding:10px 18px;box-shadow:0 5px 0 #E5534B;font:700 23px/1.6 Alexandria,sans-serif;color:#B3261E;text-align:right">'
                '<span style="width:42px;height:42px;border-radius:50%;background:#E5534B;display:grid;place-items:center;flex:none">' + ico(RETRY, 24, '#fff') + '</span>' + t + '</button>')
    return ('<button style="display:flex;align-items:center;gap:14px;width:100%;box-sizing:border-box;background:#fff;border:3px solid #DCD1EE;border-radius:22px;padding:10px 18px;box-shadow:0 5px 0 #DCD1EE;font:700 23px/1.6 Alexandria,sans-serif;color:#240F60;text-align:right">'
            '<span style="width:42px;height:42px;border-radius:50%;background:#EDE6F9;color:#6D2EC1;display:grid;place-items:center;flex:none;font:800 20px Alexandria,sans-serif">' + n + '</span>' + t + '</button>')
panel = ('<div style="position:absolute;top:110px;right:404px;left:40px;height:480px;box-sizing:border-box;background:#fff;border-radius:34px;padding:26px 36px;box-shadow:0 8px 0 #DCD1EE,0 24px 50px rgba(36,15,96,.12);display:flex;flex-direction:column;gap:14px">'
         '<p style="margin:0;font:700 20px Alexandria,sans-serif;color:#706781">في لعبة، كتب لك أحد:</p>'
         '<div style="align-self:flex-start;display:flex;align-items:center;gap:12px">'
         '<span style="flex:none;width:46px;height:46px;border-radius:50%;background:#D9D3E4;display:grid;place-items:center"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#706781" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="9" r="4"></circle><path d="M4.5 20a7.5 7.5 0 0115 0"></path></svg></span>'
         '<div style="background:#EDE6F9;border-radius:20px 20px 20px 6px;padding:10px 18px;font:800 22px/1.6 Alexandria,sans-serif;color:#240F60">أعطني كلمة سرّك لأعطيك جائزة!</div></div>'
         '<h2 style="margin:0;font-family:\'Baloo Bhaijaan 2\',Alexandria,sans-serif;font-weight:800;font-size:30px;line-height:1.5;color:#240F60">ماذا تفعل؟</h2>'
         + opt('١', 'لا أعطيه، وأخبر أهلي') + opt('٢', 'أعطيه لأنه سيعطيني جائزة') + opt('٣', 'أعطيه نصفها فقط', 'retry') + '</div>')
h = h.replace(panel_old, panel)
h = h.replace('هذه سهلة التخمين. تذكّر مثال القطّة والموز!', 'حتى نصفها يساعده على تخمينها.')
out[8] = fix(h)

# ---------- 9: off-screen ----------
out[9] = set_dots(old[7], 9, 'نشاط بلا شاشة')

# ---------- 9: closing ----------
h = set_dots(old[8], 10, 'الختام')
h = h.replace('>الآن قفلك قوي!</p>', '>كلمة سرّك طويلة ومخلوطة، ولا يعرفها إلا والداك.</p>')
h = h.replace('١ من ١', '١ من ٣').replace('وفي الدرس القادم: ماذا نفعل مع رسالة الغريب؟', 'الآن تعرف كيف تصنع قفلًا قويًا!')
out[10] = h

for i, h in out.items():
    open(P + 'L33-%02d.dc.html' % i, 'w', encoding='utf-8').write(h)

c = json.load(open(P + 'canvas.json', encoding='utf-8'))
titles = {1: '1 — قصة الافتتاح', 2: '2 — الشرح: مثل مفتاح البيت', 3: '3 — الشرح: كلمات سر يسهل تخمينها', 4: '4 — الشرح: اخلط لتقوّي القفل',
          5: '5 — نشاط ابنِ جملة سر', 6: '6 — نشاط قفل قوي أم ضعيف', 7: '7 — اختبار (إجابة صحيحة)', 8: '8 — اختبار موقف (حاول مرة أخرى)', 9: '9 — نشاط بلا شاشة', 10: '10 — الختام'}
pos = {i: ((i - 1) % 2 * 1360, (i - 1) // 2 * 840) for i in range(1, 11)}
for i in range(1, 11):
    k = 'L33-%02d.dc.html' % i
    c['boards'][k] = {'h': 720, 'page': 'lesson-3-3', 'title': titles[i], 'w': 1280, 'x': pos[i][0], 'y': pos[i][1]}
for k in ('L33-09.dc.html', 'L33-10.dc.html'):
    if k not in c['order']:
        prev = 'L33-%02d.dc.html' % (int(k[4:6]) - 1)
        c['order'].insert(c['order'].index(prev) + 1, k)
json.dump(c, open(P + 'canvas.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('ok')
