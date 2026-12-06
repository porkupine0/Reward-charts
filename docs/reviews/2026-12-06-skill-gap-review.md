# Review 2: skill levels and gaps (Dec 6, 2026)

Findings only; no lesson, form or app code changed tonight. New appends go on Work queue row 9a (rules for the night that builds it are there).
Tool: `node scripts/syllabus-coverage.mjs` (planned sections per syllabus row vs the pages each lesson's questions and key points cite, and every manual section's lesson and form citations). Counts refer to manual page citations (`ref`), so an Iowa DOT page (`kd`, unit 10) is not counted.

## 1. Syllabus rows vs what each lesson cites
Seven lessons plan a manual section they do not cite:

| Lesson | Plans | Does not cite | Finding |
|---|---|---|---|
| **w5d3** | 4.8, **4.13** | **4.13 (p.49)** | **The syllabus planned headlights, horn and hazard lights here, for "Turning and signaling". The lesson teaches turning only. Form A (tA18) and Form D (tD17) test the headlight rule; Form D opens after the unit 6 test.** So the append for 4.13 belongs in **w5d3**, not w9d1 (row 9a corrected; backstop Dec 14). |
| w10d4 | 3.1, 3.3, 4.1, 4.2, 5.14, 5.16 | 3.3, 4.1, 4.2 | driver-assist and starting/shifting were planned, not written |
| w10d3 | 3.5, 3.6, 3.9, 1.1-1.3, 3.10 | 3.5, 1.1, 1.2, 1.3 | seat belts, licence basics come from Iowa DOT pages (cited as `kd`), not manual pages |
| w4d1 | 2.22 | 2.22 (p.18) | lesson cites p.19 (right of way) instead: same topic, different page |
| w4d2 | 2.22, 5.1, 5.10, 5.11 | 5.1 (p.50) | turns and motorcycles cite pp.19, 58 |
| w6d2 | 5.2 | 5.2 (p.51) | w6d1 cites p.51; interstate driving is split across the two lessons |
| w6d3 | 4.11 | 4.11 (p.47) | two-lane highways cite p.56; defensive driving (p.47) is in w1d1 |

The last four are page-shuffling, not gaps. The three real gaps are 4.13, 3.3 and 4.1-4.2.

## 2. Every manual section vs lessons and forms
No lesson citation: 1.1, 1.2, 1.3 (pp.4-5), 3.3 (pp.26-33), 4.1 and 4.2 (p.39), and **4.13 (p.49), forms only (2 questions)**. Everything else has at least one lesson citation.

## 3. Skills: quizzed, key point or note only, or not teachable by an app
Quizzed means a lesson question (verified by id) is on it; "form only" and "note only" are kept separate on purpose.

- **Quizzed in a lesson:** signs and signals (2.1-2.9), markings and lanes (2.12-2.18), right of way, turns and signalling, lane changes, passing, merging and interstate, school buses, emergency vehicles and Move Over, railroad and work zones, backing, parking, following distance and scanning, night driving, rain and hydroplaning, gravel and deer, phones, alcohol and drugs, drowsy driving, seat belts, car checks, brake failure, police stops, crash steps.
- **Form only (taught nowhere):** headlight law, wipers-on-headlights-on, horn and hazard lights (4.13). The two stems that are form-only besides it: the 100-feet signal rule (tA16, tF18: the lesson w5d3 teaches signalling but not the distance) and the 45-mph tail, plus the sign-shape stems (the lesson teaches shapes with words; Forms C-F draw them).
- **Note or key point only, no question:** skid correction (w9d3's note says the manual doesn't teach it), driver-assist technologies (not written), starting and shifting (not written).
- **Cannot be taught by an app:** feel for braking and steering, skid recovery, backing and parallel parking technique, judging gaps, hazard perception. These are practised on the weekly hazard ride; the app teaches what to know and look for.

## 4. DOT stems table: spot-check
The per-stem agent's table (`2026-12-05-dot-stems-per-stem.md`) was re-checked by script: every question id it cites exists, 5 spot-checks matched (stem 5 with w7d2q1, 9 with w2d4q10, 6 with w10d2q7, 21 with w4d1q6, 13 with w4d1q3). Classification by id: **40 stems have a lesson question behind them**, 5 are form-only (3 headlights, 15 the 100-foot signal, 26 and 31 sign shape and colour, 55 four-lane bus), and the rest are note-only, missing or unsure. (Earlier "45 of 47 have a lesson question" was wrong: stems 31 and 55 are also form-only; 47 tested = 40 lesson + 5 form-only + 2 picture stems judged by topic.)

## 5. Iowa's driver-education topic list (fetched Dec 6 from iowadot.gov; read-only agent)
Pages read: iowadot.gov/drivers-licenses-ids/driver-education and its `instructors/course-requirements` and `instructors/standards-benchmarks` pages (the older /mvd/driver-education URL is a 404). **Not found: a single mandated topic outline.** The page says most providers use their textbook as the curriculum. The parent-taught and private-school pages were linked but not read; they may state hours.
What the pages do require of an approved school course (Iowa Code 321.178, IAC 761-634.4(2)): 30 classroom hours and 6 or more hours of "laboratory instruction"; at least four hours on substance abuse and distracted driving; at least twenty minutes on railroad crossing safety; organ donor instruction; awareness of sharing the road with pedestrians, bicycles and motorcycles; vehicle maintenance and operation "to maximize energy efficiency and safety". The page lists six optional standards: traffic and vehicle laws; skills to maneuver safely; respect for other roadway users; decisions about drugs and alcohol; consumer information; adapting driving to various environments.

Against the course (this is a school-course list, not the permit test's, so it is a benchmark and not a requirement for Eli):
| Iowa item | In the course |
|---|---|
| substance abuse and distracted driving | yes: unit 10 days 1-2 (phones, alcohol and drugs) |
| railroad crossing safety | yes: w8d1 |
| sharing the road with pedestrians, bicycles, motorcycles | yes: w3d3, w4d2, w7d4 |
| vehicle maintenance | yes: w10d4 car checks; the manual's fuel-economy and efficient-operation points are not taught |
| traffic laws; respect for other users; drugs and alcohol; adapting to environments | yes: units 2-9 |
| skills to maneuver safely | practised on the weekly hazard ride and with a parent in the car (not an app skill) |
| consumer information, organ donor instruction | not covered; not on the permit test pages saved here |
| the manual's section 3.3 driver-assist, 4.1-4.2 | not covered (see sections 1 and 2) |
