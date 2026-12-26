import re,json
P='/home/claude/canvas/project/'
h=open(P+'L45-04.dc.html',encoding='utf-8').read()
# restore original Next (enabled) to take pieces
DIS='<button aria-disabled="true" style="position:absolute;bottom:30px;left:34px;background:#D9D3E4;color:#fff;border:0;border-radius:999px;padding:16px 30px 16px 22px;font:800 24px Alexandria,sans-serif;display:flex;align-items:center;gap:12px;box-shadow:0 6px 0 #C2BAD1;cursor:not-allowed">'
EN='<button style="position:absolute;bottom:30px;left:34px;background:#6D2EC1;color:#fff;border:0;border-radius:999px;padding:16px 30px 16px 22px;font:800 24px Alexandria,sans-serif;display:flex;align-items:center;gap:12px;box-shadow:0 6px 0 #240F60">'
h=h.replace(DIS,EN)
i=h.find('<div style="position:absolute;top:110px;right:404px')
head=h[:i]
nx0=h.find(EN); nx1=h.find('</button>',nx0)+9
NEXT_INNER=h[nx0+len(EN):nx1-9]
rest=h[h.find('</x-dc>'):]
plate=re.search(r'<div style="position:absolute;right:72px;bottom:30px;width:260px;.*?</div>(?=<div style="position:absolute;top:110px;right:24px)',h,re.S).group(0)
COAT='/_blob/de98001f4cab37ac86a7776adfb288c0'; LIGHT='/_blob/b311e02063608444f4ace501fbd2dc90'
ARR='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#B9AFCB" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"></path><path d="M11 6l-6 6 6 6"></path></svg>'
F='font:800 16px Alexandria,sans-serif;color:#240F60;white-space:nowrap'
def step(t): return f'<span style="background:#E6F0FF;border:3px solid #7CA7E0;border-radius:14px;padding:7px 12px;{F}">{t}</span>'
def rep_run(t,n): return f'<span style="background:#E3F6F2;border:3px solid #2BB3A3;border-radius:14px;padding:7px 12px;{F};display:inline-flex;align-items:center;gap:8px;box-shadow:0 0 0 5px rgba(43,179,163,.25)">{t}<span style="background:#2BB3A3;color:#fff;border-radius:999px;padding:0 10px;font:800 14px Alexandria,sans-serif">{n}</span></span>'
def rep(t): return f'<span style="background:#E3F6F2;border:3px solid #2BB3A3;border-radius:14px;padding:7px 12px;{F}">{t}</span>'
CHECK='<span style="width:22px;height:22px;border-radius:50%;background:#16A36F;display:grid;place-items:center"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"></path></svg></span>'
def cond(state):
    base=f'background:#FFF0E3;border:3px solid #FE7101;border-radius:14px;padding:7px 12px;{F}'
    t='إذا كان الجو باردًا، ألبس معطفًا'
    if state=='cold': return f'<span style="{base};display:inline-flex;align-items:center;gap:8px;box-shadow:0 0 0 5px rgba(254,113,1,.22)">{CHECK}{t}</span>'
    if state=='sun': return f'<span style="{base};opacity:.42;text-decoration:line-through;text-decoration-color:#B9AFCB">{t}</span>'
    return f'<span style="{base}">{t}</span>'
SLOT='<span style="width:120px;height:36px;border-radius:14px;border:3px dashed #B9AFCB"></span>'
def path(items): return '<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;background:#F8F6FC;border-radius:18px;padding:10px;min-height:96px;align-content:flex-start">'+ARR.join(items)+'</div>'
def tray(items): return '<div style="display:flex;gap:8px;flex-wrap:wrap;min-height:44px">'+''.join(items)+'</div>'
def toggle(w):
    cold_on='background:#E6F0FF;' if w=='cold' else ''; sun_on='background:#FFF4D6;' if w=='sun' else ''
    cc='#240F60' if w=='cold' else '#706781'; sc='#240F60' if w=='sun' else '#706781'
    cloud='<svg width="22" height="22" viewBox="0 0 64 64" aria-hidden="true"><path d="M18 46h30a10 10 0 000-20 14 14 0 00-27-2 10 10 0 00-3 22z" fill="#B9D7FF" stroke="#7CA7E0" stroke-width="3"></path><path d="M24 54l-3 6M34 54l-3 6M44 54l-3 6" stroke="#7CC3EA" stroke-width="3" stroke-linecap="round"></path></svg>'
    rays=''.join(f'<rect x="30" y="4" width="4" height="10" rx="2" fill="#FFBE21" transform="rotate({a} 32 32)"></rect>' for a in range(0,360,45))
    sun=f'<svg width="22" height="22" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="12" fill="#FFBE21"></circle>{rays}</svg>'
    return f'<div style="display:flex;align-items:center;gap:8px;background:#fff;border:2px solid #DCD1EE;border-radius:999px;padding:4px"><span style="display:flex;align-items:center;gap:6px;{cold_on}border-radius:999px;padding:5px 12px;font:800 15px Alexandria,sans-serif;color:{cc}">{cloud}بارد</span><span style="display:flex;align-items:center;gap:6px;{sun_on}border-radius:999px;padding:5px 12px;font:800 15px Alexandria,sans-serif;color:{sc}">{sun}مشمس</span></div>'
def pills(cur):
    out=[]
    for n,t in ((1,'الخطوات'),(2,'الشرط'),(3,'التكرار')):
        if n<cur: s='background:#E6F7EF;color:#0E7A55;border:2px solid #16A36F'; lab=f'✓ {t}'
        elif n==cur: s='background:#6D2EC1;color:#fff;border:2px solid #6D2EC1'; lab=f'{n} · {t}'
        else: s='background:#EDE6F9;color:#706781;border:2px solid #DCD1EE'; lab=f'{n} · {t}'
        out.append(f'<span style="{s};border-radius:999px;padding:4px 14px;font:800 15px Alexandria,sans-serif">{lab}</span>')
    return '<div aria-label="الجولة %d من 3" style="display:flex;gap:8px">'%min(cur,3)+''.join(out)+'</div>'
def runbtn(on=True):
    bg,sh=('#16A36F','#0E7A55') if on else ('#D9D3E4','#C2BAD1'); col='#fff'
    dis='' if on else ' aria-disabled="true"'
    return f'<span{dis} style="display:inline-flex;align-items:center;gap:8px;background:{bg};color:{col};border-radius:14px;padding:10px 18px;font:800 18px Alexandria,sans-serif;box-shadow:0 4px 0 {sh}{";cursor:not-allowed" if not on else ""}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 5v14l11-7z"></path></svg>شغّل</span>'
def nextround(on=True):
    bg,sh=('#6D2EC1','#240F60') if on else ('#D9D3E4','#C2BAD1')
    dis='' if on else ' aria-disabled="true"'
    return f'<span{dis} style="display:inline-flex;align-items:center;gap:8px;background:{bg};color:#fff;border-radius:14px;padding:10px 18px;font:800 18px Alexandria,sans-serif;box-shadow:0 4px 0 {sh}{";cursor:not-allowed" if not on else ""}">الجولة التالية<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"></path></svg></span>'
def legend(kinds):
    L={'step':('#7CA7E0','خطوة'),'cond':('#FE7101','شرط: هل؟'),'rep':('#2BB3A3','تكرار: كم مرة؟')}
    return '<div style="display:flex;gap:14px;font:700 14px Alexandria,sans-serif;color:#706781">'+''.join(f'<span style="display:flex;align-items:center;gap:6px"><span style="width:14px;height:14px;border-radius:4px;background:{L[k][0]}"></span>{L[k][1]}</span>' for k in kinds)+'</div>'
def panel(rnd,body,tog=None):
    t=toggle(tog) if tog else ''
    return (f'<div style="position:absolute;top:110px;right:404px;left:40px;height:470px;box-sizing:border-box;background:#fff;border-radius:34px;padding:26px 36px;box-shadow:0 8px 0 #DCD1EE,0 24px 50px rgba(36,15,96,.12);display:flex;flex-direction:column;gap:16px">'
      f'<div style="display:flex;align-items:center;justify-content:space-between"><h2 style="margin:0;font-family:\'Baloo Bhaijaan 2\',Alexandria,sans-serif;font-weight:800;font-size:28px;line-height:1.6;color:#240F60">ابنِ روتين صباح ساوي.</h2>{t}</div>'
      f'{pills(rnd)}{body}</div>')
def bubble(text):
    return ('<div style="position:absolute;top:110px;right:24px;width:356px;box-sizing:border-box;background:#fff;border-radius:30px;padding:20px 26px 30px;box-shadow:0 6px 0 #DCD1EE,0 18px 40px rgba(36,15,96,.12)"><div style="display:flex;align-items:center;gap:10px;margin-bottom:6px"><span style="width:10px;height:10px;border-radius:50%;background:#FE7101"></span><b style="font-weight:800;color:#6D2EC1;font-size:19px">ساوي</b></div>'
      f'<p style="margin:0;font-size:22px;line-height:1.85;font-weight:700;color:#240F60">{text}</p>'
      '<svg width="40" height="24" viewBox="0 0 40 24" aria-hidden="true" style="position:absolute;bottom:-22px;right:160px"><path d="M0 0H40L14 24Z" fill="#fff"></path></svg>'
      '<button style="position:absolute;bottom:-18px;left:24px;background:#FE7101;color:#240F60;border:0;border-radius:999px;padding:8px 16px 8px 14px;font:700 16px Alexandria,sans-serif;display:flex;gap:8px;align-items:center;box-shadow:0 4px 0 #c45700"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#240F60" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="#240F60" stroke="none"></path><path d="M16 8.5a5 5 0 010 7"></path></svg>اسمع مرة أخرى</button></div>')
def sawi(kind):
    if kind=='plate': return plate
    if kind=='stretch': return '<img src="/_blob/50c24a5746b1f63833d04fe6c2df2547" alt="ساوي يتمطّى" style="position:absolute;bottom:30px;right:97px;height:320px">'
    src={'coat':COAT,'light':LIGHT}[kind]; alt={'coat':'ساوي يلبس المعطف','light':'ساوي بلا معطف'}[kind]
    return f'<img src="{src}" alt="{alt}" style="position:absolute;bottom:30px;right:75px;height:320px">'
def nxt(on):
    if on: return '<button style="position:absolute;bottom:30px;left:34px;background:#6D2EC1;color:#fff;border:0;border-radius:999px;padding:16px 30px 16px 22px;font:800 24px Alexandria,sans-serif;display:flex;align-items:center;gap:12px;box-shadow:0 6px 0 #240F60">'+NEXT_INNER+'</button>'
    return DIS+NEXT_INNER+'</button>'
def board(p,b,s,n): return head+p+sawi(s)+bubble(b)+nxt(n)+'</div>\n'+rest
wake,wash,teeth,eat,dress,out=(step(x) for x in ('أستيقظ','أغسل وجهي','أنظّف أسناني','أفطر','ألبس ملابسي','أخرج إلى النزهة'))
S3=rep('كرّر ٣ مرات: أتمطّى')
boards={
 'L45-04': board(panel(1,path([wake,wash,teeth,SLOT])+'<div style="display:flex;align-items:center;justify-content:space-between"><div style="display:flex;gap:8px;flex-wrap:wrap">'+eat+dress+out+'</div>'+runbtn(False)+'</div>'+legend(['step'])),
   'ابنِ روتينًا صباحيًا. رتّب الخطوات من الأولى إلى الأخيرة، ثم اضغط «شغّل».','plate',False),
 'L45-04a': board(panel(2,path([wake,wash,teeth,eat,dress,cond('cold'),out])+'<div style="display:flex;align-items:center;justify-content:space-between;gap:12px">'+runbtn(True)+nextround(False)+'</div>'+legend(['step','cond']),tog='cold'),
   'روتين رائع! وانظر: لبست المعطف لأن الجو بارد.','coat',False),
 'L45-04b': board(panel(4,path([wake,S3,wash,teeth,eat,dress,cond('cold'),out])+'<div style="display:flex;align-items:center;justify-content:space-between"><span></span>'+runbtn(True)+'</div>'+legend(['step','cond','rep']),tog='cold'),
   'روتين رائع! خطوات وشرط وتكرار في روتين واحد.','coat',True),
 'L45-04c': board(panel(4,path([wake,S3,wash,teeth,eat,dress,cond('sun'),out])+'<div style="display:flex;align-items:center;justify-content:space-between"><span></span>'+runbtn(True)+'</div>'+legend(['step','cond','rep']),tog='sun'),
   'روتين رائع! خطوات وشرط وتكرار في روتين واحد.','light',True),
}
boards['L45-04d']=board(panel(3,path([wake,rep_run('كرّر ٣ مرات: أتمطّى','٢ من ٣'),wash,teeth,eat,dress,cond('cold'),out])+'<div style="display:flex;align-items:center;justify-content:space-between"><span></span>'+runbtn(False)+'</div>'+legend(['step','cond','rep']),tog='cold'),
   'وأخيرًا بطاقة التكرار. ضعها في الروتين، ثم اضغط «شغّل» لترى كم مرة أتمطّى!','stretch',False)
for k,v in boards.items(): open(P+k+'.dc.html','w',encoding='utf-8').write(v)
c=json.load(open(P+'canvas.json'))
T={'L45-04':'4 — نشاط أبني روتيني: الجولة ١ (الخطوات)','L45-04a':'4أ — الجولة ٢ (الشرط) بعد التشغيل: جو بارد','L45-04b':'4ب — الجولة ٣ (التكرار) بعد التشغيل: جو بارد','L45-04c':'4ج — الجولة ٣ (التكرار) بعد التشغيل: جو مشمس','L45-04d':'4د — الجولة ٣ (التكرار) أثناء التشغيل: ساوي يتمطّى'}
pos={'L45-04a':(1360,4200)}
for k,t in T.items():
    n=k+'.dc.html'
    c['boards'].setdefault(n,{"h":720,"page":"lesson-4-5","w":1280,"x":0,"y":0})['title']=t
c['boards']['L45-04a.dc.html'].update(x=1360,y=4200)
c['boards']['L45-04d.dc.html'].update(x=0,y=5040)
o=c['order']
if 'L45-04a.dc.html' not in o: o.insert(o.index('L45-04.dc.html')+1,'L45-04a.dc.html')
if 'L45-04d.dc.html' not in o: o.insert(o.index('L45-04c.dc.html')+1,'L45-04d.dc.html')
json.dump(c,open(P+'canvas.json','w'),ensure_ascii=False,indent=1)
