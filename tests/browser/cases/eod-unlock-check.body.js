  // Today (Sun Nov 29): a parent has already answered; can the boy still tap Yes or No?
  await p.clock.setFixedTime(new Date(2026, 10, 29, 20, 0));
  await p.goto(B + 'index.html');
  await p.evaluate(() => { sessionStorage.setItem('mockdb', JSON.stringify({ charts: { routines: { days: { '2026-11-29': { rhett: { noYell: true, self_noYell: 'no' } } } } } })); localStorage.setItem('rc:unlock', JSON.stringify({ always: true })); });
  await visit('checklist.html?kid=rhett', 'eod-rhett');
  const btns = await p.$$eval('[data-self]', (els) => els.map((e) => ({ k: e.dataset.self, dis: e.disabled })));
  notes.push('buttons: ' + JSON.stringify(btns));
  check(btns.every((b) => !b.dis), 'no End of day button is disabled');
  await tap('[data-self="noYell|yes"]');
  check((await db()).charts.routines.days['2026-11-29'].rhett.self_noYell === true, 'the boy can change his answer to Yes');
