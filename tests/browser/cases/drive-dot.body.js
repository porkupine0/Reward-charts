  // The Parents page takes Iowa DOT practice-test scores (PIN each save); the Driving page shows passes so far.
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
  await p.click('[data-dotdel]'); if (await p.$('.pindlg input')) await pin(); await p.waitForTimeout(250);
  check((await p.$$('[data-dotdel]')).length === 2, 'Remove deletes one try');
