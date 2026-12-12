/* ===================== COACH: skill map, chapter check-ups, copy for an AI tutor ===================== */
/* skill → skills it directly builds on. "Explain & justify" banks are left out on purpose. */
const PRE={math:{p_trans:'tr_refl',tr_eq:'p_trans',tr_dr:'p_trans',tr_inv:'tr_refl',tr_hlt:'cf_inv',
rd_graph:'p_trans',rd_trans:'p_trans rd_graph',rd_solve:'rd_graph',rd_sqrtf:'rd_graph tr_inv',rd_eq:'rd_trans tr_eq',
p_rem:'p_div',p_fact:'p_rem',p_zeros:'p_fact p_end',p_sym:'tr_refl',pe_solve:'p_fact pe_grp',pe_rrt:'p_fact',pe_model:'pe_solve',
t_quad:'t_rad',t_exact:'t_rad t_quad',t_appl:'t_exact',
tf_params:'p_trans t_rad',tf_graph:'tf_params',tf_write:'tf_params',tf_model:'tf_write',tf_solve:'t_exact',tf_roc:'tf_graph',
t_ident:'t_quad',t_comp:'t_exact t_ident',
e_graph:'e_laws p_trans',se_exp:'e_laws',e_growth:'e_laws',
l_eval:'e_laws',l_laws:'l_eval',l_graph:'l_eval e_graph',l_inv:'l_eval cf_inv',l_scale:'l_eval',se_log:'l_laws se_exp',se_logeq:'l_laws',se_app:'se_log e_growth',
r_simp:'pe_grp',r_dom:'pe_grp',r_asym:'r_dom r_simp',r_int:'r_dom',r_solve:'r_dom r_simp',
cf_dom:'cf_ops cf_comp rd_graph r_dom',cf_model:'cf_ops cf_comp',
pc_perm:'pc_fund',pc_comb:'pc_perm',pc_solve:'pc_perm pc_comb',pc_binom:'pc_comb',
pe_ineq:'pe_solve p_zeros',r_ineq:'r_solve pe_ineq',se_ineq:'se_log se_logeq',cf_beh:'p_end e_graph l_graph'},
phy:{k_avgv:'k_speed k_vec',k_accel:'k_speed',k_eq:'k_accel',k_fall:'k_eq',k_proj:'k_fall k_vec',k_rel:'k_vec',k_cons:'k_accel',
d_fnet:'k_accel',d_weight:'d_fnet',d_conn:'d_fnet',d_incline:'d_weight',d_fric:'d_weight',d_lift:'d_weight',d_equil:'k_vec d_weight',d_cons:'d_fnet',
c_basic:'k_accel',c_force:'c_basic d_fnet',c_vert:'c_force d_weight',c_grav:'d_weight',c_orbit:'c_force c_grav',c_cons:'c_force',
w_work:'d_fnet',w_ke:'w_work',w_pe:'w_work d_weight',w_cons:'w_ke w_pe',w_spring:'w_cons',w_shm:'w_spring',w_power:'w_work',w_cons_c:'w_cons',
m_imp:'d_fnet',m_cons:'m_imp',m_elas:'m_cons w_ke',m_2d:'m_cons k_vec',m_cons_c:'m_cons',
g_field:'c_grav',g_kepler:'c_orbit',g_pe:'c_grav w_cons',g_cons_c:'g_field',
e_coul:'e_charge',e_field:'e_coul',e_pot:'e_field w_work',e_mil:'e_field d_weight',e_move:'e_field k_proj',e_cons_c:'e_field',
b_charge:'e_charge c_force',b_select:'b_charge e_field',b_wire:'b_charge',b_induct:'b_charge',b_cons_c:'b_charge',
wv_interf:'wv_basic',wv_young:'wv_interf',wv_cons_c:'wv_basic',wv_slit:'wv_young',wv_grating:'wv_young',wv_film:'wv_interf',wv_polar:'wv_basic',wv_em:'wv_basic',wv_mich:'wv_interf',wv_cons2_c:'wv_slit',
rel_gamma:'k_speed',rel_time:'rel_gamma',rel_len:'rel_gamma',rel_en:'rel_gamma w_ke',rel_cons_c:'rel_time rel_len',
q_photon:'wv_basic',q_photoel:'q_photon w_ke',q_compton:'q_photon m_cons',q_dbl:'q_photon m_imp',q_ruth:'e_coul',q_bohr:'q_photon q_ruth',q_unc:'q_dbl',q_cons_c:'q_photoel',
n_decay:'n_nuc',n_act:'n_decay',n_mass:'n_nuc',n_part:'n_nuc',n_cons_c:'n_decay'}};
const preOf=g=>(PRE[SUB][g]||'').split(' ').filter(x=>x&&G[x]);
const depth=g=>{const p=preOf(g);return p.length?1+Math.max(...p.map(depth)):0};
const byDepth=ids=>ids.map((g,i)=>[g,depth(g),i]).sort((a,b)=>a[1]-b[1]||a[2]-b[2]).map(x=>x[0]);
/* everything a goal rests on, foundations first, goal last */
function pathTo(goal){const o=new Set();(function go(g){if(o.has(g))return;preOf(g).forEach(go);o.add(g)})(goal);return byDepth([...o])}
/* good enough to build on: practising level or better, or a good start on only a few questions */
const solid=m=>m.lv>=2||m.n>0&&m.n<4&&m.acc>=.75;
/* the most basic shaky skill underneath g, or null */
const gapUnder=g=>{const ms=mAll();return pathTo(g).slice(0,-1).find(x=>ms[x].n>0&&!solid(ms[x]))||preOf(g).find(x=>ms[x].n==0)||null};
function mRecs(){const att=MT().att,open=mistakes().filter(x=>!x.res).length,ms=mAll(),out=recommend(att,Date.now(),open),add=[];
out.filter(r=>r.kind=='weak').forEach(r=>{const g=gapUnder(r.g);if(!g||add.some(x=>x.g==g))return;add.push({p:r.p+1,kind:'base',g,ch:G[g].ch,title:'Go back to '+G[g].name,why:`${G[r.g].name} builds on this, and ${ms[g].n?'your answers here have been shaky':'you have not practised it yet'}.`,mode:'guided',df:0})});
return[...add,...out.filter(r=>!add.some(x=>x.g==r.g))].sort((a,b)=>b.p-a.p).slice(0,5)}
/* ---------- check-up ---------- */
const CHECK_MAX=10;
function checkList(ch){const own=byDepth(skillsOf(ch).map(g=>g.id).filter(g=>!isEx(g))).slice(0,CHECK_MAX);const ext=byDepth([...new Set(own.flatMap(preOf))].filter(g=>G[g].ch!=ch)).slice(0,2);return[...ext.slice(0,CHECK_MAX-own.length),...own]}
function checkGo(ids,ch){mdo({mode:'check',ch1:ch},ids.map(g=>({g,df:1,sd:newSeed()})));V.mset={...MSET0(),ch1:ch};scrollTo(0,0)}
function checkSum(){const qs=MS.qs.filter(z=>z.st);if(!qs.length)return'';const bad=qs.filter(z=>!z.r.ok),f=bad[0],ch=MS.cfg.ch1;
return`<div class=card><h3 style="margin-top:0">${f?'Start with '+esc(f.q.nm):'You’re ready to move on'}</h3><div class=mu>${f?'It is the most basic skill you missed, so fixing it first makes the others easier.':'You got every skill you answered right. One question each is only a quick look, so try harder questions next.'}</div>
<div style="margin-top:10px">${qs.map(z=>`<div class=mrow data-a=mgo2 data-id=${z.q.g}><div class=t><b>${esc(z.q.nm)}</b><span>${z.q.ch!=ch?'From '+esc(CH[z.q.ch].n):z.r.ok?'Looked solid':z.r.skipped?'Skipped':'Needs work'}</span></div><b style="color:var(--${z.r.ok?'gr':'or'})">${z.r.ok?'✓':'Practise'}</b></div>`).join('')}</div>
<div class=mact>${f?`<button class="b p" data-a=mbase data-id=${f.q.g}>Start here</button><button class=b data-a=mmap data-id=${f.q.g}>Skill map</button>`:`<button class="b p" data-a=mexam data-id=${ch}>Chapter exam</button>`}</div></div>`}
/* ---------- skill map ---------- */
const mapGoal=()=>{if(V.mgl&&G[V.mgl]&&!isEx(V.mgl))return V.mgl;const r=mRecs().find(x=>x.g&&!isEx(x.g));return r?r.g:Object.keys(G).find(g=>!isEx(g))};
function mMap(){const goal=mapGoal(),ms=mAll(),path=pathTo(goal),st=path.find(g=>!solid(ms[g])),next=Object.keys(PRE[SUB]).filter(g=>G[g]&&preOf(g).includes(goal));
return`<button class=b data-a=mv data-id=home style="margin-bottom:12px">‹ Overview</button><div class=card><h3 style="margin-top:0">Skill map</h3><div class=mu style="margin-bottom:12px">Pick a skill you want to get good at. The map shows what it builds on and where to start.</div>
<label>Goal<select class=msel data-a2=mgoal>${CH.map((c,i)=>`<optgroup label="${i+1}. ${esc(c.n)}">${skillsOf(i).filter(g=>!isEx(g.id)).map(g=>`<option value=${g.id} ${g.id==goal?'selected':''}>${esc(g.name)}</option>`).join('')}</optgroup>`).join('')}</select></label>
<div class=mact>${st?`<button class="b p" data-a=mbase data-id=${st}>Start here</button>`:`<button class="b p" data-a=mgo2 data-id=${goal}>Practise goal</button>`}<button class=b data-a=mchkp data-id=${goal}>Check me</button></div></div>
<div class="card cmap">${path.map(g=>{const ok=solid(ms[g]),p=preOf(g);return`<div class="cst ${ok?'ok':''} ${g==st?'now':''}" data-a=mgo2 data-id=${g}><i>${ok?'✓':''}</i><div class=t><b>${esc(G[g].name)}</b>${g==st?'<em>Start here</em>':g==goal?'<em>Goal</em>':''}<span>${p.length?'Builds on '+esc(p.map(x=>G[x].name).join(' and ')):'Foundation skill'}</span></div>${lvB(ms[g].lv)}</div>`}).join('')}</div>
${next.length?`<div class=card><h3>What this unlocks</h3>${next.map(g=>`<div class=mrow data-a=mmap data-id=${g}><div class=t><b>${esc(G[g].name)}</b><span>${esc(CH[G[g].ch].n)}</span></div>${lvB(ms[g].lv)}</div>`).join('')}</div>`:''}`}
/* shown after two misses in a row, when something underneath looks shaky */
function baseTip(cu){if(!MS||MS.cfg.mode=='check'||cu.r.ok||MS.miss<2||isEx(cu.q.g))return'';const g=gapUnder(cu.q.g);return g?`<div class=tip>Stuck? This builds on <b>${esc(G[g].name)}</b>. <button class=mfm data-a=mbase data-id=${g}>End session and practise it</button></div>`:''}
/* ---------- copy for an AI tutor: nothing is sent anywhere, it only fills the clipboard ---------- */
const plain=s=>{const d=new DOMParser().parseFromString(String(s??'').replace(/<(?![a-z/])/gi,'&lt;').replace(/<br\s*\/?>/gi,'\n'),'text/html');return d.body.textContent.trim()};
function tutorText(cu){const q=cu.q,ms=mAll(),done=cu.st,shaky=isEx(q.g)?[]:pathTo(q.g).slice(0,-1).filter(g=>ms[g].n>0&&!solid(ms[g]));
const ans=q.parts.map((p,i)=>{const v=cu.inp[i],e=v===''||v==null;return(q.parts.length>1?`(${i+1}) `:'')+(e?'(nothing yet)':p.ty=='mc'?'ABCD'[v]+') '+plain(p.opts[v]):String(v))}).join('\n');
const L=[`You are my ${SI[SUB].course} tutor.`,done?'I have already answered this question. Help me understand it. Ask me one short question at a time and wait for my reply.':'Help me with ONE small hint at a time. Do not give me the final answer or a full solution. Start by asking what I have tried, or point out the first place my thinking goes wrong, then wait for my reply.','',
`QUESTION (${q.nm}, ${DF[q.df]})`,plain(q.p)];
q.parts.forEach((p,i)=>{if(q.parts.length>1&&p.l)L.push(`(${i+1}) ${plain(p.l)}`);if(p.ty=='mc')p.opts.forEach((o,k)=>L.push(`${'ABCD'[k]}) ${plain(o)}`))});
L.push('','MY ANSWER',ans);if((cu.work||'').trim())L.push('','MY WORKING',cu.work.trim());
if(done){if(cu.r.tag&&!cu.r.ok&&!cu.r.skipped)L.push('','WHAT SEEMS TO HAVE GONE WRONG',errName(cu.r.tag));
L.push('','CORRECT ANSWER AND SOLUTION FROM MY STUDY APP (if you get something different, recheck your work first)');if(cu.a?.ca)L.push(q.parts[0].ty=='self'?plain(q.parts[0].model):cu.a.ca);q.st.forEach((s,i)=>L.push(`${i+1}. ${plain(s)}`))}
else if(cu.hint&&q.h.length)L.push('','HINTS I HAVE ALREADY SEEN',...q.h.slice(0,cu.hint).map(h=>'- '+plain(h)));
if(shaky.length)L.push('','SKILLS I AM STILL SHAKY ON',shaky.map(g=>G[g].name).join(', '));return L.join('\n')}
const tutorBtn=cu=>{const m=MS.cfg.mode;return m=='exam'||!cu.st&&(m=='speed'||m=='check')?'':`<button class=b data-a=mtut>Copy for AI tutor</button>`};
const tutorShow=t=>{mcloseOv(ov(`<div class=md style="width:min(560px,94vw)"><h3 style="margin-top:0">Copy this text</h3><textarea id=tutx readonly style="width:100%;height:40vh">${esc(t)}</textarea><div class=mact><span class=sp></span><button class="b p" data-a=xc>Done</button></div></div>`));const x=$('#tutx');x.focus();x.select()};
const tried=cu=>cu.inp.some(v=>v!==''&&v!=null&&String(v).trim())||!!(cu.work||'').trim();
const _hint=A.mhint;
Object.assign(A,{
mhint:()=>{const cu=mcur();if(!cu.hint&&!cu.nud&&!tried(cu)){cu.nud=1;MS.foc=0;return}return _hint()},
mtut:()=>{const cu=mcur(),t=tutorText(cu),free=cu.st;if(!free&&!cu.hint){cu.hint=1}MS.foc=0;
const okay=()=>toast(free?'Copied. Paste it into your AI chat':'Copied. This counts as a hint');
if(navigator.clipboard?.writeText)navigator.clipboard.writeText(t).then(okay,()=>tutorShow(t));else setTimeout(()=>tutorShow(t),0)},
mmap:e=>{if(e.dataset.id)V.mgl=e.dataset.id;V.mv='map';scrollTo(0,0)},
mchk:e=>{const i=+e.dataset.id;checkGo(checkList(i),i)},
mchkp:e=>{const g=e.dataset.id;checkGo(pathTo(g).slice(-CHECK_MAX),G[g].ch)},
mbase:e=>{const g=e.dataset.id;mdrop();V.mset={...MSET0(),mode:'guided',ch1:G[g].ch,g,n:5};V.mv='prac';mstart();if(MS)MS.foc=1;scrollTo(0,0)}});
document.addEventListener('change',e=>{if(e.target.dataset?.a2=='mgoal'){V.mgl=e.target.value;R()}});
Object.assign(window.__mx,{PRE,pathTo,checkList,tutorText,mRecs,recsFor:recommend});
