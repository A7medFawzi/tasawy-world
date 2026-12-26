import re, json, sys
from PIL import Image
M = json.load(open('/home/claude/blobmap.json'))
TARGET = {'sawi': (320, 44), 'salma': (350, 40), 'adam': (350, 40), 'noor': (380, 44)}
def kind(blob):
    v = M.get(blob)
    if not v: return None, None
    name, path = v
    for k in TARGET:
        if name.startswith(k): return k, path
    return None, None
def px(st, k):
    m = re.search(r'(?<![-\w])' + k + r':(-?\d+)px', st); return int(m.group(1)) if m else None
def setpx(st, k, v): return re.sub(r'(?<![-\w])' + k + r':-?\d+px', f'{k}:{v}px', st, count=1)
for f in sys.argv[1:]:
    s = open(f, encoding='utf-8').read()
    centers = []
    # wrapper form (L11-Motion): <div style="...right..bottom..height"><img src=blob style="height:..">
    def wrap(m):
        st, blob, ist = m.group(1), m.group(2), m.group(3)
        k, path = kind(blob)
        if not k: return m.group(0)
        h, b = TARGET[k]; ho = px(st, 'height'); r = px(st, 'right')
        ar = Image.open(path).size[0] / Image.open(path).size[1]
        nr = round(r + (ho - h) * ar / 2)
        centers.append((1280 - nr - h * ar / 2, b, 1280 - r - ho * ar / 2))
        st = setpx(setpx(setpx(st, 'height', h), 'bottom', b), 'right', nr)
        return f'<div style="{st}"><img src="/_blob/{blob}"{m.group(4)}style="{setpx(ist, "height", h)}"'
    s = re.sub(r'<div style="(position:absolute;right:\d+px;bottom:\d+px;height:\d+px;[^"]*)"><img src="/_blob/([0-9a-f]+)"( [^>]*?)style="([^"]*)"',
               lambda m: wrap(type('M', (), {'group': lambda self, i: [m.group(0), m.group(1), m.group(2), m.group(4), m.group(3)][i]})())
               , s)
    def img(m):
        blob, mid, st = m.group(1), m.group(2), m.group(3)
        k, path = kind(blob)
        if not k or px(st, 'right') is None or px(st, 'bottom') is None: return m.group(0)
        h, b = TARGET[k]; ho = px(st, 'height'); r = px(st, 'right')
        ar = Image.open(path).size[0] / Image.open(path).size[1]
        nr = round(r + (ho - h) * ar / 2)
        centers.append((1280 - nr - h * ar / 2, b, 1280 - r - ho * ar / 2))
        st = setpx(setpx(setpx(st, 'height', h), 'bottom', b), 'right', nr)
        return f'<img src="/_blob/{blob}"{mid}style="{st}"'
    s = re.sub(r'<img src="/_blob/([0-9a-f]+)"( [^>]*?)style="([^"]*)"', img, s)
    # shadows
    def sh(m):
        l, t, w = int(m.group(1)), int(m.group(2)), int(m.group(3))
        c = l + w / 2
        best = min(centers, key=lambda x: abs(x[2] - c)) if centers else None
        if not best or abs(best[2] - c) > 120: return m.group(0)
        return m.group(0).replace(f'left:{l}px;top:{t}px', f'left:{round(best[0]-w/2)}px;top:{708-best[1]}px')
    s = re.sub(r'position:absolute;left:(\d+)px;top:(6\d\d)px;width:(\d+)px;height:2\dpx;border-radius:50%', sh, s)
    open(f, 'w', encoding='utf-8').write(s)
    print(f, [(round(a), b) for a, b, _ in centers])
