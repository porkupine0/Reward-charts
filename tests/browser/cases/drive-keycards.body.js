  // The key-point card of the three lessons that got extra key points on Dec 8 (w5d3: 3 to 7, w8d4, w10d4): every point shows,
  // nothing runs off the screen at phone width.
  await p.clock.setFixedTime(new Date(2027, 1, 1, 16, 0));
  for (const id of ['w5d3', 'w8d4', 'w10d4']) {
    await p.goto(B + 'index.html');
    await p.evaluate(async (target) => {
      const T = await import('./driving-tests.js?v=' + window.__V), C = await import('./driving-course.js?v=' + window.__V);
      const answers = {}, done = {}, approved = {};
      T.FORMS.A.forEach((q) => { answers[q.id] = { base: { ok: true, pick: q.answer, on: '2026-11-21' } }; });
      const at = C.LESSONS.findIndex((l) => l.id === target);
      let d = new Date(2026, 10, 23);
      C.LESSONS.slice(0, at).forEach((l) => { done[l.id] = d.toISOString().slice(0, 10); approved[l.id] = '2026-11-21'; d.setDate(d.getDate() + 1); });
      approved[target] = '2026-11-21';
      localStorage.clear();
      sessionStorage.setItem('mockdb', JSON.stringify({ charts: { routines: { days: { '2027-02-01': { eli: { chore: true, chore2: true, xchore: true } } } }, 'eli-drive': { approved, done, answers, watched: { base: '2026-11-21' } } } }));
    }, id);
    await visit('drive.html', 'keycards-' + id);
    const info = await p.evaluate((target) => {
      const card = document.querySelector('.dkey');
      return card ? { n: card.querySelectorAll('li').length, text: card.textContent, over: document.documentElement.scrollWidth > window.innerWidth + 1 } : null;
    }, id);
    const want = { w5d3: 7, w8d4: 4, w10d4: 5 }[id];
    check(info && info.n === want, id + ': the key-point card shows ' + want + ' points (' + (info && info.n) + ')');
    check(info && !info.over, id + ': no sideways scrolling at phone width');
  }
