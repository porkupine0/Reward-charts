import test from 'node:test';
import assert from 'node:assert/strict';
import { retakeQuestion, retakeChains, RETAKE_MAX } from '../driving-retake.js';
import { FORMS, SITTINGS, PASS } from '../driving-tests.js';
import { LESSONS } from '../driving-course.js';
import { quizFor, testScore } from '../driving.js';
import { VARIANTS } from '../driving-variants.js';

const chains = (progress, dayKey = '2027-03-01') => retakeChains({ sittings: SITTINGS, forms: FORMS, course: LESSONS, progress, dayKey, pass: PASS });
// answer every question of a sitting: `wrong` of them wrong
const answerAll = (progress, qs, id, wrong, day = '2027-01-05') => {
  progress.answers = progress.answers || {}; progress.watched = progress.watched || {};
  qs.forEach((q, i) => { const pick = i < wrong ? (q.answer + 1) % q.choices.length : q.answer; (progress.answers[q.id] = progress.answers[q.id] || {})[id] = { ok: pick === q.answer, pick, on: day, n: i + 1 }; });
  progress.watched[id] = day;
};

test('a retake question keeps its right answer, moves it, and is the same on every draw', () => {
  for (const f of Object.values(FORMS)) f.forEach((q) => {
    const a = retakeQuestion(q, 'p1-r1', 1), b = retakeQuestion(q, 'p1-r1', 1), c = retakeQuestion(q, 'p1-r2', 2);
    assert.deepEqual(a, b, q.id + ' is stable');
    const src = VARIANTS[q.id] ? Object.assign({}, q, VARIANTS[q.id][0]) : q; // a variant's own right answer, else the original's
    assert.equal(a.choices[a.answer], src.choices[src.answer], q.id + ' keeps the right answer');
    assert.deepEqual([...a.choices].sort(), [...src.choices].sort(), q.id + ' keeps the choices');
    assert.notEqual(a.answer, q.answer, q.id + ' moves the answer from its first spot');
    assert.equal(c.choices[c.answer], src.choices[src.answer]);
    assert.equal(a.id, q.id);
  });
});

test('a retake appears only for a finished test below the pass mark, and only the next one after each', () => {
  const p = {}, s1 = SITTINGS.find((s) => s.id === 'p1');
  p.done = { w2d5: '2026-12-01' };
  assert.equal(chains(p).length, 0, 'nothing finished: no retake');
  answerAll(p, FORMS[s1.form], 'p1', 3); // 22 of 25 = 88%
  assert.equal(chains(p).length, 0, 'a pass has no retake');
  answerAll(p, FORMS[s1.form], 'p1', 8); // 17 of 25 = 68%
  let c = chains(p);
  assert.deepEqual(c.map((r) => r.id), ['p1-r1']);
  assert.equal(c[0].qs.length, 25);
  answerAll(p, c[0].qs, 'p1-r1', 10, '2027-01-06');
  c = chains(p);
  assert.deepEqual(c.map((r) => r.id), ['p1-r1', 'p1-r2'], 'a failed retake offers the next');
  answerAll(p, c[1].qs, 'p1-r2', 2, '2027-01-07'); // passes
  assert.deepEqual(chains(p).map((r) => r.id), ['p1-r1', 'p1-r2'], 'a pass stops the chain');
  assert.equal(testScore(FORMS[s1.form], p, 'p1', PASS).right, 17, 'the first try keeps its score');
});

test('at most RETAKE_MAX retakes, and the baseline never gets one', () => {
  const p = { done: { w2d5: '2026-12-01' } }, s1 = SITTINGS.find((s) => s.id === 'p1');
  answerAll(p, FORMS.A, 'base', 20); answerAll(p, FORMS[s1.form], 'p1', 20);
  for (let n = 1; n <= RETAKE_MAX + 1; n++) { const c = chains(p), r = c[c.length - 1]; if (n <= RETAKE_MAX) answerAll(p, r.qs, r.id, 20); }
  assert.deepEqual(chains(p).map((r) => r.id), ['p1-r1', 'p1-r2', 'p1-r3']);
});

test('a failed unit test can be retaken with the questions he was asked; a passed one cannot', () => {
  const i = LESSONS.findIndex((l) => l.id === 'w1d5'), p = { done: {}, approved: {}, answers: {}, watched: {} };
  LESSONS.slice(0, i).forEach((l) => { p.done[l.id] = '2026-11-25'; });
  const quiz = quizFor(LESSONS, i, p);
  answerAll(p, quiz, 'w1d5', 0); p.done.w1d5 = '2026-11-26';
  assert.equal(chains(p).filter((r) => r.kind === 'unit').length, 0, 'all right: no retake');
  answerAll(p, quiz, 'w1d5', Math.ceil(quiz.length * 0.4)); p.done.w1d5 = '2026-11-26';
  const c = chains(p).filter((r) => r.kind === 'unit');
  assert.deepEqual(c.map((r) => r.id), ['w1d5-r1']);
  assert.deepEqual(c[0].qs.map((q) => q.id), quiz.map((q) => q.id), 'the same questions, in the same order');
  assert.ok(c[0].qs.every((q) => q.topic), 'each has a topic (its lesson)');
});

test('retake answers never change what the lessons and tests draw next', () => {
  const i = LESSONS.findIndex((l) => l.id === 'w1d5'), p = { done: {}, approved: {}, answers: {}, watched: {} };
  LESSONS.slice(0, i).forEach((l) => { p.done[l.id] = '2026-11-25'; });
  const before = quizFor(LESSONS, i, p).map((q) => q.id);
  LESSONS.slice(0, i).flatMap((l) => l.questions || []).forEach((q) => { p.answers[q.id] = { 'w1d5-r1': { ok: false, pick: 0, on: '2026-12-01', n: 1 }, 'p1-r2': { ok: true, pick: 0, on: '2026-12-02', n: 1 } }; });
  assert.deepEqual(quizFor(LESSONS, i, p).map((q) => q.id), before);
});

import { guessReport } from '../driving.js';
const ALL = [...Object.values(FORMS).flat(), ...LESSONS.flatMap((l) => l.questions || [])];
const merged = (q, v) => Object.assign({}, q, v);

test('every variant is well formed and asks the same fact as its original', () => {
  Object.entries(VARIANTS).forEach(([id, vs]) => {
    const q = ALL.find((x) => x.id === id);
    assert.ok(q, id + ' is a real question');
    assert.ok(Array.isArray(vs) && vs.length >= 1, id + ' has at least one variant');
    vs.forEach((v) => {
      assert.equal(v.choices.length, 4, id + ': 4 choices');
      assert.equal(new Set(v.choices.map((c) => c.toLowerCase())).size, 4, id + ': no repeated choice');
      assert.ok(Number.isInteger(v.answer) && v.answer >= 0 && v.answer < 4, id + ': answer in range');
      assert.notEqual(v.q, q.q, id + ': the stem is changed');
      assert.notDeepEqual(v.choices, q.choices, id + ': the choices are changed');
      if (q.sign) assert.ok(v.sign !== null, id + ': a sign question keeps its sign');
    });
  });
});

test('variants have no guessing tells (length rank, filler openers, lone openers) per form', () => {
  const problems = [];
  Object.entries(FORMS).forEach(([name, form]) => {
    const qs = form.filter((q) => VARIANTS[q.id]).map((q) => merged(q, VARIANTS[q.id][0]));
    if (qs.length < 8) return;
    const r = guessReport('variants of form ' + name, qs);
    problems.push(...r.issues, ...r.lone);
  });
  assert.deepEqual(problems, []);
});
