// A simulated Eli walks the whole real course (driving-course.js + driving-tests.js) one weekday at a time, using the
// real rules (lessonFor, dueOn, quizFor, openSittings) and writing progress in the same shapes drive-page.js saves:
//   approved/<lesson> = day, watched/<lesson or sitting> = day, answers/<qid>/<lesson or sitting> = { ok, pick, on, n },
//   done/<lesson> = day.  Run 1: every answer right. Run 2: every 4th answer wrong (by count, not random).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const V = JSON.parse(readFileSync(new URL('../version.json', import.meta.url))).v;
const D = await import('../driving.js?v=' + V);
const C = await import('../driving-course.js?v=' + V);
const T = await import('../driving-tests.js?v=' + V);
const lessons = C.LESSONS;

const dayStr = (t) => new Date(t).toISOString().slice(0, 10);
const nextWeekday = (t) => { let n = t + 86400000; while ([0, 6].includes(new Date(n).getUTCDay())) n += 86400000; return n; };

function walk(wrongEvery, opts = {}) {
  const P = { approved: {}, done: {}, answers: {}, watched: {} };
  let counter = 0, t = Date.UTC(2026, 10, 20, 12); // Fri Nov 20: the baseline is taken, lessons start Monday
  const log = { approvals: [], opened: {}, finalIds: [], days: 0 };
  const put = (qid, sid, q, key) => {
    const pick = wrongEvery && counter % wrongEvery === wrongEvery - 1 ? (q.answer + 1) % q.choices.length : q.answer;
    counter++;
    const n = Object.values(P.answers).filter((a) => a[sid]).length + 1;
    P.answers[qid] = Object.assign(P.answers[qid] || {}, { [sid]: { ok: pick === q.answer, pick, on: key, n } });
  };
  const takeSittings = (key) => {
    D.openSittings(T.SITTINGS, P, key).forEach((s) => {
      if (s.id === 'base' || P.watched[s.id]) return;
      assert.ok(!(s.id in log.opened), s.id + ' opened twice');
      log.opened[s.id] = key;
      assert.ok(!s.after || P.done[s.after] <= key, s.id + ' opened before its lesson ' + s.after + ' was finished');
      T.FORMS[s.form].forEach((q) => put(q.id, s.id, q, key));
      P.watched[s.id] = key;
    });
  };
  // the baseline (Form A), before any lesson
  T.FORMS.A.forEach((q) => put(q.id, 'base', q, dayStr(t)));
  P.watched.base = dayStr(t);
  let finalPending = null, weekday = 0;
  for (let guard = 0; guard < 400; guard++) {
    t = nextWeekday(t);
    const key = dayStr(t), dow = (new Date(t).getUTCDay() + 6) % 7;
    weekday++;
    if (opts.missEvery && weekday % opts.missEvery === 0) { log.missed = (log.missed || 0) + 1; continue; } // a weekday he doesn't open it
    let st = D.lessonFor(lessons, P, key);
    if (st.status === 'finished') { log.endDay = key; break; }
    if (!opts.missEvery && !opts.lateApproval) log.days++;
    if (st.status === 'waiting') {
      assert.ok(!st.lesson.review && (st.lesson.videos || []).length, st.lesson.id + ' waits for approval but has no video to preview');
      P.approved[st.lesson.id] = key; log.approvals.push(st.lesson.id);
      if (opts.lateApproval) continue; // the parent approves after he has looked: the lesson is his the next day
      st = D.lessonFor(lessons, P, key);
    }
    assert.equal(st.status, 'ready', st.lesson.id + ' should be ready');
    const due = D.dueOn(lessons, P, key, dow);
    assert.ok(due && due.lesson.id === st.lesson.id, 'dueOn names ' + st.lesson.id + ' on ' + key + ': ' + JSON.stringify(due && due.lesson.id));
    const l = st.lesson, quiz0 = D.quizFor(lessons, st.index, P).map((q) => q.id);
    assert.ok(quiz0.length > 0, l.id + ' has a quiz');
    if (!l.review) P.watched[l.id] = key; // the video, or "I've read these" on a no-video day
    // a final exam left half done over the weekend comes back as the same questions
    const stop = l.final && !finalPending ? 80 : quiz0.length;
    for (let i = 0; i < stop; i++) {
      const q = D.quizFor(lessons, st.index, P).map((x) => x.id);
      assert.deepEqual(q, quiz0, l.id + ': the quiz stays the same while he answers');
      const real = lessons.flatMap((x) => x.questions || []).find((x) => x.id === quiz0[i]);
      put(real.id, l.id, real, key);
    }
    if (l.final && !finalPending) { finalPending = quiz0; assert.equal(quiz0.length, 160); continue; }
    if (l.final) { assert.deepEqual(quiz0, finalPending, 'the unfinished final exam is the same questions the next school day'); log.finalIds = quiz0; }
    assert.deepEqual(D.openSittings(T.SITTINGS, P, key).filter((s) => s.id !== 'base' && !P.watched[s.id]).map((s) => s.id), [], 'no sitting is open before the lesson it comes after is finished (' + l.id + ')');
    P.done[l.id] = key;
    takeSittings(key);
  }
  // the day after the course: nothing due, no error
  const after = dayStr(nextWeekday(t)), dowAfter = (new Date(nextWeekday(t)).getUTCDay() + 6) % 7;
  assert.equal(D.lessonFor(lessons, P, after).status, 'finished');
  assert.equal(D.dueOn(lessons, P, after, dowAfter), null);
  // never-asked questions per lesson (questions that no daily quiz, unit test or exam ever drew)
  const stranded = {};
  lessons.forEach((l) => { const n = (l.questions || []).filter((q) => !P.answers[q.id]).length; if (n) stranded[l.id] = n; });
  // the same, leaving out the final exam's own answers: what the daily quizzes, unit tests and sittings reached without it
  const beforeFinal = lessons.reduce((n, l) => n + (l.questions || []).filter((q) => !Object.keys(P.answers[q.id] || {}).some((sid) => sid !== 'w11d5')).length, 0);
  return { P, log, stranded, strandedTotal: Object.values(stranded).reduce((a, b) => a + b, 0), beforeFinal };
}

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
    assert.equal(log.finalIds.length, 160);
    // the number of never-asked questions is pinned: it moves only when the question draw or the course changes
    console.log('# stranded (' + name + '): ' + strandedTotal + ' ' + JSON.stringify(stranded));
    console.log('# never asked before the final exam (' + name + '): ' + beforeFinal);
    assert.equal(strandedTotal, STRANDED[wrongEvery][0]);
    assert.equal(beforeFinal, STRANDED[wrongEvery][1]);
  });
}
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
    assert.equal(log.finalIds.length, 160);
    console.log('# variant ' + name + ': stranded ' + strandedTotal + ', before the final ' + beforeFinal);
  });
}
