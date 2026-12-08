# Review 3: bugs, UI, missing features, regression (Dec 7, 2026)

Scope set by the advisor: CI already reruns every unit and browser test on each push, so tonight went to what the suite could not see. Nothing here changed a lesson or form, and no new database path was added.

## Result in one line
No bug found that the boys or parents can hit. Four new browser checks and three new walk variants were added; nothing in the app changed tonight except tests, docs and the requirements trace.

## 1. Requirements trace (docs/requirements.md)
Every line of the Nov 20 list now has a "Verified Dec 7" cell; nine new lines (N1-N9) cover the parent's decisions since (PIN on every visit, lessons Mon-Fri on days off, the three standard checks, grounding, the final exam, the DOT score path, Form F). The syllabus's "Shape of the course" promises are traced the same way. Where a test was opened and its header read, the cell says "read"; where only the test's title matches, the cell says so.
Corrections found while tracing:
- R10's proof named the `eli-days` case, which checks his plan boxes, not excuses; the unit tests "not able to: Eli" and "not able to complete..." are the proof.
- C8's proof named a "chart-vs-checklist" test that doesn't exist; the real tests are "charts: from Nov 16 every box on every chart comes from the checklist" and "every required box is backed by a required checklist item".
- C3 predates the three standard checks (Nov 30): updated.
- C10 (Isaiah done by 8 on Thursdays; Eli's 30-minute shower) and D1 (Eli's typing) have no test naming them. Not re-verified; low risk (settings tests cover bedtimes by date).
- **Promise without a build:** the halfway check against Iowa DOT's own practice test after unit 5 (syllabus). The Parents page now takes DOT scores, but nothing prompts for the halfway check; it stays a parent action. Recorded.

## 2. Targeted checks on this week's code (new browser case drive-recover)
- `finishLeftovers` after a closed page: a practice day with "read" and all 5 answers and no `done` finishes itself on reload and shows as done; a final exam with every answer and no Finish tap is **not** finished by a reload and still shows Finish. Both pass.
- Scroll: a real tap on question 101 of the 160-question exam leaves it where it was on the screen. Passes.
- Excuses (D12): the checklist on the exam day offers "Not able to do it?" on the driving row, and the excuse is keyed to the day's driving item, so it works the same on practice days and the exam day. Asserted. (So an unfinished exam day can be excused; this belongs with the parent's open question 2 about streak cost.)
- Dark mode of the DOT form (`.dotform` sets no colours): screenshot (tests/browser/.out/dot-dark.png) read: text, Remove and the inputs are legible; the Save score button is dark navy on a dark card, readable but low contrast. Recorded, not changed.
- Backup: `scripts/backup.sh` copies the whole `eli-drive` chart, so `eli-drive/dot` is in the Daily backup. The prune only touches old checklist days.

## 3. Regression the suite doesn't do
- **Date sweep** (new case drive-sweep): a first run over 8 dates (Dec 7, Dec 25, Dec 26, Jan 1, Feb 19, May 28, May 29, Aug 15) x 12 pages x empty and seeded databases plus the Parents page (208 loads) had no page or console errors; it took 2.4 minutes, too slow for CI, so the committed case keeps 4 dates (Christmas, a Saturday, the final exam day, May 29) x 6 pages x both databases plus the Parents page (56 loads). *Dec 8: proven that a page error fails a case (a deliberately injected script error produced "PAGEERROR deliberate boom" and a FAIL), so "no errors" above is a real result, not an assumption.*
- **Walk variants** (tests/walk.test.mjs): every 3rd weekday missed; approvals a day late; both together with every 4th answer wrong. All finish in order, each sitting opens once, the exam survives a break. **Never-asked questions: 0 in every run**, and 0 before the final exam. `quizFor` was not touched.
- **Other sessions' features** ("Not able to do it" on most boxes; "Not checked off this week"): the driving row's excuse and the existing drive-excuse and owed-excuse cases pass on the current main (CI green on Dec 6).

## 4. Recorded, not fixed
- The Save score button's contrast in dark mode.
- The halfway DOT check has no app prompt.
- Units 1-3 lone-answer tells (pinned lessons).
- The unit-4-day-4 ordering warning from review 2.
- Review 1-2 content gaps: queued as row 9a (start by Dec 11, land by Dec 14).
