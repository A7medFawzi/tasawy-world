NOSAVE64 = True
exec(open('/home/claude/tools/gen_l64.py', encoding='utf-8').read())
import json as _j, os as _o
from PIL import Image as _I
SLIDES.clear()
LESSON.update(num='⁦٧-١⁩', title='كيف تعمل صفحات الويب؟')
T = 'الدرس 7.1 — '
TOTAL = 8
# ---- new canvas blobs
for _k, _v in _j.load(open('/home/claude/tools/l7_blobs.json')).items():
    B[_k] = _v
    for _d in ('characters', 'props', 'backgrounds'):
        _p = '/home/claude/tasawy-assets/%s/%s.webp' % (_d, _k)
        if _o.path.exists(_p):
            L[_k] = _p
            if _d != 'backgrounds' and _k not in ASPECT:
                _w, _h = _I.open(_p).size; ASPECT[_k] = _w / _h
            break
def lib_page(inner, lit=False):
    return ('<div dir="rtl" style="width:1280px;height:720px;position:relative;overflow:hidden;font-family:Alexandria,sans-serif;color:#262039;background:#3A4A6B">'
            '<img src="%s" alt="" style="position:absolute;inset:-12px;width:1304px;height:744px;object-fit:cover;filter:blur(0.8px)">%s</div>') % (u('bg_l2_library_lit' if lit else 'bg_l2_library_dark'), inner)
# ---- 1: story
put(1, '1 — قصة الافتتاح: الشاشات فارغة', T + 'الشريحة 1', lib_page(topbar(1) + at('salma_worried', 'سلمى', 540, 350) + at('sawi_point', 'ساوي', 840, 320) +
    speech('سلمى', 'المكتبة جميلة، لكن الشاشات فارغة! كيف نعرف أين الكتب؟', 540, 520, '١ من ٢', 26, 96) + nextbtn()))
# ---- 2: the page's journey
def node(svg, label, w=170):
    return ('<div style="width:%dpx;display:flex;flex-direction:column;align-items:center;gap:10px"><div style="width:150px;height:130px;border-radius:26px;background:#F8F6FC;border:3px solid %s;display:grid;place-items:center">%s</div>'
            '<b style="font:800 23px/1.4 %s;color:%s">%s</b></div>') % (w, BORDER, svg, HEAD, INK, label)
def arrow(label, back=False):
    pts = 'M10 22h96M22 8L8 22l14 14' if not back else 'M10 22h96M94 8l14 14-14 14'
    return ('<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;margin-top:-30px"><span style="font:700 19px Alexandria;color:%s">%s</span>'
            '<svg width="116" height="44" viewBox="0 0 116 44" aria-hidden="true"><path d="%s" fill="none" stroke="%s" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg></div>') % (PUR, label, pts, ORG if not back else '#16A36F')
SV_CHILD = ('<svg width="96" height="96" viewBox="0 0 96 96" aria-hidden="true"><rect x="8" y="14" width="80" height="50" rx="8" fill="#fff" stroke="%s" stroke-width="4"/><rect x="16" y="24" width="64" height="12" rx="6" fill="#EDE6F9"/>'
            '<rect x="20" y="28" width="28" height="4" rx="2" fill="%s"/><path d="M34 76h28M48 64v12" stroke="%s" stroke-width="4" stroke-linecap="round"/></svg>') % (INK, PUR, INK)
SV_BROWSER = ('<svg width="96" height="96" viewBox="0 0 96 96" aria-hidden="true"><rect x="8" y="14" width="80" height="64" rx="10" fill="#fff" stroke="%s" stroke-width="4"/><path d="M8 32h80" stroke="%s" stroke-width="4"/>'
              '<circle cx="20" cy="23" r="3" fill="#E5534B"/><circle cx="30" cy="23" r="3" fill="%s"/><circle cx="40" cy="23" r="3" fill="#16A36F"/><rect x="20" y="44" width="40" height="8" rx="4" fill="#EDE6F9"/><rect x="20" y="58" width="54" height="8" rx="4" fill="#EDE6F9"/></svg>') % (INK, INK, GOLD)
SV_SERVER = ('<svg width="96" height="96" viewBox="0 0 96 96" aria-hidden="true"><rect x="16" y="10" width="64" height="24" rx="8" fill="#EDE6F9" stroke="%s" stroke-width="4"/><rect x="16" y="38" width="64" height="24" rx="8" fill="#EDE6F9" stroke="%s" stroke-width="4"/>'
             '<rect x="16" y="66" width="64" height="20" rx="8" fill="#EDE6F9" stroke="%s" stroke-width="4"/><circle cx="30" cy="22" r="4" fill="#16A36F"/><circle cx="30" cy="50" r="4" fill="#16A36F"/><circle cx="30" cy="76" r="4" fill="#16A36F"/></svg>') % (INK, INK, INK)
journey = '<div style="display:flex;align-items:flex-start;width:100%%;padding:0 10px">%s%s%s%s%s</div>' % (node(SV_CHILD, 'الطفل'), arrow('طلب'), node(SV_BROWSER, 'المتصفح'), arrow('طلب'), node(SV_SERVER, 'الخادم'))
journey_back = ('<div style="zoom:1.15;display:flex;align-items:flex-start;width:100%%;padding:0 10px">%s%s%s%s%s</div>') % (node(SV_CHILD, 'الطفل'), arrow('عرض الصفحة', True), node(SV_BROWSER, 'المتصفح'), arrow('ملفات الصفحة', True), node(SV_SERVER, 'الخادم'))
# ---- 3: three languages
def lang(code, role, what, col, ic):
    return ('<div style="flex:1;background:#fff;border:3px solid %s;border-radius:22px;box-shadow:0 6px 0 %s;padding:16px 8px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:8px">'
            '<span style="width:56px;height:56px;border-radius:50%%;background:%s;display:grid;place-items:center">%s</span>'
            '<b style="font:800 26px/1.3 Alexandria;color:%s;direction:ltr">%s</b><b style="font:800 22px/1.4 %s;color:%s">%s</b><span style="font:700 18px/1.6 Alexandria;color:%s">%s</span></div>') % (col, col, col, ic, col, code, HEAD, INK, role, MUTED, what)
langs = '<div style="display:flex;gap:16px;width:100%%">%s%s%s</div>' % (
    lang('HTML', 'الهيكل', 'جدران وغرف: العناوين والفقرات والصور', '#2B7DE0', icon('home', '#fff', 30)),
    lang('CSS', 'الشكل', 'الدهان والزينة: الألوان والخطوط', '#E0529C', icon('pencil', '#fff', 30)),
    lang('JavaScript', 'الحركة', 'أبواب تُفتح وأضواء تضيء', '#7B3FD1', icon('star', '#fff', 30)))
# ---- 4: order activity
def ocard(text, n=None, state=None):
    bd, bg, tx = BORDER, '#fff', INK
    if state == 'ok': bd, bg = '#16A36F', '#E6F7EF'
    nb = ('<span style="width:40px;height:40px;border-radius:50%%;background:%s;color:#fff;display:grid;place-items:center;font:800 22px Alexandria;flex:none">%s</span>' % ('#16A36F' if state == 'ok' else PUR, n)) if n else \
         '<span style="width:40px;height:40px;border-radius:50%;border:3px dashed #B9A9D8;flex:none"></span>'
    return ('<div style="display:flex;align-items:center;gap:14px;background:%s;border:3px solid %s;border-radius:20px;padding:10px 16px;box-shadow:0 5px 0 %s;font:700 24px/1.5 Alexandria;color:%s">%s%s</div>') % (bg, bd, bd, tx, nb, text)
STEPS = ['أكتب عنوان الموقع', 'المتصفح يرسل طلباً', 'الخادم يرد بملفات الصفحة', 'المتصفح يعرض الصفحة']
def order_panel(shuffled):
    q = qtitle('رتّب رحلة الصفحة', 30)
    if shuffled:
        idx = [2, 0, 3, 1]
        body = ''.join(ocard(STEPS[i]) for i in idx)
    else:
        body = ''.join(ocard(s, i + 1, 'ok') for i, s in enumerate(STEPS))
    return panel(q + '<div style="display:flex;flex-direction:column;gap:12px">%s</div>' % body, right=P_RIGHT, left=P_LEFT, top=P_TOP, height=470) + replay_btn(470)
# ---- 5: sort activity
def chip(text, state=None):
    bd = '#16A36F' if state == 'ok' else BORDER; bg = '#E6F7EF' if state == 'ok' else '#fff'
    return '<div style="background:%s;border:3px solid %s;border-radius:16px;padding:7px 14px;box-shadow:0 4px 0 %s;font:700 21px/1.4 Alexandria;color:%s;white-space:nowrap">%s</div>' % (bg, bd, bd, INK, text)
BUCK = [('HTML', 'هيكل', '#2B7DE0', ['عنوان الصفحة', 'فقرة نص', 'صورة']), ('CSS', 'شكل', '#E0529C', ['لون الخلفية', 'حجم الخط']), ('JavaScript', 'حركة', '#7B3FD1', ['زر يظهر رسالة عند الضغط'])]
def bucket(code, role, col, items, filled):
    inner = ''.join(chip(i, 'ok') for i in items) if filled else '<span style="font:700 18px Alexandria;color:#706781;margin:auto">اسحب البطاقات إلى هنا</span>'
    return ('<div style="flex:1;border:3px dashed %s;border-radius:22px;background:#fff;padding:10px;min-height:236px;display:flex;flex-direction:column;gap:8px;align-items:center"><div style="background:%s;color:#fff;border-radius:999px;padding:4px 18px;font:800 20px Alexandria"><span dir="ltr">%s</span> · %s</div>%s</div>') % (col, col, code, role, inner)
def sort_panel(filled):
    q = qtitle('هيكل أم شكل أم حركة؟', 28)
    tray = '' if filled else '<div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:12px">%s</div>' % ''.join(chip(t) for t in ['زر يظهر رسالة عند الضغط', 'لون الخلفية', 'عنوان الصفحة', 'فقرة نص', 'حجم الخط', 'صورة'])
    return panel(q + '<div style="display:flex;gap:14px">%s</div>%s' % (''.join(bucket(*b, filled) for b in BUCK), tray), right=P_RIGHT, left=P_LEFT, top=P_TOP, height=470) + replay_btn(470)

import json as _j2, os as _o2, re as _re
_HF = '/home/claude/tools/hug71.json'
HUG = _j2.load(open(_HF)) if _o2.path.exists(_HF) and not _o2.environ.get('HUGAUTO') else {}
def _hh(grp): return HUG.get(grp, 470)
def hp(html, grp):   # panel hugs its content: fixed height measured by fit71.py (max over the states of the group)
    h = HUG.get(grp)
    return _re.sub(r'height:\d+px;(box-sizing:border-box;background:#fff;border-radius:34px;)', ('height:%dpx;' % h if h else 'height:auto;') + r'\1', html, count=1).replace('padding:30px 36px;', 'padding:26px 30px 44px;' if grp in ('or', 'so') else 'padding:26px 30px;', 1)
def explain_h(n, inner, say, count, grp, who='ساوي', pose='sawi_hold_block', alt=''):
    return page2(topbar(n) + hp(panel('<div style="flex:1;display:flex;align-items:center;justify-content:center">%s</div>' % inner, right=P_RIGHT, left=P_LEFT, top=P_TOP, height=P_BOTTOM - P_TOP), grp) + at(pose, alt, COL_CX, H_SAWI) + bubble(who, say, P_TOP, COL_RIGHT, COL_W, 160, count, 21) + nextbtn(), False)
# ================= 7.1 redesign (v2) =================
MONO = "'Cascadia Mono',Consolas,Alexandria,'DejaVu Sans Mono',monospace"
def _svg(w, h, vb, body): return f'<svg width="{w}" height="{h}" viewBox="{vb}" aria-hidden="true" style="display:block">{body}</svg>'
def sv_monitor(stage):
    scr = '#EDE6F9'; inner = ''
    if stage >= 3:
        scr = '#FFF9E6'
        inner = ('<rect x="20" y="18" width="90" height="14" rx="4" fill="#2B7DE0"/><rect x="26" y="38" width="50" height="6" rx="3" fill="#262039"/><rect x="26" y="49" width="64" height="5" rx="2.5" fill="#B9A9D8"/>'
                 '<rect x="26" y="59" width="40" height="5" rx="2.5" fill="#B9A9D8"/><rect x="82" y="38" width="22" height="26" rx="4" fill="#FE7101"/>')
    else:
        inner = '<circle cx="48" cy="46" r="4" fill="#B9A9D8"/><circle cx="65" cy="46" r="4" fill="#B9A9D8"/><circle cx="82" cy="46" r="4" fill="#B9A9D8"/>'
    return _svg(130, 120, '0 0 130 120', f'<rect x="8" y="8" width="114" height="80" rx="12" fill="#fff" stroke="#240F60" stroke-width="4"/><rect x="16" y="16" width="98" height="64" rx="6" fill="{scr}"/>{inner}'
                '<path d="M45 108h40M65 88v20" stroke="#240F60" stroke-width="5" stroke-linecap="round"/>')
def sv_browser(stage):
    extra = ''
    if stage == 2:
        extra = '<rect x="60" y="62" width="40" height="22" rx="5" fill="#16A36F"/><path d="M69 73h22M69 78h14" stroke="#fff" stroke-width="3" stroke-linecap="round"/>'
    return _svg(130, 120, '0 0 130 120', '<rect x="8" y="10" width="114" height="98" rx="12" fill="#fff" stroke="#240F60" stroke-width="4"/><path d="M8 38h114V22a12 12 0 0 0-12-12H20A12 12 0 0 0 8 22z" fill="#FE7101" stroke="#240F60" stroke-width="4" stroke-linejoin="round"/>'
                '<circle cx="22" cy="24" r="4" fill="#fff"/><circle cx="34" cy="24" r="4" fill="#fff"/><circle cx="46" cy="24" r="4" fill="#fff"/><rect x="20" y="46" width="90" height="12" rx="6" fill="#EDE6F9" stroke="#B9A9D8" stroke-width="2"/>'
                '<rect x="26" y="50" width="34" height="4" rx="2" fill="#6D2EC1"/><rect x="20" y="68" width="38" height="5" rx="2.5" fill="#DCD1EE"/><rect x="20" y="79" width="30" height="5" rx="2.5" fill="#DCD1EE"/>' + extra)
def sv_server(stage):
    led = '#16A36F' if stage >= 1 else '#B9A9D8'
    rack = lambda y: (f'<rect x="14" y="{y}" width="102" height="28" rx="9" fill="#EDE6F9" stroke="#240F60" stroke-width="4"/><circle cx="32" cy="{y+14}" r="5" fill="{led}"/><circle cx="48" cy="{y+14}" r="5" fill="{led}"/>'
                      f'<path d="M72 {y+9}h32M72 {y+19}h32" stroke="#B9A9D8" stroke-width="3" stroke-linecap="round"/>')
    return _svg(130, 120, '0 0 130 120', rack(8) + rack(46) + rack(84))
def sv_env(color):
    return _svg(34, 26, '0 0 34 26', f'<rect x="2" y="2" width="30" height="22" rx="5" fill="#fff" stroke="{color}" stroke-width="3"/><path d="M4 5l13 10L30 5" fill="none" stroke="{color}" stroke-width="3" stroke-linejoin="round"/>')
def sv_parcel(color):
    return _svg(34, 30, '0 0 34 30', f'<rect x="3" y="8" width="28" height="20" rx="4" fill="#fff" stroke="{color}" stroke-width="3"/><path d="M3 15h28M17 8v20" stroke="{color}" stroke-width="3"/><path d="M17 8c-5-7-11-3-8 0M17 8c5-7 11-3 8 0" fill="none" stroke="{color}" stroke-width="2.5"/>')
def lane(num, label, back, on, icon_svg):
    col = '#16A36F' if back else '#FE7101'
    d = 'M8 14h104M96 4l14 10-14 10' if back else 'M112 14H8M24 4L10 14l14 10'
    arrow = _svg(120, 28, '0 0 120 28', f'<path d="{d}" fill="none" stroke="{col}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>')
    pos = 'inset-inline-end:-26px' if back else 'inset-inline-start:-26px'
    return (f'<div style="display:flex;flex-direction:column;align-items:center;gap:4px;opacity:{1 if on else .22};width:190px">'
            f'<span style="font:800 20px/1.2 Alexandria;color:#240F60;white-space:nowrap">{label}</span>'
            f'<div style="position:relative;height:30px;width:120px">{arrow}'
            f'<span style="position:absolute;{pos};top:0;width:30px;height:30px;border-radius:50%;background:{col};color:#fff;display:grid;place-items:center;font:800 18px Alexandria">{num}</span>'
            f'<div style="position:absolute;left:47px;top:2px;background:#fff;border-radius:8px;padding:0 3px;display:{"block" if icon_svg else "none"}">{icon_svg}</div></div></div>')
def jnode(svg, label, bg):
    return (f'<div style="width:128px;display:flex;flex-direction:column;align-items:center;gap:8px"><div style="width:128px;height:156px;border-radius:28px;background:{bg};border:3px solid {BORDER};display:grid;place-items:center"><div style="zoom:.92">{svg}</div></div>'
            f'<b style="font:800 24px/1.3 {HEAD};color:{INK}">{label}</b></div>')
def journey2(stage):
    on = {1: (1, 1, 0, 0), 2: (0, 0, 1, 1), 3: (1, 1, 1, 1)}[stage]
    g1 = f'<div style="display:flex;flex-direction:column;gap:34px;width:190px;margin-top:8px">{lane(1, "عنوان الموقع", False, on[0], "")}{lane(4, "عرض الصفحة", True, on[3], "")}</div>'
    g2 = f'<div style="display:flex;flex-direction:column;gap:34px;width:190px;margin-top:8px">{lane(2, "طلب", False, on[1], sv_env("#FE7101"))}{lane(3, "ملفات الصفحة", True, on[2], sv_parcel("#16A36F"))}</div>'
    row = f'<div style="display:flex;align-items:flex-start;justify-content:space-between;width:100%">{jnode(sv_monitor(stage), "أنت", "#E8F1FF")}{g1}{jnode(sv_browser(stage), "المتصفح", "#FFF1E3")}{g2}{jnode(sv_server(stage), "الخادم", "#EAF7EF")}</div>'
    addr = (f'<div style="display:flex;align-items:center;gap:10px;background:#fff;border:3px solid {BORDER};border-radius:999px;padding:6px 18px;align-self:center">{icon("search", "#706781", 22) if False else ""}'
            f'<span dir="ltr" style="font:600 20px {MONO};color:{INK}">www.library.example</span>{"<span style=\"width:3px;height:22px;background:#6D2EC1\"></span>" if stage == 1 else ""}</div>')
    tail = '<div style="align-self:center;display:flex;align-items:center;gap:10px;background:#FFF3CF;border:3px solid #FFBE21;border-radius:999px;padding:6px 20px;font:800 22px Alexandria;color:#240F60">' + icon('star', '#240F60', 24) + 'في ثوانٍ!</div>' if stage == 3 else ''
    return f'<div style="display:flex;flex-direction:column;gap:30px;width:100%">{addr}{row}{tail}</div>'
for _i, (_st, _say, _cnt) in enumerate([(1, 'عندما تكتب عنوان موقع، يرسل المتصفح طلباً إلى حاسوب كبير اسمه الخادم.', '١ من ٣'),
                                         (2, 'يرد الخادم بملفات الصفحة، فيقرؤها المتصفح ويرسمها لك على الشاشة.', '٢ من ٣'),
                                         (3, 'وكل هذا يحدث في ثوانٍ!', '٣ من ٣')]):
    put(2 + _i, f'2{"أبج"[_i]} — الشرح: رحلة الصفحة ({_i + 1})', T + f'الشريحة 2: {_i + 1}', explain_h(2, journey2(_st), _say, _cnt, 'jr', pose='sawi_point_editor', alt='ساوي يشير إلى الرحلة'))
# ---------- three languages: the house in three stages ----------
def house(stage):
    wall = '#E5E1EE' if stage == 1 else '#FFE3B8'; roof = '#CFC8DD' if stage == 1 else '#D9663B'
    win = '#FFFFFF' if stage == 1 else ('#BFE3F7' if stage == 2 else '#FFE680')
    s = ''
    if stage == 3:
        s += '<circle cx="62" cy="104" r="26" fill="#FFE680" opacity=".35"/><circle cx="158" cy="104" r="26" fill="#FFE680" opacity=".35"/><circle cx="196" cy="26" r="12" fill="#FFBE21"/><path d="M196 6v6M196 40v6M176 26h6M210 26h6M182 12l4 4M206 36l4 4M210 12l-4 4M182 40l4-4" stroke="#FFBE21" stroke-width="3" stroke-linecap="round"/>'
    if stage >= 2: s += '<rect x="4" y="146" width="212" height="12" rx="6" fill="#7BC96F"/>'
    s += f'<rect x="30" y="70" width="160" height="78" fill="{wall}" stroke="#240F60" stroke-width="3.5"/><path d="M18 74L110 18l92 56z" fill="{roof}" stroke="#240F60" stroke-width="3.5" stroke-linejoin="round"/>'
    if stage >= 2: s += '<rect x="148" y="30" width="16" height="26" fill="#B5502B" stroke="#240F60" stroke-width="3"/>'
    for wx in (46, 144):
        s += f'<rect x="{wx}" y="90" width="30" height="28" rx="3" fill="{win}" stroke="#240F60" stroke-width="3"/>'
        if stage >= 2: s += f'<path d="M{wx+15} 90v28M{wx} 104h30" stroke="#fff" stroke-width="2.5"/>'
    if stage == 1: s += '<rect x="96" y="102" width="28" height="46" rx="2" fill="#fff" stroke="#240F60" stroke-width="3"/>'
    elif stage == 2: s += '<rect x="96" y="102" width="28" height="46" rx="14 14 2 2" fill="#6D2EC1" stroke="#240F60" stroke-width="3"/><circle cx="117" cy="127" r="2.5" fill="#FFBE21"/><circle cx="52" cy="144" r="6" fill="#E0529C"/><circle cx="168" cy="144" r="6" fill="#FE7101"/>'
    else: s += '<path d="M96 148v-44h28v44z" fill="#3B2A66" stroke="#240F60" stroke-width="3"/><path d="M96 102l-16 8v44l16-6z" fill="#6D2EC1" stroke="#240F60" stroke-width="3" stroke-linejoin="round"/><circle cx="52" cy="144" r="6" fill="#E0529C"/><circle cx="168" cy="144" r="6" fill="#FE7101"/>'
    return _svg(184, 138, '0 0 220 160', s)
def mini_page(stage):
    if stage == 1:
        bg, hc, tc, hd = '#fff', '#000', '#8A8A8A', ''
        img = '<div style="width:64px;height:44px;border:2px solid #8A8A8A;display:grid;place-items:center"><svg width="30" height="22" viewBox="0 0 30 22"><path d="M2 20l9-12 6 8 4-5 7 9z" fill="none" stroke="#8A8A8A" stroke-width="2"/></svg></div>'
        fam = 'Georgia,serif'; hs = 17
    else:
        bg, hc, tc = '#FFF9E6', '#2B7DE0', '#4A3F66'
        img = '<div style="width:64px;height:44px;border-radius:12px;background:linear-gradient(#BFE3F7 55%,#7BC96F 55%);position:relative"><span style="position:absolute;top:6px;inset-inline-start:8px;width:12px;height:12px;border-radius:50%;background:#FFBE21"></span></div>'
        fam = HEAD; hs = 21
    btn = ''
    if stage == 3:
        btn = ('<div style="display:flex;align-items:center;gap:8px;margin-top:5px"><span style="background:#6D2EC1;color:#fff;border-radius:999px;padding:0 14px;font:800 16px Alexandria;box-shadow:0 3px 0 #4A1E8C">اضغط</span>'
               '<span style="background:#fff;border:2px solid #6D2EC1;color:#6D2EC1;border-radius:10px;padding:0 8px;font:800 16px Alexandria">مرحباً!</span></div>')
    bar = '' if stage == 1 else '<div style="height:6px;background:#FFBE21;border-radius:3px;margin-bottom:4px"></div>'
    return (f'<div style="position:relative;width:206px;height:{136 if stage == 3 else 118}px;box-sizing:border-box;background:{bg};border:3px solid #240F60;border-radius:{0 if stage == 1 else 12}px;padding:6px 10px;direction:rtl;overflow:hidden">{bar}'
            f'<div style="font:800 {hs}px/1.3 {fam};color:{hc}">مكتبة المدينة</div><div style="display:flex;gap:8px;align-items:flex-start;margin-top:4px">{img}<div style="flex:1;display:flex;flex-direction:column;gap:5px;padding-top:2px">'
            f'<div style="height:6px;border-radius:3px;background:{tc}"></div><div style="height:6px;border-radius:3px;background:{tc};width:80%"></div><div style="height:6px;border-radius:3px;background:{tc};width:55%"></div></div></div>{btn}</div>')
LANG = [('HTML', 'الهيكل', 'جدران وغرف: العناوين والفقرات والصور', '#2B7DE0'), ('CSS', 'الشكل', 'الدهان والزينة: الألوان والخطوط', '#E0529C'), ('JavaScript', 'الحركة', 'أبواب تُفتح وأضواء تضيء', '#7B3FD1')]
def lang_col(k, shown, hot=True):
    code, role, what, col = LANG[k]
    if not shown:
        return f'<div style="width:244px;height:420px;border:3px dashed {BORDER};border-radius:22px;display:grid;place-items:center;font:800 56px Alexandria;color:{BORDER}">؟</div>'
    st = k + 1
    return (f'<div style="width:244px;height:420px;box-sizing:border-box;background:#fff;border:3px solid {col};border-radius:22px;box-shadow:0 6px 0 {col};padding:10px 8px;display:flex;flex-direction:column;align-items:center;gap:6px">'
            f'<div style="background:{col};color:#fff;border-radius:999px;padding:3px 14px;font:800 20px Alexandria;white-space:nowrap"><span dir="ltr">{code}</span> · {role}</div>{house(st)}{mini_page(st)}'
            f'<span style="font:700 20px/1.45 Alexandria;color:{INK};text-align:center">{what}</span></div>')
def langs2(stage): return f'<div style="display:flex;gap:12px;justify-content:center;width:100%">{lang_col(0, True)}{lang_col(1, stage >= 2)}{lang_col(2, stage >= 3)}</div>'
for _i, (_say, _cnt) in enumerate([('الصفحة مثل البيت. HTML هو الهيكل: العناوين والفقرات والصور.', '١ من ٣'), ('وCSS هو الشكل: الألوان والخطوط.', '٢ من ٣'), ('وJavaScript هو الحركة والتفاعل. في هذه الوحدة نتعلم الأولين.', '٣ من ٣')]):
    put(5 + _i, f'3{"أبج"[_i]} — الشرح: اللغات الثلاث ({_i + 1})', T + f'الشريحة 3: {_i + 1}', explain_h(3, langs2(_i + 1), _say, _cnt, 'lg', pose='sawi_point_editor', alt='ساوي يشير إلى البيت'))
# ---------- order activity ----------
def tile(body): return f'<span style="width:46px;height:46px;flex:none;border-radius:13px;background:#EDE6F9;display:grid;place-items:center">{_svg(30, 30, "0 0 28 28", body)}</span>'
_S = 'fill="none" stroke="#240F60" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"'
GL = {
 'kb': f'<rect x="2" y="6" width="24" height="16" rx="4" fill="#fff" {_S[_S.index("stroke"):] and "stroke=" + chr(34) + "#240F60" + chr(34) + " stroke-width=" + chr(34) + "2.4" + chr(34)}/><path d="M7 11h2M12 11h2M17 11h2M8 17h12" {_S}/>',
 'env': f'<rect x="2" y="6" width="24" height="16" rx="4" fill="#fff" stroke="#240F60" stroke-width="2.4"/><path d="M3.5 8.5L14 16l10.5-7.5" {_S}/>',
 'srv': f'<rect x="3" y="3" width="22" height="9" rx="3" fill="#fff" stroke="#240F60" stroke-width="2.4"/><rect x="3" y="16" width="22" height="9" rx="3" fill="#fff" stroke="#240F60" stroke-width="2.4"/><circle cx="8" cy="7.5" r="1.8" fill="#16A36F"/><circle cx="8" cy="20.5" r="1.8" fill="#16A36F"/>',
 'mon': f'<rect x="3" y="4" width="22" height="15" rx="3.5" fill="#fff" stroke="#240F60" stroke-width="2.4"/><path d="M9 24h10M14 19v5" {_S}/>',
 'title': f'<rect x="4" y="5" width="20" height="7" rx="2.5" fill="#240F60"/><path d="M4 17h20M4 22h12" {_S}/>',
 'para': f'<path d="M4 6h20M4 12h20M4 18h20M4 24h12" {_S}/>',
 'img': f'<rect x="3" y="5" width="22" height="18" rx="3.5" fill="#fff" stroke="#240F60" stroke-width="2.4"/><path d="M4 21l6-7 5 5 3-3 6 6" {_S}/><circle cx="19" cy="10" r="2" fill="#FFBE21"/>',
 'color': '<circle cx="14" cy="14" r="10" fill="#FFE3B8" stroke="#E0529C" stroke-width="2.6"/>',
 'size': '<text x="2" y="21" font-size="11" font-weight="800" font-family="Alexandria,sans-serif" fill="#240F60">A</text><text x="11" y="22" font-size="21" font-weight="800" font-family="Alexandria,sans-serif" fill="#240F60">A</text>',
 'btn': '<rect x="2" y="9" width="17" height="10" rx="5" fill="#6D2EC1" stroke="#240F60" stroke-width="2"/><path d="M16 13l9 4.5-4 1.5-1.8 4z" fill="#fff" stroke="#240F60" stroke-width="2" stroke-linejoin="round"/>',
}
STEP_IC = [tile(GL['kb']), tile(GL['env']), tile(GL['srv']), tile(GL['mon'])]
def ocard2(i, num=None):
    bd, bg = ('#16A36F', '#E6F7EF') if num else (BORDER, '#fff')
    nb = f'<span style="width:34px;height:34px;border-radius:50%;background:#16A36F;color:#fff;display:grid;place-items:center;font:800 20px Alexandria;flex:none">{num}</span>' if num else ''
    return (f'<div style="display:flex;align-items:center;gap:12px;background:{bg};border:3px solid {bd};border-radius:18px;padding:0 14px;min-height:66px;box-sizing:border-box;box-shadow:0 5px 0 {bd};font:700 22px/1.4 Alexandria;color:{INK}">'
            f'{nb}{STEP_IC[i]}{STEPS[i]}</div>')
def slot(n):
    return f'<div style="display:flex;align-items:center;gap:12px;height:66px;box-sizing:border-box;border:3px dashed #B9A9D8;border-radius:18px;padding:0 14px"><span style="width:34px;height:34px;border-radius:50%;background:#6D2EC1;color:#fff;display:grid;place-items:center;font:800 20px Alexandria">{n}</span></div>'
def order_panel2(solved):
    q = qtitle('رتّب رحلة الصفحة', 30)
    if solved:
        body = '<div style="display:flex;flex-direction:column;gap:4px;width:600px;margin:0 auto">' + '<div style="align-self:center;font:800 22px Alexandria;color:#16A36F;line-height:1">↓</div>'.join(ocard2(i, i + 1) for i in range(4)) + '</div>'
    else:
        body = (f'<div style="display:flex;gap:22px;align-items:flex-start"><div style="width:330px;display:flex;flex-direction:column;gap:10px;flex:none">{"".join(slot(n) for n in (1, 2, 3, 4))}</div>'
                f'<div style="flex:1;display:flex;flex-direction:column;gap:10px">{"".join(ocard2(i) for i in (2, 0, 3, 1))}</div></div>')
    return hp(panel(q + body, right=P_RIGHT, left=P_LEFT, top=P_TOP, height=470), 'or') + replay_btn(_hh('or') - 0)
put(8, '4 — نشاط ترتيب رحلة الصفحة', T + 'الشريحة 4', pg7(4, order_panel2(False) + at('adam_ask', 'آدم', COL_CX, H_KID), False), False)
put(9, '4ب — تم الترتيب الصحيح', T + 'الشريحة 4: نجاح', pg7(4, order_panel2(True) + at('adam_celebrate', 'آدم يحتفل', COL_CX, H_KID) + bubble('آدم', 'فهمت الرحلة!', P_TOP, COL_RIGHT, COL_W, 160, None, 26), True), True)
# ---------- sort activity ----------
SORT_ITEMS = {'عنوان الصفحة': tile(GL['title']), 'فقرة نص': tile(GL['para']), 'صورة': tile(GL['img']), 'لون الخلفية': tile(GL['color']), 'حجم الخط': tile(GL['size']), 'زر يظهر رسالة عند الضغط': tile(GL['btn'])}
def chip2(t, state=None, wrap=False):
    bd, bg = ('#16A36F', '#E6F7EF') if state == 'ok' else (BORDER, '#fff')
    return (f'<div style="display:flex;align-items:center;gap:10px;background:{bg};border:3px solid {bd};border-radius:16px;padding:5px 14px 5px 14px;box-shadow:0 4px 0 {bd};font:700 20px/1.35 Alexandria;color:{INK};{"" if wrap else "white-space:nowrap"}">{SORT_ITEMS[t]}<span>{t}</span></div>')
BUCK2 = [('HTML', 'هيكل', '#2B7DE0', ['عنوان الصفحة', 'فقرة نص', 'صورة'], 1), ('CSS', 'شكل', '#E0529C', ['لون الخلفية', 'حجم الخط'], 2), ('JavaScript', 'حركة', '#7B3FD1', ['زر يظهر رسالة عند الضغط'], 3)]
def bucket2(code, role, col, items, st, filled):
    inner = ''.join(chip2(i, 'ok', True) for i in items) if filled else '<span style="font:700 20px Alexandria;color:#706781;margin:auto">اسحب البطاقات إلى هنا</span>'
    mini = f'<div style="display:flex;align-items:center;gap:8px;background:{col};color:#fff;border-radius:999px;padding:3px 16px 3px 12px;font:800 20px Alexandria"><span dir="ltr">{code}</span> · {role}</div>'
    return f'<div style="flex:1;border:3px dashed {col};border-radius:22px;background:#fff;padding:10px 8px;min-height:{300 if filled else 150}px;display:flex;flex-direction:column;gap:8px;align-items:center">{mini}{inner}</div>'
def sort_panel2(filled):
    q = qtitle('هيكل أم شكل أم حركة؟', 28)
    tray = '' if filled else '<div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center">%s</div>' % ''.join(chip2(t) for t in ['زر يظهر رسالة عند الضغط', 'لون الخلفية', 'عنوان الصفحة', 'فقرة نص', 'حجم الخط', 'صورة'])
    return hp(panel(q + '<div style="display:flex;gap:12px">%s</div>%s' % (''.join(bucket2(*b, filled) for b in BUCK2), tray), right=P_RIGHT, left=P_LEFT, top=P_TOP, height=470).replace('gap:18px', 'gap:12px'), 'so') + replay_btn(_hh('so'))
put(10, '5 — نشاط: هيكل أم شكل أم حركة؟', T + 'الشريحة 5', pg7(5, sort_panel2(False) + plate('sawi_curious', 'ساوي'), False), False)
put(11, '5ب — تم الفرز', T + 'الشريحة 5: نجاح', pg7(5, sort_panel2(True) + at('sawi_celebrate', 'ساوي يحتفل', COL_CX, H_SAWI) + bubble('ساوي', 'ممتاز! أنت تعرف أجزاء أي صفحة.', P_TOP, COL_RIGHT, COL_W, 160, None, 26), True), True)
# ---- 6: quick quiz
quiz_set(12, '6', 'هل الإنترنت والويب الشيء نفسه؟', ['لا، الويب خدمة تعمل فوق الإنترنت', 'نعم، هما نفس الشيء'], 0, 1,
         'صحيح! الإنترنت هو الشبكة، والويب صفحات تعمل عليها، مثلما يعمل البريد الإلكتروني عليها أيضاً.', 'الإنترنت هو الشبكة التي تعلمناها في المستوى الأول، والويب خدمة واحدة من خدماتها.', 330)
# ---- 7: off-screen
# ---------- off-screen: draw a real page (with a parent) ----------
def sketch():
    box = lambda col, extra='': f'border:3px solid {col};border-radius:8px;{extra}'
    lab = lambda t, col, pos: f'<span style="position:absolute;{pos};background:{col};color:#fff;border-radius:999px;padding:0 12px;font:800 18px Alexandria;white-space:nowrap">{t}</span>'
    page = (f'<div style="position:relative;width:360px;height:236px;background:#fff;border:3px solid #240F60;border-radius:14px;padding:22px 14px 12px;box-sizing:border-box;direction:rtl;transform:rotate(-1.2deg);box-shadow:0 8px 0 #DCD1EE">'
            f'<div style="position:relative;{box("#2B7DE0")}padding:3px 10px;font:800 24px {HEAD};color:#240F60;display:inline-block;background:#fff">عنوان الصفحة{lab("هيكل", "#2B7DE0", "top:-20px;inset-inline-start:-6px")}</div>'
            f'<div style="height:5px;background:#FE7101;border-radius:3px;margin:6px 0 10px;position:relative">{lab("شكل", "#FE7101", "top:-4px;inset-inline-end:0")}</div>'
            f'<div style="display:flex;gap:10px"><div style="position:relative;width:96px;height:70px;{box("#2B7DE0")}display:grid;place-items:center">{_svg(34, 26, "0 0 30 22", "<path d=\"M2 20l9-12 6 8 4-5 7 9z\" fill=\"none\" stroke=\"#706781\" stroke-width=\"2\"/>")}</div>'
            f'<div style="flex:1;display:flex;flex-direction:column;gap:7px;padding-top:6px"><div style="height:6px;background:#706781;border-radius:3px"></div><div style="height:6px;background:#706781;border-radius:3px;width:80%"></div><div style="height:6px;background:#706781;border-radius:3px;width:60%"></div></div></div>'
            f'<div style="position:absolute;bottom:12px;inset-inline-start:16px;display:flex;align-items:center;gap:8px"><span style="background:#6D2EC1;color:#fff;border-radius:999px;padding:2px 18px;font:800 18px Alexandria">زر</span>'
            f'<svg width="30" height="30" viewBox="0 0 24 24"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.5 7L12 17.5 5.7 21l1.5-7L2 9.3l7-.8z" fill="#FFBE21" stroke="#240F60" stroke-width="1.6" stroke-linejoin="round"/></svg>{lab("حركة", "#7B3FD1", "position:static")}</div></div>')
    return page
legend = ''.join(f'<div style="display:flex;align-items:center;gap:10px;font:700 20px/1.4 Alexandria;color:{INK}"><span style="width:30px;height:0;border-top:5px solid {c};border-radius:3px;flex:none;{extra}"></span>{t}</div>' for c, t, extra in [('#2B7DE0', 'خط أزرق حول الهيكل', ''), ('#FE7101', 'خط برتقالي تحت الشكل', '')]) + \
         f'<div style="display:flex;align-items:center;gap:10px;font:700 20px/1.4 Alexandria;color:{INK}"><svg width="30" height="30" viewBox="0 0 24 24" style="flex:none"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.5 7L12 17.5 5.7 21l1.5-7L2 9.3l7-.8z" fill="#FFBE21" stroke="#240F60" stroke-width="1.6" stroke-linejoin="round"/></svg>نجمة على كل شيء يتحرك أو يُضغط</div>'
off7 = panel(f'<div style="display:flex;align-items:center;gap:12px">{icon("home", ORG, 40)}{qtitle("نشاط بلا شاشة", 34)}</div>'
             f'<p style="margin:0;font:700 22px/1.8 Alexandria;color:{INK}">اطلب من أحد والديك أن يفتح معك صفحة موقع يستخدمه كل يوم. ثم ارسم الصفحة على ورقة، وعلّم عليها الهيكل والشكل والحركة.</p>'
             f'<div style="display:flex;align-items:center;gap:28px;justify-content:center;margin-top:2px">{sketch()}<div style="display:flex;flex-direction:column;gap:12px">{legend}</div></div>',
             right=P_RIGHT, left=P_LEFT, top=P_TOP, height=P_BOTTOM - P_TOP).replace('padding:30px 36px;', 'padding:22px 28px;').replace('gap:18px', 'gap:12px')
put(15, '7 — نشاط بلا شاشة: ارسم صفحة حقيقية', T + 'الشريحة 7', page2(topbar(7) + hp(off7, 'of') + at('salma_idea', 'سلمى', COL_CX, H_KID) + nextbtn(), False))

def sheet(t, rot): return '<div style="flex:1;background:#FFF9E6;border:3px solid #F2C94C;border-radius:14px;box-shadow:0 6px 0 #E0B73E;padding:34px 10px;text-align:center;transform:rotate(%sdeg);font:800 30px/1.5 %s;color:%s">%s</div>' % (rot, HEAD, INK, t)
off7 = panel('<div style="display:flex;align-items:center;gap:12px">%s%s</div>' % (icon('home', ORG, 40), qtitle('نشاط بلا شاشة', 34)) +
             '<p style="margin:0;font:700 24px/1.9 Alexandria;color:%s">العبوا «المتصفح والخادم»: يكتب الطفل طلباً على ورقة، ويمررها من خلف كرسي إلى أحد الوالدين (الخادم)، فيرد برسمة صفحة الحيوانات.</p>' % INK +
             '<div style="display:flex;gap:22px;margin:auto 0;padding:0 10px">%s%s</div>' % (sheet('«أريد صفحة الحيوانات»', -2), sheet('رسمة صفحة الحيوانات', 1.5)),
             right=P_RIGHT, left=P_LEFT, top=P_TOP, height=P_BOTTOM - P_TOP)
# ---- 8: closing
close71 = close55.replace('لعبتنا تعدّ النقاط!', 'نعرف الآن كيف تصل الصفحة إلى الشاشة!').replace('في الدرس القادم نجعل الأسهم والأزرار تتحكم في الأشياء.', 'في الدرس القادم نكتب أول صفحة لشاشات المكتبة!').replace('نجمة الدرس الخامس', 'نجمة الدرس الأول')
put(16, '8 — الختام', T + 'الشريحة 8', lib_page(topbar(8) + close71 + at('sawi_balloons', 'ساوي يحمل بالونات', COL_CX, H_SAWI) +
    bubble('ساوي', 'في الدرس القادم نكتب أول صفحة لشاشات المكتبة!', P_TOP, COL_RIGHT, COL_W, 160, '١ من ١', 24) + btns, True))
if __name__ == '__main__' and not globals().get('NOSAVE71'):
    for i, name, title, body, done in SLIDES: save('L71-%02d' % i, name, body)
    print('saved', len(SLIDES))
