#!/usr/bin/env python3
"""Re-encodes the app's webp art at a lower quality (same pixel size, alpha kept) when that saves at least 12%.

Usage: python3 scripts/optimize-art.py [--dry]
The founder's art is never resized or recoloured; only the encoder quality changes (backgrounds 72, others 80).
"""
import glob, os, sys, io
from PIL import Image

dry = '--dry' in sys.argv
root = os.path.join(os.path.dirname(__file__), '..', 'public', 'art')
before = after = 0
for path in sorted(glob.glob(os.path.join(root, '**', '*.webp'), recursive=True)):
    rel = os.path.relpath(path, root)
    if rel.startswith('brand-kit') or rel.startswith('brand/'):
        continue  # the brand kit and logo files are used unchanged
    size = os.path.getsize(path)
    im = Image.open(path)
    im.load()
    q = 72 if rel.startswith('backgrounds') else 80
    buf = io.BytesIO()
    im.save(buf, 'WEBP', quality=q, method=6, alpha_quality=q if im.mode == 'RGBA' else 100)
    new = buf.tell()
    before += size
    if new <= size * 0.88:
        after += new
        if not dry:
            with open(path, 'wb') as f:
                f.write(buf.getvalue())
    else:
        after += size
print(f'{before} -> {after} bytes ({100 * (before - after) / max(before, 1):.0f}% saved){" (dry run)" if dry else ""}')
