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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Hard"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Hard"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Hard"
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
    "difficulty": "Medium"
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
    "difficulty": "Hard"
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
    "difficulty": "Hard"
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
    "difficulty": "Hard"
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
    "difficulty": "Hard"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Hard"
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
    "difficulty": "Hard"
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
    "difficulty": "Medium"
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
    "difficulty": "Hard"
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
    "difficulty": "Hard"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Hard"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Hard"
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
    "difficulty": "Easy"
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
    "difficulty": "Hard"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Hard"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Hard"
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
  }
];

export const easyMcqQuestions = [];

export const mcqQuestions = [];
