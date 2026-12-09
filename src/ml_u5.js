/* ===================== LESSONS: Unit 5 (Ch 12-13), own words ===================== */
{const L=(ch,n,t,sum,sk,b)=>LES.phy.push({id:`p${ch}_${n}`,ch,n,t,sum,sk,b});
/* ---- Chapter 12 Waves, photons and matter ---- */
L(11,1,'Foundations of quantum theory','Photons, the photoelectric effect and Compton scattering.',['q_photon','q_photoel','q_compton','q_cons_c'],[
'p|Classical wave theory could not explain several experiments. Planck proposed that light of frequency $f$ is emitted and absorbed in packets, or **quanta**, called **photons**, each with energy proportional to the frequency.',
'f|E=hf=\\dfrac{hc}{\\lambda}\\qquad h=6.63\\times10^{-34}\\ \\text{J·s}',
'k|A handy shortcut: $hc=1240$ eV·nm, so a photon of wavelength $\\lambda$ in nm has energy $E=1240/\\lambda$ in eV.',
'x|Photon energy|Find the energy of a 620 nm photon in eV.|$E=\\dfrac{1240}{620}=2.0$ eV.',
'h|The photoelectric effect',
'p|Shining light on a metal can eject electrons. Observations: no electrons come out below a **threshold frequency** $f_0$, however bright the light; above it, electrons come out instantly; brighter light gives **more** electrons but not faster ones; higher frequency gives faster electrons.',
'p|Einstein’s explanation: one photon gives all its energy to one electron. The electron needs at least the **work function** $W$ to escape; the rest becomes kinetic energy.',
'f|E_{k,max}=hf-W\\qquad W=hf_0\\qquad eV_0=E_{k,max}',
'x|Stopping potential|Light of 200 nm falls on a metal with $W=4.2$ eV. Find the maximum kinetic energy and the stopping potential.|Photon energy $=1240/200=6.2$ eV.;;$E_{k,max}=6.2-4.2=2.0$ eV.;;The stopping potential is $V_0=2.0$ V.',
'w|Intensity controls the **number** of photoelectrons (current), not their maximum energy. Frequency controls the energy.',
'h|Compton scattering',
'p|When X-rays scatter from electrons the scattered X-rays have a longer wavelength, and the shift depends only on the scattering angle. This is exactly what you get if a photon (momentum $p=h/\\lambda$) collides with an electron like a billiard ball.',
'f|\\Delta\\lambda=\\dfrac{h}{mc}(1-\\cos\\theta)\\qquad \\dfrac{h}{mc}=2.43\\times10^{-12}\\ \\text{m}',
'x|Compton shift|Find the wavelength shift at 90°.|$\\Delta\\lambda=2.43\\text{ pm}(1-\\cos90°)=2.43$ pm.',
'c|Why does the scattered photon have a longer wavelength?|It gave some energy to the electron, so $E=hc/\\lambda$ dropped and $\\lambda$ grew.']);

L(11,2,'Wave–matter duality','Matter behaves like waves: de Broglie wavelength.',['q_dbl','q_cons_c'],[
'p|Light shows wave and particle behaviour. De Broglie suggested matter does too: any particle with momentum $p$ has an associated wavelength.',
'f|\\lambda=\\dfrac hp=\\dfrac{h}{mv}',
'k|The tiny size of $h$ means that for everyday objects the wavelength is absurdly small, so wave effects are invisible. Only for electrons, atoms and other tiny particles is it significant.',
'x|Electron wavelength|An electron moves at $2.0\\times10^6$ m/s. Find its wavelength.|$\\lambda=\\dfrac{6.63\\times10^{-34}}{(9.11\\times10^{-31})(2.0\\times10^6)}=3.6\\times10^{-10}$ m.;;This is about the size of an atom, so crystals can diffract electrons.',
'x|Accelerated electron|An electron is accelerated from rest through 100 V. Find its wavelength.|$p=\\sqrt{2meV}=\\sqrt{2(9.11\\times10^{-31})(1.60\\times10^{-19})(100)}=5.4\\times10^{-24}$ kg·m/s.;;$\\lambda=h/p=1.2\\times10^{-10}$ m.',
'p|Davisson and Germer fired electrons at a nickel crystal and saw a diffraction pattern, confirming matter waves. Electron microscopes use the short wavelength to see far finer detail than light can.',
'w|Use momentum $p=mv$ for particles. For photons, $p=h/\\lambda$ too, but $p\\ne mv$.',
'c|Why is the wavelength of a thrown baseball unobservable?|$\\lambda=h/mv\\approx10^{-34}$ m, far smaller than any slit or atom.']);

L(11,3,'Rutherford’s model of the atom','The nuclear atom from alpha scattering.',['q_ruth','q_cons_c'],[
'p|Before 1911 the “plum pudding” model pictured a spread-out positive sphere with electrons embedded in it. Geiger and Marsden fired alpha particles at thin gold foil. Most went straight through, a few scattered at large angles, and about 1 in 8000 bounced almost straight back.',
'k|Rutherford concluded that all the positive charge and nearly all the mass sit in a tiny **nucleus** (about $10^{-15}$ m across), with electrons far outside. An atom is mostly empty space.',
'p|To estimate nuclear size, use energy conservation for a head-on alpha: at closest approach all the kinetic energy has become electric potential energy.',
'f|E_k=\\dfrac{k(2e)(Ze)}{d}',
'x|Closest approach|A 5.0 MeV alpha approaches a gold nucleus (Z = 79). Find the closest distance.|$d=\\dfrac{k(2e)(79e)}{E_k}=\\dfrac{(8.99\\times10^9)(2)(79)(1.60\\times10^{-19})^2}{5.0\\times1.60\\times10^{-13}}$.;;$d=4.5\\times10^{-14}$ m, so the nucleus is smaller than this.',
'w|Convert MeV to joules (×$1.60\\times10^{-13}$) before using $k q_1 q_2/r$.',
'c|What does large-angle scattering tell us?|The positive charge is concentrated in a very small, heavy centre that can strongly repel the alpha particle.']);

L(11,4,'Atomic absorption and emission spectra','Line spectra as fingerprints of elements.',['q_bohr','q_cons_c'],[
'p|A hot dense solid emits a **continuous spectrum**. A hot low-pressure gas emits only certain colours, an **emission line spectrum**. A cool gas in front of a continuous source absorbs those same colours, giving dark lines: an **absorption spectrum**.',
'k|Every element has its own set of lines, so spectra identify elements, including those in stars. The lines mean atoms have only certain allowed energies.',
'p|Each line is a photon whose energy equals the difference between two energy levels. For hydrogen the visible lines form the **Balmer series** (transitions ending at $n=2$).',
'f|E_{photon}=|E_i-E_f|=hf=\\dfrac{hc}{\\lambda}',
'x|Photon from a transition|A hydrogen electron drops from the n = 3 level (−1.51 eV) to n = 2 (−3.40 eV). Find the photon wavelength.|Energy difference $=3.40-1.51=1.89$ eV.;;$\\lambda=1240/1.89=656$ nm: the red Balmer line.',
'w|Absorption needs a photon of **exactly** the energy gap, but emission and absorption of a particular line have the same wavelength.',
'c|Why do cool gases show dark lines at the same positions as bright emission lines?|They absorb exactly those photon energies from the background light and re-emit in all directions.']);

L(11,5,'The Bohr model of the atom','Quantized orbits and hydrogen energy levels.',['q_bohr','q_cons_c'],[
'p|Bohr kept the nuclear atom but added a rule: the electron can occupy only certain orbits and does not radiate while in one. It emits or absorbs a photon only when it jumps between orbits.',
'f|E_n=-\\dfrac{13.6\\ \\text{eV}}{n^2}\\qquad r_n=n^2(0.0529\\ \\text{nm})',
'l|$n=1$ is the **ground state**, $E_1=-13.6$ eV.;;Negative energy means the electron is bound. Ionisation energy from level $n$ is $13.6/n^2$.;;Energy is released when $n$ decreases and absorbed when $n$ increases.',
'x|Lyman line|Find the wavelength when hydrogen drops from $n=2$ to $n=1$.|$E=13.6\\left(1-\\tfrac14\\right)=10.2$ eV.;;$\\lambda=1240/10.2=122$ nm, in the ultraviolet.',
'x|Ionising|What photon wavelength just ionises hydrogen from the ground state?|$E=13.6$ eV so $\\lambda=1240/13.6=91.2$ nm.',
'p|The model works well for hydrogen and hydrogen-like ions but fails for multi-electron atoms and cannot explain the details of spectra. It was replaced by quantum mechanics.',
'w|Do not forget the minus sign in $E_n$: a **higher** $n$ is a **less negative**, higher energy.',
'c|Why do larger $n$ levels crowd together?|The $1/n^2$ dependence makes the spacing shrink as $n$ grows, converging toward 0 eV.']);

L(11,6,'Probability versus determinism','Uncertainty and the quantum view of nature.',['q_unc','q_cons_c'],[
'p|In Newtonian physics, if you know positions and velocities now, you can predict the future exactly. Quantum mechanics changes this: a particle’s state is described by a wave function whose square gives the **probability** of finding it at a given place.',
'f|\\Delta x\\,\\Delta p\\ge\\dfrac{h}{4\\pi}\\qquad \\Delta E\\,\\Delta t\\ge\\dfrac{h}{4\\pi}',
'k|The **Heisenberg uncertainty principle** is not a measurement flaw. It is built into nature: the more precisely a particle’s position is defined, the less precisely its momentum can be, and vice versa.',
'x|Electron in an atom|An electron is confined to $1.0\\times10^{-10}$ m. Find $\\Delta p$ and the corresponding speed uncertainty.|$\\Delta p\\ge\\dfrac{6.63\\times10^{-34}}{4\\pi(1.0\\times10^{-10})}=5.3\\times10^{-25}$ kg·m/s.;;$\\Delta v=\\Delta p/m=5.8\\times10^{5}$ m/s: large, so orbits are not sharp paths.',
'p|The energy–time form says a short-lived state has an uncertain energy, which is why spectral lines have a natural width.',
'w|The principle is about fundamental limits, not about clumsy instruments.',
'c|Why does the uncertainty principle not matter for a baseball?|Its mass is so large that the minimum $\\Delta v$ is far below anything detectable.']);

/* ---- Chapter 13 Radioactivity and elementary particles ---- */
L(12,1,'Radiation and radioactive decay','Alpha, beta and gamma decay and nuclear notation.',['n_nuc','n_cons_c'],[
'p|A nucleus is described by its **atomic number** $Z$ (protons) and **mass number** $A$ (protons + neutrons). Unstable nuclei decay to become more stable, emitting radiation.',
'l|**Alpha ($\\alpha$):** a helium nucleus ${}^4_2$He. Strongly ionizing, stopped by paper. $(Z,A)\\to(Z-2,A-4)$.;;**Beta-minus ($\\beta^-$):** an electron, with an antineutrino. A neutron becomes a proton. $(Z,A)\\to(Z+1,A)$.;;**Beta-plus ($\\beta^+$):** a positron; a proton becomes a neutron. $(Z,A)\\to(Z-1,A)$.;;**Gamma ($\\gamma$):** a high-energy photon, no change in $Z$ or $A$. Very penetrating.',
'k|In every nuclear equation, the total $Z$ and total $A$ must be the same on both sides.',
'x|Alpha decay|Write the decay of uranium-238 ($Z=92$).|${}^{238}_{92}$U $\\to$ ${}^{234}_{90}$Th $+$ ${}^4_2$He.;;Check: $238=234+4$ and $92=90+2$.',
'x|Beta decay|Carbon-14 ($Z=6$) decays by $\\beta^-$. Find the daughter.|$Z=6+1=7$, $A=14$: nitrogen-14, plus an electron and an antineutrino.',
'w|Beta particles are not “in” the nucleus beforehand. They are created when a neutron changes into a proton.',
'c|Which radiation is stopped by a sheet of paper?|Alpha particles.']);

L(12,2,'Rate of radioactive decay','Half-life, activity and the decay constant.',['n_decay','n_act','n_cons_c'],[
'p|Decay is random for any one nucleus, but for a large sample the pattern is predictable. The **half-life** $T$ is the time for half the nuclei to decay.',
'f|N=N_0\\left(\\tfrac12\\right)^{t/T}\\qquad A=\\lambda N\\qquad \\lambda=\\dfrac{\\ln2}{T}',
'k|**Activity** $A$ is the number of decays per second, in becquerel (Bq). It falls with the same half-life as the number of nuclei.',
'x|Remaining sample|A sample of 80 g has $T=6.0$ h. How much remains after 18 h?|$n=18/6.0=3$ half-lives.;;$m=80(\\tfrac12)^3=10$ g.',
'x|Non-integer half-lives|The activity of a sample is 800 Bq now. $T=5.0$ days. What is it after 12 days?|$n=12/5.0=2.4$.;;$A=800(0.5)^{2.4}=150$ Bq.',
'x|Number of nuclei|A source with $T=2.0$ h has activity $3.0\\times10^6$ Bq. How many nuclei does it contain?|$\\lambda=\\ln2/(7200)=9.6\\times10^{-5}$ s$^{-1}$.;;$N=A/\\lambda=3.1\\times10^{10}$.',
'w|Use consistent units: $T$ in seconds when finding $\\lambda$ for activity in Bq.',
'c|After 10 half-lives about how much remains?|$(\\tfrac12)^{10}=1/1024$, about 0.1%.']);

L(12,3,'Working with particles','Mass defect, binding energy and nuclear energy.',['n_mass','n_cons_c'],[
'p|The mass of a nucleus is less than the sum of the masses of its separate protons and neutrons. This **mass defect** is released as energy when the nucleus forms, and is the **binding energy**.',
'f|E=\\Delta m\\,c^2\\qquad 1\\ \\text{u}=931.5\\ \\text{MeV}/c^2',
'k|Binding energy **per nucleon** is highest near iron. Fusion of light nuclei and fission of heavy nuclei both move toward more tightly bound nuclei and release energy.',
'x|Helium-4|Find the binding energy of He-4 (atomic masses H-1 = 1.007825 u, n = 1.008665 u, He-4 = 4.002603 u).|$\\Delta m=2(1.007825)+2(1.008665)-4.002603=0.030377$ u.;;$E_b=0.030377\\times931.5=28.3$ MeV, or 7.07 MeV per nucleon.',
'x|Alpha decay energy|A decay has $\\Delta m=0.0052$ u. How much energy is released?|$E=0.0052\\times931.5=4.8$ MeV, shared as kinetic energy of the products.',
'w|Use **atomic** masses consistently on both sides so electron masses cancel.',
'c|Why does fusion of hydrogen release energy?|The product (helium) is more tightly bound per nucleon, so mass is lost and appears as energy.']);

L(12,4,'Particle interactions','Fundamental forces, antiparticles and annihilation.',['n_part','n_cons_c'],[
'p|Every particle has an **antiparticle** with the same mass and opposite charge (the positron is the electron’s). Matter and antimatter can **annihilate** into energy, and energy can create a particle–antiparticle pair if enough is available.',
'f|E_{annihilation}=2mc^2\\qquad E_{min}(\\text{pair production})=2mc^2',
'x|Electron–positron annihilation|Find the energy of each photon when an electron and a positron annihilate at rest.|Total energy $=2(0.511)=1.022$ MeV, split between two photons of 0.511 MeV each.',
'p|Forces arise from the exchange of **force carriers**: the photon (electromagnetic), gluons (strong), W and Z bosons (weak) and the hypothesised graviton (gravity). Feynman diagrams show these interactions.',
'k|In every reaction, charge, energy, momentum, baryon number and lepton number are conserved.',
'c|Why are two photons produced in annihilation at rest?|One photon would carry momentum away, but the initial momentum was zero, so two photons go opposite ways.']);

L(12,5,'The particle zoo','Hadrons, leptons and quarks.',['n_part','n_cons_c'],[
'p|Particles divide into **hadrons** (which feel the strong force) and **leptons** (which do not). Leptons include the electron, muon, tau and their neutrinos.',
'l|**Baryons** (three quarks): proton $uud$, neutron $udd$.;;**Mesons** (quark–antiquark): pions, kaons.;;Quarks have charges $+\\tfrac23e$ ($u,c,t$) or $-\\tfrac13e$ ($d,s,b$).',
'x|Proton charge|Show that $uud$ has charge +1.|$\\tfrac23+\\tfrac23-\\tfrac13=+1$.',
'x|A meson|A $\\pi^+$ is $u\\bar d$. Find its charge.|$\\tfrac23+\\tfrac13=+1$.',
'w|An antiquark has the opposite charge of its quark, so $\\bar d$ is $+\\tfrac13e$.',
'c|Why can’t we see free quarks?|The strong force grows with separation, so pulling quarks apart creates new quark pairs instead.']);

L(12,6,'The Standard Model and grand unified theories','Putting it together.',['n_part','n_cons_c'],[
'p|The **Standard Model** organizes matter into 6 quarks and 6 leptons in three generations, and describes three forces through their carriers. The Higgs field gives particles mass.',
'l|**Matter particles:** quarks and leptons.;;**Force carriers:** photon, gluon, W$^\\pm$, Z.;;**Higgs boson:** discovered in 2012.',
'k|Gravity is not included. **Grand unified theories** try to merge the strong, weak and electromagnetic forces at very high energies, and a theory of everything would add gravity.',
'p|Open questions include dark matter, dark energy and why there is more matter than antimatter.',
'c|Which forces does the Standard Model not describe?|Gravity.']);
}
