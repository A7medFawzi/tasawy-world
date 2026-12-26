import sys
exec(open('/home/claude/tools/gen_l11_base.py', encoding='utf-8').read())
B.update({'sawi_idle':'9df1daaf590ed3e55b04c80261915ce7','sawi_point':'f6c1fb7d92acc30138fae2a60d8c5962','sawi_celebrate':'de5d72dfe1ee9f106acccb7f64ed07b7',
          'adam_point':'52e40c963bb010c2abd2bdf2547c8e72','adam_confident':'c69775c5098f60de297794a3b3c3177c','sawi_loading':'a9b43c448fed338f7b451b1f037cfe47'})
for k in ['sawi_idle','sawi_point','sawi_celebrate','adam_point','adam_confident','sawi_loading']:
    L[k]='/home/claude/tasawy-assets/characters/%s.webp' % k
B.update({'p_spoon':'91ebd7d3b40dc3f052f9a87ca227d42d','p_process':'dc1a586b4b94d8ce30d284a6dad5f610','p_output':'ec1515af070aea6f82f01e403843fa44','p_input':'568b74924f86225156fb8027039bd013'})
for k in ['input','process','output']:
    L['p_'+k]='/home/claude/tasawy-assets/props/prop_%s.webp' % k
B['sawi_curious']='0b0c8cee3af81c6603a363e3e79997e0'; L['sawi_curious']='/home/claude/tasawy-assets/characters/sawi_curious.webp'
B['sawi_encourage']='94d86bae357b503430bf389b32caab1c'; L['sawi_encourage']='/home/claude/tasawy-assets/characters/sawi_encourage.webp'
ASPECT={'sawi_idle':269/495,'sawi_point':362/496,'sawi_celebrate':373/495,'adam_point':235/508,'adam_confident':202/499,'sawi_loading':756/1400,
        'sawi_balloons':1051/1444,'adam_hand':497/1381}

# ---------- layout system (1280x720 stage) ----------
# top bar: y 22-78 | content: y 110-590 | footer: y 628-690 (Next button, bottom-left only)
# character column (right): x 960-1256 -> panel right edge = 344 ; panel left = 40
P_TOP, P_BOTTOM, P_RIGHT, P_LEFT = 110, 590, 404, 40
COL_RIGHT, COL_W = 24, 356
COL_CX = 1280 - COL_RIGHT - COL_W // 2   # 1078
FEET = 30   # character feet sit on y=690, same line as the Next button bottom
H_SAWI, H_KID = 320, 350

def cpanel(inner, height=None, top=P_TOP, full=False):
    h = height or (P_BOTTOM - top)
    assert top + h <= P_BOTTOM, (top, h)
    return panel(inner, right=(40 if full else P_RIGHT), left=P_LEFT, top=top, height=h)

def colbubble(who, text, count=None, size=22, top=P_TOP):
    return bubble(who, text, top, COL_RIGHT, COL_W, 160, count, size)

def colchar(key, alt, h, flip=False):
    w = ASPECT[key] * h
    right = int(1280 - (COL_CX + w / 2))
    return shadow(COL_CX, 690 - 4, int(w * 0.42)) + char(key, alt, right, FEET, h, flip)

def plate(key, alt):  # expression portrait inside a round plate, sitting on the feet line
    d = 260
    return ('<div style="position:absolute;right:%dpx;bottom:%dpx;width:%dpx;height:%dpx;border-radius:50%%;background:#EDE6F9;border:6px solid #fff;'
            'box-shadow:0 8px 0 %s,0 18px 36px rgba(36,15,96,.14);overflow:hidden;display:flex;align-items:flex-end;justify-content:center">'
            '<img src="%s" alt="%s" style="height:%dpx;margin-bottom:-6px"></div>') % (1280 - COL_CX - d // 2, FEET, d, d, BORDER, u(key), alt, d - 22)

HL = 'background:linear-gradient(transparent 62%,rgba(255,190,33,.55) 62%)'

def propcard(key, label, state=None, w=116):
    bd, bg = BORDER, '#fff'
    if state == 'ok': bd, bg = '#16A36F', '#E6F7EF'
    return ('<div style="width:%dpx;box-sizing:border-box;background:%s;border:3px solid %s;border-radius:20px;padding:8px 6px 6px;display:flex;flex-direction:column;align-items:center;gap:2px;box-shadow:0 5px 0 %s">'
            '<img src="%s" alt="%s" style="height:62px;max-width:100px;object-fit:contain">'
            '<span style="font:700 15px/1.5 Alexandria,sans-serif;color:%s;text-align:center">%s</span></div>') % (w, bg, bd, bd, u(key), label, INK, label)

