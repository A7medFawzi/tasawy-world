import sys, math, json
exec(open('/home/claude/tools/gen_l11_base.py', encoding='utf-8').read())
exec(open('/home/claude/tools/gen_map.py', encoding='utf-8').read().split("body = ''")[0].split("AR = ")[0].split("\n",2)[2] if False else '')
AR = '٠١٢٣٤٥٦٧٨٩'
def ar(n): return ''.join(AR[int(c)] for c in str(n))
A='/home/claude/tasawy-assets/'
BL = json.load(open('/home/claude/tools/l2_blobs.json'))
BL.update({'bg_l2_map2_dark':'42752d119674b1259bdd4c91989cb64f','bg_l2_map2_lit':'b6731a1866b7ba970fa349ff225bad49'})
for k,v in BL.items():
    B[k]=v; L[k]=A+('backgrounds/' if k.startswith('bg_') else 'props/')+k+'.webp'
B['sawi_idle']='9df1daaf590ed3e55b04c80261915ce7'; L['sawi_idle']=A+'characters/sawi_idle.webp'
B['sawi_av']='4ed771c90dc9a901934750b7e4a1978a'; L['sawi_av']=A+'characters/sawi_avatar.webp'
S = 1280/1672.0
def lane(pts,xs):
    out=[]
    for x in xs:
        for (x0,y0),(x1,y1) in zip(pts,pts[1:]):
            if min(x0,x1)<=x<=max(x0,x1):
                t=(x-x0)/(x1-x0) if x1!=x0 else 0; out.append((x,y0+(y1-y0)*t)); break
    return out
def sp(a,b,n): return [a+(b-a)*i/(n-1) for i in range(n)]
L1=[(0,880),(300,872),(700,868),(1100,860),(1290,845)]
L2=[(1300,648),(1100,615),(700,598),(400,590)]
L3=[(380,392),(700,397),(1100,395),(1220,385)]
L4=[(1220,228),(900,222),(700,225),(600,232)]
RAW=lane(L1,sp(130,1200,8))+lane(L2,sp(1150,600,4))+lane(L3,sp(480,1130,6))+lane(L4,sp(1160,760,4))
POS=[(x*S,y*S) for x,y in RAW]
UNIT=[5]*8+[6]*4+[7]*6+[8]*4
CODES=['%s-%s'%(ar(u),ar(i)) for u,n in [(5,8),(6,4),(7,6),(8,4)] for i in range(1,n+1) for u in [u]]
DONE=int(os.environ.get('DONE','8')); CUR=DONE+1

LOCK = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="%s" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2.5"></rect><path d="M8 11V8a4 4 0 018 0v3"></path></svg>' % MUTED
STAR = '<svg width="%d" height="%d" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z" fill="%s" stroke="%s" stroke-width="1.4" stroke-linejoin="round"></path></svg>'
def station(i,x,y):
    n=i+1
    if n<=DONE: d,inner,bg,ring,sh=36,STAR%(20,20,'#fff','#fff'),GOLD,'#fff','#E09A00'; lab='الدرس %s، مكتمل'%CODES[i]
    elif n==CUR:
        d,inner,bg,ring,sh=54,'<span style="font:800 22px Alexandria,sans-serif;color:#fff">%s</span>'%ar(n),PUR,'#fff',INK+',0 0 0 10px rgba(109,46,193,.28)'; lab='الدرس %s، الدرس الحالي'%CODES[i]
    else: d,inner,bg,ring,sh=34,LOCK.replace('width="18" height="18"','width="16" height="16"'),'rgba(255,255,255,.92)','#fff',BORDER; lab='الدرس %s، مقفل'%CODES[i]
    return ('<button aria-label="%s" style="position:absolute;left:%dpx;top:%dpx;width:%dpx;height:%dpx;padding:0;border:3px solid %s;border-radius:50%%;background:%s;display:grid;place-items:center;box-shadow:0 3px 0 %s,0 6px 12px rgba(0,0,0,.28);box-sizing:border-box">%s</button>')%(lab,round(x-d/2),round(y-d/2),d,d,ring,bg,sh,inner)
def prop(k,cx,base,h,extra=''):
    wd,ht={'prop_swing_frame':(900,651),'prop_fountain_on':(900,842),'prop_fountain_dry':(900,790),'prop_tower_lit':(338,1100),'prop_tower_dark':(338,1100),'prop_library_lit':(1000,588),'prop_library_dark':(1000,591),'prop_stall':(781,900)}[k]
    w=h*wd/ht
    return '<img src="%s" alt="" style="position:absolute;left:%dpx;top:%dpx;height:%dpx;%s">'%(u(k),round(cx-w/2),round(base-h),h,extra)
def sh(cx,cy,rx): return '<div style="position:absolute;left:%dpx;top:%dpx;width:%dpx;height:%dpx;border-radius:50%%;background:rgba(0,0,0,.28);filter:blur(3px)"></div>'%(cx-rx,cy-8,rx*2,16)
def unitlabel(name,x,y,unit):
    knob='<span style="position:absolute;top:-9px;width:13px;height:13px;border-radius:50%%;background:#F2923A;box-shadow:inset -2px -2px 0 #D16F1C;%s"></span>'
    return ('<div aria-label="الوحدة %s: %s" style="position:absolute;left:%dpx;top:%dpx;width:150px;height:42px;box-sizing:border-box;background:#FBEAD2;border:5px solid #F2923A;border-radius:14px;box-shadow:0 3px 0 #C9651A,inset 0 2px 0 rgba(255,255,255,.6);display:grid;place-items:center;font:800 17px %s;color:#7A3B12;white-space:nowrap">%s%s%s</div>')%(ar(unit),name,x-75,y-21,HEAD,knob%'left:14px',knob%'right:14px',name)
def badge(unit,x,y,earned):
    fill,edge,ic=(GOLD,'#E09A00','#fff') if earned else ('#EFEAF6',BORDER,'#B9AFCB')
    return ('<div aria-label="شارة الوحدة %s%s" style="position:absolute;left:%dpx;top:%dpx;width:40px;height:46px"><svg width="40" height="46" viewBox="0 0 40 46" aria-hidden="true"><path d="M20 2l16 8v12c0 11-7 18-16 22C11 40 4 33 4 22V10z" fill="%s" stroke="%s" stroke-width="3" stroke-linejoin="round"></path><path d="M20 12l3.1 6.3 6.9 1-5 4.9 1.2 6.9L20 27.8l-6.2 3.3 1.2-6.9-5-4.9 6.9-1z" fill="%s"></path></svg></div>')%(ar(unit),'، حصلت عليها' if earned else '',x-20,y-23,fill,edge,ic)
# districts: (unit, circle centre display, lit?)
unit_done=lambda unit: DONE>=sum([8,4,6,4][:unit-4])
PA=(1445*S,745*S); PB=(250*S,505*S); PC=(1375*S,335*S); PD=(495*S,165*S)
unit_done=lambda unit: DONE>=sum([8,4,6,4][:unit-4])
def ell(cx,cy,rx,ry): return 'radial-gradient(ellipse %dpx %dpx at %dpx %dpx,#000 60%%,transparent 100%%)'%(rx*S,ry*S,cx*S,cy*S)
ZONES={5:[(1445,745,300,200)]+[(x,870,250,110) for x in (200,500,800,1100)],
       6:[(250,505,300,200)]+[(x,605,250,110) for x in (450,750,1050,1300)],
       7:[(1375,335,300,190)]+[(x,395,250,110) for x in (450,750,1050)],
       8:[(495,165,290,180),(690,60,120,90)]+[(x,225,250,110) for x in (800,1100)]}
lit1,lit2,lit3,lit4=[unit_done(n) for n in (5,6,7,8)]
masks=[ell(*z) for n in (5,6,7,8) if unit_done(n) for z in ZONES[n]]
body=''
if masks:
    m=','.join(masks)
    body+='<img src="%s" alt="" style="position:absolute;inset:0;width:1280px;height:720px;object-fit:cover;-webkit-mask-image:%s;mask-image:%s">'%(u('bg_l2_map2_lit'),m,m)
# landmarks (behind stations)
def lm(unit,dark,lit,cx,base,h,lit_ok):
    return prop(lit if lit_ok else dark,cx,base,h)
body+=sh(round(PA[0]-55),round(PA[1]+16),80)+prop('prop_swing_frame',PA[0]-55,PA[1]+16,115)
body+=prop('prop_fountain_on' if lit1 else 'prop_fountain_dry',PA[0]+65,PA[1]+16,90)
body+=sh(round(PB[0]),round(PB[1]+18),65)+prop('prop_tower_lit' if lit2 else 'prop_tower_dark',PB[0],PB[1]+18,270)
body+=sh(round(PC[0]),round(PC[1]+20),115)+prop('prop_library_lit' if lit3 else 'prop_library_dark',PC[0],PC[1]+20,150)
body+=sh(round(PD[0]),round(PD[1]+10),75)+prop('prop_stall',PD[0],PD[1]+10,125)
UL={5:('ساحة الألعاب',(PA[0]-24,PA[1]+68)),6:('برج الساعة',(PB[0]-24,PB[1]+66)),7:('المكتبة',(PC[0]-24,PC[1]+62)),8:('السوق',(PD[0]-24,PD[1]+50))}
for un,(nm,(x,y)) in UL.items(): body+=unitlabel(nm,round(x),round(y),un)
for i,(x,y) in enumerate(POS): body+=station(i,x,y)
body+=''.join(badge(un,x,y,unit_done(un)) for un,(x,y) in {n:(UL[n][1][0]+104,UL[n][1][1]) for n in UL}.items())
cx,cy=POS[CUR-1]; SH=96; SW=round(SH*269/495); SL=round(cx-SW-38); FEET=round(cy+26)
body+=('<div style="position:absolute;left:%dpx;top:%dpx;width:%dpx;height:10px;border-radius:50%%;background:rgba(0,0,0,.3)"></div><img src="%s" alt="ساوي واقف عند الدرس الحالي" style="position:absolute;left:%dpx;top:%dpx;height:%dpx">')%(SL+6,FEET-6,SW-12,u('sawi_idle'),SL,FEET-SH,SH)
body+=('<div style="position:absolute;top:22px;right:26px;display:flex;align-items:center;gap:12px;background:#fff;border-radius:999px;padding:5px 10px 5px 22px;box-shadow:0 4px 0 %s"><span aria-hidden="true" style="width:42px;height:42px;border-radius:50%%;background:#EDE6F9;overflow:hidden;display:block"><img src="%s" alt="" style="width:42px;height:42px;display:block"></span><b style="font:800 19px %s;color:%s">مدينة البلوكات</b><span style="width:2px;height:24px;background:#EDE6F9;border-radius:2px"></span><span aria-label="%s نجوم من ٢٢" style="display:flex;align-items:center;gap:6px">%s<b style="font:800 17px Alexandria,sans-serif;color:%s;line-height:1">%s من ٢٢</b></span></div>')%(BORDER,u('sawi_av'),HEAD,INK,ar(DONE),STAR%(22,22,GOLD,'#E09A00'),INK,ar(DONE))
body+=('<button style="position:absolute;top:22px;left:26px;display:flex;align-items:center;gap:8px;background:#fff;border:0;border-radius:999px;padding:11px 18px;box-shadow:0 4px 0 %s;font:700 16px Alexandria,sans-serif;color:%s">%s ركن الأهل</button>')%(BORDER,INK,LOCK)
out=('<div dir="rtl" style="width:1280px;height:720px;position:relative;overflow:hidden;font-family:Alexandria,sans-serif;color:#262039;background:#2B3350"><img src="%s" alt="خريطة مدينة البلوكات: طريق يمرّ بساحة الألعاب ثم برج الساعة ثم المكتبة ثم السوق" style="position:absolute;inset:0;width:1280px;height:720px;object-fit:cover">%s</div>')%(u('bg_l2_map2_dark'),body)
save('Map-L2','خريطة المستوى الثاني',out)
