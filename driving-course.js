// APPEND ONLY: never reorder or remove lessons, and add new questions only at the END of a lesson's list
// (the first 3 are that day's quiz). Past days (his streak) are rebuilt from this order.
// Eli's driving course content. Each lesson is checked by checkCourse() in driving.js, every question's
// quote is checked against the saved Iowa Driver's License Manual (docs/iowa/drivers-manual.txt, page
// numbers as printed), and a parent previews and approves each lesson before Eli sees it.
// Video titles and channels were confirmed with YouTube (scripts/check-videos.mjs); lengths are approximate.

const q = (id, question, choices, answer, why, page, quote) => ({ id, q: question, choices, answer, why, ref: "Iowa Driver's Manual p." + page, quote });
// A key point (shown above the video): the fact in a few words, with the manual page and quote it comes from.
// A family rule that isn't in the manual: fam(text), shown as "Family rule" and never quizzed.
const k = (text, page, quote) => ({ t: text, ref: "Iowa Driver's Manual p." + page, quote });
// eslint-disable-next-line no-unused-vars
const fam = (text) => ({ t: text, family: true });
// Iowa's permit and license rules aren't in the manual: cite the saved Iowa DOT page ('permit' or 'license').
const DOT_REF = { permit: 'Iowa DOT: Instruction Permit page', license: 'Iowa DOT: Intermediate License page' }; // = SOURCES in driving.js (the checker rejects any other ref)
const qd = (id, question, choices, answer, why, src, quote) => ({ id, q: question, choices, answer, why, ref: DOT_REF[src], quote });
const kd = (text, src, quote) => ({ t: text, ref: DOT_REF[src], quote });

// Lesson days in the whole plan (docs/driving-syllabus.md): while LESSONS is shorter, the page says more are coming.
export const PLANNED = 55;

export const LESSONS = [
  {
    id: 'w1d1', title: 'Look ahead: scanning the road',
    key: [k('Scan 20 to 30 seconds ahead, and check your mirrors often.', 47, 'Check your mirrors frequently and scan conditions 20 to 30 seconds ahead of you.'),
      k('Expect other drivers to make mistakes, like running a red light.', 47, 'Assume that drivers will run through red lights or stop signs and be prepared to react.'),
      k('Always leave yourself an escape route.', 47, 'always leave yourself an out')],
    videos: [{ yt: 'nVWq4P1WMZQ', title: 'Vision in Driving - How to Scan Your Surroundings Correctly', channel: 'Zutobi Drivers Ed', len: '10:18',
      iowa: 'Iowa’s manual says to check your mirrors often and scan conditions 20 to 30 seconds ahead of you, keeping your eyes moving.' }],
    questions: [
      q('w1d1q1', 'How far ahead does Iowa’s manual say to scan conditions while you drive?', ['About 5 seconds ahead', 'About two car lengths ahead', 'As far as your headlights reach', '20 to 30 seconds ahead'], 3,
        'The manual says to keep your eyes moving, so you’re aware and ready for whatever happens.', 47, 'Check your mirrors frequently and scan conditions 20 to 30 seconds ahead of you.'),
      q('w1d1q2', 'Another driver near you is driving aggressively. What does the manual say to do?', ['Speed up and get well ahead of them so they can’t bother you', 'Slow down or pull over to avoid them', 'Keep your speed and stay in your lane', 'Stay right beside them so they can’t cut in front of you'], 1,
        'Give an aggressive driver room; you can’t control them, only the space around you.', 47, 'If another driver is showing signs of aggressive driving, slow down or pull over to avoid them.'),
      q('w1d1q3', 'You have a green light. What should you assume about drivers on the cross street?', ['They will always stop, because their light is red', 'They will wave you through if you make eye contact first', 'One might run the red light, so be ready to react', 'Nothing; a green light means the intersection is yours'], 2,
        'Defensive driving means not depending on other drivers to do the right thing.', 47, 'Assume that drivers will run through red lights or stop signs and be prepared to react.'),
      q('w1d1q4', 'What is the “escape route” the manual tells you to always leave yourself?', ['A place to move your vehicle if your path is suddenly blocked', 'The lane you use to pass slower traffic', 'A route planned around road construction', 'Room behind you so nobody tailgates'], 0,
        'If the car ahead stops suddenly, having somewhere to go can keep you out of a crash.', 47, 'a place to move your vehicle if your immediate path of travel is suddenly blocked'),
      q('w1d1q5', 'Besides other cars, what does the manual say to keep an eye on along the road?', ['Speed cameras and patrol cars', 'Your speedometer, every few seconds', 'Pedestrians, bicyclists, and animals', 'The license plates of nearby cars'], 2,
        'People, bikes and animals can move into the road quickly; scanning catches them early.', 47, 'Also, keep an eye on pedestrians, bicyclists, and animals along the road.'),
      q('w1d1q6', 'You signal to merge, and a driver in the next lane sees you. What should you assume?', ['They will slow down and let you in', 'They will move to another lane for you', 'You have the right-of-way because you signaled', 'They may not move over or let you in'], 3,
        'Don’t count on other drivers; merge only when there’s really room.', 47, 'Do not assume another driver is going to move out of the way or allow you to merge.'),
      q('w1d1q7', 'A driver near you is driving so dangerously that you’re worried. What does the manual suggest?', ['Try to get off the road by turning right or taking the next exit, if it’s safe', 'Follow close behind them so you can read their license plate number and report it', 'Pass them as fast as you can', 'Flash your headlights at them'], 0,
        'Put distance between you and them; don’t engage.', 47, 'try to get off the roadway by turning right or taking the next exit if it’s safe to do so.')
    ]
  },
  {
    id: 'w1d2', title: 'Space ahead: following distance',
    key: [k('New drivers: stay at least 3 seconds behind the car ahead.', 41, 'An inexperienced or beginning driver should maintain at least a three-second following distance under normal driving conditions.'),
      k('To count it: when the car ahead passes a sign, start counting slowly.', 41, 'Watch the vehicle ahead of you pass a landmark, such as a sign, and begin slowly counting.'),
      k('Tailgated? Move slightly right and signal early.', 48, 'If you are being tailgated, move slightly to the right')],
    videos: [
      { yt: 'ksxfBi7Z-Vk', title: 'How To Set & Maintain A Safe Following Distance When Driving - The 3 Second Rule Saves Lives', channel: 'Stan Cravens', len: '3:32',
        iowa: 'Iowa uses a 3- to 4-second rule. As a new driver, keep at least three seconds in normal conditions, and six or more when the road is slippery or your view ahead is blocked.' },
      { yt: 'ye-zGn9agys', title: 'Intermediate Roads: Space Cushion', channel: 'TeenDrivingPlan', len: '2:45' }
    ],
    questions: [
      q('w1d2q1', 'You’re a new driver on a dry road in normal traffic. At least how much following distance does the manual tell new drivers to keep?', ['One second', 'Two seconds, like an experienced driver', 'At least three seconds', 'Ten seconds, the same as for a large truck'], 2,
        'Beginners need extra time to notice and react, so the manual asks for at least three seconds.', 41, 'An inexperienced or beginning driver should maintain at least a three-second following distance under normal driving conditions.'),
      q('w1d2q2', 'The road is slippery. What following distance does the manual recommend?', ['Six or more seconds', 'Two seconds', 'Three seconds', 'One second, if you drive slowly'], 0,
        'On slippery roads you need much more room to stop.', 41, 'When road conditions are slippery or the vehicle in front of you blocks your view, a following distance of six or more seconds is recommended.'),
      q('w1d2q3', 'How do you check your following distance?', ['Count car lengths between you and the car ahead, and keep one length for every ten miles per hour', 'Keep the car ahead’s rear tires in sight over your hood', 'Wait until the car ahead brakes', 'When the car ahead passes a landmark, start counting; you shouldn’t reach it before “three”'], 3,
        'Your front bumper shouldn’t pass the landmark before you’ve counted to three.', 41, 'Watch the vehicle ahead of you pass a landmark, such as a sign, and begin slowly counting.'),
      q('w1d2q4', 'Someone is tailgating you. What does the manual suggest?', ['Turn on your hazard lights and keep your speed', 'Move slightly right and signal early', 'Speed up to get away', 'Stop in your lane'], 1,
        'The manual adds: try slowing down and encouraging the driver behind you to pass.', 48, 'If you are being tailgated, move slightly to the right and give the tailgater a better view of what is ahead and signal early for turns, stops, or lane changes.'),
      q('w1d2q5', 'Why do faster speeds need more following distance?', ['Higher speeds require greater stopping distances', 'Other drivers expect you to leave more room', 'Faster cars need more room to change lanes', 'The law sets the distance by the speed limit'], 0,
        'The faster you go, the farther you travel before you can stop.', 48, 'Higher speeds require greater stopping distances.'),
      q('w1d2q6', 'You spot a slow farm vehicle far ahead. Why does spotting it early help?', ['You can signal early to warn it you’re coming', 'You can get close enough to read its sign', 'You can line up to pass it on the shoulder', 'You have time to change lanes or slow down safely'], 3,
        'Slowing suddenly can cause a crash; seeing it early gives you time.', 48, 'If you spot these vehicles early, you have time to change lanes or slow down safely.'),
      q('w1d2q7', 'According to the manual, when are roads safest?', ['When some cars go well below the speed of traffic', 'When all vehicles travel the same speed without going over the limit', 'When most drivers stay in the left lane', 'When you drive a little faster than traffic so you can stay ahead of it'], 1,
        'Cars going faster or slower than the flow cause more lane changes, passing and tailgating.', 48, 'The safest roadways are when all vehicles travel the same speed but do not exceed the speed limit.')
    ]
  },
  {
    id: 'w1d3', title: 'Blind spots and mirrors',
    key: [k('Blind spots are areas your mirrors can’t show.', 34, 'Blind spots are areas outside your vehicle that cannot be seen using mirrors.'),
      k('Before changing lanes: mirrors, then look over your shoulder (wheel straight).', 44, 'Look over your shoulder in the direction you plan to move.'),
      k('Don’t ride beside trucks and buses: their blind spots are big.', 34, 'These vehicles have large blind spots and it is hard for them to see you.')],
    videos: [{ yt: 'uJ4w63wZyFQ', title: 'How to Shoulder (Head) Check When Turning & Changing Lanes', channel: 'Smart Drive Test', len: '5:45',
      iowa: 'Iowa’s manual: blind spots are areas you can’t see in your mirrors. Look over your shoulder before changing lanes, and never stay alongside a truck or bus. (This channel may not be from the US: listen for km/h or rules that differ.)' }],
    questions: [
      q('w1d3q1', 'What is a blind spot?', ['The space between your car and the car ahead', 'The road just past the reach of your headlights', 'Any stretch of road without streetlights', 'An area around your car that your mirrors can’t show'], 3,
        'Blind spots are the areas outside your vehicle that your mirrors can’t show, so check them another way before you move over.', 34, 'Blind spots are areas outside your vehicle that cannot be seen using mirrors.'),
      q('w1d3q6', 'You’ve checked your mirrors and want to change lanes. What does the manual say to do next?', ['Nothing more; the mirrors show everything', 'Turn the wheel slightly to test the gap', 'Look over your shoulder toward the lane you want', 'Check the inside mirror one more time'], 2,
        'Turning your head shows the rear corner your mirrors can’t; keep the steering wheel straight while you look.', 44, 'Look over your shoulder in the direction you plan to move.'),
      q('w1d3q2', 'You notice you’re driving in another car’s blind spot. What should you do?', ['Speed up or drop back so the driver can see you', 'Stay there; they’ll check before moving over', 'Move over to the far side of your lane', 'Turn on your hazard lights so they see you'], 0,
        'The manual says to speed up or slow down so the other driver can see your vehicle.', 34, 'Either speed up or slow down so the other driver can see your vehicle.'),
      q('w1d3q3', 'Why should you never stay alongside a truck or bus?', ['It’s against the law to ride beside them', 'They may not see you: big blind spots', 'They change lanes more often than cars do', 'You might block them from changing lanes'], 1,
        'Big vehicles have big blind spots; get past or drop back.', 34, 'These vehicles have large blind spots and it is hard for them to see you.'),
      q('w1d3q4', 'How does the manual say to set your left-side mirror?', ['So you can see the whole side of your car', 'Pointed straight back, matching the inside mirror view', 'Tilted down so you can see the curb', 'Lean left, then set it to barely show your car’s side'], 3,
        'The manual says this method gives the best view of the lanes next to you.', 25, 'Lean your head toward the left-side window, and set the left mirror so you can barely see the side of the car.'),
      q('w1d3q7', 'How should you set the inside rearview mirror?', ['Angled so you can see the car beside you', 'Aimed at the left lane to watch for passing cars', 'So it frames the entire rear window', 'Angled down to see the road right behind you'], 2,
        'It’s your main mirror for what’s behind you.', 25, 'adjust the inside mirror so that it frames the entire rear window.'),
      q('w1d3q8', 'When you turn your head to check a blind spot, what should your hands do?', ['Keep the steering wheel pointed straight', 'Turn the wheel the way you’re looking', 'Loosen your grip so you can turn farther', 'Hold the wheel at the bottom with one hand'], 0,
        'People tend to turn their arms the same way as their head, which pulls the car over.', 44, 'make sure you keep the steering wheel straight')
    ]
  },
  {
    id: 'w1d4', title: 'Seeing hazards at intersections',
    key: [k('Look left, right, and left again.', 50, 'Look left, right, and left again for approaching vehicles and pedestrians.'),
      k('Driveways and parking lots count as intersections too.', 50, 'Intersections are any place where traffic merges or crosses.'),
      k('A turn signal isn’t a promise: wait until the car starts to turn.', 50, 'Wait until the other driver starts to turn and then proceed if it is safe to do so.')],
    videos: [{ yt: 'v0Soc-kicOQ', title: 'Scanning And Moving Through Intersections Safely', channel: 'Smart Drive Test', len: '7:27',
      iowa: 'Iowa’s manual: look left, right, and left again, and never assume another driver will give you space. (This channel may not be from the US: listen for km/h or rules that differ.)' }],
    questions: [
      q('w1d4q1', 'Before you go through an intersection, which way should you look for vehicles and pedestrians?', ['Left, then right', 'Straight ahead, then in your mirrors', 'Right, left, and right again', 'Left, right, and left again'], 3,
        'The manual adds: never assume another driver will share space with you or give you space.', 50, 'Look left, right, and left again for approaching vehicles and pedestrians.'),
      q('w1d4q2', 'An approaching car has its turn signal on. What should you do before pulling out in front of it?', ['Go: it will turn before it reaches you', 'Wait for the driver to wave you out', 'Wait until it actually starts to turn', 'Go if it is also slowing down'], 2,
        'The driver may turn later or forgot the signal was on.', 50, 'Do not turn just because an approaching vehicle has a turn signal on.'),
      q('w1d4q3', 'Which of these also counts as an intersection?', ['A store parking lot', 'A railroad overpass', 'A highway shoulder', 'A no passing zone'], 0,
        'The manual’s list: cross streets, side streets, driveways, parking lots, and roadways open to public travel.', 50, 'Intersections are any place where traffic merges or crosses.'),
      q('w1d4q4', 'What does the law about right-of-way do?', ['It lets whoever arrives first go no matter what', 'It says who must yield, not who may go', 'It gives the right-of-way to whoever signals first', 'It gives the right-of-way to the bigger vehicle'], 1,
        'Whoever should yield, you should do everything you can to avoid hitting a pedestrian or another vehicle.', 18, 'The law says who must yield the right-of-way; it does not give anyone the right-of-way.'),
      q('w1d4q6', 'A bicyclist at an intersection should yield to you, but starts to go. What does the manual say?', ['Keep going; it’s your right-of-way', 'Slow a little and keep going', 'Keep your speed so they can judge you', 'Be ready to yield to them anyway'], 3,
        'Bicyclists have no defense against a vehicle, so it’s your job to watch out for them.', 18, 'Be ready to yield the right-of-way, even at times the bicyclists should yield to you.'),
      q('w1d4q7', 'You’re coming up to an intersection. What should you do first?', ['Signal, even if you’re going straight', 'Move into the left lane to see better', 'Look ahead to see what kind it is and its signs', 'Check your mirrors for anyone tailgating'], 2,
        'The manual’s first step: look ahead to see what kind of intersection it is and what signs or signals control it.', 50, 'look ahead to identify the type of intersection and any traffic control devices'),
      q('w1d4q8', 'Why be extra careful about a motorcycle’s turn signal?', ['Their signals often don’t switch off on their own', 'Riders often signal with their hands instead', 'Their signals flash faster than a car’s', 'A blinking signal means they’re about to pull over'], 0,
        'The rider may have forgotten it’s on; wait until they actually start to turn.', 50, 'their signals often do not cancel by themselves.')
    ]
  },
  { id: 'w1d5', title: 'Unit 1 test', review: true, videos: [], questions: [] },
  // ---- Unit 2: signs and signals (manual 2.1-2.9). Facts on pp. 6-11 read off the page pictures (the saved text mixes the columns).
  {
    id: 'w2d1', title: 'Signs: colors and shapes',
    key: [k('A sign’s shape and color tell you what kind of sign it is.', 6, 'The shape and color of traffic signs give clues to the type of information they provide.'),
      k('Yellow means a general warning.', 6, 'General warning.'),
      k('Orange means road work: watch for lower speed limits and workers.', 6, 'Be sure to watch for changing speed limits and workers on the road.')],
    videos: [{ yt: 'oEXDKnD756k', title: 'Beginner Driving Lesson: Common Road Signs & Meanings Explained!', channel: 'Zutobi Drivers Ed', len: '7:52',
      iowa: 'Iowa uses these same sign colors and shapes (manual pages 6 and 7). Fluorescent pink signs are for crash scenes and other incidents.' }],
    questions: [
      { ...q('w2d1q10', 'A round yellow sign like this warns of:', ['A school crossing ahead', 'A traffic circle ahead', 'A railroad crossing ahead', 'A stop sign ahead'], 2,
        'The round yellow sign means a railroad crossing is ahead.', 7, 'Railroad crossing ahead.'), sign: { shape: 'circle', color: 'yellow' } },
      { ...q('w2d1q9', 'A yellow diamond-shaped sign like this is usually:', ['A law you must obey', 'A warning of a hazard ahead', 'Directions to a place', 'A service ahead'], 1,
        'Yellow diamonds are warning signs: they warn you to slow down and be ready to stop.', 9, 'Warning signs are yellow with black lettering or symbols and most are diamond-shaped.'), sign: { shape: 'diamond', color: 'yellow' } },
      { ...q('w2d1q6', 'A five-sided sign shaped like this marks:', ['A school area or crossing', 'A railroad crossing just ahead', 'A no passing zone', 'A hospital zone'], 0,
        'A five-sided sign marks a school area or a school crossing.', 7, 'School crossing. Signs mark school areas and school crossings.'), sign: { shape: 'pentagon', color: 'yellow-green' } },
      { ...q('w2d1q7', 'Where is a sideways-triangle (pennant) sign like this, and what does it warn of?', ['On the right side; a sharp curve ahead', 'Over the road; a lane closing', 'On the left side; a no passing zone', 'Before a bridge; one lane ahead'], 2,
        'The pennant is on the left side of the road and marks a no passing zone.', 7, 'This sign will be on the left side of the road. It warns you of a no passing zone.'), sign: { shape: 'pennant', color: 'yellow' } },
      { ...q('w2d1q3', 'An orange sign like this means:', ['A school zone ahead', 'A hospital nearby', 'A scenic route ahead', 'Road work ahead'], 3,
        'Orange is for work zones: watch for changing speed limits and workers.', 6, 'Road work, temporary traffic control, and maintenance warnings.'), sign: { shape: 'diamond', color: 'orange' } },
      { ...q('w2d1q1', 'What does a green sign like this tell you?', ['A hazard warning ahead', 'Where to find food or fuel', 'A law to obey', 'Where places are, and how far'], 3,
        'Green is for directions and distances.', 6, 'Direction. Indicates where a place is, or how far a place is from where you are.'), sign: { shape: 'rectangle', color: 'green' } },
      { ...q('w2d1q2', 'What does a blue sign like this point you to?', ['Fuel, food and rest areas', 'Road work and lane closures', 'Directions to cities and towns', 'A law you must obey'], 0,
        'Blue is for services for travelers.', 6, 'Services for travelers.'), sign: { shape: 'rectangle', color: 'blue' } },
      { ...q('w2d1q4', 'A brown sign like this points you to:', ['Fuel, food and lodging', 'Parks and recreation', 'Distances to the next exits', 'Detours'], 1,
        'Brown is for recreation and points of interest.', 6, 'Recreation and cultural points of interest.'), sign: { shape: 'rectangle', color: 'brown' } }
    ]
  },
  {
    id: 'w2d2', title: 'Stop, yield and other regulatory signs',
    key: [k('Stop sign: come to a full stop, at the stop line if there is one.', 8, 'Stop at the stop line if one is present.'),
      k('Yield sign: slow down and let traffic you’re crossing or entering go first.', 8, 'A yield sign means you must slow down and yield the right of way to traffic in the intersection you are crossing or roadway you are entering.'),
      k('A red circle with a slash means you can’t do what’s shown.', 8, 'These indicate you cannot do something')],
    videos: [{ yt: 'oAEXSBJJqc4', title: 'Stop vs Yield: The Mistake That Fails Your Driving Test', channel: 'Zutobi Drivers Ed', len: '7:26',
      iowa: 'Iowa’s manual: at a stop sign, stop at the stop line if there is one, then you may pull forward to see before going. At a yield sign, slow down and be ready to stop.' }],
    questions: [
      { ...q('w2d2q1', 'At a sign like this, you must:', ['Slow down and go if no one is coming', 'Stop only if other cars are near', 'Stop fully, then go when it’s clear', 'Stop, then go right away'], 2,
        'A full stop every time, even when nobody is coming.', 8, 'A stop sign means you must come to a full stop and wait until crossing vehicles and the cross-walk are clear before proceeding.'), sign: { shape: 'octagon', color: 'red' } },
      q('w2d2q2', 'There’s a white stop line painted before the stop sign. Where do you stop?', ['At the stop line', 'Past the sign, without stopping first', 'In the crosswalk', 'Two car lengths before the sign'], 0,
        'Stop at the stop line if there is one. After stopping, you may pull forward if you need to see.', 8, 'Stop at the stop line if one is present.'),
      { ...q('w2d2q3', 'A sign like this means:', ['Stop every time', 'Let traffic you’re entering go first', 'Merge without slowing', 'No turns allowed'], 1,
        'Slow down and yield the right of way to the traffic you’re entering or crossing.', 8, 'A yield sign means you must slow down and yield the right of way to traffic in the intersection you are crossing or roadway you are entering.'), sign: { shape: 'yield' } },
      q('w2d2q4', 'A red circle with a red slash over a symbol (like a U-turn arrow) means:', ['A warning that what’s shown is just ahead', 'The road is closed ahead', 'You can’t do what it shows', 'Do it only if no one is coming'], 2,
        'These signs mean you cannot do what’s shown: for example, no left turn, no right turn, or no U-turn.', 8, 'These indicate you cannot do something; for example, no left turn, no right turn, or no U-turn.'),
      q('w2d2q6', 'Where does the manual say you’ll see DO NOT ENTER signs?', ['At no passing zones', 'At railroad crossings', 'At school crossings', 'At exit ramps'], 3,
        'They mark roadway openings you must not enter: exit ramps, crossovers on divided roads, and one-way roads.', 8, 'You will see them at exit ramps, in crossovers on divided roadways, and at numerous locations on one-way roads.'),
      q('w2d2q7', 'You pass a WRONG WAY sign. What happened?', ['Nothing; it’s for drivers coming the other way', 'You missed your exit', 'The road ahead is closed', 'You’re driving against traffic'], 3,
        'Get off the traveled road, stop, and turn around as quickly and safely as you can.', 8, 'You made a wrong turn and have entered a lane of oncoming traffic.'),
      q('w2d2q8', 'What does a DIVIDED HIGHWAY sign tell you?', ['A one-lane bridge is coming up', 'The road ahead splits around a barrier', 'The right lane ends ahead', 'Traffic moves one way only'], 1,
        'The road ahead is divided: the sign directs traffic around an island or barrier.', 8, 'The road ahead is divided. This sign directs traffic around an island or barrier.')
    ]
  },
  {
    id: 'w2d3', title: 'Warning signs, guide signs and slow vehicles',
    key: [k('Warning signs are yellow, and most are diamond-shaped.', 9, 'Warning signs are yellow with black lettering or symbols and most are diamond-shaped.'),
      k('An orange triangle on a vehicle means it goes 35 mph or less: slow down early.', 11, 'A reflective orange triangle on the rear of a vehicle means it is traveling 35 mph or less.'),
      k('Yield to people walking and to anyone on a wheelchair, stroller, skateboard or scooter.', 10, 'vehicles must yield the right of way to pedestrians on foot and those using any human powered device')],
    videos: [{ yt: 'jBZH_XA4FUE', title: 'TRAFFIC SIGNS! What Do They Mean?', channel: 'Zutobi Drivers Ed', len: '8:32',
      iowa: 'Watch for Iowa’s farm-machinery and horse-drawn-vehicle signs on rural roads: slow down and pass slowly.' }],
    questions: [
      { ...q('w2d3q3', 'A triangle like this on the back of a vehicle means it travels:', ['45 mph or less', '35 mph or less', '25 mph or less', 'At or below the speed limit'], 1,
        'Farm equipment, road equipment and horse-drawn wagons use it.', 11, 'A reflective orange triangle on the rear of a vehicle means it is traveling 35 mph or less.'), sign: { shape: 'smv' } },
      { ...q('w2d3q1', 'What does a MERGING TRAFFIC sign tell you?', ['Your lane ends ahead; merge into the next lane', 'Turn right at the next road', 'No passing ahead', 'Expect cars to blend into your lane'], 3,
        'That’s the Merging Traffic sign.', 9, 'If you are on the main road and see this sign, be prepared for other vehicles blending into your lane.'), sign: { shape: 'diamond', color: 'yellow' } },
      q('w2d3q2', 'A LANE ENDS sign means two lanes will soon become one. What does the manual say about merging?', ['The ending lane has the right-of-way', 'Traffic must yield when merging', 'Every car must stop before merging', 'The left lane always goes first'], 1,
        'The manual says traffic must yield when merging: two lanes are becoming one.', 9, 'Two lanes of traffic will soon become one lane of traffic. Traffic must yield when merging.'),
      q('w2d3q8', 'Who must you yield to at a crosswalk under Iowa’s 2024 law?', ['Only people on foot; anyone on wheels uses the street like a car', 'Only people in wheelchairs', 'Walkers and people on scooters, skateboards or in wheelchairs', 'Nobody, if your light is green'], 2,
        'The law calls those devices pedestrian conveyances.', 10, 'vehicles must yield the right of way to pedestrians on foot and those using any human powered device'),
      q('w2d3q5', 'A T-INTERSECTION AHEAD sign means:', ['Get ready to turn right or left', 'Check your brakes for a hill', 'Be ready for cars merging in', 'Two lanes become one ahead'], 0,
        'Slow down early: you’ll have to turn.', 9, 'The road you are on does not go straight ahead. Prepare to turn right or left.'),
      q('w2d3q4', 'A HILL warning sign (a truck going downhill) tells you to:', ['Slow down for a sharp curve', 'Yield to cars merging in', 'Slow down for farm vehicles', 'Check your brakes first'], 3,
        'The road ahead goes down a hill.', 9, 'You should check your brakes before going down the hill.'),
      q('w2d3q10', 'What does the shape of a route sign tell you?', ['The speed limit on that road', 'How far to the next town', 'The type of road it is', 'Which exit is next'], 2,
        'Follow route signs to stay on your route.', 11, 'The shape of a route sign indicates the type of roadway it is'),
      q('w2d3q9', 'What do mile markers on the interstate show?', ['Miles since the route entered the state', 'Miles to the next city', 'The speed limit', 'Miles left to the state line'], 0,
        'They help you know how far your exit is, and tell 911 exactly where you are in an emergency.', 11, 'Mile markers show the number of miles from where the Interstate route entered the state you are traveling in.')
    ]
  },
  {
    id: 'w2d4', title: 'Traffic signals and pedestrian beacons',
    key: [k('Flashing red: treat it like a stop sign.', 11, 'Flashing red Treat it the same as a stop sign.'),
      k('Flashing yellow arrow: you may turn left after yielding to oncoming traffic and pedestrians.', 11, 'Yield to oncoming traffic and pedestrians; then turn left proceeding with caution.'),
      k('Rapid-flashing amber beacons at a crosswalk: stop for anyone in it.', 18, 'Motorists must stop for anyone within the crosswalk')],
    videos: [
      { yt: 'fBncqaoT3_4', title: 'What Do Those Flashing Arrow Traffic Signals Mean?', channel: 'Stan Cravens', len: '4:41',
        iowa: 'Iowa’s manual: a flashing yellow arrow means yield to oncoming traffic and pedestrians, then turn left with caution; oncoming traffic has a green light.' },
      { yt: '5nlBLyUBjVM', title: 'Rectangular Rapid Flashing Beacons', channel: 'Iowa DOT Answers', len: '1:17' },
      { yt: 'kum6w2BH1zc', title: 'Pedestrian Hybrid Beacons', channel: 'Iowa DOT Answers', len: '1:15' }],
    questions: [
      q('w2d4q10', 'A traffic light is flashing red. What do you do?', ['Treat it like a stop sign', 'Slow down; you don’t need to stop', 'Stop only if cars are coming', 'Wait for it to turn green'], 0,
        'Come to a full stop every time.', 11, 'Flashing red Treat it the same as a stop sign.'),
      q('w2d4q11', 'A traffic light is flashing yellow. What do you do?', ['Stop and wait for green', 'Treat it like a stop sign', 'Go carefully, yielding to others', 'Speed up before it turns red'], 2,
        'Proceed with caution and go when it’s safe.', 11, 'Proceed with caution. Yield to vehicles and pedestrians and proceed when it is safe.'),
      q('w2d4q3', 'Your light turns green. What should you do?', ['Go right away; you have the right-of-way', 'Go once the intersection is clear', 'Wait three seconds, then go', 'Go, but only to turn right'], 1,
        'Traffic may be caught in the intersection when the light changes; give it time to clear.', 11, 'Go, but only when the intersection is clear. Yield to vehicles and pedestrians in the intersection.'),
      q('w2d4q1', 'A steady yellow light comes on as you approach. What should you do?', ['Speed up to beat the red', 'Treat it like a stop sign', 'Stop suddenly wherever you are', 'Don’t enter if you can stop safely'], 3,
        'If you can’t stop safely, go through with caution.', 11, 'Do not enter the intersection if you can stop safely. If you cannot stop safely, proceed through the intersection with caution.'),
      q('w2d4q2', 'You want to turn left and see a flashing yellow arrow. What does it mean?', ['Yield, then turn when it’s clear', 'Oncoming traffic must stop for you', 'Don’t turn left yet', 'Turn left first; others must wait'], 0,
        'Oncoming traffic has a green light, so wait for a safe gap.', 11, 'Yield to oncoming traffic and pedestrians; then turn left proceeding with caution. Oncoming traffic has a green light.'),
      q('w2d4q7', 'At a crosswalk, rectangular amber lights are flashing rapidly. What must you do?', ['Slow down and go around walkers', 'Nothing; they’re for bicycles', 'Stop for anyone in the crosswalk', 'Stop only if a car ahead stops'], 2,
        'A walker pushed the button to cross.', 18, 'Motorists must stop for anyone within the crosswalk and be alert for anyone about to enter the crosswalk when the beacon is flashing.'),
      q('w2d4q6', 'A school crossing guard signals you to stop, but your light is green. What do you do?', ['Follow the light', 'Follow the crossing guard', 'Go if no children are in the road', 'Stop, then follow the light'], 1,
        'You must follow directions from police officers, highway workers and school crossing guards.', 11, 'You must follow directions from these persons.'),
      q('w2d4q4', 'A steady green arrow points left. What does it mean?', ['Yield to oncoming cars, then turn left', 'Go straight or turn left', 'Stop first, then turn left', 'Turn left; oncoming traffic must stop'], 3,
        'Go only the way the arrow points, and yield to anyone already in the intersection.', 11, 'Drivers can proceed with the left or right turn. Oncoming traffic must stop.')
    ]
  },
  { id: 'w2d5', title: 'Unit 2 test', review: true, videos: [], questions: [] },
  // ---- Unit 3: markings and lanes (manual 2.12-2.19, 4.9, 5.11). Facts read off the page pictures (pp. 15-17, 44, 58).
  {
    id: 'w3d1', title: 'Pavement markings, yield lines and crosswalks',
    key: [k('White lines separate traffic going the same way.', 15, 'White lines separate traffic moving in the same direction.'),
      k('Solid yellow line on your side: no passing.', 15, 'Passing is not allowed on the side with the solid yellow line.'),
      k('Stop before the stop line, or before the crosswalk if there is one.', 15, 'you must stop before your vehicle reaches the stop line, or a crosswalk if there is one.')],
    videos: [{ yt: 'JNK2037-WCk', title: 'Every Road Line Explained (Solid, Broken, Yellow, White) | Driving Rules You Must Know', channel: 'Street Explainer', len: '5:49', iowa: 'Iowa’s manual: white lines separate traffic going the same way; yellow lines separate traffic going opposite ways.' }],
    questions: [
      q('w3d1q8', 'Broken (dashed) yellow lines down the middle of a road separate:', ['Lanes going the same direction', 'The road from the shoulder', 'A bike lane from the car lanes', 'Traffic going opposite ways'], 3,
        'Yellow means traffic on the other side comes toward you; dashed means passing is allowed when safe.', 15, 'Yellow lines separate traffic moving in opposite directions.'),
      q('w3d1q2', 'On a two-way road, a dashed yellow line runs beside a solid one. Who may pass?', ['Drivers on the dashed-line side, when safe', 'Drivers on the solid-line side, when clear', 'Nobody, on either side', 'Anyone who signals first'], 0,
        'Solid yellow on your side means no passing.', 15, 'Vehicles on the side with the dashed line may pass when safe to do so.'),
      q('w3d1q6', 'Arrows painted in your lane show:', ['Which way the next lane’s traffic goes', 'Where bikes may ride', 'What you may or must do from that lane', 'Where you may park briefly'], 2,
        'Lane arrows show the movements allowed or required when you drive in that lane.', 15, 'show the movements that are allowed or required when driving in that lane.'),
      q('w3d1q1', 'White lane lines on the road separate:', ['Traffic going opposite ways', 'Parking spaces from travel lanes', 'Traffic moving the same way', 'Bike lanes from the sidewalk'], 2,
        'Yellow lines are for traffic going opposite ways.', 15, 'White lines separate traffic moving in the same direction.'),
      q('w3d1q3', 'A row of white triangles across your lane, pointing at you, marks:', ['A school zone starting', 'Speed bumps ahead', 'Where your lane ends', 'Where you yield'], 3,
        'They’re called yield lines.', 15, 'Yield lines consist of a row of solid white triangles pointing toward approaching vehicles.'),
      q('w3d1q4', 'You must stop for a red light. There’s a crosswalk but no stop line. Where do you stop?', ['In the crosswalk, to see both ways', 'Before the crosswalk', 'Past the crosswalk, at the corner', 'At the corner’s curb line'], 1,
        'Leave the crosswalk clear for people crossing.', 15, 'you must stop before your vehicle reaches the stop line, or a crosswalk if there is one.'),
      q('w3d1q5', 'What does the manual say about crosswalks?', ['Unpainted ones don’t count', 'Not all crosswalks are marked', 'They’re at traffic lights alone', 'They’re for school children'], 1,
        'Corners without painted lines can still be crosswalks.', 15, 'Not all crosswalks are marked.')
    ]
  },
  {
    id: 'w3d2', title: 'Special lanes: center turn, reversible and HOV',
    key: [k('A center left-turn lane is for left turns only, never for passing.', 16, 'the lane cannot be used for passing.'),
      k('Never drive or pass on the shoulder.', 16, 'Never pass on the shoulder, whether it is paved or not.'),
      k('Three or more lanes your way: stay right or center except to pass.', 16, 'On a road with three or more lanes stay in the right or center lane except to pass.')],
    videos: [{ yt: 'ZRDw6RmQ-y4', title: 'How To Use The Center Left Turn Lane Correctly - Do\'s & Don\'ts That Can Make You A Safer Driver!', channel: 'Stan Cravens', len: '6:05', iowa: 'Iowa’s manual: you may enter and stop in a shared center left-turn lane before turning left, but never use it to pass.' }],
    questions: [
      q('w3d2q1', 'What is a shared center left-turn lane for?', ['Passing slow cars', 'Emergency vehicles', 'Parking for deliveries', 'Left turns, from either direction'], 3,
        'It’s marked with solid and dashed yellow lines on each side.', 16, 'Shared left-turn lanes are reserved for vehicles making left turns from either direction.'),
      q('w3d2q8', 'When may you pass another car on the shoulder?', ['When traffic ahead has stopped', 'Never, paved or not', 'Any time it’s paved', 'To reach an exit you’d miss'], 1,
        'Other drivers won’t expect you there and may pull off without looking.', 16, 'Never pass on the shoulder, whether it is paved or not.'),
      q('w3d2q6', 'Three or more lanes go your way. Where should you usually drive?', ['In the left lane, since it’s fastest', 'In any lane you like', 'In the right or center lane', 'In the left or center lane'], 2,
        'If a lot of traffic is entering, the center lane is best.', 16, 'On a road with three or more lanes stay in the right or center lane except to pass.'),
      q('w3d2q4', 'A steady yellow X shows over your lane. What should you do?', ['Keep going; it only warns trucks', 'Stop and wait for the light', 'Leave the lane when safe', 'Use it to turn right'], 2,
        'The lane’s direction is changing.', 15, 'A steady yellow “X” means that the use of the lane is changing and you should move out of it as soon as it is safe to do so.'),
      q('w3d2q3', 'Over a reversible lane, a green arrow means:', ['You may use the lane beneath it', 'The lane is about to change direction', 'The lane is for left turns', 'Speed up to clear the lane'], 0,
        'These lanes change direction at different times of day.', 15, 'A green arrow means you can use the lane beneath it'),
      q('w3d2q5', 'A lane has a white diamond and an HOV 2+ sign. Who may use it?', ['Any car during rush hour', 'Vehicles with two or more people', 'Trucks and buses', 'Cars under the speed limit'], 1,
        'Don’t drive in a reserved lane unless you qualify.', 16, 'the lane is reserved for high-occupancy vehicles (HOV) carrying two or more people.'),
      q('w3d2q7', 'You turn where there are no lane markings. Which lane do you turn into?', ['The far lane, so you have plenty of room to finish', 'The one closest to the lane you came from', 'Any lane that looks open', 'The right lane, every time'], 1,
        'Change lanes after the turn if you need to.', 16, 'turn into the lane closest to the one you came from.')
    ]
  },
  {
    id: 'w3d3', title: 'Bike lanes and sharing the road with bicyclists',
    key: [k('Don’t stop on green bike-lane paint.', 17, 'Motorists should not stop on green pavement.'),
      k('Passing a bicyclist: change lanes completely, as you would for a car.', 58, 'When passing bicyclists, you must completely change lanes'),
      k('Check for bikes coming up behind you before you turn right.', 58, 'Watch for bicyclists coming from behind, especially before turning right.')],
    videos: [{ yt: '9KHhHqb9_E0', title: 'TDS Talks, Pedestrian and Bicycle Safety', channel: 'teensinthedriverseat', len: '9:40', iowa: 'Iowa’s manual: when passing a bicyclist, move completely into the next lane, and don’t move back until you can see the bicyclist in your rearview mirror.' }],
    questions: [
      q('w3d3q2', 'How much room do you give a bicyclist you’re passing?', ['About two feet, if you slow down', 'Half a lane', 'Change lanes completely', 'Enough to squeeze past'], 2,
        'Pass a bicyclist the way you’d pass a car.', 58, 'When passing bicyclists, you must completely change lanes, giving the bicyclist the entire lane like you would with any other vehicle.'),
      q('w3d3q6', 'The car in the next lane stops for a pedestrian. What should you do?', ['Pass it slowly and carefully', 'Stop, then pass before the walker reaches your lane', 'Pass if the walker is almost across', 'Stop too; never pass it'], 3,
        'The stopped car can hide the person crossing.', 58, 'Never pass another vehicle that has stopped or is slowing down for a pedestrian.'),
      q('w3d3q1', 'When may you drive in a bike lane?', ['Only to turn, after checking', 'Never, for any reason', 'When no bikes are in sight', 'To pass a slow car on the right'], 0,
        'Look beside and behind you first, and cross with care.', 17, 'Motorists may only drive in bicycle lanes when making turning movements'),
      q('w3d3q4', 'A lane ahead is painted green with a bicycle on it. What should you do?', ['Use it as an extra turn lane when it’s busy', 'Check for bikes; don’t stop on it', 'Park in it if no bikes come', 'Speed up to cross it quickly'], 1,
        'Green paint marks a bike lane or crossing.', 17, 'Motorists should not stop on green pavement.'),
      q('w3d3q3', 'After passing a bicyclist, when may you move back to the right?', ['Once your front bumper is past them', 'After you count to two', 'When they show in your rearview mirror', 'When the bicyclist waves you over'], 2,
        'Don’t move back to the right until you can see the bicyclist in your rearview mirror.', 58, 'Do not return to the right until you can see the bicyclist(s) in your rearview mirror.'),
      q('w3d3q7', 'Where may bicyclists ride?', ['On the sidewalk, not the road', 'Just on marked bike paths', 'On the road in daylight alone', 'On the road: they have the right to be there'], 3,
        'They’re often not allowed on sidewalks, so respect their place on the road.', 58, 'People riding bicycles have the right to be on the road'),
      q('w3d3q5', '“Sharrows” (a bike with arrows painted in a regular lane) mean:', ['Bikes share it with cars', 'The lane is for bicycles alone', 'Cars may not use that lane', 'A bike lane starts ahead'], 0,
        'Unlike a bike lane, the space isn’t only for bikes.', 17, 'Unlike bike lanes, sharrows do not designate a particular portion of the roadway for the exclusive use of bicycles.')
    ]
  },
  {
    id: 'w3d4', title: 'Changing lanes safely',
    key: [k('Change lanes one lane at a time.', 44, 'Only change lanes one lane at a time.'),
      k('Signal first, so other drivers know your plan.', 44, 'Inform other drivers of your plans by proper signaling.'),
      k('Check the far lane too: someone there may be moving into the same lane.', 44, 'someone in that lane may be planning to move into the same lane you want to enter.')],
    videos: [{ yt: 'JaUZJsEyRV4', title: 'How to Know When It’s Safe to Change Lanes (Basic Road Test Skill)', channel: 'Zutobi Drivers Ed', len: '7:57', iowa: 'Iowa’s manual: signal, check your mirrors and blind spot, keep your speed, and move one lane at a time.' }],
    questions: [
      q('w3d4q1', 'You need to move two lanes to the left. How do you do it?', ['Cross both lanes in one smooth move', 'One lane at a time', 'With your hazard lights on', 'Slow down until both lanes clear'], 1,
        'Signal and check again before each lane.', 44, 'Only change lanes one lane at a time.'),
      q('w3d4q5', 'Before you move into the next lane, who goes first?', ['You do, once your signal is on', 'Whoever is driving faster', 'Vehicles already in that lane', 'Whoever is bigger'], 2,
        'Make sure there’s room before you move.', 44, 'yield to any vehicles already in that lane'),
      q('w3d4q6', 'Your mirror shows a car about to pass you on the side you want to move to. What do you do?', ['Move over quickly before it reaches you', 'Speed up and move in ahead of it', 'Signal; it will slow down for you', 'Wait until it has passed'], 3,
        'Let it pass, then check again.', 44, 'Make sure that nobody is about to pass you.'),
      q('w3d4q3', 'Three lanes go your way and you’re moving into the middle one. Why look at the far lane too?', ['A car there may move into the same lane', 'The far lane is for trucks and buses', 'To read the signs over that lane', 'It doesn’t matter; only your lane does'], 0,
        'Someone in the far lane may be planning to move into the same lane you want.', 44, 'someone in that lane may be planning to move into the same lane you want to enter.'),
      q('w3d4q2', 'What should your speed do while you change lanes?', ['Drop a lot, for extra time to look', 'Keep it about the same', 'Jump up quickly to get ahead', 'Come almost to a stop first'], 1,
        'Keep your speed while you change lanes, unless you’re moving into a slower lane.', 44, 'do it carefully but without slowing down unless you are moving into a slower lane of traffic.'),
      q('w3d4q7', 'What should you keep doing during the lane change itself?', ['Look only at the road ahead', 'Watch the GPS on your phone', 'Keep checking traffic around you', 'Look down at the dashboard'], 2,
        'Someone can come up on you unexpectedly.', 44, 'While you are changing lanes, constantly check traffic so you will see anyone coming up on you unexpectedly.'),
      q('w3d4q4', 'Which of these counts as a lane change?', ['Turning into a driveway', 'Stopping at a red light', 'Backing out of your garage', 'Pulling away from the curb into traffic'], 3,
        'So does merging from an entrance ramp.', 44, 'Entering the roadway from the curb or shoulder.')
    ]
  },
  { id: 'w3d5', title: 'Unit 3 test', review: true, videos: [], questions: [] },
  // ---- Unit 4: right of way, roundabouts and Iowa intersections (2.22, 5.1, 5.3-5.5). Facts read off the page pictures (pp. 18-19, 52-55, 58).
  {
    id: 'w4d1', title: 'Who goes first: stops and intersections without signs',
    key: [k('All-way stop: the first to stop goes first.', 19, 'At an all-way stop, the driver reaching the intersection first gets to go first'),
      k('Arrive at the same time: the car on the right goes first.', 19, 'For vehicles arriving at the same time, the vehicle to the right gets to go first.'),
      k('No signs or signals: every driver slows down and approaches carefully.', 19, 'it’s the responsibility of all drivers to slow down and approach carefully.')],
    videos: [{ yt: '7MODqVaQVuY', title: 'Who Goes First? 2-Way Stop Right of Way Rules Explained!', channel: 'Stan Cravens', len: '4:48', iowa: 'Iowa’s manual: at a two-way stop, cross traffic doesn’t stop; from the stop sign, wait until crossing traffic and the crosswalk are clear.' },
      { yt: '3bYMB7q6khs', title: 'Right of Way Rules: Who Goes First at a 4-Way Stop? (2026)', channel: 'Master Road Signs', len: '4:05', iowa: 'Iowa’s manual: at an all-way stop, the first to arrive (after a full stop) goes first; arriving together, the car on the right goes first.' }],
    questions: [
      q('w4d1q3', 'No signs or signals at an intersection. You and a car on your left arrive at about the same time. Who yields?', ['The car on your left yields to you', 'You yield to the car on your left', 'The faster car goes first', 'Both stop and wait for a wave'], 0,
        'At an intersection with no signs or signals, the driver on the left yields to the driver on the right.', 19, 'The driver on the left (red car) must yield to the driver on the right (green car).'),
      q('w4d1q6', 'Unless a sign says otherwise, when may you turn right at a red light?', ['Without stopping, if no one is coming', 'After stopping fully and yielding', 'Never; wait for the green light', 'After slowing down, if it’s clear'], 1,
        'Right turns on red are allowed unless a sign forbids them; you must still yield after stopping.', 19, 'Right turns on red are permitted unless there is a sign prohibiting them.'),
      q('w4d1q1', 'At an all-way stop, which driver goes first?', ['The one going straight', 'The bigger vehicle', 'The first to arrive', 'The one that waves others on'], 2,
        'At an all-way stop, the driver who reaches the intersection first goes first, after a complete stop.', 19, 'At an all-way stop, the driver reaching the intersection first gets to go first'),
      q('w4d1q2', 'You and a car on your right reach an all-way stop at the same moment. Who goes first?', ['You, because they are on your right', 'The one going straight', 'The larger vehicle', 'The car on your right'], 3,
        'When vehicles arrive at the same time, the vehicle to the right goes first.', 19, 'For vehicles arriving at the same time, the vehicle to the right gets to go first.'),
      q('w4d1q4', 'At an intersection with no stop sign or signal, what must every driver do?', ['Slow down and approach carefully', 'Keep their speed; nobody has to stop', 'Speed up to clear it quickly', 'Come to a full stop every single time'], 0,
        'It’s every driver’s job to slow down and approach carefully.', 19, 'it’s the responsibility of all drivers to slow down and approach carefully.'),
      q('w4d1q8', 'At a two-way stop, you want to turn left from the stop sign. Who goes first?', ['You, since you stopped first', 'The car nearest the middle', 'Cross traffic', 'Cars behind you in line'], 2,
        'At a stop sign, wait until crossing vehicles and the crosswalk are clear before you go.', 8, 'wait until crossing vehicles and the cross-walk are clear before proceeding.')
    ]
  },
  {
    id: 'w4d2', title: 'Turns, pedestrians, motorcycles and driveways',
    key: [k('Failing to yield is the #1 cause of traffic deaths in Iowa.', 18, 'FAILURE TO YIELD THE RIGHT-OF-WAY IS THE #1 CAUSE OF TRAFFIC-RELATED FATALITIES IN IOWA.'),
      k('Crossing a sidewalk or using a driveway: yield to people walking.', 19, 'Drivers crossing a sidewalk, entering or exiting a driveway, alley, or parking lot must yield to pedestrians.'),
      k('See a motorcycle and know its speed before you turn in front of it.', 58, 'Make sure you see the motorcycle and know its speed before you start to turn or enter an intersection.')],
    videos: [{ yt: 'ZdSCgNm4atQ', title: 'How to Turn Left at Intersections - Unprotected Left Turns', channel: 'Zutobi Drivers Ed', len: '12:05', iowa: 'Iowa’s manual: turning left, yield to oncoming traffic going straight, including motorcycles and bicycles.' }],
    questions: [
      q('w4d2q1', 'You’re turning left. A motorcycle is coming straight through from the other way. Who must yield?', ['The motorcycle, because it’s smaller', 'The first one into the middle', 'You, the driver turning left', 'Both may go together'], 2,
        'Drivers turning left must yield to oncoming traffic that is going straight ahead.', 19, 'Drivers turning left must yield to oncoming cars that are going straight ahead.'),
      q('w4d2q4', 'You’re backing out of a driveway across the sidewalk. Who goes first?', ['You, since you’re in a car', 'People walking by', 'The first one to move', 'Cars parked nearby'], 1,
        'Drivers crossing a sidewalk or leaving a driveway, alley or parking lot must yield to people walking.', 19, 'Drivers crossing a sidewalk, entering or exiting a driveway, alley, or parking lot must yield to pedestrians.'),
      q('w4d2q5', 'When may you drive on a sidewalk?', ['To get around stopped traffic', 'When no one is walking', 'At low speed in town', 'Only to cross it'], 3,
        'Driving on a sidewalk is illegal except to cross it.', 19, 'It is illegal to drive on a sidewalk except to cross it.'),
      q('w4d2q3', 'Before you turn across a motorcycle’s path, what must you be sure of?', ['It has its turn signal on', 'The rider has waved you on', 'It is at least a block away', 'You see it and know its speed'], 3,
        'Make sure you see the motorcycle and know its speed before you turn.', 58, 'Make sure you see the motorcycle and know its speed before you start to turn or enter an intersection.'),
      q('w4d2q2', 'Where are crashes between cars and motorcycles most likely?', ['At intersections', 'On long straight highways', 'In parking lots and garages', 'On gravel roads'], 0,
        'Intersections are where car and motorcycle crashes are most likely.', 58, 'Intersections are the most likely places for car/ motorcycle collisions to occur.'),
      q('w4d2q7', 'Before turning at an intersection or driveway, who should you look for?', ['Parked cars', 'People walking, biking or skating', 'Traffic lights and signs', 'Drivers waving you on'], 1,
        'Look especially for pedestrians, bicyclists, skaters and people in wheelchairs before you turn.', 58, 'Be especially careful to look for pedestrians, bicyclists, skaters, and people using wheelchairs or low-speed micromobility devices before turning at intersections and driveways.')
    ]
  },
  {
    id: 'w4d3', title: 'Roundabouts',
    key: [k('Traffic goes counterclockwise around the center island.', 54, 'Roundabouts are intersections that direct traffic in a counterclockwise direction around a center island.'),
      k('Entering: yield to traffic already in the roundabout.', 54, 'When entering the roundabout, yield to all traffic already in the roundabout.'),
      k('Don’t change lanes in the roundabout.', 54, 'Do not change lanes in the roundabout.')],
    videos: [{ yt: 'cvdkJnA3QgY', title: 'Roundabouts in Iowa', channel: 'Iowa DOT Answers', len: '3:08' },
      { yt: 'peUf2NRdWxs', title: 'Rules of the Roundabout', channel: 'Federal Highway Administration USDOTFHWA', len: '2:16', iowa: 'Iowa’s manual: yield to people in the crosswalk and to traffic already in the roundabout; don’t change lanes or stop inside it.' }],
    questions: [
      q('w4d3q2', 'You’re entering a roundabout. Who has the right-of-way?', ['You, once you reach the yield line', 'Traffic already in the roundabout', 'The car going farther around', 'The vehicle on your right'], 1,
        'When you enter a roundabout, yield to all traffic already in it.', 54, 'When entering the roundabout, yield to all traffic already in the roundabout.'),
      q('w4d3q1', 'Which way does traffic go around a roundabout?', ['Clockwise, island on your right', 'Whichever way is shorter', 'Straight across the island', 'Counterclockwise, around the island'], 3,
        'Roundabouts send traffic counterclockwise around a center island.', 54, 'Roundabouts are intersections that direct traffic in a counterclockwise direction around a center island.'),
      q('w4d3q3', 'As you approach a roundabout, who do you yield to first?', ['Cars entering beside you', 'Nobody until the circle', 'Anyone in the crosswalk', 'Bicycles on the shoulder'], 2,
        'Slow to the posted advisory speed and yield to anyone in the crosswalk.', 54, 'Slow down to the posted advisory speed and yield to anyone in the crosswalk.'),
      q('w4d3q7', 'In a multi-lane roundabout, how do you pick your lane?', ['Any lane, then switch inside once you see your exit', 'The outside lane, every time', 'The inside lane, every time', 'By the signs, before you enter'], 3,
        'Pick your lane by the lane signs and pavement markings, before you enter.', 54, 'select the appropriate lane according to the lane control signs and pavement markings.'),
      q('w4d3q5', 'When do you signal to leave a roundabout?', ['As soon as you enter', 'You don’t signal in one', 'After passing the exit before yours', 'When a car is close'], 2,
        'After passing the street before your exit, signal right, then exit.', 54, 'After passing the street before your exit, signal for a right turn, then exit.'),
      q('w4d3q9', 'What is the truck apron around a roundabout’s center island for?', ['Long trucks’ rear wheels', 'Cars passing a slow truck', 'A spot for a quick stop', 'People walking across'], 0,
        'The truck apron is built for the rear wheels of long vehicles.', 55, 'Truck apron: designed to accommodate the rear wheels of long vehicles')
    ]
  },
  {
    id: 'w4d4', title: 'Iowa’s reduced-conflict intersections and diverging diamonds',
    key: [k('Reduced-conflict intersection: to go left or across, turn right, then U-turn at the median.', 52, 'will turn right onto the highway, merge into the left lane and then make a U-turn at a designated median opening.'),
      k('You only watch one direction of highway traffic at a time.', 52, 'drivers are only concerned with one direction of traffic on the highway at a time.'),
      k('A diverging diamond briefly puts you on the opposite side of the road.', 53, 'it directs drivers on the opposite side of the road briefly before diverging back into the correct direction.'),
      k('On-ramps are how you get onto an interstate or highway.', 51, 'On-ramps are used to enter an interstate or highway')],
    videos: [{ yt: 'xOqMwNLKKto', title: 'Reduced Conflict Intersections', channel: 'Iowa DOT Answers', len: '3:44' },
      { yt: 'bxkur5Wl4Ok', title: 'Navigating the Diverging Diamond Interchange', channel: 'Iowa DOT Answers', len: '4:30' }],
    questions: [
      q('w4d4q1', 'At a reduced-conflict intersection, you’re on the side road and want to go left onto the four-lane highway. What do you do?', ['Turn right, move left, then U-turn at the median', 'Wait for a gap both ways, then turn left', 'Turn left across the median gap', 'Drive the shoulder to the next crossing'], 0,
        'You turn right onto the highway, merge left, then U-turn at a marked median opening.', 52, 'will turn right onto the highway, merge into the left lane and then make a U-turn at a designated median opening.'),
      q('w4d4q2', 'Why are reduced-conflict intersections safer?', ['Stop signs on every corner', 'A 25 mph speed limit', 'One direction at a time', 'Trucks can’t use them'], 2,
        'Drivers deal with only one direction of highway traffic at a time.', 52, 'drivers are only concerned with one direction of traffic on the highway at a time.'),
      q('w4d4q4', 'What is unusual about a diverging diamond interchange?', ['It has no traffic lights', 'Its ramps are for trucks', 'Every car must stop at a stop sign there', 'You briefly drive on the left side'], 3,
        'It puts drivers on the opposite side of the road briefly, then back to the correct side.', 53, 'it directs drivers on the opposite side of the road briefly before diverging back into the correct direction.'),
      q('w4d4q5', 'Why are diverging diamond interchanges built?', ['So cars can pass trucks on ramps', 'So drivers can park under the bridge', 'So traffic waits less at lights', 'So the speed limit can go up'], 2,
        'Traffic spends less time at traffic-light-controlled intersections.', 53, 'A diverging diamond interchange maximizes efficiency by requiring traffic to spend less time at a traditional traffic light controlled intersection.'),
      q('w4d4q6', 'Where is a diverging diamond interchange used?', ['On quiet gravel roads out in the country', 'Inside parking garages', 'At school drop-off lanes', 'Where two busy roads meet'], 3,
        'It’s used where two high-volume roads meet.', 53, 'This type of interchange is used at the intersection of two high-volume traffic roads.')
    ]
  },
  { id: 'w4d5', title: 'Unit 4 test', review: true, videos: [], questions: [] },
  {
    id: 'w5d1', title: 'Speed limits and choosing a speed',
    key: [k('The posted limit is the most you may drive in ideal conditions; go slower when needed.', 42, 'The posted speed limit is the MAXIMUM speed you can legally drive under ideal driving conditions.'),
      k('Driving too slowly can cause a crash too: keep with the flow of traffic.', 42, 'driving too slow may also cause a crash.'),
      k('No sign in a residential or school district: 25 mph.', 42, '25 mph in a residential district or school district')],
    videos: [{ yt: 'SP29Xuu-GL4', title: 'TDS Talks, Speeding', channel: 'teensinthedriverseat', len: '12:18' }],
    questions: [
      q('w5d1q1', 'The posted speed limit is the most you may legally drive when?', ['Under ideal conditions', 'At night', 'When traffic is very light', 'Whenever the road is dry'], 0,
        'The posted limit is the maximum in ideal conditions; your speed should also fit the road and the weather.', 42, 'The posted speed limit is the MAXIMUM speed you can legally drive under ideal driving conditions.'),
      q('w5d1q2', 'No speed limit sign is posted on your street in a residential district. What is the limit?', ['20 mph', '25 mph', '35 mph', '45 mph'], 1,
        'With no sign, the limit is 25 mph in a residential or school district.', 42, '25 mph in a residential district or school district'),
      q('w5d1q3', 'What does the manual say about driving well below the speed of traffic?', ['It’s the safest choice on any road', 'It’s required after dark', 'It can cause a crash too', 'It only matters on gravel roads'], 2,
        'Driving too fast causes many crashes, but driving too slowly can also cause one; keep with the flow of traffic.', 42, 'driving too slow may also cause a crash.'),
      q('w5d1q4', 'With no other limit posted, how fast may you drive on a rural interstate highway?', ['55 mph', '60 mph', '65 mph', '70 mph'], 3,
        'The general limit on rural interstate highways is 70 mph.', 42, '70 mph on rural interstate highways'),
      q('w5d1q5', 'Compared with a car at 30 mph, how far does a car at 60 mph travel before it stops?', ['Exactly the same distance', 'Twice as far', 'Three times as far', 'Five times as far'], 2,
        'A vehicle at 60 mph travels 3 times farther than one at 30 mph before stopping.', 42, 'a vehicle traveling 60 mph will travel 3 times further than a vehicle traveling 30 mph before coming to a stop.'),
      q('w5d1q6', 'With no speed limit posted, how fast may a vehicle pulling a trailer go?', ['35 mph', '45 mph', '55 mph', '60 mph'], 1,
        'Any vehicle pulling another vehicle has a general limit of 45 mph.', 42, '45 mph for any vehicle pulling another vehicle')
    ]
  },
  {
    id: 'w5d2', title: 'Starting, steering and curves',
    key: [k('Speed up gradually and smoothly.', 40, 'Accelerate gradually and smoothly.'),
      k('Hands at 9 and 3, or a little lower at 7 and 5.', 42, 'at 9 and 3 o’clock or slightly lower at 7 and 5 o’clock.'),
      k('After a turn, straighten the wheel by hand.', 42, 'When you complete a turn, straighten out the steering wheel by hand.')],
    videos: [{ yt: 'QasVsrpssn0', title: 'How to Drive on Curvy Roads (Driving Instructor Explains)', channel: 'Zutobi Drivers Ed', len: '8:52' }],
    questions: [
      q('w5d2q1', 'Your light turns green on an icy street. How should you pull away?', ['Press the gas firmly so you don’t get stuck', 'Go quickly to clear the intersection', 'Rev the engine, then let off the brake', 'Speed up gradually and smoothly'], 3,
        'Starting too fast can spin the wheels, especially on slippery roads, and make the car slide.', 40, 'Trying to start too fast can cause the drive wheels to spin, particularly on slippery surfaces'),
      q('w5d2q2', 'Where should your hands be on the steering wheel?', ['At 9 and 3, or a little lower at 7 and 5', 'At 10 and 2, close together near the top', 'One hand at the top, at 12', 'Both hands near the bottom, at 6'], 0,
        'Hold the wheel on opposite sides, at 9 and 3 or slightly lower at 7 and 5.', 42, 'at 9 and 3 o’clock or slightly lower at 7 and 5 o’clock.'),
      q('w5d2q3', 'You’re making a sharp turn at a corner. How should you turn the wheel?', ['With the palm of one hand', 'One hand at the top, pulling down', 'Hand-over-hand or push-pull', 'Spin it with your fingertips'], 2,
        'Use hand-over-hand or push-pull; turning with the palm of one hand can make you lose control.', 42, 'Do not turn the wheel with just the palm of one hand; you could lose control.'),
      q('w5d2q4', 'You’ve finished a turn. How should the wheel go back to straight?', ['Let it slip through your fingers', 'Turn it back by hand', 'Let go so it centers itself', 'Push it back with your palm'], 1,
        'Straighten the wheel by hand; letting it slip through your fingers can be dangerous.', 42, 'When you complete a turn, straighten out the steering wheel by hand.'),
      q('w5d2q5', 'Why look well down the road instead of just in front of the car?', ['You have time to steer smoothly', 'You can check your mirrors less often', 'You can drive faster safely', 'You can skip signaling'], 0,
        'Looking ahead shows where you’ll need to steer, so you have time to do it smoothly and safely.', 42, 'This way, you have time to steer smoothly and safely.'),
      q('w5d2q6', 'A curve is coming up and the road is wet. What should you do?', ['Keep your speed and steer harder', 'Pass the slow car ahead first', 'Brake hard in the middle of it', 'Slow down for the curve'], 3,
        'On wet roads, be more careful and slow down on curves.', 60, 'Be more cautious and slow down on curves and when approaching intersections.')
    ]
  },
  {
    id: 'w5d3', title: 'Turning and signaling',
    key: [k('Signal every time, even if you see no one.', 43, 'Signal even when you do not see anyone else around.'),
      k('Don’t cut corners or swing wide.', 43, 'Do not cut corners, and do not swing wide on your turns.'),
      k('Make sure the signal is off after the turn.', 43, 'Ensure the turn signal is off after the turn.')],
    videos: [{ yt: 'mIrcBU-OXIk', title: 'How To Turn Left & Right Correctly (Avoid These Mistakes!)', channel: 'Zutobi Drivers Ed', len: '11:28' }],
    questions: [
      q('w5d3q1', 'When should you signal before turning?', ['When cars are close behind you or beside you', 'When a police car is near', 'On busy roads, not quiet ones', 'Every time, even if no one is around'], 3,
        'Signal even when you see no one: someone may be in your blind spot.', 43, 'Signal even when you do not see anyone else around.'),
      q('w5d3q2', 'You’ll turn into a driveway just past a side street. When should you signal?', ['Before the side street, to warn early', 'A full block before both', 'After you pass the side street', 'Once you’ve started to turn'], 2,
        'If streets or driveways come before your turn, wait until you’ve passed them to signal.', 43, 'wait until you have passed them to signal.'),
      q('w5d3q3', 'What does the manual say about swinging wide on your turns?', ['It makes a crash more likely', 'It gives you more room to turn', 'It’s fine for right turns', 'It’s fine if no one is behind you'], 0,
        'Cutting corners and swinging wide on turns both make a crash more likely.', 43, 'Do not cut corners, and do not swing wide on your turns.'),
      q('w5d3q4', 'You’ve finished a turn. What should you check?', ['That your high beams are on', 'That your turn signal is off', 'That the car behind has passed', 'That your hazard lights are on'], 1,
        'Make sure the turn signal is off after the turn.', 43, 'Ensure the turn signal is off after the turn.'),
      q('w5d3q5', 'When may you turn left at a red light?', ['Any time, after a full stop', 'From any left-turn lane', 'From a two-way street onto a one-way street', 'From a one-way street onto another one-way street'], 3,
        'After a complete stop, yielding to all other traffic, you may turn left on red from the left lane of a one-way street onto another one-way street.', 43, 'You may also make a left turn at a red light if you are turning from the left lane of a one-way street onto another one-way street.'),
      q('w5d3q6', 'You need to turn around on a narrow street. What does the manual suggest?', ['Make a three-point turn right where you are', 'Make a U-turn wherever you are', 'Drive on to the nearest intersection', 'Back up to the last corner'], 2,
        'Three-point turns are generally not safe; it’s better to go on to the nearest intersection.', 43, 'It is better to proceed to the nearest intersection.')
    ]
  },
  {
    id: 'w5d4', title: 'Braking and stopping distance',
    key: [k('Stopping distance = reaction distance + braking distance.', 40, 'REACTION DISTANCE + BRAKING DISTANCE = STOPPING DISTANCE'),
      k('Braking too hard on gravel, snow, ice or even dry pavement can make you skid.', 40, 'may cause your vehicle to skid if the brakes are applied too hard.'),
      k('Use the Three-Four Second Rule to follow safely.', 48, 'is to use the “Three-Four Second Rule”')],
    videos: [{ yt: 'QhGMm4aKWxc', title: 'NRSF Tailgating and The 3-Second Rule', channel: 'nationalroadsafety', len: '3:25' }],
    questions: [
      q('w5d4q1', 'Stopping distance is made up of:', ['Braking distance alone', 'Reaction distance plus braking distance', 'Following distance plus braking distance', 'Your speed times two'], 1,
        'The manual’s chart adds the distance you travel while reacting to the distance you travel while braking.', 40, 'REACTION DISTANCE + BRAKING DISTANCE = STOPPING DISTANCE'),
      q('w5d4q2', 'You’re about to slow down where the driver behind won’t expect it. What can you do?', ['Turn on your hazard lights for a few seconds', 'Wave your arm out the window', 'Flash your headlights twice', 'Tap the brake pedal three or four times'], 3,
        'Tapping the brake pedal three or four times quickly lets those behind you know you’re about to slow down.', 41, 'tap your brake pedal three or four times quickly.'),
      q('w5d4q3', 'You brake hard on a loose gravel road. What can happen?', ['The car can skid', 'The car stops sooner than on pavement', 'Nothing; gravel grips well', 'The brakes stop working'], 0,
        'Gravel, snow and ice, even dry pavement, can make the car skid if you brake too hard.', 40, 'may cause your vehicle to skid if the brakes are applied too hard.'),
      q('w5d4q4', 'What does the manual call its rule for a safe following distance?', ['The Two-Car-Length Rule', 'The One-Second Rule', 'The Three-Four Second Rule', 'The Ten-Foot Rule'], 2,
        'The safest and easiest way to judge a safe following distance is the Three-Four Second Rule.', 48, 'is to use the “Three-Four Second Rule”'),
      q('w5d4q5', 'Why should you avoid slowing down suddenly in traffic?', ['It can cause a crash', 'It wears out your tires faster', 'It turns off the brake lights', 'It isn’t allowed below 25 mph'], 0,
        'Slowing suddenly can cause a crash.', 48, 'Slowing suddenly can cause a crash.'),
      q('w5d4q6', 'By the manual’s chart, what is the total stopping distance from 20 mph?', ['About 25 feet', 'About 44 feet', 'About 69 feet', 'About 123 feet'], 2,
        'At 20 mph the chart shows 44 feet of reaction distance plus 25 feet of braking: 69 feet.', 40, '44ft + 25ft = 69ft')
    ]
  },
  { id: 'w5d5', title: 'Unit 5 test', review: true, videos: [], questions: [] },
  {
    id: 'w6d1', title: 'Merging onto the interstate, and crossing a four-lane road',
    key: [k('Entrance area: look at the traffic and judge the space and speed you need.', 51, 'This stretch gives you time to scan the roadway and evaluate how much space you have to enter and what speed is needed.'),
      k('Acceleration area: get up to the speed of traffic, then merge when it’s safe.', 51, 'Use this area to bring your vehicle up to the speed of traffic and merge when safe to do so.'),
      k('Crossing a rural four-lane road: one direction at a time, stopping in the median.', 51, 'Do not try to cross both directions of traffic at one time to avoid stopping in the median.')],
    videos: [{ yt: 'dYUxQPrpCsY', title: 'How to Merge onto a Freeway, Motorway, or Interstate', channel: 'Smart Drive Test', len: '9:07',
      iowa: 'Iowa’s manual: use the acceleration area to reach the speed of traffic and merge when it’s safe; don’t stop on the ramp unless you absolutely must. (This channel may not be from the US: listen for km/h or rules that differ.)' }],
    questions: [
      q('w6d1q1', 'You’re on the first stretch of an on-ramp, the entrance area. What is it for?', ['Reaching the speed of the traffic you’ll join', 'Stopping to wait for a big enough gap', 'Judging the space and speed you’ll need', 'Letting the car behind you go ahead first'], 2,
        'The entrance area gives you time to scan the road and work out how much space you have and what speed you need. Speeding up comes next, in the acceleration area.', 51, 'This stretch gives you time to scan the roadway and evaluate how much space you have to enter and what speed is needed.'),
      q('w6d1q2', 'You’re about to merge from an on-ramp onto the interstate. How fast should you be going?', ['At the speed of traffic', '10 mph under the speed of traffic', 'At the speed on the ramp’s sign', 'Slowly, so the cars can see you coming'], 0,
        'Use the acceleration area to bring your vehicle up to the speed of traffic, and merge when it’s safe.', 51, 'Use this area to bring your vehicle up to the speed of traffic and merge when safe to do so.'),
      q('w6d1q3', 'What does the manual say about stopping on an on-ramp?', ['Stop at the end of the ramp every time', 'Stop if any car is beside you in the lane', 'Stop and wait for the right lane to be empty', 'Stop only if it’s absolutely necessary'], 3,
        'Don’t stop completely on the ramp unless it’s absolutely necessary.', 51, 'Do not completely stop on the ramp unless absolutely necessary.'),
      q('w6d1q4', 'You’re at a stop sign, about to cross a rural four-lane road with a median. How do you cross?', ['Wait for a gap both ways, then cross at once', 'Cross one half, then stop in the median', 'Cross when a car on the road waves you on', 'Cross when the car on your right has passed'], 1,
        'Don’t try to cross both directions at once: go into the median when it’s safe and stop there before crossing the rest.', 51, 'Do not try to cross both directions of traffic at one time to avoid stopping in the median.'),
      q('w6d1q5', 'You’ve stopped in the median of a rural four-lane road. Which way do you look before crossing the second half?', ['To the right', 'To the left', 'Behind you, over your shoulder', 'Straight across, at the far side'], 0,
        'Stay stopped in the median and look right; cross or turn left when it’s safe.', 51, 'Remain stopped in the median. Look right.'),
      q('w6d1q6', 'Why might a semi crossing a rural four-lane road be unable to stop in the median?', ['Semis aren’t allowed to stop there', 'It must keep moving to hold its load', 'It has the right of way over cars', 'The median may be too narrow for it'], 3,
        'Longer vehicles, such as semis, may not be able to stop in the median if it’s narrow.', 51, 'Be aware that longer vehicles, such as semis, may not be able to stop in the median if the median is narrow.')
    ]
  },
  {
    id: 'w6d2', title: 'Interstate lanes, speeds and wrong-way exits',
    key: [k('Two or more lanes your way: the left lane is generally for passing.', 16, 'the left lane is generally used for passing.'),
      k('Lots of entering traffic on three or more lanes: the center lane is best.', 16, 'If there is a lot of entering traffic, it’s best to use the center lane.'),
      k('No sign on an urban interstate: 60 mph. Vehicles that can’t go 40 mph aren’t allowed on the interstate.', 42, 'Vehicles that cannot go at least that fast under normal conditions are not allowed on the interstate.')],
    videos: [{ yt: 'vLVMW8KnfBE', title: 'MnDOT | Zipper Merge Instructional PSA', channel: 'Minnesota Department of Transportation (MnDOT)', len: '3:01',
      iowa: 'This is Minnesota’s video. Iowa’s manual doesn’t describe the zipper merge; it does say traffic must yield when merging, so take turns and let cars in.' }],
    questions: [
      q('w6d2q1', 'You’ve just passed a slower car on an interstate with two lanes your way. Where should you drive now?', ['Stay left until your exit', 'Back in your original lane', 'In the lane with fewer cars', 'In the left lane, since you’re faster'], 1,
        'When you see the front of the car you passed in your mirror and you’re well clear, signal and move back to your original lane.', 45, 'When you see the front of the passed car in the rearview mirror and your vehicle is well clear, signal intent, gently and slowly move back to the original lane'),
      q('w6d2q2', 'Lots of cars are coming in from the ramps on a three-lane interstate. Which lane does the manual say is best?', ['The right lane', 'The left lane', 'The lane moving fastest', 'The center lane'], 3,
        'With three or more lanes, stay right or center except to pass; with a lot of entering traffic, the center lane is best.', 16, 'If there is a lot of entering traffic, it’s best to use the center lane.'),
      q('w6d2q3', 'With no sign posted, what is the speed limit on an urban interstate, in a city?', ['55 mph', '60 mph', '65 mph', '70 mph'], 1,
        'Unposted, urban interstates are 60 mph; rural interstates are 70 mph.', 42, '60 mph on all primary roads, urban interstate highways'),
      q('w6d2q4', 'A vehicle can’t reach 40 mph, even in normal conditions. What does Iowa law say about the interstate?', ['It must drive with its hazards on', 'It must stay in the right lane', 'It can’t use the interstate', 'It may drive on the shoulder'], 2,
        'The interstate has a 40 mph minimum; vehicles that can’t go that fast in normal conditions aren’t allowed on it.', 42, 'Vehicles that cannot go at least that fast under normal conditions are not allowed on the interstate.'),
      q('w6d2q5', 'You pass a WRONG WAY sign and realize you’re facing oncoming traffic. What should you do?', ['Pull off the road, stop, and turn around', 'Keep going slowly with your hazard lights on', 'Stay in the lane and flash your headlights', 'Speed up to get off at the next exit'], 0,
        'You’ve entered a lane of oncoming traffic: get your vehicle off the traveled road, stopped, and turned around.', 8, 'Remove your vehicle from the traveled portion of the road and get stopped and turned around'),
      q('w6d2q6', 'Leaving the interstate, you see a RAMP 35 MPH sign on the exit ramp. What does it tell you?', ['The slowest speed allowed on the ramp', 'The speed of the traffic you’ll merge into', 'The recommended speed on the ramp', 'The speed limit for trucks on the ramp'], 2,
        'A RAMP SPEED sign shows the recommended speed on an exit ramp.', 9, 'The recommended speed on an exit ramp.')
    ]
  },
  {
    id: 'w6d3', title: 'Two-lane highways and rural roads',
    key: [k('Before a hilltop or curve on a rural road: slow down, move right, and watch for oncoming cars.', 56, 'Before reaching the crest of a hill or before entering a curve, slow down, move to the right side of the road and watch for oncoming vehicles.'),
      k('A narrow bridge may fit only one car: be ready to stop for oncoming traffic.', 56, 'Be prepared to stop for oncoming traffic.'),
      k('Never pass over the center yellow lines; a broken white line in your lane means you may pass.', 45, 'Passing is allowed when a broken white line is in your lane.')],
    videos: [{ yt: 'jUmB7aQ3S10', title: '5 Tips for Safer Driving on 2-Lane Highways', channel: 'Smart Drive Test', len: '9:32',
      iowa: 'Iowa’s manual: on narrow gravel roads, slow down and keep as far right as is safe; before a hilltop or curve, slow down and move right. (This channel may not be from the US: listen for km/h or rules that differ.)' }],
    questions: [
      q('w6d3q1', 'On a gravel road with no lane lines, a car is coming toward you. What should you do?', ['Move to the center so it sees you', 'Speed up to get past its dust cloud', 'Slow down and move far to the right', 'Stop in your lane until it has gone by'], 2,
        'Gravel roads are narrow with no lane markings: slow down, go carefully, and move as far right as is safe.', 56, 'Slow down and proceed with caution, moving as far to the right as safe to do so.'),
      q('w6d3q2', 'You’re nearing the top of a hill on a narrow rural road. What should you do before the crest?', ['Slow down and move to the right', 'Speed up so you clear it quickly', 'Move to the center to see over it', 'Keep your speed and your lane position'], 0,
        'Before the crest of a hill or a curve, slow down, move to the right, and watch for oncoming vehicles.', 56, 'Before reaching the crest of a hill or before entering a curve, slow down, move to the right side of the road and watch for oncoming vehicles.'),
      q('w6d3q3', 'A bridge ahead on a gravel road is only wide enough for one car. What should you do?', ['Speed up to cross before anyone comes', 'Cross in the middle so you have room', 'Keep right and cross at your normal speed', 'Be ready to stop for oncoming traffic'], 3,
        'Many bridges on gravel roads fit only one vehicle at a time; be prepared to stop for oncoming traffic.', 56, 'Be prepared to stop for oncoming traffic.'),
      q('w6d3q4', 'A four-lane road has a double yellow center line and broken white lines between the lanes on your side. Where may you pass?', ['Over either line, when it’s clear', 'Over the broken white line only', 'Over the yellow line, when no one is coming', 'Nowhere, because of the double yellow'], 1,
        'No passing either way over the center yellow lines; passing is allowed when a broken white line is in your lane.', 45, 'Passing is allowed when a broken white line is in your lane.'),
      q('w6d3q5', 'You come up behind a wide tractor on a rural road. What does the manual warn about passing it?', ['It must pull over to let you pass', 'It may not see you, or signal clearly', 'Passing farm equipment is always illegal', 'It must move onto the shoulder for you'], 1,
        'Take extreme care passing farm equipment: its driver may not see you, and its turn signal may be hard to see.', 56, 'They may not see your vehicle and a turn-signal may be difficult to detect.'),
      q('w6d3q6', 'Compared with highways, what are hills and curves on rural roads often like?', ['Gentler and wider', 'Built with wider shoulders', 'Steeper and sharper', 'Marked with more warning signs'], 2,
        'Hills and curves on rural roads are often steeper and sharper than on highways.', 56, 'Hills and curves on rural roads are often steeper and sharper than on highways.')
    ]
  },
  {
    id: 'w6d4', title: 'Passing safely',
    key: [k('Pass only where signs or markings allow, with room to spare, and only when you need to.', 45, 'Only pass when it is necessary.'),
      k('Never pass near a hilltop, on a curve you can’t see around, or on the right.', 46, 'Do not pass on the right.'),
      k('Move back when you see the passed car’s front in your mirror and you’re well clear.', 45, 'When you see the front of the passed car in the rearview mirror and your vehicle is well clear')],
    videos: [{ yt: 'QRQhb6Nlqnw', title: 'How to Pass Another Vehicle and Overtake Safely', channel: 'Smart Drive Test', len: '13:32',
      iowa: 'Iowa’s manual: pass only where signs or markings allow and there’s room, one vehicle at a time; never near a hilltop, on a blind curve, on the right, or within 100 feet of an intersection, railroad crossing or narrow bridge. (This channel may not be from the US: listen for km/h or rules that differ.)' }],
    questions: [
      q('w6d4q1', 'You want to pass a slow car on a two-lane road. What is your first step?', ['Check that there’s plenty of room ahead to pass', 'Signal and start speeding up right away', 'Edge partly into the other lane to look', 'Move up close behind it to see past'], 0,
        'First check the passing lane ahead for plenty of space; then check your mirrors and blind spots.', 45, 'Check the passing lane ahead to make sure there’s plenty of space before you try to pass.'),
      q('w6d4q2', 'You’ve checked the lane ahead, your mirrors and your blind spots. What comes next?', ['Pull out, then signal when you’re beside it', 'Flash your headlights, then pull out', 'Signal, then speed up as needed', 'Wait for the driver to wave you by'], 2,
        'Signal that you’re passing and speed up as needed.', 45, 'Signal intent to pass and accelerate as needed.'),
      q('w6d4q3', 'A broken yellow line lets you pass, but you’re nearing the top of a hill behind a slow truck. What do you do?', ['Pass now, since the yellow line is broken', 'Stay behind it while you near the hilltop', 'Speed up and pass before you reach the top', 'Move up close so you’re ready to pass'], 1,
        'Passing is illegal when you’re approaching the top of a hill.', 46, 'Do not pass when approaching the top of a hill.'),
      q('w6d4q4', 'A railroad crossing is coming up. How close to it may you pass another vehicle?', ['No closer than 25 feet', 'No closer than 50 feet', 'No closer than 100 feet', 'No closer than 300 feet'], 2,
        'Don’t pass within 100 feet of a railroad crossing; the same goes for intersections and signed narrow bridges.', 46, 'Do not pass within 100 feet of a railroad crossing.'),
      q('w6d4q5', 'When does oncoming traffic make passing illegal?', ['When it’s anywhere within 100 feet of you', 'When it has its high beams turned on', 'When it’s going faster than the limit', 'When passing would be dangerous'], 3,
        'Don’t pass when oncoming traffic is so close it would be dangerous to get around the vehicle you’re passing.', 46, 'Do not pass when oncoming traffic is so close it would be dangerous to try to make it around the vehicle you are passing.'),
      q('w6d4q6', 'Passing is allowed on this stretch, but there are several farm driveways ahead. What does the manual say?', ['Avoid passing where cars may pull out', 'Pass quickly before anyone pulls out', 'Pass only if the car ahead signals you', 'Driveways don’t matter where passing is allowed'], 0,
        'Avoid passing where a vehicle may enter the road ahead of you, such as intersections and driveways.', 45, 'Avoid passing in places where a vehicle may enter the roadway ahead of you such as intersections and driveways.')
    ]
  },
  { id: 'w6d5', title: 'Unit 6 test', review: true, videos: [], questions: [] },
  {
    id: 'w7d1', title: 'School buses',
    key: [k('Bus coming toward you with amber lights flashing: slow to 20 mph or less and be ready to stop.', 20, 'slow your vehicle to no more than 20 mph and be prepared to stop.'),
      k('Behind a stopped bus: stop no closer than 15 feet, and stay stopped until the arm is in and the bus moves.', 20, 'Stop no closer than 15 feet from the rear of the bus'),
      k('Four or more lanes, bus in the opposite lanes: you don’t need to stop.', 20, 'you do not need to stop, even if the bus has stopped with lights flashing and stop arm out.')],
    videos: [{ yt: '06ertMlQ8Ig', title: 'When to stop for school buses in Iowa', channel: 'KWQC News', len: '1:53' },
      { yt: 'dOjXX0dZx3s', title: 'School Bus Stop Laws Explained: When Do You Have to Stop?', channel: 'Driving Explained', len: '4:48',
      iowa: 'Iowa’s rules: on a road with three lanes or fewer, everyone stops for a stopped school bus; with four or more lanes, only traffic coming up behind it stops. Where this video differs, Iowa’s manual wins.' }],
    questions: [
      q('w7d1q1', 'On a two-lane road, a school bus coming toward you starts flashing amber lights. How fast may you go, at most?', ['15 mph', '20 mph', '25 mph', '30 mph'], 1,
        'When a bus coming toward you flashes amber lights, slow to no more than 20 mph and be ready to stop.', 20, 'slow your vehicle to no more than 20 mph and be prepared to stop.'),
      q('w7d1q2', 'You stop behind a school bus with its stop arm out. How much room do you leave behind it, at least?', ['5 feet', '10 feet', '15 feet', '25 feet'], 2,
        'Stop no closer than 15 feet from the rear of the bus.', 20, 'Stop no closer than 15 feet from the rear of the bus'),
      q('w7d1q3', 'You’re stopped in front of a school bus that has its stop arm out, facing it. When may you go?', ['Once the last child reaches the curb', 'Once the stop arm is pulled back in', 'Once the bus driver waves you on', 'Once the red lights start to flash amber'], 1,
        'Meeting the bus from the front, stay stopped until the stop arm is retracted, then go with caution.', 20, 'Remain stopped until the stop arm is retracted.'),
      q('w7d1q4', 'You’re stopped behind a school bus with its stop arm out. When may you go?', ['Once the arm is in, even if it hasn’t moved', 'Once the children are off the road', 'Once the red lights stop flashing', 'Once the arm is in and the bus moves'], 3,
        'From behind, stay stopped until the stop arm is retracted and the bus starts moving again.', 20, 'remain stopped until the stop arm is retracted and the school bus starts moving again.'),
      q('w7d1q5', 'On a four-lane highway, a school bus in the opposite lanes stops with its arm out. What do you do?', ['Stop, as on any two-lane road', 'Slow to 20 mph and stop if children cross', 'Keep going carefully, without stopping', 'Stop only if there’s no median'], 2,
        'Meeting a bus in one of the two (or more) opposite lanes, you don’t need to stop; it’s the only time you may pass a stopped bus.', 20, 'you do not need to stop, even if the bus has stopped with lights flashing and stop arm out.'),
      q('w7d1q6', 'One lane each way plus a center turn lane: a bus across from you stops with its arm out. What do you do?', ['Keep going: it’s across the center lane', 'Stop: on three lanes, everyone stops', 'Slow down, but keep moving past it', 'Stop only if children are crossing'], 1,
        'On a road of three lanes or fewer, all vehicles must stop for a stopped school bus.', 20, '3 lanes or fewer: all vehicles must stop')
    ]
  },
  {
    id: 'w7d2', title: 'Emergency vehicles, Move Over, and after a crash',
    key: [k('Lights and siren from any direction: pull over to the right edge; stay 500 feet behind it.', 19, 'Pull over to the right edge of the road, or as near to the right as possible'),
      k('Stopped vehicle with flashing lights: change lanes, or slow down and be ready to stop.', 22, 'you must slow down and be prepared to stop.'),
      k('Crash with no injuries and the car can move: move it out of the traffic lanes.', 22, 'Iowa law requires that you move your vehicle out of the driving lanes of traffic if the vehicle is operable and can be safely moved.')],
    videos: [{ yt: 'r2MYCsumOnI', title: 'Move Over or Slow Down', channel: 'Iowa DOT Answers', len: '2:51' },
      { yt: '_4DApIKjEI0', title: 'What to Do After a Collision Video', channel: 'AAA', len: '1:38',
      iowa: 'Iowa’s manual: if no one is hurt and your car can be moved, move it out of the traffic lanes first (Steer It-Clear It), then call 911.' }],
    questions: [
      q('w7d2q1', 'A fire truck with its lights and siren on comes up behind you. What do you do?', ['Speed up so you stay ahead of it', 'Stop right where you are in your lane', 'Move into the left lane to let it by', 'Pull over to the right as far as you can'], 3,
        'Pull over to the right edge of the road, or as near to the right as you can, for an emergency vehicle from any direction.', 19, 'Pull over to the right edge of the road, or as near to the right as possible'),
      q('w7d2q2', 'The fire truck has passed you. How far behind it should you stay?', ['At least 100 feet', 'At least 200 feet', 'At least 500 feet', 'At least 1,000 feet'], 2,
        'Stay at least 500 feet behind any emergency vehicle using lights and sirens.', 19, 'Stay at least 500 feet behind any emergency vehicle using lights and sirens.'),
      q('w7d2q3', 'Which of these stopped vehicles with flashing lights does the Move Over law cover?', ['A garbage or recycling truck', 'A school bus loading children', 'A car stopped at a red light', 'A parked car with no lights on'], 0,
        'The law covers stopped emergency, tow, maintenance, construction, garbage and recycling vehicles with flashing lights.', 22, 'Any stopped emergency, tow, recovery, maintenance, construction, solid waste, or recycling collection vehicle'),
      q('w7d2q4', 'A police car is stopped on the shoulder with flashing lights, and traffic blocks the next lane. What must you do?', ['Keep your speed and stay in your lane', 'Slow down and be ready to stop', 'Stop in your lane until it leaves', 'Speed up to get past it quickly'], 1,
        'If you can’t change lanes, you must slow down and be prepared to stop.', 22, 'If a lane change is not possible, prohibited by law, or unsafe, you must slow down and be prepared to stop.'),
      q('w7d2q5', 'You’re in a small crash. No one is hurt and your car still drives. What does Iowa law say to do first?', ['Leave it where it is for the police', 'Wait in the car for the tow truck', 'Move it out of the traffic lanes', 'Swap insurance details right there'], 2,
        'With no injuries, Iowa law says to move your car out of the driving lanes if it’s safe to drive.', 22, 'Iowa law requires that you move your vehicle out of the driving lanes of traffic if the vehicle is operable and can be safely moved.'),
      q('w7d2q6', 'The police arrive after your crash. What should you have ready to show them?', ['Insurance, registration and license', 'License, title and a repair estimate', 'Insurance card and photos of the damage', 'Registration and a witness’s phone number'], 0,
        'Be ready to give the officer your insurance information, vehicle registration and driver’s license.', 63, 'Vehicle insurance information')
    ]
  },
  {
    id: 'w7d3', title: 'Large trucks and farm equipment',
    key: [k('If you can’t see the truck driver in the truck’s mirror, the driver can’t see you.', 57, 'If you can’t see the truck driver in the truck’s mirror, the truck driver can’t see you.'),
      k('Trucks take much longer to stop: don’t pull in front of one and slow down.', 57, 'Trucks and buses take much longer to stop in comparison to cars.'),
      k('Trucks swing wide left to turn right: never cut in between a truck and the curb.', 57, 'Cutting in between the truck and the curb increase the possibility of a crash.')],
    videos: [{ yt: 'rHNUZn4e1ps', title: 'Sharing the Road with Trucks: Episode 2', channel: 'VTTI’s Sharing the Road Video Series', len: '4:19' },
      { yt: 'j_FfI8TDOD0', title: 'Our Roads, Our Safety Overview Video', channel: 'FMCSA', len: '1:54' }],
    questions: [
      q('w7d3q1', 'You’re beside a semi and can’t see its driver in the truck’s side mirror. What does that tell you?', ['You’re too far back to matter', 'The mirror is aimed at the trailer', 'The driver can’t see you either', 'The driver sees you on a camera'], 2,
        'If you can’t see the truck driver in the truck’s mirror, the truck driver can’t see you: you’re in a no-zone.', 57, 'If you can’t see the truck driver in the truck’s mirror, the truck driver can’t see you.'),
      q('w7d3q2', 'You’re passing a semi. When may you pull back in front of it?', ['As soon as your back bumper clears its cab', 'When its front shows in your rearview mirror', 'When its driver flashes the headlights', 'When you’re one car length ahead of it'], 1,
        'Look for the front of the truck in your rearview mirror before you pull in front.', 57, 'look for the front of the truck in your rearview mirror before pulling in front'),
      q('w7d3q3', 'Why is it dangerous to pull in front of a semi and then slow down?', ['Its driver can always see you in front', 'Its brakes work only at high speeds', 'It must keep its speed on a highway', 'It needs much longer to stop than a car'], 3,
        'Trucks and buses take much longer to stop than cars, so cutting in front can force an emergency stop.', 57, 'Trucks and buses take much longer to stop in comparison to cars.'),
      q('w7d3q4', 'At a corner, a semi ahead swings out to the left before it turns. Which way is it most likely turning?', ['Right, and it needs the room', 'Left, the way it swung out', 'Neither: it’s changing lanes', 'Around, in a U-turn'], 0,
        'Truck drivers sometimes need to swing wide to the left to make a right turn safely; watch their signals.', 57, 'Truck drivers sometimes need to swing widely to the left in order to safely negotiate a right turn.'),
      q('w7d3q5', 'That semi turning right leaves a gap between it and the curb. What should you do?', ['Drive into the gap to turn right', 'Pass it on the right, quickly', 'Stay back and give it room', 'Go around it on the left side'], 2,
        'Cutting in between a truck and the curb makes a crash more likely; give trucks lots of room.', 57, 'Cutting in between the truck and the curb increase the possibility of a crash.'),
      q('w7d3q6', 'You’re behind a combine as it slows near a field entrance. What should you expect?', ['It may stop and wave you past', 'It may pull onto the shoulder for you', 'It will signal clearly before it turns', 'It may swing wide to turn in'], 3,
        'Large farm equipment may make wide turns at unmarked entrances, and its turn signal may be hard to see.', 56, 'Large farm equipment may make wide turns at unmarked entrances.')
    ]
  },
  {
    id: 'w7d4', title: 'Motorcycles, bicycles, and hot cars',
    key: [k('Passing a motorcycle: give it a full lane, like a car.', 58, 'When passing a motorcycle, allow a full lane for the motorcycle; never crowd into the same lane as the cycle.'),
      k('Before a right turn, watch for bicyclists coming up from behind.', 58, 'Watch for bicyclists coming from behind, especially before turning right.'),
      k('Never leave a child or pet alone in a closed car: it can pass 160 degrees in under 10 minutes.', 59, 'the inside of a vehicle can soar above 160 degrees in less than 10 minutes.')],
    videos: [{ yt: '2gDCHSsOxmM', title: 'A Second Look: Sharing the Road with Motorcycles', channel: 'Notion Pictures', len: '8:14',
      iowa: 'Iowa’s manual: give a motorcycle a full lane when you pass, and stay at least 3 to 4 seconds behind it, farther when the road is wet.' }],
    questions: [
      q('w7d4q1', 'You’re passing a motorcycle on a two-lane road. How much room do you give it?', ['Half the lane is enough room', 'A full lane, the same as a car', 'Just enough to clear its mirror', 'Share its lane if it rides to the right'], 1,
        'Give a motorcycle a full lane when you pass; never crowd into its lane.', 58, 'When passing a motorcycle, allow a full lane for the motorcycle; never crowd into the same lane as the cycle.'),
      q('w7d4q2', 'The road is wet and you’re behind a motorcycle. What should you do?', ['Stay even farther back than usual', 'Follow closer so the rider sees you', 'Keep the usual 3 to 4 seconds', 'Pass it before it has to stop'], 0,
        'When the road is wet or slippery, stay farther behind: a motorcycle can be unstable when it stops quickly.', 58, 'When the road is wet or slippery, stay further behind.'),
      q('w7d4q3', 'You’re about to turn right. What does the manual say to watch for coming from behind?', ['Buses', 'Police cars', 'Bicyclists', 'Delivery trucks'], 2,
        'Watch for bicyclists coming from behind, especially before turning right.', 58, 'Watch for bicyclists coming from behind, especially before turning right.'),
      q('w7d4q4', 'How does the manual say to spot bicyclists at night?', ['Listen for their bike bells', 'Look for them on the sidewalk', 'Use your high beams in town', 'Watch for their reflectors or lights'], 3,
        'Look for bicyclists at night and watch for their reflectors or lights.', 58, 'Look for bicyclists at night and watch for their reflectors or lights.'),
      q('w7d4q5', 'On a mild 78-degree day, how hot can the inside of a parked car get in just minutes?', ['85 degrees', '90 degrees', '100 degrees', '120 degrees'], 2,
        'Even on a mild 78-degree day, the inside of a parked car can reach 100 degrees in minutes.', 59, 'Even on a mild, 78 degree day, the inside of a parked vehicle can reach 100 degrees in minutes.'),
      q('w7d4q6', 'A child is locked in a hot car and seems to be suffering from the heat. What does Iowa law allow?', ['Only waiting by the car for police', 'Breaking a window to help them', 'Pushing the car into the shade', 'Nothing unless you’re a parent'], 1,
        'Call 911; in Iowa it’s legal to break a vehicle’s window to give medical help to a person or animal trapped inside.', 59, 'In Iowa it is legal for you to break a vehicle’s window in order to provide medical attention to a person or animal trapped inside.')
    ]
  },
  { id: 'w7d5', title: 'Unit 7 test', review: true, videos: [], questions: [] },
  {
    id: 'w8d1', title: 'Railroad crossings',
    key: [k('Never stop on the tracks: trains can’t stop quickly.', 12, 'never stop your vehicle on the railroad tracks'),
      k('Lights flashing or gates down: a train is coming. Never go around a gate.', 12, 'Do not cross when lights are flashing or try to go around the gate'),
      k('Stuck, or a signal not working: call the number on the blue and white ENS sign; no sign, call 911.', 12, 'If there is no sign, call 911')],
    videos: [{ yt: 'Q33u7SSAPbk', title: 'Ryan\'s Brain - How to Drive Near Trains', channel: 'Operation Lifesaver', len: '10:53' }],
    questions: [
      q('w8d1q1', 'You’re coming up to a railroad crossing. What does the manual say to do with your windows and music?', ['Windows up, music off', 'Windows up, music low', 'Windows down, music low', 'Windows down, music off'], 3,
        'As you approach tracks, cut distractions: put your windows down and turn off your music.', 12, 'put your windows down, and turn off your music'),
      q('w8d1q2', 'Traffic is backed up past a crossing, and the only space left ahead is on the tracks. What do you do?', ['Wait before the tracks until there’s room', 'Pull onto the tracks if the gates are up', 'Pull up to the far rail and wait there', 'Stop on the tracks only if no train shows'], 0,
        'Never stop your vehicle on the railroad tracks: trains can’t stop quickly. Wait until you can clear them.', 12, 'never stop your vehicle on the railroad tracks'),
      q('w8d1q3', 'The gates are down at a crossing, but you can’t see a train either way. What do you do?', ['Go around the gates if it looks clear', 'Stay stopped until the gates go up', 'Cross slowly if no bell is ringing', 'Honk twice, then cross with care'], 1,
        'Gates down mean a train is coming. Don’t cross when the lights flash, and never go around the gate.', 12, 'Do not cross when lights are flashing or try to go around the gate'),
      q('w8d1q4', 'A crossing’s signal doesn’t seem to be working. Where do you find a number to call?', ['On the back of the white crossbuck post', 'On the yellow warning sign up the road', 'On the blue and white sign at the crossing', 'Painted on the road in front of the tracks'], 2,
        'Call the number on the blue and white Emergency Notification System (ENS) sign and give the crossing ID number.', 12, 'blue and white Emergency Notification System (ENS)'),
      q('w8d1q5', 'Your car is stuck on the tracks, and no emergency number is posted at the crossing. Who do you call?', ['Call 911', 'Call the Iowa DOT', 'Call the county sheriff’s office', 'Call the nearest fire station'], 0,
        'If there is no sign, call 911.', 12, 'If there is no sign, call 911'),
      q('w8d1q6', 'Two sets of tracks cross the road, and a train has just passed on the near one. What should you keep in mind?', ['A second train would sound its horn first', 'The gates may stay up for a second train', 'Only one train may use a crossing at a time', 'Another train may be on the other track'], 3,
        'Multiple tracks may mean multiple trains. Make sure you can see clearly down the tracks both ways before you go.', 12, 'Multiple tracks may mean multiple trains')
    ]
  },
  {
    id: 'w8d2', title: 'Work zones',
    key: [k('Orange is the color of work zone signs; most are diamond-shaped.', 14, 'Orange is the basic color'),
      k('Follow a flagger’s instructions.', 14, 'Follow their instructions'),
      k('In a work zone, leave more following distance; fines may double.', 14, 'fines may double')],
    videos: [{ yt: '6aOHMHipXXk', title: 'Just Drive - Work Zone Smart', channel: 'Pennsylvania Department of Transportation', len: '7:32',
      iowa: 'This video is from Pennsylvania. Iowa’s manual says: adjust your speed to the conditions, obey the signs and flaggers, leave more following distance, give driving your full attention, and fines may double in work zones.' }],
    questions: [
      q('w8d2q1', 'A worker with a STOP/SLOW paddle is directing traffic in a work zone. What do you do?', ['Wait for a police officer instead', 'Follow the worker’s instructions', 'Go on if no one is working nearby', 'Follow the car ahead of you'], 1,
        'People with stop/slow paddles help control traffic in work zones: follow their instructions.', 14, 'Follow their instructions'),
      q('w8d2q2', 'How can you tell a flagger in a work zone?', ['Dark blue uniforms with a badge', 'White hard hats and red shirts', 'Bright yellow-green or orange clothing', 'A black jacket with a white stripe'], 2,
        'Flaggers should be wearing fluorescent yellow-green or orange vests, shirts or jackets.', 14, 'fluorescent yellow green or orange vests'),
      q('w8d2q3', 'Besides STOP/SLOW paddles, what may a flagger sometimes use?', ['Flashlights', 'Whistles', 'White gloves', 'Red flags'], 3,
        'Flaggers normally use stop/slow signs; red flags may be used occasionally.', 14, 'Red flags may be used occasionally'),
      q('w8d2q4', 'What shape are most work zone signs?', ['Diamond', 'Octagon', 'Circle', 'Triangle'], 0,
        'Most signs in work areas are diamond-shaped; a few are rectangles. Orange is their color.', 14, 'Most signs in work areas are diamond-shaped'),
      q('w8d2q5', 'You’re following a car through a work zone. What should you do with your following distance?', ['Make it longer than usual', 'Keep it the same as usual', 'Close it up so no one cuts in', 'Shorten it to keep traffic moving'], 0,
        'To keep road workers safe: adjust your speed, obey signs and flaggers, increase following distance, and give driving your full attention.', 14, 'INCREASE FOLLOWING DISTANCE'),
      q('w8d2q6', 'Orange drums and cones line the lanes in a work zone. What are they for?', ['Marking where workers may park', 'Showing where you may pass', 'Guiding drivers safely through it', 'Holding up the work zone signs'], 2,
        'Barricades, panels, drums, cones and tubular markers alert drivers to unusual or dangerous conditions and guide them safely through the work zone.', 14, 'to guide drivers safely through the work zone')
    ]
  },
  {
    id: 'w8d3', title: 'Backing up and reverse parking',
    key: [k('Back up slowly; use the gas gently, and only when you need it.', 43, 'use the accelerator gently, and only when necessary'),
      k('Turn your head to look behind you; don’t depend on mirrors or a backup camera alone.', 43, 'turn your head to see beyond the head restraint'),
      k('Check behind the car and its blind spots before and while you back up.', 43, 'prior to and while backing up'),
      fam('Back into every parking space.'),
      fam('To back in: stop just past the space, check all around the car, then back in slowly, turning to look where the car is going.')],
    videos: [{ yt: 'wBibYMNMatI', title: 'HOW TO REVERSE PARK - Easy Basic Steps For How To Back Safely Into A Stall Or Bay Parking Spot', channel: 'Stan Cravens', len: '5:49' },
      { yt: 'cWHj9EC9B1o', title: 'How to Reverse Park Easily | Proper Reverse Parking Technique', channel: 'Zutobi Drivers Ed', len: '7:08' }],
    questions: [
      q('w8d3q1', 'Why shouldn’t you trust your backup camera alone?', ['It can trick you about distance', 'It only works with lights on', 'It shows too wide a view', 'It shuts off after a moment'], 0,
        'Mirrors and backup cameras don’t give a full view and can be misleading in depth perception: turn your head too.', 43, 'can be misleading in depth perception'),
      q('w8d3q2', 'You’re about to back out of a driveway. How should you sit to see behind you?', ['Facing forward, using the mirrors', 'Turned, looking over your right shoulder', 'Turned, looking over your left shoulder', 'Leaning out of the open driver’s side window'], 1,
        'Shift your hips, put your right arm over the seat back, hold the top of the wheel with your left hand, and look over your right shoulder through the rear window.', 43, 'look over your right shoulder through the rear window'),
      q('w8d3q3', 'When you back up the way the manual describes, where does your left hand go?', ['At the bottom of the steering wheel', 'On the gear shift, ready to brake', 'Resting in your lap, off the wheel', 'At the top of the steering wheel'], 3,
        'Grasp the top of the steering wheel with your left hand while you look back over your right shoulder.', 43, 'grasp the top of the steering wheel with your left hand'),
      q('w8d3q4', 'When should you check behind the car and in its blind spots?', ['Only before you shift into reverse', 'Before you get in, and again at the end', 'Before and while you back up', 'Once you’re halfway out of the space'], 2,
        'Check all areas behind the vehicle and in its blind spots before and while backing up.', 43, 'prior to and while backing up'),
      q('w8d3q5', 'How should you use the gas pedal while backing up?', ['Firmly, to get clear of traffic', 'Gently, and only when you need to', 'Steadily, the whole way back', 'In short, quick bursts of gas'], 1,
        'Release the brake, then use the accelerator gently, and only when necessary, to keep your speed slow.', 43, 'use the accelerator gently, and only when necessary'),
      q('w8d3q6', 'While the car is rolling backward, where should you look?', ['At the backup camera screen', 'At the mirror on your side', 'Straight ahead over the hood', 'The way the car is moving'], 3,
        'Look in the direction the car is moving, through the rear side windows.', 43, 'Look in the direction the car is moving')
    ]
  },
  {
    id: 'w8d4', title: 'Parking rules and parallel parking',
    key: [k('Parked on a street: check traffic before you open the door; get out on the curb side if you need to.', 21, 'Check traffic before you open the door'),
      k('No parking on a crosswalk, a sidewalk, in an intersection, in front of a driveway, or alongside a parked car.', 21, 'parked car (double parking)'),
      k('Yellow painted curbs usually mean a no-parking zone.', 21, 'yellow painted curbs')],
    videos: [{ yt: '2W-5VvXcwT0', title: 'How to Parallel Park (Perfect Parallel Parking in 3 Easy Steps)', channel: 'Zutobi Drivers Ed', len: '4:32',
      iowa: 'Iowa’s manual: park within 18 inches of the curb, check traffic before you open your door, and get out on the curb side if you need to.' }],
    questions: [
      q('w8d4q1', 'You’ve parked on a busy street. What should you do before you open your door?', ['Turn your hazards on', 'Honk to warn others', 'Check for traffic', 'Signal to the left'], 2,
        'Check traffic before you open the door, and get out on the curb side if necessary.', 21, 'Check traffic before you open the door'),
      q('w8d4q2', 'The curb in front of a store is painted yellow. May you park there?', ['No, it marks a no-parking zone', 'No, unless your hazard lights are on', 'Yes, it marks a loading zone', 'Yes, it marks short-term parking'], 0,
        'No-parking zones are usually marked with signs, yellow painted curbs, or pavement markings.', 21, 'yellow painted curbs'),
      q('w8d4q3', 'Where does the manual say you may NOT park?', ['In a marked space on a city street', 'In a store’s parking lot', 'Along a curb on a quiet street', 'On a bridge outside city limits'], 3,
        'Don’t park on any bridge outside city limits or in highway tunnels.', 21, 'On any bridge outside city limits'),
      q('w8d4q4', 'Every space on the street is full. May you park alongside a car that’s already parked?', ['Yes, if your hazard lights are on', 'No, that’s double parking', 'Yes, it counts as street parking', 'No, unless it’s a one-way street'], 1,
        'Don’t park alongside another stopped or parked car (double parking).', 21, 'parked car (double parking)'),
      q('w8d4q5', 'You park on a street near a stop sign. How far from the sign must you be, at least?', ['5 feet', '10 feet', '15 feet', '20 feet'], 1,
        'Don’t park closer than 10 feet from a stop sign.', 21, 'Closer than 10 feet from a stop sign'),
      q('w8d4q6', 'You’ve parked along a busy city street. If you need to, which side should you get out on?', ['The traffic side', 'Whichever door is closer', 'The curb side', 'The side with more room'], 2,
        'Get out of the vehicle on the curb side if necessary.', 21, 'Get out of the vehicle on the curb side if necessary')
    ]
  },
  { id: 'w8d5', title: 'Unit 8 test', review: true, videos: [], questions: [] },
  {
    id: 'w9d1', title: 'Night driving',
    key: [k('At night, lower your speed and leave more following distance.', 56, 'lower your speed and increase your following distance'),
      k('Glare: look toward the right side of the road; adjust the rearview mirror.', 56, 'Looking toward the right side of the road and adjusting the rearview mirror can help to reduce headlight glare'),
      k('Headlights go on before the sun goes down. Use high beams only where other drivers won’t see them.', 56, 'High beams should only be used when other drivers won’t see them')],
    videos: [{ yt: '_SSInig5Fxc', title: 'How to Use High Beams - Car Lights Explained', channel: 'Zutobi Drivers Ed', len: '3:21' },
      { yt: 'VkHxit723uM', title: 'How to Use Low Beam Headlights - Car Lights Explained', channel: 'Zutobi Drivers Ed', len: '3:06' }],
    questions: [
      q('w9d1q1', 'It’s dark out, and you can’t see as far ahead as you can in daylight. What should you change?', ['Stay close and follow the taillights ahead', 'Speed up to get home before it gets late', 'Slow down and leave more following distance', 'Use your high beams the whole way home'], 2,
        'To make up for reduced visibility at night, lower your speed and increase your following distance.', 56, 'lower your speed and increase your following distance'),
      q('w9d1q2', 'An oncoming car’s headlights are glaring in your eyes. Where should you look?', ['Toward the right side of the road', 'Straight at the oncoming headlights', 'Toward the center line on your left', 'Down at the dashboard until it passes'], 0,
        'Looking toward the right side of the road helps reduce glare from oncoming headlights.', 56, 'Looking toward the right side of the road and adjusting the rearview mirror can help to reduce headlight glare'),
      q('w9d1q3', 'The sun will set soon. When should your headlights go on?', ['Once it’s completely dark out', 'When the streetlights come on', 'When you can’t see the lane lines', 'Before the sun goes down'], 3,
        'Turn your headlights on before the sun goes down to make the car more visible.', 56, 'Headlights should be turned on before the sun goes down'),
      q('w9d1q4', 'Headlights from a car behind you are glaring in your rearview mirror. What can help?', ['Tapping your brakes to warn them', 'Adjusting your rearview mirror', 'Speeding up to pull away from it', 'Flashing your high beams ahead'], 1,
        'Adjusting the rearview mirror can help reduce headlight glare.', 56, 'adjusting the rearview mirror can help to reduce headlight glare'),
      q('w9d1q5', 'Dust from passing cars hangs over a gravel road. Which lights help others see you?', ['Your high-beam headlights', 'Your low-beam headlights', 'Your parking lights only', 'No lights in the daytime'], 1,
        'In extremely dusty conditions, use low-beam headlights to make your vehicle more visible.', 55, 'Use low beam headlights to make your vehicle more visible to others during extremely dusty conditions')
    ]
  },
  {
    id: 'w9d2', title: 'Rain, floods and tornadoes',
    key: [k('Wet roads: turn on the wipers as soon as the windshield is wet, and the low beams so others see you.', 60, 'Turn on the wipers as soon as the windshield becomes wet'),
      k('No cruise control in wet or slippery conditions.', 60, 'DO NOT USE CRUISE CONTROL IN WET OR SLIPPERY CONDITIONS'),
      k('Hydroplaning happens when water on the road is deeper than your tire tread.', 60, 'Hydroplaning occurs as a result of water on the road that is deeper than the tire tread'),
      k('Never drive through a flooded road: as little as 6 inches of water can sweep a car away.', 60, 'Never drive through a flooded road or bridge'),
      k('Tornado: get to a sturdy building, and stay away from bridges and overpasses.', 60, 'Stay away from bridges and overpasses')],
    videos: [{ yt: 'k6kxcZkE7DY', title: 'Driving in Severe Weather', channel: 'Iowa DOT Answers', len: '4:32' },
      { yt: 'TdwuftIUwYY', title: 'What to do If you hydroplane', channel: 'Defensive Driving', len: '4:39',
      iowa: 'Iowa’s manual says: if you see deep water on the road, reflections on the pavement, or a car ahead that leaves no tracks, you could hydroplane. Slow down.' }],
    questions: [
      q('w9d2q1', 'It starts to drizzle. When should you turn on your wipers?', ['As soon as the windshield gets wet', 'Once the rain starts coming down hard', 'When you can no longer see well', 'After the first few miles of rain'], 0,
        'Turn on the wipers as soon as the windshield becomes wet.', 60, 'Turn on the wipers as soon as the windshield becomes wet'),
      q('w9d2q2', 'The road is wet from rain. Can you use cruise control?', ['Yes, if you set it below the limit', 'Yes, it helps keep your speed steady', 'No, never on a slippery road', 'No, unless you’re on the interstate'], 2,
        'Do not use cruise control in wet or slippery conditions.', 60, 'DO NOT USE CRUISE CONTROL IN WET OR SLIPPERY CONDITIONS'),
      q('w9d2q3', 'Your car stalls in floodwater. What should you do?', ['Stay inside until the water goes down', 'Keep trying to restart it and drive on', 'Push it to the side of the road', 'Leave the car and go to higher ground'], 3,
        'Don’t stay in a flooded vehicle: abandon it and move to higher ground.', 60, 'abandon the vehicle and move to higher ground'),
      q('w9d2q4', 'Your car is swept into deep water and sinks. When will the doors be easier to open?', ['Right as the car hits the water', 'Once the car is full of water', 'While the engine is still running', 'Before water reaches the seats'], 1,
        'Stay calm and wait for the vehicle to fill with water. Once it is full, the doors are easier to open.', 60, 'Once the vehicle is full, the doors are easier to open'),
      q('w9d2q5', 'Water is flowing across the road ahead. What should you do?', ['Turn around and find another way', 'Drive through slowly in a low gear', 'Follow a bigger truck across it', 'Cross if it looks a few inches deep'], 0,
        'Never drive through a flooded road or bridge: the road under the water could be washed out. Turn around and find a different route.', 60, 'Turn around and find a different route'),
      q('w9d2q6', 'A tornado warning is issued for your area. What does that mean?', ['A tornado may form later today', 'Storms are possible this week', 'The tornado has already passed', 'A tornado is about to hit'], 3,
        'A tornado watch means a tornado is possible. A warning means one is imminent: seek shelter right away.', 60, 'If a warning is issued, a tornado is imminent'),
      q('w9d2q7', 'You’re driving when a tornado comes. What does the manual say is best?', ['Stop under a bridge or overpass', 'Drive fast to get away from it', 'Find a sturdy building for shelter', 'Stay in your lane and keep going'], 2,
        'If you’re driving during a tornado, the best thing to do is find a sturdy building for shelter. Stay away from bridges and overpasses.', 60, 'find a sturdy building to seek shelter')
    ]
  },
  {
    id: 'w9d3', title: 'Ice, snow and snowplows',
    key: [k('Clear the whole car of snow and ice, lights included.', 61, 'Make sure your ENTIRE vehicle is clear of snow and ice'),
      k('On ice: slow down, stay far back, and brake only in a straight line. Stopping can take 10 times as far.', 61, 'Stopping distances can be 10 times greater in ice and snow'),
      k('Snowplows usually go 25-35 mph. Never pass on a plow’s shoulder side.', 61, 'Never pass on the shoulder side of a plow'),
      k('Stranded: stay in the car with your seat belt on, and call 911.', 61, 'Call 911 for emergency assistance')],
    videos: [{ yt: '7t_sYFBYCKs', title: 'Everything You Need To Know About Driving In The Snow', channel: 'Engineering Explained', len: '5:14',
      iowa: 'Iowa’s manual says: on ice and snow, start with the wheels straight and accelerate gently, brake only in a straight line, and don’t use cruise control.' },
      { yt: 'a3PQD_tv-bk', title: 'How To Correct A Skid - GEICO', channel: 'GEICO Insurance', len: '1:12',
      iowa: 'Iowa’s manual doesn’t teach how to fix a skid. It says how to avoid one: slow down on ice and snow, stay far behind the car ahead, and brake only in a straight line.' },
      { yt: '6RTam4qXIus', title: 'Iowa DOT - Tandem Plowing What Is It?', channel: 'IowaDOT', len: '1:12' }],
    questions: [
      q('w9d3q1', 'Snow covers your car. What must you clear before you drive?', ['Just the windshield and mirrors', 'The whole car, lights included', 'The windows, but not the roof', 'The front and back windows'], 1,
        'Make sure your entire vehicle is clear of snow and ice before driving: windows, headlights, turn signals and taillights.', 61, 'Make sure your ENTIRE vehicle is clear of snow and ice'),
      q('w9d3q2', 'You’re starting from a stop on an icy road. How do you keep the tires from spinning?', ['Wheels turned, firm on the gas', 'Wheels straight, firm on the gas', 'Wheels turned, gentle on the gas', 'Wheels straight, gentle on the gas'], 3,
        'When starting from a stop, keep the wheels straight ahead and accelerate gently to avoid spinning the tires.', 61, 'keep the wheels straight ahead and accelerate gently'),
      q('w9d3q3', 'On an icy road, when should you brake?', ['Only while going in a straight line', 'Only once you’re into the turn', 'Hard, right before the stop', 'Lightly, while you’re in the middle of a curve'], 0,
        'Begin slowing long before a stop or turn, and brake only when traveling in a straight line.', 61, 'Brake only when traveling in a straight line'),
      q('w9d3q4', 'Why do bridges often ice over before the rest of the road?', ['Snowplows don’t clear bridges', 'They get less sun than the road', 'Air flows above and below them', 'Salt doesn’t work on bridges'], 2,
        'Moisture on bridges and overpasses freezes quickly because air circulates both above and below the road surface.', 61, 'due to circulating air both above and below the road surface'),
      q('w9d3q5', 'You’re passing a snowplow. Why leave extra room beside it?', ['It may stop to unload its salt', 'Its blade may stick out past the truck', 'Its lights may blind you as you pass', 'Its tires throw rocks to the sides'], 1,
        'Allow plenty of room when passing: plow blades may stick out farther than the plow vehicle is wide.', 61, 'Plow blades may be sticking out further than the width of the plow vehicle'),
      q('w9d3q6', 'You’re stranded in the snow on the shoulder. Where is the safest place to be?', ['Walking to the nearest farmhouse', 'Standing outside beside your car', 'Flagging down cars on the roadside', 'Inside your car, seat belt on'], 3,
        'The safest place is inside your vehicle with your seat belt on. It shelters you and helps rescuers find you.', 61, 'The safest location is to remain inside your vehicle with your seat belt on')
    ]
  },
  {
    id: 'w9d4', title: 'Gravel roads and deer',
    key: [k('Loose gravel: slow down, avoid sudden turns, speed up and brake slowly, and leave more room.', 55, 'Slow down, avoid sudden turning, accelerate and brake slowly, and increase your following distance'),
      k('Uncontrolled intersections have no stop or yield signs: slow down and be ready to stop. Don’t count on dust clouds to warn you.', 55, 'slow down, and be prepared to stop for oncoming traffic'),
      k('Deer: watch at sunrise and sunset. If there’s no time to stop, don’t swerve.', 57, 'don’t swerve or veer')],
    videos: [{ yt: 'bBoOslis3lk', title: 'How to Drive Safer on Rough Gravel Roads', channel: 'Smart Drive Test', len: '8:06',
      iowa: 'Iowa’s manual says: on loose gravel, slow down, avoid sudden turning, accelerate and brake slowly, and increase your following distance.' },
      { yt: 'xJBfYBtqkZE', title: 'How to avoid hitting a deer', channel: 'IIHS', len: '1:01' },
      { yt: 'uMS1PClnAJQ', title: '8 Tips For Avoiding a Deer-Vehicle Collision', channel: 'National Deer Association', len: '3:09',
      iowa: 'Iowa’s manual says: if an animal is in the road and there isn’t time to stop, don’t swerve or veer. Deer travel in groups, so look for more.' }],
    questions: [
      q('w9d4q1', 'On a gravel road, your right wheels drift onto the loose shoulder. What will the shoulder tend to do?', ['Pull your car toward the ditch', 'Help your tires grip the road better', 'Make steering a little easier', 'Push your car back to the center'], 0,
        'Rural shoulders are usually soft; loose gravel there makes the car harder to control and pulls it toward the ditch.', 55, 'will pull your vehicle toward the ditch'),
      q('w9d4q2', 'You come to a gravel-road intersection with no stop or yield signs. What should you do?', ['Keep your speed if no dust shows', 'Honk and go through first', 'Slow down and be ready to stop', 'Speed up to clear it quickly'], 2,
        'At uncontrolled intersections, all drivers should use caution, slow down, and be prepared to stop for oncoming traffic.', 55, 'All drivers should use caution, slow down, and be prepared to stop for oncoming traffic'),
      q('w9d4q3', 'When should you be most on the lookout for deer?', ['Around noon', 'At sunrise and sunset', 'Around midnight', 'In the early afternoon'], 1,
        'Watch for animals while driving, especially at sunrise and sunset.', 57, 'especially at sunrise and sunset'),
      q('w9d4q4', 'A deer runs across the road ahead of you and into the ditch. What should you do next?', ['Speed up before it comes back', 'Keep your eyes on that one deer', 'Swerve wide past where it crossed', 'Watch for more deer nearby'], 3,
        'Deer travel in groups, so always look for more animals if you see one.', 57, 'Deer travel in groups, so always look for more animals if one is seen'),
      q('w9d4q5', 'Which months are the peak months for deer crashes in Iowa?', ['October, November and May', 'June, July and August', 'December, January and February', 'March, April and September'], 0,
        'October, November and May are the peak months for deer collisions, but they can happen any time of year.', 57, 'October, November and May are the peak months for deer collisions')
    ]
  },
  { id: 'w9d5', title: 'Unit 9 test', review: true, videos: [], questions: [] }
];
