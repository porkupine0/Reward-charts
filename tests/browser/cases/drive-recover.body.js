  // A page closed right after the last answer: a practice day with "read" + 5 answers and no `done` finishes itself on the
  // next load; a final exam with every answer and no Finish tap does NOT (it waits for the tap). And a real tap deep in the
  // 160-question exam doesn't scroll the page.
  await p.clock.setFixedTime(new Date(2027, 1, 17, 16, 0)); // Wed Feb 17
  await p.goto(B + 'index.html');
  const seed = (throughId, extra) => p.evaluate(async ([through, ex]) => {
    const T = await import('./driving-tests.js?v=' + window.__V), C = await import('./driving-course.js?v=' + window.__V), D = await import('./driving.js?v=' + window.__V);
    const answers = {}, done = {}, approved = {};
    for (const f of ['A', 'B', 'C', 'D', 'E']) T.FORMS[f].forEach((q) => { answers[q.id] = { [{ A: 'base', B: 'p1', C: 'p2', D: 'p3', E: 'p4' }[f]]: { ok: true, pick: q.answer, on: '2026-11-21' } }; });
    let d = new Date(2026, 10, 23);
    C.LESSONS.slice(0, C.LESSONS.findIndex((l) => l.id === through) + 1).forEach((l) => { done[l.id] = d.toISOString().slice(0, 10); approved[l.id] = '2026-11-21'; d.setDate(d.getDate() + 1); });
    const watched = { base: '2026-11-21', p1: '2026-12-04', p2: '2026-12-18', p3: '2027-01-11', p4: '2027-01-25' };
    const progress = { approved, done, answers, watched };
    if (ex === 'practice') {
      watched.w11d2 = '2027-02-17';
      D.quizFor(C.LESSONS, C.LESSONS.findIndex((l) => l.id === 'w11d2'), progress).forEach((q) => { answers[q.id] = Object.assign(answers[q.id] || {}, { w11d2: { ok: true, pick: q.answer, on: '2027-02-17', n: 1 } }); });
    }
    if (ex === 'final') D.quizFor(C.LESSONS, C.LESSONS.findIndex((l) => l.id === 'w11d5'), progress).forEach((q, i) => { answers[q.id] = Object.assign(answers[q.id] || {}, { w11d5: { ok: true, pick: q.answer, on: '2027-02-17', n: i + 1 } }); });
    const days = {};
    for (let x = new Date(2027, 1, 8); x <= new Date(2027, 1, 19); x.setDate(x.getDate() + 1)) days[x.toISOString().slice(0, 10)] = { eli: { chore: true, chore2: true, xchore: true } };
    localStorage.clear(); sessionStorage.setItem('mockdb', JSON.stringify({ charts: { routines: { days }, 'eli-drive': progress } }));
  }, [throughId, extra]);
  // 1. a no-video practice day, read and answered, not finished
  await seed('w11d1', 'practice');
  await visit('drive.html', 'recover-practice');
  await p.waitForTimeout(400);
  const dn = ((await db()).charts['eli-drive'].done || {});
  check(dn.w11d2 === '2027-02-17', 'a practice day with read + 5 answers and no done finishes itself on reload (done: ' + dn.w11d2 + ')');
  check(!!(await p.$('#today .dv-done')), 'and shows as done');
  // 2. the final exam, every answer in, no Finish: it stays open
  await p.clock.setFixedTime(new Date(2027, 1, 19, 16, 0));
  await seed('w11d4', 'final');
  await visit('drive.html', 'recover-final');
  await p.waitForTimeout(400);
  check(!(((await db()).charts['eli-drive'].done || {}).w11d5), 'a final exam with every answer and no Finish tap is not finished by a reload');
  check(!!(await p.$('#today [data-ufinish="w11d5"]')), 'Finish is still there to tap');
  // 3. a real tap deep in the exam does not scroll the page: start with the unanswered exam
  await seed('w11d4', null);
  await visit('drive.html', 'recover-scroll');
  await p.setViewportSize({ width: 375, height: 800 });
  const target = p.locator('#today .dq').nth(100);
  await target.scrollIntoViewIfNeeded();
  await p.waitForTimeout(200);
  const before = await p.evaluate(() => window.scrollY), top0 = await target.evaluate((e) => e.getBoundingClientRect().top);
  await target.locator('.dq-choice').nth(1).click();
  await p.waitForTimeout(600);
  const after = await p.evaluate(() => window.scrollY), top1 = await p.locator('#today .dq').nth(100).evaluate((e) => e.getBoundingClientRect().top);
  check(Math.abs(top1 - top0) < 40, 'tapping question 101 leaves it where it was on the screen (' + Math.round(top0) + ' to ' + Math.round(top1) + ', scrollY ' + Math.round(before) + ' to ' + Math.round(after) + ')');
  // 4. the checklist on the exam day still offers "Not able to do it?" on the driving row
  await visit('checklist.html?kid=eli', 'recover-excuse');
  check(!!(await p.$('[data-excuse="mark"][data-key="drive"]')), 'exam day: the driving row offers "Not able to do it?"');
