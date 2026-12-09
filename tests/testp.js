const fs=require('fs'),path=require('path');
const files=process.argv.slice(2);let src=files.map(f=>fs.readFileSync(f,'utf8')).join('\n');
src=src.replace("if(typeof module!='undefined')module.exports=M;","");
const mod=new Function(src+";return {M,G:PH.G,DFN};")();const {M,G}=mod;
const only=process.env.ONLY;const N=+process.env.N||120;
let fails=0,tot=0;const bad={};
const note=(id,df,sd,msg)=>{fails++;const k=id+'|'+df+'|'+msg.replace(/[\d.\-]+/g,'#').slice(0,70);bad[k]=(bad[k]||0)+1;if(bad[k]==1)console.log('FAIL',id,'df'+df,'seed',sd,msg.slice(0,300))};
for(const id of Object.keys(G)){if(only&&!id.startsWith(only))continue;
for(let df=0;df<4;df++)for(let sd=1;sd<=N;sd++){tot++;let q;try{const r=M.rng(sd*7919+df);q=G[id].fn(r,df)}catch(e){note(id,df,sd,'EXC '+e.message+' '+(e.stack||'').split('\n')[1]);continue}
if(!q||!q.parts){note(id,df,sd,'no parts');continue}
const txt=JSON.stringify([q.p,q.st,q.h,q.parts.map(p=>p.l)]);if(/undefined|NaN|Infinity|\[object/.test(txt)){note(id,df,sd,'BAD TEXT '+txt.match(/.{0,50}(undefined|NaN|Infinity|\[object).{0,30}/)[0]);continue}
try{M.qh(q.p);q.st.forEach(M.qh);}catch(e){note(id,df,sd,'render '+e.message);continue}
let g;try{g=M.grade(q,q.parts.map(p=>p.ex))}catch(e){note(id,df,sd,'grade EXC '+e.message);continue}
if(q.parts[0].ty=='self'){if(!g.self)note(id,df,sd,'self not flagged');continue}
if(!g.ok||g.sc!==1){note(id,df,sd,'CORRECT REJECTED ex='+JSON.stringify(q.parts.map(p=>p.ex))+' -> '+JSON.stringify(g.parts&&g.parts.map(z=>z.msg))+' p='+q.p.slice(0,120));continue}
if(q._v&&!q._v()){note(id,df,sd,'VERIFY failed '+q.p.slice(0,120)+' ex='+JSON.stringify(q.parts.map(p=>p.ex)));continue}
/* wrong answers must not be ok */
q.parts.forEach((pt,i)=>{let w=null;const a=pt.a;if(pt.ty=='num')w=String(a.v+1.37);else if(pt.ty=='set')w=a.v.length?a.v.concat([a.v[0]+1.77]).map(z=>String(z)).join(','):'1.5';else if(pt.ty=='expr')w='('+pt.ex+')+1';else if(pt.ty=='qty')w=String(+(a.v*1.37).toPrecision(4))+' '+a.u;else if(pt.ty=='mc')w=(a.v+1)%pt.opts.length;else if(pt.ty=='int')w='(-inf,inf)'==M.iPlain(a.v)?'x>100':'(-inf,inf)';
if(w==null)return;const gg=M.gPart(pt,w);if(gg.ok){note(id,df,sd,'WRONG ACCEPTED part'+i+' w='+w+' ex='+pt.ex)}});
}}
console.log('checked',tot,'fails',fails);
