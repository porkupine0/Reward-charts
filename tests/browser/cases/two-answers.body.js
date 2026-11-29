  // Evening checks, two answers: Rhett answers Yes on Mon Nov 30 (no PIN, scores nothing); Mom or Dad
  // agrees on the Tonight card (PIN), and denies one; the boy's buttons lock once a parent has answered.
  await p.clock.setFixedTime(new Date(2026, 10, 30, 21, 0));
  await p.goto(B + 'index.html');
  await p.evaluate(() => { sessionStorage.setItem('mockdb', JSON.stringify({ charts: { routines: { days: {} } } })); localStorage.setItem('rc:unlock', JSON.stringify({ always: true })); });
  await visit('checklist.html?kid=rhett', 'two-boy');
  check((await p.$$('[data-self]')).length === 6, 'three checks, Yes and No each');
  await tap('[data-self="kind|yes"]');
  await tap('[data-self="listen|yes"]');
  await tap('[data-self="noArgue|yes"]');
  const mine = (await db()).charts.routines.days['2026-11-30'].rhett;
  check(mine.self_kind === true && mine.self_noArgue === true && mine.kind === undefined, 'his answers saved apart from Mom or Dad’s');
  check(/Waiting for Mom or Dad/.test(await p.$eval('.dchk-parent', (e) => e.textContent)), 'shows waiting for Mom or Dad');
  await visit('parents.html', 'two-parent');
  check(/Says yes/.test(await p.$eval('#tonight', (e) => e.textContent)), 'Tonight shows what he said');
  await tap('[data-agree="2026-11-30|rhett|kind|yes"]');
  await tap('[data-agree="2026-11-30|rhett|noArgue|no"]');
  const after = (await db()).charts.routines.days['2026-11-30'].rhett;
  check(after.kind === true && after.noArgue === 'no' && after.listen === undefined, 'Agree saves Yes; Deny saves not today');
  await p.locator('#tonight').scrollIntoViewIfNeeded();
  await p.screenshot({ path: OUT + 'two-answers-parents.png' });
  await visit('checklist.html?kid=rhett', 'two-boy-after');
  const parentLines = await p.$$eval('.dchk-parent', (els) => els.map((e) => e.textContent));
  check(/yes/.test(parentLines[0]) && /not today/.test(parentLines[2]) && /Waiting/.test(parentLines[1]), 'his list shows Mom or Dad’s answers: ' + parentLines.join(' | '));
  check(!(await p.$('[data-self="kind|yes"][disabled]')), 'still tappable after a parent has answered');
  check(!!(await p.$('[data-self="listen|yes"]:not([disabled])')), 'unanswered by a parent: open');
  await p.screenshot({ path: OUT + 'two-answers-boy.png' });
  await p.locator('.dchk-head').scrollIntoViewIfNeeded();
  await p.screenshot({ path: OUT + 'two-answers-endofday.png' });
