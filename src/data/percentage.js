export const theory = [
  {
    title: "Basic Percentage Concept",
    content: `Percentage means 'per hundred' and is denoted by %. To say x% means x out of every 100, i.e., x/100.

**Key idea:** Percentage is a dimensionless ratio that provides a common scale (base 100) for comparison.

**Converting to percentage:** Multiply the fraction or decimal by 100.
0.45 = 45%, 3/5 = (3/5) × 100 = 60%

**Converting from percentage:** Divide by 100.
72% = 72/100 = 0.72 = 18/25

**Exam insight:** Most competitive exam questions use percentage as an intermediate step — converting a given ratio to percentage or vice versa is the first operation in nearly every problem.`
  },
  {
    title: "Percentage Change (Increase and Decrease)",
    content: `**Percentage Increase** = (Increase / Original) × 100
**Percentage Decrease** = (Decrease / Original) × 100

General formula: % Change = [(New Value − Old Value) / Old Value] × 100
A positive result means increase; negative means decrease.

**Shortcut:** If a quantity changes from A to B:
% Change = [(B − A) / A] × 100

**Example:** Price rises from 250 to 300.
% Increase = (50/250) × 100 = 20%

**Exam trap:** Always use the ORIGINAL value as the base, not the new value. If a price increases from 200 to 250, the increase is 25% (50/200), NOT 20% (50/250).`
  },
  {
    title: "Successive Percentage Changes",
    content: `When two successive percentage changes of a% and b% are applied:

**Net effect** = a + b + (ab/100) %

**Special cases:**
• Two successive increases of a% and b%: Net = a + b + ab/100
• Two successive decreases of a% and b%: Net = −a − b + ab/100 (use negative values)
• Increase of a% then decrease of b%: Net = a − b − ab/100

**Three successive changes of a%, b%, c%:**
Final value = Original × (1 + a/100)(1 + b/100)(1 + c/100)
Use negative sign for decrease.

**Exam shortcut:** For two equal successive increases of r%:
Net effect = 2r + r²/100
For two equal successive decreases of r%:
Net effect = −2r + r²/100

**Example:** Two successive discounts of 20% and 10%:
Net = −20 − 10 + (20×10)/100 = −28%. So effective discount = 28%.`
  },
  {
    title: "Percentage to Fraction Conversion",
    content: `Memorize these standard conversions — they save 30–60 seconds per question in exams:

| Percentage | Fraction |
|-----------|----------|
| 10% | 1/10 |
| 12.5% | 1/8 |
| 14.28% | 1/7 |
| 16.67% | 1/6 |
| 20% | 1/5 |
| 25% | 1/4 |
| 33.33% | 1/3 |
| 37.5% | 3/8 |
| 40% | 2/5 |
| 50% | 1/2 |
| 62.5% | 5/8 |
| 66.67% | 2/3 |
| 75% | 3/4 |
| 87.5% | 7/8 |

**Exam tip:** When you see 14.28% in a question, immediately think 1/7. This fraction-percentage equivalence is the single most powerful shortcut in percentage problems.`
  },
  {
    title: "Fraction to Percentage Conversion",
    content: `To convert a fraction to percentage, multiply by 100.

**Key fractions to memorize:**
1/2 = 50%, 1/3 = 33.33%, 1/4 = 25%, 1/5 = 20%, 1/6 = 16.67%
1/7 = 14.28%, 1/8 = 12.5%, 1/9 = 11.11%, 1/10 = 10%
1/11 = 9.09%, 1/12 = 8.33%, 1/13 = 7.69%, 1/14 = 7.14%, 1/15 = 6.67%

**Derived fractions:**
2/7 = 28.57%, 3/7 = 42.86%, 4/7 = 57.14%, 5/7 = 71.43%, 6/7 = 85.71%
2/9 = 22.22%, 4/9 = 44.44%, 5/9 = 55.56%, 7/9 = 77.78%, 8/9 = 88.89%

**Exam strategy:** For SSC/Bank exams, convert the percentage to the nearest fraction, compute using the fraction, then adjust. Example: 37.5% of 640 = (3/8) × 640 = 240.`
  },
  {
    title: "Percentage of a Number",
    content: `To find x% of N: Multiply N by x/100, i.e., (x × N)/100.

**Shortcut using fractions:**
25% of N = N/4, 20% of N = N/5, 12.5% of N = N/8, 33.33% of N = N/3

**Breaking down complex percentages:**
47% of 800 = (50% − 3%) of 800 = 400 − 24 = 376
Or: 47% of 800 = (40% + 7%) of 800 = 320 + 56 = 376

**Successive application:**
15% of 20% of 500 = 0.15 × 0.20 × 500 = 15
Shortcut: (15 × 20 / 100)% of 500 = 3% of 500 = 15

**Exam tip for large numbers:**
x% of y = y% of x. So 17% of 300 = 300% of 17 = 3 × 17 = 51.
This reversal trick is extremely useful when one number is simpler.`
  },
  {
    title: "Reverse Percentage (Finding the Original Value)",
    content: `When the final value after a percentage change is known, work backward to find the original.

**After increase:** If a value increases by x% to become V:
Original = V × 100/(100 + x)

**After decrease:** If a value decreases by x% to become V:
Original = V × 100/(100 − x)

**Example:** After a 20% increase, price is 600. Original = 600 × 100/120 = 500.
After a 25% decrease, price is 450. Original = 450 × 100/75 = 600.

**Fraction shortcut:**
20% increase means the value becomes 6/5 of original. So original = V × 5/6.
25% decrease means the value becomes 3/4 of original. So original = V × 4/3.

**Exam trap:** If the price after a 20% discount is 480, the original is 480 × 100/80 = 600. Students often mistakenly calculate 20% of 480 = 96 and add to get 576 — this is WRONG.`
  },
  {
    title: "Percentage Comparison",
    content: `When comparing two quantities using percentages:

**A is what % more than B?** = [(A − B) / B] × 100
**A is what % less than B?** = [(B − A) / B] × 100

**Key insight:** The BASE changes depending on the phrasing.
"A is what % of B" → Base is B
"B is what % of A" → Base is A

**Example:** A = 80, B = 60
A is what % more than B? = (20/60) × 100 = 33.33%
B is what % less than A? = (20/80) × 100 = 25%

**Fraction shortcut for comparison:**
If A/B = 5/4, then A is 25% more than B, and B is 20% less than A.
If A/B = 7/5, then A is 40% more than B, and B is 2/7 = 28.57% less than A.

**Exam formula:** If A is x% more than B, then B is [x/(100+x)] × 100 % less than A.
If A is x% less than B, then B is [x/(100−x)] × 100 % more than A.`
  },
  {
    title: "Population and Depreciation Problems",
    content: `**Population Growth (Compound model):**
P(n) = P₀ × (1 + r/100)ⁿ
Where P₀ = initial population, r = growth rate per period, n = number of periods.

**Population Decrease / Migration:**
P(n) = P₀ × (1 − r/100)ⁿ

**Depreciation:**
V(n) = V₀ × (1 − r/100)ⁿ
Where V₀ = initial value, r = depreciation rate, n = number of years.

**Exam shortcuts:**
• For 2 years at r%: Final = P₀(1 + r/100)²
  = P₀ × [1 + 2r/100 + r²/10000]

• For 10% growth, multiplier = 1.1. For 2 years: 1.21. For 3 years: 1.331.
• For 20% depreciation, multiplier = 0.8. For 2 years: 0.64. For 3 years: 0.512.

**Different rates for different years:**
P = P₀ × (1 + r₁/100) × (1 + r₂/100) × (1 + r₃/100)

**Example:** Population 50000 grows at 10% for 2 years.
After 2 years = 50000 × 1.1 × 1.1 = 60500.`
  },
  {
    title: "Percentage in Profit and Loss Context",
    content: `**Profit %** = (Profit / Cost Price) × 100
**Loss %** = (Loss / Cost Price) × 100

Note: The base is ALWAYS Cost Price (CP), not Selling Price (SP).

**SP in terms of CP:**
SP = CP × (100 + Profit%) / 100 for profit
SP = CP × (100 − Loss%) / 100 for loss

**CP in terms of SP:**
CP = SP × 100 / (100 + Profit%) for profit
CP = SP × 100 / (100 − Loss%) for loss

**Successive discounts as percentages:**
Two discounts of d₁% and d₂% give: Net discount = d₁ + d₂ − d₁d₂/100

**Marked Price problems:**
If MP is x% above CP and discount is d%:
Profit% = x − d − xd/100

**Exam insight:** When profit% and loss% are equal at p%, and items are sold at these rates, there is always a net loss of p²/100 %.`
  },
  {
    title: "Percentage in CI/SI Context",
    content: `**Simple Interest:** SI = P × R × T / 100
Here R is the rate percent per annum.

**Compound Interest:** CI = P[(1 + R/100)ⁿ − 1]

**Difference between CI and SI:**
For 2 years: CI − SI = P × (R/100)²
For 3 years: CI − SI = P × (R/100)² × (3 + R/100)

**Percentage of principal earned as interest:**
SI as % of principal = R × T (directly gives the percentage)
For CI: % = [(1 + R/100)ⁿ − 1] × 100

**Rate doubling shortcut:**
At SI, principal doubles in T = 100/R years.
At CI, use Rule of 72: doubles in approximately 72/R years.

**Exam tip:** If SI for 2 years is 16% of principal, then R × 2 = 16, so R = 8%.
If CI for 2 years is 16.64% of principal, then 2R + R²/100 = 16.64.
2R + R²/100 = 16.64 → R = 8% (since 16 + 0.64 = 16.64).`
  },
  {
    title: "Percentage Error",
    content: `**Percentage Error** = [(Measured Value − Actual Value) / Actual Value] × 100

**In measurement problems:**
If length is measured as L' instead of L:
% Error in length = [(L' − L) / L] × 100

**Error in area (rectangle with sides a and b):**
If errors in sides are x% and y%:
% Error in area = x + y + xy/100

**Error in volume (cuboid with sides a, b, c):**
If errors are x%, y%, z%:
Approximate % error in volume = x + y + z (for small errors)
Exact: V' = V × (1 + x/100)(1 + y/100)(1 + z/100)

**Error in square of a quantity:**
If error in x is e%, error in x² is approximately 2e%.
If error in x is e%, error in x³ is approximately 3e%.

**Exam application:** If radius of a circle is measured 5% more:
% Error in area = 2 × 5 + 5²/100 = 10.25%
% Error in circumference = 5% (linear relation).`
  },
  {
    title: "Percentage Points vs Percentage Change",
    content: `**Percentage points** measure the arithmetic difference between two percentage values.
**Percentage change** measures the relative change.

**Example:** Interest rate rises from 8% to 10%.
• Change = 2 percentage points
• Percentage change = (2/8) × 100 = 25%

**Why this matters in exams:**
"Market share increased from 20% to 25%" →
Increase = 5 percentage points
% increase in market share = (5/20) × 100 = 25%

**Data Interpretation application:**
If sector A had 30% share last year and 36% this year:
"A's share increased by 6 percentage points" — CORRECT
"A's share increased by 20%" — ALSO CORRECT (6/30 × 100)
Both statements are valid but mean different things.

**Exam trap:** Many DI questions specifically test whether you confuse percentage points with percentage change. Read the question carefully to determine which is being asked.`
  },
  {
    title: "Exam Shortcuts for Percentage",
    content: `**1. Reversal trick:** x% of y = y% of x.
So 7.5% of 400 = 400% of 7.5 = 4 × 7.5 = 30.

**2. Fraction method:** Convert % to the nearest fraction and compute.
37.5% of 960 = (3/8) × 960 = 360.

**3. 1% method:** Find 1% first, then scale.
23% of 700: 1% = 7, so 23% = 161.

**4. 10% method:** Find 10%, then build.
17% of 500: 10% = 50, 5% = 25, 2% = 10 → 17% = 85.

**5. Successive change shortcut:**
a + b + ab/100 for two successive changes.

**6. Reverse percentage fraction shortcut:**
After x% increase, original = New × denominator/(denominator + numerator) if x = numerator/denominator expressed simply.
After 25% increase: original = New × 4/5.
After 33.33% increase: original = New × 3/4.

**7. Comparison shortcut:**
If A is r% more than B, then B is [100r/(100+r)]% less than A.

**8. Net change for equal increase and decrease:**
If value increases and decreases by same x%, net change = −x²/100 % (always a loss).`
  }
];

export const formulas = [
  {
    name: "Basic Percentage Formula",
    formula: "x% of N = (x × N) / 100",
    note: "Foundation of all percentage calculations. Use fraction equivalents for speed."
  },
  {
    name: "Percentage Increase",
    formula: "% Increase = [(New − Old) / Old] × 100",
    note: "Base is always the ORIGINAL (old) value."
  },
  {
    name: "Percentage Decrease",
    formula: "% Decrease = [(Old − New) / Old] × 100",
    note: "Base is always the ORIGINAL (old) value."
  },
  {
    name: "Successive Percentage Change",
    formula: "Net % change = a + b + (ab / 100)",
    note: "For two successive changes of a% and b%. Use negative values for decrease."
  },
  {
    name: "1/2 as Percentage",
    formula: "1/2 = 50%",
    note: "Multiply or divide by 2 for quick calculation."
  },
  {
    name: "1/3 as Percentage",
    formula: "1/3 = 33.33%",
    note: "Recurring decimal. 2/3 = 66.67%."
  },
  {
    name: "1/4 as Percentage",
    formula: "1/4 = 25%",
    note: "3/4 = 75%. Very commonly tested."
  },
  {
    name: "1/5 as Percentage",
    formula: "1/5 = 20%",
    note: "2/5 = 40%, 3/5 = 60%, 4/5 = 80%."
  },
  {
    name: "1/6 as Percentage",
    formula: "1/6 = 16.67%",
    note: "5/6 = 83.33%. Appears in profit/loss problems."
  },
  {
    name: "1/7 as Percentage",
    formula: "1/7 = 14.28%",
    note: "Multiples: 2/7 = 28.57%, 3/7 = 42.86%, 4/7 = 57.14%, 5/7 = 71.43%, 6/7 = 85.71%."
  },
  {
    name: "1/8 as Percentage",
    formula: "1/8 = 12.5%",
    note: "3/8 = 37.5%, 5/8 = 62.5%, 7/8 = 87.5%. Very frequent in bank exams."
  },
  {
    name: "1/9 as Percentage",
    formula: "1/9 = 11.11%",
    note: "2/9 = 22.22%, 4/9 = 44.44%. Pattern: repeating digits."
  },
  {
    name: "1/10 as Percentage",
    formula: "1/10 = 10%",
    note: "Simplest conversion. Use as building block for other percentages."
  },
  {
    name: "1/11 as Percentage",
    formula: "1/11 = 9.09%",
    note: "Pattern: 9.09%, 18.18%, 27.27%, ..., 90.91%."
  },
  {
    name: "1/12 as Percentage",
    formula: "1/12 = 8.33%",
    note: "5/12 = 41.67%, 7/12 = 58.33%."
  },
  {
    name: "1/13 as Percentage",
    formula: "1/13 = 7.69%",
    note: "Less common but appears in advanced DI problems."
  },
  {
    name: "1/14 as Percentage",
    formula: "1/14 = 7.14%",
    note: "Half of 1/7 = 14.28%, so 1/14 = 7.14%."
  },
  {
    name: "1/15 as Percentage",
    formula: "1/15 = 6.67%",
    note: "1/15 = (1/3) × (1/5) = 6.67%. Useful in time-and-work percentage conversions."
  },
  {
    name: "Reverse Percentage (After Increase)",
    formula: "Original = Final Value × 100 / (100 + x)",
    note: "When a value is increased by x% and the result is known."
  },
  {
    name: "Reverse Percentage (After Decrease)",
    formula: "Original = Final Value × 100 / (100 − x)",
    note: "When a value is decreased by x% and the result is known."
  },
  {
    name: "Net Change for Equal Successive Changes",
    formula: "Net % change = −x² / 100",
    note: "When a value increases and then decreases by the same x%, there is always a net loss."
  },
  {
    name: "Percentage Error",
    formula: "% Error = [(Measured − Actual) / Actual] × 100",
    note: "Positive means overestimate, negative means underestimate."
  },
  {
    name: "Population Growth (Compound)",
    formula: "P(n) = P₀ × (1 + r/100)ⁿ",
    note: "P₀ = initial population, r = growth rate %, n = number of periods."
  },
  {
    name: "Depreciation Formula",
    formula: "V(n) = V₀ × (1 − r/100)ⁿ",
    note: "V₀ = initial value, r = depreciation rate %, n = number of years."
  },
  {
    name: "Percentage Error in Product (Area)",
    formula: "% Error in area ≈ x + y + xy/100",
    note: "When two dimensions have errors of x% and y% respectively."
  },
  {
    name: "Comparison: A more than B",
    formula: "% more = [(A − B) / B] × 100",
    note: "Base is B (the one being compared TO)."
  },
  {
    name: "Inverse Comparison Conversion",
    formula: "If A is x% more than B, B is [100x/(100+x)]% less than A",
    note: "If A is x% less than B, B is [100x/(100−x)]% more than A."
  },
  {
    name: "CI − SI Difference (2 years)",
    formula: "CI − SI = P × (R/100)²",
    note: "Works only for 2-year period. For 3 years: P(R/100)²(3 + R/100)."
  }
];

export const sampleQuestions = [
  {
    id: 1,
    question: "If the price of sugar increases by 25%, by what percentage should a household reduce consumption so that the expenditure remains the same?",
    solution: "Let original price = P, original consumption = C. Expenditure = PC. New price = 1.25P. New consumption = C'. For same expenditure: 1.25P × C' = PC → C' = C/1.25 = 4C/5. Reduction = C − 4C/5 = C/5. % Reduction = (1/5) × 100 = 20%. Shortcut: Required reduction = [increase/(100+increase)] × 100 = 25/125 × 100 = 20%.",
    answer: "20%",
    difficulty: "Medium"
  },
  {
    id: 2,
    question: "A's salary is 30% more than B's salary. By what percentage is B's salary less than A's?",
    solution: "Let B's salary = 100. Then A's salary = 130. Difference = 30. B's salary is less than A's by (30/130) × 100 = 300/13 = 23.08%. Shortcut: If A is x% more than B, then B is [x/(100+x)] × 100 % less than A = [30/130] × 100 = 23.08%.",
    answer: "23.08%",
    difficulty: "Easy"
  },
  {
    id: 3,
    question: "The population of a town is 50,000. It increases by 10% in the first year and by 20% in the second year. What is the population after 2 years?",
    solution: "After Year 1: 50000 × 1.10 = 55000. After Year 2: 55000 × 1.20 = 66000. Alternatively: 50000 × 1.1 × 1.2 = 50000 × 1.32 = 66000.",
    answer: "66,000",
    difficulty: "Easy"
  },
  {
    id: 4,
    question: "Two successive discounts of 20% and 15% are equivalent to a single discount of what percent?",
    solution: "Using successive change formula: Net = −20 − 15 + (20 × 15)/100 = −35 + 3 = −32. So the effective single discount is 32%. Verification: On Rs 100 → after 20% discount = 80 → after 15% discount = 80 × 0.85 = 68. Discount = 32%.",
    answer: "32%",
    difficulty: "Medium"
  },
  {
    id: 5,
    question: "If the radius of a circle is increased by 10%, what is the percentage increase in its area?",
    solution: "Area = πr². If r increases by 10%, new r = 1.1r. New area = π(1.1r)² = 1.21πr². % Increase = (1.21 − 1) × 100 = 21%. Shortcut: For x% increase in a dimension, % increase in area (square relation) = 2x + x²/100 = 20 + 1 = 21%.",
    answer: "21%",
    difficulty: "Medium"
  },
  {
    id: 6,
    question: "In an election, candidate A got 60% of the total votes and won by 7200 votes. Find the total number of votes.",
    solution: "A got 60%, so B got 40%. Difference = 60% − 40% = 20% of total votes = 7200. Total votes = 7200 / 0.20 = 36000.",
    answer: "36,000",
    difficulty: "Medium"
  },
  {
    id: 7,
    question: "The value of a machine depreciates by 15% per year. If the present value is Rs 85,000, what will be its value after 2 years?",
    solution: "After 2 years = 85000 × (1 − 15/100)² = 85000 × (0.85)² = 85000 × 0.7225 = 61412.50.",
    answer: "Rs 61,412.50",
    difficulty: "Medium"
  },
  {
    id: 8,
    question: "A number is first increased by 20% and then decreased by 20%. What is the net percentage change?",
    solution: "Net change = 20 − 20 − (20 × 20)/100 = 0 − 4 = −4%. So there is a net decrease of 4%. Shortcut: When a value increases and decreases by same x%, net change = −x²/100 = −400/100 = −4%.",
    answer: "4% decrease",
    difficulty: "Easy"
  },
  {
    id: 9,
    question: "A student scored 372 marks out of 500. What is the percentage of marks obtained? If the passing percentage is 40%, how many marks more than the passing marks did the student get?",
    solution: "Percentage obtained = (372/500) × 100 = 74.4%. Passing marks = 40% of 500 = 200. Marks above passing = 372 − 200 = 172.",
    answer: "74.4%; 172 marks above passing",
    difficulty: "Easy"
  }
];

export const practiceQuestions = [
  {
    "id": 1,
    "question": "The ratio of expenditure to savings of Richa is 2 : 1. If her income and expenditure increase by 20% and 15%, respectively, then find the percentage increase in her savings.",
    "options": [
      "35%",
      "30%",
      "20%",
      "25%"
    ],
    "correct": 1,
    "answer": "30%",
    "solution": "Expenditure : savings = 2 : 1, so take expenditure = 2x, savings = x, income = 3x.\nNew income = 1.2 × 3x = 3.6x\nNew expenditure = 1.15 × 2x = 2.3x\nNew savings = 3.6x − 2.3x = 1.3x\nIncrease in savings = (1.3x − x)/x × 100 = 30%",
    "exam": "CHSL Tier II - 10 Jan 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 2,
    "question": "In an election, a candidate who gets 90% votes is elected by a margin of 800 votes. What is the total number of votes polled? Note: Only two candidates are contesting the election and assume all the votes were valid.",
    "options": [
      "1050",
      "950",
      "1000",
      "900"
    ],
    "correct": 2,
    "answer": "1000",
    "solution": "Winner gets 90% of the votes, so the loser gets 10%.\nMargin = 90% − 10% = 80% of total votes = 800\nTotal votes = 800 × 100/80 = 1000",
    "exam": "CHSL Tier II - 10 Jan 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 3,
    "question": "In an election between two candidates, one got 65% of the total valid votes. 20% of the votes were invalid. If the total number of votes was 7,500, the number of valid votes that the other candidate got was:",
    "options": [
      "1,900",
      "1,700",
      "2,100",
      "4,300"
    ],
    "correct": 2,
    "answer": "2,100",
    "solution": "Invalid votes = 20% of 7500 = 1500\nValid votes = 7500 − 1500 = 6000\nOne candidate gets 65% of valid votes, so the others get 35%.\nVotes for the other candidate(s) = 35% of 6000 = 2100",
    "exam": "CHSL - 2 July 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 4,
    "question": "A man spends 35% of his monthly income on food and four-thirteenths of the remaining income on transport. He incurs some other expenses but also saves Rs.6,300 per month, the latter being equal to 20% of the balance remaining just after spending on food and transport. What is his monthly income (in Rs.)?",
    "options": [
      "63000",
      "72000",
      "70000",
      "67500"
    ],
    "correct": 2,
    "answer": "70000",
    "solution": "Let monthly income = X.\nFood = 35% of X, leaving 65% of X = 13X/20.\nTransport = 4/13 of 13X/20 = X/5 = 20% of X\nBalance after food and transport = X − 0.35X − 0.20X = 0.45X\nSavings = 20% of 0.45X = 0.09X = 6300\nX = 6300/0.09 = 70000",
    "exam": "CHSL - 2 July 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 5,
    "question": "If Arun's salary was decreased by 50% and subsequently increased by 50%, then how much percent did he lose?",
    "options": [
      "25%",
      "40%",
      "10%",
      "36%"
    ],
    "correct": 0,
    "answer": "25%",
    "solution": "Let Arun's salary = 100.\nAfter a 50% cut: 50\nAfter a 50% raise: 50 × 1.5 = 75\nNet loss = (100 − 75)/100 × 100 = 25%",
    "exam": "CHSL - 1 July 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 6,
    "question": "A man spent 60% of his salary on household expenses, 20% of his salary on rent, and out of the remaining salary, he donated 80% to a trust. If he is left with Rs 20,000, then what is his salary?",
    "options": [
      "Rs. 4,00,000",
      "Rs. 5,00,000",
      "Rs. 5,50,000",
      "Rs. 50,000"
    ],
    "correct": 1,
    "answer": "Rs. 5,00,000",
    "solution": "Let salary = S.\nHousehold 60% + rent 20% = 0.80S spent, leaving 0.20S.\nDonation = 80% of 0.20S = 0.16S\nLeft = 0.20S − 0.16S = 0.04S = 20,000\nS = 20,000/0.04 = Rs. 5,00,000",
    "exam": "CHSL - 1 July 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 7,
    "question": "Mohan gets a 12% increase in his sale amount in the first year and a 15% increase in the second year, with that his present sale is Rs 1,28,800. What was his sale two years ago?",
    "options": [
      "Rs 1,25,000",
      "Rs 1,50,000",
      "Rs 1,75,000",
      "Rs 1,00,000"
    ],
    "correct": 3,
    "answer": "Rs 1,00,000",
    "solution": "Let the sale 2 years ago = S.\nAfter +12% then +15%: S × 1.12 × 1.15 = 1.288S\n1.288S = 1,28,800\nS = 1,28,800/1.288 = Rs 1,00,000",
    "exam": "CHSL - 1 July 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 8,
    "question": "The price of an electric bike was Rs 1,25,000 last year. This year, its price decreased by 30%. What is the price (in Rs) of the electric bike year?",
    "options": [
      "86,000",
      "87,500",
      "86,500",
      "87,000"
    ],
    "correct": 1,
    "answer": "87,500",
    "solution": "Last year's price = Rs. 1,25,000\nThis year it is 30% lower, i.e. 70% of last year's price.\nPrice = 1,25,000 × 70/100 = Rs. 87,500",
    "exam": "CHSL - 1 July 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 9,
    "question": "If out of 75 toys 18 are for boys and the rest are for girls, then what is the percentage of toys for girls?",
    "options": [
      "18%",
      "57%",
      "67%",
      "76%"
    ],
    "correct": 3,
    "answer": "76%",
    "solution": "Toys for girls = 75 − 18 = 57\nPercentage for girls = 57/75 × 100 = 76%",
    "exam": "CHSL - 1 July 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 10,
    "question": "Three candidates in an election received 1136, 7636, and 11628 votes, respectively. What was the winning candidate's percentage of the total votes?",
    "options": [
      "52%",
      "61%",
      "59%",
      "57%"
    ],
    "correct": 3,
    "answer": "57%",
    "solution": "Total votes = 1136 + 7636 + 11628 = 20400\nWinner's votes = 11628\nWinner's share = 11628/20400 × 100 = 57%",
    "exam": "CHSL - 1 July 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 11,
    "question": "In an election between two candidates A and B, A got 33% of total votes cast and still lost by 55,522 votes. Find the total number of votes got by B.",
    "options": [
      "1,09,114",
      "1,09,141",
      "1,04,911",
      "1,09,411"
    ],
    "correct": 3,
    "answer": "1,09,411",
    "solution": "Let total votes = T; A gets 0.33T and B gets the rest, 0.67T.\nB − A = 0.67T − 0.33T = 0.34T = 55,522\nT = 55,522/0.34 = 1,63,300\nB's votes = 0.67 × 1,63,300 = 1,09,411",
    "exam": "CHSL - 1 July 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 12,
    "question": "If the price of an article is raised by 35%, by how much percent must a householder reduce his consumption of that article, so as not to increase his expenditure?",
    "options": [
      "25 22/27 %",
      "25 23/27 %",
      "25 25/27 %",
      "25 24/27 %"
    ],
    "correct": 2,
    "answer": "25 25/27 %",
    "solution": "New price = 1.35 × old price.\nTo keep expenditure fixed, consumption must become 1/1.35 of the old.\nReduction = (1 − 1/1.35) × 100 = 0.35/1.35 × 100\n= 35/135 × 100 = 700/27 = 25 25/27%",
    "exam": "CHSL - 1 July 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 13,
    "question": "The population of the city was 5000000 in 2020. The population grows by 7.5% annually. The population in 2022 is ______.",
    "options": [
      "5778125",
      "5875215",
      "5558875",
      "5887125"
    ],
    "correct": 0,
    "answer": "5778125",
    "solution": "Two years of 7.5% growth: net change = 7.5 + 7.5 + (7.5 × 7.5)/100 = 15.5625%\nIncrease = 15.5625% of 5000000 = 778125\nPopulation in 2022 = 5000000 + 778125 = 5778125",
    "exam": "CHSL - 1 July 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 14,
    "question": "In an election, a candidate secured 41% of the votes polled and lost the election by 97,632. What is the number of votes obtained by the winning candidate?",
    "options": [
      "320016",
      "542400",
      "222384",
      "360072"
    ],
    "correct": 0,
    "answer": "320016",
    "solution": "Let total votes = x; loser 41%, winner 59%.\nMargin = 59% − 41% = 18% of x = 97632\nx = 97632/0.18 = 542400\nWinner's votes = 59% of 542400 = 320016",
    "exam": "CHSL - 1 July 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 15,
    "question": "Sumit's income in 2020 was Rs 21,000. He gets an increment of 10% every year. What was his income in 2022?",
    "options": [
      "Rs 23,100",
      "Rs 25,410",
      "Rs 29,100",
      "Rs 26,530"
    ],
    "correct": 1,
    "answer": "Rs 25,410",
    "solution": "Two successive 10% increases: net = 10 + 10 + (10 × 10)/100 = 21%\nIncrease = 21% of 21000 = 4410\nIncome in 2022 = 21000 + 4410 = Rs 25,410",
    "exam": "CHSL - 1 July 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 16,
    "question": "In an election, the winner was supported by 46% of all the voters in the list, and he got 410 votes more than his only rival. 10% of the voters on the voters' list did not cast their votes, and 60 voters cast their ballot papers blank. How many voters were on the list?",
    "options": [
      "17500",
      "15750",
      "16550",
      "17445"
    ],
    "correct": 0,
    "answer": "17500",
    "solution": "Let total voters = 100%; 10% did not vote, so 90% voted.\nWinner gets 46% of total; valid votes = 90% − 60 (blank ballots).\nLoser = (90% − 60) − 46% = 44% − 60\nMargin: 46% − (44% − 60) = 2% + 60 = 410\n2% = 350, so 1% = 175\nTotal voters = 175 × 100 = 17500",
    "exam": "CPO - 27 Jun 2024 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 17,
    "question": "In a class, the number of boys and girls are in the ratio of 3 : 5. What is the percentage of boys in the class?",
    "options": [
      "60%",
      "12.5%",
      "42.5%",
      "37.5%"
    ],
    "correct": 3,
    "answer": "37.5%",
    "solution": "Boys : girls = 3 : 5, so boys are 3 parts out of 8.\nPercentage of boys = 3/8 × 100 = 37.5%",
    "exam": "CPO - 27 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 18,
    "question": "The strength of a school increases and decreases by 15% every other year. If the increase started in 2012, what was the strength (correct to two decimal places, in %) of the school at the beginning of 2015 as compared to 2012?",
    "options": [
      "Decreased by 13.85 %",
      "Increased by 12.41 %",
      "Decreased by 12.41 %",
      "Increased by 13.85 %"
    ],
    "correct": 1,
    "answer": "Increased by 12.41 %",
    "solution": "Let strength in 2012 = 100.\n2013 (+15%): 115\n2014 (−15%): 115 × 0.85 = 97.75\n2015 (+15%): 97.75 × 1.15 = 112.41 (approx.)\nChange vs 2012 = 112.41 − 100 = 12.41% increase",
    "exam": "CPO - 27 Jun 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 19,
    "question": "On account of coronavirus, 5% of the population of a village died. Out of the remaining population, 20% fled due to panic. If the present population is 4655, then what was the population of the village before the coronavirus attack?",
    "options": [
      "6000",
      "6125",
      "5995",
      "5985"
    ],
    "correct": 1,
    "answer": "6125",
    "solution": "Let the original population = P.\nAfter 5% died: 0.95P\nAfter 20% of the rest fled: 0.95P × 0.80 = 0.76P\n0.76P = 4655\nP = 4655/0.76 = 6125",
    "exam": "CPO - 27 Jun 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 20,
    "question": "57% of Ranita's weekly income is equal to 76% of Bhaskar's weekly income. If Ranita's weekly income was reduced by Rs 400, while Bhaskar's weekly income did not change, the ratio of the weekly incomes of Ranita and Bhaskar, respectively, would have been 6 : 5. What is Bhaskar's weekly income (in Rs)?",
    "options": [
      "3000",
      "4000",
      "2800",
      "3200"
    ],
    "correct": 0,
    "answer": "3000",
    "solution": "Let Ranita's income = x, Bhaskar's = y.\n57% of x = 76% of y → 57x = 76y → x = 4y/3\nGiven (x − 400)/y = 6/5 → 5x − 2000 = 6y\n5(4y/3) − 2000 = 6y → 20y/3 − 6y = 2000\n2y/3 = 2000 → y = Rs. 3000",
    "exam": "CPO - 27 Jun 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 21,
    "question": "Ramnarayan's salary was reduced by 3 1/8 %, and then, the reduced salary was increased by 7 2/5 %. By what percentage (rounded off to two decimal places) is his new salary more/less as compared to his original salary?",
    "options": [
      "4.04% less",
      "4.04% more",
      "3.03% less",
      "3.03% more"
    ],
    "correct": 1,
    "answer": "4.04% more",
    "solution": "Let the original salary = 1.\nReduced by 3 1/8% = 3.125%: 0.96875\nThen increased by 7 2/5% = 7.4%: 0.96875 × 1.074 = 1.0404375\nNet change = 1.0404375 − 1 = 0.0404375, i.e. about 4.04% more",
    "exam": "CPO - 28 Jun 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 22,
    "question": "What should be added to 95 percent of 480 so that the obtained number becomes equal to 70 percent of 810?",
    "options": [
      "113",
      "111",
      "117",
      "108"
    ],
    "correct": 1,
    "answer": "111",
    "solution": "Let the number to add = x.\n95% of 480 + x = 70% of 810\n456 + x = 567\nx = 111",
    "exam": "GD Con - 29 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 23,
    "question": "The price of a mobile phone is increased by 15%, and the new price is Rs. 11,500. What was the original price?",
    "options": [
      "Rs. 12,000",
      "Rs. 10,000",
      "Rs. 10,700",
      "Rs. 11,300"
    ],
    "correct": 1,
    "answer": "Rs. 10,000",
    "solution": "Let the original price = P.\nAfter a 15% rise: 1.15P = 11500\nP = 11500/1.15 = Rs. 10,000",
    "exam": "GD Con - 29 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 24,
    "question": "In a group of 60 students, 50% are interested in history, and the rest are interested in geography. If the average score in history is 85, and the average score in geography is 75, what is the average score for the entire group?",
    "options": [
      "77",
      "64",
      "89",
      "80"
    ],
    "correct": 3,
    "answer": "80",
    "solution": "50% of 60 students = 30 take history; the other 30 take geography.\nHistory total = 30 × 85 = 2550\nGeography total = 30 × 75 = 2250\nOverall average = (2550 + 2250)/60 = 4800/60 = 80",
    "exam": "GD Con - 29 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 25,
    "question": "P1, P2 and P3 are three students. P1 got 62.5 percent less marks than P2 and 70 percent more marks than P3. If P2 got 8160 marks, then what are the marks got by P3?",
    "options": [
      "1780",
      "1700",
      "1800",
      "1880"
    ],
    "correct": 2,
    "answer": "1800",
    "solution": "P1 got 62.5% less than P2, so P1 = 37.5% of P2.\nP1 = 0.375 × 8160 = 3060\nP1 got 70% more than P3, so P1 = 1.7 × P3\nP3 = 3060/1.7 = 1800",
    "exam": "GD Con - 29 Feb 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 26,
    "question": "If X = 50 and Y = 25, then X is how much percentage more than Y?",
    "options": [
      "90 percent",
      "105 percent",
      "100 percent",
      "110 percent"
    ],
    "correct": 2,
    "answer": "100 percent",
    "solution": "From the given data, X = 50 and Y = 25.\nRequired percentage = (X − Y)/Y × 100\n= (50 − 25)/25 × 100 = 100%",
    "exam": "GD Con - 29 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 27,
    "question": "If 63 percent of v = 36 percent of 238, then what is the value of v?",
    "options": [
      "116",
      "146",
      "136",
      "126"
    ],
    "correct": 2,
    "answer": "136",
    "solution": "63% of v = 36% of 238\n63v = 36 × 238\nv = 8568/63 = 136",
    "exam": "GD Con - 29 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 28,
    "question": "When 32 percent of a number is added to 476, then the result is that number only. What is the value of the number?",
    "options": [
      "500",
      "700",
      "800",
      "750"
    ],
    "correct": 1,
    "answer": "700",
    "solution": "Let the number = x.\n32% of x + 476 = x\n476 = x − 0.32x = 0.68x\nx = 476/0.68 = 700",
    "exam": "GD Con - 29 Feb 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 29,
    "question": "What is the value of 64 percent of 512 + 46 percent of 215?",
    "options": [
      "426.58",
      "428.58",
      "427.58",
      "424.58"
    ],
    "correct": 0,
    "answer": "426.58",
    "solution": "64% of 512 = 0.64 × 512 = 327.68\n46% of 215 = 0.46 × 215 = 98.9\nSum = 327.68 + 98.9 = 426.58",
    "exam": "GD Con - 21 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 30,
    "question": "Ramesh's salary is 20 percent more than Raman's salary. If Ramesh saves Rs. 33750 which is 75 percent of his salary, then what is Raman's salary?",
    "options": [
      "Rs. 37500",
      "Rs. 30750",
      "Rs. 35500",
      "Rs. 35700"
    ],
    "correct": 0,
    "answer": "Rs. 37500",
    "solution": "Let Raman's salary = x; Ramesh earns 20% more = 1.2x.\nRamesh saves 75% of his salary: 0.75 × 1.2x = 0.9x\n0.9x = 33750\nx = 33750/0.9 = Rs. 37500",
    "exam": "GD Con - 21 Feb 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 31,
    "question": "Hari, Kamal and Lalit contested an election in which 6050 votes were polled and none of the votes were invalid. Kamal got 42% more votes than the total votes obtained by Hari and Lalit together. If Lalit obtained only 8% of the total polled votes, find the number of votes obtained by Hari.",
    "options": [
      "2016",
      "1668",
      "1912",
      "1556"
    ],
    "correct": 0,
    "answer": "2016",
    "solution": "Lalit's votes = 8% of 6050 = 484\nLet Hari's votes = H; Kamal = 1.42(H + 484)\nTotal: 484 + H + 1.42(H + 484) = 6050\n484 + H + 1.42H + 687.28 = 6050\n2.42H = 6050 − 1171.28 = 4878.72\nH = 4878.72/2.42 = 2016",
    "exam": "CGL Tier II - 26 Oct 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 32,
    "question": "The seats for Mathematics, English, and Chemistry in a school are in the ratio of 6 : 4 : 7. If these seats are increased by 20%, 40% and 60%, respectively, the ratio of the increased seats is:",
    "options": [
      "9 : 7 : 8",
      "9 : 7 : 14",
      "1 : 2 : 3",
      "7 : 9 : 14"
    ],
    "correct": 1,
    "answer": "9 : 7 : 14",
    "solution": "Take Maths, English, Chemistry seats as 600, 400, 700.\nAfter +20%, +40%, +60%: 600 × 1.2 = 720, 400 × 1.4 = 560, 700 × 1.6 = 1120\nRatio = 720 : 560 : 1120\nDivide by 80: 9 : 7 : 14",
    "exam": "CGL - 19 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 33,
    "question": "Two successive increments of 30% each is by what percentage more than two successive decrements of 30% each? (Correct to two decimal places)",
    "options": [
      "32.54%",
      "28.15%",
      "25.25%",
      "35.29%"
    ],
    "correct": 3,
    "answer": "35.29%",
    "solution": "Two successive 30% increases: 30 + 30 + (30 × 30)/100 = 69% net increase.\nTwo successive 30% decreases: 30 + 30 − (30 × 30)/100 = 51% net decrease.\nCompare the two net changes: (69 − 51)/51 × 100\n= 18/51 × 100 = 35.29%",
    "exam": "CGL - 20 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 34,
    "question": "If A is 95% of B, then what per cent of A is B?",
    "options": [
      "110 3/19",
      "104 7/19",
      "108 17/19",
      "105 5/19"
    ],
    "correct": 3,
    "answer": "105 5/19",
    "solution": "A = 95% of B, so A/B = 95/100 = 19/20.\nB as a percentage of A = 20/19 × 100\n= 2000/19 = 105 5/19%",
    "exam": "CGL - 14 July 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 35,
    "question": "If x% of 280 is equal to the 15% of 240 + 20% of 310, then the value of x is:",
    "options": [
      "38",
      "35",
      "30",
      "40"
    ],
    "correct": 1,
    "answer": "35",
    "solution": "x% of 280 = 15% of 240 + 20% of 310\n2.8x = 36 + 62 = 98\nx = 98/2.8 = 35",
    "exam": "CGL - 17 July 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 36,
    "question": "In an election between three candidates, Arjun, Bhaskar and Saral contested for a post. Arjun got 50% votes more than Saral, and Saral got 2% votes less than Bhaskar. The difference between the votes of Bhaskar and Saral is 1296. What is the half of the difference between the votes of Arjun and Bhaskar?",
    "options": [
      "3888",
      "13988",
      "7766",
      "15228"
    ],
    "correct": 3,
    "answer": "15228",
    "solution": "Let Bhaskar's votes = 100x; Saral got 2% fewer = 98x.\nArjun got 50% more than Saral = 1.5 × 98x = 147x\nBhaskar − Saral = 2x = 1296 → x = 648\nArjun − Bhaskar = 47x = 47 × 648 = 30456\nHalf of the difference = 30456/2 = 15228",
    "exam": "CGL - 14 July 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 37,
    "question": "If the side of an equilateral triangle is increased by 34%, then by what percentage will its area increase?",
    "options": [
      "70.65%",
      "79.56%",
      "68.25%",
      "75.15%"
    ],
    "correct": 1,
    "answer": "79.56%",
    "solution": "Area of an equilateral triangle = √3a²/4, so area varies as a².\nSide up 34% means area changes by two successive 34% increases.\nIncrease = 34 + 34 + (34 × 34)/100 = 68 + 11.56 = 79.56%",
    "exam": "CGL - 17 July 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 38,
    "question": "Suhani pays tax at the rate of 30% on her entire income of Rs 90,000, and Ritika pays tax at the rate of 40% on her entire income of Rs y. If the overall tax rate on their combined income comes to 37%, then what is the value of y?",
    "options": [
      "Rs. 2,04,000",
      "Rs. 2,16,000",
      "Rs. 22,13,000",
      "Rs. 2,10,000"
    ],
    "correct": 3,
    "answer": "Rs. 2,10,000",
    "solution": "Suhani's tax = 30% of 90000 = 27000\nLet Ritika's income = y; her tax = 0.4y.\nCombined tax at 37%: 27000 + 0.4y = 0.37(90000 + y) = 33300 + 0.37y\n0.03y = 6300\ny = Rs 2,10,000",
    "exam": "CGL - 17 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 39,
    "question": "The successive discounts of 12%, 20% and 25% are equivalent to a single discount of:",
    "options": [
      "52.2%",
      "49.5%",
      "47.2%",
      "57.0%"
    ],
    "correct": 2,
    "answer": "47.2%",
    "solution": "Combine 12% and 20%: 12 + 20 − (12 × 20)/100 = 32 − 2.4 = 29.6%\nCombine 29.6% and 25%: 29.6 + 25 − (29.6 × 25)/100 = 54.6 − 7.4 = 47.2%\nSingle equivalent discount = 47.2%",
    "exam": "CGL - 17 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 40,
    "question": "In an election, 2% of the people enrolled in the voter list did not participate, and 500 votes were invalid. Two candidates, A and B, fought the election, and A defeated B by 200 votes. If 43% of the people enrolled in the voter list casted their votes in favor of A, then what is the total number of casted votes?",
    "options": [
      "2450",
      "2800",
      "3000",
      "3250"
    ],
    "correct": 0,
    "answer": "2450",
    "solution": "Let the people on the voter list = x; 98% voted, so votes cast = 0.98x.\nValid votes = 0.98x − 500\nWinner gets 0.43x; loser gets 0.43x − 200.\n0.43x + 0.43x − 200 = 0.98x − 500\n0.12x = 300 → x = 2500\nVotes cast = 98% of 2500 = 2450",
    "exam": "CGL - 14 July 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 41,
    "question": "The ratio between the monthly income and the expenditure of Vaidic is 8 : 5. If his income increases by 20% and his expenditure increases by 30%, then find the percentage increase or decrease in his monthly savings.",
    "options": [
      "5 2/3 % increase",
      "5 2/3 % decrease",
      "3 1/3 % increase",
      "3 1/3 % decrease"
    ],
    "correct": 2,
    "answer": "3 1/3 % increase",
    "solution": "Income : expenditure = 8 : 5; take 8x and 5x, so savings = 3x.\nNew income = 8x × 1.2 = 9.6x\nNew expenditure = 5x × 1.3 = 6.5x\nNew savings = 9.6x − 6.5x = 3.1x\nIncrease = 0.1x/3x × 100 = 10/3 = 3 1/3%",
    "exam": "CGL - 14 July 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 42,
    "question": "Three successive discounts of 15%, 20% and 25% are given. What will be the net discount in percentage?",
    "options": [
      "52%",
      "49%",
      "46%",
      "40%"
    ],
    "correct": 1,
    "answer": "49%",
    "solution": "Combine 15% and 20%: 15 + 20 − (15 × 20)/100 = 32%\nCombine 32% and 25%: 32 + 25 − (32 × 25)/100 = 57 − 8 = 49%\nSingle equivalent discount = 49%",
    "exam": "CGL - 14 July 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 43,
    "question": "Raj's income is Rs 45,000 and his expenditure is Rs 33,000. If his income is increased by 20% and expenditure by 12%, then what will be the percentage increase in saving?",
    "options": [
      "48%",
      "56%",
      "36%",
      "42%"
    ],
    "correct": 3,
    "answer": "42%",
    "solution": "Old savings = 45000 − 33000 = 12000\nNew income = 45000 × 1.2 = 54000\nNew expenditure = 33000 × 1.12 = 36960\nNew savings = 54000 − 36960 = 17040\nIncrease = (17040 − 12000)/12000 × 100 = 5040/12000 × 100 = 42%",
    "exam": "CGL - 18 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 44,
    "question": "The difference (in Rs) between a discount of 35% on Rs 3,600 and two successive discounts of 30% and 5% on the same amount is:",
    "options": [
      "54",
      "78",
      "82",
      "52"
    ],
    "correct": 0,
    "answer": "54",
    "solution": "Successive 30% and 5%: 30 + 5 − (30 × 5)/100 = 33.5%\nSingle discount = 35%\nGap = 35% − 33.5% = 1.5%\nDifference = 1.5% of 3600 = Rs 54",
    "exam": "CGL - 18 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 45,
    "question": "In a constituency, 85% of the total number of people on the electoral roll cast their votes during an election. 10% of the votes cast were declared invalid. If there were 3,00,000 people on the electoral roll, and Dharam secured 1,37,700 valid votes, what percentage of the total number of valid votes did Dharam secure?",
    "options": [
      "50.5%",
      "70.2%",
      "45.9%",
      "60%"
    ],
    "correct": 3,
    "answer": "60%",
    "solution": "People on the electoral roll = 300000\nVotes cast = 85% of 300000 = 255000\nValid votes = 90% of 255000 = 229500\nDharam's votes = 137700\nRequired % = 137700/229500 × 100 = 60%",
    "exam": "CGL - 18 July 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 46,
    "question": "In a constituency, 90% of the total number of people on the electoral roll cast their votes during an election. 15% of the votes cast were declared invalid. Jeeta secured 60% of the valid votes. If Jeeta secured 91,800 valid votes, what was the total number of people on the electoral roll?",
    "options": [
      "2,16,000",
      "2,25,000",
      "1,80,000",
      "2,00,000"
    ],
    "correct": 3,
    "answer": "2,00,000",
    "solution": "Let the electoral roll be 100x.\nVotes cast = 90% of 100x = 90x\nValid votes = 85% of 90x = 76.5x\nWinner's votes = 60% of 76.5x = 45.9x = 91800\nx = 2000, so roll = 100 × 2000 = 200000",
    "exam": "CGL - 17 July 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 47,
    "question": "In a certain year, the population of a city was 18000. If in the next year, the population of males increased by 5% and that of females increased by 7%, and the total population increased to 19200, then what was the ratio of the populations of males and females in that given year?",
    "options": [
      "2 : 5",
      "1 : 5",
      "4 : 3",
      "3 : 5"
    ],
    "correct": 1,
    "answer": "1 : 5",
    "solution": "M + F = 18000 and 1.05M + 1.07F = 19200\n1.05(M + F) = 18900\nSubtract: 0.02F = 19200 - 18900 = 300 → F = 15000\nM = 18000 - 15000 = 3000\nM : F = 3000 : 15000 = 1 : 5",
    "exam": "CGL - 20 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 48,
    "question": "Two numbers are respectively 17% and 50% more than a third number. The ratio of the two number is:",
    "options": [
      "27 : 25",
      "39 : 50",
      "19 : 11",
      "29 : 25"
    ],
    "correct": 1,
    "answer": "39 : 50",
    "solution": "Let the third number be 100.\nFirst number = 117, second number = 150\nRatio = 117 : 150\nDivide by 3: 39 : 50",
    "exam": "CGL - 19 July 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 49,
    "question": "If the price of petrol increased by 7%, then by what percentage should the consumption be decreased by the consumer, if the expenditure on petrol remains unchanged?",
    "options": [
      "6 58/107 %",
      "5 11/107 %",
      "3 49/107 %",
      "4 99/107 %"
    ],
    "correct": 0,
    "answer": "6 58/107 %",
    "solution": "Expenditure = price × consumption is fixed.\nPrice rises from 100 to 107, so consumption falls from 107 to 100.\nDecrease = 7 on 107\n% decrease = 7/107 × 100 = 700/107 = 6 58/107%",
    "exam": "CGL - 19 July 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 50,
    "question": "A shopkeeper allows a discount of 10% on the printed price of his goods and thus gains 20%. What is the ratio between the cost price and the printed price of the item?",
    "options": [
      "3 : 4",
      "2 : 3",
      "4 : 5",
      "1 : 2"
    ],
    "correct": 0,
    "answer": "3 : 4",
    "solution": "Let the printed price be Rs. 100.\nSP after 10% discount = Rs. 90\nGain 20%, so CP = 90 × 100/120 = Rs. 75\nCP : printed price = 75 : 100 = 3 : 4",
    "exam": "CGL - 19 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 51,
    "question": "The monthly income of a person was Rs. 80,000 and his monthly expenditure was Rs. 45,000. Next year, his income increased by 16% and his expenditure increased by 8%. Find the percentage increase in his savings (correct to 2 decimal places).",
    "options": [
      "26.28%",
      "25.35%",
      "44.36%",
      "30.25%"
    ],
    "correct": 0,
    "answer": "26.28%",
    "solution": "Old saving = 80000 - 45000 = 35000\nNew income = 80000 × 1.16 = 92800\nNew expenditure = 45000 × 1.08 = 48600\nNew saving = 92800 - 48600 = 44200\nIncrease = 9200 → 9200/35000 × 100 = 26.285...%\nTo 2 decimal places (as per the options) = 26.28%",
    "exam": "CGL - 19 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 52,
    "question": "The price of an article is increased by r%. The new price was decreased by r% later. Now the latest price is Rs.1. What was the original price of the article?",
    "options": [
      "10000/(10000 - r²)",
      "(10000 - r²)/10000",
      "100/(100 - r²)",
      "100/(1 - r²)"
    ],
    "correct": 0,
    "answer": "10000/(10000 - r²)",
    "solution": "Let the original price be P; the final price is Rs. 1.\nP × (100 + r)/100 × (100 - r)/100 = 1\nP × (10000 - r²)/10000 = 1\nP = 10000/(10000 - r²)",
    "exam": "CGL - 20 July 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 53,
    "question": "The pass percentage of an examination is 35%. If a student who got 210 marks, failed by 14 marks, then what are the maximum marks of the examination?",
    "options": [
      "600",
      "660",
      "620",
      "640"
    ],
    "correct": 3,
    "answer": "640",
    "solution": "Pass mark = 35% of maximum marks.\nStudent got 210 and failed by 14, so pass mark = 224\n0.35 × M = 224\nM = 224/0.35 = 640",
    "exam": "CGL - 20 July 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 54,
    "question": "If 65% of 350 - ?% of 250 + 40% of 120 = 158, then find the value of '?'.",
    "options": [
      "57",
      "63",
      "47",
      "54"
    ],
    "correct": 2,
    "answer": "47",
    "solution": "65% of 350 = 227.5 and 40% of 120 = 48\nx% of 250 = 2.5x\n227.5 - 2.5x + 48 = 158\n2.5x = 275.5 - 158 = 117.5\nx = 47",
    "exam": "CGL - 19 July 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 55,
    "question": "The monthly income of a person was Rs 12,000 and his monthly expenditure was Rs 8,000. Next year, his income increased by 10% and his expenditure by 8%. Find the percentage increase in his savings.",
    "options": [
      "10%",
      "14%",
      "12%",
      "15%"
    ],
    "correct": 1,
    "answer": "14%",
    "solution": "Old saving = 12000 - 8000 = 4000\nNew income = 12000 × 1.10 = 13200\nNew expenditure = 8000 × 1.08 = 8640\nNew saving = 13200 - 8640 = 4560\n% increase = 560/4000 × 100 = 14%",
    "exam": "CGL - 21 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 56,
    "question": "If successive discounts of 5%, 10%, and p% are equivalent to a single discount of 31.6%, then the value of p is:",
    "options": [
      "15",
      "25",
      "20",
      "30"
    ],
    "correct": 2,
    "answer": "20",
    "solution": "Two successive discounts a%, b% equal a + b - ab/100.\n5% and 10% → 5 + 10 - 0.5 = 14.5%\n14.5% and p% → 14.5 + p - 0.145p = 14.5 + 0.855p\n14.5 + 0.855p = 31.6 → 0.855p = 17.1\np = 20",
    "exam": "CGL - 21 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 57,
    "question": "The annual growth rate of a city is 2%. If its population in the year 2020 was 1,50,000, then what will its population be in 2023?",
    "options": [
      "1,59,181",
      "1,58,765",
      "1,58,413",
      "1,59,000"
    ],
    "correct": 0,
    "answer": "1,59,181",
    "solution": "Population after 3 years = 150000 × (1 + 2/100)³\n= 150000 × (51/50)³\n= 150000 × 1.061208\n≈ 159181",
    "exam": "CHSL Tier II - 26 Jun 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 58,
    "question": "In an election between two candidates. 20% of the registered voters did not cast their vote and 40 votes were declared invalid. The winner got 42% of the registered votes and was declared the winner by 112 votes. The number of registered voters was:",
    "options": [
      "1500",
      "1200",
      "1800",
      "3800"
    ],
    "correct": 2,
    "answer": "1800",
    "solution": "Let total voters = 100x; 20x did not vote and 40 votes were invalid.\nWinner's votes = 42x\nLoser's votes = 80x - 40 - 42x = 38x - 40\n42x - (38x - 40) = 112 → 4x + 40 = 112\nx = 18, total voters = 1800",
    "exam": "CHSL Tier II - 26 Jun 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 59,
    "question": "The population of the city was 1,75,000 two years ago. If it had increased by 4% and 5% in the last two years, find the present population of the city.",
    "options": [
      "189200",
      "191100",
      "192100",
      "193200"
    ],
    "correct": 1,
    "answer": "191100",
    "solution": "Population two years ago = 175000\nAfter 4% rise: 175000 × 1.04 = 182000\nAfter 5% rise: 182000 × 1.05 = 191100",
    "exam": "CHSL Tier II - 2 Nov 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 60,
    "question": "A number is increased by 25% and then decreased by 16%, the final percentage increase in the number:",
    "options": [
      "Decreases by 5%",
      "Increases by 5%",
      "Decreases by 13%",
      "Does not change"
    ],
    "correct": 1,
    "answer": "Increases by 5%",
    "solution": "Let the number be 100.\nAfter 25% increase = 125\nAfter 16% decrease = 125 × 0.84 = 105\nNet change = +5, i.e. increases by 5%",
    "exam": "CHSL Tier II - 2 Nov 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 61,
    "question": "In an election between two candidates, 64% of the voters cast their votes, out of which 4% of the votes were declared invalid. A candidate got 12,288 votes which were 64% of the total valid votes. Find the total number of votes enrolled in that election.",
    "options": [
      "31,250",
      "30,250",
      "32,152",
      "20,152"
    ],
    "correct": 0,
    "answer": "31,250",
    "solution": "Let total votes = T.\nVotes cast = 0.64T; valid = 96% of that = 0.6144T\nWinner gets 64% of valid = 0.64 × 0.6144T = 0.393216T\n0.393216T = 12288\nT = 31250",
    "exam": "CHSL Tier II - 2 Nov 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 62,
    "question": "The diameter of a sphere is increased by 30%. What is the percentage increase in its volume?",
    "options": [
      "41.7%",
      "119.7%",
      "69%",
      "90.5%"
    ],
    "correct": 1,
    "answer": "119.7%",
    "solution": "Volume ∝ d³.\nNew diameter = 1.3d\nNew volume = 1.3³ V = 2.197V\nIncrease = 1.197V → 119.7%",
    "exam": "CHSL Tier II - 2 Nov 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 63,
    "question": "For an electric bill for Rs 50,000, what is the difference between a discount of 30% and two successive discounts of 26% and 5%?",
    "options": [
      "Rs 120",
      "Rs 150",
      "Rs 130",
      "Rs 140"
    ],
    "correct": 1,
    "answer": "Rs 150",
    "solution": "Successive 26% and 5% = 26 + 5 - (26 × 5)/100 = 29.7%\nSingle discount = 30%\nDifference = 30 - 29.7 = 0.3%\n0.3% of 50000 = Rs 150",
    "exam": "CHSL Tier II - 2 Nov 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 64,
    "question": "If the price of a movie ticket increased by 12 1/2 % and the sale of tickets also increased by 8 1/2 %, the find % change in income.",
    "options": [
      "21.875%",
      "22.6750%",
      "20.675%",
      "22.0625%"
    ],
    "correct": 3,
    "answer": "22.0625%",
    "solution": "Income = price × tickets sold.\nNew income factor = 1.125 × 1.085 = 1.220625\nIncrease = 0.220625 → 22.0625%",
    "exam": "CHSL - 02 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 65,
    "question": "Shushan's monthly income is Rs. 45,000 and his monthly expenditure is Rs. 33,000 if his monthly income is increased by 22% while monthly expenditure is increased by 11% then what is his new monthly savings (in Rs.)?",
    "options": [
      "18,270",
      "18,690",
      "18,000",
      "19,000"
    ],
    "correct": 0,
    "answer": "18,270",
    "solution": "New income = 45000 × 1.22 = 54900\nNew expenditure = 33000 × 1.11 = 36630\nNew saving = 54900 - 36630 = Rs. 18270",
    "exam": "CHSL - 02 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 66,
    "question": "Two years ago the population of a small town was 60,000. It increased by 5% in the first year but decreased by 10% in the second year due to a pandemic. What is its current population (after 2 years)?",
    "options": [
      "56,700",
      "56,900",
      "3300",
      "55,700"
    ],
    "correct": 0,
    "answer": "56,700",
    "solution": "After 1st year (+5%): 60000 × 1.05 = 63000\nAfter 2nd year (-10%): 63000 × 0.9 = 56700",
    "exam": "CHSL - 02 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 67,
    "question": "The population of the village was 12,000 two years ago. If it increased by 2.5% and 3%, respectively, in the last two years, then what is the present population of the village?",
    "options": [
      "12,669",
      "12,607",
      "12,652",
      "12,731"
    ],
    "correct": 0,
    "answer": "12,669",
    "solution": "Population two years ago = 12000\nAfter +2.5%: 12000 × 1.025 = 12300\nAfter +3%: 12300 × 1.03 = 12669",
    "exam": "CHSL - 02 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 68,
    "question": "In April 2019, Dinesh purchased a new car for Rs 7,00,000 and sold it in April 2022 at its depreciated cost. If the rate of depreciation in the first year is 20%, 15% in the second year and 10% every year thereafter, what amount of money will Dinesh get as the selling price?",
    "options": [
      "Rs 4,28,400",
      "Rs 4,28,600",
      "Rs 4,68,400",
      "Rs 5,28,400"
    ],
    "correct": 0,
    "answer": "Rs 4,28,400",
    "solution": "Cost in April 2019 = 700000\nAfter year 1 (-20%): 700000 × 0.8 = 560000\nAfter year 2 (-15%): 560000 × 0.85 = 476000\nAfter year 3 (-10%): 476000 × 0.9 = 428400",
    "exam": "CHSL - 03 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 69,
    "question": "In a village election between three candidates, 80% of the voters cast their votes, out of which 3% votes were declared invalid. The winning candidate got 42,680 votes, which was 55% of the total valid votes. Find the number of valid votes received by the candidate who stood third, given that he received only 10% of the total valid votes.",
    "options": [
      "7760",
      "7700",
      "7670",
      "7680"
    ],
    "correct": 0,
    "answer": "7760",
    "solution": "Let total votes = 1000 units.\nVotes cast = 800 units; valid = 97% of 800 = 776 units\nWinner: 55% of 776 units = 426.8 units = 42680 → 1 unit = 100\nValid votes = 77600\nThird candidate = 10% of 77600 = 7760",
    "exam": "CHSL - 03 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 70,
    "question": "A person, who spends 68% of his monthly income, is able to save Rs. 14,720 per month. Find his total expenses.",
    "options": [
      "Rs. 46,000",
      "Rs. 38,210",
      "Rs. 31,280",
      "Rs. 42,400"
    ],
    "correct": 2,
    "answer": "Rs. 31,280",
    "solution": "Expenditure = 68% of income, so saving = 32%\n32% of income = 14720 → income = 46000\nExpenditure = 68% of 46000 = Rs. 31280",
    "exam": "CHSL - 03 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 71,
    "question": "A total of 7,50,000 voters participated in the election. A candidate received 3,82,500 votes which was 60% of the valid votes. What was the percentage of invalid votes in the election?",
    "options": [
      "15%",
      "20%",
      "12%",
      "18%"
    ],
    "correct": 0,
    "answer": "15%",
    "solution": "Winner's 382500 votes are 60% of the valid votes.\nValid votes = 382500 × 100/60 = 637500\nInvalid votes = 750000 - 637500 = 112500\n% invalid = 112500/750000 × 100 = 15%",
    "exam": "CHSL - 04 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 72,
    "question": "Prakash spends 27% of his salary on children's education and donates 4% to a trust in a particular month. He spends Rs 3,038 on these two heads, then his total salary for that month is:",
    "options": [
      "Rs 4,402",
      "Rs 9,800",
      "Rs 11,251",
      "Rs 13,200"
    ],
    "correct": 1,
    "answer": "Rs 9,800",
    "solution": "Spent on education and donation = 27% + 4% = 31% of salary\n31% of salary = 3038\nSalary = 3038 × 100/31 = Rs 9800",
    "exam": "CHSL - 04 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 73,
    "question": "A candidate who scores 20% of the maximum marks in an examination fails by 30 marks. But another candidate who scores 32% marks gets 42 marks more than the required marks to pass. Find the maximum number of marks.",
    "options": [
      "500",
      "700",
      "400",
      "600"
    ],
    "correct": 3,
    "answer": "600",
    "solution": "Let maximum marks = M.\nPass mark = 0.20M + 30 = 0.32M - 42\n0.12M = 72\nM = 600",
    "exam": "CHSL - 04 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 74,
    "question": "A dealer gives 10%, 20%, and 30% successive discounts on an item. What is the single equivalent discount on the item?",
    "options": [
      "54.8%",
      "52.8%",
      "47.6%",
      "49.6%"
    ],
    "correct": 3,
    "answer": "49.6%",
    "solution": "10% and 20% → 10 + 20 - 2 = 28%\n28% and 30% → 28 + 30 - (28 × 30)/100 = 58 - 8.4\nSingle equivalent discount = 49.6%",
    "exam": "CHSL - 4 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 75,
    "question": "A man spent 30% of his monthly income on rent. He spent 15% of the remaining amount on food. 35% of the amount now left was used for all other expenses. If Rs 1,62,435 was left with him, then his monthly income was:",
    "options": [
      "Rs. 4,80,000",
      "Rs. 4,20,000",
      "Rs. 3,60,000",
      "Rs. 5,40,000"
    ],
    "correct": 1,
    "answer": "Rs. 4,20,000",
    "solution": "Let monthly income = I.\nAfter rent (30%): 0.7I; after food (15% of rest): 0.7 × 0.85I = 0.595I\nAfter other expenses (35% of rest): 0.595 × 0.65I = 0.38675I\n0.38675I = 162435\nI = Rs. 420000",
    "exam": "CHSL - 4 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 76,
    "question": "A number is first increased by 10% and then increased by 20%. The number, so obtained, is now decreased by 12%. What is the net increase or decrease percent in the original number?",
    "options": [
      "16.16% increase",
      "14.14% decrease",
      "11.11% decrease",
      "12.12% increase"
    ],
    "correct": 0,
    "answer": "16.16% increase",
    "solution": "Let the number be 100.\nAfter +10%: 110; after +20%: 132\nAfter -12%: 132 × 0.88 = 116.16\nNet change = +16.16%",
    "exam": "CPO - 3 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 77,
    "question": "A man spends 72% of his salary and saves Rs 5,740 per month. What is 10% of his annual salary (in Rs)?",
    "options": [
      "21600",
      "24600",
      "20500",
      "28400"
    ],
    "correct": 1,
    "answer": "24600",
    "solution": "Saving = 100 - 72 = 28% of monthly salary\n28% = 5740 → monthly salary = 20500\nAnnual salary = 12 × 20500 = 246000\n10% of annual salary = 24600",
    "exam": "CPO - 3 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 78,
    "question": "The population of a city is 3,52,314. It increases annually at the rate of 15% per annum. What was its population 2 years ago?",
    "options": [
      "3,02,400",
      "3,06,360",
      "2,66,400",
      "2,56,400"
    ],
    "correct": 2,
    "answer": "2,66,400",
    "solution": "Let population two years ago = x.\nx × 1.15 × 1.15 = 352314\n1.3225x = 352314\nx = 266400",
    "exam": "CPO - 3 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 79,
    "question": "In an election, the winning candidate got 75% of the total valid votes, and 5% of the total votes were declared invalid, while the total number of voters was 1,46,000. What is the number of valid votes cast in favor of the winning candidate in an election?",
    "options": [
      "1,06,650",
      "1,10,250",
      "1,04,025",
      "1,08,850"
    ],
    "correct": 2,
    "answer": "1,04,025",
    "solution": "Total voters = 146000\nValid votes = 95% of 146000 = 138700\nWinner = 75% of 138700 = 104025",
    "exam": "CPO - 03 Oct 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 80,
    "question": "Anita scored 36 marks out of 120 but later her teacher increased 6 marks for her. What will be the increase in her percentage?",
    "options": [
      "6%",
      "10%",
      "8%",
      "5%"
    ],
    "correct": 3,
    "answer": "5%",
    "solution": "Initial % = 36/120 × 100 = 30%\nNew marks = 36 + 6 = 42\nNew % = 42/120 × 100 = 35%\nIncrease = 35 - 30 = 5 percentage points",
    "exam": "MTS - 2 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 81,
    "question": "The price of sugar is increased by 40%. By what percentage must one cut down on the consumption of sugar so that no extra amount has to be incurred on sugar?",
    "options": [
      "33.5%",
      "28.5%",
      "66.6%",
      "26.6%"
    ],
    "correct": 1,
    "answer": "28.5%",
    "solution": "With fixed expenditure, consumption ∝ 1/price.\nPrice: 5 → 7, so consumption: 7 → 5\nDecrease = 2 on 7\n% decrease = 2/7 × 100 ≈ 28.57%",
    "exam": "MTS - 03 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 82,
    "question": "37 is what percentage of 55? (correct up to two decimal places)",
    "options": [
      "67.27%",
      "64.91%",
      "69.41%",
      "62.77%"
    ],
    "correct": 0,
    "answer": "67.27%",
    "solution": "Required % = part/total × 100\n= 37/55 × 100\n≈ 67.27%",
    "exam": "GD Con - 10 Jan 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 83,
    "question": "An increase of 25 percent in the price of onions enables a woman to buy 5 kg less for Rs. 200. The increased price of onions per kg is:",
    "options": [
      "Rs. 5 per kg",
      "Rs. 8 per kg",
      "Rs. 10 per kg",
      "Rs. 15 per kg"
    ],
    "correct": 2,
    "answer": "Rs. 10 per kg",
    "solution": "Let the old price = x per kg; new price = 1.25x.\n200/x - 200/(1.25x) = 5\n200/x - 160/x = 5 → 40/x = 5\nx = 8\nNew price = 1.25 × 8 = Rs. 10 per kg",
    "exam": "GD Con - 11 Jan 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 84,
    "question": "A number is increased by 30% and then again increased by 30%. By what percentage should the increased number be reduced so as to get back the original number?",
    "options": [
      "40.82%",
      "48.20%",
      "42.80%",
      "38.28%"
    ],
    "correct": 0,
    "answer": "40.82%",
    "solution": "Let the number be 100.\nAfter two 30% increases: 100 × 1.3 × 1.3 = 169\nReduction needed = 169 - 100 = 69\n% reduction = 69/169 × 100 = 40.828...%\nClosest option = 40.82%",
    "exam": "GD Con - 11 Jan 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 85,
    "question": "After deducting 15% from a certain sum and then 25% from the remainder, there is Rs 4,335 left. Find the original sum.",
    "options": [
      "Rs 6,800",
      "Rs 6,700",
      "Rs 6,500",
      "Rs 7,000"
    ],
    "correct": 0,
    "answer": "Rs 6,800",
    "solution": "Let the original sum = x.\nx × 0.85 × 0.75 = 4335\n0.6375x = 4335\nx = Rs 6800",
    "exam": "GD Con - 11 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 86,
    "question": "In an election between two candidates, the one who gets 58% of the votes polled is elected by a majority of 4,032 votes. What is the total number of votes polled?",
    "options": [
      "25,200",
      "24,800",
      "24,600",
      "25,800"
    ],
    "correct": 0,
    "answer": "25,200",
    "solution": "Let total votes = 100x.\nWinner = 58x, loser = 42x\n58x - 42x = 16x = 4032\nx = 252, total votes = 25200",
    "exam": "GD Con - 23 Jan 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 87,
    "question": "If Ramu's salary is 10% less than Bhema's salary, by what percentage is Bhema's salary more than Ramu's salary?",
    "options": [
      "90%",
      "10.00%",
      "11.11%",
      "80%"
    ],
    "correct": 2,
    "answer": "11.11%",
    "solution": "Let Bheema's salary = 100; Ramu's = 90.\nDifference = 10\n% more than Ramu = 10/90 × 100 = 11.11%",
    "exam": "GD Con - 23 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 88,
    "question": "If 85% of (x - y) = 35% of (x + y), then y is what percentage of x?",
    "options": [
      "20 1/5 %",
      "46 2/3 %",
      "41 2/3 %",
      "38 1/5 %"
    ],
    "correct": 2,
    "answer": "41 2/3 %",
    "solution": "0.85(x - y) = 0.35(x + y)\n85x - 85y = 35x + 35y → 50x = 120y\nx/y = 12/5\ny as % of x = 5/12 × 100 = 41 2/3%",
    "exam": "GD Con - 23 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 89,
    "question": "In an election between two candidates, the candidate getting 70% of the votes polled is elected by a majority of 16,000 votes. The number of votes polled in favour of the winning candidate is:",
    "options": [
      "24000",
      "30000",
      "26000",
      "28000"
    ],
    "correct": 3,
    "answer": "28000",
    "solution": "Let polled votes = 100x.\nWinner = 70x, loser = 30x\n70x - 30x = 40x = 16000 → x = 400\nWinner's votes = 70 × 400 = 28000",
    "exam": "GD Con - 17 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 90,
    "question": "Abdul's salary is Rs 1,50,000 per month. He spends 10% of his salary on paying the school fees. He got an increment of 3% in his salary in the month of July, but the school fee was hiked by 5% the same month. What will be the net change in his savings in the month of July if the other expenditures are the same?",
    "options": [
      "Decrease of Rs. 3750",
      "Decrease of Rs. 2750",
      "Increase of Rs. 3750",
      "Increase of Rs. 2750"
    ],
    "correct": 2,
    "answer": "Increase of Rs. 3750",
    "solution": "Old fees = 10% of 150000 = 15000; old saving = 135000\nNew salary = 150000 × 1.03 = 154500\nNew fees = 15000 × 1.05 = 15750\nNew saving = 154500 - 15750 = 138750\nChange = 138750 - 135000 = +Rs. 3750",
    "exam": "GD Con - 17 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 91,
    "question": "A number is first increased by 20% and then reduced by 20%. What would be the percentage change in the number?",
    "options": [
      "No change",
      "Increase by 4%",
      "Decrease by 4%",
      "Increase by 2%"
    ],
    "correct": 2,
    "answer": "Decrease by 4%",
    "solution": "Let the number be 100.\nAfter +20%: 120\nAfter -20%: 120 × 0.8 = 96\nNet change = -4%, a decrease of 4%",
    "exam": "GD Con - 23 Jan 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 92,
    "question": "John's monthly expenditure is 85% of his monthly salary and Jack's monthly expenditure is 90% of his monthly salary. Their combined expenditure is 88%. If John's monthly salary is Rs 60000, then what is the monthly salary of Jack?",
    "options": [
      "Rs.1,00,000",
      "Rs.80,000",
      "Rs.70,000",
      "Rs.90,000"
    ],
    "correct": 3,
    "answer": "Rs.90,000",
    "solution": "John's expenditure = 85% of 60000 = 51000\nLet Jack's salary = x; his expenditure = 0.9x\n0.88(60000 + x) = 51000 + 0.9x\n52800 + 0.88x = 51000 + 0.9x\n0.02x = 1800 → x = Rs. 90000",
    "exam": "GD Con - 23 Jan 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 93,
    "question": "According to the wildlife census, there were 550 panthers in 2021 in Rajasthan. If it is expected to increase by 2 percent the next year, then what is the population of the panthers in the year 2022?",
    "options": [
      "581",
      "566",
      "578",
      "561"
    ],
    "correct": 3,
    "answer": "561",
    "solution": "Population in 2021 = 550\nIncrease of 2% = 11\nNext year = 550 + 11 = 561",
    "exam": "GD Con - 23 Jan 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 94,
    "question": "A scooter's value was reduced by 20 percent and is now worth Rs. 72000. What was its original price?",
    "options": [
      "Rs. 88000",
      "Rs. 94000",
      "Rs. 90000",
      "Rs. 100000"
    ],
    "correct": 2,
    "answer": "Rs. 90000",
    "solution": "Let the original price be P.\nAfter a 20% cut, the price is 80% of P.\n0.8P = 72000\nP = 72000 ÷ 0.8 = Rs. 90000",
    "exam": "GD Con - 1 Feb 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 95,
    "question": "The cost of a washing machine is Rs 25,000. The cost was first increased by 20% and later on, it was reduced by 20%. The present cost of the washing machine is:",
    "options": [
      "Rs. 24,000",
      "Rs. 25,500",
      "Rs. 25,000",
      "Rs. 24,500"
    ],
    "correct": 0,
    "answer": "Rs. 24,000",
    "solution": "Original cost = Rs. 25000.\nAfter a 20% rise: 25000 × 120/100 = 30000\nAfter a 20% fall: 30000 × 80/100 = 24000\nPresent cost = Rs. 24,000",
    "exam": "GD Con - 1 Feb 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 96,
    "question": "The population of a town 3 years ago was 84000. Due to migration to cities, it decreases every year at the rate of 10 percent. The present population of the town is:",
    "options": [
      "51563",
      "61236",
      "41526",
      "63526"
    ],
    "correct": 1,
    "answer": "61236",
    "solution": "Population 3 years ago = 84000, falling 10% each year.\nPresent population = 84000 × (1 − 10/100)³\n= 84000 × (9/10)³ = 84000 × 0.729\n= 61236",
    "exam": "GD Con - 24 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 97,
    "question": "In an exam, a student scored 40% on the first paper out of a total of 200. How much percentage should the student score in the second paper out of 200 if he has to get 60% marks overall?",
    "options": [
      "60%",
      "85%",
      "75%",
      "80%"
    ],
    "correct": 3,
    "answer": "80%",
    "solution": "Marks in first paper = 40% of 200 = 80\nTotal marks needed = 60% of 400 = 240\nMarks needed in second paper = 240 − 80 = 160\nRequired percentage = 160/200 × 100 = 80%",
    "exam": "GD Con - 24 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 98,
    "question": "Two successive price increases of 5% and 5% of an article are equivalent to a single price increase of:",
    "options": [
      "10.25%",
      "10.50%",
      "10.00%",
      "9.75%"
    ],
    "correct": 0,
    "answer": "10.25%",
    "solution": "Two successive increases of 5% each.\nNet change = x + y + xy/100\n= 5 + 5 + (5 × 5)/100\n= 10 + 0.25 = 10.25%",
    "exam": "GD Con - 6 Feb 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 99,
    "question": "Two years ago, the population of the town was 66000. The population increased by 5% in the first year and decreased by 5% in the second year. Find the present population of the town.",
    "options": [
      "68553",
      "63855",
      "65835",
      "65583"
    ],
    "correct": 2,
    "answer": "65835",
    "solution": "Start with 66000; it rises 5% and then falls 5%.\nAfter the rise: 66000 × 105/100 = 69300\nAfter the fall: 69300 × 95/100 = 65835\nPresent population = 65835",
    "exam": "GD Con - 1 Feb 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 100,
    "question": "The salary of a person is first decreased by 40 percent and then increased by 40 percent. What will be the percentage decrease in the salary?",
    "options": [
      "18 percent",
      "12 percent",
      "16 percent",
      "15 percent"
    ],
    "correct": 2,
    "answer": "16 percent",
    "solution": "Let the salary be Rs. 100.\nAfter a 40% decrease: 60\nAfter a 40% increase: 60 × 140/100 = 84\nNet decrease = 100 − 84 = 16\nRequired percentage = 16/100 × 100 = 16%",
    "exam": "GD Con - 1 Feb 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 101,
    "question": "In a storm, 243 trees were left standing out of 300 trees in a garden. What is the percentage decrease in number of trees?",
    "options": [
      "19 percent",
      "22 percent",
      "24 percent",
      "21 percent"
    ],
    "correct": 0,
    "answer": "19 percent",
    "solution": "Trees at the start = 300, trees left = 243.\nTrees lost = 300 − 243 = 57\nPercentage lost = 57/300 × 100 = 19%",
    "exam": "GD Con - 1 Feb 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 102,
    "question": "The height of a plant increases at the rate of 2% per annum. If its present height is 1.2 m, then what will be the height of the plant after three years?",
    "options": [
      "1.254 m",
      "1.253 m",
      "1.263 m",
      "1.273 m"
    ],
    "correct": 3,
    "answer": "1.273 m",
    "solution": "Current height = 1.2 m, growing 2% each year.\nHeight after 3 years = 1.2 × (1.02)³\n(1.02)³ = 1.061208\n1.2 × 1.061208 ≈ 1.273 m",
    "exam": "GD Con - 6 Feb 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 103,
    "question": "The value of a painting rises from Rs 140000 to Rs 182000. The percent increase in the value of the painting is:",
    "options": [
      "50%",
      "10%",
      "30%",
      "40%"
    ],
    "correct": 2,
    "answer": "30%",
    "solution": "Price changed from Rs. 140000 to Rs. 182000.\nIncrease = 182000 − 140000 = 42000\nPercentage increase = 42000/140000 × 100 = 30%",
    "exam": "GD Con - 7 Feb 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 104,
    "question": "If the price of tea increases by 20%, by what percent should the consumption of tea be reduced so that the expenditure on tea does not increase?",
    "options": [
      "16 1/3 %",
      "16 2/3%",
      "20%",
      "25%"
    ],
    "correct": 1,
    "answer": "16 2/3%",
    "solution": "Let the old price of tea be Rs. 100; after a 20% rise it is Rs. 120.\nTo keep spending the same, consumption must fall by the price rise relative to the new price.\nReduction = (120 − 100)/120 × 100\n= 20/120 × 100 = 16 2/3%",
    "exam": "GD Con - 7 Feb 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 105,
    "question": "The present value of a house is Rs. 46,40,000. If its value depreciates at the rate of 5% per annum, then the value of the house after 3 years will be:",
    "options": [
      "Rs. 39,78,220",
      "Rs. 44,08,000",
      "Rs. 40,70,520",
      "Rs. 41,87,600"
    ],
    "correct": 0,
    "answer": "Rs. 39,78,220",
    "solution": "Present value = Rs. 4640000, depreciating 5% a year.\nValue after 3 years = 4640000 × (95/100)³\n(0.95)³ = 0.857375\n4640000 × 0.857375 = Rs. 3978220",
    "exam": "GD Con - 7 Feb 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 106,
    "question": "The ticket for an IPL match in Chennai was ₹2,500. When the price of the ticket was lowered, the sale (number of tickets) of the tickets was increased by 50%, but the revenue noticed a reduction of 15%. What was the reduced price of the ticket (rounded off to two decimal places)?",
    "options": [
      "₹2,125.67",
      "₹2,250.33",
      "₹1416.67",
      "₹1,450.33"
    ],
    "correct": 2,
    "answer": "₹1416.67",
    "solution": "Initial income = 2500 tickets × Rs. 2500 = Rs. 6250000\nNew revenue = 85% of 6250000 = 5312500\nNew number of tickets = 150% of 2500 = 3750\nNew ticket price = 5312500 ÷ 3750 = Rs. 1416.67",
    "exam": "GD Con - 7 Feb 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 107,
    "question": "When the price of a Bluetooth earphone is increased by 12%, its sale (number of Bluetooth earphones) is reduced by 20%. What is the net impact on its revenue?",
    "options": [
      "14.0% decrement",
      "10.4% increment",
      "14.0% increment",
      "10.4% decrement"
    ],
    "correct": 3,
    "answer": "10.4% decrement",
    "solution": "Changes are +12% and −20%.\nNet change = x + y + xy/100\n= 12 − 20 + (12 × −20)/100\n= −8 − 2.4 = −10.4\nNegative sign means a decrease of 10.4%.",
    "exam": "GD Con - 7 Feb 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 108,
    "question": "The current birth rate per ten thousand is 450, whereas the corresponding death rate is 120 per ten thousand. Find the net growth rate in terms of the population increase in percentage.",
    "options": [
      "2.3%",
      "2%",
      "3%",
      "3.3%"
    ],
    "correct": 3,
    "answer": "3.3%",
    "solution": "Births per 10000 = 450, deaths per 10000 = 120.\nNet growth per 10000 = 450 − 120 = 330\nGrowth rate = 330/10000 × 100 = 3.3%",
    "exam": "GD Con - 1 Feb 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 109,
    "question": "The weights of two persons, A and B, are in the ratio of 5 : 3 respectively. If the weight of A increases by 5% and the total weight of A and B becomes 92 kg with an increase of 15%, then find the percentage increase in the weight of B. (Correct up to 2 decimal places)",
    "options": [
      "31.67 Percent",
      "30.66 Percent",
      "32.66 Percent",
      "36.66 Percent"
    ],
    "correct": 0,
    "answer": "31.67 Percent",
    "solution": "Let weights of A and B be 5x and 3x.\nAfter a 15% total increase the sum is 92, so initial sum = 92 × 100/115 = 80.\n8x = 80 → x = 10, so A = 50 kg and B = 30 kg.\nA's new weight = 50 × 105/100 = 52.5 kg\nB's new weight = 92 − 52.5 = 39.5 kg\nB's increase = 9.5/30 × 100 ≈ 31.67%",
    "exam": "GD Con - 1 Feb 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 110,
    "question": "In a college, there are two courses. In M.Com. 450 students passed out of 500, while in M.A. 1500 students passed the exam out of 2000 students. What is the combined pass percentage of the college?",
    "options": [
      "78%",
      "79%",
      "75.5%",
      "76.75%"
    ],
    "correct": 0,
    "answer": "78%",
    "solution": "Total students = 500 (M.Com) + 2000 (M.A.) = 2500\nTotal passed = 450 + 1500 = 1950\nCombined pass percentage = 1950/2500 × 100 = 78%",
    "exam": "GD Con - 1 Feb 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 111,
    "question": "The price of a mobile first successively decreases by 5% and 2%, and after that, the price is increased successively by 10%, and 20%, respectively. What is the final change in the price of the mobile?",
    "options": [
      "17 153/250 %",
      "21 113/250 %",
      "22 123/250 %",
      "22 223/250 %"
    ],
    "correct": 3,
    "answer": "22 223/250 %",
    "solution": "Let the price be 100.\nApply −5%, −2%, +10%, +20% in turn:\n100 × 0.95 × 0.98 × 1.10 × 1.20\n= 93.1 × 1.32 = 122.892\nNet increase = 22.892% = 22 223/250 %",
    "exam": "GD Con - 1 Feb 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 112,
    "question": "If the price of potatoes increases by 10 percent, then by how much percent does a user have to cut down on his consumption of potatoes so that the expenditure on potatoes remains unchanged?",
    "options": [
      "16.4 percent",
      "15.8 percent",
      "12.5 percent",
      "9.1 percent"
    ],
    "correct": 3,
    "answer": "9.1 percent",
    "solution": "Let the price of potatoes be 100; after a 10% rise it is 110.\nExpenditure stays the same, so consumption must fall.\nReduction = 10/110 × 100\n= 100/11 ≈ 9.09 ≈ 9.1%",
    "exam": "GD Con - 12 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 113,
    "question": "The current value of a car is Rs 8,50,000 and its value is depreciating at the rate of 10% per annum. What will be its value (in Rs) after 4 years?",
    "options": [
      "5,47,685",
      "5,57,685",
      "5,67,685",
      "5,57,865"
    ],
    "correct": 1,
    "answer": "5,57,685",
    "solution": "Present value = Rs. 850000, depreciating 10% a year.\nValue after 4 years = 850000 × (9/10)⁴\n(9/10)⁴ = 6561/10000\n850000 × 6561/10000 = 85 × 6561 = Rs. 557685",
    "exam": "GD Con - 12 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 114,
    "question": "Mr. Sharma spends 15% of his total income on rent and 75% of the remaining part on other expenses and still saves Rs. 1,700 monthly. What is his monthly income?",
    "options": [
      "Rs. 8,000",
      "Rs. 7,000",
      "Rs. 7,500",
      "Rs. 8,500"
    ],
    "correct": 0,
    "answer": "Rs. 8,000",
    "solution": "Let total income be 400x.\nRent = 15% of 400x = 60x, so remainder = 340x\nOther expenses = 75% of 340x = 255x\nAmount left = 340x − 255x = 85x = 1700\nx = 20, so income = 400 × 20 = Rs. 8000",
    "exam": "GD Con - 12 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 115,
    "question": "Veer buys 200 guavas for Rs. 1,800. Some of these guavas are rotten and are thrown away. He sells the remaining guavas at Rs. 14 each and makes a profit of Rs. 230. The percentage of guavas thrown away is:",
    "options": [
      "27.5%",
      "30.8%",
      "28.5%",
      "14.5%"
    ],
    "correct": 0,
    "answer": "27.5%",
    "solution": "Cost of 200 guavas = Rs. 1800; let x guavas be rotten.\nGood guavas (200 − x) sold at Rs. 14 each.\nProfit: 14(200 − x) − 1800 = 230\n2800 − 14x = 2030 → 14x = 770 → x = 55\nRotten percentage = 55/200 × 100 = 27.5%",
    "exam": "GD Con - 25 Jan 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 116,
    "question": "In an election between two candidates 10% of the voters did not vote and 150 votes were declared as invalid. The winner got 350 votes more than his opponent thus he secured 50% votes of the total voters on the voter list. Percentage votes of the defeated candidate out of the total voters on the voter list is: (correct to one decimal place)",
    "options": [
      "32.5 Percent",
      "25.6 Percent",
      "28.5 Percent",
      "30.2 Percent"
    ],
    "correct": 0,
    "answer": "32.5 Percent",
    "solution": "Let total voters = 100 units; 10% did not vote, so votes cast = 90 units.\n150 votes were invalid, so valid votes = 90 units − 150.\nWinner got 50% of total = 50 units; loser = 50 units − 350.\n90u − 150 = 50u + 50u − 350 → 10u = 200 → u = 20, total = 2000\nLoser's votes = 1000 − 350 = 650\nLoser's share = 650/2000 × 100 = 32.5%",
    "exam": "GD Con - 25 Jan 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 117,
    "question": "If 15 percent of 40 percent of a number is 30, then what is the number?",
    "options": [
      "500",
      "400",
      "600",
      "800"
    ],
    "correct": 0,
    "answer": "500",
    "solution": "Let the number be x.\n15% of 40% of x = 30\n0.15 × 0.40 × x = 0.06x = 30\nx = 30 ÷ 0.06 = 500",
    "exam": "GD Con - 25 Jan 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 118,
    "question": "In an election between two candidates, the one who gets 75% of the votes is elected by a majority of 520 votes. What is the total number of votes polled?",
    "options": [
      "1040",
      "1604",
      "1314",
      "1212"
    ],
    "correct": 0,
    "answer": "1040",
    "solution": "Let total votes be x.\nOne candidate gets 75% of x, the other 25% of x.\nDifference = 50% of x = 520\nx = 520 × 2 = 1040",
    "exam": "GD Con - 24 Jan 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 119,
    "question": "A vendor sells 40 percent of the oranges he had and throws away 10 percent of the remainder. The next day he sells 50 percent of the remaining and throws away the rest. What percent of his oranges does the vendor throw?",
    "options": [
      "45 percent",
      "60 percent",
      "33 percent",
      "27 percent"
    ],
    "correct": 2,
    "answer": "33 percent",
    "solution": "Let the oranges be 100x.\nSold 40% → 60x left; threw away 10% of 60x = 6x → 54x left.\nNext day sold 50% of 54x = 27x; remaining 27x thrown away.\nTotal thrown = 6x + 27x = 33x\nPercentage = 33x/100x × 100 = 33%",
    "exam": "GD Con - 24 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 120,
    "question": "Teena spends 30% of her salary on food, 30% of the rest on fuel, and saves the remaining Rs 4,900. What is Teena's salary?",
    "options": [
      "Rs. 10,000",
      "Rs. 12,000",
      "Rs. 6,000",
      "Rs. 8,000"
    ],
    "correct": 0,
    "answer": "Rs. 10,000",
    "solution": "Let Teena's salary be x.\nFood = 30% of x = 0.3x; rest = 0.7x\nFuel = 30% of 0.7x = 0.21x\nLeft = x − 0.3x − 0.21x = 0.49x = 4900\nx = 4900 ÷ 0.49 = Rs. 10000",
    "exam": "GD Con - 1 Feb 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 121,
    "question": "If the price of petrol is increased by 40%, by what percentage (rounded off to 1 decimal place) should its consumption be decreased so that the expenditure on petrol remains the same?",
    "options": [
      "25.7%",
      "40.5%",
      "35.5%",
      "28.6%"
    ],
    "correct": 3,
    "answer": "28.6%",
    "solution": "Let the old petrol price be Rs. 100; after a 40% rise it is Rs. 140.\nTo keep spending fixed, consumption must fall by the rise relative to the new price.\nReduction = (140 − 100)/140 × 100\n= 40/140 × 100 ≈ 28.57% ≈ 28.6%",
    "exam": "GD Con - 1 Feb 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 122,
    "question": "If the price of oil increases by 25 percent and Arpit increases the expenditure on oil by 10 percent, then by how much percent will he reduce the quantity of oil purchased?",
    "options": [
      "88 percent",
      "42 percent",
      "22 percent",
      "12 percent"
    ],
    "correct": 3,
    "answer": "12 percent",
    "solution": "Let the oil price be 100; after a 25% rise it is 125.\nSpending rises 10%, from 100 to 110.\nNew quantity = 110/125 of the old = 88%\nReduction in quantity = (125 − 110)/125 × 100 = 12%",
    "exam": "GD Con - 25 Jan 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 123,
    "question": "In an election, Santosh got 24,000 more votes than Mantosh. Mantosh and Santosh got 30% and 40% of the total votes, respectively. Find the total number of votes cast.",
    "options": [
      "240000",
      "250000",
      "254000",
      "245000"
    ],
    "correct": 0,
    "answer": "240000",
    "solution": "Santosh got 40% and Mantosh 30% of the total votes.\nDifference = 40% − 30% = 10% of total = 24000\nTotal votes = 24000 × 10 = 240000",
    "exam": "GD Con - 25 Jan 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 124,
    "question": "By what percentage should a car driver increase the speed of the car to reduce the time by 40% to cover a fixed distance?",
    "options": [
      "53 1/6 %",
      "64 1/3 %",
      "66 2/3 %",
      "68 1/3 %"
    ],
    "correct": 2,
    "answer": "66 2/3 %",
    "solution": "Distance is fixed, so speed is inversely proportional to time.\nNew time = 60% of old time = 3/5 of it.\nNew speed = 5/3 of old speed.\nIncrease = 5/3 − 1 = 2/3\nRequired increase = 2/3 × 100 = 66 2/3%",
    "exam": "GD Con - 25 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 125,
    "question": "A number is increased by 8% and then, the increased number is decreased by 8%. What is the net increase or decrease in the number?",
    "options": [
      "0.64% increase",
      "0.36% increase",
      "0.64% decrease",
      "0.36% decrease"
    ],
    "correct": 2,
    "answer": "0.64% decrease",
    "solution": "Changes are +8% and −8%.\nNet change = x + y + xy/100\n= 8 − 8 + (8 × −8)/100\n= −0.64\nNet result: a 0.64% decrease.",
    "exam": "GD Con - 25 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 126,
    "question": "In an assembly election, a candidate got 72% of the total valid votes. 1.2% of the total votes were declared invalid. If the total number of voters is 3,32,000, then the number of valid votes polled in favour of this candidate is: (Consider integral part only)",
    "options": [
      "136188",
      "337877",
      "133666",
      "236171"
    ],
    "correct": 3,
    "answer": "236171",
    "solution": "Total votes = 332000\nInvalid = 1.2% of 332000 = 3984\nValid votes = 332000 − 3984 = 328016\nCandidate's votes = 72% of 328016 = 236171.52 ≈ 236171",
    "exam": "GD Con - 25 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 127,
    "question": "The population of a village increased from 90,000 to 98,000 in 1 year. Find the rate of growth of the population. (Rounded off to one decimal place)",
    "options": [
      "6.2%",
      "9.2%",
      "7.6%",
      "8.9%"
    ],
    "correct": 3,
    "answer": "8.9%",
    "solution": "Population rose from 90000 to 98000.\nIncrease = 98000 − 90000 = 8000\nGrowth rate = 8000/90000 × 100 = 80/9 ≈ 8.9%",
    "exam": "GD Con - 27 Jan 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 128,
    "question": "Find the percentage concentration of wine in the wine-water solution having the ratio of 7 : 1 respectively.",
    "options": [
      "76.3%",
      "87.5%",
      "49.4%",
      "52.9%"
    ],
    "correct": 1,
    "answer": "87.5%",
    "solution": "Wine : water = 7 : 1, so total parts = 8.\nWine fraction = 7/8\nPercentage of wine = 7/8 × 100 = 87.5%",
    "exam": "GD Con - 27 Jan 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 129,
    "question": "A child aged 8 years weighs 20 kg. By the time the child is 15 years old, he weighs 42 kg. What is the percent increase in weight?",
    "options": [
      "110 percent",
      "80 percent",
      "120 percent",
      "100 percent"
    ],
    "correct": 0,
    "answer": "110 percent",
    "solution": "Weight changed from 20 kg to 42 kg.\nIncrease = 42 − 20 = 22 kg\nPercentage increase = 22/20 × 100 = 110%",
    "exam": "GD Con - 27 Jan 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 130,
    "question": "There are only two candidates in an election. A person got 40 percent of the votes and lost by 50 votes. Assuming that there were no invalid votes, the total number of votes is:",
    "options": [
      "150",
      "450",
      "250",
      "120"
    ],
    "correct": 2,
    "answer": "250",
    "solution": "With no invalid votes, the loser has 40% and the winner 60%.\nMargin = 60% − 40% = 20% of total = 50\nTotal votes = 50 × 100/20 = 250",
    "exam": "GD Con - 27 Jan 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 131,
    "question": "In a town there are 5500 people who can vote in an election. If the number of male voters increases by 11% and female voters increases by 20%, then the number of voters becomes 6330. Find the initial number of male and female voters, respectively, in the town.",
    "options": [
      "2000, 3500",
      "3000, 2500",
      "2500, 3000",
      "3500, 2000"
    ],
    "correct": 1,
    "answer": "3000, 2500",
    "solution": "Let males = 100x and females = 100y.\n100x + 100y = 5500 → x + y = 55 ...(1)\nAfter +11% males and +20% females: 111x + 120y = 6330 ...(2)\n120 × (1) gives 120x + 120y = 6600; subtract (2): 9x = 270 → x = 30\ny = 55 − 30 = 25\nMales = 3000, females = 2500",
    "exam": "GD Con - 27 Jan 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 132,
    "question": "If the number 40 is increased by 40%, then what will be the actual increase?",
    "options": [
      "16",
      "28",
      "42",
      "56"
    ],
    "correct": 0,
    "answer": "16",
    "solution": "Number = 40\nIncreased by 40%: 40 × 140/100 = 56\nActual increase = 56 − 40 = 16",
    "exam": "GD Con - 27 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 133,
    "question": "The price of a commodity increases by 10% from 2020 to 2021 and it again increases by 15% from 2021 to 2022. The difference in the prices in 2020 and 2022 is Rs 35. What is the price of the commodity (in Rs) in 2021 (rounded up to one decimal place)?",
    "options": [
      "314.5",
      "154.3",
      "145.3",
      "134.5"
    ],
    "correct": 2,
    "answer": "145.3",
    "solution": "Let the 2020 price be 100x.\n2021 price = 110% of 100x = 110x\n2022 price = 115% of 110x = 126.5x\n126.5x − 100x = 35 → 26.5x = 35 → x ≈ 1.32075\n2021 price = 110 × 1.32075 ≈ 145.28 ≈ 145.3",
    "exam": "GD Con - 27 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 134,
    "question": "From 2011 to 2014, a town's population is increasing at the rate of 2% annually. If its population was 13,265 in 2014, then what would have been its population (Approximately) in 2011?",
    "options": [
      "12000",
      "12500",
      "12275",
      "12250"
    ],
    "correct": 1,
    "answer": "12500",
    "solution": "Let the 2011 population be x, growing 2% a year for 3 years.\nx × (1.02)³ = 13265\n(1.02)³ = 1.061208\nx = 13265 ÷ 1.061208 ≈ 12499.9 ≈ 12500",
    "exam": "GD Con - 27 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 135,
    "question": "Given that 15% of X's income = 20% of Y's income = 30% of Z's income. The sum of their incomes is Rs 9,000. If Y spends Rs 2,200 from his income, then Y's savings is:",
    "options": [
      "Rs 800",
      "Rs 600",
      "Rs 500",
      "Rs 200"
    ],
    "correct": 0,
    "answer": "Rs 800",
    "solution": "15% of X = 20% of Y = 30% of Z gives X : Y : Z = 1/15 : 1/20 : 1/30 = 4 : 3 : 2.\nLet incomes be 4x, 3x, 2x; total 9x = 9000 → x = 1000.\nY's income = 3x = 3000\nY's savings = income − expenditure = 3000 − 2200 = Rs. 800",
    "exam": "GD Con - 30 Jan 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 136,
    "question": "The population of a village increases by 0.2% in the first year, it increases by 0.4% in the second year, and due to some disease, it decreases by 0.4% in the third year. What will be its population after 3 years, if at the beginning of the first year it was 2000 (rounded off to two decimal places)?",
    "options": [
      "2009.84",
      "2003.97",
      "2005.45",
      "2010.12"
    ],
    "correct": 1,
    "answer": "2003.97",
    "solution": "Start = 2000.\nYear 1 (+0.2%): × 501/500\nYear 2 (+0.4%): × 251/250\nYear 3 (−0.4%): × 249/250\n2000 × 1.002 × 1.004 × 0.996 ≈ 2003.97",
    "exam": "GD Con - 30 Jan 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 137,
    "question": "The monthly income of a person was Rs 15,400 and his monthly expenditure was Rs 7,200. His income increased by 20% and his expenditure increased by 5%. Find the percentage increase in his savings.",
    "options": [
      "60.31%",
      "65.24%",
      "33.17%",
      "35.12%"
    ],
    "correct": 2,
    "answer": "33.17%",
    "solution": "Old savings = 15400 − 7200 = 8200\nNew income = 15400 × 1.20 = 18480\nNew expenditure = 7200 × 1.05 = 7560\nNew savings = 18480 − 7560 = 10920\nIncrease = 2720/8200 × 100 ≈ 33.17%",
    "exam": "GD Con - 30 Jan 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 138,
    "question": "Afzal's monthly income is Rs. 35,000. He spends 20% of his monthly income on food, 30% on clothes, and 15% on rent. How much money does Afzal save monthly?",
    "options": [
      "Rs. 16,660",
      "Rs. 12,250",
      "Rs. 14,200",
      "Rs. 15,220"
    ],
    "correct": 1,
    "answer": "Rs. 12,250",
    "solution": "Spending = 20% + 30% + 15% = 65% of income.\nSavings = 100% − 65% = 35%\nSavings = 35% of 35000 = Rs. 12250",
    "exam": "GD Con - 27 Jan 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 139,
    "question": "The population of a village increases by 12½% in the first year and decreases by 8% in the second year. If the present population of the village is 3200, then what will be the population of the village after 2 years?",
    "options": [
      "3564",
      "3388",
      "3312",
      "3412"
    ],
    "correct": 2,
    "answer": "3312",
    "solution": "Population = 3200.\nAfter +12.5% (= 1/8): 3200 × 9/8 = 3600\nAfter −8%: 3600 × 92/100 = 3312",
    "exam": "GD Con - 27 Jan 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 140,
    "question": "The population of a country increases by 8% in the first year, depreciates by 10% in the second year, and again increases by 6% in the third year. If the present population is 6 crore, find the population growth after 3 years.",
    "options": [
      "20,35,000",
      "19,19,200",
      "18,99,500",
      "18,19,200"
    ],
    "correct": 3,
    "answer": "18,19,200",
    "solution": "Present population = 60000000.\nAfter 3 years = 60000000 × 1.08 × 0.90 × 1.06\n= 60000000 × 1.03032 = 61819200\nGrowth = 61819200 − 60000000 = 1819200",
    "exam": "GD Con - 31 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 141,
    "question": "Pinky fills her car tank with 20 liters of petrol. She goes on a journey and ends up with just 5.5 liters of petrol left in the tank. What is the percent change in the petrol in the tank?",
    "options": [
      "14.5 percent",
      "72.5 percent",
      "5.5 percent",
      "85.5 percent"
    ],
    "correct": 1,
    "answer": "72.5 percent",
    "solution": "Petrol at start = 20 litres; petrol left = 5.5 litres.\nPetrol used = 20 − 5.5 = 14.5 litres\nPercent change = 14.5/20 × 100 = 72.5%\nSo the petrol in the tank decreased by 72.5%",
    "exam": "GD Con - 30 Jan 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 142,
    "question": "In an election, Rashika and Nikita were against each other. Rashika received 54% votes and won the election by 1280 votes. How many total votes were cast in the election?",
    "options": [
      "16500",
      "15500",
      "16000",
      "15000"
    ],
    "correct": 2,
    "answer": "16000",
    "solution": "Rashika got 54%, so Nikita got 46%.\nMargin = 54% − 46% = 8% of total = 1280\n1% = 160\nTotal votes = 160 × 100 = 16000",
    "exam": "GD Con - 30 Jan 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 143,
    "question": "A man spends 87% of his income. His income increased by 18% and he increased his expenditure by 17%. His savings will then be increased by : (Consider up to two decimals only)",
    "options": [
      "24.69%",
      "27.32%",
      "18.54%",
      "29.21%"
    ],
    "correct": 0,
    "answer": "24.69%",
    "solution": "Let salary = 100x, expenditure = 87x, savings = 13x.\nAfter the given changes, salary = 118x and expenditure = 101.79x.\nNew savings = 118x − 101.79x = 16.21x\nIncrease = (16.21x − 13x)/13x × 100 = 3.21/13 × 100 ≈ 24.69%",
    "exam": "GD Con - 30 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 144,
    "question": "The salary of Neeta is first increased by 13% and then it is decreased by 13%. What is the change in her salary?",
    "options": [
      "Increase of 16.9%",
      "Decrease of 1.69%",
      "Increase of 1.69%",
      "Decrease of 16.9%"
    ],
    "correct": 1,
    "answer": "Decrease of 1.69%",
    "solution": "Let the salary be 100.\nAfter +13%: 113\nAfter −13%: 113 × 87/100 = 98.31\nChange = 100 − 98.31 = 1.69, a decrease of 1.69%",
    "exam": "GD Con - 30 Jan 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 145,
    "question": "In a panchayat election, an independent candidate got 28% of the total votes polled and was declared the winner. The rest of the votes were equally divided among the candidates of three national parties. If the total votes polled were 1200, how many votes did each candidate of the national party get?",
    "options": [
      "272",
      "292",
      "288",
      "312"
    ],
    "correct": 2,
    "answer": "288",
    "solution": "Total votes = 1200.\nWinner = 28% of 1200 = 336\nRemaining = 1200 − 336 = 864\nShared equally by 3 candidates: 864 ÷ 3 = 288",
    "exam": "GD Con - 31 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 146,
    "question": "The salary of an employee in the month of March is ₹7,500, and the company increases his salary every month by 2%. His salary in the month of May of the same year is:",
    "options": [
      "Rs 4,843",
      "Rs 4,348",
      "Rs 7,803",
      "Rs 6,484"
    ],
    "correct": 2,
    "answer": "Rs 7,803",
    "solution": "March salary = Rs. 7500, rising 2% each month.\nApril: 7500 × 1.02 = 7650\nMay: 7650 × 1.02 = 7803\nMay salary = Rs. 7803",
    "exam": "GD Con - 31 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 147,
    "question": "A lady spends 20 percent of her total income on house rent, and 75 percent of the rest on household items. If she saves Rs 600, then what is her income?",
    "options": [
      "Rs 2,000",
      "Rs 1,500",
      "Rs 4,000",
      "Rs 3,000"
    ],
    "correct": 3,
    "answer": "Rs 3,000",
    "solution": "Let income = 100 units.\nRent = 20% → 80 units left\nHousehold items = 75% of 80 = 60 units\nSavings = 80 − 60 = 20 units = Rs. 600\n1 unit = 30, so income = 100 × 30 = Rs. 3000",
    "exam": "GD Con - 31 Jan 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 148,
    "question": "Due to a delay in the submission of an assignment, Suhani's marks were decreased by 10 percent, and she got 135 marks. What could have been her marks in the assignment if there was no delay in submission?",
    "options": [
      "145",
      "140",
      "155",
      "150"
    ],
    "correct": 3,
    "answer": "150",
    "solution": "Marks after a 10% cut = 135.\n90% of original = 135\nOriginal = 135 × 100/90 = 150",
    "exam": "GD Con - 31 Jan 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 149,
    "question": "If the price of petrol is increased by 25 percent, then how much should a person decrease the consumption to keep the expenditure same?",
    "options": [
      "21 percent",
      "18 percent",
      "23 percent",
      "20 percent"
    ],
    "correct": 3,
    "answer": "20 percent",
    "solution": "Expenditure = price × consumption; with expenditure fixed, consumption varies inversely with price.\nTake old price = 100, new price = 125 (25% rise).\nConsumption must change in the ratio 100 : 125.\nCut = 25/125 × 100 = 20%",
    "exam": "GD Con - 31 Jan 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 150,
    "question": "Tina puts Rs. 48000 in a bank account. She takes it out 6 years later, it is now worth Rs. 60000. The percent increase is:",
    "options": [
      "25 percent",
      "28 percent",
      "12 percent",
      "22 percent"
    ],
    "correct": 0,
    "answer": "25 percent",
    "solution": "Initial amount = 48000, amount after 6 years = 60000.\nIncrease = 60000 − 48000 = 12000\nPercentage increase = 12000/48000 × 100 = 25%",
    "exam": "GD Con - 31 Jan 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 151,
    "question": "If the price of petrol becomes Rs 110/litre from Rs 95/litre, by what percentage the consumption of petrol should be reduced by Ravi so that his expenditure remains the same? (correct up to two decimals)",
    "options": [
      "15.29%",
      "16.34%",
      "14.63%",
      "13.64%"
    ],
    "correct": 3,
    "answer": "13.64%",
    "solution": "Price rises from Rs. 95 to Rs. 110 per litre; expenditure must stay the same.\nConsumption reduces by (new price − old price)/new price.\nReduction = (110 − 95)/110 × 100 = 15/110 × 100\n= 13.64%",
    "exam": "GD Con - 2 Feb 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 152,
    "question": "The present population of the city is estimated to be 10 lakh and is expected to increase to 12.10 lakh during the next 2 years. The uniform annual rate of growth is:",
    "options": [
      "8%",
      "12%",
      "10%",
      "7%"
    ],
    "correct": 2,
    "answer": "10%",
    "solution": "Population grows from 10 lakh to 12.10 lakh in 2 years at r% per year.\n10 × (1 + r/100)² = 12.10\n(1 + r/100)² = 1.21\n1 + r/100 = 1.1 → r = 10%",
    "exam": "GD Con - 2 Feb 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 153,
    "question": "The percentage equivalence of the fraction 3/4 is:",
    "options": [
      "80%",
      "65%",
      "75%",
      "70%"
    ],
    "correct": 2,
    "answer": "75%",
    "solution": "Fraction = 3/4\nAs a percentage: 3/4 × 100 = 75%",
    "exam": "GD Con - 2 Feb 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 154,
    "question": "The price of a car increases successively by 5%, 10% and 20%, respectively. What is the equivalent change in the price?",
    "options": [
      "34 4/5 %",
      "32 1/5 %",
      "38 3/5 %",
      "33 3/5 %"
    ],
    "correct": 2,
    "answer": "38 3/5 %",
    "solution": "For successive increases a% and b%, net change = a + b + ab/100.\n5% and 10%: 5 + 10 + (5 × 10)/100 = 15.5%\n15.5% and 20%: 15.5 + 20 + (15.5 × 20)/100 = 38.6%\nCheck: 1.05 × 1.10 × 1.20 = 1.386\n38.6% = 38 3/5 %",
    "exam": "GD Con - 2 Feb 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 155,
    "question": "In 2010, the population of a country was 256080000. By 2020, the population had increased by 10 percent. The population in 2020 is:",
    "options": [
      "291475000",
      "281688000",
      "275040000",
      "266050000"
    ],
    "correct": 1,
    "answer": "281688000",
    "solution": "Population in 2010 = 256080000\nIt grows by 10% by 2020.\nPopulation in 2020 = 256080000 × 110/100\n= 281688000",
    "exam": "GD Con - 2 Feb 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 156,
    "question": "The present population of a village is 50,000. Due to migration to cities, the population decreases at a rate of 5% every year. Find the population of the village after 2 years.",
    "options": [
      "41525",
      "48475",
      "45125",
      "44875"
    ],
    "correct": 2,
    "answer": "45125",
    "solution": "Present population = 50000, falling 5% each year.\nAfter 2 years = 50000 × 95/100 × 95/100\n= 50000 × 0.9025\n= 45125",
    "exam": "GD Con - 2 Feb 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 157,
    "question": "In a village, the population increased from 12,500 to 15,000 in a year. What is the percentage increase in population in a year?",
    "options": [
      "15%",
      "10%",
      "25%",
      "20%"
    ],
    "correct": 3,
    "answer": "20%",
    "solution": "Population goes from 12,500 to 15,000.\nIncrease = 15000 − 12500 = 2500\nPercentage increase = 2500/12500 × 100 = 20%",
    "exam": "GD Con - 31 Jan 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 158,
    "question": "2 years ago, the value of my car was Rs 3,62,500. If the value depreciates by 2% every year, then now its value (in Rs) is:",
    "options": [
      "348145",
      "354425",
      "342254",
      "338455"
    ],
    "correct": 0,
    "answer": "348145",
    "solution": "Value 2 years ago = Rs. 3,62,500; depreciation 2% per year.\nAfter 1 year: 362500 × 0.98 = 355250\nAfter 2 years: 355250 × 0.98 = 348145\nPresent value = Rs. 3,48,145",
    "exam": "GD Con - 31 Jan 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 159,
    "question": "In an election between 2 candidates, 5% of the votes were invalid. The winning candidate got 2200 votes and the losing candidate got 1600 votes. The losing candidate got what percentage of the total votes cast?",
    "options": [
      "35%",
      "30%",
      "45%",
      "40%"
    ],
    "correct": 3,
    "answer": "40%",
    "solution": "Votes of the two candidates = 2200 + 1600 = 3800 = all valid votes.\nValid votes are 95% of the total: 0.95 × T = 3800 → T = 4000\nLosing candidate's share of total votes = 1600/4000 × 100 = 40%",
    "exam": "MTS - 15 July 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 160,
    "question": "In an election between 2 candidates, the winning candidate gets 2940 valid votes, while the losing candidate gets 40% of the valid votes. If 2% of the votes polled were declared invalid, then what is the total number of votes polled?",
    "options": [
      "4500",
      "5000",
      "6000",
      "5500"
    ],
    "correct": 1,
    "answer": "5000",
    "solution": "Winner got 60% of valid votes = 2940.\nValid votes = 2940/0.60 = 4900\n2% of votes were invalid, so valid votes = 98% of total.\nTotal votes = 4900/0.98 = 5000",
    "exam": "MTS - 15 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 161,
    "question": "P is increased successively by 15% and 20% to get Q. If P = 200, then what is the value of Q?",
    "options": [
      "266",
      "284",
      "276",
      "292"
    ],
    "correct": 2,
    "answer": "276",
    "solution": "Start with 200; increase by 15%, then by 20%.\nQ = 200 × 115/100 × 120/100\n= 200 × 23/20 × 6/5\n= 276",
    "exam": "MTS - 15 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 162,
    "question": "The salary of Amit is 75% of the salary of Aman. The salary of Amit increases by 40% and the salary of Aman increases by 10%. By what approximate percentage is the new salary of Aman more than the new salary of Amit?",
    "options": [
      "6.25%",
      "9.63%",
      "5.5%",
      "4.76%"
    ],
    "correct": 3,
    "answer": "4.76%",
    "solution": "Take Aman's salary = 200 and Amit's = 150 (as given ratio).\nAman after 10% rise = 220\nAmit after 40% rise = 210\nAman's salary exceeds Amit's by (220 − 210)/210 × 100\n= 10/210 × 100 = 4.76%",
    "exam": "MTS - 18 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 163,
    "question": "There are 45 students in a class. 80% of the students passed the exam. How many students failed in the exam?",
    "options": [
      "9",
      "5",
      "8",
      "11"
    ],
    "correct": 0,
    "answer": "9",
    "solution": "80% of students passed, so 100 − 80 = 20% failed.\nTotal students = 45\nFailed = 20/100 × 45 = 9",
    "exam": "MTS - 18 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 164,
    "question": "In an examination, 85% of the students passed. If 75 students failed, then how many students appeared for the examination?",
    "options": [
      "480",
      "540",
      "500",
      "520"
    ],
    "correct": 2,
    "answer": "500",
    "solution": "85% passed, so 15% failed.\n15% of total = 75\n1% = 75/15 = 5\nTotal = 5 × 100 = 500 students",
    "exam": "MTS - 18 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 165,
    "question": "If 90 is increased by x%, then it becomes 117. What is the value of x?",
    "options": [
      "20",
      "30",
      "15",
      "25"
    ],
    "correct": 1,
    "answer": "30",
    "solution": "90 increased by x% gives 117.\n90 × (100 + x)/100 = 117\n100 + x = 117 × 100/90 = 130\nx = 30",
    "exam": "MTS - 19 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 166,
    "question": "In a class of 50 students and 6 teachers, each student got a number of chocolates that is equal to 16% of the total number of students, and each teacher got a number of chocolates that is equal to 12% of the total number of students. How many chocolates were there in total?",
    "options": [
      "436",
      "420",
      "360",
      "450"
    ],
    "correct": 0,
    "answer": "436",
    "solution": "Number of students = 50.\nEach student gets 16% of 50 = 8 chocolates → 50 × 8 = 400\nEach teacher gets 12% of 50 = 6 chocolates; 6 teachers → 6 × 6 = 36\nTotal chocolates = 400 + 36 = 436",
    "exam": "MTS - 19 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 167,
    "question": "If the salary of A is 12% more than that of B, then by what percentage is the salary of B less than that of A? [Give your answer correct to 1 place of decimal.]",
    "options": [
      "13.7%",
      "12.7%",
      "11.7%",
      "10.7%"
    ],
    "correct": 3,
    "answer": "10.7%",
    "solution": "Let B's salary = 100.\nA earns 12% more: A = 112\nDifference = 12\nB is less than A by 12/112 × 100 = 10.71% ≈ 10.7%",
    "exam": "MTS - 19 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 168,
    "question": "If an electricity bill is paid before the due date, one gets a reduction of 2 percent on the amount of the bill. By paying the bill before the due date, Rajiv got a reduction of Rs 40 and Ravina got a reduction of Rs 80. What is the sum of the electricity bills of Rajiv and Ravina?",
    "options": [
      "Rs 4,000",
      "Rs 2,000",
      "Rs 6,000",
      "Rs 8,000"
    ],
    "correct": 2,
    "answer": "Rs 6,000",
    "solution": "Rajiv: 2% of his bill = Rs 40 → bill = 40 × 100/2 = Rs 2000\nRavina: 2% of her bill = Rs 80 → bill = 80 × 100/2 = Rs 4000\nTotal of both bills = 2000 + 4000 = Rs 6000",
    "exam": "MTS - 19 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 169,
    "question": "In a town, 80% of the population are adults, of which the population of adult men and women is in the ratio of 2 : 3. If the number of adult men is 1.2 lakh, what is the total population of the town?",
    "options": [
      "2 lakh",
      "3 lakh",
      "1.5 lakh",
      "3.75 lakh"
    ],
    "correct": 3,
    "answer": "3.75 lakh",
    "solution": "Let total population = 100x; adults = 80x.\nAdult men : women = 2 : 3, so men = 80x × 2/5 = 32x\n32x = 1,20,000 → x = 3750\nTotal population = 100 × 3750 = 3,75,000 = 3.75 lakh",
    "exam": "MTS - 19 July 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 170,
    "question": "The price of tomatoes increases by 10%. The consumption of tomatoes decreases by 15%. What is the percentage change in the expenditure on tomatoes?",
    "options": [
      "8% decrease",
      "7.5% decrease",
      "6.5% decrease",
      "7% decrease"
    ],
    "correct": 2,
    "answer": "6.5% decrease",
    "solution": "Take price = Rs 100 and consumption = 100 kg → expenditure = Rs 10000.\nNew price = Rs 110, new consumption = 85 kg.\nNew expenditure = 110 × 85 = Rs 9350\nDecrease = 10000 − 9350 = 650\nPercentage decrease = 650/10000 × 100 = 6.5%",
    "exam": "MTS - 19 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 171,
    "question": "The male population of a city has increased by 20% from the previous year, while the female population has increased by 42.5%. If the total population of the city has increased by 30%, then the female population of the city was what percentage of male population in the previous year?",
    "options": [
      "60%",
      "80%",
      "90%",
      "70%"
    ],
    "correct": 1,
    "answer": "80%",
    "solution": "Let last year's males = x and females = y.\nThis year: males = 1.2x, females = 1.425y, total = 1.3(x + y)\n1.2x + 1.425y = 1.3x + 1.3y\n0.125y = 0.1x → x/y = 5/4\nFemales as % of males = y/x × 100 = 4/5 × 100 = 80%",
    "exam": "MTS - 19 July 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 172,
    "question": "In an election between two candidates, one got 60% of the total valid votes, and 10% of the votes were invalid. If the total number of votes cast was 10800, what was the number of valid votes for the other candidate?",
    "options": [
      "5832",
      "4839",
      "3888",
      "4820"
    ],
    "correct": 2,
    "answer": "3888",
    "solution": "Total votes cast = 10800; 10% invalid, so valid = 90%.\nValid votes = 0.9 × 10800 = 9720\nOne candidate got 60% of valid votes, so the other got 40%.\nSecond candidate = 0.4 × 9720 = 3888",
    "exam": "MTS - 19 July 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 173,
    "question": "Manoj decided to give 25% of his income to his son A and a certain amount to his son B. If he gave ₹2,208 to B which is 92% of the decided amount and is ₹1,542 less than the amount given to A, then what percent of his total income did Manoj decide to give his son B?",
    "options": [
      "16%",
      "12%",
      "15%",
      "20%"
    ],
    "correct": 0,
    "answer": "16%",
    "solution": "Let Manoj's income = I; son A gets 25% of I.\nSon B receives 2208, which is 92% of the decided amount z: z = 2208 × 100/92 = 2400\nA receives 1542 more than 2208: A = 3750\n25% of I = 3750 → I = 15000\nShare decided for B = 2400/15000 × 100 = 16%",
    "exam": "MTS - 21 July 2022 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 174,
    "question": "Due to a reduction in workforce, the production in a factory decreases by 30%. By what percentage should the working hours per person be increased to restore the original production? (Correct to two decimal places.)",
    "options": [
      "43.35%",
      "42.86%",
      "37.75%",
      "40%"
    ],
    "correct": 1,
    "answer": "42.86%",
    "solution": "Production is proportional to working hours.\nLet production = 100; after a 30% fall it is 70.\nIncrease needed to get back to 100 = 30 on a base of 70.\nRequired % = 30/70 × 100 = 300/7 = 42.86%",
    "exam": "MTS - 21 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 175,
    "question": "If Rahul's monthly salary is Rs 3,00,000 and his salary increases by 15% in the next month, then what will his salary be after the increase of 15%?",
    "options": [
      "Rs 4,50,000",
      "Rs 3,45,000",
      "Rs 3,55,500",
      "Rs 4,00,000"
    ],
    "correct": 1,
    "answer": "Rs 3,45,000",
    "solution": "Monthly salary = Rs 3,00,000, raised by 15%.\nNew salary = 300000 × 115/100\n= Rs 3,45,000",
    "exam": "MTS - 21 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 176,
    "question": "Rahul's monthly income is Rs 1,50,000. Out of this, he saves Rs 1,500. Find the percentage of his savings.",
    "options": [
      "4%",
      "2%",
      "3%",
      "1%"
    ],
    "correct": 3,
    "answer": "1%",
    "solution": "Total income = 150000, savings = 1500\nSavings % = 1500/150000 × 100\n= 1%",
    "exam": "MTS - 21 July 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 177,
    "question": "For a candidate to pass an examination, he must score 60% marks. If he scored 345 and failed by 15 marks, then what are the total marks for the examination?",
    "options": [
      "400",
      "480",
      "600",
      "540"
    ],
    "correct": 2,
    "answer": "600",
    "solution": "Let maximum marks = 100x; pass mark = 60% = 60x.\nA student scoring 345 fails by 15, so pass mark = 345 + 15 = 360\n60x = 360 → x = 6\nMaximum marks = 100 × 6 = 600",
    "exam": "MTS - 21 July 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 178,
    "question": "Prakhar scored 82% marks in an examination. If he scored 656 marks, then what are the total marks of the examination?",
    "options": [
      "800",
      "700",
      "680",
      "760"
    ],
    "correct": 0,
    "answer": "800",
    "solution": "Prakhar scored 82% of total marks = 656.\nLet total = 100x → 82x = 656\nx = 8\nTotal marks = 100 × 8 = 800",
    "exam": "MTS - 20 July 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 179,
    "question": "A fruit seller initially had 'm' kg of apples. He sold 56% of these apples to a customer and was still left with 110 kg of apples. What is the value of 'm'?",
    "options": [
      "250",
      "220",
      "200",
      "280"
    ],
    "correct": 0,
    "answer": "250",
    "solution": "Let total apples = m.\nUnsold apples = 44% of m = 0.44m\n0.44m = 110\nm = 110/0.44 = 250",
    "exam": "MTS - 20 July 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 180,
    "question": "Meena scored 303 runs against England, in which she hit 32 fours and 4 sixes. What approximate percentage of the total runs were scored by Meena by running between the wickets?",
    "options": [
      "46.24%",
      "49.83%",
      "31.24%",
      "47.23%"
    ],
    "correct": 1,
    "answer": "49.83%",
    "solution": "Total runs = 303, including 32 fours and 4 sixes.\nRuns from boundaries = 32 × 4 + 4 × 6 = 128 + 24 = 152\nRuns by running = 303 − 152 = 151\nRequired % = 151/303 × 100 = 49.83%",
    "exam": "MTS - 20 July 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 181,
    "question": "Z is increased successively by 11 1/9% and 10% to get R. If R = 165, then what is the value of Z?",
    "options": [
      "145",
      "115",
      "125",
      "135"
    ],
    "correct": 3,
    "answer": "135",
    "solution": "Z is raised by 11 1/9 % (= 1/9): X = Z × 10/9\nX is raised by 10%: R = X × 11/10 = Z × 11/9\nR = 165 → 11Z/9 = 165\nZ = 165 × 9/11 = 135",
    "exam": "MTS - 25 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 182,
    "question": "The population of a town increases by 8% every year. If the present population of the town is 14,580, then what was the population of the town 2 years ago?",
    "options": [
      "13,600",
      "12,200",
      "13,765",
      "12,500"
    ],
    "correct": 3,
    "answer": "12,500",
    "solution": "Let the population 2 years ago = x; it grows 8% each year.\nAfter 2 years: x × 1.08 × 1.08 = 1.1664x\n1.1664x = 14,580\nx = 14580/1.1664 = 12,500",
    "exam": "MTS - 25 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 183,
    "question": "A is 25% less than B. B is 30% more than 120. What is the value of A?",
    "options": [
      "117",
      "111",
      "114",
      "108"
    ],
    "correct": 0,
    "answer": "117",
    "solution": "A = 75% of B, so A : B = 3 : 4.\nB = 130% of 120 = 156\nA = 3/4 × 156 = 117",
    "exam": "MTS - 25 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 184,
    "question": "Which single discount will be equal to two successive discounts of 12% and 5%?",
    "options": [
      "17%",
      "8.5%",
      "16.4%",
      "15.2%"
    ],
    "correct": 2,
    "answer": "16.4%",
    "solution": "Successive discounts of 12% and 5%.\nSingle equivalent discount = 12 + 5 − (12 × 5)/100\n= 17 − 0.6 = 16.4%",
    "exam": "NTPC - 29 March 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 185,
    "question": "A bank agrees to lend a loan to Arvind of Rs. 2,38,75,697 which falls short by 17% for starting his business. How much more loan would he need?",
    "options": [
      "Rs 48,90,203",
      "Rs 43,75,303",
      "Rs 57,00,108",
      "Rs 51,25,533"
    ],
    "correct": 0,
    "answer": "Rs 48,90,203",
    "solution": "Let the total loan = x; the required amount is 17% of x and the rest is Rs 2,38,75,697.\n0.17x = x − 23875697\n0.83x = 23875697 → x = 28765900\nRequired amount = 28765900 − 23875697 = Rs 48,90,203 (check: 0.17 × 28765900 = 4890203)",
    "exam": "NTPC - 3 April 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 186,
    "question": "Find 150% of X, if X is the least number which when divided by 6, 7, 8, 9, and 12 remainders 2, 3, 4, 5, and 8 respectively.",
    "options": [
      "750",
      "500",
      "1000",
      "1200"
    ],
    "correct": 0,
    "answer": "750",
    "solution": "Divisor − remainder is the same in each case: 6 − 2 = 7 − 3 = 8 − 4 = 9 − 5 = 12 − 8 = 4.\nSo the number X = LCM − 4.\nLCM of 6, 7, 8, 9, 12 = 504\nLeast X = 504 − 4 = 500\n150% of 500 = 750",
    "exam": "NTPC - 18 April 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 187,
    "question": "If Sunita earns 75/4% more than her boyfriend, find the approximate % her boyfriend earns less than Sunita.",
    "options": [
      "16%",
      "14%",
      "25%",
      "11%"
    ],
    "correct": 0,
    "answer": "16%",
    "solution": "Let the boyfriend's salary = 100.\nSunita earns 75/4 % = 18.75% more: 118.75\nDifference = 18.75\nBoyfriend earns less by 18.75/118.75 × 100 = 3/19 × 100 ≈ 15.79% ≈ 16%",
    "exam": "NTPC - 18 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 188,
    "question": "Neeraj's earning was decreased by 60% and after that subsequently increased by 60%. Find the final loss % on his earnings.",
    "options": [
      "12%",
      "36%",
      "4%",
      "5%"
    ],
    "correct": 1,
    "answer": "36%",
    "solution": "Let earnings = 100.\nDecrease by 60%: 40; then increase by 60%: 40 × 1.6 = 64\nNet loss = 100 − 64 = 36\nLoss % = 36%",
    "exam": "NTPC - 16 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 189,
    "question": "What is 20% of 30% of 40% of 50% of 3600?",
    "options": [
      "45.2",
      "43.2",
      "41.2",
      "47.2"
    ],
    "correct": 1,
    "answer": "43.2",
    "solution": "Required = 20% of 30% of 40% of 50% of 3600\n= 0.2 × 0.3 × 0.4 × 0.5 × 3600\n= 0.012 × 3600\n= 43.2",
    "exam": "UP SI - 2 Dec 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 190,
    "question": "Rakesh spends 15% of his monthly income on household expenses, 20% on books, and 30% on clothes, and saves the rest. On counting, he comes to the conclusion that he has finally saved Rs 12565. Find his monthly income. (In Rs.)",
    "options": [
      "37900",
      "35900",
      "34900",
      "36900"
    ],
    "correct": 1,
    "answer": "35900",
    "solution": "Let monthly income = 100 units.\nSpending = 15 + 20 + 30 = 65 units, savings = 35 units.\n35 units = Rs 12565 → 1 unit = 359\nIncome = 100 × 359 = Rs 35900",
    "exam": "UP SI - 16 Nov 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 191,
    "question": "In a competitive examination, 80% of candidates passed in Section A, 77% in Section B, and 18% failed in both sections. If 1425 students passed in both sections, find the total number of candidates who appeared in the competitive examination",
    "options": [
      "1900",
      "1700",
      "1800",
      "2000"
    ],
    "correct": 0,
    "answer": "1900",
    "solution": "Passed A = 80%, passed B = 77%, failed both = 18%.\nPassed at least one = 100 − 18 = 82%\nPassed both = 80 + 77 − 82 = 75%\n75% = 1425 → 1% = 19\nTotal candidates = 1900",
    "exam": "UP SI - 13 Nov 2021 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 192,
    "question": "Dhanasekar donates 19% of his savings to old age home, 23% of the savings to orphanage, and 21% of his savings to foundations for medical help. The remaining amount of Rs 7400 of savings is been deposited in the bank. Find the salary of Dhanasekar, if 40% of the salary is his savings amount. (in Rs.)",
    "options": [
      "50000",
      "40000",
      "20000",
      "55000"
    ],
    "correct": 0,
    "answer": "50000",
    "solution": "Let total savings = x; 19% + 23% + 21% = 63% is used, and Rs 7400 remains.\nRemaining = 37% of x = 7400 → x = 20000\nSavings are 40% of salary: 0.4 × salary = 20000\nSalary = 20000/0.4 = Rs 50000",
    "exam": "UP SI - 17 Nov 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 193,
    "question": "In a competitive examination, 66% of candidates passed in section A and 51% in section B, while 8% failed in both sections. If 450 students passed, the number of candidates who appeared in the competitive examination.",
    "options": [
      "2000",
      "1900",
      "1700",
      "1800"
    ],
    "correct": 3,
    "answer": "1800",
    "solution": "Passed A = 66%, passed B = 51%, failed both = 8%.\nPassed at least one section = 100 − 8 = 92%\nPassed both sections = 66 + 51 − 92 = 25%\nThe 450 students who passed are those who passed both sections (intended reading).\n25% of total = 450 → total = 450 × 100/25 = 1800",
    "exam": "UP SI - 25 Nov 2021 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 194,
    "question": "If 20% of 420 is x% less than 40% of 530, find x. (Up to two decimals)",
    "options": [
      "60.37%",
      "81.25%",
      "92%",
      "71.25%"
    ],
    "correct": 0,
    "answer": "60.37%",
    "solution": "20% of 420 = 84\n40% of 530 = 212\n84 is less than 212 by 212 − 84 = 128\nx = 128/212 × 100 = 60.377… ≈ 60.37% (closest option)",
    "exam": "UP SI - 20 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 195,
    "question": "Dhanush donates 22% of his savings to an old age home, 23% of his savings to an orphanage and 24% of his savings to foundations for medical help. The remaining amount of Rs 9300 in savings has been deposited in the bank. Find the salary of Dhanush if 40% of the salary is his savings amount. (In Rs.)",
    "options": [
      "20000",
      "75000",
      "50000",
      "40000"
    ],
    "correct": 1,
    "answer": "75000",
    "solution": "Let savings = X; donations = 22% + 23% + 24% = 69% of X.\nRemaining 31% of X = 9300 → X = 30000\nSavings are 40% of salary: 0.4 × salary = 30000\nSalary = Rs 75000",
    "exam": "UP SI - 1 Dec 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 196,
    "question": "What is 30% of 40% of 150% of 200% of 360?",
    "options": [
      "1.296",
      "12.96",
      "1296",
      "129.6"
    ],
    "correct": 3,
    "answer": "129.6",
    "solution": "Required = 30% of 40% of 150% of 200% of 360\n= 0.3 × 0.4 × 1.5 × 2 × 360\n= 0.36 × 360\n= 129.6",
    "exam": "UP SI - 21 Nov 2021 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 197,
    "question": "If 25% of 400 is x% less than 40% of 510, find x. (Up to two decimals)",
    "options": [
      "95%",
      "50.98%",
      "52.96%",
      "76.84%"
    ],
    "correct": 1,
    "answer": "50.98%",
    "solution": "25% of 400 = 100\n40% of 510 = 204\nShortfall = 204 − 100 = 104\nx = 104/204 × 100 ≈ 50.98%",
    "exam": "UP SI - 27 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 198,
    "question": "Srithar donates 18% of his savings to old age home, 18% of the savings to orphanage, and 18% of his savings to foundations for medical help. The remaining amount of Rs. 9200 of savings is been deposited in the bank. Find the salary of Srithar, if 80% of the salary is his savings amount. (In Rs.)",
    "options": [
      "25000",
      "35000",
      "20000",
      "40000"
    ],
    "correct": 0,
    "answer": "25000",
    "solution": "Donations = 18% + 18% + 18% = 54% of savings.\nRemaining 46% of savings = 9200 → savings = 20000\nSavings are 80% of salary: 0.8 × salary = 20000\nSalary = Rs 25000",
    "exam": "UP SI - 23 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 199,
    "question": "Adithya got 78% marks in the examination. If he secured 663 marks, find the maximum marks.",
    "options": [
      "700",
      "800",
      "750",
      "850"
    ],
    "correct": 3,
    "answer": "850",
    "solution": "Let maximum marks = 100x.\nAdithya scored 78% = 78x = 663\nx = 8.5\nMaximum marks = 100 × 8.5 = 850",
    "exam": "ALP - 14 Aug 2018 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 200,
    "question": "15% of 60 is 45% of ________.",
    "options": [
      "40",
      "180",
      "20",
      "30"
    ],
    "correct": 2,
    "answer": "20",
    "solution": "15% of 60 = 9\n9 = 45% of x\nx = 9 × 100/45 = 20",
    "exam": "ALP - 17 Aug 2018 - Shift 1",
    "difficulty": "Easy"
  }
];

export const easyMcqQuestions = [];

export const mcqQuestions = [];
