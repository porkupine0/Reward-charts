// Review script: for each lesson day, the manual sections docs/driving-syllabus.md plans for it vs the manual pages that
// lesson's questions and key points actually cite; and, for every manual section, how many lesson and form citations it has.
//   node scripts/syllabus-coverage.mjs            prints both tables
// Sections come from the manual's table of contents (page of each section's start; a section runs to the page before the
// next one starts, or only its start page when several sections share it).
import { readFileSync } from 'node:fs';
const root = new URL('../', import.meta.url).pathname;
const V = JSON.parse(readFileSync(root + 'version.json')).v;
const C = await import(root + 'driving-course.js?v=' + V);
const T = await import(root + 'driving-tests.js?v=' + V);
const toc = '1.1 4|1.2 5|1.3 5|2.1 6|2.2 8|2.3 9|2.4 10|2.5 11|2.6 11|2.7 11|2.8 11|2.9 11|2.10 12|2.11 14|2.12 15|2.13 15|2.14 15|2.15 15|2.16 16|2.17 16|2.18 16|2.19 17|2.20 18|2.21 18|2.22 18|2.23 19|2.24 20|2.25 21|2.26 21|2.27 22|2.28 22|3.1 23|3.2 25|3.3 26|3.4 34|3.5 34|3.6 35|3.7 36|3.8 37|3.9 37|3.10 38|4.1 39|4.2 39|4.3 40|4.4 40|4.5 42|4.6 42|4.7 43|4.8 43|4.9 44|4.10 45|4.11 47|4.12 48|4.13 49|5.1 50|5.2 51|5.3 52|5.4 53|5.5 54|5.6 55|5.7 56|5.8 57|5.9 57|5.10 58|5.11 58|5.12 59|5.13 59|5.14 62|5.15 63|5.16 64'.split('|').map((x) => x.split(' '));
const range = (sec) => {
  const i = toc.findIndex(([s]) => s === sec); if (i < 0) return null;
  const s = +toc[i][1]; let e = s;
  for (let j = i + 1; j < toc.length; j++) if (+toc[j][1] > s) { e = +toc[j][1] - 1; break; }
  return [s, e];
};
const pageOf = (r) => { const m = /p\.\s?(\d+)/.exec(r || ''); return m ? +m[1] : null; };
const cites = (l) => [...(l.questions || []).map((q) => pageOf(q.ref)), ...(l.key || []).map((k) => pageOf(k.ref))].filter(Boolean);

// 1. syllabus rows: planned sections vs cited pages, per lesson
const rows = readFileSync(root + 'docs/driving-syllabus.md', 'utf8').split('<!-- units -->')[1].split('<!-- /units -->')[0].split('\n').filter((l) => /^\| \d+ \|/.test(l));
console.log('PLANNED SECTIONS NOT CITED BY THEIR LESSON (syllabus row vs lesson questions and key points)');
rows.forEach((row) => {
  const cells = row.split('|').map((c) => c.trim()); const unit = +cells[1];
  for (let d = 1; d <= 4; d++) {
    const lesson = C.LESSONS.find((l) => l.id === 'w' + unit + 'd' + d); if (!lesson) continue;
    const secs = [...(cells[2 + d].matchAll(/\(([\d.,\s]+)\)/g))].flatMap((m) => m[1].split(',').map((s) => s.trim())).filter((s) => /^\d+\.\d+$/.test(s));
    const pages = cites(lesson);
    const missing = secs.filter((s) => { const r = range(s); return r && !pages.some((p) => p >= r[0] && p <= r[1]); });
    if (missing.length) console.log('  ' + lesson.id + ' plans ' + secs.join(', ') + ' and does not cite: ' + missing.join(', '));
  }
});
// 2. every manual section: lesson and form citations
const lc = {}, fc = {};
C.LESSONS.forEach((l) => cites(l).forEach((p) => { lc[p] = (lc[p] || 0) + 1; }));
Object.values(T.FORMS).forEach((f) => f.forEach((q) => { const p = pageOf(q.ref); if (p) fc[p] = (fc[p] || 0) + 1; }));
console.log('\nMANUAL SECTIONS WITH NO LESSON CITATION');
toc.forEach(([sec]) => {
  const [s, e] = range(sec); let l = 0, f = 0; for (let p = s; p <= e; p++) { l += lc[p] || 0; f += fc[p] || 0; }
  if (!l) console.log('  ' + sec.padEnd(5) + 'pp.' + s + (e > s ? '-' + e : '') + '  lessons 0  forms ' + f + (f ? '  (FORMS ONLY)' : ''));
});
