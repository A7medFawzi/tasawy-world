import sys, json
OUTFILE = sys.argv[1]
LOCALPREV = len(sys.argv) > 2
sys.argv = [sys.argv[0], '/tmp']
exec(open('/home/claude/tools/gen_l11_v4.py', encoding='utf-8').read().split("S = {}")[0])
LOCAL = False

Q_WORDS = 'تضغط زرّ التشغيل في الغسّالة. ماذا يكون الضغط على الزرّ؟'.split(' ')
OPTS = [('مُدخَل', '١'), ('مُعالَجة', '٢'), ('مُخرَج', '٣')]
CORRECT = 0
FB = {
    'no': ('جرّب مرة أخرى', ['المُعالَجة', 'تحدث', 'داخل', 'الغسّالة', 'بعد', 'أن', 'تضغط.', 'أمّا', 'الضغط', 'نفسه', 'فهو', 'أمر', 'تعطيه', 'لها.'],
           ['المُخرَج', 'هو', 'النتيجة،', 'مثل', 'دوران', 'الغسّالة.', 'أمّا', 'الضغط', 'على', 'الزرّ', 'فهو', 'أمر', 'منك.']),
    'ok': ('إجابة صحيحة!', ['الضغط', 'على', 'الزرّ', 'مُدخَل:', 'أنت', 'تعطي', 'الغسّالة', 'أمرًا.']),
}
SRC = {k: '/_blob/' + B[k] for k in ['sawi_curious', 'sawi_encourage', 'sawi_happy']}

PANEL_INNER_W = 1280 - P_RIGHT - P_LEFT

def opt_btn(k):
    return ('<button onClick="{{ pick%d }}" style="{{ o%d.style }}">'
            '<span style="{{ o%d.badge }}">{{ o%d.mark }}</span>'
            '<span style="font:800 28px Alexandria,sans-serif">%s</span></button>') % (k, k, k, k, OPTS[k][0])

confetti = ''.join(
    '<span style="position:absolute;left:50%%;top:50%%;width:12px;height:12px;border-radius:%s;background:%s;{{ confetti%d }}"></span>' % (
        '50%' if i % 2 else '3px', [GOLD, PUR, ORG, '#16A36F'][i % 4], i) for i in range(14))

phase_labels = ['الخلفية', 'دخول ساوي', 'ساوي يقرأ السؤال', 'ظهور الاختيارات', 'الطفل يجيب', 'التالي يتفعّل']
caption = ('<div style="position:absolute;bottom:34px;left:210px;right:340px;display:flex;flex-direction:column;align-items:center;gap:8px">'
           '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:6px">%s</div>'
           '<button onClick="{{ replay }}" style="background:#fff;border:2px solid %s;border-radius:999px;padding:6px 16px;font:800 14px Alexandria,sans-serif;color:%s;cursor:pointer;display:flex;align-items:center;gap:6px">%sإعادة العرض</button></div>') % (
    ''.join('<span style="{{ ph%d }}">%s</span>' % (i, t) for i, t in enumerate(phase_labels)), BORDER, PUR, icon('retry', PUR, 16))

body = ('<div dir="rtl" style="width:1280px;height:720px;position:relative;overflow:hidden;font-family:Alexandria,sans-serif;color:#262039;background:#F8F6FC">'
        '<img src="%s" alt="" style="position:absolute;inset:-12px;width:1304px;height:744px;object-fit:cover;filter:blur(7px)">'
        '<div style="position:absolute;inset:0;background:rgba(248,246,252,.55)"></div>'
        '<div style="{{ topStyle }}">%s</div>'
        # Sawi plate
        '<div style="position:absolute;right:%dpx;bottom:%dpx;width:260px;height:260px;border-radius:50%%;background:#EDE6F9;border:6px solid #fff;'
        'box-shadow:0 8px 0 %s,0 18px 36px rgba(36,15,96,.14);overflow:hidden;display:flex;align-items:flex-end;justify-content:center;{{ sawiStyle }}">'
        '<img src="{{ sawiSrc }}" alt="ساوي" style="height:238px;margin-bottom:-6px;{{ sawiTalk }}"></div>'
        # question bubble
        '<div style="position:absolute;top:%dpx;right:%dpx;width:%dpx;box-sizing:border-box;background:#fff;border-radius:30px;padding:20px 24px 30px;'
        'box-shadow:0 6px 0 %s,0 18px 40px rgba(36,15,96,.12);{{ bubbleStyle }}">'
        '<div style="display:flex;align-items:center;gap:10px;margin-bottom:6px"><span style="width:10px;height:10px;border-radius:50%%;background:%s"></span>'
        '<b style="font-weight:800;color:%s;font-size:19px">ساوي</b></div>'
        '<p style="margin:0;font-size:24px;line-height:1.85;font-weight:700"><sc-for list="{{ words }}" as="w" hint-placeholder-count="%d"><span style="{{ w.style }}">{{ w.t }} </span></sc-for></p>'
        '<svg width="40" height="24" viewBox="0 0 40 24" aria-hidden="true" style="position:absolute;bottom:-22px;right:156px"><path d="M0 0H40L14 24Z" fill="#fff"></path></svg></div>'
        # feedback card
        '<div style="position:absolute;top:%dpx;right:%dpx;width:%dpx;box-sizing:border-box;border-radius:26px;padding:16px 20px;{{ fbStyle }}">'
        '<div style="display:flex;align-items:center;gap:10px;margin-bottom:6px"><span style="width:38px;height:38px;border-radius:50%%;display:grid;place-items:center;{{ fbDot }}">'
        '<span style="{{ fbOkIc }}">%s</span><span style="{{ fbNoIc }}">%s</span></span><b style="font:800 22px %s;{{ fbColor }}">{{ fbTitle }}</b></div>'
        '<p style="margin:0;font:700 19px/1.65 Alexandria,sans-serif"><sc-for list="{{ fbWords }}" as="w" hint-placeholder-count="12"><span style="{{ w.style }}">{{ w.t }} </span></sc-for></p></div>'
        # panel
        '<div style="position:absolute;top:%dpx;right:%dpx;left:%dpx;height:390px;box-sizing:border-box;background:#fff;border-radius:32px;padding:30px 34px;'
        'box-shadow:0 8px 0 %s,0 24px 50px rgba(36,15,96,.12);display:flex;flex-direction:column;gap:16px;{{ panelStyle }}">'
        '<h2 style="margin:0 0 6px;font-family:%s;font-weight:800;font-size:30px;line-height:1.6;color:%s;{{ titleStyle }}">تضغط زرّ التشغيل في الغسّالة. ماذا يكون الضغط على الزرّ؟</h2>'
        '%s%s%s'
        '<div style="position:absolute;left:0;top:0;width:0;height:0;{{ confettiAt }}">%s</div></div>'
        # next
        '<button onClick="{{ next }}" style="position:absolute;bottom:30px;left:34px;border:0;border-radius:999px;padding:16px 30px 16px 22px;'
        'font:800 24px Alexandria,sans-serif;display:flex;align-items:center;gap:12px;{{ nextStyle }}">التالي%s</button>'
        '%s</div>') % (
    u('bg_street'), topbar(7),
    1280 - COL_CX - 130, FEET, BORDER,
    P_TOP, COL_RIGHT, COL_W, BORDER, ORG, PUR, len(Q_WORDS),
    P_TOP, COL_RIGHT, COL_W, icon('check', '#fff', 22), icon('retry', '#fff', 22), HEAD,
    P_TOP, P_RIGHT, P_LEFT, BORDER, HEAD, INK, opt_btn(0), opt_btn(1), opt_btn(2), confetti,
    icon('next', '#fff', 28), caption)

logic = '''class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.q = %(q)s; this.fb = %(fb)s; this.src = %(src)s; this.letters = %(letters)s; this.correct = %(correct)d;
    this.state = this.fresh();
  }
  fresh() { return { ph: 0, wi: -1, opts: 0, picked: [null, null, null], fb: null, fi: -1, shake: -1, done: false, nextPulse: false }; }
  componentDidMount() { this.run(); }
  componentWillUnmount() { this.clear(); }
  clear() { (this.timers || []).forEach(clearTimeout); clearInterval(this.iv); clearInterval(this.fiv); this.timers = []; }
  at(ms, fn) { this.timers.push(setTimeout(fn, ms)); }
  run() {
    this.clear(); this.setState(this.fresh());
    this.at(300, () => this.setState({ ph: 1 }));
    this.at(900, () => { this.setState({ ph: 2, wi: 0 }); this.speak(); });
  }
  speak() {
    clearInterval(this.iv);
    this.iv = setInterval(() => {
      const n = this.state.wi + 1;
      if (n >= this.q.length) { clearInterval(this.iv); this.setState({ wi: this.q.length }); this.showOptions(); return; }
      this.setState({ wi: n });
    }, 430);
  }
  showOptions() {
    this.at(300, () => this.setState({ ph: 3 }));
    [0, 1, 2].forEach(k => this.at(650 + k * 160, () => this.setState({ opts: k + 1 })));
    this.at(650 + 3 * 160 + 200, () => this.setState({ ph: 4 }));
  }
  pick(k) {
    if (this.state.ph < 4 || this.state.done || this.state.picked[k]) return;
    const picked = this.state.picked.slice();
    const ok = k === this.correct;
    picked[k] = ok ? 'ok' : 'no';
    picked.forEach((p, i) => { if (p === 'no' && i !== k) picked[i] = 'dim'; });
    clearInterval(this.fiv);
    const words = ok ? this.fb.ok[1] : (k === 1 ? this.fb.no[1] : this.fb.no[2]);
    this.setState({ picked, fb: { ok, words }, fi: 0, shake: ok ? -1 : k + (this.state.shake >= 10 ? 0 : 10), done: ok });
    this.fiv = setInterval(() => {
      const n = this.state.fi + 1;
      if (n >= words.length) { clearInterval(this.fiv); this.setState({ fi: words.length }); if (ok) this.setState({ ph: 5, nextPulse: true }); return; }
      this.setState({ fi: n });
    }, 330);
  }
  wordsStyle(list, i) {
    return list.map((t, k) => ({ t, style: k === i ? 'background:#FFBE21;border-radius:8px;padding:0 3px;color:#240F60' : (k < i ? 'color:inherit' : 'color:#A69FBA') }));
  }
  renderVals() {
    const s = this.state, E = 'transition:opacity .35s ease,transform .45s cubic-bezier(.2,1.2,.4,1);';
    const show = (on, from) => E + (on ? 'opacity:1;transform:none;' : 'opacity:0;transform:' + (from || 'translateY(16px)') + ';pointer-events:none;');
    const talking = (s.ph === 2 && s.wi < this.q.length) || (s.fb && s.fi < s.fb.words.length);
    const v = {
      topStyle: show(true),
      sawiStyle: show(s.ph >= 1, 'translateY(60px) scale(.9)'),
      sawiSrc: s.fb ? (s.fb.ok ? this.src.sawi_happy : this.src.sawi_encourage) : this.src.sawi_curious,
      sawiTalk: talking ? 'animation:talk .6s ease-in-out infinite;transform-origin:bottom center' : 'animation:idle 3s ease-in-out infinite;transform-origin:bottom center',
      bubbleStyle: show(s.ph >= 2 && !s.fb, 'translateY(10px) scale(.92)'),
      words: this.wordsStyle(this.q, s.ph >= 2 ? s.wi : -1),
      panelStyle: show(s.ph >= 3, 'translateX(-24px)'),
      titleStyle: '',
      replay: () => this.run(),
      next: () => { if (s.done) this.run(); },
      nextStyle: s.done ? 'background:#6D2EC1;color:#fff;box-shadow:0 6px 0 #240F60;cursor:pointer;' + (s.nextPulse ? 'animation:pulse 1.4s ease-in-out infinite;' : '')
                        : 'background:#D9D3E4;color:#fff;box-shadow:0 6px 0 #C2BAD1;cursor:not-allowed;',
    };
    [0, 1, 2].forEach(k => {
      const p = s.picked[k], on = s.opts > k;
      let bg = '#fff', bd = '#DCD1EE', tx = '#262039', bbg = '#EDE6F9', bc = '#6D2EC1', mark = this.letters[k], extra = '';
      if (p === 'ok') { bg = '#E6F7EF'; bd = '#16A36F'; tx = '#0E7A55'; bbg = '#16A36F'; bc = '#fff'; mark = '✓'; extra = 'animation:popin .4s ease both;'; }
      if (p === 'no') { bg = '#FDECEC'; bd = '#E5534B'; tx = '#B3261E'; bbg = '#E5534B'; bc = '#fff'; mark = '↻'; extra = 'animation:' + (s.shake >= 10 ? 'shakeA' : 'shakeB') + ' .45s ease both;'; }
      if (p === 'dim') { extra = 'opacity:.5;cursor:default;'; }
      v['o' + k] = {
        style: 'display:flex;align-items:center;gap:14px;width:100%%;box-sizing:border-box;border-radius:22px;padding:12px 18px;cursor:pointer;text-align:right;'
             + 'background:' + bg + ';border:3px solid ' + bd + ';color:' + tx + ';box-shadow:0 5px 0 ' + bd + ';' + show(on, 'translateY(14px)') + extra,
        badge: 'width:42px;height:42px;border-radius:50%%;flex:none;display:grid;place-items:center;font:800 20px Alexandria,sans-serif;background:' + bbg + ';color:' + bc,
        mark
      };
      v['pick' + k] = () => this.pick(k);
    });
    const fb = s.fb;
    v.fbStyle = show(!!fb, 'translateY(10px) scale(.95)') + (fb ? (fb.ok ? 'background:#E6F7EF;border:3px solid #16A36F;box-shadow:0 5px 0 #16A36F;color:#0E7A55' : 'background:#FDECEC;border:3px solid #E5534B;box-shadow:0 5px 0 #E5534B;color:#B3261E') : '');
    v.fbDot = fb ? (fb.ok ? 'background:#16A36F' : 'background:#E5534B') : '';
    v.fbOkIc = fb && fb.ok ? 'display:block' : 'display:none';
    v.fbNoIc = fb && !fb.ok ? 'display:block' : 'display:none';
    v.fbColor = fb ? (fb.ok ? 'color:#0E7A55' : 'color:#B3261E') : '';
    v.fbTitle = fb ? (fb.ok ? this.fb.ok[0] : this.fb.no[0]) : '';
    v.fbWords = fb ? this.wordsStyle(fb.words, s.fi).map(w => ({ t: w.t, style: w.style.replace('color:#A69FBA', 'opacity:.45') })) : [];
    v.confettiAt = 'left:calc(100%% - 120px);top:' + (140 + 92 * this.correct) + 'px;';
    for (let i = 0; i < 14; i++) {
      const a = i / 14 * Math.PI * 2, d = 90 + (i %% 3) * 30;
      v['confetti' + i] = s.done ? '--dx:' + Math.round(Math.cos(a) * d) + 'px;--dy:' + Math.round(Math.sin(a) * d) + 'px;animation:burst .9s ease-out ' + (i %% 4) * 40 + 'ms both;' : 'display:none;';
    }
    const cur = s.done ? 5 : (s.ph >= 4 ? 4 : s.ph);
    for (let i = 0; i < 6; i++) v['ph' + i] = 'border-radius:999px;padding:5px 12px;font:700 13px Alexandria,sans-serif;transition:all .3s;'
      + (i === cur ? 'background:#6D2EC1;color:#fff' : (i < cur ? 'background:#EDE6F9;color:#6D2EC1' : 'background:rgba(255,255,255,.85);color:#9A92AB'));
    return v;
  }
}''' % dict(q=json.dumps(Q_WORDS, ensure_ascii=False), fb=json.dumps(FB, ensure_ascii=False), src=json.dumps(SRC),
            letters=json.dumps([o[1] for o in OPTS], ensure_ascii=False), correct=CORRECT)

css = ("@keyframes idle{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}\n"
       "@keyframes talk{0%,100%{transform:translateY(0) rotate(0)}30%{transform:translateY(-6px) rotate(-1deg)}60%{transform:translateY(-2px) rotate(1deg)}}\n"
       "@keyframes popin{0%{transform:scale(1)}40%{transform:scale(1.04)}100%{transform:scale(1)}}\n"
       "@keyframes shakeA{0%,100%{transform:translateX(0)}20%{transform:translateX(-8px)}40%{transform:translateX(8px)}60%{transform:translateX(-5px)}80%{transform:translateX(5px)}}\n"
       "@keyframes shakeB{0%,100%{transform:translateX(0)}20%{transform:translateX(-8px)}40%{transform:translateX(8px)}60%{transform:translateX(-5px)}80%{transform:translateX(5px)}}\n"
       "@keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}\n"
       "@keyframes burst{0%{opacity:1;transform:translate(0,0) scale(.6)}100%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(1)}}\n"
       "@media (prefers-reduced-motion: reduce){*{animation:none!important;transition:none!important}}\n")
html = page('عرض تسلسل الظهور: سؤال الغسّالة', body)
html = html.replace('body{margin:0}', css + 'body{margin:0}')
html = html.replace('''class Component extends DCLogic {
renderVals() { return {}; }
}''', logic)
open(OUTFILE, 'w', encoding='utf-8').write(html)
print('ok')
