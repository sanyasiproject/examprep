export const theory = [
  {
    title: "Trigonometric Ratios",
    content: `In a right-angled triangle with angle θ, hypotenuse (H), perpendicular/opposite side (P), and base/adjacent side (B):

**Six Trigonometric Ratios:**
• sin θ = P/H (Perpendicular / Hypotenuse)
• cos θ = B/H (Base / Hypotenuse)
• tan θ = P/B (Perpendicular / Base)
• cot θ = B/P (Base / Perpendicular) = 1/tan θ
• sec θ = H/B (Hypotenuse / Base) = 1/cos θ
• cosec θ = H/P (Hypotenuse / Perpendicular) = 1/sin θ

**Memory aid (SOH-CAH-TOA):**
Sin = Opposite/Hypotenuse, Cos = Adjacent/Hypotenuse, Tan = Opposite/Adjacent

**Reciprocal pairs:** sin & cosec, cos & sec, tan & cot.

**Exam insight:** Most SSC/Bank problems reduce to identifying the correct ratio and substituting known values. Always draw the triangle and label sides before computing.`
  },
  {
    title: "Standard Angle Values (0°, 30°, 45°, 60°, 90°)",
    content: `Memorize this table — it appears in 70%+ of trigonometry questions:

| Angle | sin | cos | tan | cot | sec | cosec |
|-------|-----|-----|-----|-----|-----|-------|
| 0° | 0 | 1 | 0 | ∞ | 1 | ∞ |
| 30° | 1/2 | √3/2 | 1/√3 | √3 | 2/√3 | 2 |
| 45° | 1/√2 | 1/√2 | 1 | 1 | √2 | √2 |
| 60° | √3/2 | 1/2 | √3 | 1/√3 | 2 | 2/√3 |
| 90° | 1 | 0 | ∞ | 0 | ∞ | 1 |

**Pattern for sin:** √0/2, √1/2, √2/2, √3/2, √4/2 → 0, 1/2, 1/√2, √3/2, 1
**Pattern for cos:** Reverse of sin values.
**Pattern for tan:** sin/cos for each angle.

**Exam shortcut:** sin 30° = cos 60° = 1/2, sin 60° = cos 30° = √3/2. Complementary pairs always match.`
  },
  {
    title: "Trigonometric Identities (Pythagorean, Reciprocal, Quotient)",
    content: `**Pythagorean Identities:**
• sin²θ + cos²θ = 1
• 1 + tan²θ = sec²θ
• 1 + cot²θ = cosec²θ

These are the most frequently tested identities. Every form of rearrangement is useful:
sin²θ = 1 − cos²θ, tan²θ = sec²θ − 1, cot²θ = cosec²θ − 1

**Reciprocal Identities:**
• sin θ × cosec θ = 1
• cos θ × sec θ = 1
• tan θ × cot θ = 1

**Quotient Identities:**
• tan θ = sin θ / cos θ
• cot θ = cos θ / sin θ

**Exam strategy:** When you see sec²θ − tan²θ, immediately write 1. When you see a complex expression, try converting everything to sin and cos first — this simplifies 90% of identity-based problems.`
  },
  {
    title: "Complementary Angle Relations",
    content: `Two angles are complementary if they add up to 90°. The trigonometric relations are:

• sin(90° − θ) = cos θ
• cos(90° − θ) = sin θ
• tan(90° − θ) = cot θ
• cot(90° − θ) = tan θ
• sec(90° − θ) = cosec θ
• cosec(90° − θ) = sec θ

**Key principle:** The 'co' in cosine, cotangent, cosecant stands for 'complementary'.

**Common exam pattern:** If A + B = 90°, then sin A = cos B, tan A = cot B, sec A = cosec B.

**Example:** sin 55° = cos 35° (since 55 + 35 = 90)
tan 70° = cot 20°, sec 40° = cosec 50°

**Exam tip:** Questions like "If sin(A + B) = 1 and cos(A − B) = √3/2, find A and B" are solved by using standard values and complementary relations. sin(A+B) = 1 → A+B = 90°, cos(A−B) = √3/2 → A−B = 30°. So A = 60°, B = 30°.`
  },
  {
    title: "Heights and Distances (Angle of Elevation and Depression)",
    content: `**Angle of Elevation:** The angle between the horizontal line of sight and the line of sight directed upward to an object above.
**Angle of Depression:** The angle between the horizontal line of sight and the line of sight directed downward to an object below.

**Key property:** Angle of elevation from point A to B = Angle of depression from B to A (alternate interior angles).

**Standard problem types:**
1. **Single triangle:** Given one angle and one side, find the unknown side using tan/sin/cos.
   Height = Distance × tan(angle of elevation)

2. **Two positions (same side):** Observer moves toward/away from the object.
   If angles are θ₁ and θ₂ from distances d₁ and d₂:
   h = d₁ × tan θ₁ = d₂ × tan θ₂

3. **Two angles from the top:** Object observed from top of a building at angles of depression.

**Exam formula:** For a tower of height h, if the angle of elevation changes from θ₁ to θ₂ as one moves a distance d toward it:
h = d × (tan θ₁ × tan θ₂) / (tan θ₂ − tan θ₁)

**Common values used:** tan 30° = 1/√3, tan 45° = 1, tan 60° = √3. Most exam problems use only these three angles.`
  },
  {
    title: "Advanced Identities (Compound Angles and Double Angles)",
    content: `**Compound Angle Formulas:**
• sin(A + B) = sin A cos B + cos A sin B
• sin(A − B) = sin A cos B − cos A sin B
• cos(A + B) = cos A cos B − sin A sin B
• cos(A − B) = cos A cos B + sin A sin B
• tan(A + B) = (tan A + tan B) / (1 − tan A tan B)
• tan(A − B) = (tan A − tan B) / (1 + tan A tan B)

**Double Angle Formulas (put B = A):**
• sin 2A = 2 sin A cos A
• cos 2A = cos²A − sin²A = 2cos²A − 1 = 1 − 2sin²A
• tan 2A = 2 tan A / (1 − tan²A)

**Half Angle derived forms:**
• sin²A = (1 − cos 2A) / 2
• cos²A = (1 + cos 2A) / 2

**Triple Angle Formulas:**
• sin 3A = 3 sin A − 4 sin³A
• cos 3A = 4 cos³A − 3 cos A

**Maximum and Minimum Values:**
• −1 ≤ sin θ ≤ 1, −1 ≤ cos θ ≤ 1
• a sin θ + b cos θ: Max = √(a² + b²), Min = −√(a² + b²)

**Exam tip:** CAT and higher-level exams frequently test compound angle and max/min value problems. For SSC, focus on double angle formulas.`
  }
];

export const formulas = [
  {
    title: "Pythagorean Identity (Fundamental)",
    formula: "sin²θ + cos²θ = 1",
    description: "The most important trigonometric identity. Derived from the Pythagorean theorem. Used to convert between sin and cos."
  },
  {
    title: "Secant-Tangent Identity",
    formula: "1 + tan²θ = sec²θ",
    description: "Divide the fundamental identity by cos²θ. Frequently used in simplification problems involving tan and sec."
  },
  {
    title: "Cosecant-Cotangent Identity",
    formula: "1 + cot²θ = cosec²θ",
    description: "Divide the fundamental identity by sin²θ. Pairs with the secant-tangent identity in exam problems."
  },
  {
    title: "Standard Values — sin",
    formula: "sin 0°=0, sin 30°=1/2, sin 45°=1/√2, sin 60°=√3/2, sin 90°=1",
    description: "Memorize using the pattern √0/2, √1/2, √2/2, √3/2, √4/2."
  },
  {
    title: "Standard Values — cos",
    formula: "cos 0°=1, cos 30°=√3/2, cos 45°=1/√2, cos 60°=1/2, cos 90°=0",
    description: "Reverse order of sin values. cos θ = sin(90°−θ)."
  },
  {
    title: "Standard Values — tan",
    formula: "tan 0°=0, tan 30°=1/√3, tan 45°=1, tan 60°=√3, tan 90°=undefined",
    description: "Computed as sin/cos for each angle. tan 45° = 1 is the most commonly tested."
  },
  {
    title: "Complementary Angle — sin/cos",
    formula: "sin(90°−θ) = cos θ, cos(90°−θ) = sin θ",
    description: "Co-function identity. If two angles sum to 90°, sin of one equals cos of the other."
  },
  {
    title: "Complementary Angle — tan/cot",
    formula: "tan(90°−θ) = cot θ, cot(90°−θ) = tan θ",
    description: "Tangent and cotangent are complementary pairs, just like sin/cos and sec/cosec."
  },
  {
    title: "Height from Angle of Elevation",
    formula: "Height = Distance × tan(angle of elevation)",
    description: "In a right triangle, the height (opposite side) equals the horizontal distance (adjacent side) times the tangent of the elevation angle."
  },
  {
    title: "Height with Two Angles",
    formula: "h = d × (tan θ₁ × tan θ₂) / (tan θ₂ − tan θ₁)",
    description: "When the angle of elevation changes from θ₁ to θ₂ as one moves distance d toward a tower of height h."
  },
  {
    title: "Compound Angle — sin",
    formula: "sin(A ± B) = sin A cos B ± cos A sin B",
    description: "The sign in the result matches the sign in the argument. Foundation for double angle formulas."
  },
  {
    title: "Compound Angle — cos",
    formula: "cos(A ± B) = cos A cos B ∓ sin A sin B",
    description: "The sign in the result is opposite to the sign in the argument. cos(A+B) has minus, cos(A−B) has plus."
  },
  {
    title: "Double Angle — sin and cos",
    formula: "sin 2A = 2 sin A cos A; cos 2A = cos²A − sin²A = 2cos²A − 1 = 1 − 2sin²A",
    description: "Derived by setting B = A in compound angle formulas. cos 2A has three equivalent forms."
  },
  {
    title: "Max/Min of Linear Trig Expression",
    formula: "a sin θ + b cos θ: Max = √(a²+b²), Min = −√(a²+b²)",
    description: "Used to find the range of expressions like 3sinθ + 4cosθ. Here max = √(9+16) = 5, min = −5."
  },
  {
    title: "Product-to-Sum Identity",
    formula: "2 sin A cos B = sin(A+B) + sin(A−B)",
    description: "Converts products of trig functions into sums. Useful in advanced simplification and integration-style problems."
  }
];

export const sampleQuestions = [
  {
    id: 1,
    question: "If sin θ = 3/5, find the value of cos θ + tan θ.",
    solution: "Step 1: Given sin θ = 3/5, so P = 3, H = 5.\nStep 2: Using Pythagorean theorem, B = √(H² − P²) = √(25 − 9) = √16 = 4.\nStep 3: cos θ = B/H = 4/5.\nStep 4: tan θ = P/B = 3/4.\nStep 5: cos θ + tan θ = 4/5 + 3/4 = (16 + 15)/20 = 31/20.\nAnswer: 31/20"
  },
  {
    id: 2,
    question: "A tower stands on level ground. From a point on the ground 40 m away from the base of the tower, the angle of elevation of the top is 45°. Find the height of the tower.",
    solution: "Step 1: Let the height of the tower be h metres.\nStep 2: The distance from the base = 40 m, angle of elevation = 45°.\nStep 3: tan 45° = h/40.\nStep 4: Since tan 45° = 1, we get h/40 = 1.\nStep 5: h = 40 m.\nAnswer: The height of the tower is 40 metres."
  },
  {
    id: 3,
    question: "Prove that (sin θ / (1 + cos θ)) + ((1 + cos θ) / sin θ) = 2 cosec θ.",
    solution: "Step 1: Take LCM of the two fractions: LCM = sin θ × (1 + cos θ).\nStep 2: Numerator = sin²θ + (1 + cos θ)² = sin²θ + 1 + 2cos θ + cos²θ.\nStep 3: Since sin²θ + cos²θ = 1, numerator = 1 + 1 + 2cos θ = 2 + 2cos θ = 2(1 + cos θ).\nStep 4: Expression = 2(1 + cos θ) / [sin θ × (1 + cos θ)] = 2/sin θ = 2 cosec θ.\nAnswer: LHS = RHS = 2 cosec θ. Proved."
  },
  {
    id: 4,
    question: "Find the value of sin²30° + cos²60° + tan²45° + sec²60° − cosec²30°.",
    solution: "Step 1: Substitute standard values.\nStep 2: sin 30° = 1/2, cos 60° = 1/2, tan 45° = 1, sec 60° = 2, cosec 30° = 2.\nStep 3: sin²30° = 1/4, cos²60° = 1/4, tan²45° = 1, sec²60° = 4, cosec²30° = 4.\nStep 4: Expression = 1/4 + 1/4 + 1 + 4 − 4 = 1/2 + 1 = 3/2.\nAnswer: 3/2"
  },
  {
    id: 5,
    question: "If tan A = 1 and tan B = √3, where A and B are acute angles, find sin(A + B).",
    solution: "Step 1: tan A = 1 → A = 45°. tan B = √3 → B = 60°.\nStep 2: A + B = 45° + 60° = 105°.\nStep 3: sin 105° = sin(60° + 45°) = sin 60° cos 45° + cos 60° sin 45°.\nStep 4: = (√3/2)(1/√2) + (1/2)(1/√2) = √3/(2√2) + 1/(2√2).\nStep 5: = (√3 + 1)/(2√2) = (√3 + 1)/(2√2) × (√2/√2) = (√6 + √2)/4.\nAnswer: (√6 + √2)/4"
  }
];

export const practiceQuestions = [
  {
    "id": 1,
    "question": "The shadow of a tower standing on level ground is found to be 40 m longer when the Sun's altitude is 30° than when it was 45°. Find the height (in meters) of the tower.",
    "options": [
      "10(√3 − 1)",
      "20(√3 − 1)",
      "20(√3 + 1)",
      "10(√3 + 1)"
    ],
    "correct": 2,
    "answer": "20(√3 + 1)",
    "solution": "Let tower AB have height H; C and D are points on the ground with ∠ACB = 45°, ∠ADB = 30° and CD = 40 m.\nIn △ABC: tan 45° = H/BC, so BC = H.\nIn △ABD: tan 30° = H/(H + 40), so H + 40 = H√3.\nH = 40/(√3 − 1) = 40(√3 + 1)/2.\nH = 20(√3 + 1) m.",
    "exam": "CHSL Tier II - 10 Jan 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 2,
    "question": "A man observed the top of an electric pole at angles of elevation of 60° and 30°, respectively, from two different observation points P and Q. If the distance between P and Q is 10 m, find the height of the pole (in m).",
    "options": [
      "5√3",
      "5",
      "15",
      "15√3"
    ],
    "correct": 0,
    "answer": "5√3",
    "solution": "Let pole OA have height H; P and Q are on the ground with elevations 60° and 30°, PQ = 10 m.\nIn △AOP: tan 60° = H/OP, so OP = H/√3.\nIn △AOQ: tan 30° = H/OQ, so OQ = H√3.\nOQ − OP = 10 ⇒ H√3 − H/√3 = 10 ⇒ 2H/√3 = 10.\nH = 5√3 m.",
    "exam": "CHSL Tier II - 10 Jan 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 3,
    "question": "If √13 sinθ = 2, then the value of (3tanθ + √13 sinθ)/(√13 cosθ − 3tanθ) is:",
    "options": [
      "3",
      "0",
      "4",
      "2"
    ],
    "correct": 2,
    "answer": "4",
    "solution": "√13 sinθ = 2 ⇒ sinθ = 2/√13, so perpendicular = 2, hypotenuse = √13.\nBase = √(13 − 4) = 3, so cosθ = 3/√13 and tanθ = 2/3.\nNumerator: 3tanθ + √13 sinθ = 2 + 2 = 4.\nDenominator: √13 cosθ − 3tanθ = 3 − 2 = 1.\nValue = 4/1 = 4.",
    "exam": "CHSL - 2 July 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 4,
    "question": "If sinθ = 2xy/(x² + y²), then the value of tanθ is:",
    "options": [
      "(x² + y²)/(x² − y²)",
      "2xy/(x² − y²)",
      "(x² − y²)/(2xy)",
      "(x² − y²)/(x² + y²)"
    ],
    "correct": 1,
    "answer": "2xy/(x² − y²)",
    "solution": "sinθ = 2xy/(x² + y²), so perpendicular = 2xy, hypotenuse = x² + y².\nBase² = (x² + y²)² − (2xy)² = (x² − y²)².\nBase = x² − y².\ntanθ = perpendicular/base = 2xy/(x² − y²).",
    "exam": "CHSL - 1 July 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 5,
    "question": "If cot A = 7, then the value of (5cosA + 4sinA)/(cos³A + 7sin³A + 6sinA) is:",
    "options": [
      "3",
      "2",
      "0",
      "1"
    ],
    "correct": 0,
    "answer": "3",
    "solution": "cot A = 7 ⇒ cos A = 7 sin A.\nNumerator: 5cosA + 4sinA = 35 sinA + 4 sinA = 39 sinA.\nDenominator: cos³A + 7sin³A + 6sinA = 343sin³A + 7sin³A + 6sinA = 350sin³A + 6sinA.\nDivide by sinA: value = 39/(350sin²A + 6).\nsin²A + 49sin²A = 1 ⇒ sin²A = 1/50.\nValue = 39/(7 + 6) = 39/13 = 3.",
    "exam": "CHSL - 1 July 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 6,
    "question": "If 12sin²A + 2cos²A = 7, where 0 < A < 180°. Then cot A is:",
    "options": [
      "±1",
      "±1/2",
      "±1/√2",
      "±1/√3"
    ],
    "correct": 0,
    "answer": "±1",
    "solution": "12sin²A + 2cos²A = 7.\nDivide by sin²A: 12 + 2cot²A = 7cosec²A = 7(1 + cot²A).\n12 + 2cot²A = 7 + 7cot²A ⇒ 5cot²A = 5.\ncot²A = 1 ⇒ cot A = ±1.",
    "exam": "CHSL - 1 July 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 7,
    "question": "Find the value of cosecθ (1 − cosθ) (cosecθ + cotθ).",
    "options": [
      "2",
      "-1",
      "1",
      "0"
    ],
    "correct": 2,
    "answer": "1",
    "solution": "cosecθ(1 − cosθ) = cosecθ − cosθ/sinθ = cosecθ − cotθ.\nExpression = (cosecθ − cotθ)(cosecθ + cotθ).\n= cosec²θ − cot²θ.\n= 1.",
    "exam": "CPO - 27 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 8,
    "question": "Find the value of (1 + cotA − cosecA) (1 + tanA + secA) − 3(sin²A + cos²A)",
    "options": [
      "-1",
      "1",
      "-2",
      "2"
    ],
    "correct": 0,
    "answer": "-1",
    "solution": "The expression is (1 + cotA − cosecA)(1 + tanA + secA) − 3(sin²A + cos²A); the product is an identity, so take A = 45°.\n(1 + 1 − √2)(1 + 1 + √2) = (2 − √2)(2 + √2) = 4 − 2 = 2.\nsin²A + cos²A = 1, so the last term is 3.\nValue = 2 − 3 = −1.",
    "exam": "CPO - 27 Jun 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 9,
    "question": "If sin α = 5/13 then the value of cosα · cosecα · cotα is",
    "options": [
      "12/5",
      "25/144",
      "144/25",
      "5/12"
    ],
    "correct": 2,
    "answer": "144/25",
    "solution": "sin α = 5/13 ⇒ cos α = √(1 − 25/169) = 12/13.\ncosec α = 13/5.\ncot α = cos α/sin α = 12/5.\ncos α · cosec α · cot α = (12/13)(13/5)(12/5) = 144/25.",
    "exam": "CPO - 27 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 10,
    "question": "If (sin x + sin y) = a and (cos x + cos y) = b, then find the value of (sin x sin y + cos x cos y).",
    "options": [
      "(a² + b² + 2)/2",
      "(a² − b² − 2)/2",
      "(a² + b² − 2)/2",
      "(a² + b² − 1)/2"
    ],
    "correct": 2,
    "answer": "(a² + b² − 2)/2",
    "solution": "sin x + sin y = a ⇒ sin²x + sin²y + 2 sin x sin y = a².\ncos x + cos y = b ⇒ cos²x + cos²y + 2 cos x cos y = b².\nAdd: (sin²x + cos²x) + (sin²y + cos²y) + 2(sin x sin y + cos x cos y) = a² + b².\n2 + 2(sin x sin y + cos x cos y) = a² + b².\nsin x sin y + cos x cos y = (a² + b² − 2)/2.",
    "exam": "CPO - 27 Jun 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 11,
    "question": "(1 − cos²A) sec²A is equal to:",
    "options": [
      "cosec²A",
      "tan²A",
      "cos²A cot²A",
      "cot²A"
    ],
    "correct": 1,
    "answer": "tan²A",
    "solution": "1 − cos²A = sin²A.\nsec²A = 1/cos²A.\n(1 − cos²A)sec²A = sin²A/cos²A = tan²A.",
    "exam": "CPO - 28 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 12,
    "question": "If 4sin²θ = 3(1 + cosθ), 0° < θ < 90°. Then what is the value of √15 tanθ + (4/√15) sinθ + 2secθ?",
    "options": [
      "8",
      "24",
      "4√15",
      "8/√15"
    ],
    "correct": 1,
    "answer": "24",
    "solution": "Given 4sin²θ = 3(1 + cosθ): 4(1 − cosθ)(1 + cosθ) = 3(1 + cosθ).\nCancel (1 + cosθ): 1 − cosθ = 3/4 ⇒ cosθ = 1/4.\nsinθ = √15/4, secθ = 4, tanθ = √15.\n√15 tanθ = 15; (4/√15) sinθ = 1; 2secθ = 8.\nTotal = 15 + 1 + 8 = 24.",
    "exam": "CPO - 28 Jun 2024 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 13,
    "question": "If tanθ + cotθ = 6, then the value of tan²θ + cot²θ is ____.",
    "options": [
      "20",
      "24",
      "34",
      "22"
    ],
    "correct": 2,
    "answer": "34",
    "solution": "tanθ + cotθ = 6.\nSquare: tan²θ + cot²θ + 2tanθcotθ = 36.\ntanθ·cotθ = 1, so tan²θ + cot²θ + 2 = 36.\ntan²θ + cot²θ = 34.",
    "exam": "CPO - 28 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 14,
    "question": "Evaluate the following.\nsin 25° sin 65° − cos 25° cos 65°",
    "options": [
      "4",
      "1",
      "0",
      "40"
    ],
    "correct": 2,
    "answer": "0",
    "solution": "cos(A + B) = cosA cosB − sinA sinB.\nsin25° sin65° − cos25° cos65° = −cos(25° + 65°).\n= −cos90° = 0.",
    "exam": "CGL Tier II - 2 March 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 15,
    "question": "If tan(A + B) = √3 and tan(A − B) = 1/√3; 0° < (A + B) < 90°; A > B, then the values of A and B are respectively.",
    "options": [
      "45° and 15°",
      "15° and 45°",
      "30° and 30°",
      "60° and 30°"
    ],
    "correct": 0,
    "answer": "45° and 15°",
    "solution": "tan(A + B) = √3 ⇒ A + B = 60°.\ntan(A − B) = 1/√3 ⇒ A − B = 30°.\nAdd: 2A = 90° ⇒ A = 45°.\nB = 60° − 45° = 15°.",
    "exam": "CGL Tier II - 2 March 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 16,
    "question": "Two ships are on the opposite of a light house such that all three of them are collinear. The angles of depression of the two ships from the top of the light house are 30° and 60°. If the ships are 230√3 m apart, then find the height of the light house (in m).",
    "options": [
      "175.4",
      "165.2",
      "172.5",
      "180.5"
    ],
    "correct": 2,
    "answer": "172.5",
    "solution": "Let lighthouse AO have height h; ships B and C are on opposite sides with elevations 60° and 30°, BC = 230√3 m.\nIn △AOC: tan30° = h/OC ⇒ OC = h√3.\nIn △AOB: tan60° = h/OB ⇒ OB = h/√3.\nOB + OC = h(√3 + 1/√3) = 4h/√3 = 230√3.\n4h = 690 ⇒ h = 172.5 m.",
    "exam": "CGL Tier II - 2 March 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 17,
    "question": "Select the INCORRECT formula from the following options",
    "options": [
      "cosec²θ − cot²θ = 1",
      "sin²θ + cos²θ = 1",
      "sec²θ + cos²θ = 1",
      "sec²θ − tan²θ = 1"
    ],
    "correct": 2,
    "answer": "sec²θ + cos²θ = 1",
    "solution": "Standard identities: sin²θ + cos²θ = 1, cosec²θ − cot²θ = 1, sec²θ − tan²θ = 1.\nsec²θ + cos²θ = 1 is not an identity (e.g. θ = 0 gives 1 + 1 = 2).\nSo the incorrect formula is sec²θ + cos²θ = 1.",
    "exam": "CGL Tier II - 3 March 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 18,
    "question": "The angle of elevation of the top of a building at a distance of 70 m from its foot on a horizontal plane is found to be 60°. Find the height of the building",
    "options": [
      "70√3 m",
      "60√3 m",
      "50√3 m",
      "70√2 m"
    ],
    "correct": 0,
    "answer": "70√3 m",
    "solution": "Let the building height be h; the observer is 70 m away and the elevation is 60°.\ntan60° = h/70.\nh = 70√3 m.",
    "exam": "CGL Tier II - 3 March 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 19,
    "question": "From the top of an upright pole 17.75 m high, the angle of elevation of the top of an upright tower was 60°. If the tower was 57.75 m tall, how far away (in m) from the foot of the pole was the foot of the tower?",
    "options": [
      "40√3",
      "151√3/6",
      "77/(4√3)",
      "40√3/3"
    ],
    "correct": 3,
    "answer": "40√3/3",
    "solution": "Pole AB = 17.75 m, tower CD = 57.75 m, distance BD = x.\nFrom A the top C is seen at 60°; vertical rise = 57.75 − 17.75 = 40 m.\ntan60° = 40/x ⇒ x = 40/√3.\nx = 40√3/3 m.",
    "exam": "CGL Tier II - 3 March 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 20,
    "question": "The angle of elevation of the top of a tower from the top of a building whose height is 680 m is 45° and the angle of elevation of the top of the same tower from the foot of the same building is 60°. What is the height (in m) of the tower?",
    "options": [
      "340(3 + √3)",
      "310(3 − √3)",
      "310(3 + √3)",
      "340(3 − √3)"
    ],
    "correct": 0,
    "answer": "340(3 + √3)",
    "solution": "Building AB = 680 m, tower CD; AE is horizontal from A with E on CD.\nFrom A elevation of C is 45° ⇒ CE = AE = BD = x, so CD = 680 + x.\nFrom B elevation of C is 60° ⇒ CD = x√3.\n680 + x = x√3 ⇒ x = 680/(√3 − 1) = 340(√3 + 1).\nCD = 680 + 340√3 + 340 = 1020 + 340√3 = 340(3 + √3).",
    "exam": "CGL Tier II - 7 March 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 21,
    "question": "If a cotφ + b cosecφ = p and b cotφ + a cosecφ = q then p² − q² is equal to____.",
    "options": [
      "b² − a²",
      "a² − b²",
      "b − a",
      "a² + b²"
    ],
    "correct": 0,
    "answer": "b² − a²",
    "solution": "a cotφ + b cosecφ = p and b cotφ + a cosecφ = q.\nSquare and subtract: p² − q² = a²cot²φ + b²cosec²φ − b²cot²φ − a²cosec²φ (the 2ab cotφ cosecφ terms cancel).\np² − q² = (b² − a²)(cosec²φ − cot²φ).\ncosec²φ − cot²φ = 1, so p² − q² = b² − a².",
    "exam": "CGL Tier II - 7 March 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 22,
    "question": "(sinφ + cosecφ)² + (cosφ + secφ)² = ?",
    "options": [
      "5 + tan²φ + cot²φ",
      "7 + tan²φ − cot²φ",
      "7 + tan²φ + cot²φ",
      "5 + tan²φ − cot²φ"
    ],
    "correct": 2,
    "answer": "7 + tan²φ + cot²φ",
    "solution": "(sinφ + cosecφ)² = sin²φ + cosec²φ + 2.\n(cosφ + secφ)² = cos²φ + sec²φ + 2.\nSum = (sin²φ + cos²φ) + cosec²φ + sec²φ + 4 = 5 + cosec²φ + sec²φ.\ncosec²φ = 1 + cot²φ and sec²φ = 1 + tan²φ.\nSum = 7 + tan²φ + cot²φ.",
    "exam": "CGL Tier II - 7 March 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 23,
    "question": "From the top of an upright pole 24√3 feet high, the angle of elevation of the top of an upright tower was 60°. If the foot of the pole was 60 feet away from the foot of the tower, what tall (in feet) was the tower?",
    "options": [
      "84√3",
      "36√3",
      "44√3",
      "60√3"
    ],
    "correct": 0,
    "answer": "84√3",
    "solution": "Pole AB = 24√3 ft, tower CD = h, distance BD = 60 ft.\nFrom A the top C is seen at 60°: tan60° = (h − 24√3)/60.\nh − 24√3 = 60√3.\nh = 84√3 ft.",
    "exam": "CGL Tier II - 6 March 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 24,
    "question": "Find the exact value of cos 120°.",
    "options": [
      "1",
      "0",
      "-0.5",
      "0.5"
    ],
    "correct": 2,
    "answer": "-0.5",
    "solution": "cos120° = cos(90° + 30°).\ncos(90° + x) = −sin x, so cos120° = −sin30°.\n= −1/2 = −0.5.",
    "exam": "CGL Tier II - 6 March 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 25,
    "question": "Two pillars of equal height stand on either side of a roadway which is 150 m wide. At a point in the road between pillars, the elevations of the pillars are x° and y° that tan x° = 2/5, tan y° = 3/5, then the height of each pillar is:",
    "options": [
      "39 m",
      "36 m",
      "42 m",
      "33 m"
    ],
    "correct": 1,
    "answer": "36 m",
    "solution": "Two equal pillars of height h are 150 m apart; a point between them is a m from one and (150 − a) m from the other.\nElevation tangents: h/(150 − a) = 2/5 and h/a = 3/5.\nEquate h: (2/5)(150 − a) = (3/5)a ⇒ 300 − 2a = 3a ⇒ a = 60.\nh = (3/5) × 60 = 36 m.",
    "exam": "CGL Tier II - 26 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 26,
    "question": "From the top of a tower, the angle of depression of the top of a 10 m high building is 60°. If the distance between the tower and the building is 50√3 m, find the height of the tower.",
    "options": [
      "150 m",
      "100 m",
      "160 m",
      "140 m"
    ],
    "correct": 2,
    "answer": "160 m",
    "solution": "Tower AB; building DE of height 10 m at horizontal distance DC = 50√3 m; C lies on AB level with D.\nAngle of depression of D from A is 60°, so ∠ADC = 60° (alternate angles).\ntan60° = AC/(50√3) ⇒ AC = 50√3 × √3 = 150 m.\nTower height = AC + CB = 150 + 10 = 160 m.",
    "exam": "CGL Tier II - 26 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 27,
    "question": "If sin x = 3/10 then what is the value of tan x + cot x = ?",
    "options": [
      "100/(3√91)",
      "100/(2√83)",
      "100/(7√95)",
      "100/(3√85)"
    ],
    "correct": 0,
    "answer": "100/(3√91)",
    "solution": "sin x = 3/10, so perpendicular = 3 and hypotenuse = 10.\nBase = √(10² − 3²) = √91.\ntan x = 3/√91 and cot x = √91/3.\ntan x + cot x = (9 + 91)/(3√91) = 100/(3√91).",
    "exam": "CGL - 20 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 28,
    "question": "If secθ + tanθ = 5, then find the value of tanθ.",
    "options": [
      "5/12",
      "13/5",
      "13/3",
      "12/5"
    ],
    "correct": 3,
    "answer": "12/5",
    "solution": "secθ + tanθ = 5 ... (1)\nSince sec²θ − tan²θ = 1, secθ − tanθ = 1/5 ... (2)\nSubtract (2) from (1): 2tanθ = 5 − 1/5 = 24/5.\ntanθ = 12/5.",
    "exam": "CGL - 18 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 29,
    "question": "If sin (a + b) = 1 and cos (a − b) = 1/2, then find a.",
    "options": [
      "75°",
      "30°",
      "15°",
      "45°"
    ],
    "correct": 0,
    "answer": "75°",
    "solution": "sin(a + b) = 1 = sin 90°, so a + b = 90°.\ncos(a − b) = 1/2 = cos 60°, so a − b = 60°.\nAdding: 2a = 150°.\na = 75°.",
    "exam": "CGL - 14 July 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 30,
    "question": "If cosθ = √3/2, then tan²θ cos²θ = ?",
    "options": [
      "1/√3",
      "1/4",
      "1/2",
      "√3"
    ],
    "correct": 1,
    "answer": "1/4",
    "solution": "cosθ = √3/2 gives θ = 30°.\ntan²30° = (1/√3)² = 1/3.\ncos²30° = (√3/2)² = 3/4.\nProduct = 1/3 × 3/4 = 1/4.",
    "exam": "CGL - 14 July 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 31,
    "question": "If {(3sinθ − cosθ)/(cosθ + sinθ)} = 1, then the value of cotθ is:",
    "options": [
      "3",
      "0",
      "1",
      "2"
    ],
    "correct": 2,
    "answer": "1",
    "solution": "(3sinθ − cosθ)/(cosθ + sinθ) = 1.\nDivide top and bottom by sinθ: (3 − cotθ)/(cotθ + 1) = 1.\n3 − cotθ = cotθ + 1.\n2cotθ = 2, so cotθ = 1.",
    "exam": "CGL - 14 July 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 32,
    "question": "If sin t + cos t = 4/5 then, find sin t · cos t.",
    "options": [
      "9/50",
      "-9/50",
      "9/25",
      "-9/25"
    ],
    "correct": 1,
    "answer": "-9/50",
    "solution": "sin t + cos t = 4/5.\nSquare: sin²t + cos²t + 2 sin t cos t = 16/25.\n1 + 2 sin t cos t = 16/25.\n2 sin t cos t = −9/25, so sin t cos t = −9/50.",
    "exam": "CGL - 17 July 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 33,
    "question": "If a cotθ + b cosecθ = p and b cotθ + a cosecθ = q then p² − q² is equal to",
    "options": [
      "a² + b²",
      "a² − b²",
      "b² − a²",
      "b − a"
    ],
    "correct": 2,
    "answer": "b² − a²",
    "solution": "p = a cotθ + b cosecθ, q = b cotθ + a cosecθ.\np² − q² = (a² − b²)cot²θ + (b² − a²)cosec²θ (the 2ab cotθ cosecθ terms cancel).\n= (b² − a²)(cosec²θ − cot²θ).\nSince cosec²θ − cot²θ = 1, p² − q² = b² − a².",
    "exam": "CGL - 17 July 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 34,
    "question": "Select the incorrect formula from the following Options.",
    "options": [
      "sec²θ − tan²θ = 1",
      "sin²θ + cos²θ = 1",
      "cosec²θ − cot²θ = 1",
      "sec²θ + cos²θ = 1"
    ],
    "correct": 3,
    "answer": "sec²θ + cos²θ = 1",
    "solution": "Test each option with θ = 45°.\nsec²45° − tan²45° = 2 − 1 = 1 (true).\nsin²45° + cos²45° = 1/2 + 1/2 = 1 (true).\ncosec²45° − cot²45° = 2 − 1 = 1 (true).\nsec²45° + cos²45° = 2 + 1/2 = 5/2 ≠ 1, so this one is incorrect.",
    "exam": "CGL - 17 July 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 35,
    "question": "Find the value of sin²25° + sin²65°.",
    "options": [
      "-1",
      "1/2",
      "0",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "sin 65° = sin(90° − 25°) = cos 25°.\nSo sin²25° + sin²65° = sin²25° + cos²25°.\n= 1.",
    "exam": "CGL - 17 July 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 36,
    "question": "If sec²φ + tan²φ = 25/18, then the value of sec⁴φ − tan⁴φ is:",
    "options": [
      "18/25",
      "25/12",
      "25/9",
      "25/18"
    ],
    "correct": 3,
    "answer": "25/18",
    "solution": "sec⁴φ − tan⁴φ = (sec²φ + tan²φ)(sec²φ − tan²φ).\nsec²φ − tan²φ = 1.\nSo the value = sec²φ + tan²φ = 25/18.",
    "exam": "CGL - 14 July 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 37,
    "question": "Find the value of cos47° sec133° + sin44° cosec136°.",
    "options": [
      "1/2",
      "1",
      "0",
      "-1"
    ],
    "correct": 2,
    "answer": "0",
    "solution": "sec 133° = sec(180° − 47°) = −sec 47°.\ncosec 136° = cosec(180° − 44°) = cosec 44°.\ncos47° × (−1/cos47°) = −1.\nsin44° × (1/sin44°) = 1.\nSum = −1 + 1 = 0.",
    "exam": "CGL - 17 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 38,
    "question": "If tan(π/6) + sec(π/6) = x then find x.",
    "options": [
      "√3",
      "1/√3",
      "-1/√3",
      "2/√3"
    ],
    "correct": 0,
    "answer": "√3",
    "solution": "tan(π/6) = 1/√3 and sec(π/6) = 2/√3.\nx = 1/√3 + 2/√3 = 3/√3.\nx = √3.",
    "exam": "CGL - 17 July 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 39,
    "question": "If sinφ = 4/5, then find the value of tanφ − cotφ",
    "options": [
      "5/12",
      "7/9",
      "7/12",
      "7/8"
    ],
    "correct": 2,
    "answer": "7/12",
    "solution": "sinφ = 4/5, so cosφ = √(1 − 16/25) = 3/5.\ntanφ = (4/5)/(3/5) = 4/3.\ncotφ = 3/4.\ntanφ − cotφ = 4/3 − 3/4 = (16 − 9)/12 = 7/12.",
    "exam": "CGL - 17 July 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 40,
    "question": "Evaluate the following:\nsin 25° sin 65° − cos 25° cos 65°",
    "options": [
      "40",
      "4",
      "0",
      "1"
    ],
    "correct": 2,
    "answer": "0",
    "solution": "sin 65° = cos 25° and cos 65° = sin 25°.\nsin25° sin65° − cos25° cos65° = sin25° cos25° − cos25° sin25°.\n= 0.",
    "exam": "CGL - 14 July 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 41,
    "question": "Evaluate the following:\ncos(36° + A)·cos(36° − A) + cos(54° + A)·cos(54° − A)",
    "options": [
      "sin 2A",
      "cos A",
      "sin A",
      "cos 2A"
    ],
    "correct": 3,
    "answer": "cos 2A",
    "solution": "cos(36° + A) = sin(54° − A) and cos(36° − A) = sin(54° + A).\nExpression = cos(54° + A)cos(54° − A) + sin(54° + A)sin(54° − A).\nThis is cos(X − Y) with X = 54° + A, Y = 54° − A.\n= cos(2A).",
    "exam": "CGL - 14 July 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 42,
    "question": "What is the value of sec²54° − cot²36° + (3/2) sin²37° × sin²37° × sec²53° + (2/√3) tan60°?",
    "options": [
      "5/2",
      "9/2",
      "3/2",
      "7/2"
    ],
    "correct": 1,
    "answer": "9/2",
    "solution": "As printed, sin²37° appears twice; the intended expression is sec²54° − cot²36° + (3/2) sin²37° × sec²53° + (2/√3) tan60°.\ncot 36° = tan 54°, so sec²54° − cot²36° = sec²54° − tan²54° = 1.\nsec 53° = cosec 37°, so (3/2) sin²37° × sec²53° = (3/2) × 1 = 3/2.\n(2/√3) tan 60° = (2/√3) × √3 = 2.\nTotal = 1 + 3/2 + 2 = 9/2.",
    "exam": "CGL - 14 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 43,
    "question": "If secφ + cosφ = 32, then sec²φ + cos²φ is ______.",
    "options": [
      "1000",
      "1022",
      "1024",
      "1020"
    ],
    "correct": 1,
    "answer": "1022",
    "solution": "secφ + cosφ = 32.\nSquare: sec²φ + cos²φ + 2 secφ cosφ = 1024.\nsecφ cosφ = 1, so sec²φ + cos²φ = 1024 − 2.\n= 1022.",
    "exam": "CGL - 14 July 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 44,
    "question": "Using trigonometric formulas, find the value of (sin(x − y)/sin(x + y)) × ((tanx + tany)/(tanx − tany))",
    "options": [
      "-2",
      "2",
      "0",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "Take x = 60°, y = 30°.\nsin(x − y)/sin(x + y) = sin30°/sin90° = 1/2.\n(tan60° + tan30°)/(tan60° − tan30°) = (√3 + 1/√3)/(√3 − 1/√3) = (4/√3)/(2/√3) = 2.\nProduct = 1/2 × 2 = 1.",
    "exam": "CGL - 18 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 45,
    "question": "If cot A = 12/5, then the value of (sin A + cos A) × cosec A is ______.",
    "options": [
      "13/5",
      "17/5",
      "14/5",
      "1"
    ],
    "correct": 1,
    "answer": "17/5",
    "solution": "cot A = 12/5: base 12, perpendicular 5.\nHypotenuse = √(144 + 25) = 13.\nsin A = 5/13, cos A = 12/13, cosec A = 13/5.\n(sin A + cos A) × cosec A = (17/13) × (13/5) = 17/5.",
    "exam": "CGL - 18 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 46,
    "question": "If tan(A/2) = x, then find x.",
    "options": [
      "√(1 + cosA)/√(1 − cosA)",
      "√(1 − sinA)/√(1 + cosA)",
      "√(1 − cosA)/√(1 + cosA)",
      "√(cosA − 1)/√(1 + cosA)"
    ],
    "correct": 2,
    "answer": "√(1 − cosA)/√(1 + cosA)",
    "solution": "cos 2B = 1 − 2sin²B and cos 2B = 2cos²B − 1.\nSo 2sin²B = 1 − cos 2B and 2cos²B = 1 + cos 2B.\nDivide: tan²B = (1 − cos 2B)/(1 + cos 2B).\nPut B = A/2: tan²(A/2) = (1 − cosA)/(1 + cosA).\ntan(A/2) = √(1 − cosA)/√(1 + cosA).",
    "exam": "CGL - 18 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 47,
    "question": "The value of (1/sinθ + 1/tanθ)(1/sinθ − 1/tanθ) is:",
    "options": [
      "0",
      "2",
      "3",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "1/tanθ = cosθ/sinθ.\nFirst bracket = (1 + cosθ)/sinθ; second = (1 − cosθ)/sinθ.\nProduct = (1 − cos²θ)/sin²θ.\n= sin²θ/sin²θ = 1.",
    "exam": "CGL - 18 July 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 48,
    "question": "Simplify the following:\nsin 2x + 2 sin 4x + sin 6x",
    "options": [
      "4 cos²x sin 4x",
      "4 cos²x sin x",
      "2 cos²x sin 4x",
      "4 sin²x sin 4x"
    ],
    "correct": 0,
    "answer": "4 cos²x sin 4x",
    "solution": "sin 2x + sin 6x = 2 sin 4x cos 2x (sum-to-product).\nExpression = 2 sin 4x cos 2x + 2 sin 4x = 2 sin 4x (cos 2x + 1).\ncos 2x + 1 = 2cos²x.\nSo the value = 4 cos²x sin 4x.",
    "exam": "CGL - 18 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 49,
    "question": "If sinA = −3/5, A lies in III quadrant, the value of secA is:",
    "options": [
      "−4/5",
      "−5/4",
      "−3/4",
      "3/4"
    ],
    "correct": 1,
    "answer": "−5/4",
    "solution": "sin A = −3/5 with A in the third quadrant.\nIn magnitude: perpendicular 3, hypotenuse 5, base = √(25 − 9) = 4.\nIn quadrant III cos A is negative, so cos A = −4/5.\nsec A = 1/cos A = −5/4.",
    "exam": "CGL - 18 July 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 50,
    "question": "If sin (5x − 25°) = cos(5y + 25°), where 5x − 25° and 5y + 25° are acute angles, then the value of (x + y) is:",
    "options": [
      "50°",
      "40°",
      "18°",
      "16°"
    ],
    "correct": 2,
    "answer": "18°",
    "solution": "sin(5x − 25°) = cos(5y + 25°) with both angles acute.\nSo (5x − 25°) + (5y + 25°) = 90°.\n5x + 5y = 90°.\nx + y = 18°.",
    "exam": "CGL - 18 July 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 51,
    "question": "Which of the following is a FALSE statement?",
    "options": [
      "tan²A = 1 − sec²A",
      "sin A = tan A × cos A",
      "cosec²A − 1 = cot²A",
      "cos A × sec A = 1"
    ],
    "correct": 0,
    "answer": "tan²A = 1 − sec²A",
    "solution": "Check each identity.\n1 − sec²A = −tan²A, not tan²A, so option 1 is incorrect.\ntanA × cosA = (sinA/cosA) × cosA = sinA (true).\ncosec²A − 1 = cot²A (true).\ncosA × secA = 1 (true).\nSo option 1 is the incorrect one.",
    "exam": "CGL - 18 July 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 52,
    "question": "Find the value of the following expression.\n12(sin⁴θ + cos⁴θ) + 18(sin⁶θ + cos⁶θ) + 78sin²θ cos²θ",
    "options": [
      "30",
      "40",
      "10",
      "20"
    ],
    "correct": 0,
    "answer": "30",
    "solution": "sin⁴θ + cos⁴θ = 1 − 2sin²θcos²θ.\nsin⁶θ + cos⁶θ = 1 − 3sin²θcos²θ.\nExpression = 12 − 24s²c² + 18 − 54s²c² + 78s²c² (s²c² = sin²θcos²θ).\nThe s²c² terms cancel (−24 − 54 + 78 = 0).\nValue = 12 + 18 = 30.",
    "exam": "CGL - 18 July 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 53,
    "question": "If cosx = −1/2, x lies in the third quadrant, then tanx = ?",
    "options": [
      "√3",
      "√3/2",
      "2/√3",
      "1/√3"
    ],
    "correct": 0,
    "answer": "√3",
    "solution": "cos x = −1/2 and x lies in the third quadrant, where tan is positive.\nReference angle: cos 60° = 1/2, so the reference angle is 60°.\ntan x = +tan 60° = √3.",
    "exam": "CGL - 17 July 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 54,
    "question": "Using cos(A + B) = cosA cosB − sinA sinB, find the value of cos75°.",
    "options": [
      "(√5 − 1)/4",
      "(√5 + 1)/4",
      "(√6 − √2)/4",
      "(√6 + √2)/4"
    ],
    "correct": 2,
    "answer": "(√6 − √2)/4",
    "solution": "cos 75° = cos(45° + 30°) = cos45°cos30° − sin45°sin30°.\n= (1/√2)(√3/2) − (1/√2)(1/2).\n= (√3 − 1)/(2√2).\nMultiply top and bottom by √2: (√6 − √2)/4.",
    "exam": "CGL - 17 July 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 55,
    "question": "A person standing at a distance looks at a building having a height of 1000 metres. The angle between the top of the building and the ground is 30°. At what approximate distance (in metres) is the person standing away from the building.",
    "options": [
      "1000",
      "936",
      "1732",
      "1542"
    ],
    "correct": 2,
    "answer": "1732",
    "solution": "Let the distance from the building be x m; height = 1000 m, angle of elevation = 30°.\ntan 30° = 1000/x.\n1/√3 = 1000/x, so x = 1000√3.\nx = 1000 × 1.732 = 1732 m.",
    "exam": "CGL - 17 July 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 56,
    "question": "(sin⁴θ + cos⁴θ)/(1 − 2sin²θ·cos²θ) = ______.",
    "options": [
      "1",
      "2",
      "-1",
      "0"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "sin⁴θ + cos⁴θ = (sin²θ + cos²θ)² − 2sin²θcos²θ.\n= 1 − 2sin²θcos²θ.\nSo the numerator equals the denominator 1 − 2sin²θcos²θ.\nValue = 1.",
    "exam": "CGL - 17 July 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 57,
    "question": "The following expression is equal to.\ncot85° + cos75°",
    "options": [
      "tan85° + sin75°",
      "tan5° + sin15°",
      "tan85° − sin75°",
      "tan5° − sin15°"
    ],
    "correct": 1,
    "answer": "tan5° + sin15°",
    "solution": "cot 85° = cot(90° − 5°) = tan 5°.\ncos 75° = cos(90° − 15°) = sin 15°.\nSo cot 85° + cos 75° = tan 5° + sin 15°.",
    "exam": "CGL - 20 July 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 58,
    "question": "2tanA/(1 + tan²A) = ?",
    "options": [
      "cos2A",
      "sinA",
      "cosA",
      "sin2A"
    ],
    "correct": 3,
    "answer": "sin2A",
    "solution": "Write tanA = sinA/cosA.\n1 + tan²A = (cos²A + sin²A)/cos²A = 1/cos²A.\n2tanA/(1 + tan²A) = (2sinA/cosA) × cos²A.\n= 2 sinA cosA = sin 2A.",
    "exam": "CGL - 20 July 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 59,
    "question": "Find the value of sin (50° + θ) − cos(40° − θ).",
    "options": [
      "1/2",
      "-1",
      "0",
      "1"
    ],
    "correct": 2,
    "answer": "0",
    "solution": "50° + θ = 90° − (40° − θ).\nSo sin(50° + θ) = cos(40° − θ).\nsin(50° + θ) − cos(40° − θ) = 0.",
    "exam": "CGL - 20 July 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 60,
    "question": "Solve the given expression. [sec²(90° − θ) − cot²θ]/[2(sin²35° + sin²55°)]",
    "options": [
      "0.5",
      "2",
      "1.5",
      "1"
    ],
    "correct": 0,
    "answer": "0.5",
    "solution": "sec(90° − θ) = cosecθ, so numerator = cosec²θ − cot²θ = 1.\nsin 55° = cos 35°, so sin²35° + sin²55° = sin²35° + cos²35° = 1.\nDenominator = 2 × 1 = 2.\nValue = 1/2 = 0.5.",
    "exam": "CGL - 20 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 61,
    "question": "cosec 2910° + sec 4260° + tan 2565° + cot 1755° = ?",
    "options": [
      "3",
      "1",
      "4",
      "0"
    ],
    "correct": 2,
    "answer": "4",
    "solution": "Remove full turns of 360°: 2910° = 8×360° + 30°, so cosec 2910° = cosec 30° = 2.\n4260° = 11×360° + 300°, so sec 4260° = sec 300° = sec 60° = 2.\n2565° = 7×360° + 45°, so tan 2565° = tan 45° = 1.\n1755° = 4×360° + 315°, so cot 1755° = cot 315° = −1.\nSum = 2 + 2 + 1 − 1 = 4.",
    "exam": "CGL - 20 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 62,
    "question": "If sin 23° = a/b, then the value of sec 23° − sin 67° is ______.",
    "options": [
      "a²/√(b² − a²)",
      "(b² − a²)/(ab)",
      "a²/(b√(b² + a²))",
      "a²/(b√(b² − a²))"
    ],
    "correct": 3,
    "answer": "a²/(b√(b² − a²))",
    "solution": "sin 23° = a/b, so cos 23° = √(b² − a²)/b.\nsin 67° = cos 23°.\nsec 23° − sin 67° = 1/cos23° − cos23° = (1 − cos²23°)/cos23° = sin²23°/cos23°.\n= (a²/b²) × b/√(b² − a²).\n= a²/(b√(b² − a²)).",
    "exam": "CGL - 14 July 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 63,
    "question": "If cosβ/secα = 15 and sinβ/secα = 16, then the value of sin²β is ______.",
    "options": [
      "256/481",
      "−256/481",
      "481/256",
      "−481/256"
    ],
    "correct": 0,
    "answer": "256/481",
    "solution": "cosβ = 15 secα and sinβ = 16 secα.\nDivide: tanβ = 16/15, so perpendicular 16, base 15.\nHypotenuse² = 256 + 225 = 481.\nsin²β = 256/481.",
    "exam": "CGL - 14 July 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 64,
    "question": "What is the value of sin30° + cos30° + tan30°?",
    "options": [
      "(5 + √3)/(2√3)",
      "(5 − √3)/(2√3)",
      "(5 + √3)/√3",
      "(5 − √3)/√3"
    ],
    "correct": 0,
    "answer": "(5 + √3)/(2√3)",
    "solution": "sin30° = 1/2, cos30° = √3/2, tan30° = 1/√3.\nSum = (1 + √3)/2 + 1/√3.\nCommon denominator 2√3: (√3 + 3 + 2)/(2√3).\n= (5 + √3)/(2√3).",
    "exam": "CGL - 14 July 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 65,
    "question": "If secθ + tanθ = 5, (θ ≠ 0), then secθ is equal to:",
    "options": [
      "(5 1/5)",
      "(1/2)(3 + 1/3)",
      "(1/2)(5 + 1/5)",
      "(3 + 1/3)"
    ],
    "correct": 2,
    "answer": "(1/2)(5 + 1/5)",
    "solution": "secθ + tanθ = 5 ... (1)\nsec²θ − tan²θ = 1 gives secθ − tanθ = 1/5 ... (2)\nAdd: 2secθ = 5 + 1/5.\nsecθ = (1/2)(5 + 1/5).",
    "exam": "CGL - 14 July 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 66,
    "question": "Simplify the following: (sin³α + cos³α)/(sinα + cosα)",
    "options": [
      "1 + sin α cos α",
      "tan α",
      "1 − sin α cos α",
      "sec α"
    ],
    "correct": 2,
    "answer": "1 − sin α cos α",
    "solution": "sin³α + cos³α = (sinα + cosα)(sin²α + cos²α − sinα cosα).\nDivide by (sinα + cosα): result = sin²α + cos²α − sinα cosα.\n= 1 − sinα cosα.",
    "exam": "CGL - 14 July 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 67,
    "question": "If cosx + sinx = √2 cosx, What is the value of (cosx − sinx)² + (cosx + sinx)²?",
    "options": [
      "2",
      "1",
      "0",
      "1/√2"
    ],
    "correct": 0,
    "answer": "2",
    "solution": "(cosx − sinx)² + (cosx + sinx)².\nThe ±2 sinx cosx terms cancel.\n= 2(cos²x + sin²x) = 2.",
    "exam": "CGL - 19 July 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 68,
    "question": "The value of cos²32° − sin²58° is:",
    "options": [
      "1/2",
      "-1",
      "1",
      "0"
    ],
    "correct": 3,
    "answer": "0",
    "solution": "cos 32° = sin(90° − 32°) = sin 58°.\ncos²32° − sin²58° = sin²58° − sin²58°.\n= 0.",
    "exam": "CGL - 19 July 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 69,
    "question": "If sinθ − cosθ = 0, then find the value of (sin³θ − cos³θ).",
    "options": [
      "0",
      "2",
      "1",
      "1/√2"
    ],
    "correct": 0,
    "answer": "0",
    "solution": "sin³θ − cos³θ = (sinθ − cosθ)(sin²θ + cos²θ + sinθ cosθ).\nsinθ − cosθ = 0.\nSo the product = 0.",
    "exam": "CGL - 19 July 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 70,
    "question": "If secθ = 4/3, what is the value of tan²θ + tan⁴θ?",
    "options": [
      "112/81",
      "256/81",
      "64/27",
      "16/81"
    ],
    "correct": 0,
    "answer": "112/81",
    "solution": "secθ = 4/3, so tan²θ = sec²θ − 1 = 16/9 − 1 = 7/9.\ntan²θ + tan⁴θ = tan²θ(1 + tan²θ) = tan²θ sec²θ.\n= 7/9 × 16/9 = 112/81.",
    "exam": "CGL - 19 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 71,
    "question": "Using cot(A − B) = (cotA cotB + 1)/(cotB − cotA), find the value of cot15°.",
    "options": [
      "2 + √3",
      "2 − √3",
      "√3 − 1",
      "√3 + 1"
    ],
    "correct": 0,
    "answer": "2 + √3",
    "solution": "cot 15° = cot(45° − 30°) = (cot45° cot30° + 1)/(cot30° − cot45°).\n= (√3 + 1)/(√3 − 1).\nMultiply by (√3 + 1)/(√3 + 1): (√3 + 1)²/(3 − 1) = (4 + 2√3)/2.\n= 2 + √3.",
    "exam": "CGL - 19 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 72,
    "question": "Find the value of the given expression.\n(4/3) tan²45° + 3 cos²30° − 2 sec²30° − (3/4) cot²60°",
    "options": [
      "2/3",
      "3/2",
      "√2/3",
      "√3/2"
    ],
    "correct": 0,
    "answer": "2/3",
    "solution": "tan45° = 1, cos30° = √3/2, sec30° = 2/√3, cot60° = 1/√3.\n(4/3)(1) + 3(3/4) − 2(4/3) − (3/4)(1/3).\n= 4/3 + 9/4 − 8/3 − 1/4.\n= (16 + 27 − 32 − 3)/12 = 8/12 = 2/3.",
    "exam": "CGL - 18 July 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 73,
    "question": "The maximum value of (sin¹²θ + cos²⁰θ) for all the real values of θ is:",
    "options": [
      "2",
      "3",
      "1",
      "0"
    ],
    "correct": 2,
    "answer": "1",
    "solution": "Since 0 ≤ sin²θ, cos²θ ≤ 1, higher powers are smaller: sin¹²θ ≤ sin²θ and cos²⁰θ ≤ cos²θ, so the sum ≤ 1.\nAt θ = 90°: sin90° = 1, cos90° = 0.\nValue = 1¹² + 0 = 1, so the maximum is 1.",
    "exam": "CGL - 20 July 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 74,
    "question": "Find the value of (2/3) tan²60° + 3 cos²30° − 2 sec²30° − (3/4) cot²60°.",
    "options": [
      "2.33",
      "2.01",
      "1.33",
      "3.33"
    ],
    "correct": 2,
    "answer": "1.33",
    "solution": "tan²60° = 3, cos²30° = 3/4, sec²30° = 4/3, cot²60° = 1/3.\n(2/3)(3) + 3(3/4) − 2(4/3) − (3/4)(1/3).\n= 2 + 9/4 − 8/3 − 1/4 = 2 + 2 − 8/3.\n= 4/3 ≈ 1.33.",
    "exam": "CGL - 20 July 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 75,
    "question": "What is the value of sin(−405°)?",
    "options": [
      "√5/2",
      "1/2",
      "−1/2",
      "−1/√2"
    ],
    "correct": 3,
    "answer": "−1/√2",
    "solution": "sin(−x) = −sin x, so sin(−405°) = −sin 405°.\n405° = 360° + 45°, so sin 405° = sin 45° = 1/√2.\nsin(−405°) = −1/√2.",
    "exam": "CGL - 20 July 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 76,
    "question": "Find the exact value of cos 120°.",
    "options": [
      "-0.5",
      "0",
      "0.5",
      "1"
    ],
    "correct": 0,
    "answer": "-0.5",
    "solution": "120° is in the second quadrant, where cosine is negative.\ncos 120° = cos(180° − 60°) = −cos 60°.\n= −1/2 = −0.5.",
    "exam": "CGL - 18 July 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 77,
    "question": "Using tan (A − B) = (tanA − tanB)/(1 + tanA tanB), find the value of tan15°.",
    "options": [
      "√3 + 1",
      "√3 − 1",
      "2 − √3",
      "2 + √3"
    ],
    "correct": 2,
    "answer": "2 − √3",
    "solution": "tan 15° = tan(45° − 30°) = (tan45° − tan30°)/(1 + tan45° tan30°).\n= (1 − 1/√3)/(1 + 1/√3) = (√3 − 1)/(√3 + 1).\nMultiply by (√3 − 1)/(√3 − 1): (√3 − 1)²/2 = (4 − 2√3)/2.\n= 2 − √3.",
    "exam": "CGL - 18 July 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 78,
    "question": "If (sinx − cosx)/(sinx + cosx) = 2/5, then the value of (1 + cot²x)/(1 − cot²x)?",
    "options": [
      "2.25",
      "1.45",
      "3.75",
      "5.25"
    ],
    "correct": 1,
    "answer": "1.45",
    "solution": "(sinx − cosx)/(sinx + cosx) = 2/5; divide by sinx: (1 − cotx)/(1 + cotx) = 2/5.\n5 − 5cotx = 2 + 2cotx, so cotx = 3/7.\ncot²x = 9/49.\n(1 + cot²x)/(1 − cot²x) = (58/49)/(40/49) = 58/40 = 1.45.",
    "exam": "CGL - 19 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 79,
    "question": "Find the value of (sinθ + cosθ)² + (sinθ − cosθ)².",
    "options": [
      "4",
      "0",
      "2",
      "1"
    ],
    "correct": 2,
    "answer": "2",
    "solution": "(sinθ + cosθ)² + (sinθ − cosθ)².\nThe ±2 sinθ cosθ terms cancel.\n= 2(sin²θ + cos²θ) = 2.",
    "exam": "CGL - 19 July 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 80,
    "question": "If (cosA/(1 − sinA)) + (cosA/(1 + sinA)) = 4, then what will be the value of A? (0° < A < 90°)",
    "options": [
      "90°",
      "45°",
      "60°",
      "30°"
    ],
    "correct": 2,
    "answer": "60°",
    "solution": "Take the LCM: cosA(1 + sinA) + cosA(1 − sinA) over (1 − sin²A).\nNumerator = 2cosA, denominator = cos²A, so the sum = 2/cosA.\n2/cosA = 4 ⇒ cosA = 1/2.\nHence A = 60°.",
    "exam": "CGL - 19 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 81,
    "question": "What is the value of sec²A − tan²A?",
    "options": [
      "0",
      "cot²A",
      "1",
      "sin²A"
    ],
    "correct": 2,
    "answer": "1",
    "solution": "Write sec²A = 1/cos²A and tan²A = sin²A/cos²A.\nsec²A − tan²A = (1 − sin²A)/cos²A.\n1 − sin²A = cos²A, so the value is cos²A/cos²A = 1.",
    "exam": "CGL - 20 July 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 82,
    "question": "A vertical pole of 28 m in height casts a 19.2 m long shadow. At the same time, find the length of the shadow cast by another pole of 52.5 m in height.",
    "options": [
      "36 cm",
      "35 cm",
      "40 cm",
      "30 cm"
    ],
    "correct": 0,
    "answer": "36 cm",
    "solution": "At the same time, shadow/height is the same for both poles.\nL/52.5 = 19.2/28.\nL = 19.2 × 52.5 ÷ 28 = 1008 ÷ 28 = 36.\nThe heights are in metres, so the shadow is 36 m; the options print the unit as cm, so choose 36.",
    "exam": "CGL - 20 July 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 83,
    "question": "Find the value of cos41°/sin49° + sin51°/cos39°",
    "options": [
      "4",
      "2",
      "3",
      "1"
    ],
    "correct": 1,
    "answer": "2",
    "solution": "Use cos41 = cos(90 − 49) = sin49 and sin51 = sin(90 − 39) = cos39.\ncos41/sin49 = sin49/sin49 = 1.\nsin51/cos39 = cos39/cos39 = 1.\nSum = 1 + 1 = 2.",
    "exam": "CGL - 20 July 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 84,
    "question": "For any acute angle θ, sinθ + sin²θ = 1 then the value of cos²θ + cos⁴θ = ______.",
    "options": [
      "0",
      "1",
      "2",
      "-1"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "sinθ + sin²θ = 1 ⇒ sinθ = 1 − sin²θ = cos²θ.\nThen cos⁴θ = (cos²θ)² = sin²θ.\ncos²θ + cos⁴θ = sinθ + sin²θ = 1.",
    "exam": "CGL - 19 July 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 85,
    "question": "If 2 cot x = 5, then what is (2cosx − sinx)/(2cosx + sinx) equal to?",
    "options": [
      "3/4",
      "1/3",
      "5/6",
      "2/3"
    ],
    "correct": 3,
    "answer": "2/3",
    "solution": "2cot x = 5 ⇒ cot x = 5/2.\nDivide numerator and denominator of (2cos x − sin x)/(2cos x + sin x) by sin x.\nExpression = (2cot x − 1)/(2cot x + 1).\n= (5 − 1)/(5 + 1) = 4/6 = 2/3.",
    "exam": "CGL - 19 July 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 86,
    "question": "Find the value of √[(1 − sin3θ)/(1 + sin3θ)]",
    "options": [
      "sec 3θ − tan 3θ",
      "(sec 3θ − tan 3θ)³",
      "(sec 3θ − tan 3θ)²",
      "sec 3θ + tan 3θ"
    ],
    "correct": 0,
    "answer": "sec 3θ − tan 3θ",
    "solution": "Multiply inside the root by (1 − sin3θ)/(1 − sin3θ).\n√[(1 − sin3θ)/(1 + sin3θ)] = √[(1 − sin3θ)²/cos²3θ] = (1 − sin3θ)/cos3θ.\n(1 − sin3θ)/cos3θ = sec3θ − tan3θ.\nCheck with θ = 15°: both sides equal √2 − 1.",
    "exam": "CGL - 21 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 87,
    "question": "The value of tan 25°·tan 35°·tan 45°·tan 55°·tan 65° is:",
    "options": [
      "2",
      "1",
      "√3",
      "0"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "tan25° = tan(90° − 65°) = cot65°, tan35° = cot55°, tan45° = 1.\nProduct = cot65° × cot55° × 1 × tan55° × tan65°.\ncot55° × tan55° = 1 and cot65° × tan65° = 1.\nValue = 1.",
    "exam": "CGL - 21 July 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 88,
    "question": "The value of secx − cosx = ?",
    "options": [
      "tanx sinx",
      "secx tanx",
      "tanx cosx",
      "secx cosx"
    ],
    "correct": 0,
    "answer": "tanx sinx",
    "solution": "sec x − cos x = sec x − 1/sec x = (sec²x − 1)/sec x.\nsec²x − 1 = tan²x, and 1/sec x = cos x, so it equals tan²x × cos x.\ntan²x cos x = tan x × (sin x/cos x) × cos x = tan x sin x.",
    "exam": "CGL - 21 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 89,
    "question": "If secA + tanA = 3, then cosA is equal to:",
    "options": [
      "4/3",
      "3/5",
      "3/4",
      "5/3"
    ],
    "correct": 1,
    "answer": "3/5",
    "solution": "secA + tanA = 3.\nSince sec²A − tan²A = 1, secA − tanA = 1/3.\nAdding: 2secA = 3 + 1/3 = 10/3 ⇒ secA = 5/3.\ncosA = 1/secA = 3/5.",
    "exam": "CGL - 21 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 90,
    "question": "Which of the following options is NOT a correct trigonometric identity?",
    "options": [
      "1 + cot²θ = cosec²θ",
      "1 + tan²θ = sec²θ",
      "1 − sin²θ = cos²θ",
      "cos²θ − sin²θ = 1"
    ],
    "correct": 3,
    "answer": "cos²θ − sin²θ = 1",
    "solution": "1 − sin²θ = cos²θ is a true identity (option 3).\n1 + tan²θ = sec²θ is true (option 2).\n1 + cot²θ = cosec²θ is true (option 1).\ncos²θ − sin²θ − 1 = −2sin²θ, which is not an identity, so option 4 is the incorrect one.",
    "exam": "CGL - 21 July 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 91,
    "question": "What is the value of sec²θ − cot²(90° − θ)?",
    "options": [
      "2",
      "1",
      "-1",
      "0"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "cot(90° − θ) = tanθ.\nSo sec²θ − cot²(90° − θ) = sec²θ − tan²θ.\nsec²θ − tan²θ = 1.",
    "exam": "CGL - 21 July 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 92,
    "question": "A pole stands vertically on the ground with the help of a 12-metre steel wire tied to its top and affixed on the ground. If the steel wire makes an angle of 30° with the horizontal ground, then the height of the pole is equal to:",
    "options": [
      "6 meters",
      "6√3 meters",
      "8 meters",
      "8√3 meters"
    ],
    "correct": 0,
    "answer": "6 meters",
    "solution": "The wire (12 m) is the hypotenuse, making 30° with the ground; the pole height H is opposite the 30° angle.\nsin30° = H/12.\n1/2 = H/12 ⇒ H = 6 m.",
    "exam": "CHSL Tier II - 2 Nov 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 93,
    "question": "If cot⁴A + cot²A = 1, then find the value of cos⁴A − 3cos²A.",
    "options": [
      "2",
      "-1",
      "-2",
      "1"
    ],
    "correct": 1,
    "answer": "-1",
    "solution": "cot⁴A + cot²A = 1 ⇒ cot²A(cot²A + 1) = 1 ⇒ cot²A × cosec²A = 1.\nSo cos²A/sin⁴A = 1 ⇒ cos²A = sin⁴A = (1 − cos²A)².\ncos²A = 1 − 2cos²A + cos⁴A.\ncos⁴A − 3cos²A = −1.",
    "exam": "CHSL Tier II - 2 Nov 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 94,
    "question": "If cot A + cos A = p and cot A − cos A = q, then which of the following relations is correct?",
    "options": [
      "√(1/(16pq)) = p² + q²",
      "1/(4pq) = p² + q²",
      "√(16pq) = p² − q²",
      "4pq = p² + q²"
    ],
    "correct": 2,
    "answer": "√(16pq) = p² − q²",
    "solution": "Let cotA + cosA = p and cotA − cosA = q.\np² − q² = 4cotA cosA, so (p² − q²)² = 16cot²A cos²A.\npq = cot²A − cos²A = cos²A(1/sin²A − 1) = cos²A × cot²A.\nSo (p² − q²)² = 16pq, i.e. p² − q² = √(16pq).",
    "exam": "CHSL - 03 Aug 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 95,
    "question": "cosθ/(secθ − 1) + cosθ/(secθ + 1) is equal to:",
    "options": [
      "2sec²θ",
      "2cot²θ",
      "2cos²θ",
      "2sin²θ"
    ],
    "correct": 1,
    "answer": "2cot²θ",
    "solution": "Take the LCM: cosθ[(secθ + 1) + (secθ − 1)]/(sec²θ − 1).\nNumerator = 2cosθ secθ = 2.\nDenominator = sec²θ − 1 = tan²θ.\nValue = 2/tan²θ = 2cot²θ.",
    "exam": "CHSL - 02 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 96,
    "question": "If A = 60°, B = 30°, then find the value of sin A cos B + cos A sin B",
    "options": [
      "0",
      "1/2",
      "1/3",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "With A = 60°, B = 30°: sinA cosB + cosA sinB.\n= (√3/2)(√3/2) + (1/2)(1/2).\n= 3/4 + 1/4 = 1.",
    "exam": "CHSL - 02 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 97,
    "question": "If (sinθ − cosθ) = 0, then the value of sin(π − θ) + sin(π/2 − θ) is:",
    "options": [
      "1",
      "0",
      "√3",
      "√2"
    ],
    "correct": 3,
    "answer": "√2",
    "solution": "sinθ − cosθ = 0 ⇒ tanθ = 1 ⇒ θ = 45°.\nsin(π − θ) + sin(π/2 − θ) = sin135° + sin45°.\n= 1/√2 + 1/√2 = √2.",
    "exam": "CHSL - 02 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 98,
    "question": "The value of cot 13° cot 27° cot 60° cot 63° cot 77° is:",
    "options": [
      "1/√3",
      "0",
      "√3",
      "1"
    ],
    "correct": 0,
    "answer": "1/√3",
    "solution": "cot63° = cot(90° − 27°) = tan27° and cot77° = cot(90° − 13°) = tan13°.\nProduct = cot13° tan13° × cot27° tan27° × cot60°.\nEach cot × tan pair is 1.\nValue = cot60° = 1/√3.",
    "exam": "CHSL - 02 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 99,
    "question": "If sinA + sin²A = 1, then the value of the expression (cos²A + cos⁴A) is ______",
    "options": [
      "3/2",
      "1",
      "2",
      "1/2"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "sinA + sin²A = 1 ⇒ sinA = 1 − sin²A = cos²A.\ncos⁴A = (cos²A)² = sin²A.\ncos²A + cos⁴A = sinA + sin²A = 1.",
    "exam": "CHSL - 02 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 100,
    "question": "If cotθ = 9/17, find the value of cosec²θ.",
    "options": [
      "1 9/17",
      "208/289",
      "8/17",
      "1 81/289"
    ],
    "correct": 3,
    "answer": "1 81/289",
    "solution": "cosec²θ = 1 + cot²θ.\n= 1 + (9/17)² = 1 + 81/289.\n= 1 81/289 (i.e. 370/289).",
    "exam": "CHSL - 02 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 101,
    "question": "If cosθ + secθ = √3, then the value of cos³θ + sec³θ is:",
    "options": [
      "0",
      "1/√3",
      "√3",
      "2√3"
    ],
    "correct": 0,
    "answer": "0",
    "solution": "Let cosθ + secθ = √3; note cosθ × secθ = 1.\nCube: cos³θ + sec³θ + 3(cosθ secθ)(cosθ + secθ) = (√3)³ = 3√3.\ncos³θ + sec³θ + 3√3 = 3√3.\ncos³θ + sec³θ = 0.",
    "exam": "CHSL - 02 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 102,
    "question": "If cos(3α) = sin(α − 22°), where 3α < 90°, then what is the value of α?",
    "options": [
      "29°",
      "26°",
      "27°",
      "28°"
    ],
    "correct": 3,
    "answer": "28°",
    "solution": "cos3α = sin(90° − 3α).\nsin(90° − 3α) = sin(α − 22°) ⇒ 90° − 3α = α − 22°.\n4α = 112° ⇒ α = 28°.",
    "exam": "CHSL - 02 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 103,
    "question": "If secθ − tanθ = m, then 2tanθ = ?",
    "options": [
      "(1 − m)/m",
      "(1 − m²)/m",
      "(1 + m²)/m",
      "(m² − 1)/m"
    ],
    "correct": 1,
    "answer": "(1 − m²)/m",
    "solution": "secθ − tanθ = m.\nSince sec²θ − tan²θ = 1, secθ + tanθ = 1/m.\nSubtract the first from the second: 2tanθ = 1/m − m.\n2tanθ = (1 − m²)/m.",
    "exam": "CHSL - 02 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 104,
    "question": "If tanθ = 8/19, find the value of sec²θ.",
    "options": [
      "11/19",
      "1 8/19",
      "297/361",
      "1 64/361"
    ],
    "correct": 3,
    "answer": "1 64/361",
    "solution": "sec²θ = 1 + tan²θ.\n= 1 + (8/19)² = 1 + 64/361.\n= 1 64/361 (i.e. 425/361).",
    "exam": "CHSL - 02 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 105,
    "question": "The given expression is equal to:\n(1 + tan²A)/(cosec²A · tanA)",
    "options": [
      "sec²A",
      "sec A",
      "tan A",
      "tan²A"
    ],
    "correct": 2,
    "answer": "tan A",
    "solution": "1 + tan²A = sec²A, so the expression is sec²A/(cosec²A × tanA).\nsec²A/cosec²A = sin²A/cos²A = tan²A.\nSo the value is tan²A/tanA = tanA.",
    "exam": "CHSL - 03 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 106,
    "question": "The value of the expression 4(sin⁶A + cos⁶A) − 6(sin⁴A + cos⁴A) + 8 is:",
    "options": [
      "4",
      "8",
      "7",
      "6"
    ],
    "correct": 3,
    "answer": "6",
    "solution": "sin⁶A + cos⁶A = 1 − 3sin²A cos²A.\nsin⁴A + cos⁴A = 1 − 2sin²A cos²A.\nExpression = 4 − 12sin²A cos²A − 6 + 12sin²A cos²A + 8.\n= 4 − 6 + 8 = 6.",
    "exam": "CHSL - 02 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 107,
    "question": "If cos A = 63/65, then find the value of tan A + cot A (up to two places of decimal).",
    "options": [
      "4.16",
      "2.76",
      "3.19",
      "5.23"
    ],
    "correct": 0,
    "answer": "4.16",
    "solution": "cosA = 63/65, so base = 63, hypotenuse = 65.\nPerpendicular = √(65² − 63²) = √256 = 16.\ntanA = 16/63, cotA = 63/16.\ntanA + cotA = (16² + 63²)/(63 × 16) = 4225/1008 ≈ 4.19.\nNo option equals 4.19 exactly; the nearest option, 4.16, is the intended answer.",
    "exam": "CHSL - 02 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 108,
    "question": "If sinθ − cosθ = 1/5, then find the value of sinθ + cosθ.",
    "options": [
      "5/7",
      "7/5",
      "5/3",
      "3/5"
    ],
    "correct": 1,
    "answer": "7/5",
    "solution": "Square sinθ − cosθ = 1/5: 1 − 2sinθcosθ = 1/25.\nSo 2sinθcosθ = 24/25.\n(sinθ + cosθ)² = 1 + 24/25 = 49/25.\nsinθ + cosθ = 7/5 (taking the positive root).",
    "exam": "CHSL - 02 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 109,
    "question": "The value of sin²35° + sin²55° is:",
    "options": [
      "0",
      "1",
      "2sin35°",
      "2sin55°"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "sin55° = sin(90° − 35°) = cos35°.\nsin²35° + sin²55° = sin²35° + cos²35°.\n= 1.",
    "exam": "CHSL - 03 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 110,
    "question": "cos⁴A − sin⁴A is equal to:",
    "options": [
      "2cos²A + 1",
      "1 − 2sin²A",
      "2sin²A − 1",
      "−(2sin²A + 1)"
    ],
    "correct": 1,
    "answer": "1 − 2sin²A",
    "solution": "cos⁴A − sin⁴A = (cos²A − sin²A)(cos²A + sin²A).\n= cos²A − sin²A (since cos²A + sin²A = 1).\n= (1 − sin²A) − sin²A = 1 − 2sin²A.",
    "exam": "CHSL - 03 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 111,
    "question": "If sin (p + q) = 1 and cos (p − q) = √3/2, find p.",
    "options": [
      "90°",
      "80°",
      "60°",
      "120°"
    ],
    "correct": 2,
    "answer": "60°",
    "solution": "sin(p + q) = 1 = sin90° ⇒ p + q = 90°.\ncos(p − q) = √3/2 = cos30° ⇒ p − q = 30°.\nAdding: 2p = 120° ⇒ p = 60°.",
    "exam": "CHSL - 03 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 112,
    "question": "If cosecθ = 1 7/22, find the value of cot²θ",
    "options": [
      "49/484",
      "357/484",
      "225/484",
      "7/22"
    ],
    "correct": 1,
    "answer": "357/484",
    "solution": "cosecθ = 1 7/22 = 29/22, so hypotenuse = 29, perpendicular = 22.\nBase² = 29² − 22² = 841 − 484 = 357.\ncot²θ = base²/perpendicular² = 357/484.",
    "exam": "CHSL - 03 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 113,
    "question": "The value of (cosec²B − 1)(sec²B − 1) is:",
    "options": [
      "4",
      "3",
      "2",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "cosec²B − 1 = cot²B and sec²B − 1 = tan²B.\nProduct = cot²B × tan²B.\n= (1/tan²B) × tan²B = 1.",
    "exam": "CHSL - 03 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 115,
    "question": "If cotB = 15/8 where B is an acute angle, what is the value of sec B + tan B?",
    "options": [
      "4/5",
      "5/3",
      "5/4",
      "3/5"
    ],
    "correct": 1,
    "answer": "5/3",
    "solution": "cotB = 15/8, so base = 15, perpendicular = 8.\nHypotenuse = √(15² + 8²) = √289 = 17.\nsecB = 17/15, tanB = 8/15.\nsecB + tanB = 25/15 = 5/3.",
    "exam": "CHSL - 03 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 116,
    "question": "If cosθ/(1 + sinθ) + cosθ/(1 − sinθ) = 4 and θ is acute, then the value if θ is:",
    "options": [
      "60°",
      "15°",
      "45°",
      "30°"
    ],
    "correct": 0,
    "answer": "60°",
    "solution": "Take the LCM: cosθ[(1 − sinθ) + (1 + sinθ)]/(1 − sin²θ).\n= 2cosθ/cos²θ = 2/cosθ.\n2/cosθ = 4 ⇒ cosθ = 1/2.\nθ = 60°.",
    "exam": "CHSL - 03 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 117,
    "question": "If sin α + cos α = 2/√3, then what is (tan α + cot α) equal to?",
    "options": [
      "1",
      "2",
      "6",
      "0"
    ],
    "correct": 2,
    "answer": "6",
    "solution": "Square sinα + cosα = 2/√3: 1 + 2sinα cosα = 4/3.\nsinα cosα = 1/6.\ntanα + cotα = (sin²α + cos²α)/(sinα cosα) = 1/(1/6).\n= 6.",
    "exam": "CHSL - 03 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 118,
    "question": "Find the value of cos 0° + cos 30° − tan 45° + cosec 60° + cot 90°.",
    "options": [
      "7/(6√3)",
      "√3/6",
      "7/6",
      "7/(2√3)"
    ],
    "correct": 3,
    "answer": "7/(2√3)",
    "solution": "cos0° = 1, cos30° = √3/2, tan45° = 1, cosec60° = 2/√3, cot90° = 0.\nSum = 1 + √3/2 − 1 + 2/√3 + 0 = √3/2 + 2/√3.\n= (3 + 4)/(2√3) = 7/(2√3).",
    "exam": "CHSL - 03 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 119,
    "question": "What is the value of the expression sinA(1 + sinA/cosA) + cosA(1 + cosA/sinA)?",
    "options": [
      "secA + cosecA",
      "sinA + cosA",
      "sinA − cosA",
      "secA − cosecA"
    ],
    "correct": 0,
    "answer": "secA + cosecA",
    "solution": "sinA(1 + sinA/cosA) = sinA(cosA + sinA)/cosA and cosA(1 + cosA/sinA) = cosA(sinA + cosA)/sinA.\nCommon factor (sinA + cosA): sum = (sinA + cosA)(sin²A + cos²A)/(sinA cosA).\n= (sinA + cosA)/(sinA cosA) = 1/cosA + 1/sinA.\n= secA + cosecA.",
    "exam": "CHSL - 04 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 120,
    "question": "The value of the expression [cot1° · cot2° · cot3° · cot4° · cot5° .... cot178° · cot179°]",
    "options": [
      "1235",
      "1/2",
      "1",
      "0"
    ],
    "correct": 3,
    "answer": "0",
    "solution": "The product runs from cot1° to cot179°, so it includes cot90°.\ncot90° = 0.\nAny product with a zero factor is 0.",
    "exam": "CHSL - 04 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 121,
    "question": "Simplify the expression: (3 − sin²A + cos²A)/(2 + 2cos²A)",
    "options": [
      "1",
      "0",
      "-1",
      "2"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "Write 3 = 2 + (sin²A + cos²A).\nNumerator 3 − sin²A + cos²A = 2 + sin²A + cos²A − sin²A + cos²A = 2 + 2cos²A.\nSo (3 − sin²A + cos²A)/(2 + 2cos²A) = 1.",
    "exam": "CHSL - 04 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 122,
    "question": "If tanθ = 4/5, then secθ is:",
    "options": [
      "√41/5",
      "√41/4",
      "5/4",
      "√41/20"
    ],
    "correct": 0,
    "answer": "√41/5",
    "solution": "tanθ = 4/5 ⇒ perpendicular = 4, base = 5.\nHypotenuse = √(4² + 5²) = √41.\nsecθ = hypotenuse/base = √41/5.",
    "exam": "CHSL - 04 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 123,
    "question": "If tanθ − cotθ = 4, then find the value of tan²θ + cot²θ.",
    "options": [
      "16",
      "20",
      "14",
      "18"
    ],
    "correct": 3,
    "answer": "18",
    "solution": "Square tanθ − cotθ = 4: tan²θ + cot²θ − 2tanθcotθ = 16.\ntanθ × cotθ = 1, so tan²θ + cot²θ − 2 = 16.\ntan²θ + cot²θ = 18.",
    "exam": "CHSL - 04 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 124,
    "question": "If A = 30°, then find the value of (2tanA)/(1 − tan²A).",
    "options": [
      "4√3",
      "3/√3",
      "3",
      "2√3"
    ],
    "correct": 1,
    "answer": "3/√3",
    "solution": "A = 30°, tan30° = 1/√3.\n2tanA = 2/√3; 1 − tan²A = 1 − 1/3 = 2/3.\nValue = (2/√3) ÷ (2/3) = 3/√3 (= √3 = tan60°).",
    "exam": "CHSL - 04 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 125,
    "question": "If secθ + tanθ = √3, then the positive value of sinθ + cosθ is:",
    "options": [
      "(1 + √3)/2",
      "2/√3",
      "√3/2",
      "2/(1 + √3)"
    ],
    "correct": 0,
    "answer": "(1 + √3)/2",
    "solution": "secθ + tanθ = √3 ⇒ secθ − tanθ = 1/√3 (since sec²θ − tan²θ = 1).\nAdding: 2secθ = √3 + 1/√3 = 4/√3 ⇒ secθ = 2/√3, so θ = 30°.\nsinθ = 1/2, cosθ = √3/2.\nsinθ + cosθ = (1 + √3)/2.",
    "exam": "CHSL - 04 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 126,
    "question": "Evaluate: 8 sec²45° + 20 sin²30° + 15 tan 45°",
    "options": [
      "43",
      "28",
      "36",
      "32"
    ],
    "correct": 2,
    "answer": "36",
    "solution": "sec45° = √2, sin30° = 1/2, tan45° = 1.\n8sec²45° = 8 × 2 = 16.\n20sin²30° = 20 × 1/4 = 5; 15tan45° = 15.\nTotal = 16 + 5 + 15 = 36.",
    "exam": "CHSL - 04 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 127,
    "question": "If sin (A − B) = 1/2, and sin(A + B) = 1, where A and B are positive acute angles and A ≥ B, then A and B are respectively:",
    "options": [
      "80°, 10°",
      "60°, 30°",
      "70°, 20°",
      "50°, 40°"
    ],
    "correct": 1,
    "answer": "60°, 30°",
    "solution": "sin(A − B) = 1/2 ⇒ A − B = 30°.\nsin(A + B) = 1 ⇒ A + B = 90°.\nAdding: 2A = 120° ⇒ A = 60°.\nB = 90° − 60° = 30°.",
    "exam": "CHSL - 4 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 128,
    "question": "If 2tan²A + 4cos⁴A = 3, then the possible value of A is:",
    "options": [
      "45°",
      "60°",
      "0°",
      "30°"
    ],
    "correct": 0,
    "answer": "45°",
    "solution": "Test the options; try A = 45°.\ntan45° = 1, cos45° = 1/√2 so cos⁴45° = 1/4.\n2tan²A + 4cos⁴A = 2 × 1 + 4 × 1/4 = 3, matching the given value.\nSo A = 45°.",
    "exam": "CHSL - 4 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 129,
    "question": "If a = cotA + cosA and b = cotA − cosA, then find the value of a² − b² − 4√(ab).",
    "options": [
      "0",
      "-1",
      "1",
      "-4"
    ],
    "correct": 0,
    "answer": "0",
    "solution": "a² − b² = (a + b)(a − b) = (2cotA)(2cosA) = 4cotA cosA.\nab = cot²A − cos²A = cos²A(1/sin²A − 1) = cos²A cot²A.\n√(ab) = cotA cosA, so 4√(ab) = 4cotA cosA.\na² − b² − 4√(ab) = 0.",
    "exam": "CHSL - 4 Aug 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 130,
    "question": "If θ is an acute angle and sinθ + cosecθ = 2, then the value of sin⁵θ + cosec⁵θ is:",
    "options": [
      "10",
      "2",
      "4",
      "5"
    ],
    "correct": 1,
    "answer": "2",
    "solution": "sinθ + 1/sinθ = 2 ⇒ (sinθ − 1)² = 0 ⇒ sinθ = 1.\nThen cosecθ = 1.\nsin⁵θ + cosec⁵θ = 1 + 1 = 2.",
    "exam": "CPO - 3 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 131,
    "question": "If tan A = 4/3, 0 ≤ A ≤ 90°, then find the value of sin A.",
    "options": [
      "3/5",
      "1",
      "3/4",
      "4/5"
    ],
    "correct": 3,
    "answer": "4/5",
    "solution": "tanA = 4/3 ⇒ perpendicular = 4, base = 3.\nHypotenuse = √(3² + 4²) = 5.\nsinA = perpendicular/hypotenuse = 4/5.",
    "exam": "CPO - 3 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 132,
    "question": "If cosθ − sinθ = √2 sinθ, then (cosθ + sinθ) is:",
    "options": [
      "−√2 cosθ",
      "√2 cosθ",
      "√2 tanθ",
      "−√2 sinθ"
    ],
    "correct": 1,
    "answer": "√2 cosθ",
    "solution": "Square cosθ − sinθ = √2sinθ: 1 − 2sinθcosθ = 2sin²θ, so 2sinθcosθ = 1 − 2sin²θ.\n(cosθ + sinθ)² = 1 + 2sinθcosθ = 2 − 2sin²θ.\n= 2cos²θ.\ncosθ + sinθ = √2cosθ.",
    "exam": "CPO - 3 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 133,
    "question": "Find the value of (tan²θ + tan⁴θ).",
    "options": [
      "cot²θ − tan²θ",
      "sec⁴θ − sec²θ",
      "sec²θ − sec⁴θ",
      "sec⁴θ + sec²θ"
    ],
    "correct": 1,
    "answer": "sec⁴θ − sec²θ",
    "solution": "tan²θ = sec²θ − 1.\ntan⁴θ = (sec²θ − 1)² = sec⁴θ − 2sec²θ + 1.\ntan²θ + tan⁴θ = sec²θ − 1 + sec⁴θ − 2sec²θ + 1.\n= sec⁴θ − sec²θ.",
    "exam": "CPO - 3 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 134,
    "question": "The value of (1 + sin⁴A − cos⁴A) cosec²A is:",
    "options": [
      "-2",
      "2",
      "1",
      "-1"
    ],
    "correct": 1,
    "answer": "2",
    "solution": "sin⁴A − cos⁴A = (sin²A + cos²A)(sin²A − cos²A) = sin²A − cos²A.\n1 + sin²A − cos²A = (1 − cos²A) + sin²A = 2sin²A.\nMultiply by cosec²A: 2sin²A × cosec²A = 2.",
    "exam": "CPO - 03 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 135,
    "question": "If cos A = 15/17, 0 < A < 90°, then the value of cot(90° − A) is:",
    "options": [
      "8/15",
      "2√2/15",
      "√2/15",
      "7/15"
    ],
    "correct": 0,
    "answer": "8/15",
    "solution": "cosA = 15/17 ⇒ base = 15, hypotenuse = 17.\nPerpendicular = √(17² − 15²) = √64 = 8.\ncot(90° − A) = tanA = 8/15.",
    "exam": "CPO - 03 Oct 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 136,
    "question": "Find the value of cos65°/sin25° + 5sin19°/cos71° − 3cos28°/sin62°",
    "options": [
      "2",
      "0",
      "1",
      "3"
    ],
    "correct": 3,
    "answer": "3",
    "solution": "sin25° = sin(90° − 65°) = cos65°, so cos65°/sin25° = 1.\ncos71° = cos(90° − 19°) = sin19°, so 5sin19°/cos71° = 5.\nsin62° = sin(90° − 28°) = cos28°, so 3cos28°/sin62° = 3.\nValue = 1 + 5 − 3 = 3.",
    "exam": "CPO - 03 Oct 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 137,
    "question": "If cotθ = 4/3, 0 < θ < 90°, 5p cos²θ sinθ = cot²θ, then the value of p is:",
    "options": [
      "7/27",
      "125/27",
      "5/27",
      "25/27"
    ],
    "correct": 3,
    "answer": "25/27",
    "solution": "cotθ = 4/3 ⇒ base = 4, perpendicular = 3, hypotenuse = 5.\ncosθ = 4/5, sinθ = 3/5.\nThe given relation becomes 5p × (16/25) × (3/5) = 16/9.\n5p × 48/125 = 16/9 ⇒ p = (16/9) × (125/240) = 25/27.",
    "exam": "CPO - 03 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 138,
    "question": "If sin A + sin²A = 1, then the value of cos⁴A + cos⁶A is:",
    "options": [
      "cos A",
      "sin A",
      "1",
      "0"
    ],
    "correct": 1,
    "answer": "sin A",
    "solution": "sinA + sin²A = 1 ⇒ sinA = 1 − sin²A = cos²A.\ncos⁴A + cos⁶A = (cos²A)² + (cos²A)³ = sin²A + sin³A.\n= sinA(sinA + sin²A) = sinA × 1.\n= sinA.",
    "exam": "CPO - 04 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 139,
    "question": "In △ABC, ∠B = 90° and AB : BC = 1 : 2. The value of cos A + tan C is:",
    "options": [
      "(5 + √5)/(2√5)",
      "(1 + √5)/(2√5)",
      "2√5/(2 + √5)",
      "(2 + √5)/(2√5)"
    ],
    "correct": 3,
    "answer": "(2 + √5)/(2√5)",
    "solution": "In △ABC, ∠B = 90° and AB : BC = 1 : 2, so take AB = 1, BC = 2.\nAC² = 1² + 2² = 5, so AC = √5.\ncos A = AB/AC = 1/√5.\ntan C = AB/BC = 1/2.\ncos A + tan C = 1/√5 + 1/2 = (2 + √5)/(2√5).",
    "exam": "CPO - 04 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 140,
    "question": "Find the value of cos37°/sin53° − cos47° cosec43°",
    "options": [
      "0",
      "-1",
      "2",
      "1"
    ],
    "correct": 0,
    "answer": "0",
    "solution": "sin 53° = sin(90° − 37°) = cos 37°, so cos 37°/sin 53° = 1.\ncos 47° = cos(90° − 43°) = sin 43°.\ncos 47° × cosec 43° = sin 43° × (1/sin 43°) = 1.\nValue = 1 − 1 = 0.",
    "exam": "CPO - 04 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 141,
    "question": "If k(tan45° sin60°) = cos60° cot30°, then the value of k is:",
    "options": [
      "1",
      "2",
      "1/√3",
      "√3"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "tan 45° = 1, sin 60° = √3/2, cos 60° = 1/2, cot 30° = √3.\nLeft side: k × 1 × √3/2 = (√3/2)k.\nRight side: (1/2) × √3 = √3/2.\nSo (√3/2)k = √3/2, giving k = 1.",
    "exam": "CPO - 04 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 142,
    "question": "Find the least value of 16cosec²θ + 25sin²θ",
    "options": [
      "40",
      "42",
      "35",
      "38"
    ],
    "correct": 0,
    "answer": "40",
    "solution": "For a cosec²θ + b sin²θ (a, b > 0), the minimum is 2√(ab) by AM ≥ GM, since cosec²θ × sin²θ = 1.\nHere a = 16, b = 25.\nMinimum = 2√(16 × 25) = 2√400 = 2 × 20 = 40.",
    "exam": "CPO - 04 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 143,
    "question": "If cosA = 1/11, then find the value of cot A.",
    "options": [
      "2√30/11",
      "2√30",
      "1/(2√30)",
      "11/(2√30)"
    ],
    "correct": 2,
    "answer": "1/(2√30)",
    "solution": "cos A = 1/11 = base/hypotenuse, so base = 1, hypotenuse = 11.\nPerpendicular² = 11² − 1² = 120, so perpendicular = √120 = 2√30.\ncot A = base/perpendicular = 1/(2√30).",
    "exam": "CPO - 04 Oct 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 144,
    "question": "Find the value of √[(1 − tanA)/(1 + tanA)]",
    "options": [
      "√[(1 + sin2A)/cos2A]",
      "√[(1 − sin2A)/cos2A]",
      "√[(1 + sinA)/cosA]",
      "√[(1 − sinA)/cosA]"
    ],
    "correct": 1,
    "answer": "√[(1 − sin2A)/cos2A]",
    "solution": "Write tan A = sin A/cos A: (1 − tan A)/(1 + tan A) = (cos A − sin A)/(cos A + sin A).\nMultiply top and bottom by (cos A − sin A): (cos A − sin A)²/(cos²A − sin²A).\nNumerator = cos²A + sin²A − 2 sin A cos A = 1 − sin 2A.\nDenominator = cos 2A.\nSo the value is √((1 − sin 2A)/cos 2A).",
    "exam": "CPO - 04 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 145,
    "question": "If cosec A + cot A = 3, 0 ≤ A ≤ 90°, then find the value of cosA.",
    "options": [
      "3/4",
      "2/5",
      "3/5",
      "4/5"
    ],
    "correct": 3,
    "answer": "4/5",
    "solution": "cosec A + cot A = 3 ... (1)\nSince cosec²A − cot²A = 1, (cosec A − cot A)(cosec A + cot A) = 1, so cosec A − cot A = 1/3 ... (2)\nAdd (1) and (2): 2 cosec A = 10/3, so cosec A = 5/3 and sin A = 3/5.\nBase = √(5² − 3²) = 4, so cos A = 4/5.",
    "exam": "CPO - 04 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 146,
    "question": "The value of √((1 + sinA)/(1 − sinA)) is:",
    "options": [
      "sec A - tan A",
      "cosec A + cot A",
      "sec A + tan A",
      "cosec A - cot A"
    ],
    "correct": 2,
    "answer": "sec A + tan A",
    "solution": "Multiply inside the root by (1 + sin A)/(1 + sin A): (1 + sin A)²/(1 − sin²A).\n1 − sin²A = cos²A, so the root becomes (1 + sin A)/cos A.\n(1 + sin A)/cos A = 1/cos A + sin A/cos A = sec A + tan A.",
    "exam": "CPO - 04 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 147,
    "question": "7sin²A + 3cos²A = 4, then find cotA:",
    "options": [
      "√3",
      "√2",
      "1/√2",
      "1/√3"
    ],
    "correct": 0,
    "answer": "√3",
    "solution": "Split 7 sin²A = 4 sin²A + 3 sin²A.\n4 sin²A + 3(sin²A + cos²A) = 4, so 4 sin²A + 3 = 4.\nsin²A = 1/4, so sin A = 1/2 and A = 30°.\ncot A = cot 30° = √3.",
    "exam": "CPO - 04 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 148,
    "question": "If sec A - tan A = p, then find the value of sec A.",
    "options": [
      "(p² − 1)/(p² + 1)",
      "(p² + 1)/(p² − 1)",
      "(p² + 1)/p",
      "(p² + 1)/(2p)"
    ],
    "correct": 3,
    "answer": "(p² + 1)/(2p)",
    "solution": "sec A − tan A = p ... (1)\nSince sec²A − tan²A = 1, sec A + tan A = 1/p ... (2)\nAdd (1) and (2): 2 sec A = p + 1/p = (p² + 1)/p.\nsec A = (p² + 1)/(2p).",
    "exam": "CPO - 04 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 149,
    "question": "2(sin 1° × sec 89°) + 3 (cos 11° × cosec 79°) + 5 (tan 21° × tan 69°) = ?",
    "options": [
      "11",
      "12",
      "20",
      "10"
    ],
    "correct": 3,
    "answer": "10",
    "solution": "sec 89° = cosec 1°, so sin 1° × sec 89° = 1.\ncosec 79° = sec 11°, so cos 11° × cosec 79° = 1.\ntan 69° = cot 21°, so tan 21° × tan 69° = 1.\nValue = 2(1) + 3(1) + 5(1) = 10.",
    "exam": "CPO - 04 Oct 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 150,
    "question": "Find the value of (sin²39° + sin²(90° − 39°))/(cos²35° + cos²(90° − 35°)) + 3tan25°tan75°:",
    "options": [
      "2",
      "4",
      "3",
      "1"
    ],
    "correct": 1,
    "answer": "4",
    "solution": "sin²(90° − 39°) = cos²39°, so the numerator = sin²39° + cos²39° = 1.\ncos²(90° − 35°) = sin²35°, so the denominator = cos²35° + sin²35° = 1.\nThe fraction is 1.\nAs printed, tan25° tan75° ≈ 1.74 and no option fits; the intended term is 3tan15° tan75°.\ntan75° = cot15°, so 3tan15° tan75° = 3.\nValue = 1 + 3 = 4.",
    "exam": "CPO - 05 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 151,
    "question": "Find the value of sin (50° + A) - cos (40° - A).",
    "options": [
      "2",
      "0",
      "-1",
      "1"
    ],
    "correct": 1,
    "answer": "0",
    "solution": "(50° + A) + (40° − A) = 90°.\nSo sin(50° + A) = cos(90° − (50° + A)) = cos(40° − A).\nValue = cos(40° − A) − cos(40° − A) = 0.",
    "exam": "CPO - 05 Oct 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 152,
    "question": "If tanθ + cotθ = 2, θ is an acute angle, then find the value of 2 tan^25 θ + 3 cot^20 θ + 5 tan^30 θ cot^15 θ.",
    "options": [
      "8",
      "6",
      "10",
      "12"
    ],
    "correct": 2,
    "answer": "10",
    "solution": "tan θ + cot θ = 2 holds for θ = 45° (1 + 1 = 2), so tan θ = cot θ = 1.\n2 tan²⁵θ = 2 × 1 = 2.\n3 cot²⁰θ = 3 × 1 = 3.\n5 tan³⁰θ cot¹⁵θ = 5 × 1 × 1 = 5.\nTotal = 2 + 3 + 5 = 10.",
    "exam": "CPO - 05 Oct 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 153,
    "question": "If cot²θ = 1 - e², then the value of cosec θ + cot³θ sec θ is:",
    "options": [
      "(2 − e²)^(1/2)",
      "(1 − e²)^(3/2)",
      "(1 − e²)",
      "(2 − e²)^(3/2)"
    ],
    "correct": 3,
    "answer": "(2 − e²)^(3/2)",
    "solution": "cot³θ sec θ = (cos³θ/sin³θ)(1/cos θ) = cos²θ/sin³θ.\ncosec θ = sin²θ/sin³θ, so cosec θ + cot³θ sec θ = (sin²θ + cos²θ)/sin³θ = cosec³θ.\ncosec²θ = 1 + cot²θ = 1 + (1 − e²) = 2 − e².\ncosec³θ = (cosec²θ)^(3/2) = (2 − e²)^(3/2).",
    "exam": "CPO - 05 Oct 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 154,
    "question": "If (2sinA − cosA)/(sinA + cosA) = 1, then find the value of cot A.",
    "options": [
      "1",
      "1/2",
      "1/3",
      "2"
    ],
    "correct": 1,
    "answer": "1/2",
    "solution": "(2 sin A − cos A)/(sin A + cos A) = 1.\nCross-multiply: 2 sin A − cos A = sin A + cos A.\nSo sin A = 2 cos A.\ncot A = cos A/sin A = 1/2.",
    "exam": "CPO - 05 Oct 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 155,
    "question": "If sinθ + cosθ = √2 cosθ, then find (sinθ − cosθ)/sinθ:",
    "options": [
      "-√2",
      "-1",
      "1",
      "√2"
    ],
    "correct": 0,
    "answer": "-√2",
    "solution": "Divide sin θ + cos θ = √2 cos θ by cos θ: tan θ + 1 = √2, so tan θ = √2 − 1.\ncot θ = 1/(√2 − 1) = √2 + 1 (rationalise).\n(sin θ − cos θ)/sin θ = 1 − cot θ.\n= 1 − (√2 + 1) = −√2.",
    "exam": "CPO - 05 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 156,
    "question": "The value of 2tan² 45° + cos² 30° - sin² 60° is:",
    "options": [
      "2",
      "1",
      "−1",
      "−2"
    ],
    "correct": 0,
    "answer": "2",
    "solution": "tan 45° = 1, cos 30° = √3/2, sin 60° = √3/2.\n2 tan²45° = 2 × 1 = 2.\ncos²30° − sin²60° = 3/4 − 3/4 = 0.\nValue = 2 + 0 = 2.",
    "exam": "CPO - 05 Oct 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 157,
    "question": "If cos A = 1/2, 0 ≤ A ≤ 90, then what is the value of sin (180 - A)?",
    "options": [
      "1/2",
      "√3/2",
      "1/3",
      "1"
    ],
    "correct": 1,
    "answer": "√3/2",
    "solution": "cos A = 1/2 with 0° ≤ A ≤ 90° gives A = 60°.\nsin(180° − A) = sin 120°.\nsin 120° = sin 60° = √3/2.",
    "exam": "CPO - 05 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 158,
    "question": "If sin β = 1/3, (sec β − tan β)² is equal to:",
    "options": [
      "3/4",
      "2/3",
      "1/2",
      "1/3"
    ],
    "correct": 2,
    "answer": "1/2",
    "solution": "sin β = 1/3 = perpendicular/hypotenuse, so P = 1, H = 3.\nBase = √(9 − 1) = √8 = 2√2.\nsec β = 3/(2√2), tan β = 1/(2√2).\nsec β − tan β = 2/(2√2) = 1/√2.\n(sec β − tan β)² = 1/2.",
    "exam": "CPO - 05 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 159,
    "question": "If sin A = √3/2, then find the value of 2 (cosec A + cot A).",
    "options": [
      "2√3",
      "√3",
      "2/√3",
      "1/√3"
    ],
    "correct": 0,
    "answer": "2√3",
    "solution": "sin A = √3/2 gives A = 60°.\ncosec 60° = 2/√3, cot 60° = 1/√3.\ncosec A + cot A = 3/√3 = √3.\n2(cosec A + cot A) = 2√3.",
    "exam": "CPO - 05 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 160,
    "question": "If tan A = 2/5 find the value of sec²A/cosec²A.",
    "options": [
      "2/5",
      "4/25",
      "9/25",
      "3/5"
    ],
    "correct": 1,
    "answer": "4/25",
    "solution": "sec²A/cosec²A = (1/cos²A)/(1/sin²A) = sin²A/cos²A.\nThis equals tan²A.\ntan²A = (2/5)² = 4/25.",
    "exam": "CPO - 03 Oct 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 161,
    "question": "If A + B = 90°, then the expression cotA/cotB + cos² A + cos² B is equal to:",
    "options": [
      "cot² B",
      "cosec²A",
      "cot² A",
      "cosec² B"
    ],
    "correct": 1,
    "answer": "cosec²A",
    "solution": "A + B = 90°, so B = 90° − A.\ncot B = cot(90° − A) = tan A, so cot A/cot B = cot A/tan A = cot²A.\ncos²B = cos²(90° − A) = sin²A, so cos²A + cos²B = 1.\nValue = cot²A + 1 = cosec²A.",
    "exam": "CPO - 03 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 162,
    "question": "If sin θ + cos θ = √11/3, then the value of (cos θ - sin θ) is:",
    "options": [
      "√5/3",
      "7/3",
      "5/3",
      "√7/3"
    ],
    "correct": 3,
    "answer": "√7/3",
    "solution": "Square sin θ + cos θ = √11/3: 1 + 2 sin θ cos θ = 11/9.\nSo 2 sin θ cos θ = 2/9.\n(cos θ − sin θ)² = 1 − 2 sin θ cos θ = 1 − 2/9 = 7/9.\ncos θ − sin θ = √7/3 (taking the positive root, as in the options).",
    "exam": "CPO - 03 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 163,
    "question": "If sin 2A = cos 15°, then the smallest positive value of A is:",
    "options": [
      "75°",
      "37.5°",
      "7.5°",
      "47.5°"
    ],
    "correct": 1,
    "answer": "37.5°",
    "solution": "cos 15° = cos(90° − 75°) = sin 75°.\nSo sin 2A = sin 75°, giving 2A = 75°.\nA = 75°/2 = 37.5°.",
    "exam": "CPO - 03 Oct 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 164,
    "question": "If sin A = 2/3, then find the value of (7 - tan A) (3 + cos A).",
    "options": [
      "61/3 + 17/(3√5)",
      "61/(3√5) + 17/3",
      "61/3 + 17/√5",
      "61/3 − 17/(3√5)"
    ],
    "correct": 0,
    "answer": "61/3 + 17/(3√5)",
    "solution": "sin A = 2/3 = P/H, so base = √(9 − 4) = √5.\ntan A = 2/√5, cos A = √5/3.\n(7 − 2/√5)(3 + √5/3) = 21 + 7√5/3 − 6/√5 − 2/3.\n21 − 2/3 = 61/3.\n7√5/3 − 6/√5 = (35 − 18)/(3√5) = 17/(3√5).\nValue = 61/3 + 17/(3√5).",
    "exam": "CPO - 05 Oct 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 165,
    "question": "If tan A = 2/3, then what is the value of the following?\n(5sin²A − 2cos²A) ÷ (15sin²A + 3cos²A)",
    "options": [
      "21/47",
      "2/87",
      "2/5",
      "3/77"
    ],
    "correct": 1,
    "answer": "2/87",
    "solution": "Divide numerator and denominator by cos²A to get tan²A terms.\nValue = (5 tan²A − 2)/(15 tan²A + 3).\ntan²A = 4/9.\nNumerator = 20/9 − 18/9 = 2/9; denominator = 60/9 + 27/9 = 87/9.\nValue = 2/87.",
    "exam": "CGL - 05 Dec 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 166,
    "question": "Solve the following to find its value in terms of trigonometric ratios.\n(sin A + cos A)(1 − sin A cos A)",
    "options": [
      "sin³ A + cos³ A",
      "sin² A - cos² A",
      "[cosA - sin A] [sin² A + cos² A]",
      "sin³ A - cos³ A"
    ],
    "correct": 0,
    "answer": "sin³ A + cos³ A",
    "solution": "Write 1 = sin²A + cos²A.\n(sin A + cos A)(1 − sin A cos A) = (sin A + cos A)(sin²A + cos²A − sin A cos A).\nUse a³ + b³ = (a + b)(a² + b² − ab) with a = sin A, b = cos A.\nResult = sin³A + cos³A.",
    "exam": "CGL - 06 Dec 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 167,
    "question": "If sec² α + cos² α = 5/2 and 0° ≤ α ≤ 90°, then find the value of α.",
    "options": [
      "30°",
      "60°",
      "0°",
      "45°"
    ],
    "correct": 3,
    "answer": "45°",
    "solution": "Let x = sec²α, so cos²α = 1/x and x + 1/x = 5/2.\nThis gives x = 2 or x = 1/2; sec²α ≥ 1, so sec²α = 2.\ncos²α = 1/2, so α = 45°.\nCheck: sec²45° + cos²45° = 2 + 1/2 = 5/2.",
    "exam": "CGL - 21 April 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 169,
    "question": "tan(θ - 14π) is equal to:",
    "options": [
      "tanθ",
      "-cotθ",
      "cotθ",
      "-tanθ"
    ],
    "correct": 0,
    "answer": "tanθ",
    "solution": "tan(−x) = −tan x, so tan(θ − 14π) = −tan(14π − θ).\ntan has period π, so tan(14π − θ) = tan(−θ) = −tan θ.\nSo tan(θ − 14π) = −(−tan θ) = tan θ.",
    "exam": "CGL - 03 Dec 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 170,
    "question": "If sin q + cos q = (√3 − 1)/(2√2) then what is the value of tan q + cotq ?",
    "options": [
      "8(√3 - 2)",
      "12(√3 - 2)",
      "12(√3 + 2)",
      "8(√3 + 2)"
    ],
    "correct": 0,
    "answer": "8(√3 - 2)",
    "solution": "tan θ + cot θ = (sin²θ + cos²θ)/(sin θ cos θ) = 1/(sin θ cos θ).\nSquare sin θ + cos θ = (√3 − 1)/(2√2): 1 + 2 sin θ cos θ = (4 − 2√3)/8.\n2 sin θ cos θ = (4 − 2√3 − 8)/8 = −(4 + 2√3)/8, so sin θ cos θ = −(2 + √3)/8.\ntan θ + cot θ = −8/(2 + √3).\nRationalise: −8(2 − √3) = 8(√3 − 2).",
    "exam": "CGL - 05 Dec 2022 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 171,
    "question": "If sin θ = 8/17, then find the value of tanθ.",
    "options": [
      "15/17",
      "8/15",
      "15/8",
      "17/15"
    ],
    "correct": 1,
    "answer": "8/15",
    "solution": "sin θ = 8/17: perpendicular = 8, hypotenuse = 17.\nBase² = 17² − 8² = 289 − 64 = 225, so base = 15.\ntan θ = perpendicular/base = 8/15.",
    "exam": "CGL - 05 Dec 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 172,
    "question": "If sec 2θ = cosec (θ − 36°), where 2θ is an acute angle, find the value of θ.",
    "options": [
      "32°",
      "46°",
      "20°",
      "42°"
    ],
    "correct": 3,
    "answer": "42°",
    "solution": "If sec A = cosec B then A + B = 90°.\nHere the angles are 2θ and (θ − 36°).\n2θ + θ − 36° = 90°, so 3θ = 126°.\nθ = 42°.",
    "exam": "CGL - 05 Dec 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 173,
    "question": "If θ is an acute angle and tanθ + cotθ = 2, then the value of tan²θ + cot²θ + 2 tan^5θ cot^4θ is:",
    "options": [
      "3",
      "4",
      "1",
      "2"
    ],
    "correct": 1,
    "answer": "4",
    "solution": "tan θ + cot θ = 2 holds for θ = 45°, so tan θ = cot θ = 1.\ntan²45° + cot²45° = 1 + 1 = 2.\n2 tan⁵45° cot⁴45° = 2 × 1 × 1 = 2.\nTotal = 2 + 2 = 4.",
    "exam": "CGL - 05 Dec 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 174,
    "question": "cos² 35° + cos 55° . sin 35° + tan 34°/cot 56° = ____",
    "options": [
      "2",
      "3",
      "4",
      "1"
    ],
    "correct": 0,
    "answer": "2",
    "solution": "cos 55° = cos(90° − 35°) = sin 35°, so cos 55° sin 35° = sin²35°.\ncos²35° + sin²35° = 1.\ntan 34° = tan(90° − 56°) = cot 56°, so tan 34°/cot 56° = 1.\nValue = 1 + 1 = 2.",
    "exam": "CGL - 05 Dec 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 175,
    "question": "Find the value of √((1 + cos θ)/(1 − cos θ)) + √((1 − cos θ)/(1 + cos θ))",
    "options": [
      "2 sinθ",
      "2 cosθ",
      "2 cosecθ",
      "2 secθ"
    ],
    "correct": 2,
    "answer": "2 cosecθ",
    "solution": "Rationalise each root: √((1 + cos θ)/(1 − cos θ)) = (1 + cos θ)/sin θ, using 1 − cos²θ = sin²θ.\nSimilarly √((1 − cos θ)/(1 + cos θ)) = (1 − cos θ)/sin θ.\nSum = (1 + cos θ + 1 − cos θ)/sin θ = 2/sin θ.\n= 2 cosec θ.",
    "exam": "CGL - 05 Dec 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 176,
    "question": "What will be the value of cos x cosec x − sin x sec x?",
    "options": [
      "cot 2x/2",
      "tan 2x",
      "cot 2x",
      "2cot 2x"
    ],
    "correct": 3,
    "answer": "2cot 2x",
    "solution": "cos x cosec x = cos x/sin x = cot x.\nsin x sec x = sin x/cos x = tan x = 1/cot x.\ncot x − 1/cot x = (cot²x − 1)/cot x.\nSince cot 2x = (cot²x − 1)/(2 cot x), this equals 2 cot 2x.",
    "exam": "CGL - 05 Dec 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 177,
    "question": "cot²A - cos²A is equal to:",
    "options": [
      "cos²A . sin²A",
      "cos²A. cot²A",
      "1",
      "0"
    ],
    "correct": 1,
    "answer": "cos²A. cot²A",
    "solution": "cot²A − cos²A = cos²A/sin²A − cos²A.\nTake cos²A common: cos²A(1 − sin²A)/sin²A.\n1 − sin²A = cos²A, so this is cos²A × cos²A/sin²A.\n= cos²A · cot²A.",
    "exam": "CGL - 05 Dec 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 178,
    "question": "√((1 + sinA)/(1 − sinA)) = ____",
    "options": [
      "cosecA - cotA",
      "secA - tanA",
      "secA + tanA",
      "secA"
    ],
    "correct": 2,
    "answer": "secA + tanA",
    "solution": "Multiply inside the root by (1 + sin A)/(1 + sin A): (1 + sin A)²/(1 − sin²A).\n1 − sin²A = cos²A, so the root is (1 + sin A)/cos A.\n= 1/cos A + sin A/cos A = sec A + tan A.",
    "exam": "CGL - 05 Dec 2022 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 179,
    "question": "If 8cot θ = 6, then the value of (sinθ + cosθ)/(sinθ − cosθ) is:",
    "options": [
      "12",
      "7",
      "2",
      "5"
    ],
    "correct": 1,
    "answer": "7",
    "solution": "8 cot θ = 6, so cot θ = 3/4.\nDivide top and bottom of (sin θ + cos θ)/(sin θ − cos θ) by sin θ: (1 + cot θ)/(1 − cot θ).\n= (1 + 3/4)/(1 − 3/4) = (7/4)/(1/4) = 7.",
    "exam": "CGL - 05 Dec 2022 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 180,
    "question": "If secθ − 2cosθ = 7/2, where θ is a positive acute angle, then the value of secθ is:",
    "options": [
      "6",
      "8",
      "5",
      "4"
    ],
    "correct": 3,
    "answer": "4",
    "solution": "cos θ = 1/sec θ, so sec θ − 2/sec θ = 7/2.\nMultiply by 2 sec θ: 2 sec²θ − 7 sec θ − 4 = 0.\nFactor: (sec θ − 4)(2 sec θ + 1) = 0.\nsec θ = 4 or −1/2; |sec θ| ≥ 1, so sec θ = 4.",
    "exam": "CGL - 06 Dec 2022 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 181,
    "question": "Find the value of tan 3θ if sec 3θ = cosec (4θ - 15°).",
    "options": [
      "√6",
      "√3",
      "-1",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "sec 3θ = cosec(4θ − 15°) means the two angles are complementary.\n3θ + 4θ − 15° = 90°, so 7θ = 105° and θ = 15°.\ntan 3θ = tan 45° = 1.",
    "exam": "CGL - 06 Dec 2022 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 182,
    "question": "What is the value of cos²15°?",
    "options": [
      "(2 + √3)",
      "(2 + √3)/4",
      "(2 + √3)/2",
      "(1 + √3)/2"
    ],
    "correct": 1,
    "answer": "(2 + √3)/4",
    "solution": "cos 15° = (√3 + 1)/(2√2).\ncos²15° = (√3 + 1)²/8 = (4 + 2√3)/8.\n= (2 + √3)/4.",
    "exam": "CGL - 06 Dec 2022 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 183,
    "question": "Simplify the following.\ncot13°.cot27°.cot45°.cot63°.cot77° = ?",
    "options": [
      "1",
      "√3",
      "2",
      "√2"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "If A + B = 90°, cot A × cot B = 1 (since cot B = tan A).\ncot 13° × cot 77° = 1 and cot 27° × cot 63° = 1.\ncot 45° = 1.\nProduct = 1 × 1 × 1 = 1.",
    "exam": "CGL - 06 Dec 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 184,
    "question": "If sin θ = 1/2, then the value of (3cos θ - 4 cos³ θ) is:",
    "options": [
      "0",
      "1",
      "2",
      "-1"
    ],
    "correct": 0,
    "answer": "0",
    "solution": "sin θ = 1/2 gives θ = 30°.\ncos 3θ = 4 cos³θ − 3 cos θ, so 3 cos θ − 4 cos³θ = −cos 3θ.\n−cos 3θ = −cos 90° = 0.\nCheck: 3 cos 30° = 3√3/2 and 4 cos³30° = 4 × 3√3/8 = 3√3/2; difference = 0.",
    "exam": "CGL - 06 Dec 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 185,
    "question": "cos20°/sin70° + cosθ/sin(90° − θ) = ____",
    "options": [
      "-2",
      "1/2",
      "−1/2",
      "2"
    ],
    "correct": 3,
    "answer": "2",
    "solution": "cos 20° = cos(90° − 70°) = sin 70°, so cos 20°/sin 70° = 1.\nsin(90° − θ) = cos θ, so cos θ/sin(90° − θ) = 1.\nValue = 1 + 1 = 2.",
    "exam": "CGL - 06 Dec 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 186,
    "question": "What will be the value of sin 10° − 4/3 sin³ 10°?",
    "options": [
      "1/(3√3)",
      "1/6",
      "1/(2√3)",
      "√3/6"
    ],
    "correct": 1,
    "answer": "1/6",
    "solution": "sin 10° − (4/3) sin³10° = (3 sin 10° − 4 sin³10°)/3.\nsin 3θ = 3 sin θ − 4 sin³θ, so the numerator = sin 30°.\nValue = (1/3) × sin 30° = (1/3) × (1/2) = 1/6.",
    "exam": "CGL - 06 Dec 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 187,
    "question": "If (k − kcot²30°)/(1 + cot²30°) = sin²60° + 4tan²45° − cosec²60°, then the value of k (correct to two decimal places) is:",
    "options": [
      "5.55",
      "- 6.83",
      "- 5.58",
      "6.83"
    ],
    "correct": 1,
    "answer": "- 6.83",
    "solution": "cot²30° = 3, so the left side = (k − 3k)/(1 + 3) = −2k/4 = −k/2.\nRight side: sin²60° + 4 tan²45° − cosec²60° = 3/4 + 4 − 4/3.\n= (9 + 48 − 16)/12 = 41/12.\n−k/2 = 41/12, so k = −41/6 ≈ −6.83.",
    "exam": "CGL - 03 Dec 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 188,
    "question": "If cot B = 9, then what will be the value of sec² B?",
    "options": [
      "98/81",
      "92/81",
      "42/81",
      "82/81"
    ],
    "correct": 3,
    "answer": "82/81",
    "solution": "cot B = 9/1: base = 9, perpendicular = 1.\nHypotenuse = √(81 + 1) = √82.\nsec B = hypotenuse/base = √82/9.\nsec²B = 82/81.",
    "exam": "CGL - 03 Dec 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 189,
    "question": "Simplify the following: (cos x − √3 sin x)/2",
    "options": [
      "cos(π/3 − x)",
      "sin(π/3 + x)",
      "cos(π/3 + x)",
      "sin(π/3 − x)"
    ],
    "correct": 2,
    "answer": "cos(π/3 + x)",
    "solution": "(cos x − √3 sin x)/2 = (1/2) cos x − (√3/2) sin x.\ncos(π/3) = 1/2 and sin(π/3) = √3/2.\nSo it equals cos(π/3) cos x − sin(π/3) sin x.\nBy cos(a + b) = cos a cos b − sin a sin b, this is cos(π/3 + x).",
    "exam": "CGL - 03 Dec 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 190,
    "question": "If cot A = 15/8, then what will be the value of tan 2A?",
    "options": [
      "200/161",
      "240/161",
      "240/173",
      "220/171"
    ],
    "correct": 1,
    "answer": "240/161",
    "solution": "cot A = 15/8, so tan A = 8/15.\ntan 2A = 2 tan A/(1 − tan²A).\nNumerator = 16/15; denominator = 1 − 64/225 = 161/225.\ntan 2A = (16/15) × (225/161) = 240/161.",
    "exam": "CGL - 06 Dec 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 191,
    "question": "What is the value of cos37°/sin53° ?",
    "options": [
      "1/2",
      "1/√2",
      "0",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "cos 37° = cos(90° − 53°) = sin 53°.\nSo cos 37°/sin 53° = sin 53°/sin 53° = 1.",
    "exam": "CGL - 06 Dec 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 192,
    "question": "Cosec (90 - θ) = ?",
    "options": [
      "sin θ / sinθ",
      "cotθ",
      "secθ",
      "cosθ"
    ],
    "correct": 2,
    "answer": "secθ",
    "solution": "sin(90° − θ) = cos θ (complementary angles).\ncosec(90° − θ) = 1/sin(90° − θ) = 1/cos θ.\n1/cos θ = sec θ.",
    "exam": "NTPC - 9 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 193,
    "question": "If Sin x = 4/5, then Sec²x - 1 = ?",
    "options": [
      "16/25",
      "25/9",
      "9/16",
      "16/9"
    ],
    "correct": 3,
    "answer": "16/9",
    "solution": "sin x = 4/5: perpendicular = 4, hypotenuse = 5.\nBase = √(25 − 16) = 3, so sec x = 5/3.\nsec²x − 1 = 25/9 − 1 = 16/9.",
    "exam": "NTPC - 11 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 194,
    "question": "Solve: 1 + tan²θ = ?",
    "options": [
      "cos²θ",
      "sec²θ",
      "tan²θ",
      "2"
    ],
    "correct": 1,
    "answer": "sec²θ",
    "solution": "tan θ = sin θ/cos θ, so 1 + tan²θ = 1 + sin²θ/cos²θ.\n= (cos²θ + sin²θ)/cos²θ.\n= 1/cos²θ = sec²θ.",
    "exam": "NTPC - 3 April 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 195,
    "question": "Find the value of sin(90° - 2θ) + 1",
    "options": [
      "cos90°",
      "1/2",
      "1 - cos²θ",
      "2cos²θ"
    ],
    "correct": 3,
    "answer": "2cos²θ",
    "solution": "sin(90° − 2θ) = cos 2θ.\nSo sin(90° − 2θ) + 1 = cos 2θ + 1.\ncos 2θ = 2cos²θ − 1.\nValue = 2cos²θ − 1 + 1 = 2cos²θ.",
    "exam": "NTPC - 3 April 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 196,
    "question": "The shadow of a tower on the ground level is increased by 30 m, when the angle of depression by the sun changes from 60° to 30°. The height of the tower is?",
    "options": [
      "12√3 m",
      "17√3 m",
      "16√3 m",
      "15√3 m"
    ],
    "correct": 3,
    "answer": "15√3 m",
    "solution": "Let tower AB = x, with the two observation points D and C on the base line; DC = 30 m, ∠ADB = 60°, ∠ACB = 30°.\ntan 30° = x/BC, so BC = x√3.\ntan 60° = x/BD, so BD = x/√3.\nBC − BD = 30: x√3 − x/√3 = 2x/√3 = 30.\nx = 15√3 m.",
    "exam": "NTPC - 16 April 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 197,
    "question": "The height of a lighthouse is 20 meters above sea level. The angle of depression (from the top of the lighthouse) of a ship in the sea is 30°. What is the distance between the ship from the foot of the lighthouse?",
    "options": [
      "16 m",
      "20√3 m",
      "20 m",
      "30 m"
    ],
    "correct": 1,
    "answer": "20√3 m",
    "solution": "Let the lighthouse BC = 20 m and the ship be at A, with AC = x.\nAngle of depression from B = 30°, so angle of elevation of B from A = 30° (alternate angles).\ntan 30° = BC/AC, so 1/√3 = 20/x.\nx = 20√3 m.",
    "exam": "NTPC - 12 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 198,
    "question": "The angle of elevation of the top of a tower at a distance of 25 m from its foot is 60°. The approximate height of the tower is -",
    "options": [
      "20.3 m",
      "15.3 m",
      "36.3 m",
      "43.3 m"
    ],
    "correct": 3,
    "answer": "43.3 m",
    "solution": "Tower AB = x, distance BC = 25 m, angle of elevation at C = 60°.\ntan 60° = AB/BC, so √3 = x/25.\nx = 25√3 = 25 × 1.732 ≈ 43.3 m.",
    "exam": "NTPC - 12 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 199,
    "question": "If Tan A = 15/8 and Tan B = 7/24, then Cos A + Cos B =?",
    "options": [
      "608/425",
      "304/425",
      "297/425",
      "416/425"
    ],
    "correct": 0,
    "answer": "608/425",
    "solution": "tan A = 15/8: hypotenuse = √(225 + 64) = 17, so cos A = 8/17.\ntan B = 7/24: hypotenuse = √(49 + 576) = 25, so cos B = 24/25.\ncos A + cos B = 8/17 + 24/25 = (200 + 408)/425 = 608/425.",
    "exam": "NTPC - 11 April 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 200,
    "question": "sin²90° + cosec²90° - cot²45° = ?",
    "options": [
      "2",
      "1",
      "1/2",
      "√3/2"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "sin 90° = 1, cosec 90° = 1, cot 45° = 1.\nsin²90° + cosec²90° − cot²45° = 1 + 1 − 1.\n= 1.",
    "exam": "NTPC - 9 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 201,
    "question": "(2 + tan²2A + cot²2A) / (sec 2A · cosec 2A) is equal to ______.",
    "options": [
      "sec 2A · cosec 2A",
      "cot 2A · cosec 2A",
      "sec 2A + cosec 2A",
      "sec 2A + tan 2A"
    ],
    "correct": 0,
    "answer": "sec 2A · cosec 2A",
    "solution": "2 + tan²θ + cot²θ = (tanθ + cotθ)²\ntanθ + cotθ = 1/(sinθ cosθ) = secθ · cosecθ\nSo the numerator = (sec 2A · cosec 2A)²\nDividing gives sec 2A · cosec 2A",
    "exam": "CGL - 10 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 202,
    "question": "A pole 10 m long rests slantly against a vertical wall AB making an angle 30° with the horizontal (ground). Find how far the foot of the pole is from the wall (in metres).",
    "options": [
      "5√3",
      "10",
      "15",
      "5/√3"
    ],
    "correct": 0,
    "answer": "5√3",
    "solution": "Distance from wall = 10 × cos 30°\n= 10 × √3/2 = 5√3 m",
    "exam": "CGL - 10 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 203,
    "question": "Let 0° < t < 90°. Then which of the followings is true?",
    "options": [
      "sin(t) < cos(t) when t > 45°",
      "sin(t) ≠ cos(t) when t = 45°",
      "sin(t) < cos(t) when t < 45°",
      "sin(t) > cos(t) when t < 45°"
    ],
    "correct": 2,
    "answer": "sin(t) < cos(t) when t < 45°",
    "solution": "sin rises and cos falls on 0° to 90°\nThey are equal at 45°\nSo below 45°, sin t < cos t",
    "exam": "CGL - 10 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 204,
    "question": "If 2 tan θ = 3, then (3 sin θ − 2 cos θ)/(3 sin θ + 2 cos θ) is equal to:",
    "options": [
      "6/13",
      "5/13",
      "6/7",
      "5/7"
    ],
    "correct": 1,
    "answer": "5/13",
    "solution": "Divide top and bottom by cos θ: (3 tan θ − 2)/(3 tan θ + 2)\ntan θ = 3/2, so 3 tan θ = 9/2\n(9/2 − 2)/(9/2 + 2) = (5/2)/(13/2) = 5/13",
    "exam": "CGL - 10 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 205,
    "question": "If cot θ = 4/3, then evaluate (sec θ(1 + cot²θ)(cosec²θ − cot²θ)) / cosec³θ.",
    "options": [
      "4/5",
      "3/5",
      "3/4",
      "4/3"
    ],
    "correct": 2,
    "answer": "3/4",
    "solution": "1 + cot²θ = cosec²θ and cosec²θ − cot²θ = 1\nExpression = sec θ · cosec²θ / cosec³θ = sec θ / cosec θ = tan θ\ntan θ = 3/4",
    "exam": "CGL - 10 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 206,
    "question": "If p cos A = 2q sin A and 2p cosec A − q sec A = 3, then the value of p² + 4q² is:",
    "options": [
      "4",
      "2",
      "3",
      "1"
    ],
    "correct": 0,
    "answer": "4",
    "solution": "p = 2q tan A\n2p cosec A = 4q tan A / sin A = 4q sec A\nSo 4q sec A − q sec A = 3q sec A = 3, giving q = cos A\np = 2 sin A, so p² + 4q² = 4 sin²A + 4 cos²A = 4",
    "exam": "CGL - 10 Sep 2024 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 207,
    "question": "3 sin 58° / (5 cos 32°) + 2 cos 62° / (5 sin 28°) is equal to:",
    "options": [
      "2",
      "0",
      "1",
      "3"
    ],
    "correct": 2,
    "answer": "1",
    "solution": "sin 58° = cos 32° and cos 62° = sin 28°\nSo the expression = 3/5 + 2/5 = 1",
    "exam": "CGL - 10 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 208,
    "question": "If 7 cos²θ + 5 sin²θ − 6 = 0, (0° < θ < 90°), then what is the value of 1 + √((sec θ + tan θ)/(sec θ − tan θ))?",
    "options": [
      "√2 + 2",
      "√2 + 1",
      "√2 − 1",
      "√2 − 2"
    ],
    "correct": 0,
    "answer": "√2 + 2",
    "solution": "5 + 2cos²θ = 6, so cos²θ = 1/2 and θ = 45°\nsec θ + tan θ = √2 + 1, sec θ − tan θ = √2 − 1\nRatio = (√2 + 1)², its root = √2 + 1\nAnswer = 1 + √2 + 1 = √2 + 2",
    "exam": "CGL - 10 Sep 2024 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 209,
    "question": "If 7 tan θ = 3, and θ is an acute angle, then (5 sin θ − cos θ)/(5 sin θ + 2 cos θ) is equal to:",
    "options": [
      "11/29",
      "7/29",
      "8/29",
      "9/29"
    ],
    "correct": 2,
    "answer": "8/29",
    "solution": "Divide by cos θ: (5 tan θ − 1)/(5 tan θ + 2)\ntan θ = 3/7, so 5 tan θ = 15/7\n(8/7)/(29/7) = 8/29",
    "exam": "CGL - 10 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 210,
    "question": "Find the value of sec 35°/cosec 55° − cos 25°/sin 65°.",
    "options": [
      "2",
      "0",
      "1",
      "1/2"
    ],
    "correct": 1,
    "answer": "0",
    "solution": "cosec 55° = sec 35°, so the first term = 1\nsin 65° = cos 25°, so the second term = 1\n1 − 1 = 0",
    "exam": "CGL - 11 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 211,
    "question": "If a sin³X + b cos³X = sin X cos X and a sin X = b cos X, then find the value of a² + b², provided that X is neither 0° nor 90°.",
    "options": [
      "a² − b²",
      "1",
      "0",
      "a² + b²"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "b cos X = a sin X, so b cos³X = a sin X cos²X\na sin³X + a sin X cos²X = a sin X = sin X cos X\nSo a = cos X, then b = sin X\na² + b² = 1",
    "exam": "CGL - 11 Sep 2024 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 212,
    "question": "In a ΔABC right-angled at C, if tan A = √3, then the value of sin A cos B cot(A + B) is:",
    "options": [
      "1",
      "2",
      "0",
      "√3"
    ],
    "correct": 2,
    "answer": "0",
    "solution": "Right angle at C, so A + B = 90°\ncot 90° = 0\nSo the product is 0",
    "exam": "CGL - 11 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 213,
    "question": "Find the value of:\n[4/3 tan²60° + 3 cos²30° − 2 sec²30° − 3/4 cot²60°] ÷ [sin 60° cos 30° − cos 60° sin 30°]",
    "options": [
      "3 1/2",
      "4 1/3",
      "6 2/3",
      "6 3/2"
    ],
    "correct": 2,
    "answer": "6 2/3",
    "solution": "First bracket = 4/3 × 3 + 3 × 3/4 − 2 × 4/3 − 3/4 × 1/3\n= 4 + 9/4 − 8/3 − 1/4 = 10/3\nSecond bracket = 3/4 − 1/4 = 1/2\n10/3 ÷ 1/2 = 20/3 = 6 2/3",
    "exam": "CGL - 11 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 214,
    "question": "In a triangle ΔABC, the ∠ABC = 90°. If sin(A) = 1/2, then cos(C) is equal to:",
    "options": [
      "1",
      "√3/2",
      "1/√2",
      "1/2"
    ],
    "correct": 3,
    "answer": "1/2",
    "solution": "sin A = 1/2, so A = 30°\nC = 90° − 30° = 60°\ncos 60° = 1/2",
    "exam": "CGL - 11 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 215,
    "question": "Evaluate the value of (cosec 56° cos 34° − cos 59° cosec 31°).",
    "options": [
      "2",
      "0",
      "1",
      "−1"
    ],
    "correct": 1,
    "answer": "0",
    "solution": "cosec 56° = 1/cos 34°, so the first term = 1\ncosec 31° = 1/cos 59°, so the second term = 1\n1 − 1 = 0",
    "exam": "CGL - 11 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 216,
    "question": "If p sin A − cos A = 1, then p² − (1 + p²) cos A equals:",
    "options": [
      "0",
      "1",
      "-1",
      "2"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "p = (1 + cos A)/sin A = cot(A/2). Let t = tan(A/2), so p² = 1/t²\n1 + p² = (1 + t²)/t² and cos A = (1 − t²)/(1 + t²)\n(1 + p²) cos A = (1 − t²)/t²\np² − (1 + p²) cos A = (1 − 1 + t²)/t² = 1",
    "exam": "CGL - 11 Sep 2024 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 217,
    "question": "Express sin 74° + tan 74° in terms of trigonometric ratios of angles between 0° and 45°.",
    "options": [
      "cosec 16° + sec 16°",
      "cosec 16° + cot 16°",
      "cos 16° + cot 16°",
      "sec 16° + cot 16°"
    ],
    "correct": 2,
    "answer": "cos 16° + cot 16°",
    "solution": "sin 74° = sin(90° − 16°) = cos 16°\ntan 74° = tan(90° − 16°) = cot 16°\nSum = cos 16° + cot 16°",
    "exam": "CGL - 11 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 218,
    "question": "Consider a triangle PQR, right angled at R, in which PQ = 29 units, QR = 21 units and ∠PQR = θ. Find the value of cos²θ − sin²θ.",
    "options": [
      "1",
      "41/841",
      "21/841",
      "20/841"
    ],
    "correct": 1,
    "answer": "41/841",
    "solution": "PR = √(29² − 21²) = √400 = 20\ncos θ = 21/29, sin θ = 20/29\ncos²θ − sin²θ = (441 − 400)/841 = 41/841",
    "exam": "CGL - 11 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 219,
    "question": "If 2cosec²θ + 3cot²θ = 17, then the value of θ when 0° ≤ θ ≤ 90° is:",
    "options": [
      "45°",
      "30°",
      "75°",
      "90°"
    ],
    "correct": 1,
    "answer": "30°",
    "solution": "2(1 + cot²θ) + 3cot²θ = 17\n5cot²θ = 15, so cot θ = √3\nθ = 30°",
    "exam": "CGL - 12 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 220,
    "question": "Find the value of the following expression: √((1 + sin θ)/(1 − sin θ))",
    "options": [
      "cosec θ + cot θ",
      "sec θ + tan θ",
      "cosec θ + tan θ",
      "sec θ + cot θ"
    ],
    "correct": 1,
    "answer": "sec θ + tan θ",
    "solution": "Multiply inside by (1 + sin θ)/(1 + sin θ)\n= √((1 + sin θ)²/cos²θ) = (1 + sin θ)/cos θ\n= sec θ + tan θ",
    "exam": "CGL - 12 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 221,
    "question": "The value of ((sin θ − 2sin³θ)/(2cos³θ − cos θ))³ × 1/tan θ − sec²θ is:",
    "options": [
      "2",
      "−1",
      "1",
      "0"
    ],
    "correct": 1,
    "answer": "−1",
    "solution": "sin θ − 2sin³θ = sin θ(1 − 2sin²θ) = sin θ cos 2θ\n2cos³θ − cos θ = cos θ(2cos²θ − 1) = cos θ cos 2θ\nRatio = tan θ, so expression = tan³θ ÷ tan θ − sec²θ\n= tan²θ − sec²θ = −1",
    "exam": "CGL - 12 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 222,
    "question": "Solve the following: 1/(1 + cos θ) + 1/(1 − cos θ) = ?",
    "options": [
      "2sin²θ",
      "2sec²θ",
      "2cosec²θ",
      "2tan²θ"
    ],
    "correct": 2,
    "answer": "2cosec²θ",
    "solution": "Common denominator: (1 − cos θ + 1 + cos θ)/(1 − cos²θ)\n= 2/sin²θ = 2cosec²θ",
    "exam": "CGL - 12 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 223,
    "question": "If 7 tan θ = 3, then (7 sin θ + 5 cos θ)/(7 sin θ − 2 cos θ) is:",
    "options": [
      "8",
      "6",
      "5",
      "7"
    ],
    "correct": 0,
    "answer": "8",
    "solution": "Divide top and bottom by cos θ: (7 tan θ + 5)/(7 tan θ − 2)\n= (3 + 5)/(3 − 2) = 8",
    "exam": "CGL - 12 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 224,
    "question": "If cot⁴φ − cot²φ = 1, then the value of cos⁴φ + cos²φ is:",
    "options": [
      "1",
      "3/2",
      "1/√3",
      "2"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "cot²φ(cot²φ − 1) = 1\n(cos²φ/sin²φ)(cos²φ − sin²φ)/sin²φ = 1\ncos²φ(cos²φ − sin²φ) = sin⁴φ; let c = cos²φ: c(2c − 1) = (1 − c)²\n2c² − c = 1 − 2c + c², so c² + c = 1\ncos⁴φ + cos²φ = 1",
    "exam": "CGL - 12 Sep 2024 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 225,
    "question": "If tan 4θ · tan 6θ = 1, where 6θ is an acute angle, then find the value of cot 5θ.",
    "options": [
      "√3",
      "−√3",
      "-1",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "tan A · tan B = 1 means A + B = 90°\n4θ + 6θ = 90°, so θ = 9°\ncot 5θ = cot 45° = 1",
    "exam": "CGL - 12 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 226,
    "question": "Find the exact value of sin 150°.",
    "options": [
      "1.5",
      "0.5",
      "0.75",
      "-0.5"
    ],
    "correct": 1,
    "answer": "0.5",
    "solution": "sin 150° = sin(180° − 30°) = sin 30° = 0.5",
    "exam": "CGL - 12 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 227,
    "question": "If 7 cos A = 6, then the numerical value of (cosec A + cot A)/(cosec A − cot A) is:",
    "options": [
      "1",
      "0",
      "13",
      "−13"
    ],
    "correct": 2,
    "answer": "13",
    "solution": "Multiply top and bottom by sin A: (1 + cos A)/(1 − cos A)\ncos A = 6/7: (13/7)/(1/7) = 13",
    "exam": "CGL - 12 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 228,
    "question": "If sin 31° = α, then the value of cot 59° is:",
    "options": [
      "α/√(1 − α²)",
      "α/√(1 + α²)",
      "√(1 + α²)/α",
      "√(1 − α²)/(2α)"
    ],
    "correct": 0,
    "answer": "α/√(1 − α²)",
    "solution": "cot 59° = tan 31°\ncos 31° = √(1 − α²)\ntan 31° = α/√(1 − α²)",
    "exam": "CGL - 13 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 229,
    "question": "If 1/(1 − sin θ) + 1/(1 + sin θ) = 4 sec θ, (0 < θ < 90°), then the value of (cot θ + cosec θ) is:",
    "options": [
      "√6",
      "√5",
      "√2",
      "√3"
    ],
    "correct": 3,
    "answer": "√3",
    "solution": "LHS = 2/(1 − sin²θ) = 2/cos²θ\n2/cos²θ = 4/cos θ, so cos θ = 1/2 and θ = 60°\ncot 60° + cosec 60° = 1/√3 + 2/√3 = 3/√3 = √3",
    "exam": "CGL - 13 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 230,
    "question": "If p(√3 + cot 30°) = tan³60° − 2 sin 60°, then the value of p is:",
    "options": [
      "√3",
      "1",
      "− 1",
      "2√3"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "LHS = p(√3 + √3) = 2√3 p\nRHS = (√3)³ − 2 × √3/2 = 3√3 − √3 = 2√3\np = 1",
    "exam": "CGL - 13 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 231,
    "question": "If tan(x)/sec(x) = 1/2, then the value of (sin(x) + cos(x))² is ____.",
    "options": [
      "(2 − √3)/3",
      "(2 + √3)/2",
      "(2 − √3)/2",
      "(2 + √3)/3"
    ],
    "correct": 1,
    "answer": "(2 + √3)/2",
    "solution": "tan x ÷ sec x = sin x = 1/2, so x = 30° and cos x = √3/2\n(sin x + cos x)² = 1 + 2 sin x cos x\n= 1 + 2 × 1/2 × √3/2 = 1 + √3/2 = (2 + √3)/2",
    "exam": "CGL - 13 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 232,
    "question": "If sin B = 15/17, what is the value of cos B(sec B − tan B)? Given that 0 < B < π/2.",
    "options": [
      "8/15",
      "2/17",
      "1/16",
      "2/15"
    ],
    "correct": 1,
    "answer": "2/17",
    "solution": "cos B(sec B − tan B) = cos B × sec B − cos B × tan B\n= 1 − sin B\n= 1 − 15/17 = 2/17",
    "exam": "CGL - 13 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 233,
    "question": "If tan A = 5/7, then find the value of (7 sin A − 3 cos A)/(7 sin A + 3 cos A) + 4.",
    "options": [
      "7 1/3",
      "4 1/4",
      "3 5/7",
      "3 1/5"
    ],
    "correct": 1,
    "answer": "4 1/4",
    "solution": "Divide numerator and denominator by cos A: (7 tan A − 3)/(7 tan A + 3)\n7 tan A = 5, so the fraction = (5 − 3)/(5 + 3) = 1/4\nValue = 1/4 + 4 = 4 1/4",
    "exam": "CGL - 13 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 234,
    "question": "The value of (cosec A/(cosec A − 1) + cosec A/(cosec A + 1)) × (sec A/(sec A − 1) + sec A/(sec A + 1))^(−1), when A = 60°, is:",
    "options": [
      "3",
      "4",
      "1",
      "2"
    ],
    "correct": 0,
    "answer": "3",
    "solution": "First bracket = 2cosec²A/(cosec²A − 1) = 2cosec²A/cot²A = 2/cos²A\nSecond bracket = 2sec²A/tan²A = 2/sin²A\nValue = (2/cos²A) ÷ (2/sin²A) = tan²A\ntan²60° = 3",
    "exam": "CGL - 13 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 235,
    "question": "If m = a sec A and y = b tan A, then find the value of b²m² − a²y² + a²y²/(b²m²) + cos²A.",
    "options": [
      "1 − a²b²",
      "a²b²",
      "a²b² + 1",
      "a²b² + 2"
    ],
    "correct": 2,
    "answer": "a²b² + 1",
    "solution": "b²m² − a²y² = a²b²(sec²A − tan²A) = a²b²\na²y²/(b²m²) = a²b²tan²A/(a²b²sec²A) = sin²A\nTotal = a²b² + sin²A + cos²A = a²b² + 1",
    "exam": "CGL - 13 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 236,
    "question": "If cos 24° = m/n, then the value of (cosec 24° − cos 66°) is:",
    "options": [
      "n²/(m√(n² − m²))",
      "m²/(n√(m² − n²))",
      "m²/(n√(n² − m²))",
      "n²/(m√(m² − n²))"
    ],
    "correct": 2,
    "answer": "m²/(n√(n² − m²))",
    "solution": "cos 66° = sin 24°, so the expression = 1/sin 24° − sin 24° = cos²24°/sin 24°\nsin 24° = √(n² − m²)/n\nValue = (m²/n²) ÷ (√(n² − m²)/n) = m²/(n√(n² − m²))",
    "exam": "CGL - 17 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 237,
    "question": "If sec θ = 29/20 where 0 < θ < 90°, then what is the value of 3 cosec θ + 3 cot θ?",
    "options": [
      "7",
      "49",
      "14",
      "7/3"
    ],
    "correct": 0,
    "answer": "7",
    "solution": "cos θ = 20/29, so sin θ = 21/29\ncosec θ = 29/21, cot θ = 20/21\n3 × (29 + 20)/21 = 3 × 49/21 = 7",
    "exam": "CGL - 17 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 238,
    "question": "In a right angle ΔABC, ∠B = 90°, if tan A = 1, then 4 sin A cos A = ____.",
    "options": [
      "1/2",
      "4",
      "1",
      "2"
    ],
    "correct": 3,
    "answer": "2",
    "solution": "tan A = 1, so A = 45°\n4 sin A cos A = 4 × 1/√2 × 1/√2 = 2",
    "exam": "CGL - 17 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 239,
    "question": "If a = x cos θ + y sin θ and b = x sin θ − y cos θ, then a² + b² is equal to:",
    "options": [
      "x² + y²",
      "x + y",
      "x² − y²",
      "x − y"
    ],
    "correct": 0,
    "answer": "x² + y²",
    "solution": "a² + b² = x²(cos²θ + sin²θ) + y²(sin²θ + cos²θ) + 2xy sin θ cos θ − 2xy sin θ cos θ\n= x² + y²",
    "exam": "CGL - 17 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 240,
    "question": "If sin A + cos A = 1/(2√2), then find the value of sin⁴A + cos⁴A.",
    "options": [
      "5/13",
      "79/128",
      "79/126",
      "7/13"
    ],
    "correct": 1,
    "answer": "79/128",
    "solution": "Square: 1 + 2 sin A cos A = 1/8, so sin A cos A = −7/16\nsin⁴A + cos⁴A = 1 − 2 sin²A cos²A\n= 1 − 2 × 49/256 = 1 − 49/128 = 79/128",
    "exam": "CGL - 17 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 241,
    "question": "Find the value of [4 cos(90° − θ) sin³(90° + θ) − 4 sin(90° + θ) cos³(90° − θ)] / cos((180° + 8θ)/2).",
    "options": [
      "−1",
      "1",
      "2",
      "0"
    ],
    "correct": 0,
    "answer": "−1",
    "solution": "cos(90° − θ) = sin θ and sin(90° + θ) = cos θ\nNumerator = 4 sin θ cos θ(cos²θ − sin²θ) = 2 sin 2θ cos 2θ = sin 4θ\nDenominator = cos(90° + 4θ) = −sin 4θ\nValue = −1",
    "exam": "CGL - 17 Sep 2024 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 242,
    "question": "If tan(A) = 3/5, then cos(A) is equal to:",
    "options": [
      "3/√34",
      "9/√34",
      "25/√34",
      "5/√34"
    ],
    "correct": 3,
    "answer": "5/√34",
    "solution": "Opposite = 3, adjacent = 5\nHypotenuse = √(9 + 25) = √34\ncos A = 5/√34",
    "exam": "CGL - 17 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 243,
    "question": "If sin θ + cos θ = √3 cos θ, then the value of cot θ is:",
    "options": [
      "√3 + 1",
      "√3 − 1",
      "(√3 + 1)/2",
      "(√3 − 1)/2"
    ],
    "correct": 2,
    "answer": "(√3 + 1)/2",
    "solution": "Divide by cos θ: tan θ + 1 = √3, so tan θ = √3 − 1\ncot θ = 1/(√3 − 1) = (√3 + 1)/2",
    "exam": "CGL - 17 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 244,
    "question": "If cosec x = 5/4, then the value of (5 sin²x + 8 cot²x)/(27 tan²x − 125 cos²x) is:",
    "options": [
      "99/47",
      "55/87",
      "77/30",
      "33/91"
    ],
    "correct": 2,
    "answer": "77/30",
    "solution": "sin x = 4/5, cos x = 3/5, tan x = 4/3, cot x = 3/4\nNumerator = 5 × 16/25 + 8 × 9/16 = 16/5 + 9/2 = 77/10\nDenominator = 27 × 16/9 − 125 × 9/25 = 48 − 45 = 3\nValue = 77/30",
    "exam": "CGL - 17 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 245,
    "question": "At what angle θ, the value of sin(θ) and cos(θ) will have the same value?",
    "options": [
      "60°",
      "45°",
      "30°",
      "75°"
    ],
    "correct": 1,
    "answer": "45°",
    "solution": "sin θ = cos θ means tan θ = 1\nθ = 45°",
    "exam": "CGL - 18 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 246,
    "question": "If 3 sin A + 4 cos A = 5, then the value of tan A is:",
    "options": [
      "5/4",
      "3/4",
      "3/5",
      "4/5"
    ],
    "correct": 1,
    "answer": "3/4",
    "solution": "Maximum of 3 sin A + 4 cos A is √(9 + 16) = 5, reached when sin A = 3/5, cos A = 4/5\ntan A = (3/5) ÷ (4/5) = 3/4",
    "exam": "CGL - 18 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 247,
    "question": "If sec(t) = x/y, then cot(t) is equal to:",
    "options": [
      "y/√(x² + y²)",
      "x/√(x² + y²)",
      "x/√(x² − y²)",
      "y/√(x² − y²)"
    ],
    "correct": 3,
    "answer": "y/√(x² − y²)",
    "solution": "cos t = y/x, so hypotenuse = x and adjacent = y\nOpposite = √(x² − y²)\ncot t = adjacent/opposite = y/√(x² − y²)",
    "exam": "CGL - 18 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 248,
    "question": "Find the value of tan 55°/cot 35°.",
    "options": [
      "1",
      "sec 55°",
      "0",
      "cos 35°"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "cot 35° = tan(90° − 35°) = tan 55°\nSo the ratio = 1",
    "exam": "CGL - 18 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 249,
    "question": "Simplify: sin A/(1 + cos A) + cot A, where A is an acute angle.",
    "options": [
      "sin A + cos A",
      "cos A",
      "sin A",
      "cosec A"
    ],
    "correct": 3,
    "answer": "cosec A",
    "solution": "= [sin²A + cos A(1 + cos A)] / [sin A(1 + cos A)]\n= (1 + cos A) / [sin A(1 + cos A)]\n= 1/sin A = cosec A",
    "exam": "CGL - 18 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 250,
    "question": "If tan θ = 8/15, and θ is an acute angle, then the value of √(1 − sin θ)/√(1 + sin θ) is:",
    "options": [
      "4/5",
      "2/5",
      "1/5",
      "3/5"
    ],
    "correct": 3,
    "answer": "3/5",
    "solution": "Hypotenuse = √(64 + 225) = 17, so sin θ = 8/17\n(1 − 8/17)/(1 + 8/17) = 9/25\nSquare root = 3/5",
    "exam": "CGL - 18 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 251,
    "question": "sin A sin B = ______.",
    "options": [
      "1/2 {sin(A + B) + sin(A − B)}",
      "1/2 {cos(A − B) − cos(A + B)}",
      "1/2 {cos(A + B) − cos(A − B)}",
      "1/2 {sin(A + B) − sin(A − B)}"
    ],
    "correct": 1,
    "answer": "1/2 {cos(A − B) − cos(A + B)}",
    "solution": "cos(A − B) = cos A cos B + sin A sin B\ncos(A + B) = cos A cos B − sin A sin B\nSubtracting: cos(A − B) − cos(A + B) = 2 sin A sin B",
    "exam": "CGL - 18 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 252,
    "question": "The given expression is equivalent to:\n√[(sec θ + 1)/(sec θ − 1)] + √[(sec θ − 1)/(sec θ + 1)]",
    "options": [
      "2 cosec θ",
      "2 tan θ sec θ",
      "2 sin θ",
      "2 tan θ"
    ],
    "correct": 0,
    "answer": "2 cosec θ",
    "solution": "Common denominator √(sec²θ − 1) = tan θ\nNumerator = (sec θ + 1) + (sec θ − 1) = 2 sec θ\n2 sec θ/tan θ = 2/sin θ = 2 cosec θ",
    "exam": "CGL - 18 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 253,
    "question": "What is the value of √[(9 sin²26° + 9 sin²64° + 36)/(32 − 7 cos²32° − 7 cos²58°)]?",
    "options": [
      "5√5/3",
      "3√3/5",
      "3√5/5",
      "5√3/3"
    ],
    "correct": 2,
    "answer": "3√5/5",
    "solution": "sin²26° + sin²64° = 1, so numerator = 9 + 36 = 45\ncos²32° + cos²58° = 1, so denominator = 32 − 7 = 25\n√(45/25) = 3√5/5",
    "exam": "CGL - 18 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 254,
    "question": "If sin A + cos A = √3, then find the value of tan A + cot A + 2 sin A cos A.",
    "options": [
      "2",
      "3",
      "6",
      "1"
    ],
    "correct": 1,
    "answer": "3",
    "solution": "Squaring: 1 + 2 sin A cos A = 3, so sin A cos A = 1\ntan A + cot A = 1/(sin A cos A) = 1\nValue = 1 + 2 × 1 = 3",
    "exam": "CGL - 19 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 255,
    "question": "If sin x + cosec x = 2, then the value of sin⁷x + cosec⁷x is:",
    "options": [
      "1",
      "4",
      "2",
      "0"
    ],
    "correct": 2,
    "answer": "2",
    "solution": "t + 1/t = 2 gives t = 1, so sin x = 1 and cosec x = 1\nsin⁷x + cosec⁷x = 1 + 1 = 2",
    "exam": "CGL - 19 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 256,
    "question": "If 3 sin²θ + 5 cos²θ = 4 and θ is an acute angle, then the value of tan θ is:",
    "options": [
      "1/√3",
      "1/2",
      "1",
      "1/√2"
    ],
    "correct": 2,
    "answer": "1",
    "solution": "3(sin²θ + cos²θ) + 2 cos²θ = 4\n2 cos²θ = 1, so cos²θ = 1/2 = sin²θ\ntan θ = 1",
    "exam": "CGL - 19 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 257,
    "question": "Simplify [1 − sin²32° + 1/(1 + tan²58°)].",
    "options": [
      "√3",
      "1/2",
      "1",
      "sin 32°"
    ],
    "correct": 2,
    "answer": "1",
    "solution": "1/(1 + tan²58°) = cos²58° = sin²32°\nExpression = 1 − sin²32° + sin²32° = 1",
    "exam": "CGL - 19 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 258,
    "question": "The value of the expression [(1 − sin 2t)/(1 + sin 2t)] × [(cos t + sin t)/(cos t − sin t)] is:",
    "options": [
      "(1 + 2 tan t)/(1 − 2 tan t)",
      "(1 − tan t)/(1 + tan t)",
      "(1 − 2 tan t)/(1 + 2 tan t)",
      "(1 + tan t)/(1 − tan t)"
    ],
    "correct": 1,
    "answer": "(1 − tan t)/(1 + tan t)",
    "solution": "1 − sin 2t = (cos t − sin t)², 1 + sin 2t = (cos t + sin t)²\nProduct = (cos t − sin t)/(cos t + sin t)\nDivide by cos t: (1 − tan t)/(1 + tan t)",
    "exam": "CGL - 19 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 259,
    "question": "The maximum value of (2 sin θ + 3 cos θ) is:",
    "options": [
      "9",
      "√17",
      "√11",
      "√13"
    ],
    "correct": 3,
    "answer": "√13",
    "solution": "Maximum of a sin θ + b cos θ is √(a² + b²)\n√(4 + 9) = √13",
    "exam": "CGL - 19 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 260,
    "question": "If tan θ = 5/8, then find the value of (1 + cos θ)(1 − cos θ) / [(1 + sin θ)(1 − sin θ)].",
    "options": [
      "5/64",
      "2/25",
      "64/25",
      "25/64"
    ],
    "correct": 3,
    "answer": "25/64",
    "solution": "Numerator = 1 − cos²θ = sin²θ\nDenominator = 1 − sin²θ = cos²θ\nValue = tan²θ = (5/8)² = 25/64",
    "exam": "CGL - 19 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 261,
    "question": "If tan θ + cot θ = 2, and θ is an acute angle, then the value of θ is:",
    "options": [
      "15°",
      "30°",
      "45°",
      "60°"
    ],
    "correct": 2,
    "answer": "45°",
    "solution": "tan θ + 1/tan θ = 2 → (tan θ − 1)² = 0\ntan θ = 1\nθ = 45°",
    "exam": "CGL - 19 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 262,
    "question": "If A is an acute angle, then √[(1 − cos A)/(1 + cos A)] + √[(1 + cos A)/(1 − cos A)] is equal to:",
    "options": [
      "2 cosec A",
      "2 sec A",
      "2 cos A",
      "2 sin A"
    ],
    "correct": 0,
    "answer": "2 cosec A",
    "solution": "√[(1 − cos A)/(1 + cos A)] = (1 − cos A)/sin A\n√[(1 + cos A)/(1 − cos A)] = (1 + cos A)/sin A\nSum = 2/sin A = 2 cosec A",
    "exam": "CGL - 19 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 263,
    "question": "If 4 tan θ − 3 = 0, then the value of (1 − cos 2θ)/(1 + cos 2θ) is:",
    "options": [
      "9/16",
      "4/3",
      "7/15",
      "1"
    ],
    "correct": 0,
    "answer": "9/16",
    "solution": "tan θ = 3/4\n(1 − cos 2θ)/(1 + cos 2θ) = 2sin²θ/2cos²θ = tan²θ\n= 9/16",
    "exam": "CGL - 23 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 264,
    "question": "The value of θ, when √3 cos θ + sin θ = 1 (1° ≤ θ ≤ 90°), is:",
    "options": [
      "60°",
      "30°",
      "20°",
      "90°"
    ],
    "correct": 3,
    "answer": "90°",
    "solution": "Divide by 2: (√3/2)cos θ + (1/2)sin θ = 1/2\ncos(θ − 30°) = 1/2 → θ − 30° = 60°\nθ = 90°",
    "exam": "CGL - 23 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 265,
    "question": "Let x = r cos(t), y = r sin(t) cos(u), z = r sin(t) sin(u). Then the value of x² + y² + z² is ____.",
    "options": [
      "2r",
      "r² cos(u)",
      "r²",
      "r² sin(t)"
    ],
    "correct": 2,
    "answer": "r²",
    "solution": "y² + z² = r² sin²t (cos²u + sin²u) = r² sin²t\nx² + y² + z² = r² cos²t + r² sin²t = r²",
    "exam": "CGL - 23 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 266,
    "question": "If sin A − cos A = (√3 − √2)/2, then the value of sin A · cos A is:",
    "options": [
      "(2√2 − 1)/8",
      "(2√6 − 1)/8",
      "(3√2 − 1)/4",
      "(2√3 − 1)/4"
    ],
    "correct": 1,
    "answer": "(2√6 − 1)/8",
    "solution": "Square both sides: 1 − 2 sin A cos A = (3 + 2 − 2√6)/4 = (5 − 2√6)/4\n2 sin A cos A = 1 − (5 − 2√6)/4 = (2√6 − 1)/4\nsin A cos A = (2√6 − 1)/8",
    "exam": "CGL - 23 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 267,
    "question": "The value of 1/(cosec θ − cot θ) − 1/sin θ is equal to:",
    "options": [
      "cot θ",
      "sec θ",
      "cosec θ",
      "tan θ"
    ],
    "correct": 0,
    "answer": "cot θ",
    "solution": "Since cosec²θ − cot²θ = 1, 1/(cosec θ − cot θ) = cosec θ + cot θ\n1/sin θ = cosec θ\nResult = cosec θ + cot θ − cosec θ = cot θ",
    "exam": "CGL - 23 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 268,
    "question": "If cos A + cos²A = 1, then sin²A + sin⁴A is equal to:",
    "options": [
      "0",
      "1",
      "cos A/cos²A",
      "cos²A/cos A"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "cos A = 1 − cos²A = sin²A\nsin²A + sin⁴A = cos A + cos²A = 1",
    "exam": "CGL - 23 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 269,
    "question": "If tan A = 1/√10, A is an acute angle, then the value of sin A + cosec A is:",
    "options": [
      "11/√10",
      "10/√11",
      "12/√11",
      "1/√10"
    ],
    "correct": 2,
    "answer": "12/√11",
    "solution": "Opposite = 1, adjacent = √10, hypotenuse = √11\nsin A = 1/√11, cosec A = √11\nSum = 1/√11 + 11/√11 = 12/√11",
    "exam": "CGL - 23 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 270,
    "question": "The value of (sin²θ − 2sin⁴θ)/(2cos⁴θ + cos²θ) at θ = 45° is:",
    "options": [
      "3",
      "0",
      "2",
      "1"
    ],
    "correct": 1,
    "answer": "0",
    "solution": "At 45°: sin²θ = 1/2, sin⁴θ = 1/4\nNumerator = 1/2 − 2 × 1/4 = 0\nValue = 0",
    "exam": "CGL - 23 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 271,
    "question": "For what value of t is the value of sin²(t) half of the value of tan(t)?",
    "options": [
      "30°",
      "45°",
      "60°",
      "22.5°"
    ],
    "correct": 1,
    "answer": "45°",
    "solution": "sin²t = tan t/2 → 2 sin t cos t = 1 (for sin t ≠ 0)\nsin 2t = 1 → 2t = 90°\nt = 45°",
    "exam": "CGL - 23 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 272,
    "question": "If sec θ = √2, then cosec θ is equal to:",
    "options": [
      "√2",
      "1",
      "0",
      "−1"
    ],
    "correct": 0,
    "answer": "√2",
    "solution": "sec θ = √2 → θ = 45°\ncosec 45° = √2",
    "exam": "CGL - 24 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 273,
    "question": "If 2 sin²θ + 3 sin θ − 2 = 0, (0 < θ < 90°), then the value of θ is:",
    "options": [
      "30°",
      "15°",
      "45°",
      "60°"
    ],
    "correct": 0,
    "answer": "30°",
    "solution": "(2 sin θ − 1)(sin θ + 2) = 0\nsin θ = −2 is impossible, so sin θ = 1/2\nθ = 30°",
    "exam": "CGL - 24 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 274,
    "question": "If sin 3A = cos(A − 26°), then A = ____, where 3A is an acute angle.",
    "options": [
      "78°",
      "26°",
      "29°",
      "52°"
    ],
    "correct": 2,
    "answer": "29°",
    "solution": "sin 3A = cos(90° − 3A), so 90° − 3A = A − 26°\n4A = 116°\nA = 29°",
    "exam": "CGL - 24 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 275,
    "question": "If tanA + cotA = 2, then the value of tan²A + cot²A is:",
    "options": [
      "8",
      "4",
      "16",
      "2"
    ],
    "correct": 3,
    "answer": "2",
    "solution": "Square: tan²A + cot²A + 2 = 4\ntan²A + cot²A = 2",
    "exam": "CGL - 24 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 276,
    "question": "The value of (sin A + cosec A)² + (cos A + sec A)² is:",
    "options": [
      "7 + tan²A + cot²A",
      "1 + tan²A + cot²A",
      "3 + tan²A + cot²A",
      "5 + tan²A + cot²A"
    ],
    "correct": 0,
    "answer": "7 + tan²A + cot²A",
    "solution": "Expand: sin²A + cosec²A + 2 + cos²A + sec²A + 2\n= 1 + 4 + (1 + cot²A) + (1 + tan²A)\n= 7 + tan²A + cot²A",
    "exam": "CGL - 24 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 277,
    "question": "If 3 tan A = 4 and A is an acute angle, then the value of 4sinA + 3cosA is:",
    "options": [
      "1",
      "4",
      "5",
      "3"
    ],
    "correct": 2,
    "answer": "5",
    "solution": "tan A = 4/3 → sin A = 4/5, cos A = 3/5\n4 × 4/5 + 3 × 3/5 = 25/5 = 5",
    "exam": "CGL - 24 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 278,
    "question": "If A = 15°, then what is the value of (11√2 cos 3A + 10 sin 2A) / (7√3 sin 4A)?",
    "options": [
      "32/21",
      "7/11",
      "11/7",
      "21/32"
    ],
    "correct": 0,
    "answer": "32/21",
    "solution": "cos 45° = 1/√2, sin 30° = 1/2, sin 60° = √3/2\nNumerator = 11 + 5 = 16\nDenominator = 7√3 × √3/2 = 21/2\nValue = 16 × 2/21 = 32/21",
    "exam": "CGL - 24 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 279,
    "question": "Simplify (1 + sin θ − cos θ) / (1 + sin θ + cos θ).",
    "options": [
      "tan θ/2",
      "cos θ/2",
      "cot θ/2",
      "sin θ/2"
    ],
    "correct": 0,
    "answer": "tan θ/2",
    "solution": "1 − cos θ = 2sin²(θ/2), 1 + cos θ = 2cos²(θ/2), sin θ = 2sin(θ/2)cos(θ/2)\nNumerator = 2sin(θ/2)[sin(θ/2) + cos(θ/2)]\nDenominator = 2cos(θ/2)[cos(θ/2) + sin(θ/2)]\nRatio = tan(θ/2)",
    "exam": "CGL - 24 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 280,
    "question": "If 10 sin²θ + 6 cos²θ = 7, 0 < θ < 90°, then find the value of tan θ.",
    "options": [
      "1",
      "√3",
      "1/2",
      "1/√3"
    ],
    "correct": 3,
    "answer": "1/√3",
    "solution": "10sin²θ + 6(1 − sin²θ) = 7 → 4sin²θ = 1\nsin θ = 1/2 → θ = 30°\ntan θ = 1/√3",
    "exam": "CGL - 24 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 281,
    "question": "Find the value of (cosec θ − sin θ)(sec θ − cos θ)(tan θ + cot θ).",
    "options": [
      "1/2",
      "0",
      "−1",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "cosec θ − sin θ = cos²θ/sin θ\nsec θ − cos θ = sin²θ/cos θ\nProduct of first two = sin θ cos θ\ntan θ + cot θ = 1/(sin θ cos θ)\nValue = 1",
    "exam": "CGL - 25 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 282,
    "question": "Evaluate 2(tan 54°/cot 36°) − (cot 41°/tan 49°).",
    "options": [
      "0",
      "−1",
      "1",
      "2"
    ],
    "correct": 2,
    "answer": "1",
    "solution": "cot 36° = tan 54°, so tan 54°/cot 36° = 1\ntan 49° = cot 41°, so cot 41°/tan 49° = 1\n2 × 1 − 1 = 1",
    "exam": "CGL - 25 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 283,
    "question": "If m + 5 = sec²A cosec²A (1 − cos²A)(1 − sin²A) + 5, then find the value of m.",
    "options": [
      "0",
      "5",
      "1",
      "10"
    ],
    "correct": 2,
    "answer": "1",
    "solution": "(1 − cos²A)(1 − sin²A) = sin²A cos²A\nsec²A cosec²A × sin²A cos²A = 1\nm + 5 = 6 → m = 1",
    "exam": "CGL - 25 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 284,
    "question": "Find the value of tan 72° − tan 27° − tan 72° tan 27°.",
    "options": [
      "−1",
      "0",
      "1",
      "−2"
    ],
    "correct": 2,
    "answer": "1",
    "solution": "tan(72° − 27°) = tan 45° = 1\n(tan 72° − tan 27°)/(1 + tan 72° tan 27°) = 1\ntan 72° − tan 27° − tan 72° tan 27° = 1",
    "exam": "CGL - 25 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 285,
    "question": "If cot²θ − 2cos²θ = 0, (0° < θ < 90°), then the value of θ is:",
    "options": [
      "45°",
      "30°",
      "90°",
      "60°"
    ],
    "correct": 0,
    "answer": "45°",
    "solution": "cos²θ/sin²θ = 2cos²θ\ncos θ ≠ 0, so sin²θ = 1/2\nθ = 45°",
    "exam": "CGL - 25 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 286,
    "question": "If x = p secA cosB, y = q secA sinB and z = r tanA, what is the value of the following expression? x²/p² + y²/q² − z²/r²",
    "options": [
      "p² + q² − r²",
      "0",
      "p² − q² + r²",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "x²/p² + y²/q² = sec²A(cos²B + sin²B) = sec²A\nz²/r² = tan²A\nsec²A − tan²A = 1",
    "exam": "CGL - 25 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 287,
    "question": "Find the value of 3sin15° − 4sin³15°.",
    "options": [
      "√2",
      "1/√2",
      "2",
      "1/2"
    ],
    "correct": 1,
    "answer": "1/√2",
    "solution": "3sin θ − 4sin³θ = sin 3θ\n= sin 45° = 1/√2",
    "exam": "CGL - 25 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 288,
    "question": "What is the value of (5/√3 − cosec 60°)?",
    "options": [
      "1/√3",
      "2/√3",
      "3√3",
      "√3"
    ],
    "correct": 3,
    "answer": "√3",
    "solution": "cosec 60° = 2/√3\n5/√3 − 2/√3 = 3/√3 = √3",
    "exam": "CGL - 25 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 289,
    "question": "If secθ + tanθ = x, then find sinθ.",
    "options": [
      "(x² − 1)/(1 + x²)",
      "(x² + 1)/(1 − x²)",
      "(x² − 1)/(1 + 2x²)",
      "(1 − x²)/(1 + x²)"
    ],
    "correct": 0,
    "answer": "(x² − 1)/(1 + x²)",
    "solution": "sec θ − tan θ = 1/x\nsec θ = (x² + 1)/2x, tan θ = (x² − 1)/2x\nsin θ = tan θ ÷ sec θ = (x² − 1)/(x² + 1)",
    "exam": "CGL - 25 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 290,
    "question": "Evaluate the given expression: 5/(1 + cot²θ) + 3/(1 + tan²θ) + 2cos²θ",
    "options": [
      "0",
      "2",
      "3",
      "5"
    ],
    "correct": 3,
    "answer": "5",
    "solution": "1 + cot²θ = cosec²θ, so 5/(1 + cot²θ) = 5sin²θ\n1 + tan²θ = sec²θ, so 3/(1 + tan²θ) = 3cos²θ\nSum = 5sin²θ + 3cos²θ + 2cos²θ = 5(sin²θ + cos²θ) = 5",
    "exam": "CGL - 26 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 291,
    "question": "If (48° + k) is an acute angle and sin(48° + k) = cos13°, what is the value of k (in °)?",
    "options": [
      "23",
      "17",
      "37",
      "29"
    ],
    "correct": 3,
    "answer": "29",
    "solution": "sin A = cos B means A + B = 90°\n48° + k + 13° = 90°\nk = 29°",
    "exam": "CGL - 26 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 292,
    "question": "If A is an acute angle and tanA + cotA = 2, find the value of 7tan⁸A − 6cot⁸A + 8sec²A.",
    "options": [
      "7",
      "16",
      "17",
      "6"
    ],
    "correct": 2,
    "answer": "17",
    "solution": "tanA + 1/tanA = 2 gives tanA = 1, so A = 45°\ntan⁸A = cot⁸A = 1, sec²A = 2\nValue = 7 − 6 + 16 = 17",
    "exam": "CGL - 26 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 293,
    "question": "If 8cotθ = 7, then the value of (1 + sinθ)/cosθ is:",
    "options": [
      "(1 + √113)/8",
      "(7 + √113)/8",
      "(1 + √113)/7",
      "(8 + √113)/7"
    ],
    "correct": 3,
    "answer": "(8 + √113)/7",
    "solution": "cotθ = 7/8, so adjacent = 7, opposite = 8, hypotenuse = √(49 + 64) = √113\n(1 + sinθ)/cosθ = secθ + tanθ\n= √113/7 + 8/7 = (8 + √113)/7",
    "exam": "CGL - 26 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 294,
    "question": "If p = sinA/(1 + cosA), then sinA/(1 − cosA) is equal to:",
    "options": [
      "p − 1",
      "1/p",
      "1/(1 − p)",
      "1/(p + 1)"
    ],
    "correct": 1,
    "answer": "1/p",
    "solution": "p × sinA/(1 − cosA) = sin²A/(1 − cos²A) = sin²A/sin²A = 1\nSo sinA/(1 − cosA) = 1/p",
    "exam": "CGL - 26 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 295,
    "question": "In a ΔABC, right angled at B, if tanC = √3, then find (sin²C + cos²C)/(1 + cot²C).",
    "options": [
      "16/3",
      "3/4",
      "3/16",
      "4/15"
    ],
    "correct": 1,
    "answer": "3/4",
    "solution": "tanC = √3, so C = 60°\n(sin²C + cos²C)/(1 + cot²C) = 1/cosec²C = sin²C\nsin²60° = 3/4",
    "exam": "CGL - 26 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 296,
    "question": "If x = a secθ cosφ, y = b secθ sinφ and z = c tanθ, then the value of (x²/a² + y²/b² − z²/c²) is equal to:",
    "options": [
      "0",
      "3",
      "1",
      "2"
    ],
    "correct": 2,
    "answer": "1",
    "solution": "x²/a² + y²/b² = sec²θ(cos²φ + sin²φ) = sec²θ\nz²/c² = tan²θ\nsec²θ − tan²θ = 1",
    "exam": "CGL - 26 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 297,
    "question": "If cotθ = √11, then the value of (cosec²θ − sec²θ)/(cosec²θ + sec²θ) is:",
    "options": [
      "6/7",
      "5/6",
      "3/5",
      "4/5"
    ],
    "correct": 1,
    "answer": "5/6",
    "solution": "cosec²θ = 1 + 11 = 12, sec²θ = 1 + 1/11 = 12/11\nRatio = (12 − 12/11)/(12 + 12/11) = (10/11)/(12/11)\n= 10/12 = 5/6",
    "exam": "CGL - 26 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 298,
    "question": "The greatest value of sin⁴θ + cos⁴θ is:",
    "options": [
      "1",
      "3",
      "4",
      "2"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "sin⁴θ + cos⁴θ = (sin²θ + cos²θ)² − 2sin²θcos²θ = 1 − 2sin²θcos²θ\nThe subtracted term is at least 0, so the greatest value is 1 (at θ = 0°)",
    "exam": "CGL - 26 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 299,
    "question": "The value of cos²29° + cos²61° is:",
    "options": [
      "√3/2",
      "2",
      "0",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "cos 61° = sin 29°\ncos²29° + sin²29° = 1",
    "exam": "CGL - 9 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 300,
    "question": "The value of sin²30° − sin²40° + sin²45° − sin²55° − sin²35° + sin²45° − sin²50° + sin²60° is:",
    "options": [
      "4",
      "0",
      "1",
      "2"
    ],
    "correct": 1,
    "answer": "0",
    "solution": "Pair complementary angles: sin²A + sin²(90° − A) = 1\nsin²30° + sin²60° = 1; sin²45° + sin²45° = 1\n−(sin²40° + sin²50°) = −1; −(sin²55° + sin²35°) = −1\nTotal = 1 + 1 − 1 − 1 = 0",
    "exam": "CGL - 9 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 301,
    "question": "If cosecθ = 5/3, then evaluate (sec²θ − 1) × cot²θ × (1 + cot²θ).",
    "options": [
      "9/16",
      "25/9",
      "25/16",
      "4/5"
    ],
    "correct": 1,
    "answer": "25/9",
    "solution": "sec²θ − 1 = tan²θ, and tan²θ × cot²θ = 1\n1 + cot²θ = cosec²θ\nValue = cosec²θ = (5/3)² = 25/9",
    "exam": "CGL - 9 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 302,
    "question": "What is the value of sec(t), if tan(t) = 1/3?",
    "options": [
      "√3/3",
      "2√2/3",
      "√10/3",
      "√10/9"
    ],
    "correct": 2,
    "answer": "√10/3",
    "solution": "sec²t = 1 + tan²t = 1 + 1/9 = 10/9\nsec t = √10/3",
    "exam": "CGL - 9 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 303,
    "question": "Simplify the following: (sin³A − cos³A)/(sinA − cosA), where A is an acute angle.",
    "options": [
      "3cosA − 1",
      "1 − 3sinA",
      "sinA + cosA",
      "1 + sinA cosA"
    ],
    "correct": 3,
    "answer": "1 + sinA cosA",
    "solution": "sin³A − cos³A = (sinA − cosA)(sin²A + sinA cosA + cos²A)\nCancel (sinA − cosA)\nResult = 1 + sinA cosA",
    "exam": "CGL - 9 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 304,
    "question": "If (7sinθ + 4cosθ)/(9sinθ − 2cosθ) = 5/4, then the value of (tan²θ + 5)/(tan²θ − 5) is:",
    "options": [
      "−769/2121",
      "769/2121",
      "2121/769",
      "−2121/769"
    ],
    "correct": 3,
    "answer": "−2121/769",
    "solution": "28sinθ + 16cosθ = 45sinθ − 10cosθ, so 17sinθ = 26cosθ\ntanθ = 26/17, tan²θ = 676/289\n(676 + 1445)/(676 − 1445) = 2121/(−769) = −2121/769",
    "exam": "CGL - 9 Sep 2024 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 305,
    "question": "If A is an acute angle, which of the following is equal to sinA/(1 + cosA)?",
    "options": [
      "(1 + sinA)/cosA",
      "(1 − sinA)/cosA",
      "(1 + cosA)/sinA",
      "(1 − cosA)/sinA"
    ],
    "correct": 3,
    "answer": "(1 − cosA)/sinA",
    "solution": "Multiply top and bottom by (1 − cosA)\n= sinA(1 − cosA)/(1 − cos²A) = sinA(1 − cosA)/sin²A\n= (1 − cosA)/sinA",
    "exam": "CGL - 9 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 306,
    "question": "If (secα + tanα)/(secα − tanα) = 7/4, then find the value of cosecα.",
    "options": [
      "1/3",
      "1/11",
      "11/3",
      "3/11"
    ],
    "correct": 2,
    "answer": "11/3",
    "solution": "Componendo-dividendo: secα/tanα = (7 + 4)/(7 − 4) = 11/3\nsecα/tanα = 1/sinα = cosecα\ncosecα = 11/3",
    "exam": "CGL - 9 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 307,
    "question": "If tan(x + y)tan(x − y) = 1, then find the value of tanx.",
    "options": [
      "√3",
      "1",
      "1/(2√3)",
      "1/√3"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "tan(x + y)tan(x − y) = (tan²x − tan²y) ÷ (1 − tan²x tan²y) = 1\ntan²x − tan²y = 1 − tan²x tan²y\ntan²x(1 + tan²y) = 1 + tan²y → tan²x = 1, so tanx = 1",
    "exam": "CGL Tier II - 18 Jan 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 308,
    "question": "Let ABC be a right-angled triangle with a right angle at B. If tan A = √3, then find the value of sin A cos C + cos A sin C and cos A cos C − sin A sin C.",
    "options": [
      "√3/2, √3/2",
      "1/2, 1/2",
      "1, 0",
      "√3/2, 1/2"
    ],
    "correct": 2,
    "answer": "1, 0",
    "solution": "tan A = √3 → A = 60°, so C = 30°\nsin A cos C + cos A sin C = sin(A + C) = sin 90° = 1\ncos A cos C − sin A sin C = cos(A + C) = cos 90° = 0",
    "exam": "CGL Tier II - 18 Jan 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 309,
    "question": "If cos27° = p/q, then find the value of cosec27° − cos63°.",
    "options": [
      "p/(q√(q² − p²))",
      "p²/(q√(q² − p²))",
      "q/(p√(q² − p²))",
      "q²/(p√(q² − p²))"
    ],
    "correct": 1,
    "answer": "p²/(q√(q² − p²))",
    "solution": "cos63° = sin27°, so the expression = 1/sin27° − sin27° = cos²27°/sin27°\nsin27° = √(q² − p²)/q\nValue = (p²/q²) ÷ (√(q² − p²)/q) = p²/(q√(q² − p²))",
    "exam": "CGL Tier II - 20 Jan 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 310,
    "question": "Let PQR be a right angled triangle, right-angled at R. Let PQ = 29 cm, QR = 21 cm and ∠Q = θ. Find the value of cos²θ − sin²θ.",
    "options": [
      "41/841",
      "841/41",
      "840/40",
      "40/840"
    ],
    "correct": 0,
    "answer": "41/841",
    "solution": "PR = √(29² − 21²) = √400 = 20 cm\ncos θ = 21/29, sin θ = 20/29\ncos²θ − sin²θ = (441 − 400)/841 = 41/841",
    "exam": "CGL Tier II - 20 Jan 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 311,
    "question": "If sin A = 5/13, then find the value of (cos A − 2 tan A)/(sin A + 3 tan A).",
    "options": [
      "11/255",
      "13/255",
      "12/255",
      "14/255"
    ],
    "correct": 3,
    "answer": "14/255",
    "solution": "cos A = 12/13, tan A = 5/12\nNumerator = 12/13 − 5/6 = 7/78\nDenominator = 5/13 + 5/4 = 85/52\nValue = 7/78 × 52/85 = 14/255",
    "exam": "CGL Tier II - 20 Jan 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 312,
    "question": "A mirror is placed on the ground facing upwards. A person sees in the mirror the top of a tower which is at a distance of 105 m from the mirror. The person is at a distance of 0.5 m from the mirror, and his height is 1.5 m. Find the height of the tower (in metres).",
    "options": [
      "280",
      "115",
      "210",
      "315"
    ],
    "correct": 3,
    "answer": "315",
    "solution": "Angle of incidence = angle of reflection, so the two right triangles are similar.\nHeight of tower / 105 = 1.5 / 0.5\nHeight = 105 × 3 = 315 m",
    "exam": "CHSL - 10 Jul 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 313,
    "question": "If tanA = √2 − 1, then find the value of sinAcosA + tanA.",
    "options": [
      "(24√2 − 15)/4",
      "(5√2 + 4)/4",
      "(24√2 + 15)/4",
      "(5√2 − 4)/4"
    ],
    "correct": 3,
    "answer": "(5√2 − 4)/4",
    "solution": "tan 22.5° = √2 − 1, so A = 22.5°\nsinAcosA = 1/2 × sin 45° = √2/4\nSum = √2/4 + √2 − 1 = (5√2 − 4)/4",
    "exam": "CHSL - 10 Jul 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 314,
    "question": "If f(p) = sin^(p+2) x + cos^(p+2) x, then find the value of 6f(2) − 4f(4) + 10f(0).",
    "options": [
      "11",
      "14",
      "10",
      "12"
    ],
    "correct": 3,
    "answer": "12",
    "solution": "Let k = sin²x cos²x\nf(2) = sin⁴x + cos⁴x = 1 − 2k; f(4) = sin^6 x + cos^6 x = 1 − 3k; f(0) = 1\n6(1 − 2k) − 4(1 − 3k) + 10 = 6 − 4 + 10 = 12",
    "exam": "CHSL - 10 Jul 2024 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 315,
    "question": "If 4sin²θ − 4√3 sinθ + 3 = 0, find the value of θ (0° < θ < 90°).",
    "options": [
      "45°",
      "60°",
      "75°",
      "30°"
    ],
    "correct": 1,
    "answer": "60°",
    "solution": "The expression is a perfect square: (2sinθ − √3)² = 0\nsinθ = √3/2\nθ = 60°",
    "exam": "CHSL - 10 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 316,
    "question": "Find the value of (9sinθ + 2cosθ)/(9sinθ − 2cosθ), if 3tanθ = 4.",
    "options": [
      "9/7",
      "7/5",
      "5/7",
      "6/5"
    ],
    "correct": 1,
    "answer": "7/5",
    "solution": "Divide by cosθ: (9tanθ + 2)/(9tanθ − 2)\ntanθ = 4/3, so 9tanθ = 12\n(12 + 2)/(12 − 2) = 14/10 = 7/5",
    "exam": "CHSL - 10 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 317,
    "question": "The value of (sinθ/(1 + cosθ) + (1 + cosθ)/sinθ) × (1/(tanθ + cotθ)) is equal to:",
    "options": [
      "1",
      "tanθ",
      "2cosθ",
      "2sinθ"
    ],
    "correct": 2,
    "answer": "2cosθ",
    "solution": "First bracket = (sin²θ + 1 + 2cosθ + cos²θ)/((1 + cosθ)sinθ) = 2(1 + cosθ)/((1 + cosθ)sinθ) = 2/sinθ\ntanθ + cotθ = 1/(sinθcosθ), so the second bracket = sinθcosθ\nProduct = 2cosθ",
    "exam": "CHSL - 11 Jul 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 318,
    "question": "What is the value of cos⁻¹(7/25) − cos⁻¹(15/17)?",
    "options": [
      "tan⁻¹(297/425)",
      "cot⁻¹(297/425)",
      "cos⁻¹(304/425)",
      "sin⁻¹(304/425)"
    ],
    "correct": 3,
    "answer": "sin⁻¹(304/425)",
    "solution": "Let cosα = 7/25 (sinα = 24/25) and cosβ = 15/17 (sinβ = 8/17).\nsin(α − β) = sinαcosβ − cosαsinβ = (24 × 15 − 7 × 8)/425 = 304/425\nSo α − β = sin⁻¹(304/425)",
    "exam": "CHSL - 11 Jul 2024 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 319,
    "question": "A vertical pole 6 m long casts a shadow 4 m long on the ground. At the same time, a tower casts a shadow 28 m long. Find the height of the tower.",
    "options": [
      "48 m",
      "42 m",
      "36 m",
      "32 m"
    ],
    "correct": 1,
    "answer": "42 m",
    "solution": "Height/shadow is the same for both at the same time.\n6/4 = h/28\nh = 42 m",
    "exam": "CHSL - 11 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 320,
    "question": "Simplify (sin60° − cos60°)/(sin60° + cos60°).",
    "options": [
      "2 − √3",
      "√3 − 2",
      "√3 − 1",
      "2 + √3"
    ],
    "correct": 0,
    "answer": "2 − √3",
    "solution": "= (√3/2 − 1/2)/(√3/2 + 1/2) = (√3 − 1)/(√3 + 1)\nMultiply by (√3 − 1): (√3 − 1)²/2 = (4 − 2√3)/2\n= 2 − √3",
    "exam": "CHSL - 11 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 321,
    "question": "If tanA + sinA = x and tanA − sinA = y, then what is the value of x² − y²?",
    "options": [
      "√(xy)",
      "2√(x/y)",
      "4√(x/y)",
      "4√(xy)"
    ],
    "correct": 3,
    "answer": "4√(xy)",
    "solution": "x² − y² = (x + y)(x − y) = 2tanA × 2sinA = 4 tanA sinA\nxy = tan²A − sin²A = sin²A(1/cos²A − 1) = sin²A tan²A\nSo √(xy) = tanA sinA\nHence x² − y² = 4√(xy)",
    "exam": "CHSL - 11 Jul 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 322,
    "question": "Find the value of cos(x + y) − sin(x − y) + tan(2z).",
    "options": [
      "cos x cos y − sin x sin y − sin x cos y − cos x sin y + 2tan z/(1 − tan²z)",
      "cos x cos y − sin x sin y − sin x cos y + cos x sin y + 2tan z/(1 − tan²z)",
      "sin x sin y + 2tan z/(1 − tan²z)",
      "cos x cos y − sin x sin y − cos x sin y + tan z/(1 − tan²z)"
    ],
    "correct": 1,
    "answer": "cos x cos y − sin x sin y − sin x cos y + cos x sin y + 2tan z/(1 − tan²z)",
    "solution": "cos(x + y) = cos x cos y − sin x sin y\nsin(x − y) = sin x cos y − cos x sin y, so −sin(x − y) = −sin x cos y + cos x sin y\ntan 2z = 2tan z/(1 − tan²z)\nAdd the three parts",
    "exam": "CHSL - 2 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 323,
    "question": "Given that sin θ = 15/17, evaluate (15 cot θ + 17 sin θ)/(8 tan θ + 16 sec θ), where 0° < θ < 90°.",
    "options": [
      "23/49",
      "26/23",
      "49/26",
      "49/23"
    ],
    "correct": 0,
    "answer": "23/49",
    "solution": "cos θ = 8/17, cot θ = 8/15, tan θ = 15/8, sec θ = 17/8\nNumerator = 15 × 8/15 + 17 × 15/17 = 8 + 15 = 23\nDenominator = 8 × 15/8 + 16 × 17/8 = 15 + 34 = 49\nValue = 23/49",
    "exam": "CHSL - 2 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 324,
    "question": "If θ is an acute angle and tanθ + cotθ = 2, then find the value of tan³θ + cot³θ + 6 tan³θ cot²θ.",
    "options": [
      "8",
      "10",
      "6",
      "12"
    ],
    "correct": 0,
    "answer": "8",
    "solution": "tanθ + 1/tanθ = 2 gives tanθ = 1, so cotθ = 1\nValue = 1 + 1 + 6 × 1 × 1 = 8",
    "exam": "CHSL - 2 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 325,
    "question": "(cotθ + tanθ)(cosecθ − sinθ)(cosθ − secθ) = ________",
    "options": [
      "1",
      "−1",
      "0",
      "2"
    ],
    "correct": 1,
    "answer": "−1",
    "solution": "cotθ + tanθ = 1/(sinθ cosθ)\ncosecθ − sinθ = cos²θ/sinθ\ncosθ − secθ = −sin²θ/cosθ\nProduct = −(cos²θ sin²θ)/(sin²θ cos²θ) = −1",
    "exam": "CHSL - 3 Jul 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 326,
    "question": "Find the value of the following expression.\nsin(30° + θ) − cos(60° − θ)",
    "options": [
      "0",
      "√3/2",
      "1",
      "2sin(30° + θ)"
    ],
    "correct": 0,
    "answer": "0",
    "solution": "(30° + θ) + (60° − θ) = 90°\nSo sin(30° + θ) = cos(60° − θ)\nDifference = 0",
    "exam": "CHSL - 3 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 327,
    "question": "Find the value of (3cos³θ − 2cosθ)/(sinθ − 3sin³θ).",
    "options": [
      "cot²θ",
      "cotθ",
      "tan²θ",
      "tanθ"
    ],
    "correct": 1,
    "answer": "cotθ",
    "solution": "Numerator = cosθ(3cos²θ − 2) = cosθ(3 − 3sin²θ − 2) = cosθ(1 − 3sin²θ)\nDenominator = sinθ(1 − 3sin²θ)\nRatio = cosθ/sinθ = cotθ",
    "exam": "CHSL - 3 Jul 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 328,
    "question": "If α + β = 45° and (tanα + 1)(tanβ + 1) = 2x, then what is the value of x?",
    "options": [
      "2",
      "−1",
      "1",
      "0"
    ],
    "correct": 2,
    "answer": "1",
    "solution": "tan(α + β) = 1 → tanα + tanβ = 1 − tanα·tanβ\n(1 + tanα)(1 + tanβ) = 1 + tanα + tanβ + tanα·tanβ = 2\n2x = 2 → x = 1",
    "exam": "CHSL - 3 Jul 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 329,
    "question": "What is the value of tan 570°?",
    "options": [
      "1/√3",
      "−1/√3",
      "−√3",
      "√3"
    ],
    "correct": 0,
    "answer": "1/√3",
    "solution": "tan has period 180°: 570° − 540° = 30°\ntan 570° = tan 30° = 1/√3",
    "exam": "CHSL - 4 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 330,
    "question": "A man sees the reflection of the top of a lamp-post in a mirror which is 6.6 m away from the foot of the lamp-post. The height of the man is 1.25 m and he is standing 2 m away from the mirror. Assuming that the mirror is placed on the ground facing the sky and the man, and that the mirror and the lamp-post are in a straight line, find the height of the lamp-post (in metres).",
    "options": [
      "3.97",
      "4.45",
      "4.13",
      "4.28"
    ],
    "correct": 2,
    "answer": "4.13",
    "solution": "Angle of incidence = angle of reflection, so the two triangles are similar\nh/6.6 = 1.25/2\nh = 4.125 ≈ 4.13 m",
    "exam": "CHSL - 4 Jul 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 331,
    "question": "What is the value of 1/sin⁴(90° − 2α) + 1/(cos²(90° − 2α) − 1)?",
    "options": [
      "sin²2α + tan²2α",
      "sec²2α tan²2α",
      "cos²2α cot²2α",
      "sec²2α + cot²2α"
    ],
    "correct": 1,
    "answer": "sec²2α tan²2α",
    "solution": "sin(90° − 2α) = cos2α and cos(90° − 2α) = sin2α\nExpression = 1/cos⁴2α + 1/(sin²2α − 1) = sec⁴2α − sec²2α\n= sec²2α(sec²2α − 1) = sec²2α tan²2α",
    "exam": "CHSL - 4 Jul 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 332,
    "question": "If θ is an acute angle and cotθ + tanθ = 2, then find the value of tan^12 θ + cot^12 θ + 2tan^5 θ cot^7 θ.",
    "options": [
      "1",
      "2",
      "4",
      "3"
    ],
    "correct": 2,
    "answer": "4",
    "solution": "tanθ + 1/tanθ = 2 gives tanθ = 1, so θ = 45°\ntanθ = cotθ = 1\nValue = 1 + 1 + 2 × 1 × 1 = 4",
    "exam": "CHSL - 4 Jul 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 333,
    "question": "If cotθ = 3/4 and θ is an acute angle, then sinθ + cosθ − tanθ will be equal to:",
    "options": [
      "1/15",
      "1/11",
      "1/13",
      "1/18"
    ],
    "correct": 0,
    "answer": "1/15",
    "solution": "cotθ = 3/4, so tanθ = 4/3, sinθ = 4/5, cosθ = 3/5\n4/5 + 3/5 − 4/3 = 21/15 − 20/15\n= 1/15",
    "exam": "CHSL - 4 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 334,
    "question": "If tan A = a tan B and sin A = b sin B, then find the value of cos²A.",
    "options": [
      "(a² + 1)/(b² + 1)",
      "(b² + 1)/(a² + 1)",
      "(b² − 1)/(a² − 1)",
      "(a² − 1)/(b² − 1)"
    ],
    "correct": 2,
    "answer": "(b² − 1)/(a² − 1)",
    "solution": "sin B = sinA/b, cot B = a cosA/sinA\ncosec²B − cot²B = 1: b²/sin²A − a²cos²A/sin²A = 1\nb² − a²cos²A = 1 − cos²A\ncos²A = (b² − 1)/(a² − 1)",
    "exam": "CHSL - 5 Jul 2024 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 335,
    "question": "If sin(X − Y) = sinX cosY − cosX sinY, then find the value of sin(A − B)/(cosA cosB) + sin(B − C)/(cosB cosC).",
    "options": [
      "cos(A + C)/(sinA sinC)",
      "cos(A + C)/(cosA cosC)",
      "sin(C − A)/(cosA cosC)",
      "sin(A − C)/(cosA cosC)"
    ],
    "correct": 3,
    "answer": "sin(A − C)/(cosA cosC)",
    "solution": "sin(A − B)/(cosA cosB) = tanA − tanB\nsin(B − C)/(cosB cosC) = tanB − tanC\nSum = tanA − tanC = sin(A − C)/(cosA cosC)",
    "exam": "CHSL - 5 Jul 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 336,
    "question": "If θ is an acute angle and cosθ = 24/25, then the value of cot(90° − θ) is equal to:",
    "options": [
      "5/24",
      "6/25",
      "7/24",
      "7/25"
    ],
    "correct": 2,
    "answer": "7/24",
    "solution": "sinθ = √(1 − 576/625) = 7/25\ncot(90° − θ) = tanθ = (7/25)/(24/25) = 7/24",
    "exam": "CHSL - 5 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 337,
    "question": "[(cosec 31° − sec 59°)/(sin 18° ÷ cos 72°) × (tan 26°/cot 64°)] + [(tan 30° + tan 15°)/(1 − tan 30° tan 15°)] = ______.",
    "options": [
      "0",
      "1",
      "2",
      "-1"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "cosec 31° = sec 59°, so the first bracket is 0.\nSecond bracket = tan(30° + 15°) = tan 45° = 1\nValue = 0 + 1 = 1",
    "exam": "CHSL - 5 Jul 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 338,
    "question": "If cot A = 5/12, find the value of √(sec A − cosec A)/√(sec A + cosec A) − √(17/7).",
    "options": [
      "24/√119",
      "0",
      "−10/√119",
      "10/√119"
    ],
    "correct": 2,
    "answer": "−10/√119",
    "solution": "tan A = 12/5 → sec A = 13/5, cosec A = 13/12\n(sec A − cosec A)/(sec A + cosec A) = (1/5 − 1/12)/(1/5 + 1/12) = 7/17\nValue = √(7/17) − √(17/7) = (7 − 17)/√119 = −10/√119",
    "exam": "CHSL - 8 Jul 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 339,
    "question": "If tan(t) = 3/7, where t is an acute angle, find the value of cosec(t).",
    "options": [
      "√58/7",
      "√53/7",
      "√53/3",
      "√58/3"
    ],
    "correct": 3,
    "answer": "√58/3",
    "solution": "Opposite = 3, adjacent = 7\nHypotenuse = √(9 + 49) = √58\ncosec t = √58/3",
    "exam": "CHSL - 8 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 340,
    "question": "If sin θ = 11/12, what is the value of (tan θ + sec θ)?",
    "options": [
      "12/√23",
      "23",
      "√23",
      "11/√23"
    ],
    "correct": 2,
    "answer": "√23",
    "solution": "cos θ = √(144 − 121)/12 = √23/12\ntan θ + sec θ = (11 + 12)/√23 = 23/√23\n= √23",
    "exam": "CHSL - 8 Jul 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 341,
    "question": "If cos⁴θ − sin⁴θ = 4/5, find the value of sin 4θ.",
    "options": [
      "16/25",
      "18/25",
      "21/25",
      "24/25"
    ],
    "correct": 3,
    "answer": "24/25",
    "solution": "cos⁴θ − sin⁴θ = (cos²θ − sin²θ)(1) = cos 2θ = 4/5\nsin 2θ = 3/5 (2θ acute)\nsin 4θ = 2 sin 2θ cos 2θ = 2 × 3/5 × 4/5 = 24/25",
    "exam": "CHSL - 8 Jul 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 342,
    "question": "If cot α = P/Q, then find the value of (P cos α − Q sin α)/(P cos α + Q sin α) − (P² − Q²)/(P² + Q²) + 3.",
    "options": [
      "P²/(P² + Q²)",
      "0",
      "P/Q",
      "3"
    ],
    "correct": 3,
    "answer": "3",
    "solution": "Divide numerator and denominator by sin α: (P cot α − Q)/(P cot α + Q)\n= (P²/Q − Q)/(P²/Q + Q) = (P² − Q²)/(P² + Q²)\nSo the first two terms cancel; value = 3",
    "exam": "CHSL - 9 Jul 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 343,
    "question": "If tan θ = 7/4, find the value of (4 sin θ − 3 cos θ)/(4 sin θ + 3 cos θ).",
    "options": [
      "4/5",
      "3/5",
      "1/3",
      "2/5"
    ],
    "correct": 3,
    "answer": "2/5",
    "solution": "Divide by cos θ: (4 tan θ − 3)/(4 tan θ + 3)\n= (7 − 3)/(7 + 3)\n= 2/5",
    "exam": "CHSL - 9 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 344,
    "question": "If sin θ = 7/25, then the values of cos θ and tan θ respectively are ______ (where θ is in the first quadrant).",
    "options": [
      "24/25 and 24/7",
      "25/7 and 7/24",
      "25/24 and 24/7",
      "24/25 and 7/24"
    ],
    "correct": 3,
    "answer": "24/25 and 7/24",
    "solution": "cos θ = √(1 − 49/625) = 24/25\ntan θ = sin θ ÷ cos θ = 7/24",
    "exam": "CHSL - 9 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 345,
    "question": "What is the maximum value of 7 cos A + 24 sin A + 32?",
    "options": [
      "57",
      "39",
      "25",
      "32"
    ],
    "correct": 0,
    "answer": "57",
    "solution": "Maximum of a cos A + b sin A = √(a² + b²)\n√(49 + 576) = 25\nMaximum = 25 + 32 = 57",
    "exam": "CHSL - 9 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 346,
    "question": "Find the value of 3(sec²A − 1)(cosec A − 1)(cosec A + 1) + 4(cosec²A − cot²A).",
    "options": [
      "7",
      "3",
      "12",
      "10"
    ],
    "correct": 0,
    "answer": "7",
    "solution": "sec²A − 1 = tan²A; (cosec A − 1)(cosec A + 1) = cot²A\n3 tan²A × cot²A = 3\ncosec²A − cot²A = 1, so 4 × 1 = 4\nTotal = 7",
    "exam": "CHSL Tier II - 18 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 347,
    "question": "Find the value of (sin⁶A + cos⁶A + 3sin²A cos²A) − (sin⁴A − cos⁴A + 1)cosec²A.",
    "options": [
      "3",
      "−3",
      "0",
      "−1"
    ],
    "correct": 3,
    "answer": "−1",
    "solution": "sin⁶A + cos⁶A + 3sin²A cos²A = (sin²A + cos²A)³ = 1\nsin⁴A − cos⁴A = sin²A − cos²A, so the bracket = 2sin²A\n2sin²A × cosec²A = 2\nValue = 1 − 2 = −1",
    "exam": "CHSL Tier II - 18 Nov 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 348,
    "question": "If sin(x + y) = 1 and cos(x − y) = √3/2, find the value of y.",
    "options": [
      "90°",
      "30°",
      "20°",
      "60°"
    ],
    "correct": 1,
    "answer": "30°",
    "solution": "sin(x + y) = 1 gives x + y = 90°\ncos(x − y) = √3/2 gives x − y = 30°\nSubtracting: 2y = 60°, so y = 30°",
    "exam": "CPO - 28 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 349,
    "question": "The value of [(2cos³θ − cosθ)/(sinθ − 2sin³θ)]² + 1, θ ≠ 45°, is:",
    "options": [
      "sec²θ",
      "cot²θ",
      "cosec²θ",
      "sin²θ"
    ],
    "correct": 2,
    "answer": "cosec²θ",
    "solution": "Numerator = cosθ(2cos²θ − 1) = cosθ cos2θ\nDenominator = sinθ(1 − 2sin²θ) = sinθ cos2θ\nRatio = cotθ, so the value = cot²θ + 1 = cosec²θ",
    "exam": "CPO - 28 Jun 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 350,
    "question": "Simplify (sin³A + cos³A)/(sinA + cosA).",
    "options": [
      "1 − cosA cotA",
      "1 − sinA tanA",
      "1 − sinA cosA",
      "1 − tanA secA"
    ],
    "correct": 2,
    "answer": "1 − sinA cosA",
    "solution": "a³ + b³ = (a + b)(a² − ab + b²)\nSo the value = sin²A − sinA cosA + cos²A\n= 1 − sinA cosA",
    "exam": "CPO - 28 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 351,
    "question": "If A, B and C are the interior angles of ΔABC, then what is the value of {tan(A/2) + cosec((B + C)/2)}{tan(A/2) − cosec((B + C)/2)}?",
    "options": [
      "−1",
      "2",
      "−2",
      "1"
    ],
    "correct": 0,
    "answer": "−1",
    "solution": "(B + C)/2 = 90° − A/2, so cosec((B + C)/2) = sec(A/2)\nProduct = tan²(A/2) − sec²(A/2) = −1",
    "exam": "CPO - 28 Jun 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 352,
    "question": "Solve the following:\n(tanθ + secθ + 1)(cotθ − cosecθ + 1) = ?",
    "options": [
      "0",
      "2",
      "−1",
      "1"
    ],
    "correct": 1,
    "answer": "2",
    "solution": "Write in sin and cos: [(sinθ + 1 + cosθ)/cosθ] × [(cosθ − 1 + sinθ)/sinθ]\nNumerator = (sinθ + cosθ)² − 1 = 2 sinθ cosθ\nValue = 2 sinθ cosθ/(sinθ cosθ) = 2",
    "exam": "CPO - 29 Jun 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 353,
    "question": "The value of (cosecθ − sinθ)(secθ − cosθ)(tanθ + cotθ) is:",
    "options": [
      "1",
      "secθ cosecθ",
      "3",
      "−3"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "cosecθ − sinθ = cos²θ/sinθ; secθ − cosθ = sin²θ/cosθ\nTheir product = sinθ cosθ\ntanθ + cotθ = 1/(sinθ cosθ)\nValue = 1",
    "exam": "CPO - 29 Jun 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 354,
    "question": "tan⁴A + tan²A is equal to:",
    "options": [
      "sec⁴A − sec²A",
      "sec²A − sec⁴A",
      "sec⁴A + sec²A",
      "−(sec²A + sec⁴A)"
    ],
    "correct": 0,
    "answer": "sec⁴A − sec²A",
    "solution": "tan⁴A + tan²A = tan²A(tan²A + 1) = (sec²A − 1)sec²A\n= sec⁴A − sec²A",
    "exam": "CPO - 29 Jun 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 355,
    "question": "If sin⁴θ + cos⁴θ = 2sin²θ cos²θ, 0° < θ < 90°, then find the value of cotθ.",
    "options": [
      "1/√2",
      "1/3",
      "1",
      "1/2"
    ],
    "correct": 2,
    "answer": "1",
    "solution": "sin⁴θ − 2sin²θ cos²θ + cos⁴θ = 0\n(sin²θ − cos²θ)² = 0, so sinθ = cosθ\nθ = 45°, cotθ = 1",
    "exam": "CPO - 29 Jun 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 356,
    "question": "If sin(x + y) = cos{3(x + y)}, then the value of cot{2(x + y)} is _______.",
    "options": [
      "2",
      "1",
      "−1",
      "−2"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "sin A = cos 3A means A + 3A = 90°, where A = x + y\nA = 22.5°, so 2A = 45°\ncot 45° = 1",
    "exam": "CPO - 29 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 357,
    "question": "The value of (2cos15° sin15°)/(cos²15° − sin²15°) is:",
    "options": [
      "1/√3",
      "√3",
      "(√5 − 1)/(√5 + 1)",
      "∞"
    ],
    "correct": 0,
    "answer": "1/√3",
    "solution": "Numerator = sin30°, denominator = cos30°\nValue = tan30° = 1/√3",
    "exam": "CPO - 29 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 358,
    "question": "Simplify (tan71° + tan19°)/(1 − tan71° tan19°).",
    "options": [
      "0",
      "√3",
      "Not defined",
      "1"
    ],
    "correct": 2,
    "answer": "Not defined",
    "solution": "The expression is tan(71° + 19°) = tan90°\ntan90° is not defined",
    "exam": "CPO - 29 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 359,
    "question": "Find the value of the following expression.\n(1 + tanθ + secθ) × (1 + cotθ − cosecθ)",
    "options": [
      "cosθ sinθ",
      "1",
      "2",
      "tanθ"
    ],
    "correct": 2,
    "answer": "2",
    "solution": "= [(cosθ + sinθ + 1)/cosθ] × [(sinθ + cosθ − 1)/sinθ]\nNumerator = (sinθ + cosθ)² − 1 = 2 sinθ cosθ\nValue = 2",
    "exam": "CPO - 29 Jun 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 360,
    "question": "What is the value of [(sin x + sin y)(sin y − sin x)] / [(cos x + cos y)(cos y − cos x)]?",
    "options": [
      "−1",
      "0",
      "2",
      "1"
    ],
    "correct": 0,
    "answer": "−1",
    "solution": "Numerator = sin²y − sin²x = (1 − cos²y) − (1 − cos²x) = cos²x − cos²y\nDenominator = cos²y − cos²x\nRatio = −1",
    "exam": "CPO - 29 Jun 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 361,
    "question": "The value of 17/sec²θ + 10 sin²θ + 7/(1 + cot²θ) is:",
    "options": [
      "34",
      "19",
      "17",
      "20"
    ],
    "correct": 2,
    "answer": "17",
    "solution": "1/sec²θ = cos²θ and 1/(1 + cot²θ) = sin²θ\n17cos²θ + 10sin²θ + 7sin²θ = 17(cos²θ + sin²θ) = 17",
    "exam": "CPO - 29 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 362,
    "question": "The value of sin²15° + sin²25° + sin²35° + sin²45° + sin²55° + sin²65° + sin²75° is:",
    "options": [
      "7",
      "7/2",
      "4",
      "7/3"
    ],
    "correct": 1,
    "answer": "7/2",
    "solution": "sin²θ + sin²(90° − θ) = 1\nPairs (15, 75), (25, 65), (35, 55) give 3\nsin²45° = 1/2\nTotal = 7/2",
    "exam": "CPO - 29 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 363,
    "question": "If cos A = 4/5, then find the value of (8 + sin A)(3 − tan A).",
    "options": [
      "373/20",
      "387/20",
      "381/20",
      "367/20"
    ],
    "correct": 1,
    "answer": "387/20",
    "solution": "sin A = 3/5, tan A = 3/4\n(8 + 3/5)(3 − 3/4) = (43/5)(9/4)\n= 387/20",
    "exam": "CPO - 29 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 364,
    "question": "In △XYZ, right angled at Y, if sin X = 1/2, find the value of cos X cos Z + sin X sin Z.",
    "options": [
      "√3/2",
      "√3/4",
      "2/√3",
      "√3"
    ],
    "correct": 0,
    "answer": "√3/2",
    "solution": "sin X = 1/2 → X = 30°, so Z = 90° − 30° = 60°\ncos X cos Z + sin X sin Z = cos(X − Z) = cos(−30°)\n= √3/2",
    "exam": "CGL - 21 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 365,
    "question": "If cos α / sin β = 10 and cos α / cos β = 11, then the value of cos²β is:",
    "options": [
      "121/132",
      "100/221",
      "88/108",
      "221/121"
    ],
    "correct": 1,
    "answer": "100/221",
    "solution": "cos α = 10 sin β = 11 cos β\nSo tan β = 11/10\nsec²β = 1 + 121/100 = 221/100\ncos²β = 100/221",
    "exam": "CGL - 21 Jul 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 366,
    "question": "Simplify the following expression.\n(sinθ − 2sin³θ) / (2cos³θ − cosθ)",
    "options": [
      "tanθ",
      "sinθ",
      "secθ",
      "cosθ"
    ],
    "correct": 0,
    "answer": "tanθ",
    "solution": "Numerator = sinθ(1 − 2sin²θ) = sinθ cos2θ\nDenominator = cosθ(2cos²θ − 1) = cosθ cos2θ\nRatio = sinθ/cosθ = tanθ",
    "exam": "CGL - 21 Jul 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 367,
    "question": "If 8 cot A = 7, find sin A.",
    "options": [
      "7/15",
      "8/√113",
      "7/8",
      "8/7"
    ],
    "correct": 1,
    "answer": "8/√113",
    "solution": "cot A = 7/8, so adjacent = 7, opposite = 8\nHypotenuse = √(49 + 64) = √113\nsin A = 8/√113",
    "exam": "CGL - 21 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 368,
    "question": "Simplify (1 + sin t)/(4 − 4 sin t) − (1 − sin t)/(4 + 4 sin t)",
    "options": [
      "4 tan t · sin t",
      "tan t · sec t",
      "tan t − sin t",
      "tan t + sin t"
    ],
    "correct": 1,
    "answer": "tan t · sec t",
    "solution": "= [(1 + sin t)² − (1 − sin t)²] / [4(1 − sin²t)]\n= 4 sin t / (4 cos²t)\n= (sin t/cos t) × (1/cos t) = tan t · sec t",
    "exam": "CGL - 21 Jul 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 369,
    "question": "PQR is a triangle right angled at Q and PQ : QR = 3 : 4. What is the value of sin P + sin Q + sin R?",
    "options": [
      "4/5",
      "3/5",
      "12/5",
      "2/5"
    ],
    "correct": 2,
    "answer": "12/5",
    "solution": "Take PQ = 3, QR = 4, so PR = 5\nsin P = QR/PR = 4/5, sin Q = sin 90° = 1, sin R = PQ/PR = 3/5\nSum = 4/5 + 1 + 3/5 = 12/5",
    "exam": "CGL - 21 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 370,
    "question": "If 2 cot θ = 3, then find the value of (√13 sin θ − 3 tan θ)/(3 tan θ + √13 cos θ)",
    "options": [
      "1/√13",
      "2/√13",
      "0",
      "2/3"
    ],
    "correct": 2,
    "answer": "0",
    "solution": "cot θ = 3/2 → tan θ = 2/3, sin θ = 2/√13, cos θ = 3/√13\n√13 sin θ = 2 and 3 tan θ = 2\nNumerator = 2 − 2 = 0, so the value is 0",
    "exam": "CGL - 24 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 371,
    "question": "Find the value of the given expression.\n2 + cos 49° cos 41° − sin 49° sin 41°",
    "options": [
      "2",
      "−1",
      "0",
      "1"
    ],
    "correct": 0,
    "answer": "2",
    "solution": "cos A cos B − sin A sin B = cos(A + B)\ncos(49° + 41°) = cos 90° = 0\nValue = 2 + 0 = 2",
    "exam": "CGL - 24 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 372,
    "question": "Using the identity tan 2α = 2 tan α/(1 − tan²α), find the value of tan 15°, correct to three decimal places. [Use √3 = 1.732]",
    "options": [
      "0.268",
      "0.27",
      "0.267",
      "0.269"
    ],
    "correct": 0,
    "answer": "0.268",
    "solution": "Let t = tan 15°; tan 30° = 1/√3 = 2t/(1 − t²)\nt² + 2√3 t − 1 = 0 → t = −√3 + 2 (positive root)\nt = 2 − 1.732 = 0.268",
    "exam": "CGL - 24 Jul 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 373,
    "question": "If cosec θ + cot θ = m, find the value of (m² − 1)/(m² + 1).",
    "options": [
      "1",
      "0",
      "cos θ",
      "−sin θ"
    ],
    "correct": 2,
    "answer": "cos θ",
    "solution": "m = (1 + cos θ)/sin θ, so m² = (1 + cos θ)²/(1 − cos²θ) = (1 + cos θ)/(1 − cos θ)\n(m² − 1)/(m² + 1) = [(1 + cos θ) − (1 − cos θ)]/[(1 + cos θ) + (1 − cos θ)]\n= 2cos θ/2 = cos θ",
    "exam": "CGL - 24 Jul 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 374,
    "question": "If tan x = −12/5, where x lies in the second quadrant, what is the value of sin x − cot x?",
    "options": [
      "209/156",
      "169/156",
      "156/209",
      "144/169"
    ],
    "correct": 0,
    "answer": "209/156",
    "solution": "In the second quadrant sin is positive: sin x = 12/13\ncot x = −5/12\nsin x − cot x = 12/13 + 5/12 = (144 + 65)/156 = 209/156",
    "exam": "CGL - 24 Jul 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 375,
    "question": "The value of tan5° tan25° tan45° tan65° tan85° is equal to _________.",
    "options": [
      "4",
      "3",
      "1",
      "2"
    ],
    "correct": 2,
    "answer": "1",
    "solution": "tan θ × tan(90° − θ) = 1\ntan5° tan85° = 1 and tan25° tan65° = 1\ntan45° = 1, so the product = 1",
    "exam": "CGL - 24 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 376,
    "question": "Which of the following options gives an expression equivalent to sin(A + B)?",
    "options": [
      "cosA cosB − sinA sinB",
      "sinA cosB + cosA sinB",
      "cosA cosB + sinA sinB",
      "sinA cosB − cosA sinB"
    ],
    "correct": 1,
    "answer": "sinA cosB + cosA sinB",
    "solution": "Standard identity: sin(A + B) = sinA cosB + cosA sinB",
    "exam": "CGL - 24 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 377,
    "question": "If tan x = 7/5, then the value of (9 sin x − (42/5) cos x)/(15 sin x + 21 cos x) is:",
    "options": [
      "0",
      "1",
      "0.1",
      "0.5"
    ],
    "correct": 2,
    "answer": "0.1",
    "solution": "Divide numerator and denominator by cos x\n= (9 × 7/5 − 42/5)/(15 × 7/5 + 21)\n= (21/5)/42 = 1/10 = 0.1",
    "exam": "CGL - 24 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 378,
    "question": "If sinθ + cosecθ = √5, then the value of sin³θ + cosec³θ = ________.",
    "options": [
      "0",
      "3√5",
      "1/√5",
      "2√5"
    ],
    "correct": 3,
    "answer": "2√5",
    "solution": "sinθ × cosecθ = 1\na³ + b³ = (a + b)³ − 3ab(a + b)\n= 5√5 − 3√5 = 2√5",
    "exam": "CGL - 24 Jul 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 379,
    "question": "If cosec θ + cot θ = 3/2, then what is the value of cosec θ?",
    "options": [
      "13/12",
      "3/2",
      "11/12",
      "9/13"
    ],
    "correct": 0,
    "answer": "13/12",
    "solution": "cosec²θ − cot²θ = 1, so cosec θ − cot θ = 2/3\nAdding: 2 cosec θ = 3/2 + 2/3 = 13/6\ncosec θ = 13/12",
    "exam": "CGL - 24 Jul 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 380,
    "question": "If a cot θ = b, then what will be the value of (b cos θ − a sin θ)/(b cos θ + a sin θ)?",
    "options": [
      "(b² + a²)/(b² − a²)",
      "b² + a²",
      "(b² − a²)/(b² + a²)",
      "0"
    ],
    "correct": 2,
    "answer": "(b² − a²)/(b² + a²)",
    "solution": "Divide numerator and denominator by sin θ: (b cot θ − a)/(b cot θ + a)\ncot θ = b/a, so b cot θ = b²/a\nValue = (b²/a − a)/(b²/a + a) = (b² − a²)/(b² + a²)",
    "exam": "CGL - 24 Jul 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 381,
    "question": "Simplify the given expression.\n(1 + sin⁴θ + cos⁴θ)/(cos²θ + sin⁴θ)",
    "options": [
      "3",
      "1",
      "2",
      "4"
    ],
    "correct": 2,
    "answer": "2",
    "solution": "sin⁴θ + cos⁴θ = 1 − 2sin²θcos²θ, so numerator = 2 − 2sin²θcos²θ\ncos²θ + sin⁴θ = cos²θ + sin²θ(1 − cos²θ) = 1 − sin²θcos²θ\nRatio = 2(1 − sin²θcos²θ)/(1 − sin²θcos²θ) = 2",
    "exam": "CGL - 24 Jul 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 382,
    "question": "Using cosec(α + β) = (sec α × sec β × cosec α × cosec β)/(sec α × cosec β + cosec α × sec β), find the value of cosec 75°.",
    "options": [
      "(√6 + √2)/4",
      "(√6 − √2)/4",
      "√6 − √2",
      "√6 + √2"
    ],
    "correct": 2,
    "answer": "√6 − √2",
    "solution": "sin 75° = sin(45° + 30°) = (√6 + √2)/4\ncosec 75° = 4/(√6 + √2)\nRationalise: 4(√6 − √2)/(6 − 2) = √6 − √2",
    "exam": "CGL - 25 Jul 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 383,
    "question": "If tan α = 6, then sec α equals to:",
    "options": [
      "√7",
      "√5",
      "√37",
      "√35"
    ],
    "correct": 2,
    "answer": "√37",
    "solution": "sec²α = 1 + tan²α = 1 + 36 = 37\nsec α = √37",
    "exam": "CGL - 25 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 384,
    "question": "If cot A = 1, sin B = 1/√2, then find the value of sin(A + B) − cot(A + B).",
    "options": [
      "1 − √2",
      "1/2",
      "0",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "cot A = 1 → A = 45°; sin B = 1/√2 → B = 45°\nA + B = 90°\nsin 90° − cot 90° = 1 − 0 = 1",
    "exam": "CGL - 25 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 385,
    "question": "Find the value of tan (−1125°).",
    "options": [
      "1",
      "1/2",
      "−1",
      "0"
    ],
    "correct": 2,
    "answer": "−1",
    "solution": "tan(−θ) = −tan θ\n1125° = 3 × 360° + 45°, so tan 1125° = tan 45° = 1\ntan(−1125°) = −1",
    "exam": "CGL - 25 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 386,
    "question": "sec θ √(1 − sin²θ) = ?",
    "options": [
      "−1",
      "1",
      "∞",
      "0"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "√(1 − sin²θ) = cos θ\nsec θ × cos θ = 1",
    "exam": "CGL - 25 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 387,
    "question": "The value of which of the following is different from the other options?",
    "options": [
      "sin 90°",
      "sec 60°",
      "cos 0°",
      "tan 45°"
    ],
    "correct": 1,
    "answer": "sec 60°",
    "solution": "sin 90° = cos 0° = tan 45° = 1\nsec 60° = 2, so it is the odd one",
    "exam": "CGL - 25 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 388,
    "question": "The value of √[(1 + cos θ)/(1 − cos θ)] is:",
    "options": [
      "sec θ + tan θ",
      "cosec θ − cot θ",
      "cosec θ + cot θ",
      "sec θ − tan θ"
    ],
    "correct": 2,
    "answer": "cosec θ + cot θ",
    "solution": "Multiply inside by (1 + cos θ)/(1 + cos θ): (1 + cos θ)²/sin²θ\nSquare root = (1 + cos θ)/sin θ\n= cosec θ + cot θ",
    "exam": "CGL - 25 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 389,
    "question": "What is the value of 5√3 cos 60° tan 30° − 3 cos 0° + 3 cos² 45° + 2 sin² 60°?",
    "options": [
      "2√3",
      "2.5",
      "3.5",
      "3√2"
    ],
    "correct": 1,
    "answer": "2.5",
    "solution": "5√3 × 1/2 × 1/√3 = 2.5\n−3 × 1 = −3; 3 × 1/2 = 1.5; 2 × 3/4 = 1.5\nTotal = 2.5 − 3 + 1.5 + 1.5 = 2.5",
    "exam": "CGL - 25 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 390,
    "question": "If cos²θ = 3/4, where θ is an acute angle, then the value of sin(θ + 30°) is:",
    "options": [
      "1",
      "1/√2",
      "1/2",
      "√3/2"
    ],
    "correct": 3,
    "answer": "√3/2",
    "solution": "cos θ = √3/2 → θ = 30°\nsin(30° + 30°) = sin 60° = √3/2",
    "exam": "CGL - 25 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 391,
    "question": "If r = 15(sin θ + cos θ) and s = 16(sin θ − cos θ), then the value of r²/15² + s²/16² is ______.",
    "options": [
      "8",
      "6",
      "4",
      "2"
    ],
    "correct": 3,
    "answer": "2",
    "solution": "r²/15² + s²/16² = (sin θ + cos θ)² + (sin θ − cos θ)²\n= 2(sin²θ + cos²θ) = 2",
    "exam": "CGL - 25 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 392,
    "question": "If cos(40° + x) = sin 30°, then the value of x is:",
    "options": [
      "22°",
      "20°",
      "19°",
      "23°"
    ],
    "correct": 1,
    "answer": "20°",
    "solution": "sin 30° = 1/2 = cos 60°\n40° + x = 60° → x = 20°",
    "exam": "CGL - 25 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 393,
    "question": "Find (1/sin θ) − sin θ.",
    "options": [
      "cos θ cot θ",
      "cos θ sec θ",
      "cos θ cosec θ",
      "cos θ tan θ"
    ],
    "correct": 0,
    "answer": "cos θ cot θ",
    "solution": "(1 − sin²θ)/sin θ = cos²θ/sin θ\n= cos θ × (cos θ/sin θ) = cos θ cot θ",
    "exam": "CGL - 25 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 394,
    "question": "If cos A + cos²A = 1, then the value of sin⁴A + sin⁶A is:",
    "options": [
      "2",
      "cos A",
      "1",
      "sin A"
    ],
    "correct": 1,
    "answer": "cos A",
    "solution": "cos A = 1 − cos²A = sin²A.\nsin⁴A + sin⁶A = cos²A + cos³A = cos A(cos A + cos²A) = cos A × 1 = cos A.",
    "exam": "CGL - 26 Jul 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 395,
    "question": "The value of cosec 30° − cos 60° is:",
    "options": [
      "1",
      "1/2",
      "3/2",
      "(2√2 − 1)/√2"
    ],
    "correct": 2,
    "answer": "3/2",
    "solution": "cosec 30° = 2, cos 60° = 1/2.\n2 − 1/2 = 3/2.",
    "exam": "CGL - 26 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 396,
    "question": "ΔABC is a right triangle. If ∠B = 90° and tan A = 1/√3, then the value of sin A cos C + cos A sin C is:",
    "options": [
      "1",
      "2",
      "2/3",
      "1/3"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "sin A cos C + cos A sin C = sin(A + C).\nA + C = 180° − 90° = 90°.\nsin 90° = 1.",
    "exam": "CGL - 26 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 397,
    "question": "If (21 cos A + 3 sin A)/(3 cos A + 4 sin A) = 2, then find the value of cot A.",
    "options": [
      "9/11",
      "11/9",
      "1/3",
      "11/10"
    ],
    "correct": 2,
    "answer": "1/3",
    "solution": "21 cos A + 3 sin A = 6 cos A + 8 sin A.\n15 cos A = 5 sin A, so tan A = 3.\ncot A = 1/3.",
    "exam": "CGL - 26 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 398,
    "question": "In a right triangle for an acute angle x, if sin x = 3/7, then find the value of cos x.",
    "options": [
      "2/7",
      "3/4",
      "1/√3",
      "2√10/7"
    ],
    "correct": 3,
    "answer": "2√10/7",
    "solution": "cos x = √(1 − 9/49) = √40/7.\n= 2√10/7.",
    "exam": "CGL - 26 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 399,
    "question": "If cos x + sec x = 7/(2√3), then the value of cos²x + sec²x will be ______.",
    "options": [
      "15/12",
      "10/12",
      "25/10",
      "25/12"
    ],
    "correct": 3,
    "answer": "25/12",
    "solution": "Square both sides: cos²x + sec²x + 2 = 49/12.\ncos²x + sec²x = 49/12 − 2 = 25/12.",
    "exam": "CGL - 26 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 400,
    "question": "Find the value of (cos²15° − sin²15°)/(cos²145° + sin²145°).",
    "options": [
      "1/√3",
      "1/(1 − √3)",
      "√3/2",
      "2/√3"
    ],
    "correct": 2,
    "answer": "√3/2",
    "solution": "Numerator = cos 30° = √3/2.\nDenominator = 1.\nValue = √3/2.",
    "exam": "CGL - 26 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 401,
    "question": "If tan A = 3/8, then the value of (3 sin A + 2 cos A)/(3 sin A − 2 cos A) is:",
    "options": [
      "−13/25",
      "−25/7",
      "25/8",
      "13/21"
    ],
    "correct": 1,
    "answer": "−25/7",
    "solution": "Divide by cos A: (3 tan A + 2)/(3 tan A − 2).\n= (9/8 + 2)/(9/8 − 2) = (25/8)/(−7/8) = −25/7.",
    "exam": "CGL - 26 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 402,
    "question": "tan 4384° + cot 6814° = ?",
    "options": [
      "−1",
      "2",
      "0",
      "1"
    ],
    "correct": 2,
    "answer": "0",
    "solution": "4384° = 12 × 360° + 64°, so tan 4384° = tan 64°.\n6814° = 19 × 360° − 26°, so cot 6814° = −cot 26° = −tan 64°.\nSum = 0.",
    "exam": "CGL - 26 Jul 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 403,
    "question": "If A = 22.5°, what is the value of (10√2 sin 2A − 7√2 cos 2A + 9 tan 2A)?",
    "options": [
      "12",
      "15",
      "10",
      "6"
    ],
    "correct": 0,
    "answer": "12",
    "solution": "2A = 45°: sin 45° = cos 45° = 1/√2, tan 45° = 1.\n10√2 × 1/√2 − 7√2 × 1/√2 + 9 = 10 − 7 + 9 = 12.",
    "exam": "CGL - 26 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 404,
    "question": "What is tan(θ/2)?",
    "options": [
      "cos θ/(1 − sin θ)",
      "sin θ/(1 − cos θ)",
      "cos θ/(1 − cos θ)",
      "sin θ/(1 + cos θ)"
    ],
    "correct": 3,
    "answer": "sin θ/(1 + cos θ)",
    "solution": "sin θ = 2 sin(θ/2) cos(θ/2) and 1 + cos θ = 2 cos²(θ/2).\nsin θ/(1 + cos θ) = sin(θ/2)/cos(θ/2) = tan(θ/2).",
    "exam": "CGL - 26 Jul 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 405,
    "question": "sin 600° cos 750° + sin 150° cos 240° = ?",
    "options": [
      "2/3",
      "1",
      "1/2",
      "−1"
    ],
    "correct": 3,
    "answer": "−1",
    "solution": "sin 600° = sin 240° = −√3/2; cos 750° = cos 30° = √3/2.\nsin 150° = 1/2; cos 240° = −1/2.\n−3/4 − 1/4 = −1.",
    "exam": "CGL - 26 Jul 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 406,
    "question": "If A + B = 90° and sin A = 3/5, then the value of tan B is ________.",
    "options": [
      "4/3",
      "5/4",
      "3/4",
      "5/3"
    ],
    "correct": 0,
    "answer": "4/3",
    "solution": "cos A = 4/5, so tan A = 3/4.\ntan B = tan(90° − A) = cot A = 4/3.",
    "exam": "CGL - 27 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 407,
    "question": "Given θ1 + θ2 = π/2 and sin θ1 = 1/2, find the value of θ2.",
    "options": [
      "π/4",
      "π/2",
      "π/3",
      "π"
    ],
    "correct": 2,
    "answer": "π/3",
    "solution": "sin θ1 = 1/2, so θ1 = π/6.\nθ2 = π/2 − π/6 = π/3.",
    "exam": "CGL - 27 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 408,
    "question": "What is the value of given expression if 3 cot A = 7/3?\n(3 cos A + 2 sin A)/(3 cos A − 2 sin A)",
    "options": [
      "2/3",
      "1/3",
      "13",
      "1"
    ],
    "correct": 2,
    "answer": "13",
    "solution": "Divide by sin A: (3 cot A + 2)/(3 cot A − 2).\n= (7/3 + 2)/(7/3 − 2) = (13/3)/(1/3) = 13.",
    "exam": "CGL - 27 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 409,
    "question": "If 3x = sec A and 3/x = tan A, then 9(x² − 1/x²) is ______.",
    "options": [
      "3",
      "9",
      "1",
      "1/9"
    ],
    "correct": 2,
    "answer": "1",
    "solution": "sec²A − tan²A = 1\n9x² − 9/x² = 1\nSo 9(x² − 1/x²) = 1",
    "exam": "CGL - 27 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 410,
    "question": "If secA + tanA = 5, then sinA is equal to:",
    "options": [
      "5/13",
      "5/12",
      "13/12",
      "12/13"
    ],
    "correct": 3,
    "answer": "12/13",
    "solution": "sec²A − tan²A = 1, so secA − tanA = 1/5\nAdding: 2secA = 26/5 → secA = 13/5; then tanA = 12/5\nsinA = tanA ÷ secA = 12/13",
    "exam": "CGL - 27 Jul 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 411,
    "question": "If tan⁴θ + tan²θ = 1, what is the value of 11(cos⁴θ + cos²θ)?",
    "options": [
      "−11",
      "8",
      "0",
      "11"
    ],
    "correct": 3,
    "answer": "11",
    "solution": "tan²θ(tan²θ + 1) = 1 → tan²θ sec²θ = 1 → sin²θ = cos⁴θ\ncos⁴θ + cos²θ = sin²θ + cos²θ = 1\nValue = 11 × 1 = 11",
    "exam": "CGL - 27 Jul 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 412,
    "question": "Evaluate the following:\n√(2 + √(2 + √(2 + 2cos8θ)))",
    "options": [
      "2cosθ",
      "2cos2θ",
      "sin2θ",
      "cos2θ"
    ],
    "correct": 0,
    "answer": "2cosθ",
    "solution": "2 + 2cos2x = 4cos²x, so √(2 + 2cos2x) = 2cosx\n√(2 + 2cos8θ) = 2cos4θ\n√(2 + 2cos4θ) = 2cos2θ\n√(2 + 2cos2θ) = 2cosθ",
    "exam": "CGL - 27 Jul 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 413,
    "question": "If 7 cot P = 24, then find sin P.",
    "options": [
      "625/7",
      "24/25",
      "49/625",
      "7/25"
    ],
    "correct": 3,
    "answer": "7/25",
    "solution": "cot P = 24/7, so adjacent = 24, opposite = 7\nHypotenuse = √(24² + 7²) = 25\nsin P = 7/25",
    "exam": "CGL - 27 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 414,
    "question": "If sin A = 3/5, calculate the value of cos A + tan A − 1.",
    "options": [
      "21/20",
      "11/20",
      "13/20",
      "2"
    ],
    "correct": 1,
    "answer": "11/20",
    "solution": "sin A = 3/5 → cos A = 4/5, tan A = 3/4\n4/5 + 3/4 − 1 = 16/20 + 15/20 − 20/20 = 11/20",
    "exam": "CHSL - 10 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 415,
    "question": "If 4sin²A − 3 = 0 and 0 ≤ A ≤ 90°, then 3sin A − 4sin³A is:",
    "options": [
      "1/2",
      "√(3/2)",
      "0",
      "1"
    ],
    "correct": 2,
    "answer": "0",
    "solution": "sin²A = 3/4 → sin A = √3/2 → A = 60°\n3sin A − 4sin³A = sin 3A = sin 180° = 0",
    "exam": "CHSL - 10 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 416,
    "question": "If sin A = 2/5, where A is an acute angle, what is the value of (5sin A + 2cosec A)/(√21 sec A)?",
    "options": [
      "5/4",
      "7/5",
      "4/5",
      "5/7"
    ],
    "correct": 1,
    "answer": "7/5",
    "solution": "cos A = √21/5, so sec A = 5/√21; cosec A = 5/2\nNumerator = 5 × 2/5 + 2 × 5/2 = 2 + 5 = 7\nDenominator = √21 × 5/√21 = 5\nValue = 7/5",
    "exam": "CHSL - 10 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 417,
    "question": "If tan(5θ − 10°) = cot(5φ + 20°), then the value of θ + φ is:",
    "options": [
      "16°",
      "18°",
      "15°",
      "20°"
    ],
    "correct": 0,
    "answer": "16°",
    "solution": "tan A = cot B means A + B = 90°\n(5θ − 10°) + (5φ + 20°) = 90°\n5(θ + φ) = 80° → θ + φ = 16°",
    "exam": "CHSL - 10 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 418,
    "question": "If θ is an acute angle and sinθ cosθ = 2cos³θ − (1/4)cosθ, then the value of sinθ is:",
    "options": [
      "(√15 − 1)/8",
      "(√15 − 1)/4",
      "(√15 + 1)/4",
      "(√15 − 1)/2"
    ],
    "correct": 1,
    "answer": "(√15 − 1)/4",
    "solution": "Divide by cosθ: sinθ = 2cos²θ − 1/4 = 2 − 2sin²θ − 1/4\n8sin²θ + 4sinθ − 7 = 0\nsinθ = (−4 + √(16 + 224))/16 = (−4 + 4√15)/16\nsinθ = (√15 − 1)/4 (positive root, θ acute)",
    "exam": "CHSL - 10 Aug 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 419,
    "question": "Evaluate the given expression: cos²36° + cos54°·sin36° + (tan26°/cot64°)",
    "options": [
      "4",
      "3",
      "1",
      "2"
    ],
    "correct": 3,
    "answer": "2",
    "solution": "cos54° = sin36°, so cos²36° + sin²36° = 1\ncot64° = tan26°, so tan26°/cot64° = 1\nTotal = 2",
    "exam": "CHSL - 10 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 420,
    "question": "△RMS is right-angled at M. The length of the base, RM = 4 cm and the length of perpendicular MS = 3 cm. Find the value of sec R.",
    "options": [
      "3/4",
      "5/4",
      "4/5",
      "2/5"
    ],
    "correct": 1,
    "answer": "5/4",
    "solution": "RS = √(4² + 3²) = 5 cm\nsec R = hypotenuse/adjacent = RS/RM = 5/4",
    "exam": "CHSL - 10 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 421,
    "question": "If A = 60° and B = 30°, find the value of (tan A − tan B)/(1 + tan A tan B).",
    "options": [
      "3",
      "1/√3",
      "√3",
      "1"
    ],
    "correct": 1,
    "answer": "1/√3",
    "solution": "The expression equals tan(A − B)\ntan(60° − 30°) = tan30° = 1/√3",
    "exam": "CHSL - 10 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 422,
    "question": "Find the value of the following expression.\n2(tan²A cos²A + cos²A)",
    "options": [
      "4",
      "1",
      "3",
      "2"
    ],
    "correct": 3,
    "answer": "2",
    "solution": "tan²A cos²A = sin²A\n2(sin²A + cos²A) = 2 × 1 = 2",
    "exam": "CHSL - 10 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 423,
    "question": "If A, B, C are the acute angles, such that tan(A + B − C) = 1/√3, cos(B + C − A) = 1/2, and sin(C + A − B) = 1/√2. The value of A + B + C will be equal to:",
    "options": [
      "90°",
      "110°",
      "170°",
      "135°"
    ],
    "correct": 3,
    "answer": "135°",
    "solution": "A + B − C = 30°\nB + C − A = 60°\nC + A − B = 45°\nAdding all three: A + B + C = 135°",
    "exam": "CHSL - 10 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 424,
    "question": "Find the value of the following expression.\n[(1 + secθ)/secθ] × (1 − cosθ)",
    "options": [
      "cos²θ",
      "sec²θ",
      "cot²θ",
      "sin²θ"
    ],
    "correct": 3,
    "answer": "sin²θ",
    "solution": "(1 + secθ)/secθ = cosθ + 1\n(1 + cosθ)(1 − cosθ) = 1 − cos²θ = sin²θ",
    "exam": "CHSL - 10 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 425,
    "question": "What is the value of [cos(50° + A) − sin(40° − A)] / (cos 40° sec 40°)?",
    "options": [
      "1",
      "2",
      "0.5",
      "0"
    ],
    "correct": 3,
    "answer": "0",
    "solution": "cos(50° + A) = sin(90° − 50° − A) = sin(40° − A)\nSo the numerator is 0\nDenominator = cos 40° × sec 40° = 1, value = 0",
    "exam": "CHSL - 10 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 426,
    "question": "If tan A + sec A = K, then what is the value of sin A?",
    "options": [
      "2K/(K² + 1)",
      "(K² − 1)/2K",
      "(K² + 1)/(K² − 1)",
      "(K² − 1)/(K² + 1)"
    ],
    "correct": 3,
    "answer": "(K² − 1)/(K² + 1)",
    "solution": "sec²A − tan²A = 1, so sec A − tan A = 1/K\nsec A = (K² + 1)/2K, tan A = (K² − 1)/2K\nsin A = tan A ÷ sec A = (K² − 1)/(K² + 1)",
    "exam": "CHSL - 10 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 427,
    "question": "If 4 cot A = 5, then what is the value of 6 sec A tan A?",
    "options": [
      "20√41/21",
      "25√41/24",
      "24√41/25",
      "(3/2)√41"
    ],
    "correct": 2,
    "answer": "24√41/25",
    "solution": "cot A = 5/4 → tan A = 4/5\nHypotenuse = √(16 + 25) = √41, so sec A = √41/5\n6 × √41/5 × 4/5 = 24√41/25",
    "exam": "CHSL - 10 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 428,
    "question": "If tan θ + cot θ = 2, then what is the value of tan θ − cot θ?",
    "options": [
      "0",
      "5/8",
      "1",
      "3/4"
    ],
    "correct": 0,
    "answer": "0",
    "solution": "Let tan θ = t: t + 1/t = 2 → (t − 1)² = 0 → t = 1\ntan θ − cot θ = 1 − 1 = 0",
    "exam": "CHSL - 10 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 429,
    "question": "What is cosec 90°/(1 − cos² 60°)?",
    "options": [
      "0",
      "4/3",
      "1/4",
      "3/4"
    ],
    "correct": 1,
    "answer": "4/3",
    "solution": "cosec 90° = 1, cos² 60° = 1/4\n1 ÷ (1 − 1/4) = 1 ÷ 3/4 = 4/3",
    "exam": "CHSL - 10 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 430,
    "question": "If sin x = 1/2, then find the value of (sec⁴x + cosec⁴x) − (tan⁴x + cot⁴x).",
    "options": [
      "26/3",
      "97/12",
      "26/23",
      "2"
    ],
    "correct": 0,
    "answer": "26/3",
    "solution": "sec⁴x − tan⁴x = (sec²x − tan²x)(sec²x + tan²x) = sec²x + tan²x\nSimilarly cosec⁴x − cot⁴x = cosec²x + cot²x\nx = 30°: 4/3 + 1/3 + 4 + 3 = 26/3",
    "exam": "CHSL - 10 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 431,
    "question": "If sin θ = √3 cos θ, then what is the value of (3 sin²θ + cos θ)/(2 cos θ + 5)?",
    "options": [
      "19/25",
      "3/2",
      "11/24",
      "18/5"
    ],
    "correct": 2,
    "answer": "11/24",
    "solution": "tan θ = √3 → θ = 60°\nsin²θ = 3/4, cos θ = 1/2\n(9/4 + 1/2) ÷ (1 + 5) = (11/4) ÷ 6 = 11/24",
    "exam": "CHSL - 10 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 432,
    "question": "If θ = 45 degree, then what is the value of 2 cosec²θ + 3 sec²θ?",
    "options": [
      "8",
      "5",
      "10",
      "9"
    ],
    "correct": 2,
    "answer": "10",
    "solution": "cosec² 45° = 2, sec² 45° = 2\n2 × 2 + 3 × 2 = 10",
    "exam": "CHSL - 10 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 433,
    "question": "If sin (C + D) = √3/2 and sec (C − D) = 2/√3, then what are the values of C and D?",
    "options": [
      "45 degree and 15 degree",
      "15 degree and 30 degree",
      "30 degree and 30 degree",
      "60 degree and 30 degree"
    ],
    "correct": 0,
    "answer": "45 degree and 15 degree",
    "solution": "C + D = 60°\ncos(C − D) = √3/2 → C − D = 30°\nC = 45°, D = 15°",
    "exam": "CHSL - 10 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 434,
    "question": "If tan 2A = cot (46 − A), then what is the value of A?",
    "options": [
      "16 degree",
      "8 degree",
      "2 degree",
      "44 degree"
    ],
    "correct": 3,
    "answer": "44 degree",
    "solution": "tan X = cot Y means X + Y = 90°\n2A + 46° − A = 90° → A = 44°",
    "exam": "CHSL - 10 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 435,
    "question": "If sin x = cos 40°·sin 50° + sin 40°·cos 50°, then what is the value of x?",
    "options": [
      "0 degree",
      "45 degree",
      "90 degree",
      "30 degree"
    ],
    "correct": 2,
    "answer": "90 degree",
    "solution": "sin A cos B + cos A sin B = sin(A + B)\nsin x = sin(40° + 50°) = sin 90°\nx = 90°",
    "exam": "CHSL - 10 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 436,
    "question": "If tan 8x = cot 2x, where 0° < 8x < 90°, then what is the value of tan 5x?",
    "options": [
      "0",
      "√3",
      "1",
      "1/√3"
    ],
    "correct": 2,
    "answer": "1",
    "solution": "8x + 2x = 90° → x = 9°\ntan 5x = tan 45° = 1",
    "exam": "CHSL - 10 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 437,
    "question": "Let ABC be a right-angled triangle where ∠A = 90° and ∠C = 45°. Find the value of sec C + sin C sec C.",
    "options": [
      "1",
      "1 − √2",
      "1 + √2",
      "√2 − 1"
    ],
    "correct": 2,
    "answer": "1 + √2",
    "solution": "sec 45° = √2, sin 45° = 1/√2\nsec C + sin C sec C = √2 + (1/√2)(√2) = √2 + 1",
    "exam": "CHSL - 11 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 438,
    "question": "If (4 sin θ + 5 cos θ) = 3, then the value of (4 cos θ − 5 sin θ) is:",
    "options": [
      "3√2",
      "4√2",
      "2√3",
      "2√5"
    ],
    "correct": 1,
    "answer": "4√2",
    "solution": "(4 sin θ + 5 cos θ)² + (4 cos θ − 5 sin θ)² = 4² + 5² = 41\n(4 cos θ − 5 sin θ)² = 41 − 9 = 32\nValue = √32 = 4√2",
    "exam": "CHSL - 11 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 439,
    "question": "If cosec θ − cot θ = 7/2, then the value of cosec θ will be:",
    "options": [
      "49/28",
      "21/28",
      "47/28",
      "53/28"
    ],
    "correct": 3,
    "answer": "53/28",
    "solution": "cosec²θ − cot²θ = 1, so cosec θ + cot θ = 2/7\nAdding: 2 cosec θ = 7/2 + 2/7 = 53/14\ncosec θ = 53/28",
    "exam": "CHSL - 11 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 440,
    "question": "If tan 2θ = cot (θ − 36°), where 2θ is an acute angle, then the value of θ is:",
    "options": [
      "18°",
      "36°",
      "30°",
      "42°"
    ],
    "correct": 3,
    "answer": "42°",
    "solution": "tan A = cot B means A + B = 90°\n2θ + θ − 36° = 90°\n3θ = 126°, θ = 42°",
    "exam": "CHSL - 11 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 441,
    "question": "If tan(90° − θ) = 2/√3, then the value of 2√3 tan θ + 1 is:",
    "options": [
      "4",
      "5",
      "3",
      "6"
    ],
    "correct": 0,
    "answer": "4",
    "solution": "cot θ = 2/√3, so tan θ = √3/2\n2√3 × √3/2 + 1 = 3 + 1 = 4",
    "exam": "CHSL - 11 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 442,
    "question": "If sec θ + tan θ = 5, then sin θ = ______.",
    "options": [
      "0",
      "13/12",
      "12/13",
      "1/5"
    ],
    "correct": 2,
    "answer": "12/13",
    "solution": "sec²θ − tan²θ = 1, so sec θ − tan θ = 1/5\nsec θ = (5 + 1/5)/2 = 13/5, tan θ = 12/5\nsin θ = tan θ/sec θ = 12/13",
    "exam": "CHSL - 11 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 443,
    "question": "If sin θ = 6/10 and cos θ = 8/10, then sin 2θ = ______.",
    "options": [
      "10/8",
      "12/10",
      "16/10",
      "24/25"
    ],
    "correct": 3,
    "answer": "24/25",
    "solution": "sin 2θ = 2 sin θ cos θ\n= 2 × 0.6 × 0.8 = 0.96 = 24/25",
    "exam": "CHSL - 11 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 444,
    "question": "Let ABC be a triangle right angled at B. If tan A = 12/5, then find the values of cosec A and sec A, respectively.",
    "options": [
      "13/10, 5/13",
      "13/12, 13/5",
      "10/13, 5/13",
      "12/13, 5/13"
    ],
    "correct": 1,
    "answer": "13/12, 13/5",
    "solution": "Opposite = 12, adjacent = 5, hypotenuse = √(144 + 25) = 13\ncosec A = 13/12, sec A = 13/5",
    "exam": "CHSL - 11 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 445,
    "question": "If cos θ − sin θ = 0, then (sin⁸θ + cos⁸θ) is:",
    "options": [
      "1/8",
      "1/4",
      "1/6",
      "1/2"
    ],
    "correct": 0,
    "answer": "1/8",
    "solution": "cos θ = sin θ gives θ = 45°, so sin θ = cos θ = 1/√2\nsin⁸θ = cos⁸θ = (1/2)⁴ = 1/16\nSum = 2/16 = 1/8",
    "exam": "CHSL - 11 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 446,
    "question": "If sin θ + tan θ = p and tan θ − sin θ = q, then which of the relation satisfies for given values of p and q?",
    "options": [
      "p² − q² = 4√(pq)",
      "p² − q² = 8√(pq)",
      "p² + q² = 4√(pq)",
      "p² + q² = 4pq"
    ],
    "correct": 0,
    "answer": "p² − q² = 4√(pq)",
    "solution": "p² − q² = (p + q)(p − q) = 2 tan θ × 2 sin θ = 4 sin θ tan θ\npq = tan²θ − sin²θ = sin²θ(sec²θ − 1) = sin²θ tan²θ\nSo √(pq) = sin θ tan θ and p² − q² = 4√(pq)",
    "exam": "CHSL - 11 Aug 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 447,
    "question": "If θ is an acute angle and sin θ = 21/25, then what is the value of tan θ?",
    "options": [
      "2√46/21",
      "25/(2√46)",
      "21/(2√46)",
      "2√46/25"
    ],
    "correct": 2,
    "answer": "21/(2√46)",
    "solution": "Adjacent side = √(25² − 21²) = √184 = 2√46\ntan θ = 21/(2√46)",
    "exam": "CHSL - 11 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 448,
    "question": "Simplify the given expression: 3(sin⁴Z − cos⁴Z + 1)/sin²Z",
    "options": [
      "9",
      "2",
      "4",
      "6"
    ],
    "correct": 3,
    "answer": "6",
    "solution": "sin⁴Z − cos⁴Z = (sin²Z − cos²Z)(sin²Z + cos²Z) = sin²Z − cos²Z\nsin²Z − cos²Z + 1 = 2 sin²Z\nExpression = 3 × 2 sin²Z/sin²Z = 6",
    "exam": "CHSL - 11 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 449,
    "question": "What is the value of √[(cosec A + 1)/(cosec A − 1)] + √[(cosec A − 1)/(cosec A + 1)]?",
    "options": [
      "2 cos A",
      "sec A",
      "cos A",
      "2 sec A"
    ],
    "correct": 3,
    "answer": "2 sec A",
    "solution": "Combine over √(cosec²A − 1) = cot A:\n[(cosec A + 1) + (cosec A − 1)]/cot A = 2 cosec A/cot A\n= 2 × (1/sin A) × (sin A/cos A) = 2 sec A",
    "exam": "CHSL - 13 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 450,
    "question": "If tan A = 3, then what is the value of 3 sin A cos A?",
    "options": [
      "8/9",
      "9/10",
      "7/9",
      "9/11"
    ],
    "correct": 1,
    "answer": "9/10",
    "solution": "sin A = 3/√10, cos A = 1/√10\nsin A cos A = 3/10\n3 sin A cos A = 9/10",
    "exam": "CHSL - 13 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 451,
    "question": "What is the value of (1 + sin A)/cos²A?",
    "options": [
      "1/(1 − sin A)",
      "1/(1 + sin A)",
      "1/(1 + cos A)",
      "1/(1 − cos A)"
    ],
    "correct": 0,
    "answer": "1/(1 − sin A)",
    "solution": "cos²A = 1 − sin²A = (1 − sin A)(1 + sin A)\n(1 + sin A)/[(1 − sin A)(1 + sin A)] = 1/(1 − sin A)",
    "exam": "CHSL - 13 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 452,
    "question": "If sin 2θ = √3/2, what is the value of tan θ?",
    "options": [
      "√3",
      "1/2",
      "1",
      "1/√3"
    ],
    "correct": 3,
    "answer": "1/√3",
    "solution": "sin 2θ = √3/2 ⇒ 2θ = 60°\nθ = 30°\ntan 30° = 1/√3",
    "exam": "CHSL - 13 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 453,
    "question": "If m = sec θ − tan θ and n = cosec θ + cot θ, then what is the value of m + n(m − 1)?",
    "options": [
      "2",
      "1",
      "0",
      "-1"
    ],
    "correct": 3,
    "answer": "-1",
    "solution": "m = (1 − sin θ)/cos θ, n = (1 + cos θ)/sin θ\nm + mn − n simplifies to −1 for every valid θ\nCheck θ = 45°: m = √2 − 1, n = √2 + 1, mn = 1\nm + 1 − n = √2 − 1 + 1 − √2 − 1 = −1",
    "exam": "CHSL - 13 Mar 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 454,
    "question": "What is the value of 3 tan 20°.tan 45°.tan 70°?",
    "options": [
      "1.5",
      "3",
      "2",
      "4"
    ],
    "correct": 1,
    "answer": "3",
    "solution": "tan 70° = cot 20°, so tan 20° × tan 70° = 1\ntan 45° = 1\nValue = 3 × 1 × 1 = 3",
    "exam": "CHSL - 13 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 455,
    "question": "ΔABC is a right-angled triangle. ∠A = 90 degrees, AB = 4 cm, BC = 5 cm. What is the value of cos B + cot C?",
    "options": [
      "31/20",
      "23/20",
      "17/20",
      "29/20"
    ],
    "correct": 0,
    "answer": "31/20",
    "solution": "AC = √(25 − 16) = 3 cm\ncos B = AB/BC = 4/5\ncot C = AC/AB = 3/4\nSum = 16/20 + 15/20 = 31/20",
    "exam": "CHSL - 13 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 456,
    "question": "If tan α = 1/√3 and tan β = √3, then what is the value of cos (α + β)?",
    "options": [
      "1",
      "0.5",
      "0",
      "0.2"
    ],
    "correct": 2,
    "answer": "0",
    "solution": "α = 30°, β = 60°\ncos (α + β) = cos 90° = 0",
    "exam": "CHSL - 13 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 457,
    "question": "Which of the following is the value of θ when cos²θ − 2 + cos θ = 0?",
    "options": [
      "30°",
      "90°",
      "60°",
      "0°"
    ],
    "correct": 3,
    "answer": "0°",
    "solution": "cos²θ + cos θ − 2 = 0\n(cos θ + 2)(cos θ − 1) = 0\ncos θ = −2 is impossible, so cos θ = 1\nθ = 0°",
    "exam": "CHSL - 13 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 458,
    "question": "If ΔPQR is right angled at Q, then what is the value of cos (P + R)?",
    "options": [
      "0.5",
      "1",
      "0.2",
      "0"
    ],
    "correct": 3,
    "answer": "0",
    "solution": "Q = 90°, so P + R = 90°\ncos 90° = 0",
    "exam": "CHSL - 13 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 459,
    "question": "If 3tanθ = 2, what is the value of (3sinθ − cosθ)/(3sinθ + cosθ)?",
    "options": [
      "1",
      "3",
      "1/√3",
      "1/3"
    ],
    "correct": 3,
    "answer": "1/3",
    "solution": "Divide top and bottom by cos θ\n= (3tanθ − 1)/(3tanθ + 1)\n= (2 − 1)/(2 + 1) = 1/3",
    "exam": "CHSL - 13 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 460,
    "question": "If √3 tan²θ − 4 tanθ + √3 = 0, then what is the value of tan²θ + cot²θ?",
    "options": [
      "4/3",
      "10/3",
      "3",
      "6/5"
    ],
    "correct": 1,
    "answer": "10/3",
    "solution": "Divide by √3 tanθ: tanθ + cotθ = 4/√3\ntan²θ + cot²θ = (tanθ + cotθ)² − 2\n= 16/3 − 2 = 10/3",
    "exam": "CHSL - 13 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 461,
    "question": "If θ is an acute angle and tanθ + cotθ = 2, then the value of 2tan²θ + cot²θ + tan⁴θcot⁴θ is:",
    "options": [
      "4",
      "2",
      "3",
      "6"
    ],
    "correct": 0,
    "answer": "4",
    "solution": "tanθ + 1/tanθ = 2 ⇒ tanθ = 1, so cotθ = 1\n2(1) + 1 + 1 × 1 = 4",
    "exam": "CHSL - 14 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 462,
    "question": "If cosec A + cot A = 7, then cosec A is equal to:",
    "options": [
      "11/7",
      "16/7",
      "25/7",
      "19/7"
    ],
    "correct": 2,
    "answer": "25/7",
    "solution": "cosec²A − cot²A = 1 ⇒ cosec A − cot A = 1/7\nAdd: 2 cosec A = 7 + 1/7 = 50/7\ncosec A = 25/7",
    "exam": "CHSL - 14 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 463,
    "question": "In right angled triangle ABC, if ∠A = 30°, find the value of 3 sin A − 4 sin³A.",
    "options": [
      "2",
      "−1",
      "−2",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "3 sin A − 4 sin³A = sin 3A\nsin 90° = 1\n(Or: 3 × 1/2 − 4 × 1/8 = 3/2 − 1/2 = 1)",
    "exam": "CHSL - 14 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 464,
    "question": "If 3cot A = 4 and A is an acute angle, then find the value of sec A.",
    "options": [
      "3/4",
      "5/4",
      "4/5",
      "5/3"
    ],
    "correct": 1,
    "answer": "5/4",
    "solution": "cot A = 4/3 ⇒ tan A = 3/4\nsec²A = 1 + 9/16 = 25/16\nsec A = 5/4",
    "exam": "CHSL - 14 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 465,
    "question": "Find the value of sin 47° cos 33° − cos 43° sin 57°.",
    "options": [
      "−1",
      "1",
      "0",
      "1/2"
    ],
    "correct": 2,
    "answer": "0",
    "solution": "cos 43° = sin 47° and sin 57° = cos 33°\nSo the expression = sin 47° cos 33° − sin 47° cos 33° = 0",
    "exam": "CHSL - 14 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 466,
    "question": "If secθ + tanθ = 4, then secθ − tanθ = ________.",
    "options": [
      "1/4",
      "1/2",
      "2",
      "4"
    ],
    "correct": 0,
    "answer": "1/4",
    "solution": "sec²θ − tan²θ = 1\n(secθ + tanθ)(secθ − tanθ) = 1\nsecθ − tanθ = 1/4",
    "exam": "CHSL - 14 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 467,
    "question": "If cos5α = sinα and 5α < 90°, then the value of tan2α is:",
    "options": [
      "√2",
      "1/√2",
      "1/√3",
      "√3"
    ],
    "correct": 2,
    "answer": "1/√3",
    "solution": "cos5α = sinα means 5α + α = 90°, so α = 15°\ntan2α = tan30° = 1/√3",
    "exam": "CHSL - 14 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 468,
    "question": "The value of (1 + sinA)/cosA + cosA/(1 + sinA) is:",
    "options": [
      "2 secA",
      "2 cosecA",
      "secA",
      "cosecA"
    ],
    "correct": 0,
    "answer": "2 secA",
    "solution": "Combine: [(1 + sinA)² + cos²A] ÷ [cosA(1 + sinA)]\nNumerator = 1 + 2sinA + sin²A + cos²A = 2(1 + sinA)\nResult = 2/cosA = 2 secA",
    "exam": "CHSL - 14 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 469,
    "question": "Simplify the given expression: (1 + tan²A)(1 + cot²A) = ?",
    "options": [
      "1/[cos²A(1 + sin²A)]",
      "1/[sin²A(1 − sin²A)]",
      "1/(sin²A + cosec²A)",
      "1/[sin²A(1 + cos²A)]"
    ],
    "correct": 1,
    "answer": "1/[sin²A(1 − sin²A)]",
    "solution": "(1 + tan²A)(1 + cot²A) = sec²A × cosec²A\n= 1/(sin²A cos²A)\n= 1/[sin²A(1 − sin²A)]",
    "exam": "CHSL - 14 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 470,
    "question": "The given expression is equal to: (cotB − tanB)·sinB·cosB",
    "options": [
      "1 − 2sec²B",
      "1 − 2cos²B",
      "2cos²B − 1",
      "2sec²B − 1"
    ],
    "correct": 2,
    "answer": "2cos²B − 1",
    "solution": "(cosB/sinB − sinB/cosB) × sinB cosB\n= cos²B − sin²B\n= 2cos²B − 1",
    "exam": "CHSL - 14 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 471,
    "question": "If θ is an acute angle and sinθ = 43/47, what is the value of cotθ?",
    "options": [
      "6√10/47",
      "43/(6√10)",
      "47/(6√10)",
      "6√10/43"
    ],
    "correct": 3,
    "answer": "6√10/43",
    "solution": "Base = √(47² − 43²) = √(4 × 90) = √360 = 6√10\ncotθ = base/perpendicular = 6√10/43",
    "exam": "CHSL - 14 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 472,
    "question": "If cosecθ = 17/15, then what will be the value of cosθ?",
    "options": [
      "7/17",
      "1",
      "8/17",
      "15/17"
    ],
    "correct": 2,
    "answer": "8/17",
    "solution": "sinθ = 15/17\ncosθ = √(1 − 225/289) = √(64/289) = 8/17",
    "exam": "CHSL - 14 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 473,
    "question": "What is the value of (secA − tanA + 1)(secA − tanA − 1)?",
    "options": [
      "(1 + tanA)",
      "2tanA(tanA − secA)",
      "2tanA",
      "2secA"
    ],
    "correct": 1,
    "answer": "2tanA(tanA − secA)",
    "solution": "Product = (secA − tanA)² − 1\n= sec²A − 2secA tanA + tan²A − 1\nUse sec²A − 1 = tan²A: = 2tan²A − 2secA tanA\n= 2tanA(tanA − secA)",
    "exam": "CHSL - 14 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 474,
    "question": "ΔPQR is a right angled triangle. ∠Q = 90 degree, PQ = 9 cm and QR = 11 cm. What is the value of cot P?",
    "options": [
      "9/11",
      "11/9",
      "9/√202",
      "√202/9"
    ],
    "correct": 0,
    "answer": "9/11",
    "solution": "For angle P, adjacent side = PQ = 9 and opposite side = QR = 11\ncot P = adjacent/opposite = 9/11",
    "exam": "CHSL - 14 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 475,
    "question": "If tanθ + cotθ = 8, then what is the value of tan²θ + cot²θ?",
    "options": [
      "36",
      "64",
      "62",
      "16"
    ],
    "correct": 2,
    "answer": "62",
    "solution": "(tanθ + cotθ)² = tan²θ + cot²θ + 2\n64 = tan²θ + cot²θ + 2\ntan²θ + cot²θ = 62",
    "exam": "CHSL - 14 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 476,
    "question": "If 6cotθ = 5, then find the value of (6cosθ + sinθ)/(6cosθ − 4sinθ).",
    "options": [
      "5",
      "1",
      "6",
      "0"
    ],
    "correct": 2,
    "answer": "6",
    "solution": "Divide numerator and denominator by sinθ:\n(6cotθ + 1)/(6cotθ − 4) = (5 + 1)/(5 − 4) = 6",
    "exam": "CHSL - 14 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 477,
    "question": "ΔEFG is a right angled triangle. ∠F = 90 degree, EF = 10 cm and FG = 15 cm. What is the value of cosec G?",
    "options": [
      "√13/2",
      "2/√3",
      "√13/10",
      "10/√3"
    ],
    "correct": 0,
    "answer": "√13/2",
    "solution": "EG = √(10² + 15²) = √325 = 5√13\nFor angle G, the opposite side is EF = 10\ncosec G = 5√13/10 = √13/2",
    "exam": "CHSL - 14 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 478,
    "question": "If −sinθ + cosecθ = 6, then what is the value of sinθ + cosecθ?",
    "options": [
      "6",
      "√40",
      "√34",
      "√38"
    ],
    "correct": 1,
    "answer": "√40",
    "solution": "(cosecθ − sinθ)² = 36 → cosec²θ + sin²θ − 2 = 36\ncosec²θ + sin²θ = 38\n(sinθ + cosecθ)² = 38 + 2 = 40\nsinθ + cosecθ = √40",
    "exam": "CHSL - 14 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 479,
    "question": "If √2 sec²θ − 4secθ + 2√2 = 0, then what is the value of sin²θ + tan²θ?",
    "options": [
      "1/2",
      "2/3",
      "5/2",
      "3/2"
    ],
    "correct": 3,
    "answer": "3/2",
    "solution": "Divide by √2: sec²θ − 2√2 secθ + 2 = 0\n(secθ − √2)² = 0, so secθ = √2 and θ = 45°\nsin²θ + tan²θ = 1/2 + 1 = 3/2",
    "exam": "CHSL - 14 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 480,
    "question": "If cosec B = 3/2, then what is the value of cot B sin B?",
    "options": [
      "√5/3",
      "4/(3√3)",
      "3√2/2",
      "2√5/3"
    ],
    "correct": 0,
    "answer": "√5/3",
    "solution": "cot B × sin B = cos B\nsin B = 2/3, so cos B = √(1 − 4/9) = √5/3",
    "exam": "CHSL - 14 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 481,
    "question": "What is the value of 3cos62°/sin28° − 2tan34°/cot56°?",
    "options": [
      "3",
      "1",
      "5",
      "4"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "62° + 28° = 90°, so cos62° = sin28° → first term = 3\n34° + 56° = 90°, so tan34° = cot56° → second term = 2\n3 − 2 = 1",
    "exam": "CHSL - 14 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 482,
    "question": "What is the value of (sinθ + cosθ)/(sinθ − cosθ) + (sinθ − cosθ)/(sinθ + cosθ)?",
    "options": [
      "1/(sin²θ − cos²θ)",
      "2(sin²θ − cos²θ)",
      "2/(sin²θ − cos²θ)",
      "sin²θ − cos²θ"
    ],
    "correct": 2,
    "answer": "2/(sin²θ − cos²θ)",
    "solution": "Combine: [(sinθ + cosθ)² + (sinθ − cosθ)²] / (sin²θ − cos²θ)\nNumerator = 2(sin²θ + cos²θ) = 2\nValue = 2/(sin²θ − cos²θ)",
    "exam": "CHSL - 14 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 483,
    "question": "If cot 3A = tan (A − 36°), then what is the value of A?",
    "options": [
      "33.5 degree",
      "25 degree",
      "30 degree",
      "31.5 degree"
    ],
    "correct": 3,
    "answer": "31.5 degree",
    "solution": "cot 3A = tan(90° − 3A)\n90° − 3A = A − 36°\n4A = 126°, so A = 31.5°",
    "exam": "CHSL - 14 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 484,
    "question": "If sin P = 15/22, then what is the value of tan P?",
    "options": [
      "16/√259",
      "22/√259",
      "14/√259",
      "15/√259"
    ],
    "correct": 3,
    "answer": "15/√259",
    "solution": "cos P = √(22² − 15²)/22 = √259/22\ntan P = sin P ÷ cos P = 15/√259",
    "exam": "CHSL - 14 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 485,
    "question": "Simplify the following expression: (1 − sin A)/cos A + cos A/(1 − sin A)",
    "options": [
      "2 sinA",
      "2 cosA",
      "2 secA",
      "2 tanA"
    ],
    "correct": 2,
    "answer": "2 secA",
    "solution": "Combine: [(1 − sin A)² + cos²A] / [cos A (1 − sin A)]\nNumerator = 1 − 2sin A + sin²A + cos²A = 2(1 − sin A)\nValue = 2/cos A = 2 sec A",
    "exam": "CHSL - 15 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 486,
    "question": "If cos (A + B) = 0 and sin (A − B) = 0, then what is the value of angle A and angle B? (0 degree < A, B ≤ 90 degree)",
    "options": [
      "20 degree, 70 degree",
      "45 degree, 45 degree",
      "15 degree, 75 degree",
      "60 degree, 30 degree"
    ],
    "correct": 1,
    "answer": "45 degree, 45 degree",
    "solution": "cos(A + B) = 0 gives A + B = 90°\nsin(A − B) = 0 gives A − B = 0°\nA = B = 45°",
    "exam": "CHSL - 15 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 487,
    "question": "If sec x + tan x = 5 and cosec y − cot y = 1/3, then find the value of (sec x + cosec y) − (tan x − cot y).",
    "options": [
      "2.2",
      "3.2",
      "4.2",
      "3.1"
    ],
    "correct": 1,
    "answer": "3.2",
    "solution": "sec x − tan x = 1/5, so sec x = 2.6 and tan x = 2.4\ncosec y + cot y = 3, so cosec y = 5/3 and cot y = 4/3\nValue = (sec x − tan x) + (cosec y + cot y) = 0.2 + 3 = 3.2",
    "exam": "CHSL - 15 Mar 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 488,
    "question": "If sin θ − cos θ = 0, then what is the value of sin²θ + tan²θ?",
    "options": [
      "1/2",
      "1",
      "4/5",
      "3/2"
    ],
    "correct": 3,
    "answer": "3/2",
    "solution": "sin θ = cos θ gives tan θ = 1, so θ = 45°\nsin²45° = 1/2 and tan²45° = 1\nValue = 1/2 + 1 = 3/2",
    "exam": "CHSL - 15 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 489,
    "question": "If sec 3A = cosec (A − 72°), then what is the value of A?",
    "options": [
      "34.5 degree",
      "30 degree",
      "40.5 degree",
      "25 degree"
    ],
    "correct": 2,
    "answer": "40.5 degree",
    "solution": "sec 3A = cosec(90° − 3A)\n90° − 3A = A − 72°\n4A = 162°, so A = 40.5°",
    "exam": "CHSL - 15 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 490,
    "question": "If in a right angled ΔPQR, tan Q = 5/12, then what is the value of cos Q?",
    "options": [
      "12/5",
      "13/5",
      "12/13",
      "5/13"
    ],
    "correct": 2,
    "answer": "12/13",
    "solution": "Opposite = 5, adjacent = 12, hypotenuse = √(25 + 144) = 13\ncos Q = 12/13",
    "exam": "CHSL - 15 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 491,
    "question": "If sin(x − y) = 1/2 and cos(x + y) = 1/2, then what is the value of sin x cos x + 2sin²x + cos³x sec x?",
    "options": [
      "2",
      "3/4",
      "√2 + 1",
      "1"
    ],
    "correct": 0,
    "answer": "2",
    "solution": "x − y = 30° and x + y = 60°, so x = 45°\ncos³x sec x = cos²x = 1/2\nValue = 1/2 + 2 × 1/2 + 1/2 = 2",
    "exam": "CHSL - 15 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 492,
    "question": "What is the value of (4/3)(sin²35° + sin²55°)?",
    "options": [
      "8/9",
      "4/3",
      "3/4",
      "2/3"
    ],
    "correct": 1,
    "answer": "4/3",
    "solution": "sin 55° = cos 35°\nsin²35° + cos²35° = 1\nValue = 4/3 × 1 = 4/3",
    "exam": "CHSL - 15 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 493,
    "question": "What is the value of (1 + sin²45°)/(1 − cos²45°)?",
    "options": [
      "2",
      "3",
      "3/2",
      "1/2"
    ],
    "correct": 1,
    "answer": "3",
    "solution": "sin²45° = cos²45° = 1/2\nValue = (3/2) ÷ (1/2) = 3",
    "exam": "CHSL - 15 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 494,
    "question": "If sin θ = 3/11, then what is the value of cot θ?",
    "options": [
      "3√7/11",
      "4√7/11",
      "4√7/3",
      "3√7/28"
    ],
    "correct": 2,
    "answer": "4√7/3",
    "solution": "Adjacent side = √(11² − 3²) = √112 = 4√7\ncot θ = adjacent ÷ opposite = 4√7/3",
    "exam": "CHSL - 15 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 495,
    "question": "What is the value of 3 cosec42°/sec 48° − 5 cos 32°/sin 58°?",
    "options": [
      "−1",
      "5",
      "0",
      "−2"
    ],
    "correct": 3,
    "answer": "−2",
    "solution": "cosec 42° = sec 48°, so the first term = 3\ncos 32° = sin 58°, so the second term = 5\nValue = 3 − 5 = −2",
    "exam": "CHSL - 15 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 496,
    "question": "If A = a cosecθ + b cotθ and B = a cotθ + b cosecθ, then what is the value of A² − B²?",
    "options": [
      "ab",
      "(a + b)",
      "(a² − b²)",
      "(a − b)"
    ],
    "correct": 2,
    "answer": "(a² − b²)",
    "solution": "A² − B² = a²(cosec²θ − cot²θ) + b²(cot²θ − cosec²θ) (the cross terms cancel)\n= a² − b²",
    "exam": "CHSL - 15 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 497,
    "question": "If cosθ + sinθ = √2, then what is the value of secθ cosecθ?",
    "options": [
      "1/2",
      "1",
      "2",
      "0"
    ],
    "correct": 2,
    "answer": "2",
    "solution": "Square: 1 + 2sinθcosθ = 2, so sinθcosθ = 1/2.\nsecθ cosecθ = 1/(sinθcosθ) = 2.",
    "exam": "CHSL - 16 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 498,
    "question": "If sin C = 9/10, then what is the value of cos² C?",
    "options": [
      "19/100",
      "81/√19",
      "19/10",
      "√19/100"
    ],
    "correct": 0,
    "answer": "19/100",
    "solution": "cos² C = 1 − sin² C = 1 − 81/100 = 19/100.",
    "exam": "CHSL - 16 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 499,
    "question": "What is the value of (1 + tan A)/cosec A + (1 + cot A)/sec A?",
    "options": [
      "2 sec² A",
      "sec A + cosec A",
      "sec A − cosec A",
      "2 cosec² A"
    ],
    "correct": 1,
    "answer": "sec A + cosec A",
    "solution": "Expression = sin A + sin²A/cos A + cos A + cos²A/sin A.\n= sin A + cos A + (sin³A + cos³A)/(sin A cos A).\n= (sin A + cos A)(sin A cos A + 1 − sin A cos A)/(sin A cos A).\n= (sin A + cos A)/(sin A cos A) = sec A + cosec A.",
    "exam": "CHSL - 16 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 500,
    "question": "If cosec θ + cot θ = s, then what is the value of cos θ?",
    "options": [
      "(s² + 1)/(s² − 1)",
      "(s² − 1)/2s",
      "2s/(s² + 1)",
      "(s² − 1)/(s² + 1)"
    ],
    "correct": 3,
    "answer": "(s² − 1)/(s² + 1)",
    "solution": "cosec²θ − cot²θ = 1, so cosec θ − cot θ = 1/s.\ncosec θ = (s² + 1)/2s and cot θ = (s² − 1)/2s.\ncos θ = cot θ/cosec θ = (s² − 1)/(s² + 1).",
    "exam": "CHSL - 16 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 501,
    "question": "If sinθ/(cotθ + cosecθ) = 1, then what is the value of θ?",
    "options": [
      "30°",
      "90°",
      "0°",
      "45°"
    ],
    "correct": 1,
    "answer": "90°",
    "solution": "sinθ/(cotθ + cosecθ) = sin²θ/(1 + cosθ) = (1 − cosθ)(1 + cosθ)/(1 + cosθ) = 1 − cosθ.\n1 − cosθ = 1 gives cosθ = 0, so θ = 90°.",
    "exam": "CHSL - 16 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 502,
    "question": "ΔKLM is a right angled triangle. ∠M = 90 degree, KM = 12 cm and LM = 5 cm. What is the value of sec L?",
    "options": [
      "5/12",
      "13/5",
      "12/5",
      "13/12"
    ],
    "correct": 1,
    "answer": "13/5",
    "solution": "KL = √(12² + 5²) = 13 cm.\nsec L = hypotenuse/adjacent = KL/LM = 13/5.",
    "exam": "CHSL - 16 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 503,
    "question": "If sec x + tan x = √3 and x lies between 0° and 90°, then find the value of tan x.",
    "options": [
      "√3",
      "1",
      "1/√3",
      "0"
    ],
    "correct": 2,
    "answer": "1/√3",
    "solution": "sec²x − tan²x = 1, so sec x − tan x = 1/√3.\nSubtract: 2 tan x = √3 − 1/√3 = 2/√3.\ntan x = 1/√3.",
    "exam": "CHSL - 16 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 504,
    "question": "If cos X = 5/13, then what is the value of tan X + cot X?",
    "options": [
      "60/169",
      "109/169",
      "169/60",
      "169/109"
    ],
    "correct": 2,
    "answer": "169/60",
    "solution": "sin X = 12/13, so tan X = 12/5 and cot X = 5/12.\nSum = (144 + 25)/60 = 169/60.",
    "exam": "CHSL - 16 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 505,
    "question": "ΔABC is a right angled triangle. ∠B = 90 degree, AB = 12 cm, BC = 5 cm. What is the value of cos A + sin C?",
    "options": [
      "24/13",
      "25/13",
      "10/13",
      "12/13"
    ],
    "correct": 0,
    "answer": "24/13",
    "solution": "AC = √(144 + 25) = 13 cm.\ncos A = AB/AC = 12/13 and sin C = AB/AC = 12/13.\nSum = 24/13.",
    "exam": "CHSL - 16 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 506,
    "question": "If cot 2A = tan (A − 48°), then what is the value of A?",
    "options": [
      "36 degree",
      "46 degree",
      "42 degree",
      "40 degree"
    ],
    "correct": 1,
    "answer": "46 degree",
    "solution": "cot 2A = tan(90° − 2A).\nSo 90° − 2A = A − 48°, giving 3A = 138°.\nA = 46°.",
    "exam": "CHSL - 16 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 507,
    "question": "What is the value of cotθ when θ is 60°?",
    "options": [
      "1/√3",
      "√3",
      "0",
      "1"
    ],
    "correct": 0,
    "answer": "1/√3",
    "solution": "cot 60° = cos 60°/sin 60° = (1/2)/(√3/2) = 1/√3.",
    "exam": "CHSL - 16 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 508,
    "question": "If tan(x + y) = 1 and cos(x − y) = √3/2, then what is the value of x and y?",
    "options": [
      "x = 3, y = 4.5",
      "x = 37.5, y = 7.5",
      "x = 7.5, y = 37.5",
      "x = 4.5, y = 3"
    ],
    "correct": 1,
    "answer": "x = 37.5, y = 7.5",
    "solution": "x + y = 45° and x − y = 30°.\nAdding: 2x = 75°, so x = 37.5° and y = 7.5°.",
    "exam": "CHSL - 16 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 509,
    "question": "If sin θ cos θ = √2/3, then the value of (sin^6 θ + cos^6 θ) is:",
    "options": [
      "1/3",
      "4/3",
      "2/3",
      "5/3"
    ],
    "correct": 0,
    "answer": "1/3",
    "solution": "sin^6 θ + cos^6 θ = 1 − 3 sin²θ cos²θ.\nsin²θ cos²θ = 2/9.\nValue = 1 − 3 × 2/9 = 1/3.",
    "exam": "CHSL - 17 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 510,
    "question": "If A is an acute angle and 8 sec A = 17, find the value of tan A.",
    "options": [
      "15/17",
      "15/8",
      "8/15",
      "8/17"
    ],
    "correct": 1,
    "answer": "15/8",
    "solution": "sec A = 17/8, so hypotenuse 17 and adjacent side 8.\nOpposite side = √(289 − 64) = 15.\ntan A = 15/8.",
    "exam": "CHSL - 17 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 511,
    "question": "cot²θ − cosec²θ equals to:",
    "options": [
      "0",
      "tanθ",
      "1",
      "−1"
    ],
    "correct": 3,
    "answer": "−1",
    "solution": "cosec²θ = 1 + cot²θ.\nSo cot²θ − cosec²θ = −1.",
    "exam": "CHSL - 17 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 512,
    "question": "If cosecA + cotA = a√b, then find the value of (a²b − 1)/(a²b + 1).",
    "options": [
      "cosA",
      "tanA",
      "1/sinA",
      "1/cotA"
    ],
    "correct": 0,
    "answer": "cosA",
    "solution": "a√b = (1 + cosA)/sinA, so a²b = (1 + cosA)²/sin²A = (1 + cosA)/(1 − cosA)\n(a²b − 1)/(a²b + 1) = [(1 + cosA) − (1 − cosA)] / [(1 + cosA) + (1 − cosA)]\n= 2cosA/2 = cosA",
    "exam": "CHSL - 17 Aug 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 513,
    "question": "If tan A = 3/4, find the value of the following expression: 6 sin A/(1 − sin A)",
    "options": [
      "18",
      "9",
      "24",
      "12"
    ],
    "correct": 1,
    "answer": "9",
    "solution": "tan A = 3/4 gives a 3-4-5 triangle, so sin A = 3/5\n6 × (3/5) = 18/5 and 1 − 3/5 = 2/5\nValue = (18/5) ÷ (2/5) = 9",
    "exam": "CHSL - 17 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 514,
    "question": "In a right-angled triangle PQR, PQ = 5 cm, QR = 13 cm and ∠P = 90°. Find the value of tan Q − tan R.",
    "options": [
      "5/14",
      "119/60",
      "60/119",
      "14/5"
    ],
    "correct": 1,
    "answer": "119/60",
    "solution": "PR = √(13² − 5²) = 12 cm\ntan Q = PR/PQ = 12/5, tan R = PQ/PR = 5/12\ntan Q − tan R = 12/5 − 5/12 = (144 − 25)/60 = 119/60",
    "exam": "CHSL - 17 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 515,
    "question": "Suhas, a tree, and an 11.25 m tall building are positioned such that their feet on the ground are collinear and the tree is located between Suhas and the building. The tree is located at a distance of 7.5 m from Suhas and at a distance of 45 m from the building. Further, the eyes of Suhas, the top of the tree, and the top of the building fall in one line, and the eyes of Suhas are at a height of 1.8 m from the ground. Find the height (in m) of the tree.",
    "options": [
      "3.00",
      "3.30",
      "3.15",
      "3.45"
    ],
    "correct": 2,
    "answer": "3.15",
    "solution": "Suhas to building = 7.5 + 45 = 52.5 m\nBuilding rises 11.25 − 1.8 = 9.45 m above eye level over 52.5 m\nAt 7.5 m the rise is 9.45 × 7.5/52.5 = 1.35 m\nTree height = 1.8 + 1.35 = 3.15 m",
    "exam": "CHSL - 17 Aug 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 516,
    "question": "If cosθ = 4/5, find the value of cotθ + tanθ.",
    "options": [
      "12/25",
      "25/12",
      "27/12",
      "12/27"
    ],
    "correct": 1,
    "answer": "25/12",
    "solution": "cosθ = 4/5, so sinθ = 3/5\ncotθ = 4/3, tanθ = 3/4\nSum = 4/3 + 3/4 = (16 + 9)/12 = 25/12",
    "exam": "CHSL - 17 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 517,
    "question": "If sinθ cosθ = 1/√3, then the value of (sin⁴θ + cos⁴θ) is:",
    "options": [
      "1",
      "5/3",
      "2/3",
      "1/3"
    ],
    "correct": 3,
    "answer": "1/3",
    "solution": "sin⁴θ + cos⁴θ = (sin²θ + cos²θ)² − 2sin²θcos²θ\n= 1 − 2 × (1/3)\n= 1/3",
    "exam": "CHSL - 17 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 518,
    "question": "Simplify the given expression: √((1 + cos P)/(1 − cos P))",
    "options": [
      "cosec P − cot P",
      "sec P − tan P",
      "sec P + tan P",
      "cosec P + cot P"
    ],
    "correct": 3,
    "answer": "cosec P + cot P",
    "solution": "Multiply inside by (1 + cos P)/(1 + cos P)\n= √((1 + cos P)²/sin²P) = (1 + cos P)/sin P\n= cosec P + cot P",
    "exam": "CHSL - 17 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 519,
    "question": "Find the value of tan(50° + θ) − cot(40° − θ).",
    "options": [
      "1/2",
      "−1",
      "0",
      "1"
    ],
    "correct": 2,
    "answer": "0",
    "solution": "(50° + θ) + (40° − θ) = 90°\nSo tan(50° + θ) = cot(40° − θ)\nDifference = 0",
    "exam": "CHSL - 17 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 520,
    "question": "What is the value of (1 − sin²A) cosec²A? Given A is an acute angle.",
    "options": [
      "cot²A",
      "cos²A",
      "tan²A",
      "sin²A"
    ],
    "correct": 0,
    "answer": "cot²A",
    "solution": "1 − sin²A = cos²A\ncos²A × cosec²A = cos²A/sin²A = cot²A",
    "exam": "CHSL - 17 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 521,
    "question": "If tan 15° = 2 − √3, then the value of tan 15° cot 75° + tan 75° cot 15° is:",
    "options": [
      "6",
      "10",
      "8",
      "14"
    ],
    "correct": 3,
    "answer": "14",
    "solution": "cot 75° = tan 15° and tan 75° = cot 15° = 2 + √3\nExpression = tan²15° + cot²15°\n= (2 − √3)² + (2 + √3)² = (7 − 4√3) + (7 + 4√3) = 14",
    "exam": "CHSL - 17 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 522,
    "question": "Tan of complementary of an angle is same as which of the angles?",
    "options": [
      "sin of that angle",
      "cot of that angle",
      "cos of that angle",
      "cosec of that angle"
    ],
    "correct": 1,
    "answer": "cot of that angle",
    "solution": "tan(90° − θ) = cot θ\nSo it equals the cot of that angle",
    "exam": "CHSL - 17 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 523,
    "question": "What is the value of (3/5)(sec²20° − cot²70°)?",
    "options": [
      "4/3",
      "5/3",
      "2/5",
      "3/5"
    ],
    "correct": 3,
    "answer": "3/5",
    "solution": "cot 70° = tan 20°\nsec²20° − tan²20° = 1\nValue = 3/5 × 1 = 3/5",
    "exam": "CHSL - 17 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 524,
    "question": "If sin⁴x + sin²x = 1, then what is the value of cot⁴x + cot²x?",
    "options": [
      "−2",
      "2",
      "−1",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "sin⁴x = 1 − sin²x = cos²x\ncot⁴x + cot²x = cot²x(cot²x + 1) = cot²x × cosec²x = cos²x/sin⁴x\n= cos²x/cos²x = 1",
    "exam": "CHSL - 17 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 525,
    "question": "If sec β + tan β = 2, then what is the value of cot β?",
    "options": [
      "5/3",
      "3/5",
      "4/3",
      "3/4"
    ],
    "correct": 2,
    "answer": "4/3",
    "solution": "sec²β − tan²β = 1, so sec β − tan β = 1/2\nSubtract: 2 tan β = 2 − 1/2 = 3/2, tan β = 3/4\ncot β = 4/3",
    "exam": "CHSL - 17 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 526,
    "question": "If sec A = 9/4, then what is the value of cot A?",
    "options": [
      "4/√65",
      "9/√65",
      "√65/9",
      "√65/4"
    ],
    "correct": 0,
    "answer": "4/√65",
    "solution": "cos A = 4/9, so the opposite side = √(81 − 16) = √65\ncot A = adjacent/opposite = 4/√65",
    "exam": "CHSL - 17 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 527,
    "question": "If sec x + cos x = 5/2, where x lies between 0° and 90°, then what is the value of sin²x?",
    "options": [
      "3/4",
      "1/2",
      "1",
      "1/4"
    ],
    "correct": 0,
    "answer": "3/4",
    "solution": "Let cos x = c: 1/c + c = 5/2, so 2c² − 5c + 2 = 0\nc = 1/2 or 2; cos x cannot be 2, so cos x = 1/2\nsin²x = 1 − 1/4 = 3/4",
    "exam": "CHSL - 17 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 528,
    "question": "What is the value of tan 10°.tan 25°.tan 45°.tan 65°.tan 80°?",
    "options": [
      "0",
      "2",
      "1",
      "√3"
    ],
    "correct": 2,
    "answer": "1",
    "solution": "tan θ × tan(90° − θ) = 1\ntan 10° tan 80° = 1, tan 25° tan 65° = 1\ntan 45° = 1, so the product = 1",
    "exam": "CHSL - 17 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 529,
    "question": "If sin θ = 5/13, then what is the value of (cos²θ − sin²θ)/(2 cos θ.sin θ)?",
    "options": [
      "115/126",
      "113/120",
      "117/136",
      "119/120"
    ],
    "correct": 3,
    "answer": "119/120",
    "solution": "cos θ = 12/13\nNumerator = (144 − 25)/169 = 119/169\nDenominator = 2 × 12 × 5/169 = 120/169\nValue = 119/120",
    "exam": "CHSL - 17 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 530,
    "question": "If sin α = 1/2 and sin β = 1/2, then what is the value of cos (α + β)? (0 degree < α, β < 90 degree)",
    "options": [
      "1/4",
      "1",
      "√3/2",
      "1/2"
    ],
    "correct": 3,
    "answer": "1/2",
    "solution": "α = β = 30°\ncos(α + β) = cos 60° = 1/2",
    "exam": "CHSL - 17 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 531,
    "question": "What is the value of (tan 10° tan 80° + tan 20° tan 70° + tan 30° tan 60° + tan 40° tan 50°)?",
    "options": [
      "4",
      "3",
      "5",
      "2"
    ],
    "correct": 0,
    "answer": "4",
    "solution": "tan θ × tan(90° − θ) = 1\nEach of the four products equals 1\nSum = 4",
    "exam": "CHSL - 17 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 532,
    "question": "If 3 cosec A = 7, then what is the value of cos A tan A?",
    "options": [
      "2√10/7",
      "3/7",
      "4/7",
      "√10/7"
    ],
    "correct": 1,
    "answer": "3/7",
    "solution": "cos A × tan A = sin A\ncosec A = 7/3, so sin A = 3/7",
    "exam": "CHSL - 17 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 533,
    "question": "If 2 sec²θ − 9 sec θ + 7 = 0, then what is the value of cos²θ + sec²θ?",
    "options": [
      "2",
      "3",
      "5",
      "1"
    ],
    "correct": 0,
    "answer": "2",
    "solution": "(2 sec θ − 7)(sec θ − 1) = 0, so sec θ = 1 or 7/2\nWith sec θ = 1 (the root that matches the options), cos θ = 1\ncos²θ + sec²θ = 1 + 1 = 2",
    "exam": "CHSL - 17 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 534,
    "question": "ΔPQR is a right angled triangle. ∠Q = 90 degree, PQ = 12 cm, QR = 5 cm. What is the value of cosec P + sec R?",
    "options": [
      "26/5",
      "13/5",
      "18/5",
      "14/5"
    ],
    "correct": 0,
    "answer": "26/5",
    "solution": "PR = √(144 + 25) = 13 cm\ncosec P = PR/QR = 13/5\nsec R = PR/QR = 13/5\nSum = 26/5",
    "exam": "CHSL - 20 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 535,
    "question": "If sec θ + tan θ = 3, then what is the value of sec θ − tan θ?",
    "options": [
      "1/3",
      "6",
      "1/6",
      "1/5"
    ],
    "correct": 0,
    "answer": "1/3",
    "solution": "sec²θ − tan²θ = 1\n(sec θ + tan θ)(sec θ − tan θ) = 1\nsec θ − tan θ = 1/3",
    "exam": "CHSL - 20 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 536,
    "question": "If cos3A = sin(A − 18°), where 3A is an acute angle, what is the value of A?",
    "options": [
      "110°",
      "108°",
      "54°",
      "27°"
    ],
    "correct": 3,
    "answer": "27°",
    "solution": "cos 3A = sin(90° − 3A)\n90° − 3A = A − 18°\n4A = 108°, A = 27°",
    "exam": "CHSL - 20 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 537,
    "question": "If cos θ = 9/13, then what is the value of cosec θ?",
    "options": [
      "13/√22",
      "13√22/44",
      "2√22/13",
      "√22/13"
    ],
    "correct": 1,
    "answer": "13√22/44",
    "solution": "sin θ = √(169 − 81)/13 = √88/13 = 2√22/13\ncosec θ = 13/(2√22) = 13√22/44",
    "exam": "CHSL - 20 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 538,
    "question": "If sin m + sin n = p, cos m + cos n = q, then find the value of sin m × sin n + cos m × cos n.",
    "options": [
      "p² + q² − 2",
      "(p² + q² − 2)/2",
      "p + q − pq",
      "p + q + pq"
    ],
    "correct": 1,
    "answer": "(p² + q² − 2)/2",
    "solution": "p² + q² = (sin²m + cos²m) + (sin²n + cos²n) + 2(sin m sin n + cos m cos n)\np² + q² = 2 + 2(sin m sin n + cos m cos n)\nRequired value = (p² + q² − 2)/2",
    "exam": "CHSL - 20 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 539,
    "question": "What is the value of (cot θ + cosec θ − 1)/(cot θ − cosec θ + 1)?",
    "options": [
      "2 sec θ",
      "2 cosec θ",
      "2 cot θ",
      "(cosec θ + cot θ)"
    ],
    "correct": 3,
    "answer": "(cosec θ + cot θ)",
    "solution": "Write 1 = cosec²θ − cot²θ in the numerator\nNumerator = (cosec θ + cot θ) − (cosec θ + cot θ)(cosec θ − cot θ)\n= (cosec θ + cot θ)(1 − cosec θ + cot θ)\nThis factor cancels with the denominator, leaving cosec θ + cot θ",
    "exam": "CHSL - 20 Mar 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 540,
    "question": "If sin (θ + 30°) = cos 5θ, then what is the value of θ?",
    "options": [
      "30 degree",
      "10 degree",
      "15 degree",
      "20 degree"
    ],
    "correct": 1,
    "answer": "10 degree",
    "solution": "sin A = cos B when A + B = 90°\n(θ + 30°) + 5θ = 90°\n6θ = 60°, θ = 10°",
    "exam": "CHSL - 20 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 541,
    "question": "If 3 tan θ = 4, then what is the value of 7 sin θ − 2 cos θ?",
    "options": [
      "12/5",
      "4",
      "22/5",
      "17/5"
    ],
    "correct": 2,
    "answer": "22/5",
    "solution": "tan θ = 4/3, so sin θ = 4/5 and cos θ = 3/5\n7 × 4/5 − 2 × 3/5 = 28/5 − 6/5\n= 22/5",
    "exam": "CHSL - 20 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 542,
    "question": "If 6 sec θ = 10, then find the value of (5 cosec θ − 3 cot θ)/(4 cos θ + 3 sin θ).",
    "options": [
      "2/3",
      "3/2",
      "5/6",
      "6/5"
    ],
    "correct": 2,
    "answer": "5/6",
    "solution": "sec θ = 5/3, so cos θ = 3/5, sin θ = 4/5\ncosec θ = 5/4, cot θ = 3/4\nNumerator = 25/4 − 9/4 = 4; denominator = 12/5 + 12/5 = 24/5\nValue = 4 × 5/24 = 5/6",
    "exam": "CHSL - 20 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 543,
    "question": "Find the value of secθ × √(1 − sin²θ).",
    "options": [
      "0",
      "2",
      "-1",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "√(1 − sin²θ) = cosθ\nsecθ × cosθ = 1",
    "exam": "CHSL - 20 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 544,
    "question": "If 3 tan θ = 5 sin θ, then what is the value of cos θ?",
    "options": [
      "4/3",
      "4/5",
      "3/5",
      "1/3"
    ],
    "correct": 2,
    "answer": "3/5",
    "solution": "3 sinθ/cosθ = 5 sinθ\nDivide by sinθ: 3/cosθ = 5\ncosθ = 3/5",
    "exam": "CHSL - 20 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 545,
    "question": "What is the value of sec60° + tan45° − sin²90°?",
    "options": [
      "2/√3",
      "1/√3",
      "1",
      "2"
    ],
    "correct": 3,
    "answer": "2",
    "solution": "sec60° = 2, tan45° = 1, sin²90° = 1\n2 + 1 − 1 = 2",
    "exam": "CHSL - 20 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 546,
    "question": "If sin θ + cos θ = √2, then find the value of cosec θ + cot θ.",
    "options": [
      "√2 − 1",
      "√2 + 5",
      "√3 − 1",
      "√2 + 1"
    ],
    "correct": 3,
    "answer": "√2 + 1",
    "solution": "sinθ + cosθ = √2 holds for θ = 45°\ncosec45° + cot45° = √2 + 1",
    "exam": "CHSL - 21 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 547,
    "question": "If cot (P + Q) = 0 and tan (P − Q) = 1/√3, then what is the value of ∠P and ∠Q? (0 degree < P, Q ≤ 90 degree)",
    "options": [
      "25 degree, 65 degree",
      "45 degree, 45 degree",
      "60 degree, 30 degree",
      "15 degree, 75 degree"
    ],
    "correct": 2,
    "answer": "60 degree, 30 degree",
    "solution": "cot(P + Q) = 0, so P + Q = 90°\ntan(P − Q) = 1/√3, so P − Q = 30°\nP = 60°, Q = 30°",
    "exam": "CHSL - 21 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 548,
    "question": "What is the value of (1 − tan²45°)/(1 + cos²90°)?",
    "options": [
      "0",
      "2",
      "1",
      "0.5"
    ],
    "correct": 0,
    "answer": "0",
    "solution": "tan45° = 1, cos90° = 0\n(1 − 1)/(1 + 0) = 0",
    "exam": "CHSL - 21 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 549,
    "question": "What is the value of cosec A (1 − cos A)(cosec A + cot A)?",
    "options": [
      "2",
      "1",
      "0",
      "3"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "cosecA + cotA = (1 + cosA)/sinA\n(1 − cosA)(1 + cosA) = sin²A\ncosecA × sin²A/sinA = cosecA × sinA = 1",
    "exam": "CHSL - 21 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 550,
    "question": "If sin A = 6/7, then what is the value of sec A?",
    "options": [
      "1/√13",
      "7/√13",
      "6/√13",
      "4/√13"
    ],
    "correct": 1,
    "answer": "7/√13",
    "solution": "cosA = √(1 − 36/49) = √13/7\nsecA = 7/√13",
    "exam": "CHSL - 21 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 551,
    "question": "If tan A = 3/7, then what is the value of cosec A?",
    "options": [
      "2√10/3",
      "7√10/20",
      "√58/3",
      "3/√58"
    ],
    "correct": 2,
    "answer": "√58/3",
    "solution": "Opposite = 3, adjacent = 7, hypotenuse = √(9 + 49) = √58\ncosecA = hypotenuse/opposite = √58/3",
    "exam": "CHSL - 21 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 552,
    "question": "What is the value of (tan θ − sec θ + 1)/(tan θ + sec θ − 1)?",
    "options": [
      "sec θ + tan θ",
      "(1 + sin θ)/cos θ",
      "2 sec θ",
      "cos θ/(1 + sin θ)"
    ],
    "correct": 3,
    "answer": "cos θ/(1 + sin θ)",
    "solution": "Known result: (tanθ + secθ − 1)/(tanθ − secθ + 1) = secθ + tanθ\nSo the given expression = 1/(secθ + tanθ)\n= cosθ/(1 + sinθ)",
    "exam": "CHSL - 21 Mar 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 553,
    "question": "What is the value of (cot 60° − cot 30°)/(1 + cot 60°·cot 30°)?",
    "options": [
      "1/√3",
      "√3",
      "−√3",
      "−1/√3"
    ],
    "correct": 3,
    "answer": "−1/√3",
    "solution": "cot60° = 1/√3, cot30° = √3\nNumerator = 1/√3 − √3 = −2/√3; denominator = 1 + 1 = 2\nValue = −1/√3",
    "exam": "CHSL - 21 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 554,
    "question": "If A = cot30°tan60° + cot60°tan30°, then what is the value of A?",
    "options": [
      "1/√3",
      "10/3",
      "10/√3",
      "1/3"
    ],
    "correct": 1,
    "answer": "10/3",
    "solution": "cot30° × tan60° = √3 × √3 = 3\ncot60° × tan30° = 1/√3 × 1/√3 = 1/3\nA = 3 + 1/3 = 10/3",
    "exam": "CHSL - 21 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 555,
    "question": "If tan θ + sin θ = A and tan θ − sin θ = B, then what is the value of A² − B²?",
    "options": [
      "tan θ sin θ",
      "4 cot θ",
      "4 tan θ sin θ",
      "2 tan θ sin θ"
    ],
    "correct": 2,
    "answer": "4 tan θ sin θ",
    "solution": "A² − B² = (A + B)(A − B)\n= (2tanθ)(2sinθ) = 4 tanθ sinθ",
    "exam": "CHSL - 21 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 556,
    "question": "ΔABC is a right angled triangle. ∠C = 90 degree, AB = 25 cm and BC = 20 cm. What is the value of sec A?",
    "options": [
      "5/3",
      "4/5",
      "4/3",
      "5/4"
    ],
    "correct": 0,
    "answer": "5/3",
    "solution": "AC = √(25² − 20²) = 15 cm\nsecA = hypotenuse/adjacent = AB/AC = 25/15 = 5/3",
    "exam": "CHSL - 21 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 557,
    "question": "The given expression is equal to:\n1 − tan²θ/sec²θ",
    "options": [
      "sin²θ cos²θ",
      "sin²θ cot²θ",
      "cot²θ cos²θ",
      "tan²θ cos²θ"
    ],
    "correct": 1,
    "answer": "sin²θ cot²θ",
    "solution": "tan²θ/sec²θ = sin²θ\n1 − sin²θ = cos²θ\nsin²θ cot²θ = sin²θ × cos²θ/sin²θ = cos²θ",
    "exam": "CHSL - 7 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 558,
    "question": "If α sin45° = β cosec30°, then α⁴/β⁴ is:",
    "options": [
      "4⁴",
      "3³",
      "2³",
      "4³"
    ],
    "correct": 3,
    "answer": "4³",
    "solution": "α/√2 = 2β, so α/β = 2√2\nα⁴/β⁴ = (2√2)⁴ = 64 = 4³",
    "exam": "CHSL - 7 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 559,
    "question": "Find the value of cot²B − cosec²B for 0 < B < 90°.",
    "options": [
      "1",
      "2",
      "−1",
      "−2"
    ],
    "correct": 2,
    "answer": "−1",
    "solution": "cosec²B − cot²B = 1\nSo cot²B − cosec²B = −1",
    "exam": "CHSL - 7 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 560,
    "question": "Find the value of sin60° sec30° + tan45° cos0° + sec60° sin30°.",
    "options": [
      "0",
      "3",
      "1",
      "2"
    ],
    "correct": 1,
    "answer": "3",
    "solution": "sin60° sec30° = (√3/2)(2/√3) = 1\ntan45° cos0° = 1 × 1 = 1\nsec60° sin30° = 2 × 1/2 = 1\nTotal = 3",
    "exam": "CHSL - 7 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 561,
    "question": "If sinθ·sin45° = sin30° and θ is an acute angle, then 2θ is equal to:",
    "options": [
      "45°",
      "0°",
      "30°",
      "90°"
    ],
    "correct": 3,
    "answer": "90°",
    "solution": "sinθ × 1/√2 = 1/2\nsinθ = 1/√2, so θ = 45°\n2θ = 90°",
    "exam": "CHSL - 7 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 562,
    "question": "In ΔOPQ, right-angled at P, OP = 7 cm and OQ − PQ = 1 cm. Determine the values of sin Q + cos Q.",
    "options": [
      "13/25",
      "21/25",
      "31/25",
      "33/25"
    ],
    "correct": 2,
    "answer": "31/25",
    "solution": "OQ² − PQ² = 49 and OQ − PQ = 1, so OQ + PQ = 49\nOQ = 25, PQ = 24\nsin Q = 7/25, cos Q = 24/25\nSum = 31/25",
    "exam": "CHSL - 7 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 563,
    "question": "What is the value of the given expression?\n2 secA/(sec²A − 1)",
    "options": [
      "2 cos A cot A",
      "2 cosec A cot A",
      "2 cos A sin A",
      "2 cosec A tan A"
    ],
    "correct": 1,
    "answer": "2 cosec A cot A",
    "solution": "sec²A − 1 = tan²A\n2 secA/tan²A = 2 × (1/cosA) × (cos²A/sin²A) = 2 cosA/sin²A\n= 2 cosec A cot A",
    "exam": "CHSL - 7 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 564,
    "question": "The given expression cos²A/(1 + sinA) = ?",
    "options": [
      "cos A",
      "1 − sin A",
      "1 + cos A",
      "sin A"
    ],
    "correct": 1,
    "answer": "1 − sin A",
    "solution": "cos²A = 1 − sin²A = (1 − sinA)(1 + sinA)\nDivide by (1 + sinA): 1 − sinA",
    "exam": "CHSL - 7 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 565,
    "question": "What is the value of sin²30° + sin²40° + sin²45° + sin²55° + sin²35° + sin²45° + sin²50° + sin²60°?",
    "options": [
      "2",
      "4",
      "1",
      "3"
    ],
    "correct": 1,
    "answer": "4",
    "solution": "sin²θ + sin²(90° − θ) = 1\nPairs: (30, 60), (40, 50), (45, 45), (35, 55)\nSum = 4 × 1 = 4",
    "exam": "CHSL - 7 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 566,
    "question": "Simplify the given expression.\n(sin²32° + sin²58°)/(cos²32° + cos²58°) + sin²53° + cos53° sin37°",
    "options": [
      "2",
      "−1",
      "−2",
      "1"
    ],
    "correct": 0,
    "answer": "2",
    "solution": "sin²32° + sin²58° = 1 and cos²32° + cos²58° = 1, so the fraction = 1\nsin37° = cos53°, so sin²53° + cos²53° = 1\nTotal = 2",
    "exam": "CHSL - 7 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 567,
    "question": "A vertical pillar 42 cm long casts a 35 cm long shadow. At the same time, a tower casts a shadow 25 m long. Find the height of the tower.",
    "options": [
      "28 m",
      "35 m",
      "32 m",
      "30 m"
    ],
    "correct": 3,
    "answer": "30 m",
    "solution": "Height/shadow is the same at the same time\nh/25 = 42/35\nh = 30 m",
    "exam": "CHSL - 7 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 568,
    "question": "The value of 1/sinθ − cot²θ/(1 + cosecθ) is:",
    "options": [
      "2",
      "1",
      "−1",
      "0"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "cot²θ = cosec²θ − 1 = (cosecθ − 1)(cosecθ + 1)\ncot²θ/(1 + cosecθ) = cosecθ − 1\ncosecθ − (cosecθ − 1) = 1",
    "exam": "CHSL - 7 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 569,
    "question": "The value of sin58°/cos32° + (sin55° sec35°)/(tan5° tan45° tan85°) is equal to:",
    "options": [
      "2",
      "1",
      "0",
      "3"
    ],
    "correct": 0,
    "answer": "2",
    "solution": "sin58° = cos32°, so the first term = 1\nsin55° = cos35°, so sin55° sec35° = 1\ntan5° tan85° = 1 and tan45° = 1\nTotal = 1 + 1 = 2",
    "exam": "CHSL - 7 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 570,
    "question": "If secθ = 2 4/23, find the value of tan²θ.",
    "options": [
      "2 16/529",
      "1 200/529",
      "3 384/529",
      "3 177/529"
    ],
    "correct": 2,
    "answer": "3 384/529",
    "solution": "secθ = 50/23\ntan²θ = sec²θ − 1 = 2500/529 − 1 = 1971/529\n= 3 384/529",
    "exam": "CHSL - 8 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 571,
    "question": "The value of cos65°/sin25° + cos55°/sin35° − tan50° cot50° is equal to:",
    "options": [
      "2",
      "0",
      "−1",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "cos65° = sin25° and cos55° = sin35°, so each fraction = 1\ntan50° cot50° = 1\n1 + 1 − 1 = 1",
    "exam": "CHSL - 8 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 572,
    "question": "Find the value of (cos²25° − sin²65°)/(cos²25° + sin²65°).",
    "options": [
      "1/2",
      "1",
      "−1",
      "0"
    ],
    "correct": 3,
    "answer": "0",
    "solution": "sin65° = cos25°\nNumerator = cos²25° − cos²25° = 0\nValue = 0",
    "exam": "CHSL - 8 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 573,
    "question": "Simplify the given expression: (cot³A − 1)/(cotA − 1) = ?",
    "options": [
      "cosec²A − cotA",
      "cosec²A + cotA",
      "cot²A + cosecA",
      "cot²A − cosecA"
    ],
    "correct": 1,
    "answer": "cosec²A + cotA",
    "solution": "a³ − 1 = (a − 1)(a² + a + 1)\nSo the expression = cot²A + cotA + 1\nSince 1 + cot²A = cosec²A, it equals cosec²A + cotA",
    "exam": "CHSL - 8 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 574,
    "question": "If tanθ + secθ = a, then what is secθ equal to?",
    "options": [
      "(a + 1)/(2a²)",
      "(a − 1)/(2a²)",
      "(a² − 1)/(2a)",
      "(a² + 1)/(2a)"
    ],
    "correct": 3,
    "answer": "(a² + 1)/(2a)",
    "solution": "sec²θ − tan²θ = 1, so secθ − tanθ = 1/a\nAdd: 2secθ = a + 1/a\nsecθ = (a² + 1)/(2a)",
    "exam": "CHSL - 8 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 575,
    "question": "If θ is an acute angle and cosθ = 11/17, what is the value of tanθ?",
    "options": [
      "4√10/11",
      "13/11",
      "2√42/11",
      "2√42/17"
    ],
    "correct": 2,
    "answer": "2√42/11",
    "solution": "Opposite side = √(17² − 11²) = √168 = 2√42\ntanθ = 2√42/11",
    "exam": "CHSL - 8 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 576,
    "question": "If sinθ = 5/6, the value of cotθ.sinθ.cosθ is ______.",
    "options": [
      "6/5",
      "25/36",
      "5/6",
      "11/36"
    ],
    "correct": 3,
    "answer": "11/36",
    "solution": "cotθ × sinθ = cosθ, so the expression = cos²θ\ncos²θ = 1 − 25/36 = 11/36",
    "exam": "CHSL - 8 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 577,
    "question": "Find the value of cosA/(1 + sinA) + (1 + sinA)/cosA + 2.",
    "options": [
      "1 + 2secA",
      "2 − secA",
      "2 + secA",
      "2(1 + secA)"
    ],
    "correct": 3,
    "answer": "2(1 + secA)",
    "solution": "Sum of first two terms = [cos²A + (1 + sinA)²] ÷ [cosA(1 + sinA)]\nNumerator = cos²A + sin²A + 1 + 2sinA = 2(1 + sinA)\nSo the sum = 2/cosA = 2secA\nAdding 2 gives 2(1 + secA)",
    "exam": "CHSL - 8 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 578,
    "question": "If θ is an acute angle and sinθ = 13/19, what is the value of cosθ?",
    "options": [
      "6/19",
      "10√2/19",
      "14/19",
      "8√3/19"
    ],
    "correct": 3,
    "answer": "8√3/19",
    "solution": "Adjacent side = √(19² − 13²) = √192 = 8√3\ncosθ = 8√3/19",
    "exam": "CHSL - 8 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 579,
    "question": "The value of sec54°/cosec36° + tan70°/cot20° − 2tan45° is equal to:",
    "options": [
      "2",
      "0",
      "1",
      "3"
    ],
    "correct": 1,
    "answer": "0",
    "solution": "sec54° = cosec36° and tan70° = cot20° (complementary angles)\nValue = 1 + 1 − 2 × 1 = 0",
    "exam": "CHSL - 8 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 580,
    "question": "If secA = 17/15, then what is the value of cotA?",
    "options": [
      "15/21",
      "15/7",
      "8/15",
      "15/8"
    ],
    "correct": 3,
    "answer": "15/8",
    "solution": "cosA = 15/17, so opposite side = √(17² − 15²) = 8\ncotA = 15/8",
    "exam": "CHSL - 8 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 581,
    "question": "If (sinθ − cosθ)/(sinθ + cosθ) = 4/5, then the value of cosec²θ/(2 − cosec²θ) is:",
    "options": [
      "16/25",
      "40/41",
      "41/40",
      "31/30"
    ],
    "correct": 2,
    "answer": "41/40",
    "solution": "Divide by cosθ: (tanθ − 1)/(tanθ + 1) = 4/5, so tanθ = 9\ncosec²θ = 1 + cot²θ = 1 + 1/81 = 82/81\nValue = (82/81) ÷ (80/81) = 41/40",
    "exam": "CHSL - 9 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 582,
    "question": "△PQR is right angled at Q. If PQ = 12 cm, PR = 13 cm, find tanP + cotR.",
    "options": [
      "9/10",
      "0",
      "10/12",
      "12/10"
    ],
    "correct": 2,
    "answer": "10/12",
    "solution": "QR = √(13² − 12²) = 5 cm\ntanP = QR/PQ = 5/12 and cotR = QR/PQ = 5/12\nSum = 10/12",
    "exam": "CHSL - 9 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 583,
    "question": "If tanA = 1/2 and tanB = 1/3, then the value of A + B is:",
    "options": [
      "60°",
      "15°",
      "30°",
      "45°"
    ],
    "correct": 3,
    "answer": "45°",
    "solution": "tan(A + B) = (1/2 + 1/3) ÷ (1 − 1/6)\n= (5/6) ÷ (5/6) = 1\nA + B = 45°",
    "exam": "CHSL - 9 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 584,
    "question": "The given expression is equal to: (sin⁴A + cos⁴A)/(1 − 2sin²A cos²A)",
    "options": [
      "1",
      "−1",
      "0",
      "2"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "sin⁴A + cos⁴A = (sin²A + cos²A)² − 2sin²A cos²A = 1 − 2sin²A cos²A\nSo the expression = 1",
    "exam": "CHSL - 9 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 585,
    "question": "If cotA = 5/12, find the value of the following expression: 5(1 − cos²A)/[6(1 − sin²A)]",
    "options": [
      "144/5",
      "24/25",
      "144/25",
      "24/5"
    ],
    "correct": 3,
    "answer": "24/5",
    "solution": "Expression = 5sin²A/(6cos²A) = (5/6) tan²A\ntanA = 12/5, so tan²A = 144/25\nValue = 5/6 × 144/25 = 24/5",
    "exam": "CHSL - 9 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 586,
    "question": "In a right-angled triangle XYZ, if X = 60° and Y = 30°, then find the value of sin(X − Y).",
    "options": [
      "3/5",
      "1/2",
      "3/4",
      "2/3"
    ],
    "correct": 1,
    "answer": "1/2",
    "solution": "X − Y = 60° − 30° = 30°\nsin30° = 1/2",
    "exam": "CHSL - 9 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 587,
    "question": "cos 2θ = ________.",
    "options": [
      "1 − 2cos²θ",
      "2cos²θ − 1",
      "2sin²θ − 1",
      "1 − sin²θ"
    ],
    "correct": 1,
    "answer": "2cos²θ − 1",
    "solution": "cos 2θ = cos²θ − sin²θ.\nReplace sin²θ by 1 − cos²θ: cos 2θ = 2cos²θ − 1.",
    "exam": "CHSL - 9 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 588,
    "question": "If tan θ = 3/4, find the value of the expression (1 + sin θ)/(1 − sin θ).",
    "options": [
      "4",
      "3",
      "8",
      "5"
    ],
    "correct": 0,
    "answer": "4",
    "solution": "tan θ = 3/4 gives a 3-4-5 triangle, so sin θ = 3/5.\n(1 + 3/5)/(1 − 3/5) = (8/5)/(2/5) = 4.",
    "exam": "CHSL - 9 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 589,
    "question": "Simplify the following:\n7(cot 11° cot 13° cot 19° cot 29° cot 61° cot 71° cot 77° cot 79°)",
    "options": [
      "7",
      "−7",
      "−1",
      "1"
    ],
    "correct": 0,
    "answer": "7",
    "solution": "cot(90° − θ) = tan θ, and tan θ × cot θ = 1.\nPairs (11°, 79°), (13°, 77°), (19°, 71°), (29°, 61°) each give 1.\nValue = 7 × 1 = 7.",
    "exam": "CHSL - 9 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 590,
    "question": "If tan θ = 8/15, then the value of √((1 − sin θ)/(1 + sin θ)) is:",
    "options": [
      "1/5",
      "3/5",
      "2/5",
      "4/5"
    ],
    "correct": 1,
    "answer": "3/5",
    "solution": "tan θ = 8/15 gives an 8-15-17 triangle, so sin θ = 8/17.\n(1 − 8/17)/(1 + 8/17) = 9/25.\n√(9/25) = 3/5.",
    "exam": "CHSL - 9 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 591,
    "question": "Subhas, a 3.15 m tall tree, and an 11.25 m tall building are positioned such that their feet on the ground are collinear and the tree is located between Subhas and the building. The tree is located at a distance of 7.5 m from Subhas and at a distance of 45 m from the building. Further, the eyes of Subhas, the top of the tree, and the top of the building fall in one line. Find the height (in m) from the ground at which Subhas' eyes are situated.",
    "options": [
      "1.75",
      "1.8",
      "1.6",
      "1.5"
    ],
    "correct": 1,
    "answer": "1.8",
    "solution": "The line through the tree top and building top rises 11.25 − 3.15 = 8.1 m over 45 m, i.e. 0.18 m per metre.\nFrom the tree back to Subhas (7.5 m) it drops 0.18 × 7.5 = 1.35 m.\nEye height = 3.15 − 1.35 = 1.8 m.",
    "exam": "CHSL - 9 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 592,
    "question": "If θ is an acute angle and cos θ = 39/89, what is the value of sin θ?",
    "options": [
      "49/89",
      "79/89",
      "80/89",
      "50/89"
    ],
    "correct": 2,
    "answer": "80/89",
    "solution": "sin θ = √(89² − 39²)/89.\n89² − 39² = (89 − 39)(89 + 39) = 50 × 128 = 6400.\nsin θ = 80/89.",
    "exam": "CHSL - 9 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 593,
    "question": "If tan θ · tan 2θ = 1, then the value of cot 5θ is:",
    "options": [
      "−1",
      "1",
      "−√3",
      "√3"
    ],
    "correct": 2,
    "answer": "−√3",
    "solution": "tan θ · tan 2θ = 1 means θ + 2θ = 90°, so θ = 30°.\ncot 5θ = cot 150° = −cot 30° = −√3.",
    "exam": "CHSL - 9 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 594,
    "question": "If sec θ + tan θ = 5, then what is the value of sec θ − tan θ?",
    "options": [
      "1/5",
      "1/3",
      "1/6",
      "1/2"
    ],
    "correct": 0,
    "answer": "1/5",
    "solution": "sec²θ − tan²θ = 1, so (sec θ + tan θ)(sec θ − tan θ) = 1.\nsec θ − tan θ = 1/5.",
    "exam": "CHSL - 9 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 595,
    "question": "What is the value of ((1 + sec²A)/(1 + cos²A)) × ((1 + sin²A)/(1 + cosec²A))?",
    "options": [
      "cos²A",
      "cosec²A",
      "sec²A",
      "tan²A"
    ],
    "correct": 3,
    "answer": "tan²A",
    "solution": "(1 + sec²A)/(1 + cos²A) = ((cos²A + 1)/cos²A)/(1 + cos²A) = sec²A.\nSimilarly (1 + sin²A)/(1 + cosec²A) = sin²A.\nProduct = sin²A/cos²A = tan²A.",
    "exam": "CHSL - 9 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 596,
    "question": "If cot y = 12/5, then what is the value of cos²y?",
    "options": [
      "72/143",
      "72/91",
      "144/169",
      "84/143"
    ],
    "correct": 2,
    "answer": "144/169",
    "solution": "cot y = 12/5 gives a 5-12-13 triangle, so cos y = 12/13.\ncos²y = 144/169.",
    "exam": "CHSL - 9 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 597,
    "question": "What is the value of (tan A − sin A)/(tan A + sin A)?",
    "options": [
      "1",
      "(sec A + 1)/(sec A − 1)",
      "(sec A − 1)/(sec A + 1)",
      "sec A"
    ],
    "correct": 2,
    "answer": "(sec A − 1)/(sec A + 1)",
    "solution": "Divide numerator and denominator by sin A.\n(1/cos A − 1)/(1/cos A + 1) = (sec A − 1)/(sec A + 1).",
    "exam": "CHSL - 9 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 598,
    "question": "If cos B = 5/9, then what is the value of cosec B?",
    "options": [
      "9/(2√14)",
      "9/√14",
      "4/√14",
      "5/√14"
    ],
    "correct": 0,
    "answer": "9/(2√14)",
    "solution": "sin B = √(81 − 25)/9 = √56/9 = 2√14/9.\ncosec B = 9/(2√14).",
    "exam": "CHSL - 9 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 599,
    "question": "What is √(1 − sin A)/√(1 + sin A)?",
    "options": [
      "sec²A",
      "sec A + tan A",
      "tan²A",
      "sec A − tan A"
    ],
    "correct": 3,
    "answer": "sec A − tan A",
    "solution": "Multiply inside by (1 − sin A)/(1 − sin A): √((1 − sin A)²/cos²A).\n= (1 − sin A)/cos A = sec A − tan A.",
    "exam": "CHSL - 9 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 600,
    "question": "If tan x = 10/17, then what is the value of sin x?",
    "options": [
      "17/√389",
      "7/√389",
      "10/√389",
      "9/√389"
    ],
    "correct": 2,
    "answer": "10/√389",
    "solution": "Hypotenuse = √(10² + 17²) = √389.\nsin x = 10/√389.",
    "exam": "CHSL - 9 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 601,
    "question": "What is the value of (1 + tan θ − sec θ)(1 + cot θ + cosec θ)?",
    "options": [
      "−1",
      "0",
      "1",
      "2"
    ],
    "correct": 3,
    "answer": "2",
    "solution": "Write in sin and cos: ((cos θ + sin θ − 1)/cos θ) × ((sin θ + cos θ + 1)/sin θ).\nNumerator = (sin θ + cos θ)² − 1 = 2 sin θ cos θ.\nValue = 2 sin θ cos θ/(sin θ cos θ) = 2.",
    "exam": "CHSL - 9 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 602,
    "question": "What is the value of sin²21° + sin²69°?",
    "options": [
      "0",
      "2",
      "0.5",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "sin 69° = cos 21°.\nsin²21° + cos²21° = 1.",
    "exam": "CHSL - 9 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 603,
    "question": "If sin B − cos A = 0, then what is the value of A + B?",
    "options": [
      "90 degree",
      "45 degree",
      "60 degree",
      "0 degree"
    ],
    "correct": 0,
    "answer": "90 degree",
    "solution": "sin B = cos A = sin(90° − A)\nSo B = 90° − A, giving A + B = 90°",
    "exam": "CHSL - 9 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 604,
    "question": "If tan F = 15/8, then what is the value of sin F + cos F?",
    "options": [
      "21/17",
      "22/17",
      "23/17",
      "20/17"
    ],
    "correct": 2,
    "answer": "23/17",
    "solution": "Hypotenuse = √(15² + 8²) = 17\nsin F = 15/17, cos F = 8/17\nsin F + cos F = 23/17",
    "exam": "CHSL - 9 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 605,
    "question": "ΔPQR is a right angled triangle. ∠Q = 90 degree, PQ = 12 cm, QR = 5 cm. What is the value of cot P − tan R?",
    "options": [
      "5/24",
      "5/6",
      "5/13",
      "0"
    ],
    "correct": 3,
    "answer": "0",
    "solution": "cot P = PQ/QR = 12/5\ntan R = PQ/QR = 12/5\ncot P − tan R = 0",
    "exam": "CHSL - 9 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 606,
    "question": "Simplify: cosecθ(1 − cosθ)(cosecθ + cotθ)",
    "options": [
      "−1",
      "sinθ",
      "cosθ",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "cosecθ + cotθ = (1 + cosθ)/sinθ\n(1 − cosθ)(1 + cosθ) = sin²θ\nExpression = cosecθ × sin²θ/sinθ = cosecθ × sinθ = 1",
    "exam": "CGL - 10 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 607,
    "question": "Simplify: (sin x − cos x)²/(1 − sin x cos x)",
    "options": [
      "(1 − 2 sin x cos x)/(1 − sin x cos x)",
      "(1 + 2 sin x cos x)/(1 − sin x cos x)",
      "(2 − sin x cos x)/(1 − sin x cos x)",
      "(3 − 2 sin x cos x)/(1 − sin x cos x)"
    ],
    "correct": 0,
    "answer": "(1 − 2 sin x cos x)/(1 − sin x cos x)",
    "solution": "(sin x − cos x)² = sin²x + cos²x − 2 sin x cos x = 1 − 2 sin x cos x\nSo the expression = (1 − 2 sin x cos x)/(1 − sin x cos x)",
    "exam": "CGL - 10 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 608,
    "question": "If M = √((1 + cosA)/(1 − cosA)) − cosecA − cotA, and A is an acute angle, then value of M is",
    "options": [
      "1",
      "0",
      "2",
      "−1"
    ],
    "correct": 1,
    "answer": "0",
    "solution": "√((1 + cosA)/(1 − cosA)) = (1 + cosA)/sinA = cosecA + cotA\nM = cosecA + cotA − cosecA − cotA = 0",
    "exam": "CGL - 10 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 609,
    "question": "What is the value of the following expression? tanA × [(secA + tanA)/(cosecA − cotA)]",
    "options": [
      "(1 − sinA)/(1 + cosA)",
      "(1 + cosA)/(1 − sinA)",
      "(1 + sinA)/(1 − cosA)",
      "(1 − cosA)/(1 + sinA)"
    ],
    "correct": 1,
    "answer": "(1 + cosA)/(1 − sinA)",
    "solution": "secA + tanA = (1 + sinA)/cosA; cosecA − cotA = (1 − cosA)/sinA\nExpression = sin²A(1 + sinA)/[cos²A(1 − cosA)]\n= (1 − cosA)(1 + cosA)(1 + sinA)/[(1 − sinA)(1 + sinA)(1 − cosA)]\n= (1 + cosA)/(1 − sinA)",
    "exam": "CGL - 10 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 610,
    "question": "Points A and B are on the same side of a tower. The angles of elevation of the top of the tower from A and B are 45° and 60° respectively. The distance between A and B is approximately 40 m. Find the height of the tower. (Take √3 = 1.732)",
    "options": [
      "99 m",
      "95 m",
      "85 m",
      "90 m"
    ],
    "correct": 1,
    "answer": "95 m",
    "solution": "Let height = h. Distance of A = h (tan 45° = 1); distance of B = h/√3\nh − h/√3 = 40 → h(1 − 0.577) = 40\nh = 40 ÷ 0.4226 ≈ 94.6 ≈ 95 m",
    "exam": "CGL - 10 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 611,
    "question": "What is the value of (8cos²30° + 4sin²45° − 3cosec²60°) / (2tan²60° − 6cosec30°)?",
    "options": [
      "0",
      "−2/3",
      "1",
      "2/3"
    ],
    "correct": 1,
    "answer": "−2/3",
    "solution": "Numerator = 8 × 3/4 + 4 × 1/2 − 3 × 4/3 = 6 + 2 − 4 = 4\nDenominator = 2 × 3 − 6 × 2 = 6 − 12 = −6\nValue = 4/(−6) = −2/3",
    "exam": "CGL - 10 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 612,
    "question": "If tan A = m and A is an acute angle, what is the value of cos A?",
    "options": [
      "m/√(1 + m²)",
      "1/√(1 + m²)",
      "√(1 + m²)",
      "(1 − m)/√(1 + m²)"
    ],
    "correct": 1,
    "answer": "1/√(1 + m²)",
    "solution": "sec²A = 1 + tan²A = 1 + m²\nsec A = √(1 + m²) (A acute)\ncos A = 1/√(1 + m²)",
    "exam": "CGL - 10 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 613,
    "question": "Evaluate: sin²25° + sin²65°",
    "options": [
      "√3/2",
      "0",
      "2",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "sin 65° = cos 25°\nsin²25° + cos²25° = 1",
    "exam": "CGL - 10 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 614,
    "question": "A man standing on the roof of a 40 m high building observes the angles of depression of the top and the foot of a nearby pole as 30° and 45° respectively. Find the height of the pole.",
    "options": [
      "30/√3 m",
      "40 − 40/√3 m",
      "40/√3 m",
      "40 − 30/√3 m"
    ],
    "correct": 1,
    "answer": "40 − 40/√3 m",
    "solution": "Angle 45° to the foot: horizontal distance = 40 m\nAngle 30° to the top: height difference = 40 tan 30° = 40/√3 m\nPole height = 40 − 40/√3 m",
    "exam": "CGL - 10 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 615,
    "question": "If 3sinθ − 4cosθ = 0, where 0° < θ < 90°, find the value of (3sinθ + cosθ)/(3sinθ + 2cosθ).",
    "options": [
      "6/5",
      "18/5",
      "5/6",
      "5/18"
    ],
    "correct": 2,
    "answer": "5/6",
    "solution": "tanθ = 4/3\nDivide by cosθ: (3tanθ + 1)/(3tanθ + 2)\n= (4 + 1)/(4 + 2) = 5/6",
    "exam": "CGL - 10 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 616,
    "question": "Evaluate: (4/3)cot²30° + 3sin²60° − 2cosec²60° − (3/4)tan²30°",
    "options": [
      "8/3",
      "14/3",
      "4/3",
      "10/3"
    ],
    "correct": 3,
    "answer": "10/3",
    "solution": "(4/3)(3) = 4; 3(3/4) = 9/4\n2(4/3) = 8/3; (3/4)(1/3) = 1/4\n4 + 9/4 − 8/3 − 1/4 = 6 − 8/3 = 10/3",
    "exam": "CGL - 10 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 617,
    "question": "In a triangle ABC, right-angled at B, if tanA = 1/3, then find the value of sinA(cosC + cosA)/[cosC(sinC − sinA)].",
    "options": [
      "−2",
      "1/2",
      "2",
      "−1/2"
    ],
    "correct": 2,
    "answer": "2",
    "solution": "A + C = 90°, so cosC = sinA and sinC = cosA.\nExpression = sinA(sinA + cosA)/[sinA(cosA − sinA)] = (tanA + 1)/(1 − tanA)\n= (4/3)/(2/3) = 2",
    "exam": "CGL - 10 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 618,
    "question": "Two ships are sailing in the sea on either side of a lighthouse. The angles of depression of the two ships from the top of the lighthouse are 30° and 45° respectively. If the distance between the two ships is 100(1 + √3) m, find the height of the lighthouse.",
    "options": [
      "100 m",
      "200 m",
      "300 m",
      "500 m"
    ],
    "correct": 0,
    "answer": "100 m",
    "solution": "Distances from the base: h√3 (30°) and h (45°)\nOn opposite sides: h√3 + h = 100(1 + √3)\nh = 100 m",
    "exam": "CGL - 10 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 619,
    "question": "If triangle ABC is a right angled isosceles triangle, right angled at B, then find the value of [sin(A − C) + sin(A + C) − 2 sinB]/[cotA + cotB + cotC].",
    "options": [
      "1/2",
      "−1/2",
      "3/2",
      "0"
    ],
    "correct": 1,
    "answer": "−1/2",
    "solution": "A = C = 45°, B = 90°\nNumerator = sin0° + sin90° − 2 sin90° = 0 + 1 − 2 = −1\nDenominator = 1 + 0 + 1 = 2\nValue = −1/2",
    "exam": "CGL - 12 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 620,
    "question": "The value of sin²θ + cos²θ − (sec²θ − tan²θ) + tanθ cosθ − sinθ is",
    "options": [
      "0",
      "4 sinθ cosθ",
      "−1",
      "sec²θ"
    ],
    "correct": 0,
    "answer": "0",
    "solution": "sin²θ + cos²θ = 1 and sec²θ − tan²θ = 1\ntanθ cosθ = sinθ\nValue = 1 − 1 + sinθ − sinθ = 0",
    "exam": "CGL - 12 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 621,
    "question": "In a right-angled triangle ABC, right-angled at B, if tanA = 1/√3, the value of (sinA cosC + cosA sinC) is:",
    "options": [
      "1",
      "3/4",
      "1/2",
      "1/4"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "sinA cosC + cosA sinC = sin(A + C)\nA + C = 90°, so the value = sin90° = 1",
    "exam": "CGL - 12 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 622,
    "question": "If a right triangle is right angled at A and AC = 6, BC = 10, find the value of tanB × tanC.",
    "options": [
      "1",
      "4/5",
      "3/5",
      "1/2"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "AB = √(100 − 36) = 8\ntanB = 6/8, tanC = 8/6\ntanB × tanC = 1",
    "exam": "CGL - 12 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 623,
    "question": "A ladder 20 m long makes an angle of 60° with the ground. Find the distance of its foot from the wall.",
    "options": [
      "8 m",
      "13 m",
      "10 m",
      "12 m"
    ],
    "correct": 2,
    "answer": "10 m",
    "solution": "Distance of foot = ladder × cos 60°\n= 20 × 1/2 = 10 m",
    "exam": "CGL - 12 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 624,
    "question": "If cosec θ − cot θ = p, then find the value of (p² − 1)/(p² + 1).",
    "options": [
      "cos θ",
      "sin θ",
      "−cos θ",
      "−sin θ"
    ],
    "correct": 2,
    "answer": "−cos θ",
    "solution": "cosec θ + cot θ = 1/p\nSo cosec θ = (p + 1/p)/2 and cot θ = (1/p − p)/2\n(p² − 1)/(p² + 1) = (p − 1/p)/(p + 1/p) = −cot θ/cosec θ\n= −cos θ",
    "exam": "CGL - 12 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 625,
    "question": "For an acute angle θ, solve: tan(θ + 24°) = cot(θ − 12°).",
    "options": [
      "36°",
      "33°",
      "39°",
      "42°"
    ],
    "correct": 2,
    "answer": "39°",
    "solution": "tan A = cot B means A + B = 90°\n(θ + 24°) + (θ − 12°) = 90°\n2θ = 78° → θ = 39°",
    "exam": "CGL - 12 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 626,
    "question": "In a right triangle XYZ with ∠Y = 90°, if ∠X = 2∠Z, find cos X.",
    "options": [
      "1/2",
      "√3/2",
      "1/√2",
      "√3"
    ],
    "correct": 0,
    "answer": "1/2",
    "solution": "∠X + ∠Z = 90° and ∠X = 2∠Z\n3∠Z = 90° → ∠Z = 30°, ∠X = 60°\ncos 60° = 1/2",
    "exam": "CGL - 12 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 627,
    "question": "If secA = 13/12, find tanA.",
    "options": [
      "5/12",
      "7/12",
      "17/2",
      "19/18"
    ],
    "correct": 0,
    "answer": "5/12",
    "solution": "tan²A = sec²A − 1 = 169/144 − 1 = 25/144\ntanA = 5/12",
    "exam": "CGL - 12 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 628,
    "question": "If sinA + cosA = 4/3, find the value of tanA + cotA.",
    "options": [
      "5/4",
      "7/18",
      "4/5",
      "18/7"
    ],
    "correct": 3,
    "answer": "18/7",
    "solution": "Square: 1 + 2sinA cosA = 16/9 → sinA cosA = 7/18\ntanA + cotA = 1/(sinA cosA) = 18/7",
    "exam": "CGL - 12 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 629,
    "question": "If tan θ = 3/4, find the value of (1 + sin θ)(1 − sin θ).",
    "options": [
      "7/25",
      "9/25",
      "16/25",
      "1"
    ],
    "correct": 2,
    "answer": "16/25",
    "solution": "(1 + sin θ)(1 − sin θ) = 1 − sin²θ = cos²θ\ntan θ = 3/4 → cos θ = 4/5\ncos²θ = 16/25",
    "exam": "CGL - 12 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 630,
    "question": "Two ships on the same side of a lighthouse observe its top at angles of elevation of 30° and 45°. The height of the lighthouse is 80 m. Find the approximate distance between the ships. (Take √3 = 1.732)",
    "options": [
      "59 m",
      "49 m",
      "50 m",
      "63 m"
    ],
    "correct": 0,
    "answer": "59 m",
    "solution": "Distance at 45° = 80 m; distance at 30° = 80√3 m\nGap = 80(√3 − 1) = 80 × 0.732\n≈ 58.56 ≈ 59 m",
    "exam": "CGL - 12 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 631,
    "question": "What is 5π/4 radians in degrees?",
    "options": [
      "225°",
      "180°",
      "240°",
      "360°"
    ],
    "correct": 0,
    "answer": "225°",
    "solution": "π radians = 180°\n5π/4 = 5 × 180°/4 = 225°",
    "exam": "CGL - 12 Sep 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 632,
    "question": "If tan(90° − A) = √3, what is sin A?",
    "options": [
      "1/2",
      "√3/2",
      "√2/2",
      "3/4"
    ],
    "correct": 0,
    "answer": "1/2",
    "solution": "tan(90° − A) = cot A = √3\nA = 30°\nsin 30° = 1/2",
    "exam": "CGL - 12 Sep 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 633,
    "question": "If sec A = 13/5 and A is acute, find sin A.",
    "options": [
      "5/13",
      "12/13",
      "13/12",
      "13/5"
    ],
    "correct": 1,
    "answer": "12/13",
    "solution": "cos A = 5/13\nsin A = √(1 − 25/169) = √(144/169)\n= 12/13",
    "exam": "CGL - 12 Sep 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 634,
    "question": "1/[sec A(1 − tan A)] + 1/[cosec A(1 − cot A)] is equal to:",
    "options": [
      "cos A sin A",
      "1/(cos A sin A)",
      "cos A − sin A",
      "cos A + sin A"
    ],
    "correct": 3,
    "answer": "cos A + sin A",
    "solution": "First term = cos A/(1 − sin A/cos A) = cos²A/(cos A − sin A).\nSecond term = sin A/(1 − cos A/sin A) = sin²A/(sin A − cos A).\nSum = (cos²A − sin²A)/(cos A − sin A) = cos A + sin A.",
    "exam": "CGL - 13 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 635,
    "question": "Find the value of (cos⁶θ + sin⁶θ + 3sin²θ cos²θ) / [cosec θ sec θ ((sin θ + cos θ)² − 1)].",
    "options": [
      "1/3",
      "1/4",
      "−1/2",
      "1/2"
    ],
    "correct": 3,
    "answer": "1/2",
    "solution": "cos⁶θ + sin⁶θ = 1 − 3sin²θcos²θ, so the numerator = 1.\n(sin θ + cos θ)² − 1 = 2 sin θ cos θ.\nDenominator = 2 sin θ cos θ/(sin θ cos θ) = 2.\nValue = 1/2.",
    "exam": "CGL - 13 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 636,
    "question": "If (sin α + cos α)/(sin α − cos α) = 3, then the value of sin 2α is:",
    "options": [
      "3/5",
      "2/5",
      "4/5",
      "1/5"
    ],
    "correct": 2,
    "answer": "4/5",
    "solution": "sin α + cos α = 3 sin α − 3 cos α, so 2 sin α = 4 cos α and tan α = 2.\nsin 2α = 2 tan α/(1 + tan²α) = 4/5.",
    "exam": "CGL - 13 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 637,
    "question": "A man standing on a tower sees a train approaching. The angle of depression changes from 30° to 60° in 14 minutes. Find the time taken by the train to reach the base of the tower.",
    "options": [
      "6 minutes",
      "10 minutes",
      "9 minutes",
      "7 minutes"
    ],
    "correct": 3,
    "answer": "7 minutes",
    "solution": "Let tower height = h. At 30° the distance is h√3; at 60° it is h/√3.\nDistance covered in 14 min = h√3 − h/√3 = 2h/√3.\nRemaining distance h/√3 is half of that.\nTime = 14 ÷ 2 = 7 minutes.",
    "exam": "CGL - 13 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 638,
    "question": "If 0° < θ < 90°, find the value of 1 + √[(tan θ + sin θ)/(tan θ − sin θ)].",
    "options": [
      "1 + cosec θ + cot θ",
      "1 + cosec θ − cot θ",
      "1 + sec θ + tan θ",
      "1 + sec θ − tan θ"
    ],
    "correct": 0,
    "answer": "1 + cosec θ + cot θ",
    "solution": "Divide top and bottom by sin θ: (sec θ + 1)/(sec θ − 1) = (1 + cos θ)/(1 − cos θ).\nMultiply by (1 + cos θ): √[(1 + cos θ)²/sin²θ] = (1 + cos θ)/sin θ.\n= cosec θ + cot θ, so the value is 1 + cosec θ + cot θ.",
    "exam": "CGL - 13 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 639,
    "question": "If cos²θ = 1/2 and 0° ≤ θ ≤ 90°, how many distinct values of θ satisfy this equation?",
    "options": [
      "2",
      "3",
      "1",
      "6"
    ],
    "correct": 2,
    "answer": "1",
    "solution": "In this range cos θ ≥ 0, so cos θ = 1/√2.\nOnly θ = 45° works: 1 value.",
    "exam": "CGL - 13 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 640,
    "question": "Evaluate: tan 42° tan 48° − cot 48° cot 42°",
    "options": [
      "1",
      "0",
      "2",
      "−1"
    ],
    "correct": 1,
    "answer": "0",
    "solution": "tan 48° = cot 42°, so tan 42° tan 48° = 1.\nLikewise cot 48° cot 42° = 1.\n1 − 1 = 0.",
    "exam": "CGL - 13 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 641,
    "question": "From the top of a lighthouse, a ship is seen approaching. The angle of depression changes from 45° to 60° in 6 minutes. Find the approximate time taken to reach the lighthouse from that position.",
    "options": [
      "6 mins",
      "5 mins",
      "8 mins",
      "10 mins"
    ],
    "correct": 2,
    "answer": "8 mins",
    "solution": "Let height = h. Distance at 45° = h, at 60° = h/√3 ≈ 0.577h.\nDistance covered in 6 min = h − 0.577h = 0.423h\nTime for remaining 0.577h = 6 × 0.577/0.423 ≈ 8.2 min ≈ 8 mins",
    "exam": "CGL - 13 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 642,
    "question": "If 3 sin θ + 4 cos θ = 5, find the value of sin θ.",
    "options": [
      "6/5",
      "4/5",
      "3/5",
      "1/5"
    ],
    "correct": 2,
    "answer": "3/5",
    "solution": "Maximum of 3 sin θ + 4 cos θ is √(9 + 16) = 5, reached when sin θ = 3/5 and cos θ = 4/5.\nSo sin θ = 3/5",
    "exam": "CGL - 13 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 643,
    "question": "If 5 sin θ + 12 cos θ = 13, then find the value of sin θ.",
    "options": [
      "2/13",
      "5/13",
      "11/13",
      "12/13"
    ],
    "correct": 1,
    "answer": "5/13",
    "solution": "Maximum of 5 sin θ + 12 cos θ is √(25 + 144) = 13, reached when sin θ = 5/13 and cos θ = 12/13.\nSo sin θ = 5/13",
    "exam": "CGL - 13 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 644,
    "question": "In a triangle ABC, right-angled at B, if cot A = 2, find the value of sin A(cos C + cos A)/[cos C(sin C − sin A)].",
    "options": [
      "1/3",
      "−3",
      "−1/3",
      "3"
    ],
    "correct": 3,
    "answer": "3",
    "solution": "Take BC = 1, AB = 2, AC = √5.\nsin A = cos C = 1/√5, cos A = sin C = 2/√5\nNumerator = (1/√5)(3/√5) = 3/5; denominator = (1/√5)(1/√5) = 1/5\nValue = 3",
    "exam": "CGL - 13 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 645,
    "question": "Two poles of equal height stand on either side of a road 80 m wide. From a point on the road between the poles, the angles of elevation are 60° and 30°. What is the height of each pole?",
    "options": [
      "20√3 m",
      "40√2 m",
      "25√7 m",
      "35√7 m"
    ],
    "correct": 0,
    "answer": "20√3 m",
    "solution": "Let the point be x m from the 60° pole: h = x√3.\nFrom the other pole: h = (80 − x)/√3\n3x = 80 − x ⇒ x = 20\nh = 20√3 m",
    "exam": "CGL - 13 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 646,
    "question": "If cos(90° − θ) = sin(2θ), what is θ?",
    "options": [
      "60°",
      "30°",
      "45°",
      "90°"
    ],
    "correct": 0,
    "answer": "60°",
    "solution": "cos(90° − θ) = sin θ, so sin θ = 2 sin θ cos θ.\nFor sin θ ≠ 0: cos θ = 1/2\nθ = 60°",
    "exam": "CGL - 13 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 647,
    "question": "Given that angles A and B are complementary and cos A = 5/13, what is tan B?",
    "options": [
      "12/5",
      "5/12",
      "4/3",
      "3/4"
    ],
    "correct": 1,
    "answer": "5/12",
    "solution": "cos A = 5/13 ⇒ sin A = 12/13, cot A = 5/12\nB = 90° − A ⇒ tan B = cot A = 5/12",
    "exam": "CGL - 13 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 648,
    "question": "What is the radian measure of 135°?",
    "options": [
      "3π/5",
      "5π/6",
      "3π/4",
      "7π/6"
    ],
    "correct": 2,
    "answer": "3π/4",
    "solution": "Radians = degrees × π/180\n135 × π/180 = 3π/4",
    "exam": "CGL - 13 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 649,
    "question": "If sin²θ − cos²θ = −1/3, find the value of cos²θ.",
    "options": [
      "1/3",
      "1/2",
      "2/3",
      "5/6"
    ],
    "correct": 2,
    "answer": "2/3",
    "solution": "sin²θ = 1 − cos²θ, so 1 − 2cos²θ = −1/3\n2cos²θ = 4/3 ⇒ cos²θ = 2/3",
    "exam": "CGL - 13 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 650,
    "question": "From the top of a vertical tower of height 75 m, the angle of depression of the foot of a building is 60°, and the angle of depression of the top of the building is 30°. If the average of the heights of the tower and the building equals the height of a pole, what is the height of the pole?",
    "options": [
      "62.5 m",
      "65 m",
      "55.5 m",
      "60 m"
    ],
    "correct": 0,
    "answer": "62.5 m",
    "solution": "Distance to building = 75/tan 60° = 25√3 m\nTower − building = 25√3 × tan 30° = 25 ⇒ building = 50 m\nPole = (75 + 50)/2 = 62.5 m",
    "exam": "CGL - 14 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 651,
    "question": "If tan²α and tan²β are the roots of the quadratic equation x² − px + q = 0, then the value of cos²(α + β) is:",
    "options": [
      "(1 − √q)²/(1 + p + q)",
      "(1 + √q)²/(1 + p + q)",
      "(1 − q)/(1 + p + q)",
      "(1 − q)²/(1 + p + q)"
    ],
    "correct": 0,
    "answer": "(1 − √q)²/(1 + p + q)",
    "solution": "tan²α + tan²β = p, tan α tan β = √q\n(tan α + tan β)² = p + 2√q\n1 + tan²(α + β) = [(1 − √q)² + p + 2√q]/(1 − √q)² = (1 + p + q)/(1 − √q)²\ncos²(α + β) = (1 − √q)²/(1 + p + q)",
    "exam": "CGL - 14 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Hard"
  },
  {
    "id": 652,
    "question": "A tower is 120 m high. The angles of depression of two points on the same straight line and on the same side of the tower are 30° and 60°. Find the distance between the two points.",
    "options": [
      "80√3 m",
      "70√3 m",
      "100√3 m",
      "120√3 m"
    ],
    "correct": 0,
    "answer": "80√3 m",
    "solution": "Distance at 30° = 120√3; at 60° = 120/√3 = 40√3\nDistance between points = 120√3 − 40√3 = 80√3 m",
    "exam": "CGL - 14 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 653,
    "question": "If tan α and tan β are roots of x² − px + q = 0, find cos²(α + β).",
    "options": [
      "(1 + q²)/(p² + (1 + q)²)",
      "(1 + q)²/(p² + (1 − q)²)",
      "(1 − q²)/(p² + (1 + q)²)",
      "(1 − q)²/(p² + (1 − q)²)"
    ],
    "correct": 3,
    "answer": "(1 − q)²/(p² + (1 − q)²)",
    "solution": "tan α + tan β = p, tan α tan β = q ⇒ tan(α + β) = p/(1 − q)\ncos²(α + β) = 1/(1 + tan²(α + β))\n= (1 − q)²/(p² + (1 − q)²)",
    "exam": "CGL - 14 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 654,
    "question": "From a point exactly midway between two towers A and B, the angles of elevation of their tops are 45° and 60° respectively. Find the ratio of the height of A to that of B.",
    "options": [
      "√3 : 1",
      "2 : √3",
      "√3 : 2",
      "1 : √3"
    ],
    "correct": 3,
    "answer": "1 : √3",
    "solution": "Let distance to each tower = d\nHeight A = d tan 45° = d, height B = d tan 60° = √3d\nRatio = 1 : √3",
    "exam": "CGL - 14 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 655,
    "question": "If √13 sin θ = 2, find the value of (3 tan θ + √13 sin θ)/(√13 cos θ − 3 tan θ).",
    "options": [
      "6",
      "4",
      "3",
      "2"
    ],
    "correct": 1,
    "answer": "4",
    "solution": "sin θ = 2/√13, cos θ = 3/√13, tan θ = 2/3\nNumerator = 2 + 2 = 4\nDenominator = 3 − 2 = 1\nValue = 4",
    "exam": "CGL - 14 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 656,
    "question": "Solve for acute θ: cos 3θ = sin 2θ",
    "options": [
      "45°",
      "30°",
      "22.5°",
      "18°"
    ],
    "correct": 3,
    "answer": "18°",
    "solution": "cos 3θ = sin(90° − 3θ) = sin 2θ\n90° − 3θ = 2θ → θ = 18°",
    "exam": "CGL - 14 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 657,
    "question": "Evaluate: cos²10° + cos²20° + cos²30° + cos²40° + cos²50° + cos²60° + cos²70° + cos²80°",
    "options": [
      "3",
      "4",
      "5",
      "2"
    ],
    "correct": 1,
    "answer": "4",
    "solution": "cos²80° = sin²10°, so cos²10° + cos²80° = 1\nSimilarly (20°, 70°), (30°, 60°), (40°, 50°) each give 1\nTotal = 4",
    "exam": "CGL - 14 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 658,
    "question": "If sec²A + tan²A = 10, then find sec⁴A − tan⁴A.",
    "options": [
      "1",
      "10",
      "20",
      "25"
    ],
    "correct": 1,
    "answer": "10",
    "solution": "sec⁴A − tan⁴A = (sec²A + tan²A)(sec²A − tan²A)\nsec²A − tan²A = 1\nSo the value = 10 × 1 = 10",
    "exam": "CGL - 14 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 659,
    "question": "Two observers on the same side of a tower see its top at angles 30° and 45°. The height of the tower is 90 m. Find the approximate distance between them. (Take √3 = 1.732)",
    "options": [
      "73 m",
      "66 m",
      "60 m",
      "71 m"
    ],
    "correct": 1,
    "answer": "66 m",
    "solution": "At 45°: distance = 90 m\nAt 30°: distance = 90√3 = 155.88 m\nGap = 155.88 − 90 = 65.88 ≈ 66 m",
    "exam": "CGL - 14 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 660,
    "question": "Convert 3.2 radians to degrees.",
    "options": [
      "151.25°",
      "160°",
      "183.27°",
      "200°"
    ],
    "correct": 2,
    "answer": "183.27°",
    "solution": "Degrees = radians × 180/π\nTaking π = 22/7: 3.2 × 180 × 7/22 ≈ 183.27°",
    "exam": "CGL - 14 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 661,
    "question": "If tan B = cot(4B − 45°), what is B?",
    "options": [
      "20°",
      "25°",
      "30°",
      "27°"
    ],
    "correct": 3,
    "answer": "27°",
    "solution": "tan B = cot(90° − B), so 90° − B = 4B − 45°\n5B = 135° → B = 27°",
    "exam": "CGL - 14 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 662,
    "question": "If cosA − sinA = √3 cosA, what is tanA?",
    "options": [
      "√3",
      "1",
      "√3 − 1",
      "1 − √3"
    ],
    "correct": 3,
    "answer": "1 − √3",
    "solution": "Divide by cosA: 1 − tanA = √3\ntanA = 1 − √3",
    "exam": "CGL - 14 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 663,
    "question": "Find the value of √[(cot θ + cos θ)/(cot θ − cos θ)]",
    "options": [
      "sec θ + tan θ",
      "sec θ − tan θ",
      "tan θ − sec θ",
      "sec θ tan θ"
    ],
    "correct": 0,
    "answer": "sec θ + tan θ",
    "solution": "Divide top and bottom by cos θ: √[(1 + sin θ)/(1 − sin θ)]\nMultiply inside by (1 + sin θ): √[(1 + sin θ)²/cos²θ]\n= (1 + sin θ)/cos θ = sec θ + tan θ",
    "exam": "CGL - 15 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 664,
    "question": "If (1 + cos θ)/(1 − cos θ) = m²/n², then the value of (m² + n²)/(mn) is:",
    "options": [
      "cosecθ + cotθ",
      "2cosecθ",
      "2 + cosθ",
      "(secθ + tanθ)²"
    ],
    "correct": 1,
    "answer": "2cosecθ",
    "solution": "m/n = √[(1 + cos θ)/(1 − cos θ)] = (1 + cos θ)/sin θ = cosec θ + cot θ\nn/m = cosec θ − cot θ\n(m² + n²)/(mn) = m/n + n/m = 2 cosec θ",
    "exam": "CGL - 15 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 665,
    "question": "From the summit of a 90-meter-high building, the angles of depression to the top and bottom of a tower are measured at 30° and 60°, respectively. What is the height of the tower?",
    "options": [
      "50 m",
      "60 m",
      "70 m",
      "75 m"
    ],
    "correct": 1,
    "answer": "60 m",
    "solution": "Distance between them = 90/tan 60° = 30√3 m\nDrop to tower top = 30√3 × tan 30° = 30 m\nTower height = 90 − 30 = 60 m",
    "exam": "CGL - 15 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 666,
    "question": "If sinA = 3/5, and A is acute, find the value of sin²A + cos²A + tan²A.",
    "options": [
      "3",
      "2",
      "25/16",
      "5"
    ],
    "correct": 2,
    "answer": "25/16",
    "solution": "sin²A + cos²A = 1\ncosA = 4/5, so tanA = 3/4 and tan²A = 9/16\nTotal = 1 + 9/16 = 25/16",
    "exam": "CGL - 15 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 667,
    "question": "If tanθ = 2, find the value of (sec²θ − cosec²θ) / (sec²θ + cosec²θ).",
    "options": [
      "3/5",
      "2/5",
      "−3/5",
      "−2/5"
    ],
    "correct": 0,
    "answer": "3/5",
    "solution": "sec²θ = 1 + 4 = 5, cosec²θ = 1 + 1/4 = 5/4\n(5 − 5/4)/(5 + 5/4) = (15/4)/(25/4) = 3/5",
    "exam": "CGL - 15 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 668,
    "question": "From the top of a building 50 m high, the angles of depression of the top and bottom of a tower are 45° and 60° respectively. Find the approximate height of the tower.",
    "options": [
      "16 m",
      "31 m",
      "21 m",
      "29 m"
    ],
    "correct": 2,
    "answer": "21 m",
    "solution": "Distance between them d = 50/tan60° = 50/√3 ≈ 28.87 m\nDrop to tower top = d × tan45° ≈ 28.87 m\nTower height = 50 − 28.87 ≈ 21 m",
    "exam": "CGL - 15 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 669,
    "question": "If (7sinθ + 4cosθ)/(9sinθ − 2cosθ) = 5/4, then find the value of (tan²θ + 5)/(tan²θ − 5).",
    "options": [
      "−2121/769",
      "2121/769",
      "769/2121",
      "−769/2121"
    ],
    "correct": 0,
    "answer": "−2121/769",
    "solution": "28sinθ + 16cosθ = 45sinθ − 10cosθ → 17sinθ = 26cosθ\ntanθ = 26/17, tan²θ = 676/289\n(676 + 1445)/(676 − 1445) = 2121/(−769) = −2121/769",
    "exam": "CGL - 15 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 670,
    "question": "From the top of a 75 m high lighthouse, the angles of depression of two ships approaching it along the same straight line are 30° and 45°. Find the approximate distance between the two ships. (Use √3 = 1.732)",
    "options": [
      "50 m",
      "61 m",
      "59 m",
      "55 m"
    ],
    "correct": 3,
    "answer": "55 m",
    "solution": "Ship at 30°: distance = 75√3 ≈ 129.9 m\nShip at 45°: distance = 75 m\nGap = 129.9 − 75 ≈ 55 m",
    "exam": "CGL - 15 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 671,
    "question": "In a triangle ABC, right-angled at B, if cot A = 1/2, find the value of sin A(cos C + cos A) / [cos C(sin C − sin A)].",
    "options": [
      "2",
      "-3",
      "-2",
      "3"
    ],
    "correct": 1,
    "answer": "-3",
    "solution": "Take AB = 1, BC = 2, AC = √5\nsin A = cos C = 2/√5, cos A = sin C = 1/√5\nNumerator = (2/√5)(3/√5) = 6/5\nDenominator = (2/√5)(−1/√5) = −2/5\nValue = −3",
    "exam": "CGL - 15 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 672,
    "question": "A vertical tower of height H stands on the ground. From point A on the ground, the angle of elevation to the top is 45°. From point B, located 15 meters away from A (directly along the line extending from the base), the angle of elevation is 30°. What is the height of the tower?",
    "options": [
      "15(√3 − 1) m",
      "15(√3 + 1)/2 m",
      "20(√3 − 1) m",
      "20(√3 + 1) m"
    ],
    "correct": 1,
    "answer": "15(√3 + 1)/2 m",
    "solution": "Distance of A from base = H (tan 45° = 1)\nDistance of B from base = H√3 (tan 30° = 1/√3)\nH√3 − H = 15, so H = 15/(√3 − 1)\nH = 15(√3 + 1)/2 m",
    "exam": "CGL - 15 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 673,
    "question": "If tan θ = p, where θ is an acute angle, then sin θ is equal to:",
    "options": [
      "1/√(1 + p²)",
      "√(1 + p²)/p",
      "p²/(1 + p²)",
      "p/√(1 + p²)"
    ],
    "correct": 3,
    "answer": "p/√(1 + p²)",
    "solution": "Take opposite = p, adjacent = 1\nHypotenuse = √(1 + p²)\nsin θ = p/√(1 + p²)",
    "exam": "CGL - 16 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 674,
    "question": "If x = 6 cos A + 8 sin A and y = 6 sin A − 8 cos A, find the value of x² + y².",
    "options": [
      "120",
      "150",
      "170",
      "100"
    ],
    "correct": 3,
    "answer": "100",
    "solution": "Squaring and adding, the cross terms 96 sin A cos A cancel\nx² + y² = 36(cos²A + sin²A) + 64(sin²A + cos²A)\n= 36 + 64 = 100",
    "exam": "CGL - 16 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 675,
    "question": "If cos A = 4/5 and A is acute, then find the value of (1 + tan²A)/(1 + cot²A).",
    "options": [
      "7/111",
      "11/19",
      "9/16",
      "5/17"
    ],
    "correct": 2,
    "answer": "9/16",
    "solution": "(1 + tan²A)/(1 + cot²A) = sec²A/cosec²A = tan²A\ncos A = 4/5 gives tan A = 3/4\ntan²A = 9/16",
    "exam": "CGL - 16 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 676,
    "question": "Convert π radians to degrees.",
    "options": [
      "180°",
      "90°",
      "360°",
      "270°"
    ],
    "correct": 0,
    "answer": "180°",
    "solution": "Degrees = radians × 180/π\nπ × 180/π = 180°",
    "exam": "CGL - 16 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 677,
    "question": "If cosec θ + cot θ = 5/2, find the value of tan θ.",
    "options": [
      "20/21",
      "2/5",
      "21/20",
      "5/2"
    ],
    "correct": 0,
    "answer": "20/21",
    "solution": "cosec²θ − cot²θ = 1, so cosec θ − cot θ = 2/5\nAdding: 2 cosec θ = 29/10; subtracting: 2 cot θ = 21/10\ncot θ = 21/20\ntan θ = 20/21",
    "exam": "CGL - 16 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 678,
    "question": "If cos A = 1/2 and sin B = 1/2, where A and B are acute angles, then find the value of A − B.",
    "options": [
      "30°",
      "45°",
      "60°",
      "90°"
    ],
    "correct": 0,
    "answer": "30°",
    "solution": "cos A = 1/2 gives A = 60°\nsin B = 1/2 gives B = 30°\nA − B = 30°",
    "exam": "CGL - 16 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 679,
    "question": "If tan A = cot B and cos A = sin(90° − 2B) for acute angles, find A and B.",
    "options": [
      "A = 30°, B = 60°",
      "A = 60°, B = 30°",
      "A = 45°, B = 45°",
      "A = 50°, B = 40°"
    ],
    "correct": 1,
    "answer": "A = 60°, B = 30°",
    "solution": "tan A = cot B gives A + B = 90°\nsin(90° − 2B) = cos 2B, so cos A = cos 2B and A = 2B\n3B = 90°, B = 30°, A = 60°",
    "exam": "CGL - 16 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 680,
    "question": "Convert 3π radians to degrees.",
    "options": [
      "540°",
      "50°",
      "510°",
      "70°"
    ],
    "correct": 0,
    "answer": "540°",
    "solution": "π radians = 180°\n3π = 3 × 180° = 540°",
    "exam": "CGL - 16 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 681,
    "question": "A tower of height 210 m observes two points on the same line at angles of depression 30° and 60°. Find the approximate distance between the points. (Use √3 = 1.732)",
    "options": [
      "248 m",
      "252 m",
      "242 m",
      "239 m"
    ],
    "correct": 2,
    "answer": "242 m",
    "solution": "Take both points on the same side of the tower\nFar point: 210√3 m; near point: 210/√3 m\nDistance = 210(√3 − 1/√3) = 140√3\n≈ 140 × 1.732 ≈ 242 m",
    "exam": "CGL - 16 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 682,
    "question": "If sec²x + cosec²x = 4, what is the value of sin x cos x? (Assume x is an acute angle.)",
    "options": [
      "1/4",
      "1/2",
      "1",
      "2"
    ],
    "correct": 1,
    "answer": "1/2",
    "solution": "sec²x + cosec²x = 1/cos²x + 1/sin²x = 1/(sin²x cos²x)\nSo sin²x cos²x = 1/4\nsin x cos x = 1/2 (acute angle)",
    "exam": "CGL - 16 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 683,
    "question": "If A + B = 90°, what is tan A · tan B equal to?",
    "options": [
      "2",
      "0",
      "1",
      "cot²A"
    ],
    "correct": 2,
    "answer": "1",
    "solution": "B = 90° − A, so tan B = cot A\ntan A × cot A = 1",
    "exam": "CGL - 16 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 684,
    "question": "The angle of elevation of the top of a tower from a point on the ground is 30°. If the height of the tower is 50 m, determine the distance from the point to the base of the tower.",
    "options": [
      "25√3 m",
      "50√3 m",
      "50/√3 m",
      "100 m"
    ],
    "correct": 1,
    "answer": "50√3 m",
    "solution": "tan 30° = 50/d\n1/√3 = 50/d\nd = 50√3 m",
    "exam": "CGL - 16 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 685,
    "question": "If cosθ = 1, what is sin²θ?",
    "options": [
      "2",
      "1",
      "0",
      "−1"
    ],
    "correct": 2,
    "answer": "0",
    "solution": "sin²θ = 1 − cos²θ\n= 1 − 1 = 0",
    "exam": "CGL - 16 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 686,
    "question": "A student notes tanθ = 3/4. What is the value of sec²θ?",
    "options": [
      "25/16",
      "11/25",
      "16/25",
      "9/25"
    ],
    "correct": 0,
    "answer": "25/16",
    "solution": "sec²θ = 1 + tan²θ\n= 1 + 9/16 = 25/16",
    "exam": "CGL - 16 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 687,
    "question": "It is given that sinθ = 3/5. If θ is acute, find cos²θ.",
    "options": [
      "16/25",
      "18/25",
      "25/16",
      "14/25"
    ],
    "correct": 0,
    "answer": "16/25",
    "solution": "cos²θ = 1 − sin²θ\n= 1 − 9/25 = 16/25",
    "exam": "CGL - 16 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 688,
    "question": "A monument stands 60 meters tall. From its peak, the angles of depression to the top and bottom of a nearby statue are measured at 30° and 60°, respectively. Determine the approximate height of the statue and the horizontal distance separating the monument from the statue.",
    "options": [
      "height = 25.4 m, distance = 60 m",
      "height = 40 m, distance = 34.64 m",
      "height = 30 m, distance = 40 m",
      "height = 32 m, distance = 45 m"
    ],
    "correct": 1,
    "answer": "height = 40 m, distance = 34.64 m",
    "solution": "Distance d = 60 ÷ tan 60° = 20√3 ≈ 34.64 m\nDrop to statue top = d × tan 30° = 20 m\nStatue height = 60 − 20 = 40 m",
    "exam": "CGL - 16 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 689,
    "question": "If sinA + cosA = 7/5, find sin2A.",
    "options": [
      "9/25",
      "24/25",
      "7/10",
      "12/25"
    ],
    "correct": 1,
    "answer": "24/25",
    "solution": "Square both sides: sin²A + cos²A + 2sinA cosA = 49/25\n1 + sin2A = 49/25\nsin2A = 24/25",
    "exam": "CGL - 17 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 690,
    "question": "If cotA = 3, find the value of (tanA + cotA).",
    "options": [
      "10/3",
      "4/3",
      "13/3",
      "3/10"
    ],
    "correct": 0,
    "answer": "10/3",
    "solution": "tanA = 1/3\ntanA + cotA = 1/3 + 3 = 10/3",
    "exam": "CGL - 17 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 691,
    "question": "If cosθ = 5/13 and θ lies in the first quadrant, find the value of sinθ.",
    "options": [
      "12/13",
      "5/12",
      "13/12",
      "12/5"
    ],
    "correct": 0,
    "answer": "12/13",
    "solution": "sinθ = √(1 − 25/169) = √(144/169)\n= 12/13 (positive in the first quadrant)",
    "exam": "CGL - 17 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 692,
    "question": "A tower casts a shadow of 15 meters on the ground. If the height of the tower is 15√3 meters, find the angle of elevation of the sun.",
    "options": [
      "30°",
      "45°",
      "60°",
      "75°"
    ],
    "correct": 2,
    "answer": "60°",
    "solution": "tanθ = height/shadow = 15√3/15 = √3\nθ = 60°",
    "exam": "CGL - 17 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 693,
    "question": "If cos θ = −4/5 and θ lies in the third quadrant, calculate the value of (sin θ + cos θ)².",
    "options": [
      "1/25",
      "7/5",
      "1",
      "49/25"
    ],
    "correct": 3,
    "answer": "49/25",
    "solution": "In the third quadrant sin θ is negative: sin θ = −3/5.\nsin θ + cos θ = −3/5 − 4/5 = −7/5.\nSquare = 49/25.",
    "exam": "CGL - 17 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 694,
    "question": "A surveyor uses a string to measure the height of a tower. The string is anchored to the ground 15 meters from the foot of the tower, forming a 30° angle with the horizontal. What is the length of the string?",
    "options": [
      "15 m",
      "10√3 m",
      "30 m",
      "15√3 m"
    ],
    "correct": 1,
    "answer": "10√3 m",
    "solution": "The string is the hypotenuse; horizontal distance = 15 m.\ncos 30° = 15 / L → L = 15 ÷ (√3/2) = 30/√3.\nL = 10√3 m.",
    "exam": "CGL - 17 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 695,
    "question": "If tan A = x/(x + 1), find sec² A.",
    "options": [
      "(x² + (x + 1)²)/(x + 1)²",
      "(x² + 1)/x²",
      "(2x² + 2x + 1)/(x² + 1)",
      "1"
    ],
    "correct": 0,
    "answer": "(x² + (x + 1)²)/(x + 1)²",
    "solution": "sec² A = 1 + tan² A = 1 + x²/(x + 1)².\n= (x² + (x + 1)²)/(x + 1)².",
    "exam": "CGL - 17 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 696,
    "question": "If cos A = m/n, then what is the value of (1 + cot² A)?",
    "options": [
      "n²/(n² − m²)",
      "2n²/(n² − m²)",
      "n²/2(n² − m²)",
      "5n²/(n² − m²)"
    ],
    "correct": 0,
    "answer": "n²/(n² − m²)",
    "solution": "1 + cot² A = cosec² A = 1/sin² A.\nsin² A = 1 − m²/n² = (n² − m²)/n².\nValue = n²/(n² − m²).",
    "exam": "CGL - 17 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 697,
    "question": "A man standing on the top of a 150 m high tower observes the angles of depression of two cars on opposite sides of the tower to be 30° and 60°. What is the distance between the two cars?",
    "options": [
      "200√3 m",
      "150√3 m",
      "100√3 m",
      "300 m"
    ],
    "correct": 0,
    "answer": "200√3 m",
    "solution": "Distance of car at 30° = 150 × cot 30° = 150√3 m.\nDistance of car at 60° = 150 × cot 60° = 50√3 m.\nOpposite sides, so total = 200√3 m.",
    "exam": "CGL - 18 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 698,
    "question": "A vertical pole PQ has its base Q on the ground. From a point M, 40 meters from Q, the angle of elevation of P is a°. From another point N, 40√3 meters from Q (and in the same line as M), the angle of elevation of P is b°. If the height of the pole is 40 meters, what is the value of a° + b°?",
    "options": [
      "60°",
      "75°",
      "90°",
      "105°"
    ],
    "correct": 1,
    "answer": "75°",
    "solution": "tan a = 40/40 = 1 → a = 45°.\ntan b = 40/(40√3) = 1/√3 → b = 30°.\na + b = 75°.",
    "exam": "CGL - 18 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 699,
    "question": "If cos² x − sin² x = 1/3, find the value of sin² x.",
    "options": [
      "1/3",
      "2/3",
      "2/5",
      "1/2"
    ],
    "correct": 0,
    "answer": "1/3",
    "solution": "cos² x = 1 − sin² x, so 1 − 2sin² x = 1/3.\n2sin² x = 2/3 → sin² x = 1/3.",
    "exam": "CGL - 18 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 700,
    "question": "If tan θ = p − 1/p, find sec² θ.",
    "options": [
      "p² + 1/p² + 1",
      "p² + 1/p² − 1",
      "p² − 1/p² + 1",
      "p² + 1/p² + 2"
    ],
    "correct": 1,
    "answer": "p² + 1/p² − 1",
    "solution": "sec² θ = 1 + tan² θ = 1 + (p − 1/p)².\n= 1 + p² − 2 + 1/p² = p² + 1/p² − 1.",
    "exam": "CGL - 18 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 701,
    "question": "A kite string is stretched completely straight. If the vertical height of the kite is 45 meters and the string makes an angle of 30° with the level ground, what is the minimum length of the string required?",
    "options": [
      "45m",
      "60m",
      "90m",
      "120m"
    ],
    "correct": 2,
    "answer": "90m",
    "solution": "sin30° = height/string\nString = 45 ÷ ½ = 90 m",
    "exam": "CGL - 18 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 702,
    "question": "A building generates a shadow that is 25 meters long when the sun’s angle of elevation is 45 degrees. What is the height of the building?",
    "options": [
      "20 m",
      "25 m",
      "30 m",
      "50 m"
    ],
    "correct": 1,
    "answer": "25 m",
    "solution": "tan45° = height/shadow = 1\nHeight = 25 m",
    "exam": "CGL - 18 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 703,
    "question": "If cosA = 4/5 and sinB = 5/13, A and B ∈ (0, π/2), find cos(A − B).",
    "options": [
      "33/65",
      "48/65",
      "56/65",
      "63/65"
    ],
    "correct": 3,
    "answer": "63/65",
    "solution": "sinA = 3/5, cosB = 12/13\ncos(A − B) = cosA cosB + sinA sinB\n= 48/65 + 15/65 = 63/65",
    "exam": "CGL - 18 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 704,
    "question": "If tanθ = 3/4, then cosθ − sinθ = ?",
    "options": [
      "1/5",
      "2/5",
      "3/5",
      "7/5"
    ],
    "correct": 0,
    "answer": "1/5",
    "solution": "Take sides 3, 4, 5: sinθ = 3/5, cosθ = 4/5\ncosθ − sinθ = 1/5",
    "exam": "CGL - 18 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 705,
    "question": "If tanθ + cotθ = 5 and tanθ · cotθ = 1, find tan²θ + cosec²θ.",
    "options": [
      "23",
      "24",
      "25",
      "26"
    ],
    "correct": 1,
    "answer": "24",
    "solution": "tan²θ + cot²θ = 5² − 2 = 23\ncosec²θ = 1 + cot²θ\ntan²θ + cosec²θ = 23 + 1 = 24",
    "exam": "CGL - 18 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 706,
    "question": "If sinA = (m² − n²)/(m² + n²), what is cosA?",
    "options": [
      "2mn/(m² + n²)",
      "2mn/(m² − n²)",
      "(m² + n²)/2mn",
      "(m² − n²)/2mn"
    ],
    "correct": 0,
    "answer": "2mn/(m² + n²)",
    "solution": "cos²A = 1 − sin²A = [(m² + n²)² − (m² − n²)²]/(m² + n²)²\n= 4m²n²/(m² + n²)²\ncosA = 2mn/(m² + n²)",
    "exam": "CGL - 18 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 707,
    "question": "A flagstaff 5 meters high stands on top of a pedestal. From a location on the ground, the angle of elevation to the top of the flagstaff measures 60°, while the angle of elevation to the top of the pedestal from the same point is 45°. Determine the height of the pedestal.",
    "options": [
      "2.5(√3 − 1) m",
      "5(√3 − 1) m",
      "2.5(√3 + 1) m",
      "5(√3 + 1) m"
    ],
    "correct": 2,
    "answer": "2.5(√3 + 1) m",
    "solution": "Let pedestal height = h; at 45°, distance = h\ntan60° = (h + 5)/h, so √3h = h + 5\nh = 5/(√3 − 1) = 5(√3 + 1)/2\n= 2.5(√3 + 1) m",
    "exam": "CGL - 18 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 708,
    "question": "An observer on a cliff 200 m high notices the angles of depression to two ships located on opposite sides as 60° and 30°. Find the distance between the two ships.",
    "options": [
      "400/√3 m",
      "200√3 m",
      "800√3/3 m",
      "200(√3 + 1) m"
    ],
    "correct": 2,
    "answer": "800√3/3 m",
    "solution": "Ship at 60°: distance = 200/tan60° = 200/√3 m\nShip at 30°: distance = 200/tan30° = 200√3 m\nTotal = 200/√3 + 200√3 = 800/√3 = 800√3/3 m",
    "exam": "CGL - 18 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 709,
    "question": "If sin α = 4/5 and α ∈ (0, π/2), then find (1 − cot α)/(1 + cot α) = ?",
    "options": [
      "3/7",
      "1/4",
      "-1/7",
      "1/7"
    ],
    "correct": 3,
    "answer": "1/7",
    "solution": "sin α = 4/5 gives cos α = 3/5, so cot α = 3/4.\n(1 − 3/4)/(1 + 3/4) = (1/4)/(7/4) = 1/7.",
    "exam": "CGL - 19 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 710,
    "question": "If tan θ + cot θ = 2 and θ ∈ (0, π/2), then what is sec θ + cosec θ = ?",
    "options": [
      "2√2",
      "√2",
      "2",
      "4√2"
    ],
    "correct": 0,
    "answer": "2√2",
    "solution": "tan θ + 1/tan θ = 2 gives (tan θ − 1)² = 0, so tan θ = 1 and θ = 45°.\nsec 45° + cosec 45° = √2 + √2 = 2√2.",
    "exam": "CGL - 19 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 711,
    "question": "A tree is 30 meters tall. What is the length of the shadow cast by the tree when the sun’s elevation is 30°?",
    "options": [
      "10 m",
      "15√3 m",
      "30√3 m",
      "30 m"
    ],
    "correct": 2,
    "answer": "30√3 m",
    "solution": "tan 30° = height/shadow.\nShadow = 30 ÷ (1/√3) = 30√3 m.",
    "exam": "CGL - 19 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 712,
    "question": "What is the value of sin 75° cos 15° + cos 75° sin 15° = ?",
    "options": [
      "1/2",
      "√3/2",
      "0",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "sin A cos B + cos A sin B = sin(A + B).\n= sin(75° + 15°) = sin 90° = 1.",
    "exam": "CGL - 19 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 713,
    "question": "If sin θ + cos θ = p, then find the value of 1 + 2sin θ cos θ.",
    "options": [
      "p",
      "p²",
      "2p",
      "p+1"
    ],
    "correct": 1,
    "answer": "p²",
    "solution": "(sin θ + cos θ)² = sin²θ + cos²θ + 2sin θ cos θ = 1 + 2sin θ cos θ\nSo 1 + 2sin θ cos θ = p²",
    "exam": "CGL - 19 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 714,
    "question": "If tan x = 1, find the value of sin²x + cos²x.",
    "options": [
      "0",
      "1/2",
      "1",
      "2"
    ],
    "correct": 2,
    "answer": "1",
    "solution": "sin²x + cos²x = 1 for every angle x\nSo the value is 1 (tan x = 1 does not change it)",
    "exam": "CGL - 19 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 715,
    "question": "A ladder leaning against a wall makes an angle of 60° with the ground. If the foot of the ladder is 2.5 meters away from the wall, what is the length of the ladder?",
    "options": [
      "2.5m",
      "4m",
      "5m",
      "5√3m"
    ],
    "correct": 2,
    "answer": "5m",
    "solution": "cos 60° = distance from wall ÷ ladder length\n1/2 = 2.5 ÷ L\nL = 5 m",
    "exam": "CGL - 19 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 716,
    "question": "From point C on the ground, the angle of elevation to the top of a cliff is 30°. From point D, which is 60m closer to the cliff, the angle of elevation is 60°. Find the ratio of the distance of C from the cliff's foot to the distance of D from the cliff's foot.",
    "options": [
      "1:3",
      "2:1",
      "3:1",
      "4:1"
    ],
    "correct": 2,
    "answer": "3:1",
    "solution": "Let the cliff height be h.\nDistance of C = h ÷ tan 30° = h√3\nDistance of D = h ÷ tan 60° = h/√3\nRatio = h√3 : h/√3 = 3 : 1",
    "exam": "CGL - 19 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 717,
    "question": "If cos θ = y, express sin²θ in terms of y.",
    "options": [
      "1 − y²",
      "y² − 1",
      "1 + y²",
      "√(1 − y²)"
    ],
    "correct": 0,
    "answer": "1 − y²",
    "solution": "sin²θ = 1 − cos²θ\n= 1 − y²",
    "exam": "CGL - 19 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 718,
    "question": "If tan θ = 1, find the value of (1 + sin θ)(1 - cos θ).",
    "options": [
      "1/2",
      "(2−√2)/2",
      "1/4",
      "1/3"
    ],
    "correct": 0,
    "answer": "1/2",
    "solution": "tan θ = 1 means θ = 45°, so sin θ = cos θ = 1/√2\n(1 + 1/√2)(1 − 1/√2) = 1 − 1/2 = 1/2",
    "exam": "CGL - 19 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 719,
    "question": "If cos A + sin A = √2 cos A, then cos A − sin A is equal to:",
    "options": [
      "√2 sin A",
      "sin A",
      "0",
      "√2"
    ],
    "correct": 0,
    "answer": "√2 sin A",
    "solution": "sin A = (√2 − 1) cos A\ncos A = sin A ÷ (√2 − 1) = (√2 + 1) sin A\ncos A − sin A = (√2 + 1 − 1) sin A = √2 sin A",
    "exam": "CGL - 19 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 720,
    "question": "A pole of length L casts a shadow on the ground. A wire is stretched from the top of the pole to the tip of the shadow making a 60° angle with the ground. If the pole is 12 meters high, find the length of the wire (approximate).",
    "options": [
      "10 m",
      "18 m",
      "16 m",
      "14 m"
    ],
    "correct": 3,
    "answer": "14 m",
    "solution": "sin 60° = pole height ÷ wire length\nWire = 12 ÷ (√3/2) = 24/√3 = 8√3 ≈ 13.86 m\nApproximately 14 m",
    "exam": "CGL - 19 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 721,
    "question": "If cos x = 12/13 and x ∈ (0°, 90°), then find the value of [(1 + sin x)² + (1 − sin x)²] / cos² x.",
    "options": [
      "117/36",
      "91/35",
      "97/36",
      "65/37"
    ],
    "correct": 2,
    "answer": "97/36",
    "solution": "sin x = 5/13\nNumerator = 2 + 2sin² x = 2 + 50/169 = 388/169\ncos² x = 144/169\nValue = 388/144 = 97/36",
    "exam": "CGL - 1 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 722,
    "question": "Find the value of √(1 + sin 4θ) / √(1 − sin 4θ).",
    "options": [
      "tan 4θ + cot 4θ",
      "−sec 4θ + tan 4θ",
      "sec 4θ + tan 4θ",
      "sec 4θ − tan 4θ"
    ],
    "correct": 2,
    "answer": "sec 4θ + tan 4θ",
    "solution": "Multiply inside the root by (1 + sin 4θ)/(1 + sin 4θ)\n= √[(1 + sin 4θ)² / (1 − sin² 4θ)] = (1 + sin 4θ)/cos 4θ\n= sec 4θ + tan 4θ",
    "exam": "CGL - 1 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 723,
    "question": "If sin θ + cos θ = √2, where 0° < θ < 90°, find the value of sin⁴ θ + cos⁴ θ.",
    "options": [
      "1/2",
      "1/4",
      "3/4",
      "1"
    ],
    "correct": 0,
    "answer": "1/2",
    "solution": "Squaring: 1 + 2 sin θ cos θ = 2, so sin θ cos θ = 1/2\nsin⁴ θ + cos⁴ θ = 1 − 2 sin² θ cos² θ = 1 − 2 × 1/4 = 1/2",
    "exam": "CGL - 1 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 724,
    "question": "Two ships are sailing on the same side of a lighthouse. The angles of elevation of the top of the lighthouse from them are 30° and 45°. The lighthouse is 60 m high. Find the approximate distance between the ships. (Take √3 = 1.732)",
    "options": [
      "45 m",
      "44 m",
      "41 m",
      "39 m"
    ],
    "correct": 1,
    "answer": "44 m",
    "solution": "Distances from the base: 60/tan 30° = 60√3 and 60/tan 45° = 60\nGap = 60(√3 − 1) = 60 × 0.732 ≈ 43.92\n≈ 44 m",
    "exam": "CGL - 1 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 725,
    "question": "If tan θ = √3, find the value of (cosec² θ + sec² θ) / (cosec² θ − sec² θ).",
    "options": [
      "−3/2",
      "2",
      "3/2",
      "−2"
    ],
    "correct": 3,
    "answer": "−2",
    "solution": "θ = 60°: cosec² θ = 4/3, sec² θ = 4\nValue = (4/3 + 4) / (4/3 − 4) = (16/3) / (−8/3) = −2",
    "exam": "CGL - 1 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 726,
    "question": "A man observes the top of a tower at an angle of elevation of 60°. After moving 10 meters away from the tower in a straight line, the angle of elevation to the top of the tower reduces to 30°. What is the height of the tower?",
    "options": [
      "2√3",
      "5√3",
      "7√3",
      "11√3"
    ],
    "correct": 1,
    "answer": "5√3",
    "solution": "Let the first distance be x, height h.\nh = x tan60° = x√3 and h = (x + 10) tan30° = (x + 10)/√3\nSo 3x = x + 10, x = 5\nh = 5√3 m",
    "exam": "CGL - 1 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 727,
    "question": "A man observes the top of a tower at an angle of 30°. After walking 10 m towards it, the angle becomes 60°. Find the approximate height of the tower.",
    "options": [
      "3.7 m",
      "5.7 m",
      "12.7 m",
      "8.7 m"
    ],
    "correct": 3,
    "answer": "8.7 m",
    "solution": "Let the near distance be x, height h.\nh = x√3 and h = (x + 10)/√3 → 3x = x + 10, x = 5\nh = 5√3 ≈ 8.66 ≈ 8.7 m",
    "exam": "CGL - 1 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 728,
    "question": "If secθ + tanθ = p, then find the value of (p² + 1)/(p² − 1).",
    "options": [
      "sinθ",
      "cosecθ",
      "tanθ",
      "cotθ"
    ],
    "correct": 1,
    "answer": "cosecθ",
    "solution": "secθ − tanθ = 1/p, so secθ = (p + 1/p)/2 and tanθ = (p − 1/p)/2\n(p² + 1)/(p² − 1) = (p + 1/p)/(p − 1/p) = secθ/tanθ\n= 1/sinθ = cosecθ",
    "exam": "CGL - 1 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 729,
    "question": "Solve for acute θ: sinθ = cos(θ + 30°)",
    "options": [
      "30°",
      "60°",
      "45°",
      "15°"
    ],
    "correct": 0,
    "answer": "30°",
    "solution": "sinθ = cos(90° − θ), so 90° − θ = θ + 30°\n2θ = 60°, θ = 30°",
    "exam": "CGL - 1 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 730,
    "question": "If sinA = 3/5 and A is acute, find the value of (1 + tan²A)/sec²A.",
    "options": [
      "1",
      "9/16",
      "25/16",
      "4/3"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "1 + tan²A = sec²A for every A.\nSo (1 + tan²A)/sec²A = 1",
    "exam": "CGL - 1 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 731,
    "question": "The angle of elevation of the top of a tower from two points at distances a and b from the base of the tower and in the same straight line with it are 30° and 60° respectively. If the height of the tower is h, find h in terms of b.",
    "options": [
      "h = b√2",
      "b = h√3",
      "h × b = √3",
      "h = b√3"
    ],
    "correct": 3,
    "answer": "h = b√3",
    "solution": "From the point at distance b, the angle is 60°.\ntan60° = h/b → h = b√3",
    "exam": "CGL - 1 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 732,
    "question": "If sin x + cos x = √1.5, what is the value of sin x − cos x?",
    "options": [
      "1/√2",
      "1",
      "1/2",
      "√2"
    ],
    "correct": 0,
    "answer": "1/√2",
    "solution": "(sin x + cos x)² = 1 + 2sin x cos x = 1.5, so 2sin x cos x = 0.5\n(sin x − cos x)² = 1 − 0.5 = 0.5\nsin x − cos x = 1/√2 (taking the positive value)",
    "exam": "CGL - 20 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 733,
    "question": "If sec A = y, then what is tan²A in terms of y?",
    "options": [
      "1 − y²",
      "y² − 1",
      "1 + y²",
      "2y² − 1"
    ],
    "correct": 1,
    "answer": "y² − 1",
    "solution": "sec²A − tan²A = 1\ntan²A = sec²A − 1 = y² − 1",
    "exam": "CGL - 20 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 734,
    "question": "A ladder reaches a window 10 meters high on a vertical wall. If the ladder is positioned at a 60° angle to the ground, what is its length? (nearest to a whole number)",
    "options": [
      "10m",
      "11m",
      "12m",
      "13m"
    ],
    "correct": 2,
    "answer": "12m",
    "solution": "sin 60° = 10 ÷ L\nL = 10 ÷ (√3/2) = 20/√3 ≈ 11.55 m\nNearest whole number = 12 m",
    "exam": "CGL - 20 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 735,
    "question": "If tan A = 1/√3, what is the value of (1 − sin A)(1 + cos A)?",
    "options": [
      "(2 + √3)/4",
      "(2 − √3)/4",
      "(4 + √3)/4",
      "(1 + √3)/4"
    ],
    "correct": 0,
    "answer": "(2 + √3)/4",
    "solution": "tan A = 1/√3 means A = 30°, so sin A = 1/2, cos A = √3/2\n(1 − 1/2)(1 + √3/2) = (1/2) × (2 + √3)/2\n= (2 + √3)/4",
    "exam": "CGL - 20 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 736,
    "question": "If tan θ = cot θ, what is the value of θ (in degrees)?",
    "options": [
      "30°",
      "45°",
      "60°",
      "90°"
    ],
    "correct": 1,
    "answer": "45°",
    "solution": "tan θ = 1/tan θ gives tan² θ = 1, so tan θ = 1.\nθ = 45°.",
    "exam": "CGL - 20 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 737,
    "question": "A 6-foot person casts an 8-foot shadow. At the same time, a building casts a 40-foot shadow. How tall is the building?",
    "options": [
      "25 feet",
      "40 feet",
      "35 feet",
      "30 feet"
    ],
    "correct": 3,
    "answer": "30 feet",
    "solution": "At the same time, height/shadow is the same for both.\nh/40 = 6/8, so h = 30 feet.",
    "exam": "CGL - 20 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 738,
    "question": "If cos 2A = 2cos² A − 1, then what is the value of sin² A?",
    "options": [
      "(1 + cos 2A)/2",
      "(1 − cos 2A)/2",
      "1 − sin 2A",
      "cos² A"
    ],
    "correct": 1,
    "answer": "(1 − cos 2A)/2",
    "solution": "cos 2A = 2cos² A − 1 = 2(1 − sin² A) − 1 = 1 − 2sin² A.\nSo sin² A = (1 − cos 2A)/2.",
    "exam": "CGL - 20 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 739,
    "question": "If tan(4x + 15°) = cot(3x − 16°), find x.",
    "options": [
      "11°",
      "12°",
      "13°",
      "14°"
    ],
    "correct": 2,
    "answer": "13°",
    "solution": "tan A = cot B means A + B = 90°.\n4x + 15° + 3x − 16° = 90°, so 7x = 91° and x = 13°.",
    "exam": "CGL - 20 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 740,
    "question": "If sin A = 3/5, find the value of sin⁴ A + cos⁴ A.",
    "options": [
      "337/625",
      "312/625",
      "144/625",
      "256/625"
    ],
    "correct": 0,
    "answer": "337/625",
    "solution": "sin² A = 9/25 and cos² A = 16/25.\nsin⁴ A + cos⁴ A = 81/625 + 256/625 = 337/625.",
    "exam": "CGL - 20 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 741,
    "question": "If sin A = 8/17 and A is acute, then what is the value of cos A?",
    "options": [
      "15/17",
      "17/15",
      "8/15",
      "15/8"
    ],
    "correct": 0,
    "answer": "15/17",
    "solution": "cos A = √(1 − 64/289) = √(225/289) = 15/17.",
    "exam": "CGL - 20 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 742,
    "question": "If cos A = 5/13 and A is acute, find tan(90° − A).",
    "options": [
      "12/5",
      "5/12",
      "13/12",
      "12/13"
    ],
    "correct": 1,
    "answer": "5/12",
    "solution": "sin A = √(1 − 25/169) = 12/13\ntan(90° − A) = cot A = cos A ÷ sin A = 5/12",
    "exam": "CGL - 21 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 743,
    "question": "If sin θ − cos θ = 0 for an acute angle θ, then find the value of sin⁴θ + cos⁴θ.",
    "options": [
      "1",
      "1/2",
      "3/4",
      "1/4"
    ],
    "correct": 1,
    "answer": "1/2",
    "solution": "sin θ = cos θ gives θ = 45°\nsin⁴45° + cos⁴45° = (1/√2)⁴ + (1/√2)⁴ = 1/4 + 1/4 = 1/2",
    "exam": "CGL - 21 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 744,
    "question": "If sin B = 0.8 and cos B = 0.6, what is tan B?",
    "options": [
      "1.25",
      "1.33",
      "0.75",
      "0.80"
    ],
    "correct": 1,
    "answer": "1.33",
    "solution": "tan B = sin B ÷ cos B = 0.8 ÷ 0.6 = 4/3 ≈ 1.33",
    "exam": "CGL - 21 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 745,
    "question": "If cosec θ + cot θ = 3, then what is cosec θ − cot θ?",
    "options": [
      "1/3",
      "2/3",
      "3",
      "1"
    ],
    "correct": 0,
    "answer": "1/3",
    "solution": "cosec²θ − cot²θ = 1\n(cosec θ + cot θ)(cosec θ − cot θ) = 1\ncosec θ − cot θ = 1/3",
    "exam": "CGL - 21 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 746,
    "question": "If tan A = x − 1/x, then what is sec²A?",
    "options": [
      "x² + 1/x² − 1",
      "x² + 1/x² − 2",
      "x² + 1/x² + 1",
      "x² − 1/x²"
    ],
    "correct": 0,
    "answer": "x² + 1/x² − 1",
    "solution": "sec²A = 1 + tan²A\n= 1 + (x − 1/x)² = 1 + x² − 2 + 1/x²\n= x² + 1/x² − 1",
    "exam": "CGL - 21 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 747,
    "question": "Find the value of cos²90° + sin²30°.",
    "options": [
      "3/4",
      "1/2",
      "1/4",
      "1"
    ],
    "correct": 2,
    "answer": "1/4",
    "solution": "cos 90° = 0, sin 30° = 1/2\n0 + 1/4 = 1/4",
    "exam": "CGL - 21 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 748,
    "question": "If cos A = 5/13, then find the value of tan A + sec A.",
    "options": [
      "13/5",
      "17/5",
      "12/5",
      "5"
    ],
    "correct": 3,
    "answer": "5",
    "solution": "sin A = 12/13, so tan A = 12/5 and sec A = 13/5\ntan A + sec A = 25/5 = 5",
    "exam": "CGL - 21 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 749,
    "question": "If A + B = C, then tan A tan B tan C = ?",
    "options": [
      "tan C + tan A − tan B",
      "tan C + tan A + tan B",
      "tan A − tan B − tan C",
      "tan C − tan A − tan B"
    ],
    "correct": 3,
    "answer": "tan C − tan A − tan B",
    "solution": "tan C = tan(A + B) = (tan A + tan B)/(1 − tan A tan B).\ntan C − tan A tan B tan C = tan A + tan B.\nSo tan A tan B tan C = tan C − tan A − tan B.",
    "exam": "CGL - 22 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 750,
    "question": "The value of 1/(1 + cot² x)² + tan² x/(1 + tan² x)² + 1/(1 + tan² x) is:",
    "options": [
      "4",
      "5",
      "3",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "1/(1 + cot² x)² = sin⁴ x; tan² x/sec⁴ x = sin² x cos² x; 1/sec² x = cos² x.\nSum = sin² x(sin² x + cos² x) + cos² x = sin² x + cos² x = 1.",
    "exam": "CGL - 22 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 751,
    "question": "Convert 20° to radians.",
    "options": [
      "π/9",
      "5π/6",
      "π/6",
      "11π/6"
    ],
    "correct": 0,
    "answer": "π/9",
    "solution": "Radians = degrees × π/180.\n20 × π/180 = π/9.",
    "exam": "CGL - 22 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 752,
    "question": "If tan θ = 3/4, then find sec θ.",
    "options": [
      "4/3",
      "5/4",
      "5/3",
      "5/2"
    ],
    "correct": 1,
    "answer": "5/4",
    "solution": "sec² θ = 1 + tan² θ = 1 + 9/16 = 25/16.\nsec θ = 5/4.",
    "exam": "CGL - 22 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 753,
    "question": "Points P and Q are on the same side of a tower. The angles of elevation are 30° and 45°. The distance between them is 56 m. Find the height of the tower. (Use √3 = 1.732)",
    "options": [
      "70.5 m",
      "70.2 m",
      "79.2 m",
      "76.5 m"
    ],
    "correct": 3,
    "answer": "76.5 m",
    "solution": "From Q (45°) the distance = h; from P (30°) the distance = h√3.\nh√3 − h = 56, so h = 56/0.732.\nh ≈ 76.5 m.",
    "exam": "CGL - 22 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 754,
    "question": "In a right-angled triangle ABC right-angled at C, what is the value of tan A · tan B?",
    "options": [
      "0",
      "1",
      "2",
      "-1"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "A + B = 90°, so tan B = cot A.\ntan A × cot A = 1.",
    "exam": "CGL - 22 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 755,
    "question": "Evaluate: cosec 31° − sec 59°",
    "options": [
      "2",
      "1",
      "−1",
      "0"
    ],
    "correct": 3,
    "answer": "0",
    "solution": "sec 59° = cosec(90° − 59°) = cosec 31°.\nSo the difference = 0.",
    "exam": "CGL - 22 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 756,
    "question": "If sin θ = 8/17 and θ is an acute angle, find the value of 6(cosec θ − cot θ).",
    "options": [
      "1/3",
      "3/2",
      "4/3",
      "5/2"
    ],
    "correct": 1,
    "answer": "3/2",
    "solution": "cos θ = 15/17, so cosec θ = 17/8 and cot θ = 15/8.\ncosec θ − cot θ = 2/8 = 1/4\n6 × 1/4 = 3/2",
    "exam": "CGL - 22 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 757,
    "question": "If sin θ + cos θ = √2 cos θ for an acute angle θ, then what is the value of cos θ − sin θ?",
    "options": [
      "√2 sin θ",
      "√2 cos θ",
      "(1/√2) sin θ",
      "√3 cos θ"
    ],
    "correct": 0,
    "answer": "√2 sin θ",
    "solution": "sin θ = (√2 − 1) cos θ\ncos θ = sin θ/(√2 − 1) = (√2 + 1) sin θ\ncos θ − sin θ = √2 sin θ",
    "exam": "CGL - 22 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 758,
    "question": "If x = A sin θ and y = A cos θ, find x² + y².",
    "options": [
      "A",
      "A²",
      "2A²",
      "0"
    ],
    "correct": 1,
    "answer": "A²",
    "solution": "x² + y² = A²(sin²θ + cos²θ)\n= A²",
    "exam": "CGL - 22 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 759,
    "question": "Convert −90° to radians.",
    "options": [
      "−π/2",
      "−π",
      "−π/7",
      "−π/42"
    ],
    "correct": 0,
    "answer": "−π/2",
    "solution": "Radians = degrees × π/180\n−90 × π/180 = −π/2",
    "exam": "CGL - 22 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 760,
    "question": "What is the value of (1 + tan²θ) × cos²θ?",
    "options": [
      "1",
      "sin²θ",
      "sec²θ",
      "tan²θ"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "1 + tan²θ = sec²θ\nsec²θ × cos²θ = 1",
    "exam": "CGL - 22 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 761,
    "question": "A building is 150 m high. The angles of depression of two points on the same line are 45° and 60°. Find the approximate distance between them. (Use √3 = 1.732)",
    "options": [
      "69 m",
      "56 m",
      "63 m",
      "72 m"
    ],
    "correct": 2,
    "answer": "63 m",
    "solution": "Points on the same side: distances 150/tan45° = 150 and 150/tan60° = 150/√3 = 86.6\nDistance between them = 150 − 86.6 = 63.4 ≈ 63 m",
    "exam": "CGL - 22 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 762,
    "question": "If A and B are acute angles such that tan A · tan B = 1, what is the value of A + B?",
    "options": [
      "0°",
      "90°",
      "180°",
      "270°"
    ],
    "correct": 1,
    "answer": "90°",
    "solution": "tan A = 1/tan B = cot B = tan(90° − B)\nSo A = 90° − B, giving A + B = 90°",
    "exam": "CGL - 22 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 763,
    "question": "Simplify: cot A + tan(90° − A)",
    "options": [
      "tan² A",
      "2 cot A",
      "cot A",
      "tan A"
    ],
    "correct": 1,
    "answer": "2 cot A",
    "solution": "tan(90° − A) = cot A\ncot A + cot A = 2 cot A",
    "exam": "CGL - 22 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 764,
    "question": "If cosB = p/q and B ∈ (0, π/2), then what is sinB in terms of p and q?",
    "options": [
      "√(q² − p²)/q",
      "√(q² + p²)/p",
      "√(q² − p²)/p",
      "p/√(q² − p²)"
    ],
    "correct": 0,
    "answer": "√(q² − p²)/q",
    "solution": "sin²B = 1 − cos²B = 1 − p²/q² = (q² − p²)/q².\nB is acute, so sinB is positive.\nsinB = √(q² − p²)/q.",
    "exam": "CGL - 22 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 765,
    "question": "If cosA = -4/5 and A lies in the 3rd quadrant, then find the value of cosA × cscA.",
    "options": [
      "3/4",
      "4/3",
      "-4/3",
      "-3/4"
    ],
    "correct": 1,
    "answer": "4/3",
    "solution": "In the 3rd quadrant sine is negative: sinA = −3/5.\ncscA = −5/3.\ncosA × cscA = (−4/5) × (−5/3) = 4/3.",
    "exam": "CGL - 22 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 766,
    "question": "If sin θ + cos θ = √6/2, then find sin³ θ + cos³ θ.",
    "options": [
      "3√6/8",
      "√6/4",
      "5√6/8",
      "3√2/4"
    ],
    "correct": 0,
    "answer": "3√6/8",
    "solution": "Squaring: 1 + 2 sinθ cosθ = 6/4, so sinθ cosθ = 1/4.\nsin³θ + cos³θ = (sinθ + cosθ)(1 − sinθ cosθ).\n= (√6/2)(3/4) = 3√6/8.",
    "exam": "CGL - 22 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 767,
    "question": "If cos(2x + 10°) = sin(3x − 20°), then what is the value of x?",
    "options": [
      "15°",
      "20°",
      "25°",
      "30°"
    ],
    "correct": 1,
    "answer": "20°",
    "solution": "cos A = sin B means A + B = 90° (for acute angles).\n2x + 10 + 3x − 20 = 90.\n5x = 100 → x = 20°.",
    "exam": "CGL - 22 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 768,
    "question": "If cos θ = 3/5, find the value of (2sin θ + 5cos θ)² + (5sin θ − 2cos θ)².",
    "options": [
      "29",
      "19",
      "39",
      "49"
    ],
    "correct": 0,
    "answer": "29",
    "solution": "Expand: 4sin²θ + 20sinθcosθ + 25cos²θ + 25sin²θ − 20sinθcosθ + 4cos²θ.\n= 29(sin²θ + cos²θ) = 29.\nThe value does not depend on cos θ.",
    "exam": "CGL - 22 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 769,
    "question": "If cos x = 3/5, then find cosec x in simplest form.",
    "options": [
      "3/4",
      "5/4",
      "4/3",
      "5/3"
    ],
    "correct": 1,
    "answer": "5/4",
    "solution": "sin x = √(1 − 9/25) = 4/5 (taking x acute).\ncosec x = 1/sin x = 5/4.",
    "exam": "CGL - 22 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 770,
    "question": "If sinX − cosX = 1/2, find the value of sin²X + cos²X − 2sinXcosX.",
    "options": [
      "1/4",
      "1",
      "1/2",
      "3/4"
    ],
    "correct": 0,
    "answer": "1/4",
    "solution": "sin²X + cos²X − 2sinXcosX = (sinX − cosX)².\n= (1/2)² = 1/4.",
    "exam": "CGL - 22 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 771,
    "question": "A man, 1.8 m tall, is standing on a 1.0 m high platform near its edge, to observe the top of a building. The building is at distance of 25√3 m away from the platform. The angle of elevation from his eye to the top of the building is 30°. The height (in m) of the building is:",
    "options": [
      "25.8",
      "27.8",
      "26.8",
      "28.8"
    ],
    "correct": 1,
    "answer": "27.8",
    "solution": "Eye level = 1.0 + 1.8 = 2.8 m\nHeight above eye level = 25√3 × tan 30° = 25√3 × 1/√3 = 25 m\nBuilding height = 25 + 2.8 = 27.8 m",
    "exam": "CGL - 23 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 772,
    "question": "If cosec²θ + 4sin²θ = 4, where 0° ≤ θ ≤ 90°, then find the value of θ.",
    "options": [
      "90°",
      "30°",
      "45°",
      "60°"
    ],
    "correct": 2,
    "answer": "45°",
    "solution": "Let s = sin²θ: 1/s + 4s = 4\n4s² − 4s + 1 = 0, so (2s − 1)² = 0 and s = 1/2\nsin θ = 1/√2, so θ = 45°",
    "exam": "CGL - 23 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 773,
    "question": "A balloon rises vertically. From a point 50 m away, the angle of elevation changes from 30° to 60° in 10 seconds. Find the approximate height gained and vertical speed.",
    "options": [
      "49.75 m, 7.78 m/s",
      "47.75 m, 5.78 m/s",
      "57.75 m, 5.78 m/s",
      "50.75 m, 6.78 m/s"
    ],
    "correct": 2,
    "answer": "57.75 m, 5.78 m/s",
    "solution": "Heights: 50 tan30° ≈ 28.87 m and 50 tan60° ≈ 86.60 m.\nHeight gained ≈ 86.60 − 28.87 ≈ 57.7 m.\nSpeed ≈ 57.7 ÷ 10 ≈ 5.78 m/s.\nClosest option: 57.75 m, 5.78 m/s.",
    "exam": "CGL - 23 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 774,
    "question": "If cosec θ + cot θ = 3, find the value of sin θ.",
    "options": [
      "10/3",
      "2/5",
      "3/5",
      "1/3"
    ],
    "correct": 2,
    "answer": "3/5",
    "solution": "cosec²θ − cot²θ = 1, so cosec θ − cot θ = 1/3.\nAdding: 2 cosec θ = 3 + 1/3 = 10/3, so cosec θ = 5/3.\nsin θ = 3/5.",
    "exam": "CGL - 23 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 775,
    "question": "If 5 cot θ = 12, find the value of (5 cos θ − sin θ)/(5 cos θ + sin θ).",
    "options": [
      "6/13",
      "7/13",
      "11/13",
      "12/13"
    ],
    "correct": 2,
    "answer": "11/13",
    "solution": "Divide top and bottom by sin θ: (5 cot θ − 1)/(5 cot θ + 1).\n= (12 − 1)/(12 + 1) = 11/13.",
    "exam": "CGL - 23 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 776,
    "question": "Convert π/6 radians to degrees.",
    "options": [
      "60°",
      "45°",
      "30°",
      "90°"
    ],
    "correct": 2,
    "answer": "30°",
    "solution": "π radians = 180°.\nπ/6 = 180° ÷ 6 = 30°.",
    "exam": "CGL - 23 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 777,
    "question": "A tower is 90 m high. The angles of depression of two ships are 30° and 45°. Find the approximate distance between the ships. Use (√3 = 1.732)",
    "options": [
      "60 m",
      "56 m",
      "66 m",
      "62 m"
    ],
    "correct": 2,
    "answer": "66 m",
    "solution": "Ships on the same side of the tower.\nDistances from the foot: 90/tan45° = 90 m and 90/tan30° = 90√3 ≈ 155.88 m.\nGap = 155.88 − 90 ≈ 66 m.",
    "exam": "CGL - 23 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 778,
    "question": "If cos θ + cos² θ = 1, find the value of sin² θ + sin⁴ θ.",
    "options": [
      "0",
      "2",
      "1",
      "-1"
    ],
    "correct": 2,
    "answer": "1",
    "solution": "cos θ = 1 − cos²θ = sin²θ.\nSo sin²θ + sin⁴θ = cos θ + cos²θ.\n= 1.",
    "exam": "CGL - 23 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 779,
    "question": "If sinθ + cosecθ = 2, what is the value of sinⁿθ + cosecⁿθ for any positive integer n?",
    "options": [
      "2",
      "2ⁿ",
      "2^(n−1)",
      "0"
    ],
    "correct": 0,
    "answer": "2",
    "solution": "sinθ + 1/sinθ = 2 holds only when sinθ = 1.\nThen cosecθ = 1 too.\nsinⁿθ + cosecⁿθ = 1 + 1 = 2.",
    "exam": "CGL - 23 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 780,
    "question": "A mechanical arm in a robotic assembly line rotates through an angle of 3π/4 radians during a precise welding operation. What is the measure of this rotation angle in degrees?",
    "options": [
      "120°",
      "135°",
      "145°",
      "150°"
    ],
    "correct": 1,
    "answer": "135°",
    "solution": "π radians = 180°.\n3π/4 = 3 × 180° ÷ 4 = 135°.",
    "exam": "CGL - 23 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 781,
    "question": "Simplify: (sin75° − sin15°)/(cos15° − cos75°)",
    "options": [
      "1",
      "0",
      "sin 60°",
      "cos 60°"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "sin75° = cos15° and sin15° = cos75°.\nSo the numerator equals the denominator.\nValue = 1.",
    "exam": "CGL - 23 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 782,
    "question": "If tanA + cotA = 2, then tan²A + cot²A = ?",
    "options": [
      "4",
      "5",
      "6",
      "2"
    ],
    "correct": 3,
    "answer": "2",
    "solution": "Square both sides: tan²A + cot²A + 2 tanA cotA = 4\ntanA cotA = 1, so tan²A + cot²A = 4 − 2 = 2",
    "exam": "CGL - 23 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 783,
    "question": "What is the value of sin²10° + sin²20° + sin²30° + … + sin²80°?",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correct": 3,
    "answer": "4",
    "solution": "sin²(90° − θ) = cos²θ, so sin²10° + sin²80° = 1\nPairs: (10°, 80°), (20°, 70°), (30°, 60°), (40°, 50°)\nSum = 4 × 1 = 4",
    "exam": "CGL - 23 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 784,
    "question": "From the top of a lighthouse of height 100 m, the angle of depression of a ship is 45°. How far is the ship from the lighthouse base?",
    "options": [
      "100 m",
      "200 m",
      "150 m",
      "250 m"
    ],
    "correct": 0,
    "answer": "100 m",
    "solution": "tan45° = height ÷ distance = 1\nDistance = 100 m",
    "exam": "CGL - 23 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 785,
    "question": "If tanθ = 1, find sec²θ.",
    "options": [
      "2",
      "0",
      "1",
      "3"
    ],
    "correct": 0,
    "answer": "2",
    "solution": "sec²θ = 1 + tan²θ = 1 + 1 = 2",
    "exam": "CGL - 23 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 786,
    "question": "If cscA − cotA = q, then what is cscA in terms of q?",
    "options": [
      "(q² + 1)/(2q)",
      "(q² − 1)/(2q)",
      "(q² + 1)/q",
      "(q² − 1)/q"
    ],
    "correct": 0,
    "answer": "(q² + 1)/(2q)",
    "solution": "csc²A − cot²A = 1, so cscA + cotA = 1/q\nAdd the two equations: 2cscA = q + 1/q\ncscA = (q² + 1)/(2q)",
    "exam": "CGL - 23 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 787,
    "question": "If cosB = 0.8, what is the value of cotB?",
    "options": [
      "0.75",
      "1.33",
      "1.25",
      "0.60"
    ],
    "correct": 1,
    "answer": "1.33",
    "solution": "sinB = √(1 − 0.64) = 0.6\ncotB = 0.8 ÷ 0.6 ≈ 1.33",
    "exam": "CGL - 23 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 788,
    "question": "Which of the following is true for all acute angles B?",
    "options": [
      "cos B = sin(90° − B)",
      "cos B = cos(90° − B)",
      "tan B = sec(90° − B)",
      "cot B = csc(90° − B)"
    ],
    "correct": 0,
    "answer": "cos B = sin(90° − B)",
    "solution": "Complementary identity: sin(90° − B) = cos B\nThe others hold only for special angles",
    "exam": "CGL - 23 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 789,
    "question": "If sin x = cos(x + 20°), then what is the value of x?",
    "options": [
      "35°",
      "25°",
      "18°",
      "20°"
    ],
    "correct": 0,
    "answer": "35°",
    "solution": "sin x = cos(90° − x), so 90° − x = x + 20°.\n2x = 70°, so x = 35°.",
    "exam": "CGL - 23 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 790,
    "question": "Convert 0.5 radians to degrees.",
    "options": [
      "25.7°",
      "28.65°",
      "45.24°",
      "57.3°"
    ],
    "correct": 1,
    "answer": "28.65°",
    "solution": "1 radian = 180/π ≈ 57.3°.\n0.5 radian = 0.5 × 57.3 ≈ 28.65°.",
    "exam": "CGL - 23 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 791,
    "question": "If sinA = 4/5 and A lies in 2nd quadrant, find the value of (1 + tanA)(1 − tanA).",
    "options": [
      "-9/25",
      "16/25",
      "1/9",
      "-7/9"
    ],
    "correct": 3,
    "answer": "-7/9",
    "solution": "In the 2nd quadrant cos A = −3/5, so tan A = −4/3.\n(1 + tanA)(1 − tanA) = 1 − tan²A.\n= 1 − 16/9 = −7/9.",
    "exam": "CGL - 23 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 792,
    "question": "A kite is soaring at an altitude of 75 meters above the ground, with its string temporarily secured to a point on the ground. The angle of elevation of the string relative to the ground is 30 degrees. Given that the string remains taut, what is the length of the string?",
    "options": [
      "75 m",
      "75√3 m",
      "150 m",
      "150√3 m"
    ],
    "correct": 2,
    "answer": "150 m",
    "solution": "sin 30° = height ÷ string length.\nLength = 75 ÷ (1/2) = 150 m.",
    "exam": "CGL - 23 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 793,
    "question": "If sin x = cos(2x − 10°), find the value of x.",
    "options": [
      "25.52°",
      "33.33°",
      "40°",
      "50°"
    ],
    "correct": 1,
    "answer": "33.33°",
    "solution": "sin x = cos(90° − x), so 90° − x = 2x − 10°.\n3x = 100°, x = 33.33°.",
    "exam": "CGL - 23 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 794,
    "question": "If sinA = x, then what is the value of tanA in terms of x?",
    "options": [
      "x/√(1 − x²)",
      "√(1 − x²)/x",
      "1/x",
      "x²"
    ],
    "correct": 0,
    "answer": "x/√(1 − x²)",
    "solution": "cos A = √(1 − sin²A) = √(1 − x²).\ntan A = sin A ÷ cos A = x/√(1 − x²).",
    "exam": "CGL - 23 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 795,
    "question": "If sinA = 3/5 and A lies in the 2nd quadrant, what is the value of tanA?",
    "options": [
      "−3/4",
      "−2/5",
      "2/5",
      "7/5"
    ],
    "correct": 0,
    "answer": "−3/4",
    "solution": "In the 2nd quadrant cos A is negative: cos A = −4/5.\ntan A = (3/5) ÷ (−4/5) = −3/4.",
    "exam": "CGL - 23 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 796,
    "question": "What is the radian measure of an angle of 150°?",
    "options": [
      "5π/6",
      "3π/4",
      "2π/3",
      "7π/6"
    ],
    "correct": 0,
    "answer": "5π/6",
    "solution": "Radians = degrees × π/180\n150 × π/180 = 5π/6",
    "exam": "CGL - 24 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 797,
    "question": "In ∆ABC, ∠C = 90°, and tan A = √6, then find the value of sin A?",
    "options": [
      "√6/√7",
      "1",
      "√3/2",
      "0"
    ],
    "correct": 0,
    "answer": "√6/√7",
    "solution": "Opposite = √6, adjacent = 1\nHypotenuse = √(6 + 1) = √7\nsin A = √6/√7",
    "exam": "CGL - 24 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 798,
    "question": "A 20-metre-tall building has an observer at the top looking at a point on the ground. If the line of sight to that point makes a downward-facing angle of 45°, what is the horizontal distance from the building's base to that point?",
    "options": [
      "10 m",
      "40 m",
      "20 m",
      "20√2 m"
    ],
    "correct": 2,
    "answer": "20 m",
    "solution": "tan45° = 20 ÷ distance = 1\nDistance = 20 m",
    "exam": "CGL - 24 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 799,
    "question": "Convert 210° to radians.",
    "options": [
      "7π/6",
      "5π/4",
      "11π/6",
      "3π/2"
    ],
    "correct": 0,
    "answer": "7π/6",
    "solution": "210 × π/180 = 7π/6",
    "exam": "CGL - 24 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 800,
    "question": "A lighthouse is 180 m high. The angles of depression of two points are 45° and 60°. Find the approximate distance between the two points. (Use √3 = 1.732)",
    "options": [
      "67 m",
      "81 m",
      "76 m",
      "70 m"
    ],
    "correct": 2,
    "answer": "76 m",
    "solution": "Taking both points on the same side of the lighthouse\nAt 45°: distance = 180 m\nAt 60°: distance = 180/√3 = 60√3 ≈ 103.92 m\nGap = 180 − 103.92 ≈ 76 m",
    "exam": "CGL - 24 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 801,
    "question": "If sinθ + cosθ = 7/5, find the value of sinθ · cosθ.",
    "options": [
      "2/25",
      "13/25",
      "12/25",
      "0"
    ],
    "correct": 2,
    "answer": "12/25",
    "solution": "Square: 1 + 2 sinθ cosθ = 49/25\n2 sinθ cosθ = 24/25\nsinθ cosθ = 12/25",
    "exam": "CGL - 24 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 802,
    "question": "What is the value of 25sec²θ − 25tan²θ + 16cosec²θ − 16cot²θ for an acute angle θ?",
    "options": [
      "41",
      "49",
      "81",
      "20"
    ],
    "correct": 0,
    "answer": "41",
    "solution": "sec²θ − tan²θ = 1 and cosec²θ − cot²θ = 1\nValue = 25 + 16 = 41",
    "exam": "CGL - 24 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 803,
    "question": "How many solutions does the equation sinθ = 1/2 have for 0° ≤ θ ≤ 90°?",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "sinθ increases from 0 to 1 on 0° to 90°\nOnly θ = 30° gives 1/2, so one solution",
    "exam": "CGL - 24 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 804,
    "question": "Evaluate: sinθ/cos(90° − θ) + cosθ/sin(90° − θ)",
    "options": [
      "−2",
      "1",
      "2",
      "−1"
    ],
    "correct": 2,
    "answer": "2",
    "solution": "cos(90° − θ) = sinθ and sin(90° − θ) = cosθ\nValue = 1 + 1 = 2",
    "exam": "CGL - 24 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 805,
    "question": "If tanθ₁ · tanθ₂ = 2, then find the value of cos(θ₁ − θ₂)/cos(θ₁ + θ₂).",
    "options": [
      "−3",
      "3",
      "−4",
      "4"
    ],
    "correct": 0,
    "answer": "−3",
    "solution": "Divide top and bottom by cosθ₁ cosθ₂\nRatio = (1 + tanθ₁ tanθ₂)/(1 − tanθ₁ tanθ₂)\n= (1 + 2)/(1 − 2) = −3",
    "exam": "CGL - 24 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 806,
    "question": "In a right triangle ABC with ∠B = 90°, simplify: (sinA + cosC)/(sinC + cosA)",
    "options": [
      "cot A",
      "tan A",
      "1",
      "sin A"
    ],
    "correct": 1,
    "answer": "tan A",
    "solution": "A + C = 90°, so cosC = sinA and sinC = cosA\nExpression = 2sinA/2cosA = tan A",
    "exam": "CGL - 24 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 807,
    "question": "For a vertical tower of height h standing on horizontal ground, the angle of elevation from a point on the ground at a horizontal distance d from its base is θ. If the height of the tower is increased by 20% and then further increased by 25%, while the distance of the observer is first decreased by 20% and then increased by 25%, then the new angle of elevation θ′ satisfies:",
    "options": [
      "tanθ′ = (15/8) tanθ",
      "tanθ′ = (3/2) tanθ",
      "tanθ′ = (5/4) tanθ",
      "tanθ′ = tanθ"
    ],
    "correct": 1,
    "answer": "tanθ′ = (3/2) tanθ",
    "solution": "New height = h × 1.2 × 1.25 = 1.5h\nNew distance = d × 0.8 × 1.25 = d\ntanθ′ = 1.5h/d = (3/2) tanθ",
    "exam": "CGL - 24 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 808,
    "question": "From a point exactly midway between two towers P and Q, the angles of elevation of their tops are 30° and 45° respectively. Find the ratio of the height of P to that of Q.",
    "options": [
      "√3 : 1",
      "√3 : 2",
      "1 : √3",
      "2 : √3"
    ],
    "correct": 2,
    "answer": "1 : √3",
    "solution": "Let the distance to each tower be d.\nHeight of P = d tan 30° = d/√3, height of Q = d tan 45° = d\nRatio = 1/√3 : 1 = 1 : √3",
    "exam": "CGL - 24 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 809,
    "question": "Simplify: (tan A + cot A) / (sec A · cosec A)",
    "options": [
      "0",
      "1",
      "3",
      "2"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "tan A + cot A = (sin²A + cos²A)/(sin A cos A) = 1/(sin A cos A)\nsec A · cosec A = 1/(sin A cos A)\nRatio = 1",
    "exam": "CGL - 24 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 810,
    "question": "If k · tan 45° · sin 60° · cos 30° = (sec²45° · cot 30°) / (cosec 60° · tan 60°), then find the value of k.",
    "options": [
      "4/√7",
      "1/2",
      "4/√3",
      "5/6"
    ],
    "correct": 2,
    "answer": "4/√3",
    "solution": "LHS = k × 1 × (√3/2) × (√3/2) = 3k/4\nRHS = (2 × √3) / ((2/√3) × √3) = 2√3/2 = √3\n3k/4 = √3, so k = 4√3/3 = 4/√3",
    "exam": "CGL - 24 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 811,
    "question": "Find the value of (cos θ/(1 + sin θ) + (1 + sin θ)/cos θ) × (1/(tan θ + cot θ)).",
    "options": [
      "2 sin θ",
      "2 tan θ",
      "2 cos θ",
      "cos θ"
    ],
    "correct": 0,
    "answer": "2 sin θ",
    "solution": "First bracket = (cos²θ + (1 + sin θ)²)/((1 + sin θ)cos θ) = (2 + 2 sin θ)/((1 + sin θ)cos θ) = 2/cos θ\n1/(tan θ + cot θ) = sin θ cos θ\nProduct = 2 sin θ",
    "exam": "CGL - 24 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 812,
    "question": "Simplify: sin θ · sec(90° − θ) − cos θ · cosec(90° − θ) + tan θ · cot(90° − θ)",
    "options": [
      "sin²θ",
      "1",
      "tan²θ",
      "sec²θ"
    ],
    "correct": 2,
    "answer": "tan²θ",
    "solution": "sec(90° − θ) = cosec θ, so sin θ · cosec θ = 1\ncosec(90° − θ) = sec θ, so cos θ · sec θ = 1\ncot(90° − θ) = tan θ, so the last term is tan²θ\nTotal = 1 − 1 + tan²θ = tan²θ",
    "exam": "CGL - 24 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 813,
    "question": "Points A and B lie on the same straight horizontal line, on the same side of a vertical hill. The angle of elevation of the top of the hill from A is 30°, and from B is 45°. The distance between A and B is 20 m, with B closer to the hill. Find the height of the hill.",
    "options": [
      "20(√3 − 1) m",
      "20(√3 + 1) m",
      "20√3 m",
      "10(1 + √3) m"
    ],
    "correct": 3,
    "answer": "10(1 + √3) m",
    "solution": "From B: distance to hill = h (tan 45° = 1)\nFrom A: h = (h + 20)/√3, so h(√3 − 1) = 20\nh = 20/(√3 − 1) = 10(√3 + 1) m",
    "exam": "CGL - 24 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 814,
    "question": "A man observes the top of a pole with an angle of elevation of 45°. He walks 15 m towards the pole, and the angle of elevation becomes 60°. What is the height of the pole?",
    "options": [
      "15(√3−1) m",
      "15(3−√3) m",
      "15(√3+1)/2 m",
      "15(3+√3)/2 m"
    ],
    "correct": 3,
    "answer": "15(3+√3)/2 m",
    "solution": "Let height = h. From 60°: distance = h/√3. From 45°: distance = h\nh − h/√3 = 15 ⇒ h(√3 − 1)/√3 = 15\nh = 15√3/(√3 − 1) = 15√3(√3 + 1)/2\nh = 15(3 + √3)/2 m",
    "exam": "CGL - 24 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 815,
    "question": "If sec A = 13/12 and A is acute, find sin A.",
    "options": [
      "5/13",
      "12/13",
      "5/12",
      "13/5"
    ],
    "correct": 0,
    "answer": "5/13",
    "solution": "cos A = 12/13\nsin A = √(1 − 144/169) = √(25/169) = 5/13",
    "exam": "CGL - 24 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 816,
    "question": "Convert 2π/3 radians to degrees.",
    "options": [
      "120°",
      "90°",
      "180°",
      "60°"
    ],
    "correct": 0,
    "answer": "120°",
    "solution": "π radians = 180°\n2π/3 = (2/3) × 180° = 120°",
    "exam": "CGL - 24 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 817,
    "question": "If A + B = 90° and tan A = 2, determine the value of tan A × tan B.",
    "options": [
      "2",
      "1",
      "4",
      "1/2"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "B = 90° − A, so tan B = cot A = 1/2\ntan A × tan B = 2 × 1/2 = 1",
    "exam": "CGL - 24 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 818,
    "question": "If 1 + cot²θ = cosec²θ, then what is the value of cosec²60° − cot²60°?",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "From the identity, cosec²θ − cot²θ = 1 for every θ\nSo cosec²60° − cot²60° = 1",
    "exam": "CGL - 24 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 819,
    "question": "If tan A = 3/4, then what is the value of sin A?",
    "options": [
      "3/5",
      "4/5",
      "5/3",
      "1"
    ],
    "correct": 0,
    "answer": "3/5",
    "solution": "Take opposite = 3, adjacent = 4\nHypotenuse = √(9 + 16) = 5\nsin A = 3/5",
    "exam": "CGL - 24 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 820,
    "question": "If cos(90° − θ) = x and θ is acute, then what is the value of cos θ in terms of x?",
    "options": [
      "√(1 − x²)",
      "x",
      "1/x",
      "Undefined"
    ],
    "correct": 0,
    "answer": "√(1 − x²)",
    "solution": "cos(90° − θ) = sin θ = x\ncos θ = √(1 − sin²θ) = √(1 − x²)",
    "exam": "CGL - 24 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 821,
    "question": "Two ships positioned on opposite sides of a lighthouse observe the angles of elevation to the top of the lighthouse, which are 30° and 45° respectively. Given that the height of the lighthouse is 100 meters, determine the distance between the two ships.",
    "options": [
      "100(√3 − 1) m",
      "100√3 m",
      "100(1/√3 + 1) m",
      "100(√3 + 1) m"
    ],
    "correct": 3,
    "answer": "100(√3 + 1) m",
    "solution": "Ship at 30°: distance = 100/tan30° = 100√3 m\nShip at 45°: distance = 100/tan45° = 100 m\nThey are on opposite sides, so add\nDistance = 100(√3 + 1) m",
    "exam": "CGL - 24 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 822,
    "question": "If sec A − tan A = 1/3, then what is the value of sec A + tan A?",
    "options": [
      "9",
      "3",
      "4",
      "1"
    ],
    "correct": 1,
    "answer": "3",
    "solution": "(sec A − tan A)(sec A + tan A) = sec²A − tan²A = 1\nsec A + tan A = 1 ÷ (1/3) = 3",
    "exam": "CGL - 24 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 823,
    "question": "What is 3π/4 radians in degrees?",
    "options": [
      "45°",
      "60°",
      "90°",
      "135°"
    ],
    "correct": 3,
    "answer": "135°",
    "solution": "π radians = 180°\n3π/4 = (3/4) × 180° = 135°",
    "exam": "CGL - 24 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 824,
    "question": "If sin(x) = cos(3x − 30°), what is the value of x?",
    "options": [
      "30°",
      "25°",
      "18°",
      "20°"
    ],
    "correct": 0,
    "answer": "30°",
    "solution": "sin x = cos(90° − x)\nSo x + (3x − 30°) = 90°\n4x = 120° ⇒ x = 30°",
    "exam": "CGL - 24 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 825,
    "question": "If sin A = cos B and both A and B are acute, what is A + B?",
    "options": [
      "60°",
      "90°",
      "120°",
      "180°"
    ],
    "correct": 1,
    "answer": "90°",
    "solution": "sin A = cos B = sin(90° − B)\nSince both are acute, A = 90° − B\nSo A + B = 90°",
    "exam": "CGL - 25 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 826,
    "question": "If cot A = 3 and A is acute, then find sin A.",
    "options": [
      "√10/10",
      "√10/5",
      "√10/9",
      "√9/10"
    ],
    "correct": 0,
    "answer": "√10/10",
    "solution": "cot A = 3 means adjacent = 3, opposite = 1\nHypotenuse = √(9 + 1) = √10\nsin A = 1/√10 = √10/10",
    "exam": "CGL - 25 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 827,
    "question": "If sin A = 3/5 then what is sin²A + cos²A − 2 sin A cos A?",
    "options": [
      "1",
      "0",
      "1/25",
      "1/5"
    ],
    "correct": 2,
    "answer": "1/25",
    "solution": "The expression is (sin A − cos A)².\nsin A = 3/5 gives cos A = 4/5 (A acute)\n(3/5 − 4/5)² = (−1/5)² = 1/25",
    "exam": "CGL - 25 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 828,
    "question": "If cosec A − sin A = 2, then find the value of sin A.",
    "options": [
      "−1 + √2",
      "3 + √2",
      "√3 + 2",
      "No real value"
    ],
    "correct": 0,
    "answer": "−1 + √2",
    "solution": "Let s = sin A: 1/s − s = 2\ns² + 2s − 1 = 0, so s = −1 ± √2\nOnly −1 + √2 lies in [−1, 1]",
    "exam": "CGL - 25 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 829,
    "question": "If sin θ = 8/17 and θ lies in the 2nd quadrant, find cos θ.",
    "options": [
      "−15/17",
      "12/17",
      "14/17",
      "−12/17"
    ],
    "correct": 0,
    "answer": "−15/17",
    "solution": "cos² θ = 1 − 64/289 = 225/289\ncos θ = ±15/17\nIn the 2nd quadrant cos is negative, so cos θ = −15/17",
    "exam": "CGL - 25 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 830,
    "question": "If sin A = 3/5 and A is acute, then find the value of tan A × cot(90° − A).",
    "options": [
      "1",
      "9/16",
      "9/6",
      "5/5"
    ],
    "correct": 1,
    "answer": "9/16",
    "solution": "cot(90° − A) = tan A\nsin A = 3/5 gives cos A = 4/5, tan A = 3/4\nProduct = tan² A = 9/16",
    "exam": "CGL - 25 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 831,
    "question": "If tan A + sec A = 5, then what is the value of tan A?",
    "options": [
      "5/2",
      "12/5",
      "3/4",
      "4/5"
    ],
    "correct": 1,
    "answer": "12/5",
    "solution": "sec² A − tan² A = 1, so sec A − tan A = 1/5\nSubtracting: 2 tan A = 5 − 1/5 = 24/5\ntan A = 12/5",
    "exam": "CGL - 25 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 832,
    "question": "If sin A + cos A = √3/2, find sin² A + cos² A + 2 sin A cos A.",
    "options": [
      "1",
      "√3",
      "3/4",
      "1/2"
    ],
    "correct": 2,
    "answer": "3/4",
    "solution": "sin² A + cos² A + 2 sin A cos A = (sin A + cos A)²\n= (√3/2)² = 3/4",
    "exam": "CGL - 25 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 833,
    "question": "If tan x = cot(3x − 30°), find x.",
    "options": [
      "20°",
      "25°",
      "30°",
      "35°"
    ],
    "correct": 2,
    "answer": "30°",
    "solution": "tan x = cot(90° − x), so 90° − x = 3x − 30°\n4x = 120°, x = 30°",
    "exam": "CGL - 25 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 834,
    "question": "If 3 cot A = 4, then find the value of (3 sin A − 4 cos A).",
    "options": [
      "−7/5",
      "−2/5",
      "2/5",
      "7/5"
    ],
    "correct": 0,
    "answer": "−7/5",
    "solution": "cot A = 4/3, so (taking A acute) sin A = 3/5, cos A = 4/5\n3 sin A − 4 cos A = 9/5 − 16/5 = −7/5",
    "exam": "CGL - 26 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 835,
    "question": "Convert 1.5 radians to degrees.",
    "options": [
      "90.56°",
      "120°",
      "85.94°",
      "180°"
    ],
    "correct": 2,
    "answer": "85.94°",
    "solution": "Degrees = radians × 180/π\n1.5 × 57.296 ≈ 85.94°",
    "exam": "CGL - 26 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 836,
    "question": "If sin x = cos(3x − 20°), what is the value of x?",
    "options": [
      "25°",
      "27.5°",
      "30°",
      "35.8°"
    ],
    "correct": 1,
    "answer": "27.5°",
    "solution": "sin x = cos(90° − x), so 90° − x = 3x − 20°\n4x = 110°, x = 27.5°",
    "exam": "CGL - 26 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 837,
    "question": "If tan A + sec A = 3, find tan A.",
    "options": [
      "3/2",
      "4/3",
      "5/4",
      "2/3"
    ],
    "correct": 1,
    "answer": "4/3",
    "solution": "sec² A − tan² A = 1, so sec A − tan A = 1/3\nSubtracting: 2 tan A = 3 − 1/3 = 8/3\ntan A = 4/3",
    "exam": "CGL - 26 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 838,
    "question": "From a location on a bridge spanning a river, the angles of depression to the banks on either side are 30° and 45°. Given that the bridge is 50 meters above the banks, what is the width of the river?",
    "options": [
      "50(√3 − 1) m",
      "50√3 m",
      "50(1 + 1/√3) m",
      "50(√3 + 1) m"
    ],
    "correct": 3,
    "answer": "50(√3 + 1) m",
    "solution": "Distance to the bank at 30° = 50 cot 30° = 50√3\nDistance to the bank at 45° = 50 cot 45° = 50\nThe banks are on opposite sides, so width = 50√3 + 50 = 50(√3 + 1) m",
    "exam": "CGL - 26 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 839,
    "question": "From the top of a 50 m tower, the angles of depression of two objects on the same side of the tower are 45° and 60°. Find the distance between the objects.",
    "options": [
      "8.87 m",
      "21.13 m",
      "28.7 m",
      "28.87 m"
    ],
    "correct": 1,
    "answer": "21.13 m",
    "solution": "Far object: 50 cot 45° = 50 m\nNear object: 50 cot 60° = 50/√3 ≈ 28.87 m\nDistance = 50 − 28.87 = 21.13 m",
    "exam": "CGL - 26 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 840,
    "question": "If sin θ = 5/13, what is cot θ?",
    "options": [
      "12/5",
      "5/12",
      "13/12",
      "12/13"
    ],
    "correct": 0,
    "answer": "12/5",
    "solution": "Opposite = 5, hypotenuse = 13, so adjacent = 12\ncot θ = adjacent/opposite = 12/5",
    "exam": "CGL - 26 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 841,
    "question": "If sin(2x + 15°) = cos(x − 5°), what is the value of x?",
    "options": [
      "26.67",
      "30",
      "45.57",
      "60"
    ],
    "correct": 0,
    "answer": "26.67",
    "solution": "sin A = cos B means A + B = 90°\n2x + 15 + x − 5 = 90, so 3x = 80\nx ≈ 26.67°",
    "exam": "CGL - 26 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 842,
    "question": "In ΔABC, right-angled at C, if sin A = 5/13, then cos B = ?",
    "options": [
      "5/13",
      "2/13",
      "7/13",
      "9/13"
    ],
    "correct": 0,
    "answer": "5/13",
    "solution": "A + B = 90° since C = 90°\ncos B = cos(90° − A) = sin A = 5/13",
    "exam": "CGL - 26 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 843,
    "question": "Convert 3° to radians.",
    "options": [
      "5π/180",
      "5π/360",
      "π/60",
      "π/180"
    ],
    "correct": 2,
    "answer": "π/60",
    "solution": "1° = π/180 radian\n3° = 3π/180 = π/60",
    "exam": "CGL - 26 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 844,
    "question": "If A + B = 90°, and sin A = 5/13, then what is cos B?",
    "options": [
      "5/13",
      "12/13",
      "13/5",
      "1"
    ],
    "correct": 0,
    "answer": "5/13",
    "solution": "B = 90° − A\ncos B = sin A = 5/13",
    "exam": "CGL - 26 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 845,
    "question": "If tan A = 3/4, find sin A.",
    "options": [
      "3/5",
      "4/5",
      "5/3",
      "5/4"
    ],
    "correct": 0,
    "answer": "3/5",
    "solution": "Opposite = 3, adjacent = 4, hypotenuse = 5\nsin A = 3/5",
    "exam": "CGL - 26 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 846,
    "question": "If cosec A + cot A = 7, find the value of tan A.",
    "options": [
      "24/7",
      "5/12",
      "7/24",
      "12/5"
    ],
    "correct": 2,
    "answer": "7/24",
    "solution": "cosec²A − cot²A = 1 → cosec A − cot A = 1/7\nSubtracting: 2 cot A = 7 − 1/7 = 48/7 → cot A = 24/7\ntan A = 7/24",
    "exam": "CGL - 27 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 847,
    "question": "In a right triangle ABC with ∠B = 90°, sin A = ?",
    "options": [
      "tan C",
      "sin C",
      "cos C",
      "sec C"
    ],
    "correct": 2,
    "answer": "cos C",
    "solution": "A + C = 90°\nsin A = sin(90° − C) = cos C",
    "exam": "CGL - 27 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 848,
    "question": "From a point on level ground, the angle of elevation of the top of Tower A is greater than that of Tower B. If Tower A is known to be farther from the observer than Tower B, then which statement must be true?",
    "options": [
      "Tower A is taller than Tower B.",
      "Tower B is taller than Tower A.",
      "Both towers have equal heights.",
      "No conclusion can be drawn without knowing exact distances."
    ],
    "correct": 0,
    "answer": "Tower A is taller than Tower B.",
    "solution": "tan(elevation) = height ÷ distance\nhA/dA > hB/dB with dA > dB\nSo hA > hB × (dA/dB) > hB: Tower A is taller",
    "exam": "CGL - 27 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 849,
    "question": "If sec θ = 13/12 and θ is an acute angle, find the value of cosec θ − cot θ.",
    "options": [
      "12/5",
      "5/13",
      "1/5",
      "1/12"
    ],
    "correct": 2,
    "answer": "1/5",
    "solution": "cos θ = 12/13 → sin θ = 5/13\ncosec θ = 13/5, cot θ = 12/5\ncosec θ − cot θ = 1/5",
    "exam": "CGL - 27 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 850,
    "question": "If tan A = 2 tan B and both A and B are acute angles, what is the value of tan A/tan B?",
    "options": [
      "1/2",
      "2",
      "3",
      "1/3"
    ],
    "correct": 1,
    "answer": "2",
    "solution": "tan A = 2 tan B\nDivide both sides by tan B: tan A/tan B = 2",
    "exam": "CGL - 27 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 851,
    "question": "Evaluate: tan 3° · tan 15° · tan 27° · tan 39° · tan 45° · tan 51° · tan 63° · tan 75° · tan 87°",
    "options": [
      "−1",
      "0",
      "1",
      "√3"
    ],
    "correct": 2,
    "answer": "1",
    "solution": "tan x · tan(90° − x) = 1\nPairs: (3°, 87°), (15°, 75°), (27°, 63°), (39°, 51°) each give 1\ntan 45° = 1, so product = 1",
    "exam": "CGL - 27 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 852,
    "question": "Simplify: (sin θ + cos θ)/cos θ",
    "options": [
      "sec θ",
      "tan θ + 1",
      "sin θ + 1",
      "cos θ + 1"
    ],
    "correct": 1,
    "answer": "tan θ + 1",
    "solution": "(sin θ + cos θ)/cos θ = sin θ/cos θ + 1\n= tan θ + 1",
    "exam": "CGL - 27 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 853,
    "question": "If cos θ/(1 − sin θ) + cos θ/(1 + sin θ) = 4, then what is the value of θ (in degrees) where 0° < θ < 90°?",
    "options": [
      "45°",
      "60°",
      "75°",
      "90°"
    ],
    "correct": 1,
    "answer": "60°",
    "solution": "LHS = cos θ × 2/(1 − sin²θ) = 2/cos θ\n2/cos θ = 4, so cos θ = 1/2\nθ = 60°",
    "exam": "CGL - 27 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 854,
    "question": "The ratio between the height of the tower and the point at some distance is 5√3 : 5. What will be the angle of elevation?",
    "options": [
      "40°",
      "60°",
      "15°",
      "90°"
    ],
    "correct": 1,
    "answer": "60°",
    "solution": "tan θ = height/distance = 5√3/5 = √3\nθ = 60°",
    "exam": "CGL - 27 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 855,
    "question": "If cot θ = 1, what is cosec²θ?",
    "options": [
      "1",
      "4",
      "3",
      "2"
    ],
    "correct": 3,
    "answer": "2",
    "solution": "cosec²θ = 1 + cot²θ\n= 1 + 1 = 2",
    "exam": "CGL - 27 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 856,
    "question": "If secθ = 17/15 and θ is an acute angle, find 2(cosecθ − cotθ).",
    "options": [
      "1/4",
      "1/2",
      "2/3",
      "3/4"
    ],
    "correct": 1,
    "answer": "1/2",
    "solution": "cosθ = 15/17, so sinθ = 8/17\ncosecθ = 17/8, cotθ = 15/8\n2(17/8 − 15/8) = 2 × 1/4 = 1/2",
    "exam": "CGL - 28 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 857,
    "question": "If 2sinθ − 1 = 0, what is the value of the acute angle θ?",
    "options": [
      "30°",
      "45°",
      "60°",
      "90°"
    ],
    "correct": 0,
    "answer": "30°",
    "solution": "sinθ = 1/2\nθ = 30°",
    "exam": "CGL - 28 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 858,
    "question": "Evaluate: tan 30° tan 60° − sec 30° cosec 60° + sin² 30° + sin² 60°",
    "options": [
      "4/3",
      "2/3",
      "1",
      "5/3"
    ],
    "correct": 1,
    "answer": "2/3",
    "solution": "tan 30° tan 60° = 1\nsec 30° cosec 60° = (2/√3)(2/√3) = 4/3\nsin² 30° + sin² 60° = 1/4 + 3/4 = 1\n1 − 4/3 + 1 = 2/3",
    "exam": "CGL - 28 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 859,
    "question": "If A + B = C, find the value of tanA tanB tanC + tanA + tanB.",
    "options": [
      "tanC",
      "tanA + tanB",
      "1/tanC",
      "1/(tanA + tanB)"
    ],
    "correct": 0,
    "answer": "tanC",
    "solution": "tanC = tan(A + B) = (tanA + tanB)/(1 − tanA tanB)\ntanC − tanA tanB tanC = tanA + tanB\nSo tanA tanB tanC + tanA + tanB = tanC",
    "exam": "CGL - 28 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 860,
    "question": "If tan A + cot B = 2 and A + B = 90°, find A.",
    "options": [
      "90°",
      "30°",
      "60°",
      "45°"
    ],
    "correct": 3,
    "answer": "45°",
    "solution": "A + B = 90° → cot B = tan A\n2 tan A = 2 → tan A = 1\nA = 45°",
    "exam": "CGL - 28 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 861,
    "question": "A vertical building stands on horizontal ground. From a point A, the angle of elevation of the top of the building is 30°. After walking 50 m towards the building to a point B, the angle of elevation becomes 45°. From point B, the angle of elevation of the top of a vertical antenna fixed on top of the building is 60°. Find the height of the antenna.",
    "options": [
      "25 m",
      "50 m",
      "50√2 m",
      "25(√3 + 1) m"
    ],
    "correct": 1,
    "answer": "50 m",
    "solution": "Let building height h: B is h m away, A is h√3 m away\nh√3 − h = 50 → h = 25(√3 + 1)\nTop of antenna from B: h tan 60° = 25(3 + √3)\nAntenna = 25(3 + √3) − 25(√3 + 1) = 50 m",
    "exam": "CGL - 28 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 862,
    "question": "From a point exactly midway between two towers X and Y, the angles of elevation of their tops are 60° and 45° respectively. Find the ratio of the height of X to that of Y.",
    "options": [
      "√3 : 1",
      "√3 : 2",
      "2 : √3",
      "1 : √3"
    ],
    "correct": 0,
    "answer": "√3 : 1",
    "solution": "Let the distance from the point to each tower be d\nHeight of X = d tan 60° = √3d\nHeight of Y = d tan 45° = d\nRatio = √3 : 1",
    "exam": "CGL - 28 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 863,
    "question": "Simplify: √((1 + sin A)/(1 − sin A)).",
    "options": [
      "sin A + cos A",
      "sin A + cot A",
      "cos A + tan A",
      "sec A + tan A"
    ],
    "correct": 3,
    "answer": "sec A + tan A",
    "solution": "Multiply inside by (1 + sin A)/(1 + sin A)\n= √((1 + sin A)²/cos²A) = (1 + sin A)/cos A\n= sec A + tan A",
    "exam": "CGL - 28 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 864,
    "question": "If 0° < θ < 90°, find the value of √((1 − cos θ)/(1 + cos θ)) + cot θ.",
    "options": [
      "cosec θ",
      "cos θ",
      "sec θ",
      "tan θ"
    ],
    "correct": 0,
    "answer": "cosec θ",
    "solution": "√((1 − cos θ)/(1 + cos θ)) = (1 − cos θ)/sin θ\nAdd cot θ = cos θ/sin θ\nSum = 1/sin θ = cosec θ",
    "exam": "CGL - 28 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 865,
    "question": "If cot θ = x/y, then find the value of (x cos θ − y sin θ)/(x cos θ + y sin θ) − (x² − y²)/(x² + y²) + 2.",
    "options": [
      "x/y",
      "0",
      "y/x",
      "2"
    ],
    "correct": 3,
    "answer": "2",
    "solution": "Divide the first fraction by sin θ: (x cot θ − y)/(x cot θ + y)\nWith cot θ = x/y this becomes (x² − y²)/(x² + y²)\nThe two fractions cancel, leaving 2",
    "exam": "CGL - 28 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 866,
    "question": "Solve for acute θ: sin(θ + 30°) = cos(θ − 18°).",
    "options": [
      "36°",
      "42°",
      "39°",
      "45°"
    ],
    "correct": 2,
    "answer": "39°",
    "solution": "sin A = cos B means A + B = 90°\n(θ + 30°) + (θ − 18°) = 90°\n2θ = 78° → θ = 39°",
    "exam": "CGL - 28 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 867,
    "question": "A drone is flying at a constant height. At a certain instant, it is attached to a point O on the ground by a taut cable of length 50 m, and the angle of elevation of the drone from point O is 30°. The drone then moves horizontally towards point O until the angle of elevation becomes 60°. Find the total horizontal distance travelled by the drone.",
    "options": [
      "100√3 m",
      "50√3/3 m",
      "25√3 m",
      "50(√3 − 1) m"
    ],
    "correct": 1,
    "answer": "50√3/3 m",
    "solution": "Height = 50 sin 30° = 25 m; first horizontal distance = 50 cos 30° = 25√3 m\nAt 60°: horizontal distance = 25/tan 60° = 25/√3 m\nDistance moved = 25√3 − 25/√3 = 50/√3\n= 50√3/3 m",
    "exam": "CGL - 28 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 868,
    "question": "If tan A + cot A = 2 and A is an acute angle, find the value of tan^4 A + cot^4 A.",
    "options": [
      "2",
      "20",
      "22",
      "24"
    ],
    "correct": 0,
    "answer": "2",
    "solution": "t + 1/t = 2 gives t = 1, so tan A = cot A = 1\ntan^4 A + cot^4 A = 1 + 1 = 2",
    "exam": "CGL - 30 Sep 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 869,
    "question": "If sin A + cos A = 5/4, then find the value of tan A + cot A.",
    "options": [
      "32/9",
      "25/16",
      "9/32",
      "16/25"
    ],
    "correct": 0,
    "answer": "32/9",
    "solution": "Square: 1 + 2 sin A cos A = 25/16 → sin A cos A = 9/32\ntan A + cot A = 1/(sin A cos A)\n= 32/9",
    "exam": "CGL - 30 Sep 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 870,
    "question": "Evaluate the following expression: (sinθ/(1 + cosθ) + (1 + cosθ)/sinθ)(1/(tanθ + cotθ)).",
    "options": [
      "2 sinθ",
      "2 tanθ",
      "tanθ",
      "2 cosθ"
    ],
    "correct": 3,
    "answer": "2 cosθ",
    "solution": "First bracket = (sin²θ + 1 + 2cosθ + cos²θ)/(sinθ(1 + cosθ)) = 2/sinθ\ntanθ + cotθ = 1/(sinθ cosθ), so the second bracket = sinθ cosθ\nProduct = 2cosθ",
    "exam": "CGL - 30 Sep 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 871,
    "question": "From a point on the ground, the angle of elevation of the top of a tower is 30°. After walking 40 m towards the tower, the angle of elevation becomes 60°. Find the height of the tower.",
    "options": [
      "20√3 m",
      "10√3 m",
      "30√3 m",
      "40√3 m"
    ],
    "correct": 0,
    "answer": "20√3 m",
    "solution": "Distances from the tower: h√3 and h/√3\nh√3 − h/√3 = 40 → 2h/√3 = 40\nh = 20√3 m",
    "exam": "CGL - 30 Sep 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 872,
    "question": "A man observes the top of a tower at an angle of elevation of 30°. If the distance between the man and the tower is 100 meters, find the height of the tower.",
    "options": [
      "50 m",
      "57.7 m",
      "100 m",
      "86.6 m"
    ],
    "correct": 1,
    "answer": "57.7 m",
    "solution": "h = 100 × tan 30° = 100/√3\n≈ 57.7 m",
    "exam": "CGL - 5 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 873,
    "question": "If tan x = cot(3x − 30°), and x is an acute angle, find the value of x.",
    "options": [
      "70°",
      "7°",
      "130°",
      "30°"
    ],
    "correct": 3,
    "answer": "30°",
    "solution": "tan x = cot(90° − x), so 3x − 30° = 90° − x\n4x = 120°\nx = 30°",
    "exam": "CGL - 5 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 874,
    "question": "If A + B = C, then find the value of tanA tanB tanC.",
    "options": [
      "tanC − tanA + tanB",
      "tanC + tanA + tanB",
      "tanC + tanA − tanB",
      "tanC − tanA − tanB"
    ],
    "correct": 3,
    "answer": "tanC − tanA − tanB",
    "solution": "tanC = tan(A + B) = (tanA + tanB)/(1 − tanA tanB)\ntanC − tanA tanB tanC = tanA + tanB\ntanA tanB tanC = tanC − tanA − tanB",
    "exam": "CGL - 5 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 875,
    "question": "Simplify: tan(90° − 2θ)·tanθ·tan(90° − θ)·tan2θ, where 2θ is an acute angle.",
    "options": [
      "2",
      "0",
      "1",
      "cotθ"
    ],
    "correct": 2,
    "answer": "1",
    "solution": "tan(90° − 2θ) = cot2θ and tan(90° − θ) = cotθ\ncot2θ·tan2θ = 1 and tanθ·cotθ = 1\nProduct = 1",
    "exam": "CGL - 5 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 876,
    "question": "Simplify: (1 − cos²θ)(1 + tan²θ)",
    "options": [
      "1",
      "cot²θ",
      "sin²θ·sec²θ",
      "sec²θ"
    ],
    "correct": 2,
    "answer": "sin²θ·sec²θ",
    "solution": "1 − cos²θ = sin²θ\n1 + tan²θ = sec²θ\nProduct = sin²θ·sec²θ",
    "exam": "CGL - 5 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 877,
    "question": "The length of the shadow of a tower is 9 m when the sun's altitude is 30°. What is the height of the tower?",
    "options": [
      "4½ m",
      "9√3 m",
      "(9√3)/2 m",
      "3√3 m"
    ],
    "correct": 3,
    "answer": "3√3 m",
    "solution": "tan 30° = height/shadow\nHeight = 9 × 1/√3 = 9/√3 = 3√3 m",
    "exam": "CGL - 5 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 878,
    "question": "If cosθ = 0, then sin²θ = ?",
    "options": [
      "0",
      "1",
      "2",
      "3"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "sin²θ + cos²θ = 1\nsin²θ = 1 − 0 = 1",
    "exam": "CGL - 5 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 879,
    "question": "A projectile launch angle satisfies sine twice the angle is 0.8 and cosine twice the angle is 0.6. Calculate sum of fourth powers of sine and cosine of the launch angle to predict range stability.",
    "options": [
      "1",
      "0.6",
      "0.68",
      "0.72"
    ],
    "correct": 2,
    "answer": "0.68",
    "solution": "sin⁴θ + cos⁴θ = (sin²θ + cos²θ)² − 2sin²θcos²θ\n= 1 − (sin 2θ)²/2\n= 1 − 0.64/2 = 0.68",
    "exam": "CGL - 5 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 880,
    "question": "In an optical system, two light beams hit a lens at angles x and y. The system's calibration requires finding the product of the sums of sine and cosine of these angles to optimize the focus. The engineers know that the difference of squares of their sine values is 1/4, and the difference of their sine and cosine products is 0. Given: sin²x − sin²y = 1/4 and sin x cos x − sin y cos y = 0. Find the value of (sin x + cos x) × (sin y + cos y).",
    "options": [
      "1.5",
      "1.775",
      "1.968",
      "2.25"
    ],
    "correct": 2,
    "answer": "1.968",
    "solution": "sin x cos x = sin y cos y gives sin 2x = sin 2y; x ≠ y, so x + y = 90°\nThen sin²x − cos²x = 1/4, so cos 2x = −1/4 and sin 2x = √15/4 ≈ 0.968\nWith y = 90° − x the product = (sin x + cos x)² = 1 + sin 2x\n≈ 1 + 0.968 = 1.968",
    "exam": "CGL - 5 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 881,
    "question": "The angles of elevation of the top of a tower from two points on the same line are 45° and 60°. The points are 20 m apart. Find the approximate height of the tower.",
    "options": [
      "57.3 m",
      "43.3 m",
      "51.3 m",
      "47.3 m"
    ],
    "correct": 3,
    "answer": "47.3 m",
    "solution": "Both points on the same side: h/tan 45° − h/tan 60° = 20\nh(1 − 1/√3) = 20\nh = 20√3/(√3 − 1) ≈ 34.64/0.732 ≈ 47.3 m",
    "exam": "CGL - 6 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 882,
    "question": "If sin A − cos A = √2/2 and angle A lies in the first quadrant, find the value of sin A + cos A.",
    "options": [
      "√3/2",
      "√6/2",
      "1",
      "√2/2"
    ],
    "correct": 1,
    "answer": "√6/2",
    "solution": "(sin A − cos A)² = 1 − 2 sin A cos A = 1/2, so 2 sin A cos A = 1/2\n(sin A + cos A)² = 1 + 1/2 = 3/2\nsin A + cos A = √(3/2) = √6/2",
    "exam": "CGL - 6 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 883,
    "question": "What is the value of (5cosec²30° − 3cot²30° + 16cos⁴45°) / (2√3 tan 60° + 4 sin²60°)?",
    "options": [
      "1",
      "5/3",
      "1/2",
      "0"
    ],
    "correct": 1,
    "answer": "5/3",
    "solution": "Numerator = 5 × 4 − 3 × 3 + 16 × 1/4 = 20 − 9 + 4 = 15\nDenominator = 2√3 × √3 + 4 × 3/4 = 6 + 3 = 9\nValue = 15/9 = 5/3",
    "exam": "CGL - 6 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 884,
    "question": "Evaluate: sin 35° / cos 55°",
    "options": [
      "1",
      "0",
      "−1",
      "2"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "cos 55° = cos(90° − 35°) = sin 35°\nSo the ratio = 1",
    "exam": "CGL - 6 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 885,
    "question": "Find the value of θ (0° < θ < 90°) if cosθ/(1 − sinθ) + cosθ/(1 + sinθ) = 4.",
    "options": [
      "30°",
      "45°",
      "60°",
      "75°"
    ],
    "correct": 2,
    "answer": "60°",
    "solution": "LHS = cosθ × 2/(1 − sin²θ) = 2cosθ/cos²θ = 2secθ\n2secθ = 4, so secθ = 2\nθ = 60°",
    "exam": "CGL - 6 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 886,
    "question": "A vertical tower stands on a horizontal plane and is surmounted by a vertical flagstaff of height 6 m. At a point on the plane, the angle of elevation of the bottom of the flagstaff is 45° and that of the top of the flagstaff is 60°. Find the height of the tower.",
    "options": [
      "4(√3 + 1) m",
      "2(√3 + 1) m",
      "(3/√3 + 1) m",
      "3(√3 + 1) m"
    ],
    "correct": 3,
    "answer": "3(√3 + 1) m",
    "solution": "Let tower height = h; at 45° the distance from the point = h\ntan60° = (h + 6)/h, so √3h = h + 6\nh = 6/(√3 − 1) = 3(√3 + 1) m",
    "exam": "CGL - 6 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 887,
    "question": "If tanθ = √5, find the value of (cosec²θ + sec²θ)/(cosec²θ − sec²θ).",
    "options": [
      "3/2",
      "−4/5",
      "−3/2",
      "4/5"
    ],
    "correct": 2,
    "answer": "−3/2",
    "solution": "sec²θ = 1 + 5 = 6; cosec²θ = 1 + 1/5 = 6/5\nValue = (6/5 + 6)/(6/5 − 6) = (36/5)/(−24/5) = −3/2",
    "exam": "CGL - 6 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 888,
    "question": "In a triangle ABC, right-angled at B, if tanA = 5/2, find the value of sinA(cosC + cosA)/(cosC(sinC − sinA)).",
    "options": [
      "7/3",
      "5/2",
      "−7/3",
      "−5/2"
    ],
    "correct": 2,
    "answer": "−7/3",
    "solution": "Take BC = 5, AB = 2, AC = √29\nsinA = cosC = 5/√29; cosA = sinC = 2/√29\nNumerator = (5/√29)(7/√29) = 35/29; denominator = (5/√29)(−3/√29) = −15/29\nValue = −35/15 = −7/3",
    "exam": "CGL - 6 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 889,
    "question": "An observer 1.5 m tall is 28.5 m away from a tower. The angle of elevation of the top of the tower from the observer's eye is 45°. What is the height of the tower?",
    "options": [
      "15 m",
      "20 m",
      "25 m",
      "30 m"
    ],
    "correct": 3,
    "answer": "30 m",
    "solution": "At 45°, height above eye level = distance = 28.5 m\nTower height = 28.5 + 1.5 = 30 m",
    "exam": "CGL - 6 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 890,
    "question": "If θ = 2π/3 radians, find the quadrant in which θ lies.",
    "options": [
      "I",
      "II",
      "III",
      "IV"
    ],
    "correct": 1,
    "answer": "II",
    "solution": "2π/3 = 120°\n90° < 120° < 180°, so θ lies in quadrant II",
    "exam": "CGL - 7 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 891,
    "question": "If 20 sinθ + 21 cosθ = 29, find the value of sinθ.",
    "options": [
      "21/29",
      "9/29",
      "20/29",
      "12/29"
    ],
    "correct": 2,
    "answer": "20/29",
    "solution": "√(20² + 21²) = √841 = 29, so the maximum is reached\nThis needs sinθ = 20/29 and cosθ = 21/29\nsinθ = 20/29",
    "exam": "CGL - 7 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 892,
    "question": "If sinA = 4/5 and cosB = 5/13, where A and B are acute angles, then what is the value of sinA cosB?",
    "options": [
      "20/65",
      "−20/65",
      "16/65",
      "56/65"
    ],
    "correct": 0,
    "answer": "20/65",
    "solution": "sinA × cosB = 4/5 × 5/13 = 20/65",
    "exam": "CGL - 7 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 893,
    "question": "In triangle PQR, right-angled at Q, if tan P = 1/√3, find sin R.",
    "options": [
      "1/√2",
      "1/2",
      "1",
      "√3/2"
    ],
    "correct": 3,
    "answer": "√3/2",
    "solution": "tan P = 1/√3, so P = 30°\nR = 90° − 30° = 60°\nsin R = √3/2",
    "exam": "CGL - 7 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 894,
    "question": "A ladder leaning against a wall makes an angle of 30° with the ground. If the length of the ladder is 10 m, find the distance of the foot of the ladder from the wall.",
    "options": [
      "6.66 m",
      "9.66 m",
      "8.66 m",
      "7.66 m"
    ],
    "correct": 2,
    "answer": "8.66 m",
    "solution": "Distance from wall = 10 × cos 30°\n= 10 × 0.866 = 8.66 m",
    "exam": "CGL - 7 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 895,
    "question": "If cot A = 7, then find the value of (5 cos A + 4 sin A)/(cos³A + 7 sin³A + 6 sin A).",
    "options": [
      "1",
      "3",
      "2",
      "4"
    ],
    "correct": 1,
    "answer": "3",
    "solution": "Divide numerator by sin A: 5 cot A + 4 = 39\nDivide denominator by sin³A: cot³A + 7 + 6 cosec²A = 343 + 7 + 6 × 50 = 650\nValue = 39 / (650 sin²A) = 39 × cosec²A / 650 = 39 × 50 / 650 = 3",
    "exam": "CGL - 7 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 896,
    "question": "In a right triangle ABC with ∠B = 90°, sin²A + sin²C = ?",
    "options": [
      "1",
      "0",
      "2",
      "sin²A"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "A + C = 90°, so sin C = cos A\nsin²A + sin²C = sin²A + cos²A = 1",
    "exam": "CGL - 7 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 897,
    "question": "Solve for acute θ: sin(θ + 15°) = cos(θ − 15°)",
    "options": [
      "90°",
      "30°",
      "60°",
      "45°"
    ],
    "correct": 3,
    "answer": "45°",
    "solution": "sin X = cos Y means X + Y = 90°\n(θ + 15°) + (θ − 15°) = 90°\n2θ = 90° → θ = 45°",
    "exam": "CGL - 7 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 898,
    "question": "If secθ = 13/12, then find the value of tan²θ.",
    "options": [
      "25/144",
      "2/144",
      "25/14",
      "169/144"
    ],
    "correct": 0,
    "answer": "25/144",
    "solution": "tan²θ = sec²θ − 1\n= 169/144 − 1 = 25/144",
    "exam": "CGL - 7 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 899,
    "question": "An observer on top of a cliff 100 m high observes the angles of depression of the top and bottom of a tower to be 30° and 45° respectively. Find the height of the tower.",
    "options": [
      "100(1 − 1/√3) m",
      "25(2 − 1/√3) m",
      "5(5 − 14/√3) m",
      "5(15 − 2/√3) m"
    ],
    "correct": 0,
    "answer": "100(1 − 1/√3) m",
    "solution": "Depression 45° to the bottom: horizontal distance = 100 m\nDepression 30° to the top: drop below the observer = 100 tan 30° = 100/√3\nTower height = 100 − 100/√3 = 100(1 − 1/√3) m",
    "exam": "CGL - 7 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 900,
    "question": "If 1/(cosecθ + cotθ) = p, then 1/(cosecθ − cotθ) is equal to:",
    "options": [
      "p",
      "1/p",
      "−1/p",
      "−p"
    ],
    "correct": 1,
    "answer": "1/p",
    "solution": "(cosecθ + cotθ)(cosecθ − cotθ) = cosec²θ − cot²θ = 1\nSo 1/(cosecθ − cotθ) = cosecθ + cotθ = 1/p",
    "exam": "CGL - 8 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 901,
    "question": "If sin A = 3/5, and A is acute, find the value of sec²A − tan²A.",
    "options": [
      "-2",
      "-3",
      "0",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "sec²A − tan²A = 1 for every valid A",
    "exam": "CGL - 8 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 902,
    "question": "A man standing on a tower sees a car coming towards him. In 8 minutes, the angle of depression changes from 30° to 60°. Find the time the car will take to reach the tower from that position.",
    "options": [
      "5 minutes",
      "4 minutes",
      "2 minutes",
      "6 minutes"
    ],
    "correct": 1,
    "answer": "4 minutes",
    "solution": "Let tower height = h; distances are h√3 (at 30°) and h/√3 (at 60°)\nDistance covered = h√3 − h/√3 = 2h/√3 in 8 minutes\nRemaining h/√3 is half of that: 4 minutes",
    "exam": "CGL - 8 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 903,
    "question": "If 0° < θ < 90°, find the value of √((1 + sinθ)/(1 − sinθ)) − tanθ.",
    "options": [
      "sinθ",
      "cosθ",
      "secθ",
      "tanθ"
    ],
    "correct": 2,
    "answer": "secθ",
    "solution": "Multiply inside by (1 + sinθ): √((1 + sinθ)²/cos²θ) = (1 + sinθ)/cosθ\n= secθ + tanθ\nSubtract tanθ: secθ",
    "exam": "CGL - 8 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 904,
    "question": "If √5 sinθ = 1, find the value of (2tanθ + √5 sinθ)/(√5 cosθ − 2tanθ).",
    "options": [
      "5",
      "4",
      "2",
      "1"
    ],
    "correct": 2,
    "answer": "2",
    "solution": "sinθ = 1/√5, cosθ = 2/√5, tanθ = 1/2\nNumerator = 1 + 1 = 2; denominator = 2 − 1 = 1\nValue = 2",
    "exam": "CGL - 8 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 905,
    "question": "Evaluate: sec73°/cosec17° − 1",
    "options": [
      "0",
      "−1",
      "1",
      "2"
    ],
    "correct": 0,
    "answer": "0",
    "solution": "sec73° = cosec(90° − 73°) = cosec17°\nSo the ratio is 1, and 1 − 1 = 0",
    "exam": "CGL - 8 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 906,
    "question": "If sinθ + cosθ = √2, then what is the value of sin⁴θ + cos⁴θ?",
    "options": [
      "1",
      "1/2",
      "3/4",
      "0"
    ],
    "correct": 1,
    "answer": "1/2",
    "solution": "Squaring: 1 + 2sinθcosθ = 2, so sinθcosθ = 1/2\nsin⁴θ + cos⁴θ = 1 − 2sin²θcos²θ\n= 1 − 2 × 1/4 = 1/2",
    "exam": "CGL - 8 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 907,
    "question": "If tanθ = 1/2, find the value of (cosec²θ + sec²θ)/(cosec²θ − sec²θ).",
    "options": [
      "−5/3",
      "3/5",
      "5/3",
      "−3/5"
    ],
    "correct": 2,
    "answer": "5/3",
    "solution": "cot θ = 2, so cosec²θ = 1 + 4 = 5\nsec²θ = 1 + 1/4 = 5/4\nValue = (5 + 5/4)/(5 − 5/4) = (25/4)/(15/4) = 5/3",
    "exam": "CGL - 8 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 908,
    "question": "If the difference between two complementary angles is π/6 radians, what are the two angles in degrees?",
    "options": [
      "60° and 30°",
      "40° and 20°",
      "30° and 30°",
      "10° and 20°"
    ],
    "correct": 0,
    "answer": "60° and 30°",
    "solution": "π/6 radians = 30°\nSum = 90°, difference = 30°\nAngles = (90 + 30)/2 = 60° and (90 − 30)/2 = 30°",
    "exam": "CGL - 8 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 909,
    "question": "From a point on level ground 129 m from the base of a cliff, the angle of elevation of the top of the cliff is observed to be 30°. Determine the vertical height of the cliff.",
    "options": [
      "50√3 m",
      "45√3 m",
      "43√3 m",
      "44√3 m"
    ],
    "correct": 2,
    "answer": "43√3 m",
    "solution": "h = 129 × tan 30° = 129/√3\n= 129√3/3 = 43√3 m",
    "exam": "CGL - 8 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 910,
    "question": "If tanθ = 0, what is the value of sec²θ?",
    "options": [
      "−1",
      "0",
      "2",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "sec²θ = 1 + tan²θ\n= 1 + 0 = 1",
    "exam": "CGL - 8 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 911,
    "question": "In a virtual reality simulation, a character's motion angle θ is measured relative to a reference axis. If sin θ + cos θ = 1, find sin³θ + cos³θ to estimate the rotational energy.",
    "options": [
      "0",
      "1",
      "−1",
      "2"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "Squaring: 1 + 2 sinθ cosθ = 1, so sinθ cosθ = 0\nsin³θ + cos³θ = (sinθ + cosθ)(1 − sinθ cosθ)\n= 1 × (1 − 0) = 1",
    "exam": "CGL - 8 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 912,
    "question": "If sec²α = 4ab/(a + b)², then:",
    "options": [
      "a = −b",
      "a = 1/b",
      "a = −1/b",
      "a = b"
    ],
    "correct": 3,
    "answer": "a = b",
    "solution": "sec²α ≥ 1, so 4ab ≥ (a + b)²\nThis gives (a − b)² ≤ 0\nHence a = b",
    "exam": "CGL - 9 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 913,
    "question": "If A is an acute angle, what is the value of (1 + cosA)/(1 − cosA) − 2cotA·cosecA?",
    "options": [
      "cosec²A − cot²A",
      "cot²A",
      "cosec²A",
      "cosec²A + cot²A"
    ],
    "correct": 3,
    "answer": "cosec²A + cot²A",
    "solution": "(1 + cosA)/(1 − cosA) = (1 + cosA)²/sin²A\n= cosec²A + 2cotA·cosecA + cot²A\nSubtracting 2cotA·cosecA leaves cosec²A + cot²A",
    "exam": "CGL - 9 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 914,
    "question": "An observer 1.5 m tall stands 28.5 m away from a chimney. The angle of elevation of the top of the chimney from his eyes is 45°. Find the total height of the chimney.",
    "options": [
      "30 m",
      "40 m",
      "45 m",
      "35 m"
    ],
    "correct": 0,
    "answer": "30 m",
    "solution": "tan 45° = 1, so height above eye level = 28.5 m\nTotal height = 28.5 + 1.5 = 30 m",
    "exam": "CGL - 9 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 915,
    "question": "If cosθ = 5/13 and θ is an acute angle, find the value of 4(cosecθ − cotθ).",
    "options": [
      "2/3",
      "5/12",
      "13/12",
      "8/3"
    ],
    "correct": 3,
    "answer": "8/3",
    "solution": "sinθ = 12/13\ncosecθ = 13/12, cotθ = 5/12\ncosecθ − cotθ = 8/12 = 2/3\n4 × 2/3 = 8/3",
    "exam": "CGL - 9 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 916,
    "question": "If tanθ = 3/4 and θ is an acute angle, find cosecθ − cotθ.",
    "options": [
      "1/2",
      "4/3",
      "3/2",
      "1/3"
    ],
    "correct": 3,
    "answer": "1/3",
    "solution": "sinθ = 3/5, cosθ = 4/5\ncosecθ = 5/3, cotθ = 4/3\nDifference = 1/3",
    "exam": "CGL - 9 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 917,
    "question": "A 14 m long ladder is placed against a wall so that it makes an angle of 45° with the ground. Find the distance of its foot from the wall.",
    "options": [
      "10.1 m",
      "7.8 m",
      "9.9 m",
      "8.9 m"
    ],
    "correct": 2,
    "answer": "9.9 m",
    "solution": "Distance = 14 × cos 45° = 14/√2 = 7√2\n≈ 7 × 1.414 ≈ 9.9 m",
    "exam": "CGL - 9 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 918,
    "question": "If secθ + tanθ = 5, find the value of sinθ.",
    "options": [
      "13/12",
      "5/12",
      "12/13",
      "12/5"
    ],
    "correct": 2,
    "answer": "12/13",
    "solution": "sec²θ − tan²θ = 1, so secθ − tanθ = 1/5\nsecθ = (5 + 1/5)/2 = 13/5, tanθ = 12/5\nsinθ = tanθ/secθ = 12/13",
    "exam": "CGL - 9 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 919,
    "question": "In a right triangle ABC with ∠C = 90°, if sin A = 0.6, find tan B.",
    "options": [
      "5/4",
      "3/4",
      "4/3",
      "5/3"
    ],
    "correct": 2,
    "answer": "4/3",
    "solution": "sin A = 3/5, so cos A = 4/5\nB = 90° − A, so tan B = cot A\n= (4/5)/(3/5) = 4/3",
    "exam": "CGL - 9 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 920,
    "question": "Simplify: sin²(90° − θ) + sin²θ",
    "options": [
      "1",
      "sin²θ",
      "cos²θ",
      "0"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "sin(90° − θ) = cosθ\ncos²θ + sin²θ = 1",
    "exam": "CGL - 9 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 921,
    "question": "If the area of a triangle is 10√3 cm² and two of its sides are 5 cm and 8 cm, what is the angle included between them?",
    "options": [
      "30°",
      "45°",
      "60°",
      "90°"
    ],
    "correct": 2,
    "answer": "60°",
    "solution": "Area = 1/2 × a × b × sin C\n10√3 = 1/2 × 5 × 8 × sin C = 20 sin C\nsin C = √3/2, so C = 60°",
    "exam": "CGL - 9 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 922,
    "question": "If cosθ = 4/5, find tan²θ + sec²θ.",
    "options": [
      "2",
      "17/8",
      "17/4",
      "5"
    ],
    "correct": 1,
    "answer": "17/8",
    "solution": "sec²θ = 25/16\ntan²θ = sec²θ − 1 = 9/16\nSum = 34/16 = 17/8",
    "exam": "CGL - 9 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 923,
    "question": "A vertical pole of height H stands at the centre of a circular field. The angle of elevation of the top of the pole from a point on the circumference of the field is 30°, and if that point moves x metres farther from the pole, the angle of elevation becomes 15°. Find the height H of the pole.",
    "options": [
      "x/2 m",
      "x/4 m",
      "1/2 m",
      "5/6 m"
    ],
    "correct": 0,
    "answer": "x/2 m",
    "solution": "Let A be the first point, B the second and T the top of the pole\nIn triangle ABT, the exterior angle at A is 30° and ∠B = 15°, so ∠ATB = 15°\nSo AT = AB = x\nH = AT × sin 30° = x/2 m",
    "exam": "CGL - 9 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 924,
    "question": "If sinθ/x = cosθ/y, then sinθ − cosθ is:",
    "options": [
      "(5x − y)/(3√(x² + y²))",
      "(x − y)/√(3x² + 5y²)",
      "(x − y)/√(x² + y²)",
      "(x − y)/(2√(x² + y²))"
    ],
    "correct": 2,
    "answer": "(x − y)/√(x² + y²)",
    "solution": "tanθ = x/y, so take a right triangle with sides x and y and hypotenuse √(x² + y²).\nsinθ = x/√(x² + y²), cosθ = y/√(x² + y²)\nsinθ − cosθ = (x − y)/√(x² + y²)",
    "exam": "CGL Tier II - 19 Jan 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 925,
    "question": "Simplify: (tan²θ − sin²θ)/(2 + tan²θ + cot²θ)",
    "options": [
      "sin²θ",
      "cos²θ",
      "sin⁶θ",
      "sec⁶θ"
    ],
    "correct": 2,
    "answer": "sin⁶θ",
    "solution": "tan²θ − sin²θ = sin²θ(1/cos²θ − 1) = tan²θ sin²θ.\n2 + tan²θ + cot²θ = (tanθ + cotθ)² = 1/(sin²θ cos²θ).\nResult = tan²θ sin²θ × sin²θ cos²θ = sin⁶θ",
    "exam": "CGL Tier II - 19 Jan 2026 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 926,
    "question": "What is the value of (3/2)(cos 39°/sin 51°) − √(sin²39° + sin²51°)?",
    "options": [
      "3/2",
      "1/2",
      "7/8",
      "5/6"
    ],
    "correct": 1,
    "answer": "1/2",
    "solution": "cos 39° = sin 51°, so the first term = 3/2.\nsin 51° = cos 39°, so sin²39° + sin²51° = 1 and its root is 1.\nValue = 3/2 − 1 = 1/2",
    "exam": "CGL Tier II - 19 Jan 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 927,
    "question": "If cos A = 12/13, where A is acute, find sin A.",
    "options": [
      "5/13",
      "12/13",
      "13/5",
      "7/13"
    ],
    "correct": 0,
    "answer": "5/13",
    "solution": "sin²A = 1 − (12/13)² = 1 − 144/169 = 25/169\nsin A = 5/13 (A acute)",
    "exam": "CHSL - 13 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 928,
    "question": "In a right-angled triangle, if sin θ = 1/2, find the value of 2 sin θ cos θ.",
    "options": [
      "√3/2",
      "1/2",
      "√3/4",
      "3/4"
    ],
    "correct": 0,
    "answer": "√3/2",
    "solution": "cos θ = √(1 − 1/4) = √3/2\n2 sin θ cos θ = 2 × 1/2 × √3/2 = √3/2",
    "exam": "CHSL - 13 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 929,
    "question": "If sin P = 5/13 and cos Q = 12/13, find sin P cos Q + cos P sin Q (P and Q acute).",
    "options": [
      "60/169",
      "13/13",
      "120/169",
      "12/13"
    ],
    "correct": 2,
    "answer": "120/169",
    "solution": "cos P = 12/13, sin Q = 5/13\nsin P cos Q = 5/13 × 12/13 = 60/169\ncos P sin Q = 12/13 × 5/13 = 60/169\nSum = 120/169",
    "exam": "CHSL - 13 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 930,
    "question": "If tan A = 3, find the values of sin A and cos A.",
    "options": [
      "sin A = 3/√10, cos A = 1/√10",
      "sin A = 1/√10, cos A = 3/√10",
      "sin A = 3/5, cos A = 4/5",
      "sin A = 4/5, cos A = 3/5"
    ],
    "correct": 0,
    "answer": "sin A = 3/√10, cos A = 1/√10",
    "solution": "tan A = 3/1, so opposite = 3, adjacent = 1\nHypotenuse = √(9 + 1) = √10\nsin A = 3/√10, cos A = 1/√10",
    "exam": "CHSL - 14 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 931,
    "question": "Simplify the expression: (1 − cos²x)/(1 − sin²x)",
    "options": [
      "tan²x",
      "1",
      "sec²x",
      "1 − tan²x"
    ],
    "correct": 0,
    "answer": "tan²x",
    "solution": "1 − cos²x = sin²x and 1 − sin²x = cos²x\nsin²x/cos²x = tan²x",
    "exam": "CHSL - 14 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 932,
    "question": "If sin A = 5/13, what is cos A? (A acute)",
    "options": [
      "12/13",
      "13/14",
      "5/12",
      "7/13"
    ],
    "correct": 0,
    "answer": "12/13",
    "solution": "cos²A = 1 − 25/169 = 144/169\ncos A = 12/13",
    "exam": "CHSL - 14 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 933,
    "question": "If sin A = 3/5 and cos B = 12/13, find sin A cos B + cos A sin B (A and B acute).",
    "options": [
      "56/65",
      "36/65",
      "60/169",
      "24/65"
    ],
    "correct": 0,
    "answer": "56/65",
    "solution": "cos A = 4/5, sin B = 5/13\nsin A cos B = 36/65, cos A sin B = 20/65\nSum = 56/65",
    "exam": "CHSL - 14 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 934,
    "question": "If cos θ = 7/25 and θ lies in Quadrant IV, then find the value of sin θ.",
    "options": [
      "24/25",
      "−24/25",
      "7/25",
      "−7/25"
    ],
    "correct": 1,
    "answer": "−24/25",
    "solution": "sin²θ = 1 − 49/625 = 576/625\nsin θ = ±24/25\nIn Quadrant IV sine is negative, so sin θ = −24/25",
    "exam": "CHSL - 14 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 935,
    "question": "If tanθ − cotθ = 0, then find the value of sinθ · cosθ.",
    "options": [
      "0",
      "1",
      "1/2",
      "1/4"
    ],
    "correct": 2,
    "answer": "1/2",
    "solution": "tanθ = cotθ → tan²θ = 1 → θ = 45°\nsin45° × cos45° = (1/√2)(1/√2) = 1/2",
    "exam": "CHSL - 14 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 936,
    "question": "If 4cos A + 2sec A = 4√2, where 0° < A < 90°, then find the value of angle A.",
    "options": [
      "30°",
      "45°",
      "60°",
      "15°"
    ],
    "correct": 1,
    "answer": "45°",
    "solution": "Multiply by cos A: 4cos²A − 4√2 cos A + 2 = 0\n(2cos A − √2)² = 0 → cos A = 1/√2\nA = 45°",
    "exam": "CHSL - 15 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 937,
    "question": "If 2sin²A + √3 cos A − 2 = 0, then find the value of tan A.",
    "options": [
      "√3",
      "1/√3",
      "1",
      "0"
    ],
    "correct": 1,
    "answer": "1/√3",
    "solution": "2(1 − cos²A) + √3 cos A − 2 = 0\ncos A(√3 − 2cos A) = 0\ncos A = √3/2 (cos A = 0 makes tan A undefined) → A = 30°\ntan A = 1/√3",
    "exam": "CHSL - 15 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 938,
    "question": "If x = 5 cos B + 12 sin B and y = 5 sin B − 12 cos B, then find the value of x² + y².",
    "options": [
      "169",
      "144",
      "225",
      "196"
    ],
    "correct": 0,
    "answer": "169",
    "solution": "Squaring and adding, the 120 sin B cos B terms cancel.\nx² + y² = 25(cos²B + sin²B) + 144(sin²B + cos²B)\n= 25 + 144 = 169.",
    "exam": "CHSL - 15 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 939,
    "question": "If sinθ + sin²θ = 1, then find the value of cos²θ + cos⁴θ.",
    "options": [
      "0",
      "1",
      "2",
      "−1"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "sinθ = 1 − sin²θ = cos²θ.\nSo cos⁴θ = sin²θ.\ncos²θ + cos⁴θ = sinθ + sin²θ = 1.",
    "exam": "CHSL - 17 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 940,
    "question": "If sin p × cos(90° − p) = 1/4, where 0° < p < 90°, then find the value of cot²2p + cos²3p.",
    "options": [
      "1/5",
      "1/3",
      "1/4",
      "1/7"
    ],
    "correct": 1,
    "answer": "1/3",
    "solution": "cos(90° − p) = sin p, so sin²p = 1/4 → p = 30°.\ncot²60° = 1/3 and cos²90° = 0.\nSum = 1/3.",
    "exam": "CHSL - 17 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 941,
    "question": "A ladder of length 50 m is leaning against a vertical wall and makes an angle θ with the ground such that sin θ = 48/50. Find the horizontal distance of the foot of the ladder from the wall.",
    "options": [
      "14 m",
      "10 m",
      "12 m",
      "16 m"
    ],
    "correct": 0,
    "answer": "14 m",
    "solution": "Height on wall = 50 × 48/50 = 48 m.\nDistance = √(50² − 48²) = √196 = 14 m.",
    "exam": "CHSL - 17 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 942,
    "question": "If cosec²α = 9, then find the value of cos²α + sec(90° − α) where 0° < α < 90°.",
    "options": [
      "9/8",
      "17/8",
      "35/9",
      "21/8"
    ],
    "correct": 2,
    "answer": "35/9",
    "solution": "sin²α = 1/9, so cos²α = 8/9\nsec(90° − α) = cosec α = 3\nSum = 8/9 + 3 = 35/9",
    "exam": "CHSL - 19 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 943,
    "question": "If cot φ + tan φ = 4 and φ is an acute angle, find the value of cot³φ + tan³φ.",
    "options": [
      "52",
      "56",
      "60",
      "64"
    ],
    "correct": 0,
    "answer": "52",
    "solution": "cot φ × tan φ = 1\ncot³φ + tan³φ = (cot φ + tan φ)³ − 3(cot φ + tan φ)\n= 64 − 12 = 52",
    "exam": "CHSL - 19 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 944,
    "question": "A rope rests against a vertical pole and makes an angle φ with the horizontal ground such that tan φ = 4/3. If the length of the rope is 20 meters, find the height at which the rope touches the pole.",
    "options": [
      "16 meters",
      "13 meters",
      "14 meters",
      "15 meters"
    ],
    "correct": 0,
    "answer": "16 meters",
    "solution": "tan φ = 4/3 gives sin φ = 4/5\nHeight = 20 × sin φ = 20 × 4/5 = 16 m",
    "exam": "CHSL - 21 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 945,
    "question": "If cosec(α) = sec(38°), what is the value of α?",
    "options": [
      "38°",
      "42°",
      "48°",
      "52°"
    ],
    "correct": 3,
    "answer": "52°",
    "solution": "sec 38° = cosec(90° − 38°) = cosec 52°\nSo α = 52°",
    "exam": "CHSL - 21 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 946,
    "question": "A 2 m rod casts a 2.5 m shadow. A nearby building casts a 10 m shadow. What is the building's height?",
    "options": [
      "8 m",
      "8.5 m",
      "9 m",
      "9.5 m"
    ],
    "correct": 0,
    "answer": "8 m",
    "solution": "Height and shadow are proportional at the same time.\nHeight = 2 × 10/2.5 = 8 m",
    "exam": "CHSL - 21 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 947,
    "question": "A rocket's flight path uses a triangle with height 24 units and hypotenuse 25 units. If θ is the angle opposite to the height and lies in the 1st quadrant, find tan θ.",
    "options": [
      "24/7",
      "7/24",
      "25/24",
      "24/25"
    ],
    "correct": 0,
    "answer": "24/7",
    "solution": "Base = √(25² − 24²) = √49 = 7\ntan θ = opposite/adjacent = 24/7",
    "exam": "CHSL - 21 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 948,
    "question": "If sin θ = 3/5, then find cos θ + tan θ.",
    "options": [
      "9/4",
      "31/20",
      "4/3",
      "3/4"
    ],
    "correct": 1,
    "answer": "31/20",
    "solution": "cos θ = √(1 − 9/25) = 4/5\ntan θ = (3/5)/(4/5) = 3/4\ncos θ + tan θ = 16/20 + 15/20 = 31/20",
    "exam": "CHSL Tier II - 10 Apr 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 949,
    "question": "If sin²θ = 3/5, find the value of (1 − cos²θ)/(1 + tan²θ).",
    "options": [
      "6/25",
      "2/5",
      "1",
      "5/3"
    ],
    "correct": 0,
    "answer": "6/25",
    "solution": "1 − cos²θ = sin²θ and 1 + tan²θ = sec²θ\nExpression = sin²θ × cos²θ\n= 3/5 × 2/5 = 6/25",
    "exam": "CHSL Tier II - 10 Apr 2026 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 950,
    "question": "A ladder 13 m long leans against a wall. The foot of the ladder is 5 m from the wall. What is sin θ, where θ is the angle between the ladder and the ground?",
    "options": [
      "5/13",
      "12/13",
      "13/5",
      "12/5"
    ],
    "correct": 1,
    "answer": "12/13",
    "solution": "Height reached on the wall = √(13² − 5²) = 12 m\nsin θ = opposite/hypotenuse = 12/13",
    "exam": "CHSL Tier II - 10 Apr 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 951,
    "question": "Convert 25π/4 radians to degrees.",
    "options": [
      "30°",
      "1125°",
      "130°",
      "370°"
    ],
    "correct": 1,
    "answer": "1125°",
    "solution": "Degrees = radians × 180/π\n25π/4 × 180/π = 25 × 45 = 1125°",
    "exam": "CPO - 11 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 952,
    "question": "If 5π radians = x degrees, find x.",
    "options": [
      "9100°",
      "100°",
      "90°",
      "900°"
    ],
    "correct": 3,
    "answer": "900°",
    "solution": "x = 5π × 180/π\n= 900°",
    "exam": "CPO - 11 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 953,
    "question": "The angle of elevation of a tower from a point 120 m away is 45°. Find the height of the tower.",
    "options": [
      "100 m",
      "150 m",
      "120 m",
      "10 m"
    ],
    "correct": 2,
    "answer": "120 m",
    "solution": "tan 45° = h/120\n1 = h/120 → h = 120 m",
    "exam": "CPO - 11 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 954,
    "question": "From a point 20 m above ground level on a vertical tower, the angle of depression of a point on the ground is 30°. Find the distance from the base of the tower to that point.",
    "options": [
      "10 m",
      "34.64 m",
      "110 m",
      "90 m"
    ],
    "correct": 1,
    "answer": "34.64 m",
    "solution": "tan 30° = 20/d\nd = 20√3 ≈ 20 × 1.732 = 34.64 m",
    "exam": "CPO - 11 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 955,
    "question": "If cot A = 1, find the value of sin² A − cos² A.",
    "options": [
      "0",
      "1",
      "2",
      "3"
    ],
    "correct": 0,
    "answer": "0",
    "solution": "cot A = 1 → A = 45°\nsin² 45° = cos² 45° = 1/2\nDifference = 0",
    "exam": "CPO - 11 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 956,
    "question": "If tan²θ + cot²θ = 50, then find sec⁴θ + cosec⁴θ.",
    "options": [
      "2600",
      "2800",
      "3200",
      "3000"
    ],
    "correct": 0,
    "answer": "2600",
    "solution": "Let t = tan²θ, so t + 1/t = 50.\nsec⁴θ + cosec⁴θ = (1 + t)² + (1 + 1/t)² = 2 + 2(t + 1/t) + (t² + 1/t²)\nt² + 1/t² = 50² − 2 = 2498\nSum = 2 + 100 + 2498 = 2600",
    "exam": "CPO - 11 Dec 2025 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 957,
    "question": "Convert 240° to radians.",
    "options": [
      "4π/3",
      "5π/6",
      "π/2",
      "3π/2"
    ],
    "correct": 0,
    "answer": "4π/3",
    "solution": "Radians = degrees × π/180\n240 × π/180 = 4π/3",
    "exam": "CPO - 12 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 958,
    "question": "Convert 540° to radians.",
    "options": [
      "3π",
      "3π/4",
      "1 radian",
      "2π radians"
    ],
    "correct": 0,
    "answer": "3π",
    "solution": "540 × π/180 = 3π",
    "exam": "CPO - 12 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 959,
    "question": "Convert 60° to radians.",
    "options": [
      "π/4",
      "π/3",
      "π/2",
      "π/6"
    ],
    "correct": 1,
    "answer": "π/3",
    "solution": "Radians = degrees × π/180\n60 × π/180 = π/3",
    "exam": "CPO - 12 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 960,
    "question": "Convert 150° to radians.",
    "options": [
      "5π",
      "5π/6",
      "5π/4",
      "π"
    ],
    "correct": 1,
    "answer": "5π/6",
    "solution": "150 × π/180 = 5π/6",
    "exam": "CPO - 12 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 961,
    "question": "If cos θ = 3/5, find tan θ.",
    "options": [
      "4/3",
      "2/3",
      "2/5",
      "5/2"
    ],
    "correct": 0,
    "answer": "4/3",
    "solution": "sin θ = √(1 − 9/25) = 4/5 (θ acute)\ntan θ = sin θ/cos θ = (4/5)/(3/5) = 4/3",
    "exam": "CPO - 12 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 962,
    "question": "From the summit of a 90-meter-high building, the angles of depression to the top and bottom of a tower are measured at 30° and 60°, respectively. What is the height of the tower in meters?",
    "options": [
      "50 m",
      "60 m",
      "70 m",
      "75 m"
    ],
    "correct": 1,
    "answer": "60 m",
    "solution": "Distance between them = 90/tan 60° = 30√3 m\nDrop to tower top = 30√3 × tan 30° = 30 m\nTower height = 90 − 30 = 60 m",
    "exam": "CPO - 9 Dec 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 963,
    "question": "From the top of a lighthouse 100 m high, the angle of depression of a boat is 30°. Find the distance of the boat from the base of the lighthouse.",
    "options": [
      "78 m",
      "173.2 m",
      "254 m",
      "189 m"
    ],
    "correct": 1,
    "answer": "173.2 m",
    "solution": "tan 30° = 100/d\nd = 100√3 ≈ 173.2 m",
    "exam": "CPO - 9 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 964,
    "question": "If tan θ = 3/4, what is sec θ?",
    "options": [
      "5/4",
      "11/5",
      "6/5",
      "7/4"
    ],
    "correct": 0,
    "answer": "5/4",
    "solution": "sec²θ = 1 + tan²θ = 1 + 9/16 = 25/16\nsec θ = 5/4",
    "exam": "CPO - 9 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 965,
    "question": "If sin A = 3/5 and cos B = 4/5, and both A, B in first quadrant, then sin(A + B) = ?",
    "options": [
      "12/25",
      "7/10",
      "24/25",
      "4/25"
    ],
    "correct": 2,
    "answer": "24/25",
    "solution": "cos A = 4/5 and sin B = 3/5\nsin(A + B) = sin A cos B + cos A sin B\n= 12/25 + 12/25 = 24/25",
    "exam": "CPO - 9 Dec 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 966,
    "question": "If sec A = 13/12 and A is acute, find sin(90° − A).",
    "options": [
      "5/13",
      "12/13",
      "1/13",
      "3/13"
    ],
    "correct": 1,
    "answer": "12/13",
    "solution": "sin(90° − A) = cos A\ncos A = 1/sec A = 12/13",
    "exam": "CPO - 9 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 967,
    "question": "If tan x = 2, find the value of cot(90° − x) + tan(90° − x).",
    "options": [
      "5/2",
      "7/2",
      "2/3",
      "1/4"
    ],
    "correct": 0,
    "answer": "5/2",
    "solution": "cot(90° − x) = tan x = 2\ntan(90° − x) = cot x = 1/2\nSum = 5/2",
    "exam": "CPO - 9 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  }
];

export const easyMcqQuestions = [];

export const mcqQuestions = [];
