# Final week (unit 11): design plan (Dec 3, 2026, 00:30 UTC; slice (a), the practice-day type, built 06:48 UTC)

Written after units 8-10 and Forms E and F were pinned. **Not built.** The next nightly run builds it in the order
below, with the advisor before starting and at sign-off. Source of the course shape: docs/driving-syllabus.md
(row 11, "Final week") and the Work queue row 9.

## What the syllabus says
- Days 1-4 each end with 5 in-app questions, his missed ones first, plus:
  - day 1: video yrIxUbBuB7Q (13:50, third-party Iowa practice questions: answers may be wrong or not Iowa; needs an Iowa note);
  - day 2: Iowa DOT's own online practice test (no video);
  - day 3: video owwsk636beU (11:48, Iowa road signs, third-party: same note);
  - day 4: Iowa DOT's online practice test again (no video).
- Day 5: the **Final knowledge test (a new form)**.
- He needs three passes at 80% or better on the DOT practice test before booking the real one.

## Built Dec 3 (parent's request): the Final is a comprehensive exam. Form F stays Progress test 5 unless the parent says otherwise
The parent asked (Dec 3) for "a comprehensive and long test for the final week that fully tests all of his knowledge". Built: `w11d5` is the **Final exam** (`final: true`, a review lesson, the last lesson): `finalExamFor` takes 4 questions from each lesson that has questions (160 over 40 lessons until Unit 11 added four on Dec 10: now 176 over 44, in course order; missed first, then never asked, then least recent). It reuses the unit-test screen (answers change until Finish). Parents page: score, percent, pass mark and the 5 lessons he missed most. Constant `FINAL_PER_LESSON` (driving.js) sets the length. Form F stays sitting `p5` until the parent answers (answered Dec 8: stays p5). The exam uses 160 of the 260 lesson questions (256 until Dec 8, when row 9a appended four) and NO new ones; the Nov 18 decision said the final is "all new questions", (answered Dec 8: keep as built, advisor's call). Dec 8 (parent: "Nah" to the streak cost): the exam row stays a normal required row but is marked noStreak, so an unfinished exam costs no streak or full day (Dec 9 correction: Dec 8's first build made it "optional", which was too wide). "159 of 160 answered" gives no pointer to the missing question (known, not fixed).

### (Open question) Is Form F the Final?
Form F (25 questions, pinned Dec 2) was built as sitting `p5`, "Progress test 5", opening after the Unit 10 test
(the parent said yes to that on Dec 2, reading it as a progress test). The syllabus says the **Final** is the last
form, at the end of the final week. Forms A-F are six forms: baseline, four progress tests (B-E), and the Final (F).
Options:
1. **(Recommended)** Make Form F the Final: change its sitting to `{ id: 'final', form: 'F', title: 'Final knowledge test', after: 'w11d5' }`.
   Form F's pin covers `FORMS.F` only, so the sitting edit doesn't touch the pin. Change the browser case drive-form-f
   (its fixed date and finished lessons) to match, and the sitting title in the tests that name `p5`.
**Closed Dec 8:** the parent said "whatever the advisor recommends"; the advisor said keep Form F as `p5`, "Progress test 5" (the course now has its own Final exam on w11d5, so a second "final" would confuse Eli; B-F reads as one series). The syllabus line about a Final form is met by the w11d5 Final exam.
2. Keep it as Progress test 5 and write a seventh form for the Final. Costs a full build, check and recheck.
Do not change the sitting until the parent answers (asked in the Dec 2 report). Default until they answer: **Form F stays `p5`**. (Dec 3 correction: an earlier line here said to build option 1 on silence; the parent never answered that, so don't.) Day 5 and the end screen wait for the answer.

## What has to change in the code (seams found Dec 3)
1. **driving.js `checkCourse`:**
   - Every 5th lesson must be a review (`shouldReview`); a non-review needs 5+ questions, a video and 2 key points.
   - Final-week days 1-4 have no questions of their own and days 2 and 4 have no video, so they need a new lesson
     flag, say `practice: true`: no own questions or key points, 0 or 1 video, and the daily quiz comes entirely from
     finished lessons.
   - The `practice` lessons must still be one per day, ids `w11d1`-`w11d4`, and the id check, video checks and
     "no lone tells" tests must skip an empty question list (they already do for reviews).
2. **driving.js `quizFor`:** it takes 3 questions from the lesson itself and the rest from finished lessons; for a
   `practice` lesson all 5 come from finished lessons (missed ones first). The review branch already does this for the
   unit test, so reuse its pool code with `size = 5`. Add a unit test: a practice lesson returns 5 questions, none from itself.
3. **driving.js `lessonFor`:** `unitStart` walks back to the previous review, so the final week is one unit (`w11d1`-`w11d5`);
   check the "ready" status and the 2-day approval rule still work with practice lessons.
4. **Lesson `w11d5`:** a review (lesson 55). Its unit test would draw 4 questions from each of `w11d1`-`w11d4`, which have none. Make
   `w11d5` the day of the Final sitting instead: `unitTestFor` returns [] for it, the Driving page shows the Final
   sitting for that day, and finishing the Final finishes `w11d5`. Check `testDoneOn` and `openSittings` for this.
5. **drive-page.js and parents.js:**
   - The Parents page gets a **DOT practice-test score entry** (date and score out of 25, for each of days 2 and 4 and any extra tries),
     stored under `eli-drive/dot/<date>` = { right, total } through `askParent` (parent PIN).
   - New database path: it needs a rule in `database.rules.json` and a line in `tests/rules.test.mjs`.
   - The parent must republish rules for it to save once rules are applied (none have been since Nov 18: "no changes to
     database": **ask the parent before adding a path**; if they say no, DON'T build the score entry (question history is read from the `answers` path, so scores must not go there); just have the parent open the DOT test and tell the day's key point).
   - The Driving page shows "3 passes of 80% to book the real test", counting entered scores of 20 or more.
6. **End-of-course state:** after `w11d5` and the Final, the Driving page shows a finished screen (score of every sitting, the DOT
   passes, a "book the real test" reminder, and nothing more due). Also a browser case.
7. **A simulated Eli walk** (the Work queue item): a test that steps through all 55 lesson days with real functions,
   answering all questions right, then with 1 in 4 wrong, and checks nothing is stranded (every lesson reachable, every
   question asked at least once, every sitting opens once).

## Order
1. Ask/decide the Form F question (above); 2. `practice` lessons in checkCourse and quizFor with unit tests;
3. `w11d1`-`w11d5` in driving-course.js (two third-party videos with Iowa notes, two no-video days);
4. the Final sitting; 5. DOT score entry on the Parents page (after the parent's OK on a new path); 6. the end screen; 7. the
simulated walk; 8. the fresh blind check of anything with questions (only Form F, already done) and the usual
stamp, tests, browser cases and screenshots at phone width.

## Status (Dec 3)
- DONE: the `practice` lesson type (steps 1-3, checkCourse, lessonFor, dueOn; quizFor needed no change); w11d1-w11d4 in driving-course.js; browser case drive-practice.
- DONE Dec 3: w11d5, the comprehensive Final exam (160 questions then; 176 since Unit 11) with its tests, browser case drive-final and the Parents-page score and weakest lessons.
- DONE Dec 3: the Parents-page DOT score entry (the parent OK'd the new path `eli-drive/dot`).
- DONE Dec 4: the simulated walk (55 days then; 60 since Unit 11) (tests/walk.test.mjs).
- NOT BUILT (plan items dropped or deferred): the finished screen is the short one ("Course finished!" plus the DOT passes line once a score exists); the plan's per-sitting scores and "book the real test" reminder on it were not built. The Parents page already lists every score.

## Facts for the practice videos
- yrIxUbBuB7Q and owwsk636beU are third-party and unwatched: each carries only the general caution (not Iowa DOT's quiz; where it disagrees with the manual, the manual wins) and sits on the parent's preview list.
- The DOT practice test link is the parent's to open; the app just says "Do Iowa DOT's practice test today" and takes the score.
