  // Final-week practice days: a day with a video waits for a parent's approval; a day with no video is ready with
  // no approval, shows what to do (no video, no skip note), and its 5 questions are all earlier ones.
  await p.clock.setFixedTime(new Date(2027, 1, 16, 16, 0)); // Tue Feb 16
  const setup = (throughId) => p.evaluate(async (through) => {
    const T = await import('./driving-tests.js?v=' + window.__V), C = await import('./driving-course.js?v=' + window.__V);
    const answers = {}, done = {}, approved = {};
    for (const f of ['A', 'B', 'C', 'D', 'E']) T.FORMS[f].forEach((q) => { answers[q.id] = { [{ A: 'base', B: 'p1', C: 'p2', D: 'p3', E: 'p4' }[f]]: { ok: true, pick: q.answer, on: '2026-11-21' } }; });
    let d = new Date(2026, 10, 23);
    C.LESSONS.slice(0, C.LESSONS.findIndex((l) => l.id === through) + 1).forEach((l) => { done[l.id] = d.toISOString().slice(0, 10); approved[l.id] = '2026-11-21'; d.setDate(d.getDate() + 1); });
    const days = {};
    for (let x = new Date(2027, 1, 8); x <= new Date(2027, 1, 16); x.setDate(x.getDate() + 1)) days[x.toISOString().slice(0, 10)] = { eli: { chore: true, chore2: true, xchore: true } };
    localStorage.clear();
    sessionStorage.setItem('mockdb', JSON.stringify({ charts: { routines: { days }, 'eli-drive': { approved, done, answers, watched: { base: '2026-11-21', p1: '2026-12-04', p2: '2026-12-18', p3: '2027-01-11', p4: '2027-01-25' }, dot: { '2027-02-10_a': { right: 22, total: 25 }, '2027-02-12_b': { right: 17, total: 25 } } } } }));
  }, throughId);
  await p.goto(B + 'index.html');
  await setup('w12d5'); // the lesson before the practice day (Unit 11 sits between w10d5 and w11d1)
  await visit('drive.html', 'practice-video-day');
  const t1 = await p.$eval('#today', (e) => e.textContent);
  check(/Practice questions/.test(t1) && /Waiting for Mom or Dad/.test(t1), 'a practice day with a video waits for approval (' + t1.slice(0, 80) + ')');
  await setup('w11d1');
  await visit('drive.html', 'practice-no-video');
  const t2 = await p.$eval('#today', (e) => e.textContent);
  check(/Iowa DOT practice test/.test(t2) && /No video today/.test(t2) && !/Waiting for Mom or Dad/.test(t2) && !/skipped/.test(t2), 'a no-video practice day is ready with no approval and says what to do (' + t2.slice(0, 120) + ')');
  check(!(await p.$('#today iframe')), 'no video player on a no-video day');
  check(/Iowa DOT practice test: 1 of 3 passes at 80% so far \(2 tried\)/.test(t2), 'the practice day shows the DOT passes so far (1 of 3)');
  await p.setViewportSize({ width: 375, height: 800 }); await p.waitForTimeout(150);
  await p.screenshot({ path: OUT + 'practice-no-video.png', fullPage: true });
  await p.click('#today [data-watched="w11d2"]'); await p.waitForTimeout(300);
  check((await p.$$('#today .dq')).length === 5, 'after “I’ve read these”: 5 questions, all from earlier lessons');
  for (let i = 0; i < 5; i++) { const qs = await p.$$('#today .dq'); await (await qs[i].$('.dq-choice')).click(); await p.waitForTimeout(200); }
  await p.waitForTimeout(300);
  check(!!(await p.$('#today .dv-done.big')), 'five answers finish the no-video day');
