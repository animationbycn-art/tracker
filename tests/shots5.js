const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
const c=await b.newContext({viewport:{width:1280,height:800},colorScheme:'dark'});const p=await c.newPage();
await p.goto('file://'+require('path').resolve(__dirname,'../src/built.html')+'');await p.waitForTimeout(300);
await p.evaluate(()=>{const ids=S.skills.map(s=>s.id);for(let i=0;i<14;i++){for(let j=0;j<2;j++)S.sessions.push({id:'t'+i+j,sk:ids[(i+j)%ids.length],date:ago(i),min:20+((i*37+j*53)%70)})}R()});
await p.waitForTimeout(3500);await p.evaluate(()=>scrollTo(0,380));await p.waitForTimeout(300);await p.screenshot({path:'shots/e-dt-dark.png'});await b.close()})();
