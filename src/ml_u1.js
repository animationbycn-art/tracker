/* ===================== LESSONS: Unit 1 (Ch 1-3), own words ===================== */
{const L=(ch,n,t,sum,sk,b)=>LES.phy.push({id:`p${ch}_${n}`,ch,n,t,sum,sk,b});
/* ---- Chapter 1 Kinematics ---- */
L(0,1,'Speed and velocity in one and two dimensions','Scalars versus vectors, displacement, and adding vectors with components.',['k_speed','k_vec','k_avgv'],[
'p|Kinematics is the description of motion: where something is, how fast it is going, and how that changes. We do not ask *why* it moves yet. That comes in Chapter 2. Start with the tools: scalars, vectors, and the difference between how far you went and where you ended up.',
'h|Scalars and vectors',
'p|A **scalar** has only a size (distance, speed, time, mass). A **vector** has a size and a direction (displacement, velocity, acceleration, force). Writing a vector answer without its direction is an incomplete answer, just as leaving off the unit is.',
'k|**Distance** is the total path length you travelled. **Displacement** $\\Delta\\vec d$ is the straight-line change in position from start to finish, with a direction. If you walk around a block and come back to your door, your distance is large but your displacement is zero.',
'h|Speed and velocity',
'f|\\text{average speed}=\\dfrac{\\text{total distance}}{\\Delta t}\\qquad \\vec v_{avg}=\\dfrac{\\Delta\\vec d}{\\Delta t}',
'p|Average speed uses distance and is a scalar. Average velocity uses displacement and is a vector, so it can be zero even when the speed is not. In one dimension we show direction with a sign: choose a positive direction (say east or right) and give every vector a plus or minus.',
'x|Out and back|A runner jogs 80 m east and then 30 m west in 25 s. Find the average speed and the average velocity.|Distance = 80 + 30 = 110 m, so speed = 110 / 25 = 4.4 m/s.;;Displacement = 80 − 30 = 50 m east, so velocity = 50 / 25 = 2.0 m/s east.;;Notice the two answers differ because the runner changed direction.',
'w|Average speed over a trip is **not** the average of the speeds. If you drive 60 km/h for one half of the *distance* and 40 km/h for the other half, the average speed is below 50 km/h because you spend more time at the slower speed. Always compute total distance divided by total time.',
'h|Adding vectors in two dimensions',
'p|Vectors add head to tail: draw the first, then start the second at its tip; the resultant goes from the very start to the very end. Numerically we use components, because perpendicular components do not interfere with each other.',
'f|A_x=A\\cos\\theta\\qquad A_y=A\\sin\\theta\\qquad A=\\sqrt{A_x^2+A_y^2}\\qquad \\theta=\\tan^{-1}\\!\\dfrac{A_y}{A_x}',
'x|A two-leg walk|A hiker walks 60 m east then 80 m north. Find the displacement.|The legs are perpendicular, so use the Pythagorean theorem: $d=\\sqrt{60^2+80^2}=100$ m.;;Angle: $\\theta=\\tan^{-1}(80/60)=53.1^\\circ$ north of east.;;Answer: 100 m at 53° north of east.',
'x|One angled leg|A ship sails 50 km east, then 40 km at 30° north of east. Find the resultant.|Resolve the second leg: $x=40\\cos30^\\circ=34.6$ km, $y=40\\sin30^\\circ=20.0$ km.;;Add components: $R_x=50+34.6=84.6$ km, $R_y=20.0$ km.;;$R=\\sqrt{84.6^2+20.0^2}=86.9$ km; $\\theta=\\tan^{-1}(20.0/84.6)=13.3^\\circ$ north of east.',
'k|Method for any vector sum: **resolve → add the x-parts → add the y-parts → recombine**. Keep signs: west and south are negative if east and north are positive.',
'c|Can an object have zero average velocity but a non-zero average speed?|Yes. Any round trip has zero displacement, so zero average velocity, but the distance travelled is positive, so the speed is not zero.',
'c|Why use components rather than just drawing to scale?|Components give exact numbers with a calculator. A scale drawing is good for checking that your answer has the right direction and rough size.']);

L(0,2,'Acceleration in one and two dimensions','Change in velocity, including change in direction.',['k_accel'],[
'p|Acceleration describes how quickly velocity changes. Since velocity is a vector, an object accelerates if its **speed** changes, its **direction** changes, or both.',
'f|\\vec a=\\dfrac{\\Delta\\vec v}{\\Delta t}=\\dfrac{\\vec v_2-\\vec v_1}{\\Delta t}\\qquad [\\text{m/s}^2]',
'p|The unit m/s² means "metres per second, every second". An acceleration of 3 m/s² means the velocity changes by 3 m/s each second.',
'x|Speeding up|A car goes from 5.0 m/s to 23 m/s in 6.0 s. Find the acceleration.|$\\Delta v=23-5.0=18$ m/s.;;$a=\\Delta v/\\Delta t=18/6.0=3.0$ m/s² in the direction of motion.',
'x|Bouncing ball|A ball moving at 12 m/s east hits a wall and leaves at 8 m/s west. The contact time is 0.050 s. Find the average acceleration.|Take east as positive: $v_1=+12$, $v_2=-8$.;;$\\Delta v=-8-12=-20$ m/s.;;$a=-20/0.050=-400$ m/s², which means 400 m/s² westward.',
'w|Subtract carefully: $\\Delta v=v_2-v_1$, final minus initial, with signs. Forgetting that the velocity reversed is the most common error in rebound problems.',
'h|Acceleration when only the direction changes',
'p|If a car turns a corner at constant speed its velocity vectors point in different directions, so $\\Delta\\vec v\\neq 0$ and there is an acceleration. To find it, draw $\\vec v_1$ and $\\vec v_2$ from the same point, then $\\Delta\\vec v$ is the vector from the tip of $\\vec v_1$ to the tip of $\\vec v_2$.',
'x|A 90° turn|A car moving 10 m/s east turns to move 10 m/s north in 4.0 s. Find the magnitude of the average acceleration.|Components: $v_1=(10,0)$, $v_2=(0,10)$, so $\\Delta v=(-10,+10)$.;;$|\\Delta v|=\\sqrt{10^2+10^2}=14.1$ m/s.;;$a=14.1/4.0=3.5$ m/s², pointing toward the north-west.',
'k|Acceleration points the same way as $\\Delta\\vec v$, not necessarily the way the object is moving. Slowing down means $\\vec a$ points opposite to $\\vec v$.',
'c|Is an object with zero velocity necessarily not accelerating?|No. A ball at the top of its flight has zero vertical velocity for an instant but is still accelerating at 9.8 m/s² downward.']);

L(0,3,'Acceleration due to gravity and constant-acceleration equations','The kinematic equations and free fall.',['k_eq','k_fall'],[
'p|When acceleration is constant we can predict motion exactly with four equations. They connect five quantities: initial velocity $v_0$, final velocity $v$, acceleration $a$, time $t$ and displacement $d$.',
'f|v=v_0+at\\qquad d=v_0t+\\tfrac12at^2\\qquad v^2=v_0^2+2ad\\qquad d=\\tfrac12(v_0+v)t',
'k|Each equation leaves out one variable. List what you know and what you want, then choose the equation that contains exactly those four. This is the whole skill.',
'x|No time given|A car accelerates from 8.0 m/s at 2.5 m/s² over 60 m. Find its final speed.|Known: $v_0=8.0$, $a=2.5$, $d=60$. Wanted: $v$. No $t$ is involved.;;Use $v^2=v_0^2+2ad=64+300=364$.;;$v=19$ m/s.',
'x|Stopping distance|A driver at 25 m/s brakes with $a=-6.0$ m/s². How far does the car travel before stopping?|$v=0$, $v_0=25$, $a=-6.0$.;;$0=25^2+2(-6.0)d$ so $d=625/12=52$ m.',
'h|Free fall',
'p|Near Earth, ignoring air, every falling or rising object has the same acceleration: $g=9.8$ m/s² downward. This is true whether it is going up, down or momentarily at rest at the top. Decide which direction is positive and stay with it.',
'x|Dropped stone|A stone is dropped from a 45 m cliff. How long does it fall and how fast is it going at the bottom?|Take down as positive: $v_0=0$, $a=9.8$, $d=45$.;;$d=\\tfrac12at^2$ gives $t=\\sqrt{2(45)/9.8}=3.0$ s.;;$v=at=29$ m/s.',
'x|Thrown upward|A ball is thrown upward at 20 m/s. Find the maximum height and total time in the air.|At the top $v=0$. Up positive: $a=-9.8$.;;$0=20^2+2(-9.8)h$ so $h=20.4$ m.;;Time up: $t=20/9.8=2.04$ s; the trip down takes the same time, so total $=4.1$ s.',
'w|At the top of the flight the velocity is zero **but the acceleration is not**. Also, with no air resistance, the speed it comes back down at the launch height equals the launch speed.',
'c|Why do a hammer and a feather fall together on the Moon?|There is no air there, so the only force is gravity, and all objects have the same free-fall acceleration regardless of mass.']);

L(0,4,'Projectile motion','Splitting motion into independent horizontal and vertical parts.',['k_proj'],[
'p|A projectile is anything moving through the air under gravity alone. The key idea, first seen by Galileo, is that its horizontal and vertical motions are **independent**. They share only one thing: the time.',
'k|Horizontally: no force, so constant velocity, $d_x=v_xt$. Vertically: constant acceleration $g$ downward, so use the kinematic equations with $a=-9.8$ m/s² (up positive).',
'h|Horizontal launch',
'x|Off a cliff|A ball rolls off a 20 m high table edge with horizontal speed 4.0 m/s. Find the time to land and the horizontal distance.|Vertical: $v_{0y}=0$, so $20=\\tfrac12(9.8)t^2$ and $t=2.0$ s.;;Horizontal: $d_x=4.0\\times2.0=8.1$ m.;;At landing the vertical speed is $9.8\\times2.02=19.8$ m/s, so the speed is $\\sqrt{4.0^2+19.8^2}=20.2$ m/s.',
'h|Launch at an angle',
'p|Resolve the launch velocity first: $v_{0x}=v_0\\cos\\theta$ and $v_{0y}=v_0\\sin\\theta$. Then treat the two directions separately.',
'f|T=\\dfrac{2v_0\\sin\\theta}{g}\\qquad H=\\dfrac{(v_0\\sin\\theta)^2}{2g}\\qquad R=\\dfrac{v_0^2\\sin 2\\theta}{g}\\ (\\text{same launch and landing height})',
'x|Kicked ball|A ball is kicked at 22 m/s at 35° above level ground. Find the flight time, maximum height and range.|$v_{0x}=22\\cos35^\\circ=18.0$ m/s, $v_{0y}=22\\sin35^\\circ=12.6$ m/s.;;$T=2(12.6)/9.8=2.58$ s.;;$H=12.6^2/(2\\times9.8)=8.1$ m.;;$R=18.0\\times2.58=46.4$ m.',
'w|The formulas for $T$, $H$ and $R$ above only work when the landing height equals the launch height. For a launch from a building or into a hole, go back to the component method and solve the vertical equation for time (often a quadratic).',
'x|From a roof|A ball is thrown at 15 m/s, 30° above horizontal, from a 25 m high roof. When does it land?|$v_{0y}=7.5$ m/s. Take up positive, landing displacement $-25$ m.;;$-25=7.5t-4.9t^2$, which rearranges to $4.9t^2-7.5t-25=0$.;;Quadratic formula gives $t=(7.5+\\sqrt{56.25+490})/9.8=3.1$ s (reject the negative root).',
'c|Does a heavier ball travel farther in a projectile motion?|No (ignoring air). Mass does not appear in the equations.',
'c|What launch angle gives maximum range on level ground?|45°, because $\\sin2\\theta$ is largest when $2\\theta=90^\\circ$. Angles that add to 90° (30° and 60°) give the same range.']);

L(0,5,'Frames of reference and relative velocity','Velocity depends on who is measuring.',['k_rel'],[
'p|A **frame of reference** is the viewpoint from which you measure position and motion. A passenger on a train sees the person beside her at rest; someone on the platform sees both moving at 30 m/s. Both are correct, in their own frame.',
'f|\\vec v_{A/C}=\\vec v_{A/B}+\\vec v_{B/C}',
'p|Read the subscripts like a chain: "A relative to C" equals "A relative to B" plus "B relative to C". The inner letters must match. This is a vector sum, so it works in one or two dimensions.',
'x|Walkway|A walkway moves at 1.5 m/s. A traveller walks along it at 1.2 m/s (relative to the walkway) in the same direction. How long to cover 90 m on the ground?|$v_{ground}=1.5+1.2=2.7$ m/s.;;$t=90/2.7=33$ s.',
'h|Boats and planes',
'p|For a boat in a river or a plane in wind, you have three velocities: the boat relative to the water, the water relative to the shore, and the boat relative to the shore. Draw them as a vector triangle.',
'x|Heading straight across|A boat points straight across a 120 m wide river at 4.0 m/s relative to water. The current is 1.5 m/s. Find the crossing time and downstream drift.|Across-river speed is 4.0 m/s, so $t=120/4.0=30$ s.;;Drift $=1.5\\times30=45$ m downstream.;;Speed relative to shore: $\\sqrt{4.0^2+1.5^2}=4.3$ m/s.',
'x|Going straight across|The same boat wants to land directly opposite its start. What heading and time?|The upstream component must cancel the current: $4.0\\sin\\theta=1.5$, so $\\theta=22^\\circ$ upstream.;;Across speed $=4.0\\cos22^\\circ=3.7$ m/s.;;$t=120/3.7=32$ s, slightly longer.',
'k|The crossing time depends only on the component of boat velocity **across** the river. The current changes where you land, not how long it takes, unless you change your heading.',
'w|Choose the frame first and draw a vector triangle. Do not add speeds blindly: the vectors only add numerically when they are along the same line.',
'c|You jog at 3 m/s on a train moving at 20 m/s. How fast are you moving relative to the ground?|23 m/s if you jog the same way as the train, 17 m/s if you jog toward the back.']);

/* ---- Chapter 2 Dynamics ---- */
L(1,1,'Forces and free-body diagrams','Identifying forces and drawing the picture that every dynamics problem starts with.',['d_weight','d_equil'],[
'p|A **force** is a push or pull, measured in newtons (N). One newton is the force needed to give a 1 kg mass an acceleration of 1 m/s², so $1\\ \\text{N}=1\\ \\text{kg·m/s}^2$. Forces are vectors.',
'h|Common forces',
'l|**Gravity** $F_g=mg$, downward, toward Earth’s centre. This is weight.;;**Normal force** $F_N$, perpendicular to a surface, pushing out from it.;;**Tension** $F_T$, along a rope or string, always pulling.;;**Friction** $F_f$, parallel to a surface, opposing sliding or the tendency to slide.;;**Applied force** $F_a$, a push or pull from a person or machine.',
'k|Mass is the amount of matter (kg) and is the same everywhere. Weight is a force, $F_g=mg$, and depends on the local gravitational field. A 10 kg object weighs 98 N on Earth and about 16 N on the Moon but is still 10 kg.',
'h|Free-body diagrams',
'p|A free-body diagram (FBD) shows one object as a dot or box and draws every force **acting on** that object as an arrow from the object. Do not draw forces the object exerts on others, and do not draw "acceleration" or "velocity" as forces.',
'l|Pick the object.;;Draw arrows for gravity, then for every contact (normal, tension, friction, applied).;;Label each arrow with its symbol and keep directions realistic.;;Choose axes, rotating them if the object is on a slope.',
'x|Hanging mass|A 6.0 kg lamp hangs from one cord. What is the tension?|The lamp is in equilibrium, so net force is zero.;;Up: tension. Down: weight $=6.0(9.8)=59$ N.;;So $T=59$ N.',
'x|Two cables|A 12 kg sign hangs from two cables, each at 30° above the horizontal. Find the tension in each.|Horizontal forces cancel by symmetry.;;Vertical: $2T\\sin30^\\circ=mg=118$ N, so $T=118$ N.;;Each cable holds 118 N, which is more than the sign’s weight, an important surprise.',
'w|The normal force is **not** always equal to $mg$. If you pull up on a rope, push down on a block, or the surface is tilted, $F_N$ changes. Find it from the vertical (perpendicular) force balance.',
'c|Is weight a reaction to the normal force?|No. They often have equal size on a table, but they act on the same object and are not an action–reaction pair. The reaction to Earth pulling you down is you pulling Earth up.']);

L(1,2,'Newton’s laws of motion','Inertia, F = ma, and action–reaction.',['d_fnet','d_cons'],[
'p|Newton’s three laws explain why things move the way they do.',
'k|**First law (inertia):** an object keeps its state of rest or constant velocity unless a net external force acts on it. Zero net force does not mean no motion, only no *change* in motion.',
'k|**Second law:** $\\vec F_{net}=m\\vec a$. The acceleration is in the direction of the net force, is proportional to it, and inversely proportional to mass.',
'k|**Third law:** if object A exerts a force on B, then B exerts an equal and opposite force on A. The two forces act on **different** objects and so never cancel each other.',
'x|One direction|A 15 kg crate is pushed east with 90 N while friction is 30 N west. Find its acceleration.|Net force (east positive): $90-30=60$ N.;;$a=F_{net}/m=60/15=4.0$ m/s² east.',
'x|Perpendicular forces|Forces of 30 N east and 40 N north act on a 5.0 kg object. Find its acceleration.|$F_{net}=\\sqrt{30^2+40^2}=50$ N, direction $\\tan^{-1}(40/30)=53^\\circ$ north of east.;;$a=50/5.0=10$ m/s² in that direction.',
'x|Motion first|A 1000 kg car going 20 m/s stops in 40 m. Find the average braking force.|$v^2=v_0^2+2ad$ gives $a=-400/80=-5.0$ m/s².;;$F=ma=1000(-5.0)=-5000$ N, so 5.0 kN opposite to motion.',
'w|In a collision between a truck and a car, the forces on each are equal in size. The car suffers more because its smaller mass gives it a much bigger acceleration ($a=F/m$), not because the force is larger.',
'c|A book rests on a table. Why does it not accelerate?|The net force is zero: gravity down balances the normal force up. This is the first law with $a=0$.',
'c|Why does a passenger lurch forward when a car brakes?|The body tends to keep moving at its old velocity (inertia). The seatbelt supplies the force that slows it.']);

L(1,3,'Applying Newton’s laws of motion','Systems, pulleys, inclines and apparent weight.',['d_conn','d_incline','d_lift'],[
'p|Most dynamics problems follow one recipe: **draw the FBD, choose axes, write $F_{net}=ma$ along each axis, solve.**',
'h|Connected objects',
'p|When objects are linked by a light rope the tension is the same throughout (for an ideal pulley) and the objects share the same acceleration size. Write an equation for each object, then add or substitute.',
'x|Block and hanging mass|A 4.0 kg block on a frictionless table is tied over a pulley to a 6.0 kg hanging mass. Find $a$ and $T$.|Hanging mass (down positive): $m_2g-T=m_2a$.;;Table block: $T=m_1a$.;;Add: $m_2g=(m_1+m_2)a$, so $a=58.8/10=5.9$ m/s².;;$T=4.0(5.9)=24$ N, which is less than $m_2g=59$ N.',
'h|Inclines',
'p|On a slope, tilt your axes: one along the slope, one perpendicular. Gravity splits into $mg\\sin\\theta$ along the slope and $mg\\cos\\theta$ into it.',
'f|a=g\\sin\\theta\\ (\\text{frictionless})\\qquad a=g(\\sin\\theta-\\mu\\cos\\theta)\\ (\\text{sliding down with friction})',
'x|Rough slope|A box slides down a 30° incline with $\\mu_k=0.20$. Find the acceleration.|Perpendicular: $F_N=mg\\cos30^\\circ$.;;Along slope: $mg\\sin30^\\circ-\\mu F_N=ma$.;;$a=9.8(0.500-0.20\\times0.866)=3.2$ m/s² down the slope.',
'h|Apparent weight in an elevator',
'p|A scale reads the normal force. If the elevator accelerates, the normal force differs from $mg$.',
'f|N=m(g+a)\\ (\\text{accelerating up})\\qquad N=m(g-a)\\ (\\text{accelerating down})',
'x|Going up|A 60 kg person is in an elevator accelerating up at 1.5 m/s². What does the scale read?|$N-mg=ma$, so $N=60(9.8+1.5)=678$ N.;;That is about 15% above her normal weight of 588 N.',
'w|Free fall in an elevator (cable cut, $a=g$ downward) gives $N=0$: apparent weightlessness. This is the same effect as astronauts in orbit.',
'c|An Atwood machine has masses 3 kg and 5 kg. Without calculating, will the tension be above or below 3g?|Above. The lighter mass accelerates upward, so $T>mg$ for it. It is also below 5g, since the heavier mass accelerates down.']);

L(1,4,'Exploring frictional forces','Static and kinetic friction.',['d_fric'],[
'p|Friction is the contact force that resists sliding between surfaces. It acts parallel to the surface and opposite to the (possible) relative motion.',
'f|F_{f,s}\\le\\mu_sF_N\\qquad F_{f,k}=\\mu_kF_N',
'l|**Static friction** adjusts to match the applied force up to a maximum $\\mu_sF_N$; it is what keeps an object from starting to move.;;**Kinetic friction** acts once sliding begins and has the roughly constant value $\\mu_kF_N$.;;Usually $\\mu_s>\\mu_k$, which is why getting something moving is harder than keeping it moving.',
'k|The friction force depends on how hard the surfaces press together ($F_N$) and the surface types ($\\mu$), but in the standard model not on contact area or sliding speed.',
'x|Starting a cabinet|A 50 kg cabinet has $\\mu_s=0.60$ and $\\mu_k=0.45$. What force starts it moving, and what force keeps it moving at constant speed?|$F_N=mg=490$ N.;;Starting: $F=\\mu_sF_N=0.60(490)=294$ N.;;Constant speed: $F=\\mu_kF_N=0.45(490)=221$ N.',
'x|Pulling at an angle|A 20 kg crate is pulled at constant speed by a rope at 25° above horizontal with $\\mu_k=0.30$. Find the pull.|Vertical: $F_N=mg-F\\sin25^\\circ$.;;Horizontal: $F\\cos25^\\circ=\\mu_k(mg-F\\sin25^\\circ)$.;;$F=\\dfrac{0.30(196)}{\\cos25^\\circ+0.30\\sin25^\\circ}=56.9$ N.',
'w|Static friction is **not** always at its maximum. If you push a heavy box with 20 N and it does not move, static friction is exactly 20 N, not $\\mu_sF_N$.',
'c|Why does pulling a sled at an upward angle help?|It reduces the normal force, which reduces friction, though it also reduces the horizontal part of the pull. There is an optimal angle.']);

L(1,5,'Inertial and non-inertial frames of reference','Why fictitious forces appear in accelerating frames.',['d_cons'],[
'p|Newton’s laws work as stated in an **inertial frame**: one that is at rest or moves at constant velocity. In such a frame an object with no net force moves in a straight line at constant speed.',
'p|A **non-inertial frame** is one that accelerates (a braking car, a turning bus, a spinning carousel). Seen from inside, free objects seem to accelerate without any real force, so observers invent a **fictitious force** (also called an inertial force) to make $F=ma$ work.',
'x|Braking car|A hanging air freshener swings forward when a car brakes. Explain from two frames.|Ground (inertial) frame: the car decelerates but the freshener tends to keep moving forward by inertia, so the string tilts until tension supplies the force to slow it down too.;;Car (non-inertial) frame: the freshener appears pushed forward by a fictitious force $F=ma$ directed opposite to the car’s acceleration.',
'k|Real forces come from interactions with other objects. Fictitious forces come from the acceleration of the frame and have no reaction partner.',
'x|Elevator scale|Why does the scale read more in an upward-accelerating elevator?|Ground frame: the scale must push up with $N>mg$ to accelerate you upward.;;Elevator frame: you feel a fictitious downward force $ma$, adding to your weight, so you feel heavier.',
'w|Centrifugal force is the fictitious force felt in a rotating frame. In the ground frame there is only the inward centripetal force; nothing pushes outward.',
'c|Is Earth an inertial frame?|Almost, for everyday motion. It rotates, so for very long-range projectiles and weather the Coriolis effect appears.']);

/* ---- Chapter 3 Circular motion ---- */
L(2,1,'Uniform circular motion','Constant speed, changing velocity, and centripetal acceleration.',['c_basic'],[
'p|In **uniform circular motion** an object moves around a circle at constant speed. The speed is steady but the velocity is not: its direction changes continuously, so the object is accelerating.',
'f|T=\\dfrac1f\\qquad v=\\dfrac{2\\pi r}{T}\\qquad a_c=\\dfrac{v^2}{r}=\\dfrac{4\\pi^2r}{T^2}',
'k|The acceleration always points toward the **centre** of the circle (centripetal) and is perpendicular to the velocity, which is tangent to the circle. Perpendicular acceleration changes direction but not speed.',
'p|The **period** $T$ is the time for one revolution; the **frequency** $f$ is revolutions per second. Rotation rates in rpm convert with $T=60/\\text{rpm}$.',
'x|A merry-go-round|A child sits 3.0 m from the centre of a ride that completes one turn in 8.0 s. Find speed and acceleration.|$v=2\\pi(3.0)/8.0=2.36$ m/s.;;$a_c=v^2/r=2.36^2/3.0=1.9$ m/s² toward the centre.',
'x|Centrifuge|A 0.10 m radius centrifuge spins at 3000 rpm. Find $a_c$ in units of g.|$T=60/3000=0.020$ s.;;$a_c=4\\pi^2(0.10)/0.020^2=9.9\\times10^3$ m/s².;;That is $9.9\\times10^3/9.8\\approx1000g$.',
'w|Doubling the speed quadruples the centripetal acceleration ($a_c\\propto v^2$), but doubling the radius at the same speed halves it.',
'c|If you release a ball whirled on a string, which way does it go?|Along the tangent, in a straight line at the speed it had (Newton’s first law). It does not fly outward.']);

L(2,2,'Analyzing forces in circular motion','Centripetal force: which real force provides it.',['c_force','c_vert'],[
'p|Centripetal force is not a new kind of force. It is the name for the **net force toward the centre**, and it is supplied by whatever real forces are present: tension, friction, gravity, a normal force, or a mix.',
'f|F_c=ma_c=\\dfrac{mv^2}{r}',
'k|Procedure: draw an FBD, choose the centre direction as positive, add all forces toward the centre minus those away, and set the sum equal to $mv^2/r$.',
'x|Flat turn|A car takes a flat curve of radius 50 m with $\\mu_s=0.70$. What is the maximum speed?|Friction provides the centripetal force: $\\mu_smg=mv^2/r$.;;$v=\\sqrt{\\mu_sgr}=\\sqrt{0.70(9.8)(50)}=18.5$ m/s (about 67 km/h).',
'x|Banked curve|A frictionless curve of radius 80 m is banked for 20 m/s. Find the angle.|Vertical: $N\\cos\\theta=mg$. Horizontal: $N\\sin\\theta=mv^2/r$.;;$\\tan\\theta=v^2/(rg)=400/(80\\times9.8)=0.51$ so $\\theta=27^\\circ$.',
'h|Vertical circles',
'p|At the bottom of a vertical circle, the net force toward the centre (up) is $T-mg$; at the top, tension and weight both point down toward the centre, so $T+mg$.',
'f|\\text{bottom: }T=m\\left(g+\\dfrac{v^2}{r}\\right)\\qquad \\text{top: }T=m\\left(\\dfrac{v^2}{r}-g\\right)',
'x|Swinging pail|A 2.0 kg pail on a 1.0 m rope is swung in a vertical circle. Find the minimum speed at the top.|The rope barely stays taut when $T=0$.;;Then $mg=mv^2/r$, so $v=\\sqrt{gr}=\\sqrt{9.8(1.0)}=3.1$ m/s.',
'w|Never include a separate "centripetal force" arrow in your FBD. Draw the real forces and let their sum point toward the centre.',
'c|Why do you feel lighter going over a hilltop in a car?|At the top, $mg-N=mv^2/r$, so $N<mg$. The seat pushes up with less force than your weight.']);

L(2,3,'Universal gravitation','Newton’s law of gravitation and field strength near planets.',['c_grav'],[
'p|Newton realized the force that makes an apple fall is the same one that keeps the Moon in orbit: every pair of masses attracts each other.',
'f|F_g=\\dfrac{Gm_1m_2}{r^2}\\qquad G=6.67\\times10^{-11}\\ \\text{N·m}^2/\\text{kg}^2',
'k|The force is proportional to each mass and inversely proportional to the **square of the distance between centres**. Double the distance and the force becomes a quarter. The two forces on the two masses are equal and opposite (Newton’s third law).',
'h|Gravitational field strength',
'p|Dividing the force by the small mass gives the **field strength** $g$ at a distance $r$ from a body of mass $M$. It has units N/kg, equivalent to m/s².',
'f|g=\\dfrac{F_g}{m}=\\dfrac{GM}{r^2}',
'x|Surface gravity of Mars|Mars has mass $6.42\\times10^{23}$ kg and radius $3.40\\times10^6$ m. Find $g$ on its surface.|$g=GM/r^2=\\dfrac{6.67\\times10^{-11}\\times6.42\\times10^{23}}{(3.40\\times10^6)^2}$.;;$g=3.7$ N/kg, about 38% of Earth’s.',
'x|At altitude|Find $g$ 400 km above Earth’s surface (where the ISS flies).|$r=6.38\\times10^6+4.0\\times10^5=6.78\\times10^6$ m.;;$g=\\dfrac{6.67\\times10^{-11}\\times5.98\\times10^{24}}{(6.78\\times10^6)^2}=8.7$ N/kg.;;Gravity is still about 89% of its surface value up there.',
'w|Use the distance from the **centre**, not the altitude. Forgetting to add Earth’s radius is the most common error.',
'c|Why do astronauts float on the ISS if gravity is 89% as strong?|They and the station are in free fall together around Earth, so nothing pushes on them. Gravity is acting, but there is no normal force.']);

L(2,4,'Satellites and space stations','Orbits as circular motion where gravity is the centripetal force.',['c_orbit'],[
'p|A satellite in a circular orbit is in uniform circular motion. Its centripetal force is simply gravity, which gives a direct link between orbital speed, period and radius.',
'f|\\dfrac{GMm}{r^2}=\\dfrac{mv^2}{r}\\ \\Rightarrow\\ v=\\sqrt{\\dfrac{GM}{r}}\\qquad T=2\\pi\\sqrt{\\dfrac{r^3}{GM}}',
'k|The satellite’s own mass cancels. The orbital speed depends only on the central mass and the orbital radius $r$ (from the centre). Higher orbits are **slower** and take longer.',
'x|ISS orbit|The ISS orbits at an altitude of 400 km. Find its speed and period.|$r=6.38\\times10^6+4.0\\times10^5=6.78\\times10^6$ m.;;$v=\\sqrt{GM/r}=\\sqrt{\\dfrac{6.67\\times10^{-11}\\times5.98\\times10^{24}}{6.78\\times10^6}}=7.67\\times10^3$ m/s.;;$T=2\\pi r/v=5.55\\times10^3$ s, about 92 minutes.',
'x|Geostationary orbit|Find the radius of an orbit with a period of 24 h.|$T=86400$ s. From $T^2=\\dfrac{4\\pi^2r^3}{GM}$: $r^3=\\dfrac{GMT^2}{4\\pi^2}$.;;$r=4.22\\times10^7$ m, an altitude of about 3.6×10⁴ km.',
'x|Mass from a moon|A moon orbits a planet at $r=4.2\\times10^8$ m with period $1.5\\times10^5$ s. Find the planet’s mass.|$M=\\dfrac{4\\pi^2r^3}{GT^2}=\\dfrac{4\\pi^2(4.2\\times10^8)^3}{6.67\\times10^{-11}(1.5\\times10^5)^2}$.;;$M=1.9\\times10^{27}$ kg, roughly Jupiter’s mass.',
'w|Speeding up a satellite does not make it go faster in a higher orbit. Adding energy raises it to a higher orbit where the equilibrium speed is lower.',
'c|Why do geostationary satellites stay above one spot?|Their period equals Earth’s rotation period and they orbit above the equator in the same direction.']);
}
