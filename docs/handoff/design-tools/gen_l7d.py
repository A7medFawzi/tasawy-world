# shared v2 helpers for Unit 7 lessons (exec'd after gen_l7c). Extracted from gen_l72.
import json as _j7, os as _o7
def load_hug(name):
    f = '/home/claude/tools/%s.json' % name
    if _o7.path.exists(f) and not _o7.environ.get('HUGAUTO'): HUG.update(_j7.load(open(f)))
BLUE, PURP, PINK = '#2B7DE0', '#7B3FD1', '#E0529C'
def seg(code, label, col, sub='', dim=False):
    return ('<div style="display:flex;flex-direction:column;align-items:center;gap:8px;flex:none;opacity:%s"><div dir="ltr" style="font:600 30px/1.5 %s;white-space:nowrap">%s</div>'
            '<div style="height:8px;align-self:stretch;border-radius:4px;background:%s"></div>%s</div>') % (
        '.3' if dim else '1', MONO, code, col,
        ('<span style="background:%s;color:#fff;border-radius:14px;padding:2px 12px;font:800 18px/1.35 Alexandria;text-align:center">%s%s</span>' % (col, label, ('<br><small style="font:700 15px Alexandria">%s</small>' % sub) if sub else '')) if label else '<span style="height:30px"></span>')
def segrow(*segs): return '<div dir="ltr" style="display:flex;align-items:flex-start;justify-content:center;gap:10px">%s</div>' % ''.join(segs)
def browser(inner, w=None, addr='www.library.example'):
    return ('<div dir="rtl" style="%sbackground:#fff;border:3px solid %s;border-radius:18px;overflow:hidden"><div dir="ltr" style="display:flex;align-items:center;gap:6px;background:#EDE6F9;padding:6px 12px">'
            '<i style="width:10px;height:10px;border-radius:50%%;background:#E5534B"></i><i style="width:10px;height:10px;border-radius:50%%;background:#FFBE21"></i><i style="width:10px;height:10px;border-radius:50%%;background:#16A36F"></i>'
            '<span style="margin-inline-start:10px;background:#fff;border-radius:999px;padding:1px 14px;font:600 15px %s;color:#706781">%s</span></div><div style="padding:14px 20px">%s</div></div>') % ('width:%dpx;' % w if w else 'flex:1;', BORDER, MONO, addr, inner)
def codebox(inner, label, col=BORDER):
    return '<div style="flex:1;display:flex;flex-direction:column;gap:6px"><span style="font:800 18px Alexandria;color:%s">%s</span><div dir="ltr" style="background:#fff;border:3px solid %s;border-radius:18px;padding:14px 18px;font:600 24px/1.7 %s;text-align:left">%s</div></div>' % (MUTED, label, col, MONO, inner)
DL = ('<span style="display:inline-flex;align-items:center;gap:8px;background:#6D2EC1;border-radius:999px;padding:0 16px;height:34px;box-shadow:0 4px 0 #4A1B8F;font:800 17px Alexandria;color:#fff;flex:none">'
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"/></svg>نزّل صفحتي</span>')
LIVE = '<span style="display:inline-flex;align-items:center;gap:6px;background:#fff;border-radius:999px;padding:0 10px;font:800 15px Alexandria;color:#0E7A55"><i style="width:9px;height:9px;border-radius:50%;background:#16A36F;box-shadow:0 0 0 4px #BDEBD6"></i>معاينة حيّة</span>'
def cpane(lines, glow=None, err=None, sel=None, files=('index.html',), active=0, dl='نزّل صفحتي'):
    rows = ''
    for i, ln in enumerate(lines, 1):
        bg = 'background:#FFF3CF;' if glow and i in glow else ('background:#FDECEC;' if err and i in err else '')
        rows += ('<div style="display:flex;align-items:baseline;gap:12px;%spadding:0 8px;border-radius:8px"><span style="width:20px;text-align:left;color:#706781;font:500 17px %s;direction:ltr;flex:none">%d</span>'
                 '<div dir="ltr" style="font:500 22px/1.6 %s;white-space:pre-wrap;word-break:break-word;text-align:left;flex:1">%s</div></div>') % (bg, MONO, i, MONO, ln)
    return ('<div style="flex:1.2;min-width:0;display:flex;flex-direction:column;background:#fff;border:3px solid %s;border-radius:18px;overflow:hidden"><div dir="ltr" style="background:#EDE6F9;padding:5px 12px 9px 16px;font:800 17px Alexandria;color:%s;display:flex;justify-content:space-between;align-items:center"><span style="display:flex;align-items:center;gap:6px">%s%s</span><span dir="rtl">الكود</span></div>'
            '<div style="padding:8px 6px;display:flex;flex-direction:column;flex:1;min-height:0;overflow-y:auto">%s</div></div>') % (BORDER, INK, ''.join('<span style="padding:1px 10px;border-radius:9px;%s">%s</span>' % ('background:#fff;color:#240F60;box-shadow:0 2px 0 #DCD1EE' if i == active else 'color:#706781', f) for i, f in enumerate(files)), DL.replace('نزّل صفحتي', dl), rows)
def ppane(inner):
    return ('<div style="flex:1;min-width:0;display:flex;flex-direction:column;background:#fff;border:3px solid %s;border-radius:18px;overflow:hidden"><div style="background:#E6F7EF;padding:4px 16px;font:800 17px Alexandria;color:#0E7A55;display:flex;justify-content:space-between;align-items:center"><span>النتيجة</span>%s</div>'
            '<div dir="rtl" style="padding:12px 22px;flex:1;min-height:0;overflow-y:auto">%s</div></div>') % (BORDER, LIVE, inner)
def editor72(n, task_html, code_html, prev_html, strip_html=''):
    ok = 'background:#E6F7EF' in strip_html[:120]
    head = task_html
    inner = head + '<div style="display:flex;gap:14px;flex:1;min-height:0">%s%s</div>' % (code_html, prev_html) + (strip_html or '<div style="height:56px;flex:none"></div>')
    body = panel(inner, right=40, left=40, top=110, height=480).replace('padding:30px 36px;', 'padding:16px 20px;').replace('gap:18px', 'gap:12px')
    return page2(topbar(n) + body + (nextbtn() if ok else dis), False)
