#!/usr/bin/env python3
"""Cut AI renders on a pure white background into transparent WebP, and convert backgrounds to WebP.
Usage: python3 tools/cutout.py [name ...]   (no names = everything)
"""
import sys, os
import numpy as np, cv2

UP = '/mnt/user-data/uploads/%s-image.png'
OUT = '/home/claude/tasawy-assets'

# name: (upload id, kind, options)
# kind: prop | char | bg
ITEMS = {
    'prop_lamp_off': ('5ce49028', 'prop', dict(max=900, thr=252)),
    'prop_lamp_on': ('8d057fd5', 'prop', dict(max=900, thr=252)),
    'sawi_hold_block': ('a5596b97', 'char', dict(max=900)),
    'sawi_point_editor': ('01a0114c', 'char', dict(max=900)),
    'sawi_think_screen': ('d92741a4', 'char', dict(max=900)),
    # ---- props
    'prop_apple':           ('0d77bfe2', 'prop', dict(max=560)),
    'prop_banana':          ('f5f3766a', 'prop', dict(max=560)),
    'prop_orange':          ('871e9d5e', 'prop', dict(max=560)),
    'prop_strawberry':      ('0ad934a7', 'prop', dict(max=560)),
    'prop_tree':            ('e72c44f4', 'prop', dict(max=900)),
    'prop_basket':          ('241ae533', 'prop', dict(max=640)),
    'prop_board_off':       ('0b783dff', 'prop', dict(max=900, hole=20000)),
    'prop_board_on':        ('5126e786', 'prop', dict(max=900, hole=20000)),
    'prop_star':            ('80d53bd2', 'prop', dict(max=480)),
    'prop_bell':            ('f4c5095a', 'prop', dict(max=560, hole=3000)),
    'prop_stall':           ('68509baa', 'prop', dict(max=900)),
    'prop_crate_bananas':   ('14be6b8a', 'prop', dict(max=560)),
    'prop_crate_oranges':   ('2fd2eb0c', 'prop', dict(max=560)),
    'prop_crate_apples':    ('84cbcd3b', 'prop', dict(max=560)),
    'prop_crate_strawberries': ('635a5577', 'prop', dict(max=560)),
    'prop_swing':           ('42bfa2f9', 'prop', dict(max=900)),
    'prop_swing_frame':     ('2ca77cac', 'prop', dict(max=900)),
    'prop_fountain_dry':    ('27e6aaf0', 'prop', dict(max=900)),
    'prop_fountain_on':     ('8328dacf', 'prop', dict(max=900)),
    'prop_car_top':         ('a8655c17', 'prop', dict(max=720)),
    'prop_car_front':       ('394a5186', 'prop', dict(max=720)),
    'prop_library_lit':     ('1147bc46', 'prop', dict(max=1000)),
    'prop_library_dark':    ('e3815bf4', 'prop', dict(max=1000)),
    'prop_tower_lit':       ('10f95dd2', 'prop', dict(max=1100)),
    'prop_tower_dark':      ('8ab8d81f', 'prop', dict(max=1100)),
    # ---- characters (height ~ 640 px; stage heights are 320-400)
    'sawi_dance':           ('77095c43', 'char', dict(h=640, keep_frac=0.12)),
    'sawi_cover_ears':      ('56d94173', 'char', dict(h=640)),
    'salma_squint':         ('4f6a997b', 'char', dict(h=700)),
    'salma_cover_ears':     ('05ea20e3', 'char', dict(h=700)),
    'adam_cover_ears':      ('4290547c', 'char', dict(h=700)),
    'adam_count_fingers':   ('270f13df', 'char', dict(h=700)),
    'city_kids_build':      ('11614067', 'char', dict(h=560, keep_frac=0.02)),
    'city_kids_wait':       ('b2c75927', 'char', dict(h=640, keep_frac=0.02)),
    'city_child_screen':    ('01b9f7d6', 'char', dict(h=560)),
    'shopkeeper_neutral':   ('afcfbf3d', 'char', dict(h=760)),
    'shopkeeper_sad':       ('8654b611', 'char', dict(h=760)),
    'shopkeeper_happy':     ('cc90b8aa', 'char', dict(h=760)),
    # ---- backgrounds
    'bg_l2_gate_dark':      ('d11d0235', 'bg', {}),
    'bg_l2_gate_lit':       ('f2957419', 'bg', {}),
    'bg_l2_plaza_dark':     ('e766037a', 'bg', {}),
    'bg_l2_plaza_lit':      ('24477101', 'bg', {}),
    'bg_l2_clock_dark':     ('1ac7d71d', 'bg', {}),
    'bg_l2_clock_lit':      ('2837ca2e', 'bg', {}),
    'bg_l2_library_dark':   ('fb0d268d', 'bg', {}),
    'bg_l2_library_lit':    ('b24e78a5', 'bg', {}),
    'bg_l2_market_dark':    ('e3a654da', 'bg', {}),
    'bg_l2_market_lit':     ('fd34fce4', 'bg', {}),
    'bg_l2_map_dark':       ('e9976b5b', 'bg', {}),
    'bg_l2_map_lit':        ('b0249a94', 'bg', {}),
    'bg_l2_city_aerial':    ('94787ac2', 'bg', {}),
}


def cut(img, thr=250, hole=4000, keep_frac=0.0, soft=False):
    h, w = img.shape[:2]
    nearw = (img.min(axis=2) >= thr).astype(np.uint8)
    n, lab, st, _ = cv2.connectedComponentsWithStats(nearw, connectivity=4)
    x, y, cw, ch, a = st[:, 0], st[:, 1], st[:, 2], st[:, 3], st[:, 4]
    rm = (x == 0) | (y == 0) | (x + cw == w) | (y + ch == h) | (a >= hole)
    rm[0] = False
    bg = rm[lab] & (nearw == 1)
    if soft:   # soft ground shadows: grow the background through smooth light pixels, stopped by sharp edges
        gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY).astype(np.float32)
        gx = cv2.Sobel(gray, cv2.CV_32F, 1, 0, ksize=3); gy = cv2.Sobel(gray, cv2.CV_32F, 0, 1, ksize=3)
        g = np.hypot(gx, gy) / 8.0
        cand = (img.min(axis=2) >= 190) & (g < 3.2)
        union = (bg | cand).astype(np.uint8)
        nu, lu, _, _ = cv2.connectedComponentsWithStats(union, connectivity=4)
        ids = np.unique(lu[bg & (union == 1)])
        ok = np.zeros(nu, bool); ok[ids] = True; ok[0] = False
        bg = ok[lu] & (union == 1)
    obj = (~bg).astype(np.uint8)
    if keep_frac > 0:   # drop detached specks / baked shadows
        n2, lab2, st2, _ = cv2.connectedComponentsWithStats(obj, connectivity=8)
        ar = st2[:, 4].copy(); ar[0] = 0
        keep = ar >= keep_frac * ar.max(); keep[0] = False
        obj = (keep[lab2]).astype(np.uint8)
    inv = (1 - obj).astype(np.uint8)
    n3, lab3, st3, _ = cv2.connectedComponentsWithStats(inv, connectivity=4)
    x, y, cw, ch, a = st3[:, 0], st3[:, 1], st3[:, 2], st3[:, 3], st3[:, 4]
    small = (a < 60) & ~((x == 0) | (y == 0) | (x + cw == w) | (y + ch == h))
    small[0] = False
    obj[small[lab3]] = 1
    er = cv2.erode(obj, np.ones((3, 3), np.uint8), iterations=1)
    f = img.astype(np.float32)
    wgt = er.astype(np.float32)
    num = cv2.blur(f * wgt[..., None], (9, 9))
    den = cv2.blur(wgt, (9, 9))[..., None]
    prop = num / np.maximum(den, 1e-4)
    rgb = np.where((er == 1)[..., None], f, prop)      # interior kept, band and outside take interior colours
    alpha = cv2.GaussianBlur(er.astype(np.float32), (0, 0), 0.7)
    alpha = np.where(obj == 1, alpha, 0.0)
    alpha = np.clip(alpha * 1.15, 0, 1)
    return rgb, alpha


def save_rgba(rgb, alpha, path, maxside=None, height=None):
    ys, xs = np.where(alpha > 0.02)
    pad = 3
    y0, y1 = max(ys.min() - pad, 0), min(ys.max() + pad + 1, alpha.shape[0])
    x0, x1 = max(xs.min() - pad, 0), min(xs.max() + pad + 1, alpha.shape[1])
    rgb, alpha = rgb[y0:y1, x0:x1], alpha[y0:y1, x0:x1]
    h, w = alpha.shape
    s = (height / h) if height else (maxside / max(h, w))
    s = min(s, 1.0)
    nw, nh = max(1, round(w * s)), max(1, round(h * s))
    pm = rgb * alpha[..., None]
    if s < 1.0:
        pm = cv2.resize(pm, (nw, nh), interpolation=cv2.INTER_AREA)
        alpha = cv2.resize(alpha, (nw, nh), interpolation=cv2.INTER_AREA)
    out = np.clip(pm / np.maximum(alpha[..., None], 1e-4), 0, 255)
    out = np.dstack([out, alpha * 255]).astype(np.uint8)
    cv2.imwrite(path, out, [cv2.IMWRITE_WEBP_QUALITY, 90])
    return out.shape[1], out.shape[0]


def main(names):
    for name in names:
        uid, kind, o = ITEMS[name]
        src = cv2.imread(UP % uid, cv2.IMREAD_COLOR)
        if src is None:
            print('MISSING', name, uid); continue
        if kind == 'bg':
            p = '%s/backgrounds/%s.webp' % (OUT, name)
            if (src.shape[1], src.shape[0]) != (1672, 941):
                src = cv2.resize(src, (1672, 941), interpolation=cv2.INTER_CUBIC)
            cv2.imwrite(p, src, [cv2.IMWRITE_WEBP_QUALITY, 86])
            print(name, src.shape[1], src.shape[0], os.path.getsize(p) // 1024, 'KB'); continue
        rgb, alpha = cut(src, thr=o.get('thr', 250), hole=o.get('hole', 4000), keep_frac=o.get('keep_frac', 0.0), soft=(kind == 'char'))
        folder = 'props' if kind == 'prop' else 'characters'
        p = '%s/%s/%s.webp' % (OUT, folder, name)
        w, h = save_rgba(rgb, alpha, p, maxside=o.get('max'), height=o.get('h'))
        print(name, w, h, os.path.getsize(p) // 1024, 'KB')


if __name__ == '__main__':
    main(sys.argv[1:] or list(ITEMS))
