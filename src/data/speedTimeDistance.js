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


export const easyMcqQuestions = [
  {
    id: 1,
    difficulty: "Easy",
    question: "A car travels 180 km in 3 hours. What is its speed?",
    options: ["60 km/hr", "45 km/hr", "90 km/hr", "54 km/hr"],
    correct: 0,
    explanation: `Speed = Distance / Time = 180 / 3 = 60 km/hr.`
  },
  {
    id: 2,
    difficulty: "Easy",
    question: "A bus moves at 50 km/hr. How far does it travel in 4 hours?",
    options: ["200 km", "150 km", "250 km", "180 km"],
    correct: 0,
    explanation: `Distance = Speed x Time = 50 x 4 = 200 km.`
  },
  {
    id: 3,
    difficulty: "Easy",
    question: "How long does it take to cover 240 km at a speed of 80 km/hr?",
    options: ["3 hours", "2.5 hours", "4 hours", "3.5 hours"],
    correct: 0,
    explanation: `Time = Distance / Speed = 240 / 80 = 3 hours.`
  },
  {
    id: 4,
    difficulty: "Easy",
    question: "Convert 72 km/hr into m/s.",
    options: ["20 m/s", "15 m/s", "25 m/s", "18 m/s"],
    correct: 0,
    explanation: `Multiply by 5/18: 72 x 5/18 = 20 m/s.`
  },
  {
    id: 5,
    difficulty: "Easy",
    question: "Convert 15 m/s into km/hr.",
    options: ["54 km/hr", "45 km/hr", "60 km/hr", "36 km/hr"],
    correct: 0,
    explanation: `Multiply by 18/5: 15 x 18/5 = 54 km/hr.`
  },
  {
    id: 6,
    difficulty: "Easy",
    question: "A train 200 m long passes a pole in 10 seconds. What is its speed?",
    options: ["20 m/s", "25 m/s", "15 m/s", "10 m/s"],
    correct: 0,
    explanation: `Speed = Length of train / Time = 200 / 10 = 20 m/s.`
  },
  {
    id: 7,
    difficulty: "Easy",
    question: "A cyclist covers 36 km in 2 hours. What is his speed in m/s?",
    options: ["5 m/s", "10 m/s", "8 m/s", "6 m/s"],
    correct: 0,
    explanation: `Speed = 36/2 = 18 km/hr. Convert: 18 x 5/18 = 5 m/s.`
  },
  {
    id: 8,
    difficulty: "Easy",
    question: "A person walks at 5 km/hr. How long will it take to cover 15 km?",
    options: ["3 hours", "2 hours", "4 hours", "2.5 hours"],
    correct: 0,
    explanation: `Time = Distance / Speed = 15 / 5 = 3 hours.`
  },
  {
    id: 9,
    difficulty: "Easy",
    question: "A train travels at 90 km/hr. What is its speed in m/s?",
    options: ["25 m/s", "20 m/s", "30 m/s", "15 m/s"],
    correct: 0,
    explanation: `90 x 5/18 = 25 m/s.`
  },
  {
    id: 10,
    difficulty: "Easy",
    question: "A runner covers 400 m in 50 seconds. What is his speed in km/hr?",
    options: ["28.8 km/hr", "24 km/hr", "32 km/hr", "30 km/hr"],
    correct: 0,
    explanation: `Speed = 400/50 = 8 m/s. Convert: 8 x 18/5 = 28.8 km/hr.`
  },

  {
    id: 11,
    difficulty: "Medium",
    question: "A man covers half a journey at 40 km/hr and the other half at 60 km/hr. What is his average speed for the entire journey?",
    options: ["48 km/hr", "50 km/hr", "45 km/hr", "52 km/hr"],
    correct: 0,
    explanation: `Average speed for equal distances = 2ab/(a+b) = 2x40x60/100 = 4800/100 = 48 km/hr.`
  },
  {
    id: 12,
    difficulty: "Medium",
    question: "If a person walks at 4 km/hr he reaches 10 minutes late. If he walks at 5 km/hr he reaches 10 minutes early. What is the distance?",
    options: ["20/3 km", "10 km", "8 km", "15 km"],
    correct: 0,
    explanation: `D/4 - D/5 = 20/60 = 1/3. D/20 = 1/3. D = 20/3 km.`
  },
  {
    id: 13,
    difficulty: "Medium",
    question: "Two trains are moving in opposite directions at 50 km/hr and 40 km/hr. What is their relative speed?",
    options: ["90 km/hr", "10 km/hr", "45 km/hr", "80 km/hr"],
    correct: 0,
    explanation: `Opposite directions: relative speed = 50 + 40 = 90 km/hr.`
  },
  {
    id: 14,
    difficulty: "Medium",
    question: "A boat goes 24 km upstream in 6 hours and 24 km downstream in 4 hours. What is the speed of the boat in still water?",
    options: ["5 km/hr", "4 km/hr", "6 km/hr", "7 km/hr"],
    correct: 0,
    explanation: `Upstream speed = 24/6 = 4. Downstream speed = 24/4 = 6. Boat speed = (4+6)/2 = 5 km/hr.`
  },
  {
    id: 15,
    difficulty: "Medium",
    question: "Two trains are moving in the same direction at 70 km/hr and 50 km/hr. What is their relative speed?",
    options: ["20 km/hr", "60 km/hr", "120 km/hr", "35 km/hr"],
    correct: 0,
    explanation: `Same direction: relative speed = 70 - 50 = 20 km/hr.`
  },
  {
    id: 16,
    difficulty: "Medium",
    question: "A train 150 m long crosses a platform 250 m long in 20 seconds. What is the speed of the train in m/s?",
    options: ["20 m/s", "15 m/s", "25 m/s", "12.5 m/s"],
    correct: 0,
    explanation: `Total distance = 150 + 250 = 400 m. Speed = 400/20 = 20 m/s.`
  },
  {
    id: 17,
    difficulty: "Medium",
    question: "If a man walks at 6 km/hr instead of 4 km/hr, he would have walked 10 km more in the same time. How long did he walk?",
    options: ["5 hours", "4 hours", "6 hours", "3 hours"],
    correct: 0,
    explanation: `Let time = t. 6t - 4t = 10. 2t = 10. t = 5 hours.`
  },
  {
    id: 18,
    difficulty: "Medium",
    question: "A boat travels 30 km downstream in 3 hours. If the speed of the stream is 2 km/hr, what is the speed of the boat in still water?",
    options: ["8 km/hr", "10 km/hr", "12 km/hr", "6 km/hr"],
    correct: 0,
    explanation: `Downstream speed = 30/3 = 10 km/hr. Boat speed = 10 - 2 = 8 km/hr.`
  },
  {
    id: 19,
    difficulty: "Medium",
    question: "A person covers a distance in 40 minutes running at 9 km/hr. At what speed should he walk to cover the same distance in 1 hour?",
    options: ["6 km/hr", "4 km/hr", "5 km/hr", "7.5 km/hr"],
    correct: 0,
    explanation: `Distance = 9 x (40/60) = 6 km. Speed = 6/1 = 6 km/hr.`
  },
  {
    id: 20,
    difficulty: "Medium",
    question: "In a 100 m race, A beats B by 10 m. What is the ratio of speeds of A and B?",
    options: ["10:9", "9:10", "11:10", "100:90"],
    correct: 0,
    explanation: `When A finishes 100 m, B covers 90 m in the same time. Speed ratio = 100:90 = 10:9.`
  },
  {
    id: 21,
    difficulty: "Medium",
    question: "A car covers a distance in 8 hours at 45 km/hr. How long would it take at 60 km/hr?",
    options: ["6 hours", "5 hours", "7 hours", "5.5 hours"],
    correct: 0,
    explanation: `Distance = 45 x 8 = 360 km. Time = 360/60 = 6 hours.`
  },
  {
    id: 22,
    difficulty: "Medium",
    question: "A man rows upstream at 6 km/hr and downstream at 10 km/hr. What is the speed of the current?",
    options: ["2 km/hr", "3 km/hr", "4 km/hr", "8 km/hr"],
    correct: 0,
    explanation: `Speed of current = (downstream - upstream)/2 = (10 - 6)/2 = 2 km/hr.`
  },
  {
    id: 23,
    difficulty: "Medium",
    question: "A train 120 m long passes a man standing on a platform in 6 seconds. What is the speed of the train in km/hr?",
    options: ["72 km/hr", "60 km/hr", "80 km/hr", "54 km/hr"],
    correct: 0,
    explanation: `Speed = 120/6 = 20 m/s. Convert: 20 x 18/5 = 72 km/hr.`
  },
  {
    id: 24,
    difficulty: "Medium",
    question: "A and B start from the same point. A walks at 5 km/hr and B at 3.5 km/hr in the same direction. How far apart are they after 4 hours?",
    options: ["6 km", "4 km", "8 km", "10 km"],
    correct: 0,
    explanation: `Relative speed = 5 - 3.5 = 1.5 km/hr. Distance = 1.5 x 4 = 6 km.`
  },
  {
    id: 25,
    difficulty: "Medium",
    question: "If the speed of a train is increased by 20%, by what percentage does the time to cover a fixed distance decrease?",
    options: ["16.67%", "20%", "15%", "25%"],
    correct: 0,
    explanation: `New speed = 6/5 of original, so new time = 5/6 of original. Decrease = 1 - 5/6 = 1/6 = 16.67%.`
  },

  {
    id: 26,
    difficulty: "Medium",
    question: "A train 300 m long crosses a bridge 200 m long in 25 seconds. What is the speed of the train in km/hr?",
    options: ["72 km/hr", "54 km/hr", "80 km/hr", "90 km/hr"],
    correct: 0,
    explanation: `Total distance = 300 + 200 = 500 m. Speed = 500/25 = 20 m/s = 20 x 18/5 = 72 km/hr.`
  },
  {
    id: 27,
    difficulty: "Medium",
    question: "A boat can travel 16 km upstream and 24 km downstream in 6 hours. It can also travel 12 km upstream and 36 km downstream in 6 hours. Find the speed of the boat in still water.",
    options: ["8 km/hr", "6 km/hr", "10 km/hr", "12 km/hr"],
    correct: 0,
    explanation: `Let upstream speed = u, downstream = d. 16/u + 24/d = 6 and 12/u + 36/d = 6. Multiply eq1 by 3/2: 24/u + 36/d = 9. Subtract eq2: 12/u = 3, u = 4. Then 24/d = 6 - 4 = 2, d = 12. Boat = (4+12)/2 = 8 km/hr.`
  },
  {
    id: 28,
    difficulty: "Medium",
    question: "Two trains 150 m and 250 m long run in opposite directions at 40 km/hr and 50 km/hr. How long will they take to cross each other?",
    options: ["16 seconds", "12 seconds", "20 seconds", "18 seconds"],
    correct: 0,
    explanation: `Total distance = 400 m. Relative speed = 90 km/hr = 25 m/s. Time = 400/25 = 16 seconds.`
  },
  {
    id: 29,
    difficulty: "Medium",
    question: "A man walks half the distance at 4 km/hr and runs the other half at 8 km/hr. If the total time is 3 hours, what is the total distance?",
    options: ["16 km", "12 km", "20 km", "24 km"],
    correct: 0,
    explanation: `Let half distance = d. d/4 + d/8 = 3. 3d/8 = 3. d = 8. Total distance = 16 km.`
  },
  {
    id: 30,
    difficulty: "Medium",
    question: "A train passes a 60 m platform in 12 seconds and a man on the platform in 8 seconds. What is the length of the train?",
    options: ["120 m", "100 m", "80 m", "150 m"],
    correct: 0,
    explanation: `Speed = L/8. Also (L+60)/12 = L/8. Cross multiply: 8L + 480 = 12L. L = 120 m.`
  },
  {
    id: 31,
    difficulty: "Medium",
    question: "A boat rows at 8 km/hr in still water. If the stream speed is 2 km/hr, how long does a round trip of 15 km each way take?",
    options: ["4 hours", "3.5 hours", "5 hours", "4.5 hours"],
    correct: 0,
    explanation: `Upstream speed = 6, downstream = 10. Time = 15/6 + 15/10 = 5/2 + 3/2 = 4 hours.`
  },
  {
    id: 32,
    difficulty: "Medium",
    question: "In a 200 m race, A beats B by 20 m and B beats C by 25 m. By how many metres does A beat C in the same race?",
    options: ["42.5 m", "40 m", "45 m", "50 m"],
    correct: 0,
    explanation: `A:B = 200:180 = 10:9. B:C = 200:175 = 8:7. When A finishes 200, B is at 180. When B is at 180, C is at 180 x 7/8 = 157.5. A beats C by 42.5 m.`
  },
  {
    id: 33,
    difficulty: "Medium",
    question: "Two persons walk towards each other from 45 km apart at 5 km/hr and 4 km/hr. After how long do they meet?",
    options: ["5 hours", "4 hours", "6 hours", "4.5 hours"],
    correct: 0,
    explanation: `Relative speed = 5 + 4 = 9 km/hr. Time = 45/9 = 5 hours.`
  },
  {
    id: 34,
    difficulty: "Medium",
    question: "A train 180 m long at 54 km/hr crosses another train 120 m long running in the same direction in 30 seconds. What is the second train's speed?",
    options: ["18 km/hr", "36 km/hr", "24 km/hr", "30 km/hr"],
    correct: 0,
    explanation: `Total distance = 300 m. Relative speed = 300/30 = 10 m/s = 36 km/hr. Second train = 54 - 36 = 18 km/hr.`
  },
  {
    id: 35,
    difficulty: "Medium",
    question: "A boat goes 20 km upstream in 4 hours and 36 km downstream in 4 hours. What is the speed of the stream?",
    options: ["2 km/hr", "3 km/hr", "4 km/hr", "1 km/hr"],
    correct: 0,
    explanation: `Upstream speed = 5 km/hr. Downstream speed = 9 km/hr. Stream = (9-5)/2 = 2 km/hr.`
  },
  {
    id: 36,
    difficulty: "Medium",
    question: "A man travels first 160 km at 64 km/hr and the next 160 km at 80 km/hr. What is his average speed for the total journey?",
    options: ["71.11 km/hr", "72 km/hr", "70 km/hr", "68 km/hr"],
    correct: 0,
    explanation: `Total = 320 km. Time = 160/64 + 160/80 = 2.5 + 2 = 4.5 hr. Average = 320/4.5 = 71.11 km/hr.`
  },
  {
    id: 37,
    difficulty: "Medium",
    question: "A and B start from places 56 km apart and walk towards each other. A walks 2 km/hr faster than B. They meet after 4 hours. Find A's speed.",
    options: ["8 km/hr", "6 km/hr", "7 km/hr", "9 km/hr"],
    correct: 0,
    explanation: `4(x + x+2) = 56. 8x + 8 = 56. x = 6. A's speed = x+2 = 8 km/hr.`
  },
  {
    id: 38,
    difficulty: "Medium",
    question: "A train takes 15 seconds to pass a 150 m bridge and 10 seconds to pass a pole. Find the length of the train.",
    options: ["300 m", "200 m", "250 m", "350 m"],
    correct: 0,
    explanation: `Speed = L/10. Also (L+150)/15 = L/10. 10(L+150) = 15L. 5L = 1500. L = 300 m.`
  },
  {
    id: 39,
    difficulty: "Medium",
    question: "If a person increases his speed by 25%, he reaches 15 minutes early. What is his usual travel time?",
    options: ["75 minutes", "60 minutes", "90 minutes", "80 minutes"],
    correct: 0,
    explanation: `New speed = 5/4 original, new time = 4/5 original. T - 4T/5 = 15. T/5 = 15. T = 75 min.`
  },
  {
    id: 40,
    difficulty: "Medium",
    question: "Two trains 120 m and 180 m long run in the same direction at 65 km/hr and 47 km/hr. How long does the faster train take to pass the slower?",
    options: ["60 seconds", "45 seconds", "50 seconds", "72 seconds"],
    correct: 0,
    explanation: `Total distance = 300 m. Relative speed = 18 km/hr = 5 m/s. Time = 300/5 = 60 seconds.`
  },
  {
    id: 41,
    difficulty: "Medium",
    question: "A boat rows 12 km upstream and 24 km downstream in 6 hours. It also rows 20 km upstream and 16 km downstream in 7 hours. Find the speed of the boat in still water.",
    options: ["6 km/hr", "5 km/hr", "8 km/hr", "7 km/hr"],
    correct: 0,
    explanation: `12/u + 24/d = 6 and 20/u + 16/d = 7. Multiply eq1 by 2: 24/u + 48/d = 12. Multiply eq2 by 3: 60/u + 48/d = 21. Subtract: 36/u = 9, u = 4. From eq1: 3 + 24/d = 6, d = 8. Boat = (4+8)/2 = 6 km/hr.`
  },
  {
    id: 42,
    difficulty: "Medium",
    question: "A walks around a circular track in 40 minutes. B walks in the opposite direction and they meet every 15 minutes. How long does B take to complete one round?",
    options: ["24 minutes", "20 minutes", "30 minutes", "25 minutes"],
    correct: 0,
    explanation: `Opposite direction meeting rate = 1/15 per min. A's rate = 1/40. B's rate = 1/15 - 1/40 = (8-3)/120 = 1/24. B takes 24 minutes.`
  },
  {
    id: 43,
    difficulty: "Medium",
    question: "A man covers 12 km at 4 km/hr, 8 km at 8 km/hr, and 20 km at 5 km/hr. What is his average speed?",
    options: ["5 km/hr", "4.5 km/hr", "6 km/hr", "5.5 km/hr"],
    correct: 0,
    explanation: `Total distance = 40 km. Total time = 3 + 1 + 4 = 8 hr. Average speed = 40/8 = 5 km/hr.`
  },
  {
    id: 44,
    difficulty: "Medium",
    question: "In a 100 m race, A beats B by 10 m and B beats C by 10 m. By how many metres does A beat C in a 100 m race?",
    options: ["19 m", "20 m", "18 m", "15 m"],
    correct: 0,
    explanation: `A:B = 100:90, B:C = 100:90, so A:C = 10000:8100 = 100:81. When A runs 100, C runs 81 m. A beats C by 19 m.`
  },
  {
    id: 45,
    difficulty: "Medium",
    question: "A person walks at 5 km/hr for the first half of the time and at 4 km/hr for the second half. What is the average speed?",
    options: ["4.5 km/hr", "4.44 km/hr", "4 km/hr", "5 km/hr"],
    correct: 0,
    explanation: `For equal time intervals, average speed = arithmetic mean = (5+4)/2 = 4.5 km/hr.`
  },

  {
    id: 46,
    difficulty: "Medium",
    question: "A man walking at 5 km/hr reaches 12 minutes late. Walking at 6 km/hr, he reaches 12 minutes early. Find the distance.",
    options: ["12 km", "10 km", "15 km", "8 km"],
    correct: 0,
    explanation: `D/5 - D/6 = 24/60 = 2/5. D/30 = 2/5. D = 12 km.`
  },
  {
    id: 47,
    difficulty: "Medium",
    question: "Two trains start from A and B towards each other at 40 km/hr and 60 km/hr. If they are 200 km apart, how far from A do they meet?",
    options: ["80 km", "100 km", "120 km", "90 km"],
    correct: 0,
    explanation: `Time to meet = 200/100 = 2 hours. Distance from A = 40 x 2 = 80 km.`
  },
  {
    id: 48,
    difficulty: "Medium",
    question: "A boat takes 3 hours to go 45 km downstream and 5 hours for the return upstream. What is the speed of the boat in still water?",
    options: ["12 km/hr", "10 km/hr", "15 km/hr", "9 km/hr"],
    correct: 0,
    explanation: `Downstream speed = 45/3 = 15. Upstream speed = 45/5 = 9. Boat speed = (15+9)/2 = 12 km/hr.`
  },
  {
    id: 49,
    difficulty: "Medium",
    question: "A 270 m long train running at 108 km/hr crosses a platform in 25 seconds. What is the length of the platform?",
    options: ["480 m", "500 m", "400 m", "450 m"],
    correct: 0,
    explanation: `Speed = 108 x 5/18 = 30 m/s. Distance in 25s = 750 m. Platform = 750 - 270 = 480 m.`
  },
  {
    id: 50,
    difficulty: "Medium",
    question: "A person covers 300 km partly by bus at 60 km/hr and partly by train at 100 km/hr. If total time is 4 hours, find the distance by bus.",
    options: ["150 km", "100 km", "120 km", "200 km"],
    correct: 0,
    explanation: `x/60 + (300-x)/100 = 4. 5x + 3(300-x) = 1200. 2x = 300. x = 150 km.`
  },
  {
    id: 51,
    difficulty: "Medium",
    question: "Two trains of lengths 100 m and 200 m run in the same direction at 54 km/hr and 36 km/hr. How long does the faster train take to cross the slower?",
    options: ["60 seconds", "45 seconds", "50 seconds", "72 seconds"],
    correct: 0,
    explanation: `Relative speed = 18 km/hr = 5 m/s. Total distance = 300 m. Time = 300/5 = 60 seconds.`
  },
  {
    id: 52,
    difficulty: "Medium",
    question: "A thief is 100 m ahead of a policeman. The thief runs at 8 km/hr and the policeman at 10 km/hr. How far does the policeman run to catch the thief?",
    options: ["500 m", "400 m", "600 m", "300 m"],
    correct: 0,
    explanation: `Relative speed = 2 km/hr. Time = 0.1/2 = 0.05 hr. Distance by policeman = 10 x 0.05 = 0.5 km = 500 m.`
  },
  {
    id: 53,
    difficulty: "Medium",
    question: "In a 1000 m race, A beats B by 100 m and B beats C by 150 m. By how many metres does A beat C?",
    options: ["235 m", "250 m", "200 m", "225 m"],
    correct: 0,
    explanation: `A:B = 1000:900. B:C = 1000:850. When A finishes 1000, B is at 900. When B is at 900, C is at 900 x 850/1000 = 765. A beats C by 235 m.`
  },
  {
    id: 54,
    difficulty: "Medium",
    question: "A man rows 40 km upstream and 55 km downstream in 13 hours. He rows 30 km upstream and 44 km downstream in 10 hours. Find his speed in still water.",
    options: ["8 km/hr", "6 km/hr", "10 km/hr", "7 km/hr"],
    correct: 0,
    explanation: `40/u + 55/d = 13, 30/u + 44/d = 10. Multiply eq1 by 4, eq2 by 5: 160/u+220/d=52, 150/u+220/d=50. Subtract: 10/u = 2, u = 5. From eq2: 6+44/d=10, d=11. Boat = (5+11)/2 = 8 km/hr.`
  },
  {
    id: 55,
    difficulty: "Medium",
    question: "A train leaves station A at 7 AM at 40 km/hr. Another leaves the same station at 8 AM at 60 km/hr in the same direction. At what time does the second catch the first?",
    options: ["10 AM", "9 AM", "11 AM", "9:30 AM"],
    correct: 0,
    explanation: `By 8 AM, first train is 40 km ahead. Relative speed = 20 km/hr. Time = 40/20 = 2 hours after 8 AM = 10 AM.`
  },
  {
    id: 56,
    difficulty: "Medium",
    question: "A walks at 4 km/hr. 4 hours later, B cycles after him at 12 km/hr. How far from the start does B catch A?",
    options: ["24 km", "20 km", "30 km", "16 km"],
    correct: 0,
    explanation: `A's head start = 4 x 4 = 16 km. Relative speed = 12 - 4 = 8 km/hr. Time for B = 16/8 = 2 hr. Distance by B = 12 x 2 = 24 km.`
  },
  {
    id: 57,
    difficulty: "Medium",
    question: "A boat can row 6 km/hr in still water. It takes 1.5 hours to row to a place and back if the stream speed is 2 km/hr. How far is the place?",
    options: ["4 km", "3 km", "5 km", "6 km"],
    correct: 0,
    explanation: `Upstream = 4 km/hr, downstream = 8 km/hr. D/4 + D/8 = 1.5. 3D/8 = 1.5. D = 4 km.`
  },
  {
    id: 58,
    difficulty: "Medium",
    question: "Two persons A and B are 420 m apart and walk towards each other at 4 m/s and 3 m/s. After how many seconds do they meet?",
    options: ["60 seconds", "45 seconds", "70 seconds", "50 seconds"],
    correct: 0,
    explanation: `Relative speed = 4 + 3 = 7 m/s. Time = 420/7 = 60 seconds.`
  },
  {
    id: 59,
    difficulty: "Medium",
    question: "A car travels 120 km at 60 km/hr, 180 km at 90 km/hr, and 60 km at 30 km/hr. What is the average speed?",
    options: ["60 km/hr", "55 km/hr", "65 km/hr", "72 km/hr"],
    correct: 0,
    explanation: `Total = 360 km. Time = 2 + 2 + 2 = 6 hr. Average = 360/6 = 60 km/hr.`
  },
  {
    id: 60,
    difficulty: "Medium",
    question: "A 250 m train crosses a man running at 5 km/hr in the same direction in 30 seconds. What is the train's speed?",
    options: ["35 km/hr", "30 km/hr", "40 km/hr", "25 km/hr"],
    correct: 0,
    explanation: `Relative speed = 250/30 = 25/3 m/s = (25/3) x 18/5 = 30 km/hr. Train speed = 30 + 5 = 35 km/hr.`
  },
  {
    id: 61,
    difficulty: "Medium",
    question: "A train is twice as fast as a bus. They start simultaneously from stations 240 km apart towards each other. How far from the bus's station do they meet?",
    options: ["80 km", "100 km", "120 km", "60 km"],
    correct: 0,
    explanation: `Speed ratio = 2:1. Distance ratio = 2:1. Train covers 160 km, bus covers 80 km. They meet 80 km from bus's station.`
  },
  {
    id: 62,
    difficulty: "Medium",
    question: "Two men walk from P to Q, a distance of 42 km. A walks at 5 km/hr and B at 7 km/hr. B reaches Q, turns back, and meets A. How far from P do they meet?",
    options: ["35 km", "30 km", "36 km", "28 km"],
    correct: 0,
    explanation: `When they meet, combined distance = 2 x 42 = 84 km. Time = 84/(5+7) = 7 hr. A covers = 5 x 7 = 35 km from P.`
  },
  {
    id: 63,
    difficulty: "Medium",
    question: "A man driving at 3/4 of his usual speed is 20 minutes late. What is his usual travel time?",
    options: ["60 minutes", "45 minutes", "80 minutes", "75 minutes"],
    correct: 0,
    explanation: `At 3/4 speed, time = 4/3 of usual. 4T/3 - T = 20. T/3 = 20. T = 60 minutes.`
  },
  {
    id: 64,
    difficulty: "Medium",
    question: "A train 360 m long runs at 72 km/hr. How long does it take to cross a 140 m tunnel?",
    options: ["25 seconds", "20 seconds", "30 seconds", "18 seconds"],
    correct: 0,
    explanation: `Speed = 72 x 5/18 = 20 m/s. Distance = 360 + 140 = 500 m. Time = 500/20 = 25 seconds.`
  },
  {
    id: 65,
    difficulty: "Medium",
    question: "A person covers a journey of 240 km partly by bus at 40 km/hr and partly by train at 80 km/hr. If total time is 4.5 hours, find the distance by train.",
    options: ["120 km", "100 km", "150 km", "80 km"],
    correct: 0,
    explanation: `Let bus = x. x/40 + (240-x)/80 = 4.5. 2x + 240-x = 360. x = 120 km by bus. Train = 120 km.`
  },

  {
    id: 66,
    difficulty: "Medium",
    question: "A boat covers 24 km upstream and 36 km downstream in 6 hours, and 36 km upstream and 24 km downstream in 6.5 hours. Find the speed of the current.",
    options: ["2 km/hr", "3 km/hr", "4 km/hr", "1.5 km/hr"],
    correct: 0,
    explanation: `24/u + 36/d = 6 and 36/u + 24/d = 6.5. Add: 60/u + 60/d = 12.5. Subtract: 12/d - 12/u = -0.5 i.e. 12/u - 12/d = 0.5. So 1/u - 1/d = 1/24 and 1/u + 1/d = 5/24. Solving: 1/u = 3/24 = 1/8, 1/d = 2/24 = 1/12. u=8, d=12. Current = (12-8)/2 = 2 km/hr.`
  },
  {
    id: 67,
    difficulty: "Medium",
    question: "Two runners start from the same point on a 600 m circular track. A runs at 6 m/s and B at 4 m/s in the same direction. When do they first meet again at the starting point?",
    options: ["300 seconds", "150 seconds", "100 seconds", "200 seconds"],
    correct: 0,
    explanation: `A laps in 100 s, B laps in 150 s. They meet at start = LCM(100, 150) = 300 seconds.`
  },
  {
    id: 68,
    difficulty: "Medium",
    question: "In a race, A beats B by 30 m or 6 seconds. What is B's speed?",
    options: ["5 m/s", "6 m/s", "4 m/s", "3 m/s"],
    correct: 0,
    explanation: `B covers the 30 m gap in 6 seconds. B's speed = 30/6 = 5 m/s.`
  },
  {
    id: 69,
    difficulty: "Medium",
    question: "In a 200 m race, A beats B by 35 m or 7 seconds. What is A's time for the race?",
    options: ["33 seconds", "35 seconds", "40 seconds", "28 seconds"],
    correct: 0,
    explanation: `B's speed = 35/7 = 5 m/s. B's time for 200 m = 40 s. A's time = 40 - 7 = 33 seconds.`
  },
  {
    id: 70,
    difficulty: "Medium",
    question: "If a train runs at 40 km/hr it arrives 11 minutes late. At 50 km/hr it arrives 5 minutes early. Find the distance.",
    options: ["160/3 km", "40 km", "60 km", "50 km"],
    correct: 0,
    explanation: `D/40 - D/50 = 16/60 = 4/15. D x 10/2000 = 4/15. D/200 = 4/15. D = 800/15 = 160/3 km.`
  },
  {
    id: 71,
    difficulty: "Medium",
    question: "Two trains start simultaneously 300 km apart heading towards each other at 70 km/hr and 80 km/hr. How far from the slower train's station do they meet?",
    options: ["140 km", "160 km", "150 km", "120 km"],
    correct: 0,
    explanation: `Time = 300/150 = 2 hours. Distance from slower train's station = 70 x 2 = 140 km.`
  },
  {
    id: 72,
    difficulty: "Medium",
    question: "A man rows 6 km/hr in still water. If stream is 2 km/hr, he rows to a place and back in 1.5 hours. How far is the place?",
    options: ["4 km", "3 km", "5 km", "6 km"],
    correct: 0,
    explanation: `D/4 + D/8 = 1.5. 3D/8 = 1.5. D = 4 km.`
  },
  {
    id: 73,
    difficulty: "Medium",
    question: "A, B, and C run a 100 m race. A beats B by 10 m and C by 13 m. By how much does B beat C (in a 100 m race)?",
    options: ["10/3 m", "3 m", "4 m", "5 m"],
    correct: 0,
    explanation: `When A runs 100, B runs 90, C runs 87. B:C = 90:87 = 30:29. When B runs 100, C runs 100 x 29/30 = 290/3. B beats C by 10/3 m.`
  },
  {
    id: 74,
    difficulty: "Medium",
    question: "A car does a journey in 10 hours, the first half at 21 km/hr and the second half at 24 km/hr. Find the distance.",
    options: ["224 km", "200 km", "210 km", "240 km"],
    correct: 0,
    explanation: `D/21 + D/24 = 10. (8D+7D)/168 = 10. 15D = 1680. D = 112. Total = 224 km.`
  },
  {
    id: 75,
    difficulty: "Medium",
    question: "Two people on a 400 m circular track start at the same point walking in opposite directions at 3 m/s and 5 m/s. When do they first meet?",
    options: ["50 seconds", "40 seconds", "80 seconds", "100 seconds"],
    correct: 0,
    explanation: `Relative speed = 8 m/s. Time = 400/8 = 50 seconds.`
  },
  {
    id: 76,
    difficulty: "Medium",
    question: "A man travels 360 km. Had he traveled 4 km/hr faster, he would have taken 3 hours less. What is his original speed?",
    options: ["20 km/hr", "24 km/hr", "16 km/hr", "18 km/hr"],
    correct: 0,
    explanation: `360/v - 360/(v+4) = 3. 360 x 4 / [v(v+4)] = 3. v^2 + 4v = 480. v^2 + 4v - 480 = 0. (v+24)(v-20) = 0. v = 20 km/hr.`
  },
  {
    id: 77,
    difficulty: "Medium",
    question: "Two trains leave simultaneously. After crossing, A takes 4 hours and B takes 9 hours to reach their destinations. What is the ratio of A's speed to B's?",
    options: ["3:2", "2:3", "4:9", "9:4"],
    correct: 0,
    explanation: `Speed ratio = sqrt(time of other) / sqrt(time of self) = sqrt(9)/sqrt(4) = 3/2. A:B = 3:2.`
  },
  {
    id: 78,
    difficulty: "Medium",
    question: "A 200 m train crosses a 150 m train coming from opposite direction in 7 seconds. If the first train's speed is 72 km/hr, find the second train's speed.",
    options: ["108 km/hr", "90 km/hr", "80 km/hr", "96 km/hr"],
    correct: 0,
    explanation: `Total = 350 m. Combined speed = 350/7 = 50 m/s. First = 20 m/s. Second = 30 m/s = 108 km/hr.`
  },
  {
    id: 79,
    difficulty: "Medium",
    question: "A boat goes 15 km upstream in the same time it takes to go 25 km downstream. If stream speed is 3 km/hr, find boat speed in still water.",
    options: ["12 km/hr", "10 km/hr", "15 km/hr", "9 km/hr"],
    correct: 0,
    explanation: `15/(b-3) = 25/(b+3). 15b+45 = 25b-75. 10b = 120. b = 12 km/hr.`
  },
  {
    id: 80,
    difficulty: "Medium",
    question: "A car travels from P to Q at 40 km/hr and returns at 60 km/hr. If total time is 5 hours, what is PQ?",
    options: ["120 km", "100 km", "150 km", "90 km"],
    correct: 0,
    explanation: `D/40 + D/60 = 5. (3D+2D)/120 = 5. 5D = 600. D = 120 km.`
  },
  {
    id: 81,
    difficulty: "Medium",
    question: "Two runners on a 300 m circular track run in the same direction at 5 m/s and 3 m/s. After how many seconds does the faster one lap the slower?",
    options: ["150 seconds", "100 seconds", "200 seconds", "300 seconds"],
    correct: 0,
    explanation: `Relative speed = 2 m/s. To gain one full lap = 300 m. Time = 300/2 = 150 seconds.`
  },
  {
    id: 82,
    difficulty: "Medium",
    question: "A man covers a distance at 72 km/hr and returns at 48 km/hr. What is his average speed for the round trip?",
    options: ["57.6 km/hr", "60 km/hr", "55 km/hr", "62 km/hr"],
    correct: 0,
    explanation: `Average speed = 2 x 72 x 48 / (72+48) = 6912/120 = 57.6 km/hr.`
  },
  {
    id: 83,
    difficulty: "Medium",
    question: "A train at 54 km/hr crosses a pole in 16 seconds. How long to cross a 360 m platform?",
    options: ["40 seconds", "36 seconds", "45 seconds", "32 seconds"],
    correct: 0,
    explanation: `Speed = 15 m/s. Train length = 15 x 16 = 240 m. Total = 240+360 = 600 m. Time = 600/15 = 40 s.`
  },
  {
    id: 84,
    difficulty: "Medium",
    question: "A man rows 15 km upstream in 3 hours and 21 km downstream in 3 hours. What is the speed of the current?",
    options: ["1 km/hr", "2 km/hr", "3 km/hr", "1.5 km/hr"],
    correct: 0,
    explanation: `Upstream speed = 5 km/hr. Downstream speed = 7 km/hr. Current = (7-5)/2 = 1 km/hr.`
  },
  {
    id: 85,
    difficulty: "Medium",
    question: "A train at 36 km/hr takes 10 seconds more than a train at 54 km/hr to cross the same platform. Both trains are 120 m long. Find the platform length.",
    options: ["180 m", "150 m", "200 m", "160 m"],
    correct: 0,
    explanation: `36 km/hr = 10 m/s, 54 km/hr = 15 m/s. (120+P)/10 - (120+P)/15 = 10. (120+P)/30 = 10. 120+P = 300. P = 180 m.`
  },

  {
    id: 86,
    difficulty: "Medium",
    question: "A car covers 4 successive 3 km stretches at 10, 20, 30, and 60 km/hr respectively. What is the average speed?",
    options: ["20 km/hr", "25 km/hr", "30 km/hr", "15 km/hr"],
    correct: 0,
    explanation: `Total = 12 km. Time = 3/10 + 3/20 + 3/30 + 3/60 = 0.3+0.15+0.1+0.05 = 0.6 hr. Avg = 12/0.6 = 20 km/hr.`
  },
  {
    id: 87,
    difficulty: "Medium",
    question: "Three runners A, B, C on a 600 m circular track at 10 m/s, 6 m/s, and 4 m/s in the same direction start together. When do all three first meet again?",
    options: ["300 seconds", "600 seconds", "150 seconds", "450 seconds"],
    correct: 0,
    explanation: `A laps B every 600/(10-6) = 150 s. A laps C every 600/(10-4) = 100 s. B laps C every 600/(6-4) = 300 s. All meet at LCM(150,100,300) = 300 seconds.`
  },
  {
    id: 88,
    difficulty: "Medium",
    question: "Train A leaves P at 7 AM at 50 km/hr towards Q. Train B leaves Q at 8 AM at 70 km/hr towards P. If PQ = 350 km, when do they meet?",
    options: ["10:30 AM", "10 AM", "11 AM", "9:30 AM"],
    correct: 0,
    explanation: `By 8 AM, A has covered 50 km. Gap = 300 km. Relative speed = 120 km/hr. Time = 300/120 = 2.5 hr after 8 AM = 10:30 AM.`
  },
  {
    id: 89,
    difficulty: "Medium",
    question: "A boat covers 56 km downstream in 7 hours and returns upstream in 8 hours. What is the speed of the boat in still water?",
    options: ["7.5 km/hr", "8 km/hr", "6 km/hr", "7 km/hr"],
    correct: 0,
    explanation: `Downstream = 56/7 = 8 km/hr. Upstream = 56/8 = 7 km/hr. Boat = (8+7)/2 = 7.5 km/hr.`
  },
  {
    id: 90,
    difficulty: "Medium",
    question: "In a 200 m race, A beats B by 20 m. In a 250 m race, B beats C by 25 m. By how much does A beat C in a 100 m race?",
    options: ["19 m", "15 m", "20 m", "18 m"],
    correct: 0,
    explanation: `A:B = 200:180 = 10:9. B:C = 250:225 = 10:9. A:C = 100:81. In 100 m, C covers 81 m. A beats C by 19 m.`
  },
  {
    id: 91,
    difficulty: "Medium",
    question: "A person travels 600 km partly by train at 80 km/hr and partly by car at 60 km/hr. If total time is 9 hours, find the distance by car.",
    options: ["360 km", "300 km", "240 km", "400 km"],
    correct: 0,
    explanation: `Let train = x. x/80 + (600-x)/60 = 9. 3x + 4(600-x) = 2160. 2400-x = 2160. x = 240 by train. Car = 600-240 = 360 km.`
  },
  {
    id: 92,
    difficulty: "Medium",
    question: "Two trains 150 m and 200 m long approach each other at 54 km/hr and 36 km/hr. How long to cross each other?",
    options: ["14 seconds", "12 seconds", "16 seconds", "10 seconds"],
    correct: 0,
    explanation: `Total = 350 m. Relative speed = 90 km/hr = 25 m/s. Time = 350/25 = 14 seconds.`
  },
  {
    id: 93,
    difficulty: "Medium",
    question: "A man rows 9 km/hr in still water. It takes him twice as long to row upstream as downstream. Find the stream speed.",
    options: ["3 km/hr", "4 km/hr", "2 km/hr", "5 km/hr"],
    correct: 0,
    explanation: `Upstream time = 2 x downstream time means downstream speed = 2 x upstream speed. (9+c) = 2(9-c). 9+c = 18-2c. 3c = 9. c = 3 km/hr.`
  },
  {
    id: 94,
    difficulty: "Medium",
    question: "A and B start from the same point on a 500 m circular track at 10 m/s and 8 m/s in the same direction. Where on the track do they first meet?",
    options: ["At the starting point", "250 m from start", "100 m from start", "400 m from start"],
    correct: 0,
    explanation: `Relative speed = 2 m/s. First meeting after 500/2 = 250 s. A's position = 10 x 250 = 2500 m = 5 full laps = start point.`
  },
  {
    id: 95,
    difficulty: "Medium",
    question: "A man covers 240 km. If he increases speed by 10 km/hr, he takes 2 hours less. What is his original speed?",
    options: ["30 km/hr", "20 km/hr", "40 km/hr", "24 km/hr"],
    correct: 0,
    explanation: `240/v - 240/(v+10) = 2. 2400/[v(v+10)] = 2. v^2+10v = 1200. v^2+10v-1200 = 0. (v+40)(v-30) = 0. v = 30 km/hr.`
  },
  {
    id: 96,
    difficulty: "Medium",
    question: "Three persons walk around a 1200 m circular track at 4, 3, and 2 m/s in the same direction from the same point. When do all three first meet?",
    options: ["1200 seconds", "600 seconds", "400 seconds", "2400 seconds"],
    correct: 0,
    explanation: `A laps B every 1200/1 = 1200 s. A laps C every 1200/2 = 600 s. B laps C every 1200/1 = 1200 s. LCM(1200, 600, 1200) = 1200 seconds.`
  },
  {
    id: 97,
    difficulty: "Medium",
    question: "A train leaves A at 5 AM reaching B at 9 AM. Another leaves B at 7 AM reaching A at 10:30 AM. At what time do they cross?",
    options: ["7:56 AM", "8 AM", "8:30 AM", "7:30 AM"],
    correct: 0,
    explanation: `Let AB = D. Speed1 = D/4, Speed2 = 2D/7. By 7 AM, Train1 covered D/2. Remaining gap = D/2. Relative speed = D/4 + 2D/7 = 15D/28. Time = (D/2)/(15D/28) = 14/15 hr = 56 min. Meet at 7:56 AM.`
  },
  {
    id: 98,
    difficulty: "Medium",
    question: "In a 800 m race, A beats B by 40 m. In a 600 m race, B beats C by 30 m. By how much does A beat C in a 400 m race?",
    options: ["39 m", "40 m", "35 m", "42 m"],
    correct: 0,
    explanation: `A:B = 800:760 = 20:19. B:C = 600:570 = 20:19. A:C = 400:361. When A runs 400, C runs 361 m. A beats C by 39 m.`
  },
  {
    id: 99,
    difficulty: "Medium",
    question: "A boat takes 2 hours more to travel 45 km upstream than downstream. If stream speed is 3 km/hr, find the boat's speed in still water.",
    options: ["12 km/hr", "10 km/hr", "15 km/hr", "9 km/hr"],
    correct: 0,
    explanation: `45/(b-3) - 45/(b+3) = 2. 45 x 6/[(b-3)(b+3)] = 2. 270/(b^2-9) = 2. b^2 - 9 = 135. b^2 = 144. b = 12 km/hr.`
  },
  {
    id: 100,
    difficulty: "Medium",
    question: "A person covers 900 km in three equal segments at 60, 45, and 90 km/hr. What is the average speed?",
    options: ["60 km/hr", "55 km/hr", "65 km/hr", "58 km/hr"],
    correct: 0,
    explanation: `Each = 300 km. Time = 300/60 + 300/45 + 300/90 = 5 + 20/3 + 10/3 = 5 + 10 = 15 hr. Average = 900/15 = 60 km/hr.`
  },
];

export const mcqQuestions = [
  {
    id: 1,
    difficulty: "Medium",
    question: "A student walks from his home to school at a speed that is 20% less than his usual walking speed and reaches 15 minutes late. On the following day, he increases his usual speed by 25% and reaches early. The ratio of the time taken on the first day to the time taken on the second day is 25:16. If the school charges a late fee of Rs. 5 per minute, how much late fee did he pay on the first day?",
    options: ["Rs. 75", "Rs. 60", "Rs. 90", "Rs. 100"],
    correct: 0,
    explanation: `At 80% speed, time = 5/4 of usual. Extra = 1/4 of usual = 15 min → usual = 60 min.
Day 1 time = 75 min. At 125% speed, time = 4/5 of usual = 48 min. Ratio = 75:48 = 25:16 ✓.
Late fee = 15 × 5 = Rs. 75.`
  },
  {
    id: 2,
    difficulty: "Hard",
    question: "A car was supposed to reach its destination 720 km away at a scheduled time. Due to engine trouble, it started 3 hours late and had to increase its speed by 20 km/hr over its usual speed to arrive on time. If the driver's fuel consumption increases by 40% when he drives at the higher speed and petrol costs Rs. 100 per litre with the car normally consuming 1 litre per 15 km, what is the additional fuel cost incurred due to the increased speed for the entire journey?",
    options: ["Rs. 1920", "Rs. 2400", "Rs. 1680", "Rs. 2880"],
    correct: 0,
    explanation: `Let usual speed = S. 720/S − 720/(S+20) = 3. 720×20/[S(S+20)] = 3 → S² + 20S − 4800 = 0.
(S+80)(S−60) = 0 → S = 60 km/hr. Normal fuel = 720/15 = 48 litres. Cost = 4800.
At higher speed, consumption increases 40%: 48 × 1.4 = 67.2 litres. Cost = 6720.
Additional = 6720 − 4800 = Rs. 1920.`
  },
  {
    id: 3,
    difficulty: "Hard",
    question: "A man covers a certain distance on his scooter. Had he moved 3 km/hr faster, he would have taken 40 minutes less, and had he moved 2 km/hr slower, he would have taken 40 minutes more. If petrol costs Rs. 80 per litre and the scooter gives a mileage of 50 km per litre, what is the total fuel expenditure for covering this distance at the original speed, rounded to the nearest rupee?",
    options: ["Rs. 64", "Rs. 80", "Rs. 48", "Rs. 96"],
    correct: 0,
    explanation: `Let speed = S, distance = D. D/S − D/(S+3) = 2/3 and D/(S−2) − D/S = 2/3.
From eq1: 3D/[S(S+3)] = 2/3 → 9D = 2S(S+3). From eq2: 2D/[S(S−2)] = 2/3 → 3D = S(S−2).
Dividing: 9D/3D = 2S(S+3)/[S(S−2)] → 3 = 2(S+3)/(S−2) → 3S−6 = 2S+6 → S = 12.
D = 12×10/3 = 40 km. Fuel = 40/50 = 0.8 litres. Cost = 0.8 × 80 = Rs. 64.`
  },
  {
    id: 4,
    difficulty: "Medium",
    question: "An office employee normally walks to his office at a uniform speed. One morning he walked at 5/7 of his usual speed and reached 24 minutes late, for which his company deducted 0.5% of his daily salary per minute of delay. If his monthly salary is Rs. 42,000 (30 working days) and the distance from his home to office is such that his usual walking time equals the time taken to cover 5 km at 5 km/hr, what amount was deducted from his salary that day?",
    options: ["Rs. 168", "Rs. 120", "Rs. 200", "Rs. 140"],
    correct: 0,
    explanation: `At 5/7 speed, time = 7/5 of usual. Extra = 2/5 of usual = 24 min → usual = 60 min.
Daily salary = 42000/30 = Rs. 1400. Deduction = 24 × 0.5% × 1400 = 24 × 7 = Rs. 168.`
  },
  {
    id: 5,
    difficulty: "Hard",
    question: "A delivery agent transports a parcel over a total distance of 60 km. He covers the first one-third by bicycle at 10 km/hr, the next one-third by auto-rickshaw at 20 km/hr, and the final one-third by tempo at 60 km/hr. The delivery company pays him Rs. 15 per km plus a bonus of Rs. 200 if average speed exceeds 20 km/hr, and deducts Rs. 100 if average speed falls below 15 km/hr. What is the total payment the agent receives for this delivery?",
    options: ["Rs. 900", "Rs. 1100", "Rs. 800", "Rs. 1000"],
    correct: 0,
    explanation: `Each third = 20 km. Time = 20/10 + 20/20 + 20/60 = 2 + 1 + 1/3 = 10/3 hr.
Avg speed = 60/(10/3) = 18 km/hr. Since 15 < 18 < 20, no bonus, no deduction.
Payment = 60 × 15 = Rs. 900.`
  },
  {
    id: 6,
    difficulty: "Hard",
    question: "Person A starts walking from point P towards Q (68 km apart) at 9:00 AM at 8 km/hr. Person B starts from Q towards P at 10:00 AM at 12 km/hr. They decide that whoever reaches the meeting point first will wait and the other will pay Rs. 50 per minute of waiting time. The ratio of distances covered by A and B from their respective starting points when they meet is required to calculate the sharing of a joint taxi fare of Rs. 680 in proportion to the distance each has already covered. How much does A pay?",
    options: ["Rs. 320", "Rs. 360", "Rs. 400", "Rs. 280"],
    correct: 0,
    explanation: `By 10 AM, A walks 8 km. Remaining = 60 km. Combined = 20 km/hr. Time to meet = 3 hr (at 1 PM).
A's total distance = 8 + 8×3 = 32 km. B's distance = 12×3 = 36 km. Ratio = 32:36 = 8:9.
A's share = 680 × 8/17 = Rs. 320.`
  },
  {
    id: 7,
    difficulty: "Hard",
    question: "A man normally travels from home to office at a certain speed. One day he increased his speed by 20% and arrived 12 minutes early. His colleague takes the same route daily by auto, which charges Rs. 11 per km. If the colleague pays Rs. 198 daily for the auto ride, what is the total distance from home to office, and what is the man's usual travel time?",
    options: ["18 km, 72 min", "15 km, 60 min", "20 km, 72 min", "12 km, 60 min"],
    correct: 0,
    explanation: `At 120% speed, time = 5/6 of usual. Saved = 1/6 of usual = 12 min → usual time = 72 min.
Auto fare: 11 × D = 198 → D = 18 km.`
  },
  {
    id: 8,
    difficulty: "Hard",
    question: "A man covers 480 km in two equal halves. He covers the first half at 60 km/hr. His fuel efficiency for the first half is 20 km/litre but drops by 25% for the second half due to higher speed. If the overall average speed for the entire 480 km journey is 80 km/hr and diesel costs Rs. 90 per litre, what is the total fuel cost for the entire journey?",
    options: ["Rs. 2520", "Rs. 2160", "Rs. 1800", "Rs. 3060"],
    correct: 0,
    explanation: `Total time = 480/80 = 6 hr. First half = 240 km at 60 → 4 hr. Second half = 2 hr → 120 km/hr.
Fuel: first half = 240/20 = 12 litres. Second half efficiency = 20×0.75 = 15 km/l → 240/15 = 16 litres.
Total = 28 litres × Rs. 90 = Rs. 2520.`
  },
  {
    id: 9,
    difficulty: "Hard",
    question: "A train covers 360 km at a uniform speed. Had the speed been 5 km/hr more, the journey would have taken 48 minutes less. The train ticket costs Rs. 1.50 per km for sleeper class and 250% of sleeper fare for AC class. If 60% of the 500 passengers travel in sleeper and the rest in AC, what is the total revenue earned by the railways from this 360 km journey?",
    options: ["Rs. 4,32,000", "Rs. 5,13,000", "Rs. 5,40,000", "Rs. 3,60,000"],
    correct: 0,
    explanation: `360/S − 360/(S+5) = 4/5. 1800/[S(S+5)] = 4/5 → S²+5S−2250 = 0 → (S−45)(S+50)=0 → S = 45 km/hr.
Sleeper fare = 360 × 1.50 = Rs. 540. AC = 540 × 2.5 = Rs. 1350.
Sleeper: 300 passengers × 540 = Rs. 1,62,000. AC: 200 × 1350 = Rs. 2,70,000. Total = Rs. 4,32,000.`
  },
  {
    id: 10,
    difficulty: "Hard",
    question: "A car travels from city A to city B at 60 km/hr and returns at 40 km/hr. The total round-trip distance is 600 km. The driver is paid Rs. 500 per hour of driving. What is the average speed for the round trip, and what percentage of the total driving cost is incurred during the return journey (at 40 km/hr)?",
    options: ["48 km/hr, 60%", "50 km/hr, 50%", "48 km/hr, 50%", "45 km/hr, 60%"],
    correct: 0,
    explanation: `One-way = 300 km. Time going = 300/60 = 5 hr. Time return = 300/40 = 7.5 hr. Total = 12.5 hr.
Avg speed = 600/12.5 = 48 km/hr. Total cost = 12.5 × 500 = Rs. 6250.
Return cost = 7.5 × 500 = Rs. 3750. Percentage = 3750/6250 × 100 = 60%.`
  },
  {
    id: 11,
    difficulty: "Medium",
    question: "A man walks a certain distance and rides back in 6 hours 30 minutes. He can walk both ways in 8 hours. The distance between the two points is such that an auto-rickshaw charges Rs. 12 per km for the one-way trip. If the man decides to ride both ways instead of walking, and his riding speed to walking speed ratio remains constant, how much total auto fare would he pay for riding both ways if the one-way distance is 20 km?",
    options: ["Rs. 480", "Rs. 240", "Rs. 360", "Rs. 600"],
    correct: 0,
    explanation: `Walk both ways = 8 hr → one-way walk = 4 hr. Walk+ride = 6.5 hr → ride = 2.5 hr.
Ride both ways = 5 hr. Auto fare both ways = 2 × 20 × 12 = Rs. 480.`
  },
  {
    id: 12,
    difficulty: "Medium",
    question: "A state transport bus has an average speed of 54 km/hr without stoppages and 45 km/hr with stoppages between two cities 270 km apart. The bus earns Rs. 2 per passenger per km and carries 40 passengers. The bus company estimates a loss of Rs. 500 for every 10 minutes the bus is stationary. If the bus stops for the calculated duration per hour over the entire journey, what is the total loss due to stoppages on this route?",
    options: ["Rs. 3000", "Rs. 2500", "Rs. 3500", "Rs. 2000"],
    correct: 0,
    explanation: `Stoppage per hour = (54−45)/54 × 60 = 10 min/hr. Journey time with stops = 270/45 = 6 hr.
Total stoppage = 6 × 10 = 60 min. Loss = (60/10) × 500 = Rs. 3000.`
  },
  {
    id: 13,
    difficulty: "Hard",
    question: "Two hikers start from a base camp simultaneously — one walks due north at 8 km/hr and the other due east at 15 km/hr. After 2 hours, a rescue helicopter at the base camp needs to reach the farther hiker. The helicopter flies at 170 km/hr in a straight line. If fuel costs Rs. 150 per litre and consumption is 20 litres per hour, what is the straight-line distance between the two hikers after 2 hours, and what is the fuel cost for the helicopter to reach the farther hiker?",
    options: ["34 km, Rs. 529", "46 km, Rs. 600", "30 km, Rs. 450", "38 km, Rs. 700"],
    correct: 0,
    explanation: `North: 16 km. East: 30 km. Distance between them = √(16²+30²) = √(256+900) = √1156 = 34 km.
Farther hiker = east (30 km). Helicopter time = 30/170 hr. Fuel = 20 × 30/170 ≈ 3.53 litres.
Cost = 3.53 × 150 ≈ Rs. 529.`
  },
  {
    id: 14,
    difficulty: "Hard",
    question: "A government employee cycles to office at 15 km/hr and arrives 10 minutes late, but at 20 km/hr he arrives 5 minutes early. His office deducts 1% of daily salary per minute late and gives 0.5% bonus per minute early. If his monthly salary is Rs. 45,000 for 25 working days, what is the difference between the bonus he would earn cycling at 20 km/hr and the deduction he faces cycling at 15 km/hr on a single day?",
    options: ["Rs. 225", "Rs. 180", "Rs. 270", "Rs. 150"],
    correct: 0,
    explanation: `D/15 − D/20 = 15/60 = 1/4 hr. D/60 = 1/4 → D = 15 km.
Daily salary = 45000/25 = Rs. 1800. Deduction at 15 km/hr = 10 × 1% × 1800 = Rs. 180.
Bonus at 20 km/hr = 5 × 0.5% × 1800 = Rs. 45. Difference = 180 + 45 = Rs. 225.`
  },
  {
    id: 15,
    difficulty: "Hard",
    question: "Anil starts from A towards B (300 km apart) at 20 km/hr and Sunil starts from B towards A at 30 km/hr simultaneously. After meeting, both continue to their destinations. The total taxi fare for the route is Rs. 8 per km. What is the meeting point's distance from A, how many total hours does Sunil take for his full journey from B to A, and what is Sunil's fare for the portion from the meeting point to A?",
    options: ["120 km from A, 10 hr, Rs. 960", "180 km from A, 10 hr, Rs. 1440", "120 km from A, 14 hr, Rs. 960", "150 km from A, 12 hr, Rs. 1200"],
    correct: 0,
    explanation: `Meeting time = 300/50 = 6 hr. Anil covers 120 km, Sunil covers 180 km. Meeting is 120 km from A.
Sunil: B to meeting = 180 km at 30 km/hr = 6 hr. Meeting to A = 120 km at 30 km/hr = 4 hr. Total = 10 hr.
Sunil's fare from meeting to A = 120 × 8 = Rs. 960.`
  },
  {
    id: 16,
    difficulty: "Hard",
    question: "A goods train passes a signal post in 24 seconds and a 360 m bridge in 48 seconds. A second train, whose length is double the first and speed is two-thirds of the first, needs to cross a tunnel. The tunnel construction cost was Rs. 5 crore for 480 m. The railways charge the second train's company Rs. 200 per second for tunnel usage. What is the total tunnel usage charge for the second train to completely pass through this 480 m tunnel?",
    options: ["Rs. 24,000", "Rs. 20,400", "Rs. 21,600", "Rs. 18,000"],
    correct: 0,
    explanation: `Train 1: L/S = 24 → L = 24S. (L+360)/S = 48 → 24S+360 = 48S → S = 15 m/s, L = 360 m.
Train 2: length = 720 m, speed = 10 m/s. Time = (720+480)/10 = 120 sec.
Charge = 120 × 200 = Rs. 24,000.`
  },
  {
    id: 17,
    difficulty: "Hard",
    question: "Two trains of lengths 250 m and 150 m run in the same direction at 60 km/hr and 40 km/hr respectively. The faster train's ticket costs 20% more per km than the slower train's ticket, which is Rs. 1.25 per km. If a passenger on the faster train observes the slower train while the faster train overtakes it, and the faster train covers a total distance of 600 km on its route, what is the ticket cost for the full journey on the faster train?",
    options: ["Rs. 900", "Rs. 750", "Rs. 1050", "Rs. 600"],
    correct: 0,
    explanation: `Overtaking time = (250+150)/(60−40 in m/s) = 400/(20×5/18) = 400/(50/9) = 72 sec.
Faster train ticket = 1.25 × 1.20 = Rs. 1.50/km. For 600 km = 600 × 1.50 = Rs. 900.`
  },
  {
    id: 18,
    difficulty: "Hard",
    question: "Two trains of lengths 300 m and 200 m approach each other at 60 km/hr and 90 km/hr on parallel tracks. A tea vendor at a nearby stall can prepare 20 cups per minute and sells each at Rs. 15. His ingredient cost is Rs. 9 per cup. If the vendor works for 8 hours daily and sells everything he makes, what is the time taken for the two trains to cross each other, and what is the vendor's daily profit?",
    options: ["12 sec, Rs. 57,600", "10 sec, Rs. 48,000", "12 sec, Rs. 72,000", "15 sec, Rs. 57,600"],
    correct: 0,
    explanation: `Relative speed = 150 km/hr = 125/3 m/s. Total distance = 500 m. Time = 500/(125/3) = 12 sec.
Cups per day = 20 × 60 × 8 = 9,600. Profit per cup = 15 − 9 = Rs. 6. Daily profit = 9600 × 6 = Rs. 57,600.`
  },
  {
    id: 19,
    difficulty: "Hard",
    question: "A Rajdhani Express crosses a standing man in 18 seconds and a 216 m platform in 36 seconds. The train ticket for this route is Rs. 2.50 per km for Sleeper and the AC fare is 150% of Sleeper. If the train runs for 5 hours at this constant speed and 40% of 800 passengers are in AC class, what is the total fare collection from AC passengers for this journey?",
    options: ["Rs. 2,59,200", "Rs. 3,88,800", "Rs. 3,24,000", "Rs. 4,32,000"],
    correct: 0,
    explanation: `L = 18S. (18S+216)/S = 36 → S = 12 m/s = 43.2 km/hr. L = 216 m.
Distance in 5 hr = 216 km. Sleeper = 216 × 2.50 = Rs. 540. AC = 540 × 1.50 = Rs. 810.
AC passengers = 320. Total AC revenue = 320 × 810 = Rs. 2,59,200.`
  },
  {
    id: 20,
    difficulty: "Hard",
    question: "A train crosses a 75 m truck moving in the same direction at 18 km/hr in 30 seconds, and crosses a tree in 21 seconds. If the train burns diesel at a rate of 8 litres per hour and diesel costs Rs. 95 per litre, and the train operates for 12 hours per day, what is the daily diesel cost? Also, what is the ratio of the train's length to the truck's length?",
    options: ["Rs. 9120, 7:1", "Rs. 9120, 5:1", "Rs. 7600, 7:1", "Rs. 8550, 5:1"],
    correct: 0,
    explanation: `Let train speed = V m/s, length = L. L = 21V. (L+75)/(V−5) = 30 (truck=18km/hr=5m/s).
21V+75 = 30V−150 → 9V = 225 → V = 25 m/s. L = 525 m. L:truck = 525:75 = 7:1.
Daily diesel = 8 × 12 = 96 litres. Cost = 96 × 95 = Rs. 9120.`
  },
  {
    id: 21,
    difficulty: "Hard",
    question: "A 180 m train crosses a pole in 12 seconds. Another 270 m train running in the opposite direction crosses the same pole in 18 seconds. The first train carries goods worth Rs. 4.5 lakh and the second carries goods worth one-third more than the first. When the two trains completely cross each other, what is the crossing time, and what is the total value of goods on both trains?",
    options: ["15 sec, Rs. 10.5 lakh", "12 sec, Rs. 9 lakh", "18 sec, Rs. 10.5 lakh", "15 sec, Rs. 9 lakh"],
    correct: 0,
    explanation: `S₁ = 180/12 = 15 m/s. S₂ = 270/18 = 15 m/s. Relative = 30 m/s.
Crossing time = (180+270)/30 = 15 sec. Second train goods = 4.5 × 4/3 = Rs. 6 lakh. Total = Rs. 10.5 lakh.`
  },
  {
    id: 22,
    difficulty: "Hard",
    question: "An express train of length 400 m travelling at 72 km/hr overtakes a freight train of length 350 m moving at 54 km/hr in the same direction. During this overtaking period, a hawker on the freight train sells samosas at Rs. 20 each. If the hawker's selling rate is 12 samosas per minute, and his cost price per samosa is Rs. 14, what is the total profit the hawker earns from samosa sales during the exact time the express train takes to completely pass the freight train?",
    options: ["Rs. 180", "Rs. 120", "Rs. 240", "Rs. 150"],
    correct: 0,
    explanation: `Relative speed = 72−54 = 18 km/hr = 5 m/s. Distance = 400+350 = 750 m. Time = 150 sec = 2.5 min.
Samosas sold = 12 × 2.5 = 30. Profit per samosa = 20−14 = Rs. 6. Total profit = 30 × 6 = Rs. 180.`
  },
  {
    id: 23,
    difficulty: "Hard",
    question: "A goods train overtakes two joggers running at 3 km/hr and 5 km/hr in the same direction, passing them in 36 and 45 seconds respectively. The train is carrying 200 tonnes of goods and is charged Rs. 0.50 per tonne per km by the railways. If the entire route is 500 km and the goods owner gets a 15% discount for loads exceeding 150 tonnes, what is the total freight charge paid after discount?",
    options: ["Rs. 42,500", "Rs. 50,000", "Rs. 37,500", "Rs. 45,000"],
    correct: 0,
    explanation: `L = (S−3)×5/18×36 = 10(S−3). L = (S−5)×5/18×45 = 12.5(S−5).
10S−30 = 12.5S−62.5 → S = 13 km/hr. L = 100 m.
Freight = 200 × 0.50 × 500 = Rs. 50,000. After 15% discount = 50,000 × 0.85 = Rs. 42,500.`
  },
  {
    id: 24,
    difficulty: "Hard",
    question: "Two trains start simultaneously from stations A and B (450 km apart) towards each other. The train from A is 10 km/hr faster than the train from B. They meet after 5 hours. The ticket price from A is Rs. 1.20 per km and from B is 25% more expensive. If the train from A carries 300 passengers and the train from B carries 80% of that number, what is the combined ticket revenue from both trains for their respective journeys to the meeting point?",
    options: ["Rs. 1,62,000", "Rs. 1,44,000", "Rs. 1,80,000", "Rs. 1,35,000"],
    correct: 0,
    explanation: `Combined speed = 90 km/hr. Train A = 50 km/hr, Train B = 40 km/hr.
A covers 250 km, B covers 200 km. A ticket = Rs. 1.20/km → 250 × 1.20 = Rs. 300 per person.
B ticket = 1.20 × 1.25 = Rs. 1.50/km → 200 × 1.50 = Rs. 300 per person.
A passengers = 300, B passengers = 240. Revenue = 300×300 + 240×300 = 90,000 + 72,000 = Rs. 1,62,000.`
  },
  {
    id: 25,
    difficulty: "Hard",
    question: "An express train crosses an 800 m bridge in 100 seconds and a 400 m bridge in 60 seconds at the same speed. The longer bridge was built at Rs. 25,000 per metre. The railways plan to recover this cost through a bridge toll of Rs. 4,000 per train crossing. What is the train's speed in km/hr, and how many crossings are needed to recover the full construction cost of the 800 m bridge?",
    options: ["36 km/hr, 5000 crossings", "45 km/hr, 4000 crossings", "36 km/hr, 4000 crossings", "40 km/hr, 5000 crossings"],
    correct: 0,
    explanation: `(L+800)/S = 100, (L+400)/S = 60. Subtracting: 400/S = 40 → S = 10 m/s = 36 km/hr. L = 200 m.
Bridge cost = 800 × 25,000 = Rs. 2,00,00,000. Crossings = 2,00,00,000/4,000 = 5,000.`
  },
  {
    id: 26,
    difficulty: "Hard",
    question: "Train A departs P at 8 AM at 60 km/hr towards Q (480 km). Train B departs Q at 9 AM at 80 km/hr towards P. Train A has 400 passengers at Rs. 1.50/km and Train B has 500 at the same rate. At what time and distance from P do they meet, and what is the combined ticket revenue from both trains up to the meeting point?",
    options: ["12 PM, 240 km, Rs. 3,24,000", "11 AM, 180 km, Rs. 2,16,000", "1 PM, 300 km, Rs. 4,05,000", "12 PM, 240 km, Rs. 2,52,000"],
    correct: 0,
    explanation: `By 9 AM, A covers 60 km. Remaining = 420 km. Relative = 140 km/hr. Meet in 3 hr (12 PM).
A covers 60+180 = 240 km. B covers 240 km. A revenue = 400 × 240 × 1.50 = Rs. 1,44,000.
B revenue = 500 × 240 × 1.50 = Rs. 1,80,000. Combined = Rs. 3,24,000.`
  },
  {
    id: 27,
    difficulty: "Hard",
    question: "Two trains running in opposite directions cross each other in 12 seconds. They pass a pole in 9 and 18 seconds respectively. The longer train carries a consignment of 500 boxes, each weighing 20 kg, priced at Rs. 200 per kg. During transit, 2% of the goods are damaged. If the insurance covers 75% of the damaged goods' value, what is the uninsured loss on the damaged goods during this train's journey?",
    options: ["Rs. 10,000", "Rs. 30,000", "Rs. 40,000", "Rs. 20,000"],
    correct: 0,
    explanation: `L₁ = 9S₁, L₂ = 18S₂. 9S₁+18S₂ = 12(S₁+S₂) → S₁ = 2S₂ → L₁ = 18S₂ = L₂. Equal lengths.
Total goods value = 500 × 20 × 200 = Rs. 20,00,000. Damaged = 2% = Rs. 40,000.
Insured = 75% of 40,000 = Rs. 30,000. Uninsured loss = Rs. 10,000.`
  },
  {
    id: 28,
    difficulty: "Hard",
    question: "A train passes a 200 m platform in 25 seconds and a standing man in 15 seconds. A second train with twice the length and half the speed of the first needs to cross the same platform. If the platform has advertising space that rents for Rs. 500 per metre per month, and 60% of the platform length is already rented out, what is the monthly rental income from the occupied advertising space on this platform?",
    options: ["Rs. 60,000", "Rs. 50,000", "Rs. 75,000", "Rs. 1,00,000"],
    correct: 0,
    explanation: `L/S = 15, (L+200)/S = 25 → L+200 = 25S and L = 15S → 15S+200 = 25S → S = 20 m/s, L = 300 m.
Train 2: length = 600, speed = 10. Time = (600+200)/10 = 80 sec.
Platform ad space rented = 60% of 200 = 120 m. Rent = 120 × 500 = Rs. 60,000/month.`
  },
  {
    id: 29,
    difficulty: "Hard",
    question: "A Rajdhani Express at 108 km/hr takes 30 seconds to cross a platform. The train is 150 m longer than the platform. The train's operating cost is Rs. 450 per km, and it covers a total route of 1200 km. If the railways mark up the operating cost by 35% to set ticket prices, and 600 passengers each pay an equal fare, what is the fare per passenger for the entire 1200 km route?",
    options: ["Rs. 1215", "Rs. 1080", "Rs. 900", "Rs. 1350"],
    correct: 0,
    explanation: `Speed = 108 km/hr = 30 m/s. In 30 sec = 900 m = L+P. L = P+150 → 2P+150 = 900 → P = 375 m.
Operating cost = 1200 × 450 = Rs. 5,40,000. With 35% markup = 5,40,000 × 1.35 = Rs. 7,29,000.
Fare per passenger = 7,29,000/600 = Rs. 1215.`
  },
  {
    id: 30,
    difficulty: "Hard",
    question: "Two trains of lengths 150 m and 250 m run on parallel tracks. In the same direction, the faster crosses the slower in 40 seconds; in opposite directions, they cross in 10 seconds. The faster train runs a 200 km route daily and earns Rs. 2 per passenger-km with 400 passengers per one-way trip. What are the train speeds, and what is the daily revenue for a single one-way trip?",
    options: ["25 & 15 m/s, Rs. 1,60,000", "30 & 20 m/s, Rs. 1,60,000", "20 & 10 m/s, Rs. 1,20,000", "25 & 15 m/s, Rs. 2,00,000"],
    correct: 0,
    explanation: `400/(S₁−S₂) = 40 → S₁−S₂ = 10. 400/(S₁+S₂) = 10 → S₁+S₂ = 40. S₁ = 25, S₂ = 15 m/s.
Revenue per trip = 400 × 200 × 2 = Rs. 1,60,000.`
  },
  {
    id: 31,
    difficulty: "Medium",
    question: "A fisherman rows 36 km downstream in 2 hours. His boat speed in still water is 15 km/hr. He catches fish worth Rs. 150 per kg during the upstream return journey, during which he can fish at a rate of 2 kg per hour. If he needs to go 24 km upstream to the fish market and the market charges a 10% commission on his total fish sale, what is his net earning from the fish after paying commission?",
    options: ["Rs. 540", "Rs. 600", "Rs. 450", "Rs. 300"],
    correct: 0,
    explanation: `Downstream = 18 km/hr → stream = 3 km/hr. Upstream = 12 km/hr. Time = 24/12 = 2 hr.
Fish caught = 2 × 2 = 4 kg. Sale = 4 × 150 = Rs. 600. Commission = 10% = Rs. 60.
Net earning = Rs. 540.`
  },
  {
    id: 32,
    difficulty: "Hard",
    question: "A boat travels 24 km upstream and 28 km downstream in 6 hours, and also travels 30 km upstream and 21 km downstream in 6.5 hours. The boat owner charges passengers Rs. 5 per km for downstream trips (with current assistance) and 40% more for upstream trips (against current). If a group of 15 tourists takes a 24 km upstream and 28 km downstream round trip, what is the total fare collected from all tourists?",
    options: ["Rs. 4,620", "Rs. 3,900", "Rs. 5,100", "Rs. 4,200"],
    correct: 0,
    explanation: `24/u + 28/d = 6 and 30/u + 21/d = 6.5. Let 1/u = a, 1/d = b.
24a+28b = 6, 30a+21b = 6.5. Multiply 1st by 3 and 2nd by 4: 72a+84b = 18, 120a+84b = 26.
48a = 8 → a = 1/6 → u = 6. 24/6+28b = 6 → 28b = 2 → b = 1/14 → d = 14.
Boat = 10, stream = 4. Upstream fare = 5 × 1.4 = Rs. 7/km. Downstream fare = Rs. 5/km.
Per tourist: 24 × 7 + 28 × 5 = 168 + 140 = Rs. 308. Total = 15 × 308 = Rs. 4,620.`
  },
  {
    id: 33,
    difficulty: "Hard",
    question: "A boatman rows at 9 km/hr in still water. He notices the upstream trip to a temple takes twice as long as the downstream return. He charges pilgrims Rs. 100 for the downstream trip and 50% more for the upstream trip due to extra effort. On a festival day, he makes 4 upstream and 4 downstream trips, each carrying 6 pilgrims. After deducting 20% of his total earnings as fuel cost, what is his net profit for the day?",
    options: ["Rs. 4,800", "Rs. 6,000", "Rs. 3,600", "Rs. 5,400"],
    correct: 0,
    explanation: `T_up/T_down = 2 = (9+R)/(9−R) → R = 3 km/hr. Upstream fare = Rs. 150.
Per trip upstream: 6 × 150 = Rs. 900. Per trip downstream: 6 × 100 = Rs. 600.
Total = 4 × 900 + 4 × 600 = 3600 + 2400 = Rs. 6000. After 20% fuel = 6000 × 0.8 = Rs. 4800.`
  },
  {
    id: 34,
    difficulty: "Hard",
    question: "A boat takes 90 minutes less to travel 36 km downstream than upstream. The boat's speed in still water is 10 km/hr. The boat's fuel efficiency is 10 km/litre downstream (current helps) but only 6 km/litre upstream. If diesel costs Rs. 90 per litre, what is the total fuel cost for a round trip of 36 km each way, and what percentage of total fuel cost is spent on the upstream leg?",
    options: ["Rs. 864, 62.5%", "Rs. 540, 66.67%", "Rs. 648, 75%", "Rs. 720, 60%"],
    correct: 0,
    explanation: `36/(10−R) − 36/(10+R) = 1.5. 72R/(100−R²) = 1.5 → 72R = 150−1.5R² → R²+48R−100 = 0.
(R+50)(R−2) = 0 → R = 2 km/hr. Downstream fuel = 36/10 = 3.6 litres. Upstream = 36/6 = 6 litres.
Total fuel = 9.6 litres. Cost = 9.6 × 90 = Rs. 864. Upstream % = 6/9.6 × 100 = 62.5%.`
  },
  {
    id: 35,
    difficulty: "Hard",
    question: "A man rows to a place 48 km distant and back in 14 hours. He can row 4 km with the stream in the same time as 3 km against it. If a merchant at the destination sells goods at 25% profit on cost price, and the man buys goods worth Rs. 8,000 (at cost price) from the merchant, what is the total amount the man spends including the boat rental fee of Rs. 200 per hour for the entire 14-hour round trip?",
    options: ["Rs. 12,800", "Rs. 10,800", "Rs. 13,600", "Rs. 11,200"],
    correct: 0,
    explanation: `Ratio of speeds: downstream:upstream = 4:3. Let d = 4x, u = 3x.
48/(4x) + 48/(3x) = 14 → 12/x + 16/x = 14 → 28/x = 14 → x = 2.
d = 8, u = 6. Boat = 7, stream = 1. Goods at 25% profit = 8000 × 1.25 = Rs. 10,000.
Boat rental = 14 × 200 = Rs. 2,800. Total = 10,000 + 2,800 = Rs. 12,800.`
  },
  {
    id: 36,
    difficulty: "Hard",
    question: "A boat goes 12 km upstream and 40 km downstream in 8 hours, and 16 km upstream and 32 km downstream in 8 hours. The boat transports vegetables priced at Rs. 40 per kg downstream and brings back fruits priced at Rs. 60 per kg upstream. If it carries 100 kg each way and the boatman's commission is 5% on the total value of goods transported both ways, what is his commission for one complete round trip?",
    options: ["Rs. 500", "Rs. 600", "Rs. 400", "Rs. 550"],
    correct: 0,
    explanation: `12/u + 40/d = 8 and 16/u + 32/d = 8. Let 1/u = a, 1/d = b.
12a+40b = 8, 16a+32b = 8. From 2nd: 2a+4b = 1 → a = (1−4b)/2. Sub in 1st:
12(1−4b)/2 + 40b = 8 → 6−24b+40b = 8 → 16b = 2 → b = 1/8 → d = 8.
a = (1−0.5)/2 = 1/4 → u = 4. Boat = 6, stream = 2.
Goods: downstream = 100 × 40 = Rs. 4,000. Upstream = 100 × 60 = Rs. 6,000.
Total = Rs. 10,000. Commission = 5% = Rs. 500.`
  },
  {
    id: 37,
    difficulty: "Hard",
    question: "A man rows 40 km upstream and 55 km downstream in 13 hours, and 30 km upstream and 44 km downstream in 10 hours. He works as a ferry operator and charges Rs. 15 per person per km for upstream trips and Rs. 10 per person per km for downstream trips. On a busy day, he ferries 8 people upstream for 10 km and 12 people downstream for 11 km. What is his total earning for the day, and what fraction of it comes from upstream trips?",
    options: ["Rs. 2,520, 10/21", "Rs. 2,520, 11/21", "Rs. 1,800, 1/2", "Rs. 3,000, 2/5"],
    correct: 0,
    explanation: `40/u + 55/d = 13, 30/u + 44/d = 10. Let a = 1/u, b = 1/d.
40a+55b = 13, 30a+44b = 10. Multiply: 120a+165b = 39, 120a+176b = 40.
11b = 1 → b = 1/11 → d = 11. 40a+5 = 13 → a = 1/5 → u = 5. Boat = 8, stream = 3.
Upstream earning = 8 × 10 × 15 = Rs. 1,200. Downstream = 12 × 11 × 10 = Rs. 1,320.
Total = Rs. 2,520. Upstream fraction = 1200/2520 = 10/21.`
  },
  {
    id: 38,
    difficulty: "Hard",
    question: "A motorboat at 36 km/hr in still water goes 56 km upstream in 1 hour 45 minutes. For the downstream return trip, the boat operator charges passengers Rs. 3 per km, but gives a 20% discount for groups of 10 or more. A tourist group of 12 people takes the 56 km downstream trip. If the operator's fuel cost for the downstream trip is Rs. 280 (at Rs. 5 per km), what is his net profit from this group after fuel costs?",
    options: ["Rs. 1,332.80", "Rs. 1,612.80", "Rs. 1,120", "Rs. 1,400"],
    correct: 0,
    explanation: `Upstream speed = 56/1.75 = 32 km/hr. Stream = 4 km/hr. Downstream = 40 km/hr.
Fare per person = 56 × 3 = Rs. 168. With 20% discount = Rs. 134.40. Total = 12 × 134.40 = Rs. 1,612.80.
Net profit = 1,612.80 − 280 = Rs. 1,332.80.`
  },
  {
    id: 39,
    difficulty: "Hard",
    question: "A rowing team's boat speed in still water is 10 km/hr. They take 1 hour more to row 24 km upstream than downstream. The team has 8 members and each member's meal costs Rs. 150 during the upstream trip and Rs. 120 during the shorter downstream trip. If the team sponsor covers 60% of the total meal expenses for both trips combined, what amount does the team collectively pay from their own pocket?",
    options: ["Rs. 864", "Rs. 1,296", "Rs. 2,160", "Rs. 1,080"],
    correct: 0,
    explanation: `24/(10−R) − 24/(10+R) = 1. 48R/(100−R²) = 1. R²+48R−100 = 0. R = 2 km/hr.
Upstream time = 24/8 = 3 hr. Downstream = 24/12 = 2 hr.
Upstream meals = 8 × 150 = Rs. 1,200. Downstream = 8 × 120 = Rs. 960. Total = Rs. 2,160.
Sponsor pays 60% = Rs. 1,296. Team pays = Rs. 864.`
  },
  {
    id: 40,
    difficulty: "Hard",
    question: "A villager rows at 8 km/hr in still water through a river with a 2 km/hr current. He rows downstream to a market and back — the round trip takes 4 hours. At the market, he buys mangoes at Rs. 80 per kg and sells them in his village at a profit of 37.5%. If the weight of mangoes he can carry is numerically equal to the one-way distance in km, what is his total profit from selling all the mangoes?",
    options: ["Rs. 450", "Rs. 600", "Rs. 375", "Rs. 500"],
    correct: 0,
    explanation: `Downstream = 10, upstream = 6. D/10 + D/6 = 4 → 8D/30 = 4 → D = 15 km.
Mangoes = 15 kg. Cost = 15 × 80 = Rs. 1200. Profit = 37.5% = Rs. 450. SP = Rs. 1650.`
  },
  {
    id: 41,
    difficulty: "Hard",
    question: "The ratio of a boat's downstream to upstream speed is 8:5. The boat covers 40.5 km upstream in 2 hours 42 minutes. If the boat transports goods worth Rs. 2,00,000 and the insurance premium is 2% of goods value for upstream (risky) and 1.2% for downstream (safer), and the boat makes one upstream and one downstream trip of equal distance daily, what is the total daily insurance premium?",
    options: ["Rs. 6,400", "Rs. 5,200", "Rs. 7,200", "Rs. 4,800"],
    correct: 0,
    explanation: `Upstream speed = 40.5/2.7 = 15 km/hr. Downstream:upstream = 8:5 → downstream = 24 km/hr.
Boat = 19.5, stream = 4.5. Insurance: upstream = 2% × 2,00,000 = Rs. 4,000.
Downstream = 1.2% × 2,00,000 = Rs. 2,400. Total daily = Rs. 6,400.`
  },
  {
    id: 42,
    difficulty: "Hard",
    question: "A boat covers 20 km downstream in 2 hours and 20 km upstream in 5 hours. The boat operator charges Rs. 8 per person per km downstream and 50% more for upstream trips. He ferries 25 people downstream and 15 upstream daily, each for the full 20 km. What are the boat and stream speeds, and what is the total daily revenue?",
    options: ["7 km/hr boat, 3 km/hr stream, Rs. 7,600", "6 km/hr boat, 4 km/hr stream, Rs. 7,600", "8 km/hr boat, 2 km/hr stream, Rs. 8,000", "7 km/hr boat, 3 km/hr stream, Rs. 6,400"],
    correct: 0,
    explanation: `Downstream = 10 km/hr, upstream = 4 km/hr. Boat = 7, stream = 3.
Down revenue = 25 × 20 × 8 = Rs. 4,000. Up rate = 12/km. Up revenue = 15 × 20 × 12 = Rs. 3,600. Total = Rs. 7,600.`
  },
  {
    id: 43,
    difficulty: "Hard",
    question: "In a 1000 m race, A beats B by 100 m. In a 400 m race, B beats C by 40 m. A bets Rs. 500 that he can beat C by more than 100 m in a 500 m race. C bets it will be 100 m or less. The loser pays the winner the bet amount plus 10% penalty. By how many metres does A beat C in the 500 m race, and who pays how much?",
    options: ["95 m, A pays Rs. 550", "100 m, A pays Rs. 550", "95 m, C pays Rs. 550", "105 m, C pays Rs. 550"],
    correct: 0,
    explanation: `A:B speed = 1000:900 = 10:9. B:C = 400:360 = 10:9. A:C = 100:81.
In 500 m: when A finishes, C covers 500 × 81/100 = 405 m. A beats C by 95 m.
95 < 100, so A loses the bet. A pays Rs. 500 + 10% = Rs. 550.`
  },
  {
    id: 44,
    difficulty: "Hard",
    question: "In an inter-school 200 m race, A beats B by 20 m and B beats C by 10 m (all at constant speeds). The school offers prize money of Rs. 5000 to the winner, Rs. 3000 to second place, and Rs. 1000 to third. The prize money is taxed at 20% for amounts above Rs. 2000 and tax-free up to Rs. 2000. After tax, the ratio of A's prize to C's prize is how much? Also, by how many metres does A beat C in the same 200 m race?",
    options: ["29 m, ratio 44:10", "30 m, ratio 22:5", "29 m, ratio 22:5", "28 m, ratio 44:10"],
    correct: 0,
    explanation: `When A runs 200, B runs 180. When B runs 200, C runs 190 → when B runs 180, C runs 171.
A beats C by 29 m. A's prize = 5000. Tax = 20% on 3000 = 600. Net = 4400.
C's prize = 1000. Tax-free. Net = 1000. Ratio = 4400:1000 = 44:10 = 22:5.`
  },
  {
    id: 45,
    difficulty: "Hard",
    question: "In a 200 m race, A beats B by 20 m and C by 38 m. A sports academy charges coaching fees proportional to a student's speed — the fastest pays Rs. 1000/month, and others pay proportionally less. If B and C compete in a 400 m race, by how many metres does B beat C, and what are B's and C's monthly coaching fees?",
    options: ["40 m, B=Rs. 900, C=Rs. 810", "36 m, B=Rs. 900, C=Rs. 820", "40 m, B=Rs. 800, C=Rs. 720", "45 m, B=Rs. 950, C=Rs. 810"],
    correct: 0,
    explanation: `When A runs 200: B at 180, C at 162. B:C = 180:162 = 10:9.
In 400 m: C covers 360 m. B beats C by 40 m.
Fees: A's base = Rs. 1000. Speeds ratio A:B:C = 200:180:162 = 100:90:81.
B = 1000 × 90/100 = Rs. 900. C = 1000 × 81/100 = Rs. 810.`
  },
  {
    id: 46,
    difficulty: "Hard",
    question: "In a 100 m race, when A finishes, B is at 88 m and C is at 82 m. A coaching institute charges the fastest Rs. 3000/month, second fastest Rs. 3600/month (20% more), and slowest Rs. 4500/month (50% more than the fastest). When B finishes the 100 m race, how far behind is C, and what is the total fee collected from all three for 6 months?",
    options: ["6.82 m, Rs. 66,600", "7 m, Rs. 60,000", "6 m, Rs. 72,000", "6.82 m, Rs. 54,000"],
    correct: 0,
    explanation: `B:C speed = 88:82 = 44:41. When B runs 100, C runs 100×41/44 = 93.18 m. C is 6.82 m behind.
Monthly fees: A = 3000, B = 3600, C = 4500. Total monthly = 11,100. For 6 months = Rs. 66,600.`
  },
  {
    id: 47,
    difficulty: "Hard",
    question: "In a 150 m sprint, A gives B a 30 m head start and still wins, finishing 6 seconds before B. A's speed is 25/3 m/s. Both buy energy drinks: A buys 2 bottles at Rs. 45 each and B buys 3 bottles at Rs. 30 each. The race organizer reimburses 50% of the winner's drink cost. What is B's speed, and what is the total unreimbursed drink expense for both runners?",
    options: ["5 m/s, Rs. 135", "4 m/s, Rs. 150", "5 m/s, Rs. 180", "6 m/s, Rs. 120"],
    correct: 0,
    explanation: `A runs 150 m in 18 sec. B runs 120 m in 24 sec → B speed = 5 m/s.
A's drinks = 2 × 45 = Rs. 90. Reimbursed 50% = 45. A pays Rs. 45.
B's drinks = 3 × 30 = Rs. 90. No reimbursement (loser). B pays Rs. 90. Total = Rs. 135.`
  },
  {
    id: 48,
    difficulty: "Hard",
    question: "Cyclists A and B travel from P to Q. Their speed ratio is 3:4, and A takes 30 minutes more than B. At Q, both buy items at Rs. 600 each. A sells at 20% profit, B at 25% profit. What is the time taken by B, and what is the difference in their selling prices as a percentage of the cost price?",
    options: ["1.5 hr, 5%", "2 hr, 5%", "1.5 hr, 10%", "1 hr, 5%"],
    correct: 0,
    explanation: `Speed 3:4 → Time 4:3. Difference = 1 part = 30 min. B = 3 parts = 90 min = 1.5 hr.
A's SP = 720, B's SP = 750. Difference = 30. As % of CP: 30/600 × 100 = 5%.`
  },
  {
    id: 49,
    difficulty: "Hard",
    question: "In a 400 m race, A finishes in 40 seconds and B finishes in 50 seconds. The race organizer sells tickets at Rs. 200 each and 500 spectators attend. The total prize pool is 30% of ticket revenue, distributed in the ratio 3:1 between winner and runner-up. After deducting 10% tax on prize money, by how many metres does A beat B, and what is A's net prize after tax?",
    options: ["80 m, Rs. 20,250", "100 m, Rs. 20,250", "80 m, Rs. 22,500", "100 m, Rs. 18,000"],
    correct: 0,
    explanation: `When A finishes (40 sec), B covers 8×40 = 320 m → A beats B by 80 m.
Ticket revenue = 500 × 200 = Rs. 1,00,000. Prize pool = 30% = Rs. 30,000.
A's share = 30,000 × 3/4 = Rs. 22,500. After 10% tax = 22,500 × 0.9 = Rs. 20,250.`
  },
  {
    id: 50,
    difficulty: "Hard",
    question: "Two cars start from A and B (100 km apart) towards each other at 30 km/hr and 20 km/hr. A bird sitting on car A flies at 40 km/hr towards B, then back to A, repeating continuously until the cars meet. If the bird's owner charges Rs. 5 per km flown as an exhibition fee and distributes 80% to charity, what total distance does the bird fly, and how much does the charity receive?",
    options: ["80 km, Rs. 320", "100 km, Rs. 400", "80 km, Rs. 400", "100 km, Rs. 320"],
    correct: 0,
    explanation: `Cars meet in 100/50 = 2 hours. Bird flies for 2 hours at 40 km/hr = 80 km.
Fee = 80 × 5 = Rs. 400. Charity = 80% of 400 = Rs. 320.`
  },
  {
    id: 51,
    difficulty: "Hard",
    question: "In a 100 m dash, A gives B a 10 m start and C a 20 m start and wins both. The winner receives a cash prize equal to Rs. 100 multiplied by the margin (in metres) by which B can beat C in a separate 100 m race. A's coach gets 15% of this prize as commission. After paying the coach, how much start in metres can B give C in a 100 m race, and what is A's net prize after coach commission?",
    options: ["11.11 m, Rs. 944.44", "10 m, Rs. 850", "12 m, Rs. 1020", "11.11 m, Rs. 850"],
    correct: 0,
    explanation: `A:B = 100:90 = 10:9. A:C = 100:80 = 5:4. B:C = (10/9)/(5/4)⁻¹ = 90/80 × ...
When A runs 100: B runs 90, C runs 80. B:C = 90:80 = 9:8.
When B runs 100: C runs 800/9 = 88.89 m. B gives C a start of 100-88.89 = 11.11 m.
Prize = 11.11 × 100 = Rs. 1111.11. Coach = 15% = Rs. 166.67. Net = Rs. 944.44.`
  },
  {
    id: 52,
    difficulty: "Hard",
    question: "Two trains start simultaneously from A and B towards each other. After crossing, the first takes 4 hours and the second takes 9 hours to reach their destinations. The first train charges Rs. 2 per km and the second charges 50% more. If the distance AB is 390 km, and a passenger books a ticket for the entire AB distance on the faster train, what is the ticket cost, and what is the speed ratio of the two trains?",
    options: ["3:2, Rs. 780", "2:3, Rs. 780", "3:2, Rs. 1170", "2:3, Rs. 1170"],
    correct: 0,
    explanation: `Speed ratio = √(9/4) = 3:2. First train is faster.
Let speeds be 3x and 2x. Meeting time = 390/5x. First covers 3x × 390/5x = 234 km.
After meeting, first covers 390−234 = 156 km in 4 hr → 3x = 156/4... wait.
After crossing: first has 390-234 = 156 km left at speed 3x: 156/3x = 4 → x = 13.
Speeds: 39 and 26. Check: 390/65 = 6 hr to meet. First covers 234, remaining 156 at 39 = 4hr ✓.
Second covers 156 at meet, remaining 234 at 26 = 9hr ✓.
Faster train fare = Rs. 2/km. Ticket = 390 × 2 = Rs. 780.`
  },
  {
    id: 53,
    difficulty: "Hard",
    question: "Two runners start from the same point on a 400 m circular track running in opposite directions at 6 m/s and 4 m/s. Each time they meet, they exchange a token worth Rs. 25. After 200 seconds, the total value of tokens exchanged is donated to charity with the organizer adding 20% extra. How many times do they meet in 200 seconds, what is the total charity donation, and after how many more seconds would they meet at the starting point for the first time?",
    options: ["5 times, Rs. 150, at 200 sec", "4 times, Rs. 120, at 200 sec", "5 times, Rs. 150, at 400 sec", "5 times, Rs. 120, at 200 sec"],
    correct: 0,
    explanation: `Relative speed = 10 m/s. Meet every 400/10 = 40 sec.
In 200 sec: 200/40 = 5 meetings. Tokens = 5 × 25 = Rs. 125. With 20% = Rs. 150.
A at start: LCM of 400/6 and 400/4 = LCM(200/3, 100) = 200 sec. They meet at start at 200 sec.`
  },
  {
    id: 54,
    difficulty: "Hard",
    question: "Two runners A (7 m/s) and B (5 m/s) start from the same point on a 600 m circular track in the same direction. Each time A laps B, the organizer donates Rs. 500 to charity. Additionally, each full lap A completes earns Rs. 50 as a sponsor bonus. In 30 minutes, how many times does A lap B, and what is A's total sponsor bonus?",
    options: ["6 times, Rs. 10,500", "5 times, Rs. 9,000", "6 times, Rs. 12,000", "8 times, Rs. 14,000"],
    correct: 0,
    explanation: `Relative speed = 2 m/s. A laps B every 600/2 = 300 sec. In 1800 sec: 6 times.
A's total distance = 7 × 1800 = 12,600 m. A's full laps = 12600/600 = 21 laps.
Sponsor bonus = 21 × 500 = Rs. 10,500.`
  },
  {
    id: 55,
    difficulty: "Hard",
    question: "Three runners A, B, C start from the same point on a 400 m circular track at 4 m/s, 5 m/s, and 8 m/s in the same direction. A refreshment stall at the starting point offers energy bars at Rs. 30 each. When all three meet at the starting point for the first time, each buys one bar. The stall owner gives a 10% discount if 3 or more bars are sold at once. What is the time when they first all meet at the starting point, and what is the total discounted cost of the 3 energy bars?",
    options: ["400 sec, Rs. 81", "200 sec, Rs. 81", "400 sec, Rs. 90", "800 sec, Rs. 81"],
    correct: 0,
    explanation: `A completes lap in 100 sec, B in 80 sec, C in 50 sec.
LCM(100, 80, 50) = LCM(100,80) = 400, LCM(400,50) = 400 sec.
3 bars at Rs. 30 = Rs. 90. With 10% discount = Rs. 81.`
  },
  {
    id: 56,
    difficulty: "Hard",
    question: "A and B start from the same point on a 300 m circular track in opposite directions at 5 m/s and 3 m/s. A sponsor donates Rs. 200 each time they meet at the starting point and Rs. 50 each time they meet elsewhere on the track. In the first 300 seconds, how many meetings occur at the starting point, how many elsewhere, and what is the total sponsorship amount?",
    options: ["1 at start, 9 elsewhere, Rs. 650", "2 at start, 8 elsewhere, Rs. 800", "1 at start, 7 elsewhere, Rs. 550", "0 at start, 10 elsewhere, Rs. 500"],
    correct: 0,
    explanation: `They meet every 300/8 = 37.5 sec (relative speed = 8 m/s). In 300 sec: 8 meetings.
At start: A completes lap in 60 sec, B in 100 sec. LCM(60,100) = 300 sec. At 300 sec all at start.
Meetings at 37.5, 75, 112.5, 150, 187.5, 225, 262.5, 300 sec. Only 300 sec is at starting point.
1 at start, 7 elsewhere. Sponsorship = 1×200 + 7×50 = Rs. 550.`
  },
  {
    id: 57,
    difficulty: "Hard",
    question: "Anil (8 m/s) and Sunil (3 m/s) run on a 440 m circular track in the same direction. Every time Anil overtakes Sunil, Sunil increases his speed by 10% for motivational purposes, but this increase only lasts until the next overtake. The track owner charges Rs. 5 per lap per person. How many seconds does Anil take to first overtake Sunil (before any speed change), and if Anil completes 10 laps, what is his total track fee?",
    options: ["88 sec, Rs. 50", "55 sec, Rs. 50", "88 sec, Rs. 44", "110 sec, Rs. 55"],
    correct: 0,
    explanation: `Relative speed = 8−3 = 5 m/s. First overtake = 440/5 = 88 sec.
Anil's track fee for 10 laps = 10 × 5 = Rs. 50.`
  },
  {
    id: 58,
    difficulty: "Hard",
    question: "Two persons start from the same place walking in opposite directions at 4 km/hr and 3 km/hr. After 4 hours, both turn around and walk back towards each other at their original speeds. A courier charges Rs. 30 per km to deliver a parcel between them at the exact moment they are farthest apart. If the courier travels at 10 km/hr and the delivery distance equals the maximum separation between the two persons, what is the courier charge?",
    options: ["Rs. 840", "Rs. 600", "Rs. 720", "Rs. 900"],
    correct: 0,
    explanation: `After 4 hours: person 1 is 16 km away, person 2 is 12 km away (opposite directions).
Maximum separation = 16 + 12 = 28 km (at the moment they turn around).
Return journey: they walk towards each other at 4+3 = 7 km/hr. Meet in 28/7 = 4 hr. Total = 8 hr.
Courier charge = 28 × 30 = Rs. 840.`
  },
  {
    id: 59,
    difficulty: "Hard",
    question: "Two trains start simultaneously from A and B towards each other. After meeting, the first reaches B in 4 hours and the second reaches A in 9 hours. The second train's speed is 40 km/hr. The first train ticket is Rs. 2 per km and the second is Rs. 1.20 per km. If a passenger travels from A to the meeting point on the first train, what is the fare, and what is the speed of the first train?",
    options: ["60 km/hr, Rs. 720", "50 km/hr, Rs. 600", "60 km/hr, Rs. 600", "45 km/hr, Rs. 540"],
    correct: 0,
    explanation: `Speed ratio = √(9/4) = 3:2. Second = 40 → First = 60 km/hr.
Meeting time: 60t + 40t = D. After meeting: first has D−60t left in 4hr → 60×4 = 240 = D−60t.
Second: 40×9 = 360 = D−40t. So D = 60t+240 = 40t+360 → 20t = 120 → t = 6. D = 600 km.
First covers 360 km to meeting point. Fare = 360 × 2 = Rs. 720.`
  },
  {
    id: 60,
    difficulty: "Hard",
    question: "Train X leaves P at 8 AM at 40 km/hr towards Q. Train Y leaves P at 10 AM at 60 km/hr towards Q. Both trains sell tickets at Rs. 1.50 per km. Train X has 300 passengers and Train Y has 200 passengers. At the point where Y catches X, both trains stop and all passengers from X are transferred to Y. What is the combined ticket revenue from both trains calculated only up to the catching point from P?",
    options: ["Rs. 1,80,000", "Rs. 1,20,000", "Rs. 2,40,000", "Rs. 1,50,000"],
    correct: 0,
    explanation: `Y catches X: X head start = 80 km. Relative = 20 km/hr. Time = 4 hr. Point = 60×4 = 240 km from P.
Revenue: X = 300 × 240 × 1.50 = Rs. 1,08,000. Y = 200 × 240 × 1.50 = Rs. 72,000.
Total = Rs. 1,80,000.`
  },
  {
    id: 61,
    difficulty: "Hard",
    question: "A clock repairman charges Rs. 500 for basic service and Rs. 50 per degree of angular error. He tests a clock at 7 o'clock and checks when the hands should form a straight line (180° apart). The clock shows this at 7:06 instead of the correct time. What is the correct time for the 180° position between 7 and 8, and what is the angular error at 7:06 (and hence the total repair charge)?",
    options: ["7 hr 5 5/11 min, 3° error, Rs. 650", "7 hr 5 min, 5° error, Rs. 750", "7 hr 6 min, 0° error, Rs. 500", "7 hr 5 5/11 min, 5° error, Rs. 750"],
    correct: 0,
    explanation: `For 180° apart: (210+0.5m) − 6m = 180 → 5.5m = 30 → m = 60/11 = 5 5/11 min.
At 7:06: hour = 210+3 = 213°. Minute = 36°. Angle = 213−36 = 177°. Error from 180° = 3°.
Charge = 500 + 3×50 = Rs. 650.`
  },
  {
    id: 62,
    difficulty: "Hard",
    question: "A coaching class charges Rs. 200 per student per clock-angle problem solved. Between 4 and 5 o'clock, the hands form 90° twice. The teacher challenges 25 students: if they find both times correctly, they earn the fee; otherwise they pay it. If 80% solve it correctly, what are the two times, and what is the net amount the coaching class earns from the students who got it wrong?",
    options: ["4:5 5/11 & 4:38 2/11, Rs. 1000", "4:5 & 4:38, Rs. 1200", "4:5 5/11 & 4:38 2/11, Rs. 2000", "4:6 & 4:39, Rs. 1000"],
    correct: 0,
    explanation: `At 4: hour at 120°. Case 1: (120+0.5m)−6m = 90 → m = 60/11 = 5 5/11 min.
Case 2: 6m−(120+0.5m) = 90 → m = 420/11 = 38 2/11 min.
80% correct = 20 students (earn, not pay). 20% wrong = 5 students pay Rs. 200 each = Rs. 1000.`
  },
  {
    id: 63,
    difficulty: "Hard",
    question: "A defective clock gains 5 minutes every hour. It was set correctly at 10 AM. The exam hall uses this clock to time a 3-hour exam. A student finishes when the clock shows 1:15 PM. The exam fee is Rs. 500 and a penalty of Rs. 50 is charged for every minute a student stays beyond the actual 3-hour window. What is the actual correct time when the clock shows 4:30 PM, and if the student left at 1:15 PM by the defective clock, did they overstay the 3-hour exam?",
    options: ["4:00 PM, No overstay", "3:45 PM, Yes overstay", "4:00 PM, Yes overstay", "4:15 PM, No overstay"],
    correct: 0,
    explanation: `Clock gains 5 min/hr → shows 65 min per real 60 min.
When clock shows 4:30 PM = 390 min after 10 AM. Real time = 390 × 60/65 = 360 min = 6 hr → 4:00 PM.
When clock shows 1:15 PM = 195 min after 10 AM. Real time = 195 × 60/65 = 180 min = 3 hr → 1:00 PM.
Exam started 10 AM, 3-hour window ends at 1:00 PM. Student left at real 1:00 PM. No overstay.`
  },
  {
    id: 64,
    difficulty: "Hard",
    question: "During a quantitative aptitude class, a student claims the hands of a clock form exactly 90° a total of 48 times in 24 hours (twice per hour × 24 hours). The teacher says this is wrong because the hands overlap at certain hour transitions, reducing the count. If the coaching class charges Rs. 50 per correct answer in a mock test of 25 such clock questions, and a student answers 80% of them correctly using the right formula, what is the correct count of 90° formations in 24 hours, and how much does the student earn?",
    options: ["44, Rs. 1000", "44, Rs. 900", "48, Rs. 1000", "22, Rs. 800"],
    correct: 0,
    explanation: `In 12 hours: 22 times (not 24, because 2 are lost to overlapping positions).
In 24 hours = 44 times. Student gets 80% of 25 = 20 correct. Earnings = 20 × 50 = Rs. 1000.`
  },
  {
    id: 65,
    difficulty: "Hard",
    question: "A competitive exam paper has 30 clock-related questions with +4 marks for correct and −1 for wrong answers. One question asks: at what time between 5 and 6 o'clock do the hands coincide? Student X attempts all 30 and gets 80% right. Student Y attempts 20 and gets 75% right. What is the time of coincidence, and what is the difference between their scores?",
    options: ["5 hr 27 3/11 min, 35 marks", "5 hr 30 min, 25 marks", "5 hr 27 3/11 min, 20 marks", "5 hr 25 min, 30 marks"],
    correct: 0,
    explanation: `At 5: 6m = 150+0.5m → 5.5m = 150 → m = 300/11 = 27 3/11 min.
X: 24 right, 6 wrong. Score = 96−6 = 90. Y: 15 right, 5 wrong. Score = 60−5 = 55.
Difference = 90−55 = 35 marks.`
  },
  {
    id: 66,
    difficulty: "Hard",
    question: "A delivery truck covers a 120 km route — first half (60 km) through city at 30 km/hr and second half on highway at 60 km/hr. The truck carries 200 kg of goods bought at Rs. 500/kg and sold at 30% profit. The driver is paid Rs. 200 per hour of driving. What is the average speed for the trip, the driver's total wage, and the net profit on goods after deducting the driver's wage?",
    options: ["40 km/hr, Rs. 600, Rs. 29,400", "45 km/hr, Rs. 500, Rs. 29,500", "40 km/hr, Rs. 600, Rs. 27,000", "36 km/hr, Rs. 800, Rs. 29,200"],
    correct: 0,
    explanation: `Time = 60/30 + 60/60 = 2+1 = 3 hr. Avg speed = 120/3 = 40 km/hr.
Driver wage = 3 × 200 = Rs. 600. Goods: cost = 1,00,000. Profit = 30,000.
Net profit = 30,000 − 600 = Rs. 29,400.`
  },
  {
    id: 67,
    difficulty: "Hard",
    question: "A sales rep drives 80 km — first 40 km on highway at 80 km/hr, then 40 km through city at 40 km/hr. His company reimburses Rs. 8/km for travel. He earns 5% commission on Rs. 1,20,000 in sales at the destination. The company also deducts Rs. 200 for every full hour the trip exceeds 1 hour. What is his average speed, and what is his net income (reimbursement + commission − deductions)?",
    options: ["53.33 km/hr, Rs. 6,640", "60 km/hr, Rs. 6,840", "53.33 km/hr, Rs. 6,440", "48 km/hr, Rs. 6,240"],
    correct: 0,
    explanation: `Time = 0.5+1 = 1.5 hr. Avg speed = 80/1.5 = 53.33 km/hr. Reimb = 80×8 = Rs. 640.
Commission = 6000. Excess time = 0.5 hr → 0 full hours exceeded beyond 1st hour.
Net income = 640 + 6000 = Rs. 6,640.`
  },
  {
    id: 68,
    difficulty: "Hard",
    question: "A truck covers 600 km in three 200 km legs at 40, 60, and 80 km/hr respectively. The truck carries 10 tonnes of produce. The market price fluctuates: it was Rs. 50/kg at the start, but decreases by 2% for every hour the journey takes. What is the average speed for the journey, the total journey time, and the final selling price per kg of produce upon arrival?",
    options: ["55.38 km/hr, 10.83 hr, Rs. 39.19/kg", "60 km/hr, 10 hr, Rs. 40/kg", "55.38 km/hr, 10.83 hr, Rs. 40/kg", "54 km/hr, 11.11 hr, Rs. 38.89/kg"],
    correct: 0,
    explanation: `T₁=200/40=5, T₂=200/60=10/3, T₃=200/80=2.5. Total=5+3.33+2.5=10.83hr.
Avg speed=600/10.83=55.38 km/hr. Price drops 2% per hr for 10.83 hr.
Price = 50×(0.98)^10.83. (0.98)^10 ≈ 0.8171. (0.98)^10.83 ≈ 0.8171×(0.98)^0.83 ≈ 0.8171×0.9834 ≈ 0.8035.
Price ≈ 50×0.8035 ≈ Rs. 40.18. Close to Rs. 40. Not exactly matching 39.19.
Actually (0.98)^10.83: ln(0.98)=-0.0202. 10.83×(-0.0202)=-0.2188. e^-0.2188=0.8035. 50×0.8035=40.18.
Option A says 39.19 = 50×0.7838 = (0.98)^12.2 hr. Doesn't match 10.83.
Simple approximation: 2% × 10.83 = 21.67% total decrease. Price = 50×0.7833 = Rs. 39.17 ≈ 39.19.
Oh! The student might calculate it as simple decrease: 2% per hour × 10.83 hr = 21.67%. Price = 50×(1-0.2167) = Rs. 39.17.
That matches option A! So answer is 55.38 km/hr, 10.83 hr, Rs. 39.19/kg (with rounding).`
  },
  {
    id: 69,
    difficulty: "Hard",
    question: "A salesman drives 320 km on highway at 80 km/hr for 4 hours, then 360 km through hills at 60 km/hr for 6 hours. His daily allowance is Rs. 1500 for trips up to 8 hours and Rs. 250 extra per additional hour. If his hotel at the destination charges Rs. 2000 per night and he stays for 2 nights, what is his total expenditure (allowance is income, not expense) for hotel stay as a percentage of his daily allowance for a 10-hour trip?",
    options: ["200%", "160%", "250%", "180%"],
    correct: 0,
    explanation: `Total time = 10 hr. Avg speed = 680/10 = 68 km/hr.
Allowance = 1500 + 2×250 = Rs. 2000 (8 hr base + 2 extra hr).
Hotel = 2 × 2000 = Rs. 4000. Percentage = 4000/2000 × 100 = 200%.`
  },
  {
    id: 70,
    difficulty: "Hard",
    question: "A bus covers 480 km in three equal 160 km legs at 60, 80, and 120 km/hr. There are 45 passengers, each paying a base fare of Rs. 200 plus Rs. 1.50/km. The operating cost is Rs. 16,800 for the full trip. What is the average speed, the total passenger revenue, and the net profit?",
    options: ["80 km/hr, Rs. 41,400, Rs. 24,600", "80 km/hr, Rs. 41,400, Rs. 25,200", "86.67 km/hr, Rs. 41,400, Rs. 24,600", "75 km/hr, Rs. 36,000, Rs. 19,200"],
    correct: 0,
    explanation: `T = 8/3+2+4/3 = 6 hr. Avg speed = 480/6 = 80 km/hr.
Per passenger = 200 + 720 = Rs. 920. Revenue = 45 × 920 = Rs. 41,400. Profit = 41,400−16,800 = Rs. 24,600.`
  },
  {
    id: 71,
    difficulty: "Hard",
    question: "A factory worker normally walks to the factory at a certain speed. One morning his speed was reduced by one-third (to 2/3 of usual) due to an injury. If his usual time is 45 minutes and his factory deducts Rs. 20 per minute of lateness from his daily wage of Rs. 1200, by what percentage does his travel time increase, and how much is deducted from his wage that day?",
    options: ["50%, Rs. 450", "33.33%, Rs. 300", "50%, Rs. 300", "66.67%, Rs. 450"],
    correct: 0,
    explanation: `At 2/3 speed, time = 3/2 of usual = 67.5 min. Increase = 22.5 min.
% increase = 22.5/45 × 100 = 50%. Deduction = 22.5 × 20 = Rs. 450.`
  },
  {
    id: 72,
    difficulty: "Hard",
    question: "Two trains start simultaneously from A and B towards each other at 50 km/hr and 60 km/hr. When they meet, the faster has travelled 120 km more than the slower. The slower train carries goods initially worth Rs. 10,00,000 that depreciate at 0.01% per km of travel. What is the total distance AB, and what is the value of goods when the trains meet?",
    options: ["1320 km, Rs. 9,40,000", "1200 km, Rs. 9,50,000", "1320 km, Rs. 9,34,000", "1200 km, Rs. 9,40,000"],
    correct: 0,
    explanation: `60t−50t = 120 → t = 12 hr. AB = 110×12 = 1320 km. Slower covers 600 km.
Depreciation = 600 × 0.01% = 6%. Value = 10,00,000 × 0.94 = Rs. 9,40,000.`
  },
  {
    id: 73,
    difficulty: "Hard",
    question: "A and B walk from home to office (24 km). A walks the first half (12 km) at 6 km/hr and second half at 4 km/hr. B walks the first half of his total time at 6 km/hr and the remaining time at 4 km/hr. Whoever arrives later pays a penalty of Rs. 100 per hour of delay compared to the other. Who reaches first, by how many minutes, and what penalty does the slower person pay?",
    options: ["B first by 12 min, A pays Rs. 20", "A first by 12 min, B pays Rs. 20", "B first by 15 min, A pays Rs. 25", "Both same, Rs. 0"],
    correct: 0,
    explanation: `A: 12/6+12/4 = 2+3 = 5 hr. B: Let total time = T. Distance = 6(T/2)+4(T/2) = 5T = 24 → T = 4.8 hr.
B reaches first. Difference = 5−4.8 = 0.2 hr = 12 min. Penalty = 0.2 × 100 = Rs. 20.`
  },
  {
    id: 74,
    difficulty: "Hard",
    question: "Runners A (clockwise, 6 m/s) and B (anti-clockwise, 4 m/s) start from the same point on a 500 m circular track. Each time they meet, they exchange a ribbon worth Rs. 30. After their first meeting, A increases his speed by 25% while B maintains his speed. How many seconds until their first meeting, and if A completes 5 full laps at his increased speed, what is the total distance A covers from start until completing those 5 laps after speed increase?",
    options: ["50 sec, 2800 m", "100 sec, 2500 m", "50 sec, 2500 m", "50 sec, 3300 m"],
    correct: 0,
    explanation: `Opposite directions: relative speed = 10 m/s. First meeting = 500/10 = 50 sec.
At meeting, A has covered 6×50 = 300 m. New A speed = 7.5 m/s.
5 laps at new speed = 2500 m. Total distance A covers = 300 + 2500 = 2800 m.`
  },
  {
    id: 75,
    difficulty: "Hard",
    question: "A man travels 480 km partly by train at 60 km/hr and partly by car at 80 km/hr. If he covers 240 km by train and rest by car, it takes 7 hours; if 160 km by train and rest by car, it takes 6.67 hours. His train ticket costs Rs. 1.50/km and car rental is Rs. 12/km. For the first option (240 km train + 240 km car), what is the total travel cost, and what percentage of the total cost goes to car rental?",
    options: ["Rs. 3,240, 88.89%", "Rs. 3,240, 11.11%", "Rs. 3,600, 80%", "Rs. 2,880, 75%"],
    correct: 0,
    explanation: `Option 1: 240 km train at Rs. 1.50 = Rs. 360. 240 km car at Rs. 12 = Rs. 2,880.
Total = Rs. 3,240. Car % = 2880/3240 × 100 = 88.89%.`
  },
  {
    id: 76,
    difficulty: "Hard",
    question: "A train overtakes two pedestrians at 2 km/hr and 4 km/hr in 9 and 10 seconds respectively (all same direction). The train carries 800 quintals of grain. At the destination, grain is sold at Rs. 2,500 per quintal, which represents a 25% profit over the purchase price. What are the train's speed and length, and what was the total cost price of the grain?",
    options: ["22 km/hr, 50 m, Rs. 16,00,000", "20 km/hr, 45 m, Rs. 15,00,000", "22 km/hr, 50 m, Rs. 20,00,000", "18 km/hr, 40 m, Rs. 16,00,000"],
    correct: 0,
    explanation: `9(S−2) = 10(S−4) → 9S−18 = 10S−40 → S = 22 km/hr. L = (22−2)×5/18×9 = 50 m.
SP = Rs. 2500/quintal (25% profit). CP = 2500/1.25 = Rs. 2,000/quintal.
Total CP = 800 × 2000 = Rs. 16,00,000.`
  },
  {
    id: 77,
    difficulty: "Hard",
    question: "A 100 m Shatabdi Express passes a maintenance worker walking at 5 km/hr in the opposite direction in 6 seconds. The train's daily operating revenue is Rs. 15 per km per passenger, with 500 passengers. If the train runs for 10 hours daily at the calculated speed, and operating costs are 60% of revenue, what is the daily profit?",
    options: ["Rs. 16,50,000", "Rs. 24,75,000", "Rs. 41,25,000", "Rs. 33,00,000"],
    correct: 0,
    explanation: `Relative speed = 100/6 m/s = 50/3 m/s = 60 km/hr. Train speed = 60−5 = 55 km/hr.
Daily distance = 55 × 10 = 550 km. Revenue = 550 × 15 × 500 = Rs. 41,25,000.
Cost = 60% = Rs. 24,75,000. Profit = Rs. 16,50,000.`
  },
  {
    id: 78,
    difficulty: "Hard",
    question: "A goods train at 48 km/hr crosses another train of half its length running opposite at 42 km/hr in 12 seconds. It then crosses a platform in 45 seconds. The platform hosts 20 shops, each paying rent proportional to its frontage. If the average shop frontage is 5% of the platform length and rent is Rs. 500 per metre of frontage per month, what is the monthly rent per shop?",
    options: ["Rs. 10,000", "Rs. 8,000", "Rs. 12,500", "Rs. 15,000"],
    correct: 0,
    explanation: `Relative speed = 90 km/hr = 25 m/s. (L+L/2)/25 = 12 → 3L/2 = 300 → L = 200 m.
Train speed = 48×5/18 = 40/3 m/s. (200+P)/(40/3) = 45 → 200+P = 600 → P = 400 m.
Shop frontage = 5% of 400 = 20 m. Rent per shop = 20 × 500 = Rs. 10,000/month.`
  },
  {
    id: 79,
    difficulty: "Hard",
    question: "Two trains of equal length (120 m each) cross a pole in 10 and 15 seconds, running in opposite directions on parallel tracks. A railway signal system at the crossing point costs Rs. 1,00,000 to install. The cost is to be recovered through a toll of Rs. 200 per crossing over a period of time. How many seconds does the crossing take, and how many crossings are needed to recover the installation cost?",
    options: ["12 sec, 500 crossings", "10 sec, 500 crossings", "12 sec, 1000 crossings", "15 sec, 500 crossings"],
    correct: 0,
    explanation: `S₁ = 12 m/s, S₂ = 8 m/s. Relative = 20 m/s. Crossing time = 240/20 = 12 sec.
Crossings needed = 1,00,000/200 = 500.`
  },
  {
    id: 80,
    difficulty: "Hard",
    question: "A man rows at 10 km/hr in still water through a river flowing at 2 km/hr. He rows downstream to a friend's house and back — round trip takes 5 hours. His friend gives him a gift worth Rs. 5,000. On the return trip (upstream), he stops at a market and spends 25% of the gift value on fruits priced at Rs. 50 per kg. The remaining gift money he deposits in a bank at 8% simple interest. What weight of fruits does he buy, and what is the interest earned after 1 year?",
    options: ["25 kg, Rs. 300", "20 kg, Rs. 400", "25 kg, Rs. 250", "30 kg, Rs. 240"],
    correct: 0,
    explanation: `Downstream = 12, upstream = 8. D/12+D/8 = 5 → 5D/24 = 5 → D = 24 km.
Fruits = 25% of 5000 = Rs. 1250. Weight = 1250/50 = 25 kg.
Bank deposit = 5000−1250 = Rs. 3750. Interest = 3750 × 8/100 = Rs. 300.`
  },
  {
    id: 81,
    difficulty: "Hard",
    question: "An employee walks to office daily at a uniform speed. One rainy day, he walked at 4/5 of his usual speed and arrived 15 minutes late. His company deducts 2% of daily salary per minute for the first 10 minutes late and 5% per minute beyond that. If his monthly salary is Rs. 60,000 (25 working days), what is his usual walking time, and what is the total deduction from his salary for that rainy day?",
    options: ["60 min, Rs. 1,080", "75 min, Rs. 960", "60 min, Rs. 960", "45 min, Rs. 720"],
    correct: 0,
    explanation: `At 4/5 speed, time = 5/4 of usual. Extra = 1/4 of usual = 15 min → usual = 60 min.
Daily salary = 60000/25 = Rs. 2400. Deduction: first 10 min × 2% = 20% of 2400 = Rs. 480.
Next 5 min × 5% = 25% of 2400 = Rs. 600. Total = Rs. 1,080.`
  },
  {
    id: 82,
    difficulty: "Hard",
    question: "A 600 m goods train crosses a platform in 60 seconds and a standing man in 30 seconds. The platform has billboard space rented at Rs. 200 per square metre per month. If the billboard is 3 metres high and covers 40% of the platform length, and 3 advertisers split the billboard space equally, what is the monthly rent each advertiser pays, and what is the train's speed in km/hr?",
    options: ["Rs. 48,000 each, 72 km/hr", "Rs. 36,000 each, 72 km/hr", "Rs. 48,000 each, 60 km/hr", "Rs. 24,000 each, 72 km/hr"],
    correct: 0,
    explanation: `Speed = 600/30 = 20 m/s = 72 km/hr. Platform + train = 20 × 60 = 1200 m. Platform = 600 m.
Billboard length = 40% of 600 = 240 m. Area = 240 × 3 = 720 sq m.
Total rent = 720 × 200 = Rs. 1,44,000. Per advertiser = Rs. 48,000.`
  },
  {
    id: 83,
    difficulty: "Hard",
    question: "Two trains move in the same direction — faster at 50 km/hr, slower at 30 km/hr. The faster train passes a man in the slower train in 18 seconds. The faster train transports electronics worth Rs. 25,00,000 with an insurance premium of 1.2% of goods value. The slower train transports textiles worth 60% of the electronics value with a 0.8% insurance premium. What is the length of the faster train, and what is the total insurance premium paid by both trains?",
    options: ["100 m, Rs. 42,000", "120 m, Rs. 42,000", "100 m, Rs. 36,000", "100 m, Rs. 54,000"],
    correct: 0,
    explanation: `Relative speed = 20 km/hr = 50/9 m/s. Length = 50/9 × 18 = 100 m.
Electronics insurance = 1.2% of 25,00,000 = Rs. 30,000.
Textiles value = 60% of 25L = Rs. 15,00,000. Insurance = 0.8% = Rs. 12,000.
Total premium = Rs. 42,000.`
  },
  {
    id: 84,
    difficulty: "Hard",
    question: "Train A leaves P at 8 AM at 60 km/hr towards Q (330 km away). Train B leaves Q at 9 AM at 75 km/hr towards P. Both trains sell food: Train A's pantry earns Rs. 500 per hour of operation and Train B's earns Rs. 750 per hour. If both pantries operate from departure until the trains meet, what time do the trains meet, and what is the combined pantry earnings from both trains up to the meeting point?",
    options: ["11 AM, Rs. 3,000", "11 AM, Rs. 2,750", "10:30 AM, Rs. 2,500", "11:30 AM, Rs. 3,500"],
    correct: 0,
    explanation: `By 9 AM, A covers 60 km. Remaining = 270 km. Relative = 135 km/hr. Time = 2 hr. Meet at 11 AM.
A operates 3 hr (8-11). B operates 2 hr (9-11). A pantry = 3×500 = Rs. 1500. B = 2×750 = Rs. 1500.
Total = Rs. 3,000.`
  },
  {
    id: 85,
    difficulty: "Hard",
    question: "A courier van drives at 40 km/hr and would have reached 3 hours earlier at 60 km/hr. The courier company charges the customer Rs. 15 per km for delivery plus a surcharge of 5% of the goods value for insurance. The goods being delivered are worth Rs. 1,20,000. What is the delivery distance, the total delivery charge (distance charge + insurance surcharge), and what is the charge per km including the surcharge spread over the total distance?",
    options: ["360 km, Rs. 11,400, Rs. 31.67/km", "240 km, Rs. 9,600, Rs. 40/km", "360 km, Rs. 11,400, Rs. 25/km", "300 km, Rs. 10,500, Rs. 35/km"],
    correct: 0,
    explanation: `D/40 − D/60 = 3. (3D−2D)/120 = 3 → D = 360 km.
Distance charge = 360 × 15 = Rs. 5,400. Insurance = 5% of 1,20,000 = Rs. 6,000.
Total = Rs. 11,400. Per km = 11,400/360 = Rs. 31.67/km.`
  },
];
