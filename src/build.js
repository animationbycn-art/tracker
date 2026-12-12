const fs=require('fs'),path=require('path');const D=__dirname+'/';const OUT=__dirname+'/../index.html';
let h=fs.readFileSync(D+'index.base.html','utf8');
const rep=(a,b)=>{if(!h.includes(a))throw Error('missing: '+a.slice(0,70));h=h.replace(a,()=>b)};
const rd=f=>fs.readFileSync(D+f,'utf8');
rep("['prac','','Practice'],...NAV.slice(3)]","['prac','','Practice'],['math','','Mathematics'],['phys','','Physics'],...NAV.slice(3)]");
rep("ICO.proj=ico(","ICO.math=ico('<path d=\"M18 6H6l6 6-6 6h12\"/>');ICO.phys=ico('<circle cx=\"12\" cy=\"12\" r=\"2\"/><ellipse cx=\"12\" cy=\"12\" rx=\"9\" ry=\"4\"/><ellipse cx=\"12\" cy=\"12\" rx=\"9\" ry=\"4\" transform=\"rotate(60 12 12)\"/><ellipse cx=\"12\" cy=\"12\" rx=\"9\" ry=\"4\" transform=\"rotate(120 12 12)\"/>');ICO.proj=ico(");
rep("['goals','proj','rew','set'].map(id=>NAV2.find","['math','phys','goals','proj','rew','set'].map(id=>NAV2.find");
rep("Math.floor(streaks().best/7)*S.cfg.streakXp)","Math.floor(streaks().best/7)*S.cfg.streakXp+(typeof mxp=='function'?mxp():0))");
rep("ac:['writing','math','physics','chem'].reduce((a,k)=>a+(by[k]||0),0)}}","ac:['writing','math','physics','chem'].reduce((a,k)=>a+(by[k]||0),0),...(typeof mstat=='function'?mstat():{})}}");
rep("return`<div class=hd><div class=row><button class=b data-a=back>‹</button><div class=ic>${s.icon}</div>","return`<div class=hd><div class=row><button class=b data-a=back>‹</button><div class=ic>${s.icon}</div>");
rep("${(s.links||[]).length?`<div class=card><h3>Linked resources</h3>","${s.id=='math'?`<div class=card data-a=nav data-id=math style=\"cursor:pointer\"><div class=row><div><h3 style=\"margin:0 0 4px\">Pre-Calculus 12 (BC) practice centre</h3><div class=mu>${(S.mth?.att||[]).length} questions answered · randomized problems, graph lab, formula book and mistake notebook</div></div><span class=sp></span><span class=b>Open ›</span></div></div>`:''}${(s.links||[]).length?`<div class=card><h3>Linked resources</h3>");
rep("</style>","\n"+rd('m6_ui.css')+"\n"+rd('m8_ios.css')+"\n"+rd('m8b_glass.css')+"\n</style>");
rep('<div class=card><h3>Data</h3><p class=mu>Stored locally in this browser.</p><div class=row><button class=b data-a=bk>Backup / restore</button>','<div class=card><h3>Data</h3><p class=mu>Stored only on this device. Export a backup now and then, and before switching devices or browsers.</p><div class=row style="flex-wrap:wrap"><button class="b p" data-a=bkx>Export backup</button><button class=b data-a=bki>Restore backup</button>${localStorage.getItem(\'sdos1_undo\')?\'<button class=b data-a=bku>Undo last restore</button>\':\'\'}<button class=b data-a=bk>Copy / paste</button>');
rep('Reset all data</button></div></div>`}','Reset all data</button></div><p class=mu style="margin:12px 0 0">Tracker v${APP_VERSION}</p></div>`}');
const all=(a,c)=>{if(!h.includes(a))throw Error('missing: '+a.slice(0,70));h=h.split(a).join(c)};
all('class="card wd wz-${w.z}"','class="card wd wz-${w.z} wt-${w.t}"');
all('<h2>My Skills</h2>','<h2>Skills</h2>');
all('New skill</button></div><div class=sg>','New skill</button></div>${studyRows()}<div class=sg>');
all('<button class=b data-a=mvu data-id=${s.id}>\\u2190</button><button class=b data-a=mvd data-id=${s.id}>\\u2192</button>','${skMove(s.id)}');
all("document.title='Progress'","document.title='Skills Tracker'");
const strip=s=>s.replace("if(typeof module!='undefined')module.exports=M;","");
const js=['m1_core.js','m2_gen1.js','m3_gen2.js','m4_gen3.js','m4b_new.js','m5_logic.js'].map(f=>strip(rd(f))).join('\n');
const block="(function(){\n"+js+"\nconst {mt,qh,parse,ev,a2t,grade,pInt,pSet}=M;\n"+['m7_ui1.js',...fs.readdirSync(D).filter(f=>/^mp_.*\.js$/.test(f)).sort((a,b)=>a=='mp_core.js'?-1:b=='mp_core.js'?1:a.localeCompare(b)),...fs.readdirSync(D).filter(f=>/^ml_.*\.js$/.test(f)).sort(),'m7_ui2.js','m7_ui3.js','m7_ui4.js','m9_shell.js','m10_backup.js','m11_coach.js'].map(rd).join('\n')+"\nuseSub('math');\n})();\n";
const crypto=require('crypto');const HASH=crypto.createHash('sha1').update(fs.readdirSync(D).filter(f=>/\.(js|css|html)$/.test(f)&&!f.startsWith('built')).sort().map(rd).join('')).digest('hex').slice(0,8);
const VERSION=require('../package.json').version+'-'+HASH;
rep('<script>','<script>\nconst APP_VERSION='+JSON.stringify(VERSION)+';');
const i=h.lastIndexOf("\nR();");if(i<0)throw Error('no R()');h=h.slice(0,i)+"\n"+block+h.slice(i);
fs.writeFileSync(OUT,h);fs.writeFileSync(D+'built.html',h);
// syntax check script
const m=h.match(/<script>([\s\S]*)<\/script>/);fs.writeFileSync(D+'built_script.js',m[1]);console.log('ok',h.length);

// ---- dist/: installable offline web app (PWA) ----
{const DIST=path.join(__dirname,'../dist');fs.rmSync(DIST,{recursive:true,force:true});fs.mkdirSync(DIST+'/icons',{recursive:true});
const ICONS=path.join(__dirname,'../icons');for(const f of fs.readdirSync(ICONS))if(f.endsWith('.png'))fs.copyFileSync(path.join(ICONS,f),path.join(DIST,'icons',f));
const head='<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="icons/apple-touch-icon.png"><link rel="icon" href="icons/icon-192.png">'
 +'<meta name="theme-color" media="(prefers-color-scheme: light)" content="#f2f2f7"><meta name="theme-color" media="(prefers-color-scheme: dark)" content="#000000">'
 +'<meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Tracker"><meta name="apple-mobile-web-app-status-bar-style" content="default">';
const reg=`<script>if('serviceWorker' in navigator&&location.protocol.startsWith('http')){addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').then(r=>{
const show=w=>{if(document.getElementById('upd'))return;const d=document.createElement('div');d.id='upd';d.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:calc(90px + env(safe-area-inset-bottom,0px));z-index:99;background:var(--glass,#fff);-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);box-shadow:0 8px 30px rgba(0,0,0,.2);border-radius:999px;padding:10px 12px 10px 18px;display:flex;gap:12px;align-items:center;font:600 15px -apple-system,system-ui,sans-serif;color:var(--tx,#000)';
d.innerHTML='Update available <button style="border:0;border-radius:999px;padding:8px 14px;background:#007aff;color:#fff;font:inherit">Reload</button>';d.querySelector('button').onclick=()=>w.postMessage('skip');document.body.appendChild(d)};
if(r.waiting&&navigator.serviceWorker.controller)show(r.waiting);
r.addEventListener('updatefound',()=>{const w=r.installing;w.addEventListener('statechange',()=>{if(w.state=='installed'&&navigator.serviceWorker.controller)show(w)})});
setInterval(()=>r.update().catch(()=>{}),36e5)});
let done,had=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!had){had=true;return}if(!done){done=1;location.reload()}})})}</script>`;
let d=h.replace('<meta name="color-scheme" content="light dark">','<meta name="color-scheme" content="light dark">'+head);
const k=d.lastIndexOf('</body>');d=k<0?d+reg:d.slice(0,k)+reg+d.slice(k);
fs.writeFileSync(DIST+'/index.html',d);
fs.writeFileSync(DIST+'/manifest.webmanifest',JSON.stringify({name:'Tracker',short_name:'Tracker',id:'./',start_url:'./',scope:'./',display:'standalone',background_color:'#f2f2f7',theme_color:'#007aff',
 icons:[{src:'icons/icon-192.png',sizes:'192x192',type:'image/png'},{src:'icons/icon-512.png',sizes:'512x512',type:'image/png'},{src:'icons/icon-512.png',sizes:'512x512',type:'image/png',purpose:'maskable'}]},null,1));
const files=['./','index.html','manifest.webmanifest',...fs.readdirSync(DIST+'/icons').map(f=>'icons/'+f)];
fs.writeFileSync(DIST+'/sw.js',`// Generated by build.js — cache-first app shell; cache name changes every build.
const CACHE='tracker-${VERSION}',FILES=${JSON.stringify(files)};
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(async c=>{await c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})));const t=await (await c.match('index.html')).text();if(!t.includes(CACHE.slice(8))){await caches.delete(CACHE);throw Error('stale copy, will retry')}})));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!=CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data=='skip')self.skipWaiting()});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).catch(()=>r.mode=='navigate'?caches.match('index.html'):Response.error())))});
`);console.log('dist ok',VERSION)}
