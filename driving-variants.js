// Rewritten versions of test questions, used only by a Retake (driving-retake.js). Keyed by the original question's
// id; each entry is a list, one variant per retake (retake 1 uses the first, retake 2 the second, then it wraps).
// A variant is { q, choices, answer } and may add `sign`, `why`, `page`, `quote`: it asks about the SAME fact as the
// original (so the original's why, page and quote still support it) with small changes: a reworded stem, a different
// situation, different wrong choices. Anything it leaves out is inherited from the original. A question with no
// variant is retaken as it was, with the answer choices in a new order. Every variant's right answer must be the
// original's fact (tests/retake.test.mjs checks the shape; a blind reviewer checks each against the manual).
export const VARIANTS = {
  // ---- Form B (Progress test 1) ----
  tB01: [{ q: 'This yellow pennant-shaped sign warns you of:', choices: ['A no passing zone', 'A lane ends ahead', 'A sharp curve is coming', 'A school crossing is ahead'], answer: 0 }],
  tB02: [{ q: 'A white X-shaped sign like this marks:', choices: ['A railroad crossing', 'Where two highways cross', 'A road that is closed', 'The end of a no passing zone'], answer: 0 }],
  tB03: [{ q: 'You see a DIVIDED HIGHWAY ENDS sign. What should you watch for?', choices: ['Oncoming vehicles, as the center strip ends', 'A lane merging in on your right', 'Vehicles stopped at a toll plaza', 'A lower speed limit ahead'], answer: 0 }],
  tB04: [{ q: 'A HORSE-DRAWN VEHICLE sign means you should:', choices: ['Reduce your speed and pass slowly', 'Pass on the right to give it room', 'Honk before you pass it', 'Keep your speed; it will move over'], answer: 0 }],
  tB05: [{ q: 'Your left-turn arrow turns steady yellow while you are already in the intersection. What should you do?', choices: ['Complete the turn', 'Stop in the middle and wait', 'Back out of the intersection', 'Wait for the arrow to turn green again'], answer: 0 }],
  tB06: [{ q: 'What does a red X over a lane mean?', choices: ['Do not drive in that lane', 'Use caution in that lane', 'Only left turns are allowed in that lane', 'The lane ends soon, so merge'], answer: 0 }],
  tB07: [{ q: 'A car is pulling out of an alley onto a main road. Who must yield?', choices: ['The driver coming out of the alley', 'The driver already on the main road', 'The driver who signals first', 'The faster driver'], answer: 0 }],
  tB08: [{ q: 'A school bus has stopped ahead with its stop arm out. How far from the rear of the bus must you stop, at the closest?', choices: ['15 feet', '5 feet', '30 feet', '50 feet'], answer: 0 }],
  tB09: [{ q: 'You are following an emergency vehicle that has its lights and siren on. Stay at least:', choices: ['500 feet behind it', '200 feet behind it', '1,000 feet behind it', '50 feet behind it'], answer: 0 }],
  tB10: [{ q: 'The penalty for illegally passing a stopped school bus can include:', choices: ['A license suspension up to 180 days', 'Points on your record, but no suspension', 'A written warning for first offenders', 'A fine for repeat offenders only'], answer: 0 }],
  tB11: [{ q: 'A school bus on the other side of a road (two lanes plus a center turn lane) stops with its stop arm out. What must you do?', choices: ['Stop, since it has three lanes or fewer', 'Slow down but keep going', 'Keep going, as you are on the far side', 'Stop only if you can see children'], answer: 0 }],
  tB12: [{ q: 'Your stalled car is on railroad tracks and a train is coming. Once everyone is out, which way should you run?', choices: ['At an angle away from the tracks, toward the train', 'Down the tracks, staying ahead of the train and off the road', 'Straight across the tracks to the far side', 'Back to the car to wait'], answer: 0 }],
  tB13: [{ q: 'Traffic fines for violations in a work zone:', choices: ['May double', 'Stay the same as elsewhere', 'Are reduced for a first offense', 'Are waived for a warning'], answer: 0 }],
  tB14: [{ q: 'Where may you carry an open container of alcohol in a car?', choices: ['In the trunk', 'Under the front seat', 'In a cooler on the back seat', 'In the glove box'], answer: 0 }],
  tB15: [{ q: 'With no limit posted, what is the speed limit on an unsurfaced secondary road from sunset until sunrise?', choices: ['50 mph', '55 mph', '45 mph', '60 mph'], answer: 0 }],
  tB16: [{ q: 'Under normal conditions, what is the lowest speed you may drive on the interstate?', choices: ['40 mph', '45 mph', '35 mph', '50 mph'], answer: 0 }],
  tB17: [{ q: 'You may not pass another vehicle within what distance of an intersection?', choices: ['100 feet', '50 feet', '250 feet', '500 feet'], answer: 0 }],
  tB18: [{ q: 'To back your car to the right, you turn the steering wheel:', choices: ['To the right', 'To the left', 'Straight, then to the left', 'It does not matter'], answer: 0 }],
  tB19: [{ q: 'When you park beside a curb, your car must be within how far of it?', choices: ['18 inches, or closer', '2 feet, or closer to the curb', '30 inches, or closer', '3 feet, or closer'], answer: 0 }],
  tB20: [{ q: 'You may not park closer than how far from a fire hydrant?', choices: ['5 feet', '3 feet', '10 feet', '15 feet'], answer: 0 }],
  tB21: [{ q: 'The manual says that, as a rule, you should pass:', choices: ['One vehicle at a time', 'Two vehicles at a time on a straight road', 'Any number of slow vehicles in a row', 'A whole line of vehicles if no one is coming'], answer: 0 }],
  tB22: [{ q: 'Compared with dry pavement, stopping distances on ice and snow can be:', choices: ['Up to 10 times greater', 'Only a little, a few feet more', 'Up to 5 times greater', 'No different from dry pavement'], answer: 0 }],
  tB23: [{ q: 'Where should you never pass a snowplow?', choices: ['On the shoulder side', 'On the left, when the road is clear', 'On a downhill stretch', 'On a straight road'], answer: 0 }],
  tB24: [{ q: 'Where are a large truck’s no-zones?', choices: ['Around the front, back and sides', 'Directly behind the trailer and nowhere else', 'The right side only', 'The left side and rear only'], answer: 0 }],
  tB25: [{ q: 'A car is merging onto the interstate from the ramp as you drive in the right lane. You should:', choices: ['Move over, slow down, or speed up to let it in', 'Hold your speed and lane; the ramp car must wait', 'Brake hard and stop', 'Flash your lights and keep going'], answer: 0 }],
  // ---- Form C (Progress test 2) ----
  tC01: [{ q: 'A sign in this color gives you information about:', choices: ['Services for travelers', 'Distances to the next town', 'Road work ahead', 'Rules you must obey'], answer: 0 }],
  tC02: [{ q: 'This sign color directs you to:', choices: ['Parks and recreation areas', 'Fuel, food and lodging', 'Lane closures ahead', 'School crossings'], answer: 0 }],
  tC03: [{ q: 'What does a sign in this color tell you?', choices: ['A law you must follow', 'A hazard on the road ahead', 'Where a rest stop is', 'How far to the next exit'], answer: 0 }],
  tC04: [{ q: 'What does a sign in this color show?', choices: ['Where a place is or how far away it is', 'A warning of a hazard ahead', 'A rule you must obey', 'Where road work is'], answer: 0 }],
  tC05: [{ q: 'Traffic on both sides of a white line is:', choices: ['Moving in the same direction', 'Moving in opposite directions', 'Both turning left', 'Free to pass at any time'], answer: 0 }],
  tC06: [{ q: 'A flashing yellow arrow is showing for a left turn. What should you do?', choices: ['Yield to oncoming traffic, then turn with caution', 'Turn first; oncoming traffic will stop', 'Wait for the arrow to turn green', 'Stop, then turn right away'], answer: 0 }],
  tC07: [{ q: 'Two cars reach an all-way stop at the same moment. Which goes first?', choices: ['The car on your right side', 'The car on the left', 'The car going straight', 'The larger car'], answer: 0 }],
  tC08: [{ q: 'The stop arm on the school bus ahead is out. You may go again when:', choices: ['The arm is in and the bus moves again', 'All the children are safely on the sidewalk', 'One full minute has passed', 'The driver waves you on'], answer: 0 }],
  tC09: [{ q: 'A siren is wailing from an emergency vehicle on the far side of the median of a divided road. Must you stop?', choices: ['No, you do not have to stop', 'Pull over to the right and stop', 'Stop in your lane', 'Stop, but only if it is close'], answer: 0 }],
  tC10: [{ q: 'Breaking Iowa’s Move Over or Slow Down Law can cost you your license for up to:', choices: ['One year', '30 days', '180 days', 'Five years'], answer: 0 }],
  tC11: [{ q: 'The school bus ahead of you is flashing amber lights. What should you do?', choices: ['Do not pass, and get ready to stop', 'Pass on the left before it stops', 'Pass on the right', 'Speed up to get ahead of it'], answer: 0 }],
  tC12: [{ q: 'In a work zone you see a large flashing arrow panel. It usually means:', choices: ['A lane or the shoulder is closed', 'The work zone ends soon', 'The workers are taking a break', 'A long detour starts ahead'], answer: 0 }],
  tC13: [{ q: 'A railroad crossing has a crossbuck and a yield sign but no gates or lights. You should:', choices: ['Slow down and look for a train', 'Cross at normal speed if no train is in sight', 'Stop only if you hear a horn', 'Wait for a flagger to wave you across'], answer: 0 }],
  tC14: [{ q: 'A blood alcohol concentration of what level or higher is OWI (operating while intoxicated)?', choices: ['.08 or higher', '.05 or higher, for adults', '.10 or higher', '.04 or higher'], answer: 0 }],
  tC15: [{ q: 'With no limit posted, the speed limit on primary roads is:', choices: ['60 mph', '55 mph on country roads', '65 mph on divided roads', '70 mph'], answer: 0 }],
  tC16: [{ q: 'What following distance does the manual recommend at 40 mph?', choices: ['Four to five seconds', 'About two seconds, whatever the speed', 'One car length for each 10 mph', 'Eight seconds, in all weather'], answer: 0 }],
  tC17: [{ q: 'You may not park closer than how far from a stop sign?', choices: ['10 feet', '15 feet', '5 feet', '25 feet'], answer: 0 }],
  tC18: [{ q: 'What is the closest you may park to a railroad crossing?', choices: ['50 feet', '25 feet or more', '10 feet or more', '100 feet or more'], answer: 0 }],
  tC19: [{ q: 'You may not park within how many feet of a fire station entrance?', choices: ['20 feet', '10 feet', '35 feet at least', '50 feet'], answer: 0 }],
  tC20: [{ q: 'When should you use your signal to show you are slowing down?', choices: ['Before you begin to slow', 'Once you have slowed down', 'Only when a car is behind you', 'You do not need to signal'], answer: 0 }],
  tC21: [{ q: 'A tailgater is on your bumper. What is the best response?', choices: ['Move slightly right and signal early', 'Hit the brakes to warn them', 'Speed up to pull away', 'Turn on your hazard lights and keep going'], answer: 0 }],
  tC22: [{ q: 'What is the smallest depth of moving water the manual says can sweep a vehicle away?', choices: ['6 inches', 'About 1 foot', '2 feet or more', '3 feet'], answer: 0 }],
  tC23: [{ q: 'A crash must be reported to the police if property damage is more than:', choices: ['$1,500', '$500 or more', '$1,000 or more', '$2,500'], answer: 0 }],
  tC24: [{ q: 'Driving in heavy fog, you should turn on:', choices: ['Low beams or fog lights', 'High beams', 'Only your parking lights', 'Your hazard lights alone'], answer: 0 }],
  tC25: [{ q: 'Where is black ice most common?', choices: ['On bridges and overpasses', 'Near roads with many stop signs', 'On gravel roads', 'In tunnels'], answer: 0 }]
};
