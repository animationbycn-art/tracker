# Skills Tracker

Single-file HTML app (no framework, no dependencies) for tracking learning hours, XP, goals, plus a Mathematics (BC Pre-Calculus 12) and Physics (Ontario SPH4U / Nelson Physics 12) study centre with lessons, generated practice questions, grading and mastery tracking. Apple iOS 26 / Liquid Glass styling. All data lives in the browser's localStorage under the key `sdos1`.

## Build
- `node src/build.js` → writes `index.html` (the app) plus `src/built.html` and `src/built_script.js`.
- `node --check src/built_script.js` → syntax check after every build.
- Never hand-edit `index.html`; edit the files in `src/` and rebuild.

## Source layout (src/)
- `index.base.html` – original shell, base CSS and core app (dashboard, skills, goals, analytics, timer). build.js patches it with string replacements; a missing patch target throws.
- `m1_core.js` … `m5_logic.js` – maths engine: seeded generators, grader (incl. `qty` value+unit grading), mini-LaTeX renderer (`mt`), mastery logic.
- `m6_ui.css`, `m7_ui1-4.js` – study-centre UI, subject switching (`useSub('math'|'phy')`), Learn tab.
- `mp_core.js`, `mp_u1-5.js` – physics constants, helpers (`phQ`, `phBank`, `phFM`) and generators for Ch 1–13.
- `ml_m1-3.js` (maths) and `ml_u1-5.js` (physics) – lessons. Block markup: `h| p| k| f| x|title|problem|step;;step w| i| c|q|a l|a;;b`. Inside these single-quoted strings use ’ not a straight apostrophe, and double backslashes for LaTeX.
- `m8_ios.css`, `m8b_glass.css`, `m9_shell.js` – iOS 26 shell: 3-tab bar, glass toolbar, sidebar, wallpaper, glass cards, colour widgets.

- `m10_backup.js` – file backup/restore/undo. `m11_coach.js` – skill map (`PRE` prerequisite lists), chapter check-ups, "Copy for AI tutor". New skills need a `PRE` entry if they build on others.

## Tests (run from repo root, Playwright + Chromium needed for browser tests)
- Maths generators: `N=15 node tests/test.js src/m1_core.js src/m2_gen1.js src/m3_gen2.js src/m4_gen3.js src/m4b_new.js src/m5_logic.js`
- Physics generators: `N=40 node tests/testp.js` with the same files plus `src/stub.js src/mp_core.js src/mp_u1.js … src/mp_u5.js` ("WRONG ACCEPTED" on zero-value or angle cases is a known harmless artifact).
- Everything at once: `npm test` (this gates the GitHub Pages deploy, which runs on every push to main).
- Browser checks: `node tests/pwp.js` (every exemplar question grades correctly, no console errors); `node tests/shots*.js` for screenshots.

## Rules
- Don't reproduce textbook text; lessons and questions are original.
- Keep all data backwards compatible with existing `sdos1` saves.
- Verify in light and dark mode at phone (390×844) and desktop widths before calling UI work done.
