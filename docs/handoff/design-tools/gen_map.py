import sys, math
exec(open('/home/claude/tools/gen_l11_base.py', encoding='utf-8').read())
B['bg_map'] = 'MAPBLOB'; L['bg_map'] = '/home/claude/tasawy-assets/backgrounds/bg_map_l1_v2.webp'
B['sawi_idle'] = '9df1daaf590ed3e55b04c80261915ce7'; B['sawi_av'] = '4ed771c90dc9a901934750b7e4a1978a'; L['sawi_av'] = '/home/claude/tasawy-assets/characters/sawi_avatar.webp'; L['sawi_idle'] = '/home/claude/tasawy-assets/characters/sawi_idle.webp'
B['bg_map'] = '912e0e842498fa0c4419ca3874cd2f83'
AR = '٠١٢٣٤٥٦٧٨٩'
def ar(n): return ''.join(AR[int(c)] for c in str(n))

# serpentine road, 1280x720 coords (lane centres measured on the image)
POS = [(1150,643),(900,643),(650,643),(400,643),          # unit 1, lane 1 (right to left)
       (300,479),(550,479),(800,479),(1050,479),          # unit 2, lane 2 (left to right)
       (1100,322),(945,322),(790,322),(440,322),(250,322),# unit 3, lane 3
       (250,170),(380,170),(510,170),(850,170),(950,170)] # unit 4, lane 4
UNIT = [1]*4 + [2]*4 + [3]*5 + [4]*5
DONE = 4; CUR = 5
# names go on the blank wooden signs (board centre x, y)
UNITS = {1: ('بوّابة الحيّ', (211, 585)), 2: ('بيت سلمى', (211, 420)), 3: ('بيت الجدّة نور', (211, 265)), 4: ('الحديقة', (211, 118))}
UNIT_END = {4: (52, 561), 8: (1219, 400), 13: (57, 246), 18: (1030, 168)}
CODES = ['%s-%s' % (ar(u), ar(i)) for u, i in [(1,1),(1,2),(1,3),(1,4),(2,1),(2,2),(2,3),(2,4),(3,1),(3,2),(3,3),(3,4),(3,5),(4,1),(4,2),(4,3),(4,4),(4,5)]]

LOCK = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="%s" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2.5"></rect><path d="M8 11V8a4 4 0 018 0v3"></path></svg>' % MUTED
STAR = '<svg width="%d" height="%d" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z" fill="%s" stroke="%s" stroke-width="1.4" stroke-linejoin="round"></path></svg>'

def station(i, x, y):
    n = i + 1
    if n <= DONE:
        d, inner, bg, ring, sh = 46, STAR % (24, 24, '#fff', '#fff'), GOLD, '#fff', '#E09A00'
        lab = 'الدرس %s، مكتمل' % CODES[i]
    elif n == CUR:
        d, inner, bg, ring, sh = 60, '<span style="font:800 26px Alexandria,sans-serif;color:#fff">%s</span>' % ar(n), PUR, '#fff', INK
        lab = 'الدرس %s، الدرس الحالي' % CODES[i]
    else:
        d, inner, bg, ring, sh = 42, LOCK, 'rgba(255,255,255,.92)', '#fff', BORDER
        lab = 'الدرس %s، مقفل' % CODES[i]
    pulse = ''
    if n == CUR:
        sh = INK + ',0 0 0 12px rgba(109,46,193,.25)'
    return ('<button aria-label="%s" style="position:absolute;left:%dpx;top:%dpx;width:%dpx;height:%dpx;padding:0;border:4px solid %s;border-radius:50%%;'
            'background:%s;display:grid;place-items:center;box-shadow:0 4px 0 %s,0 8px 16px rgba(36,15,96,.18);box-sizing:border-box">%s%s</button>') % (
        lab, round(x - d/2), round(y - d/2), d, d, ring, bg, sh, pulse, inner)

def badge(unit, x, y, earned):
    fill, edge, ic = (GOLD, '#E09A00', '#fff') if earned else ('#EFEAF6', BORDER, '#B9AFCB')
    return ('<div aria-label="شارة الوحدة %s%s" style="position:absolute;left:%dpx;top:%dpx;width:40px;height:46px">'
            '<svg width="40" height="46" viewBox="0 0 40 46" aria-hidden="true"><path d="M20 2l16 8v12c0 11-7 18-16 22C11 40 4 33 4 22V10z" fill="%s" stroke="%s" stroke-width="3" stroke-linejoin="round"></path>'
            '<path d="M20 12l3.1 6.3 6.9 1-5 4.9 1.2 6.9L20 27.8l-6.2 3.3 1.2-6.9-5-4.9 6.9-1z" fill="%s"></path></svg></div>') % (
        ar(unit), '، حصلت عليها' if earned else '', x - 20, y - 23, fill, edge, ic)

def unitlabel(unit, name, x, y, active):
    knob = '<span style="position:absolute;top:-10px;width:14px;height:14px;border-radius:50%%;background:#F2923A;box-shadow:inset -2px -2px 0 #D16F1C;%s"></span>'
    return ('<div aria-label="الوحدة %s: %s" style="position:absolute;left:%dpx;top:%dpx;width:136px;height:44px;box-sizing:border-box;'
            'background:#FBEAD2;border:5px solid #F2923A;border-radius:14px;box-shadow:0 3px 0 #C9651A,inset 0 2px 0 rgba(255,255,255,.6);'
            'display:grid;place-items:center;font:800 17px %s;color:#7A3B12;white-space:nowrap">%s%s%s</div>') % (
        ar(unit), name, x - 68, y - 22, HEAD, knob % 'left:14px', knob % 'right:14px', name)

body = ''
# unit labels
for u_, (name, (x, y)) in UNITS.items():
    body += unitlabel(u_, name, x, y, u_ == UNIT[CUR-1])
for n, (x, y) in UNIT_END.items():
    body += badge(UNIT[n-1], x, y, n <= DONE)
for i, (x, y) in enumerate(POS):
    body += station(i, x, y)
# Sawi just right of the current station, feet on the grass above the road
cx, cy = POS[CUR-1]
SH = 100; SW = round(SH * 269/495); SL = round(cx + 38); FEET = 458
body += ('<div style="position:absolute;left:%dpx;top:%dpx;width:%dpx;height:10px;border-radius:50%%;background:rgba(36,15,96,.2)"></div>'
         '<img src="%s" alt="ساوي واقف عند الدرس الحالي" style="position:absolute;left:%dpx;top:%dpx;height:%dpx">') % (
    SL + 6, FEET - 6, SW - 12, u('sawi_idle'), SL, FEET - SH, SH)
body += ('<div style="position:absolute;left:%dpx;top:%dpx;white-space:nowrap;background:#fff;border-radius:18px;padding:7px 16px;'
         'font:800 18px Alexandria,sans-serif;color:%s;box-shadow:0 4px 0 %s">يلا نكمّل!'
         '<span style="position:absolute;top:50%%;left:-7px;margin-top:-8px;width:16px;height:16px;background:#fff;transform:rotate(45deg);border-radius:3px"></span></div>') % (
    SL + SW + 12, FEET - SH + 4, INK, BORDER)
# compact header, top right
body += ('<div style="position:absolute;top:22px;right:26px;display:flex;align-items:center;gap:12px;background:#fff;border-radius:999px;padding:5px 10px 5px 22px;box-shadow:0 4px 0 %s">'
         '<span aria-hidden="true" style="width:42px;height:42px;border-radius:50%%;background:#EDE6F9;box-shadow:inset 0 0 0 2px #fff;overflow:hidden;display:block"><img src="%s" alt="" style="width:42px;height:42px;display:block"></span>'
         '<b style="font:800 19px %s;color:%s">حيّ المستكشفين</b><span style="width:2px;height:24px;background:#EDE6F9;border-radius:2px"></span>'
         '<span aria-label="%s نجوم من ١٨" style="display:flex;align-items:center;gap:6px">%s<b style="font:800 17px Alexandria,sans-serif;color:%s;line-height:1">%s من ١٨</b></span></div>') % (
    BORDER, u('sawi_av'), HEAD, INK, ar(DONE), STAR % (22, 22, GOLD, '#E09A00'), INK, ar(DONE))
# parents corner, bottom left (kept away from the path)
body += ('<button style="position:absolute;top:22px;left:26px;display:flex;align-items:center;gap:8px;background:#fff;border:0;border-radius:999px;padding:11px 18px;'
         'box-shadow:0 4px 0 %s;font:700 16px Alexandria,sans-serif;color:%s">%s ركن الأهل</button>') % (BORDER, INK, LOCK)

bgimg = ('<div dir="rtl" style="width:1280px;height:720px;position:relative;overflow:hidden;font-family:Alexandria,sans-serif;color:#262039;background:#F8F6FC">'
         '<img src="%s" alt="خريطة حيّ المستكشفين: طريق يمرّ ببوّابة الحيّ ثم بيت سلمى ثم بيت الجدّة نور ثم الحديقة" style="position:absolute;inset:0;width:1280px;height:720px;object-fit:cover;filter:blur(0.5px)">'
         '<div style="position:absolute;inset:0;background:rgba(248,246,252,.16)"></div>%s</div>') % (u('bg_map'), body)
save('Map-L1', 'خريطة المستوى الأول', bgimg)
