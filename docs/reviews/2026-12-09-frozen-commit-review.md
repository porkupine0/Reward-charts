# Independent review of frozen commit 2cd5b9d (Dec 9, 2026)

Three fresh read-only agents, one lens each (behaviour, rules and write paths, recheck of the Dec 8 additions). Raw findings below, unedited; triage is in docs/plan-progress.md (row 9b) after the advisor reviews it.

## Lens 1: behaviour at phone width

# Lens 1 review: behaviour at 375px on the stand-in (commit 2cd5b9d)
Scripts live in /tmp/claude-0/-home-user/cc088d5a-c8a1-591c-8368-376a5609c419/scratchpad/r/ (common.js = seed helpers, a2/a3/a4/b1/b2/c1-c3 *.body.js).
Run any of them with: `bash <scratchpad>/r/run.sh <scratchpad>/r/a3.body.js`.
It needs `python3 -m http.server 8799` running in <scratchpad>/rev1. Screenshots land in r/*.png.
Eli's seed: lessons through w11d4 done and approved, baseline and progress tests answered, chores ticked. Dates are Feb 15 to 23, 2027.

## Ranked findings

1. **The Parents page says nothing about an untaken or half-done final exam (parents.js:158-175).**
   - `units` only lists lessons that are in `dv.done`. So on Fri Feb 19 with the exam untaken, and with 4 of 160 answered, "Test scores" shows only Unit 1..10 rows and the Hazard ride. There is no Final exam line, no "not started" and no "in progress, n of 160".
   - The permit-test sittings do have "not started" and "in progress" rows. The exam is the one test that lacks them.
   - Now that the checklist row is optional, nothing flags it to a parent either: no required item is left undone and no streak is lost.
   - A parent would only learn it was never taken by noticing a missing row.
   - Repro: a3.body.js, sections "Fri untaken", "Fri partial" and "Mon, still untaken" (the PARENTS testscores line has no "Final exam").
   - What the existing test misses: tests/browser/cases/drive-final.body.js only checks the parents row after Finish.

2. **The drive page still says the exam is required (drive-page.js:80).**
   - Eli sees: "...it stays due each school day until you finish."
   - The checklist row beside it says OPTIONAL and nothing explains why. The row subtext (lists.js:203) is unchanged.
   - The same copy appears at 375px on drive.html when the exam is open (a3, "DRIVE today").
   - Contradictory wording for a 14-year-old, and the parent's Dec 8 decision is not visible to him.
   - The existing test checks only the OPTIONAL label.

3. **Nothing on Eli's side points to the exam once his required items are done.**
   - Code reading: `progress()` skips `opt`, so the After-school count, the "All done!" badge and the cheer toast ignore the exam. The count shows "x of N" without it.
   - Game time is also unaffected. I did not drive the full tick-everything path end to end, because the reading and meds chips block a script.
   - kid.html's Driving card says "Today's lesson is ready" on exam day (kid.js:51), never "Final exam".
   - On Friday the row sits at the bottom of the After-school list, below Typing and Swim (lists.js:195-203).
   - The path exists: the row links to drive.html and shows "Open ->". But nothing nags, so the exam can quietly stay untaken.
   - It reappears on Mon-Fri only. On Saturday there is no row, and the kid card and drive page say "Next lesson Monday" / "See you Monday" (a3, "Sat").
   - Repro: a3.body.js, a2.body.js.

4. **"Not able to do it?" is offered on the optional exam row (checklist.js:89).**
   - Tapping it saves `~skip`. A pending "Driving: final exam Fri Feb 19 / Approve / Not OK" then shows in the Parents "Not able to complete" list.
   - That is an approval chore for something that costs nothing.
   - Even after the tap, the drive page still says "stays due".
   - Repro: a4.body.js.

5. **The OPTIONAL tag stays on the row after the exam is finished, and on past days.**
   - Example: Mon Feb 22, exam done, shows "[x] Driving: final exam OPTIONAL".
   - A Friday viewed after a Monday finish shows an unticked optional row (a3, past Friday).
   - Cosmetic. I only observed this with a stored `done` date and no answers, which also made the score read "0 of 0 (0%, below the 80% pass mark)". That is an artificial state, so the 0 of 0 is not a finding.

6. **Parents page PIN, DOT form.**
   - The gate itself works: it is covered on reload, a wrong PIN shows the "didn't match" message, and the page stays locked until the right PIN is entered (b1).
   - Both DOT saves (21/25, then 18/25) went through with no PIN dialog.
   - Cause: parent.js:105 unlocks the phone for UNLOCK_MIN minutes after the page-level PIN. `askParent()` in the DOT handler is not `always`.
   - So "PIN each save" only holds after that window or on a phone not yet unlocked. This looks like design, but it is not what the lens prompt assumed.
   - Also: a future date (2027-03-30) is accepted and counts toward "2 of 3 passes". There is no bound on the date (parents.js:213).
   - `dotdate` is set once at load (parents.js:209), so a page left open overnight would file tomorrow's score under yesterday. UNCONFIRMED: my script overwrote the field.
   - The form field clears even if the save is queued offline. Not tested.

7. **Grounding on a driving day.**
   - It only zeroes game time and shows "Grounded from electronics today". Driving and Typing (both `computer: true`) stay open and unlocked (b2, "GROUNDED Wed").
   - Probably intended, since the driving lesson is not game time. It is not stated anywhere, so ask the parent.

8. **A skipped or late day.** Behaves as the code says.
   - A day skipped on Tue and done late on Wed leaves Tue's required row unticked forever, and Wed shows it ticked (b2).
   - The Parents "Done" button is correctly hidden for derived rows.
   - There is no "finished late" label on either day.

## Checked and fine
- Dark mode and large text on drive.html, the checklist and the Parents page (c1/c2/c3).
  - No text below 4.5:1 contrast. This is an automated check of computed colours on the exam page and the checklist.
  - No horizontal overflow at 100%, 130%, 160% or 200% root font size. An earlier 137px overflow came from my double-scaling (html and body both at 200%), not from the app.
- Final exam on a no-school Monday (Feb 15): the row and the page still appear. This matches the Nov 25 rule.
- The day after the exam is taken shows "Course finished!". Saturday shows "See you Monday".
- Not covered: real iOS Dynamic Type, and the exam with all 160 answered.


## Lens 2: rules and database write paths

# Lens 2 (rules) review, commit 2cd5b9d

Baseline: `node --test tests/*.test.mjs` in a copy: 130/130 pass. Browser suite not run.

## Findings

1. **Ball Master reset and start date have no PIN (breaks "every parent-only action through askParent")**
   - soccer.js:128-132 (`$('reset').onclick`): only a `confirm()`, then `save(ID,'weekPrize',null)`, `champion`, `cashed` (the parent's cash-in record) and `start`. soccer.js:127 `$('start')` change writes `start` with no PIN either.
   - Isaiah can wipe the "cashed in" dates (the prize shows owed again) and move the challenge start, which changes which days count.
   - Repro: open isaiah.html, tap "Start a new 4-week challenge", OK. No PIN dialog. Or read soccer.js:128-132 next to soccer.js:138 (cash-in uses askParent).
   - The tests/rules.test.mjs paths are all writable, so nothing flags this.

2. **Un-picking a trial prize silently erases the parent's "paid" mark (no PIN)**
   - trials.js:175-178: choosing "Pick a prize..." runs `save(ID,'paid/'+key,null)`. The select is never disabled once paid (trials.js:91-96).
   - The boy can also change `pick/` after the parent cashed it in. Same pattern in soccer.js:124-125 (`select[data-path]` after `cashed`) and weekly.js:193/201 (reward/prize picks after `given`).
   - Repro: parent marks paid; Eli reopens trials.html, sets the select to the blank option. The cash-in is gone.

3. **A boy can undo a parent-approved excuse (no PIN)**
   - checklist.js:112 shows Undo when the value is EXCUSED. checklist.js:566-567 and 588-589 save null for `undo` without askParent.
   - A parent's approval is revoked by the boy. It hurts him (the item becomes undone), so low severity.
   - Repro: approve an excuse, then tap Undo on the child page.

4. **tests/rules.test.mjs "every save() is covered" is close to vacuous**
   - It only matches `save('literal-chart'` (the regex at the last test), and checklist.js, drive-page.js, run.js and soccer.js all call `save(ID, ...)`. It also checks only the chart name, not the sub-path.
   - Repro, run in the scratch copy: append `save('eli-drive','brandnew/x',1);` to parents.js, then run `node --test tests/rules.test.mjs`. It gives 4 pass, 0 fail, though `charts/eli-drive/brandnew/x` has no rule.
   - The WRITES list is hand-kept, so a new path is only caught if a person remembers to add a line.

5. **Frozen-lesson test cannot tell "append" from "edit" once re-pinned**
   - tests/driving.test.mjs:353-361 compares a sha256 of each lesson group's whole JSON. Row 9a (commit 8a6bd95 then 64f9a11) appended key points to w5d3, w8d4 and w10d4 and the hashes were regenerated.
   - I checked the diff by hand: it is append-only (the only other changed line is a comma). The test cannot do that check, and the same re-pin would also hide a reorder or edit.
   - scripts/walk-dump.mjs only dumps which question ids are drawn, not their text, choices or answer index, so it cannot prove "nothing earlier changed" either.
   - A cheap guard is a stored list of question ids per lesson, checked in order as a prefix.

6. **Final exam row is optional with no date gate (low, theoretical today)**
   - lists.js:203: `opt: ... || !!due.lesson.final` applies to every day `dueOn` returns the final, including past days. The "past days don't change" rule says changes get a `STARTS` entry.
   - Today it is harmless: the final is far off (2027) and `dueOn` depends on his progress. If Eli ever finishes the final on a past day, that day flips from required to optional. tests/app.test.mjs:706 checks only the new behavior with a synthetic course, not past-day stability.

7. **The PIN locks the app's screens, not the database (design limit, known).** Details deliberately not repeated in this public repo. Recorded, no change.

## Rules with no break found
- **School days from the calendar:** every school check goes through `isSchoolDay` or `noSchoolTomorrow`. `GAME.days` is Monday to Friday by design ("Game time is still earned" on days off, plan-progress Nov 24).
- **Evening checks:** `self_*` is read only for display and `allGoodValue` (lists.js:548, 562). `gameDay` reads only `c[k.key]`.
- **Parents page lock:** `parents.html` ships `body class="parents locked"`, `style.css:769-770` hides the content, and `askParent({always:true})` runs on open, `pageshow` and `visibilitychange`.
- **Chore lists:** matching is trim plus lowercase, not strictly "exact". It is self-consistent between `lists.js:77` and `stepKey`.
- **STARTS:** present for the new items. The drive row is gated by progress data.

## Database write paths (all `save()` goes through `api.set` at store.js:149)
Every path below has a rule and a WRITES example. The two paths the rules test lacks are noted at the end.

| File | Paths |
|---|---|
| checklist.js | `routines/days/<d>/<kid>/<key>`, `parts`, `bedTimer[/end]`, `mornTimer`, `lightsAt`, `mMedsAt`, `readyAt`, `wokeAt`, `mCandyGiven`, `weekly/<kid>/<k>/<cycle>`; `isaiah/touchDays/<d>` |
| parents.js | `eli-drive/dot/<d>_<id>` (add and delete, both askParent and `isLive`), `routines/{days,carry,game,grounded}`, prune (`routines/days/<old>` set to null); `eli` and `trombone` weeks via `data-path` |
| weekly.js | `<chart>/weeks/<w>/checks/<row>/<i>`, `reward`, `given`, `months/<m>/{prize,given}`, `routines/game`, `routines/days` |
| drive-page.js | `eli-drive/{watched,rides,answers/<q>/<sid>,approved,done}` |
| run.js | `eli-run/days/<d>/{items/<k>,effort,time,miles,note}` |
| trials.js | `eli-trials/{trials/<id>,paid,pick}`, `eli-run/days/<d>/items/run` |
| soccer.js | `isaiah/{start,touches,touchDays,weekPrize/<n>,champion,cashed/<k>,juggle/<n>}` |
| settings-page.js | `config/{chores,showers,lights,game,grace,checks,rewards,prizeLevels,choreSteps,history/<date>}` |
| parent.js | `settings/{pinHash,pin}` |

- **`dot` path:** `eli-drive/dot/$try` is covered by the rules and WRITES line. `PROTECTED` includes `charts/eli-drive/dot`. The dot form validates date, right and total, and the inputs are `required`.
- **Test gap:** PROTECTED omits `charts/eli-drive/watched` and `charts/eli-drive/rides`, which the rules do protect.

## walk-sim.mjs / walk-dump.mjs
- The sim hand-builds progress objects in drive-page.js's shapes. It never runs drive-page.js or lists.js, so a bug in what drive-page.js saves, or in the final exam's checklist row, is not covered.
- The `160` and `80` figures are hard-coded.
- walk-dump behaves as described in its header, with the limit in finding 5.


## Lens 3: recheck of the Dec 8 additions

# Lens 3 recheck (driving-course.js @ 2cd5b9d). Record only; nothing edited.

## (a) New questions
- w5d3q7 (line 477): key correct (p49 "both headlights ... visibility is 500 feet or less (fog, heavy rain, snow)"). Distractors clearly wrong. Quote verbatim (p49, line breaks only). Why is on p49. Stem restates the 500 ft threshold and says "even at noon", so the answer is guessable; not an error. Lesson is "Turning and signaling" but q7 is a headlight question (topic fit only).
- w5d3q8 (479): key 300 ft correct for 55 mph (p43). 100 is the other branch, 500/1,000 not in manual. Stem does not give the answer away. Quote 'you must signal at least 300 feet before you turn' is verbatim on p43; why also on p43 and covers both branches. No problem.
- w8d4q7 (773): key correct (p21). Distractors wrong; "In the middle of the shoulder" is the weakest (p21 also says "far enough from any travel lane") but still wrong. Stem "you must park on the roadway" closely echoes p21 "If you must park on a roadway", so it leans on the key wording; the answer is not stated. Quote verbatim p21 (line break "park / your vehicle"). Why on p21. No problem.
- w10d4q8 (980): key correct (p24). "Shorter distance", "better grip" and "save fuel" are contradicted by p24 ("increase your stopping distance", "reduce fuel economy"). Why is on p24; it is a paraphrase that skips "cause faster tire wear, reduce fuel economy" but nothing it says is wrong. Quote verbatim p24. No problem.

## (b) New key points
- w5d3 signal distance (458): fully supported p43. Cited quote only covers the 300 ft half. No problem.
- w5d3 headlights (459): "Headlights on from sunset to sunrise, or whenever you can see 500 feet or less (fog, heavy rain, snow). Wipers on means headlights on." Page 49 calls wipers "A good rule of thumb to turn your headlights on whenever you turn your windshield wipers on"; the key states it as a flat rule. Minor overstatement. Cited quote covers only the wipers sentence, not the 500 ft part (same page). Fix candidate: "Wipers on: turn headlights on (a good rule of thumb)".
- w5d3 horn (460): "Use your horn when a pedestrian or bicyclist seems to be moving into your lane." p49 lists this as one of 7 horn uses; wording reads as the only one. Not contradicted. Quote verbatim, including manual's "bicyclists" typo.
- w5d3 hazard lights (461): supported p49 ("If possible, safely move your vehicle off the road...Turn on your emergency hazard lights"). No problem.
- w8d4 (756): supported p21 ("as far away from traffic as possible. If there is a curb, park within 18 inches of the curb or closer"). No problem.
- w10d4 worn tires (957): supported p24 (stopping distance, hydroplaning). Quote covers only stopping distance; hydroplaning is in same sentence. "unbalanced" fine. No problem.

## (c) Whole lessons
- w5d3 q1-q6, w8d4 q1-q6, w10d4 q1-q7: every key and distractor checked against pp43, 21, 24, 25, 62, 64. No contradiction found. No stem duplicates another stem in its lesson (w5d3q1/q2/q8 are all about signaling but ask different things).
- w10d4 key 2 (p25 garage), key 3 (p62 brake failure order), key 4 (p64): supported. Key 4 "stop in a clear area out of traffic" is a mild paraphrase of "clear area...not the travel lane"; fine.

## Overlap with knowledge-test forms (driving-tests.js)
- tA16 (line 51) and tF18 (325) test signal distance: both ask the "45 or less/40 mph -> 100 ft" branch. The lesson key point and w5d3q8 explanation state the full rule. w5d3q8 asks the 300 ft branch, so no form answer is stated in a stem; it is in the key and explanation.
- tA18 (55) "visibility 500 feet or less": answer appears word for word in w5d3q7 stem, key and explanation.
- tD17 (215) "wipers on" rule of thumb: answer is in w5d3 key (no lesson question asks it).
- So all four form facts are now taught in w5d3. Forms are recallable from the lesson, but that is the lessons' purpose (same manual facts). Only the tA18 stem restates its answer text. Not an error; flag only if forms are meant to test material not shown as a stem.

## Triage (Dec 9, after the advisor's review of the findings)

Fixed the same night:
- Lens 1 #4, #5 and the root cause of the "optional" row: the final exam row is a normal required row again, marked `noStreak`; `dayFull` (streaks.js) and the history calendar skip it, nothing else does. Unit test checks `dayFull` and `dayStreak`; browser case drive-final reads the page (no "optional" tag, no "All done!", a 2-day streak with the exam untaken).
- Lens 1 #2: the drive page and the row's sub-line say it stays due but never costs the streak.
- Lens 1 #1: the Parents page shows the waiting final exam ("not started" / "in progress, N of 160 answered").
- Lens 1 #6: a future date on the DOT score form is refused (drive-dot case). "PIN each save" was wrong wording: like every parent action, a save inside the unlock window doesn't ask again; wording fixed in the case and requirements.
- Lens 3: the headlight key point now says "A good rule of thumb: wipers on, headlights on" (unit 5 re-pinned). Fresh recheck: all facts are on p.49 and the quote is verbatim from "turn your headlights"; the reviewer noted the card does not say "Iowa law requires" for the sunset and 500-foot part (an omission, not an overreach; w5d3q7's explanation says it): recorded only.
- Lens 2 #4: the rules test now reads each `save(<chart>, '<path>'...)` (including `const ID = '...'` charts) and needs a WRITES line under that path; the reviewer's repro (`save('eli-drive','brandnew/x',1)`) now fails it. Paths built from variables are counted (about 35) and capped. `eli-drive/watched` and `eli-drive/rides` added to the protected list and `rides` to WRITES.
- Lens 2 #7: cut to one line in this public repo (a known design limit: the PIN locks the app's screens, not the database).

Asked of the parent, not changed (default: stays as it is): lens 2 #1 (Ball Master "Start a new 4-week challenge" has only a confirm box and wipes the weekly prizes and the cashed-in record; reproduced Dec 9: no PIN dialog, `weekPrize` and `cashed` cleared) and #2 (Time Trials: un-picking a prize clears the parent's "paid" mark with no PIN, trials.js 175-178, read from the code; the weekly and monthly pick buttons in weekly.js change only the pick and leave the "given" mark, so they can drift out of step but wipe nothing).

Recorded only: lens 1 #3 (the kid page still says "Today's lesson is ready" on exam day; the checklist row and the count now do the pointing); lens 2 #3 (a boy can undo an approved excuse), #5 (the frozen-lesson hash cannot tell an append from an edit once re-pinned; walk-dump records ids only), #6 (the final exam's `noStreak` has no date gate; no past day can have the exam due); lens 1 #7 (grounding doesn't touch driving or typing; probably intended), #8 (no "finished late" label); lens 3: the w5d3q7 stem restates the 500-foot condition (it states the condition, not the keyed choice) and the horn key point names one of seven uses (narrow, not wrong); tA18's 500-foot fact now appears in a lesson stem (same manual, fine).
Not covered by the review: real iOS Dynamic Type, and the exam with all 160 answered on an untouched database.
