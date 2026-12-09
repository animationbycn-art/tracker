/* ===== MATH ENGINE CORE: rng, math renderer, parser, evaluator, polynomial tools, grader ===== */
const M=(()=>{
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
/* ---------- seeded RNG ---------- */
function rng(seed){let a=(seed>>>0)||1;const f=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
f.i=(lo,hi)=>lo+Math.floor(f()*(hi-lo+1));f.p=a=>a[Math.floor(f()*a.length)];f.nz=(lo,hi)=>{let v,n=0;do v=f.i(lo,hi);while(!v&&n++<50);return v||1};
f.sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(f()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};f.sg=()=>f()<.5?-1:1;f.u=n=>{const s=new Set;let g=0;while(s.size<n&&g++<500)s.add(f.i(-9,9));return[...s]};return f}
/* ---------- mini-LaTeX renderer (HTML) ---------- */
const SYM={mid:'|',dots:'…',pi:'π',theta:'θ',alpha:'α',beta:'β',le:'≤',leq:'≤',ge:'≥',geq:'≥',ne:'≠',infty:'∞',cup:'∪',cap:'∩',cdot:'·',times:'×',pm:'±',to:'→',therefore:'∴',deg:'°',approx:'≈',in:'∈',emptyset:'∅',Rightarrow:'⇒',Leftrightarrow:'⇔',iff:'⇔',circ:'∘',ldots:'…',div:'÷',R:'ℝ',quad:' ',',':' ',' ':' ',lt:'<',gt:'>',Delta:'Δ',sum:'∑',langle:'⟨',rangle:'⟩',omega:'ω',Omega:'Ω',lambda:'λ',mu:'μ',rho:'ρ',sigma:'σ',epsilon:'ε',phi:'φ',gamma:'γ',tau:'τ',eta:'η',nu:'ν',delta:'δ',hbar:'ħ',propto:'∝',vec:'',uparrow:'↑',rightarrow:'→',sim:'~',gg:'≫',ll:'≪',neq:'≠',perp:'⊥',parallel:'∥',angle:'∠',cos:'cos',sin:'sin',tan:'tan',ln:'ln',degree:'°',mathrm:'',Sigma:'Σ',Phi:'Φ',Theta:'Θ',psi:'ψ',xi:'ξ',kappa:'κ',zeta:'ζ'};
Object.assign(SYM,{qquad:'  ',cdots:'⋯',prime:'′',varepsilon:'ε',varphi:'φ',Lambda:'Λ'});
const FNN=new Set(['sin','cos','tan','sec','csc','cot','log','ln','lim','max','min','arcsin','arccos','arctan','exp','abs']);
function mt(s){s=String(s);let i=0,prev='';
const P=h=>{prev=h.replace(/<[^>]*>/g,'').slice(-1)||prev;return h};
function seq(end){let o='';while(i<s.length&&s[i]!=end)o+=item();return o}
function grp(){if(s[i]=='{'){i++;const r=seq('}');i++;return r}return item()}
function sq(){return item()}
function item(){const c=s[i++];
if(c=='\\'){let m=/^[a-zA-Z]+|^[,; ]/.exec(s.slice(i));if(!m)return'';let n=m[0];i+=n.length;if(n=='dfrac'||n=='tfrac')n='frac';
if(n=='vec'){const a=grp();return P(a+'⃗')}
if(n=='frac'){const a=grp(),b=grp();return P(`<span class=mfr><span class=mfnu>${a}</span><span class=mfde>${b}</span></span>`)}
if(n=='sqrt'){let ix='';if(s[i]=='['){const j=s.indexOf(']',i);ix=`<sup class=mix>${esc(s.slice(i+1,j))}</sup>`;i=j+1}const a=grp();return P(`<span class=msq>${ix}<span class=mrad>√</span><span class=mrt>${a}</span></span>`)}
if(n=='text'){const a=grp();return P(`<span class=mtx>${a.replace(/<i>([^<]*)<\/i>/g,'$1')}</span>`)}
if(n=='left'||n=='right'||n=='big'||n=='Big'||n=='bigl'||n=='bigr'||n=='displaystyle'||n=='!')return'';
if(n=='overline'){const a=grp();return`<span class=mov>${a}</span>`}
if(FNN.has(n)){let b='';if(s[i]=='_'){i++;b=`<sub>${grp()}</sub>`}return P(`<span class=mfn>${n}</span>${b}<span class=mth></span>`)}
if(SYM[n]!==undefined){const bin=['le','leq','ge','geq','ne','cup','cap','pm','times','cdot','to','approx','in','Rightarrow','Leftrightarrow','iff','div','circ'].includes(n);return P(bin?`<span class=mo>${SYM[n]}</span>`:SYM[n])}
return esc(n)}
if(c=='{'){const r=seq('}');i++;return r}
if(c=='^'){const g=grp();return g==='<span class=mo>∘</span>'?'°':`<sup>${g}</sup>`}
if(c=='_'){return`<sub>${grp()}</sub>`}
if(/[a-zA-Z]/.test(c))return P(`<i>${c}</i>`);
if(c=='-'){const un=prev===''||'(,=[{<>≤≥±+−·×'.includes(prev);return P(un?'−':'<span class=mo>−</span>')}
if(c=='+'||c=='='||c=='<'||c=='>'){const un=c=='+'&&(prev===''||'(,=[{'.includes(prev));return P(un?c:`<span class=mo>${c=='<'?'&lt;':c=='>'?'&gt;':c}</span>`)}
if(c==','){return P(',<span class=mth></span>')}
if(c=='|'||c=='('||c==')'||c=='['||c==']')return P(c);
return P(esc(c))}
let o='';while(i<s.length)o+=item();return`<span class=mf>${o}</span>`}
/* text with $math$ segments */
const AUTO=/log_([A-Za-z0-9]+)\(([^()]*)\)|((?:\([^()]*\)|[A-Za-z0-9₀½]+))\^(\{[^}]*\}|[A-Za-z0-9−]+)/g;
function plainH(x){let out='',last=0,m;AUTO.lastIndex=0;while((m=AUTO.exec(x))){out+=plainB(x.slice(last,m.index));out+=m[1]!==undefined?mt('\\log_{'+m[1]+'}('+m[2]+')'):mt(m[3].replace('₀','_0').replace('½','\\frac{1}{2}')+'^'+(m[4][0]=='{'?m[4]:'{'+m[4]+'}'));last=m.index+m[0].length}return out+plainB(x.slice(last))}
function plainB(x){return esc(x).replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/\n/g,'<br>')}
function qh(t){return String(t||'').split('$').map((x,i)=>i%2?mt(x):plainH(x)).join('')}
/* ---------- tex/plain formatting helpers ---------- */
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a||1};
const R6=x=>Math.round(x*1e9)/1e9;
function fnum(x,d=3){x=R6(x);return String(+x.toFixed(d))}
function frT(n,d){if(d<0){n=-n;d=-d}const g=gcd(n,d);n/=g;d/=g;if(d==1)return String(n);return(n<0?'-':'')+`\\frac{${Math.abs(n)}}{${d}}`}
function frP(n,d){if(d<0){n=-n;d=-d}const g=gcd(n,d);n/=g;d/=g;return d==1?String(n):n+'/'+d}
function polyS(c,v='x',tex=1){let o='';for(let k=c.length-1;k>=0;k--){const a=R6(c[k]);if(!a)continue;const ab=Math.abs(a),s=a<0?'-':(o?'+':'');let t;
const pw=k==0?'':k==1?v:(tex?`${v}^{${k}}`:`${v}^${k}`);
if(k==0)t=String(ab);else t=(ab==1?'':String(ab))+pw;o+=s+t}return o||'0'}
const pt=(c,v)=>polyS(c,v,1),pp=(c,v)=>polyS(c,v,0);
/* linear factor tex/plain: (ax+b) for root p/q: (qx-p) */
function lf(a,b,tex=1){/* factor a*x+b */const t=polyS([b,a],'x',tex);return'('+t+')'}
function fac(rt){/* root rational p/q => factor (qx-p) reduced */let p,q;if(Array.isArray(rt)){p=rt[0];q=rt[1]}else{p=rt;q=1}const g=gcd(p,q);p/=g;q/=g;if(q<0){p=-p;q=-q}return[q,-p]}
function facT(rt,tex=1){const[a,b]=fac(rt);return lf(a,b,tex)}
const sg=(n,tex)=>n<0?'-':'+';
/* ---------- polynomial arithmetic (ascending coefficient arrays) ---------- */
const trim=a=>{a=a.slice();while(a.length&&Math.abs(a[a.length-1])<1e-9)a.pop();return a};
const pa=(a,b)=>{const n=Math.max(a.length,b.length),r=[];for(let i=0;i<n;i++)r[i]=(a[i]||0)+(b[i]||0);return trim(r)};
const ps=(a,b)=>pa(a,b.map(x=>-x));
const pm=(a,b)=>{if(!a.length||!b.length)return[];const r=Array(a.length+b.length-1).fill(0);a.forEach((x,i)=>b.forEach((y,j)=>r[i+j]+=x*y));return trim(r)};
const pev=(c,x)=>{let r=0;for(let i=c.length-1;i>=0;i--)r=r*x+c[i];return r};
const pk=(c,k)=>c.map(x=>x*k);
function pdiv(n,d){n=trim(n);d=trim(d);let q=Array(Math.max(0,n.length-d.length+1)).fill(0),r=n.slice();while(r.length>=d.length&&r.length){const k=r.length-d.length,f=r[r.length-1]/d[d.length-1];q[k]=f;for(let i=0;i<d.length;i++)r[i+k]-=f*d[i];r=trim(r.slice(0,r.length-1).concat([]));/* top coefficient removed */}
return{q:trim(q),r:trim(r)}}
const pdv=c=>trim(c.slice(1).map((x,i)=>x*(i+1)));
function fromRoots(rs,lead=1){let p=[lead];rs.forEach(r=>{const[a,b]=fac(r);p=pm(p,[b,a])});return p}
const ppow=(a,n)=>{let r=[1];for(let i=0;i<n;i++)r=pm(r,a);return r};
const pcomp=(f,g)=>{let r=[];for(let i=f.length-1;i>=0;i--)r=pa(pm(r,g),[f[i]]);return r};
/* ---------- parser ---------- */
const NAMES=['arcsin','arccos','arctan','asin','acos','atan','infinity','theta','sqrt','sin','cos','tan','sec','csc','cot','exp','abs','log','ln','inf','pi'].sort((a,b)=>b.length-a.length);
const FN={sin:Math.sin,cos:Math.cos,tan:Math.tan,sec:x=>1/Math.cos(x),csc:x=>1/Math.sin(x),cot:x=>1/Math.tan(x),arcsin:Math.asin,arccos:Math.acos,arctan:Math.atan,ln:Math.log,exp:Math.exp,sqrt:Math.sqrt,abs:Math.abs,log:Math.log10};
const ALIAS={asin:'arcsin',acos:'arccos',atan:'arctan'};
const isFn=v=>v in FN||v in ALIAS;
function norm(s){return String(s).replace(/[−–—]/g,'-').replace(/[×·⋅∙]/g,'*').replace(/÷/g,'/').replace(/²/g,'^2').replace(/³/g,'^3').replace(/√/g,' sqrt ').replace(/π/g,' pi ').replace(/[θΘ]/g,' x ').replace(/∞/g,' inf ').replace(/(\d+\.?\d*|\))\s*(°|degrees?\b|deg\b)/gi,(m,a)=>a==')'?'*pi/180':`(${a}*pi/180)`).replace(/\s*(radians?|rad)\b/gi,'').replace(/\s+/g,' ').trim()}
function lex(s){s=norm(s);const T=[];let i=0;while(i<s.length){const c=s[i];if(c==' '){i++;continue}
if(/[0-9.]/.test(c)){const m=/^(\d+\.?\d*|\.\d+)/.exec(s.slice(i));if(!m)throw Error('Unrecognised symbol "."');T.push({t:'n',v:m[0]});i+=m[0].length;continue}
if(/[a-zA-Z]/.test(c)){let run=/^[a-zA-Z]+/.exec(s.slice(i))[0];i+=run.length;while(run){const nm=NAMES.find(n=>run.toLowerCase().startsWith(n));if(nm){T.push({t:'i',v:ALIAS[nm]||nm=='theta'?(nm=='theta'?'x':ALIAS[nm]):nm});run=run.slice(nm.length)}else{T.push({t:'i',v:run[0].toLowerCase()=='e'?'e':run[0].toLowerCase()});run=run.slice(1)}}continue}
if('+-*/^'.includes(c)){T.push({t:'o',v:c});i++;continue}
if(c=='('||c=='['||c=='{'){T.push({t:'('});i++;continue}
if(c==')'||c==']'||c=='}'){T.push({t:')'});i++;continue}
if(c=='_'){T.push({t:'_'});i++;continue}
if(c=='|'){T.push({t:'|'});i++;continue}
throw Error('Unrecognised symbol "'+c+'"')}return T}
function parse(s){const T=lex(s);if(!T.length)throw Error('Nothing entered');let p=0;
const isOp=v=>T[p]&&T[p].t=='o'&&T[p].v==v;
const isVarTok=t=>t&&t.t=='i'&&!isFn(t.v)&&!['pi','inf','infinity'].includes(t.v);
function expr(){let l=term();while(isOp('+')||isOp('-')){const o=T[p++].v;l=[o,l,term()]}return l}
const atomStart=()=>{const t=T[p];return t&&(t.t=='n'||t.t=='i'||t.t=='('||t.t=='|'&&false)};
function term(){let l=unary();for(;;){if(isOp('*')||isOp('/')){const o=T[p++].v;l=[o,l,unary()]}else if(atomStart()){l=['*',l,power()]}else break}return l}
function unary(){if(isOp('-')){p++;return['neg',unary()]}if(isOp('+')){p++;return unary()}return power()}
function power(){const b=atom();if(isOp('^')){p++;return['^',b,powOp()]}return b}
function powOp(){if(isOp('-')){p++;return['neg',powOp()]}if(isOp('+')){p++;return powOp()}return power()}
function closeP(){if(!T[p]||T[p].t!=')')throw Error('A closing bracket is missing');p++}
function atom(){const t=T[p++];if(!t)throw Error('The expression ends unexpectedly');
if(t.t=='n')return['n',+t.v];
if(t.t=='('){const e=expr();closeP();return e}
if(t.t=='|'){const e=expr();if(!T[p]||T[p].t!='|')throw Error('A closing | is missing');p++;return['f','abs',e]}
if(t.t!='i')throw Error('Unexpected symbol');
const v=t.v;if(v=='pi')return['n',Math.PI];if(v=='e')return['n',Math.E];if(v=='inf'||v=='infinity')return['n',Infinity];
if(!isFn(v))return['v',v];
let name=ALIAS[v]||v,pw=null,base=null;
if(isOp('^')){p++;let sgn=1;if(isOp('-')){p++;sgn=-1}const n=T[p];if(!n||n.t!='n')throw Error('Unexpected exponent on function');p++;if(sgn==-1&&+n.v==1){if(FN['arc'+name])name='arc'+name;else throw Error('Unsupported inverse function')}else pw=sgn*+n.v}
if(name=='log'){if(T[p]&&T[p].t=='_'){p++;const b=T[p++];if(!b)throw Error('Missing log base');if(b.t=='n')base=['n',+b.v];else if(b.t=='i'&&b.v=='e')base=['n',Math.E];else if(b.t=='('){base=expr();closeP()}else if(b.t=='i')base=['v',b.v];else throw Error('Unreadable log base')}
else if(T[p]&&T[p].t=='n'&&/^\d+$/.test(T[p].v)&&T[p+1]&&(T[p+1].t=='('||T[p+1].t=='i')){base=['n',+T[p++].v]}}
let arg;if(T[p]&&T[p].t=='('){p++;arg=expr();closeP()}
else{arg=power();if(name!='sqrt')while(isVarTok(T[p]))arg=['*',arg,power()]}
let node=['f',name,arg];if(base)node.push(base);return pw!=null?['^',node,['n',pw]]:node}
const ast=expr();if(p<T.length)throw Error('Unexpected "'+(T[p].v||(T[p].t==')'?')':T[p].t))+'"');return ast}
const TRG=new Set(['sin','cos','tan','sec','csc','cot']),ATRG=new Set(['arcsin','arccos','arctan']);
function pw(b,e){if(b<0&&Math.abs(e-Math.round(e))>1e-12){const r=1/e;if(Math.abs(r-Math.round(r))<1e-9&&Math.round(r)%2!=0)return-Math.pow(-b,e);return NaN}return Math.pow(b,e)}
function ev(a,env){switch(a[0]){case'n':return a[1];case'v':{const v=env[a[1]];return v===undefined?NaN:v}
case'+':return ev(a[1],env)+ev(a[2],env);case'-':return ev(a[1],env)-ev(a[2],env);case'*':return ev(a[1],env)*ev(a[2],env);case'/':return ev(a[1],env)/ev(a[2],env);case'neg':return-ev(a[1],env);
case'^':return pw(ev(a[1],env),ev(a[2],env));
case'f':{let x=ev(a[2],env);if(env&&env.__deg){if(TRG.has(a[1]))x=x*Math.PI/180;else if(ATRG.has(a[1]))return FN[a[1]](x)*180/Math.PI}if(a[1]=='log'&&a[3]){const b=ev(a[3],env);return(b>0&&b!=1)?Math.log(x)/Math.log(b):NaN}return FN[a[1]](x)}}return NaN}
const evs=(s,env={})=>ev(parse(s),env);
function usesVar(a){if(a[0]=='v')return true;if(a[0]=='n')return false;return a.slice(1).some(z=>Array.isArray(z)&&usesVar(z))}
/* AST -> tex for the live preview */
function a2t(a,pr=0){switch(a[0]){case'n':{const v=a[1];if(v===Infinity)return'\\infty';if(Math.abs(v-Math.PI)<1e-12)return'\\pi';if(Math.abs(v-Math.E)<1e-12)return'e';return String(R6(v))}
case'v':return a[1];
case'+':case'-':{const s=a2t(a[1],1)+a[0]+a2t(a[2],a[0]=='-'?2:1);return pr>1?'('+s+')':s}
case'*':{const l=a[1],r=a[2];const lt=a2t(l,2),rt=a2t(r,2);const imp=(r[0]=='v'||r[0]=='f'||r[0]=='^'&&(r[1][0]=='v'||r[1][0]=='f')||r[0]=='+'||r[0]=='-')&&(l[0]=='n'||l[0]=='v'||l[0]=='^'||l[0]=='*');const s=imp&&!(l[0]=='n'&&r[0]=='n')?lt+rt:lt+'\\cdot '+rt;return pr>2?'('+s+')':s}
case'/':return`\\frac{${a2t(a[1])}}{${a2t(a[2])}}`;
case'neg':{const s='-'+a2t(a[1],2);return pr>1?'('+s+')':s}
case'^':{const b=a2t(a[1],3);return`${a[1][0]=='n'&&a[1][1]<0||['+','-','*','/','neg'].includes(a[1][0])?'('+a2t(a[1])+')':b}^{${a2t(a[2])}}`}
case'f':{const n=a[1];if(n=='sqrt')return`\\sqrt{${a2t(a[2])}}`;if(n=='abs')return`|${a2t(a[2])}|`;if(n=='log'&&a[3])return`\\log_{${a2t(a[3])}}(${a2t(a[2])})`;return`\\${n}(${a2t(a[2])})`}}return''}
/* ---------- polynomial extraction ---------- */
function polyOf(a){switch(a[0]){case'n':return Number.isFinite(a[1])?trim([a[1]]):null;case'v':return a[1]=='x'?[0,1]:null;
case'+':{const l=polyOf(a[1]),r=polyOf(a[2]);return l&&r?pa(l,r):null}
case'-':{const l=polyOf(a[1]),r=polyOf(a[2]);return l&&r?ps(l,r):null}
case'*':{const l=polyOf(a[1]),r=polyOf(a[2]);return l&&r?pm(l,r):null}
case'neg':{const l=polyOf(a[1]);return l?pk(l,-1):null}
case'^':{if(usesVar(a[2]))return null;const e=ev(a[2],{});if(!Number.isInteger(e)||e<0||e>12)return null;const b=polyOf(a[1]);return b?ppow(b,e):null}
case'/':{const l=polyOf(a[1]),r=polyOf(a[2]);if(!l||!r||r.length!=1)return null;return pk(l,1/r[0])}}return null}
const hasAdd=a=>a[0]=='+'||a[0]=='-'||(a[0]!='n'&&a[0]!='v'&&a.slice(1).some(z=>Array.isArray(z)&&hasAdd(z)));
function flatTerms(a){if(a[0]=='+')return[...flatTerms(a[1]),...flatTerms(a[2])];if(a[0]=='-')return[...flatTerms(a[1]),...flatTerms(a[2])];return[a]}
function isExpanded(a){const walk=n=>{if(n[0]=='*'&&(hasAdd(n[1])||hasAdd(n[2])))return false;if(n[0]=='^'&&hasAdd(n[1]))return false;if(n[0]=='neg'&&hasAdd(n[1])&&n[1][0]!='n')return false;if(n[0]=='/'&&(usesVar(n[2])))return false;return n.slice(1).every(z=>!Array.isArray(z)||walk(z))};
if(!walk(a))return false;const pl=polyOf(a);if(!pl)return false;return flatTerms(a).length<=Math.max(1,pl.filter(x=>Math.abs(x)>1e-9).length)}
function factorList(a,out=[]){if(a[0]=='*'){factorList(a[1],out);factorList(a[2],out)}else if(a[0]=='neg'){out.push(['n',-1]);factorList(a[1],out)}else if(a[0]=='^'&&!usesVar(a[2])&&Number.isInteger(ev(a[2],{}))&&ev(a[2],{})>0&&ev(a[2],{})<8&&a[1][0]!='n'){for(let i=0;i<ev(a[2],{});i++)factorList(a[1],out)}else if(a[0]=='/'&&!usesVar(a[2])){factorList(a[1],out);out.push(['n',1/ev(a[2],{})])}else out.push(a);return out}
function ratRoot(c){/* does integer-scaled poly have a rational root? */let k=1;for(let m=1;m<=24;m++){if(c.every(x=>Math.abs(x*m-Math.round(x*m))<1e-8)){k=m;break}}const ic=c.map(x=>Math.round(x*k));if(!ic[0])return true;const a0=Math.abs(ic[0]),an=Math.abs(ic[ic.length-1]);const dv=n=>{const r=[];for(let i=1;i<=n;i++)if(n%i==0)r.push(i);return r};for(const p of dv(a0))for(const q of dv(an))for(const sgn of[1,-1]){if(Math.abs(pev(ic,sgn*p/q))<1e-7)return true}return false}
function irreducibleFactor(c){const d=c.length-1;if(d<=1)return true;if(d==2){let k=1;for(let m=1;m<=24;m++)if(c.every(x=>Math.abs(x*m-Math.round(x*m))<1e-8)){k=m;break}const[C,B,A]=c.map(x=>Math.round(x*k));const D=B*B-4*A*C;if(D<0)return true;const s=Math.round(Math.sqrt(D));return s*s!=D}return!ratRoot(c)}
function fullyFactored(a){const fs=factorList(a).filter(f=>!(f[0]=='n'));if(fs.length<1)return false;return fs.every(f=>{const p=polyOf(f);return p&&irreducibleFactor(p)})&&fs.length>=1}
/* ---------- rational function tools ---------- */
function ratOf(a){switch(a[0]){case'n':return Number.isFinite(a[1])?[[a[1]],[1]]:null;case'v':return a[1]=='x'?[[0,1],[1]]:null;
case'neg':{const r=ratOf(a[1]);return r&&[pk(r[0],-1),r[1]]}
case'+':case'-':{const l=ratOf(a[1]),r=ratOf(a[2]);if(!l||!r)return null;const s=a[0]=='+'?1:-1;return[pa(pm(l[0],r[1]),pk(pm(r[0],l[1]),s)),pm(l[1],r[1])]}
case'*':{const l=ratOf(a[1]),r=ratOf(a[2]);return l&&r&&[pm(l[0],r[0]),pm(l[1],r[1])]}
case'/':{const l=ratOf(a[1]),r=ratOf(a[2]);return l&&r&&r[0].length?[pm(l[0],r[1]),pm(l[1],r[0])]:null}
case'^':{if(usesVar(a[2]))return null;const e=ev(a[2],{});if(!Number.isInteger(e)||Math.abs(e)>8)return null;const b=ratOf(a[1]);if(!b)return null;let N=[1],D=[1];for(let i=0;i<Math.abs(e);i++){N=pm(N,b[0]);D=pm(D,b[1])}return e>=0?[N,D]:[D,N]}}return null}
function pgcd(a,b){a=trim(a);b=trim(b);while(b.length){const r=pdiv(a,b).r;a=b;b=r}return a.length?pk(a,1/a[a.length-1]):[1]}
function ratReduce(N,D){const g=pgcd(N,D);let n=pdiv(N,g).q,d=pdiv(D,g).q;if(d.length&&d[d.length-1]<0){n=pk(n,-1);d=pk(d,-1)}return[n,d]}
function isReduced(a){const r=ratOf(a);if(!r||!r[1].length)return false;return pgcd(r[0],r[1]).length<=1}
const sizeOf=a=>1+a.slice(1).reduce((m,z)=>m+(Array.isArray(z)?sizeOf(z):0),0);
function logExpanded(a){if(a[0]=='f'&&(a[1]=='log'||a[1]=='ln')){const g=a[2];if(!(g[0]=='v'||g[0]=='n'||g[0]=='+'||g[0]=='-'))return false}return a.slice(1).every(z=>!Array.isArray(z)||logExpanded(z))}
/* ---------- equivalence ---------- */
const XS=[-3.7,-2.3,-1.7,-.83,-.41,.37,.61,1.3,1.9,2.7,3.3,4.6,.12,5.1,7.3,9.4,-5.9,.93,1.57,2.2,11.3,14.7,21.6,35.2,-8.3,-12.7];
const close=(a,b,t=1e-7)=>Math.abs(a-b)<=t*(1+Math.max(Math.abs(a),Math.abs(b)));
function equiv(ta,ua,o={}){let n=0;const env0=o.env||{};for(const x of XS){if(o.dom=='pos'&&x<=0)continue;if(o.dom=='any'&&false)continue;const env={...env0,x};const t=ev(ta,env),u=ev(ua,env);const tf=Number.isFinite(t),uf=Number.isFinite(u);if(tf!=uf){if(o.dom=='skip')continue;return false}if(!tf)continue;if(!close(t,u))return false;n++}return n>=3}
/* difference constant? ratio constant? */
function relation(ta,ua){const d=[],q=[];for(const x of XS){const t=ev(ta,{x}),u=ev(ua,{x});if(!Number.isFinite(t)||!Number.isFinite(u))continue;d.push(u-t);if(Math.abs(t)>1e-6)q.push(u/t)}
const cst=a=>a.length>=4&&a.every(v=>close(v,a[0],1e-6));if(cst(d))return{k:'shift',c:d[0]};if(cst(q))return{k:'scale',c:q[0]};return null}
/* ---------- answer parsing ---------- */
const NONE=/^\s*(no\s*(real\s*)?(solutions?|roots?|zeros?)|none|∅|empty( set)?|dne|{}|\{\s*\})\s*\.?$/i;
function pNum(s){const t=String(s).trim();if(!t)throw Error('Nothing entered');const a=parse(t);if(usesVar(a))throw Error('This answer should be a number (no variables)');const v=ev(a,{});if(Number.isNaN(v))throw Error('That expression is not defined');return v}
function pSet(s){const t=String(s).trim();if(!t)throw Error('Nothing entered');if(NONE.test(t))return[];const parts=t.replace(/^\s*[{(]|[})]\s*$/g,m=>'').split(/\s*(?:;|,|\band\b|\bor\b)\s*/i).map(z=>z.trim().replace(/^[a-zA-Zθ]\s*=\s*/,'')).filter(Boolean);if(!parts.length)throw Error('Nothing entered');return parts.map(pNum)}
function normI(l){l=l.filter(z=>z.lo<z.hi||(z.lo==z.hi&&z.lc&&z.hc)).sort((a,b)=>a.lo-b.lo||b.lc-a.lc);const o=[];for(const z of l){const L=o[o.length-1];if(L&&(z.lo<L.hi||z.lo==L.hi&&(z.lc||L.hc))){if(z.hi>L.hi||(z.hi==L.hi&&z.hc)){L.hi=z.hi;L.hc=z.hc}}else o.push({...z})}return o}
function pInt(s){let t=String(s).trim();if(!t)throw Error('Nothing entered');t=t.replace(/[−–—]/g,'-').replace(/ℝ/g,'R');if(NONE.test(t))return[];if(/^(all real( numbers)?|r|all reals|\(-?\s*inf(inity)?\s*,\s*\+?inf(inity)?\))$/i.test(t.replace(/∞/g,'inf')))return[{lo:-Infinity,hi:Infinity,lc:0,hc:0}];
const T=t.replace(/∞/g,'inf');
if(/[\(\[][^,()\[\]<>=]+,[^,()\[\]<>=]+[\)\]]/.test(T)&&!/[<>=≤≥]/.test(T)){const re=/([\(\[])\s*([^,()\[\]]+?)\s*,\s*([^,()\[\]]+?)\s*([\)\]])/g;let m,out=[],last=0,rest='';while((m=re.exec(T))){rest+=T.slice(last,m.index);last=re.lastIndex;const lo=pNum(m[2]),hi=pNum(m[3]);if(lo>hi)throw Error('An interval has its endpoints in the wrong order');out.push({lo,hi,lc:m[1]=='['&&Number.isFinite(lo)?1:0,hc:m[4]==']'&&Number.isFinite(hi)?1:0})}rest+=T.slice(last);if(rest.replace(/[\s∪uU;]|\bor\b|\bunion\b/gi,'').length)throw Error('I could not read part of that interval notation: "'+rest.trim()+'"');if(!out.length)throw Error('No interval found');return normI(out)}
const piece=p=>{p=p.trim().replace(/≤/g,'<=').replace(/≥/g,'>=').replace(/\s+/g,'');const parts=p.split(/(<=|>=|<|>|=)/);const isX=z=>/^[xXθ]$/.test(z);
const one=(L,op,R)=>{/* x op v  or v op x */let v,o=op;if(isX(L)){v=pNum(R)}else if(isX(R)){v=pNum(L);o={'<':'>','>':'<','<=':'>=','>=':'<=','=':'='}[op]}else throw Error('Write inequalities in terms of x, e.g. x<3');
if(o=='=')return{lo:v,hi:v,lc:1,hc:1};if(o=='<')return{lo:-Infinity,hi:v,lc:0,hc:0};if(o=='<=')return{lo:-Infinity,hi:v,lc:0,hc:1};if(o=='>')return{lo:v,hi:Infinity,lc:0,hc:0};return{lo:v,hi:Infinity,lc:1,hc:0}};
if(parts.length==3)return[one(parts[0],parts[1],parts[2])];
if(parts.length==5&&isX(parts[2])){const a=pNum(parts[0]),b=pNum(parts[4]),o1=parts[1],o2=parts[3];if(o1[0]=='<'&&o2[0]=='<')return[{lo:a,hi:b,lc:o1=='<='?1:0,hc:o2=='<='?1:0}];if(o1[0]=='>'&&o2[0]=='>')return[{lo:b,hi:a,lc:o2=='>='?1:0,hc:o1=='>='?1:0}]}
throw Error('I could not read "'+p+'" as an inequality')};
const orp=T.split(/\bor\b|∪|;|\bU\b|\bu\b/);const all=[];for(const p of orp){if(/\band\b/i.test(p)){const fs=p.split(/\band\b/i).map(z=>normI(piece(z)));let cur=fs[0];for(const f of fs.slice(1)){const nx=[];for(const a of cur)for(const b of f){const lo=Math.max(a.lo,b.lo),hi=Math.min(a.hi,b.hi);const lc=a.lo>b.lo?a.lc:b.lo>a.lo?b.lc:a.lc&&b.lc,hc=a.hi<b.hi?a.hc:b.hi<a.hi?b.hc:a.hc&&b.hc;if(lo<hi||lo==hi&&lc&&hc)nx.push({lo,hi,lc:lc?1:0,hc:hc?1:0})}cur=nx}all.push(...cur)}else all.push(...piece(p))}
return normI(all)}
function iTex(l){if(!l.length)return'\\text{no solution}';return l.map(z=>{const f=v=>v===Infinity?'\\infty':v===-Infinity?'-\\infty':String(R6(v));if(z.lo==z.hi)return`\\{${f(z.lo)}\\}`;return(z.lc?'[':'(')+f(z.lo)+','+f(z.hi)+(z.hc?']':')')}).join('\\cup ')}
function iPlain(l){if(!l.length)return'no solution';const f0=v=>String(R6(v));if(l.some(z=>z.lo==z.hi))return l.map(z=>{if(z.lo==z.hi)return'x='+f0(z.lo);if(z.lo==-Infinity)return'x'+(z.hc?'<=':'<')+f0(z.hi);if(z.hi==Infinity)return'x'+(z.lc?'>=':'>')+f0(z.lo);return f0(z.lo)+(z.lc?'<=':'<')+'x'+(z.hc?'<=':'<')+f0(z.hi)}).join(' or ');return l.map(z=>{const f=v=>v===Infinity?'inf':v===-Infinity?'-inf':String(R6(v));if(z.lo==z.hi)return'x='+f(z.lo);return(z.lc?'[':'(')+f(z.lo)+','+f(z.hi)+(z.hc?']':')')}).join(' U ')}
const iComp=l=>{const o=[];let cur=-Infinity,cc=0;for(const z of l){if(z.lo>cur||(z.lo==cur&&!(cc||z.lc)===false&&false)){o.push({lo:cur,hi:z.lo,lc:cc,hc:z.lc?0:1})}else if(z.lo==cur&&!cc&&!z.lc){o.push({lo:cur,hi:cur,lc:1,hc:1})}cur=z.hi;cc=z.hc?0:1}if(cur<Infinity)o.push({lo:cur,hi:Infinity,lc:cc,hc:0});return normI(o.filter(z=>!(z.lo==-Infinity&&z.hi==-Infinity)))};
/* ---------- grading ---------- */
const OK=(m,x={})=>({sc:1,ok:1,msg:m||'Correct.',...x});
const NO=(tag,m,sc=0,x={})=>({sc,ok:0,tag,msg:m,...x});
function tolOf(sp){return sp.dec!=null?0.5*Math.pow(10,-sp.dec)+1e-12:1e-9}
function gNum(sp,s){let u;try{u=pNum(s)}catch(e){return{unk:1,msg:e.message}}const a=sp.v,tol=tolOf(sp);
if(Math.abs(u-a)<=tol*(sp.dec!=null?1:Math.max(1,Math.abs(a))))return OK();
if(sp.dec==null&&Math.abs(u-a)<=6e-4*(1+Math.abs(a))&&!/[√π]|sqrt|pi|\//.test(String(s)))return NO('form','That is a decimal approximation. The question asks for an exact value.',.5);
for(const w of sp.wr||[])if(Math.abs(u-w.v)<=Math.max(tol,1e-6*(1+Math.abs(w.v))))return NO(w.tag,w.msg);
if(sp.dec!=null&&Math.abs(u-a)<=Math.pow(10,-sp.dec)*1.01+1e-12)return NO('round',`Very close — check your rounding. The value is ${fnum(a,sp.dec+2)}, which rounds to ${fnum(a,sp.dec)}.`,.7);
if(a!=0&&close(u,-a,1e-6))return NO('sign','Your answer has the wrong sign. Recheck how the signs combine.');
if(a!=0&&u!=0&&close(u,1/a,1e-6))return NO('inverse','Your answer is the reciprocal of the correct value. Check which quantity goes on top.');
if(a!=0&&close(u,a*180/Math.PI,1e-5))return NO('units','You appear to have answered in degrees where radians are required (or the reverse). Convert units.');
if(a!=0&&close(u,a*Math.PI/180,1e-5))return NO('units','You appear to have answered in radians where degrees are required (or the reverse). Convert units.');
return NO('calc','That value is not correct.')}
function gSet(sp,s){let u;try{u=pSet(s)}catch(e){return{unk:1,msg:e.message}}const a=sp.v,tol=tolOf(sp)*(sp.dec!=null?1:1e3);
const m=(x,y)=>Math.abs(x-y)<=Math.max(tol,1e-9);const used=new Set;let hits=0;for(const t of a){const i=u.findIndex((z,j)=>!used.has(j)&&m(z,t));if(i>=0){used.add(i);hits++}}
const extra=u.filter((z,j)=>!used.has(j)),dup=u.length-new Set(u.map(z=>String(R6(z)))).size;
if(hits==a.length&&!extra.length)return OK(a.length?'Correct — all solutions found.':'Correct — there is no real solution.');
if(sp.dec==null&&a.length&&u.length==a.length&&a.every(t=>u.some(z=>Math.abs(z-t)<=5e-4)))return NO('form','Those are decimal approximations. This question asks for exact values (for example in terms of π).',.5);
const rej=(sp.rej||[]).filter(r=>extra.some(z=>m(z,r)));
if(rej.length)return NO('extraneous',`${rej.map(r=>fnum(r,3)).join(', ')} ${rej.length>1?'are':'is'} an extraneous solution: it makes an expression in the original equation undefined or false. Always check solutions in the original equation.`,Math.max(0,(hits-.5)/Math.max(1,a.length)),{part:1});
if(!a.length)return NO('concept','This equation has no real solution — substituting your values does not satisfy it.');
if(hits==a.length&&extra.length)return NO('extra','All correct solutions are present, but you listed extra values that do not satisfy the equation.',Math.max(0,hits/a.length-.3*extra.length),{part:1});
if(hits&&!extra.length)return NO('missing',`You found ${hits} of ${a.length} solutions. Look for the others (check for factors you cancelled or sign cases you skipped).`,hits/a.length*.8,{part:1});
if(!hits&&a.every(t=>u.some(z=>m(z,-t)))&&u.length==a.length)return NO('sign','Every solution has the wrong sign — recheck how you isolated each factor (e.g. x − 3 = 0 gives x = +3).');
if(hits)return NO('calc',`${hits} of ${a.length} solutions are correct, but some of your values are not solutions.`,Math.max(0,hits/a.length*.6),{part:1});
return NO('calc','None of those values satisfy the equation.')}
function sameI(a,b,tol){if(a.length!=b.length)return 0;return a.every((x,i)=>{const y=b[i];const e=(p,q)=>p===q||Math.abs(p-q)<=tol;return e(x.lo,y.lo)&&e(x.hi,y.hi)})?(a.every((x,i)=>{const y=b[i];return(!Number.isFinite(x.lo)||!!x.lc==!!y.lc)&&(!Number.isFinite(x.hi)||!!x.hc==!!y.hc)})?2:1):0}
function gInt(sp,s){let u;try{u=pInt(s)}catch(e){return{unk:1,msg:e.message}}const a=normI(sp.v.map(z=>({...z}))),tol=tolOf(sp)*(sp.dec!=null?1:1e3),r=sameI(u,a,tol);
if(r==2)return OK();
if(r==1)return NO('boundary','Your endpoints are right, but check which ends are included. Use a square bracket (or ≤, ≥) only where the original inequality allows equality, and where the expression is defined.',.6);
if(sameI(u,iComp(a),tol)==2)return NO('direction','You found the complement: those are the values that make the inequality false. Recheck which sign pattern you need (> 0 or < 0).',.25);
const ep=l=>[...new Set(l.flatMap(z=>[z.lo,z.hi]).filter(Number.isFinite).map(z=>R6(z)))].sort((x,y)=>x-y),ea=ep(a),eu=ep(u);
if(ea.length&&ea.length==eu.length&&ea.every((z,i)=>Math.abs(z-eu[i])<=tol))return NO('interval','The critical values are right, but you chose the wrong intervals. Build a sign chart and test a value in each interval.',.35);
if(ea.length&&ea.every(z=>eu.some(w=>Math.abs(w-z)<=tol)))return NO('missing','Some critical values are right, but your solution set is incomplete or includes extra intervals.',.25);
return NO('calc','That solution set is not correct. Find the critical values first, then test each interval.')}
function exprCache(sp){if(!sp._a){Object.defineProperty(sp,'_a',{value:parse(sp.v),enumerable:false});}return sp._a}
function gExpr(sp,s){let t=String(s).trim().replace(/^[a-zA-Zθ]\s*(\(\s*[a-zA-Zθ]\s*\))?\s*=\s*/,'');let ua;try{ua=parse(t)}catch(e){return{unk:1,msg:e.message}}
if(!usesVar(ua)&&usesVar(exprCache(sp)))return NO('concept','Your answer is a constant, but the question asks for an expression in x.');
const ta=exprCache(sp),o={dom:sp.dom};
if(ev(ua,{x:.37,a:1,b:1,c:1,d:1,k:1,t:1})!==ev(ua,{x:.37,a:1,b:1,c:1,d:1,k:1,t:1}))null;
const free=(function f(a){return a[0]=='v'&&!['x'].includes(a[1])?true:a[0]=='n'?false:a.slice(1).some(z=>Array.isArray(z)&&f(z))})(ua);if(free)return{unk:1,msg:'Use only the variable x (other letters are not defined here).'};
if(equiv(ta,ua,o)){if(sp.form=='expanded'&&!isExpanded(ua))return NO('form','Your expression is equivalent, but it is not fully expanded and simplified. Multiply out the brackets and combine like terms.',.5);
if(sp.form=='factored'&&!fullyFactored(ua))return NO('form','Your expression is equivalent, but it is not fully factored. Keep factoring until every factor is linear or irreducible.',.5);
if(sp.form=='short'&&sizeOf(ua)>sizeOf(exprCache(sp))+4)return NO('form','Your expression is equivalent, but not fully simplified. Keep applying identities until it cannot be reduced further.',.5);
if(sp.form=='logexp'&&!logExpanded(ua))return NO('form','Your expression is equivalent, but a logarithm still contains a product, quotient or power. Expand using the log laws.',.5);
if(sp.form=='reduced'&&!isReduced(ua))return NO('form','Your expression is equivalent, but it is not fully simplified — a common factor still cancels (or it is not a single fraction).',.5);
if(sp.form=='single'&&((function c(a,n){return a[0]=='f'&&a[1]=='log'?1+c(a[2]):a.slice(1).reduce((m,z)=>m+(Array.isArray(z)?c(z):0),0)})(ua)>1))return NO('form','Your expression is equivalent, but the question asks for a single logarithm.',.5);
return OK()}
if(sp.form=='factored'||sp.form=='expanded'){const pu=polyOf(ua),pt=polyOf(ta);if(pu&&pt&&pu.length==pt.length&&pu.every((x,i)=>close(x,pt[i],1e-6)))return OK()}
for(const w of sp.wr||[]){try{if(equiv(parse(w.v),ua,o))return NO(w.tag,w.msg)}catch(e){}}
const rel=relation(ta,ua);if(rel){if(rel.k=='shift')return NO('arith',`Close: your expression differs from the correct one by the constant ${fnum(rel.c,3)}. Recheck the constant term.`,.5);if(close(rel.c,-1,1e-6))return NO('sign','Your expression is the negative of the correct one. Recheck the signs.',.3);return NO('arith',`Your expression is the correct one multiplied by ${fnum(rel.c,3)}. Check the leading coefficient.`,.4)}
return NO('concept','That expression is not equivalent to the correct answer.')}
function gMC(sp,i){if(i===''||i==null||i<0)return{unk:1,msg:'Choose an option.'};if(+i==sp.v)return OK(sp.why?sp.why[sp.v]:'');const w=sp.why&&sp.why[i];return NO((sp.tags&&sp.tags[i])||'concept',w||'That option is not correct.')}

/* ---------- physical quantities with units ---------- */
const UT=(()=>{const D=(o)=>o,t={};
const base=(n,s,d)=>t[n]={s,d};
base('m',1,{m:1});base('kg',1,{kg:1});base('g',1e-3,{kg:1});base('s',1,{s:1});base('A',1,{A:1});base('K',1,{K:1});base('mol',1,{mol:1});
base('N',1,{kg:1,m:1,s:-2});base('J',1,{kg:1,m:2,s:-2});base('W',1,{kg:1,m:2,s:-3});base('Pa',1,{kg:1,m:-1,s:-2});base('Hz',1,{s:-1});base('Bq',1,{s:-1});
base('C',1,{A:1,s:1});base('V',1,{kg:1,m:2,s:-3,A:-1});base('ohm',1,{kg:1,m:2,s:-3,A:-2});base('F',1,{kg:-1,m:-2,s:4,A:2});base('H',1,{kg:1,m:2,s:-2,A:-2});
base('T',1,{kg:1,s:-2,A:-1});base('Wb',1,{kg:1,m:2,s:-2,A:-1});base('eV',1.602176634e-19,{kg:1,m:2,s:-2});base('L',1e-3,{m:3});
base('min',60,{s:1});base('h',3600,{s:1});base('hr',3600,{s:1});base('day',86400,{s:1});base('yr',3.156e7,{s:1});base('u',1.66054e-27,{kg:1});base('amu',1.66054e-27,{kg:1});
base('rad',1,{});base('deg',Math.PI/180,{});base('rev',2*Math.PI,{});base('rpm',2*Math.PI/60,{s:-1});base('cal',4.184,{kg:1,m:2,s:-2});base('kWh',3.6e6,{kg:1,m:2,s:-2});base('atm',101325,{kg:1,m:-1,s:-2});base('ly',9.461e15,{m:1});base('AU',1.496e11,{m:1});
t['Ω']=t.ohm;t['°']=t.deg;t['Å']={s:1e-10,d:{m:1}};
const P={k:1e3,M:1e6,G:1e9,T:1e12,m:1e-3,c:1e-2,'µ':1e-6,u:1e-6,n:1e-9,p:1e-12,d:1e-1};
const lookup=n=>{if(t[n])return t[n];if(n=='kWh')return t.kWh;if(n.length>1&&P[n[0]]&&t[n.slice(1)]&&n.slice(1)!='kg'&&!/^(min|rad|deg|rev|rpm|cal|atm|day|hr|amu|ly|AU)$/.test(n.slice(1))||n.length>1&&P[n[0]]&&/^(eV|cal|rad)$/.test(n.slice(1))&&t[n.slice(1)])return{s:P[n[0]]*t[n.slice(1)].s,d:t[n.slice(1)].d};return null};
function parse(str){let u=String(str).trim().replace(/[·⋅*×]/g,' ').replace(/[−–—]/g,'-').replace(/²/g,'^2').replace(/³/g,'^3').replace(/⁻¹/g,'^-1').replace(/⁻²/g,'^-2').replace(/[()]/g,' ').replace(/\[.*?\]/g,' ').replace(/\^\{(-?\d+)\}/g,'^$1');
const segs=u.split('/'),d={},sc={v:1};const add=(seg,sign)=>{seg.trim().split(/\s+/).filter(Boolean).forEach(tok=>{const m=tok.match(/^([A-Za-zµΩ°Å]+?)(?:\^?(-?\d+))?$/);if(!m)throw Error('bad');const e=lookup(m[1]);if(!e)throw Error('Unknown unit “'+m[1]+'”');const p=(m[2]?+m[2]:1)*sign;sc.v*=Math.pow(e.s,p);for(const k in e.d){d[k]=(d[k]||0)+e.d[k]*p}})};
segs.forEach((sg,i)=>add(sg,i==0?1:-1));Object.keys(d).forEach(k=>{if(!d[k])delete d[k]});return{s:sc.v,d}}
const same=(a,b)=>{const k=new Set([...Object.keys(a),...Object.keys(b)]);for(const x of k)if((a[x]||0)!=(b[x]||0))return false;return true};
return{parse,same}})();
function uH(s){return esc(String(s)).replace(/\^\{?(-?\d+)\}?/g,'<sup>$1</sup>').replace(/\s*[x×]\s*10<sup>/g,'×10<sup>')}
function pQty(s){s=String(s??'').trim().replace(/[−–—]/g,'-').replace(/\s*(?:[x×*]|\\times)\s*10\s*\^\s*\{?\s*(-?\d+)\s*\}?/,'e$1');const m=s.match(/^([-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?)\s*(.*)$/);if(!m)throw Error('Enter a number followed by its unit, for example 12.5 m/s');return{n:parseFloat(m[1]),us:m[2].trim().replace(/\[.*?\]\s*$/,'').trim()}}
function gQty(sp,s){let q;try{q=pQty(s)}catch(e){return{unk:1,msg:e.message}}
const ev=sp.v,tol=sp.tol??.02,ab=sp.abs||0,within=(x,a)=>Math.abs(x-a)<=(a==0&&!ab?1e-12:Math.max(tol*Math.abs(a),ab));
let eu;try{eu=UT.parse(sp.u||'')}catch(e){eu={s:1,d:{}}}const dimless=!Object.keys(eu.d).length&&!sp.u;
let val=q.n,hasU=!!q.us;
if(hasU){let u;try{u=UT.parse(q.us)}catch(e){return{unk:1,msg:/Unknown unit/.test(e.message)?e.message+'. Try forms like m/s^2, N, kg m/s.':'I could not read that unit. Try forms like m/s^2, N, kg m/s.'}}
if(UT.same(u.d,eu.d))val=q.n*u.s/eu.s;else{if(within(q.n,ev))return NO('units',`The number is right but the unit is for a different quantity. The answer is in ${sp.u}.`,.5);return NO('units','Your unit measures a different kind of quantity than the one asked for. Check the formula and its units.',0)}}
else if(!dimless&&Object.keys(eu.d).length&&within(q.n,ev))return NO('units','Your value is right but the unit is missing. Always include the unit with a physical answer.',.75);
if(within(val,ev))return OK(hasU&&q.us.replace(/\s/g,'')!=String(sp.u||'').replace(/\s/g,'')?`Correct (your unit was converted to ${sp.u}).`:'Correct.');
for(const w of sp.wr||[])if(within(val,w.v))return NO(w.tag,w.msg);
if(ev!=0&&within(-val,ev))return NO('sign','Your magnitude is right but the sign (direction) is opposite. Check which direction you chose as positive.');
if(ev!=0&&val!=0&&val/ev>0){const l=Math.log10(val/ev),r=Math.round(l);if(r!=0&&Math.abs(l-r)<.02)return NO('powers','Your answer is off by a power of ten. Check your unit conversions (for example cm to m, or kilo and milli prefixes).')}
if(Math.abs(val-ev)<=Math.max(.06*Math.abs(ev),ab*3))return NO('round','Close, but outside the accepted rounding error. Keep extra digits in intermediate steps and round only at the end.',.5);
return NO('calc','That value is not correct.')}
function gPart(pt,inp){const sp=pt.a;switch(pt.ty){case'num':return gNum(sp,inp);case'set':return gSet(sp,inp);case'int':return gInt(sp,inp);case'expr':return gExpr(sp,inp);case'mc':return gMC(sp,inp);case'qty':return gQty(sp,inp);case'self':return{self:1}}return{unk:1,msg:'This question type cannot be graded automatically.'}}
function grade(q,inps){if(q.parts[0].ty=='self')return{self:1,parts:[{self:1}],sc:0,ok:0};const pr=q.parts.map((pt,i)=>gPart(pt,inps[i]));if(pr.some(z=>z.unk))return{unk:1,msg:pr.find(z=>z.unk).msg,parts:pr};
const w=q.parts.map(p=>p.w||1),W=w.reduce((a,b)=>a+b,0),sc=pr.reduce((a,z,i)=>a+z.sc*w[i],0)/W,ok=pr.every(z=>z.ok);
const bad=pr.filter(z=>!z.ok&&z.tag);return{sc,ok:ok?1:0,parts:pr,tag:bad.length?bad[0].tag:'',msg:ok?'Correct.':bad.length?bad[0].msg:'Not quite.'}}
/* ---------- question construction helpers ---------- */
const KIND={qty:'Quantity with units',num:'Numeric',set:'Solution set',int:'Interval',expr:'Expression',mc:'Multiple choice',self:'Written (self-marked)'};
function Q(o){o.parts=o.parts||[{ty:o.ty,a:o.a,ex:o.ex,opts:o.opts,l:o.l,u:o.u}];o.kind=o.parts.length>1?'Multi-part':KIND[o.parts[0].ty];o.mk=o.mk||o.df+1;o.h=o.h||[];o.st=o.st||[];o.f=o.f||[];return o}
return{pQty,uH,gQty,pQty,UT,ratOf,pgcd,ratReduce,isReduced,rng,mt,qh,esc,parse,ev,evs,a2t,polyOf,equiv,grade,gPart,pNum,pSet,pInt,iTex,iPlain,Q,gcd,R6,fnum,frT,frP,pt,pp,facT,fac,fromRoots,pa,ps,pm,pk,pev,pdiv,pdv,ppow,pcomp,trim,lf,usesVar,isExpanded,fullyFactored,ratRoot,normI,iComp,XS,close}
})();
if(typeof module!='undefined')module.exports=M;
