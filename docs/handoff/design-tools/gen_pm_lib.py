import re, json, os
P = '/home/claude/canvas/project/'
_src = open(P + 'Verify-1-Valid.dc.html', encoding='utf-8').read()
_i = _src.index('</helmet>') + len('</helmet>\n')
PREFIX = _src[:_i]
SUFFIX = '\n</x-dc>\n<script type="text/x-dc" data-dc-script data-props=\'{"$preview":{"width":390,"height":844}}\'>\nclass Component extends DCLogic {\nrenderVals() { return {}; }\n}\n</script>\n</body>\n</html>\n'

DEEP, PUR, CREAM, LILAC, BORDER, MUTED, INK = '#240F60', '#6D2EC1', '#F8F6FC', '#EDE6F9', '#DCD1EE', '#706781', '#262039'
GREEN, GREEN_BG, GREEN_T = '#16A36F', '#E6F7EF', '#0E7A55'
RED, RED_BG, RED_T = '#E5534B', '#FDECEC', '#B3261E'
BAL = "'Baloo Bhaijaan 2',Alexandria,sans-serif"
AV = {  # blob, bg
    'fennec': ('5a773a4651217850a5f29a1ead9ed1e2', '#FCEBD0'),
    'turtle_cool': ('26c67bfc4e898dd25462ed75eaf328b2', '#E3F3DA'),
    'owl': ('a09fd4f13c4cbb9c6ccf9c9c22906e9e', '#DDF1EE'),
    'camel': ('2a97aa546dd8c51179655b70ac8486a3', '#F6E2CC'),
    'hoopoe': ('938599372d9c50cea0b8f4dfeb55161f', '#FFE3D3'),
    'cat': ('dc1a0aef314cfed21f8c0047e144c749', '#ECEBF2'),
    'turtle': ('86ebf01b8c347667f402af9c48335ffc', '#E3F3DA'),
}
BADGES = {
    'exp': ('631be1795da60beac477e231d6e0ab79', 'مستكشف الكمبيوتر'),
    'user': ('39db9bdcb783288b3fe108f0c410188e', 'مستخدم ماهر'),
    'guard': ('eb30e4ae7816cdf197e064f6edeede3c', 'حارس الأمان الرقمي'),
    'steps': ('ca4c2682b36a9a08053a487e9cb9a355', 'مفكّر الخطوات'),
}
SAWI = {'av': '4ed771c90dc9a901934750b7e4a1978a', 'idle': '9df1daaf590ed3e55b04c80261915ce7', 'cel': 'de5d72dfe1ee9f106acccb7f64ed07b7'}
LOGO_H = '3ef69733dd6bc414684853321e012a52'
LOGO_V = '2550104f2af7b5aa9fe419be8e7ae274'
LOGOMARK = 'cd769cb309a88d545ab22fa97a17f139'

_IC = {
    'shield': '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"></path><path d="M9 12l2 2 4-4"></path>',
    'people': '<circle cx="8" cy="7" r="3"></circle><circle cx="17" cy="9" r="2.4"></circle><path d="M2.5 20c.6-3.8 2.8-6 5.5-6s4.9 2.2 5.5 6M13.5 20c.4-2.8 1.8-4.6 3.5-4.6s3.1 1.8 3.5 4.6"></path>',
    'home': '<path d="M4 11l8-7 8 7"></path><path d="M6 10v10h12V10"></path>',
    'gear': '<circle cx="12" cy="12" r="3"></circle><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"></path>',
    'plus': '<path d="M12 5v14M5 12h14"></path>',
    'back': '<path d="M9 5l7 7-7 7"></path>',
    'next': '<path d="M15 5l-7 7 7 7"></path>',
    'check': '<path d="M5 12.5l4.5 4.5L19 7.5"></path>',
    'x': '<path d="M6 6l12 12M18 6L6 18"></path>',
    'clock': '<circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path>',
    'star': '<path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z"></path>',
    'lock': '<rect x="5" y="11" width="14" height="9" rx="2"></rect><path d="M8 11V8a4 4 0 018 0v3"></path>',
    'down': '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"></path>',
    'trash': '<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"></path>',
    'share': '<circle cx="6" cy="12" r="2.4"></circle><circle cx="17" cy="6" r="2.4"></circle><circle cx="17" cy="18" r="2.4"></circle><path d="M8.2 11l6.6-3.8M8.2 13l6.6 3.8"></path>',
    'link': '<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"></path>',
    'pencil': '<path d="M4 20l1-4L16 5l3 3L8 19z"></path>',
    'eyeoff': '<path d="M3 3l18 18M10.6 6.2A9 9 0 0121 12a13 13 0 01-3 3.7M6.5 7.5A13 13 0 003 12s3.5 6 9 6a8.5 8.5 0 003.4-.7"></path>',
    'file': '<path d="M7 3h7l4 4v14H7z"></path><path d="M14 3v4h4"></path>',
    'image': '<rect x="3" y="4" width="18" height="16" rx="2"></rect><circle cx="9" cy="10" r="1.8"></circle><path d="M4 18l5-5 4 4 3-3 4 4"></path>',
    'print': '<path d="M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z"></path>',
    'mail': '<rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="M3 7l9 7 9-7"></path>',
    'user': '<circle cx="12" cy="8" r="3.5"></circle><path d="M5 20c.8-4 3.5-6 7-6s6.2 2 7 6"></path>',
    'cloud': '<path d="M7 18a4 4 0 010-8 5.5 5.5 0 0110.5 1.5A3.3 3.3 0 0117 18z"></path>',
    'search': '<circle cx="11" cy="11" r="6"></circle><path d="M16 16l4 4"></path>',
    'chev': '<path d="M6 9l6 6 6-6"></path>',
}


def ic(name, size=20, color=MUTED, sw=2.2):
    return (f'<svg width="{size}" height="{size}" viewBox="0 0 24 24" fill="none" stroke="{color}" stroke-width="{sw}" '
            f'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none">{_IC[name]}</svg>')


def avatar(key, size=64, border=5):
    b, bg = AV[key]
    return (f'<span style="width:{size}px;height:{size}px;flex:none;border-radius:50%;background:{bg};border:{border}px solid #fff;'
            f'box-sizing:border-box;overflow:hidden;display:block;box-shadow:0 4px 0 {BORDER}"><img src="/_blob/{b}" alt="" '
            f'style="width:100%;height:100%;object-fit:contain;object-position:50% 100%;display:block;transform:translateY(6%) scale(1.02)"></span>')


def card(inner, pad='16px 18px', gap=12, extra=''):
    return (f'<section style="background:#fff;border-radius:22px;padding:{pad};box-shadow:0 1px 0 {BORDER},0 8px 20px rgba(36,15,96,.05);'
            f'display:flex;flex-direction:column;gap:{gap}px;{extra}">{inner}</section>')


def h1(t, size=26):
    return f'<h1 style="margin:0;font:800 {size}px/1.35 {BAL};color:{DEEP}">{t}</h1>'


def sub(t, size=14.5):
    return f'<p style="margin:0;font:500 {size}px/1.7 Alexandria,sans-serif;color:{MUTED}">{t}</p>'


def h2(t, size=17):
    return f'<b style="font:800 {size}px/1.5 Alexandria,sans-serif;color:{DEEP}">{t}</b>'


def p(t, size=13.5, color=MUTED, w=500):
    return f'<span style="font:{w} {size}px/1.7 Alexandria,sans-serif;color:{color}">{t}</span>'


def btn(text, icon=None, kind='primary', full=True, h=56, size=18, icon_after=None):
    if kind == 'primary':
        st = f'background:{PUR};color:#fff;border:0;box-shadow:0 4px 0 {DEEP}'
        icol = '#fff'
    elif kind == 'orange':
        st = f'background:#FE7101;color:{DEEP};border:0;box-shadow:0 4px 0 #B9520A'
        icol = DEEP
    elif kind == 'danger':
        st = f'background:#fff;color:{RED_T};border:2px solid #F3C3C0'
        icol = RED_T
    else:
        st = f'background:#fff;color:{PUR};border:2px solid {BORDER}'
        icol = PUR
    ico = ic(icon, 20, icol, 2.4) if icon else ''
    ico2 = ic(icon_after, 20, icol, 2.6) if icon_after else ''
    w = 'width:100%;' if full else 'padding:0 20px;'
    return (f'<button style="{w}height:{h}px;box-sizing:border-box;border-radius:16px;font:800 {size}px Alexandria,sans-serif;'
            f'display:flex;align-items:center;justify-content:center;gap:10px;{st}">{ico}{text}{ico2}</button>')


def chip(text, bg=LILAC, color=PUR, size=12.5, icon=None):
    i = ic(icon, 14, color, 2.4) if icon else ''
    return (f'<span style="background:{bg};color:{color};border-radius:999px;padding:4px 11px;font:700 {size}px Alexandria,sans-serif;'
            f'white-space:nowrap;display:inline-flex;align-items:center;gap:5px">{i}{text}</span>')


def toggle(on=True):
    bg = GREEN if on else '#CFC6E0'
    pos = 'left:3px' if on else 'right:3px'
    return (f'<span style="width:52px;height:30px;flex:none;border-radius:999px;background:{bg};position:relative;display:block">'
            f'<span style="position:absolute;top:3px;{pos};width:24px;height:24px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.25)"></span></span>')


def seg(opts, active, h=40):
    cells = ''
    for i, o in enumerate(opts):
        on = i == active
        st = f'background:#fff;color:{PUR};box-shadow:0 1px 3px rgba(36,15,96,.18)' if on else f'color:{MUTED}'
        cells += (f'<span style="flex:1;height:{h - 8}px;border-radius:10px;display:grid;place-items:center;'
                  f'font:800 14px Alexandria,sans-serif;{st}">{o}</span>')
    return f'<div style="display:flex;gap:2px;padding:4px;background:{LILAC};border-radius:14px;width:100%;box-sizing:border-box">{cells}</div>'


def field(label, value, hint=None, optional=False, icon=None, chev=False, focus=False, ph=False, dir_ltr=False):
    opt = f' <span style="font:500 13px Alexandria,sans-serif;color:{MUTED}">(اختياري)</span>' if optional else ''
    bd = f'2px solid {PUR}' if focus else f'2px solid {BORDER}'
    col = MUTED if ph else INK
    ic1 = ic(icon, 18, MUTED) if icon else ''
    ic2 = ic('chev', 18, MUTED) if chev else ''
    ltr = 'direction:ltr;text-align:right;' if dir_ltr else ''
    hn = f'<span style="font:500 12.5px/1.6 Alexandria,sans-serif;color:{MUTED}">{hint}</span>' if hint else ''
    return (f'<label style="display:flex;flex-direction:column;gap:6px"><span style="font:800 15px Alexandria,sans-serif;color:{DEEP}">{label}{opt}</span>'
            f'<span style="height:52px;box-sizing:border-box;border:{bd};border-radius:14px;background:#fff;display:flex;align-items:center;gap:10px;padding:0 14px;'
            f'font:500 16px Alexandria,sans-serif;color:{col}">{ic1}<span style="flex:1;{ltr}">{value}</span>{ic2}</span>{hn}</label>')


def checkbox(inner, on=True):
    bg = PUR if on else '#fff'
    return (f'<div style="display:flex;gap:12px;align-items:flex-start"><span style="width:26px;height:26px;flex:none;border-radius:8px;background:{bg};'
            f'border:2px solid {PUR};box-sizing:border-box;display:grid;place-items:center;margin-top:2px">{ic("check", 16, "#fff", 3) if on else ""}</span>'
            f'<div style="flex:1;font:500 14px/1.75 Alexandria,sans-serif;color:{INK}">{inner}</div></div>')


def check_row(t, kind='ok', size=14.5):
    if kind == 'ok':
        mark = f'<span style="width:22px;height:22px;flex:none;border-radius:50%;background:{GREEN_BG};display:grid;place-items:center">{ic("check", 14, GREEN, 3)}</span>'
    else:
        mark = f'<span style="width:22px;height:22px;flex:none;border-radius:50%;background:#F1EEF6;display:grid;place-items:center">{ic("x", 12, MUTED, 3)}</span>'
    return f'<div style="display:flex;align-items:center;gap:10px;font:500 {size}px/1.6 Alexandria,sans-serif;color:{INK}">{mark}<span style="flex:1">{t}</span></div>'


def row_kv(k, v, link=None, border=True):
    b = f'border-bottom:1.5px solid #F3EDF9;' if border else ''
    lk = f'<span style="font:800 14px Alexandria,sans-serif;color:{PUR}">{link}</span>' if link else ''
    return (f'<div style="display:flex;align-items:center;gap:10px;padding:11px 0;{b}">'
            f'<span style="flex:none;width:112px;font:500 13.5px Alexandria,sans-serif;color:{MUTED}">{k}</span>'
            f'<b style="flex:1;font:800 15px Alexandria,sans-serif;color:{DEEP}">{v}</b>{lk}</div>')


def pic_icons():
    h = open(P + 'Signup-4-PIN.dc.html', encoding='utf-8').read()
    sv = re.findall(r'<svg[\s\S]*?</svg>', h)
    return [s for s in sv[7:16]]


# ---------- page wrapper ----------
def build_file(title, W, H, body):
    pre = PREFIX.replace('<title>التحقق: شهادة صحيحة</title>', f'<title>{title}</title>')
    hh = f'height:{H}px;overflow:hidden' if H else 'min-height:844px'
    root = (f'<div dir="rtl" style="width:{W}px;{hh};box-sizing:border-box;background:{CREAM};font-family:Alexandria,sans-serif;color:{DEEP};'
            f'display:flex;flex-direction:column;position:relative">{body}</div>')
    suf = SUFFIX.replace('"width":390,"height":844', f'"width":{W},"height":{H or 844}')
    return pre + root + suf


def measure(body, title='m'):
    from playwright.sync_api import sync_playwright
    M = json.load(open('/home/claude/blobmap.json'))
    harness = open('/home/claude/tools/dc_harness.py', encoding='utf-8').read()
    tmpl = re.search(r"page = \'\'\'([\s\S]*?)\'\'\' %", harness).group(1)
    h = build_file(title, 390, None, body)
    for i, (k, pth) in M.items():
        if pth: h = h.replace('/_blob/' + i, 'file://' + pth)
    style = re.search(r'<helmet>\s*<style>([\s\S]*?)</style>', h).group(1)
    tpl = re.search(r'<x-dc>[\s\S]*?</helmet>([\s\S]*?)</x-dc>', h).group(1)
    logic = re.search(r'<script type="text/x-dc"[^>]*>([\s\S]*?)</script>', h).group(1)
    html = (tmpl % (style, tpl, logic)).replace('\\\\', '\\')
    open('/tmp/_m.html', 'w', encoding='utf-8').write(html)
    with sync_playwright() as pw:
        b = pw.chromium.launch(); pg = b.new_page(viewport={'width': 390, 'height': 844})
        pg.goto('file:///tmp/_m.html'); pg.wait_for_timeout(500)
        v = pg.evaluate("() => Math.ceil(document.querySelector('[dir=rtl]').getBoundingClientRect().height)")
        b.close()
    return max(844, v)
