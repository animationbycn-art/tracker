/* ===================== MATH LESSONS B (Ch 4-6: trigonometry, trig functions, identities), own words ===================== */
{const L=(ch,n,t,sum,sk,b)=>LES.math.push({id:`m${ch}_${n}`,ch,n,t,sum,sk,b});
/* ---- Trigonometry and the unit circle ---- */
L(3,1,'Angles and radian measure','Degrees, radians and arc length.',['t_rad'],[
'p|A **radian** measures an angle by the arc it cuts off: one radian is the angle at the centre of a circle that subtends an arc equal in length to the radius. A full turn is $2\\pi$ radians.',
'f|\\pi\\ \\text{rad}=180^\\circ\\qquad s=r\\theta\\ (\\theta\\text{ in radians})',
'k|To convert degrees to radians multiply by $\\dfrac{\\pi}{180}$. To convert radians to degrees multiply by $\\dfrac{180}{\\pi}$.',
'x|Converting|Convert $150^\\circ$ to radians and $2.4$ rad to degrees.|$150\\cdot\\dfrac{\\pi}{180}=\\dfrac{5\\pi}{6}$.;;$2.4\\cdot\\dfrac{180}{\\pi}\\approx137.5^\\circ$.',
'x|Arc length|A circle has radius 6 cm. Find the arc length for a central angle of 2.5 rad.|$s=r\\theta=6(2.5)=15$ cm.',
'x|Coterminal angles|Find an angle between $0$ and $2\\pi$ that is coterminal with $\\dfrac{13\\pi}{4}$.|Subtract $2\\pi=\\dfrac{8\\pi}{4}$: $\\dfrac{13\\pi}{4}-\\dfrac{8\\pi}{4}=\\dfrac{5\\pi}{4}$.',
'w|$s=r\\theta$ works only when $\\theta$ is in **radians**. Convert first if the angle is given in degrees.',
'c|What is $90^\\circ$ in radians?|$\\dfrac{\\pi}{2}$.']);

L(3,2,'The unit circle','Defining sine and cosine from a point on the circle.',['t_quad','t_rad'],[
'p|The **unit circle** has radius 1 and centre at the origin, so its equation is $x^2+y^2=1$. For an angle $\\theta$ measured counter-clockwise from the positive $x$-axis, the point where the terminal arm meets the circle is $(\\cos\\theta,\\ \\sin\\theta)$.',
'f|\\cos\\theta=x\\qquad \\sin\\theta=y\\qquad \\tan\\theta=\\dfrac{y}{x}',
'k|Because the point lies on the circle, $\\cos^2\\theta+\\sin^2\\theta=1$ for every angle.',
'x|A point on the circle|The point $P\\left(\\dfrac35,\\ y\\right)$ is in quadrant IV on the unit circle. Find $\\sin\\theta$, $\\cos\\theta$ and $\\tan\\theta$.|$\\left(\\dfrac35\\right)^2+y^2=1$ so $y^2=\\dfrac{16}{25}$.;;In quadrant IV $y<0$, so $y=-\\dfrac45$.;;$\\cos\\theta=\\dfrac35$, $\\sin\\theta=-\\dfrac45$, $\\tan\\theta=-\\dfrac43$.',
'w|Check the sign of $y$ from the quadrant: taking the positive root by default is a very common error.',
'c|What are $\\cos\\pi$ and $\\sin\\pi$?|The point is $(-1,0)$, so $\\cos\\pi=-1$ and $\\sin\\pi=0$.']);

L(3,3,'Exact trigonometric values','Special triangles and reference angles.',['t_exact'],[
'p|Two special triangles give exact values: the $45^\\circ$–$45^\\circ$–$90^\\circ$ triangle (sides $1,1,\\sqrt2$) and the $30^\\circ$–$60^\\circ$–$90^\\circ$ triangle (sides $1,\\sqrt3,2$).',
'l|$\\sin30^\\circ=\\dfrac12,\\ \\cos30^\\circ=\\dfrac{\\sqrt3}{2},\\ \\tan30^\\circ=\\dfrac{1}{\\sqrt3}$.;;$\\sin45^\\circ=\\cos45^\\circ=\\dfrac{\\sqrt2}{2},\\ \\tan45^\\circ=1$.;;$\\sin60^\\circ=\\dfrac{\\sqrt3}{2},\\ \\cos60^\\circ=\\dfrac12,\\ \\tan60^\\circ=\\sqrt3$.',
'k|For any angle, find its **reference angle** (the acute angle to the $x$-axis), use the special-triangle value, then attach the sign from the quadrant.',
'x|Using reference angles|Find the exact value of $\\sin\\dfrac{5\\pi}{6}$, $\\cos\\dfrac{7\\pi}{4}$ and $\\tan\\dfrac{2\\pi}{3}$.|$\\dfrac{5\\pi}{6}$ is in quadrant II with reference angle $\\dfrac{\\pi}{6}$: $\\sin=+\\dfrac12$.;;$\\dfrac{7\\pi}{4}$ is in quadrant IV with reference angle $\\dfrac{\\pi}{4}$: $\\cos=+\\dfrac{\\sqrt2}{2}$.;;$\\dfrac{2\\pi}{3}$ is in quadrant II with reference angle $\\dfrac{\\pi}{3}$: $\\tan=-\\sqrt3$.',
'w|Rationalize if asked: $\\dfrac{1}{\\sqrt3}=\\dfrac{\\sqrt3}{3}$.',
'c|What is $\\cos\\dfrac{\\pi}{2}$?|$0$ (the point is $(0,1)$).']);

L(3,4,'Quadrants, CAST and the trigonometric ratios','Signs in each quadrant and the reciprocal ratios.',['t_quad','t_exact'],[
'p|The signs of the ratios follow the quadrant of the terminal arm. The **CAST** rule helps: **A**ll are positive in quadrant I, **S**ine in II, **T**angent in III, **C**osine in IV.',
'f|\\csc\\theta=\\dfrac{1}{\\sin\\theta}\\qquad \\sec\\theta=\\dfrac{1}{\\cos\\theta}\\qquad \\cot\\theta=\\dfrac{1}{\\tan\\theta}',
'x|From one ratio to the others|If $\\sin\\theta=\\dfrac{5}{13}$ and $\\theta$ is in quadrant II, find $\\cos\\theta$, $\\tan\\theta$ and $\\csc\\theta$.|$\\cos^2\\theta=1-\\dfrac{25}{169}=\\dfrac{144}{169}$, and cosine is negative in quadrant II: $\\cos\\theta=-\\dfrac{12}{13}$.;;$\\tan\\theta=\\dfrac{5/13}{-12/13}=-\\dfrac{5}{12}$.;;$\\csc\\theta=\\dfrac{13}{5}$.',
'x|Introductory equation|Solve $\\sin\\theta=-\\dfrac{\\sqrt3}{2}$ for $0\\le\\theta<2\\pi$.|The reference angle is $\\dfrac{\\pi}{3}$. Sine is negative in quadrants III and IV.;;$\\theta=\\pi+\\dfrac{\\pi}{3}=\\dfrac{4\\pi}{3}$ and $\\theta=2\\pi-\\dfrac{\\pi}{3}=\\dfrac{5\\pi}{3}$.',
'w|Solve for the reference angle with the **positive** value, then place it in the correct quadrants.',
'c|In which quadrants is $\\tan\\theta$ positive?|I and III.']);

L(3,5,'Trigonometry in context','Right triangles, angles of elevation and applications.',['t_appl'],[
'p|In a right triangle, $\\sin\\theta=\\dfrac{\\text{opp}}{\\text{hyp}}$, $\\cos\\theta=\\dfrac{\\text{adj}}{\\text{hyp}}$, $\\tan\\theta=\\dfrac{\\text{opp}}{\\text{adj}}$.',
'k|Draw and label a diagram first, decide which sides are involved, choose the ratio that links the known and unknown, and keep the calculator in the right mode (degrees or radians).',
'x|Angle of elevation|From a point 50 m from the base of a tower the angle of elevation of the top is $32^\\circ$. How tall is the tower?|$\\tan32^\\circ=\\dfrac{h}{50}$.;;$h=50\\tan32^\\circ\\approx31.2$ m.',
'x|A ladder|A 5.0 m ladder makes a $65^\\circ$ angle with the ground. How high up the wall does it reach?|$\\sin65^\\circ=\\dfrac{h}{5.0}$ so $h=5.0\\sin65^\\circ\\approx4.5$ m.',
'w|Do not mix degrees and radians: check the mode before computing.',
'c|When do you use $\\tan$?|When the two sides involved are the opposite and adjacent sides.']);

/* ---- Trigonometric functions and graphs ---- */
L(4,1,'Sine and cosine graphs','Amplitude, period, phase shift and midline.',['tf_params','tf_graph'],[
'p|The graphs of $y=\\sin x$ and $y=\\cos x$ are smooth waves that repeat every $2\\pi$. Transformations give the general sinusoidal function.',
'f|y=a\\sin\\big(b(x-c)\\big)+d',
'l|**Amplitude** $=|a|$ (distance from the midline to a peak).;;**Period** $=\\dfrac{2\\pi}{|b|}$.;;**Phase shift** $=c$ (right if positive).;;**Midline** $y=d$, so the maximum is $d+|a|$ and the minimum is $d-|a|$.',
'x|Reading the parameters|For $y=3\\sin\\left(2\\left(x-\\dfrac{\\pi}{4}\\right)\\right)+1$ find the amplitude, period, phase shift, midline, maximum and minimum.|Amplitude 3.;;Period $\\dfrac{2\\pi}{2}=\\pi$.;;Phase shift $\\dfrac{\\pi}{4}$ to the right.;;Midline $y=1$, maximum $4$, minimum $-2$.',
'w|Factor $b$ out of the bracket first. In $\\sin(2x-\\pi)$ the shift is $\\dfrac{\\pi}{2}$, not $\\pi$.',
'c|What is the period of $y=\\cos 4x$?|$\\dfrac{2\\pi}{4}=\\dfrac{\\pi}{2}$.']);

L(4,2,'The tangent function','Period, asymptotes and graph of y = tan x.',['tf_graph','tf_params'],[
'p|Since $\\tan x=\\dfrac{\\sin x}{\\cos x}$, the tangent is undefined wherever $\\cos x=0$. Those values give **vertical asymptotes**.',
'l|Period $\\pi$.;;Vertical asymptotes at $x=\\dfrac{\\pi}{2}+n\\pi$.;;Zeros at $x=n\\pi$.;;The range is all real numbers, so there is no amplitude.',
'x|Compressed tangent|Find the period and asymptotes of $y=\\tan 2x$.|Period $=\\dfrac{\\pi}{2}$.;;Asymptotes where $2x=\\dfrac{\\pi}{2}+n\\pi$, so $x=\\dfrac{\\pi}{4}+\\dfrac{n\\pi}{2}$.',
'w|The period of tangent is $\\dfrac{\\pi}{|b|}$, **not** $\\dfrac{2\\pi}{|b|}$.',
'c|Why does $\\tan x$ have no maximum value?|It increases without bound near each asymptote.']);

L(4,3,'Writing sinusoidal equations','Building y = a sin(b(x − c)) + d from a description.',['tf_write','tf_params'],[
'p|Work from the graph or the description in this order: midline, amplitude, period, shift.',
'x|From maximum and minimum|A sinusoid has maximum 7, minimum $-1$ and period 6, and it is at a maximum when $x=0$. Write a cosine equation.|Midline $d=\\dfrac{7+(-1)}{2}=3$.;;Amplitude $a=\\dfrac{7-(-1)}{2}=4$.;;$b=\\dfrac{2\\pi}{6}=\\dfrac{\\pi}{3}$.;;$y=4\\cos\\left(\\dfrac{\\pi}{3}x\\right)+3$.;;Check: $x=0$ gives $4+3=7$ ✓.',
'k|A cosine curve that starts at a maximum needs no phase shift. A sine curve that starts on the midline going up needs no phase shift either.',
'w|Two correct equations can look different, for example sine with a shift or cosine with none.',
'c|How do you find the amplitude from the maximum and minimum?|Half the difference: $\\dfrac{\\max-\\min}{2}$.']);

L(4,4,'Modelling with sinusoidal functions','Using sinusoids for periodic situations.',['tf_model','tf_write'],[
'p|Tides, daylight hours and Ferris wheels repeat regularly, so sinusoidal functions model them well.',
'x|Ferris wheel|A wheel has radius 10 m, its centre is 12 m above the ground, and one revolution takes 4 minutes. A rider starts at the bottom. Find a model and the time per cycle above 17 m.|Midline 12, amplitude 10, period 4, so $b=\\dfrac{2\\pi}{4}=\\dfrac{\\pi}{2}$.;;Starting at the minimum: $h(t)=-10\\cos\\left(\\dfrac{\\pi t}{2}\\right)+12$.;;Set $h=17$: $\\cos\\left(\\dfrac{\\pi t}{2}\\right)=-\\dfrac12$, so $\\dfrac{\\pi t}{2}=\\dfrac{2\\pi}{3}$ and $t=\\dfrac43$ min.;;By symmetry the rider is above 17 m from $t=\\dfrac43$ to $t=\\dfrac83$, a time of $\\dfrac43$ min per cycle.',
'w|State the answer with units and check that it makes sense in the context.',
'c|Why use a negative cosine for a rider starting at the bottom?|$-\\cos$ starts at its minimum when $t=0$.']);

L(4,5,'Solving trigonometric equations','Equations on a given interval.',['tf_solve'],[
'p|To solve a trigonometric equation, isolate the trigonometric function, find the reference angle, and list every solution in the required interval.',
'x|Simple equation|Solve $2\\sin x-1=0$ for $0\\le x<2\\pi$.|$\\sin x=\\dfrac12$, reference angle $\\dfrac{\\pi}{6}$.;;Sine is positive in quadrants I and II: $x=\\dfrac{\\pi}{6},\\ \\dfrac{5\\pi}{6}$.',
'x|Compressed angle|Solve $\\cos 2x=\\dfrac12$ for $0\\le x<2\\pi$.|Let $u=2x$ with $0\\le u<4\\pi$: $u=\\dfrac{\\pi}{3},\\dfrac{5\\pi}{3},\\dfrac{7\\pi}{3},\\dfrac{11\\pi}{3}$.;;So $x=\\dfrac{\\pi}{6},\\dfrac{5\\pi}{6},\\dfrac{7\\pi}{6},\\dfrac{11\\pi}{6}$.',
'x|A quadratic in cosine|Solve $2\\cos^2x-\\cos x-1=0$ for $0\\le x<2\\pi$.|Factor: $(2\\cos x+1)(\\cos x-1)=0$.;;$\\cos x=-\\dfrac12$ gives $x=\\dfrac{2\\pi}{3},\\dfrac{4\\pi}{3}$.;;$\\cos x=1$ gives $x=0$.',
'w|When the angle is $2x$, the interval for $2x$ is **twice as long**, so you get more solutions.',
'c|How many solutions does $\\sin x=0.3$ have on $[0,2\\pi)$?|Two.']);

L(4,6,'Rates of change','Average and instantaneous rates for trigonometric functions.',['tf_roc'],[
'p|The **average rate of change** over $[x_1,x_2]$ is the slope of the secant line: $\\dfrac{f(x_2)-f(x_1)}{x_2-x_1}$. The **instantaneous rate of change** at a point is the slope of the tangent line there, estimated with shorter and shorter intervals.',
'x|Average rate|Find the average rate of change of $y=\\sin x$ from $x=0$ to $x=\\dfrac{\\pi}{2}$.|$\\dfrac{\\sin(\\pi/2)-\\sin0}{\\pi/2-0}=\\dfrac{1}{\\pi/2}=\\dfrac{2}{\\pi}\\approx0.64$.',
'k|On a sinusoid the instantaneous rate of change is greatest as the graph crosses the midline and is **zero** at each maximum and minimum.',
'w|A negative rate of change means the function is decreasing at that point.',
'c|What is the instantaneous rate of change of $\\sin x$ at a maximum?|Zero.']);

/* ---- Trigonometric identities ---- */
L(5,1,'Reciprocal, quotient and Pythagorean identities','The basic identities.',['t_ident'],[
'p|An **identity** is true for every value of the variable for which both sides are defined.',
'f|\\tan\\theta=\\dfrac{\\sin\\theta}{\\cos\\theta}\\qquad \\sin^2\\theta+\\cos^2\\theta=1\\qquad 1+\\tan^2\\theta=\\sec^2\\theta\\qquad 1+\\cot^2\\theta=\\csc^2\\theta',
'x|Using Pythagoras|If $\\cos\\theta=-\\dfrac35$ and $\\theta$ is in quadrant III, find $\\sin\\theta$.|$\\sin^2\\theta=1-\\dfrac{9}{25}=\\dfrac{16}{25}$.;;Sine is negative in quadrant III: $\\sin\\theta=-\\dfrac45$.',
'x|Simplify|Simplify $\\dfrac{1-\\cos^2x}{\\sin x}$.|$1-\\cos^2x=\\sin^2x$, so the expression is $\\dfrac{\\sin^2x}{\\sin x}=\\sin x$ (for $\\sin x\\ne0$).',
'w|Every identity has a **restriction**: values where a denominator is zero are excluded.',
'c|Write $1-\\sin^2x$ in a simpler form.|$\\cos^2x$.']);

L(5,2,'Proving identities','Strategies for showing two sides are equal.',['t_ident'],[
'p|To prove an identity, work on **one side** (usually the more complicated one) until it matches the other. Do not move terms across the equals sign.',
'l|Rewrite everything in sines and cosines.;;Combine fractions with a common denominator.;;Look for a Pythagorean identity or a factorable pattern.',
'x|Prove|Prove $\\dfrac{1}{1-\\sin x}+\\dfrac{1}{1+\\sin x}=\\dfrac{2}{\\cos^2x}$.|LS: common denominator $(1-\\sin x)(1+\\sin x)=1-\\sin^2x$.;;$\\dfrac{(1+\\sin x)+(1-\\sin x)}{1-\\sin^2x}=\\dfrac{2}{\\cos^2x}$ = RS ✓.',
'x|Prove|Prove $\\tan x\\cos x=\\sin x$.|LS: $\\dfrac{\\sin x}{\\cos x}\\cdot\\cos x=\\sin x$ = RS ✓.',
'w|End each proof with LS = RS, and state any restrictions on $x$.',
'c|Why not just plug in one number to prove an identity?|One example does not show it works for all values.']);

L(5,3,'Sum and difference identities','Compound angle formulas.',['t_comp'],[
'f|\\sin(A\\pm B)=\\sin A\\cos B\\pm\\cos A\\sin B',
'f|\\cos(A\\pm B)=\\cos A\\cos B\\mp\\sin A\\sin B',
'k|Notice the sign flip in the cosine formula: $\\cos(A+B)$ has a **minus** between the products.',
'x|Exact value|Find the exact value of $\\cos75^\\circ$.|Write $75^\\circ=45^\\circ+30^\\circ$.;;$\\cos75^\\circ=\\cos45^\\circ\\cos30^\\circ-\\sin45^\\circ\\sin30^\\circ=\\dfrac{\\sqrt2}{2}\\cdot\\dfrac{\\sqrt3}{2}-\\dfrac{\\sqrt2}{2}\\cdot\\dfrac12$.;;$=\\dfrac{\\sqrt6-\\sqrt2}{4}\\approx0.259$.',
'w|$\\sin(A+B)$ is **not** $\\sin A+\\sin B$.',
'c|Use the formula to find $\\sin(90^\\circ-x)$.|$\\sin90^\\circ\\cos x-\\cos90^\\circ\\sin x=\\cos x$.']);

L(5,4,'Double-angle identities','Expressing sin 2θ and cos 2θ.',['t_comp','t_ident'],[
'f|\\sin2\\theta=2\\sin\\theta\\cos\\theta\\qquad \\cos2\\theta=\\cos^2\\theta-\\sin^2\\theta=2\\cos^2\\theta-1=1-2\\sin^2\\theta',
'x|Evaluate|If $\\sin\\theta=\\dfrac35$ and $\\theta$ is in quadrant I, find $\\sin2\\theta$ and $\\cos2\\theta$.|$\\cos\\theta=\\dfrac45$.;;$\\sin2\\theta=2\\cdot\\dfrac35\\cdot\\dfrac45=\\dfrac{24}{25}$.;;$\\cos2\\theta=\\dfrac{16}{25}-\\dfrac{9}{25}=\\dfrac{7}{25}$.',
'w|Choose the form of $\\cos2\\theta$ that matches what you know: if you only know $\\sin\\theta$, use $1-2\\sin^2\\theta$.',
'c|Check: is $\\sin^2 2\\theta+\\cos^2 2\\theta=1$ for the values above?|$\\left(\\dfrac{24}{25}\\right)^2+\\left(\\dfrac{7}{25}\\right)^2=\\dfrac{576+49}{625}=1$ ✓.']);

L(5,5,'Solving equations with identities','Using identities to rewrite and solve.',['t_comp','tf_solve'],[
'p|When an equation mixes $\\theta$ and $2\\theta$, or sine and cosine, use an identity to get a single function.',
'x|Double angle|Solve $\\sin2x=\\sin x$ for $0\\le x<2\\pi$.|$2\\sin x\\cos x-\\sin x=0$, so $\\sin x(2\\cos x-1)=0$.;;$\\sin x=0$: $x=0,\\ \\pi$.;;$\\cos x=\\dfrac12$: $x=\\dfrac{\\pi}{3},\\ \\dfrac{5\\pi}{3}$.',
'x|Another|Solve $\\cos2x=\\cos x$ for $0\\le x<2\\pi$.|$2\\cos^2x-1-\\cos x=0$, so $(2\\cos x+1)(\\cos x-1)=0$.;;$x=\\dfrac{2\\pi}{3},\\ \\dfrac{4\\pi}{3},\\ 0$.',
'w|Never divide by $\\sin x$ to “cancel” it: you lose the solutions where $\\sin x=0$. Factor instead.',
'c|Why factor instead of dividing both sides?|Dividing by an expression that can be zero removes valid solutions.']);
}
