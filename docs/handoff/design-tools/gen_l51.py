import sys
exec(open('/home/claude/tools/gen_lib.py', encoding='utf-8').read())
import disable_next
TOTAL = 9
LESSON.update(num='⁦٥-١⁩', title='أول برنامج')
T = 'الدرس 5.1 — '

# ---- block colours (script: events yellow, motion blue, looks purple, control orange) ----
CAT = {
 'event': ('#FFBE21', '#E09A00', INK),
 'motion': ('#1F6FBF', '#144E8A', '#fff'),
 'looks': ('#6D2EC1', '#4A1D8C', '#fff'),
 'control': ('#FE7101', '#C45700', INK),
}
def blk(cat, label, val=None, hat=False, glow=False, ghost=False, w=None):
    bg, dk, tx = CAT[cat]
    if ghost:
        return ('<div style="box-sizing:border-box;%sheight:46px;border-radius:14px;border:3px dashed #B9AFCB;background:rgba(237,230,249,.5)"></div>' % ('width:%dpx;' % w if w else 'width:100%;'))
    v = ''
    if val is not None:
        v = '<span style="background:#fff;color:%s;border-radius:10px;padding:1px 12px;font:800 17px/1.7 Alexandria,sans-serif;min-width:30px;text-align:center">%s</span>' % (INK, val)
    top = 'border-radius:26px 26px 14px 14px;' if hat else 'border-radius:14px;'
    ring = 'box-shadow:0 4px 0 %s,0 0 0 6px rgba(22,163,111,.35);' % dk if glow else 'box-shadow:0 4px 0 %s;' % dk
    ws = 'width:%dpx;' % w if w else ''
    return ('<div style="box-sizing:border-box;%sdisplay:flex;align-items:center;gap:8px;background:%s;color:%s;%spadding:7px 14px;%sfont:800 17px/1.5 Alexandria,sans-serif;white-space:nowrap">%s%s</div>'
            % (ws, bg, tx, top, ring, label, v))

# ---- stage (placeholder drawing: the founder replaces it with the 3D scene) ----
def stage_box(sawi_x=40, say=None, swing_lit=False, w=364, h=262):
    ground = '<div style="position:absolute;left:0;right:0;bottom:0;height:62px;background:#CDEFD9"></div><div style="position:absolute;left:0;right:0;bottom:56px;height:10px;background:#ECE6DA"></div>'
    swing = ('<svg width="120" height="130" viewBox="0 0 120 130" style="position:absolute;left:22px;bottom:50px" aria-hidden="true">'
             '<path d="M10 124L40 8M110 124L80 8M40 8H80" stroke="#5FBFB6" stroke-width="7" stroke-linecap="round" fill="none"></path>'
             '<path d="M52 8V88M68 8V88" stroke="#240F60" stroke-width="3" fill="none"></path><rect x="44" y="86" width="32" height="9" rx="4" fill="%s"></rect></svg>'
             ) % (GOLD if swing_lit else '#B9AFCB')
    glow = '<div style="position:absolute;left:8px;bottom:44px;width:150px;height:150px;border-radius:50%;background:rgba(255,190,33,.35)"></div>' if swing_lit else ''
    sw = ('<img src="%s" alt="ساوي" style="position:absolute;bottom:44px;left:%dpx;height:132px">') % (u('sawi_idle'), sawi_x)
    sy = ''
    if say:
        sy = ('<div dir="rtl" style="position:absolute;top:14px;left:%dpx;max-width:210px;background:#fff;border-radius:18px;padding:8px 14px;font:700 16px/1.6 Alexandria,sans-serif;color:%s;box-shadow:0 3px 0 %s">%s'
              '<svg width="22" height="12" viewBox="0 0 22 12" style="position:absolute;bottom:-11px;left:40px" aria-hidden="true"><path d="M0 0H22L6 12Z" fill="#fff"></path></svg></div>') % (max(10, sawi_x - 40), INK, BORDER, say)
    return ('<div role="img" aria-label="ساحة العرض في مدينة البلوكات: ساوي والمرجيحة" style="position:relative;width:%dpx;height:%dpx;border-radius:22px;overflow:hidden;background:#BFE3F7;border:3px solid %s;direction:ltr">'
            '%s%s%s%s%s</div>') % (w, h, BORDER, ground, glow, swing, sw, sy)

def runbar(running=False):
    flag = ('<button aria-label="العلم الأخضر: شغّل البرنامج" style="width:62px;height:52px;border-radius:16px;border:0;background:#16A36F;display:grid;place-items:center;box-shadow:0 5px 0 #0E7A55%s">'
            '<svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3v18" stroke="#fff" stroke-width="2.8" stroke-linecap="round"></path><path d="M8 4h11l-3 4.2L19 12.4H8z" fill="#fff"></path></svg></button>'
            % (',0 0 0 6px rgba(22,163,111,.35)' if running else ''))
    stop = ('<button aria-label="أوقف البرنامج" style="width:62px;height:52px;border-radius:16px;border:0;background:#E5534B;display:grid;place-items:center;box-shadow:0 5px 0 #B3261E">'
            '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="3" fill="#fff"></rect></svg></button>')
    return '<div style="display:flex;gap:12px;justify-content:center">%s%s</div>' % (flag, stop)

def palette(items, title='البلوكات'):
    rows = ''.join('<div style="display:flex;justify-content:center">%s</div>' % b for b in items)
    return ('<div style="width:292px;flex:none;box-sizing:border-box;background:#F3EDF9;border-radius:22px;padding:12px;display:flex;flex-direction:column;gap:10px">'
            '<b style="font:800 18px %s;color:%s;text-align:center">%s</b>%s</div>') % (HEAD, INK, title, rows)

def workspace(inner, w=None):
    return ('<div style="flex:1;box-sizing:border-box;position:relative;background:#fff;border:3px dashed #DCD1EE;border-radius:22px;padding:16px;'
            'background-image:radial-gradient(#E7E0F4 1.5px,transparent 1.5px);background-size:22px 22px;display:flex;flex-direction:column;gap:0;align-items:flex-start">%s</div>') % inner

def stack(*blocks):
    out = ''
    for i, b in enumerate(blocks):
        out += '<div style="margin-top:%dpx">%s</div>' % (0 if i == 0 else -2, b)
    return '<div style="display:flex;flex-direction:column;align-items:flex-start">%s</div>' % out

def hintchip(text):
    return ('<div style="position:absolute;top:506px;left:458px;width:438px;box-sizing:border-box;display:flex;align-items:center;gap:10px;background:#FFF3CF;border-radius:18px;padding:8px 16px;font:700 18px/1.6 Alexandria,sans-serif;color:%s">'
            '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E09A00" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.9.7 1.5 1.6 1.5 2.6h4c0-1 .6-1.9 1.5-2.6A6 6 0 0012 3z"></path></svg>%s</div>') % (INK, text)

def task(text, hint=None):
    return ('<div style="display:flex;align-items:center;gap:14px;background:#F8F6FC;border-radius:20px;padding:10px 20px">'
            '<span style="width:42px;height:42px;border-radius:50%%;background:%s;display:grid;place-items:center;flex:none">%s</span>'
            '<p style="margin:0;font:800 22px/1.6 Alexandria,sans-serif;color:%s">%s</p></div>') % (GOLD, icon('star', INK, 24), INK, text)

def editor(task_html, pal, ws, stg, running=False, extra=''):
    right = ('<div style="width:364px;flex:none;display:flex;flex-direction:column;gap:12px;align-items:center">%s%s</div>') % (stg, runbar(running))
    return panel(task_html + '<div style="display:flex;gap:16px;flex:1;min-height:0">%s%s%s</div>%s' % (pal, ws, right, extra),
                 right=40, left=40, top=110, height=480).replace('padding:30px 36px;', 'padding:16px 20px;').replace('gap:18px', 'gap:12px')

def ok_card(text):
    return ('<div style="position:absolute;top:506px;left:458px;width:438px;box-sizing:border-box;background:#E6F7EF;border:3px solid #16A36F;border-radius:22px;padding:10px 16px;box-shadow:0 5px 0 #16A36F;display:flex;gap:10px;align-items:center">'
            '<span style="width:34px;height:34px;border-radius:50%%;background:#16A36F;display:grid;place-items:center;flex:none">%s</span><b style="font:800 19px/1.5 Alexandria,sans-serif;color:#0E7A55">%s</b></div>') % (icon('check', '#fff', 20), text)

def far_card(text):
    return ('<div style="position:absolute;top:506px;left:458px;width:438px;box-sizing:border-box;background:#FDECEC;border:3px solid #E5534B;border-radius:22px;padding:10px 16px;box-shadow:0 5px 0 #E5534B;display:flex;gap:10px;align-items:center">'
            '<span style="width:34px;height:34px;border-radius:50%%;background:#E5534B;display:grid;place-items:center;flex:none">%s</span><b style="font:800 19px/1.5 Alexandria,sans-serif;color:#B3261E">%s</b></div>') % (icon('retry', '#fff', 20), text)

PAL4 = palette([blk('event', 'عند الضغط على العلم الأخضر', hat=True, w=266), blk('looks', 'قل', '  ', w=266)])
PAL5 = palette([blk('event', 'عند الضغط على العلم الأخضر', hat=True, w=266), blk('motion', 'تحرّك', '10', w=266), blk('looks', 'قل', '  ', w=266), blk('control', 'انتظر', '1', w=266)])
SAY1 = 'مرحباً يا مدينة البلوكات!'

S = []
# slide 4: first program
S.append(('4 — نشاط أول برنامج (مهمة، مساحة بناء فارغة)', T + 'الشريحة 4: أول برنامج', stage(
    topbar(4) + editor(task('اجعل ساوي يقول «%s»' % SAY1), PAL4,
                       workspace(stack(blk('event', 'عند الضغط على العلم الأخضر', hat=True, ghost=True, w=250))), stage_box(150)) + hintchip('تلميح: ابدأ بالبلوك الأصفر.') + nextbtn(), 'bg_street', 7, True)))
S.append(('4ب — البرنامج جاهز قبل التشغيل', T + 'الشريحة 4: البرنامج جاهز', stage(
    topbar(4) + editor(task('اجعل ساوي يقول «%s»' % SAY1), PAL4,
                       workspace(stack(blk('event', 'عند الضغط على العلم الأخضر', hat=True), blk('looks', 'قل', SAY1))), stage_box(150), True) + nextbtn(), 'bg_street', 7, True)))
S.append(('4ج — بعد النجاح', T + 'الشريحة 4: نجاح', stage(
    topbar(4) + editor(task('اجعل ساوي يقول «%s»' % SAY1), PAL4,
                       workspace(stack(blk('event', 'عند الضغط على العلم الأخضر', hat=True), blk('looks', 'قل', SAY1, glow=True))), stage_box(150, SAY1), False) + ok_card('أحسنت! هذا أول برنامج لك.') + nextbtn(), 'bg_street', 7, True)))
# slide 5: swing
S.append(('5 — الوصول للمرجيحة (مساحة بناء فيها برنامج جزئي)', T + 'الشريحة 5: المرجيحة', stage(
    topbar(5) + editor(task('المرجيحة بعيدة عن ساوي. اجعله يتحرك حتى يصل إليها، ثم يقول «وصلت!»', None), PAL5,
                       workspace(stack(blk('event', 'عند الضغط على العلم الأخضر', hat=True), blk('motion', 'تحرّك', '10', ), blk('looks', 'قل', 'وصلت!'))), stage_box(280)) + hintchip('تلميح: غيّر الرقم داخل بلوك «تحرّك».') + nextbtn(), 'bg_street', 7, True)))
S.append(('5ب — لم يصل بعد (ساوي يوضّح)', T + 'الشريحة 5: لم يصل', stage(
    topbar(5) + editor(task('المرجيحة بعيدة عن ساوي. اجعله يتحرك حتى يصل إليها، ثم يقول «وصلت!»'), PAL5,
                       workspace(stack(blk('event', 'عند الضغط على العلم الأخضر', hat=True), blk('motion', 'تحرّك', '10'), blk('looks', 'قل', 'وصلت!'))), stage_box(230, 'ما زلت بعيداً، أحتاج خطوات أكثر.')) + far_card('ما زلت بعيداً، أحتاج خطوات أكثر.') + nextbtn(), 'bg_street', 7, True)))
S.append(('5ج — وصل: المرجيحة تضيء', T + 'الشريحة 5: نجاح', stage(
    topbar(5) + editor(task('المرجيحة بعيدة عن ساوي. اجعله يتحرك حتى يصل إليها، ثم يقول «وصلت!»'), PAL5,
                       workspace(stack(blk('event', 'عند الضغط على العلم الأخضر', hat=True), blk('motion', 'تحرّك', '100'), blk('looks', 'قل', 'وصلت!', glow=True))), stage_box(36, 'وصلت!', True)) + ok_card('أضاءت المرجيحة!') + nextbtn(), 'bg_street', 7, True)))

if __name__ == '__main__':
    for i, (name, title, body) in enumerate(S):
        if 'ok_card' in body or True:
            pass
    ids = ['L51-04', 'L51-04b', 'L51-04c', 'L51-05', 'L51-05b', 'L51-05c']
    for i, (name, title, body) in zip(ids, S):
        done = name.startswith(('4ج', '5ج'))
        if not done:
            body = disable_next.fix(body)
        save(i, name, body)
    print('saved', len(S))
