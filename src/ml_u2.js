/* ===================== LESSONS: Unit 2 (Ch 4-6), own words ===================== */
{const L=(ch,n,t,sum,sk,b)=>LES.phy.push({id:`p${ch}_${n}`,ch,n,t,sum,sk,b});
/* ---- Chapter 4 Work and energy ---- */
L(3,1,'Work done by a constant force','Work as force along displacement, positive and negative work.',['w_work'],[
'p|In physics, **work** is energy transferred by a force acting through a distance. Holding a heavy box still, however tiring, does no work on it, because there is no displacement.',
'f|W=Fd\\cos\\theta\\qquad [\\text{joule, J}=\\text{N·m}]',
'p|$\\theta$ is the angle between the force and the displacement. Only the part of the force **along** the motion does work.',
'l|$\\theta=0^\\circ$: force along the motion, $W=Fd$ (positive, energy added).;;$\\theta=90^\\circ$: force perpendicular to the motion, $W=0$ (carrying a bag at constant height; the normal force; centripetal force).;;$\\theta=180^\\circ$: force opposes the motion, $W=-Fd$ (friction, braking).',
'x|Angled pull|A rope pulls a wagon 8.0 m with 50 N at 30° above the horizontal. Find the work done by the rope.|$W=Fd\\cos\\theta=50\\times8.0\\times\\cos30^\\circ$.;;$W=346$ J.',
'x|Friction|A 20 kg box is dragged 5.0 m across the floor at constant speed with $\\mu_k=0.20$. Find the work done by friction and the work done by the person.|$F_N=mg=196$ N so $f=0.20\\times196=39.2$ N.;;Friction acts opposite to the motion: $W_f=-39.2\\times5.0=-196$ J.;;Constant speed means net work is zero, so the person does $+196$ J.',
'k|**Net work** is the sum of the work done by all forces, equivalently the work done by the net force. Gravity and the normal force do no work on a horizontal surface because they are perpendicular to the motion.',
'w|Work is a scalar but can be negative. Negative work means the force is taking energy away from the object. Always identify **which** force you are finding the work for.',
'p|If force changes with position, the work is the **area under the force–position graph**. A force rising from 0 to 40 N over 0.50 m does $\\tfrac12(40)(0.50)=10$ J.',
'c|A satellite moves in a circular orbit. How much work does gravity do per orbit?|Zero. Gravity is always perpendicular to the (instantaneous) velocity, so $\\cos90^\\circ=0$.',
'c|Can the normal force do work?|Yes, if the surface moves in the direction of the force, such as an elevator floor pushing you up. On a fixed surface it does none.']);

L(3,2,'Kinetic energy and the work–energy theorem','Work changes motion energy.',['w_ke'],[
'p|**Kinetic energy** is the energy an object has because of its motion.',
'f|E_k=\\tfrac12mv^2\\qquad W_{net}=\\Delta E_k=\\tfrac12mv^2-\\tfrac12mv_0^2',
'k|The **work–energy theorem**: the net work done on an object equals its change in kinetic energy. It lets you skip acceleration and time entirely when you know forces and distances.',
'x|Speeding up|A 1200 kg car increases speed from 10 m/s to 20 m/s. How much net work is needed?|$W=\\tfrac12(1200)(20^2-10^2)$.;;$W=600\\times300=1.8\\times10^5$ J.',
'x|Braking distance|A car travelling 25 m/s skids to a stop on a road with $\\mu_k=0.70$. How far does it go?|Friction does $-\\mu mg\\,d$ of work and removes all of $\\tfrac12mv^2$.;;$\\tfrac12mv^2=\\mu mgd$, so mass cancels: $d=\\dfrac{v^2}{2\\mu g}=\\dfrac{625}{2(0.70)(9.8)}=45.6$ m.',
'w|Kinetic energy depends on **speed squared**. Doubling the speed quadruples the kinetic energy, which is why stopping distance grows so fast with speed.',
'c|Can kinetic energy be negative?|No. Mass is positive and $v^2$ is positive. Work can be negative, but $E_k\\ge0$.',
'c|Two cars, one twice as heavy, are both travelling at the same speed and skid with equal friction coefficients. Which stops farther?|They stop in the same distance. Mass cancels in $d=v^2/(2\\mu g)$.']);

L(3,3,'Gravitational potential energy at Earth’s surface','Energy stored by height; power.',['w_pe','w_power'],[
'p|Lifting an object takes work against gravity. That energy is not lost; it is stored as **gravitational potential energy**, ready to be turned back into motion when the object falls.',
'f|\\Delta E_g=mg\\Delta h',
'p|Only **changes** in potential energy matter, so you can choose the zero level wherever it is convenient (the ground, the table, the lowest point of the motion).',
'x|Lifting a book|A 0.50 kg book is raised 1.5 m. Find $\\Delta E_g$.|$\\Delta E_g=mg\\Delta h=0.50(9.8)(1.5)=7.4$ J.',
'x|Along a slope|A 60 kg hiker walks 200 m along a trail inclined at 10°. How much potential energy is gained?|Height gained: $h=200\\sin10^\\circ=34.7$ m. The path length does not matter, only the height.;;$\\Delta E_g=60(9.8)(34.7)=2.0\\times10^4$ J.',
'h|Power',
'p|**Power** is how quickly energy is transferred or work is done. A weightlifter and a crane may do the same work; the crane may do it faster, so it has more power.',
'f|P=\\dfrac{W}{\\Delta t}=Fv\\qquad [\\text{watt, W}=\\text{J/s}]\\qquad \\text{efficiency}=\\dfrac{E_{out}}{E_{in}}',
'x|Climbing|A 50 kg student climbs 12 m of stairs in 20 s. Find her average power.|Energy gained: $mgh=50(9.8)(12)=5880$ J.;;$P=5880/20=294$ W.',
'w|Height, not path length, sets the potential energy change. And a "zero level" has no physical meaning by itself, only differences do.',
'c|Why is the efficiency of any real machine less than 100%?|Some input energy always becomes thermal energy (friction, resistance) or sound, which is not useful output. Total energy is still conserved.']);

L(3,4,'The law of conservation of energy','Mechanical energy, energy lost to friction, and problem strategy.',['w_cons','w_cons_c'],[
'p|Energy can be transformed from one form to another but is never created or destroyed. In mechanics we keep track of kinetic, gravitational potential and elastic potential energy, and of **thermal** energy produced by friction.',
'f|E_{k1}+E_{g1}+E_{e1}=E_{k2}+E_{g2}+E_{e2}+E_{thermal}\\qquad E_{thermal}=|F_f|\\,d',
'k|Strategy: pick a start point and an end point, list the energy types at each, and set them equal. Gravity and springs are conservative, so the path does not matter. Friction takes energy out as heat.',
'x|Roller coaster|A car starts from rest at the top of a 40 m hill. What is its speed at the top of a 10 m hill? (Ignore friction.)|$mgh_1=mgh_2+\\tfrac12mv^2$, mass cancels.;;$v=\\sqrt{2g(h_1-h_2)}=\\sqrt{2(9.8)(30)}=24.2$ m/s.',
'x|Pendulum|A pendulum bob on a 2.0 m string is released at 60° from vertical. Find its speed at the bottom.|Height gained from the bottom: $h=L(1-\\cos\\theta)=2.0(1-0.50)=1.0$ m.;;$v=\\sqrt{2gh}=\\sqrt{19.6}=4.4$ m/s.',
'x|With friction|A 30 kg sled slides from rest down a 10 m high slope. Friction is 50 N over a 25 m path. Find the speed at the bottom.|Start: $mgh=30(9.8)(10)=2940$ J.;;Friction removes $50\\times25=1250$ J.;;$\\tfrac12mv^2=1690$ J, so $v=\\sqrt{2(1690)/30}=10.6$ m/s.',
'w|Do not forget that **tension and normal forces do no work** when they are perpendicular to the motion, so they do not appear in the energy equation for a pendulum or a frictionless slope.',
'c|A ball is thrown straight up with 10 m/s. Without time, how high does it go?|All $E_k$ turns into $E_g$: $\\tfrac12v^2=gh$, so $h=v^2/(2g)=5.1$ m.',
'c|Where did the energy go when a sliding block stops?|Into thermal energy of the block and surface. Total energy is conserved, but it is no longer available as mechanical energy.']);

L(3,5,'Elastic potential energy and simple harmonic motion','Springs, Hooke’s law, oscillations and the pendulum.',['w_spring','w_shm'],[
'p|A stretched or compressed spring stores energy. For an ideal spring the restoring force is proportional to the stretch.',
'f|F=kx\\qquad E_e=\\tfrac12kx^2\\qquad [k\\text{ in N/m}]',
'x|Finding k|A 20 N force stretches a spring 4.0 cm. Find $k$ and the energy stored when stretched 10 cm.|$k=F/x=20/0.040=500$ N/m.;;$E_e=\\tfrac12(500)(0.10)^2=2.5$ J.',
'x|Launching a block|A 0.50 kg block is pushed against a spring ($k=200$ N/m) compressed 0.10 m on a frictionless table and released. Find the speed.|$\\tfrac12kx^2=\\tfrac12mv^2$.;;$v=x\\sqrt{k/m}=0.10\\sqrt{200/0.50}=2.0$ m/s.',
'h|Simple harmonic motion',
'p|When the restoring force is proportional to the displacement, the motion repeats in a smooth sine-like oscillation called **simple harmonic motion (SHM)**. Mass on a spring and a pendulum (small angles) are the classic examples.',
'f|T=2\\pi\\sqrt{\\dfrac mk}\\qquad T=2\\pi\\sqrt{\\dfrac Lg}\\qquad v_{max}=A\\sqrt{\\dfrac km}',
'k|The period of a mass–spring system does not depend on amplitude, and a pendulum’s period does not depend on its mass or (for small swings) its amplitude. A stiffer spring or a smaller mass gives a shorter period.',
'x|Oscillator|A 0.40 kg mass on a spring with $k=160$ N/m oscillates with amplitude 5.0 cm. Find $T$ and the maximum speed.|$T=2\\pi\\sqrt{0.40/160}=0.31$ s.;;At the centre all energy is kinetic: $\\tfrac12mv^2=\\tfrac12kA^2$, so $v_{max}=A\\sqrt{k/m}=0.050\\times20=1.0$ m/s.',
'x|Pendulum|How long is a pendulum with a period of exactly 2.0 s?|$L=\\dfrac{gT^2}{4\\pi^2}=\\dfrac{9.8\\times4.0}{39.5}=0.99$ m.',
'w|Use metres for $x$ in $kx$ and $\\tfrac12kx^2$. Forgetting to convert centimetres is the usual cause of a power-of-ten error.',
'c|At what point in an oscillation is the speed greatest, and at what point is the acceleration greatest?|Speed is greatest at the equilibrium position; acceleration (and force) are greatest at the extremes of the motion.']);

/* ---- Chapter 5 Momentum and collisions ---- */
L(4,1,'Momentum and impulse','p = mv, and how a force acting over time changes momentum.',['m_imp'],[
'p|**Momentum** measures how hard it is to stop a moving object. It depends on both mass and velocity, and it is a vector pointing the way the object moves.',
'f|\\vec p=m\\vec v\\qquad [\\text{kg·m/s}]\\qquad \\vec J=\\vec F_{avg}\\Delta t=\\Delta\\vec p',
'k|**Impulse** is force times the time it acts, and it equals the change in momentum. This is Newton’s second law written as $\\vec F=\\Delta\\vec p/\\Delta t$.',
'x|Bat and ball|A 0.15 kg ball arrives at 40 m/s and leaves in the opposite direction at 50 m/s. The contact lasts 3.0 ms. Find the average force.|Choose the arriving direction as positive: $\\Delta p=0.15(-50)-0.15(40)=-13.5$ kg·m/s.;;$F=\\Delta p/\\Delta t=-13.5/0.0030=-4500$ N, so 4500 N opposite to the original motion.',
'x|Airbag|A 70 kg driver at 15 m/s is stopped in 0.10 s by a hard dashboard or in 0.60 s by an airbag. Compare the forces.|$\\Delta p=70\\times15=1050$ kg·m/s in both cases.;;Dashboard: $1050/0.10=10\\,500$ N. Airbag: $1050/0.60=1750$ N.;;Same impulse, six times less force.',
'w|Reversing direction counts double. A ball that bounces back at the same speed has $\\Delta p=2mv$, not zero. Always use signs.',
'c|Why do you bend your knees when landing from a jump?|It increases the stopping time, so the same change in momentum needs a smaller average force on your joints.',
'c|What does the area under a force–time graph represent?|The impulse, equal to the change in momentum.']);

L(4,2,'Conservation of momentum in one dimension','Systems, collisions that stick, and recoil.',['m_cons'],[
'p|Newton’s third law makes the forces between two colliding objects equal and opposite for the same time, so the momentum one gains the other loses. The **total momentum of an isolated system stays constant**.',
'f|m_1\\vec v_1+m_2\\vec v_2=m_1\\vec v_{1f}+m_2\\vec v_2^{\\,\\prime}',
'k|"Isolated" means no net external force during the interaction. For short collisions on ground or ice, friction is small compared with the huge collision forces, so momentum is conserved just before and after.',
'x|Sticking together|A 1000 kg car at 12 m/s hits a stationary 1500 kg car and they lock together. Find their speed.|$m_1v_1=(m_1+m_2)v_f$.;;$v_f=\\dfrac{1000(12)}{2500}=4.8$ m/s.',
'x|Pushing apart|Two skaters at rest push off. The 40 kg skater moves at 3.0 m/s. How fast does the 60 kg skater move?|Total momentum stays zero: $0=40(3.0)-60v$.;;$v=2.0$ m/s in the opposite direction.',
'x|Ballistic pendulum|A 0.010 kg bullet embeds in a 2.0 kg block hanging on strings, and the block rises 12 cm. Find the bullet’s speed.|After impact, energy is conserved: $v_f=\\sqrt{2gh}=\\sqrt{2(9.8)(0.12)}=1.53$ m/s.;;During impact momentum is conserved: $0.010\\,v=2.010(1.53)$, so $v=308$ m/s.',
'w|Use **momentum** for the impact itself and **energy** for the swing afterward. Energy is not conserved during the embedding, since some turns to heat.',
'c|A rifle recoils when it fires. Is momentum conserved?|Yes. The bullet and rifle have equal and opposite momenta, so the total stays zero. The rifle’s speed is small because its mass is large.']);

L(4,3,'Elastic and inelastic collisions','What is conserved in each type of collision.',['m_elas','m_cons_c'],[
'p|Momentum is conserved in every collision of an isolated system. Kinetic energy depends on the type.',
'l|**Elastic:** kinetic energy is also conserved (hard balls, billiards, atoms).;;**Inelastic:** some kinetic energy becomes thermal energy, sound or deformation.;;**Perfectly inelastic:** the objects stick together; the maximum possible energy is lost for that momentum.',
'f|\\text{target at rest, elastic: }v_{1f}=\\dfrac{m_1-m_2}{m_1+m_2}v_1\\qquad v_{2f}=\\dfrac{2m_1}{m_1+m_2}v_1',
'x|Elastic head-on|A 3.0 kg puck at 4.0 m/s hits a stationary 1.0 kg puck elastically. Find both final velocities.|$v_1\'=\\dfrac{3-1}{4}(4.0)=+2.0$ m/s.;;$v_2\'=\\dfrac{2(3)}{4}(4.0)=+6.0$ m/s.;;Check: kinetic energy before $=24$ J, after $=\\tfrac12(3)(4)+\\tfrac12(1)(36)=24$ J ✓.',
'x|Energy lost|A 1200 kg car at 15 m/s collides with a stationary 800 kg car and they stick. How much kinetic energy is lost?|$v_f=\\dfrac{1200(15)}{2000}=9.0$ m/s.;;$E_{before}=\\tfrac12(1200)(15)^2=135\\,000$ J; $E_{after}=\\tfrac12(2000)(9.0)^2=81\\,000$ J.;;Lost: 54 000 J, or 40%.',
'w|In an elastic collision, **relative speed** of approach equals relative speed of separation. Equal masses exchange velocities if the target is at rest. A light ball hitting a very heavy wall bounces back at nearly the same speed.',
'c|You test a collision and find kinetic energy afterward is larger than before. What could be happening?|Energy was added, for example by a spring-loaded or explosive release. A normal collision cannot increase kinetic energy.']);

L(4,4,'Conservation of momentum in two dimensions','Collisions with angles: x and y separately.',['m_2d'],[
'p|Momentum is a vector, so in two dimensions it is conserved **separately** along each axis. Resolve every velocity into $x$ and $y$ components and write one equation per axis.',
'k|$\\sum p_x$ before $=\\sum p_x$ after, and $\\sum p_y$ before $=\\sum p_y$ after. Perpendicular components never mix.',
'x|Intersection crash|A 1000 kg car going east at 20 m/s and a 1500 kg car going north at 12 m/s collide and stick. Find the final velocity.|$p_x=1000(20)=20\\,000$ kg·m/s; $p_y=1500(12)=18\\,000$ kg·m/s.;;$v=\\dfrac{\\sqrt{20000^2+18000^2}}{2500}=10.8$ m/s.;;$\\theta=\\tan^{-1}(18000/20000)=42^\\circ$ north of east.',
'x|Billiard balls|A 4.0 m/s ball hits an identical stationary ball elastically and leaves at 30° from its original line. Find both final speeds.|Equal masses and an elastic collision with a stationary target: the balls move apart at **90°**.;;$v_1\'=4.0\\cos30^\\circ=3.5$ m/s; $v_2\'=4.0\\sin30^\\circ=2.0$ m/s.;;Check: $3.46^2+2.0^2=16=4.0^2$ ✓.',
'w|Do not add momentum magnitudes. Add the components, then use the Pythagorean theorem. Kinetic energy is a scalar and does **not** split into components.',
'c|Two identical pucks collide and stick, one initially moving east and the other north at the same speed. Which way do they go?|45° north of east, with a speed of $v/\\sqrt2$.']);

/* ---- Chapter 6 Gravitation and celestial mechanics ---- */
L(5,1,'Gravitational fields','Field strength as force per kilogram, and combining fields.',['g_field'],[
'p|A **gravitational field** is the region around a mass where another mass feels a force. The field strength at a point tells you the force per kilogram placed there.',
'f|g=\\dfrac{F_g}{m}=\\dfrac{GM}{r^2}\\qquad \\vec g_{net}=\\vec g_1+\\vec g_2+\\cdots',
'k|Field strength depends only on the **source** mass and the distance from its centre, not on the small mass you put in it. It points toward the source and weakens as $1/r^2$.',
'x|Far from Earth|Find $g$ at a distance of 2 Earth radii from Earth’s centre.|$g\\propto1/r^2$, so $g=9.8/2^2=2.45$ N/kg.',
'x|Zero point|Where between Earth and the Moon (centres $3.84\\times10^8$ m apart) is the net field zero?|Set $\\dfrac{GM_E}{x^2}=\\dfrac{GM_M}{(d-x)^2}$.;;$\\dfrac{x}{d-x}=\\sqrt{M_E/M_M}=9.02$, so $x=\\dfrac{d}{1+0.111}=3.46\\times10^8$ m from Earth.;;The point is much nearer the Moon because Earth’s mass is so much larger.',
'w|Fields are vectors. Two fields pointing in different directions must be added with components, and a "zero field" point only occurs where the fields are opposite and equal.',
'c|Is gravity zero inside a spacecraft in orbit?|No. Gravity is still about 90% of its surface value. The apparent weightlessness comes from free fall.']);

L(5,2,'Orbits and Kepler’s laws','Three laws describing how planets move.',['g_kepler'],[
'p|Johannes Kepler discovered three patterns in the motion of the planets from observation. Newton’s gravity explains all three.',
'l|**First law:** each planet moves in an ellipse with the Sun at one focus.;;**Second law:** a line from the Sun to a planet sweeps out equal areas in equal times, so planets move faster when closer to the Sun.;;**Third law:** $T^2/r^3$ is the same for all planets orbiting the Sun.',
'f|\\dfrac{T_1^2}{r_1^3}=\\dfrac{T_2^2}{r_2^3}=\\dfrac{4\\pi^2}{GM}',
'x|Using the ratio|Mars orbits at 1.52 times Earth’s distance. What is its period?|$T_2=T_1(r_2/r_1)^{3/2}=1.00\\,\\text{y}\\times1.52^{1.5}=1.87$ y.',
'x|Mass of the Sun|Earth’s orbital radius is $1.50\\times10^{11}$ m and its period is $3.156\\times10^7$ s. Find the Sun’s mass.|$M=\\dfrac{4\\pi^2r^3}{GT^2}=\\dfrac{4\\pi^2(1.50\\times10^{11})^3}{6.67\\times10^{-11}(3.156\\times10^7)^2}$.;;$M=2.0\\times10^{30}$ kg.',
'k|The constant $4\\pi^2/GM$ depends only on the **central** mass. Moons of Jupiter share one constant, planets around the Sun share another. Measuring an orbit is a way to "weigh" the central object.',
'w|Use the distance from the centre of the central body, not from its surface. And use the same time unit and same length unit on both sides of a ratio.',
'c|Where in an elliptical orbit is the speed greatest?|At the closest point (perihelion for the Sun). Gravitational potential energy is lowest there, so kinetic energy is highest.']);

L(5,3,'Gravitational potential energy in general','Negative energies, escape speed and orbital energy.',['g_pe'],[
'p|The formula $mgh$ only works near the surface where $g$ is constant. For large distances, take zero potential energy at infinity.',
'f|E_g=-\\dfrac{GMm}{r}\\qquad v_{esc}=\\sqrt{\\dfrac{2GM}{r}}\\qquad E_{orbit}=-\\dfrac{GMm}{2r}',
'k|The energy is **negative** because you must add energy to separate the masses (up to zero at infinity). More negative means more tightly bound.',
'x|Escape speed|Find the escape speed from Earth’s surface.|Set $\\tfrac12mv^2=\\dfrac{GMm}{R}$.;;$v=\\sqrt{\\dfrac{2(6.67\\times10^{-11})(5.98\\times10^{24})}{6.38\\times10^6}}=1.12\\times10^4$ m/s (11.2 km/s).',
'x|Lifting a satellite|How much energy is needed to raise a 1000 kg satellite from Earth’s surface to 400 km altitude?|$\\Delta E=GMm\\left(\\dfrac1R-\\dfrac1{R+h}\\right)=3.99\\times10^{17}(1.567\\times10^{-7}-1.475\\times10^{-7})$.;;$\\Delta E=3.7\\times10^9$ J, close to $mgh=3.9\\times10^9$ J since $g$ barely changes.',
'x|In orbit|A 1000 kg satellite orbits at $r=6.78\\times10^6$ m. Find its kinetic, potential and total energy.|$E_k=\\dfrac{GMm}{2r}=2.94\\times10^{10}$ J.;;$E_g=-\\dfrac{GMm}{r}=-5.88\\times10^{10}$ J.;;$E_{tot}=-2.94\\times10^{10}$ J: bound, with negative total energy.',
'w|Escape speed is the speed needed to coast away without further propulsion. It does not depend on the mass of the escaping object, and a rocket does not need to reach it all at once.',
'c|What does a total energy of exactly zero mean for an object in a gravitational field?|It will just barely escape, reaching infinity with zero speed (a parabolic path).']);
}
