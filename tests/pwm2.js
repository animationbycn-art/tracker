const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:390,height:844}})).newPage();
await p.goto('file://'+require('path').resolve(__dirname,'../src/built.html')+'');await p.waitForTimeout(300);await p.evaluate(()=>__mx.useSub('math'));
for(const id of ['m6_1','m6_3','m7_1','m10_2','m10_5','m11_6']){await p.evaluate(i=>__mx.go('math',{mv:'learn',ml:i}),id);await p.waitForTimeout(100);console.log(id,(await p.evaluate(()=>document.querySelector('.lsn')?.innerText||document.body.innerText)).replace(/\s+/g,' ').slice(0,700));console.log()}
await b.close()})();
