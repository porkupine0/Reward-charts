  // Progress test 2 (Form C) opens once the Unit 4 test is done: shown first, 25 questions, drawn signs.
  await p.clock.setFixedTime(new Date(2026, 11, 21, 16, 0)); // Mon Dec 21
  await p.goto(B + 'index.html');
  await p.evaluate(async () => {
    const T = await import('./driving-tests.js?v=' + window.__V), C = await import('./driving-course.js?v=' + window.__V);
    const answers = {}, done = {}, approved = {};
    for (const f of ['A', 'B']) T.FORMS[f].forEach((q) => { answers[q.id] = { [f === 'A' ? 'base' : 'p1']: { ok: true, pick: q.answer, on: '2026-11-21' } }; });
    let d = new Date(2026, 10, 23);
    C.LESSONS.slice(0, C.LESSONS.findIndex((l) => l.id === 'w4d5') + 1).forEach((l) => { const k = d.toISOString().slice(0, 10); done[l.id] = k; approved[l.id] = '2026-11-21'; d.setDate(d.getDate() + 1); });
    const days = {};
    for (let x = new Date(2026, 11, 14); x <= new Date(2026, 11, 21); x.setDate(x.getDate() + 1)) days[x.toISOString().slice(0, 10)] = { eli: { chore: true, chore2: true, xchore: true } };
    localStorage.clear();
    sessionStorage.setItem('mockdb', JSON.stringify({ charts: { routines: { days }, 'eli-drive': { approved, done, answers, watched: { base: '2026-11-21', p1: '2026-12-04' } } } }));
  });
  await visit('drive.html', 'form-c-open');
  const h2s = await p.$$eval('#tests h2', (els) => els.map((e) => e.textContent));
  check(h2s[0] === 'Progress test 2', 'after the Unit 4 test: Progress test 2 shown first (' + h2s.join(', ') + ')');
  const start = await p.$('[data-tstart="p2"]');
  if (start) { await start.click(); await p.waitForTimeout(200); }
  check((await p.$$('#tests .dq')).length === 25 && (await p.$$('#tests .dq svg')).length >= 4, 'Form C: 25 questions, its four colour signs drawn');
