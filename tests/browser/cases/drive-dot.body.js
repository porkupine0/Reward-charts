  // The Parents page takes Iowa DOT practice-test scores (PIN to save, as for every parent action; a second save right after a PIN doesn’t ask again); the Driving page shows passes so far.
  const PINHASH = '30fb85852fe669dfbf8e52b679886067b7ac636b8478c831607e50cade42329d'; // 2468
  await p.clock.setFixedTime(new Date(2027, 1, 17, 16, 0));
  await p.goto(B + 'index.html');
  await p.evaluate((h) => { localStorage.clear(); sessionStorage.setItem('mockdb', JSON.stringify({ charts: { settings: { pinHash: h }, routines: { days: {} }, 'eli-drive': {} } })); }, PINHASH);
  await visit('parents.html', 'dot-parents');
  const pin = async () => { await p.waitForSelector('.pindlg input', { timeout: 3000 }); await p.fill('.pindlg input', '2468'); await p.click('.pindlg [data-pin="ok"]'); await p.waitForTimeout(400); };
  check(/0 of 3 passes/.test(await p.$eval('#dotlist', (e) => e.textContent)), 'starts at 0 of 3 passes');
  for (const [r, t] of [[21, 25], [18, 25], [22, 25]]) {
    await p.fill('#dotright', String(r)); await p.fill('#dottotal', String(t)); await p.click('#dotform button[type=submit]');
    if (await p.$('.pindlg input')) await pin();
    await p.waitForTimeout(200);
  }
  const txt = await p.$eval('#dotlist', (e) => e.textContent);
  check(/2 of 3 passes/.test(txt) && /21 of 25/.test(txt) && /18 of 25/.test(txt) && /below 80%/.test(txt), 'three scores saved; 2 passes counted (' + txt.slice(0, 160) + ')');
  await p.setViewportSize({ width: 375, height: 800 }); await p.waitForTimeout(150);
  await p.screenshot({ path: OUT + 'dot-parents.png', fullPage: true });
  await p.emulateMedia({ colorScheme: 'dark' }); await p.waitForTimeout(200);
  await (await p.$('#testcard')).screenshot({ path: OUT + 'dot-dark.png' });
  await p.emulateMedia({ colorScheme: 'light' });
  await p.click('[data-dotdel]'); if (await p.$('.pindlg input')) await pin(); await p.waitForTimeout(250);
  check((await p.$$('[data-dotdel]')).length === 2, 'Remove deletes one try');
  // a score above the total says so and saves nothing
  await p.fill('#dotright', '30'); await p.fill('#dottotal', '25'); await p.click('#dotform button[type=submit]'); await p.waitForTimeout(200);
  check(/more than the number/.test(await p.$eval('#dotmsg', (e) => e.textContent)) && (await p.$$('[data-dotdel]')).length === 2, 'right above the total: a message, nothing saved');
  // a date in the future is refused (it would count as a pass before the test was taken)
  await p.fill('#dotdate', '2027-03-01'); await p.fill('#dotright', '20'); await p.fill('#dottotal', '25'); await p.click('#dotform button[type=submit]'); await p.waitForTimeout(200);
  check(/in the future/.test(await p.$eval('#dotmsg', (e) => e.textContent)) && (await p.$$('[data-dotdel]')).length === 2, 'a future date: a message, nothing saved');
  await p.fill('#dotdate', '2027-02-17');
  // the approval list doesn't ask a parent to preview a lesson with no video (w11d2): with w11d1 done and the earlier
  // lessons approved, the next to preview is the road signs video (w11d3)
  await p.evaluate(async () => {
    const C = await import('./driving-course.js?v=' + window.__V), m = JSON.parse(sessionStorage.getItem('mockdb')), d = { approved: {}, done: {} };
    const x = new Date(2026, 10, 23);
    C.LESSONS.slice(0, C.LESSONS.findIndex((l) => l.id === 'w11d1') + 1).forEach((l) => { d.approved[l.id] = '2026-11-21'; d.done[l.id] = x.toISOString().slice(0, 10); x.setDate(x.getDate() + 1); });
    m.charts['eli-drive'] = d; sessionStorage.setItem('mockdb', JSON.stringify(m));
  });
  await visit('parents.html', 'dot-approvals');
  const ex = await p.$eval('#excuses', (e) => e.textContent);
  // the Driving page's preview (PIN): the no-video day is labelled and has no Approve or Skip buttons
  await visit('drive.html', 'dot-preview');
  await p.click('#previewbtn'); if (await p.$('.pindlg input')) await pin(); await p.waitForTimeout(300);
  const pv = await p.$eval('#preview', (e) => e.innerHTML);
  check(/No video: nothing to approve/.test(pv) && !/data-approve="w11d2\|/.test(pv) && /data-approve="w11d3\|yes"/.test(pv), 'preview: the no-video day says nothing to approve and has no buttons; the video day keeps Approve');
  await visit('parents.html', 'dot-approvals');
  check(/Next to preview: Road signs review/.test(ex) && !/Iowa DOT practice test/.test(ex), 'approvals skip the no-video day (' + ex.slice(0, 140) + ')');
