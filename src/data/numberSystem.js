export const theory = [
  {
    title: "Types of Numbers",
    content: `**Natural Numbers (N):** Counting numbers starting from 1: {1, 2, 3, 4, …}. They do not include 0, fractions, or negative numbers.

**Whole Numbers (W):** Natural numbers including 0: {0, 1, 2, 3, …}.

**Integers (Z):** Whole numbers along with their negatives: {…, −3, −2, −1, 0, 1, 2, 3, …}.

**Rational Numbers (Q):** Numbers that can be expressed as p/q where p and q are integers and q ≠ 0. Examples: 3/4, −7/2, 5 (which is 5/1). Every terminating or repeating decimal is rational.

**Irrational Numbers:** Numbers that cannot be expressed as p/q. Their decimal expansions are non-terminating and non-repeating. Examples: √2, √3, π, e.

**Real Numbers (R):** The union of rational and irrational numbers. Every point on the number line corresponds to a real number.

**Prime Numbers:** Numbers greater than 1 with exactly two factors (1 and itself): 2, 3, 5, 7, 11, 13, …. Note: 2 is the only even prime. 1 is neither prime nor composite.

**Composite Numbers:** Numbers greater than 1 that have more than two factors: 4, 6, 8, 9, 10, ….

**Co-prime Numbers:** Two numbers whose HCF is 1. Example: 8 and 15 are co-prime even though neither is prime.

**Exam tip:** Questions often test edge cases — Is 0 a natural number? (No.) Is 1 prime? (No.) Is √4 irrational? (No, √4 = 2, which is rational.)`
  },
  {
    title: "Divisibility Rules",
    content: `Memorize these rules for rapid elimination of options in MCQs:

| Divisor | Rule |
|---------|------|
| 2 | Last digit is even (0, 2, 4, 6, 8) |
| 3 | Sum of digits is divisible by 3 |
| 4 | Last two digits form a number divisible by 4 |
| 5 | Last digit is 0 or 5 |
| 6 | Divisible by both 2 and 3 |
| 7 | Double the last digit and subtract from remaining number; if result is divisible by 7, so is the original |
| 8 | Last three digits form a number divisible by 8 |
| 9 | Sum of digits is divisible by 9 |
| 11 | Difference between sum of digits at odd positions and sum of digits at even positions is 0 or divisible by 11 |
| 12 | Divisible by both 3 and 4 |
| 25 | Last two digits are 00, 25, 50, or 75 |

**Example for 7:** Is 364 divisible by 7? Last digit = 4, double it = 8. Remaining = 36. 36 − 8 = 28. Since 28 is divisible by 7, yes, 364 is divisible by 7.

**Exam shortcut:** For divisibility by 6, 12, 15, 18 etc., break into co-prime factor pairs and check each.`
  },
  {
    title: "HCF and LCM",
    content: `**HCF (Highest Common Factor):** The largest number that divides all given numbers exactly.
**LCM (Lowest Common Multiple):** The smallest number that is divisible by all given numbers.

**Methods to find HCF:**
1. **Prime Factorization:** Express each number as a product of primes. HCF = product of common prime factors with the lowest powers.
2. **Division Method (Euclidean Algorithm):** Divide the larger by the smaller, then divide the divisor by the remainder. Repeat until remainder = 0. The last divisor is the HCF.

**Methods to find LCM:**
1. **Prime Factorization:** LCM = product of all prime factors with the highest powers.
2. **Division Method:** Arrange numbers in a row. Divide by the smallest prime that divides at least one number. Continue until all reduce to 1. LCM = product of all divisors used.

**Key Relationship:** HCF × LCM = Product of two numbers (valid only for two numbers).

**Properties:**
• HCF of co-prime numbers = 1
• LCM of co-prime numbers = product of the numbers
• HCF always divides the LCM
• HCF of fractions = HCF of numerators / LCM of denominators
• LCM of fractions = LCM of numerators / HCF of denominators

**Exam application:** "Find the largest number that divides a, b, c leaving remainders r₁, r₂, r₃" → HCF of (a−r₁), (b−r₂), (c−r₃).
"Find the smallest number divisible by a, b, c" → LCM(a, b, c).`
  },
  {
    title: "Remainders and Modular Arithmetic",
    content: `**Basic Remainder Theorem:** When a is divided by n, the remainder r satisfies: a = nq + r, where 0 ≤ r < n.

**Key Properties:**
• Remainder of (a + b) ÷ n = Remainder of (Rₐ + R_b) ÷ n
• Remainder of (a × b) ÷ n = Remainder of (Rₐ × R_b) ÷ n
• Remainder of (a − b) ÷ n = Remainder of (Rₐ − R_b) ÷ n (add n if negative)

where Rₐ = remainder when a is divided by n, R_b = remainder when b is divided by n.

**Fermat's Little Theorem:** If p is prime and a is not divisible by p, then a^(p−1) ≡ 1 (mod p).
Example: 2^10 ÷ 11 → 2^10 = (2^10) and since 2^10 ≡ 1 (mod 11), remainder = 1.

**Euler's Theorem:** If HCF(a, n) = 1, then a^φ(n) ≡ 1 (mod n), where φ(n) is Euler's totient function.

**Negative Remainders:** If remainder of a ÷ n = −r, actual remainder = n − r.
Example: 23 ÷ 5 → 23 = 5 × 5 − 2, so remainder = 5 − 2 = 3.

**Exam pattern:** "What is the remainder when large power is divided by small number?" — Use cyclicity of remainders or Fermat's theorem.`
  },
  {
    title: "Factors and Prime Factorization",
    content: `**Fundamental Theorem of Arithmetic:** Every integer greater than 1 can be uniquely expressed as a product of primes (up to order).

If N = p₁^a × p₂^b × p₃^c × …, then:

**Number of factors** = (a+1)(b+1)(c+1)…
**Sum of factors** = [(p₁^(a+1) − 1)/(p₁ − 1)] × [(p₂^(b+1) − 1)/(p₂ − 1)] × …
**Product of factors** = N^(number of factors / 2)
**Number of odd factors:** Ignore factor of 2 entirely, then apply the factor formula to remaining primes.
**Number of even factors** = Total factors − Odd factors.

**Example:** 360 = 2³ × 3² × 5¹
Number of factors = (3+1)(2+1)(1+1) = 24
Number of odd factors = (2+1)(1+1) = 6 (ignore 2³)
Number of even factors = 24 − 6 = 18

**Perfect Square Test:** A number is a perfect square if and only if all prime factor exponents are even. Perfect squares have an odd number of factors.

**Exam shortcut:** To count factors of a large number, first do prime factorization, then use the formula. Do not list factors manually.`
  },
  {
    title: "Unit Digit and Last Two Digits",
    content: `**Unit Digit Cyclicity:** The unit digit of powers of any number follows a cycle:

| Base (unit digit) | Cycle | Period |
|---|---|---|
| 0, 1, 5, 6 | Same digit always | 1 |
| 2 | 2, 4, 8, 6 | 4 |
| 3 | 3, 9, 7, 1 | 4 |
| 4 | 4, 6 | 2 |
| 7 | 7, 9, 3, 1 | 4 |
| 8 | 8, 4, 2, 6 | 4 |
| 9 | 9, 1 | 2 |

**Method:** To find the unit digit of a^n:
1. Note the unit digit of a.
2. Find the cycle length (period).
3. Divide n by the period. The remainder tells you the position in the cycle.
4. If remainder = 0, take the last element of the cycle.

**Example:** Unit digit of 7^243. Cycle of 7: {7, 9, 3, 1}, period = 4. 243 ÷ 4 = 60 remainder 3. Third in cycle = 3. So unit digit = 3.

**Last Two Digits:** For finding last two digits, work modulo 100. Key results:
• Any number ending in 1 raised to any power: last two digits follow a pattern based on the tens digit and the power.
• Numbers ending in 5: always end in 25 or 75 (for odd powers ≥ 2 of numbers ending in 5).
• For other bases, use Euler's theorem since φ(100) = 40, so a^40 ≡ 1 (mod 100) when HCF(a, 100) = 1.

**Exam tip:** Unit digit questions are almost guaranteed in every competitive exam. Master the cyclicity table above.`
  }
];

export const formulas = [
  {
    title: "HCF × LCM Relationship",
    formula: "HCF(a, b) × LCM(a, b) = a × b",
    description: "For any two positive integers a and b, the product of their HCF and LCM equals the product of the numbers. This is valid only for exactly two numbers."
  },
  {
    title: "Number of Factors",
    formula: "If N = p₁^a × p₂^b × p₃^c, then number of factors = (a+1)(b+1)(c+1)",
    description: "Express the number as a product of prime powers and add 1 to each exponent, then multiply. For example, 72 = 2³ × 3² has (3+1)(2+1) = 12 factors."
  },
  {
    title: "Sum of Factors",
    formula: "σ(N) = [(p₁^(a+1)−1)/(p₁−1)] × [(p₂^(b+1)−1)/(p₂−1)] × …",
    description: "The sum of all factors of N where N = p₁^a × p₂^b × …. Each bracket is a geometric series sum for the respective prime."
  },
  {
    title: "Product of Factors",
    formula: "Product of all factors of N = N^(d(N)/2), where d(N) = number of factors",
    description: "Factors pair up to give the number N, so the product of all factors equals N raised to half the number of factors."
  },
  {
    title: "Euler's Totient Function",
    formula: "φ(N) = N × (1 − 1/p₁) × (1 − 1/p₂) × (1 − 1/p₃) × …",
    description: "Counts the number of integers from 1 to N that are co-prime to N. For example, φ(12) = 12 × (1−1/2)(1−1/3) = 4. The co-primes of 12 below 12 are: 1, 5, 7, 11."
  },
  {
    title: "Euler's Theorem",
    formula: "If HCF(a, n) = 1, then a^φ(n) ≡ 1 (mod n)",
    description: "Used to find remainders of large powers. For example, remainder of 7^100 ÷ 10: φ(10) = 4, so 7^4 ≡ 1 (mod 10), and 7^100 = (7^4)^25 ≡ 1 (mod 10)."
  },
  {
    title: "Fermat's Little Theorem",
    formula: "If p is prime and HCF(a, p) = 1, then a^(p−1) ≡ 1 (mod p)",
    description: "A special case of Euler's theorem when the modulus is prime. Useful for finding remainders when dividing by a prime number."
  },
  {
    title: "Wilson's Theorem",
    formula: "(p−1)! ≡ −1 (mod p), i.e., (p−1)! + 1 is divisible by p, for prime p",
    description: "Used to check primality or find remainders of factorials divided by primes. For example, 6! + 1 = 721 is divisible by 7."
  },
  {
    title: "Sum of First n Natural Numbers",
    formula: "1 + 2 + 3 + … + n = n(n+1)/2",
    description: "The sum of the first n natural numbers. For example, 1+2+…+100 = 100×101/2 = 5050."
  },
  {
    title: "Sum of Squares of First n Natural Numbers",
    formula: "1² + 2² + 3² + … + n² = n(n+1)(2n+1)/6",
    description: "Sum of squares formula. For n = 10: 10×11×21/6 = 385."
  },
  {
    title: "Sum of Cubes of First n Natural Numbers",
    formula: "1³ + 2³ + 3³ + … + n³ = [n(n+1)/2]²",
    description: "The sum of cubes equals the square of the sum of the first n natural numbers."
  },
  {
    title: "Number of Primes (Estimation)",
    formula: "Number of primes up to N ≈ N / ln(N)",
    description: "The Prime Number Theorem gives an approximation for the count of primes. There are 25 primes up to 100 and 168 primes up to 1000."
  },
  {
    title: "HCF and LCM of Fractions",
    formula: "HCF = HCF(numerators)/LCM(denominators), LCM = LCM(numerators)/HCF(denominators)",
    description: "To find HCF or LCM of fractions, apply these formulas after reducing each fraction to lowest terms."
  },
  {
    title: "Divisibility by Composite Numbers",
    formula: "A number is divisible by a composite number C if it is divisible by all co-prime factor pairs of C",
    description: "For example, to check divisibility by 12, check divisibility by 3 and 4 (co-prime pair). Do not use 2 and 6 since they share a factor."
  },
  {
    title: "Remainder of a^n divided by (a−1) or (a+1)",
    formula: "a^n mod (a−1) = 1 always; a^n mod (a+1) = 1 if n is even, a mod (a+1) = a if n is odd",
    description: "Since a ≡ 1 (mod a−1), any power of a gives remainder 1 when divided by (a−1). Since a ≡ −1 (mod a+1), the remainder alternates between 1 and a."
  }
];

export const sampleQuestions = [
  {
    id: 1,
    question: "Find the number of factors of 1800.",
    solution: "Step 1: Prime factorize 1800. 1800 = 18 × 100 = (2 × 3²) × (2² × 5²) = 2³ × 3² × 5². Step 2: Apply the factor formula. Number of factors = (3+1)(2+1)(2+1) = 4 × 3 × 3 = 36. Therefore, 1800 has 36 factors."
  },
  {
    id: 2,
    question: "What is the remainder when 2^256 is divided by 17?",
    solution: "Step 1: Since 17 is prime and HCF(2, 17) = 1, apply Fermat's Little Theorem: 2^16 ≡ 1 (mod 17). Step 2: Divide the exponent by 16: 256 = 16 × 16, remainder = 0. Step 3: Since 256 is a multiple of 16, 2^256 = (2^16)^16 ≡ 1^16 = 1 (mod 17). The remainder is 1."
  },
  {
    id: 3,
    question: "Find the largest number that divides 62, 132, and 237 leaving remainders 2, 7, and 12 respectively.",
    solution: "Step 1: Subtract the remainders from each number: 62 − 2 = 60, 132 − 7 = 125, 237 − 12 = 225. Step 2: Find HCF(60, 125, 225). Prime factorizations: 60 = 2² × 3 × 5, 125 = 5³, 225 = 3² × 5². Step 3: HCF = product of common primes with lowest powers = 5¹ = 5. The largest such number is 5."
  },
  {
    id: 4,
    question: "Find the unit digit of 7^395.",
    solution: "Step 1: The unit digit cycle of 7 is: 7, 9, 3, 1 (period = 4). Step 2: Divide the exponent by 4: 395 ÷ 4 = 98 remainder 3. Step 3: The 3rd element in the cycle is 3. Therefore, the unit digit of 7^395 is 3."
  },
  {
    id: 5,
    question: "Two numbers are in the ratio 3:4. Their LCM is 180. Find the numbers.",
    solution: "Step 1: Let the numbers be 3k and 4k. Since 3 and 4 are co-prime, HCF(3k, 4k) = k. Step 2: LCM(3k, 4k) = (3k × 4k) / k = 12k. Step 3: Given LCM = 180, so 12k = 180, which gives k = 15. Step 4: The numbers are 3 × 15 = 45 and 4 × 15 = 60."
  }
];

export const practiceQuestions = [
  {
    "id": 1,
    "question": "What is the number of digits required for numbering a book with 428 pages?",
    "options": [
      "1500",
      "1176",
      "2000",
      "988"
    ],
    "correct": 1,
    "answer": "1176",
    "solution": "Pages 1 to 9: 9 numbers × 1 digit = 9 digits\nPages 10 to 99: 90 numbers × 2 digits = 180 digits\nPages 100 to 428: 329 numbers × 3 digits = 987 digits\nTotal = 9 + 180 + 987 = 1176 digits",
    "exam": "CHSL - 2 July 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 2,
    "question": "What will be the least value of x so that the 5-digit number 627x5 becomes divisible by 9?",
    "options": [
      "7",
      "4",
      "3",
      "9"
    ],
    "correct": 0,
    "answer": "7",
    "solution": "A number is divisible by 9 when its digit sum is a multiple of 9.\nDigit sum of 627x5 = 6 + 2 + 7 + x + 5 = 20 + x\nThe next multiple of 9 after 20 is 27, so x = 7.\nLeast value of x = 7",
    "exam": "CHSL - 1 July 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 3,
    "question": "Find the number when successively divided 3, 5, and 7 leaving the remainder 2, 1, and 3, respectively, and the last quotient is 3.",
    "options": [
      "360",
      "362",
      "365",
      "367"
    ],
    "correct": 2,
    "answer": "365",
    "solution": "Work backwards using dividend = divisor × quotient + remainder.\nLast division (by 7): 7 × 3 + 3 = 24\nDivision by 5: 5 × 24 + 1 = 121\nDivision by 3: 3 × 121 + 2 = 365\nRequired number = 365",
    "exam": "CHSL - 1 July 2024 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 4,
    "question": "If 1234567y is divisible by 11, then what is the value of y?",
    "options": [
      "3",
      "1",
      "4",
      "2"
    ],
    "correct": 2,
    "answer": "4",
    "solution": "Rule of 11: (sum of odd-place digits) − (sum of even-place digits) must be 0 or a multiple of 11.\nIn 1234567y: odd places 1 + 3 + 5 + 7 = 16, even places 2 + 4 + 6 + y = 12 + y\nDifference = 16 − (12 + y) = 4 − y\n4 − y = 0 gives y = 4",
    "exam": "CHSL - 1 July 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 5,
    "question": "The difference between two numbers is 48. The ratio of these two numbers is 7 : 3. What is the sum of the two numbers?",
    "options": [
      "110",
      "90",
      "100",
      "120"
    ],
    "correct": 3,
    "answer": "120",
    "solution": "Let the numbers be 7k and 3k.\nDifference: 7k − 3k = 4k = 48, so k = 12\nNumbers are 84 and 36\nSum = 84 + 36 = 120",
    "exam": "CHSL - 1 July 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 6,
    "question": "M varies inversely as (N² + 3). If M = 3 when N = 3, then what will be the value of M when N² = 69?",
    "options": [
      "1/2",
      "1",
      "√69",
      "1/4"
    ],
    "correct": 0,
    "answer": "1/2",
    "solution": "Inverse variation: M = k/(N² + 3)\nWith N = 3, M = 3: 3 = k/(9 + 3), so k = 36\nWhen N² = 69: M = 36/(69 + 3) = 36/72\nM = 1/2",
    "exam": "CHSL - 1 July 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 7,
    "question": "Find the lowest positive value of (c − b) such that the 7-digit number 1738b9c is divisible by 12.",
    "options": [
      "4",
      "2",
      "1",
      "7"
    ],
    "correct": 2,
    "answer": "1",
    "solution": "Divisible by 12 means divisible by both 4 and 3.\nRule of 4: last two digits 9c must be a multiple of 4, so c = 2 or 6.\nRule of 3: digit sum 1 + 7 + 3 + 8 + 9 + b + c = 28 + b + c must be a multiple of 3.\nc = 2: 30 + b needs b = 0, 3, 6, 9, so c − b is at most 2.\nc = 6: 34 + b needs b = 2, 5, 8; b = 5 gives c − b = 1.\nCheck: 1738596 = 12 × 144883.\nLowest positive value of c − b = 1",
    "exam": "CHSL - 1 July 2024 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 8,
    "question": "The sum of two numbers is 28 and the sum of their squares is 528. Find the square root of the product of both the numbers.",
    "options": [
      "4√2",
      "6√2",
      "2√2",
      "8√2"
    ],
    "correct": 3,
    "answer": "8√2",
    "solution": "x + y = 28 and x² + y² = 528\n(x + y)² = x² + y² + 2xy, so 784 = 528 + 2xy\n2xy = 256, so xy = 128\n√(xy) = √128 = 8√2",
    "exam": "CPO - 28 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 9,
    "question": "For what value of A, 2545A is divisible by 8?",
    "options": [
      "5",
      "4",
      "2",
      "6"
    ],
    "correct": 3,
    "answer": "6",
    "solution": "Rule of 8: the last three digits must form a multiple of 8.\nLast three digits of 2545A are 45A.\nMultiples of 8 between 450 and 459: only 456 (= 8 × 57)\nSo A = 6",
    "exam": "GD Con - 29 Feb 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 10,
    "question": "What is the least number, which when divided by 15, 80, 20 and 75 leaves remainder 14 in each case?",
    "options": [
      "1455",
      "1245",
      "1214",
      "1244"
    ],
    "correct": 2,
    "answer": "1214",
    "solution": "15 = 3 × 5, 80 = 2⁴ × 5, 20 = 2² × 5, 75 = 3 × 5²\nLCM = 2⁴ × 3 × 5² = 1200\nSame remainder 14 each time, so number = LCM + 14\nLeast number = 1200 + 14 = 1214",
    "exam": "GD Con - 29 Feb 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 11,
    "question": "What is the smallest perfect square which is divisible by both 12 and 5?",
    "options": [
      "4900",
      "2500",
      "900",
      "3600"
    ],
    "correct": 2,
    "answer": "900",
    "solution": "The square must be a multiple of LCM(12, 5) = 60.\n60 = 2² × 3 × 5; the powers of 3 and 5 are odd.\nMultiply by 3 × 5 = 15 to make every power even.\nSmallest perfect square = 60 × 15 = 900 (= 30²)",
    "exam": "GD Con - 29 Feb 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 12,
    "question": "The product of the two numbers is 4107. If the HCF of these numbers is 37, then find the L.C.M.",
    "options": [
      "94",
      "74",
      "111",
      "80"
    ],
    "correct": 2,
    "answer": "111",
    "solution": "Product of two numbers = HCF × LCM\n4107 = 37 × LCM\nLCM = 4107 ÷ 37 = 111",
    "exam": "GD Con - 29 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 13,
    "question": "The numerator of a fraction is increased by 88% and the denominator is increased by 55%. The value of the fraction becomes 1504/775. What is the original fraction?",
    "options": [
      "8/5",
      "2/7",
      "7/2",
      "5/8"
    ],
    "correct": 0,
    "answer": "8/5",
    "solution": "Let the fraction be x/y.\nNew fraction = (1.88x)/(1.55y) = 1504/775\nx/y = (1504/775) × (155/188)\n1504/188 = 8 and 155/775 = 1/5\nx/y = 8/5",
    "exam": "GD Con - 29 Feb 2024 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 14,
    "question": "What is the smallest number that is a multiple of 13, 15, 4, 21 and 2?",
    "options": [
      "2378",
      "3340",
      "1580",
      "5460"
    ],
    "correct": 3,
    "answer": "5460",
    "solution": "The smallest common multiple is the LCM.\n13 = 13, 15 = 3 × 5, 4 = 2², 21 = 3 × 7, 2 = 2\nLCM = 2² × 3 × 5 × 7 × 13\nLCM = 5460",
    "exam": "GD Con - 29 Feb 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 15,
    "question": "The number 5769116 is divisible by which of the following numbers?",
    "options": [
      "4",
      "5",
      "12",
      "8"
    ],
    "correct": 0,
    "answer": "4",
    "solution": "Rule of 4: last two digits 16 are divisible by 4, so 5769116 is divisible by 4.\nRule of 3: digit sum 5 + 7 + 6 + 9 + 1 + 1 + 6 = 35, not a multiple of 3, so not divisible by 3 or 12.\nLast digit is 6, so not divisible by 5.\nLast three digits 116 are not divisible by 8.\nAnswer: 4",
    "exam": "CGL Tier II - 2 March 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 16,
    "question": "The number 2918245 is divisible by which of the following numbers?",
    "options": [
      "3",
      "11",
      "12",
      "9"
    ],
    "correct": 1,
    "answer": "11",
    "solution": "Rule of 11 for 2918245: odd-place digits (from right) 5 + 2 + 1 + 2 = 10, even-place digits 4 + 8 + 9 = 21\nDifference = 21 − 10 = 11, a multiple of 11, so divisible by 11.\nDigit sum = 31, not a multiple of 3, so not divisible by 3, 9 or 12.\nAnswer: 11",
    "exam": "CGL Tier II - 3 March 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 17,
    "question": "The largest three-digit number that gives the same remainder 2 when divided by 3, 5, and 9 is ______.",
    "options": [
      "999",
      "984",
      "998",
      "992"
    ],
    "correct": 3,
    "answer": "992",
    "solution": "Required number = multiple of LCM(3, 5, 9) + 2\nLCM(3, 5, 9) = 45\nLargest multiple of 45 with 3 digits that keeps the result ≤ 999: 45 × 22 = 990\nNumber = 990 + 2 = 992",
    "exam": "CGL Tier II - 7 March 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 19,
    "question": "Which of the following numbers is divisible by 11?",
    "options": [
      "5214341",
      "5648741",
      "6598321",
      "2378965"
    ],
    "correct": 0,
    "answer": "5214341",
    "solution": "A number is divisible by 11 when (sum of digits in odd places) − (sum of digits in even places) is 0 or a multiple of 11.\n5214341: odd-place digits 5 + 1 + 3 + 1 = 10; even-place digits 2 + 4 + 4 = 10.\nDifference = 10 − 10 = 0.\nSo 5214341 is divisible by 11.",
    "exam": "CGL Tier II - 7 March 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 20,
    "question": "The number 1254216 is divisible by which of the following numbers?",
    "options": [
      "5",
      "11",
      "16",
      "8"
    ],
    "correct": 3,
    "answer": "8",
    "solution": "A number is divisible by 8 when the number formed by its last three digits is divisible by 8.\nLast three digits of 1254216 are 216.\n216 ÷ 8 = 27 exactly.\nSo 1254216 is divisible by 8.",
    "exam": "CGL Tier II - 6 March 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 21,
    "question": "If the highest common factor (HCF) of x and y is 15, then the HCF of 36x² − 81y² and 81x² − 9y² is divisible by ______.",
    "options": [
      "135",
      "120",
      "180",
      "90"
    ],
    "correct": 0,
    "answer": "135",
    "solution": "HCF of x and y is 15, so write x = 15a and y = 15b.\n36x² − 81y² = 9(4x² − 9y²) = 9 × 225(4a² − 9b²) = 2025(4a² − 9b²).\n81x² − 9y² = 9(9x² − y²) = 9 × 225(9a² − b²) = 2025(9a² − b²).\nSo 2025 is a common factor, and the HCF is a multiple of 2025.\n2025 = 135 × 15, while 120, 180 and 90 do not divide 2025.\nHence the HCF is divisible by 135.",
    "exam": "CGL Tier II - 6 March 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 22,
    "question": "The value of (0.7×0.7×0.7 + 0.3×0.3×0.3)/(0.7×0.7 − 0.7×0.3 + 0.3×0.3) is ______.",
    "options": [
      "2",
      "1",
      "3",
      "-1"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "Let a = 0.7 and b = 0.3.\nNumerator = a³ + b³ and denominator = a² − ab + b².\nUse a³ + b³ = (a + b)(a² − ab + b²).\nSo the expression = a + b = 0.7 + 0.3 = 1.",
    "exam": "CGL Tier II - 7 March 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 23,
    "question": "A six-digit number 11p9q4 is divisible by 24. The greatest possible value for pq is:",
    "options": [
      "56",
      "68",
      "42",
      "32"
    ],
    "correct": 0,
    "answer": "56",
    "solution": "11p9q4 divisible by 24 means divisible by both 8 and 3.\nFor 8: last three digits 9q4 must be divisible by 8, so q = 0, 4 or 8; take the largest, q = 8 (984 ÷ 8 = 123).\nFor 3: digit sum 1 + 1 + p + 9 + 8 + 4 = 23 + p must be a multiple of 3, so p = 1, 4 or 7; take p = 7.\nMaximum p × q = 7 × 8 = 56.",
    "exam": "CGL Tier II - 26 Oct 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 24,
    "question": "An 11-digit number 7823326867X is divisible by 18. What is the value of X?",
    "options": [
      "6",
      "4",
      "8",
      "2"
    ],
    "correct": 3,
    "answer": "2",
    "solution": "Divisible by 18 means divisible by both 2 and 9.\nFor 2, X must be even.\nDigit sum of 7823326867X = 7 + 8 + 2 + 3 + 3 + 2 + 6 + 8 + 6 + 7 + X = 52 + X.\nFor 9, 52 + X must be a multiple of 9, so X = 2 (54).\nX = 2 is even, so X = 2.",
    "exam": "CGL - 19 July 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 25,
    "question": "6^25 + 6^26 + 6^27 + 6^28 is divisible by:",
    "options": [
      "256",
      "254",
      "255",
      "259"
    ],
    "correct": 3,
    "answer": "259",
    "solution": "Take 6²⁵ common: 6²⁵ + 6²⁶ + 6²⁷ + 6²⁸ = 6²⁵(1 + 6 + 6² + 6³).\n1 + 6 + 36 + 216 = 259.\nSo the sum = 6²⁵ × 259.\nHence it is divisible by 259.",
    "exam": "CGL - 14 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 26,
    "question": "What will be the remainder when (265)^4081 + 9 is divided by 266?",
    "options": [
      "8",
      "6",
      "1",
      "9"
    ],
    "correct": 0,
    "answer": "8",
    "solution": "Write 265 = 266 − 1.\nSo 265^4081 leaves the same remainder as (−1)^4081 = −1 when divided by 266.\nAdd 9: remainder = −1 + 9 = 8.\nRequired remainder = 8.",
    "exam": "CGL - 14 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 27,
    "question": "Find the smallest number that can be subtracted from 148109326 so that it becomes divisible by 8.",
    "options": [
      "4",
      "8",
      "6",
      "10"
    ],
    "correct": 2,
    "answer": "6",
    "solution": "Divisibility by 8 depends on the last three digits.\nLast three digits of 148109326 are 326.\n326 = 8 × 40 + 6, so the remainder is 6.\nSubtract 6 to get a multiple of 8: least number to subtract = 6.",
    "exam": "CGL - 17 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 28,
    "question": "Find the sum of 3 + 3² + 3³ + ........ + 3^8",
    "options": [
      "6561",
      "6560",
      "9840",
      "3280"
    ],
    "correct": 2,
    "answer": "9840",
    "solution": "3 + 3² + … + 3⁸ is a G.P. with a = 3, r = 3, n = 8.\nSum = a(rⁿ − 1)/(r − 1) = 3(3⁸ − 1)/(3 − 1).\n3⁸ = 6561, so 3⁸ − 1 = 6560.\nSum = 3 × 6560/2 = 9840.",
    "exam": "CGL - 17 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 29,
    "question": "The cube of the difference between two given natural numbers is 1728, while the product of these two given numbers is 108. Find the sum of the cubes of these two given numbers.",
    "options": [
      "6048",
      "5616",
      "6024",
      "5832"
    ],
    "correct": 0,
    "answer": "6048",
    "solution": "Cube of the difference is 1728, so difference = 12; product = 108.\nTry numbers 18 and 6: 18 − 6 = 12 and 18 × 6 = 108.\nSum of cubes = 18³ + 6³ = 5832 + 216.\nRequired sum = 6048.",
    "exam": "CGL - 18 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 30,
    "question": "The cube of the difference between two given natural numbers is 1728, while the product of these two given numbers is 108. Find the positive difference between the cubes of these two given numbers.",
    "options": [
      "4104",
      "5616",
      "2160",
      "5626"
    ],
    "correct": 1,
    "answer": "5616",
    "solution": "Difference cubed = 1728, so difference = 12; product = 108.\nThe numbers 18 and 6 satisfy both (18 − 6 = 12, 18 × 6 = 108).\n18³ = 5832 and 6³ = 216.\nDifference of cubes = 5832 − 216 = 5616.",
    "exam": "CGL - 18 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 31,
    "question": "Which of the following numbers will completely divide 4^12 + 4^13 + 4^14 + 4^15?",
    "options": [
      "3",
      "7",
      "11",
      "17"
    ],
    "correct": 3,
    "answer": "17",
    "solution": "Take 4¹² common: 4¹² + 4¹³ + 4¹⁴ + 4¹⁵ = 4¹²(1 + 4 + 16 + 64).\n1 + 4 + 16 + 64 = 85 = 17 × 5.\nSo the sum = 4¹² × 5 × 17.\nHence it is divisible by 17.",
    "exam": "CGL - 18 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 32,
    "question": "Which of the following numbers is divisible by 24?",
    "options": [
      "52668",
      "49512",
      "64760",
      "26968"
    ],
    "correct": 1,
    "answer": "49512",
    "solution": "Divisible by 24 means divisible by both 3 and 8.\n49512: last three digits 512 = 8 × 64, so divisible by 8.\nDigit sum 4 + 9 + 5 + 1 + 2 = 21, a multiple of 3.\nSo 49512 is divisible by 24.",
    "exam": "CGL - 18 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 33,
    "question": "The smallest number added to 888 so that it is exactly divisible by 35 is:",
    "options": [
      "22",
      "23",
      "20",
      "21"
    ],
    "correct": 0,
    "answer": "22",
    "solution": "888 = 35 × 25 + 13, so the remainder is 13.\nTo reach the next multiple of 35, add 35 − 13 = 22.\n888 + 22 = 910 = 35 × 26.\nLeast number to add = 22.",
    "exam": "CGL - 18 July 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 34,
    "question": "The square of the difference between two given natural numbers is 324, while the product of these two given numbers is 144. Find the positive difference between the squares of these two given numbers.",
    "options": [
      "630",
      "540",
      "450",
      "360"
    ],
    "correct": 1,
    "answer": "540",
    "solution": "Let the numbers be x and y with (x − y)² = 324 and xy = 144.\nSo x − y = 18.\n(x + y)² = (x − y)² + 4xy = 324 + 576 = 900, so x + y = 30.\nThen x = 24 and y = 6.\nx² − y² = 576 − 36 = 540.",
    "exam": "CGL - 18 July 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 35,
    "question": "Which number among 24963, 24973, 24983 and 24993 is divisible by 7?",
    "options": [
      "24973",
      "24983",
      "24963",
      "24993"
    ],
    "correct": 1,
    "answer": "24983",
    "solution": "Test for 7: double the last digit and subtract it from the rest; the result must be a multiple of 7.\n24963: 2496 − 6 = 2490, not a multiple of 7.\n24973: 2497 − 6 = 2491, not a multiple of 7.\n24983: 2498 − 6 = 2492 = 7 × 356, a multiple of 7.\n24993: 2499 − 6 = 2493, not a multiple of 7.\nSo 24983 is divisible by 7 (24983 = 7 × 3569).",
    "exam": "CGL - 18 July 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 36,
    "question": "Which of the following numbers is divisible by 36?",
    "options": [
      "47502",
      "29412",
      "54732",
      "87064"
    ],
    "correct": 1,
    "answer": "29412",
    "solution": "Divisible by 36 means divisible by both 4 and 9.\n47502: last two digits 02 not divisible by 4, so rejected.\n29412: last two digits 12 divisible by 4; digit sum 2 + 9 + 4 + 1 + 2 = 18 divisible by 9.\nSo 29412 is divisible by 36.",
    "exam": "CGL - 18 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 37,
    "question": "How many of the following numbers are divisible by 132?\n660, 754, 924, 1452, 1526, 1980, 2045 and 2170",
    "options": [
      "3",
      "6",
      "5",
      "4"
    ],
    "correct": 3,
    "answer": "4",
    "solution": "132 = 3 × 4 × 11, so a number must be divisible by 3, 4 and 11.\n660 = 132 × 5, 924 = 132 × 7, 1452 = 132 × 11, 1980 = 132 × 15 — all divisible.\n754 = 2 × 13 × 29, 1526 = 2 × 7 × 109, 2045 = 5 × 409, 2170 = 2 × 5 × 7 × 31 — not divisible.\nSo 4 numbers are divisible by 132.",
    "exam": "CGL - 17 July 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 38,
    "question": "The product of 277 and 323 is:",
    "options": [
      "89471",
      "88471",
      "91371",
      "89391"
    ],
    "correct": 0,
    "answer": "89471",
    "solution": "Write 277 = 300 − 23 and 323 = 300 + 23.\nUse (a − b)(a + b) = a² − b².\n277 × 323 = 300² − 23² = 90000 − 529.\nResult = 89471.",
    "exam": "CGL - 17 July 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 39,
    "question": "During a division, Pranjal mistakenly took as the dividend a number that was 10% more than the original dividend. He also mistakenly took as the divisor a number that was 25% more than the original divisor. If the correct quotient of the original division problem was 25 and the remainder was 0, what was the quotient that Pranjal obtained, assuming his calculations had no error?",
    "options": [
      "21.75",
      "21.25",
      "28.75",
      "22"
    ],
    "correct": 3,
    "answer": "22",
    "solution": "Let the true dividend be D and divisor V; true quotient D/V = 25 (no remainder).\nPranjal used dividend 1.10D and divisor 1.25V.\nHis quotient = 1.10D/1.25V = (1.10/1.25) × 25.\n= 27.5/1.25 = 22.",
    "exam": "CGL - 17 July 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 40,
    "question": "A six-digit number is divisible by 33. If 54 is added to the number, then the new number formed will also be divisible by:",
    "options": [
      "3",
      "2",
      "5",
      "7"
    ],
    "correct": 0,
    "answer": "3",
    "solution": "A number divisible by 33 can be written as 33q.\nAfter adding 54 it becomes 33q + 54.\n33q + 54 = 3(11q + 18).\nSo the new number is surely divisible by 3.",
    "exam": "CGL - 17 July 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 41,
    "question": "Which of the following numbers is divisible by 9?",
    "options": [
      "83061",
      "29568",
      "78432",
      "47695"
    ],
    "correct": 0,
    "answer": "83061",
    "solution": "A number is divisible by 9 when its digit sum is divisible by 9.\n83061: 8 + 3 + 0 + 6 + 1 = 18, divisible by 9.\n29568: sum 30; 78432: sum 24; 47695: sum 31 — none divisible by 9.\nAnswer: 83061.",
    "exam": "CGL - 20 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 42,
    "question": "Which of the following numbers is divisible by 11?",
    "options": [
      "97174",
      "56923",
      "63962",
      "17295"
    ],
    "correct": 0,
    "answer": "97174",
    "solution": "Test for 11: (sum of odd-place digits) − (sum of even-place digits) must be 0 or a multiple of 11.\n97174: (9 + 1 + 4) − (7 + 7) = 14 − 14 = 0, divisible.\n56923: 17 − 8 = 9; 63962: 17 − 9 = 8; 17295: 8 − 16 = −8 — not divisible.\nAnswer: 97174.",
    "exam": "CGL - 20 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 43,
    "question": "The square of the sum of two given natural numbers is 784, while the product of the two given numbers is 192. Find the positive difference between the squares of these two given numbers.",
    "options": [
      "512",
      "122",
      "400",
      "112"
    ],
    "correct": 3,
    "answer": "112",
    "solution": "(x + y)² = 784, so x + y = 28.\nx² + y² = 784 − 2 × 192 = 400.\n(x − y)² = x² + y² − 2xy = 400 − 384 = 16, so x − y = 4.\nx² − y² = (x + y)(x − y) = 28 × 4 = 112.",
    "exam": "CGL - 20 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 44,
    "question": "What is the sum of the divisors of 484 that are perfect squares?",
    "options": [
      "125",
      "35",
      "610",
      "13"
    ],
    "correct": 2,
    "answer": "610",
    "solution": "484 = 2² × 11².\nFactors of 484 that are perfect squares: 1, 4, 121, 484.\nSum = 1 + 4 + 121 + 484 = 610.",
    "exam": "CGL - 20 July 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 45,
    "question": "Which number among 98984, 98992, 98998 and 99008 is NOT divisible by 8?",
    "options": [
      "98998",
      "98992",
      "98984",
      "99008"
    ],
    "correct": 0,
    "answer": "98998",
    "solution": "A number is divisible by 8 when its last three digits are divisible by 8.\n98984 (984 = 8 × 123), 98992 (992 = 8 × 124), 99008 (008 = 8 × 1) are divisible.\n98998: 998 = 8 × 124 + 6, not divisible.\nAnswer: 98998.",
    "exam": "CGL - 19 July 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 46,
    "question": "The cube of the sum of two given numbers is 1728, while the product of the two given numbers is 32. Find the sum of the cubes of the two given numbers.",
    "options": [
      "576",
      "260",
      "640",
      "512"
    ],
    "correct": 0,
    "answer": "576",
    "solution": "(x + y)³ = 1728, so x + y = 12; xy = 32.\nNumbers with sum 12 and product 32 are 8 and 4.\nx³ + y³ = 8³ + 4³ = 512 + 64 = 576.\n(Check: (x + y)³ − 3xy(x + y) = 1728 − 1152 = 576.)",
    "exam": "CGL - 19 July 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 47,
    "question": "When m is divided by 7, the remainder is 5. When 3m is divided by 7, the remainder is:",
    "options": [
      "3",
      "2",
      "1",
      "0"
    ],
    "correct": 2,
    "answer": "1",
    "solution": "m leaves remainder 5 when divided by 7, so take m = 7 + 5 = 12.\n3m = 36.\n36 = 7 × 5 + 1.\nRemainder = 1 (in general 3 × 5 = 15 leaves 1 on division by 7).",
    "exam": "CGL - 19 July 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 48,
    "question": "Which number among 34623, 34716, 34782 and 34783 is NOT divisible by 3?",
    "options": [
      "34716",
      "34783",
      "34623",
      "34782"
    ],
    "correct": 1,
    "answer": "34783",
    "solution": "A number is divisible by 3 when its digit sum is a multiple of 3.\n34623 → 18, 34716 → 21, 34782 → 24: all multiples of 3.\n34783 → 3 + 4 + 7 + 8 + 3 = 25, not a multiple of 3.\nSo 34783 is not divisible by 3.",
    "exam": "CGL - 19 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 49,
    "question": "The square of 72 is equal to the product of 216 and a number. Find the number.",
    "options": [
      "36",
      "18",
      "24",
      "48"
    ],
    "correct": 2,
    "answer": "24",
    "solution": "Let the number be N.\n72² = 216 × N.\nN = 5184/216.\nN = 24.",
    "exam": "CGL - 20 July 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 50,
    "question": "While solving a question, Suhas mistakenly took as dividend a number which was 10% less than the original dividend. He also mistakenly took as divisor a number which was 20% less than the original divisor. If the correct quotient of the original question of division was 24 and the remainder was 0, then what quotient did Suhas obtain, assuming there was no error in his calculations?",
    "options": [
      "27",
      "21.6",
      "26.4",
      "30"
    ],
    "correct": 0,
    "answer": "27",
    "solution": "Correct division: D = 24d (quotient 24, remainder 0).\nWrong dividend = 0.9D (10% less); wrong divisor = 0.8d (20% less).\nWrong quotient = 0.9D/0.8d = (9/8) × (D/d).\n= (9/8) × 24 = 27.",
    "exam": "CGL - 19 July 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 51,
    "question": "Which of the following numbers is divisible by 36?",
    "options": [
      "8840",
      "1542",
      "96272",
      "55512"
    ],
    "correct": 3,
    "answer": "55512",
    "solution": "Divisible by 36 means divisible by both 4 and 9.\n8840: last two 40 divisible by 4, digit sum 20 not divisible by 9.\n1542: 42 not divisible by 4.\n96272: 72 divisible by 4, digit sum 26 not divisible by 9.\n55512: 12 divisible by 4, digit sum 18 divisible by 9 — so 55512.",
    "exam": "CGL - 19 July 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 52,
    "question": "Which number among 34936, 35508, 35580, and 36508 is divisible by 33?",
    "options": [
      "35508",
      "35580",
      "36508",
      "34936"
    ],
    "correct": 0,
    "answer": "35508",
    "solution": "Divisible by 33 means divisible by both 3 and 11.\n34936: digit sum 25, not divisible by 3.\n35508: digit sum 21, divisible by 3.\n11 test for 35508: (3 + 5 + 8) − (5 + 0) = 11, divisible by 11.\nSo 35508 is divisible by 33 (35508 = 33 × 1076).",
    "exam": "CGL - 20 July 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 53,
    "question": "The sum of the two numbers is 98. The difference between the two numbers is 28. Find one of the two numbers.",
    "options": [
      "32",
      "62",
      "58",
      "35"
    ],
    "correct": 3,
    "answer": "35",
    "solution": "Let the numbers be X and Y (X > Y): X + Y = 98 and X − Y = 28.\nAdding: 2X = 126, so X = 63.\nY = 98 − 63 = 35.\nThe smaller number is 35.",
    "exam": "CGL - 19 July 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 54,
    "question": "Which of the numbers 9592450, 9592330, 9592885 and 9592741 is divisible by 11?",
    "options": [
      "9592885",
      "9592741",
      "9592450",
      "9592330"
    ],
    "correct": 3,
    "answer": "9592330",
    "solution": "Test for 11: (sum of odd-place digits) − (sum of even-place digits) must be 0 or a multiple of 11.\n9592450: (9 + 9 + 4 + 0) − (5 + 2 + 5) = 22 − 12 = 10, not divisible.\n9592330: (9 + 9 + 3 + 0) − (5 + 2 + 3) = 21 − 10 = 11, divisible.\nAnswer: 9592330.",
    "exam": "CGL - 19 July 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 55,
    "question": "What is the correct descending order of the following ratios? (17/30), (7/15), (27/50), (11/20)",
    "options": [
      "11/20 > 17/30 > 27/50 > 7/15",
      "17/30 > 11/20 > 27/50 > 7/15",
      "17/30 > 27/50 > 11/20 > 7/15",
      "7/15 > 11/20 > 27/50 > 17/30"
    ],
    "correct": 1,
    "answer": "17/30 > 11/20 > 27/50 > 7/15",
    "solution": "Convert each fraction to a decimal.\n17/30 ≈ 0.567, 11/20 = 0.55, 27/50 = 0.54, 7/15 ≈ 0.467.\nArrange from largest to smallest.\nDescending order: 17/30 > 11/20 > 27/50 > 7/15.",
    "exam": "CHSL Tier II - 26 Jun 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 56,
    "question": "How many whole numbers lie between 11² and 12²?",
    "options": [
      "23",
      "24",
      "21",
      "22"
    ],
    "correct": 3,
    "answer": "22",
    "solution": "Between n² and (n + 1)² there are (n + 1)² − n² − 1 = 2n natural numbers.\nHere n = 11 (between 11² = 121 and 12² = 144).\nCount = 2 × 11 = 22.",
    "exam": "CHSL Tier II - 26 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 57,
    "question": "A number is divisible by 3 only when:",
    "options": [
      "the difference of the sum of the odd and the even digits is divisible by 3",
      "the sum of its digits is divisible by 3",
      "the last digit is divisible by 3",
      "the last two digits are divisible by 3"
    ],
    "correct": 1,
    "answer": "the sum of its digits is divisible by 3",
    "solution": "Divisibility rule of 3: a number is divisible by 3 exactly when the sum of its digits is divisible by 3.\nExample: 222 has digit sum 2 + 2 + 2 = 6, and 6 ÷ 3 = 2.\nSo 222 is divisible by 3.",
    "exam": "CHSL Tier II - 26 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 58,
    "question": "Which of the following numbers is not divisible by 6.",
    "options": [
      "1,97,232",
      "9,72,132",
      "8,00,552",
      "17,90,184"
    ],
    "correct": 2,
    "answer": "8,00,552",
    "solution": "A number is divisible by 6 only if it is divisible by both 2 and 3.\nOptions 1 and 2 are even and have digit sum 24, so they are divisible by 6.\n8,00,552 is even but its digit sum is 8 + 0 + 0 + 5 + 5 + 2 = 20, not a multiple of 3.\nSo 8,00,552 is not divisible by 6.",
    "exam": "CHSL - 02 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 59,
    "question": "Which of the following number is NOT divisible by 11?",
    "options": [
      "1735624",
      "752563",
      "1661308",
      "1904529"
    ],
    "correct": 1,
    "answer": "752563",
    "solution": "Test for 11: (sum of odd-place digits) − (sum of even-place digits) must be 0 or a multiple of 11.\n1735624: (1 + 3 + 6 + 4) − (7 + 5 + 2) = 14 − 14 = 0, divisible.\n752563: (7 + 2 + 6) − (5 + 5 + 3) = 15 − 13 = 2, not divisible.\nSo 752563 is not divisible by 11.",
    "exam": "CHSL - 02 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 60,
    "question": "Which of the following is the nearest number to 13051 and is divisible by 9?",
    "options": [
      "13057",
      "13056",
      "13059",
      "13058"
    ],
    "correct": 2,
    "answer": "13059",
    "solution": "Digit sum of 13051 = 1 + 3 + 0 + 5 + 1 = 10, so 13051 is not divisible by 9.\nAdding 8 makes the digit sum 18, a multiple of 9.\n13051 + 8 = 13059 = 9 × 1451.\nAmong the given options the answer is 13059 (note: 13050, digit sum 9, would be nearer if it were offered).",
    "exam": "CHSL - 02 Aug 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 61,
    "question": "A number when divided by 78 gives the quotient 280 and the remainder 0. If the same number is divided by 65, what will be the value of the remainder?",
    "options": [
      "1",
      "3",
      "0",
      "2"
    ],
    "correct": 2,
    "answer": "0",
    "solution": "Number = divisor × quotient + remainder = 78 × 280 + 0 = 21840.\n21840 = 65 × 336.\nSo dividing by 65 leaves remainder 0.\n(Also, 78 × 280 = 2 × 3 × 13 × 280 contains 13 × 5 = 65.)",
    "exam": "CHSL - 02 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 62,
    "question": "What is the least value of x + y, if the 10-digit number 780x533y24 is divisible by 88?",
    "options": [
      "4",
      "3",
      "1",
      "2"
    ],
    "correct": 3,
    "answer": "2",
    "solution": "88 = 8 × 11, so 780x533y24 must be divisible by 8 and 11.\nFor 8: last three digits y24 must be divisible by 8, so y is even.\nFor 11: (7 + 0 + 5 + 3 + 2) − (8 + x + 3 + y + 4) = 17 − (15 + x + y) = 2 − (x + y) must be 0 or a multiple of 11.\nSo x + y = 2 (or 13); the least value is 2, e.g. x = 0, y = 2 gives 7800533224 = 88 × 88642423.",
    "exam": "CHSL - 03 Aug 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 63,
    "question": "The divisor is 10 times the quotient and 5 times the remainder in a division sum. What is the dividend if the remainder is 46?",
    "options": [
      "5972",
      "4286",
      "4874",
      "5336"
    ],
    "correct": 3,
    "answer": "5336",
    "solution": "Remainder = 46.\nDivisor = 5 × remainder = 5 × 46 = 230.\nQuotient = divisor/10 = 23.\nDividend = 230 × 23 + 46 = 5290 + 46 = 5336.",
    "exam": "CHSL - 03 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 64,
    "question": "What is the largest five-digit number exactly divisible by 88?",
    "options": [
      "99992",
      "99986",
      "99984",
      "99968"
    ],
    "correct": 3,
    "answer": "99968",
    "solution": "Largest five-digit number = 99999.\n99999 ÷ 88 leaves remainder 31 (88 × 1136 = 99968).\nSubtract the remainder: 99999 − 31 = 99968.\nLargest five-digit number divisible by 88 = 99968.",
    "exam": "CHSL - 04 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 65,
    "question": "When a number is divided by 7, leaves 1 as the remainder. When the cube of this number is divided by 7, what will be the remainder?",
    "options": [
      "4",
      "2",
      "3",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "The number leaves remainder 1 when divided by 7; take it as 8.\nIts cube is 8³ = 512.\n512 = 7 × 73 + 1.\nRemainder = 1 (in general 1³ = 1).",
    "exam": "CHSL - 04 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 66,
    "question": "What is the least value of x for which the number 712x816 is divisible by 12?",
    "options": [
      "4",
      "1",
      "0",
      "2"
    ],
    "correct": 3,
    "answer": "2",
    "solution": "Divisible by 12 means divisible by both 4 and 3.\nLast two digits 16 are divisible by 4.\nDigit sum = 7 + 1 + 2 + x + 8 + 1 + 6 = 25 + x must be a multiple of 3.\nSo x = 2 (or 5, 8); among the options x = 2.",
    "exam": "CHSL - 4 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 67,
    "question": "The largest number of four digits that is exactly divisible by 17 and 36 is:",
    "options": [
      "7956",
      "9180",
      "9792",
      "8568"
    ],
    "correct": 2,
    "answer": "9792",
    "solution": "17 is prime and 36 = 2² × 3², so LCM = 17 × 36 = 612.\nGreatest four-digit number = 9999.\n9999 ÷ 612 leaves remainder 207.\n9999 − 207 = 9792 = 612 × 16.",
    "exam": "CPO - 3 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 68,
    "question": "Find the greatest number which when divides 261, 853, and 1221, leaves a remainder of 5 in each case.",
    "options": [
      "19",
      "18",
      "17",
      "16"
    ],
    "correct": 3,
    "answer": "16",
    "solution": "The number leaves remainder 5 each time, so subtract 5: 256, 848, 1216.\n256 = 2⁸, 848 = 2⁴ × 53, 1216 = 2⁶ × 19.\nHCF = 2⁴ = 16.\nRequired largest number = 16.",
    "exam": "CPO - 03 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 69,
    "question": "Which of the following numbers leaves the remainder equal to the highest common factor of 6, 8, and 9, when divided by 6, 8, and 9?",
    "options": [
      "291",
      "575",
      "506",
      "433"
    ],
    "correct": 3,
    "answer": "433",
    "solution": "HCF of 6, 8 and 9 = 1, so the number must leave remainder 1 on division by 6, 8 and 9.\nLCM of 6, 8 and 9 = 2³ × 3² = 72, so the number has the form 72k + 1.\n291 = 72 × 4 + 3, 575 = 72 × 7 + 71, 506 = 72 × 7 + 2 — none fit.\n433 = 72 × 6 + 1 fits.\nAnswer: 433.",
    "exam": "CPO - 04 Oct 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 70,
    "question": "Which is the smallest natural number that is exactly divisible by each of 96, 108 and 144?",
    "options": [
      "864",
      "2592",
      "1296",
      "1728"
    ],
    "correct": 0,
    "answer": "864",
    "solution": "The smallest number divisible by each is the LCM.\n96 = 2⁵ × 3, 108 = 2² × 3³, 144 = 2⁴ × 3².\nLCM = 2⁵ × 3³ = 32 × 27.\n= 864.",
    "exam": "CPO - 04 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 71,
    "question": "What is the smallest perfect square number which is completely divisible by 4, 6, 9, 12 and 15?",
    "options": [
      "784",
      "900",
      "961",
      "841"
    ],
    "correct": 1,
    "answer": "900",
    "solution": "4 = 2², 6 = 2 × 3, 9 = 3², 12 = 2² × 3, 15 = 3 × 5.\nLCM = 2² × 3² × 5 = 180.\nTo make 180 a perfect square, the 5 needs a pair: multiply by 5.\nSmallest perfect square = 180 × 5 = 900 = 30².",
    "exam": "CPO - 04 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 72,
    "question": "Find the least number which when divided by 4, 9, 12 and 15, leaves the remainder 3 in each case.",
    "options": [
      "360",
      "183",
      "193",
      "180"
    ],
    "correct": 1,
    "answer": "183",
    "solution": "4 = 2², 9 = 3², 12 = 2² × 3, 15 = 3 × 5.\nLCM of 4, 9, 12 and 15 = 2² × 3² × 5 = 180.\nTo leave remainder 3 in each case, add 3.\nRequired least number = 180 + 3 = 183.",
    "exam": "CPO - 04 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 73,
    "question": "A person has three iron bars whose lengths are 20, 30, and 40 meters, respectively. He wants to cut pieces of the same length from each of the three bars. What is the least number of total pieces if he cuts without any wastage?",
    "options": [
      "8",
      "10",
      "9",
      "11"
    ],
    "correct": 2,
    "answer": "9",
    "solution": "Equal pieces of the greatest possible length = HCF of 20, 30 and 40 = 10 m.\nPieces from each bar: 20/10 = 2, 30/10 = 3, 40/10 = 4.\nLeast total number of pieces = 2 + 3 + 4 = 9.",
    "exam": "CPO - 04 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 74,
    "question": "The greatest possible length that can be used to measure exactly the lengths of 3 m 15 cm, 5 m, and 6 m 85 cm is:",
    "options": [
      "9 cm",
      "11 cm",
      "7 cm",
      "5 cm"
    ],
    "correct": 3,
    "answer": "5 cm",
    "solution": "Convert all lengths to cm: 3 m 15 cm = 315 cm, 5 m = 500 cm, 6 m 85 cm = 685 cm.\nThe greatest length that measures each exactly is their HCF.\n315 = 3² × 5 × 7, 500 = 2² × 5³, 685 = 5 × 137.\nOnly 5 is common, so HCF = 5.\nGreatest possible length = 5 cm.",
    "exam": "CPO - 05 Oct 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 75,
    "question": "Find the least number which is exactly divisible by 20, 28, 34, 60 and 75.",
    "options": [
      "36220",
      "35900",
      "34500",
      "35700"
    ],
    "correct": 3,
    "answer": "35700",
    "solution": "The least number divisible by all of 20, 28, 34, 60 and 75 is their LCM.\n20 = 2² × 5, 28 = 2² × 7, 34 = 2 × 17, 60 = 2² × 3 × 5, 75 = 3 × 5².\nTake the highest power of each prime: 2² × 3 × 5² × 7 × 17.\nLCM = 4 × 3 × 25 × 7 × 17 = 35700.",
    "exam": "CPO - 05 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 76,
    "question": "What will be the least number which when doubled will be exactly divisible by 12, 14, 16 and 18?",
    "options": [
      "636",
      "428",
      "504",
      "226"
    ],
    "correct": 2,
    "answer": "504",
    "solution": "After doubling, the number must be a multiple of 12, 14, 16 and 18.\nLCM(12, 14, 16, 18) = 2⁴ × 3² × 7 = 1008.\nSo twice the number = 1008 (smallest case).\nRequired number = 1008/2 = 504.",
    "exam": "CPO - 05 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 77,
    "question": "Which of the following is the greatest four-digit number that is divisible by 15, 25, 40, and 75?",
    "options": [
      "9200",
      "9500",
      "9600",
      "9000"
    ],
    "correct": 2,
    "answer": "9600",
    "solution": "LCM(15, 25, 40, 75) = 2³ × 3 × 5² = 600.\nLargest 4-digit number = 9999.\n9999 ÷ 600 leaves remainder 399.\nLargest 4-digit multiple of 600 = 9999 − 399 = 9600.",
    "exam": "CPO - 05 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 78,
    "question": "What is the average of the first six prime numbers?",
    "options": [
      "6 1/3",
      "6 5/6",
      "6 2/3",
      "6 1/6"
    ],
    "correct": 1,
    "answer": "6 5/6",
    "solution": "First six primes: 2, 3, 5, 7, 11, 13.\nSum = 41.\nAverage = 41/6 = 6 5/6.",
    "exam": "CPO - 05 Oct 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 79,
    "question": "The least number of five digits which is exactly divisible by 9, 12, 15, 25 and 27 is:",
    "options": [
      "10800",
      "10250",
      "10700",
      "10600"
    ],
    "correct": 0,
    "answer": "10800",
    "solution": "LCM(9, 12, 15, 25, 27) = 2² × 3³ × 5² = 2700.\nSmallest 5-digit number = 10000.\n10000 ÷ 2700 = 3.7..., so take the next multiple, 4 × 2700.\nRequired number = 10800.",
    "exam": "CPO - 05 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 80,
    "question": "The least number that should be added to 1351 so that the sum is exactly divisible by 2, 4, 6, and 8 is:",
    "options": [
      "11",
      "15",
      "13",
      "17"
    ],
    "correct": 3,
    "answer": "17",
    "solution": "The sum must be divisible by 2, 4, 6 and 8, i.e. by LCM(2, 4, 6, 8) = 24.\n1351 ÷ 24 = 56 remainder 7.\nNumber to add = 24 − 7 = 17.\nCheck: 1351 + 17 = 1368 = 24 × 57.",
    "exam": "CPO - 03 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 81,
    "question": "Which is the largest number that divides each of 1036, 1813 and 3885 without leaving any remainder?",
    "options": [
      "333",
      "111",
      "259",
      "37"
    ],
    "correct": 2,
    "answer": "259",
    "solution": "The largest number dividing all three exactly is their HCF.\n1036 = 4 × 259, 1813 = 7 × 259, 3885 = 15 × 259.\n4, 7 and 15 have no common factor, so HCF = 259.",
    "exam": "CPO - 05 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 82,
    "question": "Find the sum of the digits of the smallest 6-digit number divisible by 18, 24, and 25.",
    "options": [
      "12",
      "10",
      "15",
      "9"
    ],
    "correct": 3,
    "answer": "9",
    "solution": "LCM(18, 24, 25) = 2³ × 3² × 5² = 1800.\nSmallest 6-digit number = 100000; 100000 ÷ 1800 = 55.55...\nNext multiple: 56 × 1800 = 100800.\nSum of digits of 100800 = 1 + 0 + 0 + 8 + 0 + 0 = 9.",
    "exam": "GD Con - 12 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 83,
    "question": "5 bells start commencing together at 9 AM. They ring at intervals of 12 seconds, 18 seconds, 24 seconds, 36 seconds, and 45 seconds. At what time do the bells ring together again?",
    "options": [
      "9:10 AM",
      "9:06 AM",
      "9:08 AM",
      "9:05 AM"
    ],
    "correct": 1,
    "answer": "9:06 AM",
    "solution": "The bells ring together again after LCM of the intervals 12, 18, 24, 36 and 45 seconds.\n12 = 2² × 3, 18 = 2 × 3², 24 = 2³ × 3, 36 = 2² × 3², 45 = 3² × 5.\nLCM = 2³ × 3² × 5 = 360 seconds = 6 minutes.\nThey ring together again at 9:00 AM + 6 min = 9:06 AM.",
    "exam": "GD Con - 10 Jan 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 84,
    "question": "How many prime numbers are there between 40 and 50?",
    "options": [
      "4",
      "5",
      "3",
      "2"
    ],
    "correct": 2,
    "answer": "3",
    "solution": "Check the numbers 41 to 49 for primality.\n41, 43 and 47 are prime; 42, 44, 45, 46, 48, 49 are not.\nSo there are 3 primes between 40 and 50.",
    "exam": "GD Con - 10 Jan 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 85,
    "question": "The square of 28 is divided by the largest number that can exactly divide both 42 and 56. What is the result?",
    "options": [
      "28",
      "14",
      "42",
      "56"
    ],
    "correct": 3,
    "answer": "56",
    "solution": "Factors of 42: 1, 2, 3, 6, 7, 14, 21, 42.\nFactors of 56: 1, 2, 4, 7, 8, 14, 28, 56.\nGreatest common factor = 14.\nRequired value = 28²/14 = 784/14 = 56.",
    "exam": "GD Con - 10 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 86,
    "question": "Which of the given pairs form a co-prime numbers pair?",
    "options": [
      "(21, 42)",
      "(9, 63)",
      "(36, 15)",
      "(11, 21)"
    ],
    "correct": 3,
    "answer": "(11, 21)",
    "solution": "Co-prime numbers have HCF 1.\n(21, 42): common factors 3, 7, 21 — not co-prime.\n(9, 63): common factors 3, 9 — not co-prime.\n(36, 15): common factor 3 — not co-prime.\n(11, 21): 11 is prime and does not divide 21, so HCF = 1 — co-prime.",
    "exam": "GD Con - 12 Jan 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 87,
    "question": "Four prime numbers are arranged in ascending order. The product of the first three numbers is 255 and that of the last three is 1955. The largest prime number is:",
    "options": [
      "23",
      "31",
      "17",
      "29"
    ],
    "correct": 0,
    "answer": "23",
    "solution": "Let the four primes be a < b < c < d.\nabc = 255 = 3 × 5 × 17 and bcd = 1955 = 5 × 17 × 23.\nDividing: d/a = 1955/255 = 23/3.\nSo a = 3, b = 5, c = 17, d = 23.\nLargest prime = 23.",
    "exam": "GD Con - 10 Jan 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 88,
    "question": "Find the difference between the greatest and the smallest 4-digit numbers exactly divisible by 36 and 48.",
    "options": [
      "8928",
      "8892",
      "8298",
      "8982"
    ],
    "correct": 0,
    "answer": "8928",
    "solution": "A number divisible by 36 and 48 must be divisible by LCM(36, 48) = 144.\nSmallest 4-digit multiple: 1000/144 ≈ 6.94, so 7 × 144 = 1008.\nLargest 4-digit multiple: 9999/144 ≈ 69.4, so 69 × 144 = 9936.\nDifference = 9936 − 1008 = 8928.",
    "exam": "GD Con - 11 Jan 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 89,
    "question": "Find the smallest number divisible by the numbers 8, 16, 20 and 32.",
    "options": [
      "120",
      "200",
      "144",
      "160"
    ],
    "correct": 3,
    "answer": "160",
    "solution": "The smallest number divisible by 8, 16, 20 and 32 is their LCM.\n8 = 2³, 16 = 2⁴, 20 = 2² × 5, 32 = 2⁵.\nLCM = 2⁵ × 5 = 160.",
    "exam": "GD Con - 11 Jan 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 90,
    "question": "The numbers 73, 115 and 185 are divided by a number to leave the same remainder. Find the greater possible such number.",
    "options": [
      "5",
      "7",
      "14",
      "11"
    ],
    "correct": 2,
    "answer": "14",
    "solution": "A number that leaves the same remainder for 73, 115 and 185 must divide their differences.\n115 − 73 = 42, 185 − 115 = 70, 185 − 73 = 112.\n42 = 2 × 3 × 7, 70 = 2 × 5 × 7, 112 = 2⁴ × 7.\nHCF(42, 70, 112) = 14, the greatest such number.",
    "exam": "GD Con - 11 Jan 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 91,
    "question": "A five-digit number 32054 is divisible by 11. If the digits are rearranged in increasing order, then the new number which is formed will be divisible by:",
    "options": [
      "3",
      "11",
      "5",
      "2"
    ],
    "correct": 2,
    "answer": "5",
    "solution": "Check: 32054 → (3 + 0 + 4) − (2 + 5) = 0, so it is divisible by 11.\nDigits 3, 2, 0, 5, 4 in increasing order: 0, 2, 3, 4, 5 → 02345 = 2345.\n2345 is odd, digit sum 14 (not divisible by 3), and (2 + 4) − (3 + 5) = −2 (not divisible by 11).\n2345 ends in 5, so it is divisible by 5.",
    "exam": "GD Con - 12 Jan 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 92,
    "question": "What is the HCF of 4/5, 8/15, 2/35?",
    "options": [
      "2/525",
      "2/105",
      "4/105",
      "2/75"
    ],
    "correct": 1,
    "answer": "2/105",
    "solution": "HCF of fractions = HCF of numerators / LCM of denominators.\nNumerators 4, 8, 2: HCF = 2.\nDenominators 5, 15, 35: LCM = 105.\nHCF = 2/105.",
    "exam": "GD Con - 12 Jan 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 93,
    "question": "Munaf and Surya start simultaneously at the same point on a circular track and run along the track in the same direction. The point on the track at which they meet for the 31st time is the same as that at which they meet for the 43rd time. If the ratio of the speed of the faster boy to that of the slower one is n : 1, where 'n' is a natural number, which of the following is NOT a possible value of 'n'.",
    "options": [
      "5",
      "4",
      "3",
      "6"
    ],
    "correct": 3,
    "answer": "6",
    "solution": "If the faster boy's speed is n times the slower's and they run the same way, they meet at n − 1 distinct points, repeating in a cycle of n − 1 meetings.\nThey meet at the same point at the 31st and 43rd meetings, so n − 1 must divide 43 − 31 = 12.\nn = 5: n − 1 = 4 divides 12, possible.\nn = 3: 2 divides 12; n = 4: 3 divides 12, possible.\nn = 6: 5 does not divide 12, so n = 6 is not possible.",
    "exam": "GD Con - 12 Jan 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 94,
    "question": "The HCF of 1020, 850 and 1156 is:",
    "options": [
      "28",
      "24",
      "34",
      "22"
    ],
    "correct": 2,
    "answer": "34",
    "solution": "1020 = 2² × 3 × 5 × 17.\n850 = 2 × 5² × 17.\n1156 = 2² × 17².\nCommon factors: 2 × 17, so HCF = 34.",
    "exam": "GD Con - 11 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 95,
    "question": "Find the greatest number of three digits that is divisible by 3, 12, 24, and 36.",
    "options": [
      "900",
      "936",
      "984",
      "924"
    ],
    "correct": 1,
    "answer": "936",
    "solution": "The number must be divisible by LCM(3, 12, 24, 36) = 72.\nLargest 3-digit number = 999; 999 ÷ 72 leaves remainder 63.\nRequired number = 999 − 63 = 936.",
    "exam": "GD Con - 17 Jan 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 96,
    "question": "What is the number which, when increased by 20, is completely divisible by 18, 56 and 42?",
    "options": [
      "504",
      "484",
      "514",
      "524"
    ],
    "correct": 1,
    "answer": "484",
    "solution": "Number + 20 must be a common multiple of 18, 56 and 42.\n18 = 2 × 3², 56 = 2³ × 7, 42 = 2 × 3 × 7.\nLCM = 2³ × 3² × 7 = 504.\nNumber = 504 − 20 = 484.",
    "exam": "GD Con - 13 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 97,
    "question": "The greatest number that can divide 286, 1001, and 2420 is X. What is the value of X/2?",
    "options": [
      "6",
      "4.5",
      "5",
      "5.5"
    ],
    "correct": 3,
    "answer": "5.5",
    "solution": "X = HCF(286, 1001, 2420).\n286 = 2 × 11 × 13, 1001 = 7 × 11 × 13, 2420 = 2² × 5 × 11².\nHCF = 11, so X = 11.\nRequired value = X/2 = 11/2 = 5.5.",
    "exam": "GD Con - 13 Jan 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 98,
    "question": "Find the greatest possible length that can be used to measure exactly the lengths 8 m 75 cm, 1.75 m, and 12 m 20 cm.",
    "options": [
      "10 cm",
      "15 cm",
      "5 cm",
      "20 cm"
    ],
    "correct": 2,
    "answer": "5 cm",
    "solution": "Convert to cm: 8 m 75 cm = 875, 1.75 m = 175, 12 m 20 cm = 1220.\nThe greatest length measuring all exactly is their HCF.\n875 = 5³ × 7, 175 = 5² × 7, 1220 = 2² × 5 × 61.\nHCF = 5.\nGreatest length = 5 cm.",
    "exam": "GD Con - 13 Jan 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 99,
    "question": "Express 0.45235 (with the bar over 235, i.e. 0.45235235...) as a fraction.",
    "options": [
      "1419/99900",
      "14190/9990",
      "1491/9990",
      "4519/9990"
    ],
    "correct": 3,
    "answer": "4519/9990",
    "solution": "For 0.45235 with 235 recurring: fraction = (all digits − non-recurring digits)/(one 9 per recurring digit, one 0 per non-recurring digit).\n= (45235 − 45)/99900.\n= 45190/99900.\n= 4519/9990.",
    "exam": "GD Con - 13 Jan 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 100,
    "question": "What is the HCF of 3/8, 5/12 and 15/16?",
    "options": [
      "1/12",
      "1/24",
      "1/48",
      "1/36"
    ],
    "correct": 2,
    "answer": "1/48",
    "solution": "HCF of fractions = HCF of numerators / LCM of denominators.\nHCF(3, 5, 15) = 1.\nLCM(8, 12, 16) = 48.\nHCF of 3/8, 5/12, 15/16 = 1/48.",
    "exam": "GD Con - 13 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 101,
    "question": "Find the remainder when the smallest 6-digit number divisible by 12, 15, and 25 is divided by 9.",
    "options": [
      "3",
      "1",
      "2",
      "0"
    ],
    "correct": 0,
    "answer": "3",
    "solution": "LCM(12, 15, 25) = 300.\nSmallest 6-digit number = 100000; 100000 ÷ 300 = 333.33, so take 334 × 300 = 100200.\nDigit sum of 100200 = 3, so dividing by 9 leaves remainder 3.",
    "exam": "GD Con - 13 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 102,
    "question": "Which of the following numbers is NOT divisible by 16?",
    "options": [
      "16826",
      "17776",
      "5168",
      "18016"
    ],
    "correct": 0,
    "answer": "16826",
    "solution": "Divide each option by 16 (equivalently, check whether its last 4 digits are divisible by 16).\n16826 ÷ 16 = 1051.625, not exact (it is not even divisible by 4, since 26 is not).\n17776 = 16 × 1111, 5168 = 16 × 323, 18016 = 16 × 1126.\nOnly 16826 is not divisible by 16.",
    "exam": "GD Con - 12 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 103,
    "question": "On dividing a number by 42, we get 120 as the quotient and 0 as the remainder. On dividing the same number by 41, what will be the remainder?",
    "options": [
      "38",
      "39",
      "37",
      "40"
    ],
    "correct": 0,
    "answer": "38",
    "solution": "Dividend = divisor × quotient + remainder.\nN = 42 × 120 + 0 = 5040.\n5040 = 41 × 122 + 38.\nRemainder when divided by 41 = 38.",
    "exam": "GD Con - 17 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 104,
    "question": "Which of the following pairs represents the co-prime numbers?",
    "options": [
      "(15, 141)",
      "(15, 94)",
      "(15, 235)",
      "(51, 141)"
    ],
    "correct": 1,
    "answer": "(15, 94)",
    "solution": "(15, 141): 15 = 3 × 5, 141 = 3 × 47 — common factor 3.\n(15, 94): 15 = 3 × 5, 94 = 2 × 47 — no common factor, so co-prime.\n(15, 235): 235 = 5 × 47 — common factor 5.\n(51, 141): 51 = 3 × 17 — common factor 3.\nOnly (15, 94) is co-prime.",
    "exam": "GD Con - 23 Jan 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 105,
    "question": "Find the smallest number that is exactly divisible by 12, 15, 18, and 27.",
    "options": [
      "508",
      "680",
      "540",
      "740"
    ],
    "correct": 2,
    "answer": "540",
    "solution": "12 = 2² × 3, 15 = 3 × 5, 18 = 2 × 3², 27 = 3³.\nLCM = 2² × 3³ × 5 = 540.\nSmallest number divisible by all four = 540.",
    "exam": "GD Con - 23 Jan 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 106,
    "question": "The difference between two numbers is 1086. When we divide the larger number by the smaller we get six as quotient and six as remainder. Find the larger number.",
    "options": [
      "1402",
      "1302",
      "1502",
      "1202"
    ],
    "correct": 1,
    "answer": "1302",
    "solution": "Let the smaller number be x; the larger is x + 1086.\nDividing larger by smaller gives quotient 6, remainder 6: x + 1086 = 6x + 6.\n5x = 1080, so x = 216.\nLarger number = 216 + 1086 = 1302.",
    "exam": "GD Con - 24 Jan 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 107,
    "question": "Which of the following is divisible by 24?",
    "options": [
      "2940",
      "2856",
      "1258",
      "1860"
    ],
    "correct": 1,
    "answer": "2856",
    "solution": "Divisible by 24 means divisible by both 3 and 8.\n2940: digit sum 15 (by 3) but 940 ÷ 8 is not exact.\n2856: digit sum 21 (by 3) and 856 = 8 × 107 — divisible by 24.\n1258: digit sum 16, not by 3; 1860: 860 ÷ 8 not exact.\nAnswer: 2856 (= 24 × 119).",
    "exam": "GD Con - 23 Jan 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 108,
    "question": "Which of the following pairs of numbers are relatively prime?",
    "options": [
      "24 and 38",
      "24 and 92",
      "39 and 68",
      "24 and 68"
    ],
    "correct": 2,
    "answer": "39 and 68",
    "solution": "Relatively prime means HCF = 1.\n24 and 38: HCF 2. 24 and 92: HCF 4. 24 and 68: HCF 4.\n39 = 3 × 13 and 68 = 2² × 17 share no prime, so HCF = 1.\nThe pair 39 and 68 is relatively prime.",
    "exam": "GD Con - 17 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 109,
    "question": "16 m, 14 m and 10 m are the dimensions of a room. Find the length of the greatest possible scale to measure all dimensions exactly.",
    "options": [
      "3 m",
      "4 m",
      "2 m",
      "10 m"
    ],
    "correct": 2,
    "answer": "2 m",
    "solution": "The longest scale that measures each dimension exactly is the HCF of 16, 14 and 10.\n16 = 2⁴, 14 = 2 × 7, 10 = 2 × 5.\nHCF = 2, so the scale length is 2 m.",
    "exam": "GD Con - 23 Jan 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 110,
    "question": "What is the least value of 'a' for which the number 638a435 is completely divisible by 3?",
    "options": [
      "2",
      "3",
      "4",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "A number is divisible by 3 when its digit sum is.\nDigit sum = 6 + 3 + 8 + a + 4 + 3 + 5 = 29 + a.\nThe next multiple of 3 after 29 is 30, so the smallest a = 1.",
    "exam": "GD Con - 24 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 111,
    "question": "The smallest number exactly divisible by 104, 78, and 260 is P. If P + 40 = Q², then what is the positive value of Q?",
    "options": [
      "40",
      "39",
      "26",
      "80"
    ],
    "correct": 0,
    "answer": "40",
    "solution": "P = LCM(104, 78, 260).\n104 = 2³ × 13, 78 = 2 × 3 × 13, 260 = 2² × 5 × 13.\nLCM = 2³ × 3 × 5 × 13 = 1560.\nQ² = P + 40 = 1600, so Q = 40.",
    "exam": "GD Con - 24 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 112,
    "question": "The greatest number, by which when the numbers 1658 and 2038 are divided, the remainder are 7 and 6, respectively, is:",
    "options": [
      "112",
      "127",
      "117",
      "137"
    ],
    "correct": 1,
    "answer": "127",
    "solution": "Remove the remainders: 1658 − 7 = 1651 and 2038 − 6 = 2032.\nThe required number is HCF(1651, 2032).\n1651 = 13 × 127, 2032 = 2⁴ × 127.\nHCF = 127.",
    "exam": "GD Con - 6 Feb 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 113,
    "question": "Which number is one less than the sum of all the prime factors of 2310?",
    "options": [
      "33",
      "29",
      "27",
      "25"
    ],
    "correct": 2,
    "answer": "27",
    "solution": "2310 = 2 × 3 × 5 × 7 × 11.\nSum of the prime factors = 2 + 3 + 5 + 7 + 11 = 28.\nOne less than the sum = 28 − 1 = 27.",
    "exam": "GD Con - 6 Feb 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 114,
    "question": "Z is the remainder when the smallest 4-digit number is exactly divisible by 24 and 36 is divided by 40. Find the square of Z.",
    "options": [
      "144",
      "36",
      "100",
      "64"
    ],
    "correct": 3,
    "answer": "64",
    "solution": "LCM(24, 36) = 72.\nSmallest 4-digit multiple of 72: 72 × 14 = 1008.\n1008 ÷ 40 = 25 remainder 8, so z = 8.\nz² = 64.",
    "exam": "GD Con - 6 Feb 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 115,
    "question": "How many prime numbers exist between 50 and 80?",
    "options": [
      "5",
      "8",
      "6",
      "7"
    ],
    "correct": 3,
    "answer": "7",
    "solution": "List primes between 50 and 80: 53, 59, 61, 67, 71, 73, 79.\n(51, 57, 63, 69, 77 are composite.)\nCount = 7.",
    "exam": "GD Con - 6 Feb 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 116,
    "question": "Find the absolute difference between the greatest 3-digit number and the smallest 4-digit number divisible by 12, 25, and 18.",
    "options": [
      "900",
      "300",
      "600",
      "1200"
    ],
    "correct": 0,
    "answer": "900",
    "solution": "LCM(12, 25, 18) = 2² × 3² × 5² = 900.\nGreatest 3-digit multiple of 900 = 900.\nSmallest 4-digit multiple = 2 × 900 = 1800.\nDifference = 1800 − 900 = 900.",
    "exam": "GD Con - 1 Feb 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 118,
    "question": "What is the greatest possible length of scale to measure exactly the following?\n15 feet, 12 feet 9 inches, 16 feet 3 inches, and 23 feet 6 inches",
    "options": [
      "4 inches",
      "3 inches",
      "23 feet 6 inches",
      "12 feet 3 inches"
    ],
    "correct": 1,
    "answer": "3 inches",
    "solution": "Convert to inches (1 ft = 12 in): 180, 153, 195, 282.\n180 = 2² × 3² × 5, 153 = 3² × 17, 195 = 3 × 5 × 13, 282 = 2 × 3 × 47.\nOnly 3 is common, so HCF = 3.\nLongest scale = 3 inches.",
    "exam": "GD Con - 25 Jan 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 119,
    "question": "If N = (24³ + 25³ + 26³ + 27³) is divided by 102, then find the remainder.",
    "options": [
      "12",
      "1",
      "0",
      "18"
    ],
    "correct": 2,
    "answer": "0",
    "solution": "24³ = 13824, 25³ = 15625, 26³ = 17576, 27³ = 19683.\nN = 66708.\n66708 ÷ 102 = 654 exactly.\nRemainder = 0.",
    "exam": "GD Con - 24 Jan 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 120,
    "question": "If a natural number when divided by 4, 5, 7, and 6 leaves a remainder of 3 in each case, then what is the smallest possible three-digit natural number?",
    "options": [
      "429",
      "423",
      "417",
      "413"
    ],
    "correct": 1,
    "answer": "423",
    "solution": "A number leaving remainder 3 with each divisor has the form LCM × k + 3.\nLCM(4, 5, 6, 7) = 2² × 3 × 5 × 7 = 420.\nRequired number = 420 + 3 = 423.",
    "exam": "GD Con - 24 Jan 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 121,
    "question": "Find the greatest number which on dividing 1780 and 2452 leaves the remainder 4 in each case.",
    "options": [
      "16",
      "52",
      "48",
      "24"
    ],
    "correct": 2,
    "answer": "48",
    "solution": "Subtract the remainder 4: 1780 − 4 = 1776 and 2452 − 4 = 2448.\n1776 = 2⁴ × 3 × 37, 2448 = 2⁴ × 3² × 17.\nHCF = 2⁴ × 3 = 48.\nGreatest number = 48.",
    "exam": "GD Con - 1 Feb 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 122,
    "question": "The least number that should be added to 1845 to make it divisible by 3, 4, 5, and 6 is:",
    "options": [
      "3",
      "15",
      "9",
      "12"
    ],
    "correct": 1,
    "answer": "15",
    "solution": "LCM(3, 4, 5, 6) = 60.\n1845 ÷ 60 = 30 remainder 45.\nLeast number to add = 60 − 45 = 15.",
    "exam": "GD Con - 25 Jan 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 123,
    "question": "If a natural number, when divided by 5, 6, and 7, leaves a remainder of 4, in each case, then what is the smallest possible three-digit natural number?",
    "options": [
      "216",
      "212",
      "218",
      "214"
    ],
    "correct": 3,
    "answer": "214",
    "solution": "The number has the form LCM(5, 6, 7) × k + 4.\nLCM(5, 6, 7) = 210.\nSmallest 3-digit such number = 210 + 4 = 214.",
    "exam": "GD Con - 25 Jan 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 124,
    "question": "A number 'y' when divided by 225 leaves 33 as the remainder. The same number when divided by 15 leaves 'z' as the remainder. The value of z is:",
    "options": [
      "1",
      "4",
      "2",
      "3"
    ],
    "correct": 3,
    "answer": "3",
    "solution": "Number = 225k + 33.\n225 = 15 × 15, so 225k leaves remainder 0 on division by 15.\n33 = 15 × 2 + 3.\nRemainder = 3.",
    "exam": "GD Con - 25 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 125,
    "question": "If a number 'a' is divisible by 18 and another number 'b' is divisible by 12, then find the number by which (a² − b²) is divisible.",
    "options": [
      "48",
      "36",
      "30",
      "40"
    ],
    "correct": 1,
    "answer": "36",
    "solution": "Let a = 18m and b = 12n.\na² − b² = 324m² − 144n² = 36(9m² − 4n²).\nSo a² − b² is always divisible by 36.",
    "exam": "GD Con - 25 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 126,
    "question": "If a natural number, when divided by 2, 3, and 4, leaves a remainder of 1 in each case, then what is the smallest possible three-digit natural number?",
    "options": [
      "109",
      "105",
      "103",
      "107"
    ],
    "correct": 0,
    "answer": "109",
    "solution": "Number = LCM(2, 3, 4) × k + 1 = 12k + 1.\nNeed the smallest such value ≥ 100.\n12 × 9 + 1 = 109 (12 × 8 + 1 = 97 is only 2 digits).\nAnswer: 109.",
    "exam": "GD Con - 27 Jan 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 127,
    "question": "Find the square of the sum of the digits of the smallest number divisible by 18 and 24.",
    "options": [
      "100",
      "121",
      "81",
      "64"
    ],
    "correct": 2,
    "answer": "81",
    "solution": "Smallest number divisible by 18 and 24 = LCM(18, 24).\n18 = 2 × 3², 24 = 2³ × 3, so LCM = 2³ × 3² = 72.\nDigit sum = 7 + 2 = 9.\nSquare = 81.",
    "exam": "GD Con - 27 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 128,
    "question": "A, B and C run on a circular track. The time taken by A, B and C to complete one round is 6 minutes, 8 minutes, and 3 minutes, respectively. If they start together at 5 p.m., then at what time will they meet again at the starting point?",
    "options": [
      "5:12 p.m.",
      "5:24 p.m.",
      "5:18 p.m.",
      "5:08 p.m."
    ],
    "correct": 1,
    "answer": "5:24 p.m.",
    "solution": "They are together at the start again after LCM(6, 8, 3) minutes.\n6 = 2 × 3, 8 = 2³, 3 = 3, so LCM = 2³ × 3 = 24 minutes.\nThey meet at 5:00 p.m. + 24 min = 5:24 p.m.",
    "exam": "GD Con - 27 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 129,
    "question": "Find the sum of the digits of the greatest number that can exactly divide 288 and 432.",
    "options": [
      "9",
      "12",
      "4",
      "3"
    ],
    "correct": 0,
    "answer": "9",
    "solution": "Greatest number dividing 288 and 432 = HCF(288, 432).\n288 = 2⁵ × 3², 432 = 2⁴ × 3³.\nHCF = 2⁴ × 3² = 144.\nSum of digits = 1 + 4 + 4 = 9.",
    "exam": "GD Con - 27 Jan 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 130,
    "question": "If a seven-digit number 42971K2 is divisible by 44, then the value of K is:",
    "options": [
      "6",
      "5",
      "7",
      "4"
    ],
    "correct": 2,
    "answer": "7",
    "solution": "Number is 42971K2; divisible by 44 means divisible by both 4 and 11.\nFor 4: last two digits K2 must be divisible by 4, so K is odd: 1, 3, 5, 7 or 9.\nFor 11: (4 + 9 + 1 + 2) − (2 + 7 + K) = 7 − K must be 0 or a multiple of 11.\nOnly K = 7 gives 7 − 7 = 0.\nSo K = 7.",
    "exam": "GD Con - 30 Jan 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 131,
    "question": "Which types of numbers are not coprime?",
    "options": [
      "Any two consecutive even numbers",
      "Any two consecutive odd numbers",
      "Any two consecutive number",
      "Any two prime numbers"
    ],
    "correct": 0,
    "answer": "Any two consecutive even numbers",
    "solution": "Two numbers are coprime when their HCF is 1.\nAny two even numbers share the factor 2, so their HCF is at least 2.\nHence two consecutive even numbers can never be a coprime pair.\nAnswer: any two consecutive even numbers.",
    "exam": "GD Con - 31 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 132,
    "question": "If a number 'a' is divisible by 6 and 21, then find the number by which 5a is divisible.",
    "options": [
      "610",
      "440",
      "180",
      "210"
    ],
    "correct": 3,
    "answer": "210",
    "solution": "If a is divisible by both 6 and 21, a is a multiple of LCM(6, 21) = 42.\nThen 5a is a multiple of 5 × 42 = 210.\nSo 5a is always divisible by 210.",
    "exam": "GD Con - 31 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 133,
    "question": "What will be the remainder when 3^27 is divided by 26?",
    "options": [
      "3",
      "1",
      "0",
      "2"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "Write 3²⁷ = (3³)⁹ = 27⁹.\n27 leaves remainder 1 when divided by 26.\nSo 27⁹ leaves remainder 1⁹ = 1.\nRemainder = 1.",
    "exam": "GD Con - 31 Jan 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 134,
    "question": "The least multiple of 7, which leaves a remainder of 4, when divided by 6, 9, 15, and 18 is:",
    "options": [
      "350",
      "357",
      "364",
      "371"
    ],
    "correct": 2,
    "answer": "364",
    "solution": "LCM(6, 9, 15, 18) = 90, so the number has the form 90k + 4.\nIt must also be a multiple of 7.\nk = 1: 94, k = 2: 184, k = 3: 274 — none divisible by 7.\nk = 4: 364 = 7 × 52, divisible by 7.\nRequired number = 364.",
    "exam": "GD Con - 31 Jan 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 135,
    "question": "2 numbers differ by 9 and their product is 2430. Find the HCF of the numbers.",
    "options": [
      "9",
      "12",
      "3",
      "6"
    ],
    "correct": 0,
    "answer": "9",
    "solution": "Let the numbers be a and b with a − b = 9 and ab = 2430.\na² + b² = (a − b)² + 2ab = 81 + 4860 = 4941.\n(a + b)² = 4941 + 4860 = 9801, so a + b = 99.\nSolving: a = 54, b = 45.\n54 = 2 × 3³ and 45 = 3² × 5, so HCF = 3² = 9.",
    "exam": "GD Con - 31 Jan 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 136,
    "question": "The greatest number that can exactly divide 1560 and 2040 is X. What is the value of 121 − X?",
    "options": [
      "1",
      "24",
      "49",
      "20"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "X = HCF(1560, 2040).\n1560 = 2³ × 3 × 5 × 13 and 2040 = 2³ × 3 × 5 × 17.\nHCF = 2³ × 3 × 5 = 120, so X = 120.\nRequired value = 121 − 120 = 1.",
    "exam": "GD Con - 2 Feb 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 137,
    "question": "Three bells commence tolling together and toll at intervals of 8 seconds, 10 seconds, and 12 seconds, respectively. In 32 minutes, how many times do they toll together?",
    "options": [
      "14",
      "17",
      "16",
      "18"
    ],
    "correct": 2,
    "answer": "16",
    "solution": "The bells toll together every LCM(8, 10, 12) = 120 seconds = 2 minutes.\nIn 32 minutes they toll together 32 ÷ 2 = 16 times (after the start).\nAnswer: 16.",
    "exam": "GD Con - 31 Jan 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 138,
    "question": "The least number which should be added to 3627 so that the sum is exactly divisible by 4, 5, 6 and 8 is:",
    "options": [
      "72",
      "27",
      "93",
      "39"
    ],
    "correct": 2,
    "answer": "93",
    "solution": "LCM(4, 5, 6, 8) = 120.\n3627 ÷ 120 leaves remainder 27 (120 × 30 = 3600).\nTo reach the next multiple of 120, add 120 − 27 = 93.\nCheck: 3627 + 93 = 3720 = 120 × 31.",
    "exam": "CGL - 20 April 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 139,
    "question": "Find the value of k in the number 3426k if the number is divisible by 6 but NOT divisible by 5.",
    "options": [
      "3",
      "9",
      "4",
      "6"
    ],
    "correct": 3,
    "answer": "6",
    "solution": "3426k divisible by 6 means divisible by 2 and 3.\nFor 2, k must be even.\nDigit sum = 3 + 4 + 2 + 6 + k = 15 + k must be a multiple of 3.\nAmong the options, k = 4 gives 19 (no) and k = 6 gives 21 (yes).\nSo k = 6.",
    "exam": "CGL - 20 April 2022 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 140,
    "question": "If a nine-digit number 485x3678y is divisible by 72, then for the smallest value of x, the value of (2y − 3x) is:",
    "options": [
      "6",
      "11",
      "9",
      "8"
    ],
    "correct": 3,
    "answer": "8",
    "solution": "485x3678y divisible by 72 means divisible by 8 and 9.\nFor 8: last three digits 78y must be divisible by 8; only y = 4 works (784 = 8 × 98).\nFor 9: digit sum 4 + 8 + 5 + x + 3 + 6 + 7 + 8 + 4 = 45 + x must be a multiple of 9, so smallest x = 0.\n2y − 3x = 2 × 4 − 3 × 0 = 8.",
    "exam": "CGL - 21 April 2022 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 141,
    "question": "Find the weighted arithmetic mean of the first 'n' natural numbers, the weights being the corresponding numbers.",
    "options": [
      "n(n + 1)(2n + 1)/6",
      "n(n + 1)/2",
      "(2n + 1)/3",
      "n"
    ],
    "correct": 2,
    "answer": "(2n + 1)/3",
    "solution": "Numbers 1, 2, …, n have weights 1, 2, …, n.\nWeighted mean = (1×1 + 2×2 + … + n×n)/(1 + 2 + … + n).\nNumerator = sum of squares = n(n + 1)(2n + 1)/6.\nDenominator = n(n + 1)/2.\nMean = [n(n + 1)(2n + 1)/6] ÷ [n(n + 1)/2] = (2n + 1)/3.",
    "exam": "CGL - 02 Dec 2022 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 142,
    "question": "From the following numbers, find the number which exactly divisible by 42.",
    "options": [
      "25232",
      "25242",
      "25244",
      "25212"
    ],
    "correct": 1,
    "answer": "25242",
    "solution": "Divisible by 42 means divisible by 2, 3 and 7.\nDigit sums: 25232 → 14, 25242 → 15, 25244 → 17, 25212 → 12.\nOnly 25242 and 25212 pass the test for 3 (and both are even).\n25242 = 42 × 601, so it is divisible by 7 as well; 25212 is not (25212 ÷ 7 is not whole).\nAnswer: 25242.",
    "exam": "CHSL - 24 May 2022 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 143,
    "question": "When two numbers are separately divided by 44, the remainders are 11 and 38, respectively. If the sum of the two numbers is divided by 44, then the remainder will be:",
    "options": [
      "16",
      "44",
      "33",
      "5"
    ],
    "correct": 3,
    "answer": "5",
    "solution": "x leaves remainder 11 and y leaves remainder 38 when divided by 44.\nThe sum x + y leaves the same remainder as 11 + 38 = 49.\n49 ÷ 44 leaves remainder 5.\nAnswer: 5.",
    "exam": "CHSL - 30 May 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 144,
    "question": "If the number 5X8146Y is divisible by 88, then what is the value of X?",
    "options": [
      "3",
      "1",
      "2",
      "4"
    ],
    "correct": 0,
    "answer": "3",
    "solution": "Divisible by 88 means divisible by 8 and 11.\nFor 8: the last three digits 46Y must be divisible by 8; Y = 4 gives 464 = 8 × 58.\nFor 11: (5 + 8 + 4 + 4) − (X + 1 + 6) = 14 − X must be 0 or a multiple of 11.\n14 − X = 11 gives X = 3.\nSo X = 3.",
    "exam": "CHSL - 30 May 2022 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 145,
    "question": "The largest six-digit number exactly divisible by 81 is:",
    "options": [
      "999876",
      "999945",
      "999989",
      "999991"
    ],
    "correct": 1,
    "answer": "999945",
    "solution": "Largest 6-digit number = 999999.\n999999 ÷ 81 leaves remainder 54.\nSubtract the remainder: 999999 − 54 = 999945.\nCheck: 999945 = 81 × 12345.",
    "exam": "CHSL - 2 June 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 146,
    "question": "Find the smallest four-digit number which is divisible by 4, 8, 12, and 16.",
    "options": [
      "1010",
      "1008",
      "1006",
      "1012"
    ],
    "correct": 1,
    "answer": "1008",
    "solution": "LCM(4, 8, 12, 16) = 48.\nSmallest 4-digit number = 1000; 1000 ÷ 48 leaves remainder 40.\nNext multiple of 48 = 1000 − 40 + 48 = 1008.\nAnswer: 1008.",
    "exam": "CHSL - 2 June 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 147,
    "question": "Which of the following numbers is NOT divisible by 36?",
    "options": [
      "136216",
      "124344",
      "259884",
      "120816"
    ],
    "correct": 0,
    "answer": "136216",
    "solution": "Divisible by 36 means divisible by both 4 and 9.\nDigit sum of 136216 = 1 + 3 + 6 + 2 + 1 + 6 = 19, not a multiple of 9.\nSo 136216 is not divisible by 9, hence not by 36.\nAnswer: 136216.",
    "exam": "CHSL - 3 June 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 148,
    "question": "P = 2^5 × 3^8 and Q = 2³ × 3^K. If the highest common factor of P and Q is 2³ × 3³, then what is the value of K?",
    "options": [
      "1",
      "2",
      "3",
      "5"
    ],
    "correct": 2,
    "answer": "3",
    "solution": "P = 2⁵ × 3⁸ and Q = 2³ × 3^K.\nHCF takes the lower power of each prime: 2³ × 3^(min(8, K)).\nGiven HCF = 2³ × 3³, so min(8, K) = 3.\nHence K = 3.",
    "exam": "MTS - 15 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 149,
    "question": "When 8 is added to the numerator of a fraction and 12 is added to its denominator, the fraction becomes 1/2. When 2 is subtracted from its numerator and denominator, the fraction becomes 1/8. Find the original fraction.",
    "options": [
      "9/19",
      "3/10",
      "4/7",
      "5/11"
    ],
    "correct": 1,
    "answer": "3/10",
    "solution": "Let the fraction be x/y.\n(x + 8)/(y + 12) = 1/2 gives 2x − y = −4.\n(x − 2)/(y − 2) = 1/8 gives 8x − y = 14.\nSubtracting: 6x = 18, so x = 3 and y = 10.\nFraction = 3/10.",
    "exam": "MTS - 15 July 2022 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 150,
    "question": "Find the second smallest number which, when divided by 81 or 63, leaves a remainder of 7 in each case.",
    "options": [
      "1246",
      "1141",
      "1362",
      "1137"
    ],
    "correct": 1,
    "answer": "1141",
    "solution": "LCM(81, 63) = 567.\nNumbers leaving remainder 7 have the form 567k + 7 (k ≥ 1; k = 0 gives just 7, which is less than both divisors and is not counted).\nSmallest such number (k = 1) = 574.\nSecond smallest (k = 2) = 1134 + 7 = 1141.",
    "exam": "MTS - 15 July 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 151,
    "question": "When we subtract a number from 11, we get 10% of that number. Find the number.",
    "options": [
      "3.5",
      "10",
      "4.5",
      "5.4"
    ],
    "correct": 1,
    "answer": "10",
    "solution": "Let the number be x.\n11 − x = 10% of x = x/10.\n110 − 10x = x, so 11x = 110.\nx = 10.",
    "exam": "MTS - 15 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 152,
    "question": "What is the greatest number which divides 784 and 857 and leaves the remainder 4 and 2, respectively?",
    "options": [
      "3",
      "5",
      "30",
      "15"
    ],
    "correct": 3,
    "answer": "15",
    "solution": "The required number divides 784 − 4 = 780 and 857 − 2 = 855 exactly.\n780 = 2² × 3 × 5 × 13.\n855 = 3² × 5 × 19.\nHCF = 3 × 5 = 15.\nRequired number = 15 (it exceeds both remainders, so it is valid).",
    "exam": "MTS - 15 July 2022 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 153,
    "question": "There are two numbers such that the first number is twice the second number. If their average is 30, then what is the positive difference between the two numbers?",
    "options": [
      "25",
      "15",
      "10",
      "20"
    ],
    "correct": 3,
    "answer": "20",
    "solution": "Let the second number be x; the first is 2x.\nAverage = (x + 2x)/2 = 30, so 3x = 60 and x = 20.\nNumbers are 40 and 20.\nDifference = 40 − 20 = 20.",
    "exam": "MTS - 18 July 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 154,
    "question": "What is the largest two-digit number that is divisible by both 7 and 3?",
    "options": [
      "91",
      "96",
      "63",
      "84"
    ],
    "correct": 3,
    "answer": "84",
    "solution": "Divisible by 7 and 3 means divisible by LCM(7, 3) = 21.\nLargest two-digit number = 99; 99 = 21 × 4 + 15.\nSubtract the remainder: 99 − 15 = 84.\nAnswer: 84.",
    "exam": "MTS - 19 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 155,
    "question": "Find the largest number with which when 394 and 658 are divided, they leave remainders of 1 and 3, respectively.",
    "options": [
      "143",
      "141",
      "133",
      "131"
    ],
    "correct": 3,
    "answer": "131",
    "solution": "The divisor must divide 394 − 1 = 393 and 658 − 3 = 655 exactly.\n393 = 3 × 131 and 655 = 5 × 131.\nHCF(393, 655) = 131.\nLargest such number = 131.",
    "exam": "MTS - 19 July 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 156,
    "question": "The value of P varies directly as the square of Q. When Q is 4, then P is 48. What is the value of Q when P is 243?",
    "options": [
      "3",
      "27",
      "9",
      "81"
    ],
    "correct": 2,
    "answer": "9",
    "solution": "P varies directly as Q², so P = kQ².\nWhen Q = 4, P = 48: 48 = 16k, so k = 3.\nWhen P = 243: 243 = 3Q², so Q² = 81.\nQ = 9.",
    "exam": "MTS - 20 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 157,
    "question": "Find the least possible number which when divided by 16, 24, and 28 leaves 13, 21, and 25 as remainders, respectively.",
    "options": [
      "333",
      "336",
      "320",
      "348"
    ],
    "correct": 0,
    "answer": "333",
    "solution": "LCM(16, 24, 28) = 336.\nIn each case the divisor minus the remainder is the same, 3.\nSo the number is 3 less than a multiple of 336.\nRequired number = 336 − 3 = 333.",
    "exam": "MTS - 20 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 158,
    "question": "If K1 and K2 are two distinct prime numbers, then what is the product of the highest common factor and the least common multiple of K1 and K2?",
    "options": [
      "1",
      "K2 K1",
      "K1 + K2",
      "K1 × K2"
    ],
    "correct": 3,
    "answer": "K1 × K2",
    "solution": "For any two numbers, HCF × LCM = product of the numbers.\nCheck with K1 = 2, K2 = 3: HCF = 1, LCM = 6, and 1 × 6 = 2 × 3.\nSo HCF × LCM = K1 × K2.",
    "exam": "MTS - 20 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 159,
    "question": "A is the smallest three-digit number which when divided by 3, 4, and 5 leaves remainders 1, 2, and 3 respectively. What is the sum of the digits of A?",
    "options": [
      "6",
      "11",
      "10",
      "8"
    ],
    "correct": 2,
    "answer": "10",
    "solution": "Remainders 1, 2, 3 for divisors 3, 4, 5: each divisor minus remainder = 2.\nSo A is 2 less than a multiple of LCM(3, 4, 5) = 60.\n60 − 2 = 58 has two digits; next is 120 − 2 = 118, the smallest three-digit one.\nSum of digits of 118 = 1 + 1 + 8 = 10.",
    "exam": "MTS - 21 July 2022 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 160,
    "question": "What is the greatest number of 4-digits which is divisible by 45, 25 and 5?",
    "options": [
      "9000",
      "9990",
      "8900",
      "9900"
    ],
    "correct": 3,
    "answer": "9900",
    "solution": "LCM(45, 25, 5) = 225.\nLargest 4-digit number = 9999; 9999 ÷ 225 gives quotient 44, remainder 99.\nLargest 4-digit multiple of 225 = 9999 − 99 = 9900.\nAnswer: 9900.",
    "exam": "MTS - 21 July 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 161,
    "question": "Two numbers are in the ratio 3 : 5. If 4 is subtracted from each of these two numbers, the new numbers then are in the ratio 4 : 7. Find the smaller of the two original numbers.",
    "options": [
      "2",
      "18",
      "4",
      "36"
    ],
    "correct": 3,
    "answer": "36",
    "solution": "Let the numbers be 3x and 5x.\nAfter subtracting 4: (3x − 4)/(5x − 4) = 4/7.\n7(3x − 4) = 4(5x − 4) gives 21x − 28 = 20x − 16, so x = 12.\nNumbers are 36 and 60; the smaller is 36.",
    "exam": "MTS - 21 July 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 162,
    "question": "If A1 and A2 are two distinct prime numbers, then what is the highest common factor of A1 and A2?",
    "options": [
      "3",
      "1",
      "5",
      "2"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "A prime number has only two factors: 1 and itself.\nTwo different primes A1 and A2 therefore share only the factor 1.\nHCF(A1, A2) = 1.",
    "exam": "MTS - 25 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 163,
    "question": "Three numbers are in the ratio of 1 : 2 : 3. The product of the three numbers is 1296. What is the sum of the three numbers?",
    "options": [
      "36",
      "30",
      "72",
      "24"
    ],
    "correct": 0,
    "answer": "36",
    "solution": "Let the numbers be k, 2k and 3k.\nProduct: k × 2k × 3k = 6k³ = 1296, so k³ = 216 and k = 6.\nNumbers are 6, 12 and 18.\nSum = 6 + 12 + 18 = 36.",
    "exam": "MTS - 25 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 164,
    "question": "What smallest number should be added to the sum of squares of 15 and 14, so that the resulting number is a perfect square?",
    "options": [
      "17",
      "20",
      "11",
      "9"
    ],
    "correct": 1,
    "answer": "20",
    "solution": "15² + 14² = 225 + 196 = 421.\nThe next perfect square above 421 is 21² = 441.\nNumber to add = 441 − 421 = 20.",
    "exam": "NTPC - 29 March 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 165,
    "question": "The sum of two digits of a number is 10. If the digits are interchanged, then its value increases by 18. Find the number.",
    "options": [
      "46",
      "64",
      "19",
      "28"
    ],
    "correct": 0,
    "answer": "46",
    "solution": "Let the number be 10x + y with x + y = 10.\nReversing digits increases it by 18: (10y + x) − (10x + y) = 9(y − x) = 18, so y − x = 2.\nSolving: x = 4, y = 6.\nThe number is 46.",
    "exam": "NTPC - 29 March 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 166,
    "question": "If x is an even number, what is the consecutive odd number?",
    "options": [
      "x-1",
      "x+1",
      "x+2",
      "x-2"
    ],
    "correct": 1,
    "answer": "x+1",
    "solution": "x is even, so it is a multiple of 2.\nEven and odd numbers alternate on the number line.\nSo the next consecutive odd number is x + 1.",
    "exam": "NTPC - 3 April 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 167,
    "question": "Find the difference between the place value and face value of the digit 9 in the 229301?",
    "options": [
      "9292",
      "8991",
      "0",
      "220"
    ],
    "correct": 1,
    "answer": "8991",
    "solution": "Place value depends on position; face value is the digit itself.\nIn 229301 the 9 is in the thousands place, so its place value = 9000.\nFace value of 9 = 9.\nDifference = 9000 − 9 = 8991.",
    "exam": "NTPC - 3 April 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 168,
    "question": "The sum of two numbers is 437 and their product is 21982. Find the numbers.",
    "options": [
      "399 and 38",
      "295 and 142",
      "58 and 379",
      "323 and 114"
    ],
    "correct": 2,
    "answer": "58 and 379",
    "solution": "Need x + y = 437 and xy = 21982.\nTest the option pairs by their product.\n399 × 38 = 15162, 295 × 142 = 41890, 323 × 114 = 36822 — all wrong.\n58 × 379 = 21982 and 58 + 379 = 437.\nNumbers: 58 and 379.",
    "exam": "NTPC - 3 April 2021 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 169,
    "question": "If the sum of digits is 9 and the difference between the digit in the ten's place and the unit's place is 1, then the two-digit number is:",
    "options": [
      "45",
      "63",
      "54",
      "72"
    ],
    "correct": 2,
    "answer": "54",
    "solution": "Let the two-digit number have digits x (tens) and y (units).\nx + y = 9 and x − y = 1.\nAdding: 2x = 10, so x = 5 and y = 4.\nNumber = 54.",
    "exam": "NTPC - 30 March 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 170,
    "question": "Which of the following is the least of all?",
    "options": [
      "0.5",
      "1/0.5",
      "0.5 × 0.5",
      "0.5 × 2"
    ],
    "correct": 2,
    "answer": "0.5 × 0.5",
    "solution": "Evaluate each option.\n0.5 = 0.5; 1/0.5 = 2; 0.5 × 0.5 = 0.25; 0.5 × 2 = 1.\nThe smallest value is 0.25.\nAnswer: 0.5 × 0.5.",
    "exam": "NTPC - 30 March 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 171,
    "question": "Find the least number to be added to 1739 so that it is exactly divisible by 11.",
    "options": [
      "11",
      "2",
      "1",
      "10"
    ],
    "correct": 3,
    "answer": "10",
    "solution": "1739 = 11 × 158 + 1, so the remainder is 1.\nTo reach the next multiple of 11, add 11 − 1 = 10.\nCheck: 1749 = 11 × 159.",
    "exam": "NTPC - 30 March 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 172,
    "question": "A square ground is to be covered by planting 100 saplings on each side. How many saplings are needed in all?",
    "options": [
      "400",
      "404",
      "396",
      "408"
    ],
    "correct": 2,
    "answer": "396",
    "solution": "The ground is square with 100 saplings on each side.\n4 sides × 100 = 400, but each corner sapling is counted on two sides.\nSubtract the 4 corners: 400 − 4 = 396.",
    "exam": "NTPC - 30 March 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 173,
    "question": "Find the greatest length which can be used to measure exactly three cloth pieces of length 1.26m, 1.98m, and 1.62m respectively.",
    "options": [
      "12 cm",
      "14 cm",
      "16 cm",
      "18 cm"
    ],
    "correct": 3,
    "answer": "18 cm",
    "solution": "Convert to cm: 126 cm, 198 cm and 162 cm.\nThe greatest common measuring length is HCF(126, 198, 162).\n126 = 18 × 7, 198 = 18 × 11, 162 = 18 × 9, and 7, 11, 9 share no common factor.\nGreatest length = 18 cm.",
    "exam": "NTPC - 31 March 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 174,
    "question": "What number from the following should be deducted from 1184 to make it exactly divisible by 21?",
    "options": [
      "15",
      "12",
      "8",
      "7"
    ],
    "correct": 2,
    "answer": "8",
    "solution": "1184 = 21 × 56 + 8.\nThe remainder is 8.\nSubtracting 8 gives 1176 = 21 × 56, which is exactly divisible.\nAnswer: 8.",
    "exam": "NTPC - 31 March 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 175,
    "question": "97 × 97 = ?",
    "options": [
      "9391",
      "9409",
      "9049",
      "9309"
    ],
    "correct": 1,
    "answer": "9409",
    "solution": "97 × 97 = (100 − 3)².\n= 100² − 2 × 100 × 3 + 3².\n= 10000 − 600 + 9.\n= 9409.",
    "exam": "NTPC - 31 March 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 176,
    "question": "78 books, 114 crayons and 141 notebooks were distributed to school children equally. It was found that 6 were left undistributed in each. What was the total number of children?",
    "options": [
      "9",
      "8",
      "13",
      "12"
    ],
    "correct": 0,
    "answer": "9",
    "solution": "Items actually distributed: 78 − 6 = 72, 114 − 6 = 108, 141 − 6 = 135.\n72 = 2³ × 3², 108 = 2² × 3³, 135 = 3³ × 5.\nHCF = 3² = 9.\nNumber of students = 9.",
    "exam": "NTPC - 3 April 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 177,
    "question": "By dividing 14528 by a certain number, Suresh gets 83 as the quotient and 3 as the remainder. What is the divisor?",
    "options": [
      "165",
      "185",
      "195",
      "175"
    ],
    "correct": 3,
    "answer": "175",
    "solution": "Divisor = (Dividend − Remainder) ÷ Quotient.\n= (14528 − 3) ÷ 83.\n= 14525 ÷ 83 = 175.\nDivisor = 175.",
    "exam": "NTPC - 18 April 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 178,
    "question": "Sita starts to calculate the sum of all odd natural numbers less than 72. What result does she get?",
    "options": [
      "1196",
      "1296",
      "1331",
      "1276"
    ],
    "correct": 1,
    "answer": "1296",
    "solution": "Odd natural numbers less than 72 are 1, 3, 5, …, 71.\nCount = (71 + 1)/2 = 36.\nSum of the first n odd numbers = n².\nSum = 36² = 1296.",
    "exam": "NTPC - 18 April 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 179,
    "question": "Find the least number which when divided by 12, 15, 18 and 27 leaves remainders 10, 13, 16 and 25 respectively.",
    "options": [
      "540",
      "538",
      "542",
      "552"
    ],
    "correct": 1,
    "answer": "538",
    "solution": "Divisor minus remainder: 12 − 10 = 15 − 13 = 18 − 16 = 27 − 25 = 2 in every case.\nSo the number is 2 less than a multiple of LCM(12, 15, 18, 27).\nLCM = 2² × 3³ × 5 = 540.\nNumber = 540 − 2 = 538.",
    "exam": "NTPC - 16 April 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 180,
    "question": "Find the remainder when 4^13 divided by 3.",
    "options": [
      "1",
      "2",
      "0",
      "3"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "Write 4 = 3 + 1, so 4¹³ = (3 + 1)¹³.\nEvery term of the expansion except 1¹³ contains a factor 3.\nSo 4¹³ leaves the same remainder as 1¹³ = 1.\nRemainder = 1.",
    "exam": "NTPC - 16 April 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 181,
    "question": "What is the minimum value of 'Y' for which 267Y2 is divisible by 3?",
    "options": [
      "2",
      "1",
      "0",
      "5"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "For divisibility by 3 the digit sum must be a multiple of 3.\nDigit sum of 267Y2 = 2 + 6 + 7 + Y + 2 = 17 + Y.\nThe next multiple of 3 after 17 is 18, so Y = 1.\nAnswer: Y = 1.",
    "exam": "NTPC - 16 April 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 182,
    "question": "Find the largest number of three digits exactly divisible by 15, 18, 27 and 30.",
    "options": [
      "870",
      "900",
      "810",
      "780"
    ],
    "correct": 2,
    "answer": "810",
    "solution": "15 = 3 × 5, 18 = 2 × 3², 27 = 3³, 30 = 2 × 3 × 5.\nLCM = 2 × 3³ × 5 = 270.\nMultiples of 270: 540, 810, 1080.\nLargest 3-digit multiple = 810.",
    "exam": "NTPC - 12 April 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 183,
    "question": "In a number system, on dividing 11509 by a certain number, Mukesh gets 71 as the quotient and 7 as the remainder. What is the divisor?",
    "options": [
      "132",
      "172",
      "182",
      "162"
    ],
    "correct": 3,
    "answer": "162",
    "solution": "Dividend = Divisor × Quotient + Remainder.\nDivisor = (11509 − 7) ÷ 71.\n= 11502 ÷ 71 = 162.\nDivisor = 162.",
    "exam": "NTPC - 12 April 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 184,
    "question": "If 70% of 5/7th of a number is 90, find the number",
    "options": [
      "150",
      "180",
      "160",
      "190"
    ],
    "correct": 1,
    "answer": "180",
    "solution": "Let the number be x.\n70% of 5/7 of x = 7/10 × 5/7 × x = x/2.\nx/2 = 90.\nx = 180.",
    "exam": "NTPC - 12 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 185,
    "question": "How many prime numbers are there between the positive integers 60 and 100?",
    "options": [
      "9",
      "6",
      "7",
      "8"
    ],
    "correct": 3,
    "answer": "8",
    "solution": "Check each number from 61 to 99 for factors.\nPrimes between 60 and 100: 61, 67, 71, 73, 79, 83, 89, 97.\nThat is 8 primes.\nAnswer: 8.",
    "exam": "NTPC - 9 April 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 186,
    "question": "The sum of two positive integers is 34 and their difference is 8. Find their product.",
    "options": [
      "308",
      "273",
      "209",
      "345"
    ],
    "correct": 1,
    "answer": "273",
    "solution": "A + B = 34 and A − B = 8.\nAdding: 2A = 42, so A = 21.\nB = 34 − 21 = 13.\nA × B = 21 × 13 = 273.",
    "exam": "NTPC - 9 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 187,
    "question": "What is the least number that would be subtracted from 63789474 so that the remaining number is divisible by 9?",
    "options": [
      "5",
      "6",
      "3",
      "4"
    ],
    "correct": 2,
    "answer": "3",
    "solution": "A number is divisible by 9 when its digit sum is a multiple of 9.\nDigit sum of 63789474 = 6 + 3 + 7 + 8 + 9 + 4 + 7 + 4 = 48.\n48 leaves remainder 3 on division by 9.\nSubtract 3: 63789471 is divisible by 9.\nLeast number = 3.",
    "exam": "UP SI - 2 Dec 2021 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 188,
    "question": "Find the sum of 4 terms in a GP, given the first term is 16 and the common ratio is 6.",
    "options": [
      "4144",
      "4244",
      "4344",
      "4044"
    ],
    "correct": 0,
    "answer": "4144",
    "solution": "Sum of n terms of a GP: Sn = a(rⁿ − 1)/(r − 1).\nHere a = 16, r = 6, n = 4.\nS4 = 16 × (6⁴ − 1)/(6 − 1) = 16 × 1295/5.\n= 16 × 259 = 4144.",
    "exam": "UP SI - 2 Dec 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 189,
    "question": "Find the sum of the first 151 terms of an AP whose first term and third term are 175 and 185 respectively.",
    "options": [
      "84050",
      "81050",
      "82050",
      "83050"
    ],
    "correct": 3,
    "answer": "83050",
    "solution": "Terms go 175, 180, 185, … so a = 175 and d = (185 − 175)/2 = 5; n = 151.\nSn = n/2 × [2a + (n − 1)d].\n= 151/2 × [350 + 150 × 5] = 151/2 × 1100.\n= 151 × 550 = 83050.",
    "exam": "UP SI - 2 Dec 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 190,
    "question": "Find the fraction of 0.3585858 ...",
    "options": [
      "335/990",
      "355/990",
      "365/990",
      "345/990"
    ],
    "correct": 1,
    "answer": "355/990",
    "solution": "0.3585858… = 0.3 followed by the repeating block 58.\nNumerator: number from all digits after the point minus the non-repeating part = 358 − 3 = 355.\nDenominator: one 9 per repeating digit, then one 0 per non-repeating digit = 990.\nFraction = 355/990.",
    "exam": "UP SI - 2 Dec 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 191,
    "question": "When a positive number N is divided by 13 leaves the remainder 11, then find the remainder when 26N is divided by the same divisor.",
    "options": [
      "0",
      "3",
      "10",
      "8"
    ],
    "correct": 0,
    "answer": "0",
    "solution": "N leaves remainder 11 when divided by 13, so N = 13x + 11.\n26N = 26(13x + 11) = 13 × (26x + 22).\nSo 26N is a multiple of 13.\nRemainder = 0 (e.g. N = 24: 26 × 24 = 624 = 13 × 48).",
    "exam": "UP SI - 2 Dec 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 192,
    "question": "Two alarm clocks ring their alarms at regular intervals of 144 seconds and 120 seconds. If they first beep together at 6:00 pm, at what time will they beep together again for the next time?",
    "options": [
      "6:18 PM",
      "6:15PM",
      "6:21PM",
      "6:12PM"
    ],
    "correct": 3,
    "answer": "6:12PM",
    "solution": "The two beep together again after LCM(144, 120) seconds.\n144 = 2⁴ × 3², 120 = 2³ × 3 × 5, so LCM = 2⁴ × 3² × 5 = 720 seconds.\n720 seconds = 12 minutes.\nNext joint beep: 6:00 PM + 12 min = 6:12 PM.",
    "exam": "UP SI - 2 Dec 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 193,
    "question": "Find the sum of 4 terms in a GP, given first term is 15 and common ratio is 4.",
    "options": [
      "1275",
      "1274",
      "1277",
      "1276"
    ],
    "correct": 0,
    "answer": "1275",
    "solution": "GP with a = 15, common ratio r = 4, n = 4.\nSn = a(rⁿ − 1)/(r − 1).\nS4 = 15 × (4⁴ − 1)/(4 − 1) = 15 × 255/3.\n= 5 × 255 = 1275.",
    "exam": "UP SI - 13 Nov 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 194,
    "question": "Find the units digit in (152)^57 × (143)^82.",
    "options": [
      "8",
      "2",
      "6",
      "4"
    ],
    "correct": 0,
    "answer": "8",
    "solution": "Unit digit of (152)⁵⁷ × (143)⁸² depends on 2⁵⁷ × 3⁸².\nUnit digits of powers of 2 and 3 repeat every 4.\n57 = 4 × 14 + 1, so 2⁵⁷ ends like 2¹ = 2.\n82 = 4 × 20 + 2, so 3⁸² ends like 3² = 9.\n2 × 9 = 18, so the unit digit is 8.",
    "exam": "UP SI - 16 Nov 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 195,
    "question": "If the first term is 64 and the common ratio is 3/4, what will be the 4th term of the GP?",
    "options": [
      "25",
      "31",
      "29",
      "27"
    ],
    "correct": 3,
    "answer": "27",
    "solution": "The G.P. has first term a = 64 and common ratio r = 3/4.\nnth term = a × r^(n − 1), so the 4th term = 64 × (3/4)³.\n(3/4)³ = 27/64.\n4th term = 64 × 27/64 = 27.",
    "exam": "UP SI - 16 Nov 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 196,
    "question": "What is the least number that would be added to 78489656 so that the resultant number is divisible by 9?",
    "options": [
      "4",
      "2",
      "1",
      "3"
    ],
    "correct": 2,
    "answer": "1",
    "solution": "A number is divisible by 9 when its digit sum is divisible by 9.\nDigit sum of 78489656 = 7 + 8 + 4 + 8 + 9 + 6 + 5 + 6 = 53.\nThe next multiple of 9 above 53 is 54.\nSo 54 − 53 = 1 must be added.",
    "exam": "UP SI - 16 Nov 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 197,
    "question": "Find the sum up to 151 terms of the sequence 243, 256, 269,...",
    "options": [
      "183917",
      "183918",
      "183915",
      "183916"
    ],
    "correct": 1,
    "answer": "183918",
    "solution": "Series 243, 256, 269, ... has a = 243 and d = 13, so it is an A.P.\nSum of n terms = (n/2) × [2a + (n − 1)d].\nFor n = 151: (151/2) × [486 + 150 × 13] = (151/2) × [486 + 1950].\n= (151/2) × 2436 = 151 × 1218 = 183918.",
    "exam": "UP SI - 13 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 198,
    "question": "Find the highest length that can be used to measure exactly the lengths 42 m, 63 m, 84 m, and 105 m. (In m)",
    "options": [
      "23",
      "22",
      "21",
      "24"
    ],
    "correct": 2,
    "answer": "21",
    "solution": "The longest tape that measures all lengths exactly is HCF(42, 63, 84, 105).\n42 = 2 × 3 × 7, 63 = 3 × 3 × 7, 84 = 2 × 2 × 3 × 7, 105 = 3 × 5 × 7.\nCommon factors: 3 × 7 = 21.\nSo the greatest length is 21 m.",
    "exam": "UP SI - 13 Nov 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 199,
    "question": "A number, when divided by 405, leaves a remainder of 30. What will be the remainder when the same number is divided by 27?",
    "options": [
      "1",
      "3",
      "4",
      "2"
    ],
    "correct": 1,
    "answer": "3",
    "solution": "Let N = 405q + 30.\n405 = 27 × 15, so 405q is divisible by 27.\nHence the remainder of N on division by 27 equals the remainder of 30 by 27.\n30 = 27 + 3, so the remainder is 3.",
    "exam": "UP SI - 13 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 200,
    "question": "Find the highest length that can be used to measure exactly the lengths 46 m, 69 m, 92 m, and 115 m.",
    "options": [
      "25",
      "23",
      "27",
      "29"
    ],
    "correct": 1,
    "answer": "23",
    "solution": "The greatest length that measures all exactly is HCF(46, 69, 92, 115).\n46 = 2 × 23, 69 = 3 × 23, 92 = 4 × 23, 115 = 5 × 23.\nThe multipliers 2, 3, 4, 5 have no common factor, so HCF = 23.\nGreatest length = 23 m.",
    "exam": "UP SI - 16 Nov 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 201,
    "question": "Find the sum up to 159 terms of the sequence 267, 272, 277, ...",
    "options": [
      "103258",
      "102258",
      "104258",
      "105258"
    ],
    "correct": 3,
    "answer": "105258",
    "solution": "Series 267, 272, 277, ... is an A.P. with a = 267, d = 5.\nSum of 159 terms = (159/2) × [2 × 267 + 158 × 5].\n= (159/2) × [534 + 790] = (159/2) × 1324.\n= 159 × 662 = 105258.",
    "exam": "UP SI - 16 Nov 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 202,
    "question": "Find the unit digit in 676 × 376 × 437 × 913 × 423 × 337 × 421.",
    "options": [
      "12",
      "8",
      "6",
      "10"
    ],
    "correct": 2,
    "answer": "6",
    "solution": "Only unit digits matter: 6, 6, 7, 3, 3, 7, 1.\n6 × 6 = 36 → 6.\n7 × 3 = 21 → 1, and 3 × 7 = 21 → 1.\nProduct of unit digits → 6 × 1 × 1 × 1 = 6.\nUnit digit = 6.",
    "exam": "UP SI - 13 Nov 2021 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 203,
    "question": "If the first term is 125 and the common ratio is 2/5, what will be the 4th term of the GP?",
    "options": [
      "8",
      "12",
      "6",
      "10"
    ],
    "correct": 0,
    "answer": "8",
    "solution": "G.P. with a = 125 and r = 2/5.\n4th term = a × r³ = 125 × (2/5)³.\n(2/5)³ = 8/125.\n4th term = 125 × 8/125 = 8.",
    "exam": "UP SI - 13 Nov 2021 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 204,
    "question": "Two alarm clocks ring their alarms at intervals of 60 seconds and 88 seconds. If they first beep together at 6:00 pm, at what time will they beep together again for the next time?",
    "options": [
      "6:22 PM",
      "5:22 AM",
      "5:22 PM",
      "6:22 AM"
    ],
    "correct": 0,
    "answer": "6:22 PM",
    "solution": "The clocks ring together again after LCM(60, 88) seconds.\n60 = 2² × 3 × 5, 88 = 2³ × 11.\nLCM = 2³ × 3 × 5 × 11 = 1320 seconds = 22 minutes.\nNext joint ring = 6:00 PM + 22 min = 6:22 PM.",
    "exam": "UP SI - 13 Nov 2021 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 205,
    "question": "Find the units digit in (257)^45 × (248)^73.",
    "options": [
      "4",
      "5",
      "3",
      "6"
    ],
    "correct": 3,
    "answer": "6",
    "solution": "Unit digit of (257)^45 follows 7: cycle 7, 9, 3, 1 (length 4).\n45 = 4 × 11 + 1, so 7^45 ends in 7.\nUnit digit of (248)^73 follows 8: cycle 8, 4, 2, 6.\n73 = 4 × 18 + 1, so 8^73 ends in 8.\n7 × 8 = 56, so the unit digit is 6.",
    "exam": "UP SI - 13 Nov 2021 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 206,
    "question": "The 17th and 1st terms of an AP are 315 and 251 respectively. Find the sum upto 24 terms.",
    "options": [
      "7428",
      "7228",
      "7328",
      "7128"
    ],
    "correct": 3,
    "answer": "7128",
    "solution": "a = 251 and the 17th term a + 16d = 315.\n16d = 64, so d = 4.\nS24 = (24/2) × [2 × 251 + 23 × 4].\n= 12 × [502 + 92] = 12 × 594 = 7128.",
    "exam": "UP SI - 13 Nov 2021 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 207,
    "question": "Find the number of trailing zeros in 15245!.",
    "options": [
      "3807",
      "3607",
      "3707",
      "3507"
    ],
    "correct": 0,
    "answer": "3807",
    "solution": "Trailing zeros of n! = number of factors 5 in n!.\n15245 ÷ 5 = 3049, 3049 ÷ 5 = 609 (integer part), 609 ÷ 5 = 121.\n121 ÷ 5 = 24, 24 ÷ 5 = 4, and 4 < 5 stops.\nTotal = 3049 + 609 + 121 + 24 + 4 = 3807.",
    "exam": "UP SI - 17 Nov 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 208,
    "question": "Find the sum of all 3 digit numbers that leave a remainder of 3 when divided by 8.",
    "options": [
      "65124",
      "61712",
      "68956",
      "54326"
    ],
    "correct": 1,
    "answer": "61712",
    "solution": "3-digit numbers leaving remainder 3 when divided by 8: smallest 107, largest 995.\nThey form an A.P. with d = 8: 995 = 107 + (n − 1) × 8, so n − 1 = 111, n = 112.\nSum = (n/2) × (first + last) = 56 × (107 + 995).\n= 56 × 1102 = 61712.",
    "exam": "UP SI - 17 Nov 2021 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 209,
    "question": "Find the number of factors in 1540.",
    "options": [
      "26",
      "22",
      "20",
      "24"
    ],
    "correct": 3,
    "answer": "24",
    "solution": "If N = x^a × y^b × z^c..., number of factors = (a + 1)(b + 1)(c + 1)...\n1540 = 2² × 5 × 7 × 11.\nNumber of factors = (2 + 1)(1 + 1)(1 + 1)(1 + 1).\n= 3 × 2 × 2 × 2 = 24.",
    "exam": "UP SI - 17 Nov 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 210,
    "question": "Find the sum of the G.P.: 9/10, 9/100, 9/1000, 9/10000, ..... to n terms.",
    "options": [
      "(2/5)[1 − (1/10)^n]",
      "(2/9)[1 − (1/10)^n]",
      "(7/9)[1 − (1/10)^n]",
      "[1 − (1/10)^n]"
    ],
    "correct": 3,
    "answer": "[1 − (1/10)^n]",
    "solution": "The series 9/10 + 9/100 + 9/1000 + ... is a G.P. with a = 9/10 and r = 1/10.\nSn = a(1 − r^n)/(1 − r).\n= (9/10)(1 − (1/10)^n) ÷ (9/10).\n= 1 − (1/10)^n.",
    "exam": "UP SI - 17 Nov 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 211,
    "question": "When a number is divided by 7991, the remainder is 89. What will be the remainder when the same number is divided by 61?",
    "options": [
      "24",
      "22",
      "26",
      "28"
    ],
    "correct": 3,
    "answer": "28",
    "solution": "Number = 7991q + 89.\n7991 = 61 × 131, so 7991q leaves remainder 0 on division by 61.\n89 = 61 + 28, so 89 leaves remainder 28.\nNumber = 61(131q + 1) + 28, so the remainder is 28.",
    "exam": "UP SI - 29 Nov 2021 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 212,
    "question": "What is the sum of the first 14 terms of an A.P. whose 10th and 6th terms are 27.25 and 23.25 respectively?",
    "options": [
      "398.5",
      "246.5",
      "346.5",
      "356.5"
    ],
    "correct": 2,
    "answer": "346.5",
    "solution": "10th term: a + 9d = 27.25; 6th term: a + 5d = 23.25.\nSubtracting: 4d = 4, so d = 1 and a = 18.25.\nS14 = (14/2) × [2 × 18.25 + 13 × 1].\n= 7 × [36.5 + 13] = 7 × 49.5 = 346.5.",
    "exam": "UP SI - 29 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 213,
    "question": "Find the sum of the G.P.: 5/6, 5/36, 5/216, 5/1296, ... to n terms.",
    "options": [
      "1 − (1/6)^n",
      "(4/5)[1 − (1/6)^n]",
      "(5/4)[1 − (1/6)^n]",
      "(2/5)[1 − (1/6)^n]"
    ],
    "correct": 0,
    "answer": "1 − (1/6)^n",
    "solution": "5/6, 5/36, 5/216, ... is a G.P. with a = 5/6 and r = (5/36) ÷ (5/6) = 1/6.\nSn = a(1 − r^n)/(1 − r).\n= (5/6)(1 − (1/6)^n) ÷ (5/6).\n= 1 − (1/6)^n.",
    "exam": "UP SI - 29 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 214,
    "question": "When a positive number n is divided by 15 leaves the remainder 13, when 5n is divided by the same number, then find the remainder.",
    "options": [
      "5",
      "6",
      "8",
      "7"
    ],
    "correct": 0,
    "answer": "5",
    "solution": "n = 15k + 13.\n5n = 75k + 65.\n65 = 15 × 4 + 5, so 5n = 15(5k + 4) + 5.\nRemainder when 5n is divided by 15 = 5.",
    "exam": "UP SI - 29 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 215,
    "question": "A shopkeeper has 3 different qualities of Oil, 713 litters of 1st quality, 759 litters of 2nd quality, and 782 litters of 3rd quality. Find the least possible number of bottles of equal size in which different Oils of different qualities can be filled without mixing.",
    "options": [
      "81",
      "98",
      "86",
      "65"
    ],
    "correct": 1,
    "answer": "98",
    "solution": "Fewest bottles means the largest bottle size = HCF(713, 759, 782).\n713 = 23 × 31, 759 = 3 × 11 × 23, 782 = 2 × 17 × 23, so HCF = 23.\nBottles = 713/23 + 759/23 + 782/23 = 31 + 33 + 34.\nLeast number of bottles = 98.",
    "exam": "UP SI - 29 Nov 2021 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 216,
    "question": "Find the sum up to 155 terms of the sequence 255, 264, 273, ...",
    "options": [
      "126940",
      "146940",
      "116940",
      "136940"
    ],
    "correct": 1,
    "answer": "146940",
    "solution": "255, 264, 273, ... is an A.P. with a = 255, d = 9.\nS155 = (155/2) × [2 × 255 + 154 × 9].\n= (155/2) × [510 + 1386] = (155/2) × 1896.\n= 155 × 948 = 146940.",
    "exam": "UP SI - 25 Nov 2021 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 217,
    "question": "Find the fraction of 0.538888...",
    "options": [
      "487/900",
      "485/900",
      "481/900",
      "483/900"
    ],
    "correct": 1,
    "answer": "485/900",
    "solution": "Let x = 0.53888...\n100x = 53.888... and 1000x = 538.888...\nSubtracting: 900x = 538 − 53 = 485.\nx = 485/900.",
    "exam": "UP SI - 25 Nov 2021 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 218,
    "question": "In a division sum, the divisor is 11 times the quotient and 22 times the remainder. If the remainder is 9 then find the dividend.",
    "options": [
      "3473",
      "3673",
      "3873",
      "3573"
    ],
    "correct": 3,
    "answer": "3573",
    "solution": "Divisor = 11 × quotient = 22 × remainder, with remainder 9.\nDivisor = 22 × 9 = 198.\nQuotient = 198 ÷ 11 = 18.\nDividend = 198 × 18 + 9 = 3564 + 9 = 3573.",
    "exam": "UP SI - 25 Nov 2021 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 219,
    "question": "Find the sum of 5 terms in a GP, given that the first term is 14 and the common ratio is 5.",
    "options": [
      "13934",
      "11934",
      "12934",
      "10934"
    ],
    "correct": 3,
    "answer": "10934",
    "solution": "G.P. with a = 14 and r = 5.\nSn = a(r^n − 1)/(r − 1).\nS5 = 14 × (5^5 − 1)/4 = 14 × 3124/4.\n= 14 × 781 = 10934.",
    "exam": "UP SI - 25 Nov 2021 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 220,
    "question": "Find the highest length that can be used to measure exactly the lengths 44 m, 66 m, 88 m, and 110 m.",
    "options": [
      "28",
      "26",
      "24",
      "22"
    ],
    "correct": 3,
    "answer": "22",
    "solution": "The greatest length is HCF(44, 66, 88, 110).\n44 = 2² × 11, 66 = 2 × 3 × 11, 88 = 2³ × 11, 110 = 2 × 5 × 11.\nCommon factor = 2 × 11 = 22.\nGreatest length = 22 m.",
    "exam": "UP SI - 25 Nov 2021 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 221,
    "question": "When a positive number N is divided by 9 leave the remainder 2, then find the remainder when 13N is divided by the same divisor.",
    "options": [
      "6",
      "2",
      "4",
      "8"
    ],
    "correct": 3,
    "answer": "8",
    "solution": "Write N = 9k + 2.\n13N = 117k + 26.\n117k = 9 × 13k is divisible by 9.\n26 = 9 × 2 + 8, so 13N leaves remainder 8 on division by 9.",
    "exam": "UP SI - 25 Nov 2021 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 222,
    "question": "How many numbers up to 880 are divisible by both, 3 and 5?",
    "options": [
      "42",
      "56",
      "52",
      "58"
    ],
    "correct": 3,
    "answer": "58",
    "solution": "A number divisible by both 3 and 5 is divisible by LCM(3, 5) = 15.\nCount of multiples of 15 up to 880 = integer part of 880/15.\n880/15 = 58.67, so the integer part is 58.\nThere are 58 such numbers.",
    "exam": "UP SI - 20 Nov 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 223,
    "question": "A number divided by 17 leaves 6 as a remainder. What is the remainder when the square of the same number is divided by 17?",
    "options": [
      "6",
      "4",
      "2",
      "8"
    ],
    "correct": 2,
    "answer": "2",
    "solution": "Write N = 17k + 6.\nN² = 289k² + 204k + 36.\n289k² + 204k = 17(17k² + 12k) is divisible by 17.\n36 = 17 × 2 + 2, so N² leaves remainder 2 on division by 17.",
    "exam": "UP SI - 20 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 224,
    "question": "Find the smallest 4-digit number which if divided by 10, 12, 15, 24, or 30 leaves the remainder as 9.",
    "options": [
      "1087",
      "1073",
      "1089",
      "1080"
    ],
    "correct": 2,
    "answer": "1089",
    "solution": "LCM(10, 12, 15, 24, 30) = 120.\nSmallest 4-digit number is 1000; 1000 ÷ 120 leaves remainder 40.\nSmallest 4-digit multiple of 120 = 1000 − 40 + 120 = 1080.\nAdding the required remainder 9 gives 1080 + 9 = 1089.",
    "exam": "UP SI - 20 Nov 2021 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 225,
    "question": "Find the remainder when 571110132 is divided by 9.",
    "options": [
      "4",
      "3",
      "5",
      "6"
    ],
    "correct": 1,
    "answer": "3",
    "solution": "A number and its digit sum leave the same remainder when divided by 9.\nDigit sum of 571110132 = 5 + 7 + 1 + 1 + 1 + 0 + 1 + 3 + 2 = 21.\n21 = 9 × 2 + 3.\nRequired remainder = 3.",
    "exam": "UP SI - 20 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 226,
    "question": "Find the sum of the G.P.: 11/5, 11/25, 11/125, 11/625, ... to n terms",
    "options": [
      "(2/5)[1 − (1/5)^n]",
      "(4/11)[1 − (1/5)^n]",
      "(11/5)[1 − (1/5)^n]",
      "(11/4)[1 − (1/5)^n]"
    ],
    "correct": 3,
    "answer": "(11/4)[1 − (1/5)^n]",
    "solution": "11/5, 11/25, 11/125, ... is a G.P. with a = 11/5 and r = 1/5.\nSn = a(1 − r^n)/(1 − r).\n= (11/5)(1 − (1/5)^n) ÷ (4/5).\n= (11/4)[1 − (1/5)^n].",
    "exam": "UP SI - 20 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 227,
    "question": "Find the sum of all 3 digit numbers that leave a remainder of 5 when divided by 10.",
    "options": [
      "72000",
      "54800",
      "56500",
      "49500"
    ],
    "correct": 3,
    "answer": "49500",
    "solution": "Three-digit numbers leaving remainder 5 when divided by 10: 105, 115, ..., 995.\nThis is an A.P. with d = 10; n = (995 − 105)/10 + 1 = 90.\nSum = (n/2)(first + last) = 45 × (105 + 995).\n= 45 × 1100 = 49500.",
    "exam": "UP SI - 1 Dec 2021 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 228,
    "question": "Find the number of factors in 1750.",
    "options": [
      "22",
      "18",
      "20",
      "16"
    ],
    "correct": 3,
    "answer": "16",
    "solution": "1750 = 2¹ × 5³ × 7¹.\nNumber of factors = product of (power + 1).\n= (1 + 1)(3 + 1)(1 + 1).\n= 2 × 4 × 2 = 16.",
    "exam": "UP SI - 1 Dec 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 229,
    "question": "Find the number of trailing zeros in 15870!.",
    "options": [
      "3765",
      "3865",
      "3665",
      "3965"
    ],
    "correct": 3,
    "answer": "3965",
    "solution": "Trailing zeros of 15870! = number of factors 5 in it.\nTake integer parts: 15870 ÷ 5 = 3174, 3174 ÷ 5 = 634, 634 ÷ 5 = 126.\n126 ÷ 5 = 25, 25 ÷ 5 = 5, 5 ÷ 5 = 1.\nTotal = 3174 + 634 + 126 + 25 + 5 + 1 = 3965.",
    "exam": "UP SI - 1 Dec 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 230,
    "question": "When a number is divided by 6171 gives the remainder 99. What will be the remainder when the same number is divided by 51?",
    "options": [
      "48",
      "44",
      "36",
      "40"
    ],
    "correct": 0,
    "answer": "48",
    "solution": "N = 6171Q + 99.\n6171 = 51 × 121, so 6171Q is divisible by 51.\n99 = 51 + 48.\nSo N = 51(121Q + 1) + 48, and the remainder is 48.",
    "exam": "UP SI - 21 Nov 2021 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 231,
    "question": "A shopkeeper has 3 different qualities of Milk. 609 liters of 1st quality, 667 liters of 2nd quality and 725 liters of 3rd quality. Find the least possible number of bottles of equal size in which different Milk of different qualities can be filled without mixing?",
    "options": [
      "65",
      "29",
      "49",
      "69"
    ],
    "correct": 3,
    "answer": "69",
    "solution": "Fewest bottles means the largest bottle size = HCF(609, 667, 725).\n609 = 29 × 21, 667 = 29 × 23, 725 = 29 × 25, and 21, 23, 25 share no common factor, so HCF = 29.\nBottles = 609/29 + 667/29 + 725/29 = 21 + 23 + 25.\nLeast number of bottles = 69.",
    "exam": "UP SI - 21 Nov 2021 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 232,
    "question": "Find the sum of the G.P. 4/5, 4/25, 4/125, 4/625,... to n terms.",
    "options": [
      "(2/5)[1 − (1/5)^n]",
      "(5/4)[1 − (1/5)^n]",
      "1 − (1/5)^n",
      "(4/5)[1 − (1/5)^n]"
    ],
    "correct": 2,
    "answer": "1 − (1/5)^n",
    "solution": "4/5, 4/25, 4/125, ... is a G.P. with a = 4/5 and r = 1/5.\nSn = a(1 − r^n)/(1 − r).\n= (4/5)(1 − (1/5)^n) ÷ (4/5).\n= 1 − (1/5)^n.",
    "exam": "UP SI - 21 Nov 2021 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 233,
    "question": "When a positive number n is divided by 12 leaves the remainder 4, when 8n is divided by the same number, then find the remainder.",
    "options": [
      "12",
      "14",
      "8",
      "10"
    ],
    "correct": 2,
    "answer": "8",
    "solution": "n = 12Q + 4.\n8n = 96Q + 32.\n32 = 12 × 2 + 8, so 8n = 12(8Q + 2) + 8.\nRemainder when 8n is divided by 12 = 8.",
    "exam": "UP SI - 21 Nov 2021 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 234,
    "question": "What is the sum of the first 14 terms of an A.P whose 10th and 6th terms are 7.25 and 3.25 respectively?",
    "options": [
      "66.5",
      "73.5",
      "75.5",
      "64.5"
    ],
    "correct": 0,
    "answer": "66.5",
    "solution": "10th term: a + 9d = 7.25; 6th term: a + 5d = 3.25.\nSubtracting: 4d = 4, so d = 1 and a = −1.75.\nS14 = (14/2) × [2 × (−1.75) + 13 × 1].\n= 7 × (−3.5 + 13) = 7 × 9.5 = 66.5.",
    "exam": "UP SI - 21 Nov 2021 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 235,
    "question": "How many numbers up to 910 are divisible by both 3 and 5?",
    "options": [
      "62",
      "60",
      "67",
      "61"
    ],
    "correct": 1,
    "answer": "60",
    "solution": "Divisible by both 3 and 5 means divisible by LCM(3, 5) = 15.\nCount of multiples of 15 up to 910 = integer part of 910/15.\n910/15 = 60.67, so the integer part is 60.\nThere are 60 such numbers.",
    "exam": "UP SI - 27 Nov 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 236,
    "question": "Find the sum of the G.P. 8/5, 8/25, 8/125, 8/625, ... to n terms.",
    "options": [
      "4[1 − (1/5)^n]",
      "2[1 − (1/5)^n]",
      "(2/5)[1 − (1/5)^n]",
      "(5/4)[1 − (1/5)^n]"
    ],
    "correct": 1,
    "answer": "2[1 − (1/5)^n]",
    "solution": "8/5, 8/25, 8/125, ... is a G.P. with a = 8/5 and r = 1/5.\nSn = a(1 − r^n)/(1 − r).\n= (8/5)(1 − (1/5)^n) ÷ (4/5).\n= 2[1 − (1/5)^n].",
    "exam": "UP SI - 27 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 237,
    "question": "A number divided by 15 leaves a remainder of 5. What is the remainder when the square of the same number is divided by 15?",
    "options": [
      "4",
      "6",
      "10",
      "8"
    ],
    "correct": 2,
    "answer": "10",
    "solution": "Write N = 15k + 5.\nN² = 225k² + 150k + 25.\n225k² + 150k = 15(15k² + 10k) is divisible by 15.\n25 = 15 + 10, so N² leaves remainder 10 on division by 15.",
    "exam": "UP SI - 27 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 238,
    "question": "Find the smallest 4-digit number that, if divided by 9, 12, 15, 18, or 36, leaves the remainder as 7.",
    "options": [
      "1087",
      "1100",
      "1080",
      "1073"
    ],
    "correct": 0,
    "answer": "1087",
    "solution": "LCM(9, 12, 15, 18, 36) = 180.\n1000 ÷ 180 leaves remainder 100.\nSmallest 4-digit multiple of 180 = 1000 − 100 + 180 = 1080.\nAdding the required remainder 7 gives 1080 + 7 = 1087.",
    "exam": "UP SI - 27 Nov 2021 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 239,
    "question": "Find the number of factors in 1610.",
    "options": [
      "16",
      "18",
      "20",
      "22"
    ],
    "correct": 0,
    "answer": "16",
    "solution": "1610 = 2¹ × 5¹ × 7¹ × 23¹.\nNumber of factors = product of (power + 1).\n= (1 + 1)(1 + 1)(1 + 1)(1 + 1).\n= 2 × 2 × 2 × 2 = 16.",
    "exam": "UP SI - 27 Nov 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 240,
    "question": "Find the sum of the G.P. 6/7, 6/49, 6/343, 6/2401, ... to n terms.",
    "options": [
      "1 − (1/7)^n",
      "(5/7)[1 − (1/7)^n]",
      "(6/7)[1 − (1/7)^n]",
      "(5/6)[1 − (1/7)^n]"
    ],
    "correct": 0,
    "answer": "1 − (1/7)^n",
    "solution": "The G.P. has a = 6/7 and r = (6/49) ÷ (6/7) = 1/7.\nSn = a(1 − r^n)/(1 − r).\n= (6/7)(1 − (1/7)^n) ÷ (6/7).\n= 1 − (1/7)^n.",
    "exam": "UP SI - 22 Nov 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 241,
    "question": "Find the remainder when 979^127 is divided by 35.",
    "options": [
      "28",
      "32",
      "30",
      "34"
    ],
    "correct": 3,
    "answer": "34",
    "solution": "979 = 35 × 27 + 34, so 979 leaves remainder 34 when divided by 35.\n34 ≡ −1 (mod 35), so 979 ≡ −1 (mod 35).\n979^127 ≡ (−1)^127 = −1 (mod 35), since 127 is odd.\n−1 ≡ 35 − 1 = 34 (mod 35).\nRemainder = 34.",
    "exam": "UP SI - 22 Nov 2021 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 242,
    "question": "The smallest number when divided by 8, 13 and 17 leaves a remainder 5. Find the remainder when the same number is divided by 9.",
    "options": [
      "2",
      "0",
      "4",
      "6"
    ],
    "correct": 1,
    "answer": "0",
    "solution": "The smallest number leaving remainder 5 when divided by 8, 13 and 17 is LCM(8, 13, 17) + 5.\nLCM = 8 × 13 × 17 = 1768 (pairwise co-prime).\nNumber = 1768 + 5 = 1773.\nDigit sum of 1773 = 18, divisible by 9, so the remainder on division by 9 is 0.",
    "exam": "UP SI - 22 Nov 2021 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 243,
    "question": "What is the sum of the first 17 terms of an A.P. whose 10th and 6th terms are 21.25 and 17.25 respectively?",
    "options": [
      "288.55",
      "345.45",
      "344.25",
      "366.25"
    ],
    "correct": 2,
    "answer": "344.25",
    "solution": "10th term: a + 9d = 21.25; 6th term: a + 5d = 17.25.\nSubtracting: 4d = 4, so d = 1 and a = 12.25.\nS17 = (17/2) × [2 × 12.25 + 16 × 1] = (17/2) × 40.5.\n= 17 × 20.25 = 344.25.",
    "exam": "UP SI - 22 Nov 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 244,
    "question": "Find the number of trailing zero's in 475!.",
    "options": [
      "117",
      "137",
      "147",
      "127"
    ],
    "correct": 0,
    "answer": "117",
    "solution": "Trailing zeros of 475! = number of factors 5 in it.\n475 ÷ 5 = 95.\n95 ÷ 5 = 19.\n19 ÷ 5 = 3 (integer part).\nTotal = 95 + 19 + 3 = 117.",
    "exam": "UP SI - 22 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 245,
    "question": "How many terms are there in G.P 3, 18, 108, ... , 23328?",
    "options": [
      "10",
      "8",
      "4",
      "6"
    ],
    "correct": 3,
    "answer": "6",
    "solution": "The G.P. has a = 3 and r = 18/3 = 6.\nLast term: 3 × 6^(n − 1) = 23328.\n6^(n − 1) = 7776 = 6^5.\nn − 1 = 5, so n = 6 terms.",
    "exam": "UP SI - 22 Nov 2021 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 246,
    "question": "Find the sum up to 157 terms of the sequence 261, 268, 275, ...",
    "options": [
      "126699",
      "126599",
      "126499",
      "126399"
    ],
    "correct": 0,
    "answer": "126699",
    "solution": "261, 268, 275, ... is an A.P. with a = 261, d = 7, n = 157.\nSn = (n/2) × [2a + (n − 1)d] = (157/2) × [522 + 156 × 7].\n= (157/2) × [522 + 1092] = (157/2) × 1614.\n= 157 × 807 = 126699.",
    "exam": "UP SI - 22 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 247,
    "question": "Find the number of trailing zeros in 15495!.",
    "options": [
      "3669",
      "3769",
      "3569",
      "3869"
    ],
    "correct": 3,
    "answer": "3869",
    "solution": "Trailing zeros of 15495! = number of factors 5 in it.\nTake integer parts: 15495 ÷ 5 = 3099, 3099 ÷ 5 = 619, 619 ÷ 5 = 123.\n123 ÷ 5 = 24, 24 ÷ 5 = 4, and 4 < 5 stops.\nTotal = 3099 + 619 + 123 + 24 + 4 = 3869.",
    "exam": "UP SI - 23 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 248,
    "question": "Find the sum of all 3 digit numbers that leave a remainder of 4 when divided by 10.",
    "options": [
      "36890",
      "45120",
      "36520",
      "49410"
    ],
    "correct": 3,
    "answer": "49410",
    "solution": "Three-digit numbers leaving remainder 4 when divided by 10: 104, 114, ..., 994.\nThis is an A.P. with a = 104, d = 10; n = (994 − 104)/10 + 1 = 90.\nSum = (n/2)(first + last) = 45 × (104 + 994).\n= 45 × 1098 = 49410.",
    "exam": "UP SI - 23 Nov 2021 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 249,
    "question": "Find the sum of the G.P.: 3/11, 3/121, 3/1331, 3/14641, ... to n terms.",
    "options": [
      "(3/10)[1 − (1/11)^n]",
      "(3/11)[1 − (1/11)^n]",
      "(3/7)[1 − (1/11)^n]",
      "(7/10)[1 − (1/11)^n]"
    ],
    "correct": 0,
    "answer": "(3/10)[1 − (1/11)^n]",
    "solution": "3/11, 3/121, 3/1331, ... is a G.P. with a = 3/11 and r = 1/11.\nSn = a(1 − r^n)/(1 − r).\n= (3/11)(1 − (1/11)^n) ÷ (10/11).\n= (3/10)[1 − (1/11)^n].",
    "exam": "UP SI - 23 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 250,
    "question": "How many times does the digit 3 appear when you count between 100 to 1000?",
    "options": [
      "275",
      "265",
      "270",
      "280"
    ],
    "correct": 3,
    "answer": "280",
    "solution": "Count how often digit 3 appears in 100 to 999, place by place.\nHundreds place: 300 to 399 gives 100 times.\nTens place: 9 choices of hundreds digit × 10 units digits = 90 times.\nUnits place: 9 × 10 = 90 times.\nTotal = 100 + 90 + 90 = 280.",
    "exam": "UP SI - 23 Nov 2021 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 251,
    "question": "The product of the two numbers is 1500 and their HCF is 10. The number of such possible pairs is/are:",
    "options": [
      "1",
      "3",
      "4",
      "2"
    ],
    "correct": 3,
    "answer": "2",
    "solution": "Since HCF = 10, write the numbers as 10x and 10y with x, y co-prime.\n10x × 10y = 1500 ⇒ xy = 15.\nCo-prime pairs with product 15: (1, 15) and (3, 5).\nSo there are 2 possible pairs: (10, 150) and (30, 50).",
    "exam": "CGL Tier II - 2 March 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 252,
    "question": "The LCM of x² − 8x + 15 and x² − 5x + 6 is:",
    "options": [
      "(x − 2)(x − 3)(x − 5)",
      "(x − 6)²(x + 1)(x − 3)",
      "(x − 6)(x + 1)(x − 3)",
      "(x + 6)(x + 1)(x − 3)"
    ],
    "correct": 0,
    "answer": "(x − 2)(x − 3)(x − 5)",
    "solution": "Factorise: x² − 8x + 15 = (x − 3)(x − 5).\nx² − 5x + 6 = (x − 2)(x − 3).\nLCM takes every factor with its highest power: (x − 2)(x − 3)(x − 5).",
    "exam": "CGL Tier II - 3 March 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 253,
    "question": "If the LCM and the HCF of two numbers are 12 and 2 respectively, then find the mean proportional of these numbers.",
    "options": [
      "2√6",
      "√14",
      "2",
      "√6"
    ],
    "correct": 0,
    "answer": "2√6",
    "solution": "Product of the numbers = LCM × HCF = 12 × 2 = 24.\nMean proportional of a and b = √(ab).\n√24 = 2√6.",
    "exam": "CGL - 17 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 254,
    "question": "The HCF of two numbers is one-twentieth of their LCM. If one of the numbers is 96 and the difference of the LCM and the HCF is 456, then what is the other number?",
    "options": [
      "48",
      "120",
      "144",
      "72"
    ],
    "correct": 1,
    "answer": "120",
    "solution": "Let HCF = x, then LCM = 20x.\nLCM − HCF = 19x = 456 ⇒ x = 24.\nHCF = 24, LCM = 480.\nOther number = (480 × 24)/96 = 11520/96 = 120.",
    "exam": "CHSL Tier II - 26 Jun 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 255,
    "question": "Let the HCF of m and n be 'a' and let n = ab, LCM of m and n is given by:",
    "options": [
      "bm",
      "am",
      "ab",
      "mn"
    ],
    "correct": 0,
    "answer": "bm",
    "solution": "m × n = HCF × LCM = a × LCM.\nLCM = mn/a.\nPut n = ab: LCM = m × ab/a = bm.",
    "exam": "CPO - 04 Oct 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 256,
    "question": "The HCF and the LCM of two numbers are 5 and 175, respectively. If the ratio of the two numbers is 5 : 7, the larger of the two numbers is ______.",
    "options": [
      "35",
      "25",
      "45",
      "75"
    ],
    "correct": 0,
    "answer": "35",
    "solution": "Let the numbers be 5x and 7x.\nProduct = HCF × LCM ⇒ 35x² = 5 × 175 = 875.\nx² = 25 ⇒ x = 5.\nNumbers are 25 and 35, so the larger is 35.",
    "exam": "CPO - 3 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 257,
    "question": "The product of two numbers is 726 and their HCF is 11, then their LCM is:",
    "options": [
      "58",
      "68",
      "66",
      "76"
    ],
    "correct": 2,
    "answer": "66",
    "solution": "Product = HCF × LCM.\n726 = 11 × LCM.\nLCM = 726/11 = 66.",
    "exam": "CPO - 3 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 258,
    "question": "Two numbers are in the ratio 3 : 4. The product of their HCF and LCM is 2700. The sum of the numbers is:",
    "options": [
      "60",
      "105",
      "15",
      "45"
    ],
    "correct": 1,
    "answer": "105",
    "solution": "HCF × LCM = product of the numbers = 2700.\nLet the numbers be 3x and 4x: 12x² = 2700 ⇒ x² = 225 ⇒ x = 15.\nNumbers are 45 and 60.\nSum = 45 + 60 = 105.",
    "exam": "CPO - 3 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 259,
    "question": "What is the least common multiple of 210, 336, and 504?",
    "options": [
      "5040",
      "3360",
      "2100",
      "4560"
    ],
    "correct": 0,
    "answer": "5040",
    "solution": "210 = 2 × 3 × 5 × 7.\n336 = 2⁴ × 3 × 7.\n504 = 2³ × 3² × 7.\nLCM = 2⁴ × 3² × 5 × 7 = 5040.",
    "exam": "CPO - 03 Oct 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 260,
    "question": "The LCM of 1/3, 3/5, 4/7 and 9/16 is:",
    "options": [
      "36",
      "49",
      "38",
      "81"
    ],
    "correct": 0,
    "answer": "36",
    "solution": "LCM of fractions = LCM of numerators / HCF of denominators.\nLCM of 1, 3, 4, 9 = 36.\nHCF of 3, 5, 7, 16 = 1.\nLCM = 36/1 = 36.",
    "exam": "CPO - 03 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 261,
    "question": "Find the LCM of 3/2, 81/16 and 9/8.",
    "options": [
      "91/2",
      "81/2",
      "111/2",
      "101/2"
    ],
    "correct": 1,
    "answer": "81/2",
    "solution": "LCM of fractions = LCM of numerators / HCF of denominators.\nLCM of 3, 81, 9 = 81.\nHCF of 2, 16, 8 = 2.\nLCM = 81/2.",
    "exam": "CPO - 03 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 262,
    "question": "The product of two numbers is 20000. If their LCM is 800, then what is their HCF?",
    "options": [
      "25",
      "30",
      "35",
      "20"
    ],
    "correct": 0,
    "answer": "25",
    "solution": "Product = HCF × LCM.\n20000 = HCF × 800.\nHCF = 20000/800 = 25.",
    "exam": "CPO - 04 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 263,
    "question": "Two numbers are in the ratio 12 : 7. If their HCF is 25, find the numbers.",
    "options": [
      "225, 135",
      "300, 175",
      "300, 50",
      "175, 120"
    ],
    "correct": 1,
    "answer": "300, 175",
    "solution": "Let the numbers be 12x and 7x; since 12 and 7 are co-prime, HCF = x.\nx = 25.\nNumbers: 12 × 25 = 300 and 7 × 25 = 175.",
    "exam": "CPO - 04 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 264,
    "question": "What is the least common multiple of 12, 18, and 27?",
    "options": [
      "54",
      "216",
      "27",
      "108"
    ],
    "correct": 3,
    "answer": "108",
    "solution": "12 = 2² × 3, 18 = 2 × 3², 27 = 3³.\nTake the highest powers: 2² × 3³.\nLCM = 4 × 27 = 108.",
    "exam": "CPO - 04 Oct 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 265,
    "question": "The HCF of 3888 and 3969 is:",
    "options": [
      "81",
      "73",
      "83",
      "71"
    ],
    "correct": 0,
    "answer": "81",
    "solution": "3888 = 2⁴ × 3⁵.\n3969 = 3⁴ × 7².\nCommon factor with lowest power: 3⁴.\nHCF = 81.",
    "exam": "CPO - 04 Oct 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 266,
    "question": "Find the HCF of 240, 280 and 560.",
    "options": [
      "30",
      "10",
      "20",
      "40"
    ],
    "correct": 3,
    "answer": "40",
    "solution": "240 = 2⁴ × 3 × 5.\n280 = 2³ × 5 × 7.\n560 = 2⁴ × 5 × 7.\nHCF = 2³ × 5 = 40.",
    "exam": "CPO - 04 Oct 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 267,
    "question": "Determine the LCM of two numbers if their HCF is 12 and their ratio is 13 : 15.",
    "options": [
      "1780",
      "2450",
      "1890",
      "2340"
    ],
    "correct": 3,
    "answer": "2340",
    "solution": "Numbers are 13 × 12 = 156 and 15 × 12 = 180.\nSince 13 and 15 are co-prime, LCM = 12 × 13 × 15.\nLCM = 2340.",
    "exam": "CPO - 04 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 268,
    "question": "If the HCF of 45 and 55 is expressible in the form of 55 × 5 + 45m, then what is the value of m?",
    "options": [
      "-6",
      "5",
      "6",
      "-5"
    ],
    "correct": 0,
    "answer": "-6",
    "solution": "45 = 3² × 5 and 55 = 5 × 11, so HCF = 5.\n5 = 55 × 5 + 45m = 275 + 45m.\n45m = 5 − 275 = −270.\nm = −6.",
    "exam": "CPO - 04 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 269,
    "question": "The LCM of two numbers is 660 and their HCF is 5. If one of the numbers is 55, find the other.",
    "options": [
      "275",
      "12",
      "110",
      "60"
    ],
    "correct": 3,
    "answer": "60",
    "solution": "Product of the numbers = LCM × HCF = 660 × 5 = 3300.\nOther number = 3300/55 = 60.",
    "exam": "CPO - 04 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 270,
    "question": "The LCM and HCF of two numbers are 1105 and 5. If the LCM is 17 times the first number, then find the two numbers.",
    "options": [
      "65 and 85",
      "55 and 85",
      "65 and 75",
      "60 and 80"
    ],
    "correct": 0,
    "answer": "65 and 85",
    "solution": "LCM = 17 × first number ⇒ first number = 1105/17 = 65.\nProduct = LCM × HCF = 1105 × 5 = 5525.\nSecond number = 5525/65 = 85.\nNumbers are 65 and 85.",
    "exam": "CPO - 04 Oct 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 271,
    "question": "The LCM of 96, 132 and 438 is:",
    "options": [
      "86084",
      "67055",
      "85046",
      "77088"
    ],
    "correct": 3,
    "answer": "77088",
    "solution": "96 = 2⁵ × 3.\n132 = 2² × 3 × 11.\n438 = 2 × 3 × 73.\nLCM = 2⁵ × 3 × 11 × 73 = 77088.",
    "exam": "CPO - 05 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 272,
    "question": "What is the LCM of 0.15, 0.18 and 0.45?",
    "options": [
      "0.9",
      "0.09",
      "0.81",
      "0.6"
    ],
    "correct": 0,
    "answer": "0.9",
    "solution": "Write as hundredths: 15, 18, 45 (× 0.01).\n15 = 3 × 5, 18 = 2 × 3², 45 = 3² × 5.\nLCM of 15, 18, 45 = 2 × 3² × 5 = 90.\nLCM = 90 × 0.01 = 0.9.",
    "exam": "CPO - 05 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 274,
    "question": "The LCM of two numbers is five times their HCF. If the product of the two numbers is 20480, then find their HCF and LCM, respectively.",
    "options": [
      "46 and 230",
      "48 and 240",
      "64 and 320",
      "56 and 280"
    ],
    "correct": 2,
    "answer": "64 and 320",
    "solution": "Let HCF = h, then LCM = 5h.\nHCF × LCM = product ⇒ h × 5h = 20480.\nh² = 4096 ⇒ h = 64.\nLCM = 5 × 64 = 320.",
    "exam": "CPO - 05 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 275,
    "question": "Find the HCF of 125, 250 and 750.",
    "options": [
      "50",
      "25",
      "125",
      "75"
    ],
    "correct": 2,
    "answer": "125",
    "solution": "125 = 5³.\n250 = 2 × 5³.\n750 = 2 × 3 × 5³.\nHCF = 5³ = 125.",
    "exam": "CPO - 05 Oct 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 276,
    "question": "The LCM of 8, 12 and 18 is:",
    "options": [
      "24",
      "80",
      "72",
      "36"
    ],
    "correct": 2,
    "answer": "72",
    "solution": "8 = 2³, 12 = 2² × 3, 18 = 2 × 3².\nTake the highest powers: 2³ × 3².\nLCM = 8 × 9 = 72.",
    "exam": "CPO - 05 Oct 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 277,
    "question": "If the sum of two numbers is 60 and their HCF and LCM are 5 and 60, respectively, then the sum of the reciprocals of the numbers will be:",
    "options": [
      "1/11",
      "1/6",
      "1/4",
      "1/5"
    ],
    "correct": 3,
    "answer": "1/5",
    "solution": "Using the identity, product of the numbers = HCF × LCM = 5 × 60 = 300.\nSum of reciprocals = 1/a + 1/b = (a + b)/ab.\n= 60/300 = 1/5.\nNote: no actual pair of whole numbers fits this data (a + b = 60, ab = 300 gives non-integer roots), so the answer follows the intended formula reading.",
    "exam": "CPO - 05 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 278,
    "question": "The HCF and LCM of two numbers are 9 and 126, respectively. Find the larger number, if the ratio between the numbers is 2 : 7.",
    "options": [
      "42",
      "63",
      "77",
      "21"
    ],
    "correct": 1,
    "answer": "63",
    "solution": "Let the numbers be 2x and 7x.\nProduct = HCF × LCM ⇒ 14x² = 9 × 126 = 1134.\nx² = 81 ⇒ x = 9.\nNumbers are 18 and 63; the larger is 63.",
    "exam": "CPO - 05 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 279,
    "question": "What is the HCF of (x⁶ + 1) and (x⁴ − 1)?",
    "options": [
      "1",
      "(1 + x)",
      "(1 − x²)",
      "(1 + x²)"
    ],
    "correct": 3,
    "answer": "(1 + x²)",
    "solution": "Factor x⁶ + 1 as a sum of cubes: (x²)³ + 1 = (x² + 1)(x⁴ − x² + 1).\nFactor x⁴ − 1 as a difference of squares: (x² + 1)(x² − 1) = (x² + 1)(x − 1)(x + 1).\nThe only factor common to both is (x² + 1).\nSo the HCF is (1 + x²).",
    "exam": "CPO - 05 Oct 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 280,
    "question": "Find the HCF of 78, 84, 90 and 112.",
    "options": [
      "1",
      "2",
      "5",
      "7"
    ],
    "correct": 1,
    "answer": "2",
    "solution": "78 = 2 × 3 × 13\n84 = 2² × 3 × 7\n90 = 2 × 3² × 5\n112 = 2⁴ × 7\nOnly the prime 2 appears in all four, with lowest power 1.\nHCF = 2.",
    "exam": "CPO - 05 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 281,
    "question": "Two numbers are in the ratio of 4 : 3. The product of their HCF and LCM is 2700. The difference between the numbers is:",
    "options": [
      "15",
      "30",
      "25",
      "105"
    ],
    "correct": 0,
    "answer": "15",
    "solution": "Let the numbers be 4x and 3x.\nHCF × LCM = product of the numbers, so 4x × 3x = 2700.\n12x² = 2700 ⇒ x² = 225 ⇒ x = 15.\nDifference = 4x − 3x = x = 15.",
    "exam": "CPO - 03 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 282,
    "question": "The LCM of two prime numbers x and y (x > y) is 533. The value of 4y − x is:",
    "options": [
      "18",
      "11",
      "23",
      "21"
    ],
    "correct": 1,
    "answer": "11",
    "solution": "The LCM of two distinct primes is their product, so x × y = 533.\n533 = 41 × 13, and x > y, so x = 41, y = 13.\n4y − x = 4 × 13 − 41 = 52 − 41 = 11.",
    "exam": "CPO - 03 Oct 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 283,
    "question": "What is the HCF of 12, 18 and 42?",
    "options": [
      "123",
      "12",
      "6",
      "60"
    ],
    "correct": 2,
    "answer": "6",
    "solution": "12 = 2² × 3\n18 = 2 × 3²\n42 = 2 × 3 × 7\nCommon primes with lowest powers: 2 and 3.\nHCF = 2 × 3 = 6.",
    "exam": "CPO - 03 Oct 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 284,
    "question": "Three numbers are in the ratio of 5 : 7 : 9 and their LCM is 34,650. Their HCF is:",
    "options": [
      "315",
      "55",
      "110",
      "99"
    ],
    "correct": 2,
    "answer": "110",
    "solution": "Let the numbers be 5x, 7x and 9x (5, 7, 9 are pairwise co-prime).\nTheir HCF is x and their LCM is 5 × 7 × 9 × x = 315x.\n315x = 34650 ⇒ x = 110.\nHCF = 110.",
    "exam": "CPO - 05 Oct 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 285,
    "question": "Find the LCM of 73 and 657.",
    "options": [
      "73",
      "657",
      "146",
      "365"
    ],
    "correct": 1,
    "answer": "657",
    "solution": "657 = 9 × 73, so 657 is a multiple of 73.\nWhen one number divides the other, the LCM is the larger number.\nLCM(73, 657) = 657.",
    "exam": "CPO - 05 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 286,
    "question": "What will be the HCF of the following set of numbers: 30, 45, and 150?",
    "options": [
      "16",
      "15",
      "30",
      "20"
    ],
    "correct": 1,
    "answer": "15",
    "solution": "30 = 2 × 3 × 5\n45 = 3² × 5\n150 = 2 × 3 × 5²\nCommon primes with lowest powers: 3 and 5.\nHCF = 3 × 5 = 15.",
    "exam": "MTS - 2 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 287,
    "question": "Three metal rods of length 77 cm, 110 cm and 121 cm are to be cut into parts of equal length. Each part must be as long as possible. What is the maximum number of pieces that can be cut?",
    "options": [
      "18",
      "28",
      "11",
      "21"
    ],
    "correct": 1,
    "answer": "28",
    "solution": "Each piece must be as long as possible, so piece length = HCF(77, 110, 121).\n77 = 7 × 11, 110 = 2 × 5 × 11, 121 = 11², so HCF = 11.\nNumber of pieces = 77/11 + 110/11 + 121/11 = 7 + 10 + 11 = 28.",
    "exam": "MTS - 03 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 288,
    "question": "Find the product of the numbers whose HCF and LCM are 8 and 40 respectively.",
    "options": [
      "240",
      "300",
      "320",
      "360"
    ],
    "correct": 2,
    "answer": "320",
    "solution": "Product of two numbers = HCF × LCM.\nProduct = 8 × 40 = 320.",
    "exam": "GD Con - 10 Jan 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 289,
    "question": "The LCM of two numbers is 15 times their HCF. The sum of the LCM and the HCF is 112. If one of the numbers is 49, then the other number is:",
    "options": [
      "18",
      "21",
      "24",
      "15"
    ],
    "correct": 3,
    "answer": "15",
    "solution": "LCM = 15 × HCF and LCM + HCF = 112.\n16 × HCF = 112 ⇒ HCF = 7, LCM = 105.\nOther number = (HCF × LCM)/49 = (7 × 105)/49 = 735/49 = 15.\nNote: 49 and 15 do not actually have HCF 7, so the data is inconsistent; 15 is the intended answer from HCF × LCM = product.",
    "exam": "GD Con - 10 Jan 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 290,
    "question": "The product of 2 numbers is 6750 and their LCM is 450. If the difference between the numbers is equal to their HCF, then find the smaller number.",
    "options": [
      "150",
      "75",
      "120",
      "90"
    ],
    "correct": 1,
    "answer": "75",
    "solution": "HCF = product ÷ LCM = 6750 ÷ 450 = 15.\nWrite the numbers as 15a and 15b with a, b co-prime; then 15ab = 450 ⇒ ab = 30.\nThe difference equals the HCF, so a − b = 1: a = 6, b = 5.\nNumbers are 90 and 75; the smaller is 75.",
    "exam": "GD Con - 12 Jan 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 291,
    "question": "The LCM of 32 and 40 equals to 9 less than the square of X. Find the positive value of X.",
    "options": [
      "14",
      "11",
      "12",
      "13"
    ],
    "correct": 3,
    "answer": "13",
    "solution": "32 = 2⁵ and 40 = 2³ × 5, so LCM(32, 40) = 2⁵ × 5 = 160.\nThe LCM is 9 less than X², so X² − 9 = 160.\nX² = 169 ⇒ X = 13.",
    "exam": "GD Con - 10 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 292,
    "question": "Divide the LCM of the 35 and 42 by the HCF of 32 and 40.",
    "options": [
      "26.375",
      "26.125",
      "26.000",
      "26.250"
    ],
    "correct": 3,
    "answer": "26.250",
    "solution": "35 = 5 × 7 and 42 = 2 × 3 × 7, so LCM(35, 42) = 2 × 3 × 5 × 7 = 210.\n32 = 2⁵ and 40 = 2³ × 5, so HCF(32, 40) = 2³ = 8.\nRequired value = 210/8 = 26.25.",
    "exam": "GD Con - 11 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 293,
    "question": "The LCM of the three numbers 120, 240 and 480 will be:",
    "options": [
      "720",
      "1080",
      "960",
      "480"
    ],
    "correct": 3,
    "answer": "480",
    "solution": "120 = 2³ × 3 × 5\n240 = 2⁴ × 3 × 5\n480 = 2⁵ × 3 × 5\nTake the highest powers: 2⁵ × 3 × 5 = 480.\nLCM = 480 (480 is a multiple of both other numbers).",
    "exam": "GD Con - 13 Jan 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 294,
    "question": "Find the LCM of 2/5, 4/15 and 6/25",
    "options": [
      "12/7",
      "11/5",
      "12/5",
      "5/12"
    ],
    "correct": 2,
    "answer": "12/5",
    "solution": "LCM of fractions = LCM of numerators ÷ HCF of denominators.\nLCM(2, 4, 6) = 12.\nHCF(5, 15, 25) = 5.\nLCM = 12/5.",
    "exam": "GD Con - 16 Jan 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 295,
    "question": "The HCF and LCM of 2 numbers are 32 and 192. One of the numbers is 64. Find the absolute difference between the numbers.",
    "options": [
      "16",
      "8",
      "24",
      "32"
    ],
    "correct": 3,
    "answer": "32",
    "solution": "HCF × LCM = product of the two numbers.\n32 × 192 = 64 × other number ⇒ other number = 6144/64 = 96.\nDifference = 96 − 64 = 32.",
    "exam": "GD Con - 16 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 296,
    "question": "The HCF of two numbers is 24 and their LCM is 2400. If one of the numbers is 180, then the other number is:",
    "options": [
      "334",
      "320",
      "336",
      "338"
    ],
    "correct": 1,
    "answer": "320",
    "solution": "Let the missing number be x.\nProduct of the numbers = HCF × LCM, so 180x = 24 × 2400 = 57600.\nx = 57600/180 = 320.\nNote: 180 is not a multiple of 24, so the data is inconsistent; 320 is the intended answer from HCF × LCM = product.",
    "exam": "GD Con - 17 Jan 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 297,
    "question": "What is the LCM of 6 and 110?",
    "options": [
      "400",
      "300",
      "330",
      "660"
    ],
    "correct": 2,
    "answer": "330",
    "solution": "6 = 2 × 3\n110 = 2 × 5 × 11\nTake every prime with its highest power: 2 × 3 × 5 × 11.\nLCM = 330.",
    "exam": "GD Con - 16 Jan 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 298,
    "question": "The HCF and LCM of the two numbers are 6 and 3024, respectively. If one of the numbers is 54, then find the other number.",
    "options": [
      "334",
      "336",
      "504",
      "506"
    ],
    "correct": 1,
    "answer": "336",
    "solution": "Let the other number be x.\n54 × x = HCF × LCM = 6 × 3024 = 18144.\nx = 18144/54 = 336.",
    "exam": "GD Con - 23 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 299,
    "question": "The HCF and LCM of two natural numbers are 7 and 84, respectively. If one of the numbers is 7, then the difference between the two numbers is:",
    "options": [
      "7",
      "84",
      "77",
      "91"
    ],
    "correct": 2,
    "answer": "77",
    "solution": "HCF × LCM = m × n.\n7 × 84 = 7 × n ⇒ n = 84.\nDifference = 84 − 7 = 77.",
    "exam": "GD Con - 23 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 300,
    "question": "The HCF of two numbers is 6 and their LCM is 253080. If one of the numbers is 4218, what is the second number?",
    "options": [
      "488",
      "120",
      "245",
      "360"
    ],
    "correct": 3,
    "answer": "360",
    "solution": "One number × other number = HCF × LCM.\n4218 × other = 6 × 253080 = 1518480.\nOther number = 1518480/4218 = 360.",
    "exam": "GD Con - 1 Feb 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 301,
    "question": "The highest common factor and the least common multiple of 432, 648, and 576 are ______ and ______, respectively.",
    "options": [
      "72, 5184",
      "36, 5184",
      "36, 2592",
      "72, 2592"
    ],
    "correct": 0,
    "answer": "72, 5184",
    "solution": "432 = 2⁴ × 3³\n648 = 2³ × 3⁴\n576 = 2⁶ × 3²\nHCF = lowest powers = 2³ × 3² = 72.\nLCM = highest powers = 2⁶ × 3⁴ = 64 × 81 = 5184.",
    "exam": "GD Con - 1 Feb 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 302,
    "question": "The LCM of 192 and 480 is 60 more than the 100 times of X. What is the value of X?",
    "options": [
      "6",
      "12",
      "9",
      "18"
    ],
    "correct": 2,
    "answer": "9",
    "solution": "192 = 2⁶ × 3 and 480 = 2⁵ × 3 × 5.\nLCM = 2⁶ × 3 × 5 = 960.\nGiven 960 = 100X + 60 ⇒ 100X = 900.\nX = 9.",
    "exam": "GD Con - 1 Feb 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 303,
    "question": "Find the HCF of the cube of 16 and the square of 48.",
    "options": [
      "256",
      "768",
      "512",
      "1024"
    ],
    "correct": 0,
    "answer": "256",
    "solution": "16³ = 4096 = 2¹².\n48² = 2304 = 2⁸ × 3².\nThe common factor with lowest power is 2⁸.\nHCF = 256.",
    "exam": "GD Con - 7 Feb 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 304,
    "question": "If the LCM of the first 110 natural numbers is N, then find the LCM of the first 115 natural numbers.",
    "options": [
      "111 × 112 × 113 × 114 × 115N",
      "113N",
      "115N",
      "111 × 113N"
    ],
    "correct": 1,
    "answer": "113N",
    "solution": "Let N = LCM of 1 to 110.\n111 = 3 × 37, 112 = 2⁴ × 7, 114 = 2 × 3 × 19, 115 = 5 × 23: all their prime powers already divide N.\n113 is a prime not present in N.\nSo LCM of the first 115 natural numbers = 113N.",
    "exam": "GD Con - 7 Feb 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 305,
    "question": "Two numbers are in the ratio of 5 : 9, and their LCM is 405. Find the numbers.",
    "options": [
      "55 and 99",
      "65 and 95",
      "45 and 81",
      "45 and 71"
    ],
    "correct": 2,
    "answer": "45 and 81",
    "solution": "Let the numbers be 5x and 9x (5 and 9 are co-prime).\nLCM = 5 × 9 × x = 45x = 405 ⇒ x = 9.\nNumbers = 5 × 9 = 45 and 9 × 9 = 81.",
    "exam": "GD Con - 25 Jan 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 306,
    "question": "The ratio of two numbers is 4 : 5 and their HCF is 6. Their LCM is:",
    "options": [
      "168",
      "120",
      "72",
      "88"
    ],
    "correct": 1,
    "answer": "120",
    "solution": "Let the numbers be 4x and 5x, where x is the HCF (4 and 5 are co-prime).\nHCF = 6, so the numbers are 24 and 30.\nLCM = HCF × 4 × 5 = 6 × 20 = 120.",
    "exam": "GD Con - 1 Feb 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 307,
    "question": "The HCF of 3/4, 5/7, 7/9 and 1/12 will be:",
    "options": [
      "1/252",
      "1/63",
      "1/126",
      "1/378"
    ],
    "correct": 0,
    "answer": "1/252",
    "solution": "HCF of fractions = HCF of numerators ÷ LCM of denominators.\nHCF(3, 5, 7, 1) = 1.\nLCM(4, 7, 9, 12) = 2² × 3² × 7 = 252.\nHCF = 1/252.",
    "exam": "GD Con - 25 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 308,
    "question": "What is the LCM of two co-prime numbers whose product is 323?",
    "options": [
      "1",
      "323",
      "161.5",
      "646"
    ],
    "correct": 1,
    "answer": "323",
    "solution": "323 = 17 × 19, and 17 and 19 are co-prime primes.\nThe LCM of co-prime numbers equals their product.\nLCM(17, 19) = 323.",
    "exam": "GD Con - 25 Jan 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 309,
    "question": "The LCM of 30, 36 and 40 is divided by 10. The result is X's square. Find the value of X",
    "options": [
      "5",
      "7",
      "6",
      "4"
    ],
    "correct": 2,
    "answer": "6",
    "solution": "30 = 2 × 3 × 5, 36 = 2² × 3², 40 = 2³ × 5.\nLCM = 2³ × 3² × 5 = 360.\n360 ÷ 10 = 36 = x².\nx = 6.",
    "exam": "GD Con - 27 Jan 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 310,
    "question": "Find the HCF of 2800 and 756.",
    "options": [
      "14",
      "28",
      "42",
      "56"
    ],
    "correct": 1,
    "answer": "28",
    "solution": "2800 = 2⁴ × 5² × 7\n756 = 2² × 3³ × 7\nCommon primes with lowest powers: 2² and 7.\nHCF = 4 × 7 = 28.",
    "exam": "GD Con - 30 Jan 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 311,
    "question": "Three number are in the ratio of 4 : 5 : 6, and their LCM is 180. Their HCF is:",
    "options": [
      "3",
      "8",
      "4",
      "2"
    ],
    "correct": 0,
    "answer": "3",
    "solution": "Let the numbers be 4x, 5x and 6x; their HCF is x.\nLCM(4, 5, 6) = 60, so LCM of the numbers = 60x.\n60x = 180 ⇒ x = 3.\nHCF = 3.",
    "exam": "GD Con - 27 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 312,
    "question": "Two numbers are in the ratio of 2 : 3. Their HCF and LCM are 21 and 126, respectively. What is the difference of these two numbers?",
    "options": [
      "21",
      "25",
      "20",
      "18"
    ],
    "correct": 0,
    "answer": "21",
    "solution": "Let the numbers be 2x and 3x.\nProduct = HCF × LCM: 6x² = 21 × 126 = 2646.\nx² = 441 ⇒ x = 21.\nDifference = 3x − 2x = x = 21.",
    "exam": "GD Con - 30 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 313,
    "question": "The product of 2 numbers is 1890 and the numbers differ by 3. Find the LCM of the numbers.",
    "options": [
      "450",
      "630",
      "720",
      "540"
    ],
    "correct": 1,
    "answer": "630",
    "solution": "Let the numbers be P and P + 3, with P(P + 3) = 1890.\nP² + 3P − 1890 = 0 ⇒ (P − 42)(P + 45) = 0 ⇒ P = 42.\nNumbers: 42 = 2 × 3 × 7 and 45 = 3² × 5.\nLCM = 2 × 3² × 5 × 7 = 630.",
    "exam": "GD Con - 31 Jan 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 314,
    "question": "The sum of two numbers is 21, and their HCF and LCM are 7 and 14, respectively. The sum of the reciprocals of the two numbers is:",
    "options": [
      "1/4",
      "1/14",
      "3/14",
      "3/4"
    ],
    "correct": 2,
    "answer": "3/14",
    "solution": "The numbers are multiples of the HCF 7 and divide the LCM 14, with sum 21.\nSo the numbers are 7 and 14 (7 + 14 = 21).\nSum of reciprocals = 1/7 + 1/14 = 2/14 + 1/14 = 3/14.",
    "exam": "GD Con - 2 Feb 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 315,
    "question": "Find the LCM of the greatest 2-digit number divisible by 12 and the smallest 2-digit number divisible by 8.",
    "options": [
      "96",
      "192",
      "48",
      "384"
    ],
    "correct": 0,
    "answer": "96",
    "solution": "Greatest two-digit number divisible by 12 = 96 (12 × 8).\nSmallest two-digit number divisible by 8 = 16.\n96 = 16 × 6, so 96 is already a multiple of 16.\nLCM(96, 16) = 96.",
    "exam": "GD Con - 2 Feb 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 316,
    "question": "If the sum of two numbers is 15 and their HCF and LCM are 3 and 18, respectively, then the sum of the reciprocals of the two numbers is:",
    "options": [
      "5/18",
      "2/9",
      "1/9",
      "1/6"
    ],
    "correct": 0,
    "answer": "5/18",
    "solution": "Both numbers are multiples of 3 that divide 18 and add up to 15.\nThe pair 6 and 9 works: HCF(6, 9) = 3, LCM(6, 9) = 18, 6 + 9 = 15.\nSum of reciprocals = 1/6 + 1/9 = 3/18 + 2/18 = 5/18.\n(Shortcut: (x + y)/(xy) = 15/(3 × 18) = 5/18.)",
    "exam": "GD Con - 31 Jan 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 317,
    "question": "The HCF of two numbers is 12. Which one of the following can never be their LCM?",
    "options": [
      "72",
      "60",
      "80",
      "84"
    ],
    "correct": 2,
    "answer": "80",
    "solution": "If the HCF of the two numbers is 12, write them as 12a and 12b with a, b co-prime.\nThen the LCM = 12ab, which must be a multiple of 12.\nAmong the options, only 80 is not divisible by 12.\nSo 80 can never be their LCM.",
    "exam": "CGL - 01 Dec 2022 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 318,
    "question": "The ratio of two numbers is 5 : 4 and their HCF is 4. What is their LCM?",
    "options": [
      "80",
      "48",
      "36",
      "60"
    ],
    "correct": 0,
    "answer": "80",
    "solution": "Let the numbers be 5x and 4x, where x = HCF = 4 (5 and 4 are co-prime).\nLCM = 5 × 4 × x = 5 × 4 × 4.\nLCM = 80.",
    "exam": "CGL - 01 Dec 2022 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 319,
    "question": "The LCM of the two numbers is 4104 and the HCF is 9. If one of the numbers is 171, find the other.",
    "options": [
      "218",
      "215",
      "220",
      "216"
    ],
    "correct": 3,
    "answer": "216",
    "solution": "LCM × HCF = product of the two numbers.\n4104 × 9 = 171 × b.\nb = (4104/171) × 9 = 24 × 9 = 216.",
    "exam": "CGL - 05 Dec 2022 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 320,
    "question": "The sum of the two numbers is 18 and their HCF and LCM are 3 and 54 respectively. What will be the sum of their reciprocals?",
    "options": [
      "1/7",
      "1/11",
      "1/6",
      "1/9"
    ],
    "correct": 3,
    "answer": "1/9",
    "solution": "For any two numbers, product = HCF × LCM = 3 × 54 = 162.\nSum a + b = 18.\nSum of reciprocals = 1/a + 1/b = (a + b)/(ab) = 18/162 = 1/9.\nNote: no real pair with HCF 3 and LCM 54 has sum 18 (3a + 3b = 18 with a × b = 18 has no solution), so the formula value 1/9 is the intended answer.",
    "exam": "CGL - 06 Dec 2022 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 321,
    "question": "The LCM of two numbers is 120 and the numbers are in the ratio 3 : 8. The sum of the numbers will be:",
    "options": [
      "48",
      "55",
      "45",
      "60"
    ],
    "correct": 1,
    "answer": "55",
    "solution": "Let the numbers be 3x and 8x; their HCF is x and LCM is 24x.\n24x = 120 ⇒ x = 5.\nSum = 3x + 8x = 11x = 55.",
    "exam": "CGL - 03 Dec 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 322,
    "question": "If the LCM of two numbers a and b is 60 and their HCF is 15. Determine their mean proportion.",
    "options": [
      "30",
      "25",
      "60",
      "4"
    ],
    "correct": 0,
    "answer": "30",
    "solution": "a × b = LCM × HCF = 60 × 15 = 900.\nMean proportional of a and b = √(ab).\n√900 = 30.",
    "exam": "CPO - 10 Nov 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 323,
    "question": "The HCF and LCM of two numbers are 9 and 126, respectively. If one of the numbers is 18, then what is the other number?",
    "options": [
      "63",
      "36",
      "84",
      "24"
    ],
    "correct": 0,
    "answer": "63",
    "solution": "Product of the numbers = HCF × LCM.\n18 × b = 9 × 126 = 1134.\nb = 1134/18 = 63.\nCheck: HCF(18, 63) = 9 and LCM(18, 63) = 126.",
    "exam": "CPO - 10 Nov 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 324,
    "question": "Find the LCM of 25, 30, 50 and 75.",
    "options": [
      "15.0",
      "150",
      "50",
      "75"
    ],
    "correct": 1,
    "answer": "150",
    "solution": "25 = 5², 30 = 2 × 3 × 5, 50 = 2 × 5², 75 = 3 × 5².\nTake the highest powers: 2 × 3 × 5².\nLCM = 150.",
    "exam": "CPO - 10 Nov 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 325,
    "question": "The LCM of two numbers is 840 and their HCF is 7. If one of the numbers is 56, find the other.",
    "options": [
      "120",
      "112",
      "105",
      "84"
    ],
    "correct": 2,
    "answer": "105",
    "solution": "LCM × HCF = product of the two numbers.\n840 × 7 = 56 × x.\nx = 5880/56 = 105.",
    "exam": "CPO - 11 Nov 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 326,
    "question": "The ratio of the two numbers is 5 : 7 and their HCF is 3. Their LCM is:",
    "options": [
      "75",
      "105",
      "125",
      "35"
    ],
    "correct": 1,
    "answer": "105",
    "solution": "With HCF 3 and ratio 5 : 7, the numbers are 5 × 3 = 15 and 7 × 3 = 21.\nProduct of the numbers = HCF × LCM: 15 × 21 = 3 × LCM.\nLCM = 315/3 = 105.",
    "exam": "CPO - 10 Nov 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 327,
    "question": "Find the LCM of 28 and 92.",
    "options": [
      "464",
      "644",
      "161",
      "322"
    ],
    "correct": 1,
    "answer": "644",
    "solution": "28 = 2² × 7\n92 = 2² × 23\nTake the highest powers: 2² × 7 × 23.\nLCM = 4 × 161 = 644.",
    "exam": "CPO - 11 Nov 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 328,
    "question": "The ratio of two numbers is 4 : 5, and their HCF is 3. What is their LCM?",
    "options": [
      "48",
      "80",
      "60",
      "36"
    ],
    "correct": 2,
    "answer": "60",
    "solution": "Ratio 4 : 5 is co-prime, so with HCF 3 the numbers are 4 × 3 = 12 and 5 × 3 = 15.\nLCM × HCF = product: LCM × 3 = 12 × 15 = 180.\nLCM = 60.",
    "exam": "CPO - 9 Nov 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 329,
    "question": "If three numbers are in the ratio of 1 : 3 : 7, and their LCM is 336, then their HCF is:",
    "options": [
      "16",
      "18",
      "10",
      "12"
    ],
    "correct": 0,
    "answer": "16",
    "solution": "Let the numbers be x, 3x and 7x; their HCF is x.\nLCM(1, 3, 7) = 21, so LCM of the numbers = 21x.\n21x = 336 ⇒ x = 16.\nHCF = 16.",
    "exam": "CPO - 9 Nov 2022 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 330,
    "question": "The least common multiple of a and b is 42. The LCM of 5a and 11b is:",
    "options": [
      "2310",
      "4620",
      "210",
      "462"
    ],
    "correct": 0,
    "answer": "2310",
    "solution": "LCM(a, b) = 42 = 2 × 3 × 7, so neither a nor b contains the primes 5 or 11.\nMultiplying a by 5 and b by 11 adds the new primes 5 and 11 to the LCM.\nLCM(5a, 11b) = 5 × 11 × LCM(a, b) = 55 × 42.\n= 2310.",
    "exam": "CPO - 9 Nov 2022 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 331,
    "question": "The LCM of x and y is 441 and their HCF is 7. If x = 49 then find y.",
    "options": [
      "56",
      "36",
      "65",
      "63"
    ],
    "correct": 3,
    "answer": "63",
    "solution": "LCM × HCF = x × y.\n441 × 7 = 49 × y.\ny = 3087/49 = 63.",
    "exam": "CPO - 9 Nov 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 332,
    "question": "What is the LCM of a³b − ab³, a³b² − a²b³, and ab(a − b)?",
    "options": [
      "a²b²(a² + b²)",
      "a²b²(a² − b²)",
      "a²b³(a² + b²)",
      "a³b²(a² − b²)"
    ],
    "correct": 1,
    "answer": "a²b²(a² − b²)",
    "solution": "a³b − ab³ = ab(a² − b²) = ab(a − b)(a + b).\na³b² − a²b³ = a²b²(a − b).\nab(a − b) = ab(a − b).\nTake each factor to its highest power: a², b², (a − b), (a + b).\nLCM = a²b²(a − b)(a + b) = a²b²(a² − b²).",
    "exam": "CPO - 11 Nov 2022 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 334,
    "question": "Two numbers are in the ratio of 3 : 5. If their HCF is 8, then find the numbers.",
    "options": [
      "36 and 60",
      "12 and 30",
      "48 and 80",
      "24 and 40"
    ],
    "correct": 3,
    "answer": "24 and 40",
    "solution": "Numbers with HCF H can be written as Ha and Hb with a, b co-prime.\nThe ratio is 3 : 5 (co-prime) and H = 8.\nNumbers = 8 × 3 = 24 and 8 × 5 = 40.",
    "exam": "MTS - 18 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 335,
    "question": "The product of the two numbers is 1296. If the H.C.F. of the two numbers is 12, then what is the L.C.M. of the two numbers?",
    "options": [
      "84",
      "108",
      "120",
      "80"
    ],
    "correct": 1,
    "answer": "108",
    "solution": "Product of two numbers = LCM × HCF.\n1296 = LCM × 12.\nLCM = 1296/12 = 108.",
    "exam": "MTS - 18 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 336,
    "question": "Find the HCF of 1757, 2259.",
    "options": [
      "231",
      "241",
      "251",
      "261"
    ],
    "correct": 2,
    "answer": "251",
    "solution": "1757 = 7 × 251.\n2259 = 9 × 251.\n7 and 9 have no common factor, so the HCF is the shared factor 251.\nHCF = 251.",
    "exam": "NTPC - 11 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 337,
    "question": "Two numbers are in the ratio 2 : 5 and their HCF is 18. Their LCM is:",
    "options": [
      "180",
      "36",
      "90",
      "188"
    ],
    "correct": 0,
    "answer": "180",
    "solution": "Ratio 2 : 5 with HCF 18 gives the numbers 2 × 18 = 36 and 5 × 18 = 90.\n36 = 2² × 3² and 90 = 2 × 3² × 5.\nLCM = 2² × 3² × 5 = 180.",
    "exam": "NTPC - 11 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 338,
    "question": "If x is a prime number, LCM of x and its sucessive number would be:",
    "options": [
      "x",
      "x + 1",
      "x(x + 1)",
      "x/(x + 1)"
    ],
    "correct": 2,
    "answer": "x(x + 1)",
    "solution": "Consecutive numbers x and x + 1 have no common factor other than 1.\nSo their HCF is 1 and their LCM is their product.\nLCM = x(x + 1) (for example, 13 and 14 give 182).",
    "exam": "NTPC - 29 March 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 339,
    "question": "Find the Greatest Common Factor of 280 and 144.",
    "options": [
      "2",
      "8",
      "6",
      "4"
    ],
    "correct": 1,
    "answer": "8",
    "solution": "280 = 2³ × 5 × 7\n144 = 2⁴ × 3²\nThe only common prime is 2, lowest power 2³.\nHCF = 8.",
    "exam": "NTPC - 30 March 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 340,
    "question": "Find the HCF of 48, 92 and 140.",
    "options": [
      "8",
      "6",
      "4",
      "3"
    ],
    "correct": 2,
    "answer": "4",
    "solution": "48 = 2⁴ × 3\n92 = 2² × 23\n140 = 2² × 5 × 7\nThe only common prime is 2, lowest power 2².\nHCF = 4.",
    "exam": "NTPC - 31 March 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 341,
    "question": "The LCM and HCF of the two numbers are 168 and 6 respectively. If one of the numbers is 24, find the other.",
    "options": [
      "36",
      "38",
      "40",
      "42"
    ],
    "correct": 3,
    "answer": "42",
    "solution": "Product of two numbers = LCM × HCF.\n24 × x = 168 × 6 = 1008.\nx = 1008/24 = 42.",
    "exam": "NTPC - 3 April 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 342,
    "question": "Find the LCM of 3.2, 2.72, 1.28 and 1.44",
    "options": [
      "1958.4",
      "195.84",
      "1.9584",
      "19.584"
    ],
    "correct": 0,
    "answer": "1958.4",
    "solution": "Give all numbers two decimal places and multiply by 100: 320, 272, 128, 144.\n320 = 2⁶ × 5, 272 = 2⁴ × 17, 128 = 2⁷, 144 = 2⁴ × 3².\nLCM = 2⁷ × 3² × 5 × 17 = 97920.\nDivide back by 100: LCM = 979.2 (979.2 ÷ 3.2 = 306, ÷ 2.72 = 360, ÷ 1.28 = 765, ÷ 1.44 = 680).\nNo option equals 979.2; the intended answer 1958.4 = 2 × 979.2 comes from taking LCM(32, 272, 128, 144) = 19584 ÷ 10 without reducing the fractions, and is a common multiple of all four numbers.",
    "exam": "NTPC - 18 April 2021 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 343,
    "question": "Find the LCM of 0.63, 10.5, 2.1, 4.20.",
    "options": [
      "63",
      "0.63",
      "6.30",
      "6300"
    ],
    "correct": 0,
    "answer": "63",
    "solution": "Multiply every number by 100: 63, 1050, 210, 420.\n63 = 3² × 7, 1050 = 2 × 3 × 5² × 7, 210 = 2 × 3 × 5 × 7, 420 = 2² × 3 × 5 × 7.\nLCM = 2² × 3² × 5² × 7 = 6300.\nDivide back by 100: LCM = 63.",
    "exam": "NTPC - 16 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 344,
    "question": "Find the LCM of the following fractions: 2/3, 8/9, 16/27, 32/81.",
    "options": [
      "32/81",
      "81/32",
      "32/3",
      "11/41"
    ],
    "correct": 2,
    "answer": "32/3",
    "solution": "LCM of fractions = LCM of numerators ÷ HCF of denominators.\nLCM(2, 8, 16, 32) = 32.\nHCF(3, 9, 27, 81) = 3.\nLCM = 32/3.",
    "exam": "NTPC - 12 April 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 345,
    "question": "If the product of two numbers is 2400 and their LCM is 96 then their HCF is",
    "options": [
      "35",
      "240",
      "24",
      "25"
    ],
    "correct": 3,
    "answer": "25",
    "solution": "HCF × LCM = product of the two numbers.\nHCF × 96 = 2400.\nHCF = 2400/96 = 25.\nNote: an HCF must divide the LCM and 25 does not divide 96, so no such pair exists; 25 is the intended formula answer.",
    "exam": "NTPC - 11 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 346,
    "question": "The LCM of two numbers is 66. The numbers are in the ratio 2 : 3. Find the sum of the numbers.",
    "options": [
      "60",
      "55",
      "50",
      "65"
    ],
    "correct": 1,
    "answer": "55",
    "solution": "Let the numbers be 2x and 3x; their LCM is 6x.\n6x = 66 ⇒ x = 11.\nNumbers are 22 and 33.\nSum = 22 + 33 = 55.",
    "exam": "NTPC - 9 April 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 347,
    "question": "Find the HCF & LCM of 16, 24.",
    "options": [
      "8, 48",
      "4, 12",
      "2, 24",
      "4, 48"
    ],
    "correct": 0,
    "answer": "8, 48",
    "solution": "16 = 2⁴ and 24 = 2³ × 3.\nHCF = lowest common power = 2³ = 8.\nLCM = highest powers = 2⁴ × 3 = 48.",
    "exam": "NTPC - 9 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 348,
    "question": "The H.C.F. of the two numbers is 31 and the other two divisors of their Least Common Multiple are 14 and 15. Find the larger number among them.",
    "options": [
      "368",
      "435",
      "465",
      "464"
    ],
    "correct": 2,
    "answer": "465",
    "solution": "The HCF is 31 and the other factors of the LCM are 14 and 15 (co-prime).\nSo the numbers are 31 × 14 = 434 and 31 × 15 = 465.\nThe larger number is 465.",
    "exam": "UP SI - 17 Nov 2021 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 349,
    "question": "Find the LCM of 27/28 and 29/30.",
    "options": [
      "753/2",
      "783/2",
      "773/2",
      "763/2"
    ],
    "correct": 1,
    "answer": "783/2",
    "solution": "LCM of fractions = LCM of numerators ÷ HCF of denominators.\nLCM(27, 29) = 27 × 29 = 783 (co-prime).\nHCF(28, 30) = 2.\nLCM = 783/2.",
    "exam": "UP SI - 22 Nov 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 350,
    "question": "The H.C.F. of the two numbers is 37 and the other two divisors of their Least Common Multiple are 15 and 17. Find the largest number among them.",
    "options": [
      "627",
      "521",
      "594",
      "629"
    ],
    "correct": 3,
    "answer": "629",
    "solution": "The HCF is 37 and the other factors of the LCM are 15 and 17 (co-prime).\nSo the numbers are 37 × 15 = 555 and 37 × 17 = 629.\nThe larger number is 629.",
    "exam": "UP SI - 23 Nov 2021 - Shift 2",
    "difficulty": "Hard"
  }
];

export const easyMcqQuestions = [];



export const mcqQuestions = [];
