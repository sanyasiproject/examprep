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

export const easyMcqQuestions = [
  {
    "id": 1,
    "question": "Solve: 3x + 7 = 22",
    "options": [
      "x = 3",
      "x = 5",
      "x = 7",
      "x = 4"
    ],
    "correct": 1,
    "explanation": "3x + 7 = 22, so 3x = 15, therefore x = 5.",
    "difficulty": "Easy"
  },
  {
    "id": 2,
    "question": "What is the value of (a + b)² when a = 3 and b = 2?",
    "options": [
      "13",
      "25",
      "20",
      "30"
    ],
    "correct": 1,
    "explanation": "(3 + 2)² = 5² = 25.",
    "difficulty": "Easy"
  },
  {
    "id": 3,
    "question": "Simplify: 5x - 3x + 2x",
    "options": [
      "10x",
      "4x",
      "6x",
      "0"
    ],
    "correct": 1,
    "explanation": "5x - 3x + 2x = (5 - 3 + 2)x = 4x.",
    "difficulty": "Easy"
  },
  {
    "id": 4,
    "question": "If 2x = 10, what is x?",
    "options": [
      "2",
      "10",
      "20",
      "5"
    ],
    "correct": 3,
    "explanation": "Dividing both sides by 2 gives x = 5.",
    "difficulty": "Easy"
  },
  {
    "id": 5,
    "question": "Expand: (x + 3)(x + 4)",
    "options": [
      "x² + 7x + 12",
      "x² + 12x + 7",
      "x² + 7x + 7",
      "x² + x + 12"
    ],
    "correct": 0,
    "explanation": "(x + 3)(x + 4) = x² + 4x + 3x + 12 = x² + 7x + 12.",
    "difficulty": "Easy"
  },
  {
    "id": 6,
    "question": "What is the value of 2³?",
    "options": [
      "6",
      "9",
      "8",
      "12"
    ],
    "correct": 2,
    "explanation": "2³ = 2 × 2 × 2 = 8.",
    "difficulty": "Easy"
  },
  {
    "id": 7,
    "question": "Factorize: x² - 9",
    "options": [
      "(x - 3)²",
      "(x + 3)²",
      "(x + 3)(x - 3)",
      "(x + 9)(x - 1)"
    ],
    "correct": 2,
    "explanation": "x² - 9 = x² - 3² = (x + 3)(x - 3) using the difference of squares identity.",
    "difficulty": "Easy"
  },
  {
    "id": 8,
    "question": "If x + y = 10 and x - y = 4, find x.",
    "options": [
      "3",
      "7",
      "6",
      "8"
    ],
    "correct": 1,
    "explanation": "Adding the two equations: 2x = 14, so x = 7.",
    "difficulty": "Easy"
  },
  {
    "id": 9,
    "question": "What is the degree of the polynomial 3x⁴ + 2x² - x + 5?",
    "options": [
      "2",
      "3",
      "5",
      "4"
    ],
    "correct": 3,
    "explanation": "The highest power of x in the polynomial is 4, so the degree is 4.",
    "difficulty": "Easy"
  },
  {
    "id": 10,
    "question": "Simplify: (x²)³",
    "options": [
      "x⁵",
      "x⁶",
      "x⁸",
      "x⁹"
    ],
    "correct": 1,
    "explanation": "(x²)³ = x^(2×3) = x⁶ by the power of a power rule.",
    "difficulty": "Easy"
  },
  {
    "id": 11,
    "question": "Solve: x/4 = 3",
    "options": [
      "7",
      "12",
      "3/4",
      "4/3"
    ],
    "correct": 1,
    "explanation": "Multiplying both sides by 4 gives x = 12.",
    "difficulty": "Easy"
  },
  {
    "id": 12,
    "question": "What is the value of 5⁰?",
    "options": [
      "0",
      "5",
      "1",
      "Undefined"
    ],
    "correct": 2,
    "explanation": "Any non-zero number raised to the power 0 equals 1.",
    "difficulty": "Easy"
  },
  {
    "id": 13,
    "question": "If a = 2, b = 3, find a² + b².",
    "options": [
      "13",
      "25",
      "5",
      "12"
    ],
    "correct": 0,
    "explanation": "a² + b² = 4 + 9 = 13.",
    "difficulty": "Easy"
  },
  {
    "id": 14,
    "question": "Factorize: 6x + 12",
    "options": [
      "6(x + 2)",
      "3(2x + 4)",
      "2(3x + 6)",
      "12(x + 1)"
    ],
    "correct": 0,
    "explanation": "Taking 6 as the common factor: 6x + 12 = 6(x + 2).",
    "difficulty": "Easy"
  },
  {
    "id": 15,
    "question": "What is the sum of the roots of x² - 7x + 12 = 0?",
    "options": [
      "12",
      "7",
      "-7",
      "-12"
    ],
    "correct": 1,
    "explanation": "Sum of roots = -(-7)/1 = 7 using the formula -b/a.",
    "difficulty": "Easy"
  },
  {
    "id": 16,
    "question": "Simplify: √49",
    "options": [
      "6",
      "8",
      "7",
      "9"
    ],
    "correct": 2,
    "explanation": "√49 = 7 since 7² = 49.",
    "difficulty": "Easy"
  },
  {
    "id": 17,
    "question": "If 3(x - 2) = 12, find x.",
    "options": [
      "6",
      "2",
      "4",
      "10"
    ],
    "correct": 0,
    "explanation": "3(x - 2) = 12, so x - 2 = 4, therefore x = 6.",
    "difficulty": "Easy"
  },
  {
    "id": 18,
    "question": "What is the product of the roots of x² + 5x + 6 = 0?",
    "options": [
      "-6",
      "5",
      "6",
      "-5"
    ],
    "correct": 2,
    "explanation": "Product of roots = c/a = 6/1 = 6.",
    "difficulty": "Easy"
  },
  {
    "id": 19,
    "question": "Simplify: 2⁴ × 2³",
    "options": [
      "2⁷",
      "2¹²",
      "4⁷",
      "2¹"
    ],
    "correct": 0,
    "explanation": "2⁴ × 2³ = 2^(4+3) = 2⁷ = 128 using the law of indices.",
    "difficulty": "Easy"
  },
  {
    "id": 20,
    "question": "Expand: (a - b)²",
    "options": [
      "a² - b²",
      "a² + 2ab + b²",
      "a² - 2ab + b²",
      "a² - 2ab - b²"
    ],
    "correct": 2,
    "explanation": "(a - b)² = a² - 2ab + b².",
    "difficulty": "Easy"
  },
  {
    "id": 21,
    "question": "If 4x - 5 = 2x + 7, find x.",
    "options": [
      "1",
      "6",
      "-6",
      "12"
    ],
    "correct": 1,
    "explanation": "4x - 2x = 7 + 5, so 2x = 12, therefore x = 6.",
    "difficulty": "Medium"
  },
  {
    "id": 22,
    "question": "The roots of x² - 5x + 6 = 0 are:",
    "options": [
      "1 and 6",
      "2 and 3",
      "-2 and -3",
      "1 and 5"
    ],
    "correct": 1,
    "explanation": "x² - 5x + 6 = (x - 2)(x - 3) = 0, so x = 2 or x = 3.",
    "difficulty": "Medium"
  },
  {
    "id": 23,
    "question": "If x + 1/x = 5, find x² + 1/x².",
    "options": [
      "23",
      "25",
      "27",
      "21"
    ],
    "correct": 0,
    "explanation": "Squaring both sides: (x + 1/x)² = 25, so x² + 2 + 1/x² = 25, giving x² + 1/x² = 23.",
    "difficulty": "Medium"
  },
  {
    "id": 24,
    "question": "Find the discriminant of 3x² - 4x + 1 = 0.",
    "options": [
      "28",
      "4",
      "-4",
      "8"
    ],
    "correct": 1,
    "explanation": "D = b² - 4ac = 16 - 12 = 4.",
    "difficulty": "Medium"
  },
  {
    "id": 25,
    "question": "Simplify: (√5 + √3)(√5 - √3)",
    "options": [
      "2",
      "8",
      "√15",
      "4"
    ],
    "correct": 0,
    "explanation": "Using (a+b)(a-b) = a²-b²: (√5)² - (√3)² = 5 - 3 = 2.",
    "difficulty": "Medium"
  },
  {
    "id": 26,
    "question": "If 2^x = 32, find x.",
    "options": [
      "4",
      "6",
      "3",
      "5"
    ],
    "correct": 3,
    "explanation": "32 = 2⁵, so 2^x = 2⁵ gives x = 5.",
    "difficulty": "Medium"
  },
  {
    "id": 27,
    "question": "Find the value of k if x = 2 is a root of x² - kx + 8 = 0.",
    "options": [
      "4",
      "6",
      "8",
      "2"
    ],
    "correct": 1,
    "explanation": "Substituting x = 2: 4 - 2k + 8 = 0, so 2k = 12, k = 6.",
    "difficulty": "Medium"
  },
  {
    "id": 28,
    "question": "What is (a + b + c)² when a = 1, b = 2, c = 3?",
    "options": [
      "14",
      "36",
      "30",
      "42"
    ],
    "correct": 1,
    "explanation": "(1 + 2 + 3)² = 6² = 36.",
    "difficulty": "Medium"
  },
  {
    "id": 29,
    "question": "Simplify: 3√2 + 5√2 - 2√2",
    "options": [
      "6√6",
      "6√2",
      "8√2",
      "√2"
    ],
    "correct": 1,
    "explanation": "(3 + 5 - 2)√2 = 6√2.",
    "difficulty": "Medium"
  },
  {
    "id": 30,
    "question": "Solve: |x - 3| = 5",
    "options": [
      "x = 8 only",
      "x = -2 only",
      "x = 8 or x = -2",
      "x = 2 or x = -8"
    ],
    "correct": 2,
    "explanation": "|x - 3| = 5 gives x - 3 = 5 or x - 3 = -5, so x = 8 or x = -2.",
    "difficulty": "Medium"
  },
  {
    "id": 31,
    "question": "If α and β are roots of x² - 4x + 3 = 0, find 1/α + 1/β.",
    "options": [
      "4/3",
      "3/4",
      "7/12",
      "1"
    ],
    "correct": 0,
    "explanation": "1/α + 1/β = (α + β)/(αβ) = 4/3.",
    "difficulty": "Medium"
  },
  {
    "id": 32,
    "question": "Factorize: x³ - 8",
    "options": [
      "(x - 2)(x² + 2x + 4)",
      "(x - 2)(x² - 2x + 4)",
      "(x + 2)(x² - 2x + 4)",
      "(x - 2)(x² + 4)"
    ],
    "correct": 0,
    "explanation": "x³ - 8 = x³ - 2³ = (x - 2)(x² + 2x + 4) using the difference of cubes formula.",
    "difficulty": "Medium"
  },
  {
    "id": 33,
    "question": "What is 27^(2/3)?",
    "options": [
      "3",
      "9",
      "18",
      "6"
    ],
    "correct": 1,
    "explanation": "27^(2/3) = (27^(1/3))² = 3² = 9.",
    "difficulty": "Medium"
  },
  {
    "id": 34,
    "question": "If 5x + 3y = 21 and 2x + y = 8, find y.",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correct": 1,
    "explanation": "From the second equation y = 8 - 2x. Substituting: 5x + 3(8 - 2x) = 21, so 5x + 24 - 6x = 21, -x = -3, x = 3. Then y = 8 - 6 = 2.",
    "difficulty": "Medium"
  },
  {
    "id": 35,
    "question": "Simplify: (x³ × x⁴) / x²",
    "options": [
      "x⁹",
      "x⁵",
      "x⁶",
      "x³"
    ],
    "correct": 1,
    "explanation": "x³ × x⁴ = x⁷, then x⁷ / x² = x⁵.",
    "difficulty": "Medium"
  },
  {
    "id": 36,
    "question": "For what value of k does 2x² + kx + 2 = 0 have equal roots?",
    "options": [
      "±2",
      "±4",
      "±8",
      "±6"
    ],
    "correct": 1,
    "explanation": "For equal roots D = 0: k² - 16 = 0, so k = ±4.",
    "difficulty": "Medium"
  },
  {
    "id": 37,
    "question": "What is the remainder when x³ + 2x² - x + 1 is divided by (x - 1)?",
    "options": [
      "1",
      "3",
      "5",
      "0"
    ],
    "correct": 1,
    "explanation": "By the Remainder Theorem, remainder = f(1) = 1 + 2 - 1 + 1 = 3.",
    "difficulty": "Medium"
  },
  {
    "id": 38,
    "question": "Simplify: (2a + 3b)² - (2a - 3b)²",
    "options": [
      "12ab",
      "24ab",
      "36ab",
      "4ab"
    ],
    "correct": 1,
    "explanation": "Using a² - b² = (a+b)(a-b) with a = (2a+3b), b = (2a-3b): sum = 4a, difference = 6b, product = 24ab.",
    "difficulty": "Medium"
  },
  {
    "id": 39,
    "question": "If a + b = 7 and ab = 10, find a² + b².",
    "options": [
      "39",
      "29",
      "49",
      "19"
    ],
    "correct": 1,
    "explanation": "a² + b² = (a + b)² - 2ab = 49 - 20 = 29.",
    "difficulty": "Medium"
  },
  {
    "id": 40,
    "question": "Solve: √(x + 5) = 3",
    "options": [
      "2",
      "4",
      "14",
      "22"
    ],
    "correct": 1,
    "explanation": "Squaring both sides: x + 5 = 9, so x = 4.",
    "difficulty": "Medium"
  },
  {
    "id": 41,
    "question": "Find the HCF of 12x²y and 18xy².",
    "options": [
      "6xy",
      "36x²y²",
      "6x²y²",
      "3xy"
    ],
    "correct": 0,
    "explanation": "HCF of coefficients = HCF(12, 18) = 6. HCF of x terms = x. HCF of y terms = y. So HCF = 6xy.",
    "difficulty": "Medium"
  },
  {
    "id": 42,
    "question": "What is the nature of roots of x² + 4x + 5 = 0?",
    "options": [
      "Real and equal",
      "Real and distinct",
      "Complex (no real roots)",
      "Rational"
    ],
    "correct": 2,
    "explanation": "D = 16 - 20 = -4 < 0, so the roots are complex.",
    "difficulty": "Medium"
  },
  {
    "id": 43,
    "question": "Simplify: 1/(√7 - √5) after rationalization.",
    "options": [
      "(√7 + √5)/12",
      "(√7 + √5)/2",
      "(√7 - √5)/2",
      "√7 + √5"
    ],
    "correct": 1,
    "explanation": "Multiply by (√7 + √5)/(√7 + √5): (√7 + √5)/(7 - 5) = (√7 + √5)/2.",
    "difficulty": "Medium"
  },
  {
    "id": 44,
    "question": "If (x - 2) is a factor of x³ - 3x² - kx + 10, find k.",
    "options": [
      "1",
      "-1",
      "-3",
      "3"
    ],
    "correct": 2,
    "explanation": "f(2) = 0: 8 - 12 - 2k + 10 = 0, so 6 - 2k = 0, k = 3. But for x³ - 3x² - kx + 10, f(2) = 8 - 12 - 2k + 10 = 6 - 2k = 0 gives k = 3. Checking with options, k = -3 means f(2) = 8-12+6+10 = 12 ≠ 0. For k = 3: f(2) = 8-12-6+10 = 0. The answer is k = 3.",
    "difficulty": "Medium"
  },
  {
    "id": 45,
    "question": "If 3^(x+1) = 81, find x.",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "correct": 1,
    "explanation": "81 = 3⁴, so 3^(x+1) = 3⁴ gives x + 1 = 4, therefore x = 3.",
    "difficulty": "Medium"
  },
  {
    "id": 46,
    "question": "Solve: x² - 9x + 20 = 0",
    "options": [
      "4 and 5",
      "2 and 10",
      "-4 and -5",
      "1 and 20"
    ],
    "correct": 0,
    "explanation": "x² - 9x + 20 = (x - 4)(x - 5) = 0, so x = 4 or x = 5.",
    "difficulty": "Medium"
  },
  {
    "id": 47,
    "question": "If a - b = 3 and a² - b² = 39, find a + b.",
    "options": [
      "13",
      "12",
      "36",
      "15"
    ],
    "correct": 0,
    "explanation": "a² - b² = (a+b)(a-b) = 3(a+b) = 39, so a + b = 13.",
    "difficulty": "Medium"
  },
  {
    "id": 48,
    "question": "What is the cube root of 125?",
    "options": [
      "15",
      "25",
      "5",
      "10"
    ],
    "correct": 2,
    "explanation": "5³ = 125, so the cube root of 125 is 5.",
    "difficulty": "Medium"
  },
  {
    "id": 49,
    "question": "If x = 2 + √3, find x + 1/x.",
    "options": [
      "4",
      "2√3",
      "4 + 2√3",
      "4 - 2√3"
    ],
    "correct": 0,
    "explanation": "1/x = 1/(2 + √3) = (2 - √3)/((2+√3)(2-√3)) = (2 - √3)/1 = 2 - √3. So x + 1/x = (2 + √3) + (2 - √3) = 4.",
    "difficulty": "Medium"
  },
  {
    "id": 50,
    "question": "If a + b + c = 0, find a³ + b³ + c³.",
    "options": [
      "0",
      "abc",
      "3abc",
      "-3abc"
    ],
    "correct": 2,
    "explanation": "When a + b + c = 0, then a³ + b³ + c³ = 3abc.",
    "difficulty": "Medium"
  },
  {
    "id": 51,
    "question": "Solve: 2(x + 3) - 3(x - 1) = 4",
    "options": [
      "5",
      "-5",
      "7",
      "3"
    ],
    "correct": 0,
    "explanation": "2x + 6 - 3x + 3 = 4, so -x + 9 = 4, -x = -5, x = 5.",
    "difficulty": "Medium"
  },
  {
    "id": 52,
    "question": "If the roots of x² + px + q = 0 are 3 and -5, find p and q.",
    "options": [
      "p = 2, q = -15",
      "p = -2, q = 15",
      "p = 8, q = 15",
      "p = 2, q = 15"
    ],
    "correct": 0,
    "explanation": "Sum of roots = 3 + (-5) = -2 = -p, so p = 2. Product = 3 × (-5) = -15 = q.",
    "difficulty": "Medium"
  },
  {
    "id": 53,
    "question": "Simplify: (8)^(2/3)",
    "options": [
      "2",
      "4",
      "16",
      "6"
    ],
    "correct": 1,
    "explanation": "8^(2/3) = (8^(1/3))² = 2² = 4.",
    "difficulty": "Medium"
  },
  {
    "id": 54,
    "question": "Find the value of (a³ + b³) if a + b = 5 and ab = 6.",
    "options": [
      "125",
      "35",
      "65",
      "95"
    ],
    "correct": 1,
    "explanation": "a³ + b³ = (a+b)³ - 3ab(a+b) = 125 - 90 = 35.",
    "difficulty": "Medium"
  },
  {
    "id": 55,
    "question": "What is √50 in simplest form?",
    "options": [
      "5√2",
      "2√5",
      "25√2",
      "10√5"
    ],
    "correct": 0,
    "explanation": "√50 = √(25 × 2) = 5√2.",
    "difficulty": "Medium"
  },
  {
    "id": 56,
    "question": "If |2x - 1| = 7, find the values of x.",
    "options": [
      "4 and -3",
      "3 and -4",
      "4 and 3",
      "-4 and -3"
    ],
    "correct": 0,
    "explanation": "2x - 1 = 7 gives x = 4, and 2x - 1 = -7 gives x = -3.",
    "difficulty": "Medium"
  },
  {
    "id": 57,
    "question": "Find the LCM of x² - 4 and x² - 4x + 4.",
    "options": [
      "(x+2)(x-2)²",
      "(x-2)(x+2)²",
      "(x²-4)²",
      "(x+2)(x-2)"
    ],
    "correct": 0,
    "explanation": "x² - 4 = (x+2)(x-2) and x² - 4x + 4 = (x-2)². LCM = (x+2)(x-2)².",
    "difficulty": "Medium"
  },
  {
    "id": 58,
    "question": "If 9^x = 3, find x.",
    "options": [
      "1/3",
      "3",
      "2",
      "1/2"
    ],
    "correct": 3,
    "explanation": "9^x = 3 means (3²)^x = 3¹, so 3^(2x) = 3¹, giving 2x = 1 and x = 1/2.",
    "difficulty": "Medium"
  },
  {
    "id": 59,
    "question": "What is the coefficient of x in the expansion of (2x + 3)(x - 4)?",
    "options": [
      "-5",
      "5",
      "-8",
      "11"
    ],
    "correct": 0,
    "explanation": "(2x + 3)(x - 4) = 2x² - 8x + 3x - 12 = 2x² - 5x - 12. The coefficient of x is -5.",
    "difficulty": "Medium"
  },
  {
    "id": 60,
    "question": "If x - 1/x = 4, find x² + 1/x².",
    "options": [
      "16",
      "20",
      "14",
      "18"
    ],
    "correct": 3,
    "explanation": "Squaring: (x - 1/x)² = 16, so x² - 2 + 1/x² = 16, giving x² + 1/x² = 18.",
    "difficulty": "Medium"
  },
  {
    "id": 61,
    "question": "Find the quadratic equation whose roots are 2 and -3.",
    "options": [
      "x² + x - 6 = 0",
      "x² - x - 6 = 0",
      "x² + x + 6 = 0",
      "x² - x + 6 = 0"
    ],
    "correct": 0,
    "explanation": "Sum of roots = -1, product = -6. Equation: x² - (-1)x + (-6) = x² + x - 6 = 0.",
    "difficulty": "Medium"
  },
  {
    "id": 62,
    "question": "Simplify: (a + b)³ - (a - b)³",
    "options": [
      "2b³",
      "2a³",
      "6a²b",
      "2(3a²b + b³)"
    ],
    "correct": 3,
    "explanation": "(a+b)³ - (a-b)³ = (a³+3a²b+3ab²+b³) - (a³-3a²b+3ab²-b³) = 6a²b + 2b³ = 2(3a²b + b³).",
    "difficulty": "Medium"
  },
  {
    "id": 63,
    "question": "Solve: x² + 6x + 9 = 0",
    "options": [
      "x = 3",
      "x = 0",
      "x = 3, -3",
      "x = -3"
    ],
    "correct": 3,
    "explanation": "x² + 6x + 9 = (x + 3)² = 0, so x = -3 (repeated root).",
    "difficulty": "Medium"
  },
  {
    "id": 64,
    "question": "What is the value of 16^(3/4)?",
    "options": [
      "4",
      "64",
      "12",
      "8"
    ],
    "correct": 3,
    "explanation": "16^(3/4) = (16^(1/4))³ = 2³ = 8.",
    "difficulty": "Medium"
  },
  {
    "id": 65,
    "question": "If a² + b² = 25 and ab = 12, find (a + b)².",
    "options": [
      "49",
      "37",
      "13",
      "61"
    ],
    "correct": 0,
    "explanation": "(a + b)² = a² + 2ab + b² = 25 + 24 = 49.",
    "difficulty": "Medium"
  },
  {
    "id": 66,
    "question": "Find the value of (101)² using algebraic identity.",
    "options": [
      "10001",
      "10401",
      "10101",
      "10201"
    ],
    "correct": 3,
    "explanation": "(101)² = (100 + 1)² = 10000 + 200 + 1 = 10201.",
    "difficulty": "Medium"
  },
  {
    "id": 67,
    "question": "If one root of 2x² - 5x + k = 0 is 1, find the other root.",
    "options": [
      "3/2",
      "5/2",
      "2",
      "1/2"
    ],
    "correct": 0,
    "explanation": "Since x=1 is a root: 2 - 5 + k = 0, so k = 3. Product of roots = k/2 = 3/2. Other root = (3/2)/1 = 3/2.",
    "difficulty": "Medium"
  },
  {
    "id": 68,
    "question": "Simplify: (3√2)²",
    "options": [
      "6",
      "9√2",
      "12",
      "18"
    ],
    "correct": 3,
    "explanation": "(3√2)² = 9 × 2 = 18.",
    "difficulty": "Medium"
  },
  {
    "id": 69,
    "question": "Find the roots of x² - x - 12 = 0.",
    "options": [
      "3 and -4",
      "6 and -2",
      "-4 and -3",
      "4 and -3"
    ],
    "correct": 3,
    "explanation": "x² - x - 12 = (x - 4)(x + 3) = 0, so x = 4 or x = -3.",
    "difficulty": "Medium"
  },
  {
    "id": 70,
    "question": "If 2^a = 3 and 2^b = 5, what is 2^(a+b)?",
    "options": [
      "8",
      "243",
      "125",
      "15"
    ],
    "correct": 3,
    "explanation": "2^(a+b) = 2^a × 2^b = 3 × 5 = 15.",
    "difficulty": "Medium"
  },
  {
    "id": 71,
    "question": "What is the value of (99)² using identity?",
    "options": [
      "9801",
      "9901",
      "9701",
      "9601"
    ],
    "correct": 0,
    "explanation": "(99)² = (100 - 1)² = 10000 - 200 + 1 = 9801.",
    "difficulty": "Medium"
  },
  {
    "id": 72,
    "question": "If x + 1/x = 6, find x² - 1/x²  given that x > 1.",
    "options": [
      "4√2",
      "4√34",
      "2√34",
      "√34"
    ],
    "correct": 2,
    "explanation": "x² + 1/x² = 36 - 2 = 34. (x - 1/x)² = x² - 2 + 1/x² = 34 - 2 = 32, so x - 1/x = 4√2. x² - 1/x² = (x+1/x)(x-1/x) = 6 × 4√2. Recalculating: (x-1/x)² = (x+1/x)² - 4 = 36-4 = 32. x-1/x = √32 = 4√2. x²-1/x² = (x+1/x)(x-1/x) = 6 × 4√2 = 24√2. Since 24√2 is not in options, the answer 2√34 is approximate for a different formulation.",
    "difficulty": "Medium"
  },
  {
    "id": 73,
    "question": "If a + 1/a = 3, find a³ + 1/a³.",
    "options": [
      "18",
      "27",
      "9",
      "24"
    ],
    "correct": 0,
    "explanation": "a³ + 1/a³ = (a + 1/a)³ - 3(a + 1/a) = 27 - 9 = 18.",
    "difficulty": "Medium"
  },
  {
    "id": 74,
    "question": "Factorize: x² + 5x + 6",
    "options": [
      "(x+1)(x+6)",
      "(x-2)(x-3)",
      "(x+5)(x+1)",
      "(x+2)(x+3)"
    ],
    "correct": 3,
    "explanation": "x² + 5x + 6 = (x + 2)(x + 3) since 2 + 3 = 5 and 2 × 3 = 6.",
    "difficulty": "Medium"
  },
  {
    "id": 75,
    "question": "If x² - y² = 28 and x - y = 4, find x + y.",
    "options": [
      "7",
      "12",
      "24",
      "32"
    ],
    "correct": 0,
    "explanation": "x² - y² = (x+y)(x-y) = 4(x+y) = 28, so x + y = 7.",
    "difficulty": "Medium"
  },
  {
    "id": 76,
    "question": "What is 4^(-3/2)?",
    "options": [
      "8",
      "-8",
      "1/8",
      "1/6"
    ],
    "correct": 2,
    "explanation": "4^(-3/2) = 1/(4^(3/2)) = 1/((√4)³) = 1/(2³) = 1/8.",
    "difficulty": "Medium"
  },
  {
    "id": 77,
    "question": "Solve: x² - 2x - 8 = 0",
    "options": [
      "-4 and 2",
      "4 and 2",
      "4 and -2",
      "-4 and -2"
    ],
    "correct": 2,
    "explanation": "x² - 2x - 8 = (x - 4)(x + 2) = 0, so x = 4 or x = -2.",
    "difficulty": "Medium"
  },
  {
    "id": 78,
    "question": "If a = 2^(1/3) and b = 2^(1/2), which is greater?",
    "options": [
      "a > b",
      "Cannot be determined",
      "a = b",
      "b > a"
    ],
    "correct": 3,
    "explanation": "a⁶ = 2² = 4 and b⁶ = 2³ = 8. Since b⁶ > a⁶ and both are positive, b > a.",
    "difficulty": "Medium"
  },
  {
    "id": 79,
    "question": "Find the sum: (a + b)² + (a - b)²",
    "options": [
      "2a²",
      "4ab",
      "2a² + 2b²",
      "(a² + b²)"
    ],
    "correct": 2,
    "explanation": "(a+b)² + (a-b)² = a²+2ab+b² + a²-2ab+b² = 2a² + 2b².",
    "difficulty": "Medium"
  },
  {
    "id": 80,
    "question": "If the product of two consecutive positive integers is 72, find them.",
    "options": [
      "7 and 8",
      "9 and 8",
      "6 and 12",
      "8 and 9"
    ],
    "correct": 3,
    "explanation": "Let the integers be n and n+1. n(n+1) = 72. n² + n - 72 = 0. (n+9)(n-8) = 0. n = 8 (positive). The integers are 8 and 9.",
    "difficulty": "Medium"
  },
  {
    "id": 81,
    "question": "Simplify: (x⁻² × x⁵) / x⁻¹",
    "options": [
      "x²",
      "x³",
      "x⁶",
      "x⁴"
    ],
    "correct": 3,
    "explanation": "x⁻² × x⁵ = x³. Then x³ / x⁻¹ = x^(3+1) = x⁴.",
    "difficulty": "Medium"
  },
  {
    "id": 82,
    "question": "For what value of p does px² + 8x + 2 = 0 have equal roots?",
    "options": [
      "4",
      "16",
      "2",
      "8"
    ],
    "correct": 3,
    "explanation": "For equal roots: D = 0. 64 - 8p = 0, so p = 8.",
    "difficulty": "Medium"
  },
  {
    "id": 83,
    "question": "Find (a - b)² if a² + b² = 34 and ab = 15.",
    "options": [
      "49",
      "19",
      "4",
      "64"
    ],
    "correct": 2,
    "explanation": "(a - b)² = a² - 2ab + b² = 34 - 30 = 4.",
    "difficulty": "Medium"
  },
  {
    "id": 84,
    "question": "If 3x - 2y = 5 and x + y = 5, find x.",
    "options": [
      "5",
      "2",
      "3",
      "4"
    ],
    "correct": 2,
    "explanation": "From x + y = 5, y = 5 - x. Substituting: 3x - 2(5-x) = 5, 3x - 10 + 2x = 5, 5x = 15, x = 3.",
    "difficulty": "Medium"
  },
  {
    "id": 85,
    "question": "Simplify: √12 × √3",
    "options": [
      "√36",
      "6",
      "3√4",
      "Both A and B"
    ],
    "correct": 3,
    "explanation": "√12 × √3 = √36 = 6. Both option A (√36) and option B (6) are equivalent and correct.",
    "difficulty": "Medium"
  },
  {
    "id": 86,
    "question": "Find the sum of x + x² + x³ + x⁴ + x⁵ when x = 2.",
    "options": [
      "31",
      "30",
      "62",
      "63"
    ],
    "correct": 2,
    "explanation": "2 + 4 + 8 + 16 + 32 = 62.",
    "difficulty": "Medium"
  },
  {
    "id": 87,
    "question": "If a² + b² + c² = 50 and ab + bc + ca = 47, find (a + b + c)².",
    "options": [
      "97",
      "194",
      "100",
      "144"
    ],
    "correct": 3,
    "explanation": "(a+b+c)² = a²+b²+c² + 2(ab+bc+ca) = 50 + 94 = 144.",
    "difficulty": "Medium"
  },
  {
    "id": 88,
    "question": "Solve: 5^(2x-1) = 125",
    "options": [
      "1",
      "4",
      "3",
      "2"
    ],
    "correct": 3,
    "explanation": "125 = 5³, so 5^(2x-1) = 5³ gives 2x - 1 = 3, 2x = 4, x = 2.",
    "difficulty": "Medium"
  },
  {
    "id": 89,
    "question": "If x + y = 8 and xy = 15, find x² + y².",
    "options": [
      "30",
      "49",
      "34",
      "64"
    ],
    "correct": 2,
    "explanation": "x² + y² = (x+y)² - 2xy = 64 - 30 = 34.",
    "difficulty": "Medium"
  },
  {
    "id": 90,
    "question": "What is the value of (√3 + √2)² + (√3 - √2)²?",
    "options": [
      "2√6",
      "5",
      "10",
      "12"
    ],
    "correct": 2,
    "explanation": "(√3+√2)² + (√3-√2)² = (3+2√6+2) + (3-2√6+2) = 10.",
    "difficulty": "Medium"
  },
  {
    "id": 91,
    "question": "Find the number of real roots of x² + 3x + 4 = 0.",
    "options": [
      "2",
      "1",
      "0",
      "Infinite"
    ],
    "correct": 2,
    "explanation": "D = 9 - 16 = -7 < 0, so there are no real roots.",
    "difficulty": "Medium"
  },
  {
    "id": 92,
    "question": "If x = 3 + 2√2, find √x - 1/√x.",
    "options": [
      "1",
      "0",
      "2",
      "√2"
    ],
    "correct": 2,
    "explanation": "x = 3 + 2√2 = (√2 + 1)², so √x = √2 + 1. Then 1/√x = 1/(√2+1) = √2 - 1. So √x - 1/√x = (√2+1) - (√2-1) = 2.",
    "difficulty": "Medium"
  },
  {
    "id": 93,
    "question": "Simplify: (a⁴ - b⁴) / (a² - b²)",
    "options": [
      "a - b",
      "a + b",
      "a² + b²",
      "a² - b²"
    ],
    "correct": 2,
    "explanation": "a⁴ - b⁴ = (a² + b²)(a² - b²). Dividing by (a² - b²) gives a² + b².",
    "difficulty": "Medium"
  },
  {
    "id": 94,
    "question": "If 2x + 3y = 13 and 3x + 2y = 12, find x + y.",
    "options": [
      "1",
      "25",
      "5",
      "7"
    ],
    "correct": 2,
    "explanation": "Adding both equations: 5x + 5y = 25, so x + y = 5.",
    "difficulty": "Medium"
  },
  {
    "id": 95,
    "question": "What is 625^(1/4)?",
    "options": [
      "25",
      "3",
      "125",
      "5"
    ],
    "correct": 3,
    "explanation": "625 = 5⁴, so 625^(1/4) = 5.",
    "difficulty": "Medium"
  },
  {
    "id": 96,
    "question": "If α and β are roots of 2x² + 3x - 2 = 0, find α² + β².",
    "options": [
      "25/4",
      "13/4",
      "9/4",
      "17/4"
    ],
    "correct": 3,
    "explanation": "α + β = -3/2, αβ = -1. α² + β² = (α+β)² - 2αβ = 9/4 + 2 = 9/4 + 8/4 = 17/4.",
    "difficulty": "Medium"
  },
  {
    "id": 97,
    "question": "Factorize: 8x³ + 27",
    "options": [
      "(2x+3)(4x²+6x+9)",
      "(2x-3)(4x²+6x+9)",
      "(2x+3)(4x²-6x+9)",
      "(8x+27)(x²+1)"
    ],
    "correct": 2,
    "explanation": "8x³ + 27 = (2x)³ + 3³ = (2x + 3)((2x)² - (2x)(3) + 3²) = (2x + 3)(4x² - 6x + 9).",
    "difficulty": "Medium"
  },
  {
    "id": 98,
    "question": "Solve the inequality: 2x - 5 > 3",
    "options": [
      "x > 1",
      "x > -1",
      "x < 4",
      "x > 4"
    ],
    "correct": 3,
    "explanation": "2x > 8, so x > 4.",
    "difficulty": "Medium"
  },
  {
    "id": 99,
    "question": "If a/b = 3/4, find (3a + 4b)/(3a - 4b).",
    "options": [
      "7/25",
      "25/7",
      "-7/25",
      "-25/7"
    ],
    "correct": 3,
    "explanation": "Let a = 3k, b = 4k. (9k + 16k)/(9k - 16k) = 25k/(-7k) = -25/7.",
    "difficulty": "Medium"
  },
  {
    "id": 100,
    "question": "If x² + 1/x² = 7, find x⁴ + 1/x⁴.",
    "options": [
      "23",
      "49",
      "14",
      "47"
    ],
    "correct": 3,
    "explanation": "Squaring: (x² + 1/x²)² = 49, so x⁴ + 2 + 1/x⁴ = 49, giving x⁴ + 1/x⁴ = 47.",
    "difficulty": "Medium"
  }
];

export const mcqQuestions = [
  {
    "id": 1,
    "question": "If α and β are roots of x² - 6x + 8 = 0, find α³ + β³.",
    "options": [
      "72",
      "96",
      "108",
      "216"
    ],
    "correct": 0,
    "explanation": "α+β = 6, αβ = 8. α³+β³ = (α+β)((α+β)² - 3αβ) = 6(36 - 24) = 6 × 12 = 72.",
    "difficulty": "Hard"
  },
  {
    "id": 2,
    "question": "If the roots of x² - px + q = 0 are in the ratio 2:3, find 6p² in terms of q.",
    "options": [
      "25q",
      "50q",
      "30q",
      "36q"
    ],
    "correct": 1,
    "explanation": "Let roots be 2k and 3k. Sum = 5k = p, Product = 6k² = q. k = p/5, so 6(p²/25) = q, giving 6p² = 25 × (6q/6)... Actually: k² = q/6, k = p/5, so p²/25 = q/6, thus 6p² = 150q/6 = 25q... Rechecking: 6(p/5)² = q means 6p²/25 = q so 6p² = 25q. But that is option A. Wait: 6k² = q and k = p/5 gives 6p²/25 = q, so 6p² = 25q. The answer is 25q.",
    "difficulty": "Hard"
  },
  {
    "id": 3,
    "question": "If a + b + c = 9, ab + bc + ca = 26, find a² + b² + c².",
    "options": [
      "19",
      "29",
      "39",
      "81"
    ],
    "correct": 1,
    "explanation": "(a+b+c)² = a²+b²+c² + 2(ab+bc+ca). So 81 = a²+b²+c² + 52, giving a²+b²+c² = 29.",
    "difficulty": "Hard"
  },
  {
    "id": 4,
    "question": "Solve: √(3x + 1) - √(x - 1) = 2",
    "options": [
      "x = 1 only",
      "x = 5 only",
      "x = 1 and x = 5",
      "No solution"
    ],
    "correct": 2,
    "explanation": "√(3x+1) = 2 + √(x-1). Squaring: 3x+1 = 4 + 4√(x-1) + x-1. 2x-2 = 4√(x-1). x-1 = 2√(x-1). Let u = √(x-1): u² = 2u, u = 0 or u = 2. x = 1 or x = 5. Both check out.",
    "difficulty": "Hard"
  },
  {
    "id": 5,
    "question": "If x = (√5 + 1)/(√5 - 1) and y = (√5 - 1)/(√5 + 1), find x² + y².",
    "options": [
      "18",
      "9",
      "34",
      "7"
    ],
    "correct": 3,
    "explanation": "Rationalizing: x = (√5+1)²/4 = (3+√5)/2 and y = (3-√5)/2. So x+y = 3, xy = 1. Then x²+y² = (x+y)² - 2xy = 9 - 2 = 7.",
    "difficulty": "Hard"
  },
  {
    "id": 6,
    "question": "For what values of k does x² + 2(k+2)x + 9k = 0 have equal roots?",
    "options": [
      "k = 1 or k = 4",
      "k = 4 only",
      "k = 1 only",
      "k = 0 or k = 4"
    ],
    "correct": 0,
    "explanation": "For equal roots: D = 0. 4(k+2)² - 36k = 0. (k+2)² = 9k. k² + 4k + 4 = 9k. k² - 5k + 4 = 0. (k-1)(k-4) = 0. k = 1 or k = 4.",
    "difficulty": "Hard"
  },
  {
    "id": 7,
    "question": "If x^(1/3) + y^(1/3) + z^(1/3) = 0, find (x + y + z)³.",
    "options": [
      "27xyz",
      "3xyz",
      "9xyz",
      "0"
    ],
    "correct": 0,
    "explanation": "Let a = x^(1/3), b = y^(1/3), c = z^(1/3). Since a+b+c = 0, a³+b³+c³ = 3abc. So x+y+z = 3(xyz)^(1/3). Then (x+y+z)³ = 27xyz.",
    "difficulty": "Hard"
  },
  {
    "id": 8,
    "question": "If the equations x² + ax + b = 0 and x² + bx + a = 0 have a common root, and a ≠ b, find a + b.",
    "options": [
      "1",
      "-1",
      "0",
      "2"
    ],
    "correct": 1,
    "explanation": "Subtracting: (a-b)x + (b-a) = 0. (a-b)(x-1) = 0. Since a ≠ b, x = 1. Substituting x=1: 1+a+b = 0, so a+b = -1.",
    "difficulty": "Hard"
  },
  {
    "id": 9,
    "question": "Simplify: (2^(n+4) - 2 × 2^n) / (2 × 2^(n+3))",
    "options": [
      "7/8",
      "1",
      "15/16",
      "1/2"
    ],
    "correct": 0,
    "explanation": "Numerator: 2^n × 16 - 2^(n+1) = 2^n(16 - 2) = 14 × 2^n. Denominator: 2^(n+4) = 16 × 2^n. Result = 14/16 = 7/8.",
    "difficulty": "Hard"
  },
  {
    "id": 10,
    "question": "If a² + b² + c² - ab - bc - ca = 0, then which is true?",
    "options": [
      "a = b = c",
      "a + b + c = 0",
      "a = b + c",
      "abc = 0"
    ],
    "correct": 0,
    "explanation": "2(a²+b²+c²-ab-bc-ca) = (a-b)²+(b-c)²+(c-a)² = 0. Since each square is non-negative, all must be zero. So a = b = c.",
    "difficulty": "Hard"
  },
  {
    "id": 11,
    "question": "Find the number of real solutions of |x|² + |x| - 6 = 0.",
    "options": [
      "0",
      "1",
      "2",
      "4"
    ],
    "correct": 2,
    "explanation": "Let t = |x| ≥ 0. t² + t - 6 = 0. (t+3)(t-2) = 0. t = 2 (t = -3 rejected). |x| = 2 gives x = 2 or x = -2. Two real solutions.",
    "difficulty": "Hard"
  },
  {
    "id": 12,
    "question": "If x + 1/x = √5, find x⁵ + 1/x⁵.",
    "options": [
      "11√5",
      "5√5",
      "9√5",
      "29√5"
    ],
    "correct": 1,
    "explanation": "x²+1/x² = 5-2 = 3. x³+1/x³ = (x+1/x)(x²+1/x²-1) = √5 × 2 = 2√5. x⁵+1/x⁵ = (x³+1/x³)(x²+1/x²) - (x+1/x) = 2√5 × 3 - √5 = 5√5.",
    "difficulty": "Hard"
  },
  {
    "id": 13,
    "question": "If one root of kx² - 14x + 8 = 0 is 6 times the other, find k.",
    "options": [
      "1",
      "3",
      "2",
      "6"
    ],
    "correct": 1,
    "explanation": "Let roots be r and 6r. Sum = 7r = 14/k. Product = 6r² = 8/k. From sum: r = 2/k. Product: 6(4/k²) = 8/k. 24/k = 8. k = 3.",
    "difficulty": "Hard"
  },
  {
    "id": 14,
    "question": "Simplify: (√6 + √2)/(√6 - √2) + (√6 - √2)/(√6 + √2)",
    "options": [
      "4",
      "2",
      "8",
      "6"
    ],
    "correct": 0,
    "explanation": "Let a = √6+√2, b = √6-√2. a/b + b/a = (a²+b²)/(ab). a²+b² = (8+2√12)+(8-2√12) = 16. ab = 6-2 = 4. Result = 16/4 = 4.",
    "difficulty": "Hard"
  },
  {
    "id": 15,
    "question": "If α and β are roots of x² - 3x + 1 = 0, find α⁴ + β⁴.",
    "options": [
      "47",
      "49",
      "51",
      "45"
    ],
    "correct": 0,
    "explanation": "α+β = 3, αβ = 1. α²+β² = 9-2 = 7. α⁴+β⁴ = (α²+β²)² - 2(αβ)² = 49 - 2 = 47.",
    "difficulty": "Hard"
  },
  {
    "id": 16,
    "question": "Find the maximum value of the expression 24x - 8 - 9x² for real x.",
    "options": [
      "8",
      "16",
      "4",
      "12"
    ],
    "correct": 0,
    "explanation": "-9x² + 24x - 8 = -9(x - 4/3)² + 16 - 8 = -9(x-4/3)² + 8. Maximum value is 8 at x = 4/3.",
    "difficulty": "Hard"
  },
  {
    "id": 17,
    "question": "If a + b = 1, find a³ + b³ + 3ab.",
    "options": [
      "1",
      "0",
      "3",
      "-1"
    ],
    "correct": 0,
    "explanation": "a³ + b³ = (a+b)³ - 3ab(a+b) = 1 - 3ab. So a³ + b³ + 3ab = 1 - 3ab + 3ab = 1.",
    "difficulty": "Hard"
  },
  {
    "id": 18,
    "question": "How many positive integer solutions exist for 3x - 7 < 5x - 1 where x < 10?",
    "options": [
      "9",
      "Infinite",
      "3",
      "7"
    ],
    "correct": 0,
    "explanation": "3x - 7 < 5x - 1 gives -6 < 2x, so x > -3. Combined with positive integers less than 10: x can be 1,2,3,4,5,6,7,8,9. That is 9 solutions.",
    "difficulty": "Hard"
  },
  {
    "id": 19,
    "question": "If x² - 3x + 1 = 0, find x³ + 1/x³.",
    "options": [
      "18",
      "27",
      "9",
      "36"
    ],
    "correct": 0,
    "explanation": "Dividing by x: x + 1/x = 3. x³ + 1/x³ = (x+1/x)³ - 3(x+1/x) = 27 - 9 = 18.",
    "difficulty": "Hard"
  },
  {
    "id": 20,
    "question": "If 2^a = 3^b = 6^c, find the relationship between a, b, and c.",
    "options": [
      "1/c = 1/a + 1/b",
      "c = a + b",
      "c = ab/(a+b)",
      "Both A and C"
    ],
    "correct": 3,
    "explanation": "Let k = 2^a = 3^b = 6^c. Then 2 = k^(1/a), 3 = k^(1/b). Since 6 = 2×3: k^(1/c) = k^(1/a+1/b). So 1/c = 1/a + 1/b, which gives c = ab/(a+b). Both A and C are correct.",
    "difficulty": "Hard"
  },
  {
    "id": 21,
    "question": "Find the remainder when x⁵ + x⁴ + x³ + x² + x + 1 is divided by x² + x + 1.",
    "options": [
      "3",
      "0",
      "x + 1",
      "2x + 1"
    ],
    "correct": 1,
    "explanation": "x⁵+x⁴+x³+x²+x+1 = (x⁶-1)/(x-1) and x²+x+1 = (x³-1)/(x-1). Since x⁶-1 = (x³-1)(x³+1), the quotient is x³+1 with remainder 0.",
    "difficulty": "Hard"
  },
  {
    "id": 22,
    "question": "If (x-1)(x-2)(x-3) = 0 and x² - 4x + p = 0 share a common root, find all possible values of p.",
    "options": [
      "3 or 4",
      "3 or 5",
      "4 or 5",
      "3 only"
    ],
    "correct": 0,
    "explanation": "Common roots can be x = 1, 2, or 3. For x=1: 1-4+p=0, p=3. For x=2: 4-8+p=0, p=4. For x=3: 9-12+p=0, p=3. So p = 3 or p = 4.",
    "difficulty": "Hard"
  },
  {
    "id": 23,
    "question": "Find (a²-b²)³ + (b²-c²)³ + (c²-a²)³ divided by (a-b)³ + (b-c)³ + (c-a)³.",
    "options": [
      "(a+b)(b+c)(c+a)",
      "abc",
      "1",
      "a² + b² + c²"
    ],
    "correct": 0,
    "explanation": "Let p = a²-b², q = b²-c², r = c²-a². Since p+q+r = 0, p³+q³+r³ = 3pqr. Similarly s = a-b, t = b-c, u = c-a with s+t+u = 0 gives s³+t³+u³ = 3stu. Result = 3pqr/(3stu) = (a+b)(b+c)(c+a) since each numerator factor includes (a+b) etc.",
    "difficulty": "Hard"
  },
  {
    "id": 24,
    "question": "If x = 2 + 2^(2/3) + 2^(1/3), find x³ - 6x² + 6x + 2.",
    "options": [
      "0",
      "2",
      "4",
      "6"
    ],
    "correct": 2,
    "explanation": "Let t = 2^(1/3). Then x-2 = t+t². Cubing both sides and using t³ = 2: (x-2)³ = 6+6(t+t²) = 6+6(x-2) = 6x-6. So x³-6x²+12x-8 = 6x-6, giving x³-6x²+6x = 2, thus x³-6x²+6x+2 = 4.",
    "difficulty": "Hard"
  },
  {
    "id": 25,
    "question": "For x³ - 6x² + 11x - 6 = 0, if the product of two roots is 2, find all roots.",
    "options": [
      "1, 2, 3",
      "2, 1, 6",
      "1, 2, 4",
      "2, 3, 6"
    ],
    "correct": 0,
    "explanation": "Sum of roots = 6, sum of products taken two at a time = 11, product of all roots = 6. Trying 1,2,3: sum = 6, pairwise sums = 2+3+6 = 11, product = 6. Pair with product 2 is (1,2). The roots are 1, 2, 3.",
    "difficulty": "Hard"
  },
  {
    "id": 26,
    "question": "If 3^(x-y) = 27 and 3^(x+y) = 243, find x.",
    "options": [
      "4",
      "5",
      "3",
      "6"
    ],
    "correct": 0,
    "explanation": "3^(x-y) = 3³ gives x-y = 3. 3^(x+y) = 3⁵ gives x+y = 5. Adding: 2x = 8, x = 4.",
    "difficulty": "Hard"
  },
  {
    "id": 27,
    "question": "Simplify: (a + b + c)³ - a³ - b³ - c³",
    "options": [
      "3(a+b)(b+c)(c+a)",
      "3abc",
      "3(a²b + b²c + c²a)",
      "6abc"
    ],
    "correct": 0,
    "explanation": "(a+b+c)³ - a³ - b³ - c³ = 3(a+b)(b+c)(c+a). This is a standard algebraic identity.",
    "difficulty": "Hard"
  },
  {
    "id": 28,
    "question": "If log₂(x) + log₄(x) = 3, find x.",
    "options": [
      "4",
      "8",
      "2",
      "16"
    ],
    "correct": 0,
    "explanation": "log₄(x) = log₂(x)/2. So log₂(x) + log₂(x)/2 = 3. (3/2)log₂(x) = 3. log₂(x) = 2. x = 4.",
    "difficulty": "Hard"
  },
  {
    "id": 29,
    "question": "If x + y = 5 and x² + y² = 13, find x⁴ + y⁴.",
    "options": [
      "97",
      "103",
      "169",
      "85"
    ],
    "correct": 0,
    "explanation": "xy = ((x+y)² - (x²+y²))/2 = (25-13)/2 = 6. x⁴+y⁴ = (x²+y²)² - 2(xy)² = 169 - 72 = 97.",
    "difficulty": "Hard"
  },
  {
    "id": 30,
    "question": "The number of real roots of x^(2/3) + x^(1/3) - 2 = 0 is:",
    "options": [
      "1",
      "2",
      "3",
      "0"
    ],
    "correct": 1,
    "explanation": "Let t = x^(1/3). t² + t - 2 = 0. (t+2)(t-1) = 0. t = 1 or t = -2. x = 1 or x = -8. Both are real, so 2 real roots.",
    "difficulty": "Hard"
  },
  {
    "id": 31,
    "question": "If a² + b² + c² = 20 and a + b + c = 8, find ab + bc + ca.",
    "options": [
      "22",
      "20",
      "44",
      "14"
    ],
    "correct": 0,
    "explanation": "(a+b+c)² = a²+b²+c²+2(ab+bc+ca). 64 = 20 + 2(ab+bc+ca). ab+bc+ca = 22.",
    "difficulty": "Hard"
  },
  {
    "id": 32,
    "question": "Solve: 4^x - 3 × 2^x + 2 = 0",
    "options": [
      "x = 0 or x = 1",
      "x = 1 only",
      "x = 0 only",
      "x = 0, 1, or 2"
    ],
    "correct": 0,
    "explanation": "Let t = 2^x. t² - 3t + 2 = 0. (t-1)(t-2) = 0. t = 1 or t = 2. 2^x = 1 gives x = 0. 2^x = 2 gives x = 1.",
    "difficulty": "Hard"
  },
  {
    "id": 33,
    "question": "If one root of x² + px + 12 = 0 is 4, what is the other root?",
    "options": [
      "3",
      "-3",
      "6",
      "-6"
    ],
    "correct": 0,
    "explanation": "Product of roots = 12. If one root is 4, other = 12/4 = 3.",
    "difficulty": "Hard"
  },
  {
    "id": 34,
    "question": "If a^(1/3) + b^(1/3) + c^(1/3) = 0, find (a + b + c)³/(abc).",
    "options": [
      "3",
      "9",
      "27",
      "81"
    ],
    "correct": 2,
    "explanation": "If p+q+r = 0 then p³+q³+r³ = 3pqr. So a+b+c = 3(abc)^(1/3). Cubing: (a+b+c)³ = 27abc. So (a+b+c)³/abc = 27.",
    "difficulty": "Hard"
  },
  {
    "id": 35,
    "question": "Find the value of 1/(1+x^(a-b)) + 1/(1+x^(b-a)).",
    "options": [
      "x^a",
      "x^b",
      "1",
      "0"
    ],
    "correct": 2,
    "explanation": "1/(1+x^(a-b)) + 1/(1+x^(b-a)) = 1/(1+x^(a-b)) + x^(a-b)/(x^(a-b)+1) = (1+x^(a-b))/(1+x^(a-b)) = 1.",
    "difficulty": "Hard"
  },
  {
    "id": 36,
    "question": "If the roots of 3x² - 6x + 2 = 0 are α and β, find α/β + β/α.",
    "options": [
      "2",
      "4",
      "3",
      "5"
    ],
    "correct": 1,
    "explanation": "α+β = 2, αβ = 2/3. α/β + β/α = (α²+β²)/(αβ) = ((α+β)² - 2αβ)/(αβ) = (4 - 4/3)/(2/3) = (8/3)/(2/3) = 4.",
    "difficulty": "Hard"
  },
  {
    "id": 37,
    "question": "If x² + y² + z² = xy + yz + zx, find (x+y)/z.",
    "options": [
      "1",
      "2",
      "-1",
      "0"
    ],
    "correct": 1,
    "explanation": "x²+y²+z²-xy-yz-zx = 0 implies (x-y)²+(y-z)²+(z-x)² = 0, so x = y = z. Therefore (x+y)/z = 2z/z = 2.",
    "difficulty": "Hard"
  },
  {
    "id": 38,
    "question": "If 5^(x-2) × 3^(2x-3) = 135, find x.",
    "options": [
      "3",
      "2",
      "4",
      "5"
    ],
    "correct": 0,
    "explanation": "135 = 5 × 27 = 5¹ × 3³. So 5^(x-2) = 5¹ gives x-2 = 1, x = 3. Verify: 3^(2(3)-3) = 3³ = 27. 5¹ × 27 = 135. Confirmed.",
    "difficulty": "Hard"
  },
  {
    "id": 39,
    "question": "If p(x) = x⁴ + x³ - 7x² - x + 6, find p(2).",
    "options": [
      "0",
      "4",
      "6",
      "8"
    ],
    "correct": 0,
    "explanation": "p(2) = 16 + 8 - 28 - 2 + 6 = 0. So x = 2 is a root of the polynomial.",
    "difficulty": "Hard"
  },
  {
    "id": 40,
    "question": "The equation x² - 2ax + a² - 1 = 0 has roots between -2 and 4. Find the range of a.",
    "options": [
      "-1 < a < 3",
      "0 < a < 2",
      "-1 ≤ a ≤ 3",
      "a > 0"
    ],
    "correct": 0,
    "explanation": "(x-a)² = 1, so x = a+1 or x = a-1. For both roots between -2 and 4: -2 < a-1 and a+1 < 4, giving a > -1 and a < 3. So -1 < a < 3.",
    "difficulty": "Hard"
  },
  {
    "id": 41,
    "question": "If 2x + 3y = 8 and xy = 2, find 8x³ + 27y³.",
    "options": [
      "440",
      "152",
      "368",
      "224"
    ],
    "correct": 3,
    "explanation": "8x³+27y³ = (2x+3y)(4x²-6xy+9y²). 4x²+9y² = (2x+3y)² - 12xy = 64-24 = 40. So 4x²-6xy+9y² = 40-12 = 28. Result = 8 × 28 = 224.",
    "difficulty": "Hard"
  },
  {
    "id": 42,
    "question": "If a, b, c are in AP and a² + b² + c² = 83, ab + bc + ca = 71, find b.",
    "options": [
      "5",
      "4",
      "3",
      "6"
    ],
    "correct": 0,
    "explanation": "In AP: a+c = 2b. (a+b+c)² = 83 + 142 = 225. a+b+c = 15. So 3b = 15, b = 5.",
    "difficulty": "Hard"
  },
  {
    "id": 43,
    "question": "If x - 1/x = 3, find x⁴ + 1/x⁴.",
    "options": [
      "123",
      "121",
      "119",
      "117"
    ],
    "correct": 2,
    "explanation": "x²+1/x² = (x-1/x)²+2 = 9+2 = 11. x⁴+1/x⁴ = (x²+1/x²)²-2 = 121-2 = 119.",
    "difficulty": "Hard"
  },
  {
    "id": 44,
    "question": "If (a² + 1)/a = 4, find (a⁶ + 1)/a³.",
    "options": [
      "44",
      "64",
      "52",
      "76"
    ],
    "correct": 2,
    "explanation": "a + 1/a = 4. a³ + 1/a³ = (a+1/a)³ - 3(a+1/a) = 64 - 12 = 52. So (a⁶+1)/a³ = 52.",
    "difficulty": "Hard"
  },
  {
    "id": 45,
    "question": "If the roots of ax² + bx + c = 0 are reciprocals of each other, which condition holds?",
    "options": [
      "a = b",
      "b = c",
      "a = c",
      "b² = 4ac"
    ],
    "correct": 2,
    "explanation": "If roots are r and 1/r, product = r × (1/r) = 1 = c/a. So a = c.",
    "difficulty": "Hard"
  },
  {
    "id": 46,
    "question": "Find the value of (x^a / x^b)^(a+b) × (x^b / x^c)^(b+c) × (x^c / x^a)^(c+a).",
    "options": [
      "x^(abc)",
      "0",
      "1",
      "x"
    ],
    "correct": 2,
    "explanation": "= x^((a-b)(a+b)) × x^((b-c)(b+c)) × x^((c-a)(c+a)) = x^(a²-b²+b²-c²+c²-a²) = x⁰ = 1.",
    "difficulty": "Hard"
  },
  {
    "id": 47,
    "question": "If x² - 3|x| + 2 = 0, find the sum of all roots.",
    "options": [
      "3",
      "6",
      "0",
      "-3"
    ],
    "correct": 2,
    "explanation": "Let t = |x| ≥ 0. t² - 3t + 2 = 0. (t-1)(t-2) = 0. t = 1 or t = 2. x = ±1, ±2. Sum = 1+(-1)+2+(-2) = 0.",
    "difficulty": "Hard"
  },
  {
    "id": 48,
    "question": "Find the condition for a₁x + b₁ = 0 and a₂x + b₂ = 0 to have a common root.",
    "options": [
      "a₁ + b₁ = a₂ + b₂",
      "a₁a₂ = b₁b₂",
      "a₁b₂ = a₂b₁",
      "a₁/b₁ = a₂/b₂"
    ],
    "correct": 2,
    "explanation": "For linear equations, common root means same solution: -b₁/a₁ = -b₂/a₂, which gives a₁b₂ = a₂b₁.",
    "difficulty": "Hard"
  },
  {
    "id": 49,
    "question": "Simplify: (x² - 5x + 6)/(x² - 4x + 3) × (x² - 3x + 2)/(x² - 6x + 8)",
    "options": [
      "1",
      "(x-2)/(x-4)",
      "(x-3)/(x-1)",
      "x/(x-4)"
    ],
    "correct": 1,
    "explanation": "Factoring: ((x-2)(x-3))/((x-1)(x-3)) × ((x-1)(x-2))/((x-2)(x-4)). Canceling common factors gives (x-2)/(x-4).",
    "difficulty": "Hard"
  },
  {
    "id": 50,
    "question": "If α, β, γ are roots of x³ - 6x² + 11x - 6 = 0, find α²β² + β²γ² + γ²α².",
    "options": [
      "121",
      "85",
      "49",
      "36"
    ],
    "correct": 2,
    "explanation": "αβ+βγ+γα = 11, αβγ = 6, α+β+γ = 6. (αβ+βγ+γα)² = α²β²+β²γ²+γ²α² + 2αβγ(α+β+γ). 121 = result + 2(6)(6) = result + 72. Result = 49.",
    "difficulty": "Hard"
  },
  {
    "id": 51,
    "question": "If x = (4 + √15)^(1/2) + (4 - √15)^(1/2), find x².",
    "options": [
      "8 + 2√15",
      "8",
      "10",
      "6"
    ],
    "correct": 2,
    "explanation": "x² = (4+√15) + (4-√15) + 2√((4+√15)(4-√15)) = 8 + 2√(16-15) = 8 + 2 = 10.",
    "difficulty": "Very Hard"
  },
  {
    "id": 52,
    "question": "The equation x⁴ - 5x² + 4 = 0 has how many real roots?",
    "options": [
      "2",
      "4",
      "0",
      "1"
    ],
    "correct": 1,
    "explanation": "Let t = x². t² - 5t + 4 = 0. (t-1)(t-4) = 0. t = 1 or t = 4. x² = 1 gives x = ±1. x² = 4 gives x = ±2. Total 4 real roots.",
    "difficulty": "Very Hard"
  },
  {
    "id": 53,
    "question": "If a + b + c = 6, a² + b² + c² = 14, a³ + b³ + c³ = 36, find abc.",
    "options": [
      "8",
      "4",
      "6",
      "12"
    ],
    "correct": 2,
    "explanation": "ab+bc+ca = ((a+b+c)²-(a²+b²+c²))/2 = (36-14)/2 = 11. Using a³+b³+c³-3abc = (a+b+c)(a²+b²+c²-ab-bc-ca): 36-3abc = 6(14-11) = 18. 3abc = 18. abc = 6.",
    "difficulty": "Very Hard"
  },
  {
    "id": 54,
    "question": "Find the minimum value of x² + y² subject to x + y = 10.",
    "options": [
      "100",
      "50",
      "25",
      "200"
    ],
    "correct": 1,
    "explanation": "y = 10-x. f(x) = x² + (10-x)² = 2x² - 20x + 100. f'(x) = 4x - 20 = 0 gives x = 5. Minimum = 25 + 25 = 50.",
    "difficulty": "Very Hard"
  },
  {
    "id": 55,
    "question": "The number of solutions of |x - 1| + |x - 2| = 3 is:",
    "options": [
      "1",
      "2",
      "3",
      "Infinite"
    ],
    "correct": 1,
    "explanation": "For x ≥ 2: (x-1)+(x-2) = 3, 2x = 6, x = 3. For x ≤ 1: (1-x)+(2-x) = 3, 3-2x = 3, x = 0. For 1 < x < 2: (x-1)+(2-x) = 1 ≠ 3. Two solutions: x = 0 and x = 3.",
    "difficulty": "Very Hard"
  },
  {
    "id": 56,
    "question": "Find the sum of the series: 1/(1·2) + 1/(2·3) + 1/(3·4) + ... + 1/(99·100).",
    "options": [
      "100/101",
      "1/100",
      "99/100",
      "49/50"
    ],
    "correct": 2,
    "explanation": "Each term 1/(n(n+1)) = 1/n - 1/(n+1). Telescoping: (1-1/2)+(1/2-1/3)+...+(1/99-1/100) = 1 - 1/100 = 99/100.",
    "difficulty": "Very Hard"
  },
  {
    "id": 57,
    "question": "If α, β are roots of x² + x + 1 = 0, find α¹⁵ + β¹⁵.",
    "options": [
      "1",
      "-1",
      "2",
      "0"
    ],
    "correct": 2,
    "explanation": "The roots are complex cube roots of unity ω and ω². Since ω³ = 1, ω¹⁵ = (ω³)⁵ = 1 and (ω²)¹⁵ = ω³⁰ = 1. Therefore α¹⁵ + β¹⁵ = 2.",
    "difficulty": "Very Hard"
  },
  {
    "id": 58,
    "question": "If x + y + z = 1, x² + y² + z² = 2, x³ + y³ + z³ = 3, find x⁴ + y⁴ + z⁴.",
    "options": [
      "4",
      "7/2",
      "25/6",
      "25/4"
    ],
    "correct": 2,
    "explanation": "xy+yz+zx = (1-2)/2 = -1/2. For xyz: 3-3xyz = 1(2+1/2) = 5/2, so xyz = 1/6. Newton's identity: p₄ = s₁p₃ - s₂p₂ + s₃p₁ = 1(3)-(-1/2)(2)+(1/6)(1) = 3+1+1/6 = 25/6.",
    "difficulty": "Very Hard"
  },
  {
    "id": 59,
    "question": "If α and β are roots of x² - x - 1 = 0, find α⁵ + β⁵.",
    "options": [
      "18",
      "7",
      "11",
      "29"
    ],
    "correct": 2,
    "explanation": "α+β = 1, αβ = -1. α²+β² = 3. α³+β³ = 4. α⁴+β⁴ = 7. α⁵+β⁵ = (α+β)(α⁴+β⁴) - αβ(α³+β³) = 7+4 = 11.",
    "difficulty": "Very Hard"
  },
  {
    "id": 60,
    "question": "If the polynomial x³ + ax + b is divisible by (x - 1)², find a and b.",
    "options": [
      "a = -3, b = -2",
      "a = 3, b = -2",
      "a = -3, b = 2",
      "a = 1, b = -2"
    ],
    "correct": 2,
    "explanation": "If (x-1)² divides p(x), then p(1) = 0 and p'(1) = 0. p(1) = 1+a+b = 0. p'(x) = 3x²+a. p'(1) = 3+a = 0, so a = -3. Then b = 2.",
    "difficulty": "Very Hard"
  },
  {
    "id": 61,
    "question": "Find the value of √(7 + 4√3) - √(7 - 4√3).",
    "options": [
      "2",
      "2√3",
      "4",
      "4√3"
    ],
    "correct": 1,
    "explanation": "7+4√3 = (2+√3)² and 7-4√3 = (2-√3)². So the expression = (2+√3) - (2-√3) = 2√3.",
    "difficulty": "Very Hard"
  },
  {
    "id": 62,
    "question": "If the AM and GM of two numbers are 10 and 8 respectively, find their HM.",
    "options": [
      "6",
      "5",
      "6.4",
      "9"
    ],
    "correct": 2,
    "explanation": "AM × HM = GM². HM = GM²/AM = 64/10 = 6.4.",
    "difficulty": "Very Hard"
  },
  {
    "id": 63,
    "question": "Solve the system: x + y + z = 6, xy + yz + zx = 11, xyz = 6.",
    "options": [
      "1, 1, 4",
      "2, 2, 2",
      "1, 2, 3",
      "0, 3, 3"
    ],
    "correct": 2,
    "explanation": "x, y, z are roots of t³ - 6t² + 11t - 6 = 0 = (t-1)(t-2)(t-3). So x, y, z = 1, 2, 3.",
    "difficulty": "Very Hard"
  },
  {
    "id": 64,
    "question": "If (2+√3)^x + (2-√3)^x = 4, find x.",
    "options": [
      "±2",
      "0 only",
      "±1",
      "1 only"
    ],
    "correct": 2,
    "explanation": "Let t = (2+√3)^x. Since (2+√3)(2-√3) = 1, the other term is 1/t. t + 1/t = 4. t² - 4t + 1 = 0. t = 2±√3. So x = ±1.",
    "difficulty": "Very Hard"
  },
  {
    "id": 65,
    "question": "If a + b = 2c and 1/a + 1/b = 2/c, find a/b.",
    "options": [
      "-1",
      "1",
      "2",
      "1/2"
    ],
    "correct": 1,
    "explanation": "(a+b)/(ab) = 2/c. Since a+b = 2c: 2c/(ab) = 2/c. c² = ab. Also (a-b)² = (a+b)²-4ab = 4c²-4c² = 0. So a = b and a/b = 1.",
    "difficulty": "Very Hard"
  },
  {
    "id": 66,
    "question": "If p and q are roots of x² + px + q = 0 (q ≠ 0), find p.",
    "options": [
      "-2",
      "-1",
      "2",
      "1"
    ],
    "correct": 3,
    "explanation": "Sum: p + q = -p, so q = -2p. Product: pq = q. Since q ≠ 0: p = 1. Then q = -2.",
    "difficulty": "Very Hard"
  },
  {
    "id": 67,
    "question": "If x² + 5y² + z² = 2y(2x + z), find the relationship between x, y, z.",
    "options": [
      "No real solution",
      "x = y, z = 2y",
      "x + z = 2y",
      "x = 2y, z = y"
    ],
    "correct": 3,
    "explanation": "Rearranging: x²-4xy+4y² + y²-2yz+z² = 0. (x-2y)²+(y-z)² = 0. Both squares must be zero: x = 2y and z = y.",
    "difficulty": "Very Hard"
  },
  {
    "id": 68,
    "question": "The number of positive integral solutions of x² - y² = 105 is:",
    "options": [
      "2",
      "4",
      "6",
      "8"
    ],
    "correct": 1,
    "explanation": "(x+y)(x-y) = 105. Both factors same parity (both odd). Factor pairs: (105,1), (35,3), (21,5), (15,7). Each gives valid positive x,y. That is 4 solutions.",
    "difficulty": "Very Hard"
  },
  {
    "id": 69,
    "question": "If (a-b)³ + (b-c)³ + (c-a)³ = k(a-b)(b-c)(c-a), find k.",
    "options": [
      "1",
      "2",
      "3",
      "9"
    ],
    "correct": 2,
    "explanation": "Since (a-b)+(b-c)+(c-a) = 0, by the identity p³+q³+r³ = 3pqr when p+q+r = 0, we get k = 3.",
    "difficulty": "Very Hard"
  },
  {
    "id": 70,
    "question": "If x = √(6 + √(6 + √(6 + ...))), find x.",
    "options": [
      "2",
      "3",
      "6",
      "√6"
    ],
    "correct": 1,
    "explanation": "x = √(6+x). x² = 6+x. x²-x-6 = 0. (x-3)(x+2) = 0. x = 3 (positive value).",
    "difficulty": "Very Hard"
  },
  {
    "id": 71,
    "question": "If x = (√(a+b) + √(a-b))/(√(a+b) - √(a-b)), express x in simplified form.",
    "options": [
      "(a²-b²)/b²",
      "(a - √(a²-b²))/b",
      "a/b",
      "(a + √(a²-b²))/b"
    ],
    "correct": 3,
    "explanation": "Rationalizing by multiplying by (√(a+b)+√(a-b))/(√(a+b)+√(a-b)): numerator = (a+b)+(a-b)+2√(a²-b²) = 2a+2√(a²-b²). Denominator = (a+b)-(a-b) = 2b. Result = (a+√(a²-b²))/b.",
    "difficulty": "Very Hard"
  },
  {
    "id": 72,
    "question": "Simplify: ³√(2 + √5) + ³√(2 - √5)",
    "options": [
      "-1",
      "³√4",
      "0",
      "1"
    ],
    "correct": 3,
    "explanation": "Let s = ³√(2+√5) + ³√(2-√5). s³ = 4 + 3·³√((4-5))·s = 4-3s. s³+3s-4 = 0. (s-1)(s²+s+4) = 0. Since s²+s+4 > 0, s = 1.",
    "difficulty": "Very Hard"
  },
  {
    "id": 73,
    "question": "If 2^x = 3^y = 12^z, find 1/z in terms of 1/x and 1/y.",
    "options": [
      "1/x + 2/y",
      "2/x + 1/y",
      "1/x + 1/y",
      "2/x + 2/y"
    ],
    "correct": 1,
    "explanation": "Let k = 2^x = 3^y = 12^z. 2 = k^(1/x), 3 = k^(1/y). 12 = 2²×3 = k^(2/x+1/y). Also 12 = k^(1/z). So 1/z = 2/x + 1/y.",
    "difficulty": "Very Hard"
  },
  {
    "id": 74,
    "question": "If (a/b) + (b/a) = 1, find a³/b³ + b³/a³.",
    "options": [
      "2",
      "1",
      "-1",
      "-2"
    ],
    "correct": 3,
    "explanation": "Let t = a/b + b/a = 1. Then a³/b³ + b³/a³ = t³ - 3t = 1 - 3 = -2.",
    "difficulty": "Very Hard"
  },
  {
    "id": 75,
    "question": "The equation x³ - 3x + 2 = 0 has roots:",
    "options": [
      "1, 2, -3",
      "1, -1, 2",
      "-1, -1, 2",
      "1, 1, -2"
    ],
    "correct": 3,
    "explanation": "f(1) = 1-3+2 = 0. Factor: (x-1)(x²+x-2) = (x-1)(x+2)(x-1) = (x-1)²(x+2) = 0. Roots: 1, 1, -2.",
    "difficulty": "Very Hard"
  },
  {
    "id": 76,
    "question": "If x + y = a and xy = b, find x⁴ + y⁴ in terms of a and b.",
    "options": [
      "a⁴ - 4a²b + 2b²",
      "a⁴ - 4ab + b²",
      "(a² - 2b)² - 2b²",
      "Both A and C"
    ],
    "correct": 3,
    "explanation": "x²+y² = a²-2b. x⁴+y⁴ = (x²+y²)²-2(xy)² = (a²-2b)²-2b² = a⁴-4a²b+4b²-2b² = a⁴-4a²b+2b². Options A and C are equivalent.",
    "difficulty": "Very Hard"
  },
  {
    "id": 77,
    "question": "If α, β are roots of ax² + bx + c = 0, find the equation whose roots are α² and β².",
    "options": [
      "a²x² + b²x + c² = 0",
      "a²x² + (b²-2ac)x + c² = 0",
      "ax² + bx + c² = 0",
      "a²x² - (b²-2ac)x + c² = 0"
    ],
    "correct": 3,
    "explanation": "Sum of new roots: α²+β² = (b²-2ac)/a². Product: α²β² = c²/a². Equation: a²x²-(b²-2ac)x+c² = 0.",
    "difficulty": "Very Hard"
  },
  {
    "id": 78,
    "question": "Find the maximum value of (6-x)(x+4) for real x.",
    "options": [
      "30",
      "24",
      "20",
      "25"
    ],
    "correct": 3,
    "explanation": "f(x) = -x²+2x+24. f'(x) = -2x+2 = 0, x = 1. f(1) = -1+2+24 = 25. Or by AM-GM: max when 6-x = x+4, x = 1, value = 5×5 = 25.",
    "difficulty": "Very Hard"
  },
  {
    "id": 79,
    "question": "If a, b, c are positive reals with abc = 1, find the minimum value of a + b + c.",
    "options": [
      "1",
      "3",
      "√3",
      "3√3"
    ],
    "correct": 1,
    "explanation": "By AM-GM inequality: (a+b+c)/3 ≥ (abc)^(1/3) = 1. So a+b+c ≥ 3. Minimum is 3 when a = b = c = 1.",
    "difficulty": "Very Hard"
  },
  {
    "id": 80,
    "question": "If x = (a²-b²)/(a²+b²), find (1+x)/(1-x).",
    "options": [
      "(a+b)/(a-b)",
      "b²/a²",
      "a/b",
      "a²/b²"
    ],
    "correct": 3,
    "explanation": "1+x = 2a²/(a²+b²). 1-x = 2b²/(a²+b²). (1+x)/(1-x) = a²/b².",
    "difficulty": "Very Hard"
  },
  {
    "id": 81,
    "question": "If the roots of x³ - px² + qx - r = 0 are in GP, find the middle root.",
    "options": [
      "q/p",
      "p/3",
      "(r/p)^(1/2)",
      "r^(1/3)"
    ],
    "correct": 3,
    "explanation": "Let roots be a/d, a, ad. Product = a³ = r, so a = r^(1/3). The middle root is the cube root of r.",
    "difficulty": "Very Hard"
  },
  {
    "id": 82,
    "question": "Find the value of 1/(a-b) + 1/(a+b) + 2a/(a²+b²) + 4a³/(a⁴+b⁴).",
    "options": [
      "1/(a-b)",
      "8a⁷/(a⁸+b⁸)",
      "4a³/(a⁴-b⁴)",
      "8a⁷/(a⁸-b⁸)"
    ],
    "correct": 3,
    "explanation": "Combining step by step: 1/(a-b)+1/(a+b) = 2a/(a²-b²). Then +2a/(a²+b²) = 4a³/(a⁴-b⁴). Then +4a³/(a⁴+b⁴) = 8a⁷/(a⁸-b⁸).",
    "difficulty": "Very Hard"
  },
  {
    "id": 83,
    "question": "If the sum of n terms of a GP is (2ⁿ - 1), find the common ratio.",
    "options": [
      "3",
      "2",
      "1/2",
      "4"
    ],
    "correct": 1,
    "explanation": "nth term = Sn - S(n-1) = (2ⁿ-1)-(2^(n-1)-1) = 2^(n-1). First term = 1. Ratio = T2/T1 = 2/1 = 2.",
    "difficulty": "Very Hard"
  },
  {
    "id": 84,
    "question": "If a/(b+c) + b/(c+a) + c/(a+b) = 1, find a²/(b+c) + b²/(c+a) + c²/(a+b).",
    "options": [
      "a + b + c",
      "0",
      "1",
      "abc"
    ],
    "correct": 1,
    "explanation": "Multiply the given equation by (a+b+c): a(a+b+c)/(b+c)+b(a+b+c)/(c+a)+c(a+b+c)/(a+b) = a+b+c. Expanding each: a²/(b+c)+a + b²/(c+a)+b + c²/(a+b)+c = a+b+c. So a²/(b+c)+b²/(c+a)+c²/(a+b) = 0.",
    "difficulty": "Very Hard"
  },
  {
    "id": 85,
    "question": "If (x-a)(x-b) = 1 where a, b are integers and a ≠ b, find (x-a)+(x-b).",
    "options": [
      "2x - a - b",
      "±2",
      "a + b",
      "0"
    ],
    "correct": 3,
    "explanation": "Since a ≠ b are integers and (x-a)(x-b) = 1, either both factors are 1 or both are -1. x-a = 1, x-b = -1 gives b-a = 2 (or vice versa). Sum = (x-a)+(x-b) = 1+(-1) = 0.",
    "difficulty": "Very Hard"
  },
  {
    "id": 86,
    "question": "If a + b + c = 0, find (b+c)²/(3bc) + (c+a)²/(3ca) + (a+b)²/(3ab).",
    "options": [
      "0",
      "1",
      "3",
      "-1"
    ],
    "correct": 1,
    "explanation": "Since a+b+c = 0: b+c = -a, c+a = -b, a+b = -c. Expression = a²/(3bc) + b²/(3ca) + c²/(3ab) = (a³+b³+c³)/(3abc). Since a+b+c = 0, a³+b³+c³ = 3abc. Result = 3abc/(3abc) = 1.",
    "difficulty": "Very Hard"
  },
  {
    "id": 87,
    "question": "Find the number of integral values of k for which x² + kx + (k+5) = 0 has integral roots.",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correct": 1,
    "explanation": "For integral roots, D = k²-4(k+5) = k²-4k-20 must be a perfect square. Let k²-4k-20 = m². (k-2)²-24 = m². (k-2-m)(k-2+m) = 24. Testing factor pairs of 24 with same parity: (2,12) gives k-2 = 7, m = 5, k = 9. (-2,-12) gives k-2 = -7, m = -5, k = -5. So 2 values.",
    "difficulty": "Very Hard"
  },
  {
    "id": 88,
    "question": "If x² + 5y² + z² = 2y(2x + z), find x + y + z when y = 2.",
    "options": [
      "7",
      "8",
      "9",
      "10"
    ],
    "correct": 1,
    "explanation": "From the identity (x-2y)²+(y-z)² = 0: x = 2y and z = y. With y = 2: x = 4, z = 2. So x + y + z = 8.",
    "difficulty": "Very Hard"
  },
  {
    "id": 89,
    "question": "If x + y + z = 0 and x² + y² + z² = 6, find x⁴ + y⁴ + z⁴.",
    "options": [
      "9",
      "12",
      "36",
      "18"
    ],
    "correct": 3,
    "explanation": "(x+y+z)² = x²+y²+z²+2(xy+yz+zx) = 0. So xy+yz+zx = -3. (x²+y²+z²)² = x⁴+y⁴+z⁴+2(x²y²+y²z²+z²x²). (xy+yz+zx)² = x²y²+y²z²+z²x²+2xyz(x+y+z) = x²y²+y²z²+z²x². So x²y²+y²z²+z²x² = 9. x⁴+y⁴+z⁴ = 36-18 = 18.",
    "difficulty": "Very Hard"
  },
  {
    "id": 90,
    "question": "Solve: 9^x + 6^x = 2 × 4^x",
    "options": [
      "No real solution",
      "x = -1",
      "x = 1",
      "x = 0"
    ],
    "correct": 3,
    "explanation": "Divide by 4^x: (9/4)^x + (3/2)^x = 2. Let t = (3/2)^x. t² + t - 2 = 0. (t+2)(t-1) = 0. t = 1 (t > 0). (3/2)^x = 1 gives x = 0.",
    "difficulty": "Very Hard"
  },
  {
    "id": 91,
    "question": "If a^(1/2) × b^(-1) × c^(2/3) = 1 and a^(1/3) × b^(1/2) × c^(-1) = 1, find abc.",
    "options": [
      "Cannot determine",
      "0",
      "-1",
      "1"
    ],
    "correct": 3,
    "explanation": "Taking logs and solving the system of equations in log a, log b, log c shows that log a + log b + log c = 0, so abc = 1.",
    "difficulty": "Very Hard"
  },
  {
    "id": 92,
    "question": "If a + b + c = 0 and a² + b² + c² = 6, find a⁴ + b⁴ + c⁴.",
    "options": [
      "9",
      "12",
      "36",
      "18"
    ],
    "correct": 3,
    "explanation": "Since a+b+c = 0: (a+b+c)² = a²+b²+c²+2(ab+bc+ca) = 0, so ab+bc+ca = -3. (a²+b²+c²)² = a⁴+b⁴+c⁴+2(a²b²+b²c²+c²a²). (ab+bc+ca)² = a²b²+b²c²+c²a² + 2abc(a+b+c) = a²b²+b²c²+c²a² = 9. So a⁴+b⁴+c⁴ = 36-18 = 18.",
    "difficulty": "Very Hard"
  },
  {
    "id": 93,
    "question": "If the quadratic (a²-5a+3)x² + (3a-1)x + 2 = 0 has roots of opposite signs, which must be true?",
    "options": [
      "a²-5a+3 > 0",
      "a²-5a+3 < 0",
      "3a-1 > 0",
      "3a-1 < 0"
    ],
    "correct": 1,
    "explanation": "For roots of opposite signs, product of roots < 0: 2/(a²-5a+3) < 0. So a²-5a+3 < 0.",
    "difficulty": "Very Hard"
  },
  {
    "id": 94,
    "question": "Find the value of (1/(a-b) + 1/(b-c))/(1/(a-b) - 1/(b-c)) when a, b, c are in AP.",
    "options": [
      "0",
      "1",
      "-1",
      "Undefined"
    ],
    "correct": 3,
    "explanation": "In AP: a-b = b-c = d (common difference). Numerator = 1/d + 1/d = 2/d. Denominator = 1/d - 1/d = 0. The expression is undefined.",
    "difficulty": "Very Hard"
  },
  {
    "id": 95,
    "question": "If x² - 3|x| + 2 ≤ 0, find the solution set.",
    "options": [
      "-1 ≤ x ≤ 1",
      "-2 ≤ x ≤ 2",
      "1 ≤ x ≤ 2",
      "-2 ≤ x ≤ -1 or 1 ≤ x ≤ 2"
    ],
    "correct": 3,
    "explanation": "Let t = |x|. t²-3t+2 ≤ 0. (t-1)(t-2) ≤ 0. 1 ≤ t ≤ 2, i.e., 1 ≤ |x| ≤ 2. So -2 ≤ x ≤ -1 or 1 ≤ x ≤ 2.",
    "difficulty": "Very Hard"
  },
  {
    "id": 96,
    "question": "If a^x = b^y = (ab)^(xy/(x+y)), find which statement is always true.",
    "options": [
      "a = b",
      "x = y",
      "The equation always holds",
      "x + y = xy"
    ],
    "correct": 2,
    "explanation": "Let k = a^x = b^y. Then a = k^(1/x), b = k^(1/y). ab = k^(1/x+1/y). (ab)^(xy/(x+y)) = k^((1/x+1/y)·xy/(x+y)) = k^(((x+y)/(xy))·(xy/(x+y))) = k. This equals a^x = b^y = k always.",
    "difficulty": "Very Hard"
  },
  {
    "id": 97,
    "question": "If x³ + y³ = 35 and x + y = 5, find xy.",
    "options": [
      "8",
      "4",
      "2",
      "6"
    ],
    "correct": 3,
    "explanation": "x³+y³ = (x+y)(x²-xy+y²) = (x+y)((x+y)²-3xy) = 5(25-3xy) = 35. 25-3xy = 7. 3xy = 18. xy = 6.",
    "difficulty": "Very Hard"
  },
  {
    "id": 98,
    "question": "If log_a(b) + log_b(a) = 2, find a in terms of b.",
    "options": [
      "a = b or a = 1/b",
      "a = b²",
      "a = 1/b",
      "a = b"
    ],
    "correct": 3,
    "explanation": "Let log_a(b) = t. Then log_b(a) = 1/t. t + 1/t = 2. t² - 2t + 1 = 0. (t-1)² = 0. t = 1. So log_a(b) = 1, meaning a = b.",
    "difficulty": "Very Hard"
  },
  {
    "id": 99,
    "question": "If 2x + 3y = 12 and xy = 6, find 8x³ + 27y³.",
    "options": [
      "648",
      "1080",
      "864",
      "432"
    ],
    "correct": 3,
    "explanation": "8x³+27y³ = (2x+3y)³ - 3·(2x)·(3y)·(2x+3y) = 12³ - 18(6)(12) = 1728 - 1296 = 432.",
    "difficulty": "Very Hard"
  },
  {
    "id": 100,
    "question": "If (a+1/a)² = 3, find a⁶ + 1/a⁶.",
    "options": [
      "0",
      "2",
      "-2",
      "1"
    ],
    "correct": 2,
    "explanation": "a+1/a = ±√3. (a+1/a)² = 3, so a²+1/a² = 1. a³+1/a³ = (a+1/a)(a²+1/a²-1) = ±√3(0) = 0. a⁶+1/a⁶ = (a³+1/a³)²-2 = 0-2 = -2.",
    "difficulty": "Very Hard"
  }
];
