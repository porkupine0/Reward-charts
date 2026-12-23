// Retakes (parent, Dec 23): a test Eli finished below the 80% pass mark can be taken again, up to RETAKE_MAX times.
// A retake asks the same questions, with small changes where a rewritten version exists (driving-variants.js) and the
// answer choices always in a new order, so remembering "it was C" doesn't help. It covers the progress tests and the
// unit tests (not the baseline, which measures what he knew before the course, and not the final exam).
// Answers save under a new "sitting" key, answers/<question>/<test>-r<n> (no new database path), and a Finish tap
// saves watched/<test>-r<n>. The first try's score stays as it was; a pass on any try counts as passed.
import { VARIANTS } from './driving-variants.js?v=1798034745';
import { testScore, openSittings } from './driving.js?v=1798034745';

export const RETAKE_MAX = 3;
export const isRetakeKey = (k) => /-r\d+$/.test(k || '');

const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const rng = (seed) => () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };

// One question for retake `attempt` (id e.g. 'p1-r1'): its variant if there is one, then the choices shuffled the same way
// every time for this id (so a reload shows the same order) with the right answer never where the original had it.
export function retakeQuestion(q, sittingId, attempt) {
  const vs = VARIANTS[q.id], v = vs && vs.length ? vs[(attempt - 1) % vs.length] : null;
  const base = v ? Object.assign({}, q, v, { ref: v.page ? "Iowa Driver's Manual p." + v.page : q.ref }) : q;
  const rand = rng(hash(sittingId + '|' + q.id)), idx = base.choices.map((_, i) => i);
  let order = idx;
  for (let t = 0; t < 30; t++) {
    order = idx.slice();
    for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    if (order.indexOf(base.answer) !== q.answer) break;
  }
  return Object.assign({}, base, { id: q.id, choices: order.map((i) => base.choices[i]), answer: order.indexOf(base.answer), variant: !!v });
}

// The unit tests he has finished, each with the questions he was asked (from what was stored).
function unitBases(course, progress) {
  const ans = progress.answers || {}, done = progress.done || {};
  const owner = {};
  course.forEach((l) => (l.questions || []).forEach((q) => { owner[q.id] = l.title; }));
  return course.filter((l) => l.review && !l.final && done[l.id]).map((l) => {
    const qs = course.flatMap((x) => x.questions || []).filter((q) => ans[q.id] && ans[q.id][l.id])
      .sort((a, b) => (ans[a.id][l.id].n || 0) - (ans[b.id][l.id].n || 0)).map((q) => Object.assign({}, q, { topic: owner[q.id] }));
    const right = qs.filter((q) => ans[q.id][l.id].ok).length;
    return { id: l.id, title: l.title, kind: 'unit', qs, sc: { done: qs.length > 0, passed: qs.length > 0 && right / qs.length >= 0.8, right, total: qs.length } };
  });
}

// Every retake he can see now: for each finished test below the pass mark, retake 1; once that is finished and still
// below, retake 2; and so on to RETAKE_MAX, stopping at the first pass. Each: { id, base, baseTitle, kind, n, title, qs, sc }.
export function retakeChains({ sittings, forms, course, progress, dayKey, pass = 0.8 }) {
  const p = progress || {}, bases = [];
  openSittings(sittings, p, dayKey).filter((s) => s.id !== 'base').forEach((s) => {
    const qs = forms[s.form] || [];
    bases.push({ id: s.id, title: s.title, kind: 'sitting', qs, sc: testScore(qs, p, s.id, pass) });
  });
  unitBases(course || [], p).forEach((b) => bases.push(b));
  const out = [];
  bases.forEach((b) => {
    let prev = b.sc;
    for (let n = 1; n <= RETAKE_MAX; n++) {
      if (!prev.done || prev.passed) break;
      const id = b.id + '-r' + n, qs = b.qs.map((q) => retakeQuestion(q, id, n)), sc = testScore(qs, p, id, pass);
      out.push({ id, base: b.id, baseTitle: b.title, kind: b.kind, baseSc: b.sc, n, title: b.title + ': retake ' + n, qs, sc });
      prev = sc;
    }
  });
  return out;
}

// Did a test end up passed, on its first try or any retake? (best score counts)
export const passedAny = (chains, baseId, baseSc) => !!(baseSc && baseSc.passed) || chains.some((r) => r.base === baseId && r.sc.passed);
