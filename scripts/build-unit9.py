# FIRST DRAFT ONLY: unit 9 was fixed and pinned on Dec 2, 2026 (driving-course.js). Do not rerun --write.
#!/usr/bin/env python3
# Unit 9 (night, weather, rural Iowa): the lessons' data, written into driving-course.js in one edit (Dec 2, 2026).
# Facts read on the manual's page pictures (pp. 55-57, 60-61). Plan: docs/driving-unit9-plan.md.
# Run: python3 scripts/build-unit9.py [--write]. Without --write it prints positions and length ranks.
# Once the unit is checked and pinned, fix questions in driving-course.js itself; never rerun --write.
import os, re, sys
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
js = lambda x: "'" + x.replace('\\', '\\\\').replace("'", "\\'") + "'"

# (id, stem, right, [3 wrong], position of right, why, page, quote)
L = [
 dict(id='w9d1', title='Night driving',
  videos=[('_SSInig5Fxc', 'How to Use High Beams - Car Lights Explained', 'Zutobi Drivers Ed', '3:21', None),
          ('VkHxit723uM', 'How to Use Low Beam Headlights - Car Lights Explained', 'Zutobi Drivers Ed', '3:06', None)],
  key=[('At night, lower your speed and leave more following distance.', 56, 'lower your speed and increase your following distance'),
       ('Glare: look toward the right side of the road; adjust the rearview mirror.', 56, 'Looking toward the right side of the road'),
       ('Headlights go on before the sun goes down. Use high beams only where other drivers won’t see them.', 56, 'High beams should only be used when other drivers won’t see them')],
  qs=[
   ('w9d1q1', 'It’s dark out, and you can’t see as far ahead as you can in daylight. What should you change?', 'Slow down and leave more following distance', ['Use your high beams the whole way home', 'Speed up to get home before it gets late', 'Stay close so you can follow taillights'], 2,
    'To make up for reduced visibility at night, lower your speed and increase your following distance.', 56, 'lower your speed and increase your following distance'),
   ('w9d1q2', 'An oncoming car’s headlights are glaring in your eyes. Where should you look?', 'Toward the right side of the road', ['Straight at the oncoming headlights', 'Toward the center line on your left', 'Down at the dashboard until it passes'], 0,
    'Looking toward the right side of the road helps reduce glare from oncoming headlights.', 56, 'Looking toward the right side of the road'),
   ('w9d1q3', 'The sun will set soon. When should your headlights go on?', 'Before the sun goes down', ['Once it’s completely dark out', 'When the streetlights come on', 'When you can’t see the lane lines'], 3,
    'Turn your headlights on before the sun goes down to make the car more visible.', 56, 'Headlights should be turned on before the sun goes down'),
   ('w9d1q4', 'Headlights from a car behind you are glaring in your rearview mirror. What can help?', 'Adjusting your rearview mirror', ['Tapping your brakes to warn them', 'Speeding up to pull away from it', 'Flashing your high beams ahead'], 1,
    'Adjusting the rearview mirror can help reduce headlight glare.', 56, 'adjusting the rearview mirror can help to reduce headlight glare'),
   ('w9d1q5', 'Dust from passing cars hangs over a gravel road. Which lights help others see you?', 'Your low-beam headlights', ['Your high-beam headlights', 'Your parking lights only', 'No lights in the daytime'], 1,
    'In extremely dusty conditions, use low-beam headlights to make your vehicle more visible.', 55, 'Use low beam headlights to make your vehicle more visible to others during extremely dusty conditions'),
  ]),
 dict(id='w9d2', title='Rain, floods and tornadoes',
  videos=[('k6kxcZkE7DY', 'Driving in Severe Weather', 'Iowa DOT Answers', '4:32', None),
          ('TdwuftIUwYY', 'What to do If you hydroplane', 'Defensive Driving', '4:39',
           'Iowa’s manual says: if you see deep water on the road, reflections on the pavement, or a car ahead that leaves no tracks, you could hydroplane. Slow down.')],
  key=[('Wet roads: wipers on as soon as the windshield is wet, low beams on, and no cruise control.', 60, 'Turn on the low-beam headlights; this helps others see you'),
       ('Hydroplaning happens when water on the road is deeper than your tire tread.', 60, 'Hydroplaning occurs as a result of water on the road that is deeper than the tire tread'),
       ('Never drive through a flooded road: as little as 6 inches of water can sweep a car away.', 60, 'Never drive through a flooded road or bridge'),
       ('Tornado: get to a sturdy building, and stay away from bridges and overpasses.', 60, 'Stay away from bridges and overpasses')],
  qs=[
   ('w9d2q1', 'It starts to drizzle. When should you turn on your wipers?', 'As soon as the windshield gets wet', ['Once the rain starts coming down hard', 'When you can no longer see well', 'After the first few miles of rain'], 0,
    'Turn on the wipers as soon as the windshield becomes wet.', 60, 'Turn on the wipers as soon as the windshield becomes wet'),
   ('w9d2q2', 'The road is wet from rain. Can you use cruise control?', 'No, not in wet or slippery conditions', ['Yes, if you set it below the limit', 'Yes, but only on straight roads', 'No, unless you’re on the interstate'], 2,
    'Do not use cruise control in wet or slippery conditions.', 60, 'DO NOT USE CRUISE CONTROL IN WET OR SLIPPERY CONDITIONS'),
   ('w9d2q3', 'Your car stalls in floodwater. What should you do?', 'Leave the car and go to higher ground', ['Stay inside until the water goes down', 'Keep trying to restart it and drive on', 'Push it to the side of the road'], 3,
    'Don’t stay in a flooded vehicle: abandon it and move to higher ground.', 60, 'abandon the vehicle and move to higher ground'),
   ('w9d2q4', 'Your car is swept into deep water and sinks. When will the doors be easier to open?', 'Once the car is full of water', ['Right as the car hits the water', 'While the engine is still running', 'Before water reaches the seats'], 1,
    'Stay calm and wait for the vehicle to fill with water. Once it is full, the doors are easier to open.', 60, 'Once the vehicle is full, the doors are easier to open'),
   ('w9d2q5', 'Water is flowing across the road ahead. What should you do?', 'Turn around and find another way', ['Drive through slowly in a low gear', 'Follow a bigger truck across it', 'Cross if it looks a few inches deep'], 0,
    'Never drive through a flooded road or bridge: the road under the water could be washed out. Turn around and find a different route.', 60, 'Turn around and find a different route'),
   ('w9d2q6', 'A tornado warning is issued for your area. What does that mean?', 'A tornado is about to hit', ['A tornado may form later today', 'Storms are possible this week', 'The tornado has already passed'], 3,
    'A tornado watch means a tornado is possible. A warning means one is imminent: seek shelter right away.', 60, 'If a warning is issued, a tornado is imminent'),
   ('w9d2q7', 'You’re driving when a tornado comes. What does the manual say is best?', 'Find a sturdy building for shelter', ['Stop under a bridge or overpass', 'Drive fast to get away from it', 'Stay in your lane and keep going'], 2,
    'If you’re driving during a tornado, the best thing to do is find a sturdy building for shelter. Stay away from bridges and overpasses.', 60, 'find a sturdy building to seek shelter'),
  ]),
 dict(id='w9d3', title='Ice, snow and snowplows',
  videos=[('7t_sYFBYCKs', 'Everything You Need To Know About Driving In The Snow', 'Engineering Explained', '5:14',
           'Iowa’s manual says: on ice and snow, start with the wheels straight and accelerate gently, brake only in a straight line, and don’t use cruise control.'),
          ('a3PQD_tv-bk', 'How To Correct A Skid - GEICO', 'GEICO Insurance', '1:12',
           'Iowa’s manual doesn’t teach how to fix a skid. It says how to avoid one: slow down on ice and snow, stay far behind the car ahead, and brake only in a straight line.'),
          ('6RTam4qXIus', 'Iowa DOT - Tandem Plowing What Is It?', 'IowaDOT', '1:12', None)],
  key=[('Clear the whole car of snow and ice, lights included.', 61, 'Make sure your ENTIRE vehicle is clear of snow and ice'),
       ('On ice: slow down, stay far back, and brake only in a straight line. Stopping can take 10 times as far.', 61, 'Stopping distances can be 10 times greater in ice and snow'),
       ('Snowplows go 25-35 mph. Never pass on a plow’s shoulder side.', 61, 'Never pass on the shoulder side of a plow'),
       ('Stranded: stay in the car with your seat belt on, and call 911.', 61, 'Call 911 for emergency assistance')],
  qs=[
   ('w9d3q1', 'Snow covers your car. What must you clear before you drive?', 'The whole car, lights included', ['Just the windshield and mirrors', 'The windows, but not the roof', 'The front and back windows'], 1,
    'Make sure your entire vehicle is clear of snow and ice before driving: windows, headlights, turn signals and taillights.', 61, 'Make sure your ENTIRE vehicle is clear of snow and ice'),
   ('w9d3q2', 'You’re starting from a stop on an icy road. How do you keep the tires from spinning?', 'Wheels straight, gentle on the gas', ['Wheels turned, firm on the gas', 'Wheels straight, firm on the gas', 'Wheels turned, gentle on the gas'], 3,
    'When starting from a stop, keep the wheels straight ahead and accelerate gently to avoid spinning the tires.', 61, 'keep the wheels straight ahead and accelerate gently'),
   ('w9d3q3', 'On an icy road, when should you brake?', 'Only while going in a straight line', ['Only once you’re into the turn', 'Hard, right before the stop', 'Lightly, while you’re in the middle of a curve'], 0,
    'Begin slowing long before a stop or turn, and brake only when traveling in a straight line.', 61, 'Brake only when traveling in a straight line'),
   ('w9d3q4', 'Why do bridges often ice over before the rest of the road?', 'Air flows above and below them', ['Snowplows don’t clear bridges', 'They get less sun than the road', 'Salt doesn’t work on bridges'], 2,
    'Moisture on bridges and overpasses freezes quickly because air circulates both above and below the road surface.', 61, 'due to circulating air both above and below the road surface'),
   ('w9d3q5', 'You’re passing a snowplow. Why leave extra room beside it?', 'Its blade may stick out past the truck', ['It may stop to unload its salt', 'Its lights may blind you as you pass', 'Its tires throw rocks to the sides'], 1,
    'Allow plenty of room when passing: plow blades may stick out farther than the plow vehicle is wide.', 61, 'Plow blades may be sticking out further than the width of the plow vehicle'),
   ('w9d3q6', 'You’re stranded in the snow on the shoulder. Where is the safest place to be?', 'Inside your car, seat belt on', ['Walking to the nearest farmhouse', 'Standing outside beside your car', 'Down in the ditch, away from traffic'], 3,
    'The safest place is inside your vehicle with your seat belt on. It shelters you and helps rescuers find you.', 61, 'The safest location is to remain inside your vehicle with your seat belt on'),
  ]),
 dict(id='w9d4', title='Gravel roads and deer',
  videos=[('bBoOslis3lk', 'How to Drive Safer on Rough Gravel Roads', 'Smart Drive Test', '8:06',
           'Iowa’s manual says: on loose gravel, slow down, avoid sudden turning, accelerate and brake slowly, and increase your following distance.'),
          ('xJBfYBtqkZE', 'How to avoid hitting a deer', 'IIHS', '1:01', None),
          ('uMS1PClnAJQ', '8 Tips For Avoiding a Deer-Vehicle Collision', 'National Deer Association', '3:09',
           'Iowa’s manual says: if an animal is in the road and there isn’t time to stop, don’t swerve or veer. Deer travel in groups, so look for more.')],
  key=[('Loose gravel: slow down, avoid sudden turns, speed up and brake slowly, and leave more room.', 55, 'Slow down, avoid sudden turning, accelerate and brake slowly, and increase your following distance'),
       ('Uncontrolled intersections have no stop or yield signs: slow down and be ready to stop. Don’t trust dust clouds.', 55, 'They are not controlled by yield or stop signs'),
       ('Deer: watch at sunrise and sunset. If there’s no time to stop, don’t swerve.', 57, 'don’t swerve or veer')],
  qs=[
   ('w9d4q1', 'On a gravel road, your right wheels drift onto the loose shoulder. What will the shoulder tend to do?', 'Pull your car toward the ditch', ['Help your tires grip the road better', 'Slow your car down safely', 'Push your car back to the center'], 0,
    'Rural shoulders are soft; loose gravel there makes the car harder to control and pulls it toward the ditch.', 55, 'will pull your vehicle toward the ditch'),
   ('w9d4q2', 'You come to a gravel-road intersection with no stop or yield signs. What should you do?', 'Slow down and be ready to stop', ['Keep your speed if no dust shows', 'Honk and go through first', 'Speed up to clear it quickly'], 2,
    'At uncontrolled intersections, all drivers should use caution, slow down, and be prepared to stop for oncoming traffic.', 55, 'All drivers should use caution, slow down, and be prepared to stop for oncoming traffic'),
   ('w9d4q3', 'When should you be most on the lookout for deer?', 'At sunrise and sunset', ['Around noon', 'Around midnight', 'In the early afternoon'], 1,
    'Watch for animals while driving, especially at sunrise and sunset.', 57, 'especially at sunrise and sunset'),
   ('w9d4q4', 'A deer runs across the road ahead of you and into the ditch. What should you expect?', 'More deer may be close behind', ['It may turn and run back across', 'It was most likely alone', 'Deer that cross won’t come back'], 3,
    'Deer travel in groups, so always look for more animals if you see one.', 57, 'Deer travel in groups, so always look for more animals if one is seen'),
   ('w9d4q5', 'Which months are the peak months for deer crashes in Iowa?', 'October, November and May', ['June, July and August', 'December, January and February', 'March, April and September'], 0,
    'October, November and May are the peak months for deer collisions, but they can happen any time of year.', 57, 'October, November and May are the peak months for deer collisions'),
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
    assert "id: 'w9d1'" not in s, 'unit 9 is already written: fix it in driving-course.js'
    a = "  { id: 'w8d5', title: 'Unit 8 test', review: true, videos: [], questions: [] }\n];"
    assert s.count(a) == 1
    s = s.replace(a, "  { id: 'w8d5', title: 'Unit 8 test', review: true, videos: [], questions: [] },\n" + ',\n'.join(lesson_js(l) for l in L) +
                  ",\n  { id: 'w9d5', title: 'Unit 9 test', review: true, videos: [], questions: [] }\n];")
    open('driving-course.js', 'w').write(s)
    print('written')
