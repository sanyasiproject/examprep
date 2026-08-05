export const theory = [
  {
    title: "Arithmetic (AP) Series",
    content: `An Arithmetic series is one where the **difference between consecutive terms is constant**. This constant is called the common difference (d).

**Example:** 2, 5, 8, 11, 14, ... (d = 3)
**Example (descending):** 50, 44, 38, 32, ... (d = -6)

**nth term:** Tₙ = a + (n-1)d, where a = first term.
**Sum of n terms:** Sₙ = n/2 × [2a + (n-1)d]

**How to spot it:** Subtract each term from the next. If the result is the same value every time, it is an AP.
2, 5, 8, 11, 14 → differences: 3, 3, 3, 3 ✓ Confirmed AP.

**Exam tip:** AP series are the most common "easy" reasoning series — always check simple addition/subtraction first before trying anything complex.`
  },
  {
    title: "Geometric (GP) Series",
    content: `A Geometric series is one where **each term is obtained by multiplying (or dividing) the previous term by a fixed number**, called the common ratio (r).

**Example (multiply):** 3, 6, 12, 24, 48 (r = 2)
**Example (divide):** 640, 320, 160, 80 (r = 1/2)

**nth term:** Tₙ = a × r^(n-1)
**Sum of n terms:** Sₙ = a(rⁿ-1)/(r-1), for r ≠ 1

**How to spot it:** Divide each term by the previous one. If the ratio is constant, it is a GP.
3, 6, 12, 24 → ratios: 2, 2, 2 ✓ Confirmed GP.

**Exam tip:** Watch for GP series where the ratio itself is a fraction (e.g., x1.5) — these are often mistaken for "irregular" series.`
  },
  {
    title: "Square Series",
    content: `A Square series consists of **perfect squares** of consecutive (or skip-pattern) integers, sometimes with a constant added or subtracted.

**Pure squares:** 1, 4, 9, 16, 25, 36 → 1², 2², 3², 4², 5², 6²
**Squares + constant:** 2, 5, 10, 17, 26 → n² + 1 for n = 1,2,3,4,5
**Squares - constant:** 0, 3, 8, 15, 24 → n² - 1

**How to spot it:** Take the square root of each term (approximately). If they come out as consecutive integers (or very close to it after adjusting a constant), it's a square series.

**Quick check table of squares (memorize up to 30):**
1,4,9,16,25,36,49,64,81,100,121,144,169,196,225,256,289,324,361,400,441,484,529,576,625,676,729,784,841,900

**Exam tip:** If terms grow moderately fast and are close to a square value ±1, ±2, ±3, suspect a squares-based series immediately.`
  },
  {
    title: "Cube Series",
    content: `A Cube series consists of **perfect cubes** of consecutive integers, often with a constant offset.

**Pure cubes:** 1, 8, 27, 64, 125 → 1³, 2³, 3³, 4³, 5³
**Cubes + constant:** 2, 9, 28, 65, 126 → n³ + 1
**Cubes - constant:** 0, 7, 26, 63, 124 → n³ - 1

**Quick check table of cubes (memorize up to 15):**
1,8,27,64,125,216,343,512,729,1000,1331,1728,2197,2744,3375

**How to spot it:** Terms grow very fast (much faster than squares). Try cube-rooting mentally — if it lands near a whole number, it's a cube series.

**Exam tip:** Cube series terms roughly triple/quadruple in size between consecutive terms for small n — this rapid growth is a giveaway.`
  },
  {
    title: "Fibonacci-type Series",
    content: `In a Fibonacci-type series, **each term (from the third onward) is the sum of the two preceding terms**.

**Classic Fibonacci:** 1, 1, 2, 3, 5, 8, 13, 21, ...
**Generalized (Lucas-type) with different seeds:** 2, 5, 7, 12, 19, 31, ... (2+5=7, 5+7=12, 7+12=19...)

**How to spot it:** Check if Term(n) = Term(n-1) + Term(n-2) for the last two or three terms shown. This is the single most reliable check.

**Exam tip:** Fibonacci-type series can start with ANY two numbers — don't assume it must start with 1,1. Always verify by adding the last two given terms and checking if it matches the next given term.`
  },
  {
    title: "Prime Number Series",
    content: `A Prime series lists **prime numbers** in order, or applies a simple operation to consecutive primes.

**Pure primes:** 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47...
**Primes + constant:** 3, 4, 6, 8, 12, 14 → prime + 1

**How to spot it:** Check each term for divisibility by small numbers (2, 3, 5, 7). If none divide it (other than 1 and itself), it's prime.

**Exam tip:** Memorize primes up to 100 — this saves crucial seconds:
2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97`
  },
  {
    title: "Alternating (Interleaved) Series",
    content: `An Alternating series is actually **two (or more) independent series merged together**, occupying alternate positions.

**Example:** 1, 10, 3, 30, 5, 50, 7, 70
Odd positions (1st, 3rd, 5th, 7th): 1, 3, 5, 7 → AP with d = 2
Even positions (2nd, 4th, 6th, 8th): 10, 30, 50, 70 → AP with d = 20

**How to spot it:** If a series looks irregular when read straight through, split it into odd-position terms and even-position terms and analyze each separately.

**Exam tip:** This is one of the most commonly missed patterns. Whenever a series looks "random" at first glance but has an even number of terms, ALWAYS try splitting into two sub-series before giving up.`
  },
  {
    title: "Mixed / Combined Operations Series",
    content: `In this type, the series is built by **applying a repeating (or evolving) sequence of arithmetic operations** — addition, subtraction, multiplication, division — one after another.

**Example (repeating operation cycle):** Start at 5: +2, ×3, +2, ×3... → 5, 7, 21, 23, 69
**Example (evolving operations):** Start at 2: +3, ×2, +4, ×2, +5... → 2, 5, 10, 14, 28

**How to spot it:** Compute the operation needed to go from each term to the next (subtract to check addition, divide to check multiplication). Look for a repeating pattern of operations, or one where the added/multiplied value itself increases predictably.

**Exam tip:** Write the operation below each gap between terms. This visual mapping instantly reveals repeating or evolving operation cycles.`
  },
  {
    title: "Difference of Differences (Second-Order Patterns)",
    content: `Sometimes the **first differences** between terms are not constant, but the **differences of those differences (2nd order differences)** form a clear pattern (constant, AP, or GP).

**Example (2nd difference constant → quadratic series):** 2, 3, 6, 11, 18, 27
1st differences: 1, 3, 5, 7, 9 (these form an AP with d=2)
2nd differences: 2, 2, 2, 2 (constant) → confirms a quadratic (n²-type) series

**Example (2nd difference is GP):** 1, 2, 4, 9, 20, 43
1st differences: 1, 2, 5, 11, 23
Check ratios/differences of these: not obviously constant — such series usually hint at n×2ⁿ or similar exponential-linear combos.

**How to spot it:** If subtracting consecutive terms once doesn't give a clean pattern, subtract AGAIN (differences of differences). Most "hard" number series in exams are solved this way.`
  },
  {
    title: "Product Series",
    content: `A Product series is formed by **multiplying two related numbers together** for each term — commonly consecutive integers.

**Example:** 2, 6, 12, 20, 30, 42 → 1×2, 2×3, 3×4, 4×5, 5×6, 6×7
**Example (skip pattern):** 3, 15, 35, 63 → 1×3, 3×5, 5×7, 7×9 (odd numbers multiplied in pairs)

**How to spot it:** Try factorizing each term into two close integers. If n×(n+1) or similar consistently works, it's a product series.

**Exam tip:** n×(n+1) series values are: 2, 6, 12, 20, 30, 42, 56, 72, 90, 110 — memorizing this list speeds up recognition dramatically.`
  },
  {
    title: "Power Series",
    content: `A Power series involves terms of the form **n², n³, 2ⁿ, 3ⁿ**, etc., possibly combined with a coefficient or constant.

**Example (n² × constant):** 3, 12, 27, 48, 75 → 3×1², 3×2², 3×3², 3×4², 3×5²
**Example (2ⁿ based):** 2, 4, 8, 16, 32, 64 → 2¹, 2², 2³, 2⁴, 2⁵, 2⁶
**Example (n² + n³ combined):** 2, 12, 36, 80 → n² + n³ for n=1,2,3,4

**How to spot it:** Check the growth rate. If terms roughly double each time, suspect 2ⁿ. If they grow quadratically (differences increase linearly), suspect n². If they grow very fast, suspect n³ or higher powers.`
  },
  {
    title: "Two-Step Operation Series",
    content: `A Two-Step series applies **two operations in sequence** to get from one term to the next — typically "multiply then add" or "add then multiply."

**Example (×2 +1):** 1, 3, 7, 15, 31, 63 → each term = previous×2 + 1
**Example (×3 +2, constant rule):** 1, 5, 17, 53 → previous×3 + 2
**Example (evolving rule):** 2, 5, 16, 51 → ×2+1, ×3+1, ×3+3... (multiplier changes)

**How to spot it:** Try Tₙ₊₁ = Tₙ × k + c for small integer values of k (2 or 3) and solve for c using the first two terms, then verify with the third.

**Exam tip:** These are extremely common in Mains-level series questions. Always test ×2, ×3 first since most setters use small integer multipliers.`
  },
  {
    title: "Triangular Number Series",
    content: `Triangular numbers represent the sum of the first n natural numbers: **Tₙ = n(n+1)/2**.

**Series:** 1, 3, 6, 10, 15, 21, 28, 36, 45, 55...

**Key property:** The difference between consecutive triangular numbers increases by 1 each time:
1→3 (diff 2), 3→6 (diff 3), 6→10 (diff 4), 10→15 (diff 5)...

**How to spot it:** If the first differences themselves form a simple AP with common difference 1 (i.e., 2,3,4,5,6...), it is very likely a triangular number series.

**Exam tip:** Triangular numbers up to T₁₅: 1,3,6,10,15,21,28,36,45,55,66,78,91,105,120 — memorize the first 10.`
  },
  {
    title: "Factorial-based Series",
    content: `A Factorial series uses **n! (n factorial) = n × (n-1) × (n-2) × ... × 1**.

**Series:** 1, 2, 6, 24, 120, 720, 5040
(1!, 2!, 3!, 4!, 5!, 6!, 7!)

**Key values to memorize:**
1! = 1, 2! = 2, 3! = 6, 4! = 24, 5! = 120, 6! = 720, 7! = 5040, 8! = 40320

**How to spot it:** Factorial series grow EXTREMELY fast — much faster than cubes or exponentials. If the ratio between consecutive terms itself increases (2, 3, 4, 5...) rather than staying constant, it's factorial-based.

**Exam tip:** Check ratio of consecutive terms: 2/1=2, 6/2=3, 24/6=4, 120/24=5 — the ratio increasing by exactly 1 each time confirms factorials.`
  },
  {
    title: "Wrong Number / Odd One Out Series",
    content: `In "Find the wrong number" questions, a series is given where **one term has been deliberately altered** to break an otherwise clear pattern. Your job is to identify which term doesn't fit.

**Approach:**
1. First identify the type of series from the majority of terms that DO follow a pattern (AP, GP, squares, cubes, etc.)
2. Compute what each term "should be" based on that pattern.
3. Compare to find the term that deviates.

**Example:** 3, 8, 15, 24, 34, 48
Check as n²-1 pattern (n=2,3,4,5,6,7): 3, 8, 15, 24, 35, 48
The 5th term should be 35, but is given as 34 → **34 is wrong**.

**Exam tip:** Never assume the FIRST term is wrong — start pattern-checking from the terms that clearly agree with each other, then work outward to spot the outlier.`
  },
  {
    title: "Letter Series / Alpha-Numeric Series",
    content: `Letter series apply numeric patterns to the alphabet, where **A=1, B=2, C=3, ... Z=26** (position values).

**Example:** B, D, F, H, J → 2, 4, 6, 8, 10 (AP with d=2, i.e., skip one letter each time)
**Example (reverse):** Z, X, V, T → 26, 24, 22, 20 (AP with d=-2)

**How to spot it:** Convert each letter to its numeric position, then treat it exactly like a number series (check AP, GP, squares, etc.). Convert the final numeric answer back to a letter.

**Wrap-around rule:** If a computed value exceeds 26, subtract 26 to wrap around (e.g., position 29 = letter C, since 29-26=3).

**Exam tip:** Always write the numeric equivalents below the letters first — solving letter series mentally without conversion causes most errors.`
  },
  {
    title: "Combination Series (Multiple Operations Per Step)",
    content: `The most advanced series type combines **several techniques within a single series** — for example, alternating between two different sub-series types, or applying a second-order difference pattern to what looks like a simple series.

**Example (square + prime combo):** 3, 7, 14, 23, 36 → n² + nth prime
n=1: 1+2=3, n=2: 4+3=7, n=3: 9+5=14, n=4: 16+7=23, n=5: 25+11=36

**Example (three-way interleave):** 1, 10, 100, 3, 12, 102, 5, 14, 104...
Series A (positions 1,4,7): 1,3,5 (+2)
Series B (positions 2,5,8): 10,12,14 (+2)
Series C (positions 3,6,9): 100,102,104 (+2)

**Exam tip:** For "Very Hard" series questions, always try: (a) splitting into 2 or 3 interleaved series, (b) checking 2nd order differences, (c) checking combinations of squares/cubes/primes — in that order, since these cover 90% of tricky patterns.`
  }
];

export const formulas = [
  { name: "AP nth term", formula: "Tₙ = a + (n-1)d", note: "a = first term, d = common difference" },
  { name: "AP sum of n terms", formula: "Sₙ = n/2 × [2a + (n-1)d]", note: "Useful for series-sum based questions" },
  { name: "GP nth term", formula: "Tₙ = a × r^(n-1)", note: "r = common ratio" },
  { name: "GP sum of n terms", formula: "Sₙ = a(rⁿ-1)/(r-1)", note: "For r ≠ 1" },
  { name: "First difference method", formula: "d₁ = T₂-T₁, d₂ = T₃-T₂, ...", note: "If d₁=d₂=d₃..., series is AP" },
  { name: "Second difference method", formula: "D₁ = d₂-d₁, D₂ = d₃-d₂, ...", note: "If D₁=D₂=..., series is quadratic (n²-type)" },
  { name: "Ratio method", formula: "r = T₂/T₁ = T₃/T₂ = ...", note: "Constant ratio confirms GP" },
  { name: "Perfect square check", formula: "√n is a whole number", note: "Check by estimating nearest square root" },
  { name: "Perfect cube check", formula: "∛n is a whole number", note: "Cubes grow much faster than squares" },
  { name: "Squares table", formula: "1,4,9,16,25,36,49,64,81,100...", note: "Memorize up to 30² = 900" },
  { name: "Cubes table", formula: "1,8,27,64,125,216,343,512,729,1000", note: "Memorize up to 10³" },
  { name: "Fibonacci rule", formula: "Tₙ = Tₙ₋₁ + Tₙ₋₂", note: "Each term = sum of previous two" },
  { name: "Triangular number", formula: "Tₙ = n(n+1)/2", note: "1,3,6,10,15,21,28... differences increase by 1" },
  { name: "Factorial", formula: "n! = n×(n-1)×...×1", note: "1,2,6,24,120,720,5040 — ratio increases by 1 each step" },
  { name: "Product of consecutive integers", formula: "Tₙ = n(n+1)", note: "2,6,12,20,30,42... (also = 2× triangular number)" },
  { name: "Prime check", formula: "No divisor other than 1 and itself", note: "Test divisibility by 2,3,5,7 first" },
  { name: "Alternating series split", formula: "Odd positions & Even positions analyzed separately", note: "Use whenever a series looks irregular but has even term count" },
  { name: "Letter-to-number conversion", formula: "A=1, B=2, ..., Z=26", note: "Convert letters to numbers before pattern-checking" },
  { name: "Wrap-around rule (letters)", formula: "If value > 26, subtract 26", note: "position 29 → 29-26 = 3 → C" },
  { name: "Two-step series rule", formula: "Tₙ₊₁ = Tₙ × k + c", note: "Try k=2 or k=3 first, solve for c" },
  { name: "n² × constant series", formula: "Tₙ = c × n²", note: "Growth pattern: c, 4c, 9c, 16c, 25c..." },
  { name: "n³ ± constant series", formula: "Tₙ = n³ ± c", note: "Very fast growth confirms cube-based series" },
  { name: "Power of 2 series", formula: "Tₙ = a × 2ⁿ", note: "Each term exactly doubles the previous" },
  { name: "Wrong number detection", formula: "Compute expected Tₙ from majority pattern, compare", note: "The term that deviates from the fitted formula is 'wrong'" },
  { name: "Combined operation tracking", formula: "Write operation (+,-,×,÷) below each gap", note: "Reveals repeating or evolving operation cycles instantly" },
  { name: "Square + Prime combo", formula: "Tₙ = n² + Pₙ (Pₙ = nth prime)", note: "Common in Very Hard combination series" },
  { name: "Three-way interleave check", formula: "Split into positions (1,4,7...), (2,5,8...), (3,6,9...)", note: "Use when series has multiples of 3 terms and looks irregular" },
  { name: "Quadratic nth term (general)", formula: "Tₙ = An² + Bn + C", note: "Fit using 3 known terms if 2nd differences are constant" }
];

export const sampleQuestions = [
  {
    id: 1,
    difficulty: "Easy",
    question: "Find the next term: 7, 12, 17, 22, 27, ?",
    solution: `Check differences: 12-7=5, 17-12=5, 22-17=5, 27-22=5.
Constant difference of **5** confirms this is an Arithmetic series.

Next term = 27 + 5 = **32**

**Answer: 32**`,
    answer: "32"
  },
  {
    id: 2,
    difficulty: "Easy",
    question: "Find the next term: 4, 12, 36, 108, ?",
    solution: `Check ratios: 12/4=3, 36/12=3, 108/36=3.
Constant ratio of **3** confirms this is a Geometric series.

Next term = 108 × 3 = **324**

**Answer: 324**`,
    answer: "324"
  },
  {
    id: 3,
    difficulty: "Medium",
    question: "Find the next term: 2, 5, 10, 17, 26, ?",
    solution: `Check first differences: 5-2=3, 10-5=5, 17-10=7, 26-17=9.
These differences (3,5,7,9) form an AP with common difference 2 — this is a quadratic (n²-type) series.

Recognize the pattern: n² + 1 for n = 1,2,3,4,5:
1²+1=2, 2²+1=5, 3²+1=10, 4²+1=17, 5²+1=26 ✓ Confirmed.

Next term (n=6): 6² + 1 = 36 + 1 = **37**

**Answer: 37**`,
    answer: "37"
  },
  {
    id: 4,
    difficulty: "Medium",
    question: "Find the next term: 1, 1, 2, 3, 5, 8, 13, ?",
    solution: `Check Fibonacci rule: Tₙ = Tₙ₋₁ + Tₙ₋₂
1+1=2 ✓, 1+2=3 ✓, 2+3=5 ✓, 3+5=8 ✓, 5+8=13 ✓

Next term = 8 + 13 = **21**

**Answer: 21**`,
    answer: "21"
  },
  {
    id: 5,
    difficulty: "Medium",
    question: "Find the next term: 1, 10, 3, 30, 5, 50, 7, ?",
    solution: `This series looks irregular at first — split into odd and even positioned terms.

Odd positions (1st,3rd,5th,7th): 1, 3, 5, 7 → AP with common difference 2.
Even positions (2nd,4th,6th): 10, 30, 50 → AP with common difference 20.

The 8th term (an even position) continues the second series: 10, 30, 50, ?
Next value = 50 + 20 = **70**

**Answer: 70**`,
    answer: "70"
  },
  {
    id: 6,
    difficulty: "Hard",
    question: "Find the wrong number in the series: 5, 26, 63, 122, 214, 342",
    solution: `Try fitting to n³ + 1 for n = 2,3,4,5,6,7:
2³+1=9 — doesn't match 5. Try n starting from 1: 1³+... let's check differences instead.

Differences: 26-5=21, 63-26=37, 122-63=59, 214-122=92, 342-214=128
Second differences: 37-21=16, 59-37=22, 92-59=33, 128-92=36 — not clean.

Try n³+4 for n=1,2,3,4,5,6: 5, 12, 31, 68, 129, 220 — doesn't match either.

Try n³-1 for n=2,3,4,5,6,7: 7, 26, 63, 124, 215, 342
Compare to given: 5, 26, 63, 122, 214, 342
Position 1: should be 7, given 5 — but let's check other positions too since only ONE should be wrong.
Position 4: should be 124, given 122 (differs by 2)
Position 5: should be 215, given 214 (differs by 1)

Since positions 2,3,6 match exactly (26, 63, 342), the pattern n³-1 (n=2..7) is confirmed as: 7,26,63,124,215,342.
The given first term is 5 instead of 7 — **5 is the wrong number** (should be 7).

**Answer: 5 (should be 7)**`,
    answer: "5 (should be 7)"
  },
  {
    id: 7,
    difficulty: "Hard",
    question: "Find the next term: 2, 3, 6, 11, 18, 27, ?",
    solution: `Check first differences: 3-2=1, 6-3=3, 11-6=5, 18-11=7, 27-18=9
These differences (1,3,5,7,9) form an AP with common difference 2 — confirming a quadratic series with constant 2nd difference.

Next difference = 9 + 2 = 11
Next term = 27 + 11 = **38**

Verification via formula: Tₙ = n² - 2n + 3
n=1: 1-2+3=2 ✓, n=2: 4-4+3=3 ✓, n=3: 9-6+3=6 ✓, n=4: 16-8+3=11 ✓, n=5: 25-10+3=18 ✓, n=6: 36-12+3=27 ✓
n=7: 49-14+3=38 ✓ Matches the difference-method prediction.

**Answer: 38**`,
    answer: "38"
  },
  {
    id: 8,
    difficulty: "Very Hard",
    question: "Find the next term: 3, 7, 14, 23, 36, ?",
    solution: `Try the combination pattern Tₙ = n² + (nth prime):
n=1: 1² + 2 (1st prime) = 1+2 = 3 ✓
n=2: 2² + 3 (2nd prime) = 4+3 = 7 ✓
n=3: 3² + 5 (3rd prime) = 9+5 = 14 ✓
n=4: 4² + 7 (4th prime) = 16+7 = 23 ✓
n=5: 5² + 11 (5th prime) = 25+11 = 36 ✓

All terms match — pattern confirmed as n² + nth prime.

Next term (n=6): 6² + 13 (6th prime) = 36 + 13 = **49**

**Answer: 49**`,
    answer: "49"
  },
  {
    id: 9,
    difficulty: "Very Hard",
    question: "Find the next term: 1, 10, 100, 3, 12, 102, 5, 14, ?",
    solution: `This series looks irregular when read straight through, but it has 9 terms shown — a multiple of 3. This is a strong hint to split it into THREE interleaved sub-series (every 3rd term belongs together).

**Series A (positions 1, 4, 7):** 1, 3, 5 → AP with common difference 2
**Series B (positions 2, 5, 8):** 10, 12, 14 → AP with common difference 2
**Series C (positions 3, 6, 9):** 100, 102, ? → AP with common difference 2

The 9th term belongs to Series C: 100, 102, ?
Next term = 102 + 2 = **104**

**Verification:** Each of the three sub-series independently increases by exactly 2 — a clean, consistent pattern confirming the split was correct.

**Answer: 104**

**Note:** Whenever a series looks "random" but has a term count divisible by 2 or 3, always test for interleaved sub-series before assuming it's unsolvable.`,
    answer: "104"
  }
];


export const easyMcqQuestions = [
  {
    id: 1,
    difficulty: "Medium",
    question: "Find the next number in the series: 3, 8, 15, 24, 35, ?",
    options: ["50", "51", "48", "49"],
    correct: 2,
    explanation: "Product pattern n(n+2) for n = 1..6. Answer: 48.",
  },
  {
    id: 2,
    difficulty: "Easy",
    question: "Find the next number in the series: 2, 3, 5, 7, 11, ?",
    options: ["13", "15", "16", "14"],
    correct: 0,
    explanation: "Consecutive prime numbers starting from 2. Answer: 13.",
  },
  {
    id: 3,
    difficulty: "Medium",
    question: "Find the next number in the series: 1, 1, 1, 3, 5, 9, ?",
    options: ["17", "18", "19", "20"],
    correct: 0,
    explanation: "Tribonacci sequence: each term is the sum of the previous three terms. Answer: 17.",
  },
  {
    id: 4,
    difficulty: "Medium",
    question: "Find the next letter in the series: `B, F, J, N, R, ?`",
    options: ["W", "X", "V", "U"],
    correct: 2,
    explanation: "Alphabet series adding 4 letters each step. Answer: V.",
  },
  {
    id: 5,
    difficulty: "Medium",
    question: "Find the next number in the series: 1, 3, 7, 15, 31, ?",
    options: ["63", "66", "64", "65"],
    correct: 0,
    explanation: "Two-step rule: multiply by 2 and add 1. Answer: 63.",
  },
  {
    id: 6,
    difficulty: "Medium",
    question: "Find the next letter in the series: `A, F, K, P, U, ?`",
    options: ["B", "A", "Z", "Y"],
    correct: 2,
    explanation: "Alphabet series adding 5 letters each step. Answer: Z.",
  },
  {
    id: 7,
    difficulty: "Medium",
    question: "Find the next number in the series: 1, 1, 2, 5, 14, ?",
    options: ["45", "44", "42", "43"],
    correct: 2,
    explanation: "Catalan numbers. Answer: 42.",
  },
  {
    id: 8,
    difficulty: "Medium",
    question: "Find the next number in the series: 4, 16, 36, 64, 100, ?",
    options: ["147", "145", "144", "146"],
    correct: 2,
    explanation: "Squares of even numbers (2,4,6,8,10,12). Answer: 144.",
  },
  {
    id: 9,
    difficulty: "Medium",
    question: "Find the next number in the series: 21, 28, 36, 45, 55, ?",
    options: ["67", "69", "66", "68"],
    correct: 2,
    explanation: "Triangular numbers continuing from T(6). Answer: 66.",
  },
  {
    id: 10,
    difficulty: "Easy",
    question: "Find the next letter in the series: `B, D, F, H, J, ?`",
    options: ["N", "K", "L", "M"],
    correct: 2,
    explanation: "Alphabet series adding 2 letters (skip one) each step. Answer: L.",
  },
  {
    id: 11,
    difficulty: "Medium",
    question: "Find the next number in the series: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, ?",
    options: ["20", "19", "18", "21"],
    correct: 2,
    explanation: "Harshad (Niven) numbers, divisible by their own digit sum. Answer: 18.",
  },
  {
    id: 12,
    difficulty: "Medium",
    question: "Find the next number in the series: 3, 100, 6, 95, 9, 90, 12, ?",
    options: ["85", "86", "87", "88"],
    correct: 0,
    explanation: "Two interleaved arithmetic progressions: ascending +3 (3,6,9,12) and descending -5 (100,95,90,85). Answer: 85.",
  },
  {
    id: 13,
    difficulty: "Medium",
    question: "Find the next number in the series: 0, 1, 1, 3, 5, 11, ?",
    options: ["22", "23", "21", "24"],
    correct: 2,
    explanation: "Jacobsthal numbers: a(n) = a(n-1) + 2a(n-2). Answer: 21.",
  },
  {
    id: 14,
    difficulty: "Easy",
    question: "Find the next number in the series: 2, 4, 8, 16, 32, ?",
    options: ["64", "67", "66", "65"],
    correct: 0,
    explanation: "Powers of 2. Answer: 64.",
  },
  {
    id: 15,
    difficulty: "Medium",
    question: "Find the next number in the series: 3, 12, 27, 48, 75, ?",
    options: ["109", "111", "110", "108"],
    correct: 3,
    explanation: "3n^2 pattern for n = 1..6. Answer: 108.",
  },
  {
    id: 16,
    difficulty: "Medium",
    question: "Find the next number in the series: 5, 14, 23, 32, 41, ?",
    options: ["51", "50", "52", "53"],
    correct: 1,
    explanation: "Numbers whose digits sum to 5. Answer: 50.",
  },
  {
    id: 17,
    difficulty: "Medium",
    question: "Find the next number in the series: 2, 6, 12, 20, 30, ?",
    options: ["42", "43", "44", "45"],
    correct: 0,
    explanation: "Pronic numbers n(n+1) for n = 1..6. Answer: 42.",
  },
  {
    id: 18,
    difficulty: "Easy",
    question: "Find the next number in the series: 9, 18, 27, 36, 45, ?",
    options: ["55", "54", "56", "57"],
    correct: 1,
    explanation: "Multiples of 9. Answer: 54.",
  },
  {
    id: 19,
    difficulty: "Medium",
    question: "Find the next number in the series: 0, 7, 26, 63, ?",
    options: ["125", "124", "127", "126"],
    correct: 1,
    explanation: "n^3 - 1 pattern for n = 1..5. Answer: 124.",
  },
  {
    id: 20,
    difficulty: "Medium",
    question: "Find the next number in the series: 1, 4, 10, 20, 35, ?",
    options: ["56", "57", "58", "59"],
    correct: 0,
    explanation: "Tetrahedral numbers, formula n(n+1)(n+2)/6 for n = 1..6. Answer: 56.",
  },
  {
    id: 21,
    difficulty: "Easy",
    question: "Find the next number in the series: 2, 6, 18, 54, ?",
    options: ["165", "162", "164", "163"],
    correct: 1,
    explanation: "Geometric progression (GP) multiplying by 3. Answer: 162.",
  },
  {
    id: 22,
    difficulty: "Medium",
    question: "Find the next number in the series: 2, 7, 22, 67, ?",
    options: ["203", "205", "204", "202"],
    correct: 3,
    explanation: "Two-step rule: multiply by 3 and add 1. Answer: 202.",
  },
  {
    id: 23,
    difficulty: "Easy",
    question: "Find the next number in the series: 5, 18, 31, 44, 57, ?",
    options: ["71", "70", "72", "73"],
    correct: 1,
    explanation: "Arithmetic progression (AP) with common difference +13. Answer: 70.",
  },
  {
    id: 24,
    difficulty: "Medium",
    question: "Find the next letter in the series: `A, D, G, J, M, ?`",
    options: ["R", "P", "O", "Q"],
    correct: 1,
    explanation: "Alphabet series adding 3 letters each step. Answer: P.",
  },
  {
    id: 25,
    difficulty: "Medium",
    question: "Find the next number in the series: 1, 1, 3, 5, 9, 15, ?",
    options: ["25", "27", "26", "28"],
    correct: 0,
    explanation: "Each term equals the sum of the previous two terms plus 1. Answer: 25.",
  },
  {
    id: 26,
    difficulty: "Medium",
    question: "Find the next number in the series: 2, 3, 7, 16, 32, 57, ?",
    options: ["94", "93", "95", "96"],
    correct: 1,
    explanation: "Differences form perfect squares (1,4,9,16,25,36). Answer: 93.",
  },
  {
    id: 27,
    difficulty: "Medium",
    question: "Find the next number in the series: 2, -6, 18, -54, ?",
    options: ["162", "163", "164", "165"],
    correct: 0,
    explanation: "Alternating-sign geometric progression multiplying by -3. Answer: 162.",
  },
  {
    id: 28,
    difficulty: "Medium",
    question: "Find the next number in the series: 1, 5, 12, 22, 35, ?",
    options: ["51", "54", "52", "53"],
    correct: 0,
    explanation: "Pentagonal numbers, formula n(3n-1)/2. Answer: 51.",
  },
  {
    id: 29,
    difficulty: "Medium",
    question: "Find the next number in the series: 2, 5, 10, 17, 26, ?",
    options: ["38", "40", "37", "39"],
    correct: 2,
    explanation: "n^2 + 1 pattern for n = 1..6. Answer: 37.",
  },
  {
    id: 30,
    difficulty: "Easy",
    question: "Find the next number in the series: 1, 1, 2, 3, 5, 8, ?",
    options: ["16", "15", "14", "13"],
    correct: 3,
    explanation: "Standard Fibonacci sequence. Answer: 13.",
  },
  {
    id: 31,
    difficulty: "Medium",
    question: "Find the next number in the series: 8, 5, 3, 2, 1, 1, ?",
    options: ["0", "1", "2", "3"],
    correct: 0,
    explanation: "Each term is the absolute difference of the previous two terms. Answer: 0.",
  },
  {
    id: 32,
    difficulty: "Medium",
    question: "Find the next number in the series: 12, 23, 34, 45, 56, ?",
    options: ["69", "67", "68", "70"],
    correct: 1,
    explanation: "Two-digit numbers with consecutive ascending digits. Answer: 67.",
  },
  {
    id: 33,
    difficulty: "Medium",
    question: "Find the next number in the series: 6, 9, 14, 21, 30, ?",
    options: ["43", "42", "44", "41"],
    correct: 3,
    explanation: "n^2 + 5 pattern for n = 1..6. Answer: 41.",
  },
  {
    id: 34,
    difficulty: "Medium",
    question: "Find the next number in the series: 1, 5, 13, 29, ?",
    options: ["63", "61", "62", "64"],
    correct: 1,
    explanation: "Two-step rule: multiply by 2 and add 3. Answer: 61.",
  },
  {
    id: 35,
    difficulty: "Easy",
    question: "Find the next number in the series: 1, 3, 5, 7, 9, ?",
    options: ["14", "13", "12", "11"],
    correct: 3,
    explanation: "Odd numbers in sequence. Answer: 11.",
  },
  {
    id: 36,
    difficulty: "Medium",
    question: "Find the next number in the series: 2, 3, 5, 8, 12, 17, ?",
    options: ["23", "24", "26", "25"],
    correct: 0,
    explanation: "Differences between terms increase by 1 each time (1,2,3,4,5). Answer: 23.",
  },
  {
    id: 37,
    difficulty: "Medium",
    question: "Find the next number in the series: 50, 45, 41, 38, 36, ?",
    options: ["36", "38", "35", "37"],
    correct: 2,
    explanation: "Decreasing common difference in an AP (-5,-4,-3,-2,-1). Answer: 35.",
  },
  {
    id: 38,
    difficulty: "Easy",
    question: "Find the next number in the series: 1, 8, 27, 64, ?",
    options: ["126", "125", "128", "127"],
    correct: 1,
    explanation: "Perfect cubes 1^3 through 5^3. Answer: 125.",
  },
  {
    id: 39,
    difficulty: "Medium",
    question: "Find the next number in the series: 2, 5, 11, 20, 32, 47, ?",
    options: ["65", "67", "66", "68"],
    correct: 0,
    explanation: "Differences between terms increase by 3 each time (3,6,9,12,15). Answer: 65.",
  },
  {
    id: 40,
    difficulty: "Medium",
    question: "Find the next letter in the series: `A, B, D, G, K, ?`",
    options: ["P", "R", "Q", "O"],
    correct: 0,
    explanation: "Alphabet series with increasing gaps of +1, +2, +3, +4, +5. Answer: P.",
  },
  {
    id: 41,
    difficulty: "Medium",
    question: "Find the next number in the series: 1, 3, 6, 10, 15, 21, ?",
    options: ["28", "29", "30", "31"],
    correct: 0,
    explanation: "Triangular numbers T(n) = n(n+1)/2. Answer: 28.",
  },
  {
    id: 42,
    difficulty: "Medium",
    question: "Find the next number in the series: 3, 15, 35, 63, 99, ?",
    options: ["143", "145", "146", "144"],
    correct: 0,
    explanation: "Product of consecutive odd numbers (2n-1)(2n+1) for n = 1..6. Answer: 143.",
  },
  {
    id: 43,
    difficulty: "Medium",
    question: "Find the next number in the series: 3, 3, 6, 18, 72, 360, ?",
    options: ["2161", "2162", "2160", "2163"],
    correct: 2,
    explanation: "Each term is multiplied by an increasing position number (x1, x2, x3, x4, x5, x6). Answer: 2160.",
  },
  {
    id: 44,
    difficulty: "Medium",
    question: "Find the next number in the series: 0, 3, 8, 15, 24, ?",
    options: ["36", "35", "37", "38"],
    correct: 1,
    explanation: "n^2 - 1 pattern for n = 1..6. Answer: 35.",
  },
  {
    id: 45,
    difficulty: "Medium",
    question: "Find the next number in the series: 1, 3, 6, 11, 18, 29, ?",
    options: ["43", "44", "42", "45"],
    correct: 2,
    explanation: "Differences form the prime sequence (2,3,5,7,11,13). Answer: 42.",
  },
  {
    id: 46,
    difficulty: "Medium",
    question: "Find the next number in the series: 729, 486, 324, 216, ?",
    options: ["144", "146", "145", "147"],
    correct: 0,
    explanation: "Geometric progression (GP) multiplying by 2/3. Answer: 144.",
  },
  {
    id: 47,
    difficulty: "Medium",
    question: "Find the next number in the series: 4, 9, 25, 49, 121, ?",
    options: ["170", "169", "172", "171"],
    correct: 1,
    explanation: "Squares of consecutive primes (2,3,5,7,11,13). Answer: 169.",
  },
  {
    id: 48,
    difficulty: "Medium",
    question: "Find the next number in the series: 2, 1, 3, 4, 7, 11, ?",
    options: ["20", "19", "21", "18"],
    correct: 3,
    explanation: "Lucas numbers: each term is the sum of the two previous terms. Answer: 18.",
  },
  {
    id: 49,
    difficulty: "Medium",
    question: "Find the next number in the series: 2, 5, 5, 10, 8, 15, 11, ?",
    options: ["21", "20", "23", "22"],
    correct: 1,
    explanation: "Two interleaved arithmetic progressions: one with difference +3 (2,5,8,11,14) and one with difference +5 (5,10,15,20). Answer: 20.",
  },
  {
    id: 50,
    difficulty: "Medium",
    question: "Find the next number in the series: 0, 2, 6, 12, 20, ?",
    options: ["30", "33", "32", "31"],
    correct: 0,
    explanation: "n^2 - n pattern for n = 1..6. Answer: 30.",
  },
  {
    id: 51,
    difficulty: "Medium",
    question: "Find the next number in the series: 2, 10, 30, 68, ?",
    options: ["131", "132", "130", "133"],
    correct: 2,
    explanation: "n^3 + n pattern for n = 1..5. Answer: 130.",
  },
  {
    id: 52,
    difficulty: "Medium",
    question: "Find the next number in the series: 3, 4, 6, 10, 18, 34, ?",
    options: ["67", "66", "68", "69"],
    correct: 1,
    explanation: "Differences between terms double each time (1,2,4,8,16,32). Answer: 66.",
  },
  {
    id: 53,
    difficulty: "Medium",
    question: "Find the next number in the series: 1, 9, 25, 49, 81, ?",
    options: ["124", "122", "121", "123"],
    correct: 2,
    explanation: "Squares of odd numbers (1,3,5,7,9,11). Answer: 121.",
  },
  {
    id: 54,
    difficulty: "Medium",
    question: "Find the next number in the series: 1, 2, 6, 24, 120, ?",
    options: ["721", "722", "723", "720"],
    correct: 3,
    explanation: "Factorial sequence n!. Answer: 720.",
  },
  {
    id: 55,
    difficulty: "Medium",
    question: "Find the next number in the series: 8, 64, 216, 512, ?",
    options: ["1000", "1003", "1001", "1002"],
    correct: 0,
    explanation: "Cubes of even numbers (2,4,6,8,10). Answer: 1000.",
  },
  {
    id: 56,
    difficulty: "Easy",
    question: "Find the next number in the series: -10, -6, -2, 2, 6, ?",
    options: ["10", "13", "12", "11"],
    correct: 0,
    explanation: "Arithmetic progression (AP) with negative starting terms, common difference +4. Answer: 10.",
  },
  {
    id: 57,
    difficulty: "Medium",
    question: "Find the next number in the series: 5, 9, 17, 33, ?",
    options: ["67", "66", "68", "65"],
    correct: 3,
    explanation: "Two-step rule: multiply by 2 and subtract 1. Answer: 65.",
  },
  {
    id: 58,
    difficulty: "Easy",
    question: "Find the next number in the series: 100, 81, 64, 49, 36, ?",
    options: ["25", "26", "28", "27"],
    correct: 0,
    explanation: "Descending perfect squares 10^2 through 5^2. Answer: 25.",
  },
  {
    id: 59,
    difficulty: "Easy",
    question: "Find the next number in the series: 1, 3, 9, 27, 81, ?",
    options: ["243", "245", "246", "244"],
    correct: 0,
    explanation: "Powers of 3. Answer: 243.",
  },
  {
    id: 60,
    difficulty: "Medium",
    question: "Find the next number in the series: 2, 9, 28, 65, ?",
    options: ["126", "129", "127", "128"],
    correct: 0,
    explanation: "n^3 + 1 pattern for n = 1..5. Answer: 126.",
  },
  {
    id: 61,
    difficulty: "Medium",
    question: "Find the next number in the series: 5, 5, 10, 30, 120, ?",
    options: ["602", "603", "601", "600"],
    correct: 3,
    explanation: "Each term is multiplied by an increasing factor: x1, x2, x3, x4, then x5. Answer: 600.",
  },
  {
    id: 62,
    difficulty: "Easy",
    question: "Find the next letter in the series: `Z, X, V, T, R, ?`",
    options: ["R", "O", "P", "Q"],
    correct: 2,
    explanation: "Reverse alphabet series subtracting 2 letters each step. Answer: P.",
  },
  {
    id: 63,
    difficulty: "Medium",
    question: "Find the next number in the series: 2, 5, 7, 12, 19, ?",
    options: ["31", "34", "32", "33"],
    correct: 0,
    explanation: "Generalized Fibonacci with seeds (2,5): each term is the sum of the two previous terms. Answer: 31.",
  },
  {
    id: 64,
    difficulty: "Medium",
    question: "Find the next number in the series: 1, 2, 4, 7, 11, 16, ?",
    options: ["25", "22", "24", "23"],
    correct: 1,
    explanation: "Lazy caterer numbers, formula n(n+1)/2 + 1 for n = 0..6. Answer: 22.",
  },
  {
    id: 65,
    difficulty: "Medium",
    question: "Find the next number in the series: 12, 18, 20, 24, 30, ?",
    options: ["36", "37", "39", "38"],
    correct: 0,
    explanation: "Abundant numbers (sum of proper divisors exceeds the number). Answer: 36.",
  },
  {
    id: 66,
    difficulty: "Medium",
    question: "Find the next number in the series: 2, 5, 10, 17, 28, ?",
    options: ["42", "44", "41", "43"],
    correct: 2,
    explanation: "Cumulative sum of prime numbers (differences 3,5,7,11,13). Answer: 41.",
  },
  {
    id: 67,
    difficulty: "Medium",
    question: "Find the next number in the series: 3, 5, 9, 17, 33, ?",
    options: ["66", "68", "65", "67"],
    correct: 2,
    explanation: "2^n + 1 pattern for n = 1..6. Answer: 65.",
  },
  {
    id: 68,
    difficulty: "Medium",
    question: "Find the next number in the series: 1, 6, 15, 28, 45, ?",
    options: ["66", "68", "69", "67"],
    correct: 0,
    explanation: "Hexagonal numbers, formula n(2n-1) for n = 1..6. Answer: 66.",
  },
  {
    id: 69,
    difficulty: "Medium",
    question: "Find the next number in the series: 3, 7, 15, 27, 43, 63, ?",
    options: ["89", "90", "88", "87"],
    correct: 3,
    explanation: "Differences between terms increase by 4 each time (4,8,12,16,20). Answer: 87.",
  },
  {
    id: 70,
    difficulty: "Medium",
    question: "Find the next number in the series: 0, 1, 2, 5, 12, 29, ?",
    options: ["70", "71", "73", "72"],
    correct: 0,
    explanation: "Pell numbers: a(n) = 2a(n-1) + a(n-2). Answer: 70.",
  },
  {
    id: 71,
    difficulty: "Medium",
    question: "Find the next number in the series: 4, 10, 28, 82, 244, ?",
    options: ["731", "730", "732", "733"],
    correct: 1,
    explanation: "3^n + 1 pattern for n = 1..6. Answer: 730.",
  },
  {
    id: 72,
    difficulty: "Easy",
    question: "Find the next number in the series: 3, -3, 3, -3, 3, ?",
    options: ["0", "-1", "-3", "-2"],
    correct: 2,
    explanation: "Alternating sign pattern. Answer: -3.",
  },
  {
    id: 73,
    difficulty: "Easy",
    question: "Find the next number in the series: 4, 6, 8, 10, 12, ?",
    options: ["17", "16", "15", "14"],
    correct: 3,
    explanation: "Even numbers in sequence. Answer: 14.",
  },
  {
    id: 74,
    difficulty: "Medium",
    question: "Find the next number in the series: 2, 4, 16, 256, ?",
    options: ["65537", "65538", "65539", "65536"],
    correct: 3,
    explanation: "Each term is the previous term squared. Answer: 65536.",
  },
  {
    id: 75,
    difficulty: "Medium",
    question: "Find the next number in the series: 1, 13, 37, 73, 121, ?",
    options: ["182", "183", "181", "184"],
    correct: 2,
    explanation: "Star numbers, formula 6n(n-1)+1 for n = 1..6. Answer: 181.",
  },
  {
    id: 76,
    difficulty: "Medium",
    question: "Find the next number in the series: 2, 4, 10, 28, ?",
    options: ["83", "82", "85", "84"],
    correct: 1,
    explanation: "Two-step rule: multiply by 3 and subtract 2. Answer: 82.",
  },
  {
    id: 77,
    difficulty: "Easy",
    question: "Find the next number in the series: 1, 4, 9, 16, 25, 36, ?",
    options: ["50", "49", "51", "52"],
    correct: 1,
    explanation: "Perfect squares 1^2 through 7^2. Answer: 49.",
  },
  {
    id: 78,
    difficulty: "Easy",
    question: "Find the next number in the series: 4, 11, 18, 25, 32, ?",
    options: ["41", "39", "42", "40"],
    correct: 1,
    explanation: "Arithmetic progression (AP) with common difference +7. Answer: 39.",
  },
  {
    id: 79,
    difficulty: "Medium",
    question: "Find the next number in the series: 1, 4, 10, 19, 31, ?",
    options: ["49", "46", "47", "48"],
    correct: 1,
    explanation: "Centered triangular numbers, formula (3n^2-3n+2)/2 for n = 1..6. Answer: 46.",
  },
  {
    id: 80,
    difficulty: "Medium",
    question: "Find the next number in the series: 0, 2, 8, 26, 80, ?",
    options: ["244", "243", "245", "242"],
    correct: 3,
    explanation: "3^n - 1 pattern for n = 1..5. Answer: 242.",
  },
  {
    id: 81,
    difficulty: "Medium",
    question: "Find the next number in the series: 13, 31, 24, 42, 35, ?",
    options: ["55", "53", "56", "54"],
    correct: 1,
    explanation: "Reverse-digit pairs pattern: each number and its digit-reversal alternate. Answer: 53.",
  },
  {
    id: 82,
    difficulty: "Medium",
    question: "Find the next number in the series: 3, 8, 6, 11, 9, 14, ?",
    options: ["12", "13", "14", "15"],
    correct: 0,
    explanation: "Alternating operations: add 5, then subtract 2, repeating. Answer: 12.",
  },
  {
    id: 83,
    difficulty: "Medium",
    question: "Find the next number in the series: 2, 3, 7, 25, 121, ?",
    options: ["721", "723", "722", "724"],
    correct: 0,
    explanation: "n! + 1 pattern for n = 1..6. Answer: 721.",
  },
  {
    id: 84,
    difficulty: "Medium",
    question: "Find the next number in the series: 1, 16, 81, 256, ?",
    options: ["627", "628", "625", "626"],
    correct: 2,
    explanation: "Fourth powers n^4 for n = 1..5. Answer: 625.",
  },
  {
    id: 85,
    difficulty: "Medium",
    question: "Find the next number in the series: 3, 7, 10, 17, 27, ?",
    options: ["47", "45", "46", "44"],
    correct: 3,
    explanation: "Generalized Fibonacci with seeds (3,7): each term is the sum of the two previous terms. Answer: 44.",
  },
  {
    id: 86,
    difficulty: "Medium",
    question: "Find the next number in the series: 5, 20, 80, 320, ?",
    options: ["1282", "1281", "1283", "1280"],
    correct: 3,
    explanation: "Geometric progression (GP) starting at 5, multiplying by 4. Answer: 1280.",
  },
  {
    id: 87,
    difficulty: "Medium",
    question: "Find the next number in the series: 2, 2, 4, 6, 10, 16, ?",
    options: ["27", "26", "28", "29"],
    correct: 1,
    explanation: "Fibonacci sequence multiplied by 2. Answer: 26.",
  },
  {
    id: 88,
    difficulty: "Easy",
    question: "Find the next number in the series: 256, 128, 64, 32, ?",
    options: ["17", "16", "19", "18"],
    correct: 1,
    explanation: "Geometric progression (GP) dividing by 2. Answer: 16.",
  },
  {
    id: 89,
    difficulty: "Medium",
    question: "Find the next number in the series: 23, 29, 31, 37, 41, ?",
    options: ["44", "46", "45", "43"],
    correct: 3,
    explanation: "Consecutive prime numbers starting from 23. Answer: 43.",
  },
  {
    id: 90,
    difficulty: "Medium",
    question: "Find the next number in the series: 2, 7, 15, 26, 40, ?",
    options: ["57", "59", "60", "58"],
    correct: 0,
    explanation: "Sum of a triangular number and a square: T(n) + n^2 for n = 1..6. Answer: 57.",
  },
  {
    id: 91,
    difficulty: "Medium",
    question: "Find the next number in the series: 4, 10, 18, 28, 40, ?",
    options: ["56", "55", "54", "57"],
    correct: 2,
    explanation: "n(n+3) pattern for n = 1..6. Answer: 54.",
  },
  {
    id: 92,
    difficulty: "Medium",
    question: "Find the next number in the series: 1, 2, 4, 4, 7, 8, 10, ?",
    options: ["16", "18", "17", "19"],
    correct: 0,
    explanation: "Interleaved arithmetic progression (1,4,7,10,13 with +3) and geometric progression (2,4,8,16 with x2). Answer: 16.",
  },
  {
    id: 93,
    difficulty: "Medium",
    question: "Find the next number in the series: 2, 8, 18, 32, 50, ?",
    options: ["72", "73", "75", "74"],
    correct: 0,
    explanation: "2n^2 pattern for n = 1..6. Answer: 72.",
  },
  {
    id: 94,
    difficulty: "Medium",
    question: "Find the next number in the series: 6, 13, 22, 33, 46, ?",
    options: ["64", "62", "63", "61"],
    correct: 3,
    explanation: "n^2 + 4n + 1 pattern for n = 1..6. Answer: 61.",
  },
  {
    id: 95,
    difficulty: "Medium",
    question: "Find the next letter in the series: `Z, W, T, Q, N, ?`",
    options: ["M", "L", "K", "J"],
    correct: 2,
    explanation: "Reverse alphabet series subtracting 3 letters each step. Answer: K.",
  },
  {
    id: 96,
    difficulty: "Easy",
    question: "Find the next number in the series: 11, 22, 33, 44, 55, ?",
    options: ["68", "67", "66", "69"],
    correct: 2,
    explanation: "Palindromic multiples of 11. Answer: 66.",
  },
  {
    id: 97,
    difficulty: "Medium",
    question: "Find the next number in the series: 1, 1, 1, 2, 2, 3, 4, ?",
    options: ["5", "8", "7", "6"],
    correct: 0,
    explanation: "Padovan sequence: a(n) = a(n-2) + a(n-3). Answer: 5.",
  },
  {
    id: 98,
    difficulty: "Medium",
    question: "Find the next number in the series: 1, 9, 36, 100, ?",
    options: ["227", "225", "228", "226"],
    correct: 1,
    explanation: "Sum of cubes 1^3+2^3+...+n^3 for n = 1..5. Answer: 225.",
  },
  {
    id: 99,
    difficulty: "Medium",
    question: "Find the next number in the series: 1, 3, 7, 13, 21, 31, ?",
    options: ["43", "45", "44", "46"],
    correct: 0,
    explanation: "Differences between terms increase by 2 each time (2,4,6,8,10). Answer: 43.",
  },
  {
    id: 100,
    difficulty: "Easy",
    question: "Find the next number in the series: 80, 74, 68, 62, 56, ?",
    options: ["51", "50", "53", "52"],
    correct: 1,
    explanation: "Arithmetic progression (AP) with common difference -6. Answer: 50.",
  },
];

export const mcqQuestions = [
  {
    id: 1,
    difficulty: "Very Hard",
    question: "Find the next term in the series: 1, 3, 11, 47, ?",
    options: ["235","243","229","239"],
    correct: 3,
    explanation: "Evolving multiplier x2+1, x3+2, x4+3, x5+4. The multiplier and added constant both increase: 47x5+4=239. Answer: 239."
  },
  {
    id: 2,
    difficulty: "Hard",
    question: "Find the next term in the series: 3, 6, 11, 20, 37, ?",
    options: ["72","68","66","70"],
    correct: 3,
    explanation: "2 to the power n plus n. Each term is 2^n + n: for n=6, 64+6=70. Answer: 70."
  },
  {
    id: 3,
    difficulty: "Hard",
    question: "Find the wrong number in the series: 1, 3, 7, 13, 31, 63",
    options: ["13","7","63","31"],
    correct: 0,
    explanation: "Two-step series x2+1. The series should be x2+1 each time: 1,3,7,15,31,63. The term 13 is wrong; it should be 15. Answer: 13."
  },
  {
    id: 4,
    difficulty: "Hard",
    question: "Find the next term in the series: 4, 13, 36, 97, ?",
    options: ["266","268","262","270"],
    correct: 1,
    explanation: "3 to the power n plus n squared. Each term is 3^n + n^2: for n=5, 243+25=268. Answer: 268."
  },
  {
    id: 5,
    difficulty: "Very Hard",
    question: "Find the next term in the series: 2, 9, 22, 41, 66, ?",
    options: ["99","97","93","95"],
    correct: 1,
    explanation: "Quadratic 3n squared minus 2n plus 1. The series is 3n^2-2n+1: for n=6, 108-12+1=97. Answer: 97."
  },
  {
    id: 6,
    difficulty: "Hard",
    question: "Find the next term in the series: 1, 2, 10, 37, 101, ?",
    options: ["232","226","216","220"],
    correct: 1,
    explanation: "Differences are cubes. The differences are 1,8,27,64,125: 101+125=226. Answer: 226."
  },
  {
    id: 7,
    difficulty: "Hard",
    question: "Find the wrong number in the series: 2, 6, 18, 52, 162, 486",
    options: ["486","18","52","162"],
    correct: 2,
    explanation: "GP with ratio 3. The series should triple each time: 2,6,18,54,162,486. The term 52 is wrong; it should be 54. Answer: 52."
  },
  {
    id: 8,
    difficulty: "Hard",
    question: "Find the next term in the series: 1, 1, 2, 6, 24, ?",
    options: ["144","110","120","96"],
    correct: 2,
    explanation: "Cumulative product pattern. Each term is the previous term multiplied by the next position: 24x5=120. Answer: 120."
  },
  {
    id: 9,
    difficulty: "Very Hard",
    question: "Find the next term in the series: 3, 7, 13, 21, 31, ?",
    options: ["41","43","39","45"],
    correct: 1,
    explanation: "n squared plus n plus 1. The series is n^2+n+1: for n=6, 36+6+1=43. Answer: 43."
  },
  {
    id: 10,
    difficulty: "Hard",
    question: "Find the next term in the series: 3, 4, 8, 26, 122, ?",
    options: ["720","722","726","724"],
    correct: 1,
    explanation: "Factorial plus 2. Each term is n! + 2: for n=6, 720+2=722. Answer: 722."
  },
  {
    id: 11,
    difficulty: "Hard",
    question: "Find the wrong number in the series: 1, 2, 6, 20, 120, 720",
    options: ["6","20","120","720"],
    correct: 1,
    explanation: "Factorials. The series is n!: 1,2,6,24,120,720. The term 20 is wrong; it should be 24. Answer: 20."
  },
  {
    id: 12,
    difficulty: "Very Hard",
    question: "Find the next term in the series: 4, 14, 36, 76, 140, ?",
    options: ["234","226","230","238"],
    correct: 0,
    explanation: "n cubed plus 3n. The series is n^3+3n: for n=6, 216+18=234. Answer: 234."
  },
  {
    id: 13,
    difficulty: "Very Hard",
    question: "Find the next term in the series: 4, 18, 48, 100, 180, ?",
    options: ["282","288","294","300"],
    correct: 2,
    explanation: "n cubed minus n squared. The series is n^3-n^2: for n=7, 343-49=294. Answer: 294."
  },
  {
    id: 14,
    difficulty: "Very Hard",
    question: "Find the next term in the series: 1, 3, 4, 7, 6, 12, ?",
    options: ["7","10","8","9"],
    correct: 2,
    explanation: "Sum of divisors function. The series is sigma(n), the sum of divisors of n: sigma(7)=8. Answer: 8."
  },
  {
    id: 15,
    difficulty: "Hard",
    question: "Find the wrong number in the series: 1, 8, 27, 60, 125, 216",
    options: ["125","216","60","27"],
    correct: 2,
    explanation: "Perfect cubes. The series is cubes of 1,2,3,4,5,6: 1,8,27,64,125,216. The term 60 is wrong; it should be 64. Answer: 60."
  },
  {
    id: 16,
    difficulty: "Hard",
    question: "Find the next term in the series: 1, 11, 21, 1211, ?",
    options: ["312211","111221","1112","211211"],
    correct: 1,
    explanation: "Look-and-say sequence. Each term describes the count and digit of the previous term: 1211 becomes 111221. Answer: 111221."
  },
  {
    id: 17,
    difficulty: "Hard",
    question: "Find the next term in the series: 2, 6, 30, 210, ?",
    options: ["2310","2100","2320","2200"],
    correct: 0,
    explanation: "Product of consecutive primes. Each term is the product of the first n primes: 2x3x5x7x11=2310. Answer: 2310."
  },
  {
    id: 18,
    difficulty: "Very Hard",
    question: "Find the next term in the series: 6, 24, 60, 120, 210, ?",
    options: ["336","342","330","324"],
    correct: 0,
    explanation: "Falling factorial n!/(n-3)!. The series is n(n-1)(n-2): for n=8, 8x7x6=336. Answer: 336."
  },
  {
    id: 19,
    difficulty: "Very Hard",
    question: "Find the wrong number in the series: 2, 4, 7, 14, 17, 33",
    options: ["14","33","17","7"],
    correct: 1,
    explanation: "Alternating operations x2, +3. The series should alternate x2 and +3: 2,4,7,14,17,34. The term 33 is wrong; it should be 34. Answer: 33."
  },
  {
    id: 20,
    difficulty: "Very Hard",
    question: "Find the next term in the series: 1, 1, 3, 5, 11, 21, ?",
    options: ["41","45","43","39"],
    correct: 2,
    explanation: "Weighted recurrence a(n)=a(n-1)+2a(n-2). Each term equals the previous plus twice the one before that: 21+2x11=43. Answer: 43."
  },
  {
    id: 21,
    difficulty: "Hard",
    question: "Find the next term in the series: A, D, C, F, E, H, G, ?",
    options: ["I","K","J","H"],
    correct: 2,
    explanation: "Letters alternating gaps +3, -1. The pattern alternates +3 and -1: G(7)+3=J(10). Answer: J."
  },
  {
    id: 22,
    difficulty: "Very Hard",
    question: "Find the next term in the series: 9, 25, 49, 81, ?",
    options: ["113","117","125","121"],
    correct: 3,
    explanation: "Nested (2n+1) squared. Each term is (2n+1)^2: for n=5, 11^2=121. Answer: 121."
  },
  {
    id: 23,
    difficulty: "Hard",
    question: "Find the next term in the series: Z, Y, W, T, P, ?",
    options: ["M","J","L","K"],
    correct: 3,
    explanation: "Reverse letters with increasing gaps. Positions decrease by 1,2,3,4,5 from Z(26): 26,25,23,20,16,11 = K. Answer: K."
  },
  {
    id: 24,
    difficulty: "Very Hard",
    question: "Find the next term in the series: 1, 2, 3, 8, 15, 48, ?",
    options: ["107","99","103","105"],
    correct: 3,
    explanation: "Double factorial n!!. The series is n!!: for n=7, 7x5x3x1=105. Answer: 105."
  },
  {
    id: 25,
    difficulty: "Hard",
    question: "Find the next term in the series: 3, 9, 19, 33, 51, ?",
    options: ["75","69","71","73"],
    correct: 3,
    explanation: "2n squared plus 1. The series is 2n^2+1: for n=6, 72+1=73. Answer: 73."
  },
  {
    id: 26,
    difficulty: "Hard",
    question: "Find the wrong number in the series: 2, 5, 10, 17, 27, 37",
    options: ["37","17","10","27"],
    correct: 3,
    explanation: "n squared plus 1. The series is n^2+1: 2,5,10,17,26,37. The term 27 is wrong; it should be 26. Answer: 27."
  },
  {
    id: 27,
    difficulty: "Very Hard",
    question: "Find the next term in the series: 18, 99, 198, ?",
    options: ["1099","1080","1170","1089"],
    correct: 3,
    explanation: "Digit reversal addition. Each term is the previous term plus its digit-reversal: 198+891=1089. Answer: 1089."
  },
  {
    id: 28,
    difficulty: "Very Hard",
    question: "Find the next term in the series: 1, 5, 19, 65, 211, ?",
    options: ["665","655","669","661"],
    correct: 0,
    explanation: "3 to the power n minus 2 to the power n. The series is 3^n-2^n: for n=6, 729-64=665. Answer: 665."
  },
  {
    id: 29,
    difficulty: "Very Hard",
    question: "Find the next term in the series: 2, 17, 82, 257, ?",
    options: ["620","626","628","624"],
    correct: 1,
    explanation: "n to the fourth power plus 1. The series is n^4+1: for n=5, 625+1=626. Answer: 626."
  },
  {
    id: 30,
    difficulty: "Hard",
    question: "Find the wrong number in the series: 7, 16, 25, 33, 43, 52",
    options: ["52","33","25","43"],
    correct: 1,
    explanation: "AP with common difference 9. The series should increase by 9 each time: 7,16,25,34,43,52. The term 33 is wrong; it should be 34. Answer: 33."
  },
  {
    id: 31,
    difficulty: "Very Hard",
    question: "Find the wrong number in the series: 0, 6, 24, 60, 118, 210",
    options: ["118","210","24","60"],
    correct: 0,
    explanation: "n cubed minus n. The series is n^3-n: 0,6,24,60,120,210. The term 118 is wrong; it should be 120. Answer: 118."
  },
  {
    id: 32,
    difficulty: "Hard",
    question: "Find the wrong number in the series: 1, 1, 2, 3, 5, 9, 13",
    options: ["13","3","9","5"],
    correct: 2,
    explanation: "Fibonacci series. Each term should be the sum of the two before it: 1,1,2,3,5,8,13. The term 9 is wrong; it should be 8. Answer: 9."
  },
  {
    id: 33,
    difficulty: "Very Hard",
    question: "Find the wrong number in the series: 2, 8, 18, 30, 50, 72",
    options: ["72","18","30","50"],
    correct: 2,
    explanation: "2n squared. The series is 2n^2: 2,8,18,32,50,72. The term 30 is wrong; it should be 32. Answer: 30."
  },
  {
    id: 34,
    difficulty: "Very Hard",
    question: "Find the next term in the series: 1, 3, 2, 4, 6, 6, 7, 9, ?",
    options: ["12","18","20","15"],
    correct: 1,
    explanation: "Interleaved AP, AP and GP. Three sequences interleave: 1,4,7 (d=3); 3,6,9 (d=3); 2,6,? (x3). The next term is 6x3=18. Answer: 18."
  },
  {
    id: 35,
    difficulty: "Very Hard",
    question: "Find the next term in the series: 1, 14, 51, 124, 245, ?",
    options: ["420","426","414","432"],
    correct: 1,
    explanation: "Two n cubed minus n. The series is 2n^3-n: for n=6, 432-6=426. Answer: 426."
  },
  {
    id: 36,
    difficulty: "Very Hard",
    question: "Find the wrong number in the series: 2, 9, 28, 66, 126, 217",
    options: ["66","28","126","217"],
    correct: 0,
    explanation: "Cubes plus 1. The series is n^3+1: 2,9,28,65,126,217. The term 66 is wrong; it should be 65. Answer: 66."
  },
  {
    id: 37,
    difficulty: "Very Hard",
    question: "Find the next term in the series: 6, 13, 24, 39, 58, ?",
    options: ["81","77","79","83"],
    correct: 0,
    explanation: "Quadratic 2n squared plus n plus 3. The series is 2n^2+n+3: for n=6, 72+6+3=81. Answer: 81."
  },
  {
    id: 38,
    difficulty: "Hard",
    question: "Find the next term in the series: 6, 11, 18, 27, 38, ?",
    options: ["47","49","51","53"],
    correct: 2,
    explanation: "n squared plus 2n plus 3. The series is n^2+2n+3: for n=6, 36+12+3=51. Answer: 51."
  },
  {
    id: 39,
    difficulty: "Hard",
    question: "Find the next term in the series: 22, 35, 51, 70, ?",
    options: ["88","84","92","96"],
    correct: 2,
    explanation: "Pentagonal numbers starting n=4. The series is n(3n-1)/2: for n=8, 8x23/2=92. Answer: 92."
  },
  {
    id: 40,
    difficulty: "Hard",
    question: "Find the next term in the series: 2, 5, 16, 65, ?",
    options: ["324","326","328","320"],
    correct: 1,
    explanation: "Evolving multiplier x2+1, x3+1, x4+1. The multiplier increases each step: 65x5+1=326. Answer: 326."
  },
  {
    id: 41,
    difficulty: "Very Hard",
    question: "Find the wrong number in the series: 1, 6, 15, 30, 45, 66",
    options: ["30","45","66","15"],
    correct: 0,
    explanation: "Hexagonal numbers. The series is n(2n-1): 1,6,15,28,45,66. The term 30 is wrong; it should be 28. Answer: 30."
  },
  {
    id: 42,
    difficulty: "Hard",
    question: "Find the next term in the series: 1, 2, 5, 12, 27, ?",
    options: ["58","60","56","54"],
    correct: 0,
    explanation: "2 to the power n minus n. The series is 2^n-n: for n=6, 64-6=58. Answer: 58."
  },
  {
    id: 43,
    difficulty: "Hard",
    question: "Find the next term in the series: 3, 8, 15, 24, 35, ?",
    options: ["48","50","46","42"],
    correct: 0,
    explanation: "AP multiplied by position. Each term is (n+2) x n: for n=6, 8x6=48. Answer: 48."
  },
  {
    id: 44,
    difficulty: "Hard",
    question: "Find the next term in the series: 5, 20, 45, 80, 125, ?",
    options: ["150","175","180","200"],
    correct: 2,
    explanation: "5n squared. The series is 5n^2 for n=1..6: 5x6^2 = 180. Answer: 180."
  },
  {
    id: 45,
    difficulty: "Hard",
    question: "Find the next term in the series: 1, 4, 10, 20, 35, 56, ?",
    options: ["80","88","84","92"],
    correct: 2,
    explanation: "Tetrahedral numbers. The series is n(n+1)(n+2)/6: for n=7, 7x8x9/6=84. Answer: 84."
  },
  {
    id: 46,
    difficulty: "Hard",
    question: "Find the next term in the series: 1, 7, 18, 34, 55, ?",
    options: ["81","78","84","75"],
    correct: 0,
    explanation: "Heptagonal numbers. The series is n(5n-3)/2: for n=6, 6x27/2=81. Answer: 81."
  },
  {
    id: 47,
    difficulty: "Hard",
    question: "Find the wrong number in the series: 1, 3, 6, 10, 16, 21",
    options: ["6","10","21","16"],
    correct: 3,
    explanation: "Triangular numbers. The series is n(n+1)/2: 1,3,6,10,15,21. The term 16 is wrong; it should be 15. Answer: 16."
  },
  {
    id: 48,
    difficulty: "Hard",
    question: "Find the next term in the series: 5, 6, 8, 12, 20, 36, ?",
    options: ["72","60","64","68"],
    correct: 3,
    explanation: "Differences doubling each time. The differences are 1,2,4,8,16,32: 36+32=68. Answer: 68."
  },
  {
    id: 49,
    difficulty: "Hard",
    question: "Find the next term in the series: 2, 4, 9, 28, 125, ?",
    options: ["720","728","724","726"],
    correct: 3,
    explanation: "n! plus n. Each term is n! + n: for n=6, 720+6=726. Answer: 726."
  },
  {
    id: 50,
    difficulty: "Hard",
    question: "Find the next term in the series: 7, 22, 11, 34, 17, 52, 26, ?",
    options: ["39","52","10","13"],
    correct: 3,
    explanation: "Collatz-inspired sequence from 7. Following Collatz rules (odd: 3n+1, even: n/2): 26/2=13. Answer: 13."
  },
  {
    id: 51,
    difficulty: "Hard",
    question: "Find the next term in the series: 19, 28, 37, 46, 55, ?",
    options: ["65","63","73","64"],
    correct: 3,
    explanation: "Constant digit sum series. Every term has digits summing to 10: the next such number is 64. Answer: 64."
  },
  {
    id: 52,
    difficulty: "Very Hard",
    question: "Find the wrong number in the series: 1, 4, 16, 60, 256, 1024",
    options: ["16","256","1024","60"],
    correct: 3,
    explanation: "GP with ratio 4. The series should be 1,4,16,64,256,1024. The term 60 is wrong; it should be 64. Answer: 60."
  },
  {
    id: 53,
    difficulty: "Very Hard",
    question: "Find the next term in the series: 5, 10, 17, 26, 37, ?",
    options: ["46","50","52","48"],
    correct: 1,
    explanation: "n squared plus 2n plus 2. The series is n^2+2n+2: for n=6, 36+12+2=50. Answer: 50."
  },
  {
    id: 54,
    difficulty: "Very Hard",
    question: "Find the next term in the series: 1, 3, 10, 41, 206, ?",
    options: ["1245","1237","1220","1230"],
    correct: 1,
    explanation: "Recurrence a(n)=n x a(n-1)+1. Each term is n times the previous term plus 1: 6x206+1=1237. Answer: 1237."
  },
  {
    id: 55,
    difficulty: "Hard",
    question: "Find the next term in the series: 1, 2, 2, 4, 2, 4, 2, ?",
    options: ["6","4","3","2"],
    correct: 1,
    explanation: "Gaps between consecutive prime numbers. The gaps between consecutive primes (2,3,5,7,11,13,17,19,23) are 1,2,2,4,2,4,2,4. Answer: 4."
  },
  {
    id: 56,
    difficulty: "Very Hard",
    question: "Find the next term in the series: 2, 6, 15, 28, 55, ?",
    options: ["80","72","78","76"],
    correct: 2,
    explanation: "Prime multiplied by position. Each term is the nth prime times n: 13x6=78. Answer: 78."
  },
  {
    id: 57,
    difficulty: "Very Hard",
    question: "Find the next term in the series: 679, 378, 168, 48, 32, ?",
    options: ["12","4","6","8"],
    correct: 2,
    explanation: "Digit product series. Each term is the product of the digits of the previous term: 3x2=6. Answer: 6."
  },
  {
    id: 58,
    difficulty: "Very Hard",
    question: "Find the next term in the series: 2, 3, 7, 14, 28, ?",
    options: ["50","56","58","54"],
    correct: 1,
    explanation: "Each term is sum of all previous plus a constant. Each term equals the sum of all prior terms plus 2: 2+3+7+14+28+2=56. Answer: 56."
  },
  {
    id: 59,
    difficulty: "Hard",
    question: "Find the next term in the series: 2, 5, 10, 13, 26, 29, ?",
    options: ["55","58","52","60"],
    correct: 1,
    explanation: "Alternating +3, x2. The series alternates adding 3 and multiplying by 2: 29 x 2 = 58. Answer: 58."
  },
  {
    id: 60,
    difficulty: "Very Hard",
    question: "Find the next term in the series: 3, 14, 39, 84, 155, ?",
    options: ["246","258","252","264"],
    correct: 1,
    explanation: "n cubed plus n squared plus n. The series is n^3+n^2+n: for n=6, 216+36+6=258. Answer: 258."
  },
  {
    id: 61,
    difficulty: "Hard",
    question: "Find the wrong number in the series: 5, 10, 20, 42, 80, 160",
    options: ["42","20","80","160"],
    correct: 0,
    explanation: "GP with ratio 2. The series should double each time: 5,10,20,40,80,160. The term 42 is wrong; it should be 40. Answer: 42."
  },
  {
    id: 62,
    difficulty: "Hard",
    question: "Find the next term in the series: 0, 1, 5, 23, 119, ?",
    options: ["717","721","719","715"],
    correct: 2,
    explanation: "Factorial minus 1. Each term is n! - 1: for n=6, 720-1=719. Answer: 719."
  },
  {
    id: 63,
    difficulty: "Hard",
    question: "Find the next term in the series: 2, 12, 36, 80, 150, ?",
    options: ["246","240","252","258"],
    correct: 2,
    explanation: "n cubed plus n squared. The series is n^3+n^2: for n=6, 216+36=252. Answer: 252."
  },
  {
    id: 64,
    difficulty: "Hard",
    question: "Find the next term in the series: 3, 7, 16, 35, ?",
    options: ["72","74","76","70"],
    correct: 1,
    explanation: "Evolving multiplier x2+1, x2+2, x2+3. Each step multiplies by 2 and adds an increasing constant: 35x2+4=74. Answer: 74."
  },
  {
    id: 65,
    difficulty: "Hard",
    question: "Find the next term in the series: 3, 5, 10, 9, 11, 22, 21, ?",
    options: ["22","23","44","20"],
    correct: 1,
    explanation: "Three-step cycle +2, x2, -1. The cycle repeats +2, x2, -1: 21 + 2 = 23. Answer: 23."
  },
  {
    id: 66,
    difficulty: "Very Hard",
    question: "Find the next term in the series: 0, 1, 4, 12, 28, 55, ?",
    options: ["96","100","92","88"],
    correct: 0,
    explanation: "Third differences are constant. First differences: 1,3,8,16,27; second differences: 2,5,8,11; third differences: 3,3,3. Extending gives next term 96. Answer: 96."
  },
  {
    id: 67,
    difficulty: "Very Hard",
    question: "Find the next term in the series: 1, 1, 2, 1, 3, 2, 3, ?",
    options: ["1","2","4","5"],
    correct: 0,
    explanation: "Stern's diatomic sequence. Following Stern's diatomic recurrence a(2n)=a(n), a(2n+1)=a(n)+a(n+1), the next term is 1. Answer: 1."
  },
  {
    id: 68,
    difficulty: "Hard",
    question: "Find the next term in the series: 2, 3, 4, 6, 9, 14, ?",
    options: ["20","24","22","21"],
    correct: 2,
    explanation: "Differences are Fibonacci numbers. The differences are 1,1,2,3,5,8: 14+8=22. Answer: 22."
  },
  {
    id: 69,
    difficulty: "Very Hard",
    question: "Find the next term in the series: 1, 2, 6, 12, 25, ?",
    options: ["45","50","48","42"],
    correct: 2,
    explanation: "Fibonacci number multiplied by position. Each term is F(n) x n: F(6)=8, 8x6=48. Answer: 48."
  },
  {
    id: 70,
    difficulty: "Hard",
    question: "Find the wrong number in the series: 2, 5, 10, 18, 26, 37",
    options: ["18","26","37","10"],
    correct: 0,
    explanation: "n squared plus 1. The series is n^2+1: 2,5,10,17,26,37. The term 18 is wrong; it should be 17. Answer: 18."
  },
  {
    id: 71,
    difficulty: "Very Hard",
    question: "Find the next term in the series: 2, 1, 2, 5, 4, 3, 8, 9, ?",
    options: ["5","7","4","11"],
    correct: 0,
    explanation: "Interleaved AP, squares and primes. Three sequences interleave: 2,5,8 (d=3); 1,4,9 (squares); 2,3,? (primes). The next term is 5. Answer: 5."
  },
  {
    id: 72,
    difficulty: "Hard",
    question: "Find the next term in the series: 0, 1, 3, 9, 33, ?",
    options: ["145","156","150","153"],
    correct: 3,
    explanation: "Differences are factorials. The differences are 1,2,6,24,120: 33+120=153. Answer: 153."
  },
  {
    id: 73,
    difficulty: "Very Hard",
    question: "Find the next term in the series: 1, 3, 8, 17, 31, 51, ?",
    options: ["80","74","76","78"],
    correct: 3,
    explanation: "Second differences form an AP. First differences are 2,5,9,14,20,27; second differences are 3,4,5,6,7. The next term is 51+27=78. Answer: 78."
  },
  {
    id: 74,
    difficulty: "Hard",
    question: "Find the next term in the series: 0, 6, 24, 60, 120, ?",
    options: ["216","204","198","210"],
    correct: 3,
    explanation: "n cubed minus n. The series is n^3-n: for n=6, 216-6=210. Answer: 210."
  },
  {
    id: 75,
    difficulty: "Hard",
    question: "Find the wrong number in the series: 4, 9, 16, 27, 36, 49",
    options: ["49","36","16","27"],
    correct: 3,
    explanation: "Perfect squares. The series is squares of 2,3,4,5,6,7: 4,9,16,25,36,49. The term 27 is wrong; it should be 25. Answer: 27."
  },
  {
    id: 76,
    difficulty: "Very Hard",
    question: "Find the next term in the series: 2, 5, 10, 5, 8, 13, 8, 11, ?",
    options: ["15","14","18","16"],
    correct: 3,
    explanation: "Three interleaved APs. Three interleaved APs each with d=3 run in parallel: 2,5,8 / 5,8,11 / 10,13,16. The next term is 16. Answer: 16."
  },
  {
    id: 77,
    difficulty: "Hard",
    question: "Find the next term in the series: 1, 8, 9, 64, 25, 216, 49, ?",
    options: ["441","500","343","512"],
    correct: 3,
    explanation: "Alternating squares and cubes. The series alternates n^2 and n^3 for n=1..8: 8^3=512. Answer: 512."
  },
  {
    id: 78,
    difficulty: "Hard",
    question: "Find the next term in the series: 2, 3, 6, 15, 42, 123, ?",
    options: ["369","366","354","360"],
    correct: 1,
    explanation: "Differences tripling each time. The differences are 1,3,9,27,81,243: 123+243=366. Answer: 366."
  },
  {
    id: 79,
    difficulty: "Hard",
    question: "Find the next term in the series: 8, 27, 125, 343, ?",
    options: ["1225","1331","1728","1327"],
    correct: 1,
    explanation: "Cubes of prime numbers. The series is cubes of 2,3,5,7,11: 11^3=1331. Answer: 1331."
  },
  {
    id: 80,
    difficulty: "Hard",
    question: "Find the next term in the series: 18, 32, 50, 72, 98, ?",
    options: ["128","130","144","122"],
    correct: 0,
    explanation: "2n squared. The series is 2n^2 for n=3,4,5,6,7,8: 2x8^2 = 128. Answer: 128."
  },
  {
    id: 81,
    difficulty: "Very Hard",
    question: "Find the next term in the series: 1, 4, 27, 256, 3125, ?",
    options: ["50000","42000","46656","45000"],
    correct: 2,
    explanation: "n to the power n. The series is n^n: for n=6, 6^6=46656. Answer: 46656."
  },
  {
    id: 82,
    difficulty: "Very Hard",
    question: "Find the next term in the series: 1, 5, 13, 25, 41, ?",
    options: ["63","55","61","59"],
    correct: 2,
    explanation: "Centered square numbers. The series is 2n^2-2n+1: for n=6, 72-12+1=61. Answer: 61."
  },
  {
    id: 83,
    difficulty: "Hard",
    question: "Find the next term in the series: 3, 7, 19, 55, 163, ?",
    options: ["490","487","481","489"],
    correct: 1,
    explanation: "Alternating x3, -2. Each term is obtained by multiplying by 3 then subtracting 2: 163 x 3 - 2 = 487. Answer: 487."
  },
  {
    id: 84,
    difficulty: "Hard",
    question: "Find the next term in the series: 3, 7, 14, 23, 36, ?",
    options: ["47","49","43","51"],
    correct: 1,
    explanation: "n squared plus nth prime. Each term is n^2 + nth prime: for n=6, 36+13=49. Answer: 49."
  },
  {
    id: 85,
    difficulty: "Very Hard",
    question: "Find the next term in the series: 3, 6, 18, 72, 360, ?",
    options: ["2160","1800","2000","2200"],
    correct: 0,
    explanation: "Ratio of consecutive terms increases linearly. The ratios between terms are 2,3,4,5,6: 360x6=2160. Answer: 2160."
  },
  {
    id: 86,
    difficulty: "Very Hard",
    question: "Find the next term in the series: 1, 2, 3, 9, 7, 14, 15, 45, ?",
    options: ["43","90","41","47"],
    correct: 0,
    explanation: "Four-step operation cycle x2, +1, x3, -2. The cycle repeats x2, +1, x3, -2: 45-2=43. Answer: 43."
  },
  {
    id: 87,
    difficulty: "Very Hard",
    question: "Find the next term in the series: 13, 69, 61, 21, 41, ?",
    options: ["1","61","81","21"],
    correct: 2,
    explanation: "Last two digits of the square of the previous term. Squaring each term and taking the last two digits: 41^2=1681, giving 81. Answer: 81."
  },
  {
    id: 88,
    difficulty: "Very Hard",
    question: "Find the next term in the series: 1, 2, 2, 4, 8, 32, ?",
    options: ["250","240","256","264"],
    correct: 2,
    explanation: "Multiplicative Fibonacci: a(n)=a(n-1)xa(n-2). Each term is the product of the two before it: 32x8=256. Answer: 256."
  },
  {
    id: 89,
    difficulty: "Hard",
    question: "Find the next term in the series: 1, 9, 36, 100, 225, ?",
    options: ["400","441","435","484"],
    correct: 1,
    explanation: "Sum of first n cubes. The series is (n(n+1)/2)^2: for n=6, (21)^2=441. Answer: 441."
  },
  {
    id: 90,
    difficulty: "Very Hard",
    question: "Find the next term in the series: 1, 1, 2, 5, 15, 52, ?",
    options: ["203","200","190","210"],
    correct: 0,
    explanation: "Bell numbers. Bell numbers count set partitions: after 52 comes 203. Answer: 203."
  },
  {
    id: 91,
    difficulty: "Very Hard",
    question: "Find the wrong number in the series: 3, 7, 14, 23, 37, 49",
    options: ["37","49","23","14"],
    correct: 0,
    explanation: "n squared plus nth prime. The series is n^2 + nth prime: 3,7,14,23,36,49. The term 37 is wrong; it should be 36. Answer: 37."
  },
  {
    id: 92,
    difficulty: "Very Hard",
    question: "Find the next term in the series: 1, 1, 2, 4, 9, 21, ?",
    options: ["55","51","48","45"],
    correct: 1,
    explanation: "Motzkin numbers. Motzkin numbers: after 21 comes 51. Answer: 51."
  },
  {
    id: 93,
    difficulty: "Hard",
    question: "Find the wrong number in the series: 2, 3, 5, 7, 11, 15, 17",
    options: ["11","17","15","7"],
    correct: 2,
    explanation: "Prime numbers. The series should be consecutive primes: 2,3,5,7,11,13,17. The term 15 is wrong; it should be 13. Answer: 15."
  },
  {
    id: 94,
    difficulty: "Very Hard",
    question: "Find the next term in the series: 1, 2, 5, 14, 41, ?",
    options: ["118","126","122","110"],
    correct: 2,
    explanation: "Second differences form a GP. First differences are 1,3,9,27,81 (a GP with ratio 3). The next term is 41+81=122. Answer: 122."
  },
  {
    id: 95,
    difficulty: "Very Hard",
    question: "Find the next term in the series: 2, 3, 7, 43, ?",
    options: ["1807","1800","1813","1795"],
    correct: 0,
    explanation: "Sylvester's sequence. Each term is a(n-1)^2 - a(n-1) + 1: 43^2-43+1=1807. Answer: 1807."
  },
  {
    id: 96,
    difficulty: "Very Hard",
    question: "Find the next term in the series: 2, 7, 30, 153, ?",
    options: ["922","918","930","912"],
    correct: 0,
    explanation: "Evolving multiplier x3+1, x4+2, x5+3, x6+4. The multiplier and added constant both increase: 153x6+4=922. Answer: 922."
  },
  {
    id: 97,
    difficulty: "Very Hard",
    question: "Find the next term in the series: 2, 8, 16, 26, 38, ?",
    options: ["54","48","50","52"],
    correct: 3,
    explanation: "Quadratic n squared plus 3n minus 2. The series is n^2+3n-2: for n=6, 36+18-2=52. Answer: 52."
  },
  {
    id: 98,
    difficulty: "Very Hard",
    question: "Find the wrong number in the series: 1, 5, 12, 23, 35, 51",
    options: ["51","12","35","23"],
    correct: 3,
    explanation: "Pentagonal numbers. The series is n(3n-1)/2: 1,5,12,22,35,51. The term 23 is wrong; it should be 22. Answer: 23."
  },
  {
    id: 99,
    difficulty: "Very Hard",
    question: "Find the next term in the series: 2, 8, 24, 64, 160, ?",
    options: ["378","390","372","384"],
    correct: 3,
    explanation: "n multiplied by 2 to the power n. The series is nx2^n: for n=6, 6x64=384. Answer: 384."
  },
  {
    id: 100,
    difficulty: "Very Hard",
    question: "Find the next term in the series: 3, 5, 17, 257, ?",
    options: ["65539","65535","65530","65537"],
    correct: 3,
    explanation: "Fermat-like series 2^(2^n)+1. Each term is 2^(2^n)+1: for n=4, 2^16+1=65537. Answer: 65537."
  },
];
