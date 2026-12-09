/* ===== iOS 26 shell: 3-tab bar, floating glass toolbar, grouped sidebar, profile sheet ===== */
{
const LBL={dash:'Today',skills:'Skills',ana:'Analytics',prac:'Practice',math:'Mathematics',phys:'Physics',goals:'Goals',proj:'Projects',rew:'Rewards',set:'Settings'};
const TAB={dash:'dash',skills:'skills',math:'skills',phys:'skills',prac:'skills',ana:'ana'};
const icf=p=>`<svg width=24 height=24 viewBox="0 0 24 24" fill=currentColor>${p}</svg>`;
const TICO={
 dash:[ICO.dash,icf('<path d="M11.3 2.6a1 1 0 0 1 1.4 0l8.6 7.7c.4.3.7.8.7 1.3V20a1.5 1.5 0 0 1-1.5 1.5H15v-6.2h-6v6.2H3.5A1.5 1.5 0 0 1 2 20v-8.4c0-.5.3-1 .7-1.3z"/>')],
 skills:[ICO.skills,icf('<rect x=3 y=3 width=8 height=8 rx=2.4 /><rect x=13 y=3 width=8 height=8 rx=2.4 /><rect x=3 y=13 width=8 height=8 rx=2.4 /><rect x=13 y=13 width=8 height=8 rx=2.4 />')],
 ana:[ICO.ana,icf('<rect x=3.5 y=12 width=4 height=9 rx=1.4 /><rect x=10 y=6 width=4 height=15 rx=1.4 /><rect x=16.5 y=2.5 width=4 height=18.5 rx=1.4 />')]};
const PLUS='<svg width=20 height=20 viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=2.4 stroke-linecap=round><path d="M12 5v14M5 12h14"/></svg>';
const PERSON='<svg width=22 height=22 viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=1.8 stroke-linecap=round><circle cx=12 cy=8.5 r=3.6 /><path d="M5 19.5c1.3-3.3 4-5 7-5s5.7 1.7 7 5"/></svg>';
const APPI='<svg width=16 height=16 viewBox="0 0 24 24" fill=none stroke=#fff stroke-width=2.6 stroke-linecap=round stroke-linejoin=round><path d="M4 17l5-5 4 4 7-8"/></svg>';
const chev=d=>`<svg width=14 height=14 viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=2.6 stroke-linecap=round stroke-linejoin=round><path d="${d?'M9 5l7 7-7 7':'M15 5l-7 7 7 7'}"/></svg>`;
window.skMove=(id)=>`<button class="b gi" data-a=mvu data-id=${id} aria-label="Move earlier" title="Move earlier">${chev(0)}</button><button class="b gi" data-a=mvd data-id=${id} aria-label="Move later" title="Move later">${chev(1)}</button>`;
const row=(id,sub)=>`<div class=it data-a=nav data-id=${id}><div class="ic sy">${ICO[id]||''}</div><div style="flex:1;min-width:0"><b>${LBL[id]}</b>${sub?`<div class=mu>${sub}</div>`:''}</div></div>`;
window.studyRows=()=>`<div class=sec>Study</div><div class="card lst">${row('math','Pre-Calculus 12 · lessons and practice')}${row('phys','Physics 12 · lessons and practice')}${row('prac','Typing and writing drills')}</div><div class=sec>Your skills</div>`;
const R0=R;
R=function(){R0();
 const pg=V.page,xx=xp(),LL=lvl(xx),aa=thr(LL),bb=thr(LL+1);
 const nv=id=>`<button class="nv ${pg==id?'on':''}" data-a=nav data-id=${id} ${pg==id?'aria-current=page':''}><span>${ICO[id]||''}</span>${LBL[id]}</button>`;
 $('#sb').innerHTML=`<div class=br><i>${APPI}</i>Skills Tracker</div>${['dash','skills','ana'].map(nv).join('')}<div class=sbh>Study</div>${['math','phys','prac'].map(nv).join('')}<div class=sbh>You</div>${['goals','proj','rew','set'].map(nv).join('')}<div class=sf data-a=nav data-id=rew><div class=row><b>Level ${LL}</b><span class=sp></span><span class=mu>${xx.toLocaleString()} XP</span></div>${bar((xx-aa)/(bb-aa))}</div>`;
 const tb=TAB[pg];
 $('#tabs').innerHTML=['dash','skills','ana'].map(id=>`<button class="nv ${tb==id?'on':''}" data-a=nav data-id=${id} ${tb==id?'aria-current=page':''}><span>${TICO[id][tb==id?1:0]}</span>${LBL[id]}</button>`).join('');
 $('#tabs').setAttribute('aria-label','Tabs');
 let t=$('#tlb');if(!t){t=document.createElement('div');t.id='tlb';document.body.append(t)}
 t.innerHTML=`<button class="gb" data-a=more aria-label="Profile and more" title="Profile and more">${PERSON}</button><button class="gb pr" data-a=log aria-label="Log session" title="Log session">${PLUS}</button>`;
 document.body.classList.toggle('tmr',!!S.timer);
};
A.more=()=>{const xx=xp(),LL=lvl(xx),aa=thr(LL),bb=thr(LL+1);
 ov(`<div class=md><div class=row><h3 style="margin:0">Profile</h3><span class=sp></span><button class="b gi" data-a=xc aria-label=Close>✕</button></div><div class=card style="margin:0" data-a=nav data-id=rew><div class=row><b>Level ${LL}</b><span class=sp></span><span class=mu>${xx.toLocaleString()} XP</span></div>${bar((xx-aa)/(bb-aa))}</div><div class=sbh style="padding-left:4px">Study</div><div class="card lst" style="margin:0">${['math','phys','prac'].map(id=>row(id)).join('')}</div><div class=sbh style="padding-left:4px">You</div><div class="card lst" style="margin:0">${['goals','proj','rew','set'].map(id=>row(id)).join('')}</div></div>`).onclick=e=>{if(e.target.className=='ov')close()};return 1};
}
