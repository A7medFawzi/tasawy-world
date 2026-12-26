import re,json
P='/home/claude/canvas/project/'
m=open(P+'Map-L1.dc.html',encoding='utf-8').read()
l45=open(P+'L45-04.dc.html',encoding='utf-8').read()
CLOUD_DL='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#6D2EC1" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 18a4.5 4.5 0 01-.6-8.96A6 6 0 0118 9.5a4 4 0 01-.5 8.5"></path><path d="M12 11v8"></path><path d="M9 16l3 3 3-3"></path></svg>'
CHECKC='<span style="width:26px;height:26px;border-radius:50%;background:#16A36F;display:grid;place-items:center"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"></path></svg></span>'
PILL=('<button style="position:absolute;top:22px;left:182px;display:flex;align-items:center;gap:8px;background:#fff;border:0;border-radius:999px;padding:11px 18px;box-shadow:0 4px 0 #DCD1EE;font:700 16px Alexandria,sans-serif;color:#240F60">'+CLOUD_DL+' العب بدون إنترنت</button>')
tail='</div>\n</x-dc>'
i=m.rfind(tail)
off1=m[:i]+PILL+m[i:]
# --- board 2: dialog
def row(n,name,state):
    base='display:flex;align-items:center;gap:16px;background:#F8F6FC;border-radius:20px;padding:14px 18px;min-height:60px'
    num=f'<span style="width:44px;height:44px;border-radius:50%;background:#EDE6F9;color:#6D2EC1;display:grid;place-items:center;font:800 22px Alexandria,sans-serif">{n}</span>'
    nm=f'<span style="flex:1;font:800 22px Alexandria,sans-serif;color:#240F60">{name}</span>'
    if state=='ready': end=f'<span style="display:flex;align-items:center;gap:10px;font:700 18px Alexandria,sans-serif;color:#0E7A55">{CHECKC}جاهزة بدون إنترنت</span>'
    elif state=='go': end=f'<button style="background:#6D2EC1;color:#fff;border:0;border-radius:999px;padding:12px 26px;min-height:56px;font:800 20px Alexandria,sans-serif;box-shadow:0 5px 0 #240F60">حمّل</button>'
    else: end='<span style="display:flex;flex-direction:column;gap:6px;width:200px"><span style="font:700 17px Alexandria,sans-serif;color:#6D2EC1">جارٍ التحميل…</span><span style="height:12px;border-radius:999px;background:#DCD1EE;overflow:hidden;display:block"><span style="display:block;height:12px;width:55%;background:#6D2EC1;border-radius:999px"></span></span></span>'
    return f'<div style="{base}">{num}{nm}{end}</div>'
DLG=('<div style="position:absolute;inset:0;background:rgba(36,15,96,.45)"></div>'
 '<div role="dialog" aria-label="تحميل للعب بدون إنترنت" style="position:absolute;top:96px;left:240px;width:800px;box-sizing:border-box;background:#fff;border-radius:34px;padding:28px 36px 32px;box-shadow:0 8px 0 #DCD1EE,0 24px 50px rgba(36,15,96,.25);display:flex;flex-direction:column;gap:16px">'
 '<div style="display:flex;align-items:center;justify-content:space-between"><h2 style="margin:0;font-family:\'Baloo Bhaijaan 2\',Alexandria,sans-serif;font-weight:800;font-size:32px;color:#240F60">حمّل وحدتك، والعب بدون إنترنت</h2>'
 '<button aria-label="إغلاق" style="width:56px;height:56px;border-radius:50%;border:0;background:#EDE6F9;display:grid;place-items:center;box-shadow:0 4px 0 #DCD1EE"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#240F60" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg></button></div>'
 '<p style="margin:0;font:600 20px/1.8 Alexandria,sans-serif;color:#706781">اختر الوحدة التي تريدها، فتبقى على جهازك.</p>'
 +row('١','بوّابة الحيّ','ready')+row('٢','بيت سلمى','prog')+row('٣','بيت الجدّة نور','go')+row('٤','الحديقة','go')+'</div>')
off2=m[:i]+PILL+DLG+m[i:]
# --- board 3: offline in a lesson (reuse L45-04 head: background + top bar)
hd=l45[:l45.find('<div style="position:absolute;top:110px;right:404px')]
# remove lesson title pill and progress dots: keep exit button only
j=hd.find('<div style="background:#fff;border-radius:999px;padding:10px 22px')
hd=hd[:j]+'</div>'
rest=l45[l45.find('</x-dc>'):]
CLOUD_OFF='<svg width="96" height="96" viewBox="0 0 24 24" fill="none" stroke="#6D2EC1" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 18a4.5 4.5 0 01-.6-8.96A6 6 0 0112 4a6 6 0 015.4 3.4"></path><path d="M17.8 11A4 4 0 0118 18H8"></path><path d="M3 3l18 18"></path></svg>'
panel=('<div style="position:absolute;top:110px;right:404px;left:40px;height:470px;box-sizing:border-box;background:#fff;border-radius:34px;padding:26px 36px;box-shadow:0 8px 0 #DCD1EE,0 24px 50px rgba(36,15,96,.12);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;text-align:center">'
 '<span style="width:150px;height:150px;border-radius:50%;background:#EDE6F9;display:grid;place-items:center">'+CLOUD_OFF+'</span>'
 '<h2 style="margin:0;font-family:\'Baloo Bhaijaan 2\',Alexandria,sans-serif;font-weight:800;font-size:34px;color:#240F60">لا يوجد إنترنت الآن</h2>'
 '<p style="margin:0;font:600 24px/1.8 Alexandria,sans-serif;color:#262039">يمكنك أن تلعب الدروس التي حمّلتها.</p>'
 '<button style="background:#6D2EC1;color:#fff;border:0;border-radius:999px;padding:16px 34px;min-height:56px;font:800 24px Alexandria,sans-serif;box-shadow:0 6px 0 #240F60">العودة إلى الخريطة</button></div>')
k=l45.find('<div style="position:absolute;right:72px;bottom:30px;width:260px')
plate=l45[k:l45.find('</div>',l45.find('</div>',k)-0)+6]
plate=re.sub(r'/_blob/[0-9a-f]{32}','/_blob/05ff62541a9ff332f84647a8eac98a61',plate,count=1).replace('ساوي ينتظر','ساوي يفكّر')
bub=('<div style="position:absolute;top:110px;right:24px;width:356px;box-sizing:border-box;background:#fff;border-radius:30px;padding:20px 26px 30px;box-shadow:0 6px 0 #DCD1EE,0 18px 40px rgba(36,15,96,.12)"><div style="display:flex;align-items:center;gap:10px;margin-bottom:6px"><span style="width:10px;height:10px;border-radius:50%;background:#FE7101"></span><b style="font-weight:800;color:#6D2EC1;font-size:19px">ساوي</b></div>'
 '<p style="margin:0;font-size:22px;line-height:1.85;font-weight:700;color:#240F60">لا بأس! سأنتظرك هنا.</p>'
 '<svg width="40" height="24" viewBox="0 0 40 24" aria-hidden="true" style="position:absolute;bottom:-22px;right:160px"><path d="M0 0H40L14 24Z" fill="#fff"></path></svg></div>')
off3=hd+panel+plate+bub+'</div>\n'+rest
out={'Off-1':off1,'Off-2':off2,'Off-3':off3}
T={'Off-1':'أوفلاين ١ — الخريطة: زر «العب بدون إنترنت»','Off-2':'أوفلاين ٢ — نافذة تحميل الوحدات','Off-3':'أوفلاين ٣ — انقطع الإنترنت داخل درس غير محمّل'}
X={'Off-1':1360,'Off-2':2720,'Off-3':4080}
c=json.load(open(P+'canvas.json'))
for k,v in out.items():
    open(P+k+'.dc.html','w',encoding='utf-8').write(v)
    n=k+'.dc.html'
    c['boards'][n]={"h":720,"page":"map-l1","title":T[k],"w":1280,"x":X[k],"y":0}
    if n not in c['order']: c['order'].insert(c['order'].index('Map-L1.dc.html')+1+list(out).index(k),n)
json.dump(c,open(P+'canvas.json','w'),ensure_ascii=False,indent=1)
