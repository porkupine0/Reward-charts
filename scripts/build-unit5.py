# FIRST DRAFT ONLY: unit 5 was fixed and pinned in driving-course.js on Dec 1, 2026. Do not rerun --write.
#!/usr/bin/env python3
# Unit 5 (speed, stopping and turning): the lessons' data, written into driving-course.js in one edit.
# Facts: docs/driving-unit5-plan.md (read on the manual's page pictures). Run: python3 scripts/build-unit5.py [--write]
# Without --write it prints each lesson's answer positions and length ranks; then check with checkCourse/guessReport.
import os, re, sys
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
js = lambda x: "'" + x.replace('\\', '\\\\').replace("'", "\\'") + "'"

# (id, stem, right, [3 wrong], position of right, why, page, quote)
L = [
 dict(id='w5d1', title='Speed limits and choosing a speed', video=('SP29Xuu-GL4', 'TDS Talks, Speeding', 'teensinthedriverseat', '12:18'),
  key=[('The posted limit is the most you may drive in ideal conditions; go slower when needed.', 42, 'The posted speed limit is the MAXIMUM speed you can legally drive under ideal driving conditions.'),
       ('Driving too slowly can cause a crash too: keep with the flow of traffic.', 42, 'driving too slow may also cause a crash.'),
       ('No sign in a residential or school district: 25 mph.', 42, '25 mph in a residential district or school district')],
  qs=[
   ('w5d1q1', 'The posted speed limit is the most you may legally drive when?', 'Under ideal conditions', ['At night', 'When traffic is very light', 'Whenever the road is dry'], 0,
    'The posted limit is the maximum in ideal conditions; your speed should also fit the road and the weather.', 42, 'The posted speed limit is the MAXIMUM speed you can legally drive under ideal driving conditions.'),
   ('w5d1q2', 'No speed limit sign is posted on your street in a residential district. What is the limit?', '25 mph', ['20 mph', '35 mph', '45 mph'], 1,
    'With no sign, the limit is 25 mph in a residential or school district.', 42, '25 mph in a residential district or school district'),
   ('w5d1q3', 'What does the manual say about driving well below the speed of traffic?', 'It can cause a crash too', ['It’s the safest choice on any road', 'It’s required after dark', 'It only matters on gravel roads'], 2,
    'Driving too fast causes many crashes, but driving too slowly can also cause one; keep with the flow of traffic.', 42, 'driving too slow may also cause a crash.'),
   ('w5d1q4', 'With no other limit posted, how fast may you drive on a rural interstate highway?', '70 mph', ['55 mph', '60 mph', '65 mph'], 3,
    'The general limit on rural interstate highways is 70 mph.', 42, '70 mph on rural interstate highways'),
   ('w5d1q5', 'Compared with a car at 30 mph, how far does a car at 60 mph travel before it stops?', 'Three times as far', ['The same distance', 'Twice as far, if it brakes hard', 'Five times as far'], 2,
    'A vehicle at 60 mph travels 3 times farther than one at 30 mph before stopping.', 42, 'a vehicle traveling 60 mph will travel 3 times further than a vehicle traveling 30 mph before coming to a stop.'),
   ('w5d1q6', 'With no speed limit posted, how fast may a vehicle pulling a trailer go?', '45 mph', ['35 mph', '55 mph', '60 mph'], 1,
    'Any vehicle pulling another vehicle has a general limit of 45 mph.', 42, '45 mph for any vehicle pulling another vehicle'),
  ]),
 dict(id='w5d2', title='Starting, steering and curves', video=('QasVsrpssn0', 'How to Drive on Curvy Roads (Driving Instructor Explains)', 'Zutobi Drivers Ed', '8:52'),
  key=[('Speed up gradually and smoothly.', 40, 'Accelerate gradually and smoothly.'),
       ('Hands at 9 and 3, or a little lower at 7 and 5.', 42, 'at 9 and 3 o’clock or slightly lower at 7 and 5 o’clock.'),
       ('After a turn, straighten the wheel by hand.', 42, 'When you complete a turn, straighten out the steering wheel by hand.')],
  qs=[
   ('w5d2q1', 'Your light turns green on an icy street. How should you pull away?', 'Speed up gradually and smoothly', ['Press the gas firmly so you don’t get stuck', 'Go quickly to clear the intersection', 'Rev the engine, then let off the brake'], 3,
    'Starting too fast can spin the wheels, especially on slippery roads, and make the car slide.', 40, 'Trying to start too fast can cause the drive wheels to spin, particularly on slippery surfaces'),
   ('w5d2q2', 'Where should your hands be on the steering wheel?', 'At 9 and 3, or a little lower at 7 and 5', ['At 10 and 2, close together near the top', 'One hand at the top, at 12', 'Both hands near the bottom, at 6'], 0,
    'Hold the wheel on opposite sides, at 9 and 3 or slightly lower at 7 and 5.', 42, 'at 9 and 3 o’clock or slightly lower at 7 and 5 o’clock.'),
   ('w5d2q3', 'You’re making a sharp turn at a corner. How should you turn the wheel?', 'Hand-over-hand or push-pull', ['With the palm of one hand', 'One hand at the top, pulling down', 'Spin it with your fingertips'], 2,
    'Use hand-over-hand or push-pull; turning with the palm of one hand can make you lose control.', 42, 'Do not turn the wheel with just the palm of one hand; you could lose control.'),
   ('w5d2q4', 'You’ve finished a turn. How should the wheel go back to straight?', 'Turn it back by hand', ['Let it slip through your fingers', 'Let go so it centers itself', 'Push it back with your palm'], 1,
    'Straighten the wheel by hand; letting it slip through your fingers can be dangerous.', 42, 'When you complete a turn, straighten out the steering wheel by hand.'),
   ('w5d2q5', 'Why look well down the road instead of just in front of the car?', 'You have time to steer smoothly', ['You can check your mirrors less often', 'You can drive faster safely', 'You can skip signaling'], 0,
    'Looking ahead shows where you’ll need to steer, so you have time to do it smoothly and safely.', 42, 'This way, you have time to steer smoothly and safely.'),
   ('w5d2q6', 'A curve is coming up and the road is wet. What should you do?', 'Slow down for the curve', ['Keep your speed and steer harder', 'Pass the slow car ahead first', 'Brake hard in the middle of it'], 3,
    'On wet roads, be more careful and slow down on curves.', 60, 'Be more cautious and slow down on curves and when approaching intersections.'),
  ]),
 dict(id='w5d3', title='Turning and signaling', video=('mIrcBU-OXIk', 'How To Turn Left & Right Correctly (Avoid These Mistakes!)', 'Zutobi Drivers Ed', '11:28'),
  key=[('Signal every time, even if you see no one.', 43, 'Signal even when you do not see anyone else around.'),
       ('Don’t cut corners or swing wide.', 43, 'Do not cut corners, and do not swing wide on your turns.'),
       ('Make sure the signal is off after the turn.', 43, 'Ensure the turn signal is off after the turn.')],
  qs=[
   ('w5d3q1', 'When should you signal before turning?', 'Every time, even if no one is around', ['When cars are close behind you or beside you', 'When a police car is near', 'On busy roads, not quiet ones'], 3,
    'Signal even when you see no one: someone may be in your blind spot.', 43, 'Signal even when you do not see anyone else around.'),
   ('w5d3q2', 'You’ll turn into a driveway just past a side street. When should you signal?', 'After you pass the side street', ['Before the side street, to warn early', 'A full block before both', 'Once you’ve started to turn'], 2,
    'If streets or driveways come before your turn, wait until you’ve passed them to signal.', 43, 'wait until you have passed them to signal.'),
   ('w5d3q3', 'As you make a turn, where should your car go?', 'Neither cut the corner nor swing wide', ['Swing wide to make more room', 'Cut the corner to save time', 'Drift into the next lane, then back'], 0,
    'Cutting corners and swinging wide both make a crash more likely.', 43, 'Do not cut corners, and do not swing wide on your turns.'),
   ('w5d3q4', 'You’ve finished a turn. What should you check?', 'That your turn signal is off', ['That your high beams are on', 'That the car behind has passed', 'That your hazard lights are on'], 1,
    'Make sure the turn signal is off after the turn.', 43, 'Ensure the turn signal is off after the turn.'),
   ('w5d3q5', 'When may you turn left at a red light?', 'From a one-way street onto another one-way street', ['Any time, after a full stop', 'From any left-turn lane', 'From a two-way street onto a one-way street'], 3,
    'A left on red is allowed only from the left lane of a one-way street onto another one-way street.', 43, 'You may also make a left turn at a red light if you are turning from the left lane of a one-way street onto another one-way street.'),
   ('w5d3q6', 'You need to turn around on a narrow street. What does the manual suggest?', 'Drive on to the nearest intersection', ['Make a three-point turn right where you are', 'Make a U-turn wherever you are', 'Back up to the last corner'], 2,
    'Three-point turns are generally not safe; it’s better to go on to the nearest intersection.', 43, 'It is better to proceed to the nearest intersection.'),
  ]),
 dict(id='w5d4', title='Braking and stopping distance', video=('QhGMm4aKWxc', 'NRSF Tailgating and The 3-Second Rule', 'nationalroadsafety', '3:25'),
  key=[('Stopping distance = reaction distance + braking distance.', 40, 'REACTION DISTANCE + BRAKING DISTANCE = STOPPING DISTANCE'),
       ('Braking too hard on gravel, snow, ice or even dry pavement can make you skid.', 40, 'may cause your vehicle to skid if the brakes are applied too hard.'),
       ('Use the Three-Four Second Rule to follow safely.', 48, 'is to use the “Three-Four Second Rule”')],
  qs=[
   ('w5d4q1', 'Stopping distance is made up of:', 'Reaction distance plus braking distance', ['Braking distance alone', 'Following distance plus braking distance', 'Your speed times two'], 1,
    'The manual’s chart adds the distance you travel while reacting to the distance you travel while braking.', 40, 'REACTION DISTANCE + BRAKING DISTANCE = STOPPING DISTANCE'),
   ('w5d4q2', 'You’re about to slow down where the driver behind won’t expect it. What can you do?', 'Tap the brake pedal three or four times', ['Turn on your hazard lights', 'Wave out the window', 'Flash your headlights'], 3,
    'Tapping the brake pedal three or four times quickly lets those behind you know you’re about to slow down.', 41, 'tap your brake pedal three or four times quickly.'),
   ('w5d4q3', 'You brake hard on a loose gravel road. What can happen?', 'The car can skid', ['The car stops sooner than on pavement', 'Nothing; gravel grips well', 'The brakes stop working'], 0,
    'Gravel, snow and ice, even dry pavement, can make the car skid if you brake too hard.', 40, 'may cause your vehicle to skid if the brakes are applied too hard.'),
   ('w5d4q4', 'What does the manual call its rule for a safe following distance?', 'The Three-Four Second Rule', ['The Two-Car-Length Rule', 'The One-Second Rule', 'The Ten-Foot Rule'], 2,
    'The safest and easiest way to judge a safe following distance is the Three-Four Second Rule.', 48, 'is to use the “Three-Four Second Rule”'),
   ('w5d4q5', 'Why should you avoid slowing down suddenly in traffic?', 'It can cause a crash', ['It wears out your tires faster', 'It turns off the brake lights', 'It isn’t allowed below 25 mph'], 0,
    'Slowing suddenly can cause a crash.', 48, 'Slowing suddenly can cause a crash.'),
   ('w5d4q6', 'By the manual’s chart, about how far does it take to stop from 20 mph?', 'About 69 feet', ['About 25 feet', 'About 44 feet', 'About 123 feet'], 2,
    'At 20 mph the chart shows 44 feet of reaction distance plus 25 feet of braking: 69 feet.', 40, '44ft + 25ft = 69ft'),
  ]),
]

def lesson_js(l):
    key = ',\n      '.join('k(' + js(t) + ', ' + str(p) + ', ' + js(q) + ')' for t, p, q in l['key'])
    yt, title, ch, ln = l['video']
    qs = []
    for qid, stem, right, wrong, pos, why, page, quote in l['qs']:
        ch4 = list(wrong); ch4.insert(pos, right)
        qs.append('      q(' + js(qid) + ', ' + js(stem) + ', [' + ', '.join(js(c) for c in ch4) + '], ' + str(pos) + ',\n        ' + js(why) + ', ' + str(page) + ', ' + js(quote) + ')')
    return ('  {\n    id: ' + js(l['id']) + ', title: ' + js(l['title']) + ',\n    key: [' + key + '],\n'
            '    videos: [{ yt: ' + js(yt) + ', title: ' + js(title) + ', channel: ' + js(ch) + ', len: ' + js(ln) + ' }],\n'
            '    questions: [\n' + ',\n'.join(qs) + '\n    ]\n  }')

for l in L:
    ranks = [0, 0, 0, 0]
    for qid, stem, right, wrong, pos, *_ in l['qs']:
        ranks[sum(1 for c in wrong if len(c) > len(right))] += 1
    print(l['id'], 'positions', ''.join('ABCD'[q[4]] for q in l['qs']), 'ranks', ranks)
if '--write' in sys.argv:
    s = open('driving-course.js').read()
    a = "  { id: 'w4d5', title: 'Unit 4 test', review: true, videos: [], questions: [] }\n];"
    assert s.count(a) == 1
    s = s.replace(a, "  { id: 'w4d5', title: 'Unit 4 test', review: true, videos: [], questions: [] },\n" + ',\n'.join(lesson_js(l) for l in L) +
                  ",\n  { id: 'w5d5', title: 'Unit 5 test', review: true, videos: [], questions: [] }\n];")
    open('driving-course.js', 'w').write(s)
    print('written')
