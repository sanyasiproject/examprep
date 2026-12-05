export const theory = [
  {
    "title": "Linear Equations",
    "content": "A linear equation is an equation of the first degree. A linear equation in one variable has the form ax + b = 0, where a and b are constants and a ≠ 0. The solution is x = -b/a. A system of linear equations in two variables has the form a1x + b1y = c1 and a2x + b2y = c2. Methods of solving include substitution, elimination, and cross-multiplication. For a unique solution, a1/a2 ≠ b1/b2. For infinitely many solutions, a1/a2 = b1/b2 = c1/c2. For no solution, a1/a2 = b1/b2 ≠ c1/c2. Graphically, each linear equation in two variables represents a straight line, and the solution is the point of intersection."
  },
  {
    "title": "Quadratic Equations",
    "content": "A quadratic equation has the general form ax² + bx + c = 0 where a ≠ 0. The roots are given by the quadratic formula: x = (-b ± √(b² - 4ac)) / 2a. The discriminant D = b² - 4ac determines the nature of roots. If D > 0, there are two distinct real roots. If D = 0, there are two equal real roots. If D < 0, there are no real roots (roots are complex). The sum of roots = -b/a and the product of roots = c/a. If α and β are the roots, then the equation can be written as x² - (α+β)x + αβ = 0. A quadratic equation always has exactly two roots (counting multiplicity) in the complex number system."
  },
  {
    "title": "Polynomials and Factorization",
    "content": "A polynomial of degree n has the form aₙxⁿ + aₙ₋₁xⁿ⁻¹ + ... + a₁x + a₀. Key factorization techniques include: taking common factors, grouping, splitting the middle term, and using identities. The Factor Theorem states that (x - a) is a factor of p(x) if and only if p(a) = 0. The Remainder Theorem states that when p(x) is divided by (x - a), the remainder is p(a). For a polynomial of degree n, the maximum number of real roots is n. Important factorizations: a² - b² = (a+b)(a-b), a³ - b³ = (a-b)(a²+ab+b²), a³ + b³ = (a+b)(a²-ab+b²). Division algorithm: p(x) = q(x) × g(x) + r(x) where degree of r(x) < degree of g(x)."
  },
  {
    "title": "Surds and Indices",
    "content": "Surds are irrational numbers expressed as roots that cannot be simplified to rational numbers. Laws of indices: aᵐ × aⁿ = aᵐ⁺ⁿ, aᵐ ÷ aⁿ = aᵐ⁻ⁿ, (aᵐ)ⁿ = aᵐⁿ, a⁰ = 1, a⁻ⁿ = 1/aⁿ, a^(1/n) = ⁿ√a, a^(m/n) = ⁿ√(aᵐ). To rationalize a surd denominator: multiply numerator and denominator by the conjugate. The conjugate of (a + √b) is (a - √b). For comparing surds, convert them to the same order (same root index). Like surds have the same irrational part and can be added or subtracted. The order of a surd ⁿ√a is n. Every surd is irrational but not every irrational number is a surd."
  },
  {
    "title": "Algebraic Identities",
    "content": "Standard algebraic identities are essential for simplification and quick calculation. (a + b)² = a² + 2ab + b². (a - b)² = a² - 2ab + b². a² - b² = (a + b)(a - b). (a + b)³ = a³ + 3a²b + 3ab² + b³ = a³ + b³ + 3ab(a + b). (a - b)³ = a³ - 3a²b + 3ab² - b³ = a³ - b³ - 3ab(a - b). a³ + b³ = (a + b)(a² - ab + b²). a³ - b³ = (a - b)(a² + ab + b²). (a + b + c)² = a² + b² + c² + 2ab + 2bc + 2ca. a³ + b³ + c³ - 3abc = (a + b + c)(a² + b² + c² - ab - bc - ca). If a + b + c = 0, then a³ + b³ + c³ = 3abc."
  },
  {
    "title": "Inequalities and Absolute Values",
    "content": "An inequality compares two expressions using <, >, ≤, or ≥. Properties: adding or subtracting the same number on both sides preserves the inequality. Multiplying or dividing both sides by a positive number preserves the inequality. Multiplying or dividing both sides by a negative number reverses the inequality. The absolute value |x| = x if x ≥ 0, and |x| = -x if x < 0. |x| < a means -a < x < a. |x| > a means x < -a or x > a. Triangle inequality: |a + b| ≤ |a| + |b|. AM-GM inequality: (a + b)/2 ≥ √(ab) for a, b ≥ 0. For solving quadratic inequalities, find the roots and test intervals. The solution set of a linear inequality in one variable is a ray on the number line."
  }
];

export const formulas = [
  {
    "title": "Quadratic Formula",
    "formula": "x = (-b ± √(b² - 4ac)) / 2a",
    "description": "Gives the roots of any quadratic equation ax² + bx + c = 0 where a ≠ 0."
  },
  {
    "title": "Discriminant",
    "formula": "D = b² - 4ac",
    "description": "Determines the nature of roots: D > 0 gives two distinct real roots, D = 0 gives equal roots, D < 0 gives complex roots."
  },
  {
    "title": "Sum and Product of Roots",
    "formula": "Sum = -b/a, Product = c/a",
    "description": "For ax² + bx + c = 0 with roots α and β, the sum α + β = -b/a and the product αβ = c/a."
  },
  {
    "title": "Completing the Square",
    "formula": "ax² + bx + c = a[(x + b/2a)² - (b² - 4ac)/4a²]",
    "description": "Rewrites a quadratic expression by adding and subtracting the square of half the coefficient of x."
  },
  {
    "title": "Laws of Indices - Multiplication",
    "formula": "aᵐ × aⁿ = aᵐ⁺ⁿ",
    "description": "When multiplying powers with the same base, add the exponents."
  },
  {
    "title": "Laws of Indices - Division",
    "formula": "aᵐ ÷ aⁿ = aᵐ⁻ⁿ",
    "description": "When dividing powers with the same base, subtract the exponents."
  },
  {
    "title": "Laws of Indices - Power of a Power",
    "formula": "(aᵐ)ⁿ = aᵐⁿ",
    "description": "When raising a power to another power, multiply the exponents."
  },
  {
    "title": "Rationalizing the Denominator",
    "formula": "1/(a + √b) = (a - √b)/(a² - b)",
    "description": "Multiply numerator and denominator by the conjugate to remove the surd from the denominator."
  },
  {
    "title": "Square of a Sum",
    "formula": "(a + b)² = a² + 2ab + b²",
    "description": "The square of the sum of two terms equals the sum of their squares plus twice their product."
  },
  {
    "title": "Square of a Difference",
    "formula": "(a - b)² = a² - 2ab + b²",
    "description": "The square of the difference of two terms equals the sum of their squares minus twice their product."
  },
  {
    "title": "Difference of Squares",
    "formula": "a² - b² = (a + b)(a - b)",
    "description": "The difference of two squares factors into the product of sum and difference of the terms."
  },
  {
    "title": "Sum of Cubes",
    "formula": "a³ + b³ = (a + b)(a² - ab + b²)",
    "description": "The sum of two cubes factors into a linear factor times a quadratic factor."
  },
  {
    "title": "Difference of Cubes",
    "formula": "a³ - b³ = (a - b)(a² + ab + b²)",
    "description": "The difference of two cubes factors into a linear factor times a quadratic factor."
  },
  {
    "title": "Square of a Trinomial",
    "formula": "(a + b + c)² = a² + b² + c² + 2ab + 2bc + 2ca",
    "description": "The square of the sum of three terms equals the sum of their squares plus twice the sum of all pairwise products."
  },
  {
    "title": "Condition for Common Root",
    "formula": "(c₁a₂ - c₂a₁)² = (a₁b₂ - a₂b₁)(b₁c₂ - b₂c₁)",
    "description": "Two quadratic equations a₁x²+b₁x+c₁=0 and a₂x²+b₂x+c₂=0 have a common root when this condition holds."
  }
];

export const sampleQuestions = [
  {
    "id": 1,
    "question": "Solve the quadratic equation 2x² - 7x + 3 = 0.",
    "solution": "Using the quadratic formula: x = (7 ± √(49 - 24)) / 4 = (7 ± √25) / 4 = (7 ± 5) / 4. So x = (7+5)/4 = 3 or x = (7-5)/4 = 1/2. The roots are x = 3 and x = 1/2."
  },
  {
    "id": 2,
    "question": "If α and β are roots of x² - 5x + 6 = 0, find α² + β².",
    "solution": "Sum of roots: α + β = 5. Product of roots: αβ = 6. Using the identity α² + β² = (α + β)² - 2αβ = 25 - 12 = 13."
  },
  {
    "id": 3,
    "question": "Simplify: (2√3 + 3√2)² - (2√3 - 3√2)².",
    "solution": "Using the identity a² - b² = (a+b)(a-b), let a = 2√3 + 3√2 and b = 2√3 - 3√2. Then a + b = 4√3 and a - b = 6√2. So the expression = 4√3 × 6√2 = 24√6."
  },
  {
    "id": 4,
    "question": "Solve the system: 3x + 4y = 18 and 5x - 2y = 4.",
    "solution": "Multiply the second equation by 2: 10x - 4y = 8. Add to the first equation: 13x = 26, so x = 2. Substituting back: 6 + 4y = 18, so 4y = 12 and y = 3. The solution is x = 2, y = 3."
  },
  {
    "id": 5,
    "question": "If 2^(x+3) = 4^(x-1), find x.",
    "solution": "Rewrite 4 as 2²: 2^(x+3) = 2^(2(x-1)) = 2^(2x-2). Since the bases are equal, equate exponents: x + 3 = 2x - 2. Solving: 3 + 2 = 2x - x, so x = 5."
  }
];

export const practiceQuestions = [
  {
    "id": 1,
    "question": "If 16x⁴ + 1/(16x⁴) = 14159, then find the value of 2x + 1/(2x).",
    "options": [
      "12",
      "11",
      "15",
      "9"
    ],
    "correct": 1,
    "answer": "11",
    "solution": "Write 16x⁴ + 1/(16x⁴) = (2x)⁴ + 1/(2x)⁴ = 14159.\nAdd 2: ((2x)² + 1/(2x)²)² = 14161, so (2x)² + 1/(2x)² = 119.\nAdd 2 again: (2x + 1/(2x))² = 121.\nSo 2x + 1/(2x) = 11.",
    "exam": "CPO - 27 Jun 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 2,
    "question": "If x + 1/x = 2, then find the value of (x⁴ + 4/(x)⁴)(x³ − 4/x³).",
    "options": [
      "-10",
      "10",
      "-15",
      "15"
    ],
    "correct": 2,
    "answer": "-15",
    "solution": "x + 1/x = 2 gives (x − 1)² = 0, so x = 1.\nThen x⁴ + 4/x⁴ = 1 + 4 = 5.\nAnd x³ − 4/x³ = 1 − 4 = −3.\nProduct = 5 × (−3) = −15.",
    "exam": "CPO - 27 Jun 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 3,
    "question": "If α + β + γ = 0, Then (3β² + α² + γ²)/(2β² − αγ) = ?",
    "options": [
      "0.25",
      "1",
      "0.5",
      "2"
    ],
    "correct": 3,
    "answer": "2",
    "solution": "From α + β + γ = 0, γ = −(α + β), so γ² = α² + β² + 2αβ.\nNumerator: 3β² + α² + γ² = 4β² + 2α² + 2αβ = 2(2β² + α² + αβ).\nDenominator: 2β² − αγ = 2β² + α(α + β) = 2β² + α² + αβ.\nRatio = 2.",
    "exam": "CPO - 27 Jun 2024 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 4,
    "question": "If x = 3y + 4, then what is the value of (x³ − 27y³ − 36xy)?",
    "options": [
      "8",
      "1",
      "64",
      "27"
    ],
    "correct": 2,
    "answer": "64",
    "solution": "x = 3y + 4 means x − 3y = 4.\nCube both sides: x³ − 27y³ − 3·x·3y(x − 3y) = 64.\nSince x − 3y = 4: x³ − 27y³ − 36xy = 64.",
    "exam": "CPO - 27 Jun 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 5,
    "question": "If a + 2b + 3c = 0, then what is the value of (a³ + 8b³ + 27c³)?",
    "options": [
      "18abc",
      "12abc",
      "6abc",
      "0"
    ],
    "correct": 0,
    "answer": "18abc",
    "solution": "Let p = a, q = 2b, r = 3c; then p + q + r = 0.\nWhen p + q + r = 0, p³ + q³ + r³ = 3pqr.\nSo a³ + 8b³ + 27c³ = 3 × a × 2b × 3c = 18abc.",
    "exam": "CPO - 28 Jun 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 6,
    "question": "If x = 110, y = 111, z = 112, then find the value of x³ + y³ + z³ − 3xyz.",
    "options": [
      "999",
      "992",
      "995",
      "997"
    ],
    "correct": 0,
    "answer": "999",
    "solution": "Use x³ + y³ + z³ − 3xyz = ½(x + y + z)[(x − y)² + (y − z)² + (z − x)²].\nx + y + z = 110 + 111 + 112 = 333.\nSquared differences: 1 + 1 + 4 = 6.\nValue = ½ × 333 × 6 = 999.",
    "exam": "CPO - 28 Jun 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 7,
    "question": "If (a − 18)² + (b − 12)² + (c − 6)² = 0, then find the value of (a + b + c)^(1/2).",
    "options": [
      "±2",
      "±3",
      "±4",
      "±6"
    ],
    "correct": 3,
    "answer": "±6",
    "solution": "A sum of three squares is 0 only if each square is 0.\nSo a = 18, b = 12, c = 6.\na + b + c = 36.\n(a + b + c)^(1/2) = √36 = 6; the options list it as ±6 (both square roots of 36), so the answer is ±6.",
    "exam": "CPO - 28 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 8,
    "question": "If x − y = 25 and xy = 444, compute the value of x³ − y³.",
    "options": [
      "28,495",
      "48,925",
      "42,985",
      "26,725"
    ],
    "correct": 1,
    "answer": "48,925",
    "solution": "x − y = 25, so x² + y² − 2xy = 625.\nx² + y² = 625 + 2 × 444 = 1513.\nx³ − y³ = (x − y)(x² + y² + xy) = 25 × (1513 + 444).\n= 25 × 1957 = 48925.",
    "exam": "CPO - 28 Jun 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 9,
    "question": "For what value of m will the system of equations 17x + my + 102 = 0 and 23x + 299y + 138 = 0 have infinite number of solutions?",
    "options": [
      "221",
      "223",
      "220",
      "219"
    ],
    "correct": 0,
    "answer": "221",
    "solution": "For infinitely many solutions: a₁/a₂ = b₁/b₂ = c₁/c₂.\nCheck: 17/23 and 102/138 = 17/23 agree.\nSo m/299 = 17/23, giving m = 17 × 13 = 221.",
    "exam": "CGL Tier II - 2 March 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 10,
    "question": "If 1/x + x = 4, then find 1/x² + x².",
    "options": [
      "14",
      "5",
      "7",
      "15"
    ],
    "correct": 0,
    "answer": "14",
    "solution": "Given x + 1/x = 4.\nSquare: x² + 1/x² + 2 = 16.\nSo x² + 1/x² = 14.",
    "exam": "CGL Tier II - 2 March 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 11,
    "question": "If 2^x + 3^y = 17 and 2^(x+2) − 3^(y+1) = 5, then:",
    "options": [
      "x = 1, y = 3",
      "x = 3, y = 3",
      "x = 3, y = 2",
      "x = 1, y = 2"
    ],
    "correct": 2,
    "answer": "x = 3, y = 2",
    "solution": "Try x = 3, y = 2 in 2^x + 3^y = 17: 8 + 9 = 17, true.\nCheck the second equation: 2^(x+2) − 3^(y+1) = 2⁵ − 3³ = 32 − 27 = 5, true.\nSo x = 3, y = 2.",
    "exam": "CGL Tier II - 7 March 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 12,
    "question": "If 4x² + y² = 40 and xy = 6, then find the value of 2x + y.",
    "options": [
      "6",
      "8",
      "5",
      "4"
    ],
    "correct": 1,
    "answer": "8",
    "solution": "(2x + y)² = 4x² + y² + 4xy.\n= 40 + 4 × 6 = 64.\nTaking the positive root, 2x + y = 8.",
    "exam": "CGL Tier II - 6 March 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 13,
    "question": "For what value of m will the system of equations 18x − 72y + 13 = 0 and 7x − my − 17 = 0 have no solution?",
    "options": [
      "28",
      "24",
      "9",
      "12"
    ],
    "correct": 0,
    "answer": "28",
    "solution": "For no solution: a₁/a₂ = b₁/b₂ ≠ c₁/c₂.\n18/7 = −72/(−m) = 72/m.\nm = 72 × 7/18 = 28 (and 13/−17 is different, so no solution holds).",
    "exam": "CGL Tier II - 6 March 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 14,
    "question": "What is the value of the given expression? (a + b + c)² − a² − b² − c²",
    "options": [
      "2abc",
      "2(ab + bc + ca)",
      "2(a + b + c)",
      "2ab + bc − 2ca"
    ],
    "correct": 1,
    "answer": "2(ab + bc + ca)",
    "solution": "(a + b + c)² = a² + b² + c² + 2(ab + bc + ca).\nSubtract a² + b² + c².\nResult = 2(ab + bc + ca).",
    "exam": "CGL - 17 July 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 15,
    "question": "If 7b − (1/4b) = 7, then what is the value of 16b² + (1/49b²)?",
    "options": [
      "80/49",
      "104/7",
      "120/7",
      "7/2"
    ],
    "correct": 2,
    "answer": "120/7",
    "solution": "Given 7b − 1/(4b) = 7.\nMultiply by 4/7: 4b − 1/(7b) = 4.\nSquare: 16b² + 1/(49b²) − 2 × 4b × 1/(7b) = 16.\n16b² + 1/(49b²) = 16 + 8/7 = 120/7.",
    "exam": "CGL - 14 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 16,
    "question": "What is the value of (3x³ + 5x²y + 12xy² + 7y³) when x = −4 and y = −1?",
    "options": [
      "-329",
      "-359",
      "-361",
      "-327"
    ],
    "correct": 3,
    "answer": "-327",
    "solution": "Put x = −4, y = −1 into 3x³ + 5x²y + 12xy² + 7y³.\n3x³ = 3(−64) = −192; 5x²y = 5(16)(−1) = −80.\n12xy² = 12(−4)(1) = −48; 7y³ = −7.\nSum = −192 − 80 − 48 − 7 = −327.",
    "exam": "CGL - 14 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 17,
    "question": "If (a + b + c) = 16, and (a² + b² + c²) = 90, find the value of (ab + bc + ca).",
    "options": [
      "84",
      "83",
      "82",
      "81"
    ],
    "correct": 1,
    "answer": "83",
    "solution": "(a + b + c)² = a² + b² + c² + 2(ab + bc + ca).\n256 = 90 + 2(ab + bc + ca).\n2(ab + bc + ca) = 166, so ab + bc + ca = 83.",
    "exam": "CGL - 14 July 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 18,
    "question": "What is the value of a³ + b³ + c³ if (a + b + c) = 0?",
    "options": [
      "a² + b² + c² − 3abc",
      "0",
      "3abc",
      "a² + b² + c² − ab − bc − ca"
    ],
    "correct": 2,
    "answer": "3abc",
    "solution": "If a + b + c = 0, then a + b = −c.\nCube: a³ + b³ + 3ab(a + b) = −c³.\nSubstitute a + b = −c: a³ + b³ + c³ − 3abc = 0.\nSo a³ + b³ + c³ = 3abc.",
    "exam": "CGL - 14 July 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 19,
    "question": "If x² + 1/x² = 7, and 0 < x < 1, then find the value of x² − 1/x².",
    "options": [
      "3√5",
      "4√3",
      "-4√3",
      "-3√5"
    ],
    "correct": 3,
    "answer": "-3√5",
    "solution": "x² + 1/x² = 7.\nAdd 2: (x + 1/x)² = 9, so x + 1/x = 3.\nSubtract 2: (x − 1/x)² = 5; since 0 < x < 1, 1/x > x, so x − 1/x = −√5.\nx² − 1/x² = (x + 1/x)(x − 1/x) = 3 × (−√5) = −3√5.",
    "exam": "CGL - 17 July 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 20,
    "question": "If a² + b² + c² = ab + bc + ac, then the value of (11a⁴ + 13b⁴ + 17c⁴)/(17a²b² + 9b²c² + 15c²a²) is.",
    "options": [
      "1",
      "2",
      "11",
      "4"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "a² + b² + c² − ab − bc − ca = ½[(a − b)² + (b − c)² + (c − a)²] = 0.\nSo a = b = c; let each equal k (k ≠ 0).\nNumerator: (11 + 13 + 17)k⁴ = 41k⁴.\nDenominator: (17 + 9 + 15)k⁴ = 41k⁴.\nValue = 41k⁴/41k⁴ = 1.",
    "exam": "CGL - 18 July 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 21,
    "question": "If x − 1/x = −6, what will be the value of x⁵ − 1/x⁵?",
    "options": [
      "-8898",
      "-8896",
      "-8886",
      "-8892"
    ],
    "correct": 2,
    "answer": "-8886",
    "solution": "x − 1/x = −6; square: x² + 1/x² = 36 + 2 = 38.\nCube: x³ − 1/x³ = (−6)³ + 3(−6) = −216 − 18 = −234.\nx⁵ − 1/x⁵ = (x³ − 1/x³)(x² + 1/x²) − (x − 1/x).\n= −234 × 38 + 6 = −8892 + 6 = −8886.",
    "exam": "CGL - 18 July 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 22,
    "question": "If (a + b + c) = 19, and (a² + b² + c²) = 155, find the value of (a − b)² + (b − c)² + (c − a)².",
    "options": [
      "104",
      "108",
      "100",
      "98"
    ],
    "correct": 0,
    "answer": "104",
    "solution": "(a + b + c)² = a² + b² + c² + 2(ab + bc + ca): 361 = 155 + 2(ab + bc + ca).\nSo 2(ab + bc + ca) = 206.\n(a − b)² + (b − c)² + (c − a)² = 2(a² + b² + c²) − 2(ab + bc + ca).\n= 310 − 206 = 104.",
    "exam": "CGL - 18 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 23,
    "question": "If (x + 1/x) = 5, what is the value of (x⁸ + 1/x⁸)?",
    "options": [
      "277727",
      "277625",
      "277277",
      "277222"
    ],
    "correct": 0,
    "answer": "277727",
    "solution": "x + 1/x = 5, so x² + 1/x² = 25 − 2 = 23.\nx⁴ + 1/x⁴ = 23² − 2 = 527.\nx⁸ + 1/x⁸ = 527² − 2 = 277729 − 2 = 277727.",
    "exam": "CGL - 18 July 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 24,
    "question": "If x + 1/x = −6, what will be the value of x⁵ + 1/x⁵?",
    "options": [
      "7776",
      "-6726",
      "-6738",
      "-6732"
    ],
    "correct": 1,
    "answer": "-6726",
    "solution": "x + 1/x = −6, so x² + 1/x² = 36 − 2 = 34.\nx³ + 1/x³ = (−6)³ − 3(−6) = −216 + 18 = −198.\nx⁵ + 1/x⁵ = (x² + 1/x²)(x³ + 1/x³) − (x + 1/x).\n= 34 × (−198) + 6 = −6732 + 6 = −6726.",
    "exam": "CGL - 17 July 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 25,
    "question": "What is the value of x/y if (x − 5y)/(x + 5y) = 7/13?",
    "options": [
      "23/7",
      "24/9",
      "50/3",
      "100/7"
    ],
    "correct": 2,
    "answer": "50/3",
    "solution": "Cross-multiply (x − 5y)/(x + 5y) = 7/13: 13x − 65y = 7x + 35y.\n6x = 100y.\nx/y = 100/6 = 50/3.",
    "exam": "CGL - 17 July 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 26,
    "question": "If (x + 1/x) = 10, what is the value of (x⁴ + 1/x⁴)?",
    "options": [
      "9604",
      "9602",
      "9600",
      "9606"
    ],
    "correct": 1,
    "answer": "9602",
    "solution": "x + 1/x = 10, so x² + 1/x² = 100 − 2 = 98.\nx⁴ + 1/x⁴ = 98² − 2 = 9604 − 2 = 9602.",
    "exam": "CGL - 17 July 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 27,
    "question": "What is the value of (27x³ − 58x²y + 31xy² − 8y³), when x = −5 and y = −7?",
    "options": [
      "1924",
      "-1924",
      "-1926",
      "1926"
    ],
    "correct": 0,
    "answer": "1924",
    "solution": "Put x = −5, y = −7 into 27x³ − 58x²y + 31xy² − 8y³.\n27x³ = 27(−125) = −3375; −58x²y = −58(25)(−7) = 10150.\n31xy² = 31(−5)(49) = −7595; −8y³ = −8(−343) = 2744.\nSum = −3375 + 10150 − 7595 + 2744 = 1924.",
    "exam": "CGL - 17 July 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 28,
    "question": "If x > 0 and x⁴ + 1/x⁴ = 142, what is the value of x⁷ + 1/x⁷?",
    "options": [
      "1561√14",
      "1563√14",
      "1560√14",
      "1562√14"
    ],
    "correct": 0,
    "answer": "1561√14",
    "solution": "x⁴ + 1/x⁴ = 142, so (x² + 1/x²)² = 144 and x² + 1/x² = 12.\n(x + 1/x)² = 12 + 2 = 14, so x + 1/x = √14.\nx³ + 1/x³ = (√14)³ − 3√14 = 14√14 − 3√14 = 11√14.\nx⁷ + 1/x⁷ = (x³ + 1/x³)(x⁴ + 1/x⁴) − (x + 1/x).\n= 11√14 × 142 − √14 = 1562√14 − √14 = 1561√14.",
    "exam": "CGL - 20 July 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 29,
    "question": "If x + y + z = 4 and x² + y² + z² = 12, then find xy + yz + xz.",
    "options": [
      "4",
      "6",
      "7",
      "2"
    ],
    "correct": 3,
    "answer": "2",
    "solution": "(x + y + z)² = x² + y² + z² + 2(xy + yz + zx).\nWith the given values: 16 = 12 + 2(xy + yz + zx).\n2(xy + yz + zx) = 4, so xy + yz + zx = 2.",
    "exam": "CGL - 20 July 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 30,
    "question": "If (5y + 5/y) = 11, then find the value of (y² + 1/y²).",
    "options": [
      "2 21/25",
      "1 21/25",
      "3 21/25",
      "4 21/25"
    ],
    "correct": 0,
    "answer": "2 21/25",
    "solution": "5y + 5/y = 11, so y + 1/y = 11/5.\nSquare: y² + 1/y² + 2 = 121/25.\ny² + 1/y² = 121/25 − 50/25 = 71/25 = 2 21/25.",
    "exam": "CGL - 20 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 31,
    "question": "If (a³ + b³ + c³ − 3abc) = 405, and (a + b + c) = 15, find the value of (a − b)² + (b − c)² + (c − a)².",
    "options": [
      "27",
      "54",
      "18",
      "45"
    ],
    "correct": 1,
    "answer": "54",
    "solution": "Use a³ + b³ + c³ − 3abc = ½(a + b + c)[(a − b)² + (b − c)² + (c − a)²].\n405 = ½ × 15 × S, where S is the sum of squared differences.\nS = 405 × 2/15 = 54.",
    "exam": "CGL - 20 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 32,
    "question": "If x > 0, and x⁴ + 1/x⁴ = 254, what is the value of x⁵ + 1/x⁵?",
    "options": [
      "717√2",
      "723√2",
      "720√2",
      "726√2"
    ],
    "correct": 0,
    "answer": "717√2",
    "solution": "x⁴ + 1/x⁴ = 254, so (x² + 1/x²)² = 256 and x² + 1/x² = 16.\n(x + 1/x)² = 18, so x + 1/x = 3√2.\nx³ + 1/x³ = (3√2)³ − 3(3√2) = 54√2 − 9√2 = 45√2.\nx⁵ + 1/x⁵ = (x² + 1/x²)(x³ + 1/x³) − (x + 1/x).\n= 16 × 45√2 − 3√2 = 720√2 − 3√2 = 717√2.",
    "exam": "CGL - 14 July 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 33,
    "question": "If (x + 1/x) = 2, then x⁷ + 1/x⁷ = ______.",
    "options": [
      "1",
      "2",
      "4",
      "3"
    ],
    "correct": 1,
    "answer": "2",
    "solution": "x + 1/x = 2 gives (x − 1)² = 0, so x = 1.\nThen x⁷ + 1/x⁷ = 1 + 1 = 2.",
    "exam": "CGL - 19 July 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 34,
    "question": "If (a + b + c) = 20, a² + b² + c² = 152, find the value of a³ + b³ + c³ − 3abc",
    "options": [
      "560",
      "640",
      "480",
      "720"
    ],
    "correct": 0,
    "answer": "560",
    "solution": "(a + b + c)² = a² + b² + c² + 2(ab + bc + ca): 400 = 152 + 2(ab + bc + ca).\nab + bc + ca = 248/2 = 124.\na³ + b³ + c³ − 3abc = (a + b + c)(a² + b² + c² − ab − bc − ca).\n= 20 × (152 − 124) = 20 × 28 = 560.",
    "exam": "CGL - 19 July 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 35,
    "question": "If (a + b + c) = 12, and (a² + b² + c²) = 50, find the value of (a³ + b³ + c³ − 3abc).",
    "options": [
      "36",
      "24",
      "42",
      "48"
    ],
    "correct": 0,
    "answer": "36",
    "solution": "(a + b + c)² = a² + b² + c² + 2(ab + bc + ca): 144 = 50 + 2(ab + bc + ca).\nab + bc + ca = 94/2 = 47.\na³ + b³ + c³ − 3abc = (a + b + c)(a² + b² + c² − ab − bc − ca).\n= 12 × (50 − 47) = 36.",
    "exam": "CGL - 19 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 36,
    "question": "If (3y − 3/y) = 5, find the value of (y² + 1/y²).",
    "options": [
      "47/9",
      "49/9",
      "41/9",
      "43/9"
    ],
    "correct": 3,
    "answer": "43/9",
    "solution": "3y − 3/y = 5, so y − 1/y = 5/3.\nSquare: y² + 1/y² − 2 = 25/9.\ny² + 1/y² = 25/9 + 18/9 = 43/9.",
    "exam": "CGL - 19 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 37,
    "question": "If a + b + c = 6 and a² + b² + c² = 14, then what is the value of (a − b)² + (b − c)² + (c − a)²?",
    "options": [
      "-8",
      "8",
      "10",
      "6"
    ],
    "correct": 3,
    "answer": "6",
    "solution": "(a + b + c)² = a² + b² + c² + 2(ab + bc + ca): 36 = 14 + 2(ab + bc + ca), so ab + bc + ca = 11.\n(a − b)² + (b − c)² + (c − a)² = 2(a² + b² + c²) − 2(ab + bc + ca).\n= 28 − 22 = 6.",
    "exam": "CGL - 18 July 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 38,
    "question": "If a + b + c = 7, ab + bc + ca = 11 and abc = −1, then a³ + b³ + c³ is equal to:",
    "options": [
      "101",
      "107",
      "109",
      "111"
    ],
    "correct": 2,
    "answer": "109",
    "solution": "a² + b² + c² = (a + b + c)² − 2(ab + bc + ca) = 49 − 22 = 27.\na³ + b³ + c³ = (a + b + c)(a² + b² + c² − ab − bc − ca) + 3abc.\n= 7 × (27 − 11) + 3 × (−1) = 112 − 3 = 109.",
    "exam": "CGL - 20 July 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 39,
    "question": "If (x − 1/x) = 2√2 and x > 1, what is the value of (x⁶ − 1/x⁶)?",
    "options": [
      "372√6",
      "384√6",
      "396√6",
      "420√6"
    ],
    "correct": 2,
    "answer": "396√6",
    "solution": "x − 1/x = 2√2; cube: x³ − 1/x³ = (2√2)³ + 3(2√2) = 16√2 + 6√2 = 22√2.\n(x + 1/x)² = (x − 1/x)² + 4 = 12, so x + 1/x = 2√3 (x > 1).\nx³ + 1/x³ = (2√3)³ − 3(2√3) = 24√3 − 6√3 = 18√3.\nx⁶ − 1/x⁶ = (x³ + 1/x³)(x³ − 1/x³) = 18√3 × 22√2 = 396√6.",
    "exam": "CGL - 20 July 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 40,
    "question": "If (2y + 2/y) = 7, find the value of (y² + 1/y²).",
    "options": [
      "41/4",
      "45/4",
      "49/4",
      "49/2"
    ],
    "correct": 0,
    "answer": "41/4",
    "solution": "2y + 2/y = 7, so y + 1/y = 7/2.\nSquare: y² + 1/y² + 2 = 49/4.\ny² + 1/y² = 49/4 − 8/4 = 41/4.",
    "exam": "CGL - 20 July 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 41,
    "question": "If p = (√2 + 1)/(√2 − 1) and q = (√2 − 1)/(√2 + 1) then find the value of p²/q + q²/p.",
    "options": [
      "200",
      "196",
      "198",
      "188"
    ],
    "correct": 2,
    "answer": "198",
    "solution": "Rationalise: p = (√2 + 1)/(√2 − 1) = (√2 + 1)² = 3 + 2√2.\nSimilarly q = (√2 − 1)² = 3 − 2√2.\np + q = 6 and pq = 9 − 8 = 1.\np²/q + q²/p = (p³ + q³)/pq = (p + q)³ − 3pq(p + q) over pq.\n= (216 − 18)/1 = 198.",
    "exam": "CGL - 18 July 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 42,
    "question": "If (x + 1/x) = 2√2, and x > 1, what is the value of (x⁶ − 1/x⁶)?",
    "options": [
      "140√2",
      "116√2",
      "144√2",
      "128√2"
    ],
    "correct": 0,
    "answer": "140√2",
    "solution": "Given x + 1/x = 2√2 with x > 1.\nCube: x³ + 1/x³ = (2√2)³ − 3(2√2) = 16√2 − 6√2 = 10√2.\n(x − 1/x)² = (x + 1/x)² − 4 = 8 − 4 = 4, so x − 1/x = 2 (positive since x > 1).\nx³ − 1/x³ = (x − 1/x)³ + 3(x − 1/x) = 8 + 6 = 14.\nx⁶ − 1/x⁶ = (x³ + 1/x³)(x³ − 1/x³) = 10√2 × 14 = 140√2.",
    "exam": "CGL - 19 July 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 43,
    "question": "If (x − 1/x) = 6, and x > 0, find the value of (x² − 1/x²).",
    "options": [
      "12√10",
      "18√10",
      "24√2",
      "24√10"
    ],
    "correct": 0,
    "answer": "12√10",
    "solution": "Given x − 1/x = 6 with x > 0.\nSquare: x² + 1/x² − 2 = 36, so x² + 1/x² = 38.\n(x + 1/x)² = x² + 1/x² + 2 = 40, so x + 1/x = 2√10.\nx² − 1/x² = (x + 1/x)(x − 1/x) = 2√10 × 6 = 12√10.",
    "exam": "CGL - 20 July 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 44,
    "question": "If x + 1/x = 3√2, and x > 1, what is the value of (x⁸ − 1/x⁸)?",
    "options": [
      "24364√7",
      "24384√11",
      "24384√7",
      "12192√7"
    ],
    "correct": 2,
    "answer": "24384√7",
    "solution": "Given x + 1/x = 3√2.\nx⁸ − 1/x⁸ = (x⁴ + 1/x⁴)(x² + 1/x²)(x² − 1/x²).\nx² + 1/x² = (3√2)² − 2 = 16.\nx⁴ + 1/x⁴ = 16² − 2 = 254.\n(x² − 1/x²)² = (x⁴ + 1/x⁴) − 2 = 252, so x² − 1/x² = 6√7.\nx⁸ − 1/x⁸ = 254 × 16 × 6√7 = 24384√7.",
    "exam": "CGL - 20 July 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 45,
    "question": "If x² − 7x + 1 = 0, and 0 < x < 1, what is the value of x² − 1/x²?",
    "options": [
      "21√5",
      "−21√5",
      "28√5",
      "−28√5"
    ],
    "correct": 1,
    "answer": "−21√5",
    "solution": "x² − 7x + 1 = 0; divide by x: x + 1/x = 7.\n(x − 1/x)² = (x + 1/x)² − 4 = 49 − 4 = 45, so x − 1/x = ±3√5.\nSince 0 < x < 1, 1/x > x, so x − 1/x = −3√5.\nx² − 1/x² = (x + 1/x)(x − 1/x) = 7 × (−3√5) = −21√5.",
    "exam": "CGL - 19 July 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 46,
    "question": "What is the value of (1/a − 1/b − 1/c) if, (2a − 5)/a − (4b − 5)/b + (6c + 5)/c = 0?",
    "options": [
      "4/5",
      "−8/5",
      "2/5",
      "−12/5"
    ],
    "correct": 0,
    "answer": "4/5",
    "solution": "Split each fraction: (2a − 5)/a = 2 − 5/a, (4b − 5)/b = 4 − 5/b, (6c + 5)/c = 6 + 5/c.\nSo (2 − 5/a) − (4 − 5/b) + (6 + 5/c) = 0.\n4 − 5/a + 5/b + 5/c = 0, i.e. 5/a − 5/b − 5/c = 4.\nDivide by 5: 1/a − 1/b − 1/c = 4/5.",
    "exam": "CGL - 21 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 47,
    "question": "If (x + 1/x) = 2√2, what is the value of (x⁶ + 1/x⁶)?",
    "options": [
      "1030",
      "960",
      "1000",
      "198"
    ],
    "correct": 3,
    "answer": "198",
    "solution": "Given x + 1/x = 2√2.\nSquare: x² + 1/x² = 8 − 2 = 6.\nCube that: (x² + 1/x²)³ = x⁶ + 1/x⁶ + 3(x² + 1/x²).\n216 = x⁶ + 1/x⁶ + 18.\nx⁶ + 1/x⁶ = 198.",
    "exam": "CGL - 21 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 48,
    "question": "What is the value of (27x³ + 58x²y + 31xy² + 8y³), when x = 5 and y = −7?",
    "options": [
      "1924",
      "-1926",
      "-1924",
      "1926"
    ],
    "correct": 2,
    "answer": "-1924",
    "solution": "Substitute x = 5, y = −7 in 27x³ + 58x²y + 31xy² + 8y³.\n27 × 125 = 3375.\n58 × 25 × (−7) = −10150.\n31 × 5 × 49 = 7595.\n8 × (−343) = −2744.\nTotal = 3375 − 10150 + 7595 − 2744 = −1924.",
    "exam": "CGL - 21 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 49,
    "question": "If x + y = 7 and xy = 19, then calculate the value of x² + y².",
    "options": [
      "17",
      "12",
      "11",
      "19"
    ],
    "correct": 2,
    "answer": "11",
    "solution": "Given x + y = 7 and xy = 19.\nx² + y² = (x + y)² − 2xy.\n= 49 − 38 = 11.",
    "exam": "CGL - 21 July 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 50,
    "question": "Simplify the given expression. (a − 2b)(b − 3a) + (a + b)(a − 3b) − (b − 3a)(4a − 5b)",
    "options": [
      "8a² − 10ab",
      "8a² + 10ab",
      "10a² − 14ab",
      "10a² − 4ab"
    ],
    "correct": 2,
    "answer": "10a² − 14ab",
    "solution": "(a − 2b)(b − 3a) = −3a² + 7ab − 2b².\n(a + b)(a − 3b) = a² − 2ab − 3b².\n(b − 3a)(4a − 5b) = −12a² + 19ab − 5b².\nFirst + second − third = (−3a² + a² + 12a²) + (7ab − 2ab − 19ab) + (−2b² − 3b² + 5b²).\n= 10a² − 14ab.",
    "exam": "CGL - 21 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 51,
    "question": "If (a + b + c) = 12, and (ab + bc + ca) = 47, find the value of (a³ + b³ + c³ − 3abc).",
    "options": [
      "24",
      "36",
      "48",
      "42"
    ],
    "correct": 1,
    "answer": "36",
    "solution": "Given a + b + c = 12 and ab + bc + ca = 47.\na² + b² + c² = (a + b + c)² − 2(ab + bc + ca) = 144 − 94 = 50.\na³ + b³ + c³ − 3abc = (a + b + c)(a² + b² + c² − ab − bc − ca).\n= 12 × (50 − 47) = 36.",
    "exam": "CGL - 21 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 52,
    "question": "If (a − 2b) = 8 and 2ab = 9, then find the value of (a + 2b).",
    "options": [
      "6",
      "8",
      "10",
      "12"
    ],
    "correct": 2,
    "answer": "10",
    "solution": "Given a − 2b = 8 and 2ab = 9, so ab = 9/2.\n(a + 2b)² = (a − 2b)² + 8ab.\n= 64 + 8 × 9/2 = 64 + 36 = 100.\na + 2b = 10.",
    "exam": "CHSL Tier II - 2 Nov 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 53,
    "question": "If x = (3/2)² × (2/3)^(−4), find the value of x^(−2).",
    "options": [
      "(3/2)^12",
      "(2/3)^6",
      "(3/2)^6",
      "(2/3)^12"
    ],
    "correct": 3,
    "answer": "(2/3)^12",
    "solution": "(2/3)^−4 = (3/2)⁴.\nx = (3/2)² × (3/2)⁴ = (3/2)⁶.\nx^−2 = (3/2)^−12 = (2/3)^12.",
    "exam": "CHSL Tier II - 2 Nov 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 54,
    "question": "If √(a/b) = 8/3 − √(b/a) and a − b = 10, then the value of ab is:",
    "options": [
      "32 1/7",
      "32 3/7",
      "32 4/7",
      "32 2/7"
    ],
    "correct": 0,
    "answer": "32 1/7",
    "solution": "Given √(a/b) = 8/3 − √(b/a), so √(a/b) + √(b/a) = 8/3; also a − b = 10.\nSquare: a/b + b/a + 2 = 64/9, so (a² + b²)/ab = 46/9.\nFrom (a − b)² = 100: a² + b² = 100 + 2ab.\n9(100 + 2ab) = 46ab, so 900 = 28ab.\nab = 900/28 = 225/7 = 32 1/7.",
    "exam": "CHSL - 04 Aug 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 55,
    "question": "If (a − b) = 9, and (a³ − b³) = 4401, find the value of ab.",
    "options": [
      "190",
      "112",
      "162",
      "136"
    ],
    "correct": 3,
    "answer": "136",
    "solution": "Given a − b = 9 and a³ − b³ = 4401.\nUse (a − b)³ = a³ − b³ − 3ab(a − b).\n729 = 4401 − 27ab.\n27ab = 3672, so ab = 136.",
    "exam": "CHSL - 02 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 56,
    "question": "If (a + 1/a) = 6, then what is the value of (3/4)(a² + 1/a²)?",
    "options": [
      "22.5",
      "34",
      "25.5",
      "36"
    ],
    "correct": 2,
    "answer": "25.5",
    "solution": "Given a + 1/a = 6.\nSquare: a² + 1/a² + 2 = 36, so a² + 1/a² = 34.\nRequired value = (3/4)(a² + 1/a²) = (3/4) × 34.\n= 51/2 = 25.5.",
    "exam": "CHSL - 02 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 57,
    "question": "If (x + 1/x) = 5√2, and X > 1, what is the value of (x⁶ − 1/x⁶)?",
    "options": [
      "22970√23",
      "23030√23",
      "23060√23",
      "22960√23"
    ],
    "correct": 1,
    "answer": "23030√23",
    "solution": "Given x + 1/x = 5√2.\n(x − 1/x)² = 50 − 4 = 46, so x − 1/x = √46.\nx³ + 1/x³ = (5√2)³ − 3(5√2) = 250√2 − 15√2 = 235√2.\nx³ − 1/x³ = (√46)³ + 3√46 = 46√46 + 3√46 = 49√46.\nx⁶ − 1/x⁶ = 235√2 × 49√46 = 11515√92 = 11515 × 2√23 = 23030√23.",
    "exam": "CHSL - 02 Aug 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 58,
    "question": "If 2x + 2/x = 5, then the value of (x³ + 1/x³ + 2) will be:",
    "options": [
      "81/11",
      "81/7",
      "71/8",
      "81/8"
    ],
    "correct": 3,
    "answer": "81/8",
    "solution": "Given 2x + 2/x = 5, so x + 1/x = 5/2.\nx³ + 1/x³ = (5/2)³ − 3(5/2) = 125/8 − 60/8 = 65/8.\nx³ + 1/x³ + 2 = 65/8 + 16/8 = 81/8.",
    "exam": "CHSL - 02 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 59,
    "question": "If x + 1/x = 7, Then the value of x² + 1/x² is:",
    "options": [
      "49",
      "51",
      "47",
      "5"
    ],
    "correct": 2,
    "answer": "47",
    "solution": "Given x + 1/x = 7.\nSquare: x² + 1/x² + 2 = 49.\nx² + 1/x² = 47.",
    "exam": "CHSL - 02 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 60,
    "question": "If 5x + 3y = 15 and 2xy = 6 then the value of 5x − 3y is:",
    "options": [
      "3√3",
      "3√5",
      "3√2",
      "3√4"
    ],
    "correct": 1,
    "answer": "3√5",
    "solution": "Given 5x + 3y = 15 and 2xy = 6, so xy = 3.\n(5x − 3y)² = (5x + 3y)² − 60xy.\n= 225 − 180 = 45.\n5x − 3y = √45 = 3√5.",
    "exam": "CHSL - 02 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 61,
    "question": "If a = 1/(a − √6) (a > 0), then the value of (a + 1/a) is:",
    "options": [
      "√6",
      "√10",
      "√15",
      "√7"
    ],
    "correct": 1,
    "answer": "√10",
    "solution": "a = 1/(a − √6) gives a − √6 = 1/a, so a − 1/a = √6.\nSquare: a² + 1/a² − 2 = 6, so a² + 1/a² = 8.\n(a + 1/a)² = 8 + 2 = 10.\nSince a > 0, a + 1/a = √10.",
    "exam": "CHSL - 02 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 62,
    "question": "If x = 1/(x − 5) (x > 0), then the value of x + 1/x is:",
    "options": [
      "√41",
      "√29",
      "√23",
      "√43"
    ],
    "correct": 1,
    "answer": "√29",
    "solution": "x = 1/(x − 5) gives x − 5 = 1/x, so x − 1/x = 5.\nSquare: x² + 1/x² = 25 + 2 = 27.\n(x + 1/x)² = 27 + 2 = 29.\nSince x > 0, x + 1/x = √29.",
    "exam": "CHSL - 02 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 63,
    "question": "Find the value of the expression (x² − 1)/(x − 1) − (x² − 9)/(x − 3)",
    "options": [
      "1",
      "-2",
      "-1",
      "2"
    ],
    "correct": 1,
    "answer": "-2",
    "solution": "(x² − 1)/(x − 1) = (x + 1)(x − 1)/(x − 1) = x + 1.\n(x² − 9)/(x − 3) = (x + 3)(x − 3)/(x − 3) = x + 3.\nDifference = (x + 1) − (x + 3) = −2.",
    "exam": "CHSL - 02 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 64,
    "question": "Simplify the given expression. 4[(17)³ − (7)³]/[(17)² + (7)² + 119]",
    "options": [
      "40",
      "50",
      "60",
      "30"
    ],
    "correct": 0,
    "answer": "40",
    "solution": "Use a³ − b³ = (a − b)(a² + ab + b²) with a = 17, b = 7.\nNote 17 × 7 = 119, so the denominator 17² + 7² + 119 equals a² + b² + ab.\n4(17³ − 7³)/(17² + 7² + 119) = 4(17 − 7).\n= 4 × 10 = 40.",
    "exam": "CHSL - 02 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 65,
    "question": "If √(a/b) = 8/3 + √(b/a) and (a + b) = 30, then what is the value of ab?",
    "options": [
      "64",
      "28",
      "81",
      "36"
    ],
    "correct": 2,
    "answer": "81",
    "solution": "From the given relation, √(a/b) − √(b/a) = 8/3, and a + b = 30.\nSquare: a/b + b/a − 2 = 64/9, so (a² + b²)/ab = 82/9.\nSo a² + b² = 82ab/9.\n(a + b)² = 900 gives 82ab/9 + 2ab = 900, i.e. 100ab/9 = 900.\nab = 81.",
    "exam": "CHSL - 03 Aug 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 66,
    "question": "If a² + 1/a² = 7/3, then what is the value of a³ − 1/a³?",
    "options": [
      "5/(3√3)",
      "10/(3√3)",
      "7/(3√3)",
      "8/(3√3)"
    ],
    "correct": 1,
    "answer": "10/(3√3)",
    "solution": "Given a² + 1/a² = 7/3.\n(a − 1/a)² = 7/3 − 2 = 1/3, so a − 1/a = 1/√3.\na³ − 1/a³ = (a − 1/a)³ + 3(a − 1/a).\n= 1/(3√3) + 3/√3 = 1/(3√3) + 9/(3√3).\n= 10/(3√3).",
    "exam": "CHSL - 03 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 67,
    "question": "If a + b = 10 and a² + b² = 58, find the value of ab.",
    "options": [
      "24",
      "27",
      "30",
      "21"
    ],
    "correct": 3,
    "answer": "21",
    "solution": "Given a + b = 10 and a² + b² = 58.\n(a + b)² = a² + b² + 2ab gives 100 = 58 + 2ab.\n2ab = 42, so ab = 21.",
    "exam": "CHSL - 03 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 68,
    "question": "If (y + 1/y) = 8, find the value of (y² + 1/y²).",
    "options": [
      "64",
      "66",
      "62",
      "60"
    ],
    "correct": 2,
    "answer": "62",
    "solution": "Given y + 1/y = 8.\nSquare: y² + 1/y² + 2 = 64.\ny² + 1/y² = 62.",
    "exam": "CHSL - 03 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 69,
    "question": "If (a + b + c) ≠ 0, then (a + b + c)(a² + b² + c² − ab − bc − ca) is equal to:",
    "options": [
      "a³ + b³ − c³ − 3abc",
      "a³ − b³ + c³ − 3abc",
      "a³ + b³ + c³ − 3abc",
      "a³ + b³ + c³ + 3abc"
    ],
    "correct": 2,
    "answer": "a³ + b³ + c³ − 3abc",
    "solution": "(a + b + c)(a² + b² + c² − ab − bc − ca) is the standard factorisation of a³ + b³ + c³ − 3abc.\nCheck with a = b = c = 1: the product is 3 × (3 − 3) = 0.\nOption 3 gives 1 + 1 + 1 − 3 = 0 as well.\nSo the expression equals a³ + b³ + c³ − 3abc.",
    "exam": "CHSL - 03 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 70,
    "question": "If x³ = 270 + y³ and x = (6 + y), then what is the value of (x + y)? (given that x > 0 and y > 0)",
    "options": [
      "2√3",
      "√3",
      "4√3",
      "4√2"
    ],
    "correct": 2,
    "answer": "4√3",
    "solution": "From x³ = 270 + y³: x³ − y³ = 270. From x = 6 + y: x − y = 6.\n(x − y)³ = x³ − y³ − 3xy(x − y): 216 = 270 − 18xy.\nxy = 54/18 = 3.\n(x + y)² = (x − y)² + 4xy = 36 + 12 = 48.\nx + y = √48 = 4√3.",
    "exam": "CHSL - 03 Aug 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 71,
    "question": "If 2a + 3b = 14 and 2a − 3b = 10, then find the value of 'ab'.",
    "options": [
      "5",
      "3",
      "4",
      "2"
    ],
    "correct": 2,
    "answer": "4",
    "solution": "2a + 3b = 14 and 2a − 3b = 10.\nAdd: 4a = 24, so a = 6.\nThen 12 + 3b = 14, so b = 2/3.\nab = 6 × 2/3 = 4.",
    "exam": "CHSL - 03 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 72,
    "question": "If p + q + r = 0, then what is the simplified value of the expression (p²/(p² − qr) + q²/(q² − pr) + r²/(r² − pq))",
    "options": [
      "0",
      "2",
      "1",
      "-1"
    ],
    "correct": 1,
    "answer": "2",
    "solution": "p + q + r = 0, so any values meeting this condition give the same result; take p = 0, q = 1, r = −1.\np²/(p² − qr) = 0/(0 + 1) = 0.\nq²/(q² − pr) = 1/(1 − 0) = 1.\nr²/(r² − pq) = 1/(1 − 0) = 1.\nSum = 0 + 1 + 1 = 2.",
    "exam": "CHSL - 03 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 73,
    "question": "If (z + 1/z) = 4, then what will be the value of (1/2)(z² + 1/z²)?",
    "options": [
      "14",
      "16",
      "7",
      "8"
    ],
    "correct": 2,
    "answer": "7",
    "solution": "Given z + 1/z = 4.\nSquare: z² + 1/z² + 2 = 16, so z² + 1/z² = 14.\n(1/2)(z² + 1/z²) = 14/2 = 7.",
    "exam": "CHSL - 03 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 74,
    "question": "If 2x + 3y = 9, and xy = 3, what is 8x³ + 27y³?",
    "options": [
      "235",
      "244",
      "243",
      "234"
    ],
    "correct": 2,
    "answer": "243",
    "solution": "Given 2x + 3y = 9 and xy = 3.\nCube: (2x + 3y)³ = 8x³ + 27y³ + 3(2x)(3y)(2x + 3y) = 8x³ + 27y³ + 18xy(2x + 3y).\n729 = 8x³ + 27y³ + 18 × 3 × 9 = 8x³ + 27y³ + 486.\n8x³ + 27y³ = 243.",
    "exam": "CHSL - 03 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 75,
    "question": "Which of the following is an identity?",
    "options": [
      "(a − b)² = a² − b²",
      "(a + b)² = a² + b² + 2ab",
      "(a + b)² = a² + b²",
      "(a − b)² = a² − b² − 2ab"
    ],
    "correct": 1,
    "answer": "(a + b)² = a² + b² + 2ab",
    "solution": "An identity must hold for all values of a and b.\nExpanding (a + b)(a + b) gives a² + 2ab + b².\nSo (a + b)² = a² + b² + 2ab is an identity (similarly (a − b)² = a² + b² − 2ab).\nOnly option 2 states a true identity.",
    "exam": "CHSL - 04 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 76,
    "question": "If x + 2/x = 1, then the value of (x² + 7x + 2)/(x² + 13x + 2) is:",
    "options": [
      "5/7",
      "3/7",
      "4/7",
      "2/7"
    ],
    "correct": 2,
    "answer": "4/7",
    "solution": "Given x + 2/x = 1.\nDivide numerator and denominator by x: (x² + 7x + 2)/(x² + 13x + 2) = (x + 2/x + 7)/(x + 2/x + 13).\n= (1 + 7)/(1 + 13) = 8/14.\n= 4/7.",
    "exam": "CHSL - 04 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 77,
    "question": "Find the value of (a³ + b³ + c³ − 3abc), where a = 335, b = 215 and c = 180.",
    "options": [
      "14472250",
      "15421320",
      "14502230",
      "15452630"
    ],
    "correct": 0,
    "answer": "14472250",
    "solution": "Use a³ + b³ + c³ − 3abc = (a + b + c)(a² + b² + c² − ab − bc − ca) with a = 335, b = 215, c = 180.\na + b + c = 730.\na² + b² + c² = 112225 + 46225 + 32400 = 190850.\nab + bc + ca = 72025 + 38700 + 60300 = 171025.\nValue = 730 × (190850 − 171025) = 730 × 19825 = 14472250.",
    "exam": "CHSL - 04 Aug 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 78,
    "question": "If (x + 1/x) = 7 and x > 1, what is the value of (x³ + 1/x³)?",
    "options": [
      "300",
      "325",
      "320",
      "322"
    ],
    "correct": 3,
    "answer": "322",
    "solution": "Given x + 1/x = 7.\nCube: x³ + 1/x³ + 3(x + 1/x) = 343.\nx³ + 1/x³ = 343 − 21 = 322.",
    "exam": "CHSL - 04 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 79,
    "question": "If (y − 1/y) = 9, find the value of (y³ − 1/y³).",
    "options": [
      "766",
      "756",
      "702",
      "729"
    ],
    "correct": 1,
    "answer": "756",
    "solution": "Given y − 1/y = 9.\nUse a³ − b³ = (a − b)³ + 3ab(a − b) with a = y, b = 1/y (so ab = 1).\ny³ − 1/y³ = 9³ + 3 × 9.\n= 729 + 27 = 756.",
    "exam": "CHSL - 04 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 80,
    "question": "Simplify the following expression. [(a² + b² − c²)² − (a² − b² + c²)²]/(b² − c²)",
    "options": [
      "3a²",
      "4a²",
      "5a²",
      "2a²"
    ],
    "correct": 1,
    "answer": "4a²",
    "solution": "Numerator is a difference of squares: [(a² + b² − c²) − (a² − b² + c²)][(a² + b² − c²) + (a² − b² + c²)].\nFirst bracket = 2b² − 2c²; second bracket = 2a².\nNumerator = 4a²(b² − c²).\nDivide by (b² − c²): result = 4a².",
    "exam": "CHSL - 4 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 81,
    "question": "If 2x + 3y = 4 and 4x² + 9y² = 64, then what is the value of 8x³ + 27y³.",
    "options": [
      "253",
      "235",
      "352",
      "325"
    ],
    "correct": 2,
    "answer": "352",
    "solution": "Given 2x + 3y = 4 and 4x² + 9y² = 64.\n(2x + 3y)² = 4x² + 9y² + 12xy gives 16 = 64 + 12xy, so xy = −4.\n8x³ + 27y³ = (2x + 3y)(4x² − 6xy + 9y²).\n= 4 × (64 − 6 × (−4)) = 4 × 88 = 352.",
    "exam": "CHSL - 4 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 82,
    "question": "Simplify the given expression. (1 + x)³ + (1 − x)³ + (−2)³",
    "options": [
      "6(1 − x²)",
      "−3(1 − x²)",
      "−6(1 − x²)",
      "3(1 − x²)"
    ],
    "correct": 2,
    "answer": "−6(1 − x²)",
    "solution": "Expand (1 + x)³ = 1 + 3x + 3x² + x³.\nExpand (1 − x)³ = 1 − 3x + 3x² − x³.\nAdding them: 2 + 6x²; then subtract 8 as in the expression.\n2 + 6x² − 8 = 6x² − 6.\n= −6(1 − x²).",
    "exam": "CPO - 04 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 83,
    "question": "The value of [a² − (b − c)²]/[(a + c)² − b²] + [b² − (a − c)²]/[(a + b)² − c²] + [c² − (a − b)²]/[(b + c)² − a²] is:",
    "options": [
      "1",
      "2",
      "-1",
      "3"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "The value does not depend on the particular a, b, c, so take a = b = c.\nEach term becomes a²/(4a² − a²) = a²/(3a²) = 1/3.\nSum of three terms = 1/3 + 1/3 + 1/3.\n= 1.",
    "exam": "CPO - 04 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 84,
    "question": "Simplify the given expression. (1 − x)² − (1 + x)²",
    "options": [
      "8x",
      "−4x",
      "−(2 + 8x²)",
      "2 + 8x²"
    ],
    "correct": 1,
    "answer": "−4x",
    "solution": "(1 − x)² = 1 − 2x + x².\n(1 + x)² = 1 + 2x + x².\n(1 − x)² − (1 + x)² = −2x − 2x.\n= −4x.",
    "exam": "CPO - 05 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 85,
    "question": "If x/(4y) = 3/4, then the value of (2x + 3y)/(x − 2y) is:",
    "options": [
      "7",
      "9",
      "6",
      "8"
    ],
    "correct": 1,
    "answer": "9",
    "solution": "x/(4y) = 3/4 gives x = 3y.\n2x + 3y = 6y + 3y = 9y.\nx − 2y = 3y − 2y = y.\n(2x + 3y)/(x − 2y) = 9y/y = 9.",
    "exam": "CPO - 05 Oct 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 86,
    "question": "If a + b + c = 5 and ab + bc + ca = 7, then the value of a³ + b³ + c³ − 3abc is :",
    "options": [
      "15",
      "20",
      "25",
      "30"
    ],
    "correct": 1,
    "answer": "20",
    "solution": "Given a + b + c = 5 and ab + bc + ca = 7.\na² + b² + c² = 25 − 2 × 7 = 11.\na³ + b³ + c³ − 3abc = (a + b + c)(a² + b² + c² − ab − bc − ca).\n= 5 × (11 − 7) = 20.",
    "exam": "CPO - 05 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 87,
    "question": "If a − 1/a = 4, then the value of a + 1/a is:",
    "options": [
      "5√5",
      "4√5",
      "2√5",
      "3√5"
    ],
    "correct": 2,
    "answer": "2√5",
    "solution": "Given a − 1/a = 4.\nSquare: a² + 1/a² − 2 = 16, so a² + 1/a² = 18.\n(a + 1/a)² = 18 + 2 = 20.\na + 1/a = √20 = 2√5.",
    "exam": "CPO - 05 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 88,
    "question": "If x(5 − 2/x) = 5/x, then the value of x² + 1/x² is:",
    "options": [
      "54/25",
      "53/28",
      "53/27",
      "54/23"
    ],
    "correct": 0,
    "answer": "54/25",
    "solution": "x(5 − 2/x) = 5/x gives 5x − 2 = 5/x.\nSo 5x − 5/x = 2, i.e. x − 1/x = 2/5.\nSquare: x² + 1/x² − 2 = 4/25.\nx² + 1/x² = 4/25 + 2 = 54/25.",
    "exam": "CPO - 03 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 89,
    "question": "If x² + y² + z² = xy + yz + zx and x = 1, then find the value of (10x⁴ + 5y⁴ + 7z⁴)/(13x²y² + 6y²z² + 3z²x²)",
    "options": [
      "2",
      "0",
      "-1",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "x² + y² + z² = xy + yz + zx means (1/2)[(x − y)² + (y − z)² + (z − x)²] = 0, so x = y = z.\nTake x = y = z = 1.\nNumerator 10x⁴ + 5y⁴ + 7z⁴ = 22.\nDenominator 13x²y² + 6y²z² + 3z²x² = 22.\nValue = 22/22 = 1.",
    "exam": "CGL - 05 Dec 2022 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 90,
    "question": "Simplify x + 3(y + x − 2) − (x + y).",
    "options": [
      "x + 2y − 6",
      "2x + y − 6",
      "2x + 3y − 6",
      "3x + 2y − 6"
    ],
    "correct": 3,
    "answer": "3x + 2y − 6",
    "solution": "Expand: x + 3(y + x − 2) − (x + y) = x + 3y + 3x − 6 − x − y.\nCollect x terms: x + 3x − x = 3x.\nCollect y terms: 3y − y = 2y.\nResult = 3x + 2y − 6.",
    "exam": "CGL - 02 Dec 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 91,
    "question": "If (4x − 7y) = 11 and xy = 8, what is the value of 16x² + 49y², given that x and y are positive numbers?",
    "options": [
      "596",
      "484",
      "569",
      "448"
    ],
    "correct": 2,
    "answer": "569",
    "solution": "Given 4x − 7y = 11 and xy = 8.\n(4x − 7y)² = 16x² + 49y² − 56xy.\n121 = 16x² + 49y² − 448.\n16x² + 49y² = 569.",
    "exam": "CGL - 06 Dec 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 92,
    "question": "What is the value of: (k − 1/k)(k² + 1/k²)(k⁴ + 1/k⁴)(k⁸ + 1/k⁸)(k¹⁶ + 1/k¹⁶)(k³² + 1/k³²)",
    "options": [
      "(k⁶⁴ − 1/k⁶⁴)/(k + 1/k)",
      "(k³² − 1/k³²)/(k − 1/k)",
      "(k³² − 1/k³²)/(k + 1/k)",
      "(k³² + 1/k³²)/(k + 1/k)"
    ],
    "correct": 0,
    "answer": "(k⁶⁴ − 1/k⁶⁴)/(k + 1/k)",
    "solution": "Multiply and divide the product by (k + 1/k).\n(k − 1/k)(k + 1/k) = k² − 1/k².\n(k² − 1/k²)(k² + 1/k²) = k⁴ − 1/k⁴.\nRepeating with (k⁴ + 1/k⁴), (k⁸ + 1/k⁸), (k¹⁶ + 1/k¹⁶), (k³² + 1/k³²) doubles the power each time.\nFinal numerator = k⁶⁴ − 1/k⁶⁴, so the product = (k⁶⁴ − 1/k⁶⁴)/(k + 1/k).",
    "exam": "CGL - 06 Dec 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 93,
    "question": "If 2√2x³ − 3√3y³ = (√2x − √3y)(Ax² − Bxy + Cy²), then the value of √(A² + B² + C²) is:",
    "options": [
      "√19",
      "√11",
      "√17",
      "√21"
    ],
    "correct": 0,
    "answer": "√19",
    "solution": "2√2x³ − 3√3y³ = (√2x)³ − (√3y)³.\nUse a³ − b³ = (a − b)(a² + ab + b²) with a = √2x, b = √3y.\nSecond factor = 2x² + √6xy + 3y², matched with Ax² − Bxy + Cy².\nA = 2, −B = √6 so B = −√6 and B² = 6, C = 3.\n√(A² + B² + C²) = √(4 + 6 + 9) = √19.",
    "exam": "CGL - 18 April 2022 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 94,
    "question": "If x² + 1/x² = 18, x > 0, then find the vale of x³ + 1/x³.",
    "options": [
      "46√5",
      "34√5",
      "52",
      "17√5"
    ],
    "correct": 1,
    "answer": "34√5",
    "solution": "Given x² + 1/x² = 18.\n(x + 1/x)² = x² + 1/x² + 2 = 18 + 2 = 20, so x + 1/x = 2√5.\nx³ + 1/x³ = (x + 1/x)³ − 3(x + 1/x).\n= (2√5)³ − 3(2√5) = 40√5 − 6√5 = 34√5.",
    "exam": "CGL - 20 April 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 95,
    "question": "If a² + b² = 65 and ab = 8, a > b > 0, then find the value of a² − b².",
    "options": [
      "63",
      "60",
      "65",
      "72"
    ],
    "correct": 0,
    "answer": "63",
    "solution": "Given a² + b² = 65 and ab = 8.\n(a + b)² = 65 + 2(8) = 81, so a + b = 9.\n(a − b)² = 65 − 2(8) = 49, so a − b = 7.\na² − b² = (a + b)(a − b) = 9 × 7 = 63.",
    "exam": "CGL - 21 April 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 96,
    "question": "If x + 1/x = 1, then the value of x¹² + x⁹ + x⁶ + x³ + 1 is ______",
    "options": [
      "1",
      "-1",
      "0",
      "-2"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "x + 1/x = 1 gives x² − x + 1 = 0.\nMultiply by (x + 1): x³ + 1 = 0, so x³ = −1.\nx^12 + x^9 + x^6 + x³ + 1 = (x³)⁴ + (x³)³ + (x³)² + x³ + 1.\n= 1 − 1 + 1 − 1 + 1 = 1.",
    "exam": "CGL - 06 Dec 2022 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 97,
    "question": "If a + b − c = 5 and ab − bc − ac = 10, then find the value of a² + b² + c².",
    "options": [
      "40",
      "45",
      "5",
      "15"
    ],
    "correct": 2,
    "answer": "5",
    "solution": "Use (a + b − c)² = a² + b² + c² + 2(ab − bc − ca).\nGiven (a + b − c)² = 25 and ab − bc − ca = 10.\n25 = a² + b² + c² + 20.\na² + b² + c² = 5.",
    "exam": "CGL - 18 April 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 98,
    "question": "If x² − 5x − 1 = 0, what is the value of (x⁶ − x⁴ + x² − 1)/x³?",
    "options": [
      "145",
      "140",
      "130",
      "135"
    ],
    "correct": 3,
    "answer": "135",
    "solution": "x² − 5x − 1 = 0; divide by x: x − 1/x = 5.\n(x⁶ − x⁴ + x² − 1)/x³ = x³ − x + 1/x − 1/x³ = (x³ − 1/x³) − (x − 1/x).\nx³ − 1/x³ = (x − 1/x)³ + 3(x − 1/x) = 125 + 15 = 140.\nRequired value = 140 − 5 = 135.",
    "exam": "CGL - 19 April 2022 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 99,
    "question": "If a² + b² + 49c² + 18 = 2(b − 28c − a), then the value of (a − b − 7c) is:",
    "options": [
      "4",
      "3",
      "2",
      "1"
    ],
    "correct": 2,
    "answer": "2",
    "solution": "Move all terms to one side: a² + 2a + 1 + b² − 2b + 1 + 49c² + 56c + 16 = 0.\nSo (a + 1)² + (b − 1)² + (7c + 4)² = 0.\nEach square must be 0: a = −1, b = 1, c = −4/7.\na − b − 7c = −1 − 1 + 4 = 2.",
    "exam": "CGL - 18 April 2022 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 100,
    "question": "If x + 1/x = 4, then find the value of x⁵ + x⁻⁵.",
    "options": [
      "726",
      "728",
      "724",
      "734"
    ],
    "correct": 2,
    "answer": "724",
    "solution": "Given x + 1/x = 4.\nx² + 1/x² = 4² − 2 = 14.\nx³ + 1/x³ = 4³ − 3 × 4 = 52.\nx⁵ + 1/x⁵ = (x² + 1/x²)(x³ + 1/x³) − (x + 1/x).\n= 14 × 52 − 4 = 728 − 4 = 724.",
    "exam": "CGL - 01 Dec 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 101,
    "question": "k is a negative number such that k + k⁻¹ = −2, then what is the value of (k² + 4k − 2)/(k² + k − 5)?",
    "options": [
      "7",
      "1",
      "-7",
      "-1"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "k + 1/k = −2 gives k² + 2k + 1 = 0, i.e. (k + 1)² = 0.\nSo k = −1.\nNumerator k² + 4k − 2 = 1 − 4 − 2 = −5.\nDenominator k² + k − 5 = 1 − 1 − 5 = −5.\nValue = −5/−5 = 1.",
    "exam": "CGL - 01 Dec 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 102,
    "question": "Simplify x⁹ × x⁵ × x⁻⁴ × x⁰ × x⁻⁶",
    "options": [
      "x⁴",
      "x⁻⁴",
      "x⁻⁶",
      "x⁶"
    ],
    "correct": 0,
    "answer": "x⁴",
    "solution": "When multiplying powers of the same base, add the exponents.\nx⁹ × x⁵ × x^(−4) × x⁰ × x^(−6) = x^(9 + 5 − 4 + 0 − 6).\n= x⁴.",
    "exam": "CGL - 01 Dec 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 103,
    "question": "If a + b = 11 and ab = 35, then what is the value of (a⁴ + b⁴)?",
    "options": [
      "151",
      "261",
      "124",
      "102"
    ],
    "correct": 0,
    "answer": "151",
    "solution": "Given a + b = 11 and ab = 35.\na² + b² = 11² − 2 × 35 = 121 − 70 = 51.\na⁴ + b⁴ = (a² + b²)² − 2(ab)².\n= 51² − 2 × 35² = 2601 − 2450 = 151.",
    "exam": "CGL - 01 Dec 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 104,
    "question": "If x + y = 36, then find (x − 27)³ + (y − 9)³.",
    "options": [
      "1",
      "81",
      "2y",
      "0"
    ],
    "correct": 3,
    "answer": "0",
    "solution": "x + y = 36 can be written as (x − 27) + (y − 9) = 0.\nIf p + q = 0 then p³ + q³ = 0.\nSo (x − 27)³ + (y − 9)³ = 0.",
    "exam": "CGL - 01 Dec 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 105,
    "question": "If x, y, z are the three factors of a³ − 7a − 6, then value of x + y + z will be",
    "options": [
      "a",
      "4a",
      "3a",
      "2a"
    ],
    "correct": 2,
    "answer": "3a",
    "solution": "a³ − 7a − 6 = a(a² − 1) − 6(a + 1).\n= (a + 1)[a(a − 1) − 6] = (a + 1)(a² − a − 6).\n= (a + 1)(a − 3)(a + 2).\nSum of the factors = (a + 1) + (a − 3) + (a + 2) = 3a.",
    "exam": "CGL - 01 Dec 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 106,
    "question": "If x² − 5x + 1 = 0, then find the value of (x⁶ + x⁴ + x² + 1)/(5x³).",
    "options": [
      "30",
      "25",
      "23",
      "28"
    ],
    "correct": 2,
    "answer": "23",
    "solution": "x² − 5x + 1 = 0; divide by x: x + 1/x = 5.\nx³ + 1/x³ = 5³ − 3 × 5 = 110.\n(x⁶ + x⁴ + x² + 1)/(5x³) = (1/5)(x³ + x + 1/x + 1/x³).\n= (1/5)(110 + 5) = 115/5 = 23.",
    "exam": "CGL - 01 Dec 2022 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 107,
    "question": "Simplify (x² + 2x + y²)/(x³ − 5x²) if x + y²/x = 5",
    "options": [
      "5/y²",
      "7/y²",
      "−5/y²",
      "−7/y²"
    ],
    "correct": 3,
    "answer": "−7/y²",
    "solution": "Given x + y²/x = 5, so x² + y² = 5x, i.e. x² − 5x = −y².\nNumerator x² + 2x + y² = x(x + 2 + y²/x) = x(5 + 2) = 7x.\nDenominator x³ − 5x² = x(x² − 5x) = x(−y²).\nValue = 7x/(−xy²) = −7/y².",
    "exam": "CGL - 02 Dec 2022 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 108,
    "question": "If a + b = 5 and ab = 6, then find 3(a² + b²).",
    "options": [
      "39",
      "48",
      "26",
      "13"
    ],
    "correct": 0,
    "answer": "39",
    "solution": "Given a + b = 5 and ab = 6.\na² + b² = (a + b)² − 2ab = 25 − 12 = 13.\n3(a² + b²) = 3 × 13 = 39.",
    "exam": "CGL - 02 Dec 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 109,
    "question": "The value of (428×428×428 + 348×348×348)/(428×428 − 428×348 + 348×348)",
    "options": [
      "776",
      "62080",
      "80",
      "40"
    ],
    "correct": 0,
    "answer": "776",
    "solution": "Let x = 428 and y = 348.\nThe expression is (x³ + y³)/(x² − xy + y²).\nSince x³ + y³ = (x + y)(x² − xy + y²), it simplifies to x + y.\n= 428 + 348 = 776.",
    "exam": "CGL - 01 Dec 2022 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 110,
    "question": "If (a² + b² + c² − 1024)/(ab − bc − ca) = −2 and a + b = 5c, where c > 0, then the value of c is ______.",
    "options": [
      "8",
      "4",
      "12",
      "5"
    ],
    "correct": 0,
    "answer": "8",
    "solution": "Rearrange: a² + b² + c² + 2ab − 2bc − 2ca = 1024.\nThe left side is (a + b − c)², so a + b − c = 32.\nWith a + b = 5c: 5c − c = 32.\n4c = 32, so c = 8.",
    "exam": "CGL - 01 Dec 2022 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 111,
    "question": "If p + q = 6 and pq = 4, then what is the value of p³ + q³?",
    "options": [
      "81",
      "64",
      "144",
      "256"
    ],
    "correct": 2,
    "answer": "144",
    "solution": "Given p + q = 6 and pq = 4.\np³ + q³ = (p + q)³ − 3pq(p + q).\n= 216 − 3 × 4 × 6 = 216 − 72 = 144.",
    "exam": "CGL - 01 Dec 2022 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 112,
    "question": "If x = (√5 − 2)/(√5 + 2), then the value of x² + x⁻² is:",
    "options": [
      "350",
      "345",
      "284",
      "322"
    ],
    "correct": 3,
    "answer": "322",
    "solution": "x = (√5 − 2)/(√5 + 2); multiply top and bottom by (√5 − 2).\nx = (√5 − 2)²/(5 − 4) = 9 − 4√5, so 1/x = 9 + 4√5.\nx + 1/x = 18.\nx² + 1/x² = 18² − 2 = 324 − 2 = 322.",
    "exam": "CGL - 02 Dec 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 113,
    "question": "If x > 0, and x⁴ + 1/x⁴ = 2207, what is the value of x⁷ + 1/x⁷?",
    "options": [
      "710649",
      "710647",
      "710654",
      "710661"
    ],
    "correct": 1,
    "answer": "710647",
    "solution": "Given x⁴ + 1/x⁴ = 2207.\n(x² + 1/x²)² = 2207 + 2 = 2209, so x² + 1/x² = 47.\n(x + 1/x)² = 47 + 2 = 49, so x + 1/x = 7.\nx³ + 1/x³ = 7³ − 3 × 7 = 343 − 21 = 322.\nx⁷ + 1/x⁷ = (x³ + 1/x³)(x⁴ + 1/x⁴) − (x + 1/x).\n= 322 × 2207 − 7 = 710654 − 7 = 710647.",
    "exam": "CGL - 02 Dec 2022 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 114,
    "question": "If x + 1/x = 8, then find the value of 5/(x² − 8x + 2)",
    "options": [
      "3",
      "4",
      "0",
      "5"
    ],
    "correct": 3,
    "answer": "5",
    "solution": "x + 1/x = 8 gives x² + 1 = 8x, i.e. x² − 8x + 1 = 0.\nAdd 1 to both sides: x² − 8x + 2 = 1.\n5/(x² − 8x + 2) = 5/1 = 5.",
    "exam": "CGL - 02 Dec 2022 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 115,
    "question": "If K + 1/K = 3, then what is the value of K³ + 1/K³?",
    "options": [
      "36",
      "10",
      "18",
      "54"
    ],
    "correct": 2,
    "answer": "18",
    "solution": "Given K + 1/K = 3.\nK³ + 1/K³ = (K + 1/K)³ − 3(K + 1/K).\n= 27 − 9 = 18.",
    "exam": "CGL - 02 Dec 2022 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 116,
    "question": "If a + b + c = 6, a² + b² + c² = 14 and ab + bc + ca = 11, then what is the value of a³ + b³ + c³ − 3abc?",
    "options": [
      "31",
      "12",
      "18",
      "42"
    ],
    "correct": 2,
    "answer": "18",
    "solution": "Given a + b + c = 6, a² + b² + c² = 14, ab + bc + ca = 11.\na³ + b³ + c³ − 3abc = (a + b + c)[a² + b² + c² − (ab + bc + ca)].\n= 6 × (14 − 11) = 6 × 3 = 18.",
    "exam": "CGL - 02 Dec 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 117,
    "question": "If k⁴ + (1/k⁴) = 194, then what is the value of k³ + (1/k³)?",
    "options": [
      "42",
      "52",
      "36",
      "18"
    ],
    "correct": 1,
    "answer": "52",
    "solution": "Given k⁴ + 1/k⁴ = 194.\n(k² + 1/k²)² = 194 + 2 = 196, so k² + 1/k² = 14.\n(k + 1/k)² = 14 + 2 = 16, so k + 1/k = 4.\nk³ + 1/k³ = 4³ − 3 × 4 = 64 − 12 = 52.",
    "exam": "CGL - 02 Dec 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 118,
    "question": "If x + 1/x = 2cosθ, then x³ + 1/x³ = ?",
    "options": [
      "2 cos 2θ",
      "cos 3θ",
      "2 cos 3θ",
      "cos 2θ"
    ],
    "correct": 2,
    "answer": "2 cos 3θ",
    "solution": "Given x + 1/x = 2cosθ.\nx³ + 1/x³ = (x + 1/x)³ − 3(x + 1/x) = 8cos³θ − 6cosθ.\n= 2(4cos³θ − 3cosθ).\nSince 4cos³θ − 3cosθ = cos3θ, the value is 2cos3θ.",
    "exam": "CGL - 03 Dec 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 119,
    "question": "If x = 3 + 2√2, x > 0, then the value of √x − 1/√x is:",
    "options": [
      "1",
      "√2",
      "2",
      "2√2"
    ],
    "correct": 2,
    "answer": "2",
    "solution": "x = 3 + 2√2 = (√2)² + 1² + 2√2 = (√2 + 1)².\nSo √x = √2 + 1.\n1/√x = 1/(√2 + 1) = √2 − 1.\n√x − 1/√x = (√2 + 1) − (√2 − 1) = 2.",
    "exam": "CGL - 03 Dec 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 120,
    "question": "If X + 1/X = −2, then what is the value of X¹⁷ + X⁻¹⁷ + X¹² + X⁻¹²? (x < 0)",
    "options": [
      "-2",
      "-1",
      "1",
      "0"
    ],
    "correct": 3,
    "answer": "0",
    "solution": "X + 1/X = −2 gives (X + 1)² = 0, so X = −1.\nX^17 + X^(−17) = −1 + (−1) = −2.\nX^12 + X^(−12) = 1 + 1 = 2.\nTotal = −2 + 2 = 0.",
    "exam": "CGL - 03 Dec 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 121,
    "question": "If x − y = 1 and x² + y² = 41 where x, y ≥ 0, then the value of x + y will be :",
    "options": [
      "9",
      "8",
      "6",
      "7"
    ],
    "correct": 0,
    "answer": "9",
    "solution": "Given x − y = 1 and x² + y² = 41.\n(x − y)² = x² + y² − 2xy gives 1 = 41 − 2xy, so 2xy = 40.\n(x + y)² = x² + y² + 2xy = 41 + 40 = 81.\nx + y = 9.",
    "exam": "CGL - 03 Dec 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 122,
    "question": "(mx + n) is a factor of:",
    "options": [
      "m²x² + 2nx + n²",
      "m²x² + 2mnx + n²",
      "m²x² + 2mx + n²",
      "m²x² + 2mn + n²"
    ],
    "correct": 1,
    "answer": "m²x² + 2mnx + n²",
    "solution": "Square the binomial: (mx + n)² = m²x² + 2mnx + n².\nSo m²x² + 2mnx + n² = (mx + n)(mx + n).\nHence (mx + n) is a factor of m²x² + 2mnx + n².",
    "exam": "CGL - 03 Dec 2022 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 123,
    "question": "If x + y + z = 0, then what is the value of X²/(YZ) + Y²/(XZ) + Z²/(XY)?",
    "options": [
      "1",
      "0",
      "2",
      "3"
    ],
    "correct": 3,
    "answer": "3",
    "solution": "If x + y + z = 0 then x³ + y³ + z³ = 3xyz.\nx²/(yz) + y²/(xz) + z²/(xy) = (x³ + y³ + z³)/(xyz).\n= 3xyz/xyz = 3.",
    "exam": "CGL - 03 Dec 2022 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 124,
    "question": "What is the possible value of (a + b + c) − 3, if a² + b² + c² = 9 and ab + bc + ca = 8 ?",
    "options": [
      "5",
      "3",
      "9",
      "2"
    ],
    "correct": 3,
    "answer": "2",
    "solution": "Given a² + b² + c² = 9 and ab + bc + ca = 8.\n(a + b + c)² = 9 + 2 × 8 = 25, so a + b + c = 5.\n(a + b + c) − 3 = 5 − 3 = 2.",
    "exam": "CGL - 03 Dec 2022 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 125,
    "question": "If x + (1/x) = −14, and x < −1, what is the value of x² − (1/x²)?",
    "options": [
      "−112√3",
      "112√3",
      "−140√2",
      "140√2"
    ],
    "correct": 1,
    "answer": "112√3",
    "solution": "Given x + 1/x = −14 (with x < −1).\nx² + 1/x² = 14² − 2 = 194.\n(x − 1/x)² = 194 − 2 = 192, and since x < −1, x − 1/x = −8√3.\nx² − 1/x² = (x + 1/x)(x − 1/x) = (−14)(−8√3) = 112√3.",
    "exam": "CGL - 05 Dec 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 126,
    "question": "If k⁴ + (1/k⁴) = 47, then what is the value of k³ + (1/k³)?",
    "options": [
      "4.5",
      "54",
      "18",
      "9"
    ],
    "correct": 2,
    "answer": "18",
    "solution": "Given k⁴ + 1/k⁴ = 47.\n(k² + 1/k²)² = 47 + 2 = 49, so k² + 1/k² = 7.\n(k + 1/k)² = 7 + 2 = 9, so k + 1/k = 3.\nk³ + 1/k³ = 3³ − 3 × 3 = 27 − 9 = 18.",
    "exam": "CGL - 05 Dec 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 127,
    "question": "The simplified form of (x + 2y)³ + (x − 2y)³ is :",
    "options": [
      "2x³ + 24xy²",
      "2x³ − 24xy²",
      "X³ − 8y³",
      "X³ + 8y³"
    ],
    "correct": 0,
    "answer": "2x³ + 24xy²",
    "solution": "(x + 2y)³ = x³ + 6x²y + 12xy² + 8y³.\n(x − 2y)³ = x³ − 6x²y + 12xy² − 8y³.\nAdding, the 6x²y and 8y³ terms cancel.\nSum = 2x³ + 24xy².",
    "exam": "CGL - 05 Dec 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 128,
    "question": "Simplify the following 25³ − 75³ + 50³",
    "options": [
      "-281250",
      "281350",
      "271250",
      "-281450"
    ],
    "correct": 0,
    "answer": "-281250",
    "solution": "Take x = 25, y = −75, z = 50; then x + y + z = 0.\nSo x³ + y³ + z³ = 3xyz.\n25³ − 75³ + 50³ = 3 × 25 × (−75) × 50.\n= −281250.",
    "exam": "CGL - 05 Dec 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 129,
    "question": "Select the correct algebraic expression.",
    "options": [
      "ab − a − b + 1 = (a − 1)(b − 1)",
      "ab + a − b + 1 = (1 − a)(1 − b)(1 − a)(1 + b)",
      "ab − a − b + 1 = (1 − a)(b − 1)",
      "ab − a − b + 1 = (a − 1)(1 − b)"
    ],
    "correct": 0,
    "answer": "ab − a − b + 1 = (a − 1)(b − 1)",
    "solution": "Expand the right side of option 1: (a − 1)(b − 1) = ab − a − b + 1.\nThis equals the left side, so option 1 is an identity.\nHence option 1 is correct.",
    "exam": "CGL - 05 Dec 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 130,
    "question": "If a − b = 2 and a³ − b³ = 80, then what will be the value of ab?",
    "options": [
      "12",
      "-24",
      "24",
      "-12"
    ],
    "correct": 0,
    "answer": "12",
    "solution": "Given a − b = 2 and a³ − b³ = 80.\na³ − b³ = (a − b)(a² + ab + b²), so a² + ab + b² = 80/2 = 40.\n(a − b)² = 4 gives a² + b² = 4 + 2ab.\nSubstitute: 4 + 2ab + ab = 40, so 3ab = 36.\nab = 12.",
    "exam": "CGL - 05 Dec 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 131,
    "question": "If x + 1/(2x) = 3, then evaluate 8x³ + 1/x³",
    "options": [
      "212",
      "216",
      "180",
      "196"
    ],
    "correct": 2,
    "answer": "180",
    "solution": "Given x + 1/(2x) = 3; multiply by 2: 2x + 1/x = 6.\n(2x)³ + (1/x)³ = (2x + 1/x)³ − 3(2x)(1/x)(2x + 1/x).\n= 216 − 3 × 2 × 6 = 216 − 36.\n8x³ + 1/x³ = 180.",
    "exam": "CGL - 05 Dec 2022 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 132,
    "question": "If x² − 2xy = 84 and x − y = −10, then the value of y is:",
    "options": [
      "2",
      "1",
      "4",
      "3"
    ],
    "correct": 2,
    "answer": "4",
    "solution": "Given x − y = −10, so x = y − 10.\nSubstitute into x² − 2xy = 84: (y − 10)² − 2(y − 10)y = 84.\ny² − 20y + 100 − 2y² + 20y = 84.\n−y² + 100 = 84, so y² = 16 and y = ±4.\nOnly 4 is among the options, so y = 4.",
    "exam": "CGL - 05 Dec 2022 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 133,
    "question": "If x + 1/x = 2, then the value of x⁵⁷ + 1/x⁵⁷ is :",
    "options": [
      "1",
      "-2",
      "0",
      "2"
    ],
    "correct": 3,
    "answer": "2",
    "solution": "x + 1/x = 2 gives x² − 2x + 1 = 0, i.e. (x − 1)² = 0.\nSo x = 1.\nx^57 + 1/x^57 = 1 + 1 = 2.",
    "exam": "CGL - 06 Dec 2022 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 134,
    "question": "If mx^m − nx^n = 0, then the value of 1/(x^m + x^n) + 1/(x^m − x^n) in terms of x^n is : Where x, m, n are > 0.",
    "options": [
      "2mn/[x^n(n² + m²)]",
      "2mnx^n(n² − m²)",
      "2mnx^n(n² + m²)",
      "2mn/[x^n(n² − m²)]"
    ],
    "correct": 3,
    "answer": "2mn/[x^n(n² − m²)]",
    "solution": "From mx^m − nx^n = 0, x^m = (n/m)x^n.\n1/(x^m + x^n) + 1/(x^m − x^n) = 2x^m/[(x^m + x^n)(x^m − x^n)].\nx^m + x^n = x^n(n + m)/m and x^m − x^n = x^n(n − m)/m.\nValue = 2(n/m)x^n ÷ [x^(2n)(n² − m²)/m²].\n= 2mn/[x^n(n² − m²)].",
    "exam": "CGL - 06 Dec 2022 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 135,
    "question": "If, for a non zero x, 5x² + 7x + 5 = 0, then the value of x³ + 1/x³ is:",
    "options": [
      "496/125",
      "532/343",
      "125/532",
      "182/125"
    ],
    "correct": 3,
    "answer": "182/125",
    "solution": "5x² + 7x + 5 = 0; divide by 5x: x + 1/x = −7/5.\nx³ + 1/x³ = (x + 1/x)³ − 3(x + 1/x).\n= −343/125 + 21/5 = (−343 + 525)/125.\n= 182/125.",
    "exam": "CGL - 06 Dec 2022 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 136,
    "question": "If 2a + 3b = 10 and ab = 3, then find the value of 4a² + 9b²",
    "options": [
      "60",
      "62",
      "64",
      "66"
    ],
    "correct": 2,
    "answer": "64",
    "solution": "Given 2a + 3b = 10 and ab = 3.\n(2a + 3b)² = 4a² + 9b² + 12ab.\n100 = 4a² + 9b² + 36.\n4a² + 9b² = 64.",
    "exam": "CGL - 06 Dec 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 137,
    "question": "If 8a³ + 27b³ = 16 and 2a + 3b = 4, then find the value of 16a⁴ + 81b⁴.",
    "options": [
      "26",
      "30",
      "28",
      "32"
    ],
    "correct": 3,
    "answer": "32",
    "solution": "Let p = 2a and q = 3b; then p + q = 4 and p³ + q³ = 16.\np³ + q³ = (p + q)³ − 3pq(p + q), so 16 = 64 − 12pq and pq = 4.\np² + q² = (p + q)² − 2pq = 16 − 8 = 8.\np⁴ + q⁴ = (p² + q²)² − 2(pq)² = 64 − 32 = 32.\n16a⁴ + 81b⁴ = p⁴ + q⁴ = 32.",
    "exam": "CGL - 03 Dec 2022 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 138,
    "question": "The value of 95 × 105 is:",
    "options": [
      "9981",
      "9935",
      "9965",
      "9975"
    ],
    "correct": 3,
    "answer": "9975",
    "solution": "Write 95 × 105 = (100 − 5)(100 + 5).\nUse (a − b)(a + b) = a² − b².\n= 100² − 5² = 10000 − 25 = 9975.",
    "exam": "CGL - 03 Dec 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 139,
    "question": "Find the value of the following expression. 12³ + (−8)³ + (−4)³",
    "options": [
      "952",
      "1152",
      "1052",
      "852"
    ],
    "correct": 1,
    "answer": "1152",
    "solution": "Take x = 12, y = −8, z = −4; then x + y + z = 0.\nSo x³ + y³ + z³ = 3xyz.\n12³ − 8³ − 4³ = 3 × 12 × (−8) × (−4).\n= 1152.",
    "exam": "CGL - 03 Dec 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 140,
    "question": "If a/b + b/a = 1 and a + b = 2, then the value of a³ + b³ is:",
    "options": [
      "0",
      "3",
      "1",
      "2"
    ],
    "correct": 0,
    "answer": "0",
    "solution": "a/b + b/a = 1 gives a² + b² = ab, i.e. a² − ab + b² = 0.\na³ + b³ = (a + b)(a² − ab + b²).\n= (a + b) × 0 = 0.",
    "exam": "CGL - 06 Dec 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 141,
    "question": "If 4x² + y² = 40 and xy = 6, find the positive value of 2x + y.",
    "options": [
      "8",
      "6",
      "5",
      "4"
    ],
    "correct": 0,
    "answer": "8",
    "solution": "Given 4x² + y² = 40 and xy = 6.\n(2x + y)² = 4x² + y² + 4xy = 40 + 24 = 64.\n2x + y = 8.",
    "exam": "CGL - 06 Dec 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 142,
    "question": "If p = 7 + 4√3, then what is the value of (p⁶ + p⁴ + p² + 1)/p³ ?",
    "options": [
      "2617",
      "2167",
      "2716",
      "2176"
    ],
    "correct": 2,
    "answer": "2716",
    "solution": "p = 7 + 4√3; rationalising, 1/p = 7 − 4√3.\np + 1/p = 14.\np³ + 1/p³ = 14³ − 3 × 14 = 2744 − 42 = 2702.\n(p⁶ + p⁴ + p² + 1)/p³ = p³ + p + 1/p + 1/p³.\n= 2702 + 14 = 2716.",
    "exam": "CGL - 06 Dec 2022 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 143,
    "question": "If (4a + 5/a + 5) = 14, what is the value of (16a² + 25/a²)?",
    "options": [
      "25",
      "36",
      "41",
      "40"
    ],
    "correct": 2,
    "answer": "41",
    "solution": "From the given equation, 4a + 5/a = 14 − 5 = 9.\n(4a + 5/a)² = 16a² + 25/a² + 2 × 4 × 5.\n81 = 16a² + 25/a² + 40.\n16a² + 25/a² = 41.",
    "exam": "CGL - 03 Dec 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 144,
    "question": "If X − 1/X = 13, what will be the value of X⁴ − 1/X⁴ = ?",
    "options": [
      "28561",
      "29243",
      "27887",
      "29239"
    ],
    "correct": 3,
    "answer": "29239",
    "solution": "Given x − 1/x = 13.\nx² + 1/x² = (x − 1/x)² + 2 = 169 + 2 = 171.\nAs printed, x⁴ − 1/x⁴ = 171 × 13 × √173, which is not among the options; the intended value is x⁴ + 1/x⁴.\nx⁴ + 1/x⁴ = (x² + 1/x²)² − 2.\n= 171² − 2 = 29241 − 2 = 29239.",
    "exam": "CGL - 03 Dec 2022 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 145,
    "question": "The factors of X⁴ + X² + 25 are:",
    "options": [
      "(X² + 3X − 5)(X² − 3X + 5)",
      "(X² + 3X + 5)(X² − 3X + 5)",
      "(X² − 3X + 5)(X² − 3X + 5)",
      "(X² + 3X + 5)(X² + 3X + 5)"
    ],
    "correct": 1,
    "answer": "(X² + 3X + 5)(X² − 3X + 5)",
    "solution": "Write x⁴ + x² + 25 = (x⁴ + 10x² + 25) − 9x².\nThe first part is (x² + 5)², and 9x² = (3x)².\nSo x⁴ + x² + 25 = (x² + 5)² − (3x)².\nUse a² − b² = (a + b)(a − b).\nResult: (x² + 3x + 5)(x² − 3x + 5).",
    "exam": "CGL - 03 Dec 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 146,
    "question": "If x + y = 14, then the value of x³ + y³ + 42xy is:",
    "options": [
      "2744",
      "2644",
      "2742",
      "2714"
    ],
    "correct": 0,
    "answer": "2744",
    "solution": "Given x + y = 14.\nCube both sides: (x + y)³ = 14³ = 2744.\nExpand: x³ + y³ + 3xy(x + y) = 2744.\nPut x + y = 14: x³ + y³ + 42xy = 2744.",
    "exam": "CHSL - 31 May 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 147,
    "question": "If 15 kg of sugar cost ₹600, what is the cost of 25 kg of sugar?",
    "options": [
      "Rs 1,100",
      "Rs 900",
      "Rs 1,000",
      "Rs 800"
    ],
    "correct": 2,
    "answer": "Rs 1,000",
    "solution": "Price of 1 kg = 600 ÷ 15 = Rs 40.\nCost of 25 kg = 25 × 40 = Rs 1,000.",
    "exam": "CHSL - 25 May 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 148,
    "question": "If a + b + c = 10 and ab + bc + ca = 30, then the value of a² + b² + c² is:",
    "options": [
      "40",
      "38",
      "30",
      "25"
    ],
    "correct": 0,
    "answer": "40",
    "solution": "Use (a + b + c)² = a² + b² + c² + 2(ab + bc + ca).\nPut a + b + c = 10 and ab + bc + ca = 30: 100 = a² + b² + c² + 60.\nSo a² + b² + c² = 100 − 60 = 40.",
    "exam": "CHSL - 25 May 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 149,
    "question": "In a Panchayat election, three candidates were there in the fray. The losing candidates got an equal number of votes and the winning candidate got as many votes as the rest of the two got collectively. If the total votes polled were 1500, find the number of votes that the winning candidate got assume all votes polled were valid.",
    "options": [
      "750",
      "625",
      "575",
      "800"
    ],
    "correct": 0,
    "answer": "750",
    "solution": "Let each losing candidate get x votes; the winner gets 2x.\nTotal votes = x + x + 2x = 4x.\n4x = 1500, so x = 375.\nWinner's votes = 2 × 375 = 750.",
    "exam": "CHSL - 25 May 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 150,
    "question": "If x + 1/x = −13, what is the value of x⁴ + 1/x⁴?",
    "options": [
      "27887",
      "27891",
      "29243",
      "28561"
    ],
    "correct": 0,
    "answer": "27887",
    "solution": "Given x + 1/x = −13.\nx² + 1/x² = (x + 1/x)² − 2 = 169 − 2 = 167.\nx⁴ + 1/x⁴ = (x² + 1/x²)² − 2 = 167² − 2.\n167² = 27889, so x⁴ + 1/x⁴ = 27887.",
    "exam": "CHSL - 25 May 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 151,
    "question": "If (x + 1/x) = 7.5, what is the value of (x² + 1/x²)?",
    "options": [
      "54.25",
      "52.25",
      "56.25",
      "58.25"
    ],
    "correct": 0,
    "answer": "54.25",
    "solution": "Given x + 1/x = 7.5.\nx² + 1/x² = (x + 1/x)² − 2.\n= 7.5² − 2 = 56.25 − 2 = 54.25.",
    "exam": "CHSL - 25 May 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 152,
    "question": "If x² = b − ax and x³(x³ + c) = d, then which of the following can be the value of c and d?",
    "options": [
      "c = a³ − 3ab and d = b³",
      "c = −a³ − 3ab and d = b³",
      "c = a³ + 3ab and d = b³",
      "c = a³ + 3ab and d = −b³"
    ],
    "correct": 2,
    "answer": "c = a³ + 3ab and d = b³",
    "solution": "x² + ax − b = 0 has roots r, s with r + s = −a and rs = −b.\nx⁶ + cx³ − d = 0 must have r³ and s³ as roots, so r³ + s³ = −c and r³s³ = −d.\nr³s³ = (rs)³ = −b³, so d = b³.\nr³ + s³ = (r + s)³ − 3rs(r + s) = −a³ − 3ab.\nSo −c = −a³ − 3ab, giving c = a³ + 3ab.\nHence c = a³ + 3ab and d = b³.",
    "exam": "CHSL - 25 May 2022 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 153,
    "question": "If (x³ + y³)^(2/3) = (x² + y²), then the value of (x² + y²)/(xy), x ≠ 0, y ≠ 0, is",
    "options": [
      "2/3",
      "x² + y",
      "1",
      "x + y²"
    ],
    "correct": 0,
    "answer": "2/3",
    "solution": "Given (x³ + y³)^(2/3) = x² + y².\nCube both sides: (x³ + y³)² = (x² + y²)³.\nExpand: x⁶ + 2x³y³ + y⁶ = x⁶ + 3x⁴y² + 3x²y⁴ + y⁶.\nCancel x⁶ and y⁶: 2x³y³ = 3x²y²(x² + y²).\nDivide by x²y²: 2xy = 3(x² + y²).\nSo (x² + y²)/(xy) = 2/3.",
    "exam": "CHSL - 2 June 2022 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 154,
    "question": "If (x + 1/x) = 11/5, what is the value of (x³ + 1/x³)?",
    "options": [
      "4 6/125",
      "5 101/125",
      "10 81/125",
      "17 31/125"
    ],
    "correct": 0,
    "answer": "4 6/125",
    "solution": "Given x + 1/x = 11/5.\nx³ + 1/x³ = (x + 1/x)³ − 3(x + 1/x).\n= 1331/125 − 33/5 = 1331/125 − 825/125.\n= 506/125 = 4 6/125.",
    "exam": "CHSL - 26 May 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 155,
    "question": "If 1 + x² + x⁴ = 585 and 1 − x + x² = 65, then find the value of 1 + x + x².",
    "options": [
      "8",
      "7",
      "6",
      "9"
    ],
    "correct": 3,
    "answer": "9",
    "solution": "1 + x² + x⁴ = (1 + x + x²)(1 − x + x²).\nSo 585 = (1 + x + x²) × 65.\n1 + x + x² = 585 ÷ 65 = 9.",
    "exam": "CHSL - 26 May 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 156,
    "question": "If a = 2022, b = 2021 and c = 2020, then value of a² + b² + c² − ab − bc − ca is:",
    "options": [
      "2",
      "4",
      "3",
      "1"
    ],
    "correct": 2,
    "answer": "3",
    "solution": "Let X = a² + b² + c² − ab − bc − ca.\nThen 2X = (a − b)² + (b − c)² + (c − a)².\nWith a = 2022, b = 2021, c = 2020: 2X = 1² + 1² + (−2)² = 6.\nSo X = 3.",
    "exam": "CHSL - 26 May 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 157,
    "question": "If the sum of two numbers is 25 and their product is 144, then what is the positive difference between the two numbers?",
    "options": [
      "8",
      "7",
      "16",
      "9"
    ],
    "correct": 1,
    "answer": "7",
    "solution": "Let the numbers be a and b: a + b = 25, ab = 144.\n(a − b)² = (a + b)² − 4ab = 625 − 576 = 49.\nSo the difference a − b = 7.",
    "exam": "CHSL - 25 May 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 158,
    "question": "If x²/y² + y²/x² = 7, What is the value of x³/y³ + y³/x³ is:",
    "options": [
      "18",
      "15",
      "16",
      "17"
    ],
    "correct": 0,
    "answer": "18",
    "solution": "Let a = x/y, so a² + 1/a² = 7.\n(a + 1/a)² = 7 + 2 = 9, so a + 1/a = 3.\na³ + 1/a³ = (a + 1/a)³ − 3(a + 1/a) = 27 − 9 = 18.\nSo x³/y³ + y³/x³ = 18.",
    "exam": "CHSL - 26 May 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 159,
    "question": "If 8r/(r² − 8r + 1) = 1/14, then the value of (r + 1/r) is",
    "options": [
      "80",
      "100",
      "120",
      "60"
    ],
    "correct": 2,
    "answer": "120",
    "solution": "Given (r² − 8r + 1)/(8r) = 14.\nDivide the top by r: (r + 1/r − 8)/8 = 14.\nr + 1/r − 8 = 112.\nr + 1/r = 120.",
    "exam": "CHSL - 26 May 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 160,
    "question": "If 2a + 5b = 12 and ab = 3, find the value of 4a² + 25b².",
    "options": [
      "64",
      "44",
      "84",
      "24"
    ],
    "correct": 2,
    "answer": "84",
    "solution": "Square 2a + 5b = 12: 4a² + 25b² + 20ab = 144.\nPut ab = 3: 4a² + 25b² + 60 = 144.\n4a² + 25b² = 84.",
    "exam": "CHSL - 26 May 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 161,
    "question": "The difference between a number and the square root of the number is 2. The number is:",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correct": 3,
    "answer": "4",
    "solution": "Let the number be x, with x − √x = 2.\nTry the options: x = 4 gives 4 − √4 = 4 − 2 = 2.\nSo the number is 4.",
    "exam": "CHSL - 26 May 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 162,
    "question": "If a² − 4a + 1 = 0, then the value of a² + a + 1/a + 1/a² is:",
    "options": [
      "10",
      "1",
      "18",
      "16"
    ],
    "correct": 2,
    "answer": "18",
    "solution": "Given a² − 4a + 1 = 0; divide by a: a − 4 + 1/a = 0, so a + 1/a = 4.\nSquare: a² + 1/a² + 2 = 16, so a² + 1/a² = 14.\nRequired a² + a + 1/a + 1/a² = (a + 1/a) + (a² + 1/a²).\n= 4 + 14 = 18.",
    "exam": "CHSL - 26 May 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 163,
    "question": "If a/b + b/a = −1, a ≠ 0, b ≠ 0, then the value of 6(a³ − b³) is:",
    "options": [
      "6",
      "3",
      "0",
      "1"
    ],
    "correct": 2,
    "answer": "0",
    "solution": "Given a/b + b/a = −1, so a² + b² = −ab.\nHence a² + b² + ab = 0.\na³ − b³ = (a − b)(a² + ab + b²) = (a − b) × 0 = 0.\nSo 6(a³ − b³) = 0.",
    "exam": "CHSL - 31 May 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 164,
    "question": "If p⁴ = 4354 − 1/p⁴ then the value of p³ − 1/p³ can be:",
    "options": [
      "536",
      "436",
      "416",
      "516"
    ],
    "correct": 0,
    "answer": "536",
    "solution": "Given p⁴ + 1/p⁴ = 4354.\nAdd 2: (p² + 1/p²)² = 4356, so p² + 1/p² = 66.\nSubtract 2: (p − 1/p)² = 64, so p − 1/p = 8.\np³ − 1/p³ = (p − 1/p)³ + 3(p − 1/p) = 512 + 24 = 536.",
    "exam": "CHSL - 31 May 2022 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 165,
    "question": "Simplify the expression: (36p² + 49q²)(6p + 7q)(6p − 7q)",
    "options": [
      "1296p⁴ + 2401q⁴",
      "36p⁴ − 49q⁴",
      "1296p⁴ − 2401q⁴",
      "36p⁴ + 49q⁴"
    ],
    "correct": 2,
    "answer": "1296p⁴ − 2401q⁴",
    "solution": "First multiply (6p + 7q)(6p − 7q) = 36p² − 49q².\nThe product becomes (36p² + 49q²)(36p² − 49q²).\nUse a² − b² again: (36p²)² − (49q²)².\n= 1296p⁴ − 2401q⁴.",
    "exam": "CHSL - 24 May 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 166,
    "question": "The sum of two numbers is 17 and their product is 34. Find the sum of their squares.",
    "options": [
      "224",
      "221",
      "225",
      "222"
    ],
    "correct": 1,
    "answer": "221",
    "solution": "Let the numbers be x and y: x + y = 17, xy = 34.\nx² + y² = (x + y)² − 2xy.\n= 289 − 68 = 221.",
    "exam": "CHSL - 30 May 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 167,
    "question": "If 8x³ + 27y³ + 64z³ = 72xyz, then the relation between x, y and z can be:",
    "options": [
      "2x + 3y = −4z",
      "2x + y + z = 0",
      "2x − 3y + 4z = 0",
      "2x + 3y = 4z"
    ],
    "correct": 0,
    "answer": "2x + 3y = −4z",
    "solution": "Write 8x³ + 27y³ + 64z³ = 72xyz as (2x)³ + (3y)³ + (4z)³ = 3(2x)(3y)(4z).\nIf a³ + b³ + c³ = 3abc (with a, b, c not all equal), then a + b + c = 0.\nSo 2x + 3y + 4z = 0.\nHence 2x + 3y = −4z.",
    "exam": "CHSL - 30 May 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 168,
    "question": "The value of [(5.4)³ − 0.064]/[(5.4)² + 2.16 + 0.16] is ____.",
    "options": [
      "5",
      "7",
      "3",
      "1"
    ],
    "correct": 0,
    "answer": "5",
    "solution": "Note 0.064 = 0.4³, 0.16 = 0.4² and 2.16 = 5.4 × 0.4.\nThe expression is (5.4³ − 0.4³)/(5.4² + 5.4 × 0.4 + 0.4²).\nUse a³ − b³ = (a − b)(a² + ab + b²).\nThe denominator cancels, leaving 5.4 − 0.4 = 5.",
    "exam": "CHSL - 30 May 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 169,
    "question": "The identity 4(z + 7)(2z − 1) = Az² + Bz + C holds for all real values of z. Find the value of A² − B − C.",
    "options": [
      "−16",
      "40",
      "36",
      "16"
    ],
    "correct": 1,
    "answer": "40",
    "solution": "Expand 4(z + 7)(2z − 1) = 4(2z² + 13z − 7) = 8z² + 52z − 28.\nCompare with Az² + Bz + C: A = 8, B = 52, C = −28.\nA² − B − C = 64 − 52 + 28 = 40.",
    "exam": "CHSL - 30 May 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 170,
    "question": "If x = 9, then the value of x⁵ − 10x⁴ + 10x³ − 10x² + 10x − 1 is:",
    "options": [
      "10",
      "8",
      "9",
      "1"
    ],
    "correct": 1,
    "answer": "8",
    "solution": "Put x = 9 and write 10 = 9 + 1.\n9⁵ − (9 + 1)9⁴ + (9 + 1)9³ − (9 + 1)9² + (9 + 1)9 − 1.\n= 9⁵ − 9⁵ − 9⁴ + 9⁴ + 9³ − 9³ − 9² + 9² + 9 − 1.\nEverything cancels except 9 − 1 = 8.",
    "exam": "CHSL - 30 May 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 171,
    "question": "If 2x + y = 8 and xy = 6, then find the value of 4x² + y².",
    "options": [
      "24",
      "16",
      "28",
      "40"
    ],
    "correct": 3,
    "answer": "40",
    "solution": "Square 2x + y = 8: 4x² + y² + 4xy = 64.\nPut xy = 6: 4x² + y² + 24 = 64.\n4x² + y² = 40.",
    "exam": "CHSL - 30 May 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 172,
    "question": "If a + b = 25, then (a − 15)³ + (b − 10)³ is:",
    "options": [
      "125",
      "0",
      "625",
      "225"
    ],
    "correct": 1,
    "answer": "0",
    "solution": "From a + b = 25: a − 15 = 10 − b.\nSo (a − 15)³ + (b − 10)³ = (10 − b)³ + (b − 10)³.\nSince (10 − b)³ = −(b − 10)³, the sum is 0.",
    "exam": "CHSL - 30 May 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 173,
    "question": "If p³ + 3p² + 3p = 26, then the value of p² + 2p is:",
    "options": [
      "8",
      "12",
      "10",
      "15"
    ],
    "correct": 0,
    "answer": "8",
    "solution": "Given p³ + 3p² + 3p = 26.\nAdd 1: p³ + 3p² + 3p + 1 = 27, i.e. (p + 1)³ = 27.\np + 1 = 3, so p = 2.\np² + 2p = 4 + 4 = 8.",
    "exam": "CHSL - 30 May 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 174,
    "question": "If (x − 1/x) = 7/3, what is the value of (x³ − 1/x³)?",
    "options": [
      "19 (20/27)",
      "19 (19/27)",
      "19 (7/9)",
      "19 (2/3)"
    ],
    "correct": 1,
    "answer": "19 (19/27)",
    "solution": "Given x − 1/x = 7/3.\nx³ − 1/x³ = (x − 1/x)³ + 3(x − 1/x).\n= 343/27 + 7 = 343/27 + 189/27 = 532/27.\n= 19 19/27.",
    "exam": "CHSL - 26 May 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 175,
    "question": "Simplify the following expression. [(777 × 777 × 777) + (423 × 423 × 423)] / [(777 × 777) − (777 × 423) + (423 × 423)] × 1/(77 − 47)",
    "options": [
      "40",
      "400",
      "1200",
      "30"
    ],
    "correct": 0,
    "answer": "40",
    "solution": "Use a³ + b³ = (a + b)(a² − ab + b²) with a = 777, b = 423.\n(777³ + 423³)/(777² − 777 × 423 + 423²) = 777 + 423 = 1200.\nMultiply by 1/(77 − 47) = 1/30.\n1200/30 = 40.",
    "exam": "CHSL - 2 June 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 176,
    "question": "If x + 1/x = 10, then find the value of 7x/(x² + 1 − 8x).",
    "options": [
      "3.5",
      "4.5",
      "2.5",
      "5.5"
    ],
    "correct": 0,
    "answer": "3.5",
    "solution": "Given x + 1/x = 10, so x² + 1 = 10x.\nThen 7x/(x² + 1 − 8x) = 7x/(10x − 8x).\n= 7x/(2x) = 3.5.",
    "exam": "CHSL - 3 June 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 177,
    "question": "If x − 2y = 3 and 2xy = 5, then find the value of (x + 2y)².",
    "options": [
      "29",
      "27",
      "30",
      "28"
    ],
    "correct": 0,
    "answer": "29",
    "solution": "Given x − 2y = 3 and 2xy = 5, so xy = 5/2.\nSquare: x² + 4y² − 4xy = 9, so x² + 4y² = 9 + 10 = 19.\n(x + 2y)² = x² + 4y² + 4xy = 19 + 10 = 29.",
    "exam": "CHSL - 3 June 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 178,
    "question": "If a² + b² + 1/a² + 1/b² = 4, a ≠ 0, b ≠ 0, then the value of a⁴ + b⁴ is:",
    "options": [
      "32",
      "256",
      "64",
      "2"
    ],
    "correct": 3,
    "answer": "2",
    "solution": "For non-zero a, a² + 1/a² ≥ 2, with equality only when a² = 1; same for b.\nThe sum equals 4, so a² + 1/a² = 2 and b² + 1/b² = 2.\nHence a² = b² = 1 (e.g. a = b = 1).\na⁴ + b⁴ = 1 + 1 = 2.",
    "exam": "CHSL - 3 June 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 179,
    "question": "If (x − 1/x) = 7.5, what is the value of (x² + 1/x²)?",
    "options": [
      "54.25",
      "58.25",
      "60.25",
      "56.25"
    ],
    "correct": 1,
    "answer": "58.25",
    "solution": "Given x − 1/x = 7.5.\nSquare: x² + 1/x² − 2 = 56.25.\nx² + 1/x² = 58.25.",
    "exam": "CHSL - 2 June 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 180,
    "question": "Which among the below option can be a square root of? (x² − 14x + 49)(x² + 6x + 9)",
    "options": [
      "(x − 4)(x + 9)",
      "(x − 1)(x + 17)",
      "(x − 7)(x + 3)",
      "(x − 3)(x + 8)"
    ],
    "correct": 2,
    "answer": "(x − 7)(x + 3)",
    "solution": "x² − 14x + 49 = (x − 7)² and x² + 6x + 9 = (x + 3)².\nThe product is (x − 7)²(x + 3)² = [(x − 7)(x + 3)]².\nIts square root is (x − 7)(x + 3).",
    "exam": "CHSL - 2 June 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 181,
    "question": "If a + b + c = 0, then find the value of (a² + b² + c²)/(a² − bc).",
    "options": [
      "−1",
      "1",
      "2",
      "−2"
    ],
    "correct": 2,
    "answer": "2",
    "solution": "Since a + b + c = 0, pick values such as a = 1, b = 1, c = −2.\na² + b² + c² = 1 + 1 + 4 = 6.\na² − bc = 1 − (1)(−2) = 3.\nRatio = 6/3 = 2.",
    "exam": "CHSL - 3 June 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 182,
    "question": "If a − b = 3 and a³ − b³ = 999, then find the value of a² − b².",
    "options": [
      "60",
      "62",
      "64",
      "63"
    ],
    "correct": 3,
    "answer": "63",
    "solution": "a³ − b³ = (a − b)[(a − b)² + 3ab].\n999 = 3(9 + 3ab), so 9 + 3ab = 333 and ab = 108.\n(a + b)² = (a − b)² + 4ab = 9 + 432 = 441, so a + b = 21.\na² − b² = (a + b)(a − b) = 21 × 3 = 63.",
    "exam": "CHSL - 3 June 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 183,
    "question": "If x + 1/x = −3√2, what is the value of (x⁵ + 1/x⁵)?",
    "options": [
      "−715√2",
      "−717√2",
      "−723√2",
      "−720√2"
    ],
    "correct": 1,
    "answer": "−717√2",
    "solution": "Given x + 1/x = −3√2.\nx² + 1/x² = (−3√2)² − 2 = 18 − 2 = 16.\nx³ + 1/x³ = (x + 1/x)³ − 3(x + 1/x) = −54√2 + 9√2 = −45√2.\nx⁵ + 1/x⁵ = (x² + 1/x²)(x³ + 1/x³) − (x + 1/x).\n= 16(−45√2) + 3√2 = −720√2 + 3√2 = −717√2.",
    "exam": "CHSL - 3 June 2022 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 184,
    "question": "Simplify: p³ + 27",
    "options": [
      "(p + 3)(p² − 3p − 9)",
      "(p + 3)(p² + 3p + 9)",
      "(p − 3)(p² − 3p + 9)",
      "(p + 3)(p² − 3p + 9)"
    ],
    "correct": 3,
    "answer": "(p + 3)(p² − 3p + 9)",
    "solution": "Write p³ + 27 = p³ + 3³.\nUse a³ + b³ = (a + b)(a² − ab + b²) with a = p, b = 3.\np³ + 27 = (p + 3)(p² − 3p + 9).",
    "exam": "CHSL - 2 June 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 185,
    "question": "Given w = −2, x = 3, y = 0 & z = −1/2, find the value of w²√(z² + y²).",
    "options": [
      "±2",
      "−2",
      "2",
      "4"
    ],
    "correct": 2,
    "answer": "2",
    "solution": "Put w = −2, y = 0, z = −1/2 into w²√(z² + y²).\nw² = 4.\n√(z² + y²) = √(1/4 + 0) = 1/2.\nValue = 4 × 1/2 = 2.",
    "exam": "NTPC - 11 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 186,
    "question": "(a − b)² + 2ab = ?",
    "options": [
      "a² − b²",
      "a² + b²",
      "a² − 4ab + b²",
      "a² − 2ab + b²"
    ],
    "correct": 1,
    "answer": "a² + b²",
    "solution": "(a − b)² = a² − 2ab + b².\nAdd 2ab: a² − 2ab + b² + 2ab.\n= a² + b².",
    "exam": "NTPC - 29 March 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 187,
    "question": "If a^(x+y) = a⁶ and x is greater than y by 2, find x.",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correct": 3,
    "answer": "4",
    "solution": "x exceeds y by 2, so x − y = 2.\na^(x + y) = a⁶ gives x + y = 6.\nAdding: 2x = 8, so x = 4 (and y = 2).",
    "exam": "NTPC - 3 April 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 188,
    "question": "Simplify [(81x² − 49y²) ÷ (9x + 7y)].",
    "options": [
      "9x + 7y",
      "9x − 7y",
      "9x",
      "7y"
    ],
    "correct": 1,
    "answer": "9x − 7y",
    "solution": "81x² − 49y² = (9x)² − (7y)² = (9x − 7y)(9x + 7y).\nDivide by (9x + 7y).\nResult: 9x − 7y.",
    "exam": "NTPC - 29 March 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 189,
    "question": "Find (x + y)² − (x − y)².",
    "options": [
      "2x²y²",
      "4xy",
      "2x² + 2y²",
      "x² − y² + 2xy"
    ],
    "correct": 1,
    "answer": "4xy",
    "solution": "(x + y)² = x² + y² + 2xy.\n(x − y)² = x² + y² − 2xy.\nSubtract: (x + y)² − (x − y)² = 4xy.",
    "exam": "NTPC - 3 April 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 190,
    "question": "Find the factors of (3x² + 28x + 64 = 0).",
    "options": [
      "(x + 14) and (x − 3)",
      "(x + 6) and (x − 7)",
      "(3x + 16) and (x + 4)",
      "(x − 14) and (x + 3)"
    ],
    "correct": 2,
    "answer": "(3x + 16) and (x + 4)",
    "solution": "Split the middle term: 28x = 12x + 16x (since 12 × 16 = 3 × 64).\n3x² + 12x + 16x + 64 = 3x(x + 4) + 16(x + 4).\n= (3x + 16)(x + 4).\nNo printed option matches exactly; the intended option is (3x + 16) and (x + 4).",
    "exam": "NTPC - 30 March 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 191,
    "question": "If x + 2y = 27 and x − 2y = −1, find the value of y.",
    "options": [
      "13",
      "14",
      "7",
      "26"
    ],
    "correct": 2,
    "answer": "7",
    "solution": "Add x + 2y = 27 and x − 2y = −1: 2x = 26, so x = 13.\nPut x = 13 into the first: 2y = 14.\ny = 7.",
    "exam": "NTPC - 31 March 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 192,
    "question": "For what value of C₂, the system of equation 6x + 2y = 2 & 3x + y = C₂ will be coincident?",
    "options": [
      "4",
      "0",
      "2",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "Lines 6x + 2y = 2 and 3x + y = c₂ are coincident when a₁/a₂ = b₁/b₂ = c₁/c₂.\n6/3 = 2/1 = 2, so 2/c₂ must also equal 2.\nc₂ = 1.",
    "exam": "NTPC - 18 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 193,
    "question": "If 10x² − 6xy + y² − 4x + 4 = 0, then find the value of (x + 2y).",
    "options": [
      "10",
      "20",
      "14",
      "18"
    ],
    "correct": 2,
    "answer": "14",
    "solution": "Given 10x² − 6xy + y² − 4x + 4 = 0.\nRegroup: (x² − 4x + 4) + (9x² − 6xy + y²) = 0, i.e. (x − 2)² + (3x − y)² = 0.\nA sum of squares is 0 only if each is 0: x = 2 and y = 3x = 6.\nx + 2y = 2 + 12 = 14.",
    "exam": "NTPC - 16 April 2021 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 194,
    "question": "Find the value of x if 0.08x + 0.04y = 10 and 0.2(x − 1) + 0.4y = 24.8",
    "options": [
      "125",
      "150",
      "1.25",
      "12.5"
    ],
    "correct": 0,
    "answer": "125",
    "solution": "0.08x + 0.04y = 10 → 8x + 4y = 1000 → 2x + y = 250.\n0.2(x − 1) + 0.4y = 24.8 → 2(x − 1) + 4y = 248 → 2x + 4y = 250.\nSubtract the first from the second: 3y = 0, so y = 0.\n2x = 250, so x = 125.",
    "exam": "NTPC - 16 April 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 195,
    "question": "If (x + a) is the H.C.F of 2x² + 5x − 12 and x² + x − 12 then find the value of a.",
    "options": [
      "−3",
      "−2",
      "4",
      "5"
    ],
    "correct": 2,
    "answer": "4",
    "solution": "2x² + 5x − 12 = (x + 4)(2x − 3).\nx² + x − 12 = (x + 4)(x − 3).\nTheir HCF is (x + 4).\nSince the HCF is (x + a), a = 4.",
    "exam": "NTPC - 16 April 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 196,
    "question": "Find the degree of the polynomial 9x⁴ + 5x²y³ + 4.",
    "options": [
      "4",
      "5",
      "0",
      "1"
    ],
    "correct": 1,
    "answer": "5",
    "solution": "The degree of a term is the sum of the powers of its variables.\n9x⁴ has degree 4; 5x²y³ has degree 2 + 3 = 5; 4 has degree 0.\nThe highest is 5, so the degree is 5.",
    "exam": "NTPC - 12 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 197,
    "question": "Given x + 1/x = 15, then find the value of 5x ÷ (5x² − 11x + 5).",
    "options": [
      "1/3",
      "5/64",
      "1/25",
      "5/74"
    ],
    "correct": 1,
    "answer": "5/64",
    "solution": "Divide top and bottom of 5x/(5x² − 11x + 5) by 5x.\n= 1/(x − 11/5 + 1/x) = 1/(x + 1/x − 11/5).\nPut x + 1/x = 15: 1/(15 − 11/5) = 1/(64/5).\n= 5/64.",
    "exam": "NTPC - 12 April 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 198,
    "question": "If (x + 1/x) = 2, then find the value of (x³ + 1/x³) ÷ (x¹⁸ + 1/x¹⁸).",
    "options": [
      "2/9",
      "5",
      "1",
      "1/9"
    ],
    "correct": 2,
    "answer": "1",
    "solution": "x + 1/x = 2 holds only for x = 1.\nThen x³ + 1/x³ = 2 and x¹⁸ + 1/x¹⁸ = 2.\nRatio = 2/2 = 1.",
    "exam": "NTPC - 12 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 199,
    "question": "Find the value of y(y⁴ − y² − y) when y = 5.",
    "options": [
      "2900",
      "2975",
      "2925",
      "2995"
    ],
    "correct": 1,
    "answer": "2975",
    "solution": "Put y = 5 into y(y⁴ − y² − y).\n= 5(625 − 25 − 5) = 5 × 595.\n= 2975.",
    "exam": "NTPC - 9 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 200,
    "question": "If x + y = 19 and x − y = 7, then xy = ?",
    "options": [
      "13",
      "48",
      "78",
      "72"
    ],
    "correct": 2,
    "answer": "78",
    "solution": "Add x + y = 19 and x − y = 7: 2x = 26, so x = 13.\nThen y = 19 − 13 = 6.\nxy = 13 × 6 = 78.",
    "exam": "NTPC - 9 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 201,
    "question": "If a + 1/a = 12, then find the value of a² + 1/a².",
    "options": [
      "146",
      "140",
      "142",
      "144"
    ],
    "correct": 2,
    "answer": "142",
    "solution": "a² + 1/a² = (a + 1/a)² − 2\n= 144 − 2 = 142",
    "exam": "CGL - 10 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 202,
    "question": "If the sum of three numbers is 18 and the sum of their squares is 36, then find the difference between the sum of their cubes and three times of their product.",
    "options": [
      "1449",
      "−1494",
      "4149",
      "−1944"
    ],
    "correct": 3,
    "answer": "−1944",
    "solution": "ab + bc + ca = (18² − 36)/2 = 144\na³ + b³ + c³ − 3abc = (a + b + c)(a² + b² + c² − ab − bc − ca)\n= 18 × (36 − 144) = −1944",
    "exam": "CGL - 10 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 203,
    "question": "Find the values of x, y and z, so as to satisfy the equations given below:\nx + y + z = 12; x + y − z = 6; x − y + z = 4",
    "options": [
      "x = 5, y = 4, z = −3",
      "x = 5, y = −4, z = 3",
      "x = 5, y = −4, z = −3",
      "x = 5, y = 4, z = 3"
    ],
    "correct": 3,
    "answer": "x = 5, y = 4, z = 3",
    "solution": "Subtract the second from the first: 2z = 6, z = 3\nSubtract the third from the first: 2y = 8, y = 4\nx = 12 − 4 − 3 = 5",
    "exam": "CGL - 10 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 204,
    "question": "If √x + 1/√x = 7, then the value of x + 1/x is equal to:",
    "options": [
      "47",
      "51",
      "45",
      "49"
    ],
    "correct": 0,
    "answer": "47",
    "solution": "Square both sides: x + 2 + 1/x = 49\nx + 1/x = 47",
    "exam": "CGL - 10 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 205,
    "question": "If x² + y² = 280 and xy = 120, then find the value of (x − y)/(x + y).",
    "options": [
      "√15",
      "√13",
      "1/√15",
      "1/√13"
    ],
    "correct": 3,
    "answer": "1/√13",
    "solution": "(x − y)² = 280 − 240 = 40\n(x + y)² = 280 + 240 = 520\nRatio = √(40/520) = √(1/13) = 1/√13",
    "exam": "CGL - 10 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 206,
    "question": "For what value of k will the lines 2x + 7ky − 8 = 0 and x + y − 9 = 0 have no solution?",
    "options": [
      "8/9",
      "1/2",
      "2/7",
      "9/7"
    ],
    "correct": 2,
    "answer": "2/7",
    "solution": "No solution needs parallel lines: 2/1 = 7k/1 ≠ −8/−9\n7k = 2, so k = 2/7",
    "exam": "CGL - 10 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 207,
    "question": "The area of a square is 16x² + 40x + 25 square units. Find the perimeter of the square.",
    "options": [
      "3(8x + 10)",
      "3(10x + 8)",
      "2(10x + 8)",
      "2(8x + 10)"
    ],
    "correct": 3,
    "answer": "2(8x + 10)",
    "solution": "16x² + 40x + 25 = (4x + 5)²\nSide = 4x + 5\nPerimeter = 4(4x + 5) = 2(8x + 10)",
    "exam": "CGL - 10 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 208,
    "question": "If x + 1/x = 2√10, where x > 1, then the value of (x³ − 1/x³) is:",
    "options": [
      "198",
      "234",
      "216",
      "221"
    ],
    "correct": 1,
    "answer": "234",
    "solution": "(x − 1/x)² = (x + 1/x)² − 4 = 40 − 4 = 36\nx > 1, so x − 1/x = 6\nx³ − 1/x³ = 6³ + 3 × 6 = 216 + 18 = 234",
    "exam": "CGL - 11 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 209,
    "question": "Solve the given set of three equations to get the value of the unknowns:\nx + 2z = 3\nx + 2y + 3z = 5\n3x − 5z = −13",
    "options": [
      "x = 0, y = −1, z = 2",
      "x = 2, y = 0, z = −1",
      "x = −1, y = 0, z = 2",
      "x = −1, y = 2, z = 0"
    ],
    "correct": 2,
    "answer": "x = −1, y = 0, z = 2",
    "solution": "From the first, x = 3 − 2z\n3(3 − 2z) − 5z = −13 gives z = 2, x = −1\n−1 + 2y + 6 = 5 gives y = 0",
    "exam": "CGL - 11 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 210,
    "question": "Mrudula starts her job with a certain monthly salary and earns a fixed increment every year. If her salary was ₹28,400 after six years of service and ₹52,997 after fifteen years, find her annual increment.",
    "options": [
      "₹1,824",
      "₹12,002",
      "₹1,200",
      "₹2,733"
    ],
    "correct": 3,
    "answer": "₹2,733",
    "solution": "From year 6 to year 15 there are 9 increments\n52997 − 28400 = 24597\nIncrement = 24597 ÷ 9 = ₹2,733",
    "exam": "CGL - 11 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 211,
    "question": "The value of the expression (1.55² + 0.55² + 1.55 × 0.55) is equal to:",
    "options": [
      "1.55³ + 0.55³",
      "1.55² + 0.55²",
      "1.55² − 0.55²",
      "1.55³ − 0.55³"
    ],
    "correct": 3,
    "answer": "1.55³ − 0.55³",
    "solution": "a³ − b³ = (a − b)(a² + ab + b²)\nHere a − b = 1.55 − 0.55 = 1\nSo a² + ab + b² = 1.55³ − 0.55³",
    "exam": "CGL - 11 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 212,
    "question": "If 0.4x + 0.16y = 1.7 and 0.3x + 0.12y = 3.4, then which of the following is correct?",
    "options": [
      "The system has unique solution.",
      "The system has finitely many solutions but not unique.",
      "The system has infinitely many solutions.",
      "The system has no solution."
    ],
    "correct": 3,
    "answer": "The system has no solution.",
    "solution": "0.4/0.3 = 4/3 and 0.16/0.12 = 4/3\nBut 1.7/3.4 = 1/2, not 4/3\nParallel lines, so no solution",
    "exam": "CGL - 11 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 213,
    "question": "Naman bought few apples for ₹720 from a shop. He negotiated the price and the shopkeeper reduced it by ₹2 per apple. Due to this Naman could buy four more apples than what he had bought earlier. How many apples did he originally buy?",
    "options": [
      "36",
      "44",
      "40",
      "48"
    ],
    "correct": 0,
    "answer": "36",
    "solution": "Let he buy x apples: 720/x − 720/(x + 4) = 2\n720 × 4 = 2x(x + 4), so x² + 4x − 1440 = 0\n(x + 40)(x − 36) = 0, so x = 36",
    "exam": "CGL - 11 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 214,
    "question": "If x + 1/(9x) = 3, then the value of 9x² + 1/(9x²) is:",
    "options": [
      "81",
      "79",
      "77",
      "87"
    ],
    "correct": 1,
    "answer": "79",
    "solution": "Multiply by 3: 3x + 1/(3x) = 9\nSquare: 9x² + 1/(9x²) + 2 = 81\n9x² + 1/(9x²) = 79",
    "exam": "CGL - 11 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 215,
    "question": "Simplify the following expression: (3/a + 3a)(9/a² − 9 + 9a²) if a = 1",
    "options": [
      "54",
      "81",
      "63",
      "27"
    ],
    "correct": 0,
    "answer": "54",
    "solution": "At a = 1: 3/a + 3a = 3 + 3 = 6\n9/a² − 9 + 9a² = 9 − 9 + 9 = 9\nValue = 6 × 9 = 54",
    "exam": "CGL - 11 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 216,
    "question": "Let t = 2/5, then the value of the expression t³ + (3/5)³ + (9/5)t is:",
    "options": [
      "1/2",
      "2",
      "1/5",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "Let a = 2/5, b = 3/5, so a + b = 1\n(9/5)t = 3 × (3/5) × (2/5) × 1 = 3ab(a + b)\nExpression = a³ + b³ + 3ab(a + b) = (a + b)³ = 1",
    "exam": "CGL - 12 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 217,
    "question": "If x + 1/x = 15, then the value of (7x² − 9x + 7)/(x² − x + 1) is:",
    "options": [
      "-22/7",
      "22/7",
      "-48/7",
      "48/7"
    ],
    "correct": 3,
    "answer": "48/7",
    "solution": "Divide top and bottom by x\n= (7(x + 1/x) − 9)/((x + 1/x) − 1)\n= (105 − 9)/(15 − 1) = 96/14 = 48/7",
    "exam": "CGL - 12 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 218,
    "question": "A payment of ₹120 is made with ₹10, ₹5 and ₹2 coins. A total of 25 coins are used. Which of the following is the number of ₹10 coins used in the payment?",
    "options": [
      "10",
      "4",
      "8",
      "6"
    ],
    "correct": 2,
    "answer": "8",
    "solution": "Let coins be a (₹10), b (₹5), c (₹2): 10a + 5b + 2c = 120, a + b + c = 25\nTry a = 8: 5b + 2c = 40 and b + c = 17, so 3b = 6, b = 2, c = 15\nOther options give non-whole b, so a = 8",
    "exam": "CGL - 12 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 219,
    "question": "If m + n = 24, then (m − 16)³ + (n − 8)³ is ____.",
    "options": [
      "0",
      "320",
      "576",
      "40"
    ],
    "correct": 0,
    "answer": "0",
    "solution": "Let a = m − 16, b = n − 8; a + b = m + n − 24 = 0\nSo b = −a, and a³ + b³ = a³ − a³ = 0",
    "exam": "CGL - 12 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 220,
    "question": "In a garden, there are 6 daisy plants the first year. Each year, a gardener adds 3 new daisy plants. He has 26 jasmine plants the first year and loses 2 each year. When will the number of daisy plants equal to the number of jasmine plants after the first year?",
    "options": [
      "6 years",
      "4 years",
      "5 years",
      "2 years"
    ],
    "correct": 1,
    "answer": "4 years",
    "solution": "After n years: daisies = 6 + 3n, jasmines = 26 − 2n\n6 + 3n = 26 − 2n, so 5n = 20 and n = 4\nBoth have 18 plants after 4 years",
    "exam": "CGL - 12 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 221,
    "question": "For the following equations, what are the values of a and b to have infinitely many solutions?\nax + by = 2\n3x − (5 − 2a)y = 6",
    "options": [
      "a = 1, b = −1",
      "a = −1, b = −1",
      "a = −1, b = 1",
      "a = 1, b = 1"
    ],
    "correct": 0,
    "answer": "a = 1, b = −1",
    "solution": "Infinite solutions: a/3 = b/(−(5 − 2a)) = 2/6\na/3 = 1/3, so a = 1\nb = −(5 − 2)/3 = −1",
    "exam": "CGL - 12 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 222,
    "question": "Which of the following is the sum of the values of a and b if the equations 2x + y = a, 8x + by = 12 have infinite solutions?",
    "options": [
      "16",
      "9",
      "7",
      "18"
    ],
    "correct": 2,
    "answer": "7",
    "solution": "Infinite solutions: 2/8 = 1/b = a/12\nb = 4 and a = 3\na + b = 7",
    "exam": "CGL - 12 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 223,
    "question": "If a² + b² + c² = 2(a + c − 1), then the value of a³ + b³ + c³ = ?",
    "options": [
      "0",
      "2",
      "4",
      "1"
    ],
    "correct": 1,
    "answer": "2",
    "solution": "a² − 2a + 1 + b² + c² − 2c + 1 = 0\n(a − 1)² + b² + (c − 1)² = 0, so a = 1, b = 0, c = 1\na³ + b³ + c³ = 2",
    "exam": "CGL - 12 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 224,
    "question": "Find the values of x, y and z, so as to satisfy the equations given below:\n5x − 3y + 7z = 22; 3x − 5y − 2z = −46; 2x − 2y + 5z = 24",
    "options": [
      "x = −5, y = 3, z = −8",
      "x = 5, y = −8, z = 3",
      "x = −5, y = 3, z = 8",
      "x = −5, y = −3, z = 8"
    ],
    "correct": 2,
    "answer": "x = −5, y = 3, z = 8",
    "solution": "Check x = −5, y = 3, z = 8:\n5(−5) − 9 + 56 = 22 ✓\n−15 − 15 − 16 = −46 ✓\n−10 − 6 + 40 = 24 ✓",
    "exam": "CGL - 12 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 225,
    "question": "Simplify the following expression: [(x − y)³ + (y − z)³ + (z − x)³] / [(x − y)(y − z)(z − x)]",
    "options": [
      "3",
      "2",
      "1",
      "0"
    ],
    "correct": 0,
    "answer": "3",
    "solution": "Let a = x − y, b = y − z, c = z − x; a + b + c = 0\nWhen a + b + c = 0, a³ + b³ + c³ = 3abc\nExpression = 3abc/abc = 3",
    "exam": "CGL - 13 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 226,
    "question": "At a cafe, Rama bought drinks for her 7 friends at ₹240. Some of them wanted coffee, while others wanted black tea. A regular cup of coffee cost ₹40 and a regular cup of black tea cost ₹30. How many cups of tea did she purchase?",
    "options": [
      "5",
      "6",
      "3",
      "4"
    ],
    "correct": 3,
    "answer": "4",
    "solution": "Let tea cups = t, coffee = 7 − t\n40(7 − t) + 30t = 240\n280 − 10t = 240, so t = 4",
    "exam": "CGL - 13 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 227,
    "question": "The solution of the following equations is:\n5x + 4y − 8z = 1\n7x − 9y + z = −1\n2x + 3y − 4z = 1",
    "options": [
      "x = 1, y = 1, z = −1",
      "x = 1, y = 1, z = 1",
      "x = −1, y = 1, z = 1",
      "x = 1, y = −1, z = 1"
    ],
    "correct": 1,
    "answer": "x = 1, y = 1, z = 1",
    "solution": "Check x = y = z = 1:\n5 + 4 − 8 = 1 ✓\n7 − 9 + 1 = −1 ✓\n2 + 3 − 4 = 1 ✓",
    "exam": "CGL - 13 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 228,
    "question": "Let a + b = 1, then the value of (1/a² + 1/b² + 2/ab) is:",
    "options": [
      "1/(a²b)",
      "1/(a²b²)",
      "1/(ab²)",
      "1/(ab)"
    ],
    "correct": 1,
    "answer": "1/(a²b²)",
    "solution": "1/a² + 1/b² + 2/ab = (1/a + 1/b)²\n= ((a + b)/ab)²\n= (1/ab)² = 1/(a²b²)",
    "exam": "CGL - 13 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 229,
    "question": "For which of the following values of a and b do the given equations have NO solution?\nx − ay = 2 − a\n(1 − a)x + 6y = a + b",
    "options": [
      "a = 3, b ≠ 1",
      "a = −3, b ≠ 1",
      "a = −3, b ≠ −1",
      "a = 3, b ≠ −1"
    ],
    "correct": 3,
    "answer": "a = 3, b ≠ −1",
    "solution": "No solution: 1/(1 − a) = −a/6 ≠ (2 − a)/(a + b)\n−a(1 − a) = 6 gives a² − a − 6 = 0, so a = 3 or −2\nWith a = 3: ratio = −1/2, and (2 − 3)/(3 + b) ≠ −1/2\nSo 3 + b ≠ 2, i.e. b ≠ −1",
    "exam": "CGL - 13 Sep 2024 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 230,
    "question": "Simplify: (25a² − 10ab − 48b²)/(5a + 6b) × (5a + 8b)",
    "options": [
      "(5a + 8b)²",
      "25a² − 64b²",
      "(5a − 8b)²",
      "25a² − 36b²"
    ],
    "correct": 1,
    "answer": "25a² − 64b²",
    "solution": "25a² − 10ab − 48b² = (5a + 6b)(5a − 8b)\nDivide by (5a + 6b): 5a − 8b\n(5a − 8b)(5a + 8b) = 25a² − 64b²",
    "exam": "CGL - 13 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 231,
    "question": "2 biscuits and 1 chocolate cost ₹69. 2 chocolates and 3 cups of coffee cost ₹127. 3 biscuits, 4 chocolates and 2 cups of coffee cost ₹229. Find the total cost (in ₹) of 5 biscuits, 5 chocolates and 5 cups of coffee.",
    "options": [
      "355",
      "375",
      "304",
      "345"
    ],
    "correct": 0,
    "answer": "355",
    "solution": "2b + c = 69, 2c + 3f = 127, 3b + 4c + 2f = 229\nSubstitute b = (69 − c)/2 and f = (127 − 2c)/3 in the third: 1129 + 7c = 1374, so c = 35\nb = 17, f = 19\n5(b + c + f) = 5 × 71 = ₹355",
    "exam": "CGL - 13 Sep 2024 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 232,
    "question": "Simplify the following expression.\n(g − h)² − (g + h)² + 4gh",
    "options": [
      "−4gh",
      "4",
      "0",
      "4gh"
    ],
    "correct": 2,
    "answer": "0",
    "solution": "(g − h)² − (g + h)² = −4gh\n−4gh + 4gh = 0",
    "exam": "CGL - 13 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 233,
    "question": "If x > 1 and x² + 1/x² = 83, then x³ − 1/x³ is:",
    "options": [
      "876",
      "884",
      "756",
      "754"
    ],
    "correct": 2,
    "answer": "756",
    "solution": "(x − 1/x)² = 83 − 2 = 81, so x − 1/x = 9 (x > 1)\nx³ − 1/x³ = 9³ + 3 × 9\n= 729 + 27 = 756",
    "exam": "CGL - 17 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 234,
    "question": "For what value of k does the system of equations kx − 15y + 7 = 0 and 7x − 21y − 19 = 0 have NO solution?",
    "options": [
      "12",
      "25",
      "5",
      "6"
    ],
    "correct": 2,
    "answer": "5",
    "solution": "No solution: k/7 = −15/−21 ≠ 7/−19\nk/7 = 5/7, so k = 5",
    "exam": "CGL - 17 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 235,
    "question": "For what value of k does the system of equations 4x + 12y + 36 = 0 and 5x + ky + 45 = 0 have an infinite number of solutions?",
    "options": [
      "22",
      "20",
      "25",
      "15"
    ],
    "correct": 3,
    "answer": "15",
    "solution": "Infinite solutions: 4/5 = 12/k = 36/45\n12/k = 4/5, so k = 15",
    "exam": "CGL - 17 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 236,
    "question": "If 8a³ + b³ + 27c³ = 18abc, then the relation among a, b and c is:",
    "options": [
      "b + 3c = 2a",
      "b + 3c = −2a",
      "2a + 3c = b",
      "2a + b = 3c"
    ],
    "correct": 1,
    "answer": "b + 3c = −2a",
    "solution": "Write it as (2a)³ + b³ + (3c)³ = 3(2a)(b)(3c)\nx³ + y³ + z³ = 3xyz gives x + y + z = 0 (for unequal terms)\n2a + b + 3c = 0, so b + 3c = −2a",
    "exam": "CGL - 17 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 237,
    "question": "If a³ + 3a² + 3a = 7, then the value of a² + 2a is:",
    "options": [
      "4",
      "2",
      "3",
      "1"
    ],
    "correct": 2,
    "answer": "3",
    "solution": "Add 1: a³ + 3a² + 3a + 1 = 8, i.e. (a + 1)³ = 8\na + 1 = 2, so a = 1\na² + 2a = 1 + 2 = 3",
    "exam": "CGL - 17 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 238,
    "question": "If x is an integer such that x + 1/x = 65/8, then find the value of x − 1/x.",
    "options": [
      "63/6",
      "36/8",
      "63/8",
      "32/6"
    ],
    "correct": 2,
    "answer": "63/8",
    "solution": "65/8 = 8 + 1/8, so the integer x = 8\nx − 1/x = 8 − 1/8 = 63/8",
    "exam": "CGL - 17 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 239,
    "question": "When f(m) = m^5 + 5m^4 − 3m + 7 is divided by (m − 2), then the remainder is ____.",
    "options": [
      "5",
      "0",
      "7",
      "113"
    ],
    "correct": 3,
    "answer": "113",
    "solution": "Remainder theorem: remainder = f(2)\n= 32 + 80 − 6 + 7 = 113",
    "exam": "CGL - 17 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 240,
    "question": "There are y yellow marbles and b blue marbles in a box. 18% of the yellow marbles were added to 24% of the blue marbles, and the total was 30. Three times the number of yellow marbles exceeds two times the number of blue marbles by 200. What is the ratio of y² to b²?",
    "options": [
      "4 : 1",
      "6 : 5",
      "2 : 1",
      "5 : 2"
    ],
    "correct": 0,
    "answer": "4 : 1",
    "solution": "0.18y + 0.24b = 30, i.e. 9y + 12b = 1500\n3y − 2b = 200, i.e. 18y − 12b = 1200\nAdding: 27y = 2700, so y = 100 and b = 50\ny² : b² = 10000 : 2500 = 4 : 1",
    "exam": "CGL - 17 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 241,
    "question": "If x = 7 − 4√3, then find the value of (x² + 1/x²).",
    "options": [
      "188",
      "194",
      "186",
      "196"
    ],
    "correct": 1,
    "answer": "194",
    "solution": "1/x = 1/(7 − 4√3) = 7 + 4√3 (since 49 − 48 = 1)\nx + 1/x = 14\nx² + 1/x² = 14² − 2 = 194",
    "exam": "CGL - 18 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 242,
    "question": "If the system of the following equations has the value of the variables as three consecutive integers, then the value of a is ____.\nx − y + z = 2a\nx + 4y − 2z = 3(4 − a)\n2x − 3y + 4z = 6 − 2a",
    "options": [
      "2",
      "1",
      "4",
      "3"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "Try a = 1: x − y + z = 2, x + 4y − 2z = 9, 2x − 3y + 4z = 4\nFrom the first, x = 2 + y − z; substituting gives 5y − 3z = 7 and −y + 2z = 0\nSo y = 2z, 7z = 7, z = 1, y = 2, x = 3\nThese are consecutive integers, so a = 1",
    "exam": "CGL - 18 Sep 2024 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 243,
    "question": "If x + 1/x = 2, then find the value of (x^2723 + 1/x^3356).",
    "options": [
      "−1",
      "1",
      "0",
      "2"
    ],
    "correct": 3,
    "answer": "2",
    "solution": "x + 1/x = 2 gives (x − 1)² = 0, so x = 1\nAny power of 1 is 1\nValue = 1 + 1 = 2",
    "exam": "CGL - 18 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 244,
    "question": "If 3a + 2b = 27 and 27a³ + 8b³ = 1458, then find 2ab.",
    "options": [
      "72",
      "75",
      "70",
      "77"
    ],
    "correct": 1,
    "answer": "75",
    "solution": "(3a + 2b)³ = 27a³ + 8b³ + 18ab(3a + 2b)\n19683 = 1458 + 18ab × 27\n486ab = 18225, ab = 37.5\n2ab = 75",
    "exam": "CGL - 18 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 245,
    "question": "Simplify the given expression.\n(4x² + 9y² − 12xy)/(3y − 2x)",
    "options": [
      "3y − 2x",
      "2y − 3x",
      "3x − 2y",
      "2x − 3y"
    ],
    "correct": 0,
    "answer": "3y − 2x",
    "solution": "4x² + 9y² − 12xy = (3y − 2x)²\nDividing by (3y − 2x) gives 3y − 2x",
    "exam": "CGL - 18 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 246,
    "question": "Anna and Ben each have a collection of marbles. If Anna gives one marble to Ben, they will both have an equal number of marbles. Conversely, if Ben gives one marble to Anna, she will end up with three times the number of marbles that Ben has. What is the total number of marbles they both have?",
    "options": [
      "8",
      "11",
      "9",
      "10"
    ],
    "correct": 0,
    "answer": "8",
    "solution": "A − 1 = B + 1, so A = B + 2\nA + 1 = 3(B − 1) gives B + 3 = 3B − 3, so B = 3\nA = 5, total = 8",
    "exam": "CGL - 18 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 247,
    "question": "Each of Ravi and Kavita had some marbles. Kavita had 12 more marbles than Ravi had. If each of them had one more marble, then three times the number of marbles Kavita would then have had would have been equal to four times the number of marbles Ravi would then have had. How many marbles did Kavita actually have?",
    "options": [
      "51",
      "48",
      "43",
      "47"
    ],
    "correct": 3,
    "answer": "47",
    "solution": "K = R + 12\n3(K + 1) = 4(R + 1) gives 3R + 39 = 4R + 4\nR = 35, K = 47",
    "exam": "CGL - 19 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 248,
    "question": "What number should be subtracted from x³ − 4x² − 8x + 11 to make the number divisible by (x + 2)?",
    "options": [
      "9",
      "3",
      "5",
      "7"
    ],
    "correct": 1,
    "answer": "3",
    "solution": "Remainder on dividing by (x + 2) is f(−2)\nf(−2) = −8 − 16 + 16 + 11 = 3\nSubtract 3",
    "exam": "CGL - 19 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 249,
    "question": "If (a + 1/a) = 7√3, then what is the value of (a⁶ + a⁻⁶)?",
    "options": [
      "3048625",
      "3048542",
      "3048190",
      "3048132"
    ],
    "correct": 2,
    "answer": "3048190",
    "solution": "a² + 1/a² = (7√3)² − 2 = 145\na⁶ + 1/a⁶ = 145³ − 3 × 145\n= 3048625 − 435 = 3048190",
    "exam": "CGL - 19 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 250,
    "question": "If (x + 1/x) = 7, x > 0. The positive value of (x − 1/x) is:",
    "options": [
      "5√4",
      "3√5",
      "5√5",
      "4√5"
    ],
    "correct": 1,
    "answer": "3√5",
    "solution": "(x − 1/x)² = (x + 1/x)² − 4\n= 49 − 4 = 45\nx − 1/x = √45 = 3√5",
    "exam": "CGL - 19 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 251,
    "question": "For the equations ax + (a² + 1)y = 4 and 4x + ay = a², which of the following statements is TRUE?",
    "options": [
      "If a = 6, then x = 48, y = 4 are the solutions.",
      "If a = −12, then x = 48, y = 4 are the solutions.",
      "If a = 6, then x = 325/28, y = −25/28 are the solutions.",
      "If a = −12, then x = 325/28, y = −25/28 are the solutions."
    ],
    "correct": 1,
    "answer": "If a = −12, then x = 48, y = 4 are the solutions.",
    "solution": "With a = −12: −12x + 145y = 4 and 4x − 12y = 144\nCheck x = 48, y = 4: −576 + 580 = 4 ✓\n192 − 48 = 144 ✓\nSo a = −12 gives x = 48, y = 4",
    "exam": "CGL - 19 Sep 2024 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 252,
    "question": "In a rectangular field, the sum of the length and the breadth is 9 cm and area is 18 cm². If the length is 'a' and breadth is 'b', then find the value of (a² − ab + b²).",
    "options": [
      "18",
      "36",
      "24",
      "27"
    ],
    "correct": 3,
    "answer": "27",
    "solution": "a + b = 9, ab = 18\na² + b² = 81 − 36 = 45\na² − ab + b² = 45 − 18 = 27",
    "exam": "CGL - 19 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 253,
    "question": "Aman has certain number of notes of denomination ₹20 and ₹10 which amount to ₹390. If the numbers of notes of each kind are interchanged, then the new amount is ₹90 less than before. Find the number of notes of ₹20 denomination.",
    "options": [
      "16",
      "14",
      "15",
      "12"
    ],
    "correct": 0,
    "answer": "16",
    "solution": "Let a = ₹20 notes, b = ₹10 notes.\n20a + 10b = 390 and 10a + 20b = 300\nAdding: a + b = 23; subtracting: a − b = 9\na = 16",
    "exam": "CGL - 23 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 254,
    "question": "If a + b + c = 0, then the value of (a² + b² + 2ab) is equal to:",
    "options": [
      "−c",
      "c²",
      "c",
      "−c²"
    ],
    "correct": 1,
    "answer": "c²",
    "solution": "a² + b² + 2ab = (a + b)²\na + b = −c, so (a + b)² = c²",
    "exam": "CGL - 23 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 255,
    "question": "Ten chairs and six tables together cost ₹5,140; three chairs and two tables together cost ₹1,635. The cost of 1 chair and 1 table is:",
    "options": [
      "₹800",
      "₹700",
      "₹900",
      "₹600"
    ],
    "correct": 1,
    "answer": "₹700",
    "solution": "10c + 6t = 5140; 3 × (3c + 2t): 9c + 6t = 4905\nSubtract: c = 235\nt = (1635 − 705)/2 = 465\nc + t = ₹700",
    "exam": "CGL - 23 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 256,
    "question": "Let 3t − 1/(3t) = 3, then which of the following expressions has the value equal to 12?",
    "options": [
      "9t² + 1/(9t²) − 2",
      "9t² + 1/(9t²) + 2",
      "9t² + 1/(9t²) + 1",
      "9t² + 1/(9t²)"
    ],
    "correct": 2,
    "answer": "9t² + 1/(9t²) + 1",
    "solution": "Square: 9t² + 1/(9t²) − 2 = 9\n9t² + 1/(9t²) = 11\nSo 9t² + 1/(9t²) + 1 = 12",
    "exam": "CGL - 23 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 257,
    "question": "If 3x + 2y = 10 and 2xy = 7, then find the value of 3x − 2y (if 3x − 2y > 0).",
    "options": [
      "4",
      "6",
      "10",
      "8"
    ],
    "correct": 0,
    "answer": "4",
    "solution": "(3x − 2y)² = (3x + 2y)² − 24xy\n= 100 − 12 × 7 = 16\n3x − 2y = 4",
    "exam": "CGL - 23 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 258,
    "question": "A customer pays ₹975 in instalments. The payment is done each month ₹5 less than the previous month. If the first instalment is ₹100, how much time will be taken to pay the entire amount?",
    "options": [
      "26 months",
      "14 months",
      "27 months",
      "15 months"
    ],
    "correct": 3,
    "answer": "15 months",
    "solution": "AP: a = 100, d = −5; S = n/2 × [200 − 5(n − 1)] = 975\nn(205 − 5n) = 1950 → n² − 41n + 390 = 0\nn = 15 or 26; n = 26 would need negative instalments\nn = 15 months",
    "exam": "CGL - 23 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 259,
    "question": "What conclusion can be drawn about the solution of the following system of linear equations in two variables:\n3x + 2y = 7\n2x + 3y = 7",
    "options": [
      "More than two solution",
      "Infinite solutions",
      "Unique solution",
      "No solution"
    ],
    "correct": 2,
    "answer": "Unique solution",
    "solution": "a1/a2 = 3/2 and b1/b2 = 2/3\nSince 3/2 ≠ 2/3, the lines intersect at one point.\nUnique solution (x = 1, y = 1)",
    "exam": "CGL - 24 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 260,
    "question": "Simplify the following expression: (3x + 17 − 2y)(3x − 17 − 2y)",
    "options": [
      "9x² + 12xy + 4y² − 289",
      "9x² − 6xy + 4y² − 289",
      "9x² − 12xy + 4y² + 289",
      "9x² − 12xy + 4y² − 289"
    ],
    "correct": 3,
    "answer": "9x² − 12xy + 4y² − 289",
    "solution": "Write it as [(3x − 2y) + 17][(3x − 2y) − 17]\n= (3x − 2y)² − 17²\n= 9x² − 12xy + 4y² − 289",
    "exam": "CGL - 24 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 261,
    "question": "For what value of K does the following system have an infinite number of solutions?\nx + 2Ky − 8 = 0\n2x − y − 16 = 0",
    "options": [
      "4",
      "−1/2",
      "−1/4",
      "2"
    ],
    "correct": 2,
    "answer": "−1/4",
    "solution": "Infinite solutions: 1/2 = 2K/(−1) = (−8)/(−16)\n1/2 = −2K → K = −1/4",
    "exam": "CGL - 24 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 262,
    "question": "If two straight lines are coinciding with each other, then the number of points of intersection is/are:",
    "options": [
      "infinitely many points of intersection",
      "unique point of intersection",
      "finite number of point of intersection",
      "no points of intersection"
    ],
    "correct": 0,
    "answer": "infinitely many points of intersection",
    "solution": "Coinciding lines share every point\nSo they have infinitely many points of intersection",
    "exam": "CGL - 24 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 263,
    "question": "If a + b = c, then the expression a³ + b³ − c³ + 3abc will be equal to:",
    "options": [
      "0",
      "1",
      "3",
      "2"
    ],
    "correct": 0,
    "answer": "0",
    "solution": "a + b + (−c) = 0\nSo a³ + b³ + (−c)³ = 3ab(−c)\na³ + b³ − c³ + 3abc = 0",
    "exam": "CGL - 24 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 264,
    "question": "If x² + 7x + 8 = 0, then find the value of 4x/(x² − 5x + 8).",
    "options": [
      "−1/3",
      "1/6",
      "1/2",
      "−1/4"
    ],
    "correct": 0,
    "answer": "−1/3",
    "solution": "x² + 8 = −7x\nDenominator = −7x − 5x = −12x\n4x ÷ (−12x) = −1/3",
    "exam": "CGL - 25 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 265,
    "question": "If a³ + 1/a² = 2 (a > 0), then the value of a + 1/a is:",
    "options": [
      "2",
      "4",
      "1",
      "3"
    ],
    "correct": 0,
    "answer": "2",
    "solution": "Intended value: a = 1 satisfies the equation (1 + 1 = 2)\na + 1/a = 1 + 1 = 2",
    "exam": "CGL - 25 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 266,
    "question": "Find the values of 'a' and 'b' for which the system of equations 3x + y = 3 and (a − b)x + (a + b)y = 3a + b − 3 has infinite solutions.",
    "options": [
      "a = −3/2, b = 2",
      "a = 2, b = −3/2",
      "a = 3, b = −2/3",
      "a = 3, b = −3/2"
    ],
    "correct": 3,
    "answer": "a = 3, b = −3/2",
    "solution": "Need 3/(a − b) = 1/(a + b) = 3/(3a + b − 3)\nFirst two: 3a + 3b = a − b → a = −2b\nLast two: 3a + 3b = 3a + b − 3 → b = −3/2\na = 3",
    "exam": "CGL - 25 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 267,
    "question": "The relation between K1 and K2 for which the system of linear equations K1x + 3y = 8 and 4x + K2y = 16 represents coincident lines, is:",
    "options": [
      "K2 = 3K1",
      "K1 + K2 = 0",
      "K2 = K1",
      "K2 + 3K1 = 0"
    ],
    "correct": 0,
    "answer": "K2 = 3K1",
    "solution": "Coincident: K1/4 = 3/K2 = 8/16 = 1/2\nK1 = 2, K2 = 6\nSo K2 = 3K1",
    "exam": "CGL - 25 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 268,
    "question": "The value of (x + y)² + (x − y)² is equal to:",
    "options": [
      "4xy",
      "(2x + 2y)²",
      "2(x + y)²",
      "2(x² + y²)"
    ],
    "correct": 3,
    "answer": "2(x² + y²)",
    "solution": "(x² + 2xy + y²) + (x² − 2xy + y²)\n= 2x² + 2y² = 2(x² + y²)",
    "exam": "CGL - 25 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 269,
    "question": "Find the value of 'k' for which the system of equations 4x + 6y = 7 and 6x + (k + 4)y − 21 = 0 has a unique solution.",
    "options": [
      "k ≠ 5",
      "k ≠ 7",
      "k = 5",
      "k = 7"
    ],
    "correct": 0,
    "answer": "k ≠ 5",
    "solution": "Unique solution: 4/6 ≠ 6/(k + 4)\n4(k + 4) ≠ 36 → k ≠ 5",
    "exam": "CGL - 25 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 270,
    "question": "If a² + b² = 148 and ab = 54, then find the value of (a + b)/(a − b).",
    "options": [
      "2/√10",
      "8√7",
      "5√3",
      "8/√10"
    ],
    "correct": 3,
    "answer": "8/√10",
    "solution": "(a + b)² = 148 + 108 = 256 → a + b = 16\n(a − b)² = 148 − 108 = 40 → a − b = 2√10\nRatio = 16 ÷ 2√10 = 8/√10",
    "exam": "CGL - 25 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 271,
    "question": "Cindy bought 15 apples and 12 oranges and paid a sum of ₹447 for the purchase. Which of the statements given below is inconsistent with the information given in the previous statement, leading to no possible prices of the two fruits?",
    "options": [
      "Purchased 10 apples and 13 oranges and paid a sum of ₹353",
      "Purchased 25 apples and 20 oranges and paid a sum of ₹745",
      "Purchased 35 apples and 28 oranges and paid a sum of ₹1,029",
      "Purchased 12 apples and 8 oranges and paid a sum of ₹340"
    ],
    "correct": 2,
    "answer": "Purchased 35 apples and 28 oranges and paid a sum of ₹1,029",
    "solution": "35 : 28 = 15 : 12 × 7/3, so the cost must be 447 × 7/3 = 1043\n₹1,029 ≠ 1043 → parallel equations, no solution\n(25 : 20 gives 447 × 5/3 = 745, which is consistent)",
    "exam": "CGL - 25 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 272,
    "question": "Given a linear equation in two variables: 5x + 7y − 8 = 0, which of the following linear equations, along with the given equation, forms a system of linear equations having no solution?",
    "options": [
      "10x + 14y − 16 = 0",
      "5x + 7y − 16 = 0",
      "5x − 7y − 8 = 0",
      "7x + 5y − 8 = 0"
    ],
    "correct": 1,
    "answer": "5x + 7y − 16 = 0",
    "solution": "No solution needs a1/a2 = b1/b2 ≠ c1/c2 (parallel lines)\n5x + 7y − 16 = 0: 5/5 = 7/7 = 1 but −8/−16 = 1/2\nSo the lines are parallel and never meet",
    "exam": "CGL - 26 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 273,
    "question": "A number whose fifth part increased by 5 is equal to its third part decreased by 7. Find half of the number.",
    "options": [
      "150",
      "45",
      "80",
      "60"
    ],
    "correct": 1,
    "answer": "45",
    "solution": "x/5 + 5 = x/3 − 7\nx/3 − x/5 = 12, so 2x/15 = 12\nx = 90, half = 45",
    "exam": "CGL - 26 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 274,
    "question": "In a room, there are some chairs and some people. If on each chair, only one person is seated, then there is no chair for exactly one person. If on each chair, two persons sit, then there is one vacant chair. What is the number of chairs in the room?",
    "options": [
      "6",
      "7",
      "4",
      "3"
    ],
    "correct": 3,
    "answer": "3",
    "solution": "Let chairs = c, so people = c + 1\nWith two per chair, c − 1 chairs are used: 2(c − 1) = c + 1\nc = 3",
    "exam": "CGL - 26 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 275,
    "question": "If x = √6 + 2 and y = √6 − 2, then what is the value of (x/y + y/x)² − 3?",
    "options": [
      "22",
      "35",
      "42",
      "97"
    ],
    "correct": 3,
    "answer": "97",
    "solution": "xy = 6 − 4 = 2\nx² + y² = 2(6 + 4) = 20\nx/y + y/x = (x² + y²)/xy = 10\nValue = 10² − 3 = 97",
    "exam": "CGL - 26 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 276,
    "question": "If 2a − b = 3 and 8a³ − b³ = 999, then find the value of 4a² − b².",
    "options": [
      "61",
      "65",
      "67",
      "63"
    ],
    "correct": 3,
    "answer": "63",
    "solution": "8a³ − b³ = (2a − b)(4a² + 2ab + b²), so 4a² + 2ab + b² = 333\n(2a − b)² = 4a² − 4ab + b² = 9\nSubtract: 6ab = 324, ab = 54, so 4a² + b² = 225\n(2a + b)² = 225 + 216 = 441, so 2a + b = 21\n4a² − b² = 3 × 21 = 63",
    "exam": "CGL - 26 Sep 2024 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 277,
    "question": "If x/(x² − 2x + 1) = 1/3, then the value of x³ + 1/x³ is:",
    "options": [
      "110",
      "180",
      "160",
      "130"
    ],
    "correct": 0,
    "answer": "110",
    "solution": "x² − 2x + 1 = 3x, so x² − 5x + 1 = 0\nDivide by x: x + 1/x = 5\nx³ + 1/x³ = 5³ − 3 × 5 = 110",
    "exam": "CGL - 26 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 278,
    "question": "Find the value of the unknowns:\nx + 1.5y + 2z = 5.5\nx + 5y + 7z = 15\n3x + 11y + 13z = 25",
    "options": [
      "x = 4, y = −3, z = 2",
      "x = −3, y = 2, z = 4",
      "x = 2, y = −3, z = 4",
      "x = 2, y = 4, z = −3"
    ],
    "correct": 2,
    "answer": "x = 2, y = −3, z = 4",
    "solution": "Check x = 2, y = −3, z = 4:\n2 − 4.5 + 8 = 5.5\n2 − 15 + 28 = 15\n6 − 33 + 52 = 25, so all three hold",
    "exam": "CGL - 26 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 279,
    "question": "Simplify (4x² − 49y²)/(2x + 7y) + 7y − 2x",
    "options": [
      "0",
      "4x",
      "7y",
      "4x − 14y"
    ],
    "correct": 0,
    "answer": "0",
    "solution": "4x² − 49y² = (2x − 7y)(2x + 7y)\nFraction = 2x − 7y\n2x − 7y + 7y − 2x = 0",
    "exam": "CGL - 26 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 280,
    "question": "R pays ₹100 to P with ₹5, ₹2 and ₹1 coins. The total number of coins used for paying are 40. What is the number of coins of denomination ₹5 in the payment?",
    "options": [
      "13",
      "17",
      "16",
      "18"
    ],
    "correct": 0,
    "answer": "13",
    "solution": "5a + 2b + c = 100 and a + b + c = 40\nSubtract: 4a + b = 60\nb ≥ 0 needs a ≤ 15, so only 13 fits\na = 13, b = 8, c = 19",
    "exam": "CGL - 9 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 281,
    "question": "Simplify (x² − 9)/(x + 3)",
    "options": [
      "x − 9",
      "x + 3",
      "x − 3",
      "√(x² − 9)"
    ],
    "correct": 2,
    "answer": "x − 3",
    "solution": "x² − 9 = (x − 3)(x + 3)\nCancel (x + 3) → x − 3",
    "exam": "CGL - 9 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 282,
    "question": "Simplify (x³ + 15x² + 75x + 125)/(x² − 25) × (x − 5).",
    "options": [
      "x² + 5x + 25",
      "x² − 25",
      "x² + 10x + 25",
      "x² + 25"
    ],
    "correct": 2,
    "answer": "x² + 10x + 25",
    "solution": "x³ + 15x² + 75x + 125 = (x + 5)³\nx² − 25 = (x − 5)(x + 5)\nExpression = (x + 5)³ ÷ [(x − 5)(x + 5)] × (x − 5) = (x + 5)²\n= x² + 10x + 25",
    "exam": "CGL - 9 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 283,
    "question": "Simplify: [(8.3)³ + (9.2)³ + (6.1)³ − 3 × 8.3 × 9.2 × 6.1] / [(8.3)² + (9.2)² + (6.1)² − 8.3 × 9.2 − 9.2 × 6.1 − 6.1 × 8.3]",
    "options": [
      "30.2",
      "25.5",
      "28.7",
      "23.6"
    ],
    "correct": 3,
    "answer": "23.6",
    "solution": "a³ + b³ + c³ − 3abc = (a + b + c)(a² + b² + c² − ab − bc − ca)\nSo the expression = a + b + c\n= 8.3 + 9.2 + 6.1 = 23.6",
    "exam": "CGL - 9 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 284,
    "question": "If x, y and z are positive numbers and x + y + z = 1, then the least value of 1/x + 1/y + 1/z is:",
    "options": [
      "11",
      "7",
      "5",
      "9"
    ],
    "correct": 3,
    "answer": "9",
    "solution": "By AM ≥ HM: (x + y + z)/3 ≥ 3/(1/x + 1/y + 1/z)\n1/3 ≥ 3/(1/x + 1/y + 1/z), so the sum ≥ 9\nEquality at x = y = z = 1/3",
    "exam": "CGL - 9 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 285,
    "question": "Let a + b = 2c, then which of the following expressions is true?",
    "options": [
      "a² − ac = b² − bc",
      "a² + 2ac = b² + 2bc",
      "a² − 2bc = b² − 2ac",
      "a² + 2bc = b² + 2ac"
    ],
    "correct": 3,
    "answer": "a² + 2bc = b² + 2ac",
    "solution": "a² + 2bc = b² + 2ac means a² − b² = 2c(a − b)\nLeft side = (a − b)(a + b) = (a − b) × 2c\nSo it holds whenever a + b = 2c",
    "exam": "CGL - 9 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 286,
    "question": "If the equations 4x + (k − 2)y + 3 = 0 and (k − 2)x + 9y − 5 = 0 (k > 0) are parallel, then find the value of k² + 6.",
    "options": [
      "72",
      "68",
      "70",
      "64"
    ],
    "correct": 2,
    "answer": "70",
    "solution": "Parallel lines: 4/(k − 2) = (k − 2)/9\n(k − 2)² = 36, so k − 2 = 6 (k > 0 rules out k = −4)\nk = 8, k² + 6 = 70",
    "exam": "CGL - 9 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 287,
    "question": "Find the value of Y, if X − 2Y + 2Z = 16, X − Y + Z = 9 and 2X − 3Y − Z = 9.",
    "options": [
      "4",
      "2",
      "−4",
      "−3"
    ],
    "correct": 3,
    "answer": "−3",
    "solution": "From the second equation, X = 9 + Y − Z.\nSubstitute in the first: −Y + Z = 7\nSubstitute in the third: −Y − 3Z = −9\nSubtract: 4Z = 16 → Z = 4, so Y = Z − 7 = −3",
    "exam": "CGL Tier II - 18 Jan 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 288,
    "question": "If x = 8 + √5 and y = 8 − √5 then the value of x² + y² is:",
    "options": [
      "138",
      "143",
      "140",
      "124"
    ],
    "correct": 0,
    "answer": "138",
    "solution": "(a + b)² + (a − b)² = 2(a² + b²)\nx² + y² = 2(64 + 5) = 138",
    "exam": "CGL Tier II - 18 Jan 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 289,
    "question": "(a^7 × b^8 × c^7) ÷ (a^9 × b^5 × c^4) in simplified form is:",
    "options": [
      "(a^−5) × (b^−8) × (c^0)",
      "(a^−7) × (b²) × (c^−4)",
      "(a^−2) × (b³) × (c³)",
      "(a^0) × (b²) × (c¹)"
    ],
    "correct": 2,
    "answer": "(a^−2) × (b³) × (c³)",
    "solution": "Subtract the powers of the same base:\na^(7−9) = a^−2, b^(8−5) = b³, c^(7−4) = c³",
    "exam": "CGL Tier II - 18 Jan 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 290,
    "question": "Simplify (5z − 12y)² + (12z + 5y)² − 144z²",
    "options": [
      "25z² + 169y²",
      "23z² + 177y²",
      "23z² + 174y²",
      "30z² + 170y²"
    ],
    "correct": 0,
    "answer": "25z² + 169y²",
    "solution": "(5z − 12y)² = 25z² − 120yz + 144y²\n(12z + 5y)² = 144z² + 120yz + 25y²\nSum − 144z² = 25z² + 169y²",
    "exam": "CGL Tier II - 18 Jan 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 291,
    "question": "If x = 4 + √6 and y = 4 − √6 then the value of x² + y² is:",
    "options": [
      "51",
      "42",
      "44",
      "43"
    ],
    "correct": 2,
    "answer": "44",
    "solution": "(a + b)² + (a − b)² = 2(a² + b²)\nx² + y² = 2(16 + 6) = 44",
    "exam": "CGL Tier II - 20 Jan 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 292,
    "question": "Simplify (5z − 7y)² + (7z + 5y)² − 49z²",
    "options": [
      "30z² + 83y²",
      "35z² + 70y²",
      "26z² + 82y²",
      "25z² + 74y²"
    ],
    "correct": 3,
    "answer": "25z² + 74y²",
    "solution": "(5z − 7y)² = 25z² − 70yz + 49y²\n(7z + 5y)² = 49z² + 70yz + 25y²\nSum − 49z² = 25z² + 74y²",
    "exam": "CGL Tier II - 20 Jan 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 293,
    "question": "(a^5 × b³ × c^7) ÷ (a^4 × b^8 × c^9) in simplified form is:",
    "options": [
      "(a^−1) × (b^4) × (c^−5)",
      "(a¹) × (b^−5) × (c^−2)",
      "(a^−3) × (b^−10) × (c^−4)",
      "(a^6) × (b^6) × (c^−4)"
    ],
    "correct": 1,
    "answer": "(a¹) × (b^−5) × (c^−2)",
    "solution": "Subtract the powers of the same base:\na^(5−4) = a¹, b^(3−8) = b^−5, c^(7−9) = c^−2",
    "exam": "CGL Tier II - 20 Jan 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 294,
    "question": "The cost of 21 pencils and 9 pens is ₹276, and the cost of 6 pencils and 3 pens is ₹84. What is the cost of 1 pencil and 1 pen?",
    "options": [
      "₹40",
      "₹10",
      "₹30",
      "₹20"
    ],
    "correct": 3,
    "answer": "₹20",
    "solution": "21p + 9c = 276 and 6p + 3c = 84.\nMultiply the second by 3: 18p + 9c = 252.\nSubtract: 3p = 24 → p = 8; then 3c = 84 − 48 → c = 12.\np + c = ₹20",
    "exam": "CHSL - 10 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 295,
    "question": "The sum of two numbers is 76. Three times the larger number is 46 more than four times the smaller number. Find the two numbers.",
    "options": [
      "44 and 32",
      "35 and 41",
      "50 and 26",
      "40 and 36"
    ],
    "correct": 2,
    "answer": "50 and 26",
    "solution": "x + y = 76 and 3x = 4y + 46.\n3x − 4(76 − x) = 46 → 7x = 350 → x = 50\ny = 76 − 50 = 26",
    "exam": "CHSL - 11 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 296,
    "question": "The sum of the digits of a two-digit number is 9. The number obtained by interchanging its digits is 45 more than the given number. Find the original number.",
    "options": [
      "36",
      "27",
      "54",
      "18"
    ],
    "correct": 1,
    "answer": "27",
    "solution": "Let the number be 10a + b with a + b = 9.\n(10b + a) − (10a + b) = 9(b − a) = 45 → b − a = 5\na = 2, b = 7 → number = 27",
    "exam": "CHSL - 11 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 297,
    "question": "Divide 25 into two parts such that 4 times the smaller part plus 6 times the larger part equals 130. Find the larger part.",
    "options": [
      "14",
      "13",
      "20",
      "15"
    ],
    "correct": 3,
    "answer": "15",
    "solution": "Let the smaller part be x; larger = 25 − x.\n4x + 6(25 − x) = 130 → 150 − 2x = 130 → x = 10\nLarger part = 15",
    "exam": "CHSL - 11 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 298,
    "question": "The graphs of the two linear equations x + 2y = 15 and 4x + 8y = 13 will be ________.",
    "options": [
      "parallel",
      "intersecting at two points",
      "coincident",
      "intersecting at one point"
    ],
    "correct": 0,
    "answer": "parallel",
    "solution": "Ratios: 1/4 = 2/8, but 15/13 ≠ 1/4\na₁/a₂ = b₁/b₂ ≠ c₁/c₂ means no solution\nSo the lines are parallel",
    "exam": "CHSL - 2 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 299,
    "question": "Solve the following system of linear equations.\nx + y + z = 15, 2x − y + z = 12 and x − y − z = −1",
    "options": [
      "x = 7, y = 2, z = 3",
      "x = 7, y = 5, z = 3",
      "x = 7, y = 5, z = 1",
      "x = 2, y = 5, z = 3"
    ],
    "correct": 1,
    "answer": "x = 7, y = 5, z = 3",
    "solution": "Add the first and third: 2x = 14 → x = 7\nThen y + z = 8 and −y + z = 12 − 14 = −2\nz = 3, y = 5",
    "exam": "CHSL - 3 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 300,
    "question": "An exam has 160 multiple-choice questions. 4 marks are awarded for a correct answer and 1 mark is deducted from the total marks of correct answers for each wrong or unattempted question. If a candidate scored 400 marks in the exam, how many questions did he answer correctly?",
    "options": [
      "112",
      "110",
      "115",
      "120"
    ],
    "correct": 0,
    "answer": "112",
    "solution": "Let correct answers = c; the other 160 − c lose 1 mark each\n4c − (160 − c) = 400\n5c = 560 → c = 112",
    "exam": "CHSL - 3 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 301,
    "question": "If the average of a number and its reciprocal is 2, then the average of the cube of the number and the reciprocal of the cube will be equal to ________.",
    "options": [
      "28",
      "26",
      "36",
      "48"
    ],
    "correct": 1,
    "answer": "26",
    "solution": "x + 1/x = 4\nx³ + 1/x³ = (x + 1/x)³ − 3(x + 1/x) = 64 − 12 = 52\nAverage = 52 ÷ 2 = 26",
    "exam": "CHSL - 4 Jul 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 302,
    "question": "Find the remainder when 2x³ − 3x² + 6x − 4 is divided by 2x − 3.",
    "options": [
      "−5",
      "5",
      "6",
      "−6"
    ],
    "correct": 1,
    "answer": "5",
    "solution": "By remainder theorem, put x = 3/2\n2(27/8) − 3(9/4) + 6(3/2) − 4\n= 27/4 − 27/4 + 9 − 4 = 5",
    "exam": "CHSL - 4 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 303,
    "question": "For what value of k does the following pair of linear equations have infinitely many solutions?\nkx + 3y − (k − 3) = 0\n12x + ky − k = 0",
    "options": [
      "4",
      "12",
      "6",
      "2"
    ],
    "correct": 2,
    "answer": "6",
    "solution": "Need k/12 = 3/k = (k − 3)/k\nk/12 = 3/k gives k² = 36, k = ±6\n3/k = (k − 3)/k gives k = 6\nSo k = 6",
    "exam": "CHSL - 4 Jul 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 304,
    "question": "Raju has ₹11,000 and starts saving ₹5,000 per week to buy a new laptop. At the same time, Ramesh has ₹60,000 and starts spending ₹2,000 per week on materials for his art work. Will there be a week when they will have the same amount of money?",
    "options": [
      "Yes, after 7 weeks",
      "Yes, after 6 weeks",
      "Yes, after 5 weeks",
      "No, they will never have the same amount"
    ],
    "correct": 1,
    "answer": "Yes, after 6 weeks",
    "solution": "The gap shrinks by 5000 + 2000 = ₹7,000 each week\nGap = 60000 − 11000 = 49000, which needs 7 weekly changes\nBoth start at once, so the first change happens at the start and the 7th change comes after 6 weeks\nAnswer: Yes, after 6 weeks",
    "exam": "CHSL - 5 Jul 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 305,
    "question": "In an election, voters have the option to vote for one of three candidates. They also have the option of choosing 'None Of The Above' (NOTA) to reject all candidates. The three candidates together get 6 times the votes of NOTA. The winner gets twice the votes of the second runner-up. The first runner-up gets 900 votes more than NOTA and beats the second runner-up by 150 votes. Find the total number of votes cast.",
    "options": [
      "11025",
      "11577",
      "15177",
      "17715"
    ],
    "correct": 0,
    "answer": "11025",
    "solution": "Let NOTA = n. First runner-up = n + 900, second runner-up = n + 750, winner = 2n + 1500\nCandidates total = 4n + 3150 = 6n → n = 1575\nTotal votes = 6n + n = 7 × 1575 = 11025",
    "exam": "CHSL - 5 Jul 2024 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 306,
    "question": "Simplify.\n4 1/4 × 4 1/4 − 2 × 4 1/4 × 1/4 + 1/4 × 1/4",
    "options": [
      "64",
      "16",
      "32",
      "4"
    ],
    "correct": 1,
    "answer": "16",
    "solution": "This is a² − 2ab + b² = (a − b)² with a = 4 1/4, b = 1/4\n(4 1/4 − 1/4)² = 4² = 16",
    "exam": "CHSL - 8 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 307,
    "question": "8 apples and 10 oranges weigh 5 kg. 12 apples and 20 oranges weigh 9 kg. What will be the weight (in kg, rounded to the nearest integer) of 15 apples and 24 oranges?",
    "options": [
      "13",
      "11",
      "10",
      "16"
    ],
    "correct": 1,
    "answer": "11",
    "solution": "Double the first: 16a + 20o = 10; subtract the second: 4a = 1 → a = 0.25\n10o = 5 − 2 = 3 → o = 0.3\n15 × 0.25 + 24 × 0.3 = 3.75 + 7.2 = 10.95 ≈ 11 kg",
    "exam": "CHSL - 8 Jul 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 308,
    "question": "If the point of intersection of the equations 3p − 2q + 23 = 0 and −2p + q − 13 = 0 on a graph is (p, q), then the value of (3p + q) is ___.",
    "options": [
      "2",
      "−1",
      "−2",
      "1"
    ],
    "correct": 2,
    "answer": "−2",
    "solution": "From the second equation, q = 2p + 13\n3p − 2(2p + 13) + 23 = 0 → −p − 3 = 0 → p = −3\nq = 7\n3p + q = −9 + 7 = −2",
    "exam": "CHSL - 9 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 309,
    "question": "Simplify (2z − 5y)² + (5z + 2y)² − 25z².",
    "options": [
      "29y² + 4z²",
      "29y² − 4z²",
      "19y² − 4z²",
      "19y² + 4z²"
    ],
    "correct": 0,
    "answer": "29y² + 4z²",
    "solution": "(2z − 5y)² = 4z² − 20yz + 25y²\n(5z + 2y)² = 25z² + 20yz + 4y²\nSum − 25z² = 29y² + 4z²",
    "exam": "CHSL Tier II - 18 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 310,
    "question": "A number 37 is divided into two parts such that 5 times one part and 11 times the other together equal 227. Find the value of 9 times the smaller number.",
    "options": [
      "63",
      "61",
      "62",
      "60"
    ],
    "correct": 0,
    "answer": "63",
    "solution": "Let the parts be x and 37 − x.\n5x + 11(37 − x) = 227 → 407 − 6x = 227 → x = 30\nOther part = 7 (smaller)\n9 × 7 = 63",
    "exam": "CHSL Tier II - 18 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 311,
    "question": "If the polynomials (2x³ + ax² + 3x − 5) and (x³ + x² − 2x + a) leave the same remainder when divided by (x − 2), find the remainder.",
    "options": [
      "4",
      "2",
      "3",
      "5"
    ],
    "correct": 3,
    "answer": "5",
    "solution": "Put x = 2: first gives 16 + 4a + 6 − 5 = 17 + 4a\nSecond gives 8 + 4 − 4 + a = 8 + a\n17 + 4a = 8 + a, so a = −3\nRemainder = 8 − 3 = 5",
    "exam": "CPO - 28 Jun 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 312,
    "question": "If a/b + b/a = 1, a ≠ 0, b ≠ 0, then find the value of (a³ + b³)/(3ab).",
    "options": [
      "3",
      "2",
      "−3",
      "0"
    ],
    "correct": 3,
    "answer": "0",
    "solution": "a/b + b/a = 1 gives a² + b² = ab, so a² − ab + b² = 0\na³ + b³ = (a + b)(a² − ab + b²) = 0\nSo the value is 0",
    "exam": "CPO - 28 Jun 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 313,
    "question": "If x = 11, then the value of (x^5 − 12x^4 + 12x³ − 12x² + 12x − 1) is:",
    "options": [
      "14",
      "9",
      "8",
      "10"
    ],
    "correct": 3,
    "answer": "10",
    "solution": "Write 12 = x + 1\nx^5 − (x+1)x^4 + (x+1)x³ − (x+1)x² + (x+1)x − 1\nTerms cancel pairwise, leaving x − 1\n= 11 − 1 = 10",
    "exam": "CPO - 28 Jun 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 314,
    "question": "Determine the value of the product (4a + 3b)(16a² − 12ab + 9b²) for a = 2 and b = 3.",
    "options": [
      "1141",
      "1231",
      "1241",
      "1131"
    ],
    "correct": 2,
    "answer": "1241",
    "solution": "The product is (4a)³ + (3b)³ = 64a³ + 27b³\n= 64 × 8 + 27 × 27 = 512 + 729 = 1241",
    "exam": "CPO - 29 Jun 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 315,
    "question": "If a + b + c = 15 and ab + bc + ca = 35, then find the value of a³ + b³ + c³ − 3abc.",
    "options": [
      "1200",
      "2100",
      "1800",
      "1500"
    ],
    "correct": 2,
    "answer": "1800",
    "solution": "a² + b² + c² = 15² − 2 × 35 = 155\na³ + b³ + c³ − 3abc = (a + b + c)(a² + b² + c² − ab − bc − ca)\n= 15 × (155 − 35) = 15 × 120 = 1800",
    "exam": "CPO - 29 Jun 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 316,
    "question": "What must be added to (x³ − 3x² + 4x − 75) to obtain a polynomial that is exactly divisible by (x − 5)?",
    "options": [
      "4",
      "6",
      "2",
      "5"
    ],
    "correct": 3,
    "answer": "5",
    "solution": "Remainder at x = 5: 125 − 75 + 20 − 75 = −5\nAdding 5 makes the remainder 0",
    "exam": "CPO - 29 Jun 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 317,
    "question": "The value of [(275 × 275 × 275 + 725 × 725 × 725)/(275 × 275 + 725 × 725 − 725 × 275)] × [(275 × 275 × 275 − 725 × 725 × 725)/(275 × 275 + 725 × 725 + 725 × 275)] is:",
    "options": [
      "−45000",
      "450000",
      "45000",
      "−450000"
    ],
    "correct": 3,
    "answer": "−450000",
    "solution": "First factor = (a³ + b³)/(a² − ab + b²) = a + b\nSecond factor = (a³ − b³)/(a² + ab + b²) = a − b\nProduct = a² − b² = (275 + 725)(275 − 725) = 1000 × (−450) = −450000",
    "exam": "CPO - 29 Jun 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 318,
    "question": "If x² + 4y² + 2x + 1 = 0, then find the value of x^39 + y^36.",
    "options": [
      "1",
      "−1",
      "2",
      "−2"
    ],
    "correct": 1,
    "answer": "−1",
    "solution": "(x + 1)² + (2y)² = 0\nSo x = −1 and y = 0\nx^39 + y^36 = −1 + 0 = −1",
    "exam": "CPO - 29 Jun 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 319,
    "question": "18 students of a class took part in a quiz. If the number of girls is 8 more than the number of boys, find the product of the number of boys and girls.",
    "options": [
      "63",
      "36",
      "56",
      "65"
    ],
    "correct": 3,
    "answer": "65",
    "solution": "b + g = 18 and g − b = 8\ng = 13, b = 5\nProduct = 65",
    "exam": "CPO - 29 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 320,
    "question": "If a + b + c = 13 and ab + bc + ca = 22, then the value of a³ + b³ + c³ − 3abc is ____.",
    "options": [
      "1225",
      "1625",
      "1339",
      "1911"
    ],
    "correct": 2,
    "answer": "1339",
    "solution": "a² + b² + c² = 169 − 44 = 125\nValue = (a + b + c)(a² + b² + c² − ab − bc − ca)\n= 13 × (125 − 22) = 13 × 103 = 1339",
    "exam": "CPO - 29 Jun 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 321,
    "question": "If x² − 6x − 1 = 0, then find the value of x² + 1/x² − 8.",
    "options": [
      "34",
      "32",
      "28",
      "30"
    ],
    "correct": 3,
    "answer": "30",
    "solution": "Divide by x: x − 1/x = 6\nx² + 1/x² = 6² + 2 = 38\n38 − 8 = 30",
    "exam": "CPO - 29 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 322,
    "question": "If a = (√2 − 1)^(1/3), then the value of (a − 1/a)³ + 3(a − 1/a) is:",
    "options": [
      "√2",
      "2",
      "−2",
      "−√2"
    ],
    "correct": 2,
    "answer": "−2",
    "solution": "(a − 1/a)³ + 3(a − 1/a) = a³ − 1/a³\na³ = √2 − 1, 1/a³ = 1/(√2 − 1) = √2 + 1\nValue = (√2 − 1) − (√2 + 1) = −2",
    "exam": "CPO - 29 Jun 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 323,
    "question": "If 2a + 2b + c = 0, then find the value of (4a² + 4b² + 4c²)/(5c² − 8ab).",
    "options": [
      "−1",
      "1",
      "−2√3",
      "2√3"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "c = −2(a + b), so c² = 4(a + b)²\nNumerator = 4a² + 4b² + 16(a + b)² = 20a² + 20b² + 32ab\nDenominator = 20(a + b)² − 8ab = 20a² + 20b² + 32ab\nValue = 1",
    "exam": "CPO - 29 Jun 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 324,
    "question": "If the cost of 5 apples and 8 mangoes is same as the cost of 9 apples and 4 mangoes, then what is the ratio of the price of a mango and the price of an apple?",
    "options": [
      "1 : 2",
      "4 : 1",
      "1 : 3",
      "1 : 1"
    ],
    "correct": 3,
    "answer": "1 : 1",
    "solution": "5a + 8m = 9a + 4m\n4m = 4a → m = a\nMango : apple = 1 : 1",
    "exam": "GD Con - 26 Feb 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 325,
    "question": "The average of two numbers is 13.5 and the square root of their product is 6√5. Find the numbers.",
    "options": [
      "11 and 16",
      "12 and 15",
      "10 and 17",
      "13 and 14"
    ],
    "correct": 1,
    "answer": "12 and 15",
    "solution": "Sum = 2 × 13.5 = 27\nProduct = (6√5)² = 180\nNumbers with sum 27 and product 180: 12 and 15",
    "exam": "MTS - 14 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 326,
    "question": "Due to a fault in the voting machine, the invalid votes are counted in votes of the candidate B, who gets 5 times the invalid votes. A gets the votes 8 times the invalid votes and wins the election by 28. What is the total number of votes polled?",
    "options": [
      "176",
      "168",
      "184",
      "196"
    ],
    "correct": 3,
    "answer": "196",
    "solution": "Let invalid votes = i; B's own votes = 5i, A's votes = 8i\nB's count includes invalid votes: 5i + i = 6i\nMargin: 8i − 6i = 2i = 28 → i = 14\nTotal polled = 8i + 5i + i = 14i = 196",
    "exam": "MTS - 14 Oct 2024 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 327,
    "question": "In an amusement park, all rides are equally priced, and the entry ticket for the park costs an additional ₹180. Rohan had 15 rides and paid a total of ₹1,380 for his visit to the park. How much (in ₹) in all would Rohan have to pay for his visit to the amusement park if he had opted for 20 rides?",
    "options": [
      "1800",
      "1760",
      "1780",
      "1840"
    ],
    "correct": 2,
    "answer": "1780",
    "solution": "Cost of 15 rides = 1380 − 180 = 1200\nCost of one ride = 1200 ÷ 15 = 80\nFor 20 rides = 20 × 80 + 180 = ₹1780",
    "exam": "MTS - 15 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 328,
    "question": "A sum of ₹312 was divided among 100 boys and girls in such a way that each boy gets ₹3.60 and each girl ₹2.40. The number of girls is:",
    "options": [
      "65",
      "40",
      "35",
      "60"
    ],
    "correct": 1,
    "answer": "40",
    "solution": "Let girls = g, boys = 100 − g\n3.60(100 − g) + 2.40g = 312\n360 − 1.20g = 312, so g = 40",
    "exam": "MTS - 15 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 329,
    "question": "Two mixers and one TV cost ₹7,000, while two TVs and one mixer cost ₹9,800. The value of one TV is:",
    "options": [
      "₹4,200",
      "₹3,200",
      "₹4,600",
      "₹3,600"
    ],
    "correct": 0,
    "answer": "₹4,200",
    "solution": "2M + T = 7000, M + 2T = 9800\nAdding: 3(M + T) = 16800 → M + T = 5600\nSubtracting: T − M = 2800\nT = (5600 + 2800) ÷ 2 = ₹4,200",
    "exam": "MTS - 1 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 330,
    "question": "b is the sum of two quantities, one of which varies inversely as the square of a, and the other of which varies directly as a. Identify the relationship between a and b if b = 49 when a = 3 or 5.",
    "options": [
      "b = 8a + 225/a²",
      "a = 3b² − 7/a",
      "b = 2a",
      "a = 3b"
    ],
    "correct": 0,
    "answer": "b = 8a + 225/a²",
    "solution": "Let b = ma + k/a².\na = 3: 3m + k/9 = 49; a = 5: 5m + k/25 = 49\nSolving gives m = 8, k = 225\nCheck: 24 + 25 = 49 and 40 + 9 = 49, so b = 8a + 225/a²",
    "exam": "MTS - 21 Oct 2024 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 331,
    "question": "The LCM of x³ − 27, x² − x − 6 and x + 2 is:",
    "options": [
      "(x + 3)(x + 2)(x² − 3x + 9)",
      "(x − 3)(x + 2)(x² + 3x − 9)",
      "(x − 3)(x + 2)(x² − 3x + 9)",
      "(x − 3)(x + 2)(x² + 3x + 9)"
    ],
    "correct": 3,
    "answer": "(x − 3)(x + 2)(x² + 3x + 9)",
    "solution": "x³ − 27 = (x − 3)(x² + 3x + 9)\nx² − x − 6 = (x − 3)(x + 2)\nLCM takes each factor once: (x − 3)(x + 2)(x² + 3x + 9)",
    "exam": "MTS - 4 Nov 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 332,
    "question": "The average of a non-zero number and its square is 7 times the number. The number is:",
    "options": [
      "13",
      "91",
      "14",
      "7"
    ],
    "correct": 0,
    "answer": "13",
    "solution": "(x + x²)/2 = 7x\nx² + x = 14x, so x² = 13x\nx = 13 (since x ≠ 0)",
    "exam": "MTS - 5 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 333,
    "question": "The number of heads on the farm, as determined by the farmer, was 60. When he counted, he discovered there were 150 legs. If all that was present were pigeons or horses, and every horse on the property had four legs while every pigeon had two, how many horses were there on the property?",
    "options": [
      "14",
      "10",
      "12",
      "15"
    ],
    "correct": 3,
    "answer": "15",
    "solution": "If all 60 were pigeons: 120 legs\nExtra legs = 150 − 120 = 30, each horse adds 2\nHorses = 30/2 = 15",
    "exam": "MTS - 7 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 334,
    "question": "Simplify the following expression.\n[(1 + p)(1 + p²)(1 + p^4)(1 + p^8)(1 + p^16)(1 − p) − 1]",
    "options": [
      "−p^32",
      "p^32",
      "(1 + p^32)",
      "(1 − p^32)"
    ],
    "correct": 0,
    "answer": "−p^32",
    "solution": "(1 − p)(1 + p) = 1 − p²\n(1 − p²)(1 + p²) = 1 − p^4, and so on up to (1 − p^16)(1 + p^16) = 1 − p^32\nSo the expression = 1 − p^32 − 1 = −p^32",
    "exam": "CGL - 21 Jul 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 335,
    "question": "If x and y are positive numbers such that x − y = 5 and xy = 150, then the value of (x + y) is:",
    "options": [
      "45",
      "25",
      "35",
      "15"
    ],
    "correct": 1,
    "answer": "25",
    "solution": "(x + y)² = (x − y)² + 4xy\n= 25 + 600 = 625\nx + y = 25 (positive)",
    "exam": "CGL - 21 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 336,
    "question": "If (x² − 1/x²) = 4√6, and x > 1, what is the value of (x³ − 1/x³)?",
    "options": [
      "20√2",
      "24√2",
      "18√2",
      "22√2"
    ],
    "correct": 3,
    "answer": "22√2",
    "solution": "Let a = x − 1/x (positive since x > 1); then x + 1/x = √(a² + 4)\na√(a² + 4) = 4√6 → a²(a² + 4) = 96 → a² = 8, a = 2√2\nx³ − 1/x³ = a³ + 3a = 16√2 + 6√2 = 22√2",
    "exam": "CGL - 21 Jul 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 337,
    "question": "If (a − b) = 1, then what is the value of (a³ − b³)?",
    "options": [
      "a² + ab + b²",
      "(a + b)² + 3ab",
      "a² − ab + b²",
      "a² + 2ab + b²"
    ],
    "correct": 0,
    "answer": "a² + ab + b²",
    "solution": "a³ − b³ = (a − b)(a² + ab + b²)\nWith a − b = 1, a³ − b³ = a² + ab + b²",
    "exam": "CGL - 21 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 338,
    "question": "What is the value of 64x³ + 36x²y + 24xy² + 2y³, when x = 3 and y = −4?",
    "options": [
      "304",
      "1456",
      "1584",
      "432"
    ],
    "correct": 1,
    "answer": "1456",
    "solution": "64 × 27 = 1728\n36 × 9 × (−4) = −1296\n24 × 3 × 16 = 1152\n2 × (−64) = −128\nTotal = 1728 − 1296 + 1152 − 128 = 1456",
    "exam": "CGL - 21 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 339,
    "question": "If (x² + 1/x²) = 18, and x > 0, what is the value of (x³ + 1/x³)?",
    "options": [
      "36√5",
      "40√5",
      "46√5",
      "34√5"
    ],
    "correct": 3,
    "answer": "34√5",
    "solution": "(x + 1/x)² = 18 + 2 = 20 → x + 1/x = 2√5\nx³ + 1/x³ = (x + 1/x)³ − 3(x + 1/x)\n= 40√5 − 6√5 = 34√5",
    "exam": "CGL - 21 Jul 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 340,
    "question": "The value of [p² − (q − r)²]/[(p + r)² − q²] + [q² − (p − r)²]/[(p + q)² − r²] + [r² − (p − q)²]/[(q + r)² − p²] is:",
    "options": [
      "1",
      "2",
      "0",
      "3"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "First term = (p − q + r)(p + q − r)/[(p + r − q)(p + r + q)] = (p + q − r)/(p + q + r)\nLikewise second = (q + r − p)/(p + q + r), third = (r + p − q)/(p + q + r)\nSum of numerators = p + q + r\nValue = 1",
    "exam": "CGL - 24 Jul 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 341,
    "question": "If a = 101, b = 102 and c = 103, then a² + b² + c² − ab − bc − ca = ________.",
    "options": [
      "2",
      "4",
      "3",
      "6"
    ],
    "correct": 2,
    "answer": "3",
    "solution": "a² + b² + c² − ab − bc − ca = (1/2)[(a − b)² + (b − c)² + (c − a)²]\n= (1/2)(1 + 1 + 4) = 3",
    "exam": "CGL - 24 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 342,
    "question": "The value of x² + y² when x = 1, y = 2 is:",
    "options": [
      "5",
      "4",
      "2",
      "1"
    ],
    "correct": 0,
    "answer": "5",
    "solution": "x² + y² = 1² + 2²\n= 1 + 4 = 5",
    "exam": "CGL - 24 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 343,
    "question": "Simplify the following expression.\n(4x + 1)² − (4x + 3)(4x − 1)",
    "options": [
      "(4x + 1)",
      "4",
      "(4x − 3)",
      "4x"
    ],
    "correct": 1,
    "answer": "4",
    "solution": "(4x + 1)² = 16x² + 8x + 1\n(4x + 3)(4x − 1) = 16x² + 8x − 3\nDifference = 4",
    "exam": "CGL - 24 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 344,
    "question": "If (x + 1/x) = 2√2, what is the value of (x^6 + 1/x^6)?",
    "options": [
      "198",
      "216",
      "180",
      "234"
    ],
    "correct": 0,
    "answer": "198",
    "solution": "x² + 1/x² = (2√2)² − 2 = 6\nx^6 + 1/x^6 = (x² + 1/x²)³ − 3(x² + 1/x²)\n= 216 − 18 = 198",
    "exam": "CGL - 24 Jul 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 345,
    "question": "The difference between the cubes of two given natural numbers is 6272, while the positive difference between the two given numbers is 8. What is the product of the two given numbers?",
    "options": [
      "160",
      "240",
      "200",
      "320"
    ],
    "correct": 1,
    "answer": "240",
    "solution": "a³ − b³ = (a − b)³ + 3ab(a − b)\n6272 = 512 + 24ab\nab = 5760/24 = 240",
    "exam": "CGL - 24 Jul 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 346,
    "question": "If a/b = 7/6, then find the value of the expression (6a + 13b)/(6a − 13b).",
    "options": [
      "−3/10",
      "10/3",
      "−10/3",
      "3/10"
    ],
    "correct": 2,
    "answer": "−10/3",
    "solution": "Take a = 7, b = 6\n(42 + 78)/(42 − 78) = 120/(−36)\n= −10/3",
    "exam": "CGL - 24 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 347,
    "question": "Simplify 1/(2 + 2p) + 1/(2 + 2q) + 1/(2 + 2r), where p = x/(y + z), q = y/(z + x) and r = z/(x + y).",
    "options": [
      "1",
      "x + y + z",
      "2",
      "1/2"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "1 + p = (x + y + z)/(y + z), so 1/(2 + 2p) = (y + z)/[2(x + y + z)]\nSimilarly for q and r\nSum = [(y + z) + (z + x) + (x + y)]/[2(x + y + z)]\n= 2(x + y + z)/[2(x + y + z)] = 1",
    "exam": "CGL - 24 Jul 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 348,
    "question": "If (4y − 4/y) = 13, find the value of (y² + 1/y²).",
    "options": [
      "12 11/16",
      "10 9/16",
      "12 9/16",
      "8 9/16"
    ],
    "correct": 2,
    "answer": "12 9/16",
    "solution": "y − 1/y = 13/4\ny² + 1/y² = (y − 1/y)² + 2 = 169/16 + 2\n= 201/16 = 12 9/16",
    "exam": "CGL - 24 Jul 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 349,
    "question": "If x + 1/x = 9, then find x⁴ + 1/x⁴.",
    "options": [
      "5431",
      "6561",
      "6156",
      "6239"
    ],
    "correct": 3,
    "answer": "6239",
    "solution": "x² + 1/x² = 9² − 2 = 79\nx⁴ + 1/x⁴ = 79² − 2 = 6241 − 2 = 6239",
    "exam": "CGL - 24 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 350,
    "question": "What value of 'y' will satisfy the following equation?\n3y / [1 + 1/(1 + y/(1 − y))] = 2",
    "options": [
      "2/3",
      "5/4",
      "4/5",
      "3/2"
    ],
    "correct": 2,
    "answer": "4/5",
    "solution": "1 + y/(1 − y) = 1/(1 − y), so its reciprocal is 1 − y\nDenominator = 1 + (1 − y) = 2 − y\n3y/(2 − y) = 2 → 3y = 4 − 2y\ny = 4/5",
    "exam": "CGL - 25 Jul 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 351,
    "question": "If (y − 1/y) = 4, find the value of (y^6 + 1/y^6).",
    "options": [
      "5774",
      "4096",
      "5776",
      "5778"
    ],
    "correct": 3,
    "answer": "5778",
    "solution": "y³ − 1/y³ = (y − 1/y)³ + 3(y − 1/y) = 64 + 12 = 76\ny^6 + 1/y^6 = (y³ − 1/y³)² + 2\n= 5776 + 2 = 5778",
    "exam": "CGL - 25 Jul 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 352,
    "question": "If x² − 15x + 1 = 0, what is the value of x⁴ − 223x² + 6?",
    "options": [
      "9",
      "5",
      "6",
      "0"
    ],
    "correct": 1,
    "answer": "5",
    "solution": "x + 1/x = 15, so x² + 1/x² = 225 − 2 = 223\nMultiply by x²: x⁴ + 1 = 223x², so x⁴ − 223x² = −1\nValue = −1 + 6 = 5",
    "exam": "CGL - 25 Jul 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 353,
    "question": "If p + q + r = pqr = 1/p + 1/q + 1/r = 1, then find p³ + q³ + r³.",
    "options": [
      "1",
      "−1",
      "5",
      "−5"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "1/p + 1/q + 1/r = (pq + qr + rp)/pqr = 1 → pq + qr + rp = 1\np³ + q³ + r³ − 3pqr = (p + q + r)[(p + q + r)² − 3(pq + qr + rp)]\n= 1 × (1 − 3) = −2\np³ + q³ + r³ = −2 + 3 = 1",
    "exam": "CGL - 25 Jul 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 354,
    "question": "Simplify (256x⁴ − 16y⁴)/[(80x² − 20y²)(16x² + 4y²)].",
    "options": [
      "5",
      "1/20",
      "1/5",
      "2/5"
    ],
    "correct": 2,
    "answer": "1/5",
    "solution": "Numerator = 16(4x² − y²)(4x² + y²)\nDenominator = 20(4x² − y²) × 4(4x² + y²) = 80(4x² − y²)(4x² + y²)\nValue = 16/80 = 1/5",
    "exam": "CGL - 25 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 355,
    "question": "If 7a − 7/a + 4 = 0, then find a³ − 1/a³ − 1.",
    "options": [
      "−995/343",
      "−875/248",
      "−694/315",
      "−765/262"
    ],
    "correct": 0,
    "answer": "−995/343",
    "solution": "a − 1/a = −4/7\na³ − 1/a³ = (a − 1/a)³ + 3(a − 1/a) = −64/343 − 12/7 = −652/343\nSubtract 1: −652/343 − 343/343 = −995/343",
    "exam": "CGL - 25 Jul 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 356,
    "question": "The cube of the sum of two given numbers is 1728, while the product of the two given numbers is 32. Find the positive difference between the cubes of the two given numbers.",
    "options": [
      "448",
      "576",
      "480",
      "512"
    ],
    "correct": 0,
    "answer": "448",
    "solution": "Sum = ∛1728 = 12, product = 32\nThe numbers are 8 and 4\n8³ − 4³ = 512 − 64 = 448",
    "exam": "CGL - 25 Jul 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 357,
    "question": "Simplify the following expression.\n(x² − 2x − 63)/(x² + 14x + 49)",
    "options": [
      "(x + 9)/(x + 7)",
      "(x − 7)/(x + 7)",
      "(x + 7)/(x − 7)",
      "(x − 9)/(x + 7)"
    ],
    "correct": 3,
    "answer": "(x − 9)/(x + 7)",
    "solution": "x² − 2x − 63 = (x − 9)(x + 7)\nx² + 14x + 49 = (x + 7)²\nRatio = (x − 9)/(x + 7)",
    "exam": "CGL - 25 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 358,
    "question": "What is the remainder when (x^17 + 1) is divided by (x + 1)?",
    "options": [
      "x",
      "x − 1",
      "0",
      "1"
    ],
    "correct": 2,
    "answer": "0",
    "solution": "By the remainder theorem, put x = −1\n(−1)^17 + 1 = −1 + 1 = 0",
    "exam": "CGL - 25 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 359,
    "question": "Simplify the expression (s² + t² + 2st − u²)/(s² − t² − 2tu − u²), provided (s + t + u) ≠ 0.",
    "options": [
      "(s + t − u)/(s − t − u)",
      "(s + t + u)/(s − t + u)",
      "(s − t − u)/(s + t − u)",
      "(s − t + u)/(s + t + u)"
    ],
    "correct": 0,
    "answer": "(s + t − u)/(s − t − u)",
    "solution": "Numerator = (s + t)² − u² = (s + t − u)(s + t + u)\nDenominator = s² − (t + u)² = (s − t − u)(s + t + u)\nCancel (s + t + u): (s + t − u)/(s − t − u)",
    "exam": "CGL - 25 Jul 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 360,
    "question": "If (a + b − c) = 20, and a² + b² + c² = 152, find the value of a³ + b³ − c³ + 3abc.",
    "options": [
      "480",
      "720",
      "640",
      "560"
    ],
    "correct": 3,
    "answer": "560",
    "solution": "Use x³ + y³ + z³ − 3xyz with x = a, y = b, z = −c\n(a + b − c)² = 152 + 2(ab − bc − ca) = 400 → ab − bc − ca = 124\nValue = (a + b − c)(152 − 124) = 20 × 28 = 560",
    "exam": "CGL - 25 Jul 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 361,
    "question": "−7p − [3q − {8p − (4q − 10p)}] = ?",
    "options": [
      "7p − 11q",
      "11p − 7q",
      "9p − 12q",
      "12p − 9q"
    ],
    "correct": 1,
    "answer": "11p − 7q",
    "solution": "8p − (4q − 10p) = 18p − 4q\n3q − (18p − 4q) = 7q − 18p\n−7p − (7q − 18p) = 11p − 7q",
    "exam": "CGL - 25 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 362,
    "question": "If x² − 8x − 1 = 0, what is the value of x² + 1/x²?",
    "options": [
      "68",
      "62",
      "64",
      "66"
    ],
    "correct": 3,
    "answer": "66",
    "solution": "Divide by x: x − 1/x = 8.\nx² + 1/x² = (x − 1/x)² + 2 = 64 + 2 = 66.",
    "exam": "CGL - 26 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 363,
    "question": "If (x² + 1/x²) = 6, and 0 < x < 1, what is the value of x⁴ − 1/x⁴?",
    "options": [
      "24√2",
      "−24√2",
      "−12√10",
      "12√10"
    ],
    "correct": 1,
    "answer": "−24√2",
    "solution": "(x² − 1/x²)² = (x² + 1/x²)² − 4 = 36 − 4 = 32.\nSince 0 < x < 1, x² < 1/x², so x² − 1/x² = −4√2.\nx⁴ − 1/x⁴ = (x² + 1/x²)(x² − 1/x²) = 6 × (−4√2) = −24√2.",
    "exam": "CGL - 26 Jul 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 364,
    "question": "If x = 1/(x − 3), (x > 0), then the value of x + 1/x is:",
    "options": [
      "√11",
      "√17",
      "√15",
      "√13"
    ],
    "correct": 3,
    "answer": "√13",
    "solution": "x(x − 3) = 1, so x² − 3x − 1 = 0.\nDivide by x: x − 1/x = 3.\n(x + 1/x)² = (x − 1/x)² + 4 = 13, so x + 1/x = √13 (x > 0).",
    "exam": "CGL - 26 Jul 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 365,
    "question": "If (a³ + b³ + c³ − 3abc) = 405, and (a − b)² + (b − c)² + (c − a)² = 54, find the value of (a + b + c).",
    "options": [
      "15",
      "45",
      "9",
      "27"
    ],
    "correct": 0,
    "answer": "15",
    "solution": "a³ + b³ + c³ − 3abc = (a + b + c) × ½[(a − b)² + (b − c)² + (c − a)²].\n405 = (a + b + c) × 27.\na + b + c = 15.",
    "exam": "CGL - 26 Jul 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 366,
    "question": "If (a + b + c) = 13, and (ab + bc + ca) = 54, find the value of (a² + b² + c²).",
    "options": [
      "63",
      "65",
      "61",
      "59"
    ],
    "correct": 2,
    "answer": "61",
    "solution": "a² + b² + c² = (a + b + c)² − 2(ab + bc + ca).\n= 169 − 108 = 61.",
    "exam": "CGL - 26 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 367,
    "question": "If x + 1/x = 1, then the value of (x² + 7x + 1)/(x² + 11x + 1) = ?",
    "options": [
      "3/4",
      "2/3",
      "1/3",
      "1/4"
    ],
    "correct": 1,
    "answer": "2/3",
    "solution": "Divide numerator and denominator by x.\n= (x + 1/x + 7)/(x + 1/x + 11) = 8/12 = 2/3.",
    "exam": "CGL - 26 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 368,
    "question": "If (x + 1/x) = √6, and x > 1, what is the value of (x⁸ − 1/x⁸)?",
    "options": [
      "120√3",
      "128√3",
      "112√3",
      "108√3"
    ],
    "correct": 2,
    "answer": "112√3",
    "solution": "x − 1/x = √(6 − 4) = √2 (x > 1).\nx² − 1/x² = √6 × √2 = 2√3; x² + 1/x² = 6 − 2 = 4.\nx⁴ − 1/x⁴ = 2√3 × 4 = 8√3; x⁴ + 1/x⁴ = 16 − 2 = 14.\nx⁸ − 1/x⁸ = 8√3 × 14 = 112√3.",
    "exam": "CGL - 26 Jul 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 369,
    "question": "If b = 5, determine the value of an expression (5/b + 5b)(25/b² − 25 + 25b²) using an identity.",
    "options": [
      "25726",
      "15626",
      "15438",
      "25636"
    ],
    "correct": 1,
    "answer": "15626",
    "solution": "(p + q)(p² − pq + q²) = p³ + q³ with p = 5/b, q = 5b.\nValue = 125/b³ + 125b³.\nWith b = 5: 1 + 15625 = 15626.",
    "exam": "CGL - 26 Jul 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 370,
    "question": "If (a + b + c) = 14, and (a³ + b³ + c³ − 3abc) = 98, find the value of (ab + bc + ca).",
    "options": [
      "60",
      "64",
      "65",
      "63"
    ],
    "correct": 3,
    "answer": "63",
    "solution": "Let S = ab + bc + ca; a² + b² + c² = 196 − 2S.\n98 = 14 × (a² + b² + c² − S) = 14 × (196 − 3S).\n196 − 3S = 7, so S = 63.",
    "exam": "CGL - 26 Jul 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 371,
    "question": "The sum of the cubes of two given natural numbers is 9728, while the sum of the two given numbers is 32. What is the product of the two given numbers?",
    "options": [
      "160",
      "320",
      "240",
      "200"
    ],
    "correct": 2,
    "answer": "240",
    "solution": "a³ + b³ = (a + b)³ − 3ab(a + b).\n9728 = 32768 − 96ab.\nab = 23040 ÷ 96 = 240.",
    "exam": "CGL - 26 Jul 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 372,
    "question": "Expand and simplify the algebraic expression:\n(x − 5)² + (x + 3)² + 4x",
    "options": [
      "2(x² − 17)",
      "2(x² + 17)",
      "(x² + 17)",
      "2(x² − 5x + 17)"
    ],
    "correct": 1,
    "answer": "2(x² + 17)",
    "solution": "(x − 5)² = x² − 10x + 25; (x + 3)² = x² + 6x + 9.\nSum + 4x = 2x² + 34.\n= 2(x² + 17).",
    "exam": "CGL - 26 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 373,
    "question": "The difference between the cubes of two given natural numbers is 6272, while the positive difference between the two given numbers is 8. What is the sum of the cubes of the two given numbers?",
    "options": [
      "9728",
      "9684",
      "8000",
      "9600"
    ],
    "correct": 0,
    "answer": "9728",
    "solution": "a³ − b³ = (a − b)³ + 3ab(a − b): 6272 = 512 + 24ab, so ab = 240.\n(a + b)² = (a − b)² + 4ab = 64 + 960 = 1024, so a + b = 32.\na³ + b³ = 32³ − 3 × 240 × 32 = 32768 − 23040 = 9728.",
    "exam": "CGL - 27 Jul 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 374,
    "question": "If 2x + 3y = 16 and xy = 9, then find 8x³ + 27y³.",
    "options": [
      "1980",
      "2980",
      "1504",
      "2189"
    ],
    "correct": 2,
    "answer": "1504",
    "solution": "(2x + 3y)³ = 8x³ + 27y³ + 18xy(2x + 3y).\n4096 = 8x³ + 27y³ + 18 × 9 × 16 = 8x³ + 27y³ + 2592.\n8x³ + 27y³ = 1504.",
    "exam": "CGL - 27 Jul 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 375,
    "question": "If x + y = 25 and xy = 20, then find the value of x³ + y³.",
    "options": [
      "13152",
      "13125",
      "14125",
      "14152"
    ],
    "correct": 2,
    "answer": "14125",
    "solution": "x³ + y³ = (x + y)³ − 3xy(x + y).\n= 15625 − 3 × 20 × 25 = 15625 − 1500 = 14125.",
    "exam": "CGL - 27 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 376,
    "question": "If x² − 1/x² = 4√2, what is the value of x⁴ − 1/x⁴?",
    "options": [
      "16√2",
      "8√2",
      "24√2",
      "32√2"
    ],
    "correct": 2,
    "answer": "24√2",
    "solution": "(x² + 1/x²)² = (x² − 1/x²)² + 4 = 32 + 4 = 36, so x² + 1/x² = 6\nx⁴ − 1/x⁴ = (x² − 1/x²)(x² + 1/x²) = 4√2 × 6 = 24√2",
    "exam": "CGL - 27 Jul 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 377,
    "question": "If (a + b + c) = 14, and (a³ + b³ + c³ − 3abc) = 98, find the value of (a² + b² + c²).",
    "options": [
      "70",
      "64",
      "68",
      "72"
    ],
    "correct": 0,
    "answer": "70",
    "solution": "Let S = a² + b² + c², P = ab + bc + ca\na³ + b³ + c³ − 3abc = (a + b + c)(S − P) → 98 = 14(S − P) → S − P = 7\n(a + b + c)² = S + 2P = 196\nSubtracting: 3P = 189 → P = 63, so S = 70",
    "exam": "CGL - 27 Jul 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 378,
    "question": "The sum of the cubes of two given natural numbers is 9728, while the sum of the two given numbers is 32. What is the positive difference between the cubes of the two given numbers?",
    "options": [
      "6272",
      "5832",
      "4662",
      "7904"
    ],
    "correct": 0,
    "answer": "6272",
    "solution": "a³ + b³ = (a + b)³ − 3ab(a + b) → 9728 = 32768 − 96ab → ab = 240\na + b = 32, ab = 240 → numbers are 20 and 12\nDifference of cubes = 8000 − 1728 = 6272",
    "exam": "CGL - 27 Jul 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 379,
    "question": "If (x + 1/x) = 6, and x > 1, find the value of (x² − 1/x²).",
    "options": [
      "18√2",
      "30√2",
      "24√2",
      "12√10"
    ],
    "correct": 2,
    "answer": "24√2",
    "solution": "(x − 1/x)² = (x + 1/x)² − 4 = 32, so x − 1/x = 4√2 (positive as x > 1)\nx² − 1/x² = (x + 1/x)(x − 1/x) = 6 × 4√2 = 24√2",
    "exam": "CGL - 27 Jul 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 380,
    "question": "If x² + 1/x² = 29, then find the value of x − 1/x.",
    "options": [
      "±4",
      "±3√3",
      "±3",
      "±4√3"
    ],
    "correct": 1,
    "answer": "±3√3",
    "solution": "(x − 1/x)² = x² + 1/x² − 2 = 27\nx − 1/x = ±√27 = ±3√3",
    "exam": "CHSL - 10 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 381,
    "question": "Simplify (3x + 2y)² − (3x − 2y)².",
    "options": [
      "12xy",
      "18x² − 8y²",
      "24xy",
      "9x² − 4y²"
    ],
    "correct": 2,
    "answer": "24xy",
    "solution": "(a + b)² − (a − b)² = 4ab\n4 × 3x × 2y = 24xy",
    "exam": "CHSL - 10 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 382,
    "question": "If l + m + n = 0, then what will be the value of (l²/mn + m²/nl + n²/lm)²?",
    "options": [
      "9",
      "16",
      "4",
      "1"
    ],
    "correct": 0,
    "answer": "9",
    "solution": "l²/mn + m²/nl + n²/lm = (l³ + m³ + n³)/lmn\nIf l + m + n = 0, then l³ + m³ + n³ = 3lmn\nSo the sum = 3, and its square = 9",
    "exam": "CHSL - 10 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 383,
    "question": "If (a + b + c) = 20 and a² + b² + c² = 262, find the value of ab + bc + ca.",
    "options": [
      "69",
      "72",
      "84",
      "48"
    ],
    "correct": 0,
    "answer": "69",
    "solution": "(a + b + c)² = a² + b² + c² + 2(ab + bc + ca)\n400 = 262 + 2(ab + bc + ca)\nab + bc + ca = 138 ÷ 2 = 69",
    "exam": "CHSL - 10 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 384,
    "question": "If 2x + 5y = 15 and xy = 6, then the value of 4x² + 25y² is ______.",
    "options": [
      "105",
      "95",
      "100",
      "90"
    ],
    "correct": 0,
    "answer": "105",
    "solution": "(2x + 5y)² = 4x² + 25y² + 20xy\n225 = 4x² + 25y² + 120\n4x² + 25y² = 105",
    "exam": "CHSL - 10 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 385,
    "question": "If x² − √9.76 x + 1 = 0 and x > 1, the value of (x³ − 1/x³) is:",
    "options": [
      "21.042",
      "24.024",
      "21.024",
      "24.042"
    ],
    "correct": 2,
    "answer": "21.024",
    "solution": "Divide by x: x + 1/x = √9.76\n(x − 1/x)² = 9.76 − 4 = 5.76 → x − 1/x = 2.4 (x > 1)\nx³ − 1/x³ = (x − 1/x)³ + 3(x − 1/x) = 13.824 + 7.2 = 21.024",
    "exam": "CHSL - 10 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 386,
    "question": "The cost of 12 apples and 15 oranges is ₹660. The cost of 15 apples and 21 oranges is ₹870. Find the cost of one apple.",
    "options": [
      "₹25",
      "₹15",
      "₹30",
      "₹20"
    ],
    "correct": 2,
    "answer": "₹30",
    "solution": "Divide by 3: 4a + 5o = 220 and 5a + 7o = 290\nMultiply: 28a + 35o = 1540 and 25a + 35o = 1450\nSubtract: 3a = 90 → a = ₹30",
    "exam": "CHSL - 10 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 387,
    "question": "If (5a + 4/a − 2) = 13 and a > 0, what is the value of (25a² + 16/a²)?",
    "options": [
      "158",
      "157",
      "185",
      "175"
    ],
    "correct": 2,
    "answer": "185",
    "solution": "5a + 4/a = 15\nSquare: 25a² + 16/a² + 2 × 5a × 4/a = 225\n25a² + 16/a² = 225 − 40 = 185",
    "exam": "CHSL - 10 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 388,
    "question": "Simplify the given expression.\n(x³ − y³)(x + y) / (x² + xy + y²)",
    "options": [
      "x − y",
      "x² − y²",
      "x + y",
      "x² + y²"
    ],
    "correct": 1,
    "answer": "x² − y²",
    "solution": "x³ − y³ = (x − y)(x² + xy + y²)\nCancel (x² + xy + y²): (x − y)(x + y)\n= x² − y²",
    "exam": "CHSL - 10 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 389,
    "question": "If a + 5b = 13 and ab = 9, find the value of a² + 25b².",
    "options": [
      "69",
      "79",
      "49",
      "59"
    ],
    "correct": 1,
    "answer": "79",
    "solution": "(a + 5b)² = a² + 25b² + 10ab\n169 = a² + 25b² + 90\na² + 25b² = 79",
    "exam": "CHSL - 10 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 390,
    "question": "What is the value of (a − b)(b + a)(a² + b²)(2b⁴ + 2a⁴)?",
    "options": [
      "a⁴ − b⁴",
      "a⁸ − b⁸",
      "2(a⁸ − b⁸)",
      "(a⁸ − b⁸)/2"
    ],
    "correct": 2,
    "answer": "2(a⁸ − b⁸)",
    "solution": "(a − b)(a + b) = a² − b²\n(a² − b²)(a² + b²) = a⁴ − b⁴\n(a⁴ − b⁴) × 2(a⁴ + b⁴) = 2(a⁸ − b⁸)",
    "exam": "CHSL - 10 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 391,
    "question": "If a + b + c = 0 and a² + b² + c² = 40, then what is the value of 4ab + 4bc + 4ca?",
    "options": [
      "−40",
      "−20",
      "−160",
      "−80"
    ],
    "correct": 3,
    "answer": "−80",
    "solution": "(a + b + c)² = a² + b² + c² + 2(ab + bc + ca)\n0 = 40 + 2(ab + bc + ca) → ab + bc + ca = −20\n4(ab + bc + ca) = −80",
    "exam": "CHSL - 10 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 392,
    "question": "If x = 7 and y = 2 then, what is the value of (x³ − y³)/(x² − y²) − 3xy/(x + y)?",
    "options": [
      "28/9",
      "21/10",
      "25/9",
      "26/9"
    ],
    "correct": 2,
    "answer": "25/9",
    "solution": "(343 − 8)/(49 − 4) = 335/45 = 67/9\n3 × 7 × 2/9 = 42/9\n67/9 − 42/9 = 25/9",
    "exam": "CHSL - 10 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 393,
    "question": "If (a − b) = 5 and ab = 150, then what is the value of (a³ − b³)?",
    "options": [
      "2640",
      "1125",
      "2375",
      "2250"
    ],
    "correct": 2,
    "answer": "2375",
    "solution": "a³ − b³ = (a − b)³ + 3ab(a − b)\n= 125 + 3 × 150 × 5 = 125 + 2250 = 2375",
    "exam": "CHSL - 10 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 394,
    "question": "If 2p + 5q = 12 and pq = 3, find the value of 4p² + 25q².",
    "options": [
      "64",
      "24",
      "84",
      "44"
    ],
    "correct": 2,
    "answer": "84",
    "solution": "(2p + 5q)² = 4p² + 25q² + 20pq\n144 = 4p² + 25q² + 60\n4p² + 25q² = 84",
    "exam": "CHSL - 10 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 395,
    "question": "What is the value of x² + 4y² + z² − 4xy + 4yz − 2xz?",
    "options": [
      "(x + 2y − z)²",
      "(x − 2y + z)²",
      "(2y − x + z)²",
      "(2x − y + z)²"
    ],
    "correct": 2,
    "answer": "(2y − x + z)²",
    "solution": "(2y − x + z)² = 4y² + x² + z² − 4xy + 4yz − 2xz\nThis matches the given expression term by term",
    "exam": "CHSL - 10 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 396,
    "question": "If a + b + c = 0, then what is the value of a³ + b³ + c³?",
    "options": [
      "3abc",
      "abc",
      "2abc",
      "4abc"
    ],
    "correct": 0,
    "answer": "3abc",
    "solution": "a³ + b³ + c³ − 3abc = (a + b + c)(a² + b² + c² − ab − bc − ca)\nWith a + b + c = 0 the right side is 0\nSo a³ + b³ + c³ = 3abc",
    "exam": "CHSL - 10 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 397,
    "question": "If x² + 1/x² = 38, then what is the value of x − 1/x?",
    "options": [
      "6",
      "7",
      "10",
      "8"
    ],
    "correct": 0,
    "answer": "6",
    "solution": "(x − 1/x)² = x² + 1/x² − 2 = 36\nx − 1/x = 6",
    "exam": "CHSL - 10 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 398,
    "question": "If [(15)³ + (4)³] / (15² + 4² − k) = 19, then what is the value of k?",
    "options": [
      "−120",
      "−60",
      "60",
      "120"
    ],
    "correct": 2,
    "answer": "60",
    "solution": "a³ + b³ = (a + b)(a² − ab + b²)\nWith a = 15, b = 4: a + b = 19, so the denominator must be a² − ab + b²\nk = ab = 15 × 4 = 60",
    "exam": "CHSL - 10 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 399,
    "question": "If p + r = 21 and pr = 38, then find the value of p³ − r³.",
    "options": [
      "6538",
      "6102",
      "6113",
      "6851"
    ],
    "correct": 3,
    "answer": "6851",
    "solution": "(p − r)² = 21² − 4 × 38 = 289 → p − r = 17 (taking p > r)\np³ − r³ = (p − r)[(p + r)² − pr] = 17 × (441 − 38)\n= 17 × 403 = 6851",
    "exam": "CHSL - 10 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 400,
    "question": "If x² + 1/x² = 51, then what is the value of (x² − 1)/x?",
    "options": [
      "7",
      "6",
      "8",
      "9"
    ],
    "correct": 0,
    "answer": "7",
    "solution": "(x² − 1)/x = x − 1/x\n(x − 1/x)² = x² + 1/x² − 2 = 49\nx − 1/x = 7",
    "exam": "CHSL - 10 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 401,
    "question": "Simplify (36a² − 49b²)/(6a + 7b).",
    "options": [
      "7b − 6a",
      "6a + 7b",
      "6a − 7b",
      "1/(6a − 7b)"
    ],
    "correct": 2,
    "answer": "6a − 7b",
    "solution": "36a² − 49b² = (6a + 7b)(6a − 7b)\nDividing by (6a + 7b) leaves 6a − 7b",
    "exam": "CHSL - 11 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 402,
    "question": "If (3y + 3/y) = 8, find the value of (y² + 1/y²).",
    "options": [
      "5 1/9",
      "4 5/6",
      "7 1/9",
      "9 1/9"
    ],
    "correct": 0,
    "answer": "5 1/9",
    "solution": "y + 1/y = 8/3\ny² + 1/y² = (8/3)² − 2 = 64/9 − 18/9 = 46/9\n= 5 1/9",
    "exam": "CHSL - 11 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 403,
    "question": "The sum of the cubes of two given numbers is 10234, while the sum of the two given numbers is 34. What is the positive difference between the cubes of the two given numbers?",
    "options": [
      "3484",
      "3488",
      "3356",
      "8602"
    ],
    "correct": 0,
    "answer": "3484",
    "solution": "a³ + b³ = (a + b)³ − 3ab(a + b): 10234 = 34³ − 102ab = 39304 − 102ab\nab = 29070/102 = 285\na + b = 34, ab = 285, so the numbers are 19 and 15\n19³ − 15³ = 6859 − 3375 = 3484",
    "exam": "CHSL - 11 Aug 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 404,
    "question": "If (a + b + c) = 17, and (a² + b² + c²) = 115, find the value of (a + b)² + (b + c)² + (c + a)².",
    "options": [
      "402",
      "408",
      "394",
      "404"
    ],
    "correct": 3,
    "answer": "404",
    "solution": "2(ab + bc + ca) = 17² − 115 = 174\nRequired sum = 2(a² + b² + c²) + 2(ab + bc + ca)\n= 230 + 174 = 404",
    "exam": "CHSL - 11 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 405,
    "question": "Simplify: (2a − 3b − c)² − (a + 2b + c)²",
    "options": [
      "3a² + 5b² − 16ab + 2bc − 8ac",
      "3a² + 5b² − 8ab + 2bc − 6ac",
      "3a² + 5b² − 16ab − 6ac",
      "3a² + 5b² − 16ab + 2bc − 6ac"
    ],
    "correct": 3,
    "answer": "3a² + 5b² − 16ab + 2bc − 6ac",
    "solution": "(2a − 3b − c)² = 4a² + 9b² + c² − 12ab + 6bc − 4ac\n(a + 2b + c)² = a² + 4b² + c² + 4ab + 4bc + 2ac\nDifference = 3a² + 5b² − 16ab + 2bc − 6ac",
    "exam": "CHSL - 11 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 406,
    "question": "If x² − 3.2x + 1 = 0 and x > 1, the value of (x² − 1/x²) is:",
    "options": [
      "16.8√0.39",
      "12.8√0.39",
      "16.8√0.32",
      "12.8√0.32"
    ],
    "correct": 1,
    "answer": "12.8√0.39",
    "solution": "Dividing by x: x + 1/x = 3.2\n(x − 1/x)² = 3.2² − 4 = 6.24, and x > 1 so x − 1/x = √6.24 = 4√0.39\nx² − 1/x² = (x + 1/x)(x − 1/x) = 3.2 × 4√0.39 = 12.8√0.39",
    "exam": "CHSL - 11 Aug 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 407,
    "question": "If x² + y² + z² = 2(x + z − 1), then the value of x³ + y³ + z³ is equal to:",
    "options": [
      "6",
      "1",
      "2",
      "8"
    ],
    "correct": 2,
    "answer": "2",
    "solution": "Rearrange: (x − 1)² + y² + (z − 1)² = 0\nSo x = 1, y = 0, z = 1\nx³ + y³ + z³ = 1 + 0 + 1 = 2",
    "exam": "CHSL - 11 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 408,
    "question": "If 4x² + y² = 40 and xy = 6, then the value of 2x − y is:",
    "options": [
      "1",
      "3",
      "4",
      "2"
    ],
    "correct": 2,
    "answer": "4",
    "solution": "(2x − y)² = 4x² + y² − 4xy\n= 40 − 24 = 16\n2x − y = 4",
    "exam": "CHSL - 11 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 409,
    "question": "If a − b = 9 and ab = 20, then a² + b² is:",
    "options": [
      "111",
      "115",
      "121",
      "118"
    ],
    "correct": 2,
    "answer": "121",
    "solution": "a² + b² = (a − b)² + 2ab\n= 81 + 40 = 121",
    "exam": "CHSL - 11 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 410,
    "question": "If x + 1/x = 2, then the value of x^11 + 1/x^20 is:",
    "options": [
      "0",
      "1",
      "2",
      "7"
    ],
    "correct": 2,
    "answer": "2",
    "solution": "x + 1/x = 2 gives (x − 1)² = 0, so x = 1\nx^11 + 1/x^20 = 1 + 1 = 2",
    "exam": "CHSL - 11 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 411,
    "question": "If ax + by = 1 and bx + ay = 2ab/(a² + b²), then the value of x (in terms of a and b) is:",
    "options": [
      "2b/(a² + b²)",
      "a/(a² + b²)",
      "b/(a² + b²)",
      "2a/(a² + b²)"
    ],
    "correct": 1,
    "answer": "a/(a² + b²)",
    "solution": "Multiply the first by a and the second by b, then subtract:\n(a² − b²)x = a − 2ab²/(a² + b²) = a(a² − b²)/(a² + b²)\nx = a/(a² + b²)",
    "exam": "CHSL - 11 Aug 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 412,
    "question": "What is the value of (a + b + c){(a − b)² + (b − c)² + (c − a)²}?",
    "options": [
      "2a³ + 2b³ + 2c³",
      "2a³ + 2b³ + 2c³ − 6abc",
      "3abc",
      "6abc"
    ],
    "correct": 1,
    "answer": "2a³ + 2b³ + 2c³ − 6abc",
    "solution": "(a − b)² + (b − c)² + (c − a)² = 2(a² + b² + c² − ab − bc − ca)\n(a + b + c)(a² + b² + c² − ab − bc − ca) = a³ + b³ + c³ − 3abc\nSo the value = 2a³ + 2b³ + 2c³ − 6abc",
    "exam": "CHSL - 13 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 413,
    "question": "What is the value of (a² + b² + 4c² − ab − 2bc − 2ca)(a + b + 2c)?",
    "options": [
      "a³ + b³ + 8c³ − 8abc",
      "a³ + b³ + 6c³ − 4abc",
      "4a³ + b³ + 8c³ − 9abc",
      "a³ + b³ + 8c³ − 6abc"
    ],
    "correct": 3,
    "answer": "a³ + b³ + 8c³ − 6abc",
    "solution": "Let x = a, y = b, z = 2c: (x² + y² + z² − xy − yz − zx)(x + y + z) = x³ + y³ + z³ − 3xyz\n= a³ + b³ + 8c³ − 3 × a × b × 2c\n= a³ + b³ + 8c³ − 6abc",
    "exam": "CHSL - 13 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 414,
    "question": "If x + 1/x = −2 (x < 0), then what is the value of x^7 + x^(−7) + x² + x^(−2)?",
    "options": [
      "4",
      "2",
      "1",
      "0"
    ],
    "correct": 3,
    "answer": "0",
    "solution": "x + 1/x = −2 gives (x + 1)² = 0, so x = −1\nx^7 + x^(−7) = −1 − 1 = −2, x² + x^(−2) = 1 + 1 = 2\nSum = 0",
    "exam": "CHSL - 13 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 415,
    "question": "If A + B = -5 and AB = 6, find the value of A³ + B³.",
    "options": [
      "35",
      "45",
      "215",
      "-35"
    ],
    "correct": 3,
    "answer": "-35",
    "solution": "A³ + B³ = (A + B)³ − 3AB(A + B)\n= (−5)³ − 3 × 6 × (−5)\n= −125 + 90 = −35",
    "exam": "CHSL - 13 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 416,
    "question": "What is the value of (4x² + 9y² + 12xy)/144?",
    "options": [
      "(x/3 + y/4)²",
      "(x/6 + y/4)²",
      "(x/4 + y/6)²",
      "(x/3 + y)²"
    ],
    "correct": 1,
    "answer": "(x/6 + y/4)²",
    "solution": "4x² + 9y² + 12xy = (2x + 3y)²\nDivide by 144 = 12²: ((2x + 3y)/12)²\n= (x/6 + y/4)²",
    "exam": "CHSL - 13 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 417,
    "question": "If x² + 1/x² = 7, then what is the value of x³ + 1/x³?",
    "options": [
      "36",
      "9",
      "27",
      "18"
    ],
    "correct": 3,
    "answer": "18",
    "solution": "(x + 1/x)² = 7 + 2 = 9 ⇒ x + 1/x = 3\nx³ + 1/x³ = (x + 1/x)³ − 3(x + 1/x)\n= 27 − 9 = 18",
    "exam": "CHSL - 13 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 418,
    "question": "If y + 1/y = 3, then what is the value of 1/y³ + y³?",
    "options": [
      "12",
      "27",
      "18",
      "24"
    ],
    "correct": 2,
    "answer": "18",
    "solution": "y³ + 1/y³ = (y + 1/y)³ − 3(y + 1/y)\n= 27 − 9 = 18",
    "exam": "CHSL - 13 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 419,
    "question": "What is the expansion of (a − 4)³?",
    "options": [
      "a³ − 12a² + 48a − 64",
      "a³ − 12a² + 48a + 64",
      "a³ + 12a² + 48a − 64",
      "a³ + 12a² + 48a + 64"
    ],
    "correct": 0,
    "answer": "a³ − 12a² + 48a − 64",
    "solution": "(a − b)³ = a³ − 3a²b + 3ab² − b³\n= a³ − 12a² + 48a − 64",
    "exam": "CHSL - 13 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 420,
    "question": "If a + 1/a = 2 and b + 1/b = −2, then what is the value of a² + 1/a² + b² + 1/b²?",
    "options": [
      "8",
      "4",
      "2",
      "0"
    ],
    "correct": 1,
    "answer": "4",
    "solution": "a + 1/a = 2 ⇒ a = 1, so a² + 1/a² = 2\nb + 1/b = −2 ⇒ b = −1, so b² + 1/b² = 2\nTotal = 4",
    "exam": "CHSL - 13 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 421,
    "question": "If x − y = 8 and 8xy = 8, then what is the value of 2x³ − 2y³?",
    "options": [
      "536",
      "1092",
      "1072",
      "1608"
    ],
    "correct": 2,
    "answer": "1072",
    "solution": "xy = 1\nx³ − y³ = (x − y)³ + 3xy(x − y) = 512 + 24 = 536\n2x³ − 2y³ = 2 × 536 = 1072",
    "exam": "CHSL - 13 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 422,
    "question": "If a + b + c = 12 and ab + bc + ca = 22, then what is the value of a³ + b³ + c³ − 3abc?",
    "options": [
      "1052",
      "936",
      "924",
      "876"
    ],
    "correct": 1,
    "answer": "936",
    "solution": "a² + b² + c² = 144 − 2 × 22 = 100\na³ + b³ + c³ − 3abc = (a + b + c)(a² + b² + c² − ab − bc − ca)\n= 12 × (100 − 22) = 936",
    "exam": "CHSL - 13 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 423,
    "question": "What is the expansion of (1 − 1/p)²?",
    "options": [
      "1 + 2/p − 1/p²",
      "1 − 2/p + 1/p²",
      "1 − 2/p − 1/p²",
      "1 + 2/p + 1/p²"
    ],
    "correct": 1,
    "answer": "1 − 2/p + 1/p²",
    "solution": "(a − b)² = a² − 2ab + b²\n(1 − 1/p)² = 1 − 2/p + 1/p²",
    "exam": "CHSL - 13 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 424,
    "question": "If x + 3y = 6, what is the value of x³ + 27y³ + 54xy?",
    "options": [
      "264",
      "258",
      "216",
      "220"
    ],
    "correct": 2,
    "answer": "216",
    "solution": "(x + 3y)³ = x³ + 27y³ + 9xy(x + 3y)\n= x³ + 27y³ + 54xy (since x + 3y = 6)\nValue = 6³ = 216",
    "exam": "CHSL - 14 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 425,
    "question": "The cost of 4 rings and 2 bangles of gold is ₹40,000. What is the cost of 10 rings and 5 bangles?",
    "options": [
      "₹1,00,000",
      "₹80,000",
      "₹1,20,000",
      "₹90,000"
    ],
    "correct": 0,
    "answer": "₹1,00,000",
    "solution": "4R + 2B = 40000 ⇒ 2R + B = 20000\n10R + 5B = 5(2R + B) = ₹1,00,000",
    "exam": "CHSL - 14 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 426,
    "question": "If x + 1/x = 2, then find the value of x⁵ + 1/x⁵.",
    "options": [
      "1",
      "3",
      "4",
      "2"
    ],
    "correct": 3,
    "answer": "2",
    "solution": "x + 1/x = 2 ⇒ (x − 1)² = 0 ⇒ x = 1\nx⁵ + 1/x⁵ = 1 + 1 = 2",
    "exam": "CHSL - 14 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 427,
    "question": "If p + q = 12 and pq = 14, then find the value of p² − pq + q².",
    "options": [
      "192",
      "181",
      "102",
      "144"
    ],
    "correct": 2,
    "answer": "102",
    "solution": "p² + q² − pq = (p + q)² − 3pq\n= 144 − 42 = 102",
    "exam": "CHSL - 14 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 428,
    "question": "If (y² + 1/y²) = 167 and y > 0, find the value of (y + 1/y).",
    "options": [
      "13",
      "−√165",
      "√165",
      "−13"
    ],
    "correct": 0,
    "answer": "13",
    "solution": "(y + 1/y)² = y² + 1/y² + 2 = 169\nSince y > 0, y + 1/y = 13",
    "exam": "CHSL - 14 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 429,
    "question": "Simplify the given expression: [(x + 3)³ + (x − 3)³] / (x² + 27)",
    "options": [
      "3x",
      "x",
      "4x",
      "2x"
    ],
    "correct": 3,
    "answer": "2x",
    "solution": "(x + 3)³ + (x − 3)³ = 2x³ + 54x (odd terms cancel)\n= 2x(x² + 27)\nDivide by (x² + 27): 2x",
    "exam": "CHSL - 14 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 430,
    "question": "If a − b = 5 and ab = 24, find the value of a³ − b³.",
    "options": [
      "455",
      "485",
      "385",
      "360"
    ],
    "correct": 1,
    "answer": "485",
    "solution": "a³ − b³ = (a − b)³ + 3ab(a − b)\n= 125 + 3 × 24 × 5 = 125 + 360 = 485",
    "exam": "CHSL - 14 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 431,
    "question": "Simplify the expression: (1/8)[1/(b − 1) − 1/(b + 1) − 2/(b² + 1) − 4/(b⁴ + 1)]",
    "options": [
      "1/(b⁸ − 1)",
      "8/(b⁸ + 1)",
      "8/(b⁸ − 1)",
      "1/(b⁸ + 1)"
    ],
    "correct": 0,
    "answer": "1/(b⁸ − 1)",
    "solution": "1/(b − 1) − 1/(b + 1) = 2/(b² − 1)\n2/(b² − 1) − 2/(b² + 1) = 4/(b⁴ − 1)\n4/(b⁴ − 1) − 4/(b⁴ + 1) = 8/(b⁸ − 1)\nMultiply by 1/8: 1/(b⁸ − 1)",
    "exam": "CHSL - 14 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 432,
    "question": "If a² + b² + c² = 160 and a + b + c = 16, find ab + bc + ca.",
    "options": [
      "96",
      "84",
      "48",
      "42"
    ],
    "correct": 2,
    "answer": "48",
    "solution": "(a + b + c)² = a² + b² + c² + 2(ab + bc + ca)\n256 = 160 + 2(ab + bc + ca)\nab + bc + ca = 48",
    "exam": "CHSL - 14 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 433,
    "question": "If 5x + y = 17 and xy = 6, then what is the value of 125x³ + y³?",
    "options": [
      "3383",
      "1530",
      "3183",
      "4913"
    ],
    "correct": 0,
    "answer": "3383",
    "solution": "125x³ + y³ = (5x + y)³ − 3 × 5x × y × (5x + y)\n= 17³ − 15 × 6 × 17\n= 4913 − 1530 = 3383",
    "exam": "CHSL - 14 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 434,
    "question": "What is the value of a² + b² + c² − 2ab − 2bc + 2ca?",
    "options": [
      "(a − b − c)²",
      "(a + b − c)²",
      "(a + b + c)²",
      "(a − b + c)²"
    ],
    "correct": 3,
    "answer": "(a − b + c)²",
    "solution": "(a − b + c)² = a² + b² + c² − 2ab − 2bc + 2ca\nThe signs match the given expression.",
    "exam": "CHSL - 14 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 435,
    "question": "If a³ = b³ + 988 and a − b = 4, then what is the value of 2a² + 2ab + 2b²?",
    "options": [
      "516",
      "494",
      "500",
      "247"
    ],
    "correct": 1,
    "answer": "494",
    "solution": "a³ − b³ = (a − b)(a² + ab + b²) = 988\na² + ab + b² = 988 ÷ 4 = 247\n2a² + 2ab + 2b² = 494",
    "exam": "CHSL - 14 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 436,
    "question": "If (x² − 1)/x = 8, then what is the value of (x⁶ − 1)/x³?",
    "options": [
      "496",
      "536",
      "512",
      "488"
    ],
    "correct": 1,
    "answer": "536",
    "solution": "x − 1/x = 8\n(x⁶ − 1)/x³ = x³ − 1/x³ = (x − 1/x)³ + 3(x − 1/x)\n= 512 + 24 = 536",
    "exam": "CHSL - 14 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 437,
    "question": "If a³ + 3a² + 3a = 63, then the value of a² + 2a is:",
    "options": [
      "22",
      "19",
      "15",
      "8"
    ],
    "correct": 2,
    "answer": "15",
    "solution": "Add 1: (a + 1)³ = 64, so a + 1 = 4 and a = 3\na² + 2a = 9 + 6 = 15",
    "exam": "CHSL - 14 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 438,
    "question": "If (k + 1/k)² = 9, then what is the value of k³ + 1/k³?",
    "options": [
      "27",
      "18",
      "15",
      "21"
    ],
    "correct": 1,
    "answer": "18",
    "solution": "Take k + 1/k = 3\nk³ + 1/k³ = (k + 1/k)³ − 3(k + 1/k)\n= 27 − 9 = 18",
    "exam": "CHSL - 14 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 439,
    "question": "If x² + 1/x² = 4, then what is the value of x⁴ + 1/x⁴?",
    "options": [
      "16",
      "14",
      "12",
      "20"
    ],
    "correct": 1,
    "answer": "14",
    "solution": "x⁴ + 1/x⁴ = (x² + 1/x²)² − 2\n= 16 − 2 = 14",
    "exam": "CHSL - 14 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 440,
    "question": "If a + b + c = 6 and a² + b² + c² = 40, then what is the value of a³ + b³ + c³ − 3abc?",
    "options": [
      "212",
      "252",
      "232",
      "206"
    ],
    "correct": 1,
    "answer": "252",
    "solution": "ab + bc + ca = (36 − 40)/2 = −2\na³ + b³ + c³ − 3abc = (a + b + c)(a² + b² + c² − ab − bc − ca)\n= 6 × (40 + 2) = 252",
    "exam": "CHSL - 14 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 441,
    "question": "If 9a + 9b + 9c = 81 and 4ab + 4bc + 4ca = 160, then what is the value of 6a² + 6b² + 6c²?",
    "options": [
      "1",
      "3",
      "4",
      "6"
    ],
    "correct": 3,
    "answer": "6",
    "solution": "a + b + c = 9 and ab + bc + ca = 40\na² + b² + c² = 9² − 2 × 40 = 1\n6(a² + b² + c²) = 6",
    "exam": "CHSL - 14 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 442,
    "question": "If a + 1/a = 8, then what is the value of 1/a⁴ + a⁴?",
    "options": [
      "4098",
      "3846",
      "3842",
      "4094"
    ],
    "correct": 2,
    "answer": "3842",
    "solution": "a² + 1/a² = 8² − 2 = 62\na⁴ + 1/a⁴ = 62² − 2 = 3844 − 2 = 3842",
    "exam": "CHSL - 14 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 443,
    "question": "If N + 1/N = √3, then find the value of N⁶ + 1/N⁶ + 11.",
    "options": [
      "−11",
      "9",
      "−2",
      "11"
    ],
    "correct": 1,
    "answer": "9",
    "solution": "N³ + 1/N³ = (√3)³ − 3(√3) = 0\nSo N⁶ = −1, giving N⁶ + 1/N⁶ = −2\nValue = −2 + 11 = 9",
    "exam": "CHSL - 15 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 444,
    "question": "What is the value of [(a + b)² − (a − b)²]/ab?",
    "options": [
      "1",
      "4",
      "8",
      "2"
    ],
    "correct": 1,
    "answer": "4",
    "solution": "(a + b)² − (a − b)² = 4ab\n4ab ÷ ab = 4",
    "exam": "CHSL - 15 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 445,
    "question": "What is the value of (a − b)³ − a³ + b³?",
    "options": [
      "3ab(a − b)",
      "−3ab(a + b)",
      "3ab(a + b)",
      "−3ab(a − b)"
    ],
    "correct": 3,
    "answer": "−3ab(a − b)",
    "solution": "(a − b)³ = a³ − 3a²b + 3ab² − b³\nSubtract a³ and add b³: −3a²b + 3ab²\n= −3ab(a − b)",
    "exam": "CHSL - 15 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 446,
    "question": "Compute the expression (299)² using algebraic identities.",
    "options": [
      "89301",
      "89402",
      "88401",
      "89401"
    ],
    "correct": 3,
    "answer": "89401",
    "solution": "(300 − 1)² = 300² − 2 × 300 × 1 + 1²\n= 90000 − 600 + 1 = 89401",
    "exam": "CHSL - 15 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 447,
    "question": "What is the value of (k − 1/k)(k² + 1/k²)(k⁴ + 1/k⁴)(k⁸ + 1/k⁸)(k^16 + 1/k^16)?",
    "options": [
      "k^64 − 1/k^64",
      "(k^32 − 1/k^32)/(k − 1/k)",
      "k^32 − 1/k^32",
      "(k^32 − 1/k^32)/(k + 1/k)"
    ],
    "correct": 3,
    "answer": "(k^32 − 1/k^32)/(k + 1/k)",
    "solution": "Multiply and divide by (k + 1/k)\n(k − 1/k)(k + 1/k) = k² − 1/k², then each next factor doubles the power\nProduct collapses to (k^32 − 1/k^32)\nValue = (k^32 − 1/k^32)/(k + 1/k)",
    "exam": "CHSL - 15 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 448,
    "question": "If (x − 8)² − (x + 8)² = 0. What is the value of x?",
    "options": [
      "-32",
      "32",
      "0",
      "1"
    ],
    "correct": 2,
    "answer": "0",
    "solution": "(x − 8)² − (x + 8)² = −32x\n−32x = 0, so x = 0",
    "exam": "CHSL - 15 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 449,
    "question": "If p + q = 7 and p² + q² = 25, then find the value of pq.",
    "options": [
      "12",
      "24",
      "36",
      "18"
    ],
    "correct": 0,
    "answer": "12",
    "solution": "(p + q)² = p² + q² + 2pq\n49 = 25 + 2pq\npq = 12",
    "exam": "CHSL - 15 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 450,
    "question": "If a⁴ + 1/a⁴ = 194, then what is the value of a³ + 1/a³?",
    "options": [
      "50",
      "52",
      "48",
      "44"
    ],
    "correct": 1,
    "answer": "52",
    "solution": "a² + 1/a² = √(194 + 2) = 14\na + 1/a = √(14 + 2) = 4\na³ + 1/a³ = 4³ − 3 × 4 = 52",
    "exam": "CHSL - 15 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 451,
    "question": "If a + b = 3 and ab = 2, then what is the value of 2a³ + 2b³?",
    "options": [
      "25",
      "27",
      "18",
      "20"
    ],
    "correct": 2,
    "answer": "18",
    "solution": "a³ + b³ = (a + b)³ − 3ab(a + b) = 27 − 18 = 9\n2a³ + 2b³ = 2 × 9 = 18",
    "exam": "CHSL - 15 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 452,
    "question": "If P + 1/P = 5, then what is the value of P³ + 1/P³?",
    "options": [
      "110",
      "95",
      "125",
      "120"
    ],
    "correct": 0,
    "answer": "110",
    "solution": "P³ + 1/P³ = (P + 1/P)³ − 3(P + 1/P)\n= 125 − 15 = 110",
    "exam": "CHSL - 15 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 453,
    "question": "If a² + b² + c² = 62 and a + b + c = 12, then what is the value of 4ab + 4bc + 4ca?",
    "options": [
      "164",
      "148",
      "152",
      "160"
    ],
    "correct": 0,
    "answer": "164",
    "solution": "(a + b + c)² = a² + b² + c² + 2(ab + bc + ca).\n144 = 62 + 2(ab + bc + ca), so ab + bc + ca = 41.\n4(ab + bc + ca) = 164.",
    "exam": "CHSL - 16 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 454,
    "question": "If x + 1/x = K/2, then what is the value of (x^8 + 1)/x^4?",
    "options": [
      "(K^4 − 16K² + 32)/16",
      "(K^4 − 8K² − 36)/32",
      "(K^4 − 8K² − 32)/16",
      "(K^4 − 8K² + 32)/16"
    ],
    "correct": 0,
    "answer": "(K^4 − 16K² + 32)/16",
    "solution": "(x^8 + 1)/x^4 = x^4 + 1/x^4.\nx² + 1/x² = K²/4 − 2.\nx^4 + 1/x^4 = (K²/4 − 2)² − 2 = K^4/16 − K² + 2.\n= (K^4 − 16K² + 32)/16.",
    "exam": "CHSL - 16 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 455,
    "question": "If a = 10 and b = 3, then what is the value of (a + b)²/(a² − b²)?",
    "options": [
      "185/91",
      "182/93",
      "185/93",
      "169/91"
    ],
    "correct": 3,
    "answer": "169/91",
    "solution": "(a + b)² = 13² = 169.\na² − b² = 100 − 9 = 91.\nValue = 169/91.",
    "exam": "CHSL - 16 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 456,
    "question": "If A + 1/A = −1, then find the value of (A^6 + A³ − 1)/(A^9 + A³ − 1).",
    "options": [
      "1",
      "-1",
      "0",
      "2"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "A + 1/A = −1 gives A² + A + 1 = 0, so A³ = 1.\nThen A^6 = 1 and A^9 = 1.\nValue = (1 + 1 − 1)/(1 + 1 − 1) = 1.",
    "exam": "CHSL - 16 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 457,
    "question": "If (x + 1)² + (x + 2)² = 16, then what is the value of 4x² + 12x + 40?",
    "options": [
      "74",
      "56",
      "62",
      "52"
    ],
    "correct": 2,
    "answer": "62",
    "solution": "Expand: 2x² + 6x + 5 = 16, so 2x² + 6x = 11.\n4x² + 12x = 22.\nValue = 22 + 40 = 62.",
    "exam": "CHSL - 16 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 458,
    "question": "What is the expansion of (x + 11)(x − 11)?",
    "options": [
      "x² + 11",
      "x² − 121",
      "x² + 121",
      "x² − 11"
    ],
    "correct": 1,
    "answer": "x² − 121",
    "solution": "(a + b)(a − b) = a² − b².\n(x + 11)(x − 11) = x² − 121.",
    "exam": "CHSL - 16 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 459,
    "question": "If x + 1/x = 2K, then what is the value of x^4 + 1/x^4?",
    "options": [
      "16K^4 − 16K² − 1",
      "8K^4 + 4K² − 1",
      "16K^4 − 16K² + 2",
      "16K^4 − 4K² − 1"
    ],
    "correct": 2,
    "answer": "16K^4 − 16K² + 2",
    "solution": "x² + 1/x² = 4K² − 2.\nx^4 + 1/x^4 = (4K² − 2)² − 2.\n= 16K^4 − 16K² + 2.",
    "exam": "CHSL - 16 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 460,
    "question": "What is the value of a² + 4b² + 9c² − 4ab + 12bc − 6ca?",
    "options": [
      "(a + 2b − 3c)²",
      "(2a − b − 3c)²",
      "(2b − a − 3c)²",
      "(a − 2b − 3c)²"
    ],
    "correct": 3,
    "answer": "(a − 2b − 3c)²",
    "solution": "Match with (x + y + z)² where x = a, y = −2b, z = −3c.\n2xy = −4ab, 2yz = 12bc, 2zx = −6ca, all match.\nSo the value is (a − 2b − 3c)².",
    "exam": "CHSL - 16 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 461,
    "question": "If (d + e + f) = 14, (d² + e² + f²) = 96, then find the value of (de + ef + fd).",
    "options": [
      "75",
      "25",
      "50",
      "100"
    ],
    "correct": 2,
    "answer": "50",
    "solution": "(d + e + f)² = d² + e² + f² + 2(de + ef + fd).\n196 = 96 + 2(de + ef + fd).\nde + ef + fd = 50.",
    "exam": "CHSL - 17 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 462,
    "question": "If g = (2 − √3), what will be the value of (g³ − 1/g³)?",
    "options": [
      "−30√3",
      "52",
      "30√3",
      "−52"
    ],
    "correct": 0,
    "answer": "−30√3",
    "solution": "1/g = 2 + √3, so g − 1/g = −2√3.\ng³ − 1/g³ = (g − 1/g)³ + 3(g − 1/g).\n= −24√3 − 6√3 = −30√3.",
    "exam": "CHSL - 17 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 463,
    "question": "Simplify the expression: (2x + 13 − y)(2x − 13 − y)",
    "options": [
      "4x² − y² − 4xy − 169",
      "4x² + y² + 4xy − 169",
      "4x² + y² − 4xy − 169",
      "4x² + y² − 4xy + 169"
    ],
    "correct": 2,
    "answer": "4x² + y² − 4xy − 169",
    "solution": "Write as ((2x − y) + 13)((2x − y) − 13) = (2x − y)² − 169.\n= 4x² + y² − 4xy − 169.",
    "exam": "CHSL - 17 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 464,
    "question": "Simplify (3x − 2y)(3x + 2y)(9x² + 4y²).",
    "options": [
      "81x⁴ + 16y⁴",
      "81y⁴ − 16x⁴",
      "81y⁴ + 16x⁴",
      "81x⁴ − 16y⁴"
    ],
    "correct": 3,
    "answer": "81x⁴ − 16y⁴",
    "solution": "(3x − 2y)(3x + 2y) = 9x² − 4y²\n(9x² − 4y²)(9x² + 4y²) = 81x⁴ − 16y⁴",
    "exam": "CHSL - 17 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 465,
    "question": "Simplify the given expression: (5p + 3q)(5p − 3q)",
    "options": [
      "25p² − 9q² + 30pq",
      "25p² − 9q²",
      "25p² + 9q²",
      "25p² + 9q² − 30pq"
    ],
    "correct": 1,
    "answer": "25p² − 9q²",
    "solution": "(a + b)(a − b) = a² − b²\n(5p)² − (3q)² = 25p² − 9q²",
    "exam": "CHSL - 17 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 466,
    "question": "If p² − 4p − 1 = 0, then the value of p² + 3p + 1/p² − 3/p is:",
    "options": [
      "40",
      "50",
      "65",
      "30"
    ],
    "correct": 3,
    "answer": "30",
    "solution": "Divide by p: p − 1/p = 4\np² + 1/p² = 4² + 2 = 18\n3p − 3/p = 3 × 4 = 12\nValue = 18 + 12 = 30",
    "exam": "CHSL - 17 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 467,
    "question": "Simplify the given expression and find the value for x = −1: (10x² + 5x + 2xy + y)/(5x + y)",
    "options": [
      "−1",
      "0",
      "1",
      "2"
    ],
    "correct": 0,
    "answer": "−1",
    "solution": "Numerator = 5x(2x + 1) + y(2x + 1) = (5x + y)(2x + 1)\nExpression = 2x + 1\nAt x = −1: −2 + 1 = −1",
    "exam": "CHSL - 17 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 468,
    "question": "Simplify the expression: (a + b)/(a − b) ÷ (a + b)²/(a² − b²)",
    "options": [
      "−1",
      "(a + b)",
      "0",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "= (a + b)/(a − b) × (a − b)(a + b)/(a + b)²\n= (a + b)²/(a + b)²\n= 1",
    "exam": "CHSL - 17 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 469,
    "question": "If (y² + 1/y²) = 74 and y > 1, find the value of (y − 1/y).",
    "options": [
      "6√2",
      "−2√19",
      "2√19",
      "−6√2"
    ],
    "correct": 0,
    "answer": "6√2",
    "solution": "(y − 1/y)² = y² + 1/y² − 2 = 72\ny > 1, so y − 1/y > 0\ny − 1/y = √72 = 6√2",
    "exam": "CHSL - 17 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 470,
    "question": "If 3x − 2y = 3 and xy = 9, then find the value of 3x + 2y.",
    "options": [
      "16",
      "13",
      "14",
      "15"
    ],
    "correct": 3,
    "answer": "15",
    "solution": "(3x + 2y)² = (3x − 2y)² + 24xy\n= 9 + 216 = 225\n3x + 2y = 15",
    "exam": "CHSL - 17 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 471,
    "question": "If px + qy = 1 and qx + py = 2pq/(p² + q²), then (x² + y²)(p² + q²) is equal to:",
    "options": [
      "2",
      "3",
      "0",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "Solve the two equations: x = p/(p² + q²), y = q/(p² + q²)\n(Check: px + qy = (p² + q²)/(p² + q²) = 1)\nx² + y² = (p² + q²)/(p² + q²)² = 1/(p² + q²)\nProduct = 1",
    "exam": "CHSL - 17 Aug 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 472,
    "question": "If (a + b + c) = 7 and ab + bc + ca = 12, find the value of a² + b² + c².",
    "options": [
      "29",
      "31",
      "27",
      "25"
    ],
    "correct": 3,
    "answer": "25",
    "solution": "a² + b² + c² = (a + b + c)² − 2(ab + bc + ca)\n= 49 − 24 = 25",
    "exam": "CHSL - 17 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 473,
    "question": "If a + b + c = 0 and ab + bc + ca = −11, then what is the value of a² + b² + c²?",
    "options": [
      "−11",
      "22",
      "0",
      "11"
    ],
    "correct": 1,
    "answer": "22",
    "solution": "a² + b² + c² = (a + b + c)² − 2(ab + bc + ca)\n= 0 − 2(−11) = 22",
    "exam": "CHSL - 17 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 474,
    "question": "If (p² + 1/p²) = 14, then find the value of (p³ + 1/p³).",
    "options": [
      "56",
      "60",
      "48",
      "52"
    ],
    "correct": 3,
    "answer": "52",
    "solution": "(p + 1/p)² = 14 + 2 = 16, so p + 1/p = 4 (taking the positive value)\np³ + 1/p³ = (p + 1/p)³ − 3(p + 1/p)\n= 64 − 12 = 52",
    "exam": "CHSL - 17 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 475,
    "question": "If a + b + c = 0 and a² + b² + c² = 40, then what is the value of ab + bc + ca?",
    "options": [
      "−30",
      "−20",
      "−25",
      "−40"
    ],
    "correct": 1,
    "answer": "−20",
    "solution": "(a + b + c)² = a² + b² + c² + 2(ab + bc + ca)\n0 = 40 + 2(ab + bc + ca)\nab + bc + ca = −20",
    "exam": "CHSL - 17 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 476,
    "question": "If the sum of a number and its reciprocal is 4, find the sum of their squares.",
    "options": [
      "12",
      "16",
      "14",
      "18"
    ],
    "correct": 2,
    "answer": "14",
    "solution": "x + 1/x = 4\nx² + 1/x² = 4² − 2 = 14",
    "exam": "CHSL - 17 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 477,
    "question": "If a = 12, b = −7 and c = −5, then what is the value of a³ + b³ + c³?",
    "options": [
      "1260",
      "1125",
      "1200",
      "1380"
    ],
    "correct": 0,
    "answer": "1260",
    "solution": "a + b + c = 12 − 7 − 5 = 0\nSo a³ + b³ + c³ = 3abc\n= 3 × 12 × (−7) × (−5) = 1260",
    "exam": "CHSL - 17 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 478,
    "question": "If x⁴ + 1/x⁴ = 16, then what is the value of x² + 1/x²?",
    "options": [
      "4√2",
      "3√2",
      "2√2",
      "5√2"
    ],
    "correct": 1,
    "answer": "3√2",
    "solution": "(x² + 1/x²)² = x⁴ + 1/x⁴ + 2 = 18\nx² + 1/x² = √18 = 3√2",
    "exam": "CHSL - 17 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 479,
    "question": "If a + b + c = 1, ab + bc + ca = −1 and abc = −1, then what is the value of a³ + b³ + c³?",
    "options": [
      "3",
      "5",
      "2",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "a² + b² + c² = 1² − 2(−1) = 3\na³ + b³ + c³ − 3abc = (a + b + c)(a² + b² + c² − ab − bc − ca) = 1 × (3 + 1) = 4\na³ + b³ + c³ = 4 + 3(−1) = 1",
    "exam": "CHSL - 17 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 480,
    "question": "If 1/(x − 2) + x = 8, then what is the value of 1/(x − 2)² + (x − 2)²?",
    "options": [
      "38",
      "36",
      "40",
      "34"
    ],
    "correct": 3,
    "answer": "34",
    "solution": "Subtract 2 from both sides: 1/(x − 2) + (x − 2) = 6\nSquare: 1/(x − 2)² + (x − 2)² + 2 = 36\nValue = 34",
    "exam": "CHSL - 17 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 481,
    "question": "What is the value of (x + 1)(x² − x + 1)?",
    "options": [
      "x³ − 1",
      "x³ + x",
      "x³ + 1",
      "x³ − x"
    ],
    "correct": 2,
    "answer": "x³ + 1",
    "solution": "(a + b)(a² − ab + b²) = a³ + b³\nWith a = x, b = 1: x³ + 1",
    "exam": "CHSL - 17 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 482,
    "question": "If (a + b + c)/2 = 16 and 2ab + 2bc + 2ca = 120, then what is the value of 4a² + 4b² + 4c²?",
    "options": [
      "2828",
      "3368",
      "3616",
      "3056"
    ],
    "correct": 2,
    "answer": "3616",
    "solution": "a + b + c = 32\na² + b² + c² = 32² − 120 = 1024 − 120 = 904\n4(a² + b² + c²) = 3616",
    "exam": "CHSL - 20 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 483,
    "question": "What is the expansion of (2 + 1/p)²?",
    "options": [
      "4 + 4/p + 1/p²",
      "2 + 2/p + 1/p²",
      "2 + 4/p + 1/p²",
      "4 + 2/p + 1/p²"
    ],
    "correct": 0,
    "answer": "4 + 4/p + 1/p²",
    "solution": "(a + b)² = a² + 2ab + b²\n= 4 + 2 × 2 × 1/p + 1/p² = 4 + 4/p + 1/p²",
    "exam": "CHSL - 20 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 484,
    "question": "If a − b = 8 and 4ab = 84, then what is the value of 3a³ − 3b³?",
    "options": [
      "1016",
      "2032",
      "1018",
      "3048"
    ],
    "correct": 3,
    "answer": "3048",
    "solution": "ab = 21\na³ − b³ = (a − b)³ + 3ab(a − b) = 512 + 504 = 1016\n3(a³ − b³) = 3048",
    "exam": "CHSL - 20 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 485,
    "question": "If m² − n² = 21 and m − n = 3, find the value of m + n.",
    "options": [
      "7",
      "4",
      "24",
      "18"
    ],
    "correct": 0,
    "answer": "7",
    "solution": "m² − n² = (m + n)(m − n)\nm + n = 21/3 = 7",
    "exam": "CHSL - 20 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 486,
    "question": "If a + b = 24 and 8ab = 256, then what is the value of 3a² + 3b²?",
    "options": [
      "1536",
      "1024",
      "512",
      "1636"
    ],
    "correct": 0,
    "answer": "1536",
    "solution": "ab = 32\na² + b² = 24² − 2 × 32 = 576 − 64 = 512\n3(a² + b²) = 1536",
    "exam": "CHSL - 20 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 487,
    "question": "If 6^x = 3^y = 2^z, then what is the value of 1/y + 1/z − 1/x?",
    "options": [
      "1",
      "0",
      "3",
      "6"
    ],
    "correct": 1,
    "answer": "0",
    "solution": "Let 6^x = 3^y = 2^z = k\nThen 6 = k^(1/x), 3 = k^(1/y), 2 = k^(1/z)\n3 × 2 = 6 → k^(1/y + 1/z) = k^(1/x)\nSo 1/y + 1/z − 1/x = 0",
    "exam": "CHSL - 20 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 488,
    "question": "What is the value of (1 + x)/(1 − x²) ÷ (1 + x)/(1 − x⁴) − (1 − x⁴)/(1 − x) × (1 + x)/(1 − x²)?",
    "options": [
      "2x(1 + x²)/(1 − x)",
      "2x(1 + x²)/(x − 1)",
      "(1 − x)²",
      "(1 + x²)"
    ],
    "correct": 1,
    "answer": "2x(1 + x²)/(x − 1)",
    "solution": "First part = (1 − x⁴)/(1 − x²) = 1 + x²\nSecond part = (1 + x²)(1 − x²)(1 + x)/((1 − x)(1 − x²)) = (1 + x²)(1 + x)/(1 − x)\nDifference = (1 + x²)[1 − (1 + x)/(1 − x)] = (1 + x²)(−2x)/(1 − x)\n= 2x(1 + x²)/(x − 1)",
    "exam": "CHSL - 20 Mar 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 489,
    "question": "If sum of squares of two real numbers is 12 and the product of the numbers is 4, find the difference between the numbers.",
    "options": [
      "4",
      "8",
      "1",
      "2"
    ],
    "correct": 3,
    "answer": "2",
    "solution": "(a − b)² = a² + b² − 2ab = 12 − 8 = 4\na − b = 2",
    "exam": "CHSL - 20 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 490,
    "question": "If m − 1/m = 7, then what is the value of m² + 1/m²?",
    "options": [
      "0",
      "51",
      "53",
      "49"
    ],
    "correct": 1,
    "answer": "51",
    "solution": "(m − 1/m)² = m² + 1/m² − 2 = 49\nm² + 1/m² = 51",
    "exam": "CHSL - 20 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 491,
    "question": "If (p + q) = 5 and pq = 18, then what is the value of p³ + q³?",
    "options": [
      "-270",
      "125",
      "-145",
      "135"
    ],
    "correct": 2,
    "answer": "-145",
    "solution": "p³ + q³ = (p + q)³ − 3pq(p + q)\n= 125 − 3 × 18 × 5 = 125 − 270 = −145",
    "exam": "CHSL - 20 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 492,
    "question": "If (a + b)² = 100 and ab = 25 then find the value of (a − b).",
    "options": [
      "20",
      "25",
      "0",
      "10"
    ],
    "correct": 2,
    "answer": "0",
    "solution": "(a − b)² = (a + b)² − 4ab = 100 − 100 = 0\na − b = 0",
    "exam": "CHSL - 20 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 493,
    "question": "If x = −2 and y = 1, then what is the value of (4/x + y)(16/x² + y² − 4y/x)?",
    "options": [
      "-5",
      "7",
      "-7",
      "5"
    ],
    "correct": 2,
    "answer": "-7",
    "solution": "This is (a + b)(a² + b² − ab) with a = 4/x, b = y, so it equals a³ + b³\na = 4/(−2) = −2, b = 1\na³ + b³ = −8 + 1 = −7",
    "exam": "CHSL - 20 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 494,
    "question": "What is the value of (9x² + 12xy + 4y²)/36?",
    "options": [
      "(x/3 + y/2)²",
      "(x/2 − y/3)²",
      "(x/2 + y/3)²",
      "(x/4 + y/3)²"
    ],
    "correct": 2,
    "answer": "(x/2 + y/3)²",
    "solution": "9x² + 12xy + 4y² = (3x + 2y)²\nDivide by 36 = 6²: ((3x + 2y)/6)²\n= (x/2 + y/3)²",
    "exam": "CHSL - 21 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 495,
    "question": "Find the value of (p + 2q)² − (p − 2q)².",
    "options": [
      "10pq",
      "8pq",
      "4pq",
      "6pq"
    ],
    "correct": 1,
    "answer": "8pq",
    "solution": "(a + b)² − (a − b)² = 4ab\nWith a = p, b = 2q: 4 × p × 2q = 8pq",
    "exam": "CHSL - 21 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 496,
    "question": "If K/(K² − 2K + 1) = 1/6, then what is the value of 1/K³ + K³?",
    "options": [
      "472",
      "492",
      "512",
      "488"
    ],
    "correct": 3,
    "answer": "488",
    "solution": "K² − 2K + 1 = 6K, so K² − 8K + 1 = 0\nDivide by K: K + 1/K = 8\nK³ + 1/K³ = 8³ − 3 × 8 = 512 − 24 = 488",
    "exam": "CHSL - 21 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 497,
    "question": "If (a + b) = 16 and a³ + b³ = 1456, then what is the value of ab?",
    "options": [
      "50",
      "48",
      "64",
      "55"
    ],
    "correct": 3,
    "answer": "55",
    "solution": "a³ + b³ = (a + b)³ − 3ab(a + b)\n1456 = 4096 − 48ab\n48ab = 2640, ab = 55",
    "exam": "CHSL - 21 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 498,
    "question": "If ((17)³ − (7)³)/(17² + 7² + k) = 10, then what is the value of k?",
    "options": [
      "102",
      "119",
      "136",
      "85"
    ],
    "correct": 1,
    "answer": "119",
    "solution": "a³ − b³ = (a − b)(a² + ab + b²)\nWith a − b = 10, the denominator must be 17² + 17 × 7 + 7²\nk = 17 × 7 = 119",
    "exam": "CHSL - 21 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 499,
    "question": "If a + 1/a = 4, then what is the value of a⁴ + 1/a⁴?",
    "options": [
      "206",
      "194",
      "204",
      "198"
    ],
    "correct": 1,
    "answer": "194",
    "solution": "a² + 1/a² = 4² − 2 = 14\na⁴ + 1/a⁴ = 14² − 2 = 194",
    "exam": "CHSL - 21 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 500,
    "question": "What is the value of (k + 1/k)(k − 1/k)(k² + 1/k²)(k⁴ + 1/k⁴)?",
    "options": [
      "k¹⁶ + 1/k¹⁶",
      "k¹⁶ − 1/k¹⁶",
      "k⁸ − 1/k⁸",
      "k⁸ + 1/k⁸"
    ],
    "correct": 2,
    "answer": "k⁸ − 1/k⁸",
    "solution": "(k + 1/k)(k − 1/k) = k² − 1/k²\n(k² − 1/k²)(k² + 1/k²) = k⁴ − 1/k⁴\n(k⁴ − 1/k⁴)(k⁴ + 1/k⁴) = k⁸ − 1/k⁸",
    "exam": "CHSL - 21 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 501,
    "question": "If a + b = 6 and ab = 4, then what is the value of a³ + b³?",
    "options": [
      "125",
      "120",
      "144",
      "81"
    ],
    "correct": 2,
    "answer": "144",
    "solution": "a³ + b³ = (a + b)³ − 3ab(a + b)\n= 216 − 3 × 4 × 6 = 216 − 72 = 144",
    "exam": "CHSL - 21 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 502,
    "question": "If a + b + c = 15 and ab + bc + ca = 22, then find the value of a² + b² + c².",
    "options": [
      "131",
      "141",
      "161",
      "181"
    ],
    "correct": 3,
    "answer": "181",
    "solution": "a² + b² + c² = (a + b + c)² − 2(ab + bc + ca)\n= 225 − 44 = 181",
    "exam": "CHSL - 7 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 503,
    "question": "Simplify the following expression.\n{[(x − 5)(x − 1)] − [(9x − 5)(9x − 1)]} ÷ 16x",
    "options": [
      "2x(5x − 3)",
      "−(5x − 3)",
      "x(5x − 3)",
      "−6x(5x − 3)"
    ],
    "correct": 1,
    "answer": "−(5x − 3)",
    "solution": "(x − 5)(x − 1) = x² − 6x + 5\n(9x − 5)(9x − 1) = 81x² − 54x + 5\nDifference = −80x² + 48x = −16x(5x − 3)\nDivide by 16x: −(5x − 3)",
    "exam": "CHSL - 7 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 504,
    "question": "If x + 1/x = 2, then find the value of x^1823 + 1/x^1929.",
    "options": [
      "2",
      "1",
      "0",
      "−1"
    ],
    "correct": 0,
    "answer": "2",
    "solution": "x + 1/x = 2 gives (x − 1)² = 0, so x = 1\nAny power of 1 is 1\nValue = 1 + 1 = 2",
    "exam": "CHSL - 7 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 505,
    "question": "For what positive value of k, the equation 3x² + 2kx + 3 = 0 has real and equal roots?",
    "options": [
      "12",
      "1",
      "3",
      "9"
    ],
    "correct": 2,
    "answer": "3",
    "solution": "Equal roots need discriminant = 0\n(2k)² − 4 × 3 × 3 = 0\n4k² = 36, so k = 3",
    "exam": "CHSL - 7 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 506,
    "question": "The algebraic expression 2x² − 32 is equal to ______.",
    "options": [
      "2(x − 4)²",
      "(x + 4)(x − 4)",
      "2(x + 4)²",
      "2(x + 4)(x − 4)"
    ],
    "correct": 3,
    "answer": "2(x + 4)(x − 4)",
    "solution": "2x² − 32 = 2(x² − 16)\n= 2(x + 4)(x − 4)",
    "exam": "CHSL - 7 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 507,
    "question": "If (x − 1/x) = 0.4, and x > 0, what is the value of (x² + 1/x²)?",
    "options": [
      "4.16",
      "3.32",
      "1.84",
      "2.16"
    ],
    "correct": 3,
    "answer": "2.16",
    "solution": "x² + 1/x² = (x − 1/x)² + 2\n= 0.16 + 2 = 2.16",
    "exam": "CHSL - 7 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 508,
    "question": "If (x + 1/x) = 5, then the value of (x⁵ + 1/x⁵) is:",
    "options": [
      "2535",
      "2540",
      "2515",
      "2525"
    ],
    "correct": 3,
    "answer": "2525",
    "solution": "x² + 1/x² = 25 − 2 = 23\nx³ + 1/x³ = 125 − 15 = 110\nx⁵ + 1/x⁵ = 23 × 110 − 5\n= 2525",
    "exam": "CHSL - 7 Aug 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 509,
    "question": "If x + 1/x = −1, then what is the value of x^15 + 1/x^15?",
    "options": [
      "3",
      "2",
      "−1",
      "0"
    ],
    "correct": 1,
    "answer": "2",
    "solution": "x + 1/x = −1 gives x² + x + 1 = 0\nMultiply by (x − 1): x³ = 1\nx^15 = (x³)^5 = 1\nValue = 1 + 1 = 2",
    "exam": "CHSL - 7 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 510,
    "question": "Simplify: [(l − m)³ + (m − n)³ + (n − l)³] / [12(l − m)(m − n)(n − l)] = ?",
    "options": [
      "2/3",
      "1/2",
      "3/2",
      "1/4"
    ],
    "correct": 3,
    "answer": "1/4",
    "solution": "(l − m) + (m − n) + (n − l) = 0\nIf a + b + c = 0, then a³ + b³ + c³ = 3abc\nValue = 3/12 = 1/4",
    "exam": "CHSL - 7 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 511,
    "question": "If x² + y² + z² = 628 and xy + yz + zx = 24, then find the value of (x + y + z).",
    "options": [
      "24",
      "26",
      "28",
      "22"
    ],
    "correct": 1,
    "answer": "26",
    "solution": "(x + y + z)² = 628 + 2 × 24 = 676\nx + y + z = 26",
    "exam": "CHSL - 7 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 512,
    "question": "Simplify the given expression.\n(x³ + y³ + z³ − 3xyz)/[(x − y)² + (y − z)² + (z − x)²]",
    "options": [
      "1/3 (x + y + z)",
      "(x + y + z)",
      "1/4 (x + y + z)",
      "1/2 (x + y + z)"
    ],
    "correct": 3,
    "answer": "1/2 (x + y + z)",
    "solution": "x³ + y³ + z³ − 3xyz = (x + y + z) × 1/2[(x − y)² + (y − z)² + (z − x)²]\nSo the ratio = 1/2 (x + y + z)",
    "exam": "CHSL - 7 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 513,
    "question": "If (x − 1/(x − 2)) = 7, then the value of (x − 2)³ − 1/(x − 2)³ is:",
    "options": [
      "130",
      "115",
      "140",
      "125"
    ],
    "correct": 2,
    "answer": "140",
    "solution": "Let y = x − 2; then y + 2 − 1/y = 7, so y − 1/y = 5\ny³ − 1/y³ = (y − 1/y)³ + 3(y − 1/y)\n= 125 + 15 = 140",
    "exam": "CHSL - 7 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 514,
    "question": "If x² − 11x + 1 = 0, what is the value of x⁸ − 14159x⁴ + 11?",
    "options": [
      "9",
      "10",
      "12",
      "11"
    ],
    "correct": 1,
    "answer": "10",
    "solution": "x + 1/x = 11, so x² + 1/x² = 119\nx⁴ + 1/x⁴ = 119² − 2 = 14159\nSo x⁸ + 1 = 14159x⁴, i.e. x⁸ − 14159x⁴ = −1\nValue = −1 + 11 = 10",
    "exam": "CHSL - 8 Aug 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 515,
    "question": "If a + b + c = 16, ab + bc + ac = 81, what is the value of a² + b² + c²?",
    "options": [
      "94",
      "98",
      "89",
      "87"
    ],
    "correct": 0,
    "answer": "94",
    "solution": "a² + b² + c² = (a + b + c)² − 2(ab + bc + ca)\n= 256 − 162 = 94",
    "exam": "CHSL - 8 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 516,
    "question": "Simplify the following expression.\n(a + b + c)² − (a − b + c)² + 4ac",
    "options": [
      "4(bc + ac)",
      "2(ab + bc + ac)",
      "4(ab + bc + ac)",
      "4(bc + ab)"
    ],
    "correct": 2,
    "answer": "4(ab + bc + ac)",
    "solution": "Difference of squares: [(a + b + c) − (a − b + c)][(a + b + c) + (a − b + c)]\n= 2b × 2(a + c) = 4ab + 4bc\nAdd 4ac: 4(ab + bc + ac)",
    "exam": "CHSL - 8 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 517,
    "question": "If x² − 5√5x + 1 = 0, and x > 0, what is the value of (x³ − 1/x³)?",
    "options": [
      "1331",
      "1364",
      "1296",
      "1244"
    ],
    "correct": 1,
    "answer": "1364",
    "solution": "Divide by x: x + 1/x = 5√5\n(x − 1/x)² = (x + 1/x)² − 4 = 125 − 4 = 121, so x − 1/x = 11\nx³ − 1/x³ = (x − 1/x)³ + 3(x − 1/x) = 1331 + 33 = 1364",
    "exam": "CHSL - 8 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 518,
    "question": "If √a = 3b, then a/b² is equal to:",
    "options": [
      "1/6",
      "6",
      "1/9",
      "9"
    ],
    "correct": 3,
    "answer": "9",
    "solution": "Square both sides: a = 9b²\na/b² = 9",
    "exam": "CHSL - 8 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 519,
    "question": "If x⁴ + 1/x⁴ = 194, x > 0, then find the value of x³ + 1/x³ + x + 1/x.",
    "options": [
      "76",
      "66",
      "56",
      "46"
    ],
    "correct": 2,
    "answer": "56",
    "solution": "x² + 1/x² = √(194 + 2) = 14\nx + 1/x = √(14 + 2) = 4\nx³ + 1/x³ = 4³ − 3 × 4 = 52\nTotal = 52 + 4 = 56",
    "exam": "CHSL - 8 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 520,
    "question": "If a + b + c = 5 and a² + b² + c² = 15, then find the value of a³ + b³ + c³ − 3abc − 27.",
    "options": [
      "23",
      "27",
      "25",
      "21"
    ],
    "correct": 0,
    "answer": "23",
    "solution": "ab + bc + ca = (25 − 15)/2 = 5\na³ + b³ + c³ − 3abc = (a + b + c)(a² + b² + c² − ab − bc − ca) = 5 × 10 = 50\nValue = 50 − 27 = 23",
    "exam": "CHSL - 8 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 521,
    "question": "If x² + y² = 427 and xy = 202, then find the value of (x + y)/(x − y).",
    "options": [
      "√(835/23)",
      "√(830/29)",
      "√(831/23)",
      "√(830/23)"
    ],
    "correct": 2,
    "answer": "√(831/23)",
    "solution": "(x + y)² = 427 + 2 × 202 = 831\n(x − y)² = 427 − 404 = 23\n(x + y)/(x − y) = √(831/23)",
    "exam": "CHSL - 8 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 522,
    "question": "If (4y − 4/y) = 11, find the value of (y² + 1/y²).",
    "options": [
      "7 9/16",
      "5 9/16",
      "9 11/16",
      "9 9/16"
    ],
    "correct": 3,
    "answer": "9 9/16",
    "solution": "Divide by 4: y − 1/y = 11/4\ny² + 1/y² = (y − 1/y)² + 2 = 121/16 + 2 = 153/16\n= 9 9/16",
    "exam": "CHSL - 8 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 523,
    "question": "If (y − 1/y) = −9, what will be the value of (y⁵ − 1/y⁵)?",
    "options": [
      "−62757",
      "−62748",
      "−62739",
      "−59049"
    ],
    "correct": 2,
    "answer": "−62739",
    "solution": "y² + 1/y² = 81 + 2 = 83\ny³ − 1/y³ = (−9)³ + 3(−9) = −756\n(y² + 1/y²)(y³ − 1/y³) = (y⁵ − 1/y⁵) + (y − 1/y)\ny⁵ − 1/y⁵ = 83 × (−756) − (−9) = −62748 + 9 = −62739",
    "exam": "CHSL - 8 Aug 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 524,
    "question": "If x² − 4x − 1 = 0, then find the value of x² + 1/x² − 5.",
    "options": [
      "17",
      "12",
      "15",
      "13"
    ],
    "correct": 3,
    "answer": "13",
    "solution": "Divide by x: x − 1/x = 4\nx² + 1/x² = 16 + 2 = 18\nValue = 18 − 5 = 13",
    "exam": "CHSL - 9 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 525,
    "question": "The algebraic expression 4x² − y² + 6y − 9 is equal to ______.",
    "options": [
      "(2x + y − 3)(2x − y + 3)",
      "(2x − y − 3)(2x − y + 3)",
      "(2x + y − 3)²",
      "(2x + y + 3)²"
    ],
    "correct": 0,
    "answer": "(2x + y − 3)(2x − y + 3)",
    "solution": "−y² + 6y − 9 = −(y − 3)²\n4x² − (y − 3)² = (2x + y − 3)(2x − y + 3)",
    "exam": "CHSL - 9 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 526,
    "question": "If x = (√6 − 1)^(1/3), then the value of (x − 1/x)³ + 3(x − 1/x) is:",
    "options": [
      "(2√6 − 6)/5",
      "(4√6 − 6)/5",
      "(4√6 − 6)/3",
      "(4√3 − 6)/5"
    ],
    "correct": 1,
    "answer": "(4√6 − 6)/5",
    "solution": "(x − 1/x)³ + 3(x − 1/x) = x³ − 1/x³\nx³ = √6 − 1 and 1/x³ = 1/(√6 − 1) = (√6 + 1)/5\nValue = √6 − 1 − (√6 + 1)/5 = (4√6 − 6)/5",
    "exam": "CHSL - 9 Aug 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 527,
    "question": "If (a + b + c) = 17, and (a² + b² + c²) = 101, find the value of (a − b)² + (b − c)² + (c − a)².",
    "options": [
      "12",
      "14",
      "10",
      "16"
    ],
    "correct": 1,
    "answer": "14",
    "solution": "ab + bc + ca = (289 − 101)/2 = 94\nRequired = 2(a² + b² + c²) − 2(ab + bc + ca)\n= 2(101 − 94) = 14",
    "exam": "CHSL - 9 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 528,
    "question": "If (x² + 1)/x = 5, then find the value of x⁴ + 1/x⁴ − 36.",
    "options": [
      "491",
      "149",
      "419",
      "194"
    ],
    "correct": 0,
    "answer": "491",
    "solution": "x + 1/x = 5\nx² + 1/x² = 25 − 2 = 23\nx⁴ + 1/x⁴ = 529 − 2 = 527\nValue = 527 − 36 = 491",
    "exam": "CHSL - 9 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 529,
    "question": "If a² + b² + c² = ab + bc + ca, then the value of (11a⁴ + 13b⁴ + 15c⁴)/(16a²b² + 19b²c² + 17c²a²) is:",
    "options": [
      "1 1/3",
      "1/4",
      "3/4",
      "1 3/4"
    ],
    "correct": 2,
    "answer": "3/4",
    "solution": "a² + b² + c² = ab + bc + ca means (a−b)² + (b−c)² + (c−a)² = 0, so a = b = c.\nPut a = b = c: numerator = 39a⁴, denominator = 52a⁴.\n39/52 = 3/4.",
    "exam": "CHSL - 9 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 530,
    "question": "Simplify the expression:\n(c + d)² − (c − d)²",
    "options": [
      "4cd",
      "(c² + d²)",
      "2(c² + d²)",
      "2cd"
    ],
    "correct": 0,
    "answer": "4cd",
    "solution": "(c + d)² = c² + 2cd + d² and (c − d)² = c² − 2cd + d².\nDifference = 4cd.",
    "exam": "CHSL - 9 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 531,
    "question": "If a + b + c = 13 and ab + bc + ca = 45, find a² + b² + c².",
    "options": [
      "79",
      "65",
      "57",
      "85"
    ],
    "correct": 0,
    "answer": "79",
    "solution": "a² + b² + c² = (a + b + c)² − 2(ab + bc + ca).\n= 169 − 90 = 79.",
    "exam": "CHSL - 9 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 532,
    "question": "Which of the following expressions is equal to the expression (x² − 3x + 2)/(x² − 4)?",
    "options": [
      "(x + 1)/(x − 2)",
      "(x − 1)/(x + 2)",
      "(x + 1)/(x + 2)",
      "(x − 1)/(x − 2)"
    ],
    "correct": 1,
    "answer": "(x − 1)/(x + 2)",
    "solution": "x² − 3x + 2 = (x − 1)(x − 2) and x² − 4 = (x − 2)(x + 2).\nCancel (x − 2): (x − 1)/(x + 2).",
    "exam": "CHSL - 9 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 533,
    "question": "If a + 1/a = 5, then determine the value of a³ + 1/a³.",
    "options": [
      "90",
      "125",
      "105",
      "110"
    ],
    "correct": 3,
    "answer": "110",
    "solution": "a³ + 1/a³ = (a + 1/a)³ − 3(a + 1/a).\n= 125 − 15 = 110.",
    "exam": "CHSL - 9 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 534,
    "question": "If x = (7 + 3√5), then find the value of x² + 1/x².",
    "options": [
      "(580 + 315√5)/8",
      "(799 + 328√5)/8",
      "(799 + 315√5)/12",
      "(799 + 315√5)/8"
    ],
    "correct": 3,
    "answer": "(799 + 315√5)/8",
    "solution": "x² = 49 + 45 + 42√5 = 94 + 42√5.\n1/x = (7 − 3√5)/(49 − 45) = (7 − 3√5)/4, so 1/x² = (94 − 42√5)/16.\nx² + 1/x² = (1504 + 672√5 + 94 − 42√5)/16 = (1598 + 630√5)/16 = (799 + 315√5)/8.",
    "exam": "CHSL - 9 Aug 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 535,
    "question": "If a + b + c = 0, then what is the value of a³ + b³ + c³ − 3abc?",
    "options": [
      "−1",
      "1",
      "0",
      "2"
    ],
    "correct": 2,
    "answer": "0",
    "solution": "a³ + b³ + c³ − 3abc = (a + b + c)(a² + b² + c² − ab − bc − ca).\nSince a + b + c = 0, the value is 0.",
    "exam": "CHSL - 9 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 536,
    "question": "What is the value of (1 + x²)/(1 − x) ÷ (1 − x⁴)/(x − 1) × x(1 − x)/(1 + x)?",
    "options": [
      "−x/(1 + 2x²)",
      "−x/(1 + x)",
      "−x/(1 + x)²",
      "−x/(1 + x²)"
    ],
    "correct": 2,
    "answer": "−x/(1 + x)²",
    "solution": "(1 + x²)/(1 − x) × (x − 1)/(1 − x⁴) = −(1 + x²)/((1 − x²)(1 + x²)) = −1/(1 − x²).\nMultiply by x(1 − x)/(1 + x): −x(1 − x)/((1 − x)(1 + x)(1 + x)).\n= −x/(1 + x)².",
    "exam": "CHSL - 9 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 537,
    "question": "If x⁴ + 1/x⁴ = 47, then what is the value of x³ + 1/x³?",
    "options": [
      "18",
      "9",
      "27",
      "36"
    ],
    "correct": 0,
    "answer": "18",
    "solution": "(x² + 1/x²)² = 47 + 2 = 49, so x² + 1/x² = 7.\n(x + 1/x)² = 7 + 2 = 9, so x + 1/x = 3.\nx³ + 1/x³ = 3³ − 3 × 3 = 18.",
    "exam": "CHSL - 9 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 538,
    "question": "If K + 1/K − 2 = 0 and K > 0, then what is the value of K^17 + 1/K^12?",
    "options": [
      "2",
      "1",
      "0",
      "12"
    ],
    "correct": 0,
    "answer": "2",
    "solution": "K + 1/K = 2 gives (K − 1)² = 0, so K = 1.\nK^17 + 1/K^12 = 1 + 1 = 2.",
    "exam": "CHSL - 9 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 539,
    "question": "What is the value of (a + b + 2c)(a² + b² + 4c² − ab − 2bc − 2ca)?",
    "options": [
      "a³ − b³ − c³ − 6abc",
      "a³ + b³ + 4c³ − 6abc",
      "a³ − b³ − 8c³ − 3abc",
      "a³ + b³ + 8c³ − 6abc"
    ],
    "correct": 3,
    "answer": "a³ + b³ + 8c³ − 6abc",
    "solution": "Use (x + y + z)(x² + y² + z² − xy − yz − zx) = x³ + y³ + z³ − 3xyz with x = a, y = b, z = 2c.\nResult = a³ + b³ + 8c³ − 6abc.",
    "exam": "CHSL - 9 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 540,
    "question": "If K + 1/K + 2 = 0 and K < 0, then what is the value of K^17 + 1/K^11?",
    "options": [
      "−17",
      "−2",
      "−1",
      "0"
    ],
    "correct": 1,
    "answer": "−2",
    "solution": "K + 1/K = −2 gives (K + 1)² = 0, so K = −1.\nK^17 + 1/K^11 = −1 + (−1) = −2.",
    "exam": "CHSL - 9 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 541,
    "question": "If x² + y² = 29 and x − y = 3, then what is the value of 4xy?",
    "options": [
      "40",
      "56",
      "60",
      "16"
    ],
    "correct": 0,
    "answer": "40",
    "solution": "(x − y)² = x² + y² − 2xy\n9 = 29 − 2xy, so 2xy = 20\n4xy = 40",
    "exam": "CHSL - 9 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 542,
    "question": "If (3x + y) : (3x − y) = 4 : 3, then what is the value of x : y?",
    "options": [
      "5 : 3",
      "7 : 3",
      "5 : 2",
      "7 : 4"
    ],
    "correct": 1,
    "answer": "7 : 3",
    "solution": "3(3x + y) = 4(3x − y)\n9x + 3y = 12x − 4y\n3x = 7y, so x : y = 7 : 3",
    "exam": "MTS - 11 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 543,
    "question": "If the average of two numbers is 12 and the product of the same two numbers is 119, then the difference of those two numbers is:",
    "options": [
      "7",
      "6",
      "10",
      "8"
    ],
    "correct": 2,
    "answer": "10",
    "solution": "Sum = 24, product = 119\n(x − y)² = (x + y)² − 4xy = 576 − 476 = 100\nDifference = 10",
    "exam": "MTS - 11 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 544,
    "question": "What is the value of R, if 10(8 + 4R) ÷ (12 × 5) − 5 × 2³ = 6?",
    "options": [
      "86",
      "68",
      "76",
      "67"
    ],
    "correct": 3,
    "answer": "67",
    "solution": "10(8 + 4R)/60 − 40 = 6\n(8 + 4R)/6 = 46, so 8 + 4R = 276\nR = 67",
    "exam": "MTS - 11 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 545,
    "question": "If p : q = 7 : 5, then what is the value of (p² + q²)/(p² − q²)?",
    "options": [
      "48/7",
      "36/11",
      "37/12",
      "38/5"
    ],
    "correct": 2,
    "answer": "37/12",
    "solution": "Take p = 7, q = 5\np² + q² = 74, p² − q² = 24\n74/24 = 37/12",
    "exam": "MTS - 12 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 546,
    "question": "Rs.1200 are divided among X, Y and Z such that Y's share is Rs.200 more than X's share. Y's share is also Rs.200 less than Z's share. The share of Y is:",
    "options": [
      "Rs.200",
      "Rs.600",
      "Rs.800",
      "Rs.400"
    ],
    "correct": 3,
    "answer": "Rs.400",
    "solution": "X = Y − 200, Z = Y + 200\nX + Y + Z = 3Y = 1200\nY = Rs.400",
    "exam": "MTS - 12 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 547,
    "question": "y is directly proportional to x + 3, and y = 8 when x = 1. x is inversely proportional to z, and x = 2 when z = 6. Find the relation between y and z.",
    "options": [
      "(y − 6)/z = 24",
      "(y − 6)/z = 12",
      "z(y − 6) = 12",
      "z(y − 6) = 24"
    ],
    "correct": 3,
    "answer": "z(y − 6) = 24",
    "solution": "y = k(x + 3); 8 = 4k, so k = 2 and y = 2x + 6\nxz = constant = 2 × 6 = 12, so x = 12/z\ny = 24/z + 6, so z(y − 6) = 24",
    "exam": "MTS - 12 Sep 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 548,
    "question": "What is the HCF of the polynomials (x³ − 8), (x³ − 6x² + 12x − 8) and (x³ − 4x² + 4x)?",
    "options": [
      "(x − 1)",
      "(x − 2)",
      "(x − 8)",
      "(x − 4)"
    ],
    "correct": 1,
    "answer": "(x − 2)",
    "solution": "x³ − 8 = (x − 2)(x² + 2x + 4).\nx³ − 6x² + 12x − 8 = (x − 2)³.\nx³ − 4x² + 4x = x(x − 2)².\nCommon factor = (x − 2).",
    "exam": "MTS - 12 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 549,
    "question": "If 26a + 26b = 234, then what is the average of a and b?",
    "options": [
      "9",
      "4.5",
      "5.5",
      "5"
    ],
    "correct": 1,
    "answer": "4.5",
    "solution": "a + b = 234 ÷ 26 = 9.\nAverage = 9 ÷ 2 = 4.5",
    "exam": "MTS - 15 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 550,
    "question": "If (7x + y) : (7x − y) = 7 : 2, then what is the value of x : y?",
    "options": [
      "9 : 35",
      "11 : 42",
      "6 : 41",
      "17 : 52"
    ],
    "correct": 0,
    "answer": "9 : 35",
    "solution": "2(7x + y) = 7(7x − y)\n14x + 2y = 49x − 7y\n9y = 35x, so x : y = 9 : 35",
    "exam": "MTS - 19 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 551,
    "question": "What is the value of x, if (1/2) of 20 + (1/4) of 28 − (1/3) of x = 10?",
    "options": [
      "21",
      "7",
      "28",
      "10"
    ],
    "correct": 0,
    "answer": "21",
    "solution": "10 + 7 − x/3 = 10\nx/3 = 7\nx = 21",
    "exam": "MTS - 19 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 552,
    "question": "If (x − 2) is a factor of (2x² + 12kx − 25k), then what is the value of k?",
    "options": [
      "2",
      "8",
      "4",
      "6"
    ],
    "correct": 1,
    "answer": "8",
    "solution": "Put x = 2: 2(4) + 24k − 25k = 0\n8 − k = 0\nk = 8",
    "exam": "MTS - 1 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 553,
    "question": "If two mixers and one T.V cost Rs. 700, while two T.Vs and one mixer cost Rs. 980, the value of one T.V is:",
    "options": [
      "Rs.420",
      "Rs.400",
      "Rs.450",
      "Rs.480"
    ],
    "correct": 0,
    "answer": "Rs.420",
    "solution": "2m + t = 700 and m + 2t = 980\nFrom the first, t = 700 − 2m\nm + 1400 − 4m = 980 → m = 140\nt = 700 − 280 = Rs. 420",
    "exam": "MTS - 2 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 554,
    "question": "If (9g + 2h) : (9g − 2h) = 9 : 2, then what is the value of g : h?",
    "options": [
      "22 : 63",
      "18 : 35",
      "45 : 19",
      "35 : 24"
    ],
    "correct": 0,
    "answer": "22 : 63",
    "solution": "2(9g + 2h) = 9(9g − 2h)\n18g + 4h = 81g − 18h\n22h = 63g → g : h = 22 : 63",
    "exam": "MTS - 4 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 555,
    "question": "If J/4 = K/5 = L/3, then what is the value of (L + J)² : (J + K)² : (K + L)²?",
    "options": [
      "25 : 16 : 9",
      "64 : 25 : 81",
      "49 : 81 : 62",
      "49 : 81 : 64"
    ],
    "correct": 3,
    "answer": "49 : 81 : 64",
    "solution": "Let J = 4k, K = 5k, L = 3k\nL + J = 7k, J + K = 9k, K + L = 8k\nSquares: 49 : 81 : 64",
    "exam": "MTS - 4 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 556,
    "question": "What is the value of 1.65 × 1.65 × 1.65 + 0.35 × 0.35 × 0.35 + 3.465?",
    "options": [
      "8",
      "7.5",
      "4",
      "5.5"
    ],
    "correct": 0,
    "answer": "8",
    "solution": "Let a = 1.65, b = 0.35, so a + b = 2\n3ab(a + b) = 3 × 1.65 × 0.35 × 2 = 3.465\nSo the expression = a³ + b³ + 3ab(a + b) = (a + b)³ = 2³ = 8",
    "exam": "MTS - 8 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 557,
    "question": "Given that 113^0.99 = x, 113^0.77 = y and x^z = y², then the value of z is close to:",
    "options": [
      "3.04",
      "1.56",
      "1.48",
      "2.89"
    ],
    "correct": 1,
    "answer": "1.56",
    "solution": "x^z = 113^(0.99z) and y² = 113^1.54\n0.99z = 1.54 → z = 1.54/0.99 ≈ 1.56",
    "exam": "CGL - 10 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 558,
    "question": "If a² + b² + c² + 189 = 6(a + 4b + 2c), then √(ab + bc + ca) is equal to:",
    "options": [
      "2√14",
      "2√11",
      "3√11",
      "3√14"
    ],
    "correct": 3,
    "answer": "3√14",
    "solution": "Rearrange: (a − 3)² + (b − 12)² + (c − 6)² = 9 + 144 + 36 − 189 = 0\nSo a = 3, b = 12, c = 6\nab + bc + ca = 36 + 72 + 18 = 126\n√126 = 3√14",
    "exam": "CGL - 10 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 559,
    "question": "The price of 14 chairs is equal to that of 8 tables. The price of 21 chairs and 5 tables is ₹11,900. The total price of 12 chairs and 8 tables is:",
    "options": [
      "₹10,200",
      "₹11,400",
      "₹10,400",
      "₹12,400"
    ],
    "correct": 2,
    "answer": "₹10,400",
    "solution": "14c = 8t → t = 7c/4\n21c + 5 × 7c/4 = 119c/4 = 11900 → c = 400, t = 700\n12 × 400 + 8 × 700 = 4800 + 5600 = ₹10,400",
    "exam": "CGL - 10 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 560,
    "question": "If y + 1/y = 17, find the value of y³ + 1/y³.",
    "options": [
      "4913",
      "4862",
      "4964",
      "4896"
    ],
    "correct": 1,
    "answer": "4862",
    "solution": "y³ + 1/y³ = (y + 1/y)³ − 3(y + 1/y)\n= 17³ − 3 × 17 = 4913 − 51 = 4862",
    "exam": "CGL - 10 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 561,
    "question": "If a + b = 22 and ab = 85, find the value of a² + b².",
    "options": [
      "308",
      "314",
      "326",
      "382"
    ],
    "correct": 1,
    "answer": "314",
    "solution": "a² + b² = (a + b)² − 2ab\n= 484 − 170 = 314",
    "exam": "CGL - 10 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 562,
    "question": "If (√(7 + x) + √(7 − x))/(√(7 + x) − √(7 − x)) = 5, what is the value of x?",
    "options": [
      "1/2",
      "35/13",
      "3/2",
      "14/19"
    ],
    "correct": 1,
    "answer": "35/13",
    "solution": "By componendo-dividendo: √(7 + x)/√(7 − x) = 6/4 = 3/2\n(7 + x)/(7 − x) = 9/4\n28 + 4x = 63 − 9x → 13x = 35\nx = 35/13",
    "exam": "CGL - 10 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 563,
    "question": "In the expansion of the trinomial square (2x − 3y + 4z)², what is the sum of the coefficients of the xy and yz terms?",
    "options": [
      "−6",
      "18",
      "−36",
      "12"
    ],
    "correct": 2,
    "answer": "−36",
    "solution": "xy term: 2 × (2x)(−3y) = −12xy\nyz term: 2 × (−3y)(4z) = −24yz\nSum = −12 + (−24) = −36",
    "exam": "CGL - 10 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 564,
    "question": "Find the value of (8a + 5b)² − (8a − 5b)².",
    "options": [
      "16ab",
      "80ab",
      "128a² + 50b²",
      "160ab"
    ],
    "correct": 3,
    "answer": "160ab",
    "solution": "(p + q)² − (p − q)² = 4pq\n= 4 × 8a × 5b = 160ab",
    "exam": "CGL - 10 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 565,
    "question": "For what value of x is the statement (x/21)(x/84) = 1 true?",
    "options": [
      "28",
      "42",
      "38",
      "52"
    ],
    "correct": 1,
    "answer": "42",
    "solution": "x²/(21 × 84) = 1 → x² = 1764\nx = 42",
    "exam": "CGL - 10 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 566,
    "question": "If 3x = 2y, then find the value of (y² − x²)/(y² + 2xy + x²).",
    "options": [
      "1/5",
      "2",
      "3/5",
      "4"
    ],
    "correct": 0,
    "answer": "1/5",
    "solution": "(y² − x²)/(y + x)² = (y − x)/(y + x)\nTake x = 2, y = 3: (3 − 2)/(3 + 2) = 1/5",
    "exam": "CGL - 10 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 567,
    "question": "Given that p + q + r = 0 (where p, q, r ≠ 0), what is the value of the expression p²/(qr) + q²/(rp) + r²/(pq)?",
    "options": [
      "3",
      "6",
      "9",
      "10"
    ],
    "correct": 0,
    "answer": "3",
    "solution": "Expression = (p³ + q³ + r³)/(pqr)\nIf p + q + r = 0, then p³ + q³ + r³ = 3pqr\nValue = 3",
    "exam": "CGL - 10 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 568,
    "question": "Given that 27^0.48 = x, 27^0.86 = y and x^z = y^10, then the value of z is close to:",
    "options": [
      "18.65",
      "17.02",
      "20.86",
      "17.92"
    ],
    "correct": 3,
    "answer": "17.92",
    "solution": "x^z = 27^(0.48z) and y^10 = 27^8.6\n0.48z = 8.6 → z = 8.6/0.48 ≈ 17.92",
    "exam": "CGL - 12 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 569,
    "question": "If x + 1/x = 6, find the value of x^5 + 1/x^5.",
    "options": [
      "6276",
      "2726",
      "6726",
      "7662"
    ],
    "correct": 2,
    "answer": "6726",
    "solution": "x² + 1/x² = 36 − 2 = 34\nx³ + 1/x³ = 216 − 3 × 6 = 198\nx^5 + 1/x^5 = (x² + 1/x²)(x³ + 1/x³) − (x + 1/x)\n= 34 × 198 − 6 = 6732 − 6 = 6726",
    "exam": "CGL - 12 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 570,
    "question": "If x = 2 + √3, what is the value of x + 1/x?",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correct": 3,
    "answer": "4",
    "solution": "1/x = 1/(2 + √3) = 2 − √3\nx + 1/x = 2 + √3 + 2 − √3 = 4",
    "exam": "CGL - 12 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 571,
    "question": "If y + 1/y = 18, find the value of y³ + 1/y³.",
    "options": [
      "5118",
      "5338",
      "5778",
      "5998"
    ],
    "correct": 2,
    "answer": "5778",
    "solution": "y³ + 1/y³ = (y + 1/y)³ − 3(y + 1/y)\n= 5832 − 54 = 5778",
    "exam": "CGL - 12 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 572,
    "question": "If 2x = 0.5y, find the value of (y² − x²)/(y² + 2xy + x²).",
    "options": [
      "2/5",
      "4/5",
      "3/5",
      "7/5"
    ],
    "correct": 2,
    "answer": "3/5",
    "solution": "y = 4x\n(y² − x²)/(y + x)² = (y − x)/(y + x)\n= (4x − x)/(4x + x) = 3/5",
    "exam": "CGL - 12 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 573,
    "question": "Find the value of x + 1/x if √x + 1/√x = 3.",
    "options": [
      "5",
      "7",
      "11",
      "9"
    ],
    "correct": 1,
    "answer": "7",
    "solution": "Square both sides: x + 2 + 1/x = 9.\nx + 1/x = 7.",
    "exam": "CGL - 13 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 574,
    "question": "If a⁴ + b⁴ = −a²b², then a⁶ − b⁶ = ?",
    "options": [
      "1",
      "0",
      "−1",
      "2"
    ],
    "correct": 1,
    "answer": "0",
    "solution": "a⁴ + a²b² + b⁴ = 0.\na⁶ − b⁶ = (a² − b²)(a⁴ + a²b² + b⁴) = (a² − b²) × 0 = 0.",
    "exam": "CGL - 13 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 575,
    "question": "If a + b + c = 17 and ab + bc + ca = 21, what is the value of a³ + b³ + c³ − 3abc?",
    "options": [
      "3100",
      "3842",
      "4022",
      "5032"
    ],
    "correct": 1,
    "answer": "3842",
    "solution": "a² + b² + c² = 17² − 2 × 21 = 247.\na³ + b³ + c³ − 3abc = (a + b + c)(a² + b² + c² − ab − bc − ca).\n= 17 × (247 − 21) = 17 × 226 = 3842.",
    "exam": "CGL - 13 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 576,
    "question": "If a + b = 17 and ab = 60, then find the value of (a − b)⁴.",
    "options": [
      "83521",
      "28561",
      "49",
      "2401"
    ],
    "correct": 3,
    "answer": "2401",
    "solution": "(a − b)² = (a + b)² − 4ab = 289 − 240 = 49.\n(a − b)⁴ = 49² = 2401.",
    "exam": "CGL - 13 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 577,
    "question": "If a = √(5 + 2√6) and b = √(5 − 2√6), evaluate the value of the following expression: a⁶ + b⁶.",
    "options": [
      "970",
      "1000",
      "1030",
      "940"
    ],
    "correct": 0,
    "answer": "970",
    "solution": "a² + b² = 10 and a²b² = 25 − 24 = 1.\na⁶ + b⁶ = (a² + b²)³ − 3a²b²(a² + b²).\n= 1000 − 30 = 970.",
    "exam": "CGL - 13 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 578,
    "question": "If p − q = 11 and pq = 30, find the value of p² + q².",
    "options": [
      "181",
      "61",
      "91",
      "121"
    ],
    "correct": 0,
    "answer": "181",
    "solution": "p² + q² = (p − q)² + 2pq\n= 121 + 60 = 181",
    "exam": "CGL - 13 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 579,
    "question": "If x ≠ 0 and x − 1/x = 2, what is the value of x^6 + 1/x^6?",
    "options": [
      "194",
      "196",
      "198",
      "204"
    ],
    "correct": 2,
    "answer": "198",
    "solution": "x² + 1/x² = 2² + 2 = 6\nx^6 + 1/x^6 = (x² + 1/x²)³ − 3(x² + 1/x²)\n= 216 − 18 = 198",
    "exam": "CGL - 13 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 580,
    "question": "If x = √[(5 + 2√6)/(5 − 2√6)], then what is the value of x² − 10x + 5?",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correct": 3,
    "answer": "4",
    "solution": "(5 + 2√6)(5 − 2√6) = 1, so x = √(5 + 2√6)² = 5 + 2√6.\nx + 1/x = 10 ⇒ x² − 10x + 1 = 0\nx² − 10x + 5 = 4",
    "exam": "CGL - 13 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 581,
    "question": "A square garden has side (6x + 5y) meters. A square pond inside it has side (2x + y) meters. Find the area of the garden excluding the pond in square meters, where x, y > 0.",
    "options": [
      "8(x + y)(4x + 3y)",
      "8(2x + y)(4x + 3y)",
      "8(x + 2y)(5x + 3y)",
      "2(x + y)(4x + 5y)"
    ],
    "correct": 0,
    "answer": "8(x + y)(4x + 3y)",
    "solution": "Area = (6x + 5y)² − (2x + y)²\n= (4x + 4y)(8x + 6y)\n= 8(x + y)(4x + 3y)",
    "exam": "CGL - 13 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 582,
    "question": "If m + 1/m = 6, find the value of m² + 1/m².",
    "options": [
      "36",
      "35",
      "34",
      "33"
    ],
    "correct": 2,
    "answer": "34",
    "solution": "Square both sides: m² + 2 + 1/m² = 36.\nm² + 1/m² = 34.",
    "exam": "CGL - 13 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 583,
    "question": "If a = (3 + √5)/(3 − √5) and b = (3 − √5)/(3 + √5), find the value of a² + b² + 3ab.",
    "options": [
      "42",
      "50",
      "98",
      "78"
    ],
    "correct": 1,
    "answer": "50",
    "solution": "ab = 1; a = (3 + √5)²/4 = (7 + 3√5)/2, b = (7 − 3√5)/2 ⇒ a + b = 7\na² + b² + 3ab = (a + b)² + ab = 49 + 1 = 50",
    "exam": "CGL - 14 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 584,
    "question": "If x = 2 + √3, then the value of x² + 1/x² = ?",
    "options": [
      "4",
      "8",
      "10",
      "14"
    ],
    "correct": 3,
    "answer": "14",
    "solution": "1/x = 2 − √3 ⇒ x + 1/x = 4\nx² + 1/x² = 4² − 2 = 14",
    "exam": "CGL - 14 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 585,
    "question": "If x + 1/x = √13, then find the value of 3x/(x² − 1).",
    "options": [
      "±1",
      "±2",
      "±3",
      "±4"
    ],
    "correct": 0,
    "answer": "±1",
    "solution": "(x − 1/x)² = (x + 1/x)² − 4 = 13 − 4 = 9 ⇒ x − 1/x = ±3\n3x/(x² − 1) = 3/(x − 1/x) = 3/(±3) = ±1",
    "exam": "CGL - 14 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 586,
    "question": "The square of a positive number exceeds the number itself by 182. Find the number.",
    "options": [
      "12",
      "13",
      "14",
      "15"
    ],
    "correct": 2,
    "answer": "14",
    "solution": "x² − x = 182 ⇒ x² − x − 182 = 0\n(x − 14)(x + 13) = 0 ⇒ x = 14",
    "exam": "CGL - 14 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 587,
    "question": "If x = (√3 + √2)/(√3 − √2), then find the value of x² + 1/x².",
    "options": [
      "10",
      "42",
      "98",
      "83"
    ],
    "correct": 2,
    "answer": "98",
    "solution": "x = (√3 + √2)² = 5 + 2√6, 1/x = 5 − 2√6\nx + 1/x = 10\nx² + 1/x² = 10² − 2 = 98",
    "exam": "CGL - 14 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 588,
    "question": "For a = 2, b = 3 and c = 5, evaluate: (a + b + c)³ − (a + b − c)³ − (a − b + c)³ − (−a + b + c)³.",
    "options": [
      "600",
      "660",
      "720",
      "780"
    ],
    "correct": 2,
    "answer": "720",
    "solution": "a + b + c = 10, a + b − c = 0, a − b + c = 4, −a + b + c = 6\n1000 − 0 − 64 − 216 = 720\n(Check: the expression equals 24abc = 24 × 30 = 720)",
    "exam": "CGL - 14 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 589,
    "question": "Evaluate the following expression without direct calculation by using an appropriate algebraic identity: [(3.75)² − (1.25)²] / [(3.75)² + 2(3.75)(1.25) + (1.25)²]",
    "options": [
      "1/2",
      "1/3",
      "1/4",
      "1/5"
    ],
    "correct": 0,
    "answer": "1/2",
    "solution": "= (a² − b²)/(a + b)² = (a − b)/(a + b)\n= (3.75 − 1.25)/(3.75 + 1.25) = 2.5/5 = 1/2",
    "exam": "CGL - 14 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 590,
    "question": "If m − n = 15 and mn = 26, find the value of (m + n)².",
    "options": [
      "229",
      "119",
      "239",
      "329"
    ],
    "correct": 3,
    "answer": "329",
    "solution": "(m + n)² = (m − n)² + 4mn\n= 225 + 104 = 329",
    "exam": "CGL - 14 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 591,
    "question": "Pranita is an animal-rights activist and houses certain number of dogs, cats and birds in her farm. The total number of heads of all these three species in the farm counts to 79. If the number of birds is 250% of the number of cats and the total number of legs of the three species in the farm (combined) is 236, what is the ratio of the number of cats, birds and dogs respectively?",
    "options": [
      "20:50:9",
      "16:40:23",
      "12:60:7",
      "11:55:13"
    ],
    "correct": 1,
    "answer": "16:40:23",
    "solution": "Let cats = c, birds = 2.5c, dogs = d\nHeads: 3.5c + d = 79\nLegs: 4c + 2(2.5c) + 4d = 9c + 4d = 236\n9c + 4(79 − 3.5c) = 236 → 5c = 80 → c = 16\nBirds = 40, dogs = 23 → 16 : 40 : 23",
    "exam": "CGL - 14 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 592,
    "question": "Given x + 1/x = 5, find x³ + 1/x³.",
    "options": [
      "100",
      "110",
      "120",
      "125"
    ],
    "correct": 1,
    "answer": "110",
    "solution": "x³ + 1/x³ = (x + 1/x)³ − 3(x + 1/x)\n= 125 − 15 = 110",
    "exam": "CGL - 14 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 593,
    "question": "Given b = √7, what is (b + 2)² + (b − 2)²?",
    "options": [
      "18",
      "20",
      "22",
      "24"
    ],
    "correct": 2,
    "answer": "22",
    "solution": "(b + 2)² + (b − 2)² = 2(b² + 4)\n= 2(7 + 4) = 22",
    "exam": "CGL - 14 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 594,
    "question": "The equations x² − 5x + 6 = 0 and x² + ax + b = 0 have exactly one common root, and the other root of the second equation is −4. Among the following, which are the possible values of a and b?",
    "options": [
      "a = 3, b = −6",
      "a = 1, b = 12",
      "a = 5, b = −20",
      "a = 2, b = −8"
    ],
    "correct": 3,
    "answer": "a = 2, b = −8",
    "solution": "Roots of the first equation: 2 and 3\nIf common root is 2: (x − 2)(x + 4) = x² + 2x − 8 → a = 2, b = −8\n(If it is 3: a = 1, b = −12, which is not an option)",
    "exam": "CGL - 15 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 595,
    "question": "If (5x + 1)³ + (x + 3)³ + 8(3x − 4)³ = 6(5x + 1)(x + 3)(3x − 4), then the value of x is:",
    "options": [
      "1/4",
      "2/3",
      "1/3",
      "1/2"
    ],
    "correct": 2,
    "answer": "1/3",
    "solution": "Let a = 5x + 1, b = x + 3, c = 2(3x − 4); then a³ + b³ + c³ = 3abc\nSo a + b + c = 0: 5x + 1 + x + 3 + 6x − 8 = 0\n12x = 4 → x = 1/3",
    "exam": "CGL - 15 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Hard"
  },
  {
    "id": 596,
    "question": "Find the solution (x, y, z) for the following system of equations: x − y + z = 2; 2x − y − z = −6; 2x + 2y + z = −3",
    "options": [
      "(−2, −1, 3)",
      "(2, −1, 3)",
      "(−2, −1, −3)",
      "(−2, 1, 3)"
    ],
    "correct": 0,
    "answer": "(−2, −1, 3)",
    "solution": "Add first two: 3x − 2y = −4\nAdd second and third: 4x + y = −9 → y = −9 − 4x\n3x + 18 + 8x = −4 → x = −2, y = −1\nFrom the first equation: z = 2 − x + y = 2 + 2 − 1 = 3",
    "exam": "CGL - 15 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 597,
    "question": "On a farm, there are 60 hens, 55 goats, 12 horses and some farmers. If the total number of feet is 285 more than the total number of heads, then find the number of farmers.",
    "options": [
      "20",
      "24",
      "22",
      "18"
    ],
    "correct": 1,
    "answer": "24",
    "solution": "Let farmers = f\nHeads = 127 + f; feet = 120 + 220 + 48 + 2f = 388 + 2f\n(388 + 2f) − (127 + f) = 285 → f = 24",
    "exam": "CGL - 15 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 598,
    "question": "If ((1.6)³ − K) / ((1.6)² + 0.8 + 0.25) = 1.1, find the value of K.",
    "options": [
      "1.345",
      "0.125",
      "0.565",
      "1.785"
    ],
    "correct": 1,
    "answer": "0.125",
    "solution": "Take a = 1.6, b = 0.5: denominator = a² + ab + b²\n(a³ − b³)/(a² + ab + b²) = a − b = 1.1\nSo K = b³ = 0.5³ = 0.125",
    "exam": "CGL - 15 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 599,
    "question": "If x + 1/x = √5, then find the value of x² − 1/x².",
    "options": [
      "±√5",
      "±√7",
      "±√8",
      "±√3"
    ],
    "correct": 0,
    "answer": "±√5",
    "solution": "(x − 1/x)² = (x + 1/x)² − 4 = 5 − 4 = 1, so x − 1/x = ±1\nx² − 1/x² = (x + 1/x)(x − 1/x) = ±√5",
    "exam": "CGL - 15 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 600,
    "question": "Given that m − n = 7 and mn = 18, find the value of (m + n)².",
    "options": [
      "49",
      "324",
      "72",
      "121"
    ],
    "correct": 3,
    "answer": "121",
    "solution": "(m + n)² = (m − n)² + 4mn\n= 49 + 72 = 121",
    "exam": "CGL - 15 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 601,
    "question": "Let x = √5 + √3 and y = √5 − √3. What is the value of (x² + y²)/(xy)?",
    "options": [
      "12",
      "8",
      "16",
      "24"
    ],
    "correct": 1,
    "answer": "8",
    "solution": "x² + y² = 2(5 + 3) = 16\nxy = 5 − 3 = 2\n(x² + y²)/xy = 16/2 = 8",
    "exam": "CGL - 15 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 602,
    "question": "If x + y + z = 7, xy + yz + zx = 14 and xyz = 8, what is the value of x³ + y³ + z³?",
    "options": [
      "67",
      "71",
      "73",
      "77"
    ],
    "correct": 2,
    "answer": "73",
    "solution": "x³ + y³ + z³ = (x + y + z)³ − 3(x + y + z)(xy + yz + zx) + 3xyz\n= 343 − 3 × 7 × 14 + 24\n= 343 − 294 + 24 = 73",
    "exam": "CGL - 15 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 603,
    "question": "If x + 1/x = 23, then find the value of x² + 1/x² + x + 1/x.",
    "options": [
      "517",
      "527",
      "550",
      "570"
    ],
    "correct": 2,
    "answer": "550",
    "solution": "x² + 1/x² = 23² − 2 = 527\nAdd x + 1/x: 527 + 23 = 550",
    "exam": "CGL - 15 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 604,
    "question": "Solve the system: y = 3x − 2 and y = x + 4",
    "options": [
      "(3, 7)",
      "(2, 4)",
      "(1, 1)",
      "(4, 10)"
    ],
    "correct": 0,
    "answer": "(3, 7)",
    "solution": "3x − 2 = x + 4\n2x = 6, x = 3\ny = 3 + 4 = 7",
    "exam": "CGL - 15 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 605,
    "question": "Given m + 1/m = 6, find the value of m⁴ + 1/m⁴.",
    "options": [
      "1154",
      "1186",
      "1194",
      "1218"
    ],
    "correct": 0,
    "answer": "1154",
    "solution": "m² + 1/m² = 6² − 2 = 34\nm⁴ + 1/m⁴ = 34² − 2 = 1154",
    "exam": "CGL - 15 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 606,
    "question": "Given that (√a + 1/√a)² = 10, find the value of a² + 1/a².",
    "options": [
      "60",
      "61",
      "62",
      "63"
    ],
    "correct": 2,
    "answer": "62",
    "solution": "a + 1/a + 2 = 10, so a + 1/a = 8\na² + 1/a² = 8² − 2 = 62",
    "exam": "CGL - 16 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 607,
    "question": "Find the value of ((0.87)³ − (0.13)³) / ((0.87)² + 0.1131 + (0.13)²).",
    "options": [
      "0.48",
      "0.56",
      "0.24",
      "0.74"
    ],
    "correct": 3,
    "answer": "0.74",
    "solution": "0.87 × 0.13 = 0.1131, so the denominator is a² + ab + b²\n(a³ − b³)/(a² + ab + b²) = a − b\n0.87 − 0.13 = 0.74",
    "exam": "CGL - 16 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 608,
    "question": "If x = √((√10 + 3)/(√10 − 3)), then what is the value of x² + 1/x²?",
    "options": [
      "16",
      "25",
      "32",
      "38"
    ],
    "correct": 3,
    "answer": "38",
    "solution": "x² = (√10 + 3)/(√10 − 3) = (√10 + 3)²/(10 − 9) = 19 + 6√10\n1/x² = 19 − 6√10\nx² + 1/x² = 38",
    "exam": "CGL - 16 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 609,
    "question": "If p + q + r = 24 and pq + qr + rp = 65, then find the value of p² + q² + r².",
    "options": [
      "412",
      "446",
      "486",
      "526"
    ],
    "correct": 1,
    "answer": "446",
    "solution": "p² + q² + r² = (p + q + r)² − 2(pq + qr + rp)\n= 576 − 130 = 446",
    "exam": "CGL - 16 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 610,
    "question": "If x² + 1/x² = 62, what is the positive value of x + 1/x?",
    "options": [
      "7",
      "8",
      "9",
      "10"
    ],
    "correct": 1,
    "answer": "8",
    "solution": "(x + 1/x)² = x² + 1/x² + 2 = 64\nx + 1/x = 8",
    "exam": "CGL - 16 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 611,
    "question": "Given (a + b)² = 25 and (a − b)² = 9, find a² − b².",
    "options": [
      "15",
      "12",
      "7",
      "10"
    ],
    "correct": 0,
    "answer": "15",
    "solution": "Take a + b = 5 and a − b = 3\na² − b² = (a + b)(a − b) = 5 × 3 = 15",
    "exam": "CGL - 16 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 612,
    "question": "If (x + y)³ = 27 and x − y = 1, find the value of xy.",
    "options": [
      "5",
      "4",
      "2",
      "3"
    ],
    "correct": 2,
    "answer": "2",
    "solution": "x + y = 3 and x − y = 1\nx = 2, y = 1\nxy = 2",
    "exam": "CGL - 16 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 613,
    "question": "27³ + 18³ − 45³ + 108 is equal to:",
    "options": [
      "−65502",
      "0",
      "−46656",
      "1"
    ],
    "correct": 0,
    "answer": "−65502",
    "solution": "27 + 18 + (−45) = 0, so a³ + b³ + c³ = 3abc\n= 3 × 27 × 18 × (−45) = −65610\nAdd 108: −65610 + 108 = −65502",
    "exam": "CGL - 17 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 614,
    "question": "If a = 0.01, b = 0.02, c = −0.03 and a + b + c = 0, find (a³ + b³ + c³) ÷ (3abc).",
    "options": [
      "−1",
      "0",
      "1",
      "2"
    ],
    "correct": 2,
    "answer": "1",
    "solution": "When a + b + c = 0, a³ + b³ + c³ = 3abc\nSo the ratio = 1",
    "exam": "CGL - 17 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 615,
    "question": "Find the value of x = √(15 + √(15 + √(15 + ⋯)))",
    "options": [
      "3",
      "2",
      "(1 + √61)/2",
      "4"
    ],
    "correct": 2,
    "answer": "(1 + √61)/2",
    "solution": "x = √(15 + x)\nx² − x − 15 = 0\nx = (1 + √61)/2 (taking the positive root)",
    "exam": "CGL - 17 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 616,
    "question": "If x + y = 7 and xy = 10, find: (x³ + y³)² − 9x²y²(x + y)²",
    "options": [
      "24011",
      "−26411",
      "12255",
      "−12251"
    ],
    "correct": 1,
    "answer": "−26411",
    "solution": "x³ + y³ = (x + y)³ − 3xy(x + y) = 343 − 210 = 133\n133² = 17689\n9x²y²(x + y)² = 9 × 100 × 49 = 44100\nResult = 17689 − 44100 = −26411",
    "exam": "CGL - 17 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 617,
    "question": "21³ + 22³ − 43³ + 150 is equal to:",
    "options": [
      "−59448",
      "−60000",
      "0",
      "1"
    ],
    "correct": 0,
    "answer": "−59448",
    "solution": "Let a = 21, b = 22, c = −43; a + b + c = 0, so a³ + b³ + c³ = 3abc.\n3 × 21 × 22 × (−43) = −59598.\nAdd 150: −59598 + 150 = −59448.",
    "exam": "CGL - 17 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 618,
    "question": "Given a + b + c = 0, and a³ + b³ + c³ = 3abc, evaluate (a − b)³ + (b − c)³ + (c − a)³.",
    "options": [
      "0",
      "9(a−b)(b−c)(c−a)",
      "27abc",
      "3(a−b)(b−c)(c−a)"
    ],
    "correct": 3,
    "answer": "3(a−b)(b−c)(c−a)",
    "solution": "Let x = a − b, y = b − c, z = c − a; then x + y + z = 0.\nSo x³ + y³ + z³ = 3xyz.\nValue = 3(a − b)(b − c)(c − a).",
    "exam": "CGL - 17 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 619,
    "question": "If the cubic equation x³ − 9x² + 14x − 8 = 0 has the roots α, β, γ, then find the value of α + β + γ.",
    "options": [
      "8",
      "9",
      "14",
      "−9"
    ],
    "correct": 1,
    "answer": "9",
    "solution": "For x³ + bx² + cx + d = 0, sum of roots = −b.\nHere b = −9, so α + β + γ = 9.",
    "exam": "CGL - 18 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 620,
    "question": "Given √(x + 5) + √x = 5, then find the value of x.",
    "options": [
      "1",
      "9",
      "4",
      "16"
    ],
    "correct": 2,
    "answer": "4",
    "solution": "(x + 5) − x = 5, so √(x + 5) − √x = 5 ÷ 5 = 1.\nAdding: 2√(x + 5) = 6 → x + 5 = 9.\nx = 4.",
    "exam": "CGL - 18 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 621,
    "question": "Given x + 1/x = 3, find the value of: (x^6 + 1/x^6) − 2(x⁴ + 1/x⁴) + 3(x² + 1/x²)",
    "options": [
      "235",
      "249",
      "256",
      "261"
    ],
    "correct": 1,
    "answer": "249",
    "solution": "x² + 1/x² = 9 − 2 = 7\nx⁴ + 1/x⁴ = 49 − 2 = 47\nx^6 + 1/x^6 = 7³ − 3 × 7 = 322\nValue = 322 − 94 + 21 = 249",
    "exam": "CGL - 18 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 622,
    "question": "Given y + 1/y = 5, then what is y² + 1/y² = ?",
    "options": [
      "21",
      "23",
      "25",
      "27"
    ],
    "correct": 1,
    "answer": "23",
    "solution": "y² + 1/y² = (y + 1/y)² − 2\n= 25 − 2 = 23",
    "exam": "CGL - 18 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 623,
    "question": "If x + 3/x = 8, find the value of x³ + 27/x³.",
    "options": [
      "440",
      "512",
      "398",
      "480"
    ],
    "correct": 0,
    "answer": "440",
    "solution": "x³ + 27/x³ = (x + 3/x)³ − 3 × x × (3/x) × (x + 3/x)\n= 512 − 9 × 8 = 440",
    "exam": "CGL - 18 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 624,
    "question": "Given (√(7 + x) + √(7 − x)) / (√(7 + x) − √(7 − x)) = 2, then what is the value of x?",
    "options": [
      "5.6",
      "4.2",
      "3.5",
      "6.4"
    ],
    "correct": 0,
    "answer": "5.6",
    "solution": "Let a = √(7 + x), b = √(7 − x): a + b = 2(a − b), so a = 3b\n7 + x = 9(7 − x)\n10x = 56, so x = 5.6",
    "exam": "CGL - 18 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 625,
    "question": "If x + 1/x = −1, then compute: x^5 + 1/x^5 + 4x³ + 4/x³",
    "options": [
      "4",
      "7",
      "-3",
      "5"
    ],
    "correct": 1,
    "answer": "7",
    "solution": "x + 1/x = −1 gives x² + x + 1 = 0, so x³ = 1.\nThen x^5 = x² and 1/x^5 = 1/x² = x, so x^5 + 1/x^5 = x² + x = −1.\n4x³ + 4/x³ = 4 + 4 = 8.\nTotal = −1 + 8 = 7.",
    "exam": "CGL - 19 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Hard"
  },
  {
    "id": 626,
    "question": "If a³ + b³ = 91 and ab = 12, find the value of a + b.",
    "options": [
      "6",
      "7",
      "8",
      "9"
    ],
    "correct": 1,
    "answer": "7",
    "solution": "Let s = a + b. Then a³ + b³ = s³ − 3ab·s\n91 = s³ − 36s\nTry s = 7: 343 − 252 = 91 ✓\nSo a + b = 7",
    "exam": "CGL - 19 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 627,
    "question": "If x + y + z = 0 and x = 0.3, y = 0.5, z = -0.8, then what is (x³ + y³ + z³) ÷ (3xyz)?",
    "options": [
      "0",
      "1",
      "-1",
      "3"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "When x + y + z = 0, x³ + y³ + z³ = 3xyz\nSo the ratio = 3xyz ÷ 3xyz = 1",
    "exam": "CGL - 19 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 628,
    "question": "If x = 0.5 and y = 0.1, find the value of (8x³ + 8y³) / (x³ + y³).",
    "options": [
      "4",
      "8",
      "16",
      "64"
    ],
    "correct": 1,
    "answer": "8",
    "solution": "8x³ + 8y³ = 8(x³ + y³)\nSo the ratio = 8, whatever x and y are (as long as x³ + y³ ≠ 0)",
    "exam": "CGL - 19 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 629,
    "question": "If √x + √y = 7 and √x − √y = 3, what is the value of x and y?",
    "options": [
      "x=16, y=9",
      "x=49, y=16",
      "x=36, y=1",
      "x=25, y=4"
    ],
    "correct": 3,
    "answer": "x=25, y=4",
    "solution": "Adding: 2√x = 10, so √x = 5 and x = 25\nSubtracting: 2√y = 4, so √y = 2 and y = 4",
    "exam": "CGL - 19 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 630,
    "question": "If x + 1/x = −2, find the value of x^8 + 1/x^8 + 2x^5 + 2/x^5 + x² + 1/x².",
    "options": [
      "0",
      "2",
      "-2",
      "4"
    ],
    "correct": 0,
    "answer": "0",
    "solution": "x + 1/x = −2 gives (x + 1)² = 0, so x = −1\nx^8 + 1/x^8 = 2, 2x^5 + 2/x^5 = −4, x² + 1/x² = 2\nTotal = 2 − 4 + 2 = 0",
    "exam": "CGL - 19 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 631,
    "question": "Which of the following coordinates satisfies the linear equation 2x - 3y = 6?",
    "options": [
      "(3, 0)",
      "(0, -2)",
      "(6, 2)",
      "All of the above"
    ],
    "correct": 3,
    "answer": "All of the above",
    "solution": "(3, 0): 6 − 0 = 6 ✓\n(0, −2): 0 + 6 = 6 ✓\n(6, 2): 12 − 6 = 6 ✓\nAll three satisfy it.",
    "exam": "CGL - 19 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 632,
    "question": "If a + b = 3 and ab = 1, find the value of a⁴ − b⁴.",
    "options": [
      "15√5",
      "20",
      "21√5",
      "35"
    ],
    "correct": 2,
    "answer": "21√5",
    "solution": "a² + b² = 9 − 2 = 7\n(a − b)² = 9 − 4 = 5, so a − b = √5 (taking a > b)\na⁴ − b⁴ = (a² + b²)(a + b)(a − b) = 7 × 3 × √5 = 21√5",
    "exam": "CGL - 1 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 633,
    "question": "Simplify: [(x + y)³ + (y + z)³ + (z + x)³ − 3(x + y)(y + z)(z + x)] / (x³ + y³ + z³ − 3xyz)",
    "options": [
      "4",
      "2",
      "6",
      "1"
    ],
    "correct": 1,
    "answer": "2",
    "solution": "Let A = x + y, B = y + z, C = z + x\nA³ + B³ + C³ − 3ABC = (A + B + C)(A² + B² + C² − AB − BC − CA)\nA + B + C = 2(x + y + z) and the second factor equals x² + y² + z² − xy − yz − zx\nSo the numerator is 2(x³ + y³ + z³ − 3xyz); value = 2",
    "exam": "CGL - 1 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 634,
    "question": "If (125x³ − 343y³) ÷ (5x − 7y) = Ax² − By² + Cxy, then find the value of (2A + B − C).",
    "options": [
      "−34",
      "−67",
      "−22",
      "−98"
    ],
    "correct": 0,
    "answer": "−34",
    "solution": "a³ − b³ = (a − b)(a² + ab + b²) with a = 5x, b = 7y\nQuotient = 25x² + 49y² + 35xy, so A = 25, B = −49, C = 35\n2A + B − C = 50 − 49 − 35 = −34",
    "exam": "CGL - 1 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 635,
    "question": "If the expression 64x² + kxy + 81y² is a perfect square, what are the possible values of k?",
    "options": [
      "±72",
      "±102",
      "36",
      "±144"
    ],
    "correct": 3,
    "answer": "±144",
    "solution": "64x² + kxy + 81y² = (8x ± 9y)²\nk = ±2 × 8 × 9 = ±144",
    "exam": "CGL - 1 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 636,
    "question": "What term must be added to the expression 4a² + 20ab to make it a perfect square trinomial?",
    "options": [
      "5b²",
      "25b²",
      "10b²",
      "100ab²"
    ],
    "correct": 1,
    "answer": "25b²",
    "solution": "4a² + 20ab = (2a)² + 2(2a)(5b)\nAdding (5b)² = 25b² gives (2a + 5b)².",
    "exam": "CGL - 1 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 637,
    "question": "If a² + b² = 89 and ab = 20, find the value of |a − b|.",
    "options": [
      "3",
      "5",
      "7",
      "9"
    ],
    "correct": 2,
    "answer": "7",
    "solution": "(a − b)² = a² + b² − 2ab = 89 − 40 = 49\n|a − b| = 7",
    "exam": "CGL - 1 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 638,
    "question": "Find the value of K if [(0.9)⁶ − (0.4)⁶]/[(0.9)⁴ + 0.1296 + (0.4)⁴] = K.",
    "options": [
      "0.35",
      "0.45",
      "0.25",
      "0.65"
    ],
    "correct": 3,
    "answer": "0.65",
    "solution": "Let a = 0.81, b = 0.16; then ab = 0.1296.\nExpression = (a³ − b³)/(a² + ab + b²) = a − b\nK = 0.81 − 0.16 = 0.65",
    "exam": "CGL - 1 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 639,
    "question": "Find the remainder when (6.8³ − 0.008) is divided by (6.8² + 1.36 + 0.04).",
    "options": [
      "1",
      "0",
      "3",
      "5"
    ],
    "correct": 1,
    "answer": "0",
    "solution": "Let a = 6.8, b = 0.2: 0.008 = b³, 1.36 = ab, 0.04 = b².\na³ − b³ = (a − b)(a² + ab + b²)\nSo the division is exact; remainder = 0",
    "exam": "CGL - 1 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 640,
    "question": "Given: x + 1/x = 2, then determine the value of x^8 + 1/x^8 − 2(x^6 + 1/x^6) + 5(x² + 1/x²).",
    "options": [
      "4",
      "8",
      "10",
      "6"
    ],
    "correct": 1,
    "answer": "8",
    "solution": "x + 1/x = 2 gives (x − 1)² = 0, so x = 1\nEach bracket x^n + 1/x^n = 2\nValue = 2 − 2(2) + 5(2) = 2 − 4 + 10 = 8",
    "exam": "CGL - 20 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 641,
    "question": "Which point lies on y = 2x - 5?",
    "options": [
      "(3, 1)",
      "(4, 3)",
      "(5, 5)",
      "(3, 1), (4, 3) and (5, 5) all"
    ],
    "correct": 3,
    "answer": "(3, 1), (4, 3) and (5, 5) all",
    "solution": "(3, 1): 2(3) − 5 = 1 ✓\n(4, 3): 2(4) − 5 = 3 ✓\n(5, 5): 2(5) − 5 = 5 ✓\nAll three points lie on the line.",
    "exam": "CGL - 20 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 642,
    "question": "Find the value of x in the given equation: (√(8 + x) + √(8 − x)) / (√(8 + x) − √(8 − x)) = 3",
    "options": [
      "18/5",
      "24/5",
      "16/5",
      "12/5"
    ],
    "correct": 1,
    "answer": "24/5",
    "solution": "By componendo and dividendo: √(8 + x)/√(8 − x) = (3 + 1)/(3 − 1) = 2.\nSquaring: 8 + x = 4(8 − x), so 5x = 24.\nx = 24/5.",
    "exam": "CGL - 20 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 643,
    "question": "If x = √7 + 3, find the value of x² – 6√7.",
    "options": [
      "14",
      "15",
      "16",
      "17"
    ],
    "correct": 2,
    "answer": "16",
    "solution": "x² = 7 + 9 + 6√7 = 16 + 6√7.\nx² − 6√7 = 16.",
    "exam": "CGL - 20 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 644,
    "question": "If x = √3 + 1, find x² − 2√3.",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "correct": 2,
    "answer": "4",
    "solution": "x² = (√3 + 1)² = 3 + 2√3 + 1 = 4 + 2√3\nx² − 2√3 = 4",
    "exam": "CGL - 21 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 645,
    "question": "If x + y = 10 and x − y = 8, then the value of x²y² is:",
    "options": [
      "81",
      "24",
      "64",
      "36"
    ],
    "correct": 0,
    "answer": "81",
    "solution": "Adding gives x = 9; then y = 1.\nx²y² = 81 × 1 = 81.",
    "exam": "CGL - 22 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 646,
    "question": "If (x + y)² = 121 and (x − y)² = 9, what is the exact numerical value of the product xy?",
    "options": [
      "14",
      "56",
      "130",
      "28"
    ],
    "correct": 3,
    "answer": "28",
    "solution": "(x + y)² − (x − y)² = 4xy.\n4xy = 121 − 9 = 112, so xy = 28.",
    "exam": "CGL - 22 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 647,
    "question": "Find the value of [(2.3)³ − (0.3)³] / [(2.3)² + 0.69 + (0.3)²].",
    "options": [
      "4",
      "2",
      "6",
      "8"
    ],
    "correct": 1,
    "answer": "2",
    "solution": "Let a = 2.3, b = 0.3; then ab = 0.69.\n(a³ − b³)/(a² + ab + b²) = a − b\n= 2.3 − 0.3 = 2",
    "exam": "CGL - 22 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 648,
    "question": "If [√(10 + y) + √(10 − y)] / [√(10 + y) − √(10 − y)] = 4, then find the value of y.",
    "options": [
      "1/2",
      "80/17",
      "40/19",
      "3/4"
    ],
    "correct": 1,
    "answer": "80/17",
    "solution": "Componendo-dividendo: √(10 + y)/√(10 − y) = 5/3\n(10 + y)/(10 − y) = 25/9\n90 + 9y = 250 − 25y, so 34y = 160\ny = 80/17",
    "exam": "CGL - 22 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 649,
    "question": "If a + b = 12, ab = 20, find a⁴ + b⁴.",
    "options": [
      "10000",
      "10816",
      "10016",
      "11616"
    ],
    "correct": 2,
    "answer": "10016",
    "solution": "a² + b² = 144 − 40 = 104\na⁴ + b⁴ = (a² + b²)² − 2(ab)²\n= 10816 − 800 = 10016",
    "exam": "CGL - 22 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 650,
    "question": "Solve for x: [√(a + x) + √(a − x)] / [√(a + x) − √(a − x)] = k",
    "options": [
      "2ak/(k² + 1)",
      "2ak/(k² − 1)",
      "ak/(k² + 1)",
      "ak/(k² − 1)"
    ],
    "correct": 0,
    "answer": "2ak/(k² + 1)",
    "solution": "Componendo-dividendo: √(a + x)/√(a − x) = (k + 1)/(k − 1)\n(a + x)/(a − x) = (k + 1)²/(k − 1)²\nAgain: x/a = [(k + 1)² − (k − 1)²]/[(k + 1)² + (k − 1)²] = 4k/(2k² + 2)\nx = 2ak/(k² + 1)",
    "exam": "CGL - 22 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 651,
    "question": "If [√(x + 1) + √(x − 1)] / [√(x + 1) − √(x − 1)] = 3, then find the value of x.",
    "options": [
      "1/2",
      "5/3",
      "3/4",
      "7/8"
    ],
    "correct": 1,
    "answer": "5/3",
    "solution": "Componendo-dividendo: √(x + 1)/√(x − 1) = 4/2 = 2\n(x + 1)/(x − 1) = 4\nx + 1 = 4x − 4, so x = 5/3",
    "exam": "CGL - 22 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 652,
    "question": "If x² + y² = 29 and x + y = 7, what is the value of (x − y)²?",
    "options": [
      "5",
      "9",
      "25",
      "49"
    ],
    "correct": 1,
    "answer": "9",
    "solution": "2xy = 49 − 29 = 20\n(x − y)² = 29 − 20 = 9",
    "exam": "CGL - 22 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 653,
    "question": "Given, x + 1/x = 6, then determine the value of 4x/(x² − 1).",
    "options": [
      "√2/2",
      "2√2/3",
      "√3/2",
      "√2/4"
    ],
    "correct": 0,
    "answer": "√2/2",
    "solution": "(x − 1/x)² = (x + 1/x)² − 4 = 36 − 4 = 32, so x − 1/x = 4√2 (taking the positive root).\n4x/(x² − 1) = 4/(x − 1/x) = 4/(4√2).\n= 1/√2 = √2/2.",
    "exam": "CGL - 22 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 654,
    "question": "A rectangular field has an area of 800 square meters. If its length were decreased by 10 meters and its width increased by 4 meters, the area of the field would remain the same. Find the original dimensions (length and width) of the field.",
    "options": [
      "Length = 40 m, Width = 20 m",
      "Length = 100 m, Width = 8 m",
      "Length = 80 m, Width = 10 m",
      "Length = 50 m, Width = 16 m"
    ],
    "correct": 3,
    "answer": "Length = 50 m, Width = 16 m",
    "solution": "lw = 800 and (l − 10)(w + 4) = 800 give 4l − 10w = 40.\nWith w = 800/l: 4l² − 40l − 8000 = 0 → l² − 10l − 2000 = 0 → l = 50.\nw = 800/50 = 16 m.",
    "exam": "CGL - 22 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 655,
    "question": "A number is such that if you square it and then subtract three times the number, the result is 108. What is the positive value of the number?",
    "options": [
      "12",
      "9",
      "15",
      "18"
    ],
    "correct": 0,
    "answer": "12",
    "solution": "x² − 3x = 108 → x² − 3x − 108 = 0.\n(x − 12)(x + 9) = 0.\nPositive value x = 12.",
    "exam": "CGL - 22 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 656,
    "question": "If x = 2 + √3, find the value of x² + 1/x².",
    "options": [
      "6",
      "15",
      "14",
      "5"
    ],
    "correct": 2,
    "answer": "14",
    "solution": "1/x = 2 − √3, so x + 1/x = 4\nx² + 1/x² = (x + 1/x)² − 2 = 16 − 2 = 14",
    "exam": "CGL - 23 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 657,
    "question": "If x + 1/x = 11, where x ≠ 0, what is the value of x³ + 1/x³?",
    "options": [
      "1108",
      "1298",
      "1331",
      "1492"
    ],
    "correct": 1,
    "answer": "1298",
    "solution": "x³ + 1/x³ = (x + 1/x)³ − 3(x + 1/x).\n= 1331 − 33 = 1298.",
    "exam": "CGL - 23 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 658,
    "question": "If a + b + c = 0 and abc = 24, what is the value of (a + b)(b + c)(c + a)?",
    "options": [
      "−48",
      "−24",
      "24",
      "48"
    ],
    "correct": 1,
    "answer": "−24",
    "solution": "a + b = −c, b + c = −a, c + a = −b.\nProduct = (−c)(−a)(−b) = −abc.\n= −24.",
    "exam": "CGL - 23 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 659,
    "question": "If (√(12 + q) + √(12 − q))/(√(12 + q) − √(12 − q)) = 3, then find the value of q.",
    "options": [
      "3/4",
      "1/2",
      "36/5",
      "56/9"
    ],
    "correct": 2,
    "answer": "36/5",
    "solution": "Let a = √(12 + q), b = √(12 − q). (a + b)/(a − b) = 3 gives a = 2b.\n12 + q = 4(12 − q).\n5q = 36 → q = 36/5.",
    "exam": "CGL - 23 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 660,
    "question": "If (a+b)² = 196 and (a−b)² = 36, find ab.",
    "options": [
      "32",
      "160",
      "40",
      "80"
    ],
    "correct": 2,
    "answer": "40",
    "solution": "(a + b)² − (a − b)² = 4ab.\n196 − 36 = 160 = 4ab.\nab = 40.",
    "exam": "CGL - 23 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 661,
    "question": "What is the value of (x + 2)³ − (x − 2)³?",
    "options": [
      "24x² + 18",
      "12x² + 16",
      "24x² − 16",
      "24x²"
    ],
    "correct": 1,
    "answer": "12x² + 16",
    "solution": "(x + 2)³ = x³ + 6x² + 12x + 8\n(x − 2)³ = x³ − 6x² + 12x − 8\nDifference = 12x² + 16",
    "exam": "CGL - 23 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 662,
    "question": "Find the value of (3x + 2y)² − (3x − 2y)².",
    "options": [
      "12xy",
      "24xy",
      "6xy",
      "36xy"
    ],
    "correct": 1,
    "answer": "24xy",
    "solution": "(a + b)² − (a − b)² = 4ab\n= 4 × 3x × 2y = 24xy",
    "exam": "CGL - 23 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 663,
    "question": "If 4x² + y² = 40 and xy = 6, find the value of 2x + y and 2x − y.",
    "options": [
      "2, 3",
      "8, 4",
      "5, 6",
      "9, 8"
    ],
    "correct": 1,
    "answer": "8, 4",
    "solution": "(2x + y)² = 4x² + y² + 4xy = 40 + 24 = 64 → 8\n(2x − y)² = 40 − 24 = 16 → 4",
    "exam": "CGL - 24 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 664,
    "question": "If (√(3 + z) + √(3 − z))/(√(3 + z) − √(3 − z)) = 2, then find the value of z.",
    "options": [
      "1/2",
      "3/4",
      "14/5",
      "12/5"
    ],
    "correct": 3,
    "answer": "12/5",
    "solution": "Componendo-dividendo: √(3 + z)/√(3 − z) = (2 + 1)/(2 − 1) = 3\nSquare: (3 + z) = 9(3 − z)\n10z = 24, z = 12/5",
    "exam": "CGL - 24 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 665,
    "question": "If (√(8 + p) + √(8 − p))/(√(8 + p) − √(8 − p)) = 7, find the value of p.",
    "options": [
      "1/2",
      "47/56",
      "56/25",
      "3/4"
    ],
    "correct": 2,
    "answer": "56/25",
    "solution": "Componendo-dividendo: √(8 + p)/√(8 − p) = 8/6 = 4/3\nSquare: 9(8 + p) = 16(8 − p)\n25p = 56, p = 56/25",
    "exam": "CGL - 24 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 666,
    "question": "The square of a positive number exceeds twice the number by 8. What is the number?",
    "options": [
      "1",
      "2",
      "4",
      "6"
    ],
    "correct": 2,
    "answer": "4",
    "solution": "x² − 2x = 8 → x² − 2x − 8 = 0\n(x − 4)(x + 2) = 0, positive root x = 4",
    "exam": "CGL - 24 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 667,
    "question": "If p + q + r = 12 and pq + qr + rp = 47, what is the value of p² + q² + r²?",
    "options": [
      "44",
      "46",
      "48",
      "50"
    ],
    "correct": 3,
    "answer": "50",
    "solution": "p² + q² + r² = (p + q + r)² − 2(pq + qr + rp)\n= 144 − 94 = 50",
    "exam": "CGL - 24 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 668,
    "question": "If the lines ax + 2y = 10 and 3x + ay = 15 are parallel but not coincident, what is the value of a?",
    "options": [
      "a = √6, a = −√6",
      "a = √3, a = −√3",
      "a = √2, a = −√2",
      "a = √5, a = −√5"
    ],
    "correct": 0,
    "answer": "a = √6, a = −√6",
    "solution": "Parallel lines need a/3 = 2/a, so a² = 6, a = ±√6\nNot coincident needs a/3 ≠ 10/15 = 2/3; ±√6/3 ≠ 2/3, so both values work.",
    "exam": "CGL - 24 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 669,
    "question": "If x = (√7 + √5)/(√7 − √5), then find the value of x + 1/x.",
    "options": [
      "4",
      "5",
      "12",
      "7"
    ],
    "correct": 2,
    "answer": "12",
    "solution": "x = (√7 + √5)²/(7 − 5) = (12 + 2√35)/2 = 6 + √35\n1/x = 6 − √35\nx + 1/x = 12",
    "exam": "CGL - 24 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 670,
    "question": "Which of the following is identically equal to (m + n)³ + (m − n)³?",
    "options": [
      "2m(m² + 3n²)",
      "2m(3m² + n²)",
      "2n(3m² + n²)",
      "2(m³ + n³)"
    ],
    "correct": 0,
    "answer": "2m(m² + 3n²)",
    "solution": "(m + n)³ + (m − n)³ = 2m³ + 6mn²\n= 2m(m² + 3n²)",
    "exam": "CGL - 24 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 671,
    "question": "If a³ + b³ = 280 and a + b = 10, find ab.",
    "options": [
      "24",
      "26",
      "28",
      "22"
    ],
    "correct": 0,
    "answer": "24",
    "solution": "a³ + b³ = (a + b)³ − 3ab(a + b)\n280 = 1000 − 30ab\n30ab = 720, so ab = 24",
    "exam": "CGL - 26 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 672,
    "question": "Given x = √3, what is (x + 1)² + (x − 1)²?",
    "options": [
      "8",
      "7",
      "9",
      "6"
    ],
    "correct": 0,
    "answer": "8",
    "solution": "(x + 1)² + (x − 1)² = 2(x² + 1)\n= 2(3 + 1) = 8",
    "exam": "CGL - 26 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 673,
    "question": "What is the value of x if (2x − y)² = 25 and y = 5?",
    "options": [
      "5",
      "10",
      "25",
      "15"
    ],
    "correct": 0,
    "answer": "5",
    "solution": "(2x − 5)² = 25 → 2x − 5 = ±5\nx = 5 or x = 0\nAmong the options, x = 5",
    "exam": "CGL - 27 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 674,
    "question": "If x = 10 + 3√11, what is the value of (√x − 1/√x)²?",
    "options": [
      "12",
      "14",
      "16",
      "18"
    ],
    "correct": 3,
    "answer": "18",
    "solution": "1/x = 1/(10 + 3√11) = 10 − 3√11 (since 100 − 99 = 1)\n(√x − 1/√x)² = x + 1/x − 2\n= 20 − 2 = 18",
    "exam": "CGL - 27 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 675,
    "question": "If a − b = 13 and a² − b² = 65, what is the value of 2a + 2b?",
    "options": [
      "26",
      "78",
      "5",
      "10"
    ],
    "correct": 3,
    "answer": "10",
    "solution": "a² − b² = (a − b)(a + b) → a + b = 65 ÷ 13 = 5\n2a + 2b = 10",
    "exam": "CGL - 27 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 676,
    "question": "If x³ + y³ + z³ = 3xyz + 6, and let L = x − y − z, M = y − z − x, N = z − x − y, then find the value of L³ + M³ + N³ − 3LMN.",
    "options": [
      "−24",
      "−18",
      "24",
      "18"
    ],
    "correct": 0,
    "answer": "−24",
    "solution": "Let S = x + y + z; then L = 2x − S, M = 2y − S, N = 2z − S and L + M + N = −S.\nL³ + M³ + N³ − 3LMN = ½(L + M + N)[(L − M)² + (M − N)² + (N − L)²]\n= ½(−S) × 4[(x − y)² + (y − z)² + (z − x)²] = −4(x³ + y³ + z³ − 3xyz)\n= −4 × 6 = −24",
    "exam": "CGL - 27 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 677,
    "question": "Factorise: x³ + 8",
    "options": [
      "(x + 2)(x² + 2x + 4)",
      "(x + 2)(x² − 2x + 4)",
      "(x − 2)(x² + 2x + 4)",
      "(x − 2)(x² − 2x + 4)"
    ],
    "correct": 1,
    "answer": "(x + 2)(x² − 2x + 4)",
    "solution": "a³ + b³ = (a + b)(a² − ab + b²) with a = x, b = 2\nx³ + 8 = (x + 2)(x² − 2x + 4)",
    "exam": "CGL - 27 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 678,
    "question": "If the lines represented by x + y = 1, x − y = 5, and 3x + 4y = k are concurrent (passing through the same point), find the value of (k + 5).",
    "options": [
      "6",
      "1",
      "0",
      "7"
    ],
    "correct": 0,
    "answer": "6",
    "solution": "Solve x + y = 1 and x − y = 5: x = 3, y = −2\nk = 3(3) + 4(−2) = 1\nk + 5 = 6",
    "exam": "CGL - 28 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 679,
    "question": "For what value of x is the statement (x/12)(x/48) = 1 true?",
    "options": [
      "34",
      "36",
      "24",
      "26"
    ],
    "correct": 2,
    "answer": "24",
    "solution": "x²/576 = 1\nx² = 576\nx = 24 (the positive value among the options)",
    "exam": "CGL - 28 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 680,
    "question": "If p − q = 13 and pq = 27, find (p + q)².",
    "options": [
      "40",
      "168",
      "277",
      "312"
    ],
    "correct": 2,
    "answer": "277",
    "solution": "(p + q)² = (p − q)² + 4pq\n= 169 + 108 = 277",
    "exam": "CGL - 28 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 681,
    "question": "The graphs of the equations 3x − 2y = 8 and 4x + 3y = 5 intersect at the point P(a, b). What is the value of (2a − b)?",
    "options": [
      "3",
      "5",
      "4",
      "6"
    ],
    "correct": 1,
    "answer": "5",
    "solution": "Multiply: 9x − 6y = 24 and 8x + 6y = 10\nAdd: 17x = 34 → x = 2, then y = −1\n2a − b = 4 − (−1) = 5",
    "exam": "CGL - 28 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 682,
    "question": "If a + b + c = 0 and a² + b² + c² = 42, what is the value of (a + b)^4 + (b + c)^4 + (c + a)^4?",
    "options": [
      "840",
      "861",
      "882",
      "903"
    ],
    "correct": 2,
    "answer": "882",
    "solution": "a + b = −c etc., so the sum = a^4 + b^4 + c^4\n(a + b + c)² = 0 → ab + bc + ca = −21\na²b² + b²c² + c²a² = (ab + bc + ca)² − 2abc(a + b + c) = 441\na^4 + b^4 + c^4 = 42² − 2 × 441 = 1764 − 882 = 882",
    "exam": "CGL - 28 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 683,
    "question": "Solve: (x + 2)² − (x − 2)²",
    "options": [
      "8x",
      "2x + 4",
      "10x",
      "x²"
    ],
    "correct": 0,
    "answer": "8x",
    "solution": "a² − b² = (a + b)(a − b)\n= (2x)(4) = 8x",
    "exam": "CGL - 30 Sep 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 684,
    "question": "If x = 1.5 and y = 0.5, find the value of (x³ − y³)/(x² + xy + y²) + (x³ + y³)/(x² − xy + y²).",
    "options": [
      "1",
      "3",
      "2",
      "4"
    ],
    "correct": 1,
    "answer": "3",
    "solution": "First fraction = x − y; second fraction = x + y\nSum = 2x = 3",
    "exam": "CGL - 30 Sep 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 685,
    "question": "If x + 1/x = 3√2, then find the value of x/(x² − 1).",
    "options": [
      "1/√14",
      "1/√12",
      "1/√18",
      "1/√19"
    ],
    "correct": 0,
    "answer": "1/√14",
    "solution": "x/(x² − 1) = 1/(x − 1/x)\n(x − 1/x)² = (x + 1/x)² − 4 = 18 − 4 = 14\nValue = 1/√14",
    "exam": "CGL - 30 Sep 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 686,
    "question": "If √(1 + x/49) = 8/7, find the value of x.",
    "options": [
      "10",
      "13",
      "15",
      "18"
    ],
    "correct": 2,
    "answer": "15",
    "solution": "Square both sides: 1 + x/49 = 64/49\nx/49 = 15/49\nx = 15",
    "exam": "CGL - 30 Sep 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 687,
    "question": "If x(7 − 3/x) = 7/x, then find the value of x² + 1/x².",
    "options": [
      "107/49",
      "53/49",
      "125/49",
      "47/49"
    ],
    "correct": 0,
    "answer": "107/49",
    "solution": "7x − 3 = 7/x → 7x − 7/x = 3\nx − 1/x = 3/7\nx² + 1/x² = (3/7)² + 2 = 9/49 + 98/49 = 107/49",
    "exam": "CGL - 30 Sep 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 688,
    "question": "Pranay and Manisha are creating arithmetic sequences. They construct an arithmetic progression where the ratio of the first term to the common difference is 1:2. If they calculate the ratio of the sum of the first 4 terms (S4) to the sum of the first 9 terms (S9), what will be this ratio in its simplest form?",
    "options": [
      "21:83",
      "16:81",
      "14:45",
      "4:9"
    ],
    "correct": 1,
    "answer": "16:81",
    "solution": "Take a = 1, d = 2 (terms are 1, 3, 5, …)\nS4 = 4/2 × (2 + 6) = 16\nS9 = 9/2 × (2 + 16) = 81\nRatio = 16 : 81",
    "exam": "CGL - 5 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 689,
    "question": "The product (x − 1)(x + 1)(x² + 1)(x⁴ + 1) simplifies to which of the following expressions?",
    "options": [
      "x^8 − 1",
      "x^8 + 1",
      "x⁴ − 1",
      "x^7 − 1"
    ],
    "correct": 0,
    "answer": "x^8 − 1",
    "solution": "(x − 1)(x + 1) = x² − 1\n(x² − 1)(x² + 1) = x⁴ − 1\n(x⁴ − 1)(x⁴ + 1) = x^8 − 1",
    "exam": "CGL - 5 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 690,
    "question": "What is the value of (p³ − q³)/(p − q) − 3pq, if p = 7.85 and q = 2.15?",
    "options": [
      "18.76",
      "32.49",
      "25.87",
      "49.87"
    ],
    "correct": 1,
    "answer": "32.49",
    "solution": "(p³ − q³)/(p − q) = p² + pq + q²\nSubtract 3pq: p² − 2pq + q² = (p − q)²\n(7.85 − 2.15)² = 5.7² = 32.49",
    "exam": "CGL - 5 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 691,
    "question": "If x = 5 + 2√6, what is the value of x² + 1/x²?",
    "options": [
      "64",
      "87",
      "92",
      "98"
    ],
    "correct": 3,
    "answer": "98",
    "solution": "1/x = 5 − 2√6 (since (5 + 2√6)(5 − 2√6) = 1)\nx + 1/x = 10\nx² + 1/x² = 100 − 2 = 98",
    "exam": "CGL - 5 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 692,
    "question": "If x + 1/x = 8, then find the value of x⁴ + 1/x⁴.",
    "options": [
      "3846",
      "3844",
      "3842",
      "3840"
    ],
    "correct": 2,
    "answer": "3842",
    "solution": "x² + 1/x² = 64 − 2 = 62\nx⁴ + 1/x⁴ = 62² − 2 = 3844 − 2\n= 3842",
    "exam": "CGL - 5 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 693,
    "question": "Two real numbers together produce a total of 9. The total of their squared values is 45. Determine the multiplication outcome of the two numbers.",
    "options": [
      "18",
      "16",
      "21",
      "14"
    ],
    "correct": 0,
    "answer": "18",
    "solution": "(a + b)² = a² + b² + 2ab\n81 = 45 + 2ab\nab = 36/2 = 18",
    "exam": "CGL - 5 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 694,
    "question": "Simplify (3x − 4y)² + (3x + 4y)².",
    "options": [
      "18x² + 16y²",
      "18x² − 32y²",
      "36x² + 32y²",
      "18x² + 32y²"
    ],
    "correct": 3,
    "answer": "18x² + 32y²",
    "solution": "(a − b)² + (a + b)² = 2(a² + b²)\n= 2(9x² + 16y²) = 18x² + 32y²",
    "exam": "CGL - 5 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 695,
    "question": "Simplify the expression (a + b)³ − (a − b)³.",
    "options": [
      "6a²b + 2a³",
      "6ab² + 2a³",
      "2b³ + 6ab",
      "6a²b + 2b³"
    ],
    "correct": 3,
    "answer": "6a²b + 2b³",
    "solution": "(a + b)³ = a³ + 3a²b + 3ab² + b³\n(a − b)³ = a³ − 3a²b + 3ab² − b³\nDifference = 6a²b + 2b³",
    "exam": "CGL - 5 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 696,
    "question": "If a + b = 18 and ab = 46, compute a³ + b³.",
    "options": [
      "2484",
      "3348",
      "4328",
      "5832"
    ],
    "correct": 1,
    "answer": "3348",
    "solution": "a³ + b³ = (a + b)³ − 3ab(a + b)\n= 5832 − 3 × 46 × 18\n= 5832 − 2484 = 3348",
    "exam": "CGL - 6 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 697,
    "question": "If x + y = 20 and xy = 10, then find the value of x³ + y³.",
    "options": [
      "2100",
      "2500",
      "7100",
      "7400"
    ],
    "correct": 3,
    "answer": "7400",
    "solution": "x³ + y³ = (x + y)³ − 3xy(x + y)\n= 8000 − 3 × 10 × 20 = 8000 − 600 = 7400",
    "exam": "CGL - 6 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 698,
    "question": "Given x = 1/(2 − √3), find the value of x − 1/x.",
    "options": [
      "2√3",
      "√3",
      "5√3",
      "√2"
    ],
    "correct": 0,
    "answer": "2√3",
    "solution": "x = 1/(2 − √3) = 2 + √3, so 1/x = 2 − √3\nx − 1/x = (2 + √3) − (2 − √3) = 2√3",
    "exam": "CGL - 6 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 699,
    "question": "If a² + b² = 57 and ab = 16, what is the absolute value of a − b?",
    "options": [
      "5",
      "57",
      "9",
      "73"
    ],
    "correct": 0,
    "answer": "5",
    "solution": "(a − b)² = a² + b² − 2ab = 57 − 32 = 25\n|a − b| = 5",
    "exam": "CGL - 6 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 700,
    "question": "If x + 1/x = 4√2, then find the value of x⁴ + 1/x⁴.",
    "options": [
      "884",
      "878",
      "898",
      "866"
    ],
    "correct": 2,
    "answer": "898",
    "solution": "x² + 1/x² = (4√2)² − 2 = 32 − 2 = 30\nx⁴ + 1/x⁴ = 30² − 2 = 898",
    "exam": "CGL - 6 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 701,
    "question": "If x = √((6 + √35)/(6 − √35)), then what is the value of x² + 1/x²?",
    "options": [
      "75",
      "86",
      "121",
      "142"
    ],
    "correct": 3,
    "answer": "142",
    "solution": "x² = (6 + √35)/(6 − √35) = (6 + √35)² since (6 + √35)(6 − √35) = 1\n1/x² = (6 − √35)²\nSum = 2(36 + 35) = 142",
    "exam": "CGL - 6 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 702,
    "question": "Find the value of k, if x = 1, y = 2 is a solution of the equation 2x + 3y = k.",
    "options": [
      "-8",
      "4",
      "6",
      "8"
    ],
    "correct": 3,
    "answer": "8",
    "solution": "k = 2(1) + 3(2) = 2 + 6 = 8",
    "exam": "CGL - 7 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 703,
    "question": "Determine the number to be added to 144p² − 72p so that it becomes a perfect square.",
    "options": [
      "1/4",
      "3",
      "9",
      "1/16"
    ],
    "correct": 2,
    "answer": "9",
    "solution": "144p² − 72p = (12p)² − 2 × 12p × 3\nAdding 3² = 9 gives (12p − 3)²",
    "exam": "CGL - 7 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 704,
    "question": "If x = √((10 + 3√11)/(10 − 3√11)), then what is the value of x + 1/x?",
    "options": [
      "12",
      "14",
      "16",
      "20"
    ],
    "correct": 3,
    "answer": "20",
    "solution": "(10 + 3√11)(10 − 3√11) = 100 − 99 = 1\nSo x = 10 + 3√11 and 1/x = 10 − 3√11\nx + 1/x = 20",
    "exam": "CGL - 7 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 705,
    "question": "If a + b = 20, ab = 84, then find a⁴ + b⁴.",
    "options": [
      "39012",
      "39112",
      "39332",
      "39712"
    ],
    "correct": 3,
    "answer": "39712",
    "solution": "a² + b² = 400 − 168 = 232\na⁴ + b⁴ = (a² + b²)² − 2(ab)² = 53824 − 14112\n= 39712",
    "exam": "CGL - 7 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 706,
    "question": "If a + b + c = 31 and ab + bc + ca = 37, find the value of a² + b² + c².",
    "options": [
      "961",
      "1035",
      "887",
      "878"
    ],
    "correct": 2,
    "answer": "887",
    "solution": "a² + b² + c² = (a + b + c)² − 2(ab + bc + ca)\n= 961 − 74 = 887",
    "exam": "CGL - 7 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 707,
    "question": "If x + 1/x = 6, then find the value of x⁶ + 1/x⁶.",
    "options": [
      "39204",
      "39202",
      "39304",
      "39302"
    ],
    "correct": 1,
    "answer": "39202",
    "solution": "x² + 1/x² = 6² − 2 = 34\nx⁶ + 1/x⁶ = 34³ − 3 × 34 = 39304 − 102 = 39202",
    "exam": "CGL - 7 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 708,
    "question": "If a + 1/a = 3, then find the value of a⁶ + 1/a⁶.",
    "options": [
      "324",
      "321",
      "323",
      "322"
    ],
    "correct": 3,
    "answer": "322",
    "solution": "a³ + 1/a³ = 3³ − 3 × 3 = 18\na⁶ + 1/a⁶ = 18² − 2 = 322",
    "exam": "CGL - 8 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 709,
    "question": "If x = 109 and y = 98, find the value of the expression x² − y² + 2x − 2y without using direct multiplication.",
    "options": [
      "1089",
      "1386",
      "2299",
      "2357"
    ],
    "correct": 2,
    "answer": "2299",
    "solution": "x² − y² + 2x − 2y = (x − y)(x + y + 2)\n= 11 × 209 = 2299",
    "exam": "CGL - 8 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 710,
    "question": "If p + q + r = 0 and pq + qr + rp = −18, find the value of p² + q² + r².",
    "options": [
      "−18",
      "−36",
      "0",
      "36"
    ],
    "correct": 3,
    "answer": "36",
    "solution": "p² + q² + r² = (p + q + r)² − 2(pq + qr + rp)\n= 0 − 2(−18) = 36",
    "exam": "CGL - 8 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 711,
    "question": "If A = (3a + 5b)² and B = (3a − 5b)², which of the following expressions is exactly equal to A − B?",
    "options": [
      "15ab",
      "60ab",
      "30ab",
      "18a² + 50b²"
    ],
    "correct": 1,
    "answer": "60ab",
    "solution": "(p + q)² − (p − q)² = 4pq\nHere p = 3a, q = 5b\nA − B = 4 × 3a × 5b = 60ab",
    "exam": "CGL - 8 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 712,
    "question": "Factorise: a² + b² + 2ab.",
    "options": [
      "(a − b)²",
      "(a + b)²",
      "(a + b)(a − b)",
      "(a − b)(a + b)²"
    ],
    "correct": 1,
    "answer": "(a + b)²",
    "solution": "a² + 2ab + b² is the expansion of (a + b)²",
    "exam": "CGL - 8 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 713,
    "question": "If x − 1/x = 2, find the value of x⁴ + 1/x⁴.",
    "options": [
      "18",
      "20",
      "34",
      "24"
    ],
    "correct": 2,
    "answer": "34",
    "solution": "x² + 1/x² = (x − 1/x)² + 2 = 4 + 2 = 6\nx⁴ + 1/x⁴ = 6² − 2 = 34",
    "exam": "CGL - 8 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 714,
    "question": "Find the solution of the simultaneous equations: 2x + y = 5 and x − y = 4.",
    "options": [
      "x = 3, y = −1",
      "x = −3, y = 1",
      "x = −3, y = −1",
      "x = 3, y = 1"
    ],
    "correct": 0,
    "answer": "x = 3, y = −1",
    "solution": "Adding the equations: 3x = 9, so x = 3\ny = x − 4 = −1",
    "exam": "CGL - 9 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 715,
    "question": "If a + b = 19 and ab = 90, find (a − b)².",
    "options": [
      "0",
      "1",
      "361",
      "412"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "(a − b)² = (a + b)² − 4ab\n= 361 − 360 = 1",
    "exam": "CGL - 9 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 716,
    "question": "If x + 1/x = √17, find the value of (x⁴ − 1)/x².",
    "options": [
      "±√221",
      "±√223",
      "±√119",
      "±√116"
    ],
    "correct": 0,
    "answer": "±√221",
    "solution": "(x⁴ − 1)/x² = x² − 1/x² = (x + 1/x)(x − 1/x)\n(x − 1/x)² = 17 − 4 = 13, so x − 1/x = ±√13\nValue = √17 × (±√13) = ±√221",
    "exam": "CGL - 9 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 717,
    "question": "If u + v = 17 and uv = 39, find the value of u² + v².",
    "options": [
      "207",
      "209",
      "211",
      "213"
    ],
    "correct": 2,
    "answer": "211",
    "solution": "u² + v² = (u + v)² − 2uv\n= 289 − 78 = 211",
    "exam": "CGL - 9 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 718,
    "question": "If x + 1/x = 12, find the value of x⁴ + 1/x⁴ + x² + 1/x².",
    "options": [
      "20306",
      "20304",
      "20162",
      "20448"
    ],
    "correct": 1,
    "answer": "20304",
    "solution": "x² + 1/x² = 12² − 2 = 142\nx⁴ + 1/x⁴ = 142² − 2 = 20162\nSum = 20162 + 142 = 20304",
    "exam": "CGL - 9 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 719,
    "question": "If x + 1/x = 2√3, then find the value of x³ + 1/x³.",
    "options": [
      "10√3",
      "6√3",
      "18√3",
      "24√3"
    ],
    "correct": 2,
    "answer": "18√3",
    "solution": "x³ + 1/x³ = (x + 1/x)³ − 3(x + 1/x)\n= (2√3)³ − 3 × 2√3\n= 24√3 − 6√3 = 18√3",
    "exam": "CGL Tier II - 19 Jan 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 720,
    "question": "If 3x − ky + 8 = 0 and 9x − 18y + 20 = 0 have no solution, find k.",
    "options": [
      "6",
      "10",
      "9",
      "2"
    ],
    "correct": 0,
    "answer": "6",
    "solution": "No solution when a₁/a₂ = b₁/b₂ ≠ c₁/c₂.\n3/9 = k/18 → k = 6\nCheck: 8/20 ≠ 1/3, so the lines are parallel.",
    "exam": "CGL Tier II - 19 Jan 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 721,
    "question": "If p − q = 6 and pq = 7, find the value of p³ − q³ + 6(p + q)².",
    "options": [
      "756",
      "726",
      "912",
      "1024"
    ],
    "correct": 1,
    "answer": "726",
    "solution": "p³ − q³ = (p − q)³ + 3pq(p − q) = 216 + 126 = 342\n(p + q)² = (p − q)² + 4pq = 36 + 28 = 64\nValue = 342 + 6 × 64 = 342 + 384 = 726",
    "exam": "CHSL - 13 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 722,
    "question": "Find the value of x² + y² + z² if x + y + z = 15 and xy + yz + zx = 54.",
    "options": [
      "117",
      "99",
      "81",
      "135"
    ],
    "correct": 0,
    "answer": "117",
    "solution": "x² + y² + z² = (x + y + z)² − 2(xy + yz + zx)\n= 225 − 108 = 117",
    "exam": "CHSL - 13 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 723,
    "question": "A fraction has a numerator that is 4 less than its denominator. If 2 is added to both the numerator and the denominator, the resulting fraction becomes equal to 2/3. What was the original fraction?",
    "options": [
      "5/9",
      "7/11",
      "6/10",
      "8/12"
    ],
    "correct": 2,
    "answer": "6/10",
    "solution": "Let the fraction be (d − 4)/d\n(d − 2)/(d + 2) = 2/3 → 3d − 6 = 2d + 4\nd = 10, fraction = 6/10",
    "exam": "CHSL - 14 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 724,
    "question": "If a + b + c = 18 and ab + bc + ca = 92, find the value of a² + b² + c².",
    "options": [
      "140",
      "152",
      "160",
      "164"
    ],
    "correct": 0,
    "answer": "140",
    "solution": "a² + b² + c² = (a + b + c)² − 2(ab + bc + ca)\n= 324 − 184 = 140",
    "exam": "CHSL - 14 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 725,
    "question": "Simplify: (x² − y²)³ + (y² − z²)³ + (z² − x²)³",
    "options": [
      "3(x − y)(y − z)(z − x)(x + y)(y + z)(z + x)",
      "(x − y)(y − z)(z − x)",
      "(x + y)(y + z)(z + x)",
      "(x − y)³"
    ],
    "correct": 0,
    "answer": "3(x − y)(y − z)(z − x)(x + y)(y + z)(z + x)",
    "solution": "If a + b + c = 0 then a³ + b³ + c³ = 3abc\nHere (x² − y²) + (y² − z²) + (z² − x²) = 0\nSum = 3(x² − y²)(y² − z²)(z² − x²)\n= 3(x − y)(y − z)(z − x)(x + y)(y + z)(z + x)",
    "exam": "CHSL - 14 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 726,
    "question": "If a² + b² + c² = 180 and ab + bc − ca = 44, then find the value of (a − b + c)².",
    "options": [
      "68",
      "24",
      "56",
      "92"
    ],
    "correct": 3,
    "answer": "92",
    "solution": "(a − b + c)² = a² + b² + c² − 2ab − 2bc + 2ca\n= 180 − 2(ab + bc − ca)\n= 180 − 88 = 92",
    "exam": "CHSL - 15 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 727,
    "question": "If (a − b) = 6 and (a³ − b³) = 936, then find the value of (a × b).",
    "options": [
      "35",
      "36",
      "38",
      "40"
    ],
    "correct": 3,
    "answer": "40",
    "solution": "a³ − b³ = (a − b)³ + 3ab(a − b).\n936 = 216 + 18ab → 18ab = 720 → ab = 40.",
    "exam": "CHSL - 17 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 728,
    "question": "If (x + y)² = 144 and xy = 15, then find x² + y².",
    "options": [
      "114",
      "115",
      "116",
      "118"
    ],
    "correct": 0,
    "answer": "114",
    "solution": "x² + y² = (x + y)² − 2xy\n= 144 − 30 = 114",
    "exam": "CHSL - 19 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 729,
    "question": "If a + b = 18 and a² + b² = 200, then find the value of (a³ + b³).",
    "options": [
      "3240",
      "2484",
      "3600",
      "3888"
    ],
    "correct": 1,
    "answer": "2484",
    "solution": "2ab = 18² − 200 = 124, so ab = 62\na³ + b³ = (a + b)³ − 3ab(a + b)\n= 5832 − 3 × 62 × 18 = 5832 − 3348 = 2484",
    "exam": "CHSL - 20 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 730,
    "question": "360 chocolates are to be distributed among 'N' number of students such that each student gets (N + 2) chocolates. Find the value of 'N' if all the chocolates are distributed.",
    "options": [
      "16",
      "18",
      "20",
      "24"
    ],
    "correct": 1,
    "answer": "18",
    "solution": "N(N + 2) = 360\nN² + 2N − 360 = 0 → (N + 20)(N − 18) = 0\nN = 18",
    "exam": "CHSL - 20 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 731,
    "question": "A company increases the dimensions of a product box each day. On the first day, the box length is 2.1 cm, and each day, the length increases by 0.4 cm. What will be the length of the box on the 8th day?",
    "options": [
      "4.9 cm",
      "5.1 cm",
      "5.3 cm",
      "5.9 cm"
    ],
    "correct": 0,
    "answer": "4.9 cm",
    "solution": "This is an AP with a = 2.1, d = 0.4\n8th term = a + 7d = 2.1 + 2.8 = 4.9 cm",
    "exam": "CHSL - 21 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 732,
    "question": "If y = 2 + √5, find the value of y + 1/y.",
    "options": [
      "3.47",
      "4.47",
      "5.44",
      "6.5"
    ],
    "correct": 1,
    "answer": "4.47",
    "solution": "1/y = 1/(2 + √5) = (√5 − 2)/(5 − 4) = √5 − 2\ny + 1/y = 2√5 ≈ 4.47",
    "exam": "CHSL - 21 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 733,
    "question": "If x + y = 9 and xy = 18, calculate the value of x² + y².",
    "options": [
      "45",
      "46",
      "47",
      "48"
    ],
    "correct": 0,
    "answer": "45",
    "solution": "x² + y² = (x + y)² − 2xy\n= 81 − 36 = 45",
    "exam": "CHSL - 21 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 734,
    "question": "If x + y = 10 and x − y = 6, find (x² + y²)/(x + y).",
    "options": [
      "6.8",
      "7.2",
      "7.6",
      "8"
    ],
    "correct": 0,
    "answer": "6.8",
    "solution": "x = 8, y = 2\nx² + y² = 64 + 4 = 68\n68 ÷ 10 = 6.8",
    "exam": "CHSL - 21 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 735,
    "question": "If (a + b + c) = 20 and (a² + b² + c²) = 200, find the value of (a − b)² + (b − c)² + (c − a)².",
    "options": [
      "300",
      "-200",
      "200",
      "123"
    ],
    "correct": 2,
    "answer": "200",
    "solution": "(a + b + c)² = a² + b² + c² + 2(ab + bc + ca)\n400 = 200 + 2(ab + bc + ca), so ab + bc + ca = 100\nRequired = 2(a² + b² + c²) − 2(ab + bc + ca) = 400 − 200 = 200",
    "exam": "CPO - 10 Dec 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 736,
    "question": "If 4^(x + 2) + 7 = 1031 then find the value of x.",
    "options": [
      "2",
      "3",
      "7",
      "5"
    ],
    "correct": 1,
    "answer": "3",
    "solution": "4^(x + 2) = 1031 − 7 = 1024 = 4^5\nx + 2 = 5, so x = 3",
    "exam": "CPO - 10 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 737,
    "question": "If a + b = 7, what is the value of a³ + b³ + 21ab?",
    "options": [
      "231",
      "443",
      "121",
      "343"
    ],
    "correct": 3,
    "answer": "343",
    "solution": "(a + b)³ = a³ + b³ + 3ab(a + b) = a³ + b³ + 21ab\nSo the value = 7³ = 343",
    "exam": "CPO - 10 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 738,
    "question": "Which pair of numbers has a sum of 13 and whose squares differ by 65?",
    "options": [
      "6 and 7",
      "5 and 8",
      "4 and 9",
      "3 and 10"
    ],
    "correct": 2,
    "answer": "4 and 9",
    "solution": "x² − y² = (x + y)(x − y) = 65\nx − y = 65 ÷ 13 = 5\nx + y = 13, so x = 9 and y = 4",
    "exam": "CPO - 10 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 739,
    "question": "X + Y = 20 and XY = 120. What is the value of X² + Y²?",
    "options": [
      "160",
      "120",
      "200",
      "221"
    ],
    "correct": 0,
    "answer": "160",
    "solution": "X² + Y² = (X + Y)² − 2XY\n= 400 − 240 = 160",
    "exam": "CPO - 11 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 740,
    "question": "What is the area of a rectangle if length = 4a²b and breadth = 5ab³?",
    "options": [
      "15b³b⁴",
      "15a²b⁴",
      "20a³b⁴",
      "10a³b⁴"
    ],
    "correct": 2,
    "answer": "20a³b⁴",
    "solution": "Area = 4a²b × 5ab³\n= 20a³b⁴",
    "exam": "CPO - 11 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 741,
    "question": "If the square root of a number is 0.25 times the number itself, find the number.",
    "options": [
      "4",
      "16",
      "25",
      "36"
    ],
    "correct": 1,
    "answer": "16",
    "solution": "√n = n/4\nSquaring: n = n²/16 → n = 16",
    "exam": "CPO - 11 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 742,
    "question": "If a + b + c = 15, ab + bc + ca = 48 and abc = 16, then find the value of a³ + b³ + c³.",
    "options": [
      "1212",
      "1263",
      "1321",
      "1441"
    ],
    "correct": 1,
    "answer": "1263",
    "solution": "a² + b² + c² = 15² − 2×48 = 129\na³ + b³ + c³ − 3abc = (a + b + c)(a² + b² + c² − ab − bc − ca)\n= 15 × (129 − 48) = 1215\na³ + b³ + c³ = 1215 + 48 = 1263",
    "exam": "CPO - 11 Dec 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 743,
    "question": "Expand: (5x − 3)² = ?",
    "options": [
      "25x² − 15x + 9",
      "25x² + 30x − 9",
      "25x² + 30x + 9",
      "25x² − 30x + 9"
    ],
    "correct": 3,
    "answer": "25x² − 30x + 9",
    "solution": "(a − b)² = a² − 2ab + b²\n(5x)² − 2(5x)(3) + 3² = 25x² − 30x + 9",
    "exam": "CPO - 11 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 744,
    "question": "The difference between the square of a number and the square of its half is 432. What is the number?",
    "options": [
      "18",
      "24",
      "36",
      "48"
    ],
    "correct": 1,
    "answer": "24",
    "solution": "x² − (x/2)² = 432\n3x²/4 = 432 → x² = 576\nx = 24",
    "exam": "CPO - 11 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 745,
    "question": "Simplify: (a + b)² − (a − b)²",
    "options": [
      "3ab",
      "ab",
      "2ab",
      "4ab"
    ],
    "correct": 3,
    "answer": "4ab",
    "solution": "(a + b)² = a² + 2ab + b²\n(a − b)² = a² − 2ab + b²\nDifference = 4ab",
    "exam": "CPO - 12 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 746,
    "question": "The value of (a − b)(a + b) + (b − c)(b + c) + (c − a)(c + a) is:",
    "options": [
      "2a − 3b",
      "a − c",
      "0",
      "a − b"
    ],
    "correct": 2,
    "answer": "0",
    "solution": "Each product is a difference of squares\n(a² − b²) + (b² − c²) + (c² − a²) = 0",
    "exam": "CPO - 12 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 747,
    "question": "The product of 5xy²z and 7xz² is:",
    "options": [
      "12xyz",
      "35x²z³",
      "32x²y²z³",
      "35x²y²z³"
    ],
    "correct": 3,
    "answer": "35x²y²z³",
    "solution": "Multiply the numbers: 5 × 7 = 35\nAdd powers: x·x = x², y² stays, z·z² = z³\nProduct = 35x²y²z³",
    "exam": "CPO - 12 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 748,
    "question": "If we multiply (−6ab) and (11ab²c), then we get:",
    "options": [
      "66a²b³c",
      "−66a²b³c",
      "−11a²b³c",
      "−66abc"
    ],
    "correct": 1,
    "answer": "−66a²b³c",
    "solution": "−6 × 11 = −66\na·a = a², b·b² = b³, c stays\nProduct = −66a²b³c",
    "exam": "CPO - 12 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 749,
    "question": "Expand: (3x − 7)² = ?",
    "options": [
      "9x² + 42x + 49",
      "9x² − 42x + 49",
      "x² − 42x + 49",
      "9x² − 21x + 49"
    ],
    "correct": 1,
    "answer": "9x² − 42x + 49",
    "solution": "(a − b)² = a² − 2ab + b²\n(3x)² − 2(3x)(7) + 7² = 9x² − 42x + 49",
    "exam": "CPO - 9 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 750,
    "question": "If x : y = 3 : 2, then find the value of (2x + 5y)/(3x + 7y).",
    "options": [
      "13",
      "14/25",
      "17/24",
      "16/23"
    ],
    "correct": 3,
    "answer": "16/23",
    "solution": "Take x = 3, y = 2.\n(2×3 + 5×2)/(3×3 + 7×2) = 16/23",
    "exam": "CPO - 9 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 751,
    "question": "If the square root of a number is subtracted from the number, the result is 272. What is the number?",
    "options": [
      "289",
      "324",
      "361",
      "400"
    ],
    "correct": 0,
    "answer": "289",
    "solution": "Let √x = t: t² − t = 272\nt² − t − 272 = 0 → (t − 17)(t + 16) = 0 → t = 17\nx = 289",
    "exam": "CPO - 9 Dec 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 752,
    "question": "Expand: (2x − 3)²",
    "options": [
      "4x² + 12x + 9",
      "4x² − 12x + 9",
      "4x² − 14x + 10",
      "4x² + 10x + 9"
    ],
    "correct": 1,
    "answer": "4x² − 12x + 9",
    "solution": "(a − b)² = a² − 2ab + b²\n= 4x² − 12x + 9",
    "exam": "CPO - 9 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 753,
    "question": "55³ + 17³ − 72³ + 201960 is equal to:",
    "options": [
      "0",
      "1",
      "2",
      "3"
    ],
    "correct": 0,
    "answer": "0",
    "solution": "55 + 17 + (−72) = 0, so a³ + b³ + c³ = 3abc\n3 × 55 × 17 × (−72) = −201960\n−201960 + 201960 = 0",
    "exam": "CPO - 9 Dec 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 754,
    "question": "2[(412)² + (188)²] − (412 − 188)² = ?",
    "options": [
      "320000",
      "360000",
      "420000",
      "480000"
    ],
    "correct": 1,
    "answer": "360000",
    "solution": "2(a² + b²) − (a − b)² = (a + b)²\n= (412 + 188)² = 600² = 360000",
    "exam": "GD Con - 19 May 2026 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 755,
    "question": "The sum of a number and its positive square root is 30. What is the value of the number?",
    "options": [
      "25",
      "16",
      "20",
      "22"
    ],
    "correct": 0,
    "answer": "25",
    "solution": "Let the number be x², so x² + x = 30\n(x + 6)(x − 5) = 0, so x = 5\nNumber = 25",
    "exam": "GD Con - 26 May 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 756,
    "question": "If √18.49 + √(29 + x²) = 19.3, then what is the value of x?",
    "options": [
      "14",
      "12",
      "15",
      "11"
    ],
    "correct": 0,
    "answer": "14",
    "solution": "√18.49 = 4.3\n√(29 + x²) = 19.3 − 4.3 = 15\n29 + x² = 225, x² = 196\nx = 14",
    "exam": "GD Con - 26 May 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 757,
    "question": "√((36 + 29)² − 4 × 36 × 29) = ?",
    "options": [
      "8",
      "7",
      "10",
      "12"
    ],
    "correct": 1,
    "answer": "7",
    "solution": "(a + b)² − 4ab = (a − b)²\nSo the value = √(36 − 29)² = 36 − 29 = 7",
    "exam": "GD Con - 28 Apr 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 758,
    "question": "[(20.8 + 1.2)² − (20.8 − 1.2)²] / (20.8 × 1.2) = ?",
    "options": [
      "4",
      "3",
      "5",
      "1"
    ],
    "correct": 0,
    "answer": "4",
    "solution": "(a + b)² − (a − b)² = 4ab\nSo the expression = 4ab ÷ ab = 4",
    "exam": "GD Con - 28 Apr 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 759,
    "question": "(81.58)² − (29.42)² = ?",
    "options": [
      "5789.67",
      "5789.76",
      "5798.76",
      "5989.76"
    ],
    "correct": 1,
    "answer": "5789.76",
    "solution": "a² − b² = (a − b)(a + b)\n= (81.58 − 29.42)(81.58 + 29.42) = 52.16 × 111\n= 5789.76",
    "exam": "GD Con - 28 Apr 2026 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 760,
    "question": "(320 × 320 + 180 × 180 + 2 × 320 × 180) = ?",
    "options": [
      "250000",
      "300000",
      "200000",
      "270000"
    ],
    "correct": 0,
    "answer": "250000",
    "solution": "a² + b² + 2ab = (a + b)²\n= (320 + 180)² = 500² = 250000",
    "exam": "GD Con - 28 Apr 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 761,
    "question": "45³ − 30³ − 3 × 45 × 30 × 15 = ?",
    "options": [
      "3475",
      "3375",
      "3745",
      "3735"
    ],
    "correct": 1,
    "answer": "3375",
    "solution": "Here 15 = 45 − 30, so the expression is a³ − b³ − 3ab(a − b) with a = 45, b = 30\nThis equals (a − b)³ = 15³\n= 3375",
    "exam": "GD Con - 29 Apr 2026 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 762,
    "question": "Evaluate: [(a + b)^5 − (a − b)^3] ÷ (4ab) for a = 2, b = 5",
    "options": [
      "400.25",
      "425.20",
      "420.85",
      "485.20"
    ],
    "correct": 2,
    "answer": "420.85",
    "solution": "(a + b)^5 = 7^5 = 16807\n(a − b)³ = (−3)³ = −27\n16807 − (−27) = 16834\n4ab = 40, so 16834 ÷ 40 = 420.85",
    "exam": "GD Con - 29 May 2026 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 763,
    "question": "If x = (3 + √8)/(3 − √8), y = (3 − √8)/(3 + √8), then what is the value of x² + y²?",
    "options": [
      "1015",
      "1054",
      "1154",
      "1254"
    ],
    "correct": 2,
    "answer": "1154",
    "solution": "(3 + √8)(3 − √8) = 9 − 8 = 1\nx = (3 + √8)² = 17 + 6√8, y = 17 − 6√8\nx + y = 34, xy = 1\nx² + y² = 34² − 2 = 1156 − 2 = 1154",
    "exam": "GD Con - 29 May 2026 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 764,
    "question": "The sum of a number and its positive square root is 56. What is the value of square of the number?",
    "options": [
      "2390",
      "2445",
      "2401",
      "2409"
    ],
    "correct": 2,
    "answer": "2401",
    "solution": "Let √x = t: t² + t = 56 → (t + 8)(t − 7) = 0 → t = 7\nNumber = 49, its square = 2401",
    "exam": "GD Con - 29 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 765,
    "question": "(2.5)² × 2.5 − 3 × 0.5 × (2.5)² + 3 × 2.5 × (0.5)² − (0.5)³ = ?",
    "options": [
      "8.0",
      "9.5",
      "9.0",
      "10.125"
    ],
    "correct": 0,
    "answer": "8.0",
    "solution": "This is a³ − 3a²b + 3ab² − b³ = (a − b)³ with a = 2.5, b = 0.5\n(2.5 − 0.5)³ = 2³ = 8",
    "exam": "GD Con - 30 Apr 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 766,
    "question": "(4.2)² × 4.2 − 3 × 0.2 × (4.2)² + 3 × 4.2 × (0.2)² − (0.2)³ = ?",
    "options": [
      "64",
      "60.5",
      "64.8",
      "64.5"
    ],
    "correct": 0,
    "answer": "64",
    "solution": "This is a³ − 3a²b + 3ab² − b³ = (a − b)³ with a = 4.2, b = 0.2\n(4.2 − 0.2)³ = 4³ = 64",
    "exam": "GD Con - 6 May 2026 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 767,
    "question": "(5 + √3)² + (5 − √3)² − 40 = ?",
    "options": [
      "10",
      "12",
      "14",
      "16"
    ],
    "correct": 3,
    "answer": "16",
    "solution": "(a + b)² + (a − b)² = 2(a² + b²)\n= 2(25 + 3) = 56\n56 − 40 = 16",
    "exam": "GD Con - 6 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 768,
    "question": "[(4.2 + 3.8)² + (4.2 − 3.8)²] / (4.2 × 4.2 + 3.8 × 3.8) = ?",
    "options": [
      "1.7",
      "2",
      "2.3",
      "3"
    ],
    "correct": 1,
    "answer": "2",
    "solution": "(a + b)² + (a − b)² = 2(a² + b²)\nSo the value = 2(a² + b²)/(a² + b²) = 2",
    "exam": "GD Con - 9 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 769,
    "question": "(1 + √5)² − (1 − √5)² − 14√5 = ?",
    "options": [
      "0",
      "8√5",
      "−8√5",
      "−10√5"
    ],
    "correct": 3,
    "answer": "−10√5",
    "solution": "(a + b)² − (a − b)² = 4ab = 4√5\n4√5 − 14√5 = −10√5",
    "exam": "GD Con - 9 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 770,
    "question": "The sum of a positive number and its cube is 68. What is the value of the number?",
    "options": [
      "3",
      "4",
      "6",
      "7"
    ],
    "correct": 1,
    "answer": "4",
    "solution": "x + x³ = 68\nTry x = 4: 4 + 64 = 68",
    "exam": "MTS - 10 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 771,
    "question": "√[(46 + 38)² − 4 × 46 × 38] = ?",
    "options": [
      "10",
      "8",
      "6",
      "12"
    ],
    "correct": 1,
    "answer": "8",
    "solution": "(a + b)² − 4ab = (a − b)²\n√(46 − 38)² = 8",
    "exam": "MTS - 10 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 772,
    "question": "If the square of a number is increased by 56, the result is 225. Find the number.",
    "options": [
      "14",
      "22",
      "8",
      "13"
    ],
    "correct": 3,
    "answer": "13",
    "solution": "x² + 56 = 225\nx² = 169, x = 13",
    "exam": "MTS - 10 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 773,
    "question": "If (2 + 5√3)² = 79 + K√3, then what is the value of K?",
    "options": [
      "10",
      "25",
      "20",
      "30"
    ],
    "correct": 2,
    "answer": "20",
    "solution": "(2 + 5√3)² = 4 + 75 + 2 × 2 × 5√3\n= 79 + 20√3\nSo K = 20",
    "exam": "MTS - 10 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 774,
    "question": "If (9x − 3y) = 96 and 4x : 3y = 20 : 21, then find the value of (2x² + 3y²).",
    "options": [
      "2756",
      "3341",
      "3152",
      "2280"
    ],
    "correct": 2,
    "answer": "3152",
    "solution": "4x/3y = 20/21 gives x : y = 5 : 7\nLet x = 5k, y = 7k: 45k − 21k = 24k = 96, k = 4\nx = 20, y = 28\n2(400) + 3(784) = 800 + 2352 = 3152",
    "exam": "MTS - 11 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 775,
    "question": "14² + 16² + 24² + 2(14 × 16 + 16 × 24 + 24 × 14) = ?",
    "options": [
      "3000",
      "2916",
      "3200",
      "2600"
    ],
    "correct": 1,
    "answer": "2916",
    "solution": "a² + b² + c² + 2(ab + bc + ca) = (a + b + c)²\n(14 + 16 + 24)² = 54² = 2916",
    "exam": "MTS - 11 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 776,
    "question": "If a = 3 + √2, b = 3 − √2, then what is the value of a² + b²?",
    "options": [
      "24",
      "22",
      "21",
      "20"
    ],
    "correct": 1,
    "answer": "22",
    "solution": "a + b = 6, ab = 9 − 2 = 7\na² + b² = (a + b)² − 2ab = 36 − 14 = 22",
    "exam": "MTS - 11 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 777,
    "question": "The difference of squares of two consecutive odd numbers is 56. What is the sum of the two numbers?",
    "options": [
      "22",
      "20",
      "18",
      "28"
    ],
    "correct": 3,
    "answer": "28",
    "solution": "a² − b² = (a − b)(a + b) and a − b = 2\n2(a + b) = 56 → a + b = 28",
    "exam": "MTS - 12 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 778,
    "question": "If 2x − 1/(2x) = 10/3 and x > 1, then find the value of x² + 1/(16x²).",
    "options": [
      "125/18",
      "59/18",
      "118/9",
      "35/9"
    ],
    "correct": 1,
    "answer": "59/18",
    "solution": "Let y = 2x, so y − 1/y = 10/3\ny² + 1/y² = (10/3)² + 2 = 100/9 + 18/9 = 118/9\nx² + 1/(16x²) = y²/4 + 1/(4y²) = (y² + 1/y²)/4\n= 118/36 = 59/18",
    "exam": "MTS - 12 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 779,
    "question": "If x² − y² = 255 and x + y = 17, then find x − y.",
    "options": [
      "12",
      "15",
      "10",
      "8"
    ],
    "correct": 1,
    "answer": "15",
    "solution": "x² − y² = (x + y)(x − y)\n255 = 17 × (x − y)\nx − y = 255 ÷ 17 = 15",
    "exam": "MTS - 12 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 780,
    "question": "2[(620)² + (580)²] − (620 + 580)² = ?",
    "options": [
      "2400",
      "1200",
      "1400",
      "1600"
    ],
    "correct": 3,
    "answer": "1600",
    "solution": "2(a² + b²) − (a + b)² = a² + b² − 2ab = (a − b)²\n= (620 − 580)² = 40² = 1600",
    "exam": "MTS - 12 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 781,
    "question": "If a = 7 + √2, b = 7 − √2, then what is the value of a² + b²?",
    "options": [
      "104",
      "100",
      "102",
      "98"
    ],
    "correct": 2,
    "answer": "102",
    "solution": "a² + b² = 2(7² + (√2)²).\n= 2(49 + 2) = 102.",
    "exam": "MTS - 12 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 782,
    "question": "If a = 5 + √6, b = 5 − √6, then what is the value of a² + b²?",
    "options": [
      "64",
      "60",
      "62",
      "58"
    ],
    "correct": 2,
    "answer": "62",
    "solution": "a² + b² = 2(5² + (√6)²).\n= 2(25 + 6) = 62.",
    "exam": "MTS - 13 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 783,
    "question": "[27(1.33)³ − 1] / [(3.99)² + 4.99] = ?",
    "options": [
      "3.5",
      "2.99",
      "4.2",
      "3.99"
    ],
    "correct": 1,
    "answer": "2.99",
    "solution": "27(1.33)³ = (3.99)³. Let a = 3.99.\nNumerator = a³ − 1 = (a − 1)(a² + a + 1) = 2.99 × (3.99² + 4.99).\nDividing by (3.99² + 4.99) leaves 2.99.",
    "exam": "MTS - 4 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 784,
    "question": "The sum of squares of two consecutive natural numbers is 313. What is the larger of the two numbers?",
    "options": [
      "13",
      "12",
      "9",
      "11"
    ],
    "correct": 0,
    "answer": "13",
    "solution": "n² + (n + 1)² = 313\n2n² + 2n − 312 = 0, so n² + n − 156 = 0\nn = 12, numbers are 12 and 13\nLarger = 13",
    "exam": "MTS - 6 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 785,
    "question": "The sum of a positive number and its square is 90. What is the value of the number?",
    "options": [
      "7",
      "8",
      "9",
      "6"
    ],
    "correct": 2,
    "answer": "9",
    "solution": "x + x² = 90, so x² + x − 90 = 0\n(x + 10)(x − 9) = 0\nPositive value: x = 9",
    "exam": "MTS - 9 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 786,
    "question": "Find the value of (49² − 42²) ÷ 7.",
    "options": [
      "54",
      "80",
      "91",
      "12"
    ],
    "correct": 2,
    "answer": "91",
    "solution": "49² − 42² = (49 − 42)(49 + 42) = 7 × 91\n(7 × 91) ÷ 7 = 91",
    "exam": "MTS - 9 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 787,
    "question": "If a = 4 + √7, b = 4 − √7, then what is the value of a² + b²?",
    "options": [
      "48",
      "46",
      "50",
      "44"
    ],
    "correct": 1,
    "answer": "46",
    "solution": "a² + b² = (4 + √7)² + (4 − √7)²\n= 2(4² + (√7)²) = 2(16 + 7)\n= 46",
    "exam": "MTS - 9 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  }
];

export const easyMcqQuestions = [];

export const mcqQuestions = [];
