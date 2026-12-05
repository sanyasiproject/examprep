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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Hard"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
  },
  {
    "id": 351,
    "question": "Which of the following is the largest 5-digit number divisible by 47?",
    "options": [
      "99999",
      "10000",
      "99969",
      "98888"
    ],
    "correct": 2,
    "answer": "99969",
    "solution": "99999 ÷ 47 leaves remainder 30\n99999 − 30 = 99969 = 47 × 2127",
    "exam": "CGL - 10 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 352,
    "question": "The value of 15 ÷ 3 of 2 × 2 + 9 ÷ 18 of 2 × 4 − 4 ÷ 8 × 2 is:",
    "options": [
      "5",
      "2 3/4",
      "7 3/4",
      "8"
    ],
    "correct": 0,
    "answer": "5",
    "solution": "Do 'of' first: 3 of 2 = 6, 18 of 2 = 36\n15 ÷ 6 × 2 = 5\n9 ÷ 36 × 4 = 1\n4 ÷ 8 × 2 = 1\n5 + 1 − 1 = 5",
    "exam": "CGL - 10 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 353,
    "question": "Simplify (0.58 × 0.58 × 0.58 − 0.001) / (0.58 × 0.58 + 0.058 + 0.01).",
    "options": [
      "0.37",
      "0.28",
      "0.48",
      "0.42"
    ],
    "correct": 2,
    "answer": "0.48",
    "solution": "Let a = 0.58, b = 0.1\nThe expression is (a³ − b³)/(a² + ab + b²)\n= a − b = 0.58 − 0.1 = 0.48",
    "exam": "CGL - 10 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 354,
    "question": "If (77^77 + 77) is divided by 78, then the remainder will be:",
    "options": [
      "78",
      "77",
      "76",
      "1"
    ],
    "correct": 2,
    "answer": "76",
    "solution": "77 ≡ −1 (mod 78)\n77^77 ≡ (−1)^77 = −1\n−1 + 77 = 76",
    "exam": "CGL - 10 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 355,
    "question": "Simplify 21 − [6 + 7 − {3.22 − (1.1 × 0.2)}].",
    "options": [
      "11",
      "13",
      "12",
      "10"
    ],
    "correct": 0,
    "answer": "11",
    "solution": "1.1 × 0.2 = 0.22\n3.22 − 0.22 = 3\n6 + 7 − 3 = 10\n21 − 10 = 11",
    "exam": "CGL - 10 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 356,
    "question": "If 45 ÷ 3 + 4 × A − 48 ÷ 24 + 4 = 1, then the value of A is:",
    "options": [
      "2",
      "4",
      "−4",
      "−2"
    ],
    "correct": 2,
    "answer": "−4",
    "solution": "15 + 4A − 2 + 4 = 1\n4A + 17 = 1\nA = −4",
    "exam": "CGL - 10 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 357,
    "question": "Which digits should come in the place of * and #, respectively, if the 7-digit number 62684*# is divisible by both 8 and 5?",
    "options": [
      "0 and 5",
      "4 and 0",
      "5 and 0",
      "2 and 0"
    ],
    "correct": 1,
    "answer": "4 and 0",
    "solution": "Divisible by 5 and 8 means divisible by 40, so # = 0\nLast three digits 4*0 must be divisible by 8\n440 = 8 × 55 works; 420 and 450 do not\nSo * = 4, # = 0",
    "exam": "CGL - 10 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 358,
    "question": "Find the smallest number to be added to 999, so that 99 divides the sum exactly.",
    "options": [
      "90",
      "0",
      "9",
      "99"
    ],
    "correct": 0,
    "answer": "90",
    "solution": "999 = 99 × 10 + 9\nAdd 99 − 9 = 90",
    "exam": "CGL - 11 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 359,
    "question": "A rectangular courtyard is 4 m 95 cm long and 16 m 65 cm broad. It is to be paved with square tiles of the same size. Find the least number of such square tiles required to pave the rectangular courtyard.",
    "options": [
      "407",
      "388",
      "877",
      "944"
    ],
    "correct": 0,
    "answer": "407",
    "solution": "Sides are 495 cm and 1665 cm\nLargest tile side = HCF(495, 1665) = 45 cm\nTiles = (495 ÷ 45) × (1665 ÷ 45) = 11 × 37 = 407",
    "exam": "CGL - 11 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 360,
    "question": "In a division problem, the divisor is 4 times the quotient and 2 times the remainder. If the remainder is 32, then find the dividend.",
    "options": [
      "1065",
      "3240",
      "1650",
      "1056"
    ],
    "correct": 3,
    "answer": "1056",
    "solution": "Divisor = 2 × 32 = 64\nQuotient = 64 ÷ 4 = 16\nDividend = 64 × 16 + 32 = 1056",
    "exam": "CGL - 11 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 361,
    "question": "Simplify ((4.2)³ − (1.2)³) / ((4.2)² + 5.04 + (1.2)²).",
    "options": [
      "2",
      "3",
      "5",
      "1"
    ],
    "correct": 1,
    "answer": "3",
    "solution": "5.04 = 4.2 × 1.2\nSo the expression is (a³ − b³)/(a² + ab + b²) = a − b\n4.2 − 1.2 = 3",
    "exam": "CGL - 11 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 362,
    "question": "Simplify: 1020 ÷ [4/3 of (26 + 4) − 11 2/3]",
    "options": [
      "17",
      "28",
      "31",
      "36"
    ],
    "correct": 3,
    "answer": "36",
    "solution": "4/3 of 30 = 40\n40 − 35/3 = 85/3\n1020 ÷ 85/3 = 1020 × 3/85 = 36",
    "exam": "CGL - 11 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 363,
    "question": "Which of the following numbers is divisible by both 2 and 5?",
    "options": [
      "63840",
      "20792",
      "37915",
      "37254"
    ],
    "correct": 0,
    "answer": "63840",
    "solution": "Divisible by 2 and 5 means the last digit is 0\nOnly 63840 ends in 0",
    "exam": "CGL - 11 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 364,
    "question": "Simplify 4 4/5 × 3/8 + (3 1/2 + 2/3) × 4/5",
    "options": [
      "3/10",
      "77/15",
      "15/77",
      "10/3"
    ],
    "correct": 1,
    "answer": "77/15",
    "solution": "4 4/5 × 3/8 = 24/5 × 3/8 = 9/5\n3 1/2 + 2/3 = 7/2 + 2/3 = 25/6, and 25/6 × 4/5 = 10/3\n9/5 + 10/3 = 27/15 + 50/15 = 77/15",
    "exam": "CGL - 11 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 365,
    "question": "Replace * by the smallest digit so that 723*56* is divisible by 6.",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correct": 1,
    "answer": "2",
    "solution": "Divisible by 6 means divisible by 2 and 3\nLast digit * must be even\nDigit sum = 23 + 2×(*) must be a multiple of 3\n* = 2 gives 27, which works",
    "exam": "CGL - 11 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 366,
    "question": "Which digits should come in place * and $, respectively, if the number 72864*$ is divisible by both 8 and 5?",
    "options": [
      "4 and 5",
      "2 and 0",
      "4 and 0",
      "2 and 5"
    ],
    "correct": 2,
    "answer": "4 and 0",
    "solution": "Divisible by 5 and by 8 (even), so $ = 0\nLast three digits 4*0 must be divisible by 8\n420 is not, 440 = 8 × 55 is, so * = 4",
    "exam": "CGL - 12 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 367,
    "question": "Simplify 15.5 − [3 − {7 − (5 − (14.5 − 13.5))}].",
    "options": [
      "15.5",
      "13.5",
      "14.5",
      "12.5"
    ],
    "correct": 0,
    "answer": "15.5",
    "solution": "14.5 − 13.5 = 1; 5 − 1 = 4\n7 − 4 = 3; 3 − 3 = 0\n15.5 − 0 = 15.5",
    "exam": "CGL - 12 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 368,
    "question": "Solve the following: [(2.5 + 1.5)² ÷ 4 of 1/2 × 8 − 1]",
    "options": [
      "63",
      "81",
      "27.1",
      "0"
    ],
    "correct": 0,
    "answer": "63",
    "solution": "(2.5 + 1.5)² = 16\n'of' first: 4 of 1/2 = 2\n16 ÷ 2 × 8 − 1 = 8 × 8 − 1 = 63",
    "exam": "CGL - 12 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 369,
    "question": "Which of following numbers is NOT divisible by 11?",
    "options": [
      "109153",
      "5445",
      "80124",
      "128041"
    ],
    "correct": 3,
    "answer": "128041",
    "solution": "Test: (sum of odd-place digits) − (sum of even-place digits) must be 0 or a multiple of 11\n109153: 3+1+0 − (5+9+1) = −11, divisible\n5445: 0 difference; 80124: 13 − 2 = 11, divisible\n128041: (1+0+2) − (4+8+1) = −10, not divisible",
    "exam": "CGL - 12 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 370,
    "question": "Which of the following numbers is divisible by 2, 5, 10 and 11?",
    "options": [
      "203467",
      "830942",
      "589270",
      "1234560"
    ],
    "correct": 2,
    "answer": "589270",
    "solution": "Must end in 0: 589270 or 1234560\n589270: (0 + 2 + 8) − (7 + 9 + 5) = −11, divisible by 11\n1234560: (0 + 5 + 3 + 1) − (6 + 4 + 2) = −3, not divisible",
    "exam": "CGL - 12 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 371,
    "question": "Find the smallest value that must be assigned to number 'a' in order for 91876a2 to be divisible by 8.",
    "options": [
      "3",
      "0",
      "1",
      "2"
    ],
    "correct": 0,
    "answer": "3",
    "solution": "Last three digits 6a2 must be divisible by 8\n602, 612, 622 are not; 632 = 8 × 79\nSmallest a = 3",
    "exam": "CGL - 12 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 372,
    "question": "Simplify the following expression: [{70 − 60 ÷ 2 of 6} + (20 − 10) ÷ 10] + 600 ÷ 25 of (2 × 3) × (2 of 3) + 2 of 5.",
    "options": [
      "100",
      "99",
      "90",
      "110"
    ],
    "correct": 0,
    "answer": "100",
    "solution": "60 ÷ (2 of 6) = 60 ÷ 12 = 5, so {70 − 5} = 65; (10) ÷ 10 = 1; bracket = 66\n25 of 6 = 150, 600 ÷ 150 = 4, × (2 of 3 = 6) = 24\n2 of 5 = 10\n66 + 24 + 10 = 100",
    "exam": "CGL - 13 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 373,
    "question": "If 321y72 is a multiple of 6, where y is a digit, what is the least value of y?",
    "options": [
      "0",
      "7",
      "2",
      "3"
    ],
    "correct": 0,
    "answer": "0",
    "solution": "It ends in 2, so it is even\nDigit sum = 3 + 2 + 1 + y + 7 + 2 = 15 + y must be a multiple of 3\nLeast y = 0",
    "exam": "CGL - 13 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 374,
    "question": "Which digits should come in the place of x and y, respectively, if the number 62684xy is divisible by both 8 and 5?",
    "options": [
      "0 and 5",
      "4 and 0",
      "5 and 0",
      "2 and 0"
    ],
    "correct": 1,
    "answer": "4 and 0",
    "solution": "Divisible by 5 and even (for 8), so y = 0\nLast three digits 4x0 must be divisible by 8\n440 ÷ 8 = 55, while 450, 420 and 405 fail\nSo x = 4, y = 0",
    "exam": "CGL - 13 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 375,
    "question": "Simplify: 1 1/3 + 1 3/4 × 1 2/3 ÷ 3 1/2",
    "options": [
      "2 1/5",
      "2 1/3",
      "3 1/4",
      "2 1/6"
    ],
    "correct": 3,
    "answer": "2 1/6",
    "solution": "= 4/3 + 7/4 × 5/3 ÷ 7/2\n7/4 × 5/3 = 35/12; 35/12 × 2/7 = 5/6\n4/3 + 5/6 = 13/6 = 2 1/6",
    "exam": "CGL - 13 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 376,
    "question": "Simplify: (1.5 × 1.5 + 2.5 × 2.5 + 3.5 × 3.5 + 2 × 1.5 × 2.5 + 2 × 2.5 × 3.5 + 2 × 1.5 × 3.5)/(1.5 + 2.5 + 3.5)",
    "options": [
      "9.5",
      "7.5",
      "6.5",
      "8.5"
    ],
    "correct": 1,
    "answer": "7.5",
    "solution": "Numerator = a² + b² + c² + 2ab + 2bc + 2ca = (a + b + c)²\nSo the value = a + b + c\n= 1.5 + 2.5 + 3.5 = 7.5",
    "exam": "CGL - 13 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 377,
    "question": "Simplify the following.\n16 ÷ 2 − 7 × 15 ÷ 3 + 5 × 5 + 4 × 3 − 10",
    "options": [
      "1",
      "−1",
      "0",
      "2"
    ],
    "correct": 2,
    "answer": "0",
    "solution": "16 ÷ 2 = 8; 7 × 15 ÷ 3 = 35; 5 × 5 = 25; 4 × 3 = 12\n8 − 35 + 25 + 12 − 10 = 0",
    "exam": "CGL - 13 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 378,
    "question": "Find the remainder: (17^13 − 21) ÷ 18",
    "options": [
      "14",
      "21",
      "15",
      "17"
    ],
    "correct": 0,
    "answer": "14",
    "solution": "17 ≡ −1 (mod 18), so 17^13 ≡ −1\n−1 − 21 = −22 ≡ −22 + 36 = 14\nRemainder = 14",
    "exam": "CGL - 13 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 379,
    "question": "Simplify: [(1/6 ÷ 1/9 × 2/3) × 18 + 5]",
    "options": [
      "27",
      "9",
      "23",
      "15"
    ],
    "correct": 2,
    "answer": "23",
    "solution": "1/6 ÷ 1/9 = 3/2; 3/2 × 2/3 = 1\n1 × 18 + 5 = 23",
    "exam": "CGL - 17 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 380,
    "question": "Find the least value of k for which a 7-digit number 249k876 is divisible by 6.",
    "options": [
      "5",
      "0",
      "7",
      "1"
    ],
    "correct": 1,
    "answer": "0",
    "solution": "The number ends in 6, so it is even\nDigit sum = 2 + 4 + 9 + k + 8 + 7 + 6 = 36 + k must be divisible by 3\nLeast k = 0",
    "exam": "CGL - 17 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 381,
    "question": "Find the least value of x for which 57x716 is divisible by 9.",
    "options": [
      "8",
      "9",
      "0",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "Digit sum = 5 + 7 + x + 7 + 1 + 6 = 26 + x\nNext multiple of 9 is 27, so x = 1",
    "exam": "CGL - 17 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 382,
    "question": "Simplify the following.\n(5 − 15/16) × 1 12/13",
    "options": [
      "7 11/16",
      "5 13/16",
      "5 11/16",
      "7 13/16"
    ],
    "correct": 3,
    "answer": "7 13/16",
    "solution": "5 − 15/16 = 65/16\n1 12/13 = 25/13\n65/16 × 25/13 = 125/16 = 7 13/16",
    "exam": "CGL - 17 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 383,
    "question": "If P is a digit such that 6954P is divisible by 11, then P equals:",
    "options": [
      "2",
      "6",
      "8",
      "7"
    ],
    "correct": 0,
    "answer": "2",
    "solution": "Alternating sum from the right: P − 4 + 5 − 9 + 6 = P − 2\nThis must be a multiple of 11, so P = 2",
    "exam": "CGL - 17 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 384,
    "question": "Simplify: −7/6 + 4/9 ÷ 5/3 × 1/16",
    "options": [
      "−18/23",
      "−23/20",
      "−23/18",
      "−20/23"
    ],
    "correct": 1,
    "answer": "−23/20",
    "solution": "4/9 ÷ 5/3 = 4/15; 4/15 × 1/16 = 1/60\n−7/6 + 1/60 = −70/60 + 1/60 = −69/60\n= −23/20",
    "exam": "CGL - 17 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 385,
    "question": "A number r when divided by 8 leaves remainder 3. What will be the remainder when (r² + 6r + 7) is divided by 8?",
    "options": [
      "4",
      "3",
      "1",
      "2"
    ],
    "correct": 3,
    "answer": "2",
    "solution": "Take r ≡ 3 (mod 8)\nr² + 6r + 7 ≡ 9 + 18 + 7 = 34\n34 ÷ 8 leaves remainder 2",
    "exam": "CGL - 18 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 386,
    "question": "Simplify the following:\n[(5 1/2 − 3 1/3) of 1 5/13 + 1 − 2 × 3 5/2 ÷ 2 3/4]",
    "options": [
      "0",
      "3 1/2",
      "−2",
      "11/2"
    ],
    "correct": 0,
    "answer": "0",
    "solution": "5 1/2 − 3 1/3 = 13/6; 'of' 18/13 gives 3\n3 5/2 = 3 + 5/2 = 11/2 and 2 3/4 = 11/4\n2 × 11/2 ÷ 11/4 = 11 × 4/11 = 4\nTotal = 3 + 1 − 4 = 0",
    "exam": "CGL - 18 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 387,
    "question": "The sum of five consecutive numbers is 80. Find the largest number.",
    "options": [
      "18",
      "19",
      "15",
      "14"
    ],
    "correct": 0,
    "answer": "18",
    "solution": "Middle number = 80 ÷ 5 = 16\nNumbers: 14, 15, 16, 17, 18\nLargest = 18",
    "exam": "CGL - 18 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 388,
    "question": "Simplify.\n[(7.3)³ − (4.7)³] / [(7.3)² + 7.3 × 4.7 + (4.7)²]",
    "options": [
      "3.2",
      "2.6",
      "11",
      "12"
    ],
    "correct": 1,
    "answer": "2.6",
    "solution": "a³ − b³ = (a − b)(a² + ab + b²)\nSo the expression = a − b\n= 7.3 − 4.7 = 2.6",
    "exam": "CGL - 18 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 389,
    "question": "Which of the following fractions is the largest?\n2/3, 6/53, 79/90, 33/44",
    "options": [
      "79/90",
      "2/3",
      "33/44",
      "6/53"
    ],
    "correct": 0,
    "answer": "79/90",
    "solution": "2/3 ≈ 0.667, 6/53 ≈ 0.113\n79/90 ≈ 0.878, 33/44 = 0.75\nLargest is 79/90",
    "exam": "CGL - 18 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 390,
    "question": "Find the remainder, if 19^200 is divided by 20.",
    "options": [
      "3",
      "1",
      "−1",
      "2"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "19 ≡ −1 (mod 20)\n19^200 ≡ (−1)^200 = 1\nRemainder = 1",
    "exam": "CGL - 18 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 391,
    "question": "The value of 9 − 5 × 6 + {29 − (7 − 2)} ÷ 8 is:",
    "options": [
      "−18",
      "18",
      "−8",
      "8"
    ],
    "correct": 0,
    "answer": "−18",
    "solution": "Brackets: {29 − 5} = 24\n24 ÷ 8 = 3 and 5 × 6 = 30\n9 − 30 + 3 = −18",
    "exam": "CGL - 18 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 392,
    "question": "If the 9-digit number 5x79856y6 is divisible by 36, then what is the negative value of √(2x + y) for the largest possible value of y, given x and y are natural numbers?",
    "options": [
      "−5",
      "−4",
      "−2",
      "−7"
    ],
    "correct": 0,
    "answer": "−5",
    "solution": "Divisible by 4: y6 must be divisible by 4, so y is odd; largest y = 9\nDivisible by 9: digit sum 46 + x + 9 = 55 + x must be a multiple of 9, so x = 8\n2x + y = 25, √25 = 5\nNegative value = −5",
    "exam": "CGL - 18 Sep 2024 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 393,
    "question": "The value of 4 1/6 ÷ 25 × 75 ÷ 1/5 of 125 is:",
    "options": [
      "1/3",
      "1/6",
      "1/2",
      "1/4"
    ],
    "correct": 2,
    "answer": "1/2",
    "solution": "'of' first: 1/5 of 125 = 25\n4 1/6 = 25/6; 25/6 ÷ 25 = 1/6\n1/6 × 75 = 12.5; 12.5 ÷ 25 = 1/2",
    "exam": "CGL - 19 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 394,
    "question": "Simplify the following expression.\n25 ÷ 5 + 3 of 2 − 4 + 6 of 3 ÷ 2 − 8 + 4",
    "options": [
      "8",
      "16",
      "12",
      "4"
    ],
    "correct": 2,
    "answer": "12",
    "solution": "'of' first: 3 of 2 = 6, 6 of 3 = 18\nDivision: 25 ÷ 5 = 5, 18 ÷ 2 = 9\n5 + 6 − 4 + 9 − 8 + 4 = 12",
    "exam": "CGL - 19 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 395,
    "question": "From the given numbers A, B, C and D, which number is NOT divisible by 11?\nA = 712712\nB = 177210\nC = 64614\nD = 756148",
    "options": [
      "D",
      "C",
      "B",
      "A"
    ],
    "correct": 0,
    "answer": "D",
    "solution": "Test: alternating digit sum must be a multiple of 11\nA: 7−1+2−7+1−2 = 0; B: 1−7+7−2+1−0 = 0; C: 6−4+6−1+4 = 11\nD: 7−5+6−1+4−8 = 3, so D is not divisible",
    "exam": "CGL - 19 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 396,
    "question": "The value of [15 ÷ 3 × 7 − 8 of 2 + 6] is:",
    "options": [
      "25",
      "−29",
      "39.5",
      "13"
    ],
    "correct": 0,
    "answer": "25",
    "solution": "'of' first: 8 of 2 = 16\nDivision then multiplication: 15 ÷ 3 × 7 = 5 × 7 = 35\n35 − 16 + 6 = 25",
    "exam": "CGL - 19 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 397,
    "question": "Simplify [(25)⁴ + 1250 + 1 − (25)²] / [(25)² + 25 + 1].",
    "options": [
      "604",
      "602",
      "601",
      "603"
    ],
    "correct": 2,
    "answer": "601",
    "solution": "Numerator = 390625 + 1250 + 1 − 625 = 391251\nDenominator = 625 + 25 + 1 = 651\n391251 ÷ 651 = 601",
    "exam": "CGL - 19 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 398,
    "question": "Which of the following numbers is NOT divisible by 8?",
    "options": [
      "5544",
      "7344",
      "7497",
      "4608"
    ],
    "correct": 2,
    "answer": "7497",
    "solution": "A number divisible by 8 must be even.\n7497 is odd, so it is not divisible by 8.\n(544, 344 and 608 are all multiples of 8.)",
    "exam": "CGL - 19 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 399,
    "question": "Simplify [(232)³ + (140)³ + (353)³ − 3 × 232 × 140 × 353] / [(232)² + (140)² + (353)² − 232 × 140 − 140 × 353 − 353 × 232].",
    "options": [
      "725",
      "596",
      "445",
      "261"
    ],
    "correct": 0,
    "answer": "725",
    "solution": "a³ + b³ + c³ − 3abc = (a + b + c)(a² + b² + c² − ab − bc − ca)\nSo the expression = a + b + c\n= 232 + 140 + 353 = 725",
    "exam": "CGL - 23 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 400,
    "question": "Simplify 6 × [28 ÷ 84 × {36 × 49 ÷ (6 × 7)}].",
    "options": [
      "94",
      "84",
      "64",
      "74"
    ],
    "correct": 1,
    "answer": "84",
    "solution": "6 × 7 = 42\n36 × 49 ÷ 42 = 1764 ÷ 42 = 42\n28 ÷ 84 × 42 = 14\n6 × 14 = 84",
    "exam": "CGL - 23 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 401,
    "question": "For what least value of n, 2^(2n) + 2n is completely divided by 6, where n is an integer?",
    "options": [
      "3",
      "2",
      "1",
      "0"
    ],
    "correct": 2,
    "answer": "1",
    "solution": "n = 0: 1 + 0 = 1, not divisible by 6\nn = 1: 4 + 2 = 6, divisible by 6\nLeast value among the options is n = 1",
    "exam": "CGL - 23 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 402,
    "question": "Simplify: 25 − (18 − 4 × 9 ÷ 3)",
    "options": [
      "19",
      "33",
      "−31",
      "−17"
    ],
    "correct": 0,
    "answer": "19",
    "solution": "4 × 9 ÷ 3 = 12\n18 − 12 = 6\n25 − 6 = 19",
    "exam": "CGL - 23 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 403,
    "question": "The least number which must be subtracted from 7278745 so as to obtain a number that is divisible by 11 is:",
    "options": [
      "1",
      "3",
      "5",
      "2"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "Alternate digit sum from the right: 5 − 4 + 7 − 8 + 7 − 2 + 7 = 12\n12 leaves remainder 1 when divided by 11\nSubtract 1",
    "exam": "CGL - 23 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 404,
    "question": "Simplify the following expression: 0.07 × 0.28 ÷ 0.04 + 0.64 − 1.64 ÷ 0.04",
    "options": [
      "36.78",
      "−39.87",
      "38.56",
      "−46.48"
    ],
    "correct": 1,
    "answer": "−39.87",
    "solution": "0.07 × 0.28 = 0.0196; ÷ 0.04 = 0.49\n1.64 ÷ 0.04 = 41\n0.49 + 0.64 − 41 = −39.87",
    "exam": "CGL - 23 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 405,
    "question": "The number 4,29,714 is divisible by:",
    "options": [
      "6 and 5",
      "3 and 6",
      "4 and 6",
      "3 and 5"
    ],
    "correct": 1,
    "answer": "3 and 6",
    "solution": "Digit sum = 4 + 2 + 9 + 7 + 1 + 4 = 27 → divisible by 3\nIt is even → divisible by 2, hence by 6\nLast digit 4 → not by 5; last two digits 14 → not by 4",
    "exam": "CGL - 23 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 406,
    "question": "Find the greatest value of 'k' in a 6-digit number 6745k2 such that the number is divisible by 3.",
    "options": [
      "7",
      "8",
      "6",
      "9"
    ],
    "correct": 3,
    "answer": "9",
    "solution": "Digit sum = 6 + 7 + 4 + 5 + k + 2 = 24 + k\n24 + k must be a multiple of 3 → k = 0, 3, 6 or 9\nGreatest k = 9",
    "exam": "CGL - 24 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 407,
    "question": "Find the value of 11 − {(3 ÷ 4) of 8 − (4 − 8)}, where (4 − 8) is under a bar (vinculum).",
    "options": [
      "−1",
      "3",
      "2",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "Vinculum first: 4 − 8 = −4\n(3 ÷ 4) of 8 = 6\n6 − (−4) = 10\n11 − 10 = 1",
    "exam": "CGL - 24 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 408,
    "question": "On dividing a number by 55, we get 28 as the remainder. On dividing the same number by 11, what is the remainder?",
    "options": [
      "5",
      "6",
      "7",
      "8"
    ],
    "correct": 1,
    "answer": "6",
    "solution": "Number = 55k + 28\n55k is divisible by 11\nRemainder = 28 mod 11 = 6",
    "exam": "CGL - 24 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 409,
    "question": "Find the value of (453 × 453 × 453 − 383 × 383 × 383) / (453 × 383 + 383 × 383 + 453 × 453).",
    "options": [
      "60",
      "80",
      "50",
      "70"
    ],
    "correct": 3,
    "answer": "70",
    "solution": "Form (a³ − b³) ÷ (a² + ab + b²) = a − b\n= 453 − 383 = 70",
    "exam": "CGL - 24 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 410,
    "question": "Simplify the following expression.\n133 ÷ 19 × 3 − 48 × 2 ÷ 24 + 841 ÷ [{45 − 16}]",
    "options": [
      "42",
      "12",
      "46",
      "21"
    ],
    "correct": 2,
    "answer": "46",
    "solution": "133 ÷ 19 × 3 = 21\n48 × 2 ÷ 24 = 4\n841 ÷ 29 = 29\n21 − 4 + 29 = 46",
    "exam": "CGL - 24 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 411,
    "question": "Which composite number can divide the sum of the first 12 natural numbers?",
    "options": [
      "12",
      "8",
      "6",
      "4"
    ],
    "correct": 2,
    "answer": "6",
    "solution": "Sum = 12 × 13 ÷ 2 = 78 = 2 × 3 × 13\n78 ÷ 6 = 13\n12, 8 and 4 do not divide 78",
    "exam": "CGL - 24 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 412,
    "question": "If 436P5 is divisible by 3, then the largest value of P is:",
    "options": [
      "8",
      "12",
      "9",
      "6"
    ],
    "correct": 2,
    "answer": "9",
    "solution": "Digit sum = 4 + 3 + 6 + P + 5 = 18 + P\nNeed 18 + P divisible by 3 → P = 0, 3, 6, 9\nLargest digit = 9",
    "exam": "CGL - 24 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 413,
    "question": "9 ÷ [1 + {4 × (5/6 − (1/3 + 1/2))}] is equal to:",
    "options": [
      "9",
      "1",
      "9/5",
      "0"
    ],
    "correct": 0,
    "answer": "9",
    "solution": "1/3 + 1/2 = 5/6\n5/6 − 5/6 = 0, so 4 × 0 = 0\n9 ÷ [1 + 0] = 9",
    "exam": "CGL - 25 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 414,
    "question": "Which of the following fractions is the largest?\n3/7, 7/53, 41/80, 29/79",
    "options": [
      "7/53",
      "29/79",
      "41/80",
      "3/7"
    ],
    "correct": 2,
    "answer": "41/80",
    "solution": "41/80 ≈ 0.51 (just over 1/2)\n3/7 ≈ 0.43, 29/79 ≈ 0.37, 7/53 ≈ 0.13\nLargest = 41/80",
    "exam": "CGL - 25 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 415,
    "question": "If m is even, then (8^m − 1) is divisible by:",
    "options": [
      "8",
      "65",
      "42",
      "63"
    ],
    "correct": 3,
    "answer": "63",
    "solution": "m = 2k → 8^m = 64^k\n64^k − 1 is divisible by 64 − 1 = 63",
    "exam": "CGL - 25 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 416,
    "question": "Simplify:\n[25 − 48 ÷ 6 + 12 × 2] + 78 − [5 + 3 of (25 − 2 × 10)]",
    "options": [
      "89",
      "90",
      "98",
      "99"
    ],
    "correct": 3,
    "answer": "99",
    "solution": "[25 − 8 + 24] = 41\n[5 + 3 × 5] = 20\n41 + 78 − 20 = 99",
    "exam": "CGL - 25 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 417,
    "question": "The value of N in the equation 9 × N of 4 ÷ 4 − 15 × 4 = 12 is:",
    "options": [
      "0",
      "9",
      "8",
      "12"
    ],
    "correct": 2,
    "answer": "8",
    "solution": "'of' first: N of 4 = 4N\n9 × 4N ÷ 4 = 9N\n9N − 60 = 12 → N = 8",
    "exam": "CGL - 25 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 418,
    "question": "Which of the following numbers is divisible by 6?",
    "options": [
      "62233",
      "438750",
      "12581",
      "128530"
    ],
    "correct": 1,
    "answer": "438750",
    "solution": "Need divisibility by 2 and 3\n438750 is even and digit sum = 27 (divisible by 3)\n128530 has digit sum 19, the others are odd",
    "exam": "CGL - 25 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 419,
    "question": "Find the remainder when 9^20 + 2 is divided by 4.",
    "options": [
      "1",
      "2",
      "3",
      "0"
    ],
    "correct": 2,
    "answer": "3",
    "solution": "9 leaves remainder 1 when divided by 4, so 9^20 leaves remainder 1\nRemainder of 9^20 + 2 = 1 + 2 = 3",
    "exam": "CGL - 26 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 420,
    "question": "The five-digit number 45yz0 is divisible by 40. What is the maximum possible value of (y + z)?",
    "options": [
      "16",
      "18",
      "17",
      "15"
    ],
    "correct": 0,
    "answer": "16",
    "solution": "40 = 8 × 5; the last digit 0 handles 5\nyz0 must be divisible by 8, which needs yz divisible by 4\nLargest digit sum: yz = 88 gives y + z = 16 (96 gives 15)",
    "exam": "CGL - 26 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 421,
    "question": "The sum of two consecutive even numbers is 174. Find the smaller number.",
    "options": [
      "86",
      "84",
      "88",
      "90"
    ],
    "correct": 0,
    "answer": "86",
    "solution": "Let the numbers be x and x + 2\n2x + 2 = 174, so x = 86",
    "exam": "CGL - 26 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 422,
    "question": "Simplify the following expression.\n(60 + 64 ÷ 4 of 4) × {1000 ÷ ((10 of (3 + 2)) × 2 of 5)} − 28 + (100 × 3 of 3)",
    "options": [
      "1000",
      "100",
      "500",
      "600"
    ],
    "correct": 0,
    "answer": "1000",
    "solution": "64 ÷ 4 of 4 = 64 ÷ 16 = 4, so first bracket = 64\n10 of 5 = 50, 2 of 5 = 10, so 1000 ÷ (50 × 10) = 2\n100 × 3 of 3 = 100 × 9 = 900\n64 × 2 − 28 + 900 = 1000",
    "exam": "CGL - 26 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 423,
    "question": "Simplify: 626 × 2912 ÷ 8138",
    "options": [
      "364",
      "224",
      "285",
      "310"
    ],
    "correct": 1,
    "answer": "224",
    "solution": "8138 = 626 × 13, so 626 ÷ 8138 = 1/13\n2912 ÷ 13 = 224",
    "exam": "CGL - 26 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 424,
    "question": "7^15 + 7^16 + 7^17 is divisible by which of the following given numbers?",
    "options": [
      "5",
      "2",
      "4",
      "3"
    ],
    "correct": 3,
    "answer": "3",
    "solution": "7^15 + 7^16 + 7^17 = 7^15 (1 + 7 + 49) = 7^15 × 57\n57 = 3 × 19, so the sum is divisible by 3\nIt is odd and has no factor 5, so 2, 4 and 5 fail",
    "exam": "CGL - 26 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 425,
    "question": "Which of the following can be the value of 'k' so that the number 217924k is divisible by 6?",
    "options": [
      "2",
      "6",
      "0",
      "4"
    ],
    "correct": 0,
    "answer": "2",
    "solution": "Must be divisible by 2 and 3.\nDigit sum = 25 + k must be a multiple of 3 → k = 2, 5 or 8\nk even → k = 2 (from the options)",
    "exam": "CGL - 9 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 426,
    "question": "Which of the following can be the value of k, if (88 ÷ 8 × k − 3 × 3)/(6² − 7 × 5 + k²) = 1?",
    "options": [
      "2, 7",
      "4, 7",
      "3, 10",
      "1, 10"
    ],
    "correct": 3,
    "answer": "1, 10",
    "solution": "Numerator (BODMAS) = 11k − 9\nDenominator = 36 − 35 + k² = 1 + k²\n11k − 9 = 1 + k² → k² − 11k + 10 = 0\n(k − 1)(k − 10) = 0 → k = 1 or 10",
    "exam": "CGL - 9 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 427,
    "question": "Without doing the actual division, find the remainder when 28735429 is divided by 9.",
    "options": [
      "4",
      "8",
      "2",
      "9"
    ],
    "correct": 0,
    "answer": "4",
    "solution": "Digit sum = 2 + 8 + 7 + 3 + 5 + 4 + 2 + 9 = 40\nRemainder of 40 ÷ 9 = 4",
    "exam": "CGL - 9 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 428,
    "question": "Simplify the following:\n21 − 4.9 ÷ 7 + 3.9 × 0.4 + 0.9",
    "options": [
      "26.32",
      "18.23",
      "22.76",
      "24.12"
    ],
    "correct": 2,
    "answer": "22.76",
    "solution": "4.9 ÷ 7 = 0.7 and 3.9 × 0.4 = 1.56\n21 − 0.7 + 1.56 + 0.9 = 22.76",
    "exam": "CGL - 9 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 429,
    "question": "If 7845K854 is divisible by 11, then what is the value of K?",
    "options": [
      "9",
      "8",
      "6",
      "7"
    ],
    "correct": 0,
    "answer": "9",
    "solution": "Digits from the right at odd places: 4 + 8 + 5 + 8 = 25\nEven places: 5 + K + 4 + 7 = 16 + K\nDifference 25 − (16 + K) = 9 − K must be 0 or a multiple of 11, so K = 9",
    "exam": "CGL - 9 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 430,
    "question": "Simplify: 13 − [7 − (4 + 7) − {7 − (7 − 4 + 7)} + 14]",
    "options": [
      "9",
      "13",
      "26",
      "0"
    ],
    "correct": 3,
    "answer": "0",
    "solution": "(4 + 7) = 11 and (7 − 4 + 7) = 10\n{7 − 10} = −3\n[7 − 11 + 3 + 14] = 13\n13 − 13 = 0",
    "exam": "CGL - 9 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 431,
    "question": "(∛6859 ÷ ∜1296) × 3/57 × 42 = ?",
    "options": [
      "7",
      "-3",
      "16",
      "17"
    ],
    "correct": 0,
    "answer": "7",
    "solution": "∛6859 = 19 and ∜1296 = 6\n19/6 × 3/57 × 42 = (19 × 3 × 42) ÷ (6 × 57) = 2394 ÷ 342 = 7",
    "exam": "CGL Tier II - 18 Jan 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 432,
    "question": "The value of 4³ − 0² + (22/2)² − 8 + 7 × 6 = ________",
    "options": [
      "218",
      "224",
      "219",
      "229"
    ],
    "correct": 2,
    "answer": "219",
    "solution": "4³ = 64, 0² = 0, (22/2)² = 11² = 121, 7 × 6 = 42\n64 − 0 + 121 − 8 + 42 = 219",
    "exam": "CGL Tier II - 18 Jan 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 433,
    "question": "Which number among 38211, 38121, 32118, and 31128 is divisible by 24?",
    "options": [
      "32118",
      "38121",
      "38211",
      "31128"
    ],
    "correct": 3,
    "answer": "31128",
    "solution": "A number divisible by 24 must be divisible by 8 and 3.\nOnly 31128 is even with last three digits 128 = 8 × 16.\nDigit sum 3 + 1 + 1 + 2 + 8 = 15, divisible by 3, so 31128 works",
    "exam": "CGL Tier II - 20 Jan 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 434,
    "question": "The LCM of 2³ × 9² × 13, 2² × 13² × 19 and 9³ × 13² × 19² is:",
    "options": [
      "2³ × 9³ × 13² × 19²",
      "2² × 9³ × 13 × 19²",
      "2² × 9² × 13² × 19³",
      "2³ × 9² × 13² × 19"
    ],
    "correct": 0,
    "answer": "2³ × 9³ × 13² × 19²",
    "solution": "LCM takes the highest power of each factor:\n2³, 9³, 13², 19²\nLCM = 2³ × 9³ × 13² × 19²",
    "exam": "CGL Tier II - 20 Jan 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 435,
    "question": "When (8^6 + 1) is divided by 7, the remainder will be ______.",
    "options": [
      "2",
      "1",
      "6",
      "4"
    ],
    "correct": 0,
    "answer": "2",
    "solution": "8 = 7 + 1, so 8 leaves remainder 1 when divided by 7.\n8^6 leaves remainder 1^6 = 1\n8^6 + 1 leaves remainder 1 + 1 = 2",
    "exam": "CHSL - 10 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 436,
    "question": "Simplify the following.\n12 ÷ 4 of 3 × 6 + 8 ÷ 16 of 4 × 8 − 4 ÷ 6 × 9",
    "options": [
      "1",
      "13",
      "6 1/4",
      "−1"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "Solve 'of' first: 4 of 3 = 12, 16 of 4 = 64\n12 ÷ 12 × 6 = 6\n8 ÷ 64 × 8 = 1\n4 ÷ 6 × 9 = 6\n6 + 1 − 6 = 1",
    "exam": "CHSL - 10 Jul 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 437,
    "question": "The sum of the digits of a two-digit number is 9. If the digits are reversed, the number increases by 27. Find the number.",
    "options": [
      "54",
      "45",
      "63",
      "36"
    ],
    "correct": 3,
    "answer": "36",
    "solution": "Reversing changes the number by 9 × (difference of digits) = 27, so units − tens = 3.\nTens + units = 9 → tens = 3, units = 6\nNumber = 36",
    "exam": "CHSL - 10 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 438,
    "question": "If A = 9/16 ÷ 25/36, B = 9 ÷ [(16 ÷ 25) ÷ 36], C = [9 ÷ (16 ÷ 25)] ÷ 36, D = (9 ÷ 16) ÷ (25 ÷ 36), then which of the following statements is true?",
    "options": [
      "A and B are equal.",
      "C and D are equal.",
      "B and D are equal.",
      "A and D are equal."
    ],
    "correct": 3,
    "answer": "A and D are equal.",
    "solution": "A = 9/16 × 36/25 = 81/100\nB = 9 ÷ (16/900) = 8100/16 = 506.25\nC = (225/16) ÷ 36 = 225/576\nD = 9/16 × 36/25 = 81/100, so A = D",
    "exam": "CHSL - 10 Jul 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 439,
    "question": "If A = 60[6/25 ÷ (16/15 of 3/8) + 5 − (1 − 2 1/12)], then the sum of the digits of A is ______.",
    "options": [
      "7",
      "6",
      "3",
      "5"
    ],
    "correct": 3,
    "answer": "5",
    "solution": "16/15 of 3/8 = 2/5, and 6/25 ÷ 2/5 = 3/5\n1 − 2 1/12 = −13/12\nA = 60 × (3/5 + 5 + 13/12) = 36 + 300 + 65 = 401\nSum of digits = 4 + 0 + 1 = 5",
    "exam": "CHSL - 10 Jul 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 440,
    "question": "What is the value of [3³{(40 × 5) + (7 × 6)} ÷ 11] + (2³ × 15 ÷ 24)?",
    "options": [
      "559",
      "959",
      "595",
      "599"
    ],
    "correct": 3,
    "answer": "599",
    "solution": "(40 × 5) + (7 × 6) = 200 + 42 = 242\n27 × 242 ÷ 11 = 27 × 22 = 594\n8 × 15 ÷ 24 = 5\nTotal = 594 + 5 = 599",
    "exam": "CHSL - 10 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 441,
    "question": "If 42 ÷ 3 + k × 3 − 22 ÷ 11 + 4 = 28, what is the value of k?",
    "options": [
      "0",
      "1",
      "4",
      "2"
    ],
    "correct": 2,
    "answer": "4",
    "solution": "14 + 3k − 2 + 4 = 28\n3k + 16 = 28\nk = 4",
    "exam": "CHSL - 10 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 442,
    "question": "What is the remainder when 2^256 is divided by 17?",
    "options": [
      "5",
      "0",
      "2",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "2⁴ = 16 ≡ −1 (mod 17)\n2^256 = (2⁴)^64 ≡ (−1)^64 = 1\nRemainder = 1",
    "exam": "CHSL - 10 Jul 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 443,
    "question": "A number is divisible by 11 if and only if the difference between the sums of its digits at even and odd places is ______.",
    "options": [
      "0 or a multiple of 11",
      "1",
      "0",
      "11"
    ],
    "correct": 0,
    "answer": "0 or a multiple of 11",
    "solution": "Divisibility rule for 11: (sum of digits at odd places) − (sum at even places) must be 0 or a multiple of 11.",
    "exam": "CHSL - 10 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 444,
    "question": "If '÷' means '×', '×' means '÷', '+' means '−' and '−' means '+', then find the value of 47 ÷ (10 × 5) + (4 − 5) − 6.",
    "options": [
      "79",
      "91",
      "100",
      "59"
    ],
    "correct": 1,
    "answer": "91",
    "solution": "Replace the signs: 47 × (10 ÷ 5) − (4 + 5) + 6\n= 47 × 2 − 9 + 6\n= 94 − 9 + 6 = 91",
    "exam": "CHSL - 10 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 445,
    "question": "Which two numbers should be interchanged to make the given equation correct?\n35 + (25 × 3 − 45) ÷ 2 + (15 × 4) = 125\n(Note: the whole numbers must be interchanged, not their digits.)",
    "options": [
      "15 and 25",
      "25 and 35",
      "2 and 15",
      "35 and 45"
    ],
    "correct": 3,
    "answer": "35 and 45",
    "solution": "Swap 35 and 45: 45 + (25 × 3 − 35) ÷ 2 + (15 × 4)\n= 45 + 40 ÷ 2 + 60\n= 45 + 20 + 60 = 125",
    "exam": "CHSL - 10 Jul 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 446,
    "question": "What is the value of [1/4 ÷ 1/4 × 1/4] × 1/4 ÷ [1/8 + 1/8 × 1/8] + (1 − 4/9)?",
    "options": [
      "3",
      "1",
      "0",
      "2"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "Numerator: [1/4 ÷ 1/4 × 1/4] × 1/4 = 1/4 × 1/4 = 1/16\nDenominator: 1/8 + 1/64 = 9/64\n(1/16) ÷ (9/64) = 4/9\n4/9 + 5/9 = 1",
    "exam": "CHSL - 11 Jul 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 447,
    "question": "If the number 6p5157q is divisible by 88, where p and q are single-digit numbers, then p × q = ______.",
    "options": [
      "18",
      "20",
      "12",
      "15"
    ],
    "correct": 0,
    "answer": "18",
    "solution": "Divisible by 8: 57q divisible by 8 → 576, so q = 6.\nDivisible by 11: (6 + 5 + 5 + 6) − (p + 1 + 7) = 14 − p must be 0 or 11 → p = 3.\np × q = 3 × 6 = 18",
    "exam": "CHSL - 11 Jul 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 448,
    "question": "What is the value of a so that the seven-digit number 4645a52 is divisible by 72?",
    "options": [
      "1",
      "2",
      "3",
      "0"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "72 = 8 × 9.\nDivisible by 9: 4 + 6 + 4 + 5 + a + 5 + 2 = 26 + a → a = 1.\nCheck 8: last three digits 152 = 8 × 19. So a = 1.",
    "exam": "CHSL - 11 Jul 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 449,
    "question": "When a certain number is divided by 459, the remainder is 19. What will be the remainder when the same number is divided by 17?",
    "options": [
      "13",
      "2",
      "1",
      "11"
    ],
    "correct": 1,
    "answer": "2",
    "solution": "459 = 17 × 27, so 17 divides 459.\nRemainder = 19 ÷ 17 → remainder 2",
    "exam": "CHSL - 11 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 450,
    "question": "If 640 ÷ 8 + 930 ÷ 15 − k + 32 × 5 = 1104 ÷ 16 × 148 ÷ 37, what is the value of k?",
    "options": [
      "35",
      "26",
      "276",
      "302"
    ],
    "correct": 1,
    "answer": "26",
    "solution": "LHS = 80 + 62 − k + 160 = 302 − k\nRHS = 69 × 148 ÷ 37 = 69 × 4 = 276\n302 − k = 276 → k = 26",
    "exam": "CHSL - 11 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 451,
    "question": "What is the value of 1 1/3 ÷ [2 1/6 ÷ {14 1/3 − (2 1/3 + 3 1/2)}]?",
    "options": [
      "3 2/17",
      "3 2/13",
      "5 3/13",
      "4 3/17"
    ],
    "correct": 2,
    "answer": "5 3/13",
    "solution": "2 1/3 + 3 1/2 = 35/6\n14 1/3 − 35/6 = 86/6 − 35/6 = 17/2\n13/6 ÷ 17/2 = 13/51\n4/3 ÷ 13/51 = 68/13 = 5 3/13",
    "exam": "CHSL - 11 Jul 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 452,
    "question": "If 15/8 + [{4/5 of 5/12 ÷ (1 1/15)} × 1 7/12] is expressed in the form a/b, where a and b are integers and co-prime to each other, then what is the value of 4b − a?",
    "options": [
      "164",
      "313",
      "189",
      "225"
    ],
    "correct": 1,
    "answer": "313",
    "solution": "4/5 of 5/12 = 1/3\n1/3 ÷ 16/15 = 15/48 = 5/16\n5/16 × 19/12 = 95/192\n15/8 + 95/192 = 360/192 + 95/192 = 455/192 (co-prime)\n4b − a = 768 − 455 = 313",
    "exam": "CHSL - 11 Jul 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 453,
    "question": "The number 611611611611 is _________.\n(a) divisible by both 6 and 11\n(b) divisible by neither 6 nor 11\n(c) divisible by 6 only\n(d) divisible by 11 only",
    "options": [
      "(a)",
      "(c)",
      "(d)",
      "(b)"
    ],
    "correct": 2,
    "answer": "(d)",
    "solution": "Digit sum = 4 × (6 + 1 + 1) = 32, not divisible by 3, so not divisible by 6\nThe number = 611 × 1001001001 and 611611 = 611 × 1001 = 611 × 7 × 11 × 13\n611611611611 = 611611 × 1000001, so it is divisible by 11\nHence divisible by 11 only",
    "exam": "CHSL - 11 Jul 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 454,
    "question": "Simplify: 18 ÷ (7 × 2 − 5) × 5 × 24 ÷ 30",
    "options": [
      "6",
      "10",
      "8",
      "0.5"
    ],
    "correct": 2,
    "answer": "8",
    "solution": "Bracket first: 7 × 2 − 5 = 9\n18 ÷ 9 = 2\n2 × 5 × 24 = 240\n240 ÷ 30 = 8",
    "exam": "CHSL - 2 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 455,
    "question": "How many numbers between 2000 and 2020 are divisible by 8?",
    "options": [
      "5",
      "4",
      "3",
      "2"
    ],
    "correct": 3,
    "answer": "2",
    "solution": "2000 = 8 × 250 is excluded (between means strictly inside)\nNext multiples: 2008, 2016; 2024 is beyond 2020\nCount = 2",
    "exam": "CHSL - 2 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 456,
    "question": "The sum of five consecutive even numbers is 2720. Find the sum of the third and fifth numbers.",
    "options": [
      "1392",
      "1092",
      "1292",
      "1192"
    ],
    "correct": 1,
    "answer": "1092",
    "solution": "Middle (third) number = 2720/5 = 544\nFifth number = 544 + 4 = 548\nSum = 544 + 548 = 1092",
    "exam": "CHSL - 2 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 457,
    "question": "Simplify the following expression:\n(3 − 3 × 3 + 3 ÷ 3 + 3 × 5) × 2 of 5 + (2 + 2 ÷ 2 + 2 × 2 − 2)",
    "options": [
      "100",
      "102",
      "106",
      "105"
    ],
    "correct": 3,
    "answer": "105",
    "solution": "First bracket: 3 − 9 + 1 + 15 = 10\n2 of 5 = 10, so 10 × 10 = 100\nSecond bracket: 2 + 1 + 4 − 2 = 5\nTotal = 100 + 5 = 105",
    "exam": "CHSL - 2 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 458,
    "question": "When a certain number is divided by 304, we get 43 as the remainder. If the same number is divided by 16, what will be the remainder?",
    "options": [
      "8",
      "12",
      "15",
      "11"
    ],
    "correct": 3,
    "answer": "11",
    "solution": "Number = 304k + 43\n304 = 16 × 19, so 304k leaves remainder 0 on division by 16\n43 = 16 × 2 + 11\nRemainder = 11",
    "exam": "CHSL - 2 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 459,
    "question": "Simplify:\n{(3³ + 2³) × 22/7} × {(6² + 3² − 4²) ÷ (14 1/2)}",
    "options": [
      "198",
      "110",
      "220",
      "145"
    ],
    "correct": 2,
    "answer": "220",
    "solution": "(27 + 8) × 22/7 = 35 × 22/7 = 110\n(36 + 9 − 16) ÷ 29/2 = 29 × 2/29 = 2\nValue = 110 × 2 = 220",
    "exam": "CHSL - 2 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 460,
    "question": "Simplify the following expression:\n[40 − 48 ÷ 4 of 3] ÷ {(6 + 4) − 4 of 4 + 4 + (6 − 4) + (4 × 4) ÷ 4} × 3",
    "options": [
      "30",
      "27",
      "26",
      "25"
    ],
    "correct": 1,
    "answer": "27",
    "solution": "4 of 3 = 12, so [40 − 48 ÷ 12] = 36\n{10 − 16 + 4 + 2 + 16 ÷ 4} = 10 − 16 + 4 + 2 + 4 = 4\n36 ÷ 4 × 3 = 27",
    "exam": "CHSL - 2 Jul 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 461,
    "question": "An 8-digit number is divisible by 99. If its digits are shuffled, the number is always divisible by __________.",
    "options": [
      "11",
      "6",
      "9",
      "5"
    ],
    "correct": 2,
    "answer": "9",
    "solution": "Divisible by 99 means divisible by 9, so the digit sum is a multiple of 9\nShuffling digits does not change the digit sum\nSo the number stays divisible by 9 (divisibility by 11 depends on positions)",
    "exam": "CHSL - 3 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 462,
    "question": "When a number is divided by 512, the remainder is 67. If the same number is divided by 32, what will be the remainder?",
    "options": [
      "3",
      "4",
      "0",
      "5"
    ],
    "correct": 0,
    "answer": "3",
    "solution": "Number = 512k + 67, and 512 is a multiple of 32\n67 = 32 × 2 + 3\nRemainder = 3",
    "exam": "CHSL - 3 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 463,
    "question": "What is the value of (17 + 15) ÷ 2 − 11 + 16 × 4 − 28 + 13(−16 + 13)?",
    "options": [
      "3",
      "0",
      "1",
      "2"
    ],
    "correct": 3,
    "answer": "2",
    "solution": "Brackets: (32) ÷ 2 = 16 and 13 × (−3) = −39\n16 × 4 = 64\n16 − 11 + 64 − 28 − 39 = 2",
    "exam": "CHSL - 3 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 464,
    "question": "Find the remainder when 179 × 172 × 173 is divided by 17.",
    "options": [
      "9",
      "6",
      "3",
      "2"
    ],
    "correct": 2,
    "answer": "3",
    "solution": "179 = 170 + 9, 172 = 170 + 2, 173 = 170 + 3\nRemainder = 9 × 2 × 3 = 54 → 54 − 51 = 3",
    "exam": "CHSL - 3 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 465,
    "question": "Simplify the following expression.\n8 − 5 ÷ 2³ × 3 + (7 ÷ 7 × 7) ÷ 7 + (3 × 6 ÷ 1/3) × 1/3³",
    "options": [
      "73/9",
      "73/27",
      "73/21",
      "73/8"
    ],
    "correct": 3,
    "answer": "73/8",
    "solution": "5 ÷ 8 × 3 = 15/8\n(7 ÷ 7 × 7) ÷ 7 = 7 ÷ 7 = 1\n(18 ÷ 1/3) × 1/27 = 54/27 = 2\n8 − 15/8 + 1 + 2 = 11 − 15/8 = 73/8",
    "exam": "CHSL - 3 Jul 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 466,
    "question": "Which of the following is the largest ratio?\n8/11, 4/5, 1/2 and 1/11",
    "options": [
      "4/5",
      "1/2",
      "8/11",
      "1/11"
    ],
    "correct": 0,
    "answer": "4/5",
    "solution": "8/11 ≈ 0.727, 4/5 = 0.8, 1/2 = 0.5, 1/11 ≈ 0.09\nLargest is 4/5",
    "exam": "CHSL - 3 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 467,
    "question": "489y5z6 is a seven-digit number that is divisible by 72. Which option gives the highest possible product of y and z?",
    "options": [
      "3",
      "42",
      "21",
      "30"
    ],
    "correct": 1,
    "answer": "42",
    "solution": "Divisible by 8: 5z6 must be divisible by 8 → z = 3 or 7\nDivisible by 9: 32 + y + z must be a multiple of 9 → y + z = 4 or 13\nz = 3 → y = 1, product 3; z = 7 → y = 6, product 42\nHighest product = 42",
    "exam": "CHSL - 3 Jul 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 468,
    "question": "Simplify the following expression.\n2 1/4 × 3 1/5 + 5 1/6 of 2 4/31 ÷ 3 2/3 + 4 1/7 of 1 6/29",
    "options": [
      "14 1/5",
      "13 1/5",
      "16 1/5",
      "15 1/5"
    ],
    "correct": 3,
    "answer": "15 1/5",
    "solution": "9/4 × 16/5 = 36/5\n'of' first: 31/6 × 66/31 = 11 and 29/7 × 35/29 = 5\n11 ÷ 11/3 = 3\n36/5 + 3 + 5 = 76/5 = 15 1/5",
    "exam": "CHSL - 3 Jul 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 469,
    "question": "When an integer n is divided by 18, the quotient is x and the remainder is 6. When the integer n is divided by 25, the quotient is y and the remainder is 15. Which of the following is true?",
    "options": [
      "18x + 25y = 9",
      "18x − 25y = 9",
      "25y + 18x = 9",
      "25y − 18x = 9"
    ],
    "correct": 1,
    "answer": "18x − 25y = 9",
    "solution": "n = 18x + 6 and n = 25y + 15\n18x + 6 = 25y + 15\n18x − 25y = 9",
    "exam": "CHSL - 3 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 470,
    "question": "Which of the following numbers is divisible by 22?",
    "options": [
      "654320",
      "893002",
      "645372",
      "602351"
    ],
    "correct": 1,
    "answer": "893002",
    "solution": "Divisible by 22 means divisible by 2 and 11\n893002 is even; alternate digit sum 8 − 9 + 3 − 0 + 0 − 2 = 0, divisible by 11\nSo 893002 is divisible by 22",
    "exam": "CHSL - 4 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 471,
    "question": "The number nearest to 7658 that is exactly divisible by 45 is ______.",
    "options": [
      "7650",
      "7660",
      "7645",
      "7640"
    ],
    "correct": 0,
    "answer": "7650",
    "solution": "7658 ÷ 45 = 170 remainder 8\n45 × 170 = 7650 (8 away); 45 × 171 = 7695 (37 away)\nNearest = 7650",
    "exam": "CHSL - 4 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 472,
    "question": "When each of two numbers is divided by the same divisor, the remainders are 6 and 7 respectively. If the sum of the two numbers is divided by the same divisor, the remainder is 5. What is the divisor?",
    "options": [
      "4",
      "8",
      "6",
      "13"
    ],
    "correct": 1,
    "answer": "8",
    "solution": "Sum of remainders = 6 + 7 = 13\nThe sum leaves remainder 5, so the divisor = 13 − 5 = 8",
    "exam": "CHSL - 4 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 473,
    "question": "The value of 10 + 3 3/5 ÷ [2 2/3 ÷ {7 1/6 − (2 1/2 + 2/3)}] is equal to ______.",
    "options": [
      "55/27",
      "27/55",
      "77/5",
      "5/77"
    ],
    "correct": 2,
    "answer": "77/5",
    "solution": "2 1/2 + 2/3 = 19/6\n43/6 − 19/6 = 4\n8/3 ÷ 4 = 2/3\n18/5 ÷ 2/3 = 27/5\n10 + 27/5 = 77/5",
    "exam": "CHSL - 4 Jul 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 474,
    "question": "Simplify: 3 4/7 − [16 1/2 ÷ {6² − (7 − 2 1/2)}]",
    "options": [
      "25/21",
      "64/11",
      "25/11",
      "64/21"
    ],
    "correct": 3,
    "answer": "64/21",
    "solution": "7 − 2 1/2 = 9/2\n36 − 9/2 = 63/2\n33/2 ÷ 63/2 = 33/63 = 11/21\n25/7 − 11/21 = 75/21 − 11/21 = 64/21",
    "exam": "CHSL - 4 Jul 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 475,
    "question": "Which of the following is the smallest number that must be added to 19487161 so that it becomes divisible by 11?",
    "options": [
      "11",
      "10",
      "5",
      "16"
    ],
    "correct": 1,
    "answer": "10",
    "solution": "Alternate sum from the right: 1 − 6 + 1 − 7 + 8 − 4 + 9 − 1 = 1\nSo the number leaves remainder 1 when divided by 11\nAdd 11 − 1 = 10",
    "exam": "CHSL - 4 Jul 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 476,
    "question": "Simplify the given expression: [3 × 6 − 3{2(2 ÷ 1/2 − 2) + 2 ÷ 1/2} − 18]",
    "options": [
      "18",
      "−18",
      "−24",
      "24"
    ],
    "correct": 2,
    "answer": "−24",
    "solution": "2 ÷ 1/2 = 4\n2(4 − 2) + 4 = 8\n3 × 8 = 24\n18 − 24 − 18 = −24",
    "exam": "CHSL - 4 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 477,
    "question": "Simplify the following expression.\n99 − [169 ÷ (13 × 13) − (−4) − {3 − 17 + 10}]",
    "options": [
      "87",
      "80",
      "107",
      "90"
    ],
    "correct": 3,
    "answer": "90",
    "solution": "169 ÷ 169 = 1\n{3 − 17 + 10} = −4\n[1 + 4 + 4] = 9\n99 − 9 = 90",
    "exam": "CHSL - 5 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 478,
    "question": "If 3c2933k is divisible by both 5 and 11, where c and k are single-digit natural numbers, then c + k = ______.",
    "options": [
      "6",
      "8",
      "5",
      "7"
    ],
    "correct": 0,
    "answer": "6",
    "solution": "Divisible by 5 and k is natural, so k = 5\nAlternate sum from right: 5 − 3 + 3 − 9 + 2 − c + 3 = 1 − c\n1 − c must be a multiple of 11, so c = 1\nc + k = 6",
    "exam": "CHSL - 5 Jul 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 479,
    "question": "Write the smallest digit in the blank space of the number 7_7624 so that the number formed is divisible by 3.",
    "options": [
      "3",
      "2",
      "0",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "Sum of known digits = 7 + 7 + 6 + 2 + 4 = 26\nNext multiple of 3 is 27\nSmallest digit = 1",
    "exam": "CHSL - 5 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 480,
    "question": "The sum of a two-digit number and the number obtained by interchanging its digits is 77. If the difference of the digits is 1, find the number.",
    "options": [
      "34",
      "12",
      "45",
      "67"
    ],
    "correct": 0,
    "answer": "34",
    "solution": "11(a + b) = 77, so a + b = 7\nDigits differ by 1, so they are 3 and 4\nThe number is 34 (or 43); only 34 is an option",
    "exam": "CHSL - 5 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 481,
    "question": "Simplify: (1/2 ÷ 3/4 of 5/6) ÷ (1/2 ÷ 3/4 × 5/6) + (2 + 2 × 2)/(2 ÷ 2 × 2)",
    "options": [
      "4",
      "121/25",
      "75/36",
      "111/25"
    ],
    "correct": 3,
    "answer": "111/25",
    "solution": "3/4 of 5/6 = 5/8, so 1/2 ÷ 5/8 = 4/5\n1/2 ÷ 3/4 × 5/6 = 2/3 × 5/6 = 5/9\n4/5 ÷ 5/9 = 36/25\n(2 + 4)/(1 × 2) = 3\n36/25 + 3 = 111/25",
    "exam": "CHSL - 5 Jul 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 482,
    "question": "Find the value of the given expression.\n[7 + 9 − 2{(3 ÷ 1/3) − 3} + 27 ÷ 3 + (27 ÷ 9 + 3) − 6] + 2",
    "options": [
      "20",
      "19",
      "15",
      "22"
    ],
    "correct": 2,
    "answer": "15",
    "solution": "3 ÷ 1/3 = 9, so {9 − 3} = 6 and 2 × 6 = 12\n27 ÷ 3 = 9, (27 ÷ 9 + 3) = 6\n[7 + 9 − 12 + 9 + 6 − 6] = 13\n13 + 2 = 15",
    "exam": "CHSL - 5 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 483,
    "question": "After the division of a number successively by 2, 3 and 5, the remainders are 1, 2 and 3, respectively. What will be the remainder if 13 divides the same number (if the last quotient is 1)?",
    "options": [
      "2",
      "1",
      "0",
      "3"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "Work backwards: 5 × 1 + 3 = 8\n3 × 8 + 2 = 26\n2 × 26 + 1 = 53\n53 ÷ 13 leaves remainder 1",
    "exam": "CHSL - 5 Jul 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 484,
    "question": "How many factors of 14,400 are divisible by 18 but not by 36?",
    "options": [
      "2",
      "5",
      "4",
      "3"
    ],
    "correct": 3,
    "answer": "3",
    "solution": "14400 = 2⁶ × 3² × 5²\nDivisible by 18 but not 36 → exactly 2¹ and 3²\nPower of 5 can be 0, 1 or 2 → 3 factors",
    "exam": "CHSL - 5 Jul 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 485,
    "question": "Simplify the following expression.\n4 × 7 − 3 {7 × 4 ÷ (6 × 2)}",
    "options": [
      "12",
      "4",
      "19",
      "21"
    ],
    "correct": 3,
    "answer": "21",
    "solution": "Bracket: 7 × 4 ÷ 12 = 28/12 = 7/3\n3 × 7/3 = 7\n28 − 7 = 21",
    "exam": "CHSL - 8 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 486,
    "question": "How many numbers between 10 and 65 are divisible by 2, 3 and 4?",
    "options": [
      "3",
      "9",
      "5",
      "7"
    ],
    "correct": 2,
    "answer": "5",
    "solution": "Divisible by 2, 3 and 4 → divisible by LCM 12\nMultiples: 12, 24, 36, 48, 60 = 5 numbers",
    "exam": "CHSL - 8 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 487,
    "question": "A two-digit number is 12 more than five times the sum of its digits. The number formed by reversing the digits is 9 less than the original number. The number is ________.",
    "options": [
      "78",
      "87",
      "96",
      "69"
    ],
    "correct": 1,
    "answer": "87",
    "solution": "Let the number be 10a + b. Reversal 9 less → a − b = 1\n10a + b = 5(a + b) + 12 → 5a − 4b = 12\nWith b = a − 1: a = 8, b = 7 → 87",
    "exam": "CHSL - 8 Jul 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 488,
    "question": "When an integer n is divided by 5, the remainder is 3. What will be the remainder if 6n is divided by 5?",
    "options": [
      "2",
      "3",
      "0",
      "1"
    ],
    "correct": 1,
    "answer": "3",
    "solution": "6n leaves the same remainder as 6 × 3 = 18 when divided by 5\n18 ÷ 5 leaves remainder 3",
    "exam": "CHSL - 8 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 489,
    "question": "Find the single-digit number, other than 1, that can completely divide the number 17³ + 18³ − 16³ − 15³.",
    "options": [
      "5",
      "7",
      "2",
      "3"
    ],
    "correct": 2,
    "answer": "2",
    "solution": "17³ + 18³ − 16³ − 15³ = 4913 + 5832 − 4096 − 3375 = 3274\n3274 is even but not divisible by 3, 5 or 7\nAnswer: 2",
    "exam": "CHSL - 8 Jul 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 490,
    "question": "Find the value of the following expression.\n420 ÷ [4/9 × (1 + 4/5) × 5] + [5/7 of 21/25 ÷ 3/4 of 2/5]",
    "options": [
      "107",
      "89",
      "127",
      "139"
    ],
    "correct": 0,
    "answer": "107",
    "solution": "4/9 × 9/5 × 5 = 4 → 420 ÷ 4 = 105\n5/7 of 21/25 = 3/5; 3/4 of 2/5 = 3/10 (of is done first)\n3/5 ÷ 3/10 = 2\nTotal = 105 + 2 = 107",
    "exam": "CHSL - 8 Jul 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 491,
    "question": "Solve: (2 × 2 + 2)/(2 ÷ 2 × 2) ÷ [(1/2 ÷ 1/2 of 1/2)/(1/2 + 1/2 of 1/2)]",
    "options": [
      "3 1/8",
      "2 1/8",
      "4 1/8",
      "1 1/8"
    ],
    "correct": 3,
    "answer": "1 1/8",
    "solution": "First part = 6/2 = 3\n1/2 of 1/2 = 1/4 → numerator 1/2 ÷ 1/4 = 2; denominator 1/2 + 1/4 = 3/4\nSecond part = 2 ÷ 3/4 = 8/3\n3 ÷ 8/3 = 9/8 = 1 1/8",
    "exam": "CHSL - 8 Jul 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 492,
    "question": "Simplify the expression 720 + 48 ÷ 8 × 5 − 6 × 3.",
    "options": [
      "112/5",
      "161",
      "242",
      "732"
    ],
    "correct": 3,
    "answer": "732",
    "solution": "48 ÷ 8 × 5 = 30; 6 × 3 = 18\n720 + 30 − 18 = 732",
    "exam": "CHSL - 8 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 493,
    "question": "If 6428A83 is divisible by 9, then the value of A is ______.",
    "options": [
      "3",
      "7",
      "5",
      "6"
    ],
    "correct": 2,
    "answer": "5",
    "solution": "Digit sum = 6+4+2+8+A+8+3 = 31 + A\nNext multiple of 9 is 36, so A = 5",
    "exam": "CHSL - 9 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 494,
    "question": "A natural number n divides 732 and leaves a remainder of 12. How many values of n are possible?",
    "options": [
      "16",
      "18",
      "22",
      "20"
    ],
    "correct": 3,
    "answer": "20",
    "solution": "n divides 732 − 12 = 720 and n > 12.\n720 = 2⁴ × 3² × 5 has 5 × 3 × 2 = 30 divisors.\nDivisors ≤ 12: 1,2,3,4,5,6,8,9,10,12 = 10\nPossible n = 30 − 10 = 20",
    "exam": "CHSL - 9 Jul 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 495,
    "question": "Simplify the following expression.\n469 ÷ [270 ÷ (3/7 × 35) + (19 × 3) − (21/2 − 5/2)]",
    "options": [
      "13",
      "11",
      "7",
      "9"
    ],
    "correct": 2,
    "answer": "7",
    "solution": "3/7 × 35 = 15, so 270 ÷ 15 = 18\n19 × 3 = 57; 21/2 − 5/2 = 8\nBracket = 18 + 57 − 8 = 67\n469 ÷ 67 = 7",
    "exam": "CHSL - 9 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 496,
    "question": "Find the value of the following expression.\n(24 ÷ 3 of 1/6) × (4/5 ÷ 9/8 × 3/5) ÷ (4/7 ÷ 3/14 of 3/14)",
    "options": [
      "288/175",
      "379/179",
      "579/459",
      "363/553"
    ],
    "correct": 0,
    "answer": "288/175",
    "solution": "3 of 1/6 = 1/2, so 24 ÷ 1/2 = 48\n4/5 × 8/9 × 3/5 = 32/75\n3/14 of 3/14 = 9/196, so 4/7 ÷ 9/196 = 112/9\n48 × 32/75 ÷ 112/9 = 512/25 × 9/112 = 288/175",
    "exam": "CHSL - 9 Jul 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 497,
    "question": "Find the value of the given expression.\n(45 + 9) ÷ 2 − 7 × 33 ÷ 7 + {(7 + 18) × 6} + 9 × 8 − 89",
    "options": [
      "127",
      "118",
      "125",
      "112"
    ],
    "correct": 0,
    "answer": "127",
    "solution": "54 ÷ 2 = 27; 7 × 33 ÷ 7 = 33\n(25 × 6) = 150; 9 × 8 = 72\n27 − 33 + 150 + 72 − 89 = 127",
    "exam": "CHSL - 9 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 498,
    "question": "What is the value of (5 + 7 × 5 ÷ 8 of 5 + 3 ÷ 3 × 5) / (6 ÷ 6 of 4 + 9 × 9 ÷ 3 × 2 × 2)?",
    "options": [
      "77/861",
      "97/881",
      "67/859",
      "87/866"
    ],
    "correct": 3,
    "answer": "87/866",
    "solution": "Numerator: 8 of 5 = 40, so 35 ÷ 40 = 7/8; 3 ÷ 3 × 5 = 5 → 5 + 7/8 + 5 = 87/8\nDenominator: 6 of 4 = 24 → 6 ÷ 24 = 1/4; 81 ÷ 3 × 4 = 108 → 433/4\n87/8 × 4/433 = 87/866",
    "exam": "CHSL - 9 Jul 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 499,
    "question": "Simplify the following expression.\n11 1/4 ÷ 3 3/5 × 6 2/3 + 1/6 = ________",
    "options": [
      "19",
      "25",
      "23",
      "21"
    ],
    "correct": 3,
    "answer": "21",
    "solution": "45/4 ÷ 18/5 = 45/4 × 5/18 = 25/8\n25/8 × 20/3 = 125/6\n125/6 + 1/6 = 126/6 = 21",
    "exam": "CHSL - 9 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 500,
    "question": "Simplify:\n[6 − 2{3 − 4(4 ÷ 1/4 − 1) + 2 ÷ 1/3} − 3 × 2]",
    "options": [
      "98",
      "102",
      "92",
      "96"
    ],
    "correct": 1,
    "answer": "102",
    "solution": "4 ÷ 1/4 − 1 = 15, so 4 × 15 = 60\n2 ÷ 1/3 = 6; braces = 3 − 60 + 6 = −51\n6 − 2(−51) − 6 = 6 + 102 − 6 = 102",
    "exam": "CHSL - 9 Jul 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 501,
    "question": "The value of 5 + 24 × 8 ÷ 8 of 8 − 8 ÷ 8 × 4 of 4 is equal to:",
    "options": [
      "8",
      "9",
      "−9",
      "−8"
    ],
    "correct": 3,
    "answer": "−8",
    "solution": "'of' first: 8 of 8 = 64, 4 of 4 = 16\n24 × 8 ÷ 64 = 3; 8 ÷ 8 × 16 = 16\n5 + 3 − 16 = −8",
    "exam": "CHSL Tier II - 18 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 502,
    "question": "A milk vendor has 75 litres of cow milk, 45 litres of toned milk and 30 litres of full cream milk. These should be placed in different trays such that each tray contains the same quantity of milk and two kinds of milk should not be mixed in a tray. What is the least number of trays required to place all the milk?",
    "options": [
      "20",
      "15",
      "10",
      "25"
    ],
    "correct": 2,
    "answer": "10",
    "solution": "Largest equal quantity per tray = HCF(75, 45, 30) = 15 litres\nTrays = 75/15 + 45/15 + 30/15 = 5 + 3 + 2 = 10",
    "exam": "CHSL Tier II - 18 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 503,
    "question": "Three numbers are in the ratio 5 : 7 : 9, and their LCM is 1260. What is the difference between the largest and the smallest number?",
    "options": [
      "20",
      "16",
      "24",
      "32"
    ],
    "correct": 1,
    "answer": "16",
    "solution": "Numbers 5k, 7k, 9k have LCM 315k\n315k = 1260 → k = 4\nDifference = 9k − 5k = 4k = 16",
    "exam": "CHSL Tier II - 18 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 504,
    "question": "Simplify the following expression.\n(4.2 of 2.5 ÷ 3.5) − (3.6 ÷ 2.4 + 2.5 of 3 ÷ 7.5) + (6 − 3 of 2 + 4 of 3 ÷ 6)",
    "options": [
      "4.5",
      "3.5",
      "1.5",
      "2.5"
    ],
    "correct": 3,
    "answer": "2.5",
    "solution": "First bracket: 10.5 ÷ 3.5 = 3\nSecond: 1.5 + 7.5 ÷ 7.5 = 1.5 + 1 = 2.5\nThird: 6 − 6 + 12 ÷ 6 = 2\n3 − 2.5 + 2 = 2.5",
    "exam": "CPO - 28 Jun 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 505,
    "question": "Simplify the given expression.\n[13 ÷ {6 − 6 ÷ (7 − 9) × 8 + 9}] / [5 + 5 × 5 ÷ 5 of 5]",
    "options": [
      "1/18",
      "13",
      "39",
      "1/2"
    ],
    "correct": 0,
    "answer": "1/18",
    "solution": "Numerator: 6 ÷ (−2) = −3; −3 × 8 = −24; 6 + 24 + 9 = 39; 13 ÷ 39 = 1/3\nDenominator: 5 of 5 = 25; 5 + 25 ÷ 25 = 6\nValue = (1/3) ÷ 6 = 1/18",
    "exam": "CPO - 28 Jun 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 506,
    "question": "Find the value of [9 + 3 − 2 × {(4 ÷ 1/4) − 4} + 81 ÷ 9 + 81 ÷ 9 + 3 − 9] + 9.",
    "options": [
      "3",
      "9",
      "6",
      "0"
    ],
    "correct": 1,
    "answer": "9",
    "solution": "4 ÷ 1/4 = 16; 16 − 4 = 12; 2 × 12 = 24\nBracket: 9 + 3 − 24 + 9 + 9 + 3 − 9 = 0\n0 + 9 = 9",
    "exam": "CPO - 28 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 507,
    "question": "If 56 ÷ 4 + p × 3 − 24 ÷ 12 + 4 = 21 ÷ 3 + 3, then the value of p is:",
    "options": [
      "2",
      "1",
      "−1",
      "−2"
    ],
    "correct": 3,
    "answer": "−2",
    "solution": "Left: 14 + 3p − 2 + 4 = 16 + 3p\nRight: 7 + 3 = 10\n3p = −6, so p = −2",
    "exam": "CPO - 28 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 508,
    "question": "Find the value of (3 ÷ 3 × 2 − 6 ÷ 3 + 7)/(5 ÷ 5 × 6 ÷ 6 + 3 + 3).",
    "options": [
      "1",
      "6/7",
      "8/7",
      "2"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "Numerator: 1 × 2 − 2 + 7 = 7\nDenominator: 1 × 6 ÷ 6 + 3 + 3 = 7\nValue = 7/7 = 1",
    "exam": "CPO - 28 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 509,
    "question": "Simplify the following.\n2{3 + 3(1/4 ÷ 15/20 + 2) − 18 × 1/3} / 2(4 + 20 ÷ 4)",
    "options": [
      "7/18",
      "11/18",
      "4/9",
      "5/9"
    ],
    "correct": 2,
    "answer": "4/9",
    "solution": "1/4 ÷ 15/20 = 1/3; 1/3 + 2 = 7/3; 3 × 7/3 = 7\nNumerator: 2(3 + 7 − 6) = 8\nDenominator: 2(4 + 5) = 18\nValue = 8/18 = 4/9",
    "exam": "CPO - 28 Jun 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 510,
    "question": "The value of 72 ÷ 8 − 210 ÷ 15 − 5 + 2 × 5 is:",
    "options": [
      "3",
      "0",
      "1",
      "2"
    ],
    "correct": 1,
    "answer": "0",
    "solution": "9 − 14 − 5 + 10 = 0",
    "exam": "CPO - 28 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 511,
    "question": "Simplify.\n22.0625 − [15 + 0.25 × (4.78 − 1.5 × 3.02)]",
    "options": [
      "7.1",
      "7.3",
      "7.2",
      "7.0"
    ],
    "correct": 3,
    "answer": "7.0",
    "solution": "1.5 × 3.02 = 4.53; 4.78 − 4.53 = 0.25\n0.25 × 0.25 = 0.0625; 15 + 0.0625 = 15.0625\n22.0625 − 15.0625 = 7.0",
    "exam": "CPO - 28 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 512,
    "question": "Simplify 13.5 − [5 + 0.5 × (9 − 3 × 2)]",
    "options": [
      "5",
      "7",
      "6",
      "8"
    ],
    "correct": 1,
    "answer": "7",
    "solution": "9 − 6 = 3; 0.5 × 3 = 1.5\n5 + 1.5 = 6.5\n13.5 − 6.5 = 7",
    "exam": "CPO - 28 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 513,
    "question": "Simplify the following.\n72 ÷ 8 × 4 + 40 − 35 ÷ 5 + 15",
    "options": [
      "24",
      "84",
      "9",
      "48"
    ],
    "correct": 1,
    "answer": "84",
    "solution": "72 ÷ 8 × 4 = 36\n35 ÷ 5 = 7\n36 + 40 − 7 + 15 = 84",
    "exam": "CPO - 29 Jun 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 514,
    "question": "The value of (2 1/2 + 1 3/4 − 1/6) × 16 ÷ 49 is:",
    "options": [
      "4/7",
      "3/9",
      "1 1/3",
      "2 3/4"
    ],
    "correct": 2,
    "answer": "1 1/3",
    "solution": "2 1/2 + 1 3/4 − 1/6 = 30/12 + 21/12 − 2/12 = 49/12\n49/12 × 16 = 196/3\n196/3 ÷ 49 = 4/3 = 1 1/3",
    "exam": "CPO - 29 Jun 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 515,
    "question": "Simplify the given expression.\n[(2 1/7 + 6 1/7) ÷ 9/7] / [1 1/9 ÷ {7/9 + (4/9 ÷ 4/3)}]",
    "options": [
      "56/9",
      "55/9",
      "58/9",
      "53/9"
    ],
    "correct": 2,
    "answer": "58/9",
    "solution": "Numerator: 58/7 ÷ 9/7 = 58/9\n4/9 ÷ 4/3 = 1/3; 7/9 + 1/3 = 10/9\nDenominator: 10/9 ÷ 10/9 = 1\nValue = 58/9",
    "exam": "CPO - 29 Jun 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 516,
    "question": "Simplify:\n[(7 1/4)² − (5 4/5)²] ÷ 5 4/5 × 16/9",
    "options": [
      "9.3",
      "7.4",
      "5.8",
      "3.1"
    ],
    "correct": 2,
    "answer": "5.8",
    "solution": "7.25² − 5.8² = (7.25 + 5.8)(7.25 − 5.8) = 13.05 × 1.45 = 18.9225\n18.9225 ÷ 5.8 = 3.2625\n3.2625 × 16/9 = 5.8",
    "exam": "CPO - 29 Jun 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 517,
    "question": "If m × 7 + 4 − 6 ÷ 3 − 7 + 45 ÷ 5 × 4 + 49 = 87, then the value of m is:",
    "options": [
      "0",
      "14",
      "1",
      "7"
    ],
    "correct": 2,
    "answer": "1",
    "solution": "7m + 4 − 2 − 7 + 36 + 49 = 87\n7m + 80 = 87\nm = 1",
    "exam": "CPO - 29 Jun 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 518,
    "question": "Find the value of the following expression.\n2 × 8 ÷ 4 − 5 of 3 + 6 ÷ 3 × 2 − 6 of 3 + 5",
    "options": [
      "−20",
      "20",
      "−15",
      "15"
    ],
    "correct": 0,
    "answer": "−20",
    "solution": "'of' first: 5 of 3 = 15, 6 of 3 = 18\n2 × 8 ÷ 4 = 4; 6 ÷ 3 × 2 = 4\n4 − 15 + 4 − 18 + 5 = −20",
    "exam": "CPO - 29 Jun 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 519,
    "question": "Simplify the given expression.\n4 × 5 ÷ 4 of 5 × 4 ÷ (6 + 6 × 6 ÷ 6 of 6 − 6 ÷ 6 × 6)",
    "options": [
      "12",
      "4",
      "2",
      "20"
    ],
    "correct": 1,
    "answer": "4",
    "solution": "Bracket: 6 of 6 = 36; 6 × 6 ÷ 36 = 1; 6 ÷ 6 × 6 = 6; 6 + 1 − 6 = 1\nOutside: 4 of 5 = 20; 4 × 5 ÷ 20 × 4 = 4\n4 ÷ 1 = 4",
    "exam": "CPO - 29 Jun 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 520,
    "question": "Simplify the given expression.\n(7.2 × 4.1 ÷ 12.3 + 22.5 of 1/25 − 1/10)",
    "options": [
      "4.9",
      "9.6",
      "7.4",
      "3.2"
    ],
    "correct": 3,
    "answer": "3.2",
    "solution": "7.2 × 4.1 = 29.52; 29.52 ÷ 12.3 = 2.4\n22.5 of 1/25 = 0.9\n2.4 + 0.9 − 0.1 = 3.2",
    "exam": "CPO - 29 Jun 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 521,
    "question": "Simplify (3/4 + 5/4) × (9/5 − 4/5) ÷ (3/2 + 1/2).",
    "options": [
      "1",
      "−1",
      "2",
      "−2"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "3/4 + 5/4 = 2; 9/5 − 4/5 = 1; 3/2 + 1/2 = 2\n2 × 1 ÷ 2 = 1",
    "exam": "CPO - 29 Jun 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 522,
    "question": "The value of 1/2² + 1/2³ ÷ (1/2 + 1/2 ÷ 1) + 3 1/3 ÷ 5/2 × 3/4 ÷ 6 2/3 × 7/6 is:",
    "options": [
      "7/40",
      "21/20",
      "11/20",
      "11/30"
    ],
    "correct": 2,
    "answer": "11/20",
    "solution": "Bracket: 1/2 + 1/2 = 1, so 1/8 ÷ 1 = 1/8\n10/3 ÷ 5/2 = 4/3; × 3/4 = 1; ÷ 20/3 = 3/20; × 7/6 = 7/40\nSum = 1/4 + 1/8 + 7/40 = 10/40 + 5/40 + 7/40 = 11/20",
    "exam": "CPO - 29 Jun 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 523,
    "question": "Simplify the given expression.\n12.3 − [7 + 0.8 of (5.6 − 3.8 × 1.03)]",
    "options": [
      "1.2368",
      "7.8539",
      "5.2314",
      "3.9512"
    ],
    "correct": 3,
    "answer": "3.9512",
    "solution": "3.8 × 1.03 = 3.914; 5.6 − 3.914 = 1.686\n0.8 of 1.686 = 1.3488\n12.3 − 8.3488 = 3.9512",
    "exam": "CPO - 29 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 524,
    "question": "If x + 1/(1 + 1/(3 + 1/2)) = 1, then the value of x is equal to:",
    "options": [
      "2/9",
      "1/7",
      "7/9",
      "3/7"
    ],
    "correct": 0,
    "answer": "2/9",
    "solution": "3 + 1/2 = 7/2; 1/(7/2) = 2/7\n1 + 2/7 = 9/7; 1/(9/7) = 7/9\nx = 1 − 7/9 = 2/9",
    "exam": "CPO - 29 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 525,
    "question": "The value of (7 + 8 × 8 ÷ 8 of 8 + 8 ÷ 8 × 5)/(4 ÷ 4 of 4 + 4 × 4 ÷ 4 − 4 ÷ 4) is:",
    "options": [
      "4",
      "3",
      "2",
      "1"
    ],
    "correct": 0,
    "answer": "4",
    "solution": "Numerator: 8 of 8 = 64; 7 + 64 ÷ 64 + 1 × 5 = 7 + 1 + 5 = 13\nDenominator: 4 of 4 = 16; 4 ÷ 16 + 4 − 1 = 3.25\n13 ÷ 3.25 = 4",
    "exam": "CPO - 29 Jun 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 526,
    "question": "The value of (12 + 18) ÷ 2 − 11 + 16 × 4 − 28 + 13(−18 + 15) is:",
    "options": [
      "3",
      "0",
      "1",
      "2"
    ],
    "correct": 2,
    "answer": "1",
    "solution": "30 ÷ 2 = 15; 16 × 4 = 64; 13 × (−3) = −39\n15 − 11 + 64 − 28 − 39 = 1",
    "exam": "CPO - 29 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 527,
    "question": "Simplify 63 − [15 + {17 − (9 − 7 + 1)}].",
    "options": [
      "44",
      "40",
      "34",
      "30"
    ],
    "correct": 2,
    "answer": "34",
    "solution": "9 − 7 + 1 = 3; 17 − 3 = 14\n15 + 14 = 29\n63 − 29 = 34",
    "exam": "CPO - 29 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 528,
    "question": "Simplify:\n27 ÷ 4 of 6 × [16 ÷ 8 × (12 − 8)] − (14 ÷ 7 × 28)",
    "options": [
      "62",
      "−51",
      "−47",
      "27"
    ],
    "correct": 2,
    "answer": "−47",
    "solution": "4 of 6 = 24; 27 ÷ 24 = 1.125\n[16 ÷ 8 × 4] = 8; 1.125 × 8 = 9\n14 ÷ 7 × 28 = 56\n9 − 56 = −47",
    "exam": "CPO - 29 Jun 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 529,
    "question": "The value of 264 ÷ 8 − 1 − 32 × 2 + 80 ÷ 5 × 40 ÷ 20 is:",
    "options": [
      "0",
      "1",
      "3",
      "2"
    ],
    "correct": 0,
    "answer": "0",
    "solution": "264 ÷ 8 = 33; 32 × 2 = 64\n80 ÷ 5 × 40 ÷ 20 = 16 × 40 ÷ 20 = 32\n33 − 1 − 64 + 32 = 0",
    "exam": "CPO - 29 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 530,
    "question": "The value of [61 + 2/5 × 75 ÷ 6 − (3 × 6 ÷ 1/3) × 1/6] ÷ [5 + 2/3 × (58 − 37)] is:",
    "options": [
      "3",
      "11",
      "19",
      "57"
    ],
    "correct": 0,
    "answer": "3",
    "solution": "2/5 × 75 ÷ 6 = 30 ÷ 6 = 5\n3 × 6 ÷ 1/3 = 54, and 54 × 1/6 = 9\nNumerator = 61 + 5 − 9 = 57\nDenominator = 5 + 2/3 × 21 = 19\n57 ÷ 19 = 3",
    "exam": "CPO - 29 Jun 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 531,
    "question": "Simplify the given expression.\n(53 − 2/7 of 63 − 9) / (72 − 2/5 of (96 − 31))",
    "options": [
      "13/23",
      "7/23",
      "11/23",
      "26/23"
    ],
    "correct": 0,
    "answer": "13/23",
    "solution": "Numerator = 53 − 18 − 9 = 26\nDenominator = 72 − 2/5 × 65 = 72 − 26 = 46\n26/46 = 13/23",
    "exam": "CPO - 29 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 532,
    "question": "Simplify the following expression. 3 1/7 ÷ 1 4/7 + 3 of 2 2/3 + 2.5 × 2.4 ÷ 3 1/3 − 4 of 3",
    "options": [
      "−4/5",
      "−3/5",
      "−1/5",
      "−2/5"
    ],
    "correct": 2,
    "answer": "−1/5",
    "solution": "3 of 8/3 = 8 and 4 of 3 = 12 (\"of\" first)\n22/7 ÷ 11/7 = 2\n2.5 × 2.4 ÷ 10/3 = 6 × 3/10 = 1.8\n2 + 8 + 1.8 − 12 = −0.2 = −1/5",
    "exam": "CPO - 29 Jun 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 533,
    "question": "Simplify: 8.16 × 5.35 + 17.9 − 19.5 of 1/15 + 1/5",
    "options": [
      "60.456",
      "70.225",
      "57.426",
      "65.234"
    ],
    "correct": 0,
    "answer": "60.456",
    "solution": "8.16 × 5.35 = 43.656\n19.5 of 1/15 = 1.3\n43.656 + 17.9 − 1.3 + 0.2 = 60.456",
    "exam": "CPO - 29 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 534,
    "question": "Simplify 45 ÷ 5 × 5 + 10 − 5.",
    "options": [
      "60",
      "30",
      "50",
      "40"
    ],
    "correct": 2,
    "answer": "50",
    "solution": "45 ÷ 5 = 9, 9 × 5 = 45\n45 + 10 − 5 = 50",
    "exam": "CPO - 29 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 535,
    "question": "Simplify 250 + [100 − {50 − (30 + 15)}].",
    "options": [
      "280",
      "255",
      "360",
      "345"
    ],
    "correct": 3,
    "answer": "345",
    "solution": "30 + 15 = 45, 50 − 45 = 5\n100 − 5 = 95\n250 + 95 = 345",
    "exam": "CPO - 29 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 536,
    "question": "Simplify the given expression.\n55 1/3 ÷ [3 1/5 + {2 1/2 − (2 1/3 + 3/5)}]",
    "options": [
      "25",
      "15",
      "20",
      "35"
    ],
    "correct": 2,
    "answer": "20",
    "solution": "2 1/3 + 3/5 = 44/15\n5/2 − 44/15 = −13/30\n16/5 − 13/30 = 83/30\n166/3 ÷ 83/30 = 166/3 × 30/83 = 20",
    "exam": "CPO - 29 Jun 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 537,
    "question": "The value of 15 − 16 ÷ [4 + (5 + 7) ÷ 3] is equal to:",
    "options": [
      "11",
      "18",
      "17",
      "13"
    ],
    "correct": 3,
    "answer": "13",
    "solution": "(5 + 7) ÷ 3 = 4, so bracket = 4 + 4 = 8\n16 ÷ 8 = 2\n15 − 2 = 13",
    "exam": "CPO - 29 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 538,
    "question": "Find the value of [16 ÷ 2 − 7 × 15 ÷ 3 + {(1 + 4) × 5} + 4 × 3 − 10].",
    "options": [
      "2",
      "0",
      "4",
      "−2"
    ],
    "correct": 1,
    "answer": "0",
    "solution": "16 ÷ 2 = 8, 7 × 15 ÷ 3 = 35, (1 + 4) × 5 = 25, 4 × 3 = 12\n8 − 35 + 25 + 12 − 10 = 0",
    "exam": "CPO - 29 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 539,
    "question": "What is the value of 404 ÷ 2 − 1008 ÷ 4 + 5 × 5?",
    "options": [
      "−25",
      "−15",
      "−18",
      "−22"
    ],
    "correct": 0,
    "answer": "−25",
    "solution": "404 ÷ 2 = 202, 1008 ÷ 4 = 252, 5 × 5 = 25\n202 − 252 + 25 = −25",
    "exam": "GD Con - 24 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 540,
    "question": "Find the HCF of 84, 126, and 168.",
    "options": [
      "44",
      "49",
      "40",
      "42"
    ],
    "correct": 3,
    "answer": "42",
    "solution": "84 = 2² × 3 × 7, 126 = 2 × 3² × 7, 168 = 2³ × 3 × 7\nHCF = 2 × 3 × 7 = 42",
    "exam": "GD Con - 24 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 541,
    "question": "Which of the following numbers is divisible by 4?",
    "options": [
      "1734",
      "2342",
      "4348",
      "1570"
    ],
    "correct": 2,
    "answer": "4348",
    "solution": "A number is divisible by 4 if its last two digits are.\n34, 42, 70 are not; 48 = 4 × 12.\nSo 4348.",
    "exam": "GD Con - 24 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 542,
    "question": "The Least Common Multiple of two prime numbers x and y, (x < y) is 141. Then what is the value of (y − 5x)?",
    "options": [
      "32",
      "30",
      "38",
      "40"
    ],
    "correct": 0,
    "answer": "32",
    "solution": "141 = 3 × 47, so x = 3, y = 47\ny − 5x = 47 − 15 = 32",
    "exam": "GD Con - 24 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 543,
    "question": "What is the value of 3[4 + 2{42 − 4(9 − 1)}]?",
    "options": [
      "81",
      "48",
      "72",
      "69"
    ],
    "correct": 2,
    "answer": "72",
    "solution": "9 − 1 = 8, 4 × 8 = 32\n42 − 32 = 10, 2 × 10 = 20\n3[4 + 20] = 3 × 24 = 72",
    "exam": "GD Con - 24 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 544,
    "question": "What is the value of 1100 ÷ 5 + 420 ÷ 2 + 550 ÷ 5?",
    "options": [
      "460",
      "510",
      "540",
      "500"
    ],
    "correct": 2,
    "answer": "540",
    "solution": "220 + 210 + 110 = 540",
    "exam": "GD Con - 24 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 545,
    "question": "Which among the following is divisible by 4, 7 and 23?",
    "options": [
      "6245",
      "6490",
      "6457",
      "6440"
    ],
    "correct": 3,
    "answer": "6440",
    "solution": "The number must be a multiple of 4 × 7 × 23 = 644.\n6440 = 644 × 10, the others are not multiples.",
    "exam": "GD Con - 24 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 546,
    "question": "What is the value of 520 ÷ 10 + 25 × 7 − 62 × 3?",
    "options": [
      "45",
      "41",
      "47",
      "49"
    ],
    "correct": 1,
    "answer": "41",
    "solution": "52 + 175 − 186 = 41",
    "exam": "GD Con - 24 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 547,
    "question": "What is the Least Common Multiple of 120, 240 and 480?",
    "options": [
      "480",
      "1800",
      "960",
      "240"
    ],
    "correct": 0,
    "answer": "480",
    "solution": "480 is a multiple of both 120 and 240.\nLCM = 480",
    "exam": "GD Con - 24 Feb 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 548,
    "question": "What is the value of 2/(1×3) + 2/(3×5) + 2/(5×7) + ... + 2/(45×47)?",
    "options": [
      "46/47",
      "47/48",
      "49/50",
      "45/46"
    ],
    "correct": 0,
    "answer": "46/47",
    "solution": "Each term 2/(k(k + 2)) = 1/k − 1/(k + 2)\nThe sum telescopes to 1 − 1/47\n= 46/47",
    "exam": "GD Con - 24 Feb 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 549,
    "question": "Find the HCF of 27/50, 9/20, 6/25.",
    "options": [
      "68/7",
      "47/5",
      "56/5",
      "3/100"
    ],
    "correct": 3,
    "answer": "3/100",
    "solution": "HCF of fractions = HCF of numerators ÷ LCM of denominators\nHCF(27, 9, 6) = 3, LCM(50, 20, 25) = 100\nHCF = 3/100",
    "exam": "GD Con - 24 Feb 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 550,
    "question": "Find the greatest number which on dividing 60 and 90 leaves remainders 2 and 3 respectively.",
    "options": [
      "17",
      "29",
      "19",
      "23"
    ],
    "correct": 1,
    "answer": "29",
    "solution": "Required number divides 60 − 2 = 58 and 90 − 3 = 87.\nHCF(58, 87) = 29",
    "exam": "GD Con - 24 Feb 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 551,
    "question": "What is the value of 625/125 of 45/225 + 256/64 ÷ 56/196?",
    "options": [
      "15",
      "14",
      "16",
      "17"
    ],
    "correct": 0,
    "answer": "15",
    "solution": "625/125 = 5, and 5 of 45/225 = 5 × 1/5 = 1\n256/64 = 4, and 4 ÷ 56/196 = 4 × 196/56 = 14\nTotal = 1 + 14 = 15",
    "exam": "GD Con - 24 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 552,
    "question": "Simplify: 30 ÷ (2 × 3) + 2.",
    "options": [
      "6",
      "4",
      "8",
      "7"
    ],
    "correct": 3,
    "answer": "7",
    "solution": "Bracket first: 2 × 3 = 6\n30 ÷ 6 = 5\n5 + 2 = 7",
    "exam": "GD Con - 24 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 553,
    "question": "An electric wire of 60 meters is cut into equal segments of 5 meters each. Calculate the number of segments.",
    "options": [
      "8",
      "10",
      "12",
      "6"
    ],
    "correct": 2,
    "answer": "12",
    "solution": "Number of segments = 60 ÷ 5 = 12",
    "exam": "GD Con - 24 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 554,
    "question": "What is the value of 25 × 4 − 22 ÷ 11 × 7 + 4 × 3?",
    "options": [
      "98",
      "88",
      "92",
      "96"
    ],
    "correct": 0,
    "answer": "98",
    "solution": "25 × 4 = 100\n22 ÷ 11 × 7 = 2 × 7 = 14\n4 × 3 = 12\n100 − 14 + 12 = 98",
    "exam": "GD Con - 24 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 555,
    "question": "The HCF of two numbers is 47 and their sum is 188. Find the numbers.",
    "options": [
      "141 and 138",
      "215 and 211",
      "47 and 141",
      "47 and 51"
    ],
    "correct": 2,
    "answer": "47 and 141",
    "solution": "Numbers are 47a and 47b with a, b co-prime\n47(a + b) = 188 → a + b = 4 → a = 1, b = 3\nNumbers = 47 and 141",
    "exam": "GD Con - 26 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 556,
    "question": "The LCM of three different numbers is 120. Which of the following cannot be their HCF?",
    "options": [
      "15",
      "16",
      "20",
      "40"
    ],
    "correct": 1,
    "answer": "16",
    "solution": "The HCF must always divide the LCM\n120 ÷ 16 = 7.5, not a whole number\nSo 16 cannot be the HCF",
    "exam": "GD Con - 26 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 557,
    "question": "Find the LCM of 18, 24 and 36.",
    "options": [
      "64",
      "72",
      "36",
      "24"
    ],
    "correct": 1,
    "answer": "72",
    "solution": "18 = 2 × 3², 24 = 2³ × 3, 36 = 2² × 3²\nLCM = 2³ × 3² = 72",
    "exam": "GD Con - 26 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 558,
    "question": "What is the value of 750 − 350 ÷ 7 + 43 × 5?",
    "options": [
      "795",
      "935",
      "812",
      "915"
    ],
    "correct": 3,
    "answer": "915",
    "solution": "350 ÷ 7 = 50; 43 × 5 = 215\n750 − 50 + 215 = 915",
    "exam": "GD Con - 26 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 559,
    "question": "What is the value of [21 + 14 − 7 × (91 ÷ 7 − 12) + 42]?",
    "options": [
      "80",
      "50",
      "70",
      "60"
    ],
    "correct": 2,
    "answer": "70",
    "solution": "Inside the bracket: 91 ÷ 7 − 12 = 13 − 12 = 1\n7 × 1 = 7\n21 + 14 − 7 + 42 = 70",
    "exam": "GD Con - 26 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 560,
    "question": "What is the value of 0.4̄ + 0.2̄ (bar denotes a recurring digit)?",
    "options": [
      "7/8",
      "6/7",
      "2/3",
      "8/9"
    ],
    "correct": 2,
    "answer": "2/3",
    "solution": "0.444... = 4/9 and 0.222... = 2/9\nSum = 6/9 = 2/3",
    "exam": "GD Con - 26 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 561,
    "question": "What is the value of [0.25 × (0.25 ÷ 0.25)] / [(0.25 × 0.25) × 0.25]?",
    "options": [
      "4",
      "0.4",
      "16",
      "1.6"
    ],
    "correct": 2,
    "answer": "16",
    "solution": "Numerator = 0.25 × 1 = 0.25\nDenominator = 0.25³\nValue = 1/0.25² = 1/0.0625 = 16",
    "exam": "GD Con - 26 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 562,
    "question": "Find the HCF of 31 and 73.",
    "options": [
      "3",
      "1",
      "7",
      "11"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "31 and 73 are both prime numbers\nSo their HCF = 1",
    "exam": "GD Con - 26 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 563,
    "question": "What is the value of 810 ÷ 5 − 25 × 13 + 2 × 12?",
    "options": [
      "−139",
      "−47",
      "−39",
      "−147"
    ],
    "correct": 0,
    "answer": "−139",
    "solution": "810 ÷ 5 = 162\n25 × 13 = 325; 2 × 12 = 24\n162 − 325 + 24 = −139",
    "exam": "GD Con - 26 Feb 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 564,
    "question": "Three numbers are in the ratio 3 : 9 : 11 and their HCF is 29. Find the numbers.",
    "options": [
      "84, 240, and 300",
      "58, 88, and 319",
      "144, 261, and 320",
      "87, 261, and 319"
    ],
    "correct": 3,
    "answer": "87, 261, and 319",
    "solution": "3, 9 and 11 have HCF 1, so the numbers are 29 × 3, 29 × 9, 29 × 11\n= 87, 261 and 319",
    "exam": "GD Con - 26 Feb 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 565,
    "question": "Find the value of 1573 ÷ 13 {(12 − 6) + (48 − 53)}",
    "options": [
      "155",
      "130",
      "121",
      "153"
    ],
    "correct": 2,
    "answer": "121",
    "solution": "Brackets: (12 − 6) + (48 − 53) = 6 − 5 = 1\n1573 ÷ 13 = 121\n121 × 1 = 121",
    "exam": "GD Con - 26 Feb 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 566,
    "question": "What is the value of 143 × 13 ÷ 11 + 156 ÷ 13 × 12 − 210 × 15 ÷ 14?",
    "options": [
      "78",
      "178",
      "88",
      "168"
    ],
    "correct": 2,
    "answer": "88",
    "solution": "143 × 13 ÷ 11 = 13 × 13 = 169\n156 ÷ 13 × 12 = 12 × 12 = 144\n210 × 15 ÷ 14 = 15 × 15 = 225\n169 + 144 − 225 = 88",
    "exam": "GD Con - 26 Feb 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 567,
    "question": "What is the value of 14 × 8 + 42 × 9 − 111 ÷ 3?",
    "options": [
      "433",
      "463",
      "443",
      "453"
    ],
    "correct": 3,
    "answer": "453",
    "solution": "14 × 8 = 112; 42 × 9 = 378; 111 ÷ 3 = 37\n112 + 378 − 37 = 453",
    "exam": "GD Con - 26 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 568,
    "question": "What is the value of 81/13 ÷ (176/16 − 98/49) × 2197/169?",
    "options": [
      "9",
      "81",
      "117",
      "13"
    ],
    "correct": 0,
    "answer": "9",
    "solution": "Bracket: 176/16 − 98/49 = 11 − 2 = 9\n2197/169 = 13\n81/13 ÷ 9 × 13 = 9/13 × 13 = 9",
    "exam": "GD Con - 26 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 569,
    "question": "Find the value of 15 − (2 × 4) + 7.",
    "options": [
      "14",
      "17",
      "-6",
      "-10"
    ],
    "correct": 0,
    "answer": "14",
    "solution": "Bracket first: 2 × 4 = 8\n15 − 8 + 7 = 14",
    "exam": "GD Con - 26 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 570,
    "question": "Rensan has three pieces of wood of lengths 91 m, 112 m and 49 m. He wants to cut them into planks of equal length. What is the maximum length (in m) of each plank?",
    "options": [
      "3",
      "19",
      "7",
      "21"
    ],
    "correct": 2,
    "answer": "7",
    "solution": "Maximum equal length = HCF of 91, 112 and 49\n91 = 7 × 13, 112 = 7 × 16, 49 = 7 × 7\nHCF = 7 m",
    "exam": "GD Con - 26 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 571,
    "question": "What is the value of 8500 ÷ 5 + 24 × 6 − 122 × 3?",
    "options": [
      "1214",
      "1178",
      "1532",
      "1478"
    ],
    "correct": 3,
    "answer": "1478",
    "solution": "8500 ÷ 5 = 1700\n24 × 6 = 144; 122 × 3 = 366\n1700 + 144 − 366 = 1478",
    "exam": "GD Con - 27 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 572,
    "question": "What is the value of 22 ÷ (9 − 1 + 7 × 2) + 24 of 9?",
    "options": [
      "215",
      "216",
      "217",
      "218"
    ],
    "correct": 2,
    "answer": "217",
    "solution": "Bracket: 9 − 1 + 14 = 22\n24 of 9 = 216\n22 ÷ 22 + 216 = 1 + 216 = 217",
    "exam": "GD Con - 27 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 573,
    "question": "What is the value of 897 ÷ 13 + 15 × 15 − 27?",
    "options": [
      "275",
      "272",
      "271",
      "267"
    ],
    "correct": 3,
    "answer": "267",
    "solution": "897 ÷ 13 = 69\n15 × 15 = 225\n69 + 225 − 27 = 267",
    "exam": "GD Con - 27 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 574,
    "question": "What is the value of 100 × 10 − 100 + 3000 ÷ (100 × 10)?",
    "options": [
      "970",
      "1003",
      "903",
      "1030"
    ],
    "correct": 2,
    "answer": "903",
    "solution": "100 × 10 = 1000\n3000 ÷ 1000 = 3\n1000 − 100 + 3 = 903",
    "exam": "GD Con - 27 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 575,
    "question": "What is the value of 9 of 21 × (3 + 4)?",
    "options": [
      "1763",
      "1533",
      "1323",
      "1423"
    ],
    "correct": 2,
    "answer": "1323",
    "solution": "Bracket first: 3 + 4 = 7\n'of' means multiply: 9 × 21 = 189\n189 × 7 = 1323",
    "exam": "GD Con - 27 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 576,
    "question": "Find the LCM of 1.2, 1.8, 2, 2.5.",
    "options": [
      "120",
      "30",
      "90",
      "25"
    ],
    "correct": 2,
    "answer": "90",
    "solution": "Write as 12/10, 18/10, 20/10, 25/10\nLCM of 12, 18, 20, 25 = 900\nLCM = 900 ÷ 10 = 90",
    "exam": "GD Con - 27 Feb 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 577,
    "question": "What is the value of 444 ÷ 2 + 41 × 8 − 26 × 3?",
    "options": [
      "472",
      "452",
      "462",
      "482"
    ],
    "correct": 0,
    "answer": "472",
    "solution": "444 ÷ 2 = 222\n41 × 8 = 328; 26 × 3 = 78\n222 + 328 − 78 = 472",
    "exam": "GD Con - 27 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 578,
    "question": "If the number 34564A is divisible by 11, then what is the value of A?",
    "options": [
      "2",
      "3",
      "7",
      "6"
    ],
    "correct": 0,
    "answer": "2",
    "solution": "Alternate sum from the right: A − 4 + 6 − 5 + 4 − 3 = A − 2\nFor divisibility by 11, A − 2 = 0\nA = 2",
    "exam": "GD Con - 27 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 579,
    "question": "Simplify 18 ÷ (3 + 5) − 2.",
    "options": [
      "1.9",
      "3.5",
      "0.25",
      "4"
    ],
    "correct": 2,
    "answer": "0.25",
    "solution": "Bracket first: 3 + 5 = 8\n18 ÷ 8 = 2.25\n2.25 − 2 = 0.25",
    "exam": "GD Con - 27 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 580,
    "question": "The product of two numbers is 3375, and their HCF is 15. Find their LCM.",
    "options": [
      "215",
      "220",
      "250",
      "225"
    ],
    "correct": 3,
    "answer": "225",
    "solution": "Product = HCF × LCM\nLCM = 3375 ÷ 15 = 225",
    "exam": "GD Con - 27 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 581,
    "question": "The LCM of 6 and 29 is X, and the HCF of 6 and 29 is Y. What is the value of (X + 4Y)?",
    "options": [
      "178",
      "190",
      "244",
      "180"
    ],
    "correct": 0,
    "answer": "178",
    "solution": "6 and 29 are co-prime, so Y = 1\nX = 6 × 29 = 174\nX + 4Y = 174 + 4 = 178",
    "exam": "GD Con - 27 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 582,
    "question": "Find the value: 14 ÷ (2 × 2) + 5",
    "options": [
      "7.4",
      "5.8",
      "6.3",
      "8.5"
    ],
    "correct": 3,
    "answer": "8.5",
    "solution": "Bracket first: 2 × 2 = 4\n14 ÷ 4 = 3.5\n3.5 + 5 = 8.5",
    "exam": "GD Con - 27 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 583,
    "question": "Find the HCF of 10, 35 and 55.",
    "options": [
      "10",
      "15",
      "25",
      "5"
    ],
    "correct": 3,
    "answer": "5",
    "solution": "10 = 2 × 5, 35 = 5 × 7, 55 = 5 × 11\nOnly common factor is 5\nHCF = 5",
    "exam": "MTS - 11 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 584,
    "question": "A, B and C start running around a circular track and complete one round in 16, 20 and 28 seconds, respectively. In how much time will they meet again at the starting point?",
    "options": [
      "310 seconds",
      "220 seconds",
      "510 seconds",
      "560 seconds"
    ],
    "correct": 3,
    "answer": "560 seconds",
    "solution": "They meet after LCM(16, 20, 28)\n16 = 2⁴, 20 = 2² × 5, 28 = 2² × 7\nLCM = 16 × 5 × 7 = 560 seconds",
    "exam": "MTS - 11 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 585,
    "question": "The HCF of 204 and 1547 is:",
    "options": [
      "19",
      "18",
      "15",
      "17"
    ],
    "correct": 3,
    "answer": "17",
    "solution": "204 = 2² × 3 × 17\n1547 = 7 × 13 × 17\nHCF = 17",
    "exam": "MTS - 11 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 586,
    "question": "The sum of three consecutive odd numbers is 58 more than the average of these numbers. Find the largest number.",
    "options": [
      "33",
      "37",
      "27",
      "31"
    ],
    "correct": 3,
    "answer": "31",
    "solution": "Let the numbers be x, x+2, x+4. Sum = 3x + 6, average = x + 2.\n3x + 6 = x + 2 + 58 → 2x = 54 → x = 27.\nLargest = 27 + 4 = 31.",
    "exam": "MTS - 11 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 587,
    "question": "The greatest number which exactly divides the numbers 38, 95 and 171 is:",
    "options": [
      "19",
      "13",
      "21",
      "9"
    ],
    "correct": 0,
    "answer": "19",
    "solution": "38 = 2 × 19, 95 = 5 × 19, 171 = 9 × 19.\nHCF = 19.",
    "exam": "MTS - 11 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 588,
    "question": "The LCM of 2/3, 5/6, 5/12 and 7/18 is:",
    "options": [
      "45/7",
      "50/3",
      "80/11",
      "70/3"
    ],
    "correct": 3,
    "answer": "70/3",
    "solution": "LCM of fractions = LCM of numerators ÷ HCF of denominators.\nLCM(2, 5, 5, 7) = 70; HCF(3, 6, 12, 18) = 3.\nLCM = 70/3.",
    "exam": "MTS - 12 Nov 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 589,
    "question": "The HCF of 28, 35 and 42 is:",
    "options": [
      "11",
      "3",
      "5",
      "7"
    ],
    "correct": 3,
    "answer": "7",
    "solution": "28 = 4 × 7, 35 = 5 × 7, 42 = 6 × 7.\nHCF = 7.",
    "exam": "MTS - 12 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 590,
    "question": "Using the factor method of HCF, which of the following is the HCF of 160 and 256?",
    "options": [
      "16",
      "40",
      "64",
      "32"
    ],
    "correct": 3,
    "answer": "32",
    "solution": "160 = 2⁵ × 5 and 256 = 2⁸.\nCommon factor = 2⁵ = 32.",
    "exam": "MTS - 12 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 591,
    "question": "What is the mean proportional between (6 − 2√2) and (9 + 3√2)?",
    "options": [
      "√42",
      "√52",
      "√54",
      "√66"
    ],
    "correct": 0,
    "answer": "√42",
    "solution": "Mean proportional = √[(6 − 2√2)(9 + 3√2)].\nProduct = 54 + 18√2 − 18√2 − 6 × 2 = 42.\nAnswer = √42.",
    "exam": "MTS - 12 Nov 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 592,
    "question": "If a = 2² × 3⁴ × 5 × 7³, b = 2³ × 3⁴ × 5² × 7⁴ and c = 2⁴ × 3² × 5⁴ × 7, then the HCF of a, b and c is:",
    "options": [
      "1260",
      "1575",
      "630",
      "180"
    ],
    "correct": 0,
    "answer": "1260",
    "solution": "HCF takes the lowest power of each prime.\nHCF = 2² × 3² × 5 × 7 = 4 × 9 × 35 = 1260.",
    "exam": "MTS - 13 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 593,
    "question": "Find the greatest possible length which can be used to measure exactly the lengths 2 m 25 cm, 2 m 70 cm, 3 m 15 cm.",
    "options": [
      "15 cm",
      "25 cm",
      "45 cm",
      "35 cm"
    ],
    "correct": 2,
    "answer": "45 cm",
    "solution": "Lengths are 225, 270 and 315 cm.\nHCF(225, 270, 315) = 45.\nGreatest length = 45 cm.",
    "exam": "MTS - 13 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 594,
    "question": "The product of LCM and HCF of two numbers is 24. If the difference between the two numbers is 2, then find the numbers.",
    "options": [
      "8 and 6",
      "6 and 4",
      "2 and 4",
      "5 and 3"
    ],
    "correct": 1,
    "answer": "6 and 4",
    "solution": "LCM × HCF = product of the numbers = 24\nNeed two numbers with product 24 and difference 2\n6 × 4 = 24 and 6 − 4 = 2",
    "exam": "MTS - 13 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 595,
    "question": "What is the LCM of 2/3, 4/9 and 5/6?",
    "options": [
      "20/3",
      "10/3",
      "10",
      "40/3"
    ],
    "correct": 0,
    "answer": "20/3",
    "solution": "LCM of fractions = LCM of numerators ÷ HCF of denominators\nLCM(2, 4, 5) = 20, HCF(3, 9, 6) = 3\nLCM = 20/3",
    "exam": "MTS - 14 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 596,
    "question": "The LCM of 1/6, 4/15, 5/9, 7/27, 8/3 is:",
    "options": [
      "93 1/3",
      "92 1/3",
      "93 2/3",
      "92 2/3"
    ],
    "correct": 0,
    "answer": "93 1/3",
    "solution": "LCM of fractions = LCM of numerators ÷ HCF of denominators\nLCM(1, 4, 5, 7, 8) = 280; HCF(6, 15, 9, 27, 3) = 3\nLCM = 280/3 = 93 1/3",
    "exam": "MTS - 14 Nov 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 597,
    "question": "What is the HCF of 513, 1134 and 1215?",
    "options": [
      "3",
      "27",
      "81",
      "19"
    ],
    "correct": 1,
    "answer": "27",
    "solution": "513 = 3³ × 19\n1134 = 2 × 3⁴ × 7\n1215 = 3⁵ × 5\nHCF = 3³ = 27",
    "exam": "MTS - 14 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 598,
    "question": "Find the value of 5 + 32 ÷ 2 + 6 × 2.5.",
    "options": [
      "36",
      "40",
      "34",
      "15"
    ],
    "correct": 0,
    "answer": "36",
    "solution": "Division and multiplication first: 32 ÷ 2 = 16, 6 × 2.5 = 15\n5 + 16 + 15 = 36",
    "exam": "MTS - 14 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 599,
    "question": "Find the average of the prime numbers lying between 68 and 91.",
    "options": [
      "78",
      "79",
      "76",
      "77"
    ],
    "correct": 1,
    "answer": "79",
    "solution": "Primes: 71, 73, 79, 83, 89\nSum = 395\nAverage = 395 ÷ 5 = 79",
    "exam": "MTS - 14 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 600,
    "question": "The LCM of 140, 180 and 240 is:",
    "options": [
      "1680",
      "5040",
      "1008",
      "5000"
    ],
    "correct": 1,
    "answer": "5040",
    "solution": "140 = 2² × 5 × 7\n180 = 2² × 3² × 5\n240 = 2⁴ × 3 × 5\nLCM = 2⁴ × 3² × 5 × 7 = 5040",
    "exam": "MTS - 14 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 601,
    "question": "What is the HCF of 512 and 296?",
    "options": [
      "4",
      "8",
      "37",
      "32"
    ],
    "correct": 1,
    "answer": "8",
    "solution": "512 = 2^9\n296 = 2³ × 37\nHCF = 2³ = 8",
    "exam": "MTS - 14 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 602,
    "question": "The greatest possible length of a scale that can exactly measure a cloth of lengths 250 cm, 420 cm and 710 cm is:",
    "options": [
      "170 cm",
      "10 cm",
      "460 cm",
      "71 cm"
    ],
    "correct": 1,
    "answer": "10 cm",
    "solution": "Required length = HCF of 250, 420 and 710\n250 = 2 × 5³, 420 = 2² × 3 × 5 × 7, 710 = 2 × 5 × 71\nHCF = 2 × 5 = 10 cm",
    "exam": "MTS - 15 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 603,
    "question": "Find the HCF of 90, 230 and 325.",
    "options": [
      "2",
      "1",
      "5",
      "3"
    ],
    "correct": 2,
    "answer": "5",
    "solution": "90 = 2 × 3² × 5\n230 = 2 × 5 × 23\n325 = 5² × 13\nHCF = 5",
    "exam": "MTS - 15 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 604,
    "question": "As part of the partial work from home process, Amita went to office every 2nd day, Amrita went to office every 3rd day, and Tosita went to office every 6th day, respectively. All three went to office on 31 October 2021. On how many days did all three attend office on the same date during the remaining two months of the year?",
    "options": [
      "10",
      "12",
      "9",
      "11"
    ],
    "correct": 0,
    "answer": "10",
    "solution": "All three meet every LCM(2, 3, 6) = 6 days\nNovember + December = 30 + 31 = 61 days\nMeetings = whole part of 61 ÷ 6 = 10",
    "exam": "MTS - 15 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 605,
    "question": "A teacher wanted certain groups of students with exactly 10 or 12 or 15 members. What minimum number of students must be there in the class to make the required groups?",
    "options": [
      "60",
      "120",
      "37",
      "150"
    ],
    "correct": 0,
    "answer": "60",
    "solution": "The number must be divisible by 10, 12 and 15\nLCM(10, 12, 15) = 60\nMinimum students = 60",
    "exam": "MTS - 16 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 606,
    "question": "Reduce 374/418 to the lowest term.",
    "options": [
      "11/13",
      "12/13",
      "17/19",
      "11/19"
    ],
    "correct": 2,
    "answer": "17/19",
    "solution": "HCF of 374 and 418 = 22\n374 ÷ 22 = 17, 418 ÷ 22 = 19\nLowest term = 17/19",
    "exam": "MTS - 16 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 607,
    "question": "Find the least number which when divided by 20, 25, 35 and 40 leaves remainders 14, 19, 29 and 34, respectively.",
    "options": [
      "1394",
      "1384",
      "1284",
      "1294"
    ],
    "correct": 0,
    "answer": "1394",
    "solution": "Each divisor − remainder = 6\nLCM(20, 25, 35, 40) = 1400\nNumber = 1400 − 6 = 1394",
    "exam": "MTS - 16 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 608,
    "question": "The length and the breadth of the floor of a rectangular hall are 98 feet and 70 feet, respectively. If all persons in the hall are allotted equal square spaces as workstations, what will be the area of the largest such workstation that can be allotted to any user, assuming no space in the hall is left unoccupied?",
    "options": [
      "256 sq. ft",
      "196 sq. ft",
      "100 sq. ft",
      "144 sq. ft"
    ],
    "correct": 1,
    "answer": "196 sq. ft",
    "solution": "Side of largest square = HCF(98, 70) = 14 ft\nArea = 14² = 196 sq. ft",
    "exam": "MTS - 17 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 609,
    "question": "The greatest number of four digits which is divisible by each one of the numbers 15, 25, 40 and 75 is:",
    "options": [
      "9500",
      "9800",
      "9400",
      "9600"
    ],
    "correct": 3,
    "answer": "9600",
    "solution": "LCM(15, 25, 40, 75) = 600\n9999 ÷ 600 leaves remainder 399\nGreatest number = 9999 − 399 = 9600",
    "exam": "MTS - 17 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 610,
    "question": "If two positive integers x and y are written as x = a²b³ and y = a³b, and a and b are prime numbers, then HCF(x, y) is:",
    "options": [
      "a²b",
      "a²b²",
      "ab²",
      "ab"
    ],
    "correct": 0,
    "answer": "a²b",
    "solution": "HCF takes the lowest power of each prime\nPower of a: min(2, 3) = 2; power of b: min(3, 1) = 1\nHCF = a²b",
    "exam": "MTS - 17 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 611,
    "question": "x, y and z are divisible by 2, 3 and 4, respectively. What is the highest common factor (HCF) of 6x, 4y and 3z?",
    "options": [
      "At least 36",
      "At least 16",
      "At least 12",
      "At least 18"
    ],
    "correct": 2,
    "answer": "At least 12",
    "solution": "6x is a multiple of 6 × 2 = 12\n4y is a multiple of 4 × 3 = 12; 3z is a multiple of 3 × 4 = 12\nSo the HCF is at least 12",
    "exam": "MTS - 18 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 612,
    "question": "Find the HCF of 36 and 84.",
    "options": [
      "12",
      "4",
      "18",
      "6"
    ],
    "correct": 0,
    "answer": "12",
    "solution": "36 = 2² × 3², 84 = 2² × 3 × 7\nHCF = 2² × 3 = 12",
    "exam": "MTS - 18 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 613,
    "question": "Find the HCF of: 3³ × 11², 2⁴ × 3² × 5³ × 11³ and 3 × 5 × 7 × 11",
    "options": [
      "1815",
      "385",
      "165",
      "33"
    ],
    "correct": 3,
    "answer": "33",
    "solution": "HCF takes only the primes common to all, with the lowest powers.\nCommon primes: 3 (lowest power 1) and 11 (lowest power 1)\nHCF = 3 × 11 = 33",
    "exam": "MTS - 18 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 614,
    "question": "The least number of square tiles required to pave the ceiling of a room 525 centimetre long and 378 centimetre broad is:",
    "options": [
      "450",
      "150",
      "178",
      "380"
    ],
    "correct": 0,
    "answer": "450",
    "solution": "Largest tile side = HCF(525, 378) = 21 cm\nTiles = (525 ÷ 21) × (378 ÷ 21) = 25 × 18 = 450",
    "exam": "MTS - 1 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 615,
    "question": "Find the HCF of 24, 36 and 60.",
    "options": [
      "4",
      "6",
      "12",
      "360"
    ],
    "correct": 2,
    "answer": "12",
    "solution": "24 = 2³ × 3, 36 = 2² × 3², 60 = 2² × 3 × 5\nHCF = 2² × 3 = 12",
    "exam": "MTS - 1 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 616,
    "question": "Two numbers are in the ratio of 7:9 and their LCM is 630. Find the numbers.",
    "options": [
      "56, 72",
      "63, 81",
      "77, 99",
      "70, 90"
    ],
    "correct": 3,
    "answer": "70, 90",
    "solution": "Numbers = 7k and 9k, LCM = 63k\n63k = 630 → k = 10\nNumbers = 70, 90",
    "exam": "MTS - 21 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 617,
    "question": "If the average of 53 consecutive even numbers is 1280. Find the difference between the smallest and the largest number.",
    "options": [
      "24",
      "104",
      "34",
      "124"
    ],
    "correct": 1,
    "answer": "104",
    "solution": "53 terms means 52 gaps of 2\nDifference = 52 × 2 = 104 (the average is not needed)",
    "exam": "MTS - 21 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 618,
    "question": "Find the HCF of 576, 324 and 360.",
    "options": [
      "108",
      "144",
      "72",
      "36"
    ],
    "correct": 3,
    "answer": "36",
    "solution": "576 = 2⁶ × 3², 324 = 2² × 3⁴, 360 = 2³ × 3² × 5\nHCF = 2² × 3² = 36",
    "exam": "MTS - 21 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 619,
    "question": "Find the LCM of 8, 12, 18, 24 and 36.",
    "options": [
      "27",
      "36",
      "72",
      "64"
    ],
    "correct": 2,
    "answer": "72",
    "solution": "Highest powers: 2³ (from 8 and 24) and 3² (from 18 and 36)\nLCM = 8 × 9 = 72",
    "exam": "MTS - 21 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 620,
    "question": "Find the HCF of the numbers 216, 360 and 504.",
    "options": [
      "252",
      "72",
      "108",
      "180"
    ],
    "correct": 1,
    "answer": "72",
    "solution": "216 = 2³ × 3³, 360 = 2³ × 3² × 5, 504 = 2³ × 3² × 7\nHCF = 2³ × 3² = 72",
    "exam": "MTS - 22 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 621,
    "question": "P, Q and R start running around a circular track and complete one round in 18, 22 and 30 seconds, respectively. In how much time will they meet again at the starting point?",
    "options": [
      "16 min 30 sec",
      "16 min 50 sec",
      "11 min 30 sec",
      "11 min 50 sec"
    ],
    "correct": 0,
    "answer": "16 min 30 sec",
    "solution": "18 = 2 × 3², 22 = 2 × 11, 30 = 2 × 3 × 5\nLCM = 2 × 9 × 5 × 11 = 990 s\n= 16 min 30 sec",
    "exam": "MTS - 22 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 622,
    "question": "Which of the following options is equal to the LCM of 12, 36, 72, 144, 288 and 576?",
    "options": [
      "72",
      "288",
      "144",
      "576"
    ],
    "correct": 3,
    "answer": "576",
    "solution": "576 = 2⁶ × 3² is a multiple of 12, 36, 72, 144 and 288\nSo LCM = 576",
    "exam": "MTS - 22 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 623,
    "question": "Find the LCM of 9, 21 and 63.",
    "options": [
      "63",
      "9",
      "3",
      "72"
    ],
    "correct": 0,
    "answer": "63",
    "solution": "9 = 3², 21 = 3 × 7, 63 = 3² × 7\nLCM = 3² × 7 = 63",
    "exam": "MTS - 22 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 624,
    "question": "Find the LCM of 120, 200 and 225.",
    "options": [
      "1200",
      "2400",
      "1800",
      "1735"
    ],
    "correct": 2,
    "answer": "1800",
    "solution": "120 = 2³ × 3 × 5, 200 = 2³ × 5², 225 = 3² × 5²\nLCM = 2³ × 3² × 5² = 1800",
    "exam": "MTS - 23 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 625,
    "question": "If the HCF of 156 and 96 is expressible in the form of 156 × 12 + 96A, then the value of A is:",
    "options": [
      "19.735",
      "19.375",
      "−19.375",
      "−19.735"
    ],
    "correct": 2,
    "answer": "−19.375",
    "solution": "HCF(156, 96) = 12\n12 = 1872 + 96A\n96A = −1860\nA = −19.375",
    "exam": "MTS - 23 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 626,
    "question": "The least number of five digits which is exactly divisible by each one of the numbers 12, 15 and 18 is:",
    "options": [
      "10020",
      "10080",
      "10010",
      "10015"
    ],
    "correct": 1,
    "answer": "10080",
    "solution": "LCM(12, 15, 18) = 180\n10000 ÷ 180 = 55.5…, so take 56 × 180\n= 10080",
    "exam": "MTS - 23 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 627,
    "question": "The HCF of 1.75, 5.6 and 7 is:",
    "options": [
      "0.7",
      "0.07",
      "3.5",
      "0.35"
    ],
    "correct": 3,
    "answer": "0.35",
    "solution": "Write as 175/100, 560/100, 700/100\nHCF(175, 560, 700) = 35\nHCF = 35/100 = 0.35",
    "exam": "MTS - 28 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 628,
    "question": "Simplify the following expression.\n(5 × 5 + 5 − 5 × 5 + 5 − 5 × 5) + (5 × 5) ÷ 5 (2 + 3)",
    "options": [
      "25",
      "10",
      "20",
      "5"
    ],
    "correct": 1,
    "answer": "10",
    "solution": "First bracket = 25 + 5 − 25 + 5 − 25 = −15\n(5 × 5) ÷ 5 × (2 + 3) = 25 ÷ 5 × 5 = 25\nTotal = −15 + 25 = 10",
    "exam": "MTS - 28 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 629,
    "question": "The LCM of 3, 4 and 5 is:",
    "options": [
      "30",
      "20",
      "60",
      "48"
    ],
    "correct": 2,
    "answer": "60",
    "solution": "3, 4 and 5 have no common factor.\nLCM = 3 × 4 × 5 = 60",
    "exam": "MTS - 28 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 630,
    "question": "The sum of two natural numbers is 80 and their HCF is 10. How many such pairs of numbers are possible?",
    "options": [
      "2",
      "3",
      "8",
      "7"
    ],
    "correct": 0,
    "answer": "2",
    "solution": "Let the numbers be 10a and 10b with a, b co-prime.\n10(a + b) = 80 → a + b = 8\nCo-prime pairs: (1, 7) and (3, 5)\nSo 2 pairs: (10, 70) and (30, 50)",
    "exam": "MTS - 29 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 631,
    "question": "If P is a prime number, then the LCM of P and its successive number would be:",
    "options": [
      "P",
      "P + 1",
      "P(P + 1)",
      "P/(P + 1)"
    ],
    "correct": 2,
    "answer": "P(P + 1)",
    "solution": "Consecutive numbers P and P + 1 are always co-prime.\nLCM of co-prime numbers = their product = P(P + 1)",
    "exam": "MTS - 29 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 632,
    "question": "Find the HCF of 2³ × 3³ × 5² × 7², 2⁴ × 3² × 5³ × 7² and 3 × 5 × 7 × 11.",
    "options": [
      "105",
      "1155",
      "1260",
      "360"
    ],
    "correct": 0,
    "answer": "105",
    "solution": "HCF takes each common prime with its lowest power.\n2 and 11 are not common to all three.\nHCF = 3 × 5 × 7 = 105",
    "exam": "MTS - 29 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 633,
    "question": "The HCF of 21 and 49 is:",
    "options": [
      "7",
      "3",
      "2",
      "1"
    ],
    "correct": 0,
    "answer": "7",
    "solution": "21 = 3 × 7, 49 = 7 × 7\nHCF = 7",
    "exam": "MTS - 30 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 634,
    "question": "The lowest terms of 221/488 is:",
    "options": [
      "221/288",
      "121/288",
      "221/488",
      "121/488"
    ],
    "correct": 2,
    "answer": "221/488",
    "solution": "221 = 13 × 17\n488 = 2³ × 61\nNo common factor, so 221/488 is already in lowest terms.",
    "exam": "MTS - 30 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 635,
    "question": "Three bells toll at intervals of 12, 15 and 18 minutes, respectively. If all the three bells toll together at 8 a.m., when will they toll together next?",
    "options": [
      "8 a.m.",
      "11 a.m.",
      "3 p.m.",
      "10 a.m."
    ],
    "correct": 1,
    "answer": "11 a.m.",
    "solution": "LCM of 12, 15, 18 = 180 minutes = 3 hours\n8 a.m. + 3 hours = 11 a.m.",
    "exam": "MTS - 30 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 636,
    "question": "Three numbers are in the ratio of 6 : 7 : 3 and their LCM is 3654. Their HCF is:",
    "options": [
      "27",
      "87",
      "29",
      "28"
    ],
    "correct": 1,
    "answer": "87",
    "solution": "Numbers are 6k, 7k, 3k with HCF k.\nLCM = 42k = 3654\nk = 87",
    "exam": "MTS - 30 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 637,
    "question": "An oil dealer had three types of oil: 403 litres of the first kind, 434 litres of the second kind and 465 litres of the third kind. Find the maximum volume of oil filled in each barrel, if an equal number of barrels are filled.",
    "options": [
      "31 litres",
      "41 litres",
      "52 litres",
      "48 litres"
    ],
    "correct": 0,
    "answer": "31 litres",
    "solution": "Barrel size = HCF of 403, 434, 465\n403 = 13 × 31, 434 = 14 × 31, 465 = 15 × 31\nHCF = 31 litres",
    "exam": "MTS - 30 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 638,
    "question": "Three numbers are in the ratio 3 : 4 : 5 and their HCF is 60. The numbers are:",
    "options": [
      "90, 120, 150",
      "20, 15, 12",
      "45, 60, 75",
      "180, 240, 300"
    ],
    "correct": 3,
    "answer": "180, 240, 300",
    "solution": "Numbers are 3k, 4k, 5k with HCF k = 60.\nNumbers = 180, 240, 300",
    "exam": "MTS - 30 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 639,
    "question": "Determine the smallest number which when divided by 20, 15 and 30 leaves remainder 6 in each case.",
    "options": [
      "56",
      "66",
      "96",
      "36"
    ],
    "correct": 1,
    "answer": "66",
    "solution": "LCM of 20, 15, 30 = 60\nRequired number = 60 + 6 = 66",
    "exam": "MTS - 4 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 640,
    "question": "The HCF and LCM of two numbers are 11 and 3465, respectively. If one of the two numbers is 693, what is the other number?",
    "options": [
      "65",
      "75",
      "55",
      "315"
    ],
    "correct": 2,
    "answer": "55",
    "solution": "Product of numbers = HCF × LCM\nOther number = 11 × 3465 / 693 = 55",
    "exam": "MTS - 4 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 641,
    "question": "Three numbers are in the ratio 3 : 4 : 5 and their LCM is 2400. Their HCF is:",
    "options": [
      "25",
      "40",
      "30",
      "60"
    ],
    "correct": 1,
    "answer": "40",
    "solution": "Numbers are 3k, 4k, 5k with HCF k\nLCM = 60k = 2400 so k = 40\nHCF = 40",
    "exam": "MTS - 5 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 642,
    "question": "The LCM of 16, 20 and 24 is:",
    "options": [
      "240",
      "135",
      "260",
      "180"
    ],
    "correct": 0,
    "answer": "240",
    "solution": "16 = 2⁴, 20 = 2² × 5, 24 = 2³ × 3\nLCM = 2⁴ × 3 × 5 = 240",
    "exam": "MTS - 5 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 643,
    "question": "The ratio of two numbers is 3 : 4 and their HCF is 4. Then, their LCM is:",
    "options": [
      "38",
      "48",
      "24",
      "28"
    ],
    "correct": 1,
    "answer": "48",
    "solution": "Numbers are 12 and 16\nLCM = 3 × 4 × 4 = 48",
    "exam": "MTS - 5 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 644,
    "question": "The highest common factor of 84 and 108 is:",
    "options": [
      "6",
      "12",
      "8",
      "16"
    ],
    "correct": 1,
    "answer": "12",
    "solution": "84 = 2² × 3 × 7, 108 = 2² × 3³\nHCF = 2² × 3 = 12",
    "exam": "MTS - 7 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 645,
    "question": "The largest number that can divide 147, 183 and 271 leaving remainders 11, 13 and 16, respectively, is:",
    "options": [
      "14",
      "15",
      "16",
      "17"
    ],
    "correct": 3,
    "answer": "17",
    "solution": "Subtract remainders: 136, 170, 255\n136 = 8 × 17, 170 = 10 × 17, 255 = 15 × 17\nHCF = 17",
    "exam": "MTS - 7 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 646,
    "question": "Find the greatest number that exactly divides 12, 24 and 40.",
    "options": [
      "2",
      "40",
      "4",
      "3"
    ],
    "correct": 2,
    "answer": "4",
    "solution": "12 = 2² × 3, 24 = 2³ × 3, 40 = 2³ × 5\nHCF = 2² = 4",
    "exam": "MTS - 7 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 647,
    "question": "Find the HCF of 70 and 90.",
    "options": [
      "5",
      "7",
      "2",
      "10"
    ],
    "correct": 3,
    "answer": "10",
    "solution": "70 = 2 × 5 × 7, 90 = 2 × 3² × 5\nHCF = 2 × 5 = 10",
    "exam": "MTS - 8 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 648,
    "question": "Three red lights on the same road start blinking at the same time and blink repeatedly after every 4, 6 and 8 minutes, respectively. How many times will they blink together in an interval of 3 hours, excluding blinking together at the starting moment?",
    "options": [
      "5",
      "7",
      "4",
      "6"
    ],
    "correct": 1,
    "answer": "7",
    "solution": "They blink together every LCM(4, 6, 8) = 24 minutes\n3 hours = 180 minutes\n180 ÷ 24 = 7.5, so 7 times",
    "exam": "MTS - 8 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 649,
    "question": "The HCF of 513, 1134 and 1215 is:",
    "options": [
      "27",
      "43",
      "45",
      "19"
    ],
    "correct": 0,
    "answer": "27",
    "solution": "513 = 27 × 19, 1134 = 27 × 42, 1215 = 27 × 45\n19, 42 and 45 share no common factor\nHCF = 27",
    "exam": "MTS - 8 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 650,
    "question": "Find the LCM of 1/7, 2/5 and 3/15.",
    "options": [
      "4",
      "3",
      "6",
      "5"
    ],
    "correct": 2,
    "answer": "6",
    "solution": "LCM of fractions = LCM of numerators ÷ HCF of denominators\nLCM(1, 2, 3) = 6; HCF(7, 5, 15) = 1\nLCM = 6",
    "exam": "MTS - 9 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 651,
    "question": "Two numbers are in the ratio 3 : 7. Their L.C.M. is 126. Find the sum of the numbers.",
    "options": [
      "64",
      "69",
      "60",
      "90"
    ],
    "correct": 2,
    "answer": "60",
    "solution": "Numbers 3x and 7x have LCM 21x\n21x = 126, so x = 6\nSum = 10x = 60",
    "exam": "MTS - 9 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 652,
    "question": "The dimensions of a room are 1650 cm × 1350 cm × 900 cm. What should be the size of the longest tape with which the three dimensions can be measured exactly?",
    "options": [
      "250 cm",
      "200 cm",
      "150 cm",
      "300 cm"
    ],
    "correct": 2,
    "answer": "150 cm",
    "solution": "Longest tape = HCF(1650, 1350, 900)\n1650 = 150 × 11, 1350 = 150 × 9, 900 = 150 × 6\nHCF = 150 cm",
    "exam": "MTS - 9 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 653,
    "question": "The value of (16 + 14) ÷ 2 − 12 + 16 × 4 − 28 + 13 (−16 + 13) is:",
    "options": [
      "6",
      "0",
      "−3",
      "3"
    ],
    "correct": 1,
    "answer": "0",
    "solution": "Brackets: 30 ÷ 2 = 15 and 13 × (−3) = −39\n16 × 4 = 64\n15 − 12 + 64 − 28 − 39 = 0",
    "exam": "CGL - 21 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 654,
    "question": "The value of 3/2 ÷ 1/7 × [(1/2 − 1/3) ÷ 1/42] = ?",
    "options": [
      "72 1/3",
      "73 1/2",
      "72 1/2",
      "71 2/3"
    ],
    "correct": 1,
    "answer": "73 1/2",
    "solution": "1/2 − 1/3 = 1/6; 1/6 ÷ 1/42 = 7\n3/2 ÷ 1/7 = 21/2\n21/2 × 7 = 147/2 = 73 1/2",
    "exam": "CGL - 21 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 655,
    "question": "Find the value of a to make 6234a6 divisible by 9.",
    "options": [
      "8",
      "7",
      "10",
      "6"
    ],
    "correct": 3,
    "answer": "6",
    "solution": "Digit sum = 6 + 2 + 3 + 4 + a + 6 = 21 + a\nThe next multiple of 9 is 27, so a = 6",
    "exam": "CGL - 21 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 656,
    "question": "What is the smallest number which can be added to 9454351626 so that it becomes divisible by 11?",
    "options": [
      "1",
      "6",
      "5",
      "4"
    ],
    "correct": 1,
    "answer": "6",
    "solution": "Sum of digits in odd places from the right: 6 + 6 + 5 + 4 + 4 = 25\nSum in even places: 2 + 1 + 3 + 5 + 9 = 20\nDifference = 5; adding n to the units digit makes it 5 + n\n5 + n = 11 → n = 6",
    "exam": "CGL - 21 Jul 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 657,
    "question": "What is the value of the given expression?\n(4^(a+4) − 5 × 4^(a+2)) / (15 × 4^a − 2² × 4^a)",
    "options": [
      "16",
      "64",
      "20",
      "24"
    ],
    "correct": 0,
    "answer": "16",
    "solution": "Numerator = 4^a(256 − 5 × 16) = 176 × 4^a\nDenominator = 4^a(15 − 4) = 11 × 4^a\nValue = 176/11 = 16",
    "exam": "CGL - 24 Jul 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 658,
    "question": "If 720 ÷ 8 + 915 ÷ 15 − m + 32 × 5 = 1104 ÷ 16 × 111 ÷ 37, then the value of m is:",
    "options": [
      "104",
      "518",
      "207",
      "311"
    ],
    "correct": 0,
    "answer": "104",
    "solution": "Left side = 90 + 61 − m + 160 = 311 − m\nRight side = 69 × 111 ÷ 37 = 69 × 3 = 207\n311 − m = 207 → m = 104",
    "exam": "CGL - 24 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 659,
    "question": "Solve the following.\n22 − [9 − {6 − (10 − 4 + 3)}] ÷ 2 × 3",
    "options": [
      "12",
      "4",
      "3",
      "20"
    ],
    "correct": 1,
    "answer": "4",
    "solution": "(10 − 4 + 3) = 9; {6 − 9} = −3; [9 − (−3)] = 12\n22 − 12 ÷ 2 × 3 = 22 − 6 × 3\n= 22 − 18 = 4",
    "exam": "CGL - 24 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 660,
    "question": "Find the least number divisible by 2, 3, 5, 6, 9 and 18, which is a perfect square.",
    "options": [
      "900",
      "400",
      "144",
      "3600"
    ],
    "correct": 0,
    "answer": "900",
    "solution": "LCM(2, 3, 5, 6, 9, 18) = 90 = 2 × 3² × 5\nTo make a perfect square multiply by 2 × 5 = 10\nAnswer = 900",
    "exam": "CGL - 24 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 661,
    "question": "Simplify the following.\n(0.01 × 0.01 × 0.01 + 0.003 × 0.003 × 0.003) / (0.05 × 0.05 − 0.015 × 0.05 + 0.015 × 0.015)",
    "options": [
      "13/25 × 10³",
      "13/15 × 10^−3",
      "13/15 × 10³",
      "13/25 × 10^−3"
    ],
    "correct": 3,
    "answer": "13/25 × 10^−3",
    "solution": "Numerator = 0.000001 + 0.000000027 = 1.027 × 10^−6\nDenominator = 0.0025 − 0.00075 + 0.000225 = 1.975 × 10^−3\nRatio = (1.027/1.975) × 10^−3 = 0.52 × 10^−3 = 13/25 × 10^−3",
    "exam": "CGL - 24 Jul 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 662,
    "question": "Simplify the following expression.\n2 + (30 − 26)² ÷ 8^(3−2) × 0.5",
    "options": [
      "2",
      "1",
      "3",
      "0"
    ],
    "correct": 2,
    "answer": "3",
    "solution": "(30 − 26)² = 16 and 8^(3−2) = 8\n16 ÷ 8 × 0.5 = 1\n2 + 1 = 3",
    "exam": "CGL - 24 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 663,
    "question": "Simplify the given expression.\n15 − (−5) × {4 − (7 − 3)} ÷ [3 × {5 + (−3) × (−6)}]",
    "options": [
      "21",
      "15",
      "88",
      "125"
    ],
    "correct": 1,
    "answer": "15",
    "solution": "{4 − (7 − 3)} = 0, so (−5) × 0 = 0\n[3 × {5 + 18}] = 69 and 0 ÷ 69 = 0\n15 − 0 = 15",
    "exam": "CGL - 24 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 664,
    "question": "Simplify: 220 + 80 ÷ [63 − {7 × 8 + (13 − 2 × 4)}]",
    "options": [
      "260",
      "270",
      "240",
      "250"
    ],
    "correct": 0,
    "answer": "260",
    "solution": "13 − 8 = 5\n7 × 8 + 5 = 61\n63 − 61 = 2\n220 + 80 ÷ 2 = 220 + 40 = 260",
    "exam": "CGL - 24 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 665,
    "question": "Find the value of k if 13 − [10 − {16 + 8 ÷ (k − 2)} + 2] = 20.",
    "options": [
      "14/3",
      "31/3",
      "40/13",
      "23/13"
    ],
    "correct": 0,
    "answer": "14/3",
    "solution": "Bracket = 13 − 20 = −7\n12 − 16 − 8/(k − 2) = −7 → 8/(k − 2) = 3\nk − 2 = 8/3 → k = 14/3",
    "exam": "CGL - 24 Jul 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 666,
    "question": "Find the remainder when 8^8 + 6 is divided by 7.",
    "options": [
      "0",
      "2",
      "3",
      "1"
    ],
    "correct": 0,
    "answer": "0",
    "solution": "8 leaves remainder 1 when divided by 7, so 8^8 leaves 1\n1 + 6 = 7, which leaves remainder 0",
    "exam": "CGL - 25 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 667,
    "question": "In a division sum, the divisor is 13 times the quotient and 6 times the remainder. If the remainder is 39, then the dividend is:",
    "options": [
      "4240",
      "4576",
      "4251",
      "4800"
    ],
    "correct": 2,
    "answer": "4251",
    "solution": "Divisor = 6 × 39 = 234\nQuotient = 234 ÷ 13 = 18\nDividend = 234 × 18 + 39 = 4212 + 39 = 4251",
    "exam": "CGL - 25 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 668,
    "question": "Which of the following numbers is divisible by 8?",
    "options": [
      "18718",
      "18716",
      "18712",
      "18714"
    ],
    "correct": 2,
    "answer": "18712",
    "solution": "A number is divisible by 8 if its last three digits are\n712 ÷ 8 = 89, so 18712 is divisible by 8",
    "exam": "CGL - 25 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 669,
    "question": "Which of the following numbers is divisible by 99?",
    "options": [
      "31548",
      "60687",
      "44775",
      "84456"
    ],
    "correct": 1,
    "answer": "60687",
    "solution": "Need divisibility by 9 and 11\n60687: digit sum 27 (divisible by 9); pair sum 6 + 06 + 87 = 99 (divisible by 99)\n60687 = 99 × 613",
    "exam": "CGL - 25 Jul 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 670,
    "question": "100 ÷ 10 − [−2 + {−9 + (3 − 6 of 2)}] = ________.",
    "options": [
      "−6",
      "20",
      "30",
      "0"
    ],
    "correct": 2,
    "answer": "30",
    "solution": "6 of 2 = 12, so 3 − 12 = −9\n−9 + (−9) = −18; −2 + (−18) = −20\n100 ÷ 10 − (−20) = 10 + 20 = 30",
    "exam": "CGL - 25 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 671,
    "question": "Which of the following numbers is divisible by 44?",
    "options": [
      "32802",
      "54736",
      "93472",
      "27048"
    ],
    "correct": 1,
    "answer": "54736",
    "solution": "Need divisibility by 4 and 11\n54736: last two digits 36 divisible by 4\nAlternate sum 5 − 4 + 7 − 3 + 6 = 11, divisible by 11",
    "exam": "CGL - 25 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 672,
    "question": "Simplify the expression (√x − √y)/(√x + √y), where x = 2 and y = 3.",
    "options": [
      "2√6 − 6",
      "√6 − 5",
      "5 − 2√6",
      "2√6 − 5"
    ],
    "correct": 3,
    "answer": "2√6 − 5",
    "solution": "(√2 − √3)/(√2 + √3) × (√2 − √3)/(√2 − √3)\n= (2 + 3 − 2√6)/(2 − 3) = −(5 − 2√6)\n= 2√6 − 5",
    "exam": "CGL - 25 Jul 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 673,
    "question": "A four-digits number abba is divisible by 4 and a<b. How many such numbers are there?",
    "options": [
      "10",
      "8",
      "12",
      "6"
    ],
    "correct": 1,
    "answer": "8",
    "solution": "The number is divisible by 4 when its last two digits 'ba' are; so a must be even and non-zero.\na = 2: b odd and > 2 → 3, 5, 7, 9 (4 numbers).\na = 4: b even and > 4 → 6, 8 (2 numbers).\na = 6: b odd and > 6 → 7, 9 (2 numbers); a = 8: none.\nTotal = 8.",
    "exam": "CGL - 26 Jul 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 674,
    "question": "Find the value of the given expression.\n1755 ÷ 39 × (8 − 28 ÷ 4) − 2",
    "options": [
      "−315",
      "−45",
      "270",
      "43"
    ],
    "correct": 3,
    "answer": "43",
    "solution": "Bracket: 8 − 7 = 1.\n1755 ÷ 39 = 45; 45 × 1 = 45.\n45 − 2 = 43.",
    "exam": "CGL - 26 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 675,
    "question": "A 9-digit number 846523X7Y is divisible by 9, and Y − X = 6. Find the value of √(2X + 4Y).",
    "options": [
      "4",
      "2",
      "6",
      "8"
    ],
    "correct": 2,
    "answer": "6",
    "solution": "Known digit sum = 35, so 35 + X + Y must be a multiple of 9 → X + Y = 1 or 10.\nWith Y − X = 6, X + Y must be even, so X + Y = 10 → Y = 8, X = 2.\n√(4 + 32) = √36 = 6.",
    "exam": "CGL - 26 Jul 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 676,
    "question": "What is the value of 6 − (6 ÷ 2 − 3 + 7 − 2) × [{3 − 2 ÷ 2} × 5 − 6]?",
    "options": [
      "−4",
      "−14",
      "−12",
      "−16"
    ],
    "correct": 1,
    "answer": "−14",
    "solution": "First bracket: 3 − 3 + 7 − 2 = 5.\nSecond: {3 − 1} × 5 − 6 = 10 − 6 = 4.\n6 − 5 × 4 = −14.",
    "exam": "CGL - 26 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 677,
    "question": "When a number is divided by 45, the remainder is 21. What will be the remainder when the number is divided by 15?",
    "options": [
      "6",
      "5",
      "3",
      "0"
    ],
    "correct": 0,
    "answer": "6",
    "solution": "Number = 45k + 21; 45k is a multiple of 15.\n21 ÷ 15 leaves remainder 6.",
    "exam": "CGL - 26 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 678,
    "question": "The value of 2/3 − 5/6 × 4/5 ÷ 4/3 + 1/2 is:",
    "options": [
      "2/3",
      "2/5",
      "−11/60",
      "0"
    ],
    "correct": 0,
    "answer": "2/3",
    "solution": "5/6 × 4/5 = 2/3; 2/3 ÷ 4/3 = 1/2.\n2/3 − 1/2 + 1/2 = 2/3.",
    "exam": "CGL - 26 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 679,
    "question": "Find the value of the given expression 14 ÷ 7 × 1 + 3 − [18 − {15 − (7 − 7 − 2)}]",
    "options": [
      "5",
      "6",
      "4",
      "3"
    ],
    "correct": 2,
    "answer": "4",
    "solution": "(7 − 7 − 2) = −2; {15 + 2} = 17; [18 − 17] = 1.\n14 ÷ 7 × 1 + 3 = 5.\n5 − 1 = 4.",
    "exam": "CGL - 26 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 680,
    "question": "Simplify the following expression.\n120 ÷ 15 of 4 + [11 × 4 ÷ 4 of {4 × 2 − (8 − 11)}]",
    "options": [
      "120/61",
      "61/120",
      "3",
      "−3"
    ],
    "correct": 2,
    "answer": "3",
    "solution": "'of' first: 15 of 4 = 60, so 120 ÷ 60 = 2.\n{8 − (−3)} = 11; 4 of 11 = 44; 11 × 4 ÷ 44 = 1.\n2 + 1 = 3.",
    "exam": "CGL - 26 Jul 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 681,
    "question": "Which of the following is the smallest 5-digits number that is exactly divisible by 526?",
    "options": [
      "10520",
      "11046",
      "10516",
      "10426"
    ],
    "correct": 0,
    "answer": "10520",
    "solution": "10000 ÷ 526 ≈ 19.01, so the next multiple is 526 × 20.\n526 × 20 = 10520.",
    "exam": "CGL - 27 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 682,
    "question": "Find the value.\n80.40 ÷ 20 − (−4.02) + 2.06 = _______.",
    "options": [
      "9.8",
      "10.2",
      "10.1",
      "8.2"
    ],
    "correct": 2,
    "answer": "10.1",
    "solution": "80.40 ÷ 20 = 4.02.\n4.02 + 4.02 + 2.06 = 10.1.",
    "exam": "CGL - 27 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 683,
    "question": "Which of the following is the smallest ratio?\n5/6, 7/9, 11/12, 13/18",
    "options": [
      "7/9",
      "13/18",
      "5/6",
      "11/12"
    ],
    "correct": 1,
    "answer": "13/18",
    "solution": "Use denominator 36: 30/36, 28/36, 33/36, 26/36.\nSmallest is 26/36 = 13/18.",
    "exam": "CGL - 27 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 684,
    "question": "Simplify the given expression.\n[120 × 120 × 120 − 100 × 100 × 100] ÷ [120 × 120 + 120 × 100 + 100 × 100]",
    "options": [
      "20",
      "25",
      "10",
      "15"
    ],
    "correct": 0,
    "answer": "20",
    "solution": "This is (a³ − b³)/(a² + ab + b²) with a = 120, b = 100\na³ − b³ = (a − b)(a² + ab + b²), so the value = a − b = 20",
    "exam": "CGL - 27 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 685,
    "question": "A 6-digit number has digits as consecutive natural numbers. The number is always divisible by _____.",
    "options": [
      "4",
      "5",
      "2",
      "3"
    ],
    "correct": 3,
    "answer": "3",
    "solution": "Digit sum of six consecutive numbers a, a+1, …, a+5 = 6a + 15\n6a + 15 is always a multiple of 3, so the number is divisible by 3",
    "exam": "CGL - 27 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 686,
    "question": "The value of 1 3/4 + 1 5/7 ÷ 2 3/7 × 2 3/7 = ?",
    "options": [
      "1 11/28",
      "2 13/28",
      "3 13/28",
      "4 23/28"
    ],
    "correct": 2,
    "answer": "3 13/28",
    "solution": "Division and multiplication by 2 3/7 cancel, leaving 1 5/7 = 12/7\n7/4 + 12/7 = 49/28 + 48/28 = 97/28 = 3 13/28",
    "exam": "CGL - 27 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 687,
    "question": "How many of the following numbers are divisible by 3 but NOT by 9?\n5826, 5964, 6039, 6336, 6489, 6564, 6867 and 6960",
    "options": [
      "5",
      "3",
      "4",
      "6"
    ],
    "correct": 2,
    "answer": "4",
    "solution": "Digit sums: 5826 → 21, 5964 → 24, 6039 → 18, 6336 → 18, 6489 → 27, 6564 → 21, 6867 → 27, 6960 → 21\nDivisible by 3 but not 9 means digit sum a multiple of 3 but not of 9\n5826, 5964, 6564, 6960 → 4 numbers",
    "exam": "CGL - 27 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 688,
    "question": "Which number among 11368, 11638, 11863 and 12638 is divisible by 11?",
    "options": [
      "11368",
      "12638",
      "11638",
      "11863"
    ],
    "correct": 2,
    "answer": "11638",
    "solution": "Test: (sum of odd-place digits) − (sum of even-place digits) must be 0 or a multiple of 11\n11638: (1 + 6 + 8) − (1 + 3) = 15 − 4 = 11\nSo 11638 is divisible by 11",
    "exam": "CGL - 27 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 689,
    "question": "Simplify the following expression.\n(7.35 × 7.35 − 2.25 × 2.25)/0.24",
    "options": [
      "204",
      "320",
      "225",
      "304"
    ],
    "correct": 0,
    "answer": "204",
    "solution": "a² − b² = (a + b)(a − b) = 9.6 × 5.1 = 48.96\n48.96 ÷ 0.24 = 204",
    "exam": "CGL - 27 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 690,
    "question": "Simplify the given expression.\n[(80 × 80 × 80) + (70 × 70 × 70) + (50 × 50 × 50) − 840000] ÷ [6400 + 4900 + 2500 − 5600 − 3500 − 4000]",
    "options": [
      "100",
      "200",
      "400",
      "300"
    ],
    "correct": 1,
    "answer": "200",
    "solution": "840000 = 3 × 80 × 70 × 50, so this is (a³ + b³ + c³ − 3abc)/(a² + b² + c² − ab − bc − ca)\nThat equals a + b + c = 80 + 70 + 50 = 200",
    "exam": "CHSL - 10 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 691,
    "question": "Simplify the given expression.\n40 × 7 − 2 × (11³ ÷ 11) ÷ 22 + 30",
    "options": [
      "297",
      "298",
      "300",
      "299"
    ],
    "correct": 3,
    "answer": "299",
    "solution": "11³ ÷ 11 = 121\n2 × 121 ÷ 22 = 11\n280 − 11 + 30 = 299",
    "exam": "CHSL - 10 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 692,
    "question": "Find the value of the given expression.\n(4 1/3 + 3 1/3 × 1 4/5 ÷ 3 3/4 × (1 1/2 + 1 1/3)) ÷ (2/3 ÷ 5/6 × 2/3)",
    "options": [
      "11 3/8",
      "10 1/8",
      "14 3/8",
      "16 5/8"
    ],
    "correct": 3,
    "answer": "16 5/8",
    "solution": "1 1/2 + 1 1/3 = 17/6\n10/3 × 9/5 = 6; 6 ÷ 15/4 = 8/5; 8/5 × 17/6 = 68/15\nNumerator = 13/3 + 68/15 = 133/15\nDenominator = 2/3 × 6/5 × 2/3 = 8/15\nValue = 133/8 = 16 5/8",
    "exam": "CHSL - 10 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 693,
    "question": "Find the smallest number to be added to 1000 so that 55 divides the sum exactly.",
    "options": [
      "25",
      "45",
      "35",
      "10"
    ],
    "correct": 1,
    "answer": "45",
    "solution": "1000 = 55 × 18 + 10, remainder 10\nAdd 55 − 10 = 45",
    "exam": "CHSL - 10 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 694,
    "question": "What is the value of x in the number 3426x if the number is divisible by 6 but NOT divisible by 5?",
    "options": [
      "3",
      "4",
      "6",
      "8"
    ],
    "correct": 2,
    "answer": "6",
    "solution": "Divisible by 6 → even and digit sum divisible by 3\nDigit sum = 15 + x → x = 0, 3, 6 or 9; even → x = 0 or 6\nNot divisible by 5 → x ≠ 0, so x = 6",
    "exam": "CHSL - 10 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 695,
    "question": "How many terms of the series −9, −6, −3, …… must be taken so that the sum of all the terms is 45?",
    "options": [
      "11",
      "8",
      "10",
      "9"
    ],
    "correct": 2,
    "answer": "10",
    "solution": "AP with a = −9, d = 3\nn/2 × [−18 + 3(n − 1)] = 45 → 3n² − 21n − 90 = 0\nn² − 7n − 30 = 0 → (n − 10)(n + 3) = 0 → n = 10",
    "exam": "CHSL - 10 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 696,
    "question": "What is the sum of first 200 terms of the given series?\n1 + 5 + 6 + 10 + 11 + 15 + 16 + 20 + ……",
    "options": [
      "49400",
      "49600",
      "50100",
      "48300"
    ],
    "correct": 2,
    "answer": "50100",
    "solution": "Group in pairs: (1 + 5), (6 + 10), (11 + 15), … = 6, 16, 26, …\n200 terms = 100 pairs, an AP with a = 6, d = 10\nSum = 100/2 × (12 + 99 × 10) = 50 × 1002 = 50100",
    "exam": "CHSL - 10 Mar 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 697,
    "question": "Find the value of 1200 ÷ 15 × [45 ÷ (17 − 2)] of 2 + [−2(1 + 2)].",
    "options": [
      "486",
      "0",
      "484",
      "474"
    ],
    "correct": 3,
    "answer": "474",
    "solution": "Brackets: 45 ÷ 15 = 3 and −2 × 3 = −6\n'of' first: 3 of 2 = 6\n1200 ÷ 15 × 6 = 80 × 6 = 480\n480 − 6 = 474",
    "exam": "CHSL - 10 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 698,
    "question": "How many prime numbers are there between 20 and 50?",
    "options": [
      "8",
      "5",
      "6",
      "7"
    ],
    "correct": 3,
    "answer": "7",
    "solution": "Primes: 23, 29, 31, 37, 41, 43, 47\nCount = 7",
    "exam": "CHSL - 10 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 699,
    "question": "The sum of three consecutive even numbers is 126. What is the product of the smallest and the largest numbers?",
    "options": [
      "1760",
      "1950",
      "1840",
      "1620"
    ],
    "correct": 0,
    "answer": "1760",
    "solution": "Middle number = 126 ÷ 3 = 42\nNumbers are 40, 42, 44\nProduct = 40 × 44 = 1760",
    "exam": "CHSL - 10 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 700,
    "question": "Which of the following is the smallest?\n(14)^(1/3), (12)^(1/2), (16)^(1/6) & (25)^(1/12)",
    "options": [
      "(12)^(1/2)",
      "(16)^(1/6)",
      "(14)^(1/3)",
      "(25)^(1/12)"
    ],
    "correct": 3,
    "answer": "(25)^(1/12)",
    "solution": "Raise each to the 12th power\n14⁴ = 38416, 12⁶ = 2985984, 16² = 256, 25¹ = 25\nSmallest is (25)^(1/12)",
    "exam": "CHSL - 10 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 701,
    "question": "If a number 2x64y is completely divisible by 88, then what is the value of 6x − 5y?",
    "options": [
      "38",
      "−40",
      "18",
      "−34"
    ],
    "correct": 3,
    "answer": "−34",
    "solution": "Divisible by 8: 64y divisible by 8 → y = 0 or 8\nDivisible by 11: (2 + 6 + y) − (x + 4) = 4 + y − x must be 0 or 11\ny = 8 gives x = 1 (y = 0 gives x = 4, value 24, not an option)\n6x − 5y = 6 − 40 = −34",
    "exam": "CHSL - 10 Mar 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 702,
    "question": "What is the value of (103² − 101²)/102?",
    "options": [
      "2",
      "4",
      "16",
      "8"
    ],
    "correct": 1,
    "answer": "4",
    "solution": "103² − 101² = (103 − 101)(103 + 101) = 2 × 204 = 408\n408 ÷ 102 = 4",
    "exam": "CHSL - 10 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 703,
    "question": "Excluding 1 and 720, what is the total number of factors of the number 720?",
    "options": [
      "27",
      "32",
      "28",
      "29"
    ],
    "correct": 2,
    "answer": "28",
    "solution": "720 = 2⁴ × 3² × 5\nNumber of factors = 5 × 3 × 2 = 30\nExcluding 1 and 720 → 28",
    "exam": "CHSL - 10 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 704,
    "question": "If four-fifths of five-sixths of one-eighth of a certain number is 4365, what is 65% of the number?",
    "options": [
      "36,375",
      "53,280",
      "34,047",
      "52,380"
    ],
    "correct": 2,
    "answer": "34,047",
    "solution": "4/5 × 5/6 × 1/8 = 1/12\nNumber = 4365 × 12 = 52,380\n65% of 52,380 = 34,047",
    "exam": "CHSL - 11 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 705,
    "question": "Find the least value for * in the number 3*7440 such that it is divisible by 12.",
    "options": [
      "0",
      "2",
      "1",
      "4"
    ],
    "correct": 0,
    "answer": "0",
    "solution": "Divisible by 4: last two digits 40, OK\nDivisible by 3: 3 + 7 + 4 + 4 + 0 = 18, so * must be 0, 3, 6 or 9\nLeast value = 0",
    "exam": "CHSL - 11 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 706,
    "question": "Simplify: [(379 + 276)² + (379 − 276)²] ÷ (379 × 379 + 276 × 276)",
    "options": [
      "2",
      "655",
      "103",
      "1"
    ],
    "correct": 0,
    "answer": "2",
    "solution": "(a + b)² + (a − b)² = 2(a² + b²)\nSo the expression = 2(a² + b²)/(a² + b²) = 2",
    "exam": "CHSL - 11 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 707,
    "question": "What is the value of p, if, 25(4 + 3p) ÷ 5 − 3 × 8 = 26?",
    "options": [
      "5",
      "4",
      "7",
      "2"
    ],
    "correct": 3,
    "answer": "2",
    "solution": "5(4 + 3p) − 24 = 26\n5(4 + 3p) = 50, so 4 + 3p = 10\np = 2",
    "exam": "CHSL - 11 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 708,
    "question": "The remainder of the term 9 + 9² + ... + 9^(2n+1) when divided by 6 is:",
    "options": [
      "1",
      "4",
      "2",
      "3"
    ],
    "correct": 3,
    "answer": "3",
    "solution": "Every power of 9 leaves remainder 3 when divided by 6\nThere are (2n + 1) terms, so the sum leaves 3(2n + 1) = 6n + 3\nRemainder = 3",
    "exam": "CHSL - 11 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 709,
    "question": "What is the difference of the largest and smallest of the given fractions? 5/11, 5/7, 3/8, 6/13",
    "options": [
      "17/56",
      "19/56",
      "1/7",
      "23/56"
    ],
    "correct": 1,
    "answer": "19/56",
    "solution": "Decimals: 5/11 ≈ 0.455, 5/7 ≈ 0.714, 3/8 = 0.375, 6/13 ≈ 0.462\nLargest = 5/7, smallest = 3/8\n5/7 − 3/8 = (40 − 21)/56 = 19/56",
    "exam": "CHSL - 13 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 710,
    "question": "What is the value of 525 + 1235 ÷ 247 − 29 × 10?",
    "options": [
      "210",
      "240",
      "220",
      "250"
    ],
    "correct": 1,
    "answer": "240",
    "solution": "1235 ÷ 247 = 5 and 29 × 10 = 290\n525 + 5 − 290 = 240",
    "exam": "CHSL - 13 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 711,
    "question": "What is the sum of all three-digit numbers that are divisible by 15?",
    "options": [
      "32850",
      "28750",
      "36825",
      "41200"
    ],
    "correct": 0,
    "answer": "32850",
    "solution": "Smallest = 105, largest = 990\nNumber of terms = (990 − 105)/15 + 1 = 60\nSum = 60/2 × (105 + 990) = 30 × 1095 = 32850",
    "exam": "CHSL - 13 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 712,
    "question": "The value of 25% of 720 + 57 ÷ 19 × 1/3 of 100/11 of 33/25 − 15% of 300 is:",
    "options": [
      "127",
      "191",
      "147",
      "157"
    ],
    "correct": 2,
    "answer": "147",
    "solution": "'of' first: 1/3 × 100/11 × 33/25 = 4\n25% of 720 = 180; 15% of 300 = 45\n57 ÷ 19 × 4 = 3 × 4 = 12\n180 + 12 − 45 = 147",
    "exam": "CHSL - 13 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 713,
    "question": "What is the value of x, if x = 0.05 × 0.36 ÷ 0.4 + 0.055 + 1.50 ÷ 0.03?",
    "options": [
      "55.1",
      "49.9",
      "50.1",
      "45.9"
    ],
    "correct": 2,
    "answer": "50.1",
    "solution": "0.05 × 0.36 = 0.018; 0.018 ÷ 0.4 = 0.045\n1.50 ÷ 0.03 = 50\nx = 0.045 + 0.055 + 50 = 50.1",
    "exam": "CHSL - 13 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 714,
    "question": "What is the value of (1665 ÷ 37) + (42 × 5)?",
    "options": [
      "285",
      "255",
      "270",
      "295"
    ],
    "correct": 1,
    "answer": "255",
    "solution": "1665 ÷ 37 = 45\n42 × 5 = 210\n45 + 210 = 255",
    "exam": "CHSL - 13 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 715,
    "question": "Which of the following statements is true?\nI. 1/2 + 1/6 + 1/12 + ...... + 1/110 < 5/6\nII. 1/3 + 1/15 + 1/35 + ...... + 1/143 > 7/13",
    "options": [
      "Only I",
      "Both I and II",
      "Only II",
      "Neither I nor II"
    ],
    "correct": 3,
    "answer": "Neither I nor II",
    "solution": "I: terms are 1/(n(n + 1)) for n = 1 to 10, sum = 1 − 1/11 = 10/11\n10/11 > 5/6, so I is false\nII: terms are 1/((2n − 1)(2n + 1)) for n = 1 to 6, sum = 1/2 × (1 − 1/13) = 6/13\n6/13 < 7/13, so II is false",
    "exam": "CHSL - 13 Mar 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 716,
    "question": "What is the value of a, if 15 + 18 ÷ 3 × 5 − 12 ÷ 4 + a = 100?",
    "options": [
      "54",
      "58",
      "48",
      "42"
    ],
    "correct": 1,
    "answer": "58",
    "solution": "18 ÷ 3 × 5 = 30; 12 ÷ 4 = 3\n15 + 30 − 3 + a = 100\na = 58",
    "exam": "CHSL - 13 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 717,
    "question": "Simplify the given expression: [(381 + 119)² + (381 − 119)²] / [(381)² + (119)²]",
    "options": [
      "−1",
      "−2",
      "1",
      "2"
    ],
    "correct": 3,
    "answer": "2",
    "solution": "(a + b)² + (a − b)² = 2(a² + b²)\nSo the expression = 2(a² + b²)/(a² + b²) = 2",
    "exam": "CHSL - 14 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 718,
    "question": "Solve (0.125 × 0.01) ÷ (0.5 × 0.005).",
    "options": [
      "0.6",
      "0.5",
      "0.8",
      "0.7"
    ],
    "correct": 1,
    "answer": "0.5",
    "solution": "0.125 × 0.01 = 0.00125\n0.5 × 0.005 = 0.0025\n0.00125 ÷ 0.0025 = 0.5",
    "exam": "CHSL - 14 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 719,
    "question": "The number 76050 is NOT divisible by which of the following numbers?",
    "options": [
      "4",
      "9",
      "3",
      "13"
    ],
    "correct": 0,
    "answer": "4",
    "solution": "Last two digits 50 are not divisible by 4, so 4 fails\nDigit sum = 18, so it is divisible by 3 and 9\n76050 = 13 × 5850, so it is divisible by 13",
    "exam": "CHSL - 14 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 720,
    "question": "Simplify: [(0.83)³ − (0.1)³] / [(0.83)² + 0.083 + 0.01] = ?",
    "options": [
      "0.98",
      "0.27",
      "0.93",
      "0.73"
    ],
    "correct": 3,
    "answer": "0.73",
    "solution": "With a = 0.83, b = 0.1: ab = 0.083, b² = 0.01\n(a³ − b³)/(a² + ab + b²) = a − b\n= 0.83 − 0.1 = 0.73",
    "exam": "CHSL - 14 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 721,
    "question": "Simplify the given expression: [(4.2)³ − 0.008] / [(4.2)² + 0.84 + 0.04]",
    "options": [
      "4",
      "−2",
      "2",
      "−4"
    ],
    "correct": 0,
    "answer": "4",
    "solution": "With a = 4.2, b = 0.2: b³ = 0.008, ab = 0.84, b² = 0.04\n(a³ − b³)/(a² + ab + b²) = a − b\n= 4.2 − 0.2 = 4",
    "exam": "CHSL - 14 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 722,
    "question": "If a 10-digit number 620x976y52 is divisible by 88, then the least value of (x² + y²) will be:",
    "options": [
      "8",
      "7",
      "11",
      "10"
    ],
    "correct": 3,
    "answer": "10",
    "solution": "Divisible by 8: y52 divisible by 8 needs 4y + 4 a multiple of 8, so y is odd.\nDivisible by 11: (6+0+9+6+5) − (2+x+7+y+2) = 15 − x − y must be 0 or 11, so x + y = 4 or 15.\nSmallest choice: x + y = 4 with y odd → (1, 3) or (3, 1)\nx² + y² = 1 + 9 = 10",
    "exam": "CHSL - 14 Aug 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 723,
    "question": "Which of the numbers amongst 25560, 35751, 48168 and 49608 is NOT divisible by 24?",
    "options": [
      "35751",
      "48168",
      "25560",
      "49608"
    ],
    "correct": 0,
    "answer": "35751",
    "solution": "A number divisible by 24 must be even (divisible by 8).\n35751 is odd, so it is not divisible by 24.\nThe others pass the tests for 8 and 3.",
    "exam": "CHSL - 14 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 724,
    "question": "How many composite numbers are there between 23 and 43?",
    "options": [
      "7",
      "14",
      "15",
      "18"
    ],
    "correct": 2,
    "answer": "15",
    "solution": "Numbers between 23 and 43: 24 to 42, which is 19 numbers\nPrimes among them: 29, 31, 37, 41 (4 numbers)\nComposite = 19 − 4 = 15",
    "exam": "CHSL - 14 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 725,
    "question": "What is the sum of the largest and the smallest of the given fractions?\n6/5, 11/15, 4/7, 5/13",
    "options": [
      "97/65",
      "61/65",
      "94/65",
      "103/65"
    ],
    "correct": 3,
    "answer": "103/65",
    "solution": "Decimals: 6/5 = 1.2, 11/15 ≈ 0.73, 4/7 ≈ 0.57, 5/13 ≈ 0.38\nLargest = 6/5, smallest = 5/13\nSum = 78/65 + 25/65 = 103/65",
    "exam": "CHSL - 14 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 726,
    "question": "What is the value of (2² + 1)(2⁴ + 1)(2⁸ + 1)(2^16 + 1) …… (2^128 + 1)?",
    "options": [
      "(2^256 − 1)/2",
      "(2^256 − 1)/3",
      "2^256 − 1",
      "(2^256 − 1)/4"
    ],
    "correct": 1,
    "answer": "(2^256 − 1)/3",
    "solution": "Multiply and divide by (2² − 1) = 3.\n(2² − 1)(2² + 1) = 2⁴ − 1, then (2⁴ − 1)(2⁴ + 1) = 2⁸ − 1, and so on.\nThe chain ends at 2^256 − 1.\nValue = (2^256 − 1)/3",
    "exam": "CHSL - 14 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 727,
    "question": "What is the value of the expression 1 − 7 + 2 − 8 + 3 − 9 + 4 − 10 + …… to 100 terms?",
    "options": [
      "−200",
      "−360",
      "−300",
      "−240"
    ],
    "correct": 2,
    "answer": "−300",
    "solution": "Group in pairs: (1 − 7), (2 − 8), (3 − 9), … each = −6\n100 terms make 50 pairs\nSum = 50 × (−6) = −300",
    "exam": "CHSL - 14 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 728,
    "question": "How many prime numbers are there between 100 and 120?",
    "options": [
      "6",
      "7",
      "5",
      "4"
    ],
    "correct": 2,
    "answer": "5",
    "solution": "Primes between 100 and 120: 101, 103, 107, 109, 113\nCount = 5",
    "exam": "CHSL - 14 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 729,
    "question": "What is the value of 3126 ÷ 4 of 521 + 5 × 3?",
    "options": [
      "15.5",
      "14.5",
      "13.5",
      "16.5"
    ],
    "correct": 3,
    "answer": "16.5",
    "solution": "'of' first: 4 of 521 = 2084\n3126 ÷ 2084 = 1.5\n1.5 + 15 = 16.5",
    "exam": "CHSL - 14 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 730,
    "question": "If the sum of three consecutive composite numbers is 36, then what is the product of the three numbers?",
    "options": [
      "1460",
      "1750",
      "1680",
      "1820"
    ],
    "correct": 2,
    "answer": "1680",
    "solution": "Composite numbers in order: …, 9, 10, 12, 14, 15, … (11 and 13 are prime)\n10 + 12 + 14 = 36\nProduct = 10 × 12 × 14 = 1680",
    "exam": "CHSL - 14 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 731,
    "question": "What are the last three digit of the multiplication 654321 × 123456?",
    "options": [
      "376",
      "344",
      "324",
      "352"
    ],
    "correct": 0,
    "answer": "376",
    "solution": "Only the last three digits of each number matter: 321 × 456\n321 × 456 = 146376\nLast three digits = 376",
    "exam": "CHSL - 14 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 732,
    "question": "What is the value of (7 × 4 ÷ 8)/(5 × 25 ÷ 125) + (5 × 4 ÷ 8)/(8 × 4 ÷ 16) − (7 × 4 ÷ 2)/(8 × 7 ÷ 4)?",
    "options": [
      "4",
      "13/4",
      "15/4",
      "9/2"
    ],
    "correct": 2,
    "answer": "15/4",
    "solution": "First term = 3.5 ÷ 1 = 7/2\nSecond term = 2.5 ÷ 2 = 5/4\nThird term = 14 ÷ 14 = 1\nValue = 7/2 + 5/4 − 1 = 15/4",
    "exam": "CHSL - 14 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 733,
    "question": "What is the value of [(0.91)³ + (0.09)³] / [(0.91)² − 0.0819 + (0.09)²]?",
    "options": [
      "1",
      "5",
      "4",
      "6"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "Here 0.0819 = 0.91 × 0.09, so with a = 0.91, b = 0.09\nExpression = (a³ + b³)/(a² − ab + b²) = a + b\n= 0.91 + 0.09 = 1",
    "exam": "CHSL - 15 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 734,
    "question": "What is the sum of all two digit even numbers?",
    "options": [
      "2520",
      "2470",
      "2430",
      "2410"
    ],
    "correct": 2,
    "answer": "2430",
    "solution": "Two digit even numbers: 10, 12, ..., 98\nNumber of terms = (98 − 10)/2 + 1 = 45\nSum = 45 × (10 + 98)/2 = 45 × 54 = 2430",
    "exam": "CHSL - 15 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 735,
    "question": "The value of 117 ÷ 45 of (1/5) + (12/5) × (20/3) is:",
    "options": [
      "28",
      "29",
      "31",
      "27"
    ],
    "correct": 1,
    "answer": "29",
    "solution": "'of' first: 45 of 1/5 = 9\n117 ÷ 9 = 13\n(12/5) × (20/3) = 16\nValue = 13 + 16 = 29",
    "exam": "CHSL - 15 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 736,
    "question": "If 7A425B is divisible by 36, then what is the value of A − B?",
    "options": [
      "0",
      "5",
      "1",
      "2"
    ],
    "correct": 1,
    "answer": "5",
    "solution": "Divisible by 4: 5B must be divisible by 4, so B = 2 or 6\nDivisible by 9: 7 + A + 4 + 2 + 5 + B = 18 + A + B must be a multiple of 9\nB = 2 gives A = 7, so A − B = 5 (B = 6 gives A = 3, A − B = −3, not an option)\nA − B = 5",
    "exam": "CHSL - 15 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 737,
    "question": "What is the total number of factors of the number 840 except 1 and the number itself?",
    "options": [
      "29",
      "30",
      "28",
      "31"
    ],
    "correct": 1,
    "answer": "30",
    "solution": "840 = 2³ × 3 × 5 × 7\nNumber of factors = 4 × 2 × 2 × 2 = 32\nExcluding 1 and 840: 32 − 2 = 30",
    "exam": "CHSL - 15 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 738,
    "question": "The value of 32 + 12 × 36 ÷ 4 + 4 − 22 ÷ 11 × 3 is:",
    "options": [
      "142",
      "138",
      "130",
      "150"
    ],
    "correct": 1,
    "answer": "138",
    "solution": "12 × 36 ÷ 4 = 108\n22 ÷ 11 × 3 = 6\n32 + 108 + 4 − 6 = 138",
    "exam": "CHSL - 15 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 739,
    "question": "XY7B is a 4 digit number divisible by 4. What is the largest value of B?",
    "options": [
      "6",
      "2",
      "8",
      "0"
    ],
    "correct": 0,
    "answer": "6",
    "solution": "The last two digits 7B must be divisible by 4\n72 and 76 work; 78 does not\nLargest B = 6",
    "exam": "CHSL - 15 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 740,
    "question": "What is the value of (5/3 of 1/4 × 24/5 − 1/5 of 25/8 × 24/5) / (5/12 of 3/4 × 4/3 + 3/4 of 12/5 × 5/6)?",
    "options": [
      "−24/23",
      "−12/23",
      "−25/46",
      "−28/23"
    ],
    "correct": 1,
    "answer": "−12/23",
    "solution": "Numerator: (5/12) × 24/5 − (5/8) × 24/5 = 2 − 3 = −1\nDenominator: (5/16) × 4/3 + (9/5) × 5/6 = 5/12 + 3/2 = 23/12\nValue = −1 ÷ 23/12 = −12/23",
    "exam": "CHSL - 15 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 741,
    "question": "What is the value of 2160 × 3 ÷ 144 + 13 − 2?",
    "options": [
      "56",
      "57",
      "59",
      "54"
    ],
    "correct": 0,
    "answer": "56",
    "solution": "2160 × 3 = 6480, 6480 ÷ 144 = 45\n45 + 13 − 2 = 56",
    "exam": "CHSL - 15 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 742,
    "question": "What is the value of (8×5÷25)/(7÷14×2) − (14÷7−5)/(7÷14−25)?",
    "options": [
      "362/245",
      "115/245",
      "306/245",
      "106/245"
    ],
    "correct": 0,
    "answer": "362/245",
    "solution": "First fraction: (40÷25)/(0.5×2) = 1.6/1 = 8/5.\nSecond fraction: (2 − 5)/(0.5 − 25) = −3/−24.5 = 6/49.\n8/5 − 6/49 = (392 − 30)/245 = 362/245.",
    "exam": "CHSL - 16 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 743,
    "question": "How many numbers are there between 501 and 701 which are divisible by 10 but are not divisible by 3?",
    "options": [
      "20",
      "14",
      "15",
      "13"
    ],
    "correct": 3,
    "answer": "13",
    "solution": "Multiples of 10 from 510 to 700: 20 numbers.\nOf these, multiples of 30: 510, 540, …, 690 = 7 numbers.\nRequired = 20 − 7 = 13.",
    "exam": "CHSL - 16 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 744,
    "question": "How many numbers from 17 to 457 are divisible by both 5 and 3?",
    "options": [
      "33",
      "29",
      "35",
      "30"
    ],
    "correct": 1,
    "answer": "29",
    "solution": "Divisible by both means divisible by 15.\nMultiples of 15 from 30 to 450: 15 × 2 to 15 × 30.\nCount = 30 − 2 + 1 = 29.",
    "exam": "CHSL - 16 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 745,
    "question": "The product of two consecutive prime numbers is 7387. What is the difference between these two numbers?",
    "options": [
      "6",
      "4",
      "2",
      "3"
    ],
    "correct": 0,
    "answer": "6",
    "solution": "√7387 ≈ 86, so test primes near 86.\n7387 = 83 × 89, and 83 and 89 are consecutive primes.\nDifference = 89 − 83 = 6.",
    "exam": "CHSL - 16 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 746,
    "question": "What is the value of (15÷5×3−12×12÷6+15÷5×6)/(18÷3×5−12÷6×5+18÷9×5)?",
    "options": [
      "1/20",
      "1/5",
      "1/15",
      "1/10"
    ],
    "correct": 3,
    "answer": "1/10",
    "solution": "Numerator = 9 − 24 + 18 = 3.\nDenominator = 30 − 10 + 10 = 30.\nValue = 3/30 = 1/10.",
    "exam": "CHSL - 16 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 747,
    "question": "If the 4-digit number 48ab is divisible by 2, 5 and 7, then what is the value of (10a − b)?",
    "options": [
      "20",
      "30",
      "0",
      "10"
    ],
    "correct": 1,
    "answer": "30",
    "solution": "Divisible by 2 and 5 means b = 0.\n48a0 divisible by 7 means 48a is divisible by 7; 483 = 7 × 69, so a = 3.\n10a − b = 30.",
    "exam": "CHSL - 16 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 748,
    "question": "How many numbers are there between 201 and 401 which are divisible by 5 but not by 4?",
    "options": [
      "30",
      "20",
      "40",
      "45"
    ],
    "correct": 0,
    "answer": "30",
    "solution": "Multiples of 5 from 205 to 400: 40 numbers.\nMultiples of 20 among them (220 to 400): 10 numbers.\nRequired = 40 − 10 = 30.",
    "exam": "CHSL - 16 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 749,
    "question": "If 3/2 × 7/3 ÷ 7/6 + 1/4 = 1/x, what is the value of x?",
    "options": [
      "7/12",
      "4/13",
      "13/4",
      "6/7"
    ],
    "correct": 1,
    "answer": "4/13",
    "solution": "3/2 × 7/3 = 7/2; 7/2 ÷ 7/6 = 3.\n3 + 1/4 = 13/4 = 1/x.\nx = 4/13.",
    "exam": "CHSL - 16 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 750,
    "question": "The six-digit number N = 4a6b9c is divisible by 99, then the maximum sum of the digits of N is:",
    "options": [
      "18",
      "36",
      "45",
      "27"
    ],
    "correct": 3,
    "answer": "27",
    "solution": "Divisible by 9: 19 + a + b + c is a multiple of 9, so a + b + c = 8, 17 or 26.\nDivisible by 11: (4 + 6 + 9) − (a + b + c) is a multiple of 11, so a + b + c = 8 or 19.\nOnly a + b + c = 8 works, so digit sum = 19 + 8 = 27.",
    "exam": "CHSL - 17 Aug 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 751,
    "question": "The value of (2 + 7 × 7 ÷ 9 of 9 + 6 ÷ 6 × 2) / (4 ÷ 4 of 5 + 7 × 7 ÷ 7 − 6 + 4) is:",
    "options": [
      "1734/2407",
      "1865/2106",
      "1857/2507",
      "1664/2305"
    ],
    "correct": 1,
    "answer": "1865/2106",
    "solution": "Numerator: 9 of 9 = 81, so 2 + 49/81 + 2 = 373/81\nDenominator: 4 of 5 = 20, so 4/20 + 7 − 6 + 4 = 1/5 + 5 = 26/5\nValue = (373/81) × (5/26) = 1865/2106",
    "exam": "CHSL - 17 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 752,
    "question": "Simplify the expression: (143 × 143 + 143 × 139 + 139 × 139)/(143 × 143 × 143 − 139 × 139 × 139)",
    "options": [
      "1/2",
      "282",
      "1/4",
      "4"
    ],
    "correct": 2,
    "answer": "1/4",
    "solution": "Let a = 143, b = 139\nExpression = (a² + ab + b²)/(a³ − b³)\na³ − b³ = (a − b)(a² + ab + b²), so value = 1/(a − b)\n= 1/(143 − 139) = 1/4",
    "exam": "CHSL - 17 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 753,
    "question": "Simplify the following: 18 × [24 ÷ 70 × {25 × 49 ÷ (5 × 7)}]",
    "options": [
      "218",
      "216",
      "215",
      "220"
    ],
    "correct": 1,
    "answer": "216",
    "solution": "25 × 49 ÷ 35 = 35\n24 ÷ 70 × 35 = 12\n18 × 12 = 216",
    "exam": "CHSL - 17 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 754,
    "question": "What is the sum of all two digit odd numbers?",
    "options": [
      "2375",
      "2475",
      "2325",
      "2425"
    ],
    "correct": 1,
    "answer": "2475",
    "solution": "Two-digit odd numbers: 11, 13, …, 99, which is 45 numbers\nSum = 45 × (11 + 99)/2 = 45 × 55 = 2475",
    "exam": "CHSL - 17 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 755,
    "question": "Find the value of 15 − 3 of 12 ÷ 2 + 3 of 2 ÷ 2",
    "options": [
      "75",
      "16",
      "57",
      "0"
    ],
    "correct": 3,
    "answer": "0",
    "solution": "Do 'of' first: 3 of 12 = 36, 3 of 2 = 6\n15 − 36 ÷ 2 + 6 ÷ 2 = 15 − 18 + 3\n= 0",
    "exam": "CHSL - 17 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 756,
    "question": "6m61 is divisible by 11. What is the value of m?",
    "options": [
      "0",
      "4",
      "3",
      "5"
    ],
    "correct": 0,
    "answer": "0",
    "solution": "Rule of 11: (sum of alternate digits) difference must be 0 or a multiple of 11\n(1 + m) − (6 + 6) = m − 11\nm − 11 is a multiple of 11 for digit m only when m = 0",
    "exam": "CHSL - 17 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 757,
    "question": "What is the value of (5/6 of 1/3 × 12/25 − 1/3 of 5/6 × 18/25)/(25/12 of 1/6 × 2/5 + 3/8 of 12/25 × 5/6)?",
    "options": [
      "−3/13",
      "−5/13",
      "−8/25",
      "−3/25"
    ],
    "correct": 0,
    "answer": "−3/13",
    "solution": "Numerator: 5/18 × 12/25 − 5/18 × 18/25 = 2/15 − 1/5 = −1/15\nDenominator: 25/72 × 2/5 + 9/50 × 5/6 = 5/36 + 3/20 = 13/45\nValue = (−1/15) × (45/13) = −3/13",
    "exam": "CHSL - 17 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 758,
    "question": "What is the value of (7 of 14 ÷ 4)/(5 × 4 ÷ 2) + (6 ÷ 12 × 3)/(5 ÷ 25 × 2) + (15 ÷ 5 × 6)/(5 × 15 ÷ 6)?",
    "options": [
      "7.64",
      "7.44",
      "7.62",
      "7.22"
    ],
    "correct": 0,
    "answer": "7.64",
    "solution": "First term: (98 ÷ 4)/10 = 24.5/10 = 2.45\nSecond term: 1.5/0.4 = 3.75\nThird term: 18/12.5 = 1.44\nSum = 2.45 + 3.75 + 1.44 = 7.64",
    "exam": "CHSL - 17 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 759,
    "question": "What is the value of 98² − 97² + 96² − 95² + 94² − 93² + …… 12² − 11²?",
    "options": [
      "4725",
      "4796",
      "4851",
      "4926"
    ],
    "correct": 1,
    "answer": "4796",
    "solution": "a² − b² = (a + b)(a − b) = a + b when a − b = 1\nSum = 98 + 97 + 96 + … + 11\n= (98 + 11) × 88/2 = 109 × 44 = 4796",
    "exam": "CHSL - 17 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 760,
    "question": "What is the value of 1440 − 200 ÷ 50 × 2 + 3?",
    "options": [
      "1420",
      "1440",
      "1435",
      "1444"
    ],
    "correct": 2,
    "answer": "1435",
    "solution": "200 ÷ 50 = 4, then 4 × 2 = 8\n1440 − 8 + 3 = 1435",
    "exam": "CHSL - 17 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 761,
    "question": "What is the value of (5/12 of 6/25 − 5/6 × 12/33 + 5/11 ÷ 25/33)/(1/6 ÷ 1/2 + 1/6 × 1/2 − 1/2 of 1/6)?",
    "options": [
      "131/110",
      "125/117",
      "121/112",
      "133/115"
    ],
    "correct": 0,
    "answer": "131/110",
    "solution": "Numerator: 1/10 − 10/33 + 3/5 = (33 − 100 + 198)/330 = 131/330\nDenominator: 1/3 + 1/12 − 1/12 = 1/3\nValue = 131/330 × 3 = 131/110",
    "exam": "CHSL - 17 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 762,
    "question": "What is the sum of all three digits numbers which one divisible by 20?",
    "options": [
      "21400",
      "24300",
      "25800",
      "22500"
    ],
    "correct": 1,
    "answer": "24300",
    "solution": "Numbers: 100, 120, …, 980\nCount = (980 − 100)/20 + 1 = 45\nSum = 45 × (100 + 980)/2 = 45 × 540 = 24300",
    "exam": "CHSL - 20 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 763,
    "question": "If 1/4 of 4/5 + 9/2 of 17/3 − 3/10 = p, then what is the value of p?",
    "options": [
      "127/5",
      "177/5",
      "255/2",
      "51/2"
    ],
    "correct": 0,
    "answer": "127/5",
    "solution": "1/4 of 4/5 = 1/5 = 2/10\n9/2 of 17/3 = 51/2 = 255/10\np = (2 + 255 − 3)/10 = 254/10 = 127/5",
    "exam": "CHSL - 20 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 764,
    "question": "Which of the following statement is true?\nI. 1/2 + 1/6 + 1/12 = 3/4\nII. 1/6 + 1/12 + 1/20 = 3/5",
    "options": [
      "Neither I nor II",
      "Only II",
      "Only I",
      "Both I and II"
    ],
    "correct": 2,
    "answer": "Only I",
    "solution": "I: 6/12 + 2/12 + 1/12 = 9/12 = 3/4, true\nII: 10/60 + 5/60 + 3/60 = 18/60 = 3/10, not 3/5\nOnly I is true",
    "exam": "CHSL - 20 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 765,
    "question": "What is the least possible value of p for which a number 84pp153p is divisible by 9?",
    "options": [
      "2",
      "1",
      "7",
      "5"
    ],
    "correct": 0,
    "answer": "2",
    "solution": "Digit sum = 8 + 4 + 1 + 5 + 3 + 3p = 21 + 3p\n21 + 3p must be a multiple of 9\nLeast p = 2 (sum 27)",
    "exam": "CHSL - 20 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 766,
    "question": "The value of [(24 − 12) ÷ 4] + [81 − 48 ÷ 12 of 2] is",
    "options": [
      "67",
      "73",
      "35",
      "82"
    ],
    "correct": 3,
    "answer": "82",
    "solution": "First bracket: 12 ÷ 4 = 3\nSecond bracket: 12 of 2 = 24, 48 ÷ 24 = 2, 81 − 2 = 79\nTotal = 3 + 79 = 82",
    "exam": "CHSL - 20 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 767,
    "question": "What is the value of 512 × 3 − 25 ÷ 15 × 9?",
    "options": [
      "1521",
      "1425",
      "1486",
      "1536"
    ],
    "correct": 0,
    "answer": "1521",
    "solution": "512 × 3 = 1536\n25 ÷ 15 × 9 = (5/3) × 9 = 15\n1536 − 15 = 1521",
    "exam": "CHSL - 20 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 768,
    "question": "If 73A215 is divisible by 11 and 56B26 is divisible by 9, then what is the value of A + B?",
    "options": [
      "10",
      "9",
      "11",
      "7"
    ],
    "correct": 0,
    "answer": "10",
    "solution": "For 11: (5 + 2 + 3) − (1 + A + 7) = 2 − A must be 0 or a multiple of 11, so A = 2\nFor 9: 5 + 6 + B + 2 + 6 = 19 + B must be a multiple of 9, so B = 8\nA + B = 10",
    "exam": "CHSL - 20 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 769,
    "question": "Simplify: 60% of 870 − √1444 + 18 × 19",
    "options": [
      "826",
      "842",
      "786",
      "700"
    ],
    "correct": 0,
    "answer": "826",
    "solution": "60% of 870 = 522\n√1444 = 38, 18 × 19 = 342\n522 − 38 + 342 = 826",
    "exam": "CHSL - 20 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 770,
    "question": "The value of 25 ÷ 10 − (7/4 × 1/3) of 6/5 + 14/3 × 9/10 + (1/5 ÷ 1/25) is:",
    "options": [
      "9",
      "15",
      "11",
      "7"
    ],
    "correct": 2,
    "answer": "11",
    "solution": "Brackets: 7/12 and 1/5 ÷ 1/25 = 5\n'of' next: 7/12 × 6/5 = 7/10\n25 ÷ 10 = 2.5, 14/3 × 9/10 = 4.2\n2.5 − 0.7 + 4.2 + 5 = 11",
    "exam": "CHSL - 21 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 771,
    "question": "What is the value of 224 of 4 ÷ 7 − 250 × 3?",
    "options": [
      "−524",
      "−486",
      "−588",
      "−622"
    ],
    "correct": 3,
    "answer": "−622",
    "solution": "'of' first: 224 × 4 = 896\n896 ÷ 7 = 128\n250 × 3 = 750\n128 − 750 = −622",
    "exam": "CHSL - 21 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 772,
    "question": "What is the sum of all three digit numbers which are divisible by 20?",
    "options": [
      "19400",
      "20500",
      "24300",
      "21800"
    ],
    "correct": 2,
    "answer": "24300",
    "solution": "Numbers: 100, 120, …, 980\nCount = (980 − 100)/20 + 1 = 45\nSum = 45 × (100 + 980)/2 = 45 × 540 = 24300",
    "exam": "CHSL - 21 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 773,
    "question": "What is the value of (3/4 ÷ 9/64 + 7/11 × 121/14 − 9/13 × 65/36) ÷ (1/2 ÷ 4/5 + 3/4 × 16/15)?",
    "options": [
      "1169/143",
      "1150/171",
      "1413/157",
      "1216/141"
    ],
    "correct": 1,
    "answer": "1150/171",
    "solution": "Numerator: 16/3 + 11/2 − 5/4 = (64 + 66 − 15)/12 = 115/12\nDenominator: 5/8 + 4/5 = 57/40\nValue = 115/12 × 40/57 = 1150/171",
    "exam": "CHSL - 21 Mar 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 774,
    "question": "What is the value of 4² − 3² + 6² − 5² + 8² − 7² + …… + 92² − 91²?",
    "options": [
      "4272",
      "4280",
      "4278",
      "4275"
    ],
    "correct": 3,
    "answer": "4275",
    "solution": "(n + 1)² − n² = 2n + 1, so the terms are 7, 11, 15, …, 183\nNumber of terms = (183 − 7)/4 + 1 = 45\nSum = 45 × (7 + 183)/2 = 45 × 95 = 4275",
    "exam": "CHSL - 21 Mar 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 775,
    "question": "If A = (18 ÷ 9 × 4)/(15 ÷ 3 × 5) and B = (18 ÷ 36 × 3 + 5 × 1 − 6)/(18 ÷ 6 × 20 − 3 × 4 + 12), then what is the value of (A + B)?",
    "options": [
      "137/600",
      "23/100",
      "187/600",
      "197/600"
    ],
    "correct": 3,
    "answer": "197/600",
    "solution": "A = 8/25\nB numerator = 1.5 + 5 − 6 = 0.5; denominator = 60 − 12 + 12 = 60; B = 1/120\nA + B = 192/600 + 5/600 = 197/600",
    "exam": "CHSL - 21 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 776,
    "question": "Which of the following is largest among (125)^(1/6), (11)^(1/3), (12)^(1/6), (5)^(1/4)?",
    "options": [
      "(12)^(1/6)",
      "(11)^(1/3)",
      "(125)^(1/6)",
      "(5)^(1/4)"
    ],
    "correct": 2,
    "answer": "(125)^(1/6)",
    "solution": "Raise each to the power 12\n125² = 15625, 11⁴ = 14641, 12² = 144, 5³ = 125\nLargest is (125)^(1/6)",
    "exam": "CHSL - 21 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 777,
    "question": "Which of the following statement is true?\nI. 5/11 > 5/6\nII. 5/9 > 8/9\nIII. 5/6 > 4/5",
    "options": [
      "Only III",
      "Both I and II",
      "Only II",
      "Only I"
    ],
    "correct": 0,
    "answer": "Only III",
    "solution": "I: same numerator, larger denominator is smaller, so 5/11 < 5/6 (false)\nII: same denominator, 5 < 8 (false)\nIII: 5/6 = 0.833 > 0.8 = 4/5 (true)",
    "exam": "CHSL - 21 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 778,
    "question": "What is the sum of all two digit numbers which are divisible by 9?",
    "options": [
      "565",
      "535",
      "585",
      "475"
    ],
    "correct": 2,
    "answer": "585",
    "solution": "Numbers: 18, 27, …, 99 (10 terms)\nSum = 10 × (18 + 99)/2 = 585",
    "exam": "CHSL - 21 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 779,
    "question": "The value of 2 3/5 ÷ [2 1/3 ÷ {4 1/3 − (2 1/2 + 2/3)}] is equal to:",
    "options": [
      "1 3/10",
      "2 7/10",
      "2 3/7",
      "1 3/7"
    ],
    "correct": 0,
    "answer": "1 3/10",
    "solution": "2 1/2 + 2/3 = 19/6\n4 1/3 − 19/6 = 7/6\n7/3 ÷ 7/6 = 2\n13/5 ÷ 2 = 13/10 = 1 3/10",
    "exam": "CHSL - 7 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 780,
    "question": "What is the least number that must be added to the greatest 6-digit number so that the sum will be exactly divisible by 294?",
    "options": [
      "234",
      "194",
      "269",
      "189"
    ],
    "correct": 3,
    "answer": "189",
    "solution": "Greatest 6-digit number = 999999\n999999 = 294 × 3401 + 105\nAdd 294 − 105 = 189",
    "exam": "CHSL - 7 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 781,
    "question": "If in the equation given below the mathematical signs '+' is replaced by '÷', '−' by '×', '÷' by '−' and '×' by '+', then what will be the value of the equation?\n87 × 256 + 16 − 77 ÷ 1359",
    "options": [
      "−20",
      "40",
      "20",
      "−40"
    ],
    "correct": 3,
    "answer": "−40",
    "solution": "New expression: 87 + 256 ÷ 16 × 77 − 1359\n256 ÷ 16 = 16, 16 × 77 = 1232\n87 + 1232 − 1359 = −40",
    "exam": "CHSL - 7 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 782,
    "question": "Simplify the following expression.\n(0.96 × 0.96 × 0.96 + 0.04 × 0.04 × 0.04)/(0.96 × 0.96 − 0.96 × 0.04 + 0.04 × 0.04)",
    "options": [
      "0",
      "0.82",
      "2",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "(a³ + b³)/(a² − ab + b²) = a + b\n= 0.96 + 0.04 = 1",
    "exam": "CHSL - 7 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 783,
    "question": "In a division sum, the divisor is 11 times the quotient and 5 times the remainder. If the remainder is 44, then the dividend is:",
    "options": [
      "8888",
      "4448",
      "8444",
      "4444"
    ],
    "correct": 3,
    "answer": "4444",
    "solution": "Divisor = 5 × 44 = 220\nQuotient = 220/11 = 20\nDividend = 220 × 20 + 44 = 4444",
    "exam": "CHSL - 7 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 784,
    "question": "Which of the following sets is such that all its elements are divisors of the number 2520?",
    "options": [
      "12, 49, 18",
      "8, 9, 7",
      "16, 15, 14",
      "21, 10, 25"
    ],
    "correct": 1,
    "answer": "8, 9, 7",
    "solution": "2520 = 2³ × 3² × 5 × 7\n49, 16 and 25 do not divide 2520\n8, 9 and 7 all divide it",
    "exam": "CHSL - 8 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 785,
    "question": "What is the remainder when 3^8 is divided by 7?",
    "options": [
      "5",
      "4",
      "6",
      "2"
    ],
    "correct": 3,
    "answer": "2",
    "solution": "3³ = 27 ≡ 6 ≡ −1 (mod 7), so 3⁶ ≡ 1\n3⁸ = 3⁶ × 3² ≡ 9 ≡ 2 (mod 7)",
    "exam": "CHSL - 8 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 786,
    "question": "Simplify the given expression: [(0.25)⁴ + 2 × (0.25)² + 1 − (0.25)²] / [(0.25)² + 0.25 + 1]",
    "options": [
      "0.6755",
      "0.9025",
      "0.8125",
      "0.7835"
    ],
    "correct": 2,
    "answer": "0.8125",
    "solution": "Let a = 0.25. Numerator = a⁴ + a² + 1 = (a² + a + 1)(a² − a + 1)\nExpression = a² − a + 1\n= 0.0625 − 0.25 + 1 = 0.8125",
    "exam": "CHSL - 8 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 787,
    "question": "Two numbers, when divided by a certain divisor, leave the remainder 57. When the sum of the two numbers is divided by the same divisor, the remainder is 49. The divisor is:",
    "options": [
      "56",
      "57",
      "49",
      "65"
    ],
    "correct": 3,
    "answer": "65",
    "solution": "Sum of remainders = 57 + 57 = 114\nDivisor = 114 − 49 = 65",
    "exam": "CHSL - 8 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 788,
    "question": "The value of (3 + 8 × 8 ÷ 8 of 8 + 7 ÷ 7 × 2) / (5 ÷ 5 of 4 + 3 × 3 ÷ 3 − 3 + 2) is:",
    "options": [
      "1 3/5",
      "2 2/3",
      "1 4/7",
      "2 3/7"
    ],
    "correct": 1,
    "answer": "2 2/3",
    "solution": "'of' first: 8 of 8 = 64 and 5 of 4 = 20\nNumerator = 3 + 64 ÷ 64 + 1 × 2 = 6\nDenominator = 5 ÷ 20 + 3 − 3 + 2 = 2.25\nValue = 6 ÷ 2.25 = 2 2/3",
    "exam": "CHSL - 8 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 789,
    "question": "Evaluate (√3 + √2)/(√3 − √2), given that √6 = 2.45.",
    "options": [
      "7.7",
      "9.9",
      "8.8",
      "6.6"
    ],
    "correct": 1,
    "answer": "9.9",
    "solution": "Multiply top and bottom by (√3 + √2)\n= (√3 + √2)²/(3 − 2) = 5 + 2√6\n= 5 + 4.9 = 9.9",
    "exam": "CHSL - 8 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 790,
    "question": "If 7 divides the integer n, then the remainder is 2. What will be the remainder if 9n is divided by 7?",
    "options": [
      "3",
      "5",
      "1",
      "4"
    ],
    "correct": 3,
    "answer": "4",
    "solution": "n ≡ 2 (mod 7)\n9n ≡ 9 × 2 = 18 ≡ 4 (mod 7)",
    "exam": "CHSL - 9 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 791,
    "question": "Simplify the given expression: (0.24 × 0.24 × 0.24 − 0.008)/(0.24 × 0.24 + 0.048 + 0.04)",
    "options": [
      "0.04",
      "0.02",
      "0.01",
      "0.03"
    ],
    "correct": 0,
    "answer": "0.04",
    "solution": "Let a = 0.24 and b = 0.2: 0.008 = b³, 0.048 = ab, 0.04 = b²\nExpression = (a³ − b³)/(a² + ab + b²) = a − b\n= 0.24 − 0.2 = 0.04",
    "exam": "CHSL - 9 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 792,
    "question": "What will be the greatest number 32a78b, which is divisible by 3 but NOT divisible by 9? (Where a and b are single digit numbers).",
    "options": [
      "324781",
      "329787",
      "326787",
      "329784"
    ],
    "correct": 3,
    "answer": "329784",
    "solution": "Digit sum = 20 + a + b; take a = 9 for the greatest number\nb = 9, 8, 7, 6, 5 give sums 38, 37, 36, 35, 34: 36 is divisible by 9, others not by 3\nb = 4 gives 33: divisible by 3, not by 9\nNumber = 329784",
    "exam": "CHSL - 9 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 793,
    "question": "Simplify:\n[1/5 of (35 − 5) + 4]² − [9 − {7 + (2 − 3)} + 5]²",
    "options": [
      "100",
      "36",
      "25",
      "64"
    ],
    "correct": 1,
    "answer": "36",
    "solution": "First bracket: 1/5 of 30 = 6, 6 + 4 = 10, 10² = 100.\nSecond bracket: 7 + (−1) = 6, 9 − 6 + 5 = 8, 8² = 64.\n100 − 64 = 36.",
    "exam": "CHSL - 9 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 794,
    "question": "Find the value of the given expression.\n(2 1/2 ÷ 1 7/8) ÷ (9 3/8 ÷ 11 2/3 of 1/8)",
    "options": [
      "33/135",
      "11/135",
      "28/135",
      "57/135"
    ],
    "correct": 2,
    "answer": "28/135",
    "solution": "First bracket: 5/2 ÷ 15/8 = 5/2 × 8/15 = 4/3.\n'of' first: 35/3 × 1/8 = 35/24; then 75/8 ÷ 35/24 = 75/8 × 24/35 = 45/7.\n4/3 ÷ 45/7 = 28/135.",
    "exam": "CHSL - 9 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 795,
    "question": "What is the value of (5/2 ÷ 2/5 × 1/5 − 1/5 ÷ 3/5 × 5/2)/(2/5 ÷ 1/5 − 1/2 × 5/2 ÷ 25/4 + 1/2 ÷ 2/5 × 1/5)?",
    "options": [
      "31/127",
      "32/127",
      "28/125",
      "25/123"
    ],
    "correct": 3,
    "answer": "25/123",
    "solution": "Numerator: 25/4 × 1/5 − 1/3 × 5/2 = 5/4 − 5/6 = 5/12.\nDenominator: 2 − 5/4 × 4/25 + 5/4 × 1/5 = 2 − 1/5 + 1/4 = 41/20.\n5/12 ÷ 41/20 = 100/492 = 25/123.",
    "exam": "CHSL - 9 Mar 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 796,
    "question": "What is the value of 44 × 12 − (25 + 13 × 10)?",
    "options": [
      "613",
      "633",
      "573",
      "373"
    ],
    "correct": 3,
    "answer": "373",
    "solution": "44 × 12 = 528.\n25 + 130 = 155.\n528 − 155 = 373.",
    "exam": "CHSL - 9 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 797,
    "question": "What is the value of the expression 1 − 2 + 3 − 4 + 5 − 6 ….. to 100 terms?",
    "options": [
      "−50",
      "−55",
      "−49",
      "−60"
    ],
    "correct": 0,
    "answer": "−50",
    "solution": "Group in pairs: (1 − 2) + (3 − 4) + … gives 50 pairs.\nEach pair = −1, so total = −50.",
    "exam": "CHSL - 9 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 798,
    "question": "What is the value of (1/1 ÷ 1/2 × 1/2 + 1/2 × 1/2 ÷ 1/2)/(1/4 × 1/4 ÷ 1/2 + 1/4 ÷ 1/4 × 1/2 − 1/4 ÷ 1/2 × 1/2)?",
    "options": [
      "8",
      "2",
      "4",
      "1"
    ],
    "correct": 2,
    "answer": "4",
    "solution": "Numerator: 2 × 1/2 + 1/4 ÷ 1/2 = 1 + 1/2 = 3/2.\nDenominator: 1/16 × 2 + 1 × 1/2 − 1/2 × 1/2 = 1/8 + 1/2 − 1/4 = 3/8.\n3/2 ÷ 3/8 = 4.",
    "exam": "CHSL - 9 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 799,
    "question": "If 5A72B is divisible by 11, then what is the value of B − A?",
    "options": [
      "3",
      "2",
      "1",
      "4"
    ],
    "correct": 2,
    "answer": "1",
    "solution": "Alternate digit sums: (5 + 7 + B) − (A + 2) = 10 + B − A.\nThis must be 0 or a multiple of 11; with digits it must be 11.\nSo B − A = 1.",
    "exam": "CHSL - 9 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 800,
    "question": "What is the value of (1/2 + 3/4 ÷ 1/4 + 3/4 ÷ 1/2 + 1/4)/(3/4 × 1/4 ÷ 1/2 − 1/2 ÷ 3/4 × 1/4)?",
    "options": [
      "126/5",
      "116/5",
      "49/8",
      "89/6"
    ],
    "correct": 0,
    "answer": "126/5",
    "solution": "Numerator: 1/2 + 3 + 3/2 + 1/4 = 21/4.\nDenominator: 3/16 × 2 − 2/3 × 1/4 = 3/8 − 1/6 = 5/24.\n21/4 ÷ 5/24 = 21/4 × 24/5 = 126/5.",
    "exam": "CHSL - 9 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 801,
    "question": "If A = (36 ÷ 18 × 5)/(36 ÷ (3 × 4)) and B = (5 ÷ 15 × 5 + 6 × 2 − 5)/(15 ÷ 5 × 25 − 2 × 3 + 6), then what is the value of (A + B)?",
    "options": [
      "776/225",
      "424/225",
      "772/225",
      "401/225"
    ],
    "correct": 0,
    "answer": "776/225",
    "solution": "A = (2 × 5)/(36 ÷ 12) = 10/3\nB numerator = 5/3 + 12 − 5 = 26/3; denominator = 75 − 6 + 6 = 75\nB = 26/225\nA + B = 750/225 + 26/225 = 776/225",
    "exam": "CHSL - 9 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 802,
    "question": "If 572X41 is divisible by 9, then what is the value of X?",
    "options": [
      "6",
      "4",
      "2",
      "8"
    ],
    "correct": 3,
    "answer": "8",
    "solution": "Digit sum = 5 + 7 + 2 + X + 4 + 1 = 19 + X\nNext multiple of 9 is 27, so X = 8",
    "exam": "CHSL - 9 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 803,
    "question": "What is the Least Common Multiple of lengths 80 cm, 90 cm and 112 cm?",
    "options": [
      "4250 cm",
      "5040 cm",
      "5680 cm",
      "4840 cm"
    ],
    "correct": 1,
    "answer": "5040 cm",
    "solution": "80 = 2⁴ × 5, 90 = 2 × 3² × 5, 112 = 2⁴ × 7\nLCM = 2⁴ × 3² × 5 × 7 = 5040 cm",
    "exam": "MTS - 10 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 804,
    "question": "What is the value of (49 − 7 × 5 + 3 × 21)/(98 + 49 × 2 − 195)?",
    "options": [
      "77",
      "22",
      "11",
      "7"
    ],
    "correct": 0,
    "answer": "77",
    "solution": "Numerator = 49 − 35 + 63 = 77\nDenominator = 98 + 98 − 195 = 1\nValue = 77",
    "exam": "MTS - 10 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 805,
    "question": "Evaluate: 6 + 6 of 6 ÷ 6 − 6/5",
    "options": [
      "12/5",
      "54/5",
      "44/5",
      "6/5"
    ],
    "correct": 1,
    "answer": "54/5",
    "solution": "'of' first: 6 of 6 = 36\n36 ÷ 6 = 6\n6 + 6 − 6/5 = 12 − 6/5 = 54/5",
    "exam": "MTS - 10 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 806,
    "question": "Find the value of (22)² − (14)² − 207:",
    "options": [
      "97",
      "99",
      "81",
      "77"
    ],
    "correct": 2,
    "answer": "81",
    "solution": "22² − 14² = (22 − 14)(22 + 14) = 8 × 36 = 288\n288 − 207 = 81",
    "exam": "MTS - 10 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 807,
    "question": "What is that least perfect square which is exactly divisible by each of 14, 84 and 28?",
    "options": [
      "7056",
      "3528",
      "1764",
      "441"
    ],
    "correct": 2,
    "answer": "1764",
    "solution": "LCM(14, 84, 28) = 84 = 2² × 3 × 7\nMake every exponent even: 2² × 3² × 7²\nLeast perfect square = 1764",
    "exam": "MTS - 10 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 808,
    "question": "What is the value of 56/7 × (24/81 × 729/72) + 42/6?",
    "options": [
      "30",
      "32",
      "31",
      "33"
    ],
    "correct": 2,
    "answer": "31",
    "solution": "24/81 × 729/72 = (24 × 9)/72 = 3\n56/7 × 3 = 8 × 3 = 24\n24 + 42/6 = 24 + 7 = 31",
    "exam": "MTS - 10 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 809,
    "question": "What is the value of [(28/9 × 42/35) ÷ (3/25 × 5/7 ÷ 1/21)] ÷ [(14/15 ÷ 2/75 of 7/5) × 1/75 ÷ 4/3]?",
    "options": [
      "222/27",
      "212/27",
      "244/27",
      "224/27"
    ],
    "correct": 3,
    "answer": "224/27",
    "solution": "28/9 × 42/35 = 56/15; 3/25 × 5/7 ÷ 1/21 = 3/35 × 21 = 9/5\nNumerator = 56/15 ÷ 9/5 = 56/27\n'of' first: 2/75 × 7/5 = 14/375; 14/15 ÷ 14/375 = 25\nDenominator = 25 × 1/75 ÷ 4/3 = 1/4\nValue = 56/27 × 4 = 224/27",
    "exam": "MTS - 10 May 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 810,
    "question": "What is the value of 15 ÷ 5 of 3 − 3 × 4 + 13?",
    "options": [
      "3",
      "2",
      "10",
      "0"
    ],
    "correct": 1,
    "answer": "2",
    "solution": "'of' first: 5 of 3 = 15\n15 ÷ 15 = 1\n1 − 12 + 13 = 2",
    "exam": "MTS - 10 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 811,
    "question": "Find the value of 5(12 + 20 ÷ 10 × 3 − 5).",
    "options": [
      "50",
      "35",
      "65",
      "40"
    ],
    "correct": 2,
    "answer": "65",
    "solution": "20 ÷ 10 = 2, 2 × 3 = 6\n12 + 6 − 5 = 13\n5 × 13 = 65",
    "exam": "MTS - 10 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 812,
    "question": "What is the value of 42 ÷ [18 − {6 + (3 of 4 − 4 − 2 of 5)}]?",
    "options": [
      "5",
      "6",
      "2",
      "3"
    ],
    "correct": 3,
    "answer": "3",
    "solution": "3 of 4 = 12, 2 of 5 = 10\n(12 − 4 − 10) = −2\n{6 + (−2)} = 4\n18 − 4 = 14, 42 ÷ 14 = 3",
    "exam": "MTS - 11 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 813,
    "question": "There are three measuring tapes which measure 56 cm, 64 cm and 80 cm in length. Find the least length that could be measured by using any of the three tapes. (Only one type of tape should be used at a time and only complete tape should be used to measure.)",
    "options": [
      "2240 cm",
      "1982 cm",
      "1706 cm",
      "1876 cm"
    ],
    "correct": 0,
    "answer": "2240 cm",
    "solution": "Need LCM of 56, 64, 80\n56 = 2³ × 7, 64 = 2⁶, 80 = 2⁴ × 5\nLCM = 2⁶ × 5 × 7 = 2240 cm",
    "exam": "MTS - 11 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 814,
    "question": "Which is the greatest number of four digit divisible by 12, 25 and 45?",
    "options": [
      "9890",
      "9999",
      "9800",
      "9900"
    ],
    "correct": 3,
    "answer": "9900",
    "solution": "LCM(12, 25, 45) = 900\n9999 ÷ 900 leaves remainder 99\nGreatest = 9999 − 99 = 9900",
    "exam": "MTS - 11 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 815,
    "question": "The value of 0.005 × [(0.08 ÷ 0.002) − (0.012 ÷ 0.04)] ÷ 0.01 is:",
    "options": [
      "0.985",
      "0.01985",
      "0.1985",
      "19.85"
    ],
    "correct": 3,
    "answer": "19.85",
    "solution": "0.08 ÷ 0.002 = 40, 0.012 ÷ 0.04 = 0.3\nBracket = 39.7\n0.005 × 39.7 ÷ 0.01 = 0.1985 ÷ 0.01 = 19.85",
    "exam": "MTS - 11 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 816,
    "question": "There is a circular path around a sports field. Rahul takes 15 minutes to drive one round of the field, while Anil takes 18 minutes for the same. Suppose they both start from the same point and at the same time, and go in the same direction. After how many minutes will they meet again at the starting point?",
    "options": [
      "120",
      "100",
      "80",
      "90"
    ],
    "correct": 3,
    "answer": "90",
    "solution": "They meet at the start after LCM(15, 18) minutes\nLCM = 90 minutes",
    "exam": "MTS - 11 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 817,
    "question": "What is the value of 196/7 ÷ 35/12 of 132/55 × 45/20?",
    "options": [
      "45",
      "36",
      "4",
      "9"
    ],
    "correct": 3,
    "answer": "9",
    "solution": "'of' first: 35/12 × 132/55 = 7\n196/7 = 28, 28 ÷ 7 = 4\n4 × 45/20 = 9",
    "exam": "MTS - 11 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 818,
    "question": "The value of 3/8 + [(4/8 ÷ 2/3) × 8/5 + 3/10] is:",
    "options": [
      "15/8",
      "3/8",
      "3/2",
      "15/2"
    ],
    "correct": 0,
    "answer": "15/8",
    "solution": "4/8 ÷ 2/3 = 1/2 × 3/2 = 3/4\n3/4 × 8/5 = 6/5; 6/5 + 3/10 = 3/2\n3/8 + 3/2 = 15/8",
    "exam": "MTS - 11 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 819,
    "question": "Find the LCM of reciprocals of 22 and 16.",
    "options": [
      "1/2",
      "1/3",
      "1/6",
      "1/4"
    ],
    "correct": 0,
    "answer": "1/2",
    "solution": "LCM of fractions = LCM of numerators ÷ HCF of denominators\nLCM(1, 1) = 1, HCF(22, 16) = 2\nLCM = 1/2",
    "exam": "MTS - 11 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 820,
    "question": "Determine the correct answer for (1/8) + (9/4) − 3.",
    "options": [
      "2/5",
      "7/8",
      "-5/8",
      "-3/8"
    ],
    "correct": 2,
    "answer": "-5/8",
    "solution": "Convert to eighths: 1/8 + 18/8 − 24/8\n= −5/8",
    "exam": "MTS - 11 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 821,
    "question": "Find the LCM of 1288, 230, 276.",
    "options": [
      "19,320",
      "19,230",
      "9,660",
      "6,440"
    ],
    "correct": 0,
    "answer": "19,320",
    "solution": "1288 = 2³ × 7 × 23, 230 = 2 × 5 × 23, 276 = 2² × 3 × 23\nLCM = 2³ × 3 × 5 × 7 × 23\n= 19,320",
    "exam": "MTS - 11 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 822,
    "question": "Evaluate 3(1/2) − [2(1/4) ÷ {1(1/4) − 3/4 (1(1/2) − 1/2 − 2(1/2))}]:",
    "options": [
      "1 21/38",
      "2 19/18",
      "2 21/38",
      "47/38"
    ],
    "correct": 2,
    "answer": "2 21/38",
    "solution": "Innermost: 3/2 − 1/2 − 5/2 = −3/2\n3/4 × (−3/2) = −9/8; 5/4 + 9/8 = 19/8\n9/4 ÷ 19/8 = 18/19\n7/2 − 18/19 = 97/38 = 2 21/38",
    "exam": "MTS - 11 Sep 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 823,
    "question": "Sanjay wants to exactly measure the lengths 7000 mm, 3850 mm and 12950 mm using a single measuring tape. What will be the greatest possible length (in cm) of the measuring tape?",
    "options": [
      "40",
      "45",
      "35",
      "30"
    ],
    "correct": 2,
    "answer": "35",
    "solution": "Need HCF of 7000, 3850, 12950\n7000 = 2³ × 5³ × 7, 3850 = 2 × 5² × 7 × 11, 12950 = 2 × 5² × 7 × 37\nHCF = 2 × 5² × 7 = 350 mm = 35 cm",
    "exam": "MTS - 11 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 824,
    "question": "Radha, Pratima and Reena begin to jog around a circular path and they complete their revolutions in 50 seconds, 75 seconds and 100 seconds, respectively. After how much time (in minutes) will they meet together at the starting point for the first time?",
    "options": [
      "6",
      "5",
      "4",
      "3"
    ],
    "correct": 1,
    "answer": "5",
    "solution": "They meet after LCM(50, 75, 100) seconds\nLCM = 300 seconds = 5 minutes",
    "exam": "MTS - 11 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 825,
    "question": "Identify the single rational number that may replace the given expression.\n[1² + 2² + 3² + 4²] × 2/(3 × 5) ÷ (1/4)²",
    "options": [
      "16",
      "64",
      "1/64",
      "1/16"
    ],
    "correct": 1,
    "answer": "64",
    "solution": "1 + 4 + 9 + 16 = 30\n30 × 2/15 = 4\n4 ÷ 1/16 = 64",
    "exam": "MTS - 11 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 826,
    "question": "What is the value of [(45 × 3 ÷ 27 × 4)(81 ÷ 5 × 85 ÷ 51)] / [(108 ÷ 18 × 7 ÷ 21)(133 × 3 ÷ 38 × 4)]?",
    "options": [
      "46/7",
      "45/7",
      "54/7",
      "39/7"
    ],
    "correct": 1,
    "answer": "45/7",
    "solution": "Work left to right inside each bracket\n45 × 3 ÷ 27 × 4 = 20; 81 ÷ 5 × 85 ÷ 51 = 27; numerator = 540\n108 ÷ 18 × 7 ÷ 21 = 2; 133 × 3 ÷ 38 × 4 = 42; denominator = 84\n540/84 = 45/7",
    "exam": "MTS - 12 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 827,
    "question": "Find the value of 24 + [33 + 40 of {3 × (5 − 44 + 50)}].",
    "options": [
      "1331",
      "1250",
      "1442",
      "1377"
    ],
    "correct": 3,
    "answer": "1377",
    "solution": "5 − 44 + 50 = 11\n3 × 11 = 33\n40 of 33 = 1320, so 33 + 1320 = 1353\n24 + 1353 = 1377",
    "exam": "MTS - 12 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 828,
    "question": "What is the value of 25 × 7 ÷ 175 − 196 ÷ 14 × 2 + 625 ÷ 25 × 3?",
    "options": [
      "48",
      "38",
      "58",
      "28"
    ],
    "correct": 0,
    "answer": "48",
    "solution": "25 × 7 ÷ 175 = 1\n196 ÷ 14 × 2 = 28\n625 ÷ 25 × 3 = 75\n1 − 28 + 75 = 48",
    "exam": "MTS - 12 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 829,
    "question": "Find the ratio of the LCM of 44, 10 and 5 to the HCF of 50 and 75.",
    "options": [
      "15 : 2",
      "45 : 7",
      "50 : 3",
      "44 : 5"
    ],
    "correct": 3,
    "answer": "44 : 5",
    "solution": "LCM(44, 10, 5) = 220\nHCF(50, 75) = 25\n220 : 25 = 44 : 5",
    "exam": "MTS - 12 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 830,
    "question": "What is the Least Common Multiple of 10, 12 and 15?",
    "options": [
      "120",
      "180",
      "60",
      "30"
    ],
    "correct": 2,
    "answer": "60",
    "solution": "10 = 2 × 5, 12 = 2² × 3, 15 = 3 × 5\nLCM = 2² × 3 × 5 = 60",
    "exam": "MTS - 12 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 831,
    "question": "What is the value of 2[2.75 × 2.75 + 1.25 × 1.25]?",
    "options": [
      "19.75",
      "17.50",
      "18.25",
      "15.75"
    ],
    "correct": 2,
    "answer": "18.25",
    "solution": "2.75² = 7.5625, 1.25² = 1.5625\nSum = 9.125\n2 × 9.125 = 18.25",
    "exam": "MTS - 12 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 832,
    "question": "Evaluate: 5 × 4 + (3 + 4)² ÷ 7 × 4",
    "options": [
      "47",
      "46",
      "48",
      "49"
    ],
    "correct": 2,
    "answer": "48",
    "solution": "(3 + 4)² = 49\n49 ÷ 7 × 4 = 28\n5 × 4 + 28 = 48",
    "exam": "MTS - 12 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 833,
    "question": "Find the value of 144 ÷ 12 + 4² − 44 + 54 ÷ 3 × 2.",
    "options": [
      "5",
      "15",
      "20",
      "30"
    ],
    "correct": 2,
    "answer": "20",
    "solution": "144 ÷ 12 = 12, 4² = 16\n54 ÷ 3 × 2 = 36\n12 + 16 − 44 + 36 = 20",
    "exam": "MTS - 12 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 834,
    "question": "The greatest number which when divides 456 and 553 leaves the remainder as 6 and 3 respectively is:",
    "options": [
      "5",
      "50",
      "10",
      "30"
    ],
    "correct": 1,
    "answer": "50",
    "solution": "The number divides 456 − 6 = 450 and 553 − 3 = 550 exactly\nHCF(450, 550) = 50",
    "exam": "MTS - 12 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 835,
    "question": "The HCF of two numbers is 12. Which of the following can never be their LCM?",
    "options": [
      "24",
      "74",
      "48",
      "60"
    ],
    "correct": 1,
    "answer": "74",
    "solution": "The LCM must be a multiple of the HCF, 12\n24, 48 and 60 are multiples of 12; 74 is not",
    "exam": "MTS - 12 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 836,
    "question": "Find the value of [9(3 − 5) − 5 of 4 ÷ 10] / [−3 × 5 − 2 × 4 ÷ 2]",
    "options": [
      "20/19",
      "18/19",
      "19/20",
      "13/14"
    ],
    "correct": 0,
    "answer": "20/19",
    "solution": "Numerator: 9 × (−2) − 20 ÷ 10 = −18 − 2 = −20\nDenominator: −15 − 8 ÷ 2 = −15 − 4 = −19\nValue = −20/−19 = 20/19",
    "exam": "MTS - 12 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 837,
    "question": "What is the value of {[1/5 ÷ 1/5 × 1/5] × 1/5} / {[1/9 + 1/9 × 1/9] × 1/10} + (1 − 6/25) = ?",
    "options": [
      "2",
      "1",
      "3",
      "4"
    ],
    "correct": 3,
    "answer": "4",
    "solution": "Top: 1/5 ÷ 1/5 × 1/5 = 1/5, then × 1/5 = 1/25\nBottom: 1/9 + 1/81 = 10/81, then × 1/10 = 1/81\nFraction = 81/25; 1 − 6/25 = 19/25\n81/25 + 19/25 = 4",
    "exam": "MTS - 12 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 838,
    "question": "The product of two numbers is 4107. If the HCF of these numbers is 37, then the greater number is:",
    "options": [
      "111",
      "74",
      "185",
      "37"
    ],
    "correct": 0,
    "answer": "111",
    "solution": "Numbers = 37a and 37b with a, b co-prime\n37² × ab = 4107, so ab = 3\na = 1, b = 3, so the numbers are 37 and 111\nGreater = 111",
    "exam": "MTS - 12 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 839,
    "question": "Simplify the following expression.\n12 × 6 ÷ [{18 ÷ (6 − 3)} − 3] + 6",
    "options": [
      "96",
      "84",
      "20",
      "30"
    ],
    "correct": 3,
    "answer": "30",
    "solution": "18 ÷ 3 = 6, then 6 − 3 = 3.\n12 × 6 ÷ 3 = 24.\n24 + 6 = 30.",
    "exam": "MTS - 12 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 840,
    "question": "Which is the smallest three-digit number which when increased by 5 becomes divisible by both 2 and 3?",
    "options": [
      "102",
      "105",
      "103",
      "108"
    ],
    "correct": 2,
    "answer": "103",
    "solution": "Divisible by 2 and 3 means divisible by 6.\nSmallest multiple of 6 that is at least 105 is 108.\n108 − 5 = 103.",
    "exam": "MTS - 13 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 841,
    "question": "What is the value of (12 × 4 ÷ 3 of 16 + 24 − 5) / (46 ÷ 23 × 2)?",
    "options": [
      "5",
      "3",
      "4",
      "6"
    ],
    "correct": 0,
    "answer": "5",
    "solution": "'of' first: 3 of 16 = 48.\nNumerator = 48 ÷ 48 + 24 − 5 = 1 + 19 = 20.\nDenominator = 2 × 2 = 4.\nValue = 20 ÷ 4 = 5.",
    "exam": "MTS - 13 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 842,
    "question": "What is the value of √(0.52 × 0.52 + 0.31 × 0.31 + 0.62 × 0.52)?",
    "options": [
      "0.63",
      "0.73",
      "0.83",
      "0.93"
    ],
    "correct": 2,
    "answer": "0.83",
    "solution": "0.62 × 0.52 = 2 × 0.31 × 0.52.\nSo the expression is (0.52 + 0.31)².\n√(0.83²) = 0.83.",
    "exam": "MTS - 13 Jun 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 843,
    "question": "What will be the ratio of the Least Common Multiple and Highest Common Factor of 12, 24 and 36?",
    "options": [
      "3 : 1",
      "4 : 1",
      "6 : 1",
      "2 : 1"
    ],
    "correct": 2,
    "answer": "6 : 1",
    "solution": "LCM of 12, 24, 36 = 72.\nHCF = 12.\nRatio = 72 : 12 = 6 : 1.",
    "exam": "MTS - 13 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 844,
    "question": "What is the value of 49 ÷ 7 − 343 ÷ 7 − 243 ÷ 27 + 729 ÷ 27 + 152 ÷ 19?",
    "options": [
      "−16",
      "32",
      "16",
      "−32"
    ],
    "correct": 0,
    "answer": "−16",
    "solution": "= 7 − 49 − 9 + 27 + 8.\n= 42 − 58 = −16.",
    "exam": "MTS - 13 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 845,
    "question": "What is the value of (96 of 2 ÷ 24 + 92) / (10 × 10 ÷ 10)?",
    "options": [
      "1",
      "50",
      "100",
      "10"
    ],
    "correct": 3,
    "answer": "10",
    "solution": "Numerator: 96 of 2 = 192, 192 ÷ 24 = 8, 8 + 92 = 100.\nDenominator: 10 × 10 ÷ 10 = 10.\nValue = 100 ÷ 10 = 10.",
    "exam": "MTS - 13 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 846,
    "question": "What is the Highest Common Factor of 3/8 and 4/9?",
    "options": [
      "1/18",
      "1/108",
      "1/36",
      "1/72"
    ],
    "correct": 3,
    "answer": "1/72",
    "solution": "HCF of fractions = HCF of numerators ÷ LCM of denominators.\nHCF(3, 4) = 1 and LCM(8, 9) = 72.\nHCF = 1/72.",
    "exam": "MTS - 13 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 847,
    "question": "What is the value of (99 ÷ 33 + 44 ÷ 11 of 4) / (24 ÷ 12 − 4 + 3)?",
    "options": [
      "6",
      "4",
      "1",
      "8"
    ],
    "correct": 1,
    "answer": "4",
    "solution": "'of' first: 11 of 4 = 44.\nNumerator = 3 + 44 ÷ 44 = 3 + 1 = 4.\nDenominator = 2 − 4 + 3 = 1.\nValue = 4.",
    "exam": "MTS - 13 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 848,
    "question": "What is the value of √(0.33 × 0.33 + 0.6 × 0.6 + 1.2 × 0.33)?",
    "options": [
      "0.93",
      "0.69",
      "0.39",
      "0.73"
    ],
    "correct": 0,
    "answer": "0.93",
    "solution": "1.2 × 0.33 = 2 × 0.6 × 0.33.\nSo the expression is (0.33 + 0.6)².\n√(0.93²) = 0.93.",
    "exam": "MTS - 13 Jun 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 849,
    "question": "If the 5/6 of a number is 10 less than the number itself, then 7/5 of the number is ______.",
    "options": [
      "72",
      "96",
      "60",
      "84"
    ],
    "correct": 3,
    "answer": "84",
    "solution": "x − 5x/6 = 10, so x/6 = 10 and x = 60.\n7/5 × 60 = 84.",
    "exam": "MTS - 13 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 850,
    "question": "If 6 1/2 × 2 4/5 ÷ x = 7/10, then find x:",
    "options": [
      "26",
      "6",
      "32",
      "12"
    ],
    "correct": 0,
    "answer": "26",
    "solution": "6 1/2 × 2 4/5 = 13/2 × 14/5 = 91/5.\nx = (91/5) ÷ (7/10) = 91/5 × 10/7 = 26.",
    "exam": "MTS - 13 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 851,
    "question": "Two numbers are in the ratio of 13 : 15. If their HCF is 3, then what is the difference between these two numbers?",
    "options": [
      "4",
      "2",
      "8",
      "6"
    ],
    "correct": 3,
    "answer": "6",
    "solution": "13 and 15 are co-prime, so the numbers are 13 × 3 = 39 and 15 × 3 = 45.\nDifference = 6.",
    "exam": "MTS - 13 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 852,
    "question": "The LCM of the two numbers is 1440 and their HCF is 32. If the first number is 288, then find the second number.",
    "options": [
      "150",
      "145",
      "180",
      "160"
    ],
    "correct": 3,
    "answer": "160",
    "solution": "Product of numbers = LCM × HCF.\nSecond = 1440 × 32 ÷ 288 = 160.",
    "exam": "MTS - 13 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 853,
    "question": "Simplify the following expression.\n(5/3 + 6/5 ÷ 18/5) of 5/12 − (5/6 ÷ 5/12) of 5/12 + 2/3 of 3/2",
    "options": [
      "1",
      "5/6",
      "6/5",
      "0"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "First bracket: 6/5 ÷ 18/5 = 1/3, so 5/3 + 1/3 = 2; 2 of 5/12 = 5/6.\nSecond bracket: 5/6 ÷ 5/12 = 2; 2 of 5/12 = 5/6.\n2/3 of 3/2 = 1.\nValue = 5/6 − 5/6 + 1 = 1.",
    "exam": "MTS - 13 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 854,
    "question": "The value of [{2⁴(20 × 5 + 10) ÷ 11} − (2³ × 15 ÷ 20) − (9 × 16)] is:",
    "options": [
      "8",
      "16",
      "10",
      "12"
    ],
    "correct": 2,
    "answer": "10",
    "solution": "2⁴ × 110 ÷ 11 = 16 × 10 = 160\n2³ × 15 ÷ 20 = 120 ÷ 20 = 6\n9 × 16 = 144\n160 − 6 − 144 = 10",
    "exam": "MTS - 13 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 855,
    "question": "What is the greatest three-digit number which when divided by 4, 8 and 9, leaves no remainder?",
    "options": [
      "924",
      "963",
      "932",
      "936"
    ],
    "correct": 3,
    "answer": "936",
    "solution": "LCM(4, 8, 9) = 72\n999 ÷ 72 gives quotient 13\n13 × 72 = 936",
    "exam": "MTS - 13 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 856,
    "question": "What is the value of 13 × 12 ÷ 26 − 5 × 24 ÷ 10 + 4 × 4 − 8?",
    "options": [
      "0",
      "−2",
      "−4",
      "2"
    ],
    "correct": 3,
    "answer": "2",
    "solution": "13 × 12 ÷ 26 = 6\n5 × 24 ÷ 10 = 12\n6 − 12 + 16 − 8 = 2",
    "exam": "MTS - 14 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 857,
    "question": "What is the Highest Common Factor of 25, 40 and 60?",
    "options": [
      "10",
      "12",
      "8",
      "5"
    ],
    "correct": 3,
    "answer": "5",
    "solution": "25 = 5², 40 = 2³ × 5, 60 = 2² × 3 × 5\nOnly common factor is 5, so HCF = 5",
    "exam": "MTS - 14 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 858,
    "question": "What is the value of 28/21 × 96/4 ÷ 125/5 × 42/192 + 297/125 × 875/3 ÷ 99/4 × 6/25?",
    "options": [
      "11",
      "9/25",
      "7/25",
      "7"
    ],
    "correct": 3,
    "answer": "7",
    "solution": "First part: 4/3 × 24 = 32; 32 ÷ 25 = 32/25; × 42/192 = 7/25\nSecond part: 297/125 × 875/3 = 693; ÷ 99/4 = 28; × 6/25 = 168/25\nSum = 7/25 + 168/25 = 175/25 = 7",
    "exam": "MTS - 14 Jun 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 859,
    "question": "What is the value of A if 2 + 4 ÷ (A + 6) × 2 = 16/7?",
    "options": [
      "22",
      "20",
      "23",
      "21"
    ],
    "correct": 0,
    "answer": "22",
    "solution": "4 ÷ (A + 6) × 2 = 16/7 − 2 = 2/7\n8/(A + 6) = 2/7 → A + 6 = 28\nA = 22",
    "exam": "MTS - 14 Jun 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 860,
    "question": "What is the value of [(55 + 88) ÷ [(3 × 5 + 4) − 64 ÷ 8]] / [28 × 7 ÷ 56 × 4 of (91 − 78)]?",
    "options": [
      "1/12",
      "1/11",
      "1/13",
      "1/14"
    ],
    "correct": 3,
    "answer": "1/14",
    "solution": "Numerator: 143 ÷ (19 − 8) = 143 ÷ 11 = 13\nDenominator: 4 of 13 = 52; 28 × 7 ÷ 56 × 52 = 3.5 × 52 = 182\nValue = 13/182 = 1/14",
    "exam": "MTS - 14 Jun 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 861,
    "question": "What will be the LCM of 54 and 48?",
    "options": [
      "412",
      "456",
      "423",
      "432"
    ],
    "correct": 3,
    "answer": "432",
    "solution": "54 = 2 × 3³, 48 = 2⁴ × 3\nLCM = 2⁴ × 3³ = 16 × 27 = 432",
    "exam": "MTS - 14 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 862,
    "question": "What is the value of 72/22 × 11/3 ÷ 21/9 of 18/7?",
    "options": [
      "6",
      "36",
      "8",
      "2"
    ],
    "correct": 3,
    "answer": "2",
    "solution": "Do 'of' first: 21/9 × 18/7 = 6\n72/22 × 11/3 = 12\n12 ÷ 6 = 2",
    "exam": "MTS - 14 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 863,
    "question": "What is the value of X?\nX = 7/5 + {1/5 − 1/3} × 5/2",
    "options": [
      "16/15",
      "17/15",
      "15/16",
      "19/15"
    ],
    "correct": 0,
    "answer": "16/15",
    "solution": "1/5 − 1/3 = −2/15\n−2/15 × 5/2 = −1/3\nX = 7/5 − 1/3 = 21/15 − 5/15 = 16/15",
    "exam": "MTS - 14 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 864,
    "question": "The value of 44 + 67 − 32 ÷ 4 + (9 + 5 + 5 + 4) − 4 × 12 ÷ 6 − 30 ÷ 5 is:",
    "options": [
      "121",
      "120",
      "112",
      "123"
    ],
    "correct": 2,
    "answer": "112",
    "solution": "32 ÷ 4 = 8, bracket = 23, 4 × 12 ÷ 6 = 8, 30 ÷ 5 = 6\n44 + 67 − 8 + 23 − 8 − 6 = 112",
    "exam": "MTS - 14 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 865,
    "question": "Simplify: 6 4/5 ÷ [4 1/4 ÷ {5 1/3 × 3/8 + (3 1/2 + 2/3) × 4/5}]",
    "options": [
      "8 8/15",
      "7 8/25",
      "8 8/25",
      "7 8/15"
    ],
    "correct": 0,
    "answer": "8 8/15",
    "solution": "16/3 × 3/8 = 2; (7/2 + 2/3) × 4/5 = 25/6 × 4/5 = 10/3\nCurly bracket = 2 + 10/3 = 16/3\n17/4 ÷ 16/3 = 51/64\n34/5 ÷ 51/64 = 34 × 64/(5 × 51) = 128/15 = 8 8/15",
    "exam": "MTS - 14 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 866,
    "question": "The ratio of two numbers is 7 : 11 and their LCM is 462. What is the difference between these two numbers?",
    "options": [
      "24",
      "26",
      "30",
      "28"
    ],
    "correct": 0,
    "answer": "24",
    "solution": "Numbers 7x and 11x, LCM = 77x = 462 → x = 6\nNumbers 42 and 66\nDifference = 24",
    "exam": "MTS - 14 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 867,
    "question": "On comparing the following two numeric expressions, we find that __________.\n[(2 7/9)^(2 1/2)]^(3/5) and [(1 2/3)^5]^(3/5)",
    "options": [
      "both the expressions are equal",
      "the first expression is smaller than the second",
      "the first expression is larger than the second",
      "the given two expressions cannot be compared"
    ],
    "correct": 0,
    "answer": "both the expressions are equal",
    "solution": "First: (25/9)^(5/2 × 3/5) = (25/9)^(3/2) = (5/3)³ = 125/27\nSecond: (5/3)^(5 × 3/5) = (5/3)³ = 125/27\nBoth are equal.",
    "exam": "MTS - 14 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 868,
    "question": "Find the smallest three digit number which when added to 5 is exactly divisible by 12, 14 and 18.",
    "options": [
      "240",
      "225",
      "245",
      "247"
    ],
    "correct": 3,
    "answer": "247",
    "solution": "LCM(12, 14, 18) = 252\nNumber + 5 = 252 → number = 247",
    "exam": "MTS - 14 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 869,
    "question": "The ratio of two numbers is 3 : 4. If the sum of these two numbers is 70, then what is their LCM?",
    "options": [
      "120",
      "96",
      "108",
      "84"
    ],
    "correct": 0,
    "answer": "120",
    "solution": "3x + 4x = 70, so x = 10.\nNumbers are 30 and 40.\nLCM = 3 × 4 × 10 = 120",
    "exam": "MTS - 14 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 870,
    "question": "What is the value of the following expression?\n[27 − (6 ÷ 3) × 4] + 18 / (84 − 8 ÷ 4 × 8 − 2)",
    "options": [
      "37/66",
      "33/7",
      "29/20",
      "8/9"
    ],
    "correct": 0,
    "answer": "37/66",
    "solution": "Numerator: 27 − 2 × 4 + 18 = 27 − 8 + 18 = 37.\nDenominator: 84 − 2 × 8 − 2 = 84 − 16 − 2 = 66.\nValue = 37/66",
    "exam": "MTS - 14 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 871,
    "question": "What is the least number of students in a class such that they can make rows of 10, 15 and 20 and also the total number of students is a perfect square?",
    "options": [
      "6400",
      "1600",
      "900",
      "1800"
    ],
    "correct": 2,
    "answer": "900",
    "solution": "LCM(10, 15, 20) = 60 = 2² × 3 × 5.\nTo make a perfect square multiply by 3 × 5 = 15.\n60 × 15 = 900",
    "exam": "MTS - 15 Jun 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 872,
    "question": "What is the value of (1.2 × 1.2 + 0.2 × 0.2 + 1.2 × 0.4) / (1.8 × 1.8 + 0.4 × 0.4 − 1.8 × 0.8)?",
    "options": [
      "0.1",
      "0.25",
      "0.2",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "Numerator = 1.2² + 0.2² + 2 × 1.2 × 0.2 = (1.4)².\nDenominator = 1.8² + 0.4² − 2 × 1.8 × 0.4 = (1.4)².\nValue = 1",
    "exam": "MTS - 15 Jun 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 873,
    "question": "What is the value of (25 × 25 − 12 × 12 + 13 × 13) / (12 × 5 + 10 ÷ 2)?",
    "options": [
      "10",
      "5",
      "65",
      "13"
    ],
    "correct": 0,
    "answer": "10",
    "solution": "Numerator = 625 − 144 + 169 = 650.\nDenominator = 60 + 5 = 65.\nValue = 650 ÷ 65 = 10",
    "exam": "MTS - 15 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 874,
    "question": "What is the value of √(1.6 × 1.6 + 0.9 × 0.9 + 3.2 × 0.9)?",
    "options": [
      "6.5",
      "2.5",
      "6.25",
      "5.5"
    ],
    "correct": 1,
    "answer": "2.5",
    "solution": "3.2 × 0.9 = 2 × 1.6 × 0.9.\nExpression = √(1.6 + 0.9)² = 1.6 + 0.9 = 2.5",
    "exam": "MTS - 15 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 875,
    "question": "What is the value of (180 ÷ 15 − 12 + 13) / (4 of 3 + 1)?",
    "options": [
      "4",
      "11",
      "0",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "Numerator = 12 − 12 + 13 = 13.\nDenominator = 12 + 1 = 13.\nValue = 1",
    "exam": "MTS - 15 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 876,
    "question": "What is the HCF of 2.7 and 20.25?",
    "options": [
      "1.45",
      "1.35",
      "16.5",
      "15.5"
    ],
    "correct": 1,
    "answer": "1.35",
    "solution": "Write as 270/100 and 2025/100.\nHCF(270, 2025) = 135.\nHCF = 1.35",
    "exam": "MTS - 15 Jun 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 877,
    "question": "What will be the HCF of 0.25 and 1.25?",
    "options": [
      "0.25",
      "1.25",
      "2.5",
      "0.5"
    ],
    "correct": 0,
    "answer": "0.25",
    "solution": "Write as 25/100 and 125/100.\nHCF(25, 125) = 25.\nHCF = 0.25",
    "exam": "MTS - 15 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 878,
    "question": "What is that least perfect square, which is exactly divisible by each of 12, 84 and 24?",
    "options": [
      "2304",
      "7056",
      "11664",
      "1764"
    ],
    "correct": 1,
    "answer": "7056",
    "solution": "LCM(12, 84, 24) = 168 = 2³ × 3 × 7.\nMake every power even: multiply by 2 × 3 × 7 = 42.\n168 × 42 = 7056",
    "exam": "MTS - 15 Jun 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 879,
    "question": "What is the value of [91 + 13 of (45 ÷ 21 × 14 ÷ 5) − 22 × 4] / [(42 × 21 ÷ 168 × 2) − (66 of 15 ÷ 90)]?",
    "options": [
      "−172",
      "−81",
      "−162",
      "−144"
    ],
    "correct": 2,
    "answer": "−162",
    "solution": "Bracket: 45 ÷ 21 × 14 ÷ 5 = 6.\nNumerator = 91 + 13 × 6 − 88 = 81.\n42 × 21 ÷ 168 × 2 = 10.5; 66 of 15 ÷ 90 = 990 ÷ 90 = 11.\nDenominator = 10.5 − 11 = −0.5.\nValue = 81 ÷ (−0.5) = −162",
    "exam": "MTS - 15 Jun 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 880,
    "question": "When a sum of money was equally distributed among 50 children, each child received Rs. 80. If the same amount is equally distributed among another group of children such that each child get Rs. 50, then what is the number of children in the second group?",
    "options": [
      "50",
      "80",
      "60",
      "40"
    ],
    "correct": 1,
    "answer": "80",
    "solution": "Total = 50 × 80 = Rs. 4000.\nChildren = 4000 ÷ 50 = 80",
    "exam": "MTS - 15 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 881,
    "question": "LCM of 5/33, 25/11, 20/55 and 15/77 is:",
    "options": [
      "300/11",
      "300/77",
      "25/33",
      "500/11"
    ],
    "correct": 0,
    "answer": "300/11",
    "solution": "LCM of fractions = LCM of numerators ÷ HCF of denominators.\nLCM(5, 25, 20, 15) = 300.\nHCF(33, 11, 55, 77) = 11.\nLCM = 300/11",
    "exam": "MTS - 15 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 882,
    "question": "Find the value of {20 of 4 + (40 − 14 + 30) − 84}.",
    "options": [
      "55",
      "50",
      "52",
      "44"
    ],
    "correct": 2,
    "answer": "52",
    "solution": "20 of 4 = 80; bracket = 56.\n80 + 56 − 84 = 52",
    "exam": "MTS - 15 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 883,
    "question": "The value of [−11 + 2 − 12 ÷ 4] × 5 is:",
    "options": [
      "84",
      "17",
      "−12",
      "−60"
    ],
    "correct": 3,
    "answer": "−60",
    "solution": "12 ÷ 4 = 3.\n−11 + 2 − 3 = −12.\n−12 × 5 = −60",
    "exam": "MTS - 15 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 884,
    "question": "Solve: [(144/12) + (43 × 3)] + 45 − 20 × 3",
    "options": [
      "127",
      "111",
      "126",
      "156"
    ],
    "correct": 2,
    "answer": "126",
    "solution": "Bracket = 12 + 129 = 141.\n141 + 45 − 60 = 126",
    "exam": "MTS - 15 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 885,
    "question": "What is the value of 9 × 121 + 11 × 84 ÷ 4?",
    "options": [
      "1240",
      "1320",
      "1230",
      "1340"
    ],
    "correct": 1,
    "answer": "1320",
    "solution": "9 × 121 = 1089.\n11 × 84 ÷ 4 = 231.\nTotal = 1320",
    "exam": "MTS - 15 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 886,
    "question": "What is the value of 126/39 × (78/14 ÷ 13/91) − 45/9?",
    "options": [
      "121",
      "123",
      "143",
      "141"
    ],
    "correct": 0,
    "answer": "121",
    "solution": "78/14 ÷ 13/91 = 78/14 × 91/13 = 6 × 6.5 = 39\n126/39 × 39 = 126\n126 − 45/9 = 126 − 5 = 121",
    "exam": "MTS - 15 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 887,
    "question": "The value of 1/8 × [1/5 of 11/2 ÷ {(15/3 − 18/6)}] is:",
    "options": [
      "11/160",
      "11/20",
      "8/11",
      "11/8"
    ],
    "correct": 0,
    "answer": "11/160",
    "solution": "15/3 − 18/6 = 5 − 3 = 2\n1/5 of 11/2 = 11/10\n11/10 ÷ 2 = 11/20\n1/8 × 11/20 = 11/160",
    "exam": "MTS - 15 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 888,
    "question": "The value of 12 ÷ (1/2) + {(35 ÷ 7) of 40} + 20 − 15 of 10 is:",
    "options": [
      "88",
      "94",
      "99",
      "80"
    ],
    "correct": 1,
    "answer": "94",
    "solution": "12 ÷ (1/2) = 24\n(35 ÷ 7) of 40 = 5 × 40 = 200\n15 of 10 = 150\n24 + 200 + 20 − 150 = 94",
    "exam": "MTS - 15 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 889,
    "question": "What is the value of (21/46 ÷ 1/6) of 23/42 + 96/576 × 24/3 − (88/56 × 7/9 ÷ 5/36)?",
    "options": [
      "−163/28",
      "−179/30",
      "11/2",
      "5/2"
    ],
    "correct": 1,
    "answer": "−179/30",
    "solution": "(21/46 × 6) of 23/42 = 63/23 × 23/42 = 3/2\n96/576 × 24/3 = 1/6 × 8 = 4/3\n88/56 × 7/9 = 11/9; 11/9 ÷ 5/36 = 44/5\n3/2 + 4/3 − 44/5 = (45 + 40 − 264)/30 = −179/30",
    "exam": "MTS - 16 Jun 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 890,
    "question": "The value of 11 × 2 + (45 ÷ 9) + (72 ÷ 8) − 5 + 4 is:",
    "options": [
      "40",
      "41",
      "32",
      "35"
    ],
    "correct": 3,
    "answer": "35",
    "solution": "22 + 5 + 9 − 5 + 4\n= 35",
    "exam": "MTS - 16 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 891,
    "question": "What is the value of (11 × 11 − 24 × 6 of 2 + 12 × 12) / (4 × 5 + 6 × 2 ÷ 4)?",
    "options": [
      "1",
      "−1",
      "2",
      "−2"
    ],
    "correct": 1,
    "answer": "−1",
    "solution": "Numerator: 6 of 2 = 12, so 121 − 24 × 12 + 144 = 121 − 288 + 144 = −23\nDenominator: 20 + 12 ÷ 4 = 20 + 3 = 23\nValue = −23/23 = −1",
    "exam": "MTS - 16 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 892,
    "question": "What is the value of 132/11 × 13/12 ÷ 169/14 − 1/13?",
    "options": [
      "5",
      "6",
      "3",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "132/11 × 13/12 = 12 × 13/12 = 13\n13 ÷ 169/14 = 13 × 14/169 = 14/13\n14/13 − 1/13 = 1",
    "exam": "MTS - 16 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 893,
    "question": "The sum of the two numbers is 45. Their HCF and LCM are 5 and 70 respectively. Find the sum of the reciprocal of the two numbers.",
    "options": [
      "9/70",
      "3/140",
      "4/35",
      "3/16"
    ],
    "correct": 0,
    "answer": "9/70",
    "solution": "Product of numbers = HCF × LCM = 5 × 70 = 350\n1/a + 1/b = (a + b)/ab = 45/350 = 9/70",
    "exam": "MTS - 16 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 894,
    "question": "What is the value of √(0.48 × 0.48 + 0.25 × 0.25 + 0.5 × 0.48)?",
    "options": [
      "0.63",
      "0.93",
      "0.83",
      "0.73"
    ],
    "correct": 3,
    "answer": "0.73",
    "solution": "0.5 × 0.48 = 2 × 0.25 × 0.48\nSo the expression is a² + b² + 2ab = (0.48 + 0.25)²\n√(0.73²) = 0.73",
    "exam": "MTS - 16 Jun 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 895,
    "question": "What will be the HCF of 54 and 48?",
    "options": [
      "4",
      "7",
      "6",
      "8"
    ],
    "correct": 2,
    "answer": "6",
    "solution": "54 = 2 × 3³, 48 = 2⁴ × 3\nHCF = 2 × 3 = 6",
    "exam": "MTS - 16 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 896,
    "question": "What is the value of 6/13 [29/12 + 4/18 (16/12 + 18/9) − 46/15 ÷ 23/45]?",
    "options": [
      "−312/137",
      "−307/234",
      "−294/117",
      "−207/119"
    ],
    "correct": 1,
    "answer": "−307/234",
    "solution": "16/12 + 18/9 = 4/3 + 2 = 10/3; × 4/18 = 20/27\n46/15 ÷ 23/45 = 46/15 × 45/23 = 6\nBracket = 29/12 + 20/27 − 6 = (261 + 80 − 648)/108 = −307/108\n6/13 × (−307/108) = −307/234",
    "exam": "MTS - 16 Jun 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 897,
    "question": "What is the HCF of 513 and 1017?",
    "options": [
      "15",
      "8",
      "9",
      "13"
    ],
    "correct": 2,
    "answer": "9",
    "solution": "1017 − 513 = 504; 513 − 504 = 9\n504 ÷ 9 = 56 exactly\nHCF = 9 (513 = 9 × 57, 1017 = 9 × 113)",
    "exam": "MTS - 16 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 898,
    "question": "The least number which when divided by 14, 18 and 36 and leaves 1 as remainder in each case is:",
    "options": [
      "250",
      "252",
      "253",
      "251"
    ],
    "correct": 2,
    "answer": "253",
    "solution": "LCM of 14, 18, 36 = 252\nRequired number = 252 + 1 = 253",
    "exam": "MTS - 16 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 899,
    "question": "What is the Highest Common Factor of 25, 15 and 75?",
    "options": [
      "7",
      "15",
      "25",
      "5"
    ],
    "correct": 3,
    "answer": "5",
    "solution": "25 = 5², 15 = 3 × 5, 75 = 3 × 5²\nHCF = 5",
    "exam": "MTS - 16 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 900,
    "question": "Find the value of √[(7² + 6³ + 9²) ÷ 2 + 52]",
    "options": [
      "14",
      "15",
      "16",
      "13"
    ],
    "correct": 1,
    "answer": "15",
    "solution": "7² + 6³ + 9² = 49 + 216 + 81 = 346\n346 ÷ 2 + 52 = 173 + 52 = 225\n√225 = 15",
    "exam": "MTS - 16 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 901,
    "question": "Find the value of 6² + 4² − 20 of 2 + 40.",
    "options": [
      "50",
      "54",
      "56",
      "52"
    ],
    "correct": 3,
    "answer": "52",
    "solution": "20 of 2 = 40\n36 + 16 − 40 + 40 = 52",
    "exam": "MTS - 16 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 902,
    "question": "What is the value of 49 × 64 ÷ 56 + 45 ÷ 5 + 25 × 5 + 75 ÷ 3 + 8 × 3?",
    "options": [
      "225",
      "214",
      "239",
      "250"
    ],
    "correct": 2,
    "answer": "239",
    "solution": "49 × 64 ÷ 56 = 56; 45 ÷ 5 = 9\n25 × 5 = 125; 75 ÷ 3 = 25; 8 × 3 = 24\n56 + 9 + 125 + 25 + 24 = 239",
    "exam": "MTS - 16 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 903,
    "question": "What is the value of 39/25 ÷ 13/5 + 33/5 × 4/11?",
    "options": [
      "3",
      "12",
      "5",
      "15"
    ],
    "correct": 0,
    "answer": "3",
    "solution": "39/25 ÷ 13/5 = 39/25 × 5/13 = 3/5\n33/5 × 4/11 = 12/5\n3/5 + 12/5 = 3",
    "exam": "MTS - 16 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 904,
    "question": "Find the value of [7 + {4 × (2 + 5 × 4)}].",
    "options": [
      "95",
      "45",
      "55",
      "85"
    ],
    "correct": 0,
    "answer": "95",
    "solution": "2 + 5 × 4 = 22\n4 × 22 = 88\n7 + 88 = 95",
    "exam": "MTS - 16 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 905,
    "question": "Evaluate for the value of A.\n(64 ÷ 8) − A + 4 × 23 + 45 − 87 = 53",
    "options": [
      "4",
      "6",
      "3",
      "5"
    ],
    "correct": 3,
    "answer": "5",
    "solution": "64 ÷ 8 = 8 and 4 × 23 = 92\n8 − A + 92 + 45 − 87 = 58 − A\n58 − A = 53, so A = 5",
    "exam": "MTS - 16 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 906,
    "question": "The value of 74 + 88 ÷ 8 × 10 of 5 − 90 ÷ 15 + {44 − (108 ÷ 12)} is:",
    "options": [
      "700",
      "653",
      "770",
      "605"
    ],
    "correct": 1,
    "answer": "653",
    "solution": "Brackets: 44 − 9 = 35; 'of': 10 of 5 = 50\n88 ÷ 8 × 50 = 11 × 50 = 550 and 90 ÷ 15 = 6\n74 + 550 − 6 + 35 = 653",
    "exam": "MTS - 16 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 907,
    "question": "Three numbers are in the ratio 2 : 3 : 5 and their LCM is 60. What is the HCF of the numbers?",
    "options": [
      "2",
      "4",
      "10",
      "6"
    ],
    "correct": 0,
    "answer": "2",
    "solution": "Numbers are 2k, 3k, 5k with LCM 30k\n30k = 60, so k = 2\nHCF = k = 2",
    "exam": "MTS - 16 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 908,
    "question": "If the LCM of two numbers 260 and 390 is 780, then find the HCF.",
    "options": [
      "140",
      "133",
      "130",
      "120"
    ],
    "correct": 2,
    "answer": "130",
    "solution": "HCF × LCM = product of the numbers\nHCF = 260 × 390 ÷ 780 = 130",
    "exam": "MTS - 17 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 909,
    "question": "What is the value of 44 ÷ 11 × 4 + 5 × 8 ÷ 4 − 7 × 36 ÷ 14 + 7 × 4?",
    "options": [
      "33",
      "24",
      "28",
      "36"
    ],
    "correct": 3,
    "answer": "36",
    "solution": "44 ÷ 11 × 4 = 16; 5 × 8 ÷ 4 = 10\n7 × 36 ÷ 14 = 18; 7 × 4 = 28\n16 + 10 − 18 + 28 = 36",
    "exam": "MTS - 17 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 910,
    "question": "The length, breadth, height of a room are 6 m 40 cm, 4 m 80 cm and 3 m 20 cm respectively. Find the longest tape which can measure the dimensions of the room exactly.",
    "options": [
      "1 m 80 cm",
      "1 m 20 cm",
      "1 m 60 cm",
      "1 m 40 cm"
    ],
    "correct": 2,
    "answer": "1 m 60 cm",
    "solution": "Dimensions = 640, 480, 320 cm\nHCF = 160 cm\nLongest tape = 1 m 60 cm",
    "exam": "MTS - 17 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 911,
    "question": "Five bells commence tolling together and toll at intervals of 5, 10, 15, 20 and 25 seconds respectively. In 1 hour 20 minutes, how many times do they toll together?",
    "options": [
      "20 times",
      "15 times",
      "14 times",
      "17 times"
    ],
    "correct": 3,
    "answer": "17 times",
    "solution": "LCM of 5, 10, 15, 20, 25 = 300 s\n1 hr 20 min = 4800 s, giving 4800 ÷ 300 = 16 intervals\nIncluding the start, they toll together 17 times",
    "exam": "MTS - 17 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 912,
    "question": "What is the value of 0.4 × 0.5 + 2 × (0.10 − 0.5)?",
    "options": [
      "1",
      "0.40",
      "0",
      "−0.60"
    ],
    "correct": 3,
    "answer": "−0.60",
    "solution": "0.4 × 0.5 = 0.2\n2 × (−0.4) = −0.8\n0.2 − 0.8 = −0.6",
    "exam": "MTS - 17 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 913,
    "question": "A girl wants to plant trees in her garden in rows in such a way that the number of trees in each row to be the same. There are 10 rows and the number of trees in each row is 12, what is the number of trees in each row, if there are 5 more rows?",
    "options": [
      "10",
      "8",
      "6",
      "12"
    ],
    "correct": 1,
    "answer": "8",
    "solution": "Total trees = 10 × 12 = 120\nRows now = 15\nTrees per row = 120 ÷ 15 = 8",
    "exam": "MTS - 17 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 914,
    "question": "The value of 8 + [{12 − (8 ÷ 2)} × (1/4)] is:",
    "options": [
      "6",
      "10",
      "2",
      "8"
    ],
    "correct": 1,
    "answer": "10",
    "solution": "8 ÷ 2 = 4; 12 − 4 = 8\n8 × 1/4 = 2\n8 + 2 = 10",
    "exam": "MTS - 17 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 915,
    "question": "48 ÷ 4 + A × 2 − 8 = 14, find out the value of A.",
    "options": [
      "10",
      "5",
      "14",
      "8"
    ],
    "correct": 1,
    "answer": "5",
    "solution": "48 ÷ 4 = 12\n12 + 2A − 8 = 14\n2A = 10, so A = 5",
    "exam": "MTS - 17 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 916,
    "question": "What is the value of (13 × 4 − 26)/(54 − 7 × 4)?",
    "options": [
      "−1",
      "10",
      "0",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "Numerator = 52 − 26 = 26\nDenominator = 54 − 28 = 26\nValue = 1",
    "exam": "MTS - 17 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 917,
    "question": "What is the value of 2[3.5 × 3.5 + 2.5 × 2.5]?",
    "options": [
      "39",
      "37",
      "38",
      "36"
    ],
    "correct": 1,
    "answer": "37",
    "solution": "3.5 × 3.5 = 12.25 and 2.5 × 2.5 = 6.25\nSum = 18.5\n2 × 18.5 = 37",
    "exam": "MTS - 18 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 918,
    "question": "The value of 14 + [100 ÷ {60 ÷ (18 ÷ 6)}] of 400 is:",
    "options": [
      "2020",
      "2014",
      "2015",
      "2000"
    ],
    "correct": 1,
    "answer": "2014",
    "solution": "18 ÷ 6 = 3; 60 ÷ 3 = 20; 100 ÷ 20 = 5\n5 of 400 = 2000\n14 + 2000 = 2014",
    "exam": "MTS - 18 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 919,
    "question": "The product of LCM and HCF of two numbers is 2028. If one number is 78, then what is the other number?",
    "options": [
      "13",
      "52",
      "26",
      "39"
    ],
    "correct": 2,
    "answer": "26",
    "solution": "LCM × HCF = product of the numbers\nOther number = 2028 ÷ 78 = 26",
    "exam": "MTS - 18 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 920,
    "question": "The value of 3 × [{(11 − 3) ÷ (1/2) of 8} + 15 ÷ 3] is:",
    "options": [
      "15",
      "19",
      "21",
      "30"
    ],
    "correct": 2,
    "answer": "21",
    "solution": "'of' first: (1/2) of 8 = 4\n8 ÷ 4 = 2 and 15 ÷ 3 = 5\n3 × (2 + 5) = 21",
    "exam": "MTS - 18 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 921,
    "question": "P = (8 + 8) × (8 ÷ 8) × (8 × 8)\nFind out the value of P.",
    "options": [
      "512",
      "1120",
      "1024",
      "1440"
    ],
    "correct": 2,
    "answer": "1024",
    "solution": "8 + 8 = 16; 8 ÷ 8 = 1; 8 × 8 = 64\nP = 16 × 1 × 64 = 1024",
    "exam": "MTS - 18 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 922,
    "question": "Which is the least number divisible by 6, 18, 20 and 32?",
    "options": [
      "108",
      "640",
      "1440",
      "360"
    ],
    "correct": 2,
    "answer": "1440",
    "solution": "6 = 2 × 3, 18 = 2 × 3², 20 = 2² × 5, 32 = 2⁵\nLCM = 2⁵ × 3² × 5 = 1440",
    "exam": "MTS - 18 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 923,
    "question": "The value of {3/4 of 60 ÷ 9} × 0.02 is:",
    "options": [
      "0.10",
      "0.20",
      "0.05",
      "0.02"
    ],
    "correct": 0,
    "answer": "0.10",
    "solution": "3/4 of 60 = 45\n45 ÷ 9 = 5\n5 × 0.02 = 0.10",
    "exam": "MTS - 18 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 924,
    "question": "What is the value of 2[1.5 × 1.5 + 0.5 × 0.5]?",
    "options": [
      "4.5",
      "4",
      "10",
      "5"
    ],
    "correct": 3,
    "answer": "5",
    "solution": "1.5 × 1.5 = 2.25 and 0.5 × 0.5 = 0.25\n2 × (2.25 + 0.25) = 2 × 2.5 = 5",
    "exam": "MTS - 18 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 925,
    "question": "What is the HCF of 225 and 425?",
    "options": [
      "5",
      "17",
      "25",
      "9"
    ],
    "correct": 2,
    "answer": "25",
    "solution": "225 = 9 × 25 and 425 = 17 × 25\n9 and 17 share no factor, so HCF = 25",
    "exam": "MTS - 18 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 926,
    "question": "The Least Common Multiple of three different numbers is 40. Which of the following cannot be their Highest Common Factor?",
    "options": [
      "20",
      "25",
      "5",
      "10"
    ],
    "correct": 1,
    "answer": "25",
    "solution": "The HCF must divide the LCM\n40 ÷ 25 is not a whole number, so 25 cannot be the HCF",
    "exam": "MTS - 19 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 927,
    "question": "What is the value of (43 × 2 − 21 of 4) / (28 − 7 of 5 + 9)?",
    "options": [
      "3",
      "2",
      "4",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "Numerator = 86 − 84 = 2\nDenominator = 28 − 35 + 9 = 2\nValue = 2 ÷ 2 = 1",
    "exam": "MTS - 19 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 928,
    "question": "What is the value of 1/7 × 1/8 ÷ 72/51 of (1/9 + 1/8) + (63/56 × 48/72)?",
    "options": [
      "21/56",
      "19/56",
      "45/56",
      "15/56"
    ],
    "correct": 2,
    "answer": "45/56",
    "solution": "1/9 + 1/8 = 17/72, and 72/51 of 17/72 = 1/3\n1/56 ÷ 1/3 = 3/56\n63/56 × 48/72 = 3/4 = 42/56\nTotal = 3/56 + 42/56 = 45/56",
    "exam": "MTS - 19 Jun 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 929,
    "question": "Find the value of 98 + 28 ÷ 7 + 4 − 91 ÷ 13 × 7 × 2.",
    "options": [
      "12",
      "8",
      "16",
      "20"
    ],
    "correct": 1,
    "answer": "8",
    "solution": "28 ÷ 7 = 4 and 91 ÷ 13 = 7\n7 × 7 × 2 = 98\n98 + 4 + 4 − 98 = 8",
    "exam": "MTS - 19 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 930,
    "question": "What is the value of (49/63 ÷ 21/9 − 85/510 + 88/132 ÷ 66/11) / (1/7 ÷ 33/21 + 26/143 − 1/209 ÷ 1/19)?",
    "options": [
      "55/39",
      "44/13",
      "13/46",
      "55/36"
    ],
    "correct": 3,
    "answer": "55/36",
    "solution": "Numerator: 49/63 ÷ 21/9 = 1/3, 85/510 = 1/6, 88/132 ÷ 66/11 = 1/9\n1/3 − 1/6 + 1/9 = 5/18\nDenominator: 1/7 ÷ 33/21 = 1/11, 26/143 = 2/11, 1/209 ÷ 1/19 = 1/11\n1/11 + 2/11 − 1/11 = 2/11\nValue = 5/18 × 11/2 = 55/36",
    "exam": "MTS - 19 Jun 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 931,
    "question": "Solve: 11 × 3 + (45 ÷ 9) + (72 ÷ 8) − 5 + 4",
    "options": [
      "45",
      "48",
      "46",
      "44"
    ],
    "correct": 2,
    "answer": "46",
    "solution": "33 + 5 + 9 − 5 + 4\n= 46",
    "exam": "MTS - 19 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 932,
    "question": "Simplify: 44 + 67 − 32 ÷ 4 + (9 + 5 + 5 + 4) − 1",
    "options": [
      "130",
      "125",
      "122",
      "123"
    ],
    "correct": 1,
    "answer": "125",
    "solution": "32 ÷ 4 = 8 and the bracket = 23\n44 + 67 − 8 + 23 − 1 = 125",
    "exam": "MTS - 19 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 933,
    "question": "Solve: (64 ÷ 8) − 5 + 4 × 23 + 45 − 87",
    "options": [
      "53",
      "51",
      "54",
      "52"
    ],
    "correct": 0,
    "answer": "53",
    "solution": "64 ÷ 8 = 8 and 4 × 23 = 92\n8 − 5 + 92 + 45 − 87 = 53",
    "exam": "MTS - 19 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 934,
    "question": "What is the value of 343/49 × 45/9 of 27/15 × 256/64?",
    "options": [
      "252",
      "262",
      "142",
      "192"
    ],
    "correct": 0,
    "answer": "252",
    "solution": "343/49 = 7 and 256/64 = 4\n'of' first: 45/9 of 27/15 = 5 × 9/5 = 9\n7 × 9 × 4 = 252",
    "exam": "MTS - 19 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 935,
    "question": "The product of two numbers is 38025 and their Highest Common Factor is 65. What is the Least Common Multiple of these numbers?",
    "options": [
      "455",
      "585",
      "715",
      "435"
    ],
    "correct": 1,
    "answer": "585",
    "solution": "HCF × LCM = product of the numbers\nLCM = 38025 ÷ 65 = 585",
    "exam": "MTS - 19 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 936,
    "question": "Two numbers are in the ratio 9 : 7. If their HCF is 6, find their LCM.",
    "options": [
      "189",
      "126",
      "378",
      "252"
    ],
    "correct": 2,
    "answer": "378",
    "solution": "Numbers are 9 × 6 = 54 and 7 × 6 = 42\nLCM = 6 × 9 × 7 = 378",
    "exam": "MTS - 19 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 937,
    "question": "Find the value of (9² + 4³ ÷ 8) × 5.",
    "options": [
      "445",
      "420",
      "450",
      "400"
    ],
    "correct": 0,
    "answer": "445",
    "solution": "9² = 81 and 4³ ÷ 8 = 64 ÷ 8 = 8\n(81 + 8) × 5 = 89 × 5 = 445",
    "exam": "MTS - 19 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 938,
    "question": "The product of two numbers is 6552 and their HCF is 6. What is the LCM of those numbers?",
    "options": [
      "1024",
      "1224",
      "1084",
      "1092"
    ],
    "correct": 3,
    "answer": "1092",
    "solution": "HCF × LCM = product\nLCM = 6552 ÷ 6 = 1092",
    "exam": "MTS - 19 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 939,
    "question": "Evaluate: (92 + 14) ÷ (2 × 53) − 8 + 16",
    "options": [
      "11",
      "9",
      "17",
      "8"
    ],
    "correct": 1,
    "answer": "9",
    "solution": "106 ÷ 106 = 1\n1 − 8 + 16 = 9",
    "exam": "MTS - 19 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 940,
    "question": "What is the value of (2.5 × 2.5 + 0.3 × 0.3 + 5 × 0.3) / (1.6 × 1.6 + 0.6 × 0.6 − 1.2 × 1.6)?",
    "options": [
      "7.64",
      "8.64",
      "2.8",
      "7.84"
    ],
    "correct": 3,
    "answer": "7.84",
    "solution": "5 × 0.3 = 2 × 2.5 × 0.3, so numerator = (2.5 + 0.3)² = 2.8²\n1.2 × 1.6 = 2 × 0.6 × 1.6, so denominator = (1.6 − 0.6)² = 1\nValue = 2.8² = 7.84",
    "exam": "MTS - 19 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 941,
    "question": "What is the smallest three-digit number which when divided by 2, 3 and 4 leaves remainder 1 in each case?",
    "options": [
      "111",
      "105",
      "101",
      "109"
    ],
    "correct": 3,
    "answer": "109",
    "solution": "LCM of 2, 3, 4 = 12\nNumber = 12k + 1\nSmallest three-digit: 12 × 9 + 1 = 109",
    "exam": "MTS - 19 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 942,
    "question": "The HCF and LCM of the two numbers are 20 and 2880 respectively. If one of them is 180, then find the other number?",
    "options": [
      "660",
      "350",
      "300",
      "320"
    ],
    "correct": 3,
    "answer": "320",
    "solution": "Product of numbers = HCF × LCM\nOther number = 20 × 2880 ÷ 180 = 320",
    "exam": "MTS - 19 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 943,
    "question": "Simplify: (13 ÷ 13 of 13 + 13)/(13 ÷ 13 × 13 + 13)",
    "options": [
      "1/26",
      "15/26",
      "13/96",
      "85/169"
    ],
    "correct": 3,
    "answer": "85/169",
    "solution": "'of' first: 13 of 13 = 169, so numerator = 13/169 + 13 = 1/13 + 13 = 170/13\nDenominator = 1 × 13 + 13 = 26\nValue = 170/(13 × 26) = 85/169",
    "exam": "MTS - 1 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 944,
    "question": "Two persons take steps of 77 cm and 88 cm, respectively. If they start in step, then what is the minimum distance (in cm) they should cover so that both of them can cover the distance in complete steps?",
    "options": [
      "968",
      "828",
      "616",
      "560"
    ],
    "correct": 2,
    "answer": "616",
    "solution": "Required distance = LCM(77, 88)\n77 = 7 × 11, 88 = 8 × 11\nLCM = 7 × 8 × 11 = 616 cm",
    "exam": "MTS - 1 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 945,
    "question": "Simplify the following: (16 2/5 − 12 1/15) ÷ 3 4/81 = ?",
    "options": [
      "1 9/13",
      "1 9/19",
      "1 8/19",
      "2 8/13"
    ],
    "correct": 2,
    "answer": "1 8/19",
    "solution": "16 2/5 − 12 1/15 = 246/15 − 181/15 = 65/15 = 13/3\n3 4/81 = 247/81\n13/3 × 81/247 = 27/19 = 1 8/19",
    "exam": "MTS - 1 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 946,
    "question": "Find the greatest two digit number which on dividing 219, 365, 511 leaves the remainders 3, 5, 7, respectively.",
    "options": [
      "63",
      "82",
      "53",
      "72"
    ],
    "correct": 3,
    "answer": "72",
    "solution": "The number divides 219 − 3 = 216, 365 − 5 = 360, 511 − 7 = 504\nHCF(216, 360, 504) = 72\n72 is a two digit number, so the answer is 72",
    "exam": "MTS - 1 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 947,
    "question": "Simplify: 24 ÷ 6 × (3/4 of 1/3 + 5/3 of 3/4) = ?",
    "options": [
      "9",
      "6",
      "3",
      "8"
    ],
    "correct": 1,
    "answer": "6",
    "solution": "3/4 of 1/3 = 1/4; 5/3 of 3/4 = 5/4\nBracket = 1/4 + 5/4 = 3/2\n24 ÷ 6 × 3/2 = 4 × 3/2 = 6",
    "exam": "MTS - 1 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 948,
    "question": "What is the value of [1/5 + {1/6 of (42/35 ÷ 6/25) − (2/7 × 6/5 ÷ 18/42)} + 19/30]?",
    "options": [
      "17/15",
      "13/15",
      "14/15",
      "11/15"
    ],
    "correct": 1,
    "answer": "13/15",
    "solution": "42/35 ÷ 6/25 = 6/5 × 25/6 = 5, and 1/6 of 5 = 5/6\n2/7 × 6/5 ÷ 18/42 = 12/35 × 42/18 = 4/5\nBrace = 5/6 − 4/5 = 1/30\nTotal = 6/30 + 1/30 + 19/30 = 26/30 = 13/15",
    "exam": "MTS - 20 Jun 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 949,
    "question": "What is the least number which when divided by 8, 10, 12 and 18 leaves a remainder 5 in each case?",
    "options": [
      "397",
      "365",
      "371",
      "408"
    ],
    "correct": 1,
    "answer": "365",
    "solution": "LCM of 8, 10, 12, 18 = 360\nRequired number = 360 + 5 = 365",
    "exam": "MTS - 20 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 950,
    "question": "What is the value of (44 − 13 + 17 − 21 + 45 − 24) / (12 of 4 − 3 × 4 − 6 × 2)?",
    "options": [
      "1",
      "2",
      "−2",
      "−1"
    ],
    "correct": 1,
    "answer": "2",
    "solution": "Numerator = 44 − 13 + 17 − 21 + 45 − 24 = 48\nDenominator = 48 − 12 − 12 = 24\nValue = 48 ÷ 24 = 2",
    "exam": "MTS - 20 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 951,
    "question": "What is the value of 49/8 × 2/3 ÷ 98/16 × 12/4?",
    "options": [
      "7",
      "2",
      "1",
      "9"
    ],
    "correct": 1,
    "answer": "2",
    "solution": "49/8 × 2/3 = 49/12\n49/12 ÷ 98/16 = 49/12 × 16/98 = 2/3\n2/3 × 12/4 = 2",
    "exam": "MTS - 20 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 952,
    "question": "The value of [84 − (−8) × {16 − (11 − 3)} + {5 + (−8) × (−4)}] lies between:",
    "options": [
      "186 and 189",
      "186 and 187",
      "183 and 186",
      "−187 and −184"
    ],
    "correct": 2,
    "answer": "183 and 186",
    "solution": "16 − (11 − 3) = 8\n84 − (−8) × 8 = 84 + 64 = 148\n5 + (−8) × (−4) = 5 + 32 = 37\nTotal = 148 + 37 = 185, which lies between 183 and 186.",
    "exam": "MTS - 20 Jun 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 953,
    "question": "What is the smallest perfect square which is divisible by both 8 and 12?",
    "options": [
      "100",
      "144",
      "121",
      "196"
    ],
    "correct": 1,
    "answer": "144",
    "solution": "LCM(8, 12) = 24 = 2³ × 3\nMake every power even: 2⁴ × 3² = 144",
    "exam": "MTS - 20 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 954,
    "question": "What is the value of (13×14 + 25×14 − 38×14) ÷ (14 of 2 − 7)?",
    "options": [
      "0",
      "14",
      "7",
      "1"
    ],
    "correct": 0,
    "answer": "0",
    "solution": "Numerator = 14 × (13 + 25 − 38) = 14 × 0 = 0\nDenominator = 28 − 7 = 21\nValue = 0 ÷ 21 = 0",
    "exam": "MTS - 20 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 955,
    "question": "Find the value of X for {15 × 32 ÷ 2 × 5} ÷ X = 16",
    "options": [
      "75",
      "76",
      "78",
      "55"
    ],
    "correct": 0,
    "answer": "75",
    "solution": "15 × 32 ÷ 2 × 5 = 15 × 16 × 5 = 1200\n1200 ÷ X = 16, so X = 75",
    "exam": "MTS - 20 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 956,
    "question": "The length, breadth, height of a room is 6 m, 4 m 80 cm and 3 m 60 cm respectively. Find the longest tape which can measure the dimensions of the room exactly.",
    "options": [
      "1 m 40 cm",
      "1 m 20 cm",
      "1 m 80 cm",
      "1 m 50 cm"
    ],
    "correct": 1,
    "answer": "1 m 20 cm",
    "solution": "In cm: 600, 480, 360\nHCF(600, 480, 360) = 120 cm\nLongest tape = 1 m 20 cm",
    "exam": "MTS - 20 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 957,
    "question": "What is the LCM of 15 and 25?",
    "options": [
      "25",
      "105",
      "75",
      "125"
    ],
    "correct": 2,
    "answer": "75",
    "solution": "15 = 3 × 5, 25 = 5²\nLCM = 3 × 5² = 75",
    "exam": "MTS - 2 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 958,
    "question": "What is the value of 28 × 25 ÷ 7 × 15 + 63 × 56 ÷ 72 × 5 + 24 × 7 + 8?",
    "options": [
      "2101",
      "1821",
      "1921",
      "1901"
    ],
    "correct": 2,
    "answer": "1921",
    "solution": "28 × 25 ÷ 7 × 15 = 700 ÷ 7 × 15 = 1500\n63 × 56 ÷ 72 × 5 = 3528 ÷ 72 × 5 = 245\n24 × 7 = 168\n1500 + 245 + 168 + 8 = 1921",
    "exam": "MTS - 2 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 959,
    "question": "What is the HCF of two prime numbers X and Y?",
    "options": [
      "1",
      "2",
      "Y",
      "X"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "Two distinct primes share no common factor other than 1\nSo HCF = 1",
    "exam": "MTS - 2 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 960,
    "question": "If A + {5 × 8 ÷ 2²} × 11 = 134, then what is the value of A?",
    "options": [
      "24",
      "4",
      "14",
      "34"
    ],
    "correct": 0,
    "answer": "24",
    "solution": "5 × 8 ÷ 4 = 10\n10 × 11 = 110\nA = 134 − 110 = 24",
    "exam": "MTS - 2 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 961,
    "question": "Two numbers are in the ratio 11 : 6. If their HCF is 4, find the smallest number.",
    "options": [
      "30",
      "18",
      "24",
      "12"
    ],
    "correct": 2,
    "answer": "24",
    "solution": "11 and 6 are co-prime, so the numbers are 11 × 4 and 6 × 4\nNumbers = 44 and 24\nSmallest = 24",
    "exam": "MTS - 2 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 962,
    "question": "Find the value of 841 + 6 × 15 + 45% of 60:",
    "options": [
      "654",
      "888",
      "765",
      "958"
    ],
    "correct": 3,
    "answer": "958",
    "solution": "6 × 15 = 90\n45% of 60 = 27\n841 + 90 + 27 = 958",
    "exam": "MTS - 3 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 963,
    "question": "What is the HCF of 1.05 and 6.23?",
    "options": [
      "0.89",
      "0.21",
      "0.07",
      "0.35"
    ],
    "correct": 2,
    "answer": "0.07",
    "solution": "Take 105 and 623\n105 = 3 × 5 × 7, 623 = 7 × 89\nHCF = 7, so HCF of 1.05 and 6.23 = 0.07",
    "exam": "MTS - 3 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 964,
    "question": "The value of [1/4 of 18 ÷ 6/5 + (1/8 + 7/4)] × 1/15 is:",
    "options": [
      "3/8",
      "6/7",
      "5/8",
      "4/5"
    ],
    "correct": 0,
    "answer": "3/8",
    "solution": "1/4 of 18 = 9/2\n9/2 ÷ 6/5 = 15/4\n1/8 + 7/4 = 15/8\n(15/4 + 15/8) × 1/15 = 45/8 × 1/15 = 3/8",
    "exam": "MTS - 3 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 965,
    "question": "What is that least number that should be added to 478 so that the number obtained becomes exactly divisible by 5, 6 and 12?",
    "options": [
      "62",
      "12",
      "2",
      "52"
    ],
    "correct": 2,
    "answer": "2",
    "solution": "LCM of 5, 6, 12 = 60\n478 = 60 × 7 + 58\nNumber to add = 60 − 58 = 2",
    "exam": "MTS - 4 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 966,
    "question": "HCF of 3/4, 15/16 and 18/5 is:",
    "options": [
      "3/80",
      "18/5",
      "5/16",
      "15/16"
    ],
    "correct": 0,
    "answer": "3/80",
    "solution": "HCF of fractions = HCF of numerators ÷ LCM of denominators\nHCF(3, 15, 18) = 3, LCM(4, 16, 5) = 80\nHCF = 3/80",
    "exam": "MTS - 4 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 967,
    "question": "The value of (1/5) + [1 1/4 − 1/2] × (2/5) lies between:",
    "options": [
      "2.1 and 2.4",
      "0.2 and 0.6",
      "1.5 and 1.8",
      "0.8 and 1.2"
    ],
    "correct": 1,
    "answer": "0.2 and 0.6",
    "solution": "1 1/4 − 1/2 = 3/4\n3/4 × 2/5 = 3/10\n1/5 + 3/10 = 1/2 = 0.5, which lies between 0.2 and 0.6",
    "exam": "MTS - 4 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 968,
    "question": "The value of 96 of 10 − 40 + 19 ÷ [{70 + (40 − 22) ÷ 3} ÷ 4] is:",
    "options": [
      "880",
      "900",
      "800",
      "921"
    ],
    "correct": 3,
    "answer": "921",
    "solution": "(40 − 22) ÷ 3 = 6, so {70 + 6} = 76\n76 ÷ 4 = 19, so 19 ÷ 19 = 1\n96 of 10 = 960\n960 − 40 + 1 = 921",
    "exam": "MTS - 4 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 969,
    "question": "If LCM of two numbers is 72 and their product is 1728, then what is the HCF of the numbers?",
    "options": [
      "1",
      "18",
      "24",
      "12"
    ],
    "correct": 2,
    "answer": "24",
    "solution": "HCF × LCM = product\nHCF = 1728 ÷ 72 = 24",
    "exam": "MTS - 4 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 970,
    "question": "What will be the ratio of the Least Common Multiple and Highest Common Factor of 13, 26 and 52?",
    "options": [
      "5 : 1",
      "13 : 1",
      "6 : 1",
      "4 : 1"
    ],
    "correct": 3,
    "answer": "4 : 1",
    "solution": "LCM(13, 26, 52) = 52\nHCF(13, 26, 52) = 13\nRatio = 52 : 13 = 4 : 1",
    "exam": "MTS - 4 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 971,
    "question": "What is the value of 156/13 × 147/24 × 8/49 of 24/144?",
    "options": [
      "18",
      "2",
      "12",
      "6"
    ],
    "correct": 1,
    "answer": "2",
    "solution": "'of' is done first: 8/49 of 24/144 = 8/49 × 1/6 = 4/147\n156/13 = 12\n12 × 147/24 × 4/147 = 12 × 4/24 = 2",
    "exam": "MTS - 4 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 972,
    "question": "Find the value of 56 ÷ 8 × 3 + 30 − 25 ÷ 5 + 10.",
    "options": [
      "56",
      "54",
      "50",
      "48"
    ],
    "correct": 0,
    "answer": "56",
    "solution": "56 ÷ 8 × 3 = 7 × 3 = 21\n25 ÷ 5 = 5\n21 + 30 − 5 + 10 = 56",
    "exam": "MTS - 4 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 973,
    "question": "Simplify: 34 − [28 − {12 − (8 − 2 − 3)}].",
    "options": [
      "15",
      "28",
      "34",
      "19"
    ],
    "correct": 0,
    "answer": "15",
    "solution": "8 − 2 − 3 = 3\n12 − 3 = 9\n28 − 9 = 19\n34 − 19 = 15",
    "exam": "MTS - 4 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 974,
    "question": "The mean proportion of (3 + 2√2)² and (3 − 2√2)² is:",
    "options": [
      "3 + 2√2",
      "5",
      "2√2",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "Mean proportion = √[(3 + 2√2)² × (3 − 2√2)²]\n= (3 + 2√2)(3 − 2√2)\n= 9 − 8 = 1",
    "exam": "MTS - 4 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 975,
    "question": "Three measuring tapes are 64 cm, 72 cm and 96 cm, respectively. What is the least length that can be measured by any of the tapes exactly (in cm)?",
    "options": [
      "575",
      "570",
      "576",
      "525"
    ],
    "correct": 2,
    "answer": "576",
    "solution": "Need LCM of 64, 72, 96\n64 = 2⁶, 72 = 2³ × 3², 96 = 2⁵ × 3\nLCM = 2⁶ × 3² = 576 cm",
    "exam": "MTS - 4 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 976,
    "question": "Simplify: 108 ÷ 36 × 4 + 2.5 × 4 ÷ 0.5 − 10",
    "options": [
      "10",
      "22",
      "21",
      "20"
    ],
    "correct": 1,
    "answer": "22",
    "solution": "108 ÷ 36 × 4 = 3 × 4 = 12\n2.5 × 4 ÷ 0.5 = 10 ÷ 0.5 = 20\n12 + 20 − 10 = 22",
    "exam": "MTS - 4 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 977,
    "question": "The least common multiple (LCM) of p and q is r. The LCM of p²q and pq² is ________.",
    "options": [
      "pqr³",
      "pqr",
      "pq",
      "pqr²"
    ],
    "correct": 1,
    "answer": "pqr",
    "solution": "p²q = pq × p and pq² = pq × q\nLCM = pq × LCM(p, q)\n= pq × r = pqr",
    "exam": "MTS - 4 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 978,
    "question": "Which of the following expressions has value equal to 0?",
    "options": [
      "(2 × 3 + 5 − (1 − 2(3 − 2 × 2)))",
      "(2 × 3 − 5 − (1 + 2(3 − 2 × 2)))",
      "(2 × 3 − 5 + (1 + 2(3 − 2 × 2)))",
      "(2 × 3 − 5 − (1 − 2(3 − 2 × 2)))"
    ],
    "correct": 2,
    "answer": "(2 × 3 − 5 + (1 + 2(3 − 2 × 2)))",
    "solution": "3 − 2 × 2 = −1, so 2(3 − 2 × 2) = −2\nOption 3: 6 − 5 + (1 − 2) = 1 − 1 = 0\nOthers give 8, 2 and −2",
    "exam": "MTS - 4 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 979,
    "question": "Simplify the given expression.\n71 − (−3){−2 − (8 − 3)} + 3{5 + (−2)(−1)}  (the bar over 8 − 3 is a vinculum)",
    "options": [
      "30",
      "119",
      "50",
      "71"
    ],
    "correct": 3,
    "answer": "71",
    "solution": "Vinculum first: 8 − 3 = 5, so {−2 − 5} = −7\n(−3)(−7) = 21, so 71 − 21 = 50\n(−2)(−1) = 2, so 3{5 + 2} = 21\n50 + 21 = 71",
    "exam": "MTS - 4 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 980,
    "question": "What is the largest number that divides 627, 15630 and 3128 and leaves remainders of 2, 5 and 3, respectively?",
    "options": [
      "775",
      "650",
      "625",
      "1225"
    ],
    "correct": 2,
    "answer": "625",
    "solution": "Subtract the remainders: 625, 15625, 3125\n625 = 5^4, 3125 = 5^5, 15625 = 5^6\nHCF = 5^4 = 625",
    "exam": "MTS - 4 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 981,
    "question": "Three numbers are in the ratio of 3 : 4 : 5 and their HCF is 18. What is the sum of these numbers?",
    "options": [
      "198",
      "216",
      "234",
      "180"
    ],
    "correct": 1,
    "answer": "216",
    "solution": "Numbers are 3×18, 4×18, 5×18\nSum = 12 × 18 = 216",
    "exam": "MTS - 5 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 982,
    "question": "Find the value of x if 15 2/3 × 3 1/6 + 6 1/3 = 11 7/18 + x",
    "options": [
      "137 4/9",
      "44 5/9",
      "29 7/9",
      "39 5/9"
    ],
    "correct": 1,
    "answer": "44 5/9",
    "solution": "15 2/3 × 3 1/6 = 47/3 × 19/6 = 893/18\n893/18 + 114/18 = 1007/18\nx = 1007/18 − 205/18 = 802/18 = 44 5/9",
    "exam": "MTS - 5 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 983,
    "question": "Simplify the given expression.\n2 ÷ [2 + 2 ÷ {2 + 2 ÷ (2 + 2 ÷ 3)}]",
    "options": [
      "11/15",
      "19/15",
      "17/15",
      "13/15"
    ],
    "correct": 0,
    "answer": "11/15",
    "solution": "2 + 2 ÷ 3 = 8/3\n2 ÷ 8/3 = 3/4, so {2 + 3/4} = 11/4\n2 ÷ 11/4 = 8/11, so [2 + 8/11] = 30/11\n2 ÷ 30/11 = 22/30 = 11/15",
    "exam": "MTS - 5 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 984,
    "question": "The HCF of three numbers is 57. If they are in the ratio of 4 : 5 : 6, then find the numbers.",
    "options": [
      "228, 285, 342",
      "236, 295, 354",
      "240, 300, 360",
      "232, 290, 348"
    ],
    "correct": 0,
    "answer": "228, 285, 342",
    "solution": "Numbers = 4 × 57, 5 × 57, 6 × 57\n= 228, 285, 342",
    "exam": "MTS - 5 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 985,
    "question": "Simplify: (1/3 ÷ 1/3 × 1/3) / (1/3 + 1/3 − 1/3) = ?",
    "options": [
      "3",
      "1/9",
      "1",
      "1/3"
    ],
    "correct": 2,
    "answer": "1",
    "solution": "Numerator: 1/3 ÷ 1/3 = 1, then × 1/3 = 1/3\nDenominator: 1/3 + 1/3 − 1/3 = 1/3\nValue = (1/3)/(1/3) = 1",
    "exam": "MTS - 5 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 986,
    "question": "Three numbers are in the ratio 3 : 5 : 7. If their LCM is 2625, find their HCF.",
    "options": [
      "100",
      "125",
      "50",
      "25"
    ],
    "correct": 3,
    "answer": "25",
    "solution": "Numbers = 3k, 5k, 7k; LCM = 105k\n105k = 2625, so k = 25\nHCF = k = 25",
    "exam": "MTS - 5 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 987,
    "question": "Two numbers are in the ratio of 2 : 5. Their LCM is 80. Find the numbers.",
    "options": [
      "18, 38",
      "14, 36",
      "16, 40",
      "16, 38"
    ],
    "correct": 2,
    "answer": "16, 40",
    "solution": "Numbers = 2k and 5k, LCM = 10k\n10k = 80, so k = 8\nNumbers = 16 and 40",
    "exam": "MTS - 6 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 988,
    "question": "Simplify the following expression.\n45 − 22 ÷ 2 + 12 + 70 ÷ 35 + 0.4 ÷ 0.8 + 1.5 ÷ 3 + 1",
    "options": [
      "50",
      "50.5",
      "48.5",
      "54.5"
    ],
    "correct": 0,
    "answer": "50",
    "solution": "Divisions first: 22 ÷ 2 = 11, 70 ÷ 35 = 2, 0.4 ÷ 0.8 = 0.5, 1.5 ÷ 3 = 0.5\n45 − 11 + 12 + 2 + 0.5 + 0.5 + 1 = 50",
    "exam": "MTS - 6 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 989,
    "question": "Two tankers contain 850 litres and 680 litres of oil. Find the maximum capacity of a container which can measure the oil of both tankers when used, an exact number of times.",
    "options": [
      "425 litres",
      "680 litres",
      "340 litres",
      "170 litres"
    ],
    "correct": 3,
    "answer": "170 litres",
    "solution": "Required capacity = HCF(850, 680)\n850 = 170 × 5, 680 = 170 × 4\nHCF = 170 litres",
    "exam": "MTS - 6 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 990,
    "question": "Simplify the following.\n15 ÷ 5 of 3 × 4 + 8 ÷ 12 of 4 × 12 − 4 ÷ 5 × 20",
    "options": [
      "20/3",
      "−10",
      "12",
      "1"
    ],
    "correct": 1,
    "answer": "−10",
    "solution": "'of' first: 5 of 3 = 15, 12 of 4 = 48\n15 ÷ 15 × 4 = 4\n8 ÷ 48 × 12 = 2\n4 ÷ 5 × 20 = 16\n4 + 2 − 16 = −10",
    "exam": "MTS - 6 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 991,
    "question": "Find the least number which when divided by 19, 36 and 54 leaves a remainder of 4 in each case.",
    "options": [
      "2056",
      "1854",
      "2172",
      "1925"
    ],
    "correct": 0,
    "answer": "2056",
    "solution": "LCM(36, 54) = 108; LCM(108, 19) = 2052\nRequired number = 2052 + 4 = 2056",
    "exam": "MTS - 6 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 992,
    "question": "Simplify: (15 ÷ 3) ÷ 5 + (18 ÷ 9) × 3 + (24 ÷ 6) × (5 ÷ 4) = ?",
    "options": [
      "12",
      "1",
      "16",
      "21"
    ],
    "correct": 0,
    "answer": "12",
    "solution": "(15 ÷ 3) ÷ 5 = 1\n(18 ÷ 9) × 3 = 6\n(24 ÷ 6) × (5 ÷ 4) = 5\nTotal = 1 + 6 + 5 = 12",
    "exam": "MTS - 6 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 993,
    "question": "What is the value of 0.8 × 0.8 × 0.8 + 0.7 × 0.7 × 0.7 + 2.52?",
    "options": [
      "2.125",
      "5.165",
      "4.275",
      "3.375"
    ],
    "correct": 3,
    "answer": "3.375",
    "solution": "0.8³ = 0.512, 0.7³ = 0.343\n0.512 + 0.343 + 2.52 = 3.375",
    "exam": "MTS - 8 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 994,
    "question": "The value of 8000 ÷ 10 × {(8 − 4) + (36 − 24)} is:",
    "options": [
      "800",
      "12800",
      "6400",
      "50"
    ],
    "correct": 1,
    "answer": "12800",
    "solution": "Bracket = 4 + 12 = 16\n8000 ÷ 10 = 800\n800 × 16 = 12800",
    "exam": "MTS - 8 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 995,
    "question": "What is the value of (66 − 55 + 44 − 33 + 22) / (13 × 3 + 2 × 3 − 1)?",
    "options": [
      "1",
      "4",
      "11",
      "44"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "Numerator = 66 − 55 + 44 − 33 + 22 = 44\nDenominator = 39 + 6 − 1 = 44\nValue = 44/44 = 1",
    "exam": "MTS - 8 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 996,
    "question": "The value of 1/5 of 30 − (1/4) of 20 + 1 is:",
    "options": [
      "0",
      "12",
      "2",
      "6"
    ],
    "correct": 2,
    "answer": "2",
    "solution": "1/5 of 30 = 6\n1/4 of 20 = 5\n6 − 5 + 1 = 2",
    "exam": "MTS - 8 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 997,
    "question": "The product of two co-prime numbers is 483. Find the Least Common Multiple of both numbers.",
    "options": [
      "483",
      "21",
      "1",
      "23"
    ],
    "correct": 0,
    "answer": "483",
    "solution": "For co-prime numbers HCF = 1\nLCM = product ÷ HCF = 483",
    "exam": "MTS - 8 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 998,
    "question": "What is the value of 192/64 × (47/94 + 42/84) + 182/14?",
    "options": [
      "16",
      "23",
      "8",
      "14"
    ],
    "correct": 0,
    "answer": "16",
    "solution": "192/64 = 3; 47/94 + 42/84 = 1/2 + 1/2 = 1\n3 × 1 = 3; 182/14 = 13\n3 + 13 = 16",
    "exam": "MTS - 8 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 999,
    "question": "Solve: {(42/7) × 6}{45 × 6 + 65}[63/7] − 76",
    "options": [
      "108464",
      "10998",
      "10876",
      "10987"
    ],
    "correct": 0,
    "answer": "108464",
    "solution": "(42/7) × 6 = 36\n45 × 6 + 65 = 335\n63/7 = 9\n36 × 335 × 9 = 108540; 108540 − 76 = 108464",
    "exam": "MTS - 8 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1000,
    "question": "The value of 100 ÷ (10 + 12 − 2 × 6) is:",
    "options": [
      "88",
      "12",
      "100",
      "10"
    ],
    "correct": 3,
    "answer": "10",
    "solution": "Bracket = 10 + 12 − 12 = 10\n100 ÷ 10 = 10",
    "exam": "MTS - 8 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1001,
    "question": "Simplify: 3 2/7 + 3 2/11 × 3 1/7 ÷ 4 1/3",
    "options": [
      "7 54/91",
      "9 54/91",
      "5 54/91",
      "3 54/91"
    ],
    "correct": 2,
    "answer": "5 54/91",
    "solution": "3 2/11 × 3 1/7 ÷ 4 1/3 = 35/11 × 22/7 × 3/13 = 30/13\n23/7 + 30/13 = (299 + 210)/91 = 509/91\n= 5 54/91",
    "exam": "MTS - 8 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 1002,
    "question": "The largest three-digit number which gives the same remainder 2 when divided by 3, 5 and 9 is _______.",
    "options": [
      "980",
      "992",
      "995",
      "990"
    ],
    "correct": 1,
    "answer": "992",
    "solution": "LCM(3, 5, 9) = 45\nLargest 3-digit multiple of 45 = 990\nRequired number = 990 + 2 = 992",
    "exam": "MTS - 8 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1003,
    "question": "Find the HCF of 230, 276, and 322.",
    "options": [
      "23",
      "12",
      "46",
      "14"
    ],
    "correct": 2,
    "answer": "46",
    "solution": "230 = 2 × 5 × 23\n276 = 2² × 3 × 23\n322 = 2 × 7 × 23\nHCF = 2 × 23 = 46",
    "exam": "MTS - 8 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1004,
    "question": "On simplifying the following expression, we get ______.\n(24√45 − 16√20 + √245 − 47√5) / (3 1/5 + 1 2/5 − 2 1/6 − 2 1/5 − 5 2/5 + 3 1/6)",
    "options": [
      "0",
      "3",
      "1",
      "2"
    ],
    "correct": 0,
    "answer": "0",
    "solution": "24√45 = 72√5, 16√20 = 32√5, √245 = 7√5\nNumerator = (72 − 32 + 7 − 47)√5 = 0\nDenominator = 3.2 + 1.4 − 2.2 − 5.4 + (3 1/6 − 2 1/6) = −2, non-zero\nValue = 0",
    "exam": "MTS - 8 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1005,
    "question": "The LCM of 1/6, 5/27, 4/15, 8/3 is:",
    "options": [
      "40/3",
      "3/28",
      "5/28",
      "40/5"
    ],
    "correct": 0,
    "answer": "40/3",
    "solution": "LCM of fractions = LCM of numerators ÷ HCF of denominators\nLCM(1, 5, 4, 8) = 40\nHCF(6, 27, 15, 3) = 3\nLCM = 40/3",
    "exam": "MTS - 8 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1006,
    "question": "The value of (3 ÷ 3 × 2 − 6 ÷ 3 + 7) / (5 ÷ 5 × 6 ÷ 6 + 3 + 3) is equal to:",
    "options": [
      "1",
      "3/2",
      "1 3/2",
      "2"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "Numerator: 3 ÷ 3 × 2 = 2; 6 ÷ 3 = 2; so 2 − 2 + 7 = 7\nDenominator: 5 ÷ 5 × 6 ÷ 6 = 1; so 1 + 3 + 3 = 7\nValue = 7/7 = 1",
    "exam": "MTS - 8 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1007,
    "question": "Find the value of 62.5 × 2 + 1100 − (16)² + (30)²:",
    "options": [
      "1445",
      "1869",
      "1666",
      "1900"
    ],
    "correct": 1,
    "answer": "1869",
    "solution": "62.5 × 2 = 125\n125 + 1100 − 256 + 900\n= 1869",
    "exam": "MTS - 9 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1008,
    "question": "What is that greatest four-digit number which when divided by 3 and 4 leaves remainder 2 in each case?",
    "options": [
      "9994",
      "9996",
      "9998",
      "9995"
    ],
    "correct": 2,
    "answer": "9998",
    "solution": "LCM(3, 4) = 12\nGreatest 4-digit multiple of 12 = 9996\nRequired number = 9996 + 2 = 9998",
    "exam": "MTS - 9 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1009,
    "question": "What is the smallest integer that is divisible by 12, 22 and 32?",
    "options": [
      "1056",
      "1080",
      "1144",
      "444"
    ],
    "correct": 0,
    "answer": "1056",
    "solution": "12 = 2² × 3, 22 = 2 × 11, 32 = 2⁵\nLCM = 2⁵ × 3 × 11 = 1056",
    "exam": "MTS - 9 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1010,
    "question": "What is the value of 3.25 × 3.25 × 3.25 + 0.75 × 0.75 × 0.75 + 29.25?",
    "options": [
      "64",
      "80",
      "84",
      "75"
    ],
    "correct": 0,
    "answer": "64",
    "solution": "a³ + b³ = (a + b)(a² − ab + b²) with a = 3.25, b = 0.75\n= 4 × (10.5625 − 2.4375 + 0.5625) = 4 × 8.6875 = 34.75\n34.75 + 29.25 = 64",
    "exam": "MTS - 9 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1011,
    "question": "The value of (1/2 + 3/4) ÷ (1/5 + 3/10) lies between:",
    "options": [
      "2.7 and 3.0",
      "2.0 and 2.2",
      "1.5 and 1.8",
      "2.3 and 2.6"
    ],
    "correct": 3,
    "answer": "2.3 and 2.6",
    "solution": "1/2 + 3/4 = 5/4\n1/5 + 3/10 = 1/2\n5/4 ÷ 1/2 = 2.5, which lies between 2.3 and 2.6",
    "exam": "MTS - 9 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1012,
    "question": "The numbers are in the ratio of 3 : 5. If their HCF is 11, then find the sum of two numbers.",
    "options": [
      "55",
      "33",
      "53",
      "88"
    ],
    "correct": 3,
    "answer": "88",
    "solution": "Numbers = 3 × 11 = 33 and 5 × 11 = 55\nSum = 33 + 55 = 88",
    "exam": "MTS - 9 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1013,
    "question": "What is the product of the two numbers whose HCF is 7 and LCM is 280?",
    "options": [
      "1980",
      "980",
      "3920",
      "1960"
    ],
    "correct": 3,
    "answer": "1960",
    "solution": "Product of two numbers = HCF × LCM\n= 7 × 280 = 1960",
    "exam": "MTS - 9 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1014,
    "question": "Find the value of 0.5 + 0.55 + 0.555 + 0.5555:",
    "options": [
      "1.4405",
      "1.0555",
      "1.5555",
      "2.1605"
    ],
    "correct": 3,
    "answer": "2.1605",
    "solution": "0.5 + 0.55 = 1.05\n1.05 + 0.555 = 1.605\n1.605 + 0.5555 = 2.1605",
    "exam": "MTS - 9 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1015,
    "question": "The largest four-digit number which when divided by 8, 7 and 11 leaves remainder 4 in each case is:",
    "options": [
      "9956",
      "9811",
      "9860",
      "9624"
    ],
    "correct": 2,
    "answer": "9860",
    "solution": "LCM(8, 7, 11) = 616\nLargest 4-digit multiple: 616 × 16 = 9856\nRequired number = 9856 + 4 = 9860",
    "exam": "CGL - 10 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1016,
    "question": "Evaluate: [(11.25 × 11.25 × 11.25 + 1)/(11.25 × 11.25 − 11.25 + 1)]^(1/2)",
    "options": [
      "2.5",
      "3.5",
      "4.5",
      "5.5"
    ],
    "correct": 1,
    "answer": "3.5",
    "solution": "With a = 11.25: (a³ + 1)/(a² − a + 1) = a + 1 = 12.25\n√12.25 = 3.5",
    "exam": "CGL - 10 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1017,
    "question": "Find the smallest square number that is divisible by each of 4, 9 and 10.",
    "options": [
      "500",
      "900",
      "600",
      "700"
    ],
    "correct": 1,
    "answer": "900",
    "solution": "LCM(4, 9, 10) = 180 = 2² × 3² × 5\nTo make it a perfect square, multiply by 5: 180 × 5 = 900\n900 = 30²",
    "exam": "CGL - 10 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1018,
    "question": "What is the value of 999² − 998²?",
    "options": [
      "1995",
      "1997",
      "1999",
      "2001"
    ],
    "correct": 1,
    "answer": "1997",
    "solution": "a² − b² = (a + b)(a − b)\n= (999 + 998)(1) = 1997",
    "exam": "CGL - 10 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1019,
    "question": "If √(a + √b) = √x + √y, where a = 5, b = 21, and x, y are rational numbers, determine the value of x + y.",
    "options": [
      "25",
      "10",
      "5",
      "21"
    ],
    "correct": 2,
    "answer": "5",
    "solution": "Square both sides: a + √b = x + y + 2√(xy)\nComparing rational parts: x + y = a = 5",
    "exam": "CGL - 10 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1020,
    "question": "The difference between the squares of two consecutive positive integers is 47. What is the smaller integer?",
    "options": [
      "23",
      "25",
      "35",
      "41"
    ],
    "correct": 0,
    "answer": "23",
    "solution": "(n + 1)² − n² = 2n + 1 = 47\nn = 23",
    "exam": "CGL - 10 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1021,
    "question": "Simplify the following expression: (0.75 × 0.75 × 0.75 − 0.001)/(0.75 × 0.75 + 0.075 + 0.01)",
    "options": [
      "0.45",
      "0.65",
      "0.58",
      "0.78"
    ],
    "correct": 1,
    "answer": "0.65",
    "solution": "Let a = 0.75, b = 0.1: 0.001 = b³, 0.075 = ab, 0.01 = b²\n(a³ − b³)/(a² + ab + b²) = a − b\n= 0.75 − 0.1 = 0.65",
    "exam": "CGL - 10 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1022,
    "question": "If x = √[(√5 + 2)/(√5 − 2)], then what is the value of x² − 2√5x + 8?",
    "options": [
      "2",
      "4",
      "5",
      "7"
    ],
    "correct": 3,
    "answer": "7",
    "solution": "(√5 + 2)/(√5 − 2) = (√5 + 2)²/(5 − 4), so x = √5 + 2\nx² − 2√5x + 8 = (x − √5)² − 5 + 8\n= 4 − 5 + 8 = 7",
    "exam": "CGL - 10 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1023,
    "question": "If x = 7 + 4√3, then what is the value of (√x − 1/√x)²?",
    "options": [
      "10",
      "11",
      "12",
      "14"
    ],
    "correct": 2,
    "answer": "12",
    "solution": "x = (2 + √3)², so √x = 2 + √3\n1/√x = 2 − √3\n√x − 1/√x = 2√3\nSquare = 12",
    "exam": "CGL - 12 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1024,
    "question": "If x = √((7 + 4√3)/(7 − 4√3)), then what is the value of x² − 14x + 2?",
    "options": [
      "0",
      "1",
      "2",
      "3"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "(7 + 4√3)(7 − 4√3) = 49 − 48 = 1\nSo x = √((7 + 4√3)²) = 7 + 4√3\nx + 1/x = 14 → x² − 14x + 1 = 0\nx² − 14x + 2 = 1",
    "exam": "CGL - 12 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1025,
    "question": "Find the value of 103² − 97².",
    "options": [
      "1121",
      "1320",
      "1200",
      "1424"
    ],
    "correct": 2,
    "answer": "1200",
    "solution": "a² − b² = (a + b)(a − b)\n= 200 × 6 = 1200",
    "exam": "CGL - 12 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1026,
    "question": "Find the value of [(1 1/2)³ − (1/2)³] ÷ [(1 1/2)² + 3/4 + (1/2)²].",
    "options": [
      "3",
      "1",
      "5",
      "8"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "Let a = 3/2, b = 1/2; then ab = 3/4\nExpression = (a³ − b³)/(a² + ab + b²) = a − b\n= 3/2 − 1/2 = 1",
    "exam": "CGL - 12 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1027,
    "question": "Evaluate: (0.125 − 0.027)/(0.25 + 0.15 + 0.09).",
    "options": [
      "0.4",
      "0.2",
      "0.6",
      "0.8"
    ],
    "correct": 1,
    "answer": "0.2",
    "solution": "0.125 = 0.5³, 0.027 = 0.3³; denominator = 0.5² + 0.5 × 0.3 + 0.3²\n(a³ − b³)/(a² + ab + b²) = a − b\n= 0.5 − 0.3 = 0.2",
    "exam": "CGL - 12 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1028,
    "question": "Find the value of ((0.013)³ − (0.011)³)/((0.013)² + 0.000143 + (0.011)²).",
    "options": [
      "0.004",
      "0.002",
      "0.006",
      "0.008"
    ],
    "correct": 1,
    "answer": "0.002",
    "solution": "0.013 × 0.011 = 0.000143, so the form is (a³ − b³)/(a² + ab + b²)\n= a − b = 0.013 − 0.011 = 0.002",
    "exam": "CGL - 12 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1029,
    "question": "If the number 5x2y1 is divisible by 3 and x and y are the same digit, find the value of (x + y).",
    "options": [
      "4",
      "8",
      "36",
      "34"
    ],
    "correct": 0,
    "answer": "4",
    "solution": "Digit sum = 5 + x + 2 + y + 1 = 8 + 2x must be divisible by 3\nx = 2, 5 or 8 → x + y = 4, 10 or 16\nOnly 4 is among the options",
    "exam": "CGL - 12 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1030,
    "question": "Arrange the fractions 5/9, 4/7, 3/5 and 2/3 in ascending order.",
    "options": [
      "3/5, 4/7, 2/3, 5/9",
      "5/9, 4/7, 3/5, 2/3",
      "2/3, 3/5, 4/7, 5/9",
      "4/7, 5/9, 2/3, 3/5"
    ],
    "correct": 1,
    "answer": "5/9, 4/7, 3/5, 2/3",
    "solution": "Decimal values: 5/9 ≈ 0.556, 4/7 ≈ 0.571, 3/5 = 0.6, 2/3 ≈ 0.667\nAscending: 5/9, 4/7, 3/5, 2/3",
    "exam": "CGL - 12 Sep 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1031,
    "question": "Simplify: (2 1/2 + 3.6) − 1.9",
    "options": [
      "4.2",
      "5.2",
      "6.2",
      "7.2"
    ],
    "correct": 0,
    "answer": "4.2",
    "solution": "2 1/2 = 2.5\n2.5 + 3.6 = 6.1\n6.1 − 1.9 = 4.2",
    "exam": "CGL - 12 Sep 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1032,
    "question": "Evaluate: 7 1/4 − [5/6 ÷ {1/3 − (1/2 × (3/4 − 1/4))}]",
    "options": [
      "−3 1/4",
      "3 1/4",
      "−2 3/4",
      "2 3/4"
    ],
    "correct": 2,
    "answer": "−2 3/4",
    "solution": "3/4 − 1/4 = 1/2; 1/2 × 1/2 = 1/4\n1/3 − 1/4 = 1/12\n5/6 ÷ 1/12 = 10\n7 1/4 − 10 = −2 3/4",
    "exam": "CGL - 12 Sep 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 1033,
    "question": "31³ + 18³ − 37³ + 210 is equal to:",
    "options": [
      "−36810",
      "−14820",
      "−45670",
      "−23450"
    ],
    "correct": 1,
    "answer": "−14820",
    "solution": "31³ = 29791, 18³ = 5832, 37³ = 50653\n29791 + 5832 − 50653 = −15030\n−15030 + 210 = −14820",
    "exam": "CGL - 12 Sep 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 1034,
    "question": "Let x = √3 + √5 and y = √8 + √2. Which is greater?",
    "options": [
      "x = y",
      "x > y",
      "x < y",
      "Cannot be determined"
    ],
    "correct": 2,
    "answer": "x < y",
    "solution": "x² = 3 + 5 + 2√15 = 8 + 2√15 ≈ 8 + 7.75 = 15.75\ny² = 8 + 2 + 2√16 = 10 + 8 = 18\nx² < y², so x < y",
    "exam": "CGL - 12 Sep 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1035,
    "question": "Evaluate the continued fraction: x = 2 + 1/(3 + 1/(4 + 1/2))",
    "options": [
      "67/29",
      "41/17",
      "45/19",
      "47/20"
    ],
    "correct": 0,
    "answer": "67/29",
    "solution": "4 + 1/2 = 9/2, so 1/(9/2) = 2/9\n3 + 2/9 = 29/9, so 1/(29/9) = 9/29\nx = 2 + 9/29 = 67/29",
    "exam": "CGL - 12 Sep 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1036,
    "question": "If x = √7, determine the value of x + 1/x.",
    "options": [
      "8√7/7",
      "7√7/8",
      "7√7/9",
      "9√7/7"
    ],
    "correct": 0,
    "answer": "8√7/7",
    "solution": "x + 1/x = √7 + 1/√7 = (7 + 1)/√7\n= 8/√7 = 8√7/7",
    "exam": "CGL - 12 Sep 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1037,
    "question": "If x = √((2 + √3)/(2 − √3)), then determine the value of x² + x − 9.",
    "options": [
      "3√3",
      "5√3",
      "7√3",
      "9√3"
    ],
    "correct": 1,
    "answer": "5√3",
    "solution": "(2 + √3)(2 − √3) = 1, so x = 2 + √3\nx² = 7 + 4√3\nx² + x − 9 = 7 + 4√3 + 2 + √3 − 9 = 5√3",
    "exam": "CGL - 12 Sep 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1038,
    "question": "Simplify: 1/(7 + √2) + 1/(7 − √2) − 14/(49 − 2)",
    "options": [
      "0",
      "1",
      "2",
      "√2"
    ],
    "correct": 0,
    "answer": "0",
    "solution": "1/(7 + √2) + 1/(7 − √2) = (7 − √2 + 7 + √2)/(49 − 2) = 14/47\n14/47 − 14/47 = 0",
    "exam": "CGL - 12 Sep 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1039,
    "question": "A number n is divisible by 7. When this number is divided by 4, 6 and 8, it leaves a remainder 3 in each case. The least value of n is",
    "options": [
      "147",
      "150",
      "148",
      "149"
    ],
    "correct": 0,
    "answer": "147",
    "solution": "LCM(4, 6, 8) = 24, so n = 24k + 3.\nTry k = 1, 2, …: 27, 51, 75, 99, 123, 147.\n147 = 7 × 21 is the first divisible by 7.",
    "exam": "CGL - 13 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1040,
    "question": "Solve √(156 + √(156 + √(156 + …)))",
    "options": [
      "11",
      "12",
      "14",
      "13"
    ],
    "correct": 3,
    "answer": "13",
    "solution": "Let x = the value; then x = √(156 + x).\nx² − x − 156 = 0, so (x − 13)(x + 12) = 0.\nx is positive, so x = 13.",
    "exam": "CGL - 13 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1041,
    "question": "What is the smallest number that is a perfect square and is also divisible by 6, 15, and 20?",
    "options": [
      "700",
      "900",
      "600",
      "800"
    ],
    "correct": 1,
    "answer": "900",
    "solution": "LCM(6, 15, 20) = 60 = 2² × 3 × 5.\nTo make every prime power even, multiply by 3 × 5 = 15.\n60 × 15 = 900 = 30².",
    "exam": "CGL - 13 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1042,
    "question": "The square root of 1.44 × 0.81 is:",
    "options": [
      "0.98",
      "1.08",
      "1.18",
      "1.28"
    ],
    "correct": 1,
    "answer": "1.08",
    "solution": "√1.44 = 1.2 and √0.81 = 0.9.\n1.2 × 0.9 = 1.08.",
    "exam": "CGL - 13 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1043,
    "question": "Find the value of √(23 − 2√132) − 1/√(23 − 2√132).",
    "options": [
      "−2√11",
      "2√11",
      "−2√12",
      "2√12"
    ],
    "correct": 0,
    "answer": "−2√11",
    "solution": "23 − 2√132 = (√12 − √11)², since 12 + 11 = 23 and 12 × 11 = 132.\nSo √(23 − 2√132) = √12 − √11\n1/(√12 − √11) = √12 + √11\nDifference = (√12 − √11) − (√12 + √11) = −2√11",
    "exam": "CGL - 13 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1044,
    "question": "If √(0.03 × 0.3 × a) = 0.3 × √0.3, find a.",
    "options": [
      "0.03",
      "0.3",
      "3",
      "30"
    ],
    "correct": 2,
    "answer": "3",
    "solution": "Square both sides: 0.009a = 0.09 × 0.3 = 0.027\na = 0.027 ÷ 0.009 = 3",
    "exam": "CGL - 13 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1045,
    "question": "Evaluate 196².",
    "options": [
      "38496",
      "38436",
      "36466",
      "38416"
    ],
    "correct": 3,
    "answer": "38416",
    "solution": "196² = (200 − 4)² = 40000 − 1600 + 16\n= 38416",
    "exam": "CGL - 13 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1046,
    "question": "Find the value of (3.5×3.5×3.5 − 2.5×2.5×2.5)/(12.25 + 8.75 + 6.25).",
    "options": [
      "0",
      "1",
      "3",
      "2"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "With a = 3.5, b = 2.5: denominator = a² + ab + b².\n(a³ − b³)/(a² + ab + b²) = a − b\n= 3.5 − 2.5 = 1",
    "exam": "CGL - 13 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1047,
    "question": "What is the mean proportional between 12 − 4√2 and 3 + √2?",
    "options": [
      "2√7",
      "3√5",
      "6√7",
      "7√5"
    ],
    "correct": 0,
    "answer": "2√7",
    "solution": "Mean proportional = √[(12 − 4√2)(3 + √2)]\n(12 − 4√2)(3 + √2) = 36 + 12√2 − 12√2 − 8 = 28\n√28 = 2√7",
    "exam": "CGL - 13 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1048,
    "question": "The average of n consecutive multiples of 11 is 143. If the difference between the largest and the smallest number in the set is 132, find the value of n.",
    "options": [
      "10",
      "11",
      "12",
      "13"
    ],
    "correct": 3,
    "answer": "13",
    "solution": "Consecutive multiples of 11 differ by 11.\nLargest − smallest = 11(n − 1) = 132 ⇒ n − 1 = 12\nn = 13",
    "exam": "CGL - 13 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1049,
    "question": "Suppose p = √3 + √7, q = √8 + √2 and r = 2√3 + 2. Which of the following is true?",
    "options": [
      "p < q < r",
      "r < q < p",
      "q < p < r",
      "p < r < q"
    ],
    "correct": 2,
    "answer": "q < p < r",
    "solution": "Square each: p² = 10 + 2√21 ≈ 19.17, q² = 10 + 2√16 = 18, r² = 16 + 8√3 ≈ 29.86\nSo q < p < r",
    "exam": "CGL - 13 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1050,
    "question": "Evaluate: 7 − [3/4 ÷ {1/8 + (1/2 × (1 − 1/4))}]",
    "options": [
      "11/2",
      "21/4",
      "23/4",
      "25/4"
    ],
    "correct": 0,
    "answer": "11/2",
    "solution": "1/2 × (1 − 1/4) = 1/2 × 3/4 = 3/8\n1/8 + 3/8 = 1/2\n3/4 ÷ 1/2 = 3/2\n7 − 3/2 = 11/2",
    "exam": "CGL - 13 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1051,
    "question": "If t = √6 + 3, find t² − 6√6.",
    "options": [
      "3",
      "5",
      "9",
      "15"
    ],
    "correct": 3,
    "answer": "15",
    "solution": "t² = 6 + 6√6 + 9 = 15 + 6√6\nt² − 6√6 = 15",
    "exam": "CGL - 13 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1052,
    "question": "What is the value of 5 + 55 + 555 + 5555 + 55555?",
    "options": [
      "61725",
      "62215",
      "63215",
      "64120"
    ],
    "correct": 0,
    "answer": "61725",
    "solution": "Add the units digits: five 5s = 25, write 5 carry 2.\nTens: four 5s + 2 = 22, write 2 carry 2.\nHundreds: 15 + 2 = 17; thousands: 10 + 1 = 11; ten-thousands: 5 + 1 = 6.\nSum = 61725.",
    "exam": "CGL - 13 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1053,
    "question": "Simplify: (2 1/4 + 3.8) − 2 1/5",
    "options": [
      "3.45",
      "3.65",
      "3.85",
      "4.05"
    ],
    "correct": 2,
    "answer": "3.85",
    "solution": "2 1/4 = 2.25 and 2 1/5 = 2.2.\n(2.25 + 3.8) − 2.2 = 6.05 − 2.2 = 3.85.",
    "exam": "CGL - 13 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1054,
    "question": "Evaluate: 1/(√16 − √15) − 1/(√15 − √14) + 1/(√14 − √13) − 1/(√13 − √12) + 1/(√12 − √11) = ?",
    "options": [
      "4 + √11",
      "3 − √11",
      "2 − √11",
      "1 + √11"
    ],
    "correct": 0,
    "answer": "4 + √11",
    "solution": "Rationalise: 1/(√n − √(n−1)) = √n + √(n−1).\nSum = (4 + √15) − (√15 + √14) + (√14 + √13) − (√13 + √12) + (√12 + √11).\nMiddle terms cancel, leaving 4 + √11.",
    "exam": "CGL - 13 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1055,
    "question": "A pump fills 0.625 liters of water every second. How much does it fill in 6 seconds?",
    "options": [
      "3.5 L",
      "3.75 L",
      "4.0 L",
      "4.25 L"
    ],
    "correct": 1,
    "answer": "3.75 L",
    "solution": "0.625 × 6 = 3.75 L.",
    "exam": "CGL - 13 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1056,
    "question": "Simplify the following expression completely: (2√3 − √2)(2√3 + √2)",
    "options": [
      "14",
      "10",
      "12",
      "4"
    ],
    "correct": 1,
    "answer": "10",
    "solution": "(a − b)(a + b) = a² − b²\n(2√3)² − (√2)² = 12 − 2 = 10",
    "exam": "CGL - 14 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1057,
    "question": "Simplify the following expression completely: [√(10 + √84) + √(10 − √84)] / [√(14 + √96) − √(14 − √96)]",
    "options": [
      "√7/2",
      "√14/2",
      "√7/√3",
      "√(7/3)"
    ],
    "correct": 1,
    "answer": "√14/2",
    "solution": "√(10 ± √84) = √7 ± √3, so numerator = 2√7\n√(14 ± √96) = √12 ± √2, so denominator = 2√2\nValue = √7/√2 = √14/2",
    "exam": "CGL - 14 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 1058,
    "question": "Find the value of 0.47̅ + 0.58̅ (the bar is on the last digit only).",
    "options": [
      "1.05̅",
      "2.065̅",
      "1.06̅",
      "2.06̅"
    ],
    "correct": 2,
    "answer": "1.06̅",
    "solution": "0.47̅ = (47 − 4)/90 = 43/90\n0.58̅ = (58 − 5)/90 = 53/90\nSum = 96/90 = 1.0666… = 1.06̅",
    "exam": "CGL - 14 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1059,
    "question": "Simplify: [(1/0.2)³ − (1/0.5)³] / [(1/0.2)² + (1/(0.2 × 0.5)) + (1/0.5)²]",
    "options": [
      "1",
      "3",
      "2",
      "4"
    ],
    "correct": 1,
    "answer": "3",
    "solution": "Let a = 1/0.2 = 5 and b = 1/0.5 = 2; middle term = ab = 10\nExpression = (a³ − b³)/(a² + ab + b²) = a − b\n= 5 − 2 = 3",
    "exam": "CGL - 14 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1060,
    "question": "Find the value of x + y if the number 985x3678y is divisible by 72.",
    "options": [
      "5",
      "12",
      "9",
      "8"
    ],
    "correct": 3,
    "answer": "8",
    "solution": "72 = 8 × 9\nDivisible by 8: 78y must be divisible by 8 → y = 4 (784)\nDigit sum = 9+8+5+x+3+6+7+8+4 = 50 + x, divisible by 9 → x = 4\nx + y = 8",
    "exam": "CGL - 14 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1061,
    "question": "What is the value of (0.2×0.2×0.2 + 0.04×0.04×0.04)/(0.4×0.4×0.4 + 0.08×0.08×0.08)?",
    "options": [
      "0.015",
      "0.125",
      "0.035",
      "0.145"
    ],
    "correct": 1,
    "answer": "0.125",
    "solution": "Each denominator term is 2 times the matching numerator term, so each cube is 8 times larger\nDenominator = 8 × numerator\nValue = 1/8 = 0.125",
    "exam": "CGL - 14 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1062,
    "question": "Find the product: 1.5 × 3 1/3 × 2/5",
    "options": [
      "2.0",
      "2.5",
      "3.0",
      "3.5"
    ],
    "correct": 0,
    "answer": "2.0",
    "solution": "1.5 = 3/2 and 3 1/3 = 10/3\n3/2 × 10/3 × 2/5 = 2",
    "exam": "CGL - 14 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1063,
    "question": "0.2 + 0.02 + 0.002 = ?",
    "options": [
      "0.220",
      "0.222",
      "0.224",
      "0.226"
    ],
    "correct": 1,
    "answer": "0.222",
    "solution": "0.200 + 0.020 + 0.002 = 0.222",
    "exam": "CGL - 14 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1064,
    "question": "What is the result of 3 2/5 ÷ 0.8?",
    "options": [
      "1.0",
      "1.25",
      "4.25",
      "1.75"
    ],
    "correct": 2,
    "answer": "4.25",
    "solution": "3 2/5 = 3.4\n3.4 ÷ 0.8 = 4.25",
    "exam": "CGL - 14 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1065,
    "question": "If x = √6 − √2, and y = √5 − √3, then which of the following is true?",
    "options": [
      "x = y",
      "x < y",
      "x > y",
      "Cannot be determined"
    ],
    "correct": 2,
    "answer": "x > y",
    "solution": "x = (6 − 2)/(√6 + √2) = 4/(√6 + √2) ≈ 4/3.86 ≈ 1.04\ny = (5 − 3)/(√5 + √3) = 2/(√5 + √3) ≈ 2/3.97 ≈ 0.50\nSo x > y",
    "exam": "CGL - 14 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1066,
    "question": "Evaluate: (1/5 ÷ 1/3) ÷ (1/10 + 1 − 8/10)",
    "options": [
      "4",
      "2",
      "6",
      "3"
    ],
    "correct": 1,
    "answer": "2",
    "solution": "1/5 ÷ 1/3 = 3/5\n1/10 + 1 − 8/10 = 3/10\n3/5 ÷ 3/10 = 2",
    "exam": "CGL - 14 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1067,
    "question": "What is the average of all three-digit numbers divisible by 19?",
    "options": [
      "475",
      "525",
      "551",
      "575"
    ],
    "correct": 2,
    "answer": "551",
    "solution": "Smallest = 19 × 6 = 114, largest = 19 × 52 = 988\nThey form an AP, so average = (114 + 988)/2 = 551",
    "exam": "CGL - 14 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1068,
    "question": "Simplify: √72 + √20 − √18",
    "options": [
      "5√2",
      "3√2 + 2√5",
      "6√2",
      "7√2"
    ],
    "correct": 1,
    "answer": "3√2 + 2√5",
    "solution": "√72 = 6√2, √20 = 2√5, √18 = 3√2\n6√2 + 2√5 − 3√2 = 3√2 + 2√5",
    "exam": "CGL - 14 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1069,
    "question": "If x = (√5 + √3)/(√5 − √3) + (√5 − √3)/(√5 + √3), then the value of x is:",
    "options": [
      "2",
      "3",
      "4",
      "8"
    ],
    "correct": 3,
    "answer": "8",
    "solution": "Common denominator (√5)² − (√3)² = 2\nNumerator = (√5 + √3)² + (√5 − √3)² = 2(5 + 3) = 16\nx = 16/2 = 8",
    "exam": "CGL - 15 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1070,
    "question": "If n is a natural number, then n(n + 1)(n + 2)(n + 3) + 1 is always:",
    "options": [
      "A perfect square",
      "Not a perfect square",
      "A prime number",
      "An even number"
    ],
    "correct": 0,
    "answer": "A perfect square",
    "solution": "n(n + 3) × (n + 1)(n + 2) = (n² + 3n)(n² + 3n + 2)\nLet k = n² + 3n: k(k + 2) + 1 = (k + 1)²\nSo it is always a perfect square",
    "exam": "CGL - 15 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1071,
    "question": "Evaluate: (1 − 1/3)(1 − 1/4)(1 − 1/5) … (1 − 1/36)",
    "options": [
      "1/2",
      "1/3",
      "1/16",
      "1/18"
    ],
    "correct": 3,
    "answer": "1/18",
    "solution": "= 2/3 × 3/4 × 4/5 × … × 35/36\nAll middle terms cancel, leaving 2/36 = 1/18",
    "exam": "CGL - 15 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1072,
    "question": "If √5 = 2.236, then find the value of (10 − √5)/√5.",
    "options": [
      "1.452",
      "3.472",
      "4.587",
      "5.256"
    ],
    "correct": 1,
    "answer": "3.472",
    "solution": "(10 − √5)/√5 = 10/√5 − 1 = 2√5 − 1\n= 4.472 − 1 = 3.472",
    "exam": "CGL - 15 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1073,
    "question": "The difference between the squares of two consecutive even numbers is 84. Find the square root of their sum.",
    "options": [
      "√20",
      "√22",
      "√42",
      "√45"
    ],
    "correct": 2,
    "answer": "√42",
    "solution": "(n + 2)² − n² = 4n + 4 = 84 → n = 20\nNumbers 20 and 22, sum = 42\nSquare root = √42",
    "exam": "CGL - 15 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1074,
    "question": "Simplify the following decimal radical expression completely: √6.25 − √2.25 + √0.25",
    "options": [
      "1/2",
      "5/2",
      "7/2",
      "3/2"
    ],
    "correct": 3,
    "answer": "3/2",
    "solution": "√6.25 = 2.5, √2.25 = 1.5, √0.25 = 0.5\n2.5 − 1.5 + 0.5 = 1.5 = 3/2",
    "exam": "CGL - 15 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1075,
    "question": "If √(1 + x/121) = 12/11, find the value of x.",
    "options": [
      "11",
      "20",
      "23",
      "18"
    ],
    "correct": 2,
    "answer": "23",
    "solution": "Square both sides: 1 + x/121 = 144/121\nx/121 = 23/121 → x = 23",
    "exam": "CGL - 15 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1076,
    "question": "If x = 0.12̅ (only 2 recurring) and y = 0.1̅2̅ (12 recurring), find the value of x + y.",
    "options": [
      "1/9",
      "241/990",
      "23/99",
      "71/297"
    ],
    "correct": 1,
    "answer": "241/990",
    "solution": "x = (12 − 1)/90 = 11/90 = 121/990\ny = 12/99 = 120/990\nx + y = 241/990",
    "exam": "CGL - 15 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1077,
    "question": "Solve: 1/(√5 + √4) + 1/(√6 + √5) + 1/(√7 + √6)",
    "options": [
      "√7 − 2",
      "√7 + 2",
      "√5 − 2",
      "0"
    ],
    "correct": 0,
    "answer": "√7 − 2",
    "solution": "Rationalise each term: 1/(√(n+1) + √n) = √(n+1) − √n\nSum = (√5 − 2) + (√6 − √5) + (√7 − √6)\n= √7 − 2",
    "exam": "CGL - 15 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1078,
    "question": "Simplify: (2.5 + 5/8)² − (7/4 × 2.4)",
    "options": [
      "5.5656",
      "6.2225",
      "7.0625",
      "8.0625"
    ],
    "correct": 0,
    "answer": "5.5656",
    "solution": "2.5 + 5/8 = 3.125\n3.125² = 9.765625\n7/4 × 2.4 = 4.2\n9.765625 − 4.2 = 5.565625 ≈ 5.5656",
    "exam": "CGL - 15 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1079,
    "question": "Simplify: (9/4 ÷ 18/7) × (8/3 ÷ 4/9)",
    "options": [
      "21/4",
      "7/2",
      "9/2",
      "4/3"
    ],
    "correct": 0,
    "answer": "21/4",
    "solution": "9/4 ÷ 18/7 = 9/4 × 7/18 = 7/8\n8/3 ÷ 4/9 = 8/3 × 9/4 = 6\n7/8 × 6 = 21/4",
    "exam": "CGL - 15 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1080,
    "question": "Simplify: ((2.5 + 3/5) ÷ (3.5 − 1/4)) + 0.75",
    "options": [
      "1.3714",
      "1.7038",
      "3.1429",
      "4.1429"
    ],
    "correct": 1,
    "answer": "1.7038",
    "solution": "2.5 + 0.6 = 3.1\n3.5 − 0.25 = 3.25\n3.1 ÷ 3.25 ≈ 0.9538\n0.9538 + 0.75 ≈ 1.7038",
    "exam": "CGL - 15 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1081,
    "question": "Which of the following equals 20?",
    "options": [
      "(√8 + √2)² − 4√16",
      "(√9 + √11)²",
      "(√6 + √4)² + 2√24",
      "(√13 + √7)² − 2√91"
    ],
    "correct": 3,
    "answer": "(√13 + √7)² − 2√91",
    "solution": "(√13 + √7)² = 13 + 7 + 2√91 = 20 + 2√91\nSubtracting 2√91 leaves 20\nThe others give 2, 20 + 2√99 and 10 + 4√24",
    "exam": "CGL - 15 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1082,
    "question": "What is the value of (5/6 × 3.6) ÷ 0.9?",
    "options": [
      "4.5",
      "3.5",
      "10/3",
      "3"
    ],
    "correct": 2,
    "answer": "10/3",
    "solution": "5/6 × 3.6 = 3\n3 ÷ 0.9 = 10/3",
    "exam": "CGL - 15 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1083,
    "question": "Express 0.363636... as a fraction.",
    "options": [
      "3/11",
      "6/11",
      "5/11",
      "4/11"
    ],
    "correct": 3,
    "answer": "4/11",
    "solution": "Two repeating digits: 0.3636... = 36/99\n36/99 = 4/11",
    "exam": "CGL - 15 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1084,
    "question": "Simplify: √72 − √18 + √50",
    "options": [
      "8√2",
      "7√2",
      "6√2",
      "5√2"
    ],
    "correct": 0,
    "answer": "8√2",
    "solution": "√72 = 6√2, √18 = 3√2, √50 = 5√2\n6√2 − 3√2 + 5√2 = 8√2",
    "exam": "CGL - 15 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1085,
    "question": "Simplify: (5.6 − 2 4/5) + (1 3/8 ÷ 0.55)",
    "options": [
      "5.3",
      "6.2",
      "7.8",
      "5.8"
    ],
    "correct": 0,
    "answer": "5.3",
    "solution": "5.6 − 2.8 = 2.8\n1 3/8 = 1.375, and 1.375 ÷ 0.55 = 2.5\nSum = 2.8 + 2.5 = 5.3",
    "exam": "CGL - 15 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1086,
    "question": "Which of the following represents the correct simplified value of the continued fraction: z = 3 + 1/(4 + 1/(4 + 1/4))?",
    "options": [
      "233/72",
      "167/21",
      "61/20",
      "59/19"
    ],
    "correct": 0,
    "answer": "233/72",
    "solution": "4 + 1/4 = 17/4, so 1/(17/4) = 4/17\n4 + 4/17 = 72/17, so 1/(72/17) = 17/72\nz = 3 + 17/72 = 233/72",
    "exam": "CGL - 15 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1087,
    "question": "Which of the following statements is not correct?",
    "options": [
      "If a number is the sum of two odd primes, then the number is a composite number.",
      "A positive composite number can be written as product of two or more primes.",
      "A positive integer is prime if it has only two positive integer divisors.",
      "An even number is always a composite number."
    ],
    "correct": 3,
    "answer": "An even number is always a composite number.",
    "solution": "2 is even but prime, so 'an even number is always composite' is false\nSum of two odd primes is even and at least 6, so it is composite\nThe other two statements are standard facts",
    "exam": "CGL - 16 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1088,
    "question": "If 3/4 of a number is 72, then what is 2/3 of that same number?",
    "options": [
      "54",
      "64",
      "74",
      "84"
    ],
    "correct": 1,
    "answer": "64",
    "solution": "Number = 72 × 4/3 = 96\n2/3 of 96 = 64",
    "exam": "CGL - 16 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1089,
    "question": "If a 6-digit number 4x57y2 is divisible by 72, then what is the value of (x + y)?",
    "options": [
      "8",
      "9",
      "10",
      "7"
    ],
    "correct": 1,
    "answer": "9",
    "solution": "72 = 8 × 9\nDivisible by 8: 7y2 must be divisible by 8, so y = 1, 5 or 9\nDivisible by 9: 4 + x + 5 + 7 + y + 2 = 18 + x + y, so x + y = 9 or 18\nOf the options, only 9 is possible (e.g. x = 4, y = 5)",
    "exam": "CGL - 16 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1090,
    "question": "Which of the following is true?",
    "options": [
      "⁴√10 > ∛6",
      "∛6 > ⁴√10",
      "∛6 and ⁴√10 cannot be compared",
      "∛6 = ⁴√10"
    ],
    "correct": 1,
    "answer": "∛6 > ⁴√10",
    "solution": "Raise both to the 12th power\n(∛6)¹² = 6⁴ = 1296\n(⁴√10)¹² = 10³ = 1000\nSo ∛6 > ⁴√10",
    "exam": "CGL - 16 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1091,
    "question": "If a nine-digit number 489x6378y is divisible by 72, then the value of √(8x + 6y) will be:",
    "options": [
      "8",
      "4",
      "6",
      "2"
    ],
    "correct": 0,
    "answer": "8",
    "solution": "Divisible by 8: 78y must be divisible by 8, so y = 4 (784)\nDivisible by 9: 4+8+9+x+6+3+7+8+4 = 49 + x, so x = 5\n√(8 × 5 + 6 × 4) = √64 = 8",
    "exam": "CGL - 16 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1092,
    "question": "Determine the number of integers between 200 and 600 that are divisible by both 5 and 7.",
    "options": [
      "10",
      "11",
      "12",
      "13"
    ],
    "correct": 2,
    "answer": "12",
    "solution": "Divisible by both means divisible by 35\nFirst = 210 (35 × 6), last = 595 (35 × 17)\nCount = 17 − 6 + 1 = 12",
    "exam": "CGL - 16 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1093,
    "question": "Find the value of √(5 − 2√6) − 1/√(5 − 2√6).",
    "options": [
      "−2√2",
      "2√2",
      "−2√3",
      "2√3"
    ],
    "correct": 0,
    "answer": "−2√2",
    "solution": "5 − 2√6 = (√3 − √2)², so √(5 − 2√6) = √3 − √2\n1/(√3 − √2) = √3 + √2\n(√3 − √2) − (√3 + √2) = −2√2",
    "exam": "CGL - 16 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1094,
    "question": "Find the value of √(15 − 2√56) − 1/√(15 − 2√56).",
    "options": [
      "−2√7",
      "2√7",
      "−2√8",
      "2√8"
    ],
    "correct": 0,
    "answer": "−2√7",
    "solution": "15 − 2√56 = (√8 − √7)², so the root is √8 − √7\n1/(√8 − √7) = √8 + √7\n(√8 − √7) − (√8 + √7) = −2√7",
    "exam": "CGL - 16 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1095,
    "question": "What is the difference between the squares of the consecutive numbers 51 and 50?",
    "options": [
      "99",
      "100",
      "101",
      "111"
    ],
    "correct": 2,
    "answer": "101",
    "solution": "51² − 50² = (51 − 50)(51 + 50)\n= 1 × 101 = 101",
    "exam": "CGL - 16 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1096,
    "question": "A library has 1521 books. The librarian arranges them equally on square racks. How many books should be on each side of a square rack?",
    "options": [
      "41",
      "31",
      "49",
      "39"
    ],
    "correct": 3,
    "answer": "39",
    "solution": "A square arrangement needs n × n = 1521\nn = √1521 = 39",
    "exam": "CGL - 16 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1097,
    "question": "A container holds 6 1/2 litres of juice. If 1.75 litres are removed three times, how much juice remains?",
    "options": [
      "1.25",
      "1.75",
      "1.5",
      "2"
    ],
    "correct": 0,
    "answer": "1.25",
    "solution": "Removed = 3 × 1.75 = 5.25 litres\nRemaining = 6.5 − 5.25 = 1.25 litres",
    "exam": "CGL - 16 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1098,
    "question": "Simplify: (3 1/4 + 4.8) ÷ 0.85 + (1.6 × 3/4)",
    "options": [
      "241/85",
      "853/85",
      "965/85",
      "907/85"
    ],
    "correct": 3,
    "answer": "907/85",
    "solution": "3.25 + 4.8 = 8.05\n8.05 ÷ 0.85 = 805/85\n1.6 × 3/4 = 1.2 = 102/85\nTotal = 907/85",
    "exam": "CGL - 16 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1099,
    "question": "Simplify: [(3/4) + (7/8 ÷ 5/6)] ÷ [(5/3) − (4/9 × 3/5)]",
    "options": [
      "9/7",
      "8/7",
      "7/9",
      "9/10"
    ],
    "correct": 0,
    "answer": "9/7",
    "solution": "7/8 ÷ 5/6 = 21/20; 3/4 + 21/20 = 36/20 = 9/5\n4/9 × 3/5 = 4/15; 5/3 − 4/15 = 21/15 = 7/5\n(9/5) ÷ (7/5) = 9/7",
    "exam": "CGL - 16 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1100,
    "question": "Simplify: (7/9 + 5/6) ÷ (11/12 − 2/5)",
    "options": [
      "262/97",
      "272/53",
      "282/87",
      "290/93"
    ],
    "correct": 3,
    "answer": "290/93",
    "solution": "7/9 + 5/6 = 29/18\n11/12 − 2/5 = 31/60\n29/18 × 60/31 = 290/93",
    "exam": "CGL - 16 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1101,
    "question": "What is the value of: (√27 + √3)² − (√12 + √3)²",
    "options": [
      "21",
      "20",
      "22",
      "24"
    ],
    "correct": 0,
    "answer": "21",
    "solution": "√27 + √3 = 4√3, square = 48\n√12 + √3 = 3√3, square = 27\n48 − 27 = 21",
    "exam": "CGL - 16 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1102,
    "question": "Simplify: √80 + √45 − √5",
    "options": [
      "6√5",
      "7√5",
      "8√5",
      "9√5"
    ],
    "correct": 0,
    "answer": "6√5",
    "solution": "√80 = 4√5, √45 = 3√5\n4√5 + 3√5 − √5 = 6√5",
    "exam": "CGL - 16 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1103,
    "question": "Simplify: 3/4 + 2/3 ÷ 4/9 ÷ 5/2 − 1/4 × 2/5",
    "options": [
      "50/40",
      "51/40",
      "39/40",
      "11/10"
    ],
    "correct": 0,
    "answer": "50/40",
    "solution": "2/3 ÷ 4/9 = 3/2, then 3/2 ÷ 5/2 = 3/5\n1/4 × 2/5 = 1/10\n3/4 + 3/5 − 1/10 = 30/40 + 24/40 − 4/40\n= 50/40",
    "exam": "CGL - 16 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1104,
    "question": "A container holds 8 1/2 litres of oil. If 1.125 litres are removed three times, how much oil is left?",
    "options": [
      "5 1/8",
      "4 3/4",
      "5 1/4",
      "5"
    ],
    "correct": 0,
    "answer": "5 1/8",
    "solution": "Removed = 3 × 1.125 = 3.375 L\nLeft = 8.5 − 3.375 = 5.125 L\n= 5 1/8 litres",
    "exam": "CGL - 16 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1105,
    "question": "Simplify: 3 1/4 + 4.8 ÷ 1.2 + 2.5 × 3/5",
    "options": [
      "35/4",
      "31/4",
      "33/4",
      "37/4"
    ],
    "correct": 0,
    "answer": "35/4",
    "solution": "4.8 ÷ 1.2 = 4\n2.5 × 3/5 = 1.5\n3.25 + 4 + 1.5 = 8.75 = 35/4",
    "exam": "CGL - 16 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1106,
    "question": "Simplify: √(17 + 12√2)",
    "options": [
      "4 + √2",
      "2 + 3√2",
      "3 + 2√2",
      "5 + √4"
    ],
    "correct": 2,
    "answer": "3 + 2√2",
    "solution": "(3 + 2√2)² = 9 + 8 + 12√2 = 17 + 12√2\nSo √(17 + 12√2) = 3 + 2√2",
    "exam": "CGL - 17 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1107,
    "question": "Simplify: (3.6 + 2.125) × 0.4 − (0.84 ÷ 0.2)",
    "options": [
      "−1.91",
      "1.91",
      "−2.29",
      "2.29"
    ],
    "correct": 0,
    "answer": "−1.91",
    "solution": "3.6 + 2.125 = 5.725, × 0.4 = 2.29\n0.84 ÷ 0.2 = 4.2\n2.29 − 4.2 = −1.91",
    "exam": "CGL - 17 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1108,
    "question": "Evaluate: (0.5 × 0.5 × 0.5 + 0.01 × 0.01 × 0.01) ÷ (1.5 × 1.5 × 1.5 + 0.03 × 0.03 × 0.03)",
    "options": [
      "1/9",
      "1/81",
      "1/27",
      "1/3"
    ],
    "correct": 2,
    "answer": "1/27",
    "solution": "1.5 = 3 × 0.5 and 0.03 = 3 × 0.01\nDenominator = 27 × (0.5³ + 0.01³)\nValue = 1/27",
    "exam": "CGL - 17 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1109,
    "question": "Find the value of (0.03³ + 0.006³) ÷ (0.3³ + 0.06³)",
    "options": [
      "0.1",
      "0.01",
      "0.001",
      "0.0001"
    ],
    "correct": 2,
    "answer": "0.001",
    "solution": "Each term in the numerator is 1/10 of the matching term in the denominator\nSo each cube is 1/1000 of it\nValue = 0.001",
    "exam": "CGL - 17 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1110,
    "question": "Find the product of 0.12 and 0.5.",
    "options": [
      "0.06",
      "0.6",
      "0.006",
      "0.612"
    ],
    "correct": 0,
    "answer": "0.06",
    "solution": "12 × 5 = 60, with 3 decimal places → 0.060.\nProduct = 0.06.",
    "exam": "CGL - 17 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1111,
    "question": "A PT teacher arranges students into a solid square drill. After the arrangement, he finds that 24 students are left over. If the total number of students is 2140, how many students are in each row?",
    "options": [
      "44",
      "54",
      "46",
      "56"
    ],
    "correct": 2,
    "answer": "46",
    "solution": "Students in the square = 2140 − 24 = 2116.\n√2116 = 46 students per row.",
    "exam": "CGL - 17 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1112,
    "question": "Evaluate √(30 + √(30 + √(30 + ⋯))).",
    "options": [
      "5",
      "3",
      "10",
      "6"
    ],
    "correct": 3,
    "answer": "6",
    "solution": "Let x = the expression; then x = √(30 + x).\nx² − x − 30 = 0 → (x − 6)(x + 5) = 0.\nx is positive, so x = 6.",
    "exam": "CGL - 17 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1113,
    "question": "What will come in place of ? to satisfy the equation: (√5 + 3)² = ? + 6√5",
    "options": [
      "12",
      "14",
      "16",
      "18"
    ],
    "correct": 1,
    "answer": "14",
    "solution": "(√5 + 3)² = 5 + 9 + 2 × 3 × √5 = 14 + 6√5.\nSo ? = 14.",
    "exam": "CGL - 18 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1114,
    "question": "Solve: √5625 − √1225 + 10",
    "options": [
      "30",
      "40",
      "50",
      "60"
    ],
    "correct": 2,
    "answer": "50",
    "solution": "√5625 = 75 and √1225 = 35.\n75 − 35 + 10 = 50.",
    "exam": "CGL - 18 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1115,
    "question": "What is the value of (0.2³ + 0.3³) ÷ (0.6³ + 0.9³)?",
    "options": [
      "1/3",
      "1/9",
      "1/27",
      "1/8"
    ],
    "correct": 2,
    "answer": "1/27",
    "solution": "0.6 = 3 × 0.2 and 0.9 = 3 × 0.3.\nDenominator = 27 × (0.2³ + 0.3³).\nValue = 1/27.",
    "exam": "CGL - 18 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1116,
    "question": "Simplify: ((0.12)² + (0.24)²) ÷ ((0.03)² + (0.06)²)",
    "options": [
      "4",
      "8",
      "16",
      "64"
    ],
    "correct": 2,
    "answer": "16",
    "solution": "0.12 = 4 × 0.03 and 0.24 = 4 × 0.06.\nNumerator = 16 × denominator.\nValue = 16.",
    "exam": "CGL - 18 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1117,
    "question": "Identify the incorrect relationship(s) from the list below:\ni. √7 + √3 = √6 + √4\nii. √7 + √3 < √6 + √4\niii. √7 + √3 > √6 + √4",
    "options": [
      "i",
      "ii",
      "i and iii",
      "ii and iii"
    ],
    "correct": 2,
    "answer": "i and iii",
    "solution": "Square both: (√7 + √3)² = 10 + 2√21 and (√6 + √4)² = 10 + 2√24\n√21 < √24, so √7 + √3 < √6 + √4\nOnly ii is true, so i and iii are incorrect",
    "exam": "CGL - 18 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1118,
    "question": "Evaluate: {(0.05)³ + (0.03)³} ÷ {(0.5)³ + (0.3)³}",
    "options": [
      "0.01",
      "0.001",
      "0.0001",
      "0.1"
    ],
    "correct": 1,
    "answer": "0.001",
    "solution": "Each base in the numerator is 1/10 of the matching base in the denominator\nSo each cube is 1/1000 of it\nValue = 0.001",
    "exam": "CGL - 18 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1119,
    "question": "Find the value of √441 + √361 − 10",
    "options": [
      "20",
      "30",
      "40",
      "50"
    ],
    "correct": 1,
    "answer": "30",
    "solution": "√441 = 21, √361 = 19\n21 + 19 − 10 = 30",
    "exam": "CGL - 18 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1120,
    "question": "Solve: √4489 − 3364 × 1/58",
    "options": [
      "9.0",
      "11.0",
      "13.0",
      "15.0"
    ],
    "correct": 0,
    "answer": "9.0",
    "solution": "√4489 = 67\n3364 ÷ 58 = 58\n67 − 58 = 9",
    "exam": "CGL - 18 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1121,
    "question": "Solve: √7225 − 2809 × 1/53",
    "options": [
      "32.0",
      "35.0",
      "42.0",
      "45.0"
    ],
    "correct": 0,
    "answer": "32.0",
    "solution": "√7225 = 85\n2809 ÷ 53 = 53\n85 − 53 = 32",
    "exam": "CGL - 18 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1122,
    "question": "Simplify: (0.12³ + 0.04³) ÷ (0.36³ + 0.12³)",
    "options": [
      "1/3",
      "1/9",
      "1/27",
      "1/81"
    ],
    "correct": 2,
    "answer": "1/27",
    "solution": "0.36 = 3 × 0.12 and 0.12 = 3 × 0.04\nDenominator = 27 × (0.12³ + 0.04³)\nValue = 1/27",
    "exam": "CGL - 18 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1123,
    "question": "Find the value of (0.02³ + 0.002³) ÷ (0.04³ + 0.004³)",
    "options": [
      "1/2",
      "1/4",
      "1/8",
      "1/16"
    ],
    "correct": 2,
    "answer": "1/8",
    "solution": "Each base in the numerator is half the matching base in the denominator\nSo each cube is (1/2)³ = 1/8 of it\nValue = 1/8",
    "exam": "CGL - 18 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1124,
    "question": "18³ + 14³ − 32³ + 24192 is equal to:",
    "options": [
      "0",
      "1",
      "-24192",
      "48384"
    ],
    "correct": 0,
    "answer": "0",
    "solution": "Take a = 18, b = 14, c = −32; then a + b + c = 0.\nSo a³ + b³ + c³ = 3abc = 3 × 18 × 14 × (−32) = −24192.\nHence the expression = −24192 + 24192 = 0.",
    "exam": "CGL - 19 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1125,
    "question": "Simplify the expression: √(14 + 6√5)",
    "options": [
      "2 + √5",
      "5 + √3",
      "3 + √5",
      "4 + √2"
    ],
    "correct": 2,
    "answer": "3 + √5",
    "solution": "Write 14 + 6√5 = 9 + 5 + 2 × 3 × √5 = (3 + √5)².\nSo √(14 + 6√5) = 3 + √5.",
    "exam": "CGL - 19 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1126,
    "question": "What is the result of (0.7³ + 0.2³ − 0.9³) ÷ (3 × 0.7 × 0.2 × (−0.9)) = ?",
    "options": [
      "1",
      "-1",
      "0",
      "2"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "Take a = 0.7, b = 0.2, c = −0.9; a + b + c = 0.\nThen a³ + b³ + c³ = 3abc.\nSo the numerator equals the denominator and the result is 1.",
    "exam": "CGL - 19 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1127,
    "question": "Which of the following is correct?\ni) √10 + √3 > √8 + √5\nii) √10 + √3 < √8 + √5\niii) √10 + √3 = √8 + √5",
    "options": [
      "i",
      "ii",
      "iii",
      "None of the above"
    ],
    "correct": 1,
    "answer": "ii",
    "solution": "Square both sides: (√10 + √3)² = 13 + 2√30 and (√8 + √5)² = 13 + 2√40.\nSince √30 < √40, √10 + √3 < √8 + √5.\nSo statement ii is correct.",
    "exam": "CGL - 19 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1128,
    "question": "Which of the following is the smallest 6-digit number that is a perfect square?",
    "options": [
      "102400",
      "101124",
      "101761",
      "100489"
    ],
    "correct": 3,
    "answer": "100489",
    "solution": "316² = 99856 (5 digits), 317² = 100489 (6 digits)\nSo the smallest 6-digit perfect square is 100489",
    "exam": "CGL - 19 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1129,
    "question": "Evaluate: (√13 + √5)² − (√13 − √5)²",
    "options": [
      "4√65",
      "2√65",
      "8√65",
      "36"
    ],
    "correct": 0,
    "answer": "4√65",
    "solution": "(a + b)² − (a − b)² = 4ab\n= 4 × √13 × √5 = 4√65",
    "exam": "CGL - 19 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1130,
    "question": "Simplify the expression: 1/(√5 − √3) − 1/(√5 + √3)",
    "options": [
      "√3",
      "√5",
      "2√3",
      "2√5"
    ],
    "correct": 0,
    "answer": "√3",
    "solution": "Common denominator (√5 − √3)(√5 + √3) = 5 − 3 = 2\nNumerator = (√5 + √3) − (√5 − √3) = 2√3\nValue = 2√3 ÷ 2 = √3",
    "exam": "CGL - 19 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1131,
    "question": "Evaluate: (0.3³ + 0.03³) / (0.9³ + 0.09³)",
    "options": [
      "1/9",
      "1/27",
      "1/3",
      "1/81"
    ],
    "correct": 1,
    "answer": "1/27",
    "solution": "Numerator = 0.3³(1 + 0.1³), denominator = 0.9³(1 + 0.1³)\nRatio = (0.3/0.9)³ = (1/3)³ = 1/27",
    "exam": "CGL - 19 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1132,
    "question": "When the square of a positive number is subtracted from 2531 and the resulting value is divided by 11, the quotient is 221. What is the number?",
    "options": [
      "12",
      "9",
      "11",
      "10"
    ],
    "correct": 3,
    "answer": "10",
    "solution": "2531 − n² = 11 × 221 = 2431\nn² = 100\nn = 10",
    "exam": "CGL - 19 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1133,
    "question": "Identify the correct statement(s): (i) √15 > 3.8 (ii) √17 > √15 (iii) √20 > √19",
    "options": [
      "i and ii",
      "ii and iii",
      "i only",
      "i, ii and iii"
    ],
    "correct": 3,
    "answer": "i, ii and iii",
    "solution": "3.8² = 14.44 < 15, so √15 > 3.8 ✓\n17 > 15 and 20 > 19, so (ii) and (iii) are true\nAll three are correct.",
    "exam": "CGL - 19 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1134,
    "question": "If a * b = a + b + ab, then 3 * 5 − 2 * 4 is equal to?",
    "options": [
      "9",
      "8",
      "13",
      "23"
    ],
    "correct": 0,
    "answer": "9",
    "solution": "3 * 5 = 3 + 5 + 15 = 23\n2 * 4 = 2 + 4 + 8 = 14\n23 − 14 = 9",
    "exam": "CGL - 1 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1135,
    "question": "Simplify: (0.05×0.05×0.05 + 0.04×0.04×0.04) / (0.05×0.05 − 0.05×0.04 + 0.04×0.04)",
    "options": [
      "0.07",
      "0.09",
      "0.08",
      "0.05"
    ],
    "correct": 1,
    "answer": "0.09",
    "solution": "Form (a³ + b³)/(a² − ab + b²) = a + b\na + b = 0.05 + 0.04 = 0.09",
    "exam": "CGL - 1 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1136,
    "question": "The value of √0.09 + √0.49 + √1.21 + √0.0004 is:",
    "options": [
      "1.84",
      "4.06",
      "3.26",
      "2.12"
    ],
    "correct": 3,
    "answer": "2.12",
    "solution": "0.3 + 0.7 + 1.1 + 0.02\n= 2.12",
    "exam": "CGL - 1 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1137,
    "question": "Evaluate: [((2.7)³ − (1.3)³) / ((2.7)² + 3.51 + (1.3)²)]²",
    "options": [
      "1.54",
      "1.96",
      "2.34",
      "2.87"
    ],
    "correct": 1,
    "answer": "1.96",
    "solution": "3.51 = 2.7 × 1.3, so the form is (a³ − b³)/(a² + ab + b²) = a − b\na − b = 1.4\n(1.4)² = 1.96",
    "exam": "CGL - 1 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1138,
    "question": "Which of the following numbers is NOT divisible by 3?",
    "options": [
      "98763",
      "10002",
      "55554",
      "71203"
    ],
    "correct": 3,
    "answer": "71203",
    "solution": "Digit sums: 98763 → 33, 10002 → 3, 55554 → 24, 71203 → 13\nOnly 13 is not a multiple of 3, so 71203",
    "exam": "CGL - 1 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1139,
    "question": "How many numbers from 50 to 1000 are divisible by 11?",
    "options": [
      "75",
      "86",
      "65",
      "96"
    ],
    "correct": 1,
    "answer": "86",
    "solution": "Multiples of 11 up to 1000: 90\nMultiples up to 49: 4\nCount = 90 − 4 = 86",
    "exam": "CGL - 1 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1140,
    "question": "If √2 = 1.414, then find the value of (6 + 2√2)/√2.",
    "options": [
      "2.346",
      "4.786",
      "6.242",
      "8.654"
    ],
    "correct": 2,
    "answer": "6.242",
    "solution": "(6 + 2√2)/√2 = 6/√2 + 2 = 3√2 + 2\n= 4.242 + 2 = 6.242",
    "exam": "CGL - 1 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1141,
    "question": "The value of √0.16 + √0.81 + √1.69 + √0.0025 is:",
    "options": [
      "1.45",
      "3.25",
      "2.65",
      "4.05"
    ],
    "correct": 2,
    "answer": "2.65",
    "solution": "√0.16 = 0.4, √0.81 = 0.9, √1.69 = 1.3, √0.0025 = 0.05\nSum = 0.4 + 0.9 + 1.3 + 0.05 = 2.65",
    "exam": "CGL - 1 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1142,
    "question": "Which of the following numbers is divisible by 3?",
    "options": [
      "45671",
      "58214",
      "67215",
      "89102"
    ],
    "correct": 2,
    "answer": "67215",
    "solution": "A number is divisible by 3 if its digit sum is.\nDigit sums: 23, 20, 21, 20\nOnly 67215 (sum 21) is divisible by 3.",
    "exam": "CGL - 1 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1143,
    "question": "Simplify the following radical expression completely: (√2 + 1)/(√2 − 1)",
    "options": [
      "3 − 2√2",
      "1 + 2√2",
      "3 + 2√2",
      "4 + 2√2"
    ],
    "correct": 2,
    "answer": "3 + 2√2",
    "solution": "Multiply top and bottom by (√2 + 1).\n(√2 + 1)²/(2 − 1) = 2 + 2√2 + 1 = 3 + 2√2",
    "exam": "CGL - 1 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1144,
    "question": "A student was asked to multiply a number by 5/9, but instead, he divided it by 5/9. If his answer was 56 more than the correct answer, find the number.",
    "options": [
      "54",
      "45",
      "76",
      "85"
    ],
    "correct": 1,
    "answer": "45",
    "solution": "Let the number be x.\n9x/5 − 5x/9 = 56 → 56x/45 = 56\nx = 45",
    "exam": "CGL - 1 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1145,
    "question": "If you subtract the square of a number from 3000 and then multiply the result by 14, you get 33250. What is that number?",
    "options": [
      "15",
      "45",
      "35",
      "25"
    ],
    "correct": 3,
    "answer": "25",
    "solution": "3000 − n² = 33250 ÷ 14 = 2375\nn² = 625\nn = 25",
    "exam": "CGL - 20 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1146,
    "question": "Solve and simplify: 1/(√5 − √2) + 1/(√5 + √2)",
    "options": [
      "2√5",
      "√5/3",
      "2√5/3",
      "√5"
    ],
    "correct": 2,
    "answer": "2√5/3",
    "solution": "Common denominator (√5 − √2)(√5 + √2) = 5 − 2 = 3\nNumerator = (√5 + √2) + (√5 − √2) = 2√5\nValue = 2√5/3",
    "exam": "CGL - 20 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1147,
    "question": "What is the value of (0.1³ + 0.01³) ÷ (0.5³ + 0.05³)?",
    "options": [
      "0.025",
      "0.125",
      "0.05",
      "0.008"
    ],
    "correct": 3,
    "answer": "0.008",
    "solution": "Numerator = 0.1³(1 + 0.1³), denominator = 0.5³(1 + 0.1³)\nRatio = (0.1/0.5)³ = (1/5)³ = 1/125 = 0.008",
    "exam": "CGL - 20 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1148,
    "question": "Choose the correct relation:\ni) √17 > 4.1\nii) √15 < √16\niii) √19 < √20",
    "options": [
      "i only",
      "ii and iii",
      "i and ii",
      "i, ii and iii"
    ],
    "correct": 3,
    "answer": "i, ii and iii",
    "solution": "4.1² = 16.81 < 17, so √17 > 4.1 ✓\n15 < 16 and 19 < 20, so (ii) and (iii) hold\nAll three are correct.",
    "exam": "CGL - 20 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1149,
    "question": "Which of these is both a Natural number and a Rational number?",
    "options": [
      "–3",
      "0",
      "4/3",
      "5"
    ],
    "correct": 3,
    "answer": "5",
    "solution": "Natural numbers are 1, 2, 3, …; every natural number is also rational.\n−3, 0 and 4/3 are not natural; 5 is both.",
    "exam": "CGL - 20 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1150,
    "question": "Simplify: √20 + √125",
    "options": [
      "6√5",
      "7√5",
      "8√5",
      "9√5"
    ],
    "correct": 1,
    "answer": "7√5",
    "solution": "√20 = 2√5 and √125 = 5√5.\nSum = 7√5.",
    "exam": "CGL - 20 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1151,
    "question": "What is the value of √8281 − √2401?",
    "options": [
      "32",
      "42",
      "52",
      "62"
    ],
    "correct": 1,
    "answer": "42",
    "solution": "√8281 = 91 and √2401 = 49.\n91 − 49 = 42.",
    "exam": "CGL - 20 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1152,
    "question": "Add: 5.62 + 8.19 + 0.045",
    "options": [
      "12.755",
      "13.855",
      "14.255",
      "13.585"
    ],
    "correct": 1,
    "answer": "13.855",
    "solution": "5.62 + 8.19 = 13.81.\n13.81 + 0.045 = 13.855.",
    "exam": "CGL - 20 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1153,
    "question": "A number that is both an integer and a whole number is:",
    "options": [
      "–7",
      "0",
      "2/3",
      "√5"
    ],
    "correct": 1,
    "answer": "0",
    "solution": "Whole numbers are 0, 1, 2, …\n−7 is not whole; 2/3 and √5 are not integers.\nSo 0 is both.",
    "exam": "CGL - 20 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1154,
    "question": "What is the smallest number that must be added to 3100 to make it a perfect square?",
    "options": [
      "25",
      "36",
      "49",
      "64"
    ],
    "correct": 1,
    "answer": "36",
    "solution": "55² = 3025 and 56² = 3136\nNumber to add = 3136 − 3100 = 36",
    "exam": "CGL - 21 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1155,
    "question": "Which of the following is a perfect square and an integer?",
    "options": [
      "Square root of 6",
      "Square root of 16",
      "4.2",
      "4.6"
    ],
    "correct": 1,
    "answer": "Square root of 16",
    "solution": "√16 = 4, which is an integer and a perfect square (4 = 2²)\n√6 is irrational, and 4.2 and 4.6 are not integers",
    "exam": "CGL - 21 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1156,
    "question": "Which of the following numbers belongs to Rational and Real sets, but NOT to Integers?",
    "options": [
      "−4",
      "0",
      "2.5",
      "√3"
    ],
    "correct": 2,
    "answer": "2.5",
    "solution": "−4 and 0 are integers\n√3 is irrational\n2.5 = 5/2 is rational and real but not an integer",
    "exam": "CGL - 21 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1157,
    "question": "What is the simplified value of: 0.000045 ÷ 0.009",
    "options": [
      "5 × 10^−2",
      "5 × 10^−3",
      "5 × 10^−4",
      "5 × 10^−5"
    ],
    "correct": 1,
    "answer": "5 × 10^−3",
    "solution": "0.000045 ÷ 0.009 = 45 ÷ 9000 = 0.005\n= 5 × 10^−3",
    "exam": "CGL - 21 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1158,
    "question": "You earn 84.00 in 4.5 hours. Find your hourly wage as a fraction.",
    "options": [
      "52/3",
      "56/3",
      "48/5",
      "64/5"
    ],
    "correct": 1,
    "answer": "56/3",
    "solution": "Hourly wage = 84 ÷ 4.5 = 84 ÷ 9/2 = 168/9\n= 56/3",
    "exam": "CGL - 21 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1159,
    "question": "The value of 1/(√7 − √5) − 1/(√7 + √5) is:",
    "options": [
      "√5",
      "2√5",
      "√7",
      "2√7"
    ],
    "correct": 0,
    "answer": "√5",
    "solution": "Common denominator (√7 − √5)(√7 + √5) = 7 − 5 = 2\nNumerator = (√7 + √5) − (√7 − √5) = 2√5\nValue = 2√5 ÷ 2 = √5",
    "exam": "CGL - 21 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1160,
    "question": "What will come in place of ? to satisfy the equation: (√7 − 1)² = ? − 2√7",
    "options": [
      "8",
      "7",
      "6",
      "5"
    ],
    "correct": 0,
    "answer": "8",
    "solution": "(√7 − 1)² = 7 − 2√7 + 1 = 8 − 2√7\nSo ? = 8",
    "exam": "CGL - 21 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1161,
    "question": "Which of these is a number that is real but NOT rational?",
    "options": [
      "22/7",
      "3.1415",
      "√13",
      "−8"
    ],
    "correct": 2,
    "answer": "√13",
    "solution": "22/7, 3.1415 and −8 can all be written as p/q\n13 is not a perfect square, so √13 is irrational",
    "exam": "CGL - 21 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1162,
    "question": "Find the remainder when (7¹⁹ + 2) is divided by 6.",
    "options": [
      "5",
      "1",
      "2",
      "3"
    ],
    "correct": 3,
    "answer": "3",
    "solution": "7 leaves remainder 1 on division by 6, so 7¹⁹ also leaves 1\nRemainder = 1 + 2 = 3",
    "exam": "CGL - 21 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1163,
    "question": "Find the value of x in the following expression.\n(0.49)^4 × (0.343)^4 ÷ (0.2401)^4 = (7/10)^(x+2)",
    "options": [
      "1",
      "2",
      "4",
      "3"
    ],
    "correct": 1,
    "answer": "2",
    "solution": "0.49 = 0.7², 0.343 = 0.7³, 0.2401 = 0.7⁴.\nLHS = 0.7^(8 + 12 − 16) = 0.7⁴.\nx + 2 = 4, so x = 2.",
    "exam": "CGL - 22 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1164,
    "question": "If two numbers are each divided by the same divisor, the remainders are, respectively, 5 and 6. If the sum of the two numbers is divided by the same divisor, the remainder is 4. The divisor is:",
    "options": [
      "5",
      "3",
      "7",
      "9"
    ],
    "correct": 2,
    "answer": "7",
    "solution": "The sum of the remainders is 5 + 6 = 11.\nDivisor = 11 − 4 = 7.",
    "exam": "CGL - 22 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1165,
    "question": "Which of the following has terminal decimal representation?",
    "options": [
      "2/7",
      "2/5",
      "2/3",
      "2/9"
    ],
    "correct": 1,
    "answer": "2/5",
    "solution": "A fraction in lowest terms terminates only if its denominator has no prime factors other than 2 and 5.\nOnly 2/5 qualifies (2/5 = 0.4).",
    "exam": "CGL - 22 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1166,
    "question": "When a number is divided by 3, it gives a remainder of 2. Additionally, when the resulting quotient is divided by 7, the remainder is 5. What will the remainder be when the original number is divided by 21?",
    "options": [
      "13",
      "17",
      "18",
      "19"
    ],
    "correct": 1,
    "answer": "17",
    "solution": "N = 3q + 2 and q = 7r + 5.\nN = 3(7r + 5) + 2 = 21r + 17.\nRemainder on division by 21 = 17.",
    "exam": "CGL - 22 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1167,
    "question": "The sum of seven consecutive natural numbers is K. If the next three natural numbers are also included, the new sum becomes K + 93. What is the largest of the original seven numbers?",
    "options": [
      "31",
      "29",
      "34",
      "36"
    ],
    "correct": 1,
    "answer": "29",
    "solution": "Let the numbers be n, …, n + 6; the next three are n + 7, n + 8, n + 9.\n3n + 24 = 93, so n = 23.\nLargest original number = n + 6 = 29.",
    "exam": "CGL - 22 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1168,
    "question": "Solve: 1/(√3 − √2) − 1/(√4 − √3)",
    "options": [
      "√2 − 2",
      "√3 − 2",
      "√2 + 2",
      "0"
    ],
    "correct": 0,
    "answer": "√2 − 2",
    "solution": "1/(√3 − √2) = √3 + √2 and 1/(2 − √3) = 2 + √3 after rationalising.\nDifference = √3 + √2 − 2 − √3 = √2 − 2.",
    "exam": "CGL - 22 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1169,
    "question": "Find the value of √(13 − 2√42) − 1/√(13 − 2√42).",
    "options": [
      "−2√6",
      "2√6",
      "−2√7",
      "2√7"
    ],
    "correct": 0,
    "answer": "−2√6",
    "solution": "13 − 2√42 = (√7 − √6)², so the root = √7 − √6.\nIts reciprocal = √7 + √6.\nDifference = (√7 − √6) − (√7 + √6) = −2√6.",
    "exam": "CGL - 22 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1170,
    "question": "The decimal expansion of a real number is eventually periodic if and only if the number is:",
    "options": [
      "Irrational",
      "Algebraic",
      "Rational",
      "Transcendental"
    ],
    "correct": 2,
    "answer": "Rational",
    "solution": "A decimal that terminates or eventually repeats represents a rational number, and every rational number has such an expansion.\nSo the number must be rational.",
    "exam": "CGL - 22 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1171,
    "question": "Which of the following is the correct fractional representation of the recurring decimal 0.123̄ (only the 3 recurs)?",
    "options": [
      "111/990",
      "123/999",
      "41/333",
      "37/300"
    ],
    "correct": 3,
    "answer": "37/300",
    "solution": "0.1233... = (123 − 12)/900\n= 111/900 = 37/300",
    "exam": "CGL - 22 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1172,
    "question": "How many numbers are there from 100 to 300 which are divisible by both 4 and 6?",
    "options": [
      "16",
      "17",
      "18",
      "20"
    ],
    "correct": 1,
    "answer": "17",
    "solution": "Divisible by both 4 and 6 means divisible by LCM 12.\nFirst multiple ≥ 100 is 108 = 12 × 9; last ≤ 300 is 300 = 12 × 25.\nCount = 25 − 9 + 1 = 17",
    "exam": "CGL - 22 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1173,
    "question": "Simplify the following expression completely: (√7 + √3)² − (√7 − √3)²",
    "options": [
      "0",
      "2√21",
      "6√21",
      "4√21"
    ],
    "correct": 3,
    "answer": "4√21",
    "solution": "(a + b)² − (a − b)² = 4ab\n= 4 × √7 × √3 = 4√21",
    "exam": "CGL - 22 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1174,
    "question": "The digits of a two-digit number have a ratio of 2 : 3, and when the digits are swapped, the resulting number is 27 greater than the original number. What is the original number?",
    "options": [
      "46",
      "69",
      "22",
      "14"
    ],
    "correct": 1,
    "answer": "69",
    "solution": "Let digits be 2k (tens) and 3k (units).\nSwapping changes the number by 9 × (3k − 2k) = 9k = 27, so k = 3.\nNumber = 69",
    "exam": "CGL - 22 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1175,
    "question": "If the 6-digit number 5z3x4y is divisible by 7, 11, and 13, then what is the value of (x + y − z)?",
    "options": [
      "1",
      "2",
      "8",
      "4"
    ],
    "correct": 3,
    "answer": "4",
    "solution": "Divisible by 7 × 11 × 13 = 1001 means the number has the form abcabc.\nSo 5z3 = x4y: x = 5, z = 4, y = 3.\nx + y − z = 5 + 3 − 4 = 4",
    "exam": "CGL - 22 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1176,
    "question": "A certain positive number equals 0.9801 when squared. What is the number?",
    "options": [
      "0.975",
      "0.95",
      "0.99",
      "1.01"
    ],
    "correct": 2,
    "answer": "0.99",
    "solution": "√0.9801 = √9801 ÷ 100 = 99 ÷ 100\n= 0.99",
    "exam": "CGL - 22 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1177,
    "question": "Which of the following numbers has a terminating decimal representation?",
    "options": [
      "5/14",
      "7/15",
      "9/16",
      "4/21"
    ],
    "correct": 2,
    "answer": "9/16",
    "solution": "A fraction in lowest terms terminates only if its denominator has no prime factors other than 2 and 5.\n14 = 2×7, 15 = 3×5, 21 = 3×7 fail.\n16 = 2⁴, so 9/16 = 0.5625 terminates.",
    "exam": "CGL - 22 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1178,
    "question": "You earn $75.00 in 2.5 hours. Find your hourly wage as a fraction.",
    "options": [
      "25/1",
      "30/1",
      "45/2",
      "150/7"
    ],
    "correct": 1,
    "answer": "30/1",
    "solution": "Hourly wage = 75 ÷ 2.5 = 30.\nAs a fraction, 30/1.",
    "exam": "CGL - 22 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1179,
    "question": "What will come in place of ? to satisfy the equation: (√7 + 2)² = ? + 4√7",
    "options": [
      "12",
      "11",
      "10",
      "9"
    ],
    "correct": 1,
    "answer": "11",
    "solution": "(√7 + 2)² = 7 + 4 + 4√7 = 11 + 4√7.\nSo ? = 11.",
    "exam": "CGL - 22 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1180,
    "question": "The decimal 0.33... is best classified as:",
    "options": [
      "Irrational Number",
      "Integer",
      "Whole Number",
      "Rational Number"
    ],
    "correct": 3,
    "answer": "Rational Number",
    "solution": "0.333... is a recurring decimal.\nIt equals 1/3, a ratio of integers.\nSo it is a rational number.",
    "exam": "CGL - 22 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1181,
    "question": "Simplify: (√7 − √3)²",
    "options": [
      "10 + 2√21",
      "10 − 2√21",
      "4 − 2√21",
      "4 + 2√21"
    ],
    "correct": 1,
    "answer": "10 − 2√21",
    "solution": "(a − b)² = a² + b² − 2ab.\n= 7 + 3 − 2√21 = 10 − 2√21.",
    "exam": "CGL - 22 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1182,
    "question": "Which of the following numbers is both a Rational Number and a Terminating Decimal?",
    "options": [
      "5/9",
      "2/7",
      "√5",
      "3/8"
    ],
    "correct": 3,
    "answer": "3/8",
    "solution": "√5 is irrational; 5/9 and 2/7 give recurring decimals.\n3/8 has denominator 2³, so it terminates: 0.375.",
    "exam": "CGL - 22 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1183,
    "question": "Simplify: √(7 + 4√3) + √(7 − 4√3)",
    "options": [
      "2",
      "2√3",
      "4",
      "4√3"
    ],
    "correct": 2,
    "answer": "4",
    "solution": "7 + 4√3 = (2 + √3)² and 7 − 4√3 = (2 − √3)².\nSum = (2 + √3) + (2 − √3).\n= 4.",
    "exam": "CGL - 22 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1184,
    "question": "Evaluate √36 + √(324/81) + √((9.5 × 0.0085 × 18.9)/(0.021 × 0.0017 × 1.9)).",
    "options": [
      "154",
      "156",
      "158",
      "152"
    ],
    "correct": 2,
    "answer": "158",
    "solution": "√36 = 6, √(324/81) = 18/9 = 2\n(9.5 × 0.0085 × 18.9)/(0.021 × 0.0017 × 1.9) = 5 × 5 × 900 = 22500\n√22500 = 150\nTotal = 6 + 2 + 150 = 158",
    "exam": "CGL - 23 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1185,
    "question": "If x = √((4 + √15)/(4 − √15)), then what is the value of x + 1/x?",
    "options": [
      "2",
      "4",
      "6",
      "8"
    ],
    "correct": 3,
    "answer": "8",
    "solution": "Multiply inside by (4 + √15)/(4 + √15): (4 + √15)²/(16 − 15).\nSo x = 4 + √15 and 1/x = 4 − √15.\nx + 1/x = 8.",
    "exam": "CGL - 23 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1186,
    "question": "Which of the following numbers is divisible by 11 and also a perfect square?",
    "options": [
      "1936",
      "2025",
      "2401",
      "2809"
    ],
    "correct": 0,
    "answer": "1936",
    "solution": "1936 = 44² = (4 × 11)², so it is a square divisible by 11.\n2025 = 45², 2401 = 49², 2809 = 53² are not multiples of 11.",
    "exam": "CGL - 23 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1187,
    "question": "The value of √2 + √8 is:",
    "options": [
      "Rational",
      "Irrational",
      "Integer",
      "Whole number"
    ],
    "correct": 1,
    "answer": "Irrational",
    "solution": "√8 = 2√2, so √2 + √8 = 3√2.\n√2 is irrational, so 3√2 is irrational.",
    "exam": "CGL - 23 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1188,
    "question": "Find the value of √(17 − 2√72) − 1/√(17 − 2√72).",
    "options": [
      "0",
      "√2",
      "−4√2",
      "1"
    ],
    "correct": 2,
    "answer": "−4√2",
    "solution": "17 − 2√72 = (3 − 2√2)², since 9 + 8 = 17 and 2 × 3 × 2√2 = 2√72.\nSo √(17 − 2√72) = 3 − 2√2, and its reciprocal = 3 + 2√2.\nDifference = −4√2.",
    "exam": "CGL - 23 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1189,
    "question": "Simplify the expression: √(16 + 6√2 + 6√5 + 2√10)",
    "options": [
      "√2 + √5 + 3",
      "√2 + √5 − 3",
      "√2 − √5 + 3",
      "√2 − √5 − 3"
    ],
    "correct": 0,
    "answer": "√2 + √5 + 3",
    "solution": "(√2 + √5 + 3)² = 2 + 5 + 9 + 2√10 + 6√2 + 6√5.\n= 16 + 6√2 + 6√5 + 2√10.\nSo the square root is √2 + √5 + 3.",
    "exam": "CGL - 23 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1190,
    "question": "The decimal 0.333... (with 3 repeating) can be written as which fraction?",
    "options": [
      "3/10",
      "1/3",
      "3/12",
      "1/9"
    ],
    "correct": 1,
    "answer": "1/3",
    "solution": "Let x = 0.333…, then 10x = 3.333…\n9x = 3, so x = 1/3",
    "exam": "CGL - 23 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1191,
    "question": "The set of rational numbers includes which of the following?",
    "options": [
      "Only positive integers",
      "Only fractions with prime denominators",
      "Integers and terminating or repeating decimals",
      "Non-terminating and non-repeating decimals"
    ],
    "correct": 2,
    "answer": "Integers and terminating or repeating decimals",
    "solution": "A rational number can be written as p/q with q ≠ 0\nThis covers all integers and every terminating or repeating decimal\nNon-terminating non-repeating decimals are irrational",
    "exam": "CGL - 23 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1192,
    "question": "Solve: √(5 × 196 ÷ 14 + 25 − 4)",
    "options": [
      "√91",
      "√81",
      "√71",
      "√41"
    ],
    "correct": 0,
    "answer": "√91",
    "solution": "5 × 196 = 980; 980 ÷ 14 = 70.\n70 + 25 − 4 = 91.\nValue = √91.",
    "exam": "CGL - 23 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1193,
    "question": "Which of these numbers is neither Rational nor Integer?",
    "options": [
      "–4",
      "1.5",
      "√2",
      "7"
    ],
    "correct": 2,
    "answer": "√2",
    "solution": "−4 and 7 are integers (and rational); 1.5 = 3/2 is rational.\n√2 cannot be written as p/q, so it is neither rational nor an integer.",
    "exam": "CGL - 23 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1194,
    "question": "The LCM of two prime numbers x and y (x > y) is 161. The value of (3y − x) is:",
    "options": [
      "−2",
      "−1",
      "1",
      "2"
    ],
    "correct": 0,
    "answer": "−2",
    "solution": "LCM of two primes is their product: 161 = 23 × 7\nx = 23, y = 7\n3y − x = 21 − 23 = −2",
    "exam": "CGL - 24 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1195,
    "question": "Simplify: (√3 + √2) + 1/(√3 − √2)",
    "options": [
      "3/2(√3 + √2)",
      "5/2(√3 + √2)",
      "1/2(√3 + √2)",
      "2(√3 + √2)"
    ],
    "correct": 3,
    "answer": "2(√3 + √2)",
    "solution": "1/(√3 − √2) = (√3 + √2)/(3 − 2) = √3 + √2\nSum = 2(√3 + √2)",
    "exam": "CGL - 24 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1196,
    "question": "Find the value of √5/(√(9 + 4√5) + √(9 − 4√5)).",
    "options": [
      "1/2",
      "1/3",
      "1/5",
      "1/4"
    ],
    "correct": 0,
    "answer": "1/2",
    "solution": "9 + 4√5 = (2 + √5)², 9 − 4√5 = (√5 − 2)²\nDenominator = (2 + √5) + (√5 − 2) = 2√5\nValue = √5/(2√5) = 1/2",
    "exam": "CGL - 24 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1197,
    "question": "Which of these is TRUE about the decimal expansion of √5?",
    "options": [
      "Terminating",
      "Repeating",
      "Non-terminating, repeating",
      "Non-terminating, non-repeating"
    ],
    "correct": 3,
    "answer": "Non-terminating, non-repeating",
    "solution": "5 is not a perfect square, so √5 is irrational\nIrrational numbers have non-terminating, non-repeating decimals",
    "exam": "CGL - 24 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1198,
    "question": "In the real number system, the Archimedean property states: for any x ∈ R, there exists n ∈ N such that:",
    "options": [
      "n < x",
      "n > x",
      "n = x",
      "n ≤ x and n ≥ x simultaneously"
    ],
    "correct": 1,
    "answer": "n > x",
    "solution": "The Archimedean property says the natural numbers are unbounded above\nSo for every real x some natural n exceeds it: n > x",
    "exam": "CGL - 24 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1199,
    "question": "If √(8ⁿ) = 4096, then the value of n is:",
    "options": [
      "4",
      "3",
      "6",
      "8"
    ],
    "correct": 3,
    "answer": "8",
    "solution": "4096 = 8⁴\n8^(n/2) = 8⁴ → n/2 = 4 → n = 8",
    "exam": "CGL - 24 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1200,
    "question": "Find the value of ((0.75)³ − (0.25)³)/(0.5625 + 0.1875 + 0.0625).",
    "options": [
      "0.2",
      "0.8",
      "0.6",
      "0.5"
    ],
    "correct": 3,
    "answer": "0.5",
    "solution": "Denominator = 0.75² + 0.75 × 0.25 + 0.25²\n(a³ − b³)/(a² + ab + b²) = a − b\n= 0.75 − 0.25 = 0.5",
    "exam": "CGL - 24 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1201,
    "question": "Find the remainder when 10¹ + 10² + 10³ + … + 10¹⁰⁰ is divided by 6.",
    "options": [
      "3",
      "2",
      "8",
      "4"
    ],
    "correct": 3,
    "answer": "4",
    "solution": "Every power 10ᵏ leaves remainder 4 when divided by 6\nSum of remainders = 100 × 4 = 400\n400 = 6 × 66 + 4, so remainder = 4",
    "exam": "CGL - 24 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1202,
    "question": "If the ratio of the units digit to the tens digit of a two-digit number is 3:1. The sum of the digits is 8. What is the original number?",
    "options": [
      "18",
      "32",
      "45",
      "26"
    ],
    "correct": 3,
    "answer": "26",
    "solution": "Tens digit = t, units digit = 3t\nt + 3t = 8 → t = 2, units = 6\nNumber = 26",
    "exam": "CGL - 24 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1203,
    "question": "If √5 = 2.236, then find the value of (5√5 + 20)/√5.",
    "options": [
      "4.765",
      "8.245",
      "13.944",
      "16.786"
    ],
    "correct": 2,
    "answer": "13.944",
    "solution": "(5√5 + 20)/√5 = 5 + 20/√5 = 5 + 4√5\n= 5 + 4 × 2.236 = 13.944",
    "exam": "CGL - 24 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1204,
    "question": "Consider the statement: 99.8² = 10000 − K + 0.04. To make this statement mathematically true, what must be the value of K?",
    "options": [
      "0.4",
      "4",
      "40",
      "400"
    ],
    "correct": 2,
    "answer": "40",
    "solution": "99.8² = (100 − 0.2)² = 10000 − 40 + 0.04\nK = 40",
    "exam": "CGL - 24 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1205,
    "question": "Simplify the expression: (0.2×0.2×0.2 + 0.04×0.04×0.04) / (0.4×0.4×0.4 + 0.08×0.08×0.08)",
    "options": [
      "1/2",
      "1/8",
      "1/6",
      "1/4"
    ],
    "correct": 1,
    "answer": "1/8",
    "solution": "Each denominator term is 2³ = 8 times the matching numerator term (0.4 = 2 × 0.2, 0.08 = 2 × 0.04).\nSo the denominator = 8 × numerator\nValue = 1/8",
    "exam": "CGL - 24 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1206,
    "question": "The difference between the squares of two consecutive odd numbers is 128. What is the square root of their sum?",
    "options": [
      "6",
      "8",
      "10",
      "12"
    ],
    "correct": 1,
    "answer": "8",
    "solution": "(n + 2)² − n² = 4n + 4 = 128, so n = 31\nNumbers are 31 and 33; sum = 64\n√64 = 8",
    "exam": "CGL - 24 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1207,
    "question": "Simplify the following radical expression completely: ∛54 + ∛128 − ∛16",
    "options": [
      "9∛2",
      "5∛2",
      "4∛2",
      "7∛2"
    ],
    "correct": 1,
    "answer": "5∛2",
    "solution": "∛54 = 3∛2, ∛128 = 4∛2, ∛16 = 2∛2\n3∛2 + 4∛2 − 2∛2 = 5∛2",
    "exam": "CGL - 24 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1208,
    "question": "Simplify: √(7+4√3)",
    "options": [
      "√3+2",
      "2+√7",
      "√3+√5",
      "5+√3"
    ],
    "correct": 0,
    "answer": "√3+2",
    "solution": "7 + 4√3 = 4 + 3 + 2×2×√3 = (2 + √3)²\nSo √(7+4√3) = 2 + √3",
    "exam": "CGL - 24 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1209,
    "question": "Which of the following statements is TRUE for Whole Numbers?",
    "options": [
      "They include fractions.",
      "They include negative numbers.",
      "They include zero and positive integers.",
      "They start from 1."
    ],
    "correct": 2,
    "answer": "They include zero and positive integers.",
    "solution": "Whole numbers are 0, 1, 2, 3, …\nThey contain zero and the positive integers only",
    "exam": "CGL - 24 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1210,
    "question": "What will take the place of \"?\" in the given equation: ?/√81 = √121/(10+1)",
    "options": [
      "7",
      "8",
      "9",
      "4"
    ],
    "correct": 2,
    "answer": "9",
    "solution": "Right side = 11/11 = 1\n?/9 = 1\n? = 9",
    "exam": "CGL - 24 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1211,
    "question": "Simplify: √3(√12 − √27)",
    "options": [
      "−3",
      "4",
      "−5",
      "6"
    ],
    "correct": 0,
    "answer": "−3",
    "solution": "√12 = 2√3 and √27 = 3√3\n√12 − √27 = −√3\n√3 × (−√3) = −3",
    "exam": "CGL - 25 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1212,
    "question": "Solve: (√7921 − √2070.25) × (1/4)",
    "options": [
      "10.875",
      "8.875",
      "7.785",
      "6.685"
    ],
    "correct": 0,
    "answer": "10.875",
    "solution": "√7921 = 89 and √2070.25 = 45.5\n89 − 45.5 = 43.5\n43.5 × 1/4 = 10.875",
    "exam": "CGL - 25 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1213,
    "question": "Which set does NOT contain negative numbers?",
    "options": [
      "Integers",
      "Natural Numbers",
      "Rational Numbers",
      "Real Numbers"
    ],
    "correct": 1,
    "answer": "Natural Numbers",
    "solution": "Natural numbers are 1, 2, 3, … and are all positive.\nIntegers, rationals and reals all include negative numbers.",
    "exam": "CGL - 25 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1214,
    "question": "Which set includes numbers like −5, 0, and 6?",
    "options": [
      "Natural Numbers",
      "Integers",
      "Irrational Numbers",
      "Whole Numbers"
    ],
    "correct": 1,
    "answer": "Integers",
    "solution": "Natural and whole numbers have no negatives; irrationals exclude integers.\nIntegers include negatives, zero and positives.",
    "exam": "CGL - 25 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1215,
    "question": "What is the least square number that is divisible by 8, 12, and 20?",
    "options": [
      "3600",
      "4000",
      "1000",
      "5600"
    ],
    "correct": 0,
    "answer": "3600",
    "solution": "LCM(8, 12, 20) = 120 = 2³ × 3 × 5\nMake every power even: 2⁴ × 3² × 5² = 3600",
    "exam": "CGL - 26 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1216,
    "question": "Rationalize: (√2 + √3)/(√2 − √3)",
    "options": [
      "5 + 2√6",
      "−5 − 2√6",
      "5 − 2√6",
      "−5 + 2√6"
    ],
    "correct": 1,
    "answer": "−5 − 2√6",
    "solution": "Multiply top and bottom by (√2 + √3).\nNumerator = (√2 + √3)² = 5 + 2√6\nDenominator = 2 − 3 = −1\nResult = −5 − 2√6",
    "exam": "CGL - 26 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1217,
    "question": "What is the least square number that is exactly divisible by 4, 6, 10, and 15?",
    "options": [
      "900",
      "1000",
      "1600",
      "4000"
    ],
    "correct": 0,
    "answer": "900",
    "solution": "LCM(4, 6, 10, 15) = 60 = 2² × 3 × 5\nTo make it a square, multiply by 3 × 5 = 15\n60 × 15 = 900",
    "exam": "CGL - 26 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1218,
    "question": "A number is increased by 120, and the result becomes a perfect square. The original number lies between two consecutive square numbers, 625 and 676. Find the original number.",
    "options": [
      "626",
      "656",
      "664",
      "672"
    ],
    "correct": 2,
    "answer": "664",
    "solution": "Number + 120 lies between 745 and 796.\nThe only square there is 784 = 28²\nNumber = 784 − 120 = 664",
    "exam": "CGL - 26 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1219,
    "question": "Solve: (34.12)² − 7396",
    "options": [
      "−6231.8256",
      "6231.8256",
      "−9251.8256",
      "9251.8256"
    ],
    "correct": 0,
    "answer": "−6231.8256",
    "solution": "34.12² = 1164.1744\n1164.1744 − 7396 = −6231.8256",
    "exam": "CGL - 26 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1220,
    "question": "If √(6^n) = 216, then the value of n is:",
    "options": [
      "9",
      "6",
      "3",
      "4"
    ],
    "correct": 1,
    "answer": "6",
    "solution": "6^(n/2) = 216 = 6³\nn/2 = 3 → n = 6",
    "exam": "CGL - 27 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1221,
    "question": "Find the value of [(0.02)³ − (0.002)³] / [0.0004 + 0.00004 + 0.000004].",
    "options": [
      "0.015",
      "0.025",
      "0.018",
      "0.035"
    ],
    "correct": 2,
    "answer": "0.018",
    "solution": "Let a = 0.02, b = 0.002; denominator = a² + ab + b²\n(a³ − b³)/(a² + ab + b²) = a − b\n= 0.02 − 0.002 = 0.018",
    "exam": "CGL - 27 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1222,
    "question": "How many pairs of (x, y) are possible such that the number 763x4y2 is divisible by 9?",
    "options": [
      "15 pairs",
      "18 pairs",
      "12 pairs",
      "11 pairs"
    ],
    "correct": 3,
    "answer": "11 pairs",
    "solution": "Digit sum = 7+6+3+4+2 + x + y = 22 + x + y\nNeed x + y = 5 or 14 (digits 0–9)\nx + y = 5: 6 pairs; x + y = 14: (5,9) to (9,5) = 5 pairs\nTotal = 11 pairs",
    "exam": "CGL - 27 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1223,
    "question": "What is the sum of all prime numbers between 20 and 35?",
    "options": [
      "74",
      "83",
      "92",
      "65"
    ],
    "correct": 1,
    "answer": "83",
    "solution": "Primes between 20 and 35: 23, 29, 31\nSum = 83",
    "exam": "CGL - 27 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1224,
    "question": "Using an algebraic identity, find the value of (105 × 105 − 95 × 95)/10.",
    "options": [
      "2",
      "20",
      "200",
      "2000"
    ],
    "correct": 2,
    "answer": "200",
    "solution": "105² − 95² = (105 + 95)(105 − 95) = 200 × 10\nDivide by 10 → 200",
    "exam": "CGL - 27 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1225,
    "question": "The product of two decimals is 0.768. If one of the numbers is 1.6, find the other number.",
    "options": [
      "0.35",
      "0.78",
      "0.45",
      "0.48"
    ],
    "correct": 3,
    "answer": "0.48",
    "solution": "Other number = 0.768 ÷ 1.6\n= 7.68 ÷ 16 = 0.48",
    "exam": "CGL - 27 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1226,
    "question": "Evaluate: [(0.98)³ − (0.02)³] / [0.9604 + 0.0196 + 0.0004].",
    "options": [
      "0.24",
      "0.45",
      "0.66",
      "0.96"
    ],
    "correct": 3,
    "answer": "0.96",
    "solution": "Let a = 0.98, b = 0.02; denominator = a² + ab + b²\n(a³ − b³)/(a² + ab + b²) = a − b\n= 0.98 − 0.02 = 0.96",
    "exam": "CGL - 27 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1227,
    "question": "If the 6-digit number 15x1y2 is divisible by 44, then find the value of (x + y).",
    "options": [
      "8",
      "7",
      "6",
      "9"
    ],
    "correct": 1,
    "answer": "7",
    "solution": "Divisible by 11: (1 + x + y) − (5 + 1 + 2) = x + y − 7 must be 0 or 11\nSo x + y = 7 (or 18, which is not offered)\nCheck: 156112 = 44 × 3548, so x + y = 7 works",
    "exam": "CGL - 27 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1228,
    "question": "Find the value of √(11 − 2√30) − 1/√(11 − 2√30).",
    "options": [
      "−2√5",
      "2√5",
      "−2√6",
      "2√6"
    ],
    "correct": 0,
    "answer": "−2√5",
    "solution": "11 − 2√30 = (√6 − √5)² → √(11 − 2√30) = √6 − √5\n1/(√6 − √5) = √6 + √5\nDifference = −2√5",
    "exam": "CGL - 27 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1229,
    "question": "A student claims that √8 + √18 = √26. Which of the following explains why the claim is incorrect?",
    "options": [
      "Square roots cannot be added.",
      "√a + √b ≠ √(a + b) in general.",
      "√8 is rational.",
      "√18 is rational."
    ],
    "correct": 1,
    "answer": "√a + √b ≠ √(a + b) in general.",
    "solution": "√8 + √18 = 2√2 + 3√2 = 5√2 = √50, not √26\nIn general √a + √b ≠ √(a + b)",
    "exam": "CGL - 27 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1230,
    "question": "Which of the following decimals represents the fraction 11/20?",
    "options": [
      "0.55",
      "0.65",
      "0.75",
      "0.45"
    ],
    "correct": 0,
    "answer": "0.55",
    "solution": "11/20 = 55/100 = 0.55",
    "exam": "CGL - 27 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1231,
    "question": "If 0.13 ÷ p = 13, what is the value of p?",
    "options": [
      "0.25",
      "0.01",
      "1.78",
      "0.05"
    ],
    "correct": 1,
    "answer": "0.01",
    "solution": "p = 0.13 ÷ 13\np = 0.01",
    "exam": "CGL - 28 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1232,
    "question": "Evaluate: (0.001 − 0.008)/(0.01 + 0.02 + 0.04).",
    "options": [
      "0.2",
      "-0.1",
      "-0.3",
      "0.4"
    ],
    "correct": 1,
    "answer": "-0.1",
    "solution": "Numerator = −0.007\nDenominator = 0.07\n−0.007 ÷ 0.07 = −0.1",
    "exam": "CGL - 28 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1233,
    "question": "Determine the number of integers between 1 and 500 that are divisible by 3, 4, and 5.",
    "options": [
      "7",
      "8",
      "9",
      "10"
    ],
    "correct": 1,
    "answer": "8",
    "solution": "Divisible by 3, 4 and 5 means divisible by LCM = 60\n500 ÷ 60 = 8.33\nSo there are 8 such integers (60, 120, …, 480)",
    "exam": "CGL - 28 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1234,
    "question": "Find the value of √(7 − 4√3) − 1/√(7 − 4√3).",
    "options": [
      "−2√3",
      "2√3",
      "-4",
      "4"
    ],
    "correct": 0,
    "answer": "−2√3",
    "solution": "7 − 4√3 = (2 − √3)², so √(7 − 4√3) = 2 − √3\n1/(2 − √3) = 2 + √3\n(2 − √3) − (2 + √3) = −2√3",
    "exam": "CGL - 28 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1235,
    "question": "What is the exact value of the expression (8.35)² − (1.45)²?",
    "options": [
      "47.61",
      "63.92",
      "67.62",
      "71.83"
    ],
    "correct": 2,
    "answer": "67.62",
    "solution": "a² − b² = (a + b)(a − b)\n(8.35 + 1.45)(8.35 − 1.45) = 9.8 × 6.9\n= 67.62",
    "exam": "CGL - 28 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1236,
    "question": "If √a + √b = √c + √d, where a, b, c, and d are distinct prime numbers, which of the following statements must be true?",
    "options": [
      "The primes a, b, c, and d must be in arithmetic progression.",
      "a + b = c + d and ab = cd.",
      "No four distinct prime numbers can satisfy this equation.",
      "Infinitely many combinations of such distinct primes exist."
    ],
    "correct": 2,
    "answer": "No four distinct prime numbers can satisfy this equation.",
    "solution": "Squaring: a + b + 2√(ab) = c + d + 2√(cd)\nSince ab and cd are not perfect squares, this forces a + b = c + d and ab = cd\nThen {a, b} and {c, d} are roots of the same quadratic, so {a, b} = {c, d}\nThat contradicts the primes being distinct, so no such primes exist",
    "exam": "CGL - 28 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 1237,
    "question": "Find the sum of cubes of first 10 odd natural numbers.",
    "options": [
      "21800",
      "19900",
      "24200",
      "19800"
    ],
    "correct": 1,
    "answer": "19900",
    "solution": "Sum of cubes of first n odd numbers = n²(2n² − 1)\nn = 10: 100 × (200 − 1)\n= 19900",
    "exam": "CGL - 28 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1238,
    "question": "What is the simplified value of (3.6 × 0.48 × 2.5)/(0.12 × 0.09 × 0.5)?",
    "options": [
      "500",
      "800",
      "600",
      "200"
    ],
    "correct": 1,
    "answer": "800",
    "solution": "3.6/0.12 = 30, 0.48/0.09 = 16/3, 2.5/0.5 = 5\n30 × 16/3 × 5 = 800",
    "exam": "CGL - 28 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1239,
    "question": "If the number 483x7 is divisible by 3, what is the smallest possible value for x?",
    "options": [
      "1",
      "0",
      "2",
      "3"
    ],
    "correct": 2,
    "answer": "2",
    "solution": "Digit sum = 4 + 8 + 3 + 7 + x = 22 + x\nThe next multiple of 3 is 24\nSmallest x = 2",
    "exam": "CGL - 28 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1240,
    "question": "How many numbers between 100 and 400 are divisible by 13?",
    "options": [
      "56",
      "23",
      "45",
      "65"
    ],
    "correct": 1,
    "answer": "23",
    "solution": "First multiple: 13 × 8 = 104; last: 13 × 30 = 390\nCount = 30 − 8 + 1 = 23",
    "exam": "CGL - 28 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1241,
    "question": "Evaluate: (3 2/7) × (2 1/3) ÷ (1 5/6). Express as a mixed number.",
    "options": [
      "4 4/11",
      "4 2/3",
      "4 2/11",
      "3 22/33"
    ],
    "correct": 2,
    "answer": "4 2/11",
    "solution": "23/7 × 7/3 = 23/3\n23/3 ÷ 11/6 = 23/3 × 6/11 = 46/11\n= 4 2/11",
    "exam": "CGL - 28 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1242,
    "question": "Find the value of 2 + 1/(2 + 1/(2 − 1/2)).",
    "options": [
      "5/6",
      "19/8",
      "17/5",
      "6/7"
    ],
    "correct": 1,
    "answer": "19/8",
    "solution": "2 − 1/2 = 3/2, so 1/(3/2) = 2/3\n2 + 2/3 = 8/3, so 1/(8/3) = 3/8\n2 + 3/8 = 19/8",
    "exam": "CGL - 28 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1243,
    "question": "The square of a two-digit number has 6 at its unit place. How many possible values exist for the unit digit of the square root of that square?",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correct": 1,
    "answer": "2",
    "solution": "A square ends in 6 only when the number ends in 4 or 6\n4² = 16, 6² = 36\nSo there are 2 possible unit digits",
    "exam": "CGL - 28 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1244,
    "question": "Expand the following expression completely: (√5 + √2)³",
    "options": [
      "11√5 + 13√2",
      "7√5 + 17√2",
      "11√5 + 17√2",
      "11√5 + 15√2"
    ],
    "correct": 2,
    "answer": "11√5 + 17√2",
    "solution": "(a + b)³ = a³ + 3a²b + 3ab² + b³\n= 5√5 + 3(5)√2 + 3√5(2) + 2√2\n= 5√5 + 15√2 + 6√5 + 2√2\n= 11√5 + 17√2",
    "exam": "CGL - 28 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1245,
    "question": "A designer is creating a square glass panel whose side length is (3 + √7) metres. Before ordering the glass, the designer needs to calculate the exact area of the panel. What is the area in simplified surd form?",
    "options": [
      "16 + 6√7 m²",
      "16 + 3√7 m²",
      "9 + 7√7 m²",
      "22 + 6√7 m²"
    ],
    "correct": 0,
    "answer": "16 + 6√7 m²",
    "solution": "Area = (3 + √7)² = 9 + 6√7 + 7\n= 16 + 6√7 m²",
    "exam": "CGL - 28 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1246,
    "question": "If √2 = 1.414, then find the value of (4 + √2)/√2.",
    "options": [
      "2.124",
      "2.342",
      "3.167",
      "3.828"
    ],
    "correct": 3,
    "answer": "3.828",
    "solution": "(4 + √2)/√2 = 4/√2 + 1 = 2√2 + 1\n= 2.828 + 1 = 3.828",
    "exam": "CGL - 30 Sep 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1247,
    "question": "Simplify: [(1.25 × 1.25 × 1.25 − 1) ÷ (1.25 × 1.25 + 1.25 + 1)] + 0.75.",
    "options": [
      "1",
      "0",
      "3",
      "5"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "(a³ − 1)/(a² + a + 1) = a − 1 with a = 1.25\nSo the bracket = 0.25\n0.25 + 0.75 = 1",
    "exam": "CGL - 30 Sep 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1248,
    "question": "Solve: 1/(√9 − √8) − 1/(√8 − √7) + 1/(√7 − √6)",
    "options": [
      "3 + √6",
      "3 − √6",
      "3 + √5",
      "3"
    ],
    "correct": 0,
    "answer": "3 + √6",
    "solution": "Rationalise: 1/(√9 − √8) = 3 + √8, 1/(√8 − √7) = √8 + √7, 1/(√7 − √6) = √7 + √6\n(3 + √8) − (√8 + √7) + (√7 + √6)\n= 3 + √6",
    "exam": "CGL - 30 Sep 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1249,
    "question": "The sum of cubes of first n natural numbers is 1296. Find the value of n.",
    "options": [
      "6",
      "7",
      "8",
      "9"
    ],
    "correct": 2,
    "answer": "8",
    "solution": "Sum of cubes = [n(n + 1)/2]² = 1296\nn(n + 1)/2 = 36 → n(n + 1) = 72\nn = 8",
    "exam": "CGL - 5 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1250,
    "question": "Solve: 1/(1 + √2) + 1/(√2 + √3) + … + 1/(√8 + √9)",
    "options": [
      "0",
      "1",
      "2",
      "3"
    ],
    "correct": 2,
    "answer": "2",
    "solution": "1/(√n + √(n+1)) = √(n+1) − √n\nThe sum telescopes to √9 − √1\n= 3 − 1 = 2",
    "exam": "CGL - 5 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1251,
    "question": "If √5 = 2.236, then find the value of (15 + 5√5)/√5.",
    "options": [
      "5.564",
      "7.854",
      "11.708",
      "14.564"
    ],
    "correct": 2,
    "answer": "11.708",
    "solution": "(15 + 5√5)/√5 = 15/√5 + 5 = 3√5 + 5\n= 3 × 2.236 + 5 = 11.708",
    "exam": "CGL - 5 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1252,
    "question": "If √2 = 1.414, then find the value of (8√2 + 4)/√2.",
    "options": [
      "4.564",
      "8.452",
      "10.828",
      "12.456"
    ],
    "correct": 2,
    "answer": "10.828",
    "solution": "(8√2 + 4)/√2 = 8 + 4/√2 = 8 + 2√2\n= 8 + 2.828 = 10.828",
    "exam": "CGL - 5 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1253,
    "question": "A number x = 0.363636... + 5/12 is expressed as a simplified fraction p/q. What is the value of p + q?",
    "options": [
      "230",
      "235",
      "240",
      "220"
    ],
    "correct": 1,
    "answer": "235",
    "solution": "0.363636... = 36/99 = 4/11\nx = 4/11 + 5/12 = (48 + 55)/132 = 103/132\n103 and 132 share no factor, so p + q = 103 + 132 = 235",
    "exam": "CGL - 5 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1254,
    "question": "Simplify: √900 + √0.0625 − √16.81",
    "options": [
      "14.37",
      "19.65",
      "23.06",
      "26.15"
    ],
    "correct": 3,
    "answer": "26.15",
    "solution": "√900 = 30, √0.0625 = 0.25, √16.81 = 4.1\n30 + 0.25 − 4.1 = 26.15",
    "exam": "CGL - 6 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1255,
    "question": "Find the smallest perfect square divisible by 10, 12, 15, and 18.",
    "options": [
      "600",
      "900",
      "500",
      "400"
    ],
    "correct": 1,
    "answer": "900",
    "solution": "LCM(10, 12, 15, 18) = 180 = 2² × 3² × 5\nMultiply by 5 to make every power even: 180 × 5 = 900",
    "exam": "CGL - 6 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1256,
    "question": "Evaluate the following numerical expression using an appropriate algebraic identity: (5.37 × 5.37 − 4.63 × 4.63) / 0.74",
    "options": [
      "1",
      "7.3",
      "4.6",
      "10"
    ],
    "correct": 3,
    "answer": "10",
    "solution": "a² − b² = (a + b)(a − b)\n= (5.37 + 4.63)(5.37 − 4.63)/0.74\n= 10 × 0.74/0.74 = 10",
    "exam": "CGL - 6 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1257,
    "question": "Simplify the following expression completely: 3/(√5 + √2) + 2/(√5 − √2)",
    "options": [
      "(5√5 + √2)/3",
      "(√5 − 5√2)/3",
      "(5√5 − √2)/3",
      "5/(2√5)"
    ],
    "correct": 2,
    "answer": "(5√5 − √2)/3",
    "solution": "3/(√5 + √2) = 3(√5 − √2)/3 = √5 − √2\n2/(√5 − √2) = 2(√5 + √2)/3\nSum = (3√5 − 3√2 + 2√5 + 2√2)/3 = (5√5 − √2)/3",
    "exam": "CGL - 6 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1258,
    "question": "Find the value of: 2 + 1/(1 + 1/(1 + 1/3)).",
    "options": [
      "6/7",
      "13/7",
      "1/5",
      "18/7"
    ],
    "correct": 3,
    "answer": "18/7",
    "solution": "1 + 1/3 = 4/3, so 1/(4/3) = 3/4\n1 + 3/4 = 7/4, so 1/(7/4) = 4/7\n2 + 4/7 = 18/7",
    "exam": "CGL - 6 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1259,
    "question": "If √(7^n) = 343, then the value of n is:",
    "options": [
      "3",
      "8",
      "6",
      "5"
    ],
    "correct": 2,
    "answer": "6",
    "solution": "√(7^n) = 7^(n/2) and 343 = 7³\nn/2 = 3, so n = 6",
    "exam": "CGL - 6 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1260,
    "question": "If the 6-digit number 5z3x4y is divisible by 7, 11, and 13, find the value of (x + y − z).",
    "options": [
      "3",
      "2",
      "1",
      "4"
    ],
    "correct": 3,
    "answer": "4",
    "solution": "Divisible by 7, 11 and 13 means divisible by 1001\nA 6-digit multiple of 1001 has the form abcabc\nSo 5z3 = x4y: x = 5, z = 4, y = 3\nx + y − z = 5 + 3 − 4 = 4",
    "exam": "CGL - 6 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1261,
    "question": "How many prime numbers p exist such that 120 < p < 150?",
    "options": [
      "4",
      "7",
      "5",
      "6"
    ],
    "correct": 2,
    "answer": "5",
    "solution": "Primes between 120 and 150: 127, 131, 137, 139, 149\nCount = 5",
    "exam": "CGL - 6 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1262,
    "question": "Express the recurring decimal 0.416̅ (i.e., 0.41666...) as a fraction in its lowest terms.",
    "options": [
      "41/99",
      "5/12",
      "41/90",
      "41/100"
    ],
    "correct": 1,
    "answer": "5/12",
    "solution": "0.41666... = (416 − 41)/900 = 375/900\n= 5/12",
    "exam": "CGL - 6 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1263,
    "question": "If √(1 + x/256) = 17/16, find the value of x.",
    "options": [
      "24",
      "45",
      "52",
      "33"
    ],
    "correct": 3,
    "answer": "33",
    "solution": "Square both sides: 1 + x/256 = 289/256\nx/256 = 33/256, so x = 33",
    "exam": "CGL - 6 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1264,
    "question": "Simplify: [(0.6)⁴ − (0.5)⁴] ÷ [(0.6)² + (0.5)²].",
    "options": [
      "0.15",
      "0.11",
      "0.18",
      "0.19"
    ],
    "correct": 1,
    "answer": "0.11",
    "solution": "a⁴ − b⁴ = (a² + b²)(a² − b²)\nSo the value = (0.6)² − (0.5)² = 0.36 − 0.25 = 0.11",
    "exam": "CGL - 6 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1265,
    "question": "Simplify the following expression: (0.65×0.65×0.65 − 0.13×0.13×0.13)/(0.65×0.65 + 0.65×0.13 + 0.13×0.13).",
    "options": [
      "0.28",
      "0.52",
      "0.45",
      "0.76"
    ],
    "correct": 1,
    "answer": "0.52",
    "solution": "This is (a³ − b³)/(a² + ab + b²) = a − b\n= 0.65 − 0.13 = 0.52",
    "exam": "CGL - 7 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1266,
    "question": "When a whole number x is added to 2026 and the same number x is subtracted from 2026, what is the sum of the two numbers so obtained?",
    "options": [
      "1452",
      "4052",
      "3564",
      "2458"
    ],
    "correct": 1,
    "answer": "4052",
    "solution": "(2026 + x) + (2026 − x) = 2 × 2026\n= 4052",
    "exam": "CGL - 7 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1267,
    "question": "Simplify the following nested radical expression completely: 1/√(4 + 2√3)",
    "options": [
      "(√3 − 1)/2",
      "√3 − 1",
      "√3 + 1",
      "(1 − √3)/2"
    ],
    "correct": 0,
    "answer": "(√3 − 1)/2",
    "solution": "4 + 2√3 = (√3 + 1)², so √(4 + 2√3) = √3 + 1\n1/(√3 + 1) = (√3 − 1)/(3 − 1) = (√3 − 1)/2",
    "exam": "CGL - 7 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1268,
    "question": "Solve: 1/(√2 + 1) + 1/(√3 + √2) + 1/(√4 + √3).",
    "options": [
      "0",
      "1",
      "2",
      "3"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "Rationalise each term: 1/(√(n+1) + √n) = √(n+1) − √n\nSum = (√2 − 1) + (√3 − √2) + (√4 − √3)\n= √4 − 1 = 2 − 1 = 1",
    "exam": "CGL - 7 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1269,
    "question": "If √3 = 1.732, then find the value of (6√3 + 9)/√3.",
    "options": [
      "2.457",
      "11.196",
      "14.786",
      "4.652"
    ],
    "correct": 1,
    "answer": "11.196",
    "solution": "(6√3 + 9)/√3 = 6 + 9/√3 = 6 + 3√3\n= 6 + 3 × 1.732 = 6 + 5.196 = 11.196",
    "exam": "CGL - 7 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1270,
    "question": "Find the value of [(4.6)⁴ − (1.1)⁴]/[(4.6)² + (1.1)²] ÷ [(4.6)³ − (1.1)³]/[(4.6)² + 5.06 + (1.1)²].",
    "options": [
      "4.8",
      "5.7",
      "6.8",
      "8.5"
    ],
    "correct": 1,
    "answer": "5.7",
    "solution": "Let a = 4.6, b = 1.1; note ab = 5.06\nFirst part = (a⁴ − b⁴)/(a² + b²) = a² − b²\nSecond part = (a³ − b³)/(a² + ab + b²) = a − b\nValue = (a² − b²)/(a − b) = a + b = 5.7",
    "exam": "CGL - 7 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1271,
    "question": "Find the value of (1.331 − 1)/(1.21 + 1.1 + 1).",
    "options": [
      "0.5",
      "0.1",
      "0.7",
      "0.9"
    ],
    "correct": 1,
    "answer": "0.1",
    "solution": "With a = 1.1: (a³ − 1)/(a² + a + 1) = a − 1\n= 1.1 − 1 = 0.1",
    "exam": "CGL - 7 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1272,
    "question": "If the 6-digit number 11a7b2 is divisible by 72, what is the maximum value of (2a + 3b)?",
    "options": [
      "28",
      "38",
      "45",
      "41"
    ],
    "correct": 3,
    "answer": "41",
    "solution": "Divisible by 8: 7b2 must be divisible by 8 → b = 1, 5 or 9\nDivisible by 9: 1 + 1 + a + 7 + b + 2 = 11 + a + b → a + b = 7 or 16\nPairs: (a, b) = (6, 1), (2, 5), (7, 9)\n2a + 3b = 15, 19, 41 → maximum 41",
    "exam": "CGL - 7 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 1273,
    "question": "Evaluate: (5.75×5.75×5.75 + 3.25×3.25×3.25)/(575×575 + 325×325 − 575×325) = ?",
    "options": [
      "0.9",
      "0.09",
      "0.009",
      "0.0009"
    ],
    "correct": 3,
    "answer": "0.0009",
    "solution": "Denominator = 10⁴ × (5.75² + 3.25² − 5.75 × 3.25)\n(a³ + b³)/(a² − ab + b²) = a + b = 9\nValue = 9/10⁴ = 0.0009",
    "exam": "CGL - 8 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1274,
    "question": "88 + 47 − 59 + (36 + 29) × 2 − 94 = ?",
    "options": [
      "124",
      "126",
      "112",
      "130"
    ],
    "correct": 2,
    "answer": "112",
    "solution": "(36 + 29) × 2 = 130\n88 + 47 − 59 + 130 − 94 = 112",
    "exam": "CGL - 8 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1275,
    "question": "Which one of the following statements is FALSE?",
    "options": [
      "Every irrational number is real",
      "Rational and irrational numbers are real",
      "Every integer is rational",
      "Every integer is irrational"
    ],
    "correct": 3,
    "answer": "Every integer is irrational",
    "solution": "Every integer n can be written as n/1, so it is rational, not irrational\nThe other three statements are true",
    "exam": "CGL - 8 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1276,
    "question": "Simplify this expression: √0.25 + √0.36 + √1.44 + √0.0009.",
    "options": [
      "2.33",
      "1.67",
      "4.71",
      "3.19"
    ],
    "correct": 0,
    "answer": "2.33",
    "solution": "√0.25 = 0.5, √0.36 = 0.6, √1.44 = 1.2, √0.0009 = 0.03\nSum = 0.5 + 0.6 + 1.2 + 0.03 = 2.33",
    "exam": "CGL - 8 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1277,
    "question": "Find the smallest perfect square divisible by 3, 4, 5, 6 and 8.",
    "options": [
      "3800",
      "3600",
      "4600",
      "4200"
    ],
    "correct": 1,
    "answer": "3600",
    "solution": "LCM(3, 4, 5, 6, 8) = 120 = 2³ × 3 × 5\nMultiply by 2 × 3 × 5 = 30 to make every power even\n120 × 30 = 3600",
    "exam": "CGL - 8 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1278,
    "question": "Simplify the following expression: (√3 + 1)/(√3 − 1) + (√3 − 1)/(√3 + 1)",
    "options": [
      "4",
      "3√3",
      "2√3",
      "2"
    ],
    "correct": 0,
    "answer": "4",
    "solution": "Common denominator (√3 − 1)(√3 + 1) = 2\nNumerator = (√3 + 1)² + (√3 − 1)² = (4 + 2√3) + (4 − 2√3) = 8\nValue = 8 ÷ 2 = 4",
    "exam": "CGL - 8 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1279,
    "question": "Find the value of ((6.25)^(3/2) − (1.44)^(3/2)) / (6.25 + 3 + 1.44).",
    "options": [
      "1.8",
      "1.3",
      "2.4",
      "2.8"
    ],
    "correct": 1,
    "answer": "1.3",
    "solution": "Let a = √6.25 = 2.5 and b = √1.44 = 1.2; then ab = 3\nNumerator = a³ − b³, denominator = a² + ab + b²\nValue = a − b = 2.5 − 1.2 = 1.3",
    "exam": "CGL - 8 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1280,
    "question": "If x = 9 + 4√5, what is the value of (√x + 1/√x)²?",
    "options": [
      "15",
      "18",
      "20",
      "22"
    ],
    "correct": 2,
    "answer": "20",
    "solution": "x = 9 + 4√5 = (√5 + 2)², so √x = √5 + 2\n1/√x = √5 − 2\n√x + 1/√x = 2√5\nSquare = 20",
    "exam": "CGL - 8 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1281,
    "question": "If √2 = 1.414, find the value of (2 + 3√2)/√2.",
    "options": [
      "1.542",
      "2.786",
      "3.212",
      "4.414"
    ],
    "correct": 3,
    "answer": "4.414",
    "solution": "(2 + 3√2)/√2 = 2/√2 + 3 = √2 + 3\n= 1.414 + 3 = 4.414",
    "exam": "CGL - 8 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1282,
    "question": "A college IT cell is digitising student records. Two computers, Comp A and Comp B, are assigned the task. Comp A completes the records in x hours, and Comp B, being 25% faster, completes it in (x − 4) hours. Due to a fault, Comp A had to work alone for the first (x/2) hours, after which Comp B joined, and together they completed the remaining work in 4 hours.\nIf the square of x equals the mean of 36, 64, 100 and 144, find the value of x (up to 4 decimal places).",
    "options": [
      "9.2736",
      "8.3246",
      "9.7663",
      "9.3672"
    ],
    "correct": 0,
    "answer": "9.2736",
    "solution": "Mean = (36 + 64 + 100 + 144) ÷ 4 = 344 ÷ 4 = 86\nx² = 86, so x = √86\n√86 ≈ 9.2736",
    "exam": "CGL - 8 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1283,
    "question": "Which mixed fraction is equal to the decimal 4.25?",
    "options": [
      "4(1/5)",
      "4(2/5)",
      "4(1/3)",
      "4(1/4)"
    ],
    "correct": 3,
    "answer": "4(1/4)",
    "solution": "0.25 = 25/100 = 1/4\nSo 4.25 = 4(1/4)",
    "exam": "CGL - 8 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1284,
    "question": "Simplify: ((3⁴ × 3⁻²)/3⁻¹)² ÷ 3⁵",
    "options": [
      "3",
      "2/3",
      "1/3",
      "1"
    ],
    "correct": 0,
    "answer": "3",
    "solution": "3⁴ × 3⁻² = 3²\n3² ÷ 3⁻¹ = 3³\n(3³)² = 3⁶\n3⁶ ÷ 3⁵ = 3",
    "exam": "CGL - 9 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1285,
    "question": "Find the values of m and n if (4 + 2√6)² = n(5 + m√6).",
    "options": [
      "m = 3, n = 4",
      "m = 1, n = 2",
      "m = 1, n = 4",
      "m = 2, n = 8"
    ],
    "correct": 3,
    "answer": "m = 2, n = 8",
    "solution": "(4 + 2√6)² = 16 + 24 + 16√6 = 40 + 16√6\n= 8(5 + 2√6)\nSo n = 8 and m = 2",
    "exam": "CGL - 9 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1286,
    "question": "Let N = 2³ × 3² × 5⁴ × 7. What is the smallest positive integer k for which N × k is a perfect square?",
    "options": [
      "6",
      "7",
      "14",
      "35"
    ],
    "correct": 2,
    "answer": "14",
    "solution": "A perfect square needs every prime power even\n2³ needs one more 2; 7 needs one more 7\n3² and 5⁴ are already even\nk = 2 × 7 = 14",
    "exam": "CGL - 9 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1287,
    "question": "If x = √((2 + √3)/(2 − √3)), what is the value of x² + x − 9?",
    "options": [
      "5√3",
      "5√2",
      "0",
      "1"
    ],
    "correct": 0,
    "answer": "5√3",
    "solution": "Multiply inside by (2 + √3)/(2 + √3): x = √((2 + √3)²/1) = 2 + √3\nx² = 7 + 4√3\nx² + x − 9 = 7 + 4√3 + 2 + √3 − 9 = 5√3",
    "exam": "CGL - 9 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 1288,
    "question": "Find the value of ((5.4)³ − 1)/((5.4)² + 6.4).",
    "options": [
      "3.8",
      "4.4",
      "7.6",
      "5.8"
    ],
    "correct": 1,
    "answer": "4.4",
    "solution": "Let a = 5.4: a³ − 1 = (a − 1)(a² + a + 1)\nDenominator a² + 6.4 = a² + a + 1\nValue = a − 1 = 4.4",
    "exam": "CGL - 9 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1289,
    "question": "What is the value of ((2.4)³ − (0.4)³)/((2.4)² + 0.96 + (0.4)²) in simplest fraction form?",
    "options": [
      "1/2",
      "5/6",
      "3/4",
      "2/1"
    ],
    "correct": 3,
    "answer": "2/1",
    "solution": "Let a = 2.4, b = 0.4; ab = 0.96\nExpression = (a³ − b³)/(a² + ab + b²) = a − b\n= 2.4 − 0.4 = 2 = 2/1",
    "exam": "CGL - 9 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1290,
    "question": "The ratio of the tens digit to the units digit of a two-digit number is 2 : 1. If the original number is 18 more than the number obtained by reversing its digits, find the original number.",
    "options": [
      "28",
      "42",
      "54",
      "35"
    ],
    "correct": 1,
    "answer": "42",
    "solution": "Digits 2k and k: number = 21k, reversed = 12k\n21k − 12k = 9k = 18, so k = 2\nNumber = 42",
    "exam": "CGL - 9 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 1291,
    "question": "How many integers in the set {1, 2, 3, ..., 100} have exactly 3 divisors?",
    "options": [
      "2",
      "8",
      "6",
      "4"
    ],
    "correct": 3,
    "answer": "4",
    "solution": "A number has exactly 3 divisors only if it is the square of a prime.\nPrime squares up to 100: 4, 9, 25, 49.\nSo there are 4 such integers.",
    "exam": "CGL Tier II - 19 Jan 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1292,
    "question": "(0.1667 × 0.8333 × 0.3333)/(0.2222 × 0.6667 × 0.1250) is approximately equal to:",
    "options": [
      "0.5",
      "2.5",
      "4.5",
      "0.25"
    ],
    "correct": 1,
    "answer": "2.5",
    "solution": "Use fractions: 0.1667 ≈ 1/6, 0.8333 ≈ 5/6, 0.3333 ≈ 1/3, 0.2222 ≈ 2/9, 0.6667 ≈ 2/3, 0.125 = 1/8.\nNumerator = 5/108, denominator = 4/216 = 1/54.\nValue = 5/108 × 54 = 2.5",
    "exam": "CGL Tier II - 19 Jan 2026 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 1293,
    "question": "Which of the following is in descending order?",
    "options": [
      "1/3, 3/4, 2/7, 2/3",
      "3/4, 2/7, 2/3, 1/3",
      "3/4, 2/3, 1/3, 2/7",
      "3/4, 2/7, 1/3, 2/3"
    ],
    "correct": 2,
    "answer": "3/4, 2/3, 1/3, 2/7",
    "solution": "3/4 = 0.75, 2/3 ≈ 0.667, 1/3 ≈ 0.333, 2/7 ≈ 0.286\nDescending: 3/4 > 2/3 > 1/3 > 2/7",
    "exam": "CHSL - 13 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1294,
    "question": "If 81² ÷ 3⁴ = 3ⁿ, find the value of n.",
    "options": [
      "4",
      "6",
      "8",
      "10"
    ],
    "correct": 0,
    "answer": "4",
    "solution": "81² = (3⁴)² = 3⁸\n3⁸ ÷ 3⁴ = 3⁴\nSo n = 4",
    "exam": "CHSL - 13 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1295,
    "question": "Which of the following numbers can be a perfect square?",
    "options": [
      "384752",
      "527364",
      "146689",
      "902536"
    ],
    "correct": 2,
    "answer": "146689",
    "solution": "A square cannot end in 2, so 384752 is out\n726² = 527076 and 727² = 528529, so 527364 is not a square\n950² = 902500 and 951² = 904401, so 902536 is not a square\n383² = 146689, so 146689 is a perfect square",
    "exam": "CHSL - 13 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1296,
    "question": "The HCF of 2 × 3³ × 5² × 11 and 2 × 3 × 5 × 7 × 11² is:",
    "options": [
      "2 × 3 × 5",
      "3 × 5 × 11",
      "2 × 3 × 5 × 11",
      "3 × 11"
    ],
    "correct": 2,
    "answer": "2 × 3 × 5 × 11",
    "solution": "HCF takes the lowest power of each common prime\nCommon primes: 2, 3, 5, 11 (7 is not common)\nHCF = 2 × 3 × 5 × 11",
    "exam": "CHSL - 13 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1297,
    "question": "Simplify: (√50 + √18)/√2",
    "options": [
      "8",
      "10",
      "12",
      "14"
    ],
    "correct": 0,
    "answer": "8",
    "solution": "√50 = 5√2 and √18 = 3√2\n(5√2 + 3√2)/√2 = 8",
    "exam": "CHSL - 14 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1298,
    "question": "A rectangular playground of 4.2 meters by 6.3 meters is to be covered with square tiles of the same size. What is the greatest possible length of the side of each tile?",
    "options": [
      "2.1 m",
      "3.5 m",
      "4.2 m",
      "6.3 m"
    ],
    "correct": 0,
    "answer": "2.1 m",
    "solution": "Tile side = HCF of 4.2 and 6.3\nHCF of 42 and 63 = 21 → 2.1 m",
    "exam": "CHSL - 14 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1299,
    "question": "Find the smallest perfect square that is divisible by both 18 and 50.",
    "options": [
      "900",
      "1,800",
      "4,500",
      "9,000"
    ],
    "correct": 0,
    "answer": "900",
    "solution": "LCM(18, 50) = 450 = 2 × 3² × 5²\nTo make every power even, multiply by 2\nSmallest perfect square = 900",
    "exam": "CHSL - 14 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1300,
    "question": "Convert the recurring decimal 0.363636… into a simple fraction in its lowest terms.",
    "options": [
      "4/11",
      "3/11",
      "36/100",
      "11/36"
    ],
    "correct": 0,
    "answer": "4/11",
    "solution": "0.3636… = 36/99\n= 4/11",
    "exam": "CHSL - 14 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1301,
    "question": "The largest four-digit number which when divided by 5, 8, or 12 leaves a remainder of 2 in each case is:",
    "options": [
      "9978",
      "9982",
      "9992",
      "9962"
    ],
    "correct": 3,
    "answer": "9962",
    "solution": "LCM(5, 8, 12) = 120\nLargest 4-digit multiple of 120 = 120 × 83 = 9960\nRequired number = 9960 + 2 = 9962",
    "exam": "CHSL - 14 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1302,
    "question": "If (2³)ˣ = 2¹², then the value of x is:",
    "options": [
      "3",
      "4",
      "6",
      "12"
    ],
    "correct": 1,
    "answer": "4",
    "solution": "(2³)ˣ = 2^(3x)\n3x = 12\nx = 4",
    "exam": "CHSL - 14 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1303,
    "question": "If x = √3 + √5, find the value of x³ − 3x.",
    "options": [
      "15√3 + 11√5",
      "6√3 + 8√5",
      "2√3 + 5√5",
      "4√3 + 6√5"
    ],
    "correct": 0,
    "answer": "15√3 + 11√5",
    "solution": "x² = 3 + 5 + 2√15 = 8 + 2√15\nx³ = (√3 + √5)(8 + 2√15) = 8√3 + 8√5 + 6√5 + 10√3 = 18√3 + 14√5\nx³ − 3x = 18√3 + 14√5 − 3√3 − 3√5 = 15√3 + 11√5",
    "exam": "CHSL - 15 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1304,
    "question": "The decimal representation of an irrational number is:",
    "options": [
      "Terminating",
      "Non-terminating and non-repeating",
      "Repeating",
      "Either terminating or repeating"
    ],
    "correct": 1,
    "answer": "Non-terminating and non-repeating",
    "solution": "Rational numbers terminate or repeat\nIrrational numbers are non-terminating and non-repeating",
    "exam": "CHSL - 15 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1305,
    "question": "Which one of the following statements is INCORRECT?",
    "options": [
      "Every whole number is an integer",
      "Every integer can be represented on the number line",
      "Every rational number is an irrational number",
      "All integers are real numbers"
    ],
    "correct": 2,
    "answer": "Every rational number is an irrational number",
    "solution": "Rational and irrational numbers are separate sets\nSo 'every rational number is irrational' is false",
    "exam": "CHSL - 15 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1306,
    "question": "How many perfect squares lie between 5,000 and 15,000 (both excluded)?",
    "options": [
      "51",
      "52",
      "53",
      "50"
    ],
    "correct": 1,
    "answer": "52",
    "solution": "√5000 ≈ 70.7, so the first square is 71².\n√15000 ≈ 122.5, so the last is 122².\nCount = 122 − 71 + 1 = 52.",
    "exam": "CHSL - 17 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1307,
    "question": "Which of the following numbers is NOT a perfect square?",
    "options": [
      "1024",
      "576",
      "625",
      "750"
    ],
    "correct": 3,
    "answer": "750",
    "solution": "1024 = 32², 576 = 24², 625 = 25².\n750 lies between 27² = 729 and 28² = 784, so it is not a perfect square.",
    "exam": "CHSL - 17 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1308,
    "question": "Which of the following is the intersection of Natural numbers and Whole numbers?",
    "options": [
      "Whole numbers",
      "Natural numbers",
      "Integers",
      "Rational numbers"
    ],
    "correct": 1,
    "answer": "Natural numbers",
    "solution": "Every natural number is a whole number, so N ∩ W = N.\nThe intersection is the natural numbers.",
    "exam": "CHSL - 18 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1309,
    "question": "The number of irrational numbers between any two distinct irrational numbers is",
    "options": [
      "0",
      "1",
      "Finite",
      "Infinite"
    ],
    "correct": 3,
    "answer": "Infinite",
    "solution": "Between any two distinct real numbers there are infinitely many irrational numbers.",
    "exam": "CHSL - 18 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1310,
    "question": "Which number is NOT irrational?",
    "options": [
      "√13",
      "√−5",
      "√19",
      "π"
    ],
    "correct": 1,
    "answer": "√−5",
    "solution": "√13, √19 and π are real irrational numbers.\n√−5 is not a real number at all, so it is not irrational.",
    "exam": "CHSL - 18 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1311,
    "question": "Arrange in ascending order: ∛7, √4, ⁴√10",
    "options": [
      "⁴√10, √4, ∛7",
      "√4, ∛7, ⁴√10",
      "∛7, ⁴√10, √4",
      "⁴√10, ∛7, √4"
    ],
    "correct": 3,
    "answer": "⁴√10, ∛7, √4",
    "solution": "Raise each to the 12th power: (∛7)^12 = 7⁴ = 2401, (√4)^12 = 4⁶ = 4096, (⁴√10)^12 = 10³ = 1000.\nAscending: ⁴√10, ∛7, √4.",
    "exam": "CHSL - 18 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1312,
    "question": "Simplify the expression: [(√7 + √3)² − (√7 − √3)²]/(√7 × √3)",
    "options": [
      "2",
      "4",
      "6",
      "8"
    ],
    "correct": 1,
    "answer": "4",
    "solution": "(a + b)² − (a − b)² = 4ab\nNumerator = 4√7√3\nDivided by √7√3 = 4",
    "exam": "CHSL - 19 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1313,
    "question": "Arrange in descending order: ⁴√12, ∛5, √3",
    "options": [
      "⁴√12, ∛5, √3",
      "⁴√12, √3, ∛5",
      "√3, ⁴√12, ∛5",
      "∛5, √3, ⁴√12"
    ],
    "correct": 1,
    "answer": "⁴√12, √3, ∛5",
    "solution": "Raise each to the 12th power (LCM of 4, 3, 2)\n⁴√12 → 12³ = 1728; ∛5 → 5⁴ = 625; √3 → 3⁶ = 729\nDescending: ⁴√12, √3, ∛5",
    "exam": "CHSL - 19 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1314,
    "question": "Which of these fractions results in a terminating decimal?",
    "options": [
      "5/9",
      "3/16",
      "7/12",
      "11/15"
    ],
    "correct": 1,
    "answer": "3/16",
    "solution": "A fraction in lowest terms terminates only if its denominator has no prime factors other than 2 and 5.\n16 = 2^4, so 3/16 terminates.\n9, 12 and 15 contain the factor 3.",
    "exam": "CHSL - 21 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1315,
    "question": "If (√5)³ × 25² = 5ⁿ × 5√5, then what is the value of n?",
    "options": [
      "4",
      "5",
      "6",
      "7"
    ],
    "correct": 0,
    "answer": "4",
    "solution": "Left side = 5^(3/2) × 5^4 = 5^(11/2)\nRight side = 5^n × 5^(3/2)\nn = 11/2 − 3/2 = 4",
    "exam": "CHSL - 21 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1316,
    "question": "Find the value: √? + 18 = √3249",
    "options": [
      "1764",
      "1600",
      "1681",
      "1521"
    ],
    "correct": 3,
    "answer": "1521",
    "solution": "√3249 = 57\n√? = 57 − 18 = 39\n? = 39² = 1521",
    "exam": "CHSL - 21 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1317,
    "question": "Simplify: (224/√256) × (√625/25) × (√144/12)",
    "options": [
      "28",
      "29",
      "14",
      "31"
    ],
    "correct": 2,
    "answer": "14",
    "solution": "224/√256 = 224/16 = 14\n√625/25 = 25/25 = 1\n√144/12 = 12/12 = 1\nProduct = 14",
    "exam": "CHSL - 21 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1318,
    "question": "What is the square root of 50625?",
    "options": [
      "225",
      "235",
      "215",
      "245"
    ],
    "correct": 0,
    "answer": "225",
    "solution": "The number ends in 25, so the root ends in 5.\n225² = 50625\nSo √50625 = 225",
    "exam": "CHSL - 21 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1319,
    "question": "Simplify: [64^(1/2) × (1/8)^(−1/3)] / [(√18 + √8)² − (√18 − √8)²]",
    "options": [
      "16/3",
      "1/3",
      "48/12",
      "64/15"
    ],
    "correct": 1,
    "answer": "1/3",
    "solution": "Numerator: 64^(1/2) = 8 and (1/8)^(−1/3) = 8^(1/3) = 2, so 8 × 2 = 16\nDenominator: (a + b)² − (a − b)² = 4ab = 4 × √18 × √8 = 4 × 12 = 48\nValue = 16/48 = 1/3",
    "exam": "CHSL - 21 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1320,
    "question": "Find the value of (√5 + √3)(√5 − √3).",
    "options": [
      "2",
      "8",
      "4",
      "6"
    ],
    "correct": 0,
    "answer": "2",
    "solution": "(a + b)(a − b) = a² − b²\n= 5 − 3 = 2",
    "exam": "CHSL Tier II - 10 Apr 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1321,
    "question": "If √(45² + 28² + 53²) is expressed in the form √n, what is the value of n?",
    "options": [
      "5618",
      "5628",
      "5638",
      "5648"
    ],
    "correct": 0,
    "answer": "5618",
    "solution": "45² = 2025, 28² = 784, 53² = 2809\nn = 2025 + 784 + 2809 = 5618",
    "exam": "CHSL Tier II - 10 Apr 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1322,
    "question": "Evaluate (√8 + √2)².",
    "options": [
      "16",
      "18",
      "20",
      "24"
    ],
    "correct": 1,
    "answer": "18",
    "solution": "(√8 + √2)² = 8 + 2 + 2√16\n= 10 + 8 = 18",
    "exam": "CHSL Tier II - 10 Apr 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1323,
    "question": "Which of the following is equal to 3 5/8 − 1 11/16 + 2 3/4?",
    "options": [
      "4 11/16",
      "4 9/16",
      "4 10/16",
      "5 1/16"
    ],
    "correct": 0,
    "answer": "4 11/16",
    "solution": "Convert: 58/16 − 27/16 + 44/16\n= 75/16 = 4 11/16",
    "exam": "CHSL Tier II - 10 Apr 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1324,
    "question": "The union of rational and irrational numbers is equal to:",
    "options": [
      "Real Numbers",
      "Natural Numbers",
      "Complex Numbers",
      "Whole Numbers"
    ],
    "correct": 0,
    "answer": "Real Numbers",
    "solution": "Every real number is either rational or irrational.\nSo their union is the set of real numbers.",
    "exam": "CPO - 10 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1325,
    "question": "Solve: 2/5 + 0.75²",
    "options": [
      "0.9625",
      "0.8625",
      "1.9652",
      "0.6259"
    ],
    "correct": 0,
    "answer": "0.9625",
    "solution": "2/5 = 0.4 and 0.75² = 0.5625\nSum = 0.4 + 0.5625 = 0.9625",
    "exam": "CPO - 10 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1326,
    "question": "A jar is 3/5 full with a solution. After adding 3.2 liters, it becomes 7/8 full. What is the total capacity of the jar?",
    "options": [
      "24 L",
      "20.5 L",
      "11.64 L",
      "18.28 L"
    ],
    "correct": 2,
    "answer": "11.64 L",
    "solution": "Increase in fraction = 7/8 − 3/5 = 35/40 − 24/40 = 11/40\nCapacity = 3.2 ÷ 11/40 = 128/11 ≈ 11.64 L",
    "exam": "CPO - 10 Dec 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1327,
    "question": "Simplify: √12 + √48",
    "options": [
      "√3",
      "1.21",
      "6",
      "6√3"
    ],
    "correct": 3,
    "answer": "6√3",
    "solution": "√12 = 2√3 and √48 = 4√3\nSum = 6√3",
    "exam": "CPO - 10 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1328,
    "question": "Which of the following is a terminating decimal?",
    "options": [
      "7/20",
      "11/30",
      "13/45",
      "8/33"
    ],
    "correct": 0,
    "answer": "7/20",
    "solution": "A fraction in lowest terms terminates only if its denominator has no prime factors other than 2 and 5\n20 = 2² × 5, so 7/20 = 0.35 terminates\n30, 45 and 33 have factors 3 or 11",
    "exam": "CPO - 11 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1329,
    "question": "Which of these number sets is NOT a subset of real numbers?",
    "options": [
      "Integers",
      "Natural Numbers",
      "Whole Numbers",
      "Complex Numbers"
    ],
    "correct": 3,
    "answer": "Complex Numbers",
    "solution": "Natural numbers, whole numbers and integers all lie on the real number line.\nComplex numbers include values like 2 + 3i, which are not real.\nSo complex numbers are not a subset of the reals.",
    "exam": "CPO - 11 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1330,
    "question": "A piece of ribbon is 5.4 m long. It is cut into pieces of 0.9 m each. How many pieces?",
    "options": [
      "6",
      "5",
      "8",
      "9"
    ],
    "correct": 0,
    "answer": "6",
    "solution": "Pieces = 5.4 ÷ 0.9 = 6",
    "exam": "CPO - 11 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1331,
    "question": "A person walks 0.75 km in one round. How many rounds to cover 6 3/4 km?",
    "options": [
      "7",
      "8",
      "9",
      "10"
    ],
    "correct": 2,
    "answer": "9",
    "solution": "6 3/4 km = 6.75 km\nRounds = 6.75 ÷ 0.75 = 9",
    "exam": "CPO - 11 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1332,
    "question": "Simplify: 72 + √32 − √18",
    "options": [
      "72 + √2",
      "63 + √2",
      "51 + √5",
      "47 + √9"
    ],
    "correct": 0,
    "answer": "72 + √2",
    "solution": "√32 = 4√2, √18 = 3√2\n4√2 − 3√2 = √2\nResult = 72 + √2",
    "exam": "CPO - 11 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1333,
    "question": "If x = 2.5 and y = 5/8, then (x − y) × 4 = ?",
    "options": [
      "6",
      "7.5",
      "5",
      "4"
    ],
    "correct": 1,
    "answer": "7.5",
    "solution": "y = 0.625\nx − y = 1.875\n1.875 × 4 = 7.5",
    "exam": "CPO - 12 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1334,
    "question": "The square root of a number is increased by 40%, and the result is 21. Find the original number.",
    "options": [
      "225",
      "256",
      "324",
      "400"
    ],
    "correct": 0,
    "answer": "225",
    "solution": "1.4 × √x = 21\n√x = 15\nx = 225",
    "exam": "CPO - 12 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1335,
    "question": "Simplify: [2.1 + 3 1/5] ÷ 1.1",
    "options": [
      "5",
      "4.5",
      "4.8",
      "6"
    ],
    "correct": 2,
    "answer": "4.8",
    "solution": "3 1/5 = 3.2\n2.1 + 3.2 = 5.3\n5.3 ÷ 1.1 ≈ 4.82, closest option 4.8",
    "exam": "CPO - 12 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1336,
    "question": "A cylindrical rod is 1.6 meters long. It is cut into pieces each 3/5 meter long. How many such full pieces can be made, and what length remains?",
    "options": [
      "2 pieces, 2/5 m left",
      "2 pieces, 3/5 m left",
      "3 pieces, 1/5 m left",
      "3 pieces, 2/5 m left"
    ],
    "correct": 0,
    "answer": "2 pieces, 2/5 m left",
    "solution": "3/5 m = 0.6 m\n1.6 ÷ 0.6 = 2 full pieces (1.2 m)\nLeft = 1.6 − 1.2 = 0.4 m = 2/5 m",
    "exam": "CPO - 12 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1337,
    "question": "The square root of any prime number is:",
    "options": [
      "Rational",
      "Whole",
      "Irrational",
      "Integer"
    ],
    "correct": 2,
    "answer": "Irrational",
    "solution": "A prime is never a perfect square.\nThe square root of a non-perfect-square integer is irrational.\nSo √p is irrational.",
    "exam": "CPO - 9 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1338,
    "question": "Simplify: (2 1/4 × 1.6) + (1 1/3 ÷ 0.4)",
    "options": [
      "9.22",
      "8.84",
      "9.63",
      "6.93"
    ],
    "correct": 3,
    "answer": "6.93",
    "solution": "2 1/4 × 1.6 = 2.25 × 1.6 = 3.6\n1 1/3 ÷ 0.4 = (4/3) × (5/2) = 10/3 ≈ 3.33\nSum ≈ 6.93",
    "exam": "CPO - 9 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1339,
    "question": "Simplify: √8 × √32",
    "options": [
      "4√2",
      "4",
      "16",
      "√2"
    ],
    "correct": 2,
    "answer": "16",
    "solution": "√8 × √32 = √256\n= 16",
    "exam": "CPO - 9 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1340,
    "question": "Solve: (56.75)² − 3220",
    "options": [
      "−0.5625",
      "0.5625",
      "2.5625",
      "−2.5625"
    ],
    "correct": 1,
    "answer": "0.5625",
    "solution": "(56.75)² = 3220.5625\n3220.5625 − 3220 = 0.5625",
    "exam": "CPO - 9 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1341,
    "question": "A machine processes 2.4 items per second. How many items does it process in 2 1/2 minutes?",
    "options": [
      "360",
      "380",
      "300",
      "420"
    ],
    "correct": 0,
    "answer": "360",
    "solution": "2 1/2 minutes = 150 seconds\nItems = 2.4 × 150 = 360",
    "exam": "CPO - 9 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1342,
    "question": "A farmer uses 2/3 of his land for wheat and 0.125 for rice. What fraction remains unused?",
    "options": [
      "1/6",
      "1/8",
      "3/16",
      "5/24"
    ],
    "correct": 3,
    "answer": "5/24",
    "solution": "0.125 = 1/8\nUsed = 2/3 + 1/8 = 19/24\nUnused = 5/24",
    "exam": "CPO - 9 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1343,
    "question": "Which of the following is least? 1/2, 0.25, 0.3, 3/4",
    "options": [
      "1/2",
      "0.25",
      "0.3",
      "3/4"
    ],
    "correct": 1,
    "answer": "0.25",
    "solution": "As decimals: 0.5, 0.25, 0.3, 0.75\nLeast = 0.25",
    "exam": "CPO - 9 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1344,
    "question": "Evaluate: (−9) − (−60) ÷ (−12) + (−3) × 7",
    "options": [
      "−37",
      "−38",
      "−35",
      "−34"
    ],
    "correct": 2,
    "answer": "−35",
    "solution": "(−60) ÷ (−12) = 5 and (−3) × 7 = −21\n−9 − 5 − 21 = −35",
    "exam": "GD Con - 10 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1345,
    "question": "What is the highest number between 4000 and 5000, which when divided by 12, 16 and 24 would leave the remainder 4?",
    "options": [
      "4699",
      "6499",
      "4969",
      "4996"
    ],
    "correct": 3,
    "answer": "4996",
    "solution": "LCM of 12, 16, 24 = 48\nLargest multiple of 48 below 5000 = 48 × 104 = 4992\nNumber = 4992 + 4 = 4996",
    "exam": "GD Con - 10 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1346,
    "question": "The LCM of 36, 45, 465 and 310 is:",
    "options": [
      "5580",
      "5497",
      "5560",
      "5658"
    ],
    "correct": 0,
    "answer": "5580",
    "solution": "36 = 2²×3², 45 = 3²×5, 465 = 3×5×31, 310 = 2×5×31\nLCM = 2² × 3² × 5 × 31 = 5580",
    "exam": "GD Con - 10 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1347,
    "question": "The smallest natural number which is divisible by 33, 72, 11 and 18 is:",
    "options": [
      "839",
      "696",
      "792",
      "881"
    ],
    "correct": 2,
    "answer": "792",
    "solution": "LCM of 33, 72, 11, 18 = 2³ × 3² × 11 = 792",
    "exam": "GD Con - 10 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1348,
    "question": "Find the value of [(19 × 3) × {8 ÷ 2 × (18 − 14)/4}]",
    "options": [
      "245",
      "214",
      "228",
      "226"
    ],
    "correct": 2,
    "answer": "228",
    "solution": "(18 − 14)/4 = 1\n8 ÷ 2 × 1 = 4\n57 × 4 = 228",
    "exam": "GD Con - 10 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1349,
    "question": "Find the value of [(12 ÷ 4) × {15/5 + 16/1 × (9 − 8)}]",
    "options": [
      "57",
      "44",
      "69",
      "61"
    ],
    "correct": 0,
    "answer": "57",
    "solution": "12 ÷ 4 = 3\n15/5 + 16 × 1 = 3 + 16 = 19\n3 × 19 = 57",
    "exam": "GD Con - 10 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1350,
    "question": "Find the mean proportional of (12 + 6√2) and (8 − 4√2).",
    "options": [
      "4√3",
      "3√2",
      "3√3",
      "4√2"
    ],
    "correct": 0,
    "answer": "4√3",
    "solution": "Product = 96 − 48√2 + 48√2 − 48 = 48\nMean proportional = √48 = 4√3",
    "exam": "GD Con - 10 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1351,
    "question": "33 guava trees, 55 banana trees and 88 malta trees need to be planted in rows such that each row contains the same number of trees of one type only. The minimum number of rows in which the trees may be planted is:",
    "options": [
      "18",
      "12",
      "20",
      "16"
    ],
    "correct": 3,
    "answer": "16",
    "solution": "Trees per row = HCF(33, 55, 88) = 11\nRows = 3 + 5 + 8 = 16",
    "exam": "GD Con - 10 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1352,
    "question": "LCM and HCF of two numbers are 154 and 7 respectively. If one of the numbers is 77, then find the other number.",
    "options": [
      "16",
      "15",
      "13",
      "14"
    ],
    "correct": 3,
    "answer": "14",
    "solution": "Product of numbers = LCM × HCF = 154 × 7 = 1078\nOther number = 1078 ÷ 77 = 14",
    "exam": "GD Con - 10 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1353,
    "question": "Evaluate: 16 + 12 ÷ 3 − 2 × 4",
    "options": [
      "15",
      "11",
      "14",
      "12"
    ],
    "correct": 3,
    "answer": "12",
    "solution": "12 ÷ 3 = 4 and 2 × 4 = 8\n16 + 4 − 8 = 12",
    "exam": "GD Con - 10 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1354,
    "question": "The smallest natural number which is divisible by 11, 6, 55 and 9 is:",
    "options": [
      "921",
      "990",
      "1054",
      "1032"
    ],
    "correct": 1,
    "answer": "990",
    "solution": "LCM of 11, 6, 55, 9 = 2 × 3² × 5 × 11 = 990",
    "exam": "GD Con - 10 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1355,
    "question": "Find the value of [(14 ÷ 2) × {14/7 + 40/3 × (7 − 4)}]",
    "options": [
      "310",
      "274",
      "277",
      "294"
    ],
    "correct": 3,
    "answer": "294",
    "solution": "14 ÷ 2 = 7\n14/7 + 40/3 × 3 = 2 + 40 = 42\n7 × 42 = 294",
    "exam": "GD Con - 10 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1356,
    "question": "Evaluate: (−9) − (−60) ÷ (−15) + (−4) × 8",
    "options": [
      "−47",
      "−48",
      "−44",
      "−45"
    ],
    "correct": 3,
    "answer": "−45",
    "solution": "(−60) ÷ (−15) = 4 and (−4) × 8 = −32\n−9 − 4 − 32 = −45",
    "exam": "GD Con - 10 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1357,
    "question": "The LCM of 30, 13, 180 and 234 is:",
    "options": [
      "2409",
      "2340",
      "2379",
      "2291"
    ],
    "correct": 1,
    "answer": "2340",
    "solution": "30 = 2×3×5, 13 = 13, 180 = 2²×3²×5, 234 = 2×3²×13.\nLCM = 2²×3²×5×13 = 2340.",
    "exam": "GD Con - 11 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1358,
    "question": "The LCM of 75, 45, 180 and 110 is:",
    "options": [
      "9817",
      "9856",
      "9946",
      "9900"
    ],
    "correct": 3,
    "answer": "9900",
    "solution": "75 = 3×5², 45 = 3²×5, 180 = 2²×3²×5, 110 = 2×5×11.\nLCM = 2²×3²×5²×11 = 9900.",
    "exam": "GD Con - 11 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1359,
    "question": "LCM and HCF of two numbers are 144 and 8 respectively. If one of the numbers is 16, then find the other number.",
    "options": [
      "73",
      "74",
      "72",
      "70"
    ],
    "correct": 2,
    "answer": "72",
    "solution": "Product of numbers = LCM × HCF = 144 × 8 = 1152.\nOther number = 1152 ÷ 16 = 72.",
    "exam": "GD Con - 11 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1360,
    "question": "The product of two numbers is 1,48,176 and their LCM is 3,528. What is their HCF?",
    "options": [
      "42",
      "51",
      "32",
      "36"
    ],
    "correct": 0,
    "answer": "42",
    "solution": "HCF = product ÷ LCM.\n= 148176 ÷ 3528 = 42.",
    "exam": "GD Con - 11 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1361,
    "question": "Find the value of [(16 × 12) × {5 ÷ 5 × (13 − 11)/2}]",
    "options": [
      "192",
      "174",
      "183",
      "177"
    ],
    "correct": 0,
    "answer": "192",
    "solution": "(13 − 11)/2 = 1.\n5 ÷ 5 × 1 = 1.\n16 × 12 × 1 = 192.",
    "exam": "GD Con - 11 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1362,
    "question": "Evaluate: 32 ÷ 8 × 5 − 2 × 3",
    "options": [
      "17",
      "16",
      "14",
      "13"
    ],
    "correct": 2,
    "answer": "14",
    "solution": "32 ÷ 8 = 4; 4 × 5 = 20.\n2 × 3 = 6.\n20 − 6 = 14.",
    "exam": "GD Con - 11 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1363,
    "question": "The product of two numbers is 5184 and their HCF is 24. What is their LCM?",
    "options": [
      "324",
      "125",
      "343",
      "216"
    ],
    "correct": 3,
    "answer": "216",
    "solution": "LCM = product ÷ HCF.\n= 5184 ÷ 24 = 216.",
    "exam": "GD Con - 11 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1364,
    "question": "Find the value of [(65 ÷ 5) × {16/8 + 14/2 × (6 − 4)}]",
    "options": [
      "198",
      "208",
      "215",
      "193"
    ],
    "correct": 1,
    "answer": "208",
    "solution": "65 ÷ 5 = 13.\nInside braces: 2 + 7 × 2 = 2 + 14 = 16.\n13 × 16 = 208.",
    "exam": "GD Con - 11 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1365,
    "question": "Find the value of [(12 × 10) × {6 ÷ 6 × (15 − 12)/3}]",
    "options": [
      "120",
      "138",
      "122",
      "109"
    ],
    "correct": 0,
    "answer": "120",
    "solution": "(15 − 12)/3 = 1.\n6 ÷ 6 × 1 = 1.\n12 × 10 × 1 = 120.",
    "exam": "GD Con - 11 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1366,
    "question": "The greatest number that will divide 42, 84 and 153 so as to leave the same remainder in each case is:",
    "options": [
      "7",
      "5",
      "3",
      "9"
    ],
    "correct": 2,
    "answer": "3",
    "solution": "Take differences: 84 − 42 = 42, 153 − 84 = 69, 153 − 42 = 111.\nHCF(42, 69, 111) = 3.",
    "exam": "GD Con - 11 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1367,
    "question": "Find the value of [(14 × 9) × {8 ÷ 2 × (18 − 15)/3}]",
    "options": [
      "517",
      "504",
      "521",
      "513"
    ],
    "correct": 1,
    "answer": "504",
    "solution": "(18 − 15)/3 = 1.\n8 ÷ 2 × 1 = 4.\n14 × 9 × 4 = 126 × 4 = 504.",
    "exam": "GD Con - 11 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1368,
    "question": "When 7516, 7635 and 7992 are divided by the greatest number x, then the remainder in each case is the same. The product of the digits of x is:",
    "options": [
      "9",
      "6",
      "8",
      "4"
    ],
    "correct": 0,
    "answer": "9",
    "solution": "Differences: 7635 − 7516 = 119, 7992 − 7635 = 357, 7992 − 7516 = 476.\n119 = 7 × 17, 357 = 3 × 119, 476 = 4 × 119, so x = 119.\nProduct of digits = 1 × 1 × 9 = 9.",
    "exam": "GD Con - 11 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1369,
    "question": "Three persons step out together for a walk. Their steps measure 90 cm, 95 cm and 75 cm, respectively. What is the minimum distance (in m) each should walk so that they can cover the distance in complete step?",
    "options": [
      "85.05",
      "87.06",
      "87.6",
      "85.5"
    ],
    "correct": 3,
    "answer": "85.5",
    "solution": "Required distance = LCM(90, 95, 75)\n= 2 × 3² × 5² × 19 = 8550 cm\n= 85.5 m",
    "exam": "GD Con - 12 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1370,
    "question": "Evaluate: 16 + 9 ÷ 3 − 2 × 3",
    "options": [
      "12",
      "15",
      "16",
      "13"
    ],
    "correct": 3,
    "answer": "13",
    "solution": "9 ÷ 3 = 3 and 2 × 3 = 6\n16 + 3 − 6 = 13",
    "exam": "GD Con - 12 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1371,
    "question": "The value of 68 − 6 × [4 + 4 × {12 − 4 (6 − 5) × 3} ÷ 15] is:",
    "options": [
      "54",
      "50",
      "47",
      "44"
    ],
    "correct": 3,
    "answer": "44",
    "solution": "(6 − 5) = 1, so {12 − 4 × 1 × 3} = 0\n[4 + 4 × 0 ÷ 15] = 4\n68 − 6 × 4 = 44",
    "exam": "GD Con - 12 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1372,
    "question": "When 8, 16, 18, 20 and 25 divide the least number x, the remainder in each case is 3, but x is divisible by 7. What is the value of x?",
    "options": [
      "7203",
      "7302",
      "7320",
      "7023"
    ],
    "correct": 0,
    "answer": "7203",
    "solution": "LCM(8, 16, 18, 20, 25) = 3600, so x = 3600k + 3\n3600 leaves remainder 2 on division by 7, so need 2k + 3 divisible by 7\nk = 2 works: x = 7203",
    "exam": "GD Con - 12 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 1373,
    "question": "The smallest number which when decreased by 3 is divisible by 15, 25 and 55, is:",
    "options": [
      "828",
      "825",
      "831",
      "822"
    ],
    "correct": 0,
    "answer": "828",
    "solution": "LCM(15, 25, 55) = 3 × 25 × 11 = 825\nRequired number = 825 + 3 = 828",
    "exam": "GD Con - 12 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1374,
    "question": "Find the value of [(27 × 5) × {3 ÷ 3 × (15 − 13)/2}]",
    "options": [
      "138",
      "135",
      "143",
      "149"
    ],
    "correct": 1,
    "answer": "135",
    "solution": "(15 − 13)/2 = 1\n3 ÷ 3 × 1 = 1\n135 × 1 = 135",
    "exam": "GD Con - 12 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1375,
    "question": "Find the value of [(17 × 9) × {6 ÷ 3 × (18 − 14)/2}]",
    "options": [
      "637",
      "612",
      "613",
      "631"
    ],
    "correct": 1,
    "answer": "612",
    "solution": "(18 − 14)/2 = 2\n6 ÷ 3 × 2 = 4\n153 × 4 = 612",
    "exam": "GD Con - 12 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1376,
    "question": "What is the greatest number that will divide 175 and 385 leaving the remainders 4 and 5, respectively?",
    "options": [
      "21",
      "20",
      "22",
      "19"
    ],
    "correct": 3,
    "answer": "19",
    "solution": "175 − 4 = 171 and 385 − 5 = 380\nHCF(171, 380) = 19",
    "exam": "GD Con - 12 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1377,
    "question": "Find the mean proportional between (4 + √5) and (12 − 2√20).",
    "options": [
      "√39",
      "2√(7 − √5)",
      "√(7 − √5)",
      "2√(7 + √5)"
    ],
    "correct": 1,
    "answer": "2√(7 − √5)",
    "solution": "12 − 2√20 = 12 − 4√5\n(4 + √5)(12 − 4√5) = 48 − 16√5 + 12√5 − 20 = 28 − 4√5\nMean proportional = √(4(7 − √5)) = 2√(7 − √5)",
    "exam": "GD Con - 12 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1378,
    "question": "What is the smallest number which is when increased by 5 is divisible by 18, 30, 36 and 24?",
    "options": [
      "355",
      "365",
      "350",
      "360"
    ],
    "correct": 0,
    "answer": "355",
    "solution": "LCM(18, 30, 36, 24) = 360\nRequired number = 360 − 5 = 355",
    "exam": "GD Con - 12 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1379,
    "question": "Evaluate: (−9) − (−60) ÷ (−15) + (−3) × 9",
    "options": [
      "−43",
      "−42",
      "−40",
      "−39"
    ],
    "correct": 2,
    "answer": "−40",
    "solution": "(−60) ÷ (−15) = 4; (−3) × 9 = −27\n−9 − 4 − 27 = −40",
    "exam": "GD Con - 12 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1380,
    "question": "The value of 40 − 3 × [10 + 6 × {20 − 10 (6 − 5) × 2} ÷ 47] is:",
    "options": [
      "7",
      "5",
      "1",
      "10"
    ],
    "correct": 3,
    "answer": "10",
    "solution": "{20 − 10 × 1 × 2} = 0\n[10 + 6 × 0 ÷ 47] = 10\n40 − 3 × 10 = 10",
    "exam": "GD Con - 12 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1381,
    "question": "The greatest number, which divides 2248 and 1761 to leave 3 and 1 respectively as remainders, is:",
    "options": [
      "14",
      "5",
      "19",
      "24"
    ],
    "correct": 1,
    "answer": "5",
    "solution": "Required number = HCF(2248 − 3, 1761 − 1) = HCF(2245, 1760)\n2245 = 5 × 449 and 1760 = 5 × 352\n449 is prime and does not divide 352, so HCF = 5",
    "exam": "GD Con - 13 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1382,
    "question": "When 12, 15, 18, 20 and 25 divide the least number x, the remainder in each case was 3 but x was divisible by 7. What is the value of x?",
    "options": [
      "390",
      "930",
      "903",
      "309"
    ],
    "correct": 2,
    "answer": "903",
    "solution": "LCM(12, 15, 18, 20, 25) = 900\nx = 900k + 3 must be divisible by 7\nk = 1 gives 903 = 7 × 129\nx = 903",
    "exam": "GD Con - 13 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 1383,
    "question": "Find the value of [(22 × 6) × {4 ÷ 4 × (19 − 12)/7}]",
    "options": [
      "116",
      "150",
      "132",
      "117"
    ],
    "correct": 2,
    "answer": "132",
    "solution": "(19 − 12)/7 = 1\n4 ÷ 4 × 1 = 1\n(22 × 6) × 1 = 132",
    "exam": "GD Con - 13 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1384,
    "question": "The LCM of two numbers is 126 times their HCF. If their HCF is 7 and the difference between the two numbers is five times the HCF, then the sum of the two numbers is:",
    "options": [
      "611",
      "218",
      "161",
      "116"
    ],
    "correct": 2,
    "answer": "161",
    "solution": "Let numbers be 7a and 7b with a, b co-prime.\nab = 126 and a − b = 5 → a = 14, b = 9\nNumbers: 98 and 63\nSum = 161",
    "exam": "GD Con - 13 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 1385,
    "question": "Four people move along the circumference of a park. They complete one round in 6 minutes, 8 minutes, 10 minutes and 14 minutes, respectively. Since they started together, after how many hours will they meet again at the starting position?",
    "options": [
      "18",
      "15",
      "12",
      "14"
    ],
    "correct": 3,
    "answer": "14",
    "solution": "They meet after LCM(6, 8, 10, 14) minutes.\nLCM = 2³ × 3 × 5 × 7 = 840 minutes\n840 ÷ 60 = 14 hours",
    "exam": "GD Con - 13 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1386,
    "question": "The greatest number, which divides 1163 and 2214 to leave 15 and 82 respectively as remainders, is:",
    "options": [
      "173",
      "169",
      "159",
      "164"
    ],
    "correct": 3,
    "answer": "164",
    "solution": "Required number = HCF(1163 − 15, 2214 − 82) = HCF(1148, 2132)\n2132 − 1148 = 984; 1148 − 984 = 164; 984 = 6 × 164\nHCF = 164 (greater than both remainders)",
    "exam": "GD Con - 13 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1387,
    "question": "The smallest natural number which is divisible by 5, 10, 49 and 28 is:",
    "options": [
      "980",
      "1040",
      "900",
      "1006"
    ],
    "correct": 0,
    "answer": "980",
    "solution": "Required number = LCM(5, 10, 49, 28)\n= 2² × 5 × 7² = 980",
    "exam": "GD Con - 13 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1388,
    "question": "The LCM of two numbers is 126 times their HCF. If their HCF is 7 and the difference between the two numbers is five times the HCF, then the product of the two numbers is:",
    "options": [
      "1476",
      "6174",
      "7164",
      "6471"
    ],
    "correct": 1,
    "answer": "6174",
    "solution": "Let numbers be 7a and 7b with a, b co-prime.\nab = 126 and a − b = 5 → a = 14, b = 9\nNumbers: 98 and 63\nProduct = 98 × 63 = 6174",
    "exam": "GD Con - 13 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1389,
    "question": "Find the value of [(23 × 12) × {6 ÷ 2 × (18 − 12)/2}]",
    "options": [
      "2465",
      "2487",
      "2484",
      "2489"
    ],
    "correct": 2,
    "answer": "2484",
    "solution": "(18 − 12)/2 = 3\n6 ÷ 2 × 3 = 9\n(23 × 12) × 9 = 276 × 9 = 2484",
    "exam": "GD Con - 13 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1390,
    "question": "Evaluate: 16 + 9 ÷ 3 − 2 × 4",
    "options": [
      "11",
      "14",
      "10",
      "13"
    ],
    "correct": 0,
    "answer": "11",
    "solution": "9 ÷ 3 = 3 and 2 × 4 = 8\n16 + 3 − 8 = 11",
    "exam": "GD Con - 13 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1391,
    "question": "When 12, 15, 18, 20 and 25 divide the least number x, the remainder in each case was 5 but x was divisible by 7. What is the value of x?",
    "options": [
      "3065",
      "3605",
      "3506",
      "3560"
    ],
    "correct": 1,
    "answer": "3605",
    "solution": "LCM(12, 15, 18, 20, 25) = 900\nx = 900k + 5; 900 leaves 4 on division by 7, so 4k + 5 must be a multiple of 7\nk = 4 works: x = 3605 = 7 × 515",
    "exam": "GD Con - 13 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1392,
    "question": "The LCM of 16, 21, 364 and 156 is:",
    "options": [
      "4455",
      "4368",
      "4322",
      "4425"
    ],
    "correct": 1,
    "answer": "4368",
    "solution": "16 = 2⁴, 21 = 3 × 7, 364 = 2² × 7 × 13, 156 = 2² × 3 × 13\nLCM = 2⁴ × 3 × 7 × 13 = 4368",
    "exam": "GD Con - 13 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1393,
    "question": "Evaluate: (−9) − (−60) ÷ (−12) + (−3) × 8",
    "options": [
      "−38",
      "−37",
      "−41",
      "−40"
    ],
    "correct": 0,
    "answer": "−38",
    "solution": "(−60) ÷ (−12) = 5 and (−3) × 8 = −24\n−9 − 5 − 24 = −38",
    "exam": "GD Con - 17 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1394,
    "question": "The LCM of 18, 72, 184 and 144 is:",
    "options": [
      "3388",
      "3351",
      "3312",
      "3220"
    ],
    "correct": 2,
    "answer": "3312",
    "solution": "18 = 2 × 3², 72 = 2³ × 3², 184 = 2³ × 23, 144 = 2⁴ × 3²\nLCM = 2⁴ × 3² × 23 = 3312",
    "exam": "GD Con - 17 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1395,
    "question": "Evaluate: 16 + 10 ÷ 5 − 3 × 3",
    "options": [
      "8",
      "9",
      "11",
      "12"
    ],
    "correct": 1,
    "answer": "9",
    "solution": "10 ÷ 5 = 2 and 3 × 3 = 9\n16 + 2 − 9 = 9",
    "exam": "GD Con - 17 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1396,
    "question": "Find the value of [(60 ÷ 5) × {56/4 + 14/3 × (9 − 6)}]",
    "options": [
      "347",
      "336",
      "349",
      "325"
    ],
    "correct": 1,
    "answer": "336",
    "solution": "14/3 × 3 = 14 and 56/4 = 14\nBrace = 14 + 14 = 28\n12 × 28 = 336",
    "exam": "GD Con - 17 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1397,
    "question": "LCM and HCF of two numbers are 140 and 5 respectively. If one of the numbers is 35, then find the other number.",
    "options": [
      "23",
      "19",
      "22",
      "20"
    ],
    "correct": 3,
    "answer": "20",
    "solution": "Product of numbers = LCM × HCF = 140 × 5 = 700\nOther number = 700 ÷ 35 = 20",
    "exam": "GD Con - 17 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1398,
    "question": "Find the value of [(29 × 13) × {3 ÷ 3 × (18 − 14)/4}]",
    "options": [
      "380",
      "377",
      "364",
      "391"
    ],
    "correct": 1,
    "answer": "377",
    "solution": "(18 − 14)/4 = 1, and 3 ÷ 3 × 1 = 1\n29 × 13 × 1 = 377",
    "exam": "GD Con - 17 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1399,
    "question": "Evaluate: 16 + 12 ÷ 3 − 3 × 3",
    "options": [
      "14",
      "10",
      "11",
      "13"
    ],
    "correct": 2,
    "answer": "11",
    "solution": "12 ÷ 3 = 4 and 3 × 3 = 9\n16 + 4 − 9 = 11",
    "exam": "GD Con - 17 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1400,
    "question": "The value of 69 − 4 × [4 + 3 × {20 − 5(7 − 5) × 2} ÷ 29] is:",
    "options": [
      "54",
      "45",
      "46",
      "53"
    ],
    "correct": 3,
    "answer": "53",
    "solution": "7 − 5 = 2, so 5 × 2 × 2 = 20 and the brace = 20 − 20 = 0\nBracket = 4 + 3 × 0 ÷ 29 = 4\n69 − 4 × 4 = 53",
    "exam": "GD Con - 17 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1401,
    "question": "Find the value of [(90 ÷ 5) × {78/6 + 12/1 × (8 − 7)}]",
    "options": [
      "450",
      "462",
      "463",
      "458"
    ],
    "correct": 0,
    "answer": "450",
    "solution": "78/6 = 13 and 12 × 1 = 12, so the brace = 25\n90 ÷ 5 = 18\n18 × 25 = 450",
    "exam": "GD Con - 17 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1402,
    "question": "When the numbers 8651, 8018 and 7807 were divided by the greatest number x, then the remainder in each case was the same. The value of x is:",
    "options": [
      "119",
      "132",
      "207",
      "211"
    ],
    "correct": 3,
    "answer": "211",
    "solution": "x is the HCF of the differences\n8651 − 8018 = 633 = 3 × 211, 8018 − 7807 = 211\nx = 211",
    "exam": "GD Con - 17 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1403,
    "question": "When the numbers 7807, 8022 and 8667 were divided by the greatest number x, then the remainder in each case was the same. The sum of the digits of x is:",
    "options": [
      "8",
      "9",
      "6",
      "7"
    ],
    "correct": 0,
    "answer": "8",
    "solution": "Differences: 8022 − 7807 = 215, 8667 − 8022 = 645 = 3 × 215\nx = HCF = 215\nSum of digits = 2 + 1 + 5 = 8",
    "exam": "GD Con - 17 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1404,
    "question": "Find the value of [(25 × 13) × {2 ÷ 2 × (16 − 13)/3}]",
    "options": [
      "344",
      "313",
      "325",
      "312"
    ],
    "correct": 2,
    "answer": "325",
    "solution": "(16 − 13)/3 = 1 and 2 ÷ 2 × 1 = 1\n25 × 13 × 1 = 325",
    "exam": "GD Con - 17 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1405,
    "question": "The LCM of 16, 45, 135 and 144 is:",
    "options": [
      "2132",
      "2080",
      "2160",
      "2191"
    ],
    "correct": 2,
    "answer": "2160",
    "solution": "16 = 2⁴, 45 = 3²×5, 135 = 3³×5, 144 = 2⁴×3²\nLCM = 2⁴ × 3³ × 5 = 2160",
    "exam": "GD Con - 18 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1406,
    "question": "Four runners started running simultaneously from a point on a circular track. They took 280 seconds, 350 seconds, 420 seconds and 560 seconds, respectively, to complete one round. After how much time (in seconds) do they meet at the starting point for the first time?",
    "options": [
      "5200",
      "3600",
      "2400",
      "8400"
    ],
    "correct": 3,
    "answer": "8400",
    "solution": "280 = 2³×5×7, 350 = 2×5²×7, 420 = 2²×3×5×7, 560 = 2⁴×5×7\nLCM = 2⁴ × 3 × 5² × 7 = 8400 s",
    "exam": "GD Con - 18 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1407,
    "question": "LCM and HCF of two numbers are 54 and 9 respectively. If one of the numbers is 18, then find the other number.",
    "options": [
      "30",
      "24",
      "27",
      "25"
    ],
    "correct": 2,
    "answer": "27",
    "solution": "Product of numbers = LCM × HCF = 54 × 9 = 486\nOther number = 486 ÷ 18 = 27",
    "exam": "GD Con - 18 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1408,
    "question": "Evaluate: (−9) − (−60) ÷ (−12) + (−4) × 9",
    "options": [
      "−49",
      "−52",
      "−50",
      "−53"
    ],
    "correct": 2,
    "answer": "−50",
    "solution": "(−60) ÷ (−12) = 5; (−4) × 9 = −36\n−9 − 5 − 36 = −50",
    "exam": "GD Con - 18 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1409,
    "question": "Find the value of [(17 × 10) × {8 ÷ 8 × (19 − 12)/7}]",
    "options": [
      "150",
      "181",
      "152",
      "170"
    ],
    "correct": 3,
    "answer": "170",
    "solution": "(19 − 12)/7 = 1\n8 ÷ 8 × 1 = 1\n170 × 1 = 170",
    "exam": "GD Con - 18 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1410,
    "question": "The LCM of 36, 30, 114 and 380 is:",
    "options": [
      "3440",
      "3420",
      "3475",
      "3456"
    ],
    "correct": 1,
    "answer": "3420",
    "solution": "36 = 2²×3², 30 = 2×3×5, 114 = 2×3×19, 380 = 2²×5×19\nLCM = 2² × 3² × 5 × 19 = 3420",
    "exam": "GD Con - 18 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1411,
    "question": "Evaluate: 16 + 12 ÷ 3 − 2 × 3",
    "options": [
      "17",
      "13",
      "16",
      "14"
    ],
    "correct": 3,
    "answer": "14",
    "solution": "12 ÷ 3 = 4, 2 × 3 = 6\n16 + 4 − 6 = 14",
    "exam": "GD Con - 18 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1412,
    "question": "The LCM of 51, 18, 432 and 144 is:",
    "options": [
      "7344",
      "7276",
      "7320",
      "7294"
    ],
    "correct": 0,
    "answer": "7344",
    "solution": "51 = 3×17, 18 = 2×3², 432 = 2⁴×3³, 144 = 2⁴×3²\nLCM = 2⁴ × 3³ × 17 = 7344",
    "exam": "GD Con - 18 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1413,
    "question": "Evaluate: (−9) − (−60) ÷ (−15) + (−2) × 8",
    "options": [
      "−28",
      "−31",
      "−32",
      "−29"
    ],
    "correct": 3,
    "answer": "−29",
    "solution": "(−60) ÷ (−15) = 4; (−2) × 8 = −16\n−9 − 4 − 16 = −29",
    "exam": "GD Con - 18 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1414,
    "question": "LCM and HCF of two numbers are 198 and 9 respectively. If one of the numbers is 99, then find the other number.",
    "options": [
      "16",
      "20",
      "18",
      "17"
    ],
    "correct": 2,
    "answer": "18",
    "solution": "Other number = LCM × HCF ÷ 99\n= 198 × 9 ÷ 99 = 18",
    "exam": "GD Con - 18 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1415,
    "question": "The smallest natural number which is divisible by 12, 28, 36 and 27 is:",
    "options": [
      "822",
      "688",
      "756",
      "691"
    ],
    "correct": 2,
    "answer": "756",
    "solution": "12 = 2²×3, 28 = 2²×7, 36 = 2²×3², 27 = 3³\nLCM = 2² × 3³ × 7 = 756",
    "exam": "GD Con - 18 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1416,
    "question": "Find the value of [(90 ÷ 3) × {63/7 + 28/3 × (8 − 5)}]",
    "options": [
      "1127",
      "1102",
      "1091",
      "1110"
    ],
    "correct": 3,
    "answer": "1110",
    "solution": "90 ÷ 3 = 30\n63/7 = 9; 28/3 × 3 = 28\n30 × (9 + 28) = 30 × 37 = 1110",
    "exam": "GD Con - 18 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1417,
    "question": "Two numbers are in the ratio 1 : 3. If the product of their HCF and LCM is 1200, then the numbers are ______ and ______.",
    "options": [
      "20, 60",
      "30, 90",
      "15, 45",
      "10, 30"
    ],
    "correct": 0,
    "answer": "20, 60",
    "solution": "HCF × LCM = product of numbers\nx × 3x = 1200 → x² = 400 → x = 20\nNumbers: 20 and 60",
    "exam": "GD Con - 18 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1418,
    "question": "79 + 88 − 54 + (43 + 12) × 2 − 89 = ?",
    "options": [
      "128",
      "130",
      "132",
      "134"
    ],
    "correct": 3,
    "answer": "134",
    "solution": "(43 + 12) × 2 = 110\n79 + 88 − 54 + 110 − 89 = 134",
    "exam": "GD Con - 18 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1419,
    "question": "68 + (14 × 2) − 22 + 33 ÷ 3 − 19 + 28 = ?",
    "options": [
      "94",
      "96",
      "102",
      "104"
    ],
    "correct": 0,
    "answer": "94",
    "solution": "14 × 2 = 28 and 33 ÷ 3 = 11\n68 + 28 − 22 + 11 − 19 + 28 = 94",
    "exam": "GD Con - 18 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1420,
    "question": "∛2.197 × √1.21 = ?",
    "options": [
      "1.43",
      "1.54",
      "1.71",
      "1.66"
    ],
    "correct": 0,
    "answer": "1.43",
    "solution": "∛2.197 = 1.3 (since 13³ = 2197)\n√1.21 = 1.1\n1.3 × 1.1 = 1.43",
    "exam": "GD Con - 18 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1421,
    "question": "If x = √225 ÷ √25 + √81, then what is the value of 2x?",
    "options": [
      "18",
      "20",
      "22",
      "24"
    ],
    "correct": 3,
    "answer": "24",
    "solution": "x = 15 ÷ 5 + 9 = 12\n2x = 24",
    "exam": "GD Con - 18 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1422,
    "question": "Which of the following numbers is not divisible by either 3 or 11?",
    "options": [
      "10019",
      "9999",
      "10032",
      "9042"
    ],
    "correct": 0,
    "answer": "10019",
    "solution": "9999, 10032 and 9042 have digit sums 36, 6 and 15, so all are divisible by 3\n10019: digit sum 11, not divisible by 3\nAlternate sum 1 − 0 + 0 − 1 + 9 = 9, not divisible by 11\nSo 10019 is divisible by neither",
    "exam": "GD Con - 18 May 2026 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1423,
    "question": "36P2 is divisible by 6. What is the value of P?",
    "options": [
      "0",
      "5",
      "7",
      "2"
    ],
    "correct": 2,
    "answer": "7",
    "solution": "It ends in 2, so it is even\nDigit sum 3 + 6 + P + 2 = 11 + P must be divisible by 3\nP = 1, 4 or 7; from the options P = 7",
    "exam": "GD Con - 18 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1424,
    "question": "√(√400 + √25) = ?",
    "options": [
      "5",
      "7",
      "6",
      "9"
    ],
    "correct": 0,
    "answer": "5",
    "solution": "√400 = 20 and √25 = 5\n√(20 + 5) = √25 = 5",
    "exam": "GD Con - 18 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1425,
    "question": "B = 700 − A. When B is divided by 3, 4 and 5, the remainder in each case is 1. What is the value of A?",
    "options": [
      "35",
      "37",
      "41",
      "39"
    ],
    "correct": 3,
    "answer": "39",
    "solution": "B = LCM(3, 4, 5) × k + 1 = 60k + 1\nLargest such value below 700 is 661\nA = 700 − 661 = 39 (the only option that fits)",
    "exam": "GD Con - 18 May 2026 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1426,
    "question": "156 chips and 234 toffees are to be distributed among the maximum number of children. Each child gets an equal number of chips. Each child gets an equal number of toffees. How many chips does each child get?",
    "options": [
      "2",
      "3",
      "6",
      "4"
    ],
    "correct": 0,
    "answer": "2",
    "solution": "Maximum number of children = HCF(156, 234) = 78\nChips per child = 156 ÷ 78 = 2",
    "exam": "GD Con - 18 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1427,
    "question": "Evaluate: 16 + 12 ÷ 3 − 3 × 4",
    "options": [
      "10",
      "11",
      "7",
      "8"
    ],
    "correct": 3,
    "answer": "8",
    "solution": "12 ÷ 3 = 4 and 3 × 4 = 12\n16 + 4 − 12 = 8",
    "exam": "GD Con - 19 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1428,
    "question": "Find the value of [(19 × 8) × {7 ÷ 7 × (16 − 12)/4}]",
    "options": [
      "146",
      "170",
      "152",
      "155"
    ],
    "correct": 2,
    "answer": "152",
    "solution": "(16 − 12)/4 = 1 and 7 ÷ 7 × 1 = 1\n19 × 8 × 1 = 152",
    "exam": "GD Con - 19 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1429,
    "question": "The value of 50 − 7 × [2 + 5 × {16 − 2(6 − 5) × 8} ÷ 31] is:",
    "options": [
      "36",
      "40",
      "35",
      "34"
    ],
    "correct": 0,
    "answer": "36",
    "solution": "6 − 5 = 1, so 2 × 1 × 8 = 16 and the brace = 16 − 16 = 0\nBracket = 2 + 5 × 0 ÷ 31 = 2\n50 − 7 × 2 = 36",
    "exam": "GD Con - 19 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 1430,
    "question": "Evaluate: 16 + 12 ÷ 4 − 3 × 4",
    "options": [
      "9",
      "10",
      "7",
      "6"
    ],
    "correct": 2,
    "answer": "7",
    "solution": "12 ÷ 4 = 3 and 3 × 4 = 12\n16 + 3 − 12 = 7",
    "exam": "GD Con - 19 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1431,
    "question": "The smallest natural number which is divisible by 48, 72, 16 and 15 is:",
    "options": [
      "751",
      "720",
      "710",
      "784"
    ],
    "correct": 1,
    "answer": "720",
    "solution": "48 = 2⁴ × 3, 72 = 2³ × 3², 16 = 2⁴, 15 = 3 × 5\nLCM = 2⁴ × 3² × 5 = 720",
    "exam": "GD Con - 19 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1432,
    "question": "The LCM of 21, 24, 104 and 312 is:",
    "options": [
      "2184",
      "2253",
      "2229",
      "2149"
    ],
    "correct": 0,
    "answer": "2184",
    "solution": "21 = 3 × 7, 24 = 2³ × 3, 104 = 2³ × 13, 312 = 2³ × 3 × 13\nLCM = 2³ × 3 × 7 × 13 = 2184",
    "exam": "GD Con - 19 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1433,
    "question": "Evaluate: (−9) − (−60) ÷ (−15) + (−2) × 7",
    "options": [
      "−27",
      "−29",
      "−30",
      "−26"
    ],
    "correct": 0,
    "answer": "−27",
    "solution": "(−60) ÷ (−15) = 4 and (−2) × 7 = −14\n−9 − 4 − 14 = −27",
    "exam": "GD Con - 19 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1434,
    "question": "Evaluate: 16 + 9 ÷ 3 − 3 × 3",
    "options": [
      "13",
      "10",
      "9",
      "12"
    ],
    "correct": 1,
    "answer": "10",
    "solution": "9 ÷ 3 = 3 and 3 × 3 = 9\n16 + 3 − 9 = 10",
    "exam": "GD Con - 19 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1435,
    "question": "Evaluate: (−9) − (−60) ÷ (−15) + (−4) × 9",
    "options": [
      "−49",
      "−51",
      "−48",
      "−52"
    ],
    "correct": 0,
    "answer": "−49",
    "solution": "(−60) ÷ (−15) = 4 and (−4) × 9 = −36\n−9 − 4 − 36 = −49",
    "exam": "GD Con - 19 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1436,
    "question": "The greatest number, which divides 2340 and 1551 to leave 40 and 33 respectively as remainders, is:",
    "options": [
      "48",
      "28",
      "56",
      "46"
    ],
    "correct": 3,
    "answer": "46",
    "solution": "2340 − 40 = 2300 and 1551 − 33 = 1518\n2300 = 2² × 5² × 23, 1518 = 2 × 3 × 11 × 23\nHCF = 2 × 23 = 46",
    "exam": "GD Con - 19 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1437,
    "question": "Evaluate: (−9) − (−60) ÷ (−15) + (−4) × 7",
    "options": [
      "−43",
      "−44",
      "−41",
      "−40"
    ],
    "correct": 2,
    "answer": "−41",
    "solution": "(−60) ÷ (−15) = 4 and (−4) × 7 = −28\n−9 − 4 − 28 = −41",
    "exam": "GD Con - 19 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1438,
    "question": "Find the value of [(49 ÷ 7) × {57/3 + 19/7 × (9 − 2)}]",
    "options": [
      "259",
      "266",
      "276",
      "270"
    ],
    "correct": 1,
    "answer": "266",
    "solution": "19/7 × 7 = 19 and 57/3 = 19\nBrace = 19 + 19 = 38\n7 × 38 = 266",
    "exam": "GD Con - 19 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1439,
    "question": "62 + 83 − 38 + (36 + 14) × 2 − 89 = ?",
    "options": [
      "138",
      "116",
      "118",
      "120"
    ],
    "correct": 2,
    "answer": "118",
    "solution": "(36 + 14) × 2 = 100\n62 + 83 − 38 + 100 − 89 = 118",
    "exam": "GD Con - 19 May 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1440,
    "question": "45 + 62 ÷ 2 − 16 + (27 × 2) + 38 − 21 = ?",
    "options": [
      "128",
      "130",
      "131",
      "134"
    ],
    "correct": 2,
    "answer": "131",
    "solution": "62 ÷ 2 = 31 and 27 × 2 = 54\n45 + 31 − 16 + 54 + 38 − 21 = 131",
    "exam": "GD Con - 19 May 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1441,
    "question": "∛0.027 + √0.49 + ∛0.064 − ∛0.216 = ?",
    "options": [
      "0.95",
      "0.8",
      "0.7",
      "0.85"
    ],
    "correct": 1,
    "answer": "0.8",
    "solution": "∛0.027 = 0.3, √0.49 = 0.7, ∛0.064 = 0.4, ∛0.216 = 0.6\n0.3 + 0.7 + 0.4 − 0.6 = 0.8",
    "exam": "GD Con - 19 May 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1442,
    "question": "If √306.25 = 17.5, then what is the value of √0.000000030625?",
    "options": [
      "1.75",
      "0.175",
      "0.00175",
      "0.000175"
    ],
    "correct": 3,
    "answer": "0.000175",
    "solution": "0.000000030625 = 306.25 × 10^−10\nSquare root = 17.5 × 10^−5 = 0.000175",
    "exam": "GD Con - 19 May 2026 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1443,
    "question": "√(0.16/0.0004) × √(0.25/0.49) = ?",
    "options": [
      "100/7",
      "90/7",
      "100/49",
      "20/7"
    ],
    "correct": 0,
    "answer": "100/7",
    "solution": "0.16/0.0004 = 400, √400 = 20\n√(0.25/0.49) = 0.5/0.7 = 5/7\n20 × 5/7 = 100/7",
    "exam": "GD Con - 19 May 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1444,
    "question": "Which of the following numbers is divisible by neither 4 nor 9?",
    "options": [
      "10263",
      "10260",
      "10116",
      "10296"
    ],
    "correct": 0,
    "answer": "10263",
    "solution": "10260, 10116 and 10296 end in 60, 16 and 96, all divisible by 4.\n10263 is odd, so not divisible by 4; its digit sum 12 is not divisible by 9.\nSo 10263 is divisible by neither.",
    "exam": "GD Con - 19 May 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1445,
    "question": "A is the smallest 3-digit number which is divisible by both 12 and 15. B is the largest 3-digit number which is divisible by both 12 and 15. What is the value of B − A?",
    "options": [
      "780",
      "840",
      "900",
      "960"
    ],
    "correct": 1,
    "answer": "840",
    "solution": "LCM of 12 and 15 = 60\nA = 120 and B = 960\nB − A = 840",
    "exam": "GD Con - 19 May 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1446,
    "question": "There are 3 classes A, B and C with 36, 60 and 72 students respectively. Each class is to be divided into groups. Every group must have the same number of students, each group must have students from only one class, and every student is part of exactly 1 group. What is the maximum number of students each group can have?",
    "options": [
      "6",
      "12",
      "18",
      "24"
    ],
    "correct": 1,
    "answer": "12",
    "solution": "Group size must divide 36, 60 and 72.\nHCF(36, 60, 72) = 12",
    "exam": "GD Con - 19 May 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1447,
    "question": "84 − 56 + 39 × 2 − (31 + 16) = ?",
    "options": [
      "59",
      "63",
      "61",
      "65"
    ],
    "correct": 0,
    "answer": "59",
    "solution": "39 × 2 = 78 and 31 + 16 = 47\n84 − 56 + 78 − 47 = 59",
    "exam": "GD Con - 19 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1448,
    "question": "93 − 28 + 19 + (42 ÷ 2) + 33 − 17 + 26 = ?",
    "options": [
      "149",
      "151",
      "153",
      "147"
    ],
    "correct": 3,
    "answer": "147",
    "solution": "42 ÷ 2 = 21\n93 − 28 + 19 + 21 + 33 − 17 + 26 = 147",
    "exam": "GD Con - 19 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1449,
    "question": "Which of the following is the smallest?",
    "options": [
      "13/16",
      "11/14",
      "15/18",
      "8/11"
    ],
    "correct": 3,
    "answer": "8/11",
    "solution": "13/16 = 0.8125, 11/14 ≈ 0.786, 15/18 ≈ 0.833, 8/11 ≈ 0.727\nSmallest is 8/11.",
    "exam": "GD Con - 19 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1450,
    "question": "The difference between the squares of two consecutive odd numbers is 80. What is the sum of the two numbers?",
    "options": [
      "36",
      "38",
      "40",
      "44"
    ],
    "correct": 2,
    "answer": "40",
    "solution": "(a + b)(a − b) = 80 with a − b = 2\na + b = 80 ÷ 2 = 40",
    "exam": "GD Con - 19 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1451,
    "question": "How many prime numbers are there between 70 and 80?",
    "options": [
      "3",
      "4",
      "5",
      "2"
    ],
    "correct": 0,
    "answer": "3",
    "solution": "Primes between 70 and 80: 71, 73, 79\nCount = 3",
    "exam": "GD Con - 19 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1452,
    "question": "1 + 4 + 7 + 10 + ...... + 100 = ?",
    "options": [
      "1770",
      "1717",
      "1777",
      "1177"
    ],
    "correct": 1,
    "answer": "1717",
    "solution": "AP with a = 1, d = 3: n = (100 − 1)/3 + 1 = 34\nSum = 34/2 × (1 + 100) = 17 × 101 = 1717",
    "exam": "GD Con - 19 May 2026 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1453,
    "question": "2 + 4 + 6 + 8 + ...... + 496 = ?",
    "options": [
      "61752",
      "61652",
      "61052",
      "66752"
    ],
    "correct": 0,
    "answer": "61752",
    "solution": "Number of terms = 496 ÷ 2 = 248\nSum of first n even numbers = n(n + 1)\n= 248 × 249 = 61752",
    "exam": "GD Con - 19 May 2026 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1454,
    "question": "The LCM of 42, 36, 312 and 126 is:",
    "options": [
      "6587",
      "6616",
      "6520",
      "6552"
    ],
    "correct": 3,
    "answer": "6552",
    "solution": "42 = 2 × 3 × 7, 36 = 2² × 3², 312 = 2³ × 3 × 13, 126 = 2 × 3² × 7\nLCM = 2³ × 3² × 7 × 13\n= 8 × 9 × 91 = 6552",
    "exam": "GD Con - 20 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1455,
    "question": "What is the highest number between 5000 and 5500, which when divided by 12, 16 and 24, would leave a remainder 9?",
    "options": [
      "5184",
      "5148",
      "5814",
      "5481"
    ],
    "correct": 3,
    "answer": "5481",
    "solution": "LCM of 12, 16, 24 = 48\nLargest multiple of 48 below 5500: 48 × 114 = 5472\nRequired number = 5472 + 9 = 5481",
    "exam": "GD Con - 20 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 1456,
    "question": "Evaluate: 32 ÷ 8 × 3 − 3 × 4",
    "options": [
      "0",
      "2",
      "3",
      "−1"
    ],
    "correct": 0,
    "answer": "0",
    "solution": "32 ÷ 8 = 4, then 4 × 3 = 12\n3 × 4 = 12\n12 − 12 = 0",
    "exam": "GD Con - 20 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1457,
    "question": "The LCM of 40, 20, 195 and 160 is:",
    "options": [
      "6169",
      "6319",
      "6240",
      "6219"
    ],
    "correct": 2,
    "answer": "6240",
    "solution": "40 = 2³ × 5, 20 = 2² × 5, 195 = 3 × 5 × 13, 160 = 2⁵ × 5\nLCM = 2⁵ × 3 × 5 × 13 = 6240",
    "exam": "GD Con - 20 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1458,
    "question": "Evaluate: (−9) − (−60) ÷ (−12) + (−3) × 6",
    "options": [
      "−35",
      "−34",
      "−32",
      "−31"
    ],
    "correct": 2,
    "answer": "−32",
    "solution": "(−60) ÷ (−12) = 5\n(−3) × 6 = −18\n−9 − 5 − 18 = −32",
    "exam": "GD Con - 20 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1459,
    "question": "The LCM of 46, 68, 136 and 138 is:",
    "options": [
      "9329",
      "9455",
      "9384",
      "9406"
    ],
    "correct": 2,
    "answer": "9384",
    "solution": "46 = 2 × 23, 68 = 2² × 17, 136 = 2³ × 17, 138 = 2 × 3 × 23\nLCM = 2³ × 3 × 17 × 23\n= 24 × 391 = 9384",
    "exam": "GD Con - 20 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1460,
    "question": "LCM and HCF of two numbers are 198 and 33 respectively. If one of the numbers is 99, then find the other number.",
    "options": [
      "63",
      "67",
      "68",
      "66"
    ],
    "correct": 3,
    "answer": "66",
    "solution": "Product of numbers = LCM × HCF\nOther number = 198 × 33 ÷ 99 = 66",
    "exam": "GD Con - 20 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1461,
    "question": "Find the value of [(17 × 16) × {8 ÷ 8 × (18 − 11)/7}]",
    "options": [
      "272",
      "263",
      "255",
      "283"
    ],
    "correct": 0,
    "answer": "272",
    "solution": "(18 − 11)/7 = 1\n8 ÷ 8 × 1 = 1\n17 × 16 × 1 = 272",
    "exam": "GD Con - 20 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1462,
    "question": "There are four equilateral triangles with sides 95 cm, 76 cm, 57 cm and 152 cm. What maximum size scale (in cm) can measure all of them exactly?",
    "options": [
      "31",
      "27",
      "19",
      "11"
    ],
    "correct": 2,
    "answer": "19",
    "solution": "Required length = HCF of 95, 76, 57, 152\n95 = 5 × 19, 76 = 4 × 19, 57 = 3 × 19, 152 = 8 × 19\nHCF = 19 cm",
    "exam": "GD Con - 20 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1463,
    "question": "Evaluate: (−9) − (−60) ÷ (−15) + (−3) × 8",
    "options": [
      "−39",
      "−36",
      "−40",
      "−37"
    ],
    "correct": 3,
    "answer": "−37",
    "solution": "(−60) ÷ (−15) = 4\n(−3) × 8 = −24\n−9 − 4 − 24 = −37",
    "exam": "GD Con - 20 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1464,
    "question": "The value of 36 − 10 × [3 + 8 × {18 − 6(6 − 5) × 3} ÷ 36] is:",
    "options": [
      "14",
      "4",
      "2",
      "6"
    ],
    "correct": 3,
    "answer": "6",
    "solution": "(6 − 5) = 1, so 6 × 1 × 3 = 18\n{18 − 18} = 0\n[3 + 8 × 0 ÷ 36] = 3\n36 − 10 × 3 = 6",
    "exam": "GD Con - 20 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1465,
    "question": "The LCM of 44, 32, 176 and 352 is:",
    "options": [
      "255",
      "269",
      "352",
      "379"
    ],
    "correct": 2,
    "answer": "352",
    "solution": "352 = 2⁵ × 11\n44, 32 and 176 all divide 352\nLCM = 352",
    "exam": "GD Con - 20 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1466,
    "question": "Evaluate: 16 + 12 ÷ 4 − 2 × 3",
    "options": [
      "15",
      "12",
      "13",
      "16"
    ],
    "correct": 2,
    "answer": "13",
    "solution": "12 ÷ 4 = 3 and 2 × 3 = 6\n16 + 3 − 6 = 13",
    "exam": "GD Con - 21 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1467,
    "question": "The value of 79 − 2 × [10 + 8 × {16 − 8 (6 − 5) × 2} ÷ 37] is:",
    "options": [
      "49",
      "59",
      "69",
      "63"
    ],
    "correct": 1,
    "answer": "59",
    "solution": "16 − 8 × 1 × 2 = 0\n10 + 8 × 0 ÷ 37 = 10\n79 − 2 × 10 = 59",
    "exam": "GD Con - 21 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1468,
    "question": "Find the value of [(16 ÷ 8) × {40/2 + 11/6 × (8 − 2)}]",
    "options": [
      "78",
      "62",
      "76",
      "68"
    ],
    "correct": 1,
    "answer": "62",
    "solution": "16 ÷ 8 = 2\n40/2 + 11/6 × 6 = 20 + 11 = 31\n2 × 31 = 62",
    "exam": "GD Con - 21 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1469,
    "question": "The greatest number that divides 210, 1245 and 2160 is:",
    "options": [
      "20",
      "15",
      "25",
      "10"
    ],
    "correct": 1,
    "answer": "15",
    "solution": "210 = 2 × 3 × 5 × 7, 1245 = 3 × 5 × 83, 2160 = 2⁴ × 3³ × 5\nCommon factors: 3 × 5 = 15",
    "exam": "GD Con - 21 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1470,
    "question": "Let x be the greatest number which, when divided by 31, 61 and 91, leaves the same remainder. The LCM of x and 48 is:",
    "options": [
      "360",
      "178",
      "240",
      "420"
    ],
    "correct": 2,
    "answer": "240",
    "solution": "x = HCF of differences (61 − 31, 91 − 61, 91 − 31) = HCF(30, 30, 60) = 30\nLCM(30, 48) = 240",
    "exam": "GD Con - 21 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1471,
    "question": "Find the value of [(26 × 14) × {9 ÷ 3 × (19 − 15)/2}]",
    "options": [
      "2184",
      "2165",
      "2197",
      "2188"
    ],
    "correct": 0,
    "answer": "2184",
    "solution": "26 × 14 = 364\n9 ÷ 3 × 4/2 = 3 × 2 = 6\n364 × 6 = 2184",
    "exam": "GD Con - 21 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1472,
    "question": "The value of 22 − 2 × [7 + 8 × {14 − 7 (6 − 5) × 2} ÷ 37] is:",
    "options": [
      "18",
      "8",
      "7",
      "2"
    ],
    "correct": 1,
    "answer": "8",
    "solution": "14 − 7 × 1 × 2 = 0\n7 + 8 × 0 ÷ 37 = 7\n22 − 2 × 7 = 8",
    "exam": "GD Con - 21 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1473,
    "question": "Evaluate: 16 + 8 ÷ 4 − 3 × 3",
    "options": [
      "8",
      "11",
      "12",
      "9"
    ],
    "correct": 3,
    "answer": "9",
    "solution": "8 ÷ 4 = 2 and 3 × 3 = 9\n16 + 2 − 9 = 9",
    "exam": "GD Con - 21 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1474,
    "question": "The LCM of 26, 34, 221 and 195 is:",
    "options": [
      "6627",
      "6590",
      "6532",
      "6630"
    ],
    "correct": 3,
    "answer": "6630",
    "solution": "26 = 2 × 13, 34 = 2 × 17, 221 = 13 × 17, 195 = 3 × 5 × 13\nLCM = 2 × 3 × 5 × 13 × 17 = 6630",
    "exam": "GD Con - 21 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1475,
    "question": "Find the value of [(87 ÷ 3) × {52/2 + 18/3 × (9 − 6)}]",
    "options": [
      "1281",
      "1269",
      "1276",
      "1291"
    ],
    "correct": 2,
    "answer": "1276",
    "solution": "87 ÷ 3 = 29\n52/2 + 6 × 3 = 26 + 18 = 44\n29 × 44 = 1276",
    "exam": "GD Con - 21 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1476,
    "question": "The LCM of two numbers is 105 and numbers are in ratio of 5 : 3, then the sum of the numbers is:",
    "options": [
      "65",
      "94",
      "49",
      "56"
    ],
    "correct": 3,
    "answer": "56",
    "solution": "Numbers = 5k and 3k, LCM = 15k = 105, so k = 7\nNumbers 35 and 21, sum = 56",
    "exam": "GD Con - 21 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1477,
    "question": "Evaluate: (−9) − (−60) ÷ (−12) + (−4) × 6",
    "options": [
      "−41",
      "−40",
      "−37",
      "−38"
    ],
    "correct": 3,
    "answer": "−38",
    "solution": "(−60) ÷ (−12) = 5 and (−4) × 6 = −24\n−9 − 5 − 24 = −38",
    "exam": "GD Con - 21 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1478,
    "question": "The value of 79 − 10 × [2 + 3 × {12 − 6 (6 − 5) × 2} ÷ 20] is:",
    "options": [
      "59",
      "63",
      "55",
      "57"
    ],
    "correct": 0,
    "answer": "59",
    "solution": "12 − 6 × 1 × 2 = 0\n2 + 3 × 0 ÷ 20 = 2\n79 − 10 × 2 = 59",
    "exam": "GD Con - 25 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1479,
    "question": "Evaluate: 2 − [3 − {6 − (6 − 4 + 6)}]",
    "options": [
      "2",
      "−3",
      "−6",
      "0"
    ],
    "correct": 1,
    "answer": "−3",
    "solution": "6 − 4 + 6 = 8\n6 − 8 = −2\n3 − (−2) = 5\n2 − 5 = −3",
    "exam": "GD Con - 25 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1480,
    "question": "Find the value of [(36 ÷ 9) × {56/8 + 14/1 × (6 − 5)}]",
    "options": [
      "84",
      "81",
      "78",
      "98"
    ],
    "correct": 0,
    "answer": "84",
    "solution": "36 ÷ 9 = 4\n56/8 + 14 × 1 = 7 + 14 = 21\n4 × 21 = 84",
    "exam": "GD Con - 25 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1481,
    "question": "Evaluate: 32 ÷ 8 × 4 − 2 × 3",
    "options": [
      "9",
      "12",
      "13",
      "10"
    ],
    "correct": 3,
    "answer": "10",
    "solution": "32 ÷ 8 × 4 = 4 × 4 = 16\n16 − 6 = 10",
    "exam": "GD Con - 25 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1482,
    "question": "Evaluate: (−9) − (−60) ÷ (−12) + (−4) × 7",
    "options": [
      "−41",
      "−45",
      "−42",
      "−44"
    ],
    "correct": 2,
    "answer": "−42",
    "solution": "(−60) ÷ (−12) = 5\n(−4) × 7 = −28\n−9 − 5 − 28 = −42",
    "exam": "GD Con - 25 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1483,
    "question": "The value of 66 − 2 × [10 + 2 × {18 − 2(7 − 4) × 3} ÷ 50] is:",
    "options": [
      "46",
      "42",
      "54",
      "41"
    ],
    "correct": 0,
    "answer": "46",
    "solution": "(7 − 4) = 3, so 2 × 3 × 3 = 18\n{18 − 18} = 0\n[10 + 2 × 0 ÷ 50] = 10\n66 − 2 × 10 = 46",
    "exam": "GD Con - 25 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1484,
    "question": "Evaluate: 32 ÷ 8 × 3 − 2 × 3",
    "options": [
      "6",
      "8",
      "9",
      "5"
    ],
    "correct": 0,
    "answer": "6",
    "solution": "32 ÷ 8 = 4, then 4 × 3 = 12\n2 × 3 = 6\n12 − 6 = 6",
    "exam": "GD Con - 25 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1485,
    "question": "The greatest number, which divides 711 and 1040 to leave 48 and 20 respectively as remainders, is:",
    "options": [
      "71",
      "32",
      "63",
      "51"
    ],
    "correct": 3,
    "answer": "51",
    "solution": "711 − 48 = 663 and 1040 − 20 = 1020\n663 = 3 × 13 × 17, 1020 = 2² × 3 × 5 × 17\nHCF = 3 × 17 = 51",
    "exam": "GD Con - 25 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1486,
    "question": "The largest four-digit number which when divided by 9, 18 and 23, leaves a remainder 5 in each case, is:",
    "options": [
      "9941",
      "9963",
      "9921",
      "9935"
    ],
    "correct": 0,
    "answer": "9941",
    "solution": "LCM of 9, 18, 23 = 414\nLargest 4-digit multiple of 414 = 414 × 24 = 9936\nRequired number = 9936 + 5 = 9941",
    "exam": "GD Con - 25 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1487,
    "question": "Evaluate: 16 + 8 ÷ 4 − 3 × 4",
    "options": [
      "5",
      "8",
      "6",
      "9"
    ],
    "correct": 2,
    "answer": "6",
    "solution": "8 ÷ 4 = 2 and 3 × 4 = 12\n16 + 2 − 12 = 6",
    "exam": "GD Con - 25 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1488,
    "question": "The greatest number, which divides 1938 and 2337 to leave 0 and 3 respectively as remainders, is:",
    "options": [
      "14",
      "6",
      "13",
      "11"
    ],
    "correct": 1,
    "answer": "6",
    "solution": "Required number = HCF of 1938 and 2337 − 3 = 2334\n1938 = 2 × 3 × 17 × 19, 2334 = 2 × 3 × 389\nHCF = 6",
    "exam": "GD Con - 25 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1489,
    "question": "Evaluate: (−9) − (−60) ÷ (−12) + (−4) × 8",
    "options": [
      "−45",
      "−49",
      "−48",
      "−46"
    ],
    "correct": 3,
    "answer": "−46",
    "solution": "(−60) ÷ (−12) = 5\n(−4) × 8 = −32\n−9 − 5 − 32 = −46",
    "exam": "GD Con - 25 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1490,
    "question": "78 × 2 − 59 + 64 − (36 + 12) = ?",
    "options": [
      "113",
      "115",
      "117",
      "119"
    ],
    "correct": 0,
    "answer": "113",
    "solution": "78 × 2 = 156 and (36 + 12) = 48\n156 − 59 + 64 − 48 = 113",
    "exam": "GD Con - 26 May 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1491,
    "question": "74 + 88 − (39 + 27) + 45 × 2 − 91 = ?",
    "options": [
      "96",
      "94",
      "95",
      "92"
    ],
    "correct": 2,
    "answer": "95",
    "solution": "(39 + 27) = 66 and 45 × 2 = 90\n74 + 88 − 66 + 90 − 91 = 95",
    "exam": "GD Con - 26 May 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1492,
    "question": "√30.25 + √0.3025 + √0.003025 + √0.00003025 = ?",
    "options": [
      "6.1105",
      "6.1015",
      "6.1106",
      "6.1115"
    ],
    "correct": 0,
    "answer": "6.1105",
    "solution": "√30.25 = 5.5, √0.3025 = 0.55\n√0.003025 = 0.055, √0.00003025 = 0.0055\nSum = 5.5 + 0.55 + 0.055 + 0.0055 = 6.1105",
    "exam": "GD Con - 26 May 2026 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1493,
    "question": "11³ + 12³ + 13³ + ...... + 40³ = ?",
    "options": [
      "669375",
      "669370",
      "679375",
      "668375"
    ],
    "correct": 0,
    "answer": "669375",
    "solution": "Sum of cubes 1 to n = [n(n + 1)/2]²\n1³ to 40³ = 820² = 672400\n1³ to 10³ = 55² = 3025\nRequired sum = 672400 − 3025 = 669375",
    "exam": "GD Con - 26 May 2026 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1494,
    "question": "4 + 8 + 12 + 16 + 20 + ...... + 328 = ?",
    "options": [
      "13612",
      "13512",
      "13712",
      "13562"
    ],
    "correct": 0,
    "answer": "13612",
    "solution": "Sum = 4 × (1 + 2 + ... + 82)\n= 4 × 82 × 83/2\n= 4 × 3403 = 13612",
    "exam": "GD Con - 26 May 2026 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1495,
    "question": "What is the HCF of 8/9, 16/27 and 24/81?",
    "options": [
      "8/81",
      "8/27",
      "24/27",
      "16/81"
    ],
    "correct": 1,
    "answer": "8/27",
    "solution": "Write each fraction in lowest terms: 8/9, 16/27, 24/81 = 8/27\nHCF = HCF of numerators ÷ LCM of denominators\n= HCF(8, 16, 8) ÷ LCM(9, 27, 27) = 8/27\nCheck: 8/9 ÷ 8/27 = 3, 16/27 ÷ 8/27 = 2, 8/27 ÷ 8/27 = 1",
    "exam": "GD Con - 26 May 2026 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1496,
    "question": "The ratio of two numbers is 5 : 6 and their HCF is 4. What is the sum of the two numbers?",
    "options": [
      "40",
      "50",
      "44",
      "56"
    ],
    "correct": 2,
    "answer": "44",
    "solution": "Numbers are 5 × 4 = 20 and 6 × 4 = 24\nSum = 20 + 24 = 44",
    "exam": "GD Con - 26 May 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1497,
    "question": "88 − 27 + 12 × 2 − 18 ÷ 3 + (11 of 2) = ?",
    "options": [
      "114",
      "116",
      "118",
      "101"
    ],
    "correct": 3,
    "answer": "101",
    "solution": "11 of 2 = 22\n12 × 2 = 24 and 18 ÷ 3 = 6\n88 − 27 + 24 − 6 + 22 = 101",
    "exam": "GD Con - 28 Apr 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1498,
    "question": "0.5 × 0.3 + 0.9 − 0.55 = ?",
    "options": [
      "0.6",
      "0.55",
      "0.5",
      "0.65"
    ],
    "correct": 2,
    "answer": "0.5",
    "solution": "0.5 × 0.3 = 0.15\n0.15 + 0.9 = 1.05\n1.05 − 0.55 = 0.5",
    "exam": "GD Con - 28 Apr 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1499,
    "question": "√90.25 + √6.25 − √2.25 + √0.25 = ?",
    "options": [
      "10",
      "11",
      "10.25",
      "10.75"
    ],
    "correct": 1,
    "answer": "11",
    "solution": "√90.25 = 9.5, √6.25 = 2.5, √2.25 = 1.5, √0.25 = 0.5\n9.5 + 2.5 − 1.5 + 0.5 = 11",
    "exam": "GD Con - 28 Apr 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1500,
    "question": "What is the Highest Common Factor of 5^7 × 11³ and 5^5 × 11^6?",
    "options": [
      "5^5 × 11^6",
      "5^7 × 11^6",
      "5^7 × 11³",
      "5^5 × 11³"
    ],
    "correct": 3,
    "answer": "5^5 × 11³",
    "solution": "HCF takes the lowest power of each common prime\nLowest power of 5 = 5^5, lowest power of 11 = 11³\nHCF = 5^5 × 11³",
    "exam": "GD Con - 28 Apr 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1501,
    "question": "The Least Common Multiple of two numbers is 84. Which of the following can be the Highest Common Factor of the two numbers?",
    "options": [
      "18",
      "21",
      "30",
      "16"
    ],
    "correct": 1,
    "answer": "21",
    "solution": "The HCF must divide the LCM\n84 ÷ 21 = 4, while 18, 30 and 16 do not divide 84\nSo the HCF can be 21",
    "exam": "GD Con - 28 Apr 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1502,
    "question": "78 + 69 − (36 + 24) + 85 − 49 + 32 = ?",
    "options": [
      "155",
      "157",
      "159",
      "161"
    ],
    "correct": 0,
    "answer": "155",
    "solution": "Bracket: 36 + 24 = 60\n78 + 69 − 60 = 87\n87 + 85 − 49 + 32 = 155",
    "exam": "GD Con - 28 Apr 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1503,
    "question": "59 + (18 of 2) − 36 ÷ 3 + 44 − 21 + 13 of 2 = ?",
    "options": [
      "138",
      "140",
      "132",
      "144"
    ],
    "correct": 2,
    "answer": "132",
    "solution": "18 of 2 = 36, 13 of 2 = 26, 36 ÷ 3 = 12\n59 + 36 − 12 + 44 − 21 + 26 = 132",
    "exam": "GD Con - 28 Apr 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1504,
    "question": "(0.4 × 0.4 + 0.02) / (0.3 × 0.3 + 0.03) = ?",
    "options": [
      "1.5",
      "1.4",
      "1.3",
      "1.6"
    ],
    "correct": 0,
    "answer": "1.5",
    "solution": "Numerator = 0.16 + 0.02 = 0.18\nDenominator = 0.09 + 0.03 = 0.12\n0.18 ÷ 0.12 = 1.5",
    "exam": "GD Con - 28 Apr 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1505,
    "question": "What is the Highest Common Factor of 0.48, 0.64 and 0.80?",
    "options": [
      "0.16",
      "0.08",
      "0.32",
      "0.48"
    ],
    "correct": 0,
    "answer": "0.16",
    "solution": "Take 48, 64 and 80: HCF = 16\nRestore two decimal places: 0.16",
    "exam": "GD Con - 28 Apr 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1506,
    "question": "Which is the least number exactly divisible by 8, 10, 15 and 20?",
    "options": [
      "120",
      "150",
      "180",
      "200"
    ],
    "correct": 0,
    "answer": "120",
    "solution": "LCM of 8, 10, 15, 20 = 2³ × 3 × 5\n= 120",
    "exam": "GD Con - 28 Apr 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1507,
    "question": "A rectangular courtyard, 4.56 meters long and 7.68 meters wide is paved exactly with square tiles of same size. Find the size (in cm) of the largest tile that can be used for this purpose.",
    "options": [
      "12",
      "48",
      "24",
      "96"
    ],
    "correct": 2,
    "answer": "24",
    "solution": "Side of the largest tile = HCF of 456 cm and 768 cm\n768 − 456 = 312, 456 − 312 = 144, 312 = 2 × 144 + 24, 144 = 6 × 24\nHCF = 24 cm",
    "exam": "GD Con - 28 Apr 2026 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1508,
    "question": "56 + 74 − 52 + (41 + 23) × 2 − 96 = ?",
    "options": [
      "120",
      "122",
      "105",
      "110"
    ],
    "correct": 3,
    "answer": "110",
    "solution": "Bracket: 41 + 23 = 64, and 64 × 2 = 128\n56 + 74 − 52 = 78\n78 + 128 − 96 = 110",
    "exam": "GD Con - 28 Apr 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1509,
    "question": "72 + 38 − (96 ÷ 12) + 29 of 2 − 14 = ?",
    "options": [
      "138",
      "140",
      "144",
      "146"
    ],
    "correct": 3,
    "answer": "146",
    "solution": "96 ÷ 12 = 8 and 29 of 2 = 58\n72 + 38 − 8 + 58 − 14 = 146",
    "exam": "GD Con - 28 Apr 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1510,
    "question": "(√0.09 / 0.6) × (0.4 / √0.36) × (1.8 / √0.36) = ?",
    "options": [
      "1",
      "2",
      "1.25",
      "2.52"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "√0.09 = 0.3 and √0.36 = 0.6\n0.3/0.6 = 0.5, 0.4/0.6 = 2/3, 1.8/0.6 = 3\n0.5 × 2/3 × 3 = 1",
    "exam": "GD Con - 28 Apr 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1511,
    "question": "√(18² + 8 × 8 − 5 × 22 + 11) = ?",
    "options": [
      "18",
      "19",
      "14",
      "17"
    ],
    "correct": 3,
    "answer": "17",
    "solution": "Inside the root: 324 + 64 − 110 + 11 = 289\n√289 = 17",
    "exam": "GD Con - 28 Apr 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1512,
    "question": "Least Common Multiple of A and B is 20. Least Common Multiple of C and D is 30. What is the Least Common Multiple of A, B, C and D?",
    "options": [
      "120",
      "150",
      "100",
      "60"
    ],
    "correct": 3,
    "answer": "60",
    "solution": "LCM(A, B, C, D) = LCM(LCM(A, B), LCM(C, D))\n= LCM(20, 30) = 60",
    "exam": "GD Con - 28 Apr 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1513,
    "question": "The Least Common Multiple of two numbers is 90. Which of the following can be the Highest Common Factor of the two numbers?",
    "options": [
      "28",
      "24",
      "36",
      "15"
    ],
    "correct": 3,
    "answer": "15",
    "solution": "The HCF must divide the LCM\n90 ÷ 15 = 6, while 28, 24 and 36 do not divide 90\nSo the HCF can be 15",
    "exam": "GD Con - 28 Apr 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1514,
    "question": "92 + 58 − 66 + (39 + 24) − 73 + 41 = ?",
    "options": [
      "115",
      "117",
      "119",
      "121"
    ],
    "correct": 0,
    "answer": "115",
    "solution": "Bracket: 39 + 24 = 63\n92 + 58 = 150; 150 − 66 = 84\n84 + 63 = 147; 147 − 73 = 74\n74 + 41 = 115",
    "exam": "GD Con - 29 Apr 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1515,
    "question": "84 − 63 ÷ 7 + (36 × 2) − 19 + 45 ÷ 5 = ?",
    "options": [
      "130",
      "137",
      "134",
      "136"
    ],
    "correct": 1,
    "answer": "137",
    "solution": "Bracket: 36 × 2 = 72\nDivisions: 63 ÷ 7 = 9, 45 ÷ 5 = 9\n84 − 9 + 72 − 19 + 9 = 137",
    "exam": "GD Con - 29 Apr 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1516,
    "question": "Which of the following is greater than (7/13)?",
    "options": [
      "8/15",
      "21/40",
      "14/27",
      "4/7"
    ],
    "correct": 3,
    "answer": "4/7",
    "solution": "7/13 ≈ 0.538\n8/15 ≈ 0.533, 21/40 = 0.525, 14/27 ≈ 0.519\n4/7 ≈ 0.571, which is greater",
    "exam": "GD Con - 29 Apr 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1517,
    "question": "0.625 ÷ 0.00625 = ?",
    "options": [
      "10",
      "100",
      "1000",
      "0.1"
    ],
    "correct": 1,
    "answer": "100",
    "solution": "Multiply both by 100000: 62500 ÷ 625\n= 100",
    "exam": "GD Con - 29 Apr 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1518,
    "question": "Least Common Multiple of A and B is 18. Least Common Multiple of C and D is 24. What is the Least Common Multiple of A, B, C and D?",
    "options": [
      "72",
      "144",
      "48",
      "36"
    ],
    "correct": 0,
    "answer": "72",
    "solution": "LCM(A, B, C, D) = LCM(18, 24)\n18 = 2 × 3², 24 = 2³ × 3\nLCM = 2³ × 3² = 72",
    "exam": "GD Con - 29 Apr 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1519,
    "question": "The Highest Common Factor of the two numbers is 10. Which of the following can be the Least Common Multiple of the two numbers?",
    "options": [
      "135",
      "120",
      "166",
      "175"
    ],
    "correct": 1,
    "answer": "120",
    "solution": "The LCM must be a multiple of the HCF, 10\nOnly 120 is divisible by 10",
    "exam": "GD Con - 29 Apr 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1520,
    "question": "61 + 45 − 32 + (28 + 17) × 2 − 84 = ?",
    "options": [
      "80",
      "82",
      "84",
      "86"
    ],
    "correct": 0,
    "answer": "80",
    "solution": "Bracket: 28 + 17 = 45; 45 × 2 = 90\n61 + 45 − 32 + 90 − 84 = 80",
    "exam": "GD Con - 29 Apr 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1521,
    "question": "94 − 47 + 31 + (27 ÷ 3) + 28 × 1 − 19 = ?",
    "options": [
      "113",
      "96",
      "117",
      "101"
    ],
    "correct": 1,
    "answer": "96",
    "solution": "27 ÷ 3 = 9; 28 × 1 = 28\n94 − 47 + 31 + 9 + 28 − 19 = 96",
    "exam": "GD Con - 29 Apr 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1522,
    "question": "√0.09 + ∛0.125 + ⁴√0.0081 − √0.64 = ?",
    "options": [
      "0.4",
      "0.3",
      "0.2",
      "0.5"
    ],
    "correct": 1,
    "answer": "0.3",
    "solution": "√0.09 = 0.3, ∛0.125 = 0.5\n⁴√0.0081 = 0.3, √0.64 = 0.8\n0.3 + 0.5 + 0.3 − 0.8 = 0.3",
    "exam": "GD Con - 29 Apr 2026 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1523,
    "question": "What is the Least Common Multiple of 3/5, 4/15 and 8/25?",
    "options": [
      "24/25",
      "24/5",
      "16/5",
      "16/25"
    ],
    "correct": 1,
    "answer": "24/5",
    "solution": "LCM of fractions = LCM of numerators ÷ HCF of denominators\nLCM(3, 4, 8) = 24; HCF(5, 15, 25) = 5\nLCM = 24/5",
    "exam": "GD Con - 29 Apr 2026 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1524,
    "question": "The ratio of two numbers is 3 : 5 and their Least Common Multiple is 120. What is the sum of the two numbers?",
    "options": [
      "64",
      "72",
      "66",
      "75"
    ],
    "correct": 0,
    "answer": "64",
    "solution": "Numbers 3x and 5x; LCM = 15x = 120 → x = 8\nNumbers 24 and 40; sum = 64",
    "exam": "GD Con - 29 Apr 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1525,
    "question": "87 − 43 + 92 − (38 + 17) + 41 × 2 = ?",
    "options": [
      "154",
      "163",
      "158",
      "160"
    ],
    "correct": 1,
    "answer": "163",
    "solution": "Bracket: 38 + 17 = 55; multiplication: 41 × 2 = 82\n87 − 43 + 92 − 55 + 82 = 163",
    "exam": "GD Con - 29 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1526,
    "question": "Which of the following is greater than (13/24)?",
    "options": [
      "26/51",
      "27/50",
      "25/46",
      "7/13"
    ],
    "correct": 2,
    "answer": "25/46",
    "solution": "13/24 ≈ 0.5417\n26/51 ≈ 0.510, 27/50 = 0.540, 25/46 ≈ 0.5435, 7/13 ≈ 0.538\nOnly 25/46 is greater",
    "exam": "GD Con - 29 May 2026 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 1527,
    "question": "(0.25 × 0.25 + 0.015)/(0.2 × 0.2 + 0.01) = ?",
    "options": [
      "1.75",
      "1.55",
      "1.65",
      "1.45"
    ],
    "correct": 1,
    "answer": "1.55",
    "solution": "Numerator = 0.0625 + 0.015 = 0.0775\nDenominator = 0.04 + 0.01 = 0.05\n0.0775 ÷ 0.05 = 1.55",
    "exam": "GD Con - 29 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1528,
    "question": "What is the remainder when 1200 is divided by 9?",
    "options": [
      "0",
      "2",
      "3",
      "5"
    ],
    "correct": 2,
    "answer": "3",
    "solution": "Remainder by 9 = remainder of the digit sum\n1 + 2 + 0 + 0 = 3, so remainder = 3",
    "exam": "GD Con - 29 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1529,
    "question": "31 + 33 + 35 + ...... + 203 = ?",
    "options": [
      "10279",
      "10179",
      "10235",
      "10139"
    ],
    "correct": 1,
    "answer": "10179",
    "solution": "Number of terms = (203 − 31)/2 + 1 = 87\nSum = 87 × (31 + 203)/2 = 87 × 117 = 10179",
    "exam": "GD Con - 29 May 2026 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 1530,
    "question": "What is the smallest number which when increased by 30 is exactly divisible by 6, 10 and 12?",
    "options": [
      "30",
      "60",
      "90",
      "150"
    ],
    "correct": 0,
    "answer": "30",
    "solution": "LCM of 6, 10, 12 = 60\nSmallest number = 60 − 30 = 30",
    "exam": "GD Con - 29 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1531,
    "question": "What is the least number, which when divided by 9, 16, 30 and 24 leaves remainder 6 in each case?",
    "options": [
      "486",
      "726",
      "966",
      "1110"
    ],
    "correct": 1,
    "answer": "726",
    "solution": "LCM of 9, 16, 30, 24 = 720\nRequired number = 720 + 6 = 726",
    "exam": "GD Con - 29 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1532,
    "question": "(78 + 45) − 64 × 2 + 93 = ?",
    "options": [
      "88",
      "96",
      "82",
      "90"
    ],
    "correct": 0,
    "answer": "88",
    "solution": "Bracket: 78 + 45 = 123; 64 × 2 = 128\n123 − 128 + 93 = 88",
    "exam": "GD Con - 29 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1533,
    "question": "87 − 45 + (61 + 18) × 2 − 49 = ?",
    "options": [
      "151",
      "153",
      "149",
      "147"
    ],
    "correct": 0,
    "answer": "151",
    "solution": "Bracket: 61 + 18 = 79; 79 × 2 = 158\n87 − 45 + 158 − 49 = 151",
    "exam": "GD Con - 29 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1534,
    "question": "666 1/3 + 666 1/15 + 666 1/35 + ..... + 666 1/143 = ?",
    "options": [
      "3997 1/13",
      "3996 6/13",
      "3996 7/13",
      "3997 6/13"
    ],
    "correct": 1,
    "answer": "3996 6/13",
    "solution": "Fractions are 1/(1×3), 1/(3×5), ..., 1/(11×13): 6 terms\nWhole parts: 666 × 6 = 3996\nFraction sum = 1/2 × (1 − 1/13) = 6/13\nTotal = 3996 6/13",
    "exam": "GD Con - 29 May 2026 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1535,
    "question": "Which of the following number is divisible by both 3 and 11?",
    "options": [
      "10010",
      "10131",
      "10340",
      "10233"
    ],
    "correct": 1,
    "answer": "10131",
    "solution": "10131: digit sum = 6, divisible by 3\nAlternate sum 1 − 0 + 1 − 3 + 1 = 0, divisible by 11\nSo 10131 is divisible by both",
    "exam": "GD Con - 29 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1536,
    "question": "√1024 + √0.49 + √0.0049 = ?",
    "options": [
      "32.07",
      "32.77",
      "33.77",
      "31.77"
    ],
    "correct": 1,
    "answer": "32.77",
    "solution": "√1024 = 32, √0.49 = 0.7, √0.0049 = 0.07\nSum = 32.77",
    "exam": "GD Con - 29 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1537,
    "question": "1 + 3 + 5 + 7 + ...... + 355 = ?",
    "options": [
      "31684",
      "31329",
      "31229",
      "31884"
    ],
    "correct": 0,
    "answer": "31684",
    "solution": "Number of odd terms = (355 + 1)/2 = 178\nSum of first n odd numbers = n² = 178² = 31684",
    "exam": "GD Con - 29 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1538,
    "question": "What is the smallest number that is a multiple of 6, 8, 15 and 9?",
    "options": [
      "360",
      "720",
      "180",
      "240"
    ],
    "correct": 0,
    "answer": "360",
    "solution": "6 = 2×3, 8 = 2³, 15 = 3×5, 9 = 3²\nLCM = 2³ × 3² × 5 = 360",
    "exam": "GD Con - 29 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1539,
    "question": "The greatest possible length (in cm) which can be used to measure exactly the lengths 5 metres, 3 metres 20 cm, 9 metres 40 cm is _____.",
    "options": [
      "10",
      "25",
      "20",
      "30"
    ],
    "correct": 2,
    "answer": "20",
    "solution": "Lengths: 500 cm, 320 cm, 940 cm\nHCF(500, 320, 940) = 20 cm",
    "exam": "GD Con - 29 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1540,
    "question": "65 + 83 − 44 + (39 + 16) × 2 − 88 = ?",
    "options": [
      "120",
      "122",
      "124",
      "126"
    ],
    "correct": 3,
    "answer": "126",
    "solution": "Bracket: 39 + 16 = 55; 55 × 2 = 110\n65 + 83 − 44 + 110 − 88 = 126",
    "exam": "GD Con - 30 Apr 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1541,
    "question": "53 + 45 − 18 + 66 ÷ 6 − (24 of 1) + 37 = ?",
    "options": [
      "114",
      "104",
      "122",
      "126"
    ],
    "correct": 1,
    "answer": "104",
    "solution": "24 of 1 = 24 × 1 = 24; 66 ÷ 6 = 11\n53 + 45 − 18 + 11 − 24 + 37 = 104",
    "exam": "GD Con - 30 Apr 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1542,
    "question": "420 + 42.005 + 4.2005 + 0.42005 = ?",
    "options": [
      "466.62555",
      "466.6266",
      "466.63555",
      "466.62055"
    ],
    "correct": 0,
    "answer": "466.62555",
    "solution": "420 + 42.005 = 462.005\n462.005 + 4.2005 = 466.2055\n466.2055 + 0.42005 = 466.62555",
    "exam": "GD Con - 30 Apr 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1543,
    "question": "1 + 2 + 3 + ...... + 30 = ?",
    "options": [
      "450",
      "465",
      "496",
      "475"
    ],
    "correct": 1,
    "answer": "465",
    "solution": "Sum of first n natural numbers = n(n + 1)/2\n30 × 31 / 2 = 465",
    "exam": "GD Con - 30 Apr 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1544,
    "question": "What is the Least Common Multiple of 3/4, 6/8 and 9/10?",
    "options": [
      "9/2",
      "18/2",
      "18/5",
      "27/4"
    ],
    "correct": 0,
    "answer": "9/2",
    "solution": "6/8 = 3/4, so fractions are 3/4, 3/4, 9/10\nLCM = LCM of numerators / HCF of denominators = LCM(3, 9)/HCF(4, 10) = 9/2",
    "exam": "GD Con - 30 Apr 2026 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1545,
    "question": "The Highest Common Factor of two numbers is 18 and their Least Common Multiple is 540. What is the product of the two numbers?",
    "options": [
      "9720",
      "9800",
      "9000",
      "10260"
    ],
    "correct": 0,
    "answer": "9720",
    "solution": "Product of two numbers = HCF × LCM\n18 × 540 = 9720",
    "exam": "GD Con - 30 Apr 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1546,
    "question": "The LCM of 28, 60, 120 and 135 is:",
    "options": [
      "7626",
      "7560",
      "7608",
      "7569"
    ],
    "correct": 1,
    "answer": "7560",
    "solution": "28 = 2² × 7, 60 = 2² × 3 × 5, 120 = 2³ × 3 × 5, 135 = 3³ × 5\nLCM = 2³ × 3³ × 5 × 7\n= 7560",
    "exam": "GD Con - 4 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1547,
    "question": "Find the value of [(48 ÷ 8) × {49/7 + 40/4 × (7 − 3)}]",
    "options": [
      "282",
      "286",
      "284",
      "273"
    ],
    "correct": 0,
    "answer": "282",
    "solution": "48 ÷ 8 = 6; 49/7 = 7; 40/4 = 10; 7 − 3 = 4\nInside braces: 7 + 10 × 4 = 47\n6 × 47 = 282",
    "exam": "GD Con - 4 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1548,
    "question": "Determine the largest four-digit number that is exactly divisible by 15, 25, 40, and 75.",
    "options": [
      "9600",
      "9975",
      "9999",
      "9960"
    ],
    "correct": 0,
    "answer": "9600",
    "solution": "LCM(15, 25, 40, 75) = 600\n9999 ÷ 600 leaves remainder 399\n9999 − 399 = 9600",
    "exam": "GD Con - 4 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 1549,
    "question": "The HCF of two numbers is 11 and their sum is 132. If both the numbers are greater than 42, then the difference between the two numbers is:",
    "options": [
      "18",
      "22",
      "26",
      "11"
    ],
    "correct": 1,
    "answer": "22",
    "solution": "Numbers 11a and 11b with a + b = 12, a and b co-prime\nPairs: (1, 11), (5, 7); both > 42 needs (5, 7)\nNumbers 55 and 77; difference = 22",
    "exam": "GD Con - 4 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 1550,
    "question": "Evaluate: (−9) − (−60) ÷ (−12) + (−3) × 9",
    "options": [
      "−40",
      "−44",
      "−41",
      "−43"
    ],
    "correct": 2,
    "answer": "−41",
    "solution": "(−60) ÷ (−12) = 5; (−3) × 9 = −27\n−9 − 5 − 27 = −41",
    "exam": "GD Con - 4 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1551,
    "question": "Find the value of [(84 ÷ 6) × {91/7 + 16/2 × (8 − 6)}]",
    "options": [
      "409",
      "426",
      "400",
      "406"
    ],
    "correct": 3,
    "answer": "406",
    "solution": "84 ÷ 6 = 14; 91/7 = 13; 16/2 = 8; 8 − 6 = 2\nBraces: 13 + 8 × 2 = 29\n14 × 29 = 406",
    "exam": "GD Con - 4 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1552,
    "question": "The LCM of 672 and 7056 is ______.",
    "options": [
      "14112",
      "42336",
      "28224",
      "7056"
    ],
    "correct": 0,
    "answer": "14112",
    "solution": "672 = 2⁵ × 3 × 7\n7056 = 2⁴ × 3² × 7²\nLCM = 2⁵ × 3² × 7² = 14112",
    "exam": "GD Con - 4 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1553,
    "question": "Evaluate: 16 + 10 ÷ 5 − 2 × 3",
    "options": [
      "14",
      "15",
      "12",
      "11"
    ],
    "correct": 2,
    "answer": "12",
    "solution": "10 ÷ 5 = 2; 2 × 3 = 6\n16 + 2 − 6 = 12",
    "exam": "GD Con - 4 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1554,
    "question": "The LCM of 56, 30, 108 and 120 is:",
    "options": [
      "7471",
      "7560",
      "7660",
      "7549"
    ],
    "correct": 1,
    "answer": "7560",
    "solution": "56 = 2³ × 7, 30 = 2 × 3 × 5, 108 = 2² × 3³, 120 = 2³ × 3 × 5\nLCM = 2³ × 3³ × 5 × 7 = 7560",
    "exam": "GD Con - 4 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1555,
    "question": "Find the HCF of 153, 117 and 405.",
    "options": [
      "9",
      "12",
      "6",
      "2"
    ],
    "correct": 0,
    "answer": "9",
    "solution": "153 = 3² × 17, 117 = 3² × 13, 405 = 3⁴ × 5\nHCF = 3² = 9",
    "exam": "GD Con - 4 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1556,
    "question": "LCM and HCF of two numbers are 66 and 11 respectively. If one of the numbers is 33, then find the other number.",
    "options": [
      "20",
      "19",
      "22",
      "25"
    ],
    "correct": 2,
    "answer": "22",
    "solution": "Product of numbers = LCM × HCF = 66 × 11 = 726\nOther = 726/33 = 22",
    "exam": "GD Con - 4 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1557,
    "question": "Find the value of [(23 × 5) × {6 ÷ 6 × (18 − 14)/4}]",
    "options": [
      "104",
      "96",
      "106",
      "115"
    ],
    "correct": 3,
    "answer": "115",
    "solution": "23 × 5 = 115\n(18 − 14)/4 = 1; 6 ÷ 6 × 1 = 1\n115 × 1 = 115",
    "exam": "GD Con - 4 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1558,
    "question": "53 + 72 − 36 + 49 × 2 − (47 + 11) = ?",
    "options": [
      "129",
      "131",
      "133",
      "135"
    ],
    "correct": 0,
    "answer": "129",
    "solution": "Bracket: 47 + 11 = 58; 49 × 2 = 98\n53 + 72 − 36 + 98 − 58 = 129",
    "exam": "GD Con - 4 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1559,
    "question": "93 − 47 + 19 + 36 ÷ 3 + (28 of 1) − 21 = ?",
    "options": [
      "86",
      "113",
      "115",
      "84"
    ],
    "correct": 3,
    "answer": "84",
    "solution": "28 of 1 = 28; 36 ÷ 3 = 12\n93 − 47 + 19 + 12 + 28 − 21 = 84",
    "exam": "GD Con - 4 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1560,
    "question": "4.10 × 4.10 + 1.90 × 1.90 + 15.58 = ?",
    "options": [
      "36.00",
      "37.50",
      "38.50",
      "25.00"
    ],
    "correct": 0,
    "answer": "36.00",
    "solution": "4.10² = 16.81; 1.90² = 3.61\n16.81 + 3.61 + 15.58 = 36.00",
    "exam": "GD Con - 4 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1561,
    "question": "Least Common Multiple of A and B is 36 and C = 24. What is the Least Common Multiple of A, B and C?",
    "options": [
      "108",
      "144",
      "120",
      "72"
    ],
    "correct": 3,
    "answer": "72",
    "solution": "LCM(A, B, C) = LCM(36, 24)\n36 = 2² × 3², 24 = 2³ × 3\nLCM = 2³ × 3² = 72",
    "exam": "GD Con - 4 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1562,
    "question": "The Highest Common Factor of the two numbers is 12. Which of the following can be the Least Common Multiple of the two numbers?",
    "options": [
      "130",
      "110",
      "144",
      "95"
    ],
    "correct": 2,
    "answer": "144",
    "solution": "The LCM must be a multiple of the HCF, 12\nOnly 144 is divisible by 12",
    "exam": "GD Con - 4 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1563,
    "question": "LCM and HCF of two numbers are 168 and 14 respectively. If one of the numbers is 42, then find the other number.",
    "options": [
      "54",
      "58",
      "57",
      "56"
    ],
    "correct": 3,
    "answer": "56",
    "solution": "Product of numbers = LCM × HCF = 168 × 14 = 2352\nOther number = 2352 ÷ 42 = 56",
    "exam": "GD Con - 5 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1564,
    "question": "The smallest natural number which is divisible by 26, 8, 11 and 13 is:",
    "options": [
      "1201",
      "1082",
      "1126",
      "1144"
    ],
    "correct": 3,
    "answer": "1144",
    "solution": "26 = 2 × 13, 8 = 2³, 11 and 13 are prime\nLCM = 2³ × 11 × 13 = 1144",
    "exam": "GD Con - 5 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1565,
    "question": "Find the value of [(50 ÷ 5) × {72/3 + 12/1 × (8 − 7)}]",
    "options": [
      "357",
      "342",
      "355",
      "360"
    ],
    "correct": 3,
    "answer": "360",
    "solution": "50 ÷ 5 = 10 and (8 − 7) = 1\nInside braces: 24 + 12 × 1 = 36\nValue = 10 × 36 = 360",
    "exam": "GD Con - 5 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1566,
    "question": "Evaluate: (−9) − (−60) ÷ (−15) + (−3) × 7",
    "options": [
      "−34",
      "−33",
      "−37",
      "−36"
    ],
    "correct": 0,
    "answer": "−34",
    "solution": "(−60) ÷ (−15) = 4 and (−3) × 7 = −21\n−9 − 4 − 21 = −34",
    "exam": "GD Con - 5 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1567,
    "question": "LCM and HCF of two numbers are 168 and 6 respectively. If one of the numbers is 24, then find the other number.",
    "options": [
      "45",
      "42",
      "40",
      "44"
    ],
    "correct": 1,
    "answer": "42",
    "solution": "Product of numbers = LCM × HCF = 168 × 6 = 1008\nOther number = 1008 ÷ 24 = 42",
    "exam": "GD Con - 5 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1568,
    "question": "Find the value of [(44 ÷ 4) × {48/8 + 21/5 × (7 − 2)}]",
    "options": [
      "296",
      "299",
      "313",
      "297"
    ],
    "correct": 3,
    "answer": "297",
    "solution": "44 ÷ 4 = 11 and (7 − 2) = 5\nInside braces: 6 + 21/5 × 5 = 6 + 21 = 27\nValue = 11 × 27 = 297",
    "exam": "GD Con - 5 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1569,
    "question": "Evaluate: 32 ÷ 8 × 3 − 3 × 3",
    "options": [
      "5",
      "2",
      "6",
      "3"
    ],
    "correct": 3,
    "answer": "3",
    "solution": "32 ÷ 8 = 4, then 4 × 3 = 12\n3 × 3 = 9\n12 − 9 = 3",
    "exam": "GD Con - 5 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1570,
    "question": "Find the value of [(91 ÷ 7) × {64/4 + 17/6 × (8 − 2)}]",
    "options": [
      "434",
      "447",
      "432",
      "429"
    ],
    "correct": 3,
    "answer": "429",
    "solution": "91 ÷ 7 = 13 and (8 − 2) = 6\nInside braces: 16 + 17/6 × 6 = 16 + 17 = 33\nValue = 13 × 33 = 429",
    "exam": "GD Con - 5 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1571,
    "question": "Find the value of [(63 ÷ 9) × {14/7 + 19/1 × (7 − 6)}]",
    "options": [
      "150",
      "148",
      "159",
      "147"
    ],
    "correct": 3,
    "answer": "147",
    "solution": "63 ÷ 9 = 7 and (7 − 6) = 1\nInside braces: 2 + 19 × 1 = 21\nValue = 7 × 21 = 147",
    "exam": "GD Con - 5 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1572,
    "question": "X is a greatest three-digit number exactly divisible by 12, 20, and 25. The sum of the digits of X is:",
    "options": [
      "5",
      "9",
      "7",
      "8"
    ],
    "correct": 1,
    "answer": "9",
    "solution": "LCM(12, 20, 25) = 300\nGreatest three-digit multiple of 300 = 900\nSum of digits = 9 + 0 + 0 = 9",
    "exam": "GD Con - 5 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1573,
    "question": "Evaluate: 32 ÷ 8 × 4 − 3 × 4",
    "options": [
      "3",
      "7",
      "4",
      "6"
    ],
    "correct": 2,
    "answer": "4",
    "solution": "32 ÷ 8 = 4, then 4 × 4 = 16\n3 × 4 = 12\n16 − 12 = 4",
    "exam": "GD Con - 5 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1574,
    "question": "Find the value of [(42 ÷ 7) × {42/3 + 19/4 × (8 − 4)}]",
    "options": [
      "180",
      "209",
      "198",
      "202"
    ],
    "correct": 2,
    "answer": "198",
    "solution": "42 ÷ 7 = 6 and (8 − 4) = 4\nInside braces: 14 + 19/4 × 4 = 14 + 19 = 33\nValue = 6 × 33 = 198",
    "exam": "GD Con - 5 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1575,
    "question": "82 + 41 − 27 + (38 + 19) × 2 − 77 = ?",
    "options": [
      "138",
      "140",
      "142",
      "133"
    ],
    "correct": 3,
    "answer": "133",
    "solution": "Bracket first: 38 + 19 = 57, and 57 × 2 = 114\n82 + 41 − 27 + 114 − 77 = 133",
    "exam": "GD Con - 5 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1576,
    "question": "92 + 63 − 36 ÷ 6 + (33 of 2) − 58 + 29 = ?",
    "options": [
      "155",
      "186",
      "159",
      "161"
    ],
    "correct": 1,
    "answer": "186",
    "solution": "33 of 2 = 66 and 36 ÷ 6 = 6\n92 + 63 − 6 + 66 − 58 + 29 = 186",
    "exam": "GD Con - 5 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1577,
    "question": "[(0.625 × 0.4) + (0.25 × 0.8)] / 0.18 = ?",
    "options": [
      "2.5",
      "2",
      "3",
      "3.15"
    ],
    "correct": 0,
    "answer": "2.5",
    "solution": "0.625 × 0.4 = 0.25 and 0.25 × 0.8 = 0.2\nNumerator = 0.45\n0.45 ÷ 0.18 = 2.5",
    "exam": "GD Con - 5 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1578,
    "question": "4.25 × 4.25 + 3.75 × 3.75 + 31.875 = ?",
    "options": [
      "64",
      "49",
      "81",
      "70"
    ],
    "correct": 0,
    "answer": "64",
    "solution": "31.875 = 2 × 4.25 × 3.75\nSo the expression is (4.25 + 3.75)² = 8² = 64",
    "exam": "GD Con - 5 May 2026 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 1579,
    "question": "Highest Common Factor of A and B is 36 and C = 18. What is the Highest Common Factor of A, B and C?",
    "options": [
      "6",
      "12",
      "18",
      "36"
    ],
    "correct": 2,
    "answer": "18",
    "solution": "HCF(A, B, C) = HCF(36, 18)\n18 divides 36, so the HCF is 18",
    "exam": "GD Con - 5 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1580,
    "question": "The traffic lights at three different road crossings change after every 90 seconds, 120 seconds and 150 seconds respectively. If they all change simultaneously at 5:20 p.m., then find the time (in p.m.) at which they will change simultaneously again?",
    "options": [
      "5:00",
      "5:05",
      "5:07",
      "5:50"
    ],
    "correct": 3,
    "answer": "5:50",
    "solution": "LCM of 90, 120 and 150 = 1800 seconds = 30 minutes\n5:20 p.m. + 30 minutes = 5:50 p.m.",
    "exam": "GD Con - 5 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1581,
    "question": "What is the greatest number which when divides 92 and 215, leaves remainders 7 and 11, respectively?",
    "options": [
      "17",
      "23",
      "21",
      "19"
    ],
    "correct": 0,
    "answer": "17",
    "solution": "Required number divides 92 − 7 = 85 and 215 − 11 = 204\n85 = 5 × 17, 204 = 12 × 17\nHCF = 17",
    "exam": "GD Con - 6 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1582,
    "question": "The greatest number, which divides 406 and 1388 to leave 1 and 3 respectively as remainders, is:",
    "options": [
      "23",
      "20",
      "5",
      "15"
    ],
    "correct": 2,
    "answer": "5",
    "solution": "Required number divides 406 − 1 = 405 and 1388 − 3 = 1385\n405 = 3⁴ × 5, 1385 = 5 × 277\nHCF = 5",
    "exam": "GD Con - 6 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1583,
    "question": "Find the value of [(23 × 16) × {3 ÷ 3 × (19 − 13)/3}]",
    "options": [
      "724",
      "736",
      "738",
      "745"
    ],
    "correct": 1,
    "answer": "736",
    "solution": "23 × 16 = 368\nInside braces: 3 ÷ 3 = 1, then 1 × 6/3 = 2\nValue = 368 × 2 = 736",
    "exam": "GD Con - 6 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1584,
    "question": "Evaluate: (−9) − (−60) ÷ (−15) + (−4) × 6",
    "options": [
      "−36",
      "−37",
      "−40",
      "−39"
    ],
    "correct": 1,
    "answer": "−37",
    "solution": "(−60) ÷ (−15) = 4 and (−4) × 6 = −24\n−9 − 4 − 24 = −37",
    "exam": "GD Con - 6 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1585,
    "question": "Evaluate: 16 + 10 ÷ 5 − 2 × 4",
    "options": [
      "10",
      "13",
      "9",
      "12"
    ],
    "correct": 0,
    "answer": "10",
    "solution": "Division and multiplication first: 10 ÷ 5 = 2, 2 × 4 = 8\n16 + 2 − 8 = 10",
    "exam": "GD Con - 6 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1586,
    "question": "Find the value of [(27 × 3) × {3 ÷ 3 × (19 − 15)/4}]",
    "options": [
      "67",
      "72",
      "81",
      "80"
    ],
    "correct": 2,
    "answer": "81",
    "solution": "(19 − 15)/4 = 1\n3 ÷ 3 × 1 = 1\n(27 × 3) × 1 = 81",
    "exam": "GD Con - 6 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1587,
    "question": "The LCM of two numbers is 4158 and their HCF is 54. If one of the numbers is 378, what is the other number?",
    "options": [
      "495",
      "398",
      "594",
      "459"
    ],
    "correct": 2,
    "answer": "594",
    "solution": "Product of numbers = LCM × HCF\nOther = 4158 × 54 ÷ 378 = 594",
    "exam": "GD Con - 6 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1588,
    "question": "Find the value of [(63 ÷ 9) × {96/8 + 11/4 × (9 − 5)}]",
    "options": [
      "153",
      "165",
      "161",
      "169"
    ],
    "correct": 2,
    "answer": "161",
    "solution": "63 ÷ 9 = 7\n96/8 = 12, 11/4 × 4 = 11, so the bracket = 23\n7 × 23 = 161",
    "exam": "GD Con - 6 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1589,
    "question": "The smallest natural number which is divisible by 24, 58, 48 and 12 is:",
    "options": [
      "1465",
      "1392",
      "1441",
      "1312"
    ],
    "correct": 1,
    "answer": "1392",
    "solution": "48 = 2⁴ × 3, 58 = 2 × 29; 24 and 12 divide 48\nLCM = 2⁴ × 3 × 29 = 1392",
    "exam": "GD Con - 6 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1590,
    "question": "Evaluate: 16 + 12 ÷ 4 − 3 × 3",
    "options": [
      "9",
      "13",
      "10",
      "12"
    ],
    "correct": 2,
    "answer": "10",
    "solution": "12 ÷ 4 = 3, 3 × 3 = 9\n16 + 3 − 9 = 10",
    "exam": "GD Con - 6 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1591,
    "question": "Find the greatest number which on dividing 1657 and 2037, leaves remainders 6 and 5, respectively.",
    "options": [
      "137",
      "117",
      "112",
      "127"
    ],
    "correct": 3,
    "answer": "127",
    "solution": "Required number = HCF(1657 − 6, 2037 − 5) = HCF(1651, 2032)\n2032 − 1651 = 381; 1651 = 4 × 381 + 127; 381 = 3 × 127\nHCF = 127",
    "exam": "GD Con - 6 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1592,
    "question": "Evaluate: 16 + 9 ÷ 3 − 3 × 4",
    "options": [
      "9",
      "10",
      "7",
      "6"
    ],
    "correct": 2,
    "answer": "7",
    "solution": "9 ÷ 3 = 3, 3 × 4 = 12\n16 + 3 − 12 = 7",
    "exam": "GD Con - 6 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1593,
    "question": "73 + 92 − 61 + (41 + 21) − 78 + 33 = ?",
    "options": [
      "121",
      "123",
      "125",
      "127"
    ],
    "correct": 0,
    "answer": "121",
    "solution": "Bracket: 41 + 21 = 62\n73 + 92 − 61 + 62 − 78 + 33 = 121",
    "exam": "GD Con - 6 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1594,
    "question": "79 + 29 − (36 ÷ 6) + 42 of 1 + 13 − 24 = ?",
    "options": [
      "131",
      "133",
      "135",
      "137"
    ],
    "correct": 1,
    "answer": "133",
    "solution": "36 ÷ 6 = 6, 42 of 1 = 42\n79 + 29 − 6 + 42 + 13 − 24 = 133",
    "exam": "GD Con - 6 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1595,
    "question": "The LCM of two numbers is 168, and their HCF is 14. If one of the numbers is 42, find the other number.",
    "options": [
      "48",
      "56",
      "60",
      "64"
    ],
    "correct": 1,
    "answer": "56",
    "solution": "Product of numbers = LCM × HCF\nOther = 168 × 14 ÷ 42 = 56",
    "exam": "GD Con - 6 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1596,
    "question": "If x = √484 ÷ √121 + √64, then what is the value of x²?",
    "options": [
      "81",
      "100",
      "121",
      "144"
    ],
    "correct": 1,
    "answer": "100",
    "solution": "√484 ÷ √121 = 22 ÷ 11 = 2\nx = 2 + 8 = 10\nx² = 100",
    "exam": "GD Con - 6 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1597,
    "question": "Which of the following number is divisible by both 3 and 8?",
    "options": [
      "5448",
      "5240",
      "5560",
      "6170"
    ],
    "correct": 0,
    "answer": "5448",
    "solution": "5448: digit sum 21 is divisible by 3\nLast three digits 448 = 8 × 56, divisible by 8\nThe others fail the test for 3",
    "exam": "GD Con - 6 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1598,
    "question": "There is a rectangular floor of size 525 cm × 700 cm. The floor is to tiled with largest square tiles. How many such tiles will be required?",
    "options": [
      "10",
      "12",
      "14",
      "16"
    ],
    "correct": 1,
    "answer": "12",
    "solution": "Largest tile side = HCF(525, 700) = 175 cm\nTiles = (525 ÷ 175) × (700 ÷ 175) = 3 × 4 = 12",
    "exam": "GD Con - 6 May 2026 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1599,
    "question": "The LCM of 40, 20, 120 and 335 is:",
    "options": [
      "8101",
      "8040",
      "8003",
      "7991"
    ],
    "correct": 1,
    "answer": "8040",
    "solution": "120 = 2³ × 3 × 5 covers 40 and 20; 335 = 5 × 67\nLCM = 120 × 67 = 8040",
    "exam": "GD Con - 7 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1600,
    "question": "What is the smallest number which when divided by 64 and 80 leaves remainder 9 in each case?",
    "options": [
      "337",
      "329",
      "320",
      "311"
    ],
    "correct": 1,
    "answer": "329",
    "solution": "LCM(64, 80) = 320\nRequired number = 320 + 9 = 329",
    "exam": "GD Con - 7 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1601,
    "question": "Find the value of [(18 × 19) × {8 ÷ 4 × (16 − 12)/2}]",
    "options": [
      "1349",
      "1368",
      "1382",
      "1353"
    ],
    "correct": 1,
    "answer": "1368",
    "solution": "(16 − 12)/2 = 2\n8 ÷ 4 × 2 = 4\n18 × 19 = 342; 342 × 4 = 1368",
    "exam": "GD Con - 7 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1602,
    "question": "Evaluate: 16 + 8 ÷ 4 − 2 × 3",
    "options": [
      "11",
      "12",
      "15",
      "14"
    ],
    "correct": 1,
    "answer": "12",
    "solution": "8 ÷ 4 = 2, 2 × 3 = 6\n16 + 2 − 6 = 12",
    "exam": "GD Con - 7 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1603,
    "question": "Evaluate: (−9) − (−60) ÷ (−15) + (−3) × 6",
    "options": [
      "−31",
      "−34",
      "−30",
      "−33"
    ],
    "correct": 0,
    "answer": "−31",
    "solution": "(−60) ÷ (−15) = 4 and (−3) × 6 = −18\n−9 − 4 − 18 = −31",
    "exam": "GD Con - 7 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1604,
    "question": "The greatest number, which divides 1477 and 671 to leave 0 and 6 respectively as remainders, is:",
    "options": [
      "17",
      "16",
      "20",
      "7"
    ],
    "correct": 3,
    "answer": "7",
    "solution": "Required number = HCF(1477, 671 − 6) = HCF(1477, 665)\n1477 = 7 × 211 and 665 = 5 × 7 × 19\nHCF = 7",
    "exam": "GD Con - 7 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1605,
    "question": "Evaluate: 32 ÷ 8 × 4 − 3 × 3",
    "options": [
      "9",
      "6",
      "7",
      "10"
    ],
    "correct": 2,
    "answer": "7",
    "solution": "32 ÷ 8 = 4, then 4 × 4 = 16\n16 − 9 = 7",
    "exam": "GD Con - 7 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1606,
    "question": "The greatest number, which divides 943 and 1957 to leave 7 and 1 respectively as remainders, is:",
    "options": [
      "12",
      "28",
      "10",
      "13"
    ],
    "correct": 0,
    "answer": "12",
    "solution": "Required number = HCF(943 − 7, 1957 − 1) = HCF(936, 1956)\n1956 − 2 × 936 = 84, HCF(936, 84) = 12",
    "exam": "GD Con - 7 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 1607,
    "question": "Find the value of [(21 ÷ 7) × {63/9 + 14/2 × (4 − 2)}]",
    "options": [
      "48",
      "63",
      "65",
      "73"
    ],
    "correct": 1,
    "answer": "63",
    "solution": "21 ÷ 7 = 3, 63/9 = 7, 14/2 × 2 = 14\n{7 + 14} = 21\n3 × 21 = 63",
    "exam": "GD Con - 7 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1608,
    "question": "Two containers contain 765 litres and 833 litres of liquid, respectively. The maximum capacity of container that can measure the liquid of both containers is:",
    "options": [
      "21 litres",
      "19 litres",
      "15 litres",
      "17 litres"
    ],
    "correct": 3,
    "answer": "17 litres",
    "solution": "Required capacity = HCF(765, 833)\n765 = 45 × 17 and 833 = 49 × 17\nHCF = 17 litres",
    "exam": "GD Con - 7 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1609,
    "question": "The LCM of 36, 63, 372 and 126 is:",
    "options": [
      "7813",
      "7860",
      "7897",
      "7812"
    ],
    "correct": 3,
    "answer": "7812",
    "solution": "36 = 2² × 3², 63 = 3² × 7, 372 = 2² × 3 × 31, 126 = 2 × 3² × 7\nLCM = 2² × 3² × 7 × 31 = 7812",
    "exam": "GD Con - 7 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1610,
    "question": "Evaluate: (−9) − (−60) ÷ (−15) + (−2) × 6",
    "options": [
      "−25",
      "−28",
      "−24",
      "−27"
    ],
    "correct": 0,
    "answer": "−25",
    "solution": "(−60) ÷ (−15) = 4 and (−2) × 6 = −12\n−9 − 4 − 12 = −25",
    "exam": "GD Con - 7 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1611,
    "question": "95 + 62 − 69 + (37 + 19) × 2 − 103 = ?",
    "options": [
      "97",
      "94",
      "126",
      "128"
    ],
    "correct": 0,
    "answer": "97",
    "solution": "Bracket: 37 + 19 = 56, and 56 × 2 = 112\n95 + 62 − 69 + 112 − 103 = 97",
    "exam": "GD Con - 8 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1612,
    "question": "96 − 27 + 14 × 2 + 39 ÷ 3 − (28 of 2) + 17 = ?",
    "options": [
      "91",
      "81",
      "71",
      "79"
    ],
    "correct": 2,
    "answer": "71",
    "solution": "28 of 2 = 28 × 2 = 56\n14 × 2 = 28 and 39 ÷ 3 = 13\n96 − 27 + 28 + 13 − 56 + 17 = 71",
    "exam": "GD Con - 8 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1613,
    "question": "Two numbers are such that their HCF is 18 and their LCM is 540. If the sum of the two numbers is 198, find the numbers.",
    "options": [
      "84 and 114",
      "72 and 126",
      "96 and 102",
      "90 and 108"
    ],
    "correct": 3,
    "answer": "90 and 108",
    "solution": "Let numbers be 18a and 18b with a, b co-prime\n18(a + b) = 198 so a + b = 11\n18ab = 540 so ab = 30\na = 5, b = 6, so the numbers are 90 and 108",
    "exam": "GD Con - 8 May 2026 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 1614,
    "question": "[(0.7)^4 − (0.3)^4] / [(0.7)² − (0.3)²] = ?",
    "options": [
      "0.49",
      "0.40",
      "0.52",
      "0.58"
    ],
    "correct": 3,
    "answer": "0.58",
    "solution": "a^4 − b^4 = (a² − b²)(a² + b²)\nSo the value = (0.7)² + (0.3)² = 0.49 + 0.09 = 0.58",
    "exam": "GD Con - 8 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1615,
    "question": "If x = √100 ÷ √25 + √64, then what is the value of 2x?",
    "options": [
      "24",
      "20",
      "28",
      "30"
    ],
    "correct": 1,
    "answer": "20",
    "solution": "x = 10 ÷ 5 + 8 = 2 + 8 = 10\n2x = 20",
    "exam": "GD Con - 8 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1616,
    "question": "If √20.25 + √(16 + x) = 9.5, then what is the value of x?",
    "options": [
      "16",
      "25",
      "9",
      "4"
    ],
    "correct": 2,
    "answer": "9",
    "solution": "√20.25 = 4.5\n√(16 + x) = 9.5 − 4.5 = 5\n16 + x = 25, so x = 9",
    "exam": "GD Con - 8 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1617,
    "question": "1² + 2² + 3² + ...... + 60² = ?",
    "options": [
      "73850",
      "73790",
      "73910",
      "73810"
    ],
    "correct": 3,
    "answer": "73810",
    "solution": "Sum of squares = n(n + 1)(2n + 1)/6\n= 60 × 61 × 121 / 6 = 10 × 61 × 121 = 73810",
    "exam": "GD Con - 8 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1618,
    "question": "A, B and C start at the same time in the same direction to run around a circular stadium. A completes a round in 180 seconds, B in 270 seconds and C in 360 seconds. All of them start from the same point. After how many minutes will they again be together at the starting point?",
    "options": [
      "12",
      "18",
      "24",
      "42"
    ],
    "correct": 1,
    "answer": "18",
    "solution": "They meet at the start after LCM(180, 270, 360) seconds\nLCM = 1080 seconds\n1080 ÷ 60 = 18 minutes",
    "exam": "GD Con - 8 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1619,
    "question": "93 − 27 + 38 of 1 + 19 ÷ 1 − (18 × 1) + 44 = ?",
    "options": [
      "149",
      "151",
      "153",
      "155"
    ],
    "correct": 0,
    "answer": "149",
    "solution": "38 of 1 = 38, 19 ÷ 1 = 19, 18 × 1 = 18\n93 − 27 + 38 + 19 − 18 + 44 = 149",
    "exam": "GD Con - 8 May 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1620,
    "question": "A shopkeeper has 144 chocolates, 180 toffees, and 216 candies. He wants to pack them into boxes such that each box has the same number of chocolates, toffees, and candies, and no item is left. Find the maximum number of boxes.",
    "options": [
      "12",
      "24",
      "36",
      "48"
    ],
    "correct": 2,
    "answer": "36",
    "solution": "Maximum boxes = HCF(144, 180, 216)\n144 = 2^4 × 3², 180 = 2² × 3² × 5, 216 = 2³ × 3³\nHCF = 2² × 3² = 36",
    "exam": "GD Con - 8 May 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1621,
    "question": "[(0.5 × 0.5) + (0.5 × 0.05)] / 0.1375 = ?",
    "options": [
      "2.5",
      "3",
      "2",
      "3.5"
    ],
    "correct": 2,
    "answer": "2",
    "solution": "Numerator = 0.25 + 0.025 = 0.275\n0.275 ÷ 0.1375 = 2",
    "exam": "GD Con - 8 May 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1622,
    "question": "√20.25 + √0.36 + √6.25 − √2.25 = ?",
    "options": [
      "6.1",
      "7.7",
      "8",
      "6.5"
    ],
    "correct": 0,
    "answer": "6.1",
    "solution": "= 4.5 + 0.6 + 2.5 − 1.5\n= 6.1",
    "exam": "GD Con - 8 May 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1623,
    "question": "If x = √100 ÷ √25 + √49, then what is the value of x²?",
    "options": [
      "81",
      "100",
      "121",
      "144"
    ],
    "correct": 0,
    "answer": "81",
    "solution": "x = 10 ÷ 5 + 7 = 9\nx² = 81",
    "exam": "GD Con - 8 May 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1624,
    "question": "The sum of the three consecutive even numbers is 60. What is the smallest of the three numbers?",
    "options": [
      "14",
      "16",
      "22",
      "18"
    ],
    "correct": 3,
    "answer": "18",
    "solution": "Let numbers be n, n + 2, n + 4\n3n + 6 = 60, so n = 18",
    "exam": "GD Con - 8 May 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1625,
    "question": "58P8 is divisible by 9. What is the value of P?",
    "options": [
      "4",
      "2",
      "7",
      "6"
    ],
    "correct": 3,
    "answer": "6",
    "solution": "Digit sum = 5 + 8 + P + 8 = 21 + P\nIt must be a multiple of 9, so 21 + P = 27 and P = 6",
    "exam": "GD Con - 8 May 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1626,
    "question": "√48 + √27 − √12 = ?",
    "options": [
      "4√3",
      "5√3",
      "7√3",
      "6√3"
    ],
    "correct": 1,
    "answer": "5√3",
    "solution": "√48 = 4√3, √27 = 3√3, √12 = 2√3\n4√3 + 3√3 − 2√3 = 5√3",
    "exam": "GD Con - 8 May 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 1627,
    "question": "71 + 56 − (25 + 19) × 2 + 92 − 38 = ?",
    "options": [
      "98",
      "93",
      "112",
      "91"
    ],
    "correct": 1,
    "answer": "93",
    "solution": "(25 + 19) × 2 = 88\n71 + 56 − 88 + 92 − 38 = 93",
    "exam": "GD Con - 8 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1628,
    "question": "89 + 33 − (27 of 2) + 44 ÷ 4 + 18 of 2 − 36 = ?",
    "options": [
      "122",
      "79",
      "82",
      "128"
    ],
    "correct": 1,
    "answer": "79",
    "solution": "27 of 2 = 54, 44 ÷ 4 = 11, 18 of 2 = 36\n89 + 33 − 54 + 11 + 36 − 36 = 79",
    "exam": "GD Con - 8 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1629,
    "question": "Two numbers have a sum of 156 and an HCF of 13. If their LCM is 455, find the numbers.",
    "options": [
      "13 and 39",
      "65 and 91",
      "39 and 65",
      "78 and 91"
    ],
    "correct": 1,
    "answer": "65 and 91",
    "solution": "Numbers 13a and 13b, a and b co-prime\na + b = 156/13 = 12 and ab = 455/13 = 35\na = 5, b = 7, so the numbers are 65 and 91",
    "exam": "GD Con - 8 May 2026 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1630,
    "question": "(√0.0169/1.3) × (0.18/√3.24) × (0.24/√0.0576) = ?",
    "options": [
      "0.001",
      "0.01",
      "0.02",
      "0.1"
    ],
    "correct": 1,
    "answer": "0.01",
    "solution": "√0.0169 = 0.13, so 0.13/1.3 = 0.1\n√3.24 = 1.8, so 0.18/1.8 = 0.1\n√0.0576 = 0.24, so 0.24/0.24 = 1\nProduct = 0.1 × 0.1 × 1 = 0.01",
    "exam": "GD Con - 8 May 2026 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 1631,
    "question": "If x = √169 × √81 × √121, then what is the value of x?",
    "options": [
      "1287",
      "1188",
      "1248",
      "1284"
    ],
    "correct": 0,
    "answer": "1287",
    "solution": "x = 13 × 9 × 11\n= 1287",
    "exam": "GD Con - 8 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1632,
    "question": "What is the smallest 4-digit number that is divisible by 17?",
    "options": [
      "1003",
      "1007",
      "1009",
      "1013"
    ],
    "correct": 0,
    "answer": "1003",
    "solution": "1000 ÷ 17 leaves remainder 14 (17 × 58 = 986)\nNext multiple = 17 × 59 = 1003",
    "exam": "GD Con - 8 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1633,
    "question": "[(3.452)² − (2.948)²] / 0.504 = ?",
    "options": [
      "4",
      "5",
      "6.4",
      "7"
    ],
    "correct": 2,
    "answer": "6.4",
    "solution": "a² − b² = (a + b)(a − b) = 6.4 × 0.504\nDivide by 0.504: answer = 6.4",
    "exam": "GD Con - 8 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 1634,
    "question": "91 − 38 + 27 × 2 + (16) + 44 ÷ 2 − 31 = ?",
    "options": [
      "140",
      "142",
      "104",
      "114"
    ],
    "correct": 3,
    "answer": "114",
    "solution": "27 × 2 = 54 and 44 ÷ 2 = 22\n91 − 38 + 54 + 16 + 22 − 31 = 114",
    "exam": "GD Con - 9 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1635,
    "question": "The HCF of two numbers is 6, their LCM is 36, and their sum is 30. Find the numbers.",
    "options": [
      "10 and 20",
      "12 and 18",
      "14 and 16",
      "15 and 15"
    ],
    "correct": 1,
    "answer": "12 and 18",
    "solution": "Numbers 6a and 6b: a + b = 5, ab = 36/6 = 6\na = 2, b = 3, so the numbers are 12 and 18",
    "exam": "GD Con - 9 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1636,
    "question": "√(0.1225/0.25) = ?",
    "options": [
      "0.8",
      "0.5",
      "0.7",
      "0.9"
    ],
    "correct": 2,
    "answer": "0.7",
    "solution": "0.1225/0.25 = 0.49\n√0.49 = 0.7",
    "exam": "GD Con - 9 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1637,
    "question": "If x = √81 ÷ √9 + √36, then what is the value of 2x?",
    "options": [
      "27",
      "18",
      "9",
      "36"
    ],
    "correct": 1,
    "answer": "18",
    "solution": "x = 9 ÷ 3 + 6 = 9\n2x = 18",
    "exam": "GD Con - 9 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1638,
    "question": "What is the sum of all the prime numbers between 40 and 50?",
    "options": [
      "126",
      "131",
      "137",
      "128"
    ],
    "correct": 1,
    "answer": "131",
    "solution": "Primes between 40 and 50: 41, 43, 47\nSum = 131",
    "exam": "GD Con - 9 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1639,
    "question": "1 + 2 + 3 + ...... + 35 = ?",
    "options": [
      "630",
      "612",
      "595",
      "640"
    ],
    "correct": 0,
    "answer": "630",
    "solution": "Sum = n(n + 1)/2\n= 35 × 36 / 2 = 630",
    "exam": "GD Con - 9 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 1640,
    "question": "73P2 is divisible by 8. Which of the following cannot be the value of P?",
    "options": [
      "0",
      "1",
      "5",
      "9"
    ],
    "correct": 0,
    "answer": "0",
    "solution": "Check the last three digits 3P2 for divisibility by 8\n312 = 8 × 39, 352 = 8 × 44, 392 = 8 × 49 all work\n302 is not divisible by 8, so P cannot be 0",
    "exam": "GD Con - 9 May 2026 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 1641,
    "question": "Which of the following numbers is neither divisible by 3 nor by 4?",
    "options": [
      "1272",
      "1236",
      "3420",
      "1265"
    ],
    "correct": 3,
    "answer": "1265",
    "solution": "1265: digit sum 14 is not divisible by 3, and 65 is not divisible by 4\nThe other three are divisible by both 3 and 4",
    "exam": "MTS - 10 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1642,
    "question": "The product of two prime numbers is 21. What is the sum of the two numbers?",
    "options": [
      "10",
      "8",
      "6",
      "12"
    ],
    "correct": 0,
    "answer": "10",
    "solution": "21 = 3 × 7, both prime\nSum = 3 + 7 = 10",
    "exam": "MTS - 10 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1643,
    "question": "84 + 47 − 23 + 19 ÷ 1 + (26 × 1) − 39 = ?",
    "options": [
      "114",
      "116",
      "118",
      "120"
    ],
    "correct": 0,
    "answer": "114",
    "solution": "19 ÷ 1 = 19 and 26 × 1 = 26\n84 + 47 − 23 + 19 + 26 − 39 = 114",
    "exam": "MTS - 10 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1644,
    "question": "Find the least number that must be added to 10724 to make it a perfect square. Also, find the square root of the resulting perfect square.",
    "options": [
      "56, 88",
      "92, 104",
      "102, 124",
      "122, 144"
    ],
    "correct": 1,
    "answer": "92, 104",
    "solution": "103² = 10609 < 10724 < 104² = 10816\nNumber to add = 10816 − 10724 = 92\nSquare root = 104",
    "exam": "MTS - 10 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1645,
    "question": "91 − 49 + 84 − (27 + 21) + 38 × 2 = ?",
    "options": [
      "154",
      "156",
      "158",
      "160"
    ],
    "correct": 0,
    "answer": "154",
    "solution": "(27 + 21) = 48 and 38 × 2 = 76\n91 − 49 + 84 − 48 + 76 = 154",
    "exam": "MTS - 10 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1646,
    "question": "1² + 2² + 3² + …… + 25² = ?",
    "options": [
      "5520",
      "5525",
      "5500",
      "5555"
    ],
    "correct": 1,
    "answer": "5525",
    "solution": "Sum of squares = n(n + 1)(2n + 1)/6\n= 25 × 26 × 51 ÷ 6 = 5525",
    "exam": "MTS - 10 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1647,
    "question": "The square root of the sum of squares of two numbers is 25. If one number is 15, find the other number.",
    "options": [
      "16",
      "32",
      "20",
      "12"
    ],
    "correct": 2,
    "answer": "20",
    "solution": "15² + x² = 625\nx² = 400, x = 20",
    "exam": "MTS - 10 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1648,
    "question": "0.12 ÷ 0.3 − 0.015 ÷ 0.5 = ?",
    "options": [
      "0.40",
      "0.37",
      "0.43",
      "0.38"
    ],
    "correct": 1,
    "answer": "0.37",
    "solution": "0.12 ÷ 0.3 = 0.4 and 0.015 ÷ 0.5 = 0.03\n0.4 − 0.03 = 0.37",
    "exam": "MTS - 10 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1649,
    "question": "Which of the following is the largest?",
    "options": [
      "11/12",
      "17/18",
      "23/24",
      "21/24"
    ],
    "correct": 2,
    "answer": "23/24",
    "solution": "Each of 11/12, 17/18, 23/24 is 1 minus a unit fraction; the smallest gap is 1/24\n21/24 = 7/8 is smaller still\nLargest = 23/24",
    "exam": "MTS - 10 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1650,
    "question": "62P8 is divisible by 4. Which of the following cannot be the value of P?",
    "options": [
      "0",
      "3",
      "2",
      "6"
    ],
    "correct": 1,
    "answer": "3",
    "solution": "The last two digits P8 must be divisible by 4\n08, 28, 68 are divisible by 4; 38 is not\nSo P cannot be 3",
    "exam": "MTS - 10 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1651,
    "question": "Which of the following lies between 3/10 and 7/10?",
    "options": [
      "8/9",
      "13/17",
      "10/11",
      "7/11"
    ],
    "correct": 3,
    "answer": "7/11",
    "solution": "3/10 = 0.3 and 7/10 = 0.7\n8/9 ≈ 0.89, 13/17 ≈ 0.76, 10/11 ≈ 0.91, 7/11 ≈ 0.64\nOnly 7/11 lies between",
    "exam": "MTS - 10 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1652,
    "question": "The sum of three consecutive even numbers is 18. What is the product of the smallest and the largest of the three numbers?",
    "options": [
      "36",
      "32",
      "30",
      "26"
    ],
    "correct": 1,
    "answer": "32",
    "solution": "Middle number = 18 ÷ 3 = 6, so the numbers are 4, 6, 8\nProduct = 4 × 8 = 32",
    "exam": "MTS - 10 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1653,
    "question": "Find the approximate value of: (169.89 × 101.96)/(16.93 × 33.98) + (198.11 × 120.87)/(32.89 × √35.97)",
    "options": [
      "140",
      "151",
      "141",
      "145"
    ],
    "correct": 1,
    "answer": "151",
    "solution": "Round: (170 × 102)/(17 × 34) = 30\n(198 × 121)/(33 × 6) = 121\nTotal ≈ 30 + 121 = 151",
    "exam": "MTS - 10 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1654,
    "question": "79 + 28 − 44 + 17 × 2 + (33 ÷ 3) + 19 = ?",
    "options": [
      "127",
      "129",
      "131",
      "133"
    ],
    "correct": 0,
    "answer": "127",
    "solution": "17 × 2 = 34 and 33 ÷ 3 = 11\n79 + 28 − 44 + 34 + 11 + 19 = 127",
    "exam": "MTS - 10 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1655,
    "question": "72 + 18 − (26 + 17) + 44 × 2 − 33 = ?",
    "options": [
      "102",
      "106",
      "108",
      "110"
    ],
    "correct": 0,
    "answer": "102",
    "solution": "(26 + 17) = 43 and 44 × 2 = 88\n72 + 18 − 43 + 88 − 33 = 102",
    "exam": "MTS - 10 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1656,
    "question": "0.4 × 0.4 + 0.6 − 0.34 = ?",
    "options": [
      "0.42",
      "0.40",
      "0.44",
      "0.46"
    ],
    "correct": 0,
    "answer": "0.42",
    "solution": "0.4 × 0.4 = 0.16\n0.16 + 0.6 − 0.34 = 0.42",
    "exam": "MTS - 10 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1657,
    "question": "Arrange the following values in ascending order:\n17/4, 4 1/3, 4 1/2, 19/4",
    "options": [
      "17/4 < 4 1/3 < 4 1/2 < 19/4",
      "4 1/3 < 17/4 < 4 1/2 < 19/4",
      "17/4 < 19/4 < 4 1/3 < 4 1/2",
      "4 1/3 < 4 1/2 < 17/4 < 19/4"
    ],
    "correct": 0,
    "answer": "17/4 < 4 1/3 < 4 1/2 < 19/4",
    "solution": "17/4 = 4.25, 4 1/3 ≈ 4.33, 4 1/2 = 4.5, 19/4 = 4.75\nSo 17/4 < 4 1/3 < 4 1/2 < 19/4",
    "exam": "MTS - 10 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1658,
    "question": "(√32 + √162) / √18 = ?",
    "options": [
      "13/3",
      "3/13",
      "11/3",
      "7/11"
    ],
    "correct": 0,
    "answer": "13/3",
    "solution": "√32 = 4√2, √162 = 9√2, √18 = 3√2\n(4√2 + 9√2) / 3√2 = 13/3",
    "exam": "MTS - 10 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1659,
    "question": "47P5 is divisible by 3. What is the value of P?",
    "options": [
      "3",
      "5",
      "7",
      "9"
    ],
    "correct": 1,
    "answer": "5",
    "solution": "Digit sum = 4 + 7 + P + 5 = 16 + P\n16 + P must be a multiple of 3, so P = 2, 5 or 8\nAmong the options, P = 5",
    "exam": "MTS - 10 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1660,
    "question": "The product of three consecutive odd numbers is 315. What is the sum of the largest and the smallest of the three numbers?",
    "options": [
      "15",
      "14",
      "13",
      "12"
    ],
    "correct": 1,
    "answer": "14",
    "solution": "315 = 5 × 7 × 9\nLargest + smallest = 9 + 5 = 14",
    "exam": "MTS - 10 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1661,
    "question": "How many numbers among 9003, 6012, 3330, 1001 are divisible by 3?",
    "options": [
      "0",
      "1",
      "2",
      "3"
    ],
    "correct": 3,
    "answer": "3",
    "solution": "Digit sums: 9003 → 12, 6012 → 9, 3330 → 9, 1001 → 2\nThe first three sums are multiples of 3\nSo 3 numbers are divisible by 3",
    "exam": "MTS - 10 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1662,
    "question": "48 + (72 ÷ 12) − 34 × 2 + 19 + 11 = ?",
    "options": [
      "16",
      "92",
      "96",
      "100"
    ],
    "correct": 0,
    "answer": "16",
    "solution": "72 ÷ 12 = 6, 34 × 2 = 68\n48 + 6 − 68 + 19 + 11 = 16",
    "exam": "MTS - 10 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1663,
    "question": "99 − 41 + 18 × 2 + (33 ÷ 3) − 22 + 16 = ?",
    "options": [
      "99",
      "100",
      "102",
      "109"
    ],
    "correct": 0,
    "answer": "99",
    "solution": "18 × 2 = 36, 33 ÷ 3 = 11\n99 − 41 + 36 + 11 − 22 + 16 = 99",
    "exam": "MTS - 10 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1664,
    "question": "62 + 71 − 49 + 34 × 2 − (33 + 14) = ?",
    "options": [
      "110",
      "102",
      "108",
      "105"
    ],
    "correct": 3,
    "answer": "105",
    "solution": "34 × 2 = 68, 33 + 14 = 47\n62 + 71 − 49 + 68 − 47 = 105",
    "exam": "MTS - 11 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1665,
    "question": "93 − 46 + 72 − (25 + 18) + 33 × 2 = ?",
    "options": [
      "142",
      "144",
      "146",
      "148"
    ],
    "correct": 0,
    "answer": "142",
    "solution": "25 + 18 = 43, 33 × 2 = 66\n93 − 46 + 72 − 43 + 66 = 142",
    "exam": "MTS - 11 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1666,
    "question": "83 + (19 × 2) − 44 + 37 + 1 + 26 − 21 = ?",
    "options": [
      "120",
      "121",
      "123",
      "125"
    ],
    "correct": 0,
    "answer": "120",
    "solution": "19 × 2 = 38\n83 + 38 − 44 + 37 + 1 + 26 − 21 = 120",
    "exam": "MTS - 11 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1667,
    "question": "Find the least number that must be added to 5600 to make it a perfect square.",
    "options": [
      "15",
      "20",
      "25",
      "30"
    ],
    "correct": 2,
    "answer": "25",
    "solution": "74² = 5476 and 75² = 5625\nNumber to add = 5625 − 5600 = 25",
    "exam": "MTS - 11 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1668,
    "question": "Which of the following lies between 1 3/5 & 2 1/5?",
    "options": [
      "18/11",
      "14/9",
      "9/4",
      "14/6"
    ],
    "correct": 0,
    "answer": "18/11",
    "solution": "1 3/5 = 1.6 and 2 1/5 = 2.2\n18/11 ≈ 1.64, 14/9 ≈ 1.56, 9/4 = 2.25, 14/6 ≈ 2.33\nOnly 18/11 lies between them",
    "exam": "MTS - 11 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1669,
    "question": "0.0007 + 0.07 + 0.007 + 0.7 = ?",
    "options": [
      "0.7070",
      "0.7777",
      "0.0707",
      "0.7770"
    ],
    "correct": 1,
    "answer": "0.7777",
    "solution": "Line up the decimals: 0.7000 + 0.0700 + 0.0070 + 0.0007\n= 0.7777",
    "exam": "MTS - 11 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1670,
    "question": "The product of two consecutive even numbers is 624. What is the sum of the two numbers?",
    "options": [
      "54",
      "46",
      "44",
      "50"
    ],
    "correct": 3,
    "answer": "50",
    "solution": "√624 ≈ 25, so try 24 × 26 = 624\nSum = 24 + 26 = 50",
    "exam": "MTS - 11 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1671,
    "question": "The difference of squares of two consecutive odd numbers is 24. What is the sum of the two numbers?",
    "options": [
      "10",
      "12",
      "14",
      "16"
    ],
    "correct": 1,
    "answer": "12",
    "solution": "a² − b² = (a + b)(a − b), and a − b = 2\n(a + b) × 2 = 24\na + b = 12",
    "exam": "MTS - 11 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1672,
    "question": "28P3 is divisible by 11. What is the value of P?",
    "options": [
      "3",
      "5",
      "7",
      "9"
    ],
    "correct": 3,
    "answer": "9",
    "solution": "(2 + P) − (8 + 3) = P − 9\nThis must be 0 or a multiple of 11, so P = 9",
    "exam": "MTS - 11 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1673,
    "question": "94 + 61 − 38 + (27 + 21) × 2 − 91 = ?",
    "options": [
      "145",
      "147",
      "149",
      "122"
    ],
    "correct": 3,
    "answer": "122",
    "solution": "(27 + 21) × 2 = 96\n94 + 61 − 38 + 96 − 91 = 122",
    "exam": "MTS - 11 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1674,
    "question": "86 + 33 − (29 ÷ 1) + 22 × 1 + 44 − 16 = ?",
    "options": [
      "140",
      "142",
      "144",
      "146"
    ],
    "correct": 0,
    "answer": "140",
    "solution": "29 ÷ 1 = 29, 22 × 1 = 22\n86 + 33 − 29 + 22 + 44 − 16 = 140",
    "exam": "MTS - 11 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1675,
    "question": "Find the approximate value of:\n(76.91 × 143.97)/(7.07 × 12.01) − (3.93² × √195.88)/(6.93 × 8.03^(1/3))",
    "options": [
      "145",
      "105",
      "116",
      "98"
    ],
    "correct": 2,
    "answer": "116",
    "solution": "Round: (77 × 144)/(7 × 12) = 11088/84 = 132\n(4² × √196)/(7 × ∛8) = (16 × 14)/(7 × 2) = 16\n132 − 16 = 116",
    "exam": "MTS - 11 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1676,
    "question": "245.36 + 12.475 + 98.24 = ?",
    "options": [
      "356.075",
      "356.750",
      "356.705",
      "355.75"
    ],
    "correct": 0,
    "answer": "356.075",
    "solution": "245.360 + 12.475 = 257.835\n257.835 + 98.240 = 356.075",
    "exam": "MTS - 11 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1677,
    "question": "The sum of three consecutive natural numbers is 18. What is the smallest of the three numbers?",
    "options": [
      "6",
      "8",
      "7",
      "5"
    ],
    "correct": 3,
    "answer": "5",
    "solution": "n + (n + 1) + (n + 2) = 18\n3n + 3 = 18, n = 5",
    "exam": "MTS - 11 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1678,
    "question": "6 + 12 + 18 + 24 + ……. + 612 = ?",
    "options": [
      "31518",
      "35518",
      "30558",
      "32550"
    ],
    "correct": 0,
    "answer": "31518",
    "solution": "Sum = 6 × (1 + 2 + … + 102)\n1 + 2 + … + 102 = 102 × 103 ÷ 2 = 5253\n6 × 5253 = 31518",
    "exam": "MTS - 11 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1679,
    "question": "58 + 79 − (31 + 25) × 2 + 61 − 17 = ?",
    "options": [
      "69",
      "71",
      "73",
      "75"
    ],
    "correct": 0,
    "answer": "69",
    "solution": "(31 + 25) × 2 = 112\n58 + 79 − 112 + 61 − 17 = 69",
    "exam": "MTS - 11 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1680,
    "question": "69 + (26 × 2) − 44 + 31 − 18 + 42 ÷ 2 = ?",
    "options": [
      "131",
      "102",
      "135",
      "111"
    ],
    "correct": 3,
    "answer": "111",
    "solution": "26 × 2 = 52, 42 ÷ 2 = 21\n69 + 52 − 44 + 31 − 18 + 21 = 111",
    "exam": "MTS - 11 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1681,
    "question": "Which of the following is greater than 0.511… (1 repeating)?",
    "options": [
      "0.511… (1 repeating)",
      "0.488… (8 repeating)",
      "0.499… (9 repeating)",
      "0.533… (3 repeating)"
    ],
    "correct": 3,
    "answer": "0.533… (3 repeating)",
    "solution": "0.511… ≈ 0.5111\n0.488… ≈ 0.4889, 0.499… = 0.5, 0.533… ≈ 0.5333\nOnly 0.533… is greater",
    "exam": "MTS - 11 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1682,
    "question": "750 1/3 + 750 1/15 + 750 1/35 + … + 750 1/99 = ?",
    "options": [
      "3750 5/11",
      "3750 4/9",
      "3750 6/11",
      "3751 5/11"
    ],
    "correct": 0,
    "answer": "3750 5/11",
    "solution": "Denominators 3, 15, 35, 63, 99 = 1×3, 3×5, 5×7, 7×9, 9×11, so 5 terms\nWhole parts: 5 × 750 = 3750\n1/(n(n+2)) = ½(1/n − 1/(n+2)), so fractions sum to ½(1 − 1/11) = 5/11\nTotal = 3750 5/11",
    "exam": "MTS - 11 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Hard"
  },
  {
    "id": 1683,
    "question": "If √506.25 = 22.5, then what is the value of √0.00050625?",
    "options": [
      "2.25",
      "0.225",
      "0.0225",
      "0.00225"
    ],
    "correct": 2,
    "answer": "0.0225",
    "solution": "0.00050625 = 506.25 × 10⁻⁶\n√ = 22.5 × 10⁻³ = 0.0225",
    "exam": "MTS - 11 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1684,
    "question": "The product of the three consecutive odd numbers is 1287. What is the sum of the largest and the smallest of the three numbers?",
    "options": [
      "18",
      "20",
      "22",
      "28"
    ],
    "correct": 2,
    "answer": "22",
    "solution": "1287 = 9 × 11 × 13\nLargest + smallest = 13 + 9 = 22",
    "exam": "MTS - 11 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1685,
    "question": "How many numbers among 1210, 1331, 1442, 1553 are divisible by 11?",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correct": 1,
    "answer": "2",
    "solution": "Alternate digit-sum difference:\n1210: (1 + 1) − (2 + 0) = 0 ✓, 1331: 0 ✓\n1442: −1 ✗, 1553: −2 ✗\nSo 2 numbers",
    "exam": "MTS - 11 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1686,
    "question": "Which of the following number is divisible by both 9 and 11?",
    "options": [
      "7920",
      "8250",
      "8020",
      "8163"
    ],
    "correct": 0,
    "answer": "7920",
    "solution": "7920: digit sum 18, divisible by 9\n(7 + 2) − (9 + 0) = 0, divisible by 11\nSo 7920",
    "exam": "MTS - 11 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1687,
    "question": "85 + 69 − 72 + (41 + 28) × 2 − 111 = ?",
    "options": [
      "109",
      "114",
      "116",
      "118"
    ],
    "correct": 0,
    "answer": "109",
    "solution": "(41 + 28) × 2 = 138\n85 + 69 − 72 + 138 − 111 = 109",
    "exam": "MTS - 12 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1688,
    "question": "87 + 23 − (48 ÷ 6) + 29 × 1 − 16 + 18 = ?",
    "options": [
      "133",
      "130",
      "132",
      "134"
    ],
    "correct": 0,
    "answer": "133",
    "solution": "48 ÷ 6 = 8 and 29 × 1 = 29\n87 + 23 − 8 + 29 − 16 + 18 = 133",
    "exam": "MTS - 12 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1689,
    "question": "A perfect square number lies between 1700 and 1800 and is divisible by 9. Find that number and its square root.",
    "options": [
      "1724, 28",
      "1744, 38",
      "1764, 42",
      "1798, 48"
    ],
    "correct": 2,
    "answer": "1764, 42",
    "solution": "The only square between 1700 and 1800 is 42² = 1764\n1764 has digit sum 18, so it is divisible by 9",
    "exam": "MTS - 12 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1690,
    "question": "(0.15 × 0.15 + 0.0075)/(0.1 × 0.1 + 0.005) = ?",
    "options": [
      "2.0",
      "2.1",
      "1.9",
      "2.5"
    ],
    "correct": 0,
    "answer": "2.0",
    "solution": "Numerator = 0.0225 + 0.0075 = 0.03\nDenominator = 0.01 + 0.005 = 0.015\n0.03 ÷ 0.015 = 2",
    "exam": "MTS - 12 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1691,
    "question": "√56.25 + √30.25 − √12.25 − √20.25 = ?",
    "options": [
      "5",
      "4.5",
      "6",
      "5.5"
    ],
    "correct": 0,
    "answer": "5",
    "solution": "7.5 + 5.5 − 3.5 − 4.5\n= 5",
    "exam": "MTS - 12 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1692,
    "question": "The product of two prime numbers is 437. What is the smaller of the two numbers?",
    "options": [
      "23",
      "13",
      "17",
      "19"
    ],
    "correct": 3,
    "answer": "19",
    "solution": "437 = 19 × 23, both prime\nSmaller = 19",
    "exam": "MTS - 12 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1693,
    "question": "41 + 42 + 43 + …….. + 70 = ?",
    "options": [
      "1650",
      "1660",
      "1665",
      "1680"
    ],
    "correct": 2,
    "answer": "1665",
    "solution": "Number of terms = 30\nSum = 30 × (41 + 70) ÷ 2 = 1665",
    "exam": "MTS - 12 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1694,
    "question": "Which of the following numbers is divisible by both 3 and 8?",
    "options": [
      "4260",
      "4016",
      "4128",
      "3412"
    ],
    "correct": 2,
    "answer": "4128",
    "solution": "4128: digit sum 15 is divisible by 3, last three digits 128 is divisible by 8\n4260 fails 8; 4016 and 3412 fail 3",
    "exam": "MTS - 12 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1695,
    "question": "Which of the following numbers is neither divisible by 4 nor by 9?",
    "options": [
      "3528",
      "3492",
      "2363",
      "3312"
    ],
    "correct": 2,
    "answer": "2363",
    "solution": "2363 is odd, so not divisible by 4\nDigit sum 14 is not divisible by 9\nThe others are divisible by both",
    "exam": "MTS - 12 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1696,
    "question": "68 + 91 − 62 + (43 + 26) − 81 + 37 = ?",
    "options": [
      "122",
      "124",
      "126",
      "128"
    ],
    "correct": 0,
    "answer": "122",
    "solution": "Bracket first: 43 + 26 = 69\n68 + 91 − 62 + 69 − 81 + 37\nAdd the positives: 68 + 91 + 69 + 37 = 265\nSubtract the negatives: 265 − 62 − 81 = 122",
    "exam": "MTS - 12 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1697,
    "question": "67 + 42 ÷ 6 + 33 of 1 − 18 + 24 × 2 − (17) = ?",
    "options": [
      "120",
      "122",
      "124",
      "126"
    ],
    "correct": 0,
    "answer": "120",
    "solution": "Of, division and multiplication first: 33 of 1 = 33, 42 ÷ 6 = 7, 24 × 2 = 48\n67 + 7 + 33 − 18 + 48 − 17\n= 155 − 35 = 120",
    "exam": "MTS - 12 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1698,
    "question": "√(2.25 × 0.01) = ?",
    "options": [
      "0.3",
      "0.15",
      "0.45",
      "0.6"
    ],
    "correct": 1,
    "answer": "0.15",
    "solution": "√2.25 = 1.5 and √0.01 = 0.1\n√(2.25 × 0.01) = 1.5 × 0.1 = 0.15",
    "exam": "MTS - 12 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1699,
    "question": "The difference of squares of two consecutive odd numbers is 88. What is the product of the two numbers?",
    "options": [
      "480",
      "476",
      "489",
      "483"
    ],
    "correct": 3,
    "answer": "483",
    "solution": "Let the numbers be n and n + 2\n(n + 2)² − n² = 4n + 4 = 88, so n = 21\nNumbers are 21 and 23\nProduct = 21 × 23 = 483",
    "exam": "MTS - 12 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1700,
    "question": "How many numbers among 5001, 6003, 7204, 8400 are divisible by 6?",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "Divisible by 6 means even and digit sum divisible by 3\n5001 and 6003 are odd, so no\n7204: digit sum 13, not divisible by 3\n8400: even, digit sum 12, so yes\nOnly 1 number",
    "exam": "MTS - 12 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1701,
    "question": "86 − 42 + 97 − (27 + 22) + 49 × 2 = ?",
    "options": [
      "166",
      "190",
      "170",
      "172"
    ],
    "correct": 1,
    "answer": "190",
    "solution": "Bracket: 27 + 22 = 49; 49 × 2 = 98.\n86 − 42 + 97 − 49 + 98 = 190.",
    "exam": "MTS - 12 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1702,
    "question": "87 + (29 × 1) − 36 + 33 ÷ 3 + 14 − 18 = ?",
    "options": [
      "89",
      "82",
      "90",
      "87"
    ],
    "correct": 3,
    "answer": "87",
    "solution": "29 × 1 = 29; 33 ÷ 3 = 11.\n87 + 29 − 36 + 11 + 14 − 18 = 87.",
    "exam": "MTS - 12 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1703,
    "question": "Arrange the following values in ascending order.\n3 5/6, 26/6, 2 1/2, 22/6",
    "options": [
      "2 1/2 < 26/6 < 3 5/6 < 22/6",
      "3 5/6 < 26/6 < 2 1/2 < 26/6",
      "2 1/2 < 22/6 < 3 5/6 < 26/6",
      "2 1/2 < 22/6 < 26/6 < 3 5/6"
    ],
    "correct": 2,
    "answer": "2 1/2 < 22/6 < 3 5/6 < 26/6",
    "solution": "In sixths: 3 5/6 = 23/6, 2 1/2 = 15/6.\nSo 15/6 < 22/6 < 23/6 < 26/6.\nOrder: 2 1/2 < 22/6 < 3 5/6 < 26/6.",
    "exam": "MTS - 12 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1704,
    "question": "1/(9 + √6) + 1/(9 − √6) = ?",
    "options": [
      "7/24",
      "9/25",
      "6/25",
      "9/19"
    ],
    "correct": 2,
    "answer": "6/25",
    "solution": "Common denominator (9 + √6)(9 − √6) = 81 − 6 = 75.\nNumerator = (9 − √6) + (9 + √6) = 18.\n18/75 = 6/25.",
    "exam": "MTS - 12 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1705,
    "question": "The sum of the three consecutive even numbers is 30. What is the sum of the smallest and the largest of the three numbers?",
    "options": [
      "20",
      "24",
      "26",
      "30"
    ],
    "correct": 0,
    "answer": "20",
    "solution": "Middle number = 30 ÷ 3 = 10, so the numbers are 8, 10, 12.\n8 + 12 = 20.",
    "exam": "MTS - 12 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1706,
    "question": "What is the remainder when 741 is divided by 9?",
    "options": [
      "1",
      "3",
      "0",
      "2"
    ],
    "correct": 1,
    "answer": "3",
    "solution": "Digit sum = 7 + 4 + 1 = 12.\n12 ÷ 9 leaves remainder 3.",
    "exam": "MTS - 12 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1707,
    "question": "28P0 is divisible by 8. Which of the following cannot be the value of P?",
    "options": [
      "0",
      "1",
      "4",
      "8"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "The last three digits 8P0 must be divisible by 8.\n800, 840 and 880 are divisible by 8.\n810 ÷ 8 is not exact, so P cannot be 1.",
    "exam": "MTS - 12 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1708,
    "question": "83 + (82 − 3) − 12 + 61 − 54 + 98 − 11 = ?",
    "options": [
      "244",
      "246",
      "249",
      "255"
    ],
    "correct": 0,
    "answer": "244",
    "solution": "Bracket: 82 − 3 = 79.\n83 + 79 − 12 + 61 − 54 + 98 − 11 = 244.",
    "exam": "MTS - 13 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1709,
    "question": "45 + 68 − (25 + 17) + 96 × 2 − 48 = ?",
    "options": [
      "159",
      "221",
      "215",
      "167"
    ],
    "correct": 2,
    "answer": "215",
    "solution": "Bracket: 25 + 17 = 42; 96 × 2 = 192.\n45 + 68 − 42 + 192 − 48 = 215.",
    "exam": "MTS - 13 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1710,
    "question": "78 + 25 × 2 − (36 ÷ 3) + 44 − 17 + 11 = ?",
    "options": [
      "156",
      "158",
      "154",
      "162"
    ],
    "correct": 2,
    "answer": "154",
    "solution": "25 × 2 = 50; 36 ÷ 3 = 12.\n78 + 50 − 12 + 44 − 17 + 11 = 154.",
    "exam": "MTS - 13 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1711,
    "question": "Find the square root of 0.000625 and express it as a fraction.",
    "options": [
      "1/25",
      "1/35",
      "1/40",
      "1/55"
    ],
    "correct": 2,
    "answer": "1/40",
    "solution": "√0.000625 = 0.025.\n0.025 = 25/1000 = 1/40.",
    "exam": "MTS - 13 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1712,
    "question": "0.007 × 0.005 = ?",
    "options": [
      "0.000035",
      "0.00035",
      "0.035",
      "0.0035"
    ],
    "correct": 0,
    "answer": "0.000035",
    "solution": "7 × 5 = 35.\nThere are 6 decimal places in total, so the product is 0.000035.",
    "exam": "MTS - 13 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1713,
    "question": "√0.25 − ∛0.008 + √0.36 + ⁴√0.0256 = ?",
    "options": [
      "1.3",
      "1.1",
      "1.5",
      "1.7"
    ],
    "correct": 0,
    "answer": "1.3",
    "solution": "√0.25 = 0.5, ∛0.008 = 0.2, √0.36 = 0.6, ⁴√0.0256 = 0.4.\n0.5 − 0.2 + 0.6 + 0.4 = 1.3.",
    "exam": "MTS - 13 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1714,
    "question": "A and B are two positive odd numbers. A × B = 9 and A < B. What is the value of A + B?",
    "options": [
      "7",
      "8",
      "10",
      "12"
    ],
    "correct": 2,
    "answer": "10",
    "solution": "Odd factor pairs of 9: 1 × 9 and 3 × 3.\nA < B, so A = 1, B = 9.\nA + B = 10.",
    "exam": "MTS - 13 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1715,
    "question": "The product of two consecutive positive multiples of 5 is 750. What is the smaller of the two numbers?",
    "options": [
      "30",
      "20",
      "15",
      "25"
    ],
    "correct": 3,
    "answer": "25",
    "solution": "Let the numbers be 5n and 5(n + 1): 25n(n + 1) = 750 → n(n + 1) = 30.\nn = 5, so the numbers are 25 and 30.\nSmaller = 25.",
    "exam": "MTS - 13 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1716,
    "question": "How many numbers among 51, 62, 84, 97 are divisible by 9?",
    "options": [
      "1",
      "0",
      "3",
      "2"
    ],
    "correct": 1,
    "answer": "0",
    "solution": "Digit sums: 6, 8, 12, 16.\nNone is a multiple of 9, so the count is 0.",
    "exam": "MTS - 13 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1717,
    "question": "28P3 is divisible by 9. What is the value of P?",
    "options": [
      "4",
      "5",
      "6",
      "7"
    ],
    "correct": 1,
    "answer": "5",
    "solution": "Digit sum = 2 + 8 + P + 3 = 13 + P.\nIt must be a multiple of 9, so 13 + P = 18 → P = 5.",
    "exam": "MTS - 13 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1718,
    "question": "What is the unit digit of 437 × 729 × 333 = ?",
    "options": [
      "1",
      "3",
      "7",
      "9"
    ],
    "correct": 3,
    "answer": "9",
    "solution": "Use only unit digits: 7 × 9 × 3.\n7 × 9 = 63 → 3; 3 × 3 = 9.\nUnit digit = 9.",
    "exam": "MTS - 4 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1719,
    "question": "88 − 52 + 46 + (24 + 16) × 3 − 62 = ?",
    "options": [
      "130",
      "140",
      "120",
      "150"
    ],
    "correct": 1,
    "answer": "140",
    "solution": "(24 + 16) × 3 = 120.\n88 − 52 + 46 + 120 − 62 = 140.",
    "exam": "MTS - 4 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1720,
    "question": "84 − 42 + 66 − (28 + 22) + 35 × 2 = ?",
    "options": [
      "128",
      "132",
      "130",
      "134"
    ],
    "correct": 0,
    "answer": "128",
    "solution": "Bracket: 28 + 22 = 50; 35 × 2 = 70.\n84 − 42 + 66 − 50 + 70 = 128.",
    "exam": "MTS - 4 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1721,
    "question": "Which of the following values is smaller than 0.65?",
    "options": [
      "0.666… (6 recurring)",
      "0.67",
      "0.644… (4 recurring)",
      "0.70"
    ],
    "correct": 2,
    "answer": "0.644… (4 recurring)",
    "solution": "0.666… > 0.65, 0.67 > 0.65, 0.70 > 0.65.\n0.644… < 0.65.",
    "exam": "MTS - 4 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1722,
    "question": "1/35 + 1/63 + 1/99 + ...... + 1/255 = ?",
    "options": [
      "4/85",
      "6/85",
      "8/85",
      "12/85"
    ],
    "correct": 1,
    "answer": "6/85",
    "solution": "Denominators: 5×7, 7×9, 9×11, ..., 15×17\nEach term 1/(n(n+2)) = (1/2)(1/n − 1/(n+2))\nThe terms telescope: sum = (1/2)(1/5 − 1/17)\n= (1/2) × 12/85 = 6/85",
    "exam": "MTS - 5 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1723,
    "question": "64 × 2 − (28 + 14) + 45 − 36 + 19 = ?",
    "options": [
      "112",
      "114",
      "116",
      "118"
    ],
    "correct": 1,
    "answer": "114",
    "solution": "64 × 2 = 128 and 28 + 14 = 42\n128 − 42 + 45 − 36 + 19\n= 86 + 45 − 36 + 19 = 114",
    "exam": "MTS - 5 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1724,
    "question": "85 − 27 + 56 ÷ 8 + (15 of 4) − 34 + 18 = ?",
    "options": [
      "105",
      "107",
      "109",
      "111"
    ],
    "correct": 2,
    "answer": "109",
    "solution": "56 ÷ 8 = 7 and 15 of 4 = 60\n85 − 27 + 7 + 60 − 34 + 18\n= 170 − 61 = 109",
    "exam": "MTS - 5 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1725,
    "question": "4 + 54 ÷ 2 − (14 of 2) + 25 − 16 + 28 = ?",
    "options": [
      "106",
      "18",
      "40",
      "52"
    ],
    "correct": 2,
    "answer": "40",
    "solution": "54 ÷ 2 = 27 and 14 of 2 = 28\n4 + 27 − 28 + 25 − 16 + 28\n= 84 − 44 = 40",
    "exam": "MTS - 5 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1726,
    "question": "12 3/4 + 4 1/8 − 6 5/8 − 3 1/4 = ?",
    "options": [
      "6",
      "7",
      "7 1/4",
      "8"
    ],
    "correct": 1,
    "answer": "7",
    "solution": "Whole parts: 12 + 4 − 6 − 3 = 7\nFractions: 3/4 + 1/8 − 5/8 − 1/4 = 6/8 + 1/8 − 5/8 − 2/8 = 0\nAnswer = 7",
    "exam": "MTS - 5 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1727,
    "question": "5 × 0.6 + 4.5 × 0.4 + 6 × 0.2 = ?",
    "options": [
      "5.8",
      "6.0",
      "6.2",
      "6.4"
    ],
    "correct": 1,
    "answer": "6.0",
    "solution": "5 × 0.6 = 3, 4.5 × 0.4 = 1.8, 6 × 0.2 = 1.2\n3 + 1.8 + 1.2 = 6.0",
    "exam": "MTS - 5 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1728,
    "question": "The product of two consecutive odd numbers is 323. Which of the following is the smaller of the two numbers?",
    "options": [
      "15",
      "17",
      "19",
      "21"
    ],
    "correct": 1,
    "answer": "17",
    "solution": "x(x + 2) = 323, so (x + 1)² = 324\nx + 1 = 18, x = 17\nNumbers are 17 and 19; smaller is 17",
    "exam": "MTS - 5 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1729,
    "question": "The product of two consecutive even numbers is 288. Which of the following is the larger of the two numbers?",
    "options": [
      "14",
      "16",
      "18",
      "20"
    ],
    "correct": 2,
    "answer": "18",
    "solution": "x(x + 2) = 288, so (x + 1)² = 289\nx + 1 = 17, x = 16\nNumbers are 16 and 18; larger is 18",
    "exam": "MTS - 5 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1730,
    "question": "Two numbers are in the ratio 3:7, and their Highest Common Factor (HCF) is 8. Find the two numbers.",
    "options": [
      "16, 40",
      "24, 56",
      "30, 70",
      "18, 42"
    ],
    "correct": 1,
    "answer": "24, 56",
    "solution": "Numbers are 3k and 7k with HCF k = 8 (3 and 7 are co-prime)\nNumbers = 24 and 56",
    "exam": "MTS - 5 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1731,
    "question": "Find the value of: 8 3/4 + 12 1/4 − 5 1/8",
    "options": [
      "15 3/8",
      "15 5/8",
      "15 7/8",
      "16 1/8"
    ],
    "correct": 2,
    "answer": "15 7/8",
    "solution": "Whole parts: 8 + 12 − 5 = 15\nFractions: 3/4 + 1/4 − 1/8 = 7/8\nAnswer = 15 7/8",
    "exam": "MTS - 5 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1732,
    "question": "(84 + 16) − 48 × 2 + 40 + 12 = ?",
    "options": [
      "52",
      "54",
      "56",
      "58"
    ],
    "correct": 2,
    "answer": "56",
    "solution": "Bracket: 84 + 16 = 100; multiply: 48 × 2 = 96\n100 − 96 + 40 + 12 = 56",
    "exam": "MTS - 5 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1733,
    "question": "65 + 42 − 38 + (25 + 15) × 2 − 60 = ?",
    "options": [
      "85",
      "87",
      "89",
      "91"
    ],
    "correct": 2,
    "answer": "89",
    "solution": "Bracket: 25 + 15 = 40; then 40 × 2 = 80\n65 + 42 − 38 + 80 − 60 = 89",
    "exam": "MTS - 5 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1734,
    "question": "85 − 45 + 36 of 2 + 24 ÷ 4 − (16 × 2) + 20 = ?",
    "options": [
      "102",
      "104",
      "106",
      "108"
    ],
    "correct": 2,
    "answer": "106",
    "solution": "36 of 2 = 72, 24 ÷ 4 = 6, 16 × 2 = 32\n85 − 45 + 72 + 6 − 32 + 20\n= 183 − 77 = 106",
    "exam": "MTS - 5 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1735,
    "question": "92 + 38 − 26 + 44 ÷ 2 + (25 of 1) − 40 = ?",
    "options": [
      "109",
      "111",
      "113",
      "115"
    ],
    "correct": 1,
    "answer": "111",
    "solution": "44 ÷ 2 = 22 and 25 of 1 = 25\n92 + 38 − 26 + 22 + 25 − 40\n= 177 − 66 = 111",
    "exam": "MTS - 5 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1736,
    "question": "88 1/7 + 88 4/7 + 80 2/7 = ?",
    "options": [
      "256 1/7",
      "257",
      "257 2/7",
      "258"
    ],
    "correct": 1,
    "answer": "257",
    "solution": "Whole parts: 88 + 88 + 80 = 256\nFractions: 1/7 + 4/7 + 2/7 = 1\nTotal = 257",
    "exam": "MTS - 5 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1737,
    "question": "[(5.5)³ − (1.5)³ − 24.75] / [(5.5)² − (1.5)² − 5.5] = ?",
    "options": [
      "4 11/90",
      "5 17/90",
      "6 13/90",
      "7 7/90"
    ],
    "correct": 2,
    "answer": "6 13/90",
    "solution": "Numerator = 166.375 − 3.375 − 24.75 = 138.25\nDenominator = 30.25 − 2.25 − 5.5 = 22.5\n138.25 ÷ 22.5 = 553/90 = 6 13/90",
    "exam": "MTS - 5 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1738,
    "question": "√16.81 + 0.1681 + 0.001681 + √0.00001681 = ?",
    "options": [
      "4.273881",
      "4.2881",
      "4.173881",
      "4.283881"
    ],
    "correct": 0,
    "answer": "4.273881",
    "solution": "√16.81 = 4.1 and √0.00001681 = 0.0041\n4.1 + 0.1681 + 0.001681 + 0.0041 = 4.273881",
    "exam": "MTS - 5 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1739,
    "question": "There is a rectangular floor of size 420 cm × 660 cm. The floor is to be tiled with the largest square tiles. How many such tiles will be required?",
    "options": [
      "66",
      "77",
      "88",
      "99"
    ],
    "correct": 1,
    "answer": "77",
    "solution": "Largest tile side = HCF(420, 660) = 60 cm\nTiles = (420 ÷ 60) × (660 ÷ 60) = 7 × 11 = 77",
    "exam": "MTS - 6 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1740,
    "question": "[(√7 + √3)² + (√7 − √3)²] / (5√21) = ?",
    "options": [
      "4√21/21",
      "2√21/21",
      "4√21/5",
      "20√21/21"
    ],
    "correct": 0,
    "answer": "4√21/21",
    "solution": "(a + b)² + (a − b)² = 2(a² + b²)\nNumerator = 2(7 + 3) = 20\n20/(5√21) = 4/√21\nRationalise: 4√21/21",
    "exam": "MTS - 6 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1741,
    "question": "1/(6 + √5) + 1/(6 − √5) = ?",
    "options": [
      "12/31",
      "6/31",
      "10/29",
      "12/35"
    ],
    "correct": 0,
    "answer": "12/31",
    "solution": "Common denominator (6 + √5)(6 − √5) = 36 − 5 = 31\nNumerator = (6 − √5) + (6 + √5) = 12\nValue = 12/31",
    "exam": "MTS - 6 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1742,
    "question": "What is the remainder when 2459 is divided by 8?",
    "options": [
      "1",
      "3",
      "5",
      "7"
    ],
    "correct": 1,
    "answer": "3",
    "solution": "Remainder by 8 depends on the last three digits: 459\n459 = 8 × 57 + 3\nRemainder = 3",
    "exam": "MTS - 6 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1743,
    "question": "Which of the following numbers is neither divisible by 3 nor by 8?",
    "options": [
      "5124",
      "4216",
      "7142",
      "3168"
    ],
    "correct": 2,
    "answer": "7142",
    "solution": "5124: digit sum 12, divisible by 3\n4216: last three digits 216 = 8 × 27, divisible by 8\n3168: digit sum 18, divisible by 3\n7142: digit sum 14 and 142 is not a multiple of 8, so neither",
    "exam": "MTS - 6 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1744,
    "question": "Y = 2500 − X. When Y is divided by 6, 9, and 15, the remainder is 3 in each case. What is the minimum possible positive value of X?",
    "options": [
      "43",
      "87",
      "77",
      "67"
    ],
    "correct": 3,
    "answer": "67",
    "solution": "LCM(6, 9, 15) = 90, so Y = 90k + 3\nFor the smallest X, take the largest Y below 2500\n90 × 27 + 3 = 2433 (next is 2523, too big)\nX = 2500 − 2433 = 67",
    "exam": "MTS - 6 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1745,
    "question": "Arrange the following values in descending order.\n3 1/4, 17/5, 3 3/8, 23/7",
    "options": [
      "17/5 > 3 3/8 > 23/7 > 3 1/4",
      "3 3/8 > 17/5 > 23/7 > 3 1/4",
      "17/5 > 23/7 > 3 3/8 > 3 1/4",
      "17/5 > 3 3/8 > 3 1/4 > 23/7"
    ],
    "correct": 0,
    "answer": "17/5 > 3 3/8 > 23/7 > 3 1/4",
    "solution": "3 1/4 = 3.25, 17/5 = 3.4\n3 3/8 = 3.375, 23/7 ≈ 3.286\nOrder: 3.4 > 3.375 > 3.286 > 3.25\n17/5 > 3 3/8 > 23/7 > 3 1/4",
    "exam": "MTS - 6 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1746,
    "question": "(1 + √5)² + (1 − √5)² − 6 = ?",
    "options": [
      "0",
      "2",
      "4",
      "6"
    ],
    "correct": 3,
    "answer": "6",
    "solution": "(a + b)² + (a − b)² = 2(a² + b²)\n= 2(1 + 5) = 12\n12 − 6 = 6",
    "exam": "MTS - 6 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1747,
    "question": "39P6 is divisible by 3. Which of the following cannot be the value of P?",
    "options": [
      "0",
      "3",
      "6",
      "7"
    ],
    "correct": 3,
    "answer": "7",
    "solution": "Digit sum = 3 + 9 + 6 + P = 18 + P\nThis must be a multiple of 3, so P must be 0, 3, 6 or 9\nP cannot be 7",
    "exam": "MTS - 6 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1748,
    "question": "(4 + √2)² + (4 − √2)² − 20 = ?",
    "options": [
      "12",
      "14",
      "16",
      "10"
    ],
    "correct": 2,
    "answer": "16",
    "solution": "(a + b)² + (a − b)² = 2(a² + b²)\n= 2(16 + 2) = 36\n36 − 20 = 16",
    "exam": "MTS - 6 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1749,
    "question": "If x = √144 ÷ √36 × √49, then what is the value of x²?",
    "options": [
      "121",
      "169",
      "196",
      "225"
    ],
    "correct": 2,
    "answer": "196",
    "solution": "x = 12 ÷ 6 × 7 = 14\nx² = 196",
    "exam": "MTS - 6 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1750,
    "question": "(√3 + √2) + 1/(√3 − √2) = ?",
    "options": [
      "3/2(√3 + √2)",
      "5/2(√3 + √2)",
      "1/2(√3 + √2)",
      "2(√3 + √2)"
    ],
    "correct": 3,
    "answer": "2(√3 + √2)",
    "solution": "1/(√3 − √2) = (√3 + √2)/(3 − 2) = √3 + √2\nSum = 2(√3 + √2)",
    "exam": "MTS - 6 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1751,
    "question": "11² + 12² + 13² + ⋯ + 45² = ?",
    "options": [
      "31020",
      "33030",
      "32020",
      "31010"
    ],
    "correct": 3,
    "answer": "31010",
    "solution": "Sum of squares 1 to n = n(n + 1)(2n + 1)/6\n1 to 45: 45 × 46 × 91/6 = 31395\n1 to 10: 10 × 11 × 21/6 = 385\nRequired = 31395 − 385 = 31010",
    "exam": "MTS - 6 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1752,
    "question": "1/(6 + √3) + 1/(6 − √3) = ?",
    "options": [
      "5/11",
      "7/13",
      "4/11",
      "9/11"
    ],
    "correct": 2,
    "answer": "4/11",
    "solution": "Denominator (6 + √3)(6 − √3) = 36 − 3 = 33\nNumerator = 12\n12/33 = 4/11",
    "exam": "MTS - 6 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1753,
    "question": "The product of three consecutive odd numbers is 693. What is the sum of the largest and the smallest of the three numbers?",
    "options": [
      "18",
      "14",
      "15",
      "17"
    ],
    "correct": 0,
    "answer": "18",
    "solution": "693 = 7 × 9 × 11\nSmallest + largest = 7 + 11 = 18",
    "exam": "MTS - 6 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1754,
    "question": "Arrange the following values in descending order:\n3 5/6, 25/6, 3 1/2, 22/6",
    "options": [
      "25/6 > 3 5/6 > 3 1/2 > 22/6",
      "25/6 > 3 5/6 > 22/6 > 3 1/2",
      "25/6 > 22/6 > 3 5/6 > 4 1/2",
      "25/6 > 22/6 > 3 5/6 > 3 1/2"
    ],
    "correct": 1,
    "answer": "25/6 > 3 5/6 > 22/6 > 3 1/2",
    "solution": "Write all in sixths: 3 5/6 = 23/6, 3 1/2 = 21/6\nCompare 25/6, 23/6, 22/6, 21/6\nOrder: 25/6 > 3 5/6 > 22/6 > 3 1/2",
    "exam": "MTS - 6 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1755,
    "question": "Which least number should be subtracted from 5678 to make it divisible by 6?",
    "options": [
      "4",
      "5",
      "3",
      "2"
    ],
    "correct": 3,
    "answer": "2",
    "solution": "5678 ÷ 6 = 946 remainder 2\nSubtract 2 to get 5676, which is divisible by 6",
    "exam": "MTS - 6 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1756,
    "question": "Which of the following is greater than 84/108?",
    "options": [
      "42/60",
      "70/80",
      "14/25",
      "21/40"
    ],
    "correct": 1,
    "answer": "70/80",
    "solution": "84/108 = 7/9 ≈ 0.778\n42/60 = 0.7, 70/80 = 0.875, 14/25 = 0.56, 21/40 = 0.525\nOnly 70/80 is greater",
    "exam": "MTS - 9 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1757,
    "question": "Which of the following number is divisible by both 3 and 4?",
    "options": [
      "8235",
      "8491",
      "10320",
      "7582"
    ],
    "correct": 2,
    "answer": "10320",
    "solution": "Divisible by 4: last two digits divisible by 4; only 10320 (20) qualifies\nDigit sum of 10320 = 6, divisible by 3\nAnswer: 10320",
    "exam": "MTS - 9 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1758,
    "question": "91 + (28 × 1) − 34 + 29 + 17 + 1 − 26 = ?",
    "options": [
      "106",
      "107",
      "109",
      "111"
    ],
    "correct": 0,
    "answer": "106",
    "solution": "28 × 1 = 28\nPositives: 91 + 28 + 29 + 17 + 1 = 166\n166 − 34 − 26 = 106",
    "exam": "MTS - 9 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1759,
    "question": "10.5(9.75 − 4.25 − 3.50) = ?",
    "options": [
      "8.0",
      "7.75",
      "21",
      "8.25"
    ],
    "correct": 2,
    "answer": "21",
    "solution": "Bracket: 9.75 − 4.25 − 3.50 = 2\n10.5 × 2 = 21",
    "exam": "MTS - 9 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1760,
    "question": "47 + 58 − 39 + 66 × 2 − (29 + 12) = ?",
    "options": [
      "157",
      "159",
      "161",
      "163"
    ],
    "correct": 0,
    "answer": "157",
    "solution": "66 × 2 = 132 and 29 + 12 = 41\n47 + 58 − 39 + 132 − 41 = 157",
    "exam": "MTS - 9 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1761,
    "question": "71 + 36 − (28 + 14) + 95 − 53 + 24 = ?",
    "options": [
      "131",
      "133",
      "135",
      "137"
    ],
    "correct": 0,
    "answer": "131",
    "solution": "Bracket: 28 + 14 = 42\n71 + 36 − 42 + 95 − 53 + 24\n= 226 − 95 = 131",
    "exam": "MTS - 9 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1762,
    "question": "The product of two consecutive odd numbers is 323. What is the sum of the two numbers?",
    "options": [
      "36",
      "34",
      "38",
      "30"
    ],
    "correct": 0,
    "answer": "36",
    "solution": "x(x + 2) = 323, so (x + 1)² = 324 and x + 1 = 18\nNumbers are 17 and 19\nSum = 36",
    "exam": "MTS - 9 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1763,
    "question": "Which of the following number is NOT divisible by 4?",
    "options": [
      "4844",
      "4732",
      "4612",
      "4951"
    ],
    "correct": 3,
    "answer": "4951",
    "solution": "Check the last two digits: 44, 32, 12 are divisible by 4\n4951 is odd, so it is not divisible by 4",
    "exam": "MTS - 9 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1764,
    "question": "A three-digit number is such that the sum of the number and its square root is 132. Find the number.",
    "options": [
      "111",
      "101",
      "121",
      "123"
    ],
    "correct": 2,
    "answer": "121",
    "solution": "Let √n = k, so k² + k = 132\nk = 11 (11 × 12 = 132)\nn = 121",
    "exam": "MTS - 9 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1765,
    "question": "Which of the following is smaller than 0.79?",
    "options": [
      "0.81",
      "0.88",
      "0.77",
      "0.82"
    ],
    "correct": 2,
    "answer": "0.77",
    "solution": "0.81, 0.88 and 0.82 are all greater than 0.79\nOnly 0.77 is smaller",
    "exam": "MTS - 9 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1766,
    "question": "Find the approximate value of: (270.12 × ∛215.97)/(2.96 × √80.93) − (9.92 + 3.08)/√168.91",
    "options": [
      "59",
      "26",
      "112",
      "89"
    ],
    "correct": 0,
    "answer": "59",
    "solution": "Round: ∛215.97 ≈ 6, √80.93 ≈ 9, √168.91 ≈ 13\nFirst part ≈ (270 × 6)/(3 × 9) = 1620/27 = 60\nSecond part ≈ 13/13 = 1\nValue ≈ 60 − 1 = 59",
    "exam": "MTS - 9 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 1767,
    "question": "88 + 26 − 42 + (17 × 2) + 33 + 3 − 14 = ?",
    "options": [
      "122",
      "104",
      "112",
      "128"
    ],
    "correct": 3,
    "answer": "128",
    "solution": "17 × 2 = 34\nPositives: 88 + 26 + 34 + 33 + 3 = 184\n184 − 42 − 14 = 128",
    "exam": "MTS - 9 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1768,
    "question": "What is the remainder when 5837 is divided by 11?",
    "options": [
      "1",
      "3",
      "7",
      "9"
    ],
    "correct": 2,
    "answer": "7",
    "solution": "11 × 530 = 5830\n5837 − 5830 = 7\nRemainder = 7",
    "exam": "MTS - 9 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1769,
    "question": "93 + 74 − 58 + (33 + 18) × 2 − 102 = ?",
    "options": [
      "127",
      "109",
      "131",
      "133"
    ],
    "correct": 1,
    "answer": "109",
    "solution": "(33 + 18) × 2 = 51 × 2 = 102\n93 + 74 − 58 + 102 − 102 = 109",
    "exam": "MTS - 9 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1770,
    "question": "95P9 is divisible by 11. What is the value of P?",
    "options": [
      "3",
      "5",
      "7",
      "9"
    ],
    "correct": 1,
    "answer": "5",
    "solution": "Rule for 11: difference of alternate digit sums is 0 or a multiple of 11\n(9 + P) − (5 + 9) = P − 5 = 0\nP = 5",
    "exam": "MTS - 9 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1771,
    "question": "The sum of the three consecutive even numbers is 42. What is the smallest of the three numbers?",
    "options": [
      "10",
      "14",
      "12",
      "8"
    ],
    "correct": 2,
    "answer": "12",
    "solution": "Middle number = 42 ÷ 3 = 14\nNumbers: 12, 14, 16\nSmallest = 12",
    "exam": "MTS - 9 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1772,
    "question": "7 3/5 + 6 2/5 − 3 1/5 − 5 4/5 = ?",
    "options": [
      "8",
      "6",
      "5",
      "7"
    ],
    "correct": 2,
    "answer": "5",
    "solution": "Whole parts: 7 + 6 − 3 − 5 = 5\nFraction parts: 3/5 + 2/5 − 1/5 − 4/5 = 0\nTotal = 5",
    "exam": "MTS - 9 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1773,
    "question": "Which of the following options will have sum as 7/8?",
    "options": [
      "1/8 + 1/2",
      "1/2 + 3/8",
      "1/2 + 1/4",
      "3/4 + 1/4"
    ],
    "correct": 1,
    "answer": "1/2 + 3/8",
    "solution": "1/2 + 3/8 = 4/8 + 3/8 = 7/8\nOthers: 5/8, 3/4 and 1",
    "exam": "MTS - 9 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1774,
    "question": "(√8 + √50) ÷ √18 = ?",
    "options": [
      "5/3",
      "9/7",
      "7/3",
      "5/11"
    ],
    "correct": 2,
    "answer": "7/3",
    "solution": "√8 = 2√2, √50 = 5√2, √18 = 3√2\n(2√2 + 5√2) ÷ 3√2 = 7√2 ÷ 3√2\n= 7/3",
    "exam": "MTS - 9 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1775,
    "question": "Which of the following numbers is neither divisible by 3 nor by 11?",
    "options": [
      "3234",
      "2871",
      "4567",
      "3003"
    ],
    "correct": 2,
    "answer": "4567",
    "solution": "4567: digit sum = 22, not divisible by 3\nAlternate sum = 7 − 6 + 5 − 4 = 2, not divisible by 11\n3234, 2871 and 3003 are divisible by both 3 and 11.",
    "exam": "MTS - 9 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1776,
    "question": "The difference of squares of two consecutive odd numbers is 64. What is the smaller of the two numbers?",
    "options": [
      "17",
      "15",
      "13",
      "11"
    ],
    "correct": 1,
    "answer": "15",
    "solution": "Let the numbers be n and n + 2.\n(n + 2)² − n² = 4n + 4 = 64\nn = 15",
    "exam": "MTS - 9 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1777,
    "question": "72 + 28 − (22 ÷ 2) + 33 × 1 + 19 − 16 = ?",
    "options": [
      "130",
      "135",
      "125",
      "139"
    ],
    "correct": 2,
    "answer": "125",
    "solution": "22 ÷ 2 = 11 and 33 × 1 = 33\n72 + 28 − 11 + 33 + 19 − 16\n= 125",
    "exam": "MTS - 9 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 1778,
    "question": "96 + 58 − 63 + (35 + 17) × 2 − 89 = ?",
    "options": [
      "102",
      "106",
      "108",
      "128"
    ],
    "correct": 1,
    "answer": "106",
    "solution": "(35 + 17) × 2 = 52 × 2 = 104\n96 + 58 − 63 + 104 − 89\n= 106",
    "exam": "MTS - 9 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  }
];

export const easyMcqQuestions = [];



export const mcqQuestions = [];
