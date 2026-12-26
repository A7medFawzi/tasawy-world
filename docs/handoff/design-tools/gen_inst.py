import json
P='/home/claude/canvas/project/'
h=open(P+'Parents-2-Home.dc.html',encoding='utf-8').read()
ICON='/_blob/194bf7a646398797959f40a2cb991d63'
SHARE='<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#6D2EC1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3"></path><path d="M8 7l4-4 4 4"></path><path d="M6 11H5a1 1 0 00-1 1v8a1 1 0 001 1h14a1 1 0 001-1v-8a1 1 0 00-1-1h-1"></path></svg>'
ADDH='<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#6D2EC1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="4"></rect><path d="M12 8v8M8 12h8"></path></svg>'
def banner(ios=False):
    btn='كيف أثبّت؟' if ios else 'تثبيت'
    return ('<div style="margin-top:18px;background:#fff;border-radius:24px;padding:18px 22px;box-sizing:border-box;box-shadow:0 1px 0 #DCD1EE,0 10px 24px rgba(36,15,96,.05);display:flex;align-items:center;gap:18px">'
     f'<img src="{ICON}" alt="" style="width:64px;height:64px;border-radius:16px;box-shadow:0 0 0 2px #EDE6F9,0 6px 14px rgba(36,15,96,.12);flex:none">'
     '<div style="flex:1"><b style="font:800 19px \'Baloo Bhaijaan 2\',Alexandria,sans-serif;color:#240F60">ثبّت عالم تساوي على جهازك</b>'
     '<p style="margin:4px 0 0;font:500 15px/1.7 Alexandria,sans-serif;color:#706781">يفتح من الشاشة الرئيسية بسرعة، وتعمل فيه الوحدات التي حمّلتموها بدون إنترنت.</p></div>'
     '<button style="background:transparent;border:0;border-radius:14px;padding:12px 14px;font:700 15px Alexandria,sans-serif;color:#706781;white-space:nowrap">لاحقًا</button>'
     f'<button style="background:#240F60;color:#fff;border:0;border-radius:14px;padding:12px 22px;font:800 16px Alexandria,sans-serif;white-space:nowrap;box-shadow:0 4px 0 #120733">{btn}</button></div>')
k='</main></div>\n</x-dc>'
assert k in h
i=h.rfind(k)
inst1=h[:i]+banner()+h[i:]
def step(n,t,ic):
    return ('<div style="display:flex;align-items:center;gap:16px;background:#F8F6FC;border-radius:20px;padding:14px 18px">'
     f'<span style="width:44px;height:44px;border-radius:50%;background:#240F60;color:#fff;display:grid;place-items:center;font:800 22px Alexandria,sans-serif;flex:none">{n}</span>'
     f'<span style="flex:1;font:700 20px/1.7 Alexandria,sans-serif;color:#240F60">{t}</span>'
     f'<span style="width:64px;height:64px;border-radius:18px;background:#EDE6F9;display:grid;place-items:center;flex:none">{ic}</span></div>')
DLG=('<div style="position:absolute;inset:0;background:rgba(36,15,96,.45)"></div>'
 '<div role="dialog" aria-label="تثبيت عالم تساوي على الآيفون والآيباد" style="position:absolute;top:44px;left:260px;width:760px;box-sizing:border-box;background:#fff;border-radius:30px;padding:26px 32px 30px;box-shadow:0 8px 0 #DCD1EE,0 24px 50px rgba(36,15,96,.25);display:flex;flex-direction:column;gap:14px">'
 '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px"><h2 style="margin:0;font-family:\'Baloo Bhaijaan 2\',Alexandria,sans-serif;font-weight:800;font-size:28px;color:#240F60">تثبيت عالم تساوي على الآيفون والآيباد</h2>'
 '<button aria-label="إغلاق" style="width:48px;height:48px;border-radius:50%;border:0;background:#EDE6F9;display:grid;place-items:center;flex:none"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#240F60" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg></button></div>'
 +step('١','اضغط على زر المشاركة في شريط سفاري.',SHARE)
 +step('٢','اختر «إضافة إلى الشاشة الرئيسية».',ADDH)
 +step('٣','اضغط «إضافة»، وستجد عالم تساوي بين تطبيقاتك.','<img src="'+ICON+'" alt="" style="width:48px;height:48px;border-radius:12px">')
 +'<button style="align-self:flex-start;background:#240F60;color:#fff;border:0;border-radius:14px;padding:12px 30px;font:800 18px Alexandria,sans-serif;box-shadow:0 4px 0 #120733">فهمت</button></div>')
inst2=h[:i]+banner(True)+h[i:]
j=inst2.rfind('</x-dc>'); inst2=inst2[:j].rstrip()
# overlay must sit inside root: append before the closing of the root div
root_close=inst2.rfind('</div>')
inst2=inst2[:root_close]+DLG+inst2[root_close:]+'\n</x-dc>'+h[h.rfind('</x-dc>')+7:]
# icon sheet
def ic(sz,r,extra=''): return f'<img src="{ICON}" alt="" style="width:{sz}px;height:{sz}px;border-radius:{r}px;{extra}">'
SH='box-shadow:0 0 0 3px #EDE6F9,0 14px 30px rgba(36,15,96,.14)'
lab=lambda t:f'<div style="font:700 16px Alexandria,sans-serif;color:#706781;margin-top:12px;text-align:center">{t}</div>'
sheet=('<div dir="rtl" style="width:1280px;height:720px;position:relative;overflow:hidden;font-family:Alexandria,sans-serif;background:#fff;color:#262039">'
 '<h1 style="position:absolute;top:34px;right:48px;margin:0;font-family:\'Baloo Bhaijaan 2\',Alexandria,sans-serif;font-weight:800;font-size:34px;color:#240F60">أيقونة التطبيق</h1>'
 '<p style="position:absolute;top:84px;right:48px;margin:0;font:500 18px Alexandria,sans-serif;color:#706781">شعار تساوي كما هو، على خلفية فاتحة هادئة. الشعار يشغل ٥٦٪ من العرض ليبقى داخل المنطقة الآمنة.</p>'
 f'<div style="position:absolute;top:150px;right:48px;text-align:center">{ic(360,80,SH)}{lab("الأيقونة (٥١٢)")}</div>'
 f'<div style="position:absolute;top:150px;right:470px;text-align:center">{ic(360,180,SH)}{lab("عند القصّ الدائري (maskable)")}</div>'
 f'<div style="position:absolute;top:150px;left:48px;width:330px;display:flex;flex-direction:column;gap:22px;align-items:center"><div style="display:flex;align-items:flex-end;gap:22px"><div style="text-align:center">{ic(120,28,SH)}{lab("١٩٢")}</div><div style="text-align:center">{ic(72,17,SH)}{lab("٩٦")}</div><div style="text-align:center">{ic(40,10,SH)}{lab("٤٨")}</div></div>'
 f'<div style="background:#240F60;border-radius:36px;padding:26px 30px 18px;width:100%;box-sizing:border-box;display:flex;flex-direction:column;align-items:center">{ic(96,22)}<div style="font:700 17px Alexandria,sans-serif;color:#fff;margin-top:10px">عالم تساوي</div></div>{lab("على الشاشة الرئيسية")}</div>'
 '</div>')
sheet=h[:h.find('<div dir="rtl" style="width:1280px')]+sheet+h[h.find('</x-dc>'):]
out={'Inst-1':inst1,'Inst-2':inst2,'Icon-1':sheet}
T={'Inst-1':'تثبيت ١ — ركن الأهل: بطاقة «ثبّت عالم تساوي»','Inst-2':'تثبيت ٢ — خطوات الآيفون والآيباد','Icon-1':'أيقونة التطبيق'}
X={'Inst-1':1360,'Inst-2':2720,'Icon-1':4080}
c=json.load(open(P+'canvas.json'))
for k_,v in out.items():
    open(P+k_+'.dc.html','w',encoding='utf-8').write(v)
    n=k_+'.dc.html'
    c['boards'][n]={"h":720,"page":"parents","title":T[k_],"w":1280,"x":X[k_],"y":2040}
    if n not in c['order']: c['order'].append(n)
json.dump(c,open(P+'canvas.json','w'),ensure_ascii=False,indent=1)
