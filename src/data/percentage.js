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

export const easyMcqQuestions = [
  {
    id: 1,
    difficulty: "Medium",
    question: "What is 35% of 640?",
    options: ["224", "214", "204", "234"],
    correct: 0,
    explanation: "35% of 640 = (35/100) × 640 = 224. Shortcut: 30% = 192, 5% = 32, total = 224."
  },
  {
    id: 2,
    difficulty: "Medium",
    question: "Express 7/20 as a percentage.",
    options: ["30%", "35%", "40%", "45%"],
    correct: 1,
    explanation: "7/20 = (7/20) × 100 = 35%. Alternatively, 7/20 = 35/100 = 35%."
  },
  {
    id: 3,
    difficulty: "Medium",
    question: "If the price of an item increases from Rs 450 to Rs 540, what is the percentage increase?",
    options: ["20%", "18%", "15%", "22%"],
    correct: 0,
    explanation: "Increase = 540 − 450 = 90. % Increase = (90/450) × 100 = 20%. Shortcut: 90/450 = 1/5 = 20%."
  },
  {
    id: 4,
    difficulty: "Medium",
    question: "45 is what percentage of 180?",
    options: ["20%", "25%", "30%", "35%"],
    correct: 1,
    explanation: "45/180 = 1/4 = 25%."
  },
  {
    id: 5,
    difficulty: "Medium",
    question: "A shirt originally priced at Rs 800 is sold at a 15% discount. What is the selling price?",
    options: ["Rs 680", "Rs 670", "Rs 660", "Rs 690"],
    correct: 0,
    explanation: "Discount = 15% of 800 = 120. SP = 800 − 120 = 680."
  },
  {
    id: 6,
    difficulty: "Medium",
    question: "What percentage of 250 is 37.5?",
    options: ["12%", "13%", "14%", "15%"],
    correct: 3,
    explanation: "37.5/250 = 375/2500 = 15/100 = 15%."
  },
  {
    id: 7,
    difficulty: "Medium",
    question: "The population of a village increases by 5% annually. If the current population is 20,000, what will it be after 1 year?",
    options: ["20, 500", "20, 800", "21, 000", "21, 500"],
    correct: 0,
    explanation: "After 1 year = 20000 × 1.05 = 21000."
  },
  {
    id: 8,
    difficulty: "Medium",
    question: "A machine bought for Rs 1,00,000 depreciates at 10% per year. What is its value after 1 year?",
    options: ["Rs 89, 000", "Rs 88, 000", "Rs 90, 000", "Rs 91, 000"],
    correct: 0,
    explanation: "Depreciation = 10% of 100000 = 10000. Value = 100000 − 10000 = 90000."
  },
  {
    id: 9,
    difficulty: "Medium",
    question: "Convert 62.5% to a fraction in lowest terms.",
    options: ["3/5", "5/8", "7/10", "2/3"],
    correct: 1,
    explanation: "62.5% = 62.5/100 = 625/1000 = 5/8."
  },
  {
    id: 10,
    difficulty: "Medium",
    question: "If A's income is Rs 15,000 and he saves 20% of it, what is his expenditure?",
    options: ["Rs 11, 000", "Rs 11, 500", "Rs 12, 000", "Rs 12, 500"],
    correct: 0,
    explanation: "Savings = 20% of 15000 = 3000. Expenditure = 15000 − 3000 = 12000."
  },
  {
    id: 11,
    difficulty: "Medium",
    question: "A number is increased by 10% and then the resulting number is decreased by 10%. The net change is:",
    options: ["0%", "−1%", "1%", "−2%"],
    correct: 1,
    explanation: "Net change = −x²/100 = −100/100 = −1%. So there is a 1% decrease."
  },
  {
    id: 12,
    difficulty: "Medium",
    question: "What is 12.5% of 480?",
    options: ["60", "56", "48", "64"],
    correct: 0,
    explanation: "12.5% = 1/8. So 480/8 = 60."
  },
  {
    id: 13,
    difficulty: "Medium",
    question: "If the salary of a worker increases from Rs 8,000 to Rs 10,000, the percentage increase is:",
    options: ["20%", "25%", "30%", "15%"],
    correct: 1,
    explanation: "Increase = 2000. % Increase = (2000/8000) × 100 = 25%."
  },
  {
    id: 14,
    difficulty: "Medium",
    question: "An article is sold for Rs 540 at a profit of 8%. What was the cost price?",
    options: ["Rs 500", "Rs 495", "Rs 490", "Rs 510"],
    correct: 0,
    explanation: "CP = SP × 100/(100 + Profit%) = 540 × 100/108 = 500."
  },
  {
    id: 15,
    difficulty: "Medium",
    question: "Express 0.045 as a percentage.",
    options: ["0.45%", "4.5%", "45%", "0.045%"],
    correct: 1,
    explanation: "0.045 × 100 = 4.5%."
  },
  {
    id: 16,
    difficulty: "Medium",
    question: "In a class of 80 students, 60% are boys. How many girls are there?",
    options: ["32", "30", "28", "34"],
    correct: 0,
    explanation: "Boys = 60% of 80 = 48. Girls = 80 − 48 = 32."
  },
  {
    id: 17,
    difficulty: "Medium",
    question: "Two numbers are respectively 20% and 50% more than a third number. What percentage is the first number of the second?",
    options: ["80%", "75%", "70%", "85%"],
    correct: 0,
    explanation: "Let the third number = 100. First = 120, Second = 150. First as % of second = (120/150) × 100 = 80%."
  },
  {
    id: 18,
    difficulty: "Medium",
    question: "If 20% of a number is 70, what is the number?",
    options: ["300", "350", "400", "280"],
    correct: 1,
    explanation: "20% of x = 70 → x = 70 × 100/20 = 350."
  },
  {
    id: 19,
    difficulty: "Medium",
    question: "A shopkeeper marks up his goods by 40% and then offers a 10% discount. His profit percentage is:",
    options: ["24%", "26%", "28%", "30%"],
    correct: 1,
    explanation: "Net effect = 40 − 10 − (40×10)/100 = 30 − 4 = 26%. Profit is 26%."
  },
  {
    id: 20,
    difficulty: "Medium",
    question: "What is 150% of 80?",
    options: ["120", "110", "100", "130"],
    correct: 0,
    explanation: "150% of 80 = (150/100) × 80 = 1.5 × 80 = 120."
  },
  {
    id: 21,
    difficulty: "Medium",
    question: "The price of rice increases by 30%. By what percentage must consumption be reduced to keep expenditure unchanged?",
    options: ["23.08%", "21.5%", "20%", "25%"],
    correct: 0,
    explanation: "Required reduction = [increase/(100 + increase)] × 100 = (30/130) × 100 = 23.08%."
  },
  {
    id: 22,
    difficulty: "Medium",
    question: "A value increases by 20% and then by 25%. The total percentage increase is:",
    options: ["50%", "47.5%", "45%", "52.5%"],
    correct: 0,
    explanation: "Net = 20 + 25 + (20×25)/100 = 45 + 5 = 50%."
  },
  {
    id: 23,
    difficulty: "Medium",
    question: "If 30% of a class of 150 students failed in English and 25% failed in Hindi, and 10% failed in both, what percentage passed in both?",
    options: ["55%", "50%", "45%", "60%"],
    correct: 0,
    explanation: "Failed in at least one = 30 + 25 − 10 = 45%. Passed in both = 100 − 45 = 55%."
  },
  {
    id: 24,
    difficulty: "Medium",
    question: "What fraction is 16.67%?",
    options: ["1/5", "1/6", "1/7", "1/8"],
    correct: 1,
    explanation: "16.67% = 16.67/100 = 1/6. This is a standard fraction-percentage equivalent."
  },
  {
    id: 25,
    difficulty: "Medium",
    question: "A earns 25% more than B. B earns what percent less than A?",
    options: ["15%", "20%", "22%", "25%"],
    correct: 1,
    explanation: "If A is x% more than B, then B is [x/(100+x)] × 100 % less than A. = (25/125) × 100 = 20%."
  },
  {
    id: 26,
    difficulty: "Medium",
    question: "In an election between two candidates, 75% of the voters cast their votes. The winning candidate got 60% of the votes cast and won by 1500 votes. Find the total number of registered voters.",
    options: ["10000", "9000", "8000", "12000"],
    correct: 0,
    explanation: "Winner got 60%, loser got 40% of votes cast. Difference = 20% of votes cast = 1500. Votes cast = 7500. Votes cast = 75% of registered. Registered = 7500/0.75 = 10000."
  },
  {
    id: 27,
    difficulty: "Medium",
    question: "A man spends 75% of his income. If his income increases by 20% and expenditure increases by 10%, what is the percentage increase in his savings?",
    options: ["40%", "50%", "55%", "60%"],
    correct: 1,
    explanation: "Let income = 100, expenditure = 75, savings = 25. New income = 120, new expenditure = 75 × 1.1 = 82.5. New savings = 120 − 82.5 = 37.5. % increase = (12.5/25) × 100 = 50%."
  },
  {
    id: 28,
    difficulty: "Easy",
    question: "Express 3/8 as a percentage.",
    options: ["37.5%", "35%", "33.5%", "38.5%"],
    correct: 0,
    explanation: "3/8 = (3/8) × 100 = 37.5%."
  },
  {
    id: 29,
    difficulty: "Medium",
    question: "The ratio of A to B is 3:5. A is what percentage of B?",
    options: ["60%", "55%", "50%", "65%"],
    correct: 0,
    explanation: "A/B = 3/5 = 0.6 = 60%. So A is 60% of B."
  },
  {
    id: 30,
    difficulty: "Medium",
    question: "A student gets 80 marks out of 120. What percentage above or below 50% marks does the student score?",
    options: ["14.67% above", "16.67% above", "18.67% above", "12.67% above"],
    correct: 1,
    explanation: "Percentage scored = (80/120) × 100 = 66.67%. Difference from 50% = 16.67 percentage points above."
  },
  {
    id: 31,
    difficulty: "Medium",
    question: "If a number x is 20% less than another number y, then y is what percent more than x?",
    options: ["25%", "22.5%", "20%", "30%"],
    correct: 0,
    explanation: "If x is 20% less than y: x = 0.8y, so y = x/0.8 = 1.25x. y is 25% more than x. Formula: [20/(100−20)] × 100 = 25%."
  },
  {
    id: 32,
    difficulty: "Easy",
    question: "What is 8.33% of 360?",
    options: ["28", "30", "32", "36"],
    correct: 1,
    explanation: "8.33% = 1/12. So 360/12 = 30."
  },
  {
    id: 33,
    difficulty: "Medium",
    question: "A mixture has 40 litres of milk and 10 litres of water. What percentage of the mixture is water?",
    options: ["20%", "18%", "15%", "25%"],
    correct: 0,
    explanation: "Total mixture = 40 + 10 = 50 litres. Water percentage = (10/50) × 100 = 20%."
  },
  {
    id: 34,
    difficulty: "Medium",
    question: "A sum of Rs 5000 amounts to Rs 5800 in 2 years at simple interest. The rate of interest is:",
    options: ["8%", "7%", "6%", "9%"],
    correct: 0,
    explanation: "SI = 5800 − 5000 = 800. R = (SI × 100)/(P × T) = (800 × 100)/(5000 × 2) = 8%."
  },
  {
    id: 35,
    difficulty: "Medium",
    question: "A reduction of 20% in the price of apples enables a buyer to get 5 more apples for Rs 400. Find the reduced price per apple.",
    options: ["Rs 16", "Rs 15", "Rs 14", "Rs 18"],
    correct: 0,
    explanation: "Let original price = P per apple. Original count = 400/P. New price = 0.8P. New count = 400/0.8P = 500/P. Extra apples = 500/P − 400/P = 100/P = 5. So P = 20. Reduced price = 0.8 × 20 = 16."
  },
  {
    id: 36,
    difficulty: "Easy",
    question: "What is 75% of 320?",
    options: ["240", "230", "220", "250"],
    correct: 0,
    explanation: "75% = 3/4. So 320 × 3/4 = 240."
  },
  {
    id: 37,
    difficulty: "Medium",
    question: "A fruit seller had some oranges. He sells 40% oranges and still has 420 oranges. How many oranges did he originally have?",
    options: ["700", "650", "600", "750"],
    correct: 0,
    explanation: "He sold 40%, so 60% remain. 60% of original = 420. Original = 420 × 100/60 = 700."
  },
  {
    id: 38,
    difficulty: "Medium",
    question: "After two successive discounts of 10% and 20%, an article is sold for Rs 576. What was the original price?",
    options: ["Rs 800", "Rs 780", "Rs 750", "Rs 820"],
    correct: 0,
    explanation: "After 10% discount: price = 0.9 × Original. After 20%: 0.8 × 0.9 × Original = 0.72 × Original = 576. Original = 576/0.72 = 800."
  },
  {
    id: 39,
    difficulty: "Easy",
    question: "6 is what percent of 24?",
    options: ["20%", "25%", "30%", "15%"],
    correct: 1,
    explanation: "6/24 = 1/4 = 25%."
  },
  {
    id: 40,
    difficulty: "Medium",
    question: "If the side of a square is increased by 25%, by what percent does the area increase?",
    options: ["50%", "50.25%", "62.5%", "56.25%"],
    correct: 3,
    explanation: "% change in area = 2 × 25 + 25²/100 = 50 + 6.25 = 56.25%."
  },
  {
    id: 41,
    difficulty: "Medium",
    question: "A man saves 10% of his income. If his income increases by 20% and he still saves the same percentage, by what percentage does his savings increase?",
    options: ["10%", "15%", "25%", "20%"],
    correct: 3,
    explanation: "Let income = 100, savings = 10. New income = 120, new savings = 10% of 120 = 12. % increase in savings = (2/10) × 100 = 20%."
  },
  {
    id: 42,
    difficulty: "Medium",
    question: "A trader marks his goods 50% above cost price and gives a 20% discount. His profit percent is:",
    options: ["18%", "20%", "22%", "24%"],
    correct: 1,
    explanation: "Net = 50 − 20 − (50×20)/100 = 30 − 10 = 20%. Profit = 20%."
  },
  {
    id: 43,
    difficulty: "Easy",
    question: "What is 200% of 45?",
    options: ["80", "85", "95", "90"],
    correct: 3,
    explanation: "200% of 45 = 2 × 45 = 90."
  },
  {
    id: 44,
    difficulty: "Medium",
    question: "A person spends 40% on food, 25% on rent, 15% on transport, and saves the rest. If the monthly income is Rs 50,000, what are the savings?",
    options: ["Rs 8,000", "Rs 9,000", "Rs 11,000", "Rs 10,000"],
    correct: 3,
    explanation: "Total expenditure % = 40 + 25 + 15 = 80%. Savings = 20% of 50000 = 10000."
  },
  {
    id: 45,
    difficulty: "Medium",
    question: "The population of a town decreases by 10% per year. If the current population is 81,000, what was it 2 years ago?",
    options: ["96,000", "98,000", "102,000", "100,000"],
    correct: 3,
    explanation: "Let original = P. P × (0.9)² = 81000. P × 0.81 = 81000. P = 100000."
  },
  {
    id: 46,
    difficulty: "Easy",
    question: "Convert 33.33% to a fraction.",
    options: ["1/4", "1/3", "2/5", "3/10"],
    correct: 1,
    explanation: "33.33% = 33.33/100 = 1/3."
  },
  {
    id: 47,
    difficulty: "Medium",
    question: "An item costs Rs 1200 after a 25% increase. What was the original price?",
    options: ["Rs 900", "Rs 940", "Rs 980", "Rs 960"],
    correct: 3,
    explanation: "Original × 1.25 = 1200. Original = 1200/1.25 = 960. Shortcut: 25% increase means multiplier is 5/4, so original = 1200 × 4/5 = 960."
  },
  {
    id: 48,
    difficulty: "Medium",
    question: "10% of 10% of 10% of 10000 equals:",
    options: ["1", "10", "100", "1000"],
    correct: 1,
    explanation: "10% of 10000 = 1000. 10% of 1000 = 100. 10% of 100 = 10."
  },
  {
    id: 49,
    difficulty: "Easy",
    question: "If a number is decreased by 50%, the result is 60. What is the original number?",
    options: ["100", "110", "130", "120"],
    correct: 3,
    explanation: "50% of original = 60. Original = 60 × 100/50 = 120."
  },
  {
    id: 50,
    difficulty: "Medium",
    question: "A company's revenue increased from Rs 2.5 lakhs to Rs 3 lakhs. The percentage increase is:",
    options: ["15%", "18%", "22%", "20%"],
    correct: 3,
    explanation: "Increase = 50000. % Increase = (50000/250000) × 100 = 20%."
  },
  {
    id: 51,
    difficulty: "Medium",
    question: "The salary of a person was decreased by 30% and subsequently increased by 30%. How much percent does he lose?",
    options: ["6%", "7%", "8%", "9%"],
    correct: 3,
    explanation: "Net change = −x²/100 = −(30)²/100 = −9%. The person loses 9%."
  },
  {
    id: 52,
    difficulty: "Medium",
    question: "In a basket, the ratio of red to green apples is 2:3. What percentage of apples are red?",
    options: ["30%", "35%", "45%", "40%"],
    correct: 3,
    explanation: "Red = 2 parts, Total = 2 + 3 = 5 parts. Red % = (2/5) × 100 = 40%."
  },
  {
    id: 53,
    difficulty: "Medium",
    question: "A vendor bought toffees at 6 for a rupee and sold them at 5 for a rupee. His profit percent is:",
    options: ["16.67%", "18%", "25%", "20%"],
    correct: 3,
    explanation: "CP of 1 toffee = 1/6. SP of 1 toffee = 1/5. Profit = 1/5 − 1/6 = 1/30. Profit% = (1/30)/(1/6) × 100 = (1/30 × 6) × 100 = 20%."
  },
  {
    id: 54,
    difficulty: "Easy",
    question: "Express 5/6 as a percentage (approx).",
    options: ["80.33%", "82.33%", "85.33%", "83.33%"],
    correct: 3,
    explanation: "5/6 × 100 = 500/6 = 83.33%."
  },
  {
    id: 55,
    difficulty: "Medium",
    question: "A person's income increases by 15% but the tax rate on income increases from 10% to 13%. The net increase in the amount of tax paid is:",
    options: ["46%", "49.5%", "52%", "42%"],
    correct: 1,
    explanation: "Let income = 100. Old tax = 10% of 100 = 10. New income = 115. New tax = 13% of 115 = 14.95. % increase in tax = (4.95/10) × 100 = 49.5%."
  },
  {
    id: 56,
    difficulty: "Medium",
    question: "If 120% of a number is 360, then 80% of the same number is:",
    options: ["220", "230", "250", "240"],
    correct: 3,
    explanation: "120% of N = 360 → N = 300. 80% of 300 = 240."
  },
  {
    id: 57,
    difficulty: "Medium",
    question: "A student must score 40% to pass. She gets 178 and fails by 22 marks. What are the maximum marks?",
    options: ["450", "475", "550", "500"],
    correct: 3,
    explanation: "Passing marks = 178 + 22 = 200. 40% of max = 200. Max = 200/0.4 = 500."
  },
  {
    id: 58,
    difficulty: "Easy",
    question: "25% of 25% of a number is 25. What is the number?",
    options: ["200", "300", "500", "400"],
    correct: 3,
    explanation: "25% of 25% of x = 25. (1/4)(1/4)x = 25. x/16 = 25. x = 400."
  },
  {
    id: 59,
    difficulty: "Medium",
    question: "A book is sold for Rs 460 at a loss of 8%. What is the cost price?",
    options: ["Rs 490", "Rs 495", "Rs 510", "Rs 500"],
    correct: 3,
    explanation: "CP = SP × 100/(100 − Loss%) = 460 × 100/92 = 500."
  },
  {
    id: 60,
    difficulty: "Medium",
    question: "The length of a rectangle is increased by 40% and width decreased by 20%. What is the change in area?",
    options: ["8% increase", "10% increase", "14% increase", "12% increase"],
    correct: 3,
    explanation: "Net change in area = 40 − 20 − (40 × 20)/100 = 20 − 8 = 12%. Area increases by 12%."
  },
  {
    id: 61,
    difficulty: "Medium",
    question: "A person's monthly income is Rs 30,000. He pays 5% of it as professional tax. After paying the tax, he spends 20% on rent. What amount does he spend on rent?",
    options: ["Rs 5,500", "Rs 5,600", "Rs 5,800", "Rs 5,700"],
    correct: 3,
    explanation: "After tax: 30000 × 0.95 = 28500. Rent = 20% of 28500 = 5700."
  },
  {
    id: 62,
    difficulty: "Easy",
    question: "Express 11.11% as a fraction in lowest terms.",
    options: ["1/8", "1/9", "1/10", "1/11"],
    correct: 1,
    explanation: "11.11% = 11.11/100 = 1/9. Standard fraction-percentage equivalent."
  },
  {
    id: 63,
    difficulty: "Medium",
    question: "A certain factory employed 600 men, 200 women, and 200 children. The average daily wage for a man is Rs 25, for a woman Rs 20, and for a child Rs 8. The average daily wage of the entire factory per person is:",
    options: ["Rs 19.80", "Rs 20.20", "Rs 21.00", "Rs 20.60"],
    correct: 3,
    explanation: "Total wages = 600×25 + 200×20 + 200×8 = 15000 + 4000 + 1600 = 20600. Total persons = 1000. Average = 20600/1000 = Rs 20.60."
  },
  {
    id: 64,
    difficulty: "Medium",
    question: "The price of sugar rose by 20%. By how much percent must a household reduce its consumption to maintain the same expenditure?",
    options: ["12.5%", "15%", "18%", "16.67%"],
    correct: 3,
    explanation: "Reduction = [20/(100+20)] × 100 = 20/120 × 100 = 16.67%."
  },
  {
    id: 65,
    difficulty: "Easy",
    question: "What is 66.67% of 150?",
    options: ["90", "95", "100", "105"],
    correct: 2,
    explanation: "66.67% = 2/3. So 2/3 of 150 = 100."
  },
  {
    id: 66,
    difficulty: "Medium",
    question: "A number is 20% more than the first number and 30% less than the third number. The first number is what percentage of the third number?",
    options: ["52.5%", "56%", "58.33%", "60%"],
    correct: 2,
    explanation: "Let second = S. First = S/1.2 = 5S/6. Third: S = 0.7 × Third → Third = S/0.7 = 10S/7. First/Third = (5S/6)/(10S/7) = (5/6)×(7/10) = 35/60 = 7/12 = 58.33%."
  },
  {
    id: 67,
    difficulty: "Medium",
    question: "If the numerator of a fraction is increased by 20% and the denominator is decreased by 10%, the new fraction is 20/27. What is the original fraction?",
    options: ["1/2", "3/5", "2/3", "5/9"],
    correct: 3,
    explanation: "Let original = a/b. New fraction = 1.2a / 0.9b = 20/27. So a/b = (20/27) × (0.9/1.2) = (20 × 0.9)/(27 × 1.2) = 18/32.4 = 5/9."
  },
  {
    id: 68,
    difficulty: "Easy",
    question: "If the profit on selling an article for Rs 700 is 40%, what is the cost price?",
    options: ["Rs 480", "Rs 490", "Rs 500", "Rs 510"],
    correct: 2,
    explanation: "CP = SP × 100/(100 + 40) = 700 × 100/140 = 500."
  },
  {
    id: 69,
    difficulty: "Medium",
    question: "The value of a car depreciates by 20% each year. If the car is worth Rs 3,20,000 after 2 years, what was its original price?",
    options: ["Rs 4,50,000", "Rs 4,80,000", "Rs 5,00,000", "Rs 5,20,000"],
    correct: 2,
    explanation: "Original × (0.8)² = 320000. Original × 0.64 = 320000. Original = 320000/0.64 = 500000."
  },
  {
    id: 70,
    difficulty: "Medium",
    question: "Three successive increases of 10%, 20%, and 25% are equivalent to a single increase of:",
    options: ["55%", "60%", "65%", "62.5%"],
    correct: 2,
    explanation: "Multiplier = 1.1 × 1.2 × 1.25 = 1.65. Net increase = 65%."
  },
  {
    id: 71,
    difficulty: "Medium",
    question: "A man invests Rs 10,000 at 10% per annum compound interest. The difference between CI for the 3rd year and the 2nd year is:",
    options: ["Rs 100", "Rs 110", "Rs 121", "Rs 130"],
    correct: 1,
    explanation: "CI for 2nd year = 10000×(1.1)² − 10000×1.1 = 12100 − 11000 = 1100. CI for 3rd year = 10000×(1.1)³ − 10000×(1.1)² = 13310 − 12100 = 1210. Difference = 1210 − 1100 = 110."
  },
  {
    id: 72,
    difficulty: "Easy",
    question: "40% of a number is added to 120 to get the number. The number is:",
    options: ["180", "190", "200", "210"],
    correct: 2,
    explanation: "0.4N + 120 = N → 120 = 0.6N → N = 200."
  },
  {
    id: 73,
    difficulty: "Medium",
    question: "In a school, 40% of the students play cricket, 50% play football, and 10% play both. What percentage play neither?",
    options: ["15%", "18%", "20%", "25%"],
    correct: 2,
    explanation: "At least one sport = 40 + 50 − 10 = 80%. Neither = 100 − 80 = 20%."
  },
  {
    id: 74,
    difficulty: "Medium",
    question: "If the length and breadth of a rectangle are each increased by 10%, the percentage increase in the perimeter is:",
    options: ["5%", "8%", "10%", "20%"],
    correct: 2,
    explanation: "Perimeter = 2(l + b). If both increase by 10%, new perimeter = 2(1.1l + 1.1b) = 1.1 × 2(l+b). % Increase = 10%."
  },
  {
    id: 75,
    difficulty: "Easy",
    question: "Find 14.28% of 490.",
    options: ["60", "65", "70", "75"],
    correct: 2,
    explanation: "14.28% = 1/7. So 490/7 = 70."
  },
  {
    id: 76,
    difficulty: "Medium",
    question: "If 40% of (A − B) = 30% of (A + B), then what percentage of A is B?",
    options: ["12.5%", "14.29%", "16.67%", "18%"],
    correct: 1,
    explanation: "0.4(A − B) = 0.3(A + B). 0.4A − 0.4B = 0.3A + 0.3B. 0.1A = 0.7B. B/A = 0.1/0.7 = 1/7 = 14.29%."
  },
  {
    id: 77,
    difficulty: "Medium",
    question: "The population of a town increases by 10% in the first year and decreases by 10% in the second year. If the present population is 99,000, what was the population 2 years ago?",
    options: ["96,000", "98,000", "100,000", "102,000"],
    correct: 2,
    explanation: "Let original = P. P × 1.1 × 0.9 = 99000. P × 0.99 = 99000. P = 100000."
  },
  {
    id: 78,
    difficulty: "Easy",
    question: "What is 87.5% of 64?",
    options: ["50", "52", "54", "56"],
    correct: 3,
    explanation: "87.5% = 7/8. So 64 × 7/8 = 56."
  },
  {
    id: 79,
    difficulty: "Medium",
    question: "A man sells two articles each at Rs 1200. On one he gains 20% and on the other he loses 20%. What is the overall gain or loss percent?",
    options: ["4% loss", "2% loss", "No gain no loss", "4% gain"],
    correct: 0,
    explanation: "When SP is same and profit% = loss% = x%, there is always a loss of x²/100 %. Loss = 20²/100 = 4%. Total CP = 1200×100/120 + 1200×100/80 = 1000 + 1500 = 2500. Total SP = 2400. Loss = 100. Loss% = 100/2500 × 100 = 4%."
  },
  {
    id: 80,
    difficulty: "Medium",
    question: "If the diameter of a sphere is decreased by 25%, by how much percent does its surface area decrease?",
    options: ["36.25%", "40%", "43.75%", "50%"],
    correct: 2,
    explanation: "Surface area is proportional to diameter². % change = −2(25) + 25²/100 = −50 + 6.25 = −43.75%. So surface area decreases by 43.75%."
  },
  {
    id: 81,
    difficulty: "Medium",
    question: "A man saves Rs 200 which is 8% of his monthly income. His monthly expenditure is:",
    options: ["Rs 2,100", "Rs 2,200", "Rs 2,300", "Rs 2,500"],
    correct: 2,
    explanation: "Income = 200 × 100/8 = 2500. Expenditure = 2500 − 200 = 2300."
  },
  {
    id: 82,
    difficulty: "Easy",
    question: "Convert 0.125 to a percentage.",
    options: ["1.25%", "12.5%", "125%", "0.125%"],
    correct: 1,
    explanation: "0.125 × 100 = 12.5%."
  },
  {
    id: 83,
    difficulty: "Medium",
    question: "Three candidates A, B, and C contested an election. A received 40% of total votes, B received 35%, and C received the remaining. If A won by 1500 votes over B, what is the total number of votes?",
    options: ["25,000", "28,000", "30,000", "32,000"],
    correct: 2,
    explanation: "A − B = 40% − 35% = 5% of total = 1500. Total = 1500/0.05 = 30000."
  },
  {
    id: 84,
    difficulty: "Medium",
    question: "A number when increased by 25% becomes 750. If it is decreased by 15%, the result is:",
    options: ["480", "500", "510", "520"],
    correct: 2,
    explanation: "Original = 750 × 100/125 = 600. Decreased by 15%: 600 × 0.85 = 510."
  },
  {
    id: 85,
    difficulty: "Easy",
    question: "What percentage is equivalent to 1/11?",
    options: ["8.09%", "9.09%", "10.09%", "11.09%"],
    correct: 1,
    explanation: "1/11 = (1/11) × 100 = 9.09%."
  },
  {
    id: 86,
    difficulty: "Medium",
    question: "A man bought goods for Rs 6000 and sold half at 20% profit and the other half at 10% loss. His overall profit percentage is:",
    options: ["3%", "4%", "5%", "6%"],
    correct: 2,
    explanation: "Profit from half at 20%: 3000 × 0.20 = 600. Loss from other half at 10%: 3000 × 0.10 = 300. Net profit = 600 − 300 = 300. Profit% = (300/6000) × 100 = 5%."
  },
  {
    id: 87,
    difficulty: "Medium",
    question: "In a mixture of 60 litres, the ratio of milk to water is 2:1. How much water must be added so that the ratio of milk to water becomes 1:1?",
    options: ["15 litres", "18 litres", "20 litres", "25 litres"],
    correct: 2,
    explanation: "Milk = 2/3 × 60 = 40 litres. Water = 20 litres. For 1:1 ratio, water = milk = 40. Water to add = 40 − 20 = 20 litres."
  },
  {
    id: 88,
    difficulty: "Medium",
    question: "The price of an article was first increased by 10% and then again by 20%. If the final price is Rs 528, the original price was:",
    options: ["Rs 380", "Rs 400", "Rs 420", "Rs 440"],
    correct: 1,
    explanation: "Original × 1.1 × 1.2 = 528. Original × 1.32 = 528. Original = 528/1.32 = 400."
  },
  {
    id: 89,
    difficulty: "Easy",
    question: "What is 6.25% of 800?",
    options: ["40", "45", "50", "55"],
    correct: 2,
    explanation: "6.25% = 1/16. So 800/16 = 50."
  },
  {
    id: 90,
    difficulty: "Medium",
    question: "A train of passengers has 50% men, 30% women, and the rest children. If 10% of men, 20% of women, and 30% of children hold reserved tickets, what percentage of passengers hold reserved tickets?",
    options: ["15%", "16%", "17%", "18%"],
    correct: 2,
    explanation: "Children = 100 − 50 − 30 = 20%. Reserved = 10% of 50 + 20% of 30 + 30% of 20 = 5 + 6 + 6 = 17%."
  },
  {
    id: 91,
    difficulty: "Medium",
    question: "A person scores 72% in an exam. If the passing mark is 60% and the person scored 48 marks above the passing mark, what are the maximum marks?",
    options: ["350", "380", "400", "420"],
    correct: 2,
    explanation: "72% − 60% = 12% of max = 48 marks. Max = 48/0.12 = 400."
  },
  {
    id: 92,
    difficulty: "Easy",
    question: "What is 37.5% of 720?",
    options: ["250", "260", "270", "280"],
    correct: 2,
    explanation: "37.5% = 3/8. So 720 × 3/8 = 270."
  },
  {
    id: 93,
    difficulty: "Medium",
    question: "The consumption of petrol per km when speed is increased by 40% is given by the relation: new consumption = (7/5) of old consumption. If the price of petrol increases by 25%, what should be the percentage change in budget to travel the same distance?",
    options: ["60%", "65%", "70%", "75%"],
    correct: 3,
    explanation: "New consumption = 7/5 old. New price = 5/4 old. New cost = (7/5)(5/4) = 7/4 = 175% of old. Budget increase = 75%."
  },
  {
    id: 94,
    difficulty: "Medium",
    question: "A is 150% of B. B is what percent of A?",
    options: ["55.56%", "60%", "66.67%", "75%"],
    correct: 2,
    explanation: "A = 1.5B. B = A/1.5 = 2A/3 = 66.67% of A."
  },
  {
    id: 95,
    difficulty: "Medium",
    question: "If a sphere's radius is overestimated by 3%, the approximate percentage error in the calculated volume is:",
    options: ["3%", "6%", "9%", "12%"],
    correct: 2,
    explanation: "Volume ∝ r³. For small errors, % error in volume ≈ 3 × (% error in r) = 3 × 3 = 9%."
  },
  {
    id: 96,
    difficulty: "Medium",
    question: "60% of the employees in a company are men. 40% of the men and 50% of the women are engineers. What percentage of employees are engineers?",
    options: ["42%", "44%", "46%", "48%"],
    correct: 1,
    explanation: "Men = 60%, Women = 40%. Engineers = 40% of 60 + 50% of 40 = 24 + 20 = 44%."
  },
  {
    id: 97,
    difficulty: "Easy",
    question: "20% of a number is 80. What is 45% of the same number?",
    options: ["160", "170", "180", "190"],
    correct: 2,
    explanation: "20% = 80 → number = 400. 45% of 400 = 180."
  },
  {
    id: 98,
    difficulty: "Medium",
    question: "After spending 35% on food, 20% on rent, and 10% on miscellaneous items, a person saves Rs 7000. His total income is:",
    options: ["Rs 18,000", "Rs 19,000", "Rs 20,000", "Rs 22,000"],
    correct: 2,
    explanation: "Expenditure = 35 + 20 + 10 = 65%. Savings = 35% of income = 7000. Income = 7000/0.35 = 20000."
  },
  {
    id: 99,
    difficulty: "Medium",
    question: "The population of a city increases at the rate of 5% per annum. If the present population is 1,85,220, what was it 3 years ago?",
    options: ["1,50,000", "1,55,000", "1,60,000", "1,65,000"],
    correct: 2,
    explanation: "P × (1.05)³ = 185220. (1.05)³ = 1.157625. P = 185220/1.157625 = 160000."
  },
  {
    id: 100,
    difficulty: "Medium",
    question: "The sides of a triangle are in the ratio 3:4:5. If the perimeter increases by 20%, the percentage increase in the area is:",
    options: ["20%", "36%", "40%", "44%"],
    correct: 3,
    explanation: "When all sides increase by 20%, each side is multiplied by 1.2. Area ∝ (side)². New area = (1.2)² × old area = 1.44 × old area. Increase = 44%."
  }
];

export const mcqQuestions = [
  {
    id: 1,
    difficulty: "Very Hard",
    question: "A shopkeeper sells an item at 20% profit. If he had bought it at 20% less and sold it for Rs 48 less, he would have still made 20% profit. Find the original cost price.",
    options: ["Rs 200", "Rs 225", "Rs 240", "Rs 250"],
    correct: 0,
    explanation: "Let CP = x. SP = 1.2x. New CP = 0.8x. New SP = 1.2x − 48. Profit 20% on new CP: 1.2(0.8x) = 1.2x − 48 → 0.96x = 1.2x − 48 → 0.24x = 48 → x = 200."
  },
  {
    id: 2,
    difficulty: "Very Hard",
    question: "The population of a town increases by 10% in the first year, decreases by 20% in the second year, and increases by 30% in the third year. If the final population is 34,320, what was the initial population?",
    options: ["28, 000", "30, 000", "32, 000", "35, 000"],
    correct: 3,
    explanation: "Let initial = P. P × 1.1 × 0.8 × 1.3 = 34320. P × 1.144 = 34320. P = 34320/1.144 = 30000."
  },
  {
    id: 3,
    difficulty: "Very Hard",
    question: "In a class, 60% students passed in English and 70% passed in Maths. If 20% failed in both subjects, what percentage passed in both?",
    options: ["50%", "48%", "45%", "52%"],
    correct: 0,
    explanation: "Passed in at least one subject = 100% − 20% = 80%. Using inclusion-exclusion on passing: P(E or M) = P(E) + P(M) − P(E and M). 80 = 60 + 70 − P(both). P(both) = 50%."
  },
  {
    id: 4,
    difficulty: "Very Hard",
    question: "A and B together have Rs 1,210. If 4/15 of A's amount is equal to 2/5 of B's amount, how much does B have?",
    options: ["Rs 484", "Rs 470", "Rs 460", "Rs 500"],
    correct: 0,
    explanation: "(4/15)A = (2/5)B → A/B = (2/5) × (15/4) = 30/20 = 3/2. So A:B = 3:2. Total = 5 parts = 1210. B = (2/5) × 1210 = 484."
  },
  {
    id: 5,
    difficulty: "Very Hard",
    question: "A merchant mixes three types of rice costing Rs 40, Rs 50, and Rs 60 per kg in the ratio 2:3:5. He sells the mixture at 20% profit. What is the selling price per kg?",
    options: ["Rs 63.60", "Rs 62.40", "Rs 61.20", "Rs 64.80"],
    correct: 0,
    explanation: "Cost per kg of mixture = (2×40 + 3×50 + 5×60)/(2+3+5) = (80 + 150 + 300)/10 = 530/10 = 53. SP = 53 × 1.2 = 63.60."
  },
  {
    id: 6,
    difficulty: "Very Hard",
    question: "The difference between CI and SI on a sum for 2 years at 10% per annum is Rs 50. The sum is:",
    options: ["Rs 4, 000", "Rs 4, 500", "Rs 5, 000", "Rs 5, 500"],
    correct: 0,
    explanation: "CI − SI for 2 years = P(R/100)² = P × (10/100)² = P/100 = 50. P = 5000."
  },
  {
    id: 7,
    difficulty: "Very Hard",
    question: "A number is successively increased by 20%, 25%, and then decreased by 40%. The net percentage change is:",
    options: ["−5%", "−8%", "0%", "−10%"],
    correct: 3,
    explanation: "Multiplier = 1.2 × 1.25 × 0.6 = 0.9. Net change = −10%."
  },
  {
    id: 8,
    difficulty: "Very Hard",
    question: "In an election, there are 3 candidates. The winner gets 50% more votes than the second and 100% more than the third. If 180 votes were declared invalid and total votes polled were 7980, how many valid votes did the winner get?",
    options: ["3600", "3400", "3200", "3800"],
    correct: 0,
    explanation: "Valid votes = 7980 − 180 = 7800. Let third = x. Winner = 2x. Second = Winner/1.5 = 2x/1.5 = 4x/3. Total: 2x + 4x/3 + x = (6x + 4x + 3x)/3 = 13x/3 = 7800. x = 1800. Winner = 2 × 1800 = 3600."
  },
  {
    id: 9,
    difficulty: "Very Hard",
    question: "A man's income is increased by 20% and then the increased income is decreased by 20%. Again, the reduced income is increased by 10%. What is the net percentage change in his income?",
    options: ["4.6% increase", "4.6% decrease", "5.6% decrease", "5.6% increase"],
    correct: 3,
    explanation: "Multiplier = 1.2 × 0.8 × 1.1 = 1.056. Net change = 5.6% increase."
  },
  {
    id: 10,
    difficulty: "Very Hard",
    question: "A sum of money becomes 3 times in 5 years at CI. In how many years will it become 27 times?",
    options: ["15 years", "12 years", "10 years", "20 years"],
    correct: 0,
    explanation: "P(1+r)⁵ = 3P → (1+r)⁵ = 3. For 27 times: (1+r)ⁿ = 27 = 3³ = [(1+r)⁵]³ = (1+r)¹⁵. So n = 15 years."
  },
  {
    id: 11,
    difficulty: "Very Hard",
    question: "If the price of an article is reduced by 20% and then increased by 25%, and finally reduced by 10%, the net percentage change in price is:",
    options: ["10% decrease", "8% decrease", "10% increase", "No change"],
    correct: 0,
    explanation: "Multiplier = 0.8 × 1.25 × 0.9 = 0.9. Net change = −10%. So 10% decrease."
  },
  {
    id: 12,
    difficulty: "Very Hard",
    question: "A dealer purchases goods for Rs 15,000. He sells 1/3 at a loss of 5% and the remaining at a profit of p%. If the overall profit is 10%, find p.",
    options: ["15%", "17.5%", "20%", "22.5%"],
    correct: 1,
    explanation: "1/3 of 15000 = 5000 at 5% loss: SP = 4750. Remaining = 10000 at p%: SP = 10000(1+p/100). Total SP = 15000 × 1.1 = 16500. 4750 + 10000(1+p/100) = 16500. 10000(1+p/100) = 11750. 1+p/100 = 1.175. p = 17.5%."
  },
  {
    id: 13,
    difficulty: "Very Hard",
    question: "The population of a town was 1,60,000 three years ago. If it increased by 3%, 2.5%, and 5% respectively in the last 3 years, the present population is:",
    options: ["1,76,500", "1,77,366", "1,78,024", "1,77,000"],
    correct: 1,
    explanation: "160000 × 1.03 × 1.025 × 1.05 = 160000 × 1.03 = 164800. 164800 × 1.025 = 168920. 168920 × 1.05 = 177366. Present population = 1,77,366."
  },
  {
    id: 14,
    difficulty: "Very Hard",
    question: "A person's expenditure and savings are in the ratio 4:1. If income increases by 20% and savings increase by 60%, by what percent does the expenditure increase?",
    options: ["8%", "10%", "12%", "15%"],
    correct: 1,
    explanation: "Let income = 5x. Expenditure = 4x, Savings = x. New income = 6x. New savings = 1.6x. New expenditure = 6x − 1.6x = 4.4x. % increase = (0.4x/4x) × 100 = 10%."
  },
  {
    id: 15,
    difficulty: "Very Hard",
    question: "A sum of money at SI amounts to Rs 2,240 in 2 years and Rs 2,600 in 5 years. The rate of interest per annum is:",
    options: ["6%", "5%", "4%", "8%"],
    correct: 0,
    explanation: "SI for 3 years = 2600 − 2240 = 360. SI per year = 120. SI for 2 years = 240. Principal = 2240 − 240 = 2000. Rate = (SI per year × 100) / P = (120 × 100)/2000 = 6%."
  },
  {
    id: 16,
    difficulty: "Very Hard",
    question: "If the length, breadth, and height of a cuboid are increased by 10%, 20%, and 15% respectively, the percentage increase in volume is:",
    options: ["51.8%", "52.2%", "53.4%", "51.06%"],
    correct: 0,
    explanation: "New volume = V × 1.1 × 1.2 × 1.15 = V × 1.518. % increase = 51.8%."
  },
  {
    id: 17,
    difficulty: "Very Hard",
    question: "A man deposits Rs 20,000 in a bank at 10% CI per annum. After 2 years he withdraws Rs 5,000 and the remaining continues at the same rate. What is the total amount after 3 years from the start?",
    options: ["Rs 20,780", "Rs 21,120", "Rs 21,560", "Rs 22,000"],
    correct: 1,
    explanation: "After 2 years: 20000 × (1.1)² = 24200. Withdraws 5000. Remaining = 19200. After 1 more year: 19200 × 1.1 = 21120."
  },
  {
    id: 18,
    difficulty: "Hard",
    question: "A reduction of 25% in the price of tea enables a person to buy 5 kg more for Rs 600. The reduced price per kg is:",
    options: ["Rs 28", "Rs 30", "Rs 32", "Rs 35"],
    correct: 1,
    explanation: "Let original price = P. Reduced price = 0.75P. Original qty = 600/P. New qty = 600/0.75P = 800/P. Extra = 800/P − 600/P = 200/P = 5. P = 40. Reduced price = 0.75 × 40 = 30."
  },
  {
    id: 19,
    difficulty: "Very Hard",
    question: "A and B invest in a business in the ratio 3:2. If 5% of the total profit goes to charity and A's share of the remaining profit is Rs 8,550, the total profit is:",
    options: ["Rs 14, 000", "Rs 14, 500", "Rs 15, 000", "Rs 16, 000"],
    correct: 0,
    explanation: "Remaining profit = 95% of total. A's share = 3/5 of 95% of total = 8550. Total × 0.95 × 0.6 = 8550. Total × 0.57 = 8550. Total = 8550/0.57 = 15000."
  },
  {
    id: 20,
    difficulty: "Hard",
    question: "Two students appeared for an exam. One of them scored 9 marks more than the other, and the marks of the higher scorer was 56% of the total marks of both. What are the marks of the higher scorer?",
    options: ["42", "40", "36", "45"],
    correct: 0,
    explanation: "Let higher = H, lower = H − 9. H = 56% of (H + H − 9) = 0.56(2H − 9). H = 1.12H − 5.04. 5.04 = 0.12H. H = 42."
  },
  {
    id: 21,
    difficulty: "Hard",
    question: "A factory produced 8000 bulbs in a year. 10% were tested. Among tested bulbs, 5% were found defective. What percentage of bulbs produced were defective (among those tested)?",
    options: ["0.25%", "0.5%", "1%", "5%"],
    correct: 1,
    explanation: "Tested = 10% of 8000 = 800. Defective among tested = 5% of 800 = 40. % of total = (40/8000) × 100 = 0.5%."
  },
  {
    id: 22,
    difficulty: "Very Hard",
    question: "A's income is 60% more than B's, and C's income is 40% of the combined income of A and B. If C's income is Rs 8,320, what is B's income?",
    options: ["Rs 7, 000", "Rs 6, 000", "Rs 8, 000", "Rs 9, 000"],
    correct: 0,
    explanation: "Let B = x. A = 1.6x. Combined = 2.6x. C = 40% of 2.6x = 1.04x = 8320. x = 8320/1.04 = 8000. B = Rs 8000."
  },
  {
    id: 23,
    difficulty: "Hard",
    question: "A sum is divided between A and B such that A's share is 30% more than B's share. If B's share is Rs 4,000, what percentage of the total is A's share?",
    options: ["56.52%", "54.5%", "52%", "58%"],
    correct: 0,
    explanation: "B = 4000. A = 1.3 × 4000 = 5200. Total = 9200. A's % = (5200/9200) × 100 = 56.52%."
  },
  {
    id: 24,
    difficulty: "Hard",
    question: "A number is first increased by 30% and then decreased by k%. If the number returns to its original value, what is k?",
    options: ["23.08%", "21.35%", "20.08%", "25%"],
    correct: 0,
    explanation: "After 30% increase: 1.3N. After k% decrease: 1.3N × (1 − k/100) = N. 1 − k/100 = 1/1.3 = 10/13. k/100 = 3/13. k = 300/13 = 23.08%."
  },
  {
    id: 25,
    difficulty: "Very Hard",
    question: "A man sold two plots of land for Rs 7,20,000 each. On one he gained 20% and on the other he lost 20%. What was the overall percentage gain or loss in the transaction?",
    options: ["4% gain", "4% loss", "2% loss", "No gain no loss"],
    correct: 1,
    explanation: "When SP is same and profit% = loss% = x%, net loss = x²/100 = 400/100 = 4%. CP1 = 720000/1.2 = 600000. CP2 = 720000/0.8 = 900000. Total CP = 1500000. Total SP = 1440000. Loss = 60000. Loss% = 60000/1500000 × 100 = 4%."
  },
  {
    id: 26,
    difficulty: "Hard",
    question: "In a mixture of milk and water, 30% is water. If 3 litres of water are added to 20 litres of the mixture, the percentage of water in the new mixture is:",
    options: ["36.52%", "39.13%", "41.5%", "43%"],
    correct: 1,
    explanation: "Water in original mixture = 30% of 20 = 6 litres. Milk = 14 litres. After adding 3 litres water: water = 9, total = 23. Water% = (9/23) × 100 = 39.13%."
  },
  {
    id: 27,
    difficulty: "Hard",
    question: "The value of a machine depreciates at 10% per annum for the first 2 years and then 15% per annum for the next year. If the initial value is Rs 2,00,000, the value after 3 years is:",
    options: ["Rs 1,35,700", "Rs 1,37,700", "Rs 1,38,600", "Rs 1,40,000"],
    correct: 1,
    explanation: "After 2 years at 10%: 200000 × (0.9)² = 200000 × 0.81 = 162000. After 1 year at 15%: 162000 × 0.85 = 137700."
  },
  {
    id: 28,
    difficulty: "Very Hard",
    question: "If the income tax is increased from 18% to 22%, a person's after-tax income decreases from Rs 41,000 to Rs 39,000. What is the person's income?",
    options: ["Rs 48, 000", "Rs 45, 000", "Rs 50, 000", "Rs 52, 000"],
    correct: 0,
    explanation: "After-tax income at 18%: 0.82 × I = 41000 → I = 50000. Verify: 0.78 × 50000 = 39000. Correct. Income = Rs 50,000."
  },
  {
    id: 29,
    difficulty: "Hard",
    question: "A sells to B at 20% profit. B sells to C at 25% profit. If C pays Rs 225, what did A pay?",
    options: ["Rs 150", "Rs 145", "Rs 140", "Rs 155"],
    correct: 0,
    explanation: "B's SP = 225. B's CP = 225/1.25 = 180 = A's SP. A's CP = 180/1.2 = 150."
  },
  {
    id: 30,
    difficulty: "Hard",
    question: "A worker's salary increases by 10% first year, 20% second year, and decreases by 5% third year. If the final salary is Rs 25,080, the initial salary was:",
    options: ["Rs 19, 000", "Rs 18, 000", "Rs 20, 000", "Rs 21, 000"],
    correct: 0,
    explanation: "Initial × 1.1 × 1.2 × 0.95 = 25080. Initial × 1.254 = 25080. Initial = 25080/1.254 = 20000."
  },
  {
    id: 31,
    difficulty: "Very Hard",
    question: "A fruit seller buys oranges at 2 for Rs 5 and sells them at 5 for Rs 14. His profit percentage is:",
    options: ["12%", "10%", "8%", "14%"],
    correct: 0,
    explanation: "CP of 1 orange = 5/2 = 2.50. SP of 1 orange = 14/5 = 2.80. Profit = 0.30. Profit% = (0.30/2.50) × 100 = 12%."
  },
  {
    id: 32,
    difficulty: "Hard",
    question: "In an examination, 52% candidates failed in English, 42% failed in Mathematics, and 17% failed in both. What percentage passed in both subjects?",
    options: ["23%", "21%", "19%", "25%"],
    correct: 0,
    explanation: "Failed in at least one = 52 + 42 − 17 = 77%. Passed in both = 100 − 77 = 23%."
  },
  {
    id: 33,
    difficulty: "Hard",
    question: "The price of petrol rose by 32%. A motorist wants to reduce consumption so that expenditure rises by only 10%. By what percent should he reduce consumption?",
    options: ["16.67%", "15.25%", "14.67%", "18.50%"],
    correct: 0,
    explanation: "Let original consumption = C, price = P. New expenditure = 1.1PC. New price = 1.32P. New consumption = C'. 1.32P × C' = 1.1PC. C' = 1.1C/1.32 = 110C/132 = 5C/6. Reduction = C/6. % reduction = (1/6) × 100 = 16.67%."
  },
  {
    id: 34,
    difficulty: "Very Hard",
    question: "A's salary is 50% more than B's. B's salary is 25% less than C's. A's salary is what percentage of C's salary?",
    options: ["112.5%", "108%", "100%", "120%"],
    correct: 0,
    explanation: "B = 0.75C. A = 1.5B = 1.5 × 0.75C = 1.125C. A as % of C = 112.5%."
  },
  {
    id: 35,
    difficulty: "Hard",
    question: "A shopkeeper uses a weight that is 20% less than the actual weight while selling goods at cost price. His profit percentage is:",
    options: ["20%", "22%", "30%", "25%"],
    correct: 3,
    explanation: "He gives 800g instead of 1000g but charges for 1000g. Profit% = [(1000 − 800)/800] × 100 = 200/800 × 100 = 25%."
  },
  {
    id: 36,
    difficulty: "Hard",
    question: "The ratio of the number of boys to girls in a school is 3:2. If 20% of the boys and 30% of the girls are scholarship holders, what percentage of students are scholarship holders?",
    options: ["22%", "24%", "25%", "26%"],
    correct: 1,
    explanation: "Boys = 3 parts, girls = 2 parts. Total = 5 parts. Scholarship = 20% of 3 + 30% of 2 = 0.6 + 0.6 = 1.2 out of 5. % = (1.2/5) × 100 = 24%."
  },
  {
    id: 37,
    difficulty: "Very Hard",
    question: "A person invests Rs 5,000 at 12% per annum CI. What is the amount after 3 years (compounded annually)?",
    options: ["Rs 6,980.50", "Rs 7,024.64", "Rs 7,100.00", "Rs 7,200.40"],
    correct: 1,
    explanation: "A = 5000 × (1.12)³ = 5000 × 1.404928 = 7024.64."
  },
  {
    id: 38,
    difficulty: "Hard",
    question: "A number when successively increased by 20% and then by x% gives 180. If the number is 120, find x.",
    options: ["20%", "22%", "30%", "25%"],
    correct: 3,
    explanation: "120 × 1.2 × (1 + x/100) = 180. 144 × (1 + x/100) = 180. 1 + x/100 = 180/144 = 1.25. x = 25%."
  },
  {
    id: 39,
    difficulty: "Hard",
    question: "A farmer has a field with dimensions 120m × 80m. Due to a measurement error, the length is recorded as 5% more and the breadth as 4% less. The percentage error in the calculated area is:",
    options: ["0.6%", "0.8%", "1.0%", "1.2%"],
    correct: 1,
    explanation: "% error in area = 5 − 4 − (5×4)/100 = 1 − 0.2 = 0.8%. (Using the net change formula with +5% and −4%)."
  },
  {
    id: 40,
    difficulty: "Very Hard",
    question: "In a company, 65% of employees are male. 20% of males and 40% of females have management degrees. If an employee is selected at random, what is the probability (as a percentage) that the employee has a management degree?",
    options: ["25%", "27%", "29%", "31%"],
    correct: 1,
    explanation: "Males with degree = 20% of 65 = 13. Females with degree = 40% of 35 = 14. Total = 13 + 14 = 27%."
  },
  {
    id: 41,
    difficulty: "Hard",
    question: "A's marks are 40% less than B's marks. B's marks are what percent more than A's?",
    options: ["40%", "50%", "60%", "66.67%"],
    correct: 3,
    explanation: "A = 0.6B. B as % more than A: [(B − A)/A] × 100 = [(B − 0.6B)/0.6B] × 100 = (0.4/0.6) × 100 = 66.67%. Formula: x/(100−x) × 100 = 40/60 × 100 = 66.67%."
  },
  {
    id: 42,
    difficulty: "Hard",
    question: "A sum of money doubles itself in 8 years at SI. At the same rate, in how many years will it triple?",
    options: ["12 years", "14 years", "18 years", "16 years"],
    correct: 3,
    explanation: "Doubles in 8 years → SI for 8 years = P → R = 100/8 = 12.5%. To triple: SI = 2P. Time = (2P × 100)/(P × 12.5) = 16 years."
  },
  {
    id: 43,
    difficulty: "Very Hard",
    question: "The annual incomes of A and B are in the ratio 5:4. Their annual expenses are in the ratio 3:2. If each saves Rs 1,600 per year, A's annual income is:",
    options: ["Rs 3,500", "Rs 4,000", "Rs 4,500", "Rs 5,000"],
    correct: 1,
    explanation: "Income: 5x, 4x. Expenses: 3y, 2y. 5x − 3y = 1600 ...(1). 4x − 2y = 1600 → y = 2x − 800 ...(2). Sub in (1): 5x − 3(2x − 800) = 1600 → 5x − 6x + 2400 = 1600 → x = 800. A's income = 5 × 800 = 4000."
  },
  {
    id: 44,
    difficulty: "Hard",
    question: "A person spends 60% of income on expenses. When income increases by 35%, expenses increase by 40%. The percentage change in savings is:",
    options: ["25% increase", "27.5% increase", "30% increase", "35% increase"],
    correct: 1,
    explanation: "Income = 100, Expenses = 60, Savings = 40. New income = 135. New expenses = 60 × 1.4 = 84. New savings = 135 − 84 = 51. % change = (11/40) × 100 = 27.5% increase."
  },
  {
    id: 45,
    difficulty: "Hard",
    question: "A city's population grows at 4% per annum. If the current population is 1,08,160, what was the population 2 years ago?",
    options: ["95,000", "98,000", "1,02,000", "1,00,000"],
    correct: 3,
    explanation: "P × (1.04)² = 108160. P × 1.0816 = 108160. P = 108160/1.0816 = 100000."
  },
  {
    id: 46,
    difficulty: "Very Hard",
    question: "A certain sum amounts to Rs 7,260 at 10% per annum CI in 2 years. The same sum at 10% per annum SI for 3 years will amount to:",
    options: ["Rs 7,800", "Rs 8,000", "Rs 7,900", "Rs 8,200"],
    correct: 0,
    explanation: "P × (1.1)² = 7260 → P × 1.21 = 7260 → P = 6000. SI for 3 years = 6000 × 10 × 3/100 = 1800. Amount = 6000 + 1800 = 7800."
  },
  {
    id: 47,
    difficulty: "Hard",
    question: "The marked price of an article is 60% more than its cost price. If a discount of 25% is given, the profit percentage is:",
    options: ["15%", "18%", "22%", "20%"],
    correct: 3,
    explanation: "Let CP = 100. MP = 160. Discount = 25% of 160 = 40. SP = 120. Profit = 20. Profit% = 20%. Alternatively: Net = 60 − 25 − (60×25)/100 = 35 − 15 = 20%."
  },
  {
    id: 48,
    difficulty: "Very Hard",
    question: "If the income tax rate increases from 20% to 25%, a person's net income (after tax) decreases by Rs 4,000. What is the person's gross income?",
    options: ["Rs 60,000", "Rs 70,000", "Rs 75,000", "Rs 80,000"],
    correct: 3,
    explanation: "Old net = 0.80I. New net = 0.75I. Decrease = 0.05I = 4000. I = 80000."
  },
  {
    id: 49,
    difficulty: "Hard",
    question: "The diagonal of a square increases by 20%. The percentage increase in the area of the square is:",
    options: ["40%", "44%", "48%", "50%"],
    correct: 1,
    explanation: "Area of square = d²/2 where d is diagonal. If d increases by 20%, new area = (1.2d)²/2 = 1.44d²/2. % increase = 44%."
  },
  {
    id: 50,
    difficulty: "Hard",
    question: "A sum of Rs 4,000 is lent at 5% per annum CI. The difference between CI of 2nd year and 1st year is:",
    options: ["Rs 8", "Rs 10", "Rs 12", "Rs 15"],
    correct: 1,
    explanation: "CI for 1st year = 4000 × 0.05 = 200. Amount after 1st year = 4200. CI for 2nd year = 4200 × 0.05 = 210. Difference = 210 − 200 = 10."
  },
  {
    id: 51,
    difficulty: "Very Hard",
    question: "A and B start a business with investments in the ratio 3:4. After 6 months, A doubles his investment. If the total annual profit is Rs 51,000, what is A's share?",
    options: ["Rs 24,000", "Rs 25,000", "Rs 28,000", "Rs 27,000"],
    correct: 3,
    explanation: "A's capital-months = 3x × 6 + 6x × 6 = 18x + 36x = 54x. B's capital-months = 4x × 12 = 48x. Ratio = 54:48 = 9:8. A's share = (9/17) × 51000 = 27000."
  },
  {
    id: 52,
    difficulty: "Very Hard",
    question: "A tank is filled with a mixture of 30% acid. 10 litres are drawn off and replaced with water. This process is repeated once more. If the final concentration of acid is 19.2%, what is the capacity of the tank?",
    options: ["40 litres", "45 litres", "55 litres", "50 litres"],
    correct: 3,
    explanation: "After each replacement, concentration is multiplied by (1 − 10/V). After 2 replacements: 30% × (1 − 10/V)² = 19.2%. (1 − 10/V)² = 19.2/30 = 0.64. 1 − 10/V = 0.8. 10/V = 0.2. V = 50 litres."
  },
  {
    id: 53,
    difficulty: "Hard",
    question: "A company increases the number of employees by 15% and reduces the salary per head by 10%. What is the net change in the total salary bill?",
    options: ["3% increase", "3.5% increase", "5% increase", "5.5% decrease"],
    correct: 1,
    explanation: "Net change = 15 − 10 − (15×10)/100 = 5 − 1.5 = 3.5%. Total salary bill increases by 3.5%."
  },
  {
    id: 54,
    difficulty: "Very Hard",
    question: "The price of a laptop is first increased by 25%, then decreased by 20%, and then again increased by 10%. If the final price is Rs 33,000, the original price was:",
    options: ["Rs 28,000", "Rs 29,000", "Rs 31,000", "Rs 30,000"],
    correct: 3,
    explanation: "Original × 1.25 × 0.80 × 1.10 = 33000. Original × 1.1 = 33000. Original = 30000."
  },
  {
    id: 55,
    difficulty: "Hard",
    question: "The salary of an employee increases by 10% every year. If his salary after 2 years is Rs 26,620, what was his original salary?",
    options: ["Rs 21,000", "Rs 22,000", "Rs 23,000", "Rs 24,000"],
    correct: 1,
    explanation: "S × (1.1)² = 26620. S × 1.21 = 26620. S = 26620/1.21 = 22000."
  },
  {
    id: 56,
    difficulty: "Very Hard",
    question: "A candidate in an examination attempted 80% of the questions. Of those attempted, 75% were correct. Each correct answer gets 3 marks and each wrong answer has a penalty of 1 mark. If the candidate scored 192 marks, the total number of questions in the exam was:",
    options: ["80", "90", "100", "120"],
    correct: 3,
    explanation: "Let total = N. Attempted = 0.8N. Correct = 75% of 0.8N = 0.6N. Wrong = 25% of 0.8N = 0.2N. Score = 3(0.6N) − 1(0.2N) = 1.8N − 0.2N = 1.6N = 192. N = 120. Verify: Attempted = 96, Correct = 72, Wrong = 24. Score = 216 − 24 = 192."
  },
  {
    id: 57,
    difficulty: "Hard",
    question: "A swimming pool can be filled by pipe A in 5 hours. Due to a leak at the bottom, it takes 20% more time to fill. The leak empties the full pool in how many hours?",
    options: ["25 hours", "28 hours", "35 hours", "30 hours"],
    correct: 3,
    explanation: "With leak, time = 5 × 1.2 = 6 hours. Rate of A = 1/5, combined rate = 1/6. Leak rate = 1/5 − 1/6 = 1/30. Leak empties in 30 hours."
  },
  {
    id: 58,
    difficulty: "Very Hard",
    question: "The market share of company X was 30% in Year 1 and 36% in Year 2. The total market size increased by 25%. What is the percentage increase in company X's sales?",
    options: ["40%", "45%", "48%", "50%"],
    correct: 3,
    explanation: "Let market size Year 1 = M. X's sales Y1 = 0.3M. Market Y2 = 1.25M. X's sales Y2 = 0.36 × 1.25M = 0.45M. % increase = (0.45M − 0.3M)/0.3M × 100 = 0.15/0.3 × 100 = 50%."
  },
  {
    id: 59,
    difficulty: "Hard",
    question: "If 70% of students in a school are boys and the number of girls is 240, the number of boys is:",
    options: ["480", "520", "600", "560"],
    correct: 3,
    explanation: "Girls = 30% of total. 30% of total = 240. Total = 800. Boys = 70% of 800 = 560."
  },
  {
    id: 60,
    difficulty: "Hard",
    question: "The cost of manufacturing an article increases by 18%. If the manufacturer wants to maintain the same profit percentage (previously 20%), by how much percent should the selling price increase?",
    options: ["15%", "16%", "20%", "18%"],
    correct: 3,
    explanation: "Old CP = 100, Old SP = 120 (20% profit). New CP = 118. For same 20% profit: New SP = 118 × 1.2 = 141.6. % increase in SP = (141.6 − 120)/120 × 100 = 21.6/120 × 100 = 18%."
  },
  {
    id: 61,
    difficulty: "Very Hard",
    question: "Ram spends 40% of his salary on food, 20% on house rent, 10% on entertainment, and 10% on transport. The remaining amount of Rs 9,000 is saved. His expenditure on food is:",
    options: ["Rs 16,000", "Rs 17,000", "Rs 19,000", "Rs 18,000"],
    correct: 3,
    explanation: "Expenditure = 40 + 20 + 10 + 10 = 80%. Savings = 20% = 9000. Salary = 45000. Food = 40% of 45000 = 18000."
  },
  {
    id: 62,
    difficulty: "Hard",
    question: "In a village, 60% of the people own land. Of those who own land, 30% own more than 5 acres. If 120 people own more than 5 acres, the total population of the village is:",
    options: ["600", "640", "700", "667"],
    correct: 3,
    explanation: "30% of 60% of total = 120. 0.18 × total = 120. Total = 120/0.18 = 666.67 ≈ 667."
  },
  {
    id: 63,
    difficulty: "Very Hard",
    question: "If the radius of a cylinder is increased by 10% and its height is decreased by 20%, the percentage change in volume is:",
    options: ["3.2% decrease", "2.8% decrease", "3.2% increase", "No change"],
    correct: 0,
    explanation: "Volume = πr²h. New volume = π(1.1r)² × (0.8h) = π × 1.21r² × 0.8h = 0.968πr²h. % change = (0.968 − 1) × 100 = −3.2%. Decrease of 3.2%."
  },
  {
    id: 64,
    difficulty: "Hard",
    question: "A student scores 50% in the first paper (200 marks), 60% in the second paper (150 marks), and 50% in the third paper (250 marks). What is the overall percentage?",
    options: ["51.67%", "52.5%", "53.33%", "54%"],
    correct: 1,
    explanation: "Marks: 50% of 200 = 100. 60% of 150 = 90. 50% of 250 = 125. Total = 315 out of 600. Overall% = (315/600) × 100 = 52.5%."
  },
  {
    id: 65,
    difficulty: "Hard",
    question: "An article is listed at Rs 900. Two successive discounts of d% each bring the price to Rs 576. What is d?",
    options: ["15", "18", "25", "20"],
    correct: 3,
    explanation: "900 × (1 − d/100)² = 576. (1 − d/100)² = 576/900 = 0.64. 1 − d/100 = 0.8. d = 20."
  },
  {
    id: 66,
    difficulty: "Very Hard",
    question: "A sum of money at CI amounts to Rs 10,816 in 2 years and Rs 11,248.64 in 3 years. The rate of interest per annum is:",
    options: ["2%", "3%", "5%", "4%"],
    correct: 3,
    explanation: "Rate = [(Amount after 3 years / Amount after 2 years) − 1] × 100 = [(11248.64/10816) − 1] × 100 = [1.04 − 1] × 100 = 4%."
  },
  {
    id: 67,
    difficulty: "Hard",
    question: "A shopkeeper sells an article at a gain of 15%. If he had sold it for Rs 27 more, his gain would have been 20%. The cost price of the article is:",
    options: ["Rs 480", "Rs 500", "Rs 540", "Rs 600"],
    correct: 2,
    explanation: "1.15C + 27 = 1.20C. 27 = 0.05C. C = 540."
  },
  {
    id: 68,
    difficulty: "Very Hard",
    question: "If two numbers are respectively 25% and 20% of a third number, what percentage is the first number of the second?",
    options: ["115%", "120%", "125%", "130%"],
    correct: 2,
    explanation: "First = 0.25N, Second = 0.20N. First/Second = 0.25/0.20 = 1.25 = 125%."
  },
  {
    id: 69,
    difficulty: "Hard",
    question: "A person buys a TV set whose marked price is Rs 18,000. He gets a discount of 20% on it. After that he pays 10% sales tax. The amount he pays is:",
    options: ["Rs 15,120", "Rs 15,480", "Rs 15,840", "Rs 16,200"],
    correct: 2,
    explanation: "After 20% discount: 18000 × 0.8 = 14400. After 10% tax: 14400 × 1.1 = 15840."
  },
  {
    id: 70,
    difficulty: "Hard",
    question: "The price of a commodity first rose by 12% and then fell by 12%. If the present price is Rs 9,85,600, the original price was:",
    options: ["Rs 9,90,000", "Rs 10,00,000", "Rs 10,10,000", "Rs 10,20,000"],
    correct: 1,
    explanation: "P × 1.12 × 0.88 = 985600. P × 0.9856 = 985600. P = 1000000 = Rs 10,00,000."
  },
  {
    id: 71,
    difficulty: "Very Hard",
    question: "A family consumes 25 kg of rice per month at Rs 60 per kg. The price of rice rises by 20%. To keep the rice expenditure unchanged, the new monthly consumption is:",
    options: ["18 kg", "19.5 kg", "20 kg", "20.83 kg"],
    correct: 3,
    explanation: "Original expenditure = 25 × 60 = 1500. New price = 72. New consumption = 1500/72 = 20.83 kg. Alternatively: reduction = 20/120 × 100 = 16.67%. New consumption = 25 × 5/6 = 20.83 kg."
  },
  {
    id: 72,
    difficulty: "Hard",
    question: "Three successive percentage increases of 10%, 20%, and x% result in an overall increase of 46.52%. What is x?",
    options: ["8%", "9%", "10%", "11%"],
    correct: 3,
    explanation: "1.10 × 1.20 × (1 + x/100) = 1.4652. 1.32 × (1 + x/100) = 1.4652. 1 + x/100 = 1.4652/1.32 = 1.11. x = 11%."
  },
  {
    id: 73,
    difficulty: "Hard",
    question: "The cost of an apple is 150% of the cost of an orange. If the cost of 5 apples and 3 oranges is Rs 21, the cost of 2 apples is:",
    options: ["Rs 5", "Rs 6", "Rs 7", "Rs 8"],
    correct: 1,
    explanation: "Let orange = x. Apple = 1.5x. 5(1.5x) + 3x = 21. 7.5x + 3x = 21. 10.5x = 21. x = 2. Apple = 3. Cost of 2 apples = 6."
  },
  {
    id: 74,
    difficulty: "Very Hard",
    question: "A and B enter a partnership with investments of Rs 50,000 and Rs 40,000. At the end of the year, 20% of the profit is donated to charity and then A gets 60% of the remaining. If A gets Rs 48,000, what is the total profit?",
    options: ["Rs 90,000", "Rs 95,000", "Rs 1,00,000", "Rs 1,05,000"],
    correct: 2,
    explanation: "After charity: 80% of profit. A gets 60% of 80% = 48% of total profit = 48000. Total profit = 48000/0.48 = 100000."
  },
  {
    id: 75,
    difficulty: "Hard",
    question: "If the income of A is 25% less than that of B, and the income of C is 50% more than that of A, then C's income is what percentage of B's income?",
    options: ["100%", "108.5%", "112.5%", "115%"],
    correct: 2,
    explanation: "A = 0.75B. C = 1.5A = 1.5 × 0.75B = 1.125B. C as % of B = 112.5%."
  },
  {
    id: 76,
    difficulty: "Hard",
    question: "A vendor sells 40% of his apples and throws away 30% of the remainder. Next day he sells 50% of the remainder and throws away the rest. What total percentage of the original apples does he throw away?",
    options: ["35%", "37%", "39%", "41%"],
    correct: 2,
    explanation: "Start = 100. Sells 40% → left 60. Throws 30% of 60 = 18 → left 42. Sells 50% of 42 = 21 → left 21, all thrown. Total thrown = 18 + 21 = 39%."
  },
  {
    id: 77,
    difficulty: "Very Hard",
    question: "Two successive price increases of 20% and 10% followed by two successive decreases of 10% and 20%. The net effect on the price is:",
    options: ["4.16% decrease", "3.2% decrease", "4.96% decrease", "No change"],
    correct: 2,
    explanation: "Multiplier = 1.2 × 1.1 × 0.9 × 0.8 = 0.9504. Net change = −4.96%."
  },
  {
    id: 78,
    difficulty: "Hard",
    question: "The cost of production of a pen is Rs 48. The manufacturer sells it to a wholesaler at 25% profit, the wholesaler to a retailer at 20% profit, and the retailer to a customer at 30% profit. The customer pays:",
    options: ["Rs 90", "Rs 92.40", "Rs 93.60", "Rs 96"],
    correct: 2,
    explanation: "Manufacturer to wholesaler: 48 × 1.25 = 60. Wholesaler to retailer: 60 × 1.2 = 72. Retailer to customer: 72 × 1.3 = 93.60."
  },
  {
    id: 79,
    difficulty: "Hard",
    question: "If the income of a person is Rs 3,00,000 and he pays tax at 10% on the first Rs 1,50,000 and 20% on the remaining income, what percentage of his total income does he pay as tax?",
    options: ["12%", "13%", "14%", "15%"],
    correct: 3,
    explanation: "Tax = 10% of 150000 + 20% of 150000 = 15000 + 30000 = 45000. % of income = (45000/300000) × 100 = 15%."
  },
  {
    id: 80,
    difficulty: "Very Hard",
    question: "A shopkeeper allows a 10% discount on the marked price and still gains 26%. If the cost price of an article is Rs 200, the marked price is:",
    options: ["Rs 270", "Rs 275", "Rs 280", "Rs 290"],
    correct: 2,
    explanation: "SP = 200 × 1.26 = 252. SP = MP × 0.9. MP = 252/0.9 = 280."
  },
  {
    id: 81,
    difficulty: "Hard",
    question: "A, B, and C divide Rs 4,200 among themselves in the ratio 7:8:6. If A gives 10% of his share to B, then B's new share is:",
    options: ["Rs 1,540", "Rs 1,600", "Rs 1,700", "Rs 1,740"],
    correct: 3,
    explanation: "A's share = 7/21 × 4200 = 1400. B's share = 8/21 × 4200 = 1600. A gives 10% of 1400 = 140 to B. B's new share = 1600 + 140 = 1740."
  },
  {
    id: 82,
    difficulty: "Hard",
    question: "If each edge of a cube is increased by 50%, the percentage increase in the surface area is:",
    options: ["100%", "112.5%", "125%", "150%"],
    correct: 2,
    explanation: "Surface area ∝ edge². New SA = (1.5)² × old SA = 2.25 × old SA. % increase = 125%."
  },
  {
    id: 83,
    difficulty: "Very Hard",
    question: "Ravi's salary was decreased by 25% and subsequently increased by 25%. He then received a 10% bonus on the resulting salary. What is the overall percentage change from his original salary?",
    options: ["3.125% decrease", "3.125% increase", "6.25% decrease", "6.25% increase"],
    correct: 1,
    explanation: "After −25% and +25%: multiplier = 0.75 × 1.25 = 0.9375. After 10% bonus: 0.9375 × 1.10 = 1.03125. Overall change = 3.125% increase."
  },
  {
    id: 84,
    difficulty: "Hard",
    question: "The price of 3 varieties of pulses are Rs 80, Rs 100, and Rs 120 per kg. They are mixed in the ratio 2:3:5. The selling price of the mixture to get 25% profit is:",
    options: ["Rs 125", "Rs 127.50", "Rs 130", "Rs 132.50"],
    correct: 3,
    explanation: "Cost of mixture per kg = (2×80 + 3×100 + 5×120)/(2+3+5) = (160 + 300 + 600)/10 = 1060/10 = 106. SP = 106 × 1.25 = Rs 132.50."
  },
  {
    id: 85,
    difficulty: "Hard",
    question: "A man bought 2 cycles for Rs 5,700 total. He sold one at 10% profit and the other at 20% loss. If the selling prices of both are equal, the cost price of the cycle sold at profit is:",
    options: ["Rs 2,200", "Rs 2,400", "Rs 2,600", "Rs 2,800"],
    correct: 1,
    explanation: "Let CP of first = x, second = 5700 − x. SP1 = 1.1x, SP2 = 0.8(5700 − x). Setting equal: 1.1x = 0.8(5700 − x) = 4560 − 0.8x. 1.9x = 4560. x = 2400. Verify: SP1 = 2640, SP2 = 0.8 × 3300 = 2640."
  },
  {
    id: 86,
    difficulty: "Very Hard",
    question: "The population of a country is 10 million. It grows at 2% per annum for the first 2 years and then at 3% per annum for the next 2 years. What is the population at the end of 4 years (in millions, rounded to 2 decimal places)?",
    options: ["10.92", "10.97", "11.03", "11.04"],
    correct: 3,
    explanation: "After 2 years at 2%: 10 × (1.02)² = 10 × 1.0404 = 10.404. After 2 more years at 3%: 10.404 × (1.03)² = 10.404 × 1.0609 = 11.0376. Rounded to 2 decimals = 11.04."
  },
  {
    id: 87,
    difficulty: "Hard",
    question: "In a test, 55% students passed in subject A, 62% in subject B, and 30% in both. A student is selected at random. What is the probability (as %) that the student passed in at least one subject?",
    options: ["83%", "85%", "87%", "89%"],
    correct: 2,
    explanation: "P(A or B) = P(A) + P(B) − P(A and B) = 55 + 62 − 30 = 87%."
  },
  {
    id: 88,
    difficulty: "Very Hard",
    question: "A container has 80 litres of pure milk. 8 litres are drawn out and replaced with water. This is done 3 times. The quantity of milk in the container now is:",
    options: ["52.488 litres", "56.2 litres", "58.32 litres", "60 litres"],
    correct: 2,
    explanation: "Milk remaining = 80 × (1 − 8/80)³ = 80 × (0.9)³ = 80 × 0.729 = 58.32 litres."
  },
  {
    id: 89,
    difficulty: "Hard",
    question: "A man has Rs 10,000 in his account. He deposits 15% of it. Later he withdraws 20% of the updated balance. What is the final balance?",
    options: ["Rs 9,000", "Rs 9,200", "Rs 9,500", "Rs 10,000"],
    correct: 1,
    explanation: "After deposit: 10000 + 15% of 10000 = 10000 + 1500 = 11500. After withdrawal: 11500 − 20% of 11500 = 11500 − 2300 = 9200."
  },
  {
    id: 90,
    difficulty: "Hard",
    question: "Two numbers are such that the first is 75% of the second. The second number is what percentage more than the first?",
    options: ["25%", "30%", "33.33%", "40%"],
    correct: 2,
    explanation: "First = 0.75 × Second. Second = First/0.75 = (4/3) × First. % more = (1/3) × 100 = 33.33%."
  },
  {
    id: 91,
    difficulty: "Very Hard",
    question: "In a survey of 2000 people, 45% liked product A only, 35% liked product B only, 10% liked both, and the rest liked neither. How many people liked neither product?",
    options: ["150", "180", "200", "220"],
    correct: 2,
    explanation: "Liked A only = 45%, B only = 35%, both = 10%. Total who liked at least one = 45 + 35 + 10 = 90%. Neither = 10% of 2000 = 200."
  },
  {
    id: 92,
    difficulty: "Hard",
    question: "A tank contains 200 litres of a 15% salt solution. How many litres of water must be evaporated to make the solution 20% salt?",
    options: ["40 litres", "45 litres", "50 litres", "55 litres"],
    correct: 2,
    explanation: "Salt = 15% of 200 = 30 litres. After evaporation, salt is still 30 litres but concentration = 20%. So 20% of new volume = 30. New volume = 150. Water evaporated = 200 − 150 = 50 litres."
  },
  {
    id: 93,
    difficulty: "Very Hard",
    question: "The price of sugar increases by 40%. A family reduces consumption so that expenditure increases by only 12%. The percentage reduction in consumption is:",
    options: ["15%", "18%", "20%", "22%"],
    correct: 2,
    explanation: "Let original consumption = C, price = P. New expenditure = 1.12PC. New price = 1.4P. New consumption = C'. 1.4P × C' = 1.12PC. C' = 1.12C/1.4 = 0.8C. Reduction = 20%."
  },
  {
    id: 94,
    difficulty: "Hard",
    question: "A's weight is 25% more than B's, and B's weight is 20% more than C's. By what percentage is A's weight more than C's?",
    options: ["45%", "48%", "50%", "52%"],
    correct: 2,
    explanation: "B = 1.2C. A = 1.25B = 1.25 × 1.2C = 1.5C. A is 50% more than C."
  },
  {
    id: 95,
    difficulty: "Very Hard",
    question: "A scores 36% in an exam and fails by 24 marks. B scores 48% and gets 48 marks more than the passing marks. The maximum marks are:",
    options: ["500", "550", "600", "650"],
    correct: 2,
    explanation: "Pass mark = 36% of M + 24 = 48% of M − 48. 12% of M = 72. M = 600."
  },
  {
    id: 96,
    difficulty: "Hard",
    question: "A dealer offers a discount of 10% on the marked price. To gain 17%, by what percent must the marked price be above the cost price?",
    options: ["25%", "27%", "30%", "33%"],
    correct: 2,
    explanation: "SP = CP × 1.17. SP = MP × 0.9. So MP = CP × 1.17/0.9 = 1.3CP. MP is 30% above CP."
  },
  {
    id: 97,
    difficulty: "Very Hard",
    question: "The total surface area of a cube is increased by 44%. The volume of the cube increases by approximately:",
    options: ["72.8%", "75.2%", "78%", "80%"],
    correct: 0,
    explanation: "SA ∝ a². If SA increases by 44%, then a² → 1.44a², so a → 1.2a. Volume ∝ a³. New volume = (1.2)³ × old = 1.728 × old. % increase = 72.8%."
  },
  {
    id: 98,
    difficulty: "Hard",
    question: "The income of a company increases by 20% annually. If the current income is Rs 18,66,240, what was the income 3 years ago?",
    options: ["Rs 10,00,000", "Rs 10,50,000", "Rs 10,80,000", "Rs 11,00,000"],
    correct: 2,
    explanation: "I × (1.2)³ = 1866240. I × 1.728 = 1866240. I = 1866240/1.728 = 1080000 = Rs 10,80,000."
  },
  {
    id: 99,
    difficulty: "Very Hard",
    question: "If 75% of a number is added to 75, the result is the number itself. The number is:",
    options: ["250", "275", "300", "325"],
    correct: 2,
    explanation: "0.75N + 75 = N. 75 = 0.25N. N = 300."
  },
  {
    id: 100,
    difficulty: "Very Hard",
    question: "A person earns a 10% raise each year. After receiving the raise for 3 consecutive years, his salary is Rs 26,620. What was his salary before the first raise?",
    options: ["Rs 19,000", "Rs 19,500", "Rs 20,000", "Rs 20,500"],
    correct: 2,
    explanation: "S × (1.1)³ = 26620. S × 1.331 = 26620. S = 26620/1.331 = 20000."
  }
];
