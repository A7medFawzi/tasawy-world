import sys,glob,json,os
from playwright.sync_api import sync_playwright
JS = r"""
() => {
 const out=[]; const R=e=>e.getBoundingClientRect();
 const vis=e=>{const s=getComputedStyle(e);return s.display!='none'&&s.visibility!='hidden'&&+s.opacity>0.05};
 const all=[...document.querySelectorAll('body *')].filter(vis).filter(e=>!(e.tagName=='IMG'&&R(e).width>1200));
 const name=e=>(e.tagName+(e.className&&typeof e.className=='string'?'.'+e.className.split(' ')[0]:'')+':'+((e.innerText||e.alt||'').trim().slice(0,22)));
 const isLeaf=e=>{ if(e.tagName=='IMG') return true; if(e.tagName=='svg') return true; for(const n of e.childNodes){ if(n.nodeType==3&&n.textContent.trim()) return true;} return false;};
 const hasBox=e=>{const s=getComputedStyle(e); const bg=s.backgroundColor; const hb=bg&&bg!='rgba(0, 0, 0, 0)'&&bg!='transparent'; const bw=parseFloat(s.borderTopWidth)>0||parseFloat(s.borderLeftWidth)>0; return (hb||bw)&&R(e).width>60&&R(e).height>24;};
 // stage bounds
 for(const e of all){ if(!isLeaf(e)) continue; const r=R(e); if(r.width<2||r.height<2) continue;
   if(r.left<-1||r.top<-1||r.right>1281||r.bottom>721) out.push(['OUT_STAGE',name(e),Math.round(r.left),Math.round(r.top),Math.round(r.right),Math.round(r.bottom)]);
 }
 // leaf outside nearest box ancestor
 for(const e of all){ if(!isLeaf(e)) continue; const r=R(e); if(r.width<2) continue;
   let p=e.parentElement; while(p&&p!==document.body){ if(hasBox(p)){ const pr=R(p);
      if(r.left<pr.left-3||r.right>pr.right+3||r.top<pr.top-3||r.bottom>pr.bottom+3){ 
        // ignore if ancestor chain has absolute position between (decorative) - still report
        out.push(['OUT_BOX',name(e),name(p),Math.round(r.left-pr.left),Math.round(pr.right-r.right),Math.round(r.top-pr.top),Math.round(pr.bottom-r.bottom)]);}
      break;} p=p.parentElement; } }
 // text overflow
 for(const e of all){ if(!isLeaf(e)||e.tagName=='IMG'||e.tagName=='svg') continue; const s=getComputedStyle(e);
   if(e.scrollWidth>e.clientWidth+2&&e.clientWidth>0&&s.display!='inline') out.push(['TEXT_OVERFLOW_X',name(e),e.scrollWidth,e.clientWidth]);
   if(e.tagName!='H1'&&e.scrollHeight>e.clientHeight+3&&e.clientHeight>0&&s.display!='inline') out.push(['TEXT_OVERFLOW_Y',name(e),e.scrollHeight,e.clientHeight]); }
 // leaf overlaps
 const leaves=all.filter(isLeaf).filter(e=>e.tagName!='svg').map(e=>[e,R(e)]).filter(x=>x[1].width>4&&x[1].height>4);
 for(let i=0;i<leaves.length;i++)for(let j=i+1;j<leaves.length;j++){ const [a,ra]=leaves[i],[b,rb]=leaves[j]; if(a.contains(b)||b.contains(a)) continue;
   const ox=Math.min(ra.right,rb.right)-Math.max(ra.left,rb.left), oy=Math.min(ra.bottom,rb.bottom)-Math.max(ra.top,rb.top);
   if(ox>4&&oy>4){ const area=ox*oy, mn=Math.min(ra.width*ra.height,rb.width*rb.height); if(area/mn>0.15 && (a.tagName!='IMG'||b.tagName!='IMG')) out.push(['OVERLAP',name(a),name(b),Math.round(ox),Math.round(oy)]); } }
 // short text wrapped
 for(const e of all){ for(const n of e.childNodes){ if(n.nodeType!=3) continue; const t=n.textContent.trim(); if(!t) continue; const rg=document.createRange(); rg.selectNodeContents(n); const rs=[...rg.getClientRects()].filter(x=>x.width>1); const tops=new Set(rs.map(x=>Math.round(x.top/6))); if(tops.size>1&&t.length<=14) out.push(['WRAPPED_SHORT',name(e),t]); } }
 for(const e of all){ if(e.tagName!='SPAN'&&e.tagName!='DIV') continue; const cs=getComputedStyle(e); if(cs.display=='inline'&&e.getClientRects().length>1&&(e.innerText||'').length<14) out.push(['WRAPPED_INLINE',name(e)]); }
 // leaf clipped by any overflow-hidden ancestor or large panel
 for(const e of all){ if(!isLeaf(e)) continue; const r=R(e); if(r.width<2) continue; let p=e.parentElement; let k=0; while(p&&p!==document.body){ const pr=R(p); const s=getComputedStyle(p); const big=pr.width>=240&&pr.height>=120; const bg=s.backgroundColor; const hb=(bg&&bg!='rgba(0, 0, 0, 0)')||parseFloat(s.borderTopWidth)>0; if((s.overflow!='visible'||(big&&hb))&&p.tagName!='HTML'){ if(r.left<pr.left-2||r.right>pr.right+2||r.top<pr.top-2||r.bottom>pr.bottom+2) out.push(['LEAF_OUT_PANEL',name(e),name(p),Math.round(r.left-pr.left),Math.round(pr.right-r.right),Math.round(r.top-pr.top),Math.round(pr.bottom-r.bottom)]);} p=p.parentElement; } }
 return out; }
"""
files=sorted(glob.glob(sys.argv[1]+'/*.html'))
res={}
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':1280,'height':720})
    for f in files:
        pg.goto('file://'+f); pg.wait_for_timeout(250)
        res[os.path.basename(f)]=pg.evaluate(JS)
    b.close()
json.dump(res,open('/tmp/audit.json','w'),ensure_ascii=False)
for k,v in res.items():
    print(k,len(v))
