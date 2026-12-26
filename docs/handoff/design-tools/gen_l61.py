NOSAVE6 = True
exec(open('/home/claude/tools/gen_l55.py', encoding='utf-8').read())
import json as _j
SLIDES.clear()
LESSON.update(num='⁦٦-١⁩', title='ما هو الخطأ البرمجي؟')
T = 'الدرس 6.1 — '
TOTAL = 6
for _k, _v in _j.load(open('/home/claude/tools/l2_blobs.json')).items():
    B[_k] = _v
    import os as _o
    for _d in ('characters', 'props', 'backgrounds'):
        _p = '/home/claude/tasawy-assets/%s/%s.webp' % (_d, _k)
        if _o.path.exists(_p): L[_k] = _p; break
ASPECT.update({'sawi_magnifier': 486 / 900, 'salma_cover_ears': 297 / 700, 'adam_cover_ears': 307 / 700, 'sawi_cover_ears': 391 / 640, 'sawi_oops': 492 / 1000, 'city_child_screen': 601 / 560})
HF = lambda w=390, **k: blk('event', 'عند الضغط على العلم الأخضر', hat=True, w=w, **k)
def scene_page(inner, lit=False):
    return ('<div dir="rtl" style="width:1280px;height:720px;position:relative;overflow:hidden;font-family:Alexandria,sans-serif;color:#262039;background:#3A4A6B">'
            '<img src="%s" alt="" style="position:absolute;inset:-12px;width:1304px;height:744px;object-fit:cover;filter:blur(0.8px)">%s</div>') % (u('bg_l2_clock_lit' if lit else 'bg_l2_clock_dark'), inner)
def pimg(key, left, top, h, extra=''):
    return '<img src="%s" alt="" style="position:absolute;left:%dpx;top:%dpx;height:%dpx;%s">' % (u(key), left, top, h, extra)
# ---- tower with hands drawn in code (so they can spin backwards)
def tower(left, top, h, hour=70, minute=-110, back=False, lit=False):
    k = h / 1100.0; cx, cy, r = left + 169 * k, top + 326 * k, 100 * k
    spin = '<animateTransform attributeName="transform" type="rotate" from="0" to="-360" dur="8s" repeatCount="indefinite" additive="sum"/>' if back else ''
    d = int(2 * r)
    svg = ('<svg width="%d" height="%d" style="position:absolute;left:%dpx;top:%dpx" viewBox="-50 -50 100 100" aria-hidden="true">'
           '<g transform="rotate(%d)"><rect x="-2.6" y="-27" width="5.2" height="27" rx="2.6" fill="#240F60"/></g>'
           '<g transform="rotate(%d)"><rect x="-2" y="-38" width="4" height="38" rx="2" fill="#240F60"/></g><circle r="4.5" fill="#FE7101"/></svg>') % (d, d, int(cx - r), int(cy - r), hour, minute)
    glow = ('<div style="position:absolute;left:%dpx;top:%dpx;width:%dpx;height:%dpx;border-radius:50%%;background:radial-gradient(rgba(255,214,90,.75),rgba(255,190,33,0) 68%%)"></div>' % (int(left - h * .45), int(top + h * .05), int(h * 1.25), int(h * 0.9))) if lit else ''
    return glow + pimg('prop_tower_lit' if lit else 'prop_tower_dark', int(left), int(top), int(h)) + svg
BELL = pimg('prop_bell', 440, 170, 92, 'transform:rotate(14deg)')
# ---- 1: story
put(1, '1 — قصة الافتتاح: الجرس لا يتوقف', T + 'الشريحة 1', scene_page(topbar(1) + tower(563, 104, 520) + BELL +
    at('adam_cover_ears', 'آدم يغطي أذنيه', 300, 350) + at('salma_cover_ears', 'سلمى تغطي أذنيها', 960, 350) + at('sawi_cover_ears', 'ساوي يغطي أذنيه', 1160, 320) +
    speech('سلمى', 'الجرس لا يتوقف! والعقارب تدور بالعكس!', 900, 330, '١ من ٢', 24, 96) + nextbtn()))
# ---- 2: Sawi's mistake
put(2, '2 — خطأ ساوي', T + 'الشريحة 2', scene_page(topbar(2) + tower(563, 104, 520, 30, 150) +
    at('adam', 'آدم', 300, 350) + at('salma', 'سلمى', 960, 350) + at('sawi_oops', 'ساوي يتفاجأ', 1160, 320) +
    speech('ساوي', 'غريب! هذا البرنامج عمل مرة أمس، إذن لا يمكن أن يكون فيه خطأ.', 1000, 400, '١ من ٣', 24, 96) + nextbtn()))
# ---- 3: explain, three error cards
def ecard(ic, t, col):
    return ('<div style="flex:1;background:#fff;border:3px solid %s;border-radius:22px;box-shadow:0 6px 0 %s;padding:18px 10px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px">'
            '<span style="width:60px;height:60px;border-radius:50%%;background:%s;display:grid;place-items:center">%s</span><b style="font:800 22px/1.6 %s;color:%s">%s</b></div>') % (col, col, col, ic, HEAD, INK, t)
cards3 = '<div style="display:flex;gap:18px;width:100%%">%s%s%s</div>' % (
    ecard(icon('arrow', '#fff', 34), 'يفعل شيئاً غير ما أردت', '#2B7DE0'), ecard(icon('x', '#fff', 34), 'لا يحدث شيء', '#7B3FD1'), ecard(icon('retry', '#fff', 34), 'لا يتوقف أبداً', '#E06A00'))
expect = '<div style="margin-top:26px;background:#FFF3CF;border:3px solid #F2C94C;border-radius:18px;padding:10px 26px;font:800 26px/1.6 %s;color:%s;text-align:center">أتوقع... لكن حدث...</div>' % (HEAD, INK)
put(3, '3 — الشرح: أنواع الأخطاء', T + 'الشريحة 3', page2(topbar(3) + cpanel_('<div style="display:flex;flex-direction:column;align-items:center;width:100%%">%s%s</div>' % (cards3, expect)) +
    at('sawi_point_editor', 'ساوي يشير إلى البطاقات', COL_CX, 285) +
    bubble('ساوي', 'الخطأ البرمجي يعني أن البرنامج لا يفعل ما أردناه. أول خطوة للمحقق: نقول «كنت أتوقع كذا، لكن حدث كذا».', P_TOP, COL_RIGHT, COL_W, 160, '١ من ٢', 18) + nextbtn(), False), False)
# ---- 4: quiz, what did I expect / what happened
def prog_box(want, got_icon, got_label):
    return ('<div style="display:flex;gap:14px;align-items:stretch;margin-bottom:10px">'
            '<div style="flex:1;background:#F8F6FC;border-radius:16px;padding:8px 14px"><span style="font:700 16px Alexandria;color:#706781">أراد المبرمج</span><p style="margin:0;font:800 21px/1.5 Alexandria;color:%s">%s</p></div>'
            '<div style="flex:1;background:#FFF3CF;border-radius:16px;padding:8px 14px;display:flex;align-items:center;gap:10px"><img src="%s" alt="" style="height:70px">%s<div><span style="font:700 16px Alexandria;color:#706781">وما حدث</span><p style="margin:0;font:800 21px/1.5 Alexandria;color:%s">%s</p></div></div></div>') % (INK, want, u('sawi'), got_icon, INK, got_label)
ARR_L = '<svg width="44" height="30" viewBox="0 0 44 30" aria-hidden="true"><path d="M40 15H8M16 5L6 15l10 10" fill="none" stroke="#E5534B" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
Q4 = qtitle('ماذا توقعت وماذا حدث؟ اختر نوع الخطأ', 28) + prog_box('أن يتحرك ساوي إلى اليمين', ARR_L, 'تحرك إلى اليسار')
L4 = ['يفعل شيئاً غير ما أردت', 'لا يحدث شيء', 'لا يتوقف أبداً']
cp4 = lambda inner: panel(inner, right=P_RIGHT, left=P_LEFT, top=P_TOP, height=480) + replay_btn(480)
def opts4(states): return ''.join(option(L4[i], states[i], l) for i, l in enumerate('١٢٣'))
put(4, '4 — اختبار: ماذا توقعت وماذا حدث؟', T + 'الشريحة 4', pg7(4, cp4(Q4 + opts4([None] * 3)) + quiz_sawi(), False), False)
put(5, '4ب — حاول مرة أخرى', T + 'الشريحة 4: حاول مرة أخرى', pg7(4, cp4(Q4 + opts4([None, 'no', None])) + plate('sawi_encourage', 'ساوي يشجّع') + colfb('no', 'جرّب مرة أخرى', 'ساوي تحرّك فعلاً، لكن إلى الجهة الأخرى.'), False), False)
put(6, '4ج — إجابة صحيحة', T + 'الشريحة 4: إجابة صحيحة', pg7(4, cp4(Q4 + opts4(['ok', None, None])) + at('sawi_celebrate', 'ساوي يحتفل', COL_CX, H_SAWI) + colfb('ok', 'إجابة صحيحة!', 'عين محقق حقيقي!'), True))
# ---- 5: quick quiz
def quiz_set(start, qn, question, labels, ok_i, bad_i, ok_t, no_t, ph=380):
    Q = qtitle(question, 30)
    cp = lambda inner: panel(inner, right=P_RIGHT, left=P_LEFT, top=P_TOP, height=ph) + replay_btn(ph)
    nl = len(labels)
    def opts(states): return ''.join(option(labels[i], states[i], l) for i, l in enumerate('١٢٣'[:nl]))
    none = [None] * nl; bad = list(none); bad[bad_i] = 'no'; good = list(none); good[ok_i] = 'ok'
    n = int(qn)
    put(start, '%s — اختبار سريع' % qn, T + 'الشريحة ' + qn, pg7(n, cp(Q + opts(none)) + quiz_sawi(), False), False)
    put(start + 1, '%sب — حاول مرة أخرى' % qn, T + 'حاول مرة أخرى', pg7(n, cp(Q + opts(bad)) + plate('sawi_encourage', 'ساوي يشجّع') + colfb('no', 'جرّب مرة أخرى', no_t), False), False)
    put(start + 2, '%sج — إجابة صحيحة' % qn, T + 'إجابة صحيحة', pg7(n, cp(Q + opts(good)) + at('sawi_celebrate', 'ساوي يحتفل', COL_CX, H_SAWI) + colfb('ok', 'إجابة صحيحة!', ok_t), True))
quiz_set(7, '5', 'هل وجود خطأ في برنامجك يعني أنك مبرمج سيئ؟', ['لا، الأخطاء جزء طبيعي من البرمجة', 'نعم'], 0, 1, 'صحيح! كل المبرمجين يخطئون، والماهر من يصلح.', 'لا أبداً! حتى ساوي يخطئ، وكل مبرمج في العالم يخطئ.', 300)
# ---- 6: closing (lesson closing)
close61 = close55.replace('لعبتنا تعدّ النقاط!', 'الآن نعرف كيف نصف الخطأ!').replace('في الدرس القادم نجعل الأسهم والأزرار تتحكم في الأشياء.', 'في الدرس القادم نتعلم كيف نجده بالضبط.').replace('نجمة الدرس الخامس', 'نجمة الدرس الأول')
put(10, '6 — الختام', T + 'الشريحة 6', gate_page(topbar(6) + close61 + at('sawi_balloons', 'ساوي يحمل بالونات', COL_CX, H_SAWI) +
    bubble('ساوي', 'الآن نعرف كيف نصف الخطأ. في الدرس القادم نتعلم كيف نجده بالضبط.', P_TOP, COL_RIGHT, COL_W, 160, '١ من ١', 20) + btns, True))
if __name__ == '__main__' and not globals().get('NOSAVE61'):
    for i, name, title, body, done in SLIDES: save('L61-%02d' % i, name, body)
    print('saved', len(SLIDES))
