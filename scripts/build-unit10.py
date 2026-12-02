# FIRST DRAFT ONLY: unit 10 was fixed after its blind check and pinned on Dec 2, 2026 (driving-course.js). Do not rerun --write.
#!/usr/bin/env python3
# Unit 10 (the driver and the car): the lessons' data, written into driving-course.js in one edit (Dec 2, 2026).
# Facts read on the manual's page pictures (pp. 23-25, 34-38, 62, 64) and the saved Iowa DOT permit page.
# Plan: docs/driving-unit10-plan.md. A page given as 'permit' or 'license' cites that saved Iowa DOT page (qd/kd).
# Run: python3 scripts/build-unit10.py [--write]. Without --write it prints positions and length ranks.
# Once the unit is checked and pinned, fix questions in driving-course.js itself; never rerun --write.
import os, re, sys
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
js = lambda x: "'" + x.replace('\\', '\\\\').replace("'", "\\'") + "'"

# (id, stem, right, [3 wrong], position of right, why, page or 'permit'/'license', quote)
L = [
 dict(id='w10d1', title='Phones and distractions',
  videos=[('-gB4m2LN9TU', 'Brain on Distractions | Classroom Video', 'ImpactTeenDrivers', '6:25',
           'Iowa’s law: drivers can’t hold a phone at all while driving. Drivers under 18 with a permit can’t make or take calls, even hands-free, unless stopped off the road.')],
  key=[('Three kinds of distraction: visual (eyes off the road), manual (hands off the wheel), cognitive (mind off driving).', 36, 'There are three kinds of distractions'),
       ('Iowa’s hands-free law: you can’t hold your phone in any way while driving.', 36, 'You can’t hold your phone in any way'),
       ('Under 18 with a permit: no phone calls while driving, unless stopped off the road.', 36, 'are prohibited from making and receiving calls and talking on the phone while driving')],
  qs=[
   ('w10d1q1', 'Eating a burger while you drive is which kind of distraction?', 'A manual distraction', ['A visual distraction', 'A cognitive distraction', 'Not a distraction at all'], 1,
    'A manual distraction takes one or both hands off the wheel, like eating or putting on makeup.', 36, 'requires the driver to take one or both hands off the wheel. (E.g., eating or putting on makeup)'),
   ('w10d1q2', 'Listening to music while you drive is which kind of distraction?', 'A cognitive distraction', ['A visual distraction', 'A manual distraction', 'Not a distraction at all'], 2,
    'A cognitive distraction makes your mind wander or focus elsewhere, like listening to music or having a conversation.', 36, 'causes the driver’s mind to wander or focus elsewhere. (E.g., listening to music or having a conversation)'),
   ('w10d1q3', 'Under Iowa’s hands-free law, can you type an address into your GPS while driving?', 'No, not while driving', ['Yes, while stopped at a red light', 'Yes, if you go slowly', 'No, unless the road is empty'], 0,
    'Hands-free means you can’t enter an address into a GPS while driving.', 36, 'You can’t enter in an address to GPS while driving'),
   ('w10d1q4', 'You need to read a text message. Where must your car be first?', 'Stopped, off the traveled road', ['Stopped at a red light', 'Stopped in a turn lane', 'Moving under 20 mph'], 3,
    'Before writing, sending or reading a text, bring the vehicle to a complete stop off the traveled part of the roadway.', 36, 'the vehicle must be brought to a complete stop off the traveled portion of the roadway'),
   ('w10d1q5', 'You’re 15 and driving with a permit. May you talk on a hands-free phone?', 'No, not unless stopped off the road', ['Yes, if it’s hands-free', 'Yes, with an adult in the car', 'No, unless it’s a parent who is calling'], 1,
    'Drivers under 18 with an instruction permit can’t make or receive calls while driving unless stopped off the traveled part of the roadway.', 36, 'are prohibited from making and receiving calls and talking on the phone while driving unless their vehicle is at a complete stop off the traveled portion of the roadway'),
   ('w10d1q6', 'A driver who was texting causes a crash, and someone dies. What could the driver be charged with?', 'Vehicular homicide', ['Reckless driving only', 'A simple traffic ticket', 'Nothing beyond the fine'], 2,
    'If you drive distracted and cause a death, you could face more than $1,000 in fines, a suspended license, and a vehicular homicide charge.', 36, 'be charged with vehicular homicide'),
  ]),
 dict(id='w10d2', title='Alcohol and drugs',
  videos=[('UgaT6n1N9mA', 'TDS Talks, Impaired Driving', 'teensinthedriverseat', '10:13',
           'This video is from Texas. Iowa’s manual says: OWI means a BAC of .08 or more, or any amount of a controlled substance; drivers under 21 face penalties at .02 or more.'),
          ('6zl4dmpy0WQ', 'NDDOT - Teen Educational Video on how Alcohol and Drugs Impair Driving', 'North Dakota Department of Transportation', '3:09',
           'This video is from North Dakota. Iowa’s limits: .08 for OWI, .02 for drivers under 21, and any amount of a controlled substance.')],
  key=[('OWI: a BAC of .08 or more, or any amount of a controlled substance in your system.', 37, 'operating with any amount of controlled substance in your system'),
       ('Under 21: .02 or more costs your license for at least 60 days; .08 or more, at least 180 days.', 37, 'An underage driver will have their driving privileges revoked for a minimum of 60 days'),
       ('Refusing a breath test is worse than failing one: a one-year revocation and at least a $1,250 fine.', 37, 'The consequences for refusing a breathalyzer test are more severe than failing a test')],
  qs=[
   ('w10d2q1', 'Besides a BAC of .08 or more, what else counts as operating while intoxicated (OWI)?', 'Any amount of a controlled substance', ['A large amount of a drug', 'Drugs you smoked, but not pills', 'Drugs only if you also drank'], 0,
    'OWI means a BAC of .08 or higher, or operating with any amount of a controlled substance in your system.', 37, 'operating with any amount of controlled substance in your system'),
   ('w10d2q2', 'Someone drives intoxicated but isn’t convicted in criminal court. What happens to their license?', 'It’s still revoked for at least 180 days', ['Nothing at all, since they weren’t convicted', 'It’s revoked only if they crashed', 'It’s suspended for one weekend'], 3,
    'Even without a conviction in criminal court, driving privileges are revoked for at least 180 days if you operate while intoxicated.', 37, 'your driving privileges will still be revoked for a minimum of 180 days if you operate while intoxicated'),
   ('w10d2q3', 'A 17-year-old driver has a BAC of .03. What is the shortest time their license will be revoked?', '60 days', ['30 days', '90 days', '180 days'], 0,
    'An underage driver with a BAC of .02 or more loses their driving privileges for at least 60 days (180 days at .08 or more).', 37, 'An underage driver will have their driving privileges revoked for a minimum of 60 days', 'num', [60, 30, 90, 180]),
   ('w10d2q4', 'A 16-year-old’s license is revoked for OWI. Can they get a temporary restricted license?', 'No, they’re not eligible', ['Yes, to get to school and work', 'Yes, after the first 30 days', 'No, unless a parent signs for it'], 1,
    'Offenders under 18 can’t get a temporary restricted license while their license is revoked for OWI.', 37, 'Offenders under age 18 are not eligible for a temporary restricted license'),
   ('w10d2q5', 'Does refusing a breath test keep you from being convicted of OWI?', 'No, you can still be convicted', ['Yes, without a test there’s no proof', 'Yes, if you’re under 21', 'No, but the fine is smaller'], 2,
    'Refusing a breath test doesn’t guarantee you won’t be convicted of OWI, and refusing is punished more than failing.', 37, 'Refusing a breathalyzer test does not guarantee that you won’t be convicted of an OWI'),
   ('w10d2q6', 'A passenger has an open can of beer in the car. Who can be fined?', 'Each driver and passenger', ['The driver alone', 'The one holding the can', 'No one, if the driver is sober'], 3,
    'Carrying an open container is a simple misdemeanor with up to a $200 fine for each driver and passenger in the vehicle.', 37, 'up to a $200 fine for each driver and passenger in the vehicle'),
   ('w10d2q7', 'By holding an Iowa driver’s license, what have you agreed to?', 'A sobriety test when police ask', ['A yearly vision test', 'A search of your phone', 'A drug test at the DMV'], 0,
    'Holding an Iowa license means you agree to a field sobriety test when law enforcement asks (implied consent).', 37, 'consent to a field sobriety test upon demand by law enforcement'),
  ]),
 dict(id='w10d3', title='Drowsy driving, seat belts and permit rules',
  videos=[('KdN-gySbNlw', 'TDS Talks, Drowsy & Nighttime Driving', 'teensinthedriverseat', '9:47',
           'This video is from Texas. Iowa’s manual says: being awake 18 hours straight is as impairing as a .08 BAC. If you’re drowsy, take a break, pull over to a safe spot, or switch drivers.'),
          ('tbRC0BXi108', 'Teen Driving Restrictions: Passengers', 'Partners for Safe Teen Driving (PFSTD)', '1:26',
           'This video isn’t about Iowa. Iowa’s rules: with a permit, no more passengers than seat belts. For the first six months of an intermediate license, if your license shows the restriction, at most one unrelated minor passenger when you drive without an adult.')],
  key=[('Drowsy driving is as dangerous as drunk driving: take a break, pull over to a safe spot, or switch drivers.', 37, 'Drowsy driving is just as dangerous as drunk driving'),
       ('Seat belts: everyone under 18 buckles up in every seat; children under 6 ride in a safety or booster seat.', 35, 'in all seating positions (front and back)'),
       ('Keep loose objects secured, and nothing on the floor that could roll under the brake pedal.', 35, 'could roll under the brake pedal'),
       ('With a permit, drive only with adult supervision: a parent, guardian, family member 21 or older, driving instructor, or someone 25 or older with your parent’s permission.', 'permit', 'Drive at any time with adult supervision'),
       ('With an intermediate license, you may drive alone only between 5 a.m. and 12:30 a.m.', 'license', 'Drive without adult supervision between 5 a.m. and 12:30 a.m.'),
       ('Before a trip, check road conditions at 511ia.org or the free 511 app.', 38, 'download the free mobile app')],
  qs=[
   ('w10d3q1', 'Staying awake how long is as impairing as a .08 BAC?', '18 hours straight', ['12 hours straight', '15 hours straight', '24 hours straight'], 2,
    'Being awake for 18 hours straight is as impairing as a BAC of .08, which is legally drunk.', 37, 'Being awake for 18 hours straight is as impairing as a blood alcohol concentration (BAC) of 0.08 percent', 'num', [18, 12, 15, 24]),
   ('w10d3q2', 'You keep yawning and can’t remember the last few miles. What should you do?', 'Pull over to a safe spot for a break', ['Open a window and keep on driving home', 'Turn up the radio nice and loud to stay awake', 'Speed up to get home sooner'], 1,
    'If you notice signs of drowsiness, take a break, pull over to a safe spot, or switch drivers.', 37, 'You should take a break, pull over to a safe spot, or switch drivers'),
   ('w10d3q3', 'Your 15-year-old friend rides in the back seat. Must they wear a seat belt?', 'Yes, front and back', ['No, only in the front', 'No, not on short trips', 'Only on the interstate'], 0,
    'Anyone from age 6 up to 18 must be in a child restraint or seat belt in every seating position, front and back.', 35, 'in all seating positions (front and back)'),
   ('w10d3q4', 'You’re driving your 5-year-old cousin. What must they ride in?', 'A safety seat or booster seat', ['A seat belt in the back seat', 'Any seat with a seat belt', 'The front seat, air bag off'], 3,
    'A child under six must be in a child restraint system (a safety seat or booster seat), not just a seat belt.', 35, 'A child under six years old must be secured in a child restraint system (a safety seat or booster seat, not a seat belt)'),
   ('w10d3q5', 'Why keep a water bottle off the floor by the driver’s feet?', 'It could roll under the brake pedal', ['It could scratch and stain the floor mats', 'It could set off the air bag in a crash', 'It makes the car use up more gas over time'], 2,
    'Make sure no objects on the floor could roll under the brake pedal and make it hard or impossible to brake.', 35, 'no objects on the floor that could roll under the brake pedal'),
   ('w10d3q6', 'You have an instruction permit. Which of these may supervise your driving?', 'Your 21-year-old sister', ['Your 18-year-old cousin', 'A 20-year-old family friend', 'Your 19-year-old brother'], 0,
    'Adult supervision includes an immediate family member at least 21 years old, who has a valid driver’s license.', 'permit', 'An immediate family member at least 21 years of age'),
   ('w10d3q7', 'With an instruction permit, how many passengers may you carry?', 'No more than the seat belts', ['One, plus the adult', 'Two, plus the adult', 'As many as can fit inside the car'], 3,
    'With a permit you can’t carry more passengers than the number of seat belts in your vehicle.', 'permit', 'Carry more passengers than the number of seat belts in your vehicle'),
  ]),
 dict(id='w10d4', title='Your car, breakdowns and traffic stops',
  videos=[('SzBO1CkIP8M', 'TireWise: Life of a Tire', 'SaferCarTV', '1:40', None),
          ('DswOF-reMRo', 'Dashboard Warning Lights Explained | Quick Tip', 'Don Wheaton Chevrolet Buick GMC Cadillac Ltd', '2:08',
           'This video is from Canada. Iowa’s manual says: follow the maintenance schedule in your vehicle owner’s manual, and have a mechanic check brakes that are noisy, smell odd, or sink to the floor.'),
          ('6LrbFAvX4cA', 'What To Do If Your Car Brakes Fail', 'Young Drivers', '1:55',
           'This video is from Canada. Iowa’s manual says: pump the brake pedal; if that doesn’t work, set the parking brake slowly; then shift to lower gears and find a safe place to stop.'),
          ('C_t-AOUrm0w', 'Here\'s what to do when you get pulled over', 'KCCI', '1:55', None)],
  key=[('Check tire tread with a penny, Lincoln’s head first: if the tread doesn’t reach the top of his head, replace the tire.', 24, 'the tire is unsafe and should be replaced'),
       ('Never leave the engine running in a garage: exhaust fumes can kill.', 25, 'Fumes from a leaky exhaust can cause death in a very short time'),
       ('Brakes fail: pump the pedal, then set the parking brake slowly, then shift to lower gears.', 62, 'Pump the brake pedal several times'),
       ('Pulled over: stop in a clear area out of traffic, turn off the car, keep your hands on the wheel, and follow the officer’s instructions.', 64, 'keep your hands visible (recommended on the steering wheel)')],
  qs=[
   ('w10d4q1', 'You push a penny into your tire’s tread, Lincoln’s head first. When is the tire unsafe?', 'When you can see the top of his head', ['When the tread hides all of his head', 'When the penny won’t go in the tread', 'When the penny comes out dirty'], 1,
    'If the tread does not come at least to the top of Lincoln’s head, the tire is unsafe and should be replaced.', 24, 'If the tread does not come at least to the top of Lincoln’s head, the tire is unsafe'),
   ('w10d4q2', 'When should you check your tires’ air pressure?', 'When the tires are cold', ['Right after a long drive', 'When the tires are warm', 'Only when one looks flat'], 2,
    'Check tire pressure with a gauge when the tires are cold.', 24, 'Check tire air pressure with an air pressure gauge when the tires are cold'),
   ('w10d4q3', 'Your brakes suddenly stop working. What should you try first?', 'Pump the brake pedal several times', ['Shift into park right away to stop the car', 'Turn the engine off right away to stop', 'Wait and see if the car slows on its own'], 0,
    'Pump the brake pedal several times; this often builds enough pressure to stop.', 62, 'Pump the brake pedal several times'),
   ('w10d4q4', 'Your brakes have failed and you reach for the parking brake. How should you set it?', 'Slowly, so the rear wheels don’t lock', ['All at once, pulling as hard as you can', 'Only after shifting into park', 'In short, hard yanks'], 3,
    'Engage the parking brake slowly so you don’t lock the rear wheels and skid; be ready to release it if the car starts to skid.', 62, 'Engage the parking brake slowly so you do not lock the rear wheels'),
   ('w10d4q5', 'Your headlights suddenly go out at night. What should you try first?', 'The headlight switch, a few times', ['Your dome light, to see the road', 'Driving on by the streetlights', 'Calling for a tow from your lane'], 1,
    'If your headlights go out: try the headlight switch a few times, then the high beams, then the flashers, turn signals or fog lights, and pull off the road.', 62, 'Try the headlight switch a few times'),
   ('w10d4q6', 'A police car signals you to stop. Where should you pull over?', 'A clear area, out of the travel lane', ['Right where you are, in your own lane', 'In the left lane, close to the median', 'Wherever you can stop the fastest'], 2,
    'Carefully pull over to a clear area when it’s safe; don’t stop in the travel lane. On busy roads a parking lot or quiet side street may be safest.', 64, 'carefully pull over to a clear area when it is safe. Do not stop in the travel lane'),
   ('w10d4q7', 'You’ve pulled over for an officer. Where should your hands be?', 'On the steering wheel', ['In your lap', 'Reaching for your papers', 'Out the open window'], 3,
    'Turn off the vehicle, keep your hands visible (on the steering wheel is recommended), stay calm, and follow the officer’s instructions.', 64, 'keep your hands visible (recommended on the steering wheel)'),
  ]),
]

def choices(q):
    qid, stem, right, wrong, pos, why, page, quote, *extra = q
    if extra and extra[0] == 'num':
        pairs = sorted(zip(extra[1], [right] + wrong)); ch = [c for _, c in pairs]; return ch, ch.index(right)
    ch = list(wrong); ch.insert(pos, right); return ch, pos

def lesson_js(l):
    key = ',\n      '.join(('fam(' + js(t) + ')') if p is None else (('kd(' + js(t) + ', ' + js(p)) if isinstance(p, str) else ('k(' + js(t) + ', ' + str(p))) + ', ' + js(q) + ')' for t, p, q in l['key'])
    vids = []
    for yt, title, chn, ln, iowa in l['videos']:
        v = '{ yt: ' + js(yt) + ', title: ' + js(title) + ', channel: ' + js(chn) + ', len: ' + js(ln)
        vids.append(v + (',\n      iowa: ' + js(iowa) + ' }' if iowa else ' }'))
    qs = []
    for q in l['qs']:
        ch, pos = choices(q)
        qs.append('      ' + ('qd(' if isinstance(q[6], str) else 'q(') + js(q[0]) + ', ' + js(q[1]) + ', [' + ', '.join(js(c) for c in ch) + '], ' + str(pos) + ',\n        ' + js(q[5]) + ', ' + (js(q[6]) if isinstance(q[6], str) else str(q[6])) + ', ' + js(q[7]) + ')')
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
    assert "id: 'w10d1'" not in s, 'unit 10 is already written: fix it in driving-course.js'
    a = "  { id: 'w9d5', title: 'Unit 9 test', review: true, videos: [], questions: [] }\n];"
    assert s.count(a) == 1
    s = s.replace(a, "  { id: 'w9d5', title: 'Unit 9 test', review: true, videos: [], questions: [] },\n" + ',\n'.join(lesson_js(l) for l in L) +
                  ",\n  { id: 'w10d5', title: 'Unit 10 test', review: true, videos: [], questions: [] }\n];")
    open('driving-course.js', 'w').write(s)
    print('written')
