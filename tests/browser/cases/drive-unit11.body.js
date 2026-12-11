  // Unit 11 (driver-assist and starting/shifting; ids w12*, titled Unit 11, sits between Unit 10 and the final week):
  // it waits for a parent's approval, each lesson's key-point card shows every point with no sideways scrolling,
  // the video with an "In Iowa" note shows it, and the Unit 11 test draws only Unit 11 questions.
  const pin = async () => { await p.waitForSelector('.pindlg input', { timeout: 3000 }); await p.fill('.pindlg input', '2468'); await p.click('.pindlg [data-pin="ok"]'); await p.waitForTimeout(400); };
  await p.clock.setFixedTime(new Date(2027, 1, 1, 16, 0));
  const seed = (target, approveTarget) => p.evaluate(async ([t, ap]) => {
    const T = await import('./driving-tests.js?v=' + window.__V), C = await import('./driving-course.js?v=' + window.__V);
    const answers = {}, done = {}, approved = {};
    T.FORMS.A.forEach((q) => { answers[q.id] = { base: { ok: true, pick: q.answer, on: '2026-11-21' } }; });
    const at = C.LESSONS.findIndex((l) => l.id === t);
    let d = new Date(2026, 10, 23);
    C.LESSONS.slice(0, at).forEach((l) => { done[l.id] = d.toISOString().slice(0, 10); approved[l.id] = '2026-11-21'; d.setDate(d.getDate() + 1); });
    if (ap) approved[t] = '2026-11-21';
    localStorage.clear();
    sessionStorage.setItem('mockdb', JSON.stringify({ charts: { routines: { days: { '2027-02-01': { eli: { chore: true, chore2: true, xchore: true } } } }, 'eli-drive': { approved, done, answers, watched: { base: '2026-11-21' } } } }));
  }, [target, approveTarget]);

  // 1. After Unit 10 the next lesson is Unit 11's first, and it waits for approval (kid page and Parents page).
  await p.goto(B + 'index.html');
  await seed('w12d1', false);
  await visit('drive.html', 'unit11-waiting');
  const tw = await p.$eval('#today', (e) => e.textContent);
  check(/Driver-assist technology and the driving test/.test(tw) && /Waiting for Mom or Dad/.test(tw), 'Unit 11 lesson 1 waits for approval (' + tw.slice(0, 100) + ')');
  await p.setViewportSize({ width: 375, height: 800 }); await p.waitForTimeout(150);
  await p.screenshot({ path: OUT + 'unit11-waiting.png', fullPage: true });
  await p.click('#previewbtn'); if (await p.$('.pindlg input')) await pin(); await p.waitForTimeout(300);
  const pv = await p.$eval('#preview', (e) => e.innerHTML);
  check(/data-approve="w12d1\|yes"/.test(pv) && /Driver-assist technology and the driving test/.test(pv), 'the Driving page preview (PIN) lists Unit 11 lesson 1 with an Approve button');

  // 2. Each lesson once approved: its key-point card, no sideways scrolling, the Iowa note on w12d4.
  const want = { w12d1: 5, w12d2: 7, w12d3: 6, w12d4: 4 };
  for (const id of Object.keys(want)) {
    await p.goto(B + 'index.html');
    await seed(id, true);
    await visit('drive.html', 'unit11-' + id);
    await p.setViewportSize({ width: 375, height: 800 }); await p.waitForTimeout(150);
    const info = await p.evaluate(() => {
      const card = document.querySelector('.dkey');
      return card ? { n: card.querySelectorAll('li').length, over: document.documentElement.scrollWidth > window.innerWidth + 1, vids: document.querySelectorAll('.dvbox .dv, .dvbox iframe, .dvbox a').length, iowa: !!document.querySelector('.dv-iowa') } : null;
    });
    check(info && info.n === want[id], id + ': the key-point card shows ' + want[id] + ' points (' + (info && info.n) + ')');
    check(info && !info.over, id + ': no sideways scrolling at phone width');
    check(info && info.vids > 0, id + ': a video shows');
    if (id === 'w12d4') check(info && info.iowa, 'w12d4: the "In Iowa" note shows with its video');
    await p.screenshot({ path: OUT + 'unit11-' + id + '.png', fullPage: true });
  }

  // 3. The Unit 11 test draws only Unit 11 lessons' questions (backlog included), never an earlier unit's.
  await p.goto(B + 'index.html');
  await seed('w12d5', true);
  await visit('drive.html', 'unit11-test');
  const ids = await p.evaluate(async () => {
    const C = await import('./driving-course.js?v=' + window.__V), D = await import('./driving.js?v=' + window.__V);
    const i = C.LESSONS.findIndex((l) => l.id === 'w12d5'), done = {}, approved = {};
    C.LESSONS.slice(0, i).forEach((l) => { done[l.id] = '2027-01-01'; approved[l.id] = '2026-11-21'; });
    return D.unitTestFor(C.LESSONS, i, { done, approved, answers: {}, watched: {} }).map((q) => q.id);
  });
  const own = ids.filter((x) => /^w12d[1-4]q/.test(x)).length;
  check(own >= 16 && ids.length - own <= 4, 'the Unit 11 test draws its own lessons (4 each) plus at most 4 backlog questions (' + own + ' of ' + ids.length + ')');
  const n = (await p.$$('#today .dq')).length;
  check(n > 0, 'the Unit 11 test shows its questions on the page (' + n + ')');
  await p.setViewportSize({ width: 375, height: 800 }); await p.waitForTimeout(150);
  await p.screenshot({ path: OUT + 'unit11-test.png', fullPage: false });
