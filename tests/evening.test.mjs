// Evening checks: the same three for every boy from Nov 30, 2026; the boy's answer scores nothing; All good
// keeps a boy's No.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as L from '../lists.js';
const d = (s) => { const [y, m, dd] = s.split('-').map(Number); return new Date(y, m - 1, dd); };

test('the checks by date: old set through Nov 29, the standard three from Nov 30', () => {
  assert.deepEqual(L.checksOn('eli', d('2026-11-29')).map((k) => k.key), ['kind', 'listen']);
  assert.deepEqual(L.checksOn('eli', d('2026-11-30')).map((k) => k.key), ['kind', 'listen', 'noArgue']);
  assert.deepEqual(L.checksOn('rhett', d('2026-11-29')).map((k) => k.key), ['noYell', 'firstTime', 'noLies']);
  assert.deepEqual(L.checksOn('rhett', d('2026-11-30')).map((k) => k.key), ['kind', 'listen', 'noArgue']);
  assert.deepEqual(L.checksOn('isaiah', d('2026-12-01')).map((k) => k.key), ['kind', 'listen', 'noArgue']);
});

test("the boy's answer doesn't score; All good keeps a No and fills the rest with Yes", () => {
  const day = '2026-11-30';
  const ctx = { routines: { days: { [day]: { rhett: { self_kind: true, self_listen: 'no' } } } }, run: {}, isaiah: {} };
  assert.equal(L.tonight(ctx, d(day)).find((x) => x.kid === 'rhett').checks[0].self, 'yes');
  assert.equal(L.tonight(ctx, d(day)).find((x) => x.kid === 'rhett').checks[0].value, null, 'no parent answer yet');
  assert.equal(L.allGoodValue(ctx, 'rhett', d(day), 'listen'), 'no', 'his No stays a No');
  assert.equal(L.allGoodValue(ctx, 'rhett', d(day), 'kind'), true, 'his Yes becomes the parent’s Yes');
  assert.equal(L.allGoodValue(ctx, 'rhett', d(day), 'noArgue'), true, 'no answer from him: Yes');
  assert.deepEqual(L.allGoodKeys(ctx, 'rhett', d(day)), ['kind', 'listen', 'noArgue'], 'only unanswered by a parent');
  assert.equal(L.gameDay(ctx, 'rhett', d(day)).earned, false, 'his answers alone earn nothing');
});
