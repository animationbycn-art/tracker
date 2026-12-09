/* ===================== MATH LESSONS A (Ch 1-3: transformations, radicals, polynomials), own words ===================== */
{const L=(ch,n,t,sum,sk,b)=>LES.math.push({id:`m${ch}_${n}`,ch,n,t,sum,sk,b});
/* ---- Function transformations ---- */
L(0,1,'Translations','Shifting a graph up, down, left or right.',['p_trans','tr_eq','tr_dr'],[
'p|A **transformation** changes a graph without changing its basic shape. The simplest kind is a **translation** (a slide). Starting from $y=f(x)$, the graph of $y=f(x-h)+k$ is the same curve moved $h$ units right and $k$ units up.',
'f|y=f(x-h)+k\\qquad (x,y)\\to(x+h,\\ y+k)',
'k|The sign inside the bracket works **backwards** from what it looks like: $f(x-3)$ moves the graph 3 units to the **right**, and $f(x+3)$ moves it 3 units to the left. The $k$ outside works the way you expect.',
'x|Moving a point|The point $(2,5)$ is on $y=f(x)$. Find its image on $y=f(x-3)+4$.|$h=3$ and $k=4$.;;Image: $(2+3,\\ 5+4)=(5,9)$.;;Check: if $(5,9)$ is on the new graph then $f(5-3)+4=f(2)+4=9$, so $f(2)=5$ ✓.',
'x|Reading a translation|Describe how $y=(x+3)^2-4$ comes from $y=x^2$.|Write it as $y=(x-(-3))^2+(-4)$, so $h=-3$, $k=-4$.;;The graph moves **3 left and 4 down**. The vertex moves from $(0,0)$ to $(-3,-4)$.',
'x|Domain and range|$y=f(x)$ has domain $\\{x\\mid -2\\le x\\le 6\\}$ and range $\\{y\\mid 0\\le y\\le 8\\}$. Find the domain and range of $y=f(x-1)+5$.|Shift the domain right by 1: $-1\\le x\\le 7$.;;Shift the range up by 5: $5\\le y\\le 13$.',
'w|Horizontal moves affect $x$-values and vertical moves affect $y$-values. A common slip is to subtract $h$ from the domain when the graph moved right.',
'c|What happens to the domain of $y=f(x)$ under $y=f(x)+k$?|Nothing. A vertical shift changes only the range.']);

L(0,2,'Reflections and stretches','Flipping and scaling a graph.',['tr_refl','tr_eq','tr_dr'],[
'p|Multiplying outside the function changes $y$-values (vertical effects). Multiplying inside changes $x$-values (horizontal effects), and it acts in the **opposite** way.',
'l|$y=af(x)$: vertical stretch by factor $|a|$. If $a<0$ the graph is also reflected in the $x$-axis. $(x,y)\\to(x,\\ ay)$.;;$y=f(bx)$: horizontal stretch by factor $\\dfrac{1}{|b|}$ (a compression when $|b|>1$). If $b<0$ the graph is also reflected in the $y$-axis. $(x,y)\\to\\left(\\dfrac xb,\\ y\\right)$.',
'x|Images of a point|The point $(4,6)$ lies on $y=f(x)$. Find its image on (a) $y=-2f(x)$, (b) $y=f(3x)$, (c) $y=f(-x)$.|(a) $(4,\\ -2\\cdot6)=(4,-12)$.;;(b) $\\left(\\dfrac43,\\ 6\\right)$.;;(c) $(-4,\\ 6)$.',
'k|Reflection in the line $y=x$ swaps the coordinates: $(a,b)\\to(b,a)$. This produces the graph of the **inverse relation** (see the lesson on inverses).',
'x|Range after a stretch|$f$ has range $\\{y\\mid 1\\le y\\le 5\\}$. Find the range of $y=-3f(x)$.|Multiply by $-3$: $-15\\le y\\le-3$.;;The negative sign reverses the order, so the smallest value becomes $-15$.',
'w|$y=f(2x)$ is a horizontal **compression** by $\\tfrac12$, not a stretch by 2. Divide the $x$-coordinates by $b$.',
'c|What is the image of $(3,-2)$ under a reflection in the $x$-axis?|$(3,\\ 2)$. Only the sign of $y$ changes.']);

L(0,3,'Combining transformations','Writing and reading y = a f(b(x − h)) + k.',['tr_eq','tr_dr','tr_inv','p_trans'],[
'p|Any combination of the transformations above fits one general form.',
'f|y=a\\,f\\big(b(x-h)\\big)+k\\qquad (x,y)\\to\\left(\\dfrac{x}{b}+h,\\ ay+k\\right)',
'k|Apply **stretches and reflections first, translations last**. In the mapping, divide $x$ by $b$ first and then add $h$; multiply $y$ by $a$ first and then add $k$.',
'x|Mapping a point|The graph of $y=2f\\left(\\tfrac12(x+1)\\right)-3$ is obtained from $y=f(x)$. Find the image of $(3,4)$.|Here $a=2$, $b=\\tfrac12$, $h=-1$, $k=-3$.;;$x\\to\\dfrac{3}{1/2}+(-1)=6-1=5$.;;$y\\to2(4)-3=5$. Image: $(5,5)$.',
'x|Domain and range|$f$ has domain $[-2,6]$ and range $[0,8]$. Find the domain and range of $y=-f(2x)+1$.|Domain: $x/2$ gives $[-1,3]$.;;Range: $-y$ gives $[-8,0]$, then $+1$ gives $[-7,1]$.',
'x|Writing an equation|The graph of $y=\\sqrt{x}$ is reflected in the $x$-axis, shifted 2 right and 5 up. Write the equation.|Reflection: $a=-1$. Shifts: $h=2$, $k=5$.;;$y=-\\sqrt{x-2}+5$.',
'w|Factor $b$ out of the bracket first. In $f(2x-6)$ the shift is 3, not 6, because $2x-6=2(x-3)$.',
'c|In $y=f(3(x-2))$, how far has the graph moved?|2 units right, after being compressed horizontally by a factor of $\\tfrac13$.']);

L(0,4,'Inverse of a relation','Swap x and y, reflect in y = x, and use the horizontal line test.',['tr_hlt','cf_inv','tr_refl'],[
'p|The **inverse** of a relation undoes it: every ordered pair $(a,b)$ becomes $(b,a)$. Its graph is the reflection of the original in the line $y=x$.',
'l|To find an inverse equation: write $y=f(x)$, swap $x$ and $y$, then solve for $y$.;;The domain of the inverse is the range of the original, and the range of the inverse is the domain of the original.',
'x|A linear inverse|Find the inverse of $f(x)=2x-6$.|Swap: $x=2y-6$.;;$2y=x+6$, so $y=\\dfrac{x+6}{2}$, that is $f^{-1}(x)=\\dfrac{x}{2}+3$.;;Check: $f(4)=2$ and $f^{-1}(2)=4$ ✓.',
'k|The inverse is itself a **function** only if the original passes the **horizontal line test**: no horizontal line crosses the graph more than once.',
'x|Restricting the domain|$f(x)=x^2$ fails the horizontal line test. Restrict the domain to $x\\ge0$ and find the inverse.|Swap: $x=y^2$ with $y\\ge0$.;;$y=\\sqrt{x}$. The inverse of $y=x^2,\\ x\\ge0$ is $f^{-1}(x)=\\sqrt{x}$.',
'w|$f^{-1}(x)$ means the inverse, **not** $\\dfrac{1}{f(x)}$.',
'c|The point $(3,5)$ is on $y=f(x)$. What point is on the inverse?|$(5,3)$.']);

L(0,5,'Invariant points','Points that do not move under a transformation.',['tr_inv','tr_dr'],[
'p|An **invariant point** is a point that stays in the same place after a transformation. Finding them shows which parts of a graph “hold still”.',
'l|Under a vertical stretch $y=af(x)$ (or a reflection in the $x$-axis), points with $y=0$ are invariant, since $a\\times0=0$.;;Under a horizontal stretch $y=f(bx)$, points on the $y$-axis are invariant, since $0/b=0$.;;Under a reflection in $y=x$, points on the line $y=x$ are invariant.',
'x|Vertical stretch|Find the invariant points when $y=x^2-4$ is stretched to $y=3(x^2-4)$.|Invariant points have $y=0$: $x^2-4=0$ so $x=\\pm2$.;;Invariant points: $(-2,0)$ and $(2,0)$.',
'x|Under y = x|Find the points that stay fixed when $y=2x-3$ is reflected in $y=x$.|Set $y=x$: $x=2x-3$ gives $x=3$.;;Invariant point $(3,3)$.',
'w|Invariant means the **point** is unchanged, not the whole graph.',
'c|Which points are invariant under $y=f(-x)$?|Points on the $y$-axis, where $x=0$.']);

/* ---- Radical functions ---- */
L(1,1,'Square root functions','Domain, range and the parent function y = √x.',['rd_graph'],[
'p|The parent function $y=\\sqrt{x}$ starts at the origin and curves upward to the right. It is the top half of the sideways parabola $x=y^2$.',
'l|Domain $\\{x\\mid x\\ge0\\}$ because we cannot take the square root of a negative number.;;Range $\\{y\\mid y\\ge0\\}$.;;Key points: $(0,0)$, $(1,1)$, $(4,2)$, $(9,3)$.',
'f|y=a\\sqrt{b(x-h)}+k',
'k|For $y=a\\sqrt{b(x-h)}+k$: the **domain** is $x\\ge h$ if $b>0$ and $x\\le h$ if $b<0$. The **range** is $y\\ge k$ if $a>0$ and $y\\le k$ if $a<0$.',
'x|Domain and range|State the domain and range of $y=2\\sqrt{x+3}-1$.|Inside the root, $x+3\\ge0$ so $x\\ge-3$.;;$a=2>0$, $k=-1$, so $y\\ge-1$.',
'x|Reflected|State the domain and range of $y=-\\sqrt{4-x}+2$.|$4-x\\ge0$ gives $x\\le4$.;;$a=-1<0$ so the graph opens downward from $k=2$: $y\\le2$.',
'w|Set the expression **inside** the root $\\ge0$. A negative $b$ flips the domain to $x\\le h$.',
'c|Why does $y=\\sqrt{x}$ have no points to the left of the $y$-axis?|There $x<0$, and the square root of a negative number is not real.']);

L(1,2,'Transforming radical functions','Graphing y = a√(b(x − h)) + k.',['rd_trans','rd_eq'],[
'p|Use the transformation rules from the last chapter on the key points of $y=\\sqrt{x}$.',
'f|(x,y)\\to\\left(\\dfrac{x}{b}+h,\\ ay+k\\right)',
'x|Graph y = −√(2(x − 3)) + 1|Here $a=-1$, $b=2$, $h=3$, $k=1$. Map the key points $(0,0)$, $(1,1)$, $(4,2)$.|$(0,0)\\to(0+3,\\ 0+1)=(3,1)$.;;$(1,1)\\to(0.5+3,\\ -1+1)=(3.5,\\ 0)$.;;$(4,2)\\to(2+3,\\ -2+1)=(5,-1)$.;;Check: $-\\sqrt{2(5-3)}+1=-2+1=-1$ ✓.',
'k|The point $(h,k)$ is always the **starting point** of the graph. The graph then heads right if $b>0$ and left if $b<0$, and up if $a>0$ and down if $a<0$.',
'x|Domain and range|State them for the graph above.|Domain: $x\\ge3$. Range: $y\\le1$.',
'w|Do not forget to divide $x$ by $b$ when mapping points: $b=2$ **compresses** horizontally.',
'c|What does $a<0$ do to the graph of $y=a\\sqrt{x}$?|It reflects it in the $x$-axis, so it heads downward.']);

L(1,3,'Square root of a function','Graphing y = √f(x) from y = f(x).',['rd_sqrtf'],[
'p|To sketch $y=\\sqrt{f(x)}$, start from the graph of $y=f(x)$.',
'l|The graph exists only where $f(x)\\ge0$.;;Where $f(x)=0$ the graph has a zero (an $x$-intercept at the same place).;;Where $f(x)=1$ the value is unchanged, since $\\sqrt1=1$. These are invariant points.;;If $0<f(x)<1$ the root is **larger** than $f(x)$; if $f(x)>1$ the root is **smaller**.',
'x|A linear case|For $f(x)=2x-6$, find the domain, zeros and invariant points of $y=\\sqrt{2x-6}$.|Domain: $2x-6\\ge0$ so $x\\ge3$.;;Zero: $x=3$, point $(3,0)$.;;Set $f(x)=1$: $2x-6=1$ so $x=3.5$, point $(3.5,\\ 1)$.',
'x|A quadratic case|Find the domain of $y=\\sqrt{x^2-9}$.|Need $x^2-9\\ge0$, so $(x-3)(x+3)\\ge0$.;;Domain: $x\\le-3$ or $x\\ge3$.',
'w|The graph is **not** a square root of the $x$-values. It takes the root of the output $f(x)$.',
'c|Where is $y=\\sqrt{f(x)}$ undefined?|Wherever $f(x)<0$.']);

L(1,4,'Radical equations','Solving equations with square roots and rejecting extraneous roots.',['rd_solve'],[
'p|To solve a radical equation, isolate the root, square both sides, solve, and then **check every answer** in the original equation.',
'k|Squaring can create **extraneous roots**: answers that satisfy the squared equation but not the original. The check is part of the solution, not optional.',
'x|One valid root|Solve $\\sqrt{x+7}=x+1$.|Square both sides: $x+7=x^2+2x+1$.;;$x^2+x-6=0$, so $(x+3)(x-2)=0$.;;Check $x=2$: $\\sqrt9=3$ and $2+1=3$ ✓.;;Check $x=-3$: $\\sqrt4=2$ but $-3+1=-2$ ✗, extraneous.;;Solution: $x=2$.',
'x|Isolate first|Solve $\\sqrt{3x+1}+5=8$.|Subtract 5: $\\sqrt{3x+1}=3$.;;Square: $3x+1=9$ so $x=\\dfrac83$.;;Check: $\\sqrt{8+1}+5=3+5=8$ ✓.',
'w|A root can never equal a negative number, so $\\sqrt{x}=-4$ has no solution.',
'c|Why must we check solutions?|Squaring both sides also makes $-a$ and $a$ look the same, so it can add roots the original equation rejects.']);

L(1,5,'Finding equations of radical functions','Using key points to find a, b, h and k.',['rd_eq'],[
'p|Read the starting point $(h,k)$ from the graph, then use one more point to find the stretch.',
'x|Find a|The graph of $y=a\\sqrt{x+2}+1$ passes through $(2,5)$. Find the equation.|The start is $(-2,1)$, so $h=-2$ and $k=1$.;;Substitute: $5=a\\sqrt{4}+1$ so $a=2$.;;$y=2\\sqrt{x+2}+1$.',
'x|Finding b|A graph starts at $(1,-3)$ and passes through $(4,0)$ with $a=1$. Find $b$.|$y=\\sqrt{b(x-1)}-3$.;;$0=\\sqrt{3b}-3$ so $\\sqrt{3b}=3$, $3b=9$, $b=3$.',
'w|Check the direction of the graph: one that heads left needs $b<0$, and one that heads downward needs $a<0$.',
'c|What do the coordinates of the starting point tell you?|The values of $h$ and $k$.']);

/* ---- Polynomial functions ---- */
L(2,1,'Characteristics of polynomial functions','Degree, leading coefficient, end behaviour and turning points.',['p_end','p_zeros'],[
'p|A **polynomial function** has the form $f(x)=a_nx^n+\\dots+a_1x+a_0$. The highest power $n$ is the **degree** and $a_n$ is the **leading coefficient**.',
'l|Even degree: both ends go the same direction (up if $a_n>0$, down if $a_n<0$).;;Odd degree: the ends go opposite directions (right end up if $a_n>0$).;;A polynomial of degree $n$ has at most $n$ zeros and at most $n-1$ turning points.;;An odd-degree polynomial has at least one real zero.',
'x|End behaviour|Describe the end behaviour of $f(x)=-2x^4+5x^2-1$.|Degree 4 (even), leading coefficient $-2<0$.;;Both ends point **down**: as $x\\to\\pm\\infty$, $y\\to-\\infty$.',
'x|Odd degree|Describe $g(x)=x^3-6x$.|Odd degree, positive leading coefficient: falls to the left and rises to the right.;;At most 2 turning points.',
'w|The end behaviour depends only on the **highest-degree term**, not on the other terms.',
'c|How many turning points can a degree 5 polynomial have?|At most 4.']);

L(2,2,'Remainder and factor theorems','Using f(a) to find remainders and factors.',['p_rem','p_fact'],[
'p|When a polynomial $f(x)$ is divided by $x-a$, the remainder is $f(a)$. Evaluating is much quicker than dividing.',
'f|f(x)=(x-a)q(x)+f(a)',
'k|**Factor Theorem:** $x-a$ is a factor of $f(x)$ exactly when $f(a)=0$. For a divisor $ax-b$, evaluate at $x=b/a$.',
'x|Remainder|Find the remainder when $f(x)=2x^3-3x^2+x-5$ is divided by $x-2$.|$f(2)=2(8)-3(4)+2-5=16-12+2-5=1$.;;The remainder is 1.',
'x|Divisor 2x − 1|Find the remainder when the same $f(x)$ is divided by $2x-1$.|Evaluate at $x=\\tfrac12$: $f\\left(\\tfrac12\\right)=\\tfrac28-\\tfrac34+\\tfrac12-5=-5$.',
'x|Testing factors|Is $x+1$ a factor of $f(x)=x^3-4x^2+x+6$?|$f(-1)=-1-4-1+6=0$, so yes.',
'w|For $x+1$ evaluate at $-1$, not $+1$.',
'c|If $f(3)=0$, what does that mean?|$x-3$ is a factor of $f(x)$ and $x=3$ is a zero.']);

L(2,3,'Polynomial division','Long division and synthetic division.',['p_div'],[
'p|You can divide polynomials just like numbers, writing $f(x)=d(x)q(x)+r(x)$ where the degree of the remainder is less than the degree of the divisor.',
'k|**Synthetic division** is a shortcut for divisors $x-a$. Write the coefficients, bring down the first, then repeat: multiply by $a$, add to the next coefficient.',
'x|Synthetic division|Divide $x^3-4x^2+x+6$ by $x-3$.|Coefficients $1,\\ -4,\\ 1,\\ 6$ with $a=3$.;;Bring down 1. $1\\cdot3=3$, $-4+3=-1$. $-1\\cdot3=-3$, $1-3=-2$. $-2\\cdot3=-6$, $6-6=0$.;;Quotient $x^2-x-2$, remainder 0.',
'x|Write the result|Express the division as $f(x)=d(x)q(x)+r$.|$x^3-4x^2+x+6=(x-3)(x^2-x-2)+0$.;;It factors fully: $(x-3)(x-2)(x+1)$.',
'w|Include a zero coefficient for any missing power, e.g. $x^3+2$ has coefficients $1,0,0,2$.',
'c|How can you check a division?|Multiply the quotient by the divisor and add the remainder to get back the original.']);

L(2,4,'Factoring polynomials','Rational root theorem, grouping and cubes.',['pe_rrt','pe_grp','p_fact'],[
'p|To factor a polynomial of degree 3 or more, find one factor and divide.',
'f|\\text{possible rational zeros}=\\pm\\dfrac{p}{q},\\quad p\\mid a_0,\\ q\\mid a_n',
'x|Rational root theorem|Factor $f(x)=2x^3-3x^2-11x+6$.|$p\\in\\{\\pm1,\\pm2,\\pm3,\\pm6\\}$, $q\\in\\{1,2\\}$.;;Try $x=3$: $54-27-33+6=0$ ✓.;;Divide by $x-3$ (coefficients $2,-3,-11,6$): $2,\\ 3,\\ -2,\\ 0$, giving $2x^2+3x-2$.;;Factor: $2x^2+3x-2=(2x-1)(x+2)$.;;$f(x)=(x-3)(2x-1)(x+2)$.',
'x|Sum and difference of cubes|Factor $x^3-27$.|$x^3-27=(x-3)(x^2+3x+9)$.;;The quadratic factor has discriminant $9-36<0$, so it does not factor further.',
'w|Test the candidate zeros methodically. If none works, the polynomial has no rational zeros.',
'c|What are the possible rational zeros of $x^3+2x-6$?|$\\pm1,\\pm2,\\pm3,\\pm6$ (leading coefficient is 1).']);

L(2,5,'Graphs and equations of polynomials','Zeros, multiplicity and sketching.',['p_zeros','pe_solve','pe_model'],[
'p|The factored form shows the zeros and how the graph behaves at each one.',
'l|Odd multiplicity: the graph **crosses** the axis (multiplicity 1 looks straight, 3 flattens).;;Even multiplicity: the graph **touches** the axis and turns around.',
'x|Sketching|Describe $f(x)=(x+2)^2(x-1)(x-3)$.|Zeros: $-2$ (multiplicity 2, touches), $1$ and $3$ (cross).;;Degree 4, leading coefficient $+1$, so both ends go up.;;$y$-intercept: $f(0)=4(-1)(-3)=12$.',
'x|Equation from a graph|A cubic has zeros $-1$, $2$ and $4$ and passes through $(0,-16)$. Find it.|$f(x)=a(x+1)(x-2)(x-4)$.;;$f(0)=a(1)(-2)(-4)=8a=-16$ so $a=-2$.;;$f(x)=-2(x+1)(x-2)(x-4)$.',
'x|Solving|Solve $x^3-7x+6=0$.|Try $x=1$: $1-7+6=0$ ✓.;;Divide: $x^2+x-6=(x+3)(x-2)$.;;Solutions: $x=1,\\ 2,\\ -3$.',
'w|The leading coefficient $a$ cannot be read from the zeros alone. Use another point.',
'c|What does a double zero look like on a graph?|The graph touches the $x$-axis and bounces back.']);

L(2,6,'Symmetry in polynomial functions','Even and odd functions.',['p_sym'],[
'p|A function is **even** if $f(-x)=f(x)$ and **odd** if $f(-x)=-f(x)$.',
'l|Even functions are symmetric about the $y$-axis.;;Odd functions are symmetric about the origin (a 180° rotation).',
'x|Test algebraically|Classify $f(x)=x^4-3x^2$, $g(x)=x^3+x$ and $h(x)=x^2+x$.|$f(-x)=x^4-3x^2=f(x)$, so $f$ is **even**.;;$g(-x)=-x^3-x=-g(x)$, so $g$ is **odd**.;;$h(-x)=x^2-x$, which equals neither $h(x)$ nor $-h(x)$, so $h$ is **neither**.',
'k|A polynomial with only even powers is even; one with only odd powers is odd. A constant term counts as an even power.',
'w|$x^3+1$ is **not** odd: the constant breaks the symmetry.',
'c|Can a function other than $f(x)=0$ be both even and odd?|No.']);
}
