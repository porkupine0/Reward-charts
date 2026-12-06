# Review 2: skill levels and gaps (Dec 6, 2026; corrected after the advisor's sign-off)

Findings only; no lesson, form or app code changed. Appends go on Work queue row 9a (its rules for the build night are there).
Tool: `node scripts/syllabus-coverage.mjs`. It locates every lesson question and key-point quote, and every form question quote, in the
manual text and assigns it to the section heading above it (it does not count pages). Caveat: the manual's pages are two-column and a
section's heading is not always the topic of its text (for example "4.5 Appropriate Speed" prints its heading next to "4.6 Steering"
and the speed text follows them both; interstate speeds sit under 4.5 and 4.10), so each flagged section below was read on the page.

## 1. Syllabus rows vs the sections each lesson actually quotes
| Lesson | Plans | Not quoted | After reading the page |
|---|---|---|---|
| **w5d3** | 4.8, **4.13** | **4.13 (p.49)** | **Real gap.** The syllabus planned headlights, horn and hazard lights for "Turning and signaling"; the lesson teaches turning only (cites p.43). Form A (tA18) and Form D (tD17) test the headlight rule, and Form D opens after the unit 6 test. |
| w10d4 | 3.1, 3.3, 4.1, 4.2, 5.14, 5.16 | 3.3, 4.1, 4.2 | Real gap: driver-assist and starting/shifting were planned, not written. |
| w10d3 | 3.5, 3.6, 3.9, 1.1-1.3, 3.10 | 1.1, 1.2, 1.3 | The licence-basics rules come from Iowa DOT's own pages (cited as `kd`), not these manual pages. (Seat belts 3.5 is quoted: p.35.) |
| w2d3 | 2.3-2.8 | 2.7 service signs | Tiny: two lines of text (blue service signs); w2d1q2 asks the blue sign. Not a gap. |
| w2d4 | 2.9, 2.20, 2.21 | **2.21 sight-impaired pedestrians** | Small real gap: two sentences (white cane or service animal: extra caution). |
| w3d2 | 2.15-2.18 | **2.17 reserved lanes** | Small real gap: one paragraph (reserved lanes marked by signs and a white diamond; don't use one unless it's your vehicle type). |
| w5d1 | 4.5 | 4.5 | Artifact: the speed text under "4.5 Appropriate Speed" is quoted (p.42) but sits under the next heading. Covered. |
| w4d2 | 2.22, 5.1, 5.10, 5.11 | 5.1 | Page shuffle: cites pp.18, 19, 58. |
| w6d2 | 5.2 | 5.2 | Topic is covered (interstate lanes, speeds, wrong-way exits from pp.8, 9, 16, 42, 45); the manual files interstate speeds and lanes under other headings, and w6d1 quotes 5.2 (p.51). |
| w6d3 | 4.11 | 4.11 | Page shuffle: two-lane roads quoted from pp.45, 56. Defensive driving (4.11) is in w1d1. |

## 2. Manual sections with no lesson quote (70 headings found)
1.1, 1.2, 1.3 (licence office, carrying documents, health screenings); 2.7 (tiny); 2.17 and 2.21 (small, above); 3.3 driver-assist (pp.26-33); 4.1, 4.2
(start the car, shift gears); 4.5 (artifact, covered); **4.13 headlights, horn, hazard lights: forms only (2 form quotes).**
Because two sections can share a page, "covered" here means a quote sits under the heading; the three-way check above is what makes it real.

## 3. Skills
Quizzed means a lesson question (verified by id) is on it.
- **Quizzed in a lesson:** signs (including drawn-shape questions in w2d1), signals, markings and lanes, right of way, turns, lane changes, passing, merging and interstate, school buses, emergency vehicles and Move Over, railroad and work zones, backing, parking, following distance and scanning, night driving, rain and hydroplaning, gravel and deer, phones, alcohol and drugs, drowsy driving, seat belts, car checks, brake failure, police stops, crash steps.
- **Form only (no lesson teaches it):** the headlight law, wipers-on-headlights-on, horn and hazard lights (4.13), and **the 100-foot turn-signal rule** (grep of the course: "100 feet" appears only in passing questions (near a crossing, within 100 feet of oncoming traffic) and as a wrong choice in w7d2q2; the turn-signal distance is in no lesson. It is tA16, tF18 and DOT stem 15). Both belong in w5d3 (row 9a).
- **Small real gaps:** reserved lanes (2.17, w3d2), sight-impaired pedestrians (2.21, w2d4).
- **Key point or note only:** skid correction (w9d3's note: the manual doesn't teach it).
- **Not written:** driver-assist technologies (3.3), starting and shifting (4.1-4.2).
- **Cannot be taught by an app:** the feel of braking and steering, skid recovery, backing and parallel parking technique, judging gaps, hazard perception. These are practised on the weekly hazard ride; the app teaches what to know and look for.

Skill levels (`python3 scripts/build-video-plan.py --levels`): every lesson day has a tag; per unit (beginner / intermediate / advanced) 1: 2/2/0, 2: 4/0/0, 3: 1/3/0, 4: 0/3/1, 5: 2/2/0, 6: 0/1/3, 7: 1/3/0, 8: 1/2/1, 9: 0/1/3, 10: 3/0/1; total 14 / 17 / 9. One ordering warning: **unit 4 day 4 (advanced: reduced-conflict intersections) relies on section 5.2, first taught at unit 6 day 1.** Recorded; it is a four-lane crossing idea, and the lesson teaches it on its own terms.

## 4. DOT stems table (re-checked)
By script every question id the agent cited exists. Spot-checks matched: stem 5 with w7d2q1, 9 with w2d4q10, 6 with w10d2q7, 21 with w4d1q6, 13 with w4d1q3.
Corrections to the Dec 5 numbers: stems 26 and 31 (sign shape and colour) **are** lesson-tested (w2d1 has 8 "a sign like this" questions), and stem 55 (a bus from behind on a four-lane road) is taught by w7d1's key point, note and q4. So the form-only stems are **3 (headlights) and 15 (100-foot signal)**; about 42 stems have a lesson question; the earlier "47 tested, 45 with a lesson question" was wrong.

## 5. Iowa's driver-education topic list (fetched Dec 6 from iowadot.gov)
Pages read: iowadot.gov/drivers-licenses-ids/driver-education and its `instructors/course-requirements` and `instructors/standards-benchmarks` pages (the older /mvd/driver-education URL is a 404). **Not found: a single mandated topic outline.** The page says most providers use their textbook as the curriculum. The parent-taught and private-school pages were linked but not read.
Required of an approved school course (Iowa Code 321.178, IAC 761-634.4(2)): 30 classroom hours and 6 or more hours of "laboratory instruction"; at least four hours on substance abuse and distracted driving; at least twenty minutes on railroad crossing safety; organ donor instruction; awareness of sharing the road with pedestrians, bicycles and motorcycles; vehicle maintenance and operation "to maximize energy efficiency and safety". Six optional standards: traffic and vehicle laws; skills to maneuver safely; respect for other roadway users; decisions about drugs and alcohol; consumer information; adapting driving to various environments.

Against the course (a school-course list, so a benchmark and not a rule for Eli):
| Iowa item | In the course |
|---|---|
| substance abuse and distracted driving | yes: unit 10 days 1-2 |
| railroad crossing safety | yes: w8d1 |
| sharing the road with pedestrians, bicycles, motorcycles | yes: w3d3, w4d2, w7d4 |
| vehicle maintenance | yes: w10d4; the manual's fuel-economy and efficient-operation points are not taught |
| laws; respect for other users; drugs and alcohol; adapting to environments | yes: units 2-9 |
| skills to maneuver safely | the weekly hazard ride and a parent in the car (not an app skill) |
| **organ donor instruction; consumer information** | **not covered** (not in the manual pages saved here) |
| driver-assist (3.3), starting and shifting (4.1-4.2) | not covered |
