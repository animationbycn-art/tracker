const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
for(const [name,vp] of [['d',{width:1280,height:900}],['m',{width:390,height:844}]]){
const p=await (await b.newContext({viewport:vp,deviceScaleFactor:1})).newPage();
p.on('pageerror',e=>errs.push(name+' '+e.message));p.on('console',m=>{if(m.type()=='error')errs.push(name+' '+m.text())});
await p.goto('file://'+require('path').resolve(__dirname,'../src/built.html')+'');await p.waitForTimeout(300);
await p.evaluate(()=>{__mx.go('phys')});await p.waitForTimeout(200);
await p.screenshot({path:`ph_${name}_home.png`});
console.log(name,'home:',(await p.evaluate(()=>document.querySelector('#main').innerText.slice(0,250).replace(/\n+/g,' | '))));
// Learn tab
await p.evaluate(()=>{__mx.go('phys',{mv:'learn'})});await p.waitForTimeout(100);
await p.screenshot({path:`ph_${name}_learn.png`});
await p.evaluate(()=>{__mx.go('phys',{mv:'learn',ml:'p0_4'})});await p.waitForTimeout(100);
await p.screenshot({path:`ph_${name}_lesson.png`,fullPage:false});
// practise a physics question: all generators answered via exemplar & wrong
const res=await p.evaluate(()=>{const o={ok:0,bad:[]};const g=__mx.G();for(const id of Object.keys(g)){for(let df=0;df<4;df++){const q=__mx.makeQ(id,df,123+df);const r=__mx.grade(q,q.parts.map(x=>x.ex));if(r.ok)o.ok++;else o.bad.push(id+df)}}return o});
console.log(name,'exemplars',JSON.stringify(res));
}
console.log('errors',errs);await b.close()})();
