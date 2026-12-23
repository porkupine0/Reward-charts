# Reward Charts: what the family asked for (requirements list)

Written Nov 20, 2026 from the parent's own messages in this project's build session, for the missing-features review (Dec 4, now Dec 7) and the independent review. Status is as of Nov 20; **reviewers verify each line** against the app and its tests, and mark anything not true.

Status: **built** (shipped; test named where one exists) · **partial** · **planned** (in docs/plan-progress.md) · **decision** (a choice, not a feature).

## Eli: running rewards and training
| # | Request | Status | Proof | Verified Dec 7 |
|---|---|---|---|---|
| R1 | Reward chart for 1-mile and 5K time milestones, with prizes (video game time in 15-min steps, skip a chore, breakfast out, lunch with dad, checkout-line pick, Starbucks, arcade/OR $25, family meal $25, Saturday family activities, pizza night, ice cream, movie night with his pick of movie and dessert, etc.) | built | trials.js; tests/app.test.mjs | built. tests/app.test.mjs "trials: milestones, bests, paired ladders, owed prizes" (title match; assertions not re-read) |
| R2 | No costs shown on the sheet; earn-then-check-off-when-paid, like Isaiah's soccer chart | built | Parents "To pay or give" | built. Parents "To pay or give" (no browser case names it; not re-verified) |
| R3 | Ladders: mile to 5:40/5:30; 5K ladder matched to research-based mile-to-5K equivalents, slightly harder (decided ~2-3%); added 7:10 and 7:20 miles; 5K 24:00 and 23:30 added, 20:45/20:15/19:15/19:00 removed; season goal 21:00; prizes spread evenly, grand prize on the bottom two | built | trials.js | built. same trials test (ladder values not re-read) |
| R4 | A time trial each week (each distance every other week); no reward just for doing a trial; scores kept in history | built | trials.js SCHED | built. "plan: ... trials on Saturdays" test |
| R5 | Treadmill speed for each target | built | Training page | built. Training page; no named test |
| R6 | History as a table on Eli's Training page (not the home page) | built | run.html | built. run.html history |
| R7 | Training plan reviewed by an outside expert (age 14, freshman next year, driven; trials first in the workout; indoor and outdoor options for winter; optional Thursday strength) and updated | built | plan.js | built (plan.js; the outside review was a one-time step) |
| R8 | Swim practice Mon/Thu/Fri; running Tue/Wed/Sat; run and swim combined on his reward sheet | built | plan.js, charts.js | built. "plan: swim Mon/Thu/Fri, run Tue/Wed/Sat" test |
| R9 | Plan extended through February | built (Feb is a draft for his coach) | plan.js | built (Feb is a draft for his coach) |
| R10 | Run/swim (Eli), soccer (Isaiah) and Rhett's activities can be "not able to", with parent approval | built | tests/browser/cases/eli-days | built. Proof corrected: unit tests "not able to: Eli" and "not able to complete: pending does not count, excused counts, reading tracks it" (the eli-days case checks his plan boxes, not excuses) |

## Checklists, game time and charts (all boys)
| # | Request | Status | Proof | Verified Dec 7 |
|---|---|---|---|---|
| C1 | Home page: tap your name; Parents tab with a quick glance at what's owed and where each kid is, aware of the time of day; tabs for the other brothers (shared iPad) | built | index.html, parents.js | built. cases unlock, tonight; the Parents page now needs the PIN on every visit (N1) |
| C2 | Eli earns weekend video game time (up to 2.5 h) by completing each day's checklist in full | built | lists.js gameDay/gameWeek | built. "Eli game time: 30 min per full school day with both evening checks" (2.5 h = 5 days x 30 min); a missed chore holds game time back (N6) |
| C3 | End-of-day checks: Eli (kind to brothers, listening without arguing); Isaiah and Rhett (not yelling, listening the first time, no lies today) | built | routines.js, settings | changed: Eli, Rhett and Isaiah now each have the three standard checks (kind, listen, no arguing) from Nov 30, 2026, two answers (the boy’s own, no PIN; Mom or Dad’s, the final say). Case two-answers (read: header matches), unit test "evening check wording comes from Settings" |
| C4 | "Not able to complete" for reading/homework and similar, parent-approved; still recorded as not done | built | owed-excuse, eli-days cases | built. unit tests above; case owed-excuse (read: matches) |
| C5 | Reading tracker per kid | built | Parents "Reading" | built. "not able to complete ... reading tracks it" test; Parents "Reading" |
| C6 | Remove Isaiah's "Wake up" | built | — | built. "Isaiah: no Wake up on his morning list" test |
| C7 | Track game-time use in pieces (split sessions) for all boys | built | gamecard cases | built. "game time used is logged in pieces" test; case gamecard (read: matches) |
| C8 | Every box on every visual chart tied to checklist metrics | built | tests: chart-vs-checklist | built. Proof corrected: tests "charts: from Nov 16 every box on every chart comes from the checklist" and "every required box is backed by a required checklist item, Nov 16 to Mar 14" (no test is named chart-vs-checklist) |
| C9 | A chore missed earlier in the week locks the after-school list until done or excused (Mon/Tue of Nov 16 week count); late chores can still earn game time | built | owed-excuse case | built. test "a chore missed earlier this week: locks screen/school tasks, stops today"; case owed-excuse |
| C10 | Isaiah ("Zay") done by 8 on Thursdays (earlier shower); Eli's shower 30 min, same bedtimes | built | routines.js | built in routines.js; no test names Isaiah’s Thursday or Eli’s 30-minute shower (not re-verified) |
| C11 | Ability to add/adjust checklist items | built (wording and minutes in Settings; adding a check is a code change) | settings cases | built. cases settings-new (read: matches), settings-dated, settings-live; tests "settings changes apply from the day they..." |
| C12 | Leftover game time: a parent check each week on carrying it over | built | carry case | built. case carry (read: matches); unit test "leftover game time: a parent moves it to the next week, once" |
| C13 | Isaiah's prizes stay as they are | decision | — | decision |
| C14 | Whole-app reviews and fixes (streamlining, bugs, UI; earlier "brain" review with a 0-10 score; Tier 1-4 plan) | built for Tiers 1-3 and Tier 4 #17, #19-20; #18 parked | plan-progress.md | built; reviews 1-2 of the nightly reviews done Dec 5-6, review 3 under way (docs/reviews/) |
| C15 | Everything on GitHub and Firebase so everyone has access; links keep working (no clone) | built | main branch, GitHub Pages | built. main + the Daily backup workflow (green Dec 3-6) |

## Eli: computer work and driving course
| # | Request | Status | Proof | Verified Dec 7 |
|---|---|---|---|---|
| D1 | Typing 10 min, 6 days a week | built | lists.js | built (lists.js). A named test covers Rhett’s typing; Eli’s typing row has no named test |
| D2 | Typing and driving locked until today's chores are done ("period"); only those two lock | built | drive case, lockedBy | built. tests "Rhett: computer tasks stay locked until every chore is ticked", case drive-pages (read) and drive |
| D3 | Driving lessons don't count toward game time; they count toward the daily streak (except the final exam, which never costs it: N7) | built | drive-pages case | built. test "driving row: due days (after the baseline test) count toward his full day and streak, never game time"; case drive-pages (read: matches) |
| D4 | One video a day, 5 days a week, with a 5-question quiz; research-based method (retrieval, spacing); Iowa rules | built | driving.js, tests/driving.test.mjs | built. tests/driving.test.mjs (quiz draw, spacing, missed first); simulated walk tests/walk.test.mjs (Dec 4: all 55 lessons, five variants) |
| D5 | Parent previews and approves videos before Eli sees them | built | drive case | built. Approvals: a lesson with a video waits for a parent; a no-video day needs none (fixed Dec 4); case drive-dot checks the preview and the approval list |
| D6 | He won't read the manual: key points and explanations carry the manual's facts | built | key points cards | built. key point cards (checkCourse needs 2+ per lesson, 1 on practice days) |
| D7 | 13-week course (cut to 55 lesson days for a mid-February permit test), sections with a comprehensive unit test | partial: units 1-4 built; 5-10 + final week planned | plan-progress.md | built Dec 4: units 1-10 and the final week (4 practice days and the final exam), 55 lesson days; unit tests every 5th day |
| D8 | Questions from the video topic or likely on the written test; every answer quoted from the Iowa manual | built for units 1-4 | quote test | built. checkCourse requires a quote on the cited page for every question and key point (units 1-10, Forms A-F) |
| D9 | Baseline knowledge test now; a progress test every couple of weeks; a different test every time | partial: Forms A-B built; C-F planned | drive-test, drive-progress cases | built. Forms A-F pinned; sittings: baseline, then progress tests after the unit tests of units 2, 4, 6, 8 and 10 (Form F = Progress test 5). Always a different form; final exam: 160 questions drawn from every lesson (parent’s request Dec 3) |
| D10 | Advisor approves videos, tests and plan; each step advisor-approved | ongoing | plan-progress.md log | ongoing; each step had an advisor sign-off (log in plan-progress.md) |
| D11 | Comprehensive coverage; gaps reported; written test passable with this app; intermediate skills (backing, reverse parking: family rule to back into every space) | partial: plan covers all manual sections; reverse parking day planned (unit 8) | driving-syllabus.md | partial. Reviews 1-2 (Dec 5-6): not taught: headlight law and horn/hazard lights (tested in Forms A and D), the 100-foot signal rule (tested in Forms A and F), driver-assist (3.3), starting and shifting (4.1-4.2), reserved lanes (2.17), sight-impaired pedestrians (2.21). Fixes queued (row 9a, by Dec 14). Backing and reverse parking day: built (w8d3) |
| D12 | "Not able to do it?" for lessons (holidays, sick days) | built | drive-excuse case | built. case drive-excuse (read: matches). The excuse is keyed to the day’s driving item, so it also applies on practice days and the exam day (case drive-recover asserts the offer on exam day) |
| D13 | Weekly hazard ride with Eli as passenger | built | drive-ride case | built. case drive-ride (read: matches) |
| D14 | Permit test at home (parent-proctored): timeline in the plan | built (docs) | driving-syllabus.md | built (docs/driving-syllabus.md); the DOT practice-test score entry on the Parents page built Dec 3-4 (new path eli-drive/dot, parent’s OK) |
| D15 | Weekly check-in writes ahead and lists videos to preview | built (Saturday check-in) | scheduled task | built (Saturday check-in task, report-only until Jan 15) |

## Process requirements
| # | Request | Status | Verified Dec 7 |
|---|---|---|---|
| P1 | The advisor approves before each step and signs off when done; the advisor sets the order of work | ongoing | ongoing |
| P2 | Nightly work from about 1 am until tokens run out, Nov 21 - Dec 14 (complete the course; test for comprehension, compliance, bugs, missing features, improvements, UI) | planned | ongoing, extended Nov 24 to Fri Jan 15, 2027 (the nightly task) |
| P3 | Check beginner, intermediate and advanced skills and gaps; an independent reviewer of the whole program; a week to act on its recommendations | planned (Nov 22, Dec 3, Dec 7-13) | in progress: reviews 1 (coverage) and 2 (skill gaps) done Dec 5-6; review 3 (bugs/UI) Dec 7; independent review and triage still ahead; 9a appends Dec 11-14 |
| P4 | Push to main (the family's app) and the session branch | ongoing | ongoing (CI green; main and branch pushed each night) |
| P5 | Iowa DOT practice-test questions saved, question text only (no answers), as a coverage benchmark (Nov 21) | done: docs/iowa/dot-practice-stems.txt, scripts/fetch-dot-stems.mjs | done |
| P6 | Right answers not guessable from length; wrong choices plausible, not filler (Nov 21) | lessons 1-4 done (unit 1 ranks 6/7/7/8); rule enforced for units 5+ and Forms C+; units 2-4 and Form B scheduled (plan) | partial. Enforced by tests for units 5+ and Forms C+; units 1-3 keep lone-answer tells in 9 questions (pinned lessons; docs/driving-guess-report.md); Form B fixed Nov 25 |
| P7 | On tests he can change an answer until he taps Finish (accidental taps) (Nov 21) | done: knowledge tests and unit tests (drive-test, drive-unit) | done. cases drive-test, drive-unit; the final exam too (case drive-final) |
| P8 | Eli and the parents can see every baseline answer (his pick, the right one, why, the page) (Nov 22) | done: "See every answer" on the Driving page; "His answers" on the Parents page (drive-test) | done. case drive-test |

## Added since Nov 20 (the parent's own decisions; CLAUDE.md and docs/plan-progress.md Decisions)
| # | Request | Date | Status | Verified Dec 7 |
|---|---|---|---|---|
| N1 | The Parents page needs the PIN on every visit, even on a parent’s phone | Nov 27 | built | case unlock (read: asks on entry, Cancel/wrong PIN keeps it covered, back button asks again) |
| N2 | Lessons run Monday to Friday regardless of school days; Eli’s driving lesson stays due Mon-Fri even on days off | Nov 25 | built | tests/daysoff.test.mjs; case days-off (names only; not re-read) |
| N3 | Practice-test pass mark is 80% | Nov | decision | PASS in driving-tests.js; used by every score |
| N4 | The three standard evening checks (kind, listen, no arguing) start Nov 30, 2026; two answers (the boy’s own, no PIN; a parent’s, the final say) | Nov 30 | built | case two-answers (read: matches); test "Rhett & Isaiah: three evening checks..." |
| N5 | Lost game time is grounding, set on the Parents page | Nov | built | tests/grounded.test.mjs; case grounded |
| N6 | A missed chore holds back that week’s game time (school days only) | Nov | built | test "game time a missed chore holds back: school days only" |
| N7 | The final week ends with a long Final exam that fully tests all his knowledge: 176 questions (4 from each of the 44 lessons that have questions; was 160 before Unit 11, Dec 10) | Dec 3 | built; questions closed Dec 8 (contents: keep 160 of the 260 existing questions, parent: advisor's call, advisor: keep; an unfinished exam costs no streak or full day: the row stays required but is marked noStreak, Dec 9) | cases drive-final (answers, Finish, score in view, Parents row, finished screen, checklist label), drive-recover (reload keeps it open; a tap deep in the exam doesn’t scroll); test "the real final exam covers every lesson" |
| N8 | Add a new database path to save the DOT practice-test scores | Dec 3 | built: eli-drive/dot/<date>_<id> | case drive-dot (PIN to save unless the phone was just unlocked, Remove, future date refused, bad-input message, dark mode screenshot); rules line + tests/rules.test.mjs; the Daily backup copies the whole eli-drive chart, so it includes dot |
| N9 | Form F is Progress test 5 (after unit 10) | Dec 2 | built; name kept Dec 8 (parent: advisor's call, advisor: keep) | case drive-form-f |
| N10 | A retake button on a test Eli failed: same questions with small changes and the answers in a new order (parent, Dec 23: shuffle plus rewritten versions; progress tests and unit tests) | Dec 23 | stage 1 built (retake button, answers in a new order, up to 3 tries, best score counts, Parents rows); stage 2 (rewritten versions in driving-variants.js): Forms B-F done (all five Progress tests), unit-test questions done for Units 1-2 (w1, w2); Units 3-11 questions still to do, until then those retakes only reshuffle | case drive-retake; tests/retake.test.mjs |

## Syllabus promises (docs/driving-syllabus.md "Shape of the course")
| Promise | Verified Dec 7 |
|---|---|
| Unit test of 16 questions: 4 from each of the unit’s lessons, never-asked first, then missed | built; tests "unitTestFor" in tests/driving.test.mjs |
| Progress tests every two units, opening after the unit test | built; cases drive-progress, drive-form-c..f |
| A check against Iowa DOT’s own practice test after unit 5 (halfway) | **no build.** The Parents page now takes DOT scores (N8), but nothing prompts for a halfway check; a parent action. Recorded. |
| Backing into every space (family rule) on its own day, labelled as the family’s rule | built (w8d3); the family rule isn’t quizzed as law (checked in the lesson key points) |
| Weekly hazard ride | built (D13) |
| Taking the test at home: apply to proctor about two weeks before the final week | parent action; docs only |
| Final week: two Iowa practice-question videos, DOT’s own practice test twice (three passes at 80%), 5 questions a day | built (w11d1-w11d4); the DOT scores and "N of 3 passes" show on the Parents and Driving pages |
| Topic weights from the 68 DOT stems | recorded in the syllabus; the Form blueprint uses them (checkTests) |
