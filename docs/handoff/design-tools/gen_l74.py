exec(open('/home/claude/tools/gen_l7c.py', encoding='utf-8').read())
LESSON.update(num='⁦٧-٤⁩', title='الألوان والخطوط (CSS)')
T = 'الدرس 7.4 — '
TOTAL = 8
HEADTXT = 'مرحباً بكم في مكتبة المدينة'
PTXT = 'عندنا كتب عن الفضاء والحيوانات والقصص.'
def cs(s): return '<span style="color:#6D2EC1;font-weight:700">%s</span> {' % s
def cp(k, v): return '  <span style="color:#B45309">%s</span>: <span style="color:#0E7A55">%s</span>;' % (k, v)
CE = '}'
def r1(sel, *ps): return cs(sel) + ' ' + ' '.join(p.strip() for p in ps) + ' }'
def lab(t, col): return '<span style="background:%s;color:#fff;border-radius:999px;padding:2px 14px;font:800 17px Alexandria">%s</span>' % (col, t)
def mini_page(h='#F7E58A', p='#F7E58A', bg='#fff', hs=34, ps=22):
    return '<div style="background:%s;border-radius:12px;padding:10px 16px;direction:rtl"><div style="font:800 %dpx/1.4 %s;color:%s">%s</div><div style="font:600 %dpx/1.8 Alexandria;color:%s">%s</div></div>' % (bg, hs, HEAD, h, HEADTXT, ps, p, PTXT)
exec(open('/home/claude/tools/gen_l7d.py', encoding='utf-8').read())
load_hug('hug74')
ORGN = '#E08A00'
shim_done = False
def lens74(inner):
    return ('<div style="position:absolute;left:40px;top:300px;width:400px;background:#fff;border:5px solid #FFBE21;border-radius:26px;padding:12px;box-shadow:0 10px 0 #E0A200,0 22px 40px rgba(36,15,96,.3)">'
            '<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;font:800 19px Alexandria;color:#240F60"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#240F60" stroke-width="2.6" stroke-linecap="round"><circle cx="10" cy="10" r="6.5"/><path d="M15 15l6 6"/></svg>شاشة المكتبة</div>%s</div>') % browser(inner).replace('flex:1;', '')
YP = mini_page().replace('padding:10px 16px', 'padding:12px 16px').replace('font:800 34px', 'font:800 27px').replace('font:600 22px', 'font:600 20px')
# 1 story
put(1, '1 — قصة الافتتاح: أصفر فاتح على أبيض', T + 'الشريحة 1', lib_page(topbar(1) + lens74(YP) + at('salma_squint', 'سلمى تضيّق عينيها', 780, 350) + at('sawi_point', 'ساوي', 1060, 320) +
    speech('سلمى', 'لوّنت الصفحة بالأصفر لأنه لوني المفضل! لكن... لا أستطيع قراءتها.', 780, 540, '١ من ٢', 26, 96) + nextbtn()))
put(2, '1ب — قصة الافتتاح: ساوي يشرح', T + 'الشريحة 1', lib_page(topbar(1) + lens74(YP) + at('salma_squint', 'سلمى تضيّق عينيها', 780, 350) + at('sawi_point', 'ساوي', 1060, 320) +
    speech('ساوي', 'الألوان الجميلة مهمة، لكن الأهم أن يقرأ الجميع الصفحة بسهولة. تعالوا نتعلم CSS.', 1000, 520, '٢ من ٢', 26, 96) + nextbtn()))
def dn(col): return '<div style="text-align:center;line-height:0">%s</div>' % icon('next', col, 30).replace('<svg ', '<svg style="transform:rotate(-90deg)" ')
def rt(col=ORG, sz=36): return '<span style="flex:none">%s</span>' % icon('next', col, sz).replace('<svg ', '<svg style="transform:scaleX(-1)" ')
def hl(txt, bg): return '<span style="background:%s;border-radius:6px;padding:0 6px">%s</span>' % (bg, txt)
# 2 rule anatomy
def cline(html, bg=''): return '<div dir="ltr" style="font:600 26px/1.6 %s;text-align:left;%spadding:0 10px;border-radius:8px;white-space:pre">%s</div>' % (MONO, ('background:%s;' % bg) if bg else '', html)
K = lambda t: '<span style="color:#B45309">%s</span>' % t
V = lambda t: '<span style="color:#0E7A55">%s</span>' % t
rule_card = ('<div style="width:350px;flex:none;background:#fff;border:3px solid %s;border-radius:18px;padding:10px">%s%s%s%s</div>') % (
    BORDER, cline(hl('<span style="color:#6D2EC1;font-weight:700">h1</span>', '#DDEBFF') + ' ' + hl('{', '#F3ECFF')), cline('  ' + K('color') + ': ' + V('blue') + ';', '#F3ECFF'), cline('  ' + K('font-size') + ': ' + V('40px') + ';', '#F3ECFF'), cline('}', '#F3ECFF'))
res_h1 = browser('<div style="font:800 30px/1.3 %s;color:#2B7DE0">%s</div>' % (HEAD, HEADTXT), w=360)
cap = lambda t, col: '<span style="background:%s;color:#fff;border-radius:999px;padding:3px 16px;font:800 19px Alexandria">%s</span>' % (col, t)
mark_rule = '<div style="display:flex;flex-direction:column;gap:18px;align-items:center;width:100%%"><div dir="ltr" style="display:flex;align-items:center;gap:16px">%s%s%s</div><div style="display:flex;gap:14px;flex-wrap:wrap;justify-content:center">%s%s</div></div>' % (
    rule_card, rt(), res_h1, cap('من نغيّر؟ h1', BLUE), cap('ماذا نغيّر؟ بين { }', PURP))
put(3, '2 — الشرح: قاعدة CSS (من نغيّر؟)', T + 'الشريحة 2', explain_h(2, mark_rule, 'قاعدة CSS فيها جزءان: من نريد أن نغيّر، مثل h1. وماذا نريد أن نغيّر، بين قوسين معقوفين.', '١ من ٢', '74a', pose='sawi_point_editor', alt='ساوي يشير إلى القاعدة'))
# 2b declaration anatomy
def seg3(code, label, col, fs=26): return seg(code, label, col).replace('font:600 30px', 'font:600 %dpx' % fs)
def drow(parts, demo):
    return '<div dir="ltr" style="display:flex;align-items:center;gap:20px;background:#fff;border:3px solid %s;border-radius:18px;padding:12px 18px;width:100%%;box-sizing:border-box"><div style="flex:none">%s</div>%s<div dir="rtl" style="flex:1;display:flex;justify-content:center;align-items:center;min-height:70px;background:#F8F6FC;border-radius:14px">%s</div></div>' % (BORDER, segrow(*parts), rt(ORG, 30), demo)
d1 = drow([seg3(K('color'), 'الخاصية', BLUE), seg3(':', 'نقطتان', PURP), seg3(V('blue'), 'القيمة', ORGN), seg3(';', 'فاصلة منقوطة', PINK)],
          '<div style="font:800 28px %s;color:#2B7DE0">لون النص</div>' % HEAD)
d2 = drow([seg3(K('font-size'), '', BLUE), seg3(':', '', PURP), seg3(V('40px'), '', ORGN), seg3(';', '', PINK)],
          '<div style="display:flex;align-items:flex-end;gap:10px;font:800 %%dpx %s;color:%s">%s</div>' % (HEAD, INK, '').replace('%%dpx', '20px') if False else '<div style="display:flex;align-items:flex-end;gap:10px;font-family:%s;font-weight:800;color:%s"><span style="font-size:20px">نص</span><span style="font-size:30px">نص</span><span style="font-size:44px">نص</span></div>' % (HEAD, INK))
put(4, '2ب — الشرح: الخاصية والقيمة', T + 'الشريحة 2: الخاصية', explain_h(2, '<div style="display:flex;flex-direction:column;gap:14px;width:100%%">%s%s</div>' % (d1, d2), 'color للون النص، وfont-size لحجم الخط. ونضع نقطتين بعد اسم الخاصية، وفاصلة منقوطة في النهاية.', '٢ من ٢', '74b', pose='sawi_point_editor', alt='ساوي يشير إلى القاعدة'))
# 3 useful properties, each visual
def pcard(code, meaning, demo):
    return '<div style="flex:1;min-width:0;background:#fff;border:3px solid %s;border-radius:18px;padding:8px 10px;display:flex;flex-direction:column;align-items:center;gap:6px"><div dir="rtl" style="height:74px;width:100%%;display:flex;align-items:center;justify-content:center;background:#F8F6FC;border-radius:12px">%s</div><b dir="ltr" style="font:700 18px %s;color:#6D2EC1">%s</b><span style="font:800 19px Alexandria;color:%s">%s</span></div>' % (BORDER, demo, MONO, code, INK, meaning)
BARS = lambda al: '<div style="width:130px;display:flex;flex-direction:column;gap:6px;align-items:%s;border:2px solid #DCD1EE;border-radius:8px;background:#fff;padding:6px">%s</div>' % (al, ''.join('<i style="display:block;height:7px;border-radius:4px;background:#262039;width:%dpx"></i>' % w for w in (70, 100, 50)))
P5 = [pcard('color', 'لون النص', '<span style="font:800 28px %s;color:#2B7DE0">نص</span>' % HEAD),
      pcard('background-color', 'لون الخلفية', '<span style="font:800 28px %s;color:#262039;background:#FFB46B;padding:0 14px;border-radius:8px">نص</span>' % HEAD),
      pcard('font-size', 'حجم الخط', '<span style="display:flex;align-items:flex-end;gap:6px;font:800 %s;color:#262039"><span style="font-size:18px">أ</span><span style="font-size:38px">أ</span></span>' % HEAD.split(',')[0].replace("'", '') if False else '<span style="display:flex;align-items:flex-end;gap:6px;font-family:%s;font-weight:800;color:#262039"><span style="font-size:18px">نص</span><span style="font-size:38px">نص</span></span>' % HEAD),
      pcard('text-align', 'محاذاة النص', BARS('center')),
      pcard('border', 'إطار', '<span style="font:800 26px %s;color:#262039;border:5px solid #6D2EC1;border-radius:10px;padding:0 14px">نص</span>' % HEAD)]
mark_props = '<div style="display:flex;flex-direction:column;gap:12px;width:100%%"><div style="display:flex;gap:12px">%s</div><div style="display:flex;gap:12px;padding:0 12%%">%s</div></div>' % (''.join(P5[:3]), ''.join(P5[3:]))
put(5, '3 — الشرح: خصائص مفيدة', T + 'الشريحة 3', explain_h(3, mark_props, 'هذه خمس خصائص تكفي لتجعل صفحتك جميلة.', '١ من ١', '74c', pose='sawi_hold_block', alt='ساوي يحمل مكعباً'))
# 4 activity: color the library
COLORS = [('blue', 'أزرق', '#2B7DE0'), ('green', 'أخضر', '#16A36F'), ('red', 'أحمر', '#E5534B'), ('purple', 'بنفسجي', '#7B3FD1'), ('orange', 'برتقالي', '#FE7101')]
def palette_col(sel=None):
    cells = ''.join('<div style="display:flex;align-items:center;gap:6px;background:#fff;border:3px solid %s;border-radius:12px;padding:3px 6px;%s"><span style="width:24px;height:24px;border-radius:50%%;background:%s;flex:none"></span><span style="font:700 16px/1.25 Alexandria;color:%s"><span dir="ltr">%s</span><br>%s</span></div>' % ('#16A36F' if sel == e else BORDER, 'box-shadow:0 0 0 3px #BDEBD6;' if sel == e else '', c, INK, e, a) for e, a, c in COLORS)
    return '<div style="width:128px;flex:none;display:flex;flex-direction:column;gap:4px;overflow:hidden"><div style="background:#FFF3CF;border-radius:12px;padding:3px 6px;font:800 16px Alexandria;color:%s;text-align:center">لوح الألوان</div>%s</div>' % (INK, cells)
T4 = task('غيّر لون العنوان، ولون خلفية الصفحة، وحجم خط الفقرات.')
def lpage(h='#262039', bg='#fff', ps=22):
    return mini_page(h, '#262039', bg, 30, ps).replace('border-radius:12px;padding:10px 16px', 'border-radius:12px;padding:14px 18px')
C4_0 = [r1('h1', cp('color', 'black'))]
put(6, '4 — نشاط: لوّن المكتبة (البداية)', T + 'الشريحة 4', editor72(4, T4, cpane(C4_0), ppane(lpage()) + palette_col(), ''), False)
C4_1 = [r1('h1', cp('color', 'blue')), r1('body', cp('background-color', 'orange'))]
put(7, '4ب — قاعدتان فقط (تلميح)', T + 'الشريحة 4: قاعدتان', editor72(4, T4, cpane(C4_1), ppane(lpage('#2B7DE0', '#FFE3C8')) + palette_col('orange'), strip('hint', 'جيد! أضف قاعدة ثالثة: حجم خط الفقرات p.')), False)
C4_2 = C4_1 + [r1('p', cp('font-size', '26px'))]
put(8, '4ج — نجاح: ثلاث قواعد', T + 'الشريحة 4: نجاح', editor72(4, T4, cpane(C4_2, glow=[3]), ppane(lpage('#2B7DE0', '#FFE3C8', 26)) + palette_col('orange'), strip('ok', 'ممتاز! أصبحت صفحتك ملونة.')), True)
# 5 contrast tiles
def tile5(txt, fg, bg, good, cap):
    c = '#16A36F' if good else '#E5534B'
    return ('<div style="flex:1;border:3px solid %s;border-radius:18px;overflow:hidden;background:#fff"><div style="background:%s;color:%s;padding:14px 10px;text-align:center;font:800 32px %s">%s</div>'
            '<div style="display:flex;align-items:center;gap:8px;padding:6px 10px"><span style="width:28px;height:28px;border-radius:50%%;background:%s;display:grid;place-items:center;flex:none">%s</span><span style="font:800 18px/1.3 Alexandria;color:%s">%s</span></div></div>') % (c, bg, fg, HEAD, txt, c, icon('check' if good else 'x', '#fff', 17), INK, cap)
contrast = '<div style="display:flex;flex-direction:column;gap:14px;width:100%%"><div style="display:flex;gap:14px">%s%s</div><div style="display:flex;gap:14px">%s%s</div></div>' % (
    tile5('نص', '#000', '#fff', 1, 'نص أسود على أبيض'), tile5('نص', '#fff', '#1F3A8A', 1, 'نص أبيض على أزرق داكن'),
    tile5('نص', '#F7E58A', '#fff', 0, 'نص أصفر فاتح على أبيض'), tile5('نص', '#C9C9C9', '#B5B5B5', 0, 'نص رمادي فاتح على رمادي'))
put(9, '5 — الشرح: التباين', T + 'الشريحة 5', explain_h(5, contrast, 'التباين يعني أن يكون لون النص مختلفاً بوضوح عن لون الخلفية. النص الفاتح على خلفية داكنة، أو الداكن على خلفية فاتحة.', '١ من ٢', '74d', pose='sawi_hold_block', alt='ساوي يحمل مكعباً'))
put(10, '5ب — الشرح: يقرأ الجميع', T + 'الشريحة 5: يقرأ الجميع', explain_h(5, contrast, 'هكذا يقرأ الجميع، حتى من نظره ضعيف.', '٢ من ٢', '74d', pose='sawi_hold_block', alt='ساوي يحمل مكعباً'))
# 6 rescue Salma's page
T6 = task('صفحة سلمى صعبة القراءة. غيّر الألوان لتصبح مقروءة، واحتفظ بلمسة صفراء في مكان ما!')
def meter(ok):
    c = ('#E6F7EF', '#16A36F', '#0E7A55', 'مقروء', 'check') if ok else ('#FDECEC', '#E5534B', '#B3261E', 'صعب القراءة', 'x')
    return '<div style="display:flex;align-items:center;gap:8px;background:%s;border:3px solid %s;border-radius:999px;padding:3px 14px;font:800 19px Alexandria;color:%s;margin-bottom:8px;align-self:flex-start;width:fit-content"><span style="width:26px;height:26px;border-radius:50%%;background:%s;display:grid;place-items:center">%s</span>%s</div>' % (c[0], c[1], c[2], c[1], icon(c[4], '#fff', 16), c[3])
C6_0 = [r1('body', cp('background-color', 'white')), r1('h1', cp('color', '#F7E58A')), r1('p', cp('color', '#F7E58A'))]
put(11, '6 — نشاط: أنقذ صفحة سلمى (صعبة القراءة)', T + 'الشريحة 6', editor72(6, T6, cpane(C6_0), ppane('<div style="display:flex;flex-direction:column">' + meter(False) + mini_page('#F7E58A', '#F7E58A', '#fff', 30, 21) + '</div>'), ''), False)
C6_1 = [r1('body', cp('background-color', 'white')), r1('h1', cp('color', '#C9C9C9')), r1('p', cp('color', '#C9C9C9'))]
put(12, '6ب — ما زالت صعبة (تلميح)', T + 'الشريحة 6: ما زالت صعبة', editor72(6, T6, cpane(C6_1, err=[2, 3]), ppane('<div style="display:flex;flex-direction:column">' + meter(False) + mini_page('#C9C9C9', '#C9C9C9', '#fff', 30, 21) + '</div>'),
    strip('hint', 'اجعل لون النص داكناً بوضوح عن الخلفية، ثم أضف لمسة صفراء في مكان آخر.')), False)
C6_2 = [r1('body', cp('background-color', '#FFF9E6')), r1('h1', cp('color', '#1F3A8A'), cp('border-bottom', '6px solid #FFBE21')), r1('p', cp('color', '#262039'))]
put(13, '6ج — نجاح: مقروءة وفيها أصفر', T + 'الشريحة 6: نجاح', editor72(6, T6, cpane(C6_2, glow=[2]), ppane('<div style="display:flex;flex-direction:column">' + meter(True) + '<div style="background:#FFF9E6;border-radius:12px;padding:10px 16px;direction:rtl"><div style="font:800 30px/1.4 %s;color:#1F3A8A;border-bottom:6px solid #FFBE21;display:inline-block">%s</div><div style="font:600 21px/1.8 Alexandria;color:#262039">%s</div></div></div>' % (HEAD, HEADTXT, PTXT)),
    strip('ok', 'الآن أقرؤها، وما زال فيها أصفر!')), True)
# 7 quiz
LT = lambda s: '<span dir="ltr">%s</span>' % s
quiz_set(14, '7', 'أي خاصية تغيّر لون الخلفية؟', [LT('background-color'), LT('color'), LT('font-size')], 0, 1, 'صحيح!', 'color للون النص، وfont-size للحجم.', 400)
close74 = close55.replace('لعبتنا تعدّ النقاط!', 'شاشات المكتبة أصبحت ملونة ومقروءة!').replace('في الدرس القادم نجعل الأسهم والأزرار تتحكم في الأشياء.', 'والآن حان وقت المشروع الكبير: صفحة عنك أنت.').replace('نجمة الدرس الخامس', 'نجمة الدرس الرابع')
put(17, '8 — الختام', T + 'الشريحة 8', lib_page(topbar(8) + close74 + at('sawi_balloons', 'ساوي يحمل بالونات', COL_CX, H_SAWI) +
    bubble('ساوي', 'شاشات المكتبة أصبحت ملونة ومقروءة! والآن حان وقت المشروع الكبير: صفحة عنك أنت.', P_TOP, COL_RIGHT, COL_W, 160, '١ من ١', 22) + btns, True))
if __name__ == '__main__' and not globals().get('NOSAVE74'):
    for i, name, title, body, done in SLIDES: save('L74-%02d' % i, name, body)
    print('saved', len(SLIDES))
