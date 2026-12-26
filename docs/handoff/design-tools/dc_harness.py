# local preview of a .dc.html with a tiny stand-in for the DC runtime (templating + onClick only)
import sys, re
exec(open('/home/claude/tools/gen_common.py', encoding='utf-8').read().replace('OUT = sys.argv[1]', 'OUT = "."'))
src, out = sys.argv[1], sys.argv[2]
h = open(src, encoding='utf-8').read()
for k, b in B.items():
    if k in L: h = h.replace('/_blob/' + b, 'file://' + L[k])
style = re.search(r'<helmet>\s*<style>([\s\S]*?)</style>', h).group(1)
tpl = re.search(r'<x-dc>[\s\S]*?</helmet>([\s\S]*?)</x-dc>', h).group(1)
logic = re.search(r'<script type="text/x-dc"[^>]*>([\s\S]*?)</script>', h).group(1)
page = '''<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>%s</style></head><body><div id="root"></div>
<template id="tpl">%s</template>
<script>
class DCLogic { constructor(p){this.props=p;this.state={};} setState(s){Object.assign(this.state,s);render();} }
%s
const C = new Component({}); const T = document.getElementById('tpl').innerHTML;
function get(v, path){ return path.split('.').reduce((o,k)=>o==null?o:o[k], v); }
function fill(t, v){
  t = t.replace(/<sc-for list="\\{\\{ (\\w+) \\}\\}" as="(\\w+)"[^>]*>([\\s\\S]*?)<\\/sc-for>/g, (m, l, a, inner) =>
      (v[l]||[]).map(it => inner.replace(/\\{\\{ ([\\w.]+) \\}\\}/g, (mm, p) => p.startsWith(a+'.') ? get(it, p.slice(a.length+1)) : mm)).join(''));
  return t.replace(/\\{\\{ ([\\w.]+) \\}\\}/g, (m, p) => { const x = get(v, p); return typeof x === 'function' ? p : (x == null ? '' : x); });
}
let V;
function render(){ V = C.renderVals(); document.getElementById('root').innerHTML = fill(T, V);
  document.querySelectorAll('[onclick]').forEach(el => { const n = el.getAttribute('onclick'); el.removeAttribute('onclick'); el.addEventListener('click', () => V[n]()); }); }
render(); if (C.componentDidMount) C.componentDidMount();
</script></body></html>''' % (style, tpl, logic)
open(out, 'w', encoding='utf-8').write(page)
