// Review script: which manual SECTIONS (by heading, not by page) each lesson and form quote comes from.
//   node scripts/syllabus-coverage.mjs
// 1. every lesson question and key point quote (and every form question quote) is located in docs/iowa/drivers-manual.txt and
//    assigned to the section heading above it (headings like "4.13 COMMUNICATING..." found in the page text);
// 2. per syllabus row (docs/driving-syllabus.md): sections it plans vs sections its lesson actually quotes, plus the pages cited;
// 3. every section with no lesson quote (and how many form quotes it has).
// Caveat: the manual's pages are two-column, so text can interleave: read the page for any section this flags.
import { readFileSync } from 'node:fs';
const root = new URL('../', import.meta.url).pathname;
const V = JSON.parse(readFileSync(root + 'version.json')).v;
const C = await import(root + 'driving-course.js?v=' + V);
const T = await import(root + 'driving-tests.js?v=' + V);
const raw = readFileSync(root + 'docs/iowa/drivers-manual.txt', 'utf8');
const norm = (s) => s.toLowerCase().replace(/[‘’]/g, "'").replace(/[^a-z0-9]+/g, '');
// walk the manual line by line, building one normalized stream, remembering page starts and heading positions
let stream = '', page = 0; const pageAt = [], heads = [];
raw.split('\n').forEach((line) => {
  const pm = /^===== PDF page (\d+) =====/.exec(line);
  if (pm) { page = +pm[1]; pageAt.push([stream.length, page]); return; }
  const hm = /^\s*(\d)\.(\d{1,2})\s+[A-Z]/.exec(line.replace(/\s+/g, ' ').trim() === line.trim() ? line : line);
  if (hm && page >= 4 && !/\.{4,}/.test(line)) heads.push({ pos: stream.length, sec: hm[1] + '.' + hm[2], page });
  stream += norm(line);
});
const pageRange = (p) => { const i = pageAt.findIndex(([, pg]) => pg === p); return i < 0 ? [0, stream.length] : [pageAt[i][0], (pageAt[i + 1] || [stream.length])[0]]; };
const pageOf = (r) => { const m = /p\.\s?(\d+)/.exec(r || ''); return m ? +m[1] : null; };
const sectionOf = (quote, ref) => {
  const p = pageOf(ref); if (!p || !quote) return null;
  const [a, b] = pageRange(p); const nq = norm(quote);
  let at = stream.indexOf(nq, a); if (at < 0 || at >= b) { at = stream.indexOf(nq); if (at < 0) return null; }
  let h = null; for (const x of heads) if (x.pos <= at) h = x; else break;
  return h ? h.sec : null;
};
const lessonSecs = {}, lessonPages = {}, formCount = {}, lessonCount = {};
C.LESSONS.forEach((l) => {
  const secs = new Set(), pages = new Set();
  [...(l.questions || []), ...(l.key || [])].forEach((x) => {
    const p = pageOf(x.ref); if (p) pages.add(p);
    const s = sectionOf(x.quote || x.quote, x.ref); if (s) { secs.add(s); lessonCount[s] = (lessonCount[s] || 0) + 1; }
  });
  lessonSecs[l.id] = secs; lessonPages[l.id] = [...pages].sort((a, b) => a - b);
});
Object.values(T.FORMS).forEach((f) => f.forEach((q) => { const s = sectionOf(q.quote, q.ref); if (s) formCount[s] = (formCount[s] || 0) + 1; }));

console.log('PLANNED SECTIONS (syllabus row) NOT QUOTED BY THEIR LESSON; pages the lesson cites in brackets');
const rows = readFileSync(root + 'docs/driving-syllabus.md', 'utf8').split('<!-- units -->')[1].split('<!-- /units -->')[0].split('\n').filter((l) => /^\| \d+ \|/.test(l));
rows.forEach((row) => {
  const cells = row.split('|').map((c) => c.trim()); const unit = +cells[1];
  for (let d = 1; d <= 4; d++) {
    const id = 'w' + unit + 'd' + d; if (!lessonSecs[id]) continue;
    const planned = [...(cells[2 + d].matchAll(/\(([\d.,\s]+)\)/g))].flatMap((m) => m[1].split(',').map((s) => s.trim())).filter((s) => /^\d+\.\d+$/.test(s));
    const missing = planned.filter((s) => !lessonSecs[id].has(s));
    if (missing.length) console.log('  ' + id + ' plans ' + planned.join(', ') + '; not quoted: ' + missing.join(', ') + '  [pages ' + lessonPages[id].join(', ') + '; sections quoted: ' + [...lessonSecs[id]].join(', ') + ']');
  }
});
const all = [...new Set(heads.map((h) => h.sec))].sort((a, b) => a.split('.').map(Number).reduce((x, y, i) => x || (y - b.split('.').map(Number)[i]), 0) || 0);
console.log('\nSECTIONS WITH NO LESSON QUOTE (headings found: ' + all.length + ')');
all.forEach((s) => { if (!lessonCount[s]) console.log('  ' + s.padEnd(5) + 'lesson quotes 0, form quotes ' + (formCount[s] || 0) + (formCount[s] ? '  (FORMS ONLY)' : '')); });
console.log('\nlesson quotes located: ' + Object.values(lessonCount).reduce((a, b) => a + b, 0) + ', form quotes located: ' + Object.values(formCount).reduce((a, b) => a + b, 0));
