/* ===================== LESSONS: Unit 4 (Ch 9-11), own words ===================== */
{const L=(ch,n,t,sum,sk,b)=>LES.phy.push({id:`p${ch}_${n}`,ch,n,t,sum,sk,b});
/* ---- Chapter 9 Waves and light ---- */
L(8,1,'Waves in two dimensions','Wave fronts, reflection and refraction in a ripple tank.',['wv_basic','wv_cons_c'],[
'p|A ripple tank shows waves spreading across a surface. A **wave front** joins all points that are in the same part of the cycle (all crests, for instance). A **ray** is a line drawn perpendicular to the wave fronts, showing the direction of travel.',
'f|v=f\\lambda\\qquad T=\\dfrac{1}{f}',
'k|The **source** sets the frequency. When a wave moves into a new medium (for example from deep to shallow water) the frequency does not change, but the speed and wavelength do, both by the same factor.',
'x|Ripple tank|A vibrator makes 5.0 waves per second and the wavelength is 0.020 m. Find the speed.|$v=f\\lambda=5.0\\times0.020=0.10$ m/s.',
'h|Reflection and refraction',
'l|**Reflection:** the angle of incidence equals the angle of reflection, both measured from the normal.;;**Refraction:** a change of speed at a boundary bends the wave. Slower in the new medium means bending toward the normal.',
'f|\\dfrac{\\sin\\theta_1}{\\sin\\theta_2}=\\dfrac{v_1}{v_2}=\\dfrac{\\lambda_1}{\\lambda_2}',
'x|Deep to shallow|Water waves of wavelength 0.040 m in deep water hit a boundary at 40°. In shallow water the wavelength is 0.025 m. Find the angle of refraction.|$\\sin\\theta_2=\\sin\\theta_1\\dfrac{\\lambda_2}{\\lambda_1}=\\sin40^\\circ\\times\\dfrac{0.025}{0.040}=0.402$.;;$\\theta_2=23.7^\\circ$, bending toward the normal because the waves slowed down.',
'w|Do not say frequency changes at a boundary. It is the **wavelength and speed** that change. Also measure angles from the **normal**, not from the surface.',
'c|Wavelength gets shorter in the shallow region. What happened to the speed?|It decreased by the same factor as the wavelength, because $v=f\\lambda$ with $f$ fixed.']);

L(8,2,'Diffraction of water waves','Waves bend around obstacles and spread through gaps.',['wv_cons_c'],[
'p|**Diffraction** is the spreading of a wave when it passes through an opening or around an edge. It is a defining property of waves.',
'k|Diffraction is strongest when the opening width is **about the same as the wavelength** or smaller. A gap much wider than the wavelength lets the wave through almost unchanged, with only slight bending at the edges. A very narrow gap acts like a new point source producing nearly circular waves.',
'x|Comparing gaps|Waves of wavelength 2.0 cm pass through gaps of 20 cm and 2.0 cm. Describe the difference.|The 20 cm gap is ten times the wavelength: the waves mostly continue straight with small bending at the edges.;;The 2.0 cm gap equals the wavelength: the waves spread out in nearly semicircular fronts on the far side.',
'p|The wavelength does **not** change during diffraction, because the medium stays the same. Longer wavelengths diffract more through a given opening, which is why you hear a person around a corner (sound wavelengths of metres) long before you see them (light wavelengths of less than a micrometre).',
'w|A wave diffracts even through a wide gap, but the effect is only obvious when the gap is comparable to $\\lambda$.',
'c|Why can you hear around a corner but not see around it?|Sound waves have wavelengths comparable to doorways and diffract strongly. Light has a tiny wavelength, so its diffraction around everyday openings is negligible.']);

L(8,3,'Interference of waves in two dimensions','Nodal and antinodal lines from two point sources.',['wv_interf'],[
'p|Two identical point sources dipping in step produce overlapping circular waves. Where crests meet crests the water oscillates strongly; where crests meet troughs it stays flat.',
'l|**Antinodal lines:** constructive interference, path difference $\\Delta s=m\\lambda$ ($m=0,1,2,\\dots$).;;**Nodal lines:** destructive interference, $\\Delta s=(m-\\tfrac12)\\lambda$ ($m=1,2,\\dots$).',
'k|The path difference is $|S_1P-S_2P|$. The central line ($m=0$) is an antinodal line, the perpendicular bisector of the line joining the sources, where the path difference is zero.',
'x|Is it a node?|A point P is 0.80 m from one source and 0.95 m from the other. The wavelength is 0.050 m. Antinode or node?|$\\Delta s=0.95-0.80=0.15$ m.;;$\\Delta s/\\lambda=3.0$, a whole number, so P is on an **antinodal** line.',
'x|Angle of a nodal line|Sources 0.25 m apart produce waves with $\\lambda=0.050$ m. Find the angle of the first nodal line far away.|$d\\sin\\theta=(m-\\tfrac12)\\lambda$ with $m=1$.;;$\\sin\\theta=\\dfrac{0.5(0.050)}{0.25}=0.10$, so $\\theta=5.7^\\circ$.',
'x|How many lines?|Sources 0.28 m apart, $\\lambda=0.050$ m. How many antinodal lines?|$d/\\lambda=5.6$, so $m=0,\\pm1,\\dots,\\pm5$.;;Total $2(5)+1=11$ antinodal lines.',
'w|Moving the sources closer together or using longer waves gives **fewer, wider-spaced** lines. If $d<\\lambda$ only the central antinodal line exists.',
'c|What if the two sources were exactly out of phase?|The conditions swap: path differences of whole wavelengths give nodes, and half-wavelength differences give antinodes. The central line would become nodal.']);

L(8,4,'Light: wave or particle?','The historical debate and what each model explains.',['wv_basic','wv_cons_c'],[
'p|In the 1600s Newton described light as a stream of tiny **corpuscles** (particles). His contemporary Huygens argued that light was a **wave**. Each model could explain reflection, and each could explain refraction, but they predicted opposite things about the speed of light in glass or water: the particle model needed light to speed up; the wave model needed it to slow down.',
'l|1801: Thomas Young showed light interference with a double slit, which only waves could explain.;;1850: Foucault measured the speed of light in water and found it slower than in air, which agreed with the wave model.;;1860s: Maxwell showed light is an electromagnetic wave.;;1900s: the photoelectric effect (Chapter 12) revealed that light also behaves like particles (photons).',
'f|n=\\dfrac{c}{v}=\\dfrac{\\lambda_0}{\\lambda}\\qquad n_1\\sin\\theta_1=n_2\\sin\\theta_2',
'x|Light entering glass|Light of wavelength 600 nm in air enters glass with $n=1.5$ at 30°. Find the refraction angle, the speed and the wavelength in glass.|$\\sin\\theta_2=\\dfrac{\\sin30^\\circ}{1.5}=0.333$, so $\\theta_2=19.5^\\circ$.;;$v=\\dfrac{c}{n}=\\dfrac{3.00\\times10^8}{1.5}=2.0\\times10^8$ m/s.;;$\\lambda=\\dfrac{600}{1.5}=400$ nm. The frequency stays the same.',
'k|Modern physics keeps both pictures. Light shows wave properties (interference, diffraction, polarization) in some experiments and particle properties (photoelectric effect, Compton scattering) in others. Which one you see depends on the experiment.',
'c|Why did the speed of light in water settle the debate in 1850?|The two models predicted opposite results. Light is slower in water, which matches the wave model.',
'c|Does the frequency of light change when it enters glass?|No. The frequency is fixed by the source. The speed and the wavelength both decrease by a factor $n$.']);

L(8,5,'Wave interference: Young’s double-slit experiment','Fringes and the measurement of wavelength.',['wv_young'],[
'p|In 1801 Thomas Young passed light through two narrow slits and saw a pattern of alternating bright and dark fringes on a screen. Each slit acts as a source that spreads by diffraction, and the two overlapping waves interfere.',
'f|\\Delta x=\\dfrac{\\lambda L}{d}\\qquad y_n=\\dfrac{n\\lambda L}{d}\\qquad d\\sin\\theta=n\\lambda',
'k|Here $d$ is the slit separation, $L$ the distance to the screen and $\\Delta x$ the spacing between adjacent bright fringes. These formulas apply when $L\\gg d$ so that the angles are small.',
'x|Fringe spacing|Light of wavelength 550 nm falls on slits 0.20 mm apart. The screen is 2.0 m away. Find the fringe spacing.|$\\Delta x=\\dfrac{(550\\times10^{-9})(2.0)}{0.20\\times10^{-3}}=5.5\\times10^{-3}$ m, or 5.5 mm.',
'x|Finding the wavelength|Slits 0.30 mm apart, screen 1.50 m away, fringe spacing 2.8 mm. Find $\\lambda$.|$\\lambda=\\dfrac{\\Delta x\\,d}{L}=\\dfrac{(2.8\\times10^{-3})(0.30\\times10^{-3})}{1.50}=5.6\\times10^{-7}$ m = 560 nm (green).',
'w|Convert every length to metres before substituting, and remember that the formula for $\\Delta x$ gives the spacing between **neighbouring** fringes. The $n$th bright fringe is at $n\\Delta x$ from the centre.',
'c|What happens to the fringe pattern if the slits are moved closer together?|The fringe spacing increases ($\\Delta x\\propto1/d$).',
'c|What happens if the experiment is done under water?|The wavelength decreases ($\\lambda=\\lambda_0/n$), so the fringes move closer together.']);

L(8,6,'Colour and wavelength','The visible spectrum, dispersion, and white-light interference.',['wv_em'],[
'p|Visible light is a narrow band of the electromagnetic spectrum, from about 400 nm (violet) to 700 nm (red). Each wavelength corresponds to a colour, and the frequency is related to the wavelength by $c=f\\lambda$.',
'f|c=f\\lambda\\qquad c=3.00\\times10^{8}\\ \\text{m/s}',
'x|Frequency of orange light|Find the frequency of light of wavelength 600 nm in air.|$f=\\dfrac{c}{\\lambda}=\\dfrac{3.00\\times10^8}{600\\times10^{-9}}=5.0\\times10^{14}$ Hz.',
'p|A prism separates white light into colours (**dispersion**) because the refractive index of glass is slightly larger for violet than for red, so violet bends more. In interference experiments, different wavelengths give different fringe spacings, so white light produces coloured fringes with red on the outside edge of each pattern.',
'x|White light fringes|Slits are 0.25 mm apart and the screen is 2.0 m away. Find the separation of the first-order red (700 nm) and violet (400 nm) fringes.|$y=\\dfrac{\\lambda L}{d}$: red $=\\dfrac{700\\times10^{-9}(2.0)}{2.5\\times10^{-4}}=5.6$ mm; violet $=3.2$ mm.;;Separation $=2.4$ mm, so the first-order bright fringe is a short spectrum.',
'k|The colour of an object depends on what wavelengths it reflects. A filter or pigment removes (absorbs) other wavelengths. Mixing coloured **lights** adds wavelengths (red + green = yellow); mixing pigments **subtracts** them.',
'w|The colour you see depends on frequency, not wavelength. When light enters glass its wavelength shrinks but the colour remains the same, because the frequency is unchanged.',
'c|Why does the first-order red fringe lie farther from the centre than violet?|Fringe position is proportional to wavelength, and red has the longest visible wavelength.']);

/* ---- Chapter 10 Wave effects of light ---- */
L(9,1,'Polarization of light','Transverse waves and Malus’s law.',['wv_polar','wv_cons2_c'],[
'p|Light waves are **transverse**: the electric field oscillates perpendicular to the direction of travel. In ordinary (unpolarized) light the oscillation direction varies randomly. A **polarizing filter** allows only the component along its transmission axis to pass.',
'f|I=I_0\\cos^2\\theta\\qquad I=\\tfrac12I_0\\ \\text{(unpolarized light through the first filter)}',
'x|Single analyzer|Polarized light of intensity 80 W/m² meets a filter at 30° to its polarization. Find the transmitted intensity.|$I=I_0\\cos^2\\theta=80\\cos^230^\\circ=60$ W/m².',
'x|Three filters|Unpolarized light of 100 W/m² passes through filters at 0°, 45° and 90°. Find the final intensity.|After the first: $50$ W/m².;;After the second: $50\\cos^245^\\circ=25$ W/m².;;After the third (45° again): $25\\cos^245^\\circ=12.5$ W/m².;;Without the middle filter the crossed pair would block all light. Inserting it lets some through.',
'p|Light can also be polarized by **reflection** (reflected glare is partly polarized horizontally, which is why polarizing sunglasses cut it), by **scattering** in the atmosphere, and by **selective absorption** in materials like Polaroid film.',
'w|Sound waves are longitudinal and cannot be polarized. Polarization is direct evidence that light is a transverse wave. And Malus’s law uses the angle between the **light’s polarization** and the **filter axis**, not the angle to the normal.',
'c|Two filters have crossed axes. What happens when a third is slipped between them at 45°?|Light now gets through: each filter rotates the polarization, so a fraction passes each time.']);

L(9,2,'Diffraction of light through a single slit','Minima and the width of the central maximum.',['wv_slit'],[
'p|Light passing through one narrow slit spreads and forms a pattern with a very wide, bright **central maximum** and fainter maxima on either side. The dark fringes occur where light from different parts of the slit cancels.',
'f|a\\sin\\theta=m\\lambda\\qquad (m=1,2,3,\\dots)',
'k|This formula gives the **dark** fringes. The central maximum lies between the two $m=1$ minima, so it is about twice as wide as the other maxima. A narrower slit (smaller $a$) gives a **wider** pattern.',
'x|First minimum|Light of 600 nm passes through a slit 0.050 mm wide. Find the angle to the first dark fringe and the width of the central maximum on a screen 2.0 m away.|$\\sin\\theta=\\dfrac{\\lambda}{a}=\\dfrac{600\\times10^{-9}}{5.0\\times10^{-5}}=0.012$, so $\\theta=0.69^\\circ$.;;Half-width $y=L\\tan\\theta\\approx2.0(0.012)=0.024$ m.;;Central maximum width $=2y=0.048$ m = 48 mm.',
'w|Do not mix up the formulas. For **double slits** $d\\sin\\theta=m\\lambda$ gives bright fringes. For a **single slit** $a\\sin\\theta=m\\lambda$ gives dark fringes.',
'c|A slit is made half as wide. What happens to the central maximum?|It becomes about twice as wide.',
'c|Why does a very wide slit show almost no diffraction pattern?|When $a\\gg\\lambda$, the first minimum is at a tiny angle and the light passes almost straight through.']);

L(9,3,'Diffraction gratings','Many slits give sharp, bright lines used to measure wavelengths.',['wv_grating'],[
'p|A **diffraction grating** has thousands of closely spaced slits. Light from all slits interferes constructively only in very specific directions, producing narrow, bright lines.',
'f|d\\sin\\theta=m\\lambda\\qquad d=\\dfrac{1}{\\text{lines per metre}}\\qquad m_{max}\\le\\dfrac{d}{\\lambda}',
'x|Using a grating|A grating has 500 lines/mm. Find the angles of the first and second order maxima for 600 nm light.|$d=\\dfrac{1}{500\\ \\text{lines/mm}}=2.0\\times10^{-3}$ mm $=2.0\\times10^{-6}$ m.;;$m=1$: $\\sin\\theta=\\dfrac{600\\times10^{-9}}{2.0\\times10^{-6}}=0.30$, $\\theta=17.5^\\circ$.;;$m=2$: $\\sin\\theta=0.60$, $\\theta=36.9^\\circ$.',
'x|Highest order|What is the highest order visible for 600 nm light with this grating?|$m\\le d/\\lambda=\\dfrac{2000}{600}=3.3$, so $m_{max}=3$.',
'k|With white light a grating makes a spectrum in each order, with violet closest to the centre and red farthest. This is how a spectroscope identifies elements from the wavelengths of light they emit. More lines per millimetre gives wider spacing between orders and better resolution.',
'w|Convert lines per **millimetre** to a spacing in **metres**, $d=1/(N\\times10^{3})$ m. Orders are limited because $\\sin\\theta\\le1$.',
'c|A grating with more lines per mm is used with the same light. What changes?|$d$ is smaller, so the maxima are at larger angles and fewer orders are visible.']);

L(9,4,'Interference in thin films','Colours from soap films, and how to count phase changes.',['wv_film'],[
'p|A thin film (a soap bubble, an oil slick, a coating on a lens) reflects light from its **front** and **back** surfaces. The two reflected waves interfere. The result depends on the film’s thickness $t$, its refractive index $n$, the wavelength, and phase changes at reflection.',
'k|**Phase rule:** when light reflects from a medium with a **higher** refractive index it flips by half a wavelength (180°). Reflection from a lower-index medium gives no flip.',
'f|\\text{one flip: }2nt=(m+\\tfrac12)\\lambda\\ (\\text{constructive}),\\ 2nt=m\\lambda\\ (\\text{destructive})',
'p|If **neither or both** reflections flip, the conditions swap: constructive for $2nt=m\\lambda$ and destructive for $2nt=(m+\\tfrac12)\\lambda$. In all formulas $\\lambda$ is the wavelength **in air**, and $n$ appears because the wavelength inside the film is $\\lambda/n$.',
'x|Soap film|A soap film ($n=1.33$) in air has thickness 250 nm. Which visible wavelength is reflected most strongly?|The front surface flips and the back does not, so constructive: $2nt=(m+\\tfrac12)\\lambda$.;;$m=0$: $\\lambda=\\dfrac{4(1.33)(250)}{1}=1330$ nm (infrared).;;$m=1$: $\\lambda=\\dfrac{4(1.33)(250)}{3}=443$ nm (violet-blue), which is visible.',
'w|Do not forget to count the phase flips first. Then decide whether the film thickness condition is for constructive or destructive interference with the right formula. A film much thicker than a few wavelengths of light shows no colours.',
'c|Why does a soap bubble look black just before it pops?|The film becomes much thinner than a wavelength, so the path difference is nearly zero and the half-wave flip makes the reflections cancel.']);

L(9,5,'Applications of thin films','Anti-reflection coatings, air wedges and Newton’s rings.',['wv_film'],[
'p|Thin-film interference is useful in precise measurement and in optical devices.',
'h|Anti-reflection coatings',
'p|A camera lens is coated with a layer such as magnesium fluoride ($n=1.38$) whose index lies between air and glass. Both reflections flip the phase, so the reflected waves cancel when the extra path is half a wavelength: $2nt=\\lambda/2$.',
'f|t=\\dfrac{\\lambda}{4n}',
'x|Lens coating|Design a coating ($n=1.38$) to cut reflection of 550 nm light.|$t=\\dfrac{\\lambda}{4n}=\\dfrac{550}{4(1.38)}=99.6$ nm.;;Light of other colours is cancelled only partially, so coated lenses look slightly purple.',
'h|Air wedge',
'p|Two flat glass plates separated at one end by a hair or foil make a thin wedge of air. Bright and dark fringes appear along the wedge; each new dark fringe means the gap has grown by $\\lambda/2$.',
'x|Measuring a hair|100 dark fringes are counted along a wedge in 600 nm light. Find the thickness of the hair.|$D=N\\dfrac{\\lambda}{2}=100\\times300$ nm.;;$D=3.0\\times10^{-5}$ m = 30 μm.',
'p|**Newton’s rings** are circular fringes seen when a curved lens rests on a flat plate. They reveal imperfections in the lens surface: a perfect surface gives perfect circles.',
'w|The air-wedge analysis involves a reflection from glass **below** air (phase flip) and none from glass above air, so the line where the plates touch is **dark**.',
'c|Why are anti-reflection coatings useful in solar panels?|They reduce lost reflected light, so more of it enters the cell.']);

L(9,6,'Holography','Recording and reconstructing a light wave.',['wv_cons2_c'],[
'p|A **hologram** is a recording of the light wave scattered from an object, not an image of it. Its three-dimensional appearance comes from storing both the amplitude and the phase of the light.',
'l|A **laser** beam is split in two. One part (the **reference beam**) goes straight to the photographic plate. The other part illuminates the object and the scattered light also reaches the plate.;;The two beams are **coherent** (a fixed phase relationship), so they produce a very fine interference pattern, which is recorded on the plate.;;When the developed plate is lit with the reference beam, diffraction by the recorded pattern rebuilds the original wave fronts. The viewer sees a 3D image that changes with viewing angle.',
'k|Coherent light is essential because interference needs a constant phase difference. Ordinary lamps emit light in random, rapidly changing phases and cannot record a hologram.',
'p|Every part of a hologram contains information about the **whole** scene, so a broken piece can still reproduce the full image (viewed from a smaller angle). Applications include security features on credit cards, data storage and interferometry.',
'w|A hologram is not made by lenses forming a picture. The pattern on the plate looks like a meaningless swirl of fine fringes until it is lit properly.',
'c|Why do holograms need a very stable setup?|The fringes are only a fraction of a wavelength apart. Any vibration larger than that smears out the pattern.']);

L(9,7,'Michelson’s interferometer','Counting fringes to measure tiny distances.',['wv_mich'],[
'p|The Michelson interferometer splits a light beam in two, sends each part to a mirror, and recombines them. Moving one mirror changes the path difference and shifts the interference pattern.',
'f|N=\\dfrac{2d}{\\lambda}\\qquad\\Rightarrow\\qquad d=\\dfrac{N\\lambda}{2}',
'k|Moving a mirror by $\\lambda/2$ changes the round-trip path by one full wavelength, so exactly one fringe passes the viewing point. Counting fringes gives distances to a fraction of a wavelength.',
'x|Fringe count|A mirror moves 0.100 mm in 500 nm light. How many fringes pass?|$N=\\dfrac{2d}{\\lambda}=\\dfrac{2(1.00\\times10^{-4})}{500\\times10^{-9}}=400$ fringes.',
'x|Finding the wavelength|The mirror is moved 0.150 mm and 500 fringes are counted. Find $\\lambda$.|$\\lambda=\\dfrac{2d}{N}=\\dfrac{2(1.50\\times10^{-4})}{500}=6.0\\times10^{-7}$ m = 600 nm.',
'p|Michelson and Morley used the same design in 1887, with the interferometer rotated, to look for a change in the speed of light relative to the supposed ether. They found **no shift**, a result that led to Einstein’s relativity (Chapter 11). Modern gravitational-wave detectors are giant Michelson interferometers.',
'w|The factor of 2 comes from the light travelling to the mirror **and back**. Forgetting it halves or doubles your answer.',
'c|What does it mean that Michelson and Morley saw no fringe shift?|The speed of light did not depend on Earth’s motion through the supposed ether, so the ether was not detected.']);

L(9,8,'Electromagnetic waves and light','Maxwell’s prediction and the electromagnetic spectrum.',['wv_em'],[
'p|James Clerk Maxwell showed in the 1860s that changing electric fields create magnetic fields and changing magnetic fields create electric fields. The two can sustain each other and travel through empty space as an **electromagnetic wave**.',
'f|c=\\dfrac{1}{\\sqrt{\\mu_0\\varepsilon_0}}=3.00\\times10^{8}\\ \\text{m/s}\\qquad c=f\\lambda\\qquad E=cB',
'k|The calculated speed matched the measured speed of light, which led Maxwell to conclude that light is an electromagnetic wave. All EM waves travel at $c$ in a vacuum and are transverse, with perpendicular $\\vec E$ and $\\vec B$ fields.',
'x|Frequency of green light|Find the frequency of light with $\\lambda=550$ nm.|$f=\\dfrac{3.00\\times10^8}{550\\times10^{-9}}=5.5\\times10^{14}$ Hz.',
'x|Radio wave|An FM station broadcasts at 100 MHz. Find the wavelength.|$\\lambda=\\dfrac{c}{f}=\\dfrac{3.00\\times10^8}{1.00\\times10^8}=3.0$ m.',
'p|From longest to shortest wavelength: radio, microwave, infrared, visible, ultraviolet, X-ray, gamma ray. Frequency and photon energy increase in the same order.',
'w|EM waves need no medium. They can travel through a vacuum, unlike sound. And the speed $c$ in a vacuum is fixed; in a material the speed is $c/n$.',
'c|A wave has $E_{max}=300$ V/m. What is $B_{max}$?|$B=E/c=300/3.00\\times10^8=1.0\\times10^{-6}$ T.']);

L(9,9,'Some applications of electromagnetic waves','From radio to gamma rays.',['wv_em','wv_cons2_c'],[
'p|Each part of the spectrum has uses that follow from its wavelength and energy.',
'l|**Radio waves:** broadcasting and communication, via antennas whose size matches the wavelength.;;**Microwaves:** radar, satellite links, cooking (which excites water molecules).;;**Infrared:** thermal imaging, remote controls, heat radiation.;;**Visible light:** vision and optical fibres.;;**Ultraviolet:** sterilisation, causes sunburn, produces fluorescence.;;**X-rays:** medical imaging and crystallography (wavelengths similar to atomic spacing).;;**Gamma rays:** cancer treatment and sterilisation, from nuclear decay.',
'x|Signal delay|How long does a radio signal take to cover the distance to Mars when it is $2.28\\times10^{11}$ m away?|$t=\\dfrac{d}{c}=\\dfrac{2.28\\times10^{11}}{3.00\\times10^8}=760$ s.;;That is about 12.7 minutes one way, which is why rover commands cannot be steered live.',
'k|Shorter wavelengths carry more energy per photon (Chapter 12), which is why UV, X-rays and gamma rays can ionise atoms and damage tissue, while radio waves and microwaves generally cannot.',
'w|Longer wavelength does not mean slower. In a vacuum every EM wave, from radio to gamma, travels at the **same** speed $c$; only the frequency and wavelength differ.',
'c|Why are X-rays used for imaging bones?|They penetrate soft tissue but are absorbed more by dense bone, forming a shadow image.']);

/* ---- Chapter 11 Special relativity ---- */
L(10,1,'Frames of reference and relativity','Galilean relativity, the ether, and Einstein’s postulates.',['rel_cons_c'],[
'p|Chapter 2 showed that the laws of mechanics are the same in all **inertial frames** (frames moving at constant velocity). Velocities add: if you walk at 2 m/s on a train moving at 20 m/s, you move at 22 m/s relative to the ground. This is **Galilean relativity**.',
'p|In the 1800s physicists believed light waves needed a medium, the **ether**, filling space. Earth’s motion through the ether should change the measured speed of light. Michelson and Morley (1887) looked carefully and found **no difference**.',
'h|Einstein’s postulates (1905)',
'l|**First postulate (relativity):** the laws of physics are the same in all inertial frames of reference.;;**Second postulate:** the speed of light in a vacuum has the same value $c=3.00\\times10^8$ m/s for all inertial observers, regardless of the motion of the source or observer.',
'k|These two statements, taken seriously, force us to change our ideas of time and space. If light speed is the same for every observer, then time intervals, lengths and simultaneity must depend on the observer’s motion.',
'x|Simultaneity|Two lightning bolts strike the front and back of a moving train at the same instant according to an observer on the platform. Does a passenger at the middle agree?|The light from the front bolt meets the passenger sooner (the passenger is moving toward it) and the light from the back later.;;The passenger concludes the front bolt struck first. **Simultaneity is relative.**',
'w|Special relativity applies only to **inertial** frames (no acceleration). Everyday speeds give tiny corrections, so Newtonian physics works perfectly well for slow motion.',
'c|Why do passengers on a train and observers on the platform disagree about simultaneity but agree on the speed of light?|Because the speed of light is the same for both, the disagreement must be about times and positions, not speed.']);

L(10,2,'Relativity of time, length and momentum','Time dilation, length contraction and relativistic momentum.',['rel_gamma','rel_time','rel_len','rel_cons_c'],[
'p|Everything flows from the Lorentz factor $\\gamma$, which compares the speed to $c$.',
'f|\\gamma=\\dfrac{1}{\\sqrt{1-v^2/c^2}}\\qquad \\Delta t=\\gamma\\,\\Delta t_0\\qquad L=\\dfrac{L_0}{\\gamma}\\qquad p=\\gamma mv',
'x|Computing γ|Find $\\gamma$ at $v=0.80c$.|$\\gamma=\\dfrac{1}{\\sqrt{1-0.64}}=\\dfrac{1}{0.60}=1.67$.',
'h|Time dilation',
'k|A clock moving relative to you runs **slow**. The **proper time** $\\Delta t_0$ is measured by a clock present at both events. Any other observer measures a longer time $\\Delta t=\\gamma\\Delta t_0$.',
'x|Muons|Muons have a proper lifetime of $2.2\\times10^{-6}$ s. At $0.98c$, find their lifetime and the distance they travel in the ground frame.|$\\gamma=\\dfrac{1}{\\sqrt{1-0.98^2}}=5.03$.;;$\\Delta t=\\gamma\\Delta t_0=1.1\\times10^{-5}$ s.;;$d=v\\Delta t=0.98(3.00\\times10^8)(1.1\\times10^{-5})=3.3\\times10^3$ m, versus 650 m without relativity, which is why muons from the upper atmosphere reach the ground.',
'h|Length contraction',
'k|Lengths measured along the direction of relative motion are shorter. The **proper length** $L_0$ is measured in the object’s rest frame; others measure $L=L_0/\\gamma$.',
'x|Spaceship|A 100 m spaceship passes you at $0.80c$. How long does it appear?|$L=\\dfrac{100}{1.67}=60$ m. Lengths perpendicular to the motion do not change.',
'h|Momentum',
'x|Relativistic momentum|An electron moves at $0.90c$. Find its momentum.|$\\gamma=2.29$.;;$p=\\gamma mv=2.29(9.11\\times10^{-31})(2.7\\times10^8)=5.6\\times10^{-22}$ kg·m/s, more than twice the classical value $mv$.',
'w|Identify which observer measures the **proper** time or length. Proper time is the shortest time interval between two events, and proper length is the longest length. Time dilation and length contraction are two views of the same physics: the muon sees the atmosphere contracted.',
'c|A clock on a fast spaceship ticks once per second in its own frame. How does an Earth observer measure the time between ticks?|Longer than one second, by a factor $\\gamma$. The ship clock reads the proper time because both ticks happen at the same place on the ship.']);

L(10,3,'Mass and energy: E = mc²','Rest energy, total energy and kinetic energy.',['rel_en','rel_cons_c'],[
'p|Einstein’s most famous result says that mass and energy are two forms of the same thing. A mass $m$ at rest has an enormous **rest energy**.',
'f|E_0=mc^2\\qquad E=\\gamma mc^2\\qquad E_k=E-E_0=(\\gamma-1)mc^2',
'k|The kinetic energy $\\tfrac12mv^2$ is only the low-speed approximation of $(\\gamma-1)mc^2$. As $v\\to c$, $\\gamma\\to\\infty$, so no massive object can ever be accelerated to the speed of light.',
'x|Rest energy|Find the rest energy of 1.0 g of matter.|$E_0=mc^2=(1.0\\times10^{-3})(3.00\\times10^8)^2=9.0\\times10^{13}$ J, about the energy released by a 20-kiloton nuclear weapon.',
'x|Electron|Find the rest energy of an electron in MeV.|$E_0=(9.11\\times10^{-31})(3.00\\times10^8)^2=8.2\\times10^{-14}$ J.;;$\\dfrac{8.2\\times10^{-14}}{1.60\\times10^{-13}\\ \\text{J/MeV}}=0.51$ MeV.',
'x|Kinetic energy|How much kinetic energy must an electron have to reach $\\gamma=3$?|$E_k=(\\gamma-1)mc^2=2(0.511)=1.02$ MeV.',
'p|Mass–energy equivalence explains how stars shine and how nuclear reactors work: the product nuclei have slightly less mass than the reactants, and the **mass defect** appears as energy: $\\Delta E=\\Delta m\\,c^2$. One atomic mass unit corresponds to about 931 MeV.',
'w|Rest mass $m$ is a property of the object and does not change with speed. It is the energy and momentum that grow. Avoid the old idea of "relativistic mass".',
'c|An electron and a positron annihilate at rest. How much energy is released?|Their total rest energy, $2(0.511)=1.02$ MeV, usually as two gamma-ray photons.']);
}
