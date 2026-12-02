  // Progress test 5 (Form F) opens once the Unit 10 test is done: shown first, 25 questions, its four drawn signs.
  await p.clock.setFixedTime(new Date(2027, 1, 8, 16, 0)); // Mon Feb 8
  await p.goto(B + 'index.html');
  await p.evaluate(async () => {
    const T = await import('./driving-tests.js?v=' + window.__V), C = await import('./driving-course.js?v=' + window.__V);
    const answers = {}, done = {}, approved = {};
    for (const f of ['A', 'B', 'C', 'D', 'E']) T.FORMS[f].forEach((q) => { answers[q.id] = { [{ A: 'base', B: 'p1', C: 'p2', D: 'p3', E: 'p4' }[f]]: { ok: true, pick: q.answer, on: '2026-11-21' } }; });
    let d = new Date(2026, 10, 23);
    C.LESSONS.slice(0, C.LESSONS.findIndex((l) => l.id === 'w10d5') + 1).forEach((l) => { const k = d.toISOString().slice(0, 10); done[l.id] = k; approved[l.id] = '2026-11-21'; d.setDate(d.getDate() + 1); });
    const days = {};
    for (let x = new Date(2027, 1, 1); x <= new Date(2027, 1, 8); x.setDate(x.getDate() + 1)) days[x.toISOString().slice(0, 10)] = { eli: { chore: true, chore2: true, xchore: true } };
    localStorage.clear();
    sessionStorage.setItem('mockdb', JSON.stringify({ charts: { routines: { days }, 'eli-drive': { approved, done, answers, watched: { base: '2026-11-21', p1: '2026-12-04', p2: '2026-12-18', p3: '2027-01-11', p4: '2027-01-25' } } } }));
  });
  await visit('drive.html', 'form-f-open');
  const h2s = await p.$$eval('#tests h2', (els) => els.map((e) => e.textContent));
  check(h2s[0] === 'Progress test 5', 'after the Unit 10 test: Progress test 5 shown first (' + h2s.join(', ') + ')');
  const start = await p.$('[data-tstart="p5"]');
  if (start) { await start.click(); await p.waitForTimeout(200); }
  check((await p.$$('#tests .dq')).length === 25 && (await p.$$('#tests .dq svg')).length >= 4, 'Form F: 25 questions, its four sign shapes drawn');
  await p.setViewportSize({ width: 375, height: 800 }); await p.waitForTimeout(150);
  const first = await p.$('#tests .dq'); if (first) await first.screenshot({ path: OUT + 'form-f-signs.png' });
  await p.screenshot({ path: OUT + 'form-f-started.png', fullPage: true });
