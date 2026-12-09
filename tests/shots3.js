const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
const c=await b.newContext({viewport:{width:820,height:1180},colorScheme:'dark'});const p=await c.newPage();const e=[];p.on('pageerror',x=>e.push(x.message));
await p.goto('file://'+require('path').resolve(__dirname,'../src/built.html')+'');await p.waitForTimeout(400);
await p.evaluate(()=>__mx.go('skills',{}));await p.waitForTimeout(300);await p.screenshot({path:'shots/x-ipad.png'});
await p.evaluate(()=>__mx.go('phys',{mv:'learn',ml:'p11_5'}));await p.waitForTimeout(300);await p.screenshot({path:'shots/x-ipad-lesson.png'});
console.log(e);await b.close()})();
