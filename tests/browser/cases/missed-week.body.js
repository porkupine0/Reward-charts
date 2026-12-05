  // Parents: "Not checked off this week" (Done / Excuse with the PIN), and "Not able to do it?" on most boxes
  await p.clock.setFixedTime(new Date(2026, 11, 2, 21, 0));
  await p.goto(B + 'index.html');
  await p.evaluate(() => { sessionStorage.setItem('mockdb', JSON.stringify({ charts: { routines: { days: { '2026-11-30': { rhett: { kind: true, listen: true, noArgue: true } } } } } })); localStorage.setItem('rc:unlock', JSON.stringify({ always: true })); });
  await visit('checklist.html?kid=rhett', 'miss-checklist');
  check(!!(await p.$('[data-excuse="mark"][data-key="teeth"]')), 'bedtime teeth can be marked not able to');
  check(!(await p.$('[data-excuse="mark"][data-key="lights"]')), 'lights out cannot');
  await visit('parents.html', 'miss-parents');
  const txt = await p.$eval('#missed', (e) => e.textContent);
  check(/Rhett/.test(txt) && /Mon/.test(txt) && /Today/.test(txt), 'lists Rhett’s Monday and today');
  check(/game time waiting/.test(txt), 'says game time is waiting');
  await tap('[data-miss="2026-11-30|rhett|teeth|done"]');
  check((await db()).charts.routines.days['2026-11-30'].rhett.teeth === true, 'Done ticks it on that day');
  await tap('[data-miss="2026-11-30|rhett|vitamins|excuse"]');
  check((await db()).charts.routines.days['2026-11-30'].rhett.vitamins === '~excused', 'Excuse saves excused');
  check(!(await p.$('[data-miss="2026-11-30|rhett|teeth|done"]')), 'the row goes away');
  await p.locator('#misscard').scrollIntoViewIfNeeded();
  await p.screenshot({ path: OUT + 'missed-week.png' });
