# FIRST DRAFT ONLY: Form D was fixed and pinned on Dec 2, 2026 (driving-tests.js / driving-course.js). Do not rerun --write.
#!/usr/bin/env python3
# Form D (progress test 3, after the Unit 6 test): 25 questions written into driving-tests.js in one edit (Dec 2, 2026).
# Facts: none from Form C (consecutive forms); Forms A-B facts may return with new stems. 8 number questions.
# Read on the page pictures: pp. 7, 20, 45-46, 56, 57, 60. Run: python3 scripts/build-form-d.py [--write]
# Once the form is checked and pinned, fix it in driving-tests.js itself; never rerun --write.
import os, re, sys
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
js = lambda x: "'" + x.replace('\\', '\\\\').replace("'", "\\'") + "'"
S, SG, RW, BUS, RR, AL, SP, HW = 'Signs', 'Signals and markings', 'Right of way', 'School buses and emergency vehicles', 'Railroad crossings and work zones', 'Alcohol and phones', 'Speed, turns, passing and lights', 'Highways, weather and road types'
# (id, topic, stem, right, [3 wrong], why, page, quote, extra). Number questions give a sort value per choice.
Q = [
 ('tD01', S, 'A sign this shape means:', 'Yield the right of way', ['Stop, then go when it’s clear', 'A no passing zone ahead', 'A railroad crossing ahead'],
  'A downward-pointing triangle means yield the right of way.', 7, 'Yield the right of way.', "sign: { shape: 'yield', color: 'red' }"),
 ('tD02', S, 'A fluorescent pink sign like this is used for:', 'Crash cleanup and other incidents', ['Road work and road maintenance ahead', 'School, bike and pedestrian warnings', 'Hospitals and other services'],
  'Fluorescent pink signs are for incident management, such as crash cleanup and debris removal.', 6, 'Warning and guide signs for incident management such as crash clean up', "sign: { shape: 'diamond', color: 'pink' }"),
 ('tD03', S, 'A sign this shape marks:', 'A school area or school crossing', ['A no passing zone', 'A railroad crossing just up ahead', 'A hazard such as a sharp curve ahead'],
  'The pentagon marks school areas and school crossings.', 7, 'Signs mark school areas and school crossings.', "sign: { shape: 'pentagon', color: 'yellow-green' }"),
 ('tD04', S, 'Where is a sign this shape placed?', 'On the left side of the road', ['On the right side of the road', 'Over the middle of the roadway', 'Only at the start of a curve'],
  'The pennant is on the left side of the road and warns of a no passing zone.', 7, 'This sign will be on the left side of the road.', "sign: { shape: 'pennant', color: 'yellow' }"),
 ('tD05', SG, 'Your light turns green, but cars are still in the intersection. What do you do?', 'Wait for them to clear, then go', ['Go, since green gives you the right of way', 'Go around them carefully on the right', 'Inch forward to show you’re going'],
  'Green means go only when the intersection is clear; yield to vehicles and pedestrians still in it.', 11, 'Go, but only when the intersection is clear.', ''),
 ('tD06', SG, 'At a pedestrian hybrid beacon, the top two red lights are flashing. What do you do?', 'Stop, then go if the crosswalk is clear', ['Go; flashing red there means you may pass', 'Stop and wait until all the lights go dark', 'Slow down, but you don’t need to stop'],
  'When the top two red lights flash, stop if you haven’t already, then go with caution if the crosswalk is clear.', 18, 'Motorists must stop if they haven’t already done so, and may then proceed with caution if the crosswalk is clear.', ''),
 ('tD07', RW, 'What do Iowa’s right-of-way rules do?', 'Say who must yield, not who has it', ['Say the larger vehicle always goes first', 'Give it to whoever signals first', 'Give cars the right of way over bikes'],
  'The law says who must yield; it doesn’t give anyone the right of way.', 18, 'The law says who must yield the right-of-way', ''),
 ('tD08', BUS, 'On a four-lane highway, you come up behind a school bus stopped with its stop arm out. What do you do?', 'Stop behind it, the same as on two lanes', ['Pass it slowly in the left lane', 'Keep going: four lanes don’t have to stop', 'Stop only if children are crossing'],
  'Coming up from behind, the rules on four lanes are the same as on two or three lanes: stop.', 20, 'When approaching from the rear, the rules are the same as for a two- or three- lane road.', ''),
 ('tD09', BUS, 'You’re in the middle of an intersection when you hear an ambulance’s siren. What do you do?', 'Drive through, then pull over to the right', ['Stop right where you are in the intersection', 'Back up slowly and carefully out of the way', 'Turn left to get out of its way'],
  'If you’re in an intersection, drive through it before you pull over.', 19, 'If you are in an intersection (including roundabouts), drive through the intersection before you pull over.', ''),
 ('tD10', BUS, 'Iowa’s Move Over or Slow Down Law also covers which of these, when stopped?', 'A car with its hazard lights on', ['Any car parked on the shoulder of the road', 'A city bus stopped at its bus stop', 'A car waiting to turn left'],
  'The law covers any stopped vehicle, including a passenger car, that has its hazard lights on.', 22, 'Any stopped motor vehicle, including a passenger vehicle, that is continually displaying hazard lights.', ''),
 ('tD11', BUS, 'You can’t safely change lanes for a stopped tow truck with flashing lights, so you slow down. What speed does the law set?', 'Whatever suits the conditions', ['20 mph below the posted limit', 'No more than 25 mph, by law', 'Half the posted limit, at most'],
  'No speed is set: it must be reasonable and proper for the conditions, and you must be ready to stop.', 22, 'While no speed is specified, it must be reasonable and proper for the existing conditions.', ''),
 ('tD12', RR, 'How far from railroad tracks must a school bus stop before crossing?', 'Within 15 to 50 feet', ['Within 5 to 10 feet', 'Within 60 to 100 feet', 'Within 100 to 200 feet'],
  'School buses, charter buses, rides for hire and hazardous-materials vehicles must stop within 15 to 50 feet of the tracks.', 12, 'must stop within 15 to 50 feet of railroad tracks before crossing.', 'num', [15, 5, 60, 100]),
 ('tD13', RR, 'A crossing’s lights are flashing, but you can’t see a train. What do you do?', 'Cross only after the lights stop', ['Cross if you can see far both ways', 'Cross slowly with your windows down', 'Cross after waiting one full minute'],
  'Flashing lights mean a train is coming: don’t cross while they flash.', 12, 'If the lights are flashing or gates are down, it means a train is approaching.', ''),
 ('tD14', AL, 'If you refuse a breath test, for how long is your license revoked?', 'One year', ['Thirty days', 'Ninety days', 'Six months'],
  'Refusing a test is worse than failing one: an automatic one-year revocation and a fine.', 37, 'The consequences for refusing a breathalyzer test are more severe than failing a test, with an automatic one year revocation of your license', 'num', [365, 30, 90, 180]),
 ('tD15', SP, 'With no sign posted, what is the speed limit in a suburban district?', '45 mph', ['35 mph', '55 mph', '65 mph'],
  'Unposted, a suburban district is 45 mph.', 42, '45 mph in any suburban district', 'num', [45, 35, 55, 65]),
 ('tD16', SP, 'Your car needs at least one red light on the back. From how far away must it be visible?', 'At least 500 feet', ['At least 100 feet', 'At least 300 feet', 'At least 1,000 feet'],
  'You need at least one red light on the back, visible for at least 500 feet.', 24, 'it should be visible for at least 500 feet', 'num', [500, 100, 300, 1000]),
 ('tD17', SP, 'What is a good rule of thumb for turning on your headlights?', 'Whenever your wipers are on', ['Only from sunset to sunrise', 'When the streetlights come on', 'Only on highways after dark'],
  'Turn your headlights on whenever you turn your windshield wipers on.', 49, 'A good rule of thumb is to turn your headlights on whenever you turn your windshield wipers on.', ''),
 ('tD18', SP, 'When should you use your high beams?', 'Where no other drivers will see them', ['In fog, to see farther ahead', 'In heavy rain or snow', 'On city streets, where lights are dim'],
  'Use high beams only when other drivers won’t see them, such as on isolated roads with little traffic.', 56, 'High beams should only be used when other drivers won’t see them, such as isolated roadways with little traffic.', ''),
 ('tD19', SP, 'In which of these places is passing illegal?', 'Going around a curve you can’t see past', ['On a straight road with a broken yellow line', 'In the left lane of a four-lane highway', 'More than 100 feet past an intersection'],
  'Don’t pass going around a curve when your view of the road is blocked.', 46, 'Do not pass going around a curve when your view along the roadway is obstructed.', ''),
 ('tD20', SP, 'You park on a street with a curb. What is the farthest you may be from the curb?', '18 inches', ['12 inches', '24 inches', '36 inches'],
  'If there is a curb, park within 18 inches of it or closer.', 21, 'If there is a curb, park within 18 inches of the curb or closer.', 'num', [18, 12, 24, 36]),
 ('tD21', SP, 'Oncoming headlights are blinding you at night. What should you do?', 'Slow down and watch the right edge line', ['Flash your high beams back at them', 'Look into the lights so your eyes adjust', 'Speed up to get past them sooner'],
  'If you’re blinded by headlights, slow down and watch the white stripe at the right edge of the road.', 56, 'If you are blinded by another vehicle’s headlights, slow down and watch the white stripe at the right edge of the pavement.', ''),
 ('tD22', HW, 'On wet or slippery roads, what following distance should you keep?', 'Five or six seconds', ['Two or three seconds', 'Three or four seconds', 'Eight or nine seconds'],
  'On wet or slippery roads, drive slower than normal and increase your following distance to five or six seconds.', 60, 'Drive slower than normal and increase your following distance to five or six seconds.', 'num', [5, 2, 3, 8]),
 ('tD23', HW, 'About how fast do snowplows usually go?', '25 to 35 mph', ['35 to 45 mph', '45 to 55 mph', '55 to 65 mph'],
  'Snowplows usually go 25-35 mph, and many drivers hit them from behind.', 61, 'Snowplows typically operate at 25-35 mph.', 'num', [25, 35, 45, 55]),
 ('tD24', HW, 'A crash must be reported to police. Within how long must you report it?', '72 hours', ['12 hours', '24 hours', '48 hours'],
  'Not reporting within 72 hours costs you your driving privileges, and more penalties.', 63, 'Failure to do so within 72 hours of the incident will result in the loss of your driving privileges', 'num', [72, 12, 24, 48]),
 ('tD25', HW, 'A deer jumps onto the road and there’s no time to stop. What does the manual say?', 'Don’t swerve or veer away from it', ['Swerve hard to go around it', 'Speed up to get past it first', 'Steer onto the shoulder to miss it'],
  'If there’s no time to stop, don’t swerve or veer: that will likely cause a worse crash.', 57, 'If an animal is encountered, and there isn’t time to stop, don’t swerve or veer as this will likely result in a more severe crash.', ''),
]
# Position of the right answer for each non-number question (number questions are sorted by value).
POS = {'tD01': 2, 'tD02': 0, 'tD03': 2, 'tD04': 1, 'tD05': 0, 'tD06': 2, 'tD07': 2, 'tD08': 0, 'tD09': 3, 'tD10': 1, 'tD11': 3,
       'tD13': 2, 'tD17': 3, 'tD18': 0, 'tD19': 1, 'tD21': 3, 'tD25': 0}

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
    assert not re.search(r'^  D: \[', s, re.M), 'Form D is already written: fix it in driving-tests.js'
    a = '\n  ]\n};'
    assert s.count(a) == 1
    block = ('\n  ],\n  // Form D: progress test 3 (after unit 6). No fact from Form C; 8 number questions; four drawn signs, each a\n'
             '  // different shape. Built by scripts/build-form-d.py (Dec 2, 2026).\n  D: [\n' + ',\n'.join(out) + '\n  ]\n};')
    s = s.replace(a, block)
    open('driving-tests.js', 'w').write(s)
    print('written')
