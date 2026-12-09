/* ===================== LEARN TAB: lessons ===================== */
const lesAll=()=>LES[SUB]||[];
const lesDone=id=>!!(MT().les||{})[id];
function lessInfo(i){const L=lesAll().filter(z=>z.ch==i);if(!L.length)return'';return` · Lessons ${L.filter(z=>lesDone(z.id)).length}/${L.length}`}
const bd=s=>qh(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
function lesBlock(b){const t=b.indexOf('|'),k=t<0?'p':b.slice(0,t),r=t<0?b:b.slice(t+1);
switch(k){case'h':return`<h4 class=lsh>${bd(r)}</h4>`;
case'p':return`<p class=lsp>${bd(r)}</p>`;
case'k':return`<div class="lk"><div class=lkt>Key idea</div>${bd(r)}</div>`;
case'f':return`<div class="fx mf lf">${mt(r)}</div>`;
case'w':return`<div class="lw"><div class=lkt>Watch out</div>${bd(r)}</div>`;
case'i':return`<div class="li2"><div class=lkt>Investigate</div>${bd(r)}</div>`;
case'l':return`<ul class=ll>${r.split(';;').map(z=>`<li>${bd(z)}</li>`).join('')}</ul>`;
case'x':{const p=r.split('|'),st=(p[2]||'').split(';;');return`<div class="lx"><div class=lkt>Worked example · ${bd(p[0])}</div><div class=lxq>${bd(p[1])}</div><ol class=lxs>${st.map(z=>`<li>${bd(z)}</li>`).join('')}</ol></div>`}
case'c':{const p=r.split('|');return`<details class="lsc"><summary>${bd(p[0])}</summary><div>${bd(p[1]||'')}</div></details>`}}
return`<p class=lsp>${bd(b)}</p>`}
function mLearn(){const L=lesAll();if(V.ml){const l=L.find(z=>z.id==V.ml);if(l)return lesPage(l,L)}
const done=L.filter(z=>lesDone(z.id)).length;
return`<div class="card"><div class=row><div><h3 style="margin:0 0 4px">Lessons</h3><div class=mu>Work through each lesson like a class: read the idea, study the worked examples, then check yourself and practise. ${done} of ${L.length} complete.</div></div></div>${bar(L.length?done/L.length:0)}</div>`+CH.map((c,i)=>{const ls=L.filter(z=>z.ch==i);if(!ls.length)return'';const cd=ls.filter(z=>lesDone(z.id)).length;return`<div class="card"><div class=row><div class=mi2>${esc(c.ic)}</div><div style="flex:1;min-width:0"><h3 style="margin:0">${i+1}. ${esc(c.n)}</h3><div class=mu>${cd}/${ls.length} lessons complete</div></div></div><div style="margin-top:10px">${ls.map(l=>`<div class="mrow" data-a=mle data-id=${l.id}><div class=t><b>${esc(l.t)}</b><span>${esc(l.sum||'')}</span></div>${lesDone(l.id)?'<span class=tag>Done</span>':''}</div>`).join('')}</div></div>`}).join('')}
function lesPage(l,L){const i=L.indexOf(l),nx=L[i+1],pv=L[i-1],c=CH[l.ch],dn=lesDone(l.id),sks=(l.sk||[]).filter(g=>G[g]);const ms=mAll();
return`<div class=row style="margin-bottom:12px"><button class=b data-a=mlb>‹ All lessons</button><span class=sp></span><span class=mu>${esc(c.n)}</span></div><div class="card lsn"><div class=cap2>Lesson ${l.ch+1}.${(l.n||i+1)}</div><h2 class=lt2>${esc(l.t)}</h2>${l.b.map(lesBlock).join('')}</div>
<div class=card><h3 style="margin-top:0">Check what you learned</h3><div class=mu style="margin-bottom:10px">Practise this lesson’s skills. Your answers are graded and counted toward mastery.</div>${sks.map(g=>`<div class=mrow data-a=mgo2 data-id=${g}><div class=t><b>${esc(G[g].name)}</b><span>${esc(G[g].desc)}</span></div>${lvB(ms[g].lv)}<span class=mm>${pc(ms[g].acc)}</span></div>`).join('')}<div class=mact style="margin-top:12px"><button class="b ${dn?'':'p'}" data-a=mlc data-id=${l.id}>${dn?'✓ Completed · mark as not done':'Mark lesson complete'}</button></div></div>
<div class=row style="gap:8px;justify-content:space-between">${pv?`<button class=b data-a=mle data-id=${pv.id}>‹ ${esc(pv.t)}</button>`:'<span></span>'}${nx?`<button class="b p" data-a=mle data-id=${nx.id}>${esc(nx.t)} ›</button>`:'<span></span>'}</div>`}
Object.assign(A,{mle:e=>{V.ml=e.dataset.id;V.mv='learn';scrollTo(0,0)},mlb:()=>{V.ml=null;scrollTo(0,0)},mlc:e=>{const m=MT();m.les=m.les||{};const id=e.dataset.id;if(m.les[id])delete m.les[id];else{m.les[id]={d:day(),t:Date.now()};toast('Lesson complete')}}});

{const o=mChap;mChap=function(){const h=o(),i=V.mc??0,ls=lesAll().filter(z=>z.ch==i);if(!ls.length)return h;return h+`<div class=card><h3 style="margin-top:0">Lessons</h3>${ls.map(l=>`<div class="mrow" data-a=mle data-id=${l.id}><div class=t><b>${esc(l.t)}</b><span>${esc(l.sum||'')}</span></div>${lesDone(l.id)?'<span class=tag>Done</span>':''}</div>`).join('')}</div>`}}
