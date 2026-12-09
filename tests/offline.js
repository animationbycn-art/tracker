// dist/ served from localhost must work offline after first load, with data intact. BROWSER=webkit to try WebKit.
const pw=require('playwright');const srv=require('./serve')(8765);
(async()=>{const b=await pw[process.env.BROWSER||'chromium'].launch();const c=await b.newContext();const p=await c.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()=='error')errs.push(m.text())});
await p.goto('http://localhost:8765/');await p.evaluate(()=>navigator.serviceWorker.ready);
await p.waitForFunction(()=>navigator.serviceWorker.controller);
await p.evaluate(()=>{S.skills[0].name='Offline Check';R()});
const man=await p.evaluate(()=>fetch('manifest.webmanifest').then(r=>r.json()));
await c.setOffline(true);await p.reload();await p.waitForTimeout(500);
const name=await p.evaluate(()=>S.skills[0].name),txt=await p.evaluate(()=>document.querySelector('#main').innerText.length);
const ok=name=='Offline Check'&&txt>50&&man.display=='standalone'&&!errs.length;
console.log('offline:',ok?'PASS':'FAIL',{name,txt,display:man.display,errs});if(!ok)process.exitCode=1;await b.close();srv.close()})();
