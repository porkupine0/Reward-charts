// A simulated Eli walks the whole real course (driving-course.js + driving-tests.js) one weekday at a time, using the
// real rules (lessonFor, dueOn, quizFor, openSittings) and writing progress in the same shapes drive-page.js saves:
//   approved/<lesson> = day, watched/<lesson or sitting> = day, answers/<qid>/<lesson or sitting> = { ok, pick, on, n },
//   done/<lesson> = day.  Run 1: every answer right. Run 2: every 4th answer wrong (by count, not random).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { walk, FINAL_LEN, D, C, T, lessons, dayStr, nextWeekday } from './walk-sim.mjs';

for (const [name, wrongEvery] of [['every answer right', 0], ['every 4th answer wrong', 4]]) {
  test('simulated Eli, ' + name + ': the whole course in order, one lesson per weekday, sittings once, nothing stranded behind a wall', () => {
    const { P, log, stranded, strandedTotal, beforeFinal } = walk(wrongEvery);
    assert.equal(Object.keys(P.done).length, lessons.length, 'every lesson finished');
    const dates = lessons.map((l) => P.done[l.id]);
    assert.deepEqual(dates, [...dates].sort(), 'finished in course order');
    assert.equal(new Set(dates).size, lessons.length, 'one lesson a day');
    assert.equal(log.days, lessons.length + 1, 'one lesson a weekday, plus the extra day the final exam took');
    dates.forEach((d) => assert.ok(![0, 6].includes(new Date(d + 'T12:00:00Z').getUTCDay()), d + ' is a weekday'));
    assert.deepEqual(Object.keys(log.opened).sort(), T.SITTINGS.filter((s) => s.id !== 'base').map((s) => s.id).sort(), 'every sitting opened exactly once');
    log.approvals.forEach((id) => assert.ok((lessons.find((l) => l.id === id).videos || []).length, id + ' approved without a video'));
    assert.equal(log.finalIds.length, FINAL_LEN);
    // the number of never-asked questions is pinned: it moves only when the question draw or the course changes
    console.log('# stranded (' + name + '): ' + strandedTotal + ' ' + JSON.stringify(stranded));
    console.log('# never asked before the final exam (' + name + '): ' + beforeFinal);
    assert.equal(strandedTotal, STRANDED[wrongEvery][0]);
    assert.equal(beforeFinal, STRANDED[wrongEvery][1]);
  });
}
// Dec 8: w10d4 got an 8th question (w10d4q8, appended: the lesson was already pinned). Whenever he misses answers (checked Dec 9 at every
// 2nd to 7th and every 10th answer wrong, with and without missed days and late approvals) the unit test backlog fills with missed questions, so
// q8 is first asked in the final exam (the only such question; never left unasked at any rate tried). Its key point teaches the fact.
const STRANDED = { 0: [0, 0], 4: [0, 0] }; // [never asked at all, never asked before the final exam]

// Variants: he skips every 3rd weekday (a missed day just waits: the same lesson is next), and a parent who approves a
// video lesson only after he has looked at it (so each video lesson costs a day). Same checks as above except the day count.
for (const [name, opts, wrongEvery] of [['every 3rd weekday missed', { missEvery: 3 }, 0], ['approvals a day late', { lateApproval: true }, 4], ['missed days and late approvals and every 4th answer wrong', { missEvery: 3, lateApproval: true }, 4]]) {
  test('simulated Eli, ' + name + ': still finishes in order, sittings once, the exam survives a break', () => {
    const { P, log, strandedTotal, beforeFinal } = walk(wrongEvery, opts);
    assert.equal(Object.keys(P.done).length, lessons.length, 'every lesson finished');
    const dates = lessons.map((l) => P.done[l.id]);
    assert.deepEqual(dates, [...dates].sort(), 'finished in course order');
    assert.equal(new Set(dates).size, lessons.length, 'one lesson a day');
    assert.deepEqual(Object.keys(log.opened).sort(), T.SITTINGS.filter((s) => s.id !== 'base').map((s) => s.id).sort(), 'every sitting opened exactly once');
    assert.equal(log.finalIds.length, FINAL_LEN);
    console.log('# variant ' + name + ': stranded ' + strandedTotal + ', before the final ' + beforeFinal);
  });
}
