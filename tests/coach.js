// Skill map, check-up, try-first hint, tutor copy, "go back to" recommendations. BROWSER=webkit to try WebKit.
const pw=require('playwright'),path=require('path'),fs=require('fs');const OUT=path.resolve(__dirname,'out');fs.mkdirSync(OUT,{recursive:true});
(async()=>{const b=await pw[process.env.BROWSER||'chromium'].launch();let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
for(const [tag,vp,scheme] of [['ph-l',{width:390,height:844},'light'],['ph-d',{width:390,height:844},'dark'],['dt-l',{width:1280,height:800},'light'],['dt-d',{width:1280,height:800},'dark']]){
const c=await b.newContext({viewport:vp,colorScheme:scheme}),p=await c.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()=='error')errs.push(m.text())});
await p.addInitScript(()=>{window.__clip='';Object.defineProperty(navigator,'clipboard',{value:{writeText:t=>(window.__clip=t,Promise.resolve())},configurable:true})});
await p.goto('file://'+path.resolve(__dirname,'../src/built.html'));
const wide=async n=>{ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),tag+' sideways scroll on '+n);await p.waitForTimeout(250);await p.screenshot({path:`${OUT}/coach-${tag}-${n}.png`})};
const text=()=>p.evaluate(()=>document.querySelector('#main').innerText);
for(const pg of ['math','phys']){await p.evaluate(g=>__mx.go(g,{mv:'home'}),pg);
const r=await p.evaluate(s=>{const G=__mx.G(),P=__mx.PRE[s],e=[],ex=g=>/^w_n?\d+$/.test(g);for(const [k,v] of Object.entries(P))for(const x of [k,...v.split(' ')])if(!G[x]||ex(x))e.push('bad id '+x);
try{for(const g in G)if(!ex(g)){const o=__mx.pathTo(g);if(o[o.length-1]!=g)e.push('goal not last '+g);o.forEach((x,i)=>(P[x]||'').split(' ').filter(Boolean).forEach(y=>{if(o.indexOf(y)>=i)e.push('order '+g)}))}}catch(x){e.push(x.message)}
for(const i of new Set(Object.values(G).map(g=>g.ch))){const l=__mx.checkList(i);if(!l.length||l.length>10||l.some(ex)||new Set(l).size!=l.length)e.push('check '+i+': '+l.length)}
for(const g in G)for(let d=0;d<4;d++){const q=__mx.makeQ(g,d,77+d),t=__mx.tutorText({q,inp:q.parts.map(()=>''),work:'',hint:0,st:0});if(/undefined|\[object|<\/?(b|i|sup|sub|br|span|div)\b/i.test(t.replace(/^[A-D]\) undefined$/m,'')))e.push('tutor text '+g+d);if(/SOLUTION FROM/.test(t)||q.st.some(s=>s.length>25&&t.includes(s)))e.push('tutor leak '+g+d)}
return e},pg=='phys'?'phy':'math');ok(!r.length,pg+' '+r.slice(0,6).join('; '))}
// physics work skills are ordinary skills
ok(await p.evaluate(()=>__mx.recsFor([{g:'w_work',ch:3,t:Date.now(),df:0,sc:1,ok:1}]).some(r=>r.g=='w_ke')),'work skills recommended');
// check-up: first right, second wrong, rest skipped
await p.evaluate(()=>__mx.go('math',{mv:'ch',mc:7}));await wide('chapter');await p.click('[data-a=mchk]');
ok(!await p.$('[data-a=mhint]')&&!await p.$('[data-a=mtut]'),'no help during check-up');
const n=await p.evaluate(()=>__mx.ms().cfg.n);
for(let i=0;i<n;i++){if(i==0){await p.evaluate(()=>{const m=__mx.ms(),q=m.qs[m.i];m.qs[m.i].inp=q.q.parts.map(x=>x.ty=='mc'?x.a.v:x.ex);__mx.R()});await p.click('[data-a=msub]');ok(await p.evaluate(()=>__mx.ms().qs[0].r.ok),'exemplar right')}else await p.click('[data-a=mskip]');await p.click('[data-a=mnxt]')}
const want=await p.evaluate(()=>__mx.ms().qs[1].q.nm);ok((await text()).includes('Start with '+want),'check-up start skill');await wide('checkup');
await p.click('[data-a=mmap]');ok((await text()).includes('Start here'),'map shows start');await wide('map');
await p.selectOption('[data-a2=mgoal]','l_graph');ok((await text()).includes('What this unlocks'),'goal change');
// practice: nudge, then hint, then tutor text
await p.click('[data-a=mbase]');await p.click('[data-a=mhint]');ok(await p.evaluate(()=>__mx.ms().qs[0].hint==0)&&/try first/i.test(await text()),'nudge first');await wide('nudge');
await p.click('[data-a=mhint]');ok(await p.evaluate(()=>__mx.ms().qs[0].hint==1),'second tap gives hint');
await p.click('[data-a=mtut]');let t=await p.evaluate(()=>__clip);ok(/ONE small hint/.test(t)&&/HINTS I HAVE/.test(t)&&!/CORRECT ANSWER/.test(t),'tutor text before');
await p.click('[data-a=mskip]');await p.click('[data-a=mtut]');t=await p.evaluate(()=>__clip);ok(/CORRECT ANSWER AND SOLUTION/.test(t),'tutor text after');if(tag=='ph-l')console.log('--- sample ---\n'+t+'\n---');
await p.click('[data-a=mnxt]');await p.click('[data-a=mskip]');ok(/Stuck\? This builds on/.test(await text())||await p.evaluate(()=>!__mx.PRE.math[__mx.ms().qs[0].q.g]),'tip after two misses');await wide('feedback');
await p.evaluate(()=>{const A=__mx.mt().att;for(let i=0;i<4;i++)A.push({g:'l_laws',ch:7,t:Date.now()+i,d:'2026-01-01',df:0,sc:0,ok:0,tag:'concept',s:5,h:0,m:'focus',sd:i,ph:'',ua:'',ca:''});__mx.go('math',{mv:'home'})});
const rc=await p.evaluate(()=>__mx.mRecs());ok(rc[0].kind=='base','go back recommendation first: '+JSON.stringify(rc.map(x=>x.title)));await wide('home');
const first=rc[0].g;await p.click('[data-a=mrec][data-i="0"]');ok(await p.evaluate(g=>__mx.ms().qs[0].q.g==g,first),'recommendation opens its skill');
await p.evaluate(()=>__mx.go('math',{mv:'ch',mc:7}));await p.click('[data-a=mexam]');await p.click('[data-a=mgo]');ok(!await p.$('[data-a=mtut]'),'no tutor copy in exam');
ok(!errs.length,tag+' '+errs.join('; '));await c.close()}
console.log('coach:',bad?'FAILED':'PASS');process.exitCode=bad?1:0;await b.close()})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
