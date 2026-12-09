/* ===================== MATH LESSONS C (Ch 7-12: exponentials, logs, rational, function operations, counting, extension), own words ===================== */
{const L=(ch,n,t,sum,sk,b)=>LES.math.push({id:`m${ch}_${n}`,ch,n,t,sum,sk,b});
/* ---- Exponential functions ---- */
L(6,1,'Exponent laws','Integer and rational exponents.',['e_laws'],[
'p|Exponent laws let you simplify powers that share a base.',
'f|a^m a^n=a^{m+n}\\quad \\dfrac{a^m}{a^n}=a^{m-n}\\quad (a^m)^n=a^{mn}\\quad a^{-n}=\\dfrac{1}{a^n}\\quad a^{m/n}=\\left(\\sqrt[n]{a}\\right)^m',
'x|Simplify|Simplify $\\dfrac{(2x^3y^{-2})^3}{4x^2y}$.|Numerator: $8x^9y^{-6}$.;;Divide: $\\dfrac{8}{4}x^{9-2}y^{-6-1}=2x^7y^{-7}$.;;Answer: $\\dfrac{2x^7}{y^7}$.',
'x|Rational exponents|Evaluate $27^{2/3}$ and $8^{-1/3}$.|$27^{2/3}=(\\sqrt[3]{27})^2=3^2=9$.;;$8^{-1/3}=\\dfrac{1}{\\sqrt[3]{8}}=\\dfrac12$.',
'w|$(a+b)^n\\ne a^n+b^n$. The laws apply to products and quotients, not sums.',
'c|What is $a^0$ for $a\\ne0$?|$1$.']);

L(6,2,'Exponential functions and their graphs','Characteristics and transformations of y = a·bˣ.',['e_graph'],[
'p|An exponential function has the form $y=a\\,b^x$ with $b>0$ and $b\\ne1$. The variable is in the exponent.',
'l|Domain: all real numbers.;;Range: $y>0$ (if $a>0$).;;Horizontal asymptote $y=0$; $y$-intercept $a$.;;$b>1$: increasing (growth). $0<b<1$: decreasing (decay).',
'f|y=a\\,b^{\\,c(x-h)}+k\\quad\\text{asymptote }y=k',
'x|A transformed graph|For $y=2\\cdot3^{x-1}+4$ find the asymptote, range and $y$-intercept.|The graph is shifted up 4: asymptote $y=4$.;;Range: $y>4$.;;$y$-intercept: $2\\cdot3^{-1}+4=\\dfrac23+4=\\dfrac{14}{3}$.',
'w|A vertical shift moves the **asymptote**; a horizontal shift does not.',
'c|Why can the graph of $y=2^x$ never reach $y=0$?|A positive base raised to any power stays positive.']);

L(6,3,'Exponential growth and decay','Compound growth and half-life models.',['e_growth'],[
'f|A=A_0(1+r)^t\\qquad A=A_0\\left(\\dfrac12\\right)^{t/h}',
'k|Use the growth form when something increases by a fixed **percentage** each period, and the half-life form when the amount halves every $h$ units of time.',
'x|Compound growth|An amount of 2000 dollars is invested at 5% per year compounded annually. Find the value after 8 years.|$A=2000(1.05)^8\\approx2000(1.4775)=2954.91$ dollars.',
'x|Half-life|A sample of 80 g has a half-life of 12 h. How much remains after 30 h?|$n=\\dfrac{30}{12}=2.5$ half-lives.;;$A=80\\left(\\dfrac12\\right)^{2.5}\\approx14.1$ g.',
'w|The time $t$ and the period (annual, half-life) must use the **same units**.',
'c|What factor multiplies the amount each year if the rate is 3% growth?|$1.03$.']);

L(6,4,'Solving exponential equations with a common base','Rewrite both sides with the same base.',['se_exp'],[
'p|If $b^m=b^n$ then $m=n$. Rewrite each side as a power of the same base, then equate exponents.',
'x|Common base|Solve $9^{x+1}=27^x$.|$3^{2(x+1)}=3^{3x}$.;;$2x+2=3x$ so $x=2$.',
'x|Negative exponent|Solve $2^{x+3}=\\dfrac{1}{16}$.|$\\dfrac{1}{16}=2^{-4}$ so $x+3=-4$, $x=-7$.',
'x|Quadratic form|Solve $4^x-6\\cdot2^x+8=0$.|Let $u=2^x$: $u^2-6u+8=0$ so $(u-2)(u-4)=0$.;;$2^x=2$ gives $x=1$ and $2^x=4$ gives $x=2$.',
'w|Check that a value like $2^x=-3$ has **no** solution because $2^x>0$.',
'c|Why can you not “cancel” the bases when they differ?|The exponents are equal only if the bases are the same.']);

/* ---- Logarithmic functions ---- */
L(7,1,'Understanding logarithms','A logarithm is an exponent.',['l_eval'],[
'p|$\\log_b x$ asks: “to what power must $b$ be raised to give $x$?”',
'f|\\log_b x=y\\iff b^y=x\\qquad (b>0,\\ b\\ne1,\\ x>0)',
'x|Evaluate|Find $\\log_2 32$, $\\log_3\\dfrac19$ and $\\log_{10}0.001$.|$2^5=32$ so $\\log_232=5$.;;$3^{-2}=\\dfrac19$ so $\\log_3\\dfrac19=-2$.;;$10^{-3}=0.001$ so the value is $-3$.',
'k|$\\log_b1=0$ and $\\log_bb=1$ for every valid base, and $\\log$ with no base means base 10.',
'w|You cannot take the log of zero or a negative number.',
'c|What is $\\log_5 125$?|$3$, since $5^3=125$.']);

L(7,2,'Laws of logarithms','Product, quotient and power laws.',['l_laws'],[
'f|\\log_b(xy)=\\log_bx+\\log_by\\quad \\log_b\\dfrac xy=\\log_bx-\\log_by\\quad \\log_bx^n=n\\log_bx',
'x|Combine|Evaluate $\\log5+\\log20$.|$\\log(5\\cdot20)=\\log100=2$.',
'x|Expand|Expand $\\log\\dfrac{x^2y}{\\sqrt z}$.|$=2\\log x+\\log y-\\tfrac12\\log z$.',
'w|$\\log(x+y)$ does **not** equal $\\log x+\\log y$.',
'c|Simplify $\\log_2 8-\\log_2 2$.|$\\log_2\\dfrac82=\\log_24=2$.']);

L(7,3,'Logarithmic functions and their graphs','Inverse of the exponential function.',['l_graph','l_inv'],[
'p|The graph of $y=\\log_bx$ is the reflection of $y=b^x$ in the line $y=x$.',
'l|Domain $x>0$; range all real numbers.;;Vertical asymptote $x=0$; $x$-intercept $(1,0)$.',
'x|Transformed|For $y=\\log_2(x-3)+1$ find the asymptote, domain and $x$-intercept.|Asymptote $x=3$; domain $x>3$.;;$x$-intercept: $\\log_2(x-3)=-1$, so $x-3=\\dfrac12$ and $x=3.5$.',
'k|$\\log_b(b^x)=x$ and $b^{\\log_bx}=x$: logs and exponentials undo each other.',
'w|A horizontal shift moves the **vertical asymptote**.',
'c|What is the domain of $y=\\log(x+2)$?|$x>-2$.']);

L(7,4,'Solving exponential and logarithmic equations','Using logs to bring down exponents.',['se_log','se_logeq'],[
'x|Exponent as unknown|Solve $3^x=20$.|Take logs: $x\\ln3=\\ln20$.;;$x=\\dfrac{\\ln20}{\\ln3}\\approx2.73$.',
'x|Logs on both sides|Solve $\\log_2(x+3)+\\log_2(x-3)=4$.|Combine: $\\log_2(x^2-9)=4$ so $x^2-9=16$.;;$x^2=25$ so $x=\\pm5$.;;Check the domain ($x>3$): $x=5$ works; $x=-5$ is extraneous.',
'x|Convert|Solve $\\log_3(2x-1)=2$.|$2x-1=3^2=9$ so $x=5$.',
'w|Always check log equations in the original: the argument must stay positive.',
'c|Why was $x=-5$ rejected?|It makes $x-3$ negative, so the log is undefined.']);

L(7,5,'Applications and logarithmic scales','Half-life problems, pH and earthquakes.',['se_app','l_scale'],[
'x|Time to decay|100 g decays with half-life 8 days. When is 30 g left?|$30=100(0.5)^{t/8}$ so $0.3=0.5^{t/8}$.;;$\\dfrac t8=\\dfrac{\\ln0.3}{\\ln0.5}\\approx1.74$, so $t\\approx13.9$ days.',
'x|pH scale|pH $=-\\log[\\text{H}^+]$. Find the pH when $[\\text{H}^+]=3.2\\times10^{-5}$ mol/L.|pH $=-\\log(3.2\\times10^{-5})\\approx4.49$.',
'k|On a logarithmic scale an increase of 1 unit means the quantity is multiplied by 10. A magnitude 7 earthquake has $10^2=100$ times the amplitude of a magnitude 5 earthquake.',
'w|Keep track of whether the scale is in base 10 and what it measures.',
'c|How many times larger is pH 3 acidity than pH 5?|100 times larger.']);

/* ---- Rational functions ---- */
L(8,1,'The reciprocal function and its transformations','y = a/(b(x − h)) + k.',['r_asym','r_int'],[
'p|The parent function $y=\\dfrac1x$ has two branches, a vertical asymptote at $x=0$ and a horizontal asymptote at $y=0$.',
'f|y=\\dfrac{a}{b(x-h)}+k\\quad \\text{VA: }x=h\\quad \\text{HA: }y=k',
'x|Features|For $y=\\dfrac{2}{x-3}+1$ find the asymptotes and intercepts.|VA $x=3$, HA $y=1$.;;$y$-intercept: $\\dfrac{2}{-3}+1=\\dfrac13$.;;$x$-intercept: $\\dfrac{2}{x-3}=-1$ so $x-3=-2$ and $x=1$.',
'w|The graph never crosses the vertical asymptote and approaches the horizontal one only far out.',
'c|What is the domain of $y=\\dfrac{2}{x-3}+1$?|$x\\ne3$.']);

L(8,2,'Simplifying rational expressions','Factor, state restrictions, cancel.',['r_simp','r_dom'],[
'p|Factor the numerator and denominator, state the **restrictions** from the original denominator, then cancel common factors.',
'x|Simplify|Simplify $\\dfrac{x^2-9}{x^2-x-6}$.|$\\dfrac{(x-3)(x+3)}{(x-3)(x+2)}$.;;Restrictions: $x\\ne3$ and $x\\ne-2$.;;Simplified: $\\dfrac{x+3}{x+2}$, $x\\ne3,-2$.',
'w|The restriction $x\\ne3$ remains even though the factor cancelled.',
'c|Why is $x=3$ excluded?|It made the **original** denominator zero.']);

L(8,3,'Asymptotes and holes','Vertical, horizontal and removable discontinuities.',['r_asym','r_dom'],[
'l|A **vertical asymptote** is at each zero of the denominator that does not cancel.;;A **hole** occurs where a factor cancels; find its height from the simplified form.;;Horizontal asymptote: compare degrees. Numerator lower: $y=0$. Equal degrees: ratio of leading coefficients. Numerator higher: none (oblique if one higher).',
'x|A hole|Find the hole of $f(x)=\\dfrac{x^2-x-6}{x-3}$.|$f(x)=\\dfrac{(x-3)(x+2)}{x-3}=x+2$ for $x\\ne3$.;;Hole at $(3,\\ 5)$.',
'x|Asymptotes|Find the asymptotes of $g(x)=\\dfrac{2x+1}{x-4}$.|VA $x=4$.;;Equal degrees: HA $y=\\dfrac21=2$.',
'w|Do not draw a vertical asymptote at a factor that cancelled: it is a hole.',
'c|If the numerator has a higher degree than the denominator, is there a horizontal asymptote?|No.']);

L(8,4,'Graphing rational functions','Intercepts, asymptotes and sign.',['r_int','r_asym'],[
'x|Sketch|Describe $f(x)=\\dfrac{(x-2)(x+1)}{(x-1)(x+3)}$.|VAs at $x=1$ and $x=-3$.;;Equal degrees with leading coefficients 1: HA $y=1$.;;$x$-intercepts $2$ and $-1$.;;$y$-intercept: $\\dfrac{(-2)(1)}{(-1)(3)}=\\dfrac23$.',
'k|Use the zeros and vertical asymptotes as critical values and test the sign in each interval to place the graph above or below the axis.',
'w|The graph may cross a **horizontal** asymptote, but never a vertical one.',
'c|Where are the $x$-intercepts of a rational function?|At zeros of the numerator that do not cancel.']);

L(8,5,'Rational equations','Clear denominators and check.',['r_solve'],[
'x|Cross-multiply|Solve $\\dfrac{2}{x-1}=\\dfrac{3}{x+2}$.|$2(x+2)=3(x-1)$ so $2x+4=3x-3$.;;$x=7$. Check: $\\dfrac26=\\dfrac39$ ✓.',
'x|Extraneous|Solve $\\dfrac{x^2}{x-2}=\\dfrac{4}{x-2}$.|Multiply by $x-2$: $x^2=4$ so $x=\\pm2$.;;$x=2$ makes the denominator zero: extraneous.;;Solution: $x=-2$.',
'w|Always state restrictions first and reject any answer that violates them.',
'c|What is the first step with several fractions?|Find a common denominator (or multiply by it).']);

/* ---- Function operations ---- */
L(9,1,'Sums, differences, products and quotients of functions','Combining outputs.',['cf_ops'],[
'x|Combine|Let $f(x)=x^2+1$ and $g(x)=2x-3$. Find $f+g$, $fg$ and $f/g$.|$(f+g)(x)=x^2+2x-2$.;;$(fg)(x)=(x^2+1)(2x-3)=2x^3-3x^2+2x-3$.;;$\\left(\\dfrac fg\\right)(x)=\\dfrac{x^2+1}{2x-3}$, $x\\ne\\dfrac32$.',
'k|At a number, combine the outputs: $(f+g)(2)=f(2)+g(2)=5+1=6$.',
'w|For a quotient exclude the values where the denominator function is zero.',
'c|What is $(f-g)(2)$ here?|$5-1=4$.']);

L(9,2,'Composition of functions','Putting one function inside another.',['cf_comp'],[
'f|(f\\circ g)(x)=f\\big(g(x)\\big)',
'x|Order matters|Let $f(x)=2x+1$ and $g(x)=x^2$.|$f(g(x))=2x^2+1$.;;$g(f(x))=(2x+1)^2$.;;$f(g(3))=2(9)+1=19$.',
'w|$f\\circ g$ means apply $g$ **first**.',
'c|Is composition commutative?|No: $f(g(x))$ usually differs from $g(f(x))$.']);

L(9,3,'Domains of combined functions','Restrictions after combining.',['cf_dom'],[
'x|Sum|For $f=\\sqrt{x-1}$ and $g=\\dfrac{1}{x-4}$ find the domain of $f+g$.|Domain of $f$: $x\\ge1$. Domain of $g$: $x\\ne4$.;;Domain of $f+g$: $x\\ge1$, $x\\ne4$.',
'x|Composition|Let $f(x)=\\sqrt x$ and $g(x)=x-5$.|$f(g(x))=\\sqrt{x-5}$ has domain $x\\ge5$.;;$g(f(x))=\\sqrt x-5$ has domain $x\\ge0$.',
'k|For a composite, the input must lie in the domain of the inner function **and** its output in the domain of the outer one.',
'w|Find the domain before simplifying.',
'c|Why do the two compositions above have different domains?|The inner function is different, so different inputs are valid.']);

L(9,4,'Modelling with combined functions','Revenue, cost and profit.',['cf_model'],[
'x|Revenue|Demand is $q=200-4p$ units at price $p$. Revenue is price times quantity. Find the price that maximises revenue.|$R(p)=p(200-4p)=200p-4p^2$.;;The vertex is at $p=\\dfrac{200}{8}=25$.;;$R(25)=25\\cdot100=2500$.',
'k|Profit is revenue minus cost: $P(x)=R(x)-C(x)$.',
'w|State the answer with units and check it is in the domain of the model.',
'c|Where does a quadratic revenue model reach its maximum?|At its vertex.']);

/* ---- Counting ---- */
L(10,1,'The fundamental counting principle','Multiplying choices.',['pc_fund'],[
'k|If one task can be done in $m$ ways and a second in $n$ ways, together they can be done in $m\\times n$ ways.',
'x|Plates|A plate has 3 letters followed by 3 digits. How many plates (a) with repeats, (b) without?|(a) $26^3\\cdot10^3=17\\,576\\,000$.;;(b) $26\\cdot25\\cdot24\\cdot10\\cdot9\\cdot8=11\\,232\\,000$.',
'w|Handle a restriction (such as “must start with a vowel”) **first**.',
'c|A menu has 4 mains and 3 desserts. How many meals?|$12$.']);

L(10,2,'Permutations','Arrangements where order matters.',['pc_perm'],[
'f|n!=n(n-1)\\cdots1\\qquad {}_nP_r=\\dfrac{n!}{(n-r)!}',
'x|Choose and arrange|In how many ways can 3 of 8 runners finish 1st, 2nd and 3rd?|${}_8P_3=8\\cdot7\\cdot6=336$.',
'x|Repeated letters|How many arrangements of BOOK?|$\\dfrac{4!}{2!}=12$.',
'x|Together|Five people sit in a row. How many ways if two particular people sit together?|Treat them as one block: $4!$ arrangements, times $2!$ inside the block.;;$4!\\cdot2!=48$.',
'w|Divide by $k!$ for each group of $k$ identical items.',
'c|What is $0!$?|$1$.']);

L(10,3,'Combinations','Selections where order does not matter.',['pc_comb'],[
'f|{}_nC_r=\\dfrac{n!}{r!(n-r)!}',
'x|A committee|Choose 4 people from 10.|${}_{10}C_4=\\dfrac{10\\cdot9\\cdot8\\cdot7}{4\\cdot3\\cdot2\\cdot1}=210$.',
'x|Two groups|A committee has 3 men from 6 and 2 women from 5. How many?|${}_6C_3\\cdot{}_5C_2=20\\cdot10=200$.',
'w|Use permutations when the order or positions matter, combinations when it does not.',
'c|Why is ${}_nC_r={}_nC_{n-r}$?|Choosing $r$ to take is the same as choosing $n-r$ to leave.']);

L(10,4,'Solving factorial equations','Algebra with nPr and nCr.',['pc_solve'],[
'x|Permutation equation|Solve $\\dfrac{n!}{(n-2)!}=42$.|$n(n-1)=42$ so $n^2-n-42=0$ and $(n-7)(n+6)=0$.;;$n=7$ (reject $-6$).',
'x|Combination equation|Solve ${}_nC_2=28$.|$\\dfrac{n(n-1)}{2}=28$ so $n(n-1)=56$ and $n=8$.',
'w|$n$ must be a whole number large enough for the expression to make sense.',
'c|Why is a negative root rejected?|Factorials need non-negative integers.']);

L(10,5,'The binomial theorem','Expanding (a + b)ⁿ.',['pc_binom'],[
'f|(a+b)^n=\\sum_{k=0}^{n}{}_nC_k\\,a^{n-k}b^k',
'k|Row $n$ of Pascal’s triangle gives the coefficients: row 5 is $1,5,10,10,5,1$.',
'x|Expand|Expand $(x+2)^4$.|$x^4+4(2)x^3+6(4)x^2+4(8)x+16$.;;$=x^4+8x^3+24x^2+32x+16$.',
'x|One term|Find the coefficient of $x^3$ in $(2x-1)^5$.|$t={}_5C_3(2x)^3(-1)^2=10\\cdot8x^3\\cdot1=80x^3$.;;The coefficient is 80.',
'w|Carry the negative sign and the coefficient of $x$ through the power.',
'c|How many terms in $(a+b)^n$?|$n+1$.']);

/* ---- Beyond the course ---- */
L(11,1,'Polynomial inequalities','Sign charts.',['pe_ineq'],[
'x|Cubic|Solve $(x+2)(x-1)(x-4)\\le0$.|Critical values $-2,1,4$.;;Test intervals: negative for $x<-2$, positive on $(-2,1)$, negative on $(1,4)$, positive for $x>4$.;;Solution: $x\\le-2$ or $1\\le x\\le4$.',
'k|Include the critical values for $\\le$ and $\\ge$; exclude them for $<$ and $>$.',
'w|A double factor does **not** change the sign across its zero.',
'c|How do you find the sign in an interval?|Test any number in it.']);

L(11,2,'Rational inequalities','Critical values from numerator and denominator.',['r_ineq'],[
'x|Solve|Solve $\\dfrac{x-1}{x+3}\\ge0$.|Critical values: $x=1$ (zero) and $x=-3$ (undefined).;;Positive for $x<-3$, negative on $(-3,1)$, positive for $x>1$.;;Solution: $x<-3$ or $x\\ge1$.',
'w|Never include a value that makes the denominator zero, and do not multiply by $x+3$ without considering its sign.',
'c|Why is $x=-3$ excluded even for $\\ge$?|The expression is undefined there.']);

L(11,3,'Exponential and logarithmic inequalities','Direction depends on the base.',['se_ineq'],[
'x|Base above 1|Solve $2^x>8$.|$2^x>2^3$ so $x>3$.',
'x|Base below 1|Solve $\\left(\\tfrac12\\right)^x<\\tfrac14$.|$\\left(\\tfrac12\\right)^x<\\left(\\tfrac12\\right)^2$. The base is less than 1, so the inequality **reverses**: $x>2$.',
'x|Log inequality|Solve $\\log_2(x-1)\\le3$.|$0<x-1\\le8$ so $1<x\\le9$.',
'w|Remember the domain of the log: its argument must be positive.',
'c|When does the inequality flip?|When the base is between 0 and 1.']);

L(11,4,'The sine and cosine laws','Solving any triangle.',['t_tri'],[
'f|\\dfrac{a}{\\sin A}=\\dfrac{b}{\\sin B}=\\dfrac{c}{\\sin C}\\qquad c^2=a^2+b^2-2ab\\cos C',
'x|Cosine law|Two sides are 7 and 9 with an included angle of $60^\\circ$. Find the third side.|$c^2=49+81-2(7)(9)\\cos60^\\circ=130-63=67$.;;$c\\approx8.19$.',
'x|Sine law|$A=40^\\circ$, $B=65^\\circ$ and $a=10$. Find $b$.|$b=\\dfrac{10\\sin65^\\circ}{\\sin40^\\circ}\\approx14.1$.',
'k|Use the cosine law for SAS or SSS and the sine law for AAS or ASA. SSA can be ambiguous: it may give 0, 1 or 2 triangles.',
'w|Check the calculator is in degree mode.',
'c|When is the sine law ambiguous?|When two sides and a non-included angle are given.']);

L(11,5,'Piecewise and absolute value functions','Different rules on different intervals.',['cf_piece'],[
'x|Evaluate|Let $f(x)=x^2$ for $x<1$ and $f(x)=2x+1$ for $x\\ge1$. Find $f(-2)$ and $f(3)$.|$f(-2)=4$ and $f(3)=7$.',
'x|Absolute value equation|Solve $|x-2|=5$.|$x-2=5$ or $x-2=-5$ so $x=7$ or $x=-3$.',
'x|Inequality|Solve $|2x-1|<3$.|$-3<2x-1<3$ so $-2<2x<4$ and $-1<x<2$.',
'w|$|x|$ is never negative, so $|x|=-3$ has no solution.',
'c|What is $|-4|$?|$4$.']);

L(11,6,'Growth rates and end behaviour','Comparing function families.',['cf_beh'],[
'p|Over large inputs, different function families grow at very different speeds.',
'k|For large $x$: exponential growth ($b>1$) eventually beats any polynomial, and any polynomial eventually beats any logarithm.',
'l|$\\log x$: grows slowly, with no upper limit.;;$x^n$: grows faster as $n$ increases.;;$b^x$: overtakes every polynomial eventually.',
'x|Compare|For large $x$ which is larger, $2^x$ or $x^3$?|At $x=10$: $2^{10}=1024$ and $x^3=1000$ (close).;;At $x=20$: $2^{20}\\approx10^6$ and $x^3=8000$.;;So $2^x$ is larger for large $x$.',
'w|Exponential functions can start below a polynomial and still overtake it.',
'c|As $x\\to\\infty$, what happens to $\\dfrac{x^5}{2^x}$?|It approaches 0.']);
}
