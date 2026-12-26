import sys
exec(open('/home/claude/tools/gen_l11_v4.py', encoding='utf-8').read().split("S = {}")[0])
LOCAL=False
words = 'مرحبًا! أنا ساوي، روبوت جديد في حيّ المستكشفين.'.split(' ')
wordhtml = ''.join('<sc-for list="{{ words }}" as="w" hint-placeholder-count="%d"><span style="{{ w.style }}">{{ w.t }} </span></sc-for>' % len(words) for _ in [0])
bub = ('<div style="position:absolute;top:96px;right:24px;width:480px;box-sizing:border-box;background:#fff;border-radius:30px;padding:20px 26px 30px;'
       'box-shadow:0 6px 0 %s,0 18px 40px rgba(36,15,96,.12);animation:pop .45s cubic-bezier(.2,1.4,.4,1) both">'
       '<div style="display:flex;align-items:center;gap:10px;margin-bottom:6px"><span style="width:10px;height:10px;border-radius:50%%;background:%s"></span>'
       '<b style="font-weight:800;color:%s;font-size:19px">ساوي</b><span style="margin-right:auto;background:#F8F6FC;border-radius:999px;padding:4px 12px;font-size:14px;color:%s;font-weight:500">١ من ٥</span></div>'
       '<p style="margin:0;font-size:28px;line-height:1.85;font-weight:700;color:%s">%s</p>'
       '<svg width="40" height="24" viewBox="0 0 40 24" aria-hidden="true" style="position:absolute;bottom:-22px;right:116px"><path d="M0 0H40L14 24Z" fill="#fff"></path></svg>'
       '<button onClick="{{ replay }}" style="position:absolute;bottom:-18px;left:24px;background:%s;color:%s;border:0;border-radius:999px;padding:8px 16px 8px 14px;font:700 16px Alexandria,sans-serif;display:flex;gap:8px;align-items:center;box-shadow:0 4px 0 #c45700;cursor:pointer">%sاسمع مرة أخرى</button></div>'
       ) % (BORDER, ORG, PUR, MUTED, INK, wordhtml, ORG, INK, icon('speaker', INK, 20))
def animchar(key, alt, right, bottom, h, anim):
    return ('<div style="position:absolute;right:%dpx;bottom:%dpx;height:%dpx;%s"><img src="%s" alt="%s" style="height:%dpx;filter:drop-shadow(0 10px 14px rgba(36,15,96,.18))"></div>') % (right, bottom, h, anim, u(key), alt, h)
body = stage(
    shadow(1120, 660, 100) + shadow(680, 666, 120) + shadow(430, 666, 90) +
    '<div style="position:absolute;left:84px;top:370px;width:192px;height:56px;display:flex;align-items:center;justify-content:center;font:800 24px/1.3 %s;color:%s;white-space:nowrap">حيّ المستكشفين</div>' % (HEAD, INK) +
    animchar('sawi', 'ساوي يلوّح', 44, 62, 340, '{{ sawiAnim }}') +
    animchar('salma', 'سلمى ترحّب', 459, 56, 400, 'animation:idle 3.2s ease-in-out infinite;transform-origin:bottom center') +
    animchar('adam', 'آدم يلوّح', 751, 56, 410, 'animation:idle 3.6s ease-in-out .8s infinite;transform-origin:bottom center') +
    topbar(1) + bub +
    '<div style="position:absolute;bottom:40px;right:40px;background:rgba(255,255,255,.92);border-radius:16px;padding:10px 16px;font:500 15px/1.6 Alexandria,sans-serif;color:%s;max-width:520px">عرض تجريبي: الكلمة تنوّر مع الصوت (توقيت تقريبي بدون صوت)، والشخصية اللي بتتكلم بتتحرك. اضغط «اسمع مرة أخرى» للإعادة.</div>' % MUTED +
    nextbtn(), 'bg_street')
page_html = page('عرض الحركة والكلمة المنوّرة', body)
css = ("@keyframes idle{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}\n"
       "@keyframes talk{0%,100%{transform:translateY(0) rotate(0)}30%{transform:translateY(-6px) rotate(-1deg)}60%{transform:translateY(-2px) rotate(1deg)}}\n"
       "@keyframes pop{0%{opacity:0;transform:scale(.85) translateY(10px)}100%{opacity:1;transform:none}}\n"
       "@media (prefers-reduced-motion: reduce){*{animation:none!important;transition:none!important}}\n")
page_html = page_html.replace('body{margin:0}', css + 'body{margin:0}')
logic = '''class Component extends DCLogic {
  constructor(props) { super(props); this.state = { i: -1 }; this.words = %s; }
  componentDidMount() { this.start(); }
  componentWillUnmount() { clearInterval(this.t); }
  start() {
    clearInterval(this.t); this.setState({ i: -1 });
    this.t = setInterval(() => {
      const n = this.state.i + 1;
      if (n >= this.words.length) { clearInterval(this.t); this.setState({ i: this.words.length }); return; }
      this.setState({ i: n });
    }, 520);
  }
  renderVals() {
    const i = this.state.i, playing = i >= 0 && i < this.words.length;
    return {
      words: this.words.map((t, k) => ({ t, style: k === i ? 'background:#FFBE21;border-radius:8px;padding:0 4px;transition:background .15s' : (k < i ? 'color:#240F60' : 'color:#8C84A3') })),
      sawiAnim: playing ? 'animation:talk .7s ease-in-out infinite;transform-origin:bottom center' : 'animation:idle 3s ease-in-out infinite;transform-origin:bottom center',
      replay: () => this.start()
    };
  }
}''' % repr(words).replace("'", '"')
page_html = page_html.replace('''class Component extends DCLogic {
renderVals() { return {}; }
}''', logic)
open(sys.argv[1], 'w', encoding='utf-8').write(page_html)
print('ok')
