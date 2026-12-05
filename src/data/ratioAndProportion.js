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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Hard"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Hard"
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
    "difficulty": "Hard"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Hard"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
  },
  {
    "id": 251,
    "question": "What is the value of D, if A : C = B : D in the given table?\nA = 25, B = 40, C = 30, D = ?",
    "options": [
      "45",
      "56",
      "42",
      "48"
    ],
    "correct": 3,
    "answer": "48",
    "solution": "25 : 30 = 40 : D\nD = 40 × 30 ÷ 25 = 48",
    "exam": "CGL - 10 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 252,
    "question": "A money bag contains one rupee, 5 rupee and 10 rupee coins in the ratio of 3 : 5 : 7 respectively. If the total amount in the bag is ₹980, then find the number of coins of ₹10.",
    "options": [
      "71",
      "68",
      "69",
      "70"
    ],
    "correct": 3,
    "answer": "70",
    "solution": "Coins: 3x, 5x, 7x\nValue = 3x + 25x + 70x = 98x = 980\nx = 10, so ₹10 coins = 70",
    "exam": "CGL - 10 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 253,
    "question": "If A : B = 6 : 8 and B : C = 5 : 12, then A : B : C is:",
    "options": [
      "10 : 23 : 14",
      "11 : 32 : 44",
      "14 : 31 : 28",
      "15 : 20 : 48"
    ],
    "correct": 3,
    "answer": "15 : 20 : 48",
    "solution": "A : B = 3 : 4 = 15 : 20\nB : C = 5 : 12 = 20 : 48\nA : B : C = 15 : 20 : 48",
    "exam": "CGL - 10 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 254,
    "question": "A sum of money is divided among P, Q, R and S in the proportion of 4 : 9 : 2 : 3. If Q gets ₹560 more than R, then the share of S is:",
    "options": [
      "₹140",
      "₹340",
      "₹440",
      "₹240"
    ],
    "correct": 3,
    "answer": "₹240",
    "solution": "Q − R = 9 − 2 = 7 parts = 560\n1 part = 80\nS = 3 × 80 = ₹240",
    "exam": "CGL - 11 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 255,
    "question": "Find the quotient, when the mean proportional of 7 1/5 and 245 is divided by an even prime number.",
    "options": [
      "21",
      "36",
      "49",
      "42"
    ],
    "correct": 0,
    "answer": "21",
    "solution": "7 1/5 = 36/5\nMean proportional = √(36/5 × 245) = √1764 = 42\nThe only even prime is 2: 42 ÷ 2 = 21",
    "exam": "CGL - 11 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 256,
    "question": "What is the ratio of the mean proportional of 1.21 and 0.09 with the mean proportional of 0.16 and 0.36?",
    "options": [
      "13 : 8",
      "11 : 8",
      "11 : 13",
      "13 : 12"
    ],
    "correct": 1,
    "answer": "11 : 8",
    "solution": "√(1.21 × 0.09) = 1.1 × 0.3 = 0.33\n√(0.16 × 0.36) = 0.4 × 0.6 = 0.24\n0.33 : 0.24 = 11 : 8",
    "exam": "CGL - 11 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 257,
    "question": "The incomes of P, Q and R are in the ratio 10 : 12 : 9 and their expenditures are in the ratio 12 : 15 : 8. If Q saves 25% of his income, then what is the ratio of the savings of P, Q and R?",
    "options": [
      "21 : 14 : 15",
      "15 : 14 : 21",
      "21 : 15 : 14",
      "14 : 15 : 21"
    ],
    "correct": 3,
    "answer": "14 : 15 : 21",
    "solution": "Incomes 10k, 12k, 9k; expenditures 12m, 15m, 8m\nQ spends 75% of 12k = 9k, so 15m = 9k and m = 0.6k\nSavings: P = 10k − 7.2k = 2.8k, Q = 3k, R = 9k − 4.8k = 4.2k\nRatio = 2.8 : 3 : 4.2 = 14 : 15 : 21",
    "exam": "CGL - 12 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 258,
    "question": "Raj divides ₹1,200 in the ratio 2 : 1 : 3 among three of his friends. The amount equal to the sum of three times the largest share and two times the smallest share is:",
    "options": [
      "₹1,800",
      "₹2,400",
      "₹2,000",
      "₹2,200"
    ],
    "correct": 3,
    "answer": "₹2,200",
    "solution": "Shares: 400, 200, 600\n3 × 600 + 2 × 200 = 1800 + 400 = ₹2,200",
    "exam": "CGL - 12 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 259,
    "question": "If 28.9 : x :: x : 36.1, and x > 0, then find the value of x.",
    "options": [
      "38.3",
      "30.4",
      "35",
      "32.3"
    ],
    "correct": 3,
    "answer": "32.3",
    "solution": "x² = 28.9 × 36.1 = 1043.29\nx = √1043.29 = 32.3",
    "exam": "CGL - 12 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 260,
    "question": "The ratio between male and female members in a club is 2 : 3. If the number of male members is increased by 200, the ratio becomes 5 : 6. How many female members are there in the club?",
    "options": [
      "1400",
      "1000",
      "1200",
      "900"
    ],
    "correct": 2,
    "answer": "1200",
    "solution": "Males 2x, females 3x\n(2x + 200)/3x = 5/6, so 12x + 1200 = 15x\nx = 400, females = 1200",
    "exam": "CGL - 12 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 261,
    "question": "The mean proportional of 2 and 32 is _____.",
    "options": [
      "16",
      "8",
      "12",
      "6"
    ],
    "correct": 1,
    "answer": "8",
    "solution": "Mean proportional = √(2 × 32) = √64 = 8",
    "exam": "CGL - 12 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 262,
    "question": "If A:B = 6 : 8 and B:C = 5 : 10, then A:B:C is:",
    "options": [
      "1:2:4",
      "3:4:8",
      "4:3:2",
      "1:3:4"
    ],
    "correct": 1,
    "answer": "3:4:8",
    "solution": "A : B = 3 : 4 and B : C = 1 : 2 = 4 : 8\nA : B : C = 3 : 4 : 8",
    "exam": "CGL - 13 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 263,
    "question": "Two different quantities of the same solution having ingredients A and B are stored in two different containers. In the first container, there are 252 litre of A and 441 litre of B. In the second container, the total quantity of the solution was 1188 litre. How much of the solution in the second container was made up of ingredient B?",
    "options": [
      "756 litre",
      "760 litre",
      "765 litre",
      "752 litre"
    ],
    "correct": 0,
    "answer": "756 litre",
    "solution": "Same solution, so same ratio A : B = 252 : 441 = 4 : 7\nB in second container = 7/11 × 1188 = 756 litre",
    "exam": "CGL - 13 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 264,
    "question": "Find the mean proportional of 12.96 and 0.16.",
    "options": [
      "1.44",
      "1.69",
      "1.96",
      "1.21"
    ],
    "correct": 0,
    "answer": "1.44",
    "solution": "Mean proportional = √(12.96 × 0.16)\n= 3.6 × 0.4 = 1.44",
    "exam": "CGL - 13 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 265,
    "question": "If A : B = 6 : 8 and B : C = 7 : 10, then A : B : C is:",
    "options": [
      "14 : 31 : 20",
      "21 : 23 : 40",
      "21 : 28 : 40",
      "23 : 32 : 40"
    ],
    "correct": 2,
    "answer": "21 : 28 : 40",
    "solution": "Make B equal: A : B = 6 : 8 = 21 : 28\nB : C = 7 : 10 = 28 : 40\nA : B : C = 21 : 28 : 40",
    "exam": "CGL - 17 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 266,
    "question": "In a collection of rare coins, there is one gold coin for every four non-gold coins. If 20 more gold coins are added to the collection, the ratio of the number of gold coins to that of non-gold coins will be 2 : 3. The total number of coins in the collection will now become ____.",
    "options": [
      "80",
      "48",
      "60",
      "100"
    ],
    "correct": 0,
    "answer": "80",
    "solution": "Let gold = g, non-gold = 4g\n(g + 20)/4g = 2/3, so 3g + 60 = 8g and g = 12\nTotal now = 12 + 20 + 48 = 80",
    "exam": "CGL - 17 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 267,
    "question": "In a company, the ratio of men and women is 5 : 3, respectively. When 150 additional women are employed in the company, the ratio becomes 5 : 4. How many men are employed in the company?",
    "options": [
      "850",
      "750",
      "550",
      "950"
    ],
    "correct": 1,
    "answer": "750",
    "solution": "Men = 5k, women = 3k\n5k : (3k + 150) = 5 : 4, so 20k = 15k + 750 and k = 150\nMen = 5 × 150 = 750",
    "exam": "CGL - 17 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 268,
    "question": "Find the mean proportional of 36 and 100.",
    "options": [
      "55",
      "70",
      "65",
      "60"
    ],
    "correct": 3,
    "answer": "60",
    "solution": "Mean proportional = √(36 × 100)\n= 6 × 10 = 60",
    "exam": "CGL - 18 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 269,
    "question": "The mean proportional of 4a² and x is 1/(5a), where a is a positive number, then the value of x is _____.",
    "options": [
      "1/(100a²)",
      "1/(25a⁴)",
      "1/(25a²)",
      "1/(100a⁴)"
    ],
    "correct": 3,
    "answer": "1/(100a⁴)",
    "solution": "(Mean proportional)² = 4a² × x\n1/(25a²) = 4a²x\nx = 1/(100a⁴)",
    "exam": "CGL - 18 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 270,
    "question": "If A : B = 6 : 8 and B : C = 7 : 12, then A : B : C is:",
    "options": [
      "21 : 28 : 48",
      "21 : 32 : 40",
      "14 : 31 : 20",
      "11 : 23 : 40"
    ],
    "correct": 0,
    "answer": "21 : 28 : 48",
    "solution": "A : B = 3 : 4 = 21 : 28\nB : C = 7 : 12 = 28 : 48\nA : B : C = 21 : 28 : 48",
    "exam": "CGL - 18 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 271,
    "question": "The cost of a diamond varies directly as the square of its weight. Once, this diamond broke into four pieces with weights in the ratio of 4 : 3 : 2 : 1. When the pieces were sold, the merchant got ₹63,000 less than that of one piece. Find the original price of the diamond.",
    "options": [
      "₹80,000",
      "₹90,000",
      "₹86,000",
      "₹75,000"
    ],
    "correct": 1,
    "answer": "₹90,000",
    "solution": "Intended reading: the pieces together fetched ₹63,000 less than the whole diamond\nWhole weight 10 units, value ∝ 10² = 100k; pieces ∝ 16 + 9 + 4 + 1 = 30k\nLoss = 70k = 63,000, so k = 900\nOriginal price = 100 × 900 = ₹90,000",
    "exam": "CGL - 19 Sep 2024 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 272,
    "question": "At a school building, there is an overhead tank. To fill this tank 50 buckets of water are required. Assume that the capacity of the bucket is reduced to two-fifth of the present. How many buckets of water are required to fill the same tank?",
    "options": [
      "62.5",
      "20",
      "125",
      "60"
    ],
    "correct": 2,
    "answer": "125",
    "solution": "Buckets needed vary inversely with bucket size\n50 ÷ (2/5) = 50 × 5/2 = 125",
    "exam": "CGL - 19 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 273,
    "question": "The ratio of boys to girls initially in a college is 5 : 6. If 40 boys leave the college and 50 girls join the college, the ratio will become 8 : 11. Find the number of girls (initial) in the college.",
    "options": [
      "740",
      "640",
      "720",
      "860"
    ],
    "correct": 2,
    "answer": "720",
    "solution": "Boys = 5x, girls = 6x\n(5x − 40)/(6x + 50) = 8/11\n55x − 440 = 48x + 400 → 7x = 840 → x = 120\nInitial girls = 6 × 120 = 720",
    "exam": "CGL - 19 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 274,
    "question": "30 is the mean proportional of 18 and A. Find the value of A.",
    "options": [
      "60",
      "40",
      "50",
      "45"
    ],
    "correct": 2,
    "answer": "50",
    "solution": "30² = 18 × A\nA = 900 ÷ 18 = 50",
    "exam": "CGL - 23 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 275,
    "question": "Find the fourth proportional to 4, 9 and 16.",
    "options": [
      "36",
      "18",
      "16",
      "27"
    ],
    "correct": 0,
    "answer": "36",
    "solution": "4 : 9 = 16 : x\nx = 9 × 16 ÷ 4 = 36",
    "exam": "CGL - 23 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 276,
    "question": "If the mean proportional between p and q is 12, then the possible values of p and q, respectively, are:",
    "options": [
      "3, 28",
      "24, 6",
      "3, 38",
      "24, 16"
    ],
    "correct": 1,
    "answer": "24, 6",
    "solution": "Mean proportional = √(pq) = 12 → pq = 144\nOnly 24 × 6 = 144",
    "exam": "CGL - 24 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 277,
    "question": "The ratio of two numbers is 2 : 5 and their difference is 210. The smaller number is ____________.",
    "options": [
      "60",
      "150",
      "350",
      "140"
    ],
    "correct": 3,
    "answer": "140",
    "solution": "5x − 2x = 210 → x = 70\nSmaller = 2 × 70 = 140",
    "exam": "CGL - 24 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 278,
    "question": "The salaries of P and Q together amount to ₹9,60,000. P and Q save 64% and 44%, respectively of their individual salaries. If P's expenditure is 1.5 times Q's expenditure, then what is the ratio of P's salary to Q's salary?",
    "options": [
      "2 : 3",
      "3 : 2",
      "3 : 7",
      "7 : 3"
    ],
    "correct": 3,
    "answer": "7 : 3",
    "solution": "P spends 36%, Q spends 56%\n0.36P = 1.5 × 0.56Q = 0.84Q\nP : Q = 0.84 : 0.36 = 7 : 3",
    "exam": "CGL - 25 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 279,
    "question": "If A : B = 6 : 8 and B : C = 5 : 11, then A : B : C is:",
    "options": [
      "14:31:25",
      "15:32:44",
      "15:20:44",
      "11:23:14"
    ],
    "correct": 2,
    "answer": "15:20:44",
    "solution": "A : B = 3 : 4 = 15 : 20\nB : C = 5 : 11 = 20 : 44\nA : B : C = 15 : 20 : 44",
    "exam": "CGL - 25 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 280,
    "question": "The ratio of circumference and diameter of a circle is 3 : 5. If the circumference is 6 cm, then the radius of the circle is:",
    "options": [
      "1.8 cm",
      "10 cm",
      "15 cm",
      "5 cm"
    ],
    "correct": 3,
    "answer": "5 cm",
    "solution": "Use the given ratio: 6 : D = 3 : 5\nD = 10 cm\nRadius = 5 cm",
    "exam": "CGL - 25 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 281,
    "question": "'x' varies directly with the cube of 'y', and inversely with the square of 'z'. If x = 1/36 when y = 2 and z = 3, then what is the value of 800x when y = 3 and z = 5?",
    "options": [
      "800/9",
      "9/800",
      "27",
      "9"
    ],
    "correct": 2,
    "answer": "27",
    "solution": "x = ky³/z² → 1/36 = k × 8/9 → k = 1/32\nNew x = (1/32) × 27/25 = 27/800\n800x = 27",
    "exam": "CGL - 25 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 282,
    "question": "If a : b = c : d = e : f = 5 : 7, then what is the ratio (3a + 5c + 11e) : (3b + 5d + 11f)?",
    "options": [
      "11 : 7",
      "3 : 7",
      "7 : 11",
      "5 : 7"
    ],
    "correct": 3,
    "answer": "5 : 7",
    "solution": "Let a = 5k1, b = 7k1, c = 5k2, d = 7k2, e = 5k3, f = 7k3\nNumerator = 5(3k1 + 5k2 + 11k3), denominator = 7(3k1 + 5k2 + 11k3)\nRatio = 5 : 7",
    "exam": "CGL - 26 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 283,
    "question": "The monthly incomes of A, B and C are in the ratio 2 : 9 : 3 and their expenses are in the ratio 3 : 9 : 5. If A's saving is half of his total income, then savings of A, B and C are, respectively, in the ratio of:",
    "options": [
      "3 : 9 : 2",
      "2 : 5 : 2",
      "3 : 18 : 4",
      "1 : 2 : 1"
    ],
    "correct": 2,
    "answer": "3 : 18 : 4",
    "solution": "Incomes 2k, 9k, 3k; expenses 3m, 9m, 5m\nA saves k, so 2k − 3m = k, giving m = k/3\nSavings: A = k, B = 9k − 3k = 6k, C = 3k − 5k/3 = 4k/3\nRatio = 3 : 18 : 4",
    "exam": "CGL - 26 Sep 2024 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 284,
    "question": "If x varies inversely as y and x = 2 when y = 6, then the value of y when x = 3 is:",
    "options": [
      "3",
      "4",
      "2",
      "6"
    ],
    "correct": 1,
    "answer": "4",
    "solution": "xy is constant = 2 × 6 = 12\nWhen x = 3, y = 12 ÷ 3 = 4",
    "exam": "CGL - 9 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 285,
    "question": "The mean proportional of 8a² and 18/a⁴, where a is a positive number, is _____.",
    "options": [
      "12/a²",
      "12a²",
      "12/a",
      "12a"
    ],
    "correct": 2,
    "answer": "12/a",
    "solution": "Mean proportional = √(8a² × 18/a⁴)\n= √(144/a²) = 12/a",
    "exam": "CGL - 9 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 286,
    "question": "A sum of money is to be distributed among 3 friends P, Q and R in the proportion of 5 : 3 : 4. If P gets ₹1,500 more than R, what is Q's share?",
    "options": [
      "₹4,500",
      "₹4,950",
      "₹5,100",
      "₹4,680"
    ],
    "correct": 0,
    "answer": "₹4,500",
    "solution": "P − R = 5 − 4 = 1 part = ₹1,500\nQ = 3 parts = 3 × 1500 = ₹4,500",
    "exam": "CGL Tier II - 18 Jan 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 287,
    "question": "If a : b = 2 : 3, b : c = 5 : 7, then find the ratio c : a.",
    "options": [
      "15 : 21",
      "20 : 21",
      "21 : 10",
      "10 : 21"
    ],
    "correct": 2,
    "answer": "21 : 10",
    "solution": "Make b equal: a : b = 10 : 15, b : c = 15 : 21\na : b : c = 10 : 15 : 21\nc : a = 21 : 10",
    "exam": "CGL Tier II - 20 Jan 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 288,
    "question": "Adi and Dia together have ₹1,440. If 3/10 of Adi's amount is equal to 3/5 of Dia's amount, how much amount does Dia have?",
    "options": [
      "₹464",
      "₹540",
      "₹512",
      "₹480"
    ],
    "correct": 3,
    "answer": "₹480",
    "solution": "3/10 × Adi = 3/5 × Dia → Adi = 2 × Dia\nAdi : Dia = 2 : 1, so Dia = 1440 ÷ 3 = ₹480",
    "exam": "CGL Tier II - 20 Jan 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 289,
    "question": "Raju and Ramu have 15% and 25% more land than Sonu, respectively. What is the ratio of the land owned by Raju and Ramu?",
    "options": [
      "15 : 25",
      "23 : 25",
      "21 : 23",
      "25 : 23"
    ],
    "correct": 1,
    "answer": "23 : 25",
    "solution": "Let Sonu have 100 units.\nRaju = 115, Ramu = 125\nRatio = 115 : 125 = 23 : 25",
    "exam": "CHSL - 10 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 290,
    "question": "If x : y = 5 : 6, then what will be the value of 2x + 3y : 3x + 5y?",
    "options": [
      "18 : 35",
      "28 : 48",
      "18 : 45",
      "28 : 45"
    ],
    "correct": 3,
    "answer": "28 : 45",
    "solution": "Put x = 5, y = 6\n2x + 3y = 10 + 18 = 28\n3x + 5y = 15 + 30 = 45\nRatio = 28 : 45",
    "exam": "CHSL - 10 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 291,
    "question": "Two numbers are respectively 30% and 40% more than a third number. The ratio of the second number to the first number is ________.",
    "options": [
      "14:13",
      "13:14",
      "26:28",
      "39:42"
    ],
    "correct": 0,
    "answer": "14:13",
    "solution": "Let the third number be 100.\nFirst = 130, second = 140\nSecond : first = 140 : 130 = 14 : 13",
    "exam": "CHSL - 10 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 292,
    "question": "The ratio of red and green sweets in a bag is 3 : 4. If the number of green sweets is 120, how many red sweets are there in the bag?",
    "options": [
      "80",
      "70",
      "90",
      "100"
    ],
    "correct": 2,
    "answer": "90",
    "solution": "4 parts = 120 → 1 part = 30\nRed = 3 × 30 = 90",
    "exam": "CHSL - 11 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 293,
    "question": "Find the mean proportional of 0.72 and 2.85 (rounded to one decimal place).",
    "options": [
      "0.4",
      "2.8",
      "1.4",
      "0.7"
    ],
    "correct": 2,
    "answer": "1.4",
    "solution": "Mean proportional = √(0.72 × 2.85)\n= √2.052\n≈ 1.43 ≈ 1.4",
    "exam": "CHSL - 11 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 294,
    "question": "What should be added to each term of the ratio 5 : 11 so that the ratio becomes 3 : 5?",
    "options": [
      "2",
      "5",
      "6",
      "4"
    ],
    "correct": 3,
    "answer": "4",
    "solution": "Let k be added: (5 + k)/(11 + k) = 3/5\n25 + 5k = 33 + 3k\n2k = 8, so k = 4",
    "exam": "CHSL - 11 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 295,
    "question": "If the mean proportional of 25 and x is 35, find the value of x.",
    "options": [
      "46",
      "49",
      "48",
      "47"
    ],
    "correct": 1,
    "answer": "49",
    "solution": "Mean proportional: 35² = 25 × x\n1225 = 25x\nx = 49",
    "exam": "CHSL - 2 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 296,
    "question": "Two quantities are in the ratio 3 : 5. If the first quantity is 155 kg, find the second quantity (approximately).",
    "options": [
      "150.5 kg",
      "240.6 kg",
      "200.4 kg",
      "258.3 kg"
    ],
    "correct": 3,
    "answer": "258.3 kg",
    "solution": "Second = 155 × 5/3\n= 775/3 ≈ 258.3 kg",
    "exam": "CHSL - 2 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 297,
    "question": "Which is the largest ratio among 3 : 4, 5 : 8, 1 : 2 and 6 : 9?",
    "options": [
      "5 : 8",
      "3 : 4",
      "6 : 9",
      "1 : 2"
    ],
    "correct": 1,
    "answer": "3 : 4",
    "solution": "3/4 = 0.75, 5/8 = 0.625, 1/2 = 0.5, 6/9 ≈ 0.667\nLargest = 3 : 4",
    "exam": "CHSL - 3 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 298,
    "question": "If a : b = 3 : 7 and b : c = 4 : 9, then find a : b : c.",
    "options": [
      "3 : 28 : 9",
      "12 : 28 : 9",
      "12 : 28 : 63",
      "3 : 28 : 63"
    ],
    "correct": 2,
    "answer": "12 : 28 : 63",
    "solution": "Make b common: a : b = 12 : 28, b : c = 28 : 63\na : b : c = 12 : 28 : 63",
    "exam": "CHSL - 3 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 299,
    "question": "An engineering college has four branches named Computer Science (CS), Electronics (EC), Civil (CE) and Mechanical (ME). The numbers of students in these branches are in the ratio 11 : 5 : 6 : 7 respectively. What is the percentage of students of the CS and ME branches in the college (correct to two decimal places)?",
    "options": [
      "61.37%",
      "62.07%",
      "62.37%",
      "61.07%"
    ],
    "correct": 1,
    "answer": "62.07%",
    "solution": "Total parts = 11 + 5 + 6 + 7 = 29\nCS + ME = 11 + 7 = 18 parts\n18/29 × 100 ≈ 62.07%",
    "exam": "CHSL - 3 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 300,
    "question": "When x is added to each of the numbers 7, 11, 18 and 23, the numbers so obtained are in proportion. What is the mean proportional of (x − 1) and (2x − 10)?",
    "options": [
      "98",
      "78",
      "68",
      "48"
    ],
    "correct": 3,
    "answer": "48",
    "solution": "(7 + x)(23 + x) = (11 + x)(18 + x)\n161 + 30x = 198 + 29x → x = 37\nx − 1 = 36, 2x − 10 = 64\nMean proportional = √(36 × 64) = 48",
    "exam": "CHSL - 3 Jul 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 301,
    "question": "A box filled with gift items weighs 25 kg. If the weights of the box and the gift items are in the ratio 1 : 9 respectively, what is the weight of the items (in grams)?",
    "options": [
      "24500",
      "21500",
      "22500",
      "23500"
    ],
    "correct": 2,
    "answer": "22500",
    "solution": "Items = 9/10 × 25 kg = 22.5 kg\n= 22500 g",
    "exam": "CHSL - 4 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 302,
    "question": "Convert 28% into a ratio.",
    "options": [
      "25 : 7",
      "7 : 25",
      "18 : 7",
      "7 : 18"
    ],
    "correct": 1,
    "answer": "7 : 25",
    "solution": "28% = 28/100 = 7/25\nRatio = 7 : 25",
    "exam": "CHSL - 4 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 303,
    "question": "Find the fourth proportional to 2, 6 and 8.",
    "options": [
      "24",
      "12",
      "48",
      "36"
    ],
    "correct": 0,
    "answer": "24",
    "solution": "2 : 6 = 8 : x\nx = 6 × 8 ÷ 2 = 24",
    "exam": "CHSL - 4 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 304,
    "question": "Find the third proportional to 36 and 48.",
    "options": [
      "36",
      "54",
      "48",
      "64"
    ],
    "correct": 3,
    "answer": "64",
    "solution": "Third proportional = 48² ÷ 36\n= 2304 ÷ 36 = 64",
    "exam": "CHSL - 4 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 305,
    "question": "If a : b = 3 : 4, b : c = 2 : 3 and c : d = 5 : 6, then a : b : c : d will be:",
    "options": [
      "15 : 25 : 30 : 36",
      "10 : 20 : 30 : 36",
      "15 : 20 : 30 : 36",
      "15 : 20 : 35 : 36"
    ],
    "correct": 2,
    "answer": "15 : 20 : 30 : 36",
    "solution": "a : b : c = 3 : 4 : 6\nMultiply by 5 to make c = 30: 15 : 20 : 30\nc : d = 5 : 6 = 30 : 36\na : b : c : d = 15 : 20 : 30 : 36",
    "exam": "CHSL - 5 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 306,
    "question": "If 1/M : 1/N : 1/O = 3 : 4 : 5, then what will be the value of M : N : O?",
    "options": [
      "20 : 12 : 15",
      "15 : 20 : 12",
      "12 : 15 : 20",
      "20 : 15 : 12"
    ],
    "correct": 3,
    "answer": "20 : 15 : 12",
    "solution": "M : N : O = 1/3 : 1/4 : 1/5\nMultiply by 60: 20 : 15 : 12",
    "exam": "CHSL - 5 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 307,
    "question": "Find the mean proportional of 0.14 and 2.24.",
    "options": [
      "1.02",
      "0.56",
      "1.12",
      "−2.39"
    ],
    "correct": 1,
    "answer": "0.56",
    "solution": "Mean proportional = √(0.14 × 2.24)\n= √0.3136 = 0.56",
    "exam": "CHSL - 5 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 308,
    "question": "Find the fourth proportional to 1.25, 5.75 and 3.5.",
    "options": [
      "16.1",
      "12.5",
      "4.5",
      "6.5"
    ],
    "correct": 0,
    "answer": "16.1",
    "solution": "Fourth proportional = (5.75 × 3.5) ÷ 1.25\n= 20.125 ÷ 1.25 = 16.1",
    "exam": "CHSL - 5 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 309,
    "question": "A's marks in mathematics are directly proportional to his study time. With 6 hours of study, A gets 70 marks. What should his study time be (approximately) to get 90 marks?",
    "options": [
      "8 hours",
      "7 hours",
      "7.7 hours",
      "8.3 hours"
    ],
    "correct": 2,
    "answer": "7.7 hours",
    "solution": "Marks ∝ time → 70/6 = 90/t\nt = 90 × 6 ÷ 70 = 54/7 ≈ 7.7 hours",
    "exam": "CHSL - 8 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 310,
    "question": "Two numbers are in the ratio 2 : 3. Their sum is 135. Find the numbers.",
    "options": [
      "50, 85",
      "45, 90",
      "54, 81",
      "60, 75"
    ],
    "correct": 2,
    "answer": "54, 81",
    "solution": "One part = 135 ÷ 5 = 27\nNumbers = 2 × 27 = 54 and 3 × 27 = 81",
    "exam": "CHSL - 8 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 311,
    "question": "Find the mean proportional between 25 and 81.",
    "options": [
      "36",
      "12",
      "81",
      "45"
    ],
    "correct": 3,
    "answer": "45",
    "solution": "Mean proportional = √(25 × 81)\n= 5 × 9 = 45",
    "exam": "CHSL - 8 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 312,
    "question": "If A : B = 2 : 3 and B : C = 7 : 8, find A : C.",
    "options": [
      "12 : 7",
      "7 : 12",
      "7 : 2",
      "4 : 7"
    ],
    "correct": 1,
    "answer": "7 : 12",
    "solution": "A : B : C = 14 : 21 : 24\nA : C = 14 : 24 = 7 : 12",
    "exam": "CHSL - 8 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 313,
    "question": "Two numbers are respectively 30% and 60% more than a third number. What is the ratio of the two numbers?",
    "options": [
      "13 : 16",
      "13 : 17",
      "11 : 15",
      "12 : 13"
    ],
    "correct": 0,
    "answer": "13 : 16",
    "solution": "Let the third number be 100.\nNumbers are 130 and 160.\nRatio = 130 : 160 = 13 : 16",
    "exam": "CHSL - 9 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 314,
    "question": "The total income of three families is ₹72,000. Their expenditures are 80%, 85% and 75% of their incomes respectively. If their savings are in the ratio 8 : 9 : 20, what is the income of the second family?",
    "options": [
      "₹16,000",
      "₹32,000",
      "₹24,000",
      "₹40,000"
    ],
    "correct": 2,
    "answer": "₹24,000",
    "solution": "Savings are 20%, 15% and 25% of incomes.\n0.2a : 0.15b : 0.25c = 8 : 9 : 20 → a : b : c = 40 : 60 : 80 = 2 : 3 : 4\nSecond income = 3/9 × 72000 = ₹24,000",
    "exam": "CHSL - 9 Jul 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 315,
    "question": "The age of a tree depends on the number of rings in its trunk. The value of such a tree is proportional to its age. If a tree with 40 rings and age 50 years is worth ₹50,000, then the age of a tree with 30 rings is ____ years and its value is ₹______.",
    "options": [
      "37.5, 57,500",
      "57.5, 57,500",
      "57.5, 37,500",
      "37.5, 37,500"
    ],
    "correct": 3,
    "answer": "37.5, 37,500",
    "solution": "Age per ring = 50/40 = 1.25 years\nAge with 30 rings = 37.5 years\nValue = 50000 × 37.5/50 = ₹37,500",
    "exam": "CHSL - 9 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 316,
    "question": "If A : B = 5 : 8 and B : C = 7 : 8, find the value of A : C.",
    "options": [
      "35 : 64",
      "35 : 56",
      "34 : 64",
      "55 : 30"
    ],
    "correct": 0,
    "answer": "35 : 64",
    "solution": "A : B : C = 5×7 : 8×7 : 8×8 = 35 : 56 : 64\nA : C = 35 : 64",
    "exam": "CHSL - 9 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 317,
    "question": "The number of students in a school is 640, of which 400 are boys. Find the ratio of the number of girls to the number of boys.",
    "options": [
      "5 : 6",
      "3 : 5",
      "4 : 5",
      "8 : 5"
    ],
    "correct": 1,
    "answer": "3 : 5",
    "solution": "Girls = 640 − 400 = 240\nGirls : Boys = 240 : 400 = 3 : 5",
    "exam": "CHSL - 9 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 318,
    "question": "Let a be a positive number and b = 4/a. What is the mean proportional of a and b?",
    "options": [
      "a",
      "3",
      "2",
      "4"
    ],
    "correct": 2,
    "answer": "2",
    "solution": "Mean proportional = √(ab)\n= √(a × 4/a) = √4 = 2",
    "exam": "CPO - 28 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 319,
    "question": "Arrange the following ratios in ascending order.\n3 : 4, 3 : 5, 2 : 11, 7 : 2",
    "options": [
      "3 : 5 < 2 : 11 < 3 : 4 < 7 : 2",
      "2 : 11 < 3 : 5 < 3 : 4 < 7 : 2",
      "7 : 2 < 3 : 4 < 3 : 5 < 2 : 11",
      "3 : 4 < 3 : 5 < 2 : 11 < 7 : 2"
    ],
    "correct": 1,
    "answer": "2 : 11 < 3 : 5 < 3 : 4 < 7 : 2",
    "solution": "As decimals: 3/4 = 0.75, 3/5 = 0.6, 2/11 ≈ 0.18, 7/2 = 3.5\nAscending: 2 : 11 < 3 : 5 < 3 : 4 < 7 : 2",
    "exam": "CPO - 28 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 320,
    "question": "What is the ratio between S and T if S is 75% of T?",
    "options": [
      "2 : 3",
      "4 : 3",
      "75 : 1",
      "3 : 4"
    ],
    "correct": 3,
    "answer": "3 : 4",
    "solution": "S = 0.75T = (3/4)T\nS : T = 3 : 4",
    "exam": "CPO - 28 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 321,
    "question": "In a school, the total number of boys is 20% more than the total number of girls. What is the ratio of the number of boys to that of girls in the school?",
    "options": [
      "6 : 5",
      "4 : 5",
      "5 : 3",
      "5 : 6"
    ],
    "correct": 0,
    "answer": "6 : 5",
    "solution": "Girls = 100, boys = 120\nRatio = 120 : 100 = 6 : 5",
    "exam": "CPO - 29 Jun 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 322,
    "question": "42% of Ranita's weekly income is equal to 56% of Bhaskar's weekly income. If Bhaskar's weekly income was raised by ₹200, while Ranita's weekly income did not change, the ratio of the weekly incomes of Ranita and Bhaskar, respectively, would have been 5 : 4. What is Ranita's weekly income (in ₹)?",
    "options": [
      "3000",
      "4000",
      "3600",
      "4200"
    ],
    "correct": 1,
    "answer": "4000",
    "solution": "0.42R = 0.56B gives R : B = 4 : 3, so B = 0.75R\nR/(0.75R + 200) = 5/4\n4R = 3.75R + 1000\nR = ₹4000",
    "exam": "CPO - 29 Jun 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 323,
    "question": "If (5x + 3y)/(5x − 3y) = 7/3, then find x : y.",
    "options": [
      "2 : 3",
      "5 : 3",
      "3 : 2",
      "3 : 5"
    ],
    "correct": 2,
    "answer": "3 : 2",
    "solution": "3(5x + 3y) = 7(5x − 3y)\n15x + 9y = 35x − 21y\n20x = 30y, so x : y = 3 : 2",
    "exam": "CPO - 29 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 324,
    "question": "The cost of a diamond is directly proportional to the square of its weight. The cost of the diamond is Rs. 87880. It breaks into two pieces whose weights are in the ratio of 5 : 8. What is the loss incurred because of the breakage?",
    "options": [
      "Rs. 41600",
      "Rs. 32600",
      "Rs. 52600",
      "Rs. 36400"
    ],
    "correct": 0,
    "answer": "Rs. 41600",
    "solution": "Whole weight = 13 units, cost ∝ 13² = 169 → 1 unit = 87880 ÷ 169 = 520\nPieces: 5² + 8² = 89 units = 46280\nLoss = 87880 − 46280 = Rs. 41600",
    "exam": "GD Con - 24 Feb 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 325,
    "question": "Rs. 9900 is divided among X, Y and Z in the ratio of 7 : 12 : 14 respectively. What is the share of Y?",
    "options": [
      "Rs. 900",
      "Rs. 3600",
      "Rs. 2100",
      "Rs. 4200"
    ],
    "correct": 1,
    "answer": "Rs. 3600",
    "solution": "Total parts = 33, 1 part = 9900 ÷ 33 = 300\nY = 12 × 300 = Rs. 3600",
    "exam": "GD Con - 24 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 326,
    "question": "In a bag, the ratio of black balls to white balls is 7 : 4. If there are 44 white balls, find the total number of balls in the bag.",
    "options": [
      "112",
      "110",
      "128",
      "121"
    ],
    "correct": 3,
    "answer": "121",
    "solution": "4 parts = 44 → 1 part = 11\nTotal = 11 parts = 121",
    "exam": "GD Con - 24 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 327,
    "question": "If x : y = 3 : 5 and z : w = 2x : 5y, then what is the value of xz : yw?",
    "options": [
      "18 : 125",
      "19 : 75",
      "18 : 75",
      "18 : 65"
    ],
    "correct": 0,
    "answer": "18 : 125",
    "solution": "z/w = 2x/(5y) = (2 × 3)/(5 × 5) = 6/25\nxz/yw = (x/y)(z/w) = (3/5)(6/25) = 18/125",
    "exam": "GD Con - 24 Feb 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 328,
    "question": "The ratio of incomes of Anil and Vikas is 8 : 5. If Vikas gets Rs. 3000 less than Anil, then what is the total income of Anil and Vikas?",
    "options": [
      "Rs. 14000",
      "Rs. 13000",
      "Rs. 8000",
      "Rs. 5000"
    ],
    "correct": 1,
    "answer": "Rs. 13000",
    "solution": "3 parts = 3000 → 1 part = 1000\nTotal = 13 parts = Rs. 13000",
    "exam": "GD Con - 24 Feb 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 329,
    "question": "If p : q = 6 : 5, then what is the value of (6p + 5q) : (6p − 5q)?",
    "options": [
      "45 : 16",
      "35 : 7",
      "81 : 7",
      "61 : 11"
    ],
    "correct": 3,
    "answer": "61 : 11",
    "solution": "Take p = 6, q = 5\n6p + 5q = 36 + 25 = 61\n6p − 5q = 36 − 25 = 11\nRatio = 61 : 11",
    "exam": "GD Con - 24 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 330,
    "question": "If x = (3/8)y and y = (3/4)z, then what is the value of x : y : z?",
    "options": [
      "9 : 25 : 31",
      "9 : 24 : 34",
      "9 : 24 : 32",
      "9 : 8 : 31"
    ],
    "correct": 2,
    "answer": "9 : 24 : 32",
    "solution": "Let z = 32, then y = 3/4 × 32 = 24\nx = 3/8 × 24 = 9\nx : y : z = 9 : 24 : 32",
    "exam": "GD Con - 24 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 331,
    "question": "The ratio of two numbers is 3 : 5. If their product is 3375, what is the sum of the two numbers?",
    "options": [
      "75",
      "120",
      "90",
      "135"
    ],
    "correct": 1,
    "answer": "120",
    "solution": "Numbers are 3k and 5k, so 15k² = 3375\nk² = 225 → k = 15\nSum = 8k = 120",
    "exam": "GD Con - 26 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 332,
    "question": "Rs. 7400 is divided among A, B and C in the ratio 9 : 12 : 16 respectively. What is B's share?",
    "options": [
      "Rs. 2600",
      "Rs. 9200",
      "Rs. 1800",
      "Rs. 2400"
    ],
    "correct": 3,
    "answer": "Rs. 2400",
    "solution": "Total parts = 9 + 12 + 16 = 37\nOne part = 7400 ÷ 37 = 200\nB's share = 12 × 200 = Rs. 2400",
    "exam": "GD Con - 26 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 333,
    "question": "The ratio of three numbers is 9 : 8 : 7. If the sum of the three numbers is 480, then what is the largest number among the three numbers?",
    "options": [
      "170",
      "180",
      "160",
      "140"
    ],
    "correct": 1,
    "answer": "180",
    "solution": "Total parts = 24, one part = 480 ÷ 24 = 20\nLargest = 9 × 20 = 180",
    "exam": "GD Con - 26 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 334,
    "question": "If 4P = 5Q and 3Q = 4R, then what is the value of P : Q : R?",
    "options": [
      "7 : 6 : 2",
      "25 : 16 : 10",
      "10 : 8 : 3",
      "5 : 4 : 3"
    ],
    "correct": 3,
    "answer": "5 : 4 : 3",
    "solution": "4P = 5Q → P : Q = 5 : 4\n3Q = 4R → Q : R = 4 : 3\nP : Q : R = 5 : 4 : 3",
    "exam": "GD Con - 26 Feb 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 335,
    "question": "If 70 percent of X1 = (6/7) of X2, then what is X1 : X2?",
    "options": [
      "60 : 49",
      "30 : 7",
      "30 : 49",
      "7 : 30"
    ],
    "correct": 0,
    "answer": "60 : 49",
    "solution": "(7/10) X1 = (6/7) X2\nX1/X2 = (6/7) × (10/7) = 60/49\nX1 : X2 = 60 : 49",
    "exam": "GD Con - 26 Feb 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 336,
    "question": "If P : Q = 5 : 3 and Q : R = 2 : 5, then what is the value of Q : (P + R)?",
    "options": [
      "5 : 21",
      "4 : 17",
      "6 : 25",
      "2 : 13"
    ],
    "correct": 2,
    "answer": "6 : 25",
    "solution": "Make Q equal: P : Q = 10 : 6, Q : R = 6 : 15\nP : Q : R = 10 : 6 : 15\nQ : (P + R) = 6 : 25",
    "exam": "GD Con - 26 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 337,
    "question": "Two numbers are in the ratio 8 : 9. If the sum of the two numbers is 102, what is the difference between the two numbers?",
    "options": [
      "9",
      "8",
      "6",
      "17"
    ],
    "correct": 2,
    "answer": "6",
    "solution": "Total parts = 17, one part = 102 ÷ 17 = 6\nDifference = 9 − 8 = 1 part = 6",
    "exam": "GD Con - 26 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 338,
    "question": "If G : H = 3 : 7, then what is the value of G : (G + H)?",
    "options": [
      "10 : 3",
      "6 : 7",
      "3 : 10",
      "3 : 7"
    ],
    "correct": 2,
    "answer": "3 : 10",
    "solution": "G = 3, H = 7, so G + H = 10\nG : (G + H) = 3 : 10",
    "exam": "GD Con - 27 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 339,
    "question": "Three numbers are in the ratio of 3 : 5 : 8. If the sum of the largest and the smallest number is 8800, then what is the difference of the largest and the smallest number?",
    "options": [
      "2400",
      "1600",
      "4000",
      "800"
    ],
    "correct": 2,
    "answer": "4000",
    "solution": "Largest + smallest = 8k + 3k = 11k = 8800, so k = 800\nDifference = 8k − 3k = 5k = 5 × 800 = 4000",
    "exam": "GD Con - 27 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 340,
    "question": "Three numbers A, B and C are in the ratio of 5 : 4 : 3 respectively. If C is 18 less than the sum of A and B, then what is the value of B?",
    "options": [
      "18",
      "12",
      "15",
      "9"
    ],
    "correct": 1,
    "answer": "12",
    "solution": "A + B − C = 5k + 4k − 3k = 6k = 18\nk = 3\nB = 4k = 12",
    "exam": "GD Con - 27 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 341,
    "question": "If A : B = 7 : 4, then what is the value of (A + B) : (A − B)?",
    "options": [
      "11 : 3",
      "11 : 6",
      "11 : 5",
      "11 : 4"
    ],
    "correct": 0,
    "answer": "11 : 3",
    "solution": "Let A = 7k, B = 4k\nA + B = 11k, A − B = 3k\nRatio = 11 : 3",
    "exam": "GD Con - 27 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 342,
    "question": "Two numbers are in the ratio 49 : 64. If both numbers are increased by 10, their ratio becomes 54 : 69. What is the difference between the two numbers?",
    "options": [
      "60",
      "15",
      "30",
      "95"
    ],
    "correct": 2,
    "answer": "30",
    "solution": "Let numbers be 49k and 64k\n(49k + 10)/(64k + 10) = 54/69\n69(49k + 10) = 54(64k + 10) gives 3381k + 690 = 3456k + 540, so k = 2\nDifference = 15k = 30",
    "exam": "GD Con - 27 Feb 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 343,
    "question": "The ratio between the monthly incomes of P and Q is 7 : 6 and the ratio between their expenditures is 6 : 5. If they save ₹480 each, then find P's monthly income.",
    "options": [
      "₹6,240",
      "₹2,880",
      "₹2,400",
      "₹3,360"
    ],
    "correct": 3,
    "answer": "₹3,360",
    "solution": "Incomes 7x and 6x; expenditures 7x − 480 and 6x − 480.\n(7x − 480) : (6x − 480) = 6 : 5 → 35x − 2400 = 36x − 2880 → x = 480.\nP's income = 7 × 480 = ₹3,360.",
    "exam": "MTS - 11 Nov 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 344,
    "question": "If 40 : 35 :: 35 : x, find the value of x.",
    "options": [
      "245/8",
      "49/14",
      "49/8",
      "49/16"
    ],
    "correct": 0,
    "answer": "245/8",
    "solution": "40 × x = 35 × 35 = 1225.\nx = 1225 ÷ 40 = 245/8.",
    "exam": "MTS - 12 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 345,
    "question": "A's income and expenditure are in the ratio 5 : 4. If his total savings are ₹56,000, what is his expenditure in ₹?",
    "options": [
      "4,42,000",
      "2,42,000",
      "2,24,000",
      "2,44,000"
    ],
    "correct": 2,
    "answer": "2,24,000",
    "solution": "Savings = 5 − 4 = 1 part = ₹56,000.\nExpenditure = 4 parts = 4 × 56,000 = ₹2,24,000.",
    "exam": "MTS - 12 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 346,
    "question": "Find the number that must be added to the terms of the ratio 11 : 29 to make it equal to 11 : 20.",
    "options": [
      "12",
      "10",
      "11",
      "9"
    ],
    "correct": 2,
    "answer": "11",
    "solution": "(11 + x) ÷ (29 + x) = 11/20.\n220 + 20x = 319 + 11x → 9x = 99 → x = 11.",
    "exam": "MTS - 13 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 347,
    "question": "The ratio of two numbers is 15 : 26. If the difference between the numbers is 352, then find the smallest number.",
    "options": [
      "238",
      "480",
      "832",
      "840"
    ],
    "correct": 1,
    "answer": "480",
    "solution": "Difference = 26 − 15 = 11 parts = 352, so 1 part = 32.\nSmaller number = 15 × 32 = 480.",
    "exam": "MTS - 13 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 348,
    "question": "If 49 : x :: x : 81 and 64 : y :: y : 169, where x and y are both natural numbers, then find the value of 2x + 3y.",
    "options": [
      "348",
      "312",
      "438",
      "126"
    ],
    "correct": 2,
    "answer": "438",
    "solution": "x is the mean proportional: x = √(49 × 81) = 7 × 9 = 63\ny = √(64 × 169) = 8 × 13 = 104\n2x + 3y = 126 + 312 = 438",
    "exam": "MTS - 13 Nov 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 349,
    "question": "When x is added to each of 2, 3, 30 and 35, then the numbers obtained in this order are in proportion. What is the second largest part in the proportion?",
    "options": [
      "35",
      "45",
      "30",
      "40"
    ],
    "correct": 0,
    "answer": "35",
    "solution": "(2 + x)(35 + x) = (3 + x)(30 + x)\n70 + 37x = 90 + 33x → x = 5\nNumbers: 7, 8, 35, 40\nSecond largest = 35",
    "exam": "MTS - 14 Nov 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 350,
    "question": "The scale of a map is given as 1:250. Two cities are 6.5 km apart on the map. The actual distance between them is",
    "options": [
      "1625 km",
      "1250 km",
      "1000 km",
      "1200 km"
    ],
    "correct": 0,
    "answer": "1625 km",
    "solution": "Actual distance = map distance × 250\n6.5 × 250 = 1625 km",
    "exam": "MTS - 14 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 351,
    "question": "If 45% of the sum of the two numbers is equal to 60% of the difference between the two numbers, find the ratio of the smallest number to the greatest number.",
    "options": [
      "3 : 4",
      "1 : 7",
      "7 : 1",
      "4 : 3"
    ],
    "correct": 1,
    "answer": "1 : 7",
    "solution": "Let numbers be a > b\n0.45(a + b) = 0.60(a − b) → 3(a + b) = 4(a − b)\na = 7b\nSmallest : greatest = 1 : 7",
    "exam": "MTS - 14 Nov 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 352,
    "question": "The quantity of milk ordered on the first, second, third and fourth day of a four day ceremony is in the proportion of 30 litres, 24 litres, 35 litres and 'x' litres, respectively. Find the quantity of milk (in litres) ordered on the fourth day.",
    "options": [
      "26",
      "32",
      "30",
      "28"
    ],
    "correct": 3,
    "answer": "28",
    "solution": "30 : 24 :: 35 : x\nx = 24 × 35 ÷ 30 = 28 litres",
    "exam": "MTS - 14 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 353,
    "question": "If x : 6 :: 6 : y and x : y :: y : 6, then which of the options below gives the correct values of x and y in that order?",
    "options": [
      "6 and 12",
      "12 and 12",
      "12 and 6",
      "6 and 6"
    ],
    "correct": 3,
    "answer": "6 and 6",
    "solution": "From the first: xy = 36\nFrom the second: y² = 6x → x = y²/6\ny³/6 = 36 → y³ = 216 → y = 6, x = 6",
    "exam": "MTS - 14 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 354,
    "question": "A group of 9 people can survive on ₹8,100 for 30 days. How long can a group of 7 people survive on ₹8,400?",
    "options": [
      "40 days",
      "43 days",
      "25 days",
      "31 days"
    ],
    "correct": 0,
    "answer": "40 days",
    "solution": "Cost per person per day = 8100 ÷ (9 × 30) = ₹30\nDays = 8400 ÷ (7 × 30) = 40 days",
    "exam": "MTS - 14 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 355,
    "question": "The mean proportional between the numbers p and q is 8. Which of the following pairs of numbers can be the values of p and q?",
    "options": [
      "16 and 4",
      "10 and 6",
      "12 and 3",
      "12 and 16"
    ],
    "correct": 0,
    "answer": "16 and 4",
    "solution": "Mean proportional = √(pq) = 8, so pq = 64\n16 × 4 = 64, which fits\nThe other pairs give 60, 36 and 192",
    "exam": "MTS - 15 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 356,
    "question": "The ratio of the incomes of Rama and Ganga is 4 : 3 and the ratio of their expenditures is 3 : 2. If each person saves ₹2,700, then find their expenditures, respectively.",
    "options": [
      "₹8,000 and ₹5,400",
      "₹8,100 and ₹5,400",
      "₹8,000 and ₹5,000",
      "₹8,100 and ₹5,000"
    ],
    "correct": 1,
    "answer": "₹8,100 and ₹5,400",
    "solution": "Incomes 4x, 3x; expenditures 3y, 2y\n4x − 3y = 2700 and 3x − 2y = 2700\nSolving: x = 2700, y = 2700\nExpenditures = 3y = ₹8,100 and 2y = ₹5,400",
    "exam": "MTS - 15 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 357,
    "question": "The number of schools in a city is directly proportional to the population of the city. In 2020, there were 125 schools and the population of the city was 1,80,000. In 2023, the number of schools in the city is 180. What is the percentage increase in the population of the city from 2020 to 2023?",
    "options": [
      "44%",
      "46%",
      "42%",
      "45%"
    ],
    "correct": 0,
    "answer": "44%",
    "solution": "Population grows in the same ratio as schools\n180 ÷ 125 = 1.44\nIncrease = 44%",
    "exam": "MTS - 16 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 358,
    "question": "If 12 : x :: x : 27 and 25 : y :: y : 36, where x and y are both positive numbers, then find x : y.",
    "options": [
      "5 : 6",
      "7 : 9",
      "3 : 5",
      "4 : 7"
    ],
    "correct": 2,
    "answer": "3 : 5",
    "solution": "x² = 12 × 27 = 324, so x = 18\ny² = 25 × 36 = 900, so y = 30\nx : y = 18 : 30 = 3 : 5",
    "exam": "MTS - 16 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 359,
    "question": "What should be subtracted from 30, 56, 40 and 76 so that the remaining numbers may be proportional?",
    "options": [
      "10",
      "4",
      "8",
      "6"
    ],
    "correct": 1,
    "answer": "4",
    "solution": "(30 − x)(76 − x) = (56 − x)(40 − x)\n2280 − 106x = 2240 − 96x\n10x = 40 → x = 4",
    "exam": "MTS - 16 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 360,
    "question": "The ratio of prices of coffee and tea is 5 : 7 and the ratio of their quantities consumed by a family is 7 : 9. Find the ratio of expenditures on coffee and tea.",
    "options": [
      "7 : 5",
      "7 : 9",
      "9 : 5",
      "5 : 9"
    ],
    "correct": 3,
    "answer": "5 : 9",
    "solution": "Expenditure = price × quantity\nCoffee : tea = (5 × 7) : (7 × 9) = 35 : 63\n= 5 : 9",
    "exam": "MTS - 17 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 361,
    "question": "Shankar comes to buy a T-shirt in a showroom. He purchases a shirt which costs ₹1,020 after a discount. He pays his bill in the form of 50 paise, 20 paise and 10 paise coins in the ratio 2 : 3 : 4 (assume for the sake of the problem). What is the number of 10 paise coins he used to pay his bill?",
    "options": [
      "1020",
      "2040",
      "1530",
      "510"
    ],
    "correct": 1,
    "answer": "2040",
    "solution": "Value of one set (2, 3, 4 coins) = 2×0.50 + 3×0.20 + 4×0.10 = ₹2\nNumber of sets = 1020 ÷ 2 = 510\n10 paise coins = 4 × 510 = 2040",
    "exam": "MTS - 17 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 362,
    "question": "The length of a violin string varies inversely with the frequency of its vibrations. The frequency of a 14-inch-long violin string is 450 cycles per second. Find the frequency of a 12-inch violin string.",
    "options": [
      "510 cycles per second",
      "525 cycles per second",
      "520 cycles per second",
      "515 cycles per second"
    ],
    "correct": 1,
    "answer": "525 cycles per second",
    "solution": "Length × frequency is constant\n14 × 450 = 12 × f\nf = 6300 ÷ 12 = 525 cycles per second",
    "exam": "MTS - 17 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 363,
    "question": "What is the mean proportional between 9 and 25?",
    "options": [
      "34",
      "16",
      "15",
      "17"
    ],
    "correct": 2,
    "answer": "15",
    "solution": "Mean proportional = √(9 × 25)\n= √225 = 15",
    "exam": "MTS - 18 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 364,
    "question": "A sum of ₹2,244 is divided between P and Q. If Q = 7/11 (Q + P), then share of Q is equal to:",
    "options": [
      "₹1,432",
      "₹1,438",
      "₹1,428",
      "₹1,444"
    ],
    "correct": 2,
    "answer": "₹1,428",
    "solution": "Q + P = 2244\nQ = 7/11 × 2244 = 7 × 204\n= ₹1428",
    "exam": "MTS - 18 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 365,
    "question": "If 4% of (A + B) is equal to 28% of (A − B), then find A : B.",
    "options": [
      "3 : 4",
      "4 : 3",
      "2 : 3",
      "1 : 3"
    ],
    "correct": 1,
    "answer": "4 : 3",
    "solution": "4(A + B) = 28(A − B), so A + B = 7A − 7B\n8B = 6A\nA : B = 8 : 6 = 4 : 3",
    "exam": "MTS - 1 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 366,
    "question": "Sunil, Basid, Vikram, and Kuldeep receive salaries in the ratio of 3 : 7 : 8 : 13. If the difference between the salaries of Sunil and Basid is ₹2,000, then what is the difference between the salaries (in ₹) of Vikram and Kuldeep?",
    "options": [
      "2,400",
      "2,200",
      "2,000",
      "2,500"
    ],
    "correct": 3,
    "answer": "2,500",
    "solution": "Basid − Sunil = 7k − 3k = 4k = 2000, so k = 500\nKuldeep − Vikram = 13k − 8k = 5k\n5 × 500 = ₹2,500",
    "exam": "MTS - 1 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 367,
    "question": "If apples and pears in a basket are in the ratio of 5 : 8, then find the percentage of pears (correct to two decimal places) in the basket.",
    "options": [
      "63.45%",
      "61.54%",
      "59.44%",
      "69.5%"
    ],
    "correct": 1,
    "answer": "61.54%",
    "solution": "Pears = 8 parts of 13\n8/13 × 100 ≈ 61.54%",
    "exam": "MTS - 21 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 368,
    "question": "If p is directly proportional to q and p = 7 when q = 6, then what is the value of p when q = 21?",
    "options": [
      "24.5",
      "25.0",
      "24.0",
      "23.5"
    ],
    "correct": 0,
    "answer": "24.5",
    "solution": "p/q is constant = 7/6\np = 7/6 × 21 = 24.5",
    "exam": "MTS - 21 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 369,
    "question": "In a box, Refrigerator covers and Washing Machine covers are in the ratio of 7 : 11. If the Washing Machine covers are 660, how many Refrigerator covers are there?",
    "options": [
      "420",
      "400",
      "410",
      "430"
    ],
    "correct": 0,
    "answer": "420",
    "solution": "11 parts = 660 → 1 part = 60\nRefrigerator covers = 7 × 60 = 420",
    "exam": "MTS - 22 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 370,
    "question": "Find the fourth proportional of 4a + 7, 11a + 3 and 6a if a = 2.",
    "options": [
      "25",
      "15",
      "30",
      "20"
    ],
    "correct": 3,
    "answer": "20",
    "solution": "With a = 2 the numbers are 15, 25 and 12\nFourth proportional = 25 × 12 ÷ 15 = 20",
    "exam": "MTS - 22 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 371,
    "question": "What should be added to each of the four numbers 5, 19, 7 and 25 to make them proportional?",
    "options": [
      "2",
      "1",
      "3",
      "4"
    ],
    "correct": 0,
    "answer": "2",
    "solution": "(5 + x) : (19 + x) = (7 + x) : (25 + x)\n(5 + x)(25 + x) = (19 + x)(7 + x)\n125 + 30x = 133 + 26x\nx = 2",
    "exam": "MTS - 23 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 372,
    "question": "The price ratio between wheat and rice is 9 : 11, whereas the household consumption ratio is 11 : 13. Calculate the ratio of expenses related to rice and wheat.",
    "options": [
      "13 : 7",
      "7 : 13",
      "13 : 9",
      "9 : 13"
    ],
    "correct": 2,
    "answer": "13 : 9",
    "solution": "Expense = price × consumption\nWheat = 9 × 11 = 99, rice = 11 × 13 = 143\nRice : wheat = 143 : 99 = 13 : 9",
    "exam": "MTS - 23 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 373,
    "question": "The ratio of per kg market price of rice to that of wheat flour is 7 : 9 and the ratio of their quantities consumed by a family is 9 : 11. Find the ratio of the family's expenditure on rice to that on wheat flour.",
    "options": [
      "7 : 11",
      "11 : 9",
      "7 : 9",
      "9 : 11"
    ],
    "correct": 0,
    "answer": "7 : 11",
    "solution": "Expenditure = price × quantity\nRice : wheat flour = 7 × 9 : 9 × 11 = 63 : 99\n= 7 : 11",
    "exam": "MTS - 23 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 374,
    "question": "The number of marbles in three bags is in the ratio of 2 : 3 : 4. If 12 marbles are added to each bag, then the ratio changed to 8 : 11 : 14. The total number of marbles in the beginning was:",
    "options": [
      "200",
      "126",
      "162",
      "216"
    ],
    "correct": 2,
    "answer": "162",
    "solution": "Let bags be 2x, 3x, 4x\n(2x + 12) : (3x + 12) = 8 : 11\n22x + 132 = 24x + 96, so x = 18\nTotal = 9x = 162",
    "exam": "MTS - 28 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 375,
    "question": "The ratio of the I class and II class AC train coach fares between two stations is 5 : 3, and that of the number of passengers travelling between the two stations by I class and II classes AC coach is 3 : 10. If on a particular day ₹37,080 is collected from passengers travelling between the two stations, then find the amount collected from second class AC coach passengers.",
    "options": [
      "₹22,047",
      "₹24,720",
      "₹20,247",
      "₹27,420"
    ],
    "correct": 1,
    "answer": "₹24,720",
    "solution": "Collection ratio = 5 × 3 : 3 × 10 = 15 : 30 = 1 : 2\nII class share = 2/3 × 37080\n= ₹24,720",
    "exam": "MTS - 28 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 376,
    "question": "If 30% of P = 0.6 of Q = 1/3 of R, then P : Q : R is:",
    "options": [
      "5 : 10 : 9",
      "10 : 5 : 9",
      "5 : 10 : 7",
      "10 : 5 : 7"
    ],
    "correct": 1,
    "answer": "10 : 5 : 9",
    "solution": "Let 0.3P = 0.6Q = R/3 = k\nP = 10k/3, Q = 5k/3, R = 3k\nP : Q : R = 10 : 5 : 9",
    "exam": "MTS - 28 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 377,
    "question": "In a ration shop, there is a certain amount of cereals to distribute to 42 families for 15 days. If 48 kg of cereals can be distributed to 30 families for 7 days, then the quantity of cereals already in the shop was:",
    "options": [
      "84 kg",
      "96 kg",
      "112 kg",
      "144 kg"
    ],
    "correct": 3,
    "answer": "144 kg",
    "solution": "48 kg serves 30 × 7 = 210 family-days\nNeeded: 42 × 15 = 630 family-days\nQuantity = 48 × 630 ÷ 210 = 144 kg",
    "exam": "MTS - 28 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 378,
    "question": "If 5 + x, 2x + 7, 6x + 9 and y are in proportion when x = 2, then find the value of y.",
    "options": [
      "33",
      "42",
      "45",
      "28"
    ],
    "correct": 0,
    "answer": "33",
    "solution": "With x = 2 the terms are 7, 11, 21 and y.\n7 : 11 = 21 : y\ny = 11 × 21 ÷ 7 = 33",
    "exam": "MTS - 29 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 379,
    "question": "Express 29.5% as a ratio in the simplest form.",
    "options": [
      "59 : 200",
      "59 : 100",
      "200 : 59",
      "100 : 59"
    ],
    "correct": 0,
    "answer": "59 : 200",
    "solution": "29.5% = 29.5/100 = 295/1000\n= 59/200 → 59 : 200",
    "exam": "MTS - 29 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 380,
    "question": "If P (P > 0) is the least possible number that must be subtracted from 7, 9 and 12 so that the resulting numbers are in continued proportion, then the value of P² + 1 is:",
    "options": [
      "3",
      "10",
      "12",
      "8"
    ],
    "correct": 1,
    "answer": "10",
    "solution": "Continued proportion: (9 − P)² = (7 − P)(12 − P)\n81 − 18P + P² = 84 − 19P + P²\nP = 3, so P² + 1 = 10",
    "exam": "MTS - 29 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 381,
    "question": "The weight of a sphere is jointly proportional to the cube of its radius and the density of the material of which it is made. The radii of two spheres are 17 : 8 and the densities of materials 3 : 4. If the weight of the second sphere is 40 kg, then the approximate weight of the first sphere is:",
    "options": [
      "287.87 kg",
      "96 kg",
      "230 kg",
      "123.26 kg"
    ],
    "correct": 0,
    "answer": "287.87 kg",
    "solution": "W ∝ r³ × d\nW₁ : W₂ = (17³ × 3) : (8³ × 4) = 14739 : 2048\nW₁ = 40 × 14739 ÷ 2048 ≈ 287.87 kg",
    "exam": "MTS - 30 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 382,
    "question": "Aman, Bheema and Rehman play cricket. The ratio of Aman's runs to Bheema's runs and Bheema's runs to Rehman's runs is 5 : 4. They make together 549 runs. How many runs did Rehman make?",
    "options": [
      "108",
      "132",
      "144",
      "158"
    ],
    "correct": 2,
    "answer": "144",
    "solution": "A : B = 5 : 4 and B : R = 5 : 4\nA : B : R = 25 : 20 : 16 (total 61 parts)\nOne part = 549 ÷ 61 = 9\nRehman = 16 × 9 = 144",
    "exam": "MTS - 30 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 383,
    "question": "A bag contains coins of 1 rupee, 0.5 rupee and 0.25 rupee in the ratio of 5 : 6 : 8. If the total amount of money in the bag is ₹420, find the number of coins of type 1 rupee, 0.5 rupee and 0.25 rupee.",
    "options": [
      "212, 232, 312",
      "210, 252, 336",
      "216, 252, 292",
      "208, 272, 352"
    ],
    "correct": 1,
    "answer": "210, 252, 336",
    "solution": "Value ratio = 5×1 : 6×0.5 : 8×0.25 = 5 : 3 : 2\n10 parts = ₹420, so 1 part = ₹42\nValues: ₹210, ₹126, ₹84\nCoins: 210, 126 ÷ 0.5 = 252, 84 ÷ 0.25 = 336",
    "exam": "MTS - 30 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 384,
    "question": "In a college, 20% of the number of boys are equal to three-fourth of the number of girls. What is the ratio of boys and girls in that college?",
    "options": [
      "5 : 3",
      "13 : 4",
      "7 : 6",
      "15 : 4"
    ],
    "correct": 3,
    "answer": "15 : 4",
    "solution": "0.2B = 0.75G\nB/G = 0.75 ÷ 0.2 = 15/4\nRatio = 15 : 4",
    "exam": "MTS - 30 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 385,
    "question": "In a park there are rabbits and pigeons in the ratio 4 : 9. If legs are counted, the total number of legs is 340. Find the number of rabbits.",
    "options": [
      "70",
      "30",
      "20",
      "40"
    ],
    "correct": 3,
    "answer": "40",
    "solution": "Rabbits = 4x (4 legs each), pigeons = 9x (2 legs each)\n16x + 18x = 34x = 340, so x = 10\nRabbits = 40",
    "exam": "MTS - 30 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 386,
    "question": "The ratio of the number of boys to that of girls in a school is 7 : 9. If the number of girls in the school is 189, then the number of boys in that school is:",
    "options": [
      "168",
      "147",
      "126",
      "105"
    ],
    "correct": 1,
    "answer": "147",
    "solution": "1 part = 189 ÷ 9 = 21\nBoys = 7 × 21 = 147",
    "exam": "MTS - 4 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 387,
    "question": "The resistance of a wire is directly proportional to its length and inversely proportional to the square of its radius. Two wires of the same material have the same resistance and their radii are in the ratio of 7 : 8. The corresponding lengths of the wires are 147 cm and L cm, respectively. Find the value of L.",
    "options": [
      "192",
      "158",
      "128",
      "168"
    ],
    "correct": 0,
    "answer": "192",
    "solution": "Equal resistance means L/r² is the same for both.\n147 ÷ 7² = L ÷ 8²\n3 = L ÷ 64, so L = 192",
    "exam": "MTS - 4 Nov 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 388,
    "question": "Arman leaves ₹2,17,600 to be divided among four sons, three daughters and five nephews. If each daughter receives 3 times as much as each nephew and each son receives 5 times as much as each nephew, how much does each son receive?",
    "options": [
      "₹25,600",
      "₹32,000",
      "₹36,000",
      "₹18,200"
    ],
    "correct": 1,
    "answer": "₹32,000",
    "solution": "Let each nephew get x; daughter 3x, son 5x\n4 × 5x + 3 × 3x + 5x = 34x = 217600\nx = 6400, so each son gets 5 × 6400 = ₹32,000",
    "exam": "MTS - 5 Nov 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 389,
    "question": "If the numbers X + 2, X + 5, 2X − 3 and 3X − 5 are in proportion, then which of the following pairs of values is possible for X?",
    "options": [
      "4 and 2",
      "5 and 3",
      "5 and 1",
      "3 and 2"
    ],
    "correct": 2,
    "answer": "5 and 1",
    "solution": "Product of extremes = product of means\n(X + 2)(3X − 5) = (X + 5)(2X − 3)\n3X² + X − 10 = 2X² + 7X − 15, so X² − 6X + 5 = 0\nX = 5 or X = 1",
    "exam": "MTS - 5 Nov 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 390,
    "question": "If √5 : √42 :: √7 : x, then what is the value of x?",
    "options": [
      "7/5 √30",
      "6/5 √42",
      "6/5 √30",
      "7/5 √42"
    ],
    "correct": 0,
    "answer": "7/5 √30",
    "solution": "x = √42 × √7 / √5 = 7√6/√5\nRationalise: 7√6 × √5 / 5\n= 7/5 √30",
    "exam": "MTS - 5 Nov 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 391,
    "question": "A person divided a certain sum among his three sons in the ratio 3 : 4 : 5. Had he divided the sum in the ratio 1/3 : 1/4 : 1/5, the son, who got the least share earlier, would have got ₹1,188 more. The sum (in ₹) was:",
    "options": [
      "6768",
      "6876",
      "6678",
      "6687"
    ],
    "correct": 0,
    "answer": "6768",
    "solution": "Earlier, first son's share = 3/12 = 1/4 of the sum\n1/3 : 1/4 : 1/5 = 20 : 15 : 12, so first son now gets 20/47\nIncrease = 20/47 − 1/4 = 33/188 of the sum = 1188\nSum = 1188 × 188/33 = ₹6768",
    "exam": "MTS - 5 Nov 2024 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 392,
    "question": "In a student council election, there were three contestants. All the voters participated in the voting and 10% of votes were declared invalid. The contestants got the votes in the ratio 8 : 7 : 5. If the second candidate in the list got 4725 votes, the total number of valid votes is:",
    "options": [
      "11,500",
      "10,000",
      "13,500",
      "9,000"
    ],
    "correct": 2,
    "answer": "13,500",
    "solution": "Second candidate's share = 7/20 of valid votes\nValid votes = 4725 × 20/7 = 13,500",
    "exam": "MTS - 7 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 393,
    "question": "141 is divided into two parts in such a way that the one-eighth part of the first and one-ninth part of the second are in the ratio 5 : 6. Find the first part.",
    "options": [
      "36",
      "72",
      "60",
      "48"
    ],
    "correct": 2,
    "answer": "60",
    "solution": "(x/8) : (y/9) = 5 : 6 gives 6x/8 = 5y/9, so x : y = 40 : 54 = 20 : 27\nFirst part = 141 × 20/47 = 60",
    "exam": "MTS - 7 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 394,
    "question": "The salaries of A and B are in a ratio of 2 : 3. Their savings are equal. If A's expenditure is 1/2 of the salary, then what per cent of income does B spend?",
    "options": [
      "66.67%",
      "75%",
      "50%",
      "78.5%"
    ],
    "correct": 0,
    "answer": "66.67%",
    "solution": "Let salaries be 2x and 3x\nA spends x and saves x, so B also saves x\nB spends 2x out of 3x = 66.67%",
    "exam": "MTS - 7 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 395,
    "question": "The price of 24 movie tickets is ₹768. How much (in ₹) will 32 movie tickets cost? [Assume that all tickets here are equally priced]",
    "options": [
      "992",
      "1040",
      "1024",
      "1056"
    ],
    "correct": 2,
    "answer": "1024",
    "solution": "Price of one ticket = 768 ÷ 24 = ₹32\n32 tickets = 32 × 32 = ₹1024",
    "exam": "MTS - 7 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 396,
    "question": "The speeds of three cars are in the ratio 5 : 3 : 4. The ratio between the time taken by these cars to cover the same distance is:",
    "options": [
      "12:20:15",
      "12:13:15",
      "10:13:15",
      "16:13:15"
    ],
    "correct": 0,
    "answer": "12:20:15",
    "solution": "Time is inversely proportional to speed\nTime ratio = 1/5 : 1/3 : 1/4\nMultiply by 60: 12 : 20 : 15",
    "exam": "MTS - 8 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 397,
    "question": "The ratio of income to expenditure of a family is 18:15. Find the savings if the income of the family is ₹81,000.",
    "options": [
      "₹15,000",
      "₹17,500",
      "₹12,750",
      "₹13,500"
    ],
    "correct": 3,
    "answer": "₹13,500",
    "solution": "Savings share = 18 − 15 = 3 parts of 18\nSavings = 3/18 × 81000 = ₹13,500",
    "exam": "MTS - 8 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 398,
    "question": "360 toffees are distributed among Pushkal, Quadir and Rustam in the ratio 2 : 3 : 4. After distribution, Quadir gives 20% of his toffees to Pushkal and Rustam gives 25% of his toffees to Pushkal. What is the new ratio of toffees with Pushkal, Quadir and Rustam?",
    "options": [
      "6 : 4 : 5",
      "3 : 5 : 7",
      "5 : 4 : 6",
      "7 : 3 : 5"
    ],
    "correct": 0,
    "answer": "6 : 4 : 5",
    "solution": "Shares: P = 80, Q = 120, R = 160\nQ gives 24 and R gives 40 to P\nNew: P = 144, Q = 96, R = 120\nRatio = 6 : 4 : 5",
    "exam": "MTS - 8 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 399,
    "question": "If 40% of A is equal to 64% of B, then what will be A : B?",
    "options": [
      "7 : 5",
      "8 : 7",
      "8 : 5",
      "5 : 6"
    ],
    "correct": 2,
    "answer": "8 : 5",
    "solution": "0.40A = 0.64B\nA/B = 64/40 = 8/5\nA : B = 8 : 5",
    "exam": "MTS - 9 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 400,
    "question": "Arrange the following ratios in descending order:\n3 : 2, 4 : 3, 5 : 6, 1 : 5",
    "options": [
      "1 : 5 > 5 : 6 > 4 : 3 > 3 : 2",
      "6 : 5 > 4 : 3 > 3 : 2 > 1 : 5",
      "3 : 2 > 4 : 3 > 5 : 6 > 1 : 5",
      "5 : 6 > 4 : 3 > 3 : 2 > 1 : 5"
    ],
    "correct": 2,
    "answer": "3 : 2 > 4 : 3 > 5 : 6 > 1 : 5",
    "solution": "3/2 = 1.5, 4/3 ≈ 1.33, 5/6 ≈ 0.83, 1/5 = 0.2\nDescending: 3 : 2 > 4 : 3 > 5 : 6 > 1 : 5",
    "exam": "MTS - 9 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 401,
    "question": "The fourth proportional of the numbers 8, 12 and 14 is:",
    "options": [
      "15",
      "18",
      "24",
      "21"
    ],
    "correct": 3,
    "answer": "21",
    "solution": "8 : 12 = 14 : x\nx = (12 × 14)/8 = 21",
    "exam": "CGL - 21 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 402,
    "question": "If 28 : 98 :: 98 : y, find the value of y.",
    "options": [
      "333",
      "338",
      "348",
      "343"
    ],
    "correct": 3,
    "answer": "343",
    "solution": "28/98 = 98/y\ny = 98 × 98 / 28 = 9604/28 = 343",
    "exam": "CGL - 21 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 403,
    "question": "Three numbers are in the ratio 4/5 : 5/6 : 9/10. The difference between the smallest and the greatest numbers is 12. Find the number which is NEITHER the smallest NOR the greatest.",
    "options": [
      "96",
      "108",
      "100",
      "104"
    ],
    "correct": 2,
    "answer": "100",
    "solution": "Multiply by 30: ratio = 24 : 25 : 27\nGreatest − smallest = 3 parts = 12 → 1 part = 4\nMiddle number = 25 × 4 = 100",
    "exam": "CGL - 24 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 404,
    "question": "A pole is 9030 cm long. It is colored saffron, white and green in the ratio of 6:7:8. Find the length of the green part of the pole.",
    "options": [
      "3440 cm",
      "3010 cm",
      "3480 cm",
      "2580 cm"
    ],
    "correct": 0,
    "answer": "3440 cm",
    "solution": "Total parts = 6 + 7 + 8 = 21\nGreen = 9030 × 8/21 = 430 × 8\n= 3440 cm",
    "exam": "CGL - 24 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 405,
    "question": "The fourth proportional to 8, 32 and 13 is:",
    "options": [
      "39",
      "40",
      "26",
      "52"
    ],
    "correct": 3,
    "answer": "52",
    "solution": "8 : 32 = 13 : x\nx = 32 × 13/8 = 52",
    "exam": "CGL - 25 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 406,
    "question": "The mean proportional of (a + b)(a − b)³, (a + b)³(a − b) is:",
    "options": [
      "(a + b)²(a − b)²",
      "(a + b)²(a − b)",
      "(a + b)(a − b)²",
      "a² − b²"
    ],
    "correct": 0,
    "answer": "(a + b)²(a − b)²",
    "solution": "Mean proportional = √(product)\n= √[(a + b)⁴(a − b)⁴]\n= (a + b)²(a − b)²",
    "exam": "CGL - 25 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 407,
    "question": "The ratio of the number of boys in a school to the total number of boys and girls in that school is 7 : 17. If the number of boys in that school is 1099, then how many girls are there in that school?",
    "options": [
      "1570",
      "1580",
      "1560",
      "1550"
    ],
    "correct": 0,
    "answer": "1570",
    "solution": "Boys : girls = 7 : 10.\n1 part = 1099 ÷ 7 = 157.\nGirls = 157 × 10 = 1570.",
    "exam": "CGL - 26 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 408,
    "question": "If a 7-storey building has a 28 m long shadow, the number of storeys of the building whose shadow is 48 m long is:",
    "options": [
      "14",
      "24",
      "16",
      "12"
    ],
    "correct": 3,
    "answer": "12",
    "solution": "Shadow is proportional to height: 7/28 = n/48.\nn = 48 × 7/28 = 12.",
    "exam": "CGL - 26 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 409,
    "question": "The force (in pound-force) needed to keep a car from skidding on a curve varies directly with the weight of the car (in pounds) and the square of its speed (in miles per hour [mph]) and inversely with the radius (in feet) of the curve. Suppose 6125 pound-force is required to keep a 2750 pound car, travelling at a speed of 35 mph, from skidding on a curve of radius 550 feet. How much pound-force is then required to keep a 3600 pound car, travelling at a speed of 50 mph, from skidding on a curve of radius 750 feet?",
    "options": [
      "11960",
      "12150",
      "12240",
      "12000"
    ],
    "correct": 3,
    "answer": "12000",
    "solution": "F = k × W × v²/r.\n6125 = k × 2750 × 1225/550 = k × 6125, so k = 1.\nF = 3600 × 2500/750 = 12000.",
    "exam": "CGL - 26 Jul 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 410,
    "question": "What smallest positive number should be subtracted from 2 and 3 so that 4 is the third proportion to them?",
    "options": [
      "1",
      "2",
      "4",
      "3"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "Third proportional: (3 − x)² = 4(2 − x).\n9 − 6x + x² = 8 − 4x, so x² − 2x + 1 = 0.\nx = 1.",
    "exam": "CGL - 26 Jul 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 411,
    "question": "Soham's initial expenditure and savings were in the ratio of 5 : 3. His income increases by 25%. If his initial savings were ₹4,500, find his income (in ₹) after the increment.",
    "options": [
      "16000",
      "15000",
      "9375",
      "12000"
    ],
    "correct": 1,
    "answer": "15000",
    "solution": "Savings = 3 parts = 4500, so 1 part = 1500\nInitial income = 8 parts = ₹12,000\nNew income = 12000 × 1.25 = ₹15,000",
    "exam": "CGL - 27 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 412,
    "question": "If the third proportional of 3x² and 4xy is 48, then find the positive value of y.",
    "options": [
      "3",
      "5",
      "2",
      "4"
    ],
    "correct": 0,
    "answer": "3",
    "solution": "Third proportional of a and b = b²/a\n(4xy)²/(3x²) = 16y²/3 = 48\ny² = 9 → y = 3",
    "exam": "CGL - 27 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 413,
    "question": "The third proportional to 7 and 63 is:",
    "options": [
      "576",
      "567",
      "441",
      "625"
    ],
    "correct": 1,
    "answer": "567",
    "solution": "Third proportional = 63²/7\n= 3969/7 = 567",
    "exam": "CGL - 27 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 414,
    "question": "Avinash's monthly salary is ₹50,000 and his monthly expenditure is ₹18,000. Radha's monthly salary is ₹60,000 and her monthly expenditure is ₹24,000. Find the ratio of Radha's savings to Avinash's savings.",
    "options": [
      "9 : 8",
      "9 : 7",
      "6 : 5",
      "8 : 7"
    ],
    "correct": 0,
    "answer": "9 : 8",
    "solution": "Avinash saves 50000 − 18000 = ₹32,000\nRadha saves 60000 − 24000 = ₹36,000\nRatio = 36 : 32 = 9 : 8",
    "exam": "CGL - 27 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 415,
    "question": "The mean proportion of number 0.049 and 0.9 is:",
    "options": [
      "0.021",
      "0.21",
      "0.63",
      "21"
    ],
    "correct": 1,
    "answer": "0.21",
    "solution": "Mean proportional = √(0.049 × 0.9)\n= √0.0441 = 0.21",
    "exam": "CHSL - 10 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 416,
    "question": "When P is subtracted from each of the numbers 8, 6, 2 and 9, the numbers so obtained in this order are in proportion. What is the mean proportional between (3P − 6) and (9P − 4)?",
    "options": [
      "26",
      "28",
      "29",
      "24"
    ],
    "correct": 1,
    "answer": "28",
    "solution": "(8 − P)(9 − P) = (6 − P)(2 − P)\n72 − 17P = 12 − 8P → P = 20/3\n3P − 6 = 14, 9P − 4 = 56\nMean proportional = √(14 × 56) = √784 = 28",
    "exam": "CHSL - 10 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 417,
    "question": "The expenditure and savings of a person are in ratio of 4 : 3. His savings increase by 1/5 of his income and income remains the same. What is the new ratio of his expenditure and savings?",
    "options": [
      "12 : 17",
      "14 : 17",
      "13 : 22",
      "15 : 13"
    ],
    "correct": 2,
    "answer": "13 : 22",
    "solution": "Let income = 7, expenditure = 4, savings = 3\nNew savings = 3 + 7/5 = 4.4\nNew expenditure = 7 − 4.4 = 2.6\nRatio = 2.6 : 4.4 = 13 : 22",
    "exam": "CHSL - 10 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 418,
    "question": "The weights of Ayush and Abhishek are in the ratio 8 : 5. Abhishek's weight increases by 40 percent and the total weight of Ayush and Abhishek together increases by 60 percent. If the total weight becomes 104 kg, what is Ayush's weight after the increase?",
    "options": [
      "75 kg",
      "69 kg",
      "60 kg",
      "72 kg"
    ],
    "correct": 1,
    "answer": "69 kg",
    "solution": "Original total = 104 ÷ 1.6 = 65 kg → Ayush 40, Abhishek 25\nAbhishek after increase = 25 × 1.4 = 35 kg\nAyush after increase = 104 − 35 = 69 kg",
    "exam": "CHSL - 10 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 419,
    "question": "The ratio of the number of boys and girls in a college is 3 : 2. If 40 boys leave the college and 40 girls join the college, then their ratio becomes 2 : 3. What is the initial number of boys in the college?",
    "options": [
      "75",
      "120",
      "150",
      "225"
    ],
    "correct": 1,
    "answer": "120",
    "solution": "Boys = 3k, girls = 2k\n(3k − 40)/(2k + 40) = 2/3 → 9k − 120 = 4k + 80 → k = 40\nInitial boys = 120",
    "exam": "CHSL - 10 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 420,
    "question": "Find the third proportional to 8 and 20.",
    "options": [
      "25",
      "50",
      "40",
      "64"
    ],
    "correct": 1,
    "answer": "50",
    "solution": "Third proportional = 20²/8\n= 400/8 = 50",
    "exam": "CHSL - 11 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 421,
    "question": "Find the third proportion of P and 12, when 8, P, 16 and 18 are in proportion.",
    "options": [
      "16",
      "8",
      "18",
      "12"
    ],
    "correct": 0,
    "answer": "16",
    "solution": "8 : P = 16 : 18 gives P = 8 × 18/16 = 9\nThird proportional of 9 and 12 = 12²/9 = 16",
    "exam": "CHSL - 11 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 422,
    "question": "The total number of workers in a company is 960. If the number of female workers in the company is 420, then the respective ratio of the total number of male workers to the total number of female workers in the company is:",
    "options": [
      "7 : 9",
      "16 : 9",
      "16 : 7",
      "9 : 7"
    ],
    "correct": 3,
    "answer": "9 : 7",
    "solution": "Male workers = 960 − 420 = 540\nMale : Female = 540 : 420 = 9 : 7",
    "exam": "CHSL - 11 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 423,
    "question": "A 20 percent increase on article A is equal to a 15 percent increase on article B. What is the ratio of the marked prices of articles A and B?",
    "options": [
      "6 : 7",
      "7 : 8",
      "3 : 4",
      "6 : 11"
    ],
    "correct": 2,
    "answer": "3 : 4",
    "solution": "20% of A = 15% of B\nA/B = 15/20 = 3/4\nA : B = 3 : 4",
    "exam": "CHSL - 13 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 424,
    "question": "The ratio of the incomes of Jitendra and Narendra is 4 : 7 and the ratio of their expenditures is 6 : 5 respectively. If Jitendra saves Rs. 400 out of an income of Rs. 2,800, find Narendra's savings.",
    "options": [
      "Rs. 4,900",
      "Rs. 2,000",
      "Rs. 2,900",
      "Rs. 3,900"
    ],
    "correct": 2,
    "answer": "Rs. 2,900",
    "solution": "Jitendra's expenditure = 2800 − 400 = 2400\nNarendra's income = 2800 × 7/4 = 4900\nNarendra's expenditure = 2400 × 5/6 = 2000\nSavings = 4900 − 2000 = Rs. 2,900",
    "exam": "CHSL - 13 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 425,
    "question": "50% of A is equal to 80% of B. What is the ratio between A and B?",
    "options": [
      "4 : 5",
      "5 : 8",
      "8 : 5",
      "5 : 4"
    ],
    "correct": 2,
    "answer": "8 : 5",
    "solution": "0.5A = 0.8B\nA/B = 0.8/0.5 = 8/5\nA : B = 8 : 5",
    "exam": "CHSL - 13 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 426,
    "question": "If P : Q = 1 : 3, Q : R = 3 : 4 and R : S = 2 : 1, then what is the value of P : S?",
    "options": [
      "3 : 1",
      "2 : 1",
      "1 : 2",
      "3 : 2"
    ],
    "correct": 2,
    "answer": "1 : 2",
    "solution": "P : Q : R = 1 : 3 : 4\nR : S = 2 : 1 = 4 : 2\nP : S = 1 : 2",
    "exam": "CHSL - 13 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 427,
    "question": "In a show room, the ratio of TVs and rice cookers is 2 : 3. Find the percentage of rice cookers in the show room.",
    "options": [
      "40%",
      "30%",
      "60%",
      "50%"
    ],
    "correct": 2,
    "answer": "60%",
    "solution": "Rice cookers = 3 parts out of 5\n3/5 × 100 = 60%",
    "exam": "CHSL - 14 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 428,
    "question": "What is the third proportional of 2√3 and 6√5?",
    "options": [
      "50√6",
      "40√3",
      "20√6",
      "30√3"
    ],
    "correct": 3,
    "answer": "30√3",
    "solution": "Third proportional = b²/a\n= (6√5)²/(2√3) = 180/(2√3) = 90/√3\n= 30√3",
    "exam": "CHSL - 14 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 429,
    "question": "What is the mean proportional of 8.41 and 16.81?",
    "options": [
      "13.69",
      "9.88",
      "11.89",
      "12.79"
    ],
    "correct": 2,
    "answer": "11.89",
    "solution": "Mean proportional = √(8.41 × 16.81)\n= 2.9 × 4.1 = 11.89",
    "exam": "CHSL - 14 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 430,
    "question": "The fourth proportional of the numbers 8, 20 and 15 is:",
    "options": [
      "37.5",
      "10",
      "10.6",
      "200"
    ],
    "correct": 0,
    "answer": "37.5",
    "solution": "8 : 20 = 15 : x\nx = 20 × 15 ÷ 8 = 37.5",
    "exam": "CHSL - 14 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 431,
    "question": "What is the third proportional to 12 and 6√5?",
    "options": [
      "12",
      "15",
      "18",
      "21"
    ],
    "correct": 1,
    "answer": "15",
    "solution": "Third proportional = b²/a\n= (6√5)² ÷ 12 = 180 ÷ 12 = 15",
    "exam": "CHSL - 14 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 432,
    "question": "The ratio of incomes of P and Q is 1 : 2. Ratio of income of Q and R is 3 : 2. If one-third of P's income is Rs. 4400 less than the half of P's income, then what is the Q's income?",
    "options": [
      "Rs. 56600",
      "Rs. 52800",
      "Rs. 46600",
      "Rs. 41200"
    ],
    "correct": 1,
    "answer": "Rs. 52800",
    "solution": "P/2 − P/3 = 4400 → P/6 = 4400 → P = 26400\nQ = 2 × P = Rs. 52800",
    "exam": "CHSL - 14 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 433,
    "question": "The incomes of A and B are in the ratio 4 : 5 and their expenditure are in the ratio 5 : 4. If A saves Rs.6000 and B saves Rs.12000, then what will be the income of A?",
    "options": [
      "Rs. 18000",
      "Rs. 20000",
      "Rs. 12000",
      "Rs. 16000"
    ],
    "correct": 3,
    "answer": "Rs. 16000",
    "solution": "4x − 5y = 6000 and 5x − 4y = 12000\nMultiply: 16x − 20y = 24000 and 25x − 20y = 60000\nSubtract: 9x = 36000 → x = 4000\nIncome of A = 4x = Rs. 16000",
    "exam": "CHSL - 14 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 434,
    "question": "If the difference between the two numbers is 20 percent of their sum, then what is the ratio of larger number and smaller number?",
    "options": [
      "6 : 5",
      "5 : 4",
      "4 : 3",
      "3 : 2"
    ],
    "correct": 3,
    "answer": "3 : 2",
    "solution": "Let the numbers be a > b\na − b = 0.2(a + b)\n0.8a = 1.2b, so a : b = 3 : 2",
    "exam": "CHSL - 14 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 435,
    "question": "If a : b : c = 2 : 3 : 5 and 5b − a + 2c = 115, then what is the value of b?",
    "options": [
      "15",
      "12",
      "6",
      "24"
    ],
    "correct": 0,
    "answer": "15",
    "solution": "Let a = 2k, b = 3k, c = 5k\n15k − 2k + 10k = 23k = 115, so k = 5\nb = 3 × 5 = 15",
    "exam": "CHSL - 14 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 436,
    "question": "A sum of money is to be divided among P, Q and R in the ratio 7 : 9 : 4. If P gets Rs. 1500 more than R then find the difference between the shares of P and Q.",
    "options": [
      "Rs.900",
      "Rs.500",
      "Rs.1,000",
      "Rs.1,500"
    ],
    "correct": 2,
    "answer": "Rs.1,000",
    "solution": "P − R = 7 − 4 = 3 parts = Rs. 1500, so 1 part = Rs. 500\nQ − P = 9 − 7 = 2 parts\nDifference = 2 × 500 = Rs. 1000",
    "exam": "CHSL - 15 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 437,
    "question": "The ratio of the prices of A and B is 5 : 9, and prices of C and D is 24 : 13. The price of C is Rs.1,500 more than the price of B, and the price of D is Rs.1,300. Find the price of A.",
    "options": [
      "Rs.2,400",
      "Rs.900",
      "Rs.1,000",
      "Rs.500"
    ],
    "correct": 3,
    "answer": "Rs.500",
    "solution": "D = 13 parts = 1300, so C = 24 × 100 = Rs. 2400\nB = 2400 − 1500 = Rs. 900\nA = 900 × 5/9 = Rs. 500",
    "exam": "CHSL - 15 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 438,
    "question": "An amount of Rs.12,029 is divided among P, Q and R such that P's share is 5 times Q's share and R's share is one-third of P's share. What is the share of R?",
    "options": [
      "Rs.2,718",
      "Rs.2,312",
      "Rs.2,615",
      "Rs.2,518"
    ],
    "correct": 2,
    "answer": "Rs.2,615",
    "solution": "Let Q = 3x, then P = 15x and R = 5x\nTotal = 23x = 12029, so x = 523\nR = 5 × 523 = Rs. 2615",
    "exam": "CHSL - 15 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 439,
    "question": "If p : q = 3 : 5 and p : r = 2 : 3, then what is the value of 3p : 4q : 3r?",
    "options": [
      "12 : 8 : 9",
      "18 : 40 : 27",
      "10 : 5 : 4",
      "9 : 5 : 4"
    ],
    "correct": 1,
    "answer": "18 : 40 : 27",
    "solution": "Make p equal: p : q = 6 : 10, p : r = 6 : 9.\nSo p = 6, q = 10, r = 9.\n3p : 4q : 3r = 18 : 40 : 27.",
    "exam": "CHSL - 16 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 440,
    "question": "Price of 15 chairs is 20 percent more than the price of 8 tables. If price of 2 tables is Rs. 2400, then what is the price of 15 chairs?",
    "options": [
      "Rs. 10,320",
      "Rs. 12,380",
      "Rs. 11,520",
      "Rs. 10,780"
    ],
    "correct": 2,
    "answer": "Rs. 11,520",
    "solution": "Price of 1 table = 1200, so 8 tables = 9600.\n15 chairs = 1.2 × 9600 = Rs. 11,520.",
    "exam": "CHSL - 16 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 441,
    "question": "The ratio of incomes of C and D is 3 : 4 respectively. The sum of their expenditures is Rs. 12000. The saving of C is equal to the expenditure of D. What is the sum of their savings?",
    "options": [
      "Rs. 20000",
      "Rs. 16000",
      "Rs. 15000",
      "Rs. 25000"
    ],
    "correct": 1,
    "answer": "Rs. 16000",
    "solution": "Incomes 3k and 4k. C's expenditure + D's expenditure = C's expenditure + C's saving = C's income.\nSo 3k = 12000, k = 4000.\nTotal income = 28000; total saving = 28000 − 12000 = Rs. 16000.",
    "exam": "CHSL - 16 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 442,
    "question": "Three numbers are in the ratio 6 : 5 : 9. If 20 percent of the first number is 30, then what will be 50 percent of the difference between the third and the second number?",
    "options": [
      "30",
      "40",
      "45",
      "50"
    ],
    "correct": 3,
    "answer": "50",
    "solution": "First number = 30/0.2 = 150, so one part = 25.\nThird − second = (9 − 5) × 25 = 100.\n50% of 100 = 50.",
    "exam": "CHSL - 16 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 443,
    "question": "Two numbers are in the ratio 9 : 16. If both the numbers are increased by 40, then their ratio becomes 2 : 3. What is the difference between the two numbers?",
    "options": [
      "48",
      "56",
      "64",
      "60"
    ],
    "correct": 1,
    "answer": "56",
    "solution": "(9k + 40)/(16k + 40) = 2/3.\n27k + 120 = 32k + 80, so k = 8.\nDifference = 7k = 56.",
    "exam": "CHSL - 16 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 444,
    "question": "A sum of Rs.1,248 is to be distributed among Ridhaan and Vihaan in the proportion of 2 : 3. What is the share of Vihaan?",
    "options": [
      "Rs.684.20",
      "Rs.776.40",
      "Rs.748.80",
      "Rs.874.50"
    ],
    "correct": 2,
    "answer": "Rs.748.80",
    "solution": "Vihaan's share = 1248 × 3/5 = Rs.748.80.",
    "exam": "CHSL - 16 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 445,
    "question": "Given that x varies directly as y and x = 45 when y = 9. What is the value of x when y = 50?",
    "options": [
      "225",
      "190",
      "175",
      "250"
    ],
    "correct": 3,
    "answer": "250",
    "solution": "x = ky, so k = 45/9 = 5.\nWhen y = 50, x = 250.",
    "exam": "CHSL - 17 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 446,
    "question": "If a : b = 3 : 7, then (2a + 3b) : (3a + 2b) is:",
    "options": [
      "27 : 23",
      "23 : 29",
      "21 : 29",
      "21 : 23"
    ],
    "correct": 0,
    "answer": "27 : 23",
    "solution": "Take a = 3, b = 7\n2a + 3b = 6 + 21 = 27\n3a + 2b = 9 + 14 = 23\nRatio = 27 : 23",
    "exam": "CHSL - 17 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 447,
    "question": "The fourth proportional to 6, 8 and 12 is:",
    "options": [
      "15",
      "12",
      "18",
      "16"
    ],
    "correct": 3,
    "answer": "16",
    "solution": "6 : 8 = 12 : x\nx = 8 × 12/6 = 16",
    "exam": "CHSL - 17 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 448,
    "question": "Divide ₹1488 among X, Y and Z. If the shares are in the ratio X : Y = 4 : 5, Y : Z = 7 : 6, then find out the share of Z.",
    "options": [
      "₹460",
      "₹450",
      "₹470",
      "₹480"
    ],
    "correct": 3,
    "answer": "₹480",
    "solution": "X : Y : Z = 28 : 35 : 30 (total 93 parts)\nZ = 1488 × 30/93 = ₹480",
    "exam": "CHSL - 17 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 449,
    "question": "65% of Samita's income is equal to 91% of Bhairav's income. If Samita's income was ₹1,500 more than what it is and Bhairav's income was ₹500 more than what it is, the ratio of the incomes of Samita and Bhairav would have been 3 : 2. What is the actual combined income (in ₹) of Samita and Bhairav?",
    "options": [
      "18,500",
      "17,500",
      "20,000",
      "18,000"
    ],
    "correct": 3,
    "answer": "18,000",
    "solution": "0.65S = 0.91B, so S : B = 7 : 5; let S = 7k, B = 5k\n(7k + 1500)/(5k + 500) = 3/2\n14k + 3000 = 15k + 1500, so k = 1500\nCombined = 12k = ₹18,000",
    "exam": "CHSL - 17 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 450,
    "question": "A certain sum was to be divided between A and B in the ratio 8 : 5. However, by mistake, it was divided in the ratio 5 : 8. Thus, A gets ₹300 less than his original share. Find the sum.",
    "options": [
      "₹2,600",
      "₹1,500",
      "₹1,300",
      "₹600"
    ],
    "correct": 2,
    "answer": "₹1,300",
    "solution": "A's share drops from 8/13 to 5/13 of the sum\n3/13 of sum = ₹300\nSum = ₹1,300",
    "exam": "CHSL - 17 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 451,
    "question": "If 45% of a certain number is equal to 6/5th of another number, what is the ratio between the numbers?",
    "options": [
      "9 : 11",
      "8 : 3",
      "1 : 7",
      "7 : 4"
    ],
    "correct": 1,
    "answer": "8 : 3",
    "solution": "0.45a = 1.2b\na/b = 1.2/0.45 = 8/3\nRatio = 8 : 3",
    "exam": "CHSL - 17 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 452,
    "question": "Rs. 13000 is divided among X, Y and Z such that 2 times of X's share is equal to 3 times of Y's share which is equal to 4 times of Z's share. What is the share of Y?",
    "options": [
      "Rs. 3200",
      "Rs. 4800",
      "Rs. 5600",
      "Rs. 4000"
    ],
    "correct": 3,
    "answer": "Rs. 4000",
    "solution": "2X = 3Y = 4Z, so X : Y : Z = 1/2 : 1/3 : 1/4 = 6 : 4 : 3\nY = 13000 × 4/13 = Rs. 4000",
    "exam": "CHSL - 17 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 453,
    "question": "The ratio of two numbers is 3 : 8 and their sum is 88. What is the value of the smaller number?",
    "options": [
      "11",
      "36",
      "64",
      "24"
    ],
    "correct": 3,
    "answer": "24",
    "solution": "Smaller number = 3/11 × 88\n= 24",
    "exam": "CHSL - 20 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 454,
    "question": "If A : B = 2 : 3, B : C = 6 : 7, C : D = 14 : 3, then find A : B : C : D",
    "options": [
      "12 : 12 : 4 : 6",
      "7 : 2 : 10 : 4",
      "8 : 12 : 14 : 3",
      "8 : 5 : 14 : 6"
    ],
    "correct": 2,
    "answer": "8 : 12 : 14 : 3",
    "solution": "A : B = 2 : 3 = 8 : 12\nB : C = 6 : 7 = 12 : 14\nC : D = 14 : 3\nA : B : C : D = 8 : 12 : 14 : 3",
    "exam": "CHSL - 20 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 455,
    "question": "There is a ratio of 10 : 13 between two numbers. If 80 percent of the first is 16, then 50% of the second number is-",
    "options": [
      "17",
      "13",
      "25",
      "14"
    ],
    "correct": 1,
    "answer": "13",
    "solution": "First number = 16 ÷ 0.8 = 20\nSo 10 parts = 20, 1 part = 2\nSecond number = 13 × 2 = 26\n50% of 26 = 13",
    "exam": "CHSL - 20 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 456,
    "question": "In a school there are total 414 students. The ratio of boys and girls is 5 : 4. If 46 more boys gets admitted into the school, then what will be the new ratio of boys and girls?",
    "options": [
      "3 : 1",
      "4 : 3",
      "5 : 2",
      "3 : 2"
    ],
    "correct": 3,
    "answer": "3 : 2",
    "solution": "1 part = 414 ÷ 9 = 46\nBoys = 230, girls = 184\nNew boys = 276\n276 : 184 = 3 : 2",
    "exam": "CHSL - 21 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 457,
    "question": "Rs. 43,120 is divided among P, Q and R such that P's share is 4/7 of total share of Q and R together and Q's share is 2/5 of total share of P and R together. What is the share of R?",
    "options": [
      "Rs. 15120",
      "Rs. 14220",
      "Rs. 16400",
      "Rs. 18050"
    ],
    "correct": 0,
    "answer": "Rs. 15120",
    "solution": "P : (Q + R) = 4 : 7, so P = 4/11 × 43120 = 15680\nQ : (P + R) = 2 : 5, so Q = 2/7 × 43120 = 12320\nR = 43120 − 15680 − 12320 = Rs. 15120",
    "exam": "CHSL - 21 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 458,
    "question": "Find 2 numbers such that their mean proportional is 25 and their third proportional is 25.",
    "options": [
      "5 and 5",
      "5 and 25",
      "25 and 125",
      "25 and 25"
    ],
    "correct": 3,
    "answer": "25 and 25",
    "solution": "Let the numbers be a and b\nMean proportional: √(ab) = 25, so ab = 625\nThird proportional: b²/a = 25, so b² = 25a\nThen b³ = 25 × 625 = 15625, so b = 25 and a = 25",
    "exam": "CHSL - 7 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 459,
    "question": "A man invests ₹44,000 in some shares in the ratio 1 : 4 : 5 which pay dividends of 10%, 15% and 25% on his investment for one year, respectively. His total dividend income is:",
    "options": [
      "₹7,850",
      "₹8,580",
      "₹7,970",
      "₹8,510"
    ],
    "correct": 1,
    "answer": "₹8,580",
    "solution": "Investments: 4400, 17600, 22000\nDividends: 440 + 2640 + 5500\nTotal = ₹8,580",
    "exam": "CHSL - 7 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 460,
    "question": "The ratio of two numbers is 1 : 2. If 7 is added to both, their ratio changes to 3 : 5. What is the larger number?",
    "options": [
      "30",
      "18",
      "28",
      "14"
    ],
    "correct": 2,
    "answer": "28",
    "solution": "Numbers x and 2x\n5(x + 7) = 3(2x + 7)\n5x + 35 = 6x + 21, so x = 14\nLarger number = 28",
    "exam": "CHSL - 7 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 461,
    "question": "The sum of the amounts that Sunaina and Ranjan have is ₹23 and the difference of their amounts is ₹7. Find the ratio of the amounts that Sunaina and Ranjan have.",
    "options": [
      "7 : 15",
      "2 : 17",
      "5 : 3",
      "15 : 8"
    ],
    "correct": 3,
    "answer": "15 : 8",
    "solution": "Larger = (23 + 7)/2 = 15\nSmaller = (23 − 7)/2 = 8\nRatio = 15 : 8",
    "exam": "CHSL - 7 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 462,
    "question": "The difference between 24 and the mean proportional of 7 and 63 is:",
    "options": [
      "3",
      "2",
      "5",
      "4"
    ],
    "correct": 0,
    "answer": "3",
    "solution": "Mean proportional = √(7 × 63) = √441 = 21\n24 − 21 = 3",
    "exam": "CHSL - 7 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 463,
    "question": "What is the mean proportional between 3 and 27?",
    "options": [
      "30",
      "81",
      "15",
      "9"
    ],
    "correct": 3,
    "answer": "9",
    "solution": "Mean proportional = √(3 × 27)\n= √81 = 9",
    "exam": "CHSL - 8 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 464,
    "question": "If 2 : 9 :: 4 : x, then the value of x is:",
    "options": [
      "42",
      "18",
      "36",
      "22"
    ],
    "correct": 1,
    "answer": "18",
    "solution": "2/9 = 4/x\nx = 9 × 4 ÷ 2 = 18",
    "exam": "CHSL - 8 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 465,
    "question": "If a : b = 5 : 7, then (6a² − 2b²) : (b² − a²) will be:",
    "options": [
      "12 : 5",
      "21 : 5",
      "13 : 6",
      "17 : 8"
    ],
    "correct": 2,
    "answer": "13 : 6",
    "solution": "Put a = 5, b = 7\n6a² − 2b² = 150 − 98 = 52; b² − a² = 49 − 25 = 24\nRatio = 52 : 24 = 13 : 6",
    "exam": "CHSL - 8 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 466,
    "question": "Find the fourth proportion of the numbers 1/3 rd of 15, 4/5 th of 25, 3/7 th of 35:",
    "options": [
      "65",
      "55",
      "60",
      "50"
    ],
    "correct": 2,
    "answer": "60",
    "solution": "The numbers are 5, 20 and 15\n5 : 20 = 15 : x\nx = 20 × 15 ÷ 5 = 60",
    "exam": "CHSL - 9 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 467,
    "question": "The mean proportion of 6 and 54 is:",
    "options": [
      "6",
      "9",
      "12",
      "18"
    ],
    "correct": 3,
    "answer": "18",
    "solution": "Mean proportional = √(6 × 54)\n= √324 = 18",
    "exam": "CHSL - 9 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 468,
    "question": "The ratio of Ram's salary to Shyam's salary is 3 : 4. The ratio of Shyam's salary to Ghanshyam's salary is 5 : 6. What will be the ratio of Ram's salary to Ghanshyam's salary?",
    "options": [
      "3 : 5",
      "5 : 8",
      "4 : 5",
      "3 : 8"
    ],
    "correct": 1,
    "answer": "5 : 8",
    "solution": "Make Shyam's share common: Ram : Shyam = 15 : 20, Shyam : Ghanshyam = 20 : 24.\nRam : Ghanshyam = 15 : 24 = 5 : 8.",
    "exam": "CHSL - 9 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 469,
    "question": "What is the fourth proportional of 3√5, 5√8 and 3√10?",
    "options": [
      "10√5",
      "40√2",
      "30",
      "20"
    ],
    "correct": 3,
    "answer": "20",
    "solution": "Fourth proportional = (5√8 × 3√10)/(3√5).\n= 5√8 × √2 = 5 × √16 = 5 × 4 = 20.",
    "exam": "CHSL - 9 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 470,
    "question": "If p/q = r/s = t/u = 2/5, then what is the value of (4p + 3r + 7t) : (4q + 3s + 7u)?",
    "options": [
      "4 : 11",
      "3 : 7",
      "2 : 5",
      "5 : 9"
    ],
    "correct": 2,
    "answer": "2 : 5",
    "solution": "p = 2q/5, r = 2s/5, t = 2u/5.\n4p + 3r + 7t = 2/5 × (4q + 3s + 7u).\nRatio = 2 : 5.",
    "exam": "CHSL - 9 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 471,
    "question": "Rahul spends some part of his income and saves the remaining part. The ratio of his expenditure and saving is 5 : 4. If Rahul's income is Rs. 36000, then what will be his expenditure?",
    "options": [
      "Rs. 15000",
      "Rs. 25000",
      "Rs. 20000",
      "Rs. 16000"
    ],
    "correct": 2,
    "answer": "Rs. 20000",
    "solution": "Income = 5 + 4 = 9 parts.\nExpenditure = 5/9 × 36000 = Rs. 20000.",
    "exam": "CHSL - 9 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 472,
    "question": "If P : Q = 2 : 3, Q : R = 4 : 5 and R : S = 2 : 1, then what is the value of P : R : S?",
    "options": [
      "10 : 5 : 4",
      "16 : 30 : 15",
      "9 : 10 : 15",
      "12 : 25 : 10"
    ],
    "correct": 1,
    "answer": "16 : 30 : 15",
    "solution": "P : Q : R = 8 : 12 : 15.\nR : S = 2 : 1 = 15 : 7.5.\nP : R : S = 8 : 15 : 7.5 = 16 : 30 : 15.",
    "exam": "CHSL - 9 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 473,
    "question": "Three numbers are in the ratio of 2 : 3 : 5. If the sum of the largest and the smallest number is 9800, then what is the difference of the largest and the smallest number?",
    "options": [
      "3600",
      "4200",
      "3300",
      "2400"
    ],
    "correct": 1,
    "answer": "4200",
    "solution": "5k + 2k = 7k = 9800, so k = 1400\nDifference = 5k − 2k = 3k = 4200",
    "exam": "CHSL - 9 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 474,
    "question": "The ratio of the expenditure and savings of a person is 4 : 3. His expenditure increases by 1/4 of his initial savings and his income increases by Rs. 300. If his savings remains the same, then what is his initial expenditure?",
    "options": [
      "Rs. 1600",
      "Rs. 20000",
      "Rs. 10000",
      "Rs. 12000"
    ],
    "correct": 0,
    "answer": "Rs. 1600",
    "solution": "Let expenditure = 4k, savings = 3k\nSavings unchanged, so the rise in expenditure equals the rise in income\n3k/4 = 300, so k = 400\nInitial expenditure = 4 × 400 = Rs. 1600",
    "exam": "MTS - 10 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 475,
    "question": "If p : q = 4 : 7 and q : r = 3 : 5, then what is the value of 2p : 3q : 5r?",
    "options": [
      "36 : 60 : 181",
      "25 : 72 : 180",
      "24 : 63 : 175",
      "28 : 79 : 188"
    ],
    "correct": 2,
    "answer": "24 : 63 : 175",
    "solution": "Make q equal: p : q = 12 : 21, q : r = 21 : 35\np : q : r = 12 : 21 : 35\n2p : 3q : 5r = 24 : 63 : 175",
    "exam": "MTS - 10 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 476,
    "question": "The ratio of sand to stone in a mixture is 5:8 while that between stone and cement is 32:35. What is the ratio of sand to cement in the mixture?",
    "options": [
      "4:3",
      "1:7",
      "2:3",
      "4:7"
    ],
    "correct": 3,
    "answer": "4:7",
    "solution": "Make stone equal: sand : stone = 5:8 = 20:32\nstone : cement = 32:35\nsand : cement = 20:35 = 4:7",
    "exam": "MTS - 10 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 477,
    "question": "Find the third proportion to 14 and 56.",
    "options": [
      "220",
      "218",
      "212",
      "224"
    ],
    "correct": 3,
    "answer": "224",
    "solution": "Third proportional = 56² ÷ 14\n= 3136 ÷ 14 = 224",
    "exam": "MTS - 10 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 478,
    "question": "If 2P = 3Q and 5Q = 4R, then what is the value of P : Q : R?",
    "options": [
      "8 : 5 : 4",
      "2 : 3 : 5",
      "6 : 4 : 5",
      "7 : 5 : 6"
    ],
    "correct": 2,
    "answer": "6 : 4 : 5",
    "solution": "P = 3Q/2, R = 5Q/4\nTake Q = 4: P = 6, R = 5\nP : Q : R = 6 : 4 : 5",
    "exam": "MTS - 11 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 479,
    "question": "In three positive numbers, the ratio of first and second is 3 : 4 and the ratio of second and third is 3 : 5. The product of first and third is 4500. What is the sum of the three numbers?",
    "options": [
      "282",
      "235",
      "198",
      "205"
    ],
    "correct": 3,
    "answer": "205",
    "solution": "First : second : third = 9 : 12 : 20\n9k × 20k = 180k² = 4500, k = 5\nNumbers 45, 60, 100; sum = 205",
    "exam": "MTS - 11 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 480,
    "question": "A picture is 40 cm wide and 1.6 m long. The ratio of its width to its perimeter is:",
    "options": [
      "4:1",
      "10:1",
      "1:10",
      "1:4"
    ],
    "correct": 2,
    "answer": "1:10",
    "solution": "Length = 160 cm\nPerimeter = 2(40 + 160) = 400 cm\nWidth : perimeter = 40 : 400 = 1 : 10",
    "exam": "MTS - 11 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 481,
    "question": "If the cost of 3 dozens of bananas is Rs. 180, then what is the cost of 7 dozens of bananas?",
    "options": [
      "Rs. 490",
      "Rs. 210",
      "Rs. 420",
      "Rs. 350"
    ],
    "correct": 2,
    "answer": "Rs. 420",
    "solution": "Cost of 1 dozen = 180 ÷ 3 = 60\n7 dozens = 7 × 60 = Rs. 420",
    "exam": "MTS - 11 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 482,
    "question": "The fourth proportion of 2, a and 5a is ______.",
    "options": [
      "2a²/5",
      "5a²/2",
      "2a²/3",
      "5a²/3"
    ],
    "correct": 1,
    "answer": "5a²/2",
    "solution": "2 : a = 5a : x\nx = a × 5a / 2 = 5a²/2",
    "exam": "MTS - 11 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 483,
    "question": "If A : B = 3 : 4 and B : C = 6 : 5, then A : B : C is:",
    "options": [
      "9 : 12 : 20",
      "9 : 10 : 20",
      "9 : 10 : 12",
      "9 : 12 : 10"
    ],
    "correct": 3,
    "answer": "9 : 12 : 10",
    "solution": "Make B equal to 12: A : B = 9 : 12\nB : C = 12 : 10\nA : B : C = 9 : 12 : 10",
    "exam": "MTS - 11 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 484,
    "question": "If the income of T is 8 times his savings, then his expenditure is ______ times his savings.",
    "options": [
      "6",
      "7",
      "8",
      "5"
    ],
    "correct": 1,
    "answer": "7",
    "solution": "Let savings = S, so income = 8S\nExpenditure = income − savings = 8S − S = 7S",
    "exam": "MTS - 11 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 485,
    "question": "If a : b = 3 : 7, then the ratio of (5a + 7b) : (7a + 5b) is:",
    "options": [
      "3 : 7",
      "7 : 11",
      "7 : 9",
      "8 : 7"
    ],
    "correct": 3,
    "answer": "8 : 7",
    "solution": "Take a = 3, b = 7\n5a + 7b = 15 + 49 = 64; 7a + 5b = 21 + 35 = 56\n64 : 56 = 8 : 7",
    "exam": "MTS - 11 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 486,
    "question": "If the third proportion to 10 and x is 90 and the third proportion of 12 and y is 27. Find the value of (x + y).",
    "options": [
      "56",
      "44",
      "48",
      "50"
    ],
    "correct": 2,
    "answer": "48",
    "solution": "10 : x = x : 90, so x² = 900, x = 30\n12 : y = y : 27, so y² = 324, y = 18\nx + y = 48",
    "exam": "MTS - 12 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 487,
    "question": "A number is divided in the ratio 5:7. When 6 was added to each, the ratio changes to 7:9. Find the greater number.",
    "options": [
      "12",
      "18",
      "15",
      "21"
    ],
    "correct": 3,
    "answer": "21",
    "solution": "Parts are 5x and 7x\n(5x + 6)/(7x + 6) = 7/9 gives 45x + 54 = 49x + 42\nx = 3, so the greater part = 21",
    "exam": "MTS - 12 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 488,
    "question": "Rs. 6000 was to be divided among P, Q and R in the ratio of 5 : 7 : 8. By mistake it was divided among P, Q and R in the ratio of 9 : 7 : 4. What amount R has lost in the division?",
    "options": [
      "Rs. 900",
      "Rs. 600",
      "Rs. 300",
      "Rs. 1200"
    ],
    "correct": 3,
    "answer": "Rs. 1200",
    "solution": "Both ratios add to 20\nR should get 8/20 × 6000 = 2400\nR got 4/20 × 6000 = 1200\nLoss = Rs. 1200",
    "exam": "MTS - 12 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 489,
    "question": "In a room, there are 36 women and 20 men. What is the ratio of men to the total number of people in that room?",
    "options": [
      "14:11",
      "5:14",
      "5:11",
      "5:13"
    ],
    "correct": 1,
    "answer": "5:14",
    "solution": "Total = 36 + 20 = 56\nMen : total = 20 : 56 = 5 : 14",
    "exam": "MTS - 12 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 490,
    "question": "The falling height of an object is directly proportional to the square of the time. An object falls 80 cm in 4 seconds. Then in 8 seconds, from how much height (in cm) will the object fall?",
    "options": [
      "420",
      "320",
      "480",
      "360"
    ],
    "correct": 1,
    "answer": "320",
    "solution": "h ∝ t², and time doubles from 4 s to 8 s\nHeight becomes 2² = 4 times\n4 × 80 = 320 cm",
    "exam": "MTS - 12 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 491,
    "question": "The sum of the two numbers is the same as nine times their difference. The ratio of the numbers is:",
    "options": [
      "5 : 4",
      "3 : 4",
      "9 : 5",
      "3 : 7"
    ],
    "correct": 0,
    "answer": "5 : 4",
    "solution": "a + b = 9(a − b)\n8a = 10b\na : b = 5 : 4",
    "exam": "MTS - 12 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 492,
    "question": "The ratio of number of students in schools A and B is 5 : 8. If the number of students in schools A and B is increased by 20% and 15%, respectively, find the new ratio of students in schools A and B, respectively.",
    "options": [
      "15 : 23",
      "15 : 13",
      "13 : 15",
      "12 : 13"
    ],
    "correct": 0,
    "answer": "15 : 23",
    "solution": "A: 5 × 1.2 = 6\nB: 8 × 1.15 = 9.2\n6 : 9.2 = 60 : 92 = 15 : 23",
    "exam": "MTS - 12 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 493,
    "question": "The mean proportion between 17 and some unknown number is 51. What is the unknown number?",
    "options": [
      "17",
      "153",
      "51",
      "151"
    ],
    "correct": 1,
    "answer": "153",
    "solution": "Mean proportional: 51² = 17 × x.\nx = 2601 ÷ 17 = 153.",
    "exam": "MTS - 12 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 494,
    "question": "The weight of a circular disc varies directly as the product of the square of the radius and its thickness. Two identical/similar discs have their thickness in the ratio of 16 : 9. What is the ratio of their radii if the weight of the first is four times that of the second?",
    "options": [
      "3 : 2",
      "2 : 3",
      "1 : 2",
      "2 : 1"
    ],
    "correct": 0,
    "answer": "3 : 2",
    "solution": "W ∝ r² × t, so 4/1 = (r₁/r₂)² × 16/9.\n(r₁/r₂)² = 36/16 = 9/4.\nr₁ : r₂ = 3 : 2.",
    "exam": "MTS - 12 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 495,
    "question": "If X : Y = 2 : 3 and Y : Z = 6 : 7, then what is the value of (X + Z) : Y?",
    "options": [
      "17 : 14",
      "17 : 15",
      "11 : 6",
      "11 : 8"
    ],
    "correct": 2,
    "answer": "11 : 6",
    "solution": "Make Y equal: X : Y = 4 : 6 and Y : Z = 6 : 7.\nX : Y : Z = 4 : 6 : 7.\n(X + Z) : Y = 11 : 6.",
    "exam": "MTS - 13 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 496,
    "question": "The ratio of the number of boys to the number of girls in a school of 1650 students is 6 : 5. If 124 new boys are admitted and few new girls are admitted, the ratio changes to 4 : 3. What is the ratio of the newly admitted girls to the newly admitted boys?",
    "options": [
      "3 : 4",
      "62 : 9",
      "4 : 3",
      "9 : 62"
    ],
    "correct": 3,
    "answer": "9 : 62",
    "solution": "Boys = 900, girls = 750.\nNew boys = 1024, so girls = 1024 × 3/4 = 768.\nNew girls = 18.\nRatio = 18 : 124 = 9 : 62.",
    "exam": "MTS - 13 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 497,
    "question": "The income of A and B are in the ratio of 5 : 4 and the income of B and C are in the ratio of 5 : 6. What is the ratio of incomes of A and C?",
    "options": [
      "5 : 6",
      "24 : 25",
      "25 : 24",
      "6 : 5"
    ],
    "correct": 2,
    "answer": "25 : 24",
    "solution": "A : B = 25 : 20 and B : C = 20 : 24.\nA : C = 25 : 24.",
    "exam": "MTS - 13 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 498,
    "question": "Find a fourth proportional to the numbers 3, 9, 8.",
    "options": [
      "10",
      "12",
      "20",
      "24"
    ],
    "correct": 3,
    "answer": "24",
    "solution": "3 : 9 = 8 : x\nx = 9 × 8 ÷ 3 = 24",
    "exam": "MTS - 13 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 499,
    "question": "The ratio of incomes of Manish and Pankaj is 13 : 7. If Pankaj gets Rs. 6000 less than Manish, then what is the total income of Manish and Pankaj?",
    "options": [
      "Rs. 25000",
      "Rs. 20000",
      "Rs. 22500",
      "Rs. 24000"
    ],
    "correct": 1,
    "answer": "Rs. 20000",
    "solution": "Difference = 13 − 7 = 6 parts = 6000 → 1 part = 1000\nTotal = 20 parts = Rs. 20000",
    "exam": "MTS - 14 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 500,
    "question": "The cost of 23 tables is Rs. 52840. How many such tables can be purchased in Rs. 1690880?",
    "options": [
      "590",
      "690",
      "528",
      "736"
    ],
    "correct": 3,
    "answer": "736",
    "solution": "1690880 ÷ 52840 = 32\nSo the money buys 32 × 23 = 736 tables",
    "exam": "MTS - 14 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 501,
    "question": "Find the third proportional of two numbers 6 and 24.",
    "options": [
      "94",
      "84",
      "96",
      "86"
    ],
    "correct": 2,
    "answer": "96",
    "solution": "6 : 24 = 24 : x\nx = 24² ÷ 6 = 576 ÷ 6 = 96",
    "exam": "MTS - 14 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 502,
    "question": "In a company of 6400 employees the ratio of male and female employees is 5:3. What will be the number of male employees in the company?",
    "options": [
      "4000",
      "4500",
      "3000",
      "3500"
    ],
    "correct": 0,
    "answer": "4000",
    "solution": "Males = 5/8 × 6400\n= 4000",
    "exam": "MTS - 14 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 503,
    "question": "The salaries of X, Y and Z are in the ratio 8 : 5 : 12. If their salaries are increased by 10 percent, 20 percent and 30 percent respectively, then what will be the ratio of their increased salaries?",
    "options": [
      "22 : 15 : 39",
      "25 : 48 : 59",
      "24 : 47 : 58",
      "11 : 25 : 36"
    ],
    "correct": 0,
    "answer": "22 : 15 : 39",
    "solution": "New: 8 × 1.1 = 8.8, 5 × 1.2 = 6, 12 × 1.3 = 15.6\n8.8 : 6 : 15.6 = 88 : 60 : 156 = 22 : 15 : 39",
    "exam": "MTS - 14 Jun 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 504,
    "question": "If A : B : C = 2 : 3 : 4, then what will be the value of (A/B) : (B/C) : (C/A)?",
    "options": [
      "9 : 5 : 36",
      "8 : 7 : 25",
      "8 : 9 : 24",
      "12 : 10 : 13"
    ],
    "correct": 2,
    "answer": "8 : 9 : 24",
    "solution": "A/B = 2/3, B/C = 3/4, C/A = 2\nMultiply by 12: 8 : 9 : 24",
    "exam": "MTS - 14 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 505,
    "question": "In a class of boys and girls, the number of girls is twice the number of boys. If 20 more boys join the class, the ratio of girls and boys is 1 : 1. How many total students were there in the class initially?",
    "options": [
      "60",
      "75",
      "45",
      "90"
    ],
    "correct": 0,
    "answer": "60",
    "solution": "Boys = x, girls = 2x\n2x = x + 20 → x = 20\nInitial total = 20 + 40 = 60",
    "exam": "MTS - 14 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 506,
    "question": "Three numbers are in the ratio 1 : 2 : 3. By adding 5 to each of the numbers then the ratio changes to 2 : 3 : 4. The smallest number is:",
    "options": [
      "5",
      "15",
      "12",
      "20"
    ],
    "correct": 0,
    "answer": "5",
    "solution": "Numbers x, 2x, 3x. (x + 5)/(2x + 5) = 2/3\n3x + 15 = 4x + 10 → x = 5\nCheck: 10 : 15 : 20 = 2 : 3 : 4",
    "exam": "MTS - 14 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 507,
    "question": "If A : B = 2 : 1 and B : C = 1 : 3, then C : A is:",
    "options": [
      "3 : 1",
      "2 : 3",
      "3 : 2",
      "1 : 3"
    ],
    "correct": 2,
    "answer": "3 : 2",
    "solution": "A : B : C = 2 : 1 : 3\nC : A = 3 : 2",
    "exam": "MTS - 14 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 508,
    "question": "If A : B : C = 3 : 4 : 5, then √(A² + B²) : √(C² − B²) is:",
    "options": [
      "3 : 2",
      "4 : 5",
      "5 : 3",
      "3 : 5"
    ],
    "correct": 2,
    "answer": "5 : 3",
    "solution": "Take A = 3, B = 4, C = 5.\n√(9 + 16) = √25 = 5.\n√(25 − 16) = √9 = 3.\nRatio = 5 : 3",
    "exam": "MTS - 14 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 509,
    "question": "Find the fourth proportional of 12^35, 3^12 and 4^12.",
    "options": [
      "12^−23",
      "3^24",
      "12^−11",
      "4^24"
    ],
    "correct": 0,
    "answer": "12^−23",
    "solution": "Fourth proportional = (3^12 × 4^12) ÷ 12^35.\n3^12 × 4^12 = 12^12.\n12^12 ÷ 12^35 = 12^−23",
    "exam": "MTS - 14 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 510,
    "question": "The ratio of salary of P, Q and R is 5 : 6 : 8. If R gets Rs.2200 more than Q, then what is the salary of P?",
    "options": [
      "Rs.6500",
      "Rs.7000",
      "Rs.7700",
      "Rs.5500"
    ],
    "correct": 3,
    "answer": "Rs.5500",
    "solution": "R − Q = 8 − 6 = 2 parts = 2200, so 1 part = 1100.\nP = 5 × 1100 = Rs.5500",
    "exam": "MTS - 15 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 511,
    "question": "In a box, the ratio of number of green stones to black stones is 5:8. If there are 24 black stones, then how many total stones are in the box?",
    "options": [
      "13",
      "39",
      "26",
      "24"
    ],
    "correct": 1,
    "answer": "39",
    "solution": "8 parts = 24, so 1 part = 3.\nTotal = 13 × 3 = 39",
    "exam": "MTS - 15 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 512,
    "question": "A child has 50 paisa coins and 1 rupee coins. The ratio of number of 50 paise and 1 rupee coins is 4 : 3. If he has an amount of Rs. 10, then how many 50 paisa coins does he have?",
    "options": [
      "12",
      "10",
      "8",
      "16"
    ],
    "correct": 2,
    "answer": "8",
    "solution": "Let coins be 4x and 3x.\nValue = 4x × 0.5 + 3x × 1 = 5x = 10 → x = 2.\n50 paisa coins = 8",
    "exam": "MTS - 15 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 513,
    "question": "A certain amount of money is divided among A, B and C is in the ratio of 3 : 2 : 5. How much money will C get out of Rs 126?",
    "options": [
      "Rs.62",
      "Rs.43",
      "Rs.66",
      "Rs.63"
    ],
    "correct": 3,
    "answer": "Rs.63",
    "solution": "Total parts = 10.\nC = 5/10 × 126 = Rs.63",
    "exam": "MTS - 15 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 514,
    "question": "The total number of color blocks is 1260. If the ratio of red block to blue block is 2:5 and the ratio of blue block to yellow block is 15:7, then how many yellow blocks are there?",
    "options": [
      "315",
      "675",
      "270",
      "745"
    ],
    "correct": 0,
    "answer": "315",
    "solution": "R : B = 2 : 5 = 6 : 15; B : Y = 15 : 7.\nR : B : Y = 6 : 15 : 7, total 28 parts.\n1 part = 1260 ÷ 28 = 45.\nYellow = 7 × 45 = 315",
    "exam": "MTS - 15 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 515,
    "question": "In a bucket there are 40 red balls and 120 blue balls. The ratio of red to blue is :",
    "options": [
      "1:3",
      "3:4",
      "1:4",
      "2:3"
    ],
    "correct": 0,
    "answer": "1:3",
    "solution": "40 : 120 = 1 : 3",
    "exam": "MTS - 15 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 516,
    "question": "A earns in march twice as much as in each of the other months. What is the ratio of his earnings in march to the annual earnings?",
    "options": [
      "2 : 13",
      "3 : 8",
      "4 : 9",
      "2 : 7"
    ],
    "correct": 0,
    "answer": "2 : 13",
    "solution": "Let other months' earning = x each, March = 2x\nAnnual = 11x + 2x = 13x\nRatio = 2x : 13x = 2 : 13",
    "exam": "MTS - 15 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 517,
    "question": "If x : y : z = 2 : 3 : 4, then what is the value of 7x : 3y : 2z?",
    "options": [
      "14 : 9 : 8",
      "18 : 7 : 12",
      "12 : 6 : 11",
      "16 : 9 : 8"
    ],
    "correct": 0,
    "answer": "14 : 9 : 8",
    "solution": "Take x = 2, y = 3, z = 4\n7x : 3y : 2z = 14 : 9 : 8",
    "exam": "MTS - 16 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 518,
    "question": "If P : Q : R = 4 : 7 : 9 and R : S = 2 : 5, then what is the value of P : S?",
    "options": [
      "8 : 45",
      "1 : 5",
      "9 : 57",
      "10 : 43"
    ],
    "correct": 0,
    "answer": "8 : 45",
    "solution": "P : R = 4 : 9 = 8 : 18\nR : S = 2 : 5 = 18 : 45\nP : S = 8 : 45",
    "exam": "MTS - 16 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 519,
    "question": "Find the fourth proportion to the numbers 49, 51 and 98.",
    "options": [
      "96",
      "102",
      "112",
      "90"
    ],
    "correct": 1,
    "answer": "102",
    "solution": "49 : 51 = 98 : x\nx = 51 × 98 ÷ 49 = 102",
    "exam": "MTS - 16 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 520,
    "question": "Rs. 15000 is divided among E, F and G. E's share and F's share are in the ratio of 3 : 2. F's share and G's share are in the ratio of 6 : 5. How much amount will F receive?",
    "options": [
      "Rs. 3750",
      "Rs. 6750",
      "Rs. 4500",
      "Rs. 6000"
    ],
    "correct": 2,
    "answer": "Rs. 4500",
    "solution": "E : F = 3 : 2 = 9 : 6, F : G = 6 : 5\nE : F : G = 9 : 6 : 5 (total 20)\nF = 6/20 × 15000 = Rs. 4500",
    "exam": "MTS - 16 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 521,
    "question": "If X : Y = 3 : 2, then what is the value of (X − Y) : (X + Y)?",
    "options": [
      "4 : 5",
      "1 : 5",
      "8 : 9",
      "3 : 7"
    ],
    "correct": 1,
    "answer": "1 : 5",
    "solution": "Take X = 3, Y = 2\n(X − Y) : (X + Y) = 1 : 5",
    "exam": "MTS - 16 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 522,
    "question": "Find the fourth proportion to 55, 60 and 33.",
    "options": [
      "36",
      "24",
      "28",
      "30"
    ],
    "correct": 0,
    "answer": "36",
    "solution": "55 : 60 = 33 : x\nx = 60 × 33 ÷ 55 = 36",
    "exam": "MTS - 16 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 523,
    "question": "Find the mean proportion of 64 and 144.",
    "options": [
      "8",
      "108",
      "12",
      "96"
    ],
    "correct": 3,
    "answer": "96",
    "solution": "Mean proportional = √(64 × 144)\n= 8 × 12 = 96",
    "exam": "MTS - 16 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 524,
    "question": "If (x + y) : (y + z) : (z + x) = 3 : 5 : 7 and (x + y + z) = 45, then what is the value of z?",
    "options": [
      "18",
      "30",
      "27",
      "20"
    ],
    "correct": 2,
    "answer": "27",
    "solution": "Sum of the three pairs = 2(x + y + z) = 90\nRatio parts total 15, so one part = 6\nx + y = 18\nz = 45 − 18 = 27",
    "exam": "MTS - 16 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 525,
    "question": "Find the fourth proportion to 21, 49 and 18.",
    "options": [
      "42",
      "56",
      "49",
      "44"
    ],
    "correct": 0,
    "answer": "42",
    "solution": "21 : 49 = 18 : x\nx = 49 × 18 ÷ 21 = 42",
    "exam": "MTS - 16 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 526,
    "question": "A sum of Rs. 120 is divided among p, q and r in such a way that p gets Rs. 9 more than q and q gets Rs. 6 more than r. What is the ratio of shares of p, q and r respectively?",
    "options": [
      "18 : 15 : 13",
      "15 : 12 : 10",
      "16 : 13 : 11",
      "11 : 8 : 10"
    ],
    "correct": 2,
    "answer": "16 : 13 : 11",
    "solution": "Let r = x, then q = x + 6 and p = x + 15\n3x + 21 = 120, so x = 33\nShares = 48, 39, 33 = 16 : 13 : 11",
    "exam": "MTS - 17 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 527,
    "question": "If 2A = 3B = 7C, then what is the value of A : B : C?",
    "options": [
      "3 : 2 : 1",
      "21 : 14 : 6",
      "21 : 7 : 6",
      "14 : 18 : 5"
    ],
    "correct": 1,
    "answer": "21 : 14 : 6",
    "solution": "Let 2A = 3B = 7C = 42\nA = 21, B = 14, C = 6\nA : B : C = 21 : 14 : 6",
    "exam": "MTS - 17 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 528,
    "question": "The students in three classes are in a ratio of 3:7:8. If 6 students are increased in each class, the ratio changes to 11:23:26. Find the total number of students in the three classes before the increase.",
    "options": [
      "162",
      "112",
      "90",
      "144"
    ],
    "correct": 0,
    "answer": "162",
    "solution": "(3k + 6) : (7k + 6) = 11 : 23\n69k + 138 = 77k + 66, so k = 9\nTotal = 18k = 162",
    "exam": "MTS - 17 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 529,
    "question": "If 20% of a number is (1/6)th of another number, what is the ratio of first number to the second number?",
    "options": [
      "4:7",
      "5:6",
      "5:3",
      "4:5"
    ],
    "correct": 1,
    "answer": "5:6",
    "solution": "a/5 = b/6\na : b = 5 : 6",
    "exam": "MTS - 17 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 530,
    "question": "What is the third proportion of the numbers 15 and 30?",
    "options": [
      "45",
      "50",
      "40",
      "60"
    ],
    "correct": 3,
    "answer": "60",
    "solution": "15 : 30 = 30 : x\nx = 30² ÷ 15 = 60",
    "exam": "MTS - 18 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 531,
    "question": "Three numbers are in the ratio 4 : 5 : 7. The sum of the smallest and largest numbers is 44. What is the second smallest number?",
    "options": [
      "28",
      "32",
      "20",
      "24"
    ],
    "correct": 2,
    "answer": "20",
    "solution": "4k + 7k = 11k = 44, so k = 4\nSecond smallest = 5k = 20",
    "exam": "MTS - 18 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 532,
    "question": "In a box containing 45 bulbs, 12 are found to be defective. What is the ratio of the good bulbs to the total bulbs in the box?",
    "options": [
      "8:13",
      "5:8",
      "7:11",
      "11:15"
    ],
    "correct": 3,
    "answer": "11:15",
    "solution": "Good bulbs = 45 − 12 = 33\nRatio = 33 : 45 = 11 : 15",
    "exam": "MTS - 18 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 533,
    "question": "In a college, the ratio of the number of boys to girls is 3:8. If there are 180 boys, then how many girls are in the college?",
    "options": [
      "380",
      "480",
      "660",
      "420"
    ],
    "correct": 1,
    "answer": "480",
    "solution": "3 parts = 180, so 1 part = 60\nGirls = 8 × 60 = 480",
    "exam": "MTS - 18 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 534,
    "question": "The sum of three numbers is 126. If the ratio of the first to third is 3:7 and that of second to third is 4:7, then what is the second number?",
    "options": [
      "36",
      "27",
      "63",
      "56"
    ],
    "correct": 0,
    "answer": "36",
    "solution": "Third is 7 in both ratios, so first : second : third = 3 : 4 : 7\nTotal parts = 14, one part = 126 ÷ 14 = 9\nSecond number = 4 × 9 = 36",
    "exam": "MTS - 18 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 535,
    "question": "The salaries of Kabir and Vicky are in the ratio 5:2. If the increments of 20% and 12% are allowed respectively in their salaries, then what will be the new ratio of their salaries?",
    "options": [
      "25:73",
      "81:28",
      "75:28",
      "91:25"
    ],
    "correct": 2,
    "answer": "75:28",
    "solution": "New salaries: 5 × 1.20 = 6 and 2 × 1.12 = 2.24\nRatio = 6 : 2.24 = 600 : 224 = 75 : 28",
    "exam": "MTS - 18 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 536,
    "question": "If (P/2) = (Q/5) = (R/6), then what is the value of P² : (P + Q)² : (Q + R)²?",
    "options": [
      "10 : 56 : 169",
      "4 : 49 : 121",
      "9 : 64 : 144",
      "16 : 10 : 125"
    ],
    "correct": 1,
    "answer": "4 : 49 : 121",
    "solution": "Let P = 2k, Q = 5k, R = 6k\nP + Q = 7k and Q + R = 11k\nRatio = 4 : 49 : 121",
    "exam": "MTS - 19 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 537,
    "question": "A box contains Rs. 5 coins, Rs. 2 coins and Rs. 1 coins, and the ratio of their values is 10 : 6 : 3 respectively. If there are 256 coins in total, how many Rs. 5 coins are in the box?",
    "options": [
      "60",
      "72",
      "64",
      "84"
    ],
    "correct": 2,
    "answer": "64",
    "solution": "Ratio of numbers = 10/5 : 6/2 : 3/1 = 2 : 3 : 3\nOne part = 256 ÷ 8 = 32\nRs. 5 coins = 2 × 32 = 64",
    "exam": "MTS - 19 Jun 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 538,
    "question": "In a certain school the ratio of boys to girls is 5 : 7. If there are 2400 students in the school, find the number of girls.",
    "options": [
      "1400",
      "1600",
      "1200",
      "1000"
    ],
    "correct": 0,
    "answer": "1400",
    "solution": "Total parts = 12, one part = 2400 ÷ 12 = 200\nGirls = 7 × 200 = 1400",
    "exam": "MTS - 19 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 539,
    "question": "The ratio of speed of three racers is 5 : 2 : 1. What is the respective ratio of time taken by the three racers to cover the same distance?",
    "options": [
      "2 : 5 : 10",
      "2 : 5 : 8",
      "5 : 2 : 10",
      "2 : 5 : 3"
    ],
    "correct": 0,
    "answer": "2 : 5 : 10",
    "solution": "Time is inversely proportional to speed\n1/5 : 1/2 : 1 = 2 : 5 : 10",
    "exam": "MTS - 19 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 540,
    "question": "A bag contains Rs. 840 in the form of 2 rupee, 5 rupee and 10 rupee coins. The number of coins of 2 rupee, 5 rupee and 10 rupee are in the ratio of 5 : 7 : 6. What is the total number of coins in the bag?",
    "options": [
      "158",
      "132",
      "102",
      "144"
    ],
    "correct": 3,
    "answer": "144",
    "solution": "Value per set = 5 × 2 + 7 × 5 + 6 × 10 = 105\nSets = 840 ÷ 105 = 8\nCoins = (5 + 7 + 6) × 8 = 144",
    "exam": "MTS - 19 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 541,
    "question": "The mean proportional between 35 and a certain number N is four times the mean proportional between 14 and 30. The number N is:",
    "options": [
      "192",
      "75",
      "124",
      "92"
    ],
    "correct": 0,
    "answer": "192",
    "solution": "√(35N) = 4√(14 × 30)\n35N = 16 × 420 = 6720\nN = 192",
    "exam": "MTS - 19 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 542,
    "question": "If the ratio of boys to girls in a class is 8:5, which of the following option could be the total number of students in that class?",
    "options": [
      "81",
      "78",
      "57",
      "66"
    ],
    "correct": 1,
    "answer": "78",
    "solution": "Total must be a multiple of 8 + 5 = 13\nOnly 78 = 13 × 6 fits",
    "exam": "MTS - 19 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 543,
    "question": "If a : b : c = 5 : 6 : 4, then what is the value of (a + b + c) : (3a + b − c)?",
    "options": [
      "25 : 23",
      "18 : 23",
      "15 : 17",
      "18 : 19"
    ],
    "correct": 2,
    "answer": "15 : 17",
    "solution": "Take a = 5, b = 6, c = 4\na + b + c = 15\n3a + b − c = 15 + 6 − 4 = 17\nRatio = 15 : 17",
    "exam": "MTS - 19 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 544,
    "question": "What is the mean proportional of 9.61 and 3.61?",
    "options": [
      "3.17",
      "5.89",
      "4.87",
      "6.78"
    ],
    "correct": 1,
    "answer": "5.89",
    "solution": "Mean proportional = √(9.61 × 3.61)\n= 3.1 × 1.9 = 5.89",
    "exam": "MTS - 1 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 545,
    "question": "Two numbers A and B are such that the sum of 6% of A and 4% of B is two-fifth of the sum of 7% of A and 11% of B, then the ratio A : B is:",
    "options": [
      "3 : 7",
      "5 : 8",
      "1 : 8",
      "1 : 7"
    ],
    "correct": 2,
    "answer": "1 : 8",
    "solution": "0.06A + 0.04B = 0.4(0.07A + 0.11B) = 0.028A + 0.044B\n0.032A = 0.004B\nA : B = 1 : 8",
    "exam": "MTS - 1 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 546,
    "question": "Find the fourth proportional to (a + b)² × (a³ − b³), (a³ + b³), (a² − b²).",
    "options": [
      "(a² − ab + b²)/(a + b)",
      "(a² + ab + b²)/(a − b)",
      "(a² − ab + b²)/(a² + ab + b²)",
      "(a² + ab + b²)/(a² − b²)"
    ],
    "correct": 2,
    "answer": "(a² − ab + b²)/(a² + ab + b²)",
    "solution": "Fourth proportional = (a³ + b³)(a² − b²) ÷ [(a + b)²(a³ − b³)]\n= (a + b)(a² − ab + b²)(a − b)(a + b) ÷ [(a + b)²(a − b)(a² + ab + b²)]\n= (a² − ab + b²)/(a² + ab + b²)",
    "exam": "MTS - 1 Sep 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 547,
    "question": "P and Q are inversely proportional to each other and P is 10, when Q is 6. What will be the value of Q when P is 15?",
    "options": [
      "9",
      "4",
      "10",
      "5"
    ],
    "correct": 1,
    "answer": "4",
    "solution": "P × Q is constant = 10 × 6 = 60\nQ = 60 ÷ 15 = 4",
    "exam": "MTS - 1 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 548,
    "question": "If A : B = 3 : 4 and A : C = 9 : 8, then A : B : C is:",
    "options": [
      "9 : 12 : 8",
      "3 : 4 : 6",
      "9 : 8 : 12",
      "9 : 8 : 8"
    ],
    "correct": 0,
    "answer": "9 : 12 : 8",
    "solution": "Make A equal: A : B = 9 : 12\nA : C = 9 : 8\nA : B : C = 9 : 12 : 8",
    "exam": "MTS - 1 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 549,
    "question": "If A : B : C = 2 : 3 : 5, then what is the value of (A + B) : (B + C) : (C + A)?",
    "options": [
      "8 : 15 : 14",
      "5 : 8 : 7",
      "6 : 9 : 14",
      "9 : 10 : 12"
    ],
    "correct": 1,
    "answer": "5 : 8 : 7",
    "solution": "Take A = 2, B = 3, C = 5\nA + B = 5, B + C = 8, C + A = 7\nRatio = 5 : 8 : 7",
    "exam": "MTS - 20 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 550,
    "question": "The ratio of P, Q and R is 2 : 5 : 7 respectively. If their sum is 840, then what is the difference between P and R?",
    "options": [
      "300",
      "380",
      "200",
      "260"
    ],
    "correct": 0,
    "answer": "300",
    "solution": "One part = 840 ÷ (2 + 5 + 7) = 60\nR − P = (7 − 2) × 60 = 300",
    "exam": "MTS - 20 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 551,
    "question": "The ratio of copper and zinc in brass is 7 : 3. How much amount of copper will be there in 200 kg of brass?",
    "options": [
      "60 kg",
      "120 kg",
      "160 kg",
      "140 kg"
    ],
    "correct": 3,
    "answer": "140 kg",
    "solution": "Copper = 7/10 × 200 = 140 kg",
    "exam": "MTS - 20 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 552,
    "question": "If 60 percent of P = (6/7) of Q, then what is P : Q?",
    "options": [
      "10 : 7",
      "18 : 5",
      "9 : 5",
      "17 : 19"
    ],
    "correct": 0,
    "answer": "10 : 7",
    "solution": "(3/5)P = (6/7)Q\nP/Q = (6/7) × (5/3) = 10/7\nP : Q = 10 : 7",
    "exam": "MTS - 20 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 553,
    "question": "On a shelf, books with white cover and that with orange cover are in the ratio 12 : 21. If there are 945 books with orange cover, then the number of books with white cover is:",
    "options": [
      "645",
      "540",
      "1485",
      "840"
    ],
    "correct": 1,
    "answer": "540",
    "solution": "21 parts = 945, so 1 part = 45\nWhite = 12 × 45 = 540",
    "exam": "MTS - 20 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 554,
    "question": "If (7x + y) : (7x − y) = 7 : 3, then what is the value of x : y?",
    "options": [
      "4 : 3",
      "5 : 14",
      "15 : 6",
      "6 : 15"
    ],
    "correct": 1,
    "answer": "5 : 14",
    "solution": "3(7x + y) = 7(7x − y)\n21x + 3y = 49x − 7y\n10y = 28x → x : y = 10 : 28 = 5 : 14",
    "exam": "MTS - 2 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 555,
    "question": "The ratio of two numbers is 5 : 9. If 6 is added to the greater number and 6 is subtracted from the smaller number, then the greater number becomes 6 times the smaller number. What are the numbers?",
    "options": [
      "15 and 27",
      "10 and 18",
      "25 and 45",
      "20 and 36"
    ],
    "correct": 1,
    "answer": "10 and 18",
    "solution": "Let the numbers be 5x and 9x\n9x + 6 = 6(5x − 6) → 9x + 6 = 30x − 36\n21x = 42 → x = 2, so the numbers are 10 and 18",
    "exam": "MTS - 2 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 556,
    "question": "Divide Rs.14136 among A, B and C such that 2 times A's share, 3 times B's share and 5 times C's share are all equal. What is the share of C?",
    "options": [
      "Rs.3680",
      "Rs.456",
      "Rs.2736",
      "Rs.1413"
    ],
    "correct": 2,
    "answer": "Rs.2736",
    "solution": "2A = 3B = 5C → A : B : C = 1/2 : 1/3 : 1/5 = 15 : 10 : 6\nTotal parts = 31\nC = 14136 × 6/31 = Rs. 2736",
    "exam": "MTS - 2 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 557,
    "question": "Find the fourth proportion to 8, 14 and 24.",
    "options": [
      "42",
      "26",
      "40",
      "36"
    ],
    "correct": 0,
    "answer": "42",
    "solution": "8 : 14 = 24 : x\nx = 14 × 24 ÷ 8 = 42",
    "exam": "MTS - 3 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 558,
    "question": "a:b = 5:8 and b:c = 2:6. If a = 25, then find the value of c.",
    "options": [
      "90",
      "140",
      "120",
      "96"
    ],
    "correct": 2,
    "answer": "120",
    "solution": "b:c = 2:6 = 8:24\nSo a:b:c = 5:8:24\na = 25 means 1 part = 5\nc = 24 × 5 = 120",
    "exam": "MTS - 3 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 559,
    "question": "In a party hall, there are people in blue and red dresses. The ratio of number of men in blue to the number of women in red is 3 : 7. The ratio of men in red to the number of women in blue is 2 : 1. If the ratio of number of people in blue to the number of people in red is 35 : 76, then what is the ratio of men to the number of women?",
    "options": [
      "47 : 51",
      "40 : 43",
      "62 : 57",
      "52 : 59"
    ],
    "correct": 3,
    "answer": "52 : 59",
    "solution": "Men in blue = 3x, women in red = 7x, men in red = 2y, women in blue = y\n(3x + y)/(7x + 2y) = 35/76 → 228x + 76y = 245x + 70y → 6y = 17x\nTake x = 6, y = 17\nMen = 18 + 34 = 52, women = 42 + 17 = 59\nRatio = 52 : 59",
    "exam": "MTS - 4 May 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 560,
    "question": "If p : q is 4 : 3 and q : r is 5 : 2. Find p : q : r.",
    "options": [
      "20 : 15 : 6",
      "10 : 4 : 7",
      "15 : 6 : 20",
      "7 : 4 : 10"
    ],
    "correct": 0,
    "answer": "20 : 15 : 6",
    "solution": "p : q = 4 : 3 = 20 : 15\nq : r = 5 : 2 = 15 : 6\np : q : r = 20 : 15 : 6",
    "exam": "MTS - 4 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 561,
    "question": "In a school hostel, the monthly milk consumption of 90 students is 183 litres. If the monthly milk ration is increased to 915 litres, then how many students can be accommodated in the hostel? (Assuming that the milk consumption per person remains the same)",
    "options": [
      "250",
      "550",
      "450",
      "350"
    ],
    "correct": 2,
    "answer": "450",
    "solution": "915 ÷ 183 = 5 times the milk\nStudents = 90 × 5 = 450",
    "exam": "MTS - 4 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 562,
    "question": "The first, third and fourth terms of a proportion are 8, 16 and 6 respectively. What is the second term?",
    "options": [
      "3",
      "6",
      "8",
      "12"
    ],
    "correct": 0,
    "answer": "3",
    "solution": "8 : x = 16 : 6\n16x = 48\nx = 3",
    "exam": "MTS - 4 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 563,
    "question": "A lady invests ₹27,600 in three shares in the ratio 3 : 4 : 5 which pay dividends of 20%, 15% and 5% on her investment for that year, respectively. What is the total dividend?",
    "options": [
      "₹3,852",
      "₹3,335",
      "₹3,125",
      "₹2,535"
    ],
    "correct": 1,
    "answer": "₹3,335",
    "solution": "Shares: 27600 × 3/12 = 6900, × 4/12 = 9200, × 5/12 = 11500\nDividends: 20% of 6900 = 1380, 15% of 9200 = 1380, 5% of 11500 = 575\nTotal = ₹3,335",
    "exam": "MTS - 4 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 564,
    "question": "If A : B = 7 : 9 and B : C = 5 : 6, find the ratio of C and A respectively.",
    "options": [
      "15 : 14",
      "14 : 15",
      "54 : 35",
      "35 : 54"
    ],
    "correct": 2,
    "answer": "54 : 35",
    "solution": "A : B = 35 : 45, B : C = 45 : 54\nA : B : C = 35 : 45 : 54\nC : A = 54 : 35",
    "exam": "MTS - 4 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 565,
    "question": "Two numbers are in the ratio of 6 : 7. If the difference between these numbers is 16, then find the numbers.",
    "options": [
      "96, 112",
      "80, 96",
      "120, 136",
      "104, 120"
    ],
    "correct": 0,
    "answer": "96, 112",
    "solution": "Difference = 7 − 6 = 1 part = 16\nNumbers = 6 × 16 = 96 and 7 × 16 = 112",
    "exam": "MTS - 4 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 566,
    "question": "Find the mean proportional between 0.08 and 0.32.",
    "options": [
      "16",
      "0.016",
      "0.16",
      "1.6"
    ],
    "correct": 2,
    "answer": "0.16",
    "solution": "Mean proportional = √(0.08 × 0.32)\n= √0.0256 = 0.16",
    "exam": "MTS - 4 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 567,
    "question": "₹3,600 is divided such that half of the first part, one-third of the second part and one-fifth of the third part are the same. The value of the third part is:",
    "options": [
      "1080",
      "1000",
      "2400",
      "1800"
    ],
    "correct": 3,
    "answer": "1800",
    "solution": "Let a/2 = b/3 = c/5 = k\nThen a = 2k, b = 3k, c = 5k, total 10k = 3600\nk = 360, third part = 5 × 360 = 1800",
    "exam": "MTS - 4 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 568,
    "question": "Arrange the ratios in ascending order: 5 : 3 1/3, 6 1/4 : 3 1/8 and 3.5 : 4.5.",
    "options": [
      "3.5 : 4.5 < 5 : 3 1/3 < 6 1/4 : 3 1/8",
      "6 1/4 : 3 1/8 < 5 : 3 1/3 < 3.5 : 4.5",
      "5 : 3 1/3 < 3.5 : 4.5 < 6 1/4 : 3 1/8",
      "5 : 3 1/3 < 6 1/4 : 3 1/8 < 3.5 : 4.5"
    ],
    "correct": 0,
    "answer": "3.5 : 4.5 < 5 : 3 1/3 < 6 1/4 : 3 1/8",
    "solution": "5 ÷ 10/3 = 1.5\n6 1/4 ÷ 3 1/8 = 25/4 × 8/25 = 2\n3.5 ÷ 4.5 ≈ 0.78\nAscending: 0.78 < 1.5 < 2",
    "exam": "MTS - 5 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 569,
    "question": "If 15x = 24y = 32z, then x : y : z is equal to:",
    "options": [
      "32 : 15 : 20",
      "15 : 24 : 32",
      "32 : 20 : 15",
      "24 : 15 : 4"
    ],
    "correct": 2,
    "answer": "32 : 20 : 15",
    "solution": "Let 15x = 24y = 32z = 480\nx = 32, y = 20, z = 15\nx : y : z = 32 : 20 : 15",
    "exam": "MTS - 5 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 570,
    "question": "The incomes of P, Q and R are in the ratio of 9 : 15 : 10 and their savings are in the ratio 10 : 15 : 12. If R spends 60% of his income, what is the ratio of the expenditures of P, Q and R?",
    "options": [
      "18 : 17 : 30",
      "17 : 30 : 18",
      "17 : 18 : 30",
      "18 : 30 : 17"
    ],
    "correct": 1,
    "answer": "17 : 30 : 18",
    "solution": "Incomes 9k, 15k, 10k; R saves 40% of 10k = 4k\nSavings ratio 10 : 15 : 12 gives P = 10k/3, Q = 5k\nExpenditure: P = 9k − 10k/3 = 17k/3, Q = 10k, R = 6k\nRatio = 17 : 30 : 18",
    "exam": "MTS - 5 Sep 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 571,
    "question": "Profit of ₹29,120 is divided among A, B and C so that A's share is 2 1/2 times B's and B's share is 1 1/5 times C. Find B's share.",
    "options": [
      "₹6,940",
      "₹7,820",
      "₹6,720",
      "₹7,140"
    ],
    "correct": 2,
    "answer": "₹6,720",
    "solution": "A = 5B/2 and C = B ÷ 6/5 = 5B/6\nA + B + C = (15B + 6B + 5B)/6 = 26B/6\n26B/6 = 29120, so B = ₹6,720",
    "exam": "MTS - 5 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 572,
    "question": "The mean proportion of a and a/b² is ________.",
    "options": [
      "ab",
      "b/a",
      "a/b",
      "a/2b"
    ],
    "correct": 2,
    "answer": "a/b",
    "solution": "Mean proportional = √(a × a/b²)\n= √(a²/b²) = a/b",
    "exam": "MTS - 5 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 573,
    "question": "The average of the two numbers is 48. If 3 is added to a smaller number, then the ratio between them is 11 : 20. Find the larger number. (Round up to two decimal places).",
    "options": [
      "40.87",
      "3.87",
      "63.87",
      "70.87"
    ],
    "correct": 2,
    "answer": "63.87",
    "solution": "Sum = 96; let smaller = x, larger = 96 − x\n(x + 3)/(96 − x) = 11/20\n20x + 60 = 1056 − 11x, so x = 996/31 ≈ 32.13\nLarger = 96 − 32.13 = 63.87",
    "exam": "MTS - 5 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 574,
    "question": "Rupees 66,000 is to be divided amongst Asha, Bhupinder and Gargi in such a way that the ratio of their shares is to be: Asha : Bhupinder = 9 : 5 and Bhupinder : Gargi = 2 : 1. How much should Asha get?",
    "options": [
      "₹38,000",
      "₹36,000",
      "₹32,000",
      "₹34,000"
    ],
    "correct": 1,
    "answer": "₹36,000",
    "solution": "A : B = 18 : 10, B : G = 10 : 5\nA : B : G = 18 : 10 : 5, total 33\nAsha = 18/33 × 66000 = ₹36,000",
    "exam": "MTS - 5 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 575,
    "question": "A certain sum is to be divided between A, B, and C in the ratio 2 : 5 : 7. But by mistake, it was divided in the ratio 5 : 2 : 7. Thus B loses by ₹150. Find the sum.",
    "options": [
      "₹700",
      "₹850",
      "₹900",
      "₹625"
    ],
    "correct": 0,
    "answer": "₹700",
    "solution": "Both ratios total 14 parts\nB should get 5 parts but got 2, so 3 parts = ₹150\n1 part = 50, sum = 14 × 50 = ₹700",
    "exam": "MTS - 6 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 576,
    "question": "The fourth proportional to 1.5, 4.8 and 8 is:",
    "options": [
      "25.6",
      "26.5",
      "22.6",
      "24.5"
    ],
    "correct": 0,
    "answer": "25.6",
    "solution": "1.5 : 4.8 = 8 : x\nx = 4.8 × 8/1.5 = 25.6",
    "exam": "MTS - 6 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 577,
    "question": "Find the mean proportional between 56 and 14.",
    "options": [
      "42",
      "14",
      "35",
      "28"
    ],
    "correct": 3,
    "answer": "28",
    "solution": "Mean proportional = √(56 × 14)\n= √784 = 28",
    "exam": "MTS - 6 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 578,
    "question": "If p : q = 5 : 2, then (p² − q²) : (p² + q²) = ?",
    "options": [
      "29 : 21",
      "4 : 3",
      "3 : 4",
      "21 : 29"
    ],
    "correct": 3,
    "answer": "21 : 29",
    "solution": "Take p = 5, q = 2\np² − q² = 21, p² + q² = 29\nRatio = 21 : 29",
    "exam": "MTS - 6 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 579,
    "question": "If a : b = 3 : 2 and b : c = 5 : 4, then a : b : c is:",
    "options": [
      "11 : 8 : 10",
      "8 : 10 : 15",
      "15 : 10 : 8",
      "7 : 10 : 15"
    ],
    "correct": 2,
    "answer": "15 : 10 : 8",
    "solution": "Make b equal: a : b = 15 : 10, b : c = 10 : 8\na : b : c = 15 : 10 : 8",
    "exam": "MTS - 6 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 580,
    "question": "If A : B = 1/3 : 1/5, B : C = 1/7 : 1/8 and C : D = 1/10 : 1/21, then A : B : C : D is:",
    "options": [
      "40 : 24 : 21 : 10",
      "48 : 23 : 25 : 8",
      "8 : 3 : 7 : 5",
      "14 : 24 : 28 : 10"
    ],
    "correct": 0,
    "answer": "40 : 24 : 21 : 10",
    "solution": "A : B = 5 : 3, B : C = 8 : 7, C : D = 21 : 10\nA : B = 40 : 24, B : C = 24 : 21\nA : B : C : D = 40 : 24 : 21 : 10",
    "exam": "MTS - 6 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 581,
    "question": "The third proportional to 4 and 6 is:",
    "options": [
      "9",
      "16",
      "6",
      "36"
    ],
    "correct": 0,
    "answer": "9",
    "solution": "Third proportional = b²/a\n= 6² ÷ 4 = 36 ÷ 4 = 9",
    "exam": "MTS - 8 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 582,
    "question": "What is the compounded ratio of (2 : 5), (5 : 11) and (33 : 8)?",
    "options": [
      "3 : 4",
      "2 : 11",
      "33 : 5",
      "2 : 5"
    ],
    "correct": 0,
    "answer": "3 : 4",
    "solution": "Compounded ratio = (2 × 5 × 33) : (5 × 11 × 8)\n= 330 : 440 = 3 : 4",
    "exam": "MTS - 8 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 583,
    "question": "If 540 kg of grass would feed 100 cows for 9 days, then for how many days would 900 kg of grass feed 50 cows?",
    "options": [
      "50 days",
      "10 days",
      "20 days",
      "30 days"
    ],
    "correct": 3,
    "answer": "30 days",
    "solution": "Grass per cow per day = 540 ÷ (100 × 9) = 0.6 kg\nDays = 900 ÷ (50 × 0.6) = 30 days",
    "exam": "MTS - 8 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 584,
    "question": "The fourth proportional to 3.6, 4.2 and 5.4 is:",
    "options": [
      "1.4",
      "7.2",
      "1.2",
      "6.3"
    ],
    "correct": 3,
    "answer": "6.3",
    "solution": "Fourth proportional = (b × c) ÷ a\n= (4.2 × 5.4) ÷ 3.6 = 22.68 ÷ 3.6 = 6.3",
    "exam": "MTS - 8 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 585,
    "question": "Salaries of Ankur and Ankit are in the ratio 3:2. If the salaries of each is decreased by Rs 2500, the new ratio becomes 8:5. What is the sum of their salaries?",
    "options": [
      "Rs. 7500",
      "Rs. 12500",
      "Rs. 37500",
      "Rs. 28500"
    ],
    "correct": 2,
    "answer": "Rs. 37500",
    "solution": "(3x − 2500)/(2x − 2500) = 8/5\n15x − 12500 = 16x − 20000, so x = 7500\nSum = 5x = Rs. 37500",
    "exam": "MTS - 8 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 586,
    "question": "What is the fourth proportional to 816, 226, 408?",
    "options": [
      "108",
      "103",
      "113",
      "117"
    ],
    "correct": 2,
    "answer": "113",
    "solution": "Fourth proportional = (226 × 408) ÷ 816\n= 226 ÷ 2 = 113",
    "exam": "MTS - 8 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 587,
    "question": "The marks scored by a student are directly proportional to the time invested in studies. If the student gets 60 marks when he studies 4 hours a day, then how many hours he should use in his studies daily to get 75 marks?",
    "options": [
      "4.5",
      "5",
      "5.5",
      "6"
    ],
    "correct": 1,
    "answer": "5",
    "solution": "Marks per hour = 60 ÷ 4 = 15\nHours for 75 marks = 75 ÷ 15 = 5",
    "exam": "MTS - 8 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 588,
    "question": "Three numbers are in the ratio 5 : 2 : 7. The sum of their squares is 3822. The biggest number is:",
    "options": [
      "35",
      "38",
      "78",
      "49"
    ],
    "correct": 3,
    "answer": "49",
    "solution": "Numbers = 5x, 2x, 7x\n25x² + 4x² + 49x² = 78x² = 3822, so x² = 49, x = 7\nBiggest = 7 × 7 = 49",
    "exam": "MTS - 8 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 589,
    "question": "Among four numbers the sum of the smallest and largest is 72 more than the sum of middle two numbers. If the numbers are in the ratio 6 : 7 : 15 : 19, then the smallest number is:",
    "options": [
      "72",
      "144",
      "168",
      "216"
    ],
    "correct": 1,
    "answer": "144",
    "solution": "(6x + 19x) − (7x + 15x) = 3x = 72\nx = 24\nSmallest = 6 × 24 = 144",
    "exam": "MTS - 8 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 590,
    "question": "The mean proportional between 0.8 and 7.2 is:",
    "options": [
      "2.4",
      "3.4",
      "4.2",
      "1.2"
    ],
    "correct": 0,
    "answer": "2.4",
    "solution": "Mean proportional = √(0.8 × 7.2) = √5.76\n= 2.4",
    "exam": "MTS - 8 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 591,
    "question": "If p : q : r = 2 : 5 : 3 and r : s = 6 : 5, then what is the value of p : q : r : s?",
    "options": [
      "4 : 12 : 7 : 3",
      "4 : 10 : 6 : 5",
      "6 : 5 : 8 : 10",
      "8 : 12 : 7 : 8"
    ],
    "correct": 1,
    "answer": "4 : 10 : 6 : 5",
    "solution": "Make r equal: p : q : r = 4 : 10 : 6\nr : s = 6 : 5\np : q : r : s = 4 : 10 : 6 : 5",
    "exam": "MTS - 9 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 592,
    "question": "In a school library, the ratio of Science to English books is 10 : 13. If there are 400 Science books and due to increase in demand of Science books, few Science books are added by school authority and the ratio becomes 25 : 26. What is the number of Science books added?",
    "options": [
      "50",
      "100",
      "120",
      "80"
    ],
    "correct": 1,
    "answer": "100",
    "solution": "English books = 400 × 13/10 = 520\nNew Science = 520 × 25/26 = 500\nBooks added = 500 − 400 = 100",
    "exam": "MTS - 9 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 593,
    "question": "In a wallet, there are coins of Rs. 1, Rs. 2 and Rs. 5 in the ratio of 2 : 5 : 3 respectively. If there is Rs. 54 in all, then how many Rs. 5 coins are there?",
    "options": [
      "20",
      "10",
      "4",
      "6"
    ],
    "correct": 3,
    "answer": "6",
    "solution": "Let coins be 2x, 5x, 3x\nValue = 2x + 10x + 15x = 27x = 54, so x = 2\nRs. 5 coins = 3 × 2 = 6",
    "exam": "MTS - 9 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 594,
    "question": "The average price of two items is Rs. 2440. If their prices are in the ratio 9 : 11, then find the price of the costlier item.",
    "options": [
      "Rs. 2684",
      "Rs. 2552",
      "Rs. 2442",
      "Rs. 2992"
    ],
    "correct": 0,
    "answer": "Rs. 2684",
    "solution": "Total price = 2 × 2440 = 4880\nCostlier item = 4880 × 11/20 = Rs. 2684",
    "exam": "MTS - 9 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 595,
    "question": "Three positive numbers are in the proportion of 2 : 3 : 5. If the sum of their squares is 342, then find the largest number.",
    "options": [
      "35",
      "55",
      "15",
      "25"
    ],
    "correct": 2,
    "answer": "15",
    "solution": "Let numbers be 2k, 3k, 5k\n4k² + 9k² + 25k² = 38k² = 342, so k² = 9, k = 3\nLargest = 5 × 3 = 15",
    "exam": "MTS - 9 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 596,
    "question": "If A is the mean proportion of 24 and 6. B is the mean proportion of 81 and 9. Find the value of 3A + B.",
    "options": [
      "33",
      "32",
      "63",
      "55"
    ],
    "correct": 2,
    "answer": "63",
    "solution": "A = √(24 × 6) = √144 = 12\nB = √(81 × 9) = √729 = 27\n3A + B = 36 + 27 = 63",
    "exam": "MTS - 9 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 597,
    "question": "Suppose the ratio of income to expenditure is 8 : 5. If income rises by 40% and expenditure falls by 10%, and the initial expenditure is ₹10,000, what is the amount (in ₹) of saving after these changes?",
    "options": [
      "13,400",
      "13,500",
      "13,300",
      "13,200"
    ],
    "correct": 0,
    "answer": "13,400",
    "solution": "Income = 8/5 × 10000 = 16000\nNew income = 16000 × 1.4 = 22400\nNew expenditure = 10000 × 0.9 = 9000\nSaving = 22400 − 9000 = ₹13,400",
    "exam": "CGL - 10 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 598,
    "question": "If x : (y + z) = 3 : 8, y : (x + z) = 4 : 11, and x + y + z = 4950, then find the value of z − y.",
    "options": [
      "720",
      "1080",
      "840",
      "960"
    ],
    "correct": 3,
    "answer": "960",
    "solution": "x = 3/11 × 4950 = 1350\ny = 4/15 × 4950 = 1320\nz = 4950 − 2670 = 2280\nz − y = 960",
    "exam": "CGL - 12 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 599,
    "question": "₹265 is divided into A, B and C such that B gets ₹30 and the ratio of the amounts B and C get is 2:5.\nA. Ratio of the amounts of A and B is 16 : 3\nB. Ratio of the amounts of A and C is 32 : 15\nC. Total amount of A and C is ₹235\nD. Ratio of the amounts of (C+A) and (B+C) is 40 : 21\nChoose the correct answer from the options given below.",
    "options": [
      "A, B, C only",
      "B, C, D only",
      "D, A, B only",
      "C, D, A only"
    ],
    "correct": 0,
    "answer": "A, B, C only",
    "solution": "B = 30, C = 75, A = 265 − 105 = 160\nA : B = 16 : 3 ✓; A : C = 32 : 15 ✓; A + C = 235 ✓\n(C + A) : (B + C) = 235 : 105 = 47 : 21 ✗\nSo A, B, C only",
    "exam": "CGL - 12 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 600,
    "question": "The sides of a scalene triangle are in the ratio 13 : 14 : 15. If its perimeter is 126 cm, find the length of its longest side.",
    "options": [
      "52 cm",
      "48 cm",
      "42 cm",
      "45 cm"
    ],
    "correct": 3,
    "answer": "45 cm",
    "solution": "Sum of ratio parts = 13 + 14 + 15 = 42\nOne part = 126 ÷ 42 = 3 cm\nLongest side = 15 × 3 = 45 cm",
    "exam": "CGL - 12 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 601,
    "question": "The numbers of red, blue and green marbles in a bag are in the ratio 3 : 4 : 6. If 20 red marbles, 15 blue marbles and an unknown number of green marbles are added to the bag, the ratio of red, blue and green marbles becomes 4 : 5 : 7. Determine the number of green marbles added.",
    "options": [
      "3",
      "5",
      "7",
      "9"
    ],
    "correct": 1,
    "answer": "5",
    "solution": "Let the counts be 3k, 4k, 6k\n(3k + 20)/(4k + 15) = 4/5 → 15k + 100 = 16k + 60 → k = 40\nRed = 140, so green must be 140 × 7/4 = 245\nGreen added = 245 − 240 = 5",
    "exam": "CGL - 12 Sep 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 602,
    "question": "A company placed an order for 20 high-end laptops and some quantity of standard desktops. The price of a high-end laptop was 5 times that of a standard desktop. Due to a mistake, the numbers of laptops and desktops were interchanged in the delivery. This caused the total bill to increase by 80%. What was the ratio of the number of high-end laptops to standard desktops in the original order?",
    "options": [
      "1:2",
      "2:1",
      "5:2",
      "2:5"
    ],
    "correct": 3,
    "answer": "2:5",
    "solution": "Let desktop price = p, laptop = 5p, desktops ordered = d\nOriginal bill = 100p + dp; swapped bill = 5dp + 20p\n5d + 20 = 1.8(100 + d) → 3.2d = 160 → d = 50\nRatio = 20 : 50 = 2 : 5",
    "exam": "CGL - 12 Sep 2025 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 603,
    "question": "The ratio of boys to girls in a school is 7 : 5. If 20 more girls join the school, the new ratio of boys to girls becomes 7 : 6. What was the total number of students in the school initially?",
    "options": [
      "200",
      "240",
      "300",
      "360"
    ],
    "correct": 1,
    "answer": "240",
    "solution": "Boys = 7k, girls = 5k\n7k/(5k + 20) = 7/6 → 6k = 5k + 20 → k = 20\nTotal = 12k = 240",
    "exam": "CGL - 12 Sep 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 604,
    "question": "If 60% of A = 0.3 of B = 1/6 of C, find A : B : C.",
    "options": [
      "5 : 10 : 18",
      "18 : 10 : 5",
      "6 : 3 : 10",
      "10 : 5 : 18"
    ],
    "correct": 0,
    "answer": "5 : 10 : 18",
    "solution": "Let 0.6A = 0.3B = C/6 = k\nA = 5k/3, B = 10k/3, C = 6k\nMultiply by 3/k: A : B : C = 5 : 10 : 18",
    "exam": "CGL - 12 Sep 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 605,
    "question": "Rahul sells fruit juice by mixing fruit and water in the ratio of 17 : 8. Since Rahul's juice tastes good, Rohan prepares the same mixture by mixing m litres of water with 153 litres of fruit, following Rahul's recipe. Find the value of √(m/2).",
    "options": [
      "9",
      "5",
      "6",
      "3"
    ],
    "correct": 2,
    "answer": "6",
    "solution": "153 = 17 × 9, so water m = 8 × 9 = 72 litres.\n√(72/2) = √36 = 6.",
    "exam": "CGL - 13 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 606,
    "question": "Sharanya's bag has 50-paise, 25-paise and 10-paise coins. The ratio of the total monetary value of the 50-paise to the 25-paise coins is 3:2. The ratio of the total number of 25-paise coins to 10-paise coins is 4:5. If the total number of coins in the bag is 480, calculate the total monetary value of all the coins in the bag.",
    "options": [
      "Rs. 160",
      "Rs. 150",
      "Rs. 130",
      "Rs. 120"
    ],
    "correct": 3,
    "answer": "Rs. 120",
    "solution": "Let 25p coins = 4k (value Rs. k) and 10p coins = 5k.\n50p value = 1.5k ⇒ 50p coins = 3k\n3k + 4k + 5k = 12k = 480 ⇒ k = 40\nValue = 1.5 × 40 + 40 + 0.1 × 200 = 60 + 40 + 20 = Rs. 120",
    "exam": "CGL - 13 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 607,
    "question": "A shopkeeper ordered 12 kg of premium coffee and some kg of regular coffee. The price of premium coffee per kg was three times that of regular coffee. Due to a billing mistake, the quantities of the two types were interchanged, which reduced the total bill by 30%. What was the ratio of the quantity of premium coffee to regular coffee in the original order?",
    "options": [
      "21:31",
      "23:24",
      "14:13",
      "23:11"
    ],
    "correct": 3,
    "answer": "23:11",
    "solution": "Let regular price = p, premium = 3p, regular quantity = x.\nOriginal bill = 36p + xp; wrong bill = 3xp + 12p\n3x + 12 = 0.7(36 + x) ⇒ 2.3x = 13.2 ⇒ x = 132/23\nRatio = 12 : 132/23 = 23 : 11",
    "exam": "CGL - 13 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Hard"
  },
  {
    "id": 608,
    "question": "In a sports survey of 150 students, determine the ratio of students who play Cricket to those who play Badminton.\nPlay Cricket and Badminton: 30\nPlay Cricket but not Badminton: 50\nPlay Badminton but not Cricket: 40\nPlay neither sport: 30",
    "options": [
      "8:7",
      "7:5",
      "8:9",
      "4:3"
    ],
    "correct": 0,
    "answer": "8:7",
    "solution": "Cricket players = 30 + 50 = 80.\nBadminton players = 30 + 40 = 70.\nRatio = 80 : 70 = 8 : 7.",
    "exam": "CGL - 13 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 609,
    "question": "A bookstore ordered 10 boxes of hardcover books and some boxes of paperback books. Hardcovers cost twice as much per box as paperbacks. Due to an order error, the quantities were swapped, increasing the bill by 20%. What is the ratio of hardcover to paperback boxes originally?",
    "options": [
      "4:7",
      "1:3",
      "2:3",
      "3:2"
    ],
    "correct": 0,
    "answer": "4:7",
    "solution": "Let paperback cost p per box and n boxes; hardcover costs 2p.\nOriginal bill = 20p + np; swapped bill = 2np + 10p.\n2n + 10 = 1.2(20 + n), so 0.8n = 14 and n = 17.5.\nRatio = 10 : 17.5 = 4 : 7.",
    "exam": "CGL - 13 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Hard"
  },
  {
    "id": 610,
    "question": "A pipe is divided in the ratio 3/7 : 2/5 : 3/4. Total length = 8 m. Find the largest piece.",
    "options": [
      "3.2 m",
      "3.8 m",
      "4.0 m",
      "4.4 m"
    ],
    "correct": 1,
    "answer": "3.8 m",
    "solution": "Multiply by LCM 140: 60 : 56 : 105, total 221.\nLargest piece = 8 × 105/221 ≈ 3.8 m.",
    "exam": "CGL - 13 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 611,
    "question": "The ratio of the price of two bicycles was 7 : 8. Two years later, when the price of the first has risen by 30% and the price of the second increases by ₹1,500, their prices are in the ratio 15 : 16. What is the original price (in ₹) of the second bicycle?",
    "options": [
      "₹7,031.25",
      "₹8,103.25",
      "₹7,013.25",
      "₹8,031.25"
    ],
    "correct": 0,
    "answer": "₹7,031.25",
    "solution": "Let prices be 7x and 8x. New prices: 9.1x and 8x + 1500.\n16 × 9.1x = 15(8x + 1500) ⇒ 145.6x = 120x + 22500\n25.6x = 22500 ⇒ x = 878.90625\nSecond bicycle = 8x = ₹7,031.25",
    "exam": "CGL - 14 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 612,
    "question": "If A : B = 3 : 4, B : C = 5 : 6, and C : D = 7 : 8, then find B : D.",
    "options": [
      "35 : 48",
      "40 : 56",
      "42 : 56",
      "45 : 64"
    ],
    "correct": 0,
    "answer": "35 : 48",
    "solution": "B/D = (B/C) × (C/D)\n= (5/6) × (7/8) = 35/48\nSo B : D = 35 : 48",
    "exam": "CGL - 14 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 613,
    "question": "What should be subtracted from 8, 10, 11, 14 so that the remaining numbers may be proportional?",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "correct": 0,
    "answer": "2",
    "solution": "Let x be subtracted: (8 − x)(14 − x) = (10 − x)(11 − x)\n112 − 22x + x² = 110 − 21x + x²\nx = 2",
    "exam": "CGL - 14 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 614,
    "question": "Arun ordered 8 kg of type-A sugar and some additional kilograms of type-B sugar. Type-A costs twice as much per kg as type-B. When delivered, quantities were swapped, increasing the bill by 35%. Find the ratio of original type-A to type-B quantity.",
    "options": [
      "1 : 2",
      "13 : 34",
      "12 : 17",
      "34 : 13"
    ],
    "correct": 1,
    "answer": "13 : 34",
    "solution": "Let B cost p per kg, A cost 2p; B quantity = x kg\nOriginal bill = 16p + xp; swapped bill = 2xp + 8p\n2x + 8 = 1.35(16 + x) → 0.65x = 13.6 → x = 272/13\nRatio = 8 : 272/13 = 104 : 272 = 13 : 34",
    "exam": "CGL - 14 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Hard"
  },
  {
    "id": 615,
    "question": "Red, blue, green balls are in ratio 2:3:5. If 15 red, 10 blue, unknown green are added, ratio becomes 3:4:6. Green balls added?",
    "options": [
      "3",
      "5",
      "7",
      "0"
    ],
    "correct": 3,
    "answer": "0",
    "solution": "Let balls be 2k, 3k, 5k\n(2k + 15)/3 = (3k + 10)/4 → 8k + 60 = 9k + 30 → k = 30\nRed = 75, blue = 100, so one ratio unit = 25 and green must be 150\nOriginal green = 150, so 0 green balls were added",
    "exam": "CGL - 14 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 616,
    "question": "A shop ordered 8 dozen type-A pens and some dozen type-B pens. Type-A costs 2.5 times type-B per dozen. When delivered, quantities swapped, bill increased 50%. Ratio type-A:type-B original?",
    "options": [
      "1:1",
      "4:11",
      "2:13",
      "13:12"
    ],
    "correct": 1,
    "answer": "4:11",
    "solution": "Let B cost p per dozen, A cost 2.5p; B quantity = x dozen\nOriginal = 20p + xp; swapped = 2.5xp + 8p\n2.5x + 8 = 1.5(20 + x) → x = 22\nRatio = 8 : 22 = 4 : 11",
    "exam": "CGL - 14 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 617,
    "question": "Riya and Supriti have two glasses of equal volume. Both have some milk in their glasses. Riya says to Supriti, \"Give me half of the milk in your glass so that my glass will be full of milk.\" Supriti says to Riya, \"Instead, you give me one-fourth of the milk in your glass so that my glass will be full of milk.\" Find the ratio of volumes of milk in their glasses.",
    "options": [
      "1:3",
      "3:4",
      "2:3",
      "1:2"
    ],
    "correct": 2,
    "answer": "2:3",
    "solution": "Let Riya have r, Supriti s, capacity C\nr + s/2 = C and s + r/4 = C\nr + s/2 = s + r/4 → 3r/4 = s/2 → r : s = 2 : 3",
    "exam": "CGL - 15 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 618,
    "question": "Find the mean proportional between 9 − 3√2 and 6 + 2√2.",
    "options": [
      "√53",
      "√38",
      "√42",
      "√61"
    ],
    "correct": 2,
    "answer": "√42",
    "solution": "Mean proportional = √[(9 − 3√2)(6 + 2√2)]\n= √(54 + 18√2 − 18√2 − 12)\n= √42",
    "exam": "CGL - 15 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 619,
    "question": "If P : Q = 5 : 3, Q : R = 4 : 7, and R : S = 2 : 3, find the ratio P : S.",
    "options": [
      "20 : 63",
      "40 : 63",
      "35 : 72",
      "15 : 28"
    ],
    "correct": 1,
    "answer": "40 : 63",
    "solution": "P : Q : R = 20 : 12 : 21\nR : S = 2 : 3 = 21 : 31.5, so scale everything by 2\nP : Q : R : S = 40 : 24 : 42 : 63\nP : S = 40 : 63",
    "exam": "CGL - 15 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 620,
    "question": "A container holds three liquids X, Y, and Z in the ratio 3 : 4 : 5. If 8 liters of X, 10 liters of Y, and a certain amount of Z are added, the new ratio becomes 7 : 9 : 12. Find the quantity (in liters) of Z added.",
    "options": [
      "11 liters",
      "14 liters",
      "16 liters",
      "18 liters"
    ],
    "correct": 1,
    "answer": "14 liters",
    "solution": "Let X = 3k, Y = 4k, Z = 5k\n(3k + 8)/(4k + 10) = 7/9 gives 27k + 72 = 28k + 70, so k = 2\nNew X = 14 = 7 × 2, so new Z = 12 × 2 = 24\nZ added = 24 − 10 = 14 liters",
    "exam": "CGL - 15 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 621,
    "question": "If p : q = 4 : 5, then find (8p + 3q) : (8p − 3q).",
    "options": [
      "47 : 17",
      "21 : 37",
      "15 : 33",
      "3 : 5"
    ],
    "correct": 0,
    "answer": "47 : 17",
    "solution": "Put p = 4, q = 5\n8p + 3q = 32 + 15 = 47\n8p − 3q = 32 − 15 = 17\nRatio = 47 : 17",
    "exam": "CGL - 15 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 622,
    "question": "A ₹54,000 grant is distributed among Research, Teaching, and Administration in a 6:8:4 ratio. Teaching department uses ₹5,000 for equipment and ₹3,000 for books, then distributes the rest to four faculty members in a 4:3:2:1 ratio. How much does the faculty member with the smallest share receive?",
    "options": [
      "₹1,600",
      "₹1,800",
      "₹2,000",
      "₹2,200"
    ],
    "correct": 0,
    "answer": "₹1,600",
    "solution": "Teaching = 54000 × 8/18 = ₹24,000\nLeft after spending = 24000 − 8000 = ₹16,000\nSmallest share = 16000 × 1/10 = ₹1,600",
    "exam": "CGL - 15 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 623,
    "question": "Boxes A, B and C initially contain items in the ratio 3 : 4 : 5. A gives one-third of its items to B; B then gives one-fourth of its new total to C. What is the final ratio A : B : C?",
    "options": [
      "8 : 20 : 24",
      "6 : 15 : 25",
      "8 : 15 : 25",
      "8 : 15 : 20"
    ],
    "correct": 2,
    "answer": "8 : 15 : 25",
    "solution": "Let A = 12, B = 16, C = 20\nA gives 4: A = 8, B = 20\nB gives 5: B = 15, C = 25\nA : B : C = 8 : 15 : 25",
    "exam": "CGL - 16 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 624,
    "question": "If a : b : c = 3 : 4 : 5 and a + 2b + c = 48, find the value of c.",
    "options": [
      "10",
      "12",
      "15",
      "18"
    ],
    "correct": 2,
    "answer": "15",
    "solution": "Let a = 3k, b = 4k, c = 5k\n3k + 8k + 5k = 16k = 48, so k = 3\nc = 5 × 3 = 15",
    "exam": "CGL - 16 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 625,
    "question": "Sixty per cent of Anil's monthly income is equal to seventy-five per cent of Sunil's monthly income. If Anil's income is reduced by ₹300 while Sunil's income remains unchanged, the ratio of their new incomes becomes 7 : 6. Find Sunil's monthly income.",
    "options": [
      "₹2900",
      "₹5000",
      "₹3600",
      "₹4200"
    ],
    "correct": 2,
    "answer": "₹3600",
    "solution": "0.6A = 0.75S, so A = 5S/4\n(5S/4 − 300) : S = 7 : 6\n6(5S/4 − 300) = 7S gives 7.5S − 1800 = 7S\nS = ₹3600",
    "exam": "CGL - 16 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 626,
    "question": "A wallet contains ₹20, ₹10, and ₹5 notes in the ratio 2 : 3 : 5. If the total amount is ₹760, find the number of notes of each kind.",
    "options": [
      "12 of ₹20, 18 of ₹10, 30 of ₹5",
      "16 of ₹20, 24 of ₹10, 40 of ₹5",
      "20 of ₹20, 30 of ₹10, 50 of ₹5",
      "14 of ₹20, 21 of ₹10, 35 of ₹5"
    ],
    "correct": 1,
    "answer": "16 of ₹20, 24 of ₹10, 40 of ₹5",
    "solution": "Notes = 2k, 3k, 5k\nValue = 40k + 30k + 25k = 95k = 760\nk = 8, so 16, 24 and 40 notes",
    "exam": "CGL - 16 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 627,
    "question": "If A : B = 7 : 9, B : C = 3 : 5 and C : D = 8 : 11, find A : B : C : D.",
    "options": [
      "56 : 72 : 120 : 165",
      "7 : 9 : 5 : 11",
      "21 : 27 : 45 : 66",
      "189 : 243 : 405 : 528"
    ],
    "correct": 0,
    "answer": "56 : 72 : 120 : 165",
    "solution": "B : C = 3 : 5 = 9 : 15, so A : B : C = 7 : 9 : 15\nMultiply by 8: 56 : 72 : 120\nC : D = 8 : 11 = 120 : 165\nA : B : C : D = 56 : 72 : 120 : 165",
    "exam": "CGL - 16 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 628,
    "question": "If A : B = 4 : 9, B : C = 3 : 7 and C : D = 5 : 2, find A : B : C : D.",
    "options": [
      "20 : 45 : 105 : 42",
      "4 : 9 : 7 : 2",
      "12 : 27 : 63 : 18",
      "20 : 105 : 45 : 42"
    ],
    "correct": 0,
    "answer": "20 : 45 : 105 : 42",
    "solution": "Make B common: A : B : C = 12 : 27 : 63\nMake C common with C : D = 5 : 2: multiply by 5 and C : D by 63\nA : B : C : D = 60 : 135 : 315 : 126\nDivide by 3: 20 : 45 : 105 : 42",
    "exam": "CGL - 16 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 629,
    "question": "A box contains ₹2, ₹1, and 50p coins in the ratio 3 : 4 : 5. If the total value is ₹250, find the number of 50p coins.",
    "options": [
      "50",
      "100",
      "125",
      "150"
    ],
    "correct": 1,
    "answer": "100",
    "solution": "Let coins be 3x, 4x, 5x\nValue = 6x + 4x + 2.5x = 12.5x = 250\nx = 20\n50p coins = 5 × 20 = 100",
    "exam": "CGL - 16 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 630,
    "question": "If A : B = 4 : 5, B : C = 6 : 7, and C : D = 10 : 11, find the compound ratio A : B : C : D.",
    "options": [
      "48 : 60 : 70 : 77",
      "4 : 5 : 7 : 11",
      "24 : 30 : 35 : 44",
      "8 : 10 : 14 : 11"
    ],
    "correct": 0,
    "answer": "48 : 60 : 70 : 77",
    "solution": "Make B common: A : B : C = 24 : 30 : 35\nMake C common with 10 : 11: multiply by 2 → 48 : 60 : 70\nD = 70 × 11/10 = 77\nA : B : C : D = 48 : 60 : 70 : 77",
    "exam": "CGL - 17 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 631,
    "question": "If 20% of (A + B) = 50% of (A – B), then find the ratio A : B.",
    "options": [
      "3 : 7",
      "5 : 2",
      "7 : 3",
      "4 : 3"
    ],
    "correct": 2,
    "answer": "7 : 3",
    "solution": "0.2A + 0.2B = 0.5A − 0.5B.\n0.7B = 0.3A → A/B = 7/3.\nA : B = 7 : 3.",
    "exam": "CGL - 18 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 632,
    "question": "A bag contains ₹10, ₹5, and ₹2 coins in the ratio 3 : 4 : 5. If the total amount of money in the bag is ₹600, find the number of coins of each kind.",
    "options": [
      "20 coins of ₹10, 30 coins of ₹5, and 40 coins of ₹2",
      "30 coins of ₹10, 40 coins of ₹5, and 50 coins of ₹2",
      "15 coins of ₹10, 20 coins of ₹5, and 25 coins of ₹2",
      "45 coins of ₹10, 60 coins of ₹5, and 75 coins of ₹2"
    ],
    "correct": 1,
    "answer": "30 coins of ₹10, 40 coins of ₹5, and 50 coins of ₹2",
    "solution": "Let the coins be 3k, 4k, 5k.\nValue = 30k + 20k + 10k = 60k = 600 → k = 10.\nCoins: 30 of ₹10, 40 of ₹5, 50 of ₹2.",
    "exam": "CGL - 18 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 633,
    "question": "If 30% of A = 0.25 of B = 1/5 of C, then what is A : B : C?",
    "options": [
      "10 : 12 : 15",
      "5 : 6 : 8",
      "6 : 5 : 10",
      "15 : 12 : 10"
    ],
    "correct": 0,
    "answer": "10 : 12 : 15",
    "solution": "Let each = k: A = k/0.3, B = 4k, C = 5k\nA : B : C = 10/3 : 4 : 5\nMultiply by 3: 10 : 12 : 15",
    "exam": "CGL - 18 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 634,
    "question": "If 20% of P = 15% of Q = 12% of R, find P : Q : R.",
    "options": [
      "3 : 4 : 5",
      "5 : 4 : 3",
      "15 : 20 : 12",
      "4 : 5 : 6"
    ],
    "correct": 0,
    "answer": "3 : 4 : 5",
    "solution": "Let 20% of P = 15% of Q = 12% of R = k.\nP = 5k, Q = 20k/3, R = 25k/3.\nMultiply by 3: 15 : 20 : 25 = 3 : 4 : 5.",
    "exam": "CGL - 19 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 635,
    "question": "If 20% of m is equal to 80% of n, what is the ratio m : n?",
    "options": [
      "1:4",
      "4:1",
      "1:2",
      "2:1"
    ],
    "correct": 1,
    "answer": "4:1",
    "solution": "0.2m = 0.8n\nm ÷ n = 0.8 ÷ 0.2 = 4\nm : n = 4 : 1",
    "exam": "CGL - 19 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 636,
    "question": "If (a + b) : (a – b) = 7 : 3, find (a² + b²) : (a² – b²).",
    "options": [
      "29:21",
      "58:42",
      "31:25",
      "17:13"
    ],
    "correct": 0,
    "answer": "29:21",
    "solution": "Take a + b = 7, a − b = 3, so a = 5, b = 2\na² + b² = 29, a² − b² = 21\nRatio = 29 : 21",
    "exam": "CGL - 19 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 637,
    "question": "Find the mean proportional between 0.81 and 4.41. (Round off to one decimal place.)",
    "options": [
      "2.1",
      "3.6",
      "4.7",
      "1.9"
    ],
    "correct": 3,
    "answer": "1.9",
    "solution": "Mean proportional = √(0.81 × 4.41) = 0.9 × 2.1 = 1.89\n≈ 1.9",
    "exam": "CGL - 1 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 638,
    "question": "If (x + y) : (x - y) = 7 : 3, find (x³ + y³) : (x³ − y³).",
    "options": [
      "133:117",
      "117:133",
      "125:8",
      "117:125"
    ],
    "correct": 0,
    "answer": "133:117",
    "solution": "Take x + y = 7, x − y = 3, so x = 5, y = 2\nx³ + y³ = 125 + 8 = 133\nx³ − y³ = 125 − 8 = 117\nRatio = 133 : 117",
    "exam": "CGL - 20 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 639,
    "question": "A bike travels 22.5 km using 2.5 liters of fuel. How many kilometers does it travel per liter?",
    "options": [
      "8.5 km",
      "9.0 km",
      "9.5 km",
      "10.0 km"
    ],
    "correct": 1,
    "answer": "9.0 km",
    "solution": "Mileage = 22.5 ÷ 2.5 = 9 km per litre.",
    "exam": "CGL - 20 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 640,
    "question": "A basket contains apples and oranges in the ratio 5:3. After removing 10 apples and adding 14 oranges, the new ratio becomes 1:1. How many fruits were there originally?",
    "options": [
      "80",
      "112",
      "104",
      "96"
    ],
    "correct": 3,
    "answer": "96",
    "solution": "Let apples = 5k and oranges = 3k.\n5k − 10 = 3k + 14, so k = 12.\nOriginal total = 8k = 96.",
    "exam": "CGL - 20 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 641,
    "question": "A village has males and females in a ratio of 4:3. After a few years, the male population increases by 15%, and the female population by 20%. What is the new ratio?",
    "options": [
      "23:18",
      "22:17",
      "24:19",
      "21:16"
    ],
    "correct": 0,
    "answer": "23:18",
    "solution": "New males = 4 × 1.15 = 4.6\nNew females = 3 × 1.2 = 3.6\nRatio = 4.6 : 3.6 = 23 : 18",
    "exam": "CGL - 21 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 642,
    "question": "Three friends share a winning prize in the ratio 3:5:7. If the total prize is Rs. 15000, how much more does the person with the highest share get than the lowest?",
    "options": [
      "Rs. 3000",
      "Rs. 5000",
      "Rs. 4500",
      "Rs. 4000"
    ],
    "correct": 3,
    "answer": "Rs. 4000",
    "solution": "One part = 15000 ÷ (3 + 5 + 7) = 1000\nDifference = (7 − 3) × 1000 = Rs. 4000",
    "exam": "CGL - 21 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 643,
    "question": "A machine can fill 150 juice boxes in 5 minutes. How many juice boxes can it fill in 12 minutes?",
    "options": [
      "300 juice boxes",
      "480 juice boxes",
      "400 juice boxes",
      "360 juice boxes"
    ],
    "correct": 3,
    "answer": "360 juice boxes",
    "solution": "Rate = 150 ÷ 5 = 30 boxes per minute\nIn 12 minutes = 30 × 12 = 360 boxes",
    "exam": "CGL - 21 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 644,
    "question": "Three numbers are such that the second is 120% of the first, and the third is 75% of the second. What is the ratio of the first to the third?",
    "options": [
      "10:9",
      "9:10",
      "4:3",
      "5:6"
    ],
    "correct": 0,
    "answer": "10:9",
    "solution": "First = 100, second = 120\nThird = 75% of 120 = 90\nFirst : third = 100 : 90 = 10 : 9",
    "exam": "CGL - 21 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 645,
    "question": "The height of a tree varies as the square root of its age. When the age of the tree is 324 years, its height is 19 feet. What will be the height of the tree (in feet) at the age of 81 years?",
    "options": [
      "9.01",
      "8.39",
      "9.5",
      "9.14"
    ],
    "correct": 2,
    "answer": "9.5",
    "solution": "h = k√age; 19 = k × 18.\nAt 81 years: h = k × 9 = 19/2 = 9.5 feet.",
    "exam": "CGL - 22 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 646,
    "question": "When x is added to each of 13, 19, 16 and 23, then the numbers so obtained, in this order, are in proportion. Then, if 5x : y :: y : (8x − 4), and y > 0, what is the value of y?",
    "options": [
      "42",
      "37",
      "41",
      "30"
    ],
    "correct": 3,
    "answer": "30",
    "solution": "(13 + x)(23 + x) = (19 + x)(16 + x) gives 299 + 36x = 304 + 35x, so x = 5.\n5x = 25 and 8x − 4 = 36.\ny² = 25 × 36 = 900, so y = 30.",
    "exam": "CGL - 22 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 647,
    "question": "The variable x is inversely proportional to the square of y. If x = 45 when y = 3, find the value of x when y = 9.",
    "options": [
      "10",
      "12",
      "6",
      "5"
    ],
    "correct": 3,
    "answer": "5",
    "solution": "x × y² is constant: 45 × 9 = 405.\nWhen y = 9: x = 405 ÷ 81 = 5.",
    "exam": "CGL - 22 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 648,
    "question": "A prize fund is divided among P, Q and R directly in proportion to the squares of their scores and inversely in proportion to their ages. Their scores are in the ratio 2 : 3 : 4 and their ages in the ratio 3 : 4 : 5. If R receives ₹33,600 more than P, how much does Q receive?",
    "options": [
      "₹38,400",
      "₹39,600",
      "₹40,000",
      "₹40,500"
    ],
    "correct": 3,
    "answer": "₹40,500",
    "solution": "Shares ∝ 4/3 : 9/4 : 16/5 = 80 : 135 : 192 (× 60)\nR − P = 112 units = 33600, so 1 unit = 300\nQ = 135 × 300 = ₹40,500",
    "exam": "CGL - 22 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 649,
    "question": "If x : y : z = 3 : 5 : 7 and x + y + z = 75, find the value of y.",
    "options": [
      "35",
      "20",
      "40",
      "25"
    ],
    "correct": 3,
    "answer": "25",
    "solution": "Total parts = 15, so 1 part = 75 ÷ 15 = 5.\ny = 5 × 5 = 25",
    "exam": "CGL - 22 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 650,
    "question": "Basket A contains chits of four different colours - pink, violet, green and blue in the ratio 2 : 3 : 7 : 9, respectively, while basket B contains chits in the ratio 5 : 6 : 3 : 10 (colours being in the same mentioned order), respectively. All the chits in these two baskets are mixed and kept in a third basket C. If there are 54 green chits and 42 violet chits in C, find the number of pink chits in basket A and the number of blue chits in basket B before the transfer, respectively.",
    "options": [
      "20, 54",
      "20, 40",
      "12, 54",
      "12, 40"
    ],
    "correct": 3,
    "answer": "12, 40",
    "solution": "Let A = 2a, 3a, 7a, 9a and B = 5b, 6b, 3b, 10b.\nGreen: 7a + 3b = 54; violet: 3a + 6b = 42, so a + 2b = 14.\nSolving: b = 4, a = 6\nPink in A = 12, blue in B = 40",
    "exam": "CGL - 22 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 651,
    "question": "Two numbers are in the ratio 7:4. If the difference between them is 24, find the numbers.",
    "options": [
      "63 and 39",
      "70 and 46",
      "56 and 32",
      "84 and 60"
    ],
    "correct": 2,
    "answer": "56 and 32",
    "solution": "Let the numbers be 7k and 4k; difference 3k = 24, so k = 8.\nNumbers = 56 and 32.",
    "exam": "CGL - 22 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 652,
    "question": "The incomes of three people are in the ratio 3:4:5. If each income increases by Rs. 2000, the new ratio becomes 5:6:7. What was the original income of the lowest earner?",
    "options": [
      "Rs. 2000",
      "Rs. 3000",
      "Rs. 4000",
      "Rs. 5000"
    ],
    "correct": 1,
    "answer": "Rs. 3000",
    "solution": "Let incomes be 3k, 4k, 5k.\n(3k + 2000)/(4k + 2000) = 5/6 → 18k + 12000 = 20k + 10000 → k = 1000.\nCheck: 5000 : 6000 : 7000 = 5:6:7.\nLowest income = 3k = Rs. 3000.",
    "exam": "CGL - 22 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 653,
    "question": "A recipe requires 0.75 liters of water for 6 servings. How many servings can be made with 4.5 liters of water?",
    "options": [
      "32",
      "40",
      "42",
      "36"
    ],
    "correct": 3,
    "answer": "36",
    "solution": "4.5 ÷ 0.75 = 6 times the water.\nServings = 6 × 6 = 36.",
    "exam": "CGL - 22 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 654,
    "question": "If a : b = 3 : 4, then what is (3a + 2b) : (2a + b)?",
    "options": [
      "10:17",
      "19:12",
      "17:10",
      "15:8"
    ],
    "correct": 2,
    "answer": "17:10",
    "solution": "Take a = 3, b = 4.\n3a + 2b = 9 + 8 = 17; 2a + b = 6 + 4 = 10.\nRatio = 17 : 10.",
    "exam": "CGL - 22 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 655,
    "question": "If A : B = 3 : 5 and A : C = 6 : 7, then B : C is:",
    "options": [
      "7:10",
      "5:7",
      "10:7",
      "7:5"
    ],
    "correct": 2,
    "answer": "10:7",
    "solution": "Make A the same: A : B = 6 : 10 and A : C = 6 : 7.\nSo B : C = 10 : 7.",
    "exam": "CGL - 23 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 656,
    "question": "Three friends had dinner at a restaurant. When the bill was received, Amita paid 2/3 as much as Veena paid and Veena paid 1/2 as much as Tanya paid. What fraction of the bill did Veena pay?",
    "options": [
      "1/3",
      "12/31",
      "3/11",
      "5/8"
    ],
    "correct": 2,
    "answer": "3/11",
    "solution": "Let Veena = 3, then Amita = 2 and Tanya = 6\nTotal = 11\nVeena's share = 3/11",
    "exam": "CGL - 24 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 657,
    "question": "What must be added to each term of the ratio 5 : 9 to make it equal to 2 : 3?",
    "options": [
      "6",
      "8",
      "3",
      "5"
    ],
    "correct": 2,
    "answer": "3",
    "solution": "(5 + x)/(9 + x) = 2/3\n15 + 3x = 18 + 2x\nx = 3",
    "exam": "CGL - 24 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 658,
    "question": "Raunaq makes beautiful earthen vases and sells them. The price of each of these vases varies directly as the height, if they are of the same (material) thickness, and the price also varies directly as the square of the thickness if their heights are the same. A customer wants to buy two vases from Raunaq whose prices are in the ratio 28:81. If the ratio of the heights of these two vases is 16:7, respectively, find the ratio of their thicknesses.",
    "options": [
      "4:7",
      "4:9",
      "7:9",
      "7:18"
    ],
    "correct": 3,
    "answer": "7:18",
    "solution": "Price ∝ height × thickness²\n28/81 = (16/7) × (t₁/t₂)²\n(t₁/t₂)² = 196/1296\nt₁ : t₂ = 14 : 36 = 7 : 18",
    "exam": "CGL - 24 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 659,
    "question": "If a : b = 2 : 3 and b : c = 4 : 5, find a² : b² : bc.",
    "options": [
      "16:36:40",
      "16:36:45",
      "15:36:45",
      "16:30:45"
    ],
    "correct": 1,
    "answer": "16:36:45",
    "solution": "a : b : c = 8 : 12 : 15\na² : b² : bc = 64 : 144 : 180\nDivide by 4: 16 : 36 : 45",
    "exam": "CGL - 24 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 660,
    "question": "Three competing startups - A, B and C - generate annual revenues in the ratio of 7:9:12. Their annual operating expenditures are in the ratio 8:9:15, respectively. If A saves 1/4th of its annual revenue as profit, what is the ratio of the annual profits of A, B and C, respectively?",
    "options": [
      "65:99:70",
      "56:90:67",
      "60:68:65",
      "56:99:69"
    ],
    "correct": 3,
    "answer": "56:99:69",
    "solution": "Take revenues 224, 288, 384 (7:9:12 × 32).\nA's profit = 224/4 = 56, so A's expenditure = 168 = 8 × 21\nExpenditures: 168, 189, 315\nProfits: 56, 99, 69, so 56:99:69",
    "exam": "CGL - 24 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 661,
    "question": "Two numbers are in the ratio 5:7. If 9 is added to each, the new ratio becomes 8:11. What are the original numbers?",
    "options": [
      "135 and 189",
      "150 and 210",
      "120 and 168",
      "180 and 252"
    ],
    "correct": 0,
    "answer": "135 and 189",
    "solution": "Let numbers be 5x and 7x\n(5x + 9)/(7x + 9) = 8/11\n55x + 99 = 56x + 72 ⇒ x = 27\nNumbers = 135 and 189",
    "exam": "CGL - 24 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 662,
    "question": "A:B = 3:4, B:C = 6:7, C:D = 14:15. What is the ratio A:D?",
    "options": [
      "3:5",
      "9:16",
      "7:20",
      "9:25"
    ],
    "correct": 0,
    "answer": "3:5",
    "solution": "A/D = (A/B) × (B/C) × (C/D)\n= (3/4) × (6/7) × (14/15)\n= 252/420 = 3/5\nA:D = 3:5",
    "exam": "CGL - 24 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 663,
    "question": "A box has 120 pencils in red, blue, and black in the ratio 2:3:5. If 10 red and 20 black pencils are removed, what is the new ratio of red to black pencils?",
    "options": [
      "1:2",
      "3:5",
      "13:15",
      "7:20"
    ],
    "correct": 3,
    "answer": "7:20",
    "solution": "Red = 24, blue = 36, black = 60\nAfter removal: red = 14, black = 40\nRatio = 14:40 = 7:20",
    "exam": "CGL - 24 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 664,
    "question": "The monthly incomes of A, B and C are in the ratio 4 : 9 : 11, while their expenditures are in the ratio 5 : 7 : 8. A earns ₹32,000 and saves ₹12,000. What is the combined monthly saving of B and C?",
    "options": [
      "₹1,00,000",
      "₹96,000",
      "₹98,000",
      "₹1,02,000"
    ],
    "correct": 0,
    "answer": "₹1,00,000",
    "solution": "Income unit = 8000 → B = 72000, C = 88000\nA's expenditure = 20000 → unit 4000 → B = 28000, C = 32000\nSavings: B = 44000, C = 56000\nTotal = ₹1,00,000",
    "exam": "CGL - 27 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 665,
    "question": "The total wages paid to all technicians and all assistants are in the ratio 7 : 9, while the wage per technician and per assistant is in the ratio 5 : 6. If there are 203 employees altogether, how many are technicians?",
    "options": [
      "98",
      "91",
      "105",
      "112"
    ],
    "correct": 0,
    "answer": "98",
    "solution": "Number = total wage ÷ wage per head\nTechnicians : assistants = 7/5 : 9/6 = 42 : 45 = 14 : 15\nTechnicians = 203 × 14/29 = 98",
    "exam": "CGL - 28 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 666,
    "question": "Warehouses A and B initially contain items in the ratio 5 : 7, with defect rates of 4% and 10%, respectively. One-fifth of B's entire stock is transferred to A and the transferred stock retains B's defect composition. What is the ratio of non-defective items in A to those remaining in B?",
    "options": [
      "84 : 101",
      "101 : 86",
      "202 : 169",
      "101 : 84"
    ],
    "correct": 3,
    "answer": "101 : 84",
    "solution": "Take A = 500, B = 700\nNon-defective: A = 480, B = 630\nTransfer 140 from B, of which 126 are non-defective\nA = 480 + 126 = 606, B = 630 − 126 = 504\n606 : 504 = 101 : 84",
    "exam": "CGL - 28 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 667,
    "question": "An amount of ₹33,630 is distributed among A, B and C. The ratio of A's share to B's share is 3 : 7, and the ratio of B's share to C's share is 6 : 5. Find the amount of money received by B.",
    "options": [
      "₹13,290",
      "₹14,868",
      "₹15,327",
      "₹16,409"
    ],
    "correct": 1,
    "answer": "₹14,868",
    "solution": "A : B = 18 : 42, B : C = 42 : 35\nA : B : C = 18 : 42 : 35, total 95 parts\n1 part = 33630/95 = 354\nB = 42 × 354 = ₹14,868",
    "exam": "CGL - 30 Sep 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 668,
    "question": "When x is subtracted from each of 20, 28, 25, and 35, the numbers so obtained are in proportion. Find the mean proportional between (x + 2) and (3x + 1).",
    "options": [
      "√3",
      "3√2",
      "2√3",
      "√2"
    ],
    "correct": 3,
    "answer": "√2",
    "solution": "(20 − x)(35 − x) = (28 − x)(25 − x)\n700 − 55x = 700 − 53x → x = 0\nMean proportional of 2 and 1 = √(2 × 1) = √2",
    "exam": "CGL - 30 Sep 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 669,
    "question": "40% of Asha's income is equal to 50% of Neha's income. If Asha's income is reduced by ₹200, while Neha's income remains unchanged, the ratio of their new incomes becomes 3 : 4. Find Neha's income.",
    "options": [
      "₹350",
      "₹700",
      "₹630",
      "₹400"
    ],
    "correct": 3,
    "answer": "₹400",
    "solution": "0.4A = 0.5N → A = 1.25N\n(1.25N − 200)/N = 3/4\n0.5N = 200 → N = ₹400",
    "exam": "CGL - 5 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 670,
    "question": "If A : B = 5 : 6 and B : C = 10 : 9, find A : B : C.",
    "options": [
      "25:30:27",
      "15:20:9",
      "10:15:17",
      "25:40:19"
    ],
    "correct": 0,
    "answer": "25:30:27",
    "solution": "Make B equal: A : B = 50 : 60 and B : C = 60 : 54\nA : B : C = 50 : 60 : 54 = 25 : 30 : 27",
    "exam": "CGL - 6 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 671,
    "question": "Find the mean proportional between 0.64 and 2.56. (Round your answer to one decimal place.)",
    "options": [
      "2.5",
      "1.3",
      "4.4",
      "3.2"
    ],
    "correct": 1,
    "answer": "1.3",
    "solution": "Mean proportional = √(0.64 × 2.56)\n= 0.8 × 1.6 = 1.28 ≈ 1.3",
    "exam": "CGL - 7 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 672,
    "question": "The ratio of men to women in a hall is 5 : 3. If 24 more women join and 12 men leave, the ratio becomes 3 : 2. Find the number of men originally present.",
    "options": [
      "440",
      "360",
      "520",
      "480"
    ],
    "correct": 3,
    "answer": "480",
    "solution": "Men = 5k, women = 3k\n(5k − 12)/(3k + 24) = 3/2, so 10k − 24 = 9k + 72\nk = 96, men = 480",
    "exam": "CGL - 8 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 673,
    "question": "Aman and Rohit have two glasses of equal capacity. Both glasses contain some milk. Aman says to Rohit, \"Give me one-third of the milk in your glass so that my glass becomes full.\" Rohit says to Aman, \"Instead, you give me one-fifth of the milk in your glass so that my glass becomes full.\" Find the ratio of the quantities of milk in their glasses.",
    "options": [
      "2:3",
      "5:6",
      "4:7",
      "7:5"
    ],
    "correct": 1,
    "answer": "5:6",
    "solution": "Let Aman have a, Rohit b, capacity C\na + b/3 = C and b + a/5 = C\nSo a − a/5 = b − b/3, i.e. 4a/5 = 2b/3\na : b = 10 : 12 = 5 : 6",
    "exam": "CGL - 8 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 674,
    "question": "Four distinct raw materials A, B, C and D are mixed for a construction project in the exact ratio √7 : √5 : √3 : √2. To determine the tensile strength index, the site engineer evaluates the formula (A² + B² − C² − D²)/(A² − B² + C² + D²). What is the final calculated index?",
    "options": [
      "1",
      "7/5",
      "3/2",
      "2"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "Take A² = 7k, B² = 5k, C² = 3k, D² = 2k\nNumerator = 7 + 5 − 3 − 2 = 7\nDenominator = 7 − 5 + 3 + 2 = 7\nIndex = 7/7 = 1",
    "exam": "CGL - 9 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 675,
    "question": "₹6,060 is divided among A, B and C in such a way that if ₹15 is subtracted from A's share, ₹20 from B's share and ₹25 from C's share, their shares become in the ratio 5 : 7 : 8. What was C's original share?",
    "options": [
      "₹2,120",
      "₹1,525",
      "₹2,425",
      "₹1,515"
    ],
    "correct": 2,
    "answer": "₹2,425",
    "solution": "Total after subtraction = 6060 − 60 = 6000\nC's reduced share = 8/20 × 6000 = 2400\nC's original share = 2400 + 25 = ₹2,425",
    "exam": "CGL - 9 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 676,
    "question": "A company retains 60 percent of its total profit and divides the rest of the profit among its 20 employees. The ratio of the number of senior employees to the number of junior employees is 2 : 3. The profit shares of each senior employee and each junior employee are in the ratio 5 : 2. If each junior employee gets Rs. 2600 as his share, what is the total profit of the company?",
    "options": [
      "Rs. 208000",
      "Rs. 218000",
      "Rs. 188000",
      "Rs. 280000"
    ],
    "correct": 0,
    "answer": "Rs. 208000",
    "solution": "Seniors = 8, juniors = 12\nSenior share = 2600 × 5/2 = 6500\nDistributed = 8 × 6500 + 12 × 2600 = 83200\nThis is 40% of profit, so total = 83200 ÷ 0.4 = Rs. 208000",
    "exam": "CGL - 9 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 677,
    "question": "An e-commerce warehouse has three models of automated sorting robots: Alpha, Beta and Gamma. The ratio of the number of Alpha robots to Beta robots is 3:4, and the ratio of Beta robots to Gamma robots is 2:3. The individual sorting speeds (parcels sorted per hour by a single robot) of one Alpha, one Beta and one Gamma robot are in the ratio 5:3:2. During a scheduled maintenance hour, half the Alpha robots and one-third of the Gamma robots are sent for servicing, while all Beta robots remain fully operational. Assuming all active robots work at their exact set speed during this hour, the total parcels sorted by all active Beta robots is 180 more than the total sorted by all active Alpha robots. During a standard operating hour (when all robots of all three types are active), what is the total number of parcels sorted by all the robots in the warehouse together?",
    "options": [
      "1500",
      "1560",
      "1600",
      "1650"
    ],
    "correct": 1,
    "answer": "1560",
    "solution": "Alpha : Beta : Gamma = 3 : 4 : 6 (counts 3k, 4k, 6k); speeds 5s, 3s, 2s\nMaintenance hour: Beta = 4k × 3s = 12ks; active Alpha = 1.5k × 5s = 7.5ks\n12ks − 7.5ks = 4.5ks = 180, so ks = 40\nStandard hour = 15ks + 12ks + 12ks = 39ks = 1560",
    "exam": "CGL - 9 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 678,
    "question": "In an examination, the ratio of the number of students who passed to the number who failed is 25:4. If 5 more students had appeared and the number of failed students had been 2 less than the original, the ratio of passed to failed students would have become 22:3. Find the total number of students who originally appeared.",
    "options": [
      "87",
      "116",
      "145",
      "174"
    ],
    "correct": 2,
    "answer": "145",
    "solution": "Passed = 25k, failed = 4k\nNew failed = 4k − 2, new passed = 25k + 5 + 2 = 25k + 7\n(25k + 7)/(4k − 2) = 22/3 → 75k + 21 = 88k − 44\nk = 5, total = 29 × 5 = 145",
    "exam": "CGL - 9 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 679,
    "question": "Find the third proportional to (√2 + √3) and 4√6.",
    "options": [
      "14(√3 − √2)",
      "42(√3 + √2)",
      "96(√3 − √2)",
      "28(√3 + √2)"
    ],
    "correct": 2,
    "answer": "96(√3 − √2)",
    "solution": "Third proportional = b²/a\n= (4√6)²/(√2 + √3) = 96/(√3 + √2)\n= 96(√3 − √2)/(3 − 2) = 96(√3 − √2)",
    "exam": "CGL - 9 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 680,
    "question": "A sum of Rs. 4800 is divided among A, B, and C in the ratio 3 : 4 : 5. The share of B is how much more than that of A?",
    "options": [
      "Rs. 300",
      "Rs. 400",
      "Rs. 500",
      "Rs. 200"
    ],
    "correct": 1,
    "answer": "Rs. 400",
    "solution": "One part = 4800/12 = 400.\nB − A = (4 − 3) parts = Rs. 400",
    "exam": "CGL Tier II - 19 Jan 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 681,
    "question": "The expenditure of a company on five heads A, B, C, D and E is in proportion to 3:5:7:11:? respectively. The expenditure on E is equal to the arithmetic mean of the expenditures on A and D. If the expenditure on C exceeds that on B by ₹18,000, find the total expenditure (₹) of the company.",
    "options": [
      "₹1,80,000",
      "₹2,97,000",
      "₹2,40,000",
      "₹2,52,000"
    ],
    "correct": 1,
    "answer": "₹2,97,000",
    "solution": "E = (3 + 11)/2 = 7 parts.\nTotal = 3 + 5 + 7 + 11 + 7 = 33 parts.\nC − B = 2 parts = 18000 → 1 part = 9000.\nTotal = 33 × 9000 = ₹2,97,000",
    "exam": "CGL Tier II - 19 Jan 2026 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 682,
    "question": "One number is 25% less than a certain number, while another number is 40% more than the same number. What is the ratio of the two numbers?",
    "options": [
      "3 : 7",
      "15 : 28",
      "5 : 8",
      "7 : 15"
    ],
    "correct": 1,
    "answer": "15 : 28",
    "solution": "Let the number be 100\nFirst = 75, second = 140\nRatio = 75 : 140 = 15 : 28",
    "exam": "CHSL - 13 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 683,
    "question": "The sum of three numbers is 776. The ratio of the first to the second is 4 : 7, and the ratio of the second to the third is 5 : 6. Find the value of the second number.",
    "options": [
      "160",
      "280",
      "336",
      "298"
    ],
    "correct": 1,
    "answer": "280",
    "solution": "First : second : third = 20 : 35 : 42\nSum of parts = 97; one part = 776/97 = 8\nSecond = 35 × 8 = 280",
    "exam": "CHSL - 14 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 684,
    "question": "If a : b = 3 : 4 and b : c = 5 : 6, then find a : b : c.",
    "options": [
      "3 : 4 : 6",
      "15 : 20 : 24",
      "15 : 4 : 6",
      "3 : 20 : 6"
    ],
    "correct": 1,
    "answer": "15 : 20 : 24",
    "solution": "Make b equal: a : b = 15 : 20, b : c = 20 : 24\na : b : c = 15 : 20 : 24",
    "exam": "CHSL - 14 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 685,
    "question": "A building and its model are similar in shape. The ratio of their corresponding dimensions is 1 : 500. If the height of the building is 75 m, what is the height of the model?",
    "options": [
      "12 cm",
      "15 cm",
      "18 cm",
      "20 cm"
    ],
    "correct": 1,
    "answer": "15 cm",
    "solution": "Model height = 75/500 m = 0.15 m\n= 15 cm",
    "exam": "CHSL - 14 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 686,
    "question": "A box contains Rs. 10, Rs. 5 and Rs. 2 coins in the ratio 4 : 3 : 2. The total amount in the box is Rs. 1,180. Find the number of Rs. 5 coins.",
    "options": [
      "48",
      "52",
      "56",
      "60"
    ],
    "correct": 3,
    "answer": "60",
    "solution": "Let the coins be 4x, 3x, 2x.\n40x + 15x + 4x = 59x = 1180 → x = 20.\nRs. 5 coins = 3x = 60.",
    "exam": "CHSL - 17 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 687,
    "question": "Two students' marks are 70% and 85% of an exam's total marks. What is the ratio of the first student's marks to the second student's marks?",
    "options": [
      "7:8",
      "8:7",
      "14:17",
      "17:14"
    ],
    "correct": 2,
    "answer": "14:17",
    "solution": "Ratio = 70 : 85 = 14 : 17.",
    "exam": "CHSL - 18 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 688,
    "question": "The profits of three partners are in the ratio 3 : 4 : 5. If their profits increase by 20%, 25%, and 30%, what is the new ratio of profits?",
    "options": [
      "3 : 4 : 5",
      "3.6 : 5 : 6.5",
      "4 : 5 : 6.5",
      "6 : 8 : 10"
    ],
    "correct": 1,
    "answer": "3.6 : 5 : 6.5",
    "solution": "3 × 1.2 = 3.6\n4 × 1.25 = 5\n5 × 1.3 = 6.5\nNew ratio = 3.6 : 5 : 6.5",
    "exam": "CHSL - 19 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 689,
    "question": "The sum of three numbers P, Q, and R is 4130. If the ratio of P to Q is 3:4 and the ratio of Q to R is 5:6, find the value of Q.",
    "options": [
      "1200",
      "1400",
      "1600",
      "1500"
    ],
    "correct": 1,
    "answer": "1400",
    "solution": "P : Q = 15 : 20, Q : R = 20 : 24\nP : Q : R = 15 : 20 : 24, total 59 parts\nQ = 4130 × 20/59 = 1400",
    "exam": "CHSL - 20 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 690,
    "question": "In a school, ratio of the boys to the girls is 7:4. If 15% of the boys and 30% of the girls fail an exam, what is the ratio of the number of boys who passed to the number of girls who passed?",
    "options": [
      "17:14",
      "18:13",
      "17:8",
      "20:13"
    ],
    "correct": 2,
    "answer": "17:8",
    "solution": "Boys passed = 7 × 0.85 = 5.95\nGirls passed = 4 × 0.70 = 2.8\n5.95 : 2.8 = 595 : 280 = 17 : 8",
    "exam": "CHSL - 21 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 691,
    "question": "In a bag, red, blue, and green balls are in the ratio 3 : 4 : 5. If there are 48 balls in total, how many are green?",
    "options": [
      "15",
      "20",
      "25",
      "18"
    ],
    "correct": 1,
    "answer": "20",
    "solution": "Total parts = 3 + 4 + 5 = 12\nGreen = 5/12 × 48 = 20",
    "exam": "CPO - 10 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 692,
    "question": "A recipe needs ingredients A, B, and C in the ratio 5 : 3 : 2. If the chef only has 400 grams of ingredient A, what is the total amount of the mixture he can make, maintaining the ratio?",
    "options": [
      "600 g",
      "800 g",
      "1000 g",
      "1200 g"
    ],
    "correct": 1,
    "answer": "800 g",
    "solution": "5 parts = 400 g, so 1 part = 80 g\nTotal = 10 parts = 800 g",
    "exam": "CPO - 10 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 693,
    "question": "A box contains red and black marbles in the ratio 3 : 5. If there are 40 more black marbles than red, how many marbles are there in total?",
    "options": [
      "120",
      "160",
      "200",
      "240"
    ],
    "correct": 1,
    "answer": "160",
    "solution": "Difference = 5k − 3k = 2k = 40 → k = 20\nTotal = 8k = 160",
    "exam": "CPO - 9 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 694,
    "question": "The fourth proportional to 5, 35 and x is 84, find the value of x.",
    "options": [
      "294",
      "12",
      "588",
      "14"
    ],
    "correct": 1,
    "answer": "12",
    "solution": "5 : 35 = x : 84\nx = 5 × 84 ÷ 35 = 12",
    "exam": "GD Con - 10 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 695,
    "question": "The marks in Mathematics and English of S are in proportion. Last year when he got 60 marks in Mathematics, he secured 75 marks in English. If his marks in English this year are 60, then his Mathematics marks are _____.",
    "options": [
      "48",
      "40",
      "60",
      "75"
    ],
    "correct": 0,
    "answer": "48",
    "solution": "Maths : English = 60 : 75 = 4 : 5\nMaths = 60 × 4/5 = 48",
    "exam": "GD Con - 10 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 696,
    "question": "Compare the ratios 2 : 3, 5 : 7, 3 : 4, 5 : 9. Which one is the smallest?",
    "options": [
      "5 : 9",
      "3 : 4",
      "2 : 3",
      "5 : 7"
    ],
    "correct": 0,
    "answer": "5 : 9",
    "solution": "As decimals: 0.667, 0.714, 0.75, 0.556\nSmallest is 5 : 9",
    "exam": "GD Con - 10 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 697,
    "question": "If 3, 6, 12 and b are in continued proportion, then what is the value of b?",
    "options": [
      "b = 2",
      "b = 24",
      "b = 4",
      "b = 12"
    ],
    "correct": 1,
    "answer": "b = 24",
    "solution": "Continued proportion: 3 : 6 = 6 : 12 = 12 : b\nEach term doubles, so b = 24",
    "exam": "GD Con - 10 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 698,
    "question": "The power consumption of an electrical device varies directly with the square of the voltage applied. If a device consumes 150 watts when the voltage is 120 volts, how much power (in watts) will it consume at 240 volts?",
    "options": [
      "550",
      "650",
      "500",
      "600"
    ],
    "correct": 3,
    "answer": "600",
    "solution": "Voltage doubles, so power becomes 2² = 4 times\nPower = 150 × 4 = 600 W",
    "exam": "GD Con - 10 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 699,
    "question": "Determine the number that must be subtracted from both terms of the ratio 43 : 91 to make the ratio 3 : 7.",
    "options": [
      "4",
      "6",
      "7",
      "5"
    ],
    "correct": 2,
    "answer": "7",
    "solution": "(43 − x) ÷ (91 − x) = 3/7.\n301 − 7x = 273 − 3x.\n4x = 28, so x = 7.",
    "exam": "GD Con - 11 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 700,
    "question": "Find the fourth proportional of 5√24, 3√10 and 3√15.",
    "options": [
      "4.5",
      "3",
      "3.5",
      "4"
    ],
    "correct": 0,
    "answer": "4.5",
    "solution": "Fourth proportional = (3√10 × 3√15) ÷ 5√24.\n= 9√150 ÷ 5√24 = (9/5) × √6.25.\n= (9/5) × 2.5 = 4.5.",
    "exam": "GD Con - 11 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 701,
    "question": "Rupali scored twice as many marks in maths as she did in science. Her total marks in maths, science and computer are 234. If the ratio of her marks in maths and computer is 4 : 3. Find Rupali's marks in maths.",
    "options": [
      "89",
      "104",
      "68",
      "98"
    ],
    "correct": 1,
    "answer": "104",
    "solution": "Let maths = 4k; science = 2k; computer = 3k.\n4k + 2k + 3k = 9k = 234, so k = 26.\nMaths = 4 × 26 = 104.",
    "exam": "GD Con - 11 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 702,
    "question": "Find the mean proportional between 6 and 150.",
    "options": [
      "90",
      "45",
      "60",
      "30"
    ],
    "correct": 3,
    "answer": "30",
    "solution": "Mean proportional = √(6 × 150).\n= √900 = 30.",
    "exam": "GD Con - 11 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 703,
    "question": "Find the ratio between the third proportional of 12 and 42 with the third proportional of 16 and 56.",
    "options": [
      "3 : 4",
      "2 : 3",
      "5 : 6",
      "4 : 5"
    ],
    "correct": 0,
    "answer": "3 : 4",
    "solution": "Third proportional of a, b = b² ÷ a.\n42² ÷ 12 = 147; 56² ÷ 16 = 196.\n147 : 196 = 3 : 4.",
    "exam": "GD Con - 11 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 704,
    "question": "The third proportional of 20 and 25 is:",
    "options": [
      "31.75",
      "32.75",
      "31.25",
      "32.25"
    ],
    "correct": 2,
    "answer": "31.25",
    "solution": "Third proportional = b² ÷ a\n= 625 ÷ 20 = 31.25",
    "exam": "GD Con - 12 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 705,
    "question": "If p varies directly to q and p1 = 15, q1 = 630, and p2 = 6, then find the value of q2.",
    "options": [
      "7",
      "84",
      "42",
      "252"
    ],
    "correct": 3,
    "answer": "252",
    "solution": "q/p is constant: 630/15 = 42\nq2 = 42 × 6 = 252",
    "exam": "GD Con - 12 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 706,
    "question": "The third proportional of numbers a and b is ab. Which of the following statements is true?",
    "options": [
      "2a = b",
      "a = 2b",
      "a² = b",
      "a = b²"
    ],
    "correct": 2,
    "answer": "a² = b",
    "solution": "Third proportional of a and b = b²/a\nb²/a = ab → b² = a²b → b = a²",
    "exam": "GD Con - 13 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 707,
    "question": "The fourth proportional of a, c and bc is d. The fourth proportional of bc²/a, ad/c and c is _____.",
    "options": [
      "c",
      "a",
      "b",
      "d"
    ],
    "correct": 1,
    "answer": "a",
    "solution": "a : c = bc : d → d = bc²/a\nRequired x = (ad/c × c) ÷ (bc²/a) = a²d/(bc²)\nPut d = bc²/a: x = a²(bc²/a)/(bc²) = a",
    "exam": "GD Con - 13 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 708,
    "question": "Find the fourth proportional of 4, 12, and 20.",
    "options": [
      "80",
      "60",
      "28",
      "30"
    ],
    "correct": 1,
    "answer": "60",
    "solution": "4 : 12 = 20 : x\nx = 12 × 20 ÷ 4 = 60",
    "exam": "GD Con - 13 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 709,
    "question": "Which of the following numbers must be added to each of the numbers 9, 16, 13 and 23 so that the resulting numbers are in proportion?",
    "options": [
      "2/5",
      "2/3",
      "1/3",
      "1/2"
    ],
    "correct": 2,
    "answer": "1/3",
    "solution": "(9 + x) : (16 + x) = (13 + x) : (23 + x)\n(9 + x)(23 + x) = (16 + x)(13 + x)\n207 + 32x = 208 + 29x → 3x = 1\nx = 1/3",
    "exam": "GD Con - 13 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 710,
    "question": "The third proportional to 0.13 and 0.52 is:",
    "options": [
      "1.45",
      "3.12",
      "2.65",
      "2.08"
    ],
    "correct": 3,
    "answer": "2.08",
    "solution": "Third proportional = b² ÷ a\n= 0.52² ÷ 0.13 = 0.2704 ÷ 0.13 = 2.08",
    "exam": "GD Con - 17 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 711,
    "question": "Which of the following numbers will come in the place of x in the given equation?\n0.3 : 4.8 :: 0.2 : x",
    "options": [
      "3.8",
      "2.1",
      "3.2",
      "4.2"
    ],
    "correct": 2,
    "answer": "3.2",
    "solution": "0.3 × x = 4.8 × 0.2 = 0.96\nx = 0.96 ÷ 0.3 = 3.2",
    "exam": "GD Con - 17 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 712,
    "question": "If x varies indirectly to y² and if x = 78, y = 11, then find the value of x when y = 2.2.",
    "options": [
      "1950",
      "1995",
      "1880",
      "1725"
    ],
    "correct": 0,
    "answer": "1950",
    "solution": "x × y² is constant\nx × 2.2² = 78 × 11²\nx = 78 × (11/2.2)² = 78 × 25 = 1950",
    "exam": "GD Con - 17 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 713,
    "question": "The ratio between the original price of a movie ticket and increased price of the movie ticket is 10 : 13. What is the increase in the revenue of the cinema hall, if the original price of the movie ticket was ₹250 and total 3600 tickets were sold as per the maximum capacity of the cinema hall that is 3600 persons?",
    "options": [
      "₹2,70,000",
      "₹1,28,000",
      "₹82,000",
      "₹1,98,000"
    ],
    "correct": 0,
    "answer": "₹2,70,000",
    "solution": "New price = 250 × 13/10 = ₹325, increase ₹75 per ticket\nIncrease in revenue = 75 × 3600 = ₹2,70,000",
    "exam": "GD Con - 17 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 714,
    "question": "The force acting on an object is directly proportional to its mass. If a force of 10 N is required to move an object of mass 2 kg, what force (in newtons) is needed to move an object of mass 5 kg?",
    "options": [
      "25",
      "30",
      "20",
      "15"
    ],
    "correct": 0,
    "answer": "25",
    "solution": "Force per kg = 10 ÷ 2 = 5 N\nForce for 5 kg = 5 × 5 = 25 N",
    "exam": "GD Con - 17 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 715,
    "question": "Two numbers, m and n, are such that the sum of 4% of m and 6% of n is equal to half of the sum of 7% of m and 14% of n. Determine the ratio of m : n.",
    "options": [
      "1 : 2",
      "2 : 3",
      "2 : 1",
      "3 : 2"
    ],
    "correct": 2,
    "answer": "2 : 1",
    "solution": "0.04m + 0.06n = ½(0.07m + 0.14n) = 0.035m + 0.07n\n0.005m = 0.01n\nm : n = 2 : 1",
    "exam": "GD Con - 18 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 716,
    "question": "Given that X is the third proportional of 20 and Y, if Y is the sum of the first three prime numbers, then the value of X is:",
    "options": [
      "6",
      "10",
      "5",
      "3"
    ],
    "correct": 2,
    "answer": "5",
    "solution": "Y = 2 + 3 + 5 = 10\nThird proportional X = Y² ÷ 20 = 100 ÷ 20 = 5",
    "exam": "GD Con - 18 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 717,
    "question": "The fourth proportional to 4, a and 16a is 81. Find the value of a².",
    "options": [
      "20.25",
      "16.5",
      "22.5",
      "24.75"
    ],
    "correct": 0,
    "answer": "20.25",
    "solution": "4 : a = 16a : 81\n4 × 81 = 16a²\na² = 324/16 = 20.25",
    "exam": "GD Con - 18 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 718,
    "question": "What will come in place of 'A' in the given equation?\nA/192 = 48/A",
    "options": [
      "86",
      "84",
      "74",
      "96"
    ],
    "correct": 3,
    "answer": "96",
    "solution": "A² = 192 × 48 = 9216\nA = 96",
    "exam": "GD Con - 18 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 719,
    "question": "Find the third proportional of 18 and 30.",
    "options": [
      "48",
      "53",
      "60",
      "50"
    ],
    "correct": 3,
    "answer": "50",
    "solution": "Third proportional = 30² ÷ 18 = 900 ÷ 18 = 50",
    "exam": "GD Con - 18 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 720,
    "question": "If x and y are inversely proportional, then which of the following is correct?",
    "options": [
      "x/y = k",
      "xy = y/x",
      "x/y = 1",
      "xy = k"
    ],
    "correct": 3,
    "answer": "xy = k",
    "solution": "Inverse proportion means the product stays constant\nxy = k",
    "exam": "GD Con - 19 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 721,
    "question": "The ratio of income and expenditure is 6 : 5. Income increases by 40% and expenditure decreases by 20%. If the initial expenditure is ₹4,50,000, find the final saving (in ₹).",
    "options": [
      "3,96,000",
      "3,84,000",
      "3,90,000",
      "3,69,000"
    ],
    "correct": 0,
    "answer": "3,96,000",
    "solution": "Initial income = 450000 × 6/5 = ₹5,40,000\nNew income = 540000 × 1.4 = ₹7,56,000\nNew expenditure = 450000 × 0.8 = ₹3,60,000\nFinal saving = ₹3,96,000",
    "exam": "GD Con - 19 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 722,
    "question": "The fourth proportional to 2.5, 9.6 and 75 is:",
    "options": [
      "212",
      "288",
      "198",
      "232"
    ],
    "correct": 1,
    "answer": "288",
    "solution": "Fourth proportional = b × c ÷ a\n= 9.6 × 75 ÷ 2.5 = 288",
    "exam": "GD Con - 19 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 723,
    "question": "The fourth proportional to 16, a and 9a is 324. What is the value of a?",
    "options": [
      "28",
      "20",
      "24",
      "32"
    ],
    "correct": 2,
    "answer": "24",
    "solution": "16 : a :: 9a : 324, so 16 × 324 = 9a²\na² = 576\na = 24",
    "exam": "GD Con - 19 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 724,
    "question": "The ratio of two numbers is 16 : 23. If the difference between the numbers is 224, what is the smaller number?",
    "options": [
      "425",
      "412",
      "325",
      "512"
    ],
    "correct": 3,
    "answer": "512",
    "solution": "23k − 16k = 7k = 224, so k = 32\nSmaller number = 16 × 32 = 512",
    "exam": "GD Con - 19 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 725,
    "question": "x varies inversely to the square of y. Given that y = 5 when x = 6, find the value of x when y = 4.",
    "options": [
      "9.175",
      "9.835",
      "9.375",
      "9.925"
    ],
    "correct": 2,
    "answer": "9.375",
    "solution": "xy² = constant = 6 × 25 = 150\nWhen y = 4: x = 150 ÷ 16 = 9.375",
    "exam": "GD Con - 19 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 726,
    "question": "The time taken to fill a spherical balloon with air is proportional to the cube of its radius. If it takes 5 minutes to fill a balloon of radius 10 cm, how much additional time will it take to fill a balloon of radius 20 cm?",
    "options": [
      "25 minutes",
      "30 minutes",
      "35 minutes",
      "40 minutes"
    ],
    "correct": 2,
    "answer": "35 minutes",
    "solution": "Radius doubles, so time becomes 2³ = 8 times.\nTime for 20 cm = 8 × 5 = 40 minutes\nAdditional time = 40 − 5 = 35 minutes",
    "exam": "GD Con - 19 May 2026 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 727,
    "question": "There are a total of 360 students in a school. The ratio of boys to girls is 3 : 5 respectively. 30 more boys take admission in the school. What is the total number of boys in the school now?",
    "options": [
      "160",
      "165",
      "170",
      "175"
    ],
    "correct": 1,
    "answer": "165",
    "solution": "Boys = 3/8 × 360 = 135\nNow = 135 + 30 = 165",
    "exam": "GD Con - 19 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 728,
    "question": "Find the mean proportion of 5.76 and 0.88. (rounded off to two decimal places)",
    "options": [
      "2.25",
      "2.85",
      "2.54",
      "2.34"
    ],
    "correct": 0,
    "answer": "2.25",
    "solution": "Mean proportion = √(5.76 × 0.88)\n= √5.0688 ≈ 2.25",
    "exam": "GD Con - 20 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 729,
    "question": "The rate of advertisement on a TV channel is directly proportional to the duration of the advertisement. If the rate of an advertisement of 20 seconds is ₹1,25,000, then the rate of an advertisement of 25 seconds will be ₹________.",
    "options": [
      "1,55,620",
      "1,65,250",
      "1,56,250",
      "1,62,550"
    ],
    "correct": 2,
    "answer": "1,56,250",
    "solution": "Rate ∝ duration\nRate = 125000 × 25/20 = ₹1,56,250",
    "exam": "GD Con - 20 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 730,
    "question": "The fourth proportional to 17, 87 and 119 is:",
    "options": [
      "354",
      "405",
      "525",
      "609"
    ],
    "correct": 3,
    "answer": "609",
    "solution": "17 : 87 = 119 : x\nx = 87 × 119 ÷ 17 = 87 × 7 = 609",
    "exam": "GD Con - 20 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 731,
    "question": "The mean proportional between 36 and a number N is three times the mean proportional between 8 and 32. The number N is:",
    "options": [
      "47",
      "58",
      "51",
      "64"
    ],
    "correct": 3,
    "answer": "64",
    "solution": "Mean proportional of 8 and 32 = √256 = 16\n√(36N) = 3 × 16 = 48\n36N = 2304, so N = 64",
    "exam": "GD Con - 20 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 732,
    "question": "The mean proportional of 0.5 and 72 is:",
    "options": [
      "√3",
      "√6",
      "√5",
      "6"
    ],
    "correct": 3,
    "answer": "6",
    "solution": "Mean proportional = √(0.5 × 72)\n= √36 = 6",
    "exam": "GD Con - 20 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 733,
    "question": "Find the ratio between the third proportional of 32 and 48 with the third proportional of 4 and 18.",
    "options": [
      "3 : 4",
      "4 : 7",
      "8 : 9",
      "7 : 8"
    ],
    "correct": 2,
    "answer": "8 : 9",
    "solution": "Third proportional of 32, 48 = 48² ÷ 32 = 72\nThird proportional of 4, 18 = 18² ÷ 4 = 81\nRatio = 72 : 81 = 8 : 9",
    "exam": "GD Con - 20 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 734,
    "question": "What is the smallest number that should be added to 40 so that the result is the third proportional to 16 and 28?",
    "options": [
      "8",
      "9",
      "10",
      "7"
    ],
    "correct": 1,
    "answer": "9",
    "solution": "Third proportional = 28² ÷ 16 = 784 ÷ 16 = 49\nNumber to add = 49 − 40 = 9",
    "exam": "GD Con - 21 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 735,
    "question": "T1 and T2 are the third proportional to 16, 36 and 24, 60, respectively. Find the ratio of T1 to T2.",
    "options": [
      "20 : 33",
      "32 : 41",
      "27 : 50",
      "14 : 19"
    ],
    "correct": 2,
    "answer": "27 : 50",
    "solution": "T1 = 36² ÷ 16 = 81\nT2 = 60² ÷ 24 = 150\nT1 : T2 = 81 : 150 = 27 : 50",
    "exam": "GD Con - 21 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 736,
    "question": "When x is subtracted from each of 55, 50, 23 and 22, the resulting numbers, in this order, are in proportion. What is the fourth proportion of 3, 7 and x?",
    "options": [
      "35",
      "32",
      "38",
      "36"
    ],
    "correct": 0,
    "answer": "35",
    "solution": "(55 − x)(22 − x) = (50 − x)(23 − x)\n1210 − 77x = 1150 − 73x, so x = 15\nFourth proportional = 7 × 15 ÷ 3 = 35",
    "exam": "GD Con - 21 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 737,
    "question": "Find the fourth proportional of 4, 6 and 5.",
    "options": [
      "9.5",
      "8",
      "7.5",
      "6"
    ],
    "correct": 2,
    "answer": "7.5",
    "solution": "4 : 6 = 5 : x\nx = 6 × 5 ÷ 4 = 7.5",
    "exam": "GD Con - 21 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 738,
    "question": "Find the fourth proportional to 20, 24 and 30.",
    "options": [
      "36",
      "16",
      "9",
      "25"
    ],
    "correct": 0,
    "answer": "36",
    "solution": "20 : 24 = 30 : x\nx = 24 × 30 ÷ 20 = 36",
    "exam": "GD Con - 21 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 739,
    "question": "The ratio of male and female employees in a multinational company is 4 : 3. If there are 460 male employees in the company, then find the number of female employees.",
    "options": [
      "540",
      "345",
      "690",
      "230"
    ],
    "correct": 1,
    "answer": "345",
    "solution": "Females = 460 × 3/4\n= 345",
    "exam": "GD Con - 21 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 740,
    "question": "A's and B's salaries are respectively 40% and 70% more than C's salary. What is the ratio of B's salary to A's salary?",
    "options": [
      "17 : 14",
      "18 : 13",
      "9 : 5",
      "23 : 20"
    ],
    "correct": 0,
    "answer": "17 : 14",
    "solution": "Let C = 100, then A = 140 and B = 170\nB : A = 170 : 140 = 17 : 14",
    "exam": "GD Con - 25 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 741,
    "question": "The students in the three sections A, B and C of Class X are in the ratio 5 : 4 : 7. If 15, 16 and 9 new students are admitted to sections A, B and C, respectively, the ratio changes to 10 : 9 : 11. What is the total number of students in Class X after the new admissions?",
    "options": [
      "210",
      "120",
      "150",
      "90"
    ],
    "correct": 1,
    "answer": "120",
    "solution": "Sections: 5k + 15, 4k + 16, 7k + 9\n(5k + 15)/10 = (4k + 16)/9 gives 45k + 135 = 40k + 160, so k = 5\nNew numbers: 40, 36, 44 (ratio 10 : 9 : 11)\nTotal = 120",
    "exam": "GD Con - 25 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 742,
    "question": "Compare the ratios 12 : 13, 7 : 8, 9 : 10, and 5 : 6. Which one is greater than 0.9 but smaller than 0.95?",
    "options": [
      "9 : 10",
      "7 : 8",
      "12 : 13",
      "5 : 6"
    ],
    "correct": 2,
    "answer": "12 : 13",
    "solution": "12/13 ≈ 0.923, 7/8 = 0.875, 9/10 = 0.9, 5/6 ≈ 0.833\nOnly 12/13 lies strictly between 0.9 and 0.95",
    "exam": "GD Con - 25 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 743,
    "question": "If x varies directly to y and if x = 3, y = 5, then find the value of y when x = 7.8.",
    "options": [
      "12",
      "13",
      "11",
      "14"
    ],
    "correct": 1,
    "answer": "13",
    "solution": "y/x is constant = 5/3\ny = 5/3 × 7.8 = 13",
    "exam": "GD Con - 25 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 744,
    "question": "The mean proportional between 25 and a number N is two times the mean proportional between 15 and 35. The number N is:",
    "options": [
      "84",
      "80",
      "72",
      "76"
    ],
    "correct": 0,
    "answer": "84",
    "solution": "Mean proportional of 15 and 35 = √525\n√(25N) = 2√525\n25N = 4 × 525 = 2100\nN = 84",
    "exam": "GD Con - 25 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 745,
    "question": "The first, second and fourth numbers in a proportion are 31, 12 and 156, respectively. The third number is:",
    "options": [
      "302",
      "403",
      "290",
      "387"
    ],
    "correct": 1,
    "answer": "403",
    "solution": "31 : 12 = x : 156\nx = 31 × 156 ÷ 12 = 31 × 13 = 403",
    "exam": "GD Con - 25 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 746,
    "question": "If (4x + 3y) : (4x − 3y) = 5 : 2, then what is the value of x : y?",
    "options": [
      "7 : 4",
      "3 : 4",
      "5 : 4",
      "4 : 7"
    ],
    "correct": 0,
    "answer": "7 : 4",
    "solution": "2(4x + 3y) = 5(4x − 3y)\n8x + 6y = 20x − 15y\n21y = 12x, so x : y = 21 : 12 = 7 : 4",
    "exam": "GD Con - 28 Apr 2026 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 747,
    "question": "Four numbers are in the ratio of 1 : 3 : 5 : 4. Sum of these numbers is 52. What is the difference between the largest and smallest number?",
    "options": [
      "18",
      "16",
      "20",
      "12"
    ],
    "correct": 1,
    "answer": "16",
    "solution": "Total parts = 1 + 3 + 5 + 4 = 13, so one part = 52 ÷ 13 = 4\nDifference = (5 − 1) × 4 = 16",
    "exam": "GD Con - 28 Apr 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 748,
    "question": "If (x + 3) : 40 :: 12 : 20, then what is the value of x?",
    "options": [
      "18",
      "21",
      "24",
      "27"
    ],
    "correct": 1,
    "answer": "21",
    "solution": "(x + 3) × 20 = 40 × 12\nx + 3 = 24\nx = 21",
    "exam": "GD Con - 28 Apr 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 749,
    "question": "Four numbers are in the ratio of 2 : 4 : 5 : 7. Sum of these numbers is 54. What is the difference between the largest and smallest number?",
    "options": [
      "15",
      "14",
      "10",
      "20"
    ],
    "correct": 0,
    "answer": "15",
    "solution": "18x = 54 → x = 3\nLargest − smallest = (7 − 2) × 3 = 15",
    "exam": "GD Con - 29 Apr 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 750,
    "question": "What is the fourth proportional of 8, 10 and 16?",
    "options": [
      "24",
      "20",
      "28",
      "30"
    ],
    "correct": 1,
    "answer": "20",
    "solution": "8 : 10 = 16 : x\nx = 10 × 16/8 = 20",
    "exam": "GD Con - 29 Apr 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 751,
    "question": "Two numbers are in the ratio of 4 : 9. If the mean proportional between them is 24, find the positive difference between the two numbers.",
    "options": [
      "30",
      "25",
      "15",
      "20"
    ],
    "correct": 3,
    "answer": "20",
    "solution": "Numbers 4x and 9x; mean proportional = √(36x²) = 6x = 24 → x = 4\nNumbers 16 and 36; difference = 20",
    "exam": "GD Con - 4 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 752,
    "question": "What is the third proportional to 16 and 48?",
    "options": [
      "144",
      "121",
      "169",
      "135"
    ],
    "correct": 0,
    "answer": "144",
    "solution": "Third proportional = 48²/16\n= 2304/16 = 144",
    "exam": "GD Con - 4 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 753,
    "question": "If 7A = 6B = 12C, what is A : B : C?",
    "options": [
      "7 : 12 : 14",
      "12 : 14 : 7",
      "12 : 7 : 14",
      "14 : 12 : 7"
    ],
    "correct": 1,
    "answer": "12 : 14 : 7",
    "solution": "Let 7A = 6B = 12C = 84\nA = 12, B = 14, C = 7\nA : B : C = 12 : 14 : 7",
    "exam": "GD Con - 4 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 754,
    "question": "The ratio between two numbers is 19 : 24. If each number is reduced by 36, the ratio becomes 3 : 4. Find the sum of the numbers.",
    "options": [
      "387",
      "305",
      "238",
      "295"
    ],
    "correct": 0,
    "answer": "387",
    "solution": "(19x − 36)/(24x − 36) = 3/4\n76x − 144 = 72x − 108 → x = 9\nSum = 43 × 9 = 387",
    "exam": "GD Con - 4 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 755,
    "question": "The amount of money earned on a job is directly proportional to the number of hours worked. If ₹324 is earned in 6 hours, then how much money (in ₹) will be earned in 29 hours of work?",
    "options": [
      "₹1,676",
      "₹1,566",
      "₹1,655",
      "₹1,585"
    ],
    "correct": 1,
    "answer": "₹1,566",
    "solution": "Per hour = 324/6 = 54\n29 hours = 54 × 29 = ₹1,566",
    "exam": "GD Con - 4 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 756,
    "question": "The ratio of two numbers A and B is 7 : 5. If both numbers are increased by 3, then the ratio of A and B becomes 4 : 3. What is the sum of initial values of A and B?",
    "options": [
      "28",
      "36",
      "24",
      "32"
    ],
    "correct": 1,
    "answer": "36",
    "solution": "(7x + 3)/(5x + 3) = 4/3\n21x + 9 = 20x + 12 → x = 3\nSum = 12x = 36",
    "exam": "GD Con - 4 May 2026 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 757,
    "question": "25, 5, 20 and X are in proportion. What is the value of X?",
    "options": [
      "4",
      "6",
      "8",
      "10"
    ],
    "correct": 0,
    "answer": "4",
    "solution": "25 : 5 = 20 : X\nX = 5 × 20/25 = 4",
    "exam": "GD Con - 4 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 758,
    "question": "Find the third proportional of (3 + √2) and 2√7.",
    "options": [
      "2(3 + √2)",
      "(12 − √8)",
      "4(3 − √2)",
      "(12 + √8)"
    ],
    "correct": 2,
    "answer": "4(3 − √2)",
    "solution": "Third proportional = (2√7)² ÷ (3 + √2) = 28/(3 + √2)\nRationalise: 28(3 − √2)/(9 − 2) = 28(3 − √2)/7\n= 4(3 − √2)",
    "exam": "GD Con - 5 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 759,
    "question": "The mean proportional between 2.8 and 0.7 is:",
    "options": [
      "1.4",
      "1.8",
      "1.9",
      "1.2"
    ],
    "correct": 0,
    "answer": "1.4",
    "solution": "Mean proportional = √(2.8 × 0.7) = √1.96\n= 1.4",
    "exam": "GD Con - 5 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 760,
    "question": "Divide ₹4,800 among Ram, Shyam and Kartik in the ratio of 4 : 8 : 3. Find the amount received by Shyam.",
    "options": [
      "₹1,850",
      "₹1,680",
      "₹2,270",
      "₹2,560"
    ],
    "correct": 3,
    "answer": "₹2,560",
    "solution": "Sum of ratio parts = 4 + 8 + 3 = 15\nShyam = 4800 × 8/15 = ₹2,560",
    "exam": "GD Con - 5 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 761,
    "question": "If F1 and F2 are the fourth proportional to 2/7, 7/12, 8 and 5/6, 4/3, 10, respectively, then what is F1 : F2?",
    "options": [
      "16 : 9",
      "49 : 48",
      "49 : 16",
      "25 : 16"
    ],
    "correct": 1,
    "answer": "49 : 48",
    "solution": "Fourth proportional of a, b, c = bc/a\nF1 = (7/12 × 8) ÷ (2/7) = 14/3 × 7/2 = 49/3\nF2 = (4/3 × 10) ÷ (5/6) = 40/3 × 6/5 = 16\nF1 : F2 = 49/3 : 16 = 49 : 48",
    "exam": "GD Con - 5 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 762,
    "question": "The third proportional to x and x + 100 is 405, find the value of x (where x > 100).",
    "options": [
      "225",
      "125",
      "115",
      "180"
    ],
    "correct": 1,
    "answer": "125",
    "solution": "(x + 100)² = 405x\nx² − 205x + 10000 = 0\n(x − 125)(x − 80) = 0\nSince x > 100, x = 125",
    "exam": "GD Con - 5 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 763,
    "question": "If the third proportional of 3x² and 4xy is 48, then the positive value of y is:",
    "options": [
      "6",
      "2",
      "9",
      "3"
    ],
    "correct": 3,
    "answer": "3",
    "solution": "Third proportional = (4xy)² ÷ 3x² = 16y²/3\n16y²/3 = 48, so y² = 9\nPositive y = 3",
    "exam": "GD Con - 5 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 764,
    "question": "If p − q : q − r : r − s = 3 : 4 : 7, then what is the value of (p + s) : r?",
    "options": [
      "2 : 1",
      "1 : 2",
      "3 : 1",
      "1 : 3"
    ],
    "correct": 0,
    "answer": "2 : 1",
    "solution": "Let p − q = 3k, q − r = 4k, r − s = 7k\nThen p = r + 7k and s = r − 7k\np + s = 2r, so (p + s) : r = 2 : 1",
    "exam": "GD Con - 5 May 2026 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 765,
    "question": "The ratio of two numbers A and B is 3 : 1. If both numbers are increased by 2, then the ratio of A and B becomes 5 : 3. What is the sum of initial values of A and B?",
    "options": [
      "12",
      "4",
      "8",
      "16"
    ],
    "correct": 1,
    "answer": "4",
    "solution": "Let A = 3x, B = x\n(3x + 2)/(x + 2) = 5/3 → 9x + 6 = 5x + 10 → x = 1\nA = 3, B = 1, sum = 4",
    "exam": "GD Con - 5 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 766,
    "question": "What is the fourth proportional of 12, 4 and 18?",
    "options": [
      "8",
      "6",
      "10",
      "12"
    ],
    "correct": 1,
    "answer": "6",
    "solution": "12 : 4 = 18 : x\nx = 4 × 18 ÷ 12 = 6",
    "exam": "GD Con - 5 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 767,
    "question": "What is the third proportional to 28 and 112?",
    "options": [
      "84",
      "336",
      "224",
      "448"
    ],
    "correct": 3,
    "answer": "448",
    "solution": "Third proportional = 112² ÷ 28\n= 12544 ÷ 28 = 448",
    "exam": "GD Con - 6 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 768,
    "question": "The mean proportion of a²/b³ and 9b²/(4a³) is ______.",
    "options": [
      "9/(4√(ab))",
      "3/(2√(ab))",
      "3/(2ab)",
      "9/(4ab)"
    ],
    "correct": 1,
    "answer": "3/(2√(ab))",
    "solution": "Mean proportional = √(a²/b³ × 9b²/(4a³))\n= √(9/(4ab))\n= 3/(2√(ab))",
    "exam": "GD Con - 6 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 769,
    "question": "Two numbers are x and 4x, and their mean proportional is 456976. Find x.",
    "options": [
      "228848",
      "288488",
      "228488",
      "228448"
    ],
    "correct": 2,
    "answer": "228488",
    "solution": "Mean proportional = √(x × 4x) = 2x\n2x = 456976, so x = 228488",
    "exam": "GD Con - 6 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 770,
    "question": "Find the third proportional of 36 and 42.",
    "options": [
      "49",
      "38",
      "42",
      "56"
    ],
    "correct": 0,
    "answer": "49",
    "solution": "Third proportional = 42² ÷ 36 = 1764 ÷ 36 = 49",
    "exam": "GD Con - 6 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 771,
    "question": "The mean proportional between 36 and 9 is:",
    "options": [
      "12",
      "18",
      "9",
      "24"
    ],
    "correct": 1,
    "answer": "18",
    "solution": "Mean proportional = √(36 × 9) = √324 = 18",
    "exam": "GD Con - 6 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 772,
    "question": "Which of the following ratios is the highest?",
    "options": [
      "12 : 19",
      "15 : 19",
      "21 : 26",
      "19 : 13"
    ],
    "correct": 3,
    "answer": "19 : 13",
    "solution": "19 : 13 is greater than 1\nAll the others are less than 1\nSo 19 : 13 is the highest",
    "exam": "GD Con - 6 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 773,
    "question": "The mean proportional between 68 and 272 is:",
    "options": [
      "114",
      "136",
      "126",
      "124"
    ],
    "correct": 1,
    "answer": "136",
    "solution": "Mean proportional = √(68 × 272) = √18496 = 136",
    "exam": "GD Con - 7 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 774,
    "question": "What is the correct descending order of the ratios 17 : 42, 19 : 21, 1 : 7, 11 : 13, 23 : 26?",
    "options": [
      "23 : 26, 19 : 21, 11 : 13, 17 : 42, 1 : 7",
      "19 : 21, 23 : 26, 11 : 13, 1 : 7, 17 : 42",
      "19 : 21, 11 : 13, 23 : 26, 17 : 42, 1 : 7",
      "19 : 21, 23 : 26, 11 : 13, 17 : 42, 1 : 7"
    ],
    "correct": 3,
    "answer": "19 : 21, 23 : 26, 11 : 13, 17 : 42, 1 : 7",
    "solution": "Decimal values: 19/21 ≈ 0.905, 23/26 ≈ 0.885, 11/13 ≈ 0.846, 17/42 ≈ 0.405, 1/7 ≈ 0.143\nDescending: 19 : 21, 23 : 26, 11 : 13, 17 : 42, 1 : 7",
    "exam": "GD Con - 7 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 775,
    "question": "If the mean proportional of 18 and 98 is 2A + 6, the value of A is:",
    "options": [
      "16",
      "19",
      "18",
      "17"
    ],
    "correct": 2,
    "answer": "18",
    "solution": "Mean proportional = √(18 × 98) = √1764 = 42\n2A + 6 = 42 → A = 18",
    "exam": "GD Con - 7 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 776,
    "question": "The third proportional of (x^2.5/y^1.5) × z^3.5 and x^0.25 × (y^0.25/z^−0.25) is ______.",
    "options": [
      "y³/(x³z³)",
      "y²/(x²z³)",
      "y²/(x²z²)",
      "y²/(x³z²)"
    ],
    "correct": 1,
    "answer": "y²/(x²z³)",
    "solution": "Third proportional of a and b = b²/a\nb = x^0.25 y^0.25 z^0.25, so b² = x^0.5 y^0.5 z^0.5\nb²/a = x^(0.5 − 2.5) y^(0.5 + 1.5) z^(0.5 − 3.5) = y²/(x²z³)",
    "exam": "GD Con - 7 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 777,
    "question": "The mean proportional of x and y is z. What is the mean proportional of x²z and y²z?",
    "options": [
      "yz²",
      "xz²",
      "z³",
      "z"
    ],
    "correct": 2,
    "answer": "z³",
    "solution": "z² = xy\nMean proportional = √(x²z × y²z) = xyz\n= z² × z = z³",
    "exam": "GD Con - 7 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 778,
    "question": "Find the mean proportional of 9 and 49.",
    "options": [
      "49",
      "9",
      "29",
      "21"
    ],
    "correct": 3,
    "answer": "21",
    "solution": "Mean proportional = √(9 × 49) = 3 × 7 = 21",
    "exam": "GD Con - 7 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 779,
    "question": "The ratio of two numbers is 3 : 7 and their Highest Common Factor is 5. What are the two numbers?",
    "options": [
      "15, 35",
      "10, 25",
      "20, 40",
      "25, 30"
    ],
    "correct": 0,
    "answer": "15, 35",
    "solution": "3 and 7 are co-prime, so the numbers are 3 × 5 and 7 × 5\n= 15 and 35",
    "exam": "GD Con - 8 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 780,
    "question": "The ratio of two numbers is 3 : 4, and their sum is 84. What is the ratio of their squares?",
    "options": [
      "9 : 16",
      "3 : 4",
      "4 : 9",
      "27 : 36"
    ],
    "correct": 0,
    "answer": "9 : 16",
    "solution": "Numbers are 36 and 48\nRatio of squares = 3² : 4² = 9 : 16",
    "exam": "MTS - 10 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 781,
    "question": "A sum of money is to be distributed among P, Q, R, and S in the proportion 5:2:4:3. If R gets ₹1000 more than S, what is the total amount of money?",
    "options": [
      "₹15000",
      "₹14000",
      "₹13000",
      "₹16000"
    ],
    "correct": 1,
    "answer": "₹14000",
    "solution": "R − S = 4 − 3 = 1 part = ₹1000\nTotal parts = 5 + 2 + 4 + 3 = 14\nTotal = 14 × 1000 = ₹14000",
    "exam": "MTS - 10 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 782,
    "question": "The ratio of the income to the expenditure of a town is 7:6. If the income is ₹3500, what is the saving?",
    "options": [
      "₹600",
      "₹400",
      "₹500",
      "₹900"
    ],
    "correct": 2,
    "answer": "₹500",
    "solution": "7 parts = ₹3500, so 1 part = ₹500\nSaving = 7 − 6 = 1 part = ₹500",
    "exam": "MTS - 11 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 783,
    "question": "Three numbers are in the ratio 2:3:5, and their sum is 100. Find the difference between the largest and smallest numbers.",
    "options": [
      "30",
      "60",
      "70",
      "80"
    ],
    "correct": 0,
    "answer": "30",
    "solution": "Total parts = 10, so 1 part = 10\nDifference = (5 − 2) × 10 = 30",
    "exam": "MTS - 11 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 784,
    "question": "The ratio of the number of students in Class A to Class B is 4:5. If 8 students are transferred from B to A, the ratio becomes 5:6. Find the original number of students in each class.",
    "options": [
      "A-352, B-440",
      "A-302, B-400",
      "A-362, B-440",
      "A-352, B-420"
    ],
    "correct": 0,
    "answer": "A-352, B-440",
    "solution": "Let A = 4k, B = 5k\n(4k + 8)/(5k − 8) = 5/6\n24k + 48 = 25k − 40, so k = 88\nA = 352, B = 440",
    "exam": "MTS - 11 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 785,
    "question": "The ratio of boys to girls in a school is 5:6. If there are 1100 students in total, find the number of boys.",
    "options": [
      "450",
      "500",
      "600",
      "650"
    ],
    "correct": 1,
    "answer": "500",
    "solution": "Total parts = 5 + 6 = 11\nOne part = 1100 ÷ 11 = 100\nBoys = 5 × 100 = 500",
    "exam": "MTS - 12 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 786,
    "question": "The ratio of two numbers is 14:25. If the sum of the two numbers is 390, find the larger number.",
    "options": [
      "140",
      "190",
      "350",
      "250"
    ],
    "correct": 3,
    "answer": "250",
    "solution": "Total parts = 39, one part = 390 ÷ 39 = 10.\nLarger = 25 × 10 = 250.",
    "exam": "MTS - 13 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 787,
    "question": "Rs. 1800 is divided between P and Q such that the ratio of P's share to Q's share is 4:5. What are the respective amounts received by P and Q?",
    "options": [
      "Rs. 700, Rs. 1100",
      "Rs. 800, Rs. 1000",
      "Rs. 900, Rs. 900",
      "Rs. 600, Rs. 1200"
    ],
    "correct": 1,
    "answer": "Rs. 800, Rs. 1000",
    "solution": "One part = 1800 ÷ 9 = 200\nP = 4 × 200 = 800, Q = 5 × 200 = 1000",
    "exam": "MTS - 5 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 788,
    "question": "A sum of ₹1,500 is divided among A, B, and C in the ratio 2:3:5. Find each share.",
    "options": [
      "A = ₹100, B = ₹550, C = ₹850",
      "A = ₹250, B = ₹550, C = ₹700",
      "A = ₹300, B = ₹450, C = ₹750",
      "A = ₹350, B = ₹450, C = ₹700"
    ],
    "correct": 2,
    "answer": "A = ₹300, B = ₹450, C = ₹750",
    "solution": "Total parts = 2 + 3 + 5 = 10, one part = ₹150\nA = 300, B = 450, C = 750",
    "exam": "MTS - 6 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 789,
    "question": "If a:b = 3:4 and b:c = 5:7, find the ratio a:c.",
    "options": [
      "15:28",
      "12:21",
      "10:21",
      "9:14"
    ],
    "correct": 0,
    "answer": "15:28",
    "solution": "a : c = (a/b) × (b/c) = (3/4) × (5/7)\n= 15/28, so a : c = 15 : 28",
    "exam": "MTS - 9 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 790,
    "question": "Four numbers are in the ratio 1 : 2 : 3 : 4. Their sum is 16. Calculate the sum of the first and fourth numbers.",
    "options": [
      "9",
      "10",
      "7",
      "8"
    ],
    "correct": 3,
    "answer": "8",
    "solution": "Total parts = 10, so one part = 16 ÷ 10 = 1.6\nFirst + fourth = (1 + 4) parts = 5 × 1.6 = 8",
    "exam": "MTS - 9 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 791,
    "question": "The ratio of two numbers is 3 : 2, and their product is 726. Find the larger number and also find the difference between the two numbers.",
    "options": [
      "33, 11",
      "34, 12",
      "35, 13",
      "23, 12"
    ],
    "correct": 0,
    "answer": "33, 11",
    "solution": "Let the numbers be 3k and 2k.\n3k × 2k = 6k² = 726, so k² = 121 and k = 11\nNumbers are 33 and 22\nLarger = 33, difference = 11",
    "exam": "MTS - 9 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  }
];

export const easyMcqQuestions = [];

export const mcqQuestions = [];
