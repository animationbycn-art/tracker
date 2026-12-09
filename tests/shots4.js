const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const sc of ['light','dark']){const c=await b.newContext({viewport:{width:390,height:844},colorScheme:sc});const p=await c.newPage();const e=[];p.on('pageerror',x=>e.push(x.message));
await p.goto('file://'+require('path').resolve(__dirname,'../src/built.html')+'');await p.waitForTimeout(300);
await p.evaluate(()=>{const ids=S.skills.map(s=>s.id);for(let i=0;i<14;i++){for(let j=0;j<2;j++)S.sessions.push({id:'t'+i+j,sk:ids[(i+j)%ids.length],date:ago(i),min:20+((i*37+j*53)%70)})}R()});
for(const pg of ['dash','skills','ana']){await p.evaluate(g=>__mx.go(g,{}),pg);await p.waitForTimeout(300);await p.screenshot({path:`shots/d-${sc}-${pg}.png`,fullPage:pg=='dash'})}
await p.evaluate(()=>__mx.go('math',{}));await p.waitForTimeout(300);await p.screenshot({path:`shots/d-${sc}-math.png`});
console.log(sc,e);await c.close()}
await b.close()})();
