# FIRST DRAFT ONLY: unit 6 was fixed and pinned in driving-course.js on Dec 2, 2026. Do not rerun --write.
#!/usr/bin/env python3
# Unit 6 (highways and passing): the lessons' data, written into driving-course.js in one edit (Dec 2, 2026).
# Facts read on the manual's page pictures (pp. 45, 46, 51, 56) and its text (pp. 8, 9, 16, 42).
# Run: python3 scripts/build-unit6.py [--write]. Without --write it prints positions and length ranks.
# Once the unit is checked and pinned, fix questions in driving-course.js itself; never rerun --write.
import os, re, sys
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
js = lambda x: "'" + x.replace('\\', '\\\\').replace("'", "\\'") + "'"
CA = ' (This channel may not be from the US: listen for km/h or rules that differ.)'

# (id, stem, right, [3 wrong], position of right, why, page, quote[, 'num' to sort number choices])
L = [
 dict(id='w6d1', title='Merging onto the interstate, and crossing a four-lane road',
  video=('dYUxQPrpCsY', 'How to Merge onto a Freeway, Motorway, or Interstate', 'Smart Drive Test', '9:07',
         'Iowa’s manual: use the acceleration area to reach the speed of traffic and merge when it’s safe; don’t stop on the ramp unless you absolutely must.' + CA),
  key=[('Entrance area: look at the traffic and judge the space and speed you need.', 51, 'This stretch gives you time to scan the roadway and evaluate how much space you have to enter and what speed is needed.'),
       ('Acceleration area: get up to the speed of traffic, then merge when it’s safe.', 51, 'Use this area to bring your vehicle up to the speed of traffic and merge when safe to do so.'),
       ('Crossing a rural four-lane road: one direction at a time, stopping in the median.', 51, 'Do not try to cross both directions of traffic at one time to avoid stopping in the median.')],
  qs=[
   ('w6d1q1', 'You’re on the first stretch of an on-ramp, the entrance area. What is it for?', 'Judging the space and speed you’ll need', ['Reaching the speed of the traffic you’ll join', 'Stopping to wait for a big enough gap', 'Letting the car behind you go ahead first'], 2,
    'The entrance area gives you time to scan the road and work out how much space you have and what speed you need.', 51, 'This stretch gives you time to scan the roadway and evaluate how much space you have to enter and what speed is needed.'),
   ('w6d1q2', 'You’re in the acceleration area of an on-ramp. How fast should you be going as you merge?', 'At the speed of traffic', ['10 mph under the speed of traffic', 'At the speed on the ramp’s sign', 'Slowly, so the cars can see you coming'], 0,
    'Use the acceleration area to bring your vehicle up to the speed of traffic, and merge when it’s safe.', 51, 'Use this area to bring your vehicle up to the speed of traffic and merge when safe to do so.'),
   ('w6d1q3', 'What does the manual say about stopping on an on-ramp?', 'Stop only if it’s absolutely necessary', ['Stop at the end of the ramp every time', 'Stop if any car is beside you in the lane', 'Stop and wait for the right lane to be empty'], 3,
    'Don’t stop completely on the ramp unless it’s absolutely necessary.', 51, 'Do not completely stop on the ramp unless absolutely necessary.'),
   ('w6d1q4', 'You’re at a stop sign, about to cross a rural four-lane road with a median. How do you cross?', 'Cross one half, then stop in the median', ['Wait for a gap both ways, then cross at once', 'Cross when a car on the road waves you on', 'Cross when the car on your right has passed'], 1,
    'Don’t try to cross both directions at once: go into the median when it’s safe and stop there before crossing the rest.', 51, 'Do not try to cross both directions of traffic at one time to avoid stopping in the median.'),
   ('w6d1q5', 'You’ve stopped in the median of a rural four-lane road. Which way do you look before crossing the second half?', 'To the right', ['To the left', 'Behind you, over your shoulder', 'Straight across, at the far side'], 0,
    'Stay stopped in the median and look right; cross or turn left when it’s safe.', 51, 'Remain stopped in the median. Look right.'),
   ('w6d1q6', 'Why might a semi crossing a rural four-lane road not fit in the median?', 'The median may be too narrow for it', ['Semis aren’t allowed to stop there', 'It must keep moving to hold its load', 'It has the right of way over cars'], 3,
    'Longer vehicles, such as semis, may not be able to stop in the median if it’s narrow.', 51, 'Be aware that longer vehicles, such as semis, may not be able to stop in the median if the median is narrow.'),
  ]),
 dict(id='w6d2', title='Interstate lanes, speeds and wrong-way exits',
  video=('vLVMW8KnfBE', 'MnDOT | Zipper Merge Instructional PSA', 'Minnesota Department of Transportation (MnDOT)', '3:01',
         'This is Minnesota’s video. Iowa’s manual doesn’t describe the zipper merge; it does say traffic must yield when merging, so take turns and let cars in.'),
  key=[('Two or more lanes your way: the left lane is generally for passing.', 16, 'the left lane is generally used for passing.'),
       ('Lots of entering traffic on three or more lanes: the center lane is best.', 16, 'If there is a lot of entering traffic, it’s best to use the center lane.'),
       ('No sign on an urban interstate: 60 mph. Vehicles that can’t go 40 mph aren’t allowed on the interstate.', 42, 'Vehicles that cannot go at least that fast under normal conditions are not allowed on the interstate.')],
  qs=[
   ('w6d2q1', 'You’ve just passed a slower car on an interstate with two lanes your way. Where should you drive now?', 'Back in the right lane, once it’s safe', ['Stay in the left lane until your exit', 'In whichever lane has fewer cars in it', 'In the left lane, since you’re faster'], 1,
    'With two or more lanes going your way, the left lane is generally used for passing.', 16, 'the left lane is generally used for passing.'),
   ('w6d2q2', 'Lots of cars are coming in from the ramps on a three-lane interstate. Which lane does the manual say is best?', 'The center lane', ['The right lane', 'The left lane', 'The lane moving fastest'], 3,
    'With three or more lanes, stay right or center except to pass; with a lot of entering traffic, the center lane is best.', 16, 'If there is a lot of entering traffic, it’s best to use the center lane.'),
   ('w6d2q3', 'With no sign posted, what is the speed limit on an urban interstate, in a city?', '60 mph', ['55 mph', '65 mph', '70 mph'], 0,
    'Unposted, urban interstates are 60 mph; rural interstates are 70 mph.', 42, '60 mph on all primary roads, urban interstate highways', 'num'),
   ('w6d2q4', 'A vehicle can’t reach 40 mph, even in normal conditions. What does Iowa law say about the interstate?', 'It can’t use the interstate', ['It must drive with its hazards on', 'It must stay in the right lane', 'It may drive on the shoulder'], 2,
    'The interstate has a 40 mph minimum; vehicles that can’t go that fast in normal conditions aren’t allowed on it.', 42, 'Vehicles that cannot go at least that fast under normal conditions are not allowed on the interstate.'),
   ('w6d2q5', 'You pass a WRONG WAY sign and realize you’re facing oncoming traffic. What should you do?', 'Pull off the road, stop, and turn around', ['Keep going slowly with your hazard lights on', 'Stay in the lane and flash your headlights', 'Speed up to get off at the next exit'], 0,
    'You’ve entered a lane of oncoming traffic: get your vehicle off the traveled road, stopped, and turned around.', 8, 'Remove your vehicle from the traveled portion of the road and get stopped and turned around'),
   ('w6d2q6', 'Leaving the interstate, you see a RAMP 35 MPH sign on the exit ramp. What does it tell you?', 'The recommended speed on the ramp', ['The slowest speed allowed on the ramp', 'The speed of the traffic you’ll merge into', 'The speed limit for trucks on the ramp'], 2,
    'A RAMP SPEED sign shows the recommended speed on an exit ramp.', 9, 'The recommended speed on an exit ramp.'),
  ]),
 dict(id='w6d3', title='Two-lane highways and rural roads',
  video=('jUmB7aQ3S10', '5 Tips for Safer Driving on 2-Lane Highways', 'Smart Drive Test', '9:32',
         'Iowa’s manual: on narrow gravel roads, slow down and keep as far right as is safe; before a hilltop or curve, slow down and move right.' + CA),
  key=[('Before a hilltop or curve on a rural road: slow down, move right, and watch for oncoming cars.', 56, 'Before reaching the crest of a hill or before entering a curve, slow down, move to the right side of the road and watch for oncoming vehicles.'),
       ('A narrow bridge may fit only one car: be ready to stop for oncoming traffic.', 56, 'Be prepared to stop for oncoming traffic.'),
       ('Never pass over the center yellow lines; a broken white line in your lane means you may pass.', 45, 'Passing is allowed when a broken white line is in your lane.')],
  qs=[
   ('w6d3q1', 'On a gravel road with no lane lines, a car is coming toward you. What should you do?', 'Slow down and keep as far right as is safe', ['Keep to the middle, where the gravel is firm', 'Speed up to get past its dust cloud', 'Stay on the crown of the road until it’s close'], 2,
    'Gravel roads are narrow with no lane markings: slow down, go carefully, and move as far right as is safe.', 56, 'Slow down and proceed with caution, moving as far to the right as safe to do so.'),
   ('w6d3q2', 'You’re nearing the top of a hill on a narrow rural road. What should you do before the crest?', 'Slow down and move to the right', ['Speed up so you clear it quickly', 'Move to the center to see over it', 'Keep your speed and your lane position'], 0,
    'Before the crest of a hill or a curve, slow down, move to the right, and watch for oncoming vehicles.', 56, 'Before reaching the crest of a hill or before entering a curve, slow down, move to the right side of the road and watch for oncoming vehicles.'),
   ('w6d3q3', 'A bridge ahead on a gravel road is only wide enough for one car. What should you do?', 'Be ready to stop for oncoming traffic', ['Speed up to cross before anyone comes', 'Cross in the middle so you have room', 'Keep right and cross at your normal speed'], 3,
    'Many bridges on gravel roads fit only one vehicle at a time; be prepared to stop for oncoming traffic.', 56, 'Be prepared to stop for oncoming traffic.'),
   ('w6d3q4', 'A four-lane road has a double yellow center line and broken white lines between the lanes on your side. Where may you pass?', 'Over the broken white line only', ['Over either line, when it’s clear', 'Over the yellow line, when no one is coming', 'Nowhere, because of the double yellow'], 1,
    'No passing either way over the center yellow lines; passing is allowed when a broken white line is in your lane.', 45, 'Passing is allowed when a broken white line is in your lane.'),
   ('w6d3q5', 'You come up behind a wide tractor on a rural road. What does the manual warn about passing it?', 'It may not see you, or signal clearly', ['It must pull over to let you pass', 'Passing farm equipment is always illegal', 'It must move onto the shoulder for you'], 1,
    'Take extreme care passing farm equipment: its driver may not see you, and its turn signal may be hard to see.', 56, 'They may not see your vehicle and a turn-signal may be difficult to detect.'),
   ('w6d3q6', 'Compared with highways, what are hills and curves on rural roads often like?', 'Steeper and sharper', ['Gentler and wider', 'Built with wider shoulders', 'Marked with more warning signs'], 2,
    'Hills and curves on rural roads are often steeper and sharper than on highways.', 56, 'Hills and curves on rural roads are often steeper and sharper than on highways.'),
  ]),
 dict(id='w6d4', title='Passing safely',
  video=('QRQhb6Nlqnw', 'How to Pass Another Vehicle and Overtake Safely', 'Smart Drive Test', '13:32',
         'Iowa’s manual: pass only where signs or markings allow and there’s room, one vehicle at a time; never near a hilltop, on a blind curve, on the right, or within 100 feet of an intersection, railroad crossing or narrow bridge.' + CA),
  key=[('Pass only where signs or markings allow, with room to spare, and only when you need to.', 45, 'Only pass when it is necessary.'),
       ('Never pass near a hilltop, on a curve you can’t see around, or on the right.', 46, 'Do not pass on the right.'),
       ('Move back when you see the passed car’s front in your mirror and you’re well clear.', 45, 'When you see the front of the passed car in the rearview mirror and your vehicle is well clear')],
  qs=[
   ('w6d4q1', 'You want to pass a slow car on a two-lane road. What is your first step?', 'Check that there’s plenty of room ahead to pass', ['Signal and start speeding up right away', 'Edge partly into the other lane to look', 'Move up close behind it to see past'], 0,
    'First check the passing lane ahead for plenty of space; then check your mirrors and blind spots.', 45, 'Check the passing lane ahead to make sure there’s plenty of space before you try to pass.'),
   ('w6d4q2', 'You’ve checked the lane ahead, your mirrors and your blind spots. What comes next?', 'Signal, then speed up as needed', ['Pull out, then signal when you’re beside it', 'Flash your headlights, then pull out', 'Wait for the driver to wave you by'], 2,
    'Signal that you’re passing and speed up as needed.', 45, 'Signal intent to pass and accelerate as needed.'),
   ('w6d4q3', 'A broken yellow line lets you pass, but you’re nearing the top of a hill behind a slow truck. What do you do?', 'Pass only once you’re past the hilltop', ['Pass now, since the yellow line is broken', 'Pass quickly before you reach the top', 'Pass now if no headlights are showing'], 1,
    'Passing is illegal when you’re approaching the top of a hill.', 46, 'Do not pass when approaching the top of a hill.'),
   ('w6d4q4', 'A railroad crossing is coming up. How close to it may you pass another vehicle?', 'No closer than 100 feet', ['No closer than 25 feet', 'No closer than 50 feet', 'No closer than 300 feet'], 3,
    'Don’t pass within 100 feet of a railroad crossing; the same goes for intersections and signed narrow bridges.', 46, 'Do not pass within 100 feet of a railroad crossing.', 'num'),
   ('w6d4q5', 'When does oncoming traffic make passing illegal?', 'When passing would be dangerous', ['When it’s anywhere within 100 feet of you', 'When it has its high beams turned on', 'When it’s going faster than the limit'], 3,
    'Don’t pass when oncoming traffic is so close it would be dangerous to get around the vehicle you’re passing.', 46, 'Do not pass when oncoming traffic is so close it would be dangerous to try to make it around the vehicle you are passing.'),
   ('w6d4q6', 'Passing is allowed on this stretch, but there are several farm driveways ahead. What does the manual say?', 'Avoid passing where cars may pull out', ['Pass quickly before anyone pulls out', 'Pass only if the car ahead signals you', 'Driveways don’t matter where passing is allowed'], 0,
    'Avoid passing where a vehicle may enter the road ahead of you, such as intersections and driveways.', 45, 'Avoid passing in places where a vehicle may enter the roadway ahead of you such as intersections and driveways.'),
  ]),
]

def num(c):
    m = re.search(r'\d+', c); return int(m.group()) if m else 0

def choices(q):
    qid, stem, right, wrong, pos, why, page, quote, *extra = q
    ch = list(wrong); ch.insert(pos, right)
    if extra and extra[0] == 'num':
        ch.sort(key=num); pos = ch.index(right)
    return ch, pos

def lesson_js(l):
    key = ',\n      '.join('k(' + js(t) + ', ' + str(p) + ', ' + js(q) + ')' for t, p, q in l['key'])
    yt, title, chn, ln, iowa = l['video']
    qs = []
    for q in l['qs']:
        ch, pos = choices(q)
        qs.append('      q(' + js(q[0]) + ', ' + js(q[1]) + ', [' + ', '.join(js(c) for c in ch) + '], ' + str(pos) + ',\n        ' + js(q[5]) + ', ' + str(q[6]) + ', ' + js(q[7]) + ')')
    return ('  {\n    id: ' + js(l['id']) + ', title: ' + js(l['title']) + ',\n    key: [' + key + '],\n'
            '    videos: [{ yt: ' + js(yt) + ', title: ' + js(title) + ', channel: ' + js(chn) + ', len: ' + js(ln) + ',\n      iowa: ' + js(iowa) + ' }],\n'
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
    assert "id: 'w6d1'" not in s, 'unit 6 is already written: fix it in driving-course.js'
    a = "  { id: 'w5d5', title: 'Unit 5 test', review: true, videos: [], questions: [] }\n];"
    assert s.count(a) == 1
    s = s.replace(a, "  { id: 'w5d5', title: 'Unit 5 test', review: true, videos: [], questions: [] },\n" + ',\n'.join(lesson_js(l) for l in L) +
                  ",\n  { id: 'w6d5', title: 'Unit 6 test', review: true, videos: [], questions: [] }\n];")
    open('driving-course.js', 'w').write(s)
    print('written')
