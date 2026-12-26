import sys, json
exec(open('/home/claude/tools/gen_common.py', encoding='utf-8').read())
ASPECT['sawi_celebrate'] = 373 / 495

OPTS = [('مُدخَل', '١'), ('مُعالَجة', '٢'), ('مُخرَج', '٣')]
CORRECT = 0

def optbtn(i, label, letter):
    conf = ('<span style="position:absolute;left:50%;top:50%;width:0;height:0;pointer-events:none">'
            '<sc-for list="{{ confetti }}" as="c" hint-placeholder-count="0"><i style="{{ c.style }}"></i></sc-for></span>') if i == CORRECT else ''
    return ('<button onClick="{{ pick%d }}" style="{{ o%d.btn }}">'
            '<span style="{{ o%d.letter }}">%s</span>'
            '<span style="{{ o%d.ok }}">%s</span>'
            '<span style="{{ o%d.no }}">%s</span>'
            '<span>%s</span>%s</button>') % (i, i, i, letter, i, icon('check', '#fff', 24), i, icon('retry', '#fff', 24), label, conf)

okcard = ('<div style="position:absolute;top:%dpx;right:%dpx;width:%dpx;box-sizing:border-box;background:#E6F7EF;border:3px solid #16A36F;border-radius:26px;padding:16px 20px;box-shadow:0 5px 0 #16A36F;animation:pop .4s cubic-bezier(.2,1.4,.4,1) both">'
          '<div style="display:flex;align-items:center;gap:10px;margin-bottom:6px"><span style="width:38px;height:38px;border-radius:50%%;background:#16A36F;display:grid;place-items:center">%s</span><b style="font:800 22px %s;color:#0E7A55">إجابة صحيحة!</b></div>'
          '<p style="margin:0;font:700 19px/1.65 Alexandria,sans-serif;color:#0E7A55">الضغط على الزرّ مُدخَل: أنت تعطي الغسّالة أمرًا.</p></div>') % (P_TOP, COL_RIGHT, COL_W, icon('check', '#fff', 22), HEAD)
nocard = ('<div style="position:absolute;top:%dpx;right:%dpx;width:%dpx;box-sizing:border-box;background:#FDECEC;border:3px solid #E5534B;border-radius:26px;padding:16px 20px;box-shadow:0 5px 0 #E5534B;animation:pop .4s cubic-bezier(.2,1.4,.4,1) both">'
          '<div style="display:flex;align-items:center;gap:10px;margin-bottom:6px"><span style="width:38px;height:38px;border-radius:50%%;background:#E5534B;display:grid;place-items:center">%s</span><b style="font:800 22px %s;color:#B3261E">جرّب مرة أخرى</b></div>'
          '<p style="margin:0;font:700 19px/1.65 Alexandria,sans-serif;color:#B3261E">فكّر: هل أنت تعطي الغسّالة أمرًا، أم هي التي تعطيك نتيجة؟</p></div>') % (P_TOP, COL_RIGHT, COL_W, icon('retry', '#fff', 22), HEAD)
askcard = colbubble('ساوي', 'اختر الإجابة، وجرّب الصحيحة والخاطئة!', size=22)

sawi_c = ASPECT['sawi_celebrate'] * H_SAWI
celebrate = ('<div style="{{ celebAnim }}">' + colchar('sawi_celebrate', 'ساوي يحتفل', H_SAWI) + '</div>')

big = ('<div style="{{ bigShow }}">'
       '<div style="position:absolute;inset:0;background:rgba(36,15,96,.28);animation:fade .3s both"></div>'
       '<div style="position:absolute;inset:0;overflow:hidden;pointer-events:none"><sc-for list="{{ rain }}" as="r" hint-placeholder-count="0"><i style="{{ r.style }}"></i></sc-for></div>'
       '<div style="position:absolute;top:170px;left:50%%;width:520px;margin-left:-260px;box-sizing:border-box;background:#fff;border-radius:34px;padding:34px 30px;text-align:center;'
       'box-shadow:0 8px 0 %s,0 30px 60px rgba(36,15,96,.25);animation:pop .5s cubic-bezier(.2,1.4,.4,1) both">'
       '<div style="width:120px;height:120px;margin:0 auto 10px;border-radius:50%%;background:#FFF3CF;display:grid;place-items:center;animation:spin 1s cubic-bezier(.2,1.3,.4,1) both">'
       '<svg width="78" height="78" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z" fill="%s" stroke="#E09A00" stroke-width="1" stroke-linejoin="round"></path></svg></div>'
       '<h2 style="margin:0;font:800 40px/1.5 %s;color:%s">أحسنت يا مستكشف!</h2>'
       '<p style="margin:4px 0 0;font:700 20px/1.6 Alexandria,sans-serif;color:%s">نجمة جديدة تطير إلى الخريطة</p></div></div>') % (BORDER, GOLD, HEAD, INK, MUTED)

pill = 'background:#fff;color:%s;border:3px solid %s;border-radius:999px;padding:10px 18px;font:700 17px Alexandria,sans-serif;display:flex;align-items:center;gap:8px;box-shadow:0 4px 0 %s;cursor:pointer' % (INK, BORDER, BORDER)
controls = ('<div style="position:absolute;bottom:34px;left:250px;display:flex;gap:12px">'
            '<button onClick="{{ toggleSound }}" style="%s">%s<span>{{ soundLabel }}</span></button>'
            '<button onClick="{{ lessonEnd }}" style="%s">%sاحتفال آخر الدرس</button>'
            '<button onClick="{{ reset }}" style="%s">%sإعادة</button></div>') % (
    pill, icon('speaker', INK, 20), pill, icon('star', ORG, 20), pill, icon('retry', INK, 20))

body = stage(
    topbar(7) +
    cpanel(qtitle('تضغط زرّ التشغيل في الغسّالة. ماذا يكون الضغط على الزرّ؟', 30) +
           ''.join(optbtn(i, l, t) for i, (l, t) in enumerate(OPTS)), height=420) +
    '<div style="{{ showAsk }}">' + askcard + plate('sawi_curious', 'ساوي يسأل') + '</div>' +
    '<div style="{{ showOk }}">' + okcard + celebrate + '</div>' +
    '<div style="{{ showNo }}">' + nocard + plate('sawi_encourage', 'ساوي يشجّع') + '</div>' +
    controls + nextbtn() + big, 'bg_street', 7, True)

html = page('تجربة: الصوت والاحتفال', body)
css = ("@keyframes pop{0%{opacity:0;transform:scale(.85) translateY(10px)}100%{opacity:1;transform:none}}\n"
       "@keyframes fade{from{opacity:0}to{opacity:1}}\n"
       "@keyframes shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-8px)}40%{transform:translateX(7px)}60%{transform:translateX(-5px)}80%{transform:translateX(3px)}}\n"
       "@keyframes okpop{0%{transform:scale(1)}40%{transform:scale(1.04)}100%{transform:scale(1)}}\n"
       "@keyframes hop{0%,100%{transform:translateY(0)}30%{transform:translateY(-22px)}55%{transform:translateY(0)}75%{transform:translateY(-8px)}}\n"
       "@keyframes burst{0%{transform:translate(0,0) rotate(0) scale(.4);opacity:1}55%{transform:translate(var(--dx),var(--dy)) rotate(var(--r)) scale(1);opacity:1}100%{transform:translate(var(--dx2),var(--dy2)) rotate(var(--r2)) scale(1);opacity:0}}\n"
       "@keyframes fall{0%{transform:translateY(-40px) rotate(0);opacity:1}85%{opacity:1}100%{transform:translateY(780px) rotate(var(--r));opacity:0}}\n"
       "@keyframes spin{0%{transform:scale(0) rotate(-180deg)}100%{transform:scale(1) rotate(0)}}\n"
       "@media (prefers-reduced-motion: reduce){*{animation:none!important;transition:none!important}}\n")
html = html.replace('body{margin:0}', css + 'body{margin:0}')

BTN = 'position:relative;display:flex;align-items:center;gap:14px;width:100%;box-sizing:border-box;border:3px solid BD;background:BG;border-radius:22px;padding:12px 18px;box-shadow:0 5px 0 BD;font:700 25px/1.6 Alexandria,sans-serif;color:TX;text-align:right;cursor:pointer;ANIM'
BADGE = 'width:42px;height:42px;border-radius:50%;display:grid;place-items:center;flex:none;'
logic = '''class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { picked: -1, result: null, shakeKey: 0, confetti: [], rain: [], big: false, sound: true };
  }
  componentWillUnmount() { clearTimeout(this.t1); clearTimeout(this.t2); clearTimeout(this.t3); }
  reduced() { try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } }
  ctx() {
    if (!this.state.sound) return null;
    try {
      if (!this.ac) this.ac = new (window.AudioContext || window.webkitAudioContext)();
      if (this.ac.state === 'suspended') this.ac.resume();
      return this.ac;
    } catch (e) { return null; }
  }
  tone(ac, f, t0, dur, type, vol) {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(ac.destination); o.start(t0); o.stop(t0 + dur + 0.05);
  }
  tap() { const ac = this.ctx(); if (ac) this.tone(ac, 660, ac.currentTime, 0.06, 'sine', 0.04); }
  chime() {
    const ac = this.ctx(); if (!ac) return; const t = ac.currentTime;
    [[1046.5, 0], [1318.5, 0.09], [1568, 0.18]].forEach(([f, d]) => { this.tone(ac, f, t + d, 0.45, 'sine', 0.12); this.tone(ac, f * 2, t + d, 0.25, 'sine', 0.025); });
  }
  melody() {
    const ac = this.ctx(); if (!ac) return; const t = ac.currentTime;
    [[523.25, 0], [659.25, 0.13], [783.99, 0.26], [1046.5, 0.39], [783.99, 0.6], [1046.5, 0.74]].forEach(([f, d], k) => {
      this.tone(ac, f, t + d, k === 5 ? 0.9 : 0.3, 'triangle', 0.13); this.tone(ac, f * 2, t + d, 0.2, 'sine', 0.03);
    });
  }
  pieces(n, kind) {
    const cols = ['#FFBE21', '#FE7101', '#16A36F', '#6D2EC1', '#2BB3A3', '#F27BA8'];
    const out = [];
    for (let k = 0; k < n; k++) {
      const c = cols[k % cols.length], w = 8 + Math.round(Math.random() * 6), h = Math.random() < 0.5 ? w : Math.round(w * 0.45);
      const rad = Math.random() < 0.35 ? '50%' : '2px';
      if (kind === 'burst') {
        const a = Math.random() * Math.PI * 2, d = 90 + Math.random() * 170;
        const dx = Math.round(Math.cos(a) * d), dy = Math.round(Math.sin(a) * d * 0.7 - 60);
        out.push({ id: 'b' + Date.now() + k, style: `position:absolute;left:0;top:0;width:${w}px;height:${h}px;background:${c};border-radius:${rad};--dx:${dx}px;--dy:${dy}px;--dx2:${Math.round(dx * 1.15)}px;--dy2:${dy + 120}px;--r:${Math.round(Math.random() * 360)}deg;--r2:${Math.round(Math.random() * 720)}deg;animation:burst ${(0.9 + Math.random() * 0.4).toFixed(2)}s cubic-bezier(.15,.7,.4,1) both` });
      } else {
        out.push({ id: 'r' + Date.now() + k, style: `position:absolute;top:-20px;left:${(Math.random() * 100).toFixed(1)}%;width:${w + 2}px;height:${h + 2}px;background:${c};border-radius:${rad};--r:${Math.round(360 + Math.random() * 720)}deg;animation:fall ${(1.6 + Math.random() * 1.2).toFixed(2)}s linear ${(Math.random() * 0.6).toFixed(2)}s both` });
      }
    }
    return out;
  }
  pick(i) {
    if (this.state.result === 'ok') return;
    if (i === __CORRECT__) {
      this.chime();
      this.setState({ picked: i, result: 'ok', confetti: this.reduced() ? [] : this.pieces(28, 'burst') });
      clearTimeout(this.t1); this.t1 = setTimeout(() => this.setState({ confetti: [] }), 1600);
    } else {
      this.tap();
      this.setState({ picked: i, result: 'no', shakeKey: this.state.shakeKey + 1 });
    }
  }
  renderVals() {
    const s = this.state;
    const btn = __BTN__, badge = __BADGE__;
    const opt = (i) => {
      let bg = '#fff', bd = '#DCD1EE', tx = '#240F60', anim = '', st = 'idle';
      if (s.picked === i && s.result === 'ok') { bg = '#E6F7EF'; bd = '#16A36F'; tx = '#0E7A55'; anim = 'animation:okpop .4s ease both'; st = 'ok'; }
      else if (s.picked === i && s.result === 'no') { bg = '#FDECEC'; bd = '#E5534B'; tx = '#B3261E'; anim = 'animation:shake' + (s.shakeKey % 2) + ' .45s ease both'; st = 'no'; }
      const hide = 'display:none';
      return {
        btn: btn.replace(/BD/g, bd).replace('BG', bg).replace('TX', tx).replace('ANIM', anim),
        letter: st === 'idle' ? badge + 'background:#EDE6F9;color:#6D2EC1;font:800 20px Alexandria,sans-serif' : hide,
        ok: st === 'ok' ? badge + 'background:#16A36F' : hide,
        no: st === 'no' ? badge + 'background:#E5534B' : hide,
      };
    };
    return {
      o0: opt(0), o1: opt(1), o2: opt(2),
      pick0: () => this.pick(0), pick1: () => this.pick(1), pick2: () => this.pick(2),
      confetti: s.confetti, rain: s.rain,
      showAsk: s.result === null ? '' : 'display:none',
      showOk: s.result === 'ok' ? '' : 'display:none',
      showNo: s.result === 'no' ? '' : 'display:none',
      celebAnim: 'position:absolute;inset:0;pointer-events:none;' + (s.result === 'ok' ? 'animation:hop .9s ease both' : ''),
      bigShow: s.big ? '' : 'display:none',
      soundLabel: s.sound ? 'الصوت: شغّال' : 'الصوت: مقفول',
      toggleSound: () => this.setState({ sound: !s.sound }),
      lessonEnd: () => {
        this.melody();
        this.setState({ big: true, rain: this.reduced() ? [] : this.pieces(70, 'rain') });
        clearTimeout(this.t2); this.t2 = setTimeout(() => this.setState({ big: false, rain: [] }), 3200);
      },
      reset: () => { clearTimeout(this.t1); clearTimeout(this.t2); this.setState({ picked: -1, result: null, confetti: [], rain: [], big: false }); },
    };
  }
}'''.replace('__CORRECT__', str(CORRECT)).replace('__BTN__', json.dumps(BTN)).replace('__BADGE__', json.dumps(BADGE))
# two identical shake keyframes so a second wrong click on the same option replays the shake
html = html.replace('@keyframes shake{', '@keyframes shake0{').replace('@media (prefers', css.split('\n')[2].replace('shake{', 'shake1{') + '\n@media (prefers', 1)
html = html.replace('''class Component extends DCLogic {
renderVals() { return {}; }
}''', logic)
html = html.replace('"$preview":{"width":1280,"height":720}}', '"$preview":{"width":1280,"height":720}}')
open(sys.argv[1], 'w', encoding='utf-8').write(html)
print('ok')
