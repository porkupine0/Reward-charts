  // The final exam (last day of the final week): one set of questions, 4 from every lesson in the course; his answers save as he
  // taps; Finish shows the score against the pass mark.
  await p.clock.setFixedTime(new Date(2027, 1, 19, 16, 0)); // Fri Feb 19
  await p.goto(B + 'index.html');
  await p.evaluate(async () => {
    const T = await import('./driving-tests.js?v=' + window.__V), C = await import('./driving-course.js?v=' + window.__V);
    const answers = {}, done = {}, approved = {};
    for (const f of ['A', 'B', 'C', 'D', 'E']) T.FORMS[f].forEach((q) => { answers[q.id] = { [{ A: 'base', B: 'p1', C: 'p2', D: 'p3', E: 'p4' }[f]]: { ok: true, pick: q.answer, on: '2026-11-21' } }; });
    let d = new Date(2026, 10, 23);
    C.LESSONS.slice(0, C.LESSONS.findIndex((l) => l.id === 'w11d4') + 1).forEach((l) => { done[l.id] = d.toISOString().slice(0, 10); approved[l.id] = '2026-11-21'; d.setDate(d.getDate() + 1); });
    const days = {};
    for (let x = new Date(2027, 1, 8); x <= new Date(2027, 1, 19); x.setDate(x.getDate() + 1)) days[x.toISOString().slice(0, 10)] = { eli: { chore: true, chore2: true, xchore: true } };
    localStorage.clear();
    sessionStorage.setItem('mockdb', JSON.stringify({ charts: { routines: { days }, 'eli-drive': { approved, done, answers, watched: { base: '2026-11-21', p1: '2026-12-04', p2: '2026-12-18', p3: '2027-01-11', p4: '2027-01-25' } } } }));
  });
  await visit('drive.html', 'final-exam');
  const t = await p.$eval('#today', (e) => e.textContent);
  check(/Final exam/.test(t) && /4 from every lesson/.test(t), 'the final exam shows on the last day (' + t.slice(0, 120) + ')');
  const total = (await p.$$('#today .dq')).length;
  const N = await p.evaluate(async () => { const C = await import('./driving-course.js?v=' + window.__V), D = await import('./driving.js?v=' + window.__V); return C.LESSONS.filter((l) => !l.review && l.questions && l.questions.length).length * D.FINAL_PER_LESSON; });
  check(total === N && N > 0, 'the exam has 4 questions from each lesson that has questions: ' + total + ' of ' + N);
  // answer every question with its first choice (some will be wrong), a few at a time so the page can redraw
  for (let i = 0; i < total; i++) {
    await p.evaluate((n) => { const q = document.querySelectorAll('#today .dq')[n]; if (q) q.querySelector('.dq-choice').click(); }, i);
    if (i % 20 === 19) await p.waitForTimeout(150);
  }
  await p.waitForTimeout(400);
  check(new RegExp(N + ' of ' + N + ' answered').test(await p.$eval('#today', (e) => e.textContent)), 'every answer was saved: all answered');
  await p.setViewportSize({ width: 375, height: 800 }); await p.waitForTimeout(150);
  const fin = await p.$('#today [data-ufinish="w11d5"]');
  check(!!fin, 'Finish the final exam shows once all are answered');
  if (fin) { await fin.click(); await p.waitForTimeout(500); }
  const t2 = await p.$eval('#today', (e) => e.textContent);
  check(/Final exam done/.test(t2) && /pass mark\)/.test(t2) && new RegExp('of ' + N).test(t2), 'finished: score, percent and pass mark show (' + (t2.match(new RegExp('\\d+ of ' + N + '[^.]*')) || [''])[0].slice(0, 90) + ')');
  const inView = () => p.evaluate(() => { const r = document.querySelector('#today .dt-score').getBoundingClientRect(); return r.top >= 0 && r.bottom <= window.innerHeight; });
  check(await inView(), 'the score is on screen after Finish (not buried above the questions)');
  await p.screenshot({ path: OUT + 'final-exam-done.png' });
  // the Parents page lists the score, percent, pass mark and weakest lessons
  await visit('parents.html', 'final-parents');
  const ps = await p.$eval('#testscores', (e) => e.textContent).catch(() => '');
  check(new RegExp('Final exam: \\d+ of ' + N + ' right \\(\\d+%, (passing|below the 80% pass mark)\\)').test(ps) && /Weakest lessons: /.test(ps), 'Parents page: the final exam score, percent, pass mark and weakest lessons (' + ps.slice(ps.indexOf('Final exam'), ps.indexOf('Final exam') + 120) + ')');
  // the day after: the course is finished
  await p.clock.setFixedTime(new Date(2027, 1, 22, 16, 0)); // Mon Feb 22
  await visit('drive.html', 'course-finished');
  check(/Course finished/.test(await p.$eval('#today', (e) => e.textContent)), 'the day after the final exam: Course finished');
  // the checklist label for the day the exam is due
  await p.evaluate(() => { const m = JSON.parse(sessionStorage.getItem('mockdb')); delete m.charts['eli-drive'].done.w11d5; sessionStorage.setItem('mockdb', JSON.stringify(m)); localStorage.clear(); });
  await p.clock.setFixedTime(new Date(2027, 1, 19, 16, 0));
  await visit('checklist.html?kid=eli', 'final-checklist');
  check(/Driving: final exam/.test(await p.$eval('body', (e) => e.textContent)), 'Eli’s checklist names it “Driving: final exam” (' + (await p.$eval('body', (e) => e.textContent)).replace(/\s+/g, ' ').slice(0, 400) + ')');
  // the exam is a normal required row, not marked optional, and says it never costs the streak
  const bodyT = await p.$eval('body', (e) => e.textContent.replace(/\s+/g, ' '));
  check(!/Driving: final exam\s*optional/i.test(bodyT) && /It never costs your streak/.test(bodyT), 'the final exam row is not marked optional and says it never costs the streak (' + bodyT.slice(0, 200) + ')');
  // everything else done on the two days the exam has been due (Feb 18 and 19): the streak still counts both
  await p.evaluate(async () => {
    const Lm = await import('./lists.js?v=' + window.__V), R = await import('./routines.js?v=' + window.__V);
    const m = JSON.parse(sessionStorage.getItem('mockdb'));
    for (const day of [new Date(2027, 1, 18), new Date(2027, 1, 19)]) {
      const c = {}, ls = Lm.lists({ routines: {}, run: {}, isaiah: {} }, 'eli', day);
      [...ls.morning, ...ls.day, ...ls.bed].filter((it) => it.key !== 'drive').forEach((it) => { if (it.parts) it.parts.forEach((x) => { c[Lm.partKey(it.key, x)] = true; }); else c[it.key] = it.derived ? R.EXCUSED : it.choices ? it.choices[0] : true; });
      Lm.CHECKS.eli.forEach((x) => { c[x.key] = true; });
      m.charts.routines.days[day.toISOString().slice(0, 10)] = { eli: c };
    }
    sessionStorage.setItem('mockdb', JSON.stringify(m)); localStorage.clear();
  });
  await visit('checklist.html?kid=eli', 'final-checklist-full');
  const bodyT2 = await p.$eval('body', (e) => e.textContent.replace(/\s+/g, ' '));
  // the section holding the exam row: every other item is done, so its count must read N-1 of N, never "All done!"
  const cnt = await p.evaluate(() => {
    const ck = [...document.querySelectorAll('.ck')].find((e) => /Driving: final exam/.test(e.textContent));
    const sec = ck && ck.closest('.checklist') && ck.closest('.checklist').parentElement;
    const c = sec && sec.querySelector('.rhead .rcount');
    return c ? c.textContent.trim() : 'no section found';
  });
  const mm = /^(\d+) of (\d+)$/.exec(cnt);
  check(!!mm && +mm[1] === +mm[2] - 1, 'the exam counts as a required item: its section reads N-1 of N with the exam untaken (' + cnt + ')');
  check(/2-day streak/.test(bodyT2), 'everything else done on Feb 18 and 19 with the exam untaken: the page shows a 2-day streak (' + (bodyT2.match(/\d+-day streak/) || ['none'])[0] + ')');
  // the Parents page says the exam is waiting
  await visit('parents.html', 'final-parents-waiting');
  const pw = await p.$eval('#testscores', (e) => e.textContent).catch(() => '');
  check(new RegExp('Final exam: in progress, ' + N + ' of ' + N + ' answered \\(it never costs his streak\\)').test(pw), 'Parents page: a waiting final exam (all answered, not finished) shows its progress (' + (pw.replace(/\s+/g, ' ').match(/.{60}never costs.{20}|.{80}Final exam.{80}/) || ['no final row'])[0] + ')');
