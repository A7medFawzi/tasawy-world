NOSAVE3 = True
exec(open('/home/claude/tools/gen_l52.py', encoding='utf-8').read())
SLIDES.clear()
B['prop_lamp_off'] = '056681695f638a4a12d0388954c9cc80'; B['prop_lamp_on'] = '6e2732f589a0e3806b8d26ce4dc2050d'
L['prop_lamp_off'] = '/home/claude/tasawy-assets/props/prop_lamp_off.webp'; L['prop_lamp_on'] = '/home/claude/tasawy-assets/props/prop_lamp_on.webp'
CW, CH, GX, GY = 72, 66, 12, 26
def cell(c, r): return GX + c * CW, GY + r * CH
def maze_stage(path, lit, sawi_cell=None):
    out = ''
    for (c, r) in path:
        x, y = cell(c, r)
        out += '<div style="position:absolute;left:%dpx;top:%dpx;width:%dpx;height:%dpx;border-radius:14px;background:#FFF6DC;border:3px solid #E6D3A3;box-shadow:0 4px 0 #D9C48C;box-sizing:border-box"></div>' % (x + 2, y + 2, CW - 4, CH - 4)
    sc, sr = path[0]; lc, lr = path[-1]
    sx, sy = cell(sc, sr); lx, ly = cell(lc, lr)
    lh = 104; lw = round(lh * 305 / 900)
    glow = ('<div style="position:absolute;left:%dpx;top:%dpx;width:150px;height:150px;border-radius:50%%;background:radial-gradient(circle,rgba(255,214,70,.85),rgba(255,214,70,0) 68%%)"></div>' % (lx + CW + 4 + lw // 2 - 75, ly - 50)) if lit else ''
    lamp = glow + '<img src="%s" alt="مصباح" style="position:absolute;left:%dpx;top:%dpx;height:%dpx">' % (u('prop_lamp_on' if lit else 'prop_lamp_off'), lx + CW + 4, ly + CH - 6 - lh, lh)
    sw = round(90 * 269 / 495)
    sawi = '<img src="%s" alt="ساوي" style="position:absolute;left:%dpx;top:%dpx;height:90px">' % (u('sawi_idle'), (lx + (CW - sw) // 2) if lit else (sx + (CW - sw) // 2), (ly + CH - 90) if lit else (sy + CH - 90))
    return ('<div role="img" aria-label="متاهة في ساحة الألعاب: ساوي ومصباح مطفأ" style="position:relative;width:500px;height:300px;flex:none;border-radius:24px;overflow:hidden;border:3px solid #fff;box-shadow:0 0 0 2px %s,0 6px 0 %s">'
            '<img src="%s" alt="" style="position:absolute;inset:0;width:100%%;height:100%%;object-fit:cover;object-position:center bottom">%s%s%s</div>') % (BORDER, BORDER, u('bg_l2_stage2_lit'), out, lamp, sawi)
M1 = [(0, 2), (1, 2), (2, 2), (3, 2), (4, 2), (5, 2)]
M3 = [(0, 3), (1, 3), (2, 3), (2, 2), (2, 1), (3, 1), (4, 1), (5, 1)]
PALM = palette([blk('event', 'عند الضغط على العلم الأخضر', hat=True, w=300), blk('motion', 'تحرّك', '&nbsp;', w=300, suf='خطوات'), blk('motion', 'استدر', '90', w=300, suf='درجة يميناً'), blk('motion', 'استدر', '90', w=300, suf='درجة يساراً')], .7)
TM = task('المدينة مظلمة! وصّل ساوي إلى المصباح وأشعل النور.')
MV = lambda n, **k: blk('motion', 'تحرّك', str(n), suf='خطوات', **k)
TL = lambda **k: blk('motion', 'استدر', '90', suf='درجة يساراً', **k)
TR = lambda **k: blk('motion', 'استدر', '90', suf='درجة يميناً', **k)
dis = disable_next.fix(nextbtn())
put(1, 'م1 — المتاهة الأولى: خط مستقيم', T + 'المتاهات 1', page2(topbar(4) + editor(TM, PALM, workspace(stack(blk('event', 'عند الضغط على العلم الأخضر', hat=True, ghost=True, w=212))), maze_stage(M1, False)) + dis, False), False)
put(2, 'م2 — المتاهة الثالثة: منعطفان (برنامج جزئي)', T + 'المتاهات 3', page2(topbar(4) + editor(TM, PALM, workspace(stack(FLAG_B(), MV(3), TL(tab=False))), maze_stage(M3, False)) + dis, False), False)
cntcard = ('<div style="position:absolute;top:504px;left:574px;width:396px;box-sizing:border-box;background:#E6F7EF;border:3px solid #16A36F;border-radius:20px;padding:8px 14px;box-shadow:0 4px 0 #16A36F;display:flex;gap:12px;align-items:center">'
        '<span style="min-width:46px;height:46px;border-radius:14px;background:#16A36F;color:#fff;display:grid;place-items:center;font:800 24px %s;flex:none">٦</span>'
        '<b style="font:800 18px/1.5 Alexandria,sans-serif;color:#0E7A55">هل تستطيع حلها ببلوكات أقل؟</b></div>') % HEAD
put(3, 'م3 — بعد النجاح: يضيء المصباح ويظهر عدد البلوكات', T + 'المتاهات: النجاح', page2(topbar(4) + editor(TM, PALM, workspace('<div style="zoom:.8">' + stack(FLAG_B(), MV(3), TL(), MV(2), TR(), MV(3, tab=False)) + '</div>'), maze_stage(M3, True)) + cntcard + nextbtn(), False), True)
put(4, 'م4 — تلميح بعد محاولتين', T + 'المتاهات: تلميح', page2(topbar(4) + editor(TM, PALM, workspace(stack(FLAG_B(), MV(3), MV(2, tab=False))), maze_stage(M3, False)) + fcard('hint', 'قل الخطة بالكلمات أولاً: أمشي، ثم أستدير، ثم أمشي.') + dis, False), False)
if __name__ == '__main__':
    for i, name, title, body, done in SLIDES: save('L52-M%d' % i, name, body)
    print('saved', len(SLIDES))
