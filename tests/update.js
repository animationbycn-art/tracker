// A new release must replace the old one via the "Update available" banner, even though hosting lets browsers cache for 10 min.
const pw=require('playwright'),fs=require('fs'),os=require('os'),path=require('path');
const D=fs.mkdtempSync(path.join(os.tmpdir(),'tracker-'));fs.cpSync(path.resolve(__dirname,'../dist'),D,{recursive:true});const srv=require('./serve')(8766,D);
(async()=>{const b=await pw[process.env.BROWSER||'chromium'].launch(),p=await (await b.newContext()).newPage();
await p.goto('http://localhost:8766/');await p.waitForFunction(()=>navigator.serviceWorker.controller);
const v=await p.evaluate(()=>{S.skills[0].name='Keep Me';R();return APP_VERSION});
for(const f of ['index.html','sw.js'])fs.writeFileSync(path.join(D,f),fs.readFileSync(path.join(D,f),'utf8').split(v).join('9.9.9-new'));
await p.evaluate(()=>navigator.serviceWorker.getRegistration().then(r=>r.update()));await p.waitForSelector('#upd button',{timeout:10000});
await Promise.all([p.waitForEvent('load'),p.click('#upd button')]);await p.waitForTimeout(500);
const r=await p.evaluate(()=>[APP_VERSION,S.skills[0].name,!!document.querySelector('#upd')]);const ok=r[0]=='9.9.9-new'&&r[1]=='Keep Me'&&!r[2];
console.log('update:',ok?'PASS':'FAIL',r);process.exitCode=ok?0:1;await b.close()})().catch(e=>{console.log('update: FAIL',e.message);process.exitCode=1}).finally(()=>{srv.close();fs.rmSync(D,{recursive:true,force:true});setTimeout(()=>process.exit(),300)});
