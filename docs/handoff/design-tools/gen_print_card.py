HEAD=open('/home/claude/canvas/project/Badge-U2.dc.html').read().split('<div dir="rtl"')[0].replace('<title>ورقة الشارة للطباعة: الوحدة 2</title>','<title>طباعة بطاقة الترحيب (A4 طولي)</title>')
TAIL='''</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":905,"height":1280}}'>
class Component extends DCLogic {
renderVals() { return {}; }
}
</script>
</body>
</html>
'''
P='#6D2EC1'
star=lambda x,y,s,c: f'<svg width="{s}" height="{s}" viewBox="0 0 24 24" aria-hidden="true" style="position:absolute;left:{x}px;top:{y}px"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.2l7.1-.6z" fill="{c}"/></svg>'
drawing=f'''<svg width="725" height="420" viewBox="0 0 725 420" aria-hidden="true">
<path d="M0 105a90 90 0 0 0 95-95" fill="none" stroke="{P}" stroke-width="7" stroke-linecap="round"/>
<path d="M235 160l55-95 55 95z" fill="none" stroke="{P}" stroke-width="7" stroke-linejoin="round"/>
<rect x="235" y="170" width="110" height="160" fill="none" stroke="{P}" stroke-width="7" stroke-linejoin="round"/>
<path d="M500 35l17 38 41 4-31 27 9 41-36-21-36 21 9-41-31-27 41-4z" fill="none" stroke="{P}" stroke-width="7" stroke-linejoin="round"/>
<path d="M610 185l14 32 35 3-27 23 8 35-30-18-30 18 8-35-27-23 35-3z" fill="none" stroke="{P}" stroke-width="7" stroke-linejoin="round"/>
</svg>'''
body=f'''<div dir="rtl" style="width:905px;height:1280px;position:relative;overflow:hidden;box-sizing:border-box;background:#fff;font-family:Alexandria,sans-serif;color:#262039">
<div style="position:absolute;top:56px;right:60px;left:60px;display:flex;align-items:center;justify-content:space-between">
<img src="/_blob/3ef69733dd6bc414684853321e012a52" alt="تساوي" style="height:52px">
<span style="font:500 18px Alexandria,sans-serif;color:#706781">٦ ديسمبر ٢٠٢٦</span>
</div>
<div style="position:absolute;top:150px;right:60px;left:60px;display:flex;align-items:center;justify-content:center;gap:18px">
<svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.2l7.1-.6z" fill="#FFBE21"/></svg>
<h1 style="margin:0;font-family:'Baloo Bhaijaan 2',Alexandria,sans-serif;font-weight:800;font-size:38px;line-height:1.5;color:#240F60">رسمتُ هذه البطاقة بنفسي على الكمبيوتر!</h1>
<svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.2l7.1-.6z" fill="#FFBE21"/></svg>
</div>
<div style="position:absolute;top:262px;right:60px;left:60px;box-sizing:border-box;background:#FFFBF2;border:6px solid #FFBE21;border-radius:38px;padding:24px 24px 30px">
<div style="background:#fff;border:3px dashed #B9AFCB;border-radius:22px;height:470px;display:grid;place-items:center;overflow:hidden">{drawing}</div>
<p style="margin:26px 0 0;text-align:center;font:800 34px/1.5 'Baloo Bhaijaan 2',Alexandria,sans-serif;color:#240F60">أهلًا بك يا ساوي في حيّ المستكشفين!</p>
<p style="margin:10px 6px 0;font:700 26px Alexandria,sans-serif;color:#706781">من: <b style="color:{P}">فوزي صديقك</b></p>
</div>
<div style="position:absolute;top:990px;right:60px;left:60px;display:flex;align-items:center;justify-content:space-between">
<div>
<span style="display:block;font:700 20px/1.4 Alexandria,sans-serif;color:#706781;margin-bottom:14px">الرسّام</span>
<span style="display:inline-block;font:800 48px/1.7 'Baloo Bhaijaan 2',Alexandria,sans-serif;color:#240F60;border-bottom:4px solid #FFBE21;padding:0 4px 4px;min-width:260px">فوزي</span>
</div>
<svg width="120" height="120" viewBox="0 0 120 120" aria-hidden="true">
<circle cx="60" cy="52" r="40" fill="#FFF3CF" stroke="#FFBE21" stroke-width="6"/>
<path d="M60 30l7 15 16 1.4-12 10.6 3.7 15.8L60 64.5 45.3 72.8 49 57 37 46.4l16-1.4z" fill="#FFBE21"/>
<path d="M38 84l-10 30 16-8 10 12 8-28M82 84l10 30-16-8-10 12-8-28" fill="{P}"/>
</svg>
</div>
<p style="position:absolute;bottom:48px;right:60px;left:60px;margin:0;text-align:center;font:500 17px Alexandria,sans-serif;color:#706781">من درس «أرسم بالكمبيوتر» في عالم تساوي</p>
</div>
'''
open('/home/claude/canvas/project/Print-Card.dc.html','w').write(HEAD+body+TAIL)
