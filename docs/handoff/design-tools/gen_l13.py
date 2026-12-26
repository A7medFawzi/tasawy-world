import re
P='/home/claude/canvas/project/'
def div_span(s,start):
    # return end index of div starting at start
    i=start; depth=0
    for m in re.finditer(r'<(/?)div\b',s[start:]):
        if m.group(1)=='': depth+=1
        else:
            depth-=1
            if depth==0:
                e=start+m.end(); return s.index('>',e)+1
    raise ValueError
def replace_panel(s,new):
    st=s.index('<div style="position:absolute;top:110px;right:404px;left:40px')
    return s[:st]+new+s[div_span(s,st):]
def set_bubble(s,speaker,text,counter):
    s=re.sub(r'(<b style="font-weight:800;color:#6D2EC1;font-size:19px">)[^<]*(</b>)',r'\g<1>'+speaker+r'\2',s,count=1)
    s=re.sub(r'(<span style="margin-right:auto;background:#F8F6FC;border-radius:999px;padding:4px 12px;font-size:14px;color:#706781;font-weight:500">)[^<]*(</span>)',r'\g<1>'+counter+r'\2',s,count=1)
    s=re.sub(r'(<p style="margin:0;font-size:2\dpx;line-height:1.85;font-weight:700;color:#240F60">)[^<]*(</p>)',r'\g<1>'+text+r'\2',s,count=1)
    return s
PANEL='<div style="position:absolute;top:110px;right:404px;left:40px;height:{h}px;box-sizing:border-box;background:#fff;border-radius:34px;padding:30px 36px;box-shadow:0 8px 0 #DCD1EE,0 24px 50px rgba(36,15,96,.12);display:flex;flex-direction:column;gap:18px">{body}</div>'
H2='<h2 style="margin:0;font-family:\'Baloo Bhaijaan 2\',Alexandria,sans-serif;font-weight:800;font-size:{fs}px;line-height:1.6;color:#240F60">{t}</h2>'
SMILE=['01010','10101','00000','10001','01110']
WOW  =['01010','01010','00000','01110','01110']
SAD  =['01010','01010','00000','01110','10001']
def lamps(pat,cell,gap,on='#F4ECFF',off='#3B2C6E',glow=True,bg='#1E1446',pad=14,rad=22):
    cells=''.join(f'<span style="width:{cell}px;height:{cell}px;border-radius:50%;background:{on if c=="1" else off};{"box-shadow:0 0 %dpx %s;"%(cell//2,"#B79BFF") if (c=="1" and glow) else ""}"></span>' for r in pat for c in r)
    return f'<div style="display:grid;grid-template-columns:repeat(5,{cell}px);gap:{gap}px;direction:ltr;background:{bg};padding:{pad}px;border-radius:{rad}px">{cells}</div>'
NUMS='font:800 {f}px Alexandria,sans-serif;'
def numgrid(pat,cell,f,lit_rows=None,mode='draw'):
    out=''
    for ri,r in enumerate(pat):
        for c in r:
            if c=='1' and (lit_rows is None or ri in lit_rows):
                st=f'background:#FFBE21;border:2px solid #E09A00;color:#240F60'
            elif c=='1':
                st=f'background:#fff;border:2px solid #E09A00;color:#240F60'
            else:
                st=f'background:#F3EFFA;border:2px solid #DCD1EE;color:#B5ABC9'
            out+=f'<div style="width:{cell}px;height:{cell}px;box-sizing:border-box;border-radius:10px;{st};display:grid;place-items:center;font:800 {f}px Alexandria,sans-serif">{c}</div>'
    return f'<div style="display:grid;grid-template-columns:repeat(5,{cell}px);gap:6px;direction:ltr">{out}</div>'

# ---------- L13-03 ----------
s=open(P+'L13-03.dc.html').read()
s=s.replace('<title>الدرس 1.3 — الشريحة 3: المصباح</title>','<title>الدرس 1.3 — الشريحة 3: وجه ساوي عن قرب</title>')
zoom=('<div style="flex:1.25;position:relative;background:#F1EEF6;border:3px solid #DCD1EE;border-radius:28px;height:300px">'
 '<div style="position:absolute;right:22px;top:40px;width:210px;height:210px;border-radius:50%;background:#EDE6F9;display:grid;place-items:center;overflow:hidden">'
 '<img src="/_blob/ade2ad1454fa67c17ff62701128ffeef" alt="وجه ساوي" style="height:190px"></div>'
 # magnifier
 '<div style="position:absolute;left:26px;top:34px;width:212px;height:212px;border-radius:50%;border:8px solid #6D2EC1;box-sizing:border-box;background:#1E1446;display:grid;place-items:center;box-shadow:0 6px 0 #DCD1EE">'
 + lamps(SMILE,22,9,bg='transparent',pad=0) + '</div>'
 '<div style="position:absolute;left:206px;top:212px;width:64px;height:16px;border-radius:8px;background:#6D2EC1;transform:rotate(40deg)"></div>'
 '<svg width="70" height="40" viewBox="0 0 70 40" aria-hidden="true" style="position:absolute;left:236px;top:110px"><path d="M66 20H10M22 8L8 20l14 12" fill="none" stroke="#6D2EC1" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>'
 '</div>')
lamp=('<div style="flex:1;position:relative;background:#FFF3CF;border:3px solid #FFBE21;border-radius:28px;height:300px;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px">'
 '<img src="/_blob/37ca35c4f791aea2bae2b79834bcbd9d" alt="مصباح مضاء" style="height:150px">'
 '<div style="font:800 64px/1 Alexandria,sans-serif;color:#240F60">1</div>'
 '<span style="font:800 22px \'Baloo Bhaijaan 2\',Alexandria,sans-serif;color:#240F60">مضاء</span>'
 '<span aria-hidden="true" style="position:absolute;top:58px;left:50%;width:120px;height:120px;margin-left:-60px;border-radius:50%;border:3px dashed #E09A00;opacity:.7"></span>'
 '</div>')
body=H2.format(fs=32,t='وجه ساوي عن قرب')+'<div style="display:flex;gap:20px;align-items:stretch">'+lamp+zoom+'</div>'
s=replace_panel(s,PANEL.format(h=440,body=body))
s=set_bubble(s,'ساوي','مضاء يعني واحد.','١ من ٣')
open(P+'L13-03.dc.html','w').write(s)

# ---------- L13-04 ----------
s=open(P+'L13-04.dc.html').read()
s=re.sub(r'<title>[^<]*</title>','<title>الدرس 1.3 — الشريحة 4: وجوه ساوي</title>',s)
def face_card(pat,label):
    return ('<div style="flex:1;background:#F8F6FC;border:3px solid #DCD1EE;border-radius:28px;padding:20px 12px;display:flex;flex-direction:column;align-items:center;gap:14px">'
            + lamps(pat,22,8) + f'<span style="font:800 24px \'Baloo Bhaijaan 2\',Alexandria,sans-serif;color:#240F60">{label}</span></div>')
body=H2.format(fs=30,t='كل وجه مصابيح مضاءة ومطفأة')+'<div style="display:flex;gap:18px">'+face_card(SMILE,'سعيد')+face_card(WOW,'متعجب')+face_card(SAD,'حزين')+'</div>'
s=replace_panel(s,PANEL.format(h=400,body=body))
open(P+'L13-04.dc.html','w').write(s)

# ---------- L13-05 ----------
s=open(P+'L13-05.dc.html').read()
s=re.sub(r'<title>[^<]*</title>','<title>الدرس 1.3 — الشريحة 5: ارسم ابتسامة لساوي</title>',s)
s=s.replace('ارسم قلبًا بالأصفار والآحاد!','ارسم ابتسامة لساوي!')
# grid: in progress -> eyes + left corner of mouth
prog=['01010','10101','00000','10000','01000']
st=s.index('<div style="display:grid;grid-template-columns:repeat(5,64px)')
s=s[:st]+numgrid(prog,64,26)+s[div_span(s,st):]
open(P+'L13-05.dc.html','w').write(s)

# ---------- L13-06 ----------
s=open(P+'L13-06.dc.html').read()
s=re.sub(r'<title>[^<]*</title>','<title>الدرس 1.3 — الشريحة 6: أي وجه هو؟</title>',s)
rows=''
for ri in range(5):
    pressed = True
    rows+=(f'<div style="width:50px;height:50px;box-sizing:border-box;border-radius:50%;background:#6D2EC1;display:grid;place-items:center;box-shadow:0 4px 0 #240F60">'
           '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg></div>')
rowbtns=f'<div style="display:grid;grid-template-rows:repeat(5,50px);gap:6px">{rows}</div>'
def opt(pat,label,correct=False):
    b='#16A36F' if correct else '#DCD1EE'
    bg='#E6F7EF' if correct else '#fff'
    return (f'<div style="flex:1;background:{bg};border:3px solid {b};border-radius:24px;padding:14px 8px;display:flex;flex-direction:column;align-items:center;gap:10px;box-shadow:0 5px 0 {b}">'
            + lamps(pat,13,5,pad=10,rad=14) + f'<span style="font:800 20px \'Baloo Bhaijaan 2\',Alexandria,sans-serif;color:#240F60">{label}</span></div>')
opts='<div style="flex:1;display:flex;gap:12px">'+opt(WOW,'متعجب',True)+opt(SMILE,'سعيد')+opt(SAD,'حزين')+'</div>'
body=(H2.format(fs=28,t='ساوي يرسل لك وجهًا بالأرقام. أي وجه هو؟')+
      '<div style="display:flex;gap:16px;align-items:center">'+rowbtns+numgrid(WOW,50,21)+opts+'</div>')
s=replace_panel(s,PANEL.format(h=480,body=body))
s=set_bubble(s,'ساوي','أحسنت! قرأت لغة الكمبيوتر وحوّلتها إلى صورة.','')
s=s.replace('<span style="margin-right:auto;background:#F8F6FC;border-radius:999px;padding:4px 12px;font-size:14px;color:#706781;font-weight:500"></span>','')
open(P+'L13-06.dc.html','w').write(s)

# ---------- L13-08 ----------
s=open(P+'L13-08.dc.html').read()
s=re.sub(r'<title>[^<]*</title>','<title>الدرس 1.3 — الشريحة 8: تأمل</title>',s)
s=s.replace('انظر إلى أيّ شاشة في بيتك عن قرب، دون أن تلمسها.','فكّر: أين ترى في بيتك صورة مصنوعة من مربعات صغيرة؟')
st=s.index('<div style="display:grid;grid-template-columns:repeat(5,14px)')
tiles=''.join(f'<span style="width:22px;height:22px;background:{"#D9C2A3" if (i//4+i%4)%2 else "#F2E6D3"}"></span>' for i in range(16))
note=''.join('<span style="width:14px;height:14px;border:1px solid #BFD6EE;background:%s"></span>'%('#6D2EC1' if c=='1' else '#fff') for r in SMILE for c in r)
pics=('<div style="display:flex;gap:10px;flex:none">'
      f'<div style="display:grid;grid-template-columns:repeat(4,22px);border-radius:8px;overflow:hidden">{tiles}</div>'
      f'<div style="display:grid;grid-template-columns:repeat(5,14px);padding:7px;background:#fff;border:2px solid #BFD6EE;border-radius:8px;direction:ltr">{note}</div></div>')
s=s[:st]+pics+s[div_span(s,st):]
s=s.replace('هل ترى أنها مصنوعة من نقاط صغيرة؟ لا تحتاج أن تكتب شيئًا هنا.','فكّر، ثم أخبر أحدًا من أسرتك. لا تحتاج أن تكتب شيئًا هنا.')
s=re.sub(r'(<p style="margin:0;font-size:26px;line-height:1.85;font-weight:700;color:#240F60">)[^<]*(</p>)',r'\1بلاط الأرض؟ ورقة الكراسة؟\2',s,count=1)
open(P+'L13-08.dc.html','w').write(s)
print('ok')
