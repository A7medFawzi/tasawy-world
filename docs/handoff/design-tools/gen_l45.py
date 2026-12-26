import re,json,sys
sys.path.insert(0,'/home/claude/tools')
import disable_next
P='/home/claude/canvas/project/'
base=open(P+'L45-04.dc.html',encoding='utf-8').read()
# 1) in-progress board: Next disabled
open(P+'L45-04.dc.html','w',encoding='utf-8').write(disable_next.fix(base))
COAT='/_blob/de98001f4cab37ac86a7776adfb288c0'; LIGHT='/_blob/b311e02063608444f4ace501fbd2dc90'
ARROW='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#B9AFCB" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"></path><path d="M11 6l-6 6 6 6"></path></svg>'
def build(cold):
    h=base
    # slot -> final chip
    slot='<span style="width:120px;height:36px;border-radius:14px;border:3px dashed #B9AFCB"></span>'
    assert slot in h
    chip='<span style="background:#E6F0FF;border:3px solid #7CA7E0;border-radius:14px;padding:7px 12px;font:800 16px Alexandria,sans-serif;color:#240F60;white-space:nowrap">أخرج إلى النزهة</span>'
    h=h.replace(slot,chip)
    # remove the tray chip
    tray=re.search(r'<div style="display:flex;gap:8px"><span style="background:#E6F0FF[^>]*>أخرج إلى النزهة</span></div>',h)
    h=h.replace(tray.group(0),'<div style="display:flex;gap:8px"></div>')
    # condition card: ran (check) or skipped (dim)
    cond='<span style="background:#FFF0E3;border:3px solid #FE7101;border-radius:14px;padding:7px 12px;font:800 16px Alexandria,sans-serif;color:#240F60;white-space:nowrap">إذا كان الجو باردًا، ألبس معطفًا</span>'
    assert cond in h
    if cold:
        new=cond.replace('white-space:nowrap">','white-space:nowrap;display:inline-flex;align-items:center;gap:8px;box-shadow:0 0 0 5px rgba(254,113,1,.22)"><span style="width:22px;height:22px;border-radius:50%;background:#16A36F;display:grid;place-items:center"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"></path></svg></span>',1).replace('</span>','</span>',1)
        new=new.rstrip()
        # close properly: original ends with text</span>; keep
    else:
        new=cond.replace('white-space:nowrap">','white-space:nowrap;opacity:.42;text-decoration:line-through;text-decoration-color:#B9AFCB">',1)
    h=h.replace(cond,new)
    # weather toggle states
    ON_COLD='<span style="display:flex;align-items:center;gap:6px;background:#E6F0FF;border-radius:999px;padding:5px 12px;font:800 15px Alexandria,sans-serif;color:#240F60">'
    OFF_SUN='<span style="display:flex;align-items:center;gap:6px;padding:5px 12px;font:800 15px Alexandria,sans-serif;color:#706781">'
    assert ON_COLD in h and OFF_SUN in h
    if not cold:
        h=h.replace(OFF_SUN,'<span style="display:flex;align-items:center;gap:6px;background:#FFF4D6;border-radius:999px;padding:5px 12px;font:800 15px Alexandria,sans-serif;color:#240F60">',1)
        h=h.replace(ON_COLD,OFF_SUN,1)
    # message
    old='بقيت بطاقة واحدة. ثم جرّب تغيير الطقس!'
    assert old in h
    h=h.replace(old,'روتين رائع! وانظر: لبست المعطف لأن الجو بارد.' if cold else 'روتين رائع! وانظر: الجو مشمس، فلم أحتج إلى المعطف.')
    # Sawi full body in place of plate
    plate=re.search(r'<div style="position:absolute;right:72px;bottom:30px;width:260px;height:260px;.*?</div>(?=<div style="position:absolute;top:110px;right:24px)',h,re.S)
    assert plate
    img='<img src="%s" alt="%s" style="position:absolute;bottom:30px;right:75px;height:320px">'%(COAT if cold else LIGHT,'ساوي يلبس المعطف' if cold else 'ساوي بلا معطف')
    h=h.replace(plate.group(0),img)
    # title/aria
    return h
for cold,name in ((True,'L45-04b'),(False,'L45-04c')):
    open(P+name+'.dc.html','w',encoding='utf-8').write(build(cold))
c=json.load(open(P+'canvas.json'))
src=c['boards']['L45-04.dc.html']
for n,t,dx in (('L45-04b.dc.html','4ب — نشاط أبني روتيني (بعد التشغيل: جو بارد)',1),('L45-04c.dc.html','4ج — نشاط أبني روتيني (بعد التشغيل: جو مشمس)',2)):
    c['boards'][n]=dict(src,title=t,y=src['y'])
    print(src)
print([k for k in c['boards'] if k.startswith('L45')], c['order'][:3] if isinstance(c['order'],list) else c['order'].keys())
json.dump(c,open(P+'canvas.json','w'),ensure_ascii=False,indent=1)
