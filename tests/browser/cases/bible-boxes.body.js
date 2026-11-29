  // Isaiah's morning Bible box, and Rhett's afternoon psalm/proverb + Gospel pickers (from Mon Nov 30)
  await p.clock.setFixedTime(new Date(2026, 10, 30, 9, 0));
  await p.goto(B + 'index.html');
  await p.evaluate(() => { sessionStorage.setItem('mockdb', JSON.stringify({ charts: { routines: { days: {} } } })); localStorage.setItem('rc:unlock', JSON.stringify({ always: true })); });
  await visit('checklist.html?kid=isaiah', 'bible-isaiah');
  check(!!(await p.$('#morning .ckbtn[data-key="mRead"]')), 'Isaiah: read or listen to the Bible, in the morning');
  await tap('#morning .ckbtn[data-key="mRead"]');
  check((await db()).charts.routines.days['2026-11-30'].isaiah.mRead === true, 'Isaiah’s box saves');
  await visit('checklist.html?kid=rhett', 'bible-rhett');
  check(!!(await p.$('[data-bbook="2026-11-30|rBibleRead_pp"]')) && !!(await p.$('[data-bbook="2026-11-30|rBibleRead_gos"]')), 'Rhett: psalm/proverb and Gospel pickers');
  await p.selectOption('[data-bbook="2026-11-30|rBibleRead_pp"]', 'Psalms'); await p.waitForTimeout(150);
  await p.selectOption('[data-bchap="2026-11-30|rBibleRead_pp"]', '23'); await p.waitForTimeout(250);
  check((await db()).charts.routines.days['2026-11-30'].rhett.rBibleRead_pp === 'Psalms 23', 'Rhett’s psalm saves');
  await visit('checklist.html?kid=rhett&date=2026-11-29', 'bible-rhett-sun');
  check(!(await p.$('[data-bbook="2026-11-29|rBibleRead_pp"]')), 'not before Monday');
