/* ===================== LESSONS: Unit 3 (Ch 7-8), own words ===================== */
{const L=(ch,n,t,sum,sk,b)=>LES.phy.push({id:`p${ch}_${n}`,ch,n,t,sum,sk,b});
/* ---- Chapter 7 Electric charges and fields ---- */
L(6,1,'Electric charge and the electrical structure of matter','Two kinds of charge, conservation and quantisation, conductors and insulators.',['e_charge','e_cons_c'],[
'p|Matter is made of atoms, and atoms contain positive protons, negative electrons and neutral neutrons. Everyday objects are neutral because they hold equal numbers of protons and electrons. An object becomes **charged** when it gains or loses electrons. Protons stay put in the nucleus.',
'l|Like charges repel; unlike charges attract.;;**Conductors** (metals) let electrons move freely. **Insulators** (plastic, glass, rubber) hold their electrons in place.;;Charge is **conserved**: it moves from one object to another but the total never changes.;;Charge is **quantised**: it comes in whole multiples of the elementary charge $e=1.60\\times10^{-19}$ C.',
'f|q=ne\\qquad e=1.60\\times10^{-19}\\ \\text{C}\\qquad [\\text{coulomb, C}]',
'x|Counting electrons|A rod has a net charge of $-3.2\\times10^{-8}$ C. How many excess electrons does it carry?|$n=\\dfrac{q}{e}=\\dfrac{3.2\\times10^{-8}}{1.60\\times10^{-19}}$.;;$n=2.0\\times10^{11}$ electrons. That sounds enormous but is a very small charge: one coulomb is $6.25\\times10^{18}$ electrons.',
'x|Sharing charge|Two identical metal spheres carry $+6\\ \\mu$C and $-2\\ \\mu$C. They touch and are separated. Find the charge on each.|The total charge is conserved: $+6+(-2)=+4\\ \\mu$C.;;Identical spheres share equally, so each has $+2\\ \\mu$C.',
'h|Charging methods',
'l|**Friction:** rubbing transfers electrons from one material to the other.;;**Conduction:** touching a charged object to a neutral conductor shares charge, leaving both with the same sign.;;**Induction:** a charged rod brought near (not touching) a conductor pushes mobile charge to the far side; grounding the far side lets that charge escape; removing the rod leaves the conductor with the **opposite** sign.',
'w|A charged object attracts a neutral one because the neutral object’s charges shift slightly (polarization). The force is weaker than between two charged objects, and attraction alone does not prove an object is charged. Only **repulsion** confirms a charge of the same sign.',
'c|A neutral metal sphere is brought near a negatively charged rod. Which side of the sphere becomes positive?|The side nearest the rod: electrons are repelled to the far side, leaving the near side with a deficit of electrons.',
'c|Why is the micro-coulomb (μC) a convenient unit?|One coulomb is a huge charge. Typical static-electricity charges are on the order of nano- to microcoulombs.']);

L(6,2,'Electric forces: Coulomb’s law','The inverse-square force between point charges.',['e_coul'],[
'p|Charles Coulomb measured the force between small charged spheres with a delicate torsion balance and found it follows the same pattern as gravity.',
'f|F=\\dfrac{kq_1q_2}{r^2}\\qquad k=8.99\\times10^{9}\\ \\text{N·m}^2/\\text{C}^2',
'k|The force is proportional to each charge and inversely proportional to the **square of the separation**. It acts along the line joining the charges. Use the magnitudes of the charges in the formula and decide attraction or repulsion from the signs.',
'x|Two charges|Find the force between $+2.0\\ \\mu$C and $+3.0\\ \\mu$C charges 0.20 m apart.|$F=\\dfrac{(8.99\\times10^9)(2.0\\times10^{-6})(3.0\\times10^{-6})}{(0.20)^2}$.;;$F=1.35$ N, repulsive.',
'x|Charge at a corner|A $+1.0\\ \\mu$C charge has a $+2.0\\ \\mu$C charge 0.10 m east of it and a $+3.0\\ \\mu$C charge 0.20 m north of it. Find the net force on the $1.0\\ \\mu$C charge.|From the east charge (pushes west): $F_1=\\dfrac{8.99\\times10^9(1.0\\times10^{-6})(2.0\\times10^{-6})}{0.10^2}=1.80$ N.;;From the north charge (pushes south): $F_2=\\dfrac{8.99\\times10^9(1.0\\times10^{-6})(3.0\\times10^{-6})}{0.20^2}=0.674$ N.;;Perpendicular forces: $F=\\sqrt{1.80^2+0.674^2}=1.92$ N at $\\tan^{-1}(0.674/1.80)=20.5^\\circ$ south of west.',
'w|With three or more charges, find each pairwise force separately as a vector and add components. Do not add magnitudes unless the forces are along one line, and then watch the signs.',
'c|How does the electric force between a proton and an electron compare with their gravitational attraction?|The electric force is roughly $10^{39}$ times stronger. Gravity only dominates at large scales because matter is overall neutral.',
'c|The distance between two charges triples. What happens to the force?|It becomes one ninth as large.']);

L(6,3,'Electric fields','The field as force per unit charge.',['e_field'],[
'p|Instead of thinking of charges pulling on each other across empty space, we say every charge sets up an **electric field** in the space around it, and that field acts on any other charge placed in it.',
'f|\\vec E=\\dfrac{\\vec F}{q}\\qquad E=\\dfrac{kQ}{r^2}\\ (\\text{point charge})\\qquad [\\text{N/C}]',
'k|The field direction is the direction of the force on a **positive** test charge: away from positive sources, toward negative ones. Field lines show this, and they crowd together where the field is strong. Fields add as vectors.',
'x|Field of a point charge|Find the field 0.50 m from a $+5.0\\ \\mu$C charge.|$E=\\dfrac{kQ}{r^2}=\\dfrac{8.99\\times10^9(5.0\\times10^{-6})}{0.50^2}=1.8\\times10^5$ N/C directed away from the charge.',
'x|Between opposite charges|A $+3.0\\ \\mu$C and a $-3.0\\ \\mu$C charge are 0.60 m apart. Find the field at the midpoint.|Each is 0.30 m away: $E=\\dfrac{8.99\\times10^9(3.0\\times10^{-6})}{0.30^2}=3.0\\times10^5$ N/C.;;Both fields point toward the negative charge, so they add: $6.0\\times10^5$ N/C toward the negative charge.',
'x|A null point|Charges $+1.0\\ \\mu$C and $+4.0\\ \\mu$C are 0.60 m apart. Where is the field zero?|It must be between them (fields oppose there), closer to the smaller charge.;;$\\dfrac{kq_1}{x^2}=\\dfrac{kq_2}{(0.60-x)^2}\\Rightarrow\\dfrac{x}{0.60-x}=\\sqrt{\\dfrac{1}{4}}=\\dfrac12$.;;$x=0.20$ m from the $1.0\\ \\mu$C charge.',
'w|The field at a point does not depend on the test charge placed there. A force exists only if a charge is present; the field exists everywhere regardless.',
'c|Inside a hollow charged conductor, what is the field?|Zero. Free charges move to the outer surface and cancel the field inside, which is why a car body or a metal cage shields you from lightning.']);

L(6,4,'Electric potential','Energy per charge, potential difference, and parallel plates.',['e_pot'],[
'p|Moving a charge in an electric field takes work, just like lifting a mass in gravity. **Electric potential difference** (voltage) is the work per unit charge.',
'f|\\Delta V=\\dfrac{\\Delta E}{q}\\qquad V=\\dfrac{kQ}{r}\\qquad E=\\dfrac{\\Delta V}{d}\\ (\\text{uniform field})\\qquad [\\text{volt, V}=\\text{J/C}]',
'k|A charge $q$ moved through a potential difference $\\Delta V$ gains (or loses) energy $q\\Delta V$. One **electron-volt** is the energy of one electron accelerated through 1 V: $1\\ \\text{eV}=1.60\\times10^{-19}$ J.',
'x|Potential of a point charge|Find the potential 0.30 m from a $+2.0\\ \\mu$C charge.|$V=\\dfrac{kQ}{r}=\\dfrac{8.99\\times10^9(2.0\\times10^{-6})}{0.30}=6.0\\times10^4$ V.',
'x|Parallel plates|Plates 2.0 cm apart have a potential difference of 150 V. Find the field and the force on a 5.0 nC charge.|$E=\\dfrac{\\Delta V}{d}=\\dfrac{150}{0.020}=7500$ V/m (= N/C).;;$F=qE=(5.0\\times10^{-9})(7500)=3.8\\times10^{-5}$ N.',
'x|Accelerating an electron|An electron starts at rest and is accelerated through 500 V. Find its speed.|$q\\Delta V=\\tfrac12mv^2$.;;$v=\\sqrt{\\dfrac{2(1.60\\times10^{-19})(500)}{9.11\\times10^{-31}}}=1.3\\times10^7$ m/s.;;Its kinetic energy is simply 500 eV.',
'w|Potential (V, J/C) and potential **energy** (J) are different. Potential energy is $qV$ and depends on the charge; potential does not. A negative charge gains potential energy moving to lower potential.',
'c|Why is a bird safe on a high-voltage wire?|Both feet are at nearly the same potential, so there is almost no potential difference across its body and no current through it.']);

L(6,5,'The Millikan experiment','Balancing forces on oil drops: the charge is quantised.',['e_mil'],[
'p|In 1909 Robert Millikan sprayed tiny oil drops between two horizontal plates. Some picked up a few excess electrons. By adjusting the voltage he could make a charged drop hang still, and from the balance of forces he could calculate its charge.',
'f|qE=mg\\ \\Rightarrow\\ q=\\dfrac{mg}{E}=\\dfrac{mgd}{V}',
'p|The upward electric force on the drop equals its weight. Repeating this for many drops he found every charge was a whole-number multiple of one smallest value, about $1.6\\times10^{-19}$ C. This showed that electric charge is quantised, and gave the first accurate value of $e$.',
'x|Suspended drop|An oil drop of mass $3.2\\times10^{-15}$ kg is held still in a field of $9.8\\times10^{4}$ N/C. Find its charge and the number of excess electrons.|$q=\\dfrac{mg}{E}=\\dfrac{3.2\\times10^{-15}(9.8)}{9.8\\times10^{4}}=3.2\\times10^{-19}$ C.;;$n=\\dfrac{q}{e}=\\dfrac{3.2\\times10^{-19}}{1.60\\times10^{-19}}=2$ electrons.',
'x|From plate voltage|A drop of mass $4.8\\times10^{-15}$ kg hangs between plates 1.0 cm apart at 1470 V. Find its charge.|$q=\\dfrac{mgd}{V}=\\dfrac{4.8\\times10^{-15}(9.8)(0.010)}{1470}=3.2\\times10^{-19}$ C, two electrons.',
'k|The method relies on balancing: electric force up, gravity down. If the drop moves, use $F_{net}=qE-mg$ and Newton’s second law. Millikan’s actual analysis also included air resistance on falling drops.',
'w|Because the data are measurements, the calculated charges are never exactly whole multiples of $e$. You find the **smallest common difference** between charges, which equals $e$.',
'c|Why did Millikan’s result matter?|It showed charge comes in discrete units and gave a precise value of the electron’s charge, which with $q/m$ measurements gave the electron’s mass.']);

L(6,6,'The motion of charged particles in electric fields','Acceleration and deflection: projectile motion with electric forces.',['e_move'],[
'p|A charged particle in a uniform electric field feels a constant force, so it has constant acceleration. All the kinematics from Chapter 1 applies.',
'f|a=\\dfrac{qE}{m}\\qquad y=\\tfrac12at^2\\qquad t=\\dfrac{L}{v_0}',
'k|Gravity is usually negligible for an electron or proton: $qE$ is far larger than $mg$. Treat the field as the only force.',
'x|Acceleration|Find the acceleration of an electron in a field of 1000 N/C.|$a=\\dfrac{qE}{m}=\\dfrac{(1.60\\times10^{-19})(1000)}{9.11\\times10^{-31}}=1.76\\times10^{14}$ m/s², opposite to the field (negative charge).',
'x|Deflection between plates|An electron enters horizontal plates 5.0 cm long at $3.0\\times10^6$ m/s. The vertical field is 500 N/C. How far is it deflected as it leaves?|Horizontal motion is steady: $t=\\dfrac{L}{v_0}=\\dfrac{0.050}{3.0\\times10^6}=1.67\\times10^{-8}$ s.;;Vertical acceleration: $a=\\dfrac{eE}{m}=8.8\\times10^{13}$ m/s².;;$y=\\tfrac12at^2=\\tfrac12(8.8\\times10^{13})(1.67\\times10^{-8})^2=1.2\\times10^{-2}$ m.',
'p|This is the same idea as a horizontally launched projectile, with a constant sideways push instead of gravity. It is how cathode-ray tubes and oscilloscopes steered electron beams.',
'w|An electron accelerates opposite to the field, a proton along it. A proton’s acceleration is about 1800 times smaller than an electron’s in the same field because of its mass.',
'c|If the plate voltage is doubled, what happens to the deflection?|It doubles ($y\\propto E\\propto V$).']);

/* ---- Chapter 8 Magnetic fields and electromagnetism ---- */
L(7,1,'Natural magnetism and electromagnetism','Poles, field lines, and magnetic fields made by currents.',['b_cons_c'],[
'p|Magnets have two poles, north and south. Like poles repel, unlike poles attract, and cutting a magnet in half gives two smaller magnets, never an isolated pole. Magnetism comes from moving electric charge: electrons moving in atoms, and in many materials the atomic magnets line up.',
'p|A magnetic field is represented by field lines that leave a north pole and enter a south pole, and run from south to north **inside** the magnet. A compass needle lines up along the field: its north end points along the field direction. Earth acts like a giant bar magnet; its geographic north has a magnetic **south** pole, which is why compasses point north.',
'h|Currents make magnetic fields',
'p|In 1820 Hans Christian Ørsted noticed a compass needle twitch near a wire carrying current. Moving charges create magnetic fields.',
'l|**Straight wire:** field lines form circles around the wire. Right-hand rule: thumb along the conventional current, fingers curl in the direction of the field.;;**Coil or solenoid:** the field inside is strong and nearly uniform. Right-hand rule: fingers curl with the current, thumb points toward the north end.;;Reversing the current reverses the field. More current or more turns gives a stronger field.',
'k|An **electromagnet** is a coil wrapped on an iron core. The iron concentrates the field. Unlike a permanent magnet it can be switched on and off and its strength controlled.',
'w|Conventional current flows from the positive terminal through the circuit to the negative. Electrons actually move the opposite way. All right-hand rules in this unit use **conventional current** (or the motion of a positive charge).',
'c|Two bar magnets are stuck with N facing N. What happens if you cut one in half?|You get two magnets, each with its own north and south pole. Magnetic monopoles have never been found.',
'c|Why does a compass work?|The needle is a small magnet that aligns with Earth’s magnetic field, which runs roughly from geographic south to north.']);

L(7,2,'Magnetic force on moving charges','F = qvB, circular paths, velocity selectors and mass spectrometers.',['b_charge','b_select'],[
'p|A magnetic field pushes sideways on a moving charge. The force depends on the charge, its speed, the field strength and the angle between velocity and field.',
'f|F=qvB\\sin\\theta\\qquad [B\\text{ in tesla, T}]',
'k|The force is **perpendicular to both** the velocity and the field (right-hand rule: fingers along $\\vec v$, curl toward $\\vec B$, thumb gives the force for a positive charge; reverse for a negative charge). Since the force is perpendicular to the motion it does **no work** and cannot change the speed, only the direction.',
'x|Proton in a field|A proton moves at $2.0\\times10^6$ m/s perpendicular to a 0.50 T field. Find the force.|$F=qvB=(1.60\\times10^{-19})(2.0\\times10^6)(0.50)=1.6\\times10^{-13}$ N.',
'h|Circular motion',
'p|When the velocity is perpendicular to a uniform field, the magnetic force is a constant-size centripetal force and the particle moves in a circle.',
'f|qvB=\\dfrac{mv^2}{r}\\ \\Rightarrow\\ r=\\dfrac{mv}{qB}\\qquad T=\\dfrac{2\\pi m}{qB}',
'x|Radius and period|For the same proton, find the radius and period.|$r=\\dfrac{mv}{qB}=\\dfrac{(1.67\\times10^{-27})(2.0\\times10^6)}{(1.60\\times10^{-19})(0.50)}=4.2\\times10^{-2}$ m.;;$T=\\dfrac{2\\pi m}{qB}=1.3\\times10^{-7}$ s, independent of speed.',
'h|Two applications',
'x|Velocity selector|Crossed fields: $E=2.0\\times10^4$ V/m and $B=0.10$ T. Which speed passes straight through?|Straight path needs $qE=qvB$.;;$v=\\dfrac{E}{B}=\\dfrac{2.0\\times10^4}{0.10}=2.0\\times10^5$ m/s, for any charge or mass.',
'x|Mass spectrometer|Singly charged ions of mass $2.0\\times10^{-26}$ kg at $1.0\\times10^5$ m/s enter a 0.40 T field. Find the radius.|$r=\\dfrac{mv}{qB}=\\dfrac{(2.0\\times10^{-26})(1.0\\times10^5)}{(1.60\\times10^{-19})(0.40)}=3.1\\times10^{-2}$ m.;;Heavier ions curve in larger circles, so measuring the radius reveals the mass.',
'w|If the velocity has a component **along** the field, that component is unchanged and the path becomes a helix. Use only the perpendicular component of $v$ for $F=qvB\\sin\\theta$ and for the circle.',
'c|Can a magnetic field speed up a charged particle?|No. The force is always perpendicular to the velocity, so it does no work. Electric fields do the accelerating; magnetic fields steer.']);

L(7,3,'Magnetic force on a conductor','F = BIL sinθ and forces between parallel currents.',['b_wire'],[
'p|A current is a stream of moving charges, so a wire carrying current in a magnetic field feels the sum of the forces on those charges.',
'f|F=BIL\\sin\\theta',
'p|$L$ is the length of wire in the field and $\\theta$ the angle between the wire (current direction) and the field. The direction follows the right-hand rule: fingers along the current, curl toward $\\vec B$, thumb gives the force.',
'x|A wire in a field|A 0.50 m wire carries 10 A perpendicular to a 0.20 T field. Find the force.|$F=BIL=(0.20)(10)(0.50)=1.0$ N.;;At 30° to the field the force falls to $F=BIL\\sin30^\\circ=0.50$ N.',
'x|Floating wire|A 0.20 m horizontal wire of mass 0.010 kg carries 5.0 A. What perpendicular field makes it hover?|$BIL=mg$.;;$B=\\dfrac{mg}{IL}=\\dfrac{0.010(9.8)}{(5.0)(0.20)}=0.098$ T.',
'h|Parallel wires',
'p|Each wire is in the magnetic field of the other, so two current-carrying wires exert forces on each other.',
'f|\\dfrac{F}{L}=\\dfrac{\\mu_0I_1I_2}{2\\pi d}\\qquad \\mu_0=4\\pi\\times10^{-7}\\ \\text{T·m/A}',
'x|Force per metre|Two parallel wires 0.10 m apart carry 10 A and 20 A in the same direction. Find the force per metre.|$\\dfrac FL=\\dfrac{(4\\pi\\times10^{-7})(10)(20)}{2\\pi(0.10)}=4.0\\times10^{-4}$ N/m.;;Parallel currents **attract**; opposite currents repel.',
'k|This is how the ampere is defined: it is the current that gives a force of $2\\times10^{-7}$ N per metre between two long parallel wires 1 m apart.',
'c|A wire runs parallel to the field. What force does it feel?|Zero, since $\\sin0^\\circ=0$.',
'c|How does an electric motor use this force?|A current loop in a field has forces in opposite directions on opposite sides, creating a torque; a commutator reverses the current each half turn to keep it spinning.']);

L(7,4,'Ampère’s law: fields made by currents','Quantifying fields around wires, coils and solenoids.',['b_ampere'],[
'p|Ørsted showed currents make fields. Ampère’s law gives the strength of the field. For common shapes it leads to simple formulas.',
'f|B=\\dfrac{\\mu_0I}{2\\pi r}\\ (\\text{long straight wire})\\qquad B=\\mu_0nI=\\mu_0\\dfrac{N}{L}I\\ (\\text{solenoid})\\qquad B=\\dfrac{\\mu_0NI}{2R}\\ (\\text{coil centre})',
'x|Straight wire|Find the field 0.10 m from a long wire carrying 20 A.|$B=\\dfrac{\\mu_0I}{2\\pi r}=\\dfrac{(4\\pi\\times10^{-7})(20)}{2\\pi(0.10)}=4.0\\times10^{-5}$ T, about the size of Earth’s field.',
'x|Solenoid|A solenoid has 800 turns over 0.40 m and carries 2.0 A. Find the field inside.|$n=\\dfrac{800}{0.40}=2000$ turns per metre.;;$B=\\mu_0nI=(4\\pi\\times10^{-7})(2000)(2.0)=5.0\\times10^{-3}$ T.',
'x|Flat coil|A coil with 50 turns of radius 0.10 m carries 2.0 A. Find the field at its centre.|$B=\\dfrac{\\mu_0NI}{2R}=\\dfrac{(4\\pi\\times10^{-7})(50)(2.0)}{2(0.10)}=6.3\\times10^{-4}$ T.',
'k|Fields from several currents add as **vectors**. Between two wires carrying opposite currents the fields point the same way and add; between wires carrying the same current they point opposite ways and partly cancel.',
'w|Use turns **per metre** $n=N/L$ for a solenoid, and convert centimetres to metres. The field of a solenoid does not depend on its diameter.',
'c|You double the current in a solenoid and double its length without adding turns. What happens to B inside?|$n$ halves and $I$ doubles, so $B$ is unchanged.']);

L(7,5,'Electromagnetic induction','Faraday’s law, Lenz’s law, motional emf and transformers.',['b_induct'],[
'p|If currents create magnetic fields, can magnetic fields create currents? Michael Faraday found that they can, but only when the field **changes**. A steady field through a loop induces nothing.',
'f|\\Phi=BA\\cos\\theta\\ [\\text{weber, Wb}]\\qquad \\varepsilon=-N\\dfrac{\\Delta\\Phi}{\\Delta t}',
'k|**Faraday’s law:** the induced emf equals the rate of change of magnetic flux linkage. **Lenz’s law** (the minus sign): the induced current flows in the direction that opposes the change in flux that caused it. This follows from conservation of energy.',
'x|Changing field|A 100-turn coil of area 0.020 m² faces a field that rises from 0 to 0.50 T in 0.25 s. Find the induced emf.|$\\Delta\\Phi=A\\Delta B=0.020(0.50)=0.010$ Wb.;;$\\varepsilon=N\\dfrac{\\Delta\\Phi}{\\Delta t}=100\\times\\dfrac{0.010}{0.25}=4.0$ V.',
'x|Sliding rod|A 0.50 m rod slides at 3.0 m/s perpendicular to a 0.40 T field along rails connected through a 2.0 Ω resistor. Find the emf and current.|$\\varepsilon=BLv=(0.40)(0.50)(3.0)=0.60$ V.;;$I=\\varepsilon/R=0.60/2.0=0.30$ A.',
'x|Transformer|A transformer has 100 primary turns and 500 secondary turns. The primary has 120 V and 2.0 A. Find the secondary voltage and current (ideal).|$V_s=V_p\\dfrac{N_s}{N_p}=120\\times5=600$ V.;;Power in equals power out: $I_s=\\dfrac{V_pI_p}{V_s}=\\dfrac{120(2.0)}{600}=0.40$ A.',
'p|Transformers only work with a changing (AC) current, since the changing current makes the changing flux in the core. Power lines use high voltage and low current to reduce $I^2R$ heating losses, then transformers step the voltage down near homes.',
'w|The induced emf depends on the **rate of change** of flux, not on the flux itself. A large steady field gives zero emf; a small rapidly changing field can give a large one. Flux changes when $B$, $A$ or $\\theta$ changes.',
'c|A magnet is pushed north-pole first toward a coil. Which way does the induced field point?|It opposes the approach, so the coil’s near face becomes a north pole and repels the magnet.',
'c|Why is the primary current of a real transformer slightly greater than the ideal value?|Real transformers lose some energy to resistance in the coils and eddy currents in the core, so efficiency is below 100%.']);
}
