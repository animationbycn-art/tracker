/* ===== CURRICULUM, FORMULAS, MASTERY MODEL, RECOMMENDATIONS ===== */
let CH=[
{n:'Function transformations',s:'Translations, reflections, stretches, combining transformations, invariant points, inverse of a relation',ic:'f(x)'},
{n:'Radical functions',s:'Domain and range, transformations of y = √x, square root of a function, radical equations, extraneous roots',ic:'√x'},
{n:'Polynomial functions',s:'Degree, end behaviour, Remainder & Factor Theorems, solving polynomial equations, graphs and symmetry',ic:'x³'},
{n:'Trigonometry and the unit circle',s:'Angles and radian measure, the unit circle, exact values, trigonometric ratios, introductory equations',ic:'θ'},
{n:'Trigonometric functions and graphs',s:'Sine, cosine and tangent graphs, amplitude, period, phase shift, modelling, equations',ic:'∿'},
{n:'Trigonometric identities',s:'Reciprocal, quotient and Pythagorean identities, sum, difference and double-angle, proving identities',ic:'sin²'},
{n:'Exponential functions',s:'Characteristics, transformations, exponent laws, growth and decay, solving exponential equations',ic:'eˣ'},
{n:'Logarithmic functions',s:'Understanding logarithms, transformations, laws of logarithms, logarithmic and exponential equations',ic:'log'},
{n:'Rational functions',s:'Transformations of y = 1/x, asymptotes, holes, intercepts, connecting graphs and rational equations',ic:'a/b'},
{n:'Function operations',s:'Sums, differences, products, quotients and composition of functions, domains',ic:'f∘g'},
{n:'Permutations, combinations and the binomial theorem',s:'Counting principle, permutations, combinations, Pascal’s triangle, binomial expansions',ic:'nCr'},
{n:'Beyond the course',s:'Extension skills that go past BC Pre-Calculus 12: inequalities, sine and cosine laws, piecewise functions, growth rates',ic:'+'}];
const GMAP={p_rem:2,p_end:2,p_fact:2,p_div:2,p_trans:0,p_zeros:2,p_sym:2,pe_solve:2,pe_rrt:2,pe_ineq:11,pe_model:2,pe_grp:2,r_dom:8,r_asym:8,r_int:8,r_solve:8,r_ineq:11,r_simp:8,t_rad:3,t_exact:3,t_quad:3,t_tri:11,t_ident:5,t_appl:3,t_comp:5,tf_params:4,tf_write:4,tf_model:4,tf_solve:4,tf_graph:4,tf_roc:4,e_laws:6,e_growth:6,l_eval:7,l_laws:7,l_graph:7,e_graph:6,l_inv:7,l_scale:7,se_exp:6,se_log:7,se_logeq:7,se_app:7,se_ineq:11,cf_ops:9,cf_comp:9,cf_dom:9,cf_inv:0,cf_piece:11,cf_beh:11,cf_model:9,w_0:2,w_1:11,w_2:8,w_3:5,w_4:4,w_5:7,w_6:7,w_7:9};
Object.keys(GMAP).forEach(k=>{if(G[k])G[k].ch=GMAP[k]});
const DF=['Foundational','Intermediate','Advanced','Exam challenge'];
let FM=[
['rem',0,'Remainder Theorem','f(x)=(x-a)\\,q(x)+f(a)','When f(x) is divided by x − a, the remainder is f(a). Divisors ax − b: evaluate at b/a.'],
['fac',0,'Factor Theorem','(x-a)\\text{ is a factor of }f(x)\\Leftrightarrow f(a)=0','Use it to test candidate zeros and to factor polynomials of degree 3 or more.'],
['end',0,'End behaviour of polynomials','y=a_{n}x^{n}+\\dots\\;\\Rightarrow\\;\\text{ends follow }a_{n}x^{n}','Even degree: ends point the same way. Odd degree: opposite ways. a_n > 0 means the right end rises. At most n − 1 turning points.'],
['div',0,'Division statement','f(x)=d(x)\\,q(x)+r(x),\\quad \\deg r<\\deg d','Check any division by multiplying back. Use synthetic division for divisors x − a.'],
['trans',0,'Transformations','y=a\\,f\\!\\left(b(x-h)\\right)+k','a: vertical stretch/reflection. b: horizontal compression by 1/b (negative reflects in the y-axis). h, k: shifts. Image of (x, y) is (x/b + h, ay + k).'],
['sym',0,'Even and odd symmetry','\\text{even: }f(-x)=f(x)\\qquad\\text{odd: }f(-x)=-f(x)','Even graphs are symmetric about the y-axis; odd graphs about the origin.'],
['quad',1,'Quadratic formula','x=\\frac{-b\\pm\\sqrt{b^{2}-4ac}}{2a}','The discriminant b² − 4ac decides: > 0 two real roots, = 0 one, < 0 none (real).'],
['rrt',1,'Rational Root Theorem','\\text{possible rational zeros}=\\pm\\frac{p}{q},\\ p\\mid a_{0},\\ q\\mid a_{n}','List candidates, then test with the Factor Theorem.'],
['pineq',1,'Polynomial inequalities','\\text{Factor}\\to\\text{critical values}\\to\\text{sign chart}','Zeros of odd multiplicity change the sign; zeros of even multiplicity do not. Include zeros only for ≤ and ≥.'],
['cubes',1,'Sum and difference of cubes','a^{3}\\pm b^{3}=(a\\pm b)(a^{2}\\mp ab+b^{2})','Also: a² − b² = (a − b)(a + b). The quadratic factor of a cube sum or difference does not factor over the reals.'],
['rat',2,'Rational functions','f(x)=\\frac{p(x)}{q(x)},\\ q(x)\\neq 0','Factor numerator and denominator, state restrictions, then cancel. Restrictions come from the original denominator.'],
['asym',2,'Asymptotes','\\deg p<\\deg q:\\ y=0\\quad \\deg p=\\deg q:\\ y=\\frac{a_{n}}{b_{n}}\\quad \\deg p=\\deg q+1:\\ \\text{oblique}','Vertical asymptotes are at zeros of the denominator that do not cancel. The oblique asymptote is the quotient of the division.'],
['hole',2,'Holes (removable discontinuities)','\\text{common factor }(x-a)\\Rightarrow\\text{hole at }x=a','Find the y-coordinate by substituting a into the simplified function.'],
['rateq',2,'Rational equations','\\text{Multiply by the LCD, solve, then reject restricted values}','Always check each solution in the original equation.'],
['rineq',2,'Rational inequalities','\\text{Critical values: zeros of top and bottom}','Never include zeros of the denominator. Use a sign chart for the quotient.'],
['rad',3,'Degrees and radians','\\theta_{\\text{rad}}=\\theta_{\\text{deg}}\\cdot\\frac{\\pi}{180}\\qquad 180^{\\circ}=\\pi\\text{ rad}','Multiply by π/180 for radians, 180/π for degrees.'],
['arc',3,'Arc length and sector area','s=r\\theta\\qquad A=\\frac{1}{2}r^{2}\\theta','θ must be in radians.'],
['special',3,'Special angles','\\sin30^{\\circ}=\\tfrac{1}{2},\\ \\sin45^{\\circ}=\\tfrac{\\sqrt{2}}{2},\\ \\sin60^{\\circ}=\\tfrac{\\sqrt{3}}{2}','Cosine reverses these: cos 60° = 1/2, cos 45° = √2/2, cos 30° = √3/2. tan = sin/cos.'],
['cast',3,'CAST rule','\\text{I: all}\\ \\ \\text{II: }\\sin\\ \\ \\text{III: }\\tan\\ \\ \\text{IV: }\\cos','Tells which ratios are positive in each quadrant.'],
['pyth',3,'Pythagorean identities','\\sin^{2}\\theta+\\cos^{2}\\theta=1\\qquad 1+\\tan^{2}\\theta=\\sec^{2}\\theta','Derived from x² + y² = 1 on the unit circle.'],
['sohcahtoa',3,'Right-triangle ratios','\\sin\\theta=\\frac{\\text{opp}}{\\text{hyp}},\\ \\cos\\theta=\\frac{\\text{adj}}{\\text{hyp}},\\ \\tan\\theta=\\frac{\\text{opp}}{\\text{adj}}','Label the sides relative to the angle you are using.'],
['sinlaw',3,'Sine law','\\frac{a}{\\sin A}=\\frac{b}{\\sin B}=\\frac{c}{\\sin C}','Use for AAS, ASA and the ambiguous case SSA.'],
['coslaw',3,'Cosine law','c^{2}=a^{2}+b^{2}-2ab\\cos C','Use for SAS and SSS.'],
['ident',3,'Quotient and reciprocal identities','\\tan x=\\frac{\\sin x}{\\cos x},\\ \\sec x=\\frac{1}{\\cos x},\\ \\csc x=\\frac{1}{\\sin x},\\ \\cot x=\\frac{\\cos x}{\\sin x}','Rewrite everything in sine and cosine to simplify.'],
['cmpa',3,'Compound angle formulas','\\sin(A\\pm B)=\\sin A\\cos B\\pm\\cos A\\sin B','cos(A ± B) = cos A cos B ∓ sin A sin B.   tan(A ± B) = (tan A ± tan B)/(1 ∓ tan A tan B).'],
['dbl',3,'Double angle formulas','\\sin2\\theta=2\\sin\\theta\\cos\\theta\\qquad \\cos2\\theta=\\cos^{2}\\theta-\\sin^{2}\\theta=2\\cos^{2}\\theta-1','Also cos 2θ = 1 − 2 sin²θ.'],
['sinus',4,'Sinusoidal functions','y=a\\sin\\!\\big(b(x-c)\\big)+d','Amplitude |a|, period 2π/|b|, phase shift c, vertical shift d, midline y = d. Max = d + |a|, min = d − |a|.'],
['trigeq',4,'Solving trig equations','\\text{Isolate the ratio}\\to\\text{reference angle}\\to\\text{CAST}','Give all solutions in the stated interval. For quadratic-type equations, factor first and reject values outside [−1, 1].'],
['roc',4,'Rates of change','\\text{AROC}=\\frac{f(b)-f(a)}{b-a}','For instantaneous rate use a very small interval around the point.'],
['expl',5,'Exponent laws','b^{m}b^{n}=b^{m+n},\\ \\frac{b^{m}}{b^{n}}=b^{m-n},\\ (b^{m})^{n}=b^{mn},\\ b^{-n}=\\frac{1}{b^{n}},\\ b^{m/n}=\\sqrt[n]{b^{m}}','Same base: add/subtract exponents. Rational exponents are roots.'],
['growth',5,'Growth and decay models','A=A_{0}b^{t/T}\\quad A=P\\!\\left(1+\\tfrac{r}{n}\\right)^{nt}\\quad A=Pe^{rt}','Doubling/half-life: b = 2 or 1/2 and T is the period. Continuous growth uses e.'],
['logdef',5,'Definition of a logarithm','\\log_{b}x=y\\Leftrightarrow b^{y}=x\\quad(b>0,\\ b\\neq1,\\ x>0)','The logarithm is the exponent.'],
['cob',5,'Change of base','\\log_{b}x=\\frac{\\log x}{\\log b}=\\frac{\\ln x}{\\ln b}','Lets you evaluate any logarithm with a calculator.'],
['loglaws',5,'Logarithm laws','\\log_{b}(MN)=\\log_{b}M+\\log_{b}N\\quad \\log_{b}\\frac{M}{N}=\\log_{b}M-\\log_{b}N\\quad \\log_{b}M^{p}=p\\log_{b}M','Check the domain: arguments must stay positive.'],
['logg',5,'Logarithmic graphs','y=\\log_{b}(x-h)+k:\\ \\text{asymptote }x=h,\\ \\text{domain }x>h','Reflect/compress horizontally changes the domain direction; the x-intercept is where the argument equals 1 (before shifting).'],
['expg',5,'Exponential graphs','y=a\\,b^{x-h}+k:\\ \\text{asymptote }y=k','Range is y > k when a > 0 and y < k when a < 0. y-intercept: f(0).'],
['inv',7,'Inverse functions','f^{-1}(f(x))=x,\\quad \\text{swap }x\\leftrightarrow y\\text{ and solve}','Domain of f⁻¹ = range of f. The graph of f⁻¹ is the reflection of f in y = x. An exponential and a logarithm with the same base are inverses.'],
['scales',5,'Logarithmic scales','\\mathrm{pH}=-\\log[\\mathrm{H^{+}}]\\quad L=10\\log\\tfrac{I}{I_{0}}\\quad M=\\log\\tfrac{I}{I_{0}}','Each +1 on the Richter scale is 10× the intensity; each +10 dB is 10× the sound intensity.'],
['expeq',6,'Exponential equations (same base)','b^{f(x)}=b^{g(x)}\\Rightarrow f(x)=g(x)','Rewrite both sides with the same base. For b^{2x}+… use u = b^x (u > 0).'],
['logsolve',6,'Exponential equations (logarithms)','b^{x}=N\\Rightarrow x=\\frac{\\log N}{\\log b}','Isolate the exponential first, then take logarithms of both sides.'],
['logeq',6,'Logarithmic equations','\\log_{b}f(x)=k\\Rightarrow f(x)=b^{k}','Combine logs first. ALWAYS check solutions in the original equation and reject any that make an argument ≤ 0.'],
['expineq',6,'Exponential inequalities','b>1:\\ \\text{keep direction}\\qquad 0<b<1:\\ \\text{reverse}','Also use the domain for logarithmic inequalities.'],
['ops',7,'Combining functions','(f\\pm g)(x)=f(x)\\pm g(x)\\quad (fg)(x)=f(x)g(x)\\quad \\left(\\tfrac{f}{g}\\right)(x)=\\tfrac{f(x)}{g(x)},\\ g(x)\\neq0','The domain is the intersection of the domains (and g ≠ 0 for quotients).'],
['comp',7,'Composition','(f\\circ g)(x)=f\\big(g(x)\\big)','Apply g first. Domain: x in the domain of g with g(x) in the domain of f.'],
['dom',7,'Domain rules','\\sqrt{\\ }\\ge0\\qquad \\frac{1}{\\ }\\neq0\\qquad \\log(\\ )>0','Combine all restrictions and write the result in interval notation.'],
['piece',7,'Piecewise and absolute value','|A|=c\\Rightarrow A=c\\ \\text{or}\\ A=-c\\quad(c\\ge0)','For sums of absolute values, split into cases at the critical values.'],
['behav',7,'Growth comparison','\\text{exponential}\\gg\\text{polynomial}\\gg\\text{logarithmic}','As x → ∞, exponentials eventually outgrow any power function.']].map(a=>({id:a[0],ch:+a[1],t:a[2],x:a[3],n:a[4]}));
const FMAP={rem:2,fac:2,end:2,div:2,trans:0,sym:2,quad:2,rrt:2,pineq:11,cubes:2,rat:8,asym:8,hole:8,rateq:8,rineq:11,rad:3,arc:3,special:3,cast:3,pyth:3,sohcahtoa:3,sinlaw:11,coslaw:11,ident:5,cmpa:5,dbl:5,sinus:4,trigeq:4,roc:4,expl:6,growth:6,logdef:7,cob:7,loglaws:7,logg:7,expg:6,inv:0,scales:7,expeq:6,logsolve:7,logeq:7,expineq:11,ops:9,comp:9,dom:9,piece:11,behav:11};
FM.forEach(f=>{if(FMAP[f.id]!=null)f.ch=FMAP[f.id]});
[['trf',0,'General transformation','y=a\\,f\\big(b(x-h)\\big)+k\\qquad (x,y)\\to\\left(\\tfrac{x}{b}+h,\\ ay+k\\right)','a: vertical stretch by |a| (reflect in the x-axis if negative). b: horizontal stretch by 1/|b| (reflect in the y-axis if negative). h: right if positive. k: up if positive.'],
['hlt',0,'Inverse and the horizontal line test','(x,y)\\to(y,x)\\quad f^{-1}\\text{ is a function}\\Leftrightarrow f\\text{ passes the horizontal line test}','Swap x and y and solve for y. Restrict the domain of a non-one-to-one function to get an inverse that is a function.'],
['rdf',1,'Radical function y = a√(b(x − h)) + k','\\text{Domain: }b(x-h)\\ge0\\qquad \\text{Range: }y\\ge k\\ (a>0)\\ \\text{or}\\ y\\le k\\ (a<0)','The endpoint (starting point) is (h, k). Invariant points of y = √f(x) occur where f(x) = 0 or f(x) = 1.'],
['rdeq',1,'Solving radical equations','\\sqrt{A}=B\\ \\Rightarrow\\ A=B^{2},\\ B\\ge0','Isolate the radical, square both sides, solve, then check every root in the original equation. Reject extraneous roots.'],
['fcp',10,'Fundamental counting principle','m\\times n\\times p\\times\\cdots','Multiply the number of choices at each stage. Handle restrictions first. For “at least one”, use total − none.'],
['perm',10,'Permutations','{}_{n}P_{r}=\\dfrac{n!}{(n-r)!}\\qquad \\dfrac{n!}{a!\\,b!\\,c!}','Order matters. With identical objects, divide by the factorial of each repeated count.'],
['comb',10,'Combinations','{}_{n}C_{r}=\\dfrac{n!}{r!\\,(n-r)!}={}_{n}C_{n-r}','Order does not matter. For separate groups, multiply the combinations.'],
['binom',10,'Binomial theorem','(a+b)^{n}=\\sum_{k=0}^{n}{}_{n}C_{k}\\,a^{n-k}b^{k}\\qquad t_{k+1}={}_{n}C_{k}\\,a^{n-k}b^{k}','The coefficients are row n of Pascal’s triangle. Find a specific term by setting the power of x equal to the target.']].forEach(a=>FM.push({id:a[0],ch:a[1],t:a[2],x:a[3],n:a[4]}));
let FMI={};FM.forEach(f=>FMI[f.id]=f);
const ERR={sign:['Sign errors','Write every substitution in brackets and re-check the sign after each step.'],calc:['Incorrect result','Re-do the calculation slowly and compare with the worked solution step by step.'],round:['Rounding','Keep full precision until the final step, then round once.'],unit:['Degree / radian mix-ups','Check your calculator mode and convert angles before using formulas.'],inverse:['Reciprocal / inverse mix-ups','Label what is "over" what before dividing.'],form:['Answer form (not simplified or not exact)','Read what the question asks: exact vs decimal, expanded vs factored, single log vs expanded.'],arith:['Arithmetic or constant slips','Expand and check the constant term; verify by substituting a value.'],missing:['Missing solutions','After solving, count the solutions you expect (degree, quadrants, ± roots).'],extra:['Extra / invalid solutions','Substitute each solution back into the original equation.'],extraneous:['Extraneous roots not rejected','Always check against the domain of the original equation before stating the answer.'],boundary:['Open vs closed endpoints','Use brackets only where equality holds and the expression is defined.'],direction:['Inequality direction','Test one value from each interval in the ORIGINAL inequality.'],interval:['Wrong intervals chosen','Build a full sign chart and test each interval.'],concept:['Concept gap','Revisit the formula and a worked example before practising again.'],skipped:['Skipped','Attempt the question and use a hint if you are stuck.']};
ERR.powers=['Powers of ten and unit prefixes','Write every quantity in SI units (m, kg, s) before substituting, and write large or small numbers in scientific notation.'];ERR.unit=ERR.unit;ERR.units=['Units','Carry the units through every step. They should combine to the unit of the quantity you want.'];
const errName=t=>(ERR[t]||ERR.concept)[0],errTip=t=>(ERR[t]||ERR.concept)[1];
const LV=['Not started','Learning','Practising','Proficient','Mastered'];
const DW=[.7,1,1.25,1.5],HC=[1,.85,.7,.5];
/* ---- mastery: transparent, revisable ---- */
/* 'Explain & justify' banks: w_0…w_7, w_n0…w_n10. Physics work/energy ids (w_work, w_ke…) are ordinary skills. */
const isEx=g=>/^w_n?\d+$/.test(g);
function mastery(att,gid,now=Date.now()){
const a=att.filter(x=>x.g==gid&&x.tag!='skipped'||x.g==gid&&x.tag=='skipped').sort((p,q)=>q.t-p.t);const n=a.length;
if(!n)return{lv:0,n:0,acc:0,wn:0,why:'No attempts yet.',days:null,stale:0};
const w=a.slice(0,12);let sw=0,sv=0;w.forEach((x,i)=>{const wt=Math.pow(.85,i)*DW[x.df??1];sw+=wt;sv+=wt*(x.sc??0)*(HC[Math.min(3,x.h||0)])});
const acc=sv/sw;const okHard=w.filter(x=>x.ok&&(x.df||0)>=2).length,okMid=w.filter(x=>x.ok&&(x.df||0)>=1).length;const recent5=w.slice(0,5);const cleanRecent=recent5.length>=5&&recent5.every(x=>x.ok&&!(x.h>0));
let lv=1;const why=[];
if(n>=4&&acc>=.6)lv=2;if(n>=8&&acc>=.8&&okMid>=2)lv=3;if(n>=12&&acc>=.9&&okHard>=3&&cleanRecent)lv=4;
const days=Math.floor((now-a[0].t)/864e5);let stale=0;if(lv>=3&&days>=21){stale=1}if(days>=60&&lv>1){lv--;why.push('Lowered one level: not practised for '+days+' days.')}
const need=[];if(lv<2){if(n<4)need.push((4-n)+' more attempt'+(4-n==1?'':'s'));if(acc<.6)need.push('recency-weighted accuracy of 60%+ (now '+Math.round(acc*100)+'%)')}
else if(lv<3){if(n<8)need.push((8-n)+' more attempts');if(acc<.8)need.push('80%+ accuracy (now '+Math.round(acc*100)+'%)');if(okMid<2)need.push('2 correct answers at Intermediate or higher')}
else if(lv<4){if(n<12)need.push((12-n)+' more attempts');if(acc<.9)need.push('90%+ accuracy (now '+Math.round(acc*100)+'%)');if(okHard<3)need.push((3-okHard)+' more correct at Advanced or Exam level');if(!cleanRecent)need.push('5 correct in a row without hints')}
return{lv,n,acc,days,stale,why:`${n} attempt${n==1?'':'s'}; recency-weighted accuracy ${Math.round(acc*100)}% (last 12, newer and harder questions count more, hints reduce credit).`+(need.length?` To reach ${LV[Math.min(4,lv+1)]}: ${need.join('; ')}.`:lv==4?' Top level: keep accuracy ≥ 90% to hold it.':'')+(why.length?' '+why.join(' '):'')}}
const skillsOf=ch=>Object.values(G).filter(g=>g.ch==ch);
function chMastery(att,ch){const sk=skillsOf(ch);const ms=sk.map(g=>mastery(att,g.id));return{pct:sk.length?ms.reduce((a,m)=>a+m.lv,0)/(4*sk.length):0,started:ms.filter(m=>m.lv>0).length,total:sk.length,mastered:ms.filter(m=>m.lv==4).length,ms}}
function accOf(a){const n=a.length;if(!n)return null;return a.reduce((s,x)=>s+x.sc,0)/n}
/* ---- grounded recommendations ---- */
function recommend(att,now=Date.now(),open=0){
const out=[];const by={};att.forEach(x=>(by[x.g]=by[x.g]||[]).push(x));
Object.keys(by).forEach(g=>{const a=by[g].sort((p,q)=>q.t-p.t),last=a.slice(0,6),m=mastery(att,g,now),bad=last.filter(x=>!x.ok),G0=G[g];if(!G0)return;
if(last.length>=3&&bad.length/last.length>=.5){const tags={};bad.forEach(x=>tags[x.tag]=(tags[x.tag]||0)+1);const top=Object.entries(tags).sort((p,q)=>q[1]-p[1])[0];out.push({p:100-m.acc*40,kind:'weak',g,ch:G0.ch,title:'Review '+G0.name,why:`You missed ${bad.length} of your last ${last.length} questions here${top?`; most common issue: ${errName(top[0]).toLowerCase()}`:''}.`,mode:'guided',df:Math.max(0,Math.min(...last.map(x=>x.df||0)))})}
else if(m.stale&&m.lv>=3)out.push({p:55,kind:'refresh',g,ch:G0.ch,title:'Refresh '+G0.name,why:`Last practised ${m.days} days ago while at ${LV[m.lv]} level — a short check keeps it from slipping.`,mode:'focus',df:1});
else if(m.lv==3&&m.acc>=.85)out.push({p:50,kind:'stretch',g,ch:G0.ch,title:'Exam challenge: '+G0.name,why:`You are Proficient (${Math.round(m.acc*100)}% recent accuracy). Harder questions are what move you to Mastered.`,mode:'focus',df:3})});
if(open>=3)out.push({p:90,kind:'mistakes',title:`Review ${open} open mistakes`,why:'Re-attempting the exact questions you missed is the quickest way to close gaps.',mode:'mistakes'});
const started=new Set(Object.keys(by));let best=null;CH.forEach((c,i)=>{const sk=skillsOf(i);const un=sk.filter(g=>!started.has(g.id)&&!isEx(g.id));const pr=sk.filter(g=>!isEx(g.id)).length-un.length;if(un.length&&(!best||pr>best.pr))best={pr,g:un[0],ch:i}});
if(best&&att.length<400)out.push({p:best.pr?40:60,kind:'new',g:best.g.id,ch:best.ch,title:'Start '+best.g.name,why:best.pr?`You have started ${best.pr} skill${best.pr==1?'':'s'} in ${CH[best.ch].n}; this is the next one.`:`You have not practised ${CH[best.ch].n} yet.`,mode:'guided',df:0});
return out.sort((a,b)=>b.p-a.p).slice(0,5)}
function pickDf(att,gid,sess){const m=mastery(att,gid);let d=[0,0,1,2,3][m.lv];if(m.lv==1&&m.n>=2&&m.acc>.75)d=1;if(sess){if(sess.streak>=2)d=Math.min(3,d+1);if(sess.miss>=1&&sess.lastBad)d=Math.max(0,d-1)}return Math.max(0,Math.min(3,d))}
const MODES={focus:['Focus','One skill at a time with instant feedback.','Pick a skill or whole chapter. Difficulty adapts to your mastery unless you set it.'],mixed:['Mixed','Interleaved questions across chapters.','Interleaving improves long-term retention. Weak skills appear more often.'],guided:['Guided','Progressive hints and worked steps.','Three hint levels per question. Hints reduce credit, so mastery stays honest.'],exam:['Exam simulation','Timed paper, feedback at the end.','No hints, no instant feedback. Flag and revisit questions. Marks and a full review at the end.'],mistakes:['Mistake review','Re-attempt what you missed.','Retry the exact questions first; then similar ones.'],speed:['Speed practice','Quick fire against the clock.','Short questions, no hints. Builds fluency, not depth.'],check:['Check-up','One question per skill.','Finds the best place to start.'],challenge:['Challenge','Exam-challenge difficulty, three lives.','Stay alive as long as you can. Partial credit counts.']};
let MS_seq=0;
function makeQ(gid,df,seed){const r=M.rng(seed);const q=G[gid].fn(r,df);q.g=gid;q.ch=G[gid].ch;q.df=q.df!=null?q.df:df;q.sd=seed;q.nm=G[gid].name;delete q._v;return q}
function newSeed(){MS_seq++;return(Date.now()+MS_seq*7919+Math.floor(Math.random()*1e6))>>>0}
