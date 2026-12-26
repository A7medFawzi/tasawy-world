# usage: python3 pub7.py l71 l72 ...   -> stages /home/claude/pub7/project/*.dc.html and canvas.json (all lessons in state)
import sys, json, os, subprocess, re
st_path = '/home/claude/tools/c7_state.json'
st = json.load(open(st_path)) if os.path.exists(st_path) else {'lessons': {}}
os.makedirs('/home/claude/pub7/project', exist_ok=True)
PT = {'71': 'الدرس ٧.١: كيف تعمل صفحات الويب؟', '72': 'الدرس ٧.٢: العناوين والفقرات (HTML)', '73': 'الدرس ٧.٣: الصور والروابط', '74': 'الدرس ٧.٤: الألوان والخطوط (CSS)', '75': 'الدرس ٧.٥: أصمم صفحة عن نفسي', '76': 'الدرس ٧.٦: أعرض صفحتي',
      '81': 'الدرس ٨.١: ما هي البيانات؟', '82': 'الدرس ٨.٢', '83': 'الدرس ٨.٣', '84': 'الدرس ٨.٤'}
for g in sys.argv[1:]:
    n = g[1:]
    subprocess.run(['python3', '/home/claude/tools/gen_%s.py' % g, '/home/claude/pub7/project'], check=True, stdout=subprocess.DEVNULL)
    code = ("import sys\nsys.argv=['x','/tmp/_x']\nNOSAVE%s=True\n__name__='notmain'\nexec(open('/home/claude/tools/gen_%s.py',encoding='utf-8').read())\nimport json\n"
            "json.dump([[('L%s-%%02d'%%i),name] for i,name,t,b,d in SLIDES],open('/tmp/names_%s.json','w'),ensure_ascii=False)\n") % (n, g, n, n)
    subprocess.run(['python3', '-c', code], check=True)
    st['lessons'][n] = json.load(open('/tmp/names_%s.json' % n))
json.dump(st, open(st_path, 'w'), ensure_ascii=False, indent=0)
boards, order, pages = {}, [], []
for n in sorted(st['lessons']):
    pid = 'lesson-%s-%s' % (n[0], n[1]); pages.append({'id': pid, 'name': PT[n]})
    for k, (bid, name) in enumerate(st['lessons'][n]):
        f = '%s.dc.html' % bid
        boards[f] = {'x': 40 + (k % 4) * 1320, 'y': (k // 4) * 840, 'w': 1280, 'h': 720, 'title': '%s — %s' % (bid, name), 'page': pid}
        order.append(f)
cj = {'v': 3, 'createdOnFiles': {'v': 1, 'at': '2026-12-23T21:30:00Z'}, 'title': 'المستوى الثاني — الوحدات 7 و8', 'launch': {'view': 'canvas', 'page': pages[0]['id']}, 'pages': pages, 'boards': boards, 'order': order, 'notes': {}, 'designSystems': []}
json.dump(cj, open('/home/claude/pub7/project/canvas.json', 'w'), ensure_ascii=False, indent=1)
files = [{'as': 'project/canvas.json', 'path': '/home/claude/pub7/project/canvas.json'}] + [{'as': 'project/' + f, 'path': '/home/claude/pub7/project/' + f} for f in boards]
json.dump(files, open('/home/claude/pub7/files.json', 'w'))
print(len(boards), 'boards')
