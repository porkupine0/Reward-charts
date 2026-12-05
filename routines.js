import { SETTINGS, applySettings, toMin, atDate } from './settings.js?v=1796438688';
import { choreSteps } from './chorelists.js?v=1796438688';
import { ALL as BIBLE_ALL } from './bible.js?v=1796438688';
// After-school + bedtime routines for each kid. dow: 0 = Mon … 6 = Sun.
export const KIDS = {
  eli: { name: 'Eli', accent: '#C2501C', chart: 'eli' },
  rhett: { name: 'Rhett', accent: '#1D6FB8', chart: 'trombone' },
  isaiah: { name: 'Isaiah', accent: '#1d6b38', chart: 'zay' }
};

// Chore rotation, Mon–Sun (0 = Mon). Each day is a list; every item gets its own checkbox.
// No room is done two days in a row; Tuesday jobs are fixed; Rhett & Isaiah do laundry Saturday.
// "Not able to complete": a kid marks an item SKIP; a parent approves it as EXCUSED.
// Excused counts for credit (lists, streaks, rewards) but is recorded as not done (reading tracker).
export const SKIP = '~skip', EXCUSED = '~excused';
export const isDone = (v) => !!v && v !== SKIP;

// Ankeny schools 2026-27: weekdays with no school for students, from the district calendar's table
// (Nov 25 on; earlier days keep the lists they had). The calendar ends May 28, 2027: after that, summer
// weekdays still count as school days until a new year's dates are added here.
export const NO_SCHOOL = [['2026-11-25', '2026-11-27'], ['2026-12-21', '2027-01-01'], ['2027-01-15'], ['2027-01-18'], ['2027-02-15'], ['2027-03-12', '2027-03-19'], ['2027-04-26']];
const ymdOf = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
// A school day: Monday to Friday and not a listed day off.
export function isSchoolDay(date) {
  const dow = (date.getDay() + 6) % 7, k = ymdOf(date);
  return dow <= 4 && !NO_SCHOOL.some(([a, b]) => k >= a && k <= (b || a));
}
// Items a kid can mark "not able to do it" (parent, Dec 4: most things): every box except lights out (the
// bedtime timer and candy) and weekly items (stored per cycle, not per day). A parent approves with the PIN.
export const NOT_EXCUSABLE = ['lights'];
export const excusable = (it) => !!it && !it.weekly && !NOT_EXCUSABLE.includes(it.key) && (!it.derived || ['run', 'touches', 'drive'].includes(it.derived) || it.key === 'activity');
export const EXCUSABLE = ['reading', 'homework', 'due', 'missing', 'duolingo', 'typing', 'trombone', 'organize', 'activity', 'drive']; // (before Dec 4) kept for reference

// Chores, shower nights and lights out come from settings.js (editable on the Settings page).
export { atDate };
export const CHORES = new Proxy({}, { get: (_, kid) => SETTINGS.chores[kid] });
export { applySettings as applyConfig };

export function choreItems(kid, dow) {
  return (CHORES[kid][dow] || []).map((label, i) => {
    const it = { key: i ? 'chore' + (i + 1) : 'chore', label: 'Chore: ' + label, name: label, chore: true };
    const steps = choreSteps(SETTINGS.choreSteps, label);
    if (steps) it.steps = steps; // a step-by-step list; ticking the last step ticks the chore
    return it;
  });
}

// Shower nights (never Wednesday, it's already a late night). Eli 5 nights (not Wed or Sun); Rhett and Isaiah 3x a week.
const SHOWER = new Proxy({}, { get: (_, kid) => SETTINGS.showers[kid] || [] });

export const AFTER_SNACKS = ['Banana', 'Yogurt', 'Cheese stick', 'Fruit'];
export const BED_SNACKS = ['Fruit', 'Cheese stick', 'Yogurt', 'Cottage cheese', 'Protein shake', 'Peanut butter'];

// Bedtime: steps in order with how many minutes each takes.
// Normal nights count backward from lights out; Wednesday (and Rhett's Thursday) count forward from getting home.
const t = (h, m) => h * 60 + m;
const MIN = { snack: 10, teeth: 5 };
// Shower length: Isaiah 35 min, Eli 30, Rhett 25. (OLD_SHOWER = the old 15 min that set Thursday's start time;
// THU_SHOWER = the shower length when Thursday's lights out was set, so a longer shower starts earlier instead.)
const SHOWER_MIN = { eli: 30, rhett: 25, isaiah: 35 };
const OLD_SHOWER = 15;
const THU_SHOWER = { eli: 25, rhett: 25 };
const ORDER = {
  young: ['snack', 'shower', 'teeth', 'vitamins', 'reading'],
  eli: ['snack', 'shower', 'vitamins', 'teeth', 'reading']
};
const LIGHTS = new Proxy({}, { get: (_, kid) => toMin(SETTINGS.lights[kid]) });
const HOME = { 2: { eli: t(20, 45), rhett: t(20, 45), isaiah: t(20, 15) }, 3: { rhett: t(20, 0) } };

function duration(key, kid, showers, short) {
  if (key === 'shower') return SHOWER_MIN[kid];
  if (key === 'vitamins') return kid === 'eli' && !short ? 10 : 5;
  if (key === 'reading') return short ? 10 : kid === 'eli' ? 30 : 15;
  return MIN[key];
}

// The night before a day with no school (Friday, Saturday, or the night before a day off): later bedtime.
// Without a date (weekly views), Friday and Saturday nights.
export function noSchoolTomorrow(dow, date) {
  return date ? !isSchoolDay(new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1)) : dow === 4 || dow === 5;
}

// From Nov 26, 2026 a day off has no youth group, Awana or racquetball: no 'home by' time, no Thursday shower
// timing; it's a normal evening (the later bedtime for the night before a day off still applies).
// Earlier days keep what they had.
const offNight = (date) => !!date && ymd2(date) >= '2026-11-26' && !isSchoolDay(date);
const ymd2 = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
function schedule(kid, dow, date) {
  const showers = SHOWER[kid].includes(dow);
  const home = offNight(date) ? null : HOME[dow] && HOME[dow][kid];
  let steps = ORDER[kid === 'eli' ? 'eli' : 'young'].filter((k) => k !== 'shower' || showers);
  // Isaiah showers first, before his snack.
  if (kid === 'isaiah' && showers) steps = ['shower'].concat(steps.filter((k) => k !== 'shower'));
  const rows = [];
  if (home == null && dow === 3 && showers && kid !== 'isaiah' && !offNight(date)) {
    // Thursday: keep the old start time (old 15-min shower, snack first) and push lights out later instead.
    // (Not Isaiah: he's done by 8:00 on Thursdays like other nights, so his shower starts earlier.)
    // Lights out stays where it was (Eli 8:40); anything longer than that shower starts earlier.
    const old = ORDER[kid === 'eli' ? 'eli' : 'young'];
    const start = LIGHTS[kid] - old.reduce((sum, k) => sum + (k === 'shower' ? OLD_SHOWER : duration(k, kid, showers, false)), 0);
    const lo = start + steps.reduce((sum, k) => sum + (k === 'shower' ? THU_SHOWER[kid] || SHOWER_MIN[kid] : duration(k, kid, showers, false)), 0);
    let at = lo;
    rows.push(['lights', lo]);
    steps.slice().reverse().forEach((k) => { at -= duration(k, kid, showers, false); rows.unshift([k, at]); });
  } else if (home != null) {
    let at = home;
    steps.forEach((k) => { rows.push([k, at]); at += duration(k, kid, showers, dow === 2); });
    rows.push(['lights', at]);
  } else {
    let at = LIGHTS[kid];
    rows.unshift(['lights', at]);
    steps.slice().reverse().forEach((k) => { at -= duration(k, kid, showers, false); rows.unshift([k, at]); });
  }
  // Isaiah: glasses in their case in the kitchen after reading (they help him read), at lights out.
  if (kid === 'isaiah') { const l = rows.findIndex(([k]) => k === 'lights'); rows.splice(l, 0, ['glasses', rows[l][1]]); }
  // Eli charges his watch every night, right before reading.
  if (kid === 'eli') { const r = rows.findIndex(([k]) => k === 'reading'); rows.splice(r, 0, ['watch', rows[r][1]]); }
  // Show choir alarm: Monday and Thursday nights, 5 min before lights out.
  if (kid === 'eli' && (dow === 0 || dow === 3) && !(date && noSchoolTomorrow(dow, date))) rows.splice(rows.length - 1, 0, ['alarm', rows[rows.length - 1][1] - 5]);
  return rows;
}

export function fmtTime(min) {
  const h = Math.floor(min / 60), m = min % 60;
  return ((h + 11) % 12 + 1) + ':' + String(m).padStart(2, '0');
}

function bedLabel(key, kid, dow) {
  const showers = SHOWER[kid].includes(dow);
  return {
    snack: 'Bedtime snack',
    shower: 'Shower',
    teeth: 'Brush teeth + mouthwash',
    vitamins: kid === 'eli' ? 'Get water + take ALL vitamins' : 'Vitamins',
    reading: 'Reading',
    alarm: 'Set alarm for 6:25 am (show choir)',
    watch: 'Charge your watch',
    glasses: 'Glasses in their case in the kitchen',
    lights: 'Lights out'
  }[key];
}

export function bedtime(kid, dow, date) {
  const rows = schedule(kid, dow, date);
  // Fri/Sat: 30 min later; Rhett gets another 30 on top of Isaiah's
  const late = noSchoolTomorrow(dow, date) ? (kid === 'rhett' ? 60 : 30) : 0;
  const out = rows.map(([key, min]) => ({
    key, time: fmtTime(min + late), min: min + late, label: bedLabel(key, kid, dow),
    choices: key === 'snack' ? BED_SNACKS : null,
    hot: key === 'shower' && kid !== 'eli' && SHOWER[kid].includes(dow)
  }));
  // Eli: 5 minutes of prayer once the lights are out. It comes after lights out, so it doesn't stop the
  // bedtime timer or make him late (afterLights); same time as lights out, so lights out stays the last time.
  if (kid === 'eli') { const lo = out[out.length - 1]; out.push({ key: 'pray', time: lo.time, min: lo.min, label: 'Prayer · 5 min', sub: 'Talk with God about your day, confess your sin, and tell him what you’re thankful for.', afterLights: true }); }
  return out;
}

export function notes(kid, dow, date) {
  const off = noSchoolTomorrow(dow, date);
  const n = [];
  if (dow === 6 || dow === 0) n.push('Family dinner tonight');
  const night = !offNight(date);
  if (dow === 2 && night) n.push(kid === 'isaiah' ? 'Awana tonight · home about 8:15' : 'Youth group tonight · home about 8:45');
  if (dow === 3 && kid === 'rhett' && night) n.push('Racquetball tonight · home by 8');
  if (kid === 'eli' && (dow === 0 || dow === 3) && !off) n.push('Show choir in the morning · alarm 6:25');
  if (off) n.push('No school tomorrow · bedtime ' + (kid === 'rhett' ? '1 hour' : '30 min') + ' later');
  return n;
}

// Isaiah's weekly AELP + Awana. Each runs on its own week (AELP Thu–Wed, Awana Wed–Tue),
// shows from the day after he gets it, is meant for Fri–Sun, and stays on as "late" until done.
export const WEEKLY = {
  isaiah: [
    { key: 'aelp', label: 'AELP (once this week)', start: 3, show: [3, 4, 5, 6], late: [0, 1, 2], lateNote: 'Not done yet. Finish it by Wednesday.' },
    { key: 'awana', label: 'Awana (once this week)', start: 2, show: [3, 4, 5, 6], late: [0, 1], lateNote: 'Not done yet. Finish it before Awana Wednesday.' }
  ]
};

// Rhett's Duolingo: 10 min, Mon–Sat.
// `computer` items (typing, Duolingo, checking assignments and email, homework) wait until his chores are done.
const DUO = { key: 'duolingo', label: 'Duolingo · 10 min', opt: true, computer: true };
// Rhett's typing practice, 10 min every day (a computer task, so it waits for chores too).
const TYPING = { key: 'typing', label: 'Typing practice · 10 min', computer: true };
// Rhett's trombone practice, Fri/Sat/Sun: 20 min Friday, 30 min Saturday and Sunday (the minutes on his reward chart).
export const trombone = (dow) => ({ key: 'trombone', label: 'Practice trombone · ' + (dow === 4 ? 20 : 30) + ' min', sub: 'Use the timer on your chart page. Tap to open it.', link: 'trombone.html' });

export function afterSchool(kid, dow, runPlan, dayOff = false) {
  if (dow > 4) return [];
  const items = [
    kid === 'isaiah'
      ? { key: 'putaway', label: 'Shoes, backpack + jacket laid out together', sub: 'All in one spot, ready for the morning' }
      : { key: 'putaway', label: 'Backpack, shoes + jacket put away' },
    ...(kid === 'isaiah' ? [{ key: 'glassesHome', label: 'School glasses away, home glasses on', sub: 'In the kitchen' }] : []),
    { key: 'afterSnack', label: 'After-school snack', choices: AFTER_SNACKS },
    kid === 'isaiah' ? Object.assign({}, CLOTHES) : { key: 'clothes', label: 'Lay out clothes for tomorrow' },
    ...choreItems(kid, dow),
    { key: 'organize', label: 'Organize backpack', sub: 'Take out papers you don’t need' }
  ];
  if (kid !== 'isaiah') items.push({ key: 'due', label: 'Check assignments due', sub: 'Check your email too', computer: kid === 'rhett' });
  if (kid !== 'isaiah') items.push({ key: 'missing', label: 'Check missing assignments', computer: kid === 'rhett' });
  if (kid !== 'isaiah') items.push({ key: 'homework', label: 'Do homework', computer: kid === 'rhett' });
  if (kid === 'rhett') items.push(DUO, TYPING);
  if (kid === 'rhett' && dow === 4) items.push(trombone(dow));
  if (kid === 'eli') items.push(ELI_AFTERNOON);
  if (kid === 'rhett') items.push(RHETT_AFTERNOON);
  items.push({ weekly: true });
  if (kid === 'eli') {
    items.push(runPlan && runPlan.swim
      ? { key: 'activity', label: 'Swim practice', sub: 'Checks itself off when you tick it on your Training page. Tap to open it.', link: 'run.html', opt: !!runPlan.optional }
      : { key: 'activity', label: 'Running' + (runPlan ? ': ' + runPlan.title : ''), sub: (runPlan ? (runPlan.optional ? 'Optional today. ' : '') : dow === 4 ? 'Optional bonus run today. ' : '') + 'Checks itself off when today’s Training is done. Tap to open it.', link: 'run.html', opt: runPlan ? !!runPlan.optional : dow === 4 });
  } else if (kid === 'rhett') {
    items.push(dow === 3 && !dayOff
      ? { key: 'activity', label: 'Racquetball tonight' }
      : { key: 'activity', label: 'Move your body · 20 min', sub: 'Bike, hoops, jump rope, a walk, a workout video', link: 'trombone.html' });
  } else {
    items.push({ key: 'activity', label: 'Soccer: 600 touches', sub: 'Same box as Ball Master: tap either one', link: 'isaiah.html' });
  }
  return items;
}

// Isaiah lays out each piece of tomorrow's clothes by his bed; the box checks itself when all four are out.
const CLOTHES = { key: 'clothes', label: 'Lay out clothes downstairs', sub: 'Tap each one as it goes in your pile downstairs', parts: ['Shirt', 'Pants', 'Underwear', 'Socks'] };
// The pile goes with the glasses he'll wear the day the clothes are for (tag set in lists.js by the date).

// Weekend daytime list (Sat chore; Isaiah's weekly work).
export function weekend(kid, dow) {
  const items = [];
  if (dow === 6) items.push(kid === 'isaiah'
    ? Object.assign({}, CLOTHES, { key: 'weather', sub: 'Check the weather first · tap each one as it goes in your pile downstairs' })
    : { key: 'weather', label: 'Check weather & lay out appropriate clothes', sub: 'For school tomorrow' });
  items.push(...choreItems(kid, dow));
  if (dow === 5 && kid === 'rhett') items.push(DUO, { key: 'activity', label: 'Move your body · 20 min', sub: 'Bike, hoops, jump rope, a walk, a workout video' });
  if (kid === 'rhett') items.push(TYPING, trombone(dow)); // Saturday and Sunday
  if (kid === 'eli') items.push(Object.assign({}, MEDS2), ELI_AFTERNOON);
  if (kid === 'rhett') items.push(RHETT_AFTERNOON);
  items.push({ weekly: true });
  return items;
}

// Scheduled lights-out (minutes after midnight) for a kid on a night.
export function lightsOut(kid, dow, date) {
  const b = bedtime(kid, dow, date);
  return b[b.length - 1].min;
}

// Bedtime timer result for one night: { secs, onTime, steps } or null.
export const GRACE_MIN = 5; // default; the setting is SETTINGS.grace
export const STATUS_LABEL = { ontime: 'On time', grace: 'Grace', approved: 'Parent OK', late: 'Late' };

export function timerResult(kid, dateObj, rec, checks) { return atDate(dateObj, () => timerResultOn(kid, dateObj, rec, checks)); }
function timerResultOn(kid, dateObj, rec, checks) {
  if (!rec || !rec.start || !rec.end) return null;
  const dow = (dateObj.getDay() + 6) % 7;
  const lo = lightsOut(kid, dow, dateObj);
  const end = new Date(rec.end);
  // minutes after midnight of the checklist date (past midnight counts as late)
  // by the clock, so daylight-saving nights work; each day past the checklist date adds 24h
  const dayGap = Math.round((new Date(end.getFullYear(), end.getMonth(), end.getDate(), 12) - new Date(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate(), 12)) / 86400000);
  const endMin = dayGap * 1440 + end.getHours() * 60 + end.getMinutes();
  const day = dateObj.getFullYear() + '-' + String(dateObj.getMonth() + 1).padStart(2, '0') + '-' + String(dateObj.getDate()).padStart(2, '0');
  const steps = bedtime(kid, dow, dateObj).filter((s) => !s.afterLights && (!STARTS[s.key] || day >= STARTS[s.key]));
  const done = steps.filter((s) => checks && isDone(checks[s.key])).length;
  // Up to the grace minutes (Settings, 5 by default) past lights out still counts; beyond that only with a parent's OK.
  const lateBy = endMin - lo;
  const status = lateBy <= 0 ? 'ontime' : lateBy <= (SETTINGS.grace ?? GRACE_MIN) ? 'grace' : checks && checks.bedOk === true ? 'approved' : 'late';
  // denied: a parent looked at the late night and said no (it stays late, and drops off the to-review lists)
  const denied = status === 'late' && !!checks && checks.bedOk === 'no';
  return { secs: Math.max(0, Math.round((rec.end - rec.start) / 1000)), onTime: status !== 'late', status, denied, lateBy, endMin, lo, done, total: steps.length };
}

// Daily treat for finishing the whole morning checklist, handed out later that day.
export const MORNING_REWARD = { isaiah: 'a piece of candy' };
// When the treat is handed out, by day (Mon = 0). Saturday's morning is optional, so no treat.
export function rewardWhen(dow) {
  if (dow <= 4) return 'after school';
  if (dow === 6) return 'after church';
  return null;
}

// Isaiah's morning checklists: school days (Mon–Fri), an optional Saturday, and Sunday church mornings.
// Eli's Bible reading (from Nov 21, 2026): he picks the book and chapter he read on the checklist.
// reading: the pickers, each saved as <key>_<part> = 'Book N'; the box can be ticked once every picker has a pick.
export const BIBLE_FROM = '2026-11-21';
export const BIBLE_KEYS = ['mBible', 'bibleRead', 'pray'];
// Items added later, with the first day they show (earlier days keep the lists they had).
export const STARTS = { mBrush: '2026-11-25', mDeo: '2026-11-25', mBible: BIBLE_FROM, bibleRead: BIBLE_FROM, pray: BIBLE_FROM, mMeds: '2026-11-21', meds2: '2026-11-21',
  // Isaiah's glasses: each from the first day its time hadn't passed when it was added (Tue Nov 24, 10:30 am)
  mRead: '2026-11-29', rBibleRead: '2026-11-29', mGlasses: '2026-11-25', glassesHome: '2026-11-24', glasses: '2026-11-24',
  // Isaiah's school snack in his backpack, on any day before a school day (added Thu Dec 3)
  packSnack: '2026-12-03' };
// Eli's Ritalin on Saturday and Sunday: the morning dose records its time (mMedsAt); the second dose is due 4 hours later.
const MEDS = { key: 'mMeds', label: 'Take your Ritalin', sub: 'Records the time, so you know when the second dose is due' };
export const MEDS2 = { key: 'meds2', label: 'Second dose of Ritalin', sub: '4 hours after your morning dose' };
export const MEDS_GAP_MIN = 240;
const ELI_MORNING = { key: 'mBible', label: 'Breakfast, Bible & prayer', sub: 'Read 1 chapter. Pray over anything you’re anxious about, and pray for others.', reading: [{ part: 'ch', label: 'Chapter you read', books: BIBLE_ALL }] };
// Rhett's copy of Eli's afternoon reading box (his own key, so its history starts when he gets it)
const RHETT_AFTERNOON = Object.assign({}, { key: 'rBibleRead' }, { label: 'Read a psalm or proverb + 1 chapter from a Gospel', reading: [
  { part: 'pp', label: 'Psalm or proverb', books: ['Psalms', 'Proverbs'] },
  { part: 'gos', label: 'Gospel chapter', books: ['Matthew', 'Mark', 'Luke', 'John'] }
] });
const ELI_AFTERNOON = { key: 'bibleRead', label: 'Read a psalm or proverb + 1 chapter from a Gospel', reading: [
  { part: 'pp', label: 'Psalm or proverb', books: ['Psalms', 'Proverbs'] },
  { part: 'gos', label: 'Gospel chapter', books: ['Matthew', 'Mark', 'Luke', 'John'] }
] };

export function morning(kid, dow) {
  // Eli, every morning: Bible time, then teeth, then deodorant (own keys: Isaiah's teeth box is mTeeth)
  const eliCare = [{ key: 'mBrush', label: 'Brush your teeth' }, { key: 'mDeo', label: 'Put on deodorant' }];
  if (kid === 'eli') return dow >= 5 ? [MEDS, ELI_MORNING, ...eliCare] : [ELI_MORNING, ...eliCare];
  if (kid !== 'isaiah') return [];
  const breakfast = { key: 'mBreakfast', label: 'Eat breakfast', choices: ['Cereal', 'English muffin'] };
  const teeth = { key: 'mTeeth', label: 'Brush your teeth' };
  const read = { key: 'mRead', label: 'Read or listen to the Bible', sub: 'Today’s chapter, on your own' };
  if (dow === 5) {
    return [
      { key: 'mDress', label: 'Get dressed' },
      { key: 'mGlasses', label: 'Put on your home glasses' },
      { key: 'mScarlett', label: 'Let Scarlett out' },
      breakfast,
      read,
      teeth
    ];
  }
  const church = dow === 6;
  return [
    { key: 'mDress', label: church ? 'Get dressed for church' : 'Get dressed' },
    { key: 'mGlasses', label: church ? 'Put on your home glasses' : 'Put on your school glasses' },
    { key: 'mScarlett', label: 'Let Scarlett out' },
    breakfast,
    read,
    teeth,
    { key: 'mShoes', label: church ? 'Put on shoes + jacket' : 'Put on shoes, jacket + backpack' },
    { key: 'mDoor', label: 'Out the door on time with no meltdown', sub: 'Stayed calm even when we were in a hurry' },
    { key: 'mHigh5', label: 'High five Mom', sub: 'Records the time you’re all ready' }
  ];
}
