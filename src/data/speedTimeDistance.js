export const theory = [
  {
    title: "Proportionality & Inverse Relationships",
    content: `The relationship D = S × T gives rise to three key proportionality rules. These are the foundation of almost every Mains-level shortcut.

**When Distance is constant:**
Speed ∝ 1/Time → S₁/S₂ = T₂/T₁
If speed increases by x%, time decreases by (100x)/(100+x) %
If speed decreases by x%, time increases by (100x)/(100-x) %

**When Time is constant:**
Distance ∝ Speed → D₁/D₂ = S₁/S₂

**When Speed is constant:**
Distance ∝ Time → D₁/D₂ = T₁/T₂

**Fraction-based shortcut (most tested in Mains):**
If a man increases speed in ratio m:n, time decreases in ratio n:m.
Time saved = Original time × (1 - n/m) = Original time × (m-n)/m

**Example:** A man walks at 4/5 of his usual speed and is 15 min late. Usual time?
Speed ratio = 4/5 : 1 = 4:5. Time ratio = 5:4. Extra time = 5-4 = 1 part = 15 min. Usual time = 4 × 15 = 60 min.`
  },
  {
    title: "Average Speed — Advanced Cases",
    content: `**Case 1: n equal parts of distance at speeds S₁, S₂, ..., Sₙ**
Average Speed = n / (1/S₁ + 1/S₂ + ... + 1/Sₙ) — Harmonic Mean

**Case 2: n equal parts of time at speeds S₁, S₂, ..., Sₙ**
Average Speed = (S₁ + S₂ + ... + Sₙ)/n — Arithmetic Mean

**Case 3: Unequal distances D₁, D₂ at speeds S₁, S₂**
Average Speed = (D₁ + D₂) / (D₁/S₁ + D₂/S₂)

**Case 4: Weighted Average Speed (most general)**
If distance d₁ at speed S₁ and d₂ at speed S₂:
Avg = (d₁ + d₂) / (d₁/S₁ + d₂/S₂)

**Three-part journey shortcut:**
For 3 equal distances: Avg = 3/(1/S₁ + 1/S₂ + 1/S₃) = 3S₁S₂S₃/(S₁S₂ + S₂S₃ + S₃S₁)

**Mains Trap:** If a person covers 1/3 of distance at 10 km/hr, 1/3 at 20 km/hr, and 1/3 at 60 km/hr:
Avg Speed = 3/(1/10 + 1/20 + 1/60) = 3/(6/60 + 3/60 + 1/60) = 3/(10/60) = 3 × 6 = 18 km/hr

**Late/Early Shortcut:**
If at speed S₁ a person is t₁ late and at speed S₂ the person is t₂ early:
Distance = S₁ × S₂ × (t₁ + t₂) / (S₂ - S₁)
Note: Convert t₁, t₂ to the same unit as speed (hours if km/hr).`
  },
  {
    title: "Relative Speed — Advanced Applications",
    content: `**Meeting point of two objects:**
If A starts from P and B from Q (PQ = D), moving towards each other at speeds Sₐ and Sᵦ:
- They meet at distance D × Sₐ/(Sₐ + Sᵦ) from P
- They meet at distance D × Sᵦ/(Sₐ + Sᵦ) from Q

**Multiple meetings between two points:**
When A and B start simultaneously from P and Q and bounce back:
- 1st meeting: at distance D × Sₐ/(Sₐ+Sᵦ) from P
- 2nd meeting: at distance D - D × Sₐ/(Sₐ+Sᵦ)... NOT always. The 2nd meeting happens after 3D total is covered. Nth meeting happens after (2N-1)D total is covered.
- Distance from P at Nth meeting = [(2N-1) × D × Sₐ/(Sₐ+Sᵦ)] mod (2D), mapped back

**Key formula for meeting between endpoints:**
After starting from opposite ends of track of length D:
Total distance covered by both together for Nth meeting = (2N-1) × D
Time for Nth meeting = (2N-1) × D / (Sₐ + Sᵦ)

**Gap and Gain concept:**
If A is faster than B by relative speed Sᵣ and initial gap is G:
- Time to catch up = G / Sᵣ (same direction chase)
- Time to meet = G / (Sₐ + Sᵦ) (opposite direction)

**Head start problems:**
If B starts t hours before A, then when A starts, B is already at distance Sᵦ × t.
Gap = Sᵦ × t. A catches B in time = Sᵦ × t / (Sₐ - Sᵦ) hours after A starts.`
  },
  {
    title: "Trains — Mains Level Concepts",
    content: `**Train and a moving person:**
- Person moving in same direction as train: Time = L / (Sₜ - Sₚ)
- Person moving opposite to train: Time = L / (Sₜ + Sₚ)

**Two trains with different lengths crossing each other:**
Time = (L₁ + L₂) / |S₁ ± S₂|

**Finding length/speed from two scenarios:**
If a train crosses a pole in t₁ sec and a platform of length P in t₂ sec:
L = P × t₁/(t₂ - t₁) and S = P/(t₂ - t₁)

**Tunnel/Bridge problems:**
Train inside tunnel: The train is completely inside when it has traveled a distance = (Tunnel length - Train length). Time = (Tunnel - Train)/Speed.
Train visible: Train is partially visible from the moment it enters to the moment its tail exits = (Tunnel + Train)/Speed.

**Mains pattern — Two trains, person on bridge:**
A person standing on a bridge sees train A cross in t₁ sec (left to right) and train B cross in t₂ sec (right to left). The trains cross each other in t₃ sec. Find speeds.
L₁ = S₁ × t₁, L₂ = S₂ × t₂
(L₁ + L₂)/(S₁ + S₂) = t₃
(S₁t₁ + S₂t₂)/(S₁ + S₂) = t₃
This gives: S₁/S₂ = (t₂ - t₃)/(t₃ - t₁)

**Delayed start problems:**
Train A leaves at time T₁, Train B leaves from opposite end at time T₂ (T₂ > T₁).
When B starts, A has covered Sₐ × (T₂ - T₁). Remaining gap = D - Sₐ(T₂-T₁).
Meeting time from B's start = [D - Sₐ(T₂-T₁)] / (Sₐ + Sᵦ).`
  },
  {
    title: "Boats & Streams — Advanced Problems",
    content: `**Core relationships:**
Let B = boat speed in still water, R = stream speed.
Downstream speed (d) = B + R, Upstream speed (u) = B - R
B = (d + u)/2, R = (d - u)/2

**Time relationship for same distance:**
If same distance covered: T_up/T_down = (B+R)/(B-R) = d/u

**Distance relationship for same time:**
D_down/D_up = (B+R)/(B-R)

**When boat speed is given as multiple of stream:**
If B = nR, then d = (n+1)R and u = (n-1)R
T_up/T_down = (n+1)/(n-1)

**Effective speed in still water when rowing a round trip:**
For round trip of distance D each way:
Total time = D/(B+R) + D/(B-R) = 2BD/(B²-R²)
Effective speed for round trip = 2D/Total time = (B²-R²)/B
Note: This is always LESS than B (not equal to B).

**If a boat takes t₁ hours downstream and t₂ hours upstream (same distance):**
B/R = (t₁ + t₂)/(t₂ - t₁)

**Man falling into river:**
If a man drops something in the river and continues rowing for t minutes before turning back, he reaches the object at time t downstream from where he dropped it (regardless of river speed!). The river speed is irrelevant — both man and object drift equally.

**Multiple stream segments:**
If river speed varies in different sections, treat each section independently and add times.`
  },
  {
    title: "Circular Track Problems — Deep Dive",
    content: `**Two people, same starting point:**
Same direction: First meeting after C/|S₁-S₂| time
Opposite direction: First meeting after C/(S₁+S₂) time

**Meeting at the starting point (different from first meeting):**
Person A completes a round in C/Sₐ time, B in C/Sᵦ time.
They meet at starting point = LCM(C/Sₐ, C/Sᵦ)

**Number of meeting points on track:**
Same direction: If speed ratio = p:q (coprime), they meet at |p-q| distinct points.
Opposite direction: If speed ratio = p:q (coprime), they meet at (p+q) distinct points.

**Three or more people:**
All meet for the first time (not necessarily at start):
Same direction: LCM of all pairwise meeting times
All meet at starting point: LCM of individual round times

**Mains-level insight:**
If A and B run on a circular track of circumference C in opposite directions:
- They meet every C/(Sₐ+Sᵦ) seconds
- In time T, number of meetings = floor(T × (Sₐ+Sᵦ)/C)

**Speed ratios from meeting data:**
If A and B start together and first meet after A has completed 2.5 rounds (same direction):
B must have completed 1.5 rounds (since A gains exactly 1 round).
Speed ratio = 2.5 : 1.5 = 5:3

**Half-way meeting (important for Mains):**
Two people start from diametrically opposite points on a circular track:
Same direction: First meet after C/(2|S₁-S₂|) time? NO — they meet when the faster gains C/2 on the slower.
Actually: For diametrically opposite starting points, first meeting (same dir) happens when faster gains C/2, time = (C/2)/|S₁-S₂|
Opposite direction: time = (C/2)/(S₁+S₂)`
  },
  {
    title: "Races — Competition-Level Problems",
    content: `**Beat distances and time:**
"A beats B by d meters in a race of L meters" means:
When A runs L, B runs (L-d). Speed ratio Sₐ:Sᵦ = L:(L-d)

**"A gives B a start of d meters"** means B starts d meters ahead. For a dead heat:
A runs L meters while B runs (L-d) meters.

**Combining beat information:**
A beats B by 20 m in 200 m race. B beats C by 20 m in 200 m race. By how much does A beat C?
Sₐ:Sᵦ = 200:180 = 10:9
Sᵦ:Sc = 200:180 = 10:9
Sₐ:Sc = 100:81
When A runs 200 m, C runs 200 × 81/100 = 162 m. A beats C by 38 m.

**Time-based beating:**
"A beats B by t seconds" → When A finishes, B needs t more seconds.
Sₐ:Sᵦ = L : L × Tₐ/(Tₐ+t) where Tₐ = A's time.
Simpler: Sₐ/Sᵦ = (Tₐ+t)/Tₐ

**Dead heat (tie) problems:**
If A gives B a start of d meters and they finish together:
A runs L while B runs (L-d). Speed ratio = L:(L-d).
If A gives B a start of t seconds and they finish together:
B's time = Tₐ + t. Distance same (L).
Speed ratio = Tᵦ/Tₐ = (Tₐ+t)/Tₐ.

**Three-person race problems (Mains favorite):**
In a km race, A gives B a start of 50m, B gives C a start of 40m. What start should A give C?
When A does 1000, B does 950. When B does 1000, C does 960.
When B does 950, C does 950 × 960/1000 = 912 m. A gives C a start of 88 m.`
  },
  {
    title: "Escalator, Travelator & Moving Platform",
    content: `**Escalator problems (frequently asked in Mains):**
If a person takes N steps to climb a stationary escalator, and the escalator moves at E steps/min, while the person climbs at P steps/min:

Total steps visible = N (this is constant).
When both work together (person walks up moving escalator):
N = (P + E) × T₁ where T₁ = time taken
When person walks down a moving-up escalator:
Steps covered by person in time T₂ = P × T₂
Steps covered by escalator = E × T₂
For the person to come down: P × T₂ - E × T₂ = N → T₂ = N/(P-E)

**Finding total steps:**
If a man takes 30 steps to go up and the escalator takes 60 sec to carry him up standing:
Let escalator speed = E steps/sec, man speed = M steps/sec.
When walking up: (M + E) × t₁ = N, and M × t₁ = 30
When standing: E × 60 = N
From these: N = 30 + E × t₁ and N = 60E
So t₁ = 30/M... need more info or ratio.

**Standard problem type:** Person takes n₁ steps walking up and n₂ steps walking down on a moving-up escalator.
n₁ steps up: (P + E) × n₁/P = N → N = n₁(P+E)/P
n₂ steps down: (P - E) × n₂/P = N → N = n₂(P-E)/P
From these two: n₁(P+E) = n₂(P-E)
Solve for P/E ratio, then N.

**Moving walkway (travelator):**
Same concept as boats/streams. Walking speed = W, travelator speed = T.
Walking with travelator: Effective = W + T
Walking against: Effective = W - T`
  },
  {
    title: "Clock Problems — Beyond Basics",
    content: `**Minute hand gains on hour hand:**
Relative speed = 5.5°/min. In 1 hour, minute hand gains 330° on hour hand.

**Number of times hands are at angle θ in 12 hours:**
For 0° < θ < 180°: 22 times
For θ = 0° (overlap): 11 times
For θ = 180° (opposite): 11 times
For θ = 90° (right angle): 22 times

**Faulty clocks:**
If a clock gains x minutes per hour:
In t actual hours, clock shows t × (60+x)/60 hours.
If a clock loses x minutes per hour:
In t actual hours, clock shows t × (60-x)/60 hours.

**Two faulty clocks showing same time again:**
Clock A gains a min/hr, Clock B loses b min/hr.
Relative gain = (a+b) min per hour.
They show same time when one gains 12 hours (720 min) over the other.
Time = 720/(a+b) hours × 60.

**Mirror image of clock:**
Time in mirror = 11:60 - actual time (for analog).
Example: Actual 3:20 → Mirror shows 11:60 - 3:20 = 8:40.

**Mains-level clock problem:**
A clock set right at 8 AM. It gains 10 min in 24 hours. What is the true time when the clock shows 6 PM the next day?
Clock shows 34 hours elapsed (8 AM to 6 PM next day).
In 24 real hours, clock runs 24 hr 10 min = 1450 min.
If clock shows 34 hours = 2040 min:
Real time = 2040 × 1440/1450 = 2025.93 min = 33 hr 45.93 min after 8 AM
= 5:45:56 PM (approximately)`
  },
  {
    title: "Special Concepts — Mains Level",
    content: `**Stoppage time (Mains favorite):**
A bus without stoppage travels at S₁ km/hr and with stoppages at S₂ km/hr.
Stoppage time per hour = (S₁ - S₂)/S₁ hours = (S₁ - S₂)/S₁ × 60 minutes.

**Speed increase to cover same distance in less time:**
If reducing time by t hours requires speed increase of ΔS:
Original speed × Original time = New speed × (Original time - t)
S × T = (S + ΔS)(T - t)

**Meeting and crossing problems — person between two trains:**
A person walks between two cities. A bus runs between the same two cities at regular intervals (every h hours). If the person meets a bus every t₁ minutes and is overtaken by a bus every t₂ minutes:
Let bus speed = B, person speed = P, interval = h hours.
Distance between consecutive buses = B × h.
Relative speed (opposite) = B + P → t₁ = Bh/(B+P)
Relative speed (same) = B - P → t₂ = Bh/(B-P)
From these: 1/t₁ + 1/t₂ = 2/h (if P is given in same unit as B)
Actually: 2B = Bh(1/t₁ + 1/t₂)... Use the relation:
B/P = (t₂ + t₁)/(t₂ - t₁) (same as boats and streams!)

**Two people meeting multiple times between A and B:**
If A and B start simultaneously from P and Q, keep shuttling between P and Q:
For the Nth meeting, total distance = (2N-1) × PQ.

**Speed, time, distance with ratios (Mains shortcut):**
If S₁:S₂ = a:b and they travel for the same time, D₁:D₂ = a:b.
If S₁:S₂ = a:b and they travel the same distance, T₁:T₂ = b:a.
If D₁:D₂ = p:q and T₁:T₂ = m:n, then S₁:S₂ = pn:qm.`
  },
  {
    title: "Shortcut Methods for Competitive Exams",
    content: `**Constant Product Rule (when D is constant):**
If speed changes from S to S', and S × T = S' × T':
% change in T ≈ -% change in S / (1 + % change in S/100)
Quick: If speed ↑ by 1/n, time ↓ by 1/(n+1). If speed ↓ by 1/n, time ↑ by 1/(n-1).

**Example:** Speed increases by 25% (= 1/4). Time decreases by 1/5 = 20%.
Speed decreases by 20% (= 1/5). Time increases by 1/4 = 25%.

**Alligation in Speed-Time problems:**
If a journey has two parts with speeds S₁ and S₂, and average speed is Sₐᵥ:
Ratio of times = (S₂ - Sₐᵥ):(Sₐᵥ - S₁) — direct alligation on speeds gives TIME ratio.
Ratio of distances = S₁(S₂ - Sₐᵥ) : S₂(Sₐᵥ - S₁)

**Zigzag/Return journey:**
If a person travels from A to B at speed S₁ and returns at S₂:
Average speed (round trip) = 2S₁S₂/(S₁+S₂)
This is independent of the distance AB.

**Catching up after wrong direction:**
A starts towards B (correct direction) and C starts towards opposite direction at speed Sc. After t minutes, C realizes and turns back at same/different speed.
Extra distance wasted by C = 2 × Sc × t (if same speed back).
Time lost = 2t (if same speed) or 2 × Sc × t / S'c (if different speed back).

**Mains essential — Speed in ratio, time in ratio:**
If two people have speeds in ratio a:b:
- For same distance: times are in ratio b:a
- For same time: distances are in ratio a:b
- If person A covers distance D in time T, person B covers D in time T×a/b`
  }
];

export const formulas = [
  { name: "Proportionality (D const)", formula: "S₁/S₂ = T₂/T₁", note: "Speed & Time inversely proportional when distance is fixed" },
  { name: "Speed ↑ by 1/n", formula: "Time ↓ by 1/(n+1)", note: "Constant product rule shortcut" },
  { name: "Speed ↓ by 1/n", formula: "Time ↑ by 1/(n-1)", note: "Inverse constant product" },
  { name: "Late/Early distance", formula: "D = S₁S₂(t₁+t₂)/(S₂-S₁)", note: "t₁ = late time, t₂ = early time" },
  { name: "Fraction speed change", formula: "New time = Old time × (old speed/new speed)", note: "Direct ratio application" },
  { name: "Avg Speed (n equal parts)", formula: "n / (1/S₁ + 1/S₂ + ... + 1/Sₙ)", note: "Harmonic mean for equal distance parts" },
  { name: "Avg Speed (weighted)", formula: "(D₁+D₂)/(D₁/S₁ + D₂/S₂)", note: "Most general formula" },
  { name: "Meeting point from P", formula: "D × Sₐ/(Sₐ + Sᵦ)", note: "Objects from opposite ends" },
  { name: "Nth meeting distance", formula: "Total covered = (2N-1) × D", note: "Shuttling between endpoints" },
  { name: "Train crosses moving person", formula: "T = L/(Sₜ ± Sₚ)", note: "± based on direction" },
  { name: "Train length from pole + platform", formula: "L = P × t₁/(t₂ - t₁)", note: "t₁ = pole time, t₂ = platform time, P = platform length" },
  { name: "Speed from pole + platform", formula: "S = P/(t₂ - t₁)", note: "Platform length ÷ time difference" },
  { name: "Boat round trip speed", formula: "Effective = (B² - R²)/B", note: "Always less than still water speed" },
  { name: "Boat time ratio (same D)", formula: "T_up/T_down = (B+R)/(B-R)", note: "Upstream takes longer" },
  { name: "B/R from time", formula: "B/R = (t₂+t₁)/(t₂-t₁)", note: "t₁=downstream, t₂=upstream time for same distance" },
  { name: "Man drops object in river", formula: "Returns to object after 2t", note: "t = time before turning back; river speed irrelevant" },
  { name: "Circular track meetings (same dir)", formula: "Distinct points = |p - q|", note: "Speed ratio p:q (coprime)" },
  { name: "Circular track meetings (opp dir)", formula: "Distinct points = p + q", note: "Speed ratio p:q (coprime)" },
  { name: "Race beat conversion", formula: "Sₐ:Sᵦ = L:(L-d)", note: "A beats B by d meters in L meter race" },
  { name: "Three-person race", formula: "A beats C by: L - (L-d₁)(L-d₂)/L", note: "A beats B by d₁, B beats C by d₂" },
  { name: "Stoppage time per hour", formula: "(S₁-S₂)/S₁ × 60 min", note: "S₁ = without stops, S₂ = with stops" },
  { name: "Alligation on speeds", formula: "T₁:T₂ = (S₂-Sₐᵥ):(Sₐᵥ-S₁)", note: "Gives TIME ratio, not distance" },
  { name: "Clock hands at angle θ", formula: "t = 2/11 × (30h ± θ) min", note: "Two solutions per hour (± gives both)" },
  { name: "Faulty clocks sync", formula: "Time = 720/(gain+loss) hours", note: "Minutes gained/lost per hour" },
  { name: "Mirror clock time", formula: "11:60 - actual time", note: "For analog clock mirror image" },
  { name: "Escalator total steps", formula: "N = steps_taken × (1 + E/P)", note: "E = escalator speed, P = person speed" },
  { name: "Speed ratio from meeting", formula: "S₁/S₂ = √(t₂/t₁)", note: "t₁, t₂ = remaining times after meeting" },
  { name: "Bus interval problem", formula: "B/P = (t₂+t₁)/(t₂-t₁)", note: "t₁ = oncoming, t₂ = overtaking interval" },
];

export const sampleQuestions = [
  {
    id: 1,
    difficulty: "Medium",
    question: "A man walking at 3/4 of his usual speed reaches his office 20 minutes late. If he had walked at 5/4 of his usual speed, how many minutes early would he have been?",
    solution: `Speed ratio (new : usual) = 3/4 : 1 = 3:4
Time ratio (new : usual) = 4:3
Extra time = 4-3 = 1 part = 20 min. Usual time = 3 × 20 = 60 min.

Now at 5/4 of usual speed:
Speed ratio (new : usual) = 5/4 : 1 = 5:4
Time ratio (new : usual) = 4:5
New time = 60 × 4/5 = 48 min. Usual time = 60 min.
Early by = 60 - 48 = **12 minutes**.

**Answer: 12 minutes early**`,
    answer: "12 minutes early"
  },
  {
    id: 2,
    difficulty: "Medium",
    question: "A train passes a pole in 15 seconds and a 450 m long platform in 45 seconds. Find the length of the train and its speed.",
    solution: `Let length of train = L, speed = S.
Passing pole: L/S = 15 → L = 15S ... (i)
Passing platform: (L + 450)/S = 45 → L + 450 = 45S ... (ii)

From (i) and (ii): 15S + 450 = 45S → 30S = 450 → S = 15 m/s
L = 15 × 15 = 225 m
Speed in km/hr = 15 × 18/5 = 54 km/hr

**Answer: Length = 225 m, Speed = 54 km/hr (15 m/s)**`,
    answer: "L = 225 m, S = 54 km/hr"
  },
  {
    id: 3,
    difficulty: "Hard",
    question: "Two trains A and B start simultaneously from stations P and Q towards each other. After meeting, A takes 4 hours 48 minutes and B takes 3 hours 20 minutes to reach their destinations. If A's speed is 45 km/hr, find B's speed.",
    solution: `Using the formula: S₁/S₂ = √(t₂/t₁)
where t₁ = A's remaining time = 4 hr 48 min = 24/5 hr
t₂ = B's remaining time = 3 hr 20 min = 10/3 hr

45/Sᵦ = √(t₂/t₁) = √((10/3)/(24/5)) = √(50/72) = √(25/36) = 5/6

Sᵦ = 45 × 6/5 = **54 km/hr**

**Verification:** Ratio of speeds = 45:54 = 5:6. Ratio of remaining times should be 6²:5² = 36:25.
t₁ = 24/5, t₂ = 10/3. Ratio = (24/5):(10/3) = 72:50 = 36:25 ✓

**Answer: B's speed = 54 km/hr**`,
    answer: "54 km/hr"
  },
  {
    id: 4,
    difficulty: "Hard",
    question: "A boat can travel 20 km downstream in the same time it takes to travel 12 km upstream. If the speed of the stream is 4 km/hr, find the speed of the boat in still water and the time for a round trip of 20 km each way.",
    solution: `Downstream distance : Upstream distance = 20:12 = 5:3
Since time is same: (B+R)/(B-R) = 5/3

Let B+R = 5k, B-R = 3k → B = 4k, R = k
Given R = 4 → k = 4 → B = 16 km/hr

Downstream speed = 16+4 = 20 km/hr
Upstream speed = 16-4 = 12 km/hr

Round trip time for 20 km each way:
= 20/20 + 20/12 = 1 + 5/3 = 8/3 hours = **2 hours 40 minutes**

**Answer: B = 16 km/hr, Round trip = 2 hr 40 min**`,
    answer: "B = 16 km/hr, 2 hr 40 min"
  },
  {
    id: 5,
    difficulty: "Hard",
    question: "In a 1500 m race, A beats B by 150 m and A beats C by 250 m. By how many meters does B beat C in a 1500 m race? (Assume all run at constant speeds)",
    solution: `When A finishes 1500 m:
B has run 1500 - 150 = 1350 m
C has run 1500 - 250 = 1250 m

Speed ratios: Sₐ:Sᵦ = 1500:1350 = 10:9
Sₐ:Sc = 1500:1250 = 6:5
Therefore Sᵦ:Sc = (9/10):(5/6) = 54:50 = 27:25

In a 1500 m race, when B finishes 1500 m:
C has run 1500 × 25/27 = 1250/0.9 = 1388.89 m

Wait, let me recalculate:
Sᵦ/Sc = (Sᵦ/Sₐ) × (Sₐ/Sc) = (9/10) × (6/5) = 54/50 = 27/25

When B runs 1500, C runs 1500 × 25/27 = 37500/27 = 1388.89 m

B beats C by 1500 - 1388.89 = **111.11 m ≈ 111⅑ m**

**Answer: 111⅑ meters (1000/9 m)**`,
    answer: "111⅑ m (1000/9 m)"
  },
  {
    id: 6,
    difficulty: "Hard",
    question: "A, B, and C start running simultaneously from the same point on a circular track of 360 m. A runs at 6 m/s, B at 4 m/s, and C at 3 m/s, all in the same direction. When will all three meet for the first time?",
    solution: `A and B: A gains on B at 6-4 = 2 m/s. First meeting = 360/2 = 180 sec.
A and C: A gains on C at 6-3 = 3 m/s. First meeting = 360/3 = 120 sec.

All three meet at LCM(180, 120) = 360 seconds.

**Verification at t = 360 sec:**
A covers = 6 × 360 = 2160 m = 6 rounds
B covers = 4 × 360 = 1440 m = 4 rounds
C covers = 3 × 360 = 1080 m = 3 rounds
All at starting point ✓ (they meet at the starting point itself)

**Answer: 360 seconds (6 minutes)**`,
    answer: "360 seconds"
  },
  {
    id: 7,
    difficulty: "Medium",
    question: "A person covers first 1/3 of the journey at a speed of 10 km/hr, next 1/3 at 20 km/hr, and the last 1/3 at 60 km/hr. Find the average speed for the entire journey.",
    solution: `For equal distances, Average Speed = Harmonic Mean:
Avg = 3/(1/10 + 1/20 + 1/60)
= 3/(6/60 + 3/60 + 1/60)
= 3/(10/60)
= 3 × 60/10
= **18 km/hr**

**Important:** If you took arithmetic mean: (10+20+60)/3 = 30 km/hr — WRONG!
The harmonic mean is always ≤ arithmetic mean, and the gap is large when speeds vary widely.

**Answer: 18 km/hr**`,
    answer: "18 km/hr"
  },
  {
    id: 8,
    difficulty: "Hard",
    question: "A man drops a ball in a river from a boat and continues rowing downstream for 30 minutes. He then turns around and rows back upstream. How far downstream from the drop point does he pick up the ball?",
    solution: `**This is a classic trick question.**

Let boat speed in still water = B, river speed = R.
Downstream speed = B + R, Upstream speed = B - R.

After dropping the ball, the man rows downstream for 30 min.
Distance covered by man = (B+R) × 30
Distance covered by ball (floating with river) = R × 30

Gap between man and ball = B × 30 (only the man's own speed creates the gap).

Now man turns back. Relative speed of man approaching ball = (B-R) - (-R)...
Actually, both man and ball are in the river's frame. In the river's frame, the ball is stationary and the man moves at speed B away for 30 min, then at speed B towards it. He takes exactly **30 min** to return to the ball.

Total time since drop = 30 + 30 = 60 minutes.
Ball has floated downstream for 60 minutes.
Distance of ball from drop point = **R × 60 = 60R**

But we aren't given R! The answer is: the ball is picked up **60R minutes worth of river distance downstream**, which equals the distance the river flows in 1 hour.

**Key insight:** The time to return to the ball equals the time spent going away, regardless of river speed.

**Answer: The ball is picked up at a distance = (River speed × 1 hour) from the drop point. If river speed = v km/hr, distance = v km.**`,
    answer: "River speed × 60 min downstream"
  }
];


export const practiceQuestions = [
  {
    "id": 1,
    "question": "A motorcycle covered the first 60 km of its journey at an average speed of 40 km/h. The speed of the motorcycle for covering the rest of the journey, i.e. 90 km, was 45 km/h. During the whole journey, the overall average speed of the motorcycle was:",
    "options": [
      "42km/h",
      "42 1/2 km/h",
      "42 1/7 km/h",
      "42 6/7 km/h"
    ],
    "correct": 3,
    "answer": "42 6/7 km/h",
    "solution": "First part: 60 km at 40 km/h takes 60/40 = 1.5 h.\nSecond part: 90 km at 45 km/h takes 90/45 = 2 h.\nTotal distance = 60 + 90 = 150 km; total time = 3.5 h.\nAverage speed = 150/3.5 = 300/7 = 42 6/7 km/h.",
    "exam": "CHSL - 1 July 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 2,
    "question": "A man walking at the speed of 5 km/h covers a certain distance in 3 hours 45 minutes. If he covers the same distance by a cycle in 2 hours 10 minutes, then the speed of the cycle in km/h is:",
    "options": [
      "7 16/26",
      "9 11/26",
      "8 17/26",
      "5 11/26"
    ],
    "correct": 2,
    "answer": "8 17/26",
    "solution": "Walking at 5 km/h for 3 h 45 min (3.75 h) covers 5 × 3.75 = 18.75 km.\nThe same 18.75 km is cycled in 2 h 10 min = 13/6 h.\nCycling speed = 18.75 ÷ 13/6 = 112.5/13 = 225/26 km/h.\n225/26 = 8 17/26 km/h.",
    "exam": "CHSL - 1 July 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 3,
    "question": "A person drives 110 miles at 55 miles per hour, he drives the next 120 miles at 60 miles per hour, and then he drives the next 60 miles in an hour. What is his average speed for the entire journey in miles per hour?",
    "options": [
      "58",
      "55",
      "63",
      "60"
    ],
    "correct": 0,
    "answer": "58",
    "solution": "Times: 110/55 = 2 h, 120/60 = 2 h, and 60 miles in 1 h.\nTotal distance = 110 + 120 + 60 = 290 miles.\nTotal time = 2 + 2 + 1 = 5 h.\nAverage speed = 290/5 = 58 miles/h.",
    "exam": "CHSL - 1 July 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 4,
    "question": "Ram traveled an equal distance with the speed of 40 km/hr, 45 km/h, and 60 km/hr. What is the average speed of Ram during the whole journey? Correct to two decimal places.",
    "options": [
      "66.94 km/hr",
      "94.66km/hr",
      "64.96km/hr",
      "46.96km/hr"
    ],
    "correct": 3,
    "answer": "46.96km/hr",
    "solution": "Equal distances at 40, 45 and 60 km/h; take each part = 120 km (total 360 km).\nTimes: 120/40 = 3 h, 120/45 = 2.667 h, 120/60 = 2 h.\nTotal time = 7.667 h.\nAverage speed = 360/7.667 = 1080/23 ≈ 46.96 km/h.",
    "exam": "CHSL - 1 July 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 5,
    "question": "A bus covers the first 50 km of its journey in 40 minutes and covers the remaining 75 km in 40 minutes. What is the average speed (in km/h) of the bus?",
    "options": [
      "101.25",
      "105 3/4",
      "93 3/4",
      "950.25"
    ],
    "correct": 2,
    "answer": "93 3/4",
    "solution": "Distances 50 km and 75 km, each taking 40 minutes.\nTotal distance = 125 km; total time = 80 min = 4/3 h.\nAverage speed = 125 × 3/4 = 375/4 = 93 3/4 km/h.",
    "exam": "CPO - 27 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 6,
    "question": "R reaches office from home in 30 minutes and comes back in 20 minutes. The distance to his office from home is 12.5 km. What is his average speed (in km/h) from home to office and then back home?",
    "options": [
      "30",
      "60",
      "25",
      "20"
    ],
    "correct": 0,
    "answer": "30",
    "solution": "Total distance = 12.5 + 12.5 = 25 km.\nTotal time = 20 + 30 = 50 min = 5/6 h.\nAverage speed = 25 ÷ 5/6 = 30 km/h.",
    "exam": "CPO - 27 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 7,
    "question": "Two cars run to a place at the speeds of 45 km/h and 55 km/h, respectively. If the second car takes 40 minutes less than the first for the journey, then what is the length of the journey (in km)?",
    "options": [
      "180",
      "65",
      "165",
      "99"
    ],
    "correct": 2,
    "answer": "165",
    "solution": "Let the journey be x km; car speeds are 45 and 55 km/h.\nThe faster car takes 40 min = 2/3 h less: x/45 − x/55 = 2/3.\nx(11 − 9)/495 = 2/3, so 2x/495 = 2/3.\nx = 495/3 = 165 km.",
    "exam": "CPO - 27 Jun 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 8,
    "question": "S drives his car and covers 37 km and 500 m in 90 minutes. What is his average speed (in km/h)?",
    "options": [
      "25",
      "20",
      "40",
      "22.5"
    ],
    "correct": 0,
    "answer": "25",
    "solution": "Distance = 37.5 km, time = 90 min = 1.5 h.\nAverage speed = 37.5/1.5 = 25 km/h.",
    "exam": "CPO - 28 Jun 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 9,
    "question": "A car covers 20 km in the first quarter of an hour, 25 km in the second quarter of that hour and 15 km in the third quarter. The average speed of the car (in km/h) over the entire journey is:",
    "options": [
      "80",
      "70",
      "65",
      "75"
    ],
    "correct": 0,
    "answer": "80",
    "solution": "Distances in three successive 15-minute spells: 20, 25 and 15 km.\nTotal distance = 60 km in 45 min = 0.75 h.\nAverage speed = 60/0.75 = 80 km/h.",
    "exam": "CPO - 27 Jun 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 10,
    "question": "A person covers 11 km with a speed of 7 km/h, 25 km with a speed of 10 km/h and 30 km with a speed of 20 km/h. What is the average speed of the person?",
    "options": [
      "11 9/13 km/h",
      "11 7/13 km/h",
      "11 11/13 km/h",
      "11 10/13 km/h"
    ],
    "correct": 2,
    "answer": "11 11/13 km/h",
    "solution": "Times: 11/7 h, 25/10 = 2.5 h, 30/20 = 1.5 h.\nTotal time = 11/7 + 4 = 39/7 h.\nTotal distance = 11 + 25 + 30 = 66 km.\nAverage speed = 66 × 7/39 = 154/13 = 11 11/13 km/h.",
    "exam": "CPO - 28 Jun 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 11,
    "question": "Two towns P and Q are 275 km apart. A motorcycle rider starts from P towards Q at 10:00 a.m. at the speed of 25 km/h. Another rider starts from Q towards P at 12 noon on the same day at the speed of 20 km/h. At what time will they cross each other?",
    "options": [
      "1:15 p.m.",
      "3:00 p.m.",
      "4:30 p.m.",
      "5:00 p.m."
    ],
    "correct": 3,
    "answer": "5:00 p.m.",
    "solution": "First rider (25 km/h) rides alone from 10 a.m. to 12 noon: 25 × 2 = 50 km.\nGap left at noon = 275 − 50 = 225 km.\nMoving towards each other, relative speed = 25 + 20 = 45 km/h.\nTime to meet = 225/45 = 5 h after noon, i.e. 5:00 p.m.",
    "exam": "CPO - 28 Jun 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 12,
    "question": "Ramesh starts from a place J and reaches the place K in 28 hours. He travels 2/5 distance at the speed of 10 km/hr and the remaining distance at the speed of 20 km/hr. What is the distance between J and K?",
    "options": [
      "600 km",
      "480 km",
      "320 km",
      "400 km"
    ],
    "correct": 3,
    "answer": "400 km",
    "solution": "Let total distance = x km.\nTime for 2/5 of it at 10 km/h = (2x/5)/10 = 2x/50.\nTime for 3/5 of it at 20 km/h = (3x/5)/20 = 3x/100.\n2x/50 + 3x/100 = 28, so 7x/100 = 28.\nx = 400 km.",
    "exam": "GD Con - 29 Feb 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 13,
    "question": "A man travelled four equal distances of 7 km at the speeds of 8 km/hr, 16 km/hr, 24 km/hr and 32 km/hr respectively. What is his average speed?",
    "options": [
      "374/25 km/hr",
      "396/25 km/hr",
      "352/25 km/hr",
      "384/25 km/hr"
    ],
    "correct": 3,
    "answer": "384/25 km/hr",
    "solution": "Total distance = 4 × 7 = 28 km, in four 7 km parts at 8, 16, 24, 32 km/h.\nTotal time = 7/8 + 7/16 + 7/24 + 7/32 = (84 + 42 + 28 + 21)/96 = 175/96 h.\nAverage speed = 28 ÷ 175/96 = 28 × 96/175 = 384/25 km/h.",
    "exam": "GD Con - 29 Feb 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 14,
    "question": "Aman walks at 5 km/hr and reaches his school 28 minutes late. If he walks at 8 km/hr, then he reaches 35 minutes before the scheduled time. What is the distance from his school to his house?",
    "options": [
      "14 km",
      "12 km",
      "10 km",
      "16 km"
    ],
    "correct": 0,
    "answer": "14 km",
    "solution": "Let distance = D km. At 5 km/h he is 28 min late; at 8 km/h he is 35 min early.\nDifference in times = 28 + 35 = 63 min = 21/20 h.\nD/5 − D/8 = 21/20, so 3D/40 = 21/20.\nD = 14 km.",
    "exam": "GD Con - 29 Feb 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 15,
    "question": "Vipin travels one-third of the distance of a journey at a speed of 30 km/h and the remaining distance at a speed of 40 km/h. If he took a total of 12 hours to complete the journey, what was the total distance (in km) of the journey?",
    "options": [
      "432",
      "450",
      "445",
      "412"
    ],
    "correct": 0,
    "answer": "432",
    "solution": "Let total distance = D km; total time 12 h.\nTime for D/3 at 30 km/h = D/90; time for 2D/3 at 40 km/h = D/60.\nD/90 + D/60 = 12, so 5D/180 = 12.\nD = 432 km.",
    "exam": "CGL Tier II - 26 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 16,
    "question": "As part of his journey, a person travels 120 km at 80 km/h, the next 100 km at 40 km/h, and comes back to the starting point at 75 km/h. The average speed of the person throughout the journey (approximately) is:",
    "options": [
      "63.46 km/h",
      "58.74 km/h",
      "68.15 km/h",
      "49.58 km/h"
    ],
    "correct": 0,
    "answer": "63.46 km/h",
    "solution": "Times: 120/80 = 1.5 h, 100/40 = 2.5 h, 220/75 ≈ 2.933 h.\nTotal time ≈ 6.933 h; total distance = 120 + 100 + 220 = 440 km.\nAverage speed = 440/6.933 ≈ 63.46 km/h.",
    "exam": "CGL - 14 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 17,
    "question": "Jehangir had to cover a distance of 90 km in an hour. During the first 25 minutes, he travelled at a speed of 15.2 metres per second. How many metres did Jehangir cover per second during the remaining period to reach his destination just on time?",
    "options": [
      "30.8",
      "32.5",
      "32",
      "31.2"
    ],
    "correct": 2,
    "answer": "32",
    "solution": "First 25 min at 15.2 m/s: 25 × 60 × 15.2 = 22800 m = 22.8 km.\nRemaining distance = 90 − 22.8 = 67.2 km = 67200 m.\nTime left = 35 min = 2100 s.\nRequired speed = 67200/2100 = 32 m/s.",
    "exam": "CGL - 14 July 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 18,
    "question": "A man is walking at a speed of 14 km/h. After every km, he takes rest for 7 minutes. How much time will he take to cover a distance of 7 km?",
    "options": [
      "1 1/5 hours",
      "2 1/3 hours",
      "1 1/3 hours",
      "1/5 hours"
    ],
    "correct": 0,
    "answer": "1 1/5 hours",
    "solution": "Walking time without rest: 7 km at 14 km/h = 1/2 h = 30 min.\nRests come after each km except the last: 7 − 1 = 6 rests.\nRest time = 6 × 7 = 42 min.\nTotal = 30 + 42 = 72 min = 6/5 h = 1 1/5 hours.",
    "exam": "CGL - 17 July 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 19,
    "question": "A part of a journey is covered in 37.5 minutes at 90 km/h and the remaining part in 14 minutes at 80 km/h. The total distance (in km) of the journey is:",
    "options": [
      "76 5/12",
      "62 11/12",
      "78 5/12",
      "74 11/12"
    ],
    "correct": 3,
    "answer": "74 11/12",
    "solution": "First part: 90 km/h for 37.5 min = 90 × 37.5/60 = 56.25 km.\nSecond part: 80 km/h for 14 min = 80 × 14/60 = 56/3 ≈ 18.67 km.\nTotal = 56.25 + 18.67 = 74.9167 km = 74 11/12 km.",
    "exam": "CGL - 17 July 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 20,
    "question": "Sudhin cycled at 8.5 km/h for 4 hours, then took an auto and traveled at 20 km/h for 1.5 hours, and then walked at 4 km/h for y hours. If Sudhin's overall average speed for the entire journey was 10 km/h, what is the value of y?",
    "options": [
      "2",
      "1.25",
      "1.5",
      "1.75"
    ],
    "correct": 2,
    "answer": "1.5",
    "solution": "Let the last part last y hours at 4 km/h.\nDistance = 8.5 × 4 + 20 × 1.5 + 4y = 64 + 4y; time = 4 + 1.5 + y = 5.5 + y.\nAverage 10 km/h: 64 + 4y = 10(5.5 + y) = 55 + 10y.\n6y = 9, so y = 1.5 hours.",
    "exam": "CGL - 18 July 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 21,
    "question": "On day one, with speed v, R covers a distance x, in t time. On the next day, he covers a distance 2.5x in 0.75t time. What is his speed the next day?",
    "options": [
      "3.5v",
      "(10/3)v",
      "4.5v",
      "(5/3)v"
    ],
    "correct": 1,
    "answer": "(10/3)v",
    "solution": "Day one: speed v = x/t.\nDay two: distance 2.5x in time 0.75t.\nNew speed = 2.5x/0.75t = (10/3)(x/t).\nNew speed = (10/3)v.",
    "exam": "CGL - 19 July 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 22,
    "question": "A man drives his car for 24 km at a speed of 48 km/h, and for the next 1.5 hours he drives at a speed of 80 km/h. Find his average speed (in km/h) for the entire journey.",
    "options": [
      "64",
      "72",
      "68",
      "75"
    ],
    "correct": 1,
    "answer": "72",
    "solution": "First part: 24 km at 48 km/h takes 0.5 h.\nSecond part: 1.5 h at 80 km/h covers 120 km.\nTotal distance = 144 km; total time = 2 h.\nAverage speed = 144/2 = 72 km/h.",
    "exam": "CGL - 19 July 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 23,
    "question": "Ram rides at the rate of 36 km/h but stops for five minutes to take a drink at the end of every 10 km. Find the time that Ram will take to cover a distance of 84 km.",
    "options": [
      "180 minutes",
      "60 minutes",
      "220 minutes",
      "120 minutes"
    ],
    "correct": 0,
    "answer": "180 minutes",
    "solution": "Riding time for 84 km at 36 km/h = 84/36 h = 140 min.\nStops are made after every 10 km: at 10, 20, ..., 80 km, i.e. 8 stops.\nStop time = 8 × 5 = 40 min.\nTotal time = 140 + 40 = 180 minutes.",
    "exam": "CGL - 20 July 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 24,
    "question": "The distance between two towns is covered in 7 hours and 30 minutes at the speed of 72 km/h. The time saved if the speed is increased by 25% is:",
    "options": [
      "1 hour 36 minutes",
      "1 hour 50 minutes",
      "1 hour 30 minutes",
      "1 hour 20 minutes"
    ],
    "correct": 2,
    "answer": "1 hour 30 minutes",
    "solution": "Distance = 72 × 7.5 = 540 km.\nNew speed after 25% increase = 72 × 1.25 = 90 km/h.\nNew time = 540/90 = 6 h.\nTime saved = 7.5 − 6 = 1.5 h = 1 hour 30 minutes.",
    "exam": "CGL - 21 July 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 25,
    "question": "Anuj and Anup have to travel from place A to place B in their respective cars. Anuj is driving at 70 km/h, and takes 3 halts of 10 minutes each, while Anup is driving at 80 km/h and takes 4 halts of 15 minutes each. The time taken by Anup to reach Place B, if Anuj takes 8.5 hours, is:",
    "options": [
      "8 hours",
      "7 hours",
      "4 hours",
      "6 hours"
    ],
    "correct": 0,
    "answer": "8 hours",
    "solution": "Anuj's halts: 3 × 10 = 30 min, so his moving time = 8.5 − 0.5 = 8 h.\nDistance AB = 70 × 8 = 560 km.\nAnup's moving time = 560/80 = 7 h.\nAnup's halts: 4 × 15 = 60 min = 1 h.\nAnup's total time = 7 + 1 = 8 hours.",
    "exam": "CGL - 21 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 26,
    "question": "Anand covers a certain distance in the first lag of 5 hours at the speed of 50 km/h. In the second lag, he increased the speed by 20% due to which he covered 20% more distance than that of the first lag. He covered the third lag at the average speed of the first two lags and covered 10% extra distance than that of the second lag distance. How much total time (in hours) did he take to complete all three lags?",
    "options": [
      "16",
      "15",
      "18",
      "14"
    ],
    "correct": 0,
    "answer": "16",
    "solution": "Lap 1: 50 km/h for 5 h gives 250 km.\nLap 2: speed 20% more = 60 km/h, distance 20% more = 300 km, time = 300/60 = 5 h.\nLap 3: speed = average of 50 and 60 = 55 km/h, distance 10% more than lap 2 = 330 km, time = 330/55 = 6 h.\nTotal time = 5 + 5 + 6 = 16 hours.",
    "exam": "CGL - 21 July 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 27,
    "question": "Raghav covers a distance of 3300 m in 45 minutes. What is his speed (in km/h)?",
    "options": [
      "5",
      "4.4",
      "2.25",
      "3.75"
    ],
    "correct": 1,
    "answer": "4.4",
    "solution": "Distance = 3300 m = 3.3 km; time = 45 min = 3/4 h.\nSpeed = 3.3 ÷ 3/4 = 4.4 km/h.",
    "exam": "CGL - 21 July 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 28,
    "question": "A person covers 1/4 of his journey at the speed of 25 km/h, 1/2 of the journey at 40 km/h and the remaining at the speed of 50 km/h. Find his average speed per hour for the whole journey (in km/h).",
    "options": [
      "36 4/11",
      "34 4/11",
      "34 6/11",
      "36 6/11"
    ],
    "correct": 0,
    "answer": "36 4/11",
    "solution": "Take total journey = 400 units.\n1/4 of it (100) at 25 km/h takes 4 h; 1/2 of it (200) at 40 km/h takes 5 h.\nRemaining 100 at 50 km/h takes 2 h.\nTotal time = 11 h.\nAverage speed = 400/11 = 36 4/11 km/h.",
    "exam": "CHSL Tier II - 2 Nov 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 29,
    "question": "A boy covers a certain distance between his house and school on a cycle. Riding on an average speed of 15 km/h, he is late by 10 min. However, with an average speed of 20 km/h, he reaches the school 5 min earlier. Find the distance between his house and school.",
    "options": [
      "25 km",
      "20 km",
      "15 km",
      "30 km"
    ],
    "correct": 2,
    "answer": "15 km",
    "solution": "Let distance = D km. At 15 km/h he is 10 min late; at 20 km/h he is 5 min early.\nTime difference = 10 + 5 = 15 min = 1/4 h.\nD/15 − D/20 = 1/4, so D/60 = 1/4.\nD = 15 km.",
    "exam": "CHSL - 02 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 30,
    "question": "Mohan completed a certain journey by car. If he covered 30% of the distance at 90 km/h, 45% of the distance at 135 km/h and the remaining distance at 75 km/h. His average speed (in km/h) for the entire journey is:",
    "options": [
      "100",
      "90",
      "105",
      "95"
    ],
    "correct": 0,
    "answer": "100",
    "solution": "Take total distance = 100 units: 30 at 90 km/h, 45 at 135 km/h, remaining 25 at 75 km/h.\nTimes: 30/90 = 1/3, 45/135 = 1/3, 25/75 = 1/3.\nTotal time = 1 h.\nAverage speed = 100/1 = 100 km/h.",
    "exam": "CHSL - 03 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 31,
    "question": "Rajinder drives his car at an average speed of 40 km per hour to cover half of his total distance and thereafter he increases his speed to 60 km per hour. He covers his journey in 7 hours. What is the average speed of Rajinder in this journey?",
    "options": [
      "52 km per hour",
      "48 km per hour",
      "50 km per hour",
      "54 km per hour"
    ],
    "correct": 1,
    "answer": "48 km per hour",
    "solution": "Let each half be D km: first half at 40 km/h, second at 60 km/h, total 7 h.\nD/40 + D/60 = 7, so 5D/120 = 7.\nD = 168 km; total distance = 336 km.\nAverage speed = 336/7 = 48 km/h.",
    "exam": "CHSL - 03 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 32,
    "question": "A person walked from his house to a supermarket at the rate of 10 km/h and walked back at the rate of 5 km/h. For the whole journey, he took 1 hour 30 minutes. Find the distance from his house to the supermarket (in km).",
    "options": [
      "10",
      "5",
      "6",
      "8"
    ],
    "correct": 1,
    "answer": "5",
    "solution": "Going at 10 km/h and returning at 5 km/h, total time 3/2 h.\nAverage speed for the round trip = 2 × 10 × 5/(10 + 5) = 20/3 km/h.\nRound-trip distance = 20/3 × 3/2 = 10 km.\nOne-way distance = 10/2 = 5 km.",
    "exam": "CHSL - 04 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 33,
    "question": "If Aashima travels a certain distance with a speed of 80 km/h in 5 hours. Then how many hours (rounded off to 1 decimal point) approximately will she take to cover the same distance with a speed of 150 km/h?",
    "options": [
      "2.7 hours",
      "8.3 hours",
      "3 hours",
      "3.5 hours"
    ],
    "correct": 0,
    "answer": "2.7 hours",
    "solution": "Distance = 80 × 5 = 400 km.\nTime at 150 km/h = 400/150 = 2.67 h.\nThis is about 2.7 hours.",
    "exam": "CHSL - 04 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 34,
    "question": "A person crosses a 900-metre long street in 6 minutes. The speed of the person, in km/h, is:",
    "options": [
      "10",
      "9",
      "5",
      "8"
    ],
    "correct": 1,
    "answer": "9",
    "solution": "Distance = 900 m = 0.9 km; time = 6 min = 1/10 h.\nSpeed = 0.9 ÷ 1/10 = 9 km/h.",
    "exam": "CPO - 3 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 35,
    "question": "A tourist van travels the distance of 35 km from Dehradun to Mussoorie at an average speed of 36 km/h and returns at 60 km/h. What is the approximate average speed (in km/h) of the tourist van for the entire journey?",
    "options": [
      "48",
      "42",
      "45",
      "50"
    ],
    "correct": 2,
    "answer": "45",
    "solution": "Each way is 35 km: up at 36 km/h, back at 60 km/h.\nTotal time = 35/36 + 35/60 = 35 × 96/2160 = 14/9 h.\nAverage speed = 70 ÷ 14/9 = 45 km/h.\nCheck: 2 × 36 × 60/(36 + 60) = 45.",
    "exam": "CPO - 3 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 36,
    "question": "If a truck moves at a constant speed of 30 km/h for 1 kilometre and 45 km/h for the next 1 kilometre. What is the average speed of the truck?",
    "options": [
      "32 km/h",
      "36 km/h",
      "38 km/h",
      "34 km/h"
    ],
    "correct": 1,
    "answer": "36 km/h",
    "solution": "First 1 km at 30 km/h takes 1/30 h; next 1 km at 45 km/h takes 1/45 h.\nTotal time = 1/30 + 1/45 = 5/90 = 1/18 h.\nAverage speed = 2 ÷ 1/18 = 36 km/h.",
    "exam": "CPO - 3 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 37,
    "question": "A man runs for 40 km. The time taken by him in the first 10 km is twice the time taken by him in the second 10 km. The time taken in the third 10 km is half of the time taken in the fourth 10 km, and the time taken in the fourth 10 km is equal to the time taken in the first 10 km. If his speed in the first 10 km is 40 km/h, then what is the average speed for 40 km?",
    "options": [
      "50 km/h",
      "70/3 km/h",
      "160/3 km/h",
      "40 km/h"
    ],
    "correct": 2,
    "answer": "160/3 km/h",
    "solution": "Four 10 km stretches with times 2x, x, x, 2x (1st is twice the 2nd; 3rd is half the 4th, with 4th = 2x).\nFirst 10 km at 40 km/h takes 1/4 h, so 2x = 1/4 and x = 1/8.\nTotal time = 6x = 6/8 = 3/4 h.\nAverage speed = 40 ÷ 3/4 = 160/3 km/h.",
    "exam": "CPO - 3 Oct 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 38,
    "question": "A vehicle is going at one-fourth of its usual speed and it takes an extra 45 minutes to reach its destination. Its usual time to cover the same distance is:",
    "options": [
      "15 minutes",
      "10 minutes",
      "30 minutes",
      "20 minutes"
    ],
    "correct": 0,
    "answer": "15 minutes",
    "solution": "For a fixed distance, time is inversely proportional to speed.\nNew speed = 1/4 of usual speed, so new time = 4 × usual time.\nLet usual time = t; new time = 4t.\nExtra time: 4t − t = 3t = 45 min.\nt = 15 minutes.",
    "exam": "CPO - 04 Oct 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 39,
    "question": "A car, during its entire journey of 5 hours, travels the first 45 minutes at a certain speed, the next 75 minutes at a speed of 85 km/h, and the last 3 hours at a speed of 70 km/h. During its entire journey, the average speed of the car is found to be 73 km/h. What is the speed (in km/h) of the car during the first 45 minutes?",
    "options": [
      "65",
      "68",
      "62",
      "72"
    ],
    "correct": 0,
    "answer": "65",
    "solution": "Total time = 45 min + 75 min + 3 h = 5 h; average speed 73 km/h, so total distance = 73 × 5 = 365 km.\nDistance in 75 min at 85 km/h = 85 × 75/60 = 106.25 km.\nDistance in 3 h at 70 km/h = 210 km.\nDistance in first 45 min = 365 − 106.25 − 210 = 48.75 km.\nX = 48.75 ÷ (45/60) = 65 km/h.",
    "exam": "CPO - 04 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 40,
    "question": "Jimmy has to cover a distance of 88 km in 16 hours. If she covers half of the journey in 3/4 time, then what should be her speed to cover the remaining distance in the time left?",
    "options": [
      "12 km/h",
      "10 km/h",
      "11 km/h",
      "13 km/h"
    ],
    "correct": 2,
    "answer": "11 km/h",
    "solution": "Half the journey = 88/2 = 44 km, covered in 3/4 × 16 = 12 h.\nRemaining distance = 44 km; remaining time = 16 − 12 = 4 h.\nRequired speed = 44/4 = 11 km/h.",
    "exam": "CPO - 04 Oct 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 41,
    "question": "Julie and Soma start from the same point and walk in opposite directions. Julie walks 4 km/h faster than Soma. After 4 hours, they are 40 km apart. How fast did each walk?",
    "options": [
      "Julie - 8 km/h; Soma - 4 km/h",
      "Julie - 7 km/h; Soma - 3 km/h",
      "Julie - 9 km/h; Soma - 5 km/h",
      "Julie - 10 km/h; Soma - 6 km/h"
    ],
    "correct": 1,
    "answer": "Julie - 7 km/h; Soma - 3 km/h",
    "solution": "Let Julie's speed = J and Soma's = S (km/h).\nOpposite directions: J + S = 40/4 = 10.\nJulie is 4 km/h faster: J − S = 4.\nAdding: 2J = 14, so J = 7 km/h.\nS = 10 − 7 = 3 km/h.",
    "exam": "CPO - 05 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 42,
    "question": "A boy goes from home to school at a speed of 30 km/h and returns back at a speed of 70 km/h. What is his average speed for the journey?",
    "options": [
      "42 km/h",
      "48 km/h",
      "38 km/h",
      "36 km/h"
    ],
    "correct": 0,
    "answer": "42 km/h",
    "solution": "Same distance each way, so average speed = 2xy/(x + y).\nx = 30 km/h, y = 70 km/h.\nAverage = 2 × 30 × 70/100 = 4200/100 = 42 km/h.",
    "exam": "CPO - 05 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 43,
    "question": "A man covers a certain distance by bike. If he covers 25% of the distance at the speed of 25 km/h, 50% of the distance at the speed of 50 km/h, and the remaining distance at the speed of 12.5 km/h, find his average speed over the whole journey.",
    "options": [
      "20 km/h",
      "30 km/h",
      "25 km/h",
      "35 km/h"
    ],
    "correct": 2,
    "answer": "25 km/h",
    "solution": "Take total distance = 100 km.\n25 km at 25 km/h takes 1 h.\n50 km at 50 km/h takes 1 h.\nRemaining 25 km at 12.5 km/h takes 2 h.\nAverage speed = 100/(1 + 1 + 2) = 25 km/h.",
    "exam": "CPO - 05 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 44,
    "question": "A person covers 28 km while walking at a speed of 8 km/h. How much distance (in km) will he cover in same time if he walks at a speed of 6 km/h?",
    "options": [
      "36",
      "28",
      "32",
      "21"
    ],
    "correct": 3,
    "answer": "21",
    "solution": "Time is the same, so distance is proportional to speed.\nDistance at 6 km/h = 28 × 6/8.\n= 21 km.",
    "exam": "CPO - 03 Oct 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 45,
    "question": "A car has to cover a distance of 288 km in 20 hours. If it covers half of the journey in 1/5 th of the time, find the speed to cover the remaining distance in the time left.",
    "options": [
      "6 km/hr",
      "7 km/hr",
      "9 km/hr",
      "8 km/hr"
    ],
    "correct": 2,
    "answer": "9 km/hr",
    "solution": "Half the journey = 288/2 = 144 km.\nTime used for it = 1/5 × 20 = 4 h.\nRemaining distance = 144 km, remaining time = 20 − 4 = 16 h.\nRequired speed = 144/16 = 9 km/h.",
    "exam": "MTS - 2 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 46,
    "question": "A bicyclist travels 20 miles in 2 h and 30 min and 10 miles in 1 h 15 min. Find the average speed in miles per hour.",
    "options": [
      "6",
      "10",
      "4",
      "8"
    ],
    "correct": 3,
    "answer": "8",
    "solution": "Total distance = 20 + 10 = 30 miles.\nTimes: 2 h 30 min = 5/2 h and 1 h 15 min = 5/4 h.\nTotal time = 5/2 + 5/4 = 15/4 h.\nAverage speed = 30 ÷ 15/4 = 8 miles per hour.",
    "exam": "GD Con - 11 Jan 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 47,
    "question": "A person drives a car for 4 hours at the speed of 75 km/h and for the next 6 hours at the speed of 90 km/h. Find the average speed of the car during the entire journey.",
    "options": [
      "84 km/h",
      "80 km/h",
      "85 km/h",
      "82.50 km/h"
    ],
    "correct": 0,
    "answer": "84 km/h",
    "solution": "Distance in 4 h at 75 km/h = 300 km.\nDistance in 6 h at 90 km/h = 540 km.\nTotal = 840 km in 10 h.\nAverage speed = 840/10 = 84 km/h.",
    "exam": "GD Con - 23 Jan 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 48,
    "question": "A bus travels from station P to station Q at a speed of 70 km/h, and from station Q to station P at a speed of 90 km/h. What is the average speed of the bus during the entire journey?",
    "options": [
      "75.78 km/h",
      "78.75 km/h",
      "80.25 km/h",
      "82.35 km/h"
    ],
    "correct": 1,
    "answer": "78.75 km/h",
    "solution": "Equal distances P to Q and back, so average = 2xy/(x + y).\nx = 70, y = 90.\nAverage = 2 × 70 × 90/160 = 12600/160 = 78.75 km/h.",
    "exam": "GD Con - 10 Jan 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 49,
    "question": "A man covers a certain distance by scooter at 64 km/h and he returns to the starting place riding a bicycle at 16 km/h. Find the average speed for the whole journey.",
    "options": [
      "25.6 km/h",
      "26.5 km/h",
      "40 km/h",
      "51.2 km/h"
    ],
    "correct": 0,
    "answer": "25.6 km/h",
    "solution": "Same distance out and back, so average = 2xy/(x + y).\nx = 64 km/h (scooter), y = 16 km/h (bicycle).\nAverage = 2 × 64 × 16/80 = 2048/80 = 25.6 km/h.",
    "exam": "GD Con - 10 Jan 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 50,
    "question": "A car covered 240 km in 5 h. If it travels with half of its usual speed, then how much more time will be taken to cover the same distance?",
    "options": [
      "3 h",
      "5 h",
      "10 h",
      "4 h"
    ],
    "correct": 1,
    "answer": "5 h",
    "solution": "Usual speed = 240/5 = 48 km/h.\nHalf speed = 24 km/h.\nNew time = 240/24 = 10 h.\nExtra time = 10 − 5 = 5 h.",
    "exam": "GD Con - 10 Jan 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 51,
    "question": "A car covers a certain distance in 3 h with a speed of 108 km/h. If the speed is reduced by 27 km/h, then the time taken by the car to cover the same distance will be:",
    "options": [
      "2.5 hr",
      "2 hr",
      "3.5 hr",
      "4 hr"
    ],
    "correct": 3,
    "answer": "4 hr",
    "solution": "Distance = 108 × 3 = 324 km.\nReduced speed = 108 − 27 = 81 km/h.\nTime = 324/81 = 4 hours.",
    "exam": "GD Con - 10 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 52,
    "question": "Rahul travels a certain distance at a speed of 4 km/h and returns at a speed of 3 km/h via same route. What was his average speed for the entire journey (correct to 2 decimal places)?",
    "options": [
      "3.43 km/h",
      "5.92 km/h",
      "1.23 km/h",
      "2.5 km/h"
    ],
    "correct": 0,
    "answer": "3.43 km/h",
    "solution": "Same distance out (4 km/h) and back (3 km/h).\nAverage = 2 × 4 × 3/(4 + 3) = 24/7.\n≈ 3.43 km/h.",
    "exam": "GD Con - 10 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 53,
    "question": "Rohan divides his complete journey in three equal parts and covers the first part at a speed of 30 km/h, the second part at 40 km/h and the last part at 50 km/h with his car. What is the average speed (in km/h) of his car during his entire journey?",
    "options": [
      "38 14/47",
      "35 14/47",
      "40",
      "45"
    ],
    "correct": 0,
    "answer": "38 14/47",
    "solution": "Three equal parts at 30, 40, 50 km/h.\nAverage = 3/(1/30 + 1/40 + 1/50).\n1/30 + 1/40 + 1/50 = (20 + 15 + 12)/600 = 47/600.\nAverage = 3 × 600/47 = 1800/47 = 38 14/47 km/h.",
    "exam": "GD Con - 10 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 54,
    "question": "Akash travels the distance from his home to school in three equal parts on his bicycle at a speed of 5 km/h, 10 km/h and 15 km/h, respectively. What is the average speed of Akash going from his home to school?",
    "options": [
      "10 km/hr",
      "9 1/11 km/hr",
      "8 2/11 km/hr",
      "11 km/hr"
    ],
    "correct": 2,
    "answer": "8 2/11 km/hr",
    "solution": "Let each of the three equal parts be D km.\nTimes: D/5 + D/10 + D/15 = D(6 + 3 + 2)/30 = 11D/30.\nAverage speed = 3D ÷ 11D/30 = 90/11.\n= 8 2/11 km/h.",
    "exam": "GD Con - 12 Jan 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 55,
    "question": "A boy travelled from the home to the college at the rate of 35 km/h and walked back at the rate of 3 km/h. If the whole journey took 6 h 30 min, then the distance of the college from the home (correct to 2 decimal places) is:",
    "options": [
      "18.01 km",
      "17.58 km",
      "17.25 km",
      "17.96 km"
    ],
    "correct": 3,
    "answer": "17.96 km",
    "solution": "Let the distance be x km; total time = 6 h 30 min = 13/2 h.\nx/35 + x/3 = 13/2.\n(3x + 35x)/105 = 13/2, so 38x/105 = 13/2.\nx = 13 × 105/76 = 1365/76 ≈ 17.96 km.",
    "exam": "GD Con - 10 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 56,
    "question": "A tractor covers a distance of 240 kms in 6 hours on the first day, 360 kms in 8 hours on the second day and 450 kms in 6 hours on the third day. Find the average distance per hour covered by him in 3 days.",
    "options": [
      "52.5 kms",
      "50.5 kms",
      "51 kms",
      "48 kms"
    ],
    "correct": 0,
    "answer": "52.5 kms",
    "solution": "Total distance = 240 + 360 + 450 = 1050 km.\nTotal time = 6 + 8 + 6 = 20 h.\nAverage = 1050/20 = 52.5 km per hour.",
    "exam": "GD Con - 11 Jan 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 57,
    "question": "A person travels in a car for 600 km at an average speed of 50 km/h and 100 km at 100 km/h, and finally reaches his destination by travelling 50 km at a speed of 25 km/h. Determine the average speed during the whole journey",
    "options": [
      "50 km/h",
      "75 km/h",
      "58.33 km/h",
      "25 km/h"
    ],
    "correct": 0,
    "answer": "50 km/h",
    "solution": "Times: 600/50 = 12 h, 100/100 = 1 h, 50/25 = 2 h.\nTotal distance = 600 + 100 + 50 = 750 km.\nTotal time = 15 h.\nAverage = 750/15 = 50 km/h.",
    "exam": "GD Con - 11 Jan 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 58,
    "question": "Robin travels one-fourth of the distance at 20 km/h, another one-fourth at 10 km/h, and the remaining distance at 80 km/h. Find Robin's average speed for the entire distance (correct to 2 decimal places).",
    "options": [
      "25 km/h",
      "22.86 km/h",
      "20 km/h",
      "18.2 km/h"
    ],
    "correct": 1,
    "answer": "22.86 km/h",
    "solution": "Let total distance = 4x: x at 20 km/h, x at 10 km/h, 2x at 80 km/h.\nTime = x/20 + x/10 + 2x/80 = x(4 + 8 + 2)/80 = 14x/80.\nAverage = 4x ÷ 14x/80 = 320/14.\n≈ 22.86 km/h.",
    "exam": "GD Con - 11 Jan 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 59,
    "question": "A bus can run 20% faster than a bike. Both start from the same place at the same time and reach the same destination 60 km away at the same time. On the way, however, the bus stops at the stations for 10 minutes. The speed of the bike is:",
    "options": [
      "60 km/h",
      "70 km/h",
      "55 km/h",
      "65 km/h"
    ],
    "correct": 0,
    "answer": "60 km/h",
    "solution": "Let bike speed = x km/h; bus speed = 1.2x = 6x/5.\nBike takes 10 min (1/6 h) more for 60 km: 60/x − 60/(6x/5) = 1/6.\n60/x − 50/x = 1/6, so 10/x = 1/6.\nx = 60 km/h.",
    "exam": "GD Con - 11 Jan 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 60,
    "question": "A cyclist and a jogger cover a certain distance at a certain speed. If the jogger covers one-third of the distance covered by cyclist in double of the time as that taken by the cyclist, the ratio of the speed of the jogger to that of the cyclist is:",
    "options": [
      "1 : 9",
      "9 : 1",
      "1 : 6",
      "6 : 1"
    ],
    "correct": 2,
    "answer": "1 : 6",
    "solution": "Distance ratio (jogger : cyclist) = 1 : 3.\nTime ratio = 2 : 1.\nSpeed = distance/time, so ratio = (1/2) : (3/1).\n= 1 : 6.",
    "exam": "GD Con - 11 Jan 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 61,
    "question": "A person travels from one place to another at 180 km/h and returns to the starting point by the same route at 240 km/h. If the total time taken is 6 hours, then find the distance between the two places.",
    "options": [
      "872.26 km",
      "720.84 km",
      "650.28 km",
      "617.14 km"
    ],
    "correct": 3,
    "answer": "617.14 km",
    "solution": "Let the distance be D km; going at 180 and returning at 240 takes 6 h in all.\nD/180 + D/240 = 6.\n(4D + 3D)/720 = 6, so 7D = 4320.\nD = 4320/7 ≈ 617.14 km.",
    "exam": "GD Con - 11 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 62,
    "question": "A thief steals a car at 3:30 p.m. and drives it at 80 km/h. The theft is discovered at 4:00 p.m. and the owner sets off in another car at 90km/h. When will he catch the thief?",
    "options": [
      "8:00 p.m.",
      "8:30 p.m",
      "7:30 p.m.",
      "7:00 p.m."
    ],
    "correct": 0,
    "answer": "8:00 p.m.",
    "solution": "From 3:30 to 4:00 p.m. the thief goes 80 × 0.5 = 40 km ahead.\nOwner chases at 90 km/h; relative speed = 90 − 80 = 10 km/h.\nTime to close 40 km = 40/10 = 4 h.\nCaught at 4:00 p.m. + 4 h = 8:00 p.m.",
    "exam": "GD Con - 11 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 63,
    "question": "How much time does Rani take to cover a distance of 200 m, if she runs at a speed of 15 km/h?",
    "options": [
      "12 sec",
      "24 sec",
      "36 sec",
      "48 sec"
    ],
    "correct": 3,
    "answer": "48 sec",
    "solution": "Speed = 15 km/h = 15 × 5/18 = 25/6 m/s.\nTime for 200 m = 200 ÷ 25/6.\n= 200 × 6/25 = 48 seconds.",
    "exam": "GD Con - 11 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 64,
    "question": "Aman covers a distance of 15 km in 3 hours and a distance of 20 km in 2 hours. What is the average speed of Aman?",
    "options": [
      "5 km/hr",
      "8 km/hr",
      "7 km/hr",
      "6 km/hr"
    ],
    "correct": 2,
    "answer": "7 km/hr",
    "solution": "Total distance = 15 + 20 = 35 km.\nTotal time = 3 + 2 = 5 h.\nAverage = 35/5 = 7 km/h.",
    "exam": "GD Con - 11 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 65,
    "question": "A dog takes 5 leaps for every 6 leaps of a hare, but 4 leaps of the dog are equal to 5 leaps of the hare. The ratio of the speed of dog and hare is?",
    "options": [
      "16 : 24",
      "24 : 16",
      "25 : 24",
      "24 : 25"
    ],
    "correct": 2,
    "answer": "25 : 24",
    "solution": "Dog makes 5 leaps while hare makes 6.\n4 dog leaps = 5 hare leaps, so 1 dog leap = 5/4 hare leap.\nIn the same time: dog covers 5 × 5/4 = 25/4 hare leaps; hare covers 6.\nSpeed ratio = 25/4 : 6 = 25 : 24.",
    "exam": "GD Con - 13 Jan 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 66,
    "question": "What is the value of 35m/s in term of km/h?",
    "options": [
      "144 km/h",
      "96 km/h",
      "126 km/h",
      "106 km/h"
    ],
    "correct": 2,
    "answer": "126 km/h",
    "solution": "To convert m/s to km/h multiply by 18/5.\n35 × 18/5 = 126 km/h.",
    "exam": "GD Con - 13 Jan 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 67,
    "question": "A thief is noticed by a policeman from a distance of 380 m. The thief starts running and the policeman chases him. The thief and policeman run at the speed of 25 m/sec and 30 m/sec respectively. What is the time taken by the policeman to catch the thief?",
    "options": [
      "82 sec",
      "56 sec",
      "92 sec",
      "76 sec"
    ],
    "correct": 3,
    "answer": "76 sec",
    "solution": "Relative speed = 30 − 25 = 5 m/s.\nGap = 380 m.\nTime = 380/5 = 76 seconds.",
    "exam": "GD Con - 13 Jan 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 68,
    "question": "A car driver is driving a car at a speed of 70 km/h, and a bus is moving 35 meters ahead of him. After 15 seconds, the bus was 40 meters behind him. Find out the speed of the bus.",
    "options": [
      "78 km/h",
      "52 km/h",
      "64 km/h",
      "65 km/h"
    ],
    "correct": 1,
    "answer": "52 km/h",
    "solution": "Let bus speed = x km/h; the other vehicle moves at 70 km/h in the same direction.\nDistance to cover = 40 + 35 = 75 m in 15 s, so relative speed = 5 m/s.\n5 m/s = 5 × 18/5 = 18 km/h.\n70 − x = 18, so x = 52 km/h.",
    "exam": "GD Con - 13 Jan 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 69,
    "question": "Rani goes to school from home at a certain speed and returns to home at the speed of 50 km/h. If the distance between her home and school is 20 km and the average speed of the whole journey is 37.5 km/h, then what is her speed from home to school?",
    "options": [
      "35 km/h",
      "40 km/h",
      "30 km/h",
      "45 km/h"
    ],
    "correct": 2,
    "answer": "30 km/h",
    "solution": "Equal distances, so average = 2S₁S₂/(S₁ + S₂) with S₂ = 50.\n37.5 = 100S₁/(S₁ + 50).\n37.5S₁ + 1875 = 100S₁, so 62.5S₁ = 1875.\nS₁ = 30 km/h.",
    "exam": "GD Con - 16 Jan 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 70,
    "question": "A bike takes 3 hours to cover a distance of 162 km. What distance will it cover in 5 hours?",
    "options": [
      "240 km",
      "292 km",
      "301 km",
      "270 km"
    ],
    "correct": 3,
    "answer": "270 km",
    "solution": "Speed = 162/3 = 54 km/h.\nDistance in 5 h = 54 × 5 = 270 km.",
    "exam": "GD Con - 16 Jan 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 71,
    "question": "A cyclist moving on a circular track of radius 140 m completes one revolution in 2 min. What is the average speed of the cyclist?",
    "options": [
      "660 m/min",
      "440 m/min",
      "880 m/min",
      "550 m/min"
    ],
    "correct": 1,
    "answer": "440 m/min",
    "solution": "One round = 2πr = 2 × 22/7 × 140 = 880 m.\nTime per round = 2 min.\nSpeed = 880/2 = 440 m/min.",
    "exam": "GD Con - 16 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 72,
    "question": "Mohan and Sohan started running from the points P and Q at the same time towards each other. The speeds of Mohan and Sohan are 24km/h and 18km/h respectively. If they meet after 10 min, then what is the distance between P and Q?",
    "options": [
      "9 km",
      "10 km",
      "8 km",
      "7 km"
    ],
    "correct": 3,
    "answer": "7 km",
    "solution": "In 10 min Mohan covers 24 × 10/60 = 4 km.\nSohan covers 18 × 10/60 = 3 km.\nThey move towards each other, so PQ = 4 + 3 = 7 km.",
    "exam": "GD Con - 17 Jan 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 73,
    "question": "Samantha takes 3 hours to travel from place X to place Y at a speed of 75 miles per hour. She takes 2 hours to travel from place Y to Z with 30% increased speed. Find her average speed during the entire journey.",
    "options": [
      "84 miles per hour",
      "65 miles per hour",
      "72 miles per hour",
      "90 miles per hour"
    ],
    "correct": 0,
    "answer": "84 miles per hour",
    "solution": "XY = 75 × 3 = 225 miles.\nSpeed on YZ = 75 × 130/100 = 97.5 mph; YZ = 97.5 × 2 = 195 miles.\nTotal = 420 miles in 5 h.\nAverage = 420/5 = 84 mph.",
    "exam": "GD Con - 17 Jan 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 74,
    "question": "Anand covers a distance of 20 km at the speed of 4 km/h and he covers remaining distance at the speed of 5 km/h in 5 hours. What is the average speed (in km/h) of Anand for the whole journey?",
    "options": [
      "4.5",
      "5",
      "4",
      "4.7"
    ],
    "correct": 0,
    "answer": "4.5",
    "solution": "Time for 20 km at 4 km/h = 5 h.\nNext 5 h at 5 km/h = 25 km.\nTotal = 45 km in 10 h.\nAverage = 45/10 = 4.5 km/h.",
    "exam": "GD Con - 17 Jan 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 75,
    "question": "Two cars start taking laps of a circular track of 3.6 kms at the same time of 12:00 PM. They start from the same point and they are moving in the same direction. Their speeds are 72 kmph and 90 kmph respectively. At what time will the cars meet again?",
    "options": [
      "12:12 PM",
      "12:06 PM",
      "12:03 PM",
      "12:09 PM"
    ],
    "correct": 0,
    "answer": "12:12 PM",
    "solution": "Same direction: relative speed = 90 − 72 = 18 km/h.\nGap to close = 3.6 km.\nTime = 3.6/18 h = 0.2 h = 12 min.\nThey meet again 12 min after 12:00, i.e. at 12:12 PM.",
    "exam": "GD Con - 16 Jan 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 76,
    "question": "Ravish travelled the first 20 km of an entire distance at a speed of 12 km/h; the next 25 km at a speed of 10 km/h and the remaining distance at a speed of 15 km/h. If his overall average speed was 13.5 km/h, what was the distance that Ravish travelled at a speed of 15 km/h?",
    "options": [
      "111.95 km",
      "110.95 km",
      "112.5 km",
      "113.95 km"
    ],
    "correct": 2,
    "answer": "112.5 km",
    "solution": "Let the last part be D km at 15 km/h.\nTotal time = 20/12 + 25/10 + D/15 = 25/6 + D/15 h.\nAverage: 13.5 × (25/6 + D/15) = 45 + D.\n56.25 + 0.9D = 45 + D, so 0.1D = 11.25.\nD = 112.5 km.",
    "exam": "GD Con - 13 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 77,
    "question": "A car covers a distance of 1080 km in 240 minutes. What is the speed of the car in m/sec?",
    "options": [
      "70",
      "81",
      "55",
      "75"
    ],
    "correct": 3,
    "answer": "75",
    "solution": "Distance = 1080 km = 1,080,000 m.\nTime = 240 min = 14,400 s.\nSpeed = 1,080,000/14,400 = 75 m/s.",
    "exam": "GD Con - 13 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 78,
    "question": "A thief running at 7 km/h is chased by a policeman, whose speed is 8 km/h. If the thief is 85 m ahead of the policeman, then the time required for the policeman to catch the thief will be:",
    "options": [
      "6.2 minutes",
      "3.2 minutes",
      "4.3 minutes",
      "5.1 minutes"
    ],
    "correct": 3,
    "answer": "5.1 minutes",
    "solution": "Relative speed = 8 − 7 = 1 km/h = 1000/60 = 50/3 m/min.\nGap = 85 m.\nTime = 85 ÷ 50/3 = 255/50 = 5.1 min.",
    "exam": "GD Con - 17 Jan 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 79,
    "question": "A policeman starts chasing a thief who is at a distance of 600 metres. The speeds of the policeman and the thief are 12 km/h and 10 km/h respectively. In what time will the thief be caught?",
    "options": [
      "15 min",
      "16 min",
      "17 min",
      "18 min"
    ],
    "correct": 3,
    "answer": "18 min",
    "solution": "Relative speed = 12 − 10 = 2 km/h = 2000/60 = 100/3 m/min.\nGap = 600 m.\nTime = 600 ÷ 100/3 = 18 min.",
    "exam": "GD Con - 17 Jan 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 80,
    "question": "A person driving to a store travels 100 metres in 200 seconds. Then he went to another store driving another 200 metres in 400 seconds. What is his average speed (in m/s)?",
    "options": [
      "0.5",
      "0.2",
      "0.4",
      "0.3"
    ],
    "correct": 0,
    "answer": "0.5",
    "solution": "Total distance = 100 + 200 = 300 m.\nTotal time = 200 + 400 = 600 s.\nAverage = 300/600 = 0.5 m/s.",
    "exam": "GD Con - 23 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 81,
    "question": "How much time a person take to cover a distance of 300 metre, if he runs at a speed of 10 km/h?",
    "options": [
      "5 min",
      "1 min 48 sec",
      "8 min",
      "4 min"
    ],
    "correct": 1,
    "answer": "1 min 48 sec",
    "solution": "Speed = 10 km/h = 10 × 5/18 = 25/9 m/s.\nTime = 300 ÷ 25/9 = 108 s.\n108 s = 1 min 48 s.",
    "exam": "GD Con - 23 Jan 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 82,
    "question": "Ram covers 500 km in 20 hours in traffic; he covered some distance by bike at 30 km/h and the rest by car at 20 km/h. The distance covered by a bike (in km) is:",
    "options": [
      "300",
      "250",
      "200",
      "100"
    ],
    "correct": 0,
    "answer": "300",
    "solution": "Let bike distance = x km (30 km/h); car distance = 500 − x (20 km/h).\nx/30 + (500 − x)/20 = 20.\nx/30 + 25 − x/20 = 20, so x/20 − x/30 = 5.\nx/60 = 5, x = 300 km.",
    "exam": "GD Con - 23 Jan 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 83,
    "question": "Mohan and Sohan are going from same place at 8 km/h and 9 km/h respectively. If Mohan and Sohan are going in the same direction, then what is the distance between Mohan and Sohan after 4.5 h ?",
    "options": [
      "4.5 km",
      "5.5 km",
      "5.0 km",
      "4.0 km"
    ],
    "correct": 0,
    "answer": "4.5 km",
    "solution": "Same direction: relative speed = 9 − 8 = 1 km/h.\nDistance apart = relative speed × time.\n= 1 × 4.5 = 4.5 km.",
    "exam": "GD Con - 1 Feb 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 84,
    "question": "A thief noticing a policeman from a distance of 500 metres starts running at a speed of 8 km/h. The policeman chased him with a speed of 11 km/h. What is the distance run by the thief before he was caught? (Rounded off to two decimal places, if required)",
    "options": [
      "1,333.33 metres",
      "1,666.67 metres",
      "4,000 metres",
      "2,922 metres"
    ],
    "correct": 0,
    "answer": "1,333.33 metres",
    "solution": "Relative speed = 11 − 8 = 3 km/h = 5/6 m/s.\nTime to close 500 m = 500 ÷ 5/6 = 600 s.\nThief's speed = 8 × 5/18 = 20/9 m/s.\nThief's distance = 600 × 20/9 ≈ 1333.33 m.",
    "exam": "GD Con - 24 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 85,
    "question": "If Ramesh walks at a speed of 15 km/h, instead of 12 km/h, he would have walked 2 km more in the same time. What is the actual distance (in km) travelled by Ramesh at 12 km/h in the same time?",
    "options": [
      "8",
      "10",
      "6",
      "9"
    ],
    "correct": 0,
    "answer": "8",
    "solution": "Let the travel time be t h; actual distance = 12t.\nAt 15 km/h in the same time he would go 2 km more: 15t = 12t + 2.\n3t = 2, so t = 2/3 h.\nActual distance = 12 × 2/3 = 8 km.",
    "exam": "GD Con - 24 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 86,
    "question": "A motor-cycle covers 50 km with a speed of 25 km/hr. What must be the speed of the motor-cycle for the next 50 km journey so that the average speed of the whole journey is 30 km/hr ?",
    "options": [
      "25 1/2 km/hr",
      "35 1/2 km/hr",
      "37 1/2 km/hr",
      "38 1/2 km/hr"
    ],
    "correct": 2,
    "answer": "37 1/2 km/hr",
    "solution": "Equal distances: average = 2xy/(x + y) with x = 25, average = 30.\n30(25 + y) = 50y.\n750 + 30y = 50y, so 20y = 750.\ny = 37.5 = 37 1/2 km/h.",
    "exam": "GD Con - 6 Feb 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 87,
    "question": "A person drives for 320 km in 8 hours, cycles for 40 km in 5 hours and then walks for 40 km in 7 hours. Find the average speed of the person.",
    "options": [
      "20 kmph",
      "18 kmph",
      "22 kmph",
      "22.22 kmph"
    ],
    "correct": 0,
    "answer": "20 kmph",
    "solution": "Total distance = 320 + 40 + 40 = 400 km.\nTotal time = 8 + 5 + 7 = 20 h.\nAverage = 400/20 = 20 km/h.",
    "exam": "GD Con - 1 Feb 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 88,
    "question": "Excluding the stoppages, the speed of a truck is 90 km/h and including the stoppages, the speed of the truck is 36 km/h in a journey. For how many minutes does the truck stop per hour?",
    "options": [
      "54 minutes",
      "36 minutes",
      "40 minutes",
      "42 minutes"
    ],
    "correct": 1,
    "answer": "36 minutes",
    "solution": "Stoppage time per hour = (speed without stops − speed with stops)/speed without stops × 60 min.\n= (90 − 36)/90 × 60.\n= 54/90 × 60 = 36 minutes.",
    "exam": "GD Con - 1 Feb 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 89,
    "question": "A bike rider covers a fixed distance at a speed of 60 km/h and returns back at a speed of 80 km/h. What is his average speed?",
    "options": [
      "71 1/7 km/hr",
      "68 4/7 km/hr",
      "53 3/7 km/hr",
      "63 1/7 km/hr"
    ],
    "correct": 1,
    "answer": "68 4/7 km/hr",
    "solution": "Same distance each way: average = 2xy/(x + y).\n= 2 × 60 × 80/140 = 9600/140.\n= 480/7 = 68 4/7 km/h.",
    "exam": "GD Con - 6 Feb 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 90,
    "question": "A person travels three equal distances at speeds of 2 km/h, 3 km/h, and 4 km/h and takes a total time of 52 minutes. The total distance is:",
    "options": [
      "2.8 km",
      "2.7 km",
      "2.4 km",
      "2.5 km"
    ],
    "correct": 2,
    "answer": "2.4 km",
    "solution": "Let the three equal parts be X km each, at 2, 3 and 4 km/h.\nTotal time = 52 min = 52/60 h.\nX/2 + X/3 + X/4 = 13X/12 = 52/60.\nX = 52/60 × 12/13 = 4/5 km.\nTotal distance = 3X = 12/5 = 2.4 km.",
    "exam": "GD Con - 7 Feb 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 91,
    "question": "An object moves 15 m in 2.6 min and the next 26 km at a speed of 30 km/h. Find its average speed (in m/sec) for the whole movement",
    "options": [
      "8.59",
      "3.76",
      "7.93",
      "2.92"
    ],
    "correct": 2,
    "answer": "7.93",
    "solution": "First part: 15 m in 2.6 min = 2.6 × 60 = 156 s.\nSecond part: 26 km = 26000 m at 30 km/h = 30 × 5/18 = 25/3 m/s.\nTime for second part = 26000 ÷ 25/3 = 3120 s.\nTotal distance = 26000 + 15 = 26015 m; total time = 156 + 3120 = 3276 s.\nAverage speed = 26015/3276 ≈ 7.94 m/s, so the nearest option is 7.93 m/s.",
    "exam": "GD Con - 7 Feb 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 92,
    "question": "A bus covered a distance of 72 km in 60 min. What is the speed of the bus in km/h?",
    "options": [
      "91",
      "56",
      "84",
      "72"
    ],
    "correct": 3,
    "answer": "72",
    "solution": "Speed = distance/time.\n72 km covered in 60 minutes = 1 hour.\nSpeed = 72/1 = 72 km/h.",
    "exam": "GD Con - 24 Jan 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 93,
    "question": "A policeman spots a thief 120 m ahead, immediately the policeman starts chasing the thief. The policeman runs 26 m in a minute and the thief runs 20 m in a minute. In what time will the policeman catch the thief?",
    "options": [
      "21 min",
      "20 min",
      "19 min",
      "18 min"
    ],
    "correct": 1,
    "answer": "20 min",
    "solution": "Relative speed = 26 − 20 = 6 m/min.\nGap = 120 m.\nTime = 120/6 = 20 min.",
    "exam": "GD Con - 7 Feb 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 94,
    "question": "A thief is observed by a policeman from a distance of 420 m. The thief starts running and the policeman chases him. The policeman and the thief run at a speed of 25 km/h and 20 km/h, respectively. What is the distance between them after three minutes?",
    "options": [
      "250 m",
      "320 m",
      "230 m",
      "170 m"
    ],
    "correct": 3,
    "answer": "170 m",
    "solution": "Relative speed = 25 − 20 = 5 km/h = 5000/60 = 250/3 m/min.\nGap closed in 3 min = 250/3 × 3 = 250 m.\nRemaining gap = 420 − 250 = 170 m.",
    "exam": "GD Con - 7 Feb 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 95,
    "question": "A police officer follows a thief who is at a distance of 800 m from him. If they run at a speed of 8 km/h and 7 km/h, respectively, how long does the police officer have to run to catch up with the thief?",
    "options": [
      "4000 m",
      "4800 m",
      "5600 m",
      "6400 m"
    ],
    "correct": 3,
    "answer": "6400 m",
    "solution": "Relative speed = 8 − 7 = 1 km/h = 5/18 m/s.\nTime to close 800 m = 800 ÷ 5/18 = 2880 s.\nPolice officer's speed = 8 × 5/18 = 20/9 m/s.\nDistance run by officer = 2880 × 20/9 = 6400 m.",
    "exam": "GD Con - 1 Feb 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 96,
    "question": "A thief started running at a speed of 15 m/s, After running for 12 seconds, a policeman started running to catch the thief in the same direction at a speed of 20 m/s. How many meters will the policeman run to catch the thief?",
    "options": [
      "740 m",
      "754 m",
      "720 m",
      "744 m"
    ],
    "correct": 2,
    "answer": "720 m",
    "solution": "Distance the thief runs in the first 12 s = 15 × 12 = 180 m.\nPolice chase in the same direction, so relative speed = 20 − 15 = 5 m/s.\nTime to close the 180 m gap = 180 ÷ 5 = 36 s.\nDistance run by the policeman = 20 × 36 = 720 m.",
    "exam": "GD Con - 1 Feb 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 97,
    "question": "Anil started his journey in the morning. Till 10 a.m., he covered 1/2 of his journey, and on the same day, till 1 p.m., he covered 4/5 of his journey. At what time did he start his journey?",
    "options": [
      "2.00 a.m.",
      "4.00 a.m.",
      "5.00 a.m.",
      "3.30 a.m."
    ],
    "correct": 2,
    "answer": "5.00 a.m.",
    "solution": "Take the whole journey as 10D units.\nBy 10 a.m. he has done 1/2 of it = 5D; by 1 p.m. he has done 4/5 of it = 8D.\nSo 3D units take 3 hours (10 a.m. to 1 p.m.), i.e. speed = D units per hour.\nRemaining 2D units take 2 hours, so he finishes at 3 p.m.\nWhole journey of 10D takes 10 hours, so he started at 3 p.m. − 10 h = 5 a.m.",
    "exam": "GD Con - 12 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 98,
    "question": "Arjun rides his bike 10 km at an average speed of 30 km/h, and again travels 14 km at an average speed of 25 km/h. What is his average speed (approx.) for the entire trip?",
    "options": [
      "27.68 km/h",
      "26.87 km/h",
      "29.81 km/h",
      "28.76 km/h"
    ],
    "correct": 1,
    "answer": "26.87 km/h",
    "solution": "Time for first part = 10/30 h; time for second part = 14/25 h.\nTotal time = (50 + 84)/150 = 134/150 h.\nTotal distance = 10 + 14 = 24 km.\nAverage speed = 24 ÷ (134/150) = 3600/134 ≈ 26.87 km/h.",
    "exam": "GD Con - 12 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 99,
    "question": "A person went to a place at a speed of 20 km/h and came back at a speed of 30 km/h. During this journey, if the time taken is 2 hours, determine the distance to that place.",
    "options": [
      "30 km",
      "25 km",
      "24 km",
      "20 km"
    ],
    "correct": 2,
    "answer": "24 km",
    "solution": "Same distance each way, so average speed = 2 × 20 × 30/(20 + 30) = 24 km/h.\nTotal distance (both ways) = 24 × 2 = 48 km.\nOne-way distance = 48 ÷ 2 = 24 km.",
    "exam": "GD Con - 25 Jan 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 100,
    "question": "A walks at 4 km/h and 5 hours after his start, B cycles after him at 10 km/h. How far from the start does B catch up with A?",
    "options": [
      "43.33 km",
      "36.33 km",
      "63.33 km",
      "33.33 km"
    ],
    "correct": 3,
    "answer": "33.33 km",
    "solution": "In 5 hours A walks 4 × 5 = 20 km.\nB follows at 10 km/h, so B gains 10 − 4 = 6 km every hour.\nTime to catch A = 20/6 h.\nDistance B covers = 10 × 20/6 = 200/6 ≈ 33.33 km.",
    "exam": "GD Con - 25 Jan 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 101,
    "question": "Reeta goes to office from home at a speed of 40 km/h. If she return to home from office at a speed of 60 km/h, then what is her average speed?",
    "options": [
      "44 km/h",
      "52 km/h",
      "48 km/h",
      "50 km/h"
    ],
    "correct": 2,
    "answer": "48 km/h",
    "solution": "Assume home-to-office distance = 240 km (LCM of 40 and 60).\nTime going = 240/40 = 6 h; time returning = 240/60 = 4 h.\nAverage speed = total distance ÷ total time = 480/10 = 48 km/h.\n(Check: 2 × 40 × 60/(40 + 60) = 48.)",
    "exam": "GD Con - 24 Jan 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 102,
    "question": "Find the distance covered by a car moving at a speed of 48 km/h for 3 hours 15 minutes.",
    "options": [
      "165 km",
      "156 km",
      "154 km",
      "145 km"
    ],
    "correct": 1,
    "answer": "156 km",
    "solution": "Time = 3 h 15 min = 3 + 15/60 = 13/4 h.\nDistance = speed × time = 48 × 13/4.\n= 12 × 13 = 156 km.",
    "exam": "GD Con - 1 Feb 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 103,
    "question": "Sumati traveled from point A to point B at 475 m/min. The moment that Sumati reached point B, Rachna set off from point B, at a speed 1.6 times the speed at which Sumati traveled and reached point C. If the total distance covered from A to C via B was 45.6 km and the time taken from when Sumati started from point A to when Rachna reached point C was 75 minutes, what is the distance between A and B?",
    "options": [
      "19 km",
      "17 km",
      "20 km",
      "18 km"
    ],
    "correct": 0,
    "answer": "19 km",
    "solution": "Sumati's speed = 475 m/min = 475 × 60/1000 = 28.5 km/h.\nRachna's speed = 1.6 × 28.5 = 45.6 km/h, and A to C = 45.6 km.\nLet A to B = x km (at 28.5 km/h) and B to C = 45.6 − x km (at 45.6 km/h).\nTotal time 75 min = 1.25 h: x/28.5 + (45.6 − x)/45.6 = 1.25.\nMultiply out: 45.6x + 1299.6 − 28.5x = 1624.5, so 17.1x = 324.9.\nx = 19 km.",
    "exam": "GD Con - 1 Feb 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 104,
    "question": "An aeroplane covers a certain distance at a speed 510 km/h in 3 h. To cover the same distance in 10 1/5 h, it must fly at a speed of:",
    "options": [
      "150 km/h",
      "230 km/h",
      "305 km/h",
      "250 km/h"
    ],
    "correct": 0,
    "answer": "150 km/h",
    "solution": "Distance is fixed, so speed × time stays constant.\nNew time = 10 1/5 h = 51/5 h.\n510 × 3 = S × 51/5.\nS = 510 × 15/51 = 7650/51 = 150 km/h.",
    "exam": "GD Con - 25 Jan 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 105,
    "question": "Ramesh and Naresh start running at speeds of 26 km/h and 18 km/h respectively towards each other, they meet after one hour and 45 minutes. How far (in metres) were they from each other when they started running?",
    "options": [
      "75000",
      "77000",
      "65000",
      "66000"
    ],
    "correct": 1,
    "answer": "77000",
    "solution": "Running towards each other, relative speed = 26 + 18 = 44 km/h.\nTime = 1 h 45 min = 1.75 h.\nDistance apart initially = 44 × 1.75 = 77 km.\nIn metres = 77 × 1000 = 77000 m.",
    "exam": "GD Con - 25 Jan 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 106,
    "question": "A man, who practices running, covers the first half of the distance at 4 km/h and the remaining half of the distance at 6 km/h. What is his average speed?",
    "options": [
      "5.2 km/h",
      "4.5 km/h",
      "5 km/h",
      "4.8 km/h"
    ],
    "correct": 3,
    "answer": "4.8 km/h",
    "solution": "Take total distance 48 km, so each half = 24 km.\nTime for first half at 4 km/h = 24/4 = 6 h.\nTime for second half at 6 km/h = 24/6 = 4 h.\nAverage speed = 48/(6 + 4) = 4.8 km/h.",
    "exam": "GD Con - 25 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 107,
    "question": "A thief moving at 40 km/h covers a distance in 5 hours 15 minutes. If the police chasing him cover the same distance at 50 km/h, then how long will the police take to cover the same distance?",
    "options": [
      "4 hours 50 minutes",
      "3 hours 15 minutes",
      "4 hours 12 minutes",
      "5 hours 20 minutes"
    ],
    "correct": 2,
    "answer": "4 hours 12 minutes",
    "solution": "The thief had travelled for 5 h 15 min = 21/4 h.\nDistance covered by the thief = 40 × 21/4 = 210 km.\nTime for the police to cover 210 km at 50 km/h = 210/50 = 4.2 h.\n4.2 h = 4 h 12 min.",
    "exam": "GD Con - 25 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 108,
    "question": "Two sprinters cover the same distance at speeds of 18 km/h and 20 km/h, respectively. Find the distance travelled when one takes 15 minutes longer than the other.",
    "options": [
      "42 km",
      "45km",
      "46km",
      "40 km"
    ],
    "correct": 1,
    "answer": "45km",
    "solution": "Let the distance be x km.\nDifference in times = 15 min = 1/4 h: x/18 − x/20 = 1/4.\n(10x − 9x)/180 = 1/4, so x/180 = 1/4.\nx = 45 km.",
    "exam": "GD Con - 27 Jan 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 109,
    "question": "One-third of a journey is covered at the rate of 30 km/h, one-fourth at the rate of 50 km/h, and the rest at 60 km/h. Find the average speed for the whole journey. (Correct to 2 decimal places.)",
    "options": [
      "44.37 km/h",
      "45.37 km/h",
      "43.37 km/h",
      "42.37 km/h"
    ],
    "correct": 2,
    "answer": "43.37 km/h",
    "solution": "Let total distance = x km; remaining part = x − (x/3 + x/4) = 5x/12.\nTotal time = (x/3)/30 + (x/4)/50 + (5x/12)/60 = x/90 + x/200 + x/144.\nWith LCM 1800: total time = x(20 + 9 + 12.5)/1800 = 41.5x/1800.\nAverage speed = x ÷ (41.5x/1800) = 1800/41.5 ≈ 43.37 km/h.",
    "exam": "GD Con - 27 Jan 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 110,
    "question": "Ravi and Suhas walk from A to B, a distance of 24 km, at a speed of 2 km/h and 4 km/h, respectively. Suhas reaches B, returns immediately and meets Ravi at C. Find the distance from A to C.",
    "options": [
      "16 km",
      "15 km",
      "12 km",
      "20 km"
    ],
    "correct": 0,
    "answer": "16 km",
    "solution": "Both walk for the same time, so distances are in the ratio of speeds 2 : 4 = 1 : 2.\nLet Ravi walk A to C = x km.\nSuhas goes A to B and back to C: 24 + (24 − x) = 48 − x km.\nx/(48 − x) = 1/2, so 2x = 48 − x.\nx = 16 km.",
    "exam": "GD Con - 27 Jan 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 111,
    "question": "A bus covered 60 km at a speed of 15 km/h, 100 km at a speed of 25 km/h, and 20 km at a speed of 5 km/h. What is its average speed during the entire journey (in km/hr)?",
    "options": [
      "21/2",
      "20",
      "25/6",
      "15"
    ],
    "correct": 3,
    "answer": "15",
    "solution": "Total distance = 60 + 100 + 20 = 180 km.\nTimes: 60/15 = 4 h, 100/25 = 4 h, 20/5 = 4 h; total = 12 h.\nAverage speed = 180/12 = 15 km/h.",
    "exam": "GD Con - 27 Jan 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 112,
    "question": "A thief started running at a speed of 12 m/s, after running for 10 sec a policeman started running to catch the thief in the same direction at a speed of 14.5 m/s. What is the time taken by the policeman to catch the thief?",
    "options": [
      "44 sec",
      "36 sec",
      "30 sec",
      "48 sec"
    ],
    "correct": 3,
    "answer": "48 sec",
    "solution": "In the 10 s head start the thief runs 12 × 10 = 120 m.\nSame direction, so relative speed = 14.5 − 12 = 2.5 m/s.\nTime to catch up = 120 ÷ 2.5 = 48 s.",
    "exam": "GD Con - 27 Jan 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 113,
    "question": "A lady goes from home to office at a speed of 40 km/h, and returns back at a speed of 70 km/h. What is her average speed during the journey?",
    "options": [
      "50 10/11",
      "55 7/11",
      "40 8/11",
      "45 1/11"
    ],
    "correct": 0,
    "answer": "50 10/11",
    "solution": "Assume the distance = 280 km (LCM of 40 and 70).\nTime to office = 280/40 = 7 h; time back = 280/70 = 4 h.\nAverage speed = 560/11 = 50 10/11 km/h.",
    "exam": "GD Con - 27 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 114,
    "question": "A car travels 1/3 of the distance on a straight road at a speed of 10 km/h, the next 1/3 at a speed of 20 km/h, and the last 1/3 at a speed of 60 km/h. Find the average speed of the car.",
    "options": [
      "18 km/h",
      "15km/h",
      "12km/h",
      "10km/h"
    ],
    "correct": 0,
    "answer": "18 km/h",
    "solution": "Take total distance 90 km, so each third = 30 km.\nTimes: 30/10 = 3 h, 30/20 = 1.5 h, 30/60 = 0.5 h.\nTotal time = 3 + 1.5 + 0.5 = 5 h.\nAverage speed = 90/5 = 18 km/h.",
    "exam": "GD Con - 30 Jan 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 115,
    "question": "A car covers the first 35 km in 15 minutes and the next 45 km in 25 minutes. What is the average speed of the car?",
    "options": [
      "120 km/h",
      "130 km/h",
      "124km/h",
      "135km/h"
    ],
    "correct": 0,
    "answer": "120 km/h",
    "solution": "Total distance = 35 + 45 = 80 km.\nTotal time = 15 + 25 = 40 min = 2/3 h.\nAverage speed = 80 ÷ (2/3) = 120 km/h.",
    "exam": "GD Con - 31 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 116,
    "question": "A thief started running after seeing a policeman at a distance of 225 m. Instantly, the policeman started chasing the thief. The thief and the police ran at the rate of 9 km/h and 10 km/h respectively. Find the distance between them after 4.2 min.",
    "options": [
      "175 m",
      "165 m",
      "180 m",
      "155 m"
    ],
    "correct": 3,
    "answer": "155 m",
    "solution": "Same direction, so relative speed = 10 − 9 = 1 km/h = 1000 m per 60 min.\nGap closed in 4.2 min = (1000/60) × 4.2 = 70 m.\nDistance left between them = 225 − 70 = 155 m.",
    "exam": "GD Con - 30 Jan 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 117,
    "question": "A car runs 450 km on 35 litres of petrol. How many kilometers can the car run on 25 liters of petrol (rounded off to two decimal places)?",
    "options": [
      "323.42 km",
      "322.42 km",
      "321.43 km",
      "324.42 km"
    ],
    "correct": 2,
    "answer": "321.43 km",
    "solution": "Distance per litre = 450/35 = 90/7 km.\nDistance on 25 litres = 25 × 90/7 = 2250/7.\n≈ 321.43 km.",
    "exam": "GD Con - 30 Jan 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 118,
    "question": "Mohan goes to office from home at a speed of 20 km/h and returns to home from office at a certain speed. If the average speed is 24 km/h, then what is the speed while returning?",
    "options": [
      "32 km/h",
      "28 km/h",
      "26 km/h",
      "30 km/h"
    ],
    "correct": 3,
    "answer": "30 km/h",
    "solution": "Equal distances each way, so average speed = 2xy/(x + y).\nLet return speed = y: 24 = 2 × 20 × y/(20 + y).\n24(20 + y) = 40y, so 480 + 24y = 40y.\n16y = 480, y = 30 km/h.",
    "exam": "GD Con - 30 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 119,
    "question": "If Rs.X is the price of 10 pens that cost Rs.42 per dozen, and Y hours is the time taken to travel 175 km at 12.5 km/h, then the value of X² + Y² is:",
    "options": [
      "1850",
      "7245",
      "8811",
      "1421"
    ],
    "correct": 3,
    "answer": "1421",
    "solution": "Cost of 1 pen = 42/12 = Rs 3.5, so 10 pens cost X = 35.\nTime to cover 175 km at 12.5 km/h: Y = 175/12.5 = 14 hours.\nX² + Y² = 35² + 14² = 1225 + 196.\n= 1421.",
    "exam": "GD Con - 30 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 120,
    "question": "Mohan walks on a circular track 1500 metre in circumference. If the speed of Mohan is 75 metre/min, then what is the time taken by Mohan to cover one round of track?",
    "options": [
      "20 min",
      "22 min",
      "18 min",
      "15 min"
    ],
    "correct": 0,
    "answer": "20 min",
    "solution": "Time = distance ÷ speed.\n= 1500 m ÷ 75 m/min.\n= 20 minutes.",
    "exam": "GD Con - 30 Jan 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 121,
    "question": "Anand with his family travelled from Guntur to Rajahmundry by car at a speed of 50 km/h and returned to Guntur at a speed of 60 km/h. The average speed for the whole journey is: (Consider up to two decimal places)",
    "options": [
      "54.54 km/h",
      "64.54 km/h",
      "34.54 km/h",
      "44.54 km/h"
    ],
    "correct": 0,
    "answer": "54.54 km/h",
    "solution": "Same distance each way, so average speed = 2xy/(x + y).\n= 2 × 50 × 60/(50 + 60).\n= 6000/110 ≈ 54.54 km/h.",
    "exam": "GD Con - 31 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 122,
    "question": "From places A and B, which are 50 km apart, T covers half of the distance in 20 minutes. What should be his speed (in km/h) in the second half so that his average speed from A to B is 80 km/h?",
    "options": [
      "85.7",
      "75.8",
      "87.5",
      "57.8"
    ],
    "correct": 0,
    "answer": "85.7",
    "solution": "First half = 25 km in 20 min = 1/3 h.\nLet speed on the second 25 km = S; total time = 1/3 + 25/S.\nAverage speed 80 = 50 ÷ (1/3 + 25/S), so 1/3 + 25/S = 5/8.\n25/S = 5/8 − 1/3 = 7/24.\nS = 600/7 ≈ 85.7 km/h.",
    "exam": "GD Con - 31 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 123,
    "question": "An aeroplane flies along the four sides of a square field at the speeds of 150 km/h, 300 km/h, 450 km/h and 600 km/h. Find the average speed of the plane around the field.",
    "options": [
      "350 km/h",
      "228 km/h",
      "288 km/h",
      "225 km/h"
    ],
    "correct": 2,
    "answer": "288 km/h",
    "solution": "Let each side of the square = s km; total distance = 4s.\nTime = s/150 + s/300 + s/450 + s/600.\nWith LCM 1800: time = (12s + 6s + 4s + 3s)/1800 = 25s/1800.\nAverage speed = 4s ÷ (25s/1800) = 7200/25 = 288 km/h.",
    "exam": "GD Con - 31 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 124,
    "question": "A girl walks to a park situated 350 m from her house. It took her 3 mins to reach the park and 4 mins to return. What is the average speed of the girl (in km/h)?",
    "options": [
      "4 km/h",
      "6.5 km/h",
      "6 km/h",
      "5 km/h"
    ],
    "correct": 2,
    "answer": "6 km/h",
    "solution": "Total distance = 350 × 2 = 700 m.\nTotal time = 3 + 4 = 7 min = 420 s.\nAverage speed = 700/420 m/s = 5/3 m/s.\nIn km/h: 5/3 × 18/5 = 6 km/h.",
    "exam": "GD Con - 31 Jan 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 125,
    "question": "If a man climbs a hill at 6 km/h on the journey from foot to top of the hill and returns at 10 km/h, then find his average speed for the journey (in km/h).",
    "options": [
      "6.5",
      "4",
      "8",
      "7.5"
    ],
    "correct": 3,
    "answer": "7.5",
    "solution": "Up and back cover the same distance, so average speed = 2XY/(X + Y).\n= 2 × 6 × 10/(6 + 10).\n= 120/16 = 7.5 km/h.",
    "exam": "GD Con - 2 Feb 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 126,
    "question": "In a trip, Kiran travelled 50 miles per hour for 3 hours on bike. Further he travelled by car for 2 hours at 65 miles per hour. He stopped for 2 hours for rest. After rest he travelled on bike for 4 hours at 80 miles per hour to reach his destination. Find Kiran's average speed for the entire journey. (in miles per hour) (Rounded off to two places of decimals)",
    "options": [
      "54.54",
      "65.68",
      "60.06",
      "50.44"
    ],
    "correct": 0,
    "answer": "54.54",
    "solution": "Bike: 50 × 3 = 150 miles; car: 65 × 2 = 130 miles; then a 2-hour rest.\nBike again: 80 × 4 = 320 miles.\nTotal distance = 150 + 130 + 320 = 600 miles.\nTotal time including the rest = 3 + 2 + 2 + 4 = 11 h.\nAverage speed = 600/11 ≈ 54.54 miles/hour.",
    "exam": "GD Con - 2 Feb 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 127,
    "question": "A woman covers a certain distance by car at 75 km/h and immediately returns by the same car to the starting point at 100 km/h. What is the average speed of the car?",
    "options": [
      "95 2/7 km/h",
      "85 5/7 km/h",
      "93 3/7 km/h",
      "86 3/7 km/h"
    ],
    "correct": 1,
    "answer": "85 5/7 km/h",
    "solution": "Let one-way distance = D km.\nTotal time = D/75 + D/100 = D(4 + 3)/300 = 7D/300 h.\nAverage speed = 2D ÷ (7D/300) = 600/7.\n= 85 5/7 km/h.",
    "exam": "GD Con - 2 Feb 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 128,
    "question": "A thief is noticed by a policeman from a distance of 97 m. The thief starts running and the policeman chases him. The thief and the policeman run at a speed of 21 m/sec and 23 m/sec respectively. What is the time taken by the policeman to catch the thief?",
    "options": [
      "40 sec",
      "45 sec",
      "62.5 sec",
      "48.5 sec"
    ],
    "correct": 3,
    "answer": "48.5 sec",
    "solution": "Both run in the same direction, so relative speed = 23 − 21 = 2 m/s.\nGap = 97 m.\nTime to catch = 97 ÷ 2 = 48.5 s.",
    "exam": "CGL - 02 Dec 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 129,
    "question": "Two tourist buses start from the same point and move along two roads at right angles at speeds of 48 km/h and 36 km/h, respectively. the distance between the buses after 15 seconds is______",
    "options": [
      "175m",
      "350m",
      "250m",
      "150m"
    ],
    "correct": 2,
    "answer": "250m",
    "solution": "Bus A in 15 s: 48 × 5/18 × 15 = 200 m.\nBus B in 15 s: 36 × 5/18 × 15 = 150 m.\nThe tracks are at right angles, so distance² = 200² + 150² = 62500.\nDistance = 250 m.",
    "exam": "CGL - 05 Dec 2022 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 130,
    "question": "Two-thirds of a certain distance was covered at the speed of 45 km/h, one-fourth at the speed of 60 km/h and the rest at the speed of 75 km/h. Find the average speed per hour for the whole journey. (correct to 2 decimal places)",
    "options": [
      "51.25 km/h",
      "45.75 km/h",
      "58.25 km/h",
      "49.77 km/h"
    ],
    "correct": 3,
    "answer": "49.77 km/h",
    "solution": "Let total distance = 12x; parts are 8x (2/3), 3x (1/4) and x (the rest).\nTime = 8x/45 + 3x/60 + x/75.\nWith LCM 900: time = x(160 + 45 + 12)/900 = 217x/900.\nAverage speed = 12x ÷ (217x/900) = 10800/217 ≈ 49.77 km/h.",
    "exam": "CGL - 01 Dec 2022 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 131,
    "question": "If Ram covers a certain journey at 60% of his usual speed, he reaches the destination late by 36 min. His usual time (in min) to reach the destination is:",
    "options": [
      "60",
      "72",
      "50",
      "54"
    ],
    "correct": 3,
    "answer": "54",
    "solution": "Distance is fixed, so time varies inversely with speed.\nSpeed falls to 60% (ratio 5 : 3), so times are in the ratio 3 : 5.\nLet usual time = 3x and new time = 5x; the delay is 2x = 36 min.\nx = 18, so usual time = 3 × 18 = 54 min.",
    "exam": "CGL - 01 Dec 2022 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 132,
    "question": "A truck runs 492 km on 36 Litre of diesel. How many kilometres can it run on 33 Litre of diesel?",
    "options": [
      "454 km",
      "453 km",
      "451km",
      "452km"
    ],
    "correct": 2,
    "answer": "451km",
    "solution": "Mileage = 492/36 = 41/3 km per litre.\nDistance on 33 litres = 41/3 × 33.\n= 41 × 11 = 451 km.",
    "exam": "CGL - 01 Dec 2022 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 133,
    "question": "If a man travels at 1/x km/h on a journey and returns at 1/x² km/h, then his average speed for the journey is:",
    "options": [
      "(x + 1)/x²",
      "2/(x + x²)",
      "1/(x + x²)",
      "2x²/(x + 1)"
    ],
    "correct": 1,
    "answer": "2/(x + x²)",
    "solution": "Equal distances, so average speed = 2ab/(a + b) with a = 1/x and b = 1/x².\nNumerator: 2 × 1/x × 1/x² = 2/x³.\nDenominator: 1/x + 1/x² = (x + 1)/x².\nAverage = (2/x³) × x²/(x + 1) = 2/(x(x + 1)) = 2/(x² + x).",
    "exam": "CGL - 02 Dec 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 134,
    "question": "A thief steals a bike at 12:30 p.m. and drives it at 48km/h. But the theft is discovered after half an hour. The bike owner starts to chase him on another bike at 58km/h. The thief will be caught at _______.",
    "options": [
      "3:40 p.m.",
      "3:54 p.m.",
      "3:10 p.m.",
      "3:24 p.m."
    ],
    "correct": 3,
    "answer": "3:24 p.m.",
    "solution": "In the half hour head start the thief covers 48 × 0.5 = 24 km.\nSame direction, so relative speed = 58 − 48 = 10 km/h.\nTime to catch = 24/10 = 2.4 h = 2 h 24 min.\nCaught at 1 p.m. + 2 h 24 min = 3:24 p.m.",
    "exam": "CGL - 03 Dec 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 135,
    "question": "Vikas covered a certain distance by bike. If he covers 40% of the distance at 40 km/h, 50% of the distance at 25 km/h and the remaining 10% distance at 10 km/h. Find his average speed over the whole distance.",
    "options": [
      "25 km/h",
      "28 km/h",
      "26 km/h",
      "30 km/h"
    ],
    "correct": 0,
    "answer": "25 km/h",
    "solution": "Let total distance = 10x: 4x at 40 km/h, 5x at 25 km/h, x at 10 km/h.\nTime = 4x/40 + 5x/25 + x/10 = 0.1x + 0.2x + 0.1x = 0.4x.\nAverage speed = 10x ÷ 0.4x = 25 km/h.",
    "exam": "CGL - 03 Dec 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 136,
    "question": "A policeman saw a thief from a distance of 450 m. When the policeman started chasing him, the thief also started running. The ratio of speeds of the thief to the policeman is 7 : 8. After running how much distance (in km) can the policeman catch the thief?",
    "options": [
      "3.75",
      "3.4",
      "3.6",
      "3.15"
    ],
    "correct": 2,
    "answer": "3.6",
    "solution": "Let the speeds of the policeman and the thief be 8x and 7x.\nSame direction, so relative speed = 8x − 7x = x.\nTime to close the 450 m gap = 450/x.\nDistance run by the policeman = 8x × 450/x = 3600 m = 3.6 km.",
    "exam": "CGL - 05 Dec 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 137,
    "question": "R jogs at twice the speed of walking and runs at twice the speed of jogging. From his home to office, he covers half of the distance by walking and the rest by jogging. From his office to home, he covers half the distance jogging and the rest by running. What is his average speed (in km/h) in a complete round from his home to office and back home if the distance between his office and home is 10 km and he walks at the speed of 5 km/h?",
    "options": [
      "90/8",
      "60/8",
      "60/9",
      "80/9"
    ],
    "correct": 3,
    "answer": "80/9",
    "solution": "Walking 5 km/h, jogging 10 km/h, running 20 km/h; total distance = 10 + 10 = 20 km.\nTo office (5 km walk + 5 km jog): 5/5 + 5/10 = 3/2 h.\nBack home (5 km jog + 5 km run): 5/10 + 5/20 = 3/4 h.\nTotal time = 3/2 + 3/4 = 9/4 h.\nAverage speed = 20 ÷ (9/4) = 80/9 km/h.",
    "exam": "CGL - 05 Dec 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 138,
    "question": "A person travels from P to Q at a speed of 50 km/h and returns by increasing his speed by 60%. What is his average speed for both the trips?",
    "options": [
      "35.61 km/h",
      "61.53 km/h",
      "31.56 km/h",
      "16.53 km/h"
    ],
    "correct": 1,
    "answer": "61.53 km/h",
    "solution": "Take P to Q = 50 km, so the round trip = 100 km.\nP to Q at 50 km/h takes 1 h.\nReturn speed = 160% of 50 = 80 km/h, taking 50/80 = 5/8 h.\nAverage speed = 100 ÷ (1 + 5/8) = 800/13 ≈ 61.53 km/h.",
    "exam": "CGL - 05 Dec 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 139,
    "question": "Which of the following is NOT a correct statement?",
    "options": [
      "The speed of 20 m/s is less than the speed of 85 km/h.",
      "Time may be calculated by dividing the distance by the speed.",
      "Covering the same distance in lesser time implies a higher speed.",
      "The speed of 99 km/h is less than the speed of 24 m/s."
    ],
    "correct": 3,
    "answer": "The speed of 99 km/h is less than the speed of 24 m/s.",
    "solution": "I: 20 m/s = 20 × 18/5 = 72 km/h, which is less than 85 km/h, so true.\nII: Speed = distance/time gives time = distance/speed, so true.\nIII: For a fixed distance, speed is inversely proportional to time, so less time means more speed: true.\nIV: 99 km/h = 99 × 5/18 = 27.5 m/s, which is more than 24 m/s, so this statement is false.\nThe false statement is option 4.",
    "exam": "CGL - 05 Dec 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 140,
    "question": "Prasad goes 96 kilometers on a bike at a speed of 16 km/h, 124 kilometers at 31 km/h in a car, and 105 kilometers at 7 km/h in a horsecart. Find his average speed for the entire distance travelled.",
    "options": [
      "16 km/h",
      "13 km/h",
      "17 km/h",
      "11 km/h"
    ],
    "correct": 1,
    "answer": "13 km/h",
    "solution": "Times: 96/16 = 6 h, 124/31 = 4 h, 105/7 = 15 h.\nTotal time = 6 + 4 + 15 = 25 h.\nTotal distance = 96 + 124 + 105 = 325 km.\nAverage speed = 325/25 = 13 km/h.",
    "exam": "CGL - 05 Dec 2022 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 141,
    "question": "A policeman sees a chain snatcher at a distance of 500 m. He starts chasing the chain snatcher who is running at a speed of 5 m/s, while the policeman is chasing him at a speed of 15 m/s. Find the distance covered by the chain snatcher, when he is caught by the policeman.",
    "options": [
      "200 m",
      "180 m",
      "150 m",
      "250 m"
    ],
    "correct": 3,
    "answer": "250 m",
    "solution": "Same direction, so relative speed = 15 − 5 = 10 m/s.\nTime to close the 500 m gap = 500/10 = 50 s.\nDistance run by the thief in 50 s = 5 × 50 = 250 m.",
    "exam": "CGL - 03 Dec 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 142,
    "question": "A dog saw a cat at a distance of 280 m. The cat started running at the speed of 10 km/hr and the dog also ran to catch it with the speed of 24 km/hr. How much time will the dog take to catch the cat?",
    "options": [
      "1.4 min",
      "1.5min",
      "1.2min",
      "1.3min"
    ],
    "correct": 2,
    "answer": "1.2min",
    "solution": "Relative speed = 24 − 10 = 14 km/h = 14 × 5/18 = 35/9 m/s.\nGap = 280 m.\nTime = 280 ÷ (35/9) = 72 s.\n72 s = 1.2 min.",
    "exam": "CGL - 06 Dec 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 143,
    "question": "A car starts from point A towards point B, travelling at the speed of 20 km/h. 1 1/2 hours later another car starts from point A, travelling at the speed of 30 km/h, and reaches B 2 1/2 hours before the first car. Find the distance between A and B.",
    "options": [
      "300km",
      "240km",
      "260km",
      "280 km"
    ],
    "correct": 1,
    "answer": "240km",
    "solution": "Let AB = D km. First car takes D/20 h; second car takes D/30 h.\nThe second car starts 1.5 h later and arrives 2.5 h earlier, so D/20 − D/30 = 1.5 + 2.5 = 4.\nD(3 − 2)/60 = 4, so D/60 = 4.\nD = 240 km.",
    "exam": "CGL - 03 Dec 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 144,
    "question": "A bus goes to Mumbai from Delhi at the speed of 60 km/h for 60% of the journey, and covers the remaining part of its journey at the speed of 70 km/h. What is the average speed of the bus (in km/h) during the entire journey under consideration?",
    "options": [
      "67",
      "64",
      "66",
      "65"
    ],
    "correct": 1,
    "answer": "64",
    "solution": "Let the distance = x.\nTime for 60% at 60 km/h = 0.6x/60 = x/100.\nTime for 40% at 70 km/h = 0.4x/70 = x/175.\nAverage speed = x ÷ (x/100 + x/175) = 17500/275.\n≈ 63.6, i.e. about 64 km/h.",
    "exam": "CHSL - 26 May 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 145,
    "question": "Ram is travelling at a speed of 72 km per hour while Shyam is travelling at a speed of 90 km per hour. What is the difference in their speeds (in metres per second)?",
    "options": [
      "5",
      "4",
      "6",
      "7"
    ],
    "correct": 0,
    "answer": "5",
    "solution": "Ram's speed = 72 km/h, Shyam's speed = 90 km/h.\nDifference = 90 − 72 = 18 km/h.\nIn m/s: 18 × 1000/3600 = 5 m/s.",
    "exam": "CHSL - 26 May 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 146,
    "question": "A man completes a journey in ten hours. He travels at a speed of 21 km/h for the first half of the journey and at a speed of 24 km/h for the second half. Calculate the total distance travelled (in kilometres).",
    "options": [
      "212",
      "224",
      "235",
      "230"
    ],
    "correct": 1,
    "answer": "224",
    "solution": "Let the whole distance be 2D, so each half is D.\nTime for first half = D/21, time for second half = D/24.\nD/21 + D/24 = 10 ⇒ (8D + 7D)/168 = 10.\n15D = 1680 ⇒ D = 112.\nTotal distance = 2 × 112 = 224 km.",
    "exam": "CHSL - 25 May 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 147,
    "question": "The distance traveled by a person varies directly with the duration of the journey. If the person travels 378 km in 7 hours, in how many hours will the person cover 918 km?",
    "options": [
      "16",
      "15",
      "18",
      "17"
    ],
    "correct": 3,
    "answer": "17",
    "solution": "Speed = 378/7 = 54 km/h.\nTime for 918 km = 918/54.\n= 17 hours.",
    "exam": "CHSL - 25 May 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 148,
    "question": "Sunila drove her car at an average speed of 45 km/h for the first 75 km of a trip, and then at an average speed of 70 km/h for the remaining 45 km of the trip. If she made no stops during the trip, what was Sunila's average speed (in km/h) for the entire trip?",
    "options": [
      "52",
      "51 3/7",
      "51",
      "51 93/97"
    ],
    "correct": 3,
    "answer": "51 93/97",
    "solution": "Time for first 75 km = 75/45 = 5/3 h.\nTime for next 45 km = 45/70 = 9/14 h.\nTotal time = 5/3 + 9/14 = (70 + 27)/42 = 97/42 h.\nTotal distance = 75 + 45 = 120 km.\nAverage speed = 120 ÷ (97/42) = 5040/97 = 51 93/97 km/h.",
    "exam": "CHSL - 31 May 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 149,
    "question": "Ramesh drives from his home at a speed of 40 km/h and reaches his college 25 minutes late. The next day he increases his speed by 10 km/h, yet he is late by 10 minutes. How far is his college from his home?",
    "options": [
      "50 km",
      "55 km",
      "45 km",
      "60 km"
    ],
    "correct": 0,
    "answer": "50 km",
    "solution": "Let distance = D km and the on-time travel time = t.\nAt 40 km/h: D/40 = t + 25 min; at 50 km/h: D/50 = t + 10 min.\nSubtracting: D/40 − D/50 = 15 min = 1/4 h.\n(5D − 4D)/200 = 1/4 ⇒ D/200 = 1/4.\nD = 50 km.",
    "exam": "CHSL - 24 May 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 150,
    "question": "A man travelled by car from city A to city B at a speed of 24 km/h and returned from city B to city A at 16 km/h. Find his average speed over the whole journey.",
    "options": [
      "19.5 km/h",
      "20 km/h",
      "19 km/h",
      "19.2 km/h"
    ],
    "correct": 3,
    "answer": "19.2 km/h",
    "solution": "For equal distances, average speed = 2xy/(x + y).\nx = 24 km/h (A to B), y = 16 km/h (B to A).\nAverage = (2 × 24 × 16)/(24 + 16) = 768/40.\n= 19.2 km/h.",
    "exam": "CHSL - 30 May 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 151,
    "question": "The ratio of the distances Ravina and Suhel had to travel from their respective houses to their workplaces was 4 : 7. If Suhel had to travel 63 km, how much did Ravina have to travel?",
    "options": [
      "40 km",
      "32 km",
      "39 km",
      "36 km"
    ],
    "correct": 3,
    "answer": "36 km",
    "solution": "Take the distances of Ravina and Suhel as 4x and 7x.\nSuhel's distance 7x = 63 ⇒ x = 9.\nRavina's distance = 4 × 9 = 36 km.",
    "exam": "CHSL - 3 June 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 152,
    "question": "Ruksana travelled at 60 km/h while going from point A to point B, and returned via the same route at a different speed. If Ruksana's overall average speed during the two-way journey was 48 km/h, what was her speed while travelling from B to A?",
    "options": [
      "42 km/h",
      "40 km/h",
      "45 km/h",
      "36 km/h"
    ],
    "correct": 1,
    "answer": "40 km/h",
    "solution": "Let AB = D km and return speed = x km/h; speed A to B = 60 km/h.\nAverage speed = 2D/(D/60 + D/x) = 48.\n⇒ 2/(1/60 + 1/x) = 48 ⇒ 1/60 + 1/x = 1/24.\n1/x = 1/24 − 1/60 = (5 − 2)/120 = 1/40.\nx = 40 km/h.",
    "exam": "CHSL - 2 June 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 153,
    "question": "What distance will be covered by a bus moving at 108 km/h in 40 seconds?",
    "options": [
      "1 km 600 m",
      "1 km 400 m",
      "1 km 800 m",
      "1 km 200 m"
    ],
    "correct": 3,
    "answer": "1 km 200 m",
    "solution": "108 km/h = 108 × 5/18 = 30 m/s.\nDistance = 30 × 40 = 1200 m.\n= 1 km 200 m.",
    "exam": "CHSL - 2 June 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 154,
    "question": "With an average speed of 60 km/h, a train reaches its destination on time. If it goes with an average speed of 45 km/h, it is late by 20 minutes. The distance covered by the train is _____.",
    "options": [
      "30 km",
      "40 km",
      "50 km",
      "60 km"
    ],
    "correct": 3,
    "answer": "60 km",
    "solution": "Speeds are in ratio 60 : 45 = 4 : 3, so times are in ratio 3 : 4; let them be 3x and 4x.\nDifference 4x − 3x = 20 min ⇒ x = 20 min = 1/3 h.\nTime at 60 km/h = 3x = 1 h.\nDistance = 60 × 1 = 60 km.",
    "exam": "CHSL - 3 June 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 155,
    "question": "A man runs 200 metres in 24 seconds. His speed is:",
    "options": [
      "30 km/h",
      "32km/h",
      "24 km/h",
      "33km/h"
    ],
    "correct": 0,
    "answer": "30 km/h",
    "solution": "Speed = 200/24 m/s = 25/3 m/s.\nConvert: 25/3 × 18/5 = 30 km/h.",
    "exam": "CHSL - 2 June 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 156,
    "question": "While travelling from Nashik to Daman, Harsh drove for 1 hour at a speed of 50 km/h and for the next three hours at 60 km/h. What was his average speed for the whole trip?",
    "options": [
      "56 km/h",
      "57.5 km/h",
      "55 km/h",
      "58.5 km/h"
    ],
    "correct": 1,
    "answer": "57.5 km/h",
    "solution": "Distance in first hour = 1 × 50 = 50 km.\nDistance in next 3 hours = 3 × 60 = 180 km.\nTotal = 230 km in 4 hours.\nAverage speed = 230/4 = 57.5 km/h.",
    "exam": "CHSL - 2 June 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 157,
    "question": "A person runs at an average speed of 20 km/h for 30 minutes and cycles at a speed of 32 km/h for 1 hour 15 minutes. Calculate the average speed (in km/h, rounded off to 1 decimal place).",
    "options": [
      "30.5",
      "28.6",
      "25.4",
      "26.3"
    ],
    "correct": 1,
    "answer": "28.6",
    "solution": "Running: 20 km/h for 30 min = 1/2 h ⇒ 10 km.\nCycling: 32 km/h for 1 h 15 min = 5/4 h ⇒ 40 km.\nTotal distance = 50 km, total time = 1/2 + 5/4 = 7/4 h.\nAverage speed = 50 ÷ 7/4 = 200/7 ≈ 28.6 km/h.",
    "exam": "CHSL - 3 June 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 158,
    "question": "A bus can travel 20% faster than a scooter. Both start from point P at at the same time and reach point Q, 60 km away from the point P, at the same time. On the way, however, the bus lost about 10 minutes while stopping at bus stations, while the scooter did not stop anywhere. What is the speed of the bus?",
    "options": [
      "68 km/h",
      "80 km/h",
      "60 km/h",
      "72 km/h"
    ],
    "correct": 3,
    "answer": "72 km/h",
    "solution": "Bus is 20% faster, so scooter : bus = 5x : 6x.\nThe bus loses 10 min = 1/6 h, so its running time is 1/6 h less than the scooter's.\n60/5x − 60/6x = 1/6 ⇒ 12/x − 10/x = 1/6.\n2/x = 1/6 ⇒ x = 12.\nBus speed = 6 × 12 = 72 km/h.",
    "exam": "MTS - 15 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 159,
    "question": "A leaves station P at 8 : 00 a.m. and reaches station Q at 11 : 00 a.m. B leaves station Q at 9 : 00 a.m. and reaches station P at 11 : 00 a.m. At what time will they cross each other?",
    "options": [
      "10 : 00 a.m.",
      "10 : 05 a.m.",
      "9 : 48 a.m.",
      "9 : 52 a.m."
    ],
    "correct": 2,
    "answer": "9 : 48 a.m.",
    "solution": "A takes 3 h (8 to 11 am), B takes 2 h (9 to 11 am).\nTake PQ = 6 km (LCM of 3 and 2): speed of A = 2 km/h, speed of B = 3 km/h.\nBy 9 am A has covered 2 km, leaving 4 km.\nThey now approach each other at 2 + 3 = 5 km/h.\nTime = 4/5 h = 48 min, so they cross at 9 : 48 am.",
    "exam": "MTS - 15 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 160,
    "question": "If a taxi travels 600 m 12 min then how fast is it going?",
    "options": [
      "45 m/min",
      "90 m/min",
      "50 m/min",
      "70 m/min"
    ],
    "correct": 2,
    "answer": "50 m/min",
    "solution": "Distance = 600 m, time = 12 min.\nSpeed = 600/12 = 50 m/min.",
    "exam": "MTS - 15 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 161,
    "question": "An airplane covers a distance of 900 km in 1.5 hours. What is the speed of the airplane?",
    "options": [
      "500 km/h",
      "300 km/h",
      "600 km/h",
      "400 km/h"
    ],
    "correct": 2,
    "answer": "600 km/h",
    "solution": "Speed = distance/time = 900/1.5.\n= 600 km/h.",
    "exam": "MTS - 15 July 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 162,
    "question": "Walking towards a bus stop at 5/7 of his usual speed, Rakesh missed the bus by 10 minutes. What is the usual time that Rakesh takes to reach the bus stop just in time for the bus?",
    "options": [
      "30 minutes",
      "25 minutes",
      "15 minutes",
      "20 minutes"
    ],
    "correct": 1,
    "answer": "25 minutes",
    "solution": "New speed is 5/7 of usual, so speeds are 7x : 5x and times are 5x : 7x.\nExtra time = 7x − 5x = 2x = 10 min.\nx = 5 min.\nUsual time = 5x = 25 minutes.",
    "exam": "MTS - 18 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 163,
    "question": "What distance will be covered by a car moving at 72 km/h in 10 seconds?",
    "options": [
      "200 m",
      "50 m",
      "20 m",
      "100 m"
    ],
    "correct": 0,
    "answer": "200 m",
    "solution": "72 km/h = 72 × 5/18 = 20 m/s.\nDistance in 10 s = 20 × 10 = 200 m.",
    "exam": "MTS - 19 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 164,
    "question": "If a person goes from home to his college at a speed of 12 km/h, he reaches 7 minutes early. If he goes at a speed of 8 km/h, he reaches 14 minutes late. What is the distance between his home and his college?",
    "options": [
      "9.2 km",
      "9.6 km",
      "8.4 km",
      "7.6 km"
    ],
    "correct": 2,
    "answer": "8.4 km",
    "solution": "Let distance = D km.\nTime gap between the two cases = 7 min early to 14 min late = 21 min = 21/60 h.\nD/8 − D/12 = 21/60 ⇒ D/24 = 7/20.\nD = 168/20 = 8.4 km.",
    "exam": "MTS - 19 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 165,
    "question": "To make a certain journey, a distance of 10 km is travelled on foot in 3 hours, a distance of 120 km is travelled by car in 3 hours, and a distance of 70 km is travelled by scooter in 4 hours. What is the average speed of the total journey?",
    "options": [
      "50",
      "35",
      "45",
      "20"
    ],
    "correct": 3,
    "answer": "20",
    "solution": "Total distance = 10 + 120 + 70 = 200 km.\nTotal time = 3 + 3 + 4 = 10 h.\nAverage speed = 200/10 = 20 km/h.",
    "exam": "MTS - 19 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 166,
    "question": "A bus starts from a bus station after every 30 minutes in the same direction. The speed of each bus is the same. Z is riding a bike in the opposite direction at a speed of 25 km/h. Z meets each bus in 20 minutes. What is the speed of each bus?",
    "options": [
      "50 km/h",
      "75 km/h",
      "30 km/h",
      "60 km/h"
    ],
    "correct": 0,
    "answer": "50 km/h",
    "solution": "Let each bus run at X km/h; buses 30 min apart are X × 1/2 = X/2 km apart.\nZ moves opposite at 25 km/h, so relative speed = X + 25.\nZ closes the gap X/2 in 20 min: (X + 25) × 1/3 = X/2.\n2X + 50 = 3X ⇒ X = 50 km/h.",
    "exam": "MTS - 19 July 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 167,
    "question": "Points P and Q are 400 km apart. A person starts from P towards Q at 6 a.m. at a speed of 20 km/h. Another person starts from Q towards P at 6 : 30 a.m. at a speed of 30 km/h. At what time will they meet?",
    "options": [
      "1 : 48 p.m",
      "2 : 18 p.m",
      "1 : 38 p.m",
      "2 : 28 p.m"
    ],
    "correct": 1,
    "answer": "2 : 18 p.m",
    "solution": "From 6:00 to 6:30 a.m. the first person covers 20 × 1/2 = 10 km.\nRemaining gap = 400 − 10 = 390 km.\nThey approach at 20 + 30 = 50 km/h.\nTime = 390/50 = 7.8 h = 7 h 48 min.\nMeeting time = 6:30 a.m. + 7 h 48 min = 2:18 p.m.",
    "exam": "MTS - 20 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 168,
    "question": "A girl, walking at 5/6 of her usual speed, misses the bus by 7 minutes. How long does she usually take to reach the bus stop?",
    "options": [
      "24 minutes",
      "35 minutes",
      "30 minutes",
      "60 minutes"
    ],
    "correct": 1,
    "answer": "35 minutes",
    "solution": "At 5/6 of usual speed, time becomes 6/5 of usual time t.\nExtra time = 6t/5 − t = t/5 = 7 min.\nt = 35 minutes.",
    "exam": "MTS - 21 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 169,
    "question": "A person crosses a 500 m long street in 5 minutes. What is his speed in km/h?",
    "options": [
      "5",
      "4",
      "6",
      "7"
    ],
    "correct": 2,
    "answer": "6",
    "solution": "5 min = 300 s.\nSpeed = 500/300 = 5/3 m/s.\nIn km/h: 5/3 × 18/5 = 6 km/h.",
    "exam": "MTS - 21 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 170,
    "question": "A man completes his journey in 6 hours. He covers half the distance at 10 km/h and the rest at 20 km/h. The length of the journey is:",
    "options": [
      "30 km",
      "10 km",
      "80 km",
      "20 km"
    ],
    "correct": 2,
    "answer": "80 km",
    "solution": "Let each half be d km.\nd/10 + d/20 = 6 ⇒ 3d/20 = 6.\nd = 40.\nTotal length = 2 × 40 = 80 km.",
    "exam": "MTS - 21 July 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 171,
    "question": "Riya and George start walking towards each other from their houses at the speeds of 6 km/h and 8 km/h, respectively. After how long will they meet if the distance between their houses is 28 km.",
    "options": [
      "5 h",
      "1.5 h",
      "3 h",
      "2 h"
    ],
    "correct": 3,
    "answer": "2 h",
    "solution": "Walking towards each other, relative speed = 6 + 8 = 14 km/h.\nTime = 28/14 = 2 h.",
    "exam": "MTS - 20 July 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 172,
    "question": "A car starts at a speed of 30 km/h and increases its speed by 5 km/h after every hour. Another car has a constant speed of 40 km/h. In how much time will both the cars cover an equal distance?",
    "options": [
      "6 hours",
      "3hours",
      "5hours",
      "4hours"
    ],
    "correct": 2,
    "answer": "5hours",
    "solution": "First car covers 30, 35, 40, 45, 50 km in successive hours.\nIn 5 hours it covers 30 + 35 + 40 + 45 + 50 = 200 km.\nSecond car at 40 km/h covers 40 × 5 = 200 km in 5 hours.\nSo both cover equal distance after 5 hours.",
    "exam": "MTS - 20 July 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 173,
    "question": "An car moves through 20 m in 3 minutes and the next 50 km at a speed of 100 km/h. What is the approximate average speed of the car?",
    "options": [
      "22.38 m/s",
      "20 m/s",
      "25.26 m/s",
      "26.28 m/s"
    ],
    "correct": 2,
    "answer": "25.26 m/s",
    "solution": "Total distance = 20 m + 50 km = 50020 m.\nTime for 50 km at 100 km/h = 1/2 h = 30 min; total time = 3 + 30 = 33 min = 1980 s.\nAverage speed = 50020/1980 ≈ 25.26 m/s.",
    "exam": "MTS - 25 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 174,
    "question": "A man travels for 3 minutes at a speed of 22 km/h. What is the distance travelled by the man?",
    "options": [
      "2200 metres",
      "550 metres",
      "1650 metres",
      "1100 metres"
    ],
    "correct": 3,
    "answer": "1100 metres",
    "solution": "22 km/h = 22000 m per 60 min = 1100/3 m per min.\nDistance in 3 min = 1100/3 × 3 = 1100 m.",
    "exam": "MTS - 25 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 175,
    "question": "A car covers the first 30 km at a speed of 60 kmph and the next 20 km at 80 kmph. Find the average speed.",
    "options": [
      "65.67 kmph",
      "65.33 kmph",
      "66.33 kmph",
      "66.67 kmph"
    ],
    "correct": 3,
    "answer": "66.67 kmph",
    "solution": "Time for 30 km at 60 km/h = 1/2 h.\nTime for 20 km at 80 km/h = 1/4 h.\nTotal distance = 50 km, total time = 3/4 h.\nAverage speed = 50 ÷ 3/4 = 200/3 ≈ 66.67 km/h.",
    "exam": "NTPC - 9 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 176,
    "question": "Two cycles start from a house with a speed of 24 km/hr at an interval of 15 minutes. With how much speed (km/hr) does the woman coming from the opposite direction towards the house have to travel to meet the cycles at an interval of 10 minutes?",
    "options": [
      "13",
      "11",
      "12",
      "14"
    ],
    "correct": 2,
    "answer": "12",
    "solution": "Gap between the two cycles = 24 × 15/60 = 6 km.\nLet the woman's speed be x km/h; she and the second cycle approach at (24 + x) km/h.\nThey close the 6 km gap in 10 min: (24 + x) × 10/60 = 6.\n24 + x = 36 ⇒ x = 12 km/h.",
    "exam": "NTPC - 11 April 2021 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 177,
    "question": "Azhar can complete a journey in 10 hours. He travels the first half of the journey at a speed of 21 km/hr and the balance at 24 km/h. Find the total distance (in km).",
    "options": [
      "234",
      "225",
      "224",
      "232"
    ],
    "correct": 2,
    "answer": "224",
    "solution": "Let total distance = D; each half is D/2.\nTime = (D/2)/21 + (D/2)/24 = D/42 + D/48.\nD/42 + D/48 = 10 ⇒ (8D + 7D)/336 = 10.\n15D = 3360 ⇒ D = 224 km.",
    "exam": "NTPC - 29 March 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 178,
    "question": "A man walks at a speed of 3 kmph. He doubles his speed after reaching exactly half way. He walks for 5 hours in all. What is the total distance travelled by him?",
    "options": [
      "18 km",
      "20 km",
      "10 km",
      "9 km"
    ],
    "correct": 1,
    "answer": "20 km",
    "solution": "Let each half be d km.\nFirst half at 3 km/h takes d/3 h; second half at 6 km/h takes d/6 h.\nd/3 + d/6 = 5 ⇒ d/2 = 5 ⇒ d = 10.\nTotal distance = 2 × 10 = 20 km.",
    "exam": "NTPC - 30 March 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 179,
    "question": "Ram and Rahim standing at a distance of 680m run towards each other at a speed of 8 m/sec and 9 m/sec respectively. After how long will they meet?",
    "options": [
      "17 sec",
      "24 sec",
      "40 sec",
      "36 sec"
    ],
    "correct": 2,
    "answer": "40 sec",
    "solution": "Running towards each other, relative speed = 8 + 9 = 17 m/s.\nTime to meet = 680/17 = 40 s.",
    "exam": "NTPC - 29 March 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 180,
    "question": "A man walks at a certain speed and reaches his destination which is 6 km in 1 hr 40 minutes. If he runs the same distance in 1 hour 20 minutes what is the difference in speed?",
    "options": [
      "1 km/hr",
      "0.9km/hr",
      "1.5km/hr",
      "1.9km/hr"
    ],
    "correct": 1,
    "answer": "0.9km/hr",
    "solution": "Walking time = 1 h 40 min = 5/3 h ⇒ speed = 6 ÷ 5/3 = 3.6 km/h.\nRunning time = 1 h 20 min = 4/3 h ⇒ speed = 6 ÷ 4/3 = 4.5 km/h.\nDifference = 4.5 − 3.6 = 0.9 km/h.",
    "exam": "NTPC - 3 April 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 181,
    "question": "Car B is moving twice as fast as car A. If car A covers a distance of 90 km in 1.5 hrs, what is the speed of car B?",
    "options": [
      "60 kmph",
      "90 kmph",
      "100 kmph",
      "120 kmph"
    ],
    "correct": 3,
    "answer": "120 kmph",
    "solution": "Speed of car A = 90 ÷ 1.5 = 60 km/h.\nCar B is twice as fast: 2 × 60 = 120 km/h.",
    "exam": "NTPC - 30 March 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 182,
    "question": "The speed of car B is half the speed of car A. If car A covers a distance of 120 km in 1.5 hours, what is the speed of car B?",
    "options": [
      "40 kmph",
      "60 kmph",
      "30 kmph",
      "50 kmph"
    ],
    "correct": 0,
    "answer": "40 kmph",
    "solution": "Speed of car A = 120 ÷ 1.5 = 80 km/h.\nCar B is half as fast: 80/2 = 40 km/h.",
    "exam": "NTPC - 31 March 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 183,
    "question": "A man travelled at 40 kmph. Had he increased his speed by 16 kmph, he would have covered 80 km more in the same time. Find the actual distance travelled.",
    "options": [
      "400 km",
      "200 km",
      "300 km",
      "480 km"
    ],
    "correct": 1,
    "answer": "200 km",
    "solution": "Let the actual distance = D km at 40 km/h; at 40 + 16 = 56 km/h he would cover D + 80 km in the same time.\nD/40 = (D + 80)/56.\n56D = 40D + 3200 ⇒ 16D = 3200.\nD = 200 km.",
    "exam": "NTPC - 31 March 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 184,
    "question": "The ratio between the speeds of two buses is 11 : 9. If the second bus runs 270 km in 15 hours, then the speed of the first bus is?",
    "options": [
      "23 km/hr",
      "11 km/hr",
      "2km/hr",
      "22km/hr"
    ],
    "correct": 3,
    "answer": "22km/hr",
    "solution": "Speed of second bus = 270/15 = 18 km/h.\nFirst : second = 11 : 9.\nSpeed of first bus = 11/9 × 18 = 22 km/h.",
    "exam": "NTPC - 18 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 185,
    "question": "How long will Ramesh take to run round a square park of edge 50 metres, if he runs at the rate of 18 km/hr?",
    "options": [
      "40 sec",
      "20 sec",
      "80 sec",
      "160 sec"
    ],
    "correct": 0,
    "answer": "40 sec",
    "solution": "Perimeter of the square park = 4 × 50 = 200 m.\n18 km/h = 18 × 5/18 = 5 m/s.\nTime = 200/5 = 40 s.",
    "exam": "NTPC - 18 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 186,
    "question": "A bus is running at a speed of 90 kmph. What distance will it cover in 20 seconds?",
    "options": [
      "500 m",
      "450 m",
      "180 m",
      "600 m"
    ],
    "correct": 0,
    "answer": "500 m",
    "solution": "90 km/h = 90 × 5/18 = 25 m/s.\nDistance in 20 s = 25 × 20 = 500 m.",
    "exam": "NTPC - 16 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 187,
    "question": "Josna takes 4 hrs 30 minutes in walking a distance and riding back to same place where she started. She could walk both ways in 5 hr 40 minutes. The time taken by her to ride back both ways is.",
    "options": [
      "3 hr 20 min",
      "3 hr 35min",
      "3 hr 45min",
      "3 hr 15min"
    ],
    "correct": 0,
    "answer": "3 hr 20 min",
    "solution": "Walk one way + ride one way = 4 h 30 min = 270 min.\nWalk both ways = 5 h 40 min = 340 min ⇒ one walk = 170 min.\nOne ride = 270 − 170 = 100 min.\nRide both ways = 200 min = 3 h 20 min.",
    "exam": "NTPC - 11 April 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 188,
    "question": "During the morning walk, a man covers a distance of 3 km, 4 km, 3.5 km, 5 km, and 4.5 km from Monday to Friday, respectively. How much distance should he cover on two more days, so that his average per week becomes 4 km per day?",
    "options": [
      "4",
      "8",
      "5",
      "6"
    ],
    "correct": 1,
    "answer": "8",
    "solution": "Monday to Friday total = 3 + 4 + 3.5 + 5 + 4.5 = 20 km.\nFor an average of 4 km/day over 7 days, weekly total = 28 km.\nRequired on the remaining two days = 28 − 20 = 8 km.",
    "exam": "NTPC - 9 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 189,
    "question": "A bus runs at 50 kmph. if the speed is increasd by 10 kmph, it will cover 20 km more in the same time. Find the actual distance covered?",
    "options": [
      "100 km",
      "150 km",
      "200 km",
      "250 km"
    ],
    "correct": 0,
    "answer": "100 km",
    "solution": "Increasing speed by 10 km/h adds 20 km in the same time.\nSo time = 20/10 = 2 h.\nActual distance = 50 × 2 = 100 km.",
    "exam": "NTPC - 9 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 190,
    "question": "Two places, A and B are 3710 kms from each other. A train leaves from A to B at the same time another train leaves B to A. The two trains meet at the end of 35 hours. If the train travelling from A to B travels 35 kmph faster than the other. Find the speed of the faster train. (In kmph)",
    "options": [
      "73.5",
      "71.5",
      "72.5",
      "70.5"
    ],
    "correct": 3,
    "answer": "70.5",
    "solution": "Trains moving towards each other meet in 35 h, so relative speed = 3710/35 = 106 km/h.\nLet slower speed = x; faster = x + 35.\nx + x + 35 = 106 ⇒ 2x = 71 ⇒ x = 35.5.\nFaster train = 35.5 + 35 = 70.5 km/h.",
    "exam": "UP SI - 2 Dec 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 191,
    "question": "A person cycles from hostel to college at a speed of 20 kmph and reaches 17.5 minutes late. If he cycles at a speed of 24 kmph and reaches early by 17.5 minutes, find the distance between the hostel and college.(In km)",
    "options": [
      "70",
      "67",
      "69",
      "65"
    ],
    "correct": 0,
    "answer": "70",
    "solution": "Time gap between the two trips = 17.5 late to 17.5 early = 35 min = 35/60 h.\nDistance = (product of speeds ÷ difference of speeds) × time gap.\n= (20 × 24)/(24 − 20) × 35/60 = 120 × 35/60.\n= 70 km.",
    "exam": "UP SI - 13 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 192,
    "question": "A person cycles from the hostel to the college at a speed of 20 kmph and reaches 16.5 minutes late. If he cycles at a speed of 24 kmph and arrives early by 16.5 minutes, find the distance between the hostel and the college. (In km)",
    "options": [
      "33",
      "55",
      "66",
      "44"
    ],
    "correct": 2,
    "answer": "66",
    "solution": "Time gap = 16.5 min late to 16.5 min early = 33 min = 33/60 h.\nDistance = (20 × 24)/(24 − 20) × 33/60.\n= 120 × 33/60 = 66 km.",
    "exam": "UP SI - 13 Nov 2021 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 193,
    "question": "Q completes a journey in 87 hours. She travels first half of the journey at the rate of 84 kmph and second half at the rate of 90 kmph. Find the total distance of the entire journey? (In km)",
    "options": [
      "7660",
      "7760",
      "7560",
      "7460"
    ],
    "correct": 2,
    "answer": "7560",
    "solution": "Let total distance = x; each half is x/2.\nx/(2 × 84) + x/(2 × 90) = 87 ⇒ x/168 + x/180 = 87.\nLCM 2520: (15x + 14x)/2520 = 87 ⇒ 29x = 87 × 2520.\nx = 3 × 2520 = 7560 km.",
    "exam": "UP SI - 17 Nov 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 194,
    "question": "A travels from X to Y at a speed of 132 kmph and reaches 180 minutes late. If he travels at a speed of 143 kmph and reaches early by 180 minutes, find the distance between X and Y. (In km)",
    "options": [
      "10396",
      "10496",
      "10596",
      "10296"
    ],
    "correct": 3,
    "answer": "10296",
    "solution": "Time gap = 180 min late to 180 min early = 360 min = 6 h.\nDistance = (132 × 143)/(143 − 132) × 6.\n= (18876/11) × 6 = 1716 × 6.\n= 10296 km.",
    "exam": "UP SI - 20 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 195,
    "question": "If a man drives at 59 kmph instead of 55 kmph, he will travel 92 km more. Find the distance travelled by him when he travels at 59 kmph. (In km)",
    "options": [
      "1457",
      "1357",
      "1257",
      "1557"
    ],
    "correct": 1,
    "answer": "1357",
    "solution": "Let the travel time be x hours (same in both cases).\n59x − 55x = 92 ⇒ 4x = 92 ⇒ x = 23 h.\nDistance at 59 km/h = 59 × 23 = 1357 km.",
    "exam": "UP SI - 20 Nov 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 196,
    "question": "If A drives from X to Y at 78 kmph and then from Y to X at 120 kmph, what is the average speed for the whole journey? (In kmph - upto two decimals)",
    "options": [
      "97.55",
      "92.55",
      "94.55",
      "100.55"
    ],
    "correct": 2,
    "answer": "94.55",
    "solution": "Same distance both ways, so average speed = 2xy/(x + y).\n= (2 × 78 × 120)/(78 + 120) = 18720/198.\n≈ 94.55 km/h.",
    "exam": "UP SI - 21 Nov 2021 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 197,
    "question": "A flight covers a distance between A and B in 27 hours. If the speed of the flight is reduced by 280 km/hr, then the same distance is covered in 32 hours. Find the distance between A and B. (In km)",
    "options": [
      "47384",
      "45384",
      "46384",
      "48384"
    ],
    "correct": 3,
    "answer": "48384",
    "solution": "Let the original speed = X km/h; reduced speed = X − 280 km/h.\nThe distance is the same: 27X = 32(X − 280).\n27X = 32X − 8960 ⇒ 5X = 8960 ⇒ X = 1792 km/h.\nDistance AB = 1792 × 27 = 48384 km.",
    "exam": "UP SI - 21 Nov 2021 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 198,
    "question": "A person cycles from hostel to college at a speed of 20 kmph and reaches 15.5 minutes late. If he cycles at a speed of 24 kmph and reaches early by 15.5 minutes, find the distance between hostel and college. (In km)",
    "options": [
      "58",
      "60",
      "62",
      "56"
    ],
    "correct": 2,
    "answer": "62",
    "solution": "Time gap = 15.5 min late to 15.5 min early = 31 min = 31/60 h.\nDistance = (20 × 24)/(24 − 20) × 31/60.\n= 120 × 31/60 = 62 km.",
    "exam": "UP SI - 22 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 199,
    "question": "A travels from X to Y at a speed of 121 kmph and reaches 150 minutes late. If he travels at a speed of 132 kmph and reaches early by 150 minutes, find the distance between X and Y. (In km)",
    "options": [
      "7360",
      "7260",
      "7560",
      "7460"
    ],
    "correct": 1,
    "answer": "7260",
    "solution": "Time gap = 150 min late to 150 min early = 300 min = 5 h.\nDistance = (121 × 132)/(132 − 121) × 5.\n= 11 × 132 × 5 = 7260 km.",
    "exam": "UP SI - 23 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 200,
    "question": "If a man drives at 53 kmph instead of 49 kmph, he will travel 84 kilometers more. Find the distance travelled by him when he travels at 53 kmph. (In km)",
    "options": [
      "1313",
      "1013",
      "1213",
      "1113"
    ],
    "correct": 3,
    "answer": "1113",
    "solution": "Let the time be t hours (same in both cases).\n53t − 49t = 84 ⇒ 4t = 84 ⇒ t = 21 h.\nDistance at 53 km/h = 53 × 21 = 1113 km.",
    "exam": "UP SI - 23 Nov 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 201,
    "question": "A boat is moving 3 km against the current of the stream in 1 hour and moves 1 km in the direction of the current in 12 minutes. How long will it take the boat to go 6 km in stationary water?",
    "options": [
      "1 hour and 25 minutes",
      "1 hour and 15 minutes",
      "1 hour and 30 minutes",
      "1 hour and 20 minutes"
    ],
    "correct": 2,
    "answer": "1 hour and 30 minutes",
    "solution": "Upstream speed = 3 km in 1 h = 3 km/h.\nDownstream speed = 1 km in 12 min = 1 × 60/12 = 5 km/h.\nBoat speed in still water = (5 + 3)/2 = 4 km/h.\nTime for 6 km in still water = 6/4 = 1.5 h = 1 hour 30 minutes.",
    "exam": "CHSL Tier II - 10 Jan 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 202,
    "question": "A man can row 18 km/h in still water. It takes him two times as long to row up as to row down the river. Find the rate of the stream.",
    "options": [
      "12 km/h",
      "6 km/h",
      "24 km/h",
      "9 km/h"
    ],
    "correct": 1,
    "answer": "6 km/h",
    "solution": "Let stream speed = x; downstream = 18 + x, upstream = 18 − x.\nSame distance, upstream time = 2 × downstream time, so speeds are in ratio 2 : 1.\n18 + x = 2(18 − x) ⇒ 3x = 18.\nx = 6 km/h.",
    "exam": "CHSL - 1 July 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 203,
    "question": "A boat covers 24 km upstream and 36 km downstream in 10 hours, and 36 km upstream and 24 km downstream in 12 hours. The speed of the current is:",
    "options": [
      "33/13 km/h",
      "26/9 km/h",
      "24/7 km/h",
      "25/8 km/h"
    ],
    "correct": 3,
    "answer": "25/8 km/h",
    "solution": "Let a = 1/(upstream speed), b = 1/(downstream speed).\n24a + 36b = 10 and 36a + 24b = 12.\nAdding: 60(a + b) = 22 ⇒ a + b = 11/30; subtracting: 12(a − b) = 2 ⇒ a − b = 1/6.\na = 4/15 ⇒ upstream = 15/4 km/h; b = 1/10 ⇒ downstream = 10 km/h.\nCurrent = (10 − 15/4)/2 = 25/8 km/h.",
    "exam": "CPO - 28 Jun 2024 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 204,
    "question": "A boatman rows 2 km in 10 mins, along the stream and 12 km in 2 hours against the stream. What is the speed of the stream?",
    "options": [
      "4 km/h",
      "3.5 km/h",
      "3 km/h",
      "2.5 km/h"
    ],
    "correct": 2,
    "answer": "3 km/h",
    "solution": "Downstream speed = 2 km in 10 min = 12 km/h.\nUpstream speed = 12 km in 2 h = 6 km/h.\nStream speed = (12 − 6)/2 = 3 km/h.",
    "exam": "CPO - 28 Jun 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 205,
    "question": "Ashu can row 7.5 km an hour in still water. He finds that it takes four times as much time to row upstream, as it takes to row downstream. The speed of the stream is:",
    "options": [
      "2.5 km/h",
      "4.5 km/h",
      "3.5 km/h",
      "1.5 km/h"
    ],
    "correct": 1,
    "answer": "4.5 km/h",
    "solution": "Upstream time = 4 × downstream time, so downstream speed = 4 × upstream speed.\n7.5 + x = 4(7.5 − x).\n5x = 30 − 7.5 = 22.5.\nx = 4.5 km/h.",
    "exam": "CPO - 27 Jun 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 206,
    "question": "A boat can go 60 km downstream and 40 km upstream in 12 hours 30 minutes. It can go 84 km downstream and 63 km upstream in 18 hours 54 minutes. What is the speed (in km/h, to the nearest integer) of the boat in still water?",
    "options": [
      "7",
      "8",
      "9",
      "10"
    ],
    "correct": 2,
    "answer": "9",
    "solution": "Let d = downstream speed, u = upstream speed.\n60/d + 40/u = 12.5 and 84/d + 63/u = 18.9.\nSolving (multiply first by 1.4 → 84/d + 56/u = 17.5, subtract): 7/u = 1.4 ⇒ u = 5.\nThen 60/d = 12.5 − 8 = 4.5 ⇒ d = 40/3.\nBoat speed = (40/3 + 5)/2 = 55/6 ≈ 9.17 ≈ 9 km/h.",
    "exam": "CGL - 20 July 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 207,
    "question": "A boat's speed in still water is 45 km/h, while the river is flowing at a speed of 15 km/h. The time taken to cover a certain distance upstream is 9 hr more than the time taken to cover the same distance downstream. Find the distance (in km).",
    "options": [
      "540",
      "320",
      "480",
      "450"
    ],
    "correct": 0,
    "answer": "540",
    "solution": "Upstream speed = 45 − 15 = 30 km/h; downstream speed = 45 + 15 = 60 km/h.\nD/30 − D/60 = 9.\nD/60 = 9.\nD = 540 km.",
    "exam": "CGL - 20 July 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 208,
    "question": "The ratio of the speed of a motorboat to that of the speed of current is 31 : 6. The motorboat starts from a point and covers a certain distance along the current in 4 h 10 min. Find the time taken by the motorboat to come back to its initial point.",
    "options": [
      "4 h 10 min",
      "5 h 10 min",
      "5 h 50 min",
      "6 h 10 min"
    ],
    "correct": 3,
    "answer": "6 h 10 min",
    "solution": "Let boat speed = 31k, current = 6k.\nDownstream speed = 37k, upstream speed = 25k.\nDistance = 37k × 25/6 (4 h 10 min = 25/6 h).\nReturn time = 37k × (25/6) ÷ 25k = 37/6 h.\n37/6 h = 6 h 10 min.",
    "exam": "CGL - 20 July 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 209,
    "question": "The speed of a boat down the stream is 125% of the speed in still water. If the boat takes 30 minutes to cover 20 km in still water, then how much time (in hours) will it take to cover 15 km upstream?",
    "options": [
      "3/4",
      "1/2",
      "1/4",
      "1"
    ],
    "correct": 1,
    "answer": "1/2",
    "solution": "Still-water speed = 20 km in 30 min = 40 km/h.\nDownstream speed = 125% of 40 = 50 km/h, so stream = 10 km/h.\nUpstream speed = 40 − 10 = 30 km/h.\nTime for 15 km upstream = 15/30 = 1/2 hour.",
    "exam": "CGL - 19 July 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 210,
    "question": "A boat goes 10 km upstream in 50 minutes, and the speed of the stream is 3 kmph. Find the speed of the boat in still water. (in kmph)",
    "options": [
      "15",
      "10",
      "8",
      "12"
    ],
    "correct": 0,
    "answer": "15",
    "solution": "Upstream speed = 10 km in 50 min = 10 × 60/50 = 12 km/h.\nBoat speed = upstream speed + stream speed = 12 + 3.\nBoat speed = 15 km/h.",
    "exam": "CHSL - 03 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 211,
    "question": "A boat takes 11 hours to travel a distance upstream and takes 5 hours to travel the same distance downstream. If the speed of the boat in still water is 2(2/9) m/sec, then the speed of the stream (in km/h) is:",
    "options": [
      "2",
      "3",
      "1",
      "4"
    ],
    "correct": 1,
    "answer": "3",
    "solution": "Boat speed = 2(2/9) m/s = 20/9 × 18/5 = 8 km/h.\nSame distance: (8 + y) × 5 = (8 − y) × 11.\n40 + 5y = 88 − 11y ⇒ 16y = 48.\ny = 3 km/h.",
    "exam": "CHSL - 4 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 212,
    "question": "Let the speed of the boat in still water be 17 km/h and let the speed of the stream be 5 km/h. What is the time taken by the boat to go 110 km downstream?",
    "options": [
      "4.5 hours",
      "6 hours",
      "5.5 hours",
      "5 hours"
    ],
    "correct": 3,
    "answer": "5 hours",
    "solution": "Downstream speed = 17 + 5 = 22 km/h.\nTime = 110/22 = 5 hours.",
    "exam": "CPO - 3 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 213,
    "question": "A boat covers a distance of 72 km downstream in 6 hours, while it takes 12 hours to cover the same distance upstream. What is the speed of the boat in still water?",
    "options": [
      "6 km/h",
      "9 km/h",
      "10 km/h",
      "8 km/h"
    ],
    "correct": 1,
    "answer": "9 km/h",
    "solution": "Downstream speed = 72/6 = 12 km/h.\nUpstream speed = 72/12 = 6 km/h.\nBoat speed = (12 + 6)/2 = 9 km/h.",
    "exam": "CPO - 04 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 214,
    "question": "The upstream speed of a boat is 8 km/h and the downstream speed is 15 km/h. What is the speed of the boat in still water and the speed of the stream (in km/h), respectively?",
    "options": [
      "11 and 3",
      "3 and 11",
      "11.5 and 3.5",
      "3.5 and 11.5"
    ],
    "correct": 2,
    "answer": "11.5 and 3.5",
    "solution": "Boat speed = (15 + 8)/2 = 11.5 km/h.\nStream speed = (15 − 8)/2 = 3.5 km/h.",
    "exam": "CPO - 04 Oct 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 215,
    "question": "The speed of a boat in still water is 20 km/h, while the river is flowing at a speed of 8 km/h and the time taken to cover a certain distance upstream is 6 hour more than the time taken to cover the same distance downstream. Find the distance.",
    "options": [
      "120 km",
      "336 km",
      "126 km",
      "125 km"
    ],
    "correct": 2,
    "answer": "126 km",
    "solution": "Downstream speed = 20 + 8 = 28 km/h; upstream speed = 20 − 8 = 12 km/h.\nD/12 − D/28 = 6.\nD × (7 − 3)/84 = 6 ⇒ D × 4/84 = 6.\nD = 126 km.",
    "exam": "CPO - 03 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 216,
    "question": "A speedboat, whose speed in 20 km/h in still water, goes 35 km downstream and comes back in a total of 8 hours. What is the speed of the stream?",
    "options": [
      "20 km/h",
      "10 km/h",
      "15 km/h",
      "5 km/h"
    ],
    "correct": 2,
    "answer": "15 km/h",
    "solution": "Let stream speed = y.\n35/(20 + y) + 35/(20 − y) = 8.\n35 × 40 = 8(400 − y²) ⇒ 400 − y² = 175.\ny² = 225 ⇒ y = 15 km/h.\nCheck: 35/35 + 35/5 = 1 + 7 = 8 h.",
    "exam": "CPO - 03 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 217,
    "question": "The speed of a boat in still water is 44 km/hr and the speed of a stream is 26 km/hr. Find the upstream speed of boat.",
    "options": [
      "12 km/hr",
      "18 km/hr",
      "13 km/hr",
      "14 km/hr"
    ],
    "correct": 1,
    "answer": "18 km/hr",
    "solution": "Upstream speed = boat speed − stream speed.\n= 44 − 26 = 18 km/hr.",
    "exam": "MTS - 03 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 218,
    "question": "A boat's speed in still water is 9 km/h, while stream's speed is 1.5 km/h. A man rows to a location 105 km away and then returns to his starting position. The total time taken by him is:",
    "options": [
      "20.5 hours",
      "24 hours",
      "19 hours",
      "22 hours"
    ],
    "correct": 1,
    "answer": "24 hours",
    "solution": "Downstream speed = 9 + 1.5 = 10.5 km/h; upstream speed = 9 − 1.5 = 7.5 km/h.\nTime = 105/10.5 + 105/7.5.\n= 10 + 14 = 24 hours.",
    "exam": "GD Con - 13 Jan 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 219,
    "question": "A boat covers a distance of 375 metres upstream in 30 min, and returns back to the starting point in 18 min. Find the ratio of the speed of the boat in still water and the speed of the stream.",
    "options": [
      "5 : 6",
      "7 : 13",
      "13 : 7",
      "4 : 1"
    ],
    "correct": 3,
    "answer": "4 : 1",
    "solution": "Upstream speed = 375/30 m/min; downstream speed = 375/18 m/min.\nRatio upstream : downstream = 18 : 30 = 3 : 5.\nBoat = (5 + 3)/2 = 4 parts, stream = (5 − 3)/2 = 1 part.\nRatio = 4 : 1.",
    "exam": "GD Con - 16 Jan 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 220,
    "question": "In 4 hours, a boat goes 12 km along the stream. It covers 6 km against the stream in the same time. The speed of the boat in still water (in km/h) is:",
    "options": [
      "2.25",
      "1.16",
      "3.12",
      "1.11"
    ],
    "correct": 0,
    "answer": "2.25",
    "solution": "Let boat speed = x and stream speed = y (km/h).\nDownstream: x + y = 12/4 = 3.\nUpstream: x − y = 6/4 = 3/2.\nAdd: 2x = 3 + 3/2 = 9/2.\nx = 9/4 = 2.25 km/h.",
    "exam": "GD Con - 23 Jan 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 221,
    "question": "The speed of a boat in still water is 50 percent more than it's speed in upstream. If the boat takes 20 minutes to reach point Q from point P in downstream, then how much time will it take to reach point P from point Q in upstream?",
    "options": [
      "40 min",
      "45 min",
      "35 min",
      "30 min"
    ],
    "correct": 0,
    "answer": "40 min",
    "solution": "Let boat speed = B, stream speed = S.\nGiven B = 1.5(B − S) ⇒ 0.5B = 1.5S ⇒ B = 3S.\nDownstream speed = 4S, time = 20 min = 1/3 h, so PQ = 4S/3.\nUpstream speed = B − S = 2S.\nTime = (4S/3) ÷ 2S = 2/3 h = 40 minutes.",
    "exam": "GD Con - 24 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 222,
    "question": "A man can row upstream at 12 km/h and downstream at 20 km/h. Find the man's rowing speed in still water, and the rate of current.",
    "options": [
      "16 km/h and 4 km/h",
      "16 km/h and 8 km/h",
      "32 km/h and 4 km/h",
      "32 km/h and 8 km/h"
    ],
    "correct": 0,
    "answer": "16 km/h and 4 km/h",
    "solution": "Let still-water speed = x, current = y.\nUpstream: x − y = 12; downstream: x + y = 20.\nAdd: 2x = 32 ⇒ x = 16 km/h.\ny = 20 − 16 = 4 km/h.",
    "exam": "GD Con - 27 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 223,
    "question": "The speed of a swimmer downstream is 23km/h. If the speed of the swimmer upstream is 14 km/h, then what is the speed of the stream?",
    "options": [
      "5.0 km/h",
      "4.0 km/h",
      "4.5 km/h",
      "5.5 km/h"
    ],
    "correct": 2,
    "answer": "4.5 km/h",
    "solution": "Downstream speed = 23 km/h, upstream speed = 14 km/h.\nStream speed = (downstream − upstream)/2.\n= (23 − 14)/2 = 9/2 = 4.5 km/h.",
    "exam": "GD Con - 30 Jan 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 224,
    "question": "A man rows his boat 525 m in 250 seconds along the stream and returns in 7(1/2) minutes. The rowing speed in still water (in km/h) is:",
    "options": [
      "5.42 km/h",
      "5.88 km/h",
      "4.88 km/h",
      "6.66 km/h"
    ],
    "correct": 1,
    "answer": "5.88 km/h",
    "solution": "Downstream speed = 525/250 = 2.1 m/s = 2.1 × 18/5 = 7.56 km/h.\nUpstream speed = 525/450 = 7/6 m/s = (7/6) × 18/5 = 4.2 km/h.\nStill-water speed = (7.56 + 4.2)/2.\n= 11.76/2 = 5.88 km/h.",
    "exam": "GD Con - 31 Jan 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 225,
    "question": "The speed of a boat along and against the current are 16 km/h and 12 km/h respectively. The speed of the current is:",
    "options": [
      "8 km/h",
      "2 km/h",
      "6 km/h",
      "14 km/h"
    ],
    "correct": 1,
    "answer": "2 km/h",
    "solution": "Let boat speed = x, stream speed = y.\nx + y = 16 and x − y = 12.\nAdd: 2x = 28 ⇒ x = 14.\ny = 16 − 14 = 2 km/h.",
    "exam": "GD Con - 31 Jan 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 226,
    "question": "A river is running at 2 kmph. A boat goes 40 km upstream from A to B and also returns back from B to A in total 10 hours. The speed of the boat in still water is:",
    "options": [
      "6.23 kmph",
      "7.97 kmph",
      "7.32 kmph",
      "8.47 kmph"
    ],
    "correct": 3,
    "answer": "8.47 kmph",
    "solution": "Let still-water speed = x; stream = 2 km/h.\n40/(x − 2) + 40/(x + 2) = 10.\n40(x + 2) + 40(x − 2) = 10(x² − 4) ⇒ 80x = 10x² − 40.\nx² − 8x − 4 = 0 ⇒ x = (8 + √80)/2 = 4 + 2√5.\nx ≈ 4 + 4.47 = 8.47 km/h.",
    "exam": "GD Con - 2 Feb 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 227,
    "question": "A boat can travel at a speed of 15.5 km/h in still water. If the speed of the stream is 4.5 km/h, then how much time will it take to go 76 km downstream and 104.5 km upstream?",
    "options": [
      "15 hours 20 minutes",
      "13 hours 18 minutes",
      "12 hours 30 minutes",
      "18 hours 13 minutes"
    ],
    "correct": 1,
    "answer": "13 hours 18 minutes",
    "solution": "Downstream speed = 15.5 + 4.5 = 20 km/h.\nUpstream speed = 15.5 − 4.5 = 11 km/h.\nTime = 76/20 + 104.5/11 = 3.8 + 9.5 = 13.3 h.\n0.3 h = 18 min, so 13 hours 18 minutes.",
    "exam": "GD Con - 31 Jan 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 228,
    "question": "A motorboat whose speed is 20 km/h in still water takes 30 minutes more to go 24 km upstream than to cover the same distance downstream. If the speed of the boat in still water is increased by 2 km/h, then how much time will it take to go 39 km downstream and 39 km upstream?",
    "options": [
      "2 h 50 m",
      "3 h 10 m",
      "3 h 40 m",
      "2 h 40 m"
    ],
    "correct": 2,
    "answer": "3 h 40 m",
    "solution": "Let stream speed = x; boat = 20 km/h.\n24/(20 − x) − 24/(20 + x) = 1/2 ⇒ 48x/(400 − x²) = 1/2.\nx² + 96x − 400 = 0 ⇒ (x − 4)(x + 100) = 0 ⇒ x = 4.\nNew boat speed 22: upstream 18 km/h, downstream 26 km/h.\nTime = 39/18 + 39/26 = 13/6 + 3/2 = 22/6 = 11/3 h.\n11/3 h = 3 h 40 min.",
    "exam": "CGL - 11 April 2022 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 229,
    "question": "A boatman can row a boat in still water at a speed of 9 km/h. He can also row 44 km downstream and 35 km upstream in 9 hours. How much time (in hours) will he take to row 33 km downstream and 28 km upstream?",
    "options": [
      "5",
      "8",
      "7",
      "6"
    ],
    "correct": 2,
    "answer": "7",
    "solution": "Boat speed = 9 km/h; let stream = x.\n44/(9 + x) + 35/(9 − x) = 9.\n44(9 − x) + 35(9 + x) = 9(81 − x²) ⇒ 711 − 9x = 729 − 9x².\n9x² − 9x − 18 = 0 ⇒ x² − x − 2 = 0 ⇒ x = 2.\nTime = 33/11 + 28/7 = 3 + 4 = 7 hours.",
    "exam": "CGL - 11 April 2022 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 230,
    "question": "Anup can row 33 km downstream and 35 km upstream in 8 hours. He can also row 44 km downstream and 28 km upstream in the same time. How much time (in hours) will he take to row 55 km downstream and 14 km upstream?",
    "options": [
      "9",
      "6",
      "8",
      "7"
    ],
    "correct": 3,
    "answer": "7",
    "solution": "Let boat = x, stream = y.\n33/(x + y) + 35/(x − y) = 8 and 44/(x + y) + 28/(x − y) = 8.\nSubtracting: 11/(x + y) = 7/(x − y) ⇒ 11x − 11y = 7x + 7y ⇒ x = 9y/2.\nThen x + y = 11y/2, x − y = 7y/2; substituting gives 6/y + 10/y = 8 ⇒ y = 2, x = 9.\nTime = 55/11 + 14/7 = 5 + 2 = 7 hours.",
    "exam": "CGL - 18 April 2022 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 231,
    "question": "A boat can cover a distance of 56 km downstream in 3.5 hours. The ratio of the boat in still water and the speed of stream is 3 : 1. How much time (in hours) will the boat take to cover a distance of 41.6 km downstream?",
    "options": [
      "2.1",
      "1.8",
      "2.6",
      "1.5"
    ],
    "correct": 2,
    "answer": "2.6",
    "solution": "Downstream speed = 56/3.5 = 16 km/h.\nTime for 41.6 km = 41.6/16.\n= 2.6 hours.",
    "exam": "CGL - 18 April 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 232,
    "question": "A man rows a boat a certain distance downstream in 9 hours, while it takes 18 hours to row the same distance upstream. How many hours will it take him to row three-fifth of the same distance in still water?",
    "options": [
      "9.5",
      "7.2",
      "10",
      "12"
    ],
    "correct": 1,
    "answer": "7.2",
    "solution": "Let distance = D, boat = S, river = R.\nD/(S + R) = 9 and D/(S − R) = 18 ⇒ (S + R)/(S − R) = 2.\nS + R = 2S − 2R ⇒ S = 3R.\nD = 9 × 4R = 36R.\nTime for 3/5 of D in still water = (36R × 3/5)/(3R) = 7.2 hours.",
    "exam": "CGL - 01 Dec 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 233,
    "question": "The speed of a boat in still water is 5(1/3) km/h. It is found that the boat takes thrice as much time to row up than it does to row down the same distance in the river stream. Find the speed of the river stream.",
    "options": [
      "23/27 m/sec",
      "22/27 m/sec",
      "20/27 m/sec",
      "19/27 m/sec"
    ],
    "correct": 2,
    "answer": "20/27 m/sec",
    "solution": "Boat speed = 16/3 km/h; let stream = y, distance = D.\nUpstream time = 3 × downstream time ⇒ downstream speed = 3 × upstream speed.\n16/3 + y = 3(16/3 − y) = 16 − 3y.\n4y = 16 − 16/3 = 32/3 ⇒ y = 8/3 km/h.\nIn m/s: 8/3 × 5/18 = 20/27 m/s.",
    "exam": "CGL - 05 Dec 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 234,
    "question": "A boat racer can row 22(1/2) km/h in still water. If the speed of river is 12.5 km/hr, it takes him 40 minutes to row to a place and back, how far off is the place (consider up to two decimals)?",
    "options": [
      "5(5/27) km",
      "5(2/5) km",
      "4(5/27) km",
      "3(5/27) km"
    ],
    "correct": 0,
    "answer": "5(5/27) km",
    "solution": "Boat = 22.5 km/h, stream = 12.5 km/h.\nDownstream speed = 35 km/h, upstream speed = 10 km/h.\nTotal time 40 min = 2/3 h: D/35 + D/10 = 2/3.\n(2D + 7D)/70 = 2/3 ⇒ 9D/70 = 2/3.\nD = 140/27 = 5 5/27 km.",
    "exam": "CGL - 06 Dec 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 235,
    "question": "The speed of a boat is 12 km/h in still water. It goes 18 km downstream and comes back in a total time of 6(6/7) hours. Find the speed of the stream. (In km/h)",
    "options": [
      "6",
      "7",
      "8",
      "9"
    ],
    "correct": 3,
    "answer": "9",
    "solution": "Let stream speed = x; boat = 12 km/h.\n18/(12 + x) + 18/(12 − x) = 48/7.\nTry x = 9: 18/21 + 18/3 = 6/7 + 6 = 48/7. It fits.\nStream speed = 9 km/h.",
    "exam": "CHSL - 26 May 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 236,
    "question": "A boat's speed in still water is 22 km/h, while the river is flowing with a speed of 8 km/h and the time taken to cover a certain distance upstream is 4 hours more than the time taken to cover the same distance downstream. Find the distance.",
    "options": [
      "105 km",
      "110 km",
      "115 km",
      "125 km"
    ],
    "correct": 0,
    "answer": "105 km",
    "solution": "Upstream speed = 22 − 8 = 14 km/h; downstream = 22 + 8 = 30 km/h.\nLet distance = x: x/14 − x/30 = 4.\n(30x − 14x)/420 = 4 ⇒ 16x = 1680.\nx = 105 km.",
    "exam": "CHSL - 3 June 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 237,
    "question": "The speed of a boat in still water is thrice the speed of the stream. If the boat takes 15.5 sec to go to a certain place downstream, then find the additional time required to cover the same distance travelling upstream.",
    "options": [
      "15.5 Second",
      "29 Second",
      "31 Second",
      "35 Second"
    ],
    "correct": 0,
    "answer": "15.5 Second",
    "solution": "Let stream = x, boat = 3x.\nDownstream speed = 4x, upstream speed = 2x.\nDownstream time 15.5 s ⇒ D = 62x.\nUpstream time = 62x/2x = 31 s.\nExtra time = 31 − 15.5 = 15.5 s.",
    "exam": "CPO - 11 Nov 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 238,
    "question": "A boat can travel 104 km downstream in 8 hours. If the speed of the stream is 2 km/h, then find in what time will it be able to cover 13 km upstream?",
    "options": [
      "2(2/3) hours",
      "1(4/9) hours",
      "2(1/2) hours",
      "1(2/3) hours"
    ],
    "correct": 1,
    "answer": "1(4/9) hours",
    "solution": "Downstream: 104/(x + y) = 8 ⇒ x + y = 13.\nStream y = 2 ⇒ boat x = 11 km/h.\nUpstream speed = 11 − 2 = 9 km/h.\nTime for 13 km = 13/9 = 1 4/9 hours.",
    "exam": "CPO - 9 Nov 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 240,
    "question": "Find the speed of a boat in still water if the boat goes 12 km/h along the stream and 4 km/h against the stream.",
    "options": [
      "10 km/h",
      "8 km/h",
      "7 km/h",
      "9 km/h"
    ],
    "correct": 1,
    "answer": "8 km/h",
    "solution": "Let boat = x, stream = y.\nUpstream: x − y = 4; downstream: x + y = 12.\nAdd: 2x = 16.\nx = 8 km/h.",
    "exam": "MTS - 18 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 241,
    "question": "A man takes 4 hours and 30 minutes to row a boat a distance of 18 km downtream, and 3 hours 30 minutes to row the boat a distance of 7 km upstream. Find the speed of the stream.",
    "options": [
      "4 km/h",
      "2 km/h",
      "3 km/h",
      "1 km/h"
    ],
    "correct": 3,
    "answer": "1 km/h",
    "solution": "Let boat = b, stream = c.\nDownstream: b + c = 18/4.5 = 4.\nUpstream: b − c = 7/3.5 = 2.\nAdd: 2b = 6 ⇒ b = 3.\nc = 4 − 3 = 1 km/h.",
    "exam": "MTS - 20 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 242,
    "question": "The speed of a boat going downstream is 22 km/h. The speed of the stream is 1 km/h. How much distance in total will the boat cover going 3 hours downstream and 2 hours upstream?",
    "options": [
      "112 km",
      "94 km",
      "106 km",
      "102 km"
    ],
    "correct": 2,
    "answer": "106 km",
    "solution": "Downstream speed 22 km/h, stream 1 km/h ⇒ boat B = 21 km/h.\nUpstream speed = 21 − 1 = 20 km/h.\nDownstream in 3 h: 22 × 3 = 66 km.\nUpstream in 2 h: 20 × 2 = 40 km.\nTotal = 66 + 40 = 106 km.",
    "exam": "MTS - 20 July 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 243,
    "question": "A speed boat covers 9 km downstream in 2 hours and the same distance upstream in 6 hours. What are the speed of the boat in still water and the speed of the stream (in km/h), respectively?",
    "options": [
      "3 km/h and 2.5 km/h",
      "3 km/h and 2 km/h",
      "3 km/h and 1 km/h",
      "3 km/h and 1.5 km/h"
    ],
    "correct": 3,
    "answer": "3 km/h and 1.5 km/h",
    "solution": "Let boat = x, current = y.\nDownstream: x + y = 9/2 = 4.5.\nUpstream: x − y = 9/6 = 1.5.\nx = (4.5 + 1.5)/2 = 3 km/h.\ny = (4.5 − 1.5)/2 = 1.5 km/h.",
    "exam": "MTS - 20 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 244,
    "question": "The Iceland team, while rowing, covered a distance of 20 km downstream in 2 hours and the same distance upstream in 5 hours. Find the speed of the stream",
    "options": [
      "3 km/h",
      "8 km/h",
      "7 km/h",
      "4 km/h"
    ],
    "correct": 0,
    "answer": "3 km/h",
    "solution": "Let boat = B, stream = C.\nDownstream: 2(B + C) = 20 ⇒ B + C = 10.\nUpstream: 5(B − C) = 20 ⇒ B − C = 4.\nSubtract: 2C = 6.\nC = 3 km/h.",
    "exam": "MTS - 21 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 245,
    "question": "The speed of a motor-boat in still water and the speed of the current of water are in the ratio 20 : 4. To go a certain distance along the current the boat takes 4 hours. Find the time taken by the boat to cover the same distance against the current.",
    "options": [
      "6 hours",
      "8 hours",
      "12 hours",
      "10 hours"
    ],
    "correct": 0,
    "answer": "6 hours",
    "solution": "Boat : current = 20 : 4 ⇒ x = 5y.\nDownstream speed = 6y, upstream speed = 4y.\nSame distance: 6y × 4 = 4y × t.\nt = 24y/4y = 6 hours.",
    "exam": "MTS - 25 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 246,
    "question": "Ravi can row a boat in still water at the speed of 14 km/h. If a river is flowing at the speed of 2 km/h and Ravi takes 3 hours to cover a certain distance upstream, then how much time will he take to cover the same distance downstream?",
    "options": [
      "2 h 20 m",
      "2 h",
      "2 h 15 m",
      "2 h 30 m"
    ],
    "correct": 2,
    "answer": "2 h 15 m",
    "solution": "Upstream speed = 14 − 2 = 12 km/h; distance = 12 × 3 = 36 km.\nDownstream speed = 14 + 2 = 16 km/h.\nTime = 36/16 = 2.25 h.\n= 2 hours 15 minutes.",
    "exam": "CHSL - 6 Aug 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 247,
    "question": "The speed of a boat downstream is 150% more than its speed upstream. If the time taken by the boat for going 80 km downstream and 50 km upstream is 8.2 hours, then what is the speed (in km/h) of the boat downstream?",
    "options": [
      "25",
      "16",
      "24",
      "30"
    ],
    "correct": 0,
    "answer": "25",
    "solution": "Let upstream speed = u; downstream = 250% of u = 2.5u.\n80/(2.5u) + 50/u = 8.2.\n32/u + 50/u = 82/u = 8.2 ⇒ u = 10 km/h.\nDownstream speed = 2.5 × 10 = 25 km/h.",
    "exam": "CHSL - 15 April 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 248,
    "question": "A boat goes 24 km uptream in one hour more than the time taken to cover the same distance downstream. If the speed of the current of the river is 2 km/h, then what is the speed (in km/h) of the boat in upstream travel?",
    "options": [
      "8",
      "6",
      "10",
      "9"
    ],
    "correct": 0,
    "answer": "8",
    "solution": "Let boat = x; current = 2 km/h.\n24/(x − 2) − 24/(x + 2) = 1.\n24 × 4 = x² − 4 ⇒ x² = 100 ⇒ x = 10.\nUpstream speed = 10 − 2 = 8 km/h.",
    "exam": "GD Con - 26 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 249,
    "question": "A boat goes 10 km upstream and 12 km downstream in 4 hours. It can also go 7.5 km upstream and 7 km downstream in 2.75 hours. What is the speed (in km/h) of the boat when going upstream?",
    "options": [
      "7",
      "6",
      "8",
      "4"
    ],
    "correct": 3,
    "answer": "4",
    "solution": "Let a = 1/(upstream speed), b = 1/(downstream speed).\n10a + 12b = 4 and 7.5a + 7b = 2.75.\nMultiply the second by 4/3: 10a + (28/3)b = 11/3.\nSubtract: (12 − 28/3)b = 4 − 11/3 ⇒ (8/3)b = 1/3 ⇒ b = 1/8.\n10a = 4 − 12/8 = 2.5 ⇒ a = 1/4.\nUpstream speed = 4 km/h (downstream 8 km/h).",
    "exam": "GD Con - 24 Nov 2021 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 250,
    "question": "A boat can go 10 km upstream and 11 km downstream in a total time of 52 minutes. If the speed of the stream is 5 km/h, then what is the speed (in km/h) of the boat when going downstream?",
    "options": [
      "30",
      "20",
      "35",
      "25"
    ],
    "correct": 0,
    "answer": "30",
    "solution": "Stream = 5 km/h; let boat = x; total time 52 min = 13/15 h.\n10/(x − 5) + 11/(x + 5) = 13/15 ⇒ (21x − 5)/(x² − 25) = 13/15.\n315x − 75 = 13x² − 325 ⇒ 13x² − 315x − 250 = 0.\n(x − 25)(13x + 10) = 0 ⇒ x = 25.\nDownstream speed = 25 + 5 = 30 km/h.",
    "exam": "GD Con - 16 Nov 2021 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 251,
    "question": "Two trains of lengths 310 m and 330 m respectively are 160 m apart. They start moving towards each other on parallel tracks, at speeds 130 km/h and 158 km/h, respectively. In how much time (in seconds) will the trains cross each other?",
    "options": [
      "10",
      "12",
      "18",
      "8"
    ],
    "correct": 0,
    "answer": "10",
    "solution": "Distance to cover = 310 + 330 + 160 = 800 m.\nMoving towards each other, relative speed = 130 + 158 = 288 km/h.\n288 km/h = 288 × 5/18 = 80 m/s.\nTime = 800/80 = 10 seconds.",
    "exam": "CHSL - 2 July 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 252,
    "question": "A 255-m long train is running at a speed of 72 km/h. It crosses a platform of length 745 m in:",
    "options": [
      "50 seconds",
      "53 seconds",
      "51 seconds",
      "40 seconds"
    ],
    "correct": 0,
    "answer": "50 seconds",
    "solution": "Distance = train + platform = 255 + 745 = 1000 m.\nSpeed = 72 × 5/18 = 20 m/s.\nTime = 1000/20 = 50 seconds.",
    "exam": "CPO - 27 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 253,
    "question": "A train covers 60 km at a speed of 80 km/h, 100 km at a speed of 90 km/h, and another 140 km at a speed of 120 km/h. Find the average speed for the complete journey. (Round to the nearest integer.)",
    "options": [
      "115 km/h",
      "99 km/h",
      "90 km/h",
      "105 km/h"
    ],
    "correct": 1,
    "answer": "99 km/h",
    "solution": "Times: 60/80 = 3/4 h, 100/90 = 10/9 h, 140/120 = 7/6 h.\nTotal time = 3/4 + 10/9 + 7/6 = 109/36 h.\nTotal distance = 60 + 100 + 140 = 300 km.\nAverage speed = 300 ÷ 109/36 = 10800/109 ≈ 99.08 km/h ≈ 99 km/h.",
    "exam": "CPO - 27 Jun 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 254,
    "question": "A train covers a distance of 850 metres in 45 seconds. Travelling at the same speed, how many kilometres will the train cover in an hour?",
    "options": [
      "69",
      "97.2",
      "67.5",
      "68"
    ],
    "correct": 3,
    "answer": "68",
    "solution": "Speed = 850/45 m/s = 170/9 m/s.\nIn km/h: 170/9 × 18/5 = 68 km/h.\nSo in one hour the train covers 68 km.",
    "exam": "CPO - 28 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 255,
    "question": "A man travels 1200 km by train at 80 km/h, 1600 km by ship at 40 km/h, 1000 km by plane at 400 km/h, and 200 km by car at 50 km/h. What is the average speed for the entire distance? (rounded off to 2 decimal places)",
    "options": [
      "65.04 km/h",
      "72.40 km/h",
      "68.14 km/h",
      "75.40 km/h"
    ],
    "correct": 0,
    "answer": "65.04 km/h",
    "solution": "Total distance = 1200 + 1600 + 1000 + 200 = 4000 km.\nTimes: 1200/80 = 15 h, 1600/40 = 40 h, 1000/400 = 2.5 h, 200/50 = 4 h.\nTotal time = 61.5 h.\nAverage speed = 4000/61.5 ≈ 65.04 km/h.",
    "exam": "CPO - 28 Jun 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 256,
    "question": "A train 900 m long is running at 108 km/h. How long will it take to clear a 900 m long platform completely?",
    "options": [
      "60 s",
      "45 s",
      "30 s",
      "18 s"
    ],
    "correct": 0,
    "answer": "60 s",
    "solution": "Distance = 900 + 900 = 1800 m.\nSpeed = 108 × 5/18 = 30 m/s.\nTime = 1800/30 = 60 s.",
    "exam": "CGL - 14 July 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 257,
    "question": "Two trains P and Q of lengths 320 m and 540 m, respectively, are running in the same direction on parallel tracks at 108 km/h and 144 km/h, respectively. How much time will the trains take to cross each other completely?",
    "options": [
      "86 s",
      "54 s",
      "32 s",
      "68 s"
    ],
    "correct": 0,
    "answer": "86 s",
    "solution": "Same direction, so relative speed = 144 − 108 = 36 km/h = 10 m/s.\nDistance = 320 + 540 = 860 m.\nTime = 860/10 = 86 s.",
    "exam": "CGL - 18 July 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 258,
    "question": "A train traveling at 70 km/h crosses another train traveling in the same direction at 34 km/h in 25 seconds. What is the combined length of both the trains (in metres)?",
    "options": [
      "225",
      "250",
      "325",
      "500"
    ],
    "correct": 1,
    "answer": "250",
    "solution": "Same direction, so relative speed = 70 − 34 = 36 km/h = 10 m/s.\nIn 25 s the faster train gains 10 × 25 = 250 m.\nThis equals the sum of both lengths = 250 m.",
    "exam": "CGL - 18 July 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 259,
    "question": "Two trains of length 130 m and 120 m are running on parallel lines in the same direction at a speed of 40 km/h and 50 km/h, respectively. In how much time will they pass each other?",
    "options": [
      "85sec",
      "62sec",
      "63sec",
      "90sec"
    ],
    "correct": 3,
    "answer": "90sec",
    "solution": "Same direction, so relative speed = 50 − 40 = 10 km/h = 25/9 m/s.\nDistance = 130 + 120 = 250 m.\nTime = 250 ÷ 25/9 = 90 seconds.",
    "exam": "CGL - 20 July 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 260,
    "question": "Shatabdi Express train covers 700 km in 5 hours and another 1012 km in 11 hours, What is the average speed of the train (in metres/second)?",
    "options": [
      "107",
      "385 1/5",
      "29 13/18",
      "27"
    ],
    "correct": 2,
    "answer": "29 13/18",
    "solution": "Total distance = 700 + 1012 = 1712 km.\nTotal time = 5 + 11 = 16 h.\nAverage speed = 1712/16 = 107 km/h.\nIn m/s: 107 × 5/18 = 535/18 = 29 13/18 m/s.",
    "exam": "CGL - 18 July 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 261,
    "question": "A train starts from a station P for another station Q at 6 p.m. at an average speed of 75 km per hour. Another train starts from station Q for station P at 8 p.m. at an average speed of 105 km per hour. If the distance between these two stations is 690 km. then at what time will the two trains meet?",
    "options": [
      "10:30 p.m.",
      "10 p.m.",
      "11 p.m.",
      "11:30 p.m."
    ],
    "correct": 2,
    "answer": "11 p.m.",
    "solution": "From 6 p.m. to 8 p.m. the first train covers 75 × 2 = 150 km.\nRemaining gap = 690 − 150 = 540 km.\nRelative speed towards each other = 75 + 105 = 180 km/h.\nTime to meet = 540/180 = 3 h after 8 p.m., i.e. 11 p.m.",
    "exam": "CHSL - 03 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 262,
    "question": "If a train 130 m long takes 6 1/2 seconds to cross a man who is walking at 12 km/h in the same direction in which the train is going, then the speed of the train (in km/h) is:",
    "options": [
      "84",
      "64",
      "48",
      "74"
    ],
    "correct": 0,
    "answer": "84",
    "solution": "Let train speed = x km/h; relative speed with the man = (x − 12) km/h.\nRelative speed needed = 130 ÷ 6.5 = 20 m/s = 20 × 18/5 = 72 km/h.\nx − 12 = 72, so x = 84 km/h.",
    "exam": "CHSL - 04 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 263,
    "question": "Train A requires 15 seconds to cross train B of length 300 m moving in the opposite direction at a speed of 36 km/h. Further, train A requires 30 seconds to cross a 500 m long stationary train C. Find the length (in m) of train A.",
    "options": [
      "200",
      "300",
      "250",
      "275"
    ],
    "correct": 0,
    "answer": "200",
    "solution": "Let length of A = L m and speed = S m/s; speed of B = 36 × 5/18 = 10 m/s.\nCrossing B (opposite direction): (L + 300)/(S + 10) = 15, so L = 15S − 150.\nCrossing stationary C: (L + 500)/S = 30, so L = 30S − 500.\n15S − 150 = 30S − 500 gives S = 70/3 m/s.\nL = 15 × 70/3 − 150 = 200 m.",
    "exam": "CPO - 03 Oct 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 264,
    "question": "A goods train 350 m long passes through a tunnel of 1250 m in 80 seconds. What is the speed of the train?",
    "options": [
      "72 km/h",
      "64 km/h",
      "78 km/h",
      "56 km/h"
    ],
    "correct": 0,
    "answer": "72 km/h",
    "solution": "Distance = 350 + 1250 = 1600 m.\nSpeed = 1600/80 = 20 m/s.\nIn km/h: 20 × 18/5 = 72 km/h.",
    "exam": "CPO - 04 Oct 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 265,
    "question": "Two trains of lengths 200 m and 250 m are running on parallel rail tracks at speeds of 68 km/h and 50 km/h, respectively. In how much time (in seconds) will they cross each other if they are running in the same direction?",
    "options": [
      "90",
      "85",
      "80",
      "75"
    ],
    "correct": 0,
    "answer": "90",
    "solution": "Same direction, so relative speed = 68 − 50 = 18 km/h = 5 m/s.\nDistance = 200 + 250 = 450 m.\nTime = 450/5 = 90 seconds.",
    "exam": "CPO - 04 Oct 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 266,
    "question": "Travelling a distance of 1000 km, a train slowed down due to repairs to the tracks. Its average speed for the trip was reduced by 75 km/h, and the time of travel increased by 3 hours. The original duration of the travel is:",
    "options": [
      "6 hours",
      "5 hours",
      "5.5 hours",
      "6.5 hours"
    ],
    "correct": 1,
    "answer": "5 hours",
    "solution": "Let original time = t h; original speed = 1000/t, new speed = 1000/(t + 3).\n1000/t − 1000/(t + 3) = 75.\n3000 = 75t(t + 3), so t² + 3t − 40 = 0.\n(t + 8)(t − 5) = 0, so t = 5 hours.",
    "exam": "CPO - 04 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 267,
    "question": "A train covers a distance of 540 km between two stations in 240 minutes. It travels at a speed of 90 km/h to another station in 5 hours. What is the average speed of the train (in km/h)?",
    "options": [
      "112",
      "110",
      "100",
      "120"
    ],
    "correct": 1,
    "answer": "110",
    "solution": "First leg: 540 km in 240 min = 4 h.\nSecond leg: 90 km/h for 5 h = 450 km.\nTotal distance = 540 + 450 = 990 km.\nTotal time = 4 + 5 = 9 h.\nAverage speed = 990 ÷ 9 = 110 km/h.",
    "exam": "CPO - 04 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 268,
    "question": "A train of length 180 m takes 40 seconds to cross a tunnel of length 500 m. What is the speed of the train (in km/h)?",
    "options": [
      "71.2",
      "61.2",
      "80.5",
      "52.5"
    ],
    "correct": 1,
    "answer": "61.2",
    "solution": "To clear the tunnel the train covers its own length plus the tunnel: 180 + 500 = 680 m.\nSpeed = 680 ÷ 40 = 17 m/s.\nIn km/h: 17 × 18/5 = 61.2 km/h.",
    "exam": "CPO - 05 Oct 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 269,
    "question": "A fast local of Mumbai takes 45 minutes less than a slow local for a journey of 150 km. If the speed of the fast local is 10 km/h more than that of the slow local, find the speed (in km/h) of the slow local train.",
    "options": [
      "30",
      "35",
      "45",
      "40"
    ],
    "correct": 3,
    "answer": "40",
    "solution": "Let the slow local's speed be s km/h; the fast local's speed is s + 10.\n45 min = 3/4 h, so 150/s − 150/(s + 10) = 3/4.\n150 × 10/(s(s + 10)) = 3/4, so s(s + 10) = 2000.\ns² + 10s − 2000 = 0, i.e. (s + 50)(s − 40) = 0.\ns = 40 km/h.",
    "exam": "CPO - 05 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 270,
    "question": "Two trains Mumbai Rajdhani and Kissan Express of lengths 850 m and 700 m respectively are 1050 m apart and are running on parallel tracks towards each other. Mumbai Rajdhani is running at 62 km/h and Kissan Express is running at 55 km/h. In how much time (in sec) will the trains cross each other?",
    "options": [
      "70",
      "45",
      "75",
      "80"
    ],
    "correct": 3,
    "answer": "80",
    "solution": "Opposite directions, so relative speed = 62 + 55 = 117 km/h = 117 × 5/18 = 32.5 m/s.\nDistance to fully pass each other = gap + both lengths = 1050 + 850 + 700 = 2600 m.\nTime = 2600 ÷ 32.5 = 80 s.",
    "exam": "CPO - 05 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 271,
    "question": "A train runs at a speed of 90 km/h in the first 10 minutes and 60 km/h in next 25 minutes and 15 km/h in last 4 minutes. What is the average speed of the train?",
    "options": [
      "51 1/11 Km/h",
      "61 11/13 Km/h",
      "63 1/13 Km/h",
      "65 5/13 Km/h"
    ],
    "correct": 2,
    "answer": "63 1/13 Km/h",
    "solution": "Distances: 90 × 10/60 = 15 km, 60 × 25/60 = 25 km, 15 × 4/60 = 1 km.\nTotal distance = 41 km.\nTotal time = 10 + 25 + 4 = 39 min = 39/60 h.\nAverage speed = 41 × 60/39 = 820/13 = 63 1/13 km/h.",
    "exam": "GD Con - 12 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 272,
    "question": "Two trains having lengths 550 m and 650 m are running parallel to each other in opposite directions at speeds of 68 km/h and 40 km/h, respectively. In how much time (in seconds) they will cross each other?",
    "options": [
      "40",
      "30",
      "45",
      "35"
    ],
    "correct": 0,
    "answer": "40",
    "solution": "Opposite directions: relative speed = 68 + 40 = 108 km/h = 108 × 5/18 = 30 m/s.\nDistance = sum of lengths = 550 + 650 = 1200 m.\nTime = 1200 ÷ 30 = 40 s.",
    "exam": "GD Con - 12 Jan 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 273,
    "question": "Without stoppages a train travels a certain distance with an average speed of 75 km/h and with stoppages it covers the same distance with an average speed of 65 km/h. How many minutes per hour does the train stop?",
    "options": [
      "10 min",
      "7 min",
      "9 min",
      "8 min"
    ],
    "correct": 3,
    "answer": "8 min",
    "solution": "Stoppages reduce the speed by 75 − 65 = 10 km/h.\nThat 10 km is distance the train would have covered at 75 km/h in the lost time.\nStop time per hour = 10/75 × 60 = 8 min.",
    "exam": "GD Con - 12 Jan 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 274,
    "question": "A person covers a certain distance by bullet train at 84 km/h and returns back to the starting point by bus at a speed of 66 km/h. Find the average speed of the person for the whole journey.",
    "options": [
      "74.92 km/h",
      "73.92 km/h",
      "75.92 km/h",
      "72.92 km/h"
    ],
    "correct": 1,
    "answer": "73.92 km/h",
    "solution": "Equal distance each way, so average speed = 2ab/(a + b).\n= 2 × 84 × 66/(84 + 66) = 11088/150.\n= 73.92 km/h.",
    "exam": "GD Con - 23 Jan 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 275,
    "question": "Two trains A and B are 155 km apart on a straight line. One train starts from A at 7:00 A.M. and travels towards B at 20 km/h. Another train starts from B at 8:00 A.M. and travels towards A at a speed of 25 km/h. At what time will they meet?",
    "options": [
      "10:00 A.M.",
      "9:00 A.M.",
      "12:00 A.M",
      "11:00 A.M."
    ],
    "correct": 3,
    "answer": "11:00 A.M.",
    "solution": "Train A starts at 7:00 and runs alone for 1 h, covering 20 km.\nRemaining gap at 8:00 = 155 − 20 = 135 km.\nMoving towards each other, relative speed = 20 + 25 = 45 km/h.\nTime to meet = 135 ÷ 45 = 3 h.\nThey meet at 8:00 + 3 h = 11:00 A.M.",
    "exam": "GD Con - 23 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 276,
    "question": "If a train 90-m-long crosses a platform of 210-m-long in 20 sec, then what is the speed of the train?",
    "options": [
      "58 km/h",
      "52 km/h",
      "54 km/h",
      "56 km/h"
    ],
    "correct": 2,
    "answer": "54 km/h",
    "solution": "Distance to cross the platform = 90 + 210 = 300 m.\nSpeed = 300 ÷ 20 = 15 m/s.\nIn km/h: 15 × 18/5 = 54 km/h.",
    "exam": "GD Con - 24 Jan 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 277,
    "question": "Two trains A and B of lengths 190 m and 195 m are running at speeds of 56 km/h and 76 km/h, respectively, towards each other on parallel tracks. In how much time will they cross each other?",
    "options": [
      "14 seconds",
      "13.5 seconds",
      "12.5 seconds",
      "10.5 seconds"
    ],
    "correct": 3,
    "answer": "10.5 seconds",
    "solution": "Opposite directions: relative speed = 56 + 76 = 132 km/h = 132 × 5/18 = 110/3 m/s.\nDistance = 190 + 195 = 385 m.\nTime = 385 ÷ (110/3) = 385 × 3/110 = 10.5 s.",
    "exam": "GD Con - 24 Jan 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 278,
    "question": "Two trains of equal lengths take 13 seconds and 26 seconds, respectively, to cross a pole. If these trains are moving in the same direction, then how long will they take to cross each other?",
    "options": [
      "40 seconds",
      "50 seconds",
      "39 seconds",
      "52 seconds"
    ],
    "correct": 3,
    "answer": "52 seconds",
    "solution": "Let each train's length be L m.\nSpeeds: L/13 and L/26 m/s.\nSame direction: relative speed = L/13 − L/26 = L/26.\nDistance to cross = 2L.\nTime = 2L ÷ (L/26) = 52 s.",
    "exam": "GD Con - 23 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 279,
    "question": "Two trains running in opposite direction cross a man standing on the platform in 30 sec and 15 sec respectively and they cross each other in 25 sec. The ratio of their speeds is:",
    "options": [
      "3 : 2",
      "5 : 3",
      "2 : 1",
      "3 : 7"
    ],
    "correct": 2,
    "answer": "2 : 1",
    "solution": "Let speeds be x and y m/s; lengths are 30x and 15y (time to pass a standing man).\nCrossing each other in opposite directions: 30x + 15y = 25(x + y).\n5x = 10y, so x/y = 2.\nRatio of speeds = 2 : 1.",
    "exam": "GD Con - 27 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 280,
    "question": "On 10 February 2014, a train leaves Delhi at 6 a.m. and reaches Jainagar at 10 a.m. Another train leaves Jainagar at 8 a.m. and reaches Delhi at 11 : 30 a.m. At what time do the two trains cross each other?",
    "options": [
      "6 : 56 a.m.",
      "8 : 48 a.m.",
      "9 : 15 a.m.",
      "8 : 56 a.m"
    ],
    "correct": 3,
    "answer": "8 : 56 a.m",
    "solution": "First train takes 4 h (6 to 10 a.m.); second takes 3.5 h (8 to 11:30 a.m.).\nTake the distance as 56 km: speeds are 56/4 = 14 km/h and 56/3.5 = 16 km/h.\nBy 8 a.m. the first train has gone 2 × 14 = 28 km, leaving 28 km.\nRelative speed = 14 + 16 = 30 km/h, so meeting time = 28/30 h = 56 min.\nThey meet at 8:56 a.m.",
    "exam": "GD Con - 30 Jan 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 281,
    "question": "Two trains start at the same time from Bangalore and Chennai and proceed towards each other at the speeds of 80 km/h and 95 km/h. When they meet, it is found that one train has travelled 180 km more than the other. The distance between Bangalore and Chennai is:",
    "options": [
      "345km",
      "400 km",
      "1200 km",
      "2100 km"
    ],
    "correct": 3,
    "answer": "2100 km",
    "solution": "Both start together; distances covered by meeting time t are 80t and 95t.\nThe faster one has gone 180 km more: 95t − 80t = 180, so t = 12 h.\nTotal distance = (80 + 95) × 12 = 175 × 12 = 2100 km.",
    "exam": "GD Con - 2 Feb 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 282,
    "question": "A train travelling at the speed of 65 km/h leaves Bombay at 10 : 00 a.m., and another train travelling at the speed of 76 km/h starts at 12 : 00 p.m. in the same direction. At what distance (in km) from Bombay will they be together?",
    "options": [
      "925 km",
      "988 km",
      "898.18 km",
      "1,000 km"
    ],
    "correct": 2,
    "answer": "898.18 km",
    "solution": "By 12:00 P.M. the first train has a 2 h head start: 65 × 2 = 130 km.\nSame direction: relative speed = 76 − 65 = 11 km/h.\nTime to catch up = 130/11 h.\nDistance covered by the second train = 76 × 130/11 = 9880/11 ≈ 898.18 km.",
    "exam": "GD Con - 31 Jan 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 283,
    "question": "A 200 m long train is running at a speed of 100 km/h. In how much time will it pass a man standing near the railway line?",
    "options": [
      "10.4 sec",
      "9.2 sec",
      "7.2 sec",
      "6.4 sec"
    ],
    "correct": 2,
    "answer": "7.2 sec",
    "solution": "Speed = 100 km/h = 100 × 5/18 = 250/9 m/s.\nTo pass a man the train covers its length, 200 m.\nTime = 200 ÷ (250/9) = 200 × 9/250 = 7.2 s.",
    "exam": "MTS - 15 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 284,
    "question": "A train travels for 2 hours at a speed of 6 m/sec. What is the distance covered by the train in the mentioned duration of time?",
    "options": [
      "40.8 km",
      "36.4 km",
      "46.6 km",
      "43.2 km"
    ],
    "correct": 3,
    "answer": "43.2 km",
    "solution": "Speed = 6 m/s = 6 × 18/5 = 21.6 km/h.\nDistance = 21.6 × 2 = 43.2 km.",
    "exam": "MTS - 18 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 285,
    "question": "A train crosses a stationary pole in 20 seconds and a bridge in 32 seconds. If the length of the bridge is 1200 metres, then what is the speed of the train?",
    "options": [
      "360 km/h",
      "180 km/h",
      "270 km/h",
      "450 km/h"
    ],
    "correct": 0,
    "answer": "360 km/h",
    "solution": "Let the train's length be x m.\nPole: speed = x/20; bridge: speed = (x + 1200)/32.\nx/20 = (x + 1200)/32 gives 32x = 20x + 24000, so x = 2000 m.\nSpeed = 2000 ÷ 20 = 100 m/s.\nIn km/h: 100 × 18/5 = 360 km/h.",
    "exam": "MTS - 15 July 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 286,
    "question": "A 600-metre-long train is running at the speed of 45 km/h. How much time will the train take to completely cross a stationary pole?",
    "options": [
      "42 s",
      "60 s",
      "54 s",
      "48 s"
    ],
    "correct": 3,
    "answer": "48 s",
    "solution": "Speed = 45 × 5/18 = 12.5 m/s.\nDistance = train length = 600 m.\nTime = 600 ÷ 12.5 = 48 s.",
    "exam": "MTS - 18 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 287,
    "question": "A train 200 m long running, at a speed of 36 km/h, takes 55 seconds to cross a bridge completely. What is the length of the bridge?",
    "options": [
      "300 m",
      "375 m",
      "350 m",
      "320 m"
    ],
    "correct": 2,
    "answer": "350 m",
    "solution": "Speed = 36 × 5/18 = 10 m/s.\nDistance in 55 s = 10 × 55 = 550 m = train + bridge.\nBridge length = 550 − 200 = 350 m.",
    "exam": "MTS - 19 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 288,
    "question": "A train can cover a certain distance in 3 hrs. If the track management is improved, an increase in the speed of the train by 10 km/h is possible, which can reduce the above journey time by 30 minutes. Find the initial speed of the train.",
    "options": [
      "60 km/h",
      "80 km/h",
      "50 km/h",
      "65 km/h"
    ],
    "correct": 2,
    "answer": "50 km/h",
    "solution": "Let the initial speed be X km/h; distance = 3X.\nAt X + 10 the journey takes 30 min less = 5/2 h.\n3X = (X + 10) × 5/2, so 6X = 5X + 50.\nX = 50 km/h.",
    "exam": "MTS - 19 July 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 289,
    "question": "A train having a length of 500 m passes through a tunnel of 1000 m in 1 minute. What is the speed of the train in Km/hr?",
    "options": [
      "75 Km/hr",
      "90Km/hr",
      "87Km/hr",
      "96Km/hr"
    ],
    "correct": 1,
    "answer": "90Km/hr",
    "solution": "Distance = train + tunnel = 500 + 1000 = 1500 m.\nTime = 1 min = 60 s, so speed = 1500 ÷ 60 = 25 m/s.\nIn km/h: 25 × 18/5 = 90 km/h.",
    "exam": "NTPC - 3 April 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 290,
    "question": "A superfast Duronto express running at 90 kmph overtakes a bike running at 36 kmph in 25 seconds. What is the length of the train in meters?",
    "options": [
      "375 m",
      "225 m",
      "275 m",
      "325 m"
    ],
    "correct": 0,
    "answer": "375 m",
    "solution": "Train speed = 90 × 5/18 = 25 m/s; bike speed = 36 × 5/18 = 10 m/s.\nOvertaking means same direction: relative speed = 25 − 10 = 15 m/s.\nTrain length = 15 × 25 = 375 m.",
    "exam": "NTPC - 12 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 291,
    "question": "A train takes 62 seconds to cross a bridge of length 121 m. If the same train takes 51 seconds to cross a man standing on the bridge, find the length of the train. (In m)",
    "options": [
      "770",
      "561",
      "775",
      "750"
    ],
    "correct": 1,
    "answer": "561",
    "solution": "Let the train's length be L m; the speed is the same in both cases.\nL/51 = (L + 121)/62.\n62L = 51L + 6171, so 11L = 6171.\nL = 561 m.",
    "exam": "UP SI - 13 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 292,
    "question": "A train takes 61 seconds to cross a 99 m long bridge. If the same train takes 52 seconds to cross a person standing on the bridge, then find the length of the train (in meters)?",
    "options": [
      "572",
      "592",
      "582",
      "602"
    ],
    "correct": 0,
    "answer": "572",
    "solution": "Let the train's length be x m.\nEqual speed: x/52 = (x + 99)/61.\n61x = 52x + 5148, so 9x = 5148.\nx = 572 m.",
    "exam": "UP SI - 16 Nov 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 293,
    "question": "A train started from station A and proceeded towards station B at a speed of 212 kmph. 45 minutes later, another train started from station B and proceeded towards station A at 20 kmph. If the distance between the two stations is 855 km, at what distance from station A will the trains meet? (In km)",
    "options": [
      "785",
      "775",
      "795",
      "765"
    ],
    "correct": 2,
    "answer": "795",
    "solution": "In the first 45 min the train from A covers 212 × 3/4 = 159 km.\nRemaining gap = 855 − 159 = 696 km.\nRelative speed = 212 + 20 = 232 km/h, so they meet after 696/232 = 3 h.\nDistance from A = 159 + 212 × 3 = 795 km.",
    "exam": "UP SI - 13 Nov 2021 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 294,
    "question": "A truck, 1750 metres long is running at a speed of 130 km/hr. How many seconds will it take to cross a 1650 metres long train running in the same direction at a speed of 100 km/hr?",
    "options": [
      "408",
      "428",
      "418",
      "438"
    ],
    "correct": 0,
    "answer": "408",
    "solution": "Same direction: relative speed = 130 − 100 = 30 km/h = 30 × 5/18 = 25/3 m/s.\nDistance = 1750 + 1650 = 3400 m.\nTime = 3400 ÷ (25/3) = 408 s.",
    "exam": "UP SI - 29 Nov 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 295,
    "question": "A train of length 950 m travels at a speed of 234 kmph crosses a Tunnel in 67 seconds. Find the length of the Tunnel? (In metres)",
    "options": [
      "3505",
      "3305",
      "3405",
      "3605"
    ],
    "correct": 2,
    "answer": "3405",
    "solution": "Speed = 234 × 5/18 = 65 m/s.\nDistance in 67 s = 65 × 67 = 4355 m = train + tunnel.\nTunnel length = 4355 − 950 = 3405 m.",
    "exam": "UP SI - 29 Nov 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 296,
    "question": "A train started from station A and proceeded towards station B at a speed of 220 kmph. 45 minutes later, another train started from station B and proceeded to station A at the speed of 10 km/h. If the distance between the two stations is 855 kms, at what distance from station A will the trains meet? (In km)",
    "options": [
      "825",
      "855",
      "845",
      "835"
    ],
    "correct": 0,
    "answer": "825",
    "solution": "In the first 45 min the train from A covers 220 × 3/4 = 165 km.\nRemaining gap = 855 − 165 = 690 km.\nRelative speed = 220 + 10 = 230 km/h, so they meet after 690/230 = 3 h.\nDistance from A = 165 + 220 × 3 = 825 km.",
    "exam": "UP SI - 25 Nov 2021 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 297,
    "question": "A train travels from Amritsar to Kangra at a speed of 96 km/hr and returns at a speed of 98 km/hr. If the total journey takes 194 hours, find the distance from Amritsar to Kangra. (in km)",
    "options": [
      "9608",
      "9508",
      "9308",
      "9408"
    ],
    "correct": 3,
    "answer": "9408",
    "solution": "Let the one-way distance be D km.\nD/96 + D/98 = 194.\nD × (98 + 96)/(96 × 98) = 194, i.e. D × 194/9408 = 194.\nD = 9408 km.",
    "exam": "UP SI - 1 Dec 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 298,
    "question": "A train travels from Chandigarh to Faridabad at a speed of 86 km/hr and returns at a speed of 88 km/hr. If it takes 174 hours for total travel, then find the distance to Faridabad. (In Km)",
    "options": [
      "7668",
      "7568",
      "7468",
      "7768"
    ],
    "correct": 1,
    "answer": "7568",
    "solution": "Let the one-way distance be x km.\nx/86 + x/88 = 174.\nx × 174/(86 × 88) = 174.\nx = 86 × 88 = 7568 km.",
    "exam": "UP SI - 27 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 299,
    "question": "A train travels from Jhansi at a speed of 88 km/h and after reaching a station returns at a speed of 90 km/h. The entire journey takes 178 hours, so find the distance between Jhansi and that station.",
    "options": [
      "7720 km",
      "7920 km",
      "7820 km",
      "8020 km"
    ],
    "correct": 1,
    "answer": "7920 km",
    "solution": "Let the one-way distance be X km.\nX/88 + X/90 = 178.\nX × 178/(88 × 90) = 178.\nX = 88 × 90 = 7920 km.",
    "exam": "UP SI - 22 Nov 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 300,
    "question": "Two places, A and B are 3502 kms from each other. A train leaves from A to B at the same time another train leaves B to A. The two trains meet at the end of 34 hours. If the train travelling from A to B travels 34 kmph faster than the other. Find the speed of the faster train. (In kmph)",
    "options": [
      "68.5",
      "66.5",
      "65.5",
      "67.5"
    ],
    "correct": 0,
    "answer": "68.5",
    "solution": "Moving towards each other, relative speed = 3502 ÷ 34 = 103 km/h.\nLet the slower speed be X; the faster is X + 34.\n2X + 34 = 103, so X = 34.5.\nFaster train = 34.5 + 34 = 68.5 km/h.",
    "exam": "UP SI - 22 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 301,
    "question": "A robber steals a bag from a man at 5 p.m. and starts running at 10 km/h. A policeman is informed about the robber at 5:12 p.m. and he chases him on a cycle at 15 km/h. At what time is the robber caught by the policeman?",
    "options": [
      "5:48 p.m.",
      "5:36 p.m.",
      "5:12 p.m.",
      "5:40 p.m."
    ],
    "correct": 1,
    "answer": "5:36 p.m.",
    "solution": "In the 12 minutes before the chase begins, the robber covers 10 × 12/60 = 2 km.\nThe policeman gains at 15 − 10 = 5 km/h.\nTime to close 2 km = 2/5 h = 24 minutes.\nCatch time = 5:12 p.m. + 24 min = 5:36 p.m.",
    "exam": "CHSL - 1 July 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 302,
    "question": "A thief running at 7 km/h is chased by a policeman whose speed is 12 km/h. If the thief is 280 m ahead of the policeman, then the time (in minutes) required for the policeman to catch the thief will be:",
    "options": [
      "3 1/25",
      "3 9/25",
      "4 9/25",
      "3 2/25"
    ],
    "correct": 1,
    "answer": "3 9/25",
    "solution": "Relative speed = 12 − 7 = 5 km/h = 5 × 5/18 = 25/18 m/s.\nTime = 280 ÷ (25/18) = 201.6 s.\nIn minutes: 201.6/60 = 3.36 = 3 9/25 minutes.",
    "exam": "CPO - 27 Jun 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 303,
    "question": "A constable Ram is 225 m behind a thief Somesh. Ram runs 50 m and Somesh runs 30 m in a minute. At what time will the constable Ram catch the thief Somesh?",
    "options": [
      "10 minutes 16 seconds",
      "15 minutes 11 seconds",
      "16 minutes 10 seconds",
      "11 minutes 15 seconds"
    ],
    "correct": 3,
    "answer": "11 minutes 15 seconds",
    "solution": "Ram gains 50 − 30 = 20 m every minute.\nGap to close = 225 m.\nTime = 225/20 = 11.25 min = 11 minutes 15 seconds.",
    "exam": "CGL - 17 July 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 304,
    "question": "In a race around a circular cycling track of 75 km, two cyclists are riding at a speed of 30 km/h and 25 km/h. After what time (in hours) will they meet at the point from which they started their journey?",
    "options": [
      "16",
      "7",
      "14",
      "15"
    ],
    "correct": 3,
    "answer": "15",
    "solution": "Both start together in the same direction.\nThey are together at the start again when the faster one has gained a whole lap (and both are at the start).\nRelative speed = 30 − 25 = 5 km/h.\nTime = 75/5 = 15 hours (also LCM of lap times 2.5 h and 3 h = 15 h).",
    "exam": "CGL - 14 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 305,
    "question": "A thief is spotted by a constable from 200 m. When the constable starts the chase, the thief also starts running. If the speed of the constable is 8 km/h and the thief runs at a speed of 6 km/h, then how far (in m) will the thief be able to run before he is overtaken?",
    "options": [
      "600",
      "400",
      "550",
      "500"
    ],
    "correct": 0,
    "answer": "600",
    "solution": "Relative speed = 8 − 6 = 2 km/h.\nTime to close 200 m = 0.2/2 = 0.1 h.\nDistance run by thief = 6 × 0.1 = 0.6 km = 600 m.",
    "exam": "CGL - 17 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 306,
    "question": "A policeman follows a thief, who is 1250 m ahead of him. The policeman and the thief run at speeds of 10 km/h and 8 km/h, respectively. The distance (in km) run by the thief before he is nabbed by the policeman is:",
    "options": [
      "7",
      "4",
      "5",
      "6"
    ],
    "correct": 2,
    "answer": "5",
    "solution": "Relative speed = 10 − 8 = 2 km/h.\nTime to close 1.25 km = 1.25/2 = 0.625 h.\nThief's distance = 8 × 0.625 = 5 km.",
    "exam": "CGL - 14 July 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 307,
    "question": "A thief is spotted by a policeman from a distance of 400m. When the policeman starts chasing, the thief also starts running. If the speed of the thief is 32km/h and that of the policeman is 40 km/h, then how far would the thief have run before he is overtaken?",
    "options": [
      "1500m",
      "1000m",
      "1200m",
      "1600m"
    ],
    "correct": 3,
    "answer": "1600m",
    "solution": "Relative speed = 40 − 32 = 8 km/h.\nTime to close 0.4 km = 0.4/8 = 0.05 h.\nThief's distance = 32 × 0.05 = 1.6 km = 1600 m.",
    "exam": "CGL - 18 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 308,
    "question": "A policeman follows a thief who is 600 m ahead of the policeman. If the policeman and the thief run at speeds of 10 km/h and 8 km/h, respectively, in how much time (in minutes), will the policeman catch the thief?",
    "options": [
      "16",
      "14",
      "18",
      "12"
    ],
    "correct": 2,
    "answer": "18",
    "solution": "Relative speed = 10 − 8 = 2 km/h.\nTime to close 0.6 km = 0.6/2 = 0.3 h.\n0.3 h = 18 minutes.",
    "exam": "CGL - 18 July 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 309,
    "question": "In a 1500 m race, X beats Y by 100 m, and X beats Z by 240 m. By what distance does Y beat Z in the same race?",
    "options": [
      "160 m.",
      "140 m",
      "150 m",
      "200 m"
    ],
    "correct": 2,
    "answer": "150 m",
    "solution": "When X finishes 1500 m, Y has run 1400 m and Z 1260 m.\nRatio Y : Z = 1400 : 1260 = 10 : 9.\nWhen Y runs 1500 m, Z runs 1500 × 9/10 = 1350 m.\nY beats Z by 1500 − 1350 = 150 m.",
    "exam": "CGL - 18 July 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 310,
    "question": "Racer A and racer B run a race of 18 km on a circular track of length 800 m. Both complete one round in 200 sec and 250 sec, respectively. After how much time from the start will the faster person meet the slower person for the last time?",
    "options": [
      "2700 sec",
      "4000 sec",
      "2250 sec",
      "1800 sec"
    ],
    "correct": 1,
    "answer": "4000 sec",
    "solution": "A (faster) needs 18000/800 = 22.5 rounds, taking 22.5 × 200 = 4500 s.\nSpeeds: A = 4 m/s, B = 3.2 m/s; A gains a full lap every 800/0.8 = 1000 s.\nMeetings occur at 1000, 2000, 3000, 4000 s.\nThe next would be 5000 s, after A has finished, so the last meeting is at 4000 s.",
    "exam": "CGL - 17 July 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 311,
    "question": "Ashok runs 2 2/3 times as fast as Bharat. If Ashok gives Bharat a head start of 160 m, then how far must the winning post be so that Ashok and Bharat can reach it at the same time?",
    "options": [
      "225m",
      "256m",
      "240m",
      "200m"
    ],
    "correct": 1,
    "answer": "256m",
    "solution": "Speed ratio Ashok : Bharat = 8/3 : 1 = 8 : 3.\nIn the time Ashok runs 8 m, Bharat runs 3 m, so Ashok gains 5 m.\nTo gain 160 m, Ashok must run 160 × 8/5 = 256 m.\nSo the winning post is 256 m away.",
    "exam": "CGL - 19 July 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 312,
    "question": "P gives Q a head-start of 2 seconds in a 400 m race, but both finish the race at the same time. Find the time taken by P to finish the race if the speed of Q is 2 m/sec.",
    "options": [
      "198seconds",
      "199seconds",
      "200seconds",
      "195seconds"
    ],
    "correct": 0,
    "answer": "198seconds",
    "solution": "Q's time for 400 m = 400/2 = 200 s.\nQ started 2 s earlier, and both finished together.\nP's time = 200 − 2 = 198 s.",
    "exam": "CGL - 20 July 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 313,
    "question": "In an 1170 m race, Raman reaches the final point in 65 seconds and Mohan reaches the final point in 90 seconds. By how much distance does Raman beat Mohan?",
    "options": [
      "325 m",
      "300 m",
      "375 m",
      "350 m"
    ],
    "correct": 0,
    "answer": "325 m",
    "solution": "Mohan's speed = 1170/90 = 13 m/s.\nIn Raman's 65 s, Mohan covers 65 × 13 = 845 m.\nMargin = 1170 − 845 = 325 m.",
    "exam": "CGL - 19 July 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 314,
    "question": "In a 1200 m circular race, A and B start at the same time from the same position in the same direction at speeds of 18 km/h and 27 km/h, respectively. In how much time after the start of race will they meet for the first time on the track?",
    "options": [
      "300 seconds",
      "480 seconds",
      "520 seconds",
      "240 seconds"
    ],
    "correct": 1,
    "answer": "480 seconds",
    "solution": "Same direction, so relative speed = 27 − 18 = 9 km/h = 9 × 5/18 = 2.5 m/s.\nFirst meeting when the faster gains one full lap of 1200 m.\nTime = 1200/2.5 = 480 s.",
    "exam": "CHSL Tier II - 26 Jun 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 315,
    "question": "Zeenat and Nasreen participate in a circular race of 1.2 km. They start the race at a speed of 18 km/h and 27 km/h. respectively, from the same point at the same time. After how much time (in minutes) will they meet at the starting point for the first time, if they are running in the same direction?",
    "options": [
      "9",
      "7",
      "10",
      "8"
    ],
    "correct": 3,
    "answer": "8",
    "solution": "Track = 1.2 km; speeds 18 km/h and 27 km/h, same direction.\nTime per lap: Zeenat = 1.2/18 h = 4 min, Nasreen = 1.2/27 h = 8/3 min.\nThey are together at the start again after LCM(4, 8/3) = 8 min.\n(Same as track ÷ relative speed = 1.2/9 h = 8 min.)\nAnswer: 8 minutes.",
    "exam": "CHSL - 02 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 316,
    "question": "In a 5 km race S gave a 500 m head start to T. If they finished the race at the same time and the speed of T is 13.5 km/h, the speed of S is:",
    "options": [
      "15 km/h",
      "20 km/h",
      "17.5 km/h",
      "16.5 km/h"
    ],
    "correct": 0,
    "answer": "15 km/h",
    "solution": "Race = 5000 m; T starts 500 m ahead, so T runs 4500 m and S runs 5000 m.\nBoth finish together, so speeds are in the ratio of distances.\nSpeed of S / 13.5 = 5000/4500 = 10/9.\nSpeed of S = 13.5 × 10/9 = 15 km/h.",
    "exam": "CHSL - 02 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 317,
    "question": "In a 1 km race, P completes the race in 120 seconds and Q in 125 seconds. The distance by which P beats Q is:",
    "options": [
      "40 metres",
      "80metres",
      "20metres",
      "60metres"
    ],
    "correct": 0,
    "answer": "40 metres",
    "solution": "Track = 1000 m; P takes 120 s, Q takes 125 s.\nQ's speed = 1000/125 = 8 m/s.\nWhen P finishes, Q still needs 125 − 120 = 5 s.\nDistance Q is behind = 8 × 5 = 40 m.",
    "exam": "CHSL - 03 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 318,
    "question": "Reema runs 5/4 times as fast as Rekha. Given this, Reema allows Rekha a lead of 50 meters to Rekha in a friendly race competition. What is the distance from the starting point where both Reema and Rekha meet?",
    "options": [
      "250 m",
      "225 m",
      "200m",
      "240 m"
    ],
    "correct": 0,
    "answer": "250 m",
    "solution": "Let Rekha's speed = 4x, so Reema's speed = 5x (5/4 times).\nRekha has a 50 m lead; let Reema cover y m when they meet, so Rekha covers y − 50.\nSame time: 5x/4x = y/(y − 50).\n5y − 250 = 4y, so y = 250.\nThey meet 250 m from the start.",
    "exam": "CPO - 03 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 319,
    "question": "An inspector is 288 metres behind a thief. The inspector runs 42 meters, and the thief runs 30 metres in a minute. In how much time will the inspector catch the thief?",
    "options": [
      "24minutes",
      "19minutes",
      "21minutes",
      "20minutes"
    ],
    "correct": 0,
    "answer": "24minutes",
    "solution": "Gap = 288 m; inspector 42 m/min, thief 30 m/min.\nRelative speed = 42 − 30 = 12 m/min.\nTime to catch = 288/12 = 24 minutes.",
    "exam": "CPO - 04 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 320,
    "question": "A runner runs a 750-metre race in 54 seconds. Find the runner's speed (in km/h).",
    "options": [
      "40",
      "30",
      "14",
      "50"
    ],
    "correct": 3,
    "answer": "50",
    "solution": "Speed = 750/54 m/s.\nIn km/h: (750/54) × 18/5 = 50.\nAnswer: 50 km/h.",
    "exam": "CPO - 05 Oct 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 321,
    "question": "In a 1200 m race, Rakesh reaches the final point in 36 seconds and Rajesh reaches in 40 sec. By how much distance does Rakesh beat Rajesh?",
    "options": [
      "130 m",
      "120 m",
      "140 m",
      "150 m"
    ],
    "correct": 1,
    "answer": "120 m",
    "solution": "Race = 1200 m; Rakesh takes 36 s, Rajesh takes 40 s.\nRajesh's speed = 1200/40 = 30 m/s.\nWhen Rakesh finishes, Rajesh still needs 40 − 36 = 4 s.\nDistance = 30 × 4 = 120 m, so Rakesh wins by 120 m.",
    "exam": "CPO - 05 Oct 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 322,
    "question": "In a circular race of 400 m in length, A and B start at speeds of 10 m/s and 16 m/s, respectively, at the same time from the same point. After how much time will they meet for the first time at the starting point when running in the same direction?",
    "options": [
      "180 s",
      "200 s",
      "240 s",
      "220 s"
    ],
    "correct": 1,
    "answer": "200 s",
    "solution": "Track = 400 m; speeds 16 and 10.\nLap times: 400/16 = 25 s and 400/10 = 40 s.\nFirst time both are at the start together = LCM(25, 40) = 200 s.",
    "exam": "GD Con - 10 Jan 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 323,
    "question": "In a linear race of 1000 m, Saloni beat Shweta by 100 m, while Shweta beat Sonam by 150 m. By how many meters does Saloni beat Sonam, in the same race?",
    "options": [
      "220 m",
      "250 m",
      "225 m",
      "235 m"
    ],
    "correct": 3,
    "answer": "235 m",
    "solution": "In 1000 m: Saloni : Shweta = 1000 : 900 = 10 : 9.\nShweta : Sonam = 1000 : 850 = 20 : 17.\nCombine: Saloni : Shweta : Sonam = 200 : 180 : 153.\nWhen Saloni runs 1000 m, Sonam runs 153 × 5 = 765 m.\nSaloni beats Sonam by 1000 − 765 = 235 m.",
    "exam": "GD Con - 10 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 324,
    "question": "In a 4 km race, A, B, and C, each running at uniform speed, secured first, second, and third position, respectively. If A beats B by 1 km and B beats C by 1 km, then by how many meters does A beat C in the same race?",
    "options": [
      "1750 m",
      "1700 m",
      "1775 m",
      "1725 m"
    ],
    "correct": 0,
    "answer": "1750 m",
    "solution": "Race = 4 km. A beats B by 1 km, so A : B = 4 : 3.\nB beats C by 1 km, so B : C = 4 : 3.\nA : B : C = 16 : 12 : 9.\nWhen A runs 4000 m, C runs 4000 × 9/16 = 2250 m.\nA beats C by 4000 − 2250 = 1750 m.",
    "exam": "GD Con - 13 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 325,
    "question": "Arvind runs 5/4 times as fast as Bhanu. In a race, if Arvind gives a lead of 60m to Bhanu, find the distance from the starting point where both of them will meet.",
    "options": [
      "320 m",
      "340 m",
      "360 m",
      "300 m"
    ],
    "correct": 3,
    "answer": "300 m",
    "solution": "Arvind's speed is 5/4 of Bhanu's, so Arvind runs 5 m while Bhanu runs 4 m.\nArvind gains 1 m for every 5 m he runs.\nTo make up the 60 m lead he must gain 60 m.\nArvind's distance = 60 × 5 = 300 m from the start.",
    "exam": "GD Con - 12 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 326,
    "question": "In a 500 m race, P runs at 2 kmph. P gives Q a head start of 20 m and still beats him by 60 seconds. Find the speed of Q.",
    "options": [
      "1.6 kmph",
      "1.8 kmph",
      "1.9 kmph",
      "1.5 kmph"
    ],
    "correct": 1,
    "answer": "1.8 kmph",
    "solution": "Race = 500 m; P's speed = 2 km/h = 2 × 5/18 = 5/9 m/s.\nP's time = 500 ÷ (5/9) = 900 s.\nQ has a 20 m start, so Q runs 480 m, and takes 60 s longer: 960 s.\nQ's speed = 480/960 = 1/2 m/s.\nIn km/h: 1/2 × 18/5 = 1.8 km/h.",
    "exam": "GD Con - 16 jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 327,
    "question": "In a circular race of 2,700 m, P and Q start from point A in opposite directions at speeds of 23 km/h and 49 km/h, respectively. What is the time taken by them to meet for the first time?",
    "options": [
      "135 sec",
      "130sec",
      "140sec",
      "145 sec"
    ],
    "correct": 0,
    "answer": "135 sec",
    "solution": "Opposite directions: relative speed = 23 + 49 = 72 km/h.\n72 km/h = 72 × 5/18 = 20 m/s.\nTrack = 2700 m.\nTime to meet = 2700/20 = 135 s.",
    "exam": "GD Con - 16 Jan 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 328,
    "question": "In a race around a circular track, an athlete runs at 10 m/sec in the first round, at 20 m/sec in the second round, and at 30 m/sec in the third round. Find his average speed (in m/sec) for the race. (correct to 2 decimal places)",
    "options": [
      "15.15",
      "16.67",
      "16.36",
      "15.56"
    ],
    "correct": 2,
    "answer": "16.36",
    "solution": "Let each lap be x m, run at 10, 20 and 30 m/s.\nTimes: x/10 + x/20 + x/30 = 11x/60.\nAverage speed = 3x ÷ (11x/60) = 180/11.\n= 16.36 m/s.",
    "exam": "GD Con - 17 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 329,
    "question": "Three runners Aman, Ramesh, and Naresh run a race, with Aman finishing 48 metres ahead of Ramesh and 68 metres ahead of Naresh. In another race of the same length, Ramesh finishes 25 metres ahead of Naresh. Each runner travels the entire distance at a constant speed. Find the length of the race.",
    "options": [
      "240 metres",
      "242 metres",
      "244 metres",
      "248 metres"
    ],
    "correct": 0,
    "answer": "240 metres",
    "solution": "Let race length = x m. When Aman finishes, Ramesh has run x − 48 and Naresh x − 68.\nSo Ramesh : Naresh = (x − 48)/(x − 68).\nRamesh beats Naresh by 25 m, so Ramesh : Naresh = x/(x − 25).\n(x − 48)(x − 25) = x(x − 68).\nx² − 73x + 1200 = x² − 68x, so 5x = 1200.\nx = 240 m.",
    "exam": "GD Con - 17 Jan 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 330,
    "question": "In a circular race of 625 m, A and B start from the same point, at the same time, and speeds of 90 km/h and 72 km/h, respectively. After how much time will they meet again for the first time on the track if they are running in the same direction?",
    "options": [
      "In 115 seconds",
      "In 122 seconds",
      "In 125 seconds",
      "In 120 seconds"
    ],
    "correct": 2,
    "answer": "In 125 seconds",
    "solution": "Same direction: relative speed = 90 − 72 = 18 km/h.\n18 km/h = 18 × 5/18 = 5 m/s.\nTrack = 625 m.\nTime to meet = 625/5 = 125 s.",
    "exam": "GD Con - 23 Jan 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 331,
    "question": "A can run 1 km in 4 min, and B can cover the same distance in 4 min 10 sec. By what distance can A beat B in a 1 km race?",
    "options": [
      "45 m",
      "40 m",
      "35 m",
      "30m"
    ],
    "correct": 1,
    "answer": "40 m",
    "solution": "A runs 1000 m in 4 min = 240 s.\nB runs 1000 m in 4 min 10 s = 250 s, so B's speed = 1000/250 = 4 m/s.\nWhen A finishes, B still needs 250 − 240 = 10 s.\nA beats B by 4 × 10 = 40 m.",
    "exam": "GD Con - 24 Jan 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 332,
    "question": "In a circular race of 1200 m, A and B start from the same point, at the same time with speeds of 27 km/h and 45 km/h, respectively. After how much time will they meet again for the first time on the track when they running in the same direction?",
    "options": [
      "220 sec",
      "180 sec",
      "200 sec",
      "240 sec"
    ],
    "correct": 3,
    "answer": "240 sec",
    "solution": "Track = 1200 m; same direction.\nRelative speed = 45 − 27 = 18 km/h = 5 m/s.\nFirst meeting = 1200/5 = 240 s.",
    "exam": "GD Con - 23 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 333,
    "question": "A's speed is 30% more than that of B. If A and B run a race on a 117 m length, what part of the length of the race should A give B a head start so that the race ends in a dead heat?",
    "options": [
      "90 m",
      "117 m",
      "27 m",
      "36 m"
    ],
    "correct": 2,
    "answer": "27 m",
    "solution": "Race = 117 m. Let B's speed = x, so A's speed = 1.3x = 13x/10.\nWith a head start d, B runs 117 − d in the same time A runs 117.\n117 ÷ (13x/10) = (117 − d)/x.\n90 = 117 − d.\nd = 27 m.",
    "exam": "GD Con - 1 Feb 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 334,
    "question": "In a circular race of 500 m in length, A and B start with speeds of 4 m/sec and 5 m/sec, respectively, simultaneously from the same point. After how much time will they meet for the first time at the starting point while running in the same direction?",
    "options": [
      "450 sec",
      "500 sec",
      "400 sec",
      "550 sec"
    ],
    "correct": 1,
    "answer": "500 sec",
    "solution": "Track = 500 m; speeds 4 m/s and 5 m/s, same direction.\nLap times: 500/4 = 125 s and 500/5 = 100 s.\nFirst time both are at the start together = LCM(125, 100) = 500 s.\n(Also track ÷ relative speed = 500/1 = 500 s.)",
    "exam": "GD Con - 6 Feb 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 335,
    "question": "A, B and C runs at speeds 5 m/s, 3 m/s and 8 m/s, respectively. They start the race at the same time from the same point. After some time, it was found that the distance between A and C is 6m. Determine the distance between A and B.",
    "options": [
      "3 m",
      "2m",
      "5 m",
      "4 m"
    ],
    "correct": 3,
    "answer": "4 m",
    "solution": "All three run in the same direction from the same point.\nC gains on A at 8 − 5 = 3 m/s, so they are 6 m apart after 6/3 = 2 s.\nA gains on B at 5 − 3 = 2 m/s.\nIn 2 s, the gap between A and B = 2 × 2 = 4 m.",
    "exam": "GD Con - 7 Feb 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 337,
    "question": "In a circular race of 5000 m, starting from the same point, the speeds of two contestants A and B are 36 km/h and 54 km/h, respectively. What is the difference between the time taken (in seconds) to meet for the first time when they are running in opposite directions and when they are running in the same direction?",
    "options": [
      "1000",
      "800",
      "600",
      "200"
    ],
    "correct": 1,
    "answer": "800",
    "solution": "Track = 5000 m; speeds 36 and 54 km/h.\nOpposite: 36 + 54 = 90 km/h = 25 m/s; first meeting = 5000/25 = 200 s.\nSame direction: 54 − 36 = 18 km/h = 5 m/s; first meeting = 5000/5 = 1000 s.\nDifference = 1000 − 200 = 800 s.",
    "exam": "GD Con - 27 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 338,
    "question": "In a circular race of 625 m, X and Y start from the same point, at the same time, and speeds of 36 km/h and 54 km/h, respectively. When will they meet again for the first time on the track if they are running in opposite directions?",
    "options": [
      "In 15 seconds",
      "In 20seconds",
      "In 25seconds",
      "In 10 seconds"
    ],
    "correct": 2,
    "answer": "In 25seconds",
    "solution": "Track = 625 m; X at 36 km/h, Y at 54 km/h, opposite directions.\nRelative speed = 90 km/h = 25 m/s.\nFirst meeting = 625/25 = 25 s.",
    "exam": "GD Con - 2 Feb 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 339,
    "question": "In a race of 1000 m, John beats Khan by 120 m. If the speed of John is 40 km/h, then the speed of Khan is:",
    "options": [
      "28.5 km/h",
      "38.7 km/h",
      "27 km/h",
      "35.2 km/h"
    ],
    "correct": 3,
    "answer": "35.2 km/h",
    "solution": "In 1000 m, John beats Khan by 120 m, so Khan runs 880 m while John runs 1000 m.\nSpeeds are in the ratio of distances: Khan : John = 880 : 1000.\nKhan's speed = 40 × 880/1000.\n= 35.2 km/h.",
    "exam": "GD Con - 2 Feb 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 340,
    "question": "In a 400-metre race, A runs at a speed of 16 m/sec. If A gives B a start of 15 meters and still beats him by 10 sec, then what is the speed of B?",
    "options": [
      "11 m/sec",
      "10 m/sec",
      "13 m/sec",
      "9 m/sec"
    ],
    "correct": 0,
    "answer": "11 m/sec",
    "solution": "Race = 400 m; A at 16 m/s takes 400/16 = 25 s.\nB starts 15 m ahead, so B runs 385 m.\nB finishes 10 s after A: 35 s.\nB's speed = 385/35 = 11 m/s.",
    "exam": "CGL - 02 Dec 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 341,
    "question": "In a 100-m race, A beats B by 20 m and B beats C by 20 m. By how much distance does A beat C?",
    "options": [
      "64 m",
      "24 m",
      "25 m",
      "36 m"
    ],
    "correct": 3,
    "answer": "36 m",
    "solution": "A : B = 100 : 80 = 10 : 8.\nB : C = 100 : 80 = 10 : 8.\nA : B : C = 100 : 80 : 64.\nIn a 100 m race, A beats C by 100 − 64 = 36 m.",
    "exam": "CGL - 02 Dec 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 342,
    "question": "In a 1200 m race, bike A beats bike B by 100 m. Bike B beats bike C by 100 m in a 600 m race. If bike A beats bike C by 30 sec in a 720 m race, then what is the speed of bike C?",
    "options": [
      "17/3 m/sec",
      "26/9 m/sec",
      "17/9 m/sec",
      "26/3 m/sec"
    ],
    "correct": 0,
    "answer": "17/3 m/sec",
    "solution": "1200 m race, A beats B by 100 m: A : B = 1200 : 1100 = 12 : 11.\n600 m race, B beats C by 100 m: B : C = 600 : 500 = 6 : 5.\nSpeeds A : B : C = 72 : 66 : 55, so times A : C = 55 : 72.\nA beats C by 30 s: 72 − 55 = 17 parts = 30 s.\nC's time for 720 m = 72 × 30/17 = 2160/17 s.\nC's speed = 720 ÷ (2160/17) = 17/3 m/s.",
    "exam": "CGL - 03 Dec 2022 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 343,
    "question": "In a race, there are 4 members in a team. Each member has to cover 5 km one after another. If the total time taken is 30 minutes, then what would have been the average speed?",
    "options": [
      "50 km/hr",
      "40 km/hr",
      "50 m/sec",
      "40 m/sec"
    ],
    "correct": 1,
    "answer": "40 km/hr",
    "solution": "Total distance = 4 × 5 = 20 km.\nTotal time = 30 min = 1/2 h.\nAverage speed = 20 ÷ (1/2) = 40 km/h.",
    "exam": "CGL - 06 Dec 2022 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 344,
    "question": "In a linear race of 1000 m, A beats B by 50 m or 5 seconds. What is the difference between the speeds (in m/s) of A and B?",
    "options": [
      "1 10/19",
      "10/19",
      "9/19",
      "9/10"
    ],
    "correct": 1,
    "answer": "10/19",
    "solution": "B covers 50 m in 5 s, so B's speed = 10 m/s.\nB's time for 1000 m = 100 s.\nA takes 5 s less: 95 s, so A's speed = 1000/95 = 200/19 m/s.\nDifference = 200/19 − 10 = 10/19 m/s.",
    "exam": "CGL - 06 Dec 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 345,
    "question": "Geeta runs 5/2 times as fast as Babita. In a race, if Geeta gives a lead of 40 m to Babita, find the distance from the starting point where both of them will meet (correct up to two decimal places).",
    "options": [
      "66.67 m",
      "65 m",
      "65.33 m",
      "66 m"
    ],
    "correct": 0,
    "answer": "66.67 m",
    "solution": "Let Babita's speed = x, so Geeta's = 5x/2; Babita has a 40 m lead.\nIf Babita runs D m, Geeta runs D + 40 m in the same time.\n(D + 40) ÷ (5x/2) = D/x, so 2(D + 40) = 5D.\n3D = 80, D = 80/3.\nMeeting point from start = D + 40 = 200/3 ≈ 66.67 m.",
    "exam": "CGL - 10 Nov 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 346,
    "question": "A gives B a head-start of 10 seconds in a 1500 m race and both finish the race at the same time. What is the time taken by A (in minutes) to finish the race if speed of B is 6m/s?",
    "options": [
      "3",
      "4",
      "8",
      "5"
    ],
    "correct": 1,
    "answer": "4",
    "solution": "B's speed = 6 m/s; B's time for 1500 m = 1500/6 = 250 s.\nB starts 10 s earlier and they finish together.\nA's time = 250 − 10 = 240 s.\n240 s = 4 minutes.",
    "exam": "CPO - 11 Nov 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 347,
    "question": "How much percentage should a racer increase speed to reduce the time by 20% to cover a fixed distance?",
    "options": [
      "25%",
      "30%",
      "40%",
      "35%"
    ],
    "correct": 0,
    "answer": "25%",
    "solution": "Time cut by 20%: new time : old time = 4 : 5.\nFor a fixed distance, speed is inversely proportional to time: old : new speed = 4 : 5.\nIncrease = (5 − 4)/4 × 100 = 25%.",
    "exam": "CPO - 10 Nov 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 348,
    "question": "A and B run a 12 km race on a circular track of length 1200 m. They complete one around in 300 seconds and 400 seconds, respectively. After how much time from the start will the faster person meet the slower person for the last time?",
    "options": [
      "2400 seconds",
      "8400 seconds",
      "9600 seconds",
      "10800 seconds"
    ],
    "correct": 0,
    "answer": "2400 seconds",
    "solution": "Race = 12 km on a 1200 m track = 10 rounds.\nSpeeds: A = 1200/300 = 4 m/s, B = 1200/400 = 3 m/s.\nA gains 1 m/s, so A meets (laps) B every 1200/1 = 1200 s.\nA finishes at 10 × 300 = 3000 s.\nMeetings at 1200 s and 2400 s; 3600 s is after A finishes.\nLast meeting = 2400 seconds.",
    "exam": "CPO - 10 Nov 2022 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 349,
    "question": "In a race of 1200 m, Ram can beat Shyam by 200 m or by 20 sec. What must be the speed of Ram?",
    "options": [
      "14 m/sec",
      "12 m/sec",
      "10 m/sec",
      "16 m/sec"
    ],
    "correct": 1,
    "answer": "12 m/sec",
    "solution": "Shyam's speed = 200/20 = 10 m/s.\nShyam's time for 1200 m = 1200/10 = 120 s.\nRam takes 20 s less: 100 s.\nRam's speed = 1200/100 = 12 m/s.",
    "exam": "CPO - 11 Nov 2022 - Shift 1",
    "difficulty": "Medium"
  }
];

export const easyMcqQuestions = [];

export const mcqQuestions = [];
