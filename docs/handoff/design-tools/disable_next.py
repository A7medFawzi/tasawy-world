import sys
OLD = '<button style="position:absolute;bottom:30px;left:34px;background:#6D2EC1;color:#fff;border:0;border-radius:999px;padding:16px 30px 16px 22px;font:800 24px Alexandria,sans-serif;display:flex;align-items:center;gap:12px;box-shadow:0 6px 0 #240F60">'
NEW = '<button aria-disabled="true" style="position:absolute;bottom:30px;left:34px;background:#D9D3E4;color:#fff;border:0;border-radius:999px;padding:16px 30px 16px 22px;font:800 24px Alexandria,sans-serif;display:flex;align-items:center;gap:12px;box-shadow:0 6px 0 #C2BAD1;cursor:not-allowed">'
def fix(h):
    assert h.count(OLD) == 1, 'next button not found'
    return h.replace(OLD, NEW)
if __name__ == '__main__':
    for f in sys.argv[1:]:
        h = open(f, encoding='utf-8').read()
        open(f, 'w', encoding='utf-8').write(fix(h))
        print('fixed', f)
