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
  }
];

export const easyMcqQuestions = [];

export const mcqQuestions = [];
