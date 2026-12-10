# Row 10 design note: driver-assist, starting and shifting lessons (Dec 10, 2026)

Parent (Dec 8): "Yes, eventually. Add it to the road map as a low priority for now. Schedule it towards the end." This note is for the advisor's call; no lesson is written yet.

## What the manual gives us (checked against the PDF page markers)
- **3.3 Advanced Driver-Assistance Systems, pp.26-33.** Never quoted by any lesson or form (scripts/syllabus-coverage.mjs: 3.3, 4.1, 4.2 all "lesson quotes 0, form quotes 0"; w10d4 plans them and cites none).
  - p.26: what ADAS is; "you may be assisted by vehicle safety technologies such as back-up cameras but should not be assisted by vehicle convenience technologies like adaptive cruise control"; Figure 3.2 table of what is permitted for the driving test: warning systems (back-up warning, blind spot monitor, cameras, curve speed warning, detection, forward collision warning, high speed alert, lane departure warning, parking sensors, rear cross-traffic alert) all Yes; assist systems: automatic emergency braking or brake assist, automatic reverse braking, lane keeping assist, left turn crash avoidance Yes; **adaptive cruise control No, automatic parallel parking No**; "you must demonstrate the ability to operate the vehicle in case the technologies require..." (read the sentence to its end before quoting).
  - pp.27-33: back-up warning, blind spot monitor, cameras (rear, sideview, surround view: use with mirrors and head checks), forward collision warning (scans 20 times a second up to 500 feet), and the assist systems.
- **4.1 Starting the Vehicle, p.39:** only "check the vehicle owner's manual for the best starting procedures" (it varies with fuel injection and transmission type). One key point, one question at most: it is not a lesson on its own.
- **4.2 Shifting Gears, p.39:** automatic P-R-N-D-L meanings (and "L"/"3, 2, 1"); manual transmission: clutch with the left foot, shift with the right hand, slowly gas while releasing the clutch; the same process to downshift and to reverse.
- The manual has text for all three, so every point can cite a page. Nothing needs the DOT pages.

## Proposed shape
- **Two lessons**, 5 or 6 questions each (the "at most 7" rule is for units that have a unit test; these have none, so keep them at 6 and let the final exam, which draws 4 per lesson, and the backlog reach the rest):
  1. *Driver-assist technology* (3.3: what each system does, that they don't replace mirrors and head checks, and the permitted-for-the-test table: adaptive cruise control and automatic parallel parking are the two "No").
  2. *Starting and shifting* (4.1 + 4.2).
- **Videos:** look for one short, third-party video per lesson (Iowa-neutral); confirm by oEmbed as for the earlier units, and give each an `iowa` note if it differs from the manual. If none is good enough, ship the lesson videoless (key points + "I've read these", like the practice days). Decide on the build night, not now.

## Placement (the real decision)
Append-only rule: never reorder or remove, add questions only at the end of a lesson. A lesson Eli hasn't reached and the parent hasn't approved may be restructured before it's pinned. Options:
- **A. Append after w11d5.** The Final exam stops being the last lesson; "course finished" moves; the exam would come two days before the end. Worst for the parent's N7 ("the final week ends with a long Final exam").
- **B. Insert two lessons between w10d5 (Unit 10 test) and w11d1 (practice days).** Progress is keyed by lesson id, so inserting by array position is safe for anything saved; the 50-lesson snapshot hash covers indices 0-49 (up to w10d5), so it does not move. The final week stays last. Course length 55 -> 57 days; Eli reaches the Final exam two school days later. Needs: ids that are never reused (use `w10d6`, `w10d7`: unit 10 has no sixth day today, check that `unitStart`/unit logic treats them as a loose tail after the unit test rather than part of unit 10 or 11), and the walk, `checkCourse`, the sittings (Form F opens after w10d5: must still open before these two or after? Keep: after w10d5, unchanged).
- **C. Make them practice-style "bonus" days inside the final week (w11 has four practice days).** Replace nothing; add as `w11d1a`-style ids. Messier ids; rejected.
- Recommendation: **B**, if (and only if) no final-week lesson is pinned/seen by build night; otherwise A with a note to the parent.

## What moves when lessons are added (must be updated in the same commit)
- The Final exam draw: 4 per lesson over non-review lessons: 40 lessons -> 42, 160 -> 168. Everywhere "160" appears: tests/walk.test.mjs (`assert.equal(quiz0.length, 160)`, `stop = 80`), drive-final case ("160 of 160", "of 160 right"), drive-page copy ("160 questions"), the checklist sub-line in lists.js, docs (N7, final-week plan, requirements), Parents row total (computed, fine). Prefer computing the number from `finalExamFor` in tests instead of hard-coding it again.
- "55 lessons" in docs and the walk's day count; the 256/260 question total (becomes 260 + the new questions).
- PINNED_LESSONS: pin the two new lessons once checked; the 50-lesson snapshot should not move (verify, don't assume).
- Stranded pins in the walk (re-run at several wrong-answer rates as on Dec 9).
- Dates: the nightly run ends Fri Jan 15, 2027; Eli reaches unit 10 around Jan 18-Feb at his real pace, so nothing here is urgent for him; the build is a polish item.

## Checks the build night owes (all from the standing rules)
- Fresh blind agent on both whole lessons (answers first), one recheck, pin once; the before/after dump with scripts/walk-dump.mjs: nothing before the insertion point may differ.
- Distractors must be wrong by the manual (no "adaptive cruise control is allowed" tricks that the table doesn't settle; the table is the only source for the test rule).
- Tell the parent: new lessons need their approval if they have a video; videoless ones are ready on the day.

## Open question for the advisor
1. Placement B vs A (and is it acceptable to insert before the final week if the final-week lessons are already pinned in tests/driving.test.mjs?).
2. Build now (two lessons, about one night, nightly slot is free until Jan 15) or leave to a later session? The parent said "low priority, towards the end": everything else in the queue is done.


## Outcome (Dec 10)
Built as a full Unit 11 (w12d1-w12d4 plus the w12d5 unit test) inserted after w10d5, ids w12* (w11* is the final week). The stub probe showed that a 2-lesson tail strands questions behind the draw order; a unit with its own test did not (probe on the real unit: never-asked 0 at every wrong rate). Final exam 4 x 44 = 176. Insertion ruling recorded in CLAUDE.md.
