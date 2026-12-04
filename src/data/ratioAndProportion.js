export const theory = [
  {
    title: "Ratio: Definition, Types, and Properties",
    content: `A **ratio** is a comparison of two quantities of the same kind by division. If a and b are two quantities, their ratio is written as a : b (read as "a is to b"), where a is called the **antecedent** and b is called the **consequent**.

**Key Properties:**
1. A ratio has no unit — it is a pure number.
2. The ratio a : b can be written as the fraction a/b.
3. Multiplying or dividing both terms by the same non-zero number does not change the ratio: a : b = ka : kb = (a/m) : (b/m).
4. If a : b = c : d, then a/b = c/d (equivalent ratios).

**Types of Ratios:**
• **Duplicate ratio** of a : b = a² : b² (e.g., duplicate of 3 : 4 = 9 : 16)
• **Triplicate ratio** of a : b = a³ : b³
• **Sub-duplicate ratio** of a : b = √a : √b
• **Sub-triplicate ratio** of a : b = ∛a : ∛b
• **Inverse / Reciprocal ratio** of a : b = b : a (i.e., 1/a : 1/b)
• **Compound ratio** of a : b and c : d = ac : bd

**Comparison of Ratios:**
To compare a : b and c : d, cross-multiply:
If ad > bc → a : b > c : d
If ad < bc → a : b < c : d
If ad = bc → a : b = c : d

**Exam tip:** When a question says "the ratio of A to B is 3 : 5", it means A = 3k and B = 5k for some constant k. Finding k from additional information is the standard solving strategy.`
  },
  {
    title: "Proportion: Mean, Third, and Fourth Proportional",
    content: `**Proportion** means equality of two ratios. If a : b = c : d, we write a : b :: c : d and say a, b, c, d are in proportion. Here a and d are called **extremes**, and b and c are called **means**.

**Fundamental rule of proportion:** Product of extremes = Product of means
a × d = b × c  (cross-multiplication rule)

**Fourth Proportional:**
If a : b :: c : x, then x is the fourth proportional to a, b, c.
x = (b × c) / a

**Third Proportional:**
If a : b :: b : x, then x is the third proportional to a, b.
x = b² / a

**Mean Proportional (Geometric Mean):**
If a : x :: x : b, then x is the mean proportional between a and b.
x = √(a × b)

**Continued Proportion:**
Three quantities a, b, c are in continued proportion if a : b = b : c.
Here b² = ac, so b = √(ac). b is the mean proportional of a and c.

**Example:** Find the mean proportional between 3 and 27.
Mean proportional = √(3 × 27) = √81 = 9.
Check: 3 : 9 = 9 : 27 = 1 : 3. Correct.

**Exam insight:** "Find the fourth proportional to 2, 3, 4" means solve 2 : 3 :: 4 : x → x = 12/2 = 6. This is one of the most frequently tested concepts.`
  },
  {
    title: "Componendo and Dividendo",
    content: `**Componendo-Dividendo** is a powerful shortcut technique used when a ratio a/b = c/d is given and you need to find (a+b)/(a−b).

**Standard Results:**
If a/b = c/d, then:

1. **Componendo:** (a + b)/b = (c + d)/d
2. **Dividendo:** (a − b)/b = (c − d)/d
3. **Componendo-Dividendo:** (a + b)/(a − b) = (c + d)/(c − d)

**Proof of Componendo-Dividendo:**
Let a/b = c/d = k. Then a = bk, c = dk.
(a + b)/(a − b) = (bk + b)/(bk − b) = b(k + 1)/[b(k − 1)] = (k + 1)/(k − 1)
(c + d)/(c − d) = (dk + d)/(dk − d) = d(k + 1)/[d(k − 1)] = (k + 1)/(k − 1)
Hence (a + b)/(a − b) = (c + d)/(c − d). Proved.

**When to use:** Whenever you see expressions like (x + y)/(x − y) = some ratio, apply componendo-dividendo to isolate x/y directly.

**Example:** If (x + 3)/(x − 3) = 5/3, find x.
By componendo-dividendo (applied in reverse):
x/3 = (5 + 3)/(5 − 3) = 8/2 = 4
x = 12.

**Exam tip:** Componendo-dividendo saves 3–4 steps of cross-multiplication and simplification. It appears frequently in SSC CGL and Bank PO Quantitative Aptitude sections.`
  },
  {
    title: "Variation: Direct, Inverse, and Joint",
    content: `**Direct Variation (Direct Proportion):**
x varies directly as y means x/y = constant (k).
If x₁/y₁ = x₂/y₂, and you know three values, find the fourth.
Written as x ∝ y or x = ky.

**Example:** If 5 pens cost Rs 40, what do 8 pens cost?
Cost ∝ number of pens → 5/40 = 8/x → x = 64.

**Inverse Variation (Inverse Proportion):**
x varies inversely as y means x × y = constant (k).
If x₁ × y₁ = x₂ × y₂.
Written as x ∝ 1/y or x = k/y.

**Example:** If 6 workers finish a job in 10 days, how many days for 15 workers?
Workers × Days = constant → 6 × 10 = 15 × d → d = 4 days.

**Joint Variation:**
z varies jointly as x and y means z = kxy.
z varies directly as x and inversely as y means z = kx/y.

**Partial Variation:**
z = kx + c (z is partly constant and partly varies with x).

**Exam insight:** Many word problems on time-and-work and speed-distance-time are fundamentally variation problems. Recognizing whether the relationship is direct or inverse is the critical first step.`
  },
  {
    title: "Mixture of Ratios and Alligation",
    content: `**Mixing Ratios:**
If two quantities are mixed in a ratio m : n, and their respective attributes (price, concentration, etc.) are A and B, the attribute of the mixture is:
Mixture value = (mA + nB) / (m + n)

**Alligation Rule (Shortcut):**
When two ingredients of different values are mixed to get a desired value:
Quantity of cheaper / Quantity of dearer = (Dearer value − Mean value) / (Mean value − Cheaper value)

This is often represented using the **alligation cross (criss-cross) method:**
Cheaper (c) .......... Dearer (d)
.............. Mean (m) ..............
(d − m) ............ (m − c)
Ratio = (d − m) : (m − c)

**Replacement Formula:**
If a container has x litres of liquid A, and y litres are drawn out and replaced with liquid B, repeated n times:
Amount of A remaining = x × (1 − y/x)ⁿ

**Example:** A 20-litre mixture contains milk and water in 3 : 1. How much water must be added to make the ratio 3 : 2?
Milk = 15L, Water = 5L. Let x litres of water be added.
15 / (5 + x) = 3/2 → 30 = 15 + 3x → x = 5 litres.

**Exam tip:** Alligation is extremely powerful in Data Interpretation when mixing averages, percentages, or prices. Master the cross method for speed.`
  },
  {
    title: "Partnership Problems",
    content: `In a **partnership**, two or more people invest money in a business and share profits or losses in a specific ratio.

**Simple Partnership (same duration):**
If A invests Rs x and B invests Rs y for the same period, profit is shared in the ratio x : y.

**Compound Partnership (different durations):**
If A invests Rs x for t₁ months and B invests Rs y for t₂ months:
Profit ratio = x × t₁ : y × t₂

**Working and Sleeping Partners:**
• **Working partner:** Invests money AND manages the business. Gets a salary/commission + share of remaining profit.
• **Sleeping partner:** Only invests money. Gets only the share of remaining profit.

**Multi-partner with changing investments:**
If A invests Rs x₁ for t₁ months and then Rs x₂ for t₂ months:
A's effective capital = x₁ × t₁ + x₂ × t₂

**Example:** A invests Rs 5000 for 12 months, B invests Rs 8000 for 6 months, and C invests Rs 6000 for 9 months. If total profit is Rs 8100, find C's share.
Ratio = 5000×12 : 8000×6 : 6000×9 = 60000 : 48000 : 54000 = 10 : 8 : 9
C's share = (9/27) × 8100 = Rs 2700

**Exam tip:** In SSC and Bank exams, partnership questions always reduce to finding the investment × time product for each partner. The algebra is straightforward — speed comes from careful ratio simplification.`
  }
];

export const formulas = [
  {
    title: "Ratio Equivalence",
    formula: "a : b = ka : kb (for any non-zero k)",
    description: "Multiplying or dividing both terms of a ratio by the same non-zero number does not change the ratio. Use this to simplify ratios or make terms comparable."
  },
  {
    title: "Cross-Multiplication Rule",
    formula: "If a/b = c/d, then ad = bc",
    description: "The fundamental property of proportion. Product of extremes equals product of means. This is the basis for solving most proportion problems."
  },
  {
    title: "Fourth Proportional",
    formula: "If a : b :: c : x, then x = (b × c) / a",
    description: "The fourth proportional to three given quantities a, b, c is the value x such that a : b = c : x."
  },
  {
    title: "Third Proportional",
    formula: "If a : b :: b : x, then x = b² / a",
    description: "The third proportional to a and b is the value x such that a : b = b : x. Here b is the mean proportional between a and x."
  },
  {
    title: "Mean Proportional",
    formula: "Mean proportional of a and b = √(ab)",
    description: "The mean proportional (geometric mean) between two numbers a and b is √(ab). If a, x, b are in continued proportion, then x = √(ab)."
  },
  {
    title: "Componendo-Dividendo",
    formula: "If a/b = c/d, then (a+b)/(a−b) = (c+d)/(c−d)",
    description: "Powerful shortcut when you need to find the ratio involving sum and difference. Saves multiple steps of cross-multiplication."
  },
  {
    title: "Duplicate and Sub-duplicate Ratios",
    formula: "Duplicate of a:b = a²:b²; Sub-duplicate of a:b = √a:√b",
    description: "Duplicate ratio squares both terms; sub-duplicate takes square roots. Similarly, triplicate cubes and sub-triplicate takes cube roots."
  },
  {
    title: "Compound Ratio",
    formula: "Compound ratio of (a:b) and (c:d) = ac : bd",
    description: "When two or more ratios are multiplied together (antecedent with antecedent, consequent with consequent), the result is their compound ratio."
  },
  {
    title: "Dividing a Quantity in a Given Ratio",
    formula: "If Q is divided in ratio a:b:c, parts are Qa/(a+b+c), Qb/(a+b+c), Qc/(a+b+c)",
    description: "To divide a total quantity Q among parts in a given ratio, each part equals Q multiplied by its share of the ratio sum."
  },
  {
    title: "Partnership Profit Sharing",
    formula: "Profit ratio = (Capital₁ × Time₁) : (Capital₂ × Time₂) : ...",
    description: "In a partnership, profits are divided in the ratio of the product of each partner's investment and the duration of investment."
  },
  {
    title: "Alligation / Mixture Rule",
    formula: "Cheaper/Dearer = (Dearer value − Mean) / (Mean − Cheaper value)",
    description: "Used to find the ratio in which two ingredients at different prices (or concentrations) must be mixed to obtain a mixture at a desired price (or concentration)."
  },
  {
    title: "Weighted Average of Mixture",
    formula: "Mixture value = (m × A + n × B) / (m + n)",
    description: "When two quantities with values A and B are mixed in the ratio m : n, the value of the mixture is the weighted average."
  },
  {
    title: "Repeated Replacement Formula",
    formula: "Remaining quantity = x × (1 − y/x)ⁿ",
    description: "If a container has x litres of liquid A, and y litres are drawn and replaced with liquid B, repeated n times, the quantity of A remaining is x(1 − y/x)ⁿ."
  },
  {
    title: "Direct Variation",
    formula: "If x ∝ y, then x₁/y₁ = x₂/y₂ = k (constant)",
    description: "When two quantities vary directly, their ratio remains constant. Knowing three values lets you find the fourth."
  },
  {
    title: "Inverse Variation",
    formula: "If x ∝ 1/y, then x₁ × y₁ = x₂ × y₂ = k (constant)",
    description: "When two quantities vary inversely, their product remains constant. Used extensively in time-work and speed-distance problems."
  }
];

export const sampleQuestions = [
  {
    id: 1,
    question: "The ratio of two numbers is 3 : 5 and their sum is 640. Find the two numbers.",
    solution: `Let the two numbers be 3k and 5k.
Sum = 3k + 5k = 8k = 640
k = 80

First number = 3 × 80 = 240
Second number = 5 × 80 = 320

Answer: The two numbers are 240 and 320.
Verification: 240 + 320 = 640 and 240/320 = 3/5. Correct.`
  },
  {
    id: 2,
    question: "A, B and C invest Rs 20000, Rs 30000 and Rs 40000 respectively in a business. A withdraws after 6 months. If the total profit at the end of the year is Rs 5400, find each partner's share.",
    solution: `Calculate effective capital (investment × time):
A's effective capital = 20000 × 6 = 120000
B's effective capital = 30000 × 12 = 360000
C's effective capital = 40000 × 12 = 480000

Profit ratio = 120000 : 360000 : 480000 = 1 : 3 : 4
Total parts = 1 + 3 + 4 = 8

A's share = (1/8) × 5400 = Rs 675
B's share = (3/8) × 5400 = Rs 2025
C's share = (4/8) × 5400 = Rs 2700

Answer: A gets Rs 675, B gets Rs 2025, C gets Rs 2700.
Verification: 675 + 2025 + 2700 = 5400. Correct.`
  },
  {
    id: 3,
    question: "If (a + b) : (a − b) = 7 : 3, find a : b.",
    solution: `Given: (a + b)/(a − b) = 7/3

Apply componendo-dividendo:
[(a + b) + (a − b)] / [(a + b) − (a − b)] = (7 + 3) / (7 − 3)
2a / 2b = 10 / 4
a/b = 5/2

Answer: a : b = 5 : 2.
Verification: If a = 5, b = 2, then (5+2)/(5−2) = 7/3. Correct.`
  },
  {
    id: 4,
    question: "A mixture of 40 litres contains milk and water in the ratio 3 : 1. How much water should be added to make the ratio 2 : 3?",
    solution: `In 40 litres with milk : water = 3 : 1:
Milk = (3/4) × 40 = 30 litres
Water = (1/4) × 40 = 10 litres

Let x litres of water be added.
New ratio of milk to water = 30 : (10 + x) = 2 : 3

Cross-multiply: 30 × 3 = 2 × (10 + x)
90 = 20 + 2x
2x = 70
x = 35 litres

Answer: 35 litres of water must be added.
Verification: Milk = 30L, Water = 10 + 35 = 45L. Ratio = 30 : 45 = 2 : 3. Correct.`
  },
  {
    id: 5,
    question: "Find the mean proportional between 0.08 and 0.18.",
    solution: `Mean proportional between a and b = √(a × b)

Mean proportional = √(0.08 × 0.18)
= √(0.0144)
= 0.12

Answer: The mean proportional is 0.12.
Verification: 0.08 : 0.12 = 0.12 : 0.18
0.08/0.12 = 2/3 and 0.12/0.18 = 2/3. Correct.`
  }
];

export const practiceQuestions = [
  {
    "id": 1,
    "question": "The ratio of prices of Coffee and Tea is 3 : 4 and the ratio of their quantities consumed by a family is 4 : 7. Find the ratio of expenditures on Coffee and Tea.",
    "options": [
      "3 : 7",
      "7 : 3",
      "7 : 4",
      "4 : 7"
    ],
    "correct": 0,
    "answer": "3 : 7",
    "solution": "Expenditure = price × quantity.\nPrice ratio coffee : tea = 3 : 4, quantity ratio = 4 : 7.\nCoffee spend : tea spend = (3 × 4) : (4 × 7) = 12 : 28.\nSimplify: 12 : 28 = 3 : 7.",
    "exam": "CHSL Tier II - 10 Jan 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 2,
    "question": "Some amount is divided among Ravi, Rita, and Rahul in such a way that 5 (Part of Ravi) = 3 (Part of Rita) = 11 (Part of Rahul). What is the ratio of Ravi : Rita : Rahul equal to?",
    "options": [
      "33 : 55 : 15",
      "11 : 33 : 15",
      "11 : 5 : 3",
      "5 : 11 : 3"
    ],
    "correct": 0,
    "answer": "33 : 55 : 15",
    "solution": "Let 5 × Ravi = 3 × Rita = 11 × Rahul = k.\nThen Ravi = k/5, Rita = k/3, Rahul = k/11.\nMultiply each by LCM 165: 33 : 55 : 15.\nRequired ratio = 33 : 55 : 15.",
    "exam": "CHSL - 2 July 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 3,
    "question": "Radhika requested the cashier of a bank to get her coins instead of her cheque worth Rs. 1,845. The cashier gave her a packet containing Rs. 5, Rs. 10, and Rs. 20 coins in the ratio of 3 : 5 : 7. What is the total worth of the smallest coin received by her?",
    "options": [
      "Rs. 125",
      "Rs. 105",
      "Rs. 145",
      "Rs. 135"
    ],
    "correct": 3,
    "answer": "Rs. 135",
    "solution": "Let the numbers of Rs 5, Rs 10, Rs 20 coins be 3x, 5x, 7x.\nTotal value = 15x + 50x + 140x = 205x.\n205x = 1845, so x = 9.\nValue of the Rs 5 coins (smallest amount) = 15 × 9 = Rs 135.",
    "exam": "CHSL - 1 July 2024 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 4,
    "question": "If 2^3 : 8^5.06 :: 8^-4.06 : x, find the value of x.",
    "options": [
      "1/2^3",
      "1",
      "2^3",
      "0"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "2³ : 8^5.06 :: 8^(-4.06) : x means 2³/8^5.06 = 8^(-4.06)/x.\nx = 8^(-4.06) × 8^5.06 / 2³.\n2³ = 8, so x = 8^(-4.06 + 5.06 - 1) = 8^0.\nx = 1.",
    "exam": "CHSL - 1 July 2024 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 5,
    "question": "If A : B = 3 : 7 and B : C = 2 : 5, find A : B : C.",
    "options": [
      "10 : 3 : 4",
      "4 : 10 : 3",
      "4 : 3 : 10",
      "6 : 14 : 35"
    ],
    "correct": 3,
    "answer": "6 : 14 : 35",
    "solution": "A : B = 3 : 7 and B : C = 2 : 5.\nMake B equal: multiply first by 2 and second by 7.\nA : B = 6 : 14, B : C = 14 : 35.\nA : B : C = 6 : 14 : 35.",
    "exam": "CHSL - 1 July 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 6,
    "question": "P pays Q a sum of Rs 150 using coins of Rs 2, Rs 5, and Rs 10. He uses a total of 50 coins. If the ratio of Rs 2 and Rs 5 coins used is 5 : 2, then how many coins of Rs 10 are used in the payment?",
    "options": [
      "1",
      "4",
      "5",
      "2"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "Let Rs 2 coins = 5x, Rs 5 coins = 2x, Rs 10 coins = z.\nCount: 7x + z = 50, so z = 50 - 7x.\nValue: 10x + 10x + 10z = 150, so 20x + 10z = 150.\n20x + 10(50 - 7x) = 150 gives -50x = -350, x = 7.\nz = 50 - 49 = 1 coin of Rs 10.",
    "exam": "CHSL - 1 July 2024 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 7,
    "question": "The ratio of marks of A and B is 3 : 4 and the ratio of marks of B and C is 4 : 5. If the difference in the marks of C and A is 30, then how many marks does B get?",
    "options": [
      "52",
      "60",
      "56",
      "64"
    ],
    "correct": 1,
    "answer": "60",
    "solution": "A : B = 3 : 4 and B : C = 4 : 5, so A : B : C = 3 : 4 : 5.\nLet marks be 3x, 4x, 5x.\nC - A = 5x - 3x = 2x = 30, so x = 15.\nMarks of B = 4 × 15 = 60.",
    "exam": "CPO - 27 Jun 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 8,
    "question": "The fourth proportional to 4, a, and 16a is 81. What is the value of a?",
    "options": [
      "13/2",
      "5/2",
      "9/2",
      "11/2"
    ],
    "correct": 2,
    "answer": "9/2",
    "solution": "4 : a = 16a : 81 (81 is the fourth proportional).\nCross-multiply: 4 × 81 = 16a², so 324 = 16a².\na² = 324/16 = 20.25.\na = 4.5 = 9/2.",
    "exam": "CPO - 27 Jun 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 9,
    "question": "Two numbers are in the ratio of 3 : 7. If 11 is subtracted from each, the ratio between the numbers becomes 7 : 20. Find the smaller number.",
    "options": [
      "39",
      "27",
      "36",
      "21"
    ],
    "correct": 0,
    "answer": "39",
    "solution": "Let the numbers be 3x and 7x.\n(3x - 11)/(7x - 11) = 7/20.\n20(3x - 11) = 7(7x - 11) gives 60x - 220 = 49x - 77.\n11x = 143, so x = 13.\nSmaller number = 3 × 13 = 39.",
    "exam": "CPO - 27 Jun 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 10,
    "question": "If a : b = 7 : 4, then what is the value of (6a + b) : (6a - b)?",
    "options": [
      "17 : 13",
      "25 : 19",
      "33 : 28",
      "23 : 19"
    ],
    "correct": 3,
    "answer": "23 : 19",
    "solution": "Take a = 7, b = 4.\n6a + b = 42 + 4 = 46.\n6a - b = 42 - 4 = 38.\n(6a + b) : (6a - b) = 46 : 38 = 23 : 19.",
    "exam": "GD Con - 29 Feb 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 11,
    "question": "The ratio of two numbers is 5 : 6. If their product is 1920, what is the sum of both numbers?",
    "options": [
      "77",
      "99",
      "84",
      "88"
    ],
    "correct": 3,
    "answer": "88",
    "solution": "Let the numbers be 5x and 6x.\n5x × 6x = 30x² = 1920, so x² = 64 and x = 8.\nSum = 11x = 11 × 8 = 88.",
    "exam": "GD Con - 29 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 12,
    "question": "The ratio between two numbers is 7 : 8. If each number is increased by 4, the ratio becomes 9 : 10, then find the difference between the numbers.",
    "options": [
      "8",
      "2",
      "4",
      "10"
    ],
    "correct": 1,
    "answer": "2",
    "solution": "Let the numbers be 7x and 8x.\n(7x + 4)/(8x + 4) = 9/10.\n10(7x + 4) = 9(8x + 4) gives 70x + 40 = 72x + 36.\n2x = 4, so x = 2.\nNumbers are 14 and 16, so difference = 16 - 14 = 2.",
    "exam": "GD Con - 29 Feb 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 13,
    "question": "Four numbers are in the ratio of 7 : 8 : 9 : 10. Sum of these numbers is 68. What will be the sum of the first and fourth numbers?",
    "options": [
      "68",
      "38",
      "34",
      "36"
    ],
    "correct": 2,
    "answer": "34",
    "solution": "Let the numbers be 7x, 8x, 9x, 10x.\n34x = 68, so x = 2.\nFirst = 14, fourth = 20.\nSum of first and fourth = 34.",
    "exam": "GD Con - 29 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 14,
    "question": "The ratio of three numbers is 5 : 6 : 7. If the sum of the three numbers is 540, then what is the smallest number among the three numbers?",
    "options": [
      "540",
      "180",
      "210",
      "150"
    ],
    "correct": 3,
    "answer": "150",
    "solution": "Let the numbers be 5x, 6x, 7x.\n18x = 540, so x = 30.\nSmallest number = 5 × 30 = 150.",
    "exam": "GD Con - 29 Feb 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 15,
    "question": "If D : E = 3 : 2 and D - E = 9, find the value of D + E.",
    "options": [
      "44",
      "40",
      "47",
      "45"
    ],
    "correct": 3,
    "answer": "45",
    "solution": "D : E = 3 : 2, so D = 3k, E = 2k.\nD - E = k = 9.\nD = 27, E = 18.\nD + E = 45.",
    "exam": "GD Con - 29 Feb 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 16,
    "question": "The ratio of the income to the expenditure of a family is 19 : 13. If the family's expenses are Rs 29,510, then find the savings of the family.",
    "options": [
      "Rs 13,620",
      "Rs 15,550",
      "Rs 14,440",
      "Rs 12,240"
    ],
    "correct": 0,
    "answer": "Rs 13,620",
    "solution": "Let income = 19x and expenditure = 13x.\n13x = 29510, so x = 2270.\nIncome = 19 × 2270 = 43130.\nSavings = 43130 - 29510 = Rs 13,620.",
    "exam": "GD Con - 21 Feb 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 17,
    "question": "If P : Q = 3 : 4 and Q : R = 4 : 7, then find the value of (P + Q) : (Q + R) : (R + P).",
    "options": [
      "11 : 4 : 7",
      "10 : 3 : 11",
      "3 : 4 : 7",
      "7 : 11 : 10"
    ],
    "correct": 3,
    "answer": "7 : 11 : 10",
    "solution": "P : Q = 3 : 4 and Q : R = 4 : 7, so P : Q : R = 3 : 4 : 7.\nP + Q = 7, Q + R = 11, R + P = 10.\n(P + Q) : (Q + R) : (R + P) = 7 : 11 : 10.",
    "exam": "CGL Tier II - 26 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 18,
    "question": "If the four numbers, 39, 117, 17, and y are in proportion, then find the value of y.",
    "options": [
      "49",
      "51",
      "57",
      "85"
    ],
    "correct": 1,
    "answer": "51",
    "solution": "In proportion a : b = c : d, so 39 : 117 = 17 : y.\ny = 117 × 17 / 39.\n117/39 = 3, so y = 3 × 17 = 51.",
    "exam": "CGL - 14 July 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 19,
    "question": "The area of the two triangles is in the ratio 5 : 3 and their height is in the ratio 5 : 7. Find the ratio of their base.",
    "options": [
      "3 : 5",
      "7 : 3",
      "7 : 5",
      "2 : 3"
    ],
    "correct": 1,
    "answer": "7 : 3",
    "solution": "Area of triangle = (1/2) × base × height, so a1/a2 = (b1 × h1)/(b2 × h2).\n5/3 = (b1/b2) × (5/7).\nb1/b2 = (5/3) × (7/5) = 35/15 = 7/3.\nRatio of bases = 7 : 3.",
    "exam": "CGL - 17 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 20,
    "question": "A and B have some toffees. If A gives one toffee to B, then they have an equal number of toffees. If B gives one toffee to A, then the toffees with A are double with B. The total number of toffees with A and B are ______.",
    "options": [
      "12",
      "10",
      "14",
      "15"
    ],
    "correct": 0,
    "answer": "12",
    "solution": "Let A have x toffees and B have y.\nA gives one to B and they become equal: x - 1 = y + 1, so x = y + 2.\nB gives one to A and A has twice B: x + 1 = 2(y - 1).\ny + 3 = 2y - 2, so y = 5 and x = 7.\nTotal = 7 + 5 = 12.",
    "exam": "CGL - 14 July 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 21,
    "question": "In a bag containing red, green, and blue pens. The ratio of red, blue, and green pens, in the given order, was 7 : 4 : 9. If the total number of pens in the bag was 320, how many of them were red?",
    "options": [
      "112",
      "105",
      "119",
      "126"
    ],
    "correct": 0,
    "answer": "112",
    "solution": "Let red, blue, green pens be 7x, 4x, 9x.\n20x = 320, so x = 16.\nRed pens = 7 × 16 = 112.",
    "exam": "CGL - 17 July 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 22,
    "question": "The mean proportional between 7 and 112 is:",
    "options": [
      "42",
      "28",
      "21",
      "14"
    ],
    "correct": 1,
    "answer": "28",
    "solution": "Mean proportional of a and b = √(ab).\n√(7 × 112) = √784.\n= 28.",
    "exam": "CGL - 14 July 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 23,
    "question": "The ratio of the number of boys to that of girls in a school is 11 : 15. If there are 200 more girls than boys in the school, what is the number of boys in that school?",
    "options": [
      "550",
      "750",
      "506",
      "605"
    ],
    "correct": 0,
    "answer": "550",
    "solution": "Let boys = 11x and girls = 15x.\nGirls - boys = 4x = 200, so x = 50.\nBoys = 11 × 50 = 550.",
    "exam": "CGL - 14 July 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 24,
    "question": "The third proportional to (x² - y²) and (x - y) is:",
    "options": [
      "(x - y)",
      "(x - y)/(x + y)",
      "(x + y)/(x - y)",
      "(x + y)"
    ],
    "correct": 1,
    "answer": "(x - y)/(x + y)",
    "solution": "Third proportional n of a and b satisfies a : b = b : n, so n = b²/a.\nHere a = x² - y², b = x - y.\nn = (x - y)²/(x² - y²) = (x - y)²/((x + y)(x - y)).\nn = (x - y)/(x + y).",
    "exam": "CGL - 18 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 25,
    "question": "If the areas of two similar triangles are in the ratio 196 : 625, what would be the ratio of the corresponding sides?",
    "options": [
      "14 : 25",
      "13 : 20",
      "14 : 20",
      "13 : 25"
    ],
    "correct": 0,
    "answer": "14 : 25",
    "solution": "For similar triangles, area ratio = (side ratio)².\nSide ratio = √(196/625).\n= 14/25, i.e. 14 : 25.",
    "exam": "CGL - 18 July 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 26,
    "question": "If 405 : y :: y : 125, and y > 0, then find the value of y.",
    "options": [
      "225",
      "205",
      "215",
      "235"
    ],
    "correct": 0,
    "answer": "225",
    "solution": "Mean proportional y satisfies 405 : y = y : 125.\ny² = 405 × 125 = 50625.\ny = √50625 = 225.",
    "exam": "CGL - 18 July 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 27,
    "question": "In a factory, 48% of the number of male workers is equal to two-thirds of the number of female workers. What is the ratio of the number of males to that of the females in the factory?",
    "options": [
      "25 : 12",
      "12 : 25",
      "18 : 25",
      "25 : 18"
    ],
    "correct": 3,
    "answer": "25 : 18",
    "solution": "Let male workers = M and female workers = F.\n(48/100) × M = (2/3) × F.\nM/F = (2/3) × (100/48) = 200/144 = 25/18.\nM : F = 25 : 18.",
    "exam": "CGL - 18 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 28,
    "question": "A bag contains Rs. 550 in the form of 50 p, 25 p, and 20 p coins in the ratio 2 : 3 : 5. The difference between the amounts that are contributed by the 50 p and the 20 p coins is:",
    "options": [
      "30",
      "20",
      "10",
      "0"
    ],
    "correct": 3,
    "answer": "0",
    "solution": "Let 50 p, 25 p, 20 p coins be 2x, 3x, 5x.\nTotal in paise: 100x + 75x + 100x = 275x = 55000, so x = 200.\n50 p coins value = 100x paise = Rs 200.\n20 p coins value = 100x paise = Rs 200.\nDifference = 200 - 200 = 0.",
    "exam": "CGL - 17 July 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 29,
    "question": "If a : b :: b : c, and b = 96, then which of the following can be a possible pair of values of a and c?",
    "options": [
      "a = 24; c = 374",
      "a = 32; c = 288",
      "a = 48; c = 168",
      "a = 16; c = 586"
    ],
    "correct": 1,
    "answer": "a = 32; c = 288",
    "solution": "If b is the mean proportional of a and c, then b² = ac.\nWith b = 96: ac = 96 × 96 = 9216.\nCheck options: 32 × 288 = 9216.\nSo a = 32 and c = 288.",
    "exam": "CGL - 20 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 30,
    "question": "Find the fourth proportional of 144, 192, and 216.",
    "options": [
      "361",
      "288",
      "324",
      "289"
    ],
    "correct": 1,
    "answer": "288",
    "solution": "Fourth proportional x satisfies 144 : 192 = 216 : x.\n144/192 = 3/4.\n3/4 = 216/x, so x = 216 × 4/3.\nx = 288.",
    "exam": "CGL - 18 July 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 31,
    "question": "The third proportion between 25 and 35 is:",
    "options": [
      "35",
      "49",
      "40",
      "25"
    ],
    "correct": 1,
    "answer": "49",
    "solution": "Third proportional c satisfies 25 : 35 = 35 : c.\nc = 35²/25 = 1225/25.\nc = 49.",
    "exam": "CGL - 19 July 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 32,
    "question": "The salaries of a father, mother, and daughter are in the ratio 2 : 3 : 5. What will be the ratio of their salaries if there was an increase of 15%, 10%, and 20%, respectively?",
    "options": [
      "19 : 13 : 15",
      "23 : 33 : 60",
      "17 : 37 : 50",
      "17 : 18 : 25"
    ],
    "correct": 1,
    "answer": "23 : 33 : 60",
    "solution": "Let salaries be 2x, 3x, 5x.\nFather after 15% rise = 2x × 1.15 = 2.3x.\nMother after 10% rise = 3x × 1.1 = 3.3x.\nDaughter after 20% rise = 5x × 1.2 = 6x.\nRatio = 2.3 : 3.3 : 6 = 23 : 33 : 60.",
    "exam": "CGL - 19 July 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 33,
    "question": "The sides of two similar triangles are in the ratio 5 : 7. The areas of these triangles are in the ratio:",
    "options": [
      "35 : 49",
      "15 : 49",
      "25 : 49",
      "36 : 49"
    ],
    "correct": 2,
    "answer": "25 : 49",
    "solution": "For similar triangles, area ratio = square of side ratio.\nSide ratio = 5 : 7.\nArea ratio = 5² : 7² = 25 : 49.",
    "exam": "CGL - 21 July 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 34,
    "question": "The concentrations of three wines A, B and C are 10%, 20% and 30%, respectively. They are mixed in the ratio 2 : 3 : x resulting in a 23% concentration solution. Find the value of x.",
    "options": [
      "5",
      "8",
      "6",
      "7"
    ],
    "correct": 0,
    "answer": "5",
    "solution": "Mix A, B, C (10%, 20%, 30%) in ratio 2 : 3 : x.\nWine content = 2(10) + 3(20) + x(30) = 80 + 30x (per 100 units).\nTotal quantity = 5 + x, and the mix is 23%: 80 + 30x = 23(5 + x).\n80 + 30x = 115 + 23x, so 7x = 35.\nx = 5.",
    "exam": "CHSL Tier II - 2 Nov 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 35,
    "question": "A sum of money is divided among A, B, and C in the ratio 4 : 3 : 6. If the share of C is Rs 600 more than B, then how much amount will A get more than B?",
    "options": [
      "Rs 200",
      "Rs 250",
      "Rs 100",
      "Rs 150"
    ],
    "correct": 0,
    "answer": "Rs 200",
    "solution": "Let shares of A, B, C be 4x, 3x, 6x.\nC - B = 6x - 3x = 3x = 600, so x = 200.\nA - B = 4x - 3x = x = Rs 200.",
    "exam": "CHSL Tier II - 2 Nov 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 36,
    "question": "The fourth proportion of 1.4, 8.4, and 4.2 is:",
    "options": [
      "2.8",
      "0.7",
      "25.2",
      "6.4"
    ],
    "correct": 2,
    "answer": "25.2",
    "solution": "Fourth proportional D satisfies 1.4 : 8.4 = 4.2 : D.\n1.4/8.4 = 1/6.\nD = 4.2 × 6 = 25.2.",
    "exam": "CHSL - 03 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 37,
    "question": "Find the third proportional of 25 and 45.",
    "options": [
      "85",
      "65",
      "81",
      "76"
    ],
    "correct": 2,
    "answer": "81",
    "solution": "Third proportional C satisfies 25 : 45 = 45 : C.\nC = 45 × 45/25 = 2025/25.\nC = 81.",
    "exam": "CHSL - 02 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 38,
    "question": "If x : y : z = 3 : 4 : 5, then what will be the ratio of (x/y) : (y/z) : (z/x)?",
    "options": [
      "49 : 37 : 100",
      "45 : 48 : 100",
      "41 : 37 : 100",
      "37 : 47 : 100"
    ],
    "correct": 1,
    "answer": "45 : 48 : 100",
    "solution": "Let x = 3k, y = 4k, z = 5k.\nx/y = 3/4, y/z = 4/5, z/x = 5/3.\nMultiply each by LCM 60: 45 : 48 : 100.\nRequired ratio = 45 : 48 : 100.",
    "exam": "CHSL - 02 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 39,
    "question": "The cost of 3 cups and 5 plates is Rs. 1,080 and the cost of 2 cups and 4 plates is Rs. 840. Find the ratio of the cost of a cup to the cost of a plate.",
    "options": [
      "1 : 3",
      "2 : 3",
      "1 : 1",
      "3 : 1"
    ],
    "correct": 0,
    "answer": "1 : 3",
    "solution": "Let cup = C and plate = P.\n3C + 5P = 1080 and 2C + 4P = 840, i.e. C + 2P = 420.\n3(C + 2P) - (3C + 5P) = 1260 - 1080, so P = 180.\nC = 420 - 360 = 60.\nC : P = 60 : 180 = 1 : 3.",
    "exam": "CHSL - 03 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 40,
    "question": "Find the fourth proportion for 15, 55 and 81.",
    "options": [
      "231",
      "297",
      "335",
      "313"
    ],
    "correct": 1,
    "answer": "297",
    "solution": "Fourth proportional d satisfies 15 : 55 = 81 : d.\nd = 81 × 55/15.\n55/15 = 11/3, so d = 27 × 11 = 297.",
    "exam": "CHSL - 03 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 41,
    "question": "The compound ratio of 3 : 4 and 6 : 7 is 36 : x. Find x.",
    "options": [
      "64",
      "75",
      "56",
      "48"
    ],
    "correct": 2,
    "answer": "56",
    "solution": "Compound ratio of 3 : 4 and 6 : 7 = (3 × 6) : (4 × 7) = 18 : 28.\nSet 18/28 = 36/x.\nx = 36 × 28/18 = 56.",
    "exam": "CHSL - 03 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 42,
    "question": "Find the fourth proportion to 0.24, 0.6, and 20.",
    "options": [
      "50",
      "24",
      "54",
      "48"
    ],
    "correct": 0,
    "answer": "50",
    "solution": "Fourth proportional D satisfies 0.24 : 0.6 = 20 : D.\nD = 20 × 0.6/0.24.\nD = 12/0.24 = 50.",
    "exam": "CHSL - 03 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 43,
    "question": "A sum of money is divided among A, B and C in the ratio 3 : 2 : 5 respectively. If C's share is Rs 300 more than B's, then how much more money will A get than B?",
    "options": [
      "Rs 150",
      "Rs 75",
      "Rs 100",
      "Rs 125"
    ],
    "correct": 2,
    "answer": "Rs 100",
    "solution": "Let shares of A, B, C be 3x, 2x, 5x.\nC - B = 3x = 300, so x = 100.\nA - B = 3x - 2x = x = Rs 100.",
    "exam": "CHSL - 03 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 44,
    "question": "The third proportion of 1.8 and 9 is:",
    "options": [
      "7.5",
      "35",
      "81",
      "45"
    ],
    "correct": 3,
    "answer": "45",
    "solution": "Third proportional x satisfies 1.8 : 9 = 9 : x.\nx = 9 × 9/1.8 = 81/1.8.\nx = 45.",
    "exam": "CHSL - 04 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 45,
    "question": "What is the value of x, if 3 : 8 :: x : 12?",
    "options": [
      "9",
      "5/2",
      "5",
      "9/2"
    ],
    "correct": 3,
    "answer": "9/2",
    "solution": "In proportion a : b :: c : d, a/b = c/d.\n3/8 = x/12.\nx = 12 × 3/8 = 36/8.\nx = 9/2.",
    "exam": "CHSL - 04 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 46,
    "question": "Third proportion of 15 and 120 is:",
    "options": [
      "880",
      "960",
      "900",
      "-860"
    ],
    "correct": 1,
    "answer": "960",
    "solution": "Third proportional of a and b = b²/a.\n= 120 × 120/15.\n= 120 × 8 = 960.",
    "exam": "CHSL - 4 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 47,
    "question": "Two numbers are in the ratio 5 : 3 and the difference between these two numbers is 34. Find the smaller of the two numbers.",
    "options": [
      "51",
      "85",
      "68",
      "34"
    ],
    "correct": 0,
    "answer": "51",
    "solution": "Let the numbers be 5x and 3x.\nDifference = 2x = 34, so x = 17.\nSmaller number = 3 × 17 = 51.",
    "exam": "CPO - 3 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 48,
    "question": "If 42, 36, and 35 are the first three terms of a proportion, then the fourth term is:",
    "options": [
      "27",
      "28",
      "30",
      "32"
    ],
    "correct": 2,
    "answer": "30",
    "solution": "a : b :: c : d means a/b = c/d.\n42/36 = 35/x.\nx = 35 × 36/42.\nx = 30.",
    "exam": "CPO - 3 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 49,
    "question": "If a : b, b : 1/c and c : d, then the relation between a and d is:",
    "options": [
      "a : 1/d",
      "a : d",
      "a : d²",
      "a : √d"
    ],
    "correct": 0,
    "answer": "a : 1/d",
    "solution": "a ∝ b, b ∝ 1/c and c ∝ d.\nSince c ∝ d, 1/c ∝ 1/d, so b ∝ 1/d.\nSince a ∝ b, a ∝ 1/d.\nSo a varies as 1/d, i.e. a : 1/d.",
    "exam": "CPO - 03 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 50,
    "question": "Find the mean proportional between 32 and 162.",
    "options": [
      "99",
      "65",
      "72",
      "97"
    ],
    "correct": 2,
    "answer": "72",
    "solution": "Mean proportional of a and b is √(ab).\nLet it be m, so 32/m = m/162.\nm² = 32 × 162 = 5184.\nm = √5184 = 72.",
    "exam": "CPO - 04 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 51,
    "question": "A company is manufacturing boxes of three types - plastic, wood, and glass. The ratio of the numbers of plastic, wood, and glass boxes is 2 : 3 : 5. The difference between the numbers of wood and glass boxes is 144. If the number of plastic boxes is increased by 25%, then what will be the number of plastic boxes now?",
    "options": [
      "144",
      "360",
      "216",
      "180"
    ],
    "correct": 3,
    "answer": "180",
    "solution": "Let plastic, wood and glass boxes be 2x, 3x and 5x.\nGlass − wood = 5x − 3x = 2x = 144, so x = 72.\nPlastic boxes = 2x = 144.\nAfter a 25% increase: 144 × 5/4 = 180.",
    "exam": "CPO - 04 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 52,
    "question": "The time taken to travel the same distance by three cars is in the ratio of 12 : 15 : 10. What is the ratio of the speeds of the three cars?",
    "options": [
      "4 : 5 : 6",
      "4 : 6 : 5",
      "5 : 4 : 6",
      "5 : 6 : 4"
    ],
    "correct": 2,
    "answer": "5 : 4 : 6",
    "solution": "For a fixed distance, speed is inversely proportional to time.\nTimes are 12 : 15 : 10.\nSpeeds = 1/12 : 1/15 : 1/10.\nMultiply each by 60: 5 : 4 : 6.",
    "exam": "CPO - 04 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 53,
    "question": "The fourth proportional to 0.3, 0.8 and 0.108 is:",
    "options": [
      "0.144",
      "0.124",
      "0.288",
      "0.482"
    ],
    "correct": 2,
    "answer": "0.288",
    "solution": "Fourth proportional D satisfies 0.3 : 0.8 :: 0.108 : D.\nProduct of extremes = product of means: 0.3 × D = 0.8 × 0.108.\n0.3D = 0.0864.\nD = 0.0864/0.3 = 0.288.",
    "exam": "CPO - 04 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 54,
    "question": "Find the mean proportion of x³y and xy³.",
    "options": [
      "x²y²",
      "x³y³",
      "xy",
      "x⁴y⁴"
    ],
    "correct": 0,
    "answer": "x²y²",
    "solution": "Mean proportional of a and b = √(ab).\nProduct = x³y × xy³ = x⁴y⁴.\n√(x⁴y⁴) = x²y².",
    "exam": "CPO - 04 Oct 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 55,
    "question": "Ram has 12 hens and 5 cows, Shyam has 18 hens and 9 cows, Preetham has 4 hens and 8 cows, and Vinay has 10 hens and 7 cows. Who has a greater ratio of hens to cows?",
    "options": [
      "Preetham",
      "Shyam",
      "Ram",
      "Vinay"
    ],
    "correct": 2,
    "answer": "Ram",
    "solution": "Hens-to-cows ratio for each person:\nRam = 12/5 = 2.4\nShyam = 18/9 = 2\nPreetham = 4/8 = 0.5\nVinay = 10/7 ≈ 1.43\nRam has the greatest ratio.",
    "exam": "CPO - 05 Oct 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 56,
    "question": "Find the fourth proportional to 0.48, 0.84, and 32.",
    "options": [
      "65",
      "34",
      "56",
      "43"
    ],
    "correct": 2,
    "answer": "56",
    "solution": "Fourth proportional D: 0.48 : 0.84 :: 32 : D.\n0.48 × D = 0.84 × 32 = 26.88.\nD = 26.88/0.48 = 56.",
    "exam": "CPO - 05 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 57,
    "question": "Which of the following ratios is the greatest?",
    "options": [
      "2 : 5",
      "7 : 10",
      "5 : 6",
      "1 : 3"
    ],
    "correct": 2,
    "answer": "5 : 6",
    "solution": "Convert each ratio to a decimal.\n2 : 5 = 0.4, 7 : 10 = 0.7.\n5 : 6 ≈ 0.83, 1 : 3 ≈ 0.33.\nGreatest is 5 : 6.",
    "exam": "CPO - 05 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 58,
    "question": "The mean proportional between 0.03 and 0.0003 is:",
    "options": [
      "0.0003",
      "0.0013",
      "0.003",
      "0.033"
    ],
    "correct": 2,
    "answer": "0.003",
    "solution": "Mean proportional = √(0.03 × 0.0003).\nProduct = 0.000009.\n√0.000009 = 0.003.",
    "exam": "CPO - 05 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 59,
    "question": "Find the fourth proportional of 22, 66, and 11.",
    "options": [
      "23",
      "33",
      "17",
      "39"
    ],
    "correct": 1,
    "answer": "33",
    "solution": "Fourth proportional x satisfies 22 : 66 :: 11 : x.\n22x = 66 × 11 = 726.\nx = 726/22 = 33.",
    "exam": "CPO - 05 Oct 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 60,
    "question": "The ratio of boys and girls in a school of 720 students is 3 : 5. If 18 new girls are admitted, then how many new boys can be admitted in the school so that the ratio of boys and girls becomes 2 : 3?",
    "options": [
      "42",
      "44",
      "50",
      "38"
    ],
    "correct": 0,
    "answer": "42",
    "solution": "Boys = 3/8 × 720 = 270; girls = 720 − 270 = 450.\nAfter 18 girls join, girls = 468.\nLet x new boys join: (270 + x)/468 = 2/3.\n270 + x = 312.\nx = 42.",
    "exam": "CPO - 05 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 61,
    "question": "The ratio of monthly income and expenditure of a man is 7 : 3. If his expenditure is Rs 5,400, find his monthly income.",
    "options": [
      "Rs 12,600",
      "Rs 13,300",
      "Rs 11,500",
      "Rs 10,400"
    ],
    "correct": 0,
    "answer": "Rs 12,600",
    "solution": "Let income = 7x and expenditure = 3x.\n3x = 5400, so x = 1800.\nIncome = 7 × 1800 = Rs 12,600.",
    "exam": "CPO - 05 Oct 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 62,
    "question": "Find the third proportional to 16 and 20.",
    "options": [
      "25",
      "23",
      "24",
      "26"
    ],
    "correct": 0,
    "answer": "25",
    "solution": "Third proportional c satisfies 16 : 20 :: 20 : c.\nc = 20²/16 = 400/16.\nc = 25.",
    "exam": "CPO - 03 Oct 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 63,
    "question": "Find the third proportional to 23 and 31.",
    "options": [
      "31/23",
      "961/23",
      "23/31",
      "23/961"
    ],
    "correct": 1,
    "answer": "961/23",
    "solution": "Third proportional c satisfies 23 : 31 :: 31 : c.\nc = 31²/23.\nc = 961/23.",
    "exam": "CPO - 03 Oct 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 64,
    "question": "If A : B = 3 : 2, B : C = 7 : 5, and C : D = 10 : 3, then what is A : D equal to?",
    "options": [
      "7 : 1",
      "1 : 7",
      "4 : 3",
      "3 : 4"
    ],
    "correct": 0,
    "answer": "7 : 1",
    "solution": "A/D = (A/B) × (B/C) × (C/D).\nA/D = 3/2 × 7/5 × 10/3.\n= 210/30 = 7.\nA : D = 7 : 1.",
    "exam": "MTS - 2 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 65,
    "question": "Rs. 1800 is divided among A and B in the ratio of 2 : 3 respectively. What is the share of A?",
    "options": [
      "Rs. 840",
      "Rs. 900",
      "Rs. 780",
      "Rs. 720"
    ],
    "correct": 3,
    "answer": "Rs. 720",
    "solution": "Total parts = 2 + 3 = 5.\nA's share = 2/5 × 1800.\n= Rs 720.",
    "exam": "MTS - 2 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 66,
    "question": "If 750 is divided into two parts such that the ratio of one to the other is 8 : 7, then find the smaller number.",
    "options": [
      "135",
      "120",
      "350",
      "90"
    ],
    "correct": 2,
    "answer": "350",
    "solution": "Let the parts be 8x and 7x.\n8x + 7x = 15x = 750, so x = 50.\nSmaller part = 7x = 350.",
    "exam": "MTS - 03 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 67,
    "question": "If A : B is 7 : 4 and A - B = 9, then what is the value of A + B?",
    "options": [
      "21",
      "23",
      "40",
      "33"
    ],
    "correct": 3,
    "answer": "33",
    "solution": "Let A = 7x and B = 4x.\nA − B = 3x = 9, so x = 3.\nA + B = 11x = 33.",
    "exam": "MTS - 03 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 68,
    "question": "The ratio of cheese to sauce for a single pizza is 1 cup to 1/2 cup. If Rama used 15 cups of sauce to make a certain number of pizzas, then how many cups of cheese did she use on those pizzas?",
    "options": [
      "30",
      "20",
      "40",
      "10"
    ],
    "correct": 0,
    "answer": "30",
    "solution": "Cheese : sauce = 1 : 1/2 = 2 : 1.\nSauce used = 15 cups.\nCheese = 2 × 15 = 30 cups.",
    "exam": "GD Con - 11 Jan 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 69,
    "question": "Find three numbers in the ratio of 6 : 4 : 10 such that the sum of their squares is equal to 3800.",
    "options": [
      "30, 20 and 40",
      "30, 30 and 50",
      "40, 20 and 50",
      "30, 20 and 50"
    ],
    "correct": 3,
    "answer": "30, 20 and 50",
    "solution": "Let the numbers be 6x, 4x and 10x.\n36x² + 16x² + 100x² = 3800.\n152x² = 3800, so x² = 25 and x = 5.\nNumbers: 30, 20 and 50.",
    "exam": "GD Con - 31 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 70,
    "question": "If x is directly proportional to y and x = 10 when y = 8, then what is the value of x when y = 36?",
    "options": [
      "45",
      "42",
      "48",
      "40"
    ],
    "correct": 0,
    "answer": "45",
    "solution": "x is directly proportional to y, so x = ky.\n10 = 8k, so k = 5/4.\nWhen y = 36: x = 5/4 × 36 = 45.",
    "exam": "GD Con - 11 Jan 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 71,
    "question": "If (5x - 2y) : (x - 2y) = 9 : 17, then find the value of (9x/13y).",
    "options": [
      "72/421",
      "151/1731",
      "36/247",
      "144/1001"
    ],
    "correct": 2,
    "answer": "36/247",
    "solution": "17(5x − 2y) = 9(x − 2y).\n85x − 34y = 9x − 18y.\n76x = 16y, so x/y = 4/19.\n9x/13y = (9 × 4)/(13 × 19) = 36/247.",
    "exam": "GD Con - 10 Jan 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 72,
    "question": "Find the fourth proportional to 3, 12, 14.",
    "options": [
      "35",
      "28",
      "56",
      "49"
    ],
    "correct": 2,
    "answer": "56",
    "solution": "Fourth proportional x satisfies 3 : 12 :: 14 : x.\nx = (12 × 14)/3 = 168/3.\nx = 56.",
    "exam": "GD Con - 12 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 73,
    "question": "If 90 is divided into two parts in the ratio of 2 : 3, then what are the values of two parts?",
    "options": [
      "50 and 40",
      "36 and 54",
      "42 and 48",
      "40 and 50"
    ],
    "correct": 1,
    "answer": "36 and 54",
    "solution": "Total parts = 2 + 3 = 5.\nFirst part = 2/5 × 90 = 36.\nSecond part = 3/5 × 90 = 54.",
    "exam": "GD Con - 24 Jan 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 74,
    "question": "The ratio between the fourth proportional of 7, 5, and 3 to the third proportional of 7 and 13 is:",
    "options": [
      "75 : 448",
      "15 : 169",
      "21 : 25",
      "25 : 21"
    ],
    "correct": 1,
    "answer": "15 : 169",
    "solution": "Fourth proportional of 7, 5, 3 = (5 × 3)/7 = 15/7.\nThird proportional of 7 and 13 = 13²/7 = 169/7.\nRatio = 15/7 : 169/7 = 15 : 169.",
    "exam": "GD Con - 10 Jan 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 75,
    "question": "What is the fourth proportional to √6, √8, and √21?",
    "options": [
      "3√7",
      "2√7",
      "8√7",
      "5√7"
    ],
    "correct": 1,
    "answer": "2√7",
    "solution": "Fourth proportional of a, b, c = bc/a.\n= (√8 × √21)/√6 = √(168/6).\n= √28 = 2√7.",
    "exam": "GD Con - 10 Jan 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 76,
    "question": "If A : B = 5 : 6 and B : C = 6 : 7, then (A + B) : (B + C) : (C + A) is:",
    "options": [
      "12 : 13 : 11",
      "11 : 13 : 12",
      "11 : 12 : 13",
      "13 : 11 : 12"
    ],
    "correct": 1,
    "answer": "11 : 13 : 12",
    "solution": "A : B = 5 : 6 and B : C = 6 : 7, so A : B : C = 5 : 6 : 7.\nA + B = 11, B + C = 13, C + A = 12.\nRatio = 11 : 13 : 12.",
    "exam": "GD Con - 10 Jan 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 77,
    "question": "The third proportional to 24 and 36 is:",
    "options": [
      "45",
      "64",
      "54",
      "46"
    ],
    "correct": 2,
    "answer": "54",
    "solution": "Third proportional of a and b = b²/a.\n24 : 36 :: 36 : x.\nx = 36²/24 = 1296/24 = 54.",
    "exam": "GD Con - 10 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 78,
    "question": "Rs.12,600 is divided among 15 labourers. There are 7 men, 3 women and 5 boys. If each woman receives three times as much as each boy, and each man receives seven times as much as each boy, the share of each woman is ______.",
    "options": [
      "Rs 1800",
      "Rs 1200",
      "Rs 600",
      "Rs 900"
    ],
    "correct": 2,
    "answer": "Rs 600",
    "solution": "Let each boy get x; each woman gets 3x and each man 7x.\nTotal = 7 × 7x + 3 × 3x + 5 × x = 63x.\n63x = 12600, so x = 200.\nEach woman gets 3 × 200 = Rs 600.",
    "exam": "GD Con - 12 Jan 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 79,
    "question": "If 3 : 5 = x : 75, then what is the value of x?",
    "options": [
      "42",
      "45",
      "50",
      "30"
    ],
    "correct": 1,
    "answer": "45",
    "solution": "3/5 = x/75.\nx = 75 × 3/5.\nx = 45.",
    "exam": "GD Con - 12 Jan 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 80,
    "question": "Find the mean proportional between 0.64 and 0.81.",
    "options": [
      "0.70",
      "0.72",
      "0.66",
      "0.68"
    ],
    "correct": 1,
    "answer": "0.72",
    "solution": "Mean proportional = √(0.64 × 0.81).\n= √0.5184.\n= 0.8 × 0.9 = 0.72.",
    "exam": "GD Con - 10 Jan 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 81,
    "question": "Two numbers are in the ratio 3 : 8. If 8 is added to each number, then the ratio becomes 1 : 2. If 4 is subtracted from each number, then the ratio will become:",
    "options": [
      "7 : 2",
      "8 : 3",
      "2 : 7",
      "3 : 8"
    ],
    "correct": 2,
    "answer": "2 : 7",
    "solution": "Let the numbers be 3x and 8x.\n(3x + 8)/(8x + 8) = 1/2, so 6x + 16 = 8x + 8.\n2x = 8, x = 4; numbers are 12 and 32.\nSubtract 4: 8 : 28 = 2 : 7.",
    "exam": "GD Con - 10 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 82,
    "question": "The difference between the two numbers is 15% of their sum. Find the ratio of the smaller number to the larger number.",
    "options": [
      "13/17",
      "17/13",
      "17/23",
      "23/17"
    ],
    "correct": 2,
    "answer": "17/23",
    "solution": "Let the numbers be a > b.\na − b = 0.15(a + b).\n0.85a = 1.15b.\nb/a = 0.85/1.15 = 17/23.",
    "exam": "GD Con - 11 Jan 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 83,
    "question": "In proportion, the product of the 1st and 4th term is 70 and that of the 2nd and 3rd term is 3.5x. Find the value of x.",
    "options": [
      "21",
      "35",
      "2",
      "20"
    ],
    "correct": 3,
    "answer": "20",
    "solution": "In a proportion, product of extremes = product of means.\n70 = 3.5x.\nx = 70/3.5 = 20.",
    "exam": "GD Con - 11 Jan 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 84,
    "question": "If a + b = 25 and a - b = 7, then determine the mean proportion of a and b.",
    "options": [
      "12",
      "15",
      "6",
      "9"
    ],
    "correct": 0,
    "answer": "12",
    "solution": "Adding a + b = 25 and a − b = 7: 2a = 32, a = 16.\nb = 25 − 16 = 9.\nMean proportional = √(16 × 9) = √144 = 12.",
    "exam": "GD Con - 11 Jan 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 85,
    "question": "The weight of a liquid varies directly with its volume. A liquid that weighs 12 kg has a volume of 3 liters. What will be the weight of a liquid that has a volume of 4 liters?",
    "options": [
      "12 kg",
      "16 kg",
      "14 kg",
      "8 kg"
    ],
    "correct": 1,
    "answer": "16 kg",
    "solution": "Weight = k × volume.\n12 = 3k, so k = 4.\nFor 4 litres: weight = 4 × 4 = 16 kg.",
    "exam": "GD Con - 11 Jan 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 86,
    "question": "The ratio of the money with Geeta and Radha is 7 : 15 and that of the money with Radha and Savitha is 7 : 16. If Geeta has Rs 980, how much money does Savitha have?",
    "options": [
      "Rs 2,400",
      "Rs 2,100",
      "Rs 9,800",
      "Rs 4,800"
    ],
    "correct": 3,
    "answer": "Rs 4,800",
    "solution": "Geeta : Radha = 7 : 15 = 49 : 105 (×7).\nRadha : Savitha = 7 : 16 = 105 : 240 (×15).\nGeeta : Radha : Savitha = 49 : 105 : 240.\n49x = 980, so x = 20.\nSavitha = 240 × 20 = Rs 4,800.",
    "exam": "GD Con - 11 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 87,
    "question": "Find the fourth proportional to the numbers 36, 48, and 90.",
    "options": [
      "120",
      "67.5",
      "64",
      "40"
    ],
    "correct": 0,
    "answer": "120",
    "solution": "Fourth proportional x satisfies 36 : 48 :: 90 : x.\nx = (48 × 90)/36 = 4320/36.\nx = 120.",
    "exam": "GD Con - 12 Jan 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 88,
    "question": "Find the mean proportional between 3 and 27.",
    "options": [
      "5",
      "9",
      "6",
      "10"
    ],
    "correct": 1,
    "answer": "9",
    "solution": "Mean proportional x satisfies x² = 3 × 27 = 81.\nx = 9.",
    "exam": "GD Con - 11 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 89,
    "question": "In a library, 25% of the number of mathematics books is equal to two-thirds of the number of physics books. What is the ratio of the number of mathematics books to that of the physics books in the library?",
    "options": [
      "4 : 7",
      "8 : 3",
      "7 : 4",
      "3 : 8"
    ],
    "correct": 1,
    "answer": "8 : 3",
    "solution": "Let maths books = x and physics books = y.\n(1/4)x = (2/3)y.\nx/y = (2/3) × 4 = 8/3.\nx : y = 8 : 3.",
    "exam": "GD Con - 11 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 90,
    "question": "Find the mean proportional between 9 and 25.",
    "options": [
      "26",
      "15",
      "17",
      "23"
    ],
    "correct": 1,
    "answer": "15",
    "solution": "Mean proportional x satisfies x² = 9 × 25 = 225.\nx = 15.",
    "exam": "GD Con - 11 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 91,
    "question": "Find the mean proportional between 4 and 900.",
    "options": [
      "60",
      "90",
      "30",
      "120"
    ],
    "correct": 0,
    "answer": "60",
    "solution": "Mean proportional x satisfies x² = 4 × 900 = 3600.\nx = 60.",
    "exam": "GD Con - 13 Jan 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 92,
    "question": "Find the third proportional to 8 and 12.",
    "options": [
      "9",
      "14",
      "18",
      "16"
    ],
    "correct": 2,
    "answer": "18",
    "solution": "Third proportional x satisfies 8 : 12 :: 12 : x.\nx = 12²/8 = 144/8.\nx = 18.",
    "exam": "GD Con - 13 Jan 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 93,
    "question": "The ratio of the third proportion of 5 and 12 with the fourth proportion of 5, 8, and 9 is:",
    "options": [
      "2 : 1",
      "2 : 3",
      "1 : 2",
      "3 : 2"
    ],
    "correct": 0,
    "answer": "2 : 1",
    "solution": "Third proportional of 5 and 12 = 12²/5 = 144/5.\nFourth proportional of 5, 8, 9 = (8 × 9)/5 = 72/5.\nRatio = 144/5 : 72/5 = 2 : 1.",
    "exam": "GD Con - 12 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 94,
    "question": "The fourth proportional to 3, 5, 9 is:",
    "options": [
      "135",
      "45",
      "27",
      "15"
    ],
    "correct": 3,
    "answer": "15",
    "solution": "Fourth proportional x satisfies 3 : 5 :: 9 : x.\n3x = 5 × 9 = 45.\nx = 15.",
    "exam": "GD Con - 13 Jan 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 95,
    "question": "Find the mean proportion between 256 and 484.",
    "options": [
      "360",
      "323",
      "352",
      "552"
    ],
    "correct": 2,
    "answer": "352",
    "solution": "Mean proportional x satisfies x² = 256 × 484.\nx = √256 × √484 = 16 × 22.\nx = 352.",
    "exam": "GD Con - 13 Jan 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 96,
    "question": "If a : b = 2 : 7 and 343 is the third proportional to a and b, then the value of b - a is:",
    "options": [
      "98",
      "70",
      "49",
      "126"
    ],
    "correct": 1,
    "answer": "70",
    "solution": "Let a = 2x and b = 7x.\nThird proportional = b²/a = 49x²/2x = 24.5x = 343.\nx = 14, so a = 28 and b = 98.\nb − a = 98 − 28 = 70.",
    "exam": "GD Con - 16 Jan 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 97,
    "question": "Find the mean proportional of 0.75 and 3.",
    "options": [
      "1.25",
      "1.5",
      "1",
      "2"
    ],
    "correct": 1,
    "answer": "1.5",
    "solution": "Mean proportional = √(0.75 × 3).\n= √2.25.\n= 1.5.",
    "exam": "GD Con - 16 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 98,
    "question": "If a : b is 4 : 6 and b : c is 10 : 11, then c : a is :",
    "options": [
      "33 : 21",
      "21 : 33",
      "33 : 20",
      "20 : 33"
    ],
    "correct": 2,
    "answer": "33 : 20",
    "solution": "a : b = 4 : 6 = 40 : 60 (×10).\nb : c = 10 : 11 = 60 : 66 (×6).\nSo a : b : c = 40 : 60 : 66.\nc : a = 66 : 40 = 33 : 20.",
    "exam": "GD Con - 17 Jan 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 99,
    "question": "The ratio of money with Jack and John is 7 : 13, and that with John and Jonas is 9 : 11. If Jack has Rs 6,300, then how much money does Jonas have?",
    "options": [
      "Rs 14,100",
      "Rs 14,500",
      "Rs 14,200",
      "Rs 14,300"
    ],
    "correct": 3,
    "answer": "Rs 14,300",
    "solution": "Jack : John = 7 : 13 = 63 : 117 (×9).\nJohn : Jonas = 9 : 11 = 117 : 143 (×13).\nJack : John : Jonas = 63 : 117 : 143.\n63x = 6300, so x = 100.\nJonas = 143 × 100 = Rs 14,300.",
    "exam": "GD Con - 17 Jan 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 100,
    "question": "Find the fourth proportional of s³, s²t, and st².",
    "options": [
      "t³",
      "st",
      "t²",
      "s²t²"
    ],
    "correct": 0,
    "answer": "t³",
    "solution": "Fourth proportional k satisfies s³ : s²t :: st² : k.\nk = (s²t × st²)/s³.\n= s³t³/s³ = t³.",
    "exam": "GD Con - 16 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 101,
    "question": "What is the third proportional of 5x² and 3xy?",
    "options": [
      "9y²/5",
      "9x²y²/5",
      "9xy/5x",
      "9x²/5"
    ],
    "correct": 0,
    "answer": "9y²/5",
    "solution": "Third proportional of a and b = b²/a.\nk = (3xy)²/(5x²) = 9x²y²/(5x²).\nk = 9y²/5.",
    "exam": "GD Con - 16 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 102,
    "question": "Find the mean proportional of (x + y)⁴ and (x - y)⁴.",
    "options": [
      "(x² - y²)³",
      "(x² + y²)²",
      "(x² - y²)²",
      "(x² - y²)"
    ],
    "correct": 2,
    "answer": "(x² - y²)²",
    "solution": "Mean proportional = √[(x + y)⁴ × (x − y)⁴].\n= (x + y)² × (x − y)².\n= [(x + y)(x − y)]² = (x² − y²)².",
    "exam": "GD Con - 13 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 103,
    "question": "Find the mean proportional between 18 and 32.",
    "options": [
      "22",
      "24",
      "20",
      "25"
    ],
    "correct": 1,
    "answer": "24",
    "solution": "Mean proportional of a and b = √(ab).\nMean proportional of 18 and 32 = √(18 × 32).\n= √576 = 24.",
    "exam": "GD Con - 13 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 104,
    "question": "If A : B = 5 : 8 and B : C = 4 : 7, then find the value of A : B : C.",
    "options": [
      "7 : 8 : 12",
      "4 : 9 : 15",
      "5 : 8 : 14",
      "5 : 8 : 10"
    ],
    "correct": 2,
    "answer": "5 : 8 : 14",
    "solution": "A : B = 5 : 8 and B : C = 4 : 7.\nMake B equal: multiply B : C by 2 to get 8 : 14.\nSo A : B : C = 5 : 8 : 14.",
    "exam": "GD Con - 12 Jan 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 105,
    "question": "If (2a + b)/(a + 4b) = 1, then what is the value of (a + b)/(a - b)?",
    "options": [
      "3",
      "2",
      "4",
      "1"
    ],
    "correct": 1,
    "answer": "2",
    "solution": "(2a + b)/(a + 4b) = 1 gives 2a + b = a + 4b.\nSo a = 3b, i.e. a/b = 3.\n(a + b)/(a - b) = (3 + 1)/(3 - 1).\n= 4/2 = 2.",
    "exam": "GD Con - 16 Jan 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 106,
    "question": "When the same number is subtracted from each of 7, 9, 11, and 15, the resulting numbers are in proportion. The number subtracted is:",
    "options": [
      "4",
      "5",
      "2",
      "3"
    ],
    "correct": 3,
    "answer": "3",
    "solution": "Subtract x from 7, 9, 11, 15 so they are in proportion.\n(7 - x)/(9 - x) = (11 - x)/(15 - x).\n(7 - x)(15 - x) = (11 - x)(9 - x).\n105 - 22x + x² = 99 - 20x + x².\n6 = 2x, so x = 3.\nCheck: 4 : 6 = 8 : 12.",
    "exam": "GD Con - 12 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 107,
    "question": "615 coins consist of 1 Rs, 50 paise and 25 paise coins. Their values are in the ratio of 3 : 5 : 7, respectively. Find the number of 50 paise coins.",
    "options": [
      "150",
      "180",
      "160",
      "170"
    ],
    "correct": 0,
    "answer": "150",
    "solution": "Let the values of Rs 1, 50 paise and 25 paise coins be 3K, 5K, 7K paise.\nCoins: 3K/100, 5K/50, 7K/25.\nTotal coins: (3K + 10K + 28K)/100 = 615.\n41K = 61500, so K = 1500.\n50 paise coins = 5 × 1500/50 = 150.",
    "exam": "GD Con - 23 Jan 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 108,
    "question": "If p : q = 1 : 2, what is the value of (2p + 3q)/(4p + 5q)?",
    "options": [
      "7/4",
      "5/3",
      "4/7",
      "3/5"
    ],
    "correct": 2,
    "answer": "4/7",
    "solution": "p : q = 1 : 2, so take p = 1, q = 2.\n(2p + 3q)/(4p + 5q) = (2 + 6)/(4 + 10).\n= 8/14 = 4/7.",
    "exam": "GD Con - 24 Jan 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 109,
    "question": "The fourth proportional to 16, 26, and 32 is:",
    "options": [
      "22",
      "51",
      "52",
      "23"
    ],
    "correct": 2,
    "answer": "52",
    "solution": "For a : b :: c : d, d = bc/a.\nFourth proportional to 16, 26, 32: d = 26 × 32/16.\n= 832/16 = 52.",
    "exam": "GD Con - 24 Jan 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 110,
    "question": "A sum of money is to be distributed among A, B and C in proportion of 5 : 7 : 11. If B gets Rs 1,500 more than A, what is B's share?",
    "options": [
      "Rs 5,250",
      "Rs 6,750",
      "Rs 3,750",
      "Rs 8,250"
    ],
    "correct": 0,
    "answer": "Rs 5,250",
    "solution": "Let the shares of A, B, C be 5x, 7x, 11x.\nB's share - A's share = 7x - 5x = 1500.\n2x = 1500, so x = 750.\nB's share = 7 × 750 = Rs 5,250.",
    "exam": "GD Con - 23 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 111,
    "question": "If the third proportion to 8 and 18 is the same as the fourth proportion to 2, 81, and x² + 2x + 2, then find the value of x.",
    "options": [
      "-1",
      "1",
      "2",
      "-2"
    ],
    "correct": 0,
    "answer": "-1",
    "solution": "Third proportional of 8 and 18 = 18²/8 = 81/2.\nFourth proportional of 2, 81 and (x² + 2x + 2) = 81(x² + 2x + 2)/2.\nEquate: 81/2 = 81(x² + 2x + 2)/2, so x² + 2x + 2 = 1.\nx² + 2x + 1 = 0, i.e. (x + 1)² = 0.\nx = -1.",
    "exam": "GD Con - 23 Jan 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 112,
    "question": "The incomes of Teena and Sheena are in the ratio of 2 : 3 and their expenditures are in the ratio of 3 : 5. If each saves Rs 1,000, then Teena's income is:",
    "options": [
      "Rs 4,000",
      "Rs 5,000",
      "Rs 6,000",
      "Rs 8,000"
    ],
    "correct": 0,
    "answer": "Rs 4,000",
    "solution": "Incomes of Teena and Sheena = 2x, 3x; expenditures = 3y, 5y.\nSavings: 2x - 3y = 1000 and 3x - 5y = 1000.\nMultiply by 3 and 2: 6x - 9y = 3000 and 6x - 10y = 2000.\nSubtract: y = 1000, then x = 2000.\nTeena's income = 2x = Rs 4,000.",
    "exam": "GD Con - 23 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 113,
    "question": "Find the third proportional of (b² - a²) and (b² - ab).",
    "options": [
      "b²(b - a)/(b + a)",
      "(b - a)",
      "b²(b + a)/(b - a)",
      "(b + a)"
    ],
    "correct": 0,
    "answer": "b²(b - a)/(b + a)",
    "solution": "Third proportional k of (b² - a²) and (b² - ab) satisfies (b² - a²) : (b² - ab) = (b² - ab) : k.\nk = (b² - ab)²/(b² - a²).\n= b²(b - a)²/[(b - a)(b + a)].\n= b²(b - a)/(b + a).",
    "exam": "GD Con - 17 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 114,
    "question": "When the same number is subtracted from 6, 8, 12, and 20, the resulting numbers are in proportion. Find the number subtracted.",
    "options": [
      "2",
      "3",
      "6",
      "4"
    ],
    "correct": 3,
    "answer": "4",
    "solution": "Subtract x from 6, 8, 12, 20 so they are in proportion.\n(6 - x)/(8 - x) = (12 - x)/(20 - x).\n(6 - x)(20 - x) = (8 - x)(12 - x).\n120 - 26x = 96 - 20x.\n24 = 6x, so x = 4.\nCheck: 2 : 4 = 8 : 16.",
    "exam": "GD Con - 17 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 115,
    "question": "Find the fourth proportional to 7, 4, and 7.",
    "options": [
      "9",
      "6",
      "4",
      "7"
    ],
    "correct": 2,
    "answer": "4",
    "solution": "For a : b :: c : d, d = bc/a.\nFourth proportional to 7, 4, 7: d = 4 × 7/7.\nd = 4.",
    "exam": "GD Con - 1 Feb 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 116,
    "question": "In a school, there are 200 students. If the ratio of the number of boys and the number of girls is 9 : 1, then find the mean proportion between the number of boys and that of girls in the school.",
    "options": [
      "60",
      "30",
      "40",
      "50"
    ],
    "correct": 0,
    "answer": "60",
    "solution": "Total students = 200, boys : girls = 9 : 1.\nBoys = 200 × 9/10 = 180, girls = 200 × 1/10 = 20.\nMean proportional = √(180 × 20) = √3600.\n= 60.",
    "exam": "GD Con - 24 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 117,
    "question": "Which number should be subtracted from 17, 30, 22, and 40 so that the obtained numbers may become proportional?",
    "options": [
      "2",
      "4",
      "5",
      "3"
    ],
    "correct": 1,
    "answer": "4",
    "solution": "Subtract x so that (17 - x), (30 - x), (22 - x), (40 - x) are in proportion.\n(17 - x)(40 - x) = (30 - x)(22 - x).\n680 - 57x = 660 - 52x.\n5x = 20, so x = 4.\nCheck: 13 : 26 = 18 : 36.",
    "exam": "GD Con - 24 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 118,
    "question": "If 18 percent of A is equal to 40 percent of B, then what is the ratio of A : B?",
    "options": [
      "10 : 9",
      "20 : 9",
      "9 : 11",
      "11 : 9"
    ],
    "correct": 1,
    "answer": "20 : 9",
    "solution": "18% of A = 40% of B, so 18A = 40B.\nA/B = 40/18 = 20/9.\nA : B = 20 : 9.",
    "exam": "GD Con - 24 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 119,
    "question": "In a school, the ratio of boys to girls is 7 : 11. If there are 3420 students in the school, then how many girls are there in the school? (There are only boys and girls in the school.)",
    "options": [
      "1330",
      "2090",
      "902",
      "760"
    ],
    "correct": 1,
    "answer": "2090",
    "solution": "Boys : girls = 7 : 11; let them be 7x and 11x.\n7x + 11x = 3420, so 18x = 3420.\nx = 190.\nGirls = 11 × 190 = 2090.",
    "exam": "GD Con - 6 Feb 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 120,
    "question": "The ratio of the salaries of A and B is 4 : 5 and the ratio of their expenditures is 5 : 6. If both save Rs 200 and Rs 300, respectively, then what is the salary of A?",
    "options": [
      "Rs 1,100",
      "Rs 1,000",
      "Rs 1,200",
      "Rs 1,300"
    ],
    "correct": 2,
    "answer": "Rs 1,200",
    "solution": "Let incomes of A and B be 4x, 5x and expenditures 5y, 6y.\nSavings: 4x - 5y = 200 and 5x - 6y = 300.\nMultiply by 5 and 4: 20x - 25y = 1000 and 20x - 24y = 1200.\nSubtract: y = 200, then x = 300.\nA's salary = 4x = Rs 1,200.",
    "exam": "GD Con - 6 Feb 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 121,
    "question": "Divide Rs. 500 among A, B, C and D so that A and B together get thrice as much as C and D together, B gets 4 times what C gets and C gets 1.5 times as much as D. The value of B's share is:",
    "options": [
      "Rs. 250",
      "Rs. 300",
      "Rs. 125",
      "Rs. 75"
    ],
    "correct": 1,
    "answer": "Rs. 300",
    "solution": "A + B = 3(C + D), so (A + B) : (C + D) = 3 : 1.\nOut of Rs 500: A + B = 375, C + D = 125.\nC = 1.5D gives C : D = 3 : 2, so C = 3/5 × 125 = 75, D = 50.\nB = 4C = 4 × 75 = Rs 300.",
    "exam": "GD Con - 1 Feb 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 122,
    "question": "The ratio of the third proportional of P and Q and the fourth proportional of P, Q, and R is 5 : 6, then Q : R is:",
    "options": [
      "6 : 5",
      "2 : 3",
      "5 : 6",
      "3 : 2"
    ],
    "correct": 2,
    "answer": "5 : 6",
    "solution": "Third proportional of P and Q = Q²/P.\nFourth proportional of P, Q, R = QR/P.\nRatio: (Q²/P) : (QR/P) = Q : R = 5 : 6 (given as 5/6).\nSo the required ratio Q : R = 5 : 6.",
    "exam": "GD Con - 6 Feb 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 123,
    "question": "Two numbers P and Q are such that the sum of 10% of P and 5% of Q is one-fourth of the sum of 15% of P and 25% of Q. Find the ratio of P to Q.",
    "options": [
      "5 : 2",
      "1 : 5",
      "5 : 1",
      "2 : 5"
    ],
    "correct": 1,
    "answer": "1 : 5",
    "solution": "10% of P + 5% of Q = (1/4)(15% of P + 25% of Q).\nMultiply by 4: 40%P + 20%Q = 15%P + 25%Q.\n25%P = 5%Q, so Q = 5P.\nP : Q = 1 : 5.",
    "exam": "GD Con - 6 Feb 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 124,
    "question": "Find the third proportional of 5 and 11.",
    "options": [
      "22.0",
      "22.4",
      "24.2",
      "24.0"
    ],
    "correct": 2,
    "answer": "24.2",
    "solution": "Third proportional of a and b = b²/a.\nThird proportional of 5 and 11 = 11²/5.\n= 121/5 = 24.2.",
    "exam": "GD Con - 6 Feb 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 125,
    "question": "What is the smallest positive number that should be subtracted from each of 12 and 21 so that 36 is the third proportion to them?",
    "options": [
      "5",
      "3",
      "4",
      "2"
    ],
    "correct": 1,
    "answer": "3",
    "solution": "Subtract x from 12 and 21 so that (12 - x), (21 - x), 36 are in continued proportion.\n(12 - x)/(21 - x) = (21 - x)/36.\n36(12 - x) = (21 - x)², so 432 - 36x = 441 - 42x + x².\nx² - 6x + 9 = 0, i.e. (x - 3)² = 0.\nx = 3. Check: 9 : 18 = 18 : 36.",
    "exam": "GD Con - 7 Feb 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 126,
    "question": "Rs 936 is divided among P, Q, and R in ratio 2 : 3 : 4 instead of 1/2 : 1/3 : 1/4 by mistakes. The gain of R in the distribution is ______.",
    "options": [
      "Rs 200",
      "Rs 24",
      "Rs 124",
      "Rs 216"
    ],
    "correct": 0,
    "answer": "Rs 200",
    "solution": "Correct ratio 1/2 : 1/3 : 1/4 = 6 : 4 : 3 (sum 13).\nR's correct share = 3/13 × 936 = Rs 216.\nWrong ratio 2 : 3 : 4 (sum 9): R gets 4/9 × 936 = Rs 416.\nR's gain = 416 - 216 = Rs 200.",
    "exam": "GD Con - 7 Feb 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 127,
    "question": "Find the mean propotional of squares of x/y and y/z.",
    "options": [
      "(x/z)^(3/2)",
      "(x/z)^(1/2)",
      "x/z",
      "(x/z)²"
    ],
    "correct": 2,
    "answer": "x/z",
    "solution": "Mean proportional of a and b = √(ab).\nSquares are x²/y² and y²/z².\n√(x²/y² × y²/z²) = √(x²/z²).\n= x/z.",
    "exam": "GD Con - 1 Feb 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 128,
    "question": "The mean proportional between 4 + 2√3 and 6 - 3√3 is:",
    "options": [
      "√12",
      "√6",
      "√18",
      "√8"
    ],
    "correct": 1,
    "answer": "√6",
    "solution": "Mean proportional x satisfies x² = ab.\nx² = (4 + 2√3)(6 - 3√3).\n= 24 - 12√3 + 12√3 - 18 = 6.\nx = √6.",
    "exam": "GD Con - 1 Feb 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 131,
    "question": "If a : b = 5 : 1, then what is the value of 3a + 4b : 3a - 4b?",
    "options": [
      "19 : 11",
      "13 : 21",
      "14 : 11",
      "11 : 12"
    ],
    "correct": 0,
    "answer": "19 : 11",
    "solution": "a : b = 5 : 1, so let a = 5x, b = x.\n3a + 4b = 15x + 4x = 19x.\n3a - 4b = 15x - 4x = 11x.\nRatio = 19 : 11.",
    "exam": "GD Con - 25 Jan 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 132,
    "question": "Rama spends 5/8 of her weekly salary on rent and 1/3 of the remaining salary on food, leaving Rs 40 available for other expenses. The weekly salary of Rama is:",
    "options": [
      "Rs 160",
      "Rs 40",
      "Rs 150",
      "Rs 170"
    ],
    "correct": 0,
    "answer": "Rs 160",
    "solution": "Let weekly salary = 24 units.\nRent = 5/8 × 24 = 15 units; remaining 9 units.\nFood = 1/3 × 9 = 3 units; left for other expenses = 6 units.\n6 units = Rs 40, so 1 unit = 40/6.\nSalary = 24 × 40/6 = Rs 160.",
    "exam": "GD Con - 25 Jan 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 133,
    "question": "Rs. 1,900 is divided among 4 boys, 5 girls, and 6 women, such that the shares of a boy, a girl, and a woman are in the ratio 9 : 8 : 4. What is the share of a girl?",
    "options": [
      "Rs 608",
      "Rs 152",
      "Rs 760",
      "Rs 304"
    ],
    "correct": 1,
    "answer": "Rs 152",
    "solution": "Number ratio boys : girls : women = 4 : 5 : 6; individual share ratio = 9 : 8 : 4.\nTotal share ratio = 4 × 9 : 5 × 8 : 6 × 4 = 36 : 40 : 24 = 9 : 10 : 6.\nAll girls together get 1900 × 10/25 = Rs 760.\nThere are 5 girls, so one girl gets 760/5 = Rs 152.",
    "exam": "GD Con - 24 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 134,
    "question": "If l : m = 2 : 7, m : n = 3 : 4 and n : k = 14 : 5, then l : m : n : k is:",
    "options": [
      "6 : 21 : 28 : 10",
      "6 : 21 : 7 : 10",
      "6 : 7 : 14 : 10",
      "6 : 21 : 14 : 10"
    ],
    "correct": 0,
    "answer": "6 : 21 : 28 : 10",
    "solution": "l : m = 2 : 7, m : n = 3 : 4, n : k = 14 : 5.\nMake m = 21: l : m = 6 : 21 and m : n = 21 : 28.\nMake n = 28: n : k = 14 : 5 = 28 : 10.\nSo l : m : n : k = 6 : 21 : 28 : 10.",
    "exam": "GD Con - 24 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 135,
    "question": "Two numbers P and Q are such that the sum of 8% of P and 4% of Q is two-thirds of the sum of 5% of P and 7% of Q. Find the ratio P : Q.",
    "options": [
      "7 : 1",
      "4 : 9",
      "2 : 5",
      "1 : 7"
    ],
    "correct": 3,
    "answer": "1 : 7",
    "solution": "8%P + 4%Q = 2/3 × (5%P + 7%Q).\nMultiply by 3: 24%P + 12%Q = 10%P + 14%Q.\n14%P = 2%Q, so Q = 7P.\nP : Q = 1 : 7.",
    "exam": "GD Con - 1 Feb 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 136,
    "question": "Students' strength in a co-educational school is 3,000. If the ratio of the number of boys to the number of girls in the school is 4 : 1, then what is the mean proportion of the number of boys and girls in the school, given that only boys and girls are students in the school?",
    "options": [
      "1400",
      "1200",
      "1100",
      "1300"
    ],
    "correct": 1,
    "answer": "1200",
    "solution": "Total students = 3000.\nBoys = 4/5 × 3000 = 2400; girls = 1/5 × 3000 = 600.\nMean proportional = √(2400 × 600) = √1440000.\n= 1200.",
    "exam": "GD Con - 25 Jan 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 137,
    "question": "What should be added to the each numbers 9, 22, 14, and 32 so that the obtained numbers are proportional?",
    "options": [
      "6",
      "4",
      "3",
      "5"
    ],
    "correct": 1,
    "answer": "4",
    "solution": "Add x to each: (9 + x) : (22 + x) :: (14 + x) : (32 + x).\n(9 + x)(32 + x) = (14 + x)(22 + x).\n288 + 41x = 308 + 36x.\n5x = 20, so x = 4.\nCheck: 13 : 26 = 18 : 36.",
    "exam": "GD Con - 25 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 138,
    "question": "If x and y are inversely proportional to each other and x = 27 when y = 7, then what is the value of x when y = 21?",
    "options": [
      "9",
      "27",
      "21",
      "7"
    ],
    "correct": 0,
    "answer": "9",
    "solution": "Inverse proportion: x × y is constant.\n27 × 7 = x × 21.\nx = 189/21 = 9.",
    "exam": "GD Con - 25 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 139,
    "question": "A certain number is added to each of the numbers 11, 15, 19, and 25. After addition, these numbers are in proportional. What is the number added?",
    "options": [
      "5",
      "3",
      "4",
      "6"
    ],
    "correct": 0,
    "answer": "5",
    "solution": "Add x to each: (11 + x) : (15 + x) :: (19 + x) : (25 + x).\n(11 + x)(25 + x) = (19 + x)(15 + x).\n275 + 36x = 285 + 34x.\n2x = 10, so x = 5.\nCheck: 16 : 20 = 24 : 30.",
    "exam": "GD Con - 25 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 140,
    "question": "If 27 : 81 :: x : 63, then find the value of x.",
    "options": [
      "36",
      "27",
      "21",
      "42"
    ],
    "correct": 2,
    "answer": "21",
    "solution": "27 : 81 :: x : 63 means 27/81 = x/63.\n1/3 = x/63.\nx = 21.",
    "exam": "GD Con - 27 Jan 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 141,
    "question": "If A = (2/3)B and B = (3/5)C then, what is A : B : C?",
    "options": [
      "5 : 3 : 7",
      "2 : 3 : 5",
      "3 : 5 : 7",
      "3 : 2 : 5"
    ],
    "correct": 1,
    "answer": "2 : 3 : 5",
    "solution": "A = (2/3)B and B = (3/5)C, so C = (5/3)B.\nA : B : C = (2/3)B : B : (5/3)B.\nMultiply by 3: 2 : 3 : 5.",
    "exam": "GD Con - 27 Jan 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 142,
    "question": "If 0.25 : x :: 3 : 8, then x = ?",
    "options": [
      "0.69",
      "0.55",
      "0.56",
      "0.66"
    ],
    "correct": 3,
    "answer": "0.66",
    "solution": "0.25 : x :: 3 : 8 means 0.25/x = 3/8.\n3x = 8 × 0.25 = 2.\nx = 2/3 ≈ 0.66.",
    "exam": "GD Con - 27 Jan 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 143,
    "question": "The third proportional to a³ + b³ and a² + ab + b², when a = 2 and b = 3 is: (correct to 2 decimal places)",
    "options": [
      "10.31",
      "5.83",
      "10",
      "8.56"
    ],
    "correct": 0,
    "answer": "10.31",
    "solution": "Third proportional of a and b = b²/a.\na³ + b³ = 8 + 27 = 35 (with a = 2, b = 3).\na² + ab + b² = 4 + 6 + 9 = 19.\nThird proportional of 35 and 19 = 19²/35 = 361/35 ≈ 10.31.",
    "exam": "GD Con - 27 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 144,
    "question": "Find the third proportional to 16 and 320.",
    "options": [
      "3200",
      "6400",
      "2100",
      "8000"
    ],
    "correct": 1,
    "answer": "6400",
    "solution": "Third proportional x of 16 and 320: 16 : 320 :: 320 : x.\nx = 320 × 320/16.\n= 102400/16 = 6400.",
    "exam": "GD Con - 27 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 145,
    "question": "Determine the fourth proportional to 11.6 m, 9.2 m, 32.8 m. (Consider up to two decimals)",
    "options": [
      "20.01 m",
      "26.01 m",
      "28.01 m",
      "22.01 m"
    ],
    "correct": 1,
    "answer": "26.01 m",
    "solution": "Fourth proportional d = bc/a.\na = 11.6, b = 9.2, c = 32.8.\nd = 9.2 × 32.8/11.6 = 301.76/11.6.\nd ≈ 26.01 m.",
    "exam": "GD Con - 27 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 146,
    "question": "What is the fourth proportional to 0.12, 0.16 and 0.21?",
    "options": [
      "0.18",
      "0.26",
      "0.28",
      "0.25"
    ],
    "correct": 2,
    "answer": "0.28",
    "solution": "Fourth proportional k of 0.12, 0.16, 0.21: 0.12/0.16 = 0.21/k.\nk = 0.16 × 0.21/0.12.\n= 0.0336/0.12 = 0.28.",
    "exam": "GD Con - 30 Jan 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 147,
    "question": "A certain number is subtracted from each of the numbers 20, 24 and 29. After subtraction, those numbers are proportional. What is the number subtracted?",
    "options": [
      "5",
      "6",
      "4",
      "3"
    ],
    "correct": 2,
    "answer": "4",
    "solution": "Three numbers are proportional when they are in continued proportion: a : b :: b : c.\nSubtract x: (20 - x) : (24 - x) :: (24 - x) : (29 - x).\n(20 - x)(29 - x) = (24 - x)².\n580 - 49x + x² = 576 - 48x + x².\nx = 4. Check: 16 : 20 = 20 : 25.",
    "exam": "GD Con - 30 Jan 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 148,
    "question": "If the ratio of X to Y is 3 : 4, then determine the relationship between X and Y.",
    "options": [
      "Both X is 75 percent of Y and Y is 133.33 percent of X",
      "X is 80 percent of Y",
      "X is 35 percent of Y",
      "Y is 120 percent of X"
    ],
    "correct": 0,
    "answer": "Both X is 75 percent of Y and Y is 133.33 percent of X",
    "solution": "X : Y = 3 : 4, so X = (3/4)Y.\nX = 75% of Y.\nY = (4/3)X.\nY = 133.33% of X, so both statements hold.",
    "exam": "GD Con - 27 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 149,
    "question": "Find the fourth proportional of 3 hours 20 minutes, 1 hour 50 minutes, and 6 hours 20 minutes.",
    "options": [
      "4 hours 29 minutes",
      "3 hours 29 minutes",
      "3 hours 19 minutes",
      "4 hours 19 minutes"
    ],
    "correct": 1,
    "answer": "3 hours 29 minutes",
    "solution": "Convert to minutes: a = 200, b = 110, c = 380.\nFourth proportional d = bc/a = 110 × 380/200.\n= 41800/200 = 209 minutes.\n= 3 hours 29 minutes.",
    "exam": "GD Con - 27 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 150,
    "question": "In one hill station train, there are three categories of seats. The seats are numbered from 1 to 50 in the first class, 51 to 150 in the second class, and 151 to 300 in the third class. Every December, the seat occupancy was 30% in the first class, 50% in the second class, and 100% in the third class. If the per seat charges are Rs 2,000, Rs 1,000, and Rs 500 in first class, second class, and third class respectively, then the income ratio per category in December month is:",
    "options": [
      "3 : 10 : 30",
      "4 : 2 : 1",
      "1 : 2 : 3",
      "6 : 10 : 15"
    ],
    "correct": 3,
    "answer": "6 : 10 : 15",
    "solution": "Occupied seats: first = 30% of 50 = 15, second = 50% of 100 = 50, third = 100% of 150 = 150.\nIncome: 15 × 2000 = 30000, 50 × 1000 = 50000, 150 × 500 = 75000.\nRatio 30000 : 50000 : 75000 = 30 : 50 : 75.\n= 6 : 10 : 15.",
    "exam": "GD Con - 30 Jan 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 151,
    "question": "Find the fourth proportional to 7x - 1, 9x + 5 and 8x + 1, if x = 3.",
    "options": [
      "50",
      "60",
      "30",
      "40"
    ],
    "correct": 3,
    "answer": "40",
    "solution": "Put x = 3: 7x - 1 = 20, 9x + 5 = 32, 8x + 1 = 25.\nFourth proportional y of 20, 32, 25: 20/32 = 25/y.\ny = 32 × 25/20 = 800/20.\ny = 40.",
    "exam": "GD Con - 30 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 152,
    "question": "The ratio of alcohol to water in three types of drugs of equal quantity is 2 : 5, 5 : 9 and 8 : 13 respectively. An equal quantity of all three drugs is mixed. Find the ratio of alcohol to water after mixing.",
    "options": [
      "12 : 19",
      "43 : 83",
      "57 : 61",
      "34 : 38"
    ],
    "correct": 1,
    "answer": "43 : 83",
    "solution": "Drug 1: alcohol 2/7, water 5/7 of its quantity.\nDrug 2: alcohol 5/14, water 9/14. Drug 3: alcohol 8/21, water 13/21.\nMixing equal quantities: alcohol = 2/7 + 5/14 + 8/21 = (12 + 15 + 16)/42 = 43/42.\nWater = 5/7 + 9/14 + 13/21 = (30 + 27 + 26)/42 = 83/42.\nAlcohol : water = 43 : 83.",
    "exam": "GD Con - 31 Jan 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 153,
    "question": "If a/6 = b/10 = c/4, then (a + b + c)/a is equal to:",
    "options": [
      "4",
      "2",
      "20/3",
      "10/3"
    ],
    "correct": 3,
    "answer": "10/3",
    "solution": "Let a/6 = b/10 = c/4 = k.\nThen a = 6k, b = 10k, c = 4k.\n(a + b + c)/a = (6k + 10k + 4k)/6k = 20k/6k.\n= 10/3.",
    "exam": "GD Con - 31 Jan 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 154,
    "question": "If a + b : b + c : c + a = 2 : 3 : 5 and a + b + c = 20, then the value of c is:",
    "options": [
      "5",
      "2",
      "10",
      "12"
    ],
    "correct": 3,
    "answer": "12",
    "solution": "Write a + b = 2k, b + c = 3k, c + a = 5k.\nAdding: 2(a + b + c) = 10k, so a + b + c = 5k.\nGiven a + b + c = 20, so 5k = 20 and k = 4.\nc = (a + b + c) - (a + b) = 5k - 2k = 3k.\nc = 3 × 4 = 12.",
    "exam": "GD Con - 31 Jan 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 155,
    "question": "Which relation is correct for 6 : 11 and 8 : 9?",
    "options": [
      "6 : 11 > 8 : 9",
      "8 : 9 > 6 : 11",
      "6 : 11 = 8 : 9",
      "6 : 11 ≥ 8 : 9"
    ],
    "correct": 1,
    "answer": "8 : 9 > 6 : 11",
    "solution": "Convert each ratio to a decimal.\n6 : 11 = 6/11 ≈ 0.54.\n8 : 9 = 8/9 ≈ 0.88.\nSince 0.88 > 0.54, 8 : 9 > 6 : 11.",
    "exam": "GD Con - 31 Jan 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 156,
    "question": "If 3, x, 12 and 2x + 7 are in proportion, then 6x is:",
    "options": [
      "21/2",
      "42",
      "21",
      "7/2"
    ],
    "correct": 2,
    "answer": "21",
    "solution": "3, x, 12 and 2x + 7 are in proportion, so 3/x = 12/(2x + 7).\nCross-multiply: 3(2x + 7) = 12x.\n6x + 21 = 12x.\nSo 6x = 21 (i.e. x = 3.5).\nThe required value 6x = 21.",
    "exam": "GD Con - 2 Feb 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 157,
    "question": "The fourth proportional of 6, 9, 18 is:",
    "options": [
      "15",
      "9",
      "24",
      "27"
    ],
    "correct": 3,
    "answer": "27",
    "solution": "Fourth proportional of a, b, c is bc/a.\nHere a = 6, b = 9, c = 18.\nFourth proportional = (9 × 18)/6 = 162/6.\n= 27.",
    "exam": "GD Con - 2 Feb 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 158,
    "question": "If the third proportional to 8 and 24 is 'A' and the mean proportional of 4 and 16 is 'B', then the value of A/B is:",
    "options": [
      "10",
      "12",
      "8",
      "9"
    ],
    "correct": 3,
    "answer": "9",
    "solution": "Third proportional of a and b = b²/a; mean proportional = √(ab).\nA = third proportional of 8 and 24 = 24²/8 = 576/8 = 72.\nB = mean proportional of 4 and 16 = √64 = 8.\nA/B = 72/8 = 9.",
    "exam": "GD Con - 2 Feb 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 159,
    "question": "The third proportional to 0.1 and 0.12 is :",
    "options": [
      "0.24",
      "0.124",
      "0.122",
      "0.144"
    ],
    "correct": 3,
    "answer": "0.144",
    "solution": "Let the third proportional be x, so 0.1 : 0.12 = 0.12 : x.\nx = 0.12²/0.1.\n= 0.0144/0.1.\n= 0.144.",
    "exam": "GD Con - 2 Feb 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 160,
    "question": "Of the two numbers, 28% of the first is equal to 64% of the second. What is the ratio of the first and second numbers?",
    "options": [
      "16 : 7",
      "7 : 16",
      "5 : 8",
      "8 : 5"
    ],
    "correct": 0,
    "answer": "16 : 7",
    "solution": "Let the numbers be x and y.\n28% of x = 64% of y, so 28x = 64y.\nx/y = 64/28.\n= 16/7, so the ratio is 16 : 7.",
    "exam": "GD Con - 31 Jan 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 161,
    "question": "The mean proportional between 0.09 and 0.64 is:",
    "options": [
      "0.24",
      "0.72",
      "5.76",
      "2.4"
    ],
    "correct": 0,
    "answer": "0.24",
    "solution": "Mean proportional of a and b = √(ab).\n√(0.09 × 0.64) = √0.09 × √0.64.\n= 0.3 × 0.8.\n= 0.24.",
    "exam": "GD Con - 31 Jan 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 162,
    "question": "The fourth ratio of 12, 24, and 27 is the same as the third ratio of A and 36. What is the value of A?",
    "options": [
      "22",
      "24",
      "26",
      "20"
    ],
    "correct": 1,
    "answer": "24",
    "solution": "Fourth proportional of 12, 24, 27 = (24 × 27)/12 = 54.\nThird proportional of A and 36 = 36²/A = 1296/A.\nSet them equal: 1296/A = 54.\nA = 1296/54 = 24.",
    "exam": "CGL - 05 Dec 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 163,
    "question": "What is the ratio of the mean proportional between 1.6 and 3.6 and the third proportional of 5 and 8?",
    "options": [
      "2 : 15",
      "5 : 16",
      "3 : 16",
      "4 : 15"
    ],
    "correct": 2,
    "answer": "3 : 16",
    "solution": "Mean proportional of 1.6 and 3.6 = √(1.6 × 3.6) = √5.76 = 2.4.\nThird proportional of 5 and 8 = 8²/5 = 64/5 = 12.8.\nRatio = 2.4 : 12.8.\nMultiply by 5: 12 : 64 = 3 : 16.",
    "exam": "CGL - 01 Dec 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 164,
    "question": "The mean proportion of 169 and 144 is:",
    "options": [
      "156",
      "147",
      "126",
      "165"
    ],
    "correct": 0,
    "answer": "156",
    "solution": "Let the mean proportional be Q, so 169 : Q = Q : 144.\nQ² = 169 × 144.\nQ = 13 × 12.\nQ = 156.",
    "exam": "CGL - 01 Dec 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 165,
    "question": "A, B, C, and D share a property worth Rs 93,100. If A : B = 1 : 2, B : C = 3 : 4, and C : D = 5 : 6, then find the share of C.",
    "options": [
      "Rs. 34,000",
      "Rs. 28,000",
      "Rs. 25,000",
      "Rs. 31,000"
    ],
    "correct": 1,
    "answer": "Rs. 28,000",
    "solution": "A : B = 1 : 2 = 3 : 6; B : C = 3 : 4 = 6 : 8.\nC : D = 5 : 6 = 8 : 9.6.\nA : B : C : D = 3 : 6 : 8 : 9.6 = 30 : 60 : 80 : 96 (total 266).\nC's share = 80/266 × 93,100.\n= 28,000.",
    "exam": "CGL - 02 Dec 2022 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 166,
    "question": "By mistake, instead of dividing Rs 702 among Ram, Ramesh, and Naresh in the ratio 1/3 : 1/4 : 1/6, it was divided in the ratio of 3 : 4 : 6. Who gained the most and by how much?",
    "options": [
      "Ram, Rs 158",
      "Ramesh, Rs 158",
      "Naresh, Rs 168",
      "Ram, Rs 168"
    ],
    "correct": 2,
    "answer": "Naresh, Rs 168",
    "solution": "Intended ratio 1/3 : 1/4 : 1/6 = 4 : 3 : 2 (total 9 parts).\nIntended shares of Rs 702: Ram 312, Ramesh 234, Naresh 156.\nMistaken ratio 3 : 4 : 6 (total 13 parts): Ram 162, Ramesh 216, Naresh 324.\nRam and Ramesh lose; Naresh gains.\nNaresh's gain = 324 - 156 = Rs 168.",
    "exam": "CGL - 02 Dec 2022 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 167,
    "question": "Three numbers are in the ratio of 2 : 3 : 5 and their LCM is 90. Find their HCF.",
    "options": [
      "9",
      "1",
      "6",
      "3"
    ],
    "correct": 3,
    "answer": "3",
    "solution": "Let the numbers be 2x, 3x and 5x.\nTheir LCM = 30x = 90, so x = 3.\nNumbers are 6, 9 and 15.\nHCF of 6, 9, 15 = 3.",
    "exam": "CGL - 02 Dec 2022 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 168,
    "question": "What is the ratio of the fourth proportional of 2, 5, 6 to the fourth proportional of 6, 8, 9?",
    "options": [
      "3 : 2",
      "5 : 3",
      "3 : 4",
      "5 : 4"
    ],
    "correct": 3,
    "answer": "5 : 4",
    "solution": "Fourth proportional of a, b, c = bc/a.\nFor 2, 5, 6: m = (5 × 6)/2 = 15.\nFor 6, 8, 9: n = (8 × 9)/6 = 12.\nm : n = 15 : 12 = 5 : 4.",
    "exam": "CGL - 02 Dec 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 169,
    "question": "Find the mean proportion between (6 + √8) and (3 - √2).",
    "options": [
      "2√12",
      "√14",
      "(6 - √8)",
      "√15 - 7"
    ],
    "correct": 1,
    "answer": "√14",
    "solution": "Mean proportional x satisfies x² = product of the two numbers.\nx² = (6 + 2√2)(3 - √2).\n= 18 - 6√2 + 6√2 - 4.\n= 14, so x = √14.",
    "exam": "CGL - 03 Dec 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 170,
    "question": "The tax on the salary of C is 1/4 of the salary and savings are 1/3 of the salary. The ratio of the expenditures to the savings is ______.",
    "options": [
      "4 : 5",
      "4 : 3",
      "5 : 4",
      "3 : 4"
    ],
    "correct": 2,
    "answer": "5 : 4",
    "solution": "Let C's salary be 12x.\nTax = 1/4 of 12x = 3x; savings = 1/3 of 12x = 4x.\nExpenditure = 12x - 3x - 4x = 5x.\nExpenditure : savings = 5x : 4x = 5 : 4.",
    "exam": "CGL - 03 Dec 2022 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 171,
    "question": "A varies directly as the positive square root of B, and inversely as the cube of C. If A = 15, when B = 27 and C = 2, then find B when A = 9 and C = 2.",
    "options": [
      "281/42",
      "243/25",
      "264/37",
      "275/51"
    ],
    "correct": 1,
    "answer": "243/25",
    "solution": "A = k√B/C³.\nWith A = 15, B = 27, C = 2: 15 = k × 3√3/8, so k = 40/√3.\nWhen A = 9 and C = 2: 9 = (40/√3)√B/8 = 5√B/√3.\n√B = 9√3/5.\nB = 81 × 3/25 = 243/25.",
    "exam": "CGL - 05 Dec 2022 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 172,
    "question": "Two numbers are in the ratio of 5 : 7. If 6 is added to each, the ratio becomes 3 : 4. Find the numbers.",
    "options": [
      "30, 42",
      "55, 88",
      "10, 16",
      "25, 40"
    ],
    "correct": 0,
    "answer": "30, 42",
    "solution": "Let the numbers be 5x and 7x.\nAfter adding 6: (5x + 6)/(7x + 6) = 3/4.\n4(5x + 6) = 3(7x + 6), so 20x + 24 = 21x + 18.\nx = 6.\nNumbers are 30 and 42.",
    "exam": "CGL - 05 Dec 2022 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 173,
    "question": "Rohan scored twice as many marks in English as he did in Science. His total marks in English, Science, and Mathematics are 126. If the ratio of his marks in English and Mathematics is 2 : 3, find his marks in English.",
    "options": [
      "63",
      "20",
      "21",
      "42"
    ],
    "correct": 3,
    "answer": "42",
    "solution": "English : Science : Maths = 2 : 1 : 3.\nLet the marks be 2x, x and 3x.\n2x + x + 3x = 126, so 6x = 126.\nx = 21.\nEnglish = 2 × 21 = 42.",
    "exam": "CGL - 06 Dec 2022 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 174,
    "question": "Find the mean proportion of (a³ + b³)/(a - b) and (a² - b²)/(a² - ab + b²).",
    "options": [
      "1",
      "a + b",
      "(a + b)/(a - b)",
      "√(a + b)"
    ],
    "correct": 1,
    "answer": "a + b",
    "solution": "Mean proportional x of two quantities satisfies x² = their product.\n(a³ + b³)/(a - b) = (a + b)(a² - ab + b²)/(a - b).\nMultiply by (a - b)(a + b)/(a² - ab + b²): the factors (a - b) and (a² - ab + b²) cancel.\nx² = (a + b)(a + b) = (a + b)².\nx = a + b.",
    "exam": "CGL - 06 Dec 2022 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 175,
    "question": "The mean proportional of a and b is c. What is the mean proportional of a²c and b²c?",
    "options": [
      "c",
      "3c",
      "c³",
      "c²"
    ],
    "correct": 2,
    "answer": "c³",
    "solution": "c is the mean proportional of a and b, so c² = ab.\nMean proportional of a²c and b²c = √(a²c × b²c) = √(a²b²c²).\n= abc.\n= c² × c = c³.",
    "exam": "CGL - 06 Dec 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 176,
    "question": "Which smallest positive number should be subtracted from each of 9 and 13 so that 18 is the third proportion to them?",
    "options": [
      "2",
      "4",
      "3",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "Let x be the number subtracted from 9 and 13 so that (9 - x), (13 - x), 18 are in continued proportion.\n(9 - x)/(13 - x) = (13 - x)/18.\n18(9 - x) = (13 - x)², i.e. 162 - 18x = 169 - 26x + x².\nx² - 8x + 7 = 0, so x = 1 or 7.\nThe smallest is 1.",
    "exam": "CGL - 03 Dec 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 177,
    "question": "If x is the mean proportional between 12.8 and 64.8, then the value of x is:",
    "options": [
      "32",
      "34",
      "28.8",
      "26.4"
    ],
    "correct": 2,
    "answer": "28.8",
    "solution": "Mean proportional = √(12.8 × 64.8).\n12.8 × 64.8 = 829.44.\n√829.44 = 28.8.",
    "exam": "CGL - 06 Dec 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 178,
    "question": "If a : b = c : d, then which of the following ratio is equal to a : c?",
    "options": [
      "a : d",
      "b : c",
      "a + d : b + c",
      "a + b : c + d"
    ],
    "correct": 3,
    "answer": "a + b : c + d",
    "solution": "a : b = c : d, i.e. a/b = c/d, which also gives a/c = b/d.\nAdd 1 to both sides: (a + b)/b = (c + d)/d.\nRearrange: (a + b)/(c + d) = b/d.\nSince b/d = a/c, a : c = (a + b) : (c + d).",
    "exam": "CGL - 03 Dec 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 179,
    "question": "If a : b = 2 : 3 and b : c = 6 : 8, then find a : b : c.",
    "options": [
      "2 : 3 : 5",
      "2 : 3 : 4",
      "1 : 2 : 3",
      "2 : 3 : 6"
    ],
    "correct": 1,
    "answer": "2 : 3 : 4",
    "solution": "a : b = 2 : 3 = 4 : 6.\nb : c = 6 : 8.\na : b : c = 4 : 6 : 8.\n= 2 : 3 : 4.",
    "exam": "CHSL - 31 May 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 180,
    "question": "In Class 8 of a school, the ratio of students playing cricket to those playing football is 27 : 13, while the ratio of those playing football to those playing hockey is 26 : 14. If the total number of students in Class 8 is 470, and each student plays exactly one game, find the percentage of students of the class playing cricket. [Give your answer correct to two decimal places]",
    "options": [
      "55.47%",
      "54.75%",
      "57.45%",
      "56.35%"
    ],
    "correct": 2,
    "answer": "57.45%",
    "solution": "Cricket : football = 27 : 13.\nFootball : hockey = 26 : 14 = 13 : 7.\nCricket : football : hockey = 27 : 13 : 7 (total 47 parts).\n47x = 470, so x = 10 and cricket players = 270.\nPercentage = 270/470 × 100 ≈ 57.45%.",
    "exam": "CHSL - 25 May 2022 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 181,
    "question": "What is the fourth proportional to 16, 24, 8?",
    "options": [
      "12",
      "8",
      "24",
      "16"
    ],
    "correct": 0,
    "answer": "12",
    "solution": "Let the fourth proportional be x: 16 : 24 = 8 : x.\nx = (24 × 8)/16.\n= 12.",
    "exam": "CHSL - 27 May 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 182,
    "question": "The third proportional to 81 and 27 is:",
    "options": [
      "8",
      "6",
      "7",
      "9"
    ],
    "correct": 3,
    "answer": "9",
    "solution": "Third proportional of a and b = b²/a.\nFor 81 and 27: 27²/81.\n= 729/81.\n= 9.",
    "exam": "CHSL - 26 May 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 183,
    "question": "The fourth proportional to the numbers 5, 6, and 8 is:",
    "options": [
      "9.8",
      "9.6",
      "9",
      "9.5"
    ],
    "correct": 1,
    "answer": "9.6",
    "solution": "Let the fourth proportional be x: 5 : 6 = 8 : x.\nProduct of extremes = product of means: 5x = 6 × 8 = 48.\nx = 48/5 = 9.6.",
    "exam": "CHSL - 24 May 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 184,
    "question": "Find the mean proportion of 3 and 27.",
    "options": [
      "5",
      "10",
      "6",
      "9"
    ],
    "correct": 3,
    "answer": "9",
    "solution": "Mean proportional of a and b = √(ab).\nFor 3 and 27: √(3 × 27) = √81.\n= 9.",
    "exam": "CHSL - 24 May 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 185,
    "question": "The ratio of income of A to that of B is 4 : 3. The expenditure of A is 5/12 of his income and the expenditure of B is 7/15 of his income. The difference between their expenditures is Rs 4500. Find the income of B.",
    "options": [
      "Rs 49,625",
      "Rs 48,625",
      "Rs 51,625",
      "Rs 50,625"
    ],
    "correct": 3,
    "answer": "Rs 50,625",
    "solution": "Let incomes of A and B be 4x and 3x.\nA's expenditure = 5/12 × 4x = 5x/3; B's = 7/15 × 3x = 7x/5.\nDifference: 5x/3 - 7x/5 = 4x/15 = 4500.\nx = 16,875.\nB's income = 3x = Rs 50,625.",
    "exam": "CHSL - 25 May 2022 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 186,
    "question": "If P : Q = 10 : 11 and Q : R = 11 : 12, then P + Q : Q + R : R + P is:",
    "options": [
      "21 : 23 : 22",
      "22 : 21 : 23",
      "11 : 12 : 10",
      "23 : 22 : 21"
    ],
    "correct": 0,
    "answer": "21 : 23 : 22",
    "solution": "P : Q = 10 : 11 and Q : R = 11 : 12, so P : Q : R = 10 : 11 : 12.\nLet P = 10x, Q = 11x, R = 12x.\nP + Q = 21x, Q + R = 23x, R + P = 22x.\nRequired ratio = 21 : 23 : 22.",
    "exam": "CHSL - 26 May 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 187,
    "question": "If x : y = 1 : 2, find the value of (2x + 4y) : (x + 4y).",
    "options": [
      "10 : 9",
      "8 : 7",
      "5 : 4",
      "9 : 8"
    ],
    "correct": 0,
    "answer": "10 : 9",
    "solution": "x : y = 1 : 2, so take x = 1 and y = 2.\n2x + 4y = 2 + 8 = 10.\nx + 4y = 1 + 8 = 9.\nRatio = 10 : 9.",
    "exam": "CHSL - 26 May 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 188,
    "question": "If x is the fourth proportional of 48, 72 and 108, what is the value of x?",
    "options": [
      "72",
      "144",
      "120",
      "162"
    ],
    "correct": 3,
    "answer": "162",
    "solution": "Fourth proportional of a, b, c = bc/a.\nHere a = 48, b = 72, c = 108.\nd = (72 × 108)/48 = 7776/48.\n= 162.",
    "exam": "CHSL - 2 June 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 189,
    "question": "What is the third proportion to 15 and 24?",
    "options": [
      "38 4/5",
      "37 2/5",
      "38 2/5",
      "37 4/5"
    ],
    "correct": 2,
    "answer": "38 2/5",
    "solution": "Let the third proportional be x: 15 : 24 = 24 : x.\nx = 24²/15 = 576/15.\n= 192/5.\n= 38 2/5.",
    "exam": "CHSL - 24 May 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 190,
    "question": "In a bag, black tablet covers and white tablet covers are in the ratio 5 : 9. If there are 450 white tablet covers, how many black tablet covers are there in the bag?",
    "options": [
      "200",
      "275",
      "225",
      "250"
    ],
    "correct": 3,
    "answer": "250",
    "solution": "Let black and white covers be 5x and 9x.\nWhite = 9x = 450, so x = 50.\nBlack = 5x = 5 × 50.\n= 250.",
    "exam": "CHSL - 30 May 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 191,
    "question": "The third proportional of 42 and 63 is:",
    "options": [
      "96.2",
      "63.8",
      "94.5",
      "42.5"
    ],
    "correct": 2,
    "answer": "94.5",
    "solution": "Third proportional of a and b = b²/a.\nFor 42 and 63: 63²/42 = 3969/42.\n= 189/2.\n= 94.5.",
    "exam": "CHSL - 30 May 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 192,
    "question": "Find the third proportion to 16 and 24.",
    "options": [
      "30",
      "32",
      "36",
      "42"
    ],
    "correct": 2,
    "answer": "36",
    "solution": "Let the third proportional be x: 16 : 24 = 24 : x.\nx = 24²/16 = 576/16.\n= 36.",
    "exam": "CHSL - 30 May 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 193,
    "question": "Find the fourth proportional to 7, 13 and 21.",
    "options": [
      "14",
      "26",
      "39",
      "21"
    ],
    "correct": 2,
    "answer": "39",
    "solution": "Let the fourth proportional be x: 7/13 = 21/x.\nx = (21 × 13)/7.\n= 3 × 13 = 39.",
    "exam": "CHSL - 2 June 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 194,
    "question": "Find the fourth proportional to 5, 10, and 12.",
    "options": [
      "8",
      "24",
      "48",
      "20"
    ],
    "correct": 1,
    "answer": "24",
    "solution": "Let the fourth proportional be x: 5 : 10 = 12 : x.\n5x = 10 × 12 = 120.\nx = 24.",
    "exam": "CHSL - 2 June 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 195,
    "question": "Find the third proportional to 27 and 18.",
    "options": [
      "9",
      "48",
      "12",
      "36"
    ],
    "correct": 2,
    "answer": "12",
    "solution": "Let the third proportional be x: 27 : 18 = 18 : x.\nx = 18²/27 = 324/27.\n= 12.",
    "exam": "CHSL - 3 June 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 196,
    "question": "In a school, students using school bus, bike and bicycle for transport are in the proportion 6 : 3 : 1. If the total strength of the school is 1200, find the number of students who use bicycle for transport. (Each student uses only one of the given 3 modes of transport)",
    "options": [
      "120",
      "180",
      "240",
      "100"
    ],
    "correct": 0,
    "answer": "120",
    "solution": "School bus : bike : bicycle = 6 : 3 : 1.\nLet the counts be 6x, 3x and x.\n6x + 3x + x = 1200, so 10x = 1200.\nx = 120 students use bicycles.",
    "exam": "CHSL - 3 June 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 197,
    "question": "The salaries of A, B, and C are in ratio of 3/2 : 6/5 : 4/3. The salary of A and B together is Rs. 40,500. By what percentage is the salary of A more than that of C?",
    "options": [
      "12%",
      "13%",
      "11.5%",
      "12.5%"
    ],
    "correct": 3,
    "answer": "12.5%",
    "solution": "Salaries A : B : C = 3/2 : 6/5 : 4/3; multiply by 30: 45 : 36 : 40.\nA + B = 45x + 36x = 81x = 40,500, so x = 500.\nA = 22,500 and C = 20,000.\nA exceeds C by 2,500.\nPercent = 2500/20000 × 100 = 12.5%.",
    "exam": "CPO - 10 Nov 2022 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 198,
    "question": "The ratio of the third proportional to 16 & 40 and the mean proportional between 10 & 40 is:",
    "options": [
      "5 : 1",
      "1 : 5",
      "4 : 1",
      "1 : 4"
    ],
    "correct": 0,
    "answer": "5 : 1",
    "solution": "Third proportional of 16 and 40 = 40²/16 = 1600/16 = 100.\nMean proportional of 10 and 40 = √400 = 20.\nRatio = 100 : 20.\n= 5 : 1.",
    "exam": "CPO - 11 Nov 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 199,
    "question": "The average height of three kids is 56 cm and their heights are in the proportion of 7 : 8 : 9. Find the heights of all the three.",
    "options": [
      "42 cm, 48 cm, 54 cm",
      "56 cm, 64 cm, 72 cm",
      "35 cm, 40 cm, 45 cm",
      "49 cm, 56 cm, 63 cm"
    ],
    "correct": 3,
    "answer": "49 cm, 56 cm, 63 cm",
    "solution": "Average height 56 cm, so the total = 3 × 56 = 168.\nLet the heights be 7x, 8x and 9x: 24x = 168.\nx = 7.\nHeights: 49 cm, 56 cm, 63 cm.",
    "exam": "CPO - 11 Nov 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 200,
    "question": "The third proportion of 0.024 and 0.12 is:",
    "options": [
      "0.060",
      "6.000",
      "0.600",
      "0.006"
    ],
    "correct": 2,
    "answer": "0.600",
    "solution": "Third proportional of a and b = b²/a.\nFor 0.024 and 0.12: 0.12²/0.024 = 0.0144/0.024.\n= 0.6.",
    "exam": "CPO - 11 Nov 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 201,
    "question": "The monthly income of two persons is in the ratio 4 : 5 and their expenditures are in the ratio 7 : 9. If each saves Rs. 50 per month, then their monthly incomes are:",
    "options": [
      "Rs. 900; Rs. 500",
      "Rs. 400; Rs. 500",
      "Rs. 700; Rs. 900",
      "Rs. 400; Rs. 700"
    ],
    "correct": 1,
    "answer": "Rs. 400; Rs. 500",
    "solution": "Let incomes be 4a and 5a, and expenses be 7b and 9b.\nSavings equal Rs 50 each: 4a - 7b = 50 and 5a - 9b = 50.\nMultiply: 20a - 35b = 250 and 20a - 36b = 200; subtract: b = 50.\nThen 4a = 50 + 350 = 400, so a = 100.\nIncomes: 4 × 100 = Rs 400 and 5 × 100 = Rs 500.",
    "exam": "CPO - 9 Nov 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 202,
    "question": "The ratio of the number of boys and girls in a school is 3 : 4 respectively. If the number of boys increases by 10% and the number of girls increases by 15%, what will be the new ratio of the number of boys to the number of girls?",
    "options": [
      "33/45",
      "35/46",
      "33/46",
      "46/33"
    ],
    "correct": 2,
    "answer": "33/46",
    "solution": "Let boys and girls be 3x and 4x.\nBoys rise by 10%: 3x × 110/100; girls rise by 15%: 4x × 115/100.\nNew ratio = (3 × 110)/(4 × 115) = 330/460.\n= 33/46.",
    "exam": "CPO - 9 Nov 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 203,
    "question": "If p : q = 4 : 5, q : r = 3 : 4 and r : s = 2 : 5, then p : s is:",
    "options": [
      "2 : 5",
      "6 : 25",
      "5 : 2",
      "25 : 6"
    ],
    "correct": 1,
    "answer": "6 : 25",
    "solution": "p/q = 4/5, q/r = 3/4, r/s = 2/5.\np/s = (p/q) × (q/r) × (r/s).\n= 4/5 × 3/4 × 2/5 = 24/100.\n= 6/25, so p : s = 6 : 25.",
    "exam": "CPO - 9 Nov 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 204,
    "question": "Four numbers are in the ratio 1 : 2 : 3 : 5. Two times their sum is 44. Find the ratio in the numbers obtained by subtracting 3 from the cube of each number.",
    "options": [
      "2 : 31 : 204 : 999",
      "3 : 13 : 208 : 992",
      "11 : 67 : 219 : 1003",
      "5 : 61 : 213 : 997"
    ],
    "correct": 3,
    "answer": "5 : 61 : 213 : 997",
    "solution": "Let the numbers be x, 2x, 3x and 5x.\nTwice their sum is 44: 2 × 11x = 44, so x = 2.\nNumbers are 2, 4, 6, 10.\nCubes minus 3: 8 - 3 = 5, 64 - 3 = 61, 216 - 3 = 213, 1000 - 3 = 997.\nRatio = 5 : 61 : 213 : 997.",
    "exam": "CPO - 9 Nov 2022 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 205,
    "question": "The mean proportional between 0.04 and 0.36 is:",
    "options": [
      "0.144",
      "1.2",
      "12",
      "0.12"
    ],
    "correct": 3,
    "answer": "0.12",
    "solution": "Mean proportional of a and b = √(ab).\n√(0.04 × 0.36) = √0.04 × √0.36\n= 0.2 × 0.6 = 0.12",
    "exam": "CPO - 9 Nov 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 206,
    "question": "Which of the following is the lowest ratio?",
    "options": [
      "3 : 22",
      "23 : 29",
      "17 : 5",
      "5 : 19"
    ],
    "correct": 0,
    "answer": "3 : 22",
    "solution": "Convert each ratio to a decimal.\n3/22 ≈ 0.136, 23/29 ≈ 0.793, 17/5 = 3.4, 5/19 ≈ 0.263\nThe smallest value is 0.136, so the lowest ratio is 3 : 22.",
    "exam": "CPO - 11 Nov 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 207,
    "question": "Arrange the given ratios in descending order: 15 : 7, 5 : 11 and 21 : 77",
    "options": [
      "21 : 77 > 5 : 11 > 15 : 7",
      "15 : 7 > 5 : 11 > 21 : 77",
      "15 : 7 > 21 : 77 > 5 : 11",
      "5 : 11 > 15 : 7 > 21 : 77"
    ],
    "correct": 1,
    "answer": "15 : 7 > 5 : 11 > 21 : 77",
    "solution": "Bring all ratios to a common denominator: LCM of 7, 11, 77 = 77.\n15/7 = 165/77, 5/11 = 35/77, 21/77 = 21/77\nCompare numerators: 165 > 35 > 21\nSo 15 : 7 > 5 : 11 > 21 : 77.",
    "exam": "CPO - 11 Nov 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 208,
    "question": "A bag contains coins of Rs 1, Rs 2, and Rs 5 in the ratio 5 : 10 : 6 respectively. The total amount in the bag is Rs 275. How many Rs 5 coins are in the bag?",
    "options": [
      "30",
      "35",
      "25",
      "20"
    ],
    "correct": 0,
    "answer": "30",
    "solution": "Let the numbers of Rs 1, Rs 2 and Rs 5 coins be 5x, 10x and 6x.\nTotal value = 5x × 1 + 10x × 2 + 6x × 5 = 5x + 20x + 30x = 55x\n55x = 275 ⇒ x = 5\nNumber of Rs 5 coins = 6 × 5 = 30",
    "exam": "MTS - 18 July 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 209,
    "question": "Two numbers are, respectively, 25% and 30% less than a third number. What is the ratio of the first two numbers, in the order mentioned in the previous statement?",
    "options": [
      "6 : 5",
      "5 : 6",
      "14 : 15",
      "15 : 14"
    ],
    "correct": 3,
    "answer": "15 : 14",
    "solution": "Take the third number as 100x.\nFirst number = 75% of 100x = 75x\nSecond number = 70% of 100x = 70x\nRatio = 75 : 70 = 15 : 14",
    "exam": "MTS - 15 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 210,
    "question": "What is the ratio of 84 pens to 108 pens?",
    "options": [
      "6 : 11",
      "7 : 12",
      "5 : 7",
      "7 : 9"
    ],
    "correct": 3,
    "answer": "7 : 9",
    "solution": "84 : 108 = 84/108\nHCF of 84 and 108 is 12.\n84 ÷ 12 = 7, 108 ÷ 12 = 9\nRatio = 7 : 9",
    "exam": "MTS - 15 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 211,
    "question": "If p : q is 5 : 6 and q : r is 2 : 5, then what is p : q : r?",
    "options": [
      "15 : 6 : 5",
      "5 : 6 : 5",
      "5 : 6 : 15",
      "5 : 2 : 6"
    ],
    "correct": 2,
    "answer": "5 : 6 : 15",
    "solution": "p : q = 5 : 6 and q : r = 2 : 5\nMake q equal: multiply q : r by 3 ⇒ q : r = 6 : 15\nNow q = 6 in both.\np : q : r = 5 : 6 : 15",
    "exam": "MTS - 15 July 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 212,
    "question": "If (1/2) : x :: x : (1/8), find the positive value of x.",
    "options": [
      "1/25",
      "1/12",
      "1/4",
      "1/11"
    ],
    "correct": 2,
    "answer": "1/4",
    "solution": "(1/2) : x :: x : (1/8) means (1/2)/x = x/(1/8).\nx² = (1/2) × (1/8) = 1/16\nx = 1/4",
    "exam": "MTS - 18 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 213,
    "question": "If a : b = b : c, then what is the value of a⁶ : b⁶?",
    "options": [
      "a³ : b³",
      "b³ : ac",
      "a³ : c³",
      "a² : b²"
    ],
    "correct": 2,
    "answer": "a³ : c³",
    "solution": "a/b = b/c ⇒ b² = ac.\nTest with a = 9, b = 3, c = 1 (since 3² = 9 × 1).\na⁶ : b⁶ = 9⁶ : 3⁶ = 3¹² : 3⁶ = 3⁶ : 1\nCheck options: a³ : c³ = 729 : 1 = 3⁶ : 1\nSo a⁶ : b⁶ = a³ : c³.",
    "exam": "MTS - 15 July 2022 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 214,
    "question": "If Rs 39,500 is divided into three parts in the ratio 24 : 15 : 40, then what is the value of the third part, in the given order?",
    "options": [
      "Rs 18,000",
      "Rs 12,000",
      "Rs 7,500",
      "Rs 20,000"
    ],
    "correct": 3,
    "answer": "Rs 20,000",
    "solution": "Let the three parts be 24x, 15x and 40x.\n24x + 15x + 40x = 79x = 39500\nx = 500\nThird part = 40 × 500 = Rs 20,000",
    "exam": "MTS - 15 July 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 215,
    "question": "A man divides Rs 1,100 among three kids in the ratio 1/2 : 2/5 : 3/4. What is the share of the kid who got the maximum share?",
    "options": [
      "Rs 500",
      "Rs 600",
      "Rs 750",
      "Rs 800"
    ],
    "correct": 0,
    "answer": "Rs 500",
    "solution": "Ratio 1/2 : 2/5 : 3/4; multiply by LCM 20 ⇒ 10 : 8 : 15.\nSum of ratio terms = 33\nLargest share = 1100 × 15/33\n= (1100/33) × 15 = 500\nMaximum share = Rs 500",
    "exam": "MTS - 19 July 2022 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 216,
    "question": "The ratio of three numbers is 1/4 : 5/6 : 1/3 respectively. If the sum of the number is 68, what is the value of 1/3 of the first number?",
    "options": [
      "6",
      "8",
      "2",
      "4"
    ],
    "correct": 3,
    "answer": "4",
    "solution": "Let the numbers be x/4, 5x/6 and x/3.\nSum: x/4 + 5x/6 + x/3 = (3x + 10x + 4x)/12 = 17x/12\n17x/12 = 68 ⇒ x = 48\nFirst number = 48/4 = 12\n1/3 of it = 12/3 = 4",
    "exam": "MTS - 19 July 2022 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 217,
    "question": "If (6x + 5y) : (6x - 5y) = 11 : 5 then what is x : y?",
    "options": [
      "20 : 9",
      "12 : 5",
      "15 : 8",
      "18 : 11"
    ],
    "correct": 0,
    "answer": "20 : 9",
    "solution": "(6x + 5y)/(6x − 5y) = 11/5\nCross-multiply: 30x + 25y = 66x − 55y\n36x = 80y\nx/y = 80/36 = 20/9\nx : y = 20 : 9",
    "exam": "MTS - 19 July 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 218,
    "question": "P : Q = 4 : 5 and R is 15% less than Q. If Q = 300, then what is the sum of P and R?",
    "options": [
      "515",
      "485",
      "495",
      "475"
    ],
    "correct": 2,
    "answer": "495",
    "solution": "P : Q = 4 : 5, so let P = 4x and Q = 5x.\nWith Q = 300: 5x = 300 ⇒ x = 60, so P = 240.\nR is 15% less than Q: R = 0.85 × 300 = 255\nP + R = 240 + 255 = 495",
    "exam": "MTS - 20 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 219,
    "question": "The ratio of the quantities imported of steel and iron in 2018 was 3 : 2 and in 2020 it was 1 : 1. The ratio of the quantities imported of steel in 2018 and 2020 was 4 : 3. What was the ratio of the quantities imported of iron in 2018 and 2020?",
    "options": [
      "11 : 12",
      "7 : 5",
      "8 : 9",
      "7 : 9"
    ],
    "correct": 2,
    "answer": "8 : 9",
    "solution": "2018: steel and iron = 3y and 2y.\n2020: steel and iron = z and z (ratio 1 : 1).\nSteel 2018 : 2020 = 4 : 3 ⇒ 3y/z = 4/3 ⇒ y/z = 4/9\nIron 2018 : 2020 = 2y : z = 2 × 4 : 9\n= 8 : 9",
    "exam": "MTS - 20 July 2022 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 220,
    "question": "If A = 2/3 ÷ 4/9, B = 6/11 × 33/12 and C = 1/3 × 9/2, then what is the value of A × B - C?",
    "options": [
      "3/8",
      "-3/2",
      "3/4",
      "3/16"
    ],
    "correct": 2,
    "answer": "3/4",
    "solution": "A = (2/3) ÷ (4/9) = (2/3) × (9/4) = 3/2\nB = (6/11) × (33/12) = 3/2\nC = (1/3) × (9/2) = 3/2\nA × B − C = 9/4 − 3/2\n= 9/4 − 6/4 = 3/4",
    "exam": "MTS - 20 July 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 221,
    "question": "On a tree, there are some parrots and some pigeons in the ratio of 7 : 9, respectively. After an hour, 8 parrots fly away, and 6 pigeons and 10 sparrows come and sit on the tree. The ratio of the parrots and the pigeons on the tree now is 1 : 4. What is the ratio of the parrots and the sparrows that are now on the tree?",
    "options": [
      "1 : 1",
      "1 : 2",
      "3 : 5",
      "4 : 5"
    ],
    "correct": 2,
    "answer": "3 : 5",
    "solution": "Let the parrots and pigeons initially be 7x and 9x.\nAfter an hour: parrots = 7x − 8, pigeons = 9x + 6, sparrows = 10.\n(7x − 8)/(9x + 6) = 1/4 ⇒ 28x − 32 = 9x + 6\n19x = 38 ⇒ x = 2\nParrots now = 14 − 8 = 6\nParrots : sparrows = 6 : 10 = 3 : 5",
    "exam": "MTS - 20 July 2022 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 222,
    "question": "If A : B = 3 : 4 and B : C = 1 : 5, then what is A : C?",
    "options": [
      "3 : 2",
      "3 : 4",
      "1 : 4",
      "3 : 20"
    ],
    "correct": 3,
    "answer": "3 : 20",
    "solution": "A : B = 3 : 4 and B : C = 1 : 5.\nA/C = (A/B) × (B/C) = (3/4) × (1/5)\n= 3/20\nA : C = 3 : 20",
    "exam": "MTS - 20 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 223,
    "question": "Rs 2,400 is divided among three kids in the ratio of 2 : 3 : 3. Find the lowest share.",
    "options": [
      "Rs 500",
      "Rs 600",
      "Rs 700",
      "Rs 400"
    ],
    "correct": 1,
    "answer": "Rs 600",
    "solution": "Let the shares be 2y, 3y and 3y.\n2y + 3y + 3y = 8y = 2400\ny = 300\nLowest share = 2y = 600",
    "exam": "MTS - 21 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 224,
    "question": "Three numbers are in the ratio of 2 : 3 : 5. The sum of these three numbers is 80. What is the product of these three numbers?",
    "options": [
      "13200",
      "15300",
      "14400",
      "15360"
    ],
    "correct": 3,
    "answer": "15360",
    "solution": "Let the numbers be 2x, 3x and 5x.\n2x + 3x + 5x = 10x = 80 ⇒ x = 8\nNumbers are 16, 24 and 40.\nProduct = 16 × 24 × 40 = 15360",
    "exam": "MTS - 21 July 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 225,
    "question": "Two numbers are, respectively, 20% and 10% more than a third number. The ratio of the first number to the second is:",
    "options": [
      "11 : 12",
      "12 : 12",
      "13 : 11",
      "12 : 11"
    ],
    "correct": 3,
    "answer": "12 : 11",
    "solution": "Take the third number as 100.\nFirst number = 100 + 20% = 120\nSecond number = 100 + 10% = 110\nFirst : second = 120 : 110 = 12 : 11",
    "exam": "MTS - 21 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 226,
    "question": "If P = (5/6)Q and Q = (4/5)R, what is 2P : 3Q : 4R?",
    "options": [
      "5 : 9 : 15",
      "9 : 5 : 6",
      "8 : 9 : 16",
      "6 : 8 : 15"
    ],
    "correct": 0,
    "answer": "5 : 9 : 15",
    "solution": "P = (5/6)Q ⇒ P : Q = 5 : 6\nQ = (4/5)R ⇒ Q : R = 4 : 5\nMake Q equal (12): P : Q : R = 10 : 12 : 15\n2P : 3Q : 4R = 20 : 36 : 60\nDivide by 4: 5 : 9 : 15",
    "exam": "MTS - 21 July 2022 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 227,
    "question": "If 3a : 2b = (6a - 3) : (3b - 2) and a = b - 1, then what will be the value of 12ab?",
    "options": [
      "28",
      "24",
      "30",
      "32"
    ],
    "correct": 1,
    "answer": "24",
    "solution": "3a/2b = (6a − 3)/(3b − 2)\nCross-multiply: 9ab − 6a = 12ab − 6b\n3ab = 6b − 6a = 6(b − a)\nWith b − a = 1: 3ab = 6 ⇒ ab = 2\n12ab = 12 × 2 = 24",
    "exam": "MTS - 20 July 2022 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 228,
    "question": "In a college, 25% of male faculties are the same in number as 1/3rd of the female faculties. What is the ratio of male faculty to female faculty in that college?",
    "options": [
      "4 : 3",
      "3 : 4",
      "2 : 3",
      "3 : 2"
    ],
    "correct": 0,
    "answer": "4 : 3",
    "solution": "Let male and female faculties be M and F.\n25% of M = 1/3 of F ⇒ M/4 = F/3\nM/F = 4/3\nM : F = 4 : 3",
    "exam": "NTPC - 12 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 229,
    "question": "The ratio of marks obtained by a student in 3 subjects was 1 : 2 : 3. The school decided to allow grace marks of 5% for each subject. Find the student's new ratio.",
    "options": [
      "1 : 2 : 3",
      "2 : 3 : 4",
      "2 : 3 : 1",
      "3 : 2 : 1"
    ],
    "correct": 0,
    "answer": "1 : 2 : 3",
    "solution": "Marks are in the ratio 1 : 2 : 3.\nA 5% grace raises every score by the same percentage, i.e. each is multiplied by 1.05.\nMultiplying all terms by the same factor does not change a ratio.\nNew ratio = 1 : 2 : 3",
    "exam": "NTPC - 9 April 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 230,
    "question": "If 1/4th of the wall is painted blue, 1/2 is painted yellow, and the remaining 3 m is painted white, what is the length of the wall?",
    "options": [
      "10",
      "8",
      "16",
      "12"
    ],
    "correct": 3,
    "answer": "12",
    "solution": "Fraction painted = 1/4 (blue) + 1/2 (yellow) = 3/4\nRemaining fraction = 1 − 3/4 = 1/4\n(1/4) × Length = 3 m\nLength = 12 m",
    "exam": "NTPC - 29 March 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 231,
    "question": "The ratio between the weights of gold and silver in the alloy is 17 : 3. If the weight of the silver in the alloy is 2.7 gm, find the weight of gold in the alloy.",
    "options": [
      "12.6 gm",
      "15.3 gm",
      "18 gm",
      "21.2 gm"
    ],
    "correct": 1,
    "answer": "15.3 gm",
    "solution": "Gold : silver = 17 : 3, so let gold = 17x and silver = 3x.\nSilver = 2.7 g ⇒ 3x = 2.7 ⇒ x = 0.9\nGold = 17 × 0.9 = 15.3 g",
    "exam": "NTPC - 29 March 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 232,
    "question": "Divide 13,680 into three parts such that the first part is 3/5th of the third part and the ratio between the second and third parts is 4 : 7. What is the first part?",
    "options": [
      "3780",
      "6300",
      "3600",
      "4800"
    ],
    "correct": 0,
    "answer": "3780",
    "solution": "First part = 3/5 of third ⇒ A : C = 3 : 5\nGiven B : C = 4 : 7\nMake C equal (35): A : B : C = 21 : 20 : 35\n21x + 20x + 35x = 76x = 13680 ⇒ x = 180\nFirst part = 21 × 180 = 3780",
    "exam": "NTPC - 29 March 2021 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 233,
    "question": "Jane won a lottery and got 1/3rd of the winning amount and donated Rs 6000 which is 1/6th, find how much the lottery was worth.",
    "options": [
      "36000",
      "18000",
      "54000",
      "108000"
    ],
    "correct": 3,
    "answer": "108000",
    "solution": "Let the lottery amount be x.\nWinning share = x/3\nDonated = 1/6 of x/3 = x/18\nx/18 = 6000 ⇒ x = 108000",
    "exam": "NTPC - 3 April 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 234,
    "question": "10 dozen apples, 15 dozen mangoes & 20 dozen oranges are kept for sale. 1/2, 1/3rd & 1/4th of each item respectively have been added. What is the total number of fruits kept for sale now?",
    "options": [
      "720",
      "600",
      "580",
      "820"
    ],
    "correct": 0,
    "answer": "720",
    "solution": "Apples: 10 dozen = 120, plus 1/2 of it = 60 ⇒ 180\nMangoes: 15 dozen = 180, plus 1/3 of it = 60 ⇒ 240\nOranges: 20 dozen = 240, plus 1/4 of it = 60 ⇒ 300\nTotal fruits = 180 + 240 + 300 = 720",
    "exam": "NTPC - 30 March 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 235,
    "question": "If 3A = 2B = C, then A : B : C = ?",
    "options": [
      "6 : 2 : 3",
      "1/3 : 1/2 : 1",
      "3 : 2 : 1",
      "1 : 3 : 2"
    ],
    "correct": 1,
    "answer": "1/3 : 1/2 : 1",
    "solution": "Let 3A = 2B = C = k.\nA = k/3, B = k/2, C = k\nA : B : C = 1/3 : 1/2 : 1\n(equivalently 2 : 3 : 6)",
    "exam": "NTPC - 30 March 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 236,
    "question": "The central Government granted a certain sum to 3 states A, B, and C in the ratio 2 : 3 : 4. If C gets Rs. 400 Crores more than A, What is the share of B?",
    "options": [
      "Rs. 400 crore",
      "Rs. 200 crore",
      "Rs. 600 crore",
      "Rs. 300 crore"
    ],
    "correct": 2,
    "answer": "Rs. 600 crore",
    "solution": "Let the shares of A, B, C be 2x, 3x, 4x.\nC − A = 4x − 2x = 2x = 400\nx = 200\nB's share = 3x = Rs 600 crore",
    "exam": "NTPC - 31 March 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 237,
    "question": "Which of the following ratio is greatest?",
    "options": [
      "7 : 15",
      "15 : 23",
      "17 : 25",
      "21 : 29"
    ],
    "correct": 3,
    "answer": "21 : 29",
    "solution": "Convert each ratio to a decimal.\n7/15 ≈ 0.47, 15/23 ≈ 0.65, 17/25 = 0.68, 21/29 ≈ 0.72\nThe largest is 0.72, so the greatest ratio is 21 : 29.",
    "exam": "NTPC - 18 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 238,
    "question": "If the angles of a triangle are in the ratio of 2:3:7, then find the ratio of the greatest angle to the smallest angle.",
    "options": [
      "7 : 2",
      "2 : 3",
      "7 : 1",
      "3 : 5"
    ],
    "correct": 0,
    "answer": "7 : 2",
    "solution": "Angles are 2x, 3x and 7x.\nGreatest angle = 7x, smallest = 2x\nGreatest : smallest = 7 : 2",
    "exam": "NTPC - 18 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 239,
    "question": "Two numbers are in the ratio 5 : 6. When 6 is added to each, the ratio becomes 7 : 8, what are the numbers?",
    "options": [
      "10 & 12",
      "20 & 24",
      "15 & 18",
      "5 & 6"
    ],
    "correct": 2,
    "answer": "15 & 18",
    "solution": "Let the numbers be 5x and 6x.\n(5x + 6)/(6x + 6) = 7/8\n40x + 48 = 42x + 42 ⇒ 2x = 6 ⇒ x = 3\nNumbers = 15 and 18",
    "exam": "NTPC - 18 April 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 240,
    "question": "If the angles of a triangle are in the ratio 1 : 4 : 7, then the ratio of the greatest angle to the smallest angle.",
    "options": [
      "7 : 2",
      "2 : 3",
      "7 : 1",
      "3 : 5"
    ],
    "correct": 2,
    "answer": "7 : 1",
    "solution": "Angles are x, 4x and 7x (sum 12x = 180° ⇒ x = 15°).\nSmallest = x, greatest = 7x\nGreatest : smallest = 7 : 1",
    "exam": "NTPC - 12 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 241,
    "question": "The amount of alcohol in two different medicines is 1.5% and 2.5% respectively. In what ratio they should be mixed such that the amount of alcohol in the new mixture is 2.1%?",
    "options": [
      "1 : 2",
      "2 : 1",
      "3 : 2",
      "2 : 3"
    ],
    "correct": 3,
    "answer": "2 : 3",
    "solution": "Let the 1.5% and 2.5% medicines be mixed in ratio a : b.\nBy alligation, a : b = (2.5 − 2.1) : (2.1 − 1.5)\n= 0.4 : 0.6 = 2 : 3\nCheck: (2 × 1.5 + 3 × 2.5)/5 = 10.5/5 = 2.1%\nRatio = 2 : 3",
    "exam": "NTPC - 12 April 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 242,
    "question": "Divide Rs. 368 in the ratio 1 : 5 : 8 : 9. The rupees in the respective ratios are given by.",
    "options": [
      "16, 80, 127 & 145",
      "16, 80, 129 & 143",
      "16, 80, 128 & 144",
      "16, 80, 128 & 143"
    ],
    "correct": 2,
    "answer": "16, 80, 128 & 144",
    "solution": "Ratio 1 : 5 : 8 : 9, sum of terms = 23.\n23x = 368 ⇒ x = 16\nShares = 16, 5 × 16, 8 × 16, 9 × 16\n= 16, 80, 128, 144",
    "exam": "NTPC - 11 April 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 243,
    "question": "Find the 4th proportional to 9, 17, and 27.",
    "options": [
      "57",
      "48",
      "51",
      "53"
    ],
    "correct": 2,
    "answer": "51",
    "solution": "Fourth proportional x satisfies 9 : 17 = 27 : x.\n9x = 17 × 27\nx = (17 × 27)/9 = 17 × 3 = 51",
    "exam": "NTPC - 9 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 244,
    "question": "Three numbers are in the ratio 19 : 21 : 23. If the difference between thrice the third number and the sum of the first and second number is 841. Find the difference between the first and third numbers.",
    "options": [
      "116",
      "126",
      "146",
      "136"
    ],
    "correct": 0,
    "answer": "116",
    "solution": "Let the numbers be 19x, 21x, 23x.\n3 × 23x − (19x + 21x) = 69x − 40x = 29x = 841\nx = 29\nThird − first = 23x − 19x = 4x = 116",
    "exam": "UP SI - 2 Dec 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 245,
    "question": "Three numbers are in the ratio 11 : 13 : 15. If the difference between thrice the third number and the sum of first and second number is 441. Find the difference between the smallest and largest number.",
    "options": [
      "83",
      "84",
      "82",
      "85"
    ],
    "correct": 1,
    "answer": "84",
    "solution": "Let the numbers be 11x, 13x, 15x.\n3 × 15x − (11x + 13x) = 45x − 24x = 21x = 441\nx = 21\nThird − first = 15x − 11x = 4x = 84",
    "exam": "UP SI - 13 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 246,
    "question": "Three numbers are in the ratio 15 : 17 : 19. If the difference between thrice the third number and the sum of the first and second numbers is 625. Find the difference between the first and third numbers.",
    "options": [
      "70",
      "80",
      "90",
      "100"
    ],
    "correct": 3,
    "answer": "100",
    "solution": "Let the numbers be 15x, 17x, 19x.\n3 × 19x − (15x + 17x) = 57x − 32x = 25x = 625\nx = 25\nThird − first = 19x − 15x = 4x = 100",
    "exam": "UP SI - 13 Nov 2021 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 247,
    "question": "The ratio between the number of males and females in a college is 24 : 25. If the number of males is increased by 30% and the number of females is increased by 40%. What is the new ratio of males and females in the college?",
    "options": [
      "156 : 175",
      "175 : 146",
      "146 : 175",
      "175 : 156"
    ],
    "correct": 0,
    "answer": "156 : 175",
    "solution": "Let males and females be 24x and 25x.\nMales after 30% rise = 24x × 1.3 = 31.2x\nFemales after 40% rise = 25x × 1.4 = 35x\n31.2 : 35 = 312 : 350 = 156 : 175",
    "exam": "UP SI - 20 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 248,
    "question": "The ratio between the number of males and females in a college is 23 : 24. If the number of males is increased by 20% and the number of females is increased by 30%. What is the new ratio of males and females in the college?",
    "options": [
      "26 : 23",
      "25 : 26",
      "23 : 26",
      "26 : 25"
    ],
    "correct": 2,
    "answer": "23 : 26",
    "solution": "Let males and females be 23x and 24x.\nMales after 20% rise = 23x × 1.2 = 27.6x\nFemales after 30% rise = 24x × 1.3 = 31.2x\n27.6 : 31.2 = 23 × 1.2 : 26 × 1.2 = 23 : 26",
    "exam": "UP SI - 27 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 249,
    "question": "A certain amount was to be distributed among X, Y and Z in the ratio 12 : 13 : 14, respectively, but was erroneously distributed in the ratio 13 : 11 : 15, due to which Y gets Rs. 160 less. What is the total amount? (In Rs.)",
    "options": [
      "3140",
      "3120",
      "3130",
      "3110"
    ],
    "correct": 1,
    "answer": "3120",
    "solution": "Correct shares of X, Y, Z: 12x, 13x, 14x.\nErroneous shares: 13x, 11x, 15x.\nY's loss = 13x − 11x = 2x = 160 ⇒ x = 80\nTotal = 12x + 13x + 14x = 39x\n= 39 × 80 = Rs 3120",
    "exam": "UP SI - 22 Nov 2021 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 250,
    "question": "Some one rupee, 50 paisa, and 25 paisa coins make up rupees 93.75 and their numbers are in the proportion of 3 : 4 : 5. Find the number of each type of coin.",
    "options": [
      "42, 56, 70",
      "45, 60, 75",
      "40, 70, 75",
      "46, 58, 75"
    ],
    "correct": 1,
    "answer": "45, 60, 75",
    "solution": "Let the numbers of Re 1, 50 p and 25 p coins be 3x, 4x, 5x.\nValue = 3x × 1 + 4x × 0.5 + 5x × 0.25 = 3x + 2x + 1.25x = 6.25x\n6.25x = 93.75 ⇒ x = 15\nCoins = 45, 60, 75",
    "exam": "ALP - 17 Aug 2018 - Shift 2",
    "difficulty": "Medium"
  }
];

export const easyMcqQuestions = [];

export const mcqQuestions = [];
