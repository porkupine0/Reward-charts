// Dumps, for every lesson, the quiz question ids the simulated Eli (tests/walk-sim.mjs) is asked, in all five variants.
// Used to prove a lesson edit changed nothing up to its own day:  node scripts/walk-dump.mjs > before.json  (then after.json, diff).
// Also: node scripts/walk-dump.mjs first <id> ...  prints which lesson's quiz first asks each id, per variant.
import { walk } from '../tests/walk-sim.mjs';

const VARIANTS = {
  right: [0, {}],
  wrong4: [4, {}],
  miss3: [0, { missEvery: 3 }],
  late: [4, { lateApproval: true }],
  combined: [4, { missEvery: 3, lateApproval: true }],
};
const out = {};
for (const [name, [wrongEvery, opts]] of Object.entries(VARIANTS)) out[name] = walk(wrongEvery, opts).log.quizzes;

const [mode, ...ids] = process.argv.slice(2);
if (mode === 'first') {
  for (const id of ids) {
    for (const [name, quizzes] of Object.entries(out)) {
      const hit = Object.entries(quizzes).find(([, q]) => q.includes(id));
      console.log(id, name, hit ? hit[0] : 'not asked in any daily quiz');
    }
  }
} else {
  console.log(JSON.stringify(out, null, 1));
}
