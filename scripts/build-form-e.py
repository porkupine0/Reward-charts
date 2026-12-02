#!/usr/bin/env python3
# FIRST DRAFT ONLY: Form E was fixed and pinned on Dec 2, 2026 (driving-tests.js). Do not rerun --write.
# Form E (progress test 4, after the Unit 8 test): 25 questions written into driving-tests.js in one edit (Dec 2, 2026).
# Facts: none from Form D (consecutive forms; checked against fact-supply's `used` list); Forms A-C facts may return
# with new stems. 8 number questions. Read on the page pictures or checked as one-column text: pp. 6-7, 11-12, 15-16,
# 19-22, 24-25, 36, 42, 55, 58, 60. Run: python3 scripts/build-form-e.py [--write]
# Once the form is checked and pinned, fix it in driving-tests.js itself; never rerun --write.
import os, re, sys
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
js = lambda x: "'" + x.replace('\\', '\\\\').replace("'", "\\'") + "'"
S, SG, RW, BUS, RR, AL, SP, HW = 'Signs', 'Signals and markings', 'Right of way', 'School buses and emergency vehicles', 'Railroad crossings and work zones', 'Alcohol and phones', 'Speed, turns, passing and lights', 'Highways, weather and road types'
# (id, topic, stem, right, [3 wrong], why, page, quote, extra). Number questions give a sort value per choice.
Q = [
 ('tE01', S, 'A sign this shape is used for:', 'Stop signs only', ['Stop or yield signs', 'Signs that give orders', 'School crossings only'],
  'The octagon is reserved for stop signs only.', 7, 'Shape is reserved for a stop sign only.', "sign: { shape: 'octagon', color: 'red' }"),
 ('tE02', S, 'A small sign with a number is posted under a sign like this. What does the number tell you?', 'How many sets of tracks to cross', ['How many trains go by each day on it', 'How many feet back you must stop', 'The speed limit for crossing the tracks'],
  'A number sign under the crossbucks shows how many sets of train tracks you must cross.', 7, 'A number sign under the crossbucks shows how many sets of train tracks you must cross.', "sign: { shape: 'crossbuck', color: 'white' }"),
 ('tE03', S, 'A yellow sign this shape is used to:', 'Warn of a special hazard ahead', ['Point you to fuel and food', 'Mark a school crossing ahead', 'Tell you a law you must obey'],
  'The diamond is a warning sign: it alerts you to special road hazards.', 7, 'Alerts you to special road hazards.', "sign: { shape: 'diamond', color: 'yellow' }"),
 ('tE04', S, 'An orange sign like this warns you about:', 'Road work or maintenance', ['Crash cleanup or debris', 'Parks and recreation areas', 'A school or bike crossing'],
  'Orange signs are for road work, temporary traffic control and maintenance warnings.', 6, 'Road work, temporary traffic control, and maintenance warnings.', "sign: { shape: 'rectangle', color: 'orange' }"),
 ('tE05', SG, 'Your light turns solid yellow as you near the intersection, and you can stop safely. What do you do?', 'Stop before the intersection', ['Speed up to get through it', 'Go through it with caution', 'Slow down, then go through it'],
  'On a solid yellow, don’t enter the intersection if you can stop safely.', 11, 'Do not enter the intersection if you can stop safely.', ''),
 ('tE06', SG, 'A steady yellow X shows over the lane you’re driving in. What should you do?', 'Move out of it as soon as it’s safe', ['Use it only to make a left turn', 'Keep driving in it as you normally would', 'Stop and wait under the light until it changes'],
  'A steady yellow X means the lane’s use is changing: move out of it as soon as it’s safe.', 15, 'you should move out of it as soon as it is safe to do so', ''),
 ('tE07', RW, 'You’re pulling out of a parking lot across a sidewalk, and someone is walking along it. Who goes first?', 'The person walking', ['You, since you’re moving', 'Whoever gets there first', 'You, once you signal'],
  'Drivers crossing a sidewalk or leaving a driveway, alley or parking lot must yield to pedestrians.', 19, 'must yield to pedestrians', ''),
 ('tE08', BUS, 'On a two-lane highway, a school bus coming toward you starts flashing its amber lights. What is the fastest you may go?', '20 mph', ['15 mph', '25 mph', '30 mph'],
  'When a bus coming toward you flashes amber lights, slow to no more than 20 mph and be ready to stop.', 20, 'slow your vehicle to no more than 20 mph', 'num', [20, 15, 25, 30]),
 ('tE09', BUS, 'You hear a siren but can’t tell which way the ambulance is coming from. What do you do?', 'Pull over to the right edge', ['Keep going until you see it', 'Stop in your lane right away', 'Pull over to the left edge'],
  'Pull over to the right edge when you see or hear an emergency vehicle coming from any direction.', 19, 'Pull over to the right edge of the road, or as near to the right as possible, when you see or hear an emergency vehicle approaching from any direction', ''),
 ('tE10', BUS, 'You’re on a highway split by a median. A fire truck with its siren on is coming the other way, across the median. Must you stop?', 'No, not when it’s on the other side', ['Yes, pull over to the right and stop', 'Yes, stop in your lane until it passes', 'No, but you must slow to 20 mph'],
  'On a street or highway separated by a median, you don’t have to stop for an emergency vehicle on the other side.', 19, 'and the emergency vehicle is on the other side, you do not have to stop.', ''),
 ('tE11', BUS, 'Illegally passing a stopped school bus can get your license suspended for up to:', '180 days', ['30 days', '90 days', 'Two years'],
  'Violating the school bus law may get your license suspended for up to 180 days.', 20, 'license being suspended for up to 180 days', 'num', [180, 30, 90, 730]),
 ('tE12', RR, 'Why do rail cars have reflective stripes on their sides?', 'To be seen at night and in bad weather', ['To show which way the train is heading', 'To mark the cars with hazardous loads', 'To show where the train ends'],
  'Rail cars have reflective stripes so they show up at night and in rain, snow or fog; watch for them.', 12, 'Rail cars have reflective stripes to enhance their visibility at night', ''),
 ('tE13', RR, 'Before you start across railroad tracks, what must you be sure of?', 'That you can fully clear the tracks', ['That the gates have started to go up', 'That no bell has rung for at least a minute', 'That the car ahead has stopped moving'],
  'Before crossing, be sure you can completely clear the tracks; trains are wider than the tracks.', 12, 'be sure you can completely clear the tracks', ''),
 ('tE14', AL, 'Distracted driving is a “primary” offense in Iowa. What does that mean?', 'An officer can pull you over for it', ['It only adds to another ticket', 'A first offense gets a warning', 'It counts only if you cause a crash'],
  'A primary offense means an officer can pull you over for that violation.', 36, 'meaning an officer can pull you over for a violation', ''),
 ('tE15', SP, 'With no sign posted, what is the speed limit in a business district?', '20 mph', ['15 mph', '25 mph', '30 mph'],
  'Unposted, a business district is 20 mph (residential and school districts are 25).', 42, '20 mph in any business district', 'num', [20, 15, 25, 30]),
 ('tE16', SP, 'You’re on a primary highway, and no speed limit is posted. What is the limit?', '60 mph', ['50 mph', '55 mph', '65 mph'],
  'Unposted, primary roads are 60 mph.', 42, '60 mph on all primary roads', 'num', [60, 50, 55, 65]),
 ('tE17', SP, 'How much can dirt on your headlights cut their light?', 'By 50 percent', ['By 10 percent', 'By 25 percent', 'By 100 percent'],
  'Dirt on the lenses can cut the light’s effectiveness by 50 percent: keep them clean.', 24, 'Dirt on the lenses can cut the light’s effectiveness by 50 percent', 'num', [50, 10, 25, 100]),
 ('tE18', SP, 'You have a steady green left-turn arrow. What about oncoming traffic?', 'It must stop for you', ['It may go if the way is clear', 'It has a flashing yellow light', 'It has the right of way'],
  'On a steady green arrow you may turn; oncoming traffic must stop.', 11, 'Oncoming traffic must stop.', ''),
 ('tE19', SP, 'A car ahead is waiting to turn left. May you pass it on the paved shoulder?', 'No, never pass on a shoulder', ['No, unless the shoulder is wide', 'Yes, if the shoulder is paved', 'Yes, if you signal first'],
  'Never pass on the shoulder, whether it is paved or not: other drivers won’t expect you there.', 16, 'Never pass on the shoulder, whether it is paved or not', ''),
 ('tE20', SP, 'With no signs or lane markings to guide your turn, which lane should you turn into?', 'The one closest to the lane you came from', ['The far lane, to leave more room for others', 'Whichever lane has the least traffic in it', 'The lane you will exit from next'],
  'Turn from the lane closest to where you want to go, into the lane closest to the one you came from.', 16, 'turn into the lane closest to the one you came from', ''),
 ('tE21', SP, 'Once your mirrors are set, how far behind you should you see in the rearview mirror, at least?', '200 feet', ['50 feet', '100 feet', '1,000 feet'],
  'You must be able to see at least 200 feet behind you in your rearview mirror.', 25, 'You must be able to see at least 200 feet behind you', 'num', [200, 50, 100, 1000]),
 ('tE22', HW, 'With no sign posted, what is the speed limit on a rural interstate?', '70 mph', ['55 mph', '60 mph', '65 mph'],
  'Unposted, rural interstate highways are 70 mph; a lower limit may be set.', 42, '70 mph on rural interstate highways', 'num', [70, 55, 60, 65]),
 ('tE23', HW, 'Which of these warns you that your car could hydroplane?', 'The car ahead leaves no tracks in the water', ['Rain beads up and rolls off your windshield', 'The pavement looks dull and dry, not shiny', 'Your tires start to squeal as you go into turns'],
  'Deep water, reflections on the pavement, or a car ahead that leaves no tracks on the water mean you could hydroplane: slow down.', 60, 'if the car ahead leaves no tracks on the water', ''),
 ('tE24', HW, 'You near an uncontrolled intersection on a gravel road and see no dust cloud. What should you assume?', 'A car may still be coming', ['The crossing road is likely clear', 'Any car that comes will likely stop', 'You can keep your speed'],
  'You can’t always rely on dust clouds to tell whether crossing vehicles are coming: slow down and be ready to stop.', 55, 'you can’t always rely on dust clouds to determine if crossing vehicles are approaching', ''),
 ('tE25', HW, 'You’re behind a motorcycle on a dry road. What following distance should you leave, at least?', '3 to 4 seconds', ['1 to 2 seconds', '2 to 3 seconds', '10 to 12 seconds'],
  'Behind a motorcycle, allow at least a 3-4 second following distance.', 58, 'allow at least a 3-4 second following distance', 'num', [3, 1, 2, 10]),
]
# Position of the right answer for each non-number question (number questions are sorted by value).
POS = {'tE01': 1, 'tE02': 3, 'tE03': 0, 'tE04': 2, 'tE05': 1, 'tE06': 3, 'tE07': 2, 'tE09': 0, 'tE10': 1, 'tE13': 1,
       'tE14': 0, 'tE12': 0, 'tE18': 3, 'tE19': 1, 'tE20': 0, 'tE23': 3, 'tE24': 2}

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
    assert not re.search(r'^  E: \[', s, re.M), 'Form E is already written: fix it in driving-tests.js'
    a = '\n  ]\n};'
    assert s.count(a) == 1
    block = ('\n  ],\n  // Form E: progress test 4 (after unit 8). No fact from Form D; 8 number questions; four drawn signs, each a\n'
             '  // different shape. Built by scripts/build-form-e.py (Dec 2, 2026).\n  E: [\n' + ',\n'.join(out) + '\n  ]\n};')
    s = s.replace(a, block)
    open('driving-tests.js', 'w').write(s)
    print('written')
