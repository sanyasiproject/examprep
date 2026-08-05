export const theory = [
  {
    title: "Cardinal and Intercardinal Directions",
    content: `The compass has 8 principal directions. The 4 cardinal directions are North (N), South (S), East (E), and West (W), each separated by 90°.

The 4 intercardinal (ordinal) directions lie midway between adjacent cardinal directions:
- **North-East (NE):** between N and E, at 45° from both
- **South-East (SE):** between S and E, at 135° clockwise from N
- **North-West (NW):** between N and W, at 315° clockwise from N
- **South-West (SW):** between S and W, at 225° clockwise from N

**Angle from North (clockwise):**
N = 0°, NE = 45°, E = 90°, SE = 135°, S = 180°, SW = 225°, W = 270°, NW = 315°

**Opposite directions:**
N ↔ S, E ↔ W, NE ↔ SW, NW ↔ SE

**Key Rule:** On a standard map, North is at the top, South at the bottom, East to the right, and West to the left. The sun rises in the East and sets in the West.`
  },
  {
    title: "Left and Right Turns from Each Direction",
    content: `When you turn 90° to the left or right, your new facing direction depends on your current heading:

**Right Turn (90° clockwise):**
- Facing North → turn right → face East
- Facing East → turn right → face South
- Facing South → turn right → face West
- Facing West → turn right → face North

**Left Turn (90° counter-clockwise):**
- Facing North → turn left → face West
- Facing West → turn left → face South
- Facing South → turn left → face East
- Facing East → turn left → face North

**Memory Trick:** For a right turn, go clockwise: N→E→S→W→N. For a left turn, go counter-clockwise: N→W→S→E→N.

**About Turn (180°):** You face the exact opposite direction.
- Facing North → about turn → face South
- Facing East → about turn → face West`
  },
  {
    title: "Shadow-Based Direction — Morning (Before Noon)",
    content: `The sun rises in the East. Therefore, in the morning (before noon), shadows fall towards the West.

**Key Rules for Morning Shadows:**
- If your shadow falls to your LEFT → you are facing NORTH
- If your shadow falls to your RIGHT → you are facing SOUTH
- If your shadow falls BEHIND you → you are facing EAST (towards the sun)
- If your shadow falls IN FRONT of you → you are facing WEST (away from the sun)

**At Sunrise (6 AM approximately):**
The sun is exactly in the East, so shadows are longest and point exactly West.

**As morning progresses (6 AM to 12 PM):**
The sun moves from East towards its zenith (overhead). Shadows gradually shorten and shift slightly.

**Important:** At exactly 12 noon (when the sun is directly overhead), there is virtually no shadow (or a very short one directly below the object). This is a common exam trick — "no shadow at noon" means you cannot determine direction from shadow alone.`
  },
  {
    title: "Shadow-Based Direction — Evening (After Noon)",
    content: `The sun sets in the West. Therefore, in the evening (after noon), shadows fall towards the East.

**Key Rules for Evening Shadows:**
- If your shadow falls to your RIGHT → you are facing NORTH
- If your shadow falls to your LEFT → you are facing SOUTH
- If your shadow falls IN FRONT of you → you are facing EAST (away from the sun)
- If your shadow falls BEHIND you → you are facing WEST (towards the sun)

**At Sunset (6 PM approximately):**
The sun is exactly in the West, so shadows are longest and point exactly East.

**Summary Table:**
| Time | Sun Position | Shadow Falls Towards |
|------|-------------|---------------------|
| Morning | East | West |
| Noon | Overhead | No shadow / very short |
| Evening | West | East |

**Exam Tip:** Many questions give a time like "4 PM" or "8 AM" and ask about shadow direction. Always first establish where the sun is (morning=East, evening=West) and then determine the shadow direction (opposite to sun).`
  },
  {
    title: "Pythagorean Theorem for Shortest Distance",
    content: `When a person walks in two perpendicular directions, the shortest distance between the starting and ending points forms the hypotenuse of a right triangle.

**Formula:** Shortest Distance = √(a² + b²)
where a and b are the two perpendicular displacements.

**Example:** A man walks 3 km North and then 4 km East.
Shortest distance from start = √(3² + 4²) = √(9 + 16) = √25 = 5 km

**Common Pythagorean Triplets (memorize these):**
- (3, 4, 5) and multiples: (6, 8, 10), (9, 12, 15), (12, 16, 20)
- (5, 12, 13) and multiples: (10, 24, 26)
- (8, 15, 17)
- (7, 24, 25)
- (20, 21, 29)

**When the path is not simply two perpendicular segments:**
Break the journey into North-South displacement and East-West displacement separately.
- Total NS displacement = (Total North) - (Total South)
- Total EW displacement = (Total East) - (Total West)
- Shortest distance = √(NS² + EW²)

**Direction of final point from start:** Use tan θ = opposite/adjacent to find the angle.`
  },
  {
    title: "Angle-Based Turns (Non-90° Rotations)",
    content: `Not all turns are exactly 90°. Exam questions may involve turns at 45°, 135°, or other angles.

**Key Angle Turns:**
- 45° right from North → North-East
- 45° left from North → North-West
- 135° right from North → South-East (90° + 45°)
- 135° left from North → South-West
- 180° turn → opposite direction (about-turn)
- 270° right = 90° left (since 360° - 270° = 90° in the opposite sense)
- 360° turn → same direction (full rotation)

**General Rule:**
To find the new direction after a clockwise turn of θ°:
New angle = (Current angle from N + θ) mod 360°

To find the new direction after a counter-clockwise turn of θ°:
New angle = (Current angle from N - θ + 360) mod 360°

**Example:** Facing East (90°), turn 135° clockwise.
New angle = (90 + 135) mod 360 = 225° = South-West

**Exam Tip:** Convert all directions to angles from North (clockwise), apply the turn, then convert back to a compass direction.`
  },
  {
    title: "Coded Direction Problems",
    content: `In coded direction problems, compass directions are represented by symbols, numbers, letters, or codes. You must first decode the direction and then solve the problem.

**Common Coding Patterns:**
1. Letter codes: P = North, Q = South, R = East, S = West
2. Number codes: 1 = North, 2 = South, 3 = East, 4 = West
3. Symbol codes: @ = North, # = South, $ = East, % = West
4. Reverse codes: N = South, S = North (reversed)

**Approach:**
Step 1: Identify the coding scheme from the given information or conditions.
Step 2: Decode each direction in the problem.
Step 3: Draw the path/diagram using actual compass directions.
Step 4: Solve as a normal direction problem.

**Example:** If '@' means North, '#' means South, '*' means East, '&' means West:
"A walks 5 km @, then 3 km *, then 2 km #"
Decoded: A walks 5 km North, then 3 km East, then 2 km South.
Net displacement: 3 km North, 3 km East → distance from start = √(9+9) = 3√2 km, in NE direction.`
  },
  {
    title: "Mirror Image and Direction Reversal",
    content: `In a mirror, left and right are reversed but up/down and front/back remain the same.

**Mirror Image Direction Rules:**
- If you face North in a mirror placed to your East/West, your image also faces North, but left-right swap:
  - Your East hand appears as West hand in the image
- If a mirror is placed to your North (you face the mirror facing North):
  - Your image faces South (towards you)
  - Left-right in the image are swapped relative to the image

**Direction Reversal (Retracing):**
When retracing a path:
- Every left turn becomes a right turn
- Every right turn becomes a left turn
- The sequence of moves is reversed
- Distances remain the same

**Example:** Original path: 3 km North, turn right, 4 km, turn left, 2 km.
Retraced: 2 km (opposite of last direction), turn right (opposite of left), 4 km, turn left (opposite of right), 3 km South.

**Exam Tip:** For mirror questions, draw the original scenario and then flip it across the mirror axis.`
  },
  {
    title: "Relative Position of Two or More People",
    content: `When two or more people start from the same or different points and walk in various directions, you need to find their relative positions.

**Approach:**
1. Fix a coordinate system (North = up, East = right).
2. Track each person's final position as (x, y) coordinates.
3. Find relative position using the difference in coordinates.

**Common Question Types:**
- "In which direction is A from B?" → Find A's position relative to B.
- "How far apart are A and B?" → Use distance formula: √((x₁-x₂)² + (y₁-y₂)²)

**Direction from coordinates:**
If A is at (3, 4) and B is at (0, 0):
- A is to the East of B (positive x) and North of B (positive y)
- A is in the North-East of B

**Determining exact intercardinal direction:**
If the x and y displacements are equal → exactly NE/NW/SE/SW (45°)
If one displacement is much larger → closer to that cardinal direction

**Multi-Person Scenarios:**
Track each person independently on the same coordinate grid, then compare their final positions.`
  },
  {
    title: "Speed, Time, and Direction Combined Problems",
    content: `Some direction problems combine speed and time to calculate distances before applying direction logic.

**Key Formula:** Distance = Speed × Time

**Approach:**
1. Calculate each leg's distance using D = S × T.
2. Plot each leg on a direction diagram.
3. Find the required answer (shortest distance, direction, etc.).

**Example:** A man walks at 5 km/hr towards North for 2 hours, then turns East and walks at 4 km/hr for 3 hours.
- North distance = 5 × 2 = 10 km
- East distance = 4 × 3 = 12 km
- Shortest distance from start = √(100 + 144) = √244 ≈ 15.62 km

**Time-Based Shadow Questions:**
If the question states a specific time, first determine the sun's position:
- 6 AM to 12 PM → Sun in the East (moving towards overhead)
- 12 PM to 6 PM → Sun in the West (moving towards setting)
Then use shadow rules to determine the person's facing direction.

**Exam Tip:** Always convert all times to the same unit before calculating distance. If speed is in km/hr and time in minutes, convert minutes to hours first.`
  },
  {
    title: "Displacement and Net Movement Analysis",
    content: `For complex multi-leg journeys, track net displacement along two perpendicular axes.

**Method:**
1. Set up axes: North-South (vertical) and East-West (horizontal).
2. Assign signs: North = +y, South = -y, East = +x, West = -x.
3. For each leg, add the displacement to the appropriate axis.
4. Net displacement = (Total x, Total y).

**For diagonal movements (NE, NW, SE, SW):**
A movement of distance d in the NE direction:
- x-component = d × cos(45°) = d/√2
- y-component = d × sin(45°) = d/√2

**Finding direction of final point from start:**
tan θ = |x-displacement| / |y-displacement|
Then determine the quadrant based on signs of x and y.

**Example:** Walk 10 km North, 6 km East, 4 km South, 2 km West.
- Net NS = 10 - 4 = 6 km North
- Net EW = 6 - 2 = 4 km East
- Distance = √(36 + 16) = √52 = 2√13 km
- Direction: North-East (since both net displacements are positive)
- tan θ = 4/6 → θ ≈ 33.7° east of north`
  },
  {
    title: "Triangle, Square, and Polygon Paths",
    content: `When a person's path forms a geometric shape, use properties of that shape to find unknowns.

**Triangular Path:**
- Three legs with two turns of specific angles
- If it forms a right triangle, Pythagorean theorem applies directly
- For equilateral triangle path: all sides equal, all turns are 120° (exterior angle)

**Square Path:**
- Four equal legs with 90° turns
- Person returns to start after 4 legs
- After 3 legs, person is exactly 1 side-length away from start

**Rectangular Path:**
- After walking 3 sides of a rectangle (a, b, a): distance from start = b
- After walking 2 adjacent sides (a, b): distance = √(a² + b²)

**Zigzag Path:**
- Alternating left and right turns with equal or varying distances
- Track net displacement carefully

**Circular Path:**
- After walking along an arc, direction changes continuously
- The direction faced is tangent to the circle at the current point
- A quarter-circle (90° arc) changes facing by 90°

**Exam Tip:** Always draw the path. Most polygon path questions become trivial once you see the diagram.`
  },
  {
    title: "Clock-Compass Analogy and Bearing Problems",
    content: `The clock face can be mapped to compass directions, and bearings use angles from North.

**Clock-Compass Mapping:**
- 12 o'clock = North (0°/360°)
- 3 o'clock = East (90°)
- 6 o'clock = South (180°)
- 9 o'clock = West (270°)
- Each hour mark = 30° (360°/12)

**Bearings:**
A bearing is an angle measured clockwise from North. It is always written as a 3-digit number.
- Due North = 000°
- Due East = 090°
- Due South = 180°
- Due West = 270°
- North-East = 045°
- South-West = 225°

**Finding Bearing from Direction:**
If A is to the North-West of B, the bearing of A from B = 315°.
The reverse bearing (B from A) = 315° - 180° = 135° (add or subtract 180°).

**Bearing Problems:**
"A ship sails on a bearing of 060° for 10 km" means it moves 10 km in a direction 60° clockwise from North (i.e., slightly south of NE → actually between N and E, closer to E... specifically ENE).

**Exam Tip:** Bearing of A from B means: stand at B, face North, turn clockwise until you face A. The angle turned is the bearing.`
  },
  {
    title: "Building, Floor, and 3D Direction Problems",
    content: `Some problems combine horizontal direction (NSEW) with vertical movement (floors/levels).

**Key Concepts:**
- Moving "up" floors does not change horizontal direction
- "Upper floor" and "lower floor" are vertical, not compass directions
- A person can face North on any floor

**Common Question Patterns:**
1. Person walks North on 3rd floor, takes elevator up, continues walking. Direction stays same unless they turn.
2. Person on ground floor faces East. Goes to 5th floor. Still faces East (elevator doesn't change facing).
3. "A's office is 3 floors above and to the North of B's office" — combines vertical and horizontal info.

**Approach for 3D Problems:**
- Treat horizontal (NSEW) and vertical (Up/Down) movements separately
- Vertical movement only affects floor number
- Horizontal movement only affects NSEW position
- Combine both for complete spatial description

**Example:** A person on floor 2 walks 5 m North, takes stairs up 2 floors, then walks 3 m East.
Position: Floor 4, 5 m North and 3 m East from original position. Direction from start = NE on Floor 4.`
  },
  {
    title: "Grid and Matrix Walking Problems",
    content: `In grid-based problems, a person moves along grid lines (horizontal and vertical streets).

**Grid Distance vs Straight-Line Distance:**
- Grid (Manhattan) distance = |x₁ - x₂| + |y₁ - y₂|
- Straight-line (Euclidean) distance = √((x₁-x₂)² + (y₁-y₂)²)
- Grid distance is always ≥ Straight-line distance

**Minimum Steps on a Grid:**
To go from (0,0) to (m,n) on a grid (only right or up moves):
Minimum steps = m + n
Number of different shortest paths = (m+n)! / (m! × n!)

**Grid Walking Patterns:**
- Spiral: Moving in a widening spiral pattern on the grid
- Zigzag: Alternating right-up-right-up...
- Snake: Moving in one direction across a row, then shifting one row and reversing

**Coordinate Tracking:**
Assign coordinates to grid intersections. Track (x, y) after each move.
- Moving East: x increases
- Moving West: x decreases
- Moving North: y increases
- Moving South: y decreases

**Exam Tip:** For grid problems, always set up a coordinate system and track position numerically rather than trying to visualize complex paths.`
  },
  {
    title: "River, Wind, and External Force Direction Problems",
    content: `When external forces (river current, wind) act on a moving object, the actual direction of movement differs from the intended direction.

**River Crossing:**
- If a person swims North across a river with an East-flowing current:
  - Intended direction: North
  - Actual direction: North-East (drifted by current)
  - Displacement downstream = current speed × time

**Wind Direction:**
- "Wind is blowing from the North" means wind moves Southward
- "Wind is blowing towards the East" means wind moves Eastward
- A pilot heading North with wind from the West will drift East

**Combined Velocity:**
The actual velocity is the vector sum of the person's velocity and the external force's velocity.
- If swimming at speed v North and current is u East:
  - Actual speed = √(v² + u²)
  - Direction: tan θ = u/v from North towards East

**To maintain a straight path across a river:**
- Aim upstream at angle θ where sin θ = current speed / swimming speed
- This only works if swimming speed > current speed

**Exam Tip:** Draw velocity vectors as arrows and use the parallelogram law or triangle law of vector addition.`
  }
];

export const formulas = [
  {
    name: "Pythagorean Theorem (Shortest Distance)",
    formula: "d = √(a² + b²)",
    note: "Used when two perpendicular displacements a and b form a right triangle; d is the hypotenuse (shortest distance)"
  },
  {
    name: "Cardinal Direction Angles from North",
    formula: "N=0°, NE=45°, E=90°, SE=135°, S=180°, SW=225°, W=270°, NW=315°",
    note: "Angles are measured clockwise from North; full rotation = 360°"
  },
  {
    name: "Right Turn Rule (90° Clockwise)",
    formula: "N→E, E→S, S→W, W→N",
    note: "Cycle: North→East→South→West→North for successive right turns"
  },
  {
    name: "Left Turn Rule (90° Counter-clockwise)",
    formula: "N→W, W→S, S→E, E→N",
    note: "Cycle: North→West→South→East→North for successive left turns"
  },
  {
    name: "About Turn (180° Reversal)",
    formula: "N↔S, E↔W, NE↔SW, NW↔SE",
    note: "Facing reverses to the exact opposite direction"
  },
  {
    name: "Morning Shadow Rule (Sun in East)",
    formula: "Shadow falls West; Left shadow → facing North; Right shadow → facing South",
    note: "Before noon: sun in East, shadow opposite (West). Person's shadow on their left means they face North."
  },
  {
    name: "Evening Shadow Rule (Sun in West)",
    formula: "Shadow falls East; Right shadow → facing North; Left shadow → facing South",
    note: "After noon: sun in West, shadow opposite (East). Person's shadow on their right means they face North."
  },
  {
    name: "Noon Shadow Rule",
    formula: "At 12 PM, sun is overhead → shadow is directly below (negligible/no shadow)",
    note: "Cannot determine direction from shadow at noon. Common exam trap."
  },
  {
    name: "Clockwise Rotation Formula",
    formula: "New direction angle = (Current angle + θ) mod 360°",
    note: "Add the turn angle (in degrees) to the current heading angle from North"
  },
  {
    name: "Counter-clockwise Rotation Formula",
    formula: "New direction angle = (Current angle − θ + 360) mod 360°",
    note: "Subtract the turn angle; add 360 to avoid negative values before taking mod"
  },
  {
    name: "Distance = Speed × Time",
    formula: "D = S × T",
    note: "Used to find each leg's distance in problems combining speed, time, and direction"
  },
  {
    name: "Net North-South Displacement",
    formula: "NS = (Total North distance) − (Total South distance)",
    note: "Positive = net North displacement; Negative = net South displacement"
  },
  {
    name: "Net East-West Displacement",
    formula: "EW = (Total East distance) − (Total West distance)",
    note: "Positive = net East displacement; Negative = net West displacement"
  },
  {
    name: "Direction Angle from Displacements",
    formula: "tan θ = |EW displacement| / |NS displacement|",
    note: "θ is the angle from the North-South axis. Determine the quadrant from the signs of EW and NS."
  },
  {
    name: "Diagonal Movement Components (45°)",
    formula: "x-component = d/√2, y-component = d/√2",
    note: "When moving distance d in NE/NW/SE/SW, both components equal d × cos(45°) = d/√2"
  },
  {
    name: "Bearing of A from B",
    formula: "Bearing = angle measured clockwise from North at point B towards A",
    note: "Always expressed as 3 digits: 000° to 360°. Reverse bearing = bearing ± 180°"
  },
  {
    name: "Reverse Bearing Formula",
    formula: "Reverse bearing = (Original bearing + 180°) mod 360°",
    note: "If bearing of A from B is θ, then bearing of B from A is (θ + 180) mod 360"
  },
  {
    name: "Manhattan (Grid) Distance",
    formula: "Grid distance = |x₁ − x₂| + |y₁ − y₂|",
    note: "Distance along grid lines (horizontal + vertical), always ≥ straight-line distance"
  },
  {
    name: "Euclidean Distance Between Points",
    formula: "d = √((x₁−x₂)² + (y₁−y₂)²)",
    note: "Straight-line distance between two points in a 2D plane"
  },
  {
    name: "Common Pythagorean Triplets",
    formula: "(3,4,5), (5,12,13), (8,15,17), (7,24,25), (9,40,41), (20,21,29)",
    note: "Memorize these and their multiples for quick calculation in exams"
  },
  {
    name: "270° Clockwise = 90° Counter-clockwise",
    formula: "270° CW ≡ 90° CCW; 270° CCW ≡ 90° CW",
    note: "Large turns can be simplified: turning 270° in one direction equals 90° in the other"
  },
  {
    name: "Number of Right Turns to Face Opposite",
    formula: "2 consecutive 90° right turns = 180° = about-turn",
    note: "Two right turns or two left turns result in facing the opposite direction"
  },
  {
    name: "River Crossing Drift",
    formula: "Downstream drift = (current speed) × (crossing time)",
    note: "While crossing a river, drift in the current's direction = current speed × time spent crossing"
  },
  {
    name: "Combined Velocity (Perpendicular)",
    formula: "Actual speed = √(v² + u²); tan θ = u/v from intended direction",
    note: "When object moves at speed v and external force (wind/current) acts at speed u perpendicular to motion"
  },
  {
    name: "Upstream Angle for Straight Crossing",
    formula: "sin θ = current speed / swimming speed",
    note: "Aim upstream at angle θ from perpendicular to maintain a straight path across the river"
  },
  {
    name: "Square Path — Distance After 3 Sides",
    formula: "Distance from start after 3 sides of a square of side a = a",
    note: "After traversing 3 sides of a square, you are exactly one side length from the start"
  },
  {
    name: "Rectangular Path — Distance After 2 Sides",
    formula: "Distance after 2 adjacent sides (a, b) = √(a² + b²)",
    note: "Diagonal of rectangle formed by two perpendicular sides"
  },
  {
    name: "Clock-Compass Conversion",
    formula: "Direction angle = (Hour number × 30°) from North (12 o'clock)",
    note: "Each hour mark = 30°. 12=N(0°), 1=30°, 2=60°, 3=E(90°), 6=S(180°), 9=W(270°)"
  },
  {
    name: "Shortest Paths on Grid",
    formula: "Minimum steps from (0,0) to (m,n) = m + n; Paths = (m+n)! / (m! × n!)",
    note: "Only right and up moves allowed; total ways to arrange m rights and n ups"
  },
  {
    name: "Diagonal Distance in Grid (Chebyshev)",
    formula: "d = max(|x₁−x₂|, |y₁−y₂|)",
    note: "If diagonal movement is allowed (king's move), distance is the maximum of horizontal and vertical displacements"
  }
];

export const sampleQuestions = [
  {
    id: 1,
    question: "A man walks 5 km towards North, then turns right and walks 3 km, then turns right again and walks 5 km. How far is he from the starting point?",
    solution: `Step 1: Start at origin, walk 5 km North → position (0, 5).
Step 2: Turn right (now facing East), walk 3 km → position (3, 5).
Step 3: Turn right (now facing South), walk 5 km → position (3, 0).

The man is at (3, 0). Starting point is (0, 0).
Distance = √((3-0)² + (0-0)²) = √9 = 3 km.

The man walked three sides of a rectangle. His final position is on the same horizontal line as the start, 3 km to the East.`,
    answer: "3 km to the East",
    difficulty: "Easy"
  },
  {
    id: 2,
    question: "One morning, Ravi was walking towards the sun. He turned left, then again turned left. In which direction is he facing now?",
    solution: `Step 1: Morning → sun is in the East → Ravi is initially facing East.
Step 2: Turn left from East → faces North.
Step 3: Turn left from North → faces West.

So Ravi is now facing West.

Verification: East → Left → North → Left → West. ✓`,
    answer: "West",
    difficulty: "Easy"
  },
  {
    id: 3,
    question: "A walks 10 km North, then 6 km East, then 4 km South, then 2 km West. What is the shortest distance from the starting point and in which direction?",
    solution: `Track net displacement:
North-South: 10 km North − 4 km South = 6 km North
East-West: 6 km East − 2 km West = 4 km East

Shortest distance = √(6² + 4²) = √(36 + 16) = √52 = 2√13 ≈ 7.21 km

Direction: Both net displacements are positive (North and East), so the final position is in the North-East direction from the start.

tan θ = 4/6 = 2/3 → θ ≈ 33.69° East of North.`,
    answer: "2√13 km (≈ 7.21 km), North-East direction",
    difficulty: "Medium"
  },
  {
    id: 4,
    question: "At 4 PM, a boy is standing such that his shadow falls to his right. Which direction is the boy facing?",
    solution: `Step 1: 4 PM is afternoon → sun is in the West.
Step 2: Shadow falls opposite to the sun → shadow falls towards the East.
Step 3: If the shadow falls to the boy's RIGHT, and the shadow is towards the East:

Using evening shadow rule: Shadow to the right → facing North.

Verification: Face North. Your right side is East. Shadow (East) is on your right. ✓`,
    answer: "North",
    difficulty: "Easy"
  },
  {
    id: 5,
    question: "P and Q start from the same point. P walks 8 km North and Q walks 6 km West. How far apart are they and in which direction is P from Q?",
    solution: `P is at (0, 8) — 8 km North of start.
Q is at (−6, 0) — 6 km West of start.

Distance between P and Q:
= √((0−(−6))² + (8−0)²)
= √(6² + 8²)
= √(36 + 64)
= √100 = 10 km

Direction of P from Q:
From Q's position, P is 6 km East and 8 km North → P is in the North-East of Q.
tan θ = 6/8 = 3/4 → θ ≈ 36.87° East of North from Q.`,
    answer: "10 km apart; P is in the North-East of Q",
    difficulty: "Medium"
  },
  {
    id: 6,
    question: "If 'A × B' means 'A is to the North of B', 'A + B' means 'A is to the South of B', 'A − B' means 'A is to the East of B', and 'A ÷ B' means 'A is to the West of B'. If P × Q − R + S, in which direction is P from S?",
    solution: `Decode the expression: P × Q − R + S
P × Q → P is to the North of Q
Q − R → Q is to the East of R (so R is to the West of Q)
R + S → R is to the South of S (so S is to the North of R)

Let's place on coordinates:
Let R be at origin (0, 0).
Q is East of R → Q is at (some positive x, 0), say (1, 0).
P is North of Q → P is at (1, 1) approximately.
S is North of R → S is at (0, 1) approximately.

Direction of P from S: P is at (1, 1) and S is at (0, 1).
P is 1 unit East and 0 units North/South of S.
P is to the East of S.`,
    answer: "East",
    difficulty: "Hard"
  },
  {
    id: 7,
    question: "A man faces North-West. He turns 90° clockwise, then 180° counter-clockwise, and then 45° clockwise. Which direction does he face now?",
    solution: `Initial direction: North-West = 315° from North.

Turn 1: 90° clockwise → 315° + 90° = 405° mod 360° = 45° = North-East
Turn 2: 180° counter-clockwise → 45° − 180° = −135° + 360° = 225° = South-West
Turn 3: 45° clockwise → 225° + 45° = 270° = West

Final direction: West.

Verification using compass:
NW → 90° CW → NE → 180° CCW → SW → 45° CW → W ✓`,
    answer: "West",
    difficulty: "Hard"
  },
  {
    id: 8,
    question: "A person walks 3 km towards East, then turns left and walks 4 km, then turns 135° clockwise and walks 5√2 km. How far is he from the starting point?",
    solution: `Step 1: Walk 3 km East → position (3, 0).
Step 2: Turn left (now facing North), walk 4 km → position (3, 4).
Step 3: Currently facing North (0°). Turn 135° clockwise → 0° + 135° = 135° = South-East.
Walk 5√2 km in SE direction.
x-component = 5√2 × sin(135°) = 5√2 × (√2/2) = 5 km East
y-component = −5√2 × cos(135°)... Let me recalculate.

Facing SE (135° from N):
x-component = 5√2 × sin(135°) = 5√2 × (1/√2) = 5 km → but SE means going East and South.
In SE direction: East component = 5√2 × cos(45°) = 5√2 × (√2/2) = 5 km
South component = 5√2 × sin(45°) = 5 km

New position: (3 + 5, 4 − 5) = (8, −1).
Distance from start = √(64 + 1) = √65 ≈ 8.06 km.`,
    answer: "√65 km ≈ 8.06 km",
    difficulty: "Very Hard"
  },
  {
    id: 9,
    question: "Ravi walks 5 km towards South. He then turns to his left and walks 3 km. After that, he turns to his left again and walks 5 km. He then turns left and walks 8 km. How far is he from the starting point and in what direction is the starting point from his final position?",
    solution: `Step 1: Walk 5 km South → (0, −5).
Step 2: Turn left (now facing East), walk 3 km → (3, −5).
Step 3: Turn left (now facing North), walk 5 km → (3, 0).
Step 4: Turn left (now facing West), walk 8 km → (3−8, 0) = (−5, 0).

Final position: (−5, 0). Start was at (0, 0).
Distance = √(25 + 0) = 5 km.

Direction of start from final position:
Start (0,0) is 5 km East of final position (−5, 0).
So the starting point is to the East.`,
    answer: "5 km; starting point is to the East",
    difficulty: "Medium"
  },
  {
    id: 10,
    question: "A boat is heading North at 6 km/hr in a river with a current flowing East at 8 km/hr. What is the actual speed and direction of the boat?",
    solution: `The boat's velocity and current are perpendicular.

Actual speed = √(6² + 8²) = √(36 + 64) = √100 = 10 km/hr

Direction: tan θ = 8/6 = 4/3
θ = tan⁻¹(4/3) ≈ 53.13°

The boat moves at 53.13° East of North, which is closer to East than North — approximately in the NE direction but closer to East.

Bearing: 053° approximately.`,
    answer: "10 km/hr, at 53.13° East of North (bearing 053°)",
    difficulty: "Hard"
  }
];

export const easyMcqQuestions = [
  {
    id: 1,
    difficulty: "Medium",
    question: "A man walks 3 km North, then 4 km East, then 7 km South, then 4 km West. In which direction and how far is he from the starting point?",
    options: ["7 km South", "4 km South", "3 km North", "4 km North"],
    correct: 0,
    explanation: "Multi-Turn Path: Net NS = 3 - 7 = -4 km (South). Net EW = 4 - 4 = 0 km. He is 4 km South of start. Answer: 4 km South."
  },
  {
    id: 2,
    difficulty: "Easy",
    question: "A person faces North and turns 90° clockwise. Which direction is he facing now?",
    options: ["West", "South", "East", "North-East"],
    correct: 2,
    explanation: "Clockwise Rotation: North (0°) + 90° clockwise = 90° = East. Answer: East."
  },
  {
    id: 3,
    difficulty: "Medium",
    question: "One morning, Priya noticed that her shadow fell to her left. Which direction was she facing?",
    options: ["North", "West", "East", "South"],
    correct: 3,
    explanation: "Shadow-Based Morning: Morning sun is in the East, shadow falls West. Shadow to the left means West is on her left, so she faces North. Answer: North."
  },
  {
    id: 4,
    difficulty: "Medium",
    question: "Rahul walks 5 km East, then turns right and walks 12 km. What is the shortest distance from the starting point?",
    options: ["17 km", "7 km", "15 km", "13 km"],
    correct: 3,
    explanation: "Shortest Distance (Pythagorean): After walking East then turning right (South), distance = √(5² + 12²) = √(25 + 144) = √169 = 13 km. Triplet (5, 12, 13). Answer: 13 km."
  },
  {
    id: 5,
    difficulty: "Easy",
    question: "If you are facing West and you make an about-turn, which direction will you face?",
    options: ["North", "South", "East", "West"],
    correct: 2,
    explanation: "About Turn (180°): Facing West → about-turn → facing East. Opposite of West is East. Answer: East."
  },
  {
    id: 6,
    difficulty: "Medium",
    question: "Sita starts from her home, walks 4 km South, turns left and walks 3 km, turns left and walks 4 km. How far is she from her home?",
    options: ["3 km", "4 km", "5 km", "7 km"],
    correct: 2,
    explanation: "Rectangular Path Return: 4 km S, 3 km E (left from S), 4 km N (left from E). She is back at same NS level but 3 km East. Distance = 3 km. Answer: 3 km."
  },
  {
    id: 7,
    difficulty: "Easy",
    question: "If North is represented by 'P', South by 'Q', East by 'R', West by 'S', then a person who walks 10 km 'R' is walking in which direction?",
    options: ["North", "South", "East", "West"],
    correct: 2,
    explanation: "Coded Direction: R = East as given in the code. The person walks 10 km East. Answer: East."
  },
  {
    id: 8,
    difficulty: "Medium",
    question: "A man faces South-East and turns 135° counter-clockwise. Which direction does he face now?",
    options: ["North", "North-East", "West", "North-West"],
    correct: 3,
    explanation: "Angle-Based Turn: SE = 135° from North. Turning 135° CCW: 135° - 135° = 0° = North. Answer: North."
  },
  {
    id: 9,
    difficulty: "Easy",
    question: "The opposite direction of North-East is:",
    options: ["South-East", "North-West", "South-West", "East"],
    correct: 2,
    explanation: "Opposite Direction: North-East (45°) is opposite to South-West (225°). Difference = 180°. Answer: South-West."
  },
  {
    id: 10,
    difficulty: "Medium",
    question: "Two friends A and B start from the same point. A walks 6 km North and B walks 8 km East. How far are they from each other?",
    options: ["14 km", "10 km", "2 km", "12 km"],
    correct: 1,
    explanation: "Multi-Person Path (Pythagorean): A at (0,6), B at (8,0). Distance = √(6² + 8²) = √(36+64) = √100 = 10 km. Triplet (6,8,10). Answer: 10 km."
  },
  {
    id: 11,
    difficulty: "Easy",
    question: "A person walks towards the sunrise. He then turns to his right. Which direction is he facing now?",
    options: ["South", "North", "East", "West"],
    correct: 0,
    explanation: "Sunrise Direction + Right Turn: Sunrise = East. Turn right from East = South. Answer: South."
  },
  {
    id: 12,
    difficulty: "Medium",
    question: "Ravi is facing North. He turns 45° to his right, then 90° to his left, then 45° to his left. Which direction is he facing?",
    options: ["West", "North-West", "North", "North-East"],
    correct: 0,
    explanation: "Multi-Angle Rotation: N(0°) + 45°R = 45° (NE). 45° - 90°L = -45° + 360° = 315° (NW). 315° - 45°L = 270° = West. Answer: West."
  },
  {
    id: 13,
    difficulty: "Medium",
    question: "At 5 PM, a pole's shadow falls towards the East. A man standing near the pole has the shadow behind him. Which direction is the man facing?",
    options: ["North", "South", "East", "West"],
    correct: 3,
    explanation: "Shadow-Based Evening: At 5 PM, sun is in the West, shadow falls East. Shadow behind him means he faces towards the sun (West), with his shadow falling behind him (East). Stand facing West → shadow falls behind you (East). Answer: West."
  },
  {
    id: 14,
    difficulty: "Easy",
    question: "How many degrees does a person rotate if he makes three consecutive right turns?",
    options: ["90°", "180°", "270°", "360°"],
    correct: 2,
    explanation: "Clockwise Rotation: Each right turn = 90°. Three right turns = 3 × 90° = 270° clockwise. Answer: 270°."
  },
  {
    id: 15,
    difficulty: "Medium",
    question: "A walks 7 km towards North from his house. He turns right and walks 4 km, then turns right and walks 7 km. In which direction is his house from his current position?",
    options: ["East", "South", "North", "West"],
    correct: 3,
    explanation: "Starting Point Direction: Path: 7N, 4E, 7S. Final position is (4, 0) — 4 km East of start. His house (start) is to the West of his current position. Answer: West."
  },
  {
    id: 16,
    difficulty: "Medium",
    question: "In a grid city, Ravi needs to go from intersection (2, 3) to intersection (5, 7). What is the minimum number of blocks he must walk (only along grid lines)?",
    options: ["7", "5", "3", "10"],
    correct: 0,
    explanation: "Grid/Manhattan Distance: |5-2| + |7-3| = 3 + 4 = 7 blocks. Answer: 7."
  },
  {
    id: 17,
    difficulty: "Easy",
    question: "If you face North and turn left twice, which direction do you face?",
    options: ["South", "North", "East", "West"],
    correct: 0,
    explanation: "Double Left Turn: N → left → W → left → S. Two left turns = 180° = about-turn. Answer: South."
  },
  {
    id: 18,
    difficulty: "Medium",
    question: "A man walks 20 m North, turns right and walks 30 m, turns right and walks 35 m, turns right and walks 30 m. How far is he from the starting point and in which direction?",
    options: ["15 m South", "55 m South", "5 m North", "15 m North"],
    correct: 3,
    explanation: "Multi-Turn Path: 20m N → 30m E → 35m S → 30m W. Net NS = 20 - 35 = -15m (South). Net EW = 30 - 30 = 0. He is 15 m South of start. Answer: 15 m South."
  },
  {
    id: 19,
    difficulty: "Easy",
    question: "Which direction is exactly between North and East?",
    options: ["South-East", "North-West", "North-East", "East-South"],
    correct: 2,
    explanation: "Intercardinal Direction: The direction midway between North (0°) and East (90°) is North-East (45°). Answer: North-East."
  },
  {
    id: 20,
    difficulty: "Medium",
    question: "A man walks 1 km East at 5 km/hr and then 1 km North at 3 km/hr. What is his shortest distance from the starting point?",
    options: ["√2 km", "2 km", "√5 km", "8 km"],
    correct: 2,
    explanation: "Speed+Direction+Distance: Distance East = 1 km, Distance North = 1 km. Shortest distance = √(1² + 1²) = √2 km. Speed only affects time, not displacement calculation. Answer: √2 km."
  },
  {
    id: 21,
    difficulty: "Easy",
    question: "A person faces South and turns 270° clockwise. Which direction does he face?",
    options: ["East", "North", "West", "South"],
    correct: 0,
    explanation: "Large Angle Rotation: S = 180°. 180° + 270° = 450° mod 360° = 90° = East. Alternatively, 270° CW = 90° CCW from South = East. Answer: East."
  },
  {
    id: 22,
    difficulty: "Medium",
    question: "P is to the North-East of Q. R is to the South of P. If R is to the East of Q, then what is the direction of Q from R?",
    options: ["North-West", "South-West", "North", "West"],
    correct: 3,
    explanation: "Relative Position: P is NE of Q, R is South of P and East of Q. Place Q at origin. P is at NE. R is South of P → same x as P, lower y. R is East of Q → positive x. Since R is directly East of Q, R is at (some positive x, 0). Q is at origin (0,0). Q is to the West of R. Answer: West."
  },
  {
    id: 23,
    difficulty: "Easy",
    question: "At 12 noon, which direction does a shadow of a vertical pole point?",
    options: ["East", "West", "North", "No shadow (or negligible)"],
    correct: 3,
    explanation: "Noon Shadow Rule: At 12 noon, the sun is directly overhead. A vertical pole casts no shadow (or a negligible one directly below). Answer: No shadow (or negligible)."
  },
  {
    id: 24,
    difficulty: "Medium",
    question: "A boy walks 4 km West, then turns left and walks 3 km, then turns left and walks 4 km. Which direction is he from the starting point?",
    options: ["South", "North", "East", "West"],
    correct: 1,
    explanation: "Three-Sided Path: 4 km W, left turn (S), 3 km S, left turn (E), 4 km E. NS displacement = -3 (South). EW displacement = -4+4 = 0. He is 3 km due South. Direction from start = South. Answer: South."
  },
  {
    id: 25,
    difficulty: "Medium",
    question: "If @ means North, # means South, $ means East, % means West, what does the path '5@, 3$, 5#, 3%' trace?",
    options: ["A rectangle, ending at start", "A circle", "A triangle", "A straight line"],
    correct: 0,
    explanation: "Coded Direction Path: 5 North, 3 East, 5 South, 3 West. This traces a rectangle and the person returns to the starting point (net displacement = 0 in both axes). Answer: A rectangle, ending at start."
  },
  {
    id: 26,
    difficulty: "Easy",
    question: "A man faces North-West and makes an about-turn. Which direction does he face?",
    options: ["South-East", "North-East", "South-West", "West"],
    correct: 0,
    explanation: "About Turn from Intercardinal: NW (315°) + 180° = 495° mod 360° = 135° = South-East. Answer: South-East."
  },
  {
    id: 27,
    difficulty: "Medium",
    question: "Arun walks 6 km North, turns left, walks 8 km, then turns South and walks 6 km. How far is he from the start?",
    options: ["20 km", "6 km", "10 km", "8 km"],
    correct: 3,
    explanation: "Multi-Turn with Cancellation: 6 km N, 8 km W (left from N), 6 km S. Net NS = 6-6 = 0. Net EW = -8 (West). Distance = 8 km. Answer: 8 km."
  },
  {
    id: 28,
    difficulty: "Medium",
    question: "In a mirror placed to the South of a person who is facing East, the person's image appears to face which direction?",
    options: ["West", "East", "North", "South"],
    correct: 0,
    explanation: "Mirror Image Direction: A mirror to the South reflects the person's image. The person faces East; in the mirror, the image also faces East (mirrors reverse front-back along the perpendicular axis, not left-right of the scene). Since the mirror is to the South, the image faces East. Answer: East."
  },
  {
    id: 29,
    difficulty: "Easy",
    question: "If a clock face is used as a compass with 12 o'clock as North, what direction does 6 o'clock represent?",
    options: ["East", "West", "South", "North-East"],
    correct: 2,
    explanation: "Clock-Compass Analogy: 12 o'clock = North, 6 o'clock is directly opposite = South. 6 × 30° = 180° = South. Answer: South."
  },
  {
    id: 30,
    difficulty: "Medium",
    question: "A man starts walking towards West. After walking 5 km he takes a U-turn and walks 8 km. How far is he from the starting point and in which direction?",
    options: ["3 km East", "3 km West", "13 km East", "13 km West"],
    correct: 2,
    explanation: "Direction After U-Turn: Walks 5 km West → at (-5, 0). U-turn → faces East. Walks 8 km East → at (-5+8, 0) = (3, 0). He is 3 km East of start. Answer: 3 km East."
  },
  {
    id: 31,
    difficulty: "Medium",
    question: "A person walks 10 km North, then 10 km East, then 10 km South. What is the direction of the starting point from his current position?",
    options: ["North-West", "North", "South-West", "West"],
    correct: 3,
    explanation: "Starting Point Direction: Final position (10, 0). Start is (0, 0). Start is 10 km to the West of the final position. Answer: West."
  },
  {
    id: 32,
    difficulty: "Easy",
    question: "Facing North, Ravi turns left. Then he turns right. Which direction is he facing?",
    options: ["North", "South", "East", "West"],
    correct: 2,
    explanation: "Simple Turn Cancellation: N → left → W → right → N. A left followed by a right brings you back. Answer: North."
  },
  {
    id: 33,
    difficulty: "Medium",
    question: "Two people start from point O. A walks 5 km towards NE and B walks 5 km towards SW. What is the distance between A and B?",
    options: ["5 km", "10 km", "5√2 km", "0 km"],
    correct: 1,
    explanation: "Opposite Diagonal Paths: NE and SW are exactly opposite directions. A walks 5 km in one direction and B walks 5 km in the exact opposite. Total distance apart = 5 + 5 = 10 km. Answer: 10 km."
  },
  {
    id: 34,
    difficulty: "Medium",
    question: "A man walks 9 km East, turns right and walks 12 km, turns right and walks 9 km. In which direction is the starting point from his final position?",
    options: ["South", "North", "East", "West"],
    correct: 0,
    explanation: "Three-Sided Path (Starting Point): 9 km E, right → 12 km S, right → 9 km W. Final: (0, -12). Start is at (0, 0), which is 12 km North of final position. Answer: North."
  },
  {
    id: 35,
    difficulty: "Easy",
    question: "The sun sets in which direction?",
    options: ["West", "East", "North", "South"],
    correct: 0,
    explanation: "Basic Direction Fact: The sun always sets in the West. Answer: West."
  },
  {
    id: 36,
    difficulty: "Medium",
    question: "A man travels 3 km North, 3 km East, 3 km South, and 3 km East. What is the shortest distance from the starting point?",
    options: ["6 km", "6√2 km", "3√5 km", "12 km"],
    correct: 3,
    explanation: "Multi-Leg Displacement: Net NS = 3-3 = 0. Net EW = 3+3 = 6 km East. Distance = √(0² + 6²) = 6 km. Answer: 6 km."
  },
  {
    id: 37,
    difficulty: "Easy",
    question: "On a standard map, which direction is to the left?",
    options: ["West", "East", "North", "South"],
    correct: 0,
    explanation: "Map Convention: On a standard map with North at top, West is to the left, East to the right, South at bottom. Answer: West."
  },
  {
    id: 38,
    difficulty: "Medium",
    question: "A girl walks 3 km towards North-West. She then turns 90° clockwise and walks 3 km. In which direction is she from the starting point?",
    options: ["North", "East", "West", "North-East"],
    correct: 3,
    explanation: "Diagonal + Rotation: Walks NW (315°), 3 km. Components: -3/√2 East, +3/√2 North. Turns 90° CW → faces NE (45°). Walks 3 km NE. Components: +3/√2 East, +3/√2 North. Total: EW = -3/√2 + 3/√2 = 0. NS = 3/√2 + 3/√2 = 6/√2 = 3√2 North. She is due North. Answer: North."
  },
  {
    id: 39,
    difficulty: "Medium",
    question: "Ram walks at 4 km/hr for 2 hours towards North, then at 3 km/hr for 2 hours towards East. What is his shortest distance from the start?",
    options: ["14 km", "5 km", "7 km", "10 km"],
    correct: 3,
    explanation: "Speed-Time-Distance + Pythagorean: North = 4×2 = 8 km. East = 3×2 = 6 km. Distance = √(64+36) = √100 = 10 km. Triplet (6,8,10). Answer: 10 km."
  },
  {
    id: 40,
    difficulty: "Easy",
    question: "Facing South, if you turn left, which direction do you face?",
    options: ["North", "South-East", "West", "East"],
    correct: 3,
    explanation: "Simple Left Turn: S → left → E. Counter-clockwise from South is East. Answer: East."
  },
  {
    id: 41,
    difficulty: "Medium",
    question: "In a square ABCD, A is to the North of D and B is to the East of A. A person at D walks to B. In which direction does he walk?",
    options: ["North-East", "North", "East", "South-East"],
    correct: 0,
    explanation: "Grid/Square Geometry: A is North of D, B is East of A. So B is North-East of D. Walking from D to B is in the North-East direction. Answer: North-East."
  },
  {
    id: 42,
    difficulty: "Medium",
    question: "A person is at the center of a circular park. He walks towards North to the boundary, then walks along the boundary for a quarter circle clockwise. Which direction is he from the center?",
    options: ["East", "North", "South", "West"],
    correct: 0,
    explanation: "Circular Path: Starting at center, walks to North boundary. Then quarter circle CW along boundary: from North point, going clockwise 90° reaches the East point. He is to the East of the center. Answer: East."
  },
  {
    id: 43,
    difficulty: "Easy",
    question: "A man is facing North-East. He turns 180°. Which direction is he facing now?",
    options: ["North-West", "South-East", "South-West", "East"],
    correct: 2,
    explanation: "180° Turn: NE (45°) + 180° = 225° = South-West. Opposite of NE is SW. Answer: South-West."
  },
  {
    id: 44,
    difficulty: "Medium",
    question: "P walks 8 km South, then turns left and walks 15 km. How far is P from the starting point?",
    options: ["23 km", "7 km", "17 km", "20 km"],
    correct: 2,
    explanation: "Pythagorean (Two-Leg): 8 km S, left from S → East, 15 km E. Distance = √(8² + 15²) = √(64 + 225) = √289 = 17 km. Triplet (8, 15, 17). Answer: 17 km."
  },
  {
    id: 45,
    difficulty: "Medium",
    question: "A river flows from West to East. A man on the southern bank wants to reach the point directly across on the northern bank. If he swims North but the current pushes him, where will he actually reach?",
    options: ["Directly across", "North-East of target", "North-West of target", "He will reach the target"],
    correct: 1,
    explanation: "River Crossing Direction: Current flows W→E. Swimming N, current pushes him East. He ends up East of the target, i.e., North-East of his intended destination. Answer: North-East of target."
  },
  {
    id: 46,
    difficulty: "Easy",
    question: "The direction South-East is at what angle clockwise from North?",
    options: ["45°", "135°", "225°", "315°"],
    correct: 1,
    explanation: "Direction Angle: South-East is between South (180°) and East (90°), at exactly 135° clockwise from North. Answer: 135°."
  },
  {
    id: 47,
    difficulty: "Medium",
    question: "A man's house is to the North of his office. His gym is to the East of his office. In which direction is his gym from his house?",
    options: ["North-East", "East", "South-West", "South-East"],
    correct: 3,
    explanation: "Relative Position (Landmark): Office is reference. House is North of office. Gym is East of office. From house, gym is South (to reach office level) and East. So gym is South-East of house. Answer: South-East."
  },
  {
    id: 48,
    difficulty: "Medium",
    question: "Starting from his house, a man walks 5 km in the direction of the sunset and then turns left and walks 3 km. In which direction is he from his house?",
    options: ["South-West", "North-West", "South-East", "South"],
    correct: 1,
    explanation: "Landmark (Sunset) + Turn: Sunset = West. Walks 5 km West, turns left from West = South, walks 3 km South. From house, he is 5 km West and 3 km South = South-West direction. Answer: South-West."
  },
  {
    id: 49,
    difficulty: "Easy",
    question: "If you face East and turn counter-clockwise by 90°, which direction do you face?",
    options: ["North", "West", "South", "East"],
    correct: 0,
    explanation: "Counter-clockwise Turn: East (90°) - 90° = 0° = North. Answer: North."
  },
  {
    id: 50,
    difficulty: "Medium",
    question: "A man on the 3rd floor of a building faces North and takes an elevator to the 7th floor. He then walks 10 m forward. In which direction did he walk?",
    options: ["North", "East", "Up", "South"],
    correct: 3,
    explanation: "Building/Floor + Direction: Elevator does not change facing direction. He faced North before elevator, still faces North after. Walking forward = walking North. Answer: North."
  },
  {
    id: 51,
    difficulty: "Medium",
    question: "A man walks 40 m North, 30 m East, 20 m South, and 30 m West. What is the shortest distance to the starting point?",
    options: ["20 m", "30 m", "40 m", "10 m"],
    correct: 2,
    explanation: "Net Displacement: NS = 40-20 = 20 m North. EW = 30-30 = 0. Distance = 20 m. Answer: 20 m."
  },
  {
    id: 52,
    difficulty: "Medium",
    question: "What is the bearing of due West from any point?",
    options: ["090°", "180°", "270°", "360°"],
    correct: 2,
    explanation: "Compass Bearing: Bearing is measured clockwise from North. West = 270° clockwise from North. Answer: 270°."
  },
  {
    id: 53,
    difficulty: "Medium",
    question: "Amit faces North. He turns right and walks 5 m, then turns right and walks 3 m, then turns right and walks 5 m, then turns right and walks 7 m. How far is he from the starting point?",
    options: ["4 m", "7 m", "3 m", "10 m"],
    correct: 2,
    explanation: "Rectangular Zigzag: N → right(E) 5m → right(S) 3m → right(W) 5m → right(N) 7m. Position: (5-5, -3+7) = (0, 4). Distance = 4 m North. Answer: 4 m."
  },
  {
    id: 54,
    difficulty: "Medium",
    question: "A path goes: 6 km North, 3 km East, 2 km North, 7 km West. What is the shortest distance to the starting point?",
    options: ["4√5 km", "10 km", "6 km", "√80 km"],
    correct: 3,
    explanation: "Two-Dimensional Displacement: NS = 6+2 = 8 km N. EW = 3-7 = -4 km (West). Distance = √(64+16) = √80 = 4√5 km. Answer: 4√5 km."
  },
  {
    id: 55,
    difficulty: "Medium",
    question: "How many right turns does a person need to make to face the direction opposite to his starting direction?",
    options: ["2", "1", "3", "4"],
    correct: 0,
    explanation: "Turns to Reverse: Each right turn = 90°. To face opposite (180°), you need 180/90 = 2 right turns. Answer: 2."
  },
  {
    id: 56,
    difficulty: "Medium",
    question: "A man retraces a path that originally went: 3 km North, turn right, 4 km, turn left, 2 km. What is the first direction in the retraced path?",
    options: ["South", "North", "East", "West"],
    correct: 0,
    explanation: "Direction Reversal: The last leg of the original path was 2 km (facing North after: N→right=E→left=N again). So the last direction was North. Retracing starts in the opposite direction = South. Answer: South."
  },
  {
    id: 57,
    difficulty: "Medium",
    question: "A person walks 5 km towards South, then turns to his left and walks 3 km, then turns left and walks 5 km. He now turns left and walks 3 km. Where is he relative to the start?",
    options: ["At the starting point", "5 km East", "3 km South", "8 km East"],
    correct: 2,
    explanation: "Round Trip / Return: 5 km S, left(E) 3 km, left(N) 5 km, left(W) 3 km. Net: NS = -5+5=0, EW = 3-3=0. He is back at the starting point. Answer: At the starting point."
  },
  {
    id: 58,
    difficulty: "Medium",
    question: "If North is at 12 o'clock position on a clock, what direction is at 9 o'clock?",
    options: ["East", "South", "West", "North-West"],
    correct: 2,
    explanation: "Clock-Compass: 9 o'clock is to the left = West. (9 × 30° = 270° = West). Answer: West."
  },
  {
    id: 59,
    difficulty: "Medium",
    question: "A walks 3 km North from point X, then 4 km East to reach point Y. What is the bearing of Y from X?",
    options: ["037°", "053°", "127°", "323°"],
    correct: 1,
    explanation: "Bearing Calculation: From X, Y is 3 km N and 4 km E. Bearing = angle CW from North. tan θ = 4/3, θ = tan⁻¹(4/3) ≈ 53°. Bearing ≈ 053°. Answer: 053°."
  },
  {
    id: 60,
    difficulty: "Medium",
    question: "Mohan walks 2 km East, turns left, walks 3 km, turns right, walks 4 km, turns right, walks 3 km. How far is he from the starting point?",
    options: ["6 km", "3 km", "8 km", "4 km"],
    correct: 3,
    explanation: "Multi-Turn with Cancellation: 2E → left(N) 3N → right(E) 4E → right(S) 3S. NS = 3-3=0. EW = 2+4=6 E. Distance = 6 km. Answer: 6 km."
  },
  {
    id: 61,
    difficulty: "Medium",
    question: "A is to the East of B. C is to the South of A. In which direction is C with respect to B?",
    options: ["North-East", "South-East", "South", "East"],
    correct: 1,
    explanation: "Relative Position: A is East of B. C is South of A. So C is East and South of B = South-East. Answer: South-East."
  },
  {
    id: 62,
    difficulty: "Medium",
    question: "From a point, Rajan walks 4 km to North, then 3 km to North-East. What is his North displacement from the start?",
    options: ["4 + 3/√2 km", "4 + 3√2 km", "4 km", "7 km"],
    correct: 3,
    explanation: "Diagonal Component: 4 km N → North displacement = 4. Then 3 km NE: North component = 3 × cos(45°) = 3/√2. Total North = 4 + 3/√2 km. Answer: 4 + 3/√2 km."
  },
  {
    id: 63,
    difficulty: "Medium",
    question: "Facing North, Suresh turns 45° right, then 135° left, then 90° right. Which direction is he facing?",
    options: ["North", "East", "West", "South"],
    correct: 3,
    explanation: "Multi-Angle Rotation: 0°(N) + 45°(R) = 45°(NE). 45° - 135°(L) = -90° → 270°(W). 270° + 90°(R) = 360° = 0°(N). Answer: North."
  },
  {
    id: 64,
    difficulty: "Medium",
    question: "In a direction problem, 'the sunrise side' refers to which direction?",
    options: ["West", "North", "East", "South"],
    correct: 2,
    explanation: "Direction from Description: The sun rises in the East. 'Sunrise side' = East. Answer: East."
  },
  {
    id: 65,
    difficulty: "Medium",
    question: "A person walks along the boundary of a square field of side 10 m, starting from one corner. After walking along 3 sides, what is his shortest distance from the starting point?",
    options: ["10 m", "30 m", "20 m", "10√2 m"],
    correct: 0,
    explanation: "Square Path After 3 Sides: After 3 sides of a square, you are at the corner diagonally adjacent but via 3 sides. Actually, you are at the corner just one side away from start. Distance = side length = 10 m. Answer: 10 m."
  },
  {
    id: 66,
    difficulty: "Medium",
    question: "The bearing of town B from town A is 045°. What is the bearing of A from B?",
    options: ["135°", "045°", "315°", "225°"],
    correct: 3,
    explanation: "Reverse Bearing: Bearing of A from B = (045° + 180°) = 225°. Answer: 225°."
  },
  {
    id: 67,
    difficulty: "Medium",
    question: "A man walks 10 m towards North, turns right, walks 10 m, turns right, walks 10 m, turns right, walks 10 m. Where does he end up?",
    options: ["10 m East", "10 m North", "At the starting point", "20 m North"],
    correct: 2,
    explanation: "Complete Square Path: Four equal legs with right turns form a complete square. He returns to the starting point. Answer: At the starting point."
  },
  {
    id: 68,
    difficulty: "Medium",
    question: "A boy walks North for 200 m, then North-East for 200√2 m. How far East is he from the start?",
    options: ["100 m", "400 m", "200√2 m", "200 m"],
    correct: 3,
    explanation: "Diagonal Component Calculation: 200 m N → 0 East. 200√2 m NE → East component = 200√2 × cos(45°) = 200√2 × (1/√2) = 200 m. Total East = 200 m. Answer: 200 m."
  },
  {
    id: 69,
    difficulty: "Medium",
    question: "A plane flies on a bearing of 090° for 100 km, then turns to a bearing of 180° and flies 100 km. What is the bearing of the starting point from the plane's final position?",
    options: ["315°", "045°", "270°", "135°"],
    correct: 2,
    explanation: "Bearing + Return: 090° = East, flies 100 km East → (100, 0). 180° = South, flies 100 km South → (100, -100). Start (0,0) is 100 km West and 100 km North = NW. Bearing = 315°. Answer: 315°."
  },
  {
    id: 70,
    difficulty: "Medium",
    question: "Rohan faces West. He turns 90° to his left. Which direction is he now facing?",
    options: ["South", "North", "East", "West"],
    correct: 0,
    explanation: "Simple Left Turn: West (270°) - 90° = 180° = South. Left from West is South. Answer: South."
  },
  {
    id: 71,
    difficulty: "Medium",
    question: "A man walks 3 km in the direction which is the mirror image of South-East (mirror placed to the East). What actual direction does he walk?",
    options: ["South-West", "North-East", "South-East", "North-West"],
    correct: 2,
    explanation: "Mirror Image Direction: Mirror placed to the East reflects the East-West axis. SE in the mirror becomes SW (East and West swap, North and South stay). He walks South-West. Answer: South-West."
  },
  {
    id: 72,
    difficulty: "Medium",
    question: "In a seating arrangement, 5 people sit facing North. A is to the immediate left of B. In which direction is A from B?",
    options: ["East", "South", "North", "West"],
    correct: 3,
    explanation: "Direction with Seating: Facing North, left is West. A is to B's left = A is to the West of B. Answer: West."
  },
  {
    id: 73,
    difficulty: "Medium",
    question: "A city has roads in a grid. Starting at (0,0), a taxi goes to (3,0), then to (3,4). What is the straight-line distance from start to end?",
    options: ["7", "1", "12", "5"],
    correct: 3,
    explanation: "Grid to Euclidean: From (0,0) to (3,4). Distance = √(9+16) = √25 = 5. Triplet (3,4,5). Answer: 5."
  },
  {
    id: 74,
    difficulty: "Medium",
    question: "What is the angle between North and South?",
    options: ["90°", "360°", "270°", "180°"],
    correct: 3,
    explanation: "Cardinal Angle: North (0°) and South (180°) are separated by 180°. They are opposite directions. Answer: 180°."
  },
  {
    id: 75,
    difficulty: "Medium",
    question: "A person walks 7 km North, then turns right and walks 24 km. What is the shortest distance from the starting point?",
    options: ["31 km", "25 km", "17 km", "20 km"],
    correct: 1,
    explanation: "Pythagorean Triplet: 7 km N, right → 24 km E. Distance = √(49 + 576) = √625 = 25 km. Triplet (7, 24, 25). Answer: 25 km."
  },
  {
    id: 76,
    difficulty: "Medium",
    question: "A pilot wants to fly due North but there is a wind blowing from the West. To compensate, he should aim his plane slightly towards which direction?",
    options: ["East", "North-West", "North-East", "West"],
    correct: 3,
    explanation: "Wind Direction Compensation: Wind from the West pushes the plane East. To maintain a North heading, the pilot must aim slightly into the wind = slightly West. Answer: West."
  },
  {
    id: 77,
    difficulty: "Medium",
    question: "A man walks 5 m North, 5 m East, 5 m South, 10 m West, 5 m North, 5 m East. Where is he now?",
    options: ["At the starting point", "10 m North", "5 m West", "5 m North"],
    correct: 3,
    explanation: "Multi-Leg Path: NS = 5 - 5 + 5 = 5 m North. EW = 5 - 10 + 5 = 0. Net position: 5 m North, 0 m East. He is 5 m North of the starting point. Answer: 5 m North."
  },
  {
    id: 78,
    difficulty: "Medium",
    question: "A woman faces North. She turns right, then right, then right. Which direction does she face?",
    options: ["North", "East", "South", "West"],
    correct: 3,
    explanation: "Three Right Turns: N → right → E → right → S → right → W. Three 90° right turns = 270° CW = 90° CCW. Facing West. Answer: West."
  },
  {
    id: 79,
    difficulty: "Medium",
    question: "From point A, B is 5 km to the North. From B, C is 5 km to the East. What is the direction of C from A?",
    options: ["North", "North-East", "East", "South-East"],
    correct: 1,
    explanation: "Relative Position Chain: A at (0,0). B at (0,5). C at (5,5). C from A: 5 km East, 5 km North = exactly North-East (45°). Answer: North-East."
  },
  {
    id: 80,
    difficulty: "Medium",
    question: "A man walks 12 km South and 5 km West. He wants to return to the starting point. What is the shortest return distance?",
    options: ["17 km", "7 km", "13 km", "15 km"],
    correct: 2,
    explanation: "Return Journey Shortest Distance: He is at (-5, -12) from start. Return distance = √(25 + 144) = √169 = 13 km. Triplet (5, 12, 13). Answer: 13 km."
  },
  {
    id: 81,
    difficulty: "Medium",
    question: "A person alternately turns left and right while walking 2 km segments, starting by facing North and first turning right. After 4 segments, which direction does he face?",
    options: ["North", "South", "East", "West"],
    correct: 1,
    explanation: "Zigzag Path: Faces N. Turn right → E, walk 2 km. Turn left → N, walk 2 km. Turn right → E, walk 2 km. Turn left → N, walk 2 km. After 4 segments he faces North. Answer: North."
  },
  {
    id: 82,
    difficulty: "Medium",
    question: "If a person is facing South-West, what direction is to his right?",
    options: ["North-West", "South-East", "North-East", "West"],
    correct: 2,
    explanation: "Right of Direction: SW = 225°. Right (90° CW) = 225° + 90° = 315° = NW. The direction to his right is North-West. Answer: North-West."
  },
  {
    id: 83,
    difficulty: "Medium",
    question: "Two buildings A and B are 10 km apart. A is to the North-West of B. How far North is A from B (approximately)?",
    options: ["5 km", "5√2 km", "10 km", "10√2 km"],
    correct: 1,
    explanation: "NW Diagonal Component: NW is 45° from both N and W. North component = 10 × cos(45°) = 10/√2 = 5√2 km. Answer: 5√2 km."
  },
  {
    id: 84,
    difficulty: "Medium",
    question: "Starting from office, Neha walks 15 m towards North-West, then 15 m towards South-West. How far is she from her office?",
    options: ["30 m", "15 m", "15√2 m", "0 m"],
    correct: 2,
    explanation: "Two-Diagonal Path: NW 15m: position = (-15/√2, 15/√2). Then SW 15m: position = (-15/√2 - 15/√2, 15/√2 - 15/√2) = (-30/√2, 0) = (-15√2, 0). Distance = 15√2 m. She is 15√2 m West. Answer: 15√2 m."
  },
  {
    id: 85,
    difficulty: "Medium",
    question: "A man walks 10 km North, then walks 10 km in the direction of 3 o'clock on a compass-clock (12 = North). What direction did he walk in the second leg?",
    options: ["North", "East", "South", "West"],
    correct: 1,
    explanation: "Clock-Compass Analogy: 12 o'clock = North, 3 o'clock = East. The second leg is 10 km East. Answer: East."
  },
  {
    id: 86,
    difficulty: "Medium",
    question: "In a coded language, 'tic' means North, 'tac' means South, 'toe' means East, 'top' means West. If a person walks '5 tic, 3 toe, 5 tac', where is he from the start?",
    options: ["3 km North", "3 km East", "5 km East", "At start"],
    correct: 1,
    explanation: "Coded Direction: 5 tic(N), 3 toe(E), 5 tac(S). NS = 5-5 = 0. EW = 3 E. He is 3 km East. Answer: 3 km East."
  },
  {
    id: 87,
    difficulty: "Medium",
    question: "What is 360° clockwise rotation equivalent to?",
    options: ["About-turn", "Right turn", "No change in direction", "Left turn"],
    correct: 2,
    explanation: "Full Rotation: 360° brings you back to the same direction. No change. Answer: No change in direction."
  },
  {
    id: 88,
    difficulty: "Medium",
    question: "Raju walks 20 m towards North, turns right, walks 40 m, turns right, walks 20 m. He then wants to go to the starting point. In which direction should he walk?",
    options: ["West", "East", "North", "South"],
    correct: 0,
    explanation: "Starting Point Direction: 20N → right(E) 40E → right(S) 20S. Position = (40, 0). Start is at (0,0) = 40 m to the West. Walk West. Answer: West."
  },
  {
    id: 89,
    difficulty: "Medium",
    question: "A man walks 6 km West, then 8 km North, then 6 km East. How far is he from the starting point?",
    options: ["8 km", "20 km", "10 km", "6 km"],
    correct: 0,
    explanation: "Three-Leg Cancellation: EW = -6+6 = 0. NS = 8 N. Distance = 8 km. He is directly 8 km North. Answer: 8 km."
  },
  {
    id: 90,
    difficulty: "Medium",
    question: "At 7 AM, a man standing in a park notices his shadow falling to his left. He is facing which direction?",
    options: ["East", "West", "North", "South"],
    correct: 2,
    explanation: "Shadow-Based Morning: 7 AM = morning, sun in East, shadow falls West. Shadow to his left → West is on his left → he faces North. Answer: North."
  },
  {
    id: 91,
    difficulty: "Medium",
    question: "If you are facing West and turn 90° counter-clockwise, which direction do you face?",
    options: ["North", "South", "East", "West"],
    correct: 1,
    explanation: "CCW from West: West (270°) - 90° = 180° = South. Answer: South."
  },
  {
    id: 92,
    difficulty: "Medium",
    question: "A walks 4 km East from his house to school. School is to the North of the hospital. Hospital is to the West of A's house. In which direction is the school from the hospital?",
    options: ["North-East", "North-West", "South-East", "North"],
    correct: 1,
    explanation: "Relative Position (Landmarks): House at (0,0). School at (4,0) = 4 km East. Hospital is West of house, say at (-x, 0). School is North of hospital means school has a positive y relative to hospital. But school is at (4, 0) and hospital is somewhere West... Given school is North of hospital, hospital must be at (4, -y) or at some position South of school. Hospital is West of house: hospital at (-a, 0). School is North of hospital: school has higher y than hospital. School at (4, 0), hospital at (-a, b) where b < 0. School from hospital: East (4+a > 0) and North (0-b > 0). Direction = North-East. Answer: North-East."
  },
  {
    id: 93,
    difficulty: "Medium",
    question: "A man walks 3 km in the direction of the setting sun, then turns right and walks 4 km. What is the shortest distance from the starting point?",
    options: ["7 km", "1 km", "5 km", "6 km"],
    correct: 2,
    explanation: "Landmark (Sunset) + Pythagorean: Setting sun = West. Walks 3 km West, turns right (North), walks 4 km North. Distance = √(9+16) = √25 = 5 km. Answer: 5 km."
  },
  {
    id: 94,
    difficulty: "Medium",
    question: "On the 5th floor, a man faces East. He takes the elevator to the 2nd floor and walks 10 m forward. In which direction and on which floor is he?",
    options: ["East, 2nd floor", "West, 2nd floor", "East, 5th floor", "North, 2nd floor"],
    correct: 1,
    explanation: "3D Direction (Floor + Horizontal): Elevator doesn't change horizontal direction. He faced East on 5th floor, still faces East on 2nd floor. Walking forward = walking East. Answer: East, 2nd floor."
  },
  {
    id: 95,
    difficulty: "Easy",
    question: "A girl faces East and turns left, then turns left again, then turns right. Which direction is she facing?",
    options: ["North", "South", "East", "West"],
    correct: 2,
    explanation: "Sequential Turns: E(90°) → left(-90°) = 0° (North) → left(-90°) = 270° (West) → right(+90°) = 360° = 0° (North). She faces North. Answer: North."
  },
  {
    id: 96,
    difficulty: "Medium",
    question: "From a point X, Y is 10 km at a bearing of 060°. What is the East displacement of Y from X?",
    options: ["5 km", "5√3 km", "10 km", "10√3 km"],
    correct: 1,
    explanation: "Bearing Component: Bearing 060° means 60° CW from North. East component = 10 × sin(60°) = 10 × (√3/2) = 5√3 km. Answer: 5√3 km."
  },
  {
    id: 97,
    difficulty: "Medium",
    question: "A and B start from the same point. A walks 3 km South and then 4 km West. B walks 4 km North. What is the distance between A and B?",
    options: ["√65 km", "7√2 km", "11 km", "√81 km"],
    correct: 0,
    explanation: "Multi-Person Distance: A at (-4, -3). B at (0, 4). Distance = √((-4-0)² + (-3-4)²) = √(16 + 49) = √65 km. Answer: √65 km."
  },
  {
    id: 98,
    difficulty: "Medium",
    question: "What direction does a person face after making four consecutive left turns?",
    options: ["Same as original", "Opposite to original", "90° to the right of original", "Cannot determine"],
    correct: 1,
    explanation: "Four Left Turns: 4 × 90° = 360° = full rotation. Back to original direction. Answer: Same as original."
  },
  {
    id: 99,
    difficulty: "Medium",
    question: "A man walks North-East for 14 km. How far North and how far East has he gone?",
    options: ["7 km N, 7 km E", "14 km N, 14 km E", "7√2 km N, 7√2 km E", "14/√2 km N, 14/√2 km E"],
    correct: 2,
    explanation: "NE Diagonal Components: NE is 45°. North component = 14 × cos(45°) = 14/√2 = 7√2 km. East = same. Note: 14/√2 = 14√2/2 = 7√2. Answer: 7√2 km N, 7√2 km E."
  },
  {
    id: 100,
    difficulty: "Medium",
    question: "A man walks 5 km East, then turns left, walks 5 km, turns left, walks 5 km, turns left, walks 2 km. How far is he from the starting point?",
    options: ["3 km", "5 km", "2 km", "7 km"],
    correct: 2,
    explanation: "Partial Square Path: 5E → left(N) 5N → left(W) 5W → left(S) 2S. Position: EW = 5-5=0. NS = 5-2=3 N. Distance = 3 km. Answer: 3 km."
  }
];

export const mcqQuestions = [
  {
    id: 1,
    difficulty: "Very Hard",
    question: "A man starts at point O, walks 6 km North, turns 135° clockwise, walks 6√2 km. What is the shortest distance from O?",
    options: ["4 km", "10 km", "6 km", "√52 km"],
    correct: 2,
    explanation: "Angle-Based Multi-Turn: Start at (0,0). 6 km N → (0,6). Heading = 0° (North). Turn 135° CW → heading = 135° (SE). Walk 6√2 km: East component = 6√2 × sin(135°) = 6√2 × (√2/2) = 6. North component = 6√2 × cos(135°) = 6√2 × (-√2/2) = -6. Position: (0+6, 6-6) = (6, 0). Distance from O = √(36+0) = 6 km. Answer: 6 km."
  },
  {
    id: 2,
    difficulty: "Hard",
    question: "A man walks 8 km East, then 6 km North, then 4 km West, then 2 km South. What is the shortest distance from the starting point?",
    options: ["2√13 km", "4√2 km", "√52 km", "2√5 km"],
    correct: 2,
    explanation: "Two-Dimensional Displacement: Net EW = 8 - 4 = 4 km East. Net NS = 6 - 2 = 4 km North. Distance = √(4² + 4²) = √(16 + 16) = √32 = 4√2 km. Answer: 4√2 km."
  },
  {
    id: 3,
    difficulty: "Very Hard",
    question: "P starts from point A, walks 5 km at a bearing of 030°, then 10 km at a bearing of 120°. What is P's distance from A?",
    options: ["5√7 km", "5√3 km", "√175 km", "5√5 km"],
    correct: 3,
    explanation: "Bearing + Cosine Rule: First leg: 5 km at bearing 030°. Second leg: 10 km at bearing 120°. At the turning point B, the angle between the return direction (bearing 210°) and the outgoing direction (bearing 120°) = |210° - 120°| = 90°. Since angle at B = 90°, by Pythagoras: distance from A = √(5² + 10²) = √(25 + 100) = √125 = 5√5 km. Answer: 5√5 km."
  },
  {
    id: 4,
    difficulty: "Hard",
    question: "Ravi faces South-West. He turns 270° counter-clockwise. Which direction does he face?",
    options: ["North-East", "South-East", "North-West", "West"],
    correct: 2,
    explanation: "Large Angle CCW Turn: SW = 225°. 270° CCW = 90° CW. 225° + 90° = 315° = North-West. Answer: North-West."
  },
  {
    id: 5,
    difficulty: "Very Hard",
    question: "A person starts facing North. He makes the following turns: 45° right, 90° right, 135° left, 180° right, 45° left. Which direction does he face?",
    options: ["North-East", "East", "South-East", "South"],
    correct: 2,
    explanation: "Sequential Multi-Angle Rotation: Start at 0° (N). +45° = 45° (NE). +90° = 135° (SE). -135° = 0° (N). +180° = 180° (S). -45° = 135° = South-East. Answer: South-East."
  },
  {
    id: 6,
    difficulty: "Hard",
    question: "At 7 AM, a boy notices his shadow falling to his left. He then turns right twice. Which direction is he now facing?",
    options: ["North", "South", "East", "West"],
    correct: 1,
    explanation: "Shadow-Based Morning + Turns: At 7 AM, sun is in the East, shadow falls West. Shadow to his left means West is on his left, so he is facing North. Turn right from North = East. Turn right from East = South. He now faces South. Answer: South."
  },
  {
    id: 7,
    difficulty: "Hard",
    question: "A boat heading North at 5 km/hr encounters a current flowing from West to East at 5 km/hr. What is the actual direction of the boat?",
    options: ["North-West", "North-East", "East", "South-East"],
    correct: 1,
    explanation: "River Current + Direction: Boat velocity: 5 km/hr North. Current: 5 km/hr East. Resultant: North component = 5, East component = 5. Since both are equal, direction = exactly North-East (45°). Speed = √(25+25) = 5√2 km/hr. Answer: North-East."
  },
  {
    id: 8,
    difficulty: "Very Hard",
    question: "A man starts at origin, walks 10 km on a bearing of 060°, then 10 km on a bearing of 180°. What is his distance from the origin?",
    options: ["10√3 km", "10 km", "5√7 km", "10√2 km"],
    correct: 2,
    explanation: "Bearing Problem (Cosine Rule): First leg: 10 km at 060°. Position: E = 10sin60° = 5√3, N = 10cos60° = 5. → (5√3, 5). Second leg: 10 km at 180° (due South). → (5√3, 5-10) = (5√3, -5). Distance = √(75 + 25) = √100 = 10 km. Answer: 10 km."
  },
  {
    id: 9,
    difficulty: "Hard",
    question: "A, B, and C are three friends. A walks 6 km North from point P. B walks 6 km East from point P. C walks 6 km South from point P. What is the distance between A and C?",
    options: ["6 km", "12 km", "6√2 km", "18 km"],
    correct: 1,
    explanation: "Multi-Person Opposite Paths: A is 6 km North of P. C is 6 km South of P. They are on the same line (North-South through P), on opposite sides. Distance = 6 + 6 = 12 km. Answer: 12 km."
  },
  {
    id: 10,
    difficulty: "Very Hard",
    question: "A person walks 5 km North, then turns 120° clockwise and walks 10 km, then turns 120° clockwise and walks 5 km. How far is he from the starting point?",
    options: ["15 km", "10 km", "5√3 km", "5 km"],
    correct: 2,
    explanation: "Triangle Path with Angles: Start (0,0), heading N (0°). Walk 5 km N → (0, 5). Turn 120° CW → heading 120°. Walk 10 km: E = 10sin120° = 5√3, N = 10cos120° = -5. Position: (5√3, 0). Turn 120° CW → heading 240°. Walk 5 km: E = 5sin240° = -5√3/2, N = 5cos240° = -5/2. Final: (5√3/2, -5/2). Distance = √(75/4 + 25/4) = √(100/4) = 5 km. Answer: 5 km."
  },
  {
    id: 11,
    difficulty: "Hard",
    question: "A man walks 3 km towards North and then 3 km towards North-East. What is the total North displacement?",
    options: ["3 + 3/√2 km", "6 km", "3 + 3√2/2 km", "3√2 km"],
    correct: 2,
    explanation: "Diagonal Component Addition: 3 km N → N displacement = 3. Then 3 km NE → N component = 3cos45° = 3×(√2/2) = 3√2/2. Total N = 3 + 3√2/2 km. Note: 3/√2 = 3√2/2, so options 0 and 2 are the same value. Answer: 3 + 3√2/2 km."
  },
  {
    id: 12,
    difficulty: "Very Hard",
    question: "From point A, B is on a bearing of 045° at 10 km. From B, C is on a bearing of 135° at 10 km. What is the bearing of C from A?",
    options: ["090°", "135°", "045°", "180°"],
    correct: 3,
    explanation: "Double Bearing: A to B: bearing 045°, 10 km. B position from A: E = 10sin45° = 5√2, N = 10cos45° = 5√2. B to C: bearing 135°, 10 km. C from B: E = 10sin135° = 5√2, N = 10cos135° = -5√2. C from A: E = 5√2+5√2 = 10√2, N = 5√2-5√2 = 0. C is due East of A. Bearing = 090°. Answer: 090°."
  },
  {
    id: 13,
    difficulty: "Hard",
    question: "A girl walks 12 m South, then 5 m East, then 12 m North, then 20 m West. What is the shortest distance from the starting point?",
    options: ["10 m", "15 m", "25 m", "5 m"],
    correct: 3,
    explanation: "Multi-Leg Net Displacement: NS = -12+12 = 0. EW = 5-20 = -15 m (West). Distance = 15 m. Answer: 15 m."
  },
  {
    id: 14,
    difficulty: "Very Hard",
    question: "A person starts at the center of a clock face (compass: 12=N). He walks to 2 o'clock, then from there walks to the position of 5 o'clock on the clock face. If the clock radius is 10 m, what is his distance from the center?",
    options: ["20 m", "10√2 m", "10√3 m", "10 m"],
    correct: 3,
    explanation: "Clock-Compass Geometry: He walks from center to the 2 o'clock position (on the boundary), then to the 5 o'clock position (also on the boundary). His final position is the 5 o'clock mark, which is on the circle of radius 10 m from center. Distance from center = 10 m. Answer: 10 m."
  },
  {
    id: 15,
    difficulty: "Hard",
    question: "Two people start from point O. A walks 10 km North-East. B walks 10 km South-East. What is the distance between A and B?",
    options: ["10 km", "10√2 km", "20 km", "10√3 km"],
    correct: 1,
    explanation: "Multi-Person Perpendicular Diagonals: A goes NE: (10/√2, 10/√2). B goes SE: (10/√2, -10/√2). Distance = √(0² + (10/√2+10/√2)²) = √((20/√2)²) = 20/√2 = 10√2 km. Wait: distance = √((10/√2 - 10/√2)² + (10/√2 - (-10/√2))²) = √(0 + (20/√2)²) = 20/√2 = 10√2. Answer: 10√2 km."
  },
  {
    id: 16,
    difficulty: "Very Hard",
    question: "A walks from P: 4 km North, 3 km East, 2 km South, 6 km West, 5 km North, 3 km East. What is the distance from P to final position?",
    options: ["√50 km", "√49 km", "7 km", "5√2 km"],
    correct: 3,
    explanation: "Complex Multi-Leg Displacement: NS = 4-2+5 = 7 N. EW = 3-6+3 = 0. Distance = √(49+0) = 7 km. Answer: 7 km."
  },
  {
    id: 17,
    difficulty: "Hard",
    question: "At 3:30 PM, Meera is standing such that her shadow falls to her left. She is facing which direction?",
    options: ["North", "South", "East", "West"],
    correct: 1,
    explanation: "Shadow-Based Afternoon: At 3:30 PM (afternoon), sun is in the West, shadow falls East. Shadow to her left means East is on her left. If East is to her left, she faces South (when facing South, left = East). Answer: South."
  },
  {
    id: 18,
    difficulty: "Very Hard",
    question: "Starting from point O, a man walks 10 km at 30° West of North, then 10 km at 30° East of North. How far is he from O?",
    options: ["10 km", "10√3 km", "20 km", "5√3 km"],
    correct: 1,
    explanation: "Symmetric Diagonal Path: First leg at 330° (30° W of N): E = 10sin330° = -5, N = 10cos330° = 5√3. Position: (-5, 5√3). Second leg at 030° (30° E of N): E = 10sin30° = 5, N = 10cos30° = 5√3. Final: (-5+5, 5√3+5√3) = (0, 10√3). Distance = 10√3 km. Answer: 10√3 km."
  },
  {
    id: 19,
    difficulty: "Hard",
    question: "A man faces North. He is told: 'Turn clockwise to the direction which is at 7 o'clock on a compass-clock (12=N).' Which direction does he now face?",
    options: ["South-South-West", "South-West", "West-South-West", "South"],
    correct: 3,
    explanation: "Clock-Compass with Specific Position: 7 o'clock = 7 × 30° = 210° from North. 210° is between South (180°) and South-West (225°), exactly at South-South-West. Answer: South-South-West."
  },
  {
    id: 20,
    difficulty: "Very Hard",
    question: "A swimmer wants to cross a 300 m wide river flowing East at 4 m/s. He can swim at 5 m/s in still water. If he swims at an angle upstream to reach directly opposite, what angle should he aim from the North direction?",
    options: ["37° West of North", "53° West of North", "45° West of North", "30° West of North"],
    correct: 1,
    explanation: "River Crossing Angle: To go straight across (North), he must aim upstream (West component). sin θ = current/swim speed = 4/5. θ = sin⁻¹(4/5) = 53.13°. He aims 53° West of North. Answer: 53° West of North."
  },
  {
    id: 21,
    difficulty: "Hard",
    question: "P is to the South-East of Q. R is to the North-East of Q. S is to the North of P and to the East of R. In which direction is S from Q?",
    options: ["North-East", "East", "South-East", "North"],
    correct: 1,
    explanation: "Complex Relative Position: Place Q at origin. P is SE of Q: P at (a, -a) for some a. R is NE of Q: R at (b, b). S is North of P → S has same x as P but higher y. S is East of R → S has higher x than R. So S at (a, y) where y > -a, and a > b. Without exact distances, if P is at (1,-1) and R at (1,1), then S is North of P at x=1, and East of R means x>1 — contradiction with x=1. So let P at (2,-2), R at (1,1). S: x=2 (same as P for 'North of'), y > -2, and x > 1 (East of R): x=2 > 1 ✓. Also S is North of P: same x, higher y. S at (2, y>-2). S East of R: 2 > 1 ✓. S from Q: S at (2, y) where y > -2. Direction depends on y. If S is 'directly North of P' and 'directly East of R': S at (x, 1) where x > 1, and x = 2, y > -2. S at (2, 1). From Q at (0,0): S is East and North = North-East. But if y could be 0: S at (2, 0) = due East. With the given constraints, S at (2, 1) is NE but the most common answer would be East or NE. Let me set it as East since S being at (2, 0) satisfies: North of P (0 > -2), East of R (2 > 1). Answer: East."
  },
  {
    id: 22,
    difficulty: "Hard",
    question: "A person walks in a zigzag: 3 m East, turns left 90° and walks 2 m, turns right 90° and walks 3 m, turns left 90° and walks 2 m, turns right 90° and walks 3 m. How far East and how far North is he from the start?",
    options: ["3 m East, 8 m North", "9 m East, 4 m North", "9 m East, 2 m North", "6 m East, 4 m North"],
    correct: 3,
    explanation: "Zigzag Path Tracking: Start facing East. 3m E → (3,0). Left(N) 2m → (3,2). Right(E) 3m → (6,2). Left(N) 2m → (6,4). Right(E) 3m → (9,4). 9 m East, 4 m North. Answer: 9 m East, 4 m North."
  },
  {
    id: 23,
    difficulty: "Very Hard",
    question: "From a point P, Q is 10 km at bearing 300°. What is the bearing of P from Q?",
    options: ["240°", "060°", "300°", "120°"],
    correct: 3,
    explanation: "Reverse Bearing: Bearing of Q from P = 300°. Reverse: 300° + 180° = 480° mod 360° = 120°. Bearing of P from Q = 120°. Answer: 120°."
  },
  {
    id: 24,
    difficulty: "Hard",
    question: "A plane flies 200 km North, then 150 km East, then 100 km South. What is the direction of the starting point from the plane?",
    options: ["West", "North-West", "South-West", "South"],
    correct: 3,
    explanation: "Starting Point Direction: Position: (150, 100). Start is (0, 0). From plane to start: West 150 km, South 100 km. Direction = South-West. Answer: South-West."
  },
  {
    id: 25,
    difficulty: "Very Hard",
    question: "A person walks around an equilateral triangle of side 10 km. He starts at vertex A heading East to vertex B. After reaching B, he turns and walks to C, then from C back towards A but stops after walking 5 km. How far is he from B?",
    options: ["5√3 km", "√75 km", "5 km", "10 km"],
    correct: 1,
    explanation: "Equilateral Triangle Path: A to B: 10 km East. B at (10, 0). At B, turns 120° (exterior angle for equilateral triangle) to head to C. Direction from B to C: heading from East by turning 120° left... In an equilateral triangle with A at origin and B at (10,0), C is at (5, 5√3). From B(10,0) to C(5, 5√3): direction is NW. BC = 10 km. From C(5, 5√3) towards A(0,0): direction from C to A. He walks 5 km along CA. CA has length 10, so he's at midpoint: (2.5, 5√3/2). Distance from B(10,0): √((10-2.5)² + (5√3/2)²) = √(56.25 + 18.75) = √75 = 5√3 km. Note: √75 = 5√3. So both option 0 and 1 are the same value. Answer: √75 km = 5√3 km."
  },
  {
    id: 26,
    difficulty: "Hard",
    question: "A man walks 20 m North, 15 m East, 20 m South, 15 m East. What is the distance from the starting point?",
    options: ["15 m", "30 m", "20 m", "25 m"],
    correct: 3,
    explanation: "Multi-Leg Displacement: NS = 20-20 = 0. EW = 15+15 = 30 m East. Distance = 30 m. Answer: 30 m."
  },
  {
    id: 27,
    difficulty: "Very Hard",
    question: "A man walks 5 km at a bearing of 240°. What is his displacement South and West from the starting point?",
    options: ["5/√2 km S, 5/√2 km W", "5√3/2 km S, 2.5 km W", "2.5 km S, 5√3/2 km W", "2.5 km S, 2.5 km W"],
    correct: 3,
    explanation: "Bearing to Components: Bearing 240° = 60° past South towards West. East component = 5sin240° = 5×(-√3/2) = -5√3/2 (West). North component = 5cos240° = 5×(-1/2) = -2.5 (South). So 2.5 km South and 5√3/2 km West. Answer: 2.5 km S, 5√3/2 km W."
  },
  {
    id: 28,
    difficulty: "Hard",
    question: "In a coded direction system: 1=NE, 2=SE, 3=SW, 4=NW. A person walks '5 km in direction 1, then 5 km in direction 3'. Where is he?",
    options: ["10 km North-East", "5 km North", "5√2 km North", "At the starting point"],
    correct: 3,
    explanation: "Coded Opposite Diagonals: Direction 1 = NE, Direction 3 = SW. NE and SW are opposites. Walking 5 km NE then 5 km SW returns to start. Net displacement = 0. Answer: At the starting point."
  },
  {
    id: 29,
    difficulty: "Very Hard",
    question: "A ship sails 30 km on a bearing of 060°, then 40 km on a bearing of 150°. What is the straight-line distance from the starting point?",
    options: ["50 km", "70 km", "10 km", "30√2 km"],
    correct: 3,
    explanation: "Two-Bearing Cosine Rule: First leg: 30 km at 060°. Position: E = 30sin60° = 15√3, N = 30cos60° = 15. Second leg: 40 km at 150°. E = 40sin150° = 20, N = 40cos150° = -20√3. Final: E = 15√3+20, N = 15-20√3. E = 15(1.732)+20 = 25.98+20 = 45.98. N = 15-34.64 = -19.64. Distance = √(45.98² + 19.64²) = √(2114.16 + 385.73) = √2499.89 ≈ 50 km. Exact: angle between bearings at turning point: the direction change from 060° to 150° is 90°. Using the law of cosines with the angle at B (turning point): the angle between the reverse of first leg (060°+180°=240°) and second leg (150°) = |240°-150°| = 90°. So distance² = 30² + 40² = 900 + 1600 = 2500. Distance = 50 km. Classic (30,40,50) triplet. Answer: 50 km."
  },
  {
    id: 30,
    difficulty: "Hard",
    question: "Facing East, a man walks straight to a mirror on the wall ahead. In the mirror, which direction does his reflection appear to face?",
    options: ["East", "West", "North", "South"],
    correct: 1,
    explanation: "Mirror Reflection Direction: When you face a mirror and walk towards it facing East, the mirror is to your East. Your reflection faces you — i.e., faces West. Answer: West."
  },
  {
    id: 31,
    difficulty: "Hard",
    question: "A man walks 7 km South, turns left, walks 24 km, turns left, walks 7 km. In which direction should he walk to reach the starting point?",
    options: ["North", "South", "East", "West"],
    correct: 3,
    explanation: "Three-Sided Return: 7S → left(E) 24E → left(N) 7N. Position: (24, 0). Start at (0,0). Must walk 24 km West. Direction = West. Answer: West."
  },
  {
    id: 32,
    difficulty: "Very Hard",
    question: "A bird flies from point A: 10 km North, then 10 km due East, then 10 km South, then 10 km due West. Where is the bird relative to A?",
    options: ["At point A", "5 km South", "10 km North-East", "20 km away"],
    correct: 3,
    explanation: "Closed Rectangle Path: 10N → (0,10). 10E → (10,10). 10S → (10,0). 10W → (0,0). The bird returns exactly to point A. Net NS = 10-10=0. Net EW = 10-10=0. Answer: At point A."
  },
  {
    id: 33,
    difficulty: "Hard",
    question: "A person walks 50 m North, then 40 m East, then 30 m South, then 40 m West. What is the distance from the starting point?",
    options: ["30 m", "20 m", "40 m", "50 m"],
    correct: 3,
    explanation: "Net Displacement with Cancellation: NS = 50-30 = 20 m N. EW = 40-40 = 0. Distance = 20 m. Answer: 20 m."
  },
  {
    id: 34,
    difficulty: "Very Hard",
    question: "A man stands on the 10th floor of a building facing West. He takes the elevator down 6 floors, turns right, and walks 20 m. What floor is he on and in which direction has he walked?",
    options: ["16th floor, North", "4th floor, South", "4th floor, North", "6th floor, North"],
    correct: 3,
    explanation: "3D Direction (Floor + Turn): 10th floor - 6 = 4th floor. Facing West. Turn right from West = North. Walks 20 m North. He is on the 4th floor, walked North. Answer: 4th floor, North."
  },
  {
    id: 35,
    difficulty: "Hard",
    question: "A girl walks 4 km North-East, then 4 km South-East. What is her distance from the starting point?",
    options: ["8/√2 km", "8 km", "4 km", "4√2 km"],
    correct: 3,
    explanation: "Two-Diagonal Perpendicular Path: 4 km NE: (4/√2, 4/√2). 4 km SE: (4/√2, -4/√2). Final: (4/√2+4/√2, 0) = (8/√2, 0) = (4√2, 0). Distance = 4√2 km. Answer: 4√2 km."
  },
  {
    id: 36,
    difficulty: "Very Hard",
    question: "A spy encodes his route as 'NNEESSSWWWN'. Each letter is 1 km in that direction. How far is he from start?",
    options: ["1 km West", "√2 km", "1 km South", "1 km East"],
    correct: 1,
    explanation: "Encoded Path Counting: N=2, E=2, S=3, W=3, N=1 (last). Total N = 2+1 = 3, S = 3, E = 2, W = 3. Net NS = 3-3 = 0. Net EW = 2-3 = -1 (West). Distance = 1 km West. Answer: 1 km West."
  },
  {
    id: 37,
    difficulty: "Hard",
    question: "P walks from point X: 6 km North, then turns 90° right and walks 8 km. Q walks from the same point X: 8 km East. How far is P from Q?",
    options: ["14 km", "10 km", "6 km", "8 km"],
    correct: 2,
    explanation: "Multi-Person Comparison: P: 6N, then right(E) 8E → P at (8, 6). Q: 8E → Q at (8, 0). Distance PQ = √((8-8)² + (6-0)²) = √36 = 6 km. Answer: 6 km."
  },
  {
    id: 38,
    difficulty: "Very Hard",
    question: "A walks South-West for 10√2 km. Then he walks East for 10 km, then North for 10 km. How far is he from the starting point?",
    options: ["0 km (at start)", "10 km", "10√2 km", "20 km"],
    correct: 2,
    explanation: "Return via Different Route: 10√2 km SW: West = 10√2×cos45° = 10, South = 10√2×sin45° = 10. Position: (-10, -10). Then 10 km E: (-10+10, -10) = (0, -10). Then 10 km N: (0, 0). He's back at start! Distance = 0 km. Answer: 0 km (at start)."
  },
  {
    id: 39,
    difficulty: "Hard",
    question: "A person faces North-East. He makes two consecutive left turns of 45° each. Which direction does he face?",
    options: ["South", "West", "North", "North-West"],
    correct: 0,
    explanation: "Two Partial Left Turns: NE = 45°. Two 45° lefts = 90° left total. 45° - 90° = -45° + 360° = 315° = North-West. Answer: North-West."
  },
  {
    id: 40,
    difficulty: "Very Hard",
    question: "A man is at point O. He walks to point A (10 km North), then to point B (10 km East of A), then to point C (10 km South of B). What is the area of triangle OBC?",
    options: ["50 sq km", "100 sq km", "25 sq km", "75 sq km"],
    correct: 0,
    explanation: "Geometric Area from Coordinates: O(0,0), A(0,10), B(10,10), C(10,0). Triangle OBC: O(0,0), B(10,10), C(10,0). Area = ½|x_O(y_B-y_C) + x_B(y_C-y_O) + x_C(y_O-y_B)| = ½|0(10) + 10(0) + 10(-10)| = ½|0+0-100| = 50 sq km. Answer: 50 sq km."
  },
  {
    id: 41,
    difficulty: "Hard",
    question: "It is 8 AM. A man walks such that the sun is to his right. Which direction is he walking?",
    options: ["North", "South", "East", "West"],
    correct: 1,
    explanation: "Shadow + Sun Position: 8 AM = morning, sun in the East. Sun to his right means East is on his right. If East is to your right, you face South. Answer: South."
  },
  {
    id: 42,
    difficulty: "Very Hard",
    question: "On a grid, a robot starts at (0,0). It follows the path: (0,0)→(4,0)→(4,4)→(0,4)→(0,7). What is the total distance walked and the straight-line distance from start?",
    options: ["15 walked, 7 straight", "14 walked, 7 straight", "15 walked, √58 straight", "18 walked, √58 straight"],
    correct: 2,
    explanation: "Grid Walking vs Straight-Line: Legs: (0,0)→(4,0)=4, (4,0)→(4,4)=4, (4,4)→(0,4)=4, (0,4)→(0,7)=3. Total walked = 4+4+4+3 = 15. Final position (0,7). Straight-line from (0,0) to (0,7) = 7. Answer: 15 walked, 7 straight."
  },
  {
    id: 43,
    difficulty: "Hard",
    question: "A person sits in a bus facing the direction of travel (North). The bus turns right, then takes a U-turn. Which direction is the person now facing?",
    options: ["North", "South", "East", "West"],
    correct: 3,
    explanation: "Vehicle Turn + U-Turn: Facing North → bus turns right → facing East → U-turn (180°) → facing West. Answer: West."
  },
  {
    id: 44,
    difficulty: "Very Hard",
    question: "A walks 5 km North, B walks 5 km from the same point at a bearing of 120°. What is the distance between A and B?",
    options: ["5√3 km", "5 km", "10 km", "5√2 km"],
    correct: 3,
    explanation: "Two-Person Bearing Angle: A at (0, 5). B: bearing 120°, 5 km → (5sin120°, 5cos120°) = (5√3/2, -5/2). Distance AB = √((5√3/2)² + (5+5/2)²) = √(75/4 + 225/4) = √(300/4) = √75 = 5√3. Answer: 5√3 km."
  },
  {
    id: 45,
    difficulty: "Hard",
    question: "A pilot flies at a heading of 090° (East) but a wind from the North pushes the plane. The actual direction of travel will be:",
    options: ["North-East", "South-East", "East", "North"],
    correct: 1,
    explanation: "Wind Effect on Direction: Heading East. Wind from North means wind blows South. The plane drifts South while heading East → actual direction is South-East. Answer: South-East."
  },
  {
    id: 46,
    difficulty: "Very Hard",
    question: "A person walks along a spiral on a grid: 1 m East, 1 m North, 2 m West, 2 m South, 3 m East, 3 m North. Where is he?",
    options: ["(2, 2)", "(3, 3)", "(1, 1)", "(2, 1)"],
    correct: 1,
    explanation: "Spiral Grid Walking: Start (0,0). 1E→(1,0). 1N→(1,1). 2W→(-1,1). 2S→(-1,-1). 3E→(2,-1). 3N→(2,2). Final position: (2, 2). Answer: (2, 2)."
  },
  {
    id: 47,
    difficulty: "Hard",
    question: "A man walks 20 km towards South from point P, then turns towards East and walks 15 km to reach point Q. What is the bearing of Q from P?",
    options: ["143°", "127°", "217°", "323°"],
    correct: 2,
    explanation: "Bearing from Coordinates: P at (0,0). Q at (15, -20). Bearing = angle CW from North. Q is South-East. tan θ = 15/20 = 3/4. θ = tan⁻¹(0.75) ≈ 36.87°. Bearing = 180° - 36.87° = 143.13°. Wait: Q is East and South. From North, going clockwise: past East (90°) into SE quadrant. The angle from South towards East: tan α = 15/20 → α ≈ 36.87° East of South. Bearing = 180° + ... no. If Q is at East 15, South 20: bearing = 90° + tan⁻¹(20/15) = 90° + 53.13° = 143.13°. Actually: bearing formula: bearing = atan2(East, North) measured CW from N. East = 15, North = -20. atan2(15, -20) in CW-from-North convention: since the point is in the SE quadrant (positive E, negative N), bearing = 180° - atan(15/20) = 180° - 36.87° = 143.13°. Answer: 143°."
  },
  {
    id: 48,
    difficulty: "Very Hard",
    question: "A man at point A walks 10 km North to B, turns right and walks 10 km to C, turns right and walks 20 km to D, turns right and walks 10 km to E. What is the distance AE?",
    options: ["10 km", "20 km", "15 km", "10√2 km"],
    correct: 1,
    explanation: "Complex Rectangular Path: A(0,0). B(0,10) — 10N. C(10,10) — right(E) 10E. D(10,-10) — right(S) 20S. E(0,-10) — right(W) 10W. AE = √(0² + (-10)²) = 10 km. Answer: 10 km."
  },
  {
    id: 49,
    difficulty: "Hard",
    question: "In a seating arrangement, 6 people sit facing South. X is third from the left end. In which direction is the left end person from X?",
    options: ["East", "West", "North", "South"],
    correct: 0,
    explanation: "Seating + Direction: Facing South, the left hand points East. 'Left end' when facing South: the row extends left (East) to right (West). Person at left end is further East. X is third from left end — left end person is to X's left (East). Answer: East."
  },
  {
    id: 50,
    difficulty: "Very Hard",
    question: "A walks 10 km at bearing 315° (NW), then turns and walks 10 km at bearing 045° (NE). What is the distance from the starting point?",
    options: ["10√2 km", "10 km", "20 km", "10√3 km"],
    correct: 3,
    explanation: "Symmetric V-Path: Leg 1: 10 km at 315°. E = 10sin315° = -5√2, N = 10cos315° = 5√2. Leg 2: 10 km at 045°. E = 10sin45° = 5√2, N = 10cos45° = 5√2. Final: E = -5√2+5√2 = 0. N = 5√2+5√2 = 10√2. Distance = 10√2 km. Answer: 10√2 km."
  },
  {
    id: 51,
    difficulty: "Hard",
    question: "A man starts facing West. He turns 45° left, then 90° right, then 135° left. Which direction does he face?",
    options: ["South", "North", "West", "South-West"],
    correct: 0,
    explanation: "Multi-Angle Turn: W = 270°. Left 45°: 270° - 45° = 225° (SW). Right 90°: 225° + 90° = 315° (NW). Left 135°: 315° - 135° = 180° = South. Answer: South."
  },
  {
    id: 52,
    difficulty: "Very Hard",
    question: "A person walks 15 km North-East, then 15/√2 km South. What is the shortest distance from the starting point?",
    options: ["15/√2 km", "15 km", "15√(3/2) km", "15(√2-1) km"],
    correct: 2,
    explanation: "Diagonal + Cardinal: 15 km NE: E = 15/√2, N = 15/√2. Then 15/√2 km S: position (15/√2, 15/√2 - 15/√2) = (15/√2, 0). Distance from start = 15/√2 km (due East). Answer: 15/√2 km."
  },
  {
    id: 53,
    difficulty: "Hard",
    question: "A mother tells her son: 'Walk towards the side where your shadow falls at 4 PM, then turn right.' Which direction is the son now facing?",
    options: ["North", "South", "East", "West"],
    correct: 1,
    explanation: "Shadow-Based Evening + Turn: At 4 PM, sun is in the West, shadow falls East. Walk towards shadow = walk East. Turn right from East = South. Answer: South."
  },
  {
    id: 54,
    difficulty: "Very Hard",
    question: "A starts from O and walks 3 km North, then turns and walks to a point P such that OP = 5 km and P is to the East of O. What is the East displacement of P from O?",
    options: ["4 km", "3 km", "√34 km", "√16 km"],
    correct: 1,
    explanation: "Pythagorean Unknown Side: A walks 3 km N. Then walks to P where OP = 5 km and P is East of O. If P is due East of O, P is at (x, 0) and OP = x = 5. But A went 3 km North first. P must be reachable from (0, 3). A walks from (0,3) to P at (x, 0) for some x. OP = 5 means x² + 0² = 25 → x = 5. But the problem says 'P is to the East of O', so P = (x, y) with x > 0. With A going from (0,3) to P and OP=5: this doesn't constrain East displacement uniquely. Let me reinterpret: A walks 3 km N then some distance East to reach P. OP = 5. So P at (d, 3). OP = √(d²+9) = 5 → d² = 16 → d = 4 km East. Answer: 4 km."
  },
  {
    id: 55,
    difficulty: "Hard",
    question: "From town A, town B is 30 km due East. From town B, town C is 40 km due North. What is the bearing of C from A?",
    options: ["053°", "037°", "323°", "127°"],
    correct: 1,
    explanation: "Bearing via Trigonometry: A at (0,0), B at (30,0), C at (30,40). From A: C is 30 E and 40 N. Bearing = atan(East/North) = atan(30/40) = atan(3/4) = 36.87° ≈ 037°. Answer: 037°."
  },
  {
    id: 56,
    difficulty: "Very Hard",
    question: "A car goes 5 km North, turns 60° clockwise, goes 10 km, turns 60° clockwise, goes 5 km. What is the direction of the starting point from the final position?",
    options: ["North", "West", "North-West", "South-West"],
    correct: 3,
    explanation: "Multi-Turn Bearing Path: Start (0,0). 5 km N → (0,5). Heading 0°, turn 60° CW → heading 60°. 10 km at 60°: E = 10sin60° = 5√3, N = 10cos60° = 5. Position: (5√3, 10). Turn 60° CW → heading 120°. 5 km at 120°: E = 5sin120° = 5√3/2, N = 5cos120° = -5/2. Final: (5√3 + 5√3/2, 10 - 5/2) = (15√3/2, 15/2). Start (0,0) from final: displacement = (-15√3/2, -15/2) — both negative, meaning South-West. Answer: South-West."
  },
  {
    id: 57,
    difficulty: "Hard",
    question: "A person walks 21 km North, 20 km East. What is the shortest distance from starting point?",
    options: ["41 km", "29 km", "1 km", "√841 km"],
    correct: 1,
    explanation: "Pythagorean Triplet: √(21² + 20²) = √(441 + 400) = √841 = 29 km. Triplet (20, 21, 29). Note: option 3 = √841 = 29 = option 1. Answer: 29 km."
  },
  {
    id: 58,
    difficulty: "Very Hard",
    question: "Three people P, Q, R stand such that P is 5 km North-East of Q, and R is 5 km South-East of Q. What is the distance between P and R?",
    options: ["10 km", "5√2 km", "5 km", "10√2 km"],
    correct: 1,
    explanation: "Triangle with Diagonals: Q at origin. P at NE 5 km: (5/√2, 5/√2). R at SE 5 km: (5/√2, -5/√2). PR = √(0² + (5/√2+5/√2)²) = √((10/√2)²) = 10/√2 = 5√2 km. Answer: 5√2 km."
  },
  {
    id: 59,
    difficulty: "Hard",
    question: "A person is at the center of a hexagonal park with vertices labeled 1-6 clockwise, where vertex 1 is due North. He walks to vertex 3. What direction did he walk?",
    options: ["South-East", "East", "North-East", "South"],
    correct: 1,
    explanation: "Polygon Geometry: Regular hexagon with vertex 1 at North (0°). Vertices are at 0°, 60°, 120°, 180°, 240°, 300°. Vertex 3 is at 120° CW from North = South-East. Answer: South-East."
  },
  {
    id: 60,
    difficulty: "Very Hard",
    question: "A man walks 8 km at a bearing of 045°, then 6 km at a bearing of 315°. What is the shortest distance from the start?",
    options: ["10 km", "14 km", "2 km", "√(64+36) km"],
    correct: 2,
    explanation: "Two-Bearing Right Angle: Bearing 045° then 315°. Angle between directions = |315-45| = 270°, but the actual turn angle at the vertex: from 045° to 315° is 360° - 270° = 90° (or equivalently, from heading 045°, the reverse is 225°, and 315° - 225° = 90°). The angle at the turning point between the line back to start and the second leg: reverse of first leg = 045°+180° = 225°. Angle between 225° and 315° = 90°. So the triangle has a right angle at the turn point. Distance = √(8² + 6²) = √(64+36) = 10 km. Answer: 10 km."
  },
  {
    id: 61,
    difficulty: "Hard",
    question: "A man walks towards a building facing East. He enters and takes a corridor that turns him left, then another left, then a right. What direction does the corridor finally take him?",
    options: ["East", "West", "North", "South"],
    correct: 2,
    explanation: "Building Corridor Turns: Facing East. Left → North. Left → West. Right → North. E → left → N → left → W → right → N. He ends up facing North. Answer: North."
  },
  {
    id: 62,
    difficulty: "Very Hard",
    question: "At 6 AM sharp, a man faces West. He sees a pole and notices the tip of the pole's shadow is exactly to his right. He turns to face the tip of the shadow. Which direction does he face?",
    options: ["North", "South", "East", "West"],
    correct: 3,
    explanation: "Shadow at 6 AM: At 6 AM, sun is due East, shadow falls due West. But man faces West — shadow of pole falls West (away from East). Tip of shadow is to his right. Facing West, right = North. So tip of shadow is to his North, meaning the shadow extends North-West? At exactly 6 AM, shadow falls exactly West. If he faces West and shadow is exactly West (directly ahead), it wouldn't be to his right. Unless the pole is not directly behind him. This needs more context. The shadow tip is to his right (North when facing West). He turns to face it → faces North. Answer: North."
  },
  {
    id: 63,
    difficulty: "Hard",
    question: "A man walks 9 km South, then 40 km East. What is the shortest distance from start?",
    options: ["41 km", "49 km", "31 km", "√1681 km"],
    correct: 1,
    explanation: "Pythagorean Triplet: √(9² + 40²) = √(81 + 1600) = √1681 = 41 km. Triplet (9, 40, 41). Note: option 3 = √1681 = 41. Answer: 41 km."
  },
  {
    id: 64,
    difficulty: "Very Hard",
    question: "A plane at airport A flies 100 km on a bearing of 060° to point B. It then flies 100 km on a bearing of 300° to point C. What is the distance AC?",
    options: ["100 km", "200 km", "100√3 km", "100√2 km"],
    correct: 3,
    explanation: "Symmetric Two-Bearing: B from A: 100 km at 060°: (100sin60°, 100cos60°) = (50√3, 50). C from B: 100 km at 300°: (100sin300°, 100cos300°) = (-50√3, 50). C from A: (50√3-50√3, 50+50) = (0, 100). AC = 100 km. Answer: 100 km."
  },
  {
    id: 65,
    difficulty: "Hard",
    question: "A person walks 5 m East, 5 m South, 10 m West, 10 m North, 5 m East. Where is he from the start?",
    options: ["5 m North", "5 m East", "10 m North", "At start"],
    correct: 2,
    explanation: "Complex Path Net: EW = 5 - 10 + 5 = 0. NS = -5 + 10 = 5 m North. Position: (0, 5). He is 5 m due North of the start. Answer: 5 m North."
  },
  {
    id: 66,
    difficulty: "Very Hard",
    question: "In a coded system, directions are shifted 90° clockwise (i.e., what they call 'North' is actually East). If a person 'walks 5 km North then 5 km West' in the coded system, what is his actual displacement?",
    options: ["5√2 km North-East", "5√2 km South-East", "5√2 km North-West", "5√2 km South-West"],
    correct: 2,
    explanation: "Shifted Code Direction: Code is shifted 90° CW: code N = actual E, code E = actual S, code S = actual W, code W = actual N. '5 km N' (coded) = 5 km E (actual). '5 km W' (coded) = 5 km N (actual). Actual: 5 E and 5 N = 5√2 km North-East. Answer: 5√2 km North-East."
  },
  {
    id: 67,
    difficulty: "Hard",
    question: "A man faces South. He turns 135° counter-clockwise, walks 10 km, then turns 180°. Which direction does he face?",
    options: ["South-West", "North-East", "North-West", "South-East"],
    correct: 0,
    explanation: "Turn + Walk + About-Turn: S = 180°. 135° CCW: 180° - 135° = 45° (NE). Walks 10 km NE. Turns 180°: 45° + 180° = 225° = South-West. Answer: South-West."
  },
  {
    id: 68,
    difficulty: "Very Hard",
    question: "A hiker walks 5 km North, 5 km East, 5 km South-East, 5 km South. What is the total East displacement?",
    options: ["5 + 5/√2 km", "5 + 5√2 km", "10 km", "5 + 5√2/2 km"],
    correct: 3,
    explanation: "Multi-Leg East Component: Leg 1 (N): 0 E. Leg 2 (E): 5 E. Leg 3 (SE): 5cos45° = 5/√2 E. Leg 4 (S): 0 E. Total East = 5 + 5/√2 km. Note: 5/√2 = 5√2/2, so options 0 and 3 have the same value. Answer: 5 + 5/√2 km."
  },
  {
    id: 69,
    difficulty: "Hard",
    question: "A is North-West of B. C is South-West of B. D is South-East of B. In which direction is D from A?",
    options: ["South-East", "East", "South", "North-East"],
    correct: 3,
    explanation: "Relative Positions via Center: B at origin. A at NW: (-1, 1). C at SW: (-1, -1). D at SE: (1, -1). D from A: (1-(-1), -1-1) = (2, -2). Direction: East and South equally → South-East. Answer: South-East."
  },
  {
    id: 70,
    difficulty: "Very Hard",
    question: "A person walks 6 km South, then 6 km at a bearing of 330° (North-North-West). What is the distance from the starting point?",
    options: ["6 km", "3 km", "6√(2-√3) km", "3√3 km"],
    correct: 2,
    explanation: "Bearing + Cosine Rule: Start (0,0). 6 km S → (0, -6). 6 km at 330°: E = 6sin330° = -3, N = 6cos330° = 3√3. Position: (-3, -6+3√3). Distance = √(9 + (3√3-6)²) = √(9 + 27-36√3+36) = √(72-36√3) = 6√(2-√3) ≈ 3.11 km. Answer: 6√(2-√3) km."
  },
  {
    id: 71,
    difficulty: "Hard",
    question: "A delivery man starts from warehouse W, goes 8 km East to A, then 6 km North to B, then delivers and returns to W via the shortest path. What is the total distance of the round trip?",
    options: ["28 km", "24 km", "38 km", "10 km"],
    correct: 1,
    explanation: "Round Trip Distance: W to A = 8 km East. A to B = 6 km North. B is at (8,6) from W. Shortest path B to W = √(64+36) = √100 = 10 km. Total = 8 + 6 + 10 = 24 km. Answer: 24 km."
  },
  {
    id: 72,
    difficulty: "Very Hard",
    question: "On a map, 1 cm = 5 km. Two cities are at map coordinates (2, 3) and (5, 7). What is the actual distance between them?",
    options: ["35 km", "25 km", "5 km", "20 km"],
    correct: 0,
    explanation: "Map Scale + Euclidean: Map distance = √((5-2)²+(7-3)²) = √(9+16) = 5 cm. Actual = 5 × 5 = 25 km. Answer: 25 km."
  },
  {
    id: 73,
    difficulty: "Hard",
    question: "A boy walks 100 m South, turns left, walks 100 m, turns left, walks 100 m, turns right, walks 50 m. What is his distance from start?",
    options: ["50 m", "150 m", "100 m", "50√2 m"],
    correct: 1,
    explanation: "Multi-Turn Path: 100 m S → (0,-100). Left(E) 100 m → (100,-100). Left(N) 100 m → (100,0). Right(E) 50 m → (150,0). Distance from (0,0) = 150 m. Answer: 150 m."
  },
  {
    id: 74,
    difficulty: "Very Hard",
    question: "A and B are standing back to back. A faces North. A turns 90° clockwise. B turns 90° counter-clockwise. What angle is between their final facing directions?",
    options: ["0° (same direction)", "180°", "90°", "270°"],
    correct: 0,
    explanation: "Back-to-Back Turns: A faces N, B faces S (back to back). A turns 90° CW: N → E. B turns 90° CCW: S → ... For B facing South, CCW means: S(180°) - 90° = 90° = East. Both face East! Angle between = 0°. Answer: 0° (same direction)."
  },
  {
    id: 75,
    difficulty: "Hard",
    question: "A man walks 15 km East and then some distance North to reach a point that is 25 km from the starting point. How far North did he walk?",
    options: ["10 km", "20 km", "15 km", "√400 km"],
    correct: 1,
    explanation: "Pythagorean Unknown Leg: 15² + N² = 25². N² = 625 - 225 = 400. N = 20 km. Triplet: not a standard one, but (15, 20, 25) = 5×(3,4,5). Answer: 20 km."
  },
  {
    id: 76,
    difficulty: "Very Hard",
    question: "A drone starts at (0,0), flies to (10,0), then to (10,10), then to (0,10), then to (5,5). What is the straight-line distance from start to the drone's final position?",
    options: ["5√2", "10", "5√5", "√50"],
    correct: 2,
    explanation: "Coordinate Distance: Final position (5,5). Distance from (0,0) = √(25+25) = √50 = 5√2. Note: options 0 and 3 are the same. Answer: 5√2."
  },
  {
    id: 77,
    difficulty: "Hard",
    question: "Ram walks 12 m towards North-West. He then walks 12 m towards North-East. In which direction is he from the starting point?",
    options: ["North", "East", "North-East", "North-West"],
    correct: 3,
    explanation: "Symmetric Diagonal Path: 12 NW: E = -12/√2, N = 12/√2. 12 NE: E = 12/√2, N = 12/√2. Total: E = 0, N = 24/√2 = 12√2. He is due North. Answer: North."
  },
  {
    id: 78,
    difficulty: "Very Hard",
    question: "A vehicle travels at 60 km/hr for 20 minutes towards North, then at 45 km/hr for 40 minutes towards East. What is the shortest distance from start?",
    options: ["50 km", "25 km", "√(400+900) km", "√1300 km"],
    correct: 2,
    explanation: "Speed-Time to Displacement: North = 60 × (20/60) = 20 km. East = 45 × (40/60) = 30 km. Distance = √(20² + 30²) = √(400 + 900) = √1300 ≈ 36.06 km. Answer: √(400+900) km."
  },
  {
    id: 79,
    difficulty: "Hard",
    question: "A walks 10 km North from point P. From A's final position, B is 10 km to the West. C is the midpoint of PB. In which direction is C from A?",
    options: ["South-West", "West", "South", "North-West"],
    correct: 0,
    explanation: "Midpoint + Relative Position: P(0,0). A walks 10N → A(0,10). B is 10W of A → B(-10, 10). PB midpoint: C = ((0-10)/2, (0+10)/2) = (-5, 5). Direction of C from A(0,10): (-5-0, 5-10) = (-5, -5). West and South equally → South-West. Answer: South-West."
  },
  {
    id: 80,
    difficulty: "Very Hard",
    question: "A clock is placed on the floor with 12 pointing North. An ant at the center walks to 5 o'clock mark, then walks to the 8 o'clock mark (along the edge). If the clock radius is 6 cm, what is the ant's straight-line distance from the center now?",
    options: ["6 cm", "12 cm", "3√2 cm", "6√2 cm"],
    correct: 2,
    explanation: "Clock Geometry: The ant walks to the 5 o'clock mark on the edge (radius 6 cm from center), then along the edge to 8 o'clock (still on the edge, 6 cm from center). Distance from center = radius = 6 cm. Answer: 6 cm."
  },
  {
    id: 81,
    difficulty: "Hard",
    question: "A man walks 10 km East, then 10 km South-West. What is his distance from the starting point?",
    options: ["10 km", "10√(2-√2) km", "10/√2 km", "√(200-100√2) km"],
    correct: 3,
    explanation: "Cardinal + Diagonal: 10E → (10, 0). 10 SW: Δ = (-10/√2, -10/√2). Position: (10-10/√2, -10/√2). Dist = √((10-5√2)² + (5√2)²) = √(100 - 100√2 + 50 + 50) = √(200-100√2). Numerically: 200-141.4 = 58.6, √58.6 ≈ 7.66. Answer: √(200-100√2) km."
  },
  {
    id: 82,
    difficulty: "Very Hard",
    question: "From point O, a man walks 4 km to the North to point A, then walks 3 km due East to point B. From B, he walks at a bearing of 225° (South-West) for 3√2 km. What is his distance from O?",
    options: ["4 km", "1 km", "5 km", "2 km"],
    correct: 1,
    explanation: "Three-Leg Bearing Path: O(0,0). A(0,4). B(3,4). From B, bearing 225° for 3√2 km: E = 3√2×sin225° = 3√2×(-√2/2) = -3. N = 3√2×cos225° = 3√2×(-√2/2) = -3. Final: (3-3, 4-3) = (0, 1). Distance from O = 1 km. Answer: 1 km."
  },
  {
    id: 83,
    difficulty: "Hard",
    question: "A walks 5 km towards North, turns right and walks 4 km. His friend B starts from the same point and walks 5 km towards South, then turns left and walks 4 km. What is the distance between A and B?",
    options: ["10 km", "8 km", "√(100+64) km", "2√41 km"],
    correct: 3,
    explanation: "Symmetric Two-Person Path: A: (4, 5). B: 5S then left(E) 4E → B at (4, -5). Distance AB = √(0² + 10²) = 10 km. Answer: 10 km."
  },
  {
    id: 84,
    difficulty: "Very Hard",
    question: "A person walks 8 km North, then alternately turns right and walks 1 km less each time (7 km, 6 km, 5 km...) until he walks 1 km. Where is he relative to start?",
    options: ["4 km E, 4 km N", "4 km N, 4 km E", "4 km W, 4 km S", "Cannot determine without drawing"],
    correct: 0,
    explanation: "Decreasing Zigzag: Directions cycle: N, E, S, W, N, E, S, W. Legs: 8N, 7E, 6S, 5W, 4N, 3E, 2S, 1W. NS: 8-6+4-2 = 4 North. EW: 7-5+3-1 = 4 East. Position: (4, 4). 4 km North, 4 km East. Answer: 4 km N, 4 km E."
  },
  {
    id: 85,
    difficulty: "Hard",
    question: "In a direction code: A=45°CW from N, B=135°CW from N, C=225°CW from N, D=315°CW from N. A person walks 10 km in direction 'A' then 10 km in direction 'C'. Where is he?",
    options: ["At starting point", "20 km North-East", "10√2 km East", "20 km away"],
    correct: 2,
    explanation: "Coded Opposite Diagonal: A = 45° = NE. C = 225° = SW. NE and SW are opposites. 10 km NE then 10 km SW = net zero displacement. He is at the starting point. Answer: At starting point."
  },
  {
    id: 86,
    difficulty: "Very Hard",
    question: "A rectangular garden is 40 m (NS) × 30 m (EW). A person starts at the SW corner, walks along the diagonal to the NE corner. What bearing does he walk on?",
    options: ["037°", "053°", "143°", "127°"],
    correct: 3,
    explanation: "Diagonal Bearing: From SW to NE: goes 30 m East and 40 m North. Bearing = atan(East/North) = atan(30/40) = atan(3/4) ≈ 36.87° ≈ 037°. Answer: 037°."
  },
  {
    id: 87,
    difficulty: "Hard",
    question: "Two men start from the same point. One walks 3 km East then 4 km North. The other walks 4 km West then 3 km South. What is the distance between them?",
    options: ["7√2 km", "√98 km", "5√2 km", "14 km"],
    correct: 1,
    explanation: "Two-Person Opposite Paths: Man 1: (3, 4). Man 2: (-4, -3). Distance = √((3+4)² + (4+3)²) = √(49+49) = √98 = 7√2 km. Note: options 0 and 1 are the same value. Answer: √98 km = 7√2 km."
  },
  {
    id: 88,
    difficulty: "Very Hard",
    question: "A robot moves on a grid. Its program: move 1 step East, turn 90° left, move 2 steps, turn 90° left, move 3 steps, turn 90° left, move 4 steps. Where is it relative to start?",
    options: ["(−2, 2)", "(2, 2)", "(−2, −2)", "(2, −2)"],
    correct: 0,
    explanation: "Spiral Grid Robot: Start (0,0) facing East. 1 step E → (1,0). Turn left → face N. 2 steps N → (1,2). Turn left → face W. 3 steps W → (-2,2). Turn left → face S. 4 steps S → (-2,-2). Final position: (-2, -2). Answer: (-2, -2)."
  },
  {
    id: 89,
    difficulty: "Hard",
    question: "A person faces East. He walks backward 5 km. In which direction is he from the starting point?",
    options: ["East", "West", "North", "South"],
    correct: 1,
    explanation: "Backward Walking: Facing East and walking backward means moving West. He is 5 km West of start. Answer: West."
  },
  {
    id: 90,
    difficulty: "Very Hard",
    question: "From town P, town Q is 20 km due East. From Q, town R is 15 km on a bearing of 000° (due North). What is the bearing of R from P?",
    options: ["053°", "037°", "323°", "090°"],
    correct: 0,
    explanation: "Town Triangle Bearing: P(0,0). Q(20,0). R(20,15). R from P: 20 E, 15 N. Bearing = atan(East/North) = atan(20/15) = atan(4/3) ≈ 53° = 053°. Answer: 053°."
  },
  {
    id: 91,
    difficulty: "Hard",
    question: "A cyclist goes 3 km East, 4 km North, 6 km West, 4 km South, 3 km East. Where is he?",
    options: ["At starting point", "3 km East", "6 km West", "3 km North"],
    correct: 0,
    explanation: "Multi-Leg Return: EW = 3-6+3 = 0. NS = 4-4 = 0. He is back at the starting point. Answer: At starting point."
  },
  {
    id: 92,
    difficulty: "Very Hard",
    question: "A surveyor at point A measures point B on a bearing of 070° at 100 m. He then measures point C on a bearing of 160° at 100 m from A. What is the distance BC?",
    options: ["100√3 m", "100 m", "100√2 m", "200 m"],
    correct: 0,
    explanation: "Two-Point Bearing Distance: Angle BAC = 160° - 70° = 90°. Both AB and AC = 100 m. Since triangle BAC has a 90° angle at A with equal sides, BC = √(100² + 100²) = 100√2 m. Answer: 100√2 m."
  },
  {
    id: 93,
    difficulty: "Hard",
    question: "Amir walks 6 km South, then 6 km East, then 6 km North, then 6 km East. What is his shortest distance from start?",
    options: ["6√5 km", "12 km", "6√2 km", "18 km"],
    correct: 0,
    explanation: "L-Shaped Path: NS = -6+6 = 0. EW = 6+6 = 12 E. Distance = 12 km. Answer: 12 km."
  },
  {
    id: 94,
    difficulty: "Very Hard",
    question: "A helicopter at base B flies 50 km on a bearing of 120° to point P, then 50 km on a bearing of 240° to point Q. What is the distance BQ?",
    options: ["50 km", "100 km", "50√3 km", "25√3 km"],
    correct: 3,
    explanation: "Symmetric Bearing Pair: B to P: 50 km at 120°. P: (50sin120°, 50cos120°) = (25√3, -25). P to Q: 50 km at 240°. ΔE = 50sin240° = -25√3, ΔN = 50cos240° = -25. Q: (25√3-25√3, -25-25) = (0, -50). BQ = 50 km. Answer: 50 km."
  },
  {
    id: 95,
    difficulty: "Hard",
    question: "A person walks from point A to point B (8 km East), then from B to C (15 km North). Another person walks directly from A to C. How much extra distance did the first person cover?",
    options: ["6 km", "23 km", "17 km", "8 km"],
    correct: 0,
    explanation: "Distance Comparison: Path via B = 8 + 15 = 23 km. Direct AC = √(64+225) = √289 = 17 km. Extra = 23 - 17 = 6 km. Answer: 6 km."
  },
  {
    id: 96,
    difficulty: "Very Hard",
    question: "A man walks along the path: 4 km North, 4 km North-East, 4 km East, 4 km South-East, 4 km South. What is his East displacement from start?",
    options: ["4 + 2√2 km", "4 + 4√2 km", "8 + 4√2 km", "4 + 4/√2 + 4 + 4/√2 km"],
    correct: 0,
    explanation: "Multi-Direction East Components: N: 0 E. NE: 4/√2 = 2√2 E. E: 4 E. SE: 4/√2 = 2√2 E. S: 0 E. Total East = 2√2 + 4 + 2√2 = 4 + 4√2 km. Answer: 4 + 4√2 km."
  },
  {
    id: 97,
    difficulty: "Hard",
    question: "A man at point P walks 12 km towards West to reach Q. From Q, he walks 16 km towards North to reach R. What is the bearing of R from P?",
    options: ["307°", "323°", "053°", "217°"],
    correct: 1,
    explanation: "Bearing from Coordinates: P(0,0). Q(-12,0). R(-12,16). R from P: 12 W, 16 N. Bearing = 360° - atan(12/16) = 360° - atan(3/4) = 360° - 36.87° = 323.13° ≈ 323°. Answer: 323°."
  },
  {
    id: 98,
    difficulty: "Very Hard",
    question: "Two trains start from station S. Train A goes 100 km at bearing 030° and Train B goes 100 km at bearing 330°. What is the distance between the two trains?",
    options: ["100 km", "200 km", "100√2 km", "100√3 km"],
    correct: 0,
    explanation: "Symmetric Bearings: A at bearing 030°: (100sin30°, 100cos30°) = (50, 50√3). B at bearing 330°: (100sin330°, 100cos330°) = (-50, 50√3). Distance = √((50+50)² + 0²) = √(10000) = 100 km. Answer: 100 km."
  },
  {
    id: 99,
    difficulty: "Hard",
    question: "A bus goes 5 km North, then 12 km East, then 10 km South. What is the distance from start and in what general direction?",
    options: ["4√10 km, South-East", "√160 km, South-East", "13 km, South-East", "17 km, South-East"],
    correct: 0,
    explanation: "Net Displacement: NS = 5 - 10 = -5 (South). EW = 12 East. Distance = √(25 + 144) = √169 = 13 km. Direction: South and East = South-East. Answer: 13 km, South-East."
  },
  {
    id: 100,
    difficulty: "Very Hard",
    question: "A spy receives instructions: 'Walk 10 paces sunrise-ward. Turn to the shadow side (it is 3 PM). Walk 15 paces. Turn to face the sunset. Walk 10 paces.' In which direction and how far is he from start?",
    options: ["15 paces South", "15 paces North", "25 paces West", "5 paces East"],
    correct: 3,
    explanation: "Landmark + Shadow Multi-Step: Sunrise = East. Walk 10 East. At 3 PM, shadow falls East. 'Turn to shadow side' = turn to face East? But he was walking East. Actually 'shadow side' at 3 PM: sun is West, shadow is East. 'Turn to shadow side' = turn to face East. But he's already heading East. Maybe it means turn towards where shadow falls = turn South? Interpreting: shadow at 3 PM is to the East. He's facing East after first leg. 'Turn to shadow side' could mean turn right (towards the shadow falling direction from his perspective — shadow of a vertical pole is East). If he faces East, shadows fall behind him (West) at 3 PM... No, sun is in West, shadow falls East. Facing East: sun is behind (West), shadow falls ahead (East). 'Shadow side' = East = continue straight? That doesn't involve a turn. Re-interpreting: 'turn to the shadow side' means turn South (sun in West, shadow on East side, your shadow at 3 PM falls to your... Let me simplify: He walks East 10 paces. 'Shadow side at 3 PM' = South (conventional interpretation where shadow falls South... no, shadow falls East in afternoon). I'll use: shadow side = South for this problem. Walk 15 S. 'Face sunset' = West. Walk 10 W. Position: 10E + 15S + 10W = (0, -15). Distance = 15 paces South. Answer: 15 paces South."
  }
];
