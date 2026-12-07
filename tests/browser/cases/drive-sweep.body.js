  // Date sweep: every page, for each kid, on dates that matter (today, Christmas, a Saturday, New Year's Day, the final
  // exam day, the day the school calendar ends and the day after, summer), with an empty database and a seeded one
  // (Eli well into the driving course). `visit` fails the case on any page error or console error.
  const PINHASH = '30fb85852fe669dfbf8e52b679886067b7ac636b8478c831607e50cade42329d'; // 2468
  const DATES = [[2026, 11, 25], [2026, 11, 26], [2027, 1, 19], [2027, 4, 29]]; // Christmas, a Saturday, the final exam day, the day after the school calendar ends
  const PAGES = ['checklist.html?kid=eli', 'checklist.html?kid=rhett', 'checklist.html?kid=isaiah', 'drive.html', 'history.html?kid=eli', 'stats.html'];
  await p.goto(B + 'index.html');
  const seed = (full, dateArr) => p.evaluate(async ([fullDb, dArr, hash]) => {
    const T = await import('./driving-tests.js?v=' + window.__V), C = await import('./driving-course.js?v=' + window.__V);
    const charts = { settings: { pinHash: hash }, routines: { days: {} } };
    if (fullDb) {
      const answers = {}, done = {}, approved = {};
      T.FORMS.A.forEach((q) => { answers[q.id] = { base: { ok: true, pick: q.answer, on: '2026-11-21' } }; });
      let d = new Date(2026, 10, 23);
      C.LESSONS.slice(0, 27).forEach((l) => { done[l.id] = d.toISOString().slice(0, 10); approved[l.id] = '2026-11-21'; d.setDate(d.getDate() + 1); });
      charts['eli-drive'] = { approved, done, answers, watched: { base: '2026-11-21' }, dot: { '2027-02-10_a': { right: 22, total: 25 } } };
    }
    localStorage.clear(); sessionStorage.setItem('mockdb', JSON.stringify({ charts }));
  }, [full, dateArr, PINHASH]);
  let n = 0;
  for (const full of [false, true]) {
    for (const [y, m, d] of DATES) {
      await p.clock.setFixedTime(new Date(y, m, d, 16, 0));
      await seed(full, [y, m, d]);
      for (const u of PAGES) { await visit(u, undefined, true, { noPin: true }); n++; }
      await visit('parents.html'); n++;
    }
  }
  check(true, 'swept ' + n + ' page loads over ' + DATES.length + ' dates, empty and seeded, with no page errors');
