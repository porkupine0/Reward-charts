# Coverage review: content, coverage, compliance (Dec 5, 2026)

> **Dated correction (Dec 6):** four statements below were wrong or incomplete. (1) The 4.13 append belongs in **w5d3**, where the syllabus planned it, not w9d1, and by Dec 14 (row 9a): Eli can reach unit 5 from Dec 21, not "about Jan 18". (2) "45 of 47 stems have a lesson question" and "stems 31 and 55 are form-only" were wrong: only stems 3 (headlights) and 15 (100-foot turn signal) are form-only; see `2026-12-06-skill-gap-review.md`. (3) "Everything else is covered" was a page-level claim; two small sections (2.17 reserved lanes, 2.21 sight-impaired pedestrians) have no lesson quote. (4) The coverage numbers came from page citations, not section headings; `scripts/syllabus-coverage.mjs` now counts by heading.


Review 1 of the whole-course reviews (Work queue row R). Findings only; nothing was changed in lessons or forms
(pinned lessons are only reworded or appended; every item below needs a manual quote and a blind check first).
Method: scripts in the Dec 5 scratchpad (page and section citation counts, from driving-course.js and driving-tests.js),
manual greps by hand, and one read-only agent for the 68 DOT stems (its full per-stem table is
`docs/reviews/2026-12-05-dot-stems-per-stem.md`; I re-checked its "not in the manual" claims by grep, below).

## 1. Manual sections vs the course
Every section of the manual's table of contents, counted by lesson questions and key points citing its pages:

| Section | Pages | Lessons | Forms | Finding |
|---|---|---|---|---|
| **4.13 Communicating: headlights, horn, hazard lights** | 49 | **0** | 2 (tA18, tD17) | **Top gap: forms test what no lesson teaches.** The manual says: headlights from sunset to sunrise and when visibility is 500 feet or less; on whenever the wipers are on; horn uses; hazard lights when stalled. DOT stem 3 asks the visibility rule. (The per-stem agent credited w9d1 for it; w9d1's questions are about night speed and glare, not the law.) |
| 3.3 Advanced driver-assistance systems | 26-33 (about 2,700 words) | 0 | 0 | Not taught or tested. The syllabus listed "driver-assist (3.3)" in w10d4, which teaches car checks and warning lights only. 0 of 68 DOT stems ask it (the real test's question pool is unknown). |
| 1.1-1.3 licences, carrying documents, health screenings | 4-5 | 0 | 0 | Not cited from the manual; the permit and licence rules come from Iowa DOT's own pages (unit 10, `kd`). 0 stems. |
| 4.1-4.2 starting the vehicle, shifting gears | 39 | 0 | 0 | Syllabus planned both in w10d4. 0-1 stems. |
| everything else | | at least 1 | | covered |

p.63 (5.15 involvement in a crash) is thin (1 lesson question).

## 2. The 68 DOT practice stems vs the course (66 distinct)
Agent counts: TESTED 47, TAUGHT 4, MENTIONED 4, MISSING 10, unsure 1 (it could not see the pictures or the answer key; picture stems 13, 17, 25-32 are matched by topic; answers for 19, 46, 48, 50, 57, 64 inferred).
Corrections from my check: stem 3 (headlights) is **forms only**, not lesson-taught; stem 15 (signal 100 feet) is also forms only (tA16, tF18). So 45 of the 47 "TESTED" have a lesson question behind them, and 2 do not.

Manual grep for each MISSING and MENTIONED stem (several synonyms each):

| Stem | Topic | In the manual? | Decision |
|---|---|---|---|
| 7 | rear of vehicle skidding left | **No.** p.62 only says release the parking brake if it skids; hard braking causes skids (pp.40, 61, 62) | stay out |
| 20 | missed freeway exit: what NOT to do | **No** (no passage on missing an exit) | stay out |
| 42 | only proven way to remove alcohol | **No** (nothing on time or sobering up; p.37 only) | stay out |
| 52 | keep improving driving skills | **No** | stay out |
| 35 | panic stops | **No** ("panic" does not occur); p.41 tap the brakes, p.48 slowing suddenly | stay out |
| 14 | left turn from a two-way street, which lane | **No** (p.16 is the shared centre lane; p.17 is bicycle lanes) | stay out |
| 41 | school bus stopped on a private road | **No** | stay out |
| 49 | bus driver's stop sequence | **No** (p.20 is written for other drivers) | stay out |
| 1 | "You should always travel:" | stem ambiguous; no matching manual line found | check the live DOT test first |
| 8 | behind another vehicle on a freeway entrance | **Partly:** p.51 "bring your vehicle up to the speed of traffic and merge", "do not completely stop on the ramp"; nothing says what to do behind a car | possible append to w6d1 only if the stem's answer is one of those two facts |
| 10 | raining: careful turning or stopping | **Partly:** pp.59-60 wet roads, slow down, hydroplaning | likely already covered by w9d2 (answer unknown) |
| 56 | worn or bald tires | **Yes, p.24:** "Worn, bald, or unbalanced tires can increase your stopping distance, cause hydroplaning..." | append candidate for w10d4 (course teaches only the penny test) |
| 51 | parking where it's not normal | **Yes, p.21:** as far from traffic as possible | append candidate for w8d4 |
| 59 | amber bus lights | p.20 says only "be prepared to stop" for drivers | stay out unless the manual wording is found |

So of the 10 + 4 stems, **8 are not in the manual at all** (7, 20, 42, 52, 35, 14, 41, 49), 2 are partly supported (8, 10), 2 are supported (56, 51), 1 is ambiguous (1) and 1 has no usable wording (59). The course must not teach what the manual doesn't say: Eli first meets those 8 stems on the DOT practice days (w11d2, w11d4). The app can say so on those days (a one-line "the practice test may ask things the manual doesn't cover: note them for Mom or Dad"); not built, offered.

## 3. Compliance
- `node --test` (125 pass): every question and key point has a source page or Iowa DOT page, quotes are in the cited page's text, answers are spread, form pins hold, the 50-lesson quiz snapshot holds.
- guess-report: lone-answer tells in units 1-3 (the right answer is the only one with a colon or semicolon: w1d2q3, w1d3q3, w2d4q4, w3d3q3, w3d3q4, w3d3q7; the only one not opening with "a": w2d1q3). Those lessons are pinned and Eli reaches them in the first weeks; recorded, not reworded. The structural rule has applied since unit 5.
- quote-report (regenerated Dec 5): Form F is now in it. Form vs form rows went 10 to 23 and form-vs-lesson 77 to 94: Form F shares a manual sentence with earlier forms on 13 rows (7 marked "same"; for example tF16 with tA07, tF10 with tD09, tF08 with tB11, tF13 with tB13, tF19 with tB20). The rule is report-only (shared quotes are allowed where the stems differ; no stem is shared). A parent-level call, not a defect.
- Third-party videos each carry the "not Iowa DOT; the manual wins" note; the two final-week videos and the gravel video are on the parent's preview list.

## 4. Order of work (decided, not asked)
The remaining reviews (skill levels, bugs and UI, independent review) come first; any appends then land together, since each needs a quote, a re-pin and a blind recheck. Appends to a lesson Eli has not reached stay cheap: **the top gap (4.13, headlights) belongs in w9d1 (night driving) as an appended question and key point**, with the p.24 tires fact appended to w10d4 and the p.21 parking fact to w8d4. He reaches those in January or later; all three must land before then (a blind check, a recheck and a re-pin each; the 50-lesson snapshot and the walk's stranded pin move, with a note). Queued as row 9a.
The one scope question for the parent: the syllabus they saw listed driver-assist (3.3) and starting/shifting (4.1-4.2); the course does not teach them. Default: not built (not on the practice test).
