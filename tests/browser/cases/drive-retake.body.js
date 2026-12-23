  // Retake: a progress test finished below 80% offers "Retake this test"; the retake has the same questions in a new
  // order, saves under p1-r1, shows its own score, and the Parents page lists it. A failed unit test gets one too.
  await p.clock.setFixedTime(new Date(2027, 1, 1, 16, 0));
  await p.goto(B + 'index.html');
  await p.evaluate(async () => {
    const T = await import('./driving-tests.js?v=' + window.__V), C = await import('./driving-course.js?v=' + window.__V), D = await import('./driving.js?v=' + window.__V);
    const answers = {}, done = {}, approved = {}, watched = { base: '2026-11-21', p1: '2026-12-04' };
    T.FORMS.A.forEach((q) => { answers[q.id] = { base: { ok: true, pick: q.answer, on: '2026-11-21' } }; });
    T.FORMS.B.forEach((q, i) => { (answers[q.id] = answers[q.id] || {}).p1 = { ok: i >= 8, pick: i >= 8 ? q.answer : (q.answer + 1) % 4, on: '2026-12-04', n: i + 1 }; }); // 17 of 25
    const at = C.LESSONS.findIndex((l) => l.id === 'w2d5');
    let d = new Date(2026, 10, 23);
    C.LESSONS.slice(0, at + 1).forEach((l) => { done[l.id] = d.toISOString().slice(0, 10); approved[l.id] = '2026-11-21'; d.setDate(d.getDate() + 1); });
    // the unit 1 test (w1d5): answered with 4 wrong of 16
    const quiz = D.quizFor(C.LESSONS, C.LESSONS.findIndex((l) => l.id === 'w1d5'), { done: Object.fromEntries(C.LESSONS.slice(0, 4).map((l) => [l.id, '2026-11-25'])), answers: {} });
    quiz.forEach((q, i) => { (answers[q.id] = answers[q.id] || {}).w1d5 = { ok: i >= 4, pick: i >= 4 ? q.answer : (q.answer + 1) % 4, on: '2026-11-27', n: i + 1 }; });
    localStorage.clear();
    sessionStorage.setItem('mockdb', JSON.stringify({ charts: { routines: { days: { '2027-02-01': { eli: { chore: true, chore2: true, xchore: true } } } }, 'eli-drive': { approved, done, answers, watched } } }));
  });
  await visit('drive.html', 'retake-offer');
  await p.setViewportSize({ width: 375, height: 800 }); await p.waitForTimeout(150);
  const t0 = await p.$eval('#tests', (e) => e.textContent);
  check(/17 of 25/.test(t0) && /Retake this test/.test(t0), 'the failed progress test offers a retake (' + t0.slice(0, 160).replace(/\s+/g, ' ') + ')');
  check((await p.$$('#tests [data-tstart$="-r1"]')).length === 2, 'both the failed progress test and the failed unit test have a Retake button');
  await p.screenshot({ path: OUT + 'retake-offer.png', fullPage: true });
  await p.click('#tests [data-tstart="p1-r1"]'); await p.waitForTimeout(300);
  const n = (await p.$$('#tests .dq')).length;
  check(n === 25, 'the retake shows its 25 questions (' + n + ')');
  // answer every question with its first choice; the saved answers sit under p1-r1
  for (let i = 0; i < 25; i++) {
    await p.evaluate((k) => { const q = document.querySelectorAll('#tests .dq')[k]; if (q) q.querySelector('.dq-choice').click(); }, i);
    if (i % 5 === 4) await p.waitForTimeout(150);
  }
  await p.waitForTimeout(300);
  const fin = await p.$('#tests [data-tfinish="p1-r1"]');
  check(!!fin, 'Finish shows once all 25 are answered');
  if (fin) { await fin.click(); await p.waitForTimeout(400); }
  const saved = await p.evaluate(() => { const db = JSON.parse(sessionStorage.getItem('mockdb')).charts['eli-drive']; return { r1: Object.values(db.answers).filter((a) => a['p1-r1']).length, fin: !!db.watched['p1-r1'], first: Object.values(db.answers).filter((a) => a.p1).length }; });
  check(saved.r1 === 25 && saved.fin && saved.first === 25, 'the retake saves under p1-r1 and leaves the first try alone (' + JSON.stringify(saved) + ')');
  const t1 = await p.$eval('#tests', (e) => e.textContent);
  check(/Progress test 1: retake 1/.test(t1) && /of 25/.test(t1), 'the retake shows its own score');
  await p.screenshot({ path: OUT + 'retake-done.png', fullPage: true });
  await visit('parents.html', 'retake-parents');
  const ps = await p.$eval('#testscores', (e) => e.textContent).catch(() => '');
  check(/Progress test 1: retake 1: \d+ of 25/.test(ps) && /Progress test 1: 17 of 25/.test(ps), 'Parents page: the first try and the retake are both listed (' + ps.slice(ps.indexOf('Progress test 1'), ps.indexOf('Progress test 1') + 140) + ')');
  check(/Progress test 1: best score/.test(ps) && /\(2 tries\)/.test(ps), 'Parents page: a best-score line counts every try (' + ps.slice(ps.indexOf('best score'), ps.indexOf('best score') + 80) + ')');
