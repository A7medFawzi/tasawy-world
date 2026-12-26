import json
P='/home/claude/canvas/project/'
h=open(P+'L45-09.dc.html',encoding='utf-8').read()
k=h.find('<div style="position:absolute;top:98px;left:93px;width:730px')
s=h.find('<div style="position:absolute;left:991px;top:674px')
B=[('631be1795da60beac477e231d6e0ab79','مستكشف الكمبيوتر',1),('39db9bdcb783288b3fe108f0c410188e','مستخدم ماهر',1),('eb30e4ae7816cdf197e064f6edeede3c','حارس الأمان الرقمي',0),('ca4c2682b36a9a08053a487e9cb9a355','مفكّر الخطوات',1)]
def badge(i,n,on):
    st='' if on else 'filter:grayscale(1);opacity:.4'
    col='#240F60' if on else '#706781'
    return (f'<div style="display:flex;flex-direction:column;align-items:center;gap:8px;width:150px"><img src="/_blob/{i}" alt="شارة {n}'+('' if on else '، لم تُكتسب بعد')+f'" style="height:112px;{st}"><span style="font:700 16px Alexandria,sans-serif;color:{col};white-space:nowrap">{n}</span></div>')
panel=('<div style="position:absolute;top:110px;left:40px;width:836px;height:470px;box-sizing:border-box;background:#fff;border-radius:34px;padding:30px 40px;box-shadow:0 8px 0 #DCD1EE,0 24px 50px rgba(36,15,96,.12);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;text-align:center">'
 '<h2 style="margin:0;font-family:\'Baloo Bhaijaan 2\',Alexandria,sans-serif;font-weight:800;font-size:36px;color:#240F60">شهادتك تنتظرك</h2>'
 '<p style="margin:0;font:600 24px/1.8 Alexandria,sans-serif;color:#262039">أكمل كل دروس حيّ المستكشفين، وستظهر شهادتك هنا.</p>'
 '<div style="display:flex;gap:22px;justify-content:center;margin-top:6px">'+''.join(badge(*b) for b in B)+'</div></div>')
h2=h[:k]+panel+h[s:]
h2=h2.replace('مبروك يا بطل! أنت الآن مستكشف رقمي حقيقي!','أحسنت يا بطل! أكمل بقية دروس الحيّ لتحصل على شهادتك.').replace('الجدة نور فخورة','الجدة نور تشجّعك')
a=h2.find('<div style="position:absolute;bottom:30px;left:40px;display:flex;gap:14px">')
b=h2.find('</div>',a)+6
h2=h2[:a]+'<div style="position:absolute;bottom:30px;left:40px"><button style="background:#6D2EC1;color:#fff;border:0;border-radius:999px;padding:16px 28px;font:800 22px Alexandria,sans-serif;box-shadow:0 6px 0 #240F60">العودة إلى الخريطة</button></div>'+h2[b:]
open(P+'L45-09b.dc.html','w',encoding='utf-8').write(h2)
c=json.load(open(P+'canvas.json'))
c['boards']['L45-09b.dc.html']={"h":720,"page":"lesson-4-5","title":"9ب — ختام المستوى من غير شهادة (لم تكتمل الدروس)","w":1280,"x":1360,"y":3360}
if 'L45-09b.dc.html' not in c['order']: c['order'].insert(c['order'].index('L45-09.dc.html')+1,'L45-09b.dc.html')
json.dump(c,open(P+'canvas.json','w'),ensure_ascii=False,indent=1)
