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
  },
  {
    "id": 350,
    "question": "A bus travels 1/3 of the distance initially at a speed of 40 km/h, the next 1/3 of the distance at 50 km/h, and the final 1/3 of the distance at 60 km/h. Find the average speed of the bus for the entire journey. (Rounded off to two decimal places)",
    "options": [
      "48.65 km/h",
      "54.13 km/h",
      "51.43 km/h",
      "46.85 km/h"
    ],
    "correct": 0,
    "answer": "48.65 km/h",
    "solution": "Equal distances: average = 3 ÷ (1/40 + 1/50 + 1/60)\n1/40 + 1/50 + 1/60 = (15 + 12 + 10)/600 = 37/600\nAverage = 1800/37 ≈ 48.65 km/h",
    "exam": "CGL - 10 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 351,
    "question": "In a circular race of 750 m, X and Y start from the same point and at the same time with speeds of 9 km/h and 13.5 km/h, respectively. If they are running in the same direction then, when will they meet again for the first time on the track?",
    "options": [
      "500 seconds",
      "600 seconds",
      "900 seconds",
      "750 seconds"
    ],
    "correct": 1,
    "answer": "600 seconds",
    "solution": "Relative speed = 13.5 − 9 = 4.5 km/h = 1.25 m/s\nTime to gain one lap = 750 ÷ 1.25 = 600 s",
    "exam": "CGL - 10 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 352,
    "question": "A policeman noticed a thief at a distance of 500 metres. The policeman started running and the thief also started running at the same time. The thief is running at a speed of 15 km/h. It took 15 minutes for the policeman to catch the thief. Find the speed of the policeman (in km/h).",
    "options": [
      "10",
      "17",
      "11",
      "12"
    ],
    "correct": 1,
    "answer": "17",
    "solution": "Gap 0.5 km closed in 1/4 h\nRelative speed = 0.5 ÷ 0.25 = 2 km/h\nPoliceman's speed = 15 + 2 = 17 km/h",
    "exam": "CGL - 10 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 353,
    "question": "Places A and B are 20 km apart on the highway. A car starts from A and another from B at the same time. If the cars travel in the same direction at different speeds, they meet in one hour. If they travelled towards each other, they met in 12 minutes. What are the speeds (in km/h) of two cars?",
    "options": [
      "51, 49",
      "60, 40",
      "55, 45",
      "52, 48"
    ],
    "correct": 1,
    "answer": "60, 40",
    "solution": "Same direction: a − b = 20 ÷ 1 = 20\nTowards each other: a + b = 20 ÷ (12/60) = 100\na = 60, b = 40 km/h",
    "exam": "CGL - 10 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 354,
    "question": "The speed of a boat in still water is 18 km/h and the speed of the stream is 3 km/h. How much time (in hours) will it take to cover a distance of 105 km in downstream and in coming back?",
    "options": [
      "12",
      "10",
      "9",
      "15"
    ],
    "correct": 0,
    "answer": "12",
    "solution": "Downstream = 21 km/h, upstream = 15 km/h\nTime = 105/21 + 105/15 = 5 + 7 = 12 hours",
    "exam": "CGL - 10 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 355,
    "question": "Atul gives Vishu a head-start of 20 seconds in a 900 m race and beats him by 135 m. While running the same race again Atul gives a start of 189 m and beats him by 8 seconds. In how much time can Vishu complete the full race of 900 m?",
    "options": [
      "2 minutes 50 seconds",
      "3 minutes 20 seconds",
      "3 minutes 10 seconds",
      "3 minutes 30 seconds"
    ],
    "correct": 1,
    "answer": "3 minutes 20 seconds",
    "solution": "Let Atul take t s for 900 m and Vishu run v m/s\nRace 1: Vishu runs 765 m in t + 20 s\nRace 2: Vishu runs 711 m in t + 8 s\n765/(t + 20) = 711/(t + 8) gives t = 150, v = 765/170 = 4.5 m/s\nVishu's time = 900 ÷ 4.5 = 200 s = 3 min 20 s",
    "exam": "CGL - 11 Sep 2024 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 356,
    "question": "A thief is noticed by a policeman from a distance of 200 m. The thief starts running and the policeman chases him. The thief and the policeman run at the rate of 10 km/h and 11 km/h, respectively. What is the distance (in metres) between them after 9 minutes?",
    "options": [
      "50",
      "40",
      "60",
      "30"
    ],
    "correct": 0,
    "answer": "50",
    "solution": "Relative speed = 1 km/h = 1000 m per 60 min\nIn 9 minutes the gap closes by 150 m\nRemaining gap = 200 − 150 = 50 m",
    "exam": "CGL - 11 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 357,
    "question": "A boat can go 54 km upstream in 6 hours. If the speed of the stream is 4.8 km/h, then how much time (in hours) will the boat take to cover a distance of 279 km downstream?",
    "options": [
      "18",
      "15",
      "16",
      "20"
    ],
    "correct": 1,
    "answer": "15",
    "solution": "Upstream speed = 54 ÷ 6 = 9 km/h\nBoat speed = 9 + 4.8 = 13.8 km/h\nDownstream speed = 13.8 + 4.8 = 18.6 km/h\nTime = 279 ÷ 18.6 = 15 hours",
    "exam": "CGL - 11 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 358,
    "question": "M and N walk along a circular track. They start at 5:00 a.m. from the same point in the opposite directions. M and N walk at a speed of 5 rounds per hour and 2 rounds per hour, respectively. How many times will they cross each other before 6.30 a.m. on the same day?",
    "options": [
      "3",
      "7",
      "10",
      "5"
    ],
    "correct": 2,
    "answer": "10",
    "solution": "Opposite directions: relative speed = 5 + 2 = 7 rounds/hour\nThey cross once per relative round\nIn 1.5 hours: 7 × 1.5 = 10.5, so they cross 10 times",
    "exam": "CGL - 12 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 359,
    "question": "A thief pursued by a policeman was 150 m ahead at the start. If the ratio of the speed of the policeman to that of the thief was 5 : 4, then how far (distance in metres) could the thief go before he is caught by the policeman?",
    "options": [
      "200",
      "600",
      "400",
      "350"
    ],
    "correct": 1,
    "answer": "600",
    "solution": "For every 4 m the thief runs, the policeman gains 1 m\nTo gain 150 m, the thief runs 4 × 150 = 600 m",
    "exam": "CGL - 12 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 360,
    "question": "A boatman goes 2 km against the current of the stream in 1 hour and goes 1 km along with the current in 10 minutes. How long will it take to go 6 km in stationary water?",
    "options": [
      "1 hr 30 min",
      "1 hr 15 min",
      "2 hr 30 min",
      "1 hr 45 min"
    ],
    "correct": 0,
    "answer": "1 hr 30 min",
    "solution": "Upstream = 2 km/h, downstream = 1 km in 1/6 h = 6 km/h\nStill-water speed = (2 + 6) ÷ 2 = 4 km/h\nTime = 6 ÷ 4 = 1.5 h = 1 hr 30 min",
    "exam": "CGL - 12 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 361,
    "question": "A boat can travel 78 km upstream and back in a total of 32 hours. It can travel 15 km upstream and 52 km downstream in a total of 9 hours. How much distance will the boat cover in 12 hours in still water?",
    "options": [
      "92 km",
      "104 km",
      "96 km",
      "100 km"
    ],
    "correct": 2,
    "answer": "96 km",
    "solution": "Let a = 1/upstream speed, b = 1/downstream speed\n78a + 78b = 32 and 15a + 52b = 9\nSolving: a = 1/3, b = 1/13, so speeds are 3 and 13 km/h\nStill water = (3 + 13)/2 = 8 km/h; in 12 h = 96 km",
    "exam": "CGL - 13 Sep 2024 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 362,
    "question": "P and Q start running in opposite directions on a circular track from the same point. If their speeds are 10 m/s and 8 m/s, respectively, then after what time will they meet if the length of the track is 1620 m?",
    "options": [
      "110 seconds",
      "70 seconds",
      "120 seconds",
      "90 seconds"
    ],
    "correct": 3,
    "answer": "90 seconds",
    "solution": "Opposite directions, so relative speed = 10 + 8 = 18 m/s\nTime to meet = 1620 ÷ 18 = 90 seconds",
    "exam": "CGL - 13 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 363,
    "question": "A boatman rows to a place 30 km distant and back in 14 hours. He finds that he can row 10 km with the stream in the same time as 4 km against the stream. Find the speed (in km/h) of the stream.",
    "options": [
      "4/9",
      "9/2",
      "2/9",
      "9/4"
    ],
    "correct": 3,
    "answer": "9/4",
    "solution": "Downstream : upstream speed = 10 : 4 = 5 : 2; let them be 5k and 2k\n30/5k + 30/2k = 14, so 21/k = 14 and k = 1.5\nDownstream = 7.5, upstream = 3 km/h\nStream = (7.5 − 3)/2 = 9/4 km/h",
    "exam": "CGL - 13 Sep 2024 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 364,
    "question": "Akshara and Siddharth travel from point P to Q, a distance of 72 km at a rate of 8 km/h and 10 km/h, respectively. Siddharth reaches Q first and returns immediately and meets Akshara at R. Find the distance from P to R.",
    "options": [
      "65 km",
      "64 km",
      "63 km",
      "66 km"
    ],
    "correct": 1,
    "answer": "64 km",
    "solution": "When they meet, together they have covered 2 × 72 = 144 km\nTime = 144 ÷ (8 + 10) = 8 hours\nPR = Akshara's distance = 8 × 8 = 64 km",
    "exam": "CGL - 17 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 365,
    "question": "A motorboat takes 18 hours to go downstream, and it takes 36 hours to return the same distance. Find the ratio of the speed of the boat in still water to the speed of the stream.",
    "options": [
      "3 : 2",
      "3 : 1",
      "2 : 1",
      "2 : 3"
    ],
    "correct": 1,
    "answer": "3 : 1",
    "solution": "Same distance, so downstream speed = 2 × upstream speed\nb + s = 2(b − s), so b = 3s\nb : s = 3 : 1",
    "exam": "CGL - 17 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 366,
    "question": "Arvind and Chetan started running simultaneously from the same point in the same direction on a circular track of length 210 m. If Arvind takes 180 seconds to complete one round, and Chetan takes 420 seconds to complete one round, after how much time will they meet for the first time at the starting point on the track?",
    "options": [
      "28 minutes",
      "15 minutes",
      "10 minutes",
      "21 minutes"
    ],
    "correct": 3,
    "answer": "21 minutes",
    "solution": "They meet at the start after LCM of their round times\nLCM(180, 420) = 1260 seconds\n= 21 minutes",
    "exam": "CGL - 17 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 367,
    "question": "A motorboat travelling at some speed can cover 24 km upstream and 40 km downstream in 17 hours. At the same speed it can travel 32 km downstream and 12 km upstream in 10 hours. The speed of the stream is:",
    "options": [
      "5 km/h",
      "2 km/h",
      "3 km/h",
      "4 km/h"
    ],
    "correct": 2,
    "answer": "3 km/h",
    "solution": "Let upstream speed u, downstream speed d\n24/u + 40/d = 17 and 12/u + 32/d = 10\nDoubling the second: 24/u + 64/d = 20, so 24/d = 3, d = 8\n12/u = 10 − 4 = 6, so u = 2\nStream = (8 − 2)/2 = 3 km/h",
    "exam": "CGL - 18 Sep 2024 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 368,
    "question": "In a circular race of 4800 m, A and B start from the same point and at the same time with speeds of 36 km/h and 54 km/h. When will they meet again for the first time on the track if they are running in the opposite direction?",
    "options": [
      "200 second",
      "205 second",
      "192 second",
      "178 second"
    ],
    "correct": 2,
    "answer": "192 second",
    "solution": "Speeds: 36 km/h = 10 m/s, 54 km/h = 15 m/s\nOpposite directions: relative speed = 25 m/s\nTime = 4800 ÷ 25 = 192 seconds",
    "exam": "CGL - 18 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 369,
    "question": "A man can row a distance of 6 km in 1 hour in still water. He can row the same distance in 45 minutes with the current. Find the total time taken by him to row a distance of 16 km with the current and to return to the starting point.",
    "options": [
      "4 hours",
      "4 hours and 40 minutes",
      "6 hours and 40 minutes",
      "6 hours"
    ],
    "correct": 3,
    "answer": "6 hours",
    "solution": "Still water speed = 6 km/h; downstream = 6 ÷ 0.75 = 8 km/h\nStream = 2 km/h, so upstream = 4 km/h\nTime = 16/8 + 16/4 = 2 + 4 = 6 hours",
    "exam": "CGL - 18 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 370,
    "question": "Two trains of lengths 150 m and 250 m run on parallel lines. When they run in the same direction, they take 20 seconds to cross each other and, when they run in the opposite direction, they take 5 seconds to cross each other. What is the speed of the two trains?",
    "options": [
      "150 km/h and 105 km/h",
      "180 km/h and 108 km/h",
      "150 km/h and 250 km/h",
      "160 km/h and 106 km/h"
    ],
    "correct": 1,
    "answer": "180 km/h and 108 km/h",
    "solution": "Total length = 400 m\nSame direction: a − b = 400/20 = 20 m/s; opposite: a + b = 400/5 = 80 m/s\na = 50 m/s = 180 km/h, b = 30 m/s = 108 km/h",
    "exam": "CGL - 19 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 371,
    "question": "A thief is spotted by a policeman from a distance of 200 metres. When the policeman starts the chase, the thief also starts running. If the speed of the thief is 9 km/h and that of the policeman 10 km/h, how far will the thief have to run before he is overtaken?",
    "options": [
      "1.8 km",
      "1.4 km",
      "1.6 km",
      "1.2 km"
    ],
    "correct": 0,
    "answer": "1.8 km",
    "solution": "Relative speed = 1 km/h; gap = 0.2 km\nTime to catch = 0.2 h\nThief runs 9 × 0.2 = 1.8 km",
    "exam": "CGL - 19 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 372,
    "question": "A thief is spotted by a policeman from a distance of 195 metres. When the policeman starts the chase, the thief also starts running. If the speed of the thief is 22 km/h and that of the policeman is 27 km/h, then how far would the thief have run (in m) before he is overtaken?",
    "options": [
      "858",
      "958",
      "951",
      "825"
    ],
    "correct": 0,
    "answer": "858",
    "solution": "Relative speed = 27 − 22 = 5 km/h\nTime to close 195 m = 0.195/5 = 0.039 h\nThief's distance = 22 × 0.039 = 0.858 km = 858 m",
    "exam": "CGL - 19 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 373,
    "question": "A thief is noticed by a policeman from a distance of 92 m. The thief starts running and the policeman chases him. The thief and the policeman run at the speed of 90 km/h and 104.4 km/h, respectively. In how much time will the policeman catch the thief?",
    "options": [
      "21 seconds",
      "26 seconds",
      "22 seconds",
      "23 seconds"
    ],
    "correct": 3,
    "answer": "23 seconds",
    "solution": "Relative speed = 104.4 − 90 = 14.4 km/h = 14.4 × 5/18 = 4 m/s\nTime = 92 ÷ 4 = 23 seconds",
    "exam": "CGL - 23 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 374,
    "question": "A motorboat, whose speed is 15 km/h in still water goes 50 km downstream and comes back in a total of 7 hours 30 minutes. The speed of the stream (in km/h) is:",
    "options": [
      "5",
      "11",
      "9",
      "7"
    ],
    "correct": 0,
    "answer": "5",
    "solution": "50/(15 + s) + 50/(15 − s) = 7.5\n50 × 30/(225 − s²) = 7.5 → 225 − s² = 200\ns² = 25 → s = 5 km/h",
    "exam": "CGL - 23 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 375,
    "question": "A boat covers a distance of 55 km downstream in 5 hours while it takes 11 hours to cover the same distance upstream. What is the speed of the boat?",
    "options": [
      "8 km/h",
      "11 km/h",
      "7 km/h",
      "9 km/h"
    ],
    "correct": 0,
    "answer": "8 km/h",
    "solution": "Downstream speed = 55 ÷ 5 = 11 km/h\nUpstream speed = 55 ÷ 11 = 5 km/h\nBoat speed = (11 + 5)/2 = 8 km/h",
    "exam": "CGL - 23 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 376,
    "question": "A thief is spotted by a policeman from a distance of 100 m. The thief starts running and the policeman chases him. If the speed of thief and policeman are 21 km/h and 23 km/h, respectively, then how far will the thief have to run before he is overtaken?",
    "options": [
      "1090 m",
      "1050 m",
      "1080 m",
      "1020 m"
    ],
    "correct": 1,
    "answer": "1050 m",
    "solution": "Relative speed = 2 km/h\nTime to close 0.1 km = 0.05 h\nThief's distance = 21 × 0.05 = 1.05 km = 1050 m",
    "exam": "CGL - 24 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 377,
    "question": "Two goods trains 132 m and 108 m in length are running towards each other on parallel tracks. The first train is running at a speed of 32 km/h and the second at a speed of 40 km/h. How much time will they take to cross each other after meeting?",
    "options": [
      "12 s",
      "15 s",
      "10 s",
      "13 s"
    ],
    "correct": 0,
    "answer": "12 s",
    "solution": "Opposite directions: relative speed = 32 + 40 = 72 km/h = 20 m/s\nTotal length = 132 + 108 = 240 m\nTime = 240 ÷ 20 = 12 s",
    "exam": "CGL - 24 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 378,
    "question": "A policeman is chasing a thief at a speed of 82 km/h. The thief is 1300 m away and is running at a speed of 64 km/h. In how much time will the policeman catch the thief if both are riding on bikes?",
    "options": [
      "300 sec",
      "350 sec",
      "260 sec",
      "250 sec"
    ],
    "correct": 2,
    "answer": "260 sec",
    "solution": "Relative speed = 82 − 64 = 18 km/h = 5 m/s\nTime = 1300 ÷ 5 = 260 s",
    "exam": "CGL - 24 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 379,
    "question": "Suppose P starts walking at a speed of 8 km/h. After 8 hours B started travelling on a bicycle at a speed of 24 km/h. The distance from the starting point at which B can catch P is:",
    "options": [
      "88 km",
      "96 km",
      "72 km",
      "64 km"
    ],
    "correct": 1,
    "answer": "96 km",
    "solution": "Head start = 8 × 8 = 64 km\nRelative speed = 24 − 8 = 16 km/h → time = 4 h\nDistance = 24 × 4 = 96 km",
    "exam": "CGL - 25 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 380,
    "question": "A policeman noticed a thief at some distance. The policeman started running to catch the thief and the thief also started running at the same time. The speed of both policeman and the thief was 12 km per hour and 10 km per hour, respectively. It took 30 minutes for the policeman to catch the thief. Find the initial distance (in metres) between them.",
    "options": [
      "1000",
      "600",
      "100",
      "500"
    ],
    "correct": 0,
    "answer": "1000",
    "solution": "Relative speed = 12 − 10 = 2 km/h\nDistance = 2 × 1/2 = 1 km = 1000 m",
    "exam": "CGL - 25 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 381,
    "question": "Seema walks around a circular field at the rate of 3 rounds per hour, while Priya runs around it at the rate of 8 rounds per hour. They start in the same direction from the same point at 11:54 p.m. They shall first cross each other at:",
    "options": [
      "12:06 a.m.",
      "12:06 p.m.",
      "12:00 a.m.",
      "11:59 p.m."
    ],
    "correct": 0,
    "answer": "12:06 a.m.",
    "solution": "Relative speed = 8 − 3 = 5 rounds per hour\nPriya gains one round in 1/5 h = 12 min\n11:54 p.m. + 12 min = 12:06 a.m.",
    "exam": "CGL - 25 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 382,
    "question": "Two athletes are participating in a race on a circular track of 220 m. Ravi runs at the speed of 22 m/s, while Kapil runs at the speed of 11 m/s. They start from the same point, at the same time and in the same direction. After how many seconds will they meet for the first time?",
    "options": [
      "15 seconds",
      "20 seconds",
      "16 seconds",
      "24 seconds"
    ],
    "correct": 1,
    "answer": "20 seconds",
    "solution": "Same direction, so relative speed = 22 − 11 = 11 m/s\nRavi must gain one full lap of 220 m\nTime = 220 ÷ 11 = 20 seconds",
    "exam": "CGL - 26 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 383,
    "question": "A thief takes off on his bike at a certain speed, after seeing a police car at a distance of 250 m. The police car starts chasing the thief and catches him. If the thief runs 1.5 km before being caught and the speed of the police car is 70 km/h, then what is the speed of thief's bike (in km/h)?",
    "options": [
      "65",
      "50",
      "55",
      "60"
    ],
    "correct": 3,
    "answer": "60",
    "solution": "In the same time the police car covers 1.5 + 0.25 = 1.75 km\nSpeeds are in the ratio of distances: thief/police = 1.5/1.75\nThief's speed = 70 × 1.5 ÷ 1.75 = 60 km/h",
    "exam": "CGL - 26 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 384,
    "question": "In a circular race of 1600 m in length, Bhaskar and Vinay start with speeds of 27 km/h and 45 km/h starting at the same time from the same point. When will they meet for the first time on the track when running in the opposite directions and the same direction, respectively?",
    "options": [
      "1 minute 40 seconds and 5 minutes 20 seconds",
      "1 minute 20 seconds and 5 minutes 20 seconds",
      "2 minutes 40 seconds and 5 minutes 40 seconds",
      "2 minutes 20 seconds and 4 minutes 20 seconds"
    ],
    "correct": 1,
    "answer": "1 minute 20 seconds and 5 minutes 20 seconds",
    "solution": "27 km/h = 7.5 m/s, 45 km/h = 12.5 m/s\nOpposite: 1600 ÷ 20 = 80 s = 1 min 20 s\nSame direction: 1600 ÷ 5 = 320 s = 5 min 20 s",
    "exam": "CGL - 26 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 385,
    "question": "In a circular race of 840 m, A and B start running in the same direction at the same time from the same point at the speeds of 6 m/s and 12 m/s, respectively. After how much time will they meet next?",
    "options": [
      "140 s",
      "40 s",
      "70 s",
      "20 s"
    ],
    "correct": 0,
    "answer": "140 s",
    "solution": "Same direction: relative speed = 12 − 6 = 6 m/s\nB must gain one full lap of 840 m\nTime = 840 ÷ 6 = 140 s",
    "exam": "CGL - 9 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 386,
    "question": "Varun and Sandeep started for a car race from the same point, in the same direction and at the same time on a circular track of length 1635 m with the speeds of 90 km/h and 108 km/h, respectively. After how much time (in s) will they meet again for the first time?",
    "options": [
      "327",
      "325",
      "324",
      "326"
    ],
    "correct": 0,
    "answer": "327",
    "solution": "Relative speed = 108 − 90 = 18 km/h = 5 m/s\nTime to gain one lap = 1635 ÷ 5 = 327 s",
    "exam": "CGL - 9 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 387,
    "question": "A thief noticed a policeman at a distance of 600 metres. The thief started running and the policeman chased him. The thief and policeman are running at speeds of 12 km/h and 15 km/h, respectively. Find the time (in minutes) required for the policeman to catch the thief.",
    "options": [
      "8",
      "10",
      "12",
      "15"
    ],
    "correct": 2,
    "answer": "12",
    "solution": "Relative speed = 15 − 12 = 3 km/h\nTime = 0.6 km ÷ 3 km/h = 0.2 h = 12 minutes",
    "exam": "CGL - 9 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 388,
    "question": "On a 2200 m long circular track, Sarita and Kavita drove their cycles from the same point but in opposite direction with the speeds 20 km/hr and 16 km/hr, respectively. After how much time will they meet again for the first time?",
    "options": [
      "3 minutes 40 seconds",
      "3 minutes 20 seconds",
      "2 minutes 50 seconds",
      "2 minutes 20 seconds"
    ],
    "correct": 0,
    "answer": "3 minutes 40 seconds",
    "solution": "Opposite directions, so relative speed = 20 + 16 = 36 km/hr = 10 m/s\nTime to cover one lap together = 2200 ÷ 10 = 220 s\n220 s = 3 minutes 40 seconds",
    "exam": "CGL Tier II - 18 Jan 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 389,
    "question": "P and Q take part in 400 m race. P runs at 12 km/hr. P gives Q a start of 20 m and still beats him by 13 seconds. The speed of Q is: (Round up to two decimal places.)",
    "options": [
      "10.87 km/hr",
      "10.29 km/hr",
      "11.38 km/hr",
      "11.61 km/hr"
    ],
    "correct": 1,
    "answer": "10.29 km/hr",
    "solution": "P's speed = 12 km/hr = 10/3 m/s, so P takes 400 ÷ 10/3 = 120 s\nQ runs 380 m in 120 + 13 = 133 s\nQ's speed = 380/133 m/s × 18/5 ≈ 10.29 km/hr",
    "exam": "CGL Tier II - 20 Jan 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 390,
    "question": "A person walking at a speed of 3 km/h reaches his destination 30 minutes late, and if his speed becomes 4 km/h, he reaches 30 minutes early. Find the distance of his destination from his starting point.",
    "options": [
      "14 km",
      "11 km",
      "13 km",
      "12 km"
    ],
    "correct": 3,
    "answer": "12 km",
    "solution": "Time difference = 30 + 30 = 60 min = 1 hour\nd/3 − d/4 = 1 → d/12 = 1\nd = 12 km",
    "exam": "CHSL - 10 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 391,
    "question": "A cyclist covers a distance of 10 km at an average speed of 15 km/hr and then covers the next 15 km at an average speed of 10 km/hr. Find the average speed of the whole journey.",
    "options": [
      "20 km/hr",
      "10 km/hr",
      "12.5 km/hr",
      "11.54 km/hr"
    ],
    "correct": 3,
    "answer": "11.54 km/hr",
    "solution": "Time = 10/15 + 15/10 = 2/3 + 3/2 = 13/6 hours\nTotal distance = 25 km\nAverage speed = 25 ÷ 13/6 = 150/13 ≈ 11.54 km/hr",
    "exam": "CHSL - 10 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 392,
    "question": "A policeman was asked to chase a thief. Before the policeman started the chase, he learnt that the thief was 200 metres ahead of him and running at a speed of 16 km/h. The policeman started chasing at a speed of 20 km/h. How far will the thief run before being caught by the policeman?",
    "options": [
      "600 m",
      "800 m",
      "1000 m",
      "700 m"
    ],
    "correct": 1,
    "answer": "800 m",
    "solution": "Relative speed = 20 − 16 = 4 km/h\nTime to close 0.2 km = 0.2 ÷ 4 = 0.05 h\nThief's distance = 16 × 0.05 = 0.8 km = 800 m",
    "exam": "CHSL - 10 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 393,
    "question": "A car covers a distance in 16 hours at a uniform speed. If the speed were increased by 20 km/h, the same distance could be covered in 12 hours. What is the total distance covered by the car?",
    "options": [
      "1080 km",
      "720 km",
      "960 km",
      "480 km"
    ],
    "correct": 2,
    "answer": "960 km",
    "solution": "16v = 12(v + 20)\n4v = 240 → v = 60 km/h\nDistance = 16 × 60 = 960 km",
    "exam": "CHSL - 10 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 394,
    "question": "A man walking at 4 km/h covers a certain distance in 6 hours 15 minutes. If he covers the same distance by cycle in 5 hours 10 minutes, what is his cycling speed in km/h?",
    "options": [
      "3 21/31",
      "4 26/31",
      "2 9/31",
      "3 11/31"
    ],
    "correct": 1,
    "answer": "4 26/31",
    "solution": "Distance = 4 × 25/4 = 25 km\nTime by cycle = 5 h 10 min = 31/6 h\nSpeed = 25 ÷ 31/6 = 150/31 = 4 26/31 km/h",
    "exam": "CHSL - 10 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 395,
    "question": "A policeman running at 65 km/h is chasing a thief who is 1200 m ahead of him and running at 41 km/h. Find the time taken by the policeman to catch the thief.",
    "options": [
      "4 minutes",
      "1 minute",
      "3 minutes",
      "2 minutes"
    ],
    "correct": 2,
    "answer": "3 minutes",
    "solution": "Relative speed = 65 − 41 = 24 km/h = 400 m/min\nTime = 1200 ÷ 400 = 3 minutes",
    "exam": "CHSL - 11 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 396,
    "question": "By what percentage should a runner increase his speed to reduce the time taken to cover a certain distance by 25%?",
    "options": [
      "31%",
      "41%",
      "37 1/3%",
      "33 1/3%"
    ],
    "correct": 3,
    "answer": "33 1/3%",
    "solution": "Time becomes 3/4, so speed must become 4/3.\nIncrease = 1/3 = 33 1/3%",
    "exam": "CHSL - 11 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 397,
    "question": "Two stations A and B are 420 km apart. A train starts from A at 11 am and travels towards B at 70 km/h. Another train starts from B at 12 noon and travels towards A at 30 km/h. At what time will the two trains meet?",
    "options": [
      "3.30 pm",
      "1.30 pm",
      "3 pm",
      "2 pm"
    ],
    "correct": 0,
    "answer": "3.30 pm",
    "solution": "By 12 noon the first train has covered 70 km; 350 km remain.\nRelative speed = 70 + 30 = 100 km/h\nTime = 350/100 = 3.5 h after noon → 3:30 pm",
    "exam": "CHSL - 11 Jul 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 398,
    "question": "If the speed of a boat in still water is 3 km/h and its speed against the stream is 1 km/h, find the speed of the stream.",
    "options": [
      "0.25 km/h",
      "1 km/h",
      "2 km/h",
      "0.5 km/h"
    ],
    "correct": 2,
    "answer": "2 km/h",
    "solution": "Upstream speed = boat speed − stream speed\n1 = 3 − s\ns = 2 km/h",
    "exam": "CHSL - 11 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 399,
    "question": "Tom travelled 285 km in 6 hours. In his total journey, he covers the first part by bus at a speed of 40 km/hr and the remaining part by train at a speed of 55 km/hr. What distance does he cover by train?",
    "options": [
      "155 km",
      "120 km",
      "165 km",
      "135 km"
    ],
    "correct": 2,
    "answer": "165 km",
    "solution": "Let time by bus = t h, by train = (6 − t) h\n40t + 55(6 − t) = 285\n330 − 15t = 285, so t = 3\nTrain distance = 55 × 3 = 165 km",
    "exam": "CHSL - 11 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 400,
    "question": "A boat can travel 60 km downstream in 4 hours. If the speed of the boat in still water is 13 km/h, how long will it take to travel 30 km upstream?",
    "options": [
      "3 5/7 hours",
      "2 8/11 hours",
      "2 4/7 hours",
      "3 4/7 hours"
    ],
    "correct": 1,
    "answer": "2 8/11 hours",
    "solution": "Downstream speed = 60/4 = 15 km/h\nStream speed = 15 − 13 = 2 km/h\nUpstream speed = 13 − 2 = 11 km/h\nTime = 30/11 = 2 8/11 hours",
    "exam": "CHSL - 2 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 401,
    "question": "A bus travelling at 6/7 of its usual speed arrives 20 minutes late. What is the usual time for the bus to complete this journey?",
    "options": [
      "4 hours",
      "3 hours",
      "1.5 hours",
      "2 hours"
    ],
    "correct": 3,
    "answer": "2 hours",
    "solution": "At 6/7 of the speed, time becomes 7/6 of usual time T\nExtra time = T/6 = 20 minutes\nT = 120 minutes = 2 hours",
    "exam": "CHSL - 2 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 402,
    "question": "A policeman gets information that a thief is 1.5 km away from him. The thief starts moving by car and the policeman chases him by car. The thief and the policeman move at 90 km/h and 120 km/h respectively. At what distance (in km) will the policeman catch the thief?",
    "options": [
      "4.5 km",
      "5 km",
      "45.0 km",
      "6 km"
    ],
    "correct": 3,
    "answer": "6 km",
    "solution": "Relative speed = 120 − 90 = 30 km/h\nTime to catch = 1.5/30 = 0.05 h\nDistance run by policeman = 120 × 0.05 = 6 km",
    "exam": "CHSL - 2 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 403,
    "question": "Mithila covers a distance of 50 km by bus in 90 minutes. After getting off the bus, she rests for 15 minutes and then covers another 30 km by taxi in 35 minutes. Find the average speed (in km/h) for the whole journey.",
    "options": [
      "32 2/7",
      "33 2/7",
      "34 2/7",
      "31 2/7"
    ],
    "correct": 2,
    "answer": "34 2/7",
    "solution": "Total distance = 50 + 30 = 80 km\nTotal time = 90 + 15 + 35 = 140 minutes = 7/3 h\nAverage speed = 80 × 3/7 = 240/7 = 34 2/7 km/h",
    "exam": "CHSL - 2 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 404,
    "question": "Two stations T1 and T2 are 300 km apart. A car starts from station T1 at 8 am and moves towards station T2 at a speed of 45 km/hr. At 10 am another car starts from station T2 towards T1 at a speed of 60 km/hr. At what time will the two cars meet?",
    "options": [
      "1:00 p.m.",
      "11:00 a.m.",
      "12:00 p.m.",
      "10:00 a.m."
    ],
    "correct": 2,
    "answer": "12:00 p.m.",
    "solution": "By 10 am the first car covers 45 × 2 = 90 km\nRemaining gap = 300 − 90 = 210 km\nClosing speed = 45 + 60 = 105 km/hr\nTime = 210/105 = 2 hours, so they meet at 12:00 p.m.",
    "exam": "CHSL - 3 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 405,
    "question": "A bus driver has to complete a journey of 240 km in 4 hours. If he drives at an average speed of 70 km per hour for the first 3 hours of his journey, at what speed (in km/h) must he travel in the last hour?",
    "options": [
      "50",
      "30",
      "60",
      "35"
    ],
    "correct": 1,
    "answer": "30",
    "solution": "Distance in 3 hours = 70 × 3 = 210 km\nRemaining = 240 − 210 = 30 km in 1 hour\nSpeed = 30 km/h",
    "exam": "CHSL - 3 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 406,
    "question": "A policeman chases a thief who is 500 m ahead of him. The speed of the thief is 18 km/h and the speed of the policeman is 36 km/h. Find the time taken by the policeman to catch the thief.",
    "options": [
      "300 seconds",
      "250 seconds",
      "150 seconds",
      "100 seconds"
    ],
    "correct": 3,
    "answer": "100 seconds",
    "solution": "Relative speed = 36 − 18 = 18 km/h = 5 m/s\nTime = 500 ÷ 5 = 100 seconds",
    "exam": "CHSL - 3 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 407,
    "question": "In an 800 m race, the ratio of the speeds of two competitors Ankur and Neha is 5 : 6. If Ankur is given a head start of 200 m, then Ankur will win by _________.",
    "options": [
      "76 m",
      "89 m",
      "80 m",
      "69 m"
    ],
    "correct": 2,
    "answer": "80 m",
    "solution": "Ankur runs 800 − 200 = 600 m\nIn that time Neha runs 600 × 6/5 = 720 m\nAnkur wins by 800 − 720 = 80 m",
    "exam": "CHSL - 3 Jul 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 408,
    "question": "Ram and Shyam start walking in opposite directions from the same place. If Shyam walks at a speed of 5 1/4 km/hr and Ram walks at 3 km/hr, after how much time will they be 44 km apart?",
    "options": [
      "5 hours 20 minutes",
      "6 hours 20 minutes",
      "4 hours 20 minutes",
      "3 hours 20 minutes"
    ],
    "correct": 0,
    "answer": "5 hours 20 minutes",
    "solution": "Opposite directions: speeds add, 5.25 + 3 = 8.25 km/hr\nTime = 44 ÷ 8.25 = 16/3 hours\n= 5 hours 20 minutes",
    "exam": "CHSL - 3 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 409,
    "question": "Shankar covers a certain distance by car at a speed of 40 km/h and returns to the starting point riding a scooter at a speed of 20 km/h. Find the average speed for the whole journey.",
    "options": [
      "24 2/3 km/h",
      "26 2/3 km/h",
      "29 2/3 km/h",
      "22 2/3 km/h"
    ],
    "correct": 1,
    "answer": "26 2/3 km/h",
    "solution": "Same distance both ways: average = 2xy/(x + y)\n= 2 × 40 × 20 ÷ 60 = 80/3\n= 26 2/3 km/h",
    "exam": "CHSL - 4 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 410,
    "question": "Arun and Bhaskar ran a 3 km race. Arun gives Bhaskar a head start of 400 m and beats him by 30 seconds. On the way back, Arun gives Bhaskar a head start of 2.5 minutes and loses by 500 m. What is the difference in minutes between the times in which Arun and Bhaskar can run the race separately in one direction?",
    "options": [
      "2.5 minutes",
      "3 minutes",
      "2 minutes",
      "1.5 minutes"
    ],
    "correct": 3,
    "answer": "1.5 minutes",
    "solution": "Let Arun take a min and Bhaskar b min for 3 km\nRace 1: Bhaskar's 2600 m takes a + 0.5 → 13b/15 = a + 0.5\nRace 2: Arun runs 2500 m while Bhaskar runs 3000 m with 2.5 min extra → 5a/6 = b − 2.5\nSolving: a = 6, b = 7.5\nDifference = 1.5 minutes",
    "exam": "CHSL - 4 Jul 2024 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 411,
    "question": "If a car travels at a speed of 36 km/hr, it covers a certain distance in 85 minutes. At what speed should the car be driven to reduce the travel time to 51 minutes?",
    "options": [
      "60 km/hr",
      "80 km/hr",
      "50 km/hr",
      "70 km/hr"
    ],
    "correct": 0,
    "answer": "60 km/hr",
    "solution": "Distance is fixed, so speed × time is constant\nNew speed = 36 × 85/51 = 60 km/hr",
    "exam": "CHSL - 4 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 412,
    "question": "In a 100 m race, A beats B by 20 m and B beats C by 5 m. In the same race, find the distance by which A beats C.",
    "options": [
      "24 m",
      "26 m",
      "25 m",
      "22 m"
    ],
    "correct": 0,
    "answer": "24 m",
    "solution": "When A runs 100 m, B runs 80 m\nWhen B runs 100 m, C runs 95 m, so when B runs 80 m, C runs 76 m\nA beats C by 100 − 76 = 24 m",
    "exam": "CHSL - 4 Jul 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 413,
    "question": "A girl walking at a speed of 9 km/h crosses a bridge in 45 minutes. Find the length of the bridge in metres.",
    "options": [
      "6349",
      "6398",
      "6750",
      "7532"
    ],
    "correct": 2,
    "answer": "6750",
    "solution": "45 minutes = 3/4 hour\nDistance = 9 × 3/4 = 6.75 km\n= 6750 m",
    "exam": "CHSL - 5 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 414,
    "question": "If D drives a car at a speed of 60 km/h, he takes 45 minutes to reach a destination. Due to some urgency, he has to reach the destination in 30 minutes. What should his speed be in km/h?",
    "options": [
      "75",
      "60",
      "90",
      "80"
    ],
    "correct": 2,
    "answer": "90",
    "solution": "Distance = 60 × 45/60 = 45 km\nRequired speed = 45 ÷ (30/60) = 90 km/h",
    "exam": "CHSL - 5 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 415,
    "question": "A train 550 metres long is running at a speed of 78 km/h. How many seconds will it take to cross another train 350 metres long running in the opposite direction at a speed of 30 km/h?",
    "options": [
      "30 seconds",
      "20 seconds",
      "50 seconds",
      "40 seconds"
    ],
    "correct": 0,
    "answer": "30 seconds",
    "solution": "Relative speed = 78 + 30 = 108 km/h = 30 m/s\nTotal length = 550 + 350 = 900 m\nTime = 900 ÷ 30 = 30 seconds",
    "exam": "CHSL - 5 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 416,
    "question": "A motorcyclist rides his motorcycle at a speed of 90 km/hr for the first hour and at a speed of 120 km/hr for the next two hours. Find the average speed of the rider.",
    "options": [
      "120 km/hr",
      "105 km/hr",
      "110 km/hr",
      "115 km/hr"
    ],
    "correct": 2,
    "answer": "110 km/hr",
    "solution": "Total distance = 90 + 240 = 330 km\nTotal time = 3 hours\nAverage speed = 110 km/hr",
    "exam": "CHSL - 5 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 417,
    "question": "A person travels from one place to another at a speed of 60 km/h and returns at a speed of 75 km/h. If the total time taken for the journey is 6 hours, find the total distance covered.",
    "options": [
      "300 km",
      "400 km",
      "240 km",
      "250 km"
    ],
    "correct": 1,
    "answer": "400 km",
    "solution": "Let one-way distance = d.\nd/60 + d/75 = 6 → 9d/300 = 6 → d = 200 km\nTotal distance = 2 × 200 = 400 km",
    "exam": "CHSL - 5 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 418,
    "question": "A person divides the total distance of his journey into three equal parts and decides to cover the three parts at speeds of 80 km/h, 60 km/h and 30 km/h respectively. What is the average speed during the journey?",
    "options": [
      "48 km/h",
      "40 km/h",
      "45 km/h",
      "49 km/h"
    ],
    "correct": 0,
    "answer": "48 km/h",
    "solution": "Average speed = 3 ÷ (1/80 + 1/60 + 1/30)\n= 3 ÷ (15/240) = 48 km/h",
    "exam": "CHSL - 5 Jul 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 419,
    "question": "A policeman is chasing a thief at a speed of 12 km/h, and the thief is running at a speed of 8 km/h. If the policeman starts the chase 30 minutes late, find the time taken by the policeman to catch the thief.",
    "options": [
      "120 minutes",
      "90 minutes",
      "60 minutes",
      "100 minutes"
    ],
    "correct": 2,
    "answer": "60 minutes",
    "solution": "Thief's lead = 8 × 0.5 = 4 km\nRelative speed = 12 − 8 = 4 km/h\nTime = 4 ÷ 4 = 1 hour = 60 minutes",
    "exam": "CHSL - 8 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 420,
    "question": "The ratio of the speed of a boat going upstream to its speed going downstream is 2 : 3, and the sum of these two speeds is 15 km/h. What is the speed of the stream?",
    "options": [
      "2.5 km/h",
      "3 km/h",
      "1.5 km/h",
      "3.5 km/h"
    ],
    "correct": 2,
    "answer": "1.5 km/h",
    "solution": "Upstream = 15 × 2/5 = 6 km/h; downstream = 9 km/h\nStream speed = (9 − 6) ÷ 2 = 1.5 km/h",
    "exam": "CHSL - 8 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 421,
    "question": "The speed of a boat in still water is 12 km/h and the speed of the stream is 3 km/h. A man covers a distance of 45 km and returns to the starting point. Find the total time taken by him.",
    "options": [
      "8 hours",
      "9 hours",
      "6 hours",
      "7 hours"
    ],
    "correct": 0,
    "answer": "8 hours",
    "solution": "Downstream = 15 km/h, upstream = 9 km/h\nTime = 45/15 + 45/9 = 3 + 5\n= 8 hours",
    "exam": "CHSL - 8 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 422,
    "question": "A man can row a boat at a speed of 8 km/h in still water. If he takes three times as long to go upstream as to go downstream, find the speed of the stream (in km/h).",
    "options": [
      "6",
      "4",
      "5",
      "3"
    ],
    "correct": 1,
    "answer": "4",
    "solution": "Same distance, so downstream speed = 3 × upstream speed\n8 + c = 3(8 − c) → 4c = 16\nc = 4 km/h",
    "exam": "CHSL - 8 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 423,
    "question": "In a 2 km linear race, P completes the race in 200 seconds and Q in 220 seconds. By what distance does P beat Q?",
    "options": [
      "191 7/11 m",
      "173 7/11 m",
      "181 9/11 m",
      "167 6/11 m"
    ],
    "correct": 2,
    "answer": "181 9/11 m",
    "solution": "Q's speed = 2000/220 = 100/11 m/s\nIn 200 s Q covers 200 × 100/11 = 1818 2/11 m\nP beats Q by 2000 − 1818 2/11 = 181 9/11 m",
    "exam": "CHSL - 9 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 424,
    "question": "One part of a journey is covered at 68 km/h in 22.5 minutes and the remaining part at 72 km/h in 12 minutes. What is the total distance of the journey (to the nearest integer)?",
    "options": [
      "38 km",
      "35 km",
      "42 km",
      "40 km"
    ],
    "correct": 3,
    "answer": "40 km",
    "solution": "First part = 68 × 22.5/60 = 25.5 km\nSecond part = 72 × 12/60 = 14.4 km\nTotal = 39.9 ≈ 40 km",
    "exam": "CHSL - 9 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 425,
    "question": "If Tara walks at a speed of 6 km/h, she misses her train by 2 minutes. However, if she walks at 8 km/h, she reaches the station 3 minutes before the train arrives. What distance does Tara cover to reach the station?",
    "options": [
      "3 km",
      "2.5 km",
      "2 km",
      "2.75 km"
    ],
    "correct": 2,
    "answer": "2 km",
    "solution": "Time difference = 2 + 3 = 5 min = 1/12 h\nd/6 − d/8 = 1/12 → d/24 = 1/12\nd = 2 km",
    "exam": "CHSL - 9 Jul 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 426,
    "question": "The speed of a thief is 4/5 times the speed of a policeman. The thief covers a distance of 6 km before being caught by the policeman in 30 minutes. What was the distance (in km) between the policeman and the thief at the start?",
    "options": [
      "1.2",
      "0.8",
      "1.5",
      "1.0"
    ],
    "correct": 2,
    "answer": "1.5",
    "solution": "Thief's speed = 6 ÷ 0.5 = 12 km/h; policeman's = 12 × 5/4 = 15 km/h\nPoliceman covers 15 × 0.5 = 7.5 km\nInitial gap = 7.5 − 6 = 1.5 km",
    "exam": "CHSL - 9 Jul 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 427,
    "question": "Tarun gives Hari a head-start of 60 seconds in a 2400 m race and still beats him by 40 seconds. If the speed of Hari is 6 m/s, find the speed of Tarun.",
    "options": [
      "7 m/s",
      "8.5 m/s",
      "7.5 m/s",
      "8 m/s"
    ],
    "correct": 3,
    "answer": "8 m/s",
    "solution": "Hari's time = 2400 ÷ 6 = 400 s\nTarun runs for 400 − 60 − 40 = 300 s\nTarun's speed = 2400 ÷ 300 = 8 m/s",
    "exam": "CHSL Tier II - 18 Nov 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 428,
    "question": "A travels for 8 hours at the rate of 4 km/h and for 4 hours at the rate of 8 km/h. The average speed of the journey (in km/h) is:",
    "options": [
      "4 2/3",
      "5 1/3",
      "4 1/3",
      "5 2/3"
    ],
    "correct": 1,
    "answer": "5 1/3",
    "solution": "Distance = 8 × 4 + 4 × 8 = 64 km\nTime = 12 h\nAverage speed = 64/12 = 16/3 = 5 1/3 km/h",
    "exam": "CPO - 28 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 429,
    "question": "Ashish covers 72 km at a speed of 45 km/h by bike, 28 km at a speed of 4 km/h by bicycle, and another 160 km at a speed of 20 km/h by car. Find his average speed (in km/h) for the whole journey. (Rounded off to two decimal places)",
    "options": [
      "15.66",
      "28.33",
      "25.25",
      "27.65"
    ],
    "correct": 0,
    "answer": "15.66",
    "solution": "Times: 72/45 = 1.6 h, 28/4 = 7 h, 160/20 = 8 h; total 16.6 h\nDistance = 260 km\nAverage = 260 ÷ 16.6 ≈ 15.66 km/h",
    "exam": "CPO - 28 Jun 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 430,
    "question": "A train covers a distance of 72 km in 40 minutes. Travelling at the same speed, how many metres will the train cover in 6 seconds?",
    "options": [
      "210",
      "174",
      "192",
      "180"
    ],
    "correct": 3,
    "answer": "180",
    "solution": "Speed = 72000 m ÷ 2400 s = 30 m/s\nIn 6 s: 30 × 6 = 180 m",
    "exam": "CPO - 28 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 431,
    "question": "Two trains are moving in the same direction at 60 km/h and 42 km/h. The faster train crosses a man in the slower train in 36 seconds. Find the length of the faster train.",
    "options": [
      "185 m",
      "195 m",
      "180 m",
      "175 m"
    ],
    "correct": 2,
    "answer": "180 m",
    "solution": "Relative speed = 18 km/h = 5 m/s\nLength = 5 × 36 = 180 m",
    "exam": "CPO - 28 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 432,
    "question": "A boat can travel 16.9 km downstream in 52 min. If the speed of the current is 3 km/h, then how much time (in hours) will the boat take to travel 84 km upstream?",
    "options": [
      "6.22",
      "6",
      "13.5",
      "7.5"
    ],
    "correct": 0,
    "answer": "6.22",
    "solution": "Downstream speed = 16.9 ÷ (52/60) = 19.5 km/h\nBoat speed = 16.5 km/h; upstream = 13.5 km/h\nTime = 84 ÷ 13.5 ≈ 6.22 h",
    "exam": "CPO - 29 Jun 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 433,
    "question": "In a 100-km journey, the average speed of S is 40 km/h. He covers the first 60 km in 40 minutes and the next 20 km in 50 minutes. What is his speed in the last 20 km (in km/h)?",
    "options": [
      "30",
      "40",
      "25",
      "20"
    ],
    "correct": 3,
    "answer": "20",
    "solution": "Total time = 100/40 = 2.5 h = 150 min\nTime used = 90 min, so 60 min remain for 20 km\nSpeed = 20 km/h",
    "exam": "CPO - 29 Jun 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 434,
    "question": "Two trains, 140 m and 120 m in length, are running in the same direction at the speed of 60 km/h and 78 km/h, respectively. In how much time will they completely cross each other?",
    "options": [
      "58 seconds",
      "65 seconds",
      "48 seconds",
      "52 seconds"
    ],
    "correct": 3,
    "answer": "52 seconds",
    "solution": "Relative speed = 18 km/h = 5 m/s\nDistance = 140 + 120 = 260 m\nTime = 260 ÷ 5 = 52 s",
    "exam": "CPO - 29 Jun 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 435,
    "question": "A 320 m long train completely crosses a 240 m long train, coming from the opposite direction, in y seconds. If the first train is travelling at the speed of 44 km/h and the second train is travelling at 56.8 km/h, then what is the value of y?",
    "options": [
      "18",
      "22",
      "21",
      "20"
    ],
    "correct": 3,
    "answer": "20",
    "solution": "Relative speed = 44 + 56.8 = 100.8 km/h = 28 m/s\nDistance = 320 + 240 = 560 m\ny = 560 ÷ 28 = 20",
    "exam": "CPO - 29 Jun 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 436,
    "question": "A man rows 48 km and back in 48 hours. He can row 4 km with the stream in the same time as 3 km against the stream. The speed of the stream (in km/h) is:",
    "options": [
      "7/21",
      "3/29",
      "5/21",
      "7/24"
    ],
    "correct": 3,
    "answer": "7/24",
    "solution": "Downstream : upstream speed = 4 : 3; let them be 4k and 3k\n48/(4k) + 48/(3k) = 48 gives 7/(12k) = 1, k = 7/12\nDownstream = 7/3, upstream = 7/4 km/h\nStream = (7/3 − 7/4)/2 = 7/24 km/h",
    "exam": "CPO - 29 Jun 2024 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 437,
    "question": "The distance between two stations A and B is 800 km. A train covers the journey from A to B at a speed of 90 km/h and returns to A with a uniform speed of 65 km/h. Find the average speed of the train during the whole journey (in km/h).",
    "options": [
      "75.48",
      "70.45",
      "82.36",
      "80.50"
    ],
    "correct": 0,
    "answer": "75.48",
    "solution": "Equal distances: average = 2ab/(a + b)\n= 2 × 90 × 65/155 = 11700/155 ≈ 75.48 km/h",
    "exam": "CPO - 29 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 438,
    "question": "A 234 m long train passes a person running at 9 km/h in the opposite direction, in 6 seconds. In how much time (in seconds) will it pass another person who is moving at 23.4 km/h, in the same direction?",
    "options": [
      "7.8",
      "7.2",
      "8",
      "8.4"
    ],
    "correct": 0,
    "answer": "7.8",
    "solution": "Relative speed (opposite) = 234/6 = 39 m/s = 140.4 km/h\nTrain speed = 140.4 − 9 = 131.4 km/h\nSame direction: 131.4 − 23.4 = 108 km/h = 30 m/s\nTime = 234 ÷ 30 = 7.8 s",
    "exam": "CPO - 29 Jun 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 439,
    "question": "The speed of a boat when travelling downstream is 33 km/h, whereas when travelling upstream it is 27 km/h. What is the speed of the boat in still water?",
    "options": [
      "30 km/h",
      "60 km/h",
      "12 km/h",
      "6 km/h"
    ],
    "correct": 0,
    "answer": "30 km/h",
    "solution": "Still-water speed = (downstream + upstream)/2\n= (33 + 27)/2 = 30 km/h",
    "exam": "CPO - 29 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 440,
    "question": "Two trains, P and Q, are running on parallel tracks in opposite directions with lengths of 110 m and 140 m, respectively. Train P is running at a speed of 70 km/h and took 5 seconds to cross train Q. The speed of train Q is:",
    "options": [
      "100 km/h",
      "120 km/h",
      "110 km/h",
      "90 km/h"
    ],
    "correct": 2,
    "answer": "110 km/h",
    "solution": "Distance = 110 + 140 = 250 m in 5 s → 50 m/s = 180 km/h relative\nOpposite directions: Q = 180 − 70 = 110 km/h",
    "exam": "CPO - 29 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 441,
    "question": "A man travels some distance from his house to the exhibition ground by an auto at a speed of 30 km/h and returns by a cab at a speed of 50 km/h. What is his average speed (in km/h)?",
    "options": [
      "37.5",
      "40",
      "28",
      "38"
    ],
    "correct": 0,
    "answer": "37.5",
    "solution": "Equal distances: average = 2ab/(a + b)\n= 2 × 30 × 50/80 = 37.5 km/h",
    "exam": "CPO - 29 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 442,
    "question": "The ratio of the speed of a boat to that of the current water is 35 : 8. The boat goes along with the current in 5 hours 10 minutes. What will be the time taken by the boat to come back?",
    "options": [
      "5 hours 15 minutes 58 seconds",
      "9 hours 30 minutes 49 seconds",
      "6 hours 45 minutes 10 seconds",
      "8 hours 13 minutes 48 seconds"
    ],
    "correct": 3,
    "answer": "8 hours 13 minutes 48 seconds",
    "solution": "Downstream speed = 43k, upstream = 27k\nTime is inversely proportional to speed: 310 min × 43/27 ≈ 493.7 min\n≈ 8 hours 13.7 minutes, which matches the last option (rounded).",
    "exam": "CPO - 29 Jun 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 443,
    "question": "A student goes to his school by cycle. The distance from his house to school is 5 km and he covers this distance in 1 hour. While going he stops twice for 5 minutes each. Find his average speed (in km/h).",
    "options": [
      "5.5",
      "6",
      "6.5",
      "4.5"
    ],
    "correct": 1,
    "answer": "6",
    "solution": "Riding time excludes the stops: 60 − 10 = 50 minutes\nSpeed = 5 ÷ (50/60) = 6 km/h",
    "exam": "CPO - 29 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 444,
    "question": "If a car runs at a speed of 60 km/h and takes 180 minutes to cover a certain distance, then what time will it take to cover the same distance at a speed of 40 km/h?",
    "options": [
      "4 hr 30 min",
      "3 hr",
      "3 hr 15 min",
      "3 hr 45 min"
    ],
    "correct": 0,
    "answer": "4 hr 30 min",
    "solution": "Distance = 60 × 3 = 180 km\nTime = 180 ÷ 40 = 4.5 h = 4 hr 30 min",
    "exam": "CPO - 29 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 445,
    "question": "Aman goes to his office by car at the speed of 80 km/hr and reaches 10 minutes earlier. If he goes at the speed 30 km/hr, then he reaches 10 minutes late. What will be the speed of the car to reach on time?",
    "options": [
      "480/11 km/hr",
      "240/6 km/hr",
      "450/7 km/hr",
      "480/13 km/hr"
    ],
    "correct": 0,
    "answer": "480/11 km/hr",
    "solution": "d/30 − d/80 = 20/60 → 5d/240 = 1/3 → d = 16 km\nAt 80 km/hr time = 12 min, so on-time = 22 min\nSpeed = 16 ÷ (22/60) = 480/11 km/hr",
    "exam": "GD Con - 24 Feb 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 446,
    "question": "A thief steals a car at 2:00 p.m. and drives it at 70 km per hour. The theft is discovered at 3:00 p.m. and the owner sets off in another car at 105 km an hour. At what time will the owner overtake the thief?",
    "options": [
      "5:00 p.m.",
      "3:45 p.m.",
      "3:30 p.m.",
      "4:30 p.m."
    ],
    "correct": 0,
    "answer": "5:00 p.m.",
    "solution": "Thief's lead at 3 p.m. = 70 km\nRelative speed = 105 − 70 = 35 km/h\nTime = 70 ÷ 35 = 2 hours → 5:00 p.m.",
    "exam": "GD Con - 24 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 447,
    "question": "A bus left 60 minutes later than the scheduled time but in order to reach its destination 150 km away in time, it had to increase its usual speed by 5 km/hr. What is the usual speed of the bus?",
    "options": [
      "20 km/hr",
      "15 km/hr",
      "30 km/hr",
      "25 km/hr"
    ],
    "correct": 3,
    "answer": "25 km/hr",
    "solution": "150/s − 150/(s + 5) = 1\n750 = s(s + 5) → s² + 5s − 750 = 0\ns = 25 km/hr",
    "exam": "GD Con - 24 Feb 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 448,
    "question": "If Raman travels with 30 percent speed of its usual speed, then he will reach 15 minutes late. What is the usual time taken by him?",
    "options": [
      "28 minutes",
      "42 minutes",
      "21 minutes",
      "35 minutes"
    ],
    "correct": 3,
    "answer": "35 minutes",
    "solution": "Intended reading: speed is reduced by 30%, so new speed = 7/10 of usual\nTime becomes 10/7 of usual, so extra time = 3/7 of usual time\n3/7 × T = 15 → T = 35 minutes",
    "exam": "GD Con - 24 Feb 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 449,
    "question": "A person covers half of a certain distance at a speed of 45 km/hr. He covers 40 percent of the remaining half distance at 8 km/hr and the rest of the distance at 24 km/hr. What is his average speed for the whole journey?",
    "options": [
      "144/7 km/hr",
      "128/7 km/hr",
      "164/7 km/hr",
      "156/7 km/hr"
    ],
    "correct": 0,
    "answer": "144/7 km/hr",
    "solution": "Let total distance = 2D\nTime = D/45 + 0.4D/8 + 0.6D/24 = D/45 + D/20 + D/40\n= (8 + 18 + 9)D/360 = 35D/360\nAverage speed = 2D ÷ (35D/360) = 720/35 = 144/7 km/hr",
    "exam": "GD Con - 26 Feb 2024 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 450,
    "question": "Two trains are moving in the same direction at the speed of 34 km/hr and 86 km/hr, their lengths are 300 metres and 480 metres respectively. What will be the time taken by faster train to cross the slower train?",
    "options": [
      "54 seconds",
      "48 seconds",
      "60 seconds",
      "36 seconds"
    ],
    "correct": 0,
    "answer": "54 seconds",
    "solution": "Relative speed = 86 − 34 = 52 km/hr = 52 × 5/18 = 130/9 m/s\nDistance = 300 + 480 = 780 m\nTime = 780 × 9/130 = 54 seconds",
    "exam": "GD Con - 26 Feb 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 451,
    "question": "Two trains are moving in the same direction at the speed of 40 km/hr and 90 km/hr, their lengths are 275 metres and 350 metres respectively. What will be the time taken by faster train to cross the slower train?",
    "options": [
      "45 seconds",
      "36 seconds",
      "60 seconds",
      "54 seconds"
    ],
    "correct": 0,
    "answer": "45 seconds",
    "solution": "Relative speed = 90 − 40 = 50 km/hr = 50 × 5/18 = 125/9 m/s\nDistance = 275 + 350 = 625 m\nTime = 625 × 9/125 = 45 seconds",
    "exam": "GD Con - 26 Feb 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 452,
    "question": "A is three times as fast as B and B is two times as fast as C. If C completes a journey in 66 minutes, find the time taken by A for it.",
    "options": [
      "10 minutes",
      "11 minutes",
      "14 minutes",
      "15 minutes"
    ],
    "correct": 1,
    "answer": "11 minutes",
    "solution": "Speeds A : B : C = 6 : 2 : 1\nTime is inversely proportional to speed\nA's time = 66 ÷ 6 = 11 minutes",
    "exam": "GD Con - 26 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 453,
    "question": "Manav starts from a place A and reaches the place B in 29 hours. He travels 2/9 distance at the speed of 9 km/hr and the remaining distance at the speed of 12 km/hr. What is the distance between A and B?",
    "options": [
      "264 km",
      "324 km",
      "376 km",
      "208 km"
    ],
    "correct": 1,
    "answer": "324 km",
    "solution": "Let distance = D\n(2D/9)/9 + (7D/9)/12 = 29\n2D/81 + 7D/108 = 29 → (8D + 21D)/324 = 29\n29D/324 = 29 → D = 324 km",
    "exam": "GD Con - 27 Feb 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 454,
    "question": "A bike moving at a speed of 45 km/hr covers certain distance in 4 hours. If its speed is reduced by 20 km/hr, in what time it will cover the same distance?",
    "options": [
      "460 minutes",
      "432 minutes",
      "478 minutes",
      "446 minutes"
    ],
    "correct": 1,
    "answer": "432 minutes",
    "solution": "Distance = 45 × 4 = 180 km\nNew speed = 45 − 20 = 25 km/hr\nTime = 180 ÷ 25 = 7.2 hours = 432 minutes",
    "exam": "GD Con - 27 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 455,
    "question": "One third part of a certain journey is covered at the speed of 22 km/hr, one fourth part at the speed of 33 km/hr and the rest part at the speed of 55 km/hr. What will be the average speed for the whole journey?",
    "options": [
      "36 km/hr",
      "39 km/hr",
      "33 km/hr",
      "27 km/hr"
    ],
    "correct": 2,
    "answer": "33 km/hr",
    "solution": "Rest part = 1 − 1/3 − 1/4 = 5/12\nTake total distance = 132 km: parts are 44, 33, 55 km\nTimes = 44/22 + 33/33 + 55/55 = 2 + 1 + 1 = 4 hours\nAverage speed = 132 ÷ 4 = 33 km/hr",
    "exam": "GD Con - 27 Feb 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 456,
    "question": "A thief saw a policeman from a distance of 300 m and started running. At the same time, the policeman started chasing the thief. If the speed of the thief is 12 km/h and that of the policeman 15 km/h, then the distance (in km) covered by the policeman to catch the thief is:",
    "options": [
      "2.0",
      "2.5",
      "1.5",
      "1.0"
    ],
    "correct": 2,
    "answer": "1.5",
    "solution": "Relative speed = 15 − 12 = 3 km/h\nTime to close 0.3 km = 0.3 ÷ 3 = 0.1 h\nPoliceman's distance = 15 × 0.1 = 1.5 km",
    "exam": "MTS - 11 Nov 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 457,
    "question": "I walk at a speed of 10 km/h and reach my destination in 2 hrs. If I increase my speed by 2 km/h, how early would I reach my destination?",
    "options": [
      "50 min",
      "40 min",
      "20 min",
      "100 min"
    ],
    "correct": 2,
    "answer": "20 min",
    "solution": "Distance = 10 × 2 = 20 km\nNew time = 20 ÷ 12 h = 100 min\nEarlier by 120 − 100 = 20 min",
    "exam": "MTS - 11 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 458,
    "question": "Rahul and Rohit start running on a circular track (of length 360 m) from the same point simultaneously with a speed of 3 m/s and 4 m/s. After how much time from the start, they will meet again at the starting point?",
    "options": [
      "12 minutes",
      "2 minutes",
      "6 minutes",
      "3 minutes"
    ],
    "correct": 2,
    "answer": "6 minutes",
    "solution": "Rahul's lap time = 360 ÷ 3 = 120 s\nRohit's lap time = 360 ÷ 4 = 90 s\nThey meet at the start after LCM(120, 90) = 360 s = 6 minutes",
    "exam": "MTS - 11 Nov 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 459,
    "question": "The speeds of three trains are in the ratio 5 : 3 : 7. What is the ratio of the time taken by them to travel the same distance?",
    "options": [
      "1/8 : 1/5 : 1/9",
      "1/4 : 1/2 : 1/7",
      "1/6 : 1/5 : 1/3",
      "1/5 : 1/3 : 1/7"
    ],
    "correct": 3,
    "answer": "1/5 : 1/3 : 1/7",
    "solution": "For a fixed distance, time ∝ 1/speed\nTime ratio = 1/5 : 1/3 : 1/7",
    "exam": "MTS - 11 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 460,
    "question": "Two trains start at the same time from two stations and travel towards each other with speeds of 72 km/h and 84 km/h, respectively. When they cross each other, it is found that one train has covered 108 km more than the other. What is the distance (in km) between the two stations, and after how many hours will they meet, respectively?",
    "options": [
      "1440; 10",
      "1244; 8",
      "1404; 9",
      "1084; 7"
    ],
    "correct": 2,
    "answer": "1404; 9",
    "solution": "Each hour the faster train gains 84 − 72 = 12 km.\nTime to gain 108 km = 108 ÷ 12 = 9 hours.\nDistance = (72 + 84) × 9 = 156 × 9 = 1404 km.",
    "exam": "MTS - 11 Nov 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 461,
    "question": "A man travels a certain distance at 10 km/h and returns to the starting point at 8 km/h. The total time taken by him for the entire journey is one and a half hours. The total distance (in km) covered by him is:",
    "options": [
      "14 2/5",
      "12 2/3",
      "11 1/3",
      "13 1/3"
    ],
    "correct": 3,
    "answer": "13 1/3",
    "solution": "Let one-way distance be d. d/10 + d/8 = 3/2.\n9d/40 = 3/2 → d = 20/3 km.\nTotal distance = 2d = 40/3 = 13 1/3 km.",
    "exam": "MTS - 11 Nov 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 462,
    "question": "I walk at a speed of 10 km/h and reach the destination in 2 hours. If I increase my speed by 5 km/h, how early would I reach my destination?",
    "options": [
      "40 min",
      "20 min",
      "30 min",
      "50 min"
    ],
    "correct": 0,
    "answer": "40 min",
    "solution": "Distance = 10 × 2 = 20 km.\nNew time = 20 ÷ 15 = 4/3 h = 80 min.\nEarlier by 120 − 80 = 40 min.",
    "exam": "MTS - 12 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 463,
    "question": "A vehicle moves at 65 km/h for 4 hours before slowing down to 52 km/h for the next 2.5 hours. Calculate the average speed.",
    "options": [
      "58.5 km/h",
      "60 km/h",
      "55 km/h",
      "61.25 km/h"
    ],
    "correct": 1,
    "answer": "60 km/h",
    "solution": "Distance = 65 × 4 + 52 × 2.5 = 260 + 130 = 390 km.\nTime = 6.5 h.\nAverage speed = 390 ÷ 6.5 = 60 km/h.",
    "exam": "MTS - 12 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 464,
    "question": "A man rows downstream 27 km and upstream 18 km, taking one hour each time. What is the speed of the current?",
    "options": [
      "6 km/h",
      "1.5 km/h",
      "4.5 km/h",
      "9 km/h"
    ],
    "correct": 2,
    "answer": "4.5 km/h",
    "solution": "Downstream speed = 27 km/h; upstream speed = 18 km/h.\nSpeed of current = (27 − 18) ÷ 2 = 4.5 km/h.",
    "exam": "MTS - 12 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 465,
    "question": "A man covers a total distance of 100 km on bicycle. For the first 2 h, the speed was 20 km/h and for the rest of the journey, it came down to 10 km/h. The average speed will be:",
    "options": [
      "13 km/h",
      "20 km/h",
      "15 1/8 km/h",
      "12 1/2 km/h"
    ],
    "correct": 3,
    "answer": "12 1/2 km/h",
    "solution": "First 2 h cover 40 km; remaining 60 km at 10 km/h take 6 h.\nTotal time = 8 h.\nAverage speed = 100 ÷ 8 = 12 1/2 km/h.",
    "exam": "MTS - 12 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 466,
    "question": "A starts from X at 9:00 A.M. and reaches Y at 1:00 P.M., on the same day, B also starts from Y at 9:00 A.M. and reaches X at 3:00 P.M. on the same day, following the same route as A. At what time do the two meet?",
    "options": [
      "10:00 A.M.",
      "11:24 A.M.",
      "11:12 A.M.",
      "11:30 A.M."
    ],
    "correct": 1,
    "answer": "11:24 A.M.",
    "solution": "A takes 4 h and B takes 6 h. Let the distance be 12 units: A's speed 3, B's speed 2.\nTime to meet = 12 ÷ (3 + 2) = 2.4 h = 2 h 24 min.\nThey meet at 9:00 + 2:24 = 11:24 A.M.",
    "exam": "MTS - 12 Nov 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 467,
    "question": "Two trains start at the same time from two stations and proceed towards each other at speeds of 120 km/hr and 80 km/hr, respectively. When they meet, it is found that one train has travelled 60 km more than the other. What is the distance (in km) between the two stations?",
    "options": [
      "268",
      "387",
      "300",
      "452"
    ],
    "correct": 2,
    "answer": "300",
    "solution": "The faster train gains 120 − 80 = 40 km each hour.\nTime to gain 60 km = 1.5 h.\nDistance = (120 + 80) × 1.5 = 300 km.",
    "exam": "MTS - 12 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 468,
    "question": "A policeman travelling at a speed of 120 km/h chases a thief 5000 m away from him, and travelling at a speed of 100 km/h. What is the time taken by the policeman to catch the thief?",
    "options": [
      "13.5 min",
      "10 min",
      "15 min",
      "20 min"
    ],
    "correct": 2,
    "answer": "15 min",
    "solution": "Relative speed = 120 − 100 = 20 km/h.\nTime = 5 km ÷ 20 km/h = 1/4 h = 15 min.",
    "exam": "MTS - 12 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 469,
    "question": "A 250-metre-long train running at a speed of 100 km/h crosses another train coming from the opposite direction at a speed of 62 km/h in 10 seconds. What is the length of the second train?",
    "options": [
      "230 metres",
      "200 metres",
      "240 metres",
      "270 metres"
    ],
    "correct": 1,
    "answer": "200 metres",
    "solution": "Relative speed = 100 + 62 = 162 km/h = 45 m/s.\nDistance covered in 10 s = 450 m = sum of lengths.\nSecond train = 450 − 250 = 200 m.",
    "exam": "MTS - 13 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 470,
    "question": "Two trains of lengths 310 m and 340 m, respectively, are 285 m apart. They start moving towards each other on parallel tracks, at the speeds of 151 km/h and 155 km/h, respectively. In how much time will the trains cross each other completely?",
    "options": [
      "13 s",
      "10 s",
      "11 s",
      "12 s"
    ],
    "correct": 2,
    "answer": "11 s",
    "solution": "Distance to cover = 310 + 340 + 285 = 935 m.\nRelative speed = 151 + 155 = 306 km/h = 85 m/s.\nTime = 935 ÷ 85 = 11 s.",
    "exam": "MTS - 13 Nov 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 471,
    "question": "Two trains start at the same time from Agra and Meerut and proceed towards each other at speeds of 16 km/h and 32 km/h, respectively. When they meet, it is found that one train has travelled 64 km more than the other. The distance between the two stations is:",
    "options": [
      "208km",
      "192km",
      "176km",
      "156km"
    ],
    "correct": 1,
    "answer": "192km",
    "solution": "The faster train gains 32 − 16 = 16 km per hour.\nTime to gain 64 km = 4 h.\nDistance = (16 + 32) × 4 = 192 km.",
    "exam": "MTS - 13 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 472,
    "question": "A thief Rohan is spotted by a policeman Ramesh from a distance of 250 m. When they see each other, they start running. How much distance is covered by Rohan, who is running at the speed of 20 km/h, before being caught by Ramesh, who is running at the speed of 25 km/h?",
    "options": [
      "1 km",
      "2 km",
      "4 km",
      "3 km"
    ],
    "correct": 0,
    "answer": "1 km",
    "solution": "Relative speed = 25 − 20 = 5 km/h.\nTime to close 0.25 km = 0.25 ÷ 5 = 0.05 h.\nRohan's distance = 20 × 0.05 = 1 km.",
    "exam": "MTS - 13 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 473,
    "question": "A man covers 30 km by car at a speed of 60 km/h and another 20 km by cycle. His whole journey is completed in 3 hours. What is the speed (in km/h) of the cycle?",
    "options": [
      "6",
      "8",
      "12",
      "10"
    ],
    "correct": 1,
    "answer": "8",
    "solution": "Time by car = 30 ÷ 60 = 0.5 h\nTime by cycle = 3 − 0.5 = 2.5 h\nCycle speed = 20 ÷ 2.5 = 8 km/h",
    "exam": "MTS - 13 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 474,
    "question": "A person can complete a journey in 21 hours. He covers the first one-third of the journey at the speed of 40 km/h and the remaining distance at the speed of 60 km/h. What is the total distance of his journey?",
    "options": [
      "1080 km",
      "1140 km",
      "360 km",
      "720 km"
    ],
    "correct": 0,
    "answer": "1080 km",
    "solution": "Let distance = D\n(D/3)/40 + (2D/3)/60 = 21\nD/120 + D/90 = 21 → 7D/360 = 21\nD = 1080 km",
    "exam": "MTS - 13 Nov 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 475,
    "question": "If two trains 200 m and 150 m long are running on parallel rails at the rate of 50 km/h and 30 km/h, respectively, find the relative speed if they are running in the same direction.",
    "options": [
      "25/9 m/sec",
      "58/18 m/sec",
      "25/18 m/sec",
      "50/9 m/sec"
    ],
    "correct": 3,
    "answer": "50/9 m/sec",
    "solution": "Same direction: relative speed = 50 − 30 = 20 km/h\n20 × 5/18 = 50/9 m/sec",
    "exam": "MTS - 14 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 476,
    "question": "A bicycle goes 11 metres in 9 seconds. Find its speed in km/h.",
    "options": [
      "4 2/5",
      "4 1/5",
      "3 2/5",
      "3 3/5"
    ],
    "correct": 0,
    "answer": "4 2/5",
    "solution": "Speed = 11/9 m/s\nIn km/h: 11/9 × 18/5 = 22/5 = 4 2/5 km/h",
    "exam": "MTS - 14 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 477,
    "question": "Rakesh travels the first 320 km by train at a speed of 80 km/hr and the next 250 km by bus at 50 km/hr. Ignoring the buffer time between different modes of travel, the average speed (in km/hr) for his tour was:",
    "options": [
      "63 1/3",
      "69",
      "60 1/4",
      "61 1/2"
    ],
    "correct": 0,
    "answer": "63 1/3",
    "solution": "Time by train = 320 ÷ 80 = 4 h; by bus = 250 ÷ 50 = 5 h\nAverage speed = 570 ÷ 9 = 63 1/3 km/hr",
    "exam": "MTS - 14 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 478,
    "question": "A boat can travel at a speed of 13 km/h in still water. If the speed of the stream is 4 km/h, find the time taken by the boat to go 68 km downstream.",
    "options": [
      "3 hours",
      "5 hours",
      "6 hours",
      "4 hours"
    ],
    "correct": 3,
    "answer": "4 hours",
    "solution": "Downstream speed = 13 + 4 = 17 km/h\nTime = 68 ÷ 17 = 4 hours",
    "exam": "MTS - 14 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 479,
    "question": "Two trains of lengths 110 m and 100 m are running towards each other on parallel lines at the speed of 50 km/h and 58 km/h, respectively. How long will they take to cross each other after they meet?",
    "options": [
      "7 seconds",
      "5 seconds",
      "4 seconds",
      "6 seconds"
    ],
    "correct": 0,
    "answer": "7 seconds",
    "solution": "Relative speed = 50 + 58 = 108 km/h = 30 m/s\nDistance = 110 + 100 = 210 m\nTime = 210 ÷ 30 = 7 seconds",
    "exam": "MTS - 14 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 480,
    "question": "A train increases its regular speed by 12.5% and reaches its destination 20 minutes earlier. What is the actual time taken by the train on the journey?",
    "options": [
      "150 min",
      "180 min",
      "120 min",
      "110 min"
    ],
    "correct": 1,
    "answer": "180 min",
    "solution": "Speed becomes 9/8 times, so time becomes 8/9 of usual\nTime saved = 1/9 of usual time = 20 min\nUsual time = 180 min",
    "exam": "MTS - 14 Nov 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 481,
    "question": "Two trains of lengths 125 m and 175 m respectively are running in the same direction at 40 km/h and 22 km/h respectively. How much time will they take to pass each other completely?",
    "options": [
      "50 sec",
      "12 4/5 sec",
      "55 sec",
      "1 min"
    ],
    "correct": 3,
    "answer": "1 min",
    "solution": "Relative speed = 40 − 22 = 18 km/h = 5 m/s\nDistance = 125 + 175 = 300 m\nTime = 300 ÷ 5 = 60 s = 1 min",
    "exam": "MTS - 14 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 482,
    "question": "A boat can travel at a speed of 28 km/h in still water. If the speed of the stream is 4 km/h, what is the average speed (in km/h) of the boat if it travels 192 km downstream, stops there for one hour and then returns to the starting point?",
    "options": [
      "25.6",
      "28.5",
      "24.8",
      "36.5"
    ],
    "correct": 0,
    "answer": "25.6",
    "solution": "Downstream: 192 ÷ 32 = 6 h; upstream: 192 ÷ 24 = 8 h\nTotal time with 1 h stop = 15 h\nAverage speed = 384 ÷ 15 = 25.6 km/h",
    "exam": "MTS - 14 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 483,
    "question": "A policeman sees a thief at a distance of 100 m and starts chasing him at a speed of 6 m/s while the thief runs at a speed of 5 m/s. What is the distance (in m) covered by the thief when he is caught?",
    "options": [
      "600",
      "400",
      "300",
      "500"
    ],
    "correct": 3,
    "answer": "500",
    "solution": "Relative speed = 6 − 5 = 1 m/s\nTime to catch = 100 ÷ 1 = 100 s\nThief's distance = 5 × 100 = 500 m",
    "exam": "MTS - 14 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 484,
    "question": "Two stations A and B are 1800 km apart. A train starts from A towards B at 7 A.M. at a speed of 100 km/h. Another train starts from B towards A at 8 A.M. on the same day at a speed of 325 km/h. At what time will they cross each other?",
    "options": [
      "3 P.M.",
      "12 P.M.",
      "11 A.M.",
      "9 A.M."
    ],
    "correct": 1,
    "answer": "12 P.M.",
    "solution": "By 8 A.M. the first train covers 100 km; 1700 km remain\nRelative speed = 100 + 325 = 425 km/h\nTime = 1700 ÷ 425 = 4 h → 12 P.M.",
    "exam": "MTS - 14 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 485,
    "question": "Two trains are running in opposite directions at the same speed. The length of each train is 180 m. If they cross each other in 12 seconds, what is the speed of each train (in km/h)?",
    "options": [
      "36",
      "54",
      "63",
      "45"
    ],
    "correct": 1,
    "answer": "54",
    "solution": "Total distance = 180 + 180 = 360 m\nRelative speed = 360 ÷ 12 = 30 m/s = 2v\nv = 15 m/s = 15 × 18/5 = 54 km/h",
    "exam": "MTS - 14 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 486,
    "question": "A thief steals a bike at 12.40 p.m. and drives it at 45 km/h. The theft is discovered at 1 p.m. and the owner sets off in a car at 65 km/h in the direction the thief was heading. The time at which the owner can catch the thief is:",
    "options": [
      "1:45 p.m.",
      "2:00 p.m.",
      "2:10 p.m.",
      "1:30 p.m."
    ],
    "correct": 0,
    "answer": "1:45 p.m.",
    "solution": "Head start = 20 min at 45 km/h = 15 km\nRelative speed = 65 − 45 = 20 km/h\nTime to catch = 15 ÷ 20 = 3/4 h = 45 min\nCaught at 1:45 p.m.",
    "exam": "MTS - 14 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 487,
    "question": "A person sees another person snatching a chain from a lady, at a distance of 300 metres. He starts running and catches the thief by running at 10 km/h after running a total distance of 1.5 km. The speed at which the thief was running was:",
    "options": [
      "8 km/h",
      "9.5 km/h",
      "9 km/h",
      "8.5 km/h"
    ],
    "correct": 0,
    "answer": "8 km/h",
    "solution": "Time taken = 1.5 ÷ 10 = 0.15 h\nThief covered 1.5 − 0.3 = 1.2 km in the same time\nThief's speed = 1.2 ÷ 0.15 = 8 km/h",
    "exam": "MTS - 15 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 488,
    "question": "A runner runs a 300 metres race in 36 seconds. The runner's speed in km/h is:",
    "options": [
      "24",
      "48",
      "30",
      "36"
    ],
    "correct": 2,
    "answer": "30",
    "solution": "Speed = 300 ÷ 36 = 25/3 m/s\nIn km/h = 25/3 × 18/5 = 30 km/h",
    "exam": "MTS - 15 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 489,
    "question": "Three students of class VII participated in a race during a school sports day. In a 1 km race, A wins the race with B by 100 m, and in a 300 m race, B beats C by 50 m. Then in the race of 1 km, with what margin will A beat C?",
    "options": [
      "700 m",
      "250 m",
      "150 m",
      "750 m"
    ],
    "correct": 1,
    "answer": "250 m",
    "solution": "When A runs 1000 m, B runs 900 m\nWhen B runs 300 m, C runs 250 m, so when B runs 900 m, C runs 750 m\nA beats C by 1000 − 750 = 250 m",
    "exam": "MTS - 15 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 490,
    "question": "A thief running at 11 1/2 km/h is chased by a policeman at a speed of 13 1/2 km/h. If the thief is ahead by 900 m, how much time will the policeman take to catch the thief after starting the chase?",
    "options": [
      "22 min 30 sec",
      "4 min 30 sec",
      "18 min",
      "27 min"
    ],
    "correct": 3,
    "answer": "27 min",
    "solution": "Relative speed = 13.5 − 11.5 = 2 km/h\nTime = 0.9 ÷ 2 = 0.45 h\n0.45 × 60 = 27 min",
    "exam": "MTS - 15 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 491,
    "question": "A thief is spotted by a policeman at a distance of 300 m. The policeman chases the thief at a speed of 10 km/h and the thief is running at a speed of 11 km/h. Then the distance between them after 12 minutes is:",
    "options": [
      "200 m",
      "500 m",
      "250 m",
      "100 m"
    ],
    "correct": 1,
    "answer": "500 m",
    "solution": "The thief is faster, so the gap grows at 11 − 10 = 1 km/h\nIn 12 min (1/5 h) the gap grows by 1/5 km = 200 m\nDistance = 300 + 200 = 500 m",
    "exam": "MTS - 15 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 492,
    "question": "Two trains 280 metres and 260 metres long, respectively, are running towards each other on parallel lines, one at the speed of 58 km/hr and another at the speed of 50 km/hr. How much time (in seconds) will they take to cross each other?",
    "options": [
      "15",
      "18",
      "17",
      "12"
    ],
    "correct": 1,
    "answer": "18",
    "solution": "Total length = 280 + 260 = 540 m\nRelative speed = 58 + 50 = 108 km/h = 30 m/s\nTime = 540 ÷ 30 = 18 s",
    "exam": "MTS - 15 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 493,
    "question": "A man on a tour of 400 km travels the first 120 km at 80 km/h and the next 150 km at 75 km/h. If he must spend less than 5 hours in the tour, what is the minimum speed at which he has to travel for the remaining distance?",
    "options": [
      "88.56 km/h",
      "84.72 km/h",
      "86.66 km/h",
      "90.21 km/h"
    ],
    "correct": 2,
    "answer": "86.66 km/h",
    "solution": "Time so far = 120/80 + 150/75 = 1.5 + 2 = 3.5 h\nRemaining distance = 400 − 270 = 130 km in less than 1.5 h\nSpeed must exceed 130 ÷ 1.5 ≈ 86.66 km/h",
    "exam": "MTS - 16 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 494,
    "question": "Ajit walks around a circular field at the speed of two rounds per hour, while Mohit runs around it at the speed of 10 rounds per hour. They start in the same direction from the same point at 6.30 a.m. Find the time at which they cross each other.",
    "options": [
      "06 : 40 : 00",
      "06 : 37 : 50",
      "06 : 37 : 30",
      "06 : 37 : 20"
    ],
    "correct": 2,
    "answer": "06 : 37 : 30",
    "solution": "Relative speed = 10 − 2 = 8 rounds per hour\nMohit gains one full round in 1/8 h = 7.5 min\nThey cross at 6:37:30",
    "exam": "MTS - 16 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 495,
    "question": "A and B are running in the same direction at the speeds of 9 km/h and 3 km/h, respectively, on a circular track of length 27 km. They will meet again after:",
    "options": [
      "4 hours",
      "3.5 hours",
      "4.5 hours",
      "3 hours"
    ],
    "correct": 2,
    "answer": "4.5 hours",
    "solution": "Relative speed = 9 − 3 = 6 km/h\nA must gain one full lap of 27 km\nTime = 27 ÷ 6 = 4.5 hours",
    "exam": "MTS - 16 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 496,
    "question": "A car driver covers a total distance of 120 km. He covers the first 80 km at a uniform speed of 50 km/h and the next 40 km at a uniform speed of 40 km/h. The average speed of the car is:",
    "options": [
      "46 3/13 km/h",
      "46 1/13 km/h",
      "46 2/13 km/h",
      "46 5/13 km/h"
    ],
    "correct": 2,
    "answer": "46 2/13 km/h",
    "solution": "Time = 80/50 + 40/40 = 1.6 + 1 = 2.6 h\nAverage speed = 120 ÷ 2.6 = 600/13\n= 46 2/13 km/h",
    "exam": "MTS - 16 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 497,
    "question": "A thief is fleeing on a straight road in a jeep driving at a speed of 9 m/s. He is being pursued by a police officer riding a motorbike at a speed of 10 m/s. How long would it take the police officer to catch the thief if the distance between the jeep and the motorbike at that instant is 100 m?",
    "options": [
      "95 s",
      "98 s",
      "100 s",
      "102 s"
    ],
    "correct": 2,
    "answer": "100 s",
    "solution": "Relative speed = 10 − 9 = 1 m/s\nTime = 100 ÷ 1 = 100 s",
    "exam": "MTS - 16 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 498,
    "question": "A train travels at a speed of 120 km/h. How many metres will it travel in 60 minutes?",
    "options": [
      "140000",
      "120000",
      "145000",
      "135000"
    ],
    "correct": 1,
    "answer": "120000",
    "solution": "60 minutes = 1 hour, so distance = 120 km\n120 km = 120 × 1000 = 120000 m",
    "exam": "MTS - 16 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 499,
    "question": "Rajneesh drove his car at a speed of 99 km/h for 2 hours and then he took a rest for one hour. Then, he further drove for 3 hours at a speed of 60 km/h. What was Rajneesh's average speed (in km/h) during his entire journey?",
    "options": [
      "69",
      "65",
      "67",
      "63"
    ],
    "correct": 3,
    "answer": "63",
    "solution": "Distance = 99 × 2 + 60 × 3 = 198 + 180 = 378 km\nTotal time including rest = 2 + 1 + 3 = 6 h\nAverage speed = 378 ÷ 6 = 63 km/h",
    "exam": "MTS - 16 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 500,
    "question": "A man's average driving speed for 9 hours is 88 km/hr. During the first five hours of his journey, he drove at 74 km/hr, and last two hours he drove at 82 km/hr. What was his average speed (in km/hr) for the sixth and the seventh hour?",
    "options": [
      "120",
      "101",
      "92",
      "129"
    ],
    "correct": 3,
    "answer": "129",
    "solution": "Total distance = 9 × 88 = 792 km\nFirst 5 h = 370 km, last 2 h = 164 km\n6th and 7th hours = 792 − 534 = 258 km\nAverage speed = 258 ÷ 2 = 129 km/hr",
    "exam": "MTS - 17 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 501,
    "question": "A policeman saw a thief at a distance of 800 m. When the policeman started chasing the thief, the thief started running. If the ratio of the speeds of the policeman to the thief is 3 : 2, then the distance travelled by the policeman to catch the thief is:",
    "options": [
      "2.4 km",
      "2 km",
      "3.2 km",
      "1.6 km"
    ],
    "correct": 0,
    "answer": "2.4 km",
    "solution": "Let speeds be 3x and 2x; gap closes at x\nIn the same time the policeman covers 3 times the gap\nDistance = 3 × 800 = 2400 m = 2.4 km",
    "exam": "MTS - 17 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 502,
    "question": "It takes 15 seconds for a 375 m long train to pass a pole. How long will it take to pass a 975 m long platform?",
    "options": [
      "60 seconds",
      "90 seconds",
      "54 seconds",
      "72 seconds"
    ],
    "correct": 2,
    "answer": "54 seconds",
    "solution": "Speed = 375 ÷ 15 = 25 m/s\nDistance to pass platform = 375 + 975 = 1350 m\nTime = 1350 ÷ 25 = 54 s",
    "exam": "MTS - 17 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 503,
    "question": "A thief steals a bike at 10:30 am and drives it at 50 km/hr. The theft is discovered after half an hour, and the bike owner starts to chase him on another bike at 60 km/hr. The time at which the thief is caught is:",
    "options": [
      "12:30 pm",
      "1:00 pm",
      "2:30 pm",
      "1:30 pm"
    ],
    "correct": 3,
    "answer": "1:30 pm",
    "solution": "Head start in 30 min = 50 × 0.5 = 25 km (chase starts at 11:00 am)\nRelative speed = 60 − 50 = 10 km/hr\nTime to catch = 25 ÷ 10 = 2.5 h\nCaught at 11:00 am + 2.5 h = 1:30 pm",
    "exam": "MTS - 17 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 504,
    "question": "A thief is noticed by a policeman from a distance of 450 m. The thief starts running and the policeman chases him. The thief and the policeman run at the rate of 10 1/2 km/h and 12 1/2 km/h, respectively. What will be the distance between them after 3 minutes?",
    "options": [
      "200 m",
      "100 m",
      "350 m",
      "150 m"
    ],
    "correct": 2,
    "answer": "350 m",
    "solution": "Relative speed = 12.5 − 10.5 = 2 km/h = 2000/60 m per minute\nGap closed in 3 min = 100 m\nDistance left = 450 − 100 = 350 m",
    "exam": "MTS - 17 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 505,
    "question": "A thief is noticed by a policeman from a distance of 150 m. The thief starts running, and the policeman chases him. The thief and the policeman run at the rate of 8 m/s and 10 m/s, respectively. Find the distance travelled by the thief before being caught.",
    "options": [
      "600 m",
      "700 m",
      "500 m",
      "550 m"
    ],
    "correct": 0,
    "answer": "600 m",
    "solution": "Relative speed = 10 − 8 = 2 m/s\nTime to catch = 150 ÷ 2 = 75 s\nThief's distance = 8 × 75 = 600 m",
    "exam": "MTS - 17 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 506,
    "question": "A thief is spotted by a policeman from a distance of 400 metres. When the policeman starts to chase, the thief also starts running. If the speed of the thief is 18 km/h and that of the policeman 20 km/h, then how far would the thief have run before he is overtaken?",
    "options": [
      "2.5 km",
      "9 km",
      "1.8 km",
      "3.6 km"
    ],
    "correct": 3,
    "answer": "3.6 km",
    "solution": "Relative speed = 20 − 18 = 2 km/h\nTime = 0.4 ÷ 2 = 0.2 h\nThief's distance = 18 × 0.2 = 3.6 km",
    "exam": "MTS - 18 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 507,
    "question": "Two bicycle riders started at speeds of 7 m/sec and 8 m/sec on a circular path in opposite directions from the same point. If the circumference of the circle is 300 m, then in what time will they first meet?",
    "options": [
      "12 sec",
      "30 sec",
      "20 sec",
      "24 sec"
    ],
    "correct": 2,
    "answer": "20 sec",
    "solution": "Opposite directions, so relative speed = 7 + 8 = 15 m/s\nTime to first meet = 300 ÷ 15 = 20 s",
    "exam": "MTS - 18 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 508,
    "question": "A and B start running simultaneously, around a circular track of 1200 m, in the same direction, at a speed of 8 m/s and 12 m/s, respectively. A and B will meet at the starting point for the first time after:",
    "options": [
      "300 s",
      "150 s",
      "100 s",
      "80 s"
    ],
    "correct": 0,
    "answer": "300 s",
    "solution": "A's lap time = 1200 ÷ 8 = 150 s\nB's lap time = 1200 ÷ 12 = 100 s\nFirst meeting at start = LCM(150, 100) = 300 s",
    "exam": "MTS - 18 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 509,
    "question": "A thief is running away on a straight road on a bike moving at the speed of 28 m/s. A policeman chases him in a car moving at the speed of 30 m/s. If the instantaneous separation of the bike from the car is 400 m, how long will it take for the policeman to catch the thief?",
    "options": [
      "200 seconds",
      "100 seconds",
      "300 seconds",
      "150 seconds"
    ],
    "correct": 0,
    "answer": "200 seconds",
    "solution": "Relative speed = 30 − 28 = 2 m/s\nTime = 400 ÷ 2 = 200 s",
    "exam": "MTS - 18 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 510,
    "question": "How many seconds will a boy take to run one complete round around a square field of side 38 metres, if he runs at a speed of 6 km/h?",
    "options": [
      "61.2",
      "50.1",
      "91.2",
      "71.2"
    ],
    "correct": 2,
    "answer": "91.2",
    "solution": "Perimeter = 4 × 38 = 152 m\n6 km/h = 6 × 5/18 = 5/3 m/s\nTime = 152 ÷ 5/3 = 91.2 s",
    "exam": "MTS - 18 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 511,
    "question": "A person walks along a rectangular field, whose dimensions are 6 km long and 3 km wide. For the first 1 hour, he walks at a speed of 2 km/hr. After 1 hour, he increases his speed to 4 km/hr. Next 1 hour, his speed is decreased to 2 km/hr. For the next 1 hour, he increases his speed to 4 km/hr. Find his average speed (in km/hr).",
    "options": [
      "2",
      "4",
      "3",
      "5"
    ],
    "correct": 2,
    "answer": "3",
    "solution": "Distance = 2 + 4 + 2 + 4 = 12 km (the full perimeter 2 × (6 + 3) = 18 km is not needed)\nTime = 4 hours\nAverage speed = 12 ÷ 4 = 3 km/hr",
    "exam": "MTS - 18 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 512,
    "question": "Ravi goes to college from his village at the speed of 5 km/h and returns at the speed of 4 km/h. If he takes 9 hours in all, find the distance (in km) between the village and the college.",
    "options": [
      "18",
      "20",
      "9",
      "40"
    ],
    "correct": 1,
    "answer": "20",
    "solution": "Let distance = d km.\nd/5 + d/4 = 9 → 9d/20 = 9\nd = 20 km",
    "exam": "MTS - 1 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 513,
    "question": "Two trains running towards each other on parallel tracks, at speeds of 45 km/hr and 51 km/hr, take 21 seconds to cross each other. If the length of one train is 290 m, then the length (in m) of the other train is:",
    "options": [
      "250",
      "230",
      "290",
      "270"
    ],
    "correct": 3,
    "answer": "270",
    "solution": "Relative speed = 45 + 51 = 96 km/h = 96 × 5/18 = 80/3 m/s\nTotal length = 80/3 × 21 = 560 m\nOther train = 560 − 290 = 270 m",
    "exam": "MTS - 1 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 514,
    "question": "A 725 m long train passes through a 235 m long tunnel in 48 sec. Find the speed of the train.",
    "options": [
      "82 km/h",
      "54 km/h",
      "66 km/h",
      "72 km/h"
    ],
    "correct": 3,
    "answer": "72 km/h",
    "solution": "Distance = 725 + 235 = 960 m\nSpeed = 960 ÷ 48 = 20 m/s\n20 × 18/5 = 72 km/h",
    "exam": "MTS - 1 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 515,
    "question": "A train travelling at a speed of 60 km/h leaves station A at 7:00 a.m. and another train travelling at a speed of 84 km/h starts from station A at 9:30 a.m. in the same direction on a parallel track. At what distance (in km) from station A and after how many hours of travel of the second train will they be together? Express your answer in the same order.",
    "options": [
      "375, 6.25",
      "693, 8.25",
      "525, 6.25",
      "495, 8.25"
    ],
    "correct": 2,
    "answer": "525, 6.25",
    "solution": "Head start of first train = 60 × 2.5 = 150 km\nRelative speed = 84 − 60 = 24 km/h\nTime = 150 ÷ 24 = 6.25 hours\nDistance = 84 × 6.25 = 525 km",
    "exam": "MTS - 1 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 516,
    "question": "A boat can travel at a speed of 42 km/hr in still water. If the speed of the stream is 3 km/hr, how much time (in hours and minutes) will be taken by the boat to go 157.5 km downstream, and then 78 km upstream?",
    "options": [
      "6 h 20 min",
      "7 h 25 min",
      "4 h 45 min",
      "5 h 30 min"
    ],
    "correct": 3,
    "answer": "5 h 30 min",
    "solution": "Downstream speed = 45 km/h → 157.5 ÷ 45 = 3.5 h\nUpstream speed = 39 km/h → 78 ÷ 39 = 2 h\nTotal = 5.5 h = 5 h 30 min",
    "exam": "MTS - 21 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 517,
    "question": "One train is moving at twice the speed of a second train. The lengths of the trains are equal. The ratio of the time taken by these trains to cross each other when moving in the same direction and in opposite directions, respectively, is:",
    "options": [
      "3:2",
      "3:1",
      "1:3",
      "2:3"
    ],
    "correct": 1,
    "answer": "3:1",
    "solution": "Speeds 2v and v; distance is the same both ways\nSame direction relative speed = v; opposite = 3v\nTime ratio = 1/v : 1/(3v) = 3 : 1",
    "exam": "MTS - 21 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 518,
    "question": "Raghav covers a distance of 45 km in 1 hour 40 minutes. Assuming he maintains a constant speed throughout his journey, what is Raghav's speed (in m/s)?",
    "options": [
      "6",
      "7.2",
      "7.5",
      "9"
    ],
    "correct": 2,
    "answer": "7.5",
    "solution": "Distance = 45000 m\nTime = 100 min = 6000 s\nSpeed = 45000 ÷ 6000 = 7.5 m/s",
    "exam": "MTS - 21 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 519,
    "question": "Distance between A and B is 1200 km. If they start moving towards each other at same time, they will meet in 24 hrs. If A starts 10 hrs after B, then they will meet after another 20 hrs. What are their respective speeds?",
    "options": [
      "25 km/h, 35 km/h",
      "30 km/h, 20 km/h",
      "35 km/h, 25 km/h",
      "40 km/h, 25 km/h"
    ],
    "correct": 1,
    "answer": "30 km/h, 20 km/h",
    "solution": "a + b = 1200 ÷ 24 = 50\nB runs 30 h and A runs 20 h: 30b + 20a = 1200\n20(a + b) + 10b = 1200 → 1000 + 10b = 1200 → b = 20\na = 30, so speeds are 30 km/h and 20 km/h",
    "exam": "MTS - 21 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 520,
    "question": "Geeta went to her home town at a distance of 270 km from her house. She started her journey at 10:00 a.m. and reached the destination at 02:00 p.m. by travelling 20 km by cab at a speed of 60 km/h and 240 km by train running at a speed of 80 km/h. She covered the remaining distance by an auto to reach her place. What was the speed of the auto?",
    "options": [
      "15 km/h",
      "20 km/h",
      "18 km/h",
      "4 km/h"
    ],
    "correct": 0,
    "answer": "15 km/h",
    "solution": "Total time = 4 h\nCab = 20/60 = 1/3 h; train = 240/80 = 3 h\nAuto: 10 km in 4 − 3 − 1/3 = 2/3 h\nSpeed = 10 ÷ 2/3 = 15 km/h",
    "exam": "MTS - 21 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 521,
    "question": "On a 200-m-long circular track, two people start from the same point, at the same time, at speeds of 12 km/h and 15 km/h, respectively. After how much time will they meet again for the first time if they are running in the same direction?",
    "options": [
      "220 seconds",
      "200 seconds",
      "240 seconds",
      "180 seconds"
    ],
    "correct": 2,
    "answer": "240 seconds",
    "solution": "Relative speed = 3 km/h = 3 × 5/18 = 5/6 m/s\nTime to gain one lap = 200 ÷ 5/6\n= 240 seconds",
    "exam": "MTS - 21 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 522,
    "question": "During the evening patrolling, a policeman noticed a thief snatching a lady's mobile phone at a distance of 200 m. The thief starts running at a speed of 15 km/hr. If the policeman is chasing him at a speed of 16 km/hr, then the time taken to catch the thief is:",
    "options": [
      "30 minutes",
      "18 minutes",
      "12 minutes",
      "24 minutes"
    ],
    "correct": 2,
    "answer": "12 minutes",
    "solution": "Relative speed = 16 − 15 = 1 km/h\nGap = 0.2 km\nTime = 0.2 h = 12 minutes",
    "exam": "MTS - 22 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 523,
    "question": "A person has to cover a distance of 8 km in 1 hour. If he covers one-fourth of the distance in one-third of the total time, then what should his speed (in km/h) be to cover the remaining distance in the remaining time so that the person reaches the destination exactly on time?",
    "options": [
      "9",
      "8",
      "7",
      "6"
    ],
    "correct": 0,
    "answer": "9",
    "solution": "Covered 2 km in 20 min\nRemaining 6 km in 40 min = 2/3 h\nSpeed = 6 ÷ 2/3 = 9 km/h",
    "exam": "MTS - 22 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 524,
    "question": "Walking at a speed of 5.4 km/h, Rohit takes 40 minutes to reach his school from his home. What time will he take if he walks 8 km/h?",
    "options": [
      "23 minutes",
      "24 minutes",
      "27 minutes",
      "25 minutes"
    ],
    "correct": 2,
    "answer": "27 minutes",
    "solution": "Distance = 5.4 × 40/60 = 3.6 km\nTime at 8 km/h = 3.6 ÷ 8 = 0.45 h\n= 27 minutes",
    "exam": "MTS - 22 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 525,
    "question": "Ravi walks a circular track of 1680 m in circumference. If the speed of Ravi is 140 m/min, then the time to cover one round is equal to:",
    "options": [
      "8 min",
      "14 min",
      "12 min",
      "10 min"
    ],
    "correct": 2,
    "answer": "12 min",
    "solution": "Time = distance ÷ speed\n= 1680 ÷ 140 = 12 min",
    "exam": "MTS - 22 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 526,
    "question": "A train 315 m long is running at a speed of 54 km/h. What time will it take to cross a pole on its route?",
    "options": [
      "18 s",
      "20 s",
      "21 s",
      "19 s"
    ],
    "correct": 2,
    "answer": "21 s",
    "solution": "54 km/h = 54 × 5/18 = 15 m/s\nTime = 315 ÷ 15 = 21 s",
    "exam": "MTS - 22 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 527,
    "question": "A boat is rowed down along a river 21 km in 3 hours and against a river 14 km in 7 hours. Find the speed of the boat and the river.",
    "options": [
      "6.4 km/h and 4.6 km/h",
      "3.2 km/h and 4.8 km/h",
      "2.6 km/h and 4.8 km/h",
      "4.5 km/h and 2.5 km/h"
    ],
    "correct": 3,
    "answer": "4.5 km/h and 2.5 km/h",
    "solution": "Downstream = 21 ÷ 3 = 7 km/h, upstream = 14 ÷ 7 = 2 km/h\nBoat = (7 + 2)/2 = 4.5 km/h\nRiver = (7 − 2)/2 = 2.5 km/h",
    "exam": "MTS - 23 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 528,
    "question": "A train moving at the same speed passes two bridges of length 900 m and 486 m in 110 seconds and 70 seconds, respectively. The length of the train (in m) is:",
    "options": [
      "283.5",
      "253.8",
      "225.7",
      "238.5"
    ],
    "correct": 3,
    "answer": "238.5",
    "solution": "Speed = (900 − 486) ÷ (110 − 70) = 414 ÷ 40 = 10.35 m/s\nTrain + 486 = 10.35 × 70 = 724.5\nLength = 724.5 − 486 = 238.5 m",
    "exam": "MTS - 23 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 529,
    "question": "The speed of a car is 81 km/hr. The distance covered by the car in 24 seconds is:",
    "options": [
      "280 m",
      "270 m",
      "560 m",
      "540 m"
    ],
    "correct": 3,
    "answer": "540 m",
    "solution": "81 km/h = 81 × 5/18 = 22.5 m/s\nDistance = 22.5 × 24 = 540 m",
    "exam": "MTS - 23 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 530,
    "question": "The speed of a boat in still water is 12 km/h and the stream flows at a speed of 3 km/h. The distance travelled in the boat downstream in 24 minutes is:",
    "options": [
      "7 km",
      "4 km",
      "5 km",
      "6 km"
    ],
    "correct": 3,
    "answer": "6 km",
    "solution": "Downstream speed = 12 + 3 = 15 km/h\n24 minutes = 0.4 h\nDistance = 15 × 0.4 = 6 km",
    "exam": "MTS - 23 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 531,
    "question": "Suman travels the first 330 km by train at a speed of 110 km/hr and the next 165 km by bus at 55 km/hr. Ignoring the buffer time between different modes of travel, the average speed (in km/hr) for her tour was:",
    "options": [
      "90",
      "85.5",
      "79 1/3",
      "82 1/2"
    ],
    "correct": 3,
    "answer": "82 1/2",
    "solution": "Train time = 330 ÷ 110 = 3 h, bus time = 165 ÷ 55 = 3 h\nTotal distance = 495 km, total time = 6 h\nAverage speed = 495 ÷ 6 = 82.5 km/h",
    "exam": "MTS - 23 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 532,
    "question": "If the speed of a boat going downstream is 40 km/h and its speed going upstream is 20 km/h, then find the speed of the stream (in km/h).",
    "options": [
      "15",
      "10",
      "40",
      "20"
    ],
    "correct": 1,
    "answer": "10",
    "solution": "Stream speed = (downstream − upstream) ÷ 2\n= (40 − 20) ÷ 2 = 10 km/h",
    "exam": "MTS - 23 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 533,
    "question": "Tannish travels from A to B at a speed of 20 km/h, from B to C at 15 km/h and from C to D at 30 km/h. If AB = BC = CD, then find Tannish's average speed for the whole journey.",
    "options": [
      "22 km/h",
      "19 km/h",
      "20 km/h",
      "21 km/h"
    ],
    "correct": 2,
    "answer": "20 km/h",
    "solution": "Let each part be 60 km\nTimes = 3 h + 4 h + 2 h = 9 h\nAverage speed = 180 ÷ 9 = 20 km/h",
    "exam": "MTS - 28 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 534,
    "question": "A man riding his bike covers 960 m in 64 sec. What is his speed in km/hr?",
    "options": [
      "64",
      "15",
      "54",
      "50"
    ],
    "correct": 2,
    "answer": "54",
    "solution": "Speed = 960 ÷ 64 = 15 m/s\n15 × 18/5 = 54 km/h",
    "exam": "MTS - 28 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 535,
    "question": "A car covers the first 12 km distance at a speed of 30 km per hour, the next 15 km distance at a speed of 45 km/h and the next 20 km distance at a speed of 60 km/h. Find the average speed of the car.",
    "options": [
      "44 1/16 km/h",
      "39 2/19 km/h",
      "47 3/26 km/h",
      "33 1/17 km/h"
    ],
    "correct": 0,
    "answer": "44 1/16 km/h",
    "solution": "Times: 12/30 = 2/5 h, 15/45 = 1/3 h, 20/60 = 1/3 h\nTotal time = 16/15 h, total distance = 47 km\nAverage speed = 47 × 15/16 = 705/16 = 44 1/16 km/h",
    "exam": "MTS - 28 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 536,
    "question": "A 735 m long train passes through a 225 m long tunnel in 48 sec. Find the speed of the train.",
    "options": [
      "72 km/h",
      "82 km/h",
      "54 km/h",
      "66 km/h"
    ],
    "correct": 0,
    "answer": "72 km/h",
    "solution": "Distance = 735 + 225 = 960 m\nSpeed = 960 ÷ 48 = 20 m/s\n20 × 18/5 = 72 km/h",
    "exam": "MTS - 28 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 537,
    "question": "A motor car starts with a speed of 60 km/h and increases its speed after every two hours by 15 km/h. In how much time will it cover a distance of 450 km?",
    "options": [
      "5 hours",
      "6 hours",
      "2 hours",
      "9 hours"
    ],
    "correct": 1,
    "answer": "6 hours",
    "solution": "First 2 h at 60 km/h = 120 km\nNext 2 h at 75 km/h = 150 km (total 270 km)\nNext 2 h at 90 km/h = 180 km (total 450 km)\nTime = 6 hours",
    "exam": "MTS - 28 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 538,
    "question": "In a circular race of 1100 m, P and Q start from the same point, at the same time and at speeds of 36 km/h and 63 km/h, respectively. When will they meet again for the first time on the track if they are running in the opposite direction?",
    "options": [
      "27 s",
      "20 s",
      "10 s",
      "40 s"
    ],
    "correct": 3,
    "answer": "40 s",
    "solution": "Opposite directions: relative speed = 36 + 63 = 99 km/h\n99 × 5/18 = 27.5 m/s\nTime = 1100 ÷ 27.5 = 40 s",
    "exam": "MTS - 28 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 539,
    "question": "A car travels at a uniform speed of 45 km/h for 210 km and then travels for 420 km at a uniform speed of 70 km/h. What is the average speed of the car during the entire journey?",
    "options": [
      "63 1/16 km/h",
      "59 5/16 km/h",
      "63 5/16 km/h",
      "59 1/16 km/h"
    ],
    "correct": 3,
    "answer": "59 1/16 km/h",
    "solution": "Time 1 = 210 ÷ 45 = 14/3 h; time 2 = 420 ÷ 70 = 6 h\nTotal time = 32/3 h, total distance = 630 km\nAverage speed = 630 × 3/32 = 945/16 = 59 1/16 km/h",
    "exam": "MTS - 29 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 540,
    "question": "P and Q walk along a circular track in opposite directions. P completes two rounds of the track in 1 minute and Q completes three rounds of the track in the same time. They start from the same point and walk for 2 minutes. How many times will they meet on the track between start time and end time?",
    "options": [
      "11",
      "8",
      "10",
      "9"
    ],
    "correct": 3,
    "answer": "9",
    "solution": "Opposite directions: together they cover 2 + 3 = 5 rounds per minute.\nThey meet once per combined round: 10 meetings in 2 minutes.\nThe 10th meeting is at the end instant (both back at the start point), so it is not between start and end.\nMeetings in between = 9",
    "exam": "MTS - 29 Oct 2024 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 541,
    "question": "On a circular race track of 2500 m, Sahil and Reena are running in the same direction at speeds of 27 km/h and 45 km/h, respectively. After how much time will they meet each other for the first time?",
    "options": [
      "500 seconds",
      "530 seconds",
      "480 seconds",
      "450 seconds"
    ],
    "correct": 0,
    "answer": "500 seconds",
    "solution": "Same direction: relative speed = 45 − 27 = 18 km/h = 5 m/s\nTime = 2500 ÷ 5 = 500 seconds",
    "exam": "MTS - 29 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 542,
    "question": "Two trains of lengths 108 metre and 112 metre are running at speeds of 45 km/h and 54 km/h, respectively, towards each other on parallel tracks. In how many seconds will they cross each other?",
    "options": [
      "8 seconds",
      "9 seconds",
      "12 seconds",
      "10 seconds"
    ],
    "correct": 0,
    "answer": "8 seconds",
    "solution": "Relative speed = 45 + 54 = 99 km/h = 27.5 m/s\nDistance = 108 + 112 = 220 m\nTime = 220 ÷ 27.5 = 8 seconds",
    "exam": "MTS - 29 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 543,
    "question": "In a circular race of 1 km, two persons X and Y start with the speed of 9 km/h and 18 km/h, respectively, at the same time from the same point. When will they meet for the first time at the starting point when running in the same direction?",
    "options": [
      "240 sec",
      "360 sec",
      "180 sec",
      "400 sec"
    ],
    "correct": 3,
    "answer": "400 sec",
    "solution": "X: 9 km/h = 2.5 m/s → one lap in 1000 ÷ 2.5 = 400 s\nY: 18 km/h = 5 m/s → one lap in 200 s\nMeet at start after LCM(400, 200) = 400 sec",
    "exam": "MTS - 29 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 544,
    "question": "Two athletes X and Y are jogging on a circular path whose circumference is 500 m. Athlete X jogs at a speed of 18 km/h and Y jogs at 9 km/h, jogging in opposite directions. The time at which they will meet for the first time is:",
    "options": [
      "50 s",
      "200 s",
      "66.66 s",
      "27.77 s"
    ],
    "correct": 2,
    "answer": "66.66 s",
    "solution": "Opposite directions: relative speed = 18 + 9 = 27 km/h = 7.5 m/s\nTime = 500 ÷ 7.5 ≈ 66.66 s",
    "exam": "MTS - 29 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 545,
    "question": "If a man takes 36 minutes to cover a certain distance at a speed of 6 km/h, then the distance covered by him is:",
    "options": [
      "2.5 km",
      "2 km",
      "3.6 km",
      "3 km"
    ],
    "correct": 2,
    "answer": "3.6 km",
    "solution": "36 minutes = 0.6 h\nDistance = 6 × 0.6 = 3.6 km",
    "exam": "MTS - 30 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 546,
    "question": "A speed of 16 km/h is the same as: (Up to 1 place of decimal)",
    "options": [
      "4.4 m/sec",
      "8 m/sec",
      "2 m/sec",
      "8.4 m/sec"
    ],
    "correct": 0,
    "answer": "4.4 m/sec",
    "solution": "km/h to m/s: multiply by 5/18\n16 × 5/18 = 4.44 ≈ 4.4 m/sec",
    "exam": "MTS - 30 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 547,
    "question": "A man travelled from Tirupati to Tirumala at the speed of 20 km/h and walked back at the speed of 4 km/h. If the whole journey took 24 hours, then find the distance (in km) between Tirumala and Tirupati.",
    "options": [
      "25",
      "80",
      "30",
      "20"
    ],
    "correct": 1,
    "answer": "80",
    "solution": "d/20 + d/4 = 24\n(d + 5d)/20 = 24 → 6d = 480\nd = 80 km",
    "exam": "MTS - 30 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 548,
    "question": "A policeman sees a thief at a distance of 50 m and starts chasing him at a speed of 7 m/s, while the thief runs at a speed of 5 m/s. What is the distance (in m) covered by the thief when he is caught?",
    "options": [
      "125",
      "100",
      "175",
      "150"
    ],
    "correct": 0,
    "answer": "125",
    "solution": "Relative speed = 7 − 5 = 2 m/s\nTime to catch = 50 ÷ 2 = 25 s\nThief's distance = 5 × 25 = 125 m",
    "exam": "MTS - 30 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 549,
    "question": "A thief is noticed by a policeman from a distance of 400 m. The thief starts running at a speed of 8 km/h and the policeman chases him at a speed of 9 km/h. What is the distance between them after 18 minutes?",
    "options": [
      "100 m",
      "150 m",
      "200 m",
      "300 m"
    ],
    "correct": 0,
    "answer": "100 m",
    "solution": "Relative speed = 9 − 8 = 1 km/h\nGap closed in 18 min = 1000 × 18/60 = 300 m\nRemaining gap = 400 − 300 = 100 m",
    "exam": "MTS - 30 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 550,
    "question": "A thief saw a policeman, and he started running at a speed of 18 m/s. After 12 seconds, the policeman starts running behind the thief at a certain speed. If the policeman covered 864 meters distance to reach the thief, then the speed (in m/s) of the policeman is:",
    "options": [
      "15",
      "30",
      "24",
      "28"
    ],
    "correct": 2,
    "answer": "24",
    "solution": "Head start = 18 × 12 = 216 m\nThief runs 864 − 216 = 648 m while being chased, taking 648 ÷ 18 = 36 s\nPoliceman's speed = 864 ÷ 36 = 24 m/s",
    "exam": "MTS - 30 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 551,
    "question": "Two trains, 148 m and 152 m long, are running towards each other on parallel lines at 62 km/h and 46 km/h, respectively. In what time will they be clear of each other from the moment they meet?",
    "options": [
      "10 sec",
      "5 sec",
      "15 sec",
      "20 sec"
    ],
    "correct": 0,
    "answer": "10 sec",
    "solution": "Relative speed = 62 + 46 = 108 km/h = 30 m/s\nTotal length = 148 + 152 = 300 m\nTime = 300 ÷ 30 = 10 s",
    "exam": "MTS - 30 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 552,
    "question": "A policeman chases a thief. The speed of the policeman and thief are 10 kmph and 8 kmph, respectively. If the policeman started 15 minutes late, find the time taken by the policeman to catch the thief.",
    "options": [
      "60 minutes",
      "15 minutes",
      "45 minutes",
      "30 minutes"
    ],
    "correct": 0,
    "answer": "60 minutes",
    "solution": "Thief's lead = 8 × 15/60 = 2 km\nRelative speed = 10 − 8 = 2 km/h\nTime = 2 ÷ 2 = 1 hour = 60 minutes",
    "exam": "MTS - 30 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 553,
    "question": "A policeman follows a thief who is 150 metres ahead of him, and they run at the speed of 6 km/h and 5 km/h, respectively. What distance does the policeman cover to catch up with the thief?",
    "options": [
      "870 metres",
      "880 metres",
      "890 metres",
      "900 metres"
    ],
    "correct": 3,
    "answer": "900 metres",
    "solution": "Relative speed = 1 km/h\nTime to close 0.15 km = 0.15 h\nPoliceman's distance = 6 × 0.15 = 0.9 km = 900 m",
    "exam": "MTS - 30 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 554,
    "question": "The speed of a boat in still water is 13 km/h and the speed of the stream is 4 km/h. How much more time will it take in going upstream than in going downstream a distance of 68 km? (Correct to the nearest minute)",
    "options": [
      "3 h 33 min",
      "3 h 30 min",
      "2 h 55 min",
      "3 h 50 min"
    ],
    "correct": 0,
    "answer": "3 h 33 min",
    "solution": "Upstream speed = 9 km/h, time = 68/9 h ≈ 7 h 33 min\nDownstream speed = 17 km/h, time = 4 h\nDifference ≈ 3 h 33 min",
    "exam": "MTS - 30 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 555,
    "question": "In a circular race of 1500 m, P and Q start from the same point and at the same time, at speeds of 20 km/h and 35 km/h, respectively. After what time will they meet for the first time on the track if they are running in the same direction?",
    "options": [
      "840 sec",
      "640 sec",
      "360 sec",
      "340 sec"
    ],
    "correct": 2,
    "answer": "360 sec",
    "solution": "Relative speed = 35 − 20 = 15 km/h = 25/6 m/s\nThey meet when Q gains one full lap of 1500 m.\nTime = 1500 ÷ (25/6) = 360 s",
    "exam": "MTS - 30 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 556,
    "question": "How many seconds does Tiwari take to cover a distance of 600 m if he runs at a speed of 10 km/h?",
    "options": [
      "216",
      "200",
      "205",
      "212"
    ],
    "correct": 0,
    "answer": "216",
    "solution": "10 km/h = 10 × 5/18 = 25/9 m/s\nTime = 600 ÷ (25/9) = 216 s",
    "exam": "MTS - 4 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 557,
    "question": "A cyclist covers a distance of 2.5 km in 4 minutes 10 seconds. How long will he take to cover a distance of 12 km at the same speed?",
    "options": [
      "12 minutes",
      "10 minutes",
      "11 minutes",
      "20 minutes"
    ],
    "correct": 3,
    "answer": "20 minutes",
    "solution": "2.5 km takes 250 s, so 1 km takes 100 s\n12 km takes 1200 s = 20 minutes",
    "exam": "MTS - 4 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 558,
    "question": "A man on a tour travels the first 120 km at 48 km/h and the next 120 km at 80 km/h. The average speed for the first 240 km of the tour is:",
    "options": [
      "66 km/h",
      "64 km/h",
      "60 km/h",
      "72 km/h"
    ],
    "correct": 2,
    "answer": "60 km/h",
    "solution": "Time = 120/48 + 120/80 = 2.5 + 1.5 = 4 h\nAverage speed = 240 ÷ 4 = 60 km/h",
    "exam": "MTS - 4 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 559,
    "question": "Two trains are running in opposite directions at the same speed. If the length of each train is 150 m and they cross each other in 15 sec, find the speed of each train (in km/hr).",
    "options": [
      "18",
      "36",
      "42",
      "24"
    ],
    "correct": 1,
    "answer": "36",
    "solution": "Total distance = 150 + 150 = 300 m\nRelative speed = 300/15 = 20 m/s = 2v\nv = 10 m/s = 10 × 18/5 = 36 km/hr",
    "exam": "MTS - 4 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 560,
    "question": "A train travelling at a speed of 36 km/h crosses a pole in 24 sec. What is the length of the train?",
    "options": [
      "300 m",
      "240 m",
      "30 m",
      "1.5 m"
    ],
    "correct": 1,
    "answer": "240 m",
    "solution": "36 km/h = 10 m/s\nLength = 10 × 24 = 240 m",
    "exam": "MTS - 4 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 561,
    "question": "An athlete crosses 1950 m distance in 13 minutes. What is his speed in km/hr?",
    "options": [
      "9",
      "6",
      "7",
      "8"
    ],
    "correct": 0,
    "answer": "9",
    "solution": "Speed = 1950/13 = 150 m per minute\n= 150 × 60 = 9000 m per hour = 9 km/hr",
    "exam": "MTS - 5 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 562,
    "question": "A policeman can catch a thief in fifteen minutes when the distance between them is 2 km. If the policeman starts chasing the thief at 9:00 a.m. and he catches the thief at 9:40 a.m., what was the initial distance between the thief and the policeman?",
    "options": [
      "8/3 km",
      "11/3 km",
      "16/3 km",
      "22/3 km"
    ],
    "correct": 2,
    "answer": "16/3 km",
    "solution": "Relative speed = 2 km in 15 min = 8 km/h\nChase time = 40 min = 2/3 h\nDistance = 8 × 2/3 = 16/3 km",
    "exam": "MTS - 5 Nov 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 563,
    "question": "A policeman notices a thief from a distance of 220 m. He chases the thief when he started running the moment he saw the police. The thief and policeman run at the rate of 9 km/h and 11 km/h respectively. How much distance policeman has to cover for catching the thief?",
    "options": [
      "1.48 km",
      "1.21 km",
      "0.98 km",
      "0.86 km"
    ],
    "correct": 1,
    "answer": "1.21 km",
    "solution": "Relative speed = 11 − 9 = 2 km/h\nTime to close 0.22 km = 0.22/2 = 0.11 h\nPoliceman's distance = 11 × 0.11 = 1.21 km",
    "exam": "MTS - 5 Nov 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 564,
    "question": "A and B start running on a circular race track whose length is 3240 m. A and B start from the same point and at the same time, but in opposite directions. If A runs at a speed of 10 m/s and they cross each other 3 minutes after they start running, then what is B's speed (in m/s)?",
    "options": [
      "9",
      "8",
      "7.5",
      "8.5"
    ],
    "correct": 1,
    "answer": "8",
    "solution": "Together they cover 3240 m in 180 s\nSum of speeds = 3240/180 = 18 m/s\nB = 18 − 10 = 8 m/s",
    "exam": "MTS - 5 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 565,
    "question": "A thief is 150 metres away from a policeman. If the speed of the thief is 93 km/h and the speed of the policeman is 108 km/h, then the time taken by the policeman to catch the thief is:",
    "options": [
      "32 seconds",
      "40 seconds",
      "36 seconds",
      "38 seconds"
    ],
    "correct": 2,
    "answer": "36 seconds",
    "solution": "Relative speed = 108 − 93 = 15 km/h = 25/6 m/s\nTime = 150 ÷ 25/6 = 36 seconds",
    "exam": "MTS - 5 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 566,
    "question": "A 296-m long train is running at a speed of 72 km/h. In how much time will it pass a 144-m long bridge?",
    "options": [
      "27.5 seconds",
      "22 seconds",
      "30 seconds",
      "25 seconds"
    ],
    "correct": 1,
    "answer": "22 seconds",
    "solution": "Distance = 296 + 144 = 440 m\nSpeed = 72 km/h = 20 m/s\nTime = 440/20 = 22 seconds",
    "exam": "MTS - 5 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 567,
    "question": "The speed of a boat in still water is 15 km/h and the speed of the current is 3 km/h. How much distance (in km) can be covered going downstream in 12 minutes?",
    "options": [
      "3.6",
      "3.7",
      "3.5",
      "3.4"
    ],
    "correct": 0,
    "answer": "3.6",
    "solution": "Downstream speed = 15 + 3 = 18 km/h\n12 min = 1/5 h\nDistance = 18 × 1/5 = 3.6 km",
    "exam": "MTS - 7 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 568,
    "question": "A person travels equal distances with speeds of 3 km/hr, 4 km/hr and 8 km/hr, respectively, and takes a total of 425 minutes. What is the total distance (in km) travelled?",
    "options": [
      "30",
      "27",
      "28",
      "32"
    ],
    "correct": 0,
    "answer": "30",
    "solution": "Let each part be d km\nd/3 + d/4 + d/8 = 17d/24 = 425/60 = 85/12 h\nd = 10, total distance = 30 km",
    "exam": "MTS - 7 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 569,
    "question": "A car can cover 275 km in 5 hours. If its speed is reduced by 5 km/h, then how much time will the car take to cover a distance of 250 km?",
    "options": [
      "5 hr",
      "6 hr",
      "4 hr 30 min",
      "5 hr 30 min"
    ],
    "correct": 0,
    "answer": "5 hr",
    "solution": "Speed = 275/5 = 55 km/h; reduced speed = 50 km/h\nTime = 250/50 = 5 hr",
    "exam": "MTS - 7 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 570,
    "question": "A 240 m long train crosses a man walking at a speed of 4.5 km/h in the opposite direction in 12 seconds. What is the speed (in km/h) of the train?",
    "options": [
      "61.5",
      "60.5",
      "58.5",
      "67.5"
    ],
    "correct": 3,
    "answer": "67.5",
    "solution": "Relative speed = 240/12 = 20 m/s = 72 km/h\nOpposite directions, so train = 72 − 4.5 = 67.5 km/h",
    "exam": "MTS - 7 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 571,
    "question": "A man covers the first half of the journey at the speed of 60 km/h and the remaining at the speed of 84 km/h. What is his average speed (in km/h)?",
    "options": [
      "75",
      "70",
      "65",
      "60"
    ],
    "correct": 1,
    "answer": "70",
    "solution": "Equal distances, so average speed = 2xy/(x + y)\n= 2 × 60 × 84 ÷ 144\n= 10080 ÷ 144 = 70 km/h",
    "exam": "MTS - 7 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 572,
    "question": "A thief saw a policeman and he started running at a speed of 12 m/s. After a certain time, the policeman starts running behind the thief at a speed of 18 m/s. If the policeman covered a 540 m distance to catch the thief, the time (in seconds) after which the policeman started running is:",
    "options": [
      "12",
      "10",
      "15",
      "18"
    ],
    "correct": 2,
    "answer": "15",
    "solution": "Policeman's time = 540 ÷ 18 = 30 s\nThief ran 12 × 30 = 360 m in that time, so his head start was 540 − 360 = 180 m\nHead start time = 180 ÷ 12 = 15 s",
    "exam": "MTS - 8 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 573,
    "question": "A man riding his bicycle covers 75 metres in 12.5 seconds. What is his speed (in km/hr)?",
    "options": [
      "15.5",
      "11.1",
      "21.6",
      "6"
    ],
    "correct": 2,
    "answer": "21.6",
    "solution": "Speed = 75 ÷ 12.5 = 6 m/s\nIn km/h = 6 × 18/5 = 21.6",
    "exam": "MTS - 8 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 574,
    "question": "A car travels from Kanpur to Delhi at an average speed of 60 km/h and returns at an average speed of 90 km/h. Find the average speed of the car in the whole journey.",
    "options": [
      "65 km/h",
      "72 km/h",
      "78 km/h",
      "60 km/h"
    ],
    "correct": 1,
    "answer": "72 km/h",
    "solution": "Equal distances, so average speed = 2xy/(x + y)\n= 2 × 60 × 90 ÷ 150 = 72 km/h",
    "exam": "MTS - 8 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 575,
    "question": "In a 5-km race, A beats B by 750 metres and C by 1260 metres. By how many metres does B beat C in the same race?",
    "options": [
      "700 metres",
      "600 metres",
      "400 metres",
      "500 metres"
    ],
    "correct": 1,
    "answer": "600 metres",
    "solution": "When A runs 5000 m, B runs 4250 m and C runs 3740 m\nWhen B runs 5000 m, C runs 3740 × 5000/4250 = 4400 m\nB beats C by 600 m",
    "exam": "MTS - 8 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 576,
    "question": "A fast train takes 1 hour less than a slow train for a journey of 96 km. If the speed of the slow train is 8 km/h less than that of the fast train, then find the speeds of the fast train and slow train respectively.",
    "options": [
      "12 km/h, 14 km/h",
      "32 km/h, 24 km/h",
      "26 km/h, 34 km/h",
      "34 km/h, 28 km/h"
    ],
    "correct": 1,
    "answer": "32 km/h, 24 km/h",
    "solution": "96/s − 96/(s + 8) = 1, where s is the slow train's speed\nTry s = 24: 96/24 − 96/32 = 4 − 3 = 1 ✓\nFast = 32 km/h, slow = 24 km/h",
    "exam": "MTS - 8 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 577,
    "question": "A car travels 80 km at the speed of 20 km/h and the next 30 km at the speed of 30 km/h. What is its average speed?",
    "options": [
      "40 km/h",
      "30 km/h",
      "20 km/h",
      "22 km/h"
    ],
    "correct": 3,
    "answer": "22 km/h",
    "solution": "Time = 80/20 + 30/30 = 4 + 1 = 5 h\nTotal distance = 110 km\nAverage speed = 110 ÷ 5 = 22 km/h",
    "exam": "MTS - 8 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 578,
    "question": "A cyclist covers a distance of 2.5 km in 4 minutes 10 seconds. How long will he take to cover a distance of 6 km at the same speed?",
    "options": [
      "9 minutes",
      "11 minutes",
      "12 minutes",
      "10 minutes"
    ],
    "correct": 3,
    "answer": "10 minutes",
    "solution": "4 min 10 s = 250 s for 2.5 km, so 100 s per km\n6 km takes 600 s = 10 minutes",
    "exam": "MTS - 9 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 579,
    "question": "A car can cover 275 km in 5 hours. If its speed is reduced by 5 km/h, then how much time will the car take to cover a distance of 300 km?",
    "options": [
      "5 hr",
      "4 hr 30 min",
      "5 hr 30 min",
      "6 hr"
    ],
    "correct": 3,
    "answer": "6 hr",
    "solution": "Speed = 275 ÷ 5 = 55 km/h\nReduced speed = 50 km/h\nTime = 300 ÷ 50 = 6 hours",
    "exam": "MTS - 9 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 580,
    "question": "Radha walks to her office 5 km away from home. In the morning, she covers the distance in 1 hour whereas, while returning home in the evening, she takes 15 more minutes to cover the same distance. Find her average speed (in km/h) during the two-way journey.",
    "options": [
      "3 1/8",
      "4 4/9",
      "3 3/5",
      "4 2/3"
    ],
    "correct": 1,
    "answer": "4 4/9",
    "solution": "Total distance = 10 km\nTotal time = 1 + 1.25 = 2.25 h\nAverage speed = 10 ÷ 9/4 = 40/9 = 4 4/9 km/h",
    "exam": "MTS - 9 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 581,
    "question": "If a boatman can row upstream at 10 km/h and downstream at 12 km/h, then find the ratio of the speed of the boat in still water and the speed of the current.",
    "options": [
      "2 : 11",
      "1 : 11",
      "11 : 1",
      "11 : 2"
    ],
    "correct": 2,
    "answer": "11 : 1",
    "solution": "Boat speed = (12 + 10) ÷ 2 = 11 km/h\nCurrent speed = (12 − 10) ÷ 2 = 1 km/h\nRatio = 11 : 1",
    "exam": "MTS - 9 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 582,
    "question": "The speed of a boat in still water is 8 km/h, while it takes 2 hours for the boat to cover a distance of 20 km downstream. What is the speed (in km/h) of the stream?",
    "options": [
      "2",
      "1.5",
      "2.5",
      "1.75"
    ],
    "correct": 0,
    "answer": "2",
    "solution": "Downstream speed = 20 ÷ 2 = 10 km/h\nStream speed = 10 − 8 = 2 km/h",
    "exam": "MTS - 9 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 583,
    "question": "A train is moving in from north to south direction. It overtakes Raj and Madhur who are walking in the same direction at the rate of 2 km/h and 4 km/h in 9 sec and 10 sec, respectively. If the train is x metres long, find the value of x.",
    "options": [
      "70",
      "90",
      "30",
      "50"
    ],
    "correct": 3,
    "answer": "50",
    "solution": "Let train speed be v km/h; length = relative speed × time\n(v − 2) × 9 = (v − 4) × 10 → v = 22 km/h\nx = 20 × 5/18 × 9 = 50 m",
    "exam": "MTS - 9 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 584,
    "question": "S1 and S2 are two stations which are 195 km apart. A train starts from S1 at 4:00 pm and moves towards S2 at the speed of 65 km/h. Another train starts from S2 at 5:00 pm and moves towards S1 at the speed of 35 km/h. At what time will the two trains meet?",
    "options": [
      "6:06 p.m.",
      "6:30 p.m.",
      "6:15 p.m.",
      "6:18 p.m."
    ],
    "correct": 3,
    "answer": "6:18 p.m.",
    "solution": "By 5:00 pm the first train covers 65 km, leaving 195 − 65 = 130 km\nRelative speed = 65 + 35 = 100 km/h\nTime = 130/100 = 1.3 h = 1 h 18 min\nThey meet at 6:18 pm",
    "exam": "CGL - 21 Jul 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 585,
    "question": "In a circular race of 1600 m, A and B start from the same point and at the same time with speeds of 27 km/h and 45 km/h, respectively. After how long will they meet again for the first time on the track when they are running in the same direction?",
    "options": [
      "90 seconds",
      "320 seconds",
      "240 seconds",
      "180 seconds"
    ],
    "correct": 1,
    "answer": "320 seconds",
    "solution": "Relative speed = 45 − 27 = 18 km/h = 5 m/s\nB must gain one full lap of 1600 m\nTime = 1600/5 = 320 seconds",
    "exam": "CGL - 21 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 586,
    "question": "Anil and Tirath drove between two points A and B 192 km apart. Anil started the journey from point A at 8:20 a.m.; drove at a speed of 64 km/h; reached point B and immediately returned to A at the same speed. Tirath started the journey from point A at 9:50 a.m.; drove at a speed of 96 km/h; reached point B and immediately returned to A at the same speed. At what time did Anil and Tirath first meet each other?",
    "options": [
      "11:38 a.m.",
      "11:28 a.m.",
      "11:43 a.m.",
      "11:33 a.m."
    ],
    "correct": 0,
    "answer": "11:38 a.m.",
    "solution": "Anil reaches B after 192/64 = 3 h, at 11:20 a.m.; Tirath has not caught him before that\nAt 11:20 Tirath has driven 1.5 h × 96 = 144 km, so he is 48 km from B\nThey now move towards each other at 64 + 96 = 160 km/h\nTime = 48/160 h = 18 min → 11:38 a.m.",
    "exam": "CGL - 21 Jul 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 587,
    "question": "A car travels the first 160 km at a speed of 64 km/h and the next 160 km at a speed of 80 km/h. What is the average speed for the first 320 km of the tour?",
    "options": [
      "70 km/h",
      "71.11 km/h",
      "66 km/h",
      "75.32 km/h"
    ],
    "correct": 1,
    "answer": "71.11 km/h",
    "solution": "Equal distances, so average speed = 2ab/(a + b)\n= 2 × 64 × 80 / 144 = 10240/144\n≈ 71.11 km/h",
    "exam": "CGL - 21 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 588,
    "question": "A boat can cover 120 km upstream and back in a total of 30 hours, and 25 km upstream and 40 km downstream in a total of 7 hours. How much distance will the boat cover in 16 hours in still water?",
    "options": [
      "200 km",
      "180 km",
      "175 km",
      "225 km"
    ],
    "correct": 0,
    "answer": "200 km",
    "solution": "Let upstream speed = u, downstream = d\n120/u + 120/d = 30 and 25/u + 40/d = 7\nSolving: u = 5 km/h, d = 20 km/h\nStill-water speed = (5 + 20)/2 = 12.5 km/h\nDistance in 16 h = 200 km",
    "exam": "CGL - 24 Jul 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 589,
    "question": "A thief is noticed by a policeman from a distance of 500 m. The thief starts running and the policeman chases him. The thief and the policeman run at the rate of 17 km/h and 20 km/h, respectively. What is the distance between them after 8 minutes?",
    "options": [
      "100 m",
      "180 m",
      "200 m",
      "150 m"
    ],
    "correct": 0,
    "answer": "100 m",
    "solution": "Relative speed = 3 km/h = 50 m/min\nGap closed in 8 min = 400 m\nDistance left = 500 − 400 = 100 m",
    "exam": "CGL - 24 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 590,
    "question": "A policeman chases a thief. The speeds of the policeman and the thief are 8 km/h and 6 km/h, respectively. If the policeman started 10 minutes late, at what distance he will catch the thief?",
    "options": [
      "6 km",
      "8 km",
      "4 km",
      "2 km"
    ],
    "correct": 2,
    "answer": "4 km",
    "solution": "Thief's lead = 6 × 10/60 = 1 km\nRelative speed = 2 km/h → time = 1/2 h\nPoliceman runs 8 × 1/2 = 4 km",
    "exam": "CGL - 24 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 591,
    "question": "Two men walk from a place at speeds of 9 km/h and 12 km/h, respectively. The first man takes 20 minutes more than the second one to cover the journey. Find the distance of the journey.",
    "options": [
      "10 km",
      "13 km",
      "15 km",
      "12 km"
    ],
    "correct": 3,
    "answer": "12 km",
    "solution": "d/9 − d/12 = 20/60 = 1/3\nd/36 = 1/3\nd = 12 km",
    "exam": "CGL - 24 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 592,
    "question": "In a circular race of 4225 m, X and Y start from the same point and at the same time at speeds of 54 km/h and 63 km/h. When will they meet again for the first time on the track when they are running in the opposite direction?",
    "options": [
      "140 seconds",
      "150 seconds",
      "130 seconds",
      "120 seconds"
    ],
    "correct": 2,
    "answer": "130 seconds",
    "solution": "Opposite directions: relative speed = 54 + 63 = 117 km/h = 32.5 m/s\nTogether they must cover one lap of 4225 m\nTime = 4225/32.5 = 130 seconds",
    "exam": "CGL - 24 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 593,
    "question": "A car covers a distance of 350 km in 5 hours and covers another 450 km at a speed of 90 km/h. What is the average speed (in km/h) of the car?",
    "options": [
      "72",
      "82",
      "80",
      "85"
    ],
    "correct": 2,
    "answer": "80",
    "solution": "Time for 450 km = 450/90 = 5 h\nTotal distance = 800 km, total time = 10 h\nAverage speed = 80 km/h",
    "exam": "CGL - 24 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 594,
    "question": "In a 200-m linear race, if A gives B a start of 25 m, then A wins the race by 10 seconds. Alternatively, if A gives B a start of 45 m, the race ends in a dead heat. How long does A take to run 200m?",
    "options": [
      "78 seconds",
      "77 seconds",
      "78.5 seconds",
      "77.5 seconds"
    ],
    "correct": 3,
    "answer": "77.5 seconds",
    "solution": "Dead heat with 45 m start: B runs 155 m while A runs 200 m, so B's speed = 155/t (t = A's time)\nWith 25 m start B runs 175 m in 175t/155 = 35t/31\n35t/31 − t = 10 → 4t/31 = 10\nt = 77.5 seconds",
    "exam": "CGL - 24 Jul 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 595,
    "question": "An airplane travels five times as fast as a bus. If the bus covers 60 km in 80 minutes, then what distance (in km) will the airplane cover in 25 minutes?",
    "options": [
      "95.35",
      "93.75",
      "65.35",
      "18.75"
    ],
    "correct": 1,
    "answer": "93.75",
    "solution": "Bus speed = 60 ÷ (80/60) = 45 km/h\nAirplane speed = 225 km/h\nDistance in 25 min = 225 × 25/60 = 93.75 km",
    "exam": "CGL - 24 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 596,
    "question": "A boat covers a distance of 80 km downstream in 8 h while it takes 10 h to cover the same distance upstream. What is the speed (in km/h) of the boat in still water?",
    "options": [
      "18",
      "12",
      "9",
      "16"
    ],
    "correct": 2,
    "answer": "9",
    "solution": "Downstream speed = 80 ÷ 8 = 10 km/h\nUpstream speed = 80 ÷ 10 = 8 km/h\nSpeed in still water = (10 + 8)/2 = 9 km/h",
    "exam": "CGL - 24 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 597,
    "question": "Dharmendra can row 80 km upstream and 110 km downstream in 13 hours. Also, he can row 60 km upstream and 88 km downstream in 10 hours. What is the speed (in km/h) of the current?",
    "options": [
      "6",
      "16",
      "10",
      "12"
    ],
    "correct": 0,
    "answer": "6",
    "solution": "Let a = 1/upstream speed, b = 1/downstream speed\n80a + 110b = 13 and 60a + 88b = 10\n×3 and ×4: 240a + 330b = 39, 240a + 352b = 40 → b = 1/22, a = 1/10\nUpstream = 10, downstream = 22 km/h\nCurrent = (22 − 10)/2 = 6 km/h",
    "exam": "CGL - 24 Jul 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 598,
    "question": "A policeman starts chasing a thief when he was already 600 m ahead. If the policeman is running at a speed of 9 km/h and the thief at 8 km/h, then the thief would be caught at a distance of:",
    "options": [
      "6.5 km",
      "6 km",
      "5 km",
      "5.4 km"
    ],
    "correct": 3,
    "answer": "5.4 km",
    "solution": "Relative speed = 9 − 8 = 1 km/h\nTime to close 0.6 km = 0.6 h\nDistance run by policeman = 9 × 0.6 = 5.4 km",
    "exam": "CGL - 25 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 599,
    "question": "A thief seeing a policeman from a distance of 400 m started running at a speed of 16 km/h. The policeman chased him immediately with a speed of 18 km/h and the thief was caught. What is the distance run by the thief before he was caught by the policeman?",
    "options": [
      "3200 m",
      "3230 m",
      "3240 m",
      "3220 m"
    ],
    "correct": 0,
    "answer": "3200 m",
    "solution": "Relative speed = 18 − 16 = 2 km/h\nTime to close 0.4 km = 0.2 h\nThief's distance = 16 × 0.2 = 3.2 km = 3200 m",
    "exam": "CGL - 25 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 600,
    "question": "Ramesh, on his way to his hometown, travelled the first 250 km at a speed of 75 km/h and the next 250 km at a speed of 85 km/h. Find the average speed for the whole journey (correct to 2 decimal places).",
    "options": [
      "80.55 km/h",
      "79.69 km/h",
      "79.20 km/h",
      "80.69 km/h"
    ],
    "correct": 1,
    "answer": "79.69 km/h",
    "solution": "Equal distances, so average = 2ab/(a + b)\n= 2 × 75 × 85/160 = 12750/160\n= 79.6875 ≈ 79.69 km/h",
    "exam": "CGL - 25 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 601,
    "question": "A boat covers a distance of 12 km in 1 hour upstream and in 45 minutes downstream. Find the speed of the boat and the stream (in km/h).",
    "options": [
      "16; 4",
      "16; 2",
      "14; 2",
      "12; 4"
    ],
    "correct": 2,
    "answer": "14; 2",
    "solution": "Upstream = 12 km/h; downstream = 12 ÷ 0.75 = 16 km/h\nBoat = (16 + 12)/2 = 14 km/h\nStream = (16 − 12)/2 = 2 km/h",
    "exam": "CGL - 25 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 602,
    "question": "A boat running upstream takes 10 hours to cover a certain distance, while it takes 7 hours to cover the same distance running downstream. What is the ratio between the speed of the boat and that of the water current, respectively?",
    "options": [
      "17 : 5",
      "3 : 17",
      "2 : 17",
      "17 : 3"
    ],
    "correct": 3,
    "answer": "17 : 3",
    "solution": "Take distance = 70 km: upstream = 7 km/h, downstream = 10 km/h\nBoat = (10 + 7)/2 = 8.5, current = (10 − 7)/2 = 1.5\nRatio = 8.5 : 1.5 = 17 : 3",
    "exam": "CGL - 25 Jul 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 603,
    "question": "The effective speed of a boat is 15.2 km/h against the stream and 20.8 km/h along the stream. Find the speed of the stream.",
    "options": [
      "18 km/h",
      "1.8 km/h",
      "2.8 km/h",
      "3 km/h"
    ],
    "correct": 2,
    "answer": "2.8 km/h",
    "solution": "Stream speed = (downstream − upstream)/2\n= (20.8 − 15.2)/2 = 2.8 km/h",
    "exam": "CGL - 25 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 604,
    "question": "Having started from the same point and at the same time, two runners – P and Q – are running around a circular track of length 500 m in opposite directions with the speeds of 6 m/s and 10 m/s, respectively. If they exchange their speeds after meeting for the first time, who will reach the starting point first?",
    "options": [
      "Q",
      "P",
      "Both P and Q will reach at the same time",
      "No one of the P and Q"
    ],
    "correct": 2,
    "answer": "Both P and Q will reach at the same time",
    "solution": "They meet after 500 ÷ 16 = 31.25 s; P has run 187.5 m, Q has run 312.5 m\nAfter swapping, P needs 312.5 m at 10 m/s = 31.25 s\nQ needs 187.5 m at 6 m/s = 31.25 s\nBoth reach at the same time",
    "exam": "CGL - 25 Jul 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 605,
    "question": "A thief steals an item and escapes, running at a speed of 15 km/h. A policeman arrives at the spot of the crime after 4 minutes and immediately starts chasing the thief. 16 minutes after the policeman started to chase the thief, there is still a gap of 200 m between the two. At what distance from the spot of the crime will the policeman catch up the thief and what is the speed (in km/h) of the policeman?",
    "options": [
      "5.5 km; 16.5",
      "6 km; 18",
      "6.5 km; 19.5",
      "5 km; 15"
    ],
    "correct": 1,
    "answer": "6 km; 18",
    "solution": "After 20 min the thief is 15 × 1/3 = 5 km away; policeman is at 4.8 km\nPoliceman's speed = 4.8 km in 16 min = 18 km/h\nGap 0.2 km at relative speed 3 km/h takes 4 min\nCatch point = 4.8 + 18 × 4/60 = 6 km",
    "exam": "CGL - 25 Jul 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 606,
    "question": "A boat goes 20 km upstream and 44 km downstream in 8 hours. In 5 hours, it goes 15 km upstream and 22 km downstream. Determine the speed of the boat in still water.",
    "options": [
      "6 km/h",
      "10 km/h",
      "8 km/h",
      "7 km/h"
    ],
    "correct": 2,
    "answer": "8 km/h",
    "solution": "Let upstream speed u, downstream speed d.\n20/u + 44/d = 8 and 30/u + 44/d = 10 (second equation × 2).\nSubtract: 10/u = 2, so u = 5; then 44/d = 4, so d = 11.\nStill-water speed = (5 + 11)/2 = 8 km/h.",
    "exam": "CGL - 26 Jul 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 607,
    "question": "A policeman saw a thief at a distance of 400 m. The thief started running at a speed of 10 km/h and the policeman chased him at a speed of 12 km/h in the same direction. At what distance from the starting point will the policeman catch the thief?",
    "options": [
      "2.4 km",
      "3 km",
      "2 km",
      "2.8 km"
    ],
    "correct": 0,
    "answer": "2.4 km",
    "solution": "Relative speed = 12 − 10 = 2 km/h.\nTime to close 0.4 km = 0.4 ÷ 2 = 0.2 h.\nPoliceman covers 12 × 0.2 = 2.4 km.",
    "exam": "CGL - 26 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 608,
    "question": "A thief steals an item and escapes, running at 20 km/h. A policeman arrives at the spot of the crime after 6 minutes and immediately starts chasing the thief. 24 minutes after the policeman started to chase the thief, there is still a gap of 400 m between the two. At what distance from the spot of crime would the policeman catch up with the thief, and what is the speed at which the policeman ran?",
    "options": [
      "15 km; 25 km/h",
      "14.4 km; 24 km/h",
      "10 km; 25 km/h",
      "12 km; 24 km/h"
    ],
    "correct": 3,
    "answer": "12 km; 24 km/h",
    "solution": "Head start = 20 × 6/60 = 2 km.\nAfter 30 min the thief is 10 km away; policeman is at 9.6 km after 24 min → speed = 9.6 ÷ 0.4 = 24 km/h.\nRelative speed 4 km/h closes 2 km in 0.5 h.\nCatch point = 24 × 0.5 = 12 km.",
    "exam": "CGL - 26 Jul 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 609,
    "question": "Ram and Shyam are racing along a circular track. The speed of Ram is thrice the speed of Shyam. The length of the circular track is 1440 m. After the start of the race from the same point simultaneously, Ram meets Shyam for the first time at the end of the 8th minute. If Ram and Shyam start the race again from the same starting point simultaneously, then the time taken by Shyam to finish the race is: (given that the length of the race is same as the length of the track)",
    "options": [
      "7.5 min",
      "16 min",
      "30 min",
      "22.5 min"
    ],
    "correct": 1,
    "answer": "16 min",
    "solution": "Let Shyam's speed be v; Ram's is 3v.\nFirst meeting: Ram gains one lap, so 2v × 8 = 1440, giving v = 90 m/min.\nShyam's time for 1440 m = 1440 ÷ 90 = 16 min.",
    "exam": "CGL - 26 Jul 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 610,
    "question": "A policeman spots a thief at a distance of 360 m. Both the policeman and the thief simultaneously start running, with the former chasing the latter. While the thief runs at the speed of 8 km/h, the policeman runs at 9.2 km/h. How many metres will the policeman have to run before he catches up with the thief?",
    "options": [
      "2852",
      "2714",
      "2668",
      "2760"
    ],
    "correct": 3,
    "answer": "2760",
    "solution": "Relative speed = 1.2 km/h.\nTime = 0.36 ÷ 1.2 = 0.3 h.\nPoliceman runs 9.2 × 0.3 = 2.76 km = 2760 m.",
    "exam": "CGL - 26 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 611,
    "question": "Rajdhani Express train of length 108 m is running at the speed of 128 km/h. Another train of length 148 m is standing at the station. In what time will the Rajdhani Express cross the other train?",
    "options": [
      "8 seconds",
      "7.5 seconds",
      "9 seconds",
      "7.2 seconds"
    ],
    "correct": 3,
    "answer": "7.2 seconds",
    "solution": "Distance = 108 + 148 = 256 m.\nSpeed = 128 × 5/18 = 320/9 m/s.\nTime = 256 × 9/320 = 7.2 s.",
    "exam": "CGL - 26 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 612,
    "question": "A cyclist rides 20 km in 120 minutes and rides another 25 km in 150 minutes. What is the average speed of the cyclist, in km/h?",
    "options": [
      "15",
      "11",
      "10",
      "12.5"
    ],
    "correct": 2,
    "answer": "10",
    "solution": "Total distance = 45 km; total time = 270 min = 4.5 h.\nAverage speed = 45 ÷ 4.5 = 10 km/h.",
    "exam": "CGL - 26 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 613,
    "question": "In 1 km linear race, P beats Q by 120 metres or 30 sec. What is the time taken by P to cover the race?",
    "options": [
      "220 sec",
      "250 sec",
      "235 sec",
      "240 sec"
    ],
    "correct": 0,
    "answer": "220 sec",
    "solution": "Q runs 120 m in 30 s, so Q's speed = 4 m/s.\nQ takes 1000 ÷ 4 = 250 s.\nP takes 250 − 30 = 220 s.",
    "exam": "CGL - 26 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 614,
    "question": "A circular running path is 1452 m in circumference. Two men start from the same point and walk in opposite direction at the speed of 7.5 km/h and 9 km/h, respectively. When will they meet for the first time?",
    "options": [
      "5.17 min",
      "5.28 min",
      "5.71 min",
      "5.82 min"
    ],
    "correct": 1,
    "answer": "5.28 min",
    "solution": "Opposite directions: relative speed = 16.5 km/h = 275 m/min.\nTime = 1452 ÷ 275 = 5.28 min.",
    "exam": "CGL - 26 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 615,
    "question": "Sohan and Amit started a car race from the same point in the same direction and at the same time on a circular track of length 1125 m with speeds of 36 km/h and 54 km/h, respectively. After how much time (in seconds) will they meet for the first time since the start of the race?",
    "options": [
      "220",
      "215",
      "210",
      "225"
    ],
    "correct": 3,
    "answer": "225",
    "solution": "Relative speed = 54 − 36 = 18 km/h = 5 m/s.\nThey meet when Amit gains one lap: 1125 ÷ 5 = 225 s.",
    "exam": "CGL - 27 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 616,
    "question": "Two motorists start together to travel to a certain destination, one at the speed of 4 km/h and the other at the speed of 6 km/h. Find the distance travelled by them (in km) if the motorist travelling at 4 km/h arrives half an hour after the other motorist.",
    "options": [
      "8",
      "5",
      "6",
      "4"
    ],
    "correct": 2,
    "answer": "6",
    "solution": "d/4 − d/6 = 1/2.\nd/12 = 1/2, so d = 6 km.",
    "exam": "CGL - 27 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 617,
    "question": "A certain distance is covered by a person at a certain speed. If another person covers 25% of the distance in triple the time, the ratio of the speed of the first person to that of the second person is:",
    "options": [
      "1 : 6",
      "1 : 12",
      "6 : 1",
      "12 : 1"
    ],
    "correct": 3,
    "answer": "12 : 1",
    "solution": "First speed = d/t\nSecond speed = (d/4) ÷ 3t = d/12t\nRatio = 12 : 1",
    "exam": "CGL - 27 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 618,
    "question": "A thief robs precious metals from a store which is 1150 m away from the police. The thief starts running at 6 km/h and the police starts chasing at 11 km/h at the same time. How much distance (in m) will the thief run before being caught?",
    "options": [
      "1485",
      "1380",
      "1125",
      "1280"
    ],
    "correct": 1,
    "answer": "1380",
    "solution": "Relative speed = 11 − 6 = 5 km/h\nTime to close 1.15 km = 1.15/5 = 0.23 h\nThief runs 6 × 0.23 = 1.38 km = 1380 m",
    "exam": "CGL - 27 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 619,
    "question": "A 252 m long train is running at a speed of 125 km/h. What is the time (in seconds) in which it will pass a man who starts from the engine running at the speed of 17 km/h in the same direction as that of the train?",
    "options": [
      "7.6",
      "8",
      "8.4",
      "6.4"
    ],
    "correct": 2,
    "answer": "8.4",
    "solution": "Relative speed = 125 − 17 = 108 km/h = 30 m/s\nTime = 252 ÷ 30 = 8.4 s",
    "exam": "CGL - 27 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 620,
    "question": "In a circular path of 600 m, Pankaj and Rohit start walking in opposite directions from the same point at the speeds of 2.85 m/s and 5.4 km/h, respectively. After how many minutes will they meet for the first time? (Rounded off to one decimal point)",
    "options": [
      "3.2",
      "2.3",
      "2.7",
      "4.7"
    ],
    "correct": 1,
    "answer": "2.3",
    "solution": "5.4 km/h = 1.5 m/s\nOpposite directions: combined speed = 2.85 + 1.5 = 4.35 m/s\nTime = 600 ÷ 4.35 ≈ 137.9 s ≈ 2.3 minutes",
    "exam": "CGL - 27 Jul 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 621,
    "question": "A motorboat, whose speed is 20 km/h in still water, takes 3 hours to cover a distance of 22.5 km upstream and then comes back to its starting point. The speed of the stream (in km/h) is:",
    "options": [
      "10",
      "9",
      "8",
      "11"
    ],
    "correct": 0,
    "answer": "10",
    "solution": "22.5/(20 − s) + 22.5/(20 + s) = 3\n22.5 × 40 = 3(400 − s²) → 900 = 1200 − 3s²\ns² = 100 → s = 10 km/h",
    "exam": "CHSL - 10 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 622,
    "question": "Sanjana can row a boat at 9 km/h in the still water. It takes her twice as long to row up a certain distance as to row down the same distance in the river. What is the rate of the stream (in km/h)?",
    "options": [
      "4",
      "1",
      "3",
      "2"
    ],
    "correct": 2,
    "answer": "3",
    "solution": "Twice the time upstream means downstream speed = 2 × upstream speed\n9 + s = 2(9 − s)\n3s = 9 → s = 3 km/h",
    "exam": "CHSL - 10 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 623,
    "question": "A rides his bicycle at 15 km/h, while B starts his ride after 6 hours to catch A with a speed of 25 km/h. Time taken by B to catch A (in hours) is:",
    "options": [
      "9",
      "8",
      "10",
      "6"
    ],
    "correct": 0,
    "answer": "9",
    "solution": "Head start = 15 × 6 = 90 km\nRelative speed = 25 − 15 = 10 km/h\nTime = 90 ÷ 10 = 9 hours",
    "exam": "CHSL - 10 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 624,
    "question": "In a 140 m race, Pankaj runs at a speed of 5/2 m/s. He gives a start of 20 m to Arun and still defeats him by 4 seconds. The speed of Arun is:",
    "options": [
      "1.75 m/s",
      "1.25 m/s",
      "2 m/s",
      "1.5 m/s"
    ],
    "correct": 2,
    "answer": "2 m/s",
    "solution": "Pankaj's time = 140 ÷ 2.5 = 56 s\nArun runs 140 − 20 = 120 m in 56 + 4 = 60 s\nArun's speed = 120 ÷ 60 = 2 m/s",
    "exam": "CHSL - 10 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 625,
    "question": "A boat can row 36 km upstream in 9 hours and the same distance downstream in 3 hours. What is the speed of the boat in still water?",
    "options": [
      "14 km/hr",
      "8 km/hr",
      "10 km/hr",
      "6 km/hr"
    ],
    "correct": 1,
    "answer": "8 km/hr",
    "solution": "Upstream speed = 36 ÷ 9 = 4 km/hr\nDownstream speed = 36 ÷ 3 = 12 km/hr\nBoat speed = (12 + 4) ÷ 2 = 8 km/hr",
    "exam": "CHSL - 10 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 626,
    "question": "Ram needs to reach the examination center in 6 hours, the journey itself is 250 km. If Ram has covered (3/5)th of the distance in 3.5 hours then what is the speed required to reach the destination 30 minutes early than the required time?",
    "options": [
      "50 km/h",
      "90 km/h",
      "40 km/h",
      "60 km/h"
    ],
    "correct": 0,
    "answer": "50 km/h",
    "solution": "Covered = 3/5 × 250 = 150 km, remaining = 100 km\nTarget time = 6 − 0.5 = 5.5 h, so time left = 5.5 − 3.5 = 2 h\nSpeed = 100 ÷ 2 = 50 km/h",
    "exam": "CHSL - 10 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 627,
    "question": "Vivek starts moving at 8:00 AM at a speed of 70 km/hr. 4 hours later, Neeraj starts moving in the same direction at a speed of 120 km/hr. Which of the following statement(s) is/are correct?\nI. Neeraj and Vivek meet each other at 5:36 PM.\nII. The total distance covered by Neeraj and Vivek together till 4 PM is 1080 km.",
    "options": [
      "Neither I nor II",
      "Both I and II",
      "Only I",
      "Only II"
    ],
    "correct": 2,
    "answer": "Only I",
    "solution": "Vivek's lead at 12:00 noon = 4 × 70 = 280 km\nRelative speed = 50 km/hr → time = 280 ÷ 50 = 5.6 h = 5 h 36 min → 5:36 PM, so I is true\nTill 4 PM: Vivek 8 × 70 = 560 km, Neeraj 4 × 120 = 480 km → 1040 km, so II is false",
    "exam": "CHSL - 10 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 628,
    "question": "Two places B1 and B2 are 500 km apart. Sonit and Robin start moving from B1 towards B2 at the same time. After reaching B2, they return to B1. Sonit's speed is 80 km/hr more than Robin's. If they meet after 6 hours, which of the following statement(s) is/are correct?\nI. The distance covered by Sonit is 600 km.\nII. Robin's speed is 120/3 km/hr.",
    "options": [
      "Only I",
      "Only II",
      "Neither I nor II",
      "Both I and II"
    ],
    "correct": 2,
    "answer": "Neither I nor II",
    "solution": "At the meeting, together they cover 2 × 500 = 1000 km\n6(r + r + 80) = 1000 → r = 130/3 km/hr, so II is false\nSonit covers 6 × (130/3 + 80) = 740 km, so I is false\nNeither statement is correct",
    "exam": "CHSL - 10 Mar 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 629,
    "question": "Two cities P and Q are 181 km apart on a straight road. One man starts from P at 8:30 A.M. and travels toward Q at 30 km/h. If another man starts from Q at 8:54 A.M. and travels towards P at a speed of 35 km/h, then at what time will they meet?",
    "options": [
      "11:30 A.M.",
      "10:00 A.M.",
      "10:30 A.M.",
      "11:00 A.M."
    ],
    "correct": 0,
    "answer": "11:30 A.M.",
    "solution": "In 24 min (0.4 h) the first man covers 30 × 0.4 = 12 km\nRemaining gap = 181 − 12 = 169 km\nRelative speed = 30 + 35 = 65 km/h, time = 169/65 = 2.6 h = 2 h 36 min\nMeeting time = 8:54 + 2:36 = 11:30 A.M.",
    "exam": "CHSL - 11 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 630,
    "question": "In one hour, a boat goes 12 km along the stream and 8 km against the stream. What is the speed of the boat in still water (in km/h)?",
    "options": [
      "8",
      "12",
      "10",
      "9"
    ],
    "correct": 2,
    "answer": "10",
    "solution": "Downstream = 12 km/h, upstream = 8 km/h\nStill-water speed = (12 + 8)/2 = 10 km/h",
    "exam": "CHSL - 11 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 631,
    "question": "The total distance in a journey is 750 km. A bus travels the first 200 km at a speed of 40 kmph. Find the speed of the bus (in kmph) for the next 550 km such that the average speed of the bus is 50 kmph.",
    "options": [
      "55",
      "60",
      "45",
      "40"
    ],
    "correct": 0,
    "answer": "55",
    "solution": "Total time = 750/50 = 15 h\nFirst part takes 200/40 = 5 h\nSpeed for the rest = 550/10 = 55 kmph",
    "exam": "CHSL - 11 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 632,
    "question": "How much time (in minutes) will Nikhil take to cover 600 m, if he runs at a speed of 24 km/h?",
    "options": [
      "1.0",
      "1.5",
      "2.0",
      "2.5"
    ],
    "correct": 1,
    "answer": "1.5",
    "solution": "24 km/h = 24000/60 = 400 m per minute\nTime = 600/400 = 1.5 minutes",
    "exam": "CHSL - 11 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 633,
    "question": "Savitha and Parnika decided to run a 2250 m long race on a track as long as the length of the race. But Savitha gave Parnika a 396 m head start and also allowed her to start 9 seconds before Savitha started running. Parnika ran at 6 m per second and Savitha caught up with Parnika 250 seconds after Savitha started running. What was Savitha's speed (in m/s) during the race?",
    "options": [
      "7.2",
      "7.8",
      "8",
      "7.5"
    ],
    "correct": 1,
    "answer": "7.8",
    "solution": "Parnika runs for 250 + 9 = 259 s, covering 259 × 6 = 1554 m\nHer position from the start line = 396 + 1554 = 1950 m\nSavitha covers 1950 m in 250 s: speed = 7.8 m/s",
    "exam": "CHSL - 11 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 634,
    "question": "Speed of stream is 4 km/hr and the speed of boat is 11 km/hr. In how much time will the boat cover a distance of 21 km upstream and 45 km downstream?",
    "options": [
      "6 hours",
      "3 hours",
      "4 hours",
      "7 hours"
    ],
    "correct": 0,
    "answer": "6 hours",
    "solution": "Upstream speed = 7 km/hr, time = 21/7 = 3 h\nDownstream speed = 15 km/hr, time = 45/15 = 3 h\nTotal = 6 hours",
    "exam": "CHSL - 13 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 635,
    "question": "The ratio of the speed of a boat in still water to the speed of the stream is 8 : 3, and the boat can cover 22 km downstream in 24 minutes. How much time will the boat take to cover a distance of 50 km upstream?",
    "options": [
      "2.5 hours",
      "2 hours",
      "3 hours",
      "4 hours"
    ],
    "correct": 1,
    "answer": "2 hours",
    "solution": "Downstream speed = 22 ÷ (24/60) = 55 km/h\nBoat 8k, stream 3k ⇒ 11k = 55 ⇒ k = 5\nUpstream speed = 5k = 25 km/h\nTime = 50/25 = 2 hours",
    "exam": "CHSL - 13 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 636,
    "question": "Including stoppages, the speed of a train is 75 kmph and excluding stoppages, the speed of the train is 90 kmph. For how many minutes per hour does the train stop?",
    "options": [
      "11 minutes",
      "10 minutes",
      "20 minutes",
      "15 minutes"
    ],
    "correct": 1,
    "answer": "10 minutes",
    "solution": "Distance lost per hour = 90 − 75 = 15 km\nTime to cover 15 km at 90 kmph = 15/90 h\n= 1/6 h = 10 minutes",
    "exam": "CHSL - 13 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 637,
    "question": "If Manoj cycles at 12 kmph instead of 10 kmph, he would have cycled 15 km more. What is the actual distance cycled by him?",
    "options": [
      "105 km",
      "150 km",
      "75 km",
      "120 km"
    ],
    "correct": 2,
    "answer": "75 km",
    "solution": "Let the time be t hours\n12t − 10t = 15 ⇒ t = 7.5 h\nActual distance = 10 × 7.5 = 75 km",
    "exam": "CHSL - 13 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 638,
    "question": "Raju and Sohan started a car race from the same point, in the same direction and on the same circular track of length 1725 m with speeds of 72 km/h and 90 km/h, respectively. After how much time (in seconds) will they meet again for the first time?",
    "options": [
      "345 seconds",
      "335 seconds",
      "340 seconds",
      "350 seconds"
    ],
    "correct": 0,
    "answer": "345 seconds",
    "solution": "72 km/h = 20 m/s, 90 km/h = 25 m/s\nRelative speed = 5 m/s\nThey meet when the faster gains one lap: 1725/5 = 345 seconds",
    "exam": "CHSL - 14 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 639,
    "question": "The speed of a car going from A to B is 110 km/h, while coming back, its speed is 76 km/h. What is the average speed during the entire journey?",
    "options": [
      "87 81/99 km/h",
      "83 89/93 km/h",
      "89 83/93 km/h",
      "82 91/97 km/h"
    ],
    "correct": 2,
    "answer": "89 83/93 km/h",
    "solution": "Average speed = 2xy/(x + y)\n= 2 × 110 × 76/186 = 16720/186\n= 8360/93 = 89 83/93 km/h",
    "exam": "CHSL - 14 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 640,
    "question": "Two persons A and B are running around a circular track of length 1200 m with respective speeds of 27 kmph and 36 kmph. They started at the same time from the same point and are running in the same direction. When will they meet for the first time on the track (in seconds)?",
    "options": [
      "420",
      "240",
      "480",
      "360"
    ],
    "correct": 2,
    "answer": "480",
    "solution": "27 kmph = 7.5 m/s, 36 kmph = 10 m/s\nRelative speed = 2.5 m/s\nTime = 1200/2.5 = 480 seconds",
    "exam": "CHSL - 14 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 641,
    "question": "In a 120 metre race, P beats S by 6 metres. If S starts with a head start of 7.5 metres and it is a 100 metre race, then who wins the race and how many metres? (Correct to 2 decimal places)",
    "options": [
      "S, 2.63",
      "P, 3.63",
      "S, 3.63",
      "P, 2.63"
    ],
    "correct": 0,
    "answer": "S, 2.63",
    "solution": "Speed ratio S : P = 114 : 120 = 0.95\nS needs to run only 92.5 m; when P runs 100 m, S runs 95 m, so S wins.\nWhen S finishes 92.5 m, P has run 92.5 ÷ 0.95 = 97.37 m\nS wins by 100 − 97.37 = 2.63 m",
    "exam": "CHSL - 14 Aug 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 642,
    "question": "Anil and Arun started for car race from the same point in the same direction and at the same time on a circular track of length 2575 m with speeds 72 km/h and 90 km/h, respectively. After how much time (in seconds) will they meet again for the first time?",
    "options": [
      "520",
      "525",
      "510",
      "515"
    ],
    "correct": 3,
    "answer": "515",
    "solution": "Relative speed = 90 − 72 = 18 km/h = 5 m/s\nThey meet when the faster gains one lap: 2575 ÷ 5 = 515 seconds",
    "exam": "CHSL - 14 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 643,
    "question": "Speed of a train is 30 percent more than the speed of a car. Both start from point P at the same time and reach point Q at the same time. P and Q are 130 km apart from each other. On the way train stops for 30 minutes at a station. What is the speed of the train?",
    "options": [
      "78 km/hr",
      "72 km/hr",
      "60 km/hr",
      "70 km/hr"
    ],
    "correct": 0,
    "answer": "78 km/hr",
    "solution": "Let car speed = v, train speed = 1.3v\n130/v = 130/(1.3v) + 1/2 → 130/v − 100/v = 1/2\n30/v = 1/2, so v = 60 km/hr\nTrain speed = 1.3 × 60 = 78 km/hr",
    "exam": "CHSL - 14 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 644,
    "question": "A car moves at the speed of 108 km/hr after repairing and moves at the speed of 72 km/hr before repairing. It covers a distance of x km in 3 hours after repairing. How much time will it take to cover a distance of 5x km before repairing?",
    "options": [
      "25 hours 20 minutes",
      "24 hours",
      "20 hours 40 minutes",
      "22 hours 30 minutes"
    ],
    "correct": 3,
    "answer": "22 hours 30 minutes",
    "solution": "x = 108 × 3 = 324 km\n5x = 1620 km\nTime at 72 km/hr = 1620 ÷ 72 = 22.5 hours = 22 hours 30 minutes",
    "exam": "CHSL - 14 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 645,
    "question": "A man travelled a certain distance by train at the speed of 50 km/hr and walked back the same distance at the speed of 10 km/hr. If the whole journey took 12 hours, then what was the distance travelled by train?",
    "options": [
      "100 km",
      "180 km",
      "150 km",
      "120 km"
    ],
    "correct": 0,
    "answer": "100 km",
    "solution": "d/50 + d/10 = 12\n(d + 5d)/50 = 12 → 6d = 600\nd = 100 km",
    "exam": "CHSL - 14 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 646,
    "question": "A man makes four trips of equal distances. His speed on first trip was 720 km/hr and in each subsequent trip his speed was half of the previous trip. What is the average speed of the man in these four trips?",
    "options": [
      "104 km/hr",
      "156 km/hr",
      "192 km/hr",
      "288 km/hr"
    ],
    "correct": 2,
    "answer": "192 km/hr",
    "solution": "Speeds: 720, 360, 180, 90 km/hr over equal distances d\nTotal time = d(1 + 2 + 4 + 8)/720 = 15d/720\nAverage speed = 4d ÷ (15d/720) = 4 × 720/15 = 192 km/hr",
    "exam": "CHSL - 14 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 647,
    "question": "A truck covers three equal distances of 100 km at the speed of 200 km/hr, 300 km/hr and 600 km/hr. Find the average speed of the truck for the whole journey.",
    "options": [
      "300 km/h",
      "327 km/h",
      "366.66 km/h",
      "250 km/h"
    ],
    "correct": 0,
    "answer": "300 km/h",
    "solution": "Total time = 100/200 + 100/300 + 100/600 = 0.5 + 1/3 + 1/6 = 1 hr\nTotal distance = 300 km\nAverage speed = 300 ÷ 1 = 300 km/h",
    "exam": "CHSL - 15 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 648,
    "question": "Ram covers a distance in 8 hours and Mohan covers the same distance in 4 hours. If speed of Mohan is 10 km/hr more than Ram, then which of the following statements is/are correct?\nI. Speed of Mohan is 20 km/hr.\nII. Sum of their speed is 30 km/hr.",
    "options": [
      "Neither I nor II",
      "Both I and II",
      "Only II",
      "Only I"
    ],
    "correct": 1,
    "answer": "Both I and II",
    "solution": "d/4 − d/8 = 10, so d/8 = 10 and d = 80 km\nMohan = 80/4 = 20 km/hr, Ram = 80/8 = 10 km/hr\nSum = 30 km/hr, so both statements are correct",
    "exam": "CHSL - 15 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 649,
    "question": "Ankit went to Manali, for river rafting. He rows at the rate of 12 km/h in still water. To cover the same distance, it takes him twice as long to row up as to row down the river. Find the rate of flow of the river.",
    "options": [
      "6 km/h",
      "4 km/h",
      "8 km/h",
      "2 km/h"
    ],
    "correct": 1,
    "answer": "4 km/h",
    "solution": "Twice the time upstream means downstream speed = 2 × upstream speed\n12 + r = 2(12 − r)\n3r = 12, so r = 4 km/h",
    "exam": "CHSL - 15 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 650,
    "question": "A bus starts from a bus stand after every 50 minutes in the same direction. Mohit is walking in opposite direction with a speed of 50 km/hr. If Mohit meets each bus in 10 minutes, then what is the speed of bus?",
    "options": [
      "14.5 km/hr",
      "15 km/hr",
      "12.5 km/hr",
      "10.5 km/hr"
    ],
    "correct": 2,
    "answer": "12.5 km/hr",
    "solution": "Gap between buses = bus speed × 50 min\nThis gap is closed at relative speed (bus + Mohit) in 10 min\n50b = 10(b + 50), so 40b = 500\nb = 12.5 km/hr",
    "exam": "CHSL - 15 Mar 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 651,
    "question": "One third part of a certain journey is covered at the speed of 10 km/hr, one fourth part at the speed of 15 km/hr and the rest part at the speed of 20 km/hr. What will be the average speed for the whole journey?",
    "options": [
      "15 km/hr",
      "200/17 km/hr",
      "240/17 km/hr",
      "280/17 km/hr"
    ],
    "correct": 2,
    "answer": "240/17 km/hr",
    "solution": "Take the journey as 60 km: 20 km, 15 km and 25 km.\nTimes = 2 h + 1 h + 1.25 h = 4.25 h.\nAverage speed = 60/4.25 = 240/17 km/hr.",
    "exam": "CHSL - 16 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 652,
    "question": "The speed of a boat downstream is 25 km/hr and the speed of the stream is 3 km/hr. How much total time will the boat take to cover 100 km downstream and 57 km upstream?",
    "options": [
      "8 hours",
      "7 hours",
      "10 hours",
      "10.5 hours"
    ],
    "correct": 1,
    "answer": "7 hours",
    "solution": "Boat speed in still water = 25 − 3 = 22, so upstream speed = 19 km/hr.\nTime = 100/25 + 57/19 = 4 + 3 = 7 hours.",
    "exam": "CHSL - 16 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 653,
    "question": "A 360 m long train crosses an electric pole in 30 seconds and crosses another train of the same length travelling in the opposite direction in 15 seconds. What is the speed of the second train?",
    "options": [
      "60 m/s",
      "24 m/s",
      "36 m/s",
      "12 m/s"
    ],
    "correct": 2,
    "answer": "36 m/s",
    "solution": "Speed of first train = 360/30 = 12 m/s.\nRelative speed = (360 + 360)/15 = 48 m/s.\nSecond train = 48 − 12 = 36 m/s.",
    "exam": "CHSL - 16 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 654,
    "question": "Kapila covers a distance of 1200 meters in 10 minutes. What is the speed of Kapila?",
    "options": [
      "1.2 kmph",
      "72 kmph",
      "120 kmph",
      "7.2 kmph"
    ],
    "correct": 3,
    "answer": "7.2 kmph",
    "solution": "Speed = 1200/600 = 2 m/s.\nIn km/h: 2 × 18/5 = 7.2 kmph.",
    "exam": "CHSL - 16 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 655,
    "question": "Two trains that are 125 metres and 99 metres in length, respectively, are running in opposite directions at the speeds of 40 km/h and 32 km/h, respectively. In how much time will they be completely clear of each other from the moment they meet?",
    "options": [
      "10.2 sec",
      "11.2 sec",
      "9.2 sec",
      "12.2 sec"
    ],
    "correct": 1,
    "answer": "11.2 sec",
    "solution": "Relative speed = 72 km/h = 20 m/s.\nTotal length = 224 m.\nTime = 224/20 = 11.2 sec.",
    "exam": "CHSL - 17 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 656,
    "question": "A and B are running on a circular track of length 1400 metres. The speed of A is 33 m/sec and the speed of B is 47 m/sec. They start from the same point at the same time in the opposite direction. After how much time will they meet for the second time?",
    "options": [
      "33 sec",
      "38 sec",
      "35 sec",
      "32 sec"
    ],
    "correct": 2,
    "answer": "35 sec",
    "solution": "Opposite directions, so relative speed = 33 + 47 = 80 m/s\nThey meet each time they jointly cover 1400 m: 1400/80 = 17.5 s\nSecond meeting = 2 × 17.5 = 35 s",
    "exam": "CHSL - 17 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 657,
    "question": "By driving the car at an average speed of 40 km per hour, I reach my destination in 7 hours. With what speed I can reach the same destination in 5 hours?",
    "options": [
      "50 km per hour",
      "56 km per hour",
      "55 km per hour",
      "65 km per hour"
    ],
    "correct": 1,
    "answer": "56 km per hour",
    "solution": "Distance = 40 × 7 = 280 km\nRequired speed = 280/5 = 56 km/h",
    "exam": "CHSL - 17 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 658,
    "question": "In a circular race of 1500 m, Anil and Bilal start from the same point and at the same time with speeds of 36 km/h and 54 km/h respectively. When will they meet again for the first time on the track when they are running in the same direction?",
    "options": [
      "300 sec",
      "250 sec",
      "240 sec",
      "320 sec"
    ],
    "correct": 0,
    "answer": "300 sec",
    "solution": "36 km/h = 10 m/s, 54 km/h = 15 m/s\nSame direction, relative speed = 5 m/s\nTime to gain one lap = 1500/5 = 300 s",
    "exam": "CHSL - 17 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 659,
    "question": "Two trains 320 m and 205 m in length are running towards each other on parallel lines. One train runs at the rate of 70 kmph and the other train runs at the rate of 56 kmph. Find the time they will take to cross each other (in seconds).",
    "options": [
      "10",
      "20",
      "12",
      "15"
    ],
    "correct": 3,
    "answer": "15",
    "solution": "Relative speed = 70 + 56 = 126 km/h = 35 m/s\nTotal length = 320 + 205 = 525 m\nTime = 525/35 = 15 s",
    "exam": "CHSL - 17 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 660,
    "question": "Aman drove from home to a town at the speed of 60 km/hr and on his return journey, he drove at the speed of 30 km/hr and also took an hour longer to reach home. What distance did he cover each way?",
    "options": [
      "75 km",
      "55 km",
      "60 km",
      "80 km"
    ],
    "correct": 2,
    "answer": "60 km",
    "solution": "d/30 − d/60 = 1\nd/60 = 1\nd = 60 km",
    "exam": "CHSL - 17 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 661,
    "question": "The distance between P and Q is 720 km. A train leaves P at 6 am and runs at a speed of 20 m/s. The train stops on the way for 1 hour 30 minutes. At what time train will reach at Q?",
    "options": [
      "5:00 pm",
      "4:45 pm",
      "5:15 pm",
      "5:30 pm"
    ],
    "correct": 3,
    "answer": "5:30 pm",
    "solution": "20 m/s = 72 km/h\nRunning time = 720/72 = 10 hours\nTotal = 10 h + 1 h 30 min = 11 h 30 min\n6 am + 11 h 30 min = 5:30 pm",
    "exam": "CHSL - 17 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 662,
    "question": "Two people A and B are at a distance of 220 km from each other at 10:30 AM. After 30 minutes, A starts moving towards B at a speed of 40 km/hr while at 12 PM, B starts moving away from A at a speed of 30 km/hr. At what time will they meet on the next day?",
    "options": [
      "7:00 AM",
      "4:00 AM",
      "5:30 AM",
      "6:00 AM"
    ],
    "correct": 3,
    "answer": "6:00 AM",
    "solution": "A starts at 11:00 AM and covers 40 km by 12 PM; gap = 180 km\nAfter 12 PM, A gains 40 − 30 = 10 km/hr\nTime = 180/10 = 18 hours → 6:00 AM next day",
    "exam": "CHSL - 17 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 663,
    "question": "The ratio between the speeds of two cars is 5 : 7. If the first car runs 200 km in 4 hours, then what is the speed of second car?",
    "options": [
      "65 kmph",
      "60 kmph",
      "50 kmph",
      "70 kmph"
    ],
    "correct": 3,
    "answer": "70 kmph",
    "solution": "Speed of first car = 200/4 = 50 kmph\nSecond car = 50 × 7/5 = 70 kmph",
    "exam": "CHSL - 20 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 664,
    "question": "A train of length 300 metres crosses a tree in 20 seconds and crosses another train of the same length travelling in opposite direction in 25 seconds. What is the speed of the second train?",
    "options": [
      "10 m/s",
      "12 m/s",
      "15 m/s",
      "9 m/s"
    ],
    "correct": 3,
    "answer": "9 m/s",
    "solution": "Speed of first train = 300/20 = 15 m/s\nRelative speed = (300 + 300)/25 = 24 m/s\nSpeed of second train = 24 − 15 = 9 m/s",
    "exam": "CHSL - 20 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 665,
    "question": "Excluding stoppages, the speed of a bus is 60 kmph and including stoppages, it is 54 kmph. For how many minutes does the bus stop per hour?",
    "options": [
      "4 mins",
      "6 mins",
      "7 mins",
      "5 mins"
    ],
    "correct": 1,
    "answer": "6 mins",
    "solution": "Distance lost per hour = 60 − 54 = 6 km\nTime to cover 6 km at 60 kmph = 6/60 hour\n= 6 minutes",
    "exam": "CHSL - 20 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 666,
    "question": "What is the time taken by Mohan to cover one round of a circular park of diameter 420 m, if he walks at a speed of 9 km/h?",
    "options": [
      "8.8 minutes",
      "4.4 minutes",
      "6.6 minutes",
      "3.3 minutes"
    ],
    "correct": 0,
    "answer": "8.8 minutes",
    "solution": "Circumference = π × 420 = 22/7 × 420 = 1320 m\n9 km/h = 9000 ÷ 60 = 150 m per minute\nTime = 1320 ÷ 150 = 8.8 minutes",
    "exam": "CHSL - 20 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 667,
    "question": "A man can cover a certain distance in 2 hours and 10 minutes if he walks at the rate of 12 km/hr. If he covers the same distance on cycle at the rate of 13 km/hr, then find the time taken by him.",
    "options": [
      "90 minutes",
      "110 minutes",
      "120 minutes",
      "115 minutes"
    ],
    "correct": 2,
    "answer": "120 minutes",
    "solution": "2 h 10 min = 13/6 h\nDistance = 12 × 13/6 = 26 km\nTime at 13 km/hr = 26 ÷ 13 = 2 h = 120 minutes",
    "exam": "CHSL - 20 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 668,
    "question": "Farhan and Aman are going from Delhi to Haryana. The difference and sum of their speeds are 40 km/hour and 60 km/hour respectively. If in a race Farhan can finish 8 minutes earlier than Aman, then find the distance they both should cover.",
    "options": [
      "5/3 km",
      "8/3 km",
      "3/5 km",
      "3/8 km"
    ],
    "correct": 0,
    "answer": "5/3 km",
    "solution": "Speeds: (60 + 40)/2 = 50 km/h and (60 − 40)/2 = 10 km/h\n8 minutes = 2/15 h\nd/10 − d/50 = 2/15, so 4d/50 = 2/15\nd = 5/3 km",
    "exam": "CHSL - 21 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 669,
    "question": "A person goes to his office by scooter at the speed of 80 km/hr and reaches 60 minutes earlier. If he goes at the speed 50 km/hr, then he reaches 48 minutes late. What will be the speed of the scooter to reach on the usual time?",
    "options": [
      "64 km/hr",
      "66 km/hr",
      "60 km/hr",
      "62 km/hr"
    ],
    "correct": 2,
    "answer": "60 km/hr",
    "solution": "Time difference = 60 + 48 = 108 min = 1.8 h\nd/50 − d/80 = 1.8, so 3d/400 = 1.8, d = 240 km\nUsual time = 240/80 + 1 = 4 h\nSpeed = 240 ÷ 4 = 60 km/hr",
    "exam": "CHSL - 21 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 670,
    "question": "A 1800 metres long train crosses a man walking in opposite direction in 10 seconds. If the speed of train is 8 times to the speed of man, then what is the speed of train?",
    "options": [
      "576 km/hr",
      "640 km/hr",
      "596 km/hr",
      "570 km/hr"
    ],
    "correct": 0,
    "answer": "576 km/hr",
    "solution": "Relative speed = 1800 ÷ 10 = 180 m/s\nTrain 8x + man x = 9x = 180, so x = 20 m/s\nTrain = 160 m/s = 160 × 18/5 = 576 km/hr",
    "exam": "CHSL - 21 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 671,
    "question": "A train starts from a place S at 10:00 a.m. and arrives at another place T at 2:30 p.m. on the same day. If the speed of the train is 40 m/s, then what will be the distance covered by the train?",
    "options": [
      "706 km",
      "648 km",
      "726 km",
      "616 km"
    ],
    "correct": 1,
    "answer": "648 km",
    "solution": "Time = 4.5 hours\n40 m/s = 40 × 18/5 = 144 km/h\nDistance = 144 × 4.5 = 648 km",
    "exam": "CHSL - 21 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 672,
    "question": "On parallel tracks, two trains of equal length are moving at speeds of 46 and 36 kilometres per hour in the same direction. In 36 seconds, the quicker train overtakes the slower one. The length of each train is:",
    "options": [
      "60 metre",
      "50 metre",
      "56 metre",
      "52 metre"
    ],
    "correct": 1,
    "answer": "50 metre",
    "solution": "Relative speed = 10 km/h = 25/9 m/s\nDistance covered = 25/9 × 36 = 100 m = sum of both lengths\nEach train = 50 m",
    "exam": "CHSL - 7 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 673,
    "question": "Aman decided to cover a distance of 12 km in 78 minutes. He decided to cover the initial two-thirds of the distance at 10 km/h and the remaining at some different speed. Find the speed for the last one-third of the distance.",
    "options": [
      "7.8 km/h",
      "8 km/h",
      "8.4 km/h",
      "9 km/h"
    ],
    "correct": 1,
    "answer": "8 km/h",
    "solution": "First 8 km at 10 km/h takes 48 minutes\nRemaining 4 km in 30 minutes\nSpeed = 4 ÷ 0.5 = 8 km/h",
    "exam": "CHSL - 7 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 674,
    "question": "A train running at 26.5 km/h takes 18 s to pass a platform. Next, it takes 12 s to pass a man walking at 5 km/h in the opposite direction. Find the length of the platform.",
    "options": [
      "22.5 m",
      "27.5 m",
      "10.0 m",
      "12.5 m"
    ],
    "correct": 1,
    "answer": "27.5 m",
    "solution": "Relative speed with man = 31.5 km/h = 8.75 m/s\nTrain length = 8.75 × 12 = 105 m\nTrain speed = 26.5 km/h = 53/7.2 m/s; in 18 s it covers 132.5 m\nPlatform = 132.5 − 105 = 27.5 m",
    "exam": "CHSL - 7 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 675,
    "question": "The speed of a boat in still water is 9 km/h. The speed of the stream is 1.5 km/h. A man rows a distance of 105 km from one place to another and comes back to the starting place. What will be the total time taken by him?",
    "options": [
      "24 hours",
      "23 hours",
      "21 hours",
      "22 hours"
    ],
    "correct": 0,
    "answer": "24 hours",
    "solution": "Downstream speed = 10.5 km/h, time = 105/10.5 = 10 h\nUpstream speed = 7.5 km/h, time = 105/7.5 = 14 h\nTotal = 24 hours",
    "exam": "CHSL - 7 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 676,
    "question": "A ship goes at 18 km/h downstream and at 16 km/h upstream. What will be the speed of the ship in still water?",
    "options": [
      "14 km/h",
      "17 km/h",
      "16 km/h",
      "15 km/h"
    ],
    "correct": 1,
    "answer": "17 km/h",
    "solution": "Speed in still water = (downstream + upstream)/2\n= (18 + 16)/2 = 17 km/h",
    "exam": "CHSL - 7 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 677,
    "question": "A boat can move upstream at 25 km/h and downstream at 35 km/h. What is the speed of the current?",
    "options": [
      "10 km/h",
      "15 km/h",
      "5 km/h",
      "22.5 km/h"
    ],
    "correct": 2,
    "answer": "5 km/h",
    "solution": "Speed of current = (downstream − upstream)/2\n= (35 − 25)/2 = 5 km/h",
    "exam": "CHSL - 8 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 678,
    "question": "A bus travels for three hours at 60 km/h, four hours at 50 km/h and the next five hours at 50 km/h. Find its average speed.",
    "options": [
      "52.5 km/h",
      "52 km/h",
      "46 km/h",
      "50 km/h"
    ],
    "correct": 0,
    "answer": "52.5 km/h",
    "solution": "Distance = 180 + 200 + 250 = 630 km\nTime = 3 + 4 + 5 = 12 h\nAverage speed = 630 ÷ 12 = 52.5 km/h",
    "exam": "CHSL - 8 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 679,
    "question": "The speed of a car is 63 km/h. What is the distance travelled by it in 10 seconds?",
    "options": [
      "175 m",
      "1.75 km",
      "185 m",
      "17.5 m"
    ],
    "correct": 0,
    "answer": "175 m",
    "solution": "63 km/h = 63 × 5/18 = 17.5 m/s\nDistance = 17.5 × 10 = 175 m",
    "exam": "CHSL - 8 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 680,
    "question": "In a linear race of 1000 m, Prakash beats Ved by 280 m, while Ved beats Rahul by 100 m. By how many metres does Prakash beat Rahul, in the same race?",
    "options": [
      "346",
      "350",
      "352",
      "348"
    ],
    "correct": 2,
    "answer": "352",
    "solution": "When Prakash runs 1000 m, Ved runs 720 m\nWhen Ved runs 1000 m, Rahul runs 900 m, so for 720 m Rahul runs 648 m\nPrakash beats Rahul by 1000 − 648 = 352 m",
    "exam": "CHSL - 8 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 681,
    "question": "A car covers the first 210 km at a speed of 70 km/h. It covered the next 170 km at a speed of 85 km/h. What is its average speed?",
    "options": [
      "72 km/h",
      "76 km/h",
      "74 km/h",
      "68 km/h"
    ],
    "correct": 1,
    "answer": "76 km/h",
    "solution": "Time = 210/70 + 170/85 = 3 + 2 = 5 h\nAverage speed = 380 ÷ 5 = 76 km/h",
    "exam": "CHSL - 8 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 682,
    "question": "A train traveling at 80 km/h crosses another train traveling in the same direction at 26 km/h in 30 seconds. What is the combined length of both the trains?",
    "options": [
      "400 m",
      "450 m",
      "550 m",
      "350 m"
    ],
    "correct": 1,
    "answer": "450 m",
    "solution": "Relative speed = 80 − 26 = 54 km/h = 15 m/s\nCombined length = 15 × 30 = 450 m",
    "exam": "CHSL - 8 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 683,
    "question": "Anil completed a certain journey by a car. If he covered 35% of the distance at 70 km/h, 40% of the distance at 80 km/h and the remaining distance at 50 km/h, his average speed (in km/h) for the entire journey is:",
    "options": [
      "66 3/3 km/h",
      "66 2/3 km/h",
      "66 1/3 km/h",
      "66 4/3 km/h"
    ],
    "correct": 1,
    "answer": "66 2/3 km/h",
    "solution": "Take the distance as 100 km\nTime = 35/70 + 40/80 + 25/50 = 0.5 + 0.5 + 0.5 = 1.5 h\nAverage speed = 100 ÷ 1.5 = 66 2/3 km/h",
    "exam": "CHSL - 9 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 684,
    "question": "A train travelling from Mumbai to Goa covered the first 420 km at a speed of 60 km/h and then covered the remaining 195 km at a speed of 65 km/h. Find its average speed in km/h.",
    "options": [
      "63.5",
      "61.5",
      "62",
      "62.3"
    ],
    "correct": 1,
    "answer": "61.5",
    "solution": "Time = 420/60 + 195/65 = 7 + 3 = 10 h\nAverage speed = 615 ÷ 10 = 61.5 km/h",
    "exam": "CHSL - 9 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 685,
    "question": "Two people A and B started running from the same point on a circular track of length 400 m in opposite directions with initial speeds of 10 m/s and 40 m/s, respectively. Whenever they meet, A's speed doubles and B's speed halves. After what time from the start will they meet for the third time?",
    "options": [
      "30 sec",
      "24 sec",
      "26 sec",
      "28 sec"
    ],
    "correct": 2,
    "answer": "26 sec",
    "solution": "Each meeting needs a combined 400 m.\n1st: 400/(10 + 40) = 8 s. Speeds become 20 and 20.\n2nd: 400/40 = 10 s. Speeds become 40 and 10.\n3rd: 400/50 = 8 s. Total = 8 + 10 + 8 = 26 s.",
    "exam": "CHSL - 9 Aug 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 686,
    "question": "A car travels a distance of 60 km at uniform speed. If the speed of car is increased by 8 km/hr, then it takes 2 hours less to cover the same distance. What is the original speed of the car?",
    "options": [
      "12 km/hr",
      "16 km/hr",
      "10 km/hr",
      "15 km/hr"
    ],
    "correct": 0,
    "answer": "12 km/hr",
    "solution": "60/s − 60/(s + 8) = 2.\nTry s = 12: 60/12 − 60/20 = 5 − 3 = 2. ✓\nOriginal speed = 12 km/hr.",
    "exam": "CHSL - 9 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 687,
    "question": "A car covers a distance of 40 km in 24 minutes. If its speed is decreased by 40 km/hr, then what will be the time taken by it to cover the same distance?",
    "options": [
      "48 minutes",
      "36 minutes",
      "45 minutes",
      "40 minutes"
    ],
    "correct": 3,
    "answer": "40 minutes",
    "solution": "Speed = 40 ÷ (24/60) = 100 km/hr.\nNew speed = 60 km/hr.\nTime = 40/60 hr = 40 minutes.",
    "exam": "CHSL - 9 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 688,
    "question": "A car left 60 minutes early than the scheduled time but in order to reach its destination 280 km away in time, it has to slow its usual speed by 14 km/hr. What is the usual speed of the car?",
    "options": [
      "77 km/hr",
      "70 km/hr",
      "66 km/hr",
      "63 km/hr"
    ],
    "correct": 1,
    "answer": "70 km/hr",
    "solution": "280/(s − 14) − 280/s = 1.\nTry s = 70: 280/56 − 280/70 = 5 − 4 = 1. ✓\nUsual speed = 70 km/hr.",
    "exam": "CHSL - 9 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 689,
    "question": "Two trains, one 125 metres and the other 375 metres long are running in opposite directions on parallel tracks, at the speed of 81 km/hr and 63 km/hr respectively. How much time will they take to cross each other?",
    "options": [
      "25 seconds",
      "15 seconds",
      "12.5 seconds",
      "22.5 seconds"
    ],
    "correct": 2,
    "answer": "12.5 seconds",
    "solution": "Relative speed = 81 + 63 = 144 km/hr = 40 m/s\nTotal length = 125 + 375 = 500 m\nTime = 500 ÷ 40 = 12.5 seconds",
    "exam": "CHSL - 9 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 690,
    "question": "The speed of a boat in still water is 9 km/hr and the speed of the stream is 6 km/hr. If a man goes a distance of 45 km against the stream and comes back to the starting point, then what is the total time taken by him?",
    "options": [
      "20 hours",
      "30 hours",
      "24 hours",
      "18 hours"
    ],
    "correct": 3,
    "answer": "18 hours",
    "solution": "Upstream speed = 3 km/hr: 45 ÷ 3 = 15 hours\nDownstream speed = 15 km/hr: 45 ÷ 15 = 3 hours\nTotal = 18 hours",
    "exam": "MTS - 10 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 691,
    "question": "A 1000 metres long train is running at the speed of 72 km/hr. If it crosses a bridge in 85 seconds, then what is the length of the bridge?",
    "options": [
      "800 metres",
      "700 metres",
      "950 metres",
      "750 metres"
    ],
    "correct": 1,
    "answer": "700 metres",
    "solution": "72 km/hr = 20 m/s\nDistance in 85 s = 20 × 85 = 1700 m\nBridge = 1700 − 1000 = 700 metres",
    "exam": "MTS - 10 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 692,
    "question": "A car covers the first 140 km of a journey in 10 hours and the next 260 km in 15 hours. What is the average speed of the car for the whole journey?",
    "options": [
      "16 km/hr",
      "14 km/hr",
      "10 km/hr",
      "15 km/hr"
    ],
    "correct": 0,
    "answer": "16 km/hr",
    "solution": "Total distance = 140 + 260 = 400 km\nTotal time = 10 + 15 = 25 h\nAverage speed = 400 ÷ 25 = 16 km/hr",
    "exam": "MTS - 10 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 693,
    "question": "Two stations A and B are 230 km apart on a straight line. One train starts from A at 4 a.m. and travels towards B at 40 km/hr. Another train starts from B at 5 a.m. and travels towards A at a speed of 55 km/hr. At what time will they meet?",
    "options": [
      "10 a.m.",
      "7 a.m.",
      "6 a.m.",
      "8 a.m."
    ],
    "correct": 1,
    "answer": "7 a.m.",
    "solution": "By 5 a.m. the first train covers 40 km; gap = 190 km\nRelative speed = 40 + 55 = 95 km/hr\nTime = 190 ÷ 95 = 2 h, so they meet at 7 a.m.",
    "exam": "MTS - 10 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 694,
    "question": "Ram walks at the speed of 12 km/hr and reaches his school 12 minutes late. If he walks at 16 km/hr, then he reaches 8 minutes before the scheduled time. What is the distance of his school from his house?",
    "options": [
      "16 km",
      "30 km",
      "20 km",
      "24 km"
    ],
    "correct": 0,
    "answer": "16 km",
    "solution": "Time difference = 12 + 8 = 20 min = 1/3 h\nd/12 − d/16 = 1/3\nd/48 = 1/3, d = 16 km",
    "exam": "MTS - 11 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 695,
    "question": "A car travels from A to B at 44 km/hr and returns from B to A at 66 km/hr. Find its average speed during the whole journey.",
    "options": [
      "63.3 km/hr",
      "52.8 km/hr",
      "68.2 km/hr",
      "55.4 km/hr"
    ],
    "correct": 1,
    "answer": "52.8 km/hr",
    "solution": "Equal distances: average = 2xy/(x + y)\n= 2 × 44 × 66 / 110\n= 52.8 km/hr",
    "exam": "MTS - 11 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 696,
    "question": "A man covers half part of a certain distance at 60 km/hr. He covers 40 percent of remaining distance at the speed of 12 km/hr and covers rest of the distance at the speed of 18 km/hr. What is his average speed for the entire journey?",
    "options": [
      "24 km/hr",
      "58/3 km/hr",
      "36 km/hr",
      "40 km/hr"
    ],
    "correct": 0,
    "answer": "24 km/hr",
    "solution": "Take distance 100 km: 50 km at 60, 20 km at 12, 30 km at 18\nTime = 5/6 + 5/3 + 5/3 = 25/6 h\nAverage = 100 ÷ 25/6 = 24 km/hr",
    "exam": "MTS - 11 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 697,
    "question": "A man can row 12 km/hr in still water. It takes him 4 times as long to row up as to row down the river. The speed of the stream is:",
    "options": [
      "7.2 km/hr",
      "3.6 km/hr",
      "9.8 km/hr",
      "4.9 km/hr"
    ],
    "correct": 0,
    "answer": "7.2 km/hr",
    "solution": "Time ratio 4:1 means downstream speed = 4 × upstream speed\n12 + s = 4(12 − s)\n5s = 36, s = 7.2 km/hr",
    "exam": "MTS - 11 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 698,
    "question": "Sameer walks a certain distance and rides back taking a total time of 40 minutes. He could walk both ways in 70 minutes. How long would it take for him to ride both ways?",
    "options": [
      "7 minutes",
      "5 minutes",
      "10 minutes",
      "15 minutes"
    ],
    "correct": 2,
    "answer": "10 minutes",
    "solution": "Walk one way = 70 ÷ 2 = 35 min\nRide one way = 40 − 35 = 5 min\nRide both ways = 10 min",
    "exam": "MTS - 11 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 699,
    "question": "Two cyclists start at the same time from opposite ends of a 200 km long straight road. One cyclist travels at a speed of 20 km/h and the other at a speed of 30 km/h. How long will it take them to meet?",
    "options": [
      "5 hours",
      "4 hours",
      "5.5 hours",
      "4.5 hours"
    ],
    "correct": 1,
    "answer": "4 hours",
    "solution": "Relative speed = 20 + 30 = 50 km/h\nTime = 200 ÷ 50 = 4 hours",
    "exam": "MTS - 11 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 700,
    "question": "If the ratio among the time taken by three cars to travel a certain distance is 2 : 3 : 5, then the ratio of speeds of these cars will be:",
    "options": [
      "10 : 6 : 15",
      "15 : 9 : 8",
      "10 : 15 : 8",
      "15 : 10 : 6"
    ],
    "correct": 3,
    "answer": "15 : 10 : 6",
    "solution": "Speed is inversely proportional to time\n1/2 : 1/3 : 1/5\nMultiply by 30: 15 : 10 : 6",
    "exam": "MTS - 11 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 701,
    "question": "Neha walks at the rate of 8 km/h and crosses a bridge in 27 minutes. What is the length of the bridge in metres?",
    "options": [
      "4850",
      "3600",
      "3000",
      "2400"
    ],
    "correct": 1,
    "answer": "3600",
    "solution": "Distance = 8 × 27/60 km\n= 3.6 km = 3600 m",
    "exam": "MTS - 11 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 702,
    "question": "A man rows to a place at a distance of 72 km and comes back in 36 hours. He finds that he can row 12 km with the stream in the same time as 4 km against the stream. The speed (in km/h, rounded off to 2 decimal places) of the stream is:",
    "options": [
      "3.75",
      "2.45",
      "2.67",
      "2.33"
    ],
    "correct": 2,
    "answer": "2.67",
    "solution": "Downstream speed = 3 × upstream speed u\n72/(3u) + 72/u = 36, so 96/u = 36, u = 8/3\nDownstream = 8\nStream = (8 − 8/3)/2 = 8/3 ≈ 2.67 km/h",
    "exam": "MTS - 11 Sep 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 703,
    "question": "A thief noticed a policeman at a distance of 500 m away from him. The thief starts running at a speed of 60 km/h and the policeman chased him running at a speed of 70 km/h. Find the time taken by the policeman to catch the thief (in minutes).",
    "options": [
      "15",
      "10",
      "3",
      "6"
    ],
    "correct": 2,
    "answer": "3",
    "solution": "Relative speed = 70 − 60 = 10 km/h\nGap = 500 m = 0.5 km\nTime = 0.5 ÷ 10 = 0.05 h = 3 minutes",
    "exam": "MTS - 11 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 704,
    "question": "Two-fifth of a journey is covered at a speed of 45 km/h, and the remaining distance is covered at the rate of 63 km/h. The average speed for the whole journey (in km/h, rounded off to the nearest integer) is:",
    "options": [
      "60",
      "58",
      "54",
      "55"
    ],
    "correct": 2,
    "answer": "54",
    "solution": "Take total distance = 1\nTime = (2/5)/45 + (3/5)/63 = 2/225 + 1/105 = 29/1575\nAverage speed = 1575/29 ≈ 54.3, about 54 km/h",
    "exam": "MTS - 11 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 705,
    "question": "Two trains A and B, 210 m and 150 m, respectively, in length, are running in the same direction on parallel lines. If the speed of A and B be 110 km/h and 128 km/h, respectively, then what will be the time (in seconds) taken by train B to cross train A?",
    "options": [
      "72",
      "74",
      "71",
      "70"
    ],
    "correct": 0,
    "answer": "72",
    "solution": "Relative speed = 128 − 110 = 18 km/h = 5 m/s\nDistance = 210 + 150 = 360 m\nTime = 360 ÷ 5 = 72 seconds",
    "exam": "MTS - 11 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 706,
    "question": "A boy can swim in still water at a speed of 40 km/hr. If the speed of the current would have been 15 km/hr, then find the time in which the boy could swim 25 km upstream.",
    "options": [
      "2 hours",
      "2.5 hours",
      "1 hour",
      "3 hours"
    ],
    "correct": 2,
    "answer": "1 hour",
    "solution": "Upstream speed = 40 − 15 = 25 km/hr\nTime = 25 ÷ 25 = 1 hour",
    "exam": "MTS - 12 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 707,
    "question": "A girl goes from A to B with speed 60 km/hr and return from B to A with speed 30 km/hr. If whole journey takes 5 hours, then what is the distance between A and B?",
    "options": [
      "200 km",
      "100 km",
      "50 km",
      "90 km"
    ],
    "correct": 1,
    "answer": "100 km",
    "solution": "Let distance = d\nd/60 + d/30 = 5, so 3d/60 = 5\nd = 100 km",
    "exam": "MTS - 12 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 708,
    "question": "Dinesh makes four trips of equal distances. His speed on first trip was 140 km/hr and in each subsequent trip his speed was half of the previous trip. What is the average speed of Dinesh in these four trips?",
    "options": [
      "40 km/hr",
      "44 km/hr",
      "(112/3) km/hr",
      "(124/3) km/hr"
    ],
    "correct": 2,
    "answer": "(112/3) km/hr",
    "solution": "Speeds: 140, 70, 35, 17.5 km/hr; take each trip = 140 km\nTimes = 1 + 2 + 4 + 8 = 15 hours\nAverage = 560 ÷ 15 = 112/3 km/hr",
    "exam": "MTS - 12 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 709,
    "question": "Krishna travels from point A to point B in 6 hours and returns back to point A from point B in 5 hours. Point A and point B are 220 miles apart along a straight highway. What is the average speed of Krishna for the whole journey?",
    "options": [
      "44 miles/hr",
      "40 miles/hr",
      "50 miles/hr",
      "22 miles/hr"
    ],
    "correct": 1,
    "answer": "40 miles/hr",
    "solution": "Total distance = 2 × 220 = 440 miles\nTotal time = 6 + 5 = 11 hours\nAverage speed = 440 ÷ 11 = 40 miles/hr",
    "exam": "MTS - 12 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 710,
    "question": "Time taken by boat to cover a distance of x km in upstream is 3 hours more than the time taken by the boat to cover the same distance in downstream. Speed of the boat in upstream is 8 km/hr. Which of the following statement(s) is/are correct?\nI. If the value of x is 48 km, then speed of boat in downstream is 16 km/hr.\nII. If the speed of boat in downstream is 12 km/hr, then the value of x is 48 km.",
    "options": [
      "Neither I nor II",
      "Only II",
      "Only I",
      "Both I and II"
    ],
    "correct": 2,
    "answer": "Only I",
    "solution": "I: upstream time = 48/8 = 6 h, so downstream time = 3 h; speed = 48/3 = 16 km/hr, correct\nII: x/8 − x/12 = 3 gives x/24 = 3, x = 72 km, not 48\nOnly I is correct",
    "exam": "MTS - 12 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 711,
    "question": "A bus travels first 100 km at a speed of 100 km/hr. It covers next 150 km at a speed of 90 km/hr. What is the average speed?",
    "options": [
      "120.50 km/hr",
      "93.75 km/hr",
      "100.25 km/hr",
      "156.25 km/hr"
    ],
    "correct": 1,
    "answer": "93.75 km/hr",
    "solution": "Time = 100/100 + 150/90 = 1 + 5/3 = 8/3 hours\nAverage speed = 250 ÷ 8/3 = 93.75 km/hr",
    "exam": "MTS - 12 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 712,
    "question": "A boy can row upstream at 12 km/hr and downstream at 23 km/hr. What is the speed of the stream?",
    "options": [
      "3.5 km/hr",
      "4.5 km/hr",
      "6.5 km/hr",
      "5.5 km/hr"
    ],
    "correct": 3,
    "answer": "5.5 km/hr",
    "solution": "Stream speed = (downstream − upstream)/2\n= (23 − 12)/2 = 5.5 km/hr",
    "exam": "MTS - 12 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 713,
    "question": "A thief is spotted by a policeman from a distance of 600 m. The thief starts running at a speed of 20 km/h and the policeman chases him running at a speed of 25 km/h. Find the distance between them after 6 minutes (in metres).",
    "options": [
      "300",
      "200",
      "50",
      "100"
    ],
    "correct": 3,
    "answer": "100",
    "solution": "Relative speed = 5 km/h\nGap closed in 6 min = 5 × 6/60 = 0.5 km = 500 m\nDistance left = 600 − 500 = 100 m",
    "exam": "MTS - 12 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 714,
    "question": "Two trains having the same speed are running in opposite directions. If the length of each train is 120 metres and they cross each other in 8 seconds, then, what is the speed of each train (in km/h)?",
    "options": [
      "54",
      "60",
      "45",
      "50"
    ],
    "correct": 0,
    "answer": "54",
    "solution": "Relative speed = (120 + 120)/8 = 30 m/s = 2 × speed\nEach train = 15 m/s = 15 × 18/5 = 54 km/h",
    "exam": "MTS - 12 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 715,
    "question": "Sandeep drives a distance of 500 metres to a store in 175 seconds. Then he drives 400 metres to another store in 125 seconds. What is his average speed (in m/s)?",
    "options": [
      "3.5",
      "3",
      "2",
      "2.5"
    ],
    "correct": 1,
    "answer": "3",
    "solution": "Total distance = 900 m\nTotal time = 300 s\nAverage speed = 900 ÷ 300 = 3 m/s",
    "exam": "MTS - 12 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 716,
    "question": "A taxi goes from city P to city Q at an average speed of 60 km/h. On the return journey, due to traffic, the average speed of the taxi falls by 20 km/h. Find the average speed of a taxi (in km/h) for the entire journey.",
    "options": [
      "46",
      "40",
      "42",
      "48"
    ],
    "correct": 3,
    "answer": "48",
    "solution": "Return speed = 40 km/h\nFor equal distances, average = 2ab/(a + b)\n= 2 × 60 × 40/100 = 48 km/h",
    "exam": "MTS - 12 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 717,
    "question": "Two places A and B are 60 km apart from each other on a highway. A car starts from A and another car from B at the same time. If they move in the same direction, they meet each other in 6 hours. If they move in the opposite direction towards each other, they meet in 1 hour 30 minutes. Find the speeds of the cars (in km/h).",
    "options": [
      "15, 18",
      "15, 20",
      "25, 15",
      "25, 20"
    ],
    "correct": 2,
    "answer": "25, 15",
    "solution": "Same direction: a − b = 60/6 = 10\nTowards each other: a + b = 60/1.5 = 40\na = 25, b = 15 km/h",
    "exam": "MTS - 12 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 718,
    "question": "A thief is spotted by a policeman from a distance of 249 m. When the policeman starts the chase, the thief also starts running. Assuming the speed of the thief is 4 m/s and that of the policeman is 7 m/s, how far the thief would have run before he is overtaken by the policeman?",
    "options": [
      "521 m",
      "332 m",
      "747 m",
      "249 m"
    ],
    "correct": 1,
    "answer": "332 m",
    "solution": "Relative speed = 7 − 4 = 3 m/s\nTime to catch = 249 ÷ 3 = 83 s\nThief runs 4 × 83 = 332 m",
    "exam": "MTS - 12 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 719,
    "question": "Lucknow Shatabdi Express leaves Varanasi at 3:30 p.m. and reaches Lucknow at 8:30 p.m. on the same day. The average speed of the train is 140 km/h. What is the distance (in km) from Varanasi to Lucknow?",
    "options": [
      "725",
      "675",
      "750",
      "700"
    ],
    "correct": 3,
    "answer": "700",
    "solution": "Time taken = 8:30 − 3:30 = 5 hours.\nDistance = 140 × 5 = 700 km.",
    "exam": "MTS - 12 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 720,
    "question": "The time taken by a boat to cover a distance of x km upstream is double the time taken by the boat to cover the same distance downstream. The sum of the speeds of the boat and the stream is 90 km/h. The speed of the stream is ____ km/h.",
    "options": [
      "22.5",
      "37.5",
      "27.5",
      "33.5"
    ],
    "correct": 0,
    "answer": "22.5",
    "solution": "Time is double, so downstream speed = 2 × upstream speed.\nb + s = 2(b − s) gives b = 3s.\nb + s = 4s = 90, so s = 22.5 km/h.",
    "exam": "MTS - 12 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 721,
    "question": "A boat can travel with a speed of 15 km/hr in still water. If the speed of the stream is 5 km/hr, find the time taken by the boat to go 80 km downstream.",
    "options": [
      "3 hr",
      "4 hr",
      "6 hr",
      "5 hr"
    ],
    "correct": 1,
    "answer": "4 hr",
    "solution": "Downstream speed = 15 + 5 = 20 km/hr.\nTime = 80 ÷ 20 = 4 hr.",
    "exam": "MTS - 13 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 722,
    "question": "A train starts at 3:00 pm from Mumbai and moves towards Ahmedabad at the speed of 20 km/hr. Another train starts from Ahmedabad at 8 pm and moves towards Mumbai at the speed of 60 km/hr. If the distance between Mumbai and Ahmedabad is 600 km, then at what time both the trains will meet?",
    "options": [
      "1:30 am",
      "12:30 am",
      "2:00 am",
      "2:15 am"
    ],
    "correct": 3,
    "answer": "2:15 am",
    "solution": "By 8 pm the first train covers 5 × 20 = 100 km.\nRemaining 500 km at relative speed 80 km/hr takes 6.25 hr.\n8 pm + 6 hr 15 min = 2:15 am.",
    "exam": "MTS - 13 Jun 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 723,
    "question": "A man covers half part of a certain distance at 15 km/hr. He covers 40 percent of remaining distance at the speed of 12 km/hr and covers rest of the distance at the speed of 21 km/hr. What is his average speed for the entire journey?",
    "options": [
      "140/9 km/hr",
      "15 km/hr",
      "164/9 km/hr",
      "139/9 km/hr"
    ],
    "correct": 0,
    "answer": "140/9 km/hr",
    "solution": "Let total distance = 2 km: 1 km at 15, 0.4 km at 12, 0.6 km at 21.\nTime = 1/15 + 1/30 + 1/35 = (14 + 7 + 6)/210 = 27/210 hr.\nAverage speed = 2 ÷ 27/210 = 420/27 = 140/9 km/hr.",
    "exam": "MTS - 13 Jun 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 724,
    "question": "The speed of a boat in upstream is 8 km/hr and the speed of stream is 4 km/hr. The boat covers a distance of x km in upstream and x km in downstream. If the total time taken by the boat is 9 hours, then what is the value of x?",
    "options": [
      "60 km",
      "72 km",
      "48 km",
      "36 km"
    ],
    "correct": 2,
    "answer": "48 km",
    "solution": "Boat speed = 8 + 4 = 12 km/hr, so downstream = 16 km/hr.\nx/8 + x/16 = 9, so 3x/16 = 9.\nx = 48 km.",
    "exam": "MTS - 13 Jun 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 725,
    "question": "A boat travels upstream from B to A and downstream from A to B in 3 hours. If the speed of the boat in still water is 9 km/h and the speed of the current is 3.5 km/h, the distance between A and B is: (correct up to two decimal places)",
    "options": [
      "14.46 km",
      "13.46 km",
      "12.46 km",
      "11.46 km"
    ],
    "correct": 3,
    "answer": "11.46 km",
    "solution": "Upstream = 5.5 km/h, downstream = 12.5 km/h.\nd/5.5 + d/12.5 = 3, so d × 36/137.5 = 3.\nd = 412.5/36 ≈ 11.46 km.",
    "exam": "MTS - 13 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 726,
    "question": "Two trains are travelling in the same direction on parallel tracks. Train A is travelling at 30 km/h and Train B is travelling at 60 km/h. If Train A is 400 m long and it takes Train B two minutes to pass Train A, what is the length of Train B?",
    "options": [
      "700 m",
      "500 m",
      "400 m",
      "600 m"
    ],
    "correct": 3,
    "answer": "600 m",
    "solution": "Relative speed = 30 km/h = 500 m per minute.\nIn 2 minutes: 1000 m = sum of lengths.\nTrain B = 1000 − 400 = 600 m.",
    "exam": "MTS - 13 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 727,
    "question": "A policeman sees a thief and starts chasing him. The distance between the thief and the policeman is 200 m and the speed of the thief is 8 km/h. If the policeman was able to catch the thief in 20 minutes, then the speed of the policeman is _____ km/h.",
    "options": [
      "8.4",
      "9.2",
      "8.6",
      "8.2"
    ],
    "correct": 2,
    "answer": "8.6",
    "solution": "Relative speed = 0.2 km ÷ (1/3) h = 0.6 km/h.\nPoliceman's speed = 8 + 0.6 = 8.6 km/h.",
    "exam": "MTS - 13 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 728,
    "question": "A lady travels a distance of 150 metres in 30 minutes and the next 350 metres in 50 minutes. Her average speed during the whole journey is:",
    "options": [
      "21/24 km/h",
      "11/24 km/h",
      "9/24 km/h",
      "7/24 km/h"
    ],
    "correct": 2,
    "answer": "9/24 km/h",
    "solution": "Total distance = 500 m = 0.5 km.\nTotal time = 80 min = 4/3 h.\nAverage speed = 0.5 ÷ 4/3 = 3/8 = 9/24 km/h.",
    "exam": "MTS - 13 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 729,
    "question": "A person crosses a 750 m long street in 5 minutes. Find his speed in km/h.",
    "options": [
      "8.40",
      "9.00",
      "7.20",
      "10.80"
    ],
    "correct": 1,
    "answer": "9.00",
    "solution": "Speed = 750 ÷ 300 = 2.5 m/s.\n2.5 × 18/5 = 9 km/h.",
    "exam": "MTS - 13 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 730,
    "question": "A motorboat travelling at some speed can cover 28 km upstream and 40 km downstream in 11 hours. At the same speed it can travel 30 km downstream and 16 km upstream in 7 hours, then the speed of the stream is:",
    "options": [
      "2 km/h",
      "4 km/h",
      "3 km/h",
      "1 km/h"
    ],
    "correct": 2,
    "answer": "3 km/h",
    "solution": "Let 1/u = a, 1/d = b: 28a + 40b = 11 and 16a + 30b = 7.\nMultiply first by 3 and second by 4: 84a + 120b = 33, 64a + 120b = 28 → a = 1/4, so u = 4.\n40b = 11 − 7 = 4 → b = 1/10, so d = 10.\nStream speed = (10 − 4)/2 = 3 km/h",
    "exam": "MTS - 13 Sep 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 731,
    "question": "A bike crosses a bridge with a speed of 75 km/h. What will be the length (in km) of the bridge, if the bike takes 20 minutes to cross the bridge?",
    "options": [
      "30",
      "25",
      "45",
      "20"
    ],
    "correct": 1,
    "answer": "25",
    "solution": "20 minutes = 1/3 hour\nLength = 75 × 1/3 = 25 km",
    "exam": "MTS - 13 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 732,
    "question": "A car covers 60 km at a speed of 84 km/h. If the average speed for the whole journey is 72 km/h, then the speed of the car for the next 60 km of the journey is:",
    "options": [
      "63 km/h",
      "68 km/h",
      "78 km/h",
      "75 km/h"
    ],
    "correct": 0,
    "answer": "63 km/h",
    "solution": "Total time = 120 ÷ 72 = 5/3 h\nFirst part time = 60 ÷ 84 = 5/7 h\nRemaining time = 5/3 − 5/7 = 20/21 h\nSpeed = 60 ÷ 20/21 = 63 km/h",
    "exam": "MTS - 13 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 733,
    "question": "A walks at a speed of 10 km/hr and 20 hours after his start, B starts on his cycle after him at the speed of 15 km/hr. How far from the starting point will B catch A?",
    "options": [
      "600 km",
      "800 km",
      "1000 km",
      "700 km"
    ],
    "correct": 0,
    "answer": "600 km",
    "solution": "Head start = 10 × 20 = 200 km\nRelative speed = 15 − 10 = 5 km/hr → time = 40 hours\nDistance = 15 × 40 = 600 km",
    "exam": "MTS - 14 Jun 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 734,
    "question": "A man covers half part of a certain distance at 35 km/hr. He covers 40 percent of remaining distance at the speed of 8 km/hr and covers rest of the distance at the speed of 18 km/hr. What is his average speed for the entire journey?",
    "options": [
      "920/47 km/hr",
      "680/47 km/hr",
      "840/47 km/hr",
      "760/47 km/hr"
    ],
    "correct": 2,
    "answer": "840/47 km/hr",
    "solution": "Take total 100 km: 50 km at 35, 20 km at 8, 30 km at 18.\nTime = 10/7 + 5/2 + 5/3 = 235/42 h\nAverage speed = 100 × 42/235 = 840/47 km/hr",
    "exam": "MTS - 14 Jun 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 735,
    "question": "Find the average speed of a boy if he walks 1/6th distance with a speed of 5 km/hr and rides a bike to cover the remaining distance at a speed of 25 km/hr. The total distance is 60 km.",
    "options": [
      "15 km/hr",
      "20 km/hr",
      "12 km/hr",
      "13 km/hr"
    ],
    "correct": 0,
    "answer": "15 km/hr",
    "solution": "Walk: 10 km at 5 km/hr = 2 h\nBike: 50 km at 25 km/hr = 2 h\nAverage speed = 60 ÷ 4 = 15 km/hr",
    "exam": "MTS - 14 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 736,
    "question": "The time in which a train 1800 m long, travelling at the speed of 30 kmph, will pass a signal pole is:",
    "options": [
      "200 seconds",
      "250 seconds",
      "220 seconds",
      "216 seconds"
    ],
    "correct": 3,
    "answer": "216 seconds",
    "solution": "30 kmph = 30 × 5/18 = 25/3 m/s\nTime = 1800 ÷ 25/3 = 216 seconds",
    "exam": "MTS - 14 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 737,
    "question": "A person covers first 35 km in 60 minutes and next 40 km in 30 minutes. What is his average speed for the whole journey?",
    "options": [
      "49 km/hr",
      "42 km/hr",
      "50 km/hr",
      "63 km/hr"
    ],
    "correct": 2,
    "answer": "50 km/hr",
    "solution": "Total distance = 75 km, total time = 1.5 hours\nAverage speed = 75 ÷ 1.5 = 50 km/hr",
    "exam": "MTS - 14 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 738,
    "question": "A boat can row 24 km in 6 hours in still water. It can row 56 km downstream and 30 km upstream in 38 hours. What is the speed of the stream?",
    "options": [
      "3 km/hr",
      "5 km/hr",
      "3.5 km/hr",
      "4 km/hr"
    ],
    "correct": 0,
    "answer": "3 km/hr",
    "solution": "Boat speed = 24 ÷ 6 = 4 km/hr\n56/(4 + s) + 30/(4 − s) = 38\ns = 3: 56/7 + 30/1 = 8 + 30 = 38 ✓, so stream = 3 km/hr",
    "exam": "MTS - 14 Jun 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 739,
    "question": "A thief is spotted by a policeman from a distance of 250 m. When the policeman starts chase, the thief also starts running. Assuming that the speed of the thief is 10 km/h and that of the policeman is 12.5 km/h. How far will have the thief run before he is caught?",
    "options": [
      "3 km",
      "1 km",
      "4 km",
      "2 km"
    ],
    "correct": 1,
    "answer": "1 km",
    "solution": "Relative speed = 2.5 km/h, gap = 0.25 km\nTime = 0.25 ÷ 2.5 = 0.1 h\nThief runs 10 × 0.1 = 1 km",
    "exam": "MTS - 14 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 740,
    "question": "Amit drove for 6 hours at a speed of 60 miles per hour and for 6 hours at 40 miles per hour. What was his average speed (in miles per hour) for the whole journey?",
    "options": [
      "48",
      "44",
      "46",
      "50"
    ],
    "correct": 3,
    "answer": "50",
    "solution": "Distance = 360 + 240 = 600 miles in 12 hours\nAverage = 600 ÷ 12 = 50 mph",
    "exam": "MTS - 14 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 741,
    "question": "The distance between two towns is covered in 9 hours at a speed of 60 kmph. By how much should the speed (in km/h) be increased so that 1 hour of the travelling time is saved?",
    "options": [
      "7.5",
      "10",
      "15",
      "12.5"
    ],
    "correct": 0,
    "answer": "7.5",
    "solution": "Distance = 9 × 60 = 540 km\nNew speed = 540 ÷ 8 = 67.5 km/h\nIncrease = 7.5 km/h",
    "exam": "MTS - 14 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 742,
    "question": "A man decided to cover 7.5 km in 72 minutes. He decided to cover two thirds of the distance at 5 km/h and the remaining at some different speed. Find the speed after two third distance has been covered.",
    "options": [
      "14.3 km/h",
      "15.5 km/h",
      "12.5 km/h",
      "10 km/h"
    ],
    "correct": 2,
    "answer": "12.5 km/h",
    "solution": "2/3 of 7.5 = 5 km at 5 km/h = 60 minutes\nRemaining 2.5 km in 12 minutes = 1/5 h\nSpeed = 2.5 ÷ 1/5 = 12.5 km/h",
    "exam": "MTS - 14 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 743,
    "question": "If a person walks at 18 km/hr instead of 12 km/hr, he would have walked 24 km more. What is the actual distance travelled by him?",
    "options": [
      "52 km",
      "60 km",
      "55 km",
      "48 km"
    ],
    "correct": 3,
    "answer": "48 km",
    "solution": "Same time t: 18t − 12t = 24 → t = 4 h\nActual distance = 12 × 4 = 48 km",
    "exam": "MTS - 14 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 744,
    "question": "A car travels 200 km at a speed of 50 km/h and then travels another 200 km at a speed of 80 km/h. What is the average speed of the car for the entire journey? (round to two places of decimals)",
    "options": [
      "59.75 km/h",
      "60.24 km/h",
      "61.54 km/h",
      "62.53 km/h"
    ],
    "correct": 2,
    "answer": "61.54 km/h",
    "solution": "Time = 200/50 + 200/80 = 4 + 2.5 = 6.5 h\nAverage = 400 ÷ 6.5 ≈ 61.54 km/h",
    "exam": "MTS - 14 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 745,
    "question": "A thief noticed a policeman from a distance of 300 m and started to run at a speed of 12 km/h. The policeman chased at a speed of 13 km/h and he caught the thief. What was the distance run by the thief?",
    "options": [
      "7200 m",
      "4800 m",
      "1800 m",
      "3600 m"
    ],
    "correct": 3,
    "answer": "3600 m",
    "solution": "Relative speed = 1 km/h, gap = 0.3 km → time = 0.3 h\nThief runs 12 × 0.3 = 3.6 km = 3600 m",
    "exam": "MTS - 14 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 746,
    "question": "A 228 m long train is running at 125 km/h. In what time (in seconds), will it pass a man running at 17 km/h in the same direction in which the train is going?",
    "options": [
      "9.2",
      "7.6",
      "6.2",
      "8.5"
    ],
    "correct": 1,
    "answer": "7.6",
    "solution": "Relative speed = 125 − 17 = 108 km/h = 30 m/s.\nTime = 228 ÷ 30 = 7.6 s",
    "exam": "MTS - 14 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 747,
    "question": "Smita is faster than Pihu. Smita and Pihu each walk 48 km. The sum of their speeds is 14 km/hr, and the sum of times taken by them is 28 hours. What is Smita's speed?",
    "options": [
      "12.5 km/hr",
      "12 km/hr",
      "8 km/hr",
      "10 km/hr"
    ],
    "correct": 1,
    "answer": "12 km/hr",
    "solution": "Let speeds be s and p, s + p = 14.\n48/s + 48/p = 28 → 48(s + p)/(sp) = 28.\nsp = 48 × 14 ÷ 28 = 24.\ns and p are roots of x² − 14x + 24 = 0 → 12 and 2.\nSmita (faster) = 12 km/hr",
    "exam": "MTS - 14 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 748,
    "question": "A man goes from his house to a vegetable market at the speed of 15 km/h and walked back at the speed of 10 km/h. If the whole journey took 2 hours 30 minutes, find the distance from his house to the vegetable market (in km).",
    "options": [
      "15",
      "20",
      "12",
      "18"
    ],
    "correct": 0,
    "answer": "15",
    "solution": "d/15 + d/10 = 2.5.\nd × (2 + 3)/30 = 2.5 → d/6 = 2.5.\nd = 15 km",
    "exam": "MTS - 14 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 749,
    "question": "Walking at the speed of 8 km/hr, a man covers certain distance in 2 hour 30 minutes. Running at a speed of 10 km/hr, the man will cover the same distance in:",
    "options": [
      "2 hours 10 minutes",
      "1 hour",
      "1 hour 45 minutes",
      "2 hours"
    ],
    "correct": 3,
    "answer": "2 hours",
    "solution": "Distance = 8 × 2.5 = 20 km.\nTime = 20 ÷ 10 = 2 hours",
    "exam": "MTS - 15 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 750,
    "question": "A person covers first 26 km in 60 minutes and next 34 km in 30 minutes. What is his average speed for the whole journey?",
    "options": [
      "40 km/hr",
      "46 km/hr",
      "32 km/hr",
      "38 km/hr"
    ],
    "correct": 0,
    "answer": "40 km/hr",
    "solution": "Total distance = 26 + 34 = 60 km.\nTotal time = 1.5 hours.\nAverage speed = 60 ÷ 1.5 = 40 km/hr",
    "exam": "MTS - 15 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 751,
    "question": "Two trains are moving in the same direction at the speed of 44 km/hr and 70 km/hr. The time taken by faster train to cross a man sitting in the slower train is 72 seconds. What will be the length of the faster train?",
    "options": [
      "520 metres",
      "620 metres",
      "450 metres",
      "500 metres"
    ],
    "correct": 0,
    "answer": "520 metres",
    "solution": "Relative speed = 70 − 44 = 26 km/hr = 26 × 5/18 m/s.\nLength = 26 × 5/18 × 72 = 26 × 20 = 520 m",
    "exam": "MTS - 15 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 752,
    "question": "A runner starts running from a point at 5 : 00 am at the speed of 10 km/hr. Second runner starts from the same point at 8 : 00 am in the same direction with a speed of 15 km/hr. At what time of the day will the second runner overtake the first runner?",
    "options": [
      "2 : 00 pm",
      "12 : 30 pm",
      "12 : 00 pm",
      "1 : 00 pm"
    ],
    "correct": 0,
    "answer": "2 : 00 pm",
    "solution": "Lead at 8:00 am = 10 × 3 = 30 km.\nRelative speed = 15 − 10 = 5 km/hr.\nTime to catch up = 30 ÷ 5 = 6 hours.\n8:00 am + 6 h = 2:00 pm",
    "exam": "MTS - 15 Jun 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 753,
    "question": "A bus travels 60 km in first hour, 40 km in second hour and 50 km in third hour. What is the average speed of the bus?",
    "options": [
      "60 km/hr",
      "45 km/hr",
      "50 km/hr",
      "55 km/hr"
    ],
    "correct": 2,
    "answer": "50 km/hr",
    "solution": "Total distance = 150 km in 3 hours.\nAverage speed = 150 ÷ 3 = 50 km/hr",
    "exam": "MTS - 15 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 754,
    "question": "Ram travels at the speed of 15 km/hr, 10 km/hr and 12 km/hr for three equal distances. What is his average speed if the total distance travelled by him is 180 km?",
    "options": [
      "15 km/hr",
      "18 km/hr",
      "20 km/hr",
      "12 km/hr"
    ],
    "correct": 3,
    "answer": "12 km/hr",
    "solution": "Each part = 60 km.\nTimes = 60/15 + 60/10 + 60/12 = 4 + 6 + 5 = 15 h.\nAverage speed = 180 ÷ 15 = 12 km/hr",
    "exam": "MTS - 15 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 755,
    "question": "Krish takes as much time in running 24 meters as a bus takes in covering 72 meters. What will be the distance covered by Krish during the time the bus covers 4.8 km?",
    "options": [
      "2.4 km",
      "3.6 km",
      "2.1 km",
      "1.6 km"
    ],
    "correct": 3,
    "answer": "1.6 km",
    "solution": "Speed ratio Krish : bus = 24 : 72 = 1 : 3.\nIn the same time Krish covers 4.8 ÷ 3 = 1.6 km",
    "exam": "MTS - 15 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 756,
    "question": "A person covers first 15 km in 60 minutes and next 24 km in 30 minutes. What is his average speed for the whole journey?",
    "options": [
      "33 km/hr",
      "26 km/hr",
      "29 km/hr",
      "23 km/hr"
    ],
    "correct": 1,
    "answer": "26 km/hr",
    "solution": "Total distance = 39 km; total time = 1.5 h.\nAverage speed = 39 ÷ 1.5 = 26 km/hr",
    "exam": "MTS - 15 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 757,
    "question": "A man goes from A to B at a speed of 200 kmph and comes back to A at a speed of 300 kmph. Find his average speed for the entire journey.",
    "options": [
      "264 kmph",
      "345 kmph",
      "340 kmph",
      "240 kmph"
    ],
    "correct": 3,
    "answer": "240 kmph",
    "solution": "For equal distances, average speed = 2xy/(x + y).\n= 2 × 200 × 300 ÷ 500 = 240 kmph",
    "exam": "MTS - 15 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 758,
    "question": "Two boats go downstream in a river at a speed of 35 km/hr and 25 km/hr. The speed of the stream is 4 km/hr. The distance between both boats initially is 60 km. In how much time will they meet if the boats are going downstream?",
    "options": [
      "10 hours",
      "13 hours",
      "6 hours",
      "8 hours"
    ],
    "correct": 2,
    "answer": "6 hours",
    "solution": "Downstream speeds = 35 + 4 = 39 and 25 + 4 = 29 km/hr\nRelative speed (same direction) = 39 − 29 = 10 km/hr\nTime = 60 ÷ 10 = 6 hours",
    "exam": "MTS - 15 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 759,
    "question": "A train is moving at a uniform speed of 360 km/h. How far it will travel in 18 minutes?",
    "options": [
      "108 km",
      "160 km",
      "180 km",
      "200 km"
    ],
    "correct": 0,
    "answer": "108 km",
    "solution": "18 minutes = 18/60 = 0.3 hour\nDistance = 360 × 0.3 = 108 km",
    "exam": "MTS - 15 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 760,
    "question": "A man rows to a place situated 100 km away and comes back in 10 hours. He can row 12 km downstream or 8 km upstream in same time. What is the speed of the stream?",
    "options": [
      "(20/9) km/hr",
      "(23/8) km/hr",
      "(29/5) km/hr",
      "(25/6) km/hr"
    ],
    "correct": 3,
    "answer": "(25/6) km/hr",
    "solution": "Downstream : upstream speed = 12 : 8 = 3 : 2; let them be 3k and 2k\n100/(3k) + 100/(2k) = 10 → 500/(6k) = 10 → k = 25/3\nDownstream = 25, upstream = 50/3 km/hr\nStream = (25 − 50/3) ÷ 2 = 25/6 km/hr",
    "exam": "MTS - 16 Jun 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 761,
    "question": "P and Q start from the same point and at the same time with speeds 20 km/hr and 16 km/hr respectively. What is the distance between P and Q after 4 hours if both move in same direction?",
    "options": [
      "12 km",
      "20 km",
      "15 km",
      "16 km"
    ],
    "correct": 3,
    "answer": "16 km",
    "solution": "Relative speed (same direction) = 20 − 16 = 4 km/hr\nGap after 4 hours = 4 × 4 = 16 km",
    "exam": "MTS - 16 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 762,
    "question": "Sunil drove for 2 hours at a rate of 50 miles per hour and for 3 hours at 60 miles per hour. What was his average speed for the whole journey?",
    "options": [
      "55 miles per hour",
      "50 miles per hour",
      "56 miles per hour",
      "52 miles per hour"
    ],
    "correct": 2,
    "answer": "56 miles per hour",
    "solution": "Distance = 2 × 50 + 3 × 60 = 280 miles\nTime = 5 hours\nAverage speed = 280 ÷ 5 = 56 miles per hour",
    "exam": "MTS - 16 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 763,
    "question": "A person covers first 30 km in 60 minutes and next 40 km in 30 minutes. What is his average speed for the whole journey?",
    "options": [
      "(140/3) km/hr",
      "30 km/hr",
      "(160/3) km/hr",
      "60 km/hr"
    ],
    "correct": 0,
    "answer": "(140/3) km/hr",
    "solution": "Total distance = 70 km\nTotal time = 90 minutes = 3/2 hours\nAverage speed = 70 ÷ 3/2 = 140/3 km/hr",
    "exam": "MTS - 16 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 764,
    "question": "A man takes 20 hours to go to a place and come back by walking both the ways. He could have saved 4 hours by riding both the ways. The distance covered in the whole journey is 36 miles. Find the average speed for the whole journey if he goes by walking and comes back by riding.",
    "options": [
      "2 miles/hr",
      "1 miles/hr",
      "4 miles/hr",
      "3 miles/hr"
    ],
    "correct": 0,
    "answer": "2 miles/hr",
    "solution": "Walking one way = 20/2 = 10 hours\nRiding both ways = 16 hours → one way = 8 hours\nWalk + ride = 18 hours for 36 miles\nAverage speed = 36 ÷ 18 = 2 miles/hr",
    "exam": "MTS - 16 Jun 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 765,
    "question": "A car left 4 hours later than the scheduled time but in order to reach its destination 480 km away in time, it had to increase its usual speed by 10 km/hr. What is the usual speed of the car?",
    "options": [
      "40 km/hr",
      "60 km/hr",
      "30 km/hr",
      "50 km/hr"
    ],
    "correct": 2,
    "answer": "30 km/hr",
    "solution": "480/s − 480/(s + 10) = 4\n4800 = 4s(s + 10) → s² + 10s − 1200 = 0\n(s + 40)(s − 30) = 0 → s = 30 km/hr",
    "exam": "MTS - 16 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 766,
    "question": "A man drives his car at a speed of 50 km/hr for 2 hours and then decides to slow down to 40 km/hr till the end of the journey. If his average speed for the journey was 44 km/hr, then for how much time he drives his car at speed 40 km/hr?",
    "options": [
      "2 hours",
      "1 hour",
      "3 hours",
      "4 hours"
    ],
    "correct": 2,
    "answer": "3 hours",
    "solution": "Let time at 40 km/hr = t\n100 + 40t = 44(2 + t)\n100 + 40t = 88 + 44t → t = 3 hours",
    "exam": "MTS - 16 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 767,
    "question": "The ratio of time taken by A and B to cover a certain distance is 17:19. Find the ratio of their respective speed.",
    "options": [
      "11:15",
      "15:19",
      "17:15",
      "19:17"
    ],
    "correct": 3,
    "answer": "19:17",
    "solution": "For a fixed distance, speed is inversely proportional to time\nSpeed ratio = 19 : 17",
    "exam": "MTS - 16 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 768,
    "question": "A boatman rows 15 km in 15 minutes along the stream and 10 km in 1 hour against the stream. Find the speed of the boat in still water.",
    "options": [
      "33 km/hr",
      "35 km/hr",
      "26 km/hr",
      "40 km/hr"
    ],
    "correct": 1,
    "answer": "35 km/hr",
    "solution": "Downstream speed = 15 ÷ (1/4) = 60 km/hr\nUpstream speed = 10 km/hr\nSpeed in still water = (60 + 10) ÷ 2 = 35 km/hr",
    "exam": "MTS - 16 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 769,
    "question": "A man goes to a place on the car at a speed of 144 km/hr and comes back at a lower speed. If the average speed is 60 km/hr in total, then find his returning speed (in km/hr).",
    "options": [
      "40.05 km/hr",
      "37.89 km/hr",
      "33.33 km/hr",
      "22.25 km/hr"
    ],
    "correct": 1,
    "answer": "37.89 km/hr",
    "solution": "Average speed = 2 × 144 × v ÷ (144 + v) = 60\n288v = 8640 + 60v\n228v = 8640, so v ≈ 37.89 km/hr",
    "exam": "MTS - 16 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 770,
    "question": "A man starts from a place A and reaches the place B in 50 hours. He travels 1/4 distance at the speed of 5 km/hr and the remaining distance at the speed of 15 km/hr. What is the distance between A and B?",
    "options": [
      "525 km",
      "500 km",
      "375 km",
      "425 km"
    ],
    "correct": 1,
    "answer": "500 km",
    "solution": "Let distance = d\n(d/4) ÷ 5 + (3d/4) ÷ 15 = d/20 + d/20 = d/10\nd/10 = 50, so d = 500 km",
    "exam": "MTS - 17 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 771,
    "question": "Kartik takes 4 hours to travel from place X to place Y at the speed of 80 km/hr. He takes 1 hour to travel from place Y to place Z with 80% increased speed. What is the average speed from Place X to Z for the complete journey?",
    "options": [
      "82.6 km/hr",
      "90.8 km/hr",
      "92.8 km/hr",
      "88.6 km/hr"
    ],
    "correct": 2,
    "answer": "92.8 km/hr",
    "solution": "XY = 4 × 80 = 320 km\nSpeed on YZ = 1.8 × 80 = 144 km/hr, so YZ = 144 km\nAverage = 464 ÷ 5 = 92.8 km/hr",
    "exam": "MTS - 17 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 772,
    "question": "Walking at the speed of 5 kmph, a man covers a certain distance in 3 hours. Running at a speed of 15 kmph the man will cover the same distance in:",
    "options": [
      "2 hours",
      "1 hour",
      "30 minutes",
      "1 hour 30 minutes"
    ],
    "correct": 1,
    "answer": "1 hour",
    "solution": "Distance = 5 × 3 = 15 km\nTime = 15 ÷ 15 = 1 hour",
    "exam": "MTS - 17 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 773,
    "question": "A speeding car traveling at 40 km/hr decides to slow down to 30 km/hr after covering half the distance. What is the average speed?",
    "options": [
      "30 km/hr",
      "120/7 km/hr",
      "240/7 km/hr",
      "35 km/hr"
    ],
    "correct": 2,
    "answer": "240/7 km/hr",
    "solution": "Equal distances, so average = 2 × 40 × 30 ÷ (40 + 30)\n= 2400 ÷ 70 = 240/7 km/hr",
    "exam": "MTS - 17 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 774,
    "question": "An object travels 20 m in 5 seconds and then another 25 m in 10 seconds. What is the average speed?",
    "options": [
      "4 m/sec",
      "2 m/sec",
      "3 m/sec",
      "5 m/sec"
    ],
    "correct": 2,
    "answer": "3 m/sec",
    "solution": "Total distance = 45 m; total time = 15 s\nAverage speed = 45 ÷ 15 = 3 m/s",
    "exam": "MTS - 17 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 775,
    "question": "In covering a distance of 50 km, Somya takes 1 hour more than Sunny. If Somya doubles his speed, then he would take 1 hour less than Sunny. Somya's speed is:",
    "options": [
      "18.4 km/hr",
      "12.5 km/hr",
      "14.8 km/hr",
      "15.6 km/hr"
    ],
    "correct": 1,
    "answer": "12.5 km/hr",
    "solution": "Let Somya's speed be s\n50/s − 50/(2s) = 2 hours (difference of the two cases)\n25/s = 2, so s = 12.5 km/hr",
    "exam": "MTS - 17 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 776,
    "question": "An auto rickshaw travels 20 km from point P to Q then 25 km from Q to R. The total time took was 1 hour 30 minutes. What was the average speed of the auto rickshaw?",
    "options": [
      "15 km/hr",
      "30 km/hr",
      "45 km/hr",
      "60 km/hr"
    ],
    "correct": 1,
    "answer": "30 km/hr",
    "solution": "Total distance = 45 km; time = 1.5 h\nAverage speed = 45 ÷ 1.5 = 30 km/hr",
    "exam": "MTS - 18 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 777,
    "question": "The speed of a bus is 108 km/hr. Find the distance covered by the bus in 2 seconds.",
    "options": [
      "16 m",
      "30 m",
      "20 m",
      "60 m"
    ],
    "correct": 3,
    "answer": "60 m",
    "solution": "108 km/hr = 108 × 5/18 = 30 m/s\nDistance in 2 s = 60 m",
    "exam": "MTS - 18 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 778,
    "question": "A train travelling at 180 km/hr overtakes a car travelling at 108 km/hr in 5 seconds. What is the length of the train?",
    "options": [
      "200 meters",
      "100 meters",
      "120 meters",
      "150 meters"
    ],
    "correct": 1,
    "answer": "100 meters",
    "solution": "Relative speed = 72 km/hr = 20 m/s\nLength = 20 × 5 = 100 m",
    "exam": "MTS - 18 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 779,
    "question": "A truck travels 40 km in first hour and 50 km in second hour. What is the average speed of truck?",
    "options": [
      "45 km/hr",
      "40 km/hr",
      "48 km/hr",
      "50 km/hr"
    ],
    "correct": 0,
    "answer": "45 km/hr",
    "solution": "Total distance = 40 + 50 = 90 km in 2 hours\nAverage speed = 90 ÷ 2 = 45 km/hr",
    "exam": "MTS - 18 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 780,
    "question": "Meena completes a journey in 33 hours. She travels one-fourth distance of the journey at the speed of 60 km/hr and remaining distance at 40 km/hr. What is the total journey in km?",
    "options": [
      "1220 km",
      "480 km",
      "1440 km",
      "680 km"
    ],
    "correct": 2,
    "answer": "1440 km",
    "solution": "Let total distance be D\n(D/4)/60 + (3D/4)/40 = 33\nD/240 + 3D/160 = 11D/480 = 33\nD = 33 × 480 ÷ 11 = 1440 km",
    "exam": "MTS - 18 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 781,
    "question": "Two boats are travelling at the speed of 36 km/hr and 54 km/hr respectively towards each other. What will be the distance between the two boats one second before they collide?",
    "options": [
      "40 metres",
      "35 metres",
      "25 metres",
      "15 metres"
    ],
    "correct": 2,
    "answer": "25 metres",
    "solution": "Relative speed = 36 + 54 = 90 km/hr = 90 × 5/18 = 25 m/s\nIn the last second they close 25 m, so the gap is 25 metres",
    "exam": "MTS - 19 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 782,
    "question": "A train starts moving from a place A at 10:00 a.m. and arrives at another place B at 5:30 p.m. on the same day. If the speed of the train is 80 km/hr, then what will be the distance covered by the train?",
    "options": [
      "600 km",
      "550 km",
      "650 km",
      "450 km"
    ],
    "correct": 0,
    "answer": "600 km",
    "solution": "Time from 10:00 a.m. to 5:30 p.m. = 7.5 hours\nDistance = 80 × 7.5 = 600 km",
    "exam": "MTS - 19 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 783,
    "question": "Ramesh runs at the speed of 234 kmph. How many metres does he run in ten minutes?",
    "options": [
      "35468 m",
      "39000 m",
      "37560 m",
      "36000 m"
    ],
    "correct": 1,
    "answer": "39000 m",
    "solution": "10 minutes = 1/6 hour\nDistance = 234 ÷ 6 = 39 km = 39000 m",
    "exam": "MTS - 19 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 784,
    "question": "Ravi drives 200 km from Dungarpur to Udaipur. His average speed is 50 kmph. He leaves Dungarpur at 8:20 a.m. By what time he will reach Udaipur?",
    "options": [
      "1:00 p.m.",
      "12:20 p.m.",
      "10 a.m.",
      "11:30 a.m."
    ],
    "correct": 1,
    "answer": "12:20 p.m.",
    "solution": "Time = 200 ÷ 50 = 4 hours\n8:20 a.m. + 4 hours = 12:20 p.m.",
    "exam": "MTS - 19 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 785,
    "question": "Two stations L and M are 720 km apart from each other. A train leaves from L to M and simultaneously another train leaves from M to L. Both trains meet after 24 hours. If the speed of the first train is 10 km/hr more than the second train, then what is the speed of the slower train?",
    "options": [
      "20 km/hr",
      "16 km/hr",
      "14 km/hr",
      "10 km/hr"
    ],
    "correct": 3,
    "answer": "10 km/hr",
    "solution": "Sum of speeds = 720 ÷ 24 = 30 km/hr\ns + (s + 10) = 30, so s = 10 km/hr",
    "exam": "MTS - 19 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 786,
    "question": "A train runs at an average speed of 85 km/hr. Find the time taken by the train to cover a distance of 1275 km.",
    "options": [
      "15 hours",
      "14 hours",
      "17 hours",
      "12 hours"
    ],
    "correct": 0,
    "answer": "15 hours",
    "solution": "Time = distance ÷ speed\n= 1275 ÷ 85 = 15 hours",
    "exam": "MTS - 19 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 787,
    "question": "If a train travels 1000 km from Bangalore to Mumbai and the journey takes 10 hours, then what is the train's average speed in km per hour?",
    "options": [
      "100 km/hr",
      "90 km/hr",
      "120 km/hr",
      "80 km/hr"
    ],
    "correct": 0,
    "answer": "100 km/hr",
    "solution": "Average speed = distance ÷ time\n= 1000 ÷ 10 = 100 km/hr",
    "exam": "MTS - 19 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 788,
    "question": "A woman drives a car. During her journey, she travels 20 minutes at a speed of 60 km/hr, another 30 minutes at a speed of 40 km/hr and 1 hour at a speed of 50 km/hr. The average speed of the car is:",
    "options": [
      "540/11 kmph",
      "630/11 kmph",
      "100/11 kmph",
      "90/11 kmph"
    ],
    "correct": 0,
    "answer": "540/11 kmph",
    "solution": "Distances: 20 + 20 + 50 = 90 km\nTime = 1/3 + 1/2 + 1 = 11/6 hours\nAverage speed = 90 × 6/11 = 540/11 kmph",
    "exam": "MTS - 19 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 789,
    "question": "The average speed of a car is 1500 metres/minute. A sprinter covers 200 metres in 30 seconds. What is the difference in the speed of car and the speed of sprinter?",
    "options": [
      "(54/11) m/s",
      "(55/3) m/s",
      "(65/3) m/s",
      "(64/3) m/s"
    ],
    "correct": 1,
    "answer": "(55/3) m/s",
    "solution": "Car: 1500 ÷ 60 = 25 m/s\nSprinter: 200 ÷ 30 = 20/3 m/s\nDifference = 25 − 20/3 = 55/3 m/s",
    "exam": "MTS - 19 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 790,
    "question": "A man walking at the speed of 8 km/hr covers a certain distance in 5 hours and 30 minutes. If he covers the same distance by cycle in 4 hours, then what is the speed of cycle?",
    "options": [
      "11 km/hr",
      "15 km/hr",
      "8 km/hr",
      "9 km/hr"
    ],
    "correct": 0,
    "answer": "11 km/hr",
    "solution": "Distance = 8 × 5.5 = 44 km\nCycle speed = 44 ÷ 4 = 11 km/hr",
    "exam": "MTS - 19 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 791,
    "question": "A truck driver drove 60 km/h for three hours. Then he stopped for one hour and did not go anywhere. Then, he drove four more hours at 60 km/h. What was the driver's average speed (in km/h)?",
    "options": [
      "52.5",
      "62.4",
      "50.5",
      "42.8"
    ],
    "correct": 0,
    "answer": "52.5",
    "solution": "Distance = 60 × 3 + 60 × 4 = 420 km\nTotal time = 3 + 1 + 4 = 8 hours\nAverage speed = 420 ÷ 8 = 52.5 km/h",
    "exam": "MTS - 1 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 792,
    "question": "A boat takes 20 hours for travelling downstream from point A to point B and comes back to a midpoint C between A and B. The speed of the stream is 5 km/h and the speed of the boat in still water is 10 km/h. Find the distance between A and B (in km).",
    "options": [
      "100",
      "120",
      "150",
      "75"
    ],
    "correct": 1,
    "answer": "120",
    "solution": "Downstream speed = 15 km/h, upstream = 5 km/h\nD/15 + (D/2)/5 = 20\nD/15 + D/10 = 20, so D/6 = 20\nD = 120 km",
    "exam": "MTS - 1 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 793,
    "question": "Two trains of length 110 m and 85 m are moving in the same direction at 12 m/s and 7 m/s, respectively. Find the time (in seconds) taken by the faster train to cross the slower train.",
    "options": [
      "39",
      "35",
      "19",
      "29"
    ],
    "correct": 0,
    "answer": "39",
    "solution": "Relative speed = 12 − 7 = 5 m/s\nTotal length = 110 + 85 = 195 m\nTime = 195 ÷ 5 = 39 seconds",
    "exam": "MTS - 1 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 794,
    "question": "A 360 m long train running at the speed of 108 km/h crosses another train running in the opposite direction at the speed of 90 km/h in 12 seconds. What is the length (in m) of the other train?",
    "options": [
      "330",
      "270",
      "300",
      "345"
    ],
    "correct": 2,
    "answer": "300",
    "solution": "Relative speed = 108 + 90 = 198 km/h = 55 m/s\nDistance in 12 s = 55 × 12 = 660 m\nOther train = 660 − 360 = 300 m",
    "exam": "MTS - 1 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 795,
    "question": "A policeman chases a thief who is 630 metres ahead of him. If they run at a speed of 9.5 km per hour and 6.5 km per hour, respectively, then what distance (in km, rounded off to 1 decimal place) does the thief run before he is nabbed by the policeman?",
    "options": [
      "1.8",
      "2.0",
      "1.4",
      "1.2"
    ],
    "correct": 2,
    "answer": "1.4",
    "solution": "Relative speed = 9.5 − 6.5 = 3 km/h\nTime to close 0.63 km = 0.63 ÷ 3 = 0.21 h\nThief's distance = 6.5 × 0.21 = 1.365 ≈ 1.4 km",
    "exam": "MTS - 1 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 796,
    "question": "A sailor rows a boat 36 km downstream and 24 km upstream in 6 hours. When it rows 24 km downstream and 36 km upstream the sailor takes 6 and half hours. Then the speed of the current is:",
    "options": [
      "1.5 km/h",
      "4 km/h",
      "3 km/h",
      "2 km/h"
    ],
    "correct": 3,
    "answer": "2 km/h",
    "solution": "Let a = 1/downstream speed, b = 1/upstream speed\n36a + 24b = 6 and 24a + 36b = 6.5\nAdding: a + b = 12.5/60 = 5/24; subtracting: a − b = −1/24\na = 1/12, b = 1/8, so downstream = 12 km/h, upstream = 8 km/h\nCurrent = (12 − 8) ÷ 2 = 2 km/h",
    "exam": "MTS - 1 Sep 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 797,
    "question": "A man travels from point A to point B at a speed of 40 km/h and returns to point A at a speed of 60 km/h. If the total time taken for the journey is 5 hours, what is the distance between point A and point B?",
    "options": [
      "135 km",
      "120 km",
      "125 km",
      "130 km"
    ],
    "correct": 1,
    "answer": "120 km",
    "solution": "D/40 + D/60 = 5\n(3D + 2D)/120 = 5, so 5D = 600\nD = 120 km",
    "exam": "MTS - 1 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 798,
    "question": "Suraj starts his journey from point Q at 2 p.m. He drives the car at the speed of 40 km/hr for first three hours and complete the remaining journey at the speed of 30 km/hr. If Rahul starts moving towards Suraj at 6 p.m. from point Q at the speed of 80 km/hr, then at what time he will catch Suraj?",
    "options": [
      "9 : 00 pm",
      "9 : 15 pm",
      "9 : 36 pm",
      "10 : 06 pm"
    ],
    "correct": 0,
    "answer": "9 : 00 pm",
    "solution": "By 5 p.m. Suraj covers 40 × 3 = 120 km\nBy 6 p.m. he is at 120 + 30 = 150 km\nRelative speed = 80 − 30 = 50 km/hr\nTime to catch = 150 ÷ 50 = 3 hours, so 9:00 pm",
    "exam": "MTS - 20 Jun 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 799,
    "question": "If Mohan travels with 60 percent speed of his usual speed, then he will reach 10 minutes late. What is the usual time taken by him?",
    "options": [
      "12.5 minutes",
      "15 minutes",
      "10 minutes",
      "20 minutes"
    ],
    "correct": 1,
    "answer": "15 minutes",
    "solution": "Speed becomes 3/5, so time becomes 5/3 of usual time T.\n5T/3 − T = 2T/3 = 10\nT = 15 minutes",
    "exam": "MTS - 20 Jun 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 800,
    "question": "Convert 1.3 kilometres per hour into metre per seconds.",
    "options": [
      "13/36 m/s",
      "11/54 m/s",
      "14/48 m/s",
      "13/65 m/s"
    ],
    "correct": 0,
    "answer": "13/36 m/s",
    "solution": "1 km/h = 5/18 m/s\n1.3 × 5/18 = 6.5/18 = 13/36 m/s",
    "exam": "MTS - 20 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 801,
    "question": "A car covers 3 successive 2 km stretches at speed of 20 km/hr, 40 km/hr and 60 km/hr respectively. Its average speed is:",
    "options": [
      "38.56 km/hr",
      "42.12 km/hr",
      "32.72 km/hr",
      "40.50 km/hr"
    ],
    "correct": 2,
    "answer": "32.72 km/hr",
    "solution": "Time = 2/20 + 2/40 + 2/60 = 1/10 + 1/20 + 1/30 = 11/60 hr\nAverage speed = 6 ÷ 11/60 = 360/11 ≈ 32.72 km/hr",
    "exam": "MTS - 20 Jun 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 802,
    "question": "The ratio of the speed of Aman, Kamal and Manan is 2 : 3 : 4 respectively. What is the ratio of the time taken by Aman, Kamal and Manan respectively to cover the same distance?",
    "options": [
      "4 : 3 : 2",
      "2 : 3 : 4",
      "6 : 4 : 3",
      "8 : 9 : 16"
    ],
    "correct": 2,
    "answer": "6 : 4 : 3",
    "solution": "For a fixed distance, time ∝ 1/speed\nTime ratio = 1/2 : 1/3 : 1/4\nMultiply by 12: 6 : 4 : 3",
    "exam": "MTS - 2 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 803,
    "question": "A bus covers a distance of 45 km in 45 minutes. If its speed is decreased by 20 km/hr, then what will be the time taken by it to cover the same distance?",
    "options": [
      "62.5 minutes",
      "67.5 minutes",
      "78.5 minutes",
      "72.5 minutes"
    ],
    "correct": 1,
    "answer": "67.5 minutes",
    "solution": "Speed = 45 km in 3/4 h = 60 km/h\nNew speed = 40 km/h\nTime = 45/40 h = 1.125 h = 67.5 minutes",
    "exam": "MTS - 2 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 804,
    "question": "A man takes 6 hours to go to a place and come back by walking both the ways. He could have saved 2 hours by riding both the ways. The distance covered in the whole journey is 20 miles. What is the average speed for the whole journey if he goes by walking and comes back by riding?",
    "options": [
      "8 miles/hr",
      "5 miles/hr",
      "6 miles/hr",
      "4 miles/hr"
    ],
    "correct": 3,
    "answer": "4 miles/hr",
    "solution": "Walking one way = 6/2 = 3 h\nRiding both ways = 4 h, so one way = 2 h\nWalk + ride = 5 h for 20 miles\nAverage speed = 20/5 = 4 miles/hr",
    "exam": "MTS - 2 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 805,
    "question": "A thief is noticed by a policeman from a distance of 150 m. The thief starts running and the policeman chases him. The thief and the policeman run at the rate of 8 kmph and 10 kmph respectively. At what distance will the policeman catch the thief?",
    "options": [
      "1000 meter",
      "850 meter",
      "500 meter",
      "750 meter"
    ],
    "correct": 3,
    "answer": "750 meter",
    "solution": "Relative speed = 10 − 8 = 2 km/h\nTime to close 0.15 km = 0.15 ÷ 2 = 0.075 h\nDistance run by policeman = 10 × 0.075 = 0.75 km = 750 m",
    "exam": "MTS - 2 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 806,
    "question": "Sajid drove for 6 hours at a rate of 60 km/hr and for 4 hours at 50 km/hr. What was his average speed for the whole journey?",
    "options": [
      "52 kmph",
      "56 kmph",
      "54 kmph",
      "58 kmph"
    ],
    "correct": 1,
    "answer": "56 kmph",
    "solution": "Distance = 6 × 60 + 4 × 50 = 360 + 200 = 560 km\nTime = 10 hours\nAverage speed = 560 ÷ 10 = 56 km/h",
    "exam": "MTS - 3 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 807,
    "question": "The speed of a boat in still water is 17 km/hr and the speed of a stream is 11 km/hr. Find the difference between the upstream speed and the downstream speed of the boat.",
    "options": [
      "18 km/hr",
      "22 km/hr",
      "21 km/hr",
      "28 km/hr"
    ],
    "correct": 1,
    "answer": "22 km/hr",
    "solution": "Downstream = 17 + 11 = 28 km/h\nUpstream = 17 − 11 = 6 km/h\nDifference = 22 km/h",
    "exam": "MTS - 3 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 808,
    "question": "The ratio of speed of three racers is 3 : 2 : 4. What is the respective ratio of time taken by the three racers to cover the same distance?",
    "options": [
      "6 : 8 : 9",
      "4 : 8 : 5",
      "10 : 8 : 3",
      "4 : 6 : 3"
    ],
    "correct": 3,
    "answer": "4 : 6 : 3",
    "solution": "For the same distance, time ∝ 1/speed\n1/3 : 1/2 : 1/4\nMultiply by 12: 4 : 6 : 3",
    "exam": "MTS - 4 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 809,
    "question": "A train having length 330 metres takes 11 seconds to cross a 550 metres long bridge. How much time will the train take to cross a 570 metres long bridge?",
    "options": [
      "(45/4) seconds",
      "(47/4) seconds",
      "20 seconds",
      "16 seconds"
    ],
    "correct": 0,
    "answer": "(45/4) seconds",
    "solution": "Speed = (330 + 550) ÷ 11 = 80 m/s\nTime = (330 + 570) ÷ 80 = 900/80 = 45/4 s",
    "exam": "MTS - 4 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 810,
    "question": "If Aman travels with 12.5 percent less speed of his usual speed, then he will reach 9 minutes late. What is the usual time taken by him?",
    "options": [
      "63 minutes",
      "70 minutes",
      "56 minutes",
      "49 minutes"
    ],
    "correct": 0,
    "answer": "63 minutes",
    "solution": "New speed = 7/8 of usual, so new time = 8/7 of usual\nExtra time = 1/7 of usual time = 9 min\nUsual time = 63 minutes",
    "exam": "MTS - 4 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 811,
    "question": "A person covers first 25 km in 60 minutes and next 38 km in 30 minutes. What is his average speed for the whole journey?",
    "options": [
      "46 km/hr",
      "49 km/hr",
      "42 km/hr",
      "36 km/hr"
    ],
    "correct": 2,
    "answer": "42 km/hr",
    "solution": "Total distance = 25 + 38 = 63 km\nTotal time = 90 min = 1.5 h\nAverage speed = 63 ÷ 1.5 = 42 km/h",
    "exam": "MTS - 4 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 812,
    "question": "An aeroplane covers a certain distance at a speed of 400 km/hr in 8 hours. To cover the same distance in 5 hours, the speed of the aeroplane will be:",
    "options": [
      "640 km/hr",
      "680 km/hr",
      "580 km/hr",
      "600 km/hr"
    ],
    "correct": 0,
    "answer": "640 km/hr",
    "solution": "Distance = 400 × 8 = 3200 km\nSpeed = 3200 ÷ 5 = 640 km/h",
    "exam": "MTS - 4 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 813,
    "question": "A car travels 80 km in first hour and 70 km in second hour. What is the average speed of the car?",
    "options": [
      "150 km/hr",
      "80 km/hr",
      "75 km/hr",
      "100 km/hr"
    ],
    "correct": 2,
    "answer": "75 km/hr",
    "solution": "Total distance = 150 km in 2 hours\nAverage speed = 150 ÷ 2 = 75 km/h",
    "exam": "MTS - 4 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 814,
    "question": "P and Q start from point A to point B, at the same time at speeds of 32 km/h and 40 km/h, respectively. If in covering the journey P takes 15 minutes longer than Q, the total distance AB of the journey is:",
    "options": [
      "36 km",
      "32 km",
      "40 km",
      "44 km"
    ],
    "correct": 2,
    "answer": "40 km",
    "solution": "d/32 − d/40 = 15/60 = 1/4\nd × (5 − 4)/160 = 1/4\nd = 40 km",
    "exam": "MTS - 4 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 815,
    "question": "Two trains of length 200 m and 325 m long are running on parallel rail tracks at speeds of 78 km/h and 60 km/h, respectively. In how much time (in seconds) the faster train cross the slower one if they are running in the same direction?",
    "options": [
      "105",
      "100",
      "115",
      "110"
    ],
    "correct": 0,
    "answer": "105",
    "solution": "Relative speed = 78 − 60 = 18 km/h = 5 m/s\nTotal length = 200 + 325 = 525 m\nTime = 525 ÷ 5 = 105 s",
    "exam": "MTS - 4 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 816,
    "question": "Yug covers a certain distance with a speed of 56 km/h in 3/2 hours. If he wants to cover the same distance in 7 hours, what would be his speed (in km/h)?",
    "options": [
      "16",
      "20",
      "14",
      "12"
    ],
    "correct": 3,
    "answer": "12",
    "solution": "Distance = 56 × 3/2 = 84 km\nSpeed = 84 ÷ 7 = 12 km/h",
    "exam": "MTS - 4 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 817,
    "question": "Two trains started from a station, at the same time in the same direction, at speeds of 90 km/h and 80 km/h. What will be the distance between the two trains after 5 hours?",
    "options": [
      "55 km",
      "50 km",
      "45 km",
      "40 km"
    ],
    "correct": 1,
    "answer": "50 km",
    "solution": "Relative speed = 90 − 80 = 10 km/h\nDistance after 5 h = 10 × 5 = 50 km",
    "exam": "MTS - 4 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 818,
    "question": "A boatman goes 6 km against the current of the stream in 2 hours and goes 1.5 km along the current in 7.5 minutes. How long will (in hours) it take to go 30 km in still water?",
    "options": [
      "2.5",
      "3.5",
      "3.0",
      "4.0"
    ],
    "correct": 3,
    "answer": "4.0",
    "solution": "Upstream speed = 6/2 = 3 km/h\nDownstream speed = 1.5 ÷ (7.5/60) = 12 km/h\nStill-water speed = (12 + 3)/2 = 7.5 km/h\nTime = 30/7.5 = 4 hours",
    "exam": "MTS - 4 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 819,
    "question": "Two trains 120 metres and 150 metres long, respectively, are running in the same direction with speeds of 70 km/h and 52 km/h, respectively. In how much time will the first train cross the second? (in seconds)",
    "options": [
      "52",
      "60",
      "48",
      "54"
    ],
    "correct": 3,
    "answer": "54",
    "solution": "Relative speed = 70 − 52 = 18 km/h = 5 m/s\nDistance = 120 + 150 = 270 m\nTime = 270/5 = 54 s",
    "exam": "MTS - 4 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 820,
    "question": "A cyclist travels 15 km at a speed of 10 km/h and then travels another 15 km at a speed of 20 km/h. What is the average speed of the cyclist for the entire journey? (round to two places of decimals)",
    "options": [
      "12.32 km/h",
      "13.74 km/h",
      "12.72 km/h",
      "13.33 km/h"
    ],
    "correct": 3,
    "answer": "13.33 km/h",
    "solution": "Time = 15/10 + 15/20 = 1.5 + 0.75 = 2.25 h\nAverage speed = 30/2.25 = 13.33 km/h",
    "exam": "MTS - 4 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 821,
    "question": "The speed of a boat in still water is 30 km/h and the speed of the stream is 7.5 km/h. What is the time in hours taken by the boat in the stream to go from point A to B and then back to A covering a total distance of 90 km?",
    "options": [
      "3.2",
      "2.8",
      "3.4",
      "3.0"
    ],
    "correct": 0,
    "answer": "3.2",
    "solution": "One way = 45 km\nDownstream speed = 37.5 km/h, upstream = 22.5 km/h\nTime = 45/37.5 + 45/22.5 = 1.2 + 2 = 3.2 h",
    "exam": "MTS - 5 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 822,
    "question": "The speed of a car is 90 km/h. The distance covered by the car in 7 seconds will be:",
    "options": [
      "172 metres",
      "175 metres",
      "170 metres",
      "180 metres"
    ],
    "correct": 1,
    "answer": "175 metres",
    "solution": "90 km/h = 90 × 5/18 = 25 m/s\nDistance = 25 × 7 = 175 m",
    "exam": "MTS - 5 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 823,
    "question": "The total journey is of 800 km. A car travels the first 320 km of the journey at the speed of 64 km/hr. What should be the speed of the next 480 km so that average speed will become 80 km/hr?",
    "options": [
      "96 km/hr",
      "69 km/hr",
      "86 km/hr",
      "89 km/hr"
    ],
    "correct": 0,
    "answer": "96 km/hr",
    "solution": "Total time needed = 800/80 = 10 h\nFirst part takes 320/64 = 5 h\nRemaining 480 km in 5 h = 96 km/hr",
    "exam": "MTS - 5 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 824,
    "question": "A man takes 8 hours 30 minutes to go to a place by bicycle and come back by scooter. If he travels both ways by bicycle, it takes him 10 hours. How much time (in hours) will he take to travel both ways by scooter?",
    "options": [
      "4 1/2",
      "7",
      "3 1/2",
      "4"
    ],
    "correct": 1,
    "answer": "7",
    "solution": "Bicycle one way = 10/2 = 5 h\nScooter one way = 8.5 − 5 = 3.5 h\nBoth ways by scooter = 7 h",
    "exam": "MTS - 5 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 825,
    "question": "A policeman sees a thief at a distance of 185 m. The thief starts running and the policeman chases him. The thief and the policeman run at speeds of 8 m/s and 9 m/s respectively. What is the distance between them after 2 minutes?",
    "options": [
      "65 m",
      "92 m",
      "120 m",
      "130 m"
    ],
    "correct": 0,
    "answer": "65 m",
    "solution": "Relative speed = 9 − 8 = 1 m/s\nIn 2 minutes (120 s) the gap closes by 120 m\nDistance left = 185 − 120 = 65 m",
    "exam": "MTS - 5 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 826,
    "question": "A swimmer swims downstream from point A to point B in 4 hours. It covers the same distance upstream in 5 hours. If the speed of the stream is 2 km/h, what is the distance between A and B?",
    "options": [
      "80 km",
      "72 km",
      "60 km",
      "100 km"
    ],
    "correct": 0,
    "answer": "80 km",
    "solution": "Let swimmer's speed = s\n4(s + 2) = 5(s − 2), so s = 18 km/h\nDistance = 4 × 20 = 80 km",
    "exam": "MTS - 5 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 827,
    "question": "A train covers a certain distance with a speed of 72 km/h in the first two hours of its journey and 120 km in the next 1.5 hours. What is its average speed (in km/h, rounded off to the nearest integer) for the entire journey?",
    "options": [
      "75",
      "78",
      "73",
      "79"
    ],
    "correct": 0,
    "answer": "75",
    "solution": "Distance = 72 × 2 + 120 = 264 km\nTime = 3.5 h\nAverage = 264/3.5 ≈ 75.4 ≈ 75 km/h",
    "exam": "MTS - 5 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 828,
    "question": "An athlete crosses a 3000-m distance in 10 minutes. What is his speed (in km/h)?",
    "options": [
      "16",
      "12",
      "14",
      "18"
    ],
    "correct": 3,
    "answer": "18",
    "solution": "3 km in 10 min = 3 km in 1/6 h\nSpeed = 3 × 6 = 18 km/h",
    "exam": "MTS - 5 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 829,
    "question": "Two trains of equal length are running on parallel lines in the same direction at 36 km/h and 54 km/h. The faster train passes the slower train in 48 seconds. The length of each train (in m) is:",
    "options": [
      "80",
      "160",
      "240",
      "120"
    ],
    "correct": 3,
    "answer": "120",
    "solution": "Relative speed = 18 km/h = 5 m/s\nDistance = 5 × 48 = 240 m = sum of both lengths\nEach train = 120 m",
    "exam": "MTS - 6 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 830,
    "question": "A thief is spotted by a policeman from a distance of 108 m. The thief starts running and the policeman chases him. If the speed of the thief and policeman are 21 km/h and 23 km/h, respectively, then how far will the thief have to run (in m) before he is overtaken by the policeman?",
    "options": [
      "2534",
      "3121",
      "1216",
      "1134"
    ],
    "correct": 3,
    "answer": "1134",
    "solution": "Relative speed = 2 km/h\nTime to close 0.108 km = 0.108/2 = 0.054 h\nThief runs 21 × 0.054 = 1.134 km = 1134 m",
    "exam": "MTS - 6 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 831,
    "question": "A man takes 30 minutes to cover a certain distance at the speed of 8 km/h. If he walks at a speed of 16 km/h, he covers the same distance in:",
    "options": [
      "15 minutes",
      "30 minutes",
      "25 minutes",
      "20 minutes"
    ],
    "correct": 0,
    "answer": "15 minutes",
    "solution": "Distance = 8 × 1/2 = 4 km\nTime at 16 km/h = 4/16 h = 15 minutes",
    "exam": "MTS - 6 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 832,
    "question": "Trains A and B start at the same time. Train A travels at the speed of 50 km/h from station P to station Q and train B travels at the speed of 70 km/h from station Q to station P. They cross each other after 1 hour 20 minutes. What is the distance (in km) between station P and station Q?",
    "options": [
      "180",
      "150",
      "140",
      "160"
    ],
    "correct": 3,
    "answer": "160",
    "solution": "Relative speed = 50 + 70 = 120 km/h\nTime = 4/3 h\nDistance = 120 × 4/3 = 160 km",
    "exam": "MTS - 6 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 833,
    "question": "A thief is noticed by a policeman from a distance of 98 m. The thief starts running and the policeman chases him. The thief and policeman run at the speed of 90 km/h and 118.8 km/h, respectively. What is the time taken to catch the thief by a policeman?",
    "options": [
      "14 1/4 sec",
      "10 1/2 sec",
      "13 1/4 sec",
      "12 1/4 sec"
    ],
    "correct": 3,
    "answer": "12 1/4 sec",
    "solution": "Relative speed = 118.8 − 90 = 28.8 km/h = 28.8 × 5/18 = 8 m/s\nTime = 98 ÷ 8 = 12.25 s = 12 1/4 sec",
    "exam": "MTS - 6 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 834,
    "question": "Sonam covers 230 km in 5 hours. What distance (in km) will she cover in 9 hours?",
    "options": [
      "484",
      "454",
      "424",
      "414"
    ],
    "correct": 3,
    "answer": "414",
    "solution": "Speed = 230 ÷ 5 = 46 km/h\nDistance in 9 hours = 46 × 9 = 414 km",
    "exam": "MTS - 6 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 835,
    "question": "A person walks 10 km at a speed of 2.5 km per hour, then runs 10 km at a speed of 5 km per hour and then goes 30 km by bus at the speed of 30 km per hour. What is the average speed of the man?",
    "options": [
      "9 kmph",
      "8.25 kmph",
      "7.14 kmph",
      "7 kmph"
    ],
    "correct": 2,
    "answer": "7.14 kmph",
    "solution": "Times = 10/2.5 + 10/5 + 30/30 = 4 + 2 + 1 = 7 h\nTotal distance = 50 km\nAverage speed = 50 ÷ 7 ≈ 7.14 kmph",
    "exam": "MTS - 8 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 836,
    "question": "A person can walk at a speed of 0.5 meters/second. How far will he walk in 8 minutes?",
    "options": [
      "250 m",
      "240 m",
      "200 m",
      "120 m"
    ],
    "correct": 1,
    "answer": "240 m",
    "solution": "8 minutes = 480 seconds\nDistance = 0.5 × 480 = 240 m",
    "exam": "MTS - 8 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 837,
    "question": "A car travels with the speed of 40 km/hr for first hour and 60 km/hr for next hour. What will be the average speed of the car?",
    "options": [
      "60 km/hr",
      "40 km/hr",
      "50 km/hr",
      "45 km/hr"
    ],
    "correct": 2,
    "answer": "50 km/hr",
    "solution": "Total distance = 40 + 60 = 100 km in 2 hours\nAverage speed = 100 ÷ 2 = 50 km/hr",
    "exam": "MTS - 8 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 838,
    "question": "Sohan makes four journeys of equal distance. His speed in the first journey was 240 km/hr and in each subsequent journey his speed was half the speed of the previous journey. What is Sohan's average speed over these four journeys?",
    "options": [
      "50 km/hr",
      "64 km/hr",
      "60 km/hr",
      "52 km/hr"
    ],
    "correct": 1,
    "answer": "64 km/hr",
    "solution": "Speeds: 240, 120, 60, 30 km/hr over equal distances d\nTotal time = d(1/240 + 1/120 + 1/60 + 1/30) = d × 15/240 = d/16\nAverage speed = 4d ÷ (d/16) = 64 km/hr",
    "exam": "MTS - 8 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 839,
    "question": "Kabir climb up a hill at a speed of 3 miles per hour and comes down at 5 miles per hour. If total time taken for the total journey is 10 hours, then what was the distance between hill top and foothills?",
    "options": [
      "3.75 miles",
      "18.75 miles",
      "37.5 miles",
      "20.5 miles"
    ],
    "correct": 1,
    "answer": "18.75 miles",
    "solution": "Let distance = d\nd/3 + d/5 = 10, so 8d/15 = 10\nd = 150/8 = 18.75 miles",
    "exam": "MTS - 8 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 840,
    "question": "A truck covers a distance of 540 km at a certain speed in 9 hours. How much time would a car take at an average speed which is 16 km/hr more than that of the speed of the truck to cover a distance which is 68 km more than that travelled by the truck?",
    "options": [
      "10 hours",
      "8 hours",
      "6 hours",
      "12 hours"
    ],
    "correct": 1,
    "answer": "8 hours",
    "solution": "Truck speed = 540 ÷ 9 = 60 km/hr\nCar speed = 76 km/hr, distance = 608 km\nTime = 608 ÷ 76 = 8 hours",
    "exam": "MTS - 8 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 841,
    "question": "A man covers half part of a certain distance at 25 km/hr. He covers 40 percent of remaining distance at the speed of 8 km/hr and covers rest of the distance at the speed of 18 km/hr. What is his average speed for the entire journey?",
    "options": [
      "(650/37) km/hr",
      "(540/37) km/hr",
      "(600/37) km/hr",
      "(480/37) km/hr"
    ],
    "correct": 2,
    "answer": "(600/37) km/hr",
    "solution": "Let distance = 100 km: 50 km at 25, 20 km at 8, 30 km at 18\nTime = 2 + 2.5 + 5/3 = 37/6 hours\nAverage speed = 100 ÷ 37/6 = 600/37 km/hr",
    "exam": "MTS - 8 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 842,
    "question": "A boat covers a distance of 65 km downstream in 5 hours while it takes 13 hours to cover the same distance upstream. What is the speed of the boat in still water?",
    "options": [
      "8 km/h",
      "11 km/h",
      "6 km/h",
      "9 km/h"
    ],
    "correct": 3,
    "answer": "9 km/h",
    "solution": "Downstream speed = 65 ÷ 5 = 13 km/h\nUpstream speed = 65 ÷ 13 = 5 km/h\nBoat speed = (13 + 5) ÷ 2 = 9 km/h",
    "exam": "MTS - 8 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 843,
    "question": "The distance covered (in km) by a bus in 55 minutes at a speed of 69 km/h is:",
    "options": [
      "67.75",
      "63.25",
      "65.25",
      "60.75"
    ],
    "correct": 1,
    "answer": "63.25",
    "solution": "Distance = 69 × 55/60\n= 3795/60 = 63.25 km",
    "exam": "MTS - 8 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 844,
    "question": "A boat covers a certain distance downstream in 5 hours but takes 8 hours to return upstream to the starting point. If the speed of the stream is 6 km/h, find the speed of the boat in still water.",
    "options": [
      "26 km/h",
      "13 km/h",
      "78 km/h",
      "39 km/h"
    ],
    "correct": 0,
    "answer": "26 km/h",
    "solution": "Let boat speed = b\n5(b + 6) = 8(b − 6)\n5b + 30 = 8b − 48, so 3b = 78\nb = 26 km/h",
    "exam": "MTS - 8 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 845,
    "question": "A man runs across an 1800 m long street in 6 min. Calculate his speed in m/sec.",
    "options": [
      "5",
      "4",
      "6",
      "8"
    ],
    "correct": 0,
    "answer": "5",
    "solution": "6 min = 360 s\nSpeed = 1800 ÷ 360 = 5 m/s",
    "exam": "MTS - 8 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 846,
    "question": "The speed of a bus from station A to B is 55 km/h, and while coming back from station B to A, the speed of the bus is 95 km/h. The average speed (in km/h) of the bus during the whole journey is:",
    "options": [
      "72 1/3",
      "67 1/3",
      "62 2/3",
      "69 2/3"
    ],
    "correct": 3,
    "answer": "69 2/3",
    "solution": "Average speed = 2xy/(x + y)\n= (2 × 55 × 95)/150 = 10450/150\n= 69 2/3 km/h",
    "exam": "MTS - 8 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 847,
    "question": "Rima covers a certain distance by car driving at a speed of 59 km/h and she returns to the starting point riding on a bike with a speed of 43 km/h. Find the average speed (in km/h) for the whole journey. (Rounded off to 2 decimal places)",
    "options": [
      "52.25",
      "49.75",
      "42.00",
      "45.37"
    ],
    "correct": 1,
    "answer": "49.75",
    "solution": "Same distance both ways, so average speed = 2xy/(x + y)\n= 2 × 59 × 43 / (59 + 43) = 5074/102\n≈ 49.75 km/h",
    "exam": "MTS - 8 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 848,
    "question": "A boy covers a certain distance between his house and school on a cycle. Having an average speed of 10 km/h, he is late by 10 min. However, with an average speed of 15 km/h, he reaches the school in 5 min. earlier. Find the distance (in km) between his house and school.",
    "options": [
      "8.5",
      "8",
      "7",
      "7.5"
    ],
    "correct": 3,
    "answer": "7.5",
    "solution": "Time difference = 10 + 5 = 15 min = 1/4 h\nd/10 − d/15 = 1/4\nd/30 = 1/4, so d = 7.5 km",
    "exam": "MTS - 8 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 849,
    "question": "A motorboat can row 12 km/h in still water. If the speed of the current is 2 km/h, it takes 1.5 hours more in covering some distance upstream than it does downstream for covering the same distance. The one-side distance is:",
    "options": [
      "52.5 km",
      "50 km",
      "51.5 km",
      "53 km"
    ],
    "correct": 0,
    "answer": "52.5 km",
    "solution": "Upstream speed = 10 km/h, downstream = 14 km/h\nd/10 − d/14 = 1.5\nd × 4/140 = 1.5, so d = 52.5 km",
    "exam": "MTS - 8 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 850,
    "question": "A train moves at a speed of 30 m/s and crosses a bridge of length 650 metres in 50 seconds. What is the length of the train?",
    "options": [
      "1000 metres",
      "900 metres",
      "850 metres",
      "750 metres"
    ],
    "correct": 2,
    "answer": "850 metres",
    "solution": "Distance covered = 30 × 50 = 1500 m\nTrain length = 1500 − 650 = 850 metres",
    "exam": "MTS - 9 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 851,
    "question": "A person goes from J to K at a speed of 55 km/hr. He comes back from K to J at a certain speed. If his average speed is 660/17 km/hr, then what was his speed while moving from K towards J?",
    "options": [
      "24 km/hr",
      "38 km/hr",
      "30 km/hr",
      "42 km/hr"
    ],
    "correct": 2,
    "answer": "30 km/hr",
    "solution": "Average speed = 2 × 55 × v/(55 + v) = 660/17\n17 × 110v = 660(55 + v)\n1870v − 660v = 36300, so 1210v = 36300\nv = 30 km/hr",
    "exam": "MTS - 9 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 852,
    "question": "A bus travels 166 km in 3 hours and then travels the next 2 hours at 134 km/hr. Find the average speed of the bus.",
    "options": [
      "50.4 km/hr",
      "86.8 km/hr",
      "43.8 km/hr",
      "59.4 km/hr"
    ],
    "correct": 1,
    "answer": "86.8 km/hr",
    "solution": "Second part = 134 × 2 = 268 km\nTotal = 166 + 268 = 434 km in 5 hours\nAverage speed = 434 ÷ 5 = 86.8 km/hr",
    "exam": "MTS - 9 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 853,
    "question": "A man travelled a distance of 110 km in 11 hours. He travelled some distance on foot at 6 km/hr and remaining distance on a bicycle at 14 km/hr. What is the distance travelled on bicycle?",
    "options": [
      "66 km",
      "99 km",
      "77 km",
      "88 km"
    ],
    "correct": 2,
    "answer": "77 km",
    "solution": "Let foot distance = x, bicycle = 110 − x\nx/6 + (110 − x)/14 = 11\n14x + 660 − 6x = 924, so x = 33\nBicycle distance = 77 km",
    "exam": "MTS - 9 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 854,
    "question": "A man can swim at a speed of 14 km/hr in still water. If he takes twice the time as long to swim opposite the flow of the river than with the flow of the river, find the rate of the stream.",
    "options": [
      "14/5 km/hr",
      "11/5 km/hr",
      "11/4 km/hr",
      "14/3 km/hr"
    ],
    "correct": 3,
    "answer": "14/3 km/hr",
    "solution": "Twice the time means downstream speed = 2 × upstream speed\n14 + s = 2(14 − s)\n3s = 14, so s = 14/3 km/hr",
    "exam": "MTS - 9 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 855,
    "question": "Monika took a non-stop flight to visit her grandparents. The 650 km trip took 1 hour and 30 minutes. Because of the bad weather, the return trip took 2 hour 30 minutes. What was her average speed for the round trip?",
    "options": [
      "1300 kmph",
      "550 kmph",
      "325 kmph",
      "690 kmph"
    ],
    "correct": 2,
    "answer": "325 kmph",
    "solution": "Total distance = 2 × 650 = 1300 km\nTotal time = 1.5 + 2.5 = 4 hours\nAverage speed = 1300 ÷ 4 = 325 kmph",
    "exam": "MTS - 9 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 856,
    "question": "If Chandu covers 285 km in a boat in 45 hours against the stream while he takes 18 hours to cover the same distance downstream, then find the speed of the stream.",
    "options": [
      "4.75 km/h",
      "5.78 km/h",
      "5.16 km/h",
      "1.39 km/h"
    ],
    "correct": 0,
    "answer": "4.75 km/h",
    "solution": "Upstream = 285/45 = 19/3 km/h; downstream = 285/18 = 95/6 km/h\nStream = (95/6 − 38/6)/2 = (57/6)/2 = 4.75 km/h",
    "exam": "CGL - 10 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 857,
    "question": "Two 80-m and 120-m long trains are running in opposite directions at the speeds of 50 km/hr and 30 km/hr, respectively. Calculate the time taken by the trains to cross each other.",
    "options": [
      "9 seconds",
      "12 seconds",
      "10 seconds",
      "8 seconds"
    ],
    "correct": 0,
    "answer": "9 seconds",
    "solution": "Relative speed = 80 km/h = 200/9 m/s\nDistance = 80 + 120 = 200 m\nTime = 200 ÷ 200/9 = 9 seconds",
    "exam": "CGL - 10 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 858,
    "question": "A person covers a distance of 180 km in two ways: by bus at 40 km/h and by taxi at 60 km/h. If the whole journey takes 4 hours in total, find the distance covered by bus.",
    "options": [
      "110 km",
      "115 km",
      "120 km",
      "125 km"
    ],
    "correct": 2,
    "answer": "120 km",
    "solution": "Let bus distance = x km\nx/40 + (180 − x)/60 = 4\nMultiply by 120: 3x + 360 − 2x = 480\nx = 120 km",
    "exam": "CGL - 10 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 859,
    "question": "An express train covers a total distance of 900 km in a 12-hour journey. It covers the first 1/4 of this distance at a uniform speed of v km/h, the next 150 km at a speed of 75 km/h, and the remaining distance at a speed 25% more than its initial speed v. Find the uniform speed v.",
    "options": [
      "60 km/h",
      "64.5 km/h",
      "65.5 km/h",
      "70.0 km/h"
    ],
    "correct": 1,
    "answer": "64.5 km/h",
    "solution": "First part = 225 km at v; next 150 km takes 2 h; rest = 525 km at 1.25v\n225/v + 2 + 525/(1.25v) = 12\n225/v + 420/v = 10 → 645/v = 10\nv = 64.5 km/h",
    "exam": "CGL - 10 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 860,
    "question": "The distance between two cities A and B is 120 km. A motorcycle rider starts from A towards B at 8 am at a speed of 21 km/h. Another motorcyclist starts from B towards A at 9 am at a speed of 34 km/h. At what time (in 12-hour clock format) will they cross each other?",
    "options": [
      "10:48 am",
      "10:15 am",
      "11:10 am",
      "11:20 am"
    ],
    "correct": 0,
    "answer": "10:48 am",
    "solution": "By 9 am the first rider covers 21 km; 99 km remain\nRelative speed = 55 km/h → 99/55 = 1.8 h = 1 h 48 min\nThey meet at 10:48 am",
    "exam": "CGL - 12 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 861,
    "question": "A bullet train covers a fixed distance in 30 minutes at an average speed of 240 km/h. Due to track maintenance, it is diverted, increasing the distance by 20%. If the train must still arrive in 30 minutes, what should its new average speed be in km/h?",
    "options": [
      "280 km/h",
      "300 km/h",
      "288 km/h",
      "320 km/h"
    ],
    "correct": 2,
    "answer": "288 km/h",
    "solution": "Same time, so speed must rise in the same ratio as distance\nNew speed = 240 × 1.2 = 288 km/h",
    "exam": "CGL - 12 Sep 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 862,
    "question": "Two cars X and Y start from points 360 km apart and travel at constant speeds. If they move towards each other, they meet in 4 hours. If they move in the same direction, they meet in 12 hours. What is the speed of car X? (Assume X is the faster car.)",
    "options": [
      "60 km/h",
      "75 km/h",
      "45 km/h",
      "90 km/h"
    ],
    "correct": 0,
    "answer": "60 km/h",
    "solution": "Sum of speeds = 360/4 = 90 km/h\nDifference of speeds = 360/12 = 30 km/h\nX = (90 + 30)/2 = 60 km/h",
    "exam": "CGL - 12 Sep 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 863,
    "question": "A car starts from point P on a circular track and an SUV starts from point Q, which is 600 metres ahead of P in the direction of motion. The car's speed is 15 m/s and the SUV's speed is 10 m/s. The circumference of the track is 1.5 km. How much distance will the car have travelled when it first overtakes the SUV?",
    "options": [
      "900 m",
      "1200 m",
      "1500 m",
      "1800 m"
    ],
    "correct": 3,
    "answer": "1800 m",
    "solution": "The car must close a 600 m gap at a relative speed of 15 − 10 = 5 m/s\nTime = 600 ÷ 5 = 120 s\nCar's distance = 15 × 120 = 1800 m",
    "exam": "CGL - 12 Sep 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 864,
    "question": "A car travels 0.875 km in 1 minute. How far does it travel in 1 hour 45 minutes?",
    "options": [
      "91.875 km",
      "94.576 km",
      "95.444 km",
      "92.582 km"
    ],
    "correct": 0,
    "answer": "91.875 km",
    "solution": "1 hour 45 minutes = 105 minutes\nDistance = 105 × 0.875 = 91.875 km",
    "exam": "CGL - 12 Sep 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 865,
    "question": "Two trains, P and Q, start from stations S and T towards each other. They take 4 hours 48 minutes and 3 hours 20 minutes to reach T and S, respectively. If train P is running at 45 km/hr, then the speed of train Q is:",
    "options": [
      "60 km/hr",
      "54 km/hr",
      "45 km/hr",
      "50 km/hr"
    ],
    "correct": 1,
    "answer": "54 km/hr",
    "solution": "Speed P : speed Q = √(time of Q) : √(time of P).\nTimes after meeting: 288 min and 200 min.\nP : Q = √200 : √288 = 5 : 6.\nQ = 45 × 6/5 = 54 km/hr.",
    "exam": "CGL - 13 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 866,
    "question": "Rohit completes four journeys, each covering the same distance. His speed during the first journey is 400 km/h, and for each subsequent journey, his speed becomes half of the previous one. Find the approximate average speed over all four journeys.",
    "options": [
      "95.70 km/h",
      "110.75 km/h",
      "98.90 km/h",
      "106.67 km/h"
    ],
    "correct": 3,
    "answer": "106.67 km/h",
    "solution": "Speeds are 400, 200, 100, 50 km/h over equal distances.\nAverage speed = 4 ÷ (1/400 + 1/200 + 1/100 + 1/50)\n= 4 ÷ (15/400) = 1600/15 ≈ 106.67 km/h",
    "exam": "CGL - 13 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 867,
    "question": "Two cyclists start from the same point on a circular track of length 900 m at 7:00 a.m. and ride in opposite directions. Their speeds are 6 km/h and 9 km/h respectively. At what time will they meet for the fourth time?",
    "options": [
      "7:15:18 a.m.",
      "7:14:24 a.m.",
      "7:30:24 a.m.",
      "7:36:18 a.m."
    ],
    "correct": 1,
    "answer": "7:14:24 a.m.",
    "solution": "Relative speed = 15 km/h = 250 m/min.\nThey meet every 900/250 = 3.6 min\n4th meeting after 14.4 min = 14 min 24 s\nTime = 7:14:24 a.m.",
    "exam": "CGL - 13 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 868,
    "question": "A bus covers 30% of a journey at a speed of 24 km/h and the remaining distance at a speed of 36 km/h. What is the average speed of the bus for the entire journey?",
    "options": [
      "28.8 km/h",
      "29.4 km/h",
      "30 km/h",
      "31.3 km/h"
    ],
    "correct": 3,
    "answer": "31.3 km/h",
    "solution": "Take distance = 100 km.\nTime = 30/24 + 70/36 = 1.25 + 1.944 = 3.194 h\nAverage speed = 100 ÷ 3.194 ≈ 31.3 km/h",
    "exam": "CGL - 13 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 869,
    "question": "A helicopter covers a distance in 4 hours at 280 km/h. To complete the same journey in 50 minutes, what speed is needed?",
    "options": [
      "1344 km/h",
      "1400 km/h",
      "1500 km/h",
      "1600 km/h"
    ],
    "correct": 0,
    "answer": "1344 km/h",
    "solution": "Distance = 280 × 4 = 1120 km.\n50 minutes = 5/6 hour.\nSpeed = 1120 ÷ 5/6 = 1344 km/h.",
    "exam": "CGL - 13 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 870,
    "question": "A person travels between two towns. At 60 km/h, he arrives 1.5 hours early. At 40 km/h, he arrives 1 hour late. What is the distance between the towns?",
    "options": [
      "300 km",
      "200 km",
      "220 km",
      "240 km"
    ],
    "correct": 0,
    "answer": "300 km",
    "solution": "Time difference = 1.5 + 1 = 2.5 hours.\nD/40 − D/60 = 2.5, so D/120 = 2.5.\nD = 300 km.",
    "exam": "CGL - 13 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 871,
    "question": "Pratik starts walking from E towards F. Raju starts walking from F towards E at the same time. The speeds of Pratik and Raju are 20 km/hr and 15 km/hr respectively. After meeting each other, time taken by Raju to reach E is 16 hours. What will be the time taken by Pratik to reach F after meeting Raju?",
    "options": [
      "6 hours",
      "12 hours",
      "9 hours",
      "15 hours"
    ],
    "correct": 2,
    "answer": "9 hours",
    "solution": "After meeting, speed ratio = √(time ratio, reversed): S_P/S_R = √(t_R/t_P).\n20/15 = √(16/t_P) ⇒ 16/9 = 16/t_P\nt_P = 9 hours",
    "exam": "CGL - 14 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 872,
    "question": "One-third of a journey is covered at a speed of 62 km/hr, the next one-third of the journey is covered at a speed of 99 km/hr, and the remaining journey is covered at a speed of 51 km/hr. The average speed (in km/hr, rounded off to 1 decimal place) for the entire journey is:",
    "options": [
      "62.1",
      "61.4",
      "65.5",
      "60.8"
    ],
    "correct": 2,
    "answer": "65.5",
    "solution": "Equal distances ⇒ average speed = 3 ÷ (1/62 + 1/99 + 1/51)\n1/62 + 1/99 + 1/51 ≈ 0.016129 + 0.010101 + 0.019608 = 0.045838\nAverage ≈ 3 ÷ 0.045838 ≈ 65.5 km/hr",
    "exam": "CGL - 14 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 873,
    "question": "One third of a certain journey is covered at a speed of 24 km/hr, one fourth at a speed of 36 km/hr and the remaining at a speed of 60 km/hr. What will be the average speed for the entire journey?",
    "options": [
      "22 km/h",
      "30 km/h",
      "28 km/h",
      "36 km/h"
    ],
    "correct": 3,
    "answer": "36 km/h",
    "solution": "Take the journey as 144 km: 48 km, 36 km and 60 km.\nTimes = 48/24 + 36/36 + 60/60 = 2 + 1 + 1 = 4 h\nAverage speed = 144 ÷ 4 = 36 km/h",
    "exam": "CGL - 14 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 874,
    "question": "Two persons, A and B, begin traveling simultaneously from points X and Y toward each other. The speed of A is 20% greater than the speed of B. After they meet at a point on the way, A takes 2.5 hours to reach Y and B takes a hours to reach X. Find the value of a.",
    "options": [
      "2.8 hours",
      "3 hours",
      "3.6 hours",
      "4 hours"
    ],
    "correct": 2,
    "answer": "3.6 hours",
    "solution": "After meeting: S_A/S_B = √(t_B/t_A).\n1.2 = √(a/2.5) ⇒ a/2.5 = 1.44\na = 3.6 hours",
    "exam": "CGL - 14 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 875,
    "question": "Train A leaves Station X at 5:00 AM at 50 km/h. Train B leaves Station Y at 7:30 AM at 80 km/h. Both trains move towards each other. Distance = 500 km. When do they meet?",
    "options": [
      "10:30 AM",
      "11:00 AM",
      "10:23 AM",
      "12:00 PM"
    ],
    "correct": 2,
    "answer": "10:23 AM",
    "solution": "By 7:30 AM, A covers 50 × 2.5 = 125 km; 375 km remain\nRelative speed = 50 + 80 = 130 km/h\nTime = 375 ÷ 130 ≈ 2.885 h ≈ 2 h 53 min\nMeeting time ≈ 7:30 + 2:53 = 10:23 AM",
    "exam": "CGL - 14 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 876,
    "question": "A traveller goes from City P to Q at 24 km/h in 5 hours. To complete it in 3 hours, by how much should speed increase?",
    "options": [
      "16 km/h",
      "20 km/h",
      "24 km/h",
      "28 km/h"
    ],
    "correct": 0,
    "answer": "16 km/h",
    "solution": "Distance = 24 × 5 = 120 km\nRequired speed = 120 ÷ 3 = 40 km/h\nIncrease = 40 − 24 = 16 km/h",
    "exam": "CGL - 14 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 877,
    "question": "Two trains of lengths 200 m and 250 m run in the same direction at speeds of 60 km/h and 90 km/h. How long will the faster train take to cross the slower one?",
    "options": [
      "54 sec",
      "36 sec",
      "40 sec",
      "45 sec"
    ],
    "correct": 0,
    "answer": "54 sec",
    "solution": "Relative speed = 30 km/h = 25/3 m/s\nDistance = 200 + 250 = 450 m\nTime = 450 ÷ 25/3 = 54 s",
    "exam": "CGL - 15 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 878,
    "question": "A car's speed is decreased by 20%, and it reaches its destination 15 minutes later than the scheduled time. What is the usual time (in minutes) taken by the car to cover the journey?",
    "options": [
      "40 minutes",
      "60 minutes",
      "80 minutes",
      "100 minutes"
    ],
    "correct": 1,
    "answer": "60 minutes",
    "solution": "Speed becomes 4/5, so time becomes 5/4 of usual\nExtra time = 1/4 of usual time = 15 min\nUsual time = 60 minutes",
    "exam": "CGL - 15 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 879,
    "question": "A man traveling at 24 km/h reaches his destination 5 minutes late. If he increases his speed to 30 km/h, he arrives 4 minutes before the scheduled time. Find the time taken (in minutes) by him to cover the same distance at a speed of 27 km/h.",
    "options": [
      "20 minutes",
      "55 minutes",
      "35 minutes",
      "40 minutes"
    ],
    "correct": 3,
    "answer": "40 minutes",
    "solution": "Time difference = 9 min = 3/20 h\nD/24 − D/30 = D/120 = 3/20 → D = 18 km\nAt 27 km/h: 18/27 h = 40 minutes",
    "exam": "CGL - 15 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 880,
    "question": "An airplane flies along the four sides of a square field at speeds of 200 km/h, 400 km/h, 600 km/h, and 800 km/h respectively. What is the average speed of the plane around the entire perimeter?",
    "options": [
      "384 km/h",
      "400 km/h",
      "450 km/h",
      "500 km/h"
    ],
    "correct": 0,
    "answer": "384 km/h",
    "solution": "Equal distances, so average = 4 ÷ (1/200 + 1/400 + 1/600 + 1/800)\nSum = (12 + 6 + 4 + 3)/2400 = 25/2400\nAverage = 4 × 2400/25 = 384 km/h",
    "exam": "CGL - 15 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 881,
    "question": "A runner has to cover a distance of 100 km. After running for 5 hours and 20 minutes, he finds that he has completed 2/3rd of the total distance. What is his speed in km/h?",
    "options": [
      "12.5 km/h",
      "17.5 km/h",
      "16.25 km/h",
      "15.5 km/h"
    ],
    "correct": 0,
    "answer": "12.5 km/h",
    "solution": "Distance covered = 2/3 × 100 = 200/3 km\nTime = 5 h 20 min = 16/3 h\nSpeed = (200/3) ÷ (16/3) = 12.5 km/h",
    "exam": "CGL - 15 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 882,
    "question": "A taxi travels at a constant speed of 75 km/h to cover a certain distance in 3 hours and 12 minutes. If road construction increases the time taken by 24 minutes, by what percentage must the taxi's average speed decrease to complete the journey?",
    "options": [
      "10%",
      "11.11%",
      "12.5%",
      "13.33%"
    ],
    "correct": 1,
    "answer": "11.11%",
    "solution": "Time goes from 3.2 h to 3.6 h\nSpeed is inversely proportional: new/old = 3.2/3.6 = 8/9\nDecrease = 1/9 = 11.11%",
    "exam": "CGL - 15 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 883,
    "question": "A person cycles from home to work at a speed of 8 km/h and reaches 18 minutes late. If he increases his speed to 12 km/h, he reaches 6 minutes early. What is the distance (in km) from home to work?",
    "options": [
      "8 km",
      "9.6 km",
      "10 km",
      "12 km"
    ],
    "correct": 1,
    "answer": "9.6 km",
    "solution": "Time difference = 18 + 6 = 24 min = 0.4 h\nd/8 − d/12 = 0.4, so d/24 = 0.4\nd = 9.6 km",
    "exam": "CGL - 15 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 884,
    "question": "A person reaches his destination 30 minutes late if his speed is 3 km/h, and reaches 30 minutes before time if his speed is 4 km/h. Find the distance of his destination from his starting point.",
    "options": [
      "13 km",
      "12 km",
      "14 km",
      "11 km"
    ],
    "correct": 1,
    "answer": "12 km",
    "solution": "Time difference = 1 hour\nd/3 − d/4 = 1, so d/12 = 1\nd = 12 km",
    "exam": "CGL - 16 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 885,
    "question": "Ramesh travels from his home to college at 40 km/h and arrives 25 minutes late. On the following day, he increases his speed to 50 km/h but is still 10 minutes late. Find the distance between his home and college.",
    "options": [
      "30 km",
      "40 km",
      "50 km",
      "60 km"
    ],
    "correct": 2,
    "answer": "50 km",
    "solution": "Time difference = 25 − 10 = 15 min = 1/4 h\nd/40 − d/50 = 1/4\nd/200 = 1/4, so d = 50 km",
    "exam": "CGL - 16 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 886,
    "question": "A 240 m long train passes a man walking at 6 km/h in the opposite direction in 12 seconds. Find the train's speed.",
    "options": [
      "60 km/h",
      "62 km/h",
      "66 km/h",
      "72 km/h"
    ],
    "correct": 2,
    "answer": "66 km/h",
    "solution": "Relative speed = 240 ÷ 12 = 20 m/s = 72 km/h\nOpposite directions add: train + 6 = 72\nTrain speed = 66 km/h",
    "exam": "CGL - 16 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 887,
    "question": "The ratio of the speeds of a train and a truck is 5 : 6. If the truck covers a distance of 450 km in 5 hours, what is the speed of the train in km/h?",
    "options": [
      "75 km/h",
      "80 km/h",
      "85 km/h",
      "90 km/h"
    ],
    "correct": 0,
    "answer": "75 km/h",
    "solution": "Truck speed = 450 ÷ 5 = 90 km/h\nTrain speed = 90 × 5/6 = 75 km/h",
    "exam": "CGL - 16 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 888,
    "question": "Kaushal travelled for 16 hours 20 minutes at the speed of 90 km/h. At what speed (in km/h) should he travel to cover the same distance in 14 hours?",
    "options": [
      "104",
      "102",
      "103",
      "105"
    ],
    "correct": 3,
    "answer": "105",
    "solution": "Time = 49/3 hours\nDistance = 49/3 × 90 = 1470 km\nSpeed = 1470 ÷ 14 = 105 km/h",
    "exam": "CGL - 1 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 889,
    "question": "Rita travels a certain fixed distance at her usual speed. If she reduces her speed by 10 km/h, she takes 40 hours more than the original time to complete the journey. On the other hand, if she increases her speed by 15 km/h, she takes 10 hours less than the original time. Find the distance travelled by Rita.",
    "options": [
      "150 km",
      "250 km",
      "300 km",
      "380 km"
    ],
    "correct": 2,
    "answer": "300 km",
    "solution": "D/(v − 10) − D/v = 40 gives D = 4v(v − 10)\nD/v − D/(v + 15) = 10 gives D = 2v(v + 15)/3\n4(v − 10) = 2(v + 15)/3, so 12v − 120 = 2v + 30, v = 15\nD = 4 × 15 × 5 = 300 km",
    "exam": "CGL - 1 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 890,
    "question": "Ram covered the same distance at the speed of 40 km/hr, 45 km/hr and 60 km/hr. What was the average speed of Ram during the whole journey? (Correct to two decimal places.)",
    "options": [
      "34.87 km/h",
      "42.80 km/h",
      "38.96 km/h",
      "46.96 km/h"
    ],
    "correct": 3,
    "answer": "46.96 km/h",
    "solution": "Equal distances: average speed = 3 ÷ (1/40 + 1/45 + 1/60)\n1/40 + 1/45 + 1/60 = (9 + 8 + 6)/360 = 23/360\nAverage = 1080/23 ≈ 46.96 km/h",
    "exam": "CGL - 1 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 891,
    "question": "The speeds of two cyclists are in the ratio 4:3. If the slower cyclist has a 15 km head start, and his speed is 18 km/h, how far (in km) will the faster cyclist travel to overtake him?",
    "options": [
      "50 km",
      "60 km",
      "75 km",
      "90 km"
    ],
    "correct": 1,
    "answer": "60 km",
    "solution": "Faster speed = 18 × 4/3 = 24 km/h; relative speed = 6 km/h.\nTime to cover the 15 km gap = 15/6 = 2.5 h.\nDistance by the faster cyclist = 24 × 2.5 = 60 km.",
    "exam": "CGL - 20 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 892,
    "question": "Rohit covers half of his journey at 15 km/h and the remaining half at 10 km/h. His average speed is:",
    "options": [
      "12 km/h",
      "12.5 km/h",
      "13 km/h",
      "14 km/h"
    ],
    "correct": 0,
    "answer": "12 km/h",
    "solution": "For equal distances, average speed = 2ab/(a + b).\n= 2 × 15 × 10 / 25 = 12 km/h.",
    "exam": "CGL - 20 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 893,
    "question": "A man covered a certain distance in 3 parts with average speeds of 20 km/h, 30 km/h, and 60 km/h. What is his average speed over the entire journey, assuming equal distances?",
    "options": [
      "30 km/h",
      "35 km/h",
      "40 km/h",
      "45 km/h"
    ],
    "correct": 0,
    "answer": "30 km/h",
    "solution": "Let each part be 60 km; times = 3 h, 2 h and 1 h.\nTotal distance 180 km in 6 h.\nAverage speed = 30 km/h.",
    "exam": "CGL - 20 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 894,
    "question": "The speed of a train is 90 kmph. Find the distance covered by the train in 120 seconds.",
    "options": [
      "2500 m",
      "2800 m",
      "3000 m",
      "3200 m"
    ],
    "correct": 2,
    "answer": "3000 m",
    "solution": "90 km/h = 90 × 5/18 = 25 m/s\nDistance = 25 × 120 = 3000 m",
    "exam": "CGL - 21 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 895,
    "question": "A runner completes 10.8 km in 54 minutes. What is his speed in km/h?",
    "options": [
      "10 km/h",
      "12 km/h",
      "14 km/h",
      "15 km/h"
    ],
    "correct": 1,
    "answer": "12 km/h",
    "solution": "54 minutes = 0.9 hour\nSpeed = 10.8 ÷ 0.9 = 12 km/h",
    "exam": "CGL - 21 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 896,
    "question": "An athlete runs a 200-meter race in 20 seconds. How much is his speed in km/h?",
    "options": [
      "36 km/h",
      "40 km/h",
      "45 km/h",
      "30 km/h"
    ],
    "correct": 0,
    "answer": "36 km/h",
    "solution": "Speed = 200 ÷ 20 = 10 m/s\n10 × 18/5 = 36 km/h",
    "exam": "CGL - 21 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 897,
    "question": "A cyclist covers a distance of 1500 m in 6 minutes. What is his speed in km per hour?",
    "options": [
      "12 km/h",
      "15 km/h",
      "18 km/h",
      "20 km/h"
    ],
    "correct": 1,
    "answer": "15 km/h",
    "solution": "1500 m = 1.5 km, 6 min = 0.1 h\nSpeed = 1.5 ÷ 0.1 = 15 km/h",
    "exam": "CGL - 21 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 898,
    "question": "A boat travels 24 km upstream and 28 km downstream in 9 hours. It also travels 30 km upstream and 21 km downstream in 10 hours. Find the speed of the boat in still water.",
    "options": [
      "6.50 km/h",
      "7.45 km/h",
      "10.45 km/h",
      "12 km/h"
    ],
    "correct": 1,
    "answer": "7.45 km/h",
    "solution": "Let 1/u = p (upstream), 1/d = q (downstream)\n24p + 28q = 9 and 30p + 21q = 10\nSolving: p = 13/48, so u = 48/13 ≈ 3.69 km/h; q = 5/56, so d = 11.2 km/h\nBoat speed = (3.69 + 11.2) ÷ 2 ≈ 7.45 km/h",
    "exam": "CGL - 21 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Hard"
  },
  {
    "id": 899,
    "question": "A thief, seeing a policeman at a distance of 540 metres, starts running at a speed of 9 km/h. The policeman immediately starts chasing him at a speed of 10 km/h. Find the distance covered by the thief before he is caught.",
    "options": [
      "5120 metres",
      "4920 metres",
      "4860 metres",
      "4750 metres"
    ],
    "correct": 2,
    "answer": "4860 metres",
    "solution": "Relative speed = 1 km/h; gap = 0.54 km.\nTime = 0.54 h.\nThief's distance = 9 × 0.54 = 4.86 km = 4860 metres.",
    "exam": "CGL - 22 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 900,
    "question": "A bus runs at 40 km/h and reaches its destination 18 minutes late. When its speed is increased to 50 km/h, it reaches 6 minutes early. Find the distance covered by the bus.",
    "options": [
      "60 km",
      "80 km",
      "100 km",
      "120 km"
    ],
    "correct": 1,
    "answer": "80 km",
    "solution": "Time difference = 18 + 6 = 24 min = 0.4 h\nd/40 − d/50 = 0.4\nd/200 = 0.4, so d = 80 km",
    "exam": "CGL - 22 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 901,
    "question": "Prakash and Rahul start from the same point and walk at 6 km/h and 8 km/h respectively, in the same direction. What will be the distance between them after 3 hours?",
    "options": [
      "4 km",
      "5 km",
      "6 km",
      "8 km"
    ],
    "correct": 2,
    "answer": "6 km",
    "solution": "Same direction, so relative speed = 8 − 6 = 2 km/h.\nGap after 3 hours = 2 × 3 = 6 km.",
    "exam": "CGL - 22 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 902,
    "question": "An athlete runs a 400-meter race in 32 seconds. His speed in km/h is:",
    "options": [
      "45 km/h",
      "40 km/h",
      "48 km/h",
      "50 km/h"
    ],
    "correct": 0,
    "answer": "45 km/h",
    "solution": "Speed = 400/32 = 12.5 m/s.\nIn km/h: 12.5 × 18/5 = 45 km/h.",
    "exam": "CGL - 22 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 903,
    "question": "A man walks at 4 km/h for 10 km and then at 5 km/h for 15 km. What is his average speed for the whole journey?",
    "options": [
      "4.8 km/h",
      "4.54 km/h",
      "5.1 km/h",
      "4.2 km/h"
    ],
    "correct": 1,
    "answer": "4.54 km/h",
    "solution": "Time = 10/4 + 15/5 = 2.5 + 3 = 5.5 h.\nTotal distance = 25 km.\nAverage speed = 25 ÷ 5.5 ≈ 4.54 km/h.",
    "exam": "CGL - 22 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 904,
    "question": "Giri covers a distance of 56 km in 7 hours. He covers the distance partly on foot at a speed of 6 km/h and partly on a bicycle at a speed of 11 km/h. What is the distance covered by him on the bicycle?",
    "options": [
      "30.8 km",
      "30.5 km",
      "30.7 km",
      "30.2 km"
    ],
    "correct": 0,
    "answer": "30.8 km",
    "solution": "Let bicycle distance = x km\nx/11 + (56 − x)/6 = 7\n6x + 616 − 11x = 462, so 5x = 154\nx = 30.8 km",
    "exam": "CGL - 23 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 905,
    "question": "A plane travels from point A to point B in 21 hours. If the plane's speed decreases by 220 km/h, the travel time for the same distance increases to 26 hours. What is the total distance between A and B in kilometers?",
    "options": [
      "23624 km",
      "20540 km",
      "24024 km",
      "20800 km"
    ],
    "correct": 2,
    "answer": "24024 km",
    "solution": "Distance is the same: 21v = 26(v − 220).\n5v = 5720 → v = 1144 km/h.\nDistance = 21 × 1144 = 24024 km.",
    "exam": "CGL - 23 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 906,
    "question": "A crane operator moves along two base edges of a cubical container (volume = 1000 m³), then ascends vertically to the top. If speeds along the base are in the ratio 2:1 and it takes 6 seconds to move along the slower side, and the crane ascends vertically at 0.5 m/s, what is the total distance and time?",
    "options": [
      "30 m; 28 s",
      "30 m; 29 s",
      "32 m; 30 s",
      "34 m; 31 s"
    ],
    "correct": 1,
    "answer": "30 m; 29 s",
    "solution": "Edge = ∛1000 = 10 m, so distance = 10 + 10 + 10 = 30 m\nSlower edge takes 6 s, faster edge (double speed) takes 3 s\nAscent = 10 ÷ 0.5 = 20 s\nTotal time = 6 + 3 + 20 = 29 s",
    "exam": "CGL - 23 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 907,
    "question": "A man crosses a 150-metre wide street in 30 seconds. His speed in km/hr is:",
    "options": [
      "18 km/h",
      "15 km/h",
      "20 km/h",
      "12 km/h"
    ],
    "correct": 0,
    "answer": "18 km/h",
    "solution": "Speed = 150 ÷ 30 = 5 m/s\n5 × 18/5 = 18 km/h",
    "exam": "CGL - 23 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 908,
    "question": "A man reduces his speed from 20 kmph to 18 kmph. So, he takes 8 minutes more than the normal time. What is the distance traveled by him?",
    "options": [
      "20 km",
      "21 km",
      "22 km",
      "24 km"
    ],
    "correct": 3,
    "answer": "24 km",
    "solution": "d/18 − d/20 = 8/60 hour.\nd × (20 − 18)/360 = 2/15, so d/180 = 2/15.\nd = 24 km.",
    "exam": "CGL - 23 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 909,
    "question": "A train starts from a place Mumbai at 6 a.m. and arrives at Kolhapur at 2.30 p.m. on the same day. If the speed of the train is 60 km per hour, find the distance traveled by the train.",
    "options": [
      "450 km",
      "490 km",
      "510 km",
      "500 km"
    ],
    "correct": 2,
    "answer": "510 km",
    "solution": "Time from 6 a.m. to 2:30 p.m. = 8.5 hours.\nDistance = 60 × 8.5 = 510 km.",
    "exam": "CGL - 23 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 910,
    "question": "If a train runs at 40 km/hr, it reaches its destination late by 10 min, but if it runs at 45 km/hr, it is late by 4 min. The correct time for the train to complete the journey is:",
    "options": [
      "34 min",
      "45 min",
      "44 min",
      "24 min"
    ],
    "correct": 2,
    "answer": "44 min",
    "solution": "Time difference = 6 min = 1/10 hr\nd/40 − d/45 = 1/10 → d/360 = 1/10 → d = 36 km\nAt 40 km/h time = 54 min\nCorrect time = 54 − 10 = 44 min",
    "exam": "CGL - 24 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 911,
    "question": "A train travels 1/3 of the total distance at 40 km/hr, 1/4 of the total distance at 45 km/hr, and the remaining distance at 60 km/hr. Find the average speed of the train.",
    "options": [
      "48 km/hr",
      "42 km/hr",
      "50 km/hr",
      "45 km/hr"
    ],
    "correct": 0,
    "answer": "48 km/hr",
    "solution": "Take distance 720 km: parts 240, 180, 300 km\nTimes = 6 + 4 + 5 = 15 hours\nAverage speed = 720 ÷ 15 = 48 km/h",
    "exam": "CGL - 24 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 912,
    "question": "A person travels to a city at 12 km/hr and returns at 9 km/hr. If the total time taken is 7 hours, find the distance between the two places.",
    "options": [
      "24 km",
      "36 km",
      "48 km",
      "54 km"
    ],
    "correct": 1,
    "answer": "36 km",
    "solution": "d/12 + d/9 = 7\n(3d + 4d)/36 = 7 → d = 36 km",
    "exam": "CGL - 24 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 913,
    "question": "Ravi starts from his home towards school at 8:20 a.m. on a bicycle. If he travels at 10 km/h, he reaches the school 8 minutes late, whereas if he travels at 16 km/h, he arrives 10 minutes early. Determine the starting time of the school.",
    "options": [
      "8:50 am",
      "9:00 am",
      "9:20 am",
      "10:05 am"
    ],
    "correct": 1,
    "answer": "9:00 am",
    "solution": "Time difference = 18 min = 0.3 h\nd/10 − d/16 = 0.3 → 3d/80 = 0.3 → d = 8 km\nAt 10 km/h he takes 48 min, arriving 9:08 a.m.\nThat is 8 min late, so school starts at 9:00 a.m.",
    "exam": "CGL - 24 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 914,
    "question": "Jayesh covers one-fourth of his journey at 20 km/h, another one-fourth at 10 km/h, and the rest at 70 km/h. What is his average speed?",
    "options": [
      "18.25 km/h",
      "22.4 km/h",
      "16.35 km/h",
      "15.55 km/h"
    ],
    "correct": 1,
    "answer": "22.4 km/h",
    "solution": "Let total distance = 280 km\nTimes: 70/20 = 3.5 h, 70/10 = 7 h, 140/70 = 2 h\nTotal time = 12.5 h\nAverage speed = 280 ÷ 12.5 = 22.4 km/h",
    "exam": "CGL - 24 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 915,
    "question": "Dhiraj goes to his school from his house at a speed of 3.8 km/hr and returns at 2.6 km/hr. If he takes 5 hours going and coming, the distance between his house and school is:",
    "options": [
      "6.79 km",
      "6.5 km",
      "7 km",
      "7.72 km"
    ],
    "correct": 3,
    "answer": "7.72 km",
    "solution": "Let distance = d\nd/3.8 + d/2.6 = 5 ⇒ d × 6.4/9.88 = 5\nd = 49.4 ÷ 6.4 ≈ 7.72 km",
    "exam": "CGL - 24 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 916,
    "question": "A train covers 216 km in 3 hours. What is its average speed in meters per second?",
    "options": [
      "29 m/s",
      "30 m/s",
      "20 m/s",
      "25 m/s"
    ],
    "correct": 2,
    "answer": "20 m/s",
    "solution": "Speed = 216 ÷ 3 = 72 km/h\n72 × 5/18 = 20 m/s",
    "exam": "CGL - 24 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 917,
    "question": "The time taken to cover 132 km by car is 1 hour. Find the time taken to cover 88 km by car.",
    "options": [
      "45 min",
      "38 min",
      "42 min",
      "40 min"
    ],
    "correct": 3,
    "answer": "40 min",
    "solution": "Speed = 132 km/h\nTime = 88/132 h = 2/3 h = 40 min",
    "exam": "CGL - 25 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 918,
    "question": "Suman and Sujata travel the same distance at speeds of 10 km/hr and 12 km/hr respectively. If Suman takes 36 minutes more than Sujata, the distance traveled by each is:",
    "options": [
      "42 km",
      "45 km",
      "40 km",
      "36 km"
    ],
    "correct": 3,
    "answer": "36 km",
    "solution": "36 min = 0.6 h\nd/10 − d/12 = 0.6\nd/60 = 0.6, so d = 36 km",
    "exam": "CGL - 25 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 919,
    "question": "A car traveling at a speed of 50 km/hour can complete a journey in 8 hours. How long will it take to travel the same distance at 40 km/hour?",
    "options": [
      "15 h",
      "9 h",
      "10 h",
      "12 h"
    ],
    "correct": 2,
    "answer": "10 h",
    "solution": "Distance = 50 × 8 = 400 km\nTime at 40 km/h = 400 ÷ 40 = 10 h",
    "exam": "CGL - 25 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 920,
    "question": "A person crosses a 700 m long street in 5 minutes. What is his speed in km per hour?",
    "options": [
      "8.3 km/h",
      "8.4 km/h",
      "8 km/h",
      "5.4 km/h"
    ],
    "correct": 1,
    "answer": "8.4 km/h",
    "solution": "Speed = 700 m ÷ 5 min = 140 m/min\n140 × 60 = 8400 m/h = 8.4 km/h",
    "exam": "CGL - 26 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 921,
    "question": "Suraj travels at a speed of 30 kmph. Find the distance covered by him in 72 seconds.",
    "options": [
      "650 m",
      "600 m",
      "450 m",
      "700 m"
    ],
    "correct": 1,
    "answer": "600 m",
    "solution": "30 km/h = 30 × 5/18 = 25/3 m/s\nDistance = 25/3 × 72 = 600 m",
    "exam": "CGL - 26 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 922,
    "question": "A car covers three equal distances at speeds of 30 km/h, 45 km/h, and 90 km/h, respectively. What is the average speed of the car for the entire journey?",
    "options": [
      "50 km/h",
      "48 km/h",
      "60 km/h",
      "45 km/h"
    ],
    "correct": 3,
    "answer": "45 km/h",
    "solution": "Take each distance as 90 km: times are 3 h, 2 h, 1 h.\nAverage speed = 270 ÷ 6 = 45 km/h",
    "exam": "CGL - 26 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 923,
    "question": "A boy goes to school at 3 km/hr and returns at a speed of 2 km/hr. If he takes 5 hours in all, find the distance from his village to school.",
    "options": [
      "4 km",
      "6 km",
      "8 km",
      "10 km"
    ],
    "correct": 1,
    "answer": "6 km",
    "solution": "Let distance = d\nd/3 + d/2 = 5 → 5d/6 = 5\nd = 6 km",
    "exam": "CGL - 27 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 924,
    "question": "A person travels a fixed distance at a certain usual speed. If he reduces his speed by 6 km/h, he reaches his destination 20 minutes late. If he reduces his speed by 2 km/h, he reaches 5 minutes late. Find his usual speed.",
    "options": [
      "12 km/h",
      "18 km/h",
      "24 km/h",
      "30 km/h"
    ],
    "correct": 1,
    "answer": "18 km/h",
    "solution": "d/(s−6) − d/s = 1/3 → d = s(s−6)/18\nd/(s−2) − d/s = 1/12 → d = s(s−2)/24\n(s−6)/18 = (s−2)/24 → 24s − 144 = 18s − 36\ns = 18 km/h",
    "exam": "CGL - 27 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 925,
    "question": "A commuter locomotive travels the initial one-third of its route at a uniform rate of 60 km/h, completing the remaining two-thirds at 90 km/h. Determine the average speed sustained over the entire trip.",
    "options": [
      "75 km/h",
      "72 km/h",
      "70 km/h",
      "540/7 km/h"
    ],
    "correct": 3,
    "answer": "540/7 km/h",
    "solution": "Take route = 3 units\nTime = 1/60 + 2/90 = 7/180\nAverage speed = 3 ÷ (7/180) = 540/7 km/h",
    "exam": "CGL - 27 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 926,
    "question": "A vehicle has a running speed of 88 km/h, but due to frequent halts, its average speed reduces to 66 km/h. Find the time it stops in one hour.",
    "options": [
      "8 minutes",
      "10 minutes",
      "12 minutes",
      "15 minutes"
    ],
    "correct": 3,
    "answer": "15 minutes",
    "solution": "Stoppage time per hour = (88 − 66)/88 h\n= 1/4 h = 15 minutes",
    "exam": "CGL - 27 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 927,
    "question": "Due to headwind, a drone took 2 hours to fly from City A to City B and 3 hours to return. If 72 km/h was the average speed for the entire journey, what was the distance (one way) between the two cities?",
    "options": [
      "160 km",
      "170 km",
      "180 km",
      "200 km"
    ],
    "correct": 2,
    "answer": "180 km",
    "solution": "Total distance = 72 × (2 + 3) = 360 km\nOne way = 360 ÷ 2 = 180 km",
    "exam": "CGL - 27 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 928,
    "question": "A man travels to his destination at 60% of his normal walking speed and arrives 1 hour 40 minutes later than usual. Find his normal time (in hours) taken to reach the destination.",
    "options": [
      "2.5 hours",
      "3.5 hours",
      "4.5 hours",
      "5.5 hours"
    ],
    "correct": 0,
    "answer": "2.5 hours",
    "solution": "Speed becomes 3/5 of normal, so time becomes 5/3 of normal time t\nExtra time = 5t/3 − t = 2t/3\n2t/3 = 5/3 hours → t = 2.5 hours",
    "exam": "CGL - 28 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 929,
    "question": "A student goes to coaching at 6 km/hr and returns at 4 km/hr. If the total journey takes 4 hours, find the distance between home and coaching center.",
    "options": [
      "6.5 km",
      "9.6 km",
      "10.50 km",
      "12.45 km"
    ],
    "correct": 1,
    "answer": "9.6 km",
    "solution": "d/6 + d/4 = 4\n5d/12 = 4\nd = 9.6 km",
    "exam": "CGL - 28 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 930,
    "question": "A train travels a certain distance at a uniform speed. If the speed of the train is increased by 10 km/h, it takes 2 hours less than the scheduled time. If the speed of the train is further increased by another 10 km/h, it takes a further 45 minutes less than the reduced time. Find the distance (in km) covered by the train.",
    "options": [
      "48.5 km",
      "52.8 km",
      "58.6 km",
      "60.5 km"
    ],
    "correct": 1,
    "answer": "52.8 km",
    "solution": "D/v − D/(v+10) = 2 → D = v(v+10)/5\nD/(v+10) − D/(v+20) = 3/4 → D = 0.075(v+10)(v+20)\nEquate: v/5 = 0.075(v + 20) → v = 12 km/h\nD = 12 × 22/5 = 52.8 km",
    "exam": "CGL - 28 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 931,
    "question": "If a train takes 20 seconds to cross a platform of 180 m and the train's length is 120 m, what is its speed?",
    "options": [
      "45 km/h",
      "50 km/h",
      "60 km/h",
      "54 km/h"
    ],
    "correct": 3,
    "answer": "54 km/h",
    "solution": "Distance = 120 + 180 = 300 m\nSpeed = 300/20 = 15 m/s\n15 × 18/5 = 54 km/h",
    "exam": "CGL - 5 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 932,
    "question": "A person travels a certain distance at a speed of 5 km/h and completes the journey in 6 hours. If the speed is increased to 10 km/h, how much time will be taken to cover the same distance?",
    "options": [
      "2 hours",
      "5 hours",
      "3 hours",
      "6 hours"
    ],
    "correct": 2,
    "answer": "3 hours",
    "solution": "Distance = 5 × 6 = 30 km\nTime at 10 km/h = 30 ÷ 10 = 3 hours",
    "exam": "CGL - 6 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 933,
    "question": "Ram and Shyam start moving simultaneously from points A and B toward each other at 9:00 a.m. After they cross paths, Ram takes 80 minutes to reach point B and Shyam takes 45 minutes to reach point A. At what specific time did they meet?",
    "options": [
      "9 : 30 am",
      "10 : 00 am",
      "10 : 30 am",
      "11 : 00 am"
    ],
    "correct": 1,
    "answer": "10 : 00 am",
    "solution": "Time to meet = √(80 × 45) = √3600 = 60 minutes\nThey meet at 9:00 + 1 hour = 10:00 am",
    "exam": "CGL - 6 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 934,
    "question": "A person covers half of his journey at 40 km/h and the remaining half at 60 km/h. Determine his average speed for the entire journey.",
    "options": [
      "54 km/h",
      "65 km/h",
      "48 km/h",
      "87 km/h"
    ],
    "correct": 2,
    "answer": "48 km/h",
    "solution": "For equal distances, average speed = 2xy/(x + y)\n= 2 × 40 × 60 / 100 = 48 km/h",
    "exam": "CGL - 7 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 935,
    "question": "Two trains leave the same station and travel in the same direction. If the faster train moves at 54 km/h and the distance between them becomes 42 km after 6 hours, what is the speed of the slower train?",
    "options": [
      "47 km/h",
      "48 km/h",
      "45 km/h",
      "50 km/h"
    ],
    "correct": 0,
    "answer": "47 km/h",
    "solution": "Relative speed = 42 ÷ 6 = 7 km/h\nSlower train = 54 − 7 = 47 km/h",
    "exam": "CGL - 8 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 936,
    "question": "A car takes 4 hours to reach Ahmedabad from Surat at a speed of 60 km/h. How much time will it take to return at a speed of 80 km/h?",
    "options": [
      "2 hours",
      "5 hours",
      "3 hours",
      "4 hours"
    ],
    "correct": 2,
    "answer": "3 hours",
    "solution": "Distance = 60 × 4 = 240 km\nReturn time = 240 ÷ 80 = 3 hours",
    "exam": "CGL - 8 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 937,
    "question": "A boatman can travel 22 km downstream and 15 km upstream in 3 hours 20 minutes. He can also travel 14 km downstream and 12 km upstream in 2 hours 24 minutes. What is the speed of the boat in still water? (Round off to two decimal places.)",
    "options": [
      "13.15 km/h",
      "11.15 km/h",
      "11.75 km/h",
      "13.50 km/h"
    ],
    "correct": 1,
    "answer": "11.15 km/h",
    "solution": "Let p = 1/downstream speed, q = 1/upstream speed\n22p + 15q = 10/3 and 14p + 12q = 12/5\nSolving: p = 2/27 → downstream = 13.5 km/h; q = 46/405 → upstream ≈ 8.804 km/h\nStill water = (13.5 + 8.804)/2 ≈ 11.15 km/h",
    "exam": "CGL - 9 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Hard"
  },
  {
    "id": 938,
    "question": "A person travels from Delhi to Jaipur (240 km) using two modes, bus and train. The average speed of the bus is 30 km/h and that of the train is 55 km/h. The whole journey takes 6 hours. Find the distance covered by train.",
    "options": [
      "125 km",
      "132 km",
      "138 km",
      "145 km"
    ],
    "correct": 1,
    "answer": "132 km",
    "solution": "Let the train distance be t km; bus distance = 240 − t\n(240 − t)/30 + t/55 = 6\n8 − t/30 + t/55 = 6 → t × 25/1650 = 2\nt = 132 km",
    "exam": "CGL - 9 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 939,
    "question": "A cyclist leaves a village at 6:00 AM at a speed of 12 km/h. A motorbike starts chasing him at 7:00 AM at a speed of 24 km/h. At what time will the motorbike catch the cyclist?",
    "options": [
      "7:30 AM",
      "8:00 AM",
      "8:30 AM",
      "9:00 AM"
    ],
    "correct": 1,
    "answer": "8:00 AM",
    "solution": "Lead by 7:00 AM = 12 km\nRelative speed = 24 − 12 = 12 km/h\nTime to catch = 12/12 = 1 hour → 8:00 AM",
    "exam": "CHSL - 13 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 940,
    "question": "A man walks up a moving-down escalator in 40 seconds and walks down the same escalator in 24 seconds. How long will he take to walk up the escalator when it is stationary?",
    "options": [
      "30 seconds",
      "24 seconds",
      "40 seconds",
      "20 seconds"
    ],
    "correct": 0,
    "answer": "30 seconds",
    "solution": "Let length = d, man's speed = m, escalator speed = e\nm − e = d/40 and m + e = d/24\nAdding: 2m = d(1/40 + 1/24) = d/15 → m = d/30\nTime on a stationary escalator = 30 seconds",
    "exam": "CHSL - 14 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 941,
    "question": "A man walks to a village at 6 km/h and returns at 3 km/h. If the total time taken is 2 hours, find the distance between his house and the village.",
    "options": [
      "3 km",
      "4 km",
      "5 km",
      "6 km"
    ],
    "correct": 1,
    "answer": "4 km",
    "solution": "d/6 + d/3 = 2\nd/2 = 2\nd = 4 km",
    "exam": "CHSL - 14 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 942,
    "question": "A person travels from City A to City B, a distance of 300 km. He travels the first 100 km at 50 km/h, the next 100 km at 40 km/h, and the remaining distance at x km/h. If the overall average speed is 50 km/h, find the value of x.",
    "options": [
      "60 km/h",
      "65 2/3 km/h",
      "66 2/3 km/h",
      "67 2/3 km/h"
    ],
    "correct": 2,
    "answer": "66 2/3 km/h",
    "solution": "Total time = 300/50 = 6 h.\nFirst two legs: 2 + 2.5 = 4.5 h, leaving 1.5 h.\nx = 100/1.5 = 200/3 = 66 2/3 km/h.",
    "exam": "CHSL - 17 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 943,
    "question": "A man travels a total distance of 600 km. He covers 60% of the distance by train at 75 km/h and the remaining distance by bus at 50 km/h. Find the approximate average speed of the whole journey.",
    "options": [
      "60 km/h",
      "62.5 km/h",
      "65 km/h",
      "58 km/h"
    ],
    "correct": 1,
    "answer": "62.5 km/h",
    "solution": "Train: 360 km ÷ 75 = 4.8 h.\nBus: 240 km ÷ 50 = 4.8 h.\nAverage = 600 ÷ 9.6 = 62.5 km/h.",
    "exam": "CHSL - 17 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 944,
    "question": "A train covers 900 km in 1.5 hours. By what percent should its speed be increased to cover the same distance in 1 hour?",
    "options": [
      "33.33%",
      "50%",
      "66.67%",
      "75%"
    ],
    "correct": 1,
    "answer": "50%",
    "solution": "Speed now = 900/1.5 = 600 km/h; needed = 900 km/h.\nIncrease = 300/600 × 100 = 50%.",
    "exam": "CHSL - 18 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 945,
    "question": "Two cyclists, M and N started cycling along a circular path in the same direction at the same time at 28 m/s and 14 m/s, respectively. If the length of the circular path is 2,800 metres, then find the time after the start at which they will meet each other for the first time.",
    "options": [
      "200 seconds",
      "250 seconds",
      "300 seconds",
      "350 seconds"
    ],
    "correct": 0,
    "answer": "200 seconds",
    "solution": "Same direction: relative speed = 28 − 14 = 14 m/s\nFirst meeting when M gains one lap\nTime = 2800/14 = 200 seconds",
    "exam": "CHSL - 19 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 946,
    "question": "A truck travels from City P to City Q. If it travels at 70 km/h, it reaches 2 hours early. If it travels at 50 km/h, it reaches 2 hours late. What is the distance between the two cities?",
    "options": [
      "700 km",
      "500 km",
      "560 km",
      "600 km"
    ],
    "correct": 0,
    "answer": "700 km",
    "solution": "Time difference = 4 hours\nd/50 − d/70 = 4 → d × 20/3500 = 4\nd = 700 km",
    "exam": "CHSL - 19 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 947,
    "question": "A train 120 m long crosses another train 180 m long moving in the opposite direction in 6 seconds. If the speed of the first train is 54 km/h, what is the speed of the second train?",
    "options": [
      "126 km/h",
      "124 km/h",
      "122 km/h",
      "120 km/h"
    ],
    "correct": 0,
    "answer": "126 km/h",
    "solution": "Relative speed = (120 + 180)/6 = 50 m/s = 180 km/h\nSecond train = 180 − 54 = 126 km/h",
    "exam": "CHSL Tier II - 10 Apr 2026 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 948,
    "question": "The speeds of A and B are in the ratio 4 : 7. A takes 30 minutes more than B to reach a destination. In what time does A reach the destination?",
    "options": [
      "72 min",
      "55 min",
      "65 min",
      "70 min"
    ],
    "correct": 3,
    "answer": "70 min",
    "solution": "For the same distance, time ratio A : B = 7 : 4.\nDifference = 3 parts = 30 min, so 1 part = 10 min.\nA's time = 7 × 10 = 70 min.",
    "exam": "CPO - 10 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 949,
    "question": "A man walking at 6 km/h reaches the market in 40 minutes. If he walks at 4 km/h, how long will he take to reach the market?",
    "options": [
      "50 minutes",
      "60 minutes",
      "80 minutes",
      "70 minutes"
    ],
    "correct": 1,
    "answer": "60 minutes",
    "solution": "Distance = 6 × 40/60 = 4 km\nTime at 4 km/h = 4/4 = 1 hour = 60 minutes",
    "exam": "CPO - 11 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 950,
    "question": "A train takes 45 seconds to pass a platform and 30 seconds to pass a man standing on the platform. If the train is 180 m long, what is the length of the platform?",
    "options": [
      "100 m",
      "90 m",
      "180 m",
      "150 m"
    ],
    "correct": 1,
    "answer": "90 m",
    "solution": "Speed = 180/30 = 6 m/s\nTrain + platform = 6 × 45 = 270 m\nPlatform = 270 − 180 = 90 m",
    "exam": "CPO - 12 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 951,
    "question": "A jeep covers a distance of 180 km at a certain speed. If the speed is increased by 15 km/h, it takes 1 hour less. Find the original speed.",
    "options": [
      "45 km/h",
      "50 km/h",
      "75 km/h",
      "60 km/h"
    ],
    "correct": 0,
    "answer": "45 km/h",
    "solution": "180/s − 180/(s + 15) = 1\nTry s = 45: 180/45 = 4 h and 180/60 = 3 h\nDifference = 1 h, so speed = 45 km/h",
    "exam": "CPO - 12 Dec 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 952,
    "question": "A man walks at a speed of √x km/hr. After 2 hours, he has covered the same number of kilometers as the value of x. What is the value of x?",
    "options": [
      "4",
      "9",
      "16",
      "25"
    ],
    "correct": 0,
    "answer": "4",
    "solution": "Distance = 2√x = x\n√x = 2\nx = 4",
    "exam": "CPO - 12 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 953,
    "question": "Amir goes to his college from his house at a speed of 4 km/hr and returns at a speed of 2 km/hr. If he takes 4 hours to go and come, find the distance between his house and school.",
    "options": [
      "4.33 km",
      "5.33 km",
      "6 km",
      "5.1 km"
    ],
    "correct": 1,
    "answer": "5.33 km",
    "solution": "Let distance = d.\nd/4 + d/2 = 4 → 3d/4 = 4\nd = 16/3 ≈ 5.33 km",
    "exam": "CPO - 9 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 954,
    "question": "P can complete a round of circular track in 1 minute and 30 seconds while Q can complete a round in 45 seconds. If they start moving from the same point and move in opposite directions, then they meet after _____ seconds.",
    "options": [
      "35",
      "40",
      "30",
      "25"
    ],
    "correct": 2,
    "answer": "30",
    "solution": "P = 1/90 round per s, Q = 1/45 round per s\nOpposite directions: 1/90 + 1/45 = 1/30 round per s\nThey meet after 30 seconds",
    "exam": "GD Con - 10 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 955,
    "question": "Manoj travels from City A to City B. If Manoj drives his car at 3/5 of his normal speed, then he reaches City B 10 minutes late. Find the time (in minutes) that Manoj would have taken to travel from City A to City B if he drove at his normal speed.",
    "options": [
      "17",
      "11",
      "24",
      "15"
    ],
    "correct": 3,
    "answer": "15",
    "solution": "At 3/5 speed, time becomes 5/3 of normal time T\n5T/3 − T = 2T/3 = 10\nT = 15 minutes",
    "exam": "GD Con - 10 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 956,
    "question": "A car covers a distance of 30 km and 250 metres in 25 minutes. The speed of the car in km per hour is _____.",
    "options": [
      "76.2",
      "67.2",
      "72.6",
      "62.7"
    ],
    "correct": 2,
    "answer": "72.6",
    "solution": "Distance = 30.25 km, time = 25/60 h\nSpeed = 30.25 × 60 ÷ 25 = 72.6 km/h",
    "exam": "GD Con - 10 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 957,
    "question": "The speed of a stream is 4 km/h. A boat can go 20 km downstream and 14 km upstream in 3 hours. What is the speed (in km/h) of the boat in still water?",
    "options": [
      "12",
      "9",
      "6",
      "5"
    ],
    "correct": 0,
    "answer": "12",
    "solution": "20/(b + 4) + 14/(b − 4) = 3\nTry b = 12: 20/16 + 14/8 = 1.25 + 1.75 = 3\nSpeed = 12 km/h",
    "exam": "GD Con - 10 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 958,
    "question": "Prakhar goes from his home to school at a speed of 24 km/hr and returns at the speed of 36 km/hr. Find the average speed for the whole journey.",
    "options": [
      "31.6 km/hr",
      "28.8 km/hr",
      "27.9 km/hr",
      "26.3 km/hr"
    ],
    "correct": 1,
    "answer": "28.8 km/hr",
    "solution": "Average speed = 2 × 24 × 36 ÷ (24 + 36)\n= 1728 ÷ 60 = 28.8 km/hr",
    "exam": "GD Con - 10 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 959,
    "question": "A man goes to Jaipur from Surat at a speed of 3 km/hr and returns to Surat at speed of 15 km/hr, through same route. What is his average speed (in km/hr) of the entire journey?",
    "options": [
      "5",
      "8",
      "6",
      "1"
    ],
    "correct": 0,
    "answer": "5",
    "solution": "Average speed = 2 × 3 × 15 ÷ (3 + 15)\n= 90 ÷ 18 = 5 km/hr",
    "exam": "GD Con - 10 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 960,
    "question": "A cyclist rides for 2 hours at 15 km/hr and then for 3 hours at 20 km/hr. What is the average speed (in km/hr) of the cyclist for the entire trip?",
    "options": [
      "18",
      "16",
      "20",
      "19"
    ],
    "correct": 0,
    "answer": "18",
    "solution": "Distance = 30 + 60 = 90 km\nTime = 5 h\nAverage speed = 90 ÷ 5 = 18 km/hr",
    "exam": "GD Con - 10 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 961,
    "question": "The speed of a stream is 6 km/h. A boat can go 56 km downstream and 39 km upstream in 7 hours. What is the speed (in km/h) of the boat in still water?",
    "options": [
      "22",
      "15",
      "7",
      "13"
    ],
    "correct": 1,
    "answer": "15",
    "solution": "56/(b + 6) + 39/(b − 6) = 7\nTry b = 15: 56/21 + 39/9 = 8/3 + 13/3 = 7\nSpeed = 15 km/h",
    "exam": "GD Con - 10 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 962,
    "question": "A man goes to Chennai from Hyderabad at a speed of 56 km/hr and returns to Hyderabad at speed of 72 km/hr, through same route. What is his average speed (in km/hr) of the entire journey?",
    "options": [
      "60",
      "62",
      "61",
      "63"
    ],
    "correct": 3,
    "answer": "63",
    "solution": "Equal distances, so average speed = 2ab ÷ (a + b).\n= 2 × 56 × 72 ÷ 128 = 8064 ÷ 128 = 63 km/hr.",
    "exam": "GD Con - 11 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 963,
    "question": "A person travels by a motorcycle to a place at an average speed of 60 km/h and returns at an average speed of 30 km/h. Find his average speed (in km/h) for the whole journey.",
    "options": [
      "40",
      "55",
      "45",
      "50"
    ],
    "correct": 0,
    "answer": "40",
    "solution": "Average speed = 2ab ÷ (a + b).\n= 2 × 60 × 30 ÷ 90 = 40 km/h.",
    "exam": "GD Con - 11 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 964,
    "question": "Two trains are moving in opposite directions at speeds of 110 km/h and 140 km/h. The length of one train is 140 m. The time taken by them to cross each other is 5 seconds. The length (in m) of the other train, correct to 2 decimal places, is:",
    "options": [
      "208.21",
      "209.67",
      "205.65",
      "207.22"
    ],
    "correct": 3,
    "answer": "207.22",
    "solution": "Relative speed = 250 km/h = 250 × 5/18 = 69.444 m/s.\nTotal length = 69.444 × 5 = 347.22 m.\nOther train = 347.22 − 140 = 207.22 m.",
    "exam": "GD Con - 11 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 965,
    "question": "A bus goes from city P to Q in 45 minutes, covering a distance of 60 km, and comes back to city P with a speed of 40 km/hr. The average speed of the bus in the journey is _____ km/hr (correct to two decimal places).",
    "options": [
      "56.67",
      "53.67",
      "56.33",
      "53.33"
    ],
    "correct": 3,
    "answer": "53.33",
    "solution": "Time back = 60 ÷ 40 = 1.5 h; time out = 0.75 h.\nTotal = 120 km in 2.25 h.\nAverage = 120 ÷ 2.25 = 53.33 km/hr.",
    "exam": "GD Con - 11 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 966,
    "question": "Three-fifth of a journey is covered at a speed of 84 km/hr, and the remaining distance is covered at the rate of 56 km/hr. The average speed for the whole journey (in km/hr) is:",
    "options": [
      "70",
      "55",
      "65",
      "60"
    ],
    "correct": 0,
    "answer": "70",
    "solution": "Take the journey as 5 km: 3 km at 84, 2 km at 56.\nTime = 3/84 + 2/56 = 1/28 + 1/28 = 1/14 h.\nAverage speed = 5 ÷ (1/14) = 70 km/hr.",
    "exam": "GD Con - 11 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 967,
    "question": "Zakir travels from City A to City B. If Zakir drives his car at 1/4 of his normal speed, then he reaches City B 45 minutes late. Find the time (in minutes) that Zakir would have taken to travel from City A to City B if he drove at his normal speed.",
    "options": [
      "12",
      "6",
      "15",
      "16"
    ],
    "correct": 2,
    "answer": "15",
    "solution": "At 1/4 speed, time becomes 4T.\nExtra time = 4T − T = 3T = 45 min.\nT = 15 minutes.",
    "exam": "GD Con - 11 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 968,
    "question": "On a circular path of 432 m, Soham and Rohan start running from the same point and in same direction at the speed of 12 m/sec and 9 m/sec, respectively. Find the time in which they will meet for the first time.",
    "options": [
      "98 seconds",
      "144 seconds",
      "156 seconds",
      "112 seconds"
    ],
    "correct": 1,
    "answer": "144 seconds",
    "solution": "Same direction, so relative speed = 12 − 9 = 3 m/s.\nThey meet when the faster gains one lap.\nTime = 432 ÷ 3 = 144 seconds.",
    "exam": "GD Con - 11 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 969,
    "question": "Two trains having lengths of 300 m and 200 m are running at speeds of 70 km/h and 120 km/h, respectively, in the same direction. The time taken (in minutes) by the faster train, coming from behind, to completely cross the other train is:",
    "options": [
      "3",
      "2",
      "3.9",
      "0.6"
    ],
    "correct": 3,
    "answer": "0.6",
    "solution": "Relative speed = 120 − 70 = 50 km/h = 125/9 m/s.\nDistance = 300 + 200 = 500 m.\nTime = 500 × 9/125 = 36 s = 0.6 min.",
    "exam": "GD Con - 11 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 970,
    "question": "Zakir travels from City A to City B. If Zakir drives his car at 2/3 of his normal speed, then he reaches City B 45 minutes late. Find the time (in minutes) that Zakir would have taken to travel from City A to City B if he drove at his normal speed.",
    "options": [
      "86",
      "83",
      "90",
      "85"
    ],
    "correct": 2,
    "answer": "90",
    "solution": "At 2/3 speed, time becomes 3/2 of normal time T.\nExtra time = 3T/2 − T = T/2 = 45 min\nT = 90 minutes",
    "exam": "GD Con - 12 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 971,
    "question": "A scooterist is travelling at the speed of 42 km/h. How much distance (in km) will they travel in 90 minutes?",
    "options": [
      "55",
      "63",
      "60",
      "49"
    ],
    "correct": 1,
    "answer": "63",
    "solution": "90 minutes = 1.5 hours\nDistance = 42 × 1.5 = 63 km",
    "exam": "GD Con - 12 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 972,
    "question": "Two trains of lengths 250 metres and 350 metres will cross each other in _____ seconds when moving in opposite directions with speeds 35 km per hour and 25 km per hour.",
    "options": [
      "30",
      "36",
      "34",
      "32"
    ],
    "correct": 1,
    "answer": "36",
    "solution": "Relative speed = 60 km/h = 50/3 m/s\nTotal length = 600 m\nTime = 600 ÷ (50/3) = 36 s",
    "exam": "GD Con - 12 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 973,
    "question": "Zakir travels from City A to City B. If Zakir drives his car at 3/8 of his normal speed, then he reaches City B 45 minutes late. Find the time (in minutes) that Zakir would have taken to travel from City A to City B if he drove at his normal speed.",
    "options": [
      "25",
      "18",
      "34",
      "27"
    ],
    "correct": 3,
    "answer": "27",
    "solution": "At 3/8 speed, time = 8T/3\nExtra = 8T/3 − T = 5T/3 = 45\nT = 27 minutes",
    "exam": "GD Con - 12 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 974,
    "question": "An aeroplane travels distances 1320 km, 1760 km and 2095 km at the rate of 528 km/h, 352 km/h and 419 km/h, respectively. Find the average speed (in km/h) of the aeroplane.",
    "options": [
      "398",
      "497",
      "452",
      "414"
    ],
    "correct": 3,
    "answer": "414",
    "solution": "Times = 1320/528 + 1760/352 + 2095/419 = 2.5 + 5 + 5 = 12.5 h\nTotal distance = 5175 km\nAverage speed = 5175 ÷ 12.5 = 414 km/h",
    "exam": "GD Con - 12 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 975,
    "question": "Ayush starts his journey from Chandigarh to Ludhiana with his car at a speed of 77 km/hr and returns at a speed of 63 km/hr. If the distance between Chandigarh and Ludhiana is 97 km, then what is the average speed (in km/hr) of Ayush during his whole journey?",
    "options": [
      "69",
      "68.2",
      "68",
      "69.3"
    ],
    "correct": 3,
    "answer": "69.3",
    "solution": "Equal distances: average = 2xy/(x + y)\n= 2 × 77 × 63 ÷ 140 = 69.3 km/h",
    "exam": "GD Con - 12 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 976,
    "question": "Two trains are moving in opposite directions at speeds of 80 km/h and 70 km/h. The length of one train is 180 m. The time taken by them to cross each other is 19 seconds. The length (in m) of the other train, correct to 2 decimal places, is:",
    "options": [
      "614.03",
      "611.66",
      "610.21",
      "613.04"
    ],
    "correct": 1,
    "answer": "611.66",
    "solution": "Relative speed = 150 km/h = 125/3 m/s\nTotal length = 125/3 × 19 = 791.67 m (approx.)\nOther train = 791.67 − 180 ≈ 611.66 m (nearest option)",
    "exam": "GD Con - 12 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 977,
    "question": "The speed of a train is 65 km per hour. In 35 minutes and 15 seconds, the train will cover _____ km and ____ metres.",
    "options": [
      "36; 187.5",
      "38; 187.5",
      "36; 178.5",
      "38; 178.5"
    ],
    "correct": 1,
    "answer": "38; 187.5",
    "solution": "35 min 15 s = 35.25 min = 35.25/60 h\nDistance = 65 × 35.25 ÷ 60 = 38.1875 km\n= 38 km and 187.5 m",
    "exam": "GD Con - 13 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 978,
    "question": "Two trains are moving in opposite directions at speeds of 50 km/h and 80 km/h. The length of one train is 480 m. The time taken by them to cross each other is 28 seconds. The length (in m) of the other train, correct to 2 decimal places, is:",
    "options": [
      "533.51",
      "530.12",
      "529.39",
      "531.11"
    ],
    "correct": 3,
    "answer": "531.11",
    "solution": "Relative speed = 130 km/h = 130 × 5/18 = 36.11 m/s\nTotal length = 36.111 × 28 = 1011.11 m\nOther train = 1011.11 − 480 = 531.11 m",
    "exam": "GD Con - 13 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 979,
    "question": "A train 240 m long is running at a speed of 88 km/h. In what time will it pass a man who is running at a speed of 16 km/h in the same direction?",
    "options": [
      "27 seconds",
      "12 seconds",
      "23 seconds",
      "9 seconds"
    ],
    "correct": 1,
    "answer": "12 seconds",
    "solution": "Relative speed = 88 − 16 = 72 km/h = 20 m/s\nTime = 240 ÷ 20 = 12 seconds",
    "exam": "GD Con - 13 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 980,
    "question": "The speed of a stream is 9 km/h. A boat can go 28 km downstream and 20 km upstream in 8 hours. What is the speed (in km/h) of the boat in still water?",
    "options": [
      "14",
      "9",
      "12",
      "6"
    ],
    "correct": 2,
    "answer": "12",
    "solution": "28/(b + 9) + 20/(b − 9) = 8\nTry b = 12: 28/21 + 20/3 = 4/3 + 20/3 = 8 ✓\nSpeed in still water = 12 km/h",
    "exam": "GD Con - 13 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 981,
    "question": "Two trains having lengths of 410 m and 390 m are running at speeds of 80 km/h and 100 km/h, respectively, in the same direction. The time taken (in minutes) by the faster train, coming from behind, to completely cross the other train is:",
    "options": [
      "2.6",
      "1.2",
      "2.4",
      "3.4"
    ],
    "correct": 2,
    "answer": "2.4",
    "solution": "Relative speed = 100 − 80 = 20 km/h = 20000/60 m per min\nTotal length = 410 + 390 = 800 m\nTime = 800 × 60 ÷ 20000 = 2.4 minutes",
    "exam": "GD Con - 13 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 982,
    "question": "A man goes to Chennai from Hyderabad at a speed of 24km/hr and returns to Hyderabad at speed of 40km/hr, through same route. What is his average speed (in km/hr) of the entire journey?",
    "options": [
      "27",
      "35",
      "31",
      "30"
    ],
    "correct": 3,
    "answer": "30",
    "solution": "Average speed for equal distances = 2xy/(x + y)\n= 2 × 24 × 40 ÷ 64 = 30 km/h",
    "exam": "GD Con - 13 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 983,
    "question": "What time (in seconds) is required for a 238 m long train to cross a 702 m long tunnel, if the train travels at a speed of 36 km/h?",
    "options": [
      "94",
      "90",
      "100",
      "104"
    ],
    "correct": 0,
    "answer": "94",
    "solution": "Distance = 238 + 702 = 940 m\nSpeed = 36 × 5/18 = 10 m/s\nTime = 940 ÷ 10 = 94 s",
    "exam": "GD Con - 17 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 984,
    "question": "There are three persons M, N and P. They are running in the same direction around a circular track of length 150 m. Their speeds are 20 m/sec, 15 m/sec and 12 m/sec, respectively. If they start at same time and same point, then after what time do they meet for the first time?",
    "options": [
      "15 sec",
      "16 sec",
      "150 sec",
      "240 sec"
    ],
    "correct": 2,
    "answer": "150 sec",
    "solution": "M and N meet every 150 ÷ (20 − 15) = 30 s\nN and P meet every 150 ÷ (15 − 12) = 50 s\nAll three meet first at LCM(30, 50) = 150 s",
    "exam": "GD Con - 17 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 985,
    "question": "A train 268 m long is moving at a speed of 58 km/h. How much time will it take to cross a man coming from the opposite direction at a speed of 14 km/h?",
    "options": [
      "12.8 seconds",
      "17.2 seconds",
      "15.5 seconds",
      "13.4 seconds"
    ],
    "correct": 3,
    "answer": "13.4 seconds",
    "solution": "Relative speed = 58 + 14 = 72 km/h = 20 m/s\nTime = 268 ÷ 20 = 13.4 s",
    "exam": "GD Con - 17 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 986,
    "question": "Bhanu travels from City A to City B. If Bhanu drives his car at 3/7 of his normal speed, then he reaches City B 28 minutes late. Find the time (in minutes) that Bhanu would have taken to travel from City A to City B if he drove at his normal speed.",
    "options": [
      "18",
      "11",
      "21",
      "19"
    ],
    "correct": 2,
    "answer": "21",
    "solution": "At 3/7 speed, time becomes 7/3 of normal\nExtra time = 4/3 × T = 28\nT = 21 minutes",
    "exam": "GD Con - 17 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 987,
    "question": "A car runs for one hour with a speed 60 km per hour, for 2 hours with a speed 70 km per hour and for 5 hours with a speed 50 km per hour. What is the average speed of the car in km per hour?",
    "options": [
      "56.25",
      "53.33",
      "55.62",
      "52.65"
    ],
    "correct": 0,
    "answer": "56.25",
    "solution": "Total distance = 60 + 140 + 250 = 450 km\nTotal time = 1 + 2 + 5 = 8 h\nAverage speed = 450 ÷ 8 = 56.25 km/h",
    "exam": "GD Con - 17 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 988,
    "question": "Two cyclists, M and N, start from the same point on a 1500 m circular track, cycling in opposite directions. M cycles at 18 km/hr and N at 22 km/hr. How long (in seconds) will it take for them to meet?",
    "options": [
      "132",
      "127",
      "130",
      "135"
    ],
    "correct": 3,
    "answer": "135",
    "solution": "Relative speed = 18 + 22 = 40 km/h = 100/9 m/s\nTime = 1500 × 9/100 = 135 s",
    "exam": "GD Con - 17 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 989,
    "question": "Two trains having lengths of 450 m and 350 m are running at speeds of 80 km/h and 110 km/h, respectively, in the same direction. The time taken (in minutes) by the faster train, coming from behind, to completely cross the other train is:",
    "options": [
      "2.4",
      "3.4",
      "1.6",
      "3"
    ],
    "correct": 2,
    "answer": "1.6",
    "solution": "Relative speed = 110 − 80 = 30 km/h = 0.5 km/min\nDistance = 450 + 350 = 800 m = 0.8 km\nTime = 0.8 ÷ 0.5 = 1.6 min",
    "exam": "GD Con - 17 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 990,
    "question": "Two trains having lengths of 240 m and 410 m are running at speeds of 80 km/h and 110 km/h, respectively, in the same direction. The time taken (in minutes) by the faster train, coming from behind, to completely cross the other train is:",
    "options": [
      "4",
      "1.5",
      "2",
      "1.3"
    ],
    "correct": 3,
    "answer": "1.3",
    "solution": "Relative speed = 110 − 80 = 30 km/h = 25/3 m/s\nDistance = 240 + 410 = 650 m\nTime = 650 ÷ (25/3) = 78 s = 1.3 min",
    "exam": "GD Con - 18 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 991,
    "question": "What time (in seconds) is required for a 398 m long train to cross a 802 m long tunnel, if the train travels at a speed of 45 km/h?",
    "options": [
      "103",
      "94",
      "93",
      "96"
    ],
    "correct": 3,
    "answer": "96",
    "solution": "Distance = 398 + 802 = 1200 m\nSpeed = 45 × 5/18 = 12.5 m/s\nTime = 1200 ÷ 12.5 = 96 s",
    "exam": "GD Con - 18 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 992,
    "question": "Two trains, 200 m and 250 m long, are moving in the same direction at speeds of 80 km/hr and 60 km/hr, respectively. How long (in seconds) will it take for the faster train to completely pass the slower one?",
    "options": [
      "81",
      "77",
      "79",
      "75"
    ],
    "correct": 0,
    "answer": "81",
    "solution": "Relative speed = 20 km/h = 50/9 m/s\nDistance = 450 m\nTime = 450 × 9/50 = 81 s",
    "exam": "GD Con - 18 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 993,
    "question": "Hari travels from City A to City B. If Hari drives his car at 1/8 of his normal speed, then he reaches City B 21 minutes late. Find the time (in minutes) that Hari would have taken to travel from City A to City B if he drove at his normal speed.",
    "options": [
      "1",
      "3",
      "7",
      "11"
    ],
    "correct": 1,
    "answer": "3",
    "solution": "At 1/8 speed, time becomes 8t\n8t − t = 21 → t = 3 minutes",
    "exam": "GD Con - 18 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 994,
    "question": "A car travels four consecutive distances of 2 km each at speeds of 10 km/hr, 20 km/hr, 30 km/hr, and 40 km/hr, respectively. What is the average speed of the car (in km/hr) over this total distance?",
    "options": [
      "21.2",
      "18.3",
      "19.2",
      "17.36"
    ],
    "correct": 2,
    "answer": "19.2",
    "solution": "Time = 2/10 + 2/20 + 2/30 + 2/40 = 25/60 h\nTotal distance = 8 km\nAverage speed = 8 ÷ (25/60) = 19.2 km/h",
    "exam": "GD Con - 18 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 995,
    "question": "The speeds of A and B are 50 km/h and 30 m/s respectively. What is the ratio of the distances covered by them in one hour?",
    "options": [
      "25 : 54",
      "27 : 61",
      "25 : 49",
      "27 : 49"
    ],
    "correct": 0,
    "answer": "25 : 54",
    "solution": "30 m/s = 30 × 18/5 = 108 km/h\nDistance ratio = speed ratio = 50 : 108 = 25 : 54",
    "exam": "GD Con - 18 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 996,
    "question": "A train crosses a pole in 12 seconds and a 550 m long platform in 22 seconds. What are the length of the train (in metres) and its speed (in m/s)?",
    "options": [
      "660, 55",
      "650, 50",
      "610, 45",
      "670, 45"
    ],
    "correct": 0,
    "answer": "660, 55",
    "solution": "Extra 10 s covers the 550 m platform, so speed = 55 m/s\nLength = 55 × 12 = 660 m",
    "exam": "GD Con - 18 May 2026 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 997,
    "question": "Lokesh travels from City A to City B. If Lokesh drives his car at 3/4 of his normal speed, then he reaches City B 24 minutes late. Find the time (in minutes) that Lokesh would have taken to travel from City A to City B if he drove at his normal speed.",
    "options": [
      "62",
      "65",
      "72",
      "70"
    ],
    "correct": 2,
    "answer": "72",
    "solution": "At 3/4 speed, time becomes 4/3 of normal\nExtra time = T/3 = 24\nT = 72 minutes",
    "exam": "GD Con - 19 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 998,
    "question": "A man goes to Ahmedabad from Kolkata at a speed of 4 km/hr and returns to Kolkata at speed of 12 km/hr, through same route. What is his average speed (in km/hr) of the entire journey?",
    "options": [
      "10",
      "6",
      "9",
      "7"
    ],
    "correct": 1,
    "answer": "6",
    "solution": "Average speed for equal distances = 2xy/(x + y)\n= 2 × 4 × 12 ÷ 16 = 6 km/h",
    "exam": "GD Con - 19 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 999,
    "question": "A motor car goes to a place at a speed of 23 km/h and returns at a speed of 33 km/h. The average speed (in km/h) of the motor car in the entire journey is:",
    "options": [
      "27 3/28",
      "29 3/31",
      "28 2/13",
      "30 1/12"
    ],
    "correct": 0,
    "answer": "27 3/28",
    "solution": "Average speed = 2xy/(x + y)\n= 2 × 23 × 33 ÷ 56 = 1518/56 = 27 3/28 km/h",
    "exam": "GD Con - 19 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1000,
    "question": "Three-eighth of a journey is covered at a speed of 60 km/hr, and the remaining distance is covered at the rate of 40 km/hr. The average speed for the whole journey (in km/hr, rounded off to the nearest integer) is:",
    "options": [
      "38",
      "46",
      "33",
      "50"
    ],
    "correct": 1,
    "answer": "46",
    "solution": "Take distance = 960 km: 360 km at 60 = 6 h, 600 km at 40 = 15 h\nAverage = 960 ÷ 21 ≈ 45.7 ≈ 46 km/h",
    "exam": "GD Con - 19 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1001,
    "question": "Kamal travels from City A to City B. If Kamal drives his car at 1/4 of his normal speed, then he reaches City B 54 minutes late. Find the time (in minutes) that Kamal would have taken to travel from City A to City B if he drove at his normal speed.",
    "options": [
      "13",
      "23",
      "10",
      "18"
    ],
    "correct": 3,
    "answer": "18",
    "solution": "At 1/4 speed, time becomes 4 times normal\nExtra time = 3T = 54\nT = 18 minutes",
    "exam": "GD Con - 19 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1002,
    "question": "Two trains having lengths of 370 m and 330 m are running at speeds of 90 km/h and 150 km/h, respectively, in the same direction. The time taken (in minutes) by the faster train, coming from behind, to completely cross the other train is:",
    "options": [
      "2",
      "1.2",
      "2.5",
      "0.7"
    ],
    "correct": 3,
    "answer": "0.7",
    "solution": "Relative speed = 150 − 90 = 60 km/h = 50/3 m/s\nDistance = 370 + 330 = 700 m\nTime = 700 ÷ (50/3) = 42 s = 0.7 min",
    "exam": "GD Con - 19 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1003,
    "question": "A man goes to Jaipur from Surat at a speed of 20 km/hr and returns to Surat at speed of 30 km/hr, through same route. What is his average speed (in km/hr) of the entire journey?",
    "options": [
      "26",
      "24",
      "30",
      "19"
    ],
    "correct": 1,
    "answer": "24",
    "solution": "For equal distances, average speed = 2ab/(a + b)\n= 2 × 20 × 30 / 50 = 24 km/h",
    "exam": "GD Con - 19 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1004,
    "question": "B covers a distance of 42 km in 7 hours. C covers a distance of 108 km in 9 hours. What is the ratio of the speed of B to the speed of C?",
    "options": [
      "2 : 1",
      "1 : 2",
      "2 : 3",
      "3 : 2"
    ],
    "correct": 1,
    "answer": "1 : 2",
    "solution": "Speed of B = 42/7 = 6 km/h\nSpeed of C = 108/9 = 12 km/h\nRatio = 6 : 12 = 1 : 2",
    "exam": "GD Con - 19 May 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1005,
    "question": "S travels at 90 percent of his usual speed and reaches his home 10 minutes late. What is the usual time (in minutes) taken by him to reach home?",
    "options": [
      "85",
      "100",
      "90",
      "80"
    ],
    "correct": 2,
    "answer": "90",
    "solution": "At 9/10 of the speed, time becomes 10/9 of usual time T.\n10T/9 − T = T/9 = 10\nT = 90 minutes",
    "exam": "GD Con - 19 May 2026 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1006,
    "question": "A train covers a certain distance in 4 hours. If its speed is reduced by 20 km/h, it will take 5 hours to cover the same distance. Find the original speed of the train.",
    "options": [
      "70 km/h",
      "100 km/h",
      "170 km/h",
      "80 km/h"
    ],
    "correct": 1,
    "answer": "100 km/h",
    "solution": "4v = 5(v − 20)\n4v = 5v − 100\nv = 100 km/h",
    "exam": "GD Con - 19 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1007,
    "question": "A bus covers a distance of 30 km in 45 minutes and further it covers double the distance covered earlier in 60 minutes. The average speed of the bus is ______ km/hr (rounded off to two decimal places).",
    "options": [
      "51.43",
      "55.41",
      "54.31",
      "53.14"
    ],
    "correct": 0,
    "answer": "51.43",
    "solution": "Total distance = 30 + 60 = 90 km\nTotal time = 45 + 60 = 105 min = 1.75 h\nAverage speed = 90 ÷ 1.75 = 51.43 km/h",
    "exam": "GD Con - 20 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1008,
    "question": "Ravi travels from City A to City B. If Ravi drives his car at 2/3 of his normal speed, then he reaches City B 47 minutes late. Find the time (in minutes) that Ravi would have taken to travel from City A to City B if he drove at his normal speed.",
    "options": [
      "100",
      "94",
      "84",
      "102"
    ],
    "correct": 1,
    "answer": "94",
    "solution": "At 2/3 speed, time becomes 3/2 of normal time T\nExtra time = 3T/2 − T = T/2 = 47\nT = 94 minutes",
    "exam": "GD Con - 20 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1009,
    "question": "Two trains are moving in opposite directions at speeds of 60 km/h and 70 km/h. The length of one train is 170 m. The time taken by them to cross each other is 26 seconds. The length (in m) of the other train, correct to 2 decimal places, is:",
    "options": [
      "768.88",
      "770.75",
      "771.56",
      "769.34"
    ],
    "correct": 0,
    "answer": "768.88",
    "solution": "Relative speed = 130 km/h = 130 × 5/18 m/s\nDistance in 26 s = 130 × 5/18 × 26 ≈ 938.88 m\nOther train = 938.88 − 170 = 768.88 m",
    "exam": "GD Con - 20 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1010,
    "question": "A man travels at 50 km/hr for 2 hours, the next at 40 km/hr for 2.5 hours and the next at 60 km/hr for 3 hours. What is his average speed (in km/hr, rounded off to two decimal places) for the whole journey?",
    "options": [
      "50.67",
      "48.33",
      "46.67",
      "53.33"
    ],
    "correct": 0,
    "answer": "50.67",
    "solution": "Distance = 100 + 100 + 180 = 380 km\nTime = 2 + 2.5 + 3 = 7.5 h\nAverage speed = 380 ÷ 7.5 = 50.67 km/h",
    "exam": "GD Con - 20 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1011,
    "question": "A train travels the first 200 km of a journey at a speed of 100 km/h and the remaining 150 km at a speed of 75 km/h. What is the average speed (in km/h) of the train for the entire journey?",
    "options": [
      "92.5",
      "87.5",
      "85",
      "90"
    ],
    "correct": 1,
    "answer": "87.5",
    "solution": "Time = 200/100 + 150/75 = 2 + 2 = 4 h\nAverage speed = 350 ÷ 4 = 87.5 km/h",
    "exam": "GD Con - 20 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1012,
    "question": "Suman covers a certain distance by car, driving at 22 km/hr, and he returns to the starting point, riding on a scooter at a speed of 17 km/hr. Find the average speed for the whole journey.",
    "options": [
      "19 7/39 km/hr",
      "20 7/39 km/hr",
      "17 7/39 km/hr",
      "18 7/39 km/hr"
    ],
    "correct": 0,
    "answer": "19 7/39 km/hr",
    "solution": "For equal distances, average speed = 2ab/(a + b)\n= 2 × 22 × 17 ÷ 39 = 748/39\n= 19 7/39 km/h",
    "exam": "GD Con - 20 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1013,
    "question": "Hari travels from City A to City B. If Hari drives his car at 2/3 of his normal speed, then he reaches City B 30 minutes late. Find the time (in minutes) that Hari would have taken to travel from City A to City B if he drove at his normal speed.",
    "options": [
      "59",
      "61",
      "60",
      "62"
    ],
    "correct": 2,
    "answer": "60",
    "solution": "At 2/3 speed, time = 3/2 of normal time T\nExtra time = T/2 = 30\nT = 60 minutes",
    "exam": "GD Con - 20 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1014,
    "question": "In a circular race of 500 m, A and B start from the same point and at the same time at speeds of 36 km/hr and 45 km/hr in the same direction. After how long will they meet again for the first time on the track?",
    "options": [
      "320 sec",
      "240 sec",
      "200 sec",
      "250 sec"
    ],
    "correct": 2,
    "answer": "200 sec",
    "solution": "Relative speed = 45 − 36 = 9 km/h = 2.5 m/s\nB must gain one full lap of 500 m\nTime = 500 ÷ 2.5 = 200 s",
    "exam": "GD Con - 20 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1015,
    "question": "Tirupati travels 120 km at the speed of 48 km/hr and another 180 km at the speed 45 km/hr. What is Tirupati's average speed (in km/hr) during the entire journey? (correct up to two decimal places)",
    "options": [
      "46.15",
      "46.51",
      "45.51",
      "47.15"
    ],
    "correct": 0,
    "answer": "46.15",
    "solution": "Time = 120/48 + 180/45 = 2.5 + 4 = 6.5 hr\nTotal distance = 300 km\nAverage speed = 300 ÷ 6.5 = 46.15 km/hr",
    "exam": "GD Con - 21 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1016,
    "question": "Bhanu travels from City A to City B. If Bhanu drives his car at 1/4 of his normal speed, then he reaches City B 51 minutes late. Find the time (in minutes) that Bhanu would have taken to travel from City A to City B if he drove at his normal speed.",
    "options": [
      "12",
      "17",
      "20",
      "15"
    ],
    "correct": 1,
    "answer": "17",
    "solution": "At 1/4 speed, time becomes 4T\n4T − T = 51, so T = 17 minutes",
    "exam": "GD Con - 21 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1017,
    "question": "A person drives 60 km at a speed of 30 km/hr, then 30 km at 60 km/hr, and finally 45 km at 90 km/hr. What is the average speed (in km/hr) for the entire trip?",
    "options": [
      "50",
      "42.5",
      "45",
      "47.5"
    ],
    "correct": 2,
    "answer": "45",
    "solution": "Time = 60/30 + 30/60 + 45/90 = 2 + 0.5 + 0.5 = 3 hr\nDistance = 135 km\nAverage speed = 135 ÷ 3 = 45 km/hr",
    "exam": "GD Con - 21 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1018,
    "question": "Two trains having lengths of 110 m and 390 m are running at speeds of 120 km/h and 130 km/h, respectively, in the same direction. The time taken (in minutes) by the faster train, coming from behind, to completely cross the other train is:",
    "options": [
      "3",
      "2",
      "1.8",
      "5"
    ],
    "correct": 0,
    "answer": "3",
    "solution": "Relative speed = 10 km/h = 10000/60 m per minute\nDistance = 110 + 390 = 500 m\nTime = 500 × 60 ÷ 10000 = 3 minutes",
    "exam": "GD Con - 21 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1019,
    "question": "In a circular race of 1500 m, A and B start running simultaneously at a speed of 27 km/hr and 45 km/hr from the same point and the same time. After how much time will they meet at the starting point for the first time if they are running in the opposite direction?",
    "options": [
      "10 min",
      "45 min",
      "35 min",
      "50 min"
    ],
    "correct": 0,
    "answer": "10 min",
    "solution": "27 km/hr = 7.5 m/s, 45 km/hr = 12.5 m/s\nTime per lap: A = 1500 ÷ 7.5 = 200 s, B = 1500 ÷ 12.5 = 120 s\nThey are both at the start after LCM(200, 120) = 600 s = 10 min",
    "exam": "GD Con - 21 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1020,
    "question": "Two trains having lengths of 410 m and 440 m are running at speeds of 60 km/h and 70 km/h, respectively, in the same direction. The time taken (in minutes) by the faster train, coming from behind, to completely cross the other train is:",
    "options": [
      "3.4",
      "5",
      "5.1",
      "4"
    ],
    "correct": 2,
    "answer": "5.1",
    "solution": "Relative speed = 10 km/h = 10000/60 m per minute\nDistance = 410 + 440 = 850 m\nTime = 850 × 60 ÷ 10000 = 5.1 minutes",
    "exam": "GD Con - 21 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1021,
    "question": "Ravi decided to cover a distance of 24 km in 2 hours 24 minutes. Further he decided to cover the initial one-third of the total distance at 8 km/hr and the remaining at some different speed. What is the speed (in km/hr) of Ravi after one-third distance is covered?",
    "options": [
      "11 3/7",
      "12",
      "12 3/7",
      "11"
    ],
    "correct": 0,
    "answer": "11 3/7",
    "solution": "Total time = 2.4 hr\nFirst 8 km at 8 km/hr takes 1 hr\nRemaining 16 km in 1.4 hr\nSpeed = 16 ÷ 1.4 = 80/7 = 11 3/7 km/hr",
    "exam": "GD Con - 25 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 1022,
    "question": "Two trains having lengths of 210 m and 440 m are running at speeds of 60 km/h and 90 km/h, respectively, in the same direction. The time taken (in minutes) by the faster train, coming from behind, to completely cross the other train is:",
    "options": [
      "1.3",
      "2.2",
      "3",
      "1.9"
    ],
    "correct": 0,
    "answer": "1.3",
    "solution": "Relative speed = 30 km/h = 500 m per minute\nDistance = 210 + 440 = 650 m\nTime = 650 ÷ 500 = 1.3 minutes",
    "exam": "GD Con - 25 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1023,
    "question": "Two trains are moving in opposite directions at speeds of 140 km/h and 80 km/h. The length of one train is 340 m. The time taken by them to cross each other is 11 seconds. The length (in m) of the other train, correct to 2 decimal places, is:",
    "options": [
      "330.83",
      "331.39",
      "332.22",
      "330.66"
    ],
    "correct": 2,
    "answer": "332.22",
    "solution": "Relative speed = 220 km/h = 220 × 5/18 m/s\nDistance in 11 s = 220 × 5/18 × 11 ≈ 672.22 m\nOther train = 672.22 − 340 = 332.22 m",
    "exam": "GD Con - 25 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1024,
    "question": "A man plans to travel a total distance of 60 km in 6 hours, covering part of the journey on foot and the rest by bicycle. His walking speed is 6 km/hr, and his cycling speed is 12 km/hr. How much distance (in km) does he cover on foot?",
    "options": [
      "14",
      "16",
      "15",
      "12"
    ],
    "correct": 3,
    "answer": "12",
    "solution": "Let distance on foot = d\nd/6 + (60 − d)/12 = 6\n2d + 60 − d = 72\nd = 12 km",
    "exam": "GD Con - 25 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1025,
    "question": "A man goes to Mumbai from Pune at a speed of 78 km/hr and returns to Pune at speed of 91 km/hr, through same route. What is his average speed (in km/hr) of the entire journey?",
    "options": [
      "84",
      "89",
      "79",
      "82"
    ],
    "correct": 0,
    "answer": "84",
    "solution": "Average speed = 2ab/(a + b)\n= 2 × 78 × 91 ÷ 169\n= 14196 ÷ 169 = 84 km/h",
    "exam": "GD Con - 25 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1026,
    "question": "Manish travels from City A to City B. If Manish drives his car at 1/3 of his normal speed, then he reaches City B 36 minutes late. Find the time (in minutes) that Manish would have taken to travel from City A to City B if he drove at his normal speed.",
    "options": [
      "26",
      "15",
      "20",
      "18"
    ],
    "correct": 3,
    "answer": "18",
    "solution": "At 1/3 speed, time = 3T\nExtra time = 3T − T = 2T = 36\nT = 18 minutes",
    "exam": "GD Con - 25 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1027,
    "question": "The speeds of A and B are 40 km/h and 18 m/s respectively. What is the ratio of the distances covered by them in one hour respectively?",
    "options": [
      "48 : 83",
      "50 : 81",
      "61 : 92",
      "54 : 83"
    ],
    "correct": 1,
    "answer": "50 : 81",
    "solution": "18 m/s = 18 × 18/5 = 64.8 km/h\nIn equal time, distance ratio = speed ratio\n40 : 64.8 = 400 : 648 = 50 : 81",
    "exam": "GD Con - 26 May 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1028,
    "question": "A train crosses a standing pole in 8 seconds and a 490 m long platform in 15 seconds. What are the length (in m) and speed (in m/s) of the train?",
    "options": [
      "560, 70",
      "550, 70",
      "520, 60",
      "540, 80"
    ],
    "correct": 0,
    "answer": "560, 70",
    "solution": "Extra 7 seconds is spent covering the 490 m platform\nSpeed = 490 ÷ 7 = 70 m/s\nLength = 70 × 8 = 560 m",
    "exam": "GD Con - 26 May 2026 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1029,
    "question": "A man travelled for first 6 hours at the speed of 40 km/hr. He travelled for next 4 hours at the speed of 15 km/hr. What is his average speed (in km/hr) for the whole journey?",
    "options": [
      "18",
      "30",
      "35",
      "40"
    ],
    "correct": 1,
    "answer": "30",
    "solution": "Distance = 6 × 40 + 4 × 15 = 240 + 60 = 300 km\nTime = 6 + 4 = 10 hours\nAverage speed = 300 ÷ 10 = 30 km/hr",
    "exam": "GD Con - 28 Apr 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1030,
    "question": "A train crosses a standing pole in 20 seconds and a platform of length 400 metre in 40 seconds. What is the speed (in m/s) of train?",
    "options": [
      "15",
      "20",
      "25",
      "30"
    ],
    "correct": 1,
    "answer": "20",
    "solution": "The extra 20 seconds are spent covering the 400 m platform\nSpeed = 400 ÷ (40 − 20) = 20 m/s",
    "exam": "GD Con - 28 Apr 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1031,
    "question": "The length of a train is 210 metres. Speed of the train is 25 m/s. How much time (in seconds) will it take to cross a bridge of length 590 metres?",
    "options": [
      "30",
      "32",
      "35",
      "40"
    ],
    "correct": 1,
    "answer": "32",
    "solution": "Distance = 210 + 590 = 800 m\nTime = 800 ÷ 25 = 32 seconds",
    "exam": "GD Con - 28 Apr 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1032,
    "question": "A train having length 250 metres takes 12 seconds to cross a 350 metres long bridge. How much time (in seconds) will this train take to cross a 900 metres long bridge?",
    "options": [
      "12",
      "23",
      "18",
      "15"
    ],
    "correct": 1,
    "answer": "23",
    "solution": "Speed = (250 + 350) ÷ 12 = 50 m/s\nNew distance = 250 + 900 = 1150 m\nTime = 1150 ÷ 50 = 23 seconds",
    "exam": "GD Con - 28 Apr 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1033,
    "question": "Two trains are moving in the same direction at the speed of 25 km/hr and 75 km/hr. Their lengths are 120 metres and 130 metres respectively. What will be the time (in seconds) taken by faster train to cross the slower train?",
    "options": [
      "10",
      "18",
      "15",
      "20"
    ],
    "correct": 1,
    "answer": "18",
    "solution": "Relative speed = 75 − 25 = 50 km/hr = 125/9 m/s\nDistance = 120 + 130 = 250 m\nTime = 250 × 9/125 = 18 seconds",
    "exam": "GD Con - 28 Apr 2026 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1034,
    "question": "Upstream speed and downstream speed of a boat is 15 km/hr and 25 km/hr respectively. What is the difference (in km/hr) between the speed of boat in still water and the speed of stream?",
    "options": [
      "10",
      "15",
      "12",
      "16"
    ],
    "correct": 1,
    "answer": "15",
    "solution": "Boat speed = (25 + 15)/2 = 20 km/hr\nStream speed = (25 − 15)/2 = 5 km/hr\nDifference = 15 km/hr",
    "exam": "GD Con - 28 Apr 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1035,
    "question": "A train is moving at a speed of 75 m/s. What will be the speed of this train in km/hr?",
    "options": [
      "270",
      "200",
      "275",
      "250"
    ],
    "correct": 0,
    "answer": "270",
    "solution": "km/hr = m/s × 18/5\n75 × 18/5 = 270",
    "exam": "GD Con - 29 Apr 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1036,
    "question": "A 500 metres long train crosses a man walking in opposite direction in 5 seconds. Speed of train is 9 times of the speed of man. What is the speed (in km/hr) of train?",
    "options": [
      "360",
      "324",
      "384",
      "348"
    ],
    "correct": 1,
    "answer": "324",
    "solution": "Relative speed = 500/5 = 100 m/s\nLet man = x; train = 9x; 10x = 100 → x = 10 m/s\nTrain = 90 m/s = 90 × 18/5 = 324 km/hr",
    "exam": "GD Con - 29 Apr 2026 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1037,
    "question": "A boy runs at the speed of 54 km/hr. He crosses a bridge in 6 minutes. What is the length (in metres) of the bridge?",
    "options": [
      "5800",
      "5400",
      "5200",
      "5000"
    ],
    "correct": 1,
    "answer": "5400",
    "solution": "54 km/hr = 15 m/s\n6 minutes = 360 s\nLength = 15 × 360 = 5400 m",
    "exam": "GD Con - 29 Apr 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1038,
    "question": "Speed of a train is 90 km/hr. This train crosses a platform in 54 seconds. Length of the platform is double of the length of the train. What is the length (in metres) of the train?",
    "options": [
      "450",
      "410",
      "420",
      "440"
    ],
    "correct": 0,
    "answer": "450",
    "solution": "90 km/hr = 25 m/s\nDistance = 25 × 54 = 1350 m = train + platform = 3L\nL = 450 m",
    "exam": "GD Con - 29 Apr 2026 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1039,
    "question": "A car covers a distance of 12 km in 36 minutes. If its speed is decreased by 8 km/hr, then what will be the time (in minutes) taken by it to cover the same distance?",
    "options": [
      "65",
      "70",
      "60",
      "54"
    ],
    "correct": 2,
    "answer": "60",
    "solution": "Speed = 12 ÷ (36/60) = 20 km/hr\nNew speed = 12 km/hr\nTime = 12/12 = 1 hour = 60 minutes",
    "exam": "GD Con - 29 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1040,
    "question": "A man walking at the speed of 10 km/hr covers a certain distance in 6 hours and 30 minutes. If he covers the same distance by cycle in 5 hours, then what is the speed (in km/hr) of cycle?",
    "options": [
      "18",
      "12",
      "13",
      "15"
    ],
    "correct": 2,
    "answer": "13",
    "solution": "Distance = 10 × 6.5 = 65 km\nCycle speed = 65 ÷ 5 = 13 km/hr",
    "exam": "GD Con - 29 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1041,
    "question": "The downstream speed of a boat is 28 km/hr. Speed of stream is 6 km/hr. What will be the total time (in hours) taken by the boat to cover 280 km downstream and 80 km upstream?",
    "options": [
      "12",
      "18",
      "20",
      "15"
    ],
    "correct": 3,
    "answer": "15",
    "solution": "Boat speed = 28 − 6 = 22; upstream = 22 − 6 = 16 km/hr\nDownstream time = 280/28 = 10 h; upstream time = 80/16 = 5 h\nTotal = 15 hours",
    "exam": "GD Con - 29 May 2026 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1042,
    "question": "A train is moving at a speed of 50 m/s. What will be the speed of this train in km/hr?",
    "options": [
      "190",
      "180",
      "200",
      "150"
    ],
    "correct": 1,
    "answer": "180",
    "solution": "m/s to km/hr: multiply by 18/5\n50 × 18/5 = 180 km/hr",
    "exam": "GD Con - 30 Apr 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1043,
    "question": "A car travels three equal distances at the speed of 10 km/hr, 30 km/hr and 60 km/hr respectively. What is the average speed (in km/hr) for this journey?",
    "options": [
      "25",
      "15",
      "20",
      "32"
    ],
    "correct": 2,
    "answer": "20",
    "solution": "Average speed = 3 ÷ (1/10 + 1/30 + 1/60)\n1/10 + 1/30 + 1/60 = (6 + 2 + 1)/60 = 9/60\n3 × 60/9 = 20 km/hr",
    "exam": "GD Con - 30 Apr 2026 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1044,
    "question": "Two trains having lengths of 210 m and 140 m are running at speeds of 80 km/h and 150 km/h, respectively, in the same direction. The time taken (in minutes) by the faster train, coming from behind, to completely cross the other train is:",
    "options": [
      "2",
      "0.3",
      "0.5",
      "1"
    ],
    "correct": 1,
    "answer": "0.3",
    "solution": "Relative speed = 150 − 80 = 70 km/h\nDistance = 210 + 140 = 350 m = 0.35 km\nTime = 0.35/70 h = 0.005 h = 0.3 min",
    "exam": "GD Con - 4 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 1045,
    "question": "A man goes to Ahmedabad from Kolkata at a speed of 9 km/hr and returns to Kolkata at speed of 18 km/hr, through same route. What is his average speed (in km/hr) of the entire journey?",
    "options": [
      "8",
      "12",
      "17",
      "15"
    ],
    "correct": 1,
    "answer": "12",
    "solution": "Average speed = 2xy/(x + y)\n= 2 × 9 × 18/27 = 12 km/hr",
    "exam": "GD Con - 4 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1046,
    "question": "Rachin travels a distance at 60 km/hr for 2 hours and 80 km at 40 km/hr. Find the average speed of Rachin (in km/hr).",
    "options": [
      "55",
      "59",
      "47",
      "50"
    ],
    "correct": 3,
    "answer": "50",
    "solution": "First part: 120 km in 2 h; second: 80 km in 2 h\nAverage = 200/4 = 50 km/hr",
    "exam": "GD Con - 4 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1047,
    "question": "Two trains are moving in opposite directions at speeds of 60 km/h and 110 km/h. The length of one train is 360 m. The time taken by them to cross each other is 21 seconds. The length (in m) of the other train, correct to 2 decimal places, is:",
    "options": [
      "632.93",
      "631.66",
      "630.92",
      "630.08"
    ],
    "correct": 1,
    "answer": "631.66",
    "solution": "Relative speed = 170 km/h = 170 × 5/18 ≈ 47.22 m/s\nTotal length = 47.22 × 21 ≈ 991.67 m\nOther train ≈ 991.67 − 360 ≈ 631.66 m (nearest option)",
    "exam": "GD Con - 4 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1048,
    "question": "Two trains, each 180 m long, are moving towards each other on parallel tracks at speeds of 50 km/hr and 70 km/hr. In how many seconds will they completely cross each other?",
    "options": [
      "10.4",
      "10.8",
      "10.2",
      "10.6"
    ],
    "correct": 1,
    "answer": "10.8",
    "solution": "Relative speed = 120 km/hr = 100/3 m/s\nDistance = 360 m\nTime = 360 × 3/100 = 10.8 s",
    "exam": "GD Con - 4 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1049,
    "question": "A gun is fired at a distance of 1.35 km from Mukul. She hears the sound after three seconds. The speed (in m/s) at which sound travels is:",
    "options": [
      "500",
      "450",
      "675",
      "525"
    ],
    "correct": 1,
    "answer": "450",
    "solution": "1.35 km = 1350 m\nSpeed = 1350/3 = 450 m/s",
    "exam": "GD Con - 4 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1050,
    "question": "The speed of a stream is 9 km/h. A boat can go 56 km downstream and 28 km upstream in 7 hours. What is the speed (in km/h) of the boat in still water?",
    "options": [
      "16",
      "20",
      "9",
      "15"
    ],
    "correct": 3,
    "answer": "15",
    "solution": "56/(x + 9) + 28/(x − 9) = 7\nTry x = 15: 56/24 + 28/6 = 7/3 + 14/3 = 7 ✓\nSpeed in still water = 15 km/h",
    "exam": "GD Con - 4 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1051,
    "question": "A train moves at a speed of 15 m/s and crosses a bridge of length 500 metres in 65 seconds. What is the length (in metres) of the train?",
    "options": [
      "400",
      "475",
      "440",
      "410"
    ],
    "correct": 1,
    "answer": "475",
    "solution": "Distance = 15 × 65 = 975 m = train + bridge\nTrain = 975 − 500 = 475 m",
    "exam": "GD Con - 4 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1052,
    "question": "A boat can row 80 km upstream in 8 hours and the same distance downstream in 4 hours. What is the speed (in km/hr) of the boat in still water?",
    "options": [
      "12",
      "15",
      "18",
      "10"
    ],
    "correct": 1,
    "answer": "15",
    "solution": "Upstream = 80/8 = 10; downstream = 80/4 = 20\nStill water = (10 + 20)/2 = 15 km/hr",
    "exam": "GD Con - 4 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1053,
    "question": "Manoj travels from City A to City B. If Manoj drives his car at 1/5 of his normal speed, then he reaches City B 36 minutes late. Find the time (in minutes) that Manoj would have taken to travel from City A to City B if he drove at his normal speed.",
    "options": [
      "18",
      "14",
      "7",
      "9"
    ],
    "correct": 3,
    "answer": "9",
    "solution": "At 1/5 of the speed, time becomes 5 times the normal time t\nExtra time = 5t − t = 4t = 36\nt = 9 minutes",
    "exam": "GD Con - 5 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1054,
    "question": "A man goes to Ahmedabad from Kolkata at a speed of 78 km/hr and returns to Kolkata at speed of 91 km/hr, through same route. What is his average speed (in km/hr) of the entire journey?",
    "options": [
      "78",
      "81",
      "84",
      "85"
    ],
    "correct": 2,
    "answer": "84",
    "solution": "Average speed for equal distances = 2xy/(x + y)\n= 2 × 78 × 91 / 169 = 14196/169\n= 84 km/hr",
    "exam": "GD Con - 5 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1055,
    "question": "A and B are two stations 370 km apart. A train starts from station A at 9:00 A.M. and travels towards station B at a speed of 20 km/hr. Another train starts from station B at 10:00 A.M. and travels towards station A at a speed of 50 km per hr. At what time do they meet?",
    "options": [
      "3:00 P.M.",
      "2:30 P.M.",
      "2:00 P.M.",
      "1:00 P.M."
    ],
    "correct": 0,
    "answer": "3:00 P.M.",
    "solution": "By 10:00 A.M. the first train covers 20 km, leaving 350 km\nRelative speed = 20 + 50 = 70 km/hr\nTime = 350 ÷ 70 = 5 hours, so they meet at 3:00 P.M.",
    "exam": "GD Con - 5 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1056,
    "question": "Two trains having lengths of 170 m and 480 m are running at speeds of 70 km/h and 80 km/h, respectively, in the same direction. The time taken (in minutes) by the faster train, coming from behind, to completely cross the other train is:",
    "options": [
      "4",
      "4.2",
      "5",
      "3.9"
    ],
    "correct": 3,
    "answer": "3.9",
    "solution": "Distance = 170 + 480 = 650 m = 0.65 km\nRelative speed = 80 − 70 = 10 km/h\nTime = 0.65/10 h = 0.065 × 60 = 3.9 minutes",
    "exam": "GD Con - 5 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1057,
    "question": "A car covers four successive 8 km distances at speeds of 12 km/hr, 18 km/hr, 24 km/hr and 36 km/hr, respectively. Its average speed (in km/hr) over this distance is:",
    "options": [
      "19.2",
      "20",
      "18",
      "22.5"
    ],
    "correct": 0,
    "answer": "19.2",
    "solution": "Total time = 8/12 + 8/18 + 8/24 + 8/36 = 8 × (3 + 2 + 1.5 + 1)/36 = 5/3 hr\nTotal distance = 32 km\nAverage speed = 32 ÷ 5/3 = 19.2 km/hr",
    "exam": "GD Con - 5 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1058,
    "question": "The ratio of the walking speeds of A and B is 3 : 5. If B takes 18 minutes to cover a certain distance, how much time will A take to cover the same distance?",
    "options": [
      "25 min",
      "20 min",
      "33 min",
      "30 min"
    ],
    "correct": 3,
    "answer": "30 min",
    "solution": "For the same distance, time is inversely proportional to speed\nTime ratio A : B = 5 : 3\nA's time = 18 × 5/3 = 30 min",
    "exam": "GD Con - 5 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1059,
    "question": "Chetan travels from City A to City B. If Chetan drives his car at 3/4 of his normal speed, then he reaches City B 33 minutes late. Find the time (in minutes) that Chetan would have taken to travel from City A to City B if he drove at his normal speed.",
    "options": [
      "97",
      "100",
      "99",
      "93"
    ],
    "correct": 2,
    "answer": "99",
    "solution": "At 3/4 of the speed, time becomes 4/3 of the normal time t\nExtra time = 4t/3 − t = t/3 = 33\nt = 99 minutes",
    "exam": "GD Con - 5 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1060,
    "question": "The speed of a train is 20 km/hr. Length of the train is 450 metres. How much time (in minutes) will the train take to cross a man standing on the platform?",
    "options": [
      "27/19",
      "26/15",
      "27/20",
      "27/13"
    ],
    "correct": 2,
    "answer": "27/20",
    "solution": "20 km/hr = 20 × 5/18 = 50/9 m/s\nTime = 450 ÷ (50/9) = 81 seconds\n81 ÷ 60 = 27/20 minutes",
    "exam": "GD Con - 5 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1061,
    "question": "The speed of a train is 40 km/hr. Length of the train is 500 metres. How much time (in minutes) will the train take to cross a man standing on the platform?",
    "options": [
      "2/3",
      "3/4",
      "5/7",
      "3/8"
    ],
    "correct": 1,
    "answer": "3/4",
    "solution": "40 km/hr = 40 × 5/18 = 100/9 m/s\nTime = 500 ÷ (100/9) = 45 seconds\n45 ÷ 60 = 3/4 minute",
    "exam": "GD Con - 5 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1062,
    "question": "Zakir travels from City A to City B. If Zakir drives his car at 2/3 of his normal speed, then he reaches City B 10 minutes late. Find the time (in minutes) that Zakir would have taken to travel from City A to City B if he drove at his normal speed.",
    "options": [
      "20",
      "30",
      "26",
      "24"
    ],
    "correct": 0,
    "answer": "20",
    "solution": "At 2/3 of the speed, time becomes 3/2 of the normal time t\nExtra time = 3t/2 − t = t/2 = 10\nt = 20 minutes",
    "exam": "GD Con - 6 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1063,
    "question": "If a train runs at 40 km/hr, it reaches its destination late by 10 min, but if it runs by 45 km/hr, it is late by 4 min. The correct time for the train to complete the journey is:",
    "options": [
      "34 min",
      "45 min",
      "44 min",
      "24 min"
    ],
    "correct": 2,
    "answer": "44 min",
    "solution": "Difference in time = 10 − 4 = 6 min = 1/10 hr\nd/40 − d/45 = 1/10, so d/360 = 1/10 and d = 36 km\nTime at 40 km/hr = 36/40 hr = 54 min\nCorrect time = 54 − 10 = 44 min",
    "exam": "GD Con - 6 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 1064,
    "question": "A train running at 75 km/hr crosses another train running at 30 km/hr in the same direction in 108 seconds. If the length of the fast-moving train is 950 m, then what is the length (in m) of the slow-moving train?",
    "options": [
      "400",
      "450",
      "350",
      "300"
    ],
    "correct": 0,
    "answer": "400",
    "solution": "Relative speed (same direction) = 75 − 30 = 45 km/h = 12.5 m/s\nTotal length = 12.5 × 108 = 1350 m\nSlow train = 1350 − 950 = 400 m",
    "exam": "GD Con - 6 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1065,
    "question": "Two trains are moving in opposite directions at speeds of 50 km/h and 110 km/h. The length of one train is 500 m. The time taken by them to cross each other is 12 seconds. The length (in m) of the other train, correct to 2 decimal places, is:",
    "options": [
      "33.33",
      "34.58",
      "31.44",
      "32.68"
    ],
    "correct": 0,
    "answer": "33.33",
    "solution": "Relative speed = 160 km/h = 400/9 m/s\nTotal length = 400/9 × 12 = 533.33 m\nOther train = 533.33 − 500 = 33.33 m",
    "exam": "GD Con - 6 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1066,
    "question": "Find the average speed of Sanjay, who covers the first 150 km in 4 hours and the next 250 km in another 4 hours.",
    "options": [
      "74 km/hr",
      "45 km/hr",
      "50 km/hr",
      "100 km/hr"
    ],
    "correct": 2,
    "answer": "50 km/hr",
    "solution": "Total distance = 400 km, total time = 8 h\nAverage speed = 400 ÷ 8 = 50 km/hr",
    "exam": "GD Con - 6 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1067,
    "question": "Two trains are moving in opposite directions at speeds of 60 km/h and 50 km/h. The length of one train is 430 m. The time taken by them to cross each other is 44 seconds. The length (in m) of the other train, correct to 2 decimal places, is:",
    "options": [
      "916.15",
      "914.44",
      "913.17",
      "912.67"
    ],
    "correct": 1,
    "answer": "914.44",
    "solution": "Relative speed = 110 km/h = 275/9 m/s\nTotal length = 275/9 × 44 = 1344.44 m\nOther train = 1344.44 − 430 = 914.44 m",
    "exam": "GD Con - 6 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1068,
    "question": "A car is moving at a speed of 90 km/hr. What will be the speed of the car in m/s?",
    "options": [
      "25",
      "30",
      "20",
      "24"
    ],
    "correct": 0,
    "answer": "25",
    "solution": "Multiply by 5/18\n90 × 5/18 = 25 m/s",
    "exam": "GD Con - 6 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1069,
    "question": "G travels from P to Q. H travels from Q to P. They start travelling at the same time. Distance between P and Q is 390 km. They meet at point S after 3 hours. Speed of G is 80 km/hr. What is the speed (in km/hr) of H?",
    "options": [
      "60",
      "50",
      "40",
      "70"
    ],
    "correct": 1,
    "answer": "50",
    "solution": "Sum of speeds = 390 ÷ 3 = 130 km/hr\nSpeed of H = 130 − 80 = 50 km/hr",
    "exam": "GD Con - 6 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1070,
    "question": "Two trains having lengths of 150 m and 350 m are running at speeds of 60 km/h and 120 km/h, respectively, in the same direction. The time taken (in minutes) by the faster train, coming from behind, to completely cross the other train is:",
    "options": [
      "2",
      "1.2",
      "3.5",
      "0.5"
    ],
    "correct": 3,
    "answer": "0.5",
    "solution": "Relative speed = 120 − 60 = 60 km/h = 1 km per minute\nDistance = 150 + 350 = 500 m = 0.5 km\nTime = 0.5 minute",
    "exam": "GD Con - 7 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 1071,
    "question": "In a circular race of 800 m length, Ram and Mohan start at speeds of 25 m/sec and 40 m/sec, respectively, at the same time from the same point. After how much time will they meet for the first time at the starting point, when running in the same direction?",
    "options": [
      "136 seconds",
      "120 seconds",
      "152 seconds",
      "160 seconds"
    ],
    "correct": 3,
    "answer": "160 seconds",
    "solution": "Ram's lap time = 800 ÷ 25 = 32 s\nMohan's lap time = 800 ÷ 40 = 20 s\nFirst meeting at start = LCM(32, 20) = 160 s",
    "exam": "GD Con - 7 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 1072,
    "question": "The distance from Chandigarh to Amritsar is covered in 4.5 hours at a speed of 50 km/hr. By how much should the speed (in km/hr) be increased to save 30 minutes of travel time?",
    "options": [
      "6.75",
      "6",
      "6.5",
      "6.25"
    ],
    "correct": 3,
    "answer": "6.25",
    "solution": "Distance = 50 × 4.5 = 225 km\nNew time = 4 hours, new speed = 225 ÷ 4 = 56.25 km/hr\nIncrease = 6.25 km/hr",
    "exam": "GD Con - 7 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1073,
    "question": "Two trains having lengths of 340 m and 360 m are running at speeds of 80 km/h and 90 km/h, respectively, in the same direction. The time taken (in minutes) by the faster train, coming from behind, to completely cross the other train is:",
    "options": [
      "7",
      "4.2",
      "3.7",
      "6"
    ],
    "correct": 1,
    "answer": "4.2",
    "solution": "Relative speed = 10 km/h = 25/9 m/s\nDistance = 340 + 360 = 700 m\nTime = 700 ÷ (25/9) = 252 s = 4.2 minutes",
    "exam": "GD Con - 7 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1074,
    "question": "Two trains travelling in opposite directions cross each other in 25 seconds. If the length of both the trains is 250 m each and the speed of one of them is 45 km/hr, what would be the speed of the other train?",
    "options": [
      "24 km/hr",
      "15 km/hr",
      "27 km/hr",
      "17 km/hr"
    ],
    "correct": 2,
    "answer": "27 km/hr",
    "solution": "Relative speed = 500 ÷ 25 = 20 m/s = 72 km/hr\nOther train = 72 − 45 = 27 km/hr",
    "exam": "GD Con - 7 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1075,
    "question": "What time (in seconds) is required for a 496 m long train to cross a 664 m long tunnel, if the train travels at a speed of 18 km/h?",
    "options": [
      "232",
      "230",
      "236",
      "224"
    ],
    "correct": 0,
    "answer": "232",
    "solution": "18 km/h = 5 m/s\nDistance = 496 + 664 = 1160 m\nTime = 1160 ÷ 5 = 232 s",
    "exam": "GD Con - 7 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1076,
    "question": "Length of train A is 500 metres. Length of train B is 200 metres. Both the trains cross each other in 35 seconds. These trains are running in opposite direction. What is the total speed (in m/s) of A and B?",
    "options": [
      "15",
      "20",
      "25",
      "30"
    ],
    "correct": 1,
    "answer": "20",
    "solution": "Distance covered while crossing = 500 + 200 = 700 m\nRelative speed (sum of speeds) = 700 ÷ 35 = 20 m/s",
    "exam": "GD Con - 8 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1077,
    "question": "The speed of a train is 10 km/hr. Length of the train is 250 metres. How much time (in minutes) the train will take to cross a man standing on the platform?",
    "options": [
      "3/2",
      "5/3",
      "6/5",
      "7/5"
    ],
    "correct": 0,
    "answer": "3/2",
    "solution": "10 km/hr = 10 × 5/18 = 25/9 m/s\nTime = 250 ÷ (25/9) = 90 seconds\n90 seconds = 3/2 minutes",
    "exam": "GD Con - 8 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1078,
    "question": "A train is moving at a speed of 100 m/s. What will be the speed of this train in km/hr?",
    "options": [
      "360",
      "320",
      "300",
      "370"
    ],
    "correct": 0,
    "answer": "360",
    "solution": "m/s to km/hr: multiply by 18/5\n100 × 18/5 = 360 km/hr",
    "exam": "GD Con - 8 May 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1079,
    "question": "A 800 metres long train crosses a man walking in opposite direction in 8 seconds. Speed of train is 4 times of the speed of man. What is the speed (in km/hr) of train?",
    "options": [
      "280",
      "288",
      "320",
      "340"
    ],
    "correct": 1,
    "answer": "288",
    "solution": "Relative speed = 800 ÷ 8 = 100 m/s\nMan's speed m, train 4m: 5m = 100, so m = 20 m/s\nTrain = 80 m/s = 80 × 18/5 = 288 km/hr",
    "exam": "GD Con - 8 May 2026 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1080,
    "question": "Total length of train A and train B is 600 metres. These trains are running in opposite direction. Total speed of train A and train B is 40 m/s. In how much time (in seconds) these trains will cross each other?",
    "options": [
      "18",
      "12",
      "15",
      "20"
    ],
    "correct": 2,
    "answer": "15",
    "solution": "Time = total length ÷ relative speed\n= 600 ÷ 40 = 15 seconds",
    "exam": "GD Con - 8 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1081,
    "question": "A started from point P to reach point Q at the speed of 50 km/hr. At the same time, B started from point Q to reach point P at the speed of 30 km/hr. They met in between at point S. What is the ratio of distances covered by A and B to reach point S?",
    "options": [
      "5 : 3",
      "9 : 4",
      "7 : 2",
      "11 : 10"
    ],
    "correct": 0,
    "answer": "5 : 3",
    "solution": "Same time taken, so distance ∝ speed\nRatio = 50 : 30 = 5 : 3",
    "exam": "GD Con - 8 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1082,
    "question": "Speed of A and B is 14 km/hr and 38 km/hr respectively. What will be the ratio of time taken by them to complete the same distance?",
    "options": [
      "11 : 3",
      "19 : 7",
      "11 : 5",
      "17 : 7"
    ],
    "correct": 1,
    "answer": "19 : 7",
    "solution": "For equal distance, time is inversely proportional to speed\nRatio = 38 : 14 = 19 : 7",
    "exam": "GD Con - 9 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1083,
    "question": "G travels from P to Q. H travels from Q to P. They start travelling at the same time. Distance between P and Q is 500 km. They meet at point S after 5 hours. Speed of G is 60 km/hr. What is the speed (in km/hr) of H?",
    "options": [
      "30",
      "40",
      "50",
      "70"
    ],
    "correct": 1,
    "answer": "40",
    "solution": "Sum of speeds = 500 ÷ 5 = 100 km/hr\nH = 100 − 60 = 40 km/hr",
    "exam": "GD Con - 9 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1084,
    "question": "A delivery van travels 120 km at 40 km/h, 150 km at 50 km/h, and 80 km at 80 km/h. Find the average speed of the whole journey.",
    "options": [
      "45 km/h",
      "50 km/h",
      "55 km/h",
      "60 km/h"
    ],
    "correct": 1,
    "answer": "50 km/h",
    "solution": "Total distance = 120 + 150 + 80 = 350 km.\nTotal time = 3 + 3 + 1 = 7 h.\nAverage speed = 350 ÷ 7 = 50 km/h.",
    "exam": "MTS - 4 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1085,
    "question": "A 250 m train passes a signal post in 12.5 seconds. It passes another train of the same length coming from the opposite direction in 10 seconds. Speed of the second train is:",
    "options": [
      "90 km/h",
      "108 km/h",
      "126 km/h",
      "72 km/h"
    ],
    "correct": 1,
    "answer": "108 km/h",
    "solution": "Speed of first train = 250 ÷ 12.5 = 20 m/s.\nRelative speed = (250 + 250) ÷ 10 = 50 m/s.\nSecond train = 50 − 20 = 30 m/s = 30 × 18/5 = 108 km/h.",
    "exam": "MTS - 4 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1086,
    "question": "A 240 m long train crosses a platform in 45 seconds and a signal pole in 15 seconds. Find the length of the platform.",
    "options": [
      "420 m",
      "450 m",
      "480 m",
      "500 m"
    ],
    "correct": 2,
    "answer": "480 m",
    "solution": "Speed = 240 ÷ 15 = 16 m/s\nDistance to cross platform = 16 × 45 = 720 m\nPlatform = 720 − 240 = 480 m",
    "exam": "MTS - 5 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1087,
    "question": "A man walks from his home to a park at 5 km/h and returns along the same route at 7 km/h. If the total time taken for the entire trip is 2.4 hours, find the distance between his home and the park.",
    "options": [
      "5 km",
      "6 km",
      "7 km",
      "8 km"
    ],
    "correct": 2,
    "answer": "7 km",
    "solution": "Let distance = D km\nD/5 + D/7 = 2.4, so 12D/35 = 2.4\nD = 2.4 × 35 ÷ 12 = 7 km",
    "exam": "MTS - 5 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1088,
    "question": "Two cyclists start toward each other from towns P and Q, which are 210 km apart. Cyclist A leaves P at 7:00 a.m. with a speed of 25 km/h. Cyclist B leaves Q at 8:00 a.m. and they meet at 11:00 a.m. Find the speed of cyclist B (in km/h), rounded to two decimals.",
    "options": [
      "35.00 km/h",
      "36.67 km/h",
      "38.33 km/h",
      "40.00 km/h"
    ],
    "correct": 1,
    "answer": "36.67 km/h",
    "solution": "A travels 4 hours: 25 × 4 = 100 km\nB covers 210 − 100 = 110 km in 3 hours\nSpeed of B = 110 ÷ 3 ≈ 36.67 km/h",
    "exam": "MTS - 5 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1089,
    "question": "A motorcycle travels 80 km at x km/h, 100 km at y km/h, and 150 km at z km/h. If the average speed for the whole journey is 55 km/h, x = 40 km/h, and y = 50 km/h, find the value of z.",
    "options": [
      "60 km/h",
      "70 km/h",
      "75 km/h",
      "80 km/h"
    ],
    "correct": 2,
    "answer": "75 km/h",
    "solution": "Total distance = 330 km, so total time = 330 ÷ 55 = 6 h\nFirst two parts: 80/40 + 100/50 = 4 h\nThird part takes 2 h, so z = 150 ÷ 2 = 75 km/h",
    "exam": "MTS - 5 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1090,
    "question": "A person travels 50 km at 25 km/h, 120 km at 40 km/h, and 90 km at v km/h. If the overall average speed of the journey is 40 km/h, find v.",
    "options": [
      "45 km/h",
      "50 km/h",
      "55 km/h",
      "60 km/h"
    ],
    "correct": 3,
    "answer": "60 km/h",
    "solution": "Total distance = 260 km, total time = 260 ÷ 40 = 6.5 h\nFirst two parts: 2 + 3 = 5 h\nThird part: 1.5 h, so v = 90 ÷ 1.5 = 60 km/h",
    "exam": "MTS - 5 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1091,
    "question": "Two cars start from the same point at the same time, moving in the same direction. The first car travels at 50 km/h, and the second car at 75 km/h. After how much time will they be 50 km apart?",
    "options": [
      "1 hour 30 minutes",
      "2 hours",
      "2 hours 30 minutes",
      "3 hours"
    ],
    "correct": 1,
    "answer": "2 hours",
    "solution": "Relative speed = 75 − 50 = 25 km/h\nTime = 50 ÷ 25 = 2 hours",
    "exam": "MTS - 5 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1092,
    "question": "Two cyclists start at the same time from towns X and Y, which are 240 km apart, and travel towards each other. The cyclist from X rides at 30 km/h, and the cyclist from Y rides at 40 km/h. Find the time (in hours, rounded to two decimals) taken by the cyclist from Y to reach town X after meeting.",
    "options": [
      "2.15 hours",
      "2.57 hours",
      "3.12 hours",
      "3.45 hours"
    ],
    "correct": 1,
    "answer": "2.57 hours",
    "solution": "Time to meet = 240 ÷ 70 = 24/7 h\nX's cyclist covers 30 × 24/7 = 720/7 km before meeting\nY's cyclist must cover this: (720/7) ÷ 40 = 18/7 h\n≈ 2.57 hours",
    "exam": "MTS - 5 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1093,
    "question": "Two cyclists start from two towns, P and Q, which are 200 km apart, and move towards each other. The cyclist from P rides at 45 km/h, while the cyclist from Q rides at 55 km/h. However, the cyclist from P starts 40 minutes earlier. Find the time (in hours, rounded to two decimals) after P's start when they meet.",
    "options": [
      "2.15 h",
      "2.24 h",
      "2.37 h",
      "2.45 h"
    ],
    "correct": 2,
    "answer": "2.37 h",
    "solution": "In 40 min (2/3 h), P covers 45 × 2/3 = 30 km\nRemaining 170 km at 45 + 55 = 100 km/h takes 1.7 h\nTotal from P's start = 1.7 + 0.667 ≈ 2.37 h",
    "exam": "MTS - 5 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1094,
    "question": "The ratio of the speeds of two cars is 3:5. If the faster car travels 300 km in 4 hours, find the time taken by the slower car to cover 180 km.",
    "options": [
      "3 hours",
      "4 hours",
      "5 hours",
      "6 hours"
    ],
    "correct": 1,
    "answer": "4 hours",
    "solution": "Faster car speed = 300 ÷ 4 = 75 km/h\nSlower car speed = 75 × 3/5 = 45 km/h\nTime = 180 ÷ 45 = 4 hours",
    "exam": "MTS - 6 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1095,
    "question": "A bus travels at a speed of 60 km/hr and covers a particular distance in 3 hours 15 minutes. How much time (in hours) will another bus travelling at the speed of 45 km/hr take to cover the same distance?",
    "options": [
      "11/3",
      "13/3",
      "14/3",
      "15/3"
    ],
    "correct": 1,
    "answer": "13/3",
    "solution": "Distance = 60 × 13/4 = 195 km\nTime at 45 km/h = 195 ÷ 45 = 13/3 hours",
    "exam": "MTS - 6 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1096,
    "question": "Speeds of train A and B are 80 m/s and 55 m/s. Train A and B are running in the same direction. They cross each other in 36 seconds. What is the total length (in metres) of trains A and B?",
    "options": [
      "850",
      "900",
      "950",
      "1000"
    ],
    "correct": 1,
    "answer": "900",
    "solution": "Same direction: relative speed = 80 − 55 = 25 m/s\nTotal length = 25 × 36 = 900 m",
    "exam": "MTS - 6 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  }
];

export const easyMcqQuestions = [];

export const mcqQuestions = [];
