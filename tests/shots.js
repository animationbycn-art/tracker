const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
const pages=['dash','skills','goals','prac','ana','math','phys'];
for(const [tag,vp,scheme] of [['ph-l',{width:390,height:844},'light'],['ph-d',{width:390,height:844},'dark'],['dt-l',{width:1280,height:800},'light']]){
const c=await b.newContext({viewport:vp,colorScheme:scheme});const p=await c.newPage();const e=[];p.on('pageerror',x=>e.push(x.message));
await p.goto('file://'+require('path').resolve(__dirname,'../src/built.html')+'');await p.waitForTimeout(400);
for(const pg of (tag=='ph-d'?['dash','math']:pages)){await p.evaluate(g=>__mx.go(g,{}),pg);await p.waitForTimeout(200);await p.screenshot({path:`shots/${tag}-${pg}.png`})}
if(e.length)console.log(tag,e);await c.close()}
await b.close()})();
