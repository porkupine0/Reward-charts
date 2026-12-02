# FIRST DRAFT ONLY: unit 7 was fixed and pinned on Dec 2, 2026 (driving-tests.js / driving-course.js). Do not rerun --write.
#!/usr/bin/env python3
# Unit 7 (sharing the road): the lessons' data, written into driving-course.js in one edit (Dec 2, 2026).
# Facts read on the manual's page pictures (pp. 20, 57) and its text (pp. 19, 22, 56, 58, 59, 63).
# Run: python3 scripts/build-unit7.py [--write]. Without --write it prints positions and length ranks.
# Once the unit is checked and pinned, fix questions in driving-course.js itself; never rerun --write.
import os, re, sys
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
js = lambda x: "'" + x.replace('\\', '\\\\').replace("'", "\\'") + "'"

# (id, stem, right, [3 wrong], position of right, why, page, quote[, 'num', [sort values: right first, then wrongs]])
L = [
 dict(id='w7d1', title='School buses',
  videos=[('06ertMlQ8Ig', 'When to stop for school buses in Iowa', 'KWQC News', '1:53', None),
          ('dOjXX0dZx3s', 'School Bus Stop Laws Explained: When Do You Have to Stop?', 'Driving Explained', '4:48',
           'Iowa’s rules: on a road with three lanes or fewer, everyone stops for a stopped school bus; with four or more lanes, only traffic coming up behind it stops. Where this video differs, Iowa’s manual wins.')],
  key=[('Bus coming toward you with amber lights flashing: slow to 20 mph or less and be ready to stop.', 20, 'slow your vehicle to no more than 20 mph and be prepared to stop.'),
       ('Behind a stopped bus: stop no closer than 15 feet, and stay stopped until the arm is in and the bus moves.', 20, 'Stop no closer than 15 feet from the rear of the bus'),
       ('Four or more lanes, bus in the opposite lanes: you don’t need to stop.', 20, 'you do not need to stop, even if the bus has stopped with lights flashing and stop arm out.')],
  qs=[
   ('w7d1q1', 'On a two-lane road, a school bus coming toward you starts flashing amber lights. How fast may you go, at most?', '20 mph', ['15 mph', '25 mph', '30 mph'], 0,
    'When a bus coming toward you flashes amber lights, slow to no more than 20 mph and be ready to stop.', 20, 'slow your vehicle to no more than 20 mph and be prepared to stop.', 'num', [20, 15, 25, 30]),
   ('w7d1q2', 'You stop behind a school bus with its stop arm out. How much room do you leave behind it, at least?', '15 feet', ['5 feet', '10 feet', '25 feet'], 0,
    'Stop no closer than 15 feet from the rear of the bus.', 20, 'Stop no closer than 15 feet from the rear of the bus', 'num', [15, 5, 10, 25]),
   ('w7d1q3', 'You’re stopped in front of a school bus that has its stop arm out, facing it. When may you go?', 'Once the stop arm is pulled back in', ['Once the last child reaches the curb', 'Once the bus driver waves you on', 'Once the red lights start to flash amber'], 1,
    'Meeting the bus from the front, stay stopped until the stop arm is retracted, then go with caution.', 20, 'Remain stopped until the stop arm is retracted.'),
   ('w7d1q4', 'You’re stopped behind a school bus with its stop arm out. When may you go?', 'Once the arm is in and the bus moves', ['Once the arm is in, even if it hasn’t moved', 'Once the children are off the road', 'Once the red lights stop flashing'], 3,
    'From behind, stay stopped until the stop arm is retracted and the bus starts moving again.', 20, 'remain stopped until the stop arm is retracted and the school bus starts moving again.'),
   ('w7d1q5', 'On a four-lane highway, a school bus in the opposite lanes stops with its arm out. What do you do?', 'Keep going carefully, without stopping', ['Stop, as on any two-lane road', 'Slow to 20 mph and stop if children cross', 'Stop only if there’s no median'], 2,
    'Meeting a bus in one of the two (or more) opposite lanes, you don’t need to stop; it’s the only time you may pass a stopped bus.', 20, 'you do not need to stop, even if the bus has stopped with lights flashing and stop arm out.'),
   ('w7d1q6', 'One lane each way plus a center turn lane: a bus across from you stops with its arm out. What do you do?', 'Stop: on three lanes, everyone stops', ['Keep going: it’s across the center lane', 'Slow down, but keep moving past it', 'Stop only if children are crossing'], 1,
    'On a road of three lanes or fewer, all vehicles must stop for a stopped school bus.', 20, '3 lanes or fewer: all vehicles must stop'),
  ]),
 dict(id='w7d2', title='Emergency vehicles, Move Over, and after a crash',
  videos=[('r2MYCsumOnI', 'Move Over or Slow Down', 'Iowa DOT Answers', '2:51', None),
          ('_4DApIKjEI0', 'What to Do After a Collision Video', 'AAA', '1:38',
           'Iowa’s manual: if no one is hurt and your car can be moved, move it out of the traffic lanes first (Steer It-Clear It), then call 911.')],
  key=[('Lights and siren from any direction: pull over to the right edge; stay 500 feet behind it.', 19, 'Pull over to the right edge of the road, or as near to the right as possible'),
       ('Stopped vehicle with flashing lights: change lanes, or slow down and be ready to stop.', 22, 'you must slow down and be prepared to stop.'),
       ('Crash with no injuries and the car can move: move it out of the traffic lanes.', 22, 'Iowa law requires that you move your vehicle out of the driving lanes of traffic if the vehicle is operable and can be safely moved.')],
  qs=[
   ('w7d2q1', 'A fire truck with its lights and siren on comes up behind you. What do you do?', 'Pull over to the right as far as you can', ['Speed up so you stay ahead of it', 'Stop right where you are in your lane', 'Move into the left lane to let it by'], 3,
    'Pull over to the right edge of the road, or as near to the right as you can, for an emergency vehicle from any direction.', 19, 'Pull over to the right edge of the road, or as near to the right as possible'),
   ('w7d2q2', 'The fire truck has passed you. How far behind it should you stay?', 'At least 500 feet', ['At least 100 feet', 'At least 200 feet', 'At least 1,000 feet'], 2,
    'Stay at least 500 feet behind any emergency vehicle using lights and sirens.', 19, 'Stay at least 500 feet behind any emergency vehicle using lights and sirens.', 'num', [500, 100, 200, 1000]),
   ('w7d2q3', 'Which of these stopped vehicles with flashing lights does the Move Over law cover?', 'A garbage or recycling truck', ['A school bus loading children', 'A car stopped at a red light', 'A parked car with no lights on'], 0,
    'The law covers stopped emergency, tow, maintenance, construction, garbage and recycling vehicles with flashing lights.', 22, 'Any stopped emergency, tow, recovery, maintenance, construction, solid waste, or recycling collection vehicle'),
   ('w7d2q4', 'A police car is stopped on the shoulder with flashing lights, and traffic blocks the next lane. What must you do?', 'Slow down and be ready to stop', ['Keep your speed and stay in your lane', 'Stop in your lane until it leaves', 'Honk so the officer knows you’re there'], 1,
    'If you can’t change lanes, you must slow down and be prepared to stop.', 22, 'If a lane change is not possible, prohibited by law, or unsafe, you must slow down and be prepared to stop.'),
   ('w7d2q5', 'You’re in a small crash. No one is hurt and your car still drives. What does Iowa law say to do first?', 'Move it out of the traffic lanes', ['Leave it where it is for the police', 'Wait in the car for the tow truck', 'Swap insurance details right there'], 2,
    'With no injuries, Iowa law says to move your car out of the driving lanes if it’s safe to drive.', 22, 'Iowa law requires that you move your vehicle out of the driving lanes of traffic if the vehicle is operable and can be safely moved.'),
   ('w7d2q6', 'The police arrive after your crash. What should you have ready to show them?', 'Insurance, registration and license', ['License, title and a repair estimate', 'Insurance card and photos of the damage', 'Registration and a witness’s phone number'], 0,
    'Be ready to give the officer your insurance information, vehicle registration and driver’s license.', 63, 'Vehicle insurance information'),
  ]),
 dict(id='w7d3', title='Large trucks and farm equipment',
  videos=[('rHNUZn4e1ps', 'Sharing the Road with Trucks: Episode 2', 'VTTI’s Sharing the Road Video Series', '4:19', None),
          ('j_FfI8TDOD0', 'Our Roads, Our Safety Overview Video', 'FMCSA', '1:54', None)],
  key=[('If you can’t see the truck driver in the truck’s mirror, the driver can’t see you.', 57, 'If you can’t see the truck driver in the truck’s mirror, the truck driver can’t see you.'),
       ('Trucks take much longer to stop: don’t pull in front of one and slow down.', 57, 'Trucks and buses take much longer to stop in comparison to cars.'),
       ('Trucks swing wide left to turn right: never cut in between a truck and the curb.', 57, 'Cutting in between the truck and the curb increase the possibility of a crash.')],
  qs=[
   ('w7d3q1', 'You’re beside a semi and can’t see its driver in the truck’s side mirror. What does that tell you?', 'The driver can’t see you either', ['You’re too far back to matter', 'The mirror is aimed at the trailer', 'The driver sees you on a camera'], 2,
    'If you can’t see the truck driver in the truck’s mirror, the truck driver can’t see you: you’re in a no-zone.', 57, 'If you can’t see the truck driver in the truck’s mirror, the truck driver can’t see you.'),
   ('w7d3q2', 'You’re passing a semi. When may you pull back in front of it?', 'When its front shows in your rearview mirror', ['As soon as your back bumper clears its cab', 'When its driver flashes the headlights', 'When you’re one car length ahead of it'], 1,
    'Look for the front of the truck in your rearview mirror before you pull in front.', 57, 'look for the front of the truck in your rearview mirror before pulling in front'),
   ('w7d3q3', 'Why is it dangerous to pull in front of a semi and then slow down?', 'It needs much longer to stop than a car', ['Its driver can always see you in front', 'Its brakes work only at high speeds', 'It must keep its speed on a highway'], 3,
    'Trucks and buses take much longer to stop than cars, so cutting in front can force an emergency stop.', 57, 'Trucks and buses take much longer to stop in comparison to cars.'),
   ('w7d3q4', 'At a corner, a semi ahead swings out to the left with its right signal on. What is it doing?', 'Making room for a right turn', ['Changing its mind about the turn', 'Getting ready to pass you', 'Pulling over to let you go first'], 0,
    'Truck drivers sometimes need to swing wide to the left to make a right turn safely; watch their signals.', 57, 'Truck drivers sometimes need to swing widely to the left in order to safely negotiate a right turn.'),
   ('w7d3q5', 'That semi turning right leaves a gap between it and the curb. What should you do?', 'Stay back and give it room', ['Drive into the gap to turn right', 'Pass it on the right, quickly', 'Honk so the driver sees you'], 2,
    'Cutting in between a truck and the curb makes a crash more likely; give trucks lots of room.', 57, 'Cutting in between the truck and the curb increase the possibility of a crash.'),
   ('w7d3q6', 'You’re behind a combine near a field entrance that has no sign. What should you expect?', 'It may swing wide to turn in', ['It will signal clearly before turning', 'It must pull over to let you pass', 'It will keep going to a marked road'], 3,
    'Large farm equipment may make wide turns at unmarked entrances, and its turn signal may be hard to see.', 56, 'Large farm equipment may make wide turns at unmarked entrances.'),
  ]),
 dict(id='w7d4', title='Motorcycles, bicycles, and hot cars',
  videos=[('2gDCHSsOxmM', 'A Second Look: Sharing the Road with Motorcycles', 'Notion Pictures', '8:14',
           'Iowa’s manual: give a motorcycle a full lane when you pass, and stay at least 3 to 4 seconds behind it, farther when the road is wet.')],
  key=[('Passing a motorcycle: give it a full lane, like a car.', 58, 'When passing a motorcycle, allow a full lane for the motorcycle; never crowd into the same lane as the cycle.'),
       ('Before a right turn, watch for bicyclists coming up from behind.', 58, 'Watch for bicyclists coming from behind, especially before turning right.'),
       ('Never leave a child or pet alone in a closed car: it can pass 160 degrees in under 10 minutes.', 59, 'the inside of a vehicle can soar above 160 degrees in less than 10 minutes.')],
  qs=[
   ('w7d4q1', 'You’re passing a motorcycle on a two-lane road. How much room do you give it?', 'A full lane, the same as a car', ['Half the lane is enough room', 'Just enough to clear its mirror', 'Share its lane if it rides to the right'], 1,
    'Give a motorcycle a full lane when you pass; never crowd into its lane.', 58, 'When passing a motorcycle, allow a full lane for the motorcycle; never crowd into the same lane as the cycle.'),
   ('w7d4q2', 'The road is wet and you’re behind a motorcycle. What should you do?', 'Stay even farther back than usual', ['Follow closer so the rider sees you', 'Keep the usual two seconds back', 'Pass it before it has to stop'], 0,
    'When the road is wet or slippery, stay farther behind: a motorcycle can be unstable when it stops quickly.', 58, 'When the road is wet or slippery, stay further behind.'),
   ('w7d4q3', 'You’re about to turn right. What does the manual say to watch for coming from behind?', 'Bicyclists', ['Buses', 'Police cars', 'Delivery trucks'], 2,
    'Watch for bicyclists coming from behind, especially before turning right.', 58, 'Watch for bicyclists coming from behind, especially before turning right.'),
   ('w7d4q4', 'How does the manual say to spot bicyclists at night?', 'Watch for their reflectors or lights', ['Listen for their bike bells', 'Look for them on the sidewalk', 'Use your high beams in town'], 3,
    'Look for bicyclists at night and watch for their reflectors or lights.', 58, 'Look for bicyclists at night and watch for their reflectors or lights.'),
   ('w7d4q5', 'On a mild 78-degree day, how hot can the inside of a parked car get in just minutes?', '100 degrees', ['85 degrees', '90 degrees', '120 degrees'], 0,
    'Even on a mild 78-degree day, a parked car can reach 100 degrees inside in minutes; on hot days it can pass 160.', 59, 'Even on a mild, 78 degree day, the inside of a parked vehicle can reach 100 degrees in minutes.', 'num', [100, 85, 90, 120]),
   ('w7d4q6', 'A child is locked in a hot car and seems to be suffering from the heat. What does Iowa law allow?', 'Breaking a window to help them', ['Only waiting by the car for police', 'Pushing the car into the shade', 'Nothing unless you’re a parent'], 1,
    'Call 911; in Iowa it’s legal to break a vehicle’s window to give medical help to a person or animal trapped inside.', 59, 'In Iowa it is legal for you to break a vehicle’s window in order to provide medical attention to a person or animal trapped inside.'),
  ]),
]

def choices(q):
    qid, stem, right, wrong, pos, why, page, quote, *extra = q
    if extra and extra[0] == 'num':
        pairs = sorted(zip(extra[1], [right] + wrong)); ch = [c for _, c in pairs]; return ch, ch.index(right)
    ch = list(wrong); ch.insert(pos, right); return ch, pos

def lesson_js(l):
    key = ',\n      '.join('k(' + js(t) + ', ' + str(p) + ', ' + js(q) + ')' for t, p, q in l['key'])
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
    assert "id: 'w7d1'" not in s, 'unit 7 is already written: fix it in driving-course.js'
    a = "  { id: 'w6d5', title: 'Unit 6 test', review: true, videos: [], questions: [] }\n];"
    assert s.count(a) == 1
    s = s.replace(a, "  { id: 'w6d5', title: 'Unit 6 test', review: true, videos: [], questions: [] },\n" + ',\n'.join(lesson_js(l) for l in L) +
                  ",\n  { id: 'w7d5', title: 'Unit 7 test', review: true, videos: [], questions: [] }\n];")
    open('driving-course.js', 'w').write(s)
    print('written')
