# Form F (progress test 5, opens after the Unit 10 test): fact plan (Dec 2, 2026)

Written at the end of the Dec 2 evening run, which finished units 8-10 and Form E. **Not built yet.** The next nightly
run builds it the same way as Form E (scripts/build-form-e.py is the model):
1. Write the form.
2. Run a fresh blind check, then one recheck.
3. Pin it with a "Form F is unchanged" sha test.
4. Add a sitting after w10d5 (see Forms C-E in driving-tests.js and the drive-form-e browser case).

## Rules (same as Forms C-E)
- **Blueprint:** 25 questions, with this many per topic:

  | Topic | Questions |
  |---|---|
  | Signs | 4 |
  | Signals and markings | 2 |
  | Right of way | 1 |
  | School buses and emergency vehicles | 4 |
  | Railroad crossings and work zones | 2 |
  | Alcohol and phones | 1 |
  | Speed, turns, passing and lights | 7 |
  | Highways, weather and road types | 4 |

- 8-10 number questions.
- Quotes from the manual only.
- No stem shared with a lesson or another form.
- **No fact or answer value from Form E,** since it's the form just before F:
  - 20 mph (bus amber lights, business district);
  - 180 days;
  - 60 and 70 mph;
  - 50 percent;
  - 200 feet;
  - 3 to 4 seconds;
  - the stop octagon;
  - the crossbuck;
  - the warning diamond;
  - the orange work sign;
  - steady yellow;
  - the yellow X;
  - the sidewalk;
  - a siren from an unknown direction;
  - the median;
  - rail-car stripes;
  - clearing the tracks;
  - primary offense;
  - the green arrow;
  - shoulder passing;
  - the turning lane;
  - hydroplaning;
  - dust clouds.
- **Forms A-D facts may come back** with a new stem. Facts from units 1-10 may be tested; lessons teach and forms test the same manual.

## Number facts (9). Each was checked word for word in the manual text on Dec 2.
| # | page | topic | quote | earlier use |
|---|---|---|---|---|
| 1 | 37 | Alcohol and phones | 'with an automatic one year revocation of your license and a minimum $1,250 fine' | Ask the **$1,250** fine. tD14 asked the one year, and w10d2 has the fine only in a key point |
| 2 | 24 | Speed, turns, passing and lights | 'allow at least 70 percent of the light through' | none (window tint; replaces p.49's 500 feet, which would repeat item 4's value in one form) |
| 3 | 43 | Speed, turns, passing and lights | 'signal at least 100 feet before a turn if the speed limit is 45 mph or less' | Forms A and B |
| 4 | 19 | School buses and emergency vehicles | 'Stay at least 500 feet behind any emergency vehicle using lights and sirens' | Form B |
| 5 | 21 | Speed, turns, passing and lights | 'Closer than five feet from a fire hydrant' | Form B |
| 6 | 61 | Highways, weather and road types | 'Stopping distances can be 10 times greater in ice and snow' | Forms B and D (not consecutive) |
| 7 | 41 | Speed, turns, passing and lights | 'A two-second following distance may be sufficient in normal conditions for an experienced driver' | none |
| 8 | 25 | Speed, turns, passing and lights | 'There should be at least 10 inches between the steering wheel and your chest' | none (replaces p.20's 180 days, which was tE11's fact) |
| 9 | 35 | Highways, weather and road types | 'At 60 miles per hour, a 20-pound object has the potential to exert well over 1,000 pounds of force in a sudden stop' | none. Unit 10 teaches only the brake-pedal reason, and the answer is 1,000 pounds, not 60 mph |

Spares if one doesn't work:
- p.34: '$50 fine per passenger and $100 per passenger under 18' (the seat-belt fine; this sentence can be quoted, but the caps heading next to it can't);
- p.49: 'whenever visibility is 500 feet or less' (Form A; only if item 4 changes, so 500 feet isn't the answer twice);
- p.41: 'a following distance of six or more seconds is recommended'.

Traps to watch:
- Item 7: "at least three seconds" for a beginner is on the same page. The stem must say "an experienced driver in normal conditions".
- Item 3: 300 feet (over 45 mph) is the paired trap. The stem must give the speed limit.

## Signs (4 drawn shapes, no shape twice)
Form E drew octagon, crossbuck, diamond/yellow and rectangle/orange.

Shapes left: yield, circle, pentagon, pennant, smv, plus a rectangle or diamond in a colour E didn't use.

Suggested set: yield (red), circle (yellow, railroad ahead), smv (slow-moving vehicle), and pentagon (school zone). Ask a meaning that Forms A-D asked about the same shape in a different way, or a new meaning. Check signs.js and pp.6-7 on the page pictures.

## The other 12 (non-number)
Counts: Signs 4 + Signals 2 + Right of way 1 + Buses 3 + Railroad 2 + Speed 2 + Highways 2 = 16 non-number, plus the 9 number facts = 25. Speed: items 2, 3, 5, 7, 8 + 2 = 7. Highways: items 6, 9 + 2 = 4. Buses: item 4 + 3 = 4. Alcohol: item 1. No answer value twice in the form.

Pick facts Form E didn't use, and read them on the page pictures.
- **Signals and markings (2):** a flashing red light (treat as a stop sign), and broken vs solid yellow lines (pp.8-10).
- **Right of way (1):** a pedestrian in a crosswalk, or turning left vs oncoming traffic (pp.15-17).
- **School buses and emergency vehicles (3 more):** a stopped school bus on a two-lane road, stop arm out (both directions stop); Move Over for a stopped emergency vehicle (change lanes or slow down). Don't repeat tE08-tE11's wording.
- **Railroad and work zones (2):** fines double in work zones if workers are present (p.14, check the wording); never stop on the tracks; a train needs a long distance to stop.
- **Speed and lights (2 more):** the basic rule (no faster than conditions allow); dim high beams for oncoming traffic (check the feet on p.49; its answer must not be 500 feet, item 4's value).
- **Highways (2 more):** merging onto the interstate (match the speed of traffic); a blowout (hold the wheel, ease off the gas; p.62).

The nightly run checks every pick against Forms A-E with `node scripts/quote-report.mjs` and `node scripts/guess-report.mjs` before writing.
