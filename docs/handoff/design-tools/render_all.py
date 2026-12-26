import sys, re, json, os, glob
from playwright.sync_api import sync_playwright
SRC, OUT = sys.argv[1], sys.argv[2]
os.makedirs(OUT, exist_ok=True)
M = json.load(open('/home/claude/blobmap.json'))
canvas = json.load(open(os.path.join(SRC, 'canvas.json')))
harness = open('/home/claude/tools/dc_harness.py', encoding='utf-8').read()
tmpl = re.search(r"page = '''([\s\S]*?)''' %", harness).group(1)
def build(h):
    for i, (k, p) in M.items():
        if p: h = h.replace('/_blob/' + i, 'file://' + p)
    style = re.search(r'<helmet>\s*<style>([\s\S]*?)</style>', h).group(1)
    tpl = re.search(r'<x-dc>[\s\S]*?</helmet>([\s\S]*?)</x-dc>', h).group(1)
    logic = re.search(r'<script type="text/x-dc"[^>]*>([\s\S]*?)</script>', h).group(1)
    return tmpl.replace('\\\\', '\\') % (style, tpl, logic) if False else (tmpl % (style, tpl, logic)).replace('\\\\', '\\')
only = sys.argv[3:] or None
with sync_playwright() as p:
    b = p.chromium.launch()
    for name, meta in canvas['boards'].items():
        stem = name.replace('.dc.html', '')
        if only and stem not in only: continue
        f = os.path.join(SRC, name)
        if not os.path.exists(f): continue
        html = build(open(f, encoding='utf-8').read())
        tmp = '/tmp/render_%s.html' % stem
        open(tmp, 'w', encoding='utf-8').write(html)
        pg = b.new_page(viewport={'width': meta['w'], 'height': meta['h']})
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto('file://' + tmp); pg.wait_for_timeout(2500 if stem in ('Seq-Quiz', 'L11-Motion', 'L11-Celebrate') else 700)
        pg.screenshot(path=os.path.join(OUT, stem + '.png'))
        pg.close()
        if errs: print(stem, errs[:2])
    b.close()
print('done')
