/* ===================== MATHEMATICS CENTRE: actions and integration ===================== */
function mdrop(){if(MS&&MS.view=='q'&&MS.qs.some(z=>z.st)){if(MS.cfg.mode=='exam')mexamEnd();mfinish()}MS=null}
function mcloseOv(o){o.onclick=e=>{if(e.target.className=='ov')close()};return o}
function mFormCard(f,bk){return`<div class="card mfc" style="box-shadow:none;background:var(--sf2)"><h4>${esc(f.t)}</h4><div class="fx mf" style="background:var(--sf)">${mt(f.x)}</div><div class=nt>${esc(f.n)}</div></div>`}
function mnewSess(c){const nolog=!!(S.timer&&S.timer.sk==mathSk().id);MS={sub:SUB,cfg:c,qs:[],i:0,t0:Date.now(),sec:0,view:'q',lives:3,streak:0,miss:0,lastBad:0,seen:new Set,nolog,last:null,logged:0,queue:[],foc:1}}
function mdo(c,list){V.mset={...MSET0(),...c};mdrop();mnewSess({...V.mset});MS.queue=list;MS.cfg.n=list.length;mnext();V.mv='prac'}
Object.assign(A,{
mv:e=>{V.mv=e.dataset.id;scrollTo(0,0)},
mch:e=>{V.mc=+e.dataset.id;V.mv='ch';scrollTo(0,0)},
mgo2:e=>{const g=G[e.dataset.id];mdrop();V.mset={...MSET0(),mode:'focus',ch1:g.ch,g:g.id};V.mv='prac';scrollTo(0,0)},
mpr:e=>{const m=e.dataset.mode;mdrop();V.mset={...MSET0(),mode:m};V.mv='prac';if(m=='mistakes'){mstart();if(MS)MS.foc=1}scrollTo(0,0)},
mrec:e=>{const open=mistakes().filter(x=>!x.res).length,r=recommend(MT().att,Date.now(),open)[+e.dataset.i];if(!r)return;mdrop();V.mset={...MSET0(),mode:r.mode||'focus',ch1:r.ch??0,g:r.g||'',df:r.df!=null?r.df:'auto'};V.mv='prac';mstart();if(MS)MS.foc=1;scrollTo(0,0)},
mpc:e=>{mdrop();V.mset={...MSET0(),mode:'focus',ch1:+e.dataset.id,g:''};V.mv='prac';scrollTo(0,0)},
mexam:e=>{mdrop();V.mset={...MSET0(),mode:'exam',chs:[+e.dataset.id],n:10,tl:30};V.mv='prac';scrollTo(0,0)},
mfx:e=>{V.mfc=+e.dataset.id;V.mv='formula';V.mq='';V.mbo=0;scrollTo(0,0)},
mmode:e=>{const m=e.dataset.id;V.mset={...(V.mset||MSET0()),mode:m};if(m=='exam')V.mset.n=V.mset.n>=8?V.mset.n:10;if(m=='speed'&&!V.mset.sl)V.mset.sl=120},
mchs:e=>{const c=V.mset,i=+e.dataset.id;c.chs=c.chs.includes(i)?(c.chs.length>1?c.chs.filter(z=>z!=i):c.chs):[...c.chs,i].sort()},
mset2:e=>{const v=e.dataset.v;V.mset[e.dataset.k]=/^\d+$/.test(v)?+v:v},
mgo:()=>{mstart();if(MS)MS.foc=1;scrollTo(0,0)},
mopt:e=>{const cu=mcur();if(cu.st&&MS.cfg.mode!='exam')return 1;cu.inp[+e.dataset.p]=+e.dataset.id;cu.warn=''},
msym:e=>{const part=e.closest('.mpart'),inp=part&&part.querySelector('.mi');if(!inp||inp.disabled)return 1;const s=e.dataset.s;if(s=='no real solution'){inp.value=s}else{const a=inp.selectionStart??inp.value.length,b=inp.selectionEnd??a;inp.value=inp.value.slice(0,a)+s+inp.value.slice(b);const p=a+s.length-(s.endsWith('(')?0:0);inp.setSelectionRange(p,p)}inp.dispatchEvent(new Event('input',{bubbles:true}));MS.kbd=1;inp.focus();return 1},
mhint:()=>{const cu=mcur();cu.hint=Math.min(3,cu.q.h.length,(cu.hint||0)+1);MS.foc=0},
mref:()=>{const cu=mcur(),q=cu&&cu.q,ids=q?q.f:[],first=ids.map(i=>FMI[i]).filter(Boolean),rest=q?FM.filter(f=>f.ch==q.ch&&!ids.includes(f.id)):[];mcloseOv(ov(`<div class=md style="max-height:84vh;overflow:auto;width:min(560px,94vw)"><div class=row style="margin-bottom:10px"><h3 style="margin:0">Reference</h3><span class=sp></span><button class=b data-a=xc>Done</button></div>${first.length?`<div class=mu style="margin-bottom:6px">Relevant to this question</div>${first.map(mFormCard).join('')}`:''}${rest.length?`<div class=mu style="margin:10px 0 6px">${q?esc(CH[q.ch].n):'Formulas'}</div>${rest.map(mFormCard).join('')}`:''}</div>`));return 1},
mfm:e=>{const f=FMI[e.dataset.id];if(!f)return 1;mcloseOv(ov(`<div class=md style="width:min(520px,94vw)"><h3 style="margin-top:0">${esc(f.t)}</h3><div class="fx mf" style="font-size:22px;padding:14px;background:var(--sf2);border-radius:14px;overflow-x:auto">${mt(f.x)}</div><p class=mu style="line-height:1.55">${esc(f.n)}</p><div class=row style="gap:8px"><button class=b data-a=mfo data-id=${f.id}>Open in formula book</button><span class=sp></span><button class="b p" data-a=xc>Done</button></div></div>`));return 1},
mfo:e=>{close();V.mv='formula';V.mfc=-1;V.mq='';V.mbo=0;V.mhl=e.dataset.id},
mflag:()=>{const cu=mcur(),k=cu.q.g+'|'+cu.q.sd+'|'+cu.q.df,f=MT().fl;cu.flag=!cu.flag;if(cu.flag)f[k]=1;else delete f[k];MS.foc=0},
mskip:()=>{const cu=mcur();if(cu.st)return;cu.r={sc:0,ok:0,skipped:1,tag:'skipped',parts:cu.q.parts.map(()=>({ok:0,sc:0}))};finQ(cu);MS.foc=0},
msub:()=>{const cu=mcur();msubmit();if(MS.cfg.mode=='speed'&&cu.st&&MS.left>0){MS.i=MS.qs.length;mnext();MS.foc=1}else if(cu.st)MS.foc=0;else MS.foc=!cu.warn?0:1},
mnxt:()=>{if(MS.over){mfinish();scrollTo(0,0);return}mnext();MS.foc=1;scrollTo(0,0)},
mend:()=>{if(!MS)return;const s=MS;if(s.cfg.mode=='exam')mexamEnd();if(s.qs.some(z=>z.st)||s.cfg.mode=='exam'){mfinish()}else{MS=null;V.mset=V.mset||MSET0()}scrollTo(0,0)},
mnew:()=>{MS=null;scrollTo(0,0)},
mjump:e=>{MS.i=+e.dataset.id;MS.foc=0},mprev:()=>{if(MS.i>0)MS.i--},mnx2:()=>{if(MS.i<MS.qs.length-1)MS.i++},
mplot:()=>{const cu=mcur(),p=cu.q.parts.find(p=>p.ty=='expr');if(!p)return 1;GL.fns[0]={e:p.ex,on:1};GL.fns[1]={e:'',on:1};GL.tl=null;V.mv='graph';scrollTo(0,0)},
mretry:e=>{const x=mistakes().find(z=>z.key==e.dataset.k);if(!x)return 1;const ex=e.dataset.e=='1';mdo({mode:'mistakes'},[{g:x.g,df:x.df,sd:ex?x.sd:newSeed(),exact:ex?1:0}]);scrollTo(0,0)},
mres:e=>{const k=e.dataset.k,x=mistakes().find(z=>z.key==k),m=MT();m.mn[k]=m.mn[k]||{};m.mn[k].res=x&&x.res?0:1},
mfl2:e=>{const k=e.dataset.k,f=MT().fl;if(f[k])delete f[k];else f[k]=1},
nf:e=>{V.nf=e.dataset.id},
mbm:e=>{const b=MT().bm,i=e.dataset.id;if(b[i])delete b[i];else b[i]=1;const c=e.closest('.mfc');if(c&&!V.mbo){e.textContent=b[i]?'★':'☆';e.style.color=b[i]?'var(--or)':'';save();return 1}},
mfch:e=>{V.mfc=+e.dataset.id;V.mbo=0},mfbm:()=>{V.mbo=!V.mbo;V.mfc=-1},
mrng:e=>{V.mr=+e.dataset.id},
gz:e=>{const w=GL.win,id=e.dataset.id;if(id=='reset'){GL.win={x0:-8,x1:8,y0:-6,y1:6}}else{const f=id=='in'?.7:1/.7,cx=(w.x0+w.x1)/2,cy=(w.y0+w.y1)/2;w.x0=cx+(w.x0-cx)*f;w.x1=cx+(w.x1-cx)*f;w.y0=cy+(w.y0-cy)*f;w.y1=cy+(w.y1-cy)*f}glDraw();glSync();glAnalysis();return 1},
gon:e=>{const f=GL.fns[+e.dataset.id];f.on=f.on?0:1},gdel:e=>{GL.fns.splice(+e.dataset.id,1);if(GL.tl)GL.tl=null},gadd:()=>{GL.fns.push({e:'',on:1})},
gdeg:e=>{const d=+e.dataset.id;if(d!=GL.deg){GL.deg=d;GL.win=d?{x0:-360,x1:360,y0:-4,y1:4}:{x0:-8,x1:8,y0:-6,y1:6}}},
gtr:()=>{GL.par={a:1,b:1,c:0,d:0,k:GL.par.k}}
});
const _ini=INIT.math;INIT.math=()=>{_ini();if(V.mhl){const e=document.getElementById('f-'+V.mhl);if(e)e.scrollIntoView({block:'center'});setTimeout(()=>{V.mhl=null;document.querySelectorAll('.mfc.hl').forEach(z=>z.classList.remove('hl'))},1800)}};
P.math=()=>{useSub('math');return math()};P.phys=()=>{useSub('phy');return math()};INIT.phys=INIT.math;
const _nav=A.nav;A.nav=e=>{const to=e.dataset.id,ts=to=='phys'?'phy':to=='math'?'math':null;if(ts){if(MS&&MS.sub!=ts){useSub(MS.sub);A.mend()}const pr=V.page=='phys'?'phy':V.page=='math'?'math':null;if(pr!=ts){V.mv='home';V.mc=null;V.ml=null}}return _nav(e)};
window.mstat=mstat;window.mxp=mxp;
ACH.push(['Problem Solver','Answer 100 math questions correctly',s=>s.mq>=100,s=>s.mq,100],['Skill Mastery','Master 3 math skills',s=>s.mm>=3,s=>s.mm,3],['Sharp Eye','Resolve 10 mistakes in the notebook',s=>s.mr>=10,s=>s.mr,10],['Exam Ready','Score 80% on a math exam simulation',s=>s.mx>=80,s=>s.mx,80]);
window.__mx={ms:()=>MS,mt:MT,mistakes,mAll,G:()=>G,makeQ,grade,useSub,V:()=>V,R,go:(pg,o)=>{Object.assign(V,o||{});V.page=pg;R()}};
