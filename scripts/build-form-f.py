# FIRST DRAFT ONLY: Form F was fixed after its blind check and pinned (driving-tests.js). Do not rerun --write.
#!/usr/bin/env python3
# FIRST DRAFT ONLY: Form F was fixed and pinned (driving-tests.js). Do not rerun --write.
# Form F (progress test 5, after the Unit 10 test): 25 questions written into driving-tests.js in one edit (Dec 2, 2026).
# Facts: none from Form E (consecutive forms; plan: docs/driving-form-f-plan.md); Forms A-D facts may return
# with new stems. 8 number questions. Read on the page pictures or checked as one-column text: pp. 6-7, 11-12, 15-16,
# 19-22, 24-25, 36, 42, 55, 58, 60. Run: python3 scripts/build-form-f.py [--write]
# Once the form is checked and pinned, fix it in driving-tests.js itself; never rerun --write.
import os, re, sys
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
js = lambda x: "'" + x.replace('\\', '\\\\').replace("'", "\\'") + "'"
S, SG, RW, BUS, RR, AL, SP, HW = 'Signs', 'Signals and markings', 'Right of way', 'School buses and emergency vehicles', 'Railroad crossings and work zones', 'Alcohol and phones', 'Speed, turns, passing and lights', 'Highways, weather and road types'
# (id, topic, stem, right, [3 wrong], why, page, quote, extra). Number questions give a sort value per choice.
Q = [
 ('tF01', S, 'You see a sign this shape ahead. What does it tell you to do?', 'Slow down and give way to cross traffic', ['Stop completely and wait for a signal', 'Speed up and merge with traffic', 'Yield only to buses and trucks'],
  'A yield sign means slow down and yield the right of way to traffic in the intersection you are crossing or the road you are entering.', 8, 'you must slow down and yield the right of way to traffic in the intersection you are crossing or roadway you are entering', "sign: { shape: 'yield', color: 'red' }"),
 ('tF02', S, 'You come to a round yellow sign. What should you expect soon?', 'A railroad crossing', ['A school crossing', 'A work zone', 'A divided highway'],
  'A round (circle) sign warns that a railroad crossing is ahead.', 7, 'Railroad crossing ahead.', "sign: { shape: 'circle', color: 'yellow' }"),
 ('tF03', S, 'You may see an orange triangle like this on the back of:', 'A farm vehicle or a horse-drawn wagon', ['A school bus or a delivery truck from the post office', 'Any car or truck that is pulling a small trailer', 'A police car or ambulance out on patrol'],
  'The slow-moving vehicle sign may be on road maintenance equipment, farm vehicles or horse-drawn wagons.', 11, 'You may see this sign on road maintenance equipment, farm vehicles, or horsedrawn wagons.', "sign: { shape: 'smv' }"),
 ('tF04', S, 'A fluorescent yellow-green sign like this can warn you about:', 'A bicycle or pedestrian crossing', ['A road work zone coming up on this road', 'A railroad crossing coming up ahead soon', 'A no passing zone coming up ahead'],
  'Yellow-green signs warn of pedestrians, bicycles and school areas.', 6, 'Pedestrian, bicycle, and school warning signs.', "sign: { shape: 'pentagon', color: 'yellow-green' }"),
 ('tF05', SG, 'A steady yellow arrow points left as you near the intersection. What does it mean?', 'The left-turn signal is about to turn red', ['The left-turn signal has just turned green', 'Left turns are allowed with care', 'Oncoming cars must now stop for you'],
  'A steady yellow arrow means the turn signal is about to turn red: don’t enter if you can stop safely.', 11, 'The left or right turn signal is about to turn red.', ''),
 ('tF06', SG, 'A solid yellow line runs beside a dashed yellow line on a two-way road. Who may pass when it’s safe?', 'Drivers on the dashed-line side', ['Drivers on the solid-line side', 'Drivers going the faster speed', 'Drivers in either direction'],
  'Passing is not allowed on the side with the solid yellow line; the dashed side may pass when safe.', 15, 'Vehicles on the side with the dashed line may pass when safe to do so.', ''),
 ('tF07', RW, 'You’re about to cross an intersection with no painted crosswalk, and someone starts to cross. What do you do?', 'Yield or stop for the pedestrian', ['Go first, since there are no lines', 'Honk so they hurry across', 'Slow down and go around them'],
  'You must yield or stop for pedestrians in marked or unmarked crosswalks.', 19, 'You must yield or stop for pedestrians in marked or unmarked crosswalks.', ''),
 ('tF08', BUS, 'On a three-lane highway, a school bus stops and puts out its stop arm. Who must stop?', 'All vehicles, from both directions', ['Just the traffic coming up behind the bus', 'Just the traffic meeting the bus head-on', 'Cars in the bus’s own lane'],
  'On roads with three lanes or fewer, all vehicles must stop for a stopped school bus with its stop arm out.', 20, '3 lanes or fewer: all vehicles must stop', ''),
 ('tF09', BUS, 'An emergency vehicle behind you has red lights flashing but no siren. What must you do?', 'Yield, since lights alone count', ['Yield only when you hear a siren', 'Keep going until it sounds its siren', 'Speed up so you clear its path'],
  'You must yield to an emergency vehicle using a siren or air horn, and/or red or blue flashing lights.', 19, 'using a siren or air horn, and/or red or blue flashing lights', ''),
 ('tF10', BUS, 'You’re inside a roundabout when an ambulance approaches with its siren on. What do you do?', 'Drive through it, then pull over', ['Stop where you are inside the roundabout', 'Pull over at once to the right side', 'Back out to let it enter'],
  'If you are in an intersection (a roundabout too), drive through it before you pull over.', 19, 'If you are in an intersection (including roundabouts), drive through the intersection before you pull over.', ''),
 ('tF11', BUS, 'How far behind an emergency vehicle using lights and sirens must you stay, at least?', '500 feet', ['200 feet', '300 feet', '1,000 feet'],
  'Stay at least 500 feet behind any emergency vehicle using lights and sirens.', 19, 'Stay at least 500 feet behind any emergency vehicle using lights and sirens', 'num', [500, 200, 300, 1000]),
 ('tF12', RR, 'Where is the only safe and legal place to cross railroad tracks?', 'At a designated crossing', ['Anywhere with a clear view', 'Anywhere without a fence', 'Wherever a path crosses'],
  'The only safe and legal place to cross railroad tracks is at designated crossings.', 12, 'The only safe and legal place for anyone to cross railroad tracks is at designated crossings.', ''),
 ('tF13', RR, 'What can happen to fines for breaking traffic laws in a work zone?', 'They may double', ['They’re waived for first offenses', 'They’re cut if workers are absent', 'They stay the same as elsewhere'],
  'Fines may double in work area zones.', 14, 'fines may double in work area zones', ''),
 ('tF14', AL, 'If you refuse a breath test, what is the minimum fine?', '$1,250', ['$250', '$2,500', '$10,000'],
  'Refusing a breath test brings an automatic one year revocation and a minimum $1,250 fine.', 37, 'an automatic one year revocation of your license and a minimum $1,250 fine', 'num', [1250, 250, 2500, 10000]),
 ('tF15', SP, 'What does a posted speed limit tell you?', 'The most you may drive in ideal conditions', ['The speed you should always drive', 'The least you may drive in the rain', 'The speed that is safe at night'],
  'The posted limit is the maximum speed you can legally drive under ideal driving conditions.', 42, 'The posted speed limit is the MAXIMUM speed you can legally drive under ideal driving conditions.', ''),
 ('tF16', SP, 'You’re turning left, and an oncoming car is going straight ahead. Who must yield?', 'You, the driver turning left', ['The car going straight ahead', 'Whoever has the faster car', 'Whoever signaled first'],
  'Drivers turning left must yield to oncoming cars going straight ahead.', 19, 'Drivers turning left must yield to oncoming cars that are going straight ahead.', ''),
 ('tF17', SP, 'Iowa law sets how much light that tinted windows next to the driver must let through, at least?', '70 percent', ['30 percent', '40 percent', '100 percent'],
  'Tinted windshields and the windows to the driver’s immediate right or left must let at least 70 percent of the light through.', 24, 'allow at least 70 percent of the light through', 'num', [70, 30, 40, 100]),
 ('tF18', SP, 'The speed limit is 40 mph. How far before a turn must you signal, at least?', '100 feet', ['200 feet', '300 feet', '1,000 feet'],
  'You must signal at least 100 feet before a turn when the limit is 45 mph or less (300 feet if faster).', 43, 'signal at least 100 feet before a turn if the speed limit is 45 mph or less', 'num', [100, 200, 300, 1000]),
 ('tF19', SP, 'What is the closest you may park to a fire hydrant?', 'Five feet', ['Three feet', 'Ten feet', 'Fifteen feet'],
  'Don’t park closer than five feet from a fire hydrant.', 21, 'Closer than five feet from a fire hydrant', 'num', [5, 3, 10, 15]),
 ('tF20', SP, 'In normal conditions, what following distance may be enough for an experienced driver?', 'Two seconds', ['One second', 'Three seconds', 'Six seconds'],
  'A two-second following distance may be enough for an experienced driver in normal conditions.', 41, 'A two-second following distance may be sufficient in normal conditions for an experienced driver', 'num', [2, 1, 3, 6]),
 ('tF21', SP, 'How far should your chest be from the steering wheel, at least?', '10 inches', ['4 inches', '16 inches', '24 inches'],
  'Keep at least 10 inches between the steering wheel and your chest, with the air bag pointing at your chest.', 25, 'There should be at least 10 inches between the steering wheel and your chest', 'num', [10, 4, 16, 24]),
 ('tF22', HW, 'A front tire blows out, and the car jerks toward the flat. What should you avoid?', 'Overcorrecting the steering', ['Easing your foot off the gas', 'Moving to the right shoulder', 'Straightening the car out'],
  'After a front tire blowout, don’t overcorrect: straighten the car, then gradually move to the right shoulder.', 62, 'Be careful not to overcorrect when steering after a front tire blowout.', ''),
 ('tF23', HW, 'A tornado warning is issued while you’re driving. Where should you not take shelter?', 'A bridge or overpass', ['A sturdy building', 'A low ditch away from the car', 'A basement or storm cellar'],
  'Stay away from bridges and overpasses during a tornado.', 60, 'Stay away from bridges and overpasses', ''),
 ('tF24', HW, 'On ice and snow, stopping distances can be how many times greater?', '10 times', ['2 times', '3 times', '5 times'],
  'Stopping distances can be 10 times greater in ice and snow.', 61, 'Stopping distances can be 10 times greater in ice and snow', 'num', [10, 2, 3, 5]),
 ('tF25', HW, 'At 60 mph, a 20-pound object in the car can press with well over how much force in a sudden stop?', '1,000 pounds', ['100 pounds', '500 pounds', '5,000 pounds'],
  'At 60 mph, a 20-pound object can exert well over 1,000 pounds of force in a sudden stop.', 35, 'At 60 miles per hour, a 20-pound object has the potential to exert well over 1,000 pounds of force in a sudden stop', 'num', [1000, 100, 500, 5000]),
]
# Position of the right answer for each non-number question (number questions are sorted by value).
POS = {'tF01': 0, 'tF02': 1, 'tF03': 3, 'tF04': 2, 'tF05': 3, 'tF06': 0, 'tF07': 1, 'tF08': 3, 'tF09': 0, 'tF10': 1,
       'tF12': 3, 'tF13': 0, 'tF15': 2, 'tF16': 2, 'tF22': 0, 'tF23': 3}

out = []; ranks = [0, 0, 0, 0]; posu = []
for row in Q:
    qid, top, stem, right, wrong, why, page, quote, extra, *vals = row
    if extra == 'num':
        pairs = sorted(zip(vals[0], [right] + wrong)); ch = [c for _, c in pairs]; pos = ch.index(right); extra = 'num: true'
    else:
        ch = list(wrong); pos = POS[qid]; ch.insert(pos, right)
    ranks[sum(1 for c in ch if len(c) > len(right))] += 1; posu.append(pos)
    core = 'q(' + ', '.join([js(qid), js(top), js(stem), '[' + ', '.join(js(c) for c in ch) + ']', str(pos)]) + ',\n      ' + js(why) + ', ' + str(page) + ', ' + js(quote) + ')'
    out.append('    { ...' + core + ', ' + extra + ' }' if extra else '    ' + core)
for row in Q: pass
print('ranks', ranks, 'positions', [posu.count(i) for i in range(4)], ''.join('ABCD'[x] for x in posu))
if '--write' in sys.argv:
    s = open('driving-tests.js').read()
    assert not re.search(r'^  F: \[', s, re.M), 'Form F is already written: fix it in driving-tests.js'
    a = '\n  ]\n};'
    assert s.count(a) == 1
    block = ('\n  ],\n  // Form F: progress test 5 (after unit 10). No fact from Form E; 8 number questions; four drawn signs, each a\n'
             '  // different shape. Built by scripts/build-form-f.py (Dec 2, 2026).\n  F: [\n' + ',\n'.join(out) + '\n  ]\n};')
    s = s.replace(a, block)
    open('driving-tests.js', 'w').write(s)
    print('written')
