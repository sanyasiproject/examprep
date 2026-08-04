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
    difficulty: "Easy",
    question: `Find the next number in the series: 21, 24, 27, 30, 33, ?`,
    options: [`36`, `30`, `37`, `35`],
    correct: 0,
    explanation: `This is an arithmetic series with common difference **3**. Each term = previous term + 3. Next term = 33 + 3 = **36**.`
  },
  {
    id: 2,
    difficulty: "Easy",
    question: `Find the next number in the series: 19, 27, 35, 43, 51, ?`,
    options: [`59`, `56`, `57`, `62`],
    correct: 0,
    explanation: `This is an arithmetic series with common difference **8**. Each term = previous term + 8. Next term = 51 + 8 = **59**.`
  },
  {
    id: 3,
    difficulty: "Easy",
    question: `Find the next number in the series: 18, 23, 28, 33, 38, ?`,
    options: [`43`, `53`, `45`, `33`],
    correct: 0,
    explanation: `This is an arithmetic series with common difference **5**. Each term = previous term + 5. Next term = 38 + 5 = **43**.`
  },
  {
    id: 4,
    difficulty: "Easy",
    question: `Find the next number in the series: 25, 29, 33, 37, 41, ?`,
    options: [`53`, `47`, `43`, `45`],
    correct: 3,
    explanation: `This is an arithmetic series with common difference **4**. Each term = previous term + 4. Next term = 41 + 4 = **45**.`
  },
  {
    id: 5,
    difficulty: "Easy",
    question: `Find the next number in the series: 4, 11, 18, 25, 32, ?`,
    options: [`39`, `48`, `41`, `27`],
    correct: 0,
    explanation: `This is an arithmetic series with common difference **7**. Each term = previous term + 7. Next term = 32 + 7 = **39**.`
  },
  {
    id: 6,
    difficulty: "Easy",
    question: `Find the next number in the series: 13, 16, 19, 22, 25, ?`,
    options: [`28`, `38`, `18`, `23`],
    correct: 0,
    explanation: `This is an arithmetic series with common difference **3**. Each term = previous term + 3. Next term = 25 + 3 = **28**.`
  },
  {
    id: 7,
    difficulty: "Easy",
    question: `Find the next number in the series: 2, 14, 26, 38, 50, ?`,
    options: [`65`, `58`, `62`, `54`],
    correct: 2,
    explanation: `This is an arithmetic series with common difference **12**. Each term = previous term + 12. Next term = 50 + 12 = **62**.`
  },
  {
    id: 8,
    difficulty: "Easy",
    question: `Find the next number in the series: 15, 27, 39, 51, 63, ?`,
    options: [`75`, `81`, `84`, `78`],
    correct: 0,
    explanation: `This is an arithmetic series with common difference **12**. Each term = previous term + 12. Next term = 63 + 12 = **75**.`
  },
  {
    id: 9,
    difficulty: "Easy",
    question: `Find the next number in the series: 20, 32, 44, 56, 68, ?`,
    options: [`75`, `82`, `80`, `64`],
    correct: 2,
    explanation: `This is an arithmetic series with common difference **12**. Each term = previous term + 12. Next term = 68 + 12 = **80**.`
  },
  {
    id: 10,
    difficulty: "Easy",
    question: `Find the next number in the series: 21, 31, 41, 51, 61, ?`,
    options: [`74`, `65`, `62`, `71`],
    correct: 3,
    explanation: `This is an arithmetic series with common difference **10**. Each term = previous term + 10. Next term = 61 + 10 = **71**.`
  },
  {
    id: 11,
    difficulty: "Easy",
    question: `Find the next number in the series: 114, 110, 106, 102, 98, ?`,
    options: [`96`, `94`, `102`, `92`],
    correct: 1,
    explanation: `This is a descending arithmetic series with common difference **-4**. Each term = previous term - 4. Next term = 98 - 4 = **94**.`
  },
  {
    id: 12,
    difficulty: "Easy",
    question: `Find the next number in the series: 111, 97, 83, 69, 55, ?`,
    options: [`66`, `51`, `61`, `41`],
    correct: 3,
    explanation: `This is a descending arithmetic series with common difference **-14**. Each term = previous term - 14. Next term = 55 - 14 = **41**.`
  },
  {
    id: 13,
    difficulty: "Easy",
    question: `Find the next number in the series: 126, 120, 114, 108, 102, ?`,
    options: [`96`, `93`, `92`, `108`],
    correct: 0,
    explanation: `This is a descending arithmetic series with common difference **-6**. Each term = previous term - 6. Next term = 102 - 6 = **96**.`
  },
  {
    id: 14,
    difficulty: "Easy",
    question: `Find the next number in the series: 129, 120, 111, 102, 93, ?`,
    options: [`84`, `64`, `99`, `89`],
    correct: 0,
    explanation: `This is a descending arithmetic series with common difference **-9**. Each term = previous term - 9. Next term = 93 - 9 = **84**.`
  },
  {
    id: 15,
    difficulty: "Easy",
    question: `Find the next number in the series: 167, 156, 145, 134, 123, ?`,
    options: [`118`, `106`, `120`, `112`],
    correct: 3,
    explanation: `This is a descending arithmetic series with common difference **-11**. Each term = previous term - 11. Next term = 123 - 11 = **112**.`
  },
  {
    id: 16,
    difficulty: "Easy",
    question: `Find the next number in the series: 80, 66, 52, 38, 24, ?`,
    options: [`20`, `10`, `5`, `4`],
    correct: 1,
    explanation: `This is a descending arithmetic series with common difference **-14**. Each term = previous term - 14. Next term = 24 - 14 = **10**.`
  },
  {
    id: 17,
    difficulty: "Easy",
    question: `Find the next number in the series: 99, 91, 83, 75, 67, ?`,
    options: [`56`, `64`, `49`, `59`],
    correct: 3,
    explanation: `This is a descending arithmetic series with common difference **-8**. Each term = previous term - 8. Next term = 67 - 8 = **59**.`
  },
  {
    id: 18,
    difficulty: "Easy",
    question: `Find the next number in the series: 82, 78, 74, 70, 66, ?`,
    options: [`62`, `68`, `63`, `58`],
    correct: 0,
    explanation: `This is a descending arithmetic series with common difference **-4**. Each term = previous term - 4. Next term = 66 - 4 = **62**.`
  },
  {
    id: 19,
    difficulty: "Medium",
    question: `Find the next number in the series: 5, 15, 45, 135, ?`,
    options: [`362`, `261`, `388`, `405`],
    correct: 3,
    explanation: `This is a geometric series with common ratio **3**. Each term = previous term x 3. Next term = 135 x 3 = **405**.`
  },
  {
    id: 20,
    difficulty: "Easy",
    question: `Find the next number in the series: 2, 6, 18, 54, ?`,
    options: [`162`, `188`, `207`, `237`],
    correct: 0,
    explanation: `This is a geometric series with common ratio **3**. Each term = previous term x 3. Next term = 54 x 3 = **162**.`
  },
  {
    id: 21,
    difficulty: "Easy",
    question: `Find the next number in the series: 2, 6, 18, 54, ?`,
    options: [`140`, `162`, `105`, `202`],
    correct: 1,
    explanation: `This is a geometric series with common ratio **3**. Each term = previous term x 3. Next term = 54 x 3 = **162**.`
  },
  {
    id: 22,
    difficulty: "Easy",
    question: `Find the next number in the series: 1, 2, 4, 8, ?`,
    options: [`13`, `16`, `14`, `19`],
    correct: 1,
    explanation: `This is a geometric series with common ratio **2**. Each term = previous term x 2. Next term = 8 x 2 = **16**.`
  },
  {
    id: 23,
    difficulty: "Medium",
    question: `Find the next number in the series: 3, 15, 75, 375, ?`,
    options: [`2014`, `1689`, `1135`, `1875`],
    correct: 3,
    explanation: `This is a geometric series with common ratio **5**. Each term = previous term x 5. Next term = 375 x 5 = **1875**.`
  },
  {
    id: 24,
    difficulty: "Medium",
    question: `Find the next number in the series: 2, 10, 50, 250, ?`,
    options: [`1446`, `1200`, `1614`, `1250`],
    correct: 3,
    explanation: `This is a geometric series with common ratio **5**. Each term = previous term x 5. Next term = 250 x 5 = **1250**.`
  },
  {
    id: 25,
    difficulty: "Medium",
    question: `Find the next number in the series: 4, 20, 100, 500, ?`,
    options: [`2347`, `2500`, `1879`, `2668`],
    correct: 1,
    explanation: `This is a geometric series with common ratio **5**. Each term = previous term x 5. Next term = 500 x 5 = **2500**.`
  },
  {
    id: 26,
    difficulty: "Easy",
    question: `Find the next number in the series: 2, 6, 18, 54, ?`,
    options: [`237`, `148`, `153`, `162`],
    correct: 3,
    explanation: `This is a geometric series with common ratio **3**. Each term = previous term x 3. Next term = 54 x 3 = **162**.`
  },
  {
    id: 27,
    difficulty: "Easy",
    question: `Find the next number in the series: 2, 4, 8, 16, ?`,
    options: [`32`, `12`, `30`, `37`],
    correct: 0,
    explanation: `This is a geometric series with common ratio **2**. Each term = previous term x 2. Next term = 16 x 2 = **32**.`
  },
  {
    id: 28,
    difficulty: "Easy",
    question: `Find the next number in the series: 2, 6, 18, 54, ?`,
    options: [`226`, `162`, `134`, `170`],
    correct: 1,
    explanation: `This is a geometric series with common ratio **3**. Each term = previous term x 3. Next term = 54 x 3 = **162**.`
  },
  {
    id: 29,
    difficulty: "Easy",
    question: `Find the next number in the series: 81, 27, 9, 3, ?`,
    options: [`9`, `-7`, `1`, `0`],
    correct: 2,
    explanation: `This is a geometric series with common ratio **1/3** (each term divided by 3). Next term = 3 / 3 = **1**.`
  },
  {
    id: 30,
    difficulty: "Easy",
    question: `Find the next number in the series: 16, 8, 4, 2, ?`,
    options: [`-4`, `1`, `4`, `-5`],
    correct: 1,
    explanation: `This is a geometric series with common ratio **1/2** (each term divided by 2). Next term = 2 / 2 = **1**.`
  },
  {
    id: 31,
    difficulty: "Easy",
    question: `Find the next number in the series: 48, 24, 12, 6, ?`,
    options: [`3`, `1`, `5`, `-2`],
    correct: 0,
    explanation: `This is a geometric series with common ratio **1/2** (each term divided by 2). Next term = 6 / 2 = **3**.`
  },
  {
    id: 32,
    difficulty: "Easy",
    question: `Find the next number in the series: 243, 81, 27, 9, ?`,
    options: [`-7`, `5`, `3`, `6`],
    correct: 2,
    explanation: `This is a geometric series with common ratio **1/3** (each term divided by 3). Next term = 9 / 3 = **3**.`
  },
  {
    id: 33,
    difficulty: "Easy",
    question: `Find the next number in the series: 81, 27, 9, 3, ?`,
    options: [`1`, `5`, `4`, `-5`],
    correct: 0,
    explanation: `This is a geometric series with common ratio **1/3** (each term divided by 3). Next term = 3 / 3 = **1**.`
  },
  {
    id: 34,
    difficulty: "Easy",
    question: `Find the next number in the series: 48, 24, 12, 6, ?`,
    options: [`5`, `3`, `1`, `9`],
    correct: 1,
    explanation: `This is a geometric series with common ratio **1/2** (each term divided by 2). Next term = 6 / 2 = **3**.`
  },
  {
    id: 35,
    difficulty: "Easy",
    question: `Find the next number in the series: 64, 81, 100, 121, 144, ?`,
    options: [`194`, `124`, `169`, `142`],
    correct: 2,
    explanation: `The series consists of squares of consecutive numbers: 8^2, 9^2, 10^2, 11^2, 12^2. Next term = 13^2 = **169**.`
  },
  {
    id: 36,
    difficulty: "Easy",
    question: `Find the next number in the series: 4, 9, 16, 25, 36, ?`,
    options: [`46`, `47`, `49`, `59`],
    correct: 2,
    explanation: `The series consists of squares of consecutive numbers: 2^2, 3^2, 4^2, 5^2, 6^2. Next term = 7^2 = **49**.`
  },
  {
    id: 37,
    difficulty: "Easy",
    question: `Find the next number in the series: 25, 36, 49, 64, 81, ?`,
    options: [`80`, `112`, `100`, `116`],
    correct: 2,
    explanation: `The series consists of squares of consecutive numbers: 5^2, 6^2, 7^2, 8^2, 9^2. Next term = 10^2 = **100**.`
  },
  {
    id: 38,
    difficulty: "Easy",
    question: `Find the next number in the series: 1, 4, 9, 16, 25, ?`,
    options: [`24`, `48`, `36`, `33`],
    correct: 2,
    explanation: `The series consists of squares of consecutive numbers: 1^2, 2^2, 3^2, 4^2, 5^2. Next term = 6^2 = **36**.`
  },
  {
    id: 39,
    difficulty: "Easy",
    question: `Find the next number in the series: 9, 16, 25, 36, 49, ?`,
    options: [`64`, `68`, `44`, `84`],
    correct: 0,
    explanation: `The series consists of squares of consecutive numbers: 3^2, 4^2, 5^2, 6^2, 7^2. Next term = 8^2 = **64**.`
  },
  {
    id: 40,
    difficulty: "Easy",
    question: `Find the next number in the series: 4, 9, 16, 25, 36, ?`,
    options: [`37`, `49`, `44`, `40`],
    correct: 1,
    explanation: `The series consists of squares of consecutive numbers: 2^2, 3^2, 4^2, 5^2, 6^2. Next term = 7^2 = **49**.`
  },
  {
    id: 41,
    difficulty: "Easy",
    question: `Find the next number in the series: 49, 64, 81, 100, 121, ?`,
    options: [`143`, `144`, `156`, `126`],
    correct: 1,
    explanation: `The series consists of squares of consecutive numbers: 7^2, 8^2, 9^2, 10^2, 11^2. Next term = 12^2 = **144**.`
  },
  {
    id: 42,
    difficulty: "Easy",
    question: `Find the next number in the series: 16, 25, 36, 49, 64, ?`,
    options: [`69`, `81`, `116`, `66`],
    correct: 1,
    explanation: `The series consists of squares of consecutive numbers: 4^2, 5^2, 6^2, 7^2, 8^2. Next term = 9^2 = **81**.`
  },
  {
    id: 43,
    difficulty: "Medium",
    question: `Find the next number in the series: 11, 18, 27, 38, 51, ?`,
    options: [`70`, `60`, `87`, `66`],
    correct: 3,
    explanation: `Each term follows the pattern n^2 + 2 for n = 3,4,...: 3^2+2=11, 4^2+2=18, and so on. Next term = 8^2+2 = **66**.`
  },
  {
    id: 44,
    difficulty: "Medium",
    question: `Find the next number in the series: 51, 66, 83, 102, 123, ?`,
    options: [`152`, `146`, `132`, `122`],
    correct: 1,
    explanation: `Each term follows the pattern n^2 + 2 for n = 7,8,...: 7^2+2=51, 8^2+2=66, and so on. Next term = 12^2+2 = **146**.`
  },
  {
    id: 45,
    difficulty: "Medium",
    question: `Find the next number in the series: 8, 15, 24, 35, 48, ?`,
    options: [`72`, `63`, `65`, `45`],
    correct: 1,
    explanation: `Each term follows the pattern n^2 - 1 for n = 3,4,...: 3^2-1=8, 4^2-1=15, and so on. Next term = 8^2-1 = **63**.`
  },
  {
    id: 46,
    difficulty: "Medium",
    question: `Find the next number in the series: 28, 39, 52, 67, 84, ?`,
    options: [`107`, `115`, `103`, `138`],
    correct: 2,
    explanation: `Each term follows the pattern n^2 + 3 for n = 5,6,...: 5^2+3=28, 6^2+3=39, and so on. Next term = 10^2+3 = **103**.`
  },
  {
    id: 47,
    difficulty: "Medium",
    question: `Find the next number in the series: 5, 10, 17, 26, 37, ?`,
    options: [`54`, `35`, `47`, `50`],
    correct: 3,
    explanation: `Each term follows the pattern n^2 + 1 for n = 2,3,...: 2^2+1=5, 3^2+1=10, and so on. Next term = 7^2+1 = **50**.`
  },
  {
    id: 48,
    difficulty: "Medium",
    question: `Find the next number in the series: 19, 28, 39, 52, 67, ?`,
    options: [`92`, `100`, `86`, `84`],
    correct: 3,
    explanation: `Each term follows the pattern n^2 + 3 for n = 4,5,...: 4^2+3=19, 5^2+3=28, and so on. Next term = 9^2+3 = **84**.`
  },
  {
    id: 49,
    difficulty: "Medium",
    question: `Find the next number in the series: 1, 8, 27, 64, ?`,
    options: [`170`, `131`, `125`, `133`],
    correct: 2,
    explanation: `The series consists of cubes of consecutive numbers: 1^3, 2^3, 3^3, 4^3. Next term = 5^3 = **125**.`
  },
  {
    id: 50,
    difficulty: "Medium",
    question: `Find the next number in the series: 125, 216, 343, 512, ?`,
    options: [`762`, `719`, `754`, `729`],
    correct: 3,
    explanation: `The series consists of cubes of consecutive numbers: 5^3, 6^3, 7^3, 8^3. Next term = 9^3 = **729**.`
  },
  {
    id: 51,
    difficulty: "Medium",
    question: `Find the next number in the series: 27, 64, 125, 216, ?`,
    options: [`363`, `358`, `350`, `343`],
    correct: 3,
    explanation: `The series consists of cubes of consecutive numbers: 3^3, 4^3, 5^3, 6^3. Next term = 7^3 = **343**.`
  },
  {
    id: 52,
    difficulty: "Medium",
    question: `Find the next number in the series: 8, 27, 64, 125, ?`,
    options: [`166`, `230`, `216`, `221`],
    correct: 2,
    explanation: `The series consists of cubes of consecutive numbers: 2^3, 3^3, 4^3, 5^3. Next term = 6^3 = **216**.`
  },
  {
    id: 53,
    difficulty: "Medium",
    question: `Find the next number in the series: 27, 64, 125, 216, ?`,
    options: [`350`, `293`, `367`, `343`],
    correct: 3,
    explanation: `The series consists of cubes of consecutive numbers: 3^3, 4^3, 5^3, 6^3. Next term = 7^3 = **343**.`
  },
  {
    id: 54,
    difficulty: "Medium",
    question: `Find the next number in the series: 64, 125, 216, 343, ?`,
    options: [`521`, `500`, `512`, `502`],
    correct: 2,
    explanation: `The series consists of cubes of consecutive numbers: 4^3, 5^3, 6^3, 7^3. Next term = 8^3 = **512**.`
  },
  {
    id: 55,
    difficulty: "Medium",
    question: `Find the next number in the series: 1, 8, 27, 64, ?`,
    options: [`125`, `136`, `133`, `128`],
    correct: 0,
    explanation: `The series consists of cubes of consecutive numbers: 1^3, 2^3, 3^3, 4^3. Next term = 5^3 = **125**.`
  },
  {
    id: 56,
    difficulty: "Medium",
    question: `Find the next number in the series: 3, 10, 29, 66, ?`,
    options: [`87`, `127`, `111`, `171`],
    correct: 1,
    explanation: `Each term = n^3 + 2: 1^3+2=3, 2^3+2=10, etc. Next term = 5^3+2 = **127**.`
  },
  {
    id: 57,
    difficulty: "Medium",
    question: `Find the next number in the series: 67, 128, 219, 346, ?`,
    options: [`531`, `504`, `509`, `515`],
    correct: 3,
    explanation: `Each term = n^3 + 3: 4^3+3=67, 5^3+3=128, etc. Next term = 8^3+3 = **515**.`
  },
  {
    id: 58,
    difficulty: "Medium",
    question: `Find the next number in the series: 10, 29, 66, 127, ?`,
    options: [`258`, `191`, `220`, `218`],
    correct: 3,
    explanation: `Each term = n^3 + 2: 2^3+2=10, 3^3+2=29, etc. Next term = 6^3+2 = **218**.`
  },
  {
    id: 59,
    difficulty: "Medium",
    question: `Find the next number in the series: 11, 30, 67, 128, ?`,
    options: [`264`, `189`, `179`, `219`],
    correct: 3,
    explanation: `Each term = n^3 + 3: 2^3+3=11, 3^3+3=30, etc. Next term = 6^3+3 = **219**.`
  },
  {
    id: 60,
    difficulty: "Medium",
    question: `Find the next number in the series: 128, 219, 346, 515, ?`,
    options: [`724`, `712`, `732`, `743`],
    correct: 2,
    explanation: `Each term = n^3 + 3: 5^3+3=128, 6^3+3=219, etc. Next term = 9^3+3 = **732**.`
  },
  {
    id: 61,
    difficulty: "Medium",
    question: `Find the next number in the series: 5, 4, 9, 13, 22, 35, ?`,
    options: [`60`, `53`, `57`, `61`],
    correct: 2,
    explanation: `Each term is the sum of the previous two terms (Fibonacci-type pattern): 5+4=9, 4+9=13, and so on. Next term = 22+35 = **57**.`
  },
  {
    id: 62,
    difficulty: "Medium",
    question: `Find the next number in the series: 3, 3, 6, 9, 15, 24, ?`,
    options: [`44`, `39`, `37`, `43`],
    correct: 1,
    explanation: `Each term is the sum of the previous two terms (Fibonacci-type pattern): 3+3=6, 3+6=9, and so on. Next term = 15+24 = **39**.`
  },
  {
    id: 63,
    difficulty: "Medium",
    question: `Find the next number in the series: 2, 1, 3, 4, 7, 11, ?`,
    options: [`18`, `26`, `27`, `10`],
    correct: 0,
    explanation: `Each term is the sum of the previous two terms (Fibonacci-type pattern): 2+1=3, 1+3=4, and so on. Next term = 7+11 = **18**.`
  },
  {
    id: 64,
    difficulty: "Medium",
    question: `Find the next number in the series: 2, 4, 6, 10, 16, 26, ?`,
    options: [`42`, `62`, `27`, `58`],
    correct: 0,
    explanation: `Each term is the sum of the previous two terms (Fibonacci-type pattern): 2+4=6, 4+6=10, and so on. Next term = 16+26 = **42**.`
  },
  {
    id: 65,
    difficulty: "Medium",
    question: `Find the next number in the series: 3, 3, 6, 9, 15, 24, ?`,
    options: [`55`, `64`, `29`, `39`],
    correct: 3,
    explanation: `Each term is the sum of the previous two terms (Fibonacci-type pattern): 3+3=6, 3+6=9, and so on. Next term = 15+24 = **39**.`
  },
  {
    id: 66,
    difficulty: "Medium",
    question: `Find the next number in the series: 2, 3, 5, 8, 13, 21, ?`,
    options: [`50`, `34`, `22`, `46`],
    correct: 1,
    explanation: `Each term is the sum of the previous two terms (Fibonacci-type pattern): 2+3=5, 3+5=8, and so on. Next term = 13+21 = **34**.`
  },
  {
    id: 67,
    difficulty: "Medium",
    question: `Find the next number in the series: 4, 2, 6, 8, 14, 22, ?`,
    options: [`11`, `24`, `33`, `36`],
    correct: 3,
    explanation: `Each term is the sum of the previous two terms (Fibonacci-type pattern): 4+2=6, 2+6=8, and so on. Next term = 14+22 = **36**.`
  },
  {
    id: 68,
    difficulty: "Medium",
    question: `Find the next number in the series: 2, 4, 6, 10, 16, 26, ?`,
    options: [`41`, `50`, `48`, `42`],
    correct: 3,
    explanation: `Each term is the sum of the previous two terms (Fibonacci-type pattern): 2+4=6, 4+6=10, and so on. Next term = 16+26 = **42**.`
  },
  {
    id: 69,
    difficulty: "Medium",
    question: `Find the next number in the series: 5, 7, 11, 13, 17, ?`,
    options: [`25`, `23`, `21`, `19`],
    correct: 3,
    explanation: `This series consists of consecutive prime numbers: 5, 7, 11, 13, 17. The next prime number after 17 is **19**.`
  },
  {
    id: 70,
    difficulty: "Medium",
    question: `Find the next number in the series: 2, 3, 5, 7, 11, ?`,
    options: [`13`, `18`, `16`, `7`],
    correct: 0,
    explanation: `This series consists of consecutive prime numbers: 2, 3, 5, 7, 11. The next prime number after 11 is **13**.`
  },
  {
    id: 71,
    difficulty: "Medium",
    question: `Find the next number in the series: 17, 19, 23, 29, 31, ?`,
    options: [`34`, `37`, `38`, `32`],
    correct: 1,
    explanation: `This series consists of consecutive prime numbers: 17, 19, 23, 29, 31. The next prime number after 31 is **37**.`
  },
  {
    id: 72,
    difficulty: "Medium",
    question: `Find the next number in the series: 3, 5, 7, 11, 13, ?`,
    options: [`5`, `11`, `17`, `19`],
    correct: 2,
    explanation: `This series consists of consecutive prime numbers: 3, 5, 7, 11, 13. The next prime number after 13 is **17**.`
  },
  {
    id: 73,
    difficulty: "Medium",
    question: `Find the next number in the series: 17, 19, 23, 29, 31, ?`,
    options: [`40`, `22`, `37`, `35`],
    correct: 2,
    explanation: `This series consists of consecutive prime numbers: 17, 19, 23, 29, 31. The next prime number after 31 is **37**.`
  },
  {
    id: 74,
    difficulty: "Medium",
    question: `Find the next number in the series: 2, 3, 5, 7, 11, ?`,
    options: [`8`, `13`, `19`, `21`],
    correct: 1,
    explanation: `This series consists of consecutive prime numbers: 2, 3, 5, 7, 11. The next prime number after 11 is **13**.`
  },
  {
    id: 75,
    difficulty: "Medium",
    question: `Find the next number in the series: 1, 3, 6, 10, 15, ?`,
    options: [`21`, `6`, `22`, `27`],
    correct: 0,
    explanation: `This is the triangular number series where each term = n(n+1)/2. The differences between consecutive terms increase by 1 each time (2, 3, 4, 5...). Next difference = 6, so next term = 15 + 6 = **21**.`
  },
  {
    id: 76,
    difficulty: "Medium",
    question: `Find the next number in the series: 15, 21, 28, 36, 45, ?`,
    options: [`49`, `65`, `55`, `58`],
    correct: 2,
    explanation: `This is the triangular number series where each term = n(n+1)/2. The differences between consecutive terms increase by 1 each time (6, 7, 8, 9...). Next difference = 10, so next term = 45 + 10 = **55**.`
  },
  {
    id: 77,
    difficulty: "Medium",
    question: `Find the next number in the series: 1, 3, 6, 10, 15, ?`,
    options: [`29`, `17`, `30`, `21`],
    correct: 3,
    explanation: `This is the triangular number series where each term = n(n+1)/2. The differences between consecutive terms increase by 1 each time (2, 3, 4, 5...). Next difference = 6, so next term = 15 + 6 = **21**.`
  },
  {
    id: 78,
    difficulty: "Medium",
    question: `Find the next number in the series: 21, 28, 36, 45, 55, ?`,
    options: [`64`, `63`, `66`, `81`],
    correct: 2,
    explanation: `This is the triangular number series where each term = n(n+1)/2. The differences between consecutive terms increase by 1 each time (7, 8, 9, 10...). Next difference = 11, so next term = 55 + 11 = **66**.`
  },
  {
    id: 79,
    difficulty: "Medium",
    question: `Find the next number in the series: 15, 21, 28, 36, 45, ?`,
    options: [`65`, `47`, `55`, `45`],
    correct: 2,
    explanation: `This is the triangular number series where each term = n(n+1)/2. The differences between consecutive terms increase by 1 each time (6, 7, 8, 9...). Next difference = 10, so next term = 45 + 10 = **55**.`
  },
  {
    id: 80,
    difficulty: "Medium",
    question: `Find the next number in the series: 4, 5, 6, 10, 8, 15, 10, ?`,
    options: [`20`, `22`, `5`, `28`],
    correct: 0,
    explanation: `This series has two interleaved patterns. Odd positions (1st,3rd,5th,7th...) form an AP with common difference 2: 4, 6, 8, 10. Even positions (2nd,4th,6th...) form an AP with common difference 5: 5, 10, 15, and the next term (8th position) = 5+15 = **20**.`
  },
  {
    id: 81,
    difficulty: "Medium",
    question: `Find the next number in the series: 8, 3, 12, 8, 16, 13, 20, ?`,
    options: [`20`, `22`, `18`, `24`],
    correct: 2,
    explanation: `This series has two interleaved patterns. Odd positions (1st,3rd,5th,7th...) form an AP with common difference 4: 8, 12, 16, 20. Even positions (2nd,4th,6th...) form an AP with common difference 5: 3, 8, 13, and the next term (8th position) = 3+15 = **18**.`
  },
  {
    id: 82,
    difficulty: "Medium",
    question: `Find the next number in the series: 9, 9, 11, 12, 13, 15, 15, ?`,
    options: [`16`, `26`, `23`, `18`],
    correct: 3,
    explanation: `This series has two interleaved patterns. Odd positions (1st,3rd,5th,7th...) form an AP with common difference 2: 9, 11, 13, 15. Even positions (2nd,4th,6th...) form an AP with common difference 3: 9, 12, 15, and the next term (8th position) = 9+9 = **18**.`
  },
  {
    id: 83,
    difficulty: "Medium",
    question: `Find the next number in the series: 8, 1, 13, 3, 18, 5, 23, ?`,
    options: [`9`, `11`, `-1`, `7`],
    correct: 3,
    explanation: `This series has two interleaved patterns. Odd positions (1st,3rd,5th,7th...) form an AP with common difference 5: 8, 13, 18, 23. Even positions (2nd,4th,6th...) form an AP with common difference 2: 1, 3, 5, and the next term (8th position) = 1+6 = **7**.`
  },
  {
    id: 84,
    difficulty: "Medium",
    question: `Find the next number in the series: 9, 6, 13, 11, 17, 16, 21, ?`,
    options: [`25`, `21`, `23`, `15`],
    correct: 1,
    explanation: `This series has two interleaved patterns. Odd positions (1st,3rd,5th,7th...) form an AP with common difference 4: 9, 13, 17, 21. Even positions (2nd,4th,6th...) form an AP with common difference 5: 6, 11, 16, and the next term (8th position) = 6+15 = **21**.`
  },
  {
    id: 85,
    difficulty: "Medium",
    question: `Find the next number in the series: 6, 9, 8, 12, 10, 15, 12, ?`,
    options: [`19`, `10`, `18`, `3`],
    correct: 2,
    explanation: `This series has two interleaved patterns. Odd positions (1st,3rd,5th,7th...) form an AP with common difference 2: 6, 8, 10, 12. Even positions (2nd,4th,6th...) form an AP with common difference 3: 9, 12, 15, and the next term (8th position) = 9+9 = **18**.`
  },
  {
    id: 86,
    difficulty: "Medium",
    question: `Find the next number in the series: 2, 5, 5, 8, 8, 11, 11, ?`,
    options: [`17`, `16`, `14`, `19`],
    correct: 2,
    explanation: `This series has two interleaved patterns. Odd positions (1st,3rd,5th,7th...) form an AP with common difference 3: 2, 5, 8, 11. Even positions (2nd,4th,6th...) form an AP with common difference 3: 5, 8, 11, and the next term (8th position) = 5+9 = **14**.`
  },
  {
    id: 87,
    difficulty: "Medium",
    question: `Find the next number in the series: 1, 9, 3, 13, 5, 17, 7, ?`,
    options: [`18`, `17`, `21`, `12`],
    correct: 2,
    explanation: `This series has two interleaved patterns. Odd positions (1st,3rd,5th,7th...) form an AP with common difference 2: 1, 3, 5, 7. Even positions (2nd,4th,6th...) form an AP with common difference 4: 9, 13, 17, and the next term (8th position) = 9+12 = **21**.`
  },
  {
    id: 88,
    difficulty: "Medium",
    question: `Find the next number in the series: 4, 16, 52, 160, ?`,
    options: [`484`, `520`, `433`, `452`],
    correct: 0,
    explanation: `Each term follows the rule: next term = (current term x 3) + 4. Check: 4x3+4=16, 16x3+4=52, 52x3+4=160. Next term = 160x3+4 = **484**.`
  },
  {
    id: 89,
    difficulty: "Medium",
    question: `Find the next number in the series: 4, 13, 40, 121, ?`,
    options: [`364`, `344`, `354`, `264`],
    correct: 0,
    explanation: `Each term follows the rule: next term = (current term x 3) + 1. Check: 4x3+1=13, 13x3+1=40, 40x3+1=121. Next term = 121x3+1 = **364**.`
  },
  {
    id: 90,
    difficulty: "Medium",
    question: `Find the next number in the series: 2, 8, 20, 44, ?`,
    options: [`72`, `127`, `92`, `60`],
    correct: 2,
    explanation: `Each term follows the rule: next term = (current term x 2) + 4. Check: 2x2+4=8, 8x2+4=20, 20x2+4=44. Next term = 44x2+4 = **92**.`
  },
  {
    id: 91,
    difficulty: "Medium",
    question: `Find the next number in the series: 5, 18, 57, 174, ?`,
    options: [`325`, `525`, `405`, `497`],
    correct: 1,
    explanation: `Each term follows the rule: next term = (current term x 3) + 3. Check: 5x3+3=18, 18x3+3=57, 57x3+3=174. Next term = 174x3+3 = **525**.`
  },
  {
    id: 92,
    difficulty: "Medium",
    question: `Find the next number in the series: 3, 8, 18, 38, ?`,
    options: [`81`, `88`, `77`, `78`],
    correct: 3,
    explanation: `Each term follows the rule: next term = (current term x 2) + 2. Check: 3x2+2=8, 8x2+2=18, 18x2+2=38. Next term = 38x2+2 = **78**.`
  },
  {
    id: 93,
    difficulty: "Medium",
    question: `Find the next number in the series: 4, 15, 48, 147, ?`,
    options: [`399`, `444`, `482`, `424`],
    correct: 1,
    explanation: `Each term follows the rule: next term = (current term x 3) + 3. Check: 4x3+3=15, 15x3+3=48, 48x3+3=147. Next term = 147x3+3 = **444**.`
  },
  {
    id: 94,
    difficulty: "Medium",
    question: `Find the next number in the series: 3, 10, 24, 52, ?`,
    options: [`90`, `108`, `119`, `103`],
    correct: 1,
    explanation: `Each term follows the rule: next term = (current term x 2) + 4. Check: 3x2+4=10, 10x2+4=24, 24x2+4=52. Next term = 52x2+4 = **108**.`
  },
  {
    id: 95,
    difficulty: "Medium",
    question: `Find the next number in the series: 1, 4, 10, 22, ?`,
    options: [`56`, `31`, `42`, `46`],
    correct: 3,
    explanation: `Each term follows the rule: next term = (current term x 2) + 2. Check: 1x2+2=4, 4x2+2=10, 10x2+2=22. Next term = 22x2+2 = **46**.`
  },
  {
    id: 96,
    difficulty: "Medium",
    question: `Find the next number in the series: 5, 9, 16, 26, 39, ?`,
    options: [`55`, `80`, `39`, `45`],
    correct: 0,
    explanation: `The differences between consecutive terms are 4, 7, 10, 13 — increasing by 3 each time. Next difference = 16, so next term = 39 + 16 = **55**.`
  },
  {
    id: 97,
    difficulty: "Medium",
    question: `Find the next number in the series: 7, 10, 16, 25, 37, ?`,
    options: [`52`, `49`, `58`, `27`],
    correct: 0,
    explanation: `The differences between consecutive terms are 3, 6, 9, 12 — increasing by 3 each time. Next difference = 15, so next term = 37 + 15 = **52**.`
  },
  {
    id: 98,
    difficulty: "Medium",
    question: `Find the next number in the series: 5, 10, 16, 23, 31, ?`,
    options: [`36`, `60`, `44`, `40`],
    correct: 3,
    explanation: `The differences between consecutive terms are 5, 6, 7, 8 — increasing by 1 each time. Next difference = 9, so next term = 31 + 9 = **40**.`
  },
  {
    id: 99,
    difficulty: "Medium",
    question: `Find the next number in the series: 8, 9, 14, 23, 36, ?`,
    options: [`65`, `62`, `53`, `49`],
    correct: 2,
    explanation: `The differences between consecutive terms are 1, 5, 9, 13 — increasing by 4 each time. Next difference = 17, so next term = 36 + 17 = **53**.`
  },
  {
    id: 100,
    difficulty: "Medium",
    question: `Find the next number in the series: 7, 11, 18, 28, 41, ?`,
    options: [`77`, `45`, `57`, `51`],
    correct: 2,
    explanation: `The differences between consecutive terms are 4, 7, 10, 13 — increasing by 3 each time. Next difference = 16, so next term = 41 + 16 = **57**.`
  }
];
export const mcqQuestions = [
  {
    id: 1,
    difficulty: "Very Hard",
    question: `Find the next number in the series: 2, 7, 21, 28, 84, ?`,
    options: [`114`, `81`, `128`, `93`],
    correct: 3,
    explanation: `The series follows an alternating pattern of operations: +5, x3, +7, x3, +9... Applying each operation in turn to 2 reproduces the given terms. The next operation gives 84 -> **93**.`
  },
  {
    id: 2,
    difficulty: "Hard",
    question: `Find the next number in the series: 6, 8, 16, 20, 40, ?`,
    options: [`49`, `47`, `50`, `46`],
    correct: 3,
    explanation: `The series follows an alternating pattern of operations: +2, x2, +4, x2, +6... Applying each operation in turn to 6 reproduces the given terms. The next operation gives 40 -> **46**.`
  },
  {
    id: 3,
    difficulty: "Hard",
    question: `Find the next number in the series: 3, 7, 14, 20, 40, ?`,
    options: [`39`, `57`, `56`, `48`],
    correct: 3,
    explanation: `The series follows an alternating pattern of operations: +4, x2, +6, x2, +8... Applying each operation in turn to 3 reproduces the given terms. The next operation gives 40 -> **48**.`
  },
  {
    id: 4,
    difficulty: "Very Hard",
    question: `Find the next number in the series: 6, 9, 18, 23, 46, ?`,
    options: [`52`, `53`, `33`, `43`],
    correct: 1,
    explanation: `The series follows an alternating pattern of operations: +3, x2, +5, x2, +7... Applying each operation in turn to 6 reproduces the given terms. The next operation gives 46 -> **53**.`
  },
  {
    id: 5,
    difficulty: "Hard",
    question: `Find the next number in the series: 3, 8, 24, 31, 93, ?`,
    options: [`102`, `82`, `78`, `120`],
    correct: 0,
    explanation: `The series follows an alternating pattern of operations: +5, x3, +7, x3, +9... Applying each operation in turn to 3 reproduces the given terms. The next operation gives 93 -> **102**.`
  },
  {
    id: 6,
    difficulty: "Very Hard",
    question: `Find the next number in the series: 5, 9, 27, 33, 99, ?`,
    options: [`107`, `127`, `87`, `114`],
    correct: 0,
    explanation: `The series follows an alternating pattern of operations: +4, x3, +6, x3, +8... Applying each operation in turn to 5 reproduces the given terms. The next operation gives 99 -> **107**.`
  },
  {
    id: 7,
    difficulty: "Hard",
    question: `Find the next number in the series: 3, 8, 24, 31, 93, ?`,
    options: [`102`, `77`, `104`, `122`],
    correct: 0,
    explanation: `The series follows an alternating pattern of operations: +5, x3, +7, x3, +9... Applying each operation in turn to 3 reproduces the given terms. The next operation gives 93 -> **102**.`
  },
  {
    id: 8,
    difficulty: "Hard",
    question: `Find the next number in the series: 6, 11, 33, 40, 120, ?`,
    options: [`129`, `139`, `141`, `135`],
    correct: 0,
    explanation: `The series follows an alternating pattern of operations: +5, x3, +7, x3, +9... Applying each operation in turn to 6 reproduces the given terms. The next operation gives 120 -> **129**.`
  },
  {
    id: 9,
    difficulty: "Very Hard",
    question: `Find the next number in the series: 4, 9, 18, 25, 50, ?`,
    options: [`44`, `59`, `58`, `65`],
    correct: 1,
    explanation: `The series follows an alternating pattern of operations: +5, x2, +7, x2, +9... Applying each operation in turn to 4 reproduces the given terms. The next operation gives 50 -> **59**.`
  },
  {
    id: 10,
    difficulty: "Very Hard",
    question: `Find the next number in the series: 3, 6, 18, 23, 69, ?`,
    options: [`101`, `90`, `76`, `73`],
    correct: 2,
    explanation: `The series follows an alternating pattern of operations: +3, x3, +5, x3, +7... Applying each operation in turn to 3 reproduces the given terms. The next operation gives 69 -> **76**.`
  },
  {
    id: 11,
    difficulty: "Hard",
    question: `Find the wrong number in the series: 26, 36, 44, 53, 62, 71`,
    options: [`53`, `62`, `36`, `71`],
    correct: 2,
    explanation: `The correct series should be an AP with common difference 9: 26, 35, 44, 53, 62, 71. The term at position 2 should be 35, but it is shown as **36**, which is wrong.`
  },
  {
    id: 12,
    difficulty: "Hard",
    question: `Find the wrong number in the series: 10, 19, 28, 37, 43, 55`,
    options: [`37`, `55`, `43`, `19`],
    correct: 2,
    explanation: `The correct series should be an AP with common difference 9: 10, 19, 28, 37, 46, 55. The term at position 5 should be 46, but it is shown as **43**, which is wrong.`
  },
  {
    id: 13,
    difficulty: "Hard",
    question: `Find the wrong number in the series: 29, 38, 47, 53, 65, 74`,
    options: [`47`, `53`, `74`, `29`],
    correct: 1,
    explanation: `The correct series should be an AP with common difference 9: 29, 38, 47, 56, 65, 74. The term at position 4 should be 56, but it is shown as **53**, which is wrong.`
  },
  {
    id: 14,
    difficulty: "Hard",
    question: `Find the wrong number in the series: 9, 17, 25, 33, 44, 49`,
    options: [`44`, `17`, `49`, `9`],
    correct: 0,
    explanation: `The correct series should be an AP with common difference 8: 9, 17, 25, 33, 41, 49. The term at position 5 should be 41, but it is shown as **44**, which is wrong.`
  },
  {
    id: 15,
    difficulty: "Hard",
    question: `Find the wrong number in the series: 7, 12, 17, 22, 24, 32`,
    options: [`22`, `32`, `17`, `24`],
    correct: 3,
    explanation: `The correct series should be an AP with common difference 5: 7, 12, 17, 22, 27, 32. The term at position 5 should be 27, but it is shown as **24**, which is wrong.`
  },
  {
    id: 16,
    difficulty: "Hard",
    question: `Find the wrong number in the series: 34, 39, 44, 49, 56, 59`,
    options: [`59`, `34`, `44`, `56`],
    correct: 3,
    explanation: `The correct series should be an AP with common difference 5: 34, 39, 44, 49, 54, 59. The term at position 5 should be 54, but it is shown as **56**, which is wrong.`
  },
  {
    id: 17,
    difficulty: "Hard",
    question: `Find the wrong number in the series: 31, 39, 41, 46, 51, 56`,
    options: [`31`, `39`, `56`, `51`],
    correct: 1,
    explanation: `The correct series should be an AP with common difference 5: 31, 36, 41, 46, 51, 56. The term at position 2 should be 36, but it is shown as **39**, which is wrong.`
  },
  {
    id: 18,
    difficulty: "Hard",
    question: `Find the wrong number in the series: 28, 31, 34, 39, 40, 43`,
    options: [`40`, `39`, `43`, `31`],
    correct: 1,
    explanation: `The correct series should be an AP with common difference 3: 28, 31, 34, 37, 40, 43. The term at position 4 should be 37, but it is shown as **39**, which is wrong.`
  },
  {
    id: 19,
    difficulty: "Hard",
    question: `Find the wrong number in the series: 12, 21, 30, 39, 45, 57`,
    options: [`30`, `45`, `57`, `39`],
    correct: 1,
    explanation: `The correct series should be an AP with common difference 9: 12, 21, 30, 39, 48, 57. The term at position 5 should be 48, but it is shown as **45**, which is wrong.`
  },
  {
    id: 20,
    difficulty: "Hard",
    question: `Find the wrong number in the series: 13, 22, 28, 40, 49, 58`,
    options: [`49`, `28`, `13`, `40`],
    correct: 1,
    explanation: `The correct series should be an AP with common difference 9: 13, 22, 31, 40, 49, 58. The term at position 3 should be 31, but it is shown as **28**, which is wrong.`
  },
  {
    id: 21,
    difficulty: "Hard",
    question: `Find the wrong number in the series: 3, 6, 12, 22, 48`,
    options: [`6`, `48`, `22`, `3`],
    correct: 2,
    explanation: `The correct series should be a GP with common ratio 2: 3, 6, 12, 24, 48. The term at position 4 should be 24, but it is shown as **22**, which breaks the pattern.`
  },
  {
    id: 22,
    difficulty: "Hard",
    question: `Find the wrong number in the series: 2, 4, 8, 14, 32`,
    options: [`8`, `14`, `32`, `2`],
    correct: 1,
    explanation: `The correct series should be a GP with common ratio 2: 2, 4, 8, 16, 32. The term at position 4 should be 16, but it is shown as **14**, which breaks the pattern.`
  },
  {
    id: 23,
    difficulty: "Hard",
    question: `Find the wrong number in the series: 3, 10, 12, 24, 48`,
    options: [`10`, `24`, `12`, `48`],
    correct: 0,
    explanation: `The correct series should be a GP with common ratio 2: 3, 6, 12, 24, 48. The term at position 2 should be 6, but it is shown as **10**, which breaks the pattern.`
  },
  {
    id: 24,
    difficulty: "Hard",
    question: `Find the wrong number in the series: 1, 3, 15, 27, 81`,
    options: [`15`, `27`, `81`, `3`],
    correct: 0,
    explanation: `The correct series should be a GP with common ratio 3: 1, 3, 9, 27, 81. The term at position 3 should be 9, but it is shown as **15**, which breaks the pattern.`
  },
  {
    id: 25,
    difficulty: "Hard",
    question: `Find the wrong number in the series: 3, 9, 27, 78, 243`,
    options: [`243`, `27`, `9`, `78`],
    correct: 3,
    explanation: `The correct series should be a GP with common ratio 3: 3, 9, 27, 81, 243. The term at position 4 should be 81, but it is shown as **78**, which breaks the pattern.`
  },
  {
    id: 26,
    difficulty: "Hard",
    question: `Find the wrong number in the series: 1, 3, 9, 21, 81`,
    options: [`9`, `21`, `3`, `81`],
    correct: 1,
    explanation: `The correct series should be a GP with common ratio 3: 1, 3, 9, 27, 81. The term at position 4 should be 27, but it is shown as **21**, which breaks the pattern.`
  },
  {
    id: 27,
    difficulty: "Hard",
    question: `Find the wrong number in the series: 1, 2, 5, 8, 16`,
    options: [`1`, `16`, `2`, `5`],
    correct: 3,
    explanation: `The correct series should be a GP with common ratio 2: 1, 2, 4, 8, 16. The term at position 3 should be 4, but it is shown as **5**, which breaks the pattern.`
  },
  {
    id: 28,
    difficulty: "Hard",
    question: `Find the wrong number in the series: 4, 8, 16, 30, 64`,
    options: [`4`, `30`, `16`, `64`],
    correct: 1,
    explanation: `The correct series should be a GP with common ratio 2: 4, 8, 16, 32, 64. The term at position 4 should be 32, but it is shown as **30**, which breaks the pattern.`
  },
  {
    id: 29,
    difficulty: "Hard",
    question: `Find the wrong number in the series: 25, 36, 49, 66, 81, 100`,
    options: [`36`, `25`, `66`, `49`],
    correct: 2,
    explanation: `The series should be squares of consecutive numbers 5 to 10: 25, 36, 49, 64, 81, 100. The term at position 4 should be 8^2 = 64, but it is shown as **66**.`
  },
  {
    id: 30,
    difficulty: "Hard",
    question: `Find the wrong number in the series: 25, 36, 49, 61, 81, 100`,
    options: [`61`, `81`, `36`, `25`],
    correct: 0,
    explanation: `The series should be squares of consecutive numbers 5 to 10: 25, 36, 49, 64, 81, 100. The term at position 4 should be 8^2 = 64, but it is shown as **61**.`
  },
  {
    id: 31,
    difficulty: "Hard",
    question: `Find the wrong number in the series: 4, 7, 16, 25, 36, 49`,
    options: [`49`, `7`, `16`, `25`],
    correct: 1,
    explanation: `The series should be squares of consecutive numbers 2 to 7: 4, 9, 16, 25, 36, 49. The term at position 2 should be 3^2 = 9, but it is shown as **7**.`
  },
  {
    id: 32,
    difficulty: "Hard",
    question: `Find the wrong number in the series: 36, 52, 64, 81, 100, 121`,
    options: [`64`, `36`, `100`, `52`],
    correct: 3,
    explanation: `The series should be squares of consecutive numbers 6 to 11: 36, 49, 64, 81, 100, 121. The term at position 2 should be 7^2 = 49, but it is shown as **52**.`
  },
  {
    id: 33,
    difficulty: "Hard",
    question: `Find the wrong number in the series: 16, 25, 36, 49, 61, 81`,
    options: [`81`, `25`, `61`, `49`],
    correct: 2,
    explanation: `The series should be squares of consecutive numbers 4 to 9: 16, 25, 36, 49, 64, 81. The term at position 5 should be 8^2 = 64, but it is shown as **61**.`
  },
  {
    id: 34,
    difficulty: "Hard",
    question: `Find the wrong number in the series: 4, 9, 15, 25, 36, 49`,
    options: [`25`, `49`, `15`, `4`],
    correct: 2,
    explanation: `The series should be squares of consecutive numbers 2 to 7: 4, 9, 16, 25, 36, 49. The term at position 3 should be 4^2 = 16, but it is shown as **15**.`
  },
  {
    id: 35,
    difficulty: "Hard",
    question: `Find the wrong number in the series: 4, 9, 16, 28, 36, 49`,
    options: [`49`, `4`, `28`, `16`],
    correct: 2,
    explanation: `The series should be squares of consecutive numbers 2 to 7: 4, 9, 16, 25, 36, 49. The term at position 4 should be 5^2 = 25, but it is shown as **28**.`
  },
  {
    id: 36,
    difficulty: "Hard",
    question: `Find the wrong number in the series: 4, 9, 17, 25, 36, 49`,
    options: [`36`, `17`, `4`, `9`],
    correct: 1,
    explanation: `The series should be squares of consecutive numbers 2 to 7: 4, 9, 16, 25, 36, 49. The term at position 3 should be 4^2 = 16, but it is shown as **17**.`
  },
  {
    id: 37,
    difficulty: "Medium",
    question: `Find the next number in the series: 6, 12, 20, 30, 42, ?`,
    options: [`56`, `26`, `60`, `50`],
    correct: 0,
    explanation: `Each term is the product of two consecutive integers: 2x3=6, 3x4=12, 4x5=20, and so on. Next term = 7x8 = **56**.`
  },
  {
    id: 38,
    difficulty: "Medium",
    question: `Find the next number in the series: 2, 6, 12, 20, 30, ?`,
    options: [`52`, `42`, `58`, `30`],
    correct: 1,
    explanation: `Each term is the product of two consecutive integers: 1x2=2, 2x3=6, 3x4=12, and so on. Next term = 6x7 = **42**.`
  },
  {
    id: 39,
    difficulty: "Medium",
    question: `Find the next number in the series: 12, 20, 30, 42, 56, ?`,
    options: [`72`, `84`, `93`, `47`],
    correct: 0,
    explanation: `Each term is the product of two consecutive integers: 3x4=12, 4x5=20, 5x6=30, and so on. Next term = 8x9 = **72**.`
  },
  {
    id: 40,
    difficulty: "Medium",
    question: `Find the next number in the series: 2, 6, 12, 20, 30, ?`,
    options: [`40`, `37`, `36`, `42`],
    correct: 3,
    explanation: `Each term is the product of two consecutive integers: 1x2=2, 2x3=6, 3x4=12, and so on. Next term = 6x7 = **42**.`
  },
  {
    id: 41,
    difficulty: "Medium",
    question: `Find the next number in the series: 20, 30, 42, 56, 72, ?`,
    options: [`58`, `110`, `90`, `92`],
    correct: 2,
    explanation: `Each term is the product of two consecutive integers: 4x5=20, 5x6=30, 6x7=42, and so on. Next term = 9x10 = **90**.`
  },
  {
    id: 42,
    difficulty: "Medium",
    question: `Find the next number in the series: 20, 30, 42, 56, 72, ?`,
    options: [`90`, `80`, `50`, `115`],
    correct: 0,
    explanation: `Each term is the product of two consecutive integers: 4x5=20, 5x6=30, 6x7=42, and so on. Next term = 9x10 = **90**.`
  },
  {
    id: 43,
    difficulty: "Medium",
    question: `Find the next number in the series: 6, 12, 20, 30, 42, ?`,
    options: [`76`, `56`, `53`, `59`],
    correct: 1,
    explanation: `Each term is the product of two consecutive integers: 2x3=6, 3x4=12, 4x5=20, and so on. Next term = 7x8 = **56**.`
  },
  {
    id: 44,
    difficulty: "Medium",
    question: `Find the next number in the series: 6, 12, 20, 30, 42, ?`,
    options: [`62`, `59`, `44`, `56`],
    correct: 3,
    explanation: `Each term is the product of two consecutive integers: 2x3=6, 3x4=12, 4x5=20, and so on. Next term = 7x8 = **56**.`
  },
  {
    id: 45,
    difficulty: "Hard",
    question: `Find the next number in the series: 18, 32, 50, 72, ?`,
    options: [`98`, `134`, `107`, `128`],
    correct: 0,
    explanation: `Each term follows the pattern 2 x n^2: 2x3^2=18, 2x4^2=32, 2x5^2=50, 2x6^2=72. Next term = 2x7^2 = **98**.`
  },
  {
    id: 46,
    difficulty: "Hard",
    question: `Find the next number in the series: 50, 72, 98, 128, ?`,
    options: [`166`, `154`, `192`, `162`],
    correct: 3,
    explanation: `Each term follows the pattern 2 x n^2: 2x5^2=50, 2x6^2=72, 2x7^2=98, 2x8^2=128. Next term = 2x9^2 = **162**.`
  },
  {
    id: 47,
    difficulty: "Hard",
    question: `Find the next number in the series: 108, 147, 192, 243, ?`,
    options: [`340`, `300`, `274`, `267`],
    correct: 1,
    explanation: `Each term follows the pattern 3 x n^2: 3x6^2=108, 3x7^2=147, 3x8^2=192, 3x9^2=243. Next term = 3x10^2 = **300**.`
  },
  {
    id: 48,
    difficulty: "Hard",
    question: `Find the next number in the series: 108, 147, 192, 243, ?`,
    options: [`309`, `316`, `314`, `300`],
    correct: 3,
    explanation: `Each term follows the pattern 3 x n^2: 3x6^2=108, 3x7^2=147, 3x8^2=192, 3x9^2=243. Next term = 3x10^2 = **300**.`
  },
  {
    id: 49,
    difficulty: "Hard",
    question: `Find the next number in the series: 72, 98, 128, 162, ?`,
    options: [`200`, `240`, `224`, `218`],
    correct: 0,
    explanation: `Each term follows the pattern 2 x n^2: 2x6^2=72, 2x7^2=98, 2x8^2=128, 2x9^2=162. Next term = 2x10^2 = **200**.`
  },
  {
    id: 50,
    difficulty: "Hard",
    question: `Find the next number in the series: 72, 98, 128, 162, ?`,
    options: [`200`, `235`, `236`, `192`],
    correct: 0,
    explanation: `Each term follows the pattern 2 x n^2: 2x6^2=72, 2x7^2=98, 2x8^2=128, 2x9^2=162. Next term = 2x10^2 = **200**.`
  },
  {
    id: 51,
    difficulty: "Hard",
    question: `Find the next number in the series: 27, 48, 75, 108, ?`,
    options: [`150`, `132`, `141`, `147`],
    correct: 3,
    explanation: `Each term follows the pattern 3 x n^2: 3x3^2=27, 3x4^2=48, 3x5^2=75, 3x6^2=108. Next term = 3x7^2 = **147**.`
  },
  {
    id: 52,
    difficulty: "Hard",
    question: `Find the next number in the series: 75, 108, 147, 192, ?`,
    options: [`188`, `258`, `231`, `243`],
    correct: 3,
    explanation: `Each term follows the pattern 3 x n^2: 3x5^2=75, 3x6^2=108, 3x7^2=147, 3x8^2=192. Next term = 3x9^2 = **243**.`
  },
  {
    id: 53,
    difficulty: "Very Hard",
    question: `Find the next number in the series: 4, 13, 54, 273, 1642, ?`,
    options: [`12711`, `10416`, `11499`, `11879`],
    correct: 2,
    explanation: `The multiplier and the added constant both increase by 1 at each step: x3+1, x4+2, x5+3, x6+4... Applying this pattern from 4 reproduces all shown terms. The next step is x7+5: 1642 x7+5 = **11499**.`
  },
  {
    id: 54,
    difficulty: "Very Hard",
    question: `Find the next number in the series: 4, 13, 54, 273, 1642, ?`,
    options: [`11499`, `11322`, `12381`, `10177`],
    correct: 0,
    explanation: `The multiplier and the added constant both increase by 1 at each step: x3+1, x4+2, x5+3, x6+4... Applying this pattern from 4 reproduces all shown terms. The next step is x7+5: 1642 x7+5 = **11499**.`
  },
  {
    id: 55,
    difficulty: "Very Hard",
    question: `Find the next number in the series: 4, 13, 54, 273, 1642, ?`,
    options: [`8659`, `11499`, `10116`, `8159`],
    correct: 1,
    explanation: `The multiplier and the added constant both increase by 1 at each step: x3+1, x4+2, x5+3, x6+4... Applying this pattern from 4 reproduces all shown terms. The next step is x7+5: 1642 x7+5 = **11499**.`
  },
  {
    id: 56,
    difficulty: "Very Hard",
    question: `Find the next number in the series: 3, 10, 42, 213, 1282, ?`,
    options: [`8979`, `9754`, `7593`, `8275`],
    correct: 0,
    explanation: `The multiplier and the added constant both increase by 1 at each step: x3+1, x4+2, x5+3, x6+4... Applying this pattern from 3 reproduces all shown terms. The next step is x7+5: 1282 x7+5 = **8979**.`
  },
  {
    id: 57,
    difficulty: "Very Hard",
    question: `Find the next number in the series: 2, 5, 17, 71, 359, ?`,
    options: [`2272`, `1619`, `2159`, `2364`],
    correct: 2,
    explanation: `The multiplier and the added constant both increase by 1 at each step: x2+1, x3+2, x4+3, x5+4... Applying this pattern from 2 reproduces all shown terms. The next step is x6+5: 359 x6+5 = **2159**.`
  },
  {
    id: 58,
    difficulty: "Very Hard",
    question: `Find the next number in the series: 3, 10, 42, 213, 1282, ?`,
    options: [`10655`, `9141`, `8979`, `9183`],
    correct: 2,
    explanation: `The multiplier and the added constant both increase by 1 at each step: x3+1, x4+2, x5+3, x6+4... Applying this pattern from 3 reproduces all shown terms. The next step is x7+5: 1282 x7+5 = **8979**.`
  },
  {
    id: 59,
    difficulty: "Very Hard",
    question: `Find the next number in the series: 1, 4, 18, 93, 562, ?`,
    options: [`4199`, `3939`, `3554`, `4065`],
    correct: 1,
    explanation: `The multiplier and the added constant both increase by 1 at each step: x3+1, x4+2, x5+3, x6+4... Applying this pattern from 1 reproduces all shown terms. The next step is x7+5: 562 x7+5 = **3939**.`
  },
  {
    id: 60,
    difficulty: "Very Hard",
    question: `Find the next number in the series: 3, 10, 42, 213, 1282, ?`,
    options: [`9511`, `8544`, `10125`, `8979`],
    correct: 3,
    explanation: `The multiplier and the added constant both increase by 1 at each step: x3+1, x4+2, x5+3, x6+4... Applying this pattern from 3 reproduces all shown terms. The next step is x7+5: 1282 x7+5 = **8979**.`
  },
  {
    id: 61,
    difficulty: "Very Hard",
    question: `Find the next number in the series: 6, 7, 9, 13, 21, ?`,
    options: [`57`, `37`, `40`, `46`],
    correct: 1,
    explanation: `The first differences are 1, 2, 4, 8 — each difference is 2 times the previous one (a geometric pattern of differences). Next difference = 16, so next term = 21 + 16 = **37**.`
  },
  {
    id: 62,
    difficulty: "Very Hard",
    question: `Find the next number in the series: 4, 6, 12, 30, 84, ?`,
    options: [`246`, `254`, `241`, `226`],
    correct: 0,
    explanation: `The first differences are 2, 6, 18, 54 — each difference is 3 times the previous one (a geometric pattern of differences). Next difference = 162, so next term = 84 + 162 = **246**.`
  },
  {
    id: 63,
    difficulty: "Very Hard",
    question: `Find the next number in the series: 9, 12, 18, 30, 54, ?`,
    options: [`132`, `102`, `92`, `114`],
    correct: 1,
    explanation: `The first differences are 3, 6, 12, 24 — each difference is 2 times the previous one (a geometric pattern of differences). Next difference = 48, so next term = 54 + 48 = **102**.`
  },
  {
    id: 64,
    difficulty: "Very Hard",
    question: `Find the next number in the series: 3, 6, 12, 24, 48, ?`,
    options: [`92`, `120`, `96`, `104`],
    correct: 2,
    explanation: `The first differences are 3, 6, 12, 24 — each difference is 2 times the previous one (a geometric pattern of differences). Next difference = 48, so next term = 48 + 48 = **96**.`
  },
  {
    id: 65,
    difficulty: "Very Hard",
    question: `Find the next number in the series: 8, 9, 11, 15, 23, ?`,
    options: [`47`, `42`, `19`, `39`],
    correct: 3,
    explanation: `The first differences are 1, 2, 4, 8 — each difference is 2 times the previous one (a geometric pattern of differences). Next difference = 16, so next term = 23 + 16 = **39**.`
  },
  {
    id: 66,
    difficulty: "Very Hard",
    question: `Find the next number in the series: 5, 7, 13, 31, 85, ?`,
    options: [`220`, `273`, `247`, `222`],
    correct: 2,
    explanation: `The first differences are 2, 6, 18, 54 — each difference is 3 times the previous one (a geometric pattern of differences). Next difference = 162, so next term = 85 + 162 = **247**.`
  },
  {
    id: 67,
    difficulty: "Very Hard",
    question: `Find the next number in the series: 1, 4, 13, 40, 121, ?`,
    options: [`364`, `472`, `296`, `326`],
    correct: 0,
    explanation: `The first differences are 3, 9, 27, 81 — each difference is 3 times the previous one (a geometric pattern of differences). Next difference = 243, so next term = 121 + 243 = **364**.`
  },
  {
    id: 68,
    difficulty: "Very Hard",
    question: `Find the next number in the series: 3, 8, 7, 7, 11, 9, 11, 14, ?`,
    options: [`13`, `14`, `15`, `11`],
    correct: 3,
    explanation: `This series has three interleaved patterns (every 3rd term belongs to the same sub-series). Series 1 (1st,4th,7th...): 3,7,11 (+4 each time). Series 2 (2nd,5th,8th...): 8,11,14 (+3 each time). Series 3 (3rd,6th,9th...): 7,9, and next = 7+4 = **11**.`
  },
  {
    id: 69,
    difficulty: "Very Hard",
    question: `Find the next number in the series: 6, 7, 6, 9, 9, 9, 12, 11, ?`,
    options: [`6`, `15`, `12`, `11`],
    correct: 2,
    explanation: `This series has three interleaved patterns (every 3rd term belongs to the same sub-series). Series 1 (1st,4th,7th...): 6,9,12 (+3 each time). Series 2 (2nd,5th,8th...): 7,9,11 (+2 each time). Series 3 (3rd,6th,9th...): 6,9, and next = 6+6 = **12**.`
  },
  {
    id: 70,
    difficulty: "Very Hard",
    question: `Find the next number in the series: 8, 8, 1, 11, 13, 3, 14, 18, ?`,
    options: [`-1`, `6`, `20`, `5`],
    correct: 3,
    explanation: `This series has three interleaved patterns (every 3rd term belongs to the same sub-series). Series 1 (1st,4th,7th...): 8,11,14 (+3 each time). Series 2 (2nd,5th,8th...): 8,13,18 (+5 each time). Series 3 (3rd,6th,9th...): 1,3, and next = 1+4 = **5**.`
  },
  {
    id: 71,
    difficulty: "Very Hard",
    question: `Find the next number in the series: 2, 4, 2, 6, 8, 4, 10, 12, ?`,
    options: [`8`, `-4`, `4`, `6`],
    correct: 3,
    explanation: `This series has three interleaved patterns (every 3rd term belongs to the same sub-series). Series 1 (1st,4th,7th...): 2,6,10 (+4 each time). Series 2 (2nd,5th,8th...): 4,8,12 (+4 each time). Series 3 (3rd,6th,9th...): 2,4, and next = 2+4 = **6**.`
  },
  {
    id: 72,
    difficulty: "Very Hard",
    question: `Find the next number in the series: 1, 3, 7, 4, 7, 9, 7, 11, ?`,
    options: [`11`, `1`, `14`, `15`],
    correct: 0,
    explanation: `This series has three interleaved patterns (every 3rd term belongs to the same sub-series). Series 1 (1st,4th,7th...): 1,4,7 (+3 each time). Series 2 (2nd,5th,8th...): 3,7,11 (+4 each time). Series 3 (3rd,6th,9th...): 7,9, and next = 7+4 = **11**.`
  },
  {
    id: 73,
    difficulty: "Very Hard",
    question: `Find the next number in the series: 6, 1, 8, 8, 6, 10, 10, 11, ?`,
    options: [`12`, `20`, `18`, `6`],
    correct: 0,
    explanation: `This series has three interleaved patterns (every 3rd term belongs to the same sub-series). Series 1 (1st,4th,7th...): 6,8,10 (+2 each time). Series 2 (2nd,5th,8th...): 1,6,11 (+5 each time). Series 3 (3rd,6th,9th...): 8,10, and next = 8+4 = **12**.`
  },
  {
    id: 74,
    difficulty: "Very Hard",
    question: `Find the next number in the series: 6, 2, 3, 9, 6, 5, 12, 10, ?`,
    options: [`16`, `4`, `-5`, `7`],
    correct: 3,
    explanation: `This series has three interleaved patterns (every 3rd term belongs to the same sub-series). Series 1 (1st,4th,7th...): 6,9,12 (+3 each time). Series 2 (2nd,5th,8th...): 2,6,10 (+4 each time). Series 3 (3rd,6th,9th...): 3,5, and next = 3+4 = **7**.`
  },
  {
    id: 75,
    difficulty: "Very Hard",
    question: `Find the next number in the series: 7, 14, 23, 36, ?`,
    options: [`49`, `48`, `45`, `53`],
    correct: 0,
    explanation: `Each term = n^2 + (nth prime number). For n=2: 2^2 + 3 = 7; for n=3: 3^2 + 5 = 14, and so on. Next term (n=6): 6^2 + 13 = **49**.`
  },
  {
    id: 76,
    difficulty: "Very Hard",
    question: `Find the next number in the series: 7, 14, 23, 36, ?`,
    options: [`40`, `59`, `69`, `49`],
    correct: 3,
    explanation: `Each term = n^2 + (nth prime number). For n=2: 2^2 + 3 = 7; for n=3: 3^2 + 5 = 14, and so on. Next term (n=6): 6^2 + 13 = **49**.`
  },
  {
    id: 77,
    difficulty: "Very Hard",
    question: `Find the next number in the series: 14, 23, 36, 49, ?`,
    options: [`66`, `45`, `69`, `87`],
    correct: 0,
    explanation: `Each term = n^2 + (nth prime number). For n=3: 3^2 + 5 = 14; for n=4: 4^2 + 7 = 23, and so on. Next term (n=7): 7^2 + 17 = **66**.`
  },
  {
    id: 78,
    difficulty: "Very Hard",
    question: `Find the next number in the series: 14, 23, 36, 49, ?`,
    options: [`68`, `78`, `90`, `66`],
    correct: 3,
    explanation: `Each term = n^2 + (nth prime number). For n=3: 3^2 + 5 = 14; for n=4: 4^2 + 7 = 23, and so on. Next term (n=7): 7^2 + 17 = **66**.`
  },
  {
    id: 79,
    difficulty: "Very Hard",
    question: `Find the next number in the series: 23, 36, 49, 66, ?`,
    options: [`83`, `92`, `51`, `98`],
    correct: 0,
    explanation: `Each term = n^2 + (nth prime number). For n=4: 4^2 + 7 = 23; for n=5: 5^2 + 11 = 36, and so on. Next term (n=8): 8^2 + 19 = **83**.`
  },
  {
    id: 80,
    difficulty: "Very Hard",
    question: `Find the next number in the series: 23, 36, 49, 66, ?`,
    options: [`69`, `68`, `83`, `108`],
    correct: 2,
    explanation: `Each term = n^2 + (nth prime number). For n=4: 4^2 + 7 = 23; for n=5: 5^2 + 11 = 36, and so on. Next term (n=8): 8^2 + 19 = **83**.`
  },
  {
    id: 81,
    difficulty: "Very Hard",
    question: `Find the next number in the series: 3, 7, 14, 23, ?`,
    options: [`30`, `42`, `16`, `36`],
    correct: 3,
    explanation: `Each term = n^2 + (nth prime number). For n=1: 1^2 + 2 = 3; for n=2: 2^2 + 3 = 7, and so on. Next term (n=5): 5^2 + 11 = **36**.`
  },
  {
    id: 82,
    difficulty: "Hard",
    question: `Find the next number in the series: 4, 5, 9, 27, ?`,
    options: [`99`, `119`, `153`, `123`],
    correct: 3,
    explanation: `Each term = n! + 3 (factorial plus a constant). Checking consecutive factorials with 3 added reproduces the series. Next term = 120! ... = 120 + 3 = **123**.`
  },
  {
    id: 83,
    difficulty: "Hard",
    question: `Find the next number in the series: 5, 9, 27, 123, ?`,
    options: [`708`, `723`, `819`, `963`],
    correct: 1,
    explanation: `Each term = n! + 3 (factorial plus a constant). Checking consecutive factorials with 3 added reproduces the series. Next term = 720! ... = 720 + 3 = **723**.`
  },
  {
    id: 84,
    difficulty: "Hard",
    question: `Find the next number in the series: 2, 2, 3, 7, ?`,
    options: [`5`, `19`, `25`, `21`],
    correct: 2,
    explanation: `Each term = n! + 1 (factorial plus a constant). Checking consecutive factorials with 1 added reproduces the series. Next term = 24! ... = 24 + 1 = **25**.`
  },
  {
    id: 85,
    difficulty: "Hard",
    question: `Find the next number in the series: 4, 8, 26, 122, ?`,
    options: [`707`, `672`, `722`, `626`],
    correct: 2,
    explanation: `Each term = n! + 2 (factorial plus a constant). Checking consecutive factorials with 2 added reproduces the series. Next term = 720! ... = 720 + 2 = **722**.`
  },
  {
    id: 86,
    difficulty: "Hard",
    question: `Find the next number in the series: 7, 25, 121, 721, ?`,
    options: [`4686`, `5981`, `5041`, `5685`],
    correct: 2,
    explanation: `Each term = n! + 1 (factorial plus a constant). Checking consecutive factorials with 1 added reproduces the series. Next term = 5040! ... = 5040 + 1 = **5041**.`
  },
  {
    id: 87,
    difficulty: "Hard",
    question: `Find the next number in the series: 2, 3, 7, 25, ?`,
    options: [`121`, `112`, `85`, `157`],
    correct: 0,
    explanation: `Each term = n! + 1 (factorial plus a constant). Checking consecutive factorials with 1 added reproduces the series. Next term = 120! ... = 120 + 1 = **121**.`
  },
  {
    id: 88,
    difficulty: "Medium",
    question: `Find the next letter in the series: E, H, K, N, Q, ?`,
    options: [`S`, `W`, `U`, `T`],
    correct: 3,
    explanation: `Converting letters to their position numbers (A=1, B=2, ... Z=26): E=5, H=8, K=11, N=14, Q=17. The numbers increase by 3 each time. Next value = 17+3 = 20, which corresponds to letter **T**.`
  },
  {
    id: 89,
    difficulty: "Medium",
    question: `Find the next letter in the series: H, J, L, N, P, ?`,
    options: [`R`, `Q`, `P`, `T`],
    correct: 0,
    explanation: `Converting letters to their position numbers (A=1, B=2, ... Z=26): H=8, J=10, L=12, N=14, P=16. The numbers increase by 2 each time. Next value = 16+2 = 18, which corresponds to letter **R**.`
  },
  {
    id: 90,
    difficulty: "Medium",
    question: `Find the next letter in the series: C, G, K, O, S, ?`,
    options: [`U`, `T`, `X`, `W`],
    correct: 3,
    explanation: `Converting letters to their position numbers (A=1, B=2, ... Z=26): C=3, G=7, K=11, O=15, S=19. The numbers increase by 4 each time. Next value = 19+4 = 23, which corresponds to letter **W**.`
  },
  {
    id: 91,
    difficulty: "Medium",
    question: `Find the next letter in the series: F, J, N, R, V, ?`,
    options: [`Z`, `C`, `A`, `Y`],
    correct: 0,
    explanation: `Converting letters to their position numbers (A=1, B=2, ... Z=26): F=6, J=10, N=14, R=18, V=22. The numbers increase by 4 each time. Next value = 22+4 = 26, which corresponds to letter **Z**.`
  },
  {
    id: 92,
    difficulty: "Medium",
    question: `Find the next letter in the series: C, F, I, L, O, ?`,
    options: [`P`, `R`, `Q`, `T`],
    correct: 1,
    explanation: `Converting letters to their position numbers (A=1, B=2, ... Z=26): C=3, F=6, I=9, L=12, O=15. The numbers increase by 3 each time. Next value = 15+3 = 18, which corresponds to letter **R**.`
  },
  {
    id: 93,
    difficulty: "Medium",
    question: `Find the next letter in the series: A, D, G, J, M, ?`,
    options: [`R`, `S`, `P`, `O`],
    correct: 2,
    explanation: `Converting letters to their position numbers (A=1, B=2, ... Z=26): A=1, D=4, G=7, J=10, M=13. The numbers increase by 3 each time. Next value = 13+3 = 16, which corresponds to letter **P**.`
  },
  {
    id: 94,
    difficulty: "Medium",
    question: `Find the next letter in the series: J, L, N, P, R, ?`,
    options: [`T`, `U`, `V`, `Q`],
    correct: 0,
    explanation: `Converting letters to their position numbers (A=1, B=2, ... Z=26): J=10, L=12, N=14, P=16, R=18. The numbers increase by 2 each time. Next value = 18+2 = 20, which corresponds to letter **T**.`
  },
  {
    id: 95,
    difficulty: "Medium",
    question: `Find the next letter in the series: H, L, P, T, X, ?`,
    options: [`D`, `E`, `Z`, `B`],
    correct: 3,
    explanation: `Converting letters to their position numbers (A=1, B=2, ... Z=26): H=8, L=12, P=16, T=20, X=24. The numbers increase by 4 each time. Next value = 24+4 = 28, which corresponds to letter **B**.`
  },
  {
    id: 96,
    difficulty: "Very Hard",
    question: `Find the next number in the series: 1, 6, 15, 28, ?`,
    options: [`29`, `45`, `60`, `40`],
    correct: 1,
    explanation: `Each term follows the formula 2n^2 - 1n for n = 1,2,3,4. Verifying: n=1 gives 1, n=2 gives 6, etc. Next term (n=5) = 2x5^2-1x5 = **45**.`
  },
  {
    id: 97,
    difficulty: "Very Hard",
    question: `Find the next number in the series: 1, 6, 15, 28, ?`,
    options: [`35`, `42`, `45`, `43`],
    correct: 2,
    explanation: `Each term follows the formula 2n^2 - 1n for n = 1,2,3,4. Verifying: n=1 gives 1, n=2 gives 6, etc. Next term (n=5) = 2x5^2-1x5 = **45**.`
  },
  {
    id: 98,
    difficulty: "Very Hard",
    question: `Find the next number in the series: 15, 28, 45, 66, ?`,
    options: [`81`, `100`, `91`, `97`],
    correct: 2,
    explanation: `Each term follows the formula 2n^2 - 1n for n = 3,4,5,6. Verifying: n=3 gives 15, n=4 gives 28, etc. Next term (n=7) = 2x7^2-1x7 = **91**.`
  },
  {
    id: 99,
    difficulty: "Very Hard",
    question: `Find the next number in the series: 12, 24, 40, 60, ?`,
    options: [`84`, `69`, `78`, `79`],
    correct: 0,
    explanation: `Each term follows the formula 2n^2 + 2n for n = 2,3,4,5. Verifying: n=2 gives 12, n=3 gives 24, etc. Next term (n=6) = 2x6^2+2x6 = **84**.`
  },
  {
    id: 100,
    difficulty: "Very Hard",
    question: `Find the next number in the series: 21, 36, 55, 78, ?`,
    options: [`115`, `145`, `105`, `81`],
    correct: 2,
    explanation: `Each term follows the formula 2n^2 + 1n for n = 3,4,5,6. Verifying: n=3 gives 21, n=4 gives 36, etc. Next term (n=7) = 2x7^2+1x7 = **105**.`
  }
];
