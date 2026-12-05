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
  },
  {
    "id": 201,
    "question": "Ravi's salary was increased by 50%. After some time, his new salary was also increased by 50%. Find his gain percentage of salary.",
    "options": [
      "200%",
      "150%",
      "125%",
      "100%"
    ],
    "correct": 2,
    "answer": "125%",
    "solution": "New salary = 1.5 × 1.5 = 2.25 times\nGain = 125%",
    "exam": "CGL - 10 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 202,
    "question": "In an election between Sunita and Mamata, 85% of voters cast their votes but 2% of votes were invalid. If Sunita got 64,974 votes which is 78% of valid votes, then the total number of voters enrolled in the election was:",
    "options": [
      "1,65,000",
      "1,00,000",
      "1,25,000",
      "1,80,000"
    ],
    "correct": 1,
    "answer": "1,00,000",
    "solution": "Valid votes = 0.85 × 0.98 × N = 0.833N\nSunita = 0.78 × 0.833N = 0.64974N\n0.64974N = 64974, so N = 1,00,000",
    "exam": "CGL - 10 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 203,
    "question": "In an election between two candidates P and Q, P got 78% of the total valid votes. If the total votes of the electorate were 75,60,000, then what was the number of valid votes that Q got if 10% of the voters did not cast their vote and 15% of the votes polled were declared invalid?",
    "options": [
      "12,72,348",
      "1,47,312",
      "1,41,732",
      "1,41,372"
    ],
    "correct": 0,
    "answer": "12,72,348",
    "solution": "Votes polled = 0.9 × 75,60,000 = 68,04,000\nValid = 0.85 × 68,04,000 = 57,83,400\nQ got 22% = 12,72,348",
    "exam": "CGL - 11 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 204,
    "question": "The salary of a worker is first increased by 25%, then it is decreased by 12%. The percentage change in his salary is:",
    "options": [
      "10% decrease",
      "10% increase",
      "13% increase",
      "13% decrease"
    ],
    "correct": 1,
    "answer": "10% increase",
    "solution": "1.25 × 0.88 = 1.10\nSo a 10% increase",
    "exam": "CGL - 11 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 205,
    "question": "A woman spends 2/3 of her income. If her income increases by 18% and the expenditure increases by 24%, then the percentage increase in her savings will be:",
    "options": [
      "3%",
      "6%",
      "4%",
      "5%"
    ],
    "correct": 1,
    "answer": "6%",
    "solution": "Let income = 300, expenditure = 200, savings = 100\nNew income = 354, new expenditure = 248\nNew savings = 106, an increase of 6%",
    "exam": "CGL - 11 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 206,
    "question": "Every month, a man consumes 20 kg of rice and 8 kg of wheat. The price of rice is 20% of the price of wheat, resulting in a total expenditure of ₹300 per month for rice and wheat combined. If the price of wheat is increased by 20%, what percentage reduction in rice consumption is needed to maintain the same expenditure of ₹300? (Given that price of rice and consumption of wheat is constant.)",
    "options": [
      "24%",
      "22%",
      "40%",
      "38%"
    ],
    "correct": 2,
    "answer": "40%",
    "solution": "Let wheat = ₹w/kg, rice = ₹0.2w/kg: 20 × 0.2w + 8w = 12w = 300, so w = 25, rice = ₹5\nNew wheat = ₹30, wheat cost = 8 × 30 = 240\nRice budget = 60, so rice = 12 kg\nReduction = 8/20 = 40%",
    "exam": "CGL - 12 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 207,
    "question": "The proportion of Suresh's spending to saving is 3 : 1. His salary rises by 25%. What percentage of his expenditure will increase if his saving grows by 10%?",
    "options": [
      "40%",
      "20%",
      "10%",
      "30%"
    ],
    "correct": 3,
    "answer": "30%",
    "solution": "Let salary = 100: spending 75, saving 25\nNew salary 125, new saving 27.5\nNew spending = 97.5, an increase of 22.5/75 = 30%",
    "exam": "CGL - 12 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 208,
    "question": "In an election between R and S, R gets 110% of the votes of S and beats S by 770 votes. If there were no invalid votes, then the total number of votes polled is:",
    "options": [
      "16170",
      "17160",
      "17610",
      "16710"
    ],
    "correct": 0,
    "answer": "16170",
    "solution": "R = 1.1S, so R − S = 0.1S = 770 and S = 7700\nR = 8470\nTotal = 7700 + 8470 = 16170",
    "exam": "CGL - 13 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 209,
    "question": "P and Q are two fixed points 10 cm apart, and R is a point on PQ such that PR = 6 cm. By what percentage is the length of QR decreased when the length of PR is increased by 5%?",
    "options": [
      "7%",
      "8.5%",
      "7.5%",
      "8%"
    ],
    "correct": 2,
    "answer": "7.5%",
    "solution": "QR = 10 − 6 = 4 cm\nNew PR = 6 × 1.05 = 6.3 cm, so new QR = 3.7 cm\nDecrease = 0.3 ÷ 4 × 100 = 7.5%",
    "exam": "CGL - 13 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 210,
    "question": "Kalyan spends 80% of his income. His income increases by 15% and his expenditure also increases by 5%. The percentage of increase in his savings is:",
    "options": [
      "20%",
      "50%",
      "55%",
      "40%"
    ],
    "correct": 2,
    "answer": "55%",
    "solution": "Let income = 100: expenditure 80, savings 20\nNew income = 115, new expenditure = 84\nNew savings = 31\nIncrease = 11/20 × 100 = 55%",
    "exam": "CGL - 13 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 211,
    "question": "In a company, all employees are getting equal wages. If the number of employees is increased by 20% and their wages per head are decreased by 18%, what is the percentage decrease in total wages?",
    "options": [
      "1.6%",
      "2.4%",
      "1.4%",
      "1%"
    ],
    "correct": 0,
    "answer": "1.6%",
    "solution": "Total wages factor = 1.2 × 0.82 = 0.984\nDecrease = 1 − 0.984 = 1.6%",
    "exam": "CGL - 17 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 212,
    "question": "Two candidates contested in an election. 80% of the voters cast their votes, out of which 5% of the polled votes were invalid. The winning candidate got 70% of valid votes and won by a majority of 36,480 votes. Find the total number of voters.",
    "options": [
      "1,18,000",
      "1,15,000",
      "1,20,000",
      "1,25,000"
    ],
    "correct": 2,
    "answer": "1,20,000",
    "solution": "Valid votes = 0.95 × 0.8V = 0.76V\nMajority = (70 − 30)% of valid = 0.4 × 0.76V = 0.304V\n0.304V = 36480, so V = 1,20,000",
    "exam": "CGL - 17 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 213,
    "question": "In a bank, 6% interest is given on the deposited amount. The bank then invests the money in the stock market and is able to earn ₹30,000 for every ₹3,00,000. How much money is the bank earning finally if the total amount deposited in the bank is ₹60,00,000?",
    "options": [
      "₹3,00,000",
      "₹2,40,000",
      "₹6,40,000",
      "₹3,60,000"
    ],
    "correct": 1,
    "answer": "₹2,40,000",
    "solution": "Stock market return = 30000/300000 = 10%\nEarned = 10% of 60,00,000 = ₹6,00,000\nInterest paid = 6% of 60,00,000 = ₹3,60,000\nNet earning = ₹2,40,000",
    "exam": "CGL - 17 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 214,
    "question": "Ajay spends 66 2/3% of his income on different household items. If his income increases by 25% and expenditure increases by 20%, then the effect on his savings will be:",
    "options": [
      "35%",
      "49%",
      "28%",
      "61%"
    ],
    "correct": 0,
    "answer": "35%",
    "solution": "Let income = 300: expenditure 200, savings 100\nNew income = 375, new expenditure = 240\nNew savings = 135\nSavings rise by 35%",
    "exam": "CGL - 17 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 215,
    "question": "In a constituency, 45% of the total number of voters are males and the rest are females. If 60% of the males are illiterate and 60% of the females are literate, then by what per cent is the number of illiterate females more than that of literate males? (Rounded off to 2 decimal places)",
    "options": [
      "30.24%",
      "19.11%",
      "27.23%",
      "22.22%"
    ],
    "correct": 3,
    "answer": "22.22%",
    "solution": "Take 100 voters: 45 males, 55 females\nLiterate males = 40% of 45 = 18\nIlliterate females = 40% of 55 = 22\n(22 − 18)/18 × 100 = 22.22%",
    "exam": "CGL - 18 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 216,
    "question": "In an election between two candidates, the one who gets 88% of the votes is elected by a majority of 684 votes. What is the total number of votes polled? (all polled votes are valid)",
    "options": [
      "850",
      "900",
      "800",
      "750"
    ],
    "correct": 1,
    "answer": "900",
    "solution": "Loser gets 12%, so majority = 88% − 12% = 76%\n76% of total = 684\nTotal = 684 ÷ 0.76 = 900",
    "exam": "CGL - 18 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 217,
    "question": "An investor invested ₹2,00,000 in shares. The shares rose by 18% on the first day, fell by 15% on the second day, and then fell by 3% on the third day. What is the net percentage increase or decrease in the value of the investor's shares? (Rounded up to one decimal place)",
    "options": [
      "increase by 2.7%",
      "decrease by 2.7%",
      "decrease by 2.2%",
      "increase by 2.2%"
    ],
    "correct": 1,
    "answer": "decrease by 2.7%",
    "solution": "Multiplier = 1.18 × 0.85 × 0.97\n= 1.003 × 0.97 ≈ 0.9729\nNet change ≈ −2.7%, a decrease",
    "exam": "CGL - 18 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 218,
    "question": "There is constant growth rate (in %) every year in the production of a company as seen in the given table.\nYear | 2018 | 2019 | 2020\nProduction (in units) | 9000 | 10,800 | X\n\nFind the value of 'X' from the data given in the table.",
    "options": [
      "12960",
      "11880",
      "12600",
      "12000"
    ],
    "correct": 0,
    "answer": "12960",
    "solution": "Growth = (10800 − 9000)/9000 = 20%\nX = 10800 × 1.2 = 12960",
    "exam": "CGL - 18 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 219,
    "question": "The cost of tomatoes per kg is increased by 300%. A housewife reduces her consumption of tomatoes by 70%. By what percentage does her expenditure on tomatoes increase or decrease?",
    "options": [
      "Decreases, 30%",
      "Increases, 20%",
      "Decreases, 20%",
      "Increases, 30%"
    ],
    "correct": 1,
    "answer": "Increases, 20%",
    "solution": "New price = 4 × old; new consumption = 0.3 × old\nExpenditure = 4 × 0.3 = 1.2 × old\nIncrease of 20%",
    "exam": "CGL - 19 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 220,
    "question": "The price of an item is increased twice successively. The final price is ₹2,295 and initial price was ₹1,000. The percentage increment the second time was twice the percentage increment the first time. By what percentage was the price increased the second time?",
    "options": [
      "70%",
      "65%",
      "35%",
      "25%"
    ],
    "correct": 0,
    "answer": "70%",
    "solution": "Let first rise be r: (1 + r)(1 + 2r) = 2.295\nTry r = 0.35: 1.35 × 1.70 = 2.295 ✓\nSecond increase = 2 × 35% = 70%",
    "exam": "CGL - 19 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 221,
    "question": "Three candidates X, Y and Z participated in an election. X got 30% more votes than Y, whereas Z got 25% more votes than Y. X also overtook Z by 5000 votes. If 71% of the voters voted and no invalid votes were cast, then what was the total number of voters in the voting list?",
    "options": [
      "5,00,000",
      "4,50,000",
      "3,55,000",
      "4,05,000"
    ],
    "correct": 0,
    "answer": "5,00,000",
    "solution": "Let Y = 100k; X = 130k, Z = 125k\nX − Z = 5k = 5000 → k = 1000\nVotes cast = 355k = 355000 = 71% of voters\nVoters = 355000 ÷ 0.71 = 5,00,000",
    "exam": "CGL - 19 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 222,
    "question": "R targets to score 85% marks in exams. He scores 450 marks and misses the target by 35%. How much increment in percentage should be there in his scored marks to meet the target?",
    "options": [
      "53",
      "45",
      "70",
      "35"
    ],
    "correct": 2,
    "answer": "70",
    "solution": "Missing the target by 35 percentage points means he scored 85% − 35% = 50%.\nMaximum marks = 450 ÷ 0.5 = 900; target = 85% of 900 = 765\nIncrease needed = 765 − 450 = 315\nIncrement % = 315/450 × 100 = 70%",
    "exam": "CGL - 23 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 223,
    "question": "In an election between two candidates, P received 42% of the valid votes and Q won by 45,360 votes. 20% people did not cast their vote. If 10% of the votes cast were found invalid, what is the total number of votes registered in the poll booth?",
    "options": [
      "3,59,000",
      "3,53,790",
      "3,93,750",
      "3,93,600"
    ],
    "correct": 2,
    "answer": "3,93,750",
    "solution": "Let registered votes = N; cast = 0.8N; valid = 0.9 × 0.8N = 0.72N\nQ got 58%, so margin = 16% of valid = 0.1152N\n0.1152N = 45360 → N = 3,93,750",
    "exam": "CGL - 23 Sep 2024 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 224,
    "question": "If an employee's income is ₹72,000, the amount he spends is 40% higher than his savings. Therefore, his savings (in ₹) is:",
    "options": [
      "30000",
      "32000",
      "34000",
      "28000"
    ],
    "correct": 0,
    "answer": "30000",
    "solution": "Savings = S, spending = 1.4S\nS + 1.4S = 72000 → 2.4S = 72000\nS = ₹30,000",
    "exam": "CGL - 23 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 225,
    "question": "In an election between two candidates, 80% of the voters cast their votes, out of which 4% votes were declared invalid. A candidate got 15,360 votes which were 80% of the valid votes. Find the total number of votes.",
    "options": [
      "18,000",
      "23,000",
      "25,000",
      "20,000"
    ],
    "correct": 2,
    "answer": "25,000",
    "solution": "Valid votes = 15360 ÷ 0.8 = 19200\nVotes cast = 19200 ÷ 0.96 = 20000\nTotal voters = 20000 ÷ 0.8 = 25,000",
    "exam": "CGL - 24 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 226,
    "question": "Vipul spends 30% of his monthly income on rent, 60% of the remaining on groceries, and 40% of the remaining on others. If he saves ₹7056 in a month, then how much (in ₹) does he spend on groceries?",
    "options": [
      "18323",
      "17640",
      "22386",
      "15230"
    ],
    "correct": 1,
    "answer": "17640",
    "solution": "Savings = I × 0.7 × 0.4 × 0.6 = 0.168I = 7056\nI = 42000\nGroceries = 0.6 × 0.7 × 42000 = ₹17640",
    "exam": "CGL - 24 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 227,
    "question": "The income of a person is ₹16,500, and his expenditure is ₹12,000. Next year, his income increases by 24% but his expenditure decreases by 10%. The percentage increase (rounded off to the nearest integer) in his savings is:",
    "options": [
      "115%",
      "120%",
      "95%",
      "90%"
    ],
    "correct": 0,
    "answer": "115%",
    "solution": "Old savings = 16500 − 12000 = 4500\nNew income = 20460, new expenditure = 10800\nNew savings = 9660\nIncrease = 5160 ÷ 4500 × 100 ≈ 115%",
    "exam": "CGL - 24 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 228,
    "question": "The ratio of expenditure to savings of a woman is 4 : 1. If her income and expenditure are increased by 20% and 10%, respectively, then find the percentage change in her savings.",
    "options": [
      "50%",
      "40%",
      "60%",
      "30%"
    ],
    "correct": 2,
    "answer": "60%",
    "solution": "Income 5, expenditure 4, savings 1\nNew income 6, new expenditure 4.4\nNew savings 1.6 → change = 60%",
    "exam": "CGL - 25 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 229,
    "question": "The monthly income of Ramesh in year 2021 was ₹18,600 and his monthly expenditure was ₹12,400. In year 2022 his income increased by 15% and his expenditure increased by 8%. Find the percentage increase in his savings.",
    "options": [
      "25%",
      "32%",
      "27%",
      "29%"
    ],
    "correct": 3,
    "answer": "29%",
    "solution": "Old savings = 6200\nNew income = 21390, new expenditure = 13392\nNew savings = 7998\nIncrease = 1798 ÷ 6200 × 100 = 29%",
    "exam": "CGL - 25 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 230,
    "question": "Two successive percentage decrease of 25% each is by what percentage less than two successive percentage increase of 25% each? (Round to two decimal places.)",
    "options": [
      "50%",
      "22.22%",
      "43.75%",
      "56.25%"
    ],
    "correct": 1,
    "answer": "22.22%",
    "solution": "Two 25% decreases: 0.75 × 0.75 = 0.5625, a net change of 43.75%\nTwo 25% increases: 1.25 × 1.25 = 1.5625, a net change of 56.25%\nCompare the sizes of the changes: (56.25 − 43.75) ÷ 56.25 × 100 = 22.22%",
    "exam": "CGL - 26 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 231,
    "question": "Suresh's expenditure and savings are in the ratio of 3 : 1. His income increases by 25%. If his savings increase by 20%, then by how much percentage does his expenditure increase?",
    "options": [
      "26 2/3%",
      "27 2/3%",
      "25 2/3%",
      "28 2/3%"
    ],
    "correct": 0,
    "answer": "26 2/3%",
    "solution": "Let expenditure = 3, savings = 1, income = 4\nNew income = 5, new savings = 1.2, new expenditure = 3.8\nIncrease = 0.8/3 × 100 = 26 2/3%",
    "exam": "CGL - 26 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 232,
    "question": "Ram's income is 2.5% more than Shyam's income. By what percentage is Shyam's income less than Ram's income?",
    "options": [
      "4.43%",
      "1.43%",
      "3.43%",
      "2.43%"
    ],
    "correct": 3,
    "answer": "2.43%",
    "solution": "Let Shyam = 100, then Ram = 102.5\nShyam is less by 2.5/102.5 × 100 = 2.439%\nSo about 2.43%",
    "exam": "CGL - 26 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 233,
    "question": "In an election between two candidates, y% of the voters did not vote. 10% of the votes cast were declared invalid, while all the valid votes were cast in favour of either of the two candidates. The candidate who got 59.375% of the valid votes cast was declared elected by 2484 votes. If the number of people eligible to vote in that election was 16,000, what is the value of y?",
    "options": [
      "8",
      "8.4",
      "7.5",
      "7.2"
    ],
    "correct": 0,
    "answer": "8",
    "solution": "Let votes cast = V; valid = 0.9V\nMargin = (59.375 − 40.625)% = 18.75% of 0.9V = 0.16875V\n0.16875V = 2484 → V = 14,720\ny = (16000 − 14720) ÷ 16000 × 100 = 8",
    "exam": "CGL - 9 Sep 2024 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 234,
    "question": "A person earns ₹16,000 per month and spends 80% of his income and saves the remaining amount. If his income increases by 20% and expenditure by 10%, find the percentage of increase in his savings.",
    "options": [
      "90%",
      "120%",
      "140%",
      "60%"
    ],
    "correct": 3,
    "answer": "60%",
    "solution": "Expenditure = 12,800, savings = 3,200\nNew income = 19,200, new expenditure = 14,080\nNew savings = 5,120, increase = 1,920\n1920 ÷ 3200 × 100 = 60%",
    "exam": "CGL - 9 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 235,
    "question": "A number is first increased by 12% and then increased by 23%. The number, so obtained, is now decreased by 34%. What is the net increase or decrease percent in the original number (nearest to an integer)?",
    "options": [
      "9% increase",
      "10% decrease",
      "9% decrease",
      "10% increase"
    ],
    "correct": 2,
    "answer": "9% decrease",
    "solution": "Multiply the factors: 1.12 × 1.23 × 0.66\n= 1.3776 × 0.66 = 0.9092\nNet change ≈ −9%, so a 9% decrease",
    "exam": "CGL - 9 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 236,
    "question": "The population of a place increased to 50,000 from 2016 to 2018 at the rate of 6% per annum, and continued the same trend for the next 3 years. If A is the population in 2016 and B is the population in 2020, both are approximated to the next possible integers, then the value of B − A is:",
    "options": [
      "11680",
      "13220",
      "16270",
      "12850"
    ],
    "correct": 0,
    "answer": "11680",
    "solution": "A = 50000 ÷ 1.06² = 50000 ÷ 1.1236 ≈ 44500\nB = 50000 × 1.06² = 56180\nB − A = 56180 − 44500 = 11680",
    "exam": "CGL Tier II - 18 Jan 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 237,
    "question": "By how much is 60% of 75 greater than 1/5 of 25?",
    "options": [
      "37",
      "34",
      "40",
      "38"
    ],
    "correct": 2,
    "answer": "40",
    "solution": "60% of 75 = 45\n1/5 of 25 = 5\nDifference = 45 − 5 = 40",
    "exam": "CGL Tier II - 18 Jan 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 238,
    "question": "Two years ago, the population of a town was 9487500. Due to migration to big cities, it decreases every year at the rate of 8%. The present population of the town is:",
    "options": [
      "8070120",
      "8030220",
      "9060110",
      "7060320"
    ],
    "correct": 1,
    "answer": "8030220",
    "solution": "Present = 9487500 × 0.92 × 0.92\n= 9487500 × 0.8464 = 8030220",
    "exam": "CGL Tier II - 20 Jan 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 239,
    "question": "Amit gets 6% increase in his sale amount in the first year and 20% in the second year, with that his present sale is ₹254400, what was his sale (in ₹) two years ago?",
    "options": [
      "240000",
      "180000",
      "200000",
      "212000"
    ],
    "correct": 2,
    "answer": "200000",
    "solution": "x × 1.06 × 1.20 = 254400\nx = 254400 ÷ 1.272 = ₹200000",
    "exam": "CGL Tier II - 20 Jan 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 240,
    "question": "In an election between two candidates, A gets 63% of the total valid votes. The total votes cast were 8,750. If 20% of the total votes were declared invalid, what is the number of valid votes received by the other candidate B?",
    "options": [
      "3,560",
      "4,410",
      "6,450",
      "2,590"
    ],
    "correct": 3,
    "answer": "2,590",
    "solution": "Valid votes = 80% of 8750 = 7000\nB gets 100% − 63% = 37% of valid votes\n37% of 7000 = 2590",
    "exam": "CHSL - 10 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 241,
    "question": "Ram spends 30% of his salary on food, 10% on house rent, 7% on entertainment and 6% on transport. If his savings at the end of a month are ₹1,880, calculate his monthly salary.",
    "options": [
      "₹5,500",
      "₹4,500",
      "₹4,000",
      "₹5,000"
    ],
    "correct": 2,
    "answer": "₹4,000",
    "solution": "Total spent = 30 + 10 + 7 + 6 = 53%\nSavings = 47% of salary = ₹1880\nSalary = 1880 ÷ 0.47 = ₹4,000",
    "exam": "CHSL - 10 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 242,
    "question": "There were three candidates in an election. The first candidate got 40% of the votes and the second candidate got 35% of the votes. If the total votes in the election were 50,000, find the number of votes received by the third candidate.",
    "options": [
      "12000",
      "1250",
      "13,500",
      "12500"
    ],
    "correct": 3,
    "answer": "12500",
    "solution": "Third candidate's share = 100% − 40% − 35% = 25%\n25% of 50000 = 12500",
    "exam": "CHSL - 10 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 243,
    "question": "After a 9% increase in salary, a person received ₹6,300. What was his salary before the increase (consider only the integer value)?",
    "options": [
      "₹5,000",
      "₹5,779",
      "₹3,879",
      "₹4,000"
    ],
    "correct": 1,
    "answer": "₹5,779",
    "solution": "Old salary × 1.09 = 6300\nOld salary = 6300 ÷ 1.09 ≈ 5779.8\nInteger value = ₹5,779",
    "exam": "CHSL - 10 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 244,
    "question": "When 12 is subtracted from a number, the number reduces to 40% of itself. Find two-fifth of that number.",
    "options": [
      "50",
      "8",
      "12",
      "20"
    ],
    "correct": 1,
    "answer": "8",
    "solution": "x − 12 = 0.4x → 0.6x = 12 → x = 20\n2/5 of 20 = 8",
    "exam": "CHSL - 10 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 245,
    "question": "In an election, a candidate gets 40% of the votes but is defeated by the other candidate by a majority of only 298 votes. Find the total number of votes polled.",
    "options": [
      "1,470",
      "1,270",
      "1,290",
      "1,490"
    ],
    "correct": 3,
    "answer": "1,490",
    "solution": "Other candidate gets 60%, so the margin is 60% − 40% = 20%.\n20% of total = 298\nTotal = 298 × 5 = 1,490",
    "exam": "CHSL - 10 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 246,
    "question": "The production of a factory falls by 25% due to a shortage of workers. By what percentage must the working hours be increased to restore the original production?",
    "options": [
      "43 6/7%",
      "25%",
      "33 1/3%",
      "50%"
    ],
    "correct": 2,
    "answer": "33 1/3%",
    "solution": "Output falls to 3/4 of the original.\nTo get back to 1, hours must be multiplied by 4/3.\nIncrease = 1/3 = 33 1/3%",
    "exam": "CHSL - 10 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 247,
    "question": "Two numbers are respectively 61% and 35% less than a third number. What percentage is the first number of the second number?",
    "options": [
      "48%",
      "30%",
      "24%",
      "60%"
    ],
    "correct": 3,
    "answer": "60%",
    "solution": "Let the third number be 100.\nFirst = 39, second = 65\n39/65 × 100 = 60%",
    "exam": "CHSL - 10 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 248,
    "question": "In an election between two candidates, 15% of the votes were invalid and one candidate got 52% of the total valid votes. If the total number of votes was 8000, how many valid votes did the other candidate get?",
    "options": [
      "3536",
      "3840",
      "6800",
      "3264"
    ],
    "correct": 3,
    "answer": "3264",
    "solution": "Valid votes = 85% of 8000 = 6800\nOther candidate = 48% of 6800 = 3264",
    "exam": "CHSL - 10 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 249,
    "question": "In an election between two candidates, Anant and Arvind, Anant got 55% of the total valid votes and 20% of the votes were invalid. If the total number of votes was 30,000, find the number of valid votes Arvind got.",
    "options": [
      "10800",
      "1080",
      "13200",
      "24000"
    ],
    "correct": 0,
    "answer": "10800",
    "solution": "Valid votes = 80% of 30000 = 24000\nArvind = 45% of 24000 = 10800",
    "exam": "CHSL - 10 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 250,
    "question": "The population of a village was 4,00,000. It increased by 20% in the first year and by 30% in the second year. After two years its population will be ______.",
    "options": [
      "5,40,000",
      "5,20,000",
      "6,25,000",
      "6,24,000"
    ],
    "correct": 3,
    "answer": "6,24,000",
    "solution": "Population = 400000 × 1.2 × 1.3\n= 480000 × 1.3\n= 6,24,000",
    "exam": "CHSL - 11 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 251,
    "question": "Increasing a number by 20% gives 240. Find the number.",
    "options": [
      "240",
      "280",
      "200",
      "250"
    ],
    "correct": 2,
    "answer": "200",
    "solution": "1.2 × number = 240\nNumber = 240 ÷ 1.2 = 200",
    "exam": "CHSL - 11 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 252,
    "question": "In an election there were only two candidates. One candidate got 44% of the votes and lost to the other by 1440 votes. If there were no invalid votes, find the total number of votes cast.",
    "options": [
      "12000",
      "15000",
      "14000",
      "13000"
    ],
    "correct": 0,
    "answer": "12000",
    "solution": "Winner got 56%; margin = 56% − 44% = 12%\n12% of total = 1440\nTotal = 12000",
    "exam": "CHSL - 11 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 253,
    "question": "Shyam's income is 20% less than Ram's income. In percentage terms, how much more is Ram's income than Shyam's income?",
    "options": [
      "80%",
      "25%",
      "20%",
      "30%"
    ],
    "correct": 1,
    "answer": "25%",
    "solution": "Let Ram = 100, then Shyam = 80.\nRam is more by 20/80 × 100 = 25%",
    "exam": "CHSL - 11 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 254,
    "question": "In an election between two candidates, 30% of the voters did not cast their votes and 200 votes were declared invalid. The winner got 65% of the valid votes. If he won by 1200 votes, find the total number of votes.",
    "options": [
      "7000",
      "9000",
      "6000",
      "8000"
    ],
    "correct": 2,
    "answer": "6000",
    "solution": "Margin = 65% − 35% = 30% of valid votes = 1200 → valid = 4000\nVotes cast = 4000 + 200 = 4200 = 70% of total\nTotal = 6000",
    "exam": "CHSL - 11 Jul 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 255,
    "question": "Shantanu's income decreased from ₹42,800 to ₹37,236. Find the percentage decrease in his income.",
    "options": [
      "13%",
      "14%",
      "11%",
      "12%"
    ],
    "correct": 0,
    "answer": "13%",
    "solution": "Decrease = 42800 − 37236 = ₹5564\n5564/42800 × 100 = 13%",
    "exam": "CHSL - 11 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 256,
    "question": "The price of a product increases by 10% in the first year and by 20% in the second year. What is the total percentage increase in the price over the two years?",
    "options": [
      "28%",
      "32%",
      "30%",
      "36%"
    ],
    "correct": 1,
    "answer": "32%",
    "solution": "Multiplier = 1.10 × 1.20 = 1.32\nTotal increase = 32%",
    "exam": "CHSL - 11 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 257,
    "question": "An election is held between two candidates. The winning candidate gets 54% of the valid votes and wins by 88 votes. If 58 votes are declared invalid, find the total number of votes cast in the election.",
    "options": [
      "2000",
      "1850",
      "1158",
      "1156"
    ],
    "correct": 2,
    "answer": "1158",
    "solution": "Winning margin = 54% − 46% = 8% of valid votes\n8% of valid votes = 88, so valid votes = 1100\nTotal votes = 1100 + 58 = 1158",
    "exam": "CHSL - 11 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 258,
    "question": "Due to an economic crisis, the salary of employees in a factory is reduced by 20%. To bring their salary back to the original amount, by how much should it be increased?",
    "options": [
      "12.5%",
      "20%",
      "25%",
      "40%"
    ],
    "correct": 2,
    "answer": "25%",
    "solution": "Let salary = 100; after 20% cut it becomes 80\nIncrease needed = 20 on 80\n= 20/80 × 100 = 25%",
    "exam": "CHSL - 11 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 259,
    "question": "If 10% of 24% of x is 240, then x = ?",
    "options": [
      "1000",
      "100",
      "100000",
      "10000"
    ],
    "correct": 3,
    "answer": "10000",
    "solution": "0.10 × 0.24 × x = 240\n0.024x = 240\nx = 10000",
    "exam": "CHSL - 11 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 260,
    "question": "If the price of an item increases by 36%, by what percentage (rounded to 1 decimal place) must its consumption be reduced so that the expenditure on the item remains the same?",
    "options": [
      "32%",
      "29.5%",
      "26.5%",
      "36%"
    ],
    "correct": 2,
    "answer": "26.5%",
    "solution": "Required reduction = 36/(100 + 36) × 100\n= 36/136 × 100 ≈ 26.5%",
    "exam": "CHSL - 11 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 261,
    "question": "Mahesh's annual salary increased from ₹2,00,000 to ₹2,40,000. Find the percentage increase in salary.",
    "options": [
      "18%",
      "22%",
      "24%",
      "20%"
    ],
    "correct": 3,
    "answer": "20%",
    "solution": "Increase = 2,40,000 − 2,00,000 = ₹40,000\nPercentage = 40,000/2,00,000 × 100 = 20%",
    "exam": "CHSL - 2 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 262,
    "question": "The population of a village increased by 5% during the first year and decreased by 5% during the second year. At the end of the second year its population was 47,880. What was the population at the beginning of the first year?",
    "options": [
      "45000",
      "43500",
      "53000",
      "48000"
    ],
    "correct": 3,
    "answer": "48000",
    "solution": "P × 1.05 × 0.95 = 47,880\nP × 0.9975 = 47,880\nP = 48,000",
    "exam": "CHSL - 2 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 263,
    "question": "In a group of 250 people, 40% are men and 60% are women. If 30 more women join the group, what will be the percentage of women in the new group? (correct to 2 decimal places)",
    "options": [
      "62.58%",
      "72.25%",
      "64.29%",
      "90.25%"
    ],
    "correct": 2,
    "answer": "64.29%",
    "solution": "Women = 60% of 250 = 150; after joining = 180\nNew total = 280\nPercentage = 180/280 × 100 = 64.29%",
    "exam": "CHSL - 2 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 264,
    "question": "If the side of a square is increased by 5%, then by what percentage will its area increase?",
    "options": [
      "11%",
      "10.25%",
      "10.5%",
      "10%"
    ],
    "correct": 1,
    "answer": "10.25%",
    "solution": "Net change = 5 + 5 + (5 × 5)/100\n= 10.25%",
    "exam": "CHSL - 2 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 265,
    "question": "When a number is increased by 8, it becomes 120% of itself. Find the number.",
    "options": [
      "60",
      "30",
      "40",
      "50"
    ],
    "correct": 2,
    "answer": "40",
    "solution": "x + 8 = 1.2x\n0.2x = 8\nx = 40",
    "exam": "CHSL - 2 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 266,
    "question": "Out of a software engineer's salary, 15% is spent on house rent, 25% of the remainder on household items, 25% of the remainder as income tax, and 15% of the remainder on clothes. He is then left with ₹10,404. Find his total salary.",
    "options": [
      "₹23,600",
      "₹22,600",
      "₹24,600",
      "₹25,600"
    ],
    "correct": 3,
    "answer": "₹25,600",
    "solution": "Amount left = S × 0.85 × 0.75 × 0.75 × 0.85\n= 0.40640625 S\n0.40640625 S = 10,404\nS = ₹25,600",
    "exam": "CHSL - 2 Jul 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 267,
    "question": "Which number, when added to 20% of 460, makes the sum equal to 70% of 920?",
    "options": [
      "926",
      "762",
      "335",
      "552"
    ],
    "correct": 3,
    "answer": "552",
    "solution": "20% of 460 = 92\n70% of 920 = 644\nNumber = 644 − 92 = 552",
    "exam": "CHSL - 2 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 268,
    "question": "The price of an item is first increased by 40% and then, due to a fall in sales, decreased by 45%. Find the overall percentage change in the final price of the item.",
    "options": [
      "−23%",
      "−13%",
      "23%",
      "13%"
    ],
    "correct": 0,
    "answer": "−23%",
    "solution": "Net change = 40 − 45 + (40 × −45)/100\n= −5 − 18 = −23%",
    "exam": "CHSL - 2 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 269,
    "question": "If the price of an item increases successively by 15% and 10%, what is the equivalent single percentage increase?",
    "options": [
      "23.5%",
      "12.5%",
      "26.5%",
      "25%"
    ],
    "correct": 2,
    "answer": "26.5%",
    "solution": "Equivalent = 15 + 10 + (15 × 10)/100\n= 25 + 1.5 = 26.5%",
    "exam": "CHSL - 2 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 270,
    "question": "In an election between two candidates, the candidate getting 78% of the votes is elected by a majority of 448 votes. Find the total number of votes cast.",
    "options": [
      "850",
      "750",
      "800",
      "700"
    ],
    "correct": 2,
    "answer": "800",
    "solution": "Majority = 78% − 22% = 56% of votes\n56% = 448\nTotal = 448 × 100/56 = 800",
    "exam": "CHSL - 3 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 271,
    "question": "In an election between two candidates, the losing candidate got 42% of the valid votes cast and lost by 2545800 votes. If 365500 votes were declared invalid and 30% of the people did not cast their votes, what was the approximate number of voters (in millions) who did not vote?",
    "options": [
      "6",
      "7",
      "5",
      "8"
    ],
    "correct": 1,
    "answer": "7",
    "solution": "Margin = 58% − 42% = 16% of valid votes = 2545800\nValid votes = 15911250; votes cast = 15911250 + 365500 = 16276750\nVotes cast = 70% of voters, so voters = 23252500\nNon-voters = 30% = 6975750 ≈ 7 million",
    "exam": "CHSL - 3 Jul 2024 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 272,
    "question": "Ritvik's monthly income decreased from ₹12,800 to ₹11,712. Find the percentage decrease in his income.",
    "options": [
      "9.25%",
      "6.25%",
      "8.5%",
      "7.7%"
    ],
    "correct": 2,
    "answer": "8.5%",
    "solution": "Decrease = 12,800 − 11,712 = ₹1,088\nPercentage = 1088/12800 × 100 = 8.5%",
    "exam": "CHSL - 3 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 273,
    "question": "2/5 is subtracted from the fraction 3/5. The resulting fraction is then increased by 20%. Find the percentage decrease/increase with respect to the original fraction.",
    "options": [
      "Increase, 60%",
      "Increase, 50%",
      "Decrease, 60%",
      "Decrease, 50%"
    ],
    "correct": 2,
    "answer": "Decrease, 60%",
    "solution": "3/5 − 2/5 = 1/5\n1/5 × 1.2 = 6/25\nChange = 3/5 − 6/25 = 9/25, a decrease\n(9/25) ÷ (3/5) × 100 = 60% decrease",
    "exam": "CHSL - 3 Jul 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 274,
    "question": "Raman spends 75% of his income. His income increases by 25% and he increases his expenditure by 10%. By what percentage has his saving increased?",
    "options": [
      "50%",
      "70%",
      "60%",
      "40%"
    ],
    "correct": 1,
    "answer": "70%",
    "solution": "Let income = 100: expenditure 75, saving 25\nNew income 125, new expenditure 82.5, new saving 42.5\nIncrease = 17.5/25 × 100 = 70%",
    "exam": "CHSL - 3 Jul 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 275,
    "question": "If P's income is 40% less than Q's income, then by what percentage is the combined income of P and Q more than P's income?",
    "options": [
      "164 1/3%",
      "166 2/3%",
      "166 1/3%",
      "164 2/3%"
    ],
    "correct": 1,
    "answer": "166 2/3%",
    "solution": "Let Q = 100, then P = 60\nP + Q = 160, which is 100 more than P\n100/60 × 100 = 166 2/3%",
    "exam": "CHSL - 3 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 276,
    "question": "12.75% is equivalent to _________.",
    "options": [
      "51/400",
      "17/200",
      "37/400",
      "41/400"
    ],
    "correct": 0,
    "answer": "51/400",
    "solution": "12.75% = 12.75/100 = 1275/10000\nDivide by 25: 51/400",
    "exam": "CHSL - 3 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 277,
    "question": "In an election between two candidates, 10% of the registered voters did not cast their votes. The winning candidate got 60% of the total votes cast and defeated the other candidate by 1242 votes. Find the total number of registered voters.",
    "options": [
      "8640",
      "6900",
      "6200",
      "9600"
    ],
    "correct": 1,
    "answer": "6900",
    "solution": "Let registered voters = V; votes cast = 0.9V\nMargin = (60% − 40%) of 0.9V = 0.18V\n0.18V = 1242 → V = 6900",
    "exam": "CHSL - 3 Jul 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 278,
    "question": "In an election between two candidates, one got 60% of the total valid votes and 15% of the votes were invalid. If the total number of votes was 8400, how many valid votes did the other candidate get?",
    "options": [
      "2856",
      "2998",
      "3213",
      "3117"
    ],
    "correct": 0,
    "answer": "2856",
    "solution": "Valid votes = 85% of 8400 = 7140\nOther candidate = 40% of 7140 = 2856",
    "exam": "CHSL - 3 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 279,
    "question": "Rakesh owns a rectangular field. Due to the construction of an expressway near his field, the length and breadth of his field are reduced by 30% and 10% respectively. By what percentage has the area of his field decreased?",
    "options": [
      "37%",
      "40%",
      "35%",
      "33%"
    ],
    "correct": 0,
    "answer": "37%",
    "solution": "New area = 0.7 × 0.9 = 0.63 of the old area\nDecrease = 37%",
    "exam": "CHSL - 3 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 280,
    "question": "In a state election between two parties, 83% of the voters cast their votes, out of which 4% of the votes were declared invalid. Party A got 156611 votes, which was 83% of the total valid votes. Find the total number of votes enrolled in that election. (Consider only the integer part)",
    "options": [
      "2,58,233",
      "2,34,888",
      "2,36,807",
      "23,46,807"
    ],
    "correct": 2,
    "answer": "2,36,807",
    "solution": "Let enrolled votes = N\nValid votes = N × 0.83 × 0.96\n0.83 × (0.83 × 0.96 × N) = 156611\nN = 156611 ÷ (0.83 × 0.83 × 0.96) ≈ 236807",
    "exam": "CHSL - 4 Jul 2024 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 281,
    "question": "A person spends 10% of his income on groceries, 10% on medicines, 20% on children's education and 15% on house rent, and he saves the remaining amount. If his monthly income is ₹30,000, find his savings.",
    "options": [
      "₹13,500",
      "₹16,500",
      "₹12,500",
      "₹15,500"
    ],
    "correct": 0,
    "answer": "₹13,500",
    "solution": "Spent = 10 + 10 + 20 + 15 = 55%\nSaved = 45% of 30000 = ₹13,500",
    "exam": "CHSL - 4 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 282,
    "question": "Last year, Ranjan's monthly salary was ₹34,500 and this year his monthly salary is ₹38,640. By what percentage has Ranjan's monthly salary increased this year compared to last year?",
    "options": [
      "15%",
      "12%",
      "20%",
      "13%"
    ],
    "correct": 1,
    "answer": "12%",
    "solution": "Increase = 38640 − 34500 = 4140\n4140/34500 × 100 = 12%",
    "exam": "CHSL - 4 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 283,
    "question": "Rahul spends 70% of his income. His income increased by 15% and his expenditure increased by 7.5%. What is the percentage increase in his savings?",
    "options": [
      "25.5%",
      "50%",
      "32.5%",
      "30.5%"
    ],
    "correct": 2,
    "answer": "32.5%",
    "solution": "Income 100: expenditure 70, saving 30\nNew income 115, new expenditure 75.25, new saving 39.75\nIncrease = 9.75/30 × 100 = 32.5%",
    "exam": "CHSL - 4 Jul 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 284,
    "question": "The price of rice is increased by 25% but its consumption is reduced by 30%. Find the percentage increase or decrease in the expenditure.",
    "options": [
      "13 1/3% increase",
      "12 1/2% decrease",
      "12 1/2% increase",
      "13 1/3% decrease"
    ],
    "correct": 1,
    "answer": "12 1/2% decrease",
    "solution": "Expenditure = price × consumption\n1.25 × 0.70 = 0.875\nExpenditure falls by 12.5% = 12 1/2% decrease",
    "exam": "CHSL - 4 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 285,
    "question": "Express the following in decimal form respectively.\n20%, 0.5%, 0.03%",
    "options": [
      "0.02, 0.005, 0.003",
      "0.02, 0.005, 0.0003",
      "0.2, 0.0005, 0.0003",
      "0.2, 0.005, 0.0003"
    ],
    "correct": 3,
    "answer": "0.2, 0.005, 0.0003",
    "solution": "Divide each by 100\n20% = 0.2, 0.5% = 0.005, 0.03% = 0.0003",
    "exam": "CHSL - 4 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 286,
    "question": "The price of pulses has increased by 45%. By what percentage (rounded off to the nearest integer) should the increased price of pulses be reduced so that the price of pulses remains unchanged?",
    "options": [
      "31",
      "45",
      "41",
      "35"
    ],
    "correct": 0,
    "answer": "31",
    "solution": "Let price = 100, new price = 145\nRequired reduction = 45/145 × 100 ≈ 31.03%\nNearest integer = 31",
    "exam": "CHSL - 4 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 287,
    "question": "Last year, Geeta's monthly salary was ₹12,000 and Sita's monthly salary was ₹10,000. This year, Geeta's monthly salary is ₹14,400, while Sita's monthly salary is ₹12,500. If the percentage increase in Sita's monthly salary this year compared to last year is represented by x%, and the percentage increase in Geeta's monthly salary this year compared to last year is represented by y%, then what is the value of ((x − y)/y × 100)%?",
    "options": [
      "24",
      "25",
      "22",
      "20"
    ],
    "correct": 1,
    "answer": "25",
    "solution": "x = 2500/10000 × 100 = 25\ny = 2400/12000 × 100 = 20\n(x − y)/y × 100 = 5/20 × 100 = 25",
    "exam": "CHSL - 4 Jul 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 288,
    "question": "Ramu spends 72% of his income. His income increases by 12%, and he increases his expenditure by 5%. If Ramu earlier saved ₹y and after the increase he now saves ₹x, then what is the value of ((x − y)/y × 100)%?",
    "options": [
      "27%",
      "30%",
      "25%",
      "22%"
    ],
    "correct": 1,
    "answer": "30%",
    "solution": "Let income = 100, expenditure = 72, saving y = 28\nNew income = 112, new expenditure = 75.6, saving x = 36.4\n(x − y)/y × 100 = 8.4/28 × 100 = 30%",
    "exam": "CHSL - 4 Jul 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 289,
    "question": "If Neha's income is 5% more than Monika's income, then by what percentage is Monika's income less than Neha's income?",
    "options": [
      "4 16/21 %",
      "4 13/21 %",
      "4 11/21 %",
      "4 5/21 %"
    ],
    "correct": 0,
    "answer": "4 16/21 %",
    "solution": "Monika = 100, Neha = 105\nRequired % = 5/105 × 100 = 100/21\n= 4 16/21 %",
    "exam": "CHSL - 4 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 290,
    "question": "If the price of tea increases by 40%, then by what percentage should the consumption of tea be reduced so that there is no increase in expenditure?",
    "options": [
      "28 4/7 %",
      "31 3/5 %",
      "35 9/2 %",
      "15 2/9 %"
    ],
    "correct": 0,
    "answer": "28 4/7 %",
    "solution": "Reduction = 40/140 × 100\n= 200/7 = 28 4/7 %",
    "exam": "CHSL - 4 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 291,
    "question": "The difference between 31% and 26% of the votes received by the same party at different places is 2350. What is 7% of these votes?",
    "options": [
      "3090",
      "2270",
      "3290",
      "4090"
    ],
    "correct": 2,
    "answer": "3290",
    "solution": "5% of votes = 2350, so 1% = 470\n7% = 7 × 470 = 3290",
    "exam": "CHSL - 5 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 292,
    "question": "Due to migration to a big city for better job opportunities, the population of a town first decreased by 16%. The next year, the population of the town increased by 21% as better job opportunities became available there. What is the net percentage change in the population (correct to 2 decimal places)?",
    "options": [
      "2.54% decrease",
      "1.64% decrease",
      "1.64% increase",
      "2.54% increase"
    ],
    "correct": 2,
    "answer": "1.64% increase",
    "solution": "Net factor = 0.84 × 1.21 = 1.0164\nSo population increased by 1.64%",
    "exam": "CHSL - 5 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 293,
    "question": "In December 2020, Jitvik's monthly salary was ₹24,800. Every year his salary increases by 5% from the month of January. What was his salary (in ₹) in the month of February 2022?",
    "options": [
      "27486",
      "26485",
      "27180",
      "27342"
    ],
    "correct": 3,
    "answer": "27342",
    "solution": "January 2021: 24800 × 1.05 = 26040\nJanuary 2022: 26040 × 1.05 = 27342\nFebruary 2022 salary = ₹27,342",
    "exam": "CHSL - 5 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 294,
    "question": "In an election between two candidates, one candidate gets 72% of the total votes cast. If the total votes are 1000, then by how many votes does the winner win the election?",
    "options": [
      "250",
      "720",
      "440",
      "360"
    ],
    "correct": 2,
    "answer": "440",
    "solution": "Winner = 72%, loser = 28%\nMargin = 44% of 1000 = 440 votes",
    "exam": "CHSL - 5 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 295,
    "question": "Raju spends 80% of his income. His income increased by 20%, while his expenditure increased by 10%. What is the percentage increase in his savings?",
    "options": [
      "48%",
      "60%",
      "40%",
      "30%"
    ],
    "correct": 1,
    "answer": "60%",
    "solution": "Income 100, expenditure 80, saving 20\nNew income 120, new expenditure 88, saving 32\nIncrease = 12/20 × 100 = 60%",
    "exam": "CHSL - 5 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 296,
    "question": "A number is first increased by 44% and then decreased by 30%. What is the net percentage change in the original number (rounded off to the nearest integer)?",
    "options": [
      "4% increase",
      "1% decrease",
      "4% decrease",
      "1% increase"
    ],
    "correct": 3,
    "answer": "1% increase",
    "solution": "Net factor = 1.44 × 0.70 = 1.008\nIncrease of 0.8% ≈ 1% increase",
    "exam": "CHSL - 5 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 297,
    "question": "A fraction 4/5 is changed to 5/6. What is the percentage change in the fraction?",
    "options": [
      "4.37%",
      "4.73%",
      "4.71%",
      "4.17%"
    ],
    "correct": 3,
    "answer": "4.17%",
    "solution": "Change = 5/6 − 4/5 = 1/30\n% change = (1/30) ÷ (4/5) × 100 = 5/120 × 100\n≈ 4.17%",
    "exam": "CHSL - 5 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 298,
    "question": "R gives 3/8 of the toffees he has to S. If R now has k% of the toffees that S has, find the value of k.",
    "options": [
      "200/3",
      "200",
      "140",
      "500/3"
    ],
    "correct": 3,
    "answer": "500/3",
    "solution": "Let R have 8 toffees (S has none at first)\nS gets 3, R keeps 5\nk = 5/3 × 100 = 500/3",
    "exam": "CHSL - 5 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 299,
    "question": "In an assembly election, a candidate got 60% of the total valid votes. 3% of the total votes were declared invalid. If the total number of voters is 2,40,000, find the number of valid votes polled in favour of the candidate.",
    "options": [
      "139860",
      "139680",
      "193680",
      "139608"
    ],
    "correct": 1,
    "answer": "139680",
    "solution": "Valid votes = 97% of 240000 = 232800\nCandidate's votes = 60% of 232800 = 139680",
    "exam": "CHSL - 5 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 300,
    "question": "The price of a motorcycle was $750 last year. This year the price increased by 20%. What is the price of the motorcycle this year?",
    "options": [
      "$900",
      "$790",
      "$600",
      "$750"
    ],
    "correct": 0,
    "answer": "$900",
    "solution": "New price = 750 × 120/100\n= $900",
    "exam": "CHSL - 5 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 301,
    "question": "A man spends 60% of his salary on family expenses, 10% on medical expenses, 5% on charity, and saves the remaining amount. If the amount saved is ₹4,000, find his monthly salary.",
    "options": [
      "₹14,000",
      "₹16,000",
      "₹15,000",
      "₹12,000"
    ],
    "correct": 1,
    "answer": "₹16,000",
    "solution": "Savings = 100% − (60 + 10 + 5)% = 25%\n25% of salary = 4000 → salary = ₹16,000",
    "exam": "CHSL - 5 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 302,
    "question": "If the price of rice decreases by 24%, Alok is able to buy 10 kg more rice for ₹2,500. What is the reduced rate of rice per kg?",
    "options": [
      "₹25",
      "₹50",
      "₹75",
      "₹60"
    ],
    "correct": 3,
    "answer": "₹60",
    "solution": "Saving = 24% of 2500 = ₹600\nThis ₹600 buys the extra 10 kg at the reduced rate\nReduced rate = 600 ÷ 10 = ₹60 per kg",
    "exam": "CHSL - 8 Jul 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 303,
    "question": "The value of a car decreases by 15% and 20% respectively in two consecutive years. By what percentage did the value of the car decrease after two years?",
    "options": [
      "15%",
      "32%",
      "46%",
      "25%"
    ],
    "correct": 1,
    "answer": "32%",
    "solution": "Value factor = 0.85 × 0.80 = 0.68\nDecrease = 100% − 68% = 32%",
    "exam": "CHSL - 8 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 304,
    "question": "A time interval of 2 hours 25 minutes was mistakenly calculated as 2 hours 30.5 minutes. Find the error percentage.",
    "options": [
      "2 21/29 %",
      "3 23/29 %",
      "3 19/29 %",
      "2 27/29 %"
    ],
    "correct": 1,
    "answer": "3 23/29 %",
    "solution": "Actual = 145 minutes; error = 5.5 minutes\nError % = 5.5 ÷ 145 × 100 = 110/29\n= 3 23/29 %",
    "exam": "CHSL - 8 Jul 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 305,
    "question": "Pranav gave 30% of the money he had to his wife, and 86% of the rest to his two sons. Half of the remaining amount was spent on other things and the remaining ₹98,000 was deposited in the bank. How much money did he have initially?",
    "options": [
      "₹30,00,000",
      "₹10,00,000",
      "₹20,00,000",
      "₹40,00,000"
    ],
    "correct": 2,
    "answer": "₹20,00,000",
    "solution": "Remaining fraction = 0.70 × 0.14 × 0.5 = 0.049\n0.049x = 98000\nx = ₹20,00,000",
    "exam": "CHSL - 8 Jul 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 306,
    "question": "Suresh studies the pattern of daily sales of a shop. He finds that sales on Monday were 10% less than sales on Sunday. Sales on Tuesday increased by 10% compared to Monday. If the sales on Tuesday were ₹1,485, what were the sales on Sunday?",
    "options": [
      "₹1,475",
      "₹1,485",
      "₹1,500",
      "₹1,495"
    ],
    "correct": 2,
    "answer": "₹1,500",
    "solution": "Tuesday = Sunday × 0.9 × 1.1 = 0.99 × Sunday\nSunday = 1485 ÷ 0.99 = ₹1,500",
    "exam": "CHSL - 8 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 307,
    "question": "A's income is 125% of B's income, while B's savings are 120% of A's savings. If B's expenditure is 75% of A's expenditure, what are B's savings as a percentage of his expenditure?",
    "options": [
      "16 2/3 %",
      "20%",
      "18 3/4 %",
      "22 1/2 %"
    ],
    "correct": 1,
    "answer": "20%",
    "solution": "Let B's income = 100, A's income = 125, A's expenditure = e\nB's savings: 100 − 0.75e = 1.2(125 − e) → 0.45e = 50 → e = 1000/9\nB's expenditure = 250/3, B's savings = 50/3\nPercentage = (50/3) ÷ (250/3) × 100 = 20%",
    "exam": "CHSL - 8 Jul 2024 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 308,
    "question": "In an election, a candidate got 47% of the votes and lost to his only rival by 276 votes. Find the total number of votes cast.",
    "options": [
      "4000",
      "3800",
      "4600",
      "4200"
    ],
    "correct": 2,
    "answer": "4600",
    "solution": "Rival got 53%; margin = 53% − 47% = 6%\n6% of total = 276\nTotal = 4600",
    "exam": "CHSL - 8 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 309,
    "question": "In an election between two candidates, 68 votes were declared invalid. The winning candidate gets 52% of the valid votes and wins by 98 votes. The total number of votes cast is:",
    "options": [
      "2475",
      "2500",
      "2250",
      "2518"
    ],
    "correct": 3,
    "answer": "2518",
    "solution": "Margin = 52% − 48% = 4% of valid votes = 98\nValid votes = 2450\nTotal = 2450 + 68 = 2518",
    "exam": "CHSL - 8 Jul 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 310,
    "question": "Ramesh's pocket money was decreased by 25%, and then the reduced pocket money was increased by 20%. Find the percentage of net increase or decrease in his original pocket money.",
    "options": [
      "12% decrease",
      "10% increase",
      "12% increase",
      "10% decrease"
    ],
    "correct": 3,
    "answer": "10% decrease",
    "solution": "Net factor = 0.75 × 1.20 = 0.90\nNet change = 10% decrease",
    "exam": "CHSL - 8 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 311,
    "question": "Two candidates contest an election. One candidate got 42% of the total votes and still lost the election by 800 votes. Find the total number of votes cast.",
    "options": [
      "2000",
      "8000",
      "5000",
      "7000"
    ],
    "correct": 2,
    "answer": "5000",
    "solution": "Winner got 58%; margin = 16% of total = 800\nTotal = 800 ÷ 0.16 = 5000",
    "exam": "CHSL - 8 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 312,
    "question": "The value of a machine decreases by 5% every year. If the present value of the machine is ₹80,000, what will its value be after 2 years?",
    "options": [
      "₹74,400",
      "₹72,000",
      "₹74,000",
      "₹72,200"
    ],
    "correct": 3,
    "answer": "₹72,200",
    "solution": "Value = 80000 × 0.95 × 0.95\n= ₹72,200",
    "exam": "CHSL - 8 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 313,
    "question": "5% of 2% of the number 3 is equal to:",
    "options": [
      "0.003",
      "0.03",
      "0.3",
      "3"
    ],
    "correct": 0,
    "answer": "0.003",
    "solution": "2% of 3 = 0.06\n5% of 0.06 = 0.003",
    "exam": "CHSL - 8 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 314,
    "question": "In an election between two candidates, 10% of the voters did not cast their votes and 5% of the votes cast were found invalid. The winning candidate got 52.5% of the valid votes and won by a majority of 1710 votes. Find the number of voters enrolled in the voter list.",
    "options": [
      "36000",
      "40000",
      "48000",
      "42000"
    ],
    "correct": 1,
    "answer": "40000",
    "solution": "Let enrolled voters = N. Votes cast = 0.9N\nValid votes = 0.95 × 0.9N = 0.855N\nMargin = (52.5 − 47.5)% of valid = 0.05 × 0.855N = 0.04275N\n0.04275N = 1710 → N = 40000",
    "exam": "CHSL - 9 Jul 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 315,
    "question": "A person saves 45% of his income. Next year, his income increases by 200%. He increases his savings to five times the savings of the previous year. By what percentage (correct to one decimal place) has his expenditure increased/decreased?",
    "options": [
      "Increase, 63.4%",
      "Decrease, 63.4%",
      "Decrease, 36.4%",
      "Increase, 36.4%"
    ],
    "correct": 3,
    "answer": "Increase, 36.4%",
    "solution": "Let income = 100: saving 45, expenditure 55\nNext year income = 300, saving = 5 × 45 = 225\nExpenditure = 300 − 225 = 75\nIncrease = 20/55 × 100 ≈ 36.4%",
    "exam": "CHSL - 9 Jul 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 316,
    "question": "A number is first decreased by 18% and then the resulting number is increased by 25%. What is the net percentage change in the original number?",
    "options": [
      "3.5% decrease",
      "3.5% increase",
      "2.5% decrease",
      "2.5% increase"
    ],
    "correct": 3,
    "answer": "2.5% increase",
    "solution": "Multiplier = 0.82 × 1.25 = 1.025\nNet change = 2.5% increase",
    "exam": "CHSL - 9 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 317,
    "question": "If Ramu's salary is 30% less than Somu's salary, then by what percentage is Somu's salary more than Ramu's salary?",
    "options": [
      "34.56%",
      "42.86%",
      "42.67%",
      "45.47%"
    ],
    "correct": 1,
    "answer": "42.86%",
    "solution": "Let Somu = 100, then Ramu = 70\nSomu is more by 30/70 × 100 ≈ 42.86%",
    "exam": "CHSL - 9 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 318,
    "question": "A car is sold for ₹5,00,000, which is 20% less than the original price of the car. What was the original price of the car?",
    "options": [
      "₹6,00,000",
      "₹6,50,000",
      "₹6,25,000",
      "₹6,75,000"
    ],
    "correct": 2,
    "answer": "₹6,25,000",
    "solution": "80% of original = 5,00,000\nOriginal = 500000 ÷ 0.8 = ₹6,25,000",
    "exam": "CHSL - 9 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 319,
    "question": "In an election there were only two candidates. One candidate got 35% of the votes and lost to the other candidate by 381 votes. What is the total number of votes cast?",
    "options": [
      "1028",
      "635",
      "1270",
      "514"
    ],
    "correct": 2,
    "answer": "1270",
    "solution": "Winner got 65%, so the margin = 65% − 35% = 30%\n30% of total = 381\nTotal = 381 ÷ 0.3 = 1270",
    "exam": "CHSL - 9 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 320,
    "question": "If a person's salary increases from ₹200 per day to ₹234 per day, then the person's salary increases by ________ percent.",
    "options": [
      "14%",
      "16%",
      "15%",
      "17%"
    ],
    "correct": 3,
    "answer": "17%",
    "solution": "Increase = 234 − 200 = ₹34\nPercentage = 34/200 × 100 = 17%",
    "exam": "CHSL - 9 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 321,
    "question": "The price of an electronic watch is first decreased by 25% and then increased by 50%. If the resulting price of the watch is ₹7,650, what was its original price (in ₹)?",
    "options": [
      "6,600",
      "6,500",
      "6,800",
      "6,900"
    ],
    "correct": 2,
    "answer": "6,800",
    "solution": "Net multiplier = 0.75 × 1.5 = 1.125\nOriginal = 7650 ÷ 1.125 = ₹6,800",
    "exam": "CHSL - 9 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 322,
    "question": "After a reduction of 30%, the price of an article is Rs. 3,500. Find its actual price.",
    "options": [
      "Rs. 4,500",
      "Rs. 5,000",
      "Rs. 6,500",
      "Rs. 5,500"
    ],
    "correct": 1,
    "answer": "Rs. 5,000",
    "solution": "70% of actual price = 3500\nActual price = 3500 ÷ 0.7 = Rs. 5,000",
    "exam": "CHSL - 9 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 323,
    "question": "If 20% of 35% of a number is 240.8, find 18% of that number (rounded to 1 decimal place).",
    "options": [
      "621.2",
      "618.2",
      "623.2",
      "619.2"
    ],
    "correct": 3,
    "answer": "619.2",
    "solution": "0.2 × 0.35 = 0.07, so the number = 240.8 ÷ 0.07 = 3440\n18% of 3440 = 619.2",
    "exam": "CHSL - 9 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 324,
    "question": "The price of an electronic machine decreased by 5%, 10% and 15% during the first three years. What will be the price of the machine after three years if the value at the beginning was ₹8,000?",
    "options": [
      "₹5,814",
      "₹5,000",
      "₹6,721",
      "₹7,000"
    ],
    "correct": 0,
    "answer": "₹5,814",
    "solution": "Price = 8000 × 0.95 × 0.90 × 0.85\n= 8000 × 0.72675\n= ₹5,814",
    "exam": "CHSL Tier II - 18 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 325,
    "question": "In an election between P, R and S, 1/10 of the total votes polled are invalid. Votes polled in favour of R and S are half of the total votes polled, and they get equal votes. Due to a fault in the machine, half of the votes of S and half of the invalid votes are counted additionally in favour of R. What is the overall percentage of votes secured by R due to the fault?",
    "options": [
      "42.5%",
      "38.5%",
      "41.55%",
      "37.55%"
    ],
    "correct": 0,
    "answer": "42.5%",
    "solution": "Let total votes = 100; invalid = 10\nR and S get 50 together, 25 each\nR after fault = 25 + 12.5 (half of S) + 5 (half of invalid) = 42.5\nSo R secures 42.5%",
    "exam": "CPO - 28 Jun 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 326,
    "question": "The cost of Compressed Natural Gas (CNG) per litre is increased by 65%. By what percentage must Manish reduce his consumption of CNG so as not to increase his expenditure? (correct up to two decimal places)",
    "options": [
      "25.39%",
      "45.13%",
      "39.39%",
      "30.13%"
    ],
    "correct": 2,
    "answer": "39.39%",
    "solution": "Reduction = 65/(100 + 65) × 100\n= 6500/165 = 39.39%",
    "exam": "CPO - 28 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 327,
    "question": "If the number of school going children in a town is 64000 and it is increasing annually by 10%, then what will be the number of school going children in the town at the end of 3 years?",
    "options": [
      "85000",
      "85100",
      "85184",
      "80000"
    ],
    "correct": 2,
    "answer": "85184",
    "solution": "Number = 64000 × (1.1)³\n= 64000 × 1.331 = 85184",
    "exam": "CPO - 28 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 328,
    "question": "Two successive price increases of 25% and 25% of an article are equivalent to a single price increase of:",
    "options": [
      "52.25%",
      "50.25%",
      "48.50%",
      "56.25%"
    ],
    "correct": 3,
    "answer": "56.25%",
    "solution": "Net = 25 + 25 + (25 × 25)/100\n= 50 + 6.25 = 56.25%",
    "exam": "CPO - 29 Jun 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 329,
    "question": "A is 25% more than B and B is 30% less than C. If C is 20% more than D, then by what percentage is A more than D?",
    "options": [
      "5%",
      "3%",
      "6%",
      "2%"
    ],
    "correct": 0,
    "answer": "5%",
    "solution": "Let D = 100; C = 120\nB = 70% of 120 = 84; A = 125% of 84 = 105\nA is 5% more than D",
    "exam": "CPO - 29 Jun 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 330,
    "question": "The population of a town increases annually by 20%. If the present population is 80 lakh, then what is the difference between the population three years ago and two years ago?",
    "options": [
      "925925.93",
      "85592.6",
      "65592.6",
      "75592.6"
    ],
    "correct": 0,
    "answer": "925925.93",
    "solution": "Two years ago = 8000000 ÷ 1.44 ≈ 5555555.56\nThree years ago = 8000000 ÷ 1.728 ≈ 4629629.63\nDifference ≈ 925925.93",
    "exam": "CPO - 29 Jun 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 331,
    "question": "The breadth of a rectangular lawn is decreased by 8% and its length is increased by 15%. Find the percentage change in the lawn area.",
    "options": [
      "8.5% decrease",
      "8.5% increase",
      "5.8% decrease",
      "5.8% increase"
    ],
    "correct": 3,
    "answer": "5.8% increase",
    "solution": "Area factor = 0.92 × 1.15 = 1.058\nSo the area increases by 5.8%",
    "exam": "CPO - 29 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 332,
    "question": "Swati earns a sum of ₹40,000, out of which she saves 25%. She spends the remaining amount on food and education in the ratio of 3 : 2. What is the percentage of expenditure incurred on education to her total income?",
    "options": [
      "30%",
      "60%",
      "40%",
      "20%"
    ],
    "correct": 0,
    "answer": "30%",
    "solution": "She spends 75% of income\nEducation = 2/5 of 75% = 30% of income",
    "exam": "CPO - 29 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 333,
    "question": "In a sweet, one-third is sugar. If the price of sugar now is 7/6 of the previous price, what is the effective percentage increase in the cost of the sweet?",
    "options": [
      "200/9 %",
      "100/3 %",
      "100/18 %",
      "100/9 %"
    ],
    "correct": 2,
    "answer": "100/18 %",
    "solution": "Sugar's price rises by 1/6.\nSugar is 1/3 of the cost, so cost rises by 1/3 × 1/6 = 1/18\n= 100/18 %",
    "exam": "CPO - 29 Jun 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 334,
    "question": "Ramesh spent ₹30,000 on Diwali shopping and ₹45,000 on buying a TV set, and the remaining 40% of the total amount he had as cash with him. What was the total amount (in ₹)?",
    "options": [
      "1,35,000",
      "1,10,000",
      "1,25,000",
      "1,22,000"
    ],
    "correct": 2,
    "answer": "1,25,000",
    "solution": "Spent = 30000 + 45000 = 75000 = 60% of total\nTotal = 75000 ÷ 0.6 = ₹1,25,000",
    "exam": "CPO - 29 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 335,
    "question": "The population of a town is 15000. If the population increases by 15% in the first year, by 25% in the second year and due to pollution it decreases by 6% in the third year, what will be its population after 3 years? (Round off the number in the answer)",
    "options": [
      "20269",
      "25269",
      "28269",
      "15269"
    ],
    "correct": 0,
    "answer": "20269",
    "solution": "15000 × 1.15 × 1.25 × 0.94\n= 15000 × 1.35125 = 20268.75\n≈ 20269",
    "exam": "CPO - 29 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 336,
    "question": "In an election, 95% of the total voters cast their votes. In this election, there were only two candidates A and B. The winner A, by obtaining 75% of the total votes, defeated his contestant B by 5500 votes. Find the total number of voters in the election.",
    "options": [
      "12,000",
      "11,000",
      "13,000",
      "10,000"
    ],
    "correct": 3,
    "answer": "10,000",
    "solution": "Read 75% as 75% of all voters; B then gets 95% − 75% = 20%.\nMargin = 75% − 20% = 55% of voters = 5500\nTotal voters = 5500 ÷ 0.55 = 10,000",
    "exam": "CPO - 29 Jun 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 337,
    "question": "In a class of 40 students, 30 are girls. What is the percentage of boys in the class?",
    "options": [
      "18%",
      "25%",
      "13%",
      "24%"
    ],
    "correct": 1,
    "answer": "25%",
    "solution": "Boys = 40 − 30 = 10\n10/40 × 100 = 25%",
    "exam": "GD Con - 24 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 338,
    "question": "The value of a car depreciates at the rate of 50 percent per annum. If its present value is Rs. 75000, then what was the value of the car 3 years ago?",
    "options": [
      "Rs. 750000",
      "Rs. 450000",
      "Rs. 600000",
      "Rs. 300000"
    ],
    "correct": 2,
    "answer": "Rs. 600000",
    "solution": "Each year the value halves.\nValue 3 years ago = 75000 × 2³ = Rs. 600000",
    "exam": "GD Con - 24 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 339,
    "question": "If A percent of A is 9604, then what is the value of A?",
    "options": [
      "1020",
      "980",
      "920",
      "880"
    ],
    "correct": 1,
    "answer": "980",
    "solution": "A × A/100 = 9604 → A² = 960400\nA = 980",
    "exam": "GD Con - 24 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 340,
    "question": "When a number is successively decreased by 10 percent, 15 percent and 56 percent, then it becomes 20196. What is that number?",
    "options": [
      "80000",
      "50000",
      "40000",
      "60000"
    ],
    "correct": 3,
    "answer": "60000",
    "solution": "Factor = 0.9 × 0.85 × 0.44 = 0.3366\nNumber = 20196 ÷ 0.3366 = 60000",
    "exam": "GD Con - 24 Feb 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 341,
    "question": "Price of 1 kg of tomato is increased by 120 percent and the increase is of Rs. 720. What is the new price of the tomato per kg?",
    "options": [
      "Rs. 720",
      "Rs. 600",
      "Rs. 590",
      "Rs. 1320"
    ],
    "correct": 3,
    "answer": "Rs. 1320",
    "solution": "120% of old price = 720 → old price = 600\nNew price = 600 + 720 = Rs. 1320",
    "exam": "GD Con - 24 Feb 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 342,
    "question": "A number increased by 28% gives 320 as a result. Find the number.",
    "options": [
      "250",
      "240",
      "220",
      "280"
    ],
    "correct": 0,
    "answer": "250",
    "solution": "1.28 × N = 320\nN = 320 ÷ 1.28 = 250",
    "exam": "GD Con - 24 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 343,
    "question": "Anil donates 30 percent of his income to a school and deposits 70 percent of the remainder in his bank. If he has Rs. 9765 now, then what is the income of Anil?",
    "options": [
      "Rs. 45600",
      "Rs. 45500",
      "Rs. 46000",
      "Rs. 46500"
    ],
    "correct": 3,
    "answer": "Rs. 46500",
    "solution": "After donation: 70% of income remains\nAfter deposit: 30% of that remains = 0.3 × 0.7 = 21% of income\n0.21 × I = 9765 → I = Rs. 46500",
    "exam": "GD Con - 24 Feb 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 344,
    "question": "L's income is 30 percent more than M's income and M's income is 20 percent more than N's income. By approximately what percent is N's income less than L's income?",
    "options": [
      "44 percent",
      "36 percent",
      "39 percent",
      "32 percent"
    ],
    "correct": 1,
    "answer": "36 percent",
    "solution": "Let N = 100, then M = 120 and L = 1.3 × 120 = 156\nN is less than L by 56\nPercent = 56/156 × 100 ≈ 36%",
    "exam": "GD Con - 26 Feb 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 345,
    "question": "If A1 is 19 times more than A2, then by what percent is A2 less than A1?",
    "options": [
      "100 percent",
      "105 percent",
      "95 percent",
      "85 percent"
    ],
    "correct": 2,
    "answer": "95 percent",
    "solution": "19 times more than A2 means A1 = A2 + 19 × A2 = 20 × A2\nLet A2 = 1, then A1 = 20\nA2 is less by 19/20 × 100 = 95%",
    "exam": "GD Con - 26 Feb 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 346,
    "question": "75% of 1256 is",
    "options": [
      "756",
      "942",
      "876",
      "848"
    ],
    "correct": 1,
    "answer": "942",
    "solution": "75% = 3/4\n3/4 × 1256 = 942",
    "exam": "GD Con - 26 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 347,
    "question": "In an exam, Sandeep got 55 percent less marks than the passing marks. He got 223.2 marks. If the passing percentage is 62 percent, then what are the maximum marks of the exam?",
    "options": [
      "200",
      "600",
      "400",
      "800"
    ],
    "correct": 3,
    "answer": "800",
    "solution": "Sandeep's marks = 45% of passing marks = 223.2\nPassing marks = 223.2 ÷ 0.45 = 496\nMaximum marks = 496 ÷ 0.62 = 800",
    "exam": "GD Con - 26 Feb 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 348,
    "question": "If L is 3 times more than M, then by what percent is M less than L?",
    "options": [
      "81 percent",
      "75 percent",
      "78 percent",
      "72 percent"
    ],
    "correct": 1,
    "answer": "75 percent",
    "solution": "3 times more than M means L = M + 3M = 4M\nLet M = 1, then L = 4\nM is less by 3/4 × 100 = 75%",
    "exam": "GD Con - 26 Feb 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 349,
    "question": "The present population of a town is 91260. It increases by 30 percent every year. What was the population of the town 2 years ago?",
    "options": [
      "70200",
      "60000",
      "54000",
      "65000"
    ],
    "correct": 2,
    "answer": "54000",
    "solution": "Population 2 years ago = 91260 ÷ 1.3²\n= 91260 ÷ 1.69 = 54000",
    "exam": "GD Con - 26 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 350,
    "question": "If p percent of p is 729, then what is the value of p?",
    "options": [
      "270",
      "170",
      "330",
      "230"
    ],
    "correct": 0,
    "answer": "270",
    "solution": "p × p/100 = 729\np² = 72900\np = 270",
    "exam": "GD Con - 27 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 351,
    "question": "Instead of increasing a number successively by 40 percent and 60 percent, it is decreased by 44 percent. Resultant value is what percentage of the required correct value?",
    "options": [
      "20 percent",
      "50 percent",
      "25 percent",
      "28 percent"
    ],
    "correct": 2,
    "answer": "25 percent",
    "solution": "Let the number be 100\nCorrect value = 100 × 1.4 × 1.6 = 224\nResultant value = 56\n56/224 × 100 = 25%",
    "exam": "GD Con - 27 Feb 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 352,
    "question": "If price is decreased by 24 percent, then by how much percentage consumption should be increased, so that the expenditure remains the same?",
    "options": [
      "25.5 percent",
      "26.5 percent",
      "28.5 percent",
      "31.5 percent"
    ],
    "correct": 3,
    "answer": "31.5 percent",
    "solution": "Required increase = r/(100 − r) × 100\n= 24/76 × 100 ≈ 31.58%\nNearest option: 31.5%",
    "exam": "GD Con - 27 Feb 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 353,
    "question": "The price of a bike is firstly decreased by 25 percent and then increased by 50 percent. What is the percentage increase in the price of bike?",
    "options": [
      "20 percent",
      "25 percent",
      "12.5 percent",
      "10 percent"
    ],
    "correct": 2,
    "answer": "12.5 percent",
    "solution": "Take price = 100\nAfter 25% decrease: 75\nAfter 50% increase: 75 × 1.5 = 112.5\nNet increase = 12.5%",
    "exam": "GD Con - 27 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 354,
    "question": "If 60 is subtracted from a number, the resulting number is 85 percent of that number. What is the number?",
    "options": [
      "200",
      "400",
      "300",
      "500"
    ],
    "correct": 1,
    "answer": "400",
    "solution": "Let the number be x; x − 60 = 0.85x\n0.15x = 60\nx = 400",
    "exam": "GD Con - 27 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 355,
    "question": "Student Raju got 30 marks more than student Raman, and Raju's marks are equal to 60 percent of the total of their marks. What are the marks obtained by Raju and Raman respectively?",
    "options": [
      "90, 60",
      "100, 70",
      "60, 30",
      "50, 20"
    ],
    "correct": 0,
    "answer": "90, 60",
    "solution": "Raju = 60% of total, Raman = 40% of total\nDifference = 20% of total = 30, so total = 150\nRaju = 90, Raman = 60",
    "exam": "GD Con - 27 Feb 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 356,
    "question": "The rate of oil is increased by 12% every year. The rate in the next year would be ₹125.44 per litre. What is the difference between the prices (in ₹) per litre of the oil in the last year and this year?",
    "options": [
      "15.5",
      "17.5",
      "14.5",
      "12"
    ],
    "correct": 3,
    "answer": "12",
    "solution": "This year = 125.44 ÷ 1.12 = ₹112\nLast year = 112 ÷ 1.12 = ₹100\nDifference = 112 − 100 = ₹12",
    "exam": "MTS - 11 Nov 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 357,
    "question": "Out of his monthly income, Mr. Sharma spends 24% on house rent and 70% on household expenses and saves the balance. If every month, he saves ₹1,200, then what is his monthly income?",
    "options": [
      "₹25,000",
      "₹20,000",
      "₹27,000",
      "₹32,000"
    ],
    "correct": 1,
    "answer": "₹20,000",
    "solution": "Savings = 100 − 24 − 70 = 6% of income\n6% = ₹1200\nIncome = 1200 × 100/6 = ₹20,000",
    "exam": "MTS - 11 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 358,
    "question": "The salary of a person was reduced by 20%. By what percentage should his reduced salary be raised so as to bring it at par with his original salary?",
    "options": [
      "30%",
      "22%",
      "25%",
      "20%"
    ],
    "correct": 2,
    "answer": "25%",
    "solution": "Take the salary as 100; reduced salary = 80.\nRaise needed = 20 on 80 = 20/80 × 100 = 25%.",
    "exam": "MTS - 11 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 359,
    "question": "When a number is first increased by 18% and then decreased by 18%, the change in the number is ____________.",
    "options": [
      "0%",
      "3.24% increase",
      "3.24% decrease",
      "32.4% increase"
    ],
    "correct": 2,
    "answer": "3.24% decrease",
    "solution": "Net change = 18 − 18 − (18 × 18 ÷ 100) = −3.24%.\nSo the number decreases by 3.24%.",
    "exam": "MTS - 12 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 360,
    "question": "If a reduction of 10% in the price of rice enables a person to obtain 22 kg more for ₹250, then the original price of the rice per kg is: (correct to two decimal place)",
    "options": [
      "₹1.20",
      "₹1.24",
      "₹1.22",
      "₹1.26"
    ],
    "correct": 3,
    "answer": "₹1.26",
    "solution": "10% of ₹250 = ₹25 now buys the extra 22 kg.\nReduced price = 25 ÷ 22 ≈ ₹1.136 per kg.\nOriginal price = 1.136 ÷ 0.9 ≈ ₹1.26 per kg.",
    "exam": "MTS - 12 Nov 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 361,
    "question": "In an election there were only two candidates, Geeta and Shyama. Geeta received 15% of the total votes and Shyama received 8700 votes. 60% of the voters did not cast their vote to either of the two candidates. Find the total percentage of votes that Shyama received, assuming that all the votes cast were valid.",
    "options": [
      "24%",
      "23%",
      "25%",
      "22%"
    ],
    "correct": 2,
    "answer": "25%",
    "solution": "Votes for the two candidates = 100% − 60% = 40% of the total.\nShyama's share = 40% − 15% = 25%.",
    "exam": "MTS - 12 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 362,
    "question": "If the number of working staff in the company is increased by 20% and the salary per head is decreased by 20%, then the percentage of change in the total salary is:",
    "options": [
      "decrease of 20%",
      "increase of 20%",
      "decrease of 4%",
      "increase of 4%"
    ],
    "correct": 2,
    "answer": "decrease of 4%",
    "solution": "Total salary = staff × salary per head.\nNew total = 1.2 × 0.8 = 0.96 of the old total.\nSo it decreases by 4%.",
    "exam": "MTS - 13 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 363,
    "question": "The height of Aaryan was 120 cm. After 1 year, his height increased by 15%, and in the next 1 year, his height increased by 16%. What will be the height (in cm) of Aaryan after the second year?",
    "options": [
      "161.08",
      "160.08",
      "150.56",
      "138"
    ],
    "correct": 1,
    "answer": "160.08",
    "solution": "After year 1: 120 × 1.15 = 138 cm\nAfter year 2: 138 × 1.16 = 160.08 cm",
    "exam": "MTS - 13 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 364,
    "question": "Ravish had ₹1,500 with him. Sunaina had 24% more money than what Ravish had, while Sanatan had 10% less money than what Sunaina had. How much money did Sanatan have?",
    "options": [
      "₹1,674",
      "₹1,764",
      "₹1,664",
      "₹1,774"
    ],
    "correct": 0,
    "answer": "₹1,674",
    "solution": "Sunaina = 1500 × 1.24 = ₹1860\nSanatan = 1860 × 0.9 = ₹1,674",
    "exam": "MTS - 14 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 365,
    "question": "If the numerator of a fraction is increased by 12% and its denominator is diminished by 8%, then the value of the fraction is 56/69. Find the original fraction.",
    "options": [
      "3/4",
      "3/2",
      "4/3",
      "2/3"
    ],
    "correct": 3,
    "answer": "2/3",
    "solution": "New fraction = (1.12/0.92) × f = (28/23) × f\n(28/23) × f = 56/69\nf = 56/69 × 23/28 = 2/3",
    "exam": "MTS - 14 Nov 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 366,
    "question": "The ratio of the number of boys and girls in a hostel is 5 : 7. If 40% of boys and 50% of girls are getting scholarships for their studies, what is the percentage of hostel students who are not getting any scholarships?",
    "options": [
      "45 1/5%",
      "59 1/8%",
      "54 1/6%",
      "35 1/7%"
    ],
    "correct": 2,
    "answer": "54 1/6%",
    "solution": "Take 5 boys and 7 girls (12 students)\nScholarships = 40% of 5 + 50% of 7 = 2 + 3.5 = 5.5\nWithout = 6.5\n6.5/12 × 100 = 54 1/6%",
    "exam": "MTS - 14 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 367,
    "question": "If two numbers are 6.25% and 25% more than a third number, respectively, then the first number is how much per cent of the second number?",
    "options": [
      "95%",
      "80%",
      "85%",
      "90%"
    ],
    "correct": 2,
    "answer": "85%",
    "solution": "Let third number = 100\nFirst = 106.25, second = 125\n106.25/125 × 100 = 85%",
    "exam": "MTS - 14 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 368,
    "question": "Three candidates contested an election and obtained 1136, 7636 and 11628 votes, respectively. What percentage of the total votes did the losing candidate (last place) get? (Correct to two decimal places)",
    "options": [
      "6.34%",
      "3.89%",
      "7.89%",
      "5.57%"
    ],
    "correct": 3,
    "answer": "5.57%",
    "solution": "Total votes = 1136 + 7636 + 11628 = 20400\nLosing candidate got the fewest votes, 1136\n1136 ÷ 20400 × 100 = 5.57%",
    "exam": "MTS - 14 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 369,
    "question": "An investment grows by 15% in the first month, 20% in the second month, and then decreases by 10% in the third month. If the initial investment was ₹5000, then the final amount (in ₹) is:",
    "options": [
      "6,340",
      "6,210",
      "6,602",
      "6,420"
    ],
    "correct": 1,
    "answer": "6,210",
    "solution": "Final amount = 5000 × 1.15 × 1.20 × 0.90\n= 5750 × 1.2 × 0.9 = 6900 × 0.9\n= ₹6,210",
    "exam": "MTS - 15 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 370,
    "question": "The salary of an employee is reduced by 80% and then the reduced salary is increased by 80%. The percentage loss in the salary of the employee is:",
    "options": [
      "64%",
      "68%",
      "54%",
      "58%"
    ],
    "correct": 0,
    "answer": "64%",
    "solution": "Let salary = 100\nAfter 80% cut = 20; after 80% rise = 20 × 1.8 = 36\nLoss = 100 − 36 = 64%",
    "exam": "MTS - 15 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 371,
    "question": "In an election between A and B, A gets double the votes of B and wins with a margin of 150 votes. 10% of votes were invalid. What is the total number of votes polled in the election?",
    "options": [
      "600",
      "550",
      "450",
      "500"
    ],
    "correct": 3,
    "answer": "500",
    "solution": "A = 2B and A − B = 150, so B = 150, A = 300\nValid votes = 450 = 90% of total\nTotal = 450 ÷ 0.9 = 500",
    "exam": "MTS - 15 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 372,
    "question": "The ratio 13 : 15 expressed as a percentage equals: (Rounded off to 2 decimal places)",
    "options": [
      "89.12%",
      "83.25%",
      "75.25%",
      "86.67%"
    ],
    "correct": 3,
    "answer": "86.67%",
    "solution": "13/15 × 100 = 1300/15\n= 86.67%",
    "exam": "MTS - 16 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 373,
    "question": "Aniruddh invested ₹15,000 in the shares of a company. The shares rose by 15% one day and fell by 10% on the other day. What is the current value (in ₹) of Aniruddh's investment?",
    "options": [
      "15450",
      "15750",
      "15525",
      "15500"
    ],
    "correct": 2,
    "answer": "15525",
    "solution": "After rise = 15000 × 1.15 = 17250\nAfter fall = 17250 × 0.9 = ₹15525",
    "exam": "MTS - 16 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 374,
    "question": "In an examination, there are four subjects of 100 marks each. A student scores 78% in the first subject, 75% in the second subject and 90% in the third subject. She scored 85% in aggregate. Her percentage of marks in the fourth subject is:",
    "options": [
      "97%",
      "95%",
      "87%",
      "81%"
    ],
    "correct": 0,
    "answer": "97%",
    "solution": "Aggregate marks = 85% of 400 = 340\nFirst three = 78 + 75 + 90 = 243\nFourth = 340 − 243 = 97 → 97%",
    "exam": "MTS - 16 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 375,
    "question": "Three candidates contested an election and received 1234, 8448 and 20180 votes, respectively. What percentage of the total votes did the winning candidate get? (Rounded off to 2 decimal places)",
    "options": [
      "58.25%",
      "67.58%",
      "55.26%",
      "48.25%"
    ],
    "correct": 1,
    "answer": "67.58%",
    "solution": "Total votes = 1234 + 8448 + 20180 = 29862\nWinner's share = 20180 ÷ 29862 × 100\n≈ 67.58%",
    "exam": "MTS - 17 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 376,
    "question": "When the price of a laptop was reduced by 15%, its sales increased by 10%. What was the net effect on the sale?",
    "options": [
      "3.5% increase",
      "3.5% decrease",
      "6.5% decrease",
      "6.5% increase"
    ],
    "correct": 2,
    "answer": "6.5% decrease",
    "solution": "Revenue = price × sales\nNew revenue = 0.85 × 1.10 = 0.935 of old\nNet effect = 6.5% decrease",
    "exam": "MTS - 17 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 377,
    "question": "Raima saves 14% from her income of ₹35,000. How much is her expenditure (in ₹)?",
    "options": [
      "30100",
      "32000",
      "28600",
      "34000"
    ],
    "correct": 0,
    "answer": "30100",
    "solution": "Expenditure = 100% − 14% = 86% of income\n= 0.86 × 35000 = ₹30,100",
    "exam": "MTS - 17 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 378,
    "question": "The price of a product increased by 20%. After some time, it decreased by 15%. What is the overall percentage change in the price?",
    "options": [
      "2%",
      "4%",
      "1%",
      "3%"
    ],
    "correct": 0,
    "answer": "2%",
    "solution": "Net factor = 1.20 × 0.85 = 1.02\nOverall change = 2% increase",
    "exam": "MTS - 18 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 379,
    "question": "In an election, 750 votes were cast for the two contestants, Bharti and Manya. Bharti defeated Manya by 16% votes. If there were no invalid votes, then how many votes did Manya get?",
    "options": [
      "430",
      "335",
      "120",
      "315"
    ],
    "correct": 3,
    "answer": "315",
    "solution": "Winning margin = 16% of 750 = 120\nManya = (750 − 120) ÷ 2 = 315",
    "exam": "MTS - 18 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 380,
    "question": "The population of a village is increased by 3%. Had there been 122 less, there would have been a decrease of 1%. Find the original population.",
    "options": [
      "3050",
      "3555",
      "3550",
      "3000"
    ],
    "correct": 0,
    "answer": "3050",
    "solution": "Let the population be P.\n1.03P − 122 = 0.99P\n0.04P = 122\nP = 3050",
    "exam": "MTS - 18 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 381,
    "question": "Two successive increases of 15% each, is by what percentage more than the two successive decreases of 12% each? (Rounded off to 2 decimal places)",
    "options": [
      "42.95%",
      "30.56%",
      "28.25%",
      "22.12%"
    ],
    "correct": 0,
    "answer": "42.95%",
    "solution": "Net increase = 15 + 15 + 15×15/100 = 32.25%\nNet decrease = 12 + 12 − 12×12/100 = 22.56%\nDifference = 32.25 − 22.56 = 9.69\n9.69 ÷ 22.56 × 100 ≈ 42.95%",
    "exam": "MTS - 1 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 382,
    "question": "The price of a commodity is increased by 20% and then again by 25%. By what per cent should the increased price be reduced to get back to the initial price?",
    "options": [
      "33 1/3%",
      "25%",
      "22 1/2%",
      "45%"
    ],
    "correct": 0,
    "answer": "33 1/3%",
    "solution": "Let price = 100 → 120 → 150\nReduction needed = 50 on 150\n= 33 1/3%",
    "exam": "MTS - 21 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 383,
    "question": "What is the single equivalent price increase for two successive price increases of 12% and 18% on an article?",
    "options": [
      "15%",
      "32.16%",
      "30.24%",
      "30%"
    ],
    "correct": 1,
    "answer": "32.16%",
    "solution": "Net = a + b + ab/100\n= 12 + 18 + 216/100\n= 32.16%",
    "exam": "MTS - 21 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 384,
    "question": "When 80% of a number is added to 80, the result is the same number. Find the number.",
    "options": [
      "320",
      "400",
      "420",
      "380"
    ],
    "correct": 1,
    "answer": "400",
    "solution": "0.8x + 80 = x\n0.2x = 80\nx = 400",
    "exam": "MTS - 22 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 385,
    "question": "Rajeev saves 75% of his monthly income. If his monthly expenditure is ₹37,500, then his monthly saving (in ₹) is:",
    "options": [
      "1,11,500",
      "1,10,500",
      "1,20,250",
      "1,12,500"
    ],
    "correct": 3,
    "answer": "1,12,500",
    "solution": "Expenditure = 25% of income = 37,500\nIncome = 1,50,000\nSaving = 75% = ₹1,12,500",
    "exam": "MTS - 22 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 386,
    "question": "A's salary increases by 60% and then decreases by 30%. On the whole, A's salary is increased by ______?",
    "options": [
      "48%",
      "72%",
      "30%",
      "12%"
    ],
    "correct": 3,
    "answer": "12%",
    "solution": "Net factor = 1.6 × 0.7 = 1.12\nNet increase = 12%",
    "exam": "MTS - 22 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 387,
    "question": "A girl spends 76% of her income. If her income increases by 18% and her expenditure increases by 25%, then what is the percentage increase or decrease in her savings? (Correct to one decimal place)",
    "options": [
      "Increase by 3.6%",
      "Increase by 5%",
      "Decrease by 4.2%",
      "Decrease by 3.8%"
    ],
    "correct": 2,
    "answer": "Decrease by 4.2%",
    "solution": "Let income = 100: expenditure 76, savings 24\nNew income = 118, new expenditure = 95, new savings = 23\nChange = −1/24 × 100 ≈ −4.2%, a decrease",
    "exam": "MTS - 23 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 388,
    "question": "The price of an article is reduced by 40% and its sale is increased by 80%. Find the net effect on revenue.",
    "options": [
      "10% decrease",
      "8% increase",
      "10% increase",
      "8% decrease"
    ],
    "correct": 1,
    "answer": "8% increase",
    "solution": "Revenue = price × sales\nNew factor = 0.6 × 1.8 = 1.08\nNet effect = 8% increase",
    "exam": "MTS - 23 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 389,
    "question": "The price of a book is first increased by 10% and then again by 20%. If the price of the book after both increments is ₹33, then the original price (in ₹) of the book is:",
    "options": [
      "30",
      "32",
      "33",
      "25"
    ],
    "correct": 3,
    "answer": "25",
    "solution": "Net factor = 1.1 × 1.2 = 1.32\nOriginal price = 33 ÷ 1.32 = ₹25",
    "exam": "MTS - 23 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 390,
    "question": "A shopkeeper first increased the price of an article by 8% and then by 5%. What is the total per cent increase?",
    "options": [
      "11.4 %",
      "13.4 %",
      "10.4 %",
      "12.4 %"
    ],
    "correct": 1,
    "answer": "13.4 %",
    "solution": "Net factor = 1.08 × 1.05 = 1.134\nTotal increase = 13.4%",
    "exam": "MTS - 28 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 391,
    "question": "In an election between two candidates, one person got 35% of the votes and lost by 6 votes. Assuming that there were no invalid votes, what was the total number of votes?",
    "options": [
      "20",
      "30",
      "18",
      "50"
    ],
    "correct": 0,
    "answer": "20",
    "solution": "Winner got 65%, loser 35%.\nMargin = 30% of total = 6\nTotal = 6 ÷ 0.30 = 20",
    "exam": "MTS - 28 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 392,
    "question": "The price of a pencil is increased by ₹2 this year and ₹2 in the previous year. The price of a pencil is now 30% more than the price in the previous to the previous year. How much is the price of the pencil now in ₹?",
    "options": [
      "17.33",
      "14.33",
      "15.33",
      "13.33"
    ],
    "correct": 0,
    "answer": "17.33",
    "solution": "Let the original price be x; now it is x + 4.\nx + 4 = 1.3x → 0.3x = 4 → x = 13.33\nPrice now = 13.33 + 4 = ₹17.33",
    "exam": "MTS - 29 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 393,
    "question": "A man's working hours per day were increased by 10% and his wages per hour were increased by 5%. By how much per cent were his daily earnings increased?",
    "options": [
      "12.2%",
      "10.3%",
      "5%",
      "15.5%"
    ],
    "correct": 3,
    "answer": "15.5%",
    "solution": "Earnings = hours × rate\nNew factor = 1.10 × 1.05 = 1.155\nIncrease = 15.5%",
    "exam": "MTS - 29 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 394,
    "question": "A person spends 75% of his income. If his income increases by 15% and expenditure decreases by 10%, then what percentage increase will occur in his savings?",
    "options": [
      "90%",
      "67.5%",
      "22.5%",
      "47.5%"
    ],
    "correct": 0,
    "answer": "90%",
    "solution": "Let income = 100: expenditure 75, savings 25\nNew income = 115, new expenditure = 67.5\nNew savings = 47.5\nIncrease = 22.5 ÷ 25 × 100 = 90%",
    "exam": "MTS - 30 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 395,
    "question": "The salary of a worker is first increased by 30% and later reduced by 28.5%. What is the net change in his salary?",
    "options": [
      "8.05% increase",
      "6.05% increase",
      "7.05% decrease",
      "9.05% decrease"
    ],
    "correct": 2,
    "answer": "7.05% decrease",
    "solution": "Net factor = 1.30 × 0.715 = 0.9295\nChange = 0.9295 − 1 = −7.05%\nSo a 7.05% decrease",
    "exam": "MTS - 30 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 396,
    "question": "If the price of a commodity is increased by 10% and 20% successively, what is the net percentage increase/decrease in its price, if it is further decreased by 25%?",
    "options": [
      "5% Increase",
      "1% Increase",
      "1% Decrease",
      "5% Decrease"
    ],
    "correct": 2,
    "answer": "1% Decrease",
    "solution": "Net factor = 1.10 × 1.20 × 0.75 = 0.99\nSo the price falls by 1%.",
    "exam": "MTS - 30 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 397,
    "question": "In an election contested by two candidates, one candidate got 25% of the total votes and still lost by 20,000 votes. Find the total number of votes cast. (All votes are valid.)",
    "options": [
      "55000",
      "35000",
      "25000",
      "40000"
    ],
    "correct": 3,
    "answer": "40000",
    "solution": "Winner got 75%, so the margin is 75% − 25% = 50%\n50% of total = 20,000\nTotal = 40,000",
    "exam": "MTS - 30 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 398,
    "question": "Two candidates contested in an election. One of them secured 62.5% of the total votes and won by 996 votes. What is the total number of votes cast? (All votes are valid.)",
    "options": [
      "2656",
      "2988",
      "3984",
      "1594"
    ],
    "correct": 2,
    "answer": "3984",
    "solution": "Loser got 37.5%, so margin = 62.5% − 37.5% = 25%\n25% of total = 996\nTotal = 3984",
    "exam": "MTS - 30 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 399,
    "question": "During the first year, the population of a village increased by 5%, and during the second year, it reduced by 6%. At the end of the second year, its population was 35,532. What was the population at the beginning of the first year?",
    "options": [
      "36,000",
      "38,000",
      "37,568",
      "34,567"
    ],
    "correct": 0,
    "answer": "36,000",
    "solution": "P × 1.05 × 0.94 = 0.987P = 35532\nP = 35532 ÷ 0.987 = 36,000",
    "exam": "MTS - 4 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 400,
    "question": "If Mohan's income is 20% less than Arvind's income, then how much per cent is Arvind's income more than Mohan's income?",
    "options": [
      "25%",
      "15%",
      "30%",
      "20%"
    ],
    "correct": 0,
    "answer": "25%",
    "solution": "Let Arvind = 100, then Mohan = 80\nArvind is more by 20/80 × 100 = 25%",
    "exam": "MTS - 4 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 401,
    "question": "When the price of an article was reduced by 10% its sale increased by 60%. What was the net effect on the revenue?",
    "options": [
      "Increase of 24%",
      "Decrease of 44%",
      "Decrease of 24%",
      "Increase of 44%"
    ],
    "correct": 3,
    "answer": "Increase of 44%",
    "solution": "New revenue = 0.9 × 1.6 = 1.44 times the old\nNet effect = increase of 44%",
    "exam": "MTS - 5 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 402,
    "question": "A number is increased by 24% and then decreased by 25%. What is the net increase or decrease percentage?",
    "options": [
      "Decrease 7%",
      "Decrease 8%",
      "Increase 8%",
      "Increase 7%"
    ],
    "correct": 0,
    "answer": "Decrease 7%",
    "solution": "Net factor = 1.24 × 0.75 = 0.93\nSo a decrease of 7%",
    "exam": "MTS - 5 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 403,
    "question": "A man spends 12% of his income on food, 18% on children's education, and 70% of the remaining on house rent. What percentage of his income is he left with?",
    "options": [
      "28%",
      "30%",
      "21%",
      "20%"
    ],
    "correct": 2,
    "answer": "21%",
    "solution": "After food and education: 100 − 30 = 70%\nRent takes 70% of this, leaving 30% of 70%\n0.3 × 70 = 21%",
    "exam": "MTS - 7 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 404,
    "question": "The price of a computer increases by 10% in the first year, decreases by 5% in the second year, and increases by 8% in the third year. If the original price was ₹50,000, then the final price (in ₹) is:",
    "options": [
      "54,120",
      "55,830",
      "56,430",
      "55,100"
    ],
    "correct": 2,
    "answer": "56,430",
    "solution": "After year 1: 50000 × 1.10 = 55000\nAfter year 2: 55000 × 0.95 = 52250\nAfter year 3: 52250 × 1.08 = ₹56,430",
    "exam": "MTS - 8 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 405,
    "question": "R earns ₹55,000 per month and his annual expenditure is ₹4,50,000. What is his percentage of savings per annum?",
    "options": [
      "36.21%",
      "38.12%",
      "31.82%",
      "32.81%"
    ],
    "correct": 2,
    "answer": "31.82%",
    "solution": "Annual income = 55000 × 12 = ₹6,60,000\nSavings = 660000 − 450000 = ₹2,10,000\nSavings % = 210000/660000 × 100 ≈ 31.82%",
    "exam": "MTS - 8 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 406,
    "question": "In 2016, the price of a refrigerator increased by 5%, and in 2017, it decreased by 5%. At the end of the year 2017, its price was ₹47,880. What was its price at the beginning of the year 2016?",
    "options": [
      "₹54,050",
      "₹46,000",
      "₹48,000",
      "₹48,560"
    ],
    "correct": 2,
    "answer": "₹48,000",
    "solution": "Net factor = 1.05 × 0.95 = 0.9975\nOriginal price = 47880 ÷ 0.9975 = ₹48,000",
    "exam": "MTS - 9 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 407,
    "question": "The cost of a raw material increased with equal percentage in two years. The price increased to ₹145.20 from ₹120. What is the equal annual percentage increase?",
    "options": [
      "11.5%",
      "10.5%",
      "11%",
      "10%"
    ],
    "correct": 3,
    "answer": "10%",
    "solution": "(1 + r)² = 145.20 ÷ 120 = 1.21\n1 + r = 1.1 → r = 10%",
    "exam": "MTS - 9 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 408,
    "question": "John got 20% marks in an examination and failed by 10 marks. In the same examination, Jack got 35% marks which were 20 more than the minimum passing marks. Find the percentage of minimum marks required to pass.",
    "options": [
      "30",
      "35",
      "25",
      "20"
    ],
    "correct": 2,
    "answer": "25",
    "solution": "Pass marks = 20% + 10 = 35% − 20\n15% of total = 30 → total = 200\nPass marks = 40 + 10 = 50\nPass percentage = 50/200 × 100 = 25%",
    "exam": "CGL - 21 Jul 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 409,
    "question": "In January 2022, Kriti paid an EMI, which was 22% of her monthly salary. She spent the remaining salary on shopping of groceries and clothes in the ratio 7 : 5. She spent ₹18,200 on shopping of clothes. If, in February 2022, her salary increased by 16%, then what was her salary (in ₹) in February?",
    "options": [
      "66,350",
      "68,520",
      "70,250",
      "64,960"
    ],
    "correct": 3,
    "answer": "64,960",
    "solution": "Remaining = 78% of salary; clothes = 5/12 of 78% = 32.5%\n32.5% of salary = 18200 → salary = ₹56,000\nFebruary salary = 56000 × 1.16 = ₹64,960",
    "exam": "CGL - 24 Jul 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 410,
    "question": "In an election between two candidates, 10% of the voters in the voter list did not cast their vote, whereas 10% of the votes cast were found to be invalid. The winning candidate got 56% of the valid votes and won the election by a margin of 1,458 votes. What is the total number of voters enrolled in the voter list?",
    "options": [
      "14,000",
      "15,000",
      "16,000",
      "13,000"
    ],
    "correct": 1,
    "answer": "15,000",
    "solution": "Let N voters; votes cast = 0.9N; valid = 0.9 × 0.9N = 0.81N\nMargin = (56% − 44%) of valid = 0.12 × 0.81N = 0.0972N\n0.0972N = 1458 → N = 15,000",
    "exam": "CGL - 24 Jul 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 411,
    "question": "A person spends 25% of his income on goods of daily uses. Furthermore, he spends 18% of the rest on house rent and 16% of the rest on travel. After that, only ₹861 is left with him. What is his salary?",
    "options": [
      "₹1852 1/3",
      "₹1666 2/3",
      "₹1563 1/3",
      "₹1426 1/3"
    ],
    "correct": 1,
    "answer": "₹1666 2/3",
    "solution": "Left = S × 0.75 × 0.82 × 0.84 = 0.5166 S\n0.5166 S = 861\nS = 861/0.5166 = ₹1666 2/3",
    "exam": "CGL - 24 Jul 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 412,
    "question": "Rima spends 35% of her monthly income on food articles and 15% of the remaining on clothes. She saves 40% of the remaining income. If her monthly salary is ₹27,500, how much does she save (in ₹) every month?",
    "options": [
      "6077.5",
      "6170.5",
      "6277.5",
      "6370.5"
    ],
    "correct": 0,
    "answer": "6077.5",
    "solution": "After food: 27500 × 0.65 = 17875\nAfter clothes: 17875 × 0.85 = 15193.75\nSavings = 40% of 15193.75 = ₹6077.5",
    "exam": "CGL - 24 Jul 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 413,
    "question": "Out of the total toffees, 1/10 are wasted. 35% of the rest are given to S and 1/8 of the total are given to N. If the toffees with N are 10 more than the wasted toffees, then how many toffees were given to S?",
    "options": [
      "126",
      "150",
      "110",
      "135"
    ],
    "correct": 0,
    "answer": "126",
    "solution": "Let total = T; N − wasted = T/8 − T/10 = T/40\nT/40 = 10 → T = 400\nRest after waste = 360\nS gets 35% of 360 = 126",
    "exam": "CGL - 25 Jul 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 414,
    "question": "A family income is ₹35,000 in a month. The family spends the income on various expenditures, viz., food, health, education, entertainment, and rent. After incurring all the expenditures, 8% is saved every month. The expenditure on health is 50% more than that of food. While food is three times of the expenditure on entertainment, the expenditure on health is half of the expenditure on education. The expenditure on rent is one-third of the combined expenditure on food, health and education. How much expenditure (in ₹) is incurred on education?",
    "options": [
      "12600",
      "8400",
      "13200",
      "7700"
    ],
    "correct": 0,
    "answer": "12600",
    "solution": "Total spent = 92% of 35000 = 32200\nLet entertainment = e: food = 3e, health = 4.5e, education = 9e\nRent = (3e + 4.5e + 9e)/3 = 5.5e\nTotal = 23e = 32200 → e = 1400\nEducation = 9 × 1400 = ₹12,600",
    "exam": "CGL - 25 Jul 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 415,
    "question": "The cost price of an article is decreased by 10% and then increased by 20%. If the final price is ₹540, then the original cost price is:",
    "options": [
      "₹500",
      "₹650",
      "₹550",
      "₹600"
    ],
    "correct": 0,
    "answer": "₹500",
    "solution": "Net factor = 0.9 × 1.2 = 1.08\nOriginal = 540 ÷ 1.08 = ₹500",
    "exam": "CGL - 25 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 416,
    "question": "In the first month, the income of Mohan increases by 30%. In the second month his income decreases by 30%. What will be percentage increase or decrease in the income after two months?",
    "options": [
      "15% increase",
      "9% increase",
      "15% decrease",
      "9% decrease"
    ],
    "correct": 3,
    "answer": "9% decrease",
    "solution": "Net factor = 1.3 × 0.7 = 0.91\nSo income falls by 9%",
    "exam": "CGL - 25 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 417,
    "question": "Tarun owned a plot of land having an area that was 10% more than the area of the plot owned by Basab, while the area of the plot of land owned by Nakul was 40% more than the area of the plot owned by Tarun. If the area of the plot owned by Nakul was 2695 square feet, what was the area (in square feet) of the plot owned by Basab?",
    "options": [
      "1750",
      "1740",
      "1780",
      "1800"
    ],
    "correct": 0,
    "answer": "1750",
    "solution": "Nakul = 1.4 × 1.1 × Basab = 1.54 × Basab\nBasab = 2695 ÷ 1.54 = 1750 sq ft",
    "exam": "CGL - 25 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 418,
    "question": "Which of the following is the least?\n12% of 625\n15% of 555\n10% of 720\n9% of 845",
    "options": [
      "9% of 845",
      "12% of 625",
      "10% of 720",
      "15% of 555"
    ],
    "correct": 2,
    "answer": "10% of 720",
    "solution": "12% of 625 = 75; 15% of 555 = 83.25.\n10% of 720 = 72; 9% of 845 = 76.05.\nLeast is 72, i.e. 10% of 720.",
    "exam": "CGL - 26 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 419,
    "question": "Ravi initially used to save 20% of his monthly income. Recently his monthly income was raised by 25%. His nominal savings also went up by 5%. What percentage of his present nominal income does Ravi currently save?",
    "options": [
      "25%",
      "20%",
      "15%",
      "16.8%"
    ],
    "correct": 3,
    "answer": "16.8%",
    "solution": "Let income = 100, savings = 20.\nNew income = 125, new savings = 21.\nSavings share = 21/125 × 100 = 16.8%.",
    "exam": "CGL - 26 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 420,
    "question": "If, in a competitive exam, the marks obtained by Sam are 19% less than those of Peter, then the marks obtained by Peter are how much percentage more than the marks obtained by Sam? (Correct to two decimal places)",
    "options": [
      "28.64%",
      "22.25%",
      "21.50%",
      "23.46%"
    ],
    "correct": 3,
    "answer": "23.46%",
    "solution": "Peter = 100, Sam = 81.\nPeter is more by 19/81 × 100 ≈ 23.46%.",
    "exam": "CGL - 26 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 421,
    "question": "A father gives 8% of his monthly income to both his sons as pocket money. The elder son gets 85% of the total amount given to both the sons. He spend 90% of the amount and saves ₹17. What is the monthly income of father?",
    "options": [
      "₹5,000",
      "₹4,500",
      "₹3,500",
      "₹2,500"
    ],
    "correct": 3,
    "answer": "₹2,500",
    "solution": "The elder son saves 10% of his share = ₹17, so his share = ₹170.\n170 = 85% of 8% of income = 0.068 × income.\nIncome = 170 ÷ 0.068 = ₹2,500.",
    "exam": "CGL - 26 Jul 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 422,
    "question": "If the price of petrol is increased by 81%, by what percentage should the consumption of petrol be decreased by the consumer if the expenditure on petrol remains unchanged? (Correct to two decimal places)",
    "options": [
      "40.45%",
      "41.25%",
      "43.12%",
      "44.75%"
    ],
    "correct": 3,
    "answer": "44.75%",
    "solution": "Decrease % = 81/(100 + 81) × 100.\n= 8100/181 ≈ 44.75%.",
    "exam": "CGL - 27 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 423,
    "question": "The population of a village in 2019 was 30,000. The increase in population rate was 15% and 25%, respectively, from the year 2019 to 2020 and 2020 to 2021. What was the population in the year 2021?",
    "options": [
      "42,000",
      "42,325",
      "42,523",
      "43,125"
    ],
    "correct": 3,
    "answer": "43,125",
    "solution": "2020: 30000 × 1.15 = 34,500\n2021: 34500 × 1.25 = 43,125",
    "exam": "CHSL - 10 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 424,
    "question": "A number first increased by 8% and then decreased by 3% to get 2619. What is 5% of that number?",
    "options": [
      "125",
      "135",
      "130",
      "140"
    ],
    "correct": 0,
    "answer": "125",
    "solution": "x × 1.08 × 0.97 = 2619 → 1.0476x = 2619 → x = 2500\n5% of 2500 = 125",
    "exam": "CHSL - 10 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 425,
    "question": "Two candidates A and B contested in an election. 80% of the voters cast their votes, out of which 2% of the votes were invalid. A got 9,408 votes which was 60% of the valid votes. Find the total number of votes.",
    "options": [
      "12,000",
      "22,000",
      "20,000",
      "21,000"
    ],
    "correct": 2,
    "answer": "20,000",
    "solution": "Valid votes = 9408 ÷ 0.6 = 15680\nVotes cast = 15680 ÷ 0.98 = 16000\nTotal votes = 16000 ÷ 0.8 = 20000",
    "exam": "CHSL - 10 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 426,
    "question": "In the Lok Sabha election, Party A got 30% of the total votes. Party B got 25% of the total votes. Party C got the remaining votes and they got 9000 more votes than Party A. Find the number of votes Party B got.",
    "options": [
      "12000",
      "18000",
      "21000",
      "15000"
    ],
    "correct": 3,
    "answer": "15000",
    "solution": "Party C = 100 − 30 − 25 = 45%\nC − A = 15% of total = 9000 → total = 60000\nParty B = 25% of 60000 = 15000",
    "exam": "CHSL - 10 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 427,
    "question": "Raj spends 10 percent of his money. He deposits 70 percent of the remaining amount in a bank. If he has Rs.2646 left, how much money did he have initially?",
    "options": [
      "Rs. 8500",
      "Rs. 8800",
      "Rs. 9500",
      "Rs. 9800"
    ],
    "correct": 3,
    "answer": "Rs. 9800",
    "solution": "Left = x × 0.9 × 0.3 = 0.27x\n0.27x = 2646 → x = 9800",
    "exam": "CHSL - 10 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 428,
    "question": "The population of a city was 12,50,000 in the year 2010. It increased at the rate of 2% per annum during the years 2011 and 2012. In the year 2013, it decreased by 1%. Find the population of the city at the end of 2013.",
    "options": [
      "1,28,54,952",
      "13,50,000",
      "13,87,495",
      "12,87,495"
    ],
    "correct": 3,
    "answer": "12,87,495",
    "solution": "After 2 years: 12,50,000 × 1.02 × 1.02 = 13,00,500\nAfter 1% fall: 13,00,500 × 0.99 = 12,87,495",
    "exam": "CHSL - 11 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 429,
    "question": "The population of a city increases compounded by 10% annually. The present population of this city is 1,33,100. What was the population of the city 2 years ago?",
    "options": [
      "1,01,000",
      "1,10,000",
      "1,21,000",
      "1,00,000"
    ],
    "correct": 1,
    "answer": "1,10,000",
    "solution": "Population 2 years ago = 1,33,100 ÷ (1.1)²\n= 1,33,100 ÷ 1.21 = 1,10,000",
    "exam": "CHSL - 11 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 430,
    "question": "The price of a commodity is decreased by 25 percent and therefore a household increased the consumption of that commodity by 20 kg to keep the expenditure same. What was the earlier consumption?",
    "options": [
      "60 kg",
      "55 kg",
      "75 kg",
      "45 kg"
    ],
    "correct": 0,
    "answer": "60 kg",
    "solution": "Price becomes 3/4, so consumption must become 4/3 of the original\nIncrease = 1/3 of the original = 20 kg\nOriginal consumption = 60 kg",
    "exam": "CHSL - 13 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 431,
    "question": "Three numbers P, Q and R are given. 30 percent of P is equal to 15 percent of Q. 20 percent of Q is equal to 10 percent of R. By what percentage is R more than P?",
    "options": [
      "250%",
      "150%",
      "300%",
      "200%"
    ],
    "correct": 2,
    "answer": "300%",
    "solution": "0.3P = 0.15Q ⇒ Q = 2P\n0.2Q = 0.1R ⇒ R = 2Q = 4P\nR is (4P − P)/P × 100 = 300% more than P",
    "exam": "CHSL - 13 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 432,
    "question": "The population of a town becomes 250000 from 100000 in 5 years. What is the approximate compound percentage increase in population per year?",
    "options": [
      "20 percent",
      "10 percent",
      "40 percent",
      "30 percent"
    ],
    "correct": 0,
    "answer": "20 percent",
    "solution": "100000 × (1 + r)^5 = 250000 ⇒ (1 + r)^5 = 2.5\nTry r = 20%: 1.2^5 = 2.488 ≈ 2.5\nRate ≈ 20% per year",
    "exam": "CHSL - 13 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 433,
    "question": "In an election between two candidates, one got 60% of the total valid votes. 90% of the votes were valid. If the total number of votes was 12000, then what was the number of valid votes that the other candidate got?",
    "options": [
      "8840",
      "4320",
      "10800",
      "6200"
    ],
    "correct": 1,
    "answer": "4320",
    "solution": "Valid votes = 90% of 12000 = 10800\nOther candidate = 40% of 10800 = 4320",
    "exam": "CHSL - 13 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 434,
    "question": "Roma spends 25% of her income on food, 15% on children's books and 75% of the remaining income on uniforms. What is the percentage of income she is left with?",
    "options": [
      "35%",
      "20%",
      "15%",
      "19%"
    ],
    "correct": 2,
    "answer": "15%",
    "solution": "After food and books: 100 − 25 − 15 = 60%\nUniforms take 75% of 60% = 45%\nLeft = 60 − 45 = 15%",
    "exam": "CHSL - 14 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 435,
    "question": "A shopkeeper has announced a 25% rebate on the prices of stationery items. If anyone needs to have a rebate of ₹40, then how many stationery items costing ₹32 should be purchased?",
    "options": [
      "5 items",
      "6 items",
      "4 items",
      "3 items"
    ],
    "correct": 0,
    "answer": "5 items",
    "solution": "Rebate per item = 25% of 32 = ₹8\nItems needed = 40/8 = 5",
    "exam": "CHSL - 14 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 436,
    "question": "In an election, a candidate who got 73% of the votes is elected by a majority of 1426 votes. If 20% of votes are invalid, then what is the total number of votes polled?",
    "options": [
      "1878",
      "4824",
      "2865",
      "3875"
    ],
    "correct": 3,
    "answer": "3875",
    "solution": "Majority = 73% − 27% = 46% of valid votes = 1426\nValid votes = 1426/0.46 = 3100\nValid = 80% of total ⇒ total = 3100/0.8 = 3875",
    "exam": "CHSL - 14 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 437,
    "question": "Rajat, Pooja and Abha participate in the election. If the total votes polled are 40,000 and 10% of votes are invalid, Rajat got 36% of valid votes and Pooja got 40% of valid votes, then find the number of votes Abha got.",
    "options": [
      "9245",
      "1024",
      "8640",
      "5760"
    ],
    "correct": 2,
    "answer": "8640",
    "solution": "Valid votes = 90% of 40000 = 36000\nAbha's share = 100 − 36 − 40 = 24%\n24% of 36000 = 8640",
    "exam": "CHSL - 14 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 438,
    "question": "A number is first increased by 16% and then increased by 20%. The number so obtained is now decreased by 40%. The net decrease percentage in the original number is:",
    "options": [
      "16 12/25%",
      "15 9/25%",
      "11 13/25%",
      "13 7/25%"
    ],
    "correct": 0,
    "answer": "16 12/25%",
    "solution": "Final = 1.16 × 1.20 × 0.60 = 0.8352 of the original\nDecrease = 1 − 0.8352 = 16.48%\n16.48% = 16 12/25%",
    "exam": "CHSL - 14 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 439,
    "question": "The population of a certain village increases by 5 per cent annually. Its present population is 8200. After two years the population will be (approximately):",
    "options": [
      "9200",
      "9246",
      "9040",
      "9161"
    ],
    "correct": 2,
    "answer": "9040",
    "solution": "Population after 2 years = 8200 × 1.05²\n= 8200 × 1.1025 = 9040.5 ≈ 9040",
    "exam": "CHSL - 14 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 440,
    "question": "Rajiv scored 20 percent marks in an exam and failed by 25 marks. If he scores 50 percent marks, then he gets 20 marks more than passing marks. What is the passing marks for the exam?",
    "options": [
      "40",
      "35",
      "55",
      "45"
    ],
    "correct": 2,
    "answer": "55",
    "solution": "50% − 20% = 30% of total = 25 + 20 = 45\nTotal marks = 150\nPassing marks = 20% of 150 + 25 = 30 + 25 = 55",
    "exam": "CHSL - 14 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 441,
    "question": "In an exam, a student got 64 marks and still failed by 20 percent marks. If the passing percentage is 40 percent, then what are the maximum marks of the exam?",
    "options": [
      "160",
      "250",
      "200",
      "180"
    ],
    "correct": 2,
    "answer": "200",
    "solution": "Here 'failed by 20 percent' means the score is 20% below the pass mark.\nScore = 80% of 40% = 32% of the maximum\n32% of max = 64 → max = 200",
    "exam": "CHSL - 14 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 442,
    "question": "Student A got 25 marks more than the student B and the marks of A were equal to the 60 percent of the sum of their marks. What are the marks obtained by A and B respectively?",
    "options": [
      "75, 100",
      "75, 50",
      "45, 120",
      "55, 80"
    ],
    "correct": 1,
    "answer": "75, 50",
    "solution": "A = 0.6(A + B) → 0.4A = 0.6B → A = 1.5B\nA − B = 0.5B = 25 → B = 50\nA = 75",
    "exam": "CHSL - 14 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 443,
    "question": "Nakul went to the market to buy groceries. He has some money with him, 20% of which he used to buy wheat flour, 25% of the remaining money is spent on cooking oils. If he is left with Rs.900, then find out total amount of money that Nakul had.",
    "options": [
      "Rs.1,500",
      "Rs.1,200",
      "Rs.1,350",
      "Rs.1,800"
    ],
    "correct": 0,
    "answer": "Rs.1,500",
    "solution": "Money left = x × 0.8 × 0.75 = 0.6x\n0.6x = 900\nx = Rs. 1500",
    "exam": "CHSL - 15 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 444,
    "question": "When a number is successively decreased by 25 percent, 40 percent and 20 percent, then it becomes 32,904. What is that number?",
    "options": [
      "95,600",
      "92,800",
      "91,400",
      "80,500"
    ],
    "correct": 2,
    "answer": "91,400",
    "solution": "Final = x × 0.75 × 0.6 × 0.8 = 0.36x\n0.36x = 32904\nx = 91400",
    "exam": "CHSL - 15 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 445,
    "question": "If price of an apple is reduced by 30 Percent, it enables the customer to buy 5 more apples for Rs.140. Find the reduced rate of apple.",
    "options": [
      "Rs.14",
      "Rs.12",
      "Rs.7",
      "Rs.8.4"
    ],
    "correct": 3,
    "answer": "Rs.8.4",
    "solution": "Money saved = 30% of 140 = Rs. 42\nThis buys 5 extra apples at the reduced rate\nReduced rate = 42 ÷ 5 = Rs. 8.4",
    "exam": "CHSL - 15 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 446,
    "question": "Due to an increase of 20 percent in the price of rice, the consumer decreases his consumption by 5 percent. What is the percentage change in total expenditure?",
    "options": [
      "10 percent",
      "15 percent",
      "12 percent",
      "14 percent"
    ],
    "correct": 3,
    "answer": "14 percent",
    "solution": "Expenditure = price × consumption\nNew expenditure = 1.2 × 0.95 = 1.14 times the old\nChange = 14% increase",
    "exam": "CHSL - 15 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 447,
    "question": "A fruit seller had some watermelons. He sells 45% of the watermelons and still has 495 watermelons left. How many watermelons he originally had?",
    "options": [
      "900",
      "800",
      "400",
      "600"
    ],
    "correct": 0,
    "answer": "900",
    "solution": "Left = 55% of the total = 495.\nTotal = 495/0.55 = 900.",
    "exam": "CHSL - 16 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 448,
    "question": "In an election between two candidates, 85% of the electorate cast their votes. 6% of the votes polled were declared invalid. If the winning candidate secured 60% of the valid votes, how many votes did the winning candidate receive if the number of eligible voters was 10000?",
    "options": [
      "4784",
      "4804",
      "4794",
      "4824"
    ],
    "correct": 2,
    "answer": "4794",
    "solution": "Votes polled = 8500.\nValid votes = 94% of 8500 = 7990.\nWinner = 60% of 7990 = 4794.",
    "exam": "CHSL - 17 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 449,
    "question": "In 2021, Sam received an annual increment in his salary by 40% but due to recession in 2022, the company started taking cost-cutting measures and his salary was reduced by 15%. What was the net change in his salary?",
    "options": [
      "17% increase",
      "19% increase",
      "9% decrease",
      "11% increase"
    ],
    "correct": 1,
    "answer": "19% increase",
    "solution": "Net factor = 1.40 × 0.85 = 1.19\nSo salary rose by 19%",
    "exam": "CHSL - 17 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 450,
    "question": "If an electricity bill is paid before the due date, one gets a reduction of 13% on the amount of the bill. By paying the bill before the due date, Ravi got a reduction of ₹260.39. The amount of his electricity bill (in ₹) was:",
    "options": [
      "2,003",
      "2,580",
      "2,230",
      "2,064"
    ],
    "correct": 0,
    "answer": "2,003",
    "solution": "13% of bill = ₹260.39\nBill = 260.39/0.13 = ₹2,003",
    "exam": "CHSL - 17 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 451,
    "question": "If the numerator of a fraction is increased by 140% and the denominator of the fraction is decreased by 20%, the resultant fraction is 12/7. Find the original fraction.",
    "options": [
      "4/9",
      "4/7",
      "7/6",
      "8/9"
    ],
    "correct": 1,
    "answer": "4/7",
    "solution": "New fraction = 2.4N/(0.8D) = 3 × N/D\n3 × N/D = 12/7\nN/D = 4/7",
    "exam": "CHSL - 17 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 452,
    "question": "On decreasing the price of a fan by 30 percent, its sales increases by 40 percent. What will be the percentage decrease in its revenue?",
    "options": [
      "2 percent decrease",
      "5 percent decrease",
      "8 percent decrease",
      "3 percent decrease"
    ],
    "correct": 0,
    "answer": "2 percent decrease",
    "solution": "Revenue factor = 0.7 × 1.4 = 0.98\nRevenue falls by 2%",
    "exam": "CHSL - 17 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 453,
    "question": "P's income is 250 percent of Q's income and P's expenditure is 180 percent of Q's expenditure. If P's income is 400 percent of Q's expenditure, then what is the respective ratio of P's savings and Q's savings?",
    "options": [
      "8 : 3",
      "11 : 3",
      "11 : 5",
      "5 : 2"
    ],
    "correct": 1,
    "answer": "11 : 3",
    "solution": "Let Q's income = 100, so P's income = 250\nQ's expenditure = 250/4 = 62.5, P's expenditure = 1.8 × 62.5 = 112.5\nP's savings = 137.5, Q's savings = 37.5\nRatio = 137.5 : 37.5 = 11 : 3",
    "exam": "CHSL - 17 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 454,
    "question": "Initial value of a car is Rs. 20000. The value of car depreciated by 20 percent of its initial value each year. What will be its value after 3 years?",
    "options": [
      "Rs. 10560",
      "Rs. 11980",
      "Rs. 9840",
      "Rs. 10240"
    ],
    "correct": 3,
    "answer": "Rs. 10240",
    "solution": "Each year the value falls by 20% of the value at the start of that year\nValue after 3 years = 20000 × 0.8³\n= 20000 × 0.512 = Rs. 10240",
    "exam": "CHSL - 17 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 455,
    "question": "In an examination, 45 percent students passed in history and 60 percent students passed in hindi. If 8 percent students failed in both the subjects, then what percentage students passed in both the subjects?",
    "options": [
      "15 percent",
      "10 percent",
      "13 percent",
      "12 percent"
    ],
    "correct": 2,
    "answer": "13 percent",
    "solution": "Passed in at least one = 100 − 8 = 92%\nPassed in both = 45 + 60 − 92 = 13%",
    "exam": "CHSL - 17 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 456,
    "question": "If the price of a product is first increased by 15% and then decreased by 20%, then what is the percent change in the price?",
    "options": [
      "5% decrease",
      "8% increase",
      "5% increase",
      "8% decrease"
    ],
    "correct": 3,
    "answer": "8% decrease",
    "solution": "Net factor = 1.15 × 0.80 = 0.92\nPrice falls by 8%",
    "exam": "CHSL - 20 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 457,
    "question": "P's income is 150 percent of Q's income and P's expenditure is 60 percent of Q's expenditure. If Q saves 20 percent of his income, then how much percentage does P save of his own income?",
    "options": [
      "68 percent",
      "60 percent",
      "72 percent",
      "75 percent"
    ],
    "correct": 0,
    "answer": "68 percent",
    "solution": "Let Q's income = 100, so Q's expenditure = 80\nP's income = 150, P's expenditure = 0.6 × 80 = 48\nP saves 102 out of 150 = 68%",
    "exam": "CHSL - 20 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 458,
    "question": "The salary of an employee increases consistently by 20% every year. If his salary today is Rs.14,000, what will be his salary after 3 years?",
    "options": [
      "Rs.24,192",
      "Rs.31,200",
      "Rs.42,344",
      "Rs.31,220"
    ],
    "correct": 0,
    "answer": "Rs.24,192",
    "solution": "Salary after 3 years = 14000 × 1.2³\n= 14000 × 1.728\n= Rs. 24,192",
    "exam": "CHSL - 20 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 459,
    "question": "If 70% of (x − y) = 30% of (x + y), then what percent of x is y?",
    "options": [
      "20%",
      "50%",
      "40%",
      "30%"
    ],
    "correct": 2,
    "answer": "40%",
    "solution": "0.7x − 0.7y = 0.3x + 0.3y\n0.4x = y\ny is 40% of x",
    "exam": "CHSL - 20 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 460,
    "question": "Tilak's salary increases by 15% in the first year, decreases by 20% in the second year and increases by 25% in the third year. If Tilak's salary after these three years is Rs.23,000, then find the salary of Tilak in the beginning of these 3 years.",
    "options": [
      "Rs.20,000",
      "Rs.18,000",
      "Rs.15,000",
      "Rs.25,000"
    ],
    "correct": 0,
    "answer": "Rs.20,000",
    "solution": "Overall factor = 1.15 × 0.80 × 1.25 = 1.15\nStarting salary = 23000 ÷ 1.15 = Rs.20,000",
    "exam": "CHSL - 21 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 461,
    "question": "P is 20 percent more than Q and Q is 30 percent less than R. If P is 420, then what is the value of R?",
    "options": [
      "600",
      "500",
      "625",
      "700"
    ],
    "correct": 1,
    "answer": "500",
    "solution": "Q = 420 ÷ 1.2 = 350\nR = 350 ÷ 0.7 = 500",
    "exam": "CHSL - 21 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 462,
    "question": "Raman spends 50 percent of his income. If his income increases by 10 percent and the expenditure also increases by 10 percent, then what will be the percentage increase in his savings?",
    "options": [
      "20 percent",
      "16.66 percent",
      "10 percent",
      "8.33 percent"
    ],
    "correct": 2,
    "answer": "10 percent",
    "solution": "Income 100, expenditure 50, saving 50\nNew income 110, expenditure 55, saving 55\nIncrease = 5/50 × 100 = 10 percent",
    "exam": "CHSL - 21 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 463,
    "question": "If price of rice is increased by 25 percent, then by what percentage consumption of rice should be decreased so that the expenditure incurred on rice gets decreased by 40 percent?",
    "options": [
      "52 percent",
      "43.33 percent",
      "42 percent",
      "48 percent"
    ],
    "correct": 0,
    "answer": "52 percent",
    "solution": "Expenditure = price × consumption\n0.60 = 1.25 × new consumption\nNew consumption = 0.48, so decrease = 52 percent",
    "exam": "CHSL - 21 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 464,
    "question": "Rumi used to save 20% of her income. If her income went up by 30%, while her expenditure went up by 40%, her nominal savings went down by ₹750. Find Rumi's initial income (in ₹).",
    "options": [
      "36,000",
      "37,500",
      "35,000",
      "38,500"
    ],
    "correct": 1,
    "answer": "37,500",
    "solution": "Let income = I; saving = 0.2I, expenditure = 0.8I\nNew income = 1.3I, new expenditure = 1.12I\nNew saving = 0.18I, a fall of 0.02I\n0.02I = 750, so I = 37,500",
    "exam": "CHSL - 7 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 465,
    "question": "Harsha's expenditure is 45% of her income. If the income from the next month is increased by 15% and the amount she saved each month remains the same, then find the percentage increase in her expenditure (rounded off to 2 decimal places).",
    "options": [
      "33.33%",
      "15.00%",
      "45.00%",
      "27.50%"
    ],
    "correct": 0,
    "answer": "33.33%",
    "solution": "Let income = 100: expenditure 45, saving 55\nNew income 115, saving 55, so expenditure = 60\nIncrease = 15/45 × 100 = 33.33%",
    "exam": "CHSL - 7 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 466,
    "question": "Raman spends 75% of his income. If his income increases by 20% and expenditure also increases by 10%, then by what per cent will Raman's savings increase?",
    "options": [
      "35%",
      "40%",
      "50%",
      "45%"
    ],
    "correct": 2,
    "answer": "50%",
    "solution": "Income 100, expenditure 75, savings 25\nNew income 120, new expenditure 82.5, new savings 37.5\nIncrease = 12.5/25 × 100 = 50%",
    "exam": "CHSL - 8 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 467,
    "question": "A spends 68% of his monthly income. If A's monthly income increases by 25% and his monthly saving increases by 15%, then the percentage increase in his monthly expenditure will be:",
    "options": [
      "27 13/17%",
      "29 12/17%",
      "33 7/17%",
      "31 6/17%"
    ],
    "correct": 1,
    "answer": "29 12/17%",
    "solution": "Income 100, expenditure 68, savings 32\nNew income 125, new savings 36.8, so new expenditure 88.2\nIncrease = 20.2/68 × 100 = 29 12/17%",
    "exam": "CHSL - 9 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 468,
    "question": "Ravi initially had a certain number of chocolates, while Bhanu initially had 80% of the number of chocolates that Ravi initially had. Ravi gave 10% of his chocolates to his sister while Bhanu received from his uncle another 35% of the number of chocolates he initially had. If Bhanu finally had 54 chocolates, how many chocolates did Ravi give to his sister?",
    "options": [
      "3",
      "6",
      "5",
      "4"
    ],
    "correct": 2,
    "answer": "5",
    "solution": "Let Ravi have R. Bhanu had 0.8R and finally 0.8R × 1.35 = 1.08R\n1.08R = 54, so R = 50\nRavi gave 10% of 50 = 5",
    "exam": "CHSL - 9 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 469,
    "question": "Aastha spends 15% of her total income on travelling and 20% of the rest income on food and then donates ₹380 and after that, she saves ₹2,000. Find her total income (in ₹).",
    "options": [
      "3,500",
      "3,650",
      "3,800",
      "3,600"
    ],
    "correct": 0,
    "answer": "3,500",
    "solution": "Left after travel and food = x × 0.85 × 0.80 = 0.68x.\n0.68x = 380 + 2000 = 2380.\nx = 2380/0.68 = 3500.",
    "exam": "CHSL - 9 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 470,
    "question": "Two years ago, the population of the city was 5,00,000. If the annual birth rate and the annual death rate are 6% and 3%, respectively, what is the present population of the city?",
    "options": [
      "536440",
      "580440",
      "530450",
      "540550"
    ],
    "correct": 2,
    "answer": "530450",
    "solution": "Net growth = 6% − 3% = 3% per year.\nPopulation = 500000 × 1.03² = 500000 × 1.0609 = 530450.",
    "exam": "CHSL - 9 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 471,
    "question": "A person spent 12% of his salary on groceries, 8% on medicines, 20% on children's school fee and he had a balance of ₹36,000. Find his salary.",
    "options": [
      "₹56,000",
      "₹54,000",
      "₹60,000",
      "₹66,000"
    ],
    "correct": 2,
    "answer": "₹60,000",
    "solution": "Spent = 12 + 8 + 20 = 40%, so balance = 60%.\n60% of salary = 36000, salary = ₹60,000.",
    "exam": "CHSL - 9 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 472,
    "question": "If 20 percent of P is added to 40 percent of Q, then the resultant comes as 80 percent of Q. P is what percentage of Q?",
    "options": [
      "125 percent",
      "200 percent",
      "225 percent",
      "150 percent"
    ],
    "correct": 1,
    "answer": "200 percent",
    "solution": "0.2P + 0.4Q = 0.8Q, so 0.2P = 0.4Q.\nP = 2Q, i.e. 200% of Q.",
    "exam": "CHSL - 9 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 473,
    "question": "20 percent of A's income is equal to 10 percent of B's income. If A's income is Rs. 2550, then what is B's income?",
    "options": [
      "Rs. 5000",
      "Rs. 7650",
      "Rs. 5100",
      "Rs. 4900"
    ],
    "correct": 2,
    "answer": "Rs. 5100",
    "solution": "0.2 × 2550 = 510 = 0.1 × B.\nB = Rs. 5100.",
    "exam": "CHSL - 9 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 474,
    "question": "Out of two numbers, 20 percent of the smaller number is equal to 14 percent of the larger number. If the sum of both the numbers is 8942, then what is the value of the larger number?",
    "options": [
      "4920",
      "5260",
      "5040",
      "5160"
    ],
    "correct": 1,
    "answer": "5260",
    "solution": "0.2S = 0.14L, so S : L = 7 : 10.\nL = 10/17 × 8942 = 5260.",
    "exam": "CHSL - 9 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 475,
    "question": "Instead of increasing a number successively by 20 percent and 30 percent, it is decreased by 22 percent. Resultant value is what percentage of the required correct value?",
    "options": [
      "55 percent",
      "60 percent",
      "48 percent",
      "50 percent"
    ],
    "correct": 3,
    "answer": "50 percent",
    "solution": "Correct value = 1.2 × 1.3 = 1.56 times the number\nWrong value = 0.78 times the number\n0.78 ÷ 1.56 × 100 = 50%",
    "exam": "CHSL - 9 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 476,
    "question": "When a number is increased by 112, it becomes 170% of itself. Find the number.",
    "options": [
      "160",
      "150",
      "200",
      "180"
    ],
    "correct": 0,
    "answer": "160",
    "solution": "The increase is 70% of the number\n0.7x = 112\nx = 160",
    "exam": "MTS - 10 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 477,
    "question": "A defective dining set costing Rs. 10000 is being sold at 10% loss. If the price is further reduced successively by 5%, then the selling price is:",
    "options": [
      "Rs. 8550",
      "Rs. 7850",
      "Rs. 9000",
      "Rs. 9150"
    ],
    "correct": 0,
    "answer": "Rs. 8550",
    "solution": "After 10% loss: 10000 × 0.9 = 9000\nFurther 5% reduction: 9000 × 0.95 = Rs. 8550",
    "exam": "MTS - 10 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 478,
    "question": "If 20 percent of (x + y) = 30 percent of (x − y), then x is what percentage of y?",
    "options": [
      "0.5 percent",
      "5 percent",
      "500 percent",
      "50 percent"
    ],
    "correct": 2,
    "answer": "500 percent",
    "solution": "0.2x + 0.2y = 0.3x − 0.3y\n0.5y = 0.1x, so x = 5y\nx is 500% of y",
    "exam": "MTS - 10 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 479,
    "question": "If price is decreased by 25 percent, then by how much percentage consumption should be increased, so that the expenditure remains the same?",
    "options": [
      "20 percent",
      "40 percent",
      "37.5 percent",
      "33.33 percent"
    ],
    "correct": 3,
    "answer": "33.33 percent",
    "solution": "New price = 3/4 of old\nConsumption must become 4/3 of old\nIncrease = 1/3 = 33.33%",
    "exam": "MTS - 11 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 480,
    "question": "If A is 6 times more than B, then B is what percentage less than A?",
    "options": [
      "33.33 percent",
      "28.56 percent",
      "14.28 percent",
      "85.71 percent"
    ],
    "correct": 3,
    "answer": "85.71 percent",
    "solution": "6 times more than B means A = B + 6B = 7B\nB is less than A by 6B\n6/7 × 100 = 85.71%",
    "exam": "MTS - 11 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 481,
    "question": "If 30 percent of 600 is 60 percent more than A, then what is the value of A?",
    "options": [
      "133.33",
      "125",
      "112.5",
      "118.25"
    ],
    "correct": 2,
    "answer": "112.5",
    "solution": "30% of 600 = 180\n1.6 × A = 180\nA = 112.5",
    "exam": "MTS - 11 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 482,
    "question": "If Rita's salary increases by 5% in the first year and by 2% in the next year, then what is the net percentage increase in her salary after two years?",
    "options": [
      "6.1%",
      "5.1%",
      "8.1%",
      "7.1%"
    ],
    "correct": 3,
    "answer": "7.1%",
    "solution": "Net change = 5 + 2 + (5 × 2)/100\n= 7.1%",
    "exam": "MTS - 11 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 483,
    "question": "The price of a bed is first increased by 32% and later on decreased by 20% due to reduction in sales. Find the net percentage change in the final price of the bed.",
    "options": [
      "5.6%",
      "6.2%",
      "7.5%",
      "4.9%"
    ],
    "correct": 0,
    "answer": "5.6%",
    "solution": "Net factor = 1.32 × 0.80 = 1.056\nNet change = 5.6% increase",
    "exam": "MTS - 11 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 484,
    "question": "If 40 percent of x = 25 percent of 20, then what is the value of x?",
    "options": [
      "22.5",
      "12.5",
      "17.5",
      "20"
    ],
    "correct": 1,
    "answer": "12.5",
    "solution": "25% of 20 = 5\n0.4x = 5, so x = 12.5",
    "exam": "MTS - 12 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 485,
    "question": "While measuring a line segment of length 10 cm, it was measured 10.2 cm by mistake, what is the percent error in measurement?",
    "options": [
      "1%",
      "0.5%",
      "0.2%",
      "2%"
    ],
    "correct": 3,
    "answer": "2%",
    "solution": "Error = 10.2 − 10 = 0.2 cm\nPercent error = 0.2/10 × 100 = 2%",
    "exam": "MTS - 12 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 486,
    "question": "The population of a village decreases at the rate of 40% per annum. If its population 2 years ago was 15,000, then find the present population?",
    "options": [
      "5400",
      "3500",
      "4450",
      "4400"
    ],
    "correct": 0,
    "answer": "5400",
    "solution": "Each year the population becomes 60% of the previous year\nPresent = 15000 × 0.6 × 0.6 = 5400",
    "exam": "MTS - 12 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 487,
    "question": "The price of bike is Rs. 7000 last year. The price increased by 10% this year. What is the price of bike this year?",
    "options": [
      "Rs. 7400",
      "Rs. 7700",
      "Rs. 7600",
      "Rs. 7500"
    ],
    "correct": 1,
    "answer": "Rs. 7700",
    "solution": "Increase = 10% of 7000 = 700\nNew price = Rs. 7700",
    "exam": "MTS - 12 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 488,
    "question": "The monthly income of a person was ₹27,000 and his monthly expenditure was ₹18,000. In the next year, his income increased by 28% and his expenditure increased by 14%. Find the percentage increase in his savings.",
    "options": [
      "51.5%",
      "61.5%",
      "56%",
      "50.5%"
    ],
    "correct": 2,
    "answer": "56%",
    "solution": "Old savings = 27000 − 18000 = 9000\nNew income = 34560, new expenditure = 20520, new savings = 14040\nIncrease = 5040/9000 × 100 = 56%",
    "exam": "MTS - 12 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 489,
    "question": "If due to a 12% decrease in the price of sugar, Akshat can buy 7 kg more sugar for ₹1,200, then find the actual price (in ₹) of sugar. (Rounded off to 2 decimal places)",
    "options": [
      "23.38",
      "28.25",
      "25.79",
      "26.35"
    ],
    "correct": 0,
    "answer": "23.38",
    "solution": "Money saved = 12% of 1200 = 144, which buys 7 kg at the new price\nNew price = 144/7 ≈ 20.571 per kg\nActual price = 20.571 ÷ 0.88 ≈ ₹23.38 per kg",
    "exam": "MTS - 12 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 490,
    "question": "A number is increased by 30% and then the increased number is decreased by 30%. The net increase or decrease is:",
    "options": [
      "12% increase",
      "9% decrease",
      "15% decrease",
      "30% increase"
    ],
    "correct": 1,
    "answer": "9% decrease",
    "solution": "Net factor = 1.3 × 0.7 = 0.91.\nSo a 9% decrease.",
    "exam": "MTS - 13 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 491,
    "question": "A man multiplied a number by 8/5 instead of 5/8, what is the percentage error in the calculation?",
    "options": [
      "124%",
      "162%",
      "156%",
      "100%"
    ],
    "correct": 2,
    "answer": "156%",
    "solution": "Error = 8/5 − 5/8 = 39/40 (per unit of the number).\nPercentage error = (39/40) ÷ (5/8) × 100 = 39/25 × 100 = 156%.",
    "exam": "MTS - 13 Jun 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 492,
    "question": "Vikas gave 3 examinations. The respective ratio of marks scored by him in the 3 examinations is 3 : 5 : 6. The respective ratio of maximum marks of the 3 examination is 7 : 11 : 10. If he scored 50 percent marks in total, then in how many examination has he scored marks more than 50 percent?",
    "options": [
      "None",
      "1",
      "3",
      "2"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "Marks = 3k, 5k, 6k; maximum = 7m, 11m, 10m.\n14k = 50% of 28m, so k = m.\nPercentages: 3/7 ≈ 42.9%, 5/11 ≈ 45.5%, 6/10 = 60%.\nOnly 1 exam is above 50%.",
    "exam": "MTS - 13 Jun 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 493,
    "question": "If 60 is subtracted from 30 percent of a number, then the result is 120. What is the value of the number?",
    "options": [
      "550",
      "600",
      "700",
      "630"
    ],
    "correct": 1,
    "answer": "600",
    "solution": "0.3x − 60 = 120, so 0.3x = 180.\nx = 600.",
    "exam": "MTS - 13 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 494,
    "question": "A family spends 20% of its monthly income on house rent. Out of the remaining amount, the family spends 50% on household expenditure and 20% on children's education. If after doing so, its monthly saving is ₹6,600, then what is the total monthly income of the family?",
    "options": [
      "₹25,000",
      "₹27,500",
      "₹30,000",
      "₹28,000"
    ],
    "correct": 1,
    "answer": "₹27,500",
    "solution": "After rent, 80% remains; 30% of that is saved.\nSaving = 0.8 × 0.3 = 0.24 of income.\nIncome = 6600 ÷ 0.24 = ₹27,500.",
    "exam": "MTS - 13 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 495,
    "question": "A number decreased by 75/2 % gives 378. What is the number?",
    "options": [
      "606.4",
      "608.0",
      "603.2",
      "604.8"
    ],
    "correct": 3,
    "answer": "604.8",
    "solution": "75/2 % = 37.5%, so 62.5% of the number = 378.\nNumber = 378 ÷ 0.625 = 604.8.",
    "exam": "MTS - 13 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 496,
    "question": "Three years ago, the value of car was ₹2,50,000. If the value depreciates by 6% every year, its value now is:",
    "options": [
      "₹2,04,676",
      "₹2,07,646",
      "₹2,07,466",
      "₹2,04,766"
    ],
    "correct": 1,
    "answer": "₹2,07,646",
    "solution": "Value now = 250000 × 0.94³.\n0.94³ = 0.830584.\nValue = ₹2,07,646.",
    "exam": "MTS - 13 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 497,
    "question": "The price of a bottle is first increased by 15% and later the price was decreased by 24% due to a reduction in sales. Find the net percentage change in the final price of the bottle.",
    "options": [
      "Decrease of 13.9%",
      "Decrease of 12.6%",
      "Increase of 13.9%",
      "Increase of 12.6%"
    ],
    "correct": 1,
    "answer": "Decrease of 12.6%",
    "solution": "Net change = 15 − 24 + (15 × −24)/100 = −9 − 3.6 = −12.6%\nSo a decrease of 12.6%",
    "exam": "MTS - 13 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 498,
    "question": "When 20 percent of a number is added to 160, then the result is that number only. What is the value of the number?",
    "options": [
      "160",
      "150",
      "200",
      "240"
    ],
    "correct": 2,
    "answer": "200",
    "solution": "x = 160 + 0.2x\n0.8x = 160 → x = 200",
    "exam": "MTS - 14 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 499,
    "question": "In an exam, out of total number of appeared students 87 percent students passed, and 3250 students failed. What is the total number of students appeared in the exam?",
    "options": [
      "22500",
      "25000",
      "28000",
      "26800"
    ],
    "correct": 1,
    "answer": "25000",
    "solution": "Failed = 100 − 87 = 13%\n13% = 3250 → 1% = 250\nTotal = 250 × 100 = 25000",
    "exam": "MTS - 14 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 500,
    "question": "P is 20 percent more than Q. Q is how much percentage less than P?",
    "options": [
      "14.28 percent",
      "33.33 percent",
      "16.66 percent",
      "8.33 percent"
    ],
    "correct": 2,
    "answer": "16.66 percent",
    "solution": "Q = 100, P = 120\nQ is less by 20/120 × 100 = 16.66%",
    "exam": "MTS - 14 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 501,
    "question": "Rickey spends 35% of his salary on groceries, 15% on loans, 14% on electricity bills and 6% on miscellaneous. If his savings at the end of a month are ₹2,400, then his salary per month (in ₹) is:",
    "options": [
      "8,000",
      "5,828",
      "4,000",
      "6,000"
    ],
    "correct": 0,
    "answer": "8,000",
    "solution": "Spent = 35 + 15 + 14 + 6 = 70%, so savings = 30%\n30% = 2400 → salary = 2400 ÷ 0.3 = ₹8,000",
    "exam": "MTS - 14 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 502,
    "question": "Suresh could save 20% of his income. But 4 years later, when his income increased by 40%, he could save the same amount only as before. By how much percentage did his expenditure increase?",
    "options": [
      "23%",
      "50%",
      "22%",
      "45%"
    ],
    "correct": 1,
    "answer": "50%",
    "solution": "Income 100: saving 20, expenditure 80\nNew income 140, saving 20 → expenditure 120\nIncrease = 40/80 × 100 = 50%",
    "exam": "MTS - 14 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 503,
    "question": "The salaries of P and Q together amount to ₹6,40,000. P and Q save 60% and 40%, respectively, of their individual salaries. If their expenditures are the same, then what is the ratio of P's salary to Q's salary?",
    "options": [
      "4 : 3",
      "2 : 3",
      "3 : 2",
      "3 : 4"
    ],
    "correct": 2,
    "answer": "3 : 2",
    "solution": "P spends 40% and Q spends 60% of salary.\n0.4P = 0.6Q.\nP : Q = 0.6 : 0.4 = 3 : 2",
    "exam": "MTS - 14 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 504,
    "question": "If 3/5 of 80 percent of a number is 450, then what is the number?",
    "options": [
      "810.8",
      "925.5",
      "937.5",
      "945.8"
    ],
    "correct": 2,
    "answer": "937.5",
    "solution": "3/5 × 0.8 = 0.48 of the number = 450.\nNumber = 450 ÷ 0.48 = 937.5",
    "exam": "MTS - 15 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 505,
    "question": "If P = 400 and Q = 600, then P is how much percentage less than Q?",
    "options": [
      "22.2 percent",
      "42.5 percent",
      "33.33 percent",
      "50 percent"
    ],
    "correct": 2,
    "answer": "33.33 percent",
    "solution": "Difference = 200.\nPercentage less = 200/600 × 100 = 33.33%",
    "exam": "MTS - 15 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 506,
    "question": "Population of a town increases at the rate of 20 percent per annum. If the population of town will be 69,120 after 2 years, then what is the present population of the town?",
    "options": [
      "48000",
      "42000",
      "40000",
      "36000"
    ],
    "correct": 0,
    "answer": "48000",
    "solution": "Present × 1.2 × 1.2 = 69120.\nPresent = 69120 ÷ 1.44 = 48000",
    "exam": "MTS - 15 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 507,
    "question": "A number is increased by 20% and then the increased number is decreased by 20%. The net increase or decrease is :",
    "options": [
      "Decrease 2%",
      "increase 4%",
      "Increase 2%",
      "Decrease 4%"
    ],
    "correct": 3,
    "answer": "Decrease 4%",
    "solution": "Net factor = 1.2 × 0.8 = 0.96.\nNet change = 4% decrease",
    "exam": "MTS - 15 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 508,
    "question": "The population of a city decreased from 156940 to 141246 due to breakout of pandemic. What is the percentage decrease in population?",
    "options": [
      "8%",
      "10%",
      "12%",
      "15%"
    ],
    "correct": 1,
    "answer": "10%",
    "solution": "Decrease = 156940 − 141246 = 15694.\n% decrease = 15694/156940 × 100 = 10%",
    "exam": "MTS - 15 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 509,
    "question": "If A is 20 percent less than B, then B is how much percentage more than A?",
    "options": [
      "33.33 percent",
      "50 percent",
      "20 percent",
      "25 percent"
    ],
    "correct": 3,
    "answer": "25 percent",
    "solution": "Let B = 100, A = 80.\nB is 20 more than A: 20/80 × 100 = 25%",
    "exam": "MTS - 15 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 510,
    "question": "What is the value of 25 percent of 40 percent of (2/7) of 2100?",
    "options": [
      "40",
      "60",
      "50",
      "45"
    ],
    "correct": 1,
    "answer": "60",
    "solution": "2/7 of 2100 = 600\n40% of 600 = 240\n25% of 240 = 60",
    "exam": "MTS - 15 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 511,
    "question": "If x percent of x is 256, then what is the value of x?",
    "options": [
      "180",
      "200",
      "150",
      "160"
    ],
    "correct": 3,
    "answer": "160",
    "solution": "x × x/100 = 256\nx² = 25600\nx = 160",
    "exam": "MTS - 16 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 512,
    "question": "Price of 1 kg of rice is increased by 50 percent and the old price of the rice is Rs. 60. What is the new price of the rice per kg?",
    "options": [
      "Rs. 90",
      "Rs. 80",
      "Rs. 60",
      "Rs. 72"
    ],
    "correct": 0,
    "answer": "Rs. 90",
    "solution": "New price = 60 × 1.5\n= Rs. 90",
    "exam": "MTS - 16 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 513,
    "question": "If A = 8X and B = 6X, then A is how much percentage more than B?",
    "options": [
      "50 percent",
      "66.6 percent",
      "100 percent",
      "33.33 percent"
    ],
    "correct": 3,
    "answer": "33.33 percent",
    "solution": "A − B = 2X\nPercentage more = 2X/6X × 100 = 33.33%",
    "exam": "MTS - 16 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 514,
    "question": "A number is increased by 20% and then decreased by 20%. What is the net percent change in the number?",
    "options": [
      "4% increase",
      "4% decrease",
      "5% increase",
      "5% decrease"
    ],
    "correct": 1,
    "answer": "4% decrease",
    "solution": "Net change = 20 − 20 − (20 × 20)/100\n= −4%, i.e. 4% decrease",
    "exam": "MTS - 16 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 515,
    "question": "The annual salary of Aniket increased from Rs.1000000 to Rs.1400000. What is the percent increase?",
    "options": [
      "14%",
      "40%",
      "20%",
      "4%"
    ],
    "correct": 1,
    "answer": "40%",
    "solution": "Increase = 400000\nPercent increase = 400000/1000000 × 100 = 40%",
    "exam": "MTS - 16 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 516,
    "question": "After selling 4% of a quantity of sugar, 6 kg of sugar remains. Find the total quantity of sugar.",
    "options": [
      "7 kg",
      "6.25 kg",
      "11.11 kg",
      "5.25 kg"
    ],
    "correct": 1,
    "answer": "6.25 kg",
    "solution": "Remaining = 96% of total = 6 kg\nTotal = 6 ÷ 0.96 = 6.25 kg",
    "exam": "MTS - 16 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 517,
    "question": "225 percent of 80 percent of 80 = ______.",
    "options": [
      "156",
      "132",
      "144",
      "138"
    ],
    "correct": 2,
    "answer": "144",
    "solution": "80% of 80 = 64\n225% of 64 = 2.25 × 64 = 144",
    "exam": "MTS - 16 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 518,
    "question": "A number is increased by 5% and then the increased number is decreased by 5%. What is net increase or decrease percent?",
    "options": [
      "0.25% decrease",
      "0.75% increase",
      "1% increase",
      "0.50% decrease"
    ],
    "correct": 0,
    "answer": "0.25% decrease",
    "solution": "Net change = 5 − 5 − (5 × 5)/100 = −0.25%\nSo a 0.25% decrease",
    "exam": "MTS - 17 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 519,
    "question": "If a number A is 40 percent less than another number B and B is 20 percent more than 100, then what is the value of A?",
    "options": [
      "58",
      "84",
      "72",
      "66"
    ],
    "correct": 2,
    "answer": "72",
    "solution": "B = 100 × 1.2 = 120\nA = 120 × 0.6 = 72",
    "exam": "MTS - 17 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 520,
    "question": "In a class, if 55% of the students are boys and the number of girls is 90, then find the number of boys.",
    "options": [
      "135",
      "120",
      "198",
      "110"
    ],
    "correct": 3,
    "answer": "110",
    "solution": "Girls = 45% = 90, so total = 200\nBoys = 200 − 90 = 110",
    "exam": "MTS - 17 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 521,
    "question": "If the salary of A is 60% less than that of B, then by how much percent is the salary of B more than that of A?",
    "options": [
      "60%",
      "40%",
      "150%",
      "120%"
    ],
    "correct": 2,
    "answer": "150%",
    "solution": "Let B = 100, then A = 40\nB is more by 60\n60/40 × 100 = 150%",
    "exam": "MTS - 18 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 522,
    "question": "60 percent of 40 percent of a number is equal to 150. What is the 20 percent of that number?",
    "options": [
      "175",
      "145",
      "200",
      "125"
    ],
    "correct": 3,
    "answer": "125",
    "solution": "0.6 × 0.4 × N = 0.24N = 150\nN = 625\n20% of 625 = 125",
    "exam": "MTS - 18 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 523,
    "question": "Two successive price increases of 15% and 40% of an article are equivalent to a single price increase of:",
    "options": [
      "61%",
      "52%",
      "55%",
      "60%"
    ],
    "correct": 0,
    "answer": "61%",
    "solution": "Net change = a + b + ab/100\n= 15 + 40 + (15 × 40)/100 = 55 + 6 = 61%",
    "exam": "MTS - 18 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 524,
    "question": "A is 5 times of B. B is how much percentage less than A?",
    "options": [
      "80 percent",
      "60 percent",
      "52.5 percent",
      "83.33 percent"
    ],
    "correct": 0,
    "answer": "80 percent",
    "solution": "Let B = 1, A = 5\nB is less by (5 − 1)/5 × 100 = 80%",
    "exam": "MTS - 19 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 525,
    "question": "The population of a small town decreased from 18,000 to 15,000 due to an epidemic. Find the percentage decrease in the population.",
    "options": [
      "16.99%",
      "17%",
      "16.66%",
      "16.5%"
    ],
    "correct": 2,
    "answer": "16.66%",
    "solution": "Decrease = 18000 − 15000 = 3000\nPercentage = 3000/18000 × 100 = 16.66%",
    "exam": "MTS - 19 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 526,
    "question": "The current population of the town is 68,000. The population increases by 10 percent in the first year and decreases by 5% in the second year. Find the population after 2 years.",
    "options": [
      "71,060",
      "68,500",
      "69,000",
      "70,100"
    ],
    "correct": 0,
    "answer": "71,060",
    "solution": "After year 1: 68000 × 1.10 = 74800\nAfter year 2: 74800 × 0.95 = 71060",
    "exam": "MTS - 19 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 527,
    "question": "The sum of the two numbers is 400. If the bigger number is decreased by 16% and the smaller number is increased by 16%, then the numbers obtained are equal. Find the smaller number.",
    "options": [
      "168",
      "152",
      "144",
      "170"
    ],
    "correct": 0,
    "answer": "168",
    "solution": "0.84 × B = 1.16 × S, so B : S = 116 : 84 = 29 : 21\nS = 400 × 21/50 = 168",
    "exam": "MTS - 19 Jun 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 528,
    "question": "In an office 70% of the staff is male, 70% of the males and 30% of the females voted for Anuj. Find the percentage of the people who voted for Anuj.",
    "options": [
      "56%",
      "58%",
      "52%",
      "54%"
    ],
    "correct": 1,
    "answer": "58%",
    "solution": "Males voting = 70% of 70% = 49%\nFemales voting = 30% of 30% = 9%\nTotal = 58%",
    "exam": "MTS - 19 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 529,
    "question": "If the price of a book first increased by 18% and then decreased by 18%. What is the net change in the price of the book?",
    "options": [
      "18% increase",
      "3.24% decrease",
      "No change",
      "18% decrease"
    ],
    "correct": 1,
    "answer": "3.24% decrease",
    "solution": "Net change = 18 − 18 − (18 × 18)/100\n= −3.24%, i.e. a 3.24% decrease",
    "exam": "MTS - 19 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 530,
    "question": "If the price of onion increases from Rs. 60/kg to Rs. 75/kg, then by what percentage a household should decrease the consumption of onion so that expenditure remains same?",
    "options": [
      "40 percent",
      "25 percent",
      "20 percent",
      "30 percent"
    ],
    "correct": 2,
    "answer": "20 percent",
    "solution": "Price rises by 15 on 60\nRequired cut = increase ÷ new price = 15/75 × 100\n= 20%",
    "exam": "MTS - 19 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 531,
    "question": "If the first number is 20% less than the third number and the ratio of the second to the third number is 7 : 10, then the average of the first and the third number is how much per cent more than the second number?",
    "options": [
      "26 4/7",
      "28 2/7",
      "28 4/7",
      "24 2/7"
    ],
    "correct": 2,
    "answer": "28 4/7",
    "solution": "Let third = 10, so first = 8 and second = 7\nAverage of first and third = (8 + 10) ÷ 2 = 9\nExcess over second = (9 − 7) ÷ 7 × 100 = 200/7 = 28 4/7%",
    "exam": "MTS - 1 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 532,
    "question": "The price of a fan is first decreased by 28% and then increased by 35%. If the resulting price is ₹1,215, find the original price of the fan.",
    "options": [
      "₹1,250",
      "₹1,520",
      "₹2,150",
      "₹1,052"
    ],
    "correct": 0,
    "answer": "₹1,250",
    "solution": "Net factor = 0.72 × 1.35 = 0.972\nOriginal price = 1215 ÷ 0.972 = ₹1,250",
    "exam": "MTS - 1 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 533,
    "question": "The income of X is 12% more than that of Y. By how much per cent is Y's income less than that of X?",
    "options": [
      "10 4/7%",
      "10 3/7%",
      "10 5/7%",
      "10 2/7%"
    ],
    "correct": 2,
    "answer": "10 5/7%",
    "solution": "Let Y = 100, then X = 112\nY is less by 12/112 × 100 = 75/7%\n= 10 5/7%",
    "exam": "MTS - 1 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 534,
    "question": "If 50 percent of a number is 80, then what will be the 250 percent of that number?",
    "options": [
      "400",
      "360",
      "440",
      "480"
    ],
    "correct": 0,
    "answer": "400",
    "solution": "Number = 80 ÷ 0.5 = 160\n250% of 160 = 400",
    "exam": "MTS - 20 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 535,
    "question": "What is the value of 32 percent of 75 percent of 7800?",
    "options": [
      "1952",
      "2042",
      "1872",
      "1850"
    ],
    "correct": 2,
    "answer": "1872",
    "solution": "75% of 7800 = 5850\n32% of 5850 = 1872",
    "exam": "MTS - 20 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 536,
    "question": "In an examination out of 6000 students 60% boys and 90% girls are passed. If total pass percentage was 65%, then what would be the number of boys?",
    "options": [
      "3500",
      "5000",
      "4500",
      "5500"
    ],
    "correct": 1,
    "answer": "5000",
    "solution": "Total passed = 65% of 6000 = 3900\nLet boys = b: 0.6b + 0.9(6000 − b) = 3900\n5400 − 0.3b = 3900, so b = 5000",
    "exam": "MTS - 20 Jun 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 537,
    "question": "A saves 18% of his income. If his income increases by 41% and he still saves the same amount, find the percentage increase in his expenditure.",
    "options": [
      "60%",
      "35%",
      "50%",
      "40%"
    ],
    "correct": 2,
    "answer": "50%",
    "solution": "Let income = 100: saving 18, expenditure 82\nNew income = 141, saving 18, expenditure 123\nIncrease = 41/82 × 100 = 50%",
    "exam": "MTS - 2 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 538,
    "question": "If 33.33% of a number is added to 16, then the result is the number itself. Find the number.",
    "options": [
      "30",
      "33",
      "36",
      "24"
    ],
    "correct": 3,
    "answer": "24",
    "solution": "33.33% = 1/3\nx/3 + 16 = x → 2x/3 = 16\nx = 24",
    "exam": "MTS - 2 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 539,
    "question": "Two successive price decreases of 20% and 30% of an article are equivalent to a single price decrease of:",
    "options": [
      "50%",
      "44%",
      "25%",
      "40%"
    ],
    "correct": 1,
    "answer": "44%",
    "solution": "Price after both = 0.8 × 0.7 = 0.56 of original\nSingle decrease = 1 − 0.56 = 0.44 = 44%",
    "exam": "MTS - 3 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 540,
    "question": "Let a bag contain 2kg of sugar and 3kg of salt. What percent of total is occupied by sugar?",
    "options": [
      "35 %",
      "30 %",
      "50 %",
      "40 %"
    ],
    "correct": 3,
    "answer": "40 %",
    "solution": "Total = 2 + 3 = 5 kg\nSugar % = 2/5 × 100 = 40%",
    "exam": "MTS - 4 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 541,
    "question": "The price of rice increased by 10%. By how much should we reduce the consumption, so that the expenditure does not increase on rice?",
    "options": [
      "100/11%",
      "300/7%",
      "50/3%",
      "51/7%"
    ],
    "correct": 0,
    "answer": "100/11%",
    "solution": "Reduction % = 10/(100 + 10) × 100\n= 1000/110 = 100/11%",
    "exam": "MTS - 4 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 542,
    "question": "When the price of an article was increased by 5% its sale reduced by 10%. What was net effect on the revenue?",
    "options": [
      "5% increase",
      "5.5% decrease",
      "5.5% increase",
      "5% decrease"
    ],
    "correct": 1,
    "answer": "5.5% decrease",
    "solution": "Revenue = price × sale\nNew revenue = 1.05 × 0.90 = 0.945 of old\nNet effect = 5.5% decrease",
    "exam": "MTS - 4 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 543,
    "question": "A college student spends 75% of his pocket money. When the pocket money increased by 20%, the expenditure also increased by 15%. What is the increase in the savings?",
    "options": [
      "25%",
      "55%",
      "35%",
      "45%"
    ],
    "correct": 2,
    "answer": "35%",
    "solution": "Let pocket money = 100; spend 75, save 25\nNew pocket money = 120, new spend = 75 × 1.15 = 86.25\nNew saving = 33.75\nIncrease = 8.75/25 × 100 = 35%",
    "exam": "MTS - 4 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 544,
    "question": "Vikram saves 13% of his monthly salary. If his monthly expenditure is ₹5,220, then his monthly savings is:",
    "options": [
      "₹680",
      "₹580",
      "₹349",
      "₹780"
    ],
    "correct": 3,
    "answer": "₹780",
    "solution": "Expenditure = 87% of salary = 5220\nSalary = ₹6,000\nSavings = 13% of 6000 = ₹780",
    "exam": "MTS - 4 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 545,
    "question": "During the first year, the population of a town increased by 10% and during the next year, the population decreased by 10%. If the total population of the town was 19,800 at the end of the second year, find the population size at the beginning of the first year.",
    "options": [
      "20,800",
      "21,000",
      "20,000",
      "21,800"
    ],
    "correct": 2,
    "answer": "20,000",
    "solution": "P × 1.1 × 0.9 = 19800\nP × 0.99 = 19800\nP = 20,000",
    "exam": "MTS - 4 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 546,
    "question": "The strength of a school increases and decreases every alternate year by 20%. It started with an increase in the year 2015 and the initial strength was 3000. Find the strength of the school in the year 2017 and also the percentage of increase in strength, respectively.",
    "options": [
      "3456, 15.2%",
      "4456, 14.2%",
      "4556, 17.2%",
      "3556, 16.2%"
    ],
    "correct": 0,
    "answer": "3456, 15.2%",
    "solution": "2015: 3000 × 1.2 = 3600\n2016: 3600 × 0.8 = 2880\n2017: 2880 × 1.2 = 3456\nIncrease = 456/3000 × 100 = 15.2%",
    "exam": "MTS - 5 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 547,
    "question": "A contractor reduces the working time of a week (Monday to Saturday) from 48 hours to 36 hours for his workers without changing the payment. What is the percentage increase in the hourly rate?",
    "options": [
      "30 1/3%",
      "33 1/3%",
      "67 2/3%",
      "70 2/3%"
    ],
    "correct": 1,
    "answer": "33 1/3%",
    "solution": "Same pay, so hourly rate is inversely proportional to hours\nNew rate/old rate = 48/36 = 4/3\nIncrease = 1/3 = 33 1/3%",
    "exam": "MTS - 5 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 548,
    "question": "A spends 20% of the daily income. If the expenditure is ₹250, then the daily income is:",
    "options": [
      "₹800",
      "₹1,250",
      "₹2,500",
      "₹1,500"
    ],
    "correct": 1,
    "answer": "₹1,250",
    "solution": "20% of income = 250\nIncome = 250 × 100/20 = ₹1,250",
    "exam": "MTS - 6 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 549,
    "question": "A is 25% more than B, and B is 40% less than C. If C is 20% more than D, then by what percentage is A less than D?",
    "options": [
      "12%",
      "5%",
      "15%",
      "10%"
    ],
    "correct": 3,
    "answer": "10%",
    "solution": "Let D = 100, so C = 120\nB = 60% of 120 = 72\nA = 1.25 × 72 = 90\nA is 10% less than D",
    "exam": "MTS - 6 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 550,
    "question": "The income of a person first increases by 25% and then decreases by 25%. What % is the new income of the original income?",
    "options": [
      "91 1/4 %",
      "93 3/4 %",
      "95 3/4 %",
      "92 1/4 %"
    ],
    "correct": 1,
    "answer": "93 3/4 %",
    "solution": "New income = 1.25 × 0.75 = 0.9375 of original\n= 93.75% = 93 3/4 %",
    "exam": "MTS - 6 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 551,
    "question": "What is the single equivalent price increase for two successive price increase of 5% and 8% on an item?",
    "options": [
      "13.4%",
      "12.5%",
      "14.2%",
      "15.5%"
    ],
    "correct": 0,
    "answer": "13.4%",
    "solution": "Net change = a + b + ab/100\n= 5 + 8 + 40/100 = 13.4%",
    "exam": "MTS - 8 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 552,
    "question": "840 is what percentage of 1500?",
    "options": [
      "64 percent",
      "56 percent",
      "62 percent",
      "57 percent"
    ],
    "correct": 1,
    "answer": "56 percent",
    "solution": "840/1500 × 100\n= 56 percent",
    "exam": "MTS - 8 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 553,
    "question": "48 is how much percent of 84?",
    "options": [
      "103/17 %",
      "100/11 %",
      "51/7 %",
      "400/7 %"
    ],
    "correct": 3,
    "answer": "400/7 %",
    "solution": "48/84 × 100 = 4/7 × 100\n= 400/7 %",
    "exam": "MTS - 8 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 554,
    "question": "If the price of a product is decreased by 50%, then increased by 50% and then again increased by 50%, what is the net increase percentage in the price?",
    "options": [
      "13.5%",
      "11.5%",
      "12.5%",
      "9.5%"
    ],
    "correct": 2,
    "answer": "12.5%",
    "solution": "Final price = 0.5 × 1.5 × 1.5 = 1.125 of original\nNet increase = 12.5%",
    "exam": "MTS - 8 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 555,
    "question": "The income of a company increases 25% per annum. If its income is ₹26,64,000 in the year 1999 what was its income in the year 1997?",
    "options": [
      "₹16,50,000",
      "₹17,04,960",
      "₹15,50,000",
      "₹17,50,000"
    ],
    "correct": 1,
    "answer": "₹17,04,960",
    "solution": "Two years of 25% growth: factor = 1.25² = 1.5625\nIncome in 1997 = 2664000 ÷ 1.5625\n= ₹17,04,960",
    "exam": "MTS - 8 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 556,
    "question": "The price of a commodity increased from ₹200 to ₹250. What is the percentage increase in price?",
    "options": [
      "27%",
      "20%",
      "25%",
      "22%"
    ],
    "correct": 2,
    "answer": "25%",
    "solution": "Increase = 250 − 200 = 50\n% increase = 50/200 × 100 = 25%",
    "exam": "MTS - 8 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 557,
    "question": "A number is first increased by 12% and then decreased by 12%. The change in number is:",
    "options": [
      "1.44% increase",
      "12% increase",
      "12% decrease",
      "1.44% decrease"
    ],
    "correct": 3,
    "answer": "1.44% decrease",
    "solution": "Net change = 12 − 12 − (12 × 12)/100\n= −1.44%\nSo a 1.44% decrease",
    "exam": "MTS - 9 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 558,
    "question": "Manisha has Rs. 8000 in her wallet. Then she increased it by 10%. Now she spent 5% of it. The final value of money in her wallet will be how much percent greater than the initial amount?",
    "options": [
      "5%",
      "6%",
      "4.5%",
      "5.5%"
    ],
    "correct": 2,
    "answer": "4.5%",
    "solution": "After 10% increase: 8000 × 1.1 = 8800\nAfter spending 5%: 8800 × 0.95 = 8360\nIncrease = 360/8000 × 100 = 4.5%",
    "exam": "MTS - 9 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 559,
    "question": "Three siblings, Kamal, Roopa and Drishti, have different amounts of money totalling ₹66000. On a special day they decide to go shopping and spend 54%, 40% and 66 2/3% of their individual money respectively. If the ratio of their remaining money after shopping is 23 : 33 : 20, how much money did Drishti have before shopping?",
    "options": [
      "₹20000",
      "₹22000",
      "₹24000",
      "₹26000"
    ],
    "correct": 2,
    "answer": "₹24000",
    "solution": "Remaining: 0.46K : 0.60R : D/3 = 23 : 33 : 20\nK = 50k, R = 55k, D = 60k\n165k = 66000 → k = 400\nDrishti = 60 × 400 = ₹24000",
    "exam": "CGL - 10 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 560,
    "question": "In an election with three candidates, 90% of the enrolled voters cast their votes and 4% of the votes cast were declared invalid. Initially, the winner, the nearest rival and the third candidate get 45%, 35% and 20% of the total valid votes respectively. If 10% of the third candidate's votes are transferred to the nearest rival, the winner's lead is only 5,184 votes. Find the total number of enrolled voters.",
    "options": [
      "70,000",
      "72,000",
      "75,000",
      "80,000"
    ],
    "correct": 2,
    "answer": "75,000",
    "solution": "10% of 20% = 2% of valid votes move to the rival: 35% → 37%\nLead = 45% − 37% = 8% of valid votes = 5184 → valid = 64,800\nValid = N × 0.9 × 0.96 = 0.864N\nN = 64800 ÷ 0.864 = 75,000",
    "exam": "CGL - 10 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 561,
    "question": "If the length of a rectangle is increased by 10% and its breadth is decreased by 10%, what will be the effect on its area?",
    "options": [
      "Remains the same",
      "Increases by 1%",
      "Decreases by 1%",
      "Decreases by 2%"
    ],
    "correct": 2,
    "answer": "Decreases by 1%",
    "solution": "New area = 1.1 × 0.9 = 0.99 of the original\nSo the area decreases by 1%.",
    "exam": "CGL - 10 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 562,
    "question": "In a town, 75% of the registered voters cast their votes in an election contested by candidates X and Y. Candidate X won the election by 840 votes. If candidate Y had received 50% more votes, the election would have resulted in a tie. Find the total number of registered voters in the town.",
    "options": [
      "5230",
      "5600",
      "5700",
      "4800"
    ],
    "correct": 1,
    "answer": "5600",
    "solution": "1.5Y = X and X − Y = 840 → 0.5Y = 840\nY = 1680, X = 2520; votes cast = 4200\nRegistered voters = 4200/0.75 = 5600",
    "exam": "CGL - 12 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 563,
    "question": "A corporate consultant is taxed under a progressive annual income model:\n• Income up to ₹10,00,000 is taxed at a base rate of 10%.\n• Any income above ₹10,00,000 is taxed at a higher rate of 25%.\nIf the consultant paid an exact annual income tax of ₹2,50,000 in total, what percentage of their total gross income was paid as tax?",
    "options": [
      "12.505%",
      "18.625%",
      "10.025%",
      "15.625%"
    ],
    "correct": 3,
    "answer": "15.625%",
    "solution": "Tax on first ₹10,00,000 = ₹1,00,000\nRemaining tax ₹1,50,000 at 25% → income above limit = ₹6,00,000\nGross income = ₹16,00,000\nTax % = 250000/1600000 × 100 = 15.625%",
    "exam": "CGL - 12 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 564,
    "question": "48% of Rahul's income is equal to 64% of Mohit's income. If Rahul's income is reduced by ₹480 and Mohit's income stays the same, the ratio of their incomes becomes 4 : 5. Find Mohit's income.",
    "options": [
      "₹740",
      "₹900",
      "₹860",
      "₹690"
    ],
    "correct": 1,
    "answer": "₹900",
    "solution": "0.48R = 0.64M → R = 4M/3\n(4M/3 − 480)/M = 4/5\n4M/3 − 4M/5 = 480 → 8M/15 = 480\nM = ₹900",
    "exam": "CGL - 12 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 565,
    "question": "In an election, 10% of the voters did not vote and 150 votes were found invalid. There were only two candidates. The winning candidate got 55% of the total voters' votes and defeated his rival by 1100 votes. Find the total number of voters.",
    "options": [
      "4750",
      "5240",
      "3770",
      "6320"
    ],
    "correct": 0,
    "answer": "4750",
    "solution": "Let voters = N; valid votes = 0.9N − 150\nWinner = 0.55N, loser = 0.35N − 150\nDifference: 0.2N + 150 = 1100 → N = 4750",
    "exam": "CGL - 12 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 566,
    "question": "If the diagonal of a square is increased by 20%, by what percentage will the area of the square increase?",
    "options": [
      "20%",
      "40%",
      "44%",
      "50%"
    ],
    "correct": 2,
    "answer": "44%",
    "solution": "Area = d²/2, so area ∝ d²\nNew area = 1.2² = 1.44 times\nIncrease = 44%",
    "exam": "CGL - 12 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 567,
    "question": "A technology incubator screens an initial group of tech startups in a multi-stage funding cycle.\n• In the first screening stage, 30% of the total startups are eliminated.\n• In the second stage, 25% of the remaining startups fail to build a viable prototype and are eliminated.\n• In the final venture round, 20% of the then remaining startups are rejected due to compliance errors.\nIf exactly 42 startups successfully clear all three stages and receive institutional funding, how many startups were in the initial incubator group?",
    "options": [
      "100",
      "90",
      "110",
      "150"
    ],
    "correct": 0,
    "answer": "100",
    "solution": "Remaining fraction = 0.7 × 0.75 × 0.8 = 0.42\n0.42 × N = 42\nN = 100",
    "exam": "CGL - 12 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 568,
    "question": "A landlord bought a flat for ₹8,00,000. He wants to earn a 9% annual return on his investment after paying ₹2,000 per month for maintenance. What monthly rent should he charge?",
    "options": [
      "₹7,000",
      "₹7,500",
      "₹8,000",
      "₹8,500"
    ],
    "correct": 2,
    "answer": "₹8,000",
    "solution": "Annual return = 9% of 8,00,000 = ₹72,000 → ₹6,000 per month\nRent = 6000 + 2000 maintenance = ₹8,000",
    "exam": "CGL - 12 Sep 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 569,
    "question": "The price of petrol shot up by 5%. Before the hike, the price was ₹82 per litre. A man travels 3045 km every month and his car gives a mileage of 15 km per litre. What is the increase in the monthly expenditure (to the nearest ₹) on the man's travel due to the hike in petrol prices?",
    "options": [
      "₹820",
      "₹832",
      "₹845",
      "₹850"
    ],
    "correct": 1,
    "answer": "₹832",
    "solution": "Petrol used = 3045 ÷ 15 = 203 litres\nPrice increase = 5% of 82 = ₹4.10 per litre\nExtra cost = 203 × 4.1 = 832.3 ≈ ₹832",
    "exam": "CGL - 12 Sep 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 570,
    "question": "The expenditure of a household on food, clothing and entertainment is in the ratio 2 : 4 : 4. In the coming year, the cost of food is expected to fall by 10%, clothing to rise by 5%, and entertainment to fall by 15%. What is the percentage change (increase or decrease) in the total household expenditure?",
    "options": [
      "5% decrease",
      "6% increase",
      "6% decrease",
      "5% increase"
    ],
    "correct": 2,
    "answer": "6% decrease",
    "solution": "Take expenses as 20, 40, 40 (total 100)\nNew: food 18, clothing 42, entertainment 34 → total 94\nChange = 6% decrease",
    "exam": "CGL - 12 Sep 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 571,
    "question": "Evaluate: 12 1/2 % of 560 km + 66 2/3 % of 240 km",
    "options": [
      "140 km",
      "230 km",
      "320 km",
      "450 km"
    ],
    "correct": 1,
    "answer": "230 km",
    "solution": "12 1/2 % = 1/8 → 560/8 = 70 km\n66 2/3 % = 2/3 → 240 × 2/3 = 160 km\nTotal = 230 km",
    "exam": "CGL - 12 Sep 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 572,
    "question": "A vendor sells shirts at ₹500 each, earning a 2% commission, and ties at ₹150 each, with a 12% commission. If he sells 3 shirts and 4 ties per day, what will be his total commission earned in 30 days?",
    "options": [
      "₹2850",
      "₹3000",
      "₹3060",
      "₹3200"
    ],
    "correct": 2,
    "answer": "₹3060",
    "solution": "Per shirt: 2% of 500 = ₹10; per tie: 12% of 150 = ₹18\nPer day = 3 × 10 + 4 × 18 = ₹102\n30 days = ₹3060",
    "exam": "CGL - 12 Sep 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 573,
    "question": "The income of Raman is ₹43,800. He saves 20% of his income. If his income increases by 36% and expenditure increases by 40%, then his savings will:",
    "options": [
      "increase by ₹1,752",
      "decrease by ₹1,748",
      "increase by ₹1,757",
      "decrease by ₹1,753"
    ],
    "correct": 0,
    "answer": "increase by ₹1,752",
    "solution": "Savings = 8760, expenditure = 35040.\nNew income = 43800 × 1.36 = 59568.\nNew expenditure = 35040 × 1.4 = 49056.\nNew savings = 10512, an increase of ₹1,752.",
    "exam": "CGL - 13 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 574,
    "question": "In villages P and Q, women constitute 3/7 and 5/12 of their respective populations. The number of men in Q is 20% greater than the number of men in P. If the two villages together contain 3,150 women, what is the total population of village P?",
    "options": [
      "3,430",
      "3,360",
      "3,500",
      "3,600"
    ],
    "correct": 0,
    "answer": "3,430",
    "solution": "Let P = 7a: women 3a, men 4a.\nMen in Q = 1.2 × 4a = 4.8a = 7/12 of Q ⇒ women in Q = 4.8a × 5/7 = 24a/7\n3a + 24a/7 = 45a/7 = 3150 ⇒ a = 490\nPopulation of P = 7 × 490 = 3,430",
    "exam": "CGL - 13 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 575,
    "question": "The budget of a factory is distributed among raw materials, wages, and maintenance in the ratio 4:3:3. During a year, the cost of raw materials rises by 12%, wages by 8%, and maintenance falls by 10%. What is the overall percentage change in the total budget?",
    "options": [
      "0.4% decrease",
      "4.2% increase",
      "3.2% increase",
      "2.0% decrease"
    ],
    "correct": 1,
    "answer": "4.2% increase",
    "solution": "Take the budget as 4 + 3 + 3 = 10 units.\nNew = 4 × 1.12 + 3 × 1.08 + 3 × 0.9 = 4.48 + 3.24 + 2.70 = 10.42\nChange = +0.42/10 = 4.2% increase",
    "exam": "CGL - 13 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 576,
    "question": "In a town, the present number of employed people is 40,000. If the number of employed men decreases by 4% and the number of employed women increases by 12%, the total employed population becomes 40,480. What is the present number of employed men?",
    "options": [
      "20,000",
      "22,000",
      "27,000",
      "26,000"
    ],
    "correct": 2,
    "answer": "27,000",
    "solution": "Let men = m, women = w, m + w = 40,000.\n0.96m + 1.12w = 40,480 ⇒ 38,400 + 0.16w = 40,480\nw = 13,000 ⇒ m = 27,000",
    "exam": "CGL - 13 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 577,
    "question": "In an election, 75% of eligible voters participated. Of these, 4% were invalid votes. If a winning candidate got 13,500 votes which was 55% of valid votes, what was the total number of eligible voters (to the nearest integer)?",
    "options": [
      "30,000",
      "35,050",
      "34091",
      "45,024"
    ],
    "correct": 2,
    "answer": "34091",
    "solution": "Valid votes = 13,500 ÷ 0.55.\nEligible × 0.75 × 0.96 × 0.55 = 13,500.\nEligible = 13,500 ÷ 0.396 ≈ 34,090.9 ≈ 34,091.",
    "exam": "CGL - 13 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 578,
    "question": "If P is 30% more than Q, and R is 25% more than P, then what is Q : R?",
    "options": [
      "4 : 5",
      "8 : 13",
      "5 : 4",
      "33 : 20"
    ],
    "correct": 1,
    "answer": "8 : 13",
    "solution": "Let Q = 100, so P = 130.\nR = 130 × 1.25 = 162.5.\nQ : R = 100 : 162.5 = 8 : 13.",
    "exam": "CGL - 13 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 579,
    "question": "A container holds 4,000 milliliters of liquid. If its full capacity is 0.008 kiloliters, what percentage is empty?",
    "options": [
      "25%",
      "40%",
      "50%",
      "60%"
    ],
    "correct": 2,
    "answer": "50%",
    "solution": "0.008 kL = 8 L = 8,000 mL.\nEmpty = 8,000 − 4,000 = 4,000 mL.\n4,000/8,000 = 50%.",
    "exam": "CGL - 13 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 580,
    "question": "When 24 is subtracted from a number, it reduces to 60%. The two-fifth of that number is:",
    "options": [
      "48",
      "36",
      "24",
      "60"
    ],
    "correct": 2,
    "answer": "24",
    "solution": "x − 24 = 0.6x ⇒ 0.4x = 24 ⇒ x = 60\n2/5 of 60 = 24",
    "exam": "CGL - 14 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 581,
    "question": "The total manufacturing cost of an item is distributed among the factors - material sourcing, assembly labor and plant overheads - in the ratio 4:3:2. Due to shifting economic factors, material costs increase by 10%, assembly labor costs jump by 20% but plant overheads are successfully reduced by 5%. If these combined changes result in a net increase of Rs. 180 in the final manufacturing cost, find the initial total cost of manufacturing.",
    "options": [
      "Rs. 3600",
      "Rs. 2700",
      "Rs. 1800",
      "Rs. 900"
    ],
    "correct": 2,
    "answer": "Rs. 1800",
    "solution": "Take costs as 4, 3, 2 units (total 9).\nNet change = 0.4 + 0.6 − 0.1 = 0.9 unit = Rs. 180 ⇒ 1 unit = Rs. 200\nInitial cost = 9 × 200 = Rs. 1800",
    "exam": "CGL - 14 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 582,
    "question": "A test has 90 questions: 10 numerical, 35 reasoning and 45 general-awareness questions. A candidate answers 80%, 60% and 60% of the respective sections correctly. With no negative marking, at least 70% of all questions must be correct to qualify. What is the minimum number of additional wrong answers that must be corrected?",
    "options": [
      "7",
      "6",
      "8",
      "9"
    ],
    "correct": 0,
    "answer": "7",
    "solution": "Correct = 8 + 21 + 27 = 56\nRequired = 70% of 90 = 63\nAdditional = 63 − 56 = 7",
    "exam": "CGL - 14 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 583,
    "question": "A commercial bakery faces a supply chain shock that increases the market price of organic flour by 25%. The bakery's management decides they can only absorb an absolute increase of 5% on their total procurement expenditure for this raw material. By what percentage must the bakery reduce its consumption volume of organic flour to stay within this strict budget constraint?",
    "options": [
      "20%",
      "16%",
      "25%",
      "10%"
    ],
    "correct": 1,
    "answer": "16%",
    "solution": "New price = 1.25, allowed spend = 1.05\nNew consumption = 1.05 ÷ 1.25 = 0.84\nReduction = 16%",
    "exam": "CGL - 14 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 584,
    "question": "A company organized training for 120 employees and 15 supervisors. Each employee got a kit with items equal to 12% of total employees. Each supervisor got a kit with items equal to 20% of total employees. How many total kit items were distributed?",
    "options": [
      "1800",
      "2088",
      "2100",
      "2408"
    ],
    "correct": 1,
    "answer": "2088",
    "solution": "Employee kit = 12% of 120 = 14.4; 120 × 14.4 = 1728\nSupervisor kit = 20% of 120 = 24; 15 × 24 = 360\nTotal = 1728 + 360 = 2088",
    "exam": "CGL - 14 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 585,
    "question": "If 50% of a number is 1.2 more than 35% of it, what is the number?",
    "options": [
      "8",
      "9",
      "10",
      "11"
    ],
    "correct": 0,
    "answer": "8",
    "solution": "50% − 35% = 15% of the number = 1.2\nNumber = 1.2 ÷ 0.15 = 8",
    "exam": "CGL - 14 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 586,
    "question": "Rohit spends 25% of his annual income on groceries, 30% on rent, and 20% on miscellaneous expenses. If his yearly savings are ₹75,600, find his annual income.",
    "options": [
      "₹2,52,800",
      "₹1,24,000",
      "₹3,02,400",
      "₹4,30,600"
    ],
    "correct": 2,
    "answer": "₹3,02,400",
    "solution": "Spending = 25 + 30 + 20 = 75%, savings = 25%\nIncome = 75600 × 4 = ₹3,02,400",
    "exam": "CGL - 15 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 587,
    "question": "Evaluate: 75% of 400 − 32.5% of 200 + 18% of 300",
    "options": [
      "350",
      "365",
      "289",
      "385"
    ],
    "correct": 2,
    "answer": "289",
    "solution": "75% of 400 = 300\n32.5% of 200 = 65\n18% of 300 = 54\n300 − 65 + 54 = 289",
    "exam": "CGL - 15 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 588,
    "question": "4.5% of 600 = ?",
    "options": [
      "24",
      "27",
      "30",
      "33"
    ],
    "correct": 1,
    "answer": "27",
    "solution": "4.5/100 × 600 = 27",
    "exam": "CGL - 15 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 589,
    "question": "The population of a place increased at a rate of 5% per annum to reach 66,150 in the year 2023. Find the population in the year 2021.",
    "options": [
      "70,000",
      "50,000",
      "60,000",
      "80,000"
    ],
    "correct": 2,
    "answer": "60,000",
    "solution": "Two years of growth: P × 1.05² = 66150\nP = 66150 ÷ 1.1025 = 60,000",
    "exam": "CGL - 16 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 590,
    "question": "Eighty percent of a number is 20 more than three-fifths of that number. Find the number.",
    "options": [
      "80",
      "100",
      "120",
      "140"
    ],
    "correct": 1,
    "answer": "100",
    "solution": "0.8x − 0.6x = 20\n0.2x = 20, so x = 100",
    "exam": "CGL - 16 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 591,
    "question": "If 30% of (A + B) = 60% of (A − B), then find the ratio A : B",
    "options": [
      "1:3",
      "3:1",
      "2:3",
      "3:2"
    ],
    "correct": 1,
    "answer": "3:1",
    "solution": "0.3(A + B) = 0.6(A − B)\nA + B = 2A − 2B\nA = 3B, so A : B = 3 : 1",
    "exam": "CGL - 17 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 592,
    "question": "If P is 40% more than Q, and Q is 25% more than R, find the ratio P : R.",
    "options": [
      "7:4",
      "4:7",
      "3:2",
      "5:3"
    ],
    "correct": 0,
    "answer": "7:4",
    "solution": "Let R = 100; Q = 125; P = 125 × 1.4 = 175.\nP : R = 175 : 100 = 7 : 4.",
    "exam": "CGL - 17 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 593,
    "question": "If 25% of P is equal to 40% of Q, what is the ratio P : Q?",
    "options": [
      "5 : 8",
      "8 : 5",
      "3 : 5",
      "5 : 3"
    ],
    "correct": 1,
    "answer": "8 : 5",
    "solution": "0.25P = 0.40Q\nP/Q = 0.40/0.25 = 8/5\nP : Q = 8 : 5",
    "exam": "CGL - 18 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 594,
    "question": "In a corporate shareholder election, 60% of the voters were male, and the rest were female. 40% of the male voters and 70% of the female voters voted for Proposal A. If the total number of voters who did not vote for Proposal A is 1,200, find the total number of shareholders who cast a vote.",
    "options": [
      "2,400",
      "2,500",
      "2,600",
      "2,800"
    ],
    "correct": 1,
    "answer": "2,500",
    "solution": "Did not vote for A: males 60% × 60% = 36%, females 40% × 30% = 12%\nTotal 48% of voters = 1200\nVoters = 1200/0.48 = 2500",
    "exam": "CGL - 1 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 595,
    "question": "An employee contributes 25% of their salary to charity. From the remaining amount, 20% is allocated to investments. The rest is divided for education and travel in the ratio 5:3. If the expense on travel is ₹9000, what is the employee's total salary?",
    "options": [
      "₹36,000",
      "₹40,000",
      "₹45,000",
      "₹50,000"
    ],
    "correct": 1,
    "answer": "₹40,000",
    "solution": "After charity: 0.75S; after investments: 0.8 × 0.75S = 0.6S.\nTravel = 3/8 × 0.6S = 0.225S.\n0.225S = 9000, so S = ₹40,000.",
    "exam": "CGL - 20 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 596,
    "question": "A man spends 75% of his income. His income has increased by 20%, but his expenditure remains the same. By what percent have his savings increased?",
    "options": [
      "60%",
      "75%",
      "80%",
      "100%"
    ],
    "correct": 2,
    "answer": "80%",
    "solution": "Let income = 100: expenditure = 75, savings = 25\nNew income = 120, expenditure = 75, savings = 45\nIncrease = 20/25 × 100 = 80%",
    "exam": "CGL - 21 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 597,
    "question": "The population of a town increases by 5% annually. If the current population is 44,100, what was it two years ago (approx)?",
    "options": [
      "40,000",
      "41,000",
      "42,000",
      "43,000"
    ],
    "correct": 0,
    "answer": "40,000",
    "solution": "Population 2 years ago = 44100 ÷ (1.05)²\n= 44100 ÷ 1.1025 = 40,000",
    "exam": "CGL - 21 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 598,
    "question": "A value was mistakenly decreased by 10% instead of increased by 10%. By what percent is the final result less than the CORRECT value?",
    "options": [
      "20%",
      "18.18%",
      "15.5%",
      "22.22%"
    ],
    "correct": 1,
    "answer": "18.18%",
    "solution": "Let value = 100: correct = 110, wrong = 90\nShortfall = 20/110 × 100 ≈ 18.18%",
    "exam": "CGL - 21 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 599,
    "question": "Raghu’s expenditures and savings are in the ratio 8 : 5. If his income and expenditures increase by 10% and 12%, respectively, then by what percentage will his savings increase?",
    "options": [
      "6.8%",
      "8.8%",
      "12%",
      "10%"
    ],
    "correct": 0,
    "answer": "6.8%",
    "solution": "Take expenditure 8 and savings 5, so income = 13.\nNew income = 14.3; new expenditure = 8.96; new savings = 5.34.\nIncrease = 0.34/5 × 100 = 6.8%.",
    "exam": "CGL - 22 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 600,
    "question": "The salary of Margaret is increased by 12%. If her new salary becomes ₹22,400, find the original salary of Margaret.",
    "options": [
      "₹19,500",
      "₹20,000",
      "₹21,500",
      "₹19,800"
    ],
    "correct": 1,
    "answer": "₹20,000",
    "solution": "Original × 1.12 = 22400.\nOriginal = 22400 ÷ 1.12 = ₹20,000.",
    "exam": "CGL - 22 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 601,
    "question": "The difference between 25% of a number and 15% of the same number is 150. What is the number?",
    "options": [
      "1000",
      "1200",
      "1500",
      "1800"
    ],
    "correct": 2,
    "answer": "1500",
    "solution": "25% − 15% = 10% of the number = 150.\nNumber = 150 × 10 = 1500.",
    "exam": "CGL - 22 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 602,
    "question": "The value of a car depreciates 15% in the first year, 10% in the second year, and 20% in the third year. If the initial value was Rs. 50,000, what is its value at the end of 3 years?",
    "options": [
      "Rs. 30,600",
      "Rs. 31,500",
      "Rs. 29,400",
      "Rs. 32,000"
    ],
    "correct": 0,
    "answer": "Rs. 30,600",
    "solution": "Value = 50000 × 0.85 × 0.90 × 0.80.\n50000 × 0.85 = 42500; × 0.9 = 38250; × 0.8 = 30600.\nValue = Rs. 30,600.",
    "exam": "CGL - 22 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 603,
    "question": "A family initially allocates 28% of its income to food, 24% to housing, 12% to transport, 16% to other expenses and saves the rest. Its income then rises by 25%; food expense rises by 15%, housing expense by 12.5%, transport expense falls by 10% and the amount saved rises by 50%. If the entire new income is accounted for, by what percentage does the amount spent on other expenses rise?",
    "options": [
      "52.25% increase",
      "55% increase",
      "56.25% increase",
      "60% increase"
    ],
    "correct": 2,
    "answer": "56.25% increase",
    "solution": "Take income 100; savings = 20. New income = 125.\nNew food 32.2, housing 27, transport 10.8, savings 30 → total 100.\nNew other expenses = 125 − 100 = 25 (was 16).\nRise = 9/16 × 100 = 56.25%.",
    "exam": "CGL - 23 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 604,
    "question": "Out of his total monthly income, a man spends 50% on food and household expenses and 20% on rent. The remaining is spent on other miscellaneous items. What percentage of his income is spent on these other items?",
    "options": [
      "20%",
      "25%",
      "40%",
      "30%"
    ],
    "correct": 3,
    "answer": "30%",
    "solution": "Spent on food and rent = 50% + 20% = 70%\nOther items = 100% − 70% = 30%",
    "exam": "CGL - 23 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 605,
    "question": "X's salary is 50% more than Y's. If Y's salary increases by 10% and X's salary increases by k%, then X's new salary becomes 40% more than Y's new salary. What is the approximate value of k?",
    "options": [
      "2.67%",
      "3.50%",
      "4.20%",
      "5.10%"
    ],
    "correct": 0,
    "answer": "2.67%",
    "solution": "Let Y = 100, X = 150\nNew Y = 110, new X = 1.4 × 110 = 154\nk = (154 − 150)/150 × 100 ≈ 2.67%",
    "exam": "CGL - 23 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 606,
    "question": "A value is increased by 30% and then decreased by an unknown percentage to return to the original value. What is the percentage decrease required?",
    "options": [
      "23.08%",
      "26.92%",
      "30.26%",
      "20.22%"
    ],
    "correct": 0,
    "answer": "23.08%",
    "solution": "Let the value be 100; after the increase it is 130.\nRequired decrease = 30 out of 130.\n30/130 × 100 = 23.08%.",
    "exam": "CGL - 23 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 607,
    "question": "The price of a product is decreased by x% and then increased by x%. The final price becomes 10% less than the original. What is the value of x (approximately)?",
    "options": [
      "31.6",
      "33.6",
      "30.6",
      "39.6"
    ],
    "correct": 0,
    "answer": "31.6",
    "solution": "Net change of −x% then +x% = −x²/100 %.\nx²/100 = 10, so x² = 1000.\nx ≈ 31.6.",
    "exam": "CGL - 23 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 608,
    "question": "A student scored 80% in one subject and 60% in another. Both subjects have equal maximum marks. What is the overall percentage?",
    "options": [
      "70%",
      "72%",
      "68%",
      "75%"
    ],
    "correct": 0,
    "answer": "70%",
    "solution": "With equal maximum marks, overall % is the simple average.\n(80 + 60) ÷ 2 = 70%.",
    "exam": "CGL - 23 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 609,
    "question": "A car worth ₹5,00,000 depreciates at 8% in the first year, 12% in the second year, and 10% in the third year. Find its value after 3 years.",
    "options": [
      "₹4,45,391",
      "₹1,34,381",
      "₹3,64,320",
      "₹2,37,634"
    ],
    "correct": 2,
    "answer": "₹3,64,320",
    "solution": "Value = 5,00,000 × 0.92 × 0.88 × 0.90\n= 5,00,000 × 0.72864\n= ₹3,64,320",
    "exam": "CGL - 24 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 610,
    "question": "A bag contains 20% red balls, 30% green balls and the rest blue balls. If there are 80 blue balls, what is the total number of balls?",
    "options": [
      "100",
      "160",
      "200",
      "240"
    ],
    "correct": 1,
    "answer": "160",
    "solution": "Blue = 100% − 20% − 30% = 50%\n50% of total = 80\nTotal = 160",
    "exam": "CGL - 24 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 611,
    "question": "A candidate attempted 75% of the questions in an exam. He got 80% of the attempted ones correct, and 10% of the unattempted ones were also awarded marks due to grace. If the total number of questions is 200, how many did he get right?",
    "options": [
      "130",
      "135",
      "120",
      "125"
    ],
    "correct": 3,
    "answer": "125",
    "solution": "Attempted = 75% of 200 = 150; correct = 80% of 150 = 120\nUnattempted = 50; grace = 10% of 50 = 5\nTotal = 120 + 5 = 125",
    "exam": "CGL - 24 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 612,
    "question": "A man spends 75% of his income. Due to inflation, his expenses increase by 20%, and his income increases by 10%. What is the percentage change in his savings?",
    "options": [
      "30% decrease",
      "40% decrease",
      "10% decrease",
      "20% decrease"
    ],
    "correct": 3,
    "answer": "20% decrease",
    "solution": "Let income = 100: expenses 75, savings 25\nNew income = 110, new expenses = 90\nNew savings = 20\nChange = 5/25 = 20% decrease",
    "exam": "CGL - 24 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 613,
    "question": "A man spends 70% of his income. His income increases by 10% and his expenditure by 5%. What is the percentage increase in his savings?",
    "options": [
      "21.67%",
      "31.67%",
      "41.67%",
      "51.67%"
    ],
    "correct": 0,
    "answer": "21.67%",
    "solution": "Take income 100: spending 70, saving 30.\nNew income 110, new spending 73.5, new saving 36.5\nIncrease = 6.5/30 × 100 ≈ 21.67%",
    "exam": "CGL - 25 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 614,
    "question": "An investment is made in a business. In the first year, it gains 25%, in the second year, it loses 20%, and in the third year, it gains 10%. What is the overall gain or loss percentage?",
    "options": [
      "10% gain",
      "5% loss",
      "12% gain",
      "8% loss"
    ],
    "correct": 0,
    "answer": "10% gain",
    "solution": "Overall factor = 1.25 × 0.80 × 1.10 = 1.10\nSo the overall result is a 10% gain.",
    "exam": "CGL - 25 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 615,
    "question": "Due to an error, a shopkeeper increases the selling price of a Rs 500 item by 10% instead of decreasing it by 10%. What is the percentage increase in the price due to this error?",
    "options": [
      "20.22%",
      "22.22%",
      "25.22%",
      "28.22%"
    ],
    "correct": 1,
    "answer": "22.22%",
    "solution": "Intended price = 500 × 0.9 = 450\nActual price = 500 × 1.1 = 550\nIncrease over intended = 100/450 × 100 = 22.22%",
    "exam": "CGL - 25 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 616,
    "question": "A's salary is 40% more than B's. If B's salary increases by 20% and A's increases by x%, then A's new salary becomes 25% more than B's new salary. What is the value of x?",
    "options": [
      "2.5%",
      "7.14%",
      "10.63%",
      "15.6%"
    ],
    "correct": 1,
    "answer": "7.14%",
    "solution": "Let B = 100, so A = 140\nB's new salary = 120, A's new salary = 1.25 × 120 = 150\nx = (150 − 140)/140 × 100 ≈ 7.14%",
    "exam": "CGL - 25 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 617,
    "question": "The difference between 20% of a number and 10% of the same number is 120. What is the number?",
    "options": [
      "1000",
      "1100",
      "1200",
      "1400"
    ],
    "correct": 2,
    "answer": "1200",
    "solution": "20% − 10% = 10% of the number = 120\nNumber = 120 × 10 = 1200",
    "exam": "CGL - 26 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 618,
    "question": "A man spends 30% of his salary on rent, 20% on groceries, and 25% on other expenses. If he saves Rs. 9,000, what is his salary?",
    "options": [
      "Rs. 24,000",
      "Rs. 27,000",
      "Rs. 30,000",
      "Rs. 36,000"
    ],
    "correct": 3,
    "answer": "Rs. 36,000",
    "solution": "Spent = 30 + 20 + 25 = 75%, so savings = 25%\n25% of salary = 9000\nSalary = Rs. 36,000",
    "exam": "CGL - 26 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 619,
    "question": "In an election, 10% of the voters did not vote, while 150 votes were found to be invalid. There were only two candidates. The winner secured 55% of the total voters and defeated the opponent by 1100 votes. Find the total number of voters.",
    "options": [
      "5360",
      "6230",
      "3440",
      "4750"
    ],
    "correct": 3,
    "answer": "4750",
    "solution": "Let total voters = N; valid votes = 0.9N − 150\nWinner = 0.55N; loser = 0.35N − 150\nDifference: 0.2N + 150 = 1100 → N = 4750",
    "exam": "CGL - 30 Sep 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 620,
    "question": "During an industrial quality audit, a software-driven flowmeter is found to have two independent calibration defects. First, the automated sensor over-reports the base volume of fluid by 12%. Second, the digital processing unit adds an additional error that over-reports the displayed sensor value by another 5%. If the digital output screen prints a metric reading of \"235.2 Litres\" for a test tank, what is the actual, true volume of fluid inside?",
    "options": [
      "160 litres",
      "180 litres",
      "200 litres",
      "220 litres"
    ],
    "correct": 2,
    "answer": "200 litres",
    "solution": "Displayed = true × 1.12 × 1.05 = true × 1.176\nTrue = 235.2 ÷ 1.176 = 200 litres",
    "exam": "CGL - 5 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 621,
    "question": "During an election, 18% of the voters did not vote and 72 voters cast invalid votes. There were only two candidates. The winner obtained 51% of the total voters and won by 432 votes. Find the total number of voters.",
    "options": [
      "1200",
      "2400",
      "3200",
      "1800"
    ],
    "correct": 3,
    "answer": "1800",
    "solution": "Let total voters = V; valid votes = 0.82V − 72\nLoser = 0.82V − 72 − 0.51V = 0.31V − 72\nMargin: 0.51V − (0.31V − 72) = 432 → 0.2V = 360\nV = 1800",
    "exam": "CGL - 5 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 622,
    "question": "The manufacturing cost of an electric drone is split between specialized microchips and lightweight composite casing in a 4:1 ratio. Due to supply chain improvements, microchip costs decrease by 15%, while global material shortages cause the composite casing costs to surge by 40%. What is the net percentage change in the total manufacturing cost of the drone?",
    "options": [
      "2% increase",
      "4% decrease",
      "3% decrease",
      "6% increase"
    ],
    "correct": 1,
    "answer": "4% decrease",
    "solution": "Take costs as 4 and 1 (total 5)\nNew cost = 4 × 0.85 + 1 × 1.40 = 3.4 + 1.4 = 4.8\nChange = (4.8 − 5)/5 × 100 = −4%, a 4% decrease",
    "exam": "CGL - 7 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 623,
    "question": "In a school internal examination of six different subjects, Nishtha scores 64% of the total marks. Nishtha's marks in each subject (separately) are in the ratio 6 : 7 : 9 : 12 : 8 : 6. The maximum marks possible in each subject is the same. As per the rules of the examination, one needs to score 55% in any subject to pass in that subject. In how many subjects in this examination has Nishtha scored below the pass marks?",
    "options": [
      "0",
      "1",
      "2",
      "3"
    ],
    "correct": 2,
    "answer": "2",
    "solution": "Let maximum per subject = 100, total = 600; she scores 384\nSum of ratio = 48, so 1 part = 384/48 = 8 marks\nPass needs 55, i.e. at least 6.875 parts\nOnly the two subjects with 6 parts (48 marks) fail → 2",
    "exam": "CGL - 7 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 624,
    "question": "In a municipal election between two candidates, 10% of the citizens on the voter list did not cast their votes. Out of the total votes cast, 10% were declared invalid. The winning candidate secured 54% of the valid votes and won by a majority of 1,620 votes. Find the total number of citizens registered on the voter list.",
    "options": [
      "20,000",
      "22,500",
      "25,000",
      "27,000"
    ],
    "correct": 2,
    "answer": "25,000",
    "solution": "Let voters = N. Votes cast = 0.9N; valid = 0.81N\nMargin = (54 − 46)% of valid = 0.08 × 0.81N = 0.0648N\n0.0648N = 1620 → N = 25,000",
    "exam": "CGL - 7 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 625,
    "question": "Three candidates contested an election. The first candidate got 40% votes and the second got 30% votes. If the total number of votes polled were 36,000, find the number of votes obtained by the third candidate.",
    "options": [
      "10,800",
      "10,200",
      "10,100",
      "10,900"
    ],
    "correct": 0,
    "answer": "10,800",
    "solution": "Third candidate = 100 − 40 − 30 = 30%\n30% of 36,000 = 10,800",
    "exam": "CGL - 8 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 626,
    "question": "If the length of a rectangular field is increased by 25%, then by what percentage should its breadth be reduced so that the area of the field remains constant?",
    "options": [
      "18%",
      "20%",
      "22%",
      "25%"
    ],
    "correct": 1,
    "answer": "20%",
    "solution": "New breadth factor = 1/1.25 = 0.8\nBreadth must fall by 20%",
    "exam": "CGL - 8 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 627,
    "question": "An electronics manufacturer reduces the selling price of its flagship smartphone by 20%. As a result, the daily sales volume increases by x%. If the total daily revenue from the smartphone increases by 12%, find the value of x.",
    "options": [
      "38",
      "30",
      "44",
      "40"
    ],
    "correct": 3,
    "answer": "40",
    "solution": "Revenue = price × volume\n0.8 × (1 + x/100) = 1.12\n1 + x/100 = 1.4\nx = 40",
    "exam": "CGL - 8 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 628,
    "question": "Of the employees of a company, 52% take part in programme A, 46% in B and 38% in C. Also, 22% take part in both A and B, 18% in both B and C, 16% in both C and A, and 8% in all three programmes. Each pair percentage includes the employees who take part in all three. If 240 employees take part in no programme, how many employees are there in the company?",
    "options": [
      "1,800",
      "2,000",
      "2,200",
      "2,400"
    ],
    "correct": 1,
    "answer": "2,000",
    "solution": "At least one = 52 + 46 + 38 − 22 − 18 − 16 + 8 = 88%\nNone = 12% = 240\nTotal = 240 ÷ 0.12 = 2,000",
    "exam": "CGL - 9 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 629,
    "question": "To control a local food crisis, the government enforces an anti-hoarding policy that artificially reduces the wholesale price of rice by 15%. A commercial wholesaler wants to ensure that, despite this price cut, his total daily sales revenue increases by exactly 2%. By what percentage must the wholesaler increase the quantity of rice sold per day?",
    "options": [
      "17%",
      "13%",
      "20%",
      "19%"
    ],
    "correct": 2,
    "answer": "20%",
    "solution": "Revenue = price × quantity\n0.85 × (1 + x/100) = 1.02\n1 + x/100 = 1.2\nx = 20%",
    "exam": "CGL - 9 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 630,
    "question": "The population of a tech hub increases by 16 2/3% in the first year, decreases by 12 1/2% in the second year and increases by 14 2/7% in the third year. If the population at the end of the third year is 2,80,000, what was the initial population before the first year?",
    "options": [
      "2,25,000",
      "2,10,000",
      "2,50,000",
      "2,40,000"
    ],
    "correct": 3,
    "answer": "2,40,000",
    "solution": "Multipliers: 16 2/3% up = 7/6; 12 1/2% down = 7/8; 14 2/7% up = 8/7\nOverall = 7/6 × 7/8 × 8/7 = 7/6\nInitial = 2,80,000 × 6/7 = 2,40,000",
    "exam": "CGL - 9 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 631,
    "question": "The population of a city decreases by 15% in the first year, increases by 20% in the second year, and again decreases by 10% in the third year. If the population at the beginning was 50,000, what will it be after 3 years?",
    "options": [
      "45,900",
      "48,600",
      "51,000",
      "54,000"
    ],
    "correct": 0,
    "answer": "45,900",
    "solution": "50000 × 0.85 = 42500\n42500 × 1.20 = 51000\n51000 × 0.90 = 45900",
    "exam": "CHSL - 13 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 632,
    "question": "If the price of a pen decreases by 20%, then a man can buy 4 more pens for Rs. 160. What is the new price (in Rs.) of each pen?",
    "options": [
      "8",
      "10",
      "12",
      "16"
    ],
    "correct": 0,
    "answer": "8",
    "solution": "20% of 160 = Rs. 32 is saved\nThe saving buys 4 pens at the new price\nNew price = 32/4 = Rs. 8",
    "exam": "CHSL - 14 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 633,
    "question": "In a competitive examination, 55% of the candidates qualified in Reasoning, 65% qualified in Quantitative Aptitude, and 40% qualified in both subjects. What percentage of candidates qualified in at least one of the two subjects?",
    "options": [
      "80%",
      "75%",
      "85%",
      "90%"
    ],
    "correct": 0,
    "answer": "80%",
    "solution": "At least one = 55 + 65 − 40\n= 80%",
    "exam": "CHSL - 15 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 634,
    "question": "In a college survey, 60% of the students like English, 50% like Hindi, and 35% like both English and Hindi. Among the remaining students, 20% prefer Sanskrit, while the rest have no preference. If the total number of students surveyed is 1000, how many students have no preference for any of the three subjects?",
    "options": [
      "180",
      "200",
      "220",
      "240"
    ],
    "correct": 1,
    "answer": "200",
    "solution": "English or Hindi = 600 + 500 − 350 = 750.\nRemaining = 250; Sanskrit = 20% of 250 = 50.\nNo preference = 250 − 50 = 200.",
    "exam": "CHSL - 17 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 635,
    "question": "Rahul spends 70% of his income, whereas Priya spends 85% of her income. Both of them save Rs. 6,000 each. The income of Vikram is one-half of the sum of the income of Rahul and Priya. If Vikram spends (3/5)th of his income, then find his savings.",
    "options": [
      "Rs. 14,000",
      "Rs. 12,000",
      "Rs. 15,200",
      "Rs. 15,600"
    ],
    "correct": 1,
    "answer": "Rs. 12,000",
    "solution": "Rahul: 30% = 6000 → income 20,000.\nPriya: 15% = 6000 → income 40,000.\nVikram = (20,000 + 40,000)/2 = 30,000.\nSavings = 2/5 × 30,000 = Rs. 12,000.",
    "exam": "CHSL - 18 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 636,
    "question": "After two successive increments, a person's salary became 144% of the original salary. If the percentage increase in the second increment was equal to that in the first increment, then what was the percentage of each increment?",
    "options": [
      "15%",
      "18%",
      "20%",
      "22%"
    ],
    "correct": 2,
    "answer": "20%",
    "solution": "(1 + r)² = 1.44\n1 + r = 1.2\nr = 20%",
    "exam": "CHSL - 19 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 637,
    "question": "A city has a present population of 3,00,000. Every year the population increases by a birth rate of 15% and decreases by a death rate of 8%. Find the population of the city at the end of 2 years.",
    "options": [
      "3,35,000",
      "3,42,000",
      "3,43,470",
      "3,55,000"
    ],
    "correct": 2,
    "answer": "3,43,470",
    "solution": "Net growth = 15% − 8% = 7% per year\nPopulation = 300000 × 1.07²\n= 300000 × 1.1449 = 3,43,470",
    "exam": "CHSL - 19 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 638,
    "question": "A quality control manager monitors defect rates in 3 different machines. The first machine produces items with an average defect rate of 2.5%, the second with 1.8%, and the third with 2.2%. If the total number of defective units from all three machines is 3.15, and each machine's total production was identical, find the overall defect percentage.",
    "options": [
      "2.3%",
      "2.17%",
      "2.2%",
      "2.25%"
    ],
    "correct": 1,
    "answer": "2.17%",
    "solution": "With equal production, the overall rate is the simple average of the three rates.\n(2.5 + 1.8 + 2.2) ÷ 3 = 6.5 ÷ 3\n≈ 2.17%",
    "exam": "CHSL - 21 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 639,
    "question": "A value decreases from 800 to 600. What is the percentage decrease?",
    "options": [
      "20%",
      "25%",
      "30%",
      "35%"
    ],
    "correct": 1,
    "answer": "25%",
    "solution": "Decrease = 200\n200/800 × 100 = 25%",
    "exam": "CHSL - 21 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 640,
    "question": "A number is increased by 50% and then decreased by 20%. What is the net percentage change?",
    "options": [
      "20% increase",
      "20% decrease",
      "30% increase",
      "10% increase"
    ],
    "correct": 0,
    "answer": "20% increase",
    "solution": "Multiplier = 1.5 × 0.8 = 1.2\nNet change = 20% increase",
    "exam": "CHSL - 21 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 641,
    "question": "A student scores 30% marks and fails by 12 marks, while another student scores 44% marks and gets 16 marks more than the pass marks. What is the maximum mark of the exam?",
    "options": [
      "200",
      "240",
      "280",
      "20"
    ],
    "correct": 0,
    "answer": "200",
    "solution": "Difference 44% − 30% = 14% corresponds to 12 + 16 = 28 marks\nMaximum marks = 28 × 100/14 = 200",
    "exam": "CHSL Tier II - 10 Apr 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 642,
    "question": "A man spends 80% of his income. His income has increased by 25%, but his expenditure remains the same. By what percent have his savings increased?",
    "options": [
      "125%",
      "150%",
      "100%",
      "200%"
    ],
    "correct": 0,
    "answer": "125%",
    "solution": "Let income = 100: expenditure = 80, savings = 20.\nNew income = 125, savings = 125 − 80 = 45.\nIncrease = 25/20 × 100 = 125%",
    "exam": "CPO - 10 Dec 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 643,
    "question": "A reduction of 20% in the price of sugar enables a person to buy 5 kg more for Rs. 200. What is the original price per kg?",
    "options": [
      "Rs. 20",
      "Rs. 10",
      "Rs. 5",
      "Rs. 15"
    ],
    "correct": 1,
    "answer": "Rs. 10",
    "solution": "Saving = 20% of 200 = Rs. 40, which buys 5 kg.\nReduced price = 40 ÷ 5 = Rs. 8 per kg\nOriginal price = 8 ÷ 0.8 = Rs. 10 per kg",
    "exam": "CPO - 10 Dec 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 644,
    "question": "In a town, 20% of the population migrated to another city. Later, 25% of the remaining population left due to lack of jobs. If the final population is 48,000, what was the original population?",
    "options": [
      "80,000",
      "75,000",
      "70,000",
      "72,000"
    ],
    "correct": 0,
    "answer": "80,000",
    "solution": "Remaining fraction = 0.8 × 0.75 = 0.6\nOriginal = 48,000 ÷ 0.6 = 80,000",
    "exam": "CPO - 10 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 645,
    "question": "In a rectangle, if length is increased by 20% and breadth is decreased by 20%, what is the percentage change in area?",
    "options": [
      "4% decrease",
      "4% increase",
      "No change",
      "10% decrease"
    ],
    "correct": 0,
    "answer": "4% decrease",
    "solution": "New area factor = 1.2 × 0.8 = 0.96\nArea decreases by 4%",
    "exam": "CPO - 10 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 646,
    "question": "A student scored 75% marks in an exam of 600 marks. How many marks did the student obtain?",
    "options": [
      "450",
      "475",
      "400",
      "460"
    ],
    "correct": 0,
    "answer": "450",
    "solution": "75% of 600 = 0.75 × 600\n= 450",
    "exam": "CPO - 11 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 647,
    "question": "In an election, candidate A got 45% of the votes and candidate B got 30%. What percentage of votes did others get?",
    "options": [
      "15%",
      "35%",
      "20%",
      "25%"
    ],
    "correct": 3,
    "answer": "25%",
    "solution": "Others = 100 − 45 − 30 = 25%",
    "exam": "CPO - 12 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 648,
    "question": "If a product price is decreased by 12% and then increased by 15%, what is the net percentage change in price?",
    "options": [
      "2.8% increase",
      "1.2% increase",
      "1.5% increase",
      "2.5% increase"
    ],
    "correct": 1,
    "answer": "1.2% increase",
    "solution": "Net factor = 0.88 × 1.15 = 1.012\nSo the price rises by 1.2%",
    "exam": "CPO - 12 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 649,
    "question": "The population of a village increased from 20,000 to 23,000 in a year. What is the percentage increase?",
    "options": [
      "13%",
      "12%",
      "10%",
      "15%"
    ],
    "correct": 3,
    "answer": "15%",
    "solution": "Increase = 3,000\nPercentage = 3000/20000 × 100 = 15%",
    "exam": "CPO - 12 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 650,
    "question": "The price of petrol rises by 8%. If the old price was ₹80 per litre, what is the new price?",
    "options": [
      "₹87.60",
      "₹86.40",
      "₹85.40",
      "₹88.00"
    ],
    "correct": 1,
    "answer": "₹86.40",
    "solution": "Increase = 8% of 80 = ₹6.40\nNew price = 80 + 6.40 = ₹86.40",
    "exam": "CPO - 12 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 651,
    "question": "Out of her total monthly income, a woman spends 60% on household expenses and 15% on savings. The remaining is spent on other items. What percentage of her income is spent on these other items?",
    "options": [
      "35%",
      "25%",
      "20%",
      "30%"
    ],
    "correct": 1,
    "answer": "25%",
    "solution": "Used = 60% + 15% = 75%\nRemaining = 100% − 75% = 25%",
    "exam": "CPO - 9 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 652,
    "question": "The difference between 40% of a number and 25% of the same number is 75. What is 30% of the number?",
    "options": [
      "120",
      "125",
      "150",
      "135"
    ],
    "correct": 2,
    "answer": "150",
    "solution": "15% of x = 75 → x = 500\n30% of 500 = 150",
    "exam": "CPO - 9 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 653,
    "question": "If 4% of x = 24, then x is equal to:",
    "options": [
      "700",
      "600",
      "1200",
      "1300"
    ],
    "correct": 1,
    "answer": "600",
    "solution": "x = 24 × 100 ÷ 4 = 600",
    "exam": "GD Con - 10 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 654,
    "question": "The price (per litre) of petrol increases by 50%. By what percent should its consumption be reduced such that the expenditure on it increases by 23% only?",
    "options": [
      "18%",
      "81%",
      "21%",
      "82%"
    ],
    "correct": 0,
    "answer": "18%",
    "solution": "New expenditure = 1.5 × new consumption = 1.23\nNew consumption = 0.82\nReduction = 18%",
    "exam": "GD Con - 10 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 655,
    "question": "The population of a district is 360000, out of which 225000 are males. 35% of the population is literate. If 17% males are literate, then what percentage of females are literate?",
    "options": [
      "68%",
      "67%",
      "63%",
      "65%"
    ],
    "correct": 3,
    "answer": "65%",
    "solution": "Literate = 35% of 360000 = 126000\nLiterate males = 17% of 225000 = 38250\nFemales = 135000, literate females = 87750\n87750/135000 × 100 = 65%",
    "exam": "GD Con - 10 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 656,
    "question": "If 2% of x = 240, then x is equal to:",
    "options": [
      "12000",
      "24100",
      "12100",
      "24000"
    ],
    "correct": 0,
    "answer": "12000",
    "solution": "x = 240 × 100 ÷ 2 = 12000",
    "exam": "GD Con - 10 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 657,
    "question": "The population of a district is 384000, out of which 192000 are males. 69% of the population is literate. If 53% males are literate, then what percentage of females are literate?",
    "options": [
      "84%",
      "87%",
      "85%",
      "82%"
    ],
    "correct": 2,
    "answer": "85%",
    "solution": "Males and females are equal (half each)\nAverage of male and female literacy = 69%\nFemale literacy = 2 × 69 − 53 = 85%",
    "exam": "GD Con - 10 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 658,
    "question": "If the price of petrol increases from ₹90/l to ₹110/l, by what percentage does a person have to decrease his consumption so that his expenditure on petrol remains the same (approximate to two decimals)?",
    "options": [
      "78.78%",
      "25.25%",
      "18.18%",
      "81.81%"
    ],
    "correct": 2,
    "answer": "18.18%",
    "solution": "Price rise = 20 on 90\nCut in consumption = 20/110 × 100\n= 18.18%",
    "exam": "GD Con - 10 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 659,
    "question": "The price (per litre) of petrol increases by 85%. By what percent should its consumption be reduced such that the expenditure on it increases by 11% only?",
    "options": [
      "46%",
      "60%",
      "40%",
      "53%"
    ],
    "correct": 2,
    "answer": "40%",
    "solution": "Expenditure = price × consumption.\nNew consumption factor = 1.11 ÷ 1.85 = 0.6.\nSo consumption must fall by 1 − 0.6 = 0.4 = 40%.",
    "exam": "GD Con - 11 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 660,
    "question": "The value of an ornament depreciates every year by 5%. If the present value of the ornament is ₹12,500, what will be its value after 2 years?",
    "options": [
      "₹11,315.50",
      "₹11,250",
      "₹11,325",
      "₹11,281.25"
    ],
    "correct": 3,
    "answer": "₹11,281.25",
    "solution": "Value after 2 years = 12500 × 0.95².\n= 12500 × 0.9025 = ₹11,281.25.",
    "exam": "GD Con - 11 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 661,
    "question": "If 2% of x = 336, then x is equal to:",
    "options": [
      "16900",
      "33600",
      "16800",
      "33700"
    ],
    "correct": 2,
    "answer": "16800",
    "solution": "x = 336 × 100 ÷ 2.\n= 16800.",
    "exam": "GD Con - 11 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 662,
    "question": "The price of fuel decreases by 25%, 10% and 30% in three successive months, but increases by 60% in the fourth month. What is the percentage increase/decrease in the price of fuel in the fourth month as compared to its original price?",
    "options": [
      "Decreases by 30.76%",
      "Increases by 23.98%",
      "Decreases by 24.4%",
      "Increases by 27.32%"
    ],
    "correct": 2,
    "answer": "Decreases by 24.4%",
    "solution": "Net factor = 0.75 × 0.90 × 0.70 × 1.60.\n= 0.675 × 0.70 × 1.60 = 0.4725 × 1.60 = 0.756.\nSo the price decreases by 24.4%.",
    "exam": "GD Con - 11 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 663,
    "question": "The price (per litre) of petrol increases by 75%. By what percent should its consumption be reduced such that the expenditure on it increases by 47% only?",
    "options": [
      "16%",
      "77%",
      "26%",
      "84%"
    ],
    "correct": 0,
    "answer": "16%",
    "solution": "Expenditure = price × consumption.\nNew consumption factor = 1.47 ÷ 1.75 = 0.84.\nSo consumption must fall by 16%.",
    "exam": "GD Con - 11 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 664,
    "question": "A number is increased by 50% and then again by 50%. By what percentage should the increased number be reduced so as to get back the original number?",
    "options": [
      "40 2/3%",
      "55 5/9%",
      "50 1/5%",
      "45 4/3%"
    ],
    "correct": 1,
    "answer": "55 5/9%",
    "solution": "100 → 150 → 225.\nReduction needed = 125 out of 225.\n= 125/225 × 100 = 5/9 × 100 = 55 5/9%.",
    "exam": "GD Con - 11 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 665,
    "question": "The expenditure of Sudha is 175% more than her savings. If her expenditure decreases by 12% and savings increase by 40.5%, then by what percent does her income increase?",
    "options": [
      "4%",
      "5%",
      "2%",
      "7%"
    ],
    "correct": 2,
    "answer": "2%",
    "solution": "Let savings = 100, expenditure = 275, income = 375\nNew expenditure = 242, new savings = 140.5, new income = 382.5\nIncrease = 7.5/375 × 100 = 2%",
    "exam": "GD Con - 12 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 666,
    "question": "The population of a town increases by 8% annually. If the present population is 45,000, what will be its population after 2 years?",
    "options": [
      "52,488",
      "52,200",
      "52,316",
      "52,532"
    ],
    "correct": 0,
    "answer": "52,488",
    "solution": "Population = 45000 × 1.08 × 1.08\n= 45000 × 1.1664 = 52488",
    "exam": "GD Con - 12 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 667,
    "question": "The price of fuel decreases by 25%, 15% and 45% in three successive months, but increases by 65% in the fourth month. What is the percentage increase/decrease in the price of fuel in the fourth month as compared to its original price?",
    "options": [
      "Increases by 38.95%",
      "Increases by 47.41%",
      "Decreases by 42.14%",
      "Decreases by 37.35%"
    ],
    "correct": 2,
    "answer": "Decreases by 42.14%",
    "solution": "Multiplier = 0.75 × 0.85 × 0.55 × 1.65\n= 0.5785 (approx.)\nPrice falls by about 42.14%",
    "exam": "GD Con - 12 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 668,
    "question": "If 2% of x = 264, then x is equal to:",
    "options": [
      "26400",
      "13300",
      "13200",
      "26500"
    ],
    "correct": 2,
    "answer": "13200",
    "solution": "x = 264 × 100 ÷ 2 = 13200",
    "exam": "GD Con - 12 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 669,
    "question": "The salary of a worker is first increased by 8% and then it is decreased by 8%. What is the percentage change in his salary?",
    "options": [
      "0.81%",
      "0.25%",
      "0.49%",
      "0.64%"
    ],
    "correct": 3,
    "answer": "0.64%",
    "solution": "Net change = 8 − 8 − (8 × 8)/100 = −0.64%\nSalary falls by 0.64%",
    "exam": "GD Con - 12 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 670,
    "question": "What will be difference in population 3 years ago and 2 years ago of a town, whose current population is 100000 and which is increasing at a rate of 25% every year?",
    "options": [
      "12050",
      "12800",
      "13150",
      "12250"
    ],
    "correct": 1,
    "answer": "12800",
    "solution": "2 years ago = 100000 × (4/5)² = 64000\n3 years ago = 64000 × 4/5 = 51200\nDifference = 12800",
    "exam": "GD Con - 12 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 671,
    "question": "The population of a district is 333000, out of which 213000 are males. 71% of the population is literate. If 71% males are literate, then what percentage of females are literate?",
    "options": [
      "68%",
      "69%",
      "74%",
      "71%"
    ],
    "correct": 3,
    "answer": "71%",
    "solution": "Literate total = 71% of 333000; literate males = 71% of 213000\nLiterate females = 71% of (333000 − 213000) = 71% of 120000\nSo 71% of females are literate",
    "exam": "GD Con - 12 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 672,
    "question": "The price of fuel decreases by 25%, 35% and 40% in three successive months, but increases by 60% in the fourth month. What is the percentage increase/decrease in the price of fuel in the fourth month as compared to its original price?",
    "options": [
      "Decreases by 57.28%",
      "Decreases by 53.2%",
      "Increases by 55.35%",
      "Increases by 50.32%"
    ],
    "correct": 1,
    "answer": "Decreases by 53.2%",
    "solution": "Final factor = 0.75 × 0.65 × 0.60 × 1.60 = 0.468\nSo the price is 46.8% of the original.\nDecrease = 100 − 46.8 = 53.2%",
    "exam": "GD Con - 13 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 673,
    "question": "There are 1224 employees in an organisation, out of which 25% are promoted. How many such employees are there who got promotion?",
    "options": [
      "312",
      "306",
      "308",
      "310"
    ],
    "correct": 1,
    "answer": "306",
    "solution": "25% of 1224 = 1224 ÷ 4 = 306",
    "exam": "GD Con - 13 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 674,
    "question": "A man's monthly salary increased from ₹42,000 to ₹57,000. What is the percentage (rounded off to 1 decimal place) increase in his monthly salary?",
    "options": [
      "35.7%",
      "55.7%",
      "37.5%",
      "57.5%"
    ],
    "correct": 0,
    "answer": "35.7%",
    "solution": "Increase = 57000 − 42000 = ₹15000\n% increase = 15000 ÷ 42000 × 100 = 35.7%",
    "exam": "GD Con - 13 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 675,
    "question": "The price of fuel decreases by 40%, 30% and 10% in three successive months, but increases by 40% in the fourth month. What is the percentage increase/decrease in the price of fuel in the fourth month as compared to its original price?",
    "options": [
      "Decreases by 47.08%",
      "Decreases by 43.81%",
      "Increases by 49.94%",
      "Increases by 45.65%"
    ],
    "correct": 0,
    "answer": "Decreases by 47.08%",
    "solution": "Final factor = 0.6 × 0.7 × 0.9 × 1.4 = 0.5292\nSo the price is 52.92% of the original.\nDecrease = 100 − 52.92 = 47.08%",
    "exam": "GD Con - 13 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 676,
    "question": "The price of fuel decreases by 10%, 50% and 50% in three successive months, but increases by 45% in the fourth month. What is the percentage increase/decrease in the price of fuel in the fourth month as compared to its original price?",
    "options": [
      "Increases by 73.86%",
      "Decreases by 67.02%",
      "Decreases by 67.38%",
      "Increases by 68.74%"
    ],
    "correct": 2,
    "answer": "Decreases by 67.38%",
    "solution": "Final factor = 0.9 × 0.5 × 0.5 × 1.45 = 0.32625\nSo the price is 32.625% of the original.\nDecrease = 67.375% ≈ 67.38%",
    "exam": "GD Con - 13 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 677,
    "question": "If 2% of x = 252, then x is equal to:",
    "options": [
      "12600",
      "25300",
      "12700",
      "25200"
    ],
    "correct": 0,
    "answer": "12600",
    "solution": "x = 252 × 100 ÷ 2 = 12600",
    "exam": "GD Con - 13 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 678,
    "question": "The population of a district is 340000, out of which 217000 are males. 11% of the population is literate. If 11% males are literate, then what percentage of females are literate?",
    "options": [
      "12%",
      "14%",
      "13%",
      "11%"
    ],
    "correct": 3,
    "answer": "11%",
    "solution": "Literate people = 11% of 340000 = 37400\nLiterate males = 11% of 217000 = 23870\nFemales = 123000, literate females = 13530\n13530 ÷ 123000 × 100 = 11%",
    "exam": "GD Con - 17 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 679,
    "question": "A medicine has 60% substance S and 40% substance T. If the cost price of S is increased from ₹30 to ₹40 per unit and the cost price of T is decreased to ₹20 from ₹30 per unit, then the cost of the medicine will _____ by _____%.",
    "options": [
      "decrease; 6.67",
      "decrease; 3.33",
      "increase; 3.33",
      "increase; 6.67"
    ],
    "correct": 3,
    "answer": "increase; 6.67",
    "solution": "Old cost = 0.6 × 30 + 0.4 × 30 = 30\nNew cost = 0.6 × 40 + 0.4 × 20 = 32\nChange = 2/30 × 100 = 6.67% increase",
    "exam": "GD Con - 17 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 680,
    "question": "If 4% of x = 60, then x is equal to:",
    "options": [
      "3000",
      "1600",
      "1500",
      "3100"
    ],
    "correct": 2,
    "answer": "1500",
    "solution": "x = 60 × 100 ÷ 4 = 1500",
    "exam": "GD Con - 17 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 681,
    "question": "If 4% of x = 108, then x is equal to:",
    "options": [
      "2700",
      "5500",
      "5400",
      "2800"
    ],
    "correct": 0,
    "answer": "2700",
    "solution": "x = 108 × 100 ÷ 4 = 2700",
    "exam": "GD Con - 17 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 682,
    "question": "The price (per litre) of petrol increases by 50%. By what percent should its consumption be reduced such that the expenditure on it increases by 41% only?",
    "options": [
      "6%",
      "8%",
      "94%",
      "93%"
    ],
    "correct": 0,
    "answer": "6%",
    "solution": "1.5 × new consumption = 1.41\nNew consumption = 0.94 of old\nReduction = 6%",
    "exam": "GD Con - 17 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 683,
    "question": "The population of a district is 372000, out of which 168000 are males. 20% of the population is literate. If 20% males are literate, then what percentage of females are literate?",
    "options": [
      "20%",
      "23%",
      "18%",
      "19%"
    ],
    "correct": 0,
    "answer": "20%",
    "solution": "Literate total = 20% of 372000 = 74400\nLiterate males = 20% of 168000 = 33600\nLiterate females = 40800 out of 204000 = 20%",
    "exam": "GD Con - 17 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 684,
    "question": "The salary of an employee is increased by 30%. By what percentage should the new salary be reduced in order to restore the original salary? (Rounded off to 2 decimal places)",
    "options": [
      "25%",
      "27.02%",
      "30%",
      "23.08%"
    ],
    "correct": 3,
    "answer": "23.08%",
    "solution": "Required reduction = 30 ÷ 130 × 100\n= 23.08%",
    "exam": "GD Con - 17 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 685,
    "question": "If the numerator of a fraction is decreased by 10% and the denominator is increased by 15%, the value of the new fraction becomes 2/5. What is the original fraction?",
    "options": [
      "21/41",
      "23/45",
      "17/27",
      "32/55"
    ],
    "correct": 1,
    "answer": "23/45",
    "solution": "0.9x ÷ 1.15y = 2/5\nx/y = (2 × 1.15) ÷ (5 × 0.9) = 2.3/4.5 = 23/45",
    "exam": "GD Con - 18 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 686,
    "question": "The price (per litre) of petrol increases by 70%. By what percent should its consumption be reduced such that the expenditure on it increases by 19% only?",
    "options": [
      "65%",
      "30%",
      "36%",
      "70%"
    ],
    "correct": 1,
    "answer": "30%",
    "solution": "Expenditure = price × consumption\nNew consumption = 1.19 ÷ 1.70 = 0.70 of old\nReduction = 30%",
    "exam": "GD Con - 18 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 687,
    "question": "The price (per litre) of petrol increases by 90%. By what percent should its consumption be reduced such that the expenditure on it increases by 33% only?",
    "options": [
      "30%",
      "64%",
      "70%",
      "36%"
    ],
    "correct": 0,
    "answer": "30%",
    "solution": "New consumption = 1.33 ÷ 1.90 = 0.70 of old\nReduction = 30%",
    "exam": "GD Con - 18 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 688,
    "question": "If 2% of x = 312, then x is equal to:",
    "options": [
      "15600",
      "31200",
      "31300",
      "15700"
    ],
    "correct": 0,
    "answer": "15600",
    "solution": "x = 312 × 100 ÷ 2 = 15600",
    "exam": "GD Con - 18 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 689,
    "question": "The population of a district is 385000, out of which 168000 are males. 52% of the population is literate. If 21% males are literate, then what percentage of females are literate?",
    "options": [
      "78%",
      "73%",
      "76%",
      "74%"
    ],
    "correct": 2,
    "answer": "76%",
    "solution": "Literate = 52% of 385000 = 200200\nLiterate males = 21% of 168000 = 35280\nFemales = 217000, literate females = 164920\n164920 ÷ 217000 × 100 = 76%",
    "exam": "GD Con - 18 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 690,
    "question": "If 4% of x = 36, then x is equal to:",
    "options": [
      "900",
      "1000",
      "1800",
      "1900"
    ],
    "correct": 0,
    "answer": "900",
    "solution": "x = 36 × 100 ÷ 4 = 900",
    "exam": "GD Con - 18 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 691,
    "question": "If A is 4 times more than B, then by what percentage is B less than A?",
    "options": [
      "70%",
      "25%",
      "80%",
      "20%"
    ],
    "correct": 2,
    "answer": "80%",
    "solution": "4 times more than B means A = B + 4B = 5B\nB is less than A by 4B/5B × 100 = 80%",
    "exam": "GD Con - 18 May 2026 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 692,
    "question": "A person spends 50% of his income. His income increases by 40% and his expenditure increases by 30%. His increased savings are ₹7500. What is his initial income?",
    "options": [
      "₹8500",
      "₹12500",
      "₹10000",
      "₹80000"
    ],
    "correct": 2,
    "answer": "₹10000",
    "solution": "Let income = I; expenditure = 0.5I\nNew income = 1.4I, new expenditure = 0.65I\nNew savings = 0.75I = 7500\nI = ₹10000",
    "exam": "GD Con - 18 May 2026 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 693,
    "question": "What will be difference in population 3 years ago and 2 years ago of a town, whose current population is 110000 and which is increasing at a rate of 25% every year?",
    "options": [
      "13330",
      "13530",
      "14080",
      "14430"
    ],
    "correct": 2,
    "answer": "14080",
    "solution": "2 years ago = 110000 ÷ 1.25² = 70400\n3 years ago = 70400 ÷ 1.25 = 56320\nDifference = 70400 − 56320 = 14080",
    "exam": "GD Con - 19 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 694,
    "question": "The price (per litre) of petrol increases by 50%. By what percent should its consumption be reduced such that the expenditure on it increases by 11% only?",
    "options": [
      "36%",
      "26%",
      "80%",
      "74%"
    ],
    "correct": 1,
    "answer": "26%",
    "solution": "1.5 × new consumption = 1.11\nNew consumption = 0.74 of old\nReduction = 26%",
    "exam": "GD Con - 19 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 695,
    "question": "If 4% of x = 48, then x is equal to:",
    "options": [
      "2400",
      "2500",
      "1300",
      "1200"
    ],
    "correct": 3,
    "answer": "1200",
    "solution": "x = 48 × 100 ÷ 4 = 1200",
    "exam": "GD Con - 19 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 696,
    "question": "In a fraction, the numerator is increased by 40% and the denominator is diminished by 20%. What fraction of the original is the new fraction?",
    "options": [
      "4/7",
      "2/5",
      "3/4",
      "7/4"
    ],
    "correct": 3,
    "answer": "7/4",
    "solution": "New fraction = (1.4 × numerator) ÷ (0.8 × denominator)\n= 1.4/0.8 × original = 7/4 of the original",
    "exam": "GD Con - 19 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 697,
    "question": "The population of a district is 335000, out of which 214000 are males. 31% of the population is literate. If 31% males are literate, then what percentage of females are literate?",
    "options": [
      "31%",
      "30%",
      "33%",
      "28%"
    ],
    "correct": 0,
    "answer": "31%",
    "solution": "Literate total = 31% of 335000 = 103850\nLiterate males = 31% of 214000 = 66340\nLiterate females = 37510 of 121000 = 31%",
    "exam": "GD Con - 19 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 698,
    "question": "The price of fuel decreases by 20%, 35% and 20% in three successive months, but increases by 50% in the fourth month. What is the percentage increase/decrease in the price of fuel in the fourth month as compared to its original price?",
    "options": [
      "Decreases by 37.6%",
      "Increases by 39.74%",
      "Decreases by 40.94%",
      "Increases by 36.35%"
    ],
    "correct": 0,
    "answer": "Decreases by 37.6%",
    "solution": "Multiplier = 0.8 × 0.65 × 0.8 × 1.5\n= 0.624\nSo the price is 62.4% of the original, a decrease of 37.6%.",
    "exam": "GD Con - 19 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 699,
    "question": "The price of sugar increased by 22.5%. Anita wants to keep her expenditure on sugar same as before. By what percentage must she reduce her consumption of sugar (correct to two place of decimals)?",
    "options": [
      "19.24%",
      "18.37%",
      "18.80%",
      "17.12%"
    ],
    "correct": 1,
    "answer": "18.37%",
    "solution": "Reduction = 22.5/(100 + 22.5) × 100\n= 22.5/122.5 × 100 ≈ 18.37%",
    "exam": "GD Con - 19 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 700,
    "question": "A person paid a tax of ₹36 on an article costing ₹900. What is the rate of tax?",
    "options": [
      "6 percent",
      "8 percent",
      "10 percent",
      "4 percent"
    ],
    "correct": 3,
    "answer": "4 percent",
    "solution": "Rate = 36/900 × 100\n= 4%",
    "exam": "GD Con - 19 May 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 701,
    "question": "A person spends 40 percent of his income. His income increases by 50 percent and his expenditure increases by 40 percent. His increased savings are ₹4700. What was his initial income?",
    "options": [
      "₹3000",
      "₹4000",
      "₹5000",
      "₹6000"
    ],
    "correct": 2,
    "answer": "₹5000",
    "solution": "Let income = I; expenditure = 0.4I\nNew income = 1.5I, new expenditure = 0.4I × 1.4 = 0.56I\nNew savings = 0.94I = 4700\nI = ₹5000",
    "exam": "GD Con - 19 May 2026 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 702,
    "question": "What is the value of 40 percent of 350 + 20 percent of 600?",
    "options": [
      "190",
      "260",
      "240",
      "180"
    ],
    "correct": 1,
    "answer": "260",
    "solution": "40% of 350 = 140\n20% of 600 = 120\nTotal = 260",
    "exam": "GD Con - 19 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 703,
    "question": "The first and second numbers are, respectively, 35% and 45% less than the third number. The second number is what percentage of the first number?",
    "options": [
      "64 7/12%",
      "79 2/19%",
      "68 9/16%",
      "84 8/13%"
    ],
    "correct": 3,
    "answer": "84 8/13%",
    "solution": "Let the third number = 100\nFirst = 65, second = 55\n55/65 × 100 = 1100/13 = 84 8/13%",
    "exam": "GD Con - 20 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 704,
    "question": "The price (per litre) of petrol increases by 80%. By what percent should its consumption be reduced such that the expenditure on it increases by 17% only?",
    "options": [
      "66%",
      "65%",
      "35%",
      "48%"
    ],
    "correct": 2,
    "answer": "35%",
    "solution": "New expenditure = 1.8 × new consumption = 1.17\nNew consumption = 1.17 ÷ 1.8 = 0.65\nReduction = 35%",
    "exam": "GD Con - 20 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 705,
    "question": "The price of fuel decreases by 15%, 25% and 35% in three successive months, but increases by 40% in the fourth month. What is the percentage increase/decrease in the price of fuel in the fourth month as compared to its original price?",
    "options": [
      "Decreases by 41.98%",
      "Decreases by 40.3%",
      "Increases by 39.36%",
      "Increases by 45.33%"
    ],
    "correct": 0,
    "answer": "Decreases by 41.98%",
    "solution": "Net factor = 0.85 × 0.75 × 0.65 × 1.40\n= 0.580125\nChange = 1 − 0.580125 = 0.419875, a decrease of about 41.98%",
    "exam": "GD Con - 20 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 706,
    "question": "If 4% of x = 96, then x is equal to:",
    "options": [
      "4800",
      "2400",
      "4900",
      "2500"
    ],
    "correct": 1,
    "answer": "2400",
    "solution": "0.04x = 96\nx = 96 ÷ 0.04 = 2400",
    "exam": "GD Con - 20 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 707,
    "question": "The cost price of an article is increased by 15% and later the new price is decreased by 15%. If the latest price of the article is ₹19,550, find the original cost price of the article.",
    "options": [
      "₹20,000",
      "₹18,500",
      "₹22,500",
      "₹16,500"
    ],
    "correct": 0,
    "answer": "₹20,000",
    "solution": "Net factor = 1.15 × 0.85 = 0.9775\nOriginal price = 19550 ÷ 0.9775 = ₹20,000",
    "exam": "GD Con - 20 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 708,
    "question": "The population of a district is 357000, out of which 194000 are males. 47% of the population is literate. If 47% males are literate, then what percentage of females are literate?",
    "options": [
      "45%",
      "47%",
      "46%",
      "48%"
    ],
    "correct": 1,
    "answer": "47%",
    "solution": "Total literate = 47% of 357000\nMale literate = 47% of 194000\nFemale literate = 47% of (357000 − 194000) = 47% of females\nSo 47% of females are literate",
    "exam": "GD Con - 20 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 709,
    "question": "The price (per litre) of petrol increases by 50%. By what percent should its consumption be reduced such that the expenditure on it increases by 32% only?",
    "options": [
      "8%",
      "12%",
      "88%",
      "95%"
    ],
    "correct": 1,
    "answer": "12%",
    "solution": "New expenditure = 1.5 × consumption factor = 1.32\nConsumption factor = 1.32 ÷ 1.5 = 0.88\nReduction = 12%",
    "exam": "GD Con - 21 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 710,
    "question": "The length of a rectangle increases by 15%. Find the percentage decrease in the breadth in order to maintain the area constantly. (Rounded off to 2 decimal places)",
    "options": [
      "66.67%",
      "86.96%",
      "13.04%",
      "23.33%"
    ],
    "correct": 2,
    "answer": "13.04%",
    "solution": "Required decrease = 15/115 × 100\n= 13.04%",
    "exam": "GD Con - 21 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 711,
    "question": "The population of a district is 383000, out of which 221000 are males. 58% of the population is literate. If 58% males are literate, then what percentage of females are literate?",
    "options": [
      "57%",
      "61%",
      "58%",
      "56%"
    ],
    "correct": 2,
    "answer": "58%",
    "solution": "Females = 383000 − 221000 = 162000\nLiterate females = 0.58 × 383000 − 0.58 × 221000 = 0.58 × 162000\nSo 58% of females are literate",
    "exam": "GD Con - 21 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 712,
    "question": "The price of a mobile phone was ₹18,000 last year. It has increased by 15 3/4% this year. What is the current price of the mobile phone?",
    "options": [
      "₹20,000",
      "₹19,450",
      "₹18,880",
      "₹20,835"
    ],
    "correct": 3,
    "answer": "₹20,835",
    "solution": "Increase = 18000 × 15.75/100 = 2835\nCurrent price = 18000 + 2835 = ₹20,835",
    "exam": "GD Con - 21 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 713,
    "question": "The price (per litre) of petrol increases by 75%. By what percent should its consumption be reduced such that the expenditure on it increases by 26% only?",
    "options": [
      "18%",
      "75%",
      "72%",
      "28%"
    ],
    "correct": 3,
    "answer": "28%",
    "solution": "New consumption factor = 1.26 ÷ 1.75 = 0.72\nReduction = 28%",
    "exam": "GD Con - 21 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 714,
    "question": "If 2% of x = 360, then x is equal to:",
    "options": [
      "36100",
      "36000",
      "18000",
      "18100"
    ],
    "correct": 2,
    "answer": "18000",
    "solution": "x = 360 × 100 ÷ 2\nx = 18000",
    "exam": "GD Con - 25 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 715,
    "question": "The population of a district is 327000, out of which 224000 are males. 65% of the population is literate. If 65% males are literate, then what percentage of females are literate?",
    "options": [
      "68%",
      "67%",
      "65%",
      "66%"
    ],
    "correct": 2,
    "answer": "65%",
    "solution": "Literate females = 0.65 × 327000 − 0.65 × 224000 = 0.65 × 103000\nFemales = 103000, so 65% of females are literate",
    "exam": "GD Con - 25 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 716,
    "question": "The price (per litre) of petrol increases by 40%. By what percent should its consumption be reduced such that the expenditure on it increases by 12% only?",
    "options": [
      "86%",
      "20%",
      "80%",
      "18%"
    ],
    "correct": 1,
    "answer": "20%",
    "solution": "1.4 × new consumption = 1.12\nNew consumption = 0.8\nReduction = 20%",
    "exam": "GD Con - 25 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 717,
    "question": "If 4% of x = 120, then x is equal to:",
    "options": [
      "3100",
      "3000",
      "6100",
      "6000"
    ],
    "correct": 1,
    "answer": "3000",
    "solution": "0.04x = 120\nx = 120 ÷ 0.04 = 3000",
    "exam": "GD Con - 25 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 718,
    "question": "If 2% of x = 300, then x is equal to:",
    "options": [
      "15000",
      "30100",
      "15100",
      "30000"
    ],
    "correct": 0,
    "answer": "15000",
    "solution": "0.02x = 300\nx = 300 ÷ 0.02 = 15000",
    "exam": "GD Con - 25 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 719,
    "question": "The expenditure of Sudha is 125% more than her savings. If her expenditure decreases by 14% and savings increase by 38%, then by what percent does her income increase?",
    "options": [
      "5%",
      "4%",
      "3%",
      "2%"
    ],
    "correct": 3,
    "answer": "2%",
    "solution": "Let savings = 100, expenditure = 225, income = 325\nNew expenditure = 225 × 0.86 = 193.5, new savings = 138\nNew income = 331.5\nIncrease = 6.5/325 × 100 = 2%",
    "exam": "GD Con - 25 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 720,
    "question": "In an examination, 60 percent of the total students who appeared passed and 30000 students failed. What is the number of students who passed the examination?",
    "options": [
      "45000",
      "48000",
      "52000",
      "50000"
    ],
    "correct": 0,
    "answer": "45000",
    "solution": "Failed = 40% of total = 30000\nTotal = 75000\nPassed = 60% of 75000 = 45000",
    "exam": "GD Con - 26 May 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 721,
    "question": "A is 5 times more than B. A is what percent more than B?",
    "options": [
      "450 percent",
      "500 percent",
      "400 percent",
      "550 percent"
    ],
    "correct": 1,
    "answer": "500 percent",
    "solution": "'5 times more than B' means A = B + 5B = 6B\nIncrease over B = 5B\nPercent more = 5B ÷ B × 100 = 500%",
    "exam": "GD Con - 28 Apr 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 722,
    "question": "If x percent of x is 225, then what is the value of x?",
    "options": [
      "150",
      "160",
      "180",
      "125"
    ],
    "correct": 0,
    "answer": "150",
    "solution": "x × x/100 = 225\nx² = 22500\nx = 150",
    "exam": "GD Con - 28 Apr 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 723,
    "question": "P got 25 percent less marks than Q. R got 40 percent less marks than Q. If sum of P, R and Q marks is 1410, then what is the difference between the marks of Q and R?",
    "options": [
      "250",
      "240",
      "200",
      "275"
    ],
    "correct": 1,
    "answer": "240",
    "solution": "Let Q = x, then P = 0.75x and R = 0.6x\n2.35x = 1410, so x = 600\nQ − R = 0.4 × 600 = 240",
    "exam": "GD Con - 28 Apr 2026 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 724,
    "question": "40 percent of 500 eggs are rotten. How many eggs are NOT rotten?",
    "options": [
      "300",
      "320",
      "350",
      "340"
    ],
    "correct": 0,
    "answer": "300",
    "solution": "Not rotten = 60% of 500\n= 300",
    "exam": "GD Con - 29 Apr 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 725,
    "question": "A student scores total 50 percent marks in 6 subjects of 100 marks each. He scored 30 percent of total marks obtained by him in subject 1. What is the score in subject 1?",
    "options": [
      "70",
      "80",
      "90",
      "60"
    ],
    "correct": 2,
    "answer": "90",
    "solution": "Total marks = 600; obtained = 50% of 600 = 300\nSubject 1 = 30% of 300 = 90",
    "exam": "GD Con - 29 Apr 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 726,
    "question": "What is the value of 30 percent of 20 percent of 2/5 of 4500?",
    "options": [
      "120",
      "108",
      "116",
      "124"
    ],
    "correct": 1,
    "answer": "108",
    "solution": "2/5 of 4500 = 1800\n20% of 1800 = 360\n30% of 360 = 108",
    "exam": "GD Con - 29 Apr 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 727,
    "question": "If A = 2X and B = 5X, then B is what percent of A?",
    "options": [
      "250 percent",
      "200 percent",
      "180 percent",
      "220 percent"
    ],
    "correct": 0,
    "answer": "250 percent",
    "solution": "B/A × 100 = 5X/2X × 100\n= 250%",
    "exam": "GD Con - 29 Apr 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 728,
    "question": "A person donates 30 percent of his income and deposits 50 percent of the remainder in his bank. If the remaining amount is Rs. 3500 now, then what is the income of the person?",
    "options": [
      "Rs. 12000",
      "Rs. 10000",
      "Rs. 15000",
      "Rs. 18000"
    ],
    "correct": 1,
    "answer": "Rs. 10000",
    "solution": "Remaining = income × 0.70 × 0.50 = 0.35 × income\n0.35 × income = 3500 → income = Rs. 10000",
    "exam": "GD Con - 29 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 729,
    "question": "30 percent of 420 eggs are rotten. How many eggs are NOT rotten?",
    "options": [
      "294",
      "260",
      "310",
      "330"
    ],
    "correct": 0,
    "answer": "294",
    "solution": "Not rotten = 70% of 420\n0.7 × 420 = 294",
    "exam": "GD Con - 30 Apr 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 730,
    "question": "One-fourth of 80 percent of a number is equal to 3/5 of 30 percent of another number. If difference between the numbers is 400, then what is the value of 25 percent of sum of both the numbers?",
    "options": [
      "1100",
      "1700",
      "1900",
      "1150"
    ],
    "correct": 2,
    "answer": "1900",
    "solution": "1/4 × 0.8a = 3/5 × 0.3b → 0.2a = 0.18b → a : b = 9 : 10\nDifference = 1 part = 400, so a = 3600, b = 4000\nSum = 7600; 25% of 7600 = 1900",
    "exam": "GD Con - 30 Apr 2026 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 731,
    "question": "In an examination, there were three papers of Mathematics, two papers of English and one paper of Science. All papers were of 100 marks. S got 60% in Mathematics, 70% in English and 50% in Science. What was his percentage of marks in all papers?",
    "options": [
      "61.33%",
      "60.67%",
      "61.67%",
      "60%"
    ],
    "correct": 2,
    "answer": "61.67%",
    "solution": "Marks = 60% of 300 + 70% of 200 + 50% of 100 = 180 + 140 + 50 = 370\nTotal = 600\n370/600 × 100 = 61.67%",
    "exam": "GD Con - 4 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 732,
    "question": "A number is first decreased by 15% and then increased by 20%. The number so obtained is 78 more than the original number. The original number is:",
    "options": [
      "3900",
      "2600",
      "4500",
      "5200"
    ],
    "correct": 0,
    "answer": "3900",
    "solution": "Net factor = 0.85 × 1.2 = 1.02, a 2% rise\n2% of number = 78\nNumber = 78 × 50 = 3900",
    "exam": "GD Con - 4 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 733,
    "question": "The price (per litre) of petrol increases by 85%. By what percent should its consumption be reduced such that the expenditure on it increases by 48% only?",
    "options": [
      "18%",
      "82%",
      "20%",
      "80%"
    ],
    "correct": 2,
    "answer": "20%",
    "solution": "Expenditure = price × consumption\n1.85 × c = 1.48 → c = 0.8\nConsumption must fall by 20%",
    "exam": "GD Con - 4 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 734,
    "question": "A candidate scores 25% marks and fails by 68 marks, while another candidate, who scores 50% marks, gets 42 marks more than the minimum required marks to pass the examination. Find the maximum marks for the examination.",
    "options": [
      "410",
      "440",
      "430",
      "400"
    ],
    "correct": 1,
    "answer": "440",
    "solution": "Pass mark = 25% + 68 = 50% − 42\n25% of maximum = 110\nMaximum = 440",
    "exam": "GD Con - 4 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 735,
    "question": "The price (per litre) of petrol increases by 60%. By what percent should its consumption be reduced such that the expenditure on it increases by 12% only?",
    "options": [
      "70%",
      "66%",
      "30%",
      "36%"
    ],
    "correct": 2,
    "answer": "30%",
    "solution": "1.6 × c = 1.12 → c = 0.7\nConsumption must fall by 30%",
    "exam": "GD Con - 4 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 736,
    "question": "If 4% of x = 72, then x is equal to:",
    "options": [
      "1900",
      "3700",
      "1800",
      "3600"
    ],
    "correct": 2,
    "answer": "1800",
    "solution": "x = 72 × 100/4\n= 1800",
    "exam": "GD Con - 4 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 737,
    "question": "The price of fuel decreases by 40%, 10% and 50% in three successive months, but increases by 50% in the fourth month. What is the percentage increase/decrease in the price of fuel in the fourth month as compared to its original price?",
    "options": [
      "Increases by 57.3%",
      "Decreases by 59.5%",
      "Increases by 56.29%",
      "Decreases by 61.17%"
    ],
    "correct": 1,
    "answer": "Decreases by 59.5%",
    "solution": "Net factor = 0.6 × 0.9 × 0.5 × 1.5 = 0.405\nPrice is 40.5% of original\nDecrease = 59.5%",
    "exam": "GD Con - 4 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 738,
    "question": "A is 30 percent less than B. If value of A is 630, then what is the value of B?",
    "options": [
      "800",
      "950",
      "900",
      "850"
    ],
    "correct": 2,
    "answer": "900",
    "solution": "A = 0.7B\nB = 630/0.7 = 900",
    "exam": "GD Con - 4 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 739,
    "question": "A is (1/4) of B. A is how much percent less than B?",
    "options": [
      "75 percent",
      "80 percent",
      "85 percent",
      "90 percent"
    ],
    "correct": 0,
    "answer": "75 percent",
    "solution": "Let B = 100, A = 25\nA is 75 less than B\n75/100 × 100 = 75%",
    "exam": "GD Con - 4 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 740,
    "question": "If 2% of x = 348, then x is equal to:",
    "options": [
      "17400",
      "34900",
      "17500",
      "34800"
    ],
    "correct": 0,
    "answer": "17400",
    "solution": "2x/100 = 348\nx = 348 × 50 = 17400",
    "exam": "GD Con - 5 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 741,
    "question": "The price of fuel decreases by 55%, 10% and 20% in three successive months, but increases by 65% in the fourth month. What is the percentage increase/decrease in the price of fuel in the fourth month as compared to its original price?",
    "options": [
      "Increases by 51.62%",
      "Increases by 48.43%",
      "Decreases by 46.54%",
      "Decreases by 50.53%"
    ],
    "correct": 2,
    "answer": "Decreases by 46.54%",
    "solution": "Take original price 100\n100 × 0.45 × 0.9 × 0.8 × 1.65 = 53.46\nChange = 53.46 − 100 = −46.54, a decrease of 46.54%",
    "exam": "GD Con - 5 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 742,
    "question": "The population of a district is 369000, out of which 186000 are males. 45% of the population is literate. If 45% males are literate, then what percentage of females are literate?",
    "options": [
      "44%",
      "46%",
      "45%",
      "47%"
    ],
    "correct": 2,
    "answer": "45%",
    "solution": "Literate total = 45% of 369000; literate males = 45% of 186000\nLiterate females = 45% of (369000 − 186000) = 45% of 183000\nSo 45% of females are literate",
    "exam": "GD Con - 5 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 743,
    "question": "The price of a shirt is first increased by 15% and then decreased by 12%, and again increased by 8%. Find the net increase or decrease percentage (correct to one decimal place) in the price of the shirt.",
    "options": [
      "Increase of 10.6%",
      "Increase of 9.3%",
      "Decrease of 10.6%",
      "Decrease of 9.3%"
    ],
    "correct": 1,
    "answer": "Increase of 9.3%",
    "solution": "Take price 100\n100 × 1.15 × 0.88 × 1.08 = 109.296\nNet increase ≈ 9.3%",
    "exam": "GD Con - 5 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 744,
    "question": "The price of fuel decreases by 40%, 50% and 15% in three successive months, but increases by 40% in the fourth month. What is the percentage increase/decrease in the price of fuel in the fourth month as compared to its original price?",
    "options": [
      "Decreases by 64.3%",
      "Increases by 65.91%",
      "Increases by 65.47%",
      "Decreases by 69.09%"
    ],
    "correct": 0,
    "answer": "Decreases by 64.3%",
    "solution": "Take original price 100\n100 × 0.6 × 0.5 × 0.85 × 1.4 = 35.7\nChange = 35.7 − 100 = −64.3, a decrease of 64.3%",
    "exam": "GD Con - 5 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 745,
    "question": "The price of a computer is ₹22,200. What will be the price of the computer after reduction of 25%?",
    "options": [
      "₹16,550",
      "₹16,750",
      "₹16,650",
      "₹16,450"
    ],
    "correct": 2,
    "answer": "₹16,650",
    "solution": "New price = 22200 × 0.75\n= ₹16,650",
    "exam": "GD Con - 5 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 746,
    "question": "The price (per litre) of petrol increases by 50%. By what percent should its consumption be reduced such that the expenditure on it increases by 14% only?",
    "options": [
      "77%",
      "76%",
      "29%",
      "24%"
    ],
    "correct": 3,
    "answer": "24%",
    "solution": "Expenditure = price × consumption\nNew consumption = 1.14 ÷ 1.5 = 0.76 of the original\nReduction = 24%",
    "exam": "GD Con - 6 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 747,
    "question": "If 4% of x = 132, then x is equal to:",
    "options": [
      "6700",
      "3300",
      "3400",
      "6600"
    ],
    "correct": 1,
    "answer": "3300",
    "solution": "4x/100 = 132\nx = 132 × 25 = 3300",
    "exam": "GD Con - 6 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 748,
    "question": "The income of Raman is ₹75400. He saves 23% of his income. If his income increases by 27% and expenditure increases by 50%, then his savings will:",
    "options": [
      "decrease by ₹8671",
      "increase by ₹8670",
      "increase by ₹8667",
      "decrease by ₹8666"
    ],
    "correct": 0,
    "answer": "decrease by ₹8671",
    "solution": "Savings = 23% of 75400 = 17342; expenditure = 58058\nNew income = 75400 × 1.27 = 95758\nNew expenditure = 58058 × 1.5 = 87087\nNew savings = 95758 − 87087 = 8671\nChange = 17342 − 8671 = decrease of ₹8671",
    "exam": "GD Con - 6 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 749,
    "question": "If 2% of x = 276, then x is equal to:",
    "options": [
      "13900",
      "13800",
      "27600",
      "27700"
    ],
    "correct": 1,
    "answer": "13800",
    "solution": "x = 276 × 100 ÷ 2 = 13800",
    "exam": "GD Con - 6 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 750,
    "question": "If 2% of x = 288, then x is equal to:",
    "options": [
      "14400",
      "28800",
      "14500",
      "28900"
    ],
    "correct": 0,
    "answer": "14400",
    "solution": "x = 288 × 100 ÷ 2 = 14400",
    "exam": "GD Con - 6 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 751,
    "question": "The price of fuel decreases by 15%, 40% and 60% in three successive months, but increases by 45% in the fourth month. What is the percentage increase/decrease in the price of fuel in the fourth month as compared to its original price?",
    "options": [
      "Increases by 73.26%",
      "Increases by 68.39%",
      "Decreases by 70.42%",
      "Decreases by 76.46%"
    ],
    "correct": 2,
    "answer": "Decreases by 70.42%",
    "solution": "Final factor = 0.85 × 0.60 × 0.40 × 1.45 = 0.2958\nChange = 1 − 0.2958 = 0.7042\nDecrease of 70.42%",
    "exam": "GD Con - 6 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 752,
    "question": "If 2/5 of 60 percent of a number is 420, then what is the number?",
    "options": [
      "1750",
      "1650",
      "1200",
      "1450"
    ],
    "correct": 0,
    "answer": "1750",
    "solution": "2/5 × 60% = 24%\nNumber = 420 ÷ 0.24 = 1750",
    "exam": "GD Con - 6 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 753,
    "question": "The sum of two numbers is 35/20 of the first number. The second number is what percent of the first number?",
    "options": [
      "75 percent",
      "70 percent",
      "60 percent",
      "65 percent"
    ],
    "correct": 0,
    "answer": "75 percent",
    "solution": "Second = 35/20 − 1 = 15/20 of the first\n15/20 = 75%",
    "exam": "GD Con - 6 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 754,
    "question": "The price of fuel decreases by 35%, 10% and 30% in three successive months, but increases by 65% in the fourth month. What is the percentage increase/decrease in the price of fuel in the fourth month as compared to its original price?",
    "options": [
      "Decreases by 33.75%",
      "Decreases by 32.43%",
      "Increases by 31.14%",
      "Increases by 32.84%"
    ],
    "correct": 1,
    "answer": "Decreases by 32.43%",
    "solution": "Final factor = 0.65 × 0.90 × 0.70 × 1.65 ≈ 0.6757\nChange = 1 − 0.6757 = 0.3243\nDecrease of 32.43%",
    "exam": "GD Con - 7 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 755,
    "question": "If 2% of x = 324, then x is equal to:",
    "options": [
      "16200",
      "32400",
      "16300",
      "32500"
    ],
    "correct": 0,
    "answer": "16200",
    "solution": "x = 324 × 100 ÷ 2 = 16200",
    "exam": "GD Con - 7 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 756,
    "question": "The price (per litre) of petrol increases by 40%. By what percent should its consumption be reduced such that the expenditure on it increases by 19% only?",
    "options": [
      "15%",
      "85%",
      "84%",
      "18%"
    ],
    "correct": 0,
    "answer": "15%",
    "solution": "1.40 × new consumption = 1.19\nNew consumption = 0.85 of old\nReduction = 15%",
    "exam": "GD Con - 7 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 757,
    "question": "If the income of Ravi is 24% more than that of Ram, then by what percentage is the income of Ram less than that of Ravi?",
    "options": [
      "700/31 %",
      "600/31 %",
      "400/31 %",
      "500/31 %"
    ],
    "correct": 1,
    "answer": "600/31 %",
    "solution": "Ram = 100, Ravi = 124\nRam is less by 24/124 × 100 = 600/31 %",
    "exam": "GD Con - 7 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 758,
    "question": "The price (per litre) of petrol increases by 60%. By what percent should its consumption be reduced such that the expenditure on it increases by 44% only?",
    "options": [
      "90%",
      "16%",
      "10%",
      "96%"
    ],
    "correct": 2,
    "answer": "10%",
    "solution": "1.60 × new consumption = 1.44\nNew consumption = 0.9 of old\nReduction = 10%",
    "exam": "GD Con - 7 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 759,
    "question": "If the numerator of a fraction is increased by 10% and its denominator is diminished by 10%, then the fraction becomes 11/45. Find the original fraction.",
    "options": [
      "2/3",
      "1/5",
      "4/5",
      "2/5"
    ],
    "correct": 1,
    "answer": "1/5",
    "solution": "New fraction = (1.1/0.9) × original = (11/9) × original\nOriginal = 11/45 × 9/11 = 1/5",
    "exam": "GD Con - 7 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 760,
    "question": "Element A is 20 percent by weight in a mixture. How much mixture is required to obtain 120 kg of element A?",
    "options": [
      "520 kg",
      "540 kg",
      "600 kg",
      "480 kg"
    ],
    "correct": 2,
    "answer": "600 kg",
    "solution": "20% of mixture = 120 kg\nMixture = 120 × 100/20 = 600 kg",
    "exam": "GD Con - 8 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 761,
    "question": "B is 30 percent more than A. C is 20 percent less than B. A is what percent of C?",
    "options": [
      "96.15 percent",
      "94 percent",
      "91.24 percent",
      "93 percent"
    ],
    "correct": 0,
    "answer": "96.15 percent",
    "solution": "Let A = 100, then B = 130\nC = 130 × 0.8 = 104\nA as % of C = 100/104 × 100 ≈ 96.15%",
    "exam": "GD Con - 8 May 2026 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 762,
    "question": "If 60 percent of a number is 75, then what will be the 180 percent of that number?",
    "options": [
      "275",
      "225",
      "250",
      "280"
    ],
    "correct": 1,
    "answer": "225",
    "solution": "180% is 3 times 60%\n180% of the number = 3 × 75 = 225",
    "exam": "GD Con - 8 May 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 763,
    "question": "A student scores total 60 percent marks in 5 subjects of 200 marks each. He scored 25 percent of total marks obtained by him, in subject 1. What is the score in subject 1?",
    "options": [
      "70",
      "150",
      "120",
      "90"
    ],
    "correct": 1,
    "answer": "150",
    "solution": "Maximum marks = 5 × 200 = 1000\nMarks obtained = 60% of 1000 = 600\nSubject 1 = 25% of 600 = 150",
    "exam": "GD Con - 8 May 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 764,
    "question": "Element A is 18 percent by weight in a mixture. How much mixture is required to obtain 90 kg of element A?",
    "options": [
      "420 kg",
      "570 kg",
      "500 kg",
      "400 kg"
    ],
    "correct": 2,
    "answer": "500 kg",
    "solution": "18% of mixture = 90 kg\nMixture = 90 × 100/18 = 500 kg",
    "exam": "GD Con - 8 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 765,
    "question": "A person spends 50 percent of his income. His income increases by 40 percent and his saving increases by 20 percent. What will be the percentage increase in the expenditure?",
    "options": [
      "60 percent",
      "70 percent",
      "50 percent",
      "25 percent"
    ],
    "correct": 0,
    "answer": "60 percent",
    "solution": "Income 100: expenditure 50, saving 50\nNew income 140, new saving 60, so new expenditure 80\nIncrease = 30/50 × 100 = 60%",
    "exam": "GD Con - 8 May 2026 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 766,
    "question": "If A = 4X and B = 9X, then B is what percent of A?",
    "options": [
      "250 percent",
      "225 percent",
      "200 percent",
      "150 percent"
    ],
    "correct": 1,
    "answer": "225 percent",
    "solution": "B/A = 9X/4X = 2.25\n= 225%",
    "exam": "GD Con - 9 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 767,
    "question": "A height of 4 metres and 70 cm is wrongly estimated as 3 metres and 52 cm. What is the error percentage?",
    "options": [
      "25.11 percent",
      "29.33 percent",
      "19.63 percent",
      "28.14 percent"
    ],
    "correct": 0,
    "answer": "25.11 percent",
    "solution": "True height 470 cm, estimate 352 cm\nError = 118 cm\nError % = 118/470 × 100 ≈ 25.11%",
    "exam": "GD Con - 9 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 768,
    "question": "A town has a population of 75,000, of which 50% are males. Among the males, 35% are literate. It is further known that 45% of the total population is literate. Determine the percentage of literate females in the town.",
    "options": [
      "43%",
      "55%",
      "53%",
      "54%"
    ],
    "correct": 1,
    "answer": "55%",
    "solution": "Males = females = 37500; literate males = 13125\nTotal literate = 33750, literate females = 20625\n20625 ÷ 37500 × 100 = 55%",
    "exam": "MTS - 10 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 769,
    "question": "In a certain examination, 67% of the candidates successfully passed, while 165 candidates failed. Determine the total number of candidates who appeared for the examination.",
    "options": [
      "550",
      "700",
      "600",
      "500"
    ],
    "correct": 3,
    "answer": "500",
    "solution": "Failed = 33% = 165\nTotal = 165 ÷ 0.33 = 500",
    "exam": "MTS - 10 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 770,
    "question": "In an election between two candidates, one got 55% of the total valid votes. If 20% of the votes were invalid and the total number of votes was 9,000, what was the number of valid votes the other candidate got?",
    "options": [
      "2240",
      "2440",
      "3240",
      "3440"
    ],
    "correct": 2,
    "answer": "3240",
    "solution": "Valid votes = 80% of 9000 = 7200\nOther candidate got 45% of 7200 = 3240",
    "exam": "MTS - 11 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 771,
    "question": "The population increases by 13% annually. If the current population is 43,000, what will it be after 3 years? (in approx.)",
    "options": [
      "72,045",
      "56,045",
      "52,045",
      "62,045"
    ],
    "correct": 3,
    "answer": "62,045",
    "solution": "Population = 43000 × (1.13)³\n(1.13)³ ≈ 1.4429\n43000 × 1.4429 ≈ 62,045",
    "exam": "MTS - 11 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 772,
    "question": "Instead of increasing a number by 25%, a student decreased that number by 25% and then increased the obtained number by 25%. By what percentage is the answer less than the original number?",
    "options": [
      "6.25%",
      "5%",
      "6.5%",
      "7%"
    ],
    "correct": 0,
    "answer": "6.25%",
    "solution": "Result = 0.75 × 1.25 = 0.9375 of the number\nLess by 6.25%",
    "exam": "MTS - 12 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 773,
    "question": "The cost of a table exceeds that of a chair by ₹5,000. If the combined price of 16 tables and 14 chairs amounts to ₹2,00,000, determine by what percentage the price of a chair is less than the price of a table.",
    "options": [
      "43.65%",
      "53.65%",
      "54.56%",
      "55.56%"
    ],
    "correct": 3,
    "answer": "55.56%",
    "solution": "16(c + 5000) + 14c = 200000 → 30c = 120000\nChair = ₹4000, table = ₹9000\nLess by 5000 ÷ 9000 × 100 = 55.56%",
    "exam": "MTS - 12 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 774,
    "question": "A fruit vendor disposed of 70% of his stock of apples. If, after this transaction, he is left with 720 apples, determine the initial quantity of apples he possessed.",
    "options": [
      "2450",
      "2600",
      "2500",
      "2400"
    ],
    "correct": 3,
    "answer": "2400",
    "solution": "Remaining = 30% of stock = 720.\nStock = 720 ÷ 0.3 = 2400.",
    "exam": "MTS - 13 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 775,
    "question": "A man's income increases by 21% and his expenditure increases by 9%. If his initial income was ₹45,000 and expenditure ₹27,000, find the percentage increase in savings.",
    "options": [
      "39%",
      "29%",
      "49%",
      "43%"
    ],
    "correct": 0,
    "answer": "39%",
    "solution": "Old savings = 45000 − 27000 = 18000.\nNew income = 54450, new expenditure = 29430, new savings = 25020.\nIncrease = 7020/18000 × 100 = 39%.",
    "exam": "MTS - 13 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 776,
    "question": "In a college election between two candidates, 1,200 votes were invalid. The winner got 75% of the valid votes and won by a margin of 500 votes. Total votes cast were:",
    "options": [
      "2,200",
      "2,500",
      "3,200",
      "1,900"
    ],
    "correct": 0,
    "answer": "2,200",
    "solution": "Margin = 75% − 25% = 50% of valid votes = 500.\nValid votes = 1000.\nTotal = 1000 + 1200 = 2200.",
    "exam": "MTS - 4 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 777,
    "question": "A triangle has an area of 350 cm². If the base is increased by 25% and the corresponding height decreased by 12%, find the percentage change in the area.",
    "options": [
      "8%",
      "10%",
      "12%",
      "−10%"
    ],
    "correct": 1,
    "answer": "10%",
    "solution": "Area is proportional to base × height\nNew area factor = 1.25 × 0.88 = 1.10\nArea increases by 10%",
    "exam": "MTS - 5 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 778,
    "question": "Two candidates appeared for a competitive exam. The marks obtained by candidate A exceeded those of candidate B by 60. Moreover, A's score was equivalent to 70% of the combined marks of both candidates. Determine the marks obtained by each candidate.",
    "options": [
      "30 and 90",
      "40 and 100",
      "45 and 105",
      "50 and 110"
    ],
    "correct": 2,
    "answer": "45 and 105",
    "solution": "A = 0.7(A + B), so 0.3A = 0.7B and A : B = 7 : 3\n7k − 3k = 60, so k = 15\nA = 105, B = 45",
    "exam": "MTS - 5 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 779,
    "question": "In an election, there were only two candidates. One of the candidates secured 35% of the total votes polled and was defeated by his opponent by a margin of 1,50,000 votes. What is the total number of votes polled?",
    "options": [
      "4,00,000",
      "4,50,000",
      "5,00,000",
      "6,00,000"
    ],
    "correct": 2,
    "answer": "5,00,000",
    "solution": "Winner gets 65%, loser 35%\nMargin = 30% of total = 1,50,000\nTotal = 1,50,000 ÷ 0.30 = 5,00,000",
    "exam": "MTS - 5 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 780,
    "question": "In an election, there were only two candidates. One of the candidates secured 40% of the votes and was defeated by the other candidate by 1,20,000 votes. What is the total number of votes polled?",
    "options": [
      "5,00,000",
      "6,00,000",
      "7,00,000",
      "8,00,000"
    ],
    "correct": 1,
    "answer": "6,00,000",
    "solution": "Winner gets 60%, loser 40%\nMargin = 20% of total = 1,20,000\nTotal = 1,20,000 × 5 = 6,00,000",
    "exam": "MTS - 5 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 781,
    "question": "45 percent of a number exceeds 25 percent of the same number by 72. What is the value of the number?",
    "options": [
      "300",
      "320",
      "360",
      "400"
    ],
    "correct": 2,
    "answer": "360",
    "solution": "45% − 25% = 20% of the number = 72\nNumber = 72 × 100/20 = 360",
    "exam": "MTS - 6 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 782,
    "question": "Every day a vendor sells 60 percent of his vegetables and 20 percent of the remaining vegetables get spoilt overnight. If a total of 48 vegetables got spoilt on the first night, then how many vegetables did he sell on the first day?",
    "options": [
      "360",
      "300",
      "400",
      "480"
    ],
    "correct": 0,
    "answer": "360",
    "solution": "Let total = x; remaining after sale = 0.4x\nSpoilt = 20% of 0.4x = 0.08x = 48\nx = 600\nSold = 60% of 600 = 360",
    "exam": "MTS - 6 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 783,
    "question": "A man spends 83% of his income. If his income increases by 23% and his expenditure increases by 13%, find the percentage increase in his savings.",
    "options": [
      "61.82%",
      "67.82%",
      "71.82%",
      "77.82%"
    ],
    "correct": 2,
    "answer": "71.82%",
    "solution": "Income 100, spending 83, savings 17\nNew income 123, new spending 83 × 1.13 = 93.79\nNew savings = 29.21, increase = 12.21\n% increase = 12.21/17 × 100 ≈ 71.82%",
    "exam": "MTS - 9 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 784,
    "question": "A student was supposed to multiply a number by 19/18 but instead multiplied it by 9/8. Find the percentage error in the student's calculation.",
    "options": [
      "7.58%",
      "8.58%",
      "5.58%",
      "6.58%"
    ],
    "correct": 3,
    "answer": "6.58%",
    "solution": "Error = 9/8 − 19/18 = (81 − 76)/72 = 5/72\n% error = (5/72) ÷ (19/18) × 100 = 5/76 × 100\n≈ 6.58%",
    "exam": "MTS - 9 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  }
];

export const easyMcqQuestions = [];

export const mcqQuestions = [];
