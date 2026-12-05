# Coverage review: content, coverage, compliance (Dec 5, 2026)

Review 1 of the whole-course reviews (Work queue row R). Findings only; nothing was changed in lessons or forms
(pinned lessons are only reworded or appended, and every item below needs a decision first).

## 1. Manual pages vs the course (script: counts of questions and key points citing each page)
Pages with no lesson question, key point or form question, and 150+ words:

| Pages | Manual section | Words | DOT practice stems that ask it | Note |
|---|---|---|---|---|
| 2-3 | licence office visits, table of contents | about 700 | 0 | not course content |
| 4-5 | 1.1 who needs a licence, 1.2 carrying licence, insurance, registration, 1.3 health screenings | about 360 | 0 | Iowa DOT's own permit and licence pages (used in unit 10) cover the permit rules; these pages' wording is not cited |
| 26-33 | 3.3 advanced driver-assist systems (warning, camera, detection, assist, convenience technologies) | about 2,700 | 0 | The syllabus put "driver-assist (3.3)" in w10d4; the lesson teaches the car checks and warning lights, not this section |
| 39 | 4.1 starting the vehicle, 4.2 shifting gears | 173 | 0-1 | the syllabus planned 4.1-4.2 in w10d4 |
| 65, 67-68 | "Ready for your test?", disclaimer | small | 0 | not course content |

Thin but cited: p.49 (lights; only Form A and F questions, no key point), p.63 (involvement in a crash: 1 lesson question).
Decision: **recorded, not built.** 0 of 68 DOT practice stems ask the driver-assist section, so it adds time and no test
value; if the parent wants it, add it as an appended key point and question to w10d4 (re-pin, blind check).

## 2. The 68 DOT practice stems vs the course (fresh read-only agent; grep-based; picture stems judged by topic)
Counts (66 distinct stems): **TESTED 47, TAUGHT 4, MENTIONED 4, MISSING 10, unsure 1.**
The agent could not see the stem pictures or the DOT answer key, so some answers are inferred.

MISSING (the fact is not in the course; "no manual page" means the agent did not find it in the manual text):

| Stem | Topic | Manual | Fits | Decision |
|---|---|---|---|---|
| 1 | "You should always travel:" | not found | w5d1 | check the live DOT test first |
| 7 | rear of vehicle skidding left | not found (p40, 61, 62 only say hard braking causes skids) | none | skip (w9d3's note already says the manual doesn't teach skid recovery) |
| 8 | behind another vehicle on a freeway entrance | not found (p51 acceleration area) | w6d1 | add as a question if the manual supports it |
| 10 | raining: most careful when turning or stopping | not found (p60) | w9d2 | add if supported |
| 14 | left turn from a two-way street: which lane | not found (p16 is the shared centre lane) | w5d3 or w3d2 | add if supported |
| 20 | missed freeway exit: what NOT to do | not found | w6d2 | add if supported |
| 41 | school bus stopped on a private road | not found | none | skip, or cite DOT |
| 42 | the only proven way to remove alcohol | not found | w10d2 | add if supported |
| 49 | school bus driver's stop sequence | not found (p20 is for other drivers) | w7d1 | only with a source |
| 52 | keep improving driving and observation skills | not found (p47 defensive driving) | w1d1 | low value |

MENTIONED only: 35 panic stops (p41, p48), 51 parking where parking isn't normal (p21; course teaches only the 18 inches), 56 worn or bald tires (p24; course teaches only the penny test), 59 amber bus lights (p20).

Fix path for any accepted item: **append** a question to the end of the named lesson's list (pinned lessons are
append-only), re-pin, fresh blind check with a recheck. Not done tonight: each needs a manual quote (the manual is the
only source; where it is silent, the item stays out). Eight of the ten are unconfirmed against the manual text, so
the next step is a quote search, not writing questions.

## 3. Compliance
- `node --test` (125 pass): every question and key point has a source page or Iowa DOT page, quotes are in the cited page's text, answers are spread, form pins hold, 50-lesson quiz snapshot holds.
- guess-report (regenerated): the units 1-3 lone-answer tells (colon or semicolon on the right answer only: w1d2q3, w1d3q3, w2d4q4, w3d3q3/q4/q7; "a" opener: w2d1q3) are in lessons Eli reaches in the first weeks and are pinned; recorded, not reworded (rewording a pinned lesson needs a re-pin and a blind recheck for a small tell; the structural rule has applied from unit 5).
- quote-report regenerated: 117 rows (23 form vs form), as before.
- Third-party videos: each carries the "not Iowa DOT; the manual wins" note; the two final-week videos and the gravel video are on the parent's preview list.

## 4. Open for the parent
Whether to spend nightly effort closing the stem gaps (items 8, 10, 14, 20, 42 first, each only if the manual says it) and the driver-assist pages. Default: do the stem gaps whose answer the manual states, after the remaining reviews; skip the driver-assist section.
