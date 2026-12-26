import sys, os, json
OUT = sys.argv[1]           # output dir for .dc.html
LOCAL = len(sys.argv) > 2   # local test mode: write plain html with local paths

B = {
 'f500':'50b8a1713f12f98a383eed8e51c2ff94','f700':'bc05c62e6a62e75db845b9c997b0997a','f800':'6d8b21bcfe1d63c7480dcd87c879d4bd','baloo':'e6c9bfe5598ac40c2c0cc19048560245',
 'bg_street':'05bbb3eb9b04b8db7fcff7f9a0aa0276','bg_home':'13d84f998408b38c1a2576ac22881ced',
 'sawi':'3829d8e23a333118ed1e22aadcd5003b','salma':'3d0b5e6d536f79b0e222ea796f64bfdf','adam':'4fbb671a42bef8f26f1331abb5e9b160',
 'sawi_happy':'ade2ad1454fa67c17ff62701128ffeef','sawi_think':'05ff62541a9ff332f84647a8eac98a61',
 'salma_sit':'33c7351c56acf5e6344fbff9282392d6','sawi_balloons':'99c81cb757324ce2adaf20495d5a12b4','adam_hand':'0fc5e33ebb49f5d810d7123f82d7e7f9',
}
L = {
 'f500':'/home/claude/scene/assets/alexandria-arabic-500-normal.woff2','f700':'/home/claude/scene/assets/alexandria-arabic-700-normal.woff2',
 'f800':'/home/claude/scene/assets/alexandria-arabic-800-normal.woff2','baloo':'/home/claude/scene/assets/baloo-bhaijaan-2-arabic-800-normal.woff2',
 'bg_street':'/home/claude/scene/assets/bg_d.webp','bg_home':'/home/claude/tasawy-assets/backgrounds/bg_salma_home.webp',
 'sawi':'/home/claude/scene/assets/sawi.webp','salma':'/home/claude/scene/assets/salma.webp','adam':'/home/claude/scene/assets/adam.webp',
 'sawi_happy':'/home/claude/scene/assets/sawi_happy.webp','sawi_think':'/home/claude/scene/assets/sawi_thinking.webp',
 'salma_sit':'/home/claude/tasawy-assets/characters/salma_sitting.webp','sawi_balloons':'/home/claude/tasawy-assets/characters/sawi_balloons.webp',
 'adam_hand':'/home/claude/tasawy-assets/characters/adam_handheld.webp',
}
def u(k): return L[k] if LOCAL else '/_blob/' + B[k]

INK = '#240F60'; PUR = '#6D2EC1'; ORG = '#FE7101'; GOLD = '#FFBE21'; BORDER = '#DCD1EE'; MUTED = '#706781'
TOTAL = 10
HEAD = "'Baloo Bhaijaan 2',Alexandria,sans-serif"

def icon(name, color=INK, size=26):
    p = {
     'x':'<path d="M6 6l12 12M18 6L6 18"></path>',
     'next':'<path d="M15 5l-7 7 7 7"></path>',
     'speaker':'<path d="M4 9v6h4l5 4V5L8 9H4z" fill="%s" stroke="none"></path><path d="M16 8.5a5 5 0 010 7"></path>' % color,
     'check':'<path d="M5 12.5l4.5 4.5L19 7.5"></path>',
     'retry':'<path d="M20 12a8 8 0 11-2.3-5.6"></path><path d="M20 4v5h-5"></path>',
     'arrow':'<path d="M19 12H5"></path><path d="M11 6l-6 6 6 6"></path>',
     'phone':'<rect x="7" y="2.5" width="10" height="19" rx="2.5"></rect><path d="M11 18.5h2"></path>',
     'tv':'<rect x="2.5" y="5" width="19" height="12" rx="2"></rect><path d="M8 21h8M12 17v4"></path>',
     'watch':'<rect x="6.5" y="6.5" width="11" height="11" rx="3"></rect><path d="M9 6.5l1-4h4l1 4M9 17.5l1 4h4l1-4M12 10v2.5l1.5 1"></path>',
     'washer':'<rect x="4" y="2.5" width="16" height="19" rx="2.5"></rect><circle cx="12" cy="13.5" r="4.5"></circle><path d="M7 6h3M15.5 6h.5"></path>',
     'ball':'<circle cx="12" cy="12" r="9"></circle><path d="M3.5 9.5c5 2 12 2 17 0M3.5 14.5c5-2 12-2 17 0"></path>',
     'book':'<path d="M4 4.5h6a2 2 0 012 2V20a2 2 0 00-2-2H4zM20 4.5h-6a2 2 0 00-2 2V20a2 2 0 012-2h6z"></path>',
     'spoon':'<ellipse cx="12" cy="7" rx="4" ry="5"></ellipse><path d="M12 12v9.5"></path>',
     'pillow':'<path d="M4 7c3-2 13-2 16 0 1.5 3 1.5 7 0 10-3 2-13 2-16 0-1.5-3-1.5-7 0-10z"></path>',
     'star':'<path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z"></path>',
     'hand':'<path d="M9 11V5.5a1.5 1.5 0 013 0V11M12 10V4a1.5 1.5 0 013 0v7M15 10.5V7a1.5 1.5 0 013 0v7.5c0 4-2.5 6.5-6 6.5s-5-1.5-7-5l-1.5-2.5a1.5 1.5 0 012.5-1.5L9 14"></path>',
     'screen':'<rect x="3" y="4" width="18" height="12" rx="2"></rect><path d="M8 20h8M12 16v4M7 8.5l2 1.5-2 1.5M11 12h4"></path>',
     'pencil':'<path d="M4 20l1-4L16 5l3 3L8 19z"></path><path d="M14 7l3 3"></path>',
     'home':'<path d="M4 11l8-7 8 7"></path><path d="M6 10v10h12V10"></path>',
    }[name]
    return ('<svg width="%d" height="%d" viewBox="0 0 24 24" fill="none" stroke="%s" stroke-width="2.4" '
            'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">%s</svg>') % (size, size, color, p)

def page(title, body):
    if LOCAL:
        return ('<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><style>%s body{margin:0}</style></head>'
                '<body>%s</body></html>') % (fonts(), body)
    return '''<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>%s</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<style>
%s
body{margin:0}
</style>
</helmet>
%s
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":1280,"height":720}}'>
class Component extends DCLogic {
renderVals() { return {}; }
}
</script>
</body>
</html>
''' % (title, fonts(), body)

def fonts():
    return ("@font-face{font-family:Alexandria;src:url(%s) format('woff2');font-weight:500}\n"
            "@font-face{font-family:Alexandria;src:url(%s) format('woff2');font-weight:700}\n"
            "@font-face{font-family:Alexandria;src:url(%s) format('woff2');font-weight:800}\n"
            "@font-face{font-family:'Baloo Bhaijaan 2';src:url(%s) format('woff2');font-weight:800}") % (u('f500'), u('f700'), u('f800'), u('baloo'))

def stage(inner, bg, blur=0.8, veil=False):
    v = '<div style="position:absolute;inset:0;background:rgba(248,246,252,.55)"></div>' if veil else ''
    return ('<div dir="rtl" style="width:1280px;height:720px;position:relative;overflow:hidden;font-family:Alexandria,sans-serif;color:#262039;background:#F8F6FC">'
            '<img src="%s" alt="" style="position:absolute;inset:-12px;width:1304px;height:744px;object-fit:cover;filter:blur(%spx)">%s%s</div>') % (u(bg), blur, v, inner)

def topbar(n):
    dots = ''.join('<span style="width:%dpx;height:14px;border-radius:999px;background:%s"></span>' % (34 if i == n else 14, PUR if i <= n else BORDER) for i in range(1, TOTAL + 1))
    return ('<div style="position:absolute;top:22px;right:26px;left:26px;display:flex;align-items:center;gap:14px">'
            '<button aria-label="خروج من الدرس" style="width:56px;height:56px;border-radius:50%%;border:0;background:#fff;display:grid;place-items:center;box-shadow:0 4px 0 %s">%s</button>'
            '<div style="background:#fff;border-radius:999px;padding:10px 22px;display:flex;align-items:center;gap:12px;box-shadow:0 4px 0 %s">'
            '<span style="background:#EDE6F9;color:%s;font-weight:700;border-radius:999px;padding:3px 12px;font-size:15px">الدرس ١</span>'
            '<h1 style="margin:0;font-family:%s;font-weight:800;font-size:26px;color:%s;line-height:1.2">ما هو الكمبيوتر؟</h1></div>'
            '<div aria-label="الشريحة %d من %d" style="margin-right:auto;display:flex;gap:7px;background:#fff;padding:12px 16px;border-radius:999px;box-shadow:0 4px 0 %s">%s</div></div>'
            ) % (BORDER, icon('x'), BORDER, PUR, HEAD, INK, n, TOTAL, BORDER, dots)

def nextbtn(label='التالي'):
    return ('<button style="position:absolute;bottom:30px;left:34px;background:%s;color:#fff;border:0;border-radius:999px;padding:16px 30px 16px 22px;'
            'font:800 24px Alexandria,sans-serif;display:flex;align-items:center;gap:12px;box-shadow:0 6px 0 %s">%s%s</button>') % (PUR, INK, label, icon('next', '#fff', 28))

def bubble(who, text, top, right, width, tail_right, count=None, size=28):
    c = ('<span style="margin-right:auto;background:#F8F6FC;border-radius:999px;padding:4px 12px;font-size:14px;color:%s;font-weight:500">%s</span>' % (MUTED, count)) if count else ''
    return ('<div style="position:absolute;top:%dpx;right:%dpx;width:%dpx;box-sizing:border-box;background:#fff;border-radius:30px;padding:20px 26px 30px;'
            'box-shadow:0 6px 0 %s,0 18px 40px rgba(36,15,96,.12)">'
            '<div style="display:flex;align-items:center;gap:10px;margin-bottom:6px"><span style="width:10px;height:10px;border-radius:50%%;background:%s"></span>'
            '<b style="font-weight:800;color:%s;font-size:19px">%s</b>%s</div>'
            '<p style="margin:0;font-size:%dpx;line-height:1.85;font-weight:700;color:%s">%s</p>'
            '<svg width="40" height="24" viewBox="0 0 40 24" aria-hidden="true" style="position:absolute;bottom:-22px;right:%dpx"><path d="M0 0H40L14 24Z" fill="#fff"></path></svg>'
            '<button style="position:absolute;bottom:-18px;left:24px;background:%s;color:%s;border:0;border-radius:999px;padding:8px 16px 8px 14px;font:700 16px Alexandria,sans-serif;display:flex;gap:8px;align-items:center;box-shadow:0 4px 0 #c45700">%sاسمع مرة أخرى</button></div>'
            ) % (top, right, width, BORDER, ORG, PUR, who, c, size, INK, text, tail_right, ORG, INK, icon('speaker', INK, 20))

def char(key, alt, right, bottom, height, flip=False):
    tf = 'transform:scaleX(-1);' if flip else ''
    return ('<img src="%s" alt="%s" style="position:absolute;right:%dpx;bottom:%dpx;height:%dpx;%sfilter:drop-shadow(0 10px 14px rgba(36,15,96,.18))">'
            ) % (u(key), alt, right, bottom, height, tf)

def shadow(cx, cy, rx):
    return ('<div style="position:absolute;left:%dpx;top:%dpx;width:%dpx;height:24px;border-radius:50%%;background:rgba(58,28,112,.22);filter:blur(7px)"></div>'
            ) % (cx - rx, cy - 12, rx * 2)

def panel(inner, right=330, left=40, top=112, height=500):
    return ('<div style="position:absolute;top:%dpx;right:%dpx;left:%dpx;height:%dpx;box-sizing:border-box;background:#fff;border-radius:34px;'
            'padding:30px 36px;box-shadow:0 8px 0 %s,0 24px 50px rgba(36,15,96,.12);display:flex;flex-direction:column;gap:18px">%s</div>'
            ) % (top, right, left, height, BORDER, inner)

def qtitle(t, size=32):
    return '<h2 style="margin:0;font-family:%s;font-weight:800;font-size:%dpx;line-height:1.6;color:%s">%s</h2>' % (HEAD, size, INK, t)

def option(label, state=None, letter=None):
    bg, bd, tx, ic = '#fff', BORDER, INK, ''
    if state == 'ok':
        bg, bd, tx = '#E6F7EF', '#16A36F', '#0E7A55'
        ic = '<span style="width:42px;height:42px;border-radius:50%%;background:#16A36F;display:grid;place-items:center;flex:none">%s</span>' % icon('check', '#fff', 24)
    elif state == 'no':
        bg, bd, tx = '#FDECEC', '#E5534B', '#B3261E'
        ic = '<span style="width:42px;height:42px;border-radius:50%%;background:#E5534B;display:grid;place-items:center;flex:none">%s</span>' % icon('retry', '#fff', 24)
    elif letter:
        ic = '<span style="width:42px;height:42px;border-radius:50%%;background:#EDE6F9;color:%s;display:grid;place-items:center;flex:none;font:800 20px Alexandria,sans-serif">%s</span>' % (PUR, letter)
    return ('<button style="display:flex;align-items:center;gap:14px;width:100%%;box-sizing:border-box;background:%s;border:3px solid %s;border-radius:22px;'
            'padding:12px 18px;box-shadow:0 5px 0 %s;font:700 25px/1.6 Alexandria,sans-serif;color:%s;text-align:right">%s%s</button>') % (bg, bd, bd, tx, ic, label)

def feedback(kind, text):
    if kind == 'ok':
        img, col = 'sawi_happy', '#0E7A55'
    else:
        img, col = 'sawi_think', '#B3261E'
    return ('<div style="display:flex;align-items:center;gap:14px;background:#F8F6FC;border-radius:22px;padding:8px 16px">'
            '<img src="%s" alt="ساوي" style="height:62px"><p style="margin:0;font:700 22px/1.7 Alexandria,sans-serif;color:%s">%s</p></div>') % (u(img), col, text)

def save(name, title, body):
    ext = '.html' if LOCAL else '.dc.html'
    open(os.path.join(OUT, name + ext), 'w', encoding='utf-8').write(page(title, body))

# ---------- slides ----------
S = {}
# 1 opening story (street)
S['L11-01'] = ('الدرس 1.1 — الشريحة 1: قصة الافتتاح', stage(
    shadow(1120, 660, 100) + shadow(680, 666, 120) + shadow(430, 666, 90) +
    '<div style="position:absolute;left:100px;top:370px;width:192px;height:56px;display:flex;align-items:center;justify-content:center;font:800 24px/1.3 %s;color:%s;white-space:nowrap">حَيُّ المُسْتَكْشِفِينَ</div>' % (HEAD, INK) +
    char('sawi', 'ساوي يلوّح', 44, 62, 340) + char('salma', 'سلمى ترحّب', 459, 56, 400) + char('adam', 'آدم يلوّح', 751, 56, 410) +
    topbar(1) + bubble('ساوي', 'مَرْحَبًا! أَنَا <span style="background:linear-gradient(transparent 62%,rgba(255,190,33,.55) 62%)">سَاوِي</span>، رُوبُوتٌ جَدِيدٌ فِي حَيِّ المُسْتَكْشِفِينَ.', 96, 24, 480, 116, '١ من ٥') +
    nextbtn(), 'bg_street'))

# 2 exploratory question (no wrong answer)
S['L11-02'] = ('الدرس 1.1 — الشريحة 2: سؤال استكشافي', stage(
    topbar(2) +
    panel(qtitle('كَمْ جِهَازًا فِي بَيْتِكَ تَظُنُّ أَنَّ بِدَاخِلِهِ كُمْبْيُوتَرًا؟') +
          '<p style="margin:-6px 0 4px;font:500 18px Alexandria,sans-serif;color:%s">اختر ما تظنه</p>' % MUTED +
          option('جِهَازٌ أَوِ اثْنَانِ', letter='١') + option('مِنْ ثَلَاثَةٍ إِلَى خَمْسَةٍ', letter='٢') + option('أَكْثَرُ مِنْ خَمْسَةٍ', letter='٣'),
          height=460) +
    char('sawi_think', 'ساوي يفكر', 50, -12, 270) +
    bubble('ساوي', 'لَا تُوجَدُ إِجَابَةٌ خَاطِئَةٌ!', 200, 24, 290, 120, None, 24) +
    nextbtn(), 'bg_street', 7, True))

# 3 explanation IPO
def ipo(sub=None):
    def box(color, bd, ic, title, line):
        return ('<div style="flex:1;background:%s;border:3px solid %s;border-radius:28px;padding:22px 16px;display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center">'
                '<div style="width:96px;height:96px;border-radius:50%%;background:#fff;display:grid;place-items:center">%s</div>'
                '<h3 style="margin:0;font:800 30px/1.5 %s;color:%s">%s</h3><p style="margin:0;font:700 20px/1.6 Alexandria,sans-serif;color:#262039">%s</p></div>') % (color, bd, ic, HEAD, INK, title, line)
    arrow = '<div style="display:grid;place-items:center;flex:none">%s</div>' % icon('arrow', PUR, 40)
    sawihead = '<img src="%s" alt="" style="height:80px">' % u('sawi_think')
    row = ('<div style="display:flex;align-items:stretch;gap:12px">' +
           box('#FFF3CF', GOLD, icon('hand', INK, 52), 'مُدْخَلَاتٌ', sub[0] if sub else 'يَسْتَقْبِلُ مَعْلُومَاتٍ') + arrow +
           box('#DDF0FB', '#7CC3EA', sawihead, 'مُعَالَجَةٌ', sub[1] if sub else 'يُفَكِّرُ فِيهَا') + arrow +
           box('#DDF5E7', '#5DC28E', icon('screen', INK, 52), 'مُخْرَجَاتٌ', sub[2] if sub else 'يُعْطِي النَّتِيجَةَ') + '</div>')
    return row

S['L11-03'] = ('الدرس 1.1 — الشريحة 3: الشرح', stage(
    topbar(3) +
    panel(qtitle('الكُمْبْيُوتَرُ يَعْمَلُ فِي ثَلَاثِ خُطُوَاتٍ') + ipo(), height=420) +
    shadow(1105, 664, 95) + char('sawi', 'ساوي', 40, 66, 300) +
    bubble('ساوي', 'أَوَّلًا: يَسْتَقْبِلُ مَعْلُومَاتٍ، وَهَذِهِ اسْمُهَا <span style="color:%s">مُدْخَلَاتٌ</span>.' % PUR, 112, 24, 290, 120, '٢ من ٤', 23) +
    nextbtn(), 'bg_street', 7, True))

# 4 example: washing machine
washer = ('<div style="display:flex;align-items:center;gap:18px;background:#F8F6FC;border-radius:24px;padding:14px 20px">'
          '<div style="width:110px;height:110px;flex:none;border:3px dashed %s;border-radius:22px;display:grid;place-items:center;text-align:center;font:500 13px/1.5 Alexandria,sans-serif;color:%s">%s<br>صورة الغسالة</div>'
          '<p style="margin:0;font:700 22px/1.7 Alexandria,sans-serif;color:%s">تَضْغَطُ الزِّرَّ ← تَخْتَارُ الغَسَّالَةُ البَرْنَامَجَ ← تَدُورُ وَتَغْسِلُ المَلَابِسَ</p></div>') % (PUR, MUTED, icon('washer', PUR, 44), INK)
S['L11-04'] = ('الدرس 1.1 — الشريحة 4: مثال من البيت', stage(
    topbar(4) +
    panel(ipo(('تَضْغَطُ زِرَّ التَّشْغِيلِ', 'تَخْتَارُ البَرْنَامَجَ', 'تَدُورُ وَتَغْسِلُ')) + washer, height=440) +
    shadow(1110, 666, 85) + char('adam', 'آدم', 50, 56, 330) +
    bubble('آدم', 'مِثْلَ الغَسَّالَةِ فِي بَيْتِنَا؟', 150, 24, 290, 110, '١ من ٣', 24) +
    nextbtn(), 'bg_street', 7, True))

# 5 sort activity
def card(ic, label, state=None):
    bd, bg = BORDER, '#fff'
    if state == 'ok': bd, bg = '#16A36F', '#E6F7EF'
    return ('<div style="width:150px;box-sizing:border-box;background:%s;border:3px solid %s;border-radius:20px;padding:10px 8px;display:flex;flex-direction:column;align-items:center;gap:6px;box-shadow:0 5px 0 %s">'
            '%s<span style="font:700 16px/1.5 Alexandria,sans-serif;color:%s;text-align:center">%s</span></div>') % (bg, bd, bd, icon(ic, PUR, 40), INK, label)
def drop(title, cards, color):
    return ('<div style="flex:1;border:3px dashed %s;border-radius:26px;background:#F8F6FC;padding:14px;display:flex;flex-direction:column;gap:10px;min-height:170px">'
            '<h3 style="margin:0;font:800 24px/1.5 %s;color:%s">%s</h3><div style="display:flex;flex-wrap:wrap;gap:10px">%s</div></div>') % (color, HEAD, INK, title, cards)
tray = ''.join(card(i, l) for i, l in [('tv', 'التِّلْفَازُ الذَّكِيُّ'), ('ball', 'الكُرَةُ'), ('watch', 'السَّاعَةُ الذَّكِيَّةُ'), ('book', 'الكِتَابُ الوَرَقِيُّ'), ('washer', 'الغَسَّالَةُ الحَدِيثَةُ'), ('pillow', 'الوِسَادَةُ')])
S['L11-05'] = ('الدرس 1.1 — الشريحة 5: نشاط التصنيف', stage(
    topbar(5) +
    panel(qtitle('سَاعِدْنِي فِي تَصْنِيفِ الأَجْهِزَةِ', 28) +
          '<div style="display:flex;gap:16px">' + drop('فِيهِ كُمْبْيُوتَرٌ', card('phone', 'الهَاتِفُ الذَّكِيُّ', 'ok'), '#16A36F') +
          drop('لَيْسَ فِيهِ كُمْبْيُوتَرٌ', card('spoon', 'المِلْعَقَةُ', 'ok'), MUTED) + '</div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center">' + tray + '</div>', height=520, top=104) +
    shadow(1105, 664, 95) + char('sawi', 'ساوي', 40, 66, 280) +
    bubble('ساوي', 'اسْحَبْ كُلَّ بِطَاقَةٍ إِلَى الصُّنْدُوقِ المُنَاسِبِ.', 120, 24, 290, 120, None, 23) +
    nextbtn(), 'bg_street', 7, True))

# 6 quiz (correct state)
S['L11-06'] = ('الدرس 1.1 — الشريحة 6: اختبار سريع (إجابة صحيحة)', stage(
    topbar(6) +
    panel(qtitle('أَيُّ جُمْلَةٍ تَصِفُ الكُمْبْيُوتَرَ؟') +
          option('آلَةٌ تَسْتَقْبِلُ مَعْلُومَاتٍ، وَتُعَالِجُهَا، وَتُعْطِي نَتِيجَةً.', 'ok') +
          option('آلَةٌ تُفَكِّرُ وَتَشْعُرُ مِثْلَ الإِنْسَانِ تَمَامًا.', letter='٢') +
          option('شَاشَةٌ كَبِيرَةٌ عَلَى المَكْتَبِ فَقَطْ.', letter='٣') +
          feedback('ok', 'إِجَابَةٌ صَحِيحَةٌ! هَذِهِ هِيَ الخُطُوَاتُ الثَّلَاثُ.'), right=40, height=520, top=104) +
    nextbtn(), 'bg_street', 7, True))

# 7 quiz (wrong state)
S['L11-07'] = ('الدرس 1.1 — الشريحة 7: اختبار سريع (حاول مرة أخرى)', stage(
    topbar(7) +
    panel(qtitle('تَضْغَطُ زِرَّ التَّشْغِيلِ فِي الغَسَّالَةِ. مَاذَا يَكُونُ الضَّغْطُ عَلَى الزِّرِّ؟', 30) +
          '<div style="display:flex;gap:14px">' + option('مُدْخَلٌ', letter='١') + option('مُعَالَجَةٌ', letter='٢') + option('مُخْرَجٌ', 'no') + '</div>' +
          feedback('no', 'المُخْرَجُ هُوَ النَّتِيجَةُ، مِثْلُ دَوَرَانِ الغَسَّالَةِ. أَمَّا الضَّغْطُ عَلَى الزِّرِّ فَهُوَ مُدْخَلٌ.') +
          '<p style="margin:0;font:700 20px Alexandria,sans-serif;color:%s">جَرِّبْ مَرَّةً أُخْرَى</p>' % PUR, right=40, height=380, top=150) +
    nextbtn(), 'bg_street', 7, True))

# 8 reflection (Salma at home)
S['L11-08'] = ('الدرس 1.1 — الشريحة 8: تأمل', stage(
    shadow(1016, 672, 140) + char('salma_sit', 'سلمى جالسة تفكر', 140, 40, 360) +
    topbar(8) +
    '<div style="position:absolute;top:120px;left:40px;width:470px;box-sizing:border-box;background:#fff;border-radius:30px;padding:26px 30px;box-shadow:0 8px 0 %s">' % BORDER +
    qtitle('أَيُّ جِهَازٍ فَاجَأَكَ أَنَّ بِدَاخِلِهِ كُمْبْيُوتَرًا؟', 28) +
    '<p style="margin:10px 0 0;font:500 18px/1.7 Alexandria,sans-serif;color:%s">فكّر قليلًا، ثم أخبر أحدًا من أسرتك. لا نحتاج أن تكتب شيئًا هنا.</p></div>' % MUTED +
    bubble('سلمى', 'أَنَا تَفَاجَأْتُ بِالغَسَّالَةِ! وَأَنْتَ؟', 120, 60, 430, 200, None, 26) +
    nextbtn(), 'bg_home', 1.5))

# 9 off-screen activity
def step(n, t):
    return ('<div style="display:flex;align-items:center;gap:14px"><span style="width:46px;height:46px;flex:none;border-radius:50%%;background:%s;color:%s;display:grid;place-items:center;font:800 22px Alexandria,sans-serif">%s</span>'
            '<p style="margin:0;font:700 23px/1.7 Alexandria,sans-serif;color:%s">%s</p></div>') % (GOLD, INK, n, INK, t)
S['L11-09'] = ('الدرس 1.1 — الشريحة 9: نشاط بلا شاشة', stage(
    topbar(9) +
    panel('<div style="display:flex;align-items:center;gap:12px">%s%s</div>' % (icon('home', ORG, 40), qtitle('صَيَّادُ الكُمْبْيُوتَرِ', 34)) +
          step('١', 'تَجَوَّلْ فِي بَيْتِكَ مَعَ أَحَدِ وَالِدَيْكَ.') +
          step('٢', 'ارْسُمْ خَمْسَةَ أَجْهِزَةٍ تَظُنُّ أَنَّ بِدَاخِلِهَا كُمْبْيُوتَرًا.') +
          step('٣', 'ضَعْ عَلَامَةَ صَحٍّ عَلَى كُلِّ جِهَازٍ يَسْتَقْبِلُ أَوَامِرَ مِنْكَ.') +
          '<div style="margin-top:auto;background:#FFF0E3;border-radius:20px;padding:14px 18px;font:500 17px/1.8 Alexandria,sans-serif;color:%s"><b style="font-weight:800">ملاحظة للأهل:</b> اسألوا طفلكم أثناء استخدام أي جهاز: ما المدخل هنا؟ وما المخرج؟</div>' % INK,
          height=520, top=104) +
    shadow(1110, 666, 80) + char('adam_hand', 'آدم', 60, 56, 330) +
    bubble('آدم', 'حَانَ وَقْتُ المُغَامَرَةِ!', 150, 24, 290, 110, None, 25) +
    nextbtn(), 'bg_street', 7, True))

# 10 closing
star = ('<div style="width:150px;height:150px;border-radius:50%%;background:#FFF3CF;display:grid;place-items:center;box-shadow:0 0 0 12px rgba(255,190,33,.25)">'
        '<svg width="96" height="96" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z" fill="%s" stroke="#E09A00" stroke-width="1" stroke-linejoin="round"></path></svg></div>') % GOLD
S['L11-10'] = ('الدرس 1.1 — الشريحة 10: الختام', stage(
    topbar(10) +
    '<div style="position:absolute;top:120px;right:400px;left:60px;display:flex;flex-direction:column;align-items:center;gap:18px;text-align:center">' + star +
    '<h2 style="margin:0;font:800 44px/1.5 %s;color:%s;text-shadow:0 2px 0 #fff">أَحْسَنْتَ يَا مُسْتَكْشِفُ!</h2>' % (HEAD, INK) +
    '<div style="background:#fff;border-radius:999px;padding:10px 22px;font:700 20px Alexandria,sans-serif;color:%s;box-shadow:0 4px 0 %s">حصلت على نجمة الدرس الأول</div></div>' % (PUR, BORDER) +
    shadow(1110, 664, 110) + char('sawi_balloons', 'ساوي يحمل بالونات', 30, 62, 380) +
    bubble('ساوي', 'خُذِ اسْتِرَاحَةً، وَجَرِّبْ نَشَاطَ صَيَّادِ الكُمْبْيُوتَرِ.', 96, 24, 330, 120, '٢ من ٣', 22) +
    '<div style="position:absolute;bottom:30px;left:34px;display:flex;gap:14px">' +
    '<button style="background:#fff;color:%s;border:3px solid %s;border-radius:999px;padding:13px 24px;font:800 21px Alexandria,sans-serif;box-shadow:0 6px 0 %s">العودة إلى الخريطة</button>' % (INK, BORDER, BORDER) +
    '<button style="background:%s;color:#fff;border:0;border-radius:999px;padding:16px 28px;font:800 22px Alexandria,sans-serif;box-shadow:0 6px 0 %s">الدرس التالي</button></div>' % (PUR, INK),
    'bg_street', 2))

for k, (t, b) in S.items():
    save(k, t, b)
print('ok', len(S))
