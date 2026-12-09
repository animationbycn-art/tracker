const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:390,height:844}})).newPage();const e=[];p.on('pageerror',x=>e.push(x.message));p.on('console',m=>{if(m.type()=='error')e.push(m.text())});
await p.goto('file://'+require('path').resolve(__dirname,'../src/built.html')+'');await p.waitForTimeout(300);
const ids=await p.evaluate(()=>{__mx.useSub('math');return 1});
let out=[];
for(const id of ['m0_3','m1_2','m2_5']){await p.evaluate(i=>__mx.go('math',{mv:'learn',ml:i}),id);await p.waitForTimeout(150);out.push(id+': '+(await p.evaluate(()=>document.body.innerText)).replace(/\s+/g,' ').slice(0,300))}
console.log(out.join('\n'));
for(const id of ['m6_3','m7_4','m8_3','m9_2','m10_5','m11_4','m11_6','m10_2']){await p.evaluate(i=>__mx.go('math',{mv:'learn',ml:i}),id);const t=await p.evaluate(()=>document.body.innerText);const m=t.match(/\\[a-zA-Z]+/g);console.log(id,m)};console.log(e);
await p.screenshot({path:'ml.png'});await b.close()})();
