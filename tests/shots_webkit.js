// Chromium vs WebKit screenshots (phone 390x844 + desktop, light + dark) → tests/out/cmp-*.png side-by-side.
const pw=require('playwright'),path=require('path'),fs=require('fs');const OUT=path.resolve(__dirname,'out');fs.mkdirSync(OUT,{recursive:true});
const URL='file://'+path.resolve(__dirname,'../src/built.html');
const cases=[['ph-l',{width:390,height:844},'light',['dash','math','set']],['ph-d',{width:390,height:844},'dark',['dash','phys']],['dt-l',{width:1280,height:800},'light',['dash']],['dt-d',{width:1280,height:800},'dark',['math']]];
(async()=>{const shots={};for(const br of ['chromium','webkit']){const b=await pw[br].launch();
for(const [tag,vp,scheme,pages] of cases){const c=await b.newContext({viewport:vp,colorScheme:scheme,deviceScaleFactor:1,isMobile:br=='chromium'&&vp.width<500,hasTouch:vp.width<500});const p=await c.newPage();const e=[];p.on('pageerror',x=>e.push(x.message));
await p.goto(URL);await p.waitForTimeout(400);for(const pg of pages){await p.evaluate(g=>__mx.go(g,{}),pg);await p.waitForTimeout(250);const f=`${OUT}/${br}-${tag}-${pg}.png`;await p.screenshot({path:f});(shots[tag+'-'+pg]??={})[br]=f}
if(e.length)console.log(br,tag,'ERRORS',e);await c.close()}await b.close()}
const b=await pw.chromium.launch();const p=await b.newPage();
for(const [k,v] of Object.entries(shots)){const ph=k.startsWith('ph');await p.setViewportSize({width:ph?800:1300,height:ph?860:420});
await p.setContent(`<body style="margin:0;display:flex;gap:10px;background:#888">${['chromium','webkit'].map(br=>`<div style="flex:1"><div style="font:12px sans-serif">${br}</div><img style="width:100%" src="data:image/png;base64,${fs.readFileSync(v[br]).toString('base64')}"></div>`).join('')}</body>`);
await p.screenshot({path:`${OUT}/cmp-${k}.png`,fullPage:true})}await b.close();console.log(Object.keys(shots).map(k=>'cmp-'+k).join(' '))})();
