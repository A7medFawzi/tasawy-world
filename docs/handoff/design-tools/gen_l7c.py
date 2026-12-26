# shared helpers for Unit 7 (code editor boards). exec'd by gen_l72..l76
NOSAVE71 = True
exec(open('/home/claude/tools/gen_l71.py', encoding='utf-8').read())
SLIDES.clear()
MONO = "'Cascadia Mono',Consolas,Alexandria,'DejaVu Sans Mono',monospace"
def tg(n, close=False, bad=False):
    s = '&lt;%s%s&gt;' % ('/' if close else '', n)
    return '<span dir="ltr" style="color:%s;font-weight:700">%s</span>' % ('#6D2EC1', s)
def tgs(n, attrs=''):   # open tag with attributes
    a = ''.join(' <span style="color:#B45309">%s</span>=<span style="color:#0E7A55">"%s"</span>' % (k, v) for k, v in attrs) if attrs else ''
    return '<span dir="ltr" style="color:#6D2EC1;font-weight:700">&lt;%s%s&gt;</span>' % (n, a)
def cl(n): return tg(n, True)
def tx(t): return '<span style="color:#262039">%s</span>' % t
def codepane(lines, glow=None, err=None, h=None):
    rows = ''
    for i, ln in enumerate(lines, 1):
        bg = 'background:#FFF3CF;' if glow and i in glow else ('background:#FDECEC;' if err and i in err else '')
        rows += ('<div style="display:flex;align-items:baseline;gap:12px;%spadding:0 8px;border-radius:8px"><span style="width:22px;text-align:left;color:#706781;font:500 17px %s;direction:ltr;flex:none">%d</span>'
                 '<div dir="ltr" style="font:500 20px/1.55 %s;white-space:pre-wrap;word-break:break-word;text-align:left;flex:1">%s</div></div>') % (bg, MONO, i, MONO, ln)
    return ('<div style="flex:1;min-width:0;display:flex;flex-direction:column;background:#fff;border:3px solid %s;border-radius:18px;overflow:hidden">'
            '<div style="background:#EDE6F9;padding:4px 16px;font:800 17px Alexandria;color:%s">الكود</div><div style="padding:8px 6px;display:flex;flex-direction:column">%s</div></div>') % (BORDER, INK, rows)
def prevpane(inner, bg='#fff', zoom=1):
    return ('<div style="flex:1;min-width:0;display:flex;flex-direction:column;background:%s;border:3px solid %s;border-radius:18px;overflow:hidden">'
            '<div style="background:#E6F7EF;padding:4px 16px;font:800 17px Alexandria;color:#0E7A55;display:flex;align-items:center;gap:8px"><span style="width:10px;height:10px;border-radius:50%%;background:#16A36F"></span>النتيجة</div>'
            '<div dir="rtl" style="padding:14px 22px;zoom:%s;flex:1;overflow:hidden">%s</div></div>') % (bg, BORDER, zoom, inner)
def strip(kind, text):
    c = {'ok': ('#E6F7EF', '#16A36F', '#0E7A55', 'check'), 'far': ('#FDECEC', '#E5534B', '#B3261E', 'retry'), 'hint': ('#FFF3CF', '#F2C94C', INK, None)}[kind]
    ic = ('<span style="width:34px;height:34px;border-radius:50%%;background:%s;display:grid;place-items:center;flex:none">%s</span>' % (c[1], icon(c[3], '#fff', 20))) if c[3] else \
         '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#E09A00" stroke-width="2.4" stroke-linecap="round" aria-hidden="true" style="flex:none"><path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.9.7 1.5 1.6 1.5 2.6h4c0-1 .6-1.9 1.5-2.6A6 6 0 0012 3z"/></svg>'
    return '<div style="display:flex;gap:12px;align-items:center;background:%s;border:3px solid %s;border-radius:18px;padding:8px 16px;box-shadow:0 4px 0 %s"><span style="display:contents">%s</span><b style="font:800 21px/1.5 Alexandria;color:%s">%s</b></div>' % (c[0], c[1], c[1], ic, c[2], text)
def editor7(n, task_html, code_html, prev_html, strip_html='', extra=''):
    inner = task_html + '<div style="display:flex;gap:14px;flex:1;min-height:0">%s%s</div>' % (code_html, prev_html) + strip_html
    body = panel(inner, right=40, left=40, top=110, height=480).replace('padding:30px 36px;', 'padding:16px 20px;').replace('gap:18px', 'gap:12px')
    return page2(topbar(n) + body + extra + (nextbtn() if 'ok' in strip_html[:200] and 'check' in strip_html else dis), False)
def H1(t): return '<h1 style="margin:0 0 10px;font:800 36px/1.4 %s;color:%s">%s</h1>' % (HEAD, INK, t)
def PP(t): return '<p style="margin:0 0 10px;font:600 23px/1.8 Alexandria;color:%s">%s</p>' % (INK, t)
def UL(*items): return '<ul style="margin:0;padding-inline-start:34px;font:600 23px/1.9 Alexandria;color:%s">%s</ul>' % (INK, ''.join('<li>%s</li>' % i for i in items))
def screen_overlay(inner, left=True):   # miniature of the page, fitted exactly inside the wall screen (lib_page scales the bg by 1.019, offset -12)
    x, y, w, h = (190, 227, 222, 164) if left else (872, 227, 224, 164)
    return '<div dir="rtl" style="position:absolute;left:%dpx;top:%dpx;width:%dpx;height:%dpx;overflow:hidden;border-radius:12px;background:#fff"><div style="zoom:.45;padding:14px 18px;width:%dpx">%s</div></div>' % (x, y, w, h, int(w / .45), inner)
