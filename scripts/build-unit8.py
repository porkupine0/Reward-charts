# FIRST DRAFT ONLY: unit 8 was fixed and pinned on Dec 2, 2026 (driving-course.js). Do not rerun --write.
#!/usr/bin/env python3
# Unit 8 (railroad, work zones, backing, parking): the lessons' data, written into driving-course.js in one edit (Dec 2, 2026).
# Facts read on the manual's page pictures (pp. 12, 14, 21, 43). Plan: docs/driving-unit8-plan.md.
# Run: python3 scripts/build-unit8.py [--write]. Without --write it prints positions and length ranks.
# Once the unit is checked and pinned, fix questions in driving-course.js itself; never rerun --write.
import os, re, sys
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
js = lambda x: "'" + x.replace('\\', '\\\\').replace("'", "\\'") + "'"

# (id, stem, right, [3 wrong], position of right, why, page, quote[, 'num', [sort values: right first, then wrongs]])
L = [
 dict(id='w8d1', title='Railroad crossings',
  videos=[('Q33u7SSAPbk', "Ryan's Brain - How to Drive Near Trains", 'Operation Lifesaver', '10:53', None)],
  key=[('Never stop on the tracks: trains can’t stop quickly.', 12, 'never stop your vehicle on the railroad tracks'),
       ('Lights flashing or gates down: a train is coming. Never go around a gate.', 12, 'Do not cross when lights are flashing or try to go around the gate'),
       ('Stuck, or a signal not working: call the number on the blue and white ENS sign; no sign, call 911.', 12, 'If there is no sign, call 911')],
  qs=[
   ('w8d1q1', 'You’re coming up to a railroad crossing. What does the manual say to do with your windows and music?', 'Windows down, music off', ['Windows up, music off', 'Windows up, music low', 'Windows down, music low'], 3,
    'As you approach tracks, cut distractions: put your windows down and turn off your music.', 12, 'put your windows down, and turn off your music'),
   ('w8d1q2', 'Traffic is backed up past a crossing, and the only space left ahead is on the tracks. What do you do?', 'Wait before the tracks until there’s room', ['Pull onto the tracks if the gates are up', 'Pull up to the far rail and wait there', 'Stop on the tracks only if no train shows'], 0,
    'Never stop your vehicle on the railroad tracks: trains can’t stop quickly. Wait until you can clear them.', 12, 'never stop your vehicle on the railroad tracks'),
   ('w8d1q3', 'The gates are down at a crossing, but you can’t see a train either way. What do you do?', 'Stay stopped until the gates go up', ['Go around the gates if it looks clear', 'Cross slowly if no bell is ringing', 'Honk twice, then cross with care'], 1,
    'Gates down mean a train is coming. Don’t cross when the lights flash, and never go around the gate.', 12, 'Do not cross when lights are flashing or try to go around the gate'),
   ('w8d1q4', 'A crossing’s signal doesn’t seem to be working. Where do you find a number to call?', 'On the blue and white sign at the crossing', ['On the back of the white crossbuck post', 'On the yellow warning sign up the road', 'Painted on the road in front of the tracks'], 2,
    'Call the number on the blue and white Emergency Notification System (ENS) sign and give the crossing ID number.', 12, 'blue and white Emergency Notification System (ENS)'),
   ('w8d1q5', 'Your car is stuck on the tracks, and no emergency number is posted at the crossing. Who do you call?', 'Call 911', ['Call the Iowa DOT', 'Call the county sheriff’s office', 'Call the nearest fire station'], 0,
    'If there is no sign, call 911.', 12, 'If there is no sign, call 911'),
   ('w8d1q6', 'Two sets of tracks cross the road, and a train has just passed on the near one. What should you keep in mind?', 'Another train may be on the other track', ['A second train would sound its horn first', 'The gates may stay up for a second train', 'Only one train may use a crossing at a time'], 3,
    'Multiple tracks may mean multiple trains. Make sure you can see clearly down the tracks both ways before you go.', 12, 'Multiple tracks may mean multiple trains'),
  ]),
 dict(id='w8d2', title='Work zones',
  videos=[('6aOHMHipXXk', 'Just Drive - Work Zone Smart', 'Pennsylvania Department of Transportation', '7:32',
           'This video is from Pennsylvania. Iowa’s manual says: adjust your speed to the conditions, obey the signs and flaggers, leave more following distance, give driving your full attention, and fines may double in work zones.')],
  key=[('Orange is the color of work zone signs; most are diamond-shaped.', 14, 'Orange is the basic color'),
       ('Follow a flagger’s instructions.', 14, 'Follow their instructions'),
       ('In a work zone, leave more following distance; fines may double.', 14, 'fines may double')],
  qs=[
   ('w8d2q1', 'A worker with a STOP/SLOW paddle is directing traffic in a work zone. What do you do?', 'Follow the worker’s instructions', ['Wait for a police officer instead', 'Go on if no one is working nearby', 'Follow the car ahead of you'], 1,
    'People with stop/slow paddles help control traffic in work zones: follow their instructions.', 14, 'Follow their instructions'),
   ('w8d2q2', 'How can you tell a flagger in a work zone?', 'Bright yellow-green or orange clothing', ['Dark blue uniforms with a badge', 'White hard hats and red shirts', 'A black jacket with a white stripe'], 2,
    'Flaggers should be wearing fluorescent yellow-green or orange vests, shirts or jackets.', 14, 'fluorescent yellow green or orange vests'),
   ('w8d2q3', 'Besides STOP/SLOW paddles, what may a flagger sometimes use?', 'Red flags', ['Flashlights', 'Whistles', 'White gloves'], 3,
    'Flaggers normally use stop/slow signs; red flags may be used occasionally.', 14, 'Red flags may be used occasionally'),
   ('w8d2q4', 'What shape are most work zone signs?', 'Diamond', ['Octagon', 'Circle', 'Triangle'], 0,
    'Most signs in work areas are diamond-shaped; a few are rectangles. Orange is their color.', 14, 'Most signs in work areas are diamond-shaped'),
   ('w8d2q5', 'You’re following a car through a work zone. What should you do with your following distance?', 'Make it longer than usual', ['Keep it the same as usual', 'Close it up so no one cuts in', 'Shorten it to keep traffic moving'], 0,
    'To keep road workers safe: adjust your speed, obey signs and flaggers, increase following distance, and give driving your full attention.', 14, 'INCREASE FOLLOWING DISTANCE'),
   ('w8d2q6', 'Orange drums and cones line the lanes in a work zone. What are they for?', 'Guiding drivers safely through it', ['Marking where workers may park', 'Showing where you may pass', 'Holding up the work zone signs'], 2,
    'Barricades, panels, drums, cones and tubular markers alert drivers to unusual or dangerous conditions and guide them safely through the work zone.', 14, 'to guide drivers safely through the work zone'),
  ]),
 dict(id='w8d3', title='Backing up and reverse parking',
  videos=[('wBibYMNMatI', 'HOW TO REVERSE PARK - Easy Basic Steps For How To Back Safely Into A Stall Or Bay Parking Spot', 'Stan Cravens', '5:49', None),
          ('cWHj9EC9B1o', 'How to Reverse Park Easily | Proper Reverse Parking Technique', 'Zutobi Drivers Ed', '7:08', None)],
  key=[('Back up slowly; use the gas gently, and only when you need it.', 43, 'use the accelerator gently, and only when necessary'),
       ('Turn your head to look behind you; don’t depend on mirrors or a backup camera alone.', 43, 'turn your head to see beyond the head restraint'),
       ('Check behind the car and its blind spots before and while you back up.', 43, 'prior to and while backing up'),
       ('Back into every parking space.', None, None),
       ('To back in: stop just past the space, check all around the car, then back in slowly, turning to look where the car is going.', None, None)],
  qs=[
   ('w8d3q1', 'Why shouldn’t you trust your backup camera alone?', 'It can trick you about distance', ['It only works with lights on', 'It shows too wide a view', 'It shuts off after a moment'], 0,
    'Mirrors and backup cameras don’t give a full view and can be misleading in depth perception: turn your head too.', 43, 'can be misleading in depth perception'),
   ('w8d3q2', 'You’re about to back out of a driveway. How should you sit to see behind you?', 'Turned, looking over your right shoulder', ['Facing forward, using the mirrors', 'Turned, looking over your left shoulder', 'Leaning out of the open driver’s side window'], 1,
    'Shift your hips, put your right arm over the seat back, hold the top of the wheel with your left hand, and look over your right shoulder through the rear window.', 43, 'look over your right shoulder through the rear window'),
   ('w8d3q3', 'When you back up the way the manual describes, where does your left hand go?', 'At the top of the steering wheel', ['At the bottom of the steering wheel', 'On the gear shift, ready to brake', 'Resting in your lap, off the wheel'], 3,
    'Grasp the top of the steering wheel with your left hand while you look back over your right shoulder.', 43, 'grasp the top of the steering wheel with your left hand'),
   ('w8d3q4', 'When should you check behind the car and in its blind spots?', 'Before and while you back up', ['Only before you shift into reverse', 'Before you get in, and again at the end', 'Once you’re halfway out of the space'], 2,
    'Check all areas behind the vehicle and in its blind spots before and while backing up.', 43, 'prior to and while backing up'),
   ('w8d3q5', 'How should you use the gas pedal while backing up?', 'Gently, and only when you need to', ['Firmly, to get clear of traffic', 'Steadily, the whole way back', 'In short, quick bursts of gas'], 1,
    'Release the brake, then use the accelerator gently, and only when necessary, to keep your speed slow.', 43, 'use the accelerator gently, and only when necessary'),
   ('w8d3q6', 'While the car is rolling backward, where should you look?', 'The way the car is moving', ['At the backup camera screen', 'At the mirror on your side', 'Straight ahead over the hood'], 3,
    'Look in the direction the car is moving, through the rear side windows.', 43, 'Look in the direction the car is moving'),
  ]),
 dict(id='w8d4', title='Parking rules and parallel parking',
  videos=[('2W-5VvXcwT0', 'How to Parallel Park (Perfect Parallel Parking in 3 Easy Steps)', 'Zutobi Drivers Ed', '4:32',
           'Iowa’s manual: park within 18 inches of the curb, check traffic before you open your door, and get out on the curb side if you need to.')],
  key=[('Parked on a street: check traffic before you open the door; get out on the curb side if you need to.', 21, 'Check traffic before you open the door'),
       ('No parking on a crosswalk, a sidewalk, in an intersection, in front of a driveway, or alongside a parked car.', 21, 'parked car (double parking)'),
       ('Yellow painted curbs usually mean a no-parking zone.', 21, 'yellow painted curbs')],
  qs=[
   ('w8d4q1', 'You’ve parked on a busy street. What should you do before you open your door?', 'Check for traffic', ['Turn your hazards on', 'Honk to warn others', 'Signal to the left'], 2,
    'Check traffic before you open the door, and get out on the curb side if necessary.', 21, 'Check traffic before you open the door'),
   ('w8d4q2', 'The curb in front of a store is painted yellow. May you park there?', 'No, it marks a no-parking zone', ['No, unless your hazard lights are on', 'Yes, it marks a loading zone', 'Yes, it marks short-term parking'], 0,
    'No-parking zones are usually marked with signs, yellow painted curbs, or pavement markings.', 21, 'yellow painted curbs'),
   ('w8d4q3', 'Where does the manual say you may NOT park?', 'On a bridge outside city limits', ['In a marked space on a city street', 'In a store’s parking lot', 'Along a curb on a quiet street'], 3,
    'Don’t park on any bridge outside city limits or in highway tunnels.', 21, 'On any bridge outside city limits'),
   ('w8d4q4', 'Every space on the street is full. May you park alongside a car that’s already parked?', 'No, that’s double parking', ['Yes, if your hazard lights are on', 'Yes, it counts as street parking', 'No, unless it’s a one-way street'], 1,
    'Don’t park alongside another stopped or parked car (double parking).', 21, 'parked car (double parking)'),
   ('w8d4q5', 'You park on a street near a stop sign. How far from the sign must you be, at least?', '10 feet', ['5 feet', '15 feet', '20 feet'], 1,
    'Don’t park closer than 10 feet from a stop sign.', 21, 'Closer than 10 feet from a stop sign', 'num', [10, 5, 15, 20]),
   ('w8d4q6', 'You’ve parked along a busy city street. If you need to, which side should you get out on?', 'The curb side', ['The traffic side', 'Whichever door is closer', 'The side with more room'], 2,
    'Get out of the vehicle on the curb side if necessary.', 21, 'Get out of the vehicle on the curb side if necessary'),
  ]),
]

def choices(q):
    qid, stem, right, wrong, pos, why, page, quote, *extra = q
    if extra and extra[0] == 'num':
        pairs = sorted(zip(extra[1], [right] + wrong)); ch = [c for _, c in pairs]; return ch, ch.index(right)
    ch = list(wrong); ch.insert(pos, right); return ch, pos

def lesson_js(l):
    key = ',\n      '.join(('fam(' + js(t) + ')') if p is None else ('k(' + js(t) + ', ' + str(p) + ', ' + js(q) + ')') for t, p, q in l['key'])
    vids = []
    for yt, title, chn, ln, iowa in l['videos']:
        v = '{ yt: ' + js(yt) + ', title: ' + js(title) + ', channel: ' + js(chn) + ', len: ' + js(ln)
        vids.append(v + (',\n      iowa: ' + js(iowa) + ' }' if iowa else ' }'))
    qs = []
    for q in l['qs']:
        ch, pos = choices(q)
        qs.append('      q(' + js(q[0]) + ', ' + js(q[1]) + ', [' + ', '.join(js(c) for c in ch) + '], ' + str(pos) + ',\n        ' + js(q[5]) + ', ' + str(q[6]) + ', ' + js(q[7]) + ')')
    return ('  {\n    id: ' + js(l['id']) + ', title: ' + js(l['title']) + ',\n    key: [' + key + '],\n'
            '    videos: [' + ',\n      '.join(vids) + '],\n'
            '    questions: [\n' + ',\n'.join(qs) + '\n    ]\n  }')

allr = [0, 0, 0, 0]
for l in L:
    ranks = [0, 0, 0, 0]; ps = ''
    for q in l['qs']:
        ch, pos = choices(q); right = ch[pos]
        r = sum(1 for c in ch if len(c) > len(right)); ranks[r] += 1; allr[r] += 1; ps += 'ABCD'[pos]
    print(l['id'], 'positions', ps, 'ranks', ranks)
print('unit ranks', allr, 'max share', round(max(allr) / sum(allr), 2))
if '--write' in sys.argv:
    s = open('driving-course.js').read()
    assert "id: 'w8d1'" not in s, 'unit 8 is already written: fix it in driving-course.js'
    a = "  { id: 'w7d5', title: 'Unit 7 test', review: true, videos: [], questions: [] }\n];"
    assert s.count(a) == 1
    s = s.replace(a, "  { id: 'w7d5', title: 'Unit 7 test', review: true, videos: [], questions: [] },\n" + ',\n'.join(lesson_js(l) for l in L) +
                  ",\n  { id: 'w8d5', title: 'Unit 8 test', review: true, videos: [], questions: [] }\n];")
    open('driving-course.js', 'w').write(s)
    print('written')
