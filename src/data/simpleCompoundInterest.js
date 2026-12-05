export const theory = [
  {
    title: "Simple Interest — Basics",
    content: `Simple Interest (SI) is the interest calculated only on the original principal amount throughout the entire period of the loan or investment.

**Key Points:**
- Interest is calculated on the ORIGINAL principal only (never on accumulated interest).
- SI grows linearly with time — if you plot SI vs Time, you get a straight line.
- SI for each year is the same: SI per year = P × R / 100.

**Core Formula:**
SI = P × R × T / 100
Where P = Principal, R = Rate (% per annum), T = Time (in years)

Amount = Principal + Simple Interest = P + PRT/100 = P(1 + RT/100)

**Important Conversions:**
- If time is in months: T = months/12
- If time is in days: T = days/365

**Quick Insight:** SI is directly proportional to P, R, and T individually. If any one doubles (others constant), SI doubles. If two double, SI quadruples.`
  },
  {
    title: "Compound Interest — Basics",
    content: `Compound Interest (CI) is interest calculated on the principal PLUS all previously accumulated interest. Interest earns interest.

**Core Formula:**
Amount = P(1 + R/100)^n
CI = Amount - P = P[(1 + R/100)^n - 1]

**Key Differences from SI:**
- CI grows exponentially; SI grows linearly.
- CI > SI for any period > 1 year (at same rate and principal).
- For exactly 1 year compounded annually, CI = SI.

**Year-by-year growth:**
- 1st year CI = P × R / 100 (same as SI)
- 2nd year CI = (P + 1st year interest) × R / 100
- Each subsequent year's interest is more than the previous year's.

**Successive interest concept:** The interest in the (n+1)th year = Interest in nth year × (1 + R/100).

**Exam Tip:** For 2 years, A = P(1 + R/100)^2. Expand: A = P[1 + 2R/100 + R^2/10000]. The extra term R^2/10000 multiplied by P gives the CI-SI difference.`
  },
  {
    title: "Difference Between SI and CI",
    content: `Understanding when and why CI exceeds SI is one of the most tested concepts in banking exams.

**For 1 year (compounded annually):** CI = SI. No difference.
**For more than 1 year:** CI > SI always (assuming positive rate).

**Why CI > SI:** In CI, interest from the first year earns additional interest in subsequent years. This "interest on interest" is the difference.

**For 2 years:**
SI = 2PR/100
CI = P[(1+R/100)^2 - 1] = 2PR/100 + P(R/100)^2
Difference = P(R/100)^2 = PR^2/10000

**For 3 years:**
Difference = P(R/100)^2 × (3 + R/100) = P(R^2)(300 + R)/1000000

**Key Exam Pattern:** "The difference between CI and SI on a certain sum for 2 years at R% is D. Find the sum."
P = D × (100/R)^2

**Reverse Pattern:** "CI and SI on a sum for 2 years are X and Y. Find the rate."
Rate = 2 × (CI - SI) / SI × 100 = 2 × (X - Y)/Y × 100`
  },
  {
    title: "CI Compounded Annually, Half-Yearly, and Quarterly",
    content: `The compounding frequency determines how often interest is added to the principal.

**Compounded Annually:**
A = P(1 + R/100)^n
Interest added once per year.

**Compounded Half-Yearly (Semi-Annually):**
Rate per half-year = R/2, Number of periods = 2n
A = P(1 + R/200)^(2n)

**Compounded Quarterly:**
Rate per quarter = R/4, Number of periods = 4n
A = P(1 + R/400)^(4n)

**Compounded Monthly:**
Rate per month = R/12, Number of periods = 12n
A = P(1 + R/1200)^(12n)

**Key Insight:** More frequent compounding → higher effective interest.
For the same nominal rate:
CI(quarterly) > CI(half-yearly) > CI(annually)

**Exam Shortcut:** If asked "What is the CI on Rs. 10000 at 10% for 1 year compounded half-yearly?"
Rate = 5% per half-year, periods = 2
A = 10000(1.05)^2 = 10000 × 1.1025 = 11025
CI = 1025 (vs. 1000 if compounded annually)`
  },
  {
    title: "CI-SI Difference for 2 Years",
    content: `This is one of the most frequently tested formulas in SSC and Banking exams.

**Formula:**
CI - SI (for 2 years) = P × (R/100)^2

**Derivation:**
SI for 2 years = 2PR/100
CI for 2 years = P[(1+R/100)^2 - 1] = P[1 + 2R/100 + R^2/10000 - 1]
= 2PR/100 + PR^2/10000
Difference = PR^2/10000 = P(R/100)^2

**Alternative Understanding:** The difference equals SI on the first year's SI.
= (PR/100) × R/100 × 1 = PR^2/10000

**Applications:**
1. Given difference, find P: P = Diff × (100/R)^2
2. Given difference and P, find R: R = 100 × sqrt(Diff/P)
3. Given SI and CI for 2 years: Rate = 2 × (CI-SI)/SI × 100

**Example:** Diff between CI and SI for 2 years at 5% on a sum is Rs. 20. Find the sum.
P = 20 × (100/5)^2 = 20 × 400 = Rs. 8000`
  },
  {
    title: "CI-SI Difference for 3 Years",
    content: `**Formula:**
CI - SI (for 3 years) = P(R/100)^2 × (3 + R/100)

**Simplified:** Diff = PR^2(300 + R) / 10^6

**Derivation:**
SI for 3 years = 3PR/100
CI for 3 years = P[(1+R/100)^3 - 1]
Expanding: P[3R/100 + 3R^2/10000 + R^3/1000000]
Difference = P[3R^2/10000 + R^3/1000000] = P(R/100)^2[3 + R/100]

**Important Relation:**
If D2 = CI-SI difference for 2 years and D3 = CI-SI difference for 3 years:
D3/D2 = 3 + R/100
So R = (D3/D2 - 3) × 100

**Example:** CI-SI diff for 2 years = Rs. 40, for 3 years = Rs. 124. Find R.
D3/D2 = 124/40 = 3.1
R/100 = 3.1 - 3 = 0.1
R = 10%

**Exam Tip:** This relation D3/D2 = 3 + R/100 is an extremely powerful shortcut. If both differences are given, rate can be found instantly.`
  },
  {
    title: "Effective Rate of Interest",
    content: `The effective rate is the actual annual rate when compounding happens more than once a year.

**Formula:**
Effective Rate = (1 + R/(100×m))^m - 1, expressed as percentage
Where m = number of compounding periods per year.

**For Half-Yearly Compounding (m=2):**
Effective Rate = (1 + R/200)^2 - 1

**For Quarterly Compounding (m=4):**
Effective Rate = (1 + R/400)^4 - 1

**Example:** Nominal rate = 10%, compounded half-yearly.
Effective Rate = (1 + 10/200)^2 - 1 = (1.05)^2 - 1 = 1.1025 - 1 = 0.1025 = 10.25%

**Example:** Nominal rate = 12%, compounded quarterly.
Effective Rate = (1 + 12/400)^4 - 1 = (1.03)^4 - 1
= 1.12550881 - 1 = 0.1255 ≈ 12.55%

**Key Insight:** Effective rate is always >= nominal rate. They are equal only when compounding is annual (m=1).

**Exam Application:** "A bank offers 8% compounded quarterly. What is the effective annual rate?" This is a direct application.`
  },
  {
    title: "Present Worth and True Discount",
    content: `Present Worth (PW) is the principal that would amount to a given sum after a certain time at a given rate.

**Formula:**
Present Worth = Amount / (1 + R/100)^n (for CI)
Present Worth = Amount / (1 + RT/100) (for SI — called Banker's Discount context)

**True Discount (TD):**
TD = Amount - Present Worth
TD = PW × R × T / 100 (when SI is used)

**For CI:**
PW = A / (1 + R/100)^n
TD = A - PW = A[1 - 1/(1+R/100)^n]

**Banker's Discount (BD) vs True Discount:**
BD = A × R × T / 100 (SI on the full amount)
TD = PW × R × T / 100 (SI on the present worth)
BD - TD = TD × R × T / 100 (SI on the True Discount)
BD × PW = TD × Amount

**Exam Application:** "What is the present worth of Rs. 1210 due 2 years hence at 10% CI?"
PW = 1210 / (1.1)^2 = 1210/1.21 = Rs. 1000

**Quick Check:** 1000 at 10% CI for 2 years = 1000 × 1.21 = 1210. Verified.`
  },
  {
    title: "Installments — SI Based",
    content: `When a loan is repaid in equal installments under Simple Interest:

**Equal Annual Installment (SI):**
Each installment = P(1 + nR/100) / [n + n(n-1)R/200]

Or equivalently:
Total amount payable = Installment × n
But each installment pays off a portion of principal plus accumulated interest.

**Working Method:**
If loan P is repaid in n equal annual installments at R% SI:
Installment = [P + P×R×n/100] / [n + R×n(n-1)/200]

**Simplified for 2 installments:**
Let each installment = x.
x/(1 + R/100) + x/(1 + 2R/100) = P (using present value approach)

**Practical Approach (exam-friendly):**
For SI-based installments, work backwards:
- Last installment needs no interest.
- Second-to-last needs 1 year of interest.
- Continue backward.

**Example:** Rs. 1100 is to be repaid in 2 equal annual installments at 10% SI.
Let installment = x.
After 1 year: Principal reduces by (x - interest on remaining)
This is algebraically complex — prefer the formula or backward approach.`
  },
  {
    title: "Installments — CI Based",
    content: `CI-based installments are cleaner and more commonly tested than SI-based.

**Formula for Equal Annual Installment (CI):**
P = x/(1+R/100) + x/(1+R/100)^2 + ... + x/(1+R/100)^n

This is a geometric series. Let r = 1/(1+R/100):
P = x × r × (1 - r^n)/(1 - r)

**Simplified Formula:**
Installment x = P × R% × (1+R/100)^n / [(1+R/100)^n - 1]
Where R% = R/100.

**For 2 Equal Annual Installments:**
P = x/(1+R/100) + x/(1+R/100)^2

**For 3 Equal Annual Installments:**
P = x/(1+R/100) + x/(1+R/100)^2 + x/(1+R/100)^3

**Example:** A sum of Rs. 2420 is borrowed at 10% CI and repaid in 2 equal annual installments. Find each installment.
2420 = x/1.1 + x/1.21
2420 = x(1/1.1 + 1/1.21) = x(1.21 + 1.1)/1.331 = x × 2.31/1.331
x = 2420 × 1.331/2.31 = 2420 × 0.57619 ≈ Rs. 1394.36

**Shortcut for 2 installments at R%:** x = P × (1+R/100)^2 × R/100 / [(1+R/100)^2 - 1]`
  },
  {
    title: "Mixed Problems — Rate Changes Each Year",
    content: `When the rate of interest is different for different years, CI is computed by multiplying successive growth factors.

**Formula:**
A = P × (1 + R₁/100) × (1 + R₂/100) × (1 + R₃/100) × ...

**Example:** Find CI on Rs. 5000 for 3 years if rates are 10%, 15%, 20% for successive years.
A = 5000 × 1.1 × 1.15 × 1.20
= 5000 × 1.1 × 1.38 = 5000 × 1.518 = 7590
CI = 7590 - 5000 = Rs. 2590

**Applications:**
1. **Rate increases/decreases:** "Rate is 10% for first year and 12% for second year."
2. **Mixed compounding:** "10% CI for 2 years then 8% SI for 1 year."
3. **Successive percentage changes:** Same concept as successive discounts.

**Successive Percentage Shortcut (2 rates a% and b%):**
Net effect = a + b + ab/100
For 10% and 20%: Net = 10 + 20 + 200/100 = 32%

**Exam Pattern:** "A sum becomes Rs. 6600 in 1 year and Rs. 7986 in 2 years at CI. Find the rate."
Rate = (7986 - 6600)/6600 × 100 = 1386/6600 × 100 = 21%
(The rate for the second year = growth from year-1 amount to year-2 amount.)`
  },
  {
    title: "Depreciation Using CI Formula",
    content: `Depreciation is the decrease in value of an asset over time. It uses the CI formula with a negative rate (subtraction instead of addition).

**Formula:**
Value after n years = P × (1 - R/100)^n

Where P = Initial value, R = Rate of depreciation per annum, n = Number of years.

**Depreciation Amount:**
Depreciation = P - P(1 - R/100)^n = P[1 - (1 - R/100)^n]

**Example:** A machine worth Rs. 50000 depreciates at 10% per annum. Value after 3 years?
V = 50000 × (1 - 10/100)^3 = 50000 × (0.9)^3
= 50000 × 0.729 = Rs. 36450

**Finding Original Value:**
P = Current Value / (1 - R/100)^n

**Example:** A car is worth Rs. 291600 after 2 years of 10% depreciation. Original price?
P = 291600 / (0.9)^2 = 291600/0.81 = Rs. 360000

**Mixed Growth and Depreciation:**
If population grows at r₁% then declines at r₂%:
Final = Initial × (1 + r₁/100) × (1 - r₂/100)

**Exam Tip:** Depreciation problems are structurally identical to CI problems — just replace + with - in the bracket.`
  },
  {
    title: "Population Growth Using CI Formula",
    content: `Population growth follows the compound interest model because each year's growth is based on the current (accumulated) population.

**Formula:**
Population after n years = P × (1 + R/100)^n

Where P = Current population, R = Growth rate (%), n = Number of years.

**Population n years ago:**
Past Population = Current Population / (1 + R/100)^n

**Variable Growth Rates:**
If growth rate varies each year:
Final = P × (1 + R₁/100) × (1 + R₂/100) × (1 + R₃/100)

**Example:** Population of a town is 50000. It increases by 10% in 1st year, decreases by 5% in 2nd year, and increases by 20% in 3rd year. Find population after 3 years.
= 50000 × 1.1 × 0.95 × 1.2 = 50000 × 1.254 = 62700

**Exam Pattern — Finding years ago:**
"Present population is 66550. Rate of increase is 10%. What was it 2 years ago?"
P = 66550 / (1.1)^2 = 66550/1.21 = 55000

**Key Trap:** Some questions say "population decreases by R%" — use (1 - R/100) in that case, not (1 + R/100).`
  },
  {
    title: "Exam Shortcuts and Tricks",
    content: `**1. Rule of 72 (Doubling Time for CI):**
Time to double ≈ 72/R years. Works best for R between 4% and 36%.

**2. Doubling Time for SI:**
Time = 100/R years (exact). Sum doubles when SI = P, i.e., PRT/100 = P → T = 100/R.

**3. Tripling Time for SI:**
T = 200/R. (SI must equal 2P for tripling.)

**4. If SI on a sum for 2 years is X, CI at same rate = X + X×R/200.**
Because CI = SI + SI_on_first_year_SI.

**5. Quick CI calculation for 2 years:**
CI = 2 × (PR/100) + P(R/100)^2
= 2 × SI_per_year + (SI_per_year × R/100)

**6. Quick CI calculation for 3 years:**
Use: A = P(1+R/100)^3. Pre-memorize cubes of 1.05, 1.1, 1.08, 1.12, 1.15, 1.20.
(1.05)^3 = 1.157625, (1.1)^3 = 1.331, (1.08)^3 = 1.259712
(1.12)^3 = 1.404928, (1.15)^3 = 1.521, (1.2)^3 = 1.728

**7. Successive Year Interest in CI:**
Interest for (n+1)th year = Interest for nth year × (1 + R/100).

**8. Ratio Shortcut:**
If amounts after n and (n+1) years are A₁ and A₂:
Rate = (A₂ - A₁)/A₁ × 100

**9. When principal is split and invested at different rates:**
If total interest is given, set up: P₁R₁T/100 + P₂R₂T/100 = Total SI.

**10. Banker's Discount shortcut:**
BD = TD × (1 + RT/100) — useful for quick cross-verification.`
  }
];

export const formulas = [
  {
    name: "Simple Interest",
    formula: "SI = P × R × T / 100",
    note: "P = Principal, R = Rate (% per annum), T = Time in years. Convert months to years (÷12) and days to years (÷365) before applying."
  },
  {
    name: "Amount under SI",
    formula: "A = P + SI = P(1 + RT/100)",
    note: "Amount is always Principal + Interest. For SI, the growth is linear."
  },
  {
    name: "Compound Interest",
    formula: "CI = P[(1 + R/100)^n − 1]",
    note: "n = number of compounding periods (years if compounded annually). CI is always computed as Amount minus Principal."
  },
  {
    name: "Amount under CI (Annual Compounding)",
    formula: "A = P(1 + R/100)^n",
    note: "This is the most fundamental CI formula. Memorize powers of common multipliers: (1.05)^2=1.1025, (1.1)^2=1.21, (1.1)^3=1.331."
  },
  {
    name: "CI — Half-Yearly Compounding",
    formula: "A = P(1 + R/200)^(2n)",
    note: "Rate is halved, number of periods is doubled. Effective rate > nominal rate."
  },
  {
    name: "CI — Quarterly Compounding",
    formula: "A = P(1 + R/400)^(4n)",
    note: "Rate is quartered, number of periods is quadrupled. Even higher effective rate than half-yearly."
  },
  {
    name: "CI-SI Difference for 2 Years",
    formula: "Diff = P(R/100)^2 = PR²/10000",
    note: "This is the interest on the first year's SI. Extremely common in SSC CGL and Bank PO."
  },
  {
    name: "CI-SI Difference for 3 Years",
    formula: "Diff = P(R/100)² × (3 + R/100) = PR²(300+R)/10⁶",
    note: "If D2 and D3 are differences for 2 and 3 years: R = (D3/D2 − 3) × 100."
  },
  {
    name: "Effective Rate of Interest",
    formula: "Rₑ = [(1 + R/(100m))^m − 1] × 100",
    note: "m = compounding frequency per year. For half-yearly m=2, quarterly m=4, monthly m=12."
  },
  {
    name: "Present Worth (CI)",
    formula: "PW = Amount / (1 + R/100)^n",
    note: "The sum that, if invested now at R% CI, would grow to the given amount in n years."
  },
  {
    name: "Present Worth (SI)",
    formula: "PW = Amount / (1 + RT/100) = 100 × Amount / (100 + RT)",
    note: "Used in True Discount and Banker's Discount problems."
  },
  {
    name: "True Discount",
    formula: "TD = Amount − Present Worth = PW × R × T / 100",
    note: "TD is SI calculated on the Present Worth, not on the Amount."
  },
  {
    name: "Banker's Discount",
    formula: "BD = Amount × R × T / 100",
    note: "BD is SI calculated on the Amount. BD > TD always. BD − TD = SI on TD."
  },
  {
    name: "Equal Installment (CI)",
    formula: "P = x × [(1+R/100)^n − 1] / [R/100 × (1+R/100)^n]",
    note: "x = each installment. This is the present value of an annuity formula. Each installment is discounted back."
  },
  {
    name: "Equal Installment — 2 periods (CI)",
    formula: "P = x/(1+R/100) + x/(1+R/100)²",
    note: "For 2 equal CI installments. Solve for x: x = P × R/100 × (1+R/100)² / [(1+R/100)² − 1]."
  },
  {
    name: "Equal Installment — 3 periods (CI)",
    formula: "P = x/(1+R/100) + x/(1+R/100)² + x/(1+R/100)³",
    note: "For 3 equal CI installments. Factor out and solve using geometric series."
  },
  {
    name: "Equal Installment (SI)",
    formula: "x = P(1 + nR/100) / [n + n(n−1)R/200]",
    note: "Less commonly tested than CI installments. Each installment covers part of principal and accumulated SI."
  },
  {
    name: "Doubling Time — Rule of 72 (CI)",
    formula: "T ≈ 72/R years",
    note: "Approximate. At 8% CI, money doubles in ~9 years. At 12%, in ~6 years. Works best for R = 4% to 36%."
  },
  {
    name: "Doubling Time (SI) — Exact",
    formula: "T = 100/R years",
    note: "Exact formula for SI. At 10% SI, money doubles in exactly 10 years (SI = P when T = 100/R)."
  },
  {
    name: "Tripling Time (SI)",
    formula: "T = 200/R years",
    note: "For tripling under SI, we need SI = 2P. So PRT/100 = 2P → T = 200/R."
  },
  {
    name: "Amount with Variable Rates",
    formula: "A = P × (1+R₁/100) × (1+R₂/100) × (1+R₃/100)",
    note: "When rate changes each year. Multiply successive growth factors."
  },
  {
    name: "Depreciation Formula",
    formula: "V = P(1 − R/100)^n",
    note: "Same as CI but with minus sign. V = value after n years, P = original value, R = depreciation rate."
  },
  {
    name: "Population Growth",
    formula: "P_future = P_current × (1 + R/100)^n",
    note: "Same as CI formula. For population decrease, use (1 − R/100)^n."
  },
  {
    name: "Finding Rate from CI-SI Difference (2 years)",
    formula: "R = 100 × √(Diff/P) or R = 2(CI−SI)/SI × 100",
    note: "From Diff = P(R/100)². The second form uses total 2-year CI and SI values."
  },
  {
    name: "Successive Percentage Effect (2 rates)",
    formula: "Net % change = a + b + ab/100",
    note: "For growth of a% then b%. If b is a decrease, use −b. Useful for 2-year CI: net effect of R% twice = 2R + R²/100."
  },
  {
    name: "Interest for nth Year in CI",
    formula: "Iₙ = P × (R/100) × (1+R/100)^(n−1)",
    note: "Interest earned specifically in the nth year. Also: Iₙ = Iₙ₋₁ × (1 + R/100)."
  },
  {
    name: "Ratio of Amounts to Find Rate",
    formula: "R = (A_{n+1}/A_n − 1) × 100",
    note: "If amounts after n and n+1 years are given: Rate = (Aₙ₊₁ − Aₙ)/Aₙ × 100."
  },
  {
    name: "Split Investment",
    formula: "P₁R₁T/100 + P₂R₂T/100 = Total Interest",
    note: "When a sum is split into two parts invested at different rates. Often P₁ + P₂ = Total Principal (given)."
  }
];

export const sampleQuestions = [
  {
    id: 1,
    question: "Find the simple interest on Rs. 4000 at 12% per annum for 3 years.",
    solution: "SI = P × R × T / 100 = 4000 × 12 × 3 / 100 = 144000/100 = Rs. 1440.",
    answer: "Rs. 1440",
    difficulty: "Easy"
  },
  {
    id: 2,
    question: "At what rate percent per annum will Rs. 6000 amount to Rs. 6900 in 5 years at simple interest?",
    solution: "SI = 6900 − 6000 = Rs. 900. R = SI × 100 / (P × T) = 900 × 100 / (6000 × 5) = 90000/30000 = 3%.",
    answer: "3%",
    difficulty: "Easy"
  },
  {
    id: 3,
    question: "Find the compound interest on Rs. 10000 at 10% per annum for 2 years compounded annually.",
    solution: "A = P(1 + R/100)^n = 10000(1.1)^2 = 10000 × 1.21 = Rs. 12100. CI = 12100 − 10000 = Rs. 2100.",
    answer: "Rs. 2100",
    difficulty: "Easy"
  },
  {
    id: 4,
    question: "The difference between CI and SI on a certain sum for 2 years at 10% per annum is Rs. 50. Find the sum.",
    solution: "Diff = P(R/100)^2. So 50 = P(10/100)^2 = P × 0.01. P = 50/0.01 = Rs. 5000.",
    answer: "Rs. 5000",
    difficulty: "Medium"
  },
  {
    id: 5,
    question: "Find the effective annual rate of interest when the nominal rate is 12% compounded quarterly.",
    solution: "Rₑ = (1 + 12/400)^4 − 1 = (1.03)^4 − 1 = 1.12550881 − 1 = 0.1255 ≈ 12.55%.",
    answer: "Approximately 12.55%",
    difficulty: "Medium"
  },
  {
    id: 6,
    question: "A machine worth Rs. 80000 depreciates at 10% per annum. Find its value after 2 years.",
    solution: "V = P(1 − R/100)^n = 80000(0.9)^2 = 80000 × 0.81 = Rs. 64800.",
    answer: "Rs. 64800",
    difficulty: "Medium"
  },
  {
    id: 7,
    question: "In what time will Rs. 8000 amount to Rs. 9261 at 5% per annum compound interest?",
    solution: "A/P = (1 + R/100)^n → 9261/8000 = (1.05)^n → 1.157625 = (1.05)^n. Since (1.05)^3 = 1.157625, n = 3 years.",
    answer: "3 years",
    difficulty: "Hard"
  },
  {
    id: 8,
    question: "The population of a town increases at 20% per annum. If the present population is 86400, what was it 2 years ago?",
    solution: "Past = Present / (1 + R/100)^n = 86400 / (1.2)^2 = 86400/1.44 = 60000.",
    answer: "60000",
    difficulty: "Medium"
  },
  {
    id: 9,
    question: "The CI on a sum for 2 years is Rs. 1260 and SI is Rs. 1200. Find the rate of interest and the principal.",
    solution: "Rate = 2 × (CI − SI)/SI × 100 = 2 × 60/1200 × 100 = 10%. SI per year = 600. P = SI × 100/(R×T) = 1200 × 100/(10×2) = Rs. 6000.",
    answer: "Rate = 10%, Principal = Rs. 6000",
    difficulty: "Hard"
  }
];

export const practiceQuestions = [
  {
    "id": 1,
    "question": "A sum becomes ₹6,600 in 4 years at simple interest at a yearly interest rate of 5% per annum. What is the sum?",
    "options": [
      "₹3,300",
      "₹4,400",
      "₹5,500",
      "₹6,000"
    ],
    "correct": 2,
    "answer": "₹5,500",
    "solution": "Let the sum be P; rate 5% p.a., time 4 years.\nSI = P × 5 × 4/100 = P/5.\nAmount = P + P/5 = 6P/5 = 6600.\nP = 6600 × 5/6 = 5500.",
    "exam": "CHSL - 2 July 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 2,
    "question": "Reshma took a loan of ₹12,00,000 with simple interest for as many years as the rate of interest. If she paid ₹9,72,000 as interest at the end of the loan period, what was the rate of interest per annum?",
    "options": [
      "7.5%",
      "8%",
      "8.7%",
      "9%"
    ],
    "correct": 3,
    "answer": "9%",
    "solution": "Principal = 12,00,000, interest paid = 9,72,000; time (years) equals the rate R.\nSI = P × R × R/100 ⇒ 972000 = 1200000 × R²/100.\nR² = 972000 × 100/1200000 = 81.\nR = 9%.",
    "exam": "CHSL - 1 July 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 3,
    "question": "An amount becomes double in 7 years on simple interest. The amount would be four times in ______ years on the same rate of simple interest.",
    "options": [
      "14",
      "28",
      "21",
      "18"
    ],
    "correct": 2,
    "answer": "21",
    "solution": "The sum doubles in 7 years, so SI for 7 years = P.\nTo become 4 times, SI needed = 3P.\nAt a fixed rate, SI is proportional to time.\nTime = 7 × 3 = 21 years.",
    "exam": "CHSL - 1 July 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 4,
    "question": "A certain amount of money becomes thrice in 5 years at compound interest. How many years it will take to become 9 times?",
    "options": [
      "15 years",
      "10 years",
      "8 years",
      "25 years"
    ],
    "correct": 1,
    "answer": "10 years",
    "solution": "Under compound interest the sum becomes 3 times in 5 years: (1 + r/100)^5 = 3.\nFor 9 times we need (1 + r/100)^x = 9 = 3².\nSo (1 + r/100)^x = ((1 + r/100)^5)² = (1 + r/100)^10.\nx = 10 years.",
    "exam": "CPO - 28 Jun 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 5,
    "question": "A person deposited some amount of money in the bank at simple interest. After 20 years, the amount became nine times the amount deposited. In how many years will the amount become 13 times the amount if the interest rate remains the same?",
    "options": [
      "28",
      "30",
      "25",
      "23"
    ],
    "correct": 1,
    "answer": "30",
    "solution": "Amount becomes 9P in 20 years, so SI = 8P.\n8P = P × R × 20/100 ⇒ R = 40%.\nFor amount 13P, SI = 12P.\n12P = P × 40 × T/100 ⇒ T = 30 years.",
    "exam": "CPO - 27 Jun 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 6,
    "question": "A person borrowed ₹1760 at 6% per annum and ₹2240 at 9% per annum at simple interest for the same period. He had to pay ₹1536 in all as interest. Find the time (in years)",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "correct": 3,
    "answer": "5",
    "solution": "Interest per year on ₹1760 at 6% = 1760 × 6/100 = 105.6.\nInterest per year on ₹2240 at 9% = 2240 × 9/100 = 201.6.\nTotal interest per year = 307.2.\nTime = 1536 ÷ 307.2 = 5 years.",
    "exam": "CPO - 27 Jun 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 7,
    "question": "For how many years will ₹2,500 be invested at the rate of 12% per annum simple interest, which amounts to ₹4,900?",
    "options": [
      "4",
      "6",
      "8",
      "2"
    ],
    "correct": 2,
    "answer": "8",
    "solution": "SI = Amount − Principal = 4900 − 2500 = 2400.\n2400 = 2500 × 12 × T/100 = 300T.\nT = 2400 ÷ 300 = 8 years.",
    "exam": "CPO - 28 Jun 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 8,
    "question": "A sum of money at compound interest doubles itself in 4 years. In how many years does the sum become 8 times of itself at the same rate of interest?",
    "options": [
      "10",
      "15",
      "12",
      "8"
    ],
    "correct": 2,
    "answer": "12",
    "solution": "Under CI the sum doubles in 4 years: (1 + r/100)^4 = 2.\nFor 8 times: (1 + r/100)^T = 8 = 2³.\n2³ = ((1 + r/100)^4)³ = (1 + r/100)^12.\nT = 12 years.",
    "exam": "CPO - 27 Jun 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 9,
    "question": "A certain sum of money is given at a certain rate of simple interest for 4 years. Had it been given at 11% higher rate for the same time, it would have fetched ₹1320 more. Find the sum (in ₹).",
    "options": [
      "4580",
      "3000",
      "2500",
      "3240"
    ],
    "correct": 1,
    "answer": "3000",
    "solution": "Time is 4 years; a rate higher by 11% gives ₹1320 more interest.\nExtra interest = P × 11 × 4/100 = 44P/100.\n44P/100 = 1320 ⇒ 44P = 132000.\nP = 3000.",
    "exam": "CPO - 28 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 10,
    "question": "The difference between the compound interest (compounding half yearly) for 1 year and the simple interest for 1 year on a certain sum lent out at the annual rate of 10 percent is Rs. 305. What is the sum?",
    "options": [
      "Rs. 122000",
      "Rs. 12000",
      "Rs. 12500",
      "Rs. 14700"
    ],
    "correct": 0,
    "answer": "Rs. 122000",
    "solution": "CI at 5% for 2 years = P(1.05² − 1) = 0.1025P.\nSI at 10% for 1 year = 0.1P.\nDifference: 0.1025P − 0.1P = 0.0025P = 305.\nP = 305 ÷ 0.0025 = 122000.",
    "exam": "GD Con - 29 Feb 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 11,
    "question": "The difference between the compound interest (compounding half yearly) for 1 year and the simple interest for 1 year on a certain sum lent out at the annual rate of 40 percent is Rs. 360. What is the sum?",
    "options": [
      "Rs. 10000",
      "Rs. 9500",
      "Rs. 9000",
      "Rs. 12200"
    ],
    "correct": 2,
    "answer": "Rs. 9000",
    "solution": "Half-yearly compounding at 40% p.a.: rate = 20% per half-year, 2 periods in 1 year.\nCI = P(1.2² − 1) = 0.44P.\nSI for 1 year at 40% = 0.4P.\nDifference = 0.44P − 0.4P = 0.04P = 360.\nP = 360 ÷ 0.04 = Rs. 9000.",
    "exam": "GD Con - 29 Feb 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 12,
    "question": "A principal of Rs. 50000 is invested at simple interest for 8 years. If the per annum rate of interest is 12 percent, then what will be the amount after 8 years?",
    "options": [
      "Rs. 95000",
      "Rs. 85000",
      "Rs. 90000",
      "Rs. 98000"
    ],
    "correct": 3,
    "answer": "Rs. 98000",
    "solution": "SI = 50000 × 12 × 8/100 = 500 × 96 = 48000.\nAmount = 50000 + 48000 = 98000.",
    "exam": "GD Con - 29 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 13,
    "question": "A sum of ₹600 was lent to two people, one at the rate of 5% per annum and the other at the rate of 13% per annum. If the simple interest after one year is ₹62, find the sum lent at each rate.",
    "options": [
      "₹250 and ₹350",
      "₹100 and ₹500",
      "₹150 and ₹450",
      "₹200 and ₹400"
    ],
    "correct": 3,
    "answer": "₹200 and ₹400",
    "solution": "Let ₹x be lent at 5% and ₹(600 − x) at 13% for 1 year.\nTotal interest: 5x/100 + 13(600 − x)/100 = 62.\n5x + 7800 − 13x = 6200 ⇒ 8x = 1600.\nx = 200, so the other part = 600 − 200 = 400.",
    "exam": "GD Con - 29 Feb 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 14,
    "question": "A principal of Rs. 20000 is borrowed at compound interest (compounding annually) at the rate of 9 percent per annum. What will be the amount after 2 years?",
    "options": [
      "Rs. 23789",
      "Rs. 23762",
      "Rs. 24840",
      "Rs. 25500"
    ],
    "correct": 1,
    "answer": "Rs. 23762",
    "solution": "A = P(1 + R/100)^T = 20000 × (1.09)².\n1.09² = 1.1881.\nA = 20000 × 1.1881 = 23762.",
    "exam": "GD Con - 29 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 15,
    "question": "Simple interest on a sum for 5 years is equal to 25 percent of the principal. In how many years interest will be equal to the principal?",
    "options": [
      "16 years",
      "18 years",
      "20 years",
      "25 years"
    ],
    "correct": 2,
    "answer": "20 years",
    "solution": "SI for 5 years = 25% of P.\n0.25P = P × R × 5/100 ⇒ R = 5%.\nFor SI = P: P = P × 5 × n/100 ⇒ 5n = 100.\nn = 20 years.",
    "exam": "GD Con - 29 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 16,
    "question": "The difference between the compound interest (compounding annually) and simple interest on a sum at the rate of 50 percent per annum for 2 years is Rs. 7200. What is the sum?",
    "options": [
      "Rs. 28800",
      "Rs. 28500",
      "Rs. 25700",
      "Rs. 24900"
    ],
    "correct": 0,
    "answer": "Rs. 28800",
    "solution": "For 2 years, CI − SI = P × (R/100)².\nWith R = 50%: 7200 = P × (50/100)² = P/4.\nP = 7200 × 4 = 28800.",
    "exam": "GD Con - 29 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 17,
    "question": "A person lent certain sum of money at the annual rate of 15 percent on simple interest and the interest received in 6 years is Rs. 800 less than the sum lent. What is the sum lent?",
    "options": [
      "Rs. 7200",
      "Rs. 4800",
      "Rs. 6000",
      "Rs. 8000"
    ],
    "correct": 3,
    "answer": "Rs. 8000",
    "solution": "Let the sum lent be x at 15% for 6 years; the interest equals x − 800.\nSI = x × 15 × 6/100 = 0.9x.\n0.9x = x − 800 ⇒ 0.1x = 800.\nx = 8000.",
    "exam": "GD Con - 29 Feb 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 18,
    "question": "The simple interest received on a sum for 20 years is 2/5 of the sum. What is the rate of interest?",
    "options": [
      "2.5 percent",
      "4 percent",
      "3 percent",
      "2 percent"
    ],
    "correct": 3,
    "answer": "2 percent",
    "solution": "SI = 2/5 of P in 20 years.\n2P/5 = P × R × 20/100 = PR/5.\n2 = R, so R = 2% per annum.",
    "exam": "GD Con - 21 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 19,
    "question": "The simple interest earned on ₹2,800 at a rate of 10% per annum for 3 years is ₹x and ₹1,736 is the simple interest earned on ₹6,200 at a rate of 14% for y years, then the value of x/y is:",
    "options": [
      "140",
      "380",
      "550",
      "420"
    ],
    "correct": 3,
    "answer": "420",
    "solution": "x = SI on 2800 at 10% for 3 years = 2800 × 10 × 3/100 = 840.\n1736 = 6200 × 14 × y/100 = 868y ⇒ y = 2.\nx/y = 840/2 = 420.",
    "exam": "CGL Tier II - 26 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 20,
    "question": "The compound interest on ₹10,000 at 20% per annum is ₹4,641. If the compounding is done half-yearly, then for how many years was the sum invested?",
    "options": [
      "4",
      "6",
      "3",
      "2"
    ],
    "correct": 3,
    "answer": "2",
    "solution": "CI = 4641 on 10000, so amount = 14641.\nHalf-yearly: rate per half-year = 10%, periods = 2n.\n14641 = 10000 × (1.1)^(2n) ⇒ (1.1)^(2n) = 1.4641 = (1.1)^4.\n2n = 4 ⇒ n = 2 years.",
    "exam": "CGL Tier II - 26 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 21,
    "question": "A person invests ₹9,840 at 5% per annum simple interest to obtain a total amount of ₹12,300. For how many years did he invest the sum?",
    "options": [
      "5 years",
      "4.5 years",
      "3.5 years",
      "3 years"
    ],
    "correct": 0,
    "answer": "5 years",
    "solution": "SI = 12300 − 9840 = 2460.\nSI per year = 9840 × 5/100 = 492.\nTime = 2460 ÷ 492 = 5 years.",
    "exam": "CGL - 20 July 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 22,
    "question": "How much simple interest will ₹6,000 earn in 21 months at 8% per annum?",
    "options": [
      "₹750",
      "₹880",
      "₹620",
      "₹840"
    ],
    "correct": 3,
    "answer": "₹840",
    "solution": "P = 6000, R = 8%, T = 21 months = 21/12 years.\nSI = 6000 × 8 × (21/12)/100.\nSI = 480 × 1.75 = 840.",
    "exam": "CGL - 19 July 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 23,
    "question": "A sum of ₹30,000 becomes ₹38,400 after being invested at a simple interest of 8% per annum in how many years?",
    "options": [
      "3.5",
      "4",
      "2.5",
      "3"
    ],
    "correct": 0,
    "answer": "3.5",
    "solution": "SI = 38400 − 30000 = 8400.\nSI per year = 30000 × 8/100 = 2400.\nT = 8400 ÷ 2400 = 3.5 years.",
    "exam": "CGL - 20 July 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 24,
    "question": "Archana took a loan of ₹78,000 from a bank on 24th January 2012 at 8 3/4 % per annum simple interest and paid it back on 18th June 2012. Find the total amount paid by Archana. (Approximated to nearest integer)",
    "options": [
      "₹80,741",
      "₹90,730",
      "₹85,733",
      "₹88,730"
    ],
    "correct": 0,
    "answer": "₹80,741",
    "solution": "P = 78000, R = 8 3/4% = 35/4% p.a.; 2012 is a leap year (366 days).\nDays from 24 Jan to 18 June = 7 + 29 + 31 + 30 + 31 + 18 = 146, giving SI = 78000 × (35/4) × (146/366)/100 ≈ 2723 and amount ≈ ₹80,723 (no exact option).\nThe keyed answer counts both 24 Jan and 18 June, i.e. 147 days.\nSI = 78000 × (35/4) × (147/366)/100 ≈ 2741.\nAmount = 78000 + 2741 = ₹80,741, the only option near the true value.",
    "exam": "CGL - 19 July 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 25,
    "question": "R lends some money to S on which S pays ₹17,000 more to R. S lends the same money to T, on which T pays 8.5% more to S. What should be the minimum amount (in ₹) that S must borrow so that he does not incur any loss in the process?",
    "options": [
      "2,00,000",
      "2,25,000",
      "1,80,000",
      "1,70,000"
    ],
    "correct": 0,
    "answer": "2,00,000",
    "solution": "S must earn at least ₹17,000 from T to cover what S owes R.\nT pays 8.5% interest to S.\nMinimum sum = 17000 ÷ 0.085 = 2,00,000.",
    "exam": "CGL - 19 July 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 26,
    "question": "A person borrowed some money on simple interest. After 4 years, he returned (9/5) of the money to the lender. What was the rate of interest?",
    "options": [
      "25% p.a.",
      "10% p.a.",
      "15% p.a.",
      "20% p.a."
    ],
    "correct": 3,
    "answer": "20% p.a.",
    "solution": "Let the sum be 100; in 4 years it becomes 9/5 of itself = 180.\nSI = 180 − 100 = 80.\n80 = 100 × R × 4/100 = 4R.\nR = 20% p.a.",
    "exam": "CGL - 21 July 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 27,
    "question": "At simple interest a sum of ₹6,400 becomes ₹8,320 in 3 years. What will ₹7,200 become in 5 years at the same rate?",
    "options": [
      "₹10,200",
      "₹10,600",
      "₹10,800",
      "₹10,400"
    ],
    "correct": 2,
    "answer": "₹10,800",
    "solution": "SI = 8320 − 6400 = 1920 for 3 years.\nR = 1920 × 100/(6400 × 3) = 10%.\nNew SI = 7200 × 10 × 5/100 = 3600.\nAmount = 7200 + 3600 = 10800.",
    "exam": "CGL - 21 July 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 28,
    "question": "A computer is available for Rs 39,000 on cash payment or Rs 19,000 as cash payment followed by five monthly instalments of Rs 4200 each. What is the rate of interest per annum under the instalment plan?",
    "options": [
      "20 19/29 %",
      "20 17/29 %",
      "20 20/29 %",
      "20 18/29 %"
    ],
    "correct": 2,
    "answer": "20 20/29 %",
    "solution": "Balance after down payment = 39000 - 19000 = Rs 20000.\nValue of this balance after 5 months = 20000 + 20000 × (5/12) × R/100 = 20000 + 250R/3.\nInstalments of Rs 4200 earn SI for 4, 3, 2, 1 and 0 months, i.e. 10 months in all.\nValue of instalments = 5 × 4200 + 4200 × (10/12) × R/100 = 21000 + 35R.\nEquate: 20000 + 250R/3 = 21000 + 35R ⇒ 145R/3 = 1000.\nR = 3000/145 = 20 20/29%.",
    "exam": "CHSL - 02 Aug 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 29,
    "question": "Find the compound interest on Rs 50,000 for one year at 8% per annum when compounded half yearly.",
    "options": [
      "Rs 3900",
      "Rs 3880",
      "Rs 4080",
      "Rs 3950"
    ],
    "correct": 2,
    "answer": "Rs 4080",
    "solution": "Half-yearly compounding: rate = 8/2 = 4% per period, periods = 2 × 1 = 2.\nAmount = 50000 × (1.04)² = 50000 × 1.0816 = 54080.\nCI = 54080 - 50000 = Rs 4080.",
    "exam": "CHSL - 02 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 30,
    "question": "How long (in years) will a sum of money invested at 6% per annum simple interest to increase its value by 40%?",
    "options": [
      "6 2/3",
      "5 2/3",
      "6 1/2",
      "4 1/3"
    ],
    "correct": 0,
    "answer": "6 2/3",
    "solution": "A 40% increase means SI = 40% of the principal.\nSI per year = 6% of the principal.\nTime = 40/6 = 6 2/3 years.",
    "exam": "CHSL - 02 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 31,
    "question": "A certain amount of money was lent for a period of 1 year 9 months at a rate of 10% per annum compounded annually. If the compound interest is 1,460, find the amount of money lent.",
    "options": [
      "₹8,200",
      "₹7,500",
      "₹6,000",
      "₹8,000"
    ],
    "correct": 3,
    "answer": "₹8,000",
    "solution": "Take the sum as 1000 units.\nFirst year at 10%: interest = 100 units, amount = 1100 units.\nNext 9 months: rate = 10 × 9/12 = 7.5%, interest = 1100 × 7.5/100 = 82.5 units.\nTotal CI = 100 + 82.5 = 182.5 units = ₹1460.\n1 unit = 1460/182.5 = 8, so the sum = 1000 × 8 = ₹8000.",
    "exam": "CHSL - 02 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 32,
    "question": "Ashima borrowed ₹75,000 from a nationalised bank on 26th March 2022 at the rate of 9% per annum in simple interest. If she cleared the account on 7th June of the same year then what amount did she pay?",
    "options": [
      "₹75,000",
      "₹76,350",
      "₹1,350",
      "₹75,350"
    ],
    "correct": 1,
    "answer": "₹76,350",
    "solution": "Days from 26 March to 7 June 2022 = 5 + 30 + 31 + 7 = 73 days = 73/365 year = 1/5 year.\nSI = 75000 × 9 × (1/5)/100 = ₹1350.\nAmount = 75000 + 1350 = ₹76350.",
    "exam": "CHSL - 02 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 33,
    "question": "In how many years will ₹40000 amounts to ₹46656 at the rate of 8% compound interest per annum?",
    "options": [
      "5",
      "2",
      "4",
      "3"
    ],
    "correct": 1,
    "answer": "2",
    "solution": "Amount/Principal = 46656/40000 = 1.1664.\n(1.08)^T = 1.1664 = (1.08)².\nT = 2 years.",
    "exam": "CHSL - 02 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 34,
    "question": "Aman deposited ₹10,000 at simple interest in a fund. The interest rate on the fund increases by 4% every year. If the interest rate at the time of the amount deposit was 8%. What is the interest eared (in ₹) by him after 5 years?",
    "options": [
      "6,000",
      "8,400",
      "5,800",
      "8,000"
    ],
    "correct": 3,
    "answer": "8,000",
    "solution": "Yearly rates over 5 years: 8%, 12%, 16%, 20%, 24%.\nTotal rate = 8 + 12 + 16 + 20 + 24 = 80%.\nTotal SI = 80% of 10000 = ₹8000.",
    "exam": "CHSL - 02 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 35,
    "question": "What is the compound interest on Rs. 62,500 for 2 years at 8% per annum compounded yearly?",
    "options": [
      "Rs. 10,500",
      "Rs. 10,300",
      "Rs. 10,400",
      "Rs. 10,600"
    ],
    "correct": 2,
    "answer": "Rs. 10,400",
    "solution": "Amount = 62500 × (1.08)² = 62500 × 729/625 = 72900.\nCI = 72900 - 62500 = Rs 10400.",
    "exam": "CHSL - 03 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 36,
    "question": "A sum of ₹1,00,000 was taken from a bank at the rate of 7% p.a to be compounded annually for 5 years. Calculate the compound interest. (Closest to a ₹)",
    "options": [
      "₹40,000",
      "₹20,963",
      "₹40,567",
      "₹40,255"
    ],
    "correct": 3,
    "answer": "₹40,255",
    "solution": "Amount = 100000 × (1.07)^5 = 100000 × 1.4025517 ≈ 140255.17.\nCI = 140255.17 - 100000 = 40255.17 ≈ ₹40255.",
    "exam": "CPO - 03 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 37,
    "question": "Rajesh invested ₹10,000 by dividing it into two different investment schemes, A and B, at simple interest rates of 8% and 10%, respectively. If the total interest earned in 2 years is ₹1,680, the amount invested in scheme A is:",
    "options": [
      "₹8,000",
      "₹2,000",
      "₹6,000",
      "₹4,000"
    ],
    "correct": 0,
    "answer": "₹8,000",
    "solution": "Let x go to Scheme A (8%) and 10000 - x to Scheme B (10%), each for 2 years.\nTotal SI: 16x/100 + 20(10000 - x)/100 = 1680.\n16x + 200000 - 20x = 168000 ⇒ 4x = 32000.\nx = ₹8000 in Scheme A.",
    "exam": "CPO - 3 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 38,
    "question": "Jonathan had borrowed a sum of money 3 years ago at 10% interest per annum compounded annually for a 5-year period, with the amount to be paid at the end of the period being ₹1,61,051. However, there is no pre-payment penalty and Jonathan has received some bonus payment now, with which he has decided to clear his debt. How much does Jonathan have to pay now to clear his debt?",
    "options": [
      "₹1,33,000",
      "₹1,32,900",
      "₹1,21,000",
      "₹1,33,200"
    ],
    "correct": 2,
    "answer": "₹1,21,000",
    "solution": "Maturity amount after 5 years at 10% CI = ₹1,61,051.\nP × (1.1)^5 = 161051 ⇒ P × 1.61051 = 161051 ⇒ P = ₹1,00,000.\nDebt owed now (after 3 years) = 100000 × (1.1)³ = ₹1,33,100, which equals 161051 ÷ (1.1)²; no option matches this exactly.\nThe keyed option takes the principal grown for the remaining 2 years: 100000 × (1.1)² = 100000 × 1.21.\nKeyed value = ₹1,21,000.",
    "exam": "CPO - 3 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 39,
    "question": "If an amount of ₹80 becomes ₹96 in 2 years in a bank account which gives simple annual interest, then an amount of ₹62,000 will become ______ in the same account after 5 years.",
    "options": [
      "₹88,200",
      "₹84,600",
      "₹82,400",
      "₹93,000"
    ],
    "correct": 3,
    "answer": "₹93,000",
    "solution": "SI on Rs 80 in 2 years = 96 - 80 = 16.\nR = 16 × 100/(80 × 2) = 10%.\nSI on 62000 for 5 years at 10% = 62000 × 5 × 10/100 = 31000.\nAmount = 62000 + 31000 = Rs 93000.",
    "exam": "CPO - 03 Oct 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 40,
    "question": "A sum of money was invested at 10% interest per year, compounded half-yearly, for 18 months. If the amount payable on maturity was ₹64,827, what was the sum invested?",
    "options": [
      "Rs. 55,600",
      "Rs. 56,000",
      "Rs. 56,800",
      "Rs. 56,500"
    ],
    "correct": 1,
    "answer": "Rs. 56,000",
    "solution": "Half-yearly: rate = 10/2 = 5%, periods = 1.5 × 2 = 3.\n64827 = P × (21/20)³ = P × 9261/8000.\nP = 64827 × 8000/9261 = 7 × 8000 = ₹56000.",
    "exam": "CPO - 04 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 41,
    "question": "Anandi bought a smart watch from an electronic store for Rs. 4,400. Since she had less money, she paid Rs. 2,000 for down payment, and the shopkeeper offered her an alternative to paying Rs. 2,440 after 1 month. Find the rate of interest being charged at simple interest by the shopkeeper in this installment option?",
    "options": [
      "20%",
      "10%",
      "22%",
      "15%"
    ],
    "correct": 0,
    "answer": "20%",
    "solution": "Balance after down payment = 4400 - 2000 = Rs 2400.\nInterest for 1 month = 2440 - 2400 = Rs 40.\n40 = 2400 × R × (1/12)/100 ⇒ 40 = 2R.\nR = 20% p.a.",
    "exam": "CPO - 04 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 42,
    "question": "A sum of money amounts to ₹1,200 in 2 years and becomes ₹1,260 in 3 years at compound interest, when interest is compounded annually. What is the rate of compound interest per annum?",
    "options": [
      "5%",
      "3%",
      "4%",
      "6%"
    ],
    "correct": 0,
    "answer": "5%",
    "solution": "Amount after 2 years = 1200, after 3 years = 1260.\nThe 3rd year's interest = 1260 - 1200 = 60, earned on 1200 for one year.\nR = 60 × 100/1200 = 5%.",
    "exam": "CPO - 04 Oct 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 43,
    "question": "Kanchan lent ₹10,000 for 2 years and ₹5,000 for 4 years at the same rate of simple interest. If the total interest received by Kanchan is ₹2,000, then what was the rate of interest?",
    "options": [
      "5%",
      "2%",
      "3%",
      "4%"
    ],
    "correct": 0,
    "answer": "5%",
    "solution": "SI on 10000 for 2 years + SI on 5000 for 4 years = 2000.\n10000 × 2 × R/100 + 5000 × 4 × R/100 = 2000.\n200R + 200R = 2000 ⇒ 400R = 2000.\nR = 5%.",
    "exam": "CPO - 04 Oct 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 44,
    "question": "Peter invested a certain sum of money in a scheme paying 10% simple interest per annum, while Rachel invested half of the sum that Peter invested in a scheme paying 10% interest per annum compounded annually. Also, while Peter invested for 2 years, Rachel invested for 3 years. If the difference in the interest earned by Peter and Rachel was ₹897, what was the sum that Rachel had invested?",
    "options": [
      "₹13,000",
      "₹12,900",
      "₹13,100",
      "₹12,960"
    ],
    "correct": 0,
    "answer": "₹13,000",
    "solution": "Let Peter invest 2x (SI, 10%, 2 years) and Rachel invest x (CI, 10%, 3 years).\nPeter's SI = 2x × 10 × 2/100 = 4x/10.\nRachel's CI = x × (1.1)³ - x = 331x/1000.\n4x/10 - 331x/1000 = 897 ⇒ 69x/1000 = 897.\nx = 13000, so Rachel invested ₹13000.",
    "exam": "CPO - 04 Oct 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 45,
    "question": "Ramesh borrowed ₹15,000 at a certain rate of simple interest from a bank. He repaid (the principal but not interest) ₹6,000 after 5 years, and after 5 more years, he paid ₹18,600 and settled his account. Find the rate of simple interest per annum.",
    "options": [
      "12%",
      "10%",
      "8%",
      "6%"
    ],
    "correct": 2,
    "answer": "8%",
    "solution": "Total paid = 6000 + 18600 = 24600, so total SI = 24600 - 15000 = ₹9600.\nFirst 5 years on 15000: SI = 15000 × R × 5/100 = 750R.\nNext 5 years on 15000 - 6000 = 9000: SI = 9000 × R × 5/100 = 450R.\n1200R = 9600 ⇒ R = 8% p.a.",
    "exam": "CPO - 04 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 46,
    "question": "What annual installment (in ₹) will discharge a debt of ₹9,429 due in three years at 12.25% simple interest per annum? [Note: Instalments will be paid at the end of Year 1, Year 2 and Year 3.]",
    "options": [
      "2,840",
      "2800",
      "2700",
      "2760"
    ],
    "correct": 1,
    "answer": "2800",
    "solution": "Let each annual instalment be 100 units.\nThe 1st instalment earns SI for 2 years, the 2nd for 1 year, the 3rd for none.\nValues: 100 + 24.5 = 124.5, 100 + 12.25 = 112.25, and 100.\nTotal = 336.75 units = ₹9429 ⇒ 1 unit = 9429/336.75 = 28.\nInstalment = 100 × 28 = ₹2800.",
    "exam": "CPO - 05 Oct 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 47,
    "question": "A sum amounts to ₹7,656 in 4 years and to ₹8,120 in 5 years at a certain simple interest rate per cent per annum. The rate of interest is:",
    "options": [
      "4%",
      "3%",
      "7%",
      "8%"
    ],
    "correct": 3,
    "answer": "8%",
    "solution": "SI for 1 year = 8120 - 7656 = ₹464.\nSI for 4 years = 4 × 464 = ₹1856.\nPrincipal = 7656 - 1856 = ₹5800.\nR = 464 × 100/5800 = 8% p.a.",
    "exam": "CPO - 05 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 48,
    "question": "Find the amount (integral value only) if a sum of ₹6,500 is being borrowed at 10% interest per annum for 2 years if interest is compounded half-yearly.",
    "options": [
      "₹8,250",
      "₹7,650",
      "₹8,150",
      "₹7,900"
    ],
    "correct": 3,
    "answer": "₹7,900",
    "solution": "Half-yearly: rate = 10/2 = 5%, periods = 2 × 2 = 4.\nAmount = 6500 × (1.05)^4 = 6500 × 1.21550625.\nAmount ≈ 7900.79 ≈ ₹7900.",
    "exam": "CPO - 05 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 49,
    "question": "If interest is compounded half-yearly, then find the compound interest on ₹8,000 at 20% p.a. for 1 year.",
    "options": [
      "₹1,675",
      "₹1,690",
      "₹1,685",
      "₹1,680"
    ],
    "correct": 3,
    "answer": "₹1,680",
    "solution": "Half-yearly: rate = 20/2 = 10%, periods = 2.\nAmount = 8000 × (1.1)² = 8000 × 1.21 = 9680.\nCI = 9680 - 8000 = ₹1680.",
    "exam": "CPO - 05 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 50,
    "question": "What is the compound interest on a sum of ₹25,000 after three years at a rate of 12 percent per annum interest compounded yearly?",
    "options": [
      "₹9,824.00",
      "₹10,520.00",
      "₹9,956.86",
      "₹10,123.20"
    ],
    "correct": 3,
    "answer": "₹10,123.20",
    "solution": "Amount = 25000 × (1.12)³ = 25000 × (28/25)³ = 25000 × 21952/15625 = 35123.2.\nCI = 35123.2 - 25000 = ₹10123.20.",
    "exam": "CPO - 03 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 51,
    "question": "Ramesh borrowed some money at rate of 5% per annum for the first four years, 8% per annum for the next six years, and 12% per annum for the period beyond ten years. If the total interest paid by him at the end of twelve years is ₹9,016, then find the money borrowed by Ramesh.",
    "options": [
      "₹9,816",
      "₹9,800",
      "₹9,016",
      "₹9,616"
    ],
    "correct": 1,
    "answer": "₹9,800",
    "solution": "Total rate over 12 years = 5 × 4 + 8 × 6 + 12 × 2 = 20 + 48 + 24 = 92%.\nTotal SI: 92P/100 = 9016.\nP = 901600/92 = ₹9800.",
    "exam": "CPO - 03 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 52,
    "question": "A sum of Rs. 11500 amounts to Rs.12880 in 2 years at the rate of simple interest. What is the rate of interest?",
    "options": [
      "6% per annum",
      "4% per annum",
      "8% per annum",
      "10% per annum"
    ],
    "correct": 0,
    "answer": "6% per annum",
    "solution": "SI = 12880 - 11500 = 1380.\n1380 = 11500 × 2 × R/100 = 230R.\nR = 6% per annum.",
    "exam": "MTS - 03 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 53,
    "question": "₹12,000 becomes ₹15,972 in a certain period at 10% per annum on compound interest, compounding annually. Find the period.",
    "options": [
      "1 year",
      "4 years",
      "2 years",
      "3 years"
    ],
    "correct": 3,
    "answer": "3 years",
    "solution": "15972 = 12000 × (11/10)^T.\n(11/10)^T = 15972/12000 = 1331/1000 = (11/10)³.\nT = 3 years.",
    "exam": "GD Con - 16 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 54,
    "question": "On a certain principal, the compound interest, compounded annually, for the second year at 20% per annum is Rs.1,300. The principal is (consider the nearest integral value):",
    "options": [
      "Rs.5,600",
      "Rs.5,400",
      "Rs.5,416",
      "Rs.4,416"
    ],
    "correct": 2,
    "answer": "Rs.5,416",
    "solution": "CI for the 2nd year = 20% of the amount at the end of year 1.\nAmount after 1 year = 1300 × 100/20 = Rs 6500.\n6500 = P × 1.2 = 6P/5.\nP = 32500/6 ≈ Rs 5416.67, i.e. about Rs 5416.",
    "exam": "GD Con - 16 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 55,
    "question": "A sum on compound interest, compounding annually amounts to Rs.30,250 in 2 years and to Rs.33,275 in 3 years. Find the sum.",
    "options": [
      "Rs.23,000",
      "Rs.26,000",
      "Rs. 24,000",
      "Rs.25,000"
    ],
    "correct": 3,
    "answer": "Rs.25,000",
    "solution": "Interest in the 3rd year = 33275 - 30250 = 3025.\nR = 3025 × 100/30250 = 10%.\n30250 = P × (1.1)² = 1.21P.\nP = 30250/1.21 = Rs 25000.",
    "exam": "GD Con - 13 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 56,
    "question": "A sum of money amounts to ₹14,112 at the rate of 20% per annum compounded annually for 3 years. Find the sum of money.",
    "options": [
      "₹8,099.60",
      "₹7,167.70",
      "₹9,166.87",
      "₹8,166.67"
    ],
    "correct": 3,
    "answer": "₹8,166.67",
    "solution": "14112 = P × (1.2)³ = P × 216/125.\nP = 14112 × 125/216 = 49000/6.\nP ≈ ₹8166.67.",
    "exam": "GD Con - 1 Feb 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 57,
    "question": "At a certain rate of interest per annum, the difference between the compound interest, compounding annually, and the simple interest on ₹5,000 for 2 years is ₹72. The rate of interest per year is:",
    "options": [
      "12%",
      "10%",
      "11%",
      "14%"
    ],
    "correct": 0,
    "answer": "12%",
    "solution": "For 2 years, CI - SI = P × (R/100)².\n72 = 5000 × R²/10000 = R²/2.\nR² = 144 ⇒ R = 12%.",
    "exam": "GD Con - 25 Jan 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 58,
    "question": "A sum of Rs. 2,100 is invested for 1 year at 20% per annum, interest compounded half-yearly. Find the compound interest.",
    "options": [
      "Rs. 451",
      "Rs. 441",
      "Rs. 431",
      "Rs. 421"
    ],
    "correct": 1,
    "answer": "Rs. 441",
    "solution": "Half-yearly: rate = 20/2 = 10%, periods = 2.\nCI = 2100 × [(1.1)² - 1] = 2100 × 21/100.\nCI = Rs 441.",
    "exam": "GD Con - 30 Jan 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 59,
    "question": "The difference between the compound interest and the simple interest on a certain sum of money at 10% per annum for 2 years is ₹200. What is the sum of money, if in the case of compound interest, interest is compounded annually?",
    "options": [
      "₹25,000",
      "₹15,000",
      "₹12,000",
      "₹20,000"
    ],
    "correct": 3,
    "answer": "₹20,000",
    "solution": "For 2 years, CI - SI = P × R²/100².\nWith R = 10%: 200 = P × 100/10000 = P/100.\nP = ₹20000.",
    "exam": "MTS - 15 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 60,
    "question": "If on a certain sum, the simple interest for 4 years is Rs.2,000, then what is the simple interest for 6 years on the same sum?",
    "options": [
      "Rs.3,500",
      "Rs.3,000",
      "Rs.4,000",
      "Rs.2,800"
    ],
    "correct": 1,
    "answer": "Rs.3,000",
    "solution": "SI for 4 years: 2000 = P × R × 4/100 ⇒ PR = 50000.\nSI for 6 years = PR × 6/100 = 50000 × 6/100.\nSI = Rs 3000.",
    "exam": "MTS - 15 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 61,
    "question": "What is the simple interest on Rs.4,840 at 6% per annum for 10 years?",
    "options": [
      "Rs.6,840",
      "Rs.8,462",
      "Rs.2,904",
      "Rs.3,540"
    ],
    "correct": 2,
    "answer": "Rs.2,904",
    "solution": "P = 4840, R = 6%, T = 10 years.\nSI = P × R × T / 100.\nSI = 4840 × 6 × 10 / 100 = 484 × 6.\nSI = Rs.2,904.",
    "exam": "MTS - 15 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 62,
    "question": "What sum of money should be invested to earn a simple interest of Rs.5,040 in 3 years and 6 months at a 12% rate of interest per annum?",
    "options": [
      "Rs.9,000",
      "Rs.11,000",
      "Rs.15,000",
      "Rs.12,000"
    ],
    "correct": 3,
    "answer": "Rs.12,000",
    "solution": "SI = 5040, R = 12%, T = 3 years 6 months = 3.5 years.\nP = SI × 100 / (R × T).\nP = 5040 × 100 / (12 × 3.5) = 504000 / 42.\nP = Rs.12,000.",
    "exam": "MTS - 15 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 63,
    "question": "A invested an amount of ₹12,000 in a fixed deposit scheme for 2 years at an interest rate of 5% per annum, compounded annually. How much amount will A get on maturity of the fixed deposit?",
    "options": [
      "₹13,230",
      "₹11,280",
      "₹12,450",
      "₹14,560"
    ],
    "correct": 0,
    "answer": "₹13,230",
    "solution": "P = 12000, R = 5%, T = 2 years (compound).\nA = 12000 × (1 + 5/100)² = 12000 × (21/20)².\nA = 12000 × 441/400 = 30 × 441.\nA = ₹13,230.",
    "exam": "MTS - 18 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 64,
    "question": "What is the simple interest on a principal of Rs.24,000 for 4 years at the rate of 5% per annum?",
    "options": [
      "Rs.4,800",
      "Rs.3,600",
      "Rs.5,600",
      "Rs.5,000"
    ],
    "correct": 0,
    "answer": "Rs.4,800",
    "solution": "P = 24000, R = 5%, T = 4 years.\nSI = 24000 × 5 × 4 / 100.\nSI = Rs.4,800.",
    "exam": "MTS - 18 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 65,
    "question": "The difference between the compound interest, when compounded annually, and the simple interest on a certain sum of money for 2 years at 4.2% is ₹8.82. What is the sum?",
    "options": [
      "₹4,500",
      "₹2,100",
      "₹5,000",
      "₹3,000"
    ],
    "correct": 2,
    "answer": "₹5,000",
    "solution": "For 2 years, CI − SI = P × R² / 100².\n8.82 = P × 4.2 × 4.2 / 10000.\nP = 88200 / 17.64.\nP = ₹5,000.",
    "exam": "MTS - 15 July 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 66,
    "question": "In how many years, The simple interest earned on Rs. 6000 at an interest rate of 5% per annum will be equal to the simple interest earned on Rs. 2000 at the rate of 4% per annum for 30 years?",
    "options": [
      "6 years",
      "12 years",
      "20 years",
      "8 years"
    ],
    "correct": 3,
    "answer": "8 years",
    "solution": "Interest on Rs 2000 at 4% for 30 years = 2000 × 4 × 30 / 100 = 2400.\nNeed the same interest 2400 on Rs 6000 at 5%.\n6000 × 5 × T / 100 = 2400, so 300T = 2400.\nT = 8 years.",
    "exam": "MTS - 15 July 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 67,
    "question": "What will be the amount payable on maturity on a principal of ₹12,000, invested for 3 years, at the rate of 10% per annum, compounded annually?",
    "options": [
      "₹15,972",
      "₹16,826",
      "₹18,922",
      "₹14,928"
    ],
    "correct": 0,
    "answer": "₹15,972",
    "solution": "P = 12000, R = 10%, T = 3 years (compound annually).\nA = 12000 × (11/10)³.\nA = 12000 × 1331/1000 = 12 × 1331.\nA = ₹15,972.",
    "exam": "MTS - 18 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 68,
    "question": "The simple interest on a sum deposited at 10% p.a. for 4 years is ₹20,000. What will be the compound interest on the same sum at half of the above rate of interest for 2 years, interest compounded yearly?",
    "options": [
      "₹5,125",
      "₹5,010",
      "₹5,015",
      "₹5,020"
    ],
    "correct": 0,
    "answer": "₹5,125",
    "solution": "SI = 20000 at 10% for 4 years, so P = 20000 × 100 / (10 × 4) = 50,000.\nCI on 50,000 at 5% for 2 years: A = 50000 × (21/20)².\nA = 50000 × 441/400 = 55,125.\nCI = 55125 − 50000 = ₹5,125.",
    "exam": "MTS - 18 July 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 69,
    "question": "If the total simple interest received on a sum for 25 years is equal of the principal, what is the rate of simple interest paid per annum?",
    "options": [
      "4%",
      "2%",
      "3.5%",
      "3%"
    ],
    "correct": 0,
    "answer": "4%",
    "solution": "SI equals the principal after 25 years, so SI = P.\nP = P × R × 25 / 100.\n1 = 25R / 100, so R = 100/25.\nR = 4%.",
    "exam": "MTS - 19 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 70,
    "question": "₹15,000 is lent for one year at the rate of 20% per annum, the interest being compounded annually. If the compounding of the interest is done half - yearly, then how much more interest will be obtained at the end of the one-year period on the same initial sum?",
    "options": [
      "₹250",
      "₹200",
      "₹150",
      "₹180"
    ],
    "correct": 2,
    "answer": "₹150",
    "solution": "P = 15000, R = 20%, T = 1 year.\nCompounded yearly: A = 15000 × 1.2 = 18,000.\nCompounded half-yearly: rate 10% per half, 2 periods: A = 15000 × (1.1)² = 18,150.\nDifference = 18150 − 18000 = ₹150.",
    "exam": "MTS - 19 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 71,
    "question": "The difference between the compound interest and simple interest on a sum of ₹2,500 for 2 years is ₹100. Find the rate of interest per annum, if the nominal rate of interest per annum is the same for both simple and compound interest, and in the case of compound interest, the interest is compounded annually.",
    "options": [
      "40%",
      "25%",
      "20%",
      "12%"
    ],
    "correct": 2,
    "answer": "20%",
    "solution": "For 2 years, CI − SI = P × (R/100)².\n100 = 2500 × R² / 10000.\nR² = 100 × 10000 / 2500 = 400.\nR = 20%.",
    "exam": "MTS - 19 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 72,
    "question": "At what time will ₹13,000 be lent at 4 percent per annum on simple interest amounting to ₹3,770?",
    "options": [
      "7.25 years",
      "8.5 years",
      "9 years",
      "6.75 years"
    ],
    "correct": 0,
    "answer": "7.25 years",
    "solution": "SI = 3770, P = 13000, R = 4%.\nT = SI × 100 / (P × R).\nT = 377000 / (13000 × 4) = 377000 / 52000.\nT = 7.25 years.",
    "exam": "MTS - 19 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 73,
    "question": "Ramya lent a certain sum of money at 4% simple interest to Seema and in 8 years the interest amounted to ₹3,400 less than the sum lent. Find the sum lent by Ramya to Seema.",
    "options": [
      "3050",
      "6100",
      "8200",
      "5000"
    ],
    "correct": 3,
    "answer": "5000",
    "solution": "Let the sum be P; R = 4%, T = 8 years, interest = P − 3400.\nInterest = P × 4 × 8 / 100 = 8P/25.\nP − 3400 = 8P/25, so 25P − 85000 = 8P.\n17P = 85000.\nP = ₹5,000.",
    "exam": "MTS - 19 July 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 74,
    "question": "A sum of ₹2,400 is invested for 4 years at R% p.a. simple interest and the simple interest received is ₹1,152. Find the amount received after 3 years when the same sum is invested at (R + 8) % p.a. simple interest.",
    "options": [
      "₹3,260",
      "₹3,180",
      "₹2,880",
      "₹3,840"
    ],
    "correct": 3,
    "answer": "₹3,840",
    "solution": "P = 2400, T = 4 years, SI = 1152.\nR = 1152 × 100 / (2400 × 4) = 1152/96 = 12%.\nNew rate = 12 + 8 = 20%, new time = 3 years.\nSI = 2400 × 20 × 3 / 100 = 1,440.\nAmount = 2400 + 1440 = ₹3,840.",
    "exam": "MTS - 19 July 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 75,
    "question": "A sum of ₹2,400 gives a simple interest of ₹504 in 3 years. Find the rate of interest per annum.",
    "options": [
      "6%",
      "10%",
      "5%",
      "7%"
    ],
    "correct": 3,
    "answer": "7%",
    "solution": "SI = 504, P = 2400, T = 3 years.\nR = SI × 100 / (P × T).\nR = 50400 / 7200.\nR = 7% per annum.",
    "exam": "MTS - 20 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 76,
    "question": "The compound interest earned by Sunil on a certain sum at the end of two years at the rate of 16% p.a., when interest is compounded annually, was ₹864. What was the sum invested by Sunil?",
    "options": [
      "₹2,500",
      "₹2,750",
      "₹1,500",
      "₹2,000"
    ],
    "correct": 0,
    "answer": "₹2,500",
    "solution": "CI = P × [(1 + R/100)^T − 1], R = 16%, T = 2, CI = 864.\n(1.16)² = 1.3456, so CI = P × 0.3456.\n864 = 0.3456P.\nP = 864 × 10000 / 3456 = ₹2,500.",
    "exam": "MTS - 20 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 77,
    "question": "A certain sum of money amounts to Rs. 1008 in 2 years and to Rs.1164 in 3 1/2 years. Find the sum and rate of interest.",
    "options": [
      "800, 13%",
      "200, 15%",
      "608, 13%",
      "108, 15%"
    ],
    "correct": 0,
    "answer": "800, 13%",
    "solution": "SI for 1.5 years = 1164 − 1008 = 156.\nSI for 1 year = 156 ÷ 1.5 = 104, so SI for 2 years = 208.\nPrincipal = 1008 − 208 = Rs. 800.\nR = 208 × 100 / (800 × 2) = 13%.",
    "exam": "MTS - 20 July 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 78,
    "question": "A sum, when invested for 2 years at the rate of 10% per annum at simple interest, amounts to ₹4,800 on maturity. What is the sum invested?",
    "options": [
      "₹3,600",
      "₹4,000",
      "₹3,500",
      "₹4,200"
    ],
    "correct": 1,
    "answer": "₹4,000",
    "solution": "Maturity amount = 4800, R = 10%, T = 2 years (simple interest).\nAmount = P + P × 10 × 2 / 100 = P + 0.2P = 1.2P.\n1.2P = 4800.\nP = ₹4,000.",
    "exam": "MTS - 20 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 79,
    "question": "A sum invested at a certain rate of interest per annum, compounded annually, amounts to ₹14,400 in 2 years and to ₹25,920 in 4 years. What is the sum invested?",
    "options": [
      "₹8,200",
      "₹7,500",
      "₹8,500",
      "₹8,000"
    ],
    "correct": 3,
    "answer": "₹8,000",
    "solution": "P(1 + R/100)² = 14400 and P(1 + R/100)⁴ = 25920.\nDivide the second by the first: (1 + R/100)² = 25920/14400 = 9/5.\nSubstitute in the first: P × 9/5 = 14400.\nP = 14400 × 5/9 = ₹8,000.",
    "exam": "MTS - 21 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 80,
    "question": "What is the rate of compound interest, if the interest on ₹10,000 for 2 years is ₹609, when interest is compounded annually?",
    "options": [
      "3% per annum",
      "4% per annum",
      "2% per annum",
      "5% per annum"
    ],
    "correct": 0,
    "answer": "3% per annum",
    "solution": "P = 10000, T = 2 years, CI = 609.\nAmount = 10000 + 609 = 10609.\n(1 + R/100)² = 10609/10000, so 1 + R/100 = 103/100.\nR = 3% per annum.",
    "exam": "MTS - 21 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 81,
    "question": "The sum of the simple interest and the compound interest on ₹5,600 at the same rate of interest per annum for two years is ₹2,061.36, when in the case of compound interest, it is compounded annually. What is the rate of interest per annum?",
    "options": [
      "9%",
      "6%",
      "15%",
      "12%"
    ],
    "correct": 0,
    "answer": "9%",
    "solution": "P = 5600, T = 2 years, SI + CI = 2061.36.\nSI = 5600 × 2R/100; CI = 5600[(1 + R/100)² − 1].\nDivide by 5600: 2061.36/5600 = 4R/100 + R²/10000, i.e. R² + 400R − 3681 = 0.\n(R − 9)(R + 409) = 0, so R = 9%.\nCheck: SI = 1008, CI = 1053.36, total 2061.36.",
    "exam": "MTS - 21 July 2022 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 82,
    "question": "A sum of ₹7,000 deposited at compound interest becomes triple of itself after 4 years. How much will the amount be after 12 years?",
    "options": [
      "₹49,000",
      "₹63,000",
      "₹1,89,000",
      "₹84,000"
    ],
    "correct": 2,
    "answer": "₹1,89,000",
    "solution": "Principal = 7000; it triples to 21000 in 4 years.\nSo (1 + R/100)⁴ = 3.\nCube both sides: (1 + R/100)¹² = 3³ = 27, so in 12 years the sum becomes 27 times.\nAmount after 12 years = 27 × 7000 = ₹1,89,000.",
    "exam": "MTS - 21 July 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 83,
    "question": "A sum of money amounts to 5 times of itself in 20 years, when invested at a certain rate of simple interest per annum. What is the rate of simple interest per annum that is on offer?",
    "options": [
      "25%",
      "12.5%",
      "20%",
      "15%"
    ],
    "correct": 2,
    "answer": "20%",
    "solution": "Let the sum be P; amount after 20 years = 5P.\nSI = 5P − P = 4P.\n4P = P × R × 20 / 100.\nR = 400/20 = 20%.",
    "exam": "MTS - 21 July 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 84,
    "question": "A sum of money, when invested at the rate of 15% per annum at simple interest, amounts to ₹26,000 in 2 years. What is the simple interest that accrued during these 2 years?",
    "options": [
      "₹7,500",
      "₹6,000",
      "₹6,500",
      "₹8,800"
    ],
    "correct": 1,
    "answer": "₹6,000",
    "solution": "Amount = 26000, R = 15%, T = 2 years (simple interest).\n26000 = P + P × 15 × 2 / 100 = P + 3P/10 = 13P/10.\nP = 20000.\nSI = 26000 − 20000 = ₹6,000.",
    "exam": "MTS - 20 July 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 85,
    "question": "A person invests ₹55,000 for two years on compound interest such that the rate of interest for the first year is 8% per annum and that for the second year is 12% per annum, and the interest is compounded annually. What is the total interest earned by the person?",
    "options": [
      "₹11,645",
      "₹11,528",
      "₹12,386",
      "₹10,847"
    ],
    "correct": 1,
    "answer": "₹11,528",
    "solution": "P = 55000; rate 8% in year 1 and 12% in year 2 (compound).\nAmount = 55000 × 108/100 × 112/100.\nAmount = 59400 × 1.12 = 66,528.\nCI = 66528 − 55000 = ₹11,528.",
    "exam": "MTS - 20 July 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 86,
    "question": "Ridhaan took a loan of ₹12,000 at the rate of 8% simple interest per annum. What amount will he have to pay after 6 months, if he decides to repay the entire loan amount with interest at that time?",
    "options": [
      "12,580",
      "12,480",
      "14,690",
      "13,720"
    ],
    "correct": 1,
    "answer": "12,480",
    "solution": "P = 12000, R = 8%, T = 6 months = 1/2 year.\nSI = 12000 × 8 × 1/2 / 100 = 480.\nAmount to be repaid = 12000 + 480 = 12,480.",
    "exam": "MTS - 25 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 87,
    "question": "What is the difference between the maturity values, if Rs. 12,500 is invested for 2 years at 20% per annum simple interest and compound interest?",
    "options": [
      "Rs. 750",
      "Rs. 650",
      "Rs. 550",
      "Rs. 500"
    ],
    "correct": 3,
    "answer": "Rs. 500",
    "solution": "P = 12500, R = 20%, T = 2 years.\nFor 2 years, CI − SI = P × R² / 100².\nDifference = 12500 × 20 × 20 / 10000.\nDifference = Rs. 500.",
    "exam": "NTPC - 31 March 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 88,
    "question": "A certain sum when invested at 5% interest compounded annully for 3 years yields an interest of Rs. 2,522. Find the Principal?",
    "options": [
      "Rs. 12,522",
      "Rs. 15,200",
      "Rs. 16,000",
      "Rs. 17,200"
    ],
    "correct": 2,
    "answer": "Rs. 16,000",
    "solution": "CI = 2522, r = 5%, t = 3 years.\nCI = P[(1 + 5/100)³ − 1] = P[9261/8000 − 1] = 1261P/8000.\n2522 = 1261P/8000.\nP = 2 × 8000 = Rs. 16,000.",
    "exam": "NTPC - 29 March 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 89,
    "question": "A sum borrowed at 6% p.a. earns an interest which is 1/3rd of its principal in x years. Find x.",
    "options": [
      "50/9",
      "38/9",
      "45/7",
      "23/4"
    ],
    "correct": 0,
    "answer": "50/9",
    "solution": "R = 6%, SI = P/3, time = x years.\nP/3 = P × 6 × x / 100.\n1/3 = 6x/100, so x = 100/18.\nx = 50/9 years.",
    "exam": "NTPC - 3 April 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 90,
    "question": "R borrowed Rs 1,200 at 13% per annum simple interest. What amount will R pay to clear the debt after 5 years?",
    "options": [
      "Rs. 1,860",
      "Rs. 1,880",
      "Rs. 1,980",
      "Rs. 2,000"
    ],
    "correct": 2,
    "answer": "Rs. 1,980",
    "solution": "P = 1200, R = 13%, T = 5 years.\nSI = 1200 × 13 × 5 / 100 = 12 × 65 = 780.\nAmount = 1200 + 780 = Rs. 1,980.",
    "exam": "NTPC - 30 March 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 91,
    "question": "What is the ratio of simple interest earned on certain amount at the rate of 12% for 6 years and that for 12 years?",
    "options": [
      "1 : 2",
      "2 : 3",
      "3 : 4",
      "4 : 5"
    ],
    "correct": 0,
    "answer": "1 : 2",
    "solution": "For the same principal and rate, SI is proportional to time.\nTime goes from 6 years to 12 years, i.e. it doubles.\nSo SI doubles.\nRatio of SI for 6 years to 12 years = 1 : 2.",
    "exam": "NTPC - 30 March 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 92,
    "question": "What will be the maturity value, if Rs. 13,500 is deposited at a simple interest of 12.5% for two years?",
    "options": [
      "Rs. 15,187.50",
      "Rs. 16,875.00",
      "Rs. 16,875.50",
      "Rs. 16,785.00"
    ],
    "correct": 1,
    "answer": "Rs. 16,875.00",
    "solution": "P = 13500, R = 12.5%, T = 2 years.\nSI = 13500 × 12.5 × 2 / 100 = 3375.\nMaturity value = 13500 + 3375 = Rs. 16,875.00.",
    "exam": "NTPC - 31 March 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 93,
    "question": "Find the interest on Rs.25000 at 12% p.a. compounded anually for 3 years.",
    "options": [
      "9,000",
      "9,833.40",
      "10,123.20",
      "10,678.90"
    ],
    "correct": 2,
    "answer": "10,123.20",
    "solution": "P = 25000, R = 12% compounded annually, T = 3 years.\nEffective rate for 2 years = 12 + 12 + (12 × 12)/100 = 25.44%.\nEffective rate for 3 years = 25.44 + 12 + (25.44 × 12)/100 = 40.4928%.\nCI = 25000 × 40.4928/100 = 10,123.20.",
    "exam": "NTPC - 3 April 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 94,
    "question": "Find the simple interest on Rs. 50 for 6 months at the rate of 10 paise per rupee per month.",
    "options": [
      "Rs. 35",
      "Rs. 40",
      "Rs. 25",
      "Rs. 30"
    ],
    "correct": 3,
    "answer": "Rs. 30",
    "solution": "Interest on Re 1 is 10 paise per month.\nRs 50 is 50 times Re 1, so monthly interest = 50 × 10 paise = 500 paise = Rs 5.\nFor 6 months: 6 × 5 = Rs 30.",
    "exam": "NTPC - 18 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 95,
    "question": "Rs. 10,000 is being compounded at 20% per annum. Calculate the amount after 2 years if the rate of interest is charged half-yearly.",
    "options": [
      "14600",
      "12500",
      "14642",
      "14641"
    ],
    "correct": 3,
    "answer": "14641",
    "solution": "P = 10000, r = 20% per annum compounded half-yearly, t = 2 years.\nRate per half-year = 10%, number of periods = 4.\nA = 10000 × (11/10)⁴ = 10000 × 14641/10000.\nA = 14641.",
    "exam": "NTPC - 16 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 96,
    "question": "The simple interest at y% for 'y' years will be Rs. y on a sum. Find the principal amount.",
    "options": [
      "100 ÷ y",
      "100 × y",
      "100y²",
      "100 ÷ y²"
    ],
    "correct": 0,
    "answer": "100 ÷ y",
    "solution": "Rate = y% and time = y years, SI = y.\nSI = P × y × y / 100 = y.\nPy = 100.\nP = 100 ÷ y.",
    "exam": "NTPC - 16 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 97,
    "question": "Find the approximate simple interest on Rs.2000 from March 9, 2010 to May 21, 2010 at 8.25% per annum.",
    "options": [
      "Rs. 43",
      "Rs. 37",
      "Rs. 33",
      "Rs. 40"
    ],
    "correct": 2,
    "answer": "Rs. 33",
    "solution": "P = 2000, R = 8.25% p.a.\nDays from 9 March to 21 May = 22 + 30 + 21 = 73 days = 73/365 = 1/5 year.\nInterest = 2000 × 8.25 × (1/5) / 100 = 4 × 8.25.\nInterest = Rs 33.",
    "exam": "NTPC - 12 April 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 98,
    "question": "Find the total Simple Interest on Rs.500 at 7% per annum on Rs.700 at 10% per annum and on Rs.1000 at 4% per annum for 3 years.",
    "options": [
      "435",
      "500",
      "700",
      "1000"
    ],
    "correct": 0,
    "answer": "435",
    "solution": "Time = 3 years for each sum.\nSI on 500 at 7% = 5 × 7 × 3 = 105.\nSI on 700 at 10% = 7 × 10 × 3 = 210.\nSI on 1000 at 4% = 10 × 4 × 3 = 120.\nTotal SI = 105 + 210 + 120 = Rs 435.",
    "exam": "NTPC - 12 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 99,
    "question": "Ms. Kavitha borrowed Rs.950 at 6% per annum simple interest. What amount will she pay to clear her debt after 4 years?",
    "options": [
      "282",
      "1187",
      "1178",
      "228"
    ],
    "correct": 2,
    "answer": "1178",
    "solution": "P = 950, R = 6%, T = 4 years.\nSI = 950 × 6 × 4 / 100 = 9.5 × 24 = 228.\nAmount = 950 + 228 = Rs 1178.",
    "exam": "NTPC - 11 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 100,
    "question": "A man purchased a cycle for Rs. 3,000/- and agreed to pay 12% on the amount as instead. He repaid principal and interest in 12 equal monthly installments. Find the amount of each installment.",
    "options": [
      "Rs. 260",
      "Rs. 240",
      "Rs. 280",
      "Rs. 300"
    ],
    "correct": 2,
    "answer": "Rs. 280",
    "solution": "Price of cycle P = 3000, interest 12%, 12 installments.\nInterest = 3000 × 12/100 = 360.\nTotal amount = 3000 + 360 = 3360.\nEach installment = 3360 ÷ 12 = Rs 280.",
    "exam": "NTPC - 9 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 101,
    "question": "Kiran lent ₹4,000 to two persons such that one part of it at the rate of 8% per annum and the remaining part at the rate of 10% per annum. He got an annual simple interest of ₹352. Then the sum lent at 10% is:",
    "options": [
      "₹2,400",
      "₹1,800",
      "₹1,600",
      "₹2,200"
    ],
    "correct": 2,
    "answer": "₹1,600",
    "solution": "Let x be lent at 10%, so 4000 − x at 8%\n0.10x + 0.08(4000 − x) = 352\n0.02x = 352 − 320 = 32\nx = ₹1,600",
    "exam": "CGL - 10 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 102,
    "question": "What annual instalment will discharge a debt of ₹26,160 due in 4 years at 6% simple interest p.a.?",
    "options": [
      "₹5,800",
      "₹5,500",
      "₹4,500",
      "₹6,000"
    ],
    "correct": 3,
    "answer": "₹6,000",
    "solution": "Instalments earn interest for 3, 2, 1 and 0 years\nTotal = 4x + x × 6% × (3 + 2 + 1) = 4.36x\n4.36x = 26160, so x = ₹6,000",
    "exam": "CGL - 10 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 103,
    "question": "Simple interest on a certain sum is one-fifth of the sum and the interest rate per cent per annum is 5 times the number of years. If the rate of interest increases by 3%, then how much will the simple interest (in ₹) be on ₹5,600 for 6 years?",
    "options": [
      "4268",
      "4668",
      "4168",
      "4368"
    ],
    "correct": 3,
    "answer": "4368",
    "solution": "R = 5T and P × R × T/100 = P/5\n5T² = 20, so T = 2 and R = 10%\nNew rate = 13%\nSI = 5600 × 13 × 6 ÷ 100 = 4368",
    "exam": "CGL - 10 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 104,
    "question": "The interest accrued on a sum of ₹16,000 lent at a simple interest rate of 14% p.a. for the time in those many years, which gives a simple interest of three-fifths of a certain sum at 10% p.a., is:",
    "options": [
      "₹13,440",
      "₹15,360",
      "₹14,280",
      "₹12,970"
    ],
    "correct": 0,
    "answer": "₹13,440",
    "solution": "SI = 3/5 of P at 10%: P × 10 × T/100 = 3P/5, so T = 6 years\nInterest = 16000 × 14 × 6 ÷ 100 = ₹13,440",
    "exam": "CGL - 11 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 105,
    "question": "S borrowed some amount from R and promised to pay him 8% interest. Then S invested the borrowed amount in a scheme, upon which he earned a profit of 5% after paying R, the principal amount with interest. How much percentage R would have gained, if he would have invested in the scheme directly?",
    "options": [
      "14%",
      "13%",
      "14.4%",
      "13.4%"
    ],
    "correct": 1,
    "answer": "13%",
    "solution": "Read the 5% profit as 5% of the borrowed amount\nThe scheme paid R's 8% plus S's 5%\nSo the scheme returns 8% + 5% = 13%",
    "exam": "CGL - 11 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 106,
    "question": "How many years will it take for ₹8,400 to amount to ₹11,928 at a simple interest rate of 7% per annum?",
    "options": [
      "6",
      "2",
      "8",
      "5"
    ],
    "correct": 0,
    "answer": "6",
    "solution": "SI = 11928 − 8400 = 3528\nSI per year = 8400 × 7% = 588\nYears = 3528 ÷ 588 = 6",
    "exam": "CGL - 11 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 107,
    "question": "Sohan borrows a sum of ₹1,41,545 at the rate of 11% per annum simple interest. At the end of the first year, he repays ₹25,490 towards return of principal amount borrowed. If Sohan clears all pending dues at the end of the second year, including interest payment that accrued during the first year, how much does he pay (in ₹) at the end of the second year?",
    "options": [
      "1,37,407",
      "1,36,453",
      "1,44,391",
      "1,41,222"
    ],
    "correct": 2,
    "answer": "1,44,391",
    "solution": "Year 1 interest = 11% of 141545 = 15569.95\nPrincipal left = 141545 − 25490 = 116055\nYear 2 interest = 11% of 116055 = 12766.05\nPayment = 116055 + 15569.95 + 12766.05 = ₹1,44,391",
    "exam": "CGL - 11 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 108,
    "question": "A certain sum of money becomes seven times itself when invested at a certain rate of simple interest, in 14 years. How much time (in years, rounded off to 2 decimal places) will it take to become 18 times itself at the same rate?",
    "options": [
      "35.5",
      "27.33",
      "42.78",
      "39.67"
    ],
    "correct": 3,
    "answer": "39.67",
    "solution": "Interest = 6P in 14 years\nTo become 18 times, interest = 17P\nTime = 17 × 14 ÷ 6 = 39.67 years",
    "exam": "CGL - 12 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 109,
    "question": "A person borrowed some money on simple interest. After 4 years, he returned 9/5 of the money to lender. What was the rate of interest?",
    "options": [
      "19% p.a.",
      "18% p.a.",
      "17% p.a.",
      "20% p.a."
    ],
    "correct": 3,
    "answer": "20% p.a.",
    "solution": "Interest = 9/5 − 1 = 4/5 of principal in 4 years\nRate = (4/5 × 100) ÷ 4 = 20% p.a.",
    "exam": "CGL - 12 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 110,
    "question": "How much simple interest will ₹6,700 earn in 13 months at a 12% interest rate per annum?",
    "options": [
      "₹871",
      "₹889",
      "₹821",
      "₹813"
    ],
    "correct": 0,
    "answer": "₹871",
    "solution": "SI = 6700 × 12 × (13/12) ÷ 100\n= 6700 × 13 ÷ 100 = ₹871",
    "exam": "CGL - 12 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 111,
    "question": "Pranav borrows a sum of ₹6,23,305 at the rate of 10% per annum simple interest. At the end of the first year, he repays ₹16,390 towards return of principal amount borrowed. If Pranav clears all pending dues at the end of the second year, including interest payment that accrued during the first year, how much does he pay (in ₹) at the end of the second year?",
    "options": [
      "7,25,903",
      "7,29,937",
      "7,29,025",
      "7,38,700"
    ],
    "correct": 1,
    "answer": "7,29,937",
    "solution": "Year 1 interest = 10% of 623305 = 62330.5\nPrincipal left = 623305 − 16390 = 606915\nYear 2 interest = 60691.5\nPayment = 606915 + 62330.5 + 60691.5 = ₹7,29,937",
    "exam": "CGL - 13 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 112,
    "question": "A trader owes a merchant ₹9,810 due in 1 year, but the trader wants to settle the account after 6 months. If the rate of simple interest is 9% per annum, how much cash (in ₹) should he pay?",
    "options": [
      "9,550",
      "9,405",
      "9,450",
      "9,540"
    ],
    "correct": 1,
    "answer": "9,405",
    "solution": "Intended reading: ₹9,810 is the amount after 1 year at 9% SI.\nPrincipal = 9810 ÷ 1.09 = ₹9,000\nSettling after 6 months: interest = 9000 × 9 × 1/2 ÷ 100 = ₹405\nCash to pay = 9000 + 405 = ₹9,405",
    "exam": "CGL - 13 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 113,
    "question": "A sum of ₹10,000 is taken as a loan by Rajesh at a rate of 15% p.a. simple interest for 2 years. But Rajesh could not repay it at the agreed time and asked for an extension of two more years. So, the lender included the interest amount for the period as principal for the next two years at the same rate of interest. The total amount paid by Rajesh at the end of 4 years is:",
    "options": [
      "₹16,900",
      "₹17,650",
      "₹15,630",
      "₹18,590"
    ],
    "correct": 0,
    "answer": "₹16,900",
    "solution": "Interest for first 2 years = 10000 × 15 × 2/100 = ₹3,000\nNew principal = ₹13,000\nInterest for next 2 years = 13000 × 15 × 2/100 = ₹3,900\nAmount = 13000 + 3900 = ₹16,900",
    "exam": "CGL - 13 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 114,
    "question": "If the simple interest on ₹7,200 in 3 years at the rate of 16% per annum equals the simple interest on ₹9,600 at the rate of x% per annum in 4 years, the value of x is equal to:",
    "options": [
      "9",
      "10",
      "11",
      "8"
    ],
    "correct": 0,
    "answer": "9",
    "solution": "7200 × 16 × 3 = 9600 × x × 4\n345600 = 38400x\nx = 9",
    "exam": "CGL - 17 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 115,
    "question": "What is the rate of interest per annum for simple interest at which ₹1,040 amounts to ₹1,230 in 1 1/2 years?",
    "options": [
      "11 7/39%",
      "13 7/39%",
      "12 7/39%",
      "10 7/39%"
    ],
    "correct": 2,
    "answer": "12 7/39%",
    "solution": "SI = 1230 − 1040 = ₹190\nR = 190 × 100/(1040 × 3/2) = 19000/1560\n= 475/39 = 12 7/39%",
    "exam": "CGL - 17 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 116,
    "question": "In how many years will ₹7,200 amount to ₹8,928 at a simple interest rate of 8% per annum?",
    "options": [
      "Five",
      "Three",
      "Four",
      "Two"
    ],
    "correct": 1,
    "answer": "Three",
    "solution": "SI = 8928 − 7200 = ₹1,728\nOne year's interest = 8% of 7200 = ₹576\nTime = 1728 ÷ 576 = 3 years",
    "exam": "CGL - 17 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 117,
    "question": "A certain sum of money is given at a certain rate of simple interest for 6 years. Had it been given at 7% higher rate, it would have fetched ₹1,512 more. Find the sum (in ₹).",
    "options": [
      "3,600",
      "3,100",
      "3,200",
      "4,200"
    ],
    "correct": 0,
    "answer": "3,600",
    "solution": "Extra interest = P × 7 × 6/100 = 1512\n42P/100 = 1512\nP = ₹3,600",
    "exam": "CGL - 18 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 118,
    "question": "A total of ₹2,00,000 is divided into two parts for investing in different banks on simple interest. One yields 4% p.a. while the other yields 6% p.a. If the total interest at the end of one year is equivalent to 4.7% p.a. on the whole amount, the amount (in ₹) invested in each bank is ________, respectively.",
    "options": [
      "1,30,000 and 70,000",
      "1,20,000 and 80,000",
      "1,45,000 and 55,000",
      "1,60,000 and 40,000"
    ],
    "correct": 0,
    "answer": "1,30,000 and 70,000",
    "solution": "By alligation of 4% and 6% around 4.7%: (6 − 4.7) : (4.7 − 4) = 1.3 : 0.7 = 13 : 7\nAt 4%: 2,00,000 × 13/20 = 1,30,000\nAt 6%: 70,000",
    "exam": "CGL - 18 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 119,
    "question": "Aman borrows a sum of ₹192208 at the rate of 15% per annum simple interest. At the end of the first year, he repays ₹20196 towards return of principal amount borrowed. If Aman clears all pending dues at the end of the second year, including interest payment that accrued during the first year, how much does he pay (in ₹) at the end of the second year?",
    "options": [
      "221777",
      "221757",
      "230028",
      "226645"
    ],
    "correct": 3,
    "answer": "226645",
    "solution": "Year 1 interest = 15% of 192208 = 28831.2\nPrincipal after repayment = 192208 − 20196 = 172012\nYear 2 interest = 15% of 172012 = 25801.8\nPayment = 172012 + 28831.2 + 25801.8 = ₹226645",
    "exam": "CGL - 18 Sep 2024 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 120,
    "question": "Aman invested a sum of money in scheme A at the rate of 8% p.a. for a period of 5 years on simple interest. He invested four times of the sum of scheme A in scheme B at the rate of 5% p.a. for 7 years on simple interest. He received a total interest amount of ₹1,620. How much (in ₹) did he invest in scheme B?",
    "options": [
      "900",
      "3,200",
      "2,400",
      "3,600"
    ],
    "correct": 3,
    "answer": "3,600",
    "solution": "Scheme A interest = P × 8 × 5/100 = 0.4P\nScheme B interest = 4P × 5 × 7/100 = 1.4P\n1.8P = 1620, so P = 900\nScheme B = 4 × 900 = ₹3,600",
    "exam": "CGL - 19 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 121,
    "question": "A sum of ₹1,456, when invested for ten years, amounts to ₹2,366 on maturity. Find the rate of simple interest per annum that was to be paid on the sum invested.",
    "options": [
      "5.75%",
      "6.25%",
      "6.15%",
      "6.5%"
    ],
    "correct": 1,
    "answer": "6.25%",
    "solution": "SI = 2366 − 1456 = ₹910\nRate = 910 × 100/(1456 × 10)\n= 91000/14560 = 6.25%",
    "exam": "CGL - 19 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 122,
    "question": "Pranav borrows a sum of ₹598397 at the rate of 20% per annum simple interest. At the end of the first year, he repays ₹24284 towards return of principal amount borrowed. If Pranav clears all pending dues at the end of the second year, including interest payment that accrued during the first year, how much does he pay (in ₹) at the end of the second year?",
    "options": [
      "808615",
      "812514",
      "817567",
      "818513"
    ],
    "correct": 0,
    "answer": "808615",
    "solution": "Year 1 interest = 20% of 598397 = 119679.4\nPrincipal left = 598397 − 24284 = 574113\nYear 2 interest = 20% of 574113 = 114822.6\nPayment = 574113 + 119679.4 + 114822.6 = ₹808615",
    "exam": "CGL - 19 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 123,
    "question": "The difference between the simple interests on the principal of ₹500 at an interest rate of 5% per annum for 3 years and 4% per annum for 4 years is:",
    "options": [
      "₹15",
      "₹5",
      "₹7.5",
      "₹10"
    ],
    "correct": 1,
    "answer": "₹5",
    "solution": "SI at 5% for 3 years = 500 × 15/100 = ₹75\nSI at 4% for 4 years = 500 × 16/100 = ₹80\nDifference = ₹5",
    "exam": "CGL - 23 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 124,
    "question": "The simple interest on a sum for 8 years is three-fifth of the sum. The rate of interest per annum is:",
    "options": [
      "9%",
      "7 1/2%",
      "6%",
      "5 1/2%"
    ],
    "correct": 1,
    "answer": "7 1/2%",
    "solution": "SI = 3P/5 = P × R × 8/100\n8R = 60 → R = 7.5% = 7 1/2%",
    "exam": "CGL - 23 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 125,
    "question": "In how much time (in years, rounded off to 2 decimal places) will ₹10,800 amount to ₹24,800 if invested at simple interest at the rate of 15.5% per annum?",
    "options": [
      "7.72",
      "9.54",
      "6.89",
      "8.36"
    ],
    "correct": 3,
    "answer": "8.36",
    "solution": "SI = 24800 − 10800 = 14000\nSI per year = 15.5% of 10800 = 1674\nTime = 14000 ÷ 1674 ≈ 8.36 years",
    "exam": "CGL - 24 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 126,
    "question": "A cell phone is available for Rs.600 or for Rs.300 cash down payment together with Rs.360 to be paid after two months. Find the rate of interest charged under this scheme.",
    "options": [
      "60%",
      "20%",
      "120%",
      "50%"
    ],
    "correct": 2,
    "answer": "120%",
    "solution": "Amount owed after down payment = 600 − 300 = 300\nInterest = 360 − 300 = 60 for 2 months\nRate = 60 ÷ 300 × 12/2 × 100 = 120% per annum",
    "exam": "CGL - 24 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 127,
    "question": "Ramu lent ₹3,000 to Raju and a certain sum to Ravi at the same time and at the same rate of simple interest of 8% per annum. After 5 years, he received a sum of ₹1,600 from Raju and Ravi together as interest. Find the sum lent to Ravi.",
    "options": [
      "₹1,000",
      "₹1,250",
      "₹1,200",
      "₹1,500"
    ],
    "correct": 0,
    "answer": "₹1,000",
    "solution": "Raju's interest = 3000 × 8 × 5 ÷ 100 = 1200\nRavi's interest = 1600 − 1200 = 400\nP × 40% = 400 → P = ₹1,000",
    "exam": "CGL - 24 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 128,
    "question": "The simple interest on a sum for 6 years is three-fifth of the sum. The rate of interest per annum is:",
    "options": [
      "3%",
      "7%",
      "10%",
      "5%"
    ],
    "correct": 2,
    "answer": "10%",
    "solution": "SI = 3P/5 = P × R × 6 ÷ 100\nR = 60 ÷ 6 = 10%",
    "exam": "CGL - 25 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 129,
    "question": "Naman borrows a sum of ₹3,48,020 at the rate of 8% per annum simple interest. At the end of the first year, he repays ₹15,090 towards return of principal amount borrowed. If Naman clears all pending dues at the end of the second year, including interest payment that accrued during the first year, how much does he pay (in ₹) at the end of the second year?",
    "options": [
      "3,92,733",
      "3,79,386",
      "3,88,931",
      "3,87,406"
    ],
    "correct": 3,
    "answer": "3,87,406",
    "solution": "Year 1 interest = 8% of 348020 = 27841.6\nPrincipal left = 348020 − 15090 = 332930\nYear 2 interest = 8% of 332930 = 26634.4\nPayment = 332930 + 26634.4 + 27841.6 = ₹3,87,406",
    "exam": "CGL - 25 Sep 2024 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 130,
    "question": "Pranav borrows a sum of ₹335180 at the rate of 13% per annum simple interest. At the end of the first year, he repays ₹23060 towards return of principal amount borrowed. If Pranav clears all pending dues at the end of the second year, including interest payment that accrued during the first year, how much does he pay (in ₹) at the end of the second year?",
    "options": [
      "396269",
      "398876",
      "393949",
      "388076"
    ],
    "correct": 0,
    "answer": "396269",
    "solution": "Year 1 interest = 13% of 335180 = 43573.4\nPrincipal left = 335180 − 23060 = 312120\nYear 2 interest = 13% of 312120 = 40575.6\nPayment = 312120 + 40575.6 + 43573.4 = 396269",
    "exam": "CGL - 25 Sep 2024 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 131,
    "question": "If ₹1,875 becomes ₹2,625 in 4 years, what will ₹24,000 become at the end of 9 years at the same rate of interest, under simple interest?",
    "options": [
      "₹43,200",
      "₹21,600",
      "₹45,600",
      "₹34,800"
    ],
    "correct": 2,
    "answer": "₹45,600",
    "solution": "SI = 2625 − 1875 = 750 in 4 years\nRate = 750 × 100 ÷ (1875 × 4) = 10% p.a.\nSI on 24,000 for 9 years = 24000 × 90% = 21,600\nAmount = 24,000 + 21,600 = ₹45,600",
    "exam": "CGL - 26 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 132,
    "question": "What principal would amount to ₹21,420 in 2 years at the rate of 9.5% p.a. simple interest?",
    "options": [
      "₹16,000",
      "₹12,000",
      "₹11,273",
      "₹18,000"
    ],
    "correct": 3,
    "answer": "₹18,000",
    "solution": "Total interest for 2 years = 19%\nAmount = 1.19 × P = 21,420\nP = 21,420 ÷ 1.19 = ₹18,000",
    "exam": "CGL - 26 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 133,
    "question": "In how much time will ₹5,000 at 4% per annum simple interest produce the same interest as ₹8,000 in 2 1/2 years at 8% per annum simple interest?",
    "options": [
      "2 years",
      "8 years",
      "5 years",
      "4 years"
    ],
    "correct": 1,
    "answer": "8 years",
    "solution": "Interest on 8,000 = 8000 × 8 × 2.5 ÷ 100 = ₹1,600\nInterest on 5,000 per year = ₹200\nTime = 1600 ÷ 200 = 8 years",
    "exam": "CGL - 26 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 134,
    "question": "Mohan borrows a sum of ₹4,22,092 at the rate of 20% per annum simple interest. At the end of the first year, he repays ₹21,679 towards return of principal amount borrowed. If Mohan clears all pending dues at the end of the second year, including interest payment that accrued during the first year, how much does he pay (in ₹) at the end of the second year?",
    "options": [
      "561347",
      "564914",
      "558380",
      "556367"
    ],
    "correct": 1,
    "answer": "564914",
    "solution": "Year 1 interest = 20% of 4,22,092 = 84,418.4\nPrincipal left = 4,22,092 − 21,679 = 4,00,413\nYear 2 interest = 20% of 4,00,413 = 80,082.6\nPayment = 4,00,413 + 84,418.4 + 80,082.6 = ₹5,64,914",
    "exam": "CGL - 9 Sep 2024 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 135,
    "question": "If a sum of ₹5,000 is taken at a simple rate of interest of 15% per annum for 3 years and another sum of ₹8,000 is taken at a simple interest of 12% per annum for 4 years, the positive difference of the interests paid is:",
    "options": [
      "₹1,286",
      "₹1,378",
      "₹1,643",
      "₹1,590"
    ],
    "correct": 3,
    "answer": "₹1,590",
    "solution": "First interest = 5000 × 15 × 3 ÷ 100 = 2,250\nSecond interest = 8000 × 12 × 4 ÷ 100 = 3,840\nDifference = ₹1,590",
    "exam": "CGL - 9 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 136,
    "question": "Ramesh has ₹18,000. He deposited ₹7,000 in a bank at the rate of 5% per annum and ₹6,000 in another bank at the rate of 6% per annum simple interest. If he received ₹1,160 as simple interest at the end of one year, then the rate of interest per annum on the rest of the capital is equal to:",
    "options": [
      "10%",
      "9%",
      "8%",
      "11%"
    ],
    "correct": 1,
    "answer": "9%",
    "solution": "Interest from first two = 350 + 360 = 710\nRest of capital = 18,000 − 13,000 = 5,000 earns 1160 − 710 = 450\nRate = 450 ÷ 5000 × 100 = 9%",
    "exam": "CGL - 9 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 137,
    "question": "Find the simple interest (in ₹) on ₹2000 at 6.5% per annum rate of interest for the period from 14 February 2023 to 28 April 2023",
    "options": [
      "27",
      "25",
      "26",
      "24"
    ],
    "correct": 2,
    "answer": "26",
    "solution": "Days: Feb 14 (after the 14th) + Mar 31 + Apr 28 = 73 days = 73/365 = 1/5 year\nSI = 2000 × 6.5 × 1/5 ÷ 100 = ₹26",
    "exam": "CGL Tier II - 18 Jan 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 138,
    "question": "Find the simple interest (in ₹) on ₹2000 at 6.5% per annum rate of interest for the period from 13 February 2023 to 27 April 2023",
    "options": [
      "24",
      "25",
      "26",
      "27"
    ],
    "correct": 2,
    "answer": "26",
    "solution": "Days: Feb (after the 13th) 15 + Mar 31 + Apr 27 = 73 days = 1/5 year\nSI = 2000 × 6.5 × 1/5 ÷ 100 = ₹26",
    "exam": "CGL Tier II - 20 Jan 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 139,
    "question": "A simple interest of ₹1,093.50 is received on a sum of ₹2,430 in 3 years. What is the annual rate of interest?",
    "options": [
      "15%",
      "10%",
      "25%",
      "20%"
    ],
    "correct": 0,
    "answer": "15%",
    "solution": "R = SI × 100 ÷ (P × T)\n= 109350 ÷ (2430 × 3) = 109350 ÷ 7290 = 15%",
    "exam": "CHSL - 10 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 140,
    "question": "A certain sum is lent at simple interest. If the sum amounts to ₹24,000 in 2 years and ₹32,000 in 4 years, what is the annual rate of interest?",
    "options": [
      "30%",
      "20%",
      "16%",
      "25%"
    ],
    "correct": 3,
    "answer": "25%",
    "solution": "Interest for 2 years = 32000 − 24000 = 8000, so ₹4000 per year\nPrincipal = 24000 − 8000 = ₹16000\nRate = 4000 ÷ 16000 × 100 = 25%",
    "exam": "CHSL - 10 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 141,
    "question": "A certain sum amounts to ₹1,860 in 2 years and to ₹2,130 in 3 1/2 years at simple interest. Find the sum (principal) and the rate of interest respectively.",
    "options": [
      "₹1,200, 12%",
      "₹1,500, 15%",
      "₹1,200, 10%",
      "₹1,500, 12%"
    ],
    "correct": 3,
    "answer": "₹1,500, 12%",
    "solution": "Interest for 1.5 years = 2130 − 1860 = ₹270, so ₹180 per year.\nPrincipal = 1860 − 2 × 180 = ₹1,500\nRate = 180/1500 × 100 = 12%",
    "exam": "CHSL - 10 Jul 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 142,
    "question": "Ramu invested a sum at 8% per annum simple interest and it amounted to ₹820 in 8 years. If the same sum is invested at 20% per annum simple interest for 10 years, find the amount.",
    "options": [
      "₹1,200",
      "₹1,000",
      "₹1,500",
      "₹1,320"
    ],
    "correct": 2,
    "answer": "₹1,500",
    "solution": "P(1 + 0.08 × 8) = 820 → 1.64P = 820 → P = ₹500\nAt 20% for 10 years, interest = 500 × 2 = ₹1000\nAmount = 500 + 1000 = ₹1,500",
    "exam": "CHSL - 10 Jul 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 143,
    "question": "A laptop charger is sold for Rs.2,540 cash or for Rs.1,340 cash and a payment of Rs.1,205 after one month. Find the rate of interest charged in the instalment scheme.",
    "options": [
      "20% per annum",
      "15% per annum",
      "10% per annum",
      "5% per annum"
    ],
    "correct": 3,
    "answer": "5% per annum",
    "solution": "Balance due = 2540 − 1340 = Rs.1,200\nInterest for 1 month = 1205 − 1200 = Rs.5\nRate = 5 × 12/1200 × 100 = 5% per annum",
    "exam": "CHSL - 11 Jul 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 144,
    "question": "A sum of ₹5,000 was lent to two people, one at 16% and the other at 24% simple interest per annum. If the simple interest after one year is ₹960, what is the amount lent at the higher rate?",
    "options": [
      "₹2,000",
      "₹2,500",
      "₹3,000",
      "₹1,500"
    ],
    "correct": 0,
    "answer": "₹2,000",
    "solution": "Let x be lent at 24%; 5000 − x at 16%.\n0.24x + 0.16(5000 − x) = 960 → 800 + 0.08x = 960\nx = ₹2,000",
    "exam": "CHSL - 11 Jul 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 145,
    "question": "In how many years will a sum of ₹4,250 earn a simple interest of ₹510 at 6% per annum?",
    "options": [
      "2 years",
      "3 1/2 years",
      "3 years",
      "2 1/2 years"
    ],
    "correct": 0,
    "answer": "2 years",
    "solution": "Interest per year = 6% of 4250 = ₹255\nTime = 510 ÷ 255 = 2 years",
    "exam": "CHSL - 11 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 146,
    "question": "What will be the simple interest on ₹5,000 for 14 months at 12% per annum?",
    "options": [
      "₹800",
      "₹500",
      "₹700",
      "₹600"
    ],
    "correct": 2,
    "answer": "₹700",
    "solution": "Time = 14/12 years\nSI = 5000 × 12 × 14/(100 × 12)\n= ₹700",
    "exam": "CHSL - 11 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 147,
    "question": "A bank charges simple interest on ₹K for n² years at the rate of r^(1/2)%. Another bank charges simple interest on ₹L for n³ years at the rate of r^(3/2)% and gives the same interest. What is the ratio of K to L?",
    "options": [
      "rn : 1",
      "1/r : 1/n",
      "r^(1/2) : n^(1/2)",
      "r² : n²"
    ],
    "correct": 0,
    "answer": "rn : 1",
    "solution": "K × r^(1/2) × n²/100 = L × r^(3/2) × n³/100\nK/L = r^(3/2) n³/(r^(1/2) n²) = rn\nK : L = rn : 1",
    "exam": "CHSL - 2 Jul 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 148,
    "question": "The simple interest on a sum for 1 1/2 years at 10% per annum is ₹30 more than the simple interest on the same sum for 1 year at 12% per annum. Find the sum (principal).",
    "options": [
      "₹1,000",
      "₹1,200",
      "₹1,250",
      "₹1,050"
    ],
    "correct": 0,
    "answer": "₹1,000",
    "solution": "SI at 10% for 1.5 years = 15% of P\nSI at 12% for 1 year = 12% of P\n3% of P = 30, so P = ₹1,000",
    "exam": "CHSL - 2 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 149,
    "question": "Find the amount of debt that will be paid off in 5 equal instalments of ₹200 each, if the debt is due in 5 years at 5% per annum simple interest.",
    "options": [
      "₹1,400",
      "₹1,200",
      "₹1,100",
      "₹1,255"
    ],
    "correct": 2,
    "answer": "₹1,100",
    "solution": "The amount due at the end of 5 years equals the instalments plus the interest each earns till then\nInstalments paid at the end of years 1 to 4 earn interest for 4, 3, 2 and 1 years\nInterest = 200 × 5/100 × (4 + 3 + 2 + 1) = 100\nDebt due = 5 × 200 + 100 = ₹1,100",
    "exam": "CHSL - 2 Jul 2024 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 150,
    "question": "What is the present value of a sum of ₹2,400 due in 4 years at 5% per annum simple interest?",
    "options": [
      "₹2,000",
      "₹2,456",
      "₹2,240",
      "₹2,200"
    ],
    "correct": 0,
    "answer": "₹2,000",
    "solution": "Interest for 4 years at 5% = 20% of present value\nPV × 1.2 = 2400\nPV = ₹2,000",
    "exam": "CHSL - 3 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 151,
    "question": "A person invests ₹5,000 for 5 years at simple interest such that the rate of interest is 10% per annum for the first 2 years and 12% per annum for the next 3 years. How much interest (in ₹) will he earn at the end of 5 years?",
    "options": [
      "2800",
      "3180",
      "2450",
      "3000"
    ],
    "correct": 0,
    "answer": "2800",
    "solution": "First 2 years: 5000 × 10% × 2 = 1000\nNext 3 years: 5000 × 12% × 3 = 1800\nTotal interest = ₹2800",
    "exam": "CHSL - 3 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 152,
    "question": "At simple interest, a sum of ₹50,000 becomes ₹72,000 in 4 years. Find the annual rate of interest.",
    "options": [
      "10%",
      "11%",
      "9%",
      "12%"
    ],
    "correct": 1,
    "answer": "11%",
    "solution": "Interest = 72000 − 50000 = 22000\nRate = 22000 × 100 ÷ (50000 × 4) = 11%",
    "exam": "CHSL - 3 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 153,
    "question": "The simple interest on a sum for 8 years is 4/5 of the sum. Find the annual rate of interest.",
    "options": [
      "10%",
      "20%",
      "15%",
      "5%"
    ],
    "correct": 0,
    "answer": "10%",
    "solution": "SI = 4/5 P = 80% of P over 8 years\nRate = 80 ÷ 8 = 10% per annum",
    "exam": "CHSL - 3 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 154,
    "question": "A watch is sold for ₹550 cash or for ₹250 cash down payment and ₹310 after one month in an instalment scheme. Find the rate of interest charged in the instalment scheme.",
    "options": [
      "45%",
      "40%",
      "20%",
      "35%"
    ],
    "correct": 1,
    "answer": "40%",
    "solution": "Amount owed after down payment = 550 − 250 = ₹300\nInterest for 1 month = 310 − 300 = ₹10\nRate = 10 × 100 × 12 ÷ 300 = 40% per annum",
    "exam": "CHSL - 4 Jul 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 155,
    "question": "How much time (in years) will it take to get ₹45,000 as simple interest on a sum of ₹4,50,000 at 5% annual interest?",
    "options": [
      "5",
      "4",
      "3",
      "2"
    ],
    "correct": 3,
    "answer": "2",
    "solution": "Interest per year = 5% of 450000 = 22500\nTime = 45000 ÷ 22500 = 2 years",
    "exam": "CHSL - 4 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 156,
    "question": "Rahna decided to buy a scooty priced at ₹40,000. The shopkeeper agreed to sell the scooty on a cash payment of ₹25,000 and monthly instalments of ₹4,000 for four months. Find the rate of interest at which the shopkeeper sold the scooty under the instalment scheme.",
    "options": [
      "33 1/3%",
      "18 1/2%",
      "16 1/2%",
      "10 1/3%"
    ],
    "correct": 0,
    "answer": "33 1/3%",
    "solution": "Balance due = 15000; let annual rate = r\nValue of balance after 4 months = 15000(1 + 4r/12) = 15000 + 5000r\nValue of instalments = 16000 + 4000 × r/12 × (3 + 2 + 1) = 16000 + 2000r\n3000r = 1000, so r = 1/3 = 33 1/3%",
    "exam": "CHSL - 4 Jul 2024 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 157,
    "question": "A sum of ₹8,000 is invested for 2 years, partly in scheme 1 at 5% simple interest and the remaining amount in scheme 2 at 4% simple interest. The total interest received at the end of the period was ₹720. What is the amount invested in scheme 1?",
    "options": [
      "₹7,200",
      "₹3,640",
      "₹4,000",
      "₹4,400"
    ],
    "correct": 2,
    "answer": "₹4,000",
    "solution": "Let x be in scheme 1\nInterest = x × 10% + (8000 − x) × 8% = 720\n0.02x + 640 = 720\nx = ₹4,000",
    "exam": "CHSL - 4 Jul 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 158,
    "question": "A sum of ₹18,000 earns a simple interest of ₹3,240 in 2 years and 3 months. What is the annual rate of interest?",
    "options": [
      "12%",
      "7%",
      "8%",
      "10%"
    ],
    "correct": 2,
    "answer": "8%",
    "solution": "Time = 2.25 years\nRate = 3240 × 100 ÷ (18000 × 2.25)\n= 324000 ÷ 40500 = 8%",
    "exam": "CHSL - 5 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 159,
    "question": "Equal sums of money were lent to P and Q at 8.6% per annum for periods of 7 years and 8 years respectively. If the difference in the interest paid by them was ₹172, then what was the sum lent to each?",
    "options": [
      "₹185",
      "₹2,000",
      "₹3,000",
      "₹2,150"
    ],
    "correct": 1,
    "answer": "₹2,000",
    "solution": "Difference = interest for 1 year\nP × 8.6/100 = 172\nP = ₹2,000",
    "exam": "CHSL - 5 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 160,
    "question": "If the ratio of the principal and the simple interest for 5 years is 10 : 7, then what is the annual rate of interest?",
    "options": [
      "14%",
      "10%",
      "11%",
      "15%"
    ],
    "correct": 0,
    "answer": "14%",
    "solution": "SI/P = 7/10 = 5r/100\nr = 700/50 = 14%",
    "exam": "CHSL - 5 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 161,
    "question": "If a sum of ₹4,500 is invested at 8% per annum simple interest for a period of 4 years, find the amount payable at the end of the period.",
    "options": [
      "₹6,080",
      "₹6,300",
      "₹5,490",
      "₹5,940"
    ],
    "correct": 3,
    "answer": "₹5,940",
    "solution": "SI = 4500 × 8 × 4 ÷ 100 = ₹1440\nAmount = 4500 + 1440 = ₹5940",
    "exam": "CHSL - 5 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 162,
    "question": "A person borrowed some money at 8% per annum for the first two years, at 11% per annum for the next three years, and at 16% per annum for the period beyond five years. If he pays a total of ₹21,400 as interest at the end of nine years, how much money did he borrow (rounded to the nearest unit)?",
    "options": [
      "₹11,938",
      "₹18,738",
      "₹15,938",
      "₹18,938"
    ],
    "correct": 3,
    "answer": "₹18,938",
    "solution": "Total rate = 2 × 8 + 3 × 11 + 4 × 16 = 16 + 33 + 64 = 113%\nP × 113/100 = 21400\nP = 21400 ÷ 1.13 ≈ ₹18,938",
    "exam": "CHSL - 8 Jul 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 163,
    "question": "What will be the amount payable on ₹12,000 in 2 years when the rates of simple interest for successive years are 9% and 10% respectively?",
    "options": [
      "₹14,280",
      "₹14,150",
      "₹14,250",
      "₹14,350"
    ],
    "correct": 0,
    "answer": "₹14,280",
    "solution": "Total SI rate = 9% + 10% = 19%\nSI = 19% of 12000 = 2280\nAmount = ₹14,280",
    "exam": "CHSL - 8 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 164,
    "question": "On investing at a certain simple interest rate, a sum becomes five times its principal in 15 years. If the sum is invested at the same rate of interest for twice the time, what will the final amount be?",
    "options": [
      "The sum will become 6 times its principal",
      "The sum will become 8 times its principal",
      "The sum will become 7 times its principal",
      "The sum will become 9 times its principal"
    ],
    "correct": 3,
    "answer": "The sum will become 9 times its principal",
    "solution": "Interest in 15 years = 5P − P = 4P\nIn 30 years interest = 8P\nAmount = P + 8P = 9 times the principal",
    "exam": "CHSL - 8 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 165,
    "question": "Ram invested a certain sum at simple interest. In 3 years it becomes 5/4 times itself. What is the annual rate of interest?",
    "options": [
      "9.12%",
      "8.33%",
      "8.20%",
      "7.25%"
    ],
    "correct": 1,
    "answer": "8.33%",
    "solution": "Interest in 3 years = 1/4 of principal = 25%\nRate = 25 ÷ 3 ≈ 8.33% per annum",
    "exam": "CHSL - 8 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 166,
    "question": "In how much time (in years) will a sum of ₹7,200 amount to ₹8,928 at 8% per annum simple interest?",
    "options": [
      "4",
      "3",
      "5",
      "2"
    ],
    "correct": 1,
    "answer": "3",
    "solution": "Interest = 8928 − 7200 = ₹1,728\nInterest per year = 7200 × 8% = ₹576\nTime = 1728 ÷ 576 = 3 years",
    "exam": "CHSL - 9 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 167,
    "question": "If a sum of ₹3,260 becomes ₹5,420 in 6 years at simple interest, what will the sum amount to in 4 years at the same rate of interest?",
    "options": [
      "₹3,700",
      "₹3,900",
      "₹4,500",
      "₹4,700"
    ],
    "correct": 3,
    "answer": "₹4,700",
    "solution": "Interest for 6 years = 5420 − 3260 = ₹2,160 → ₹360 per year\nInterest for 4 years = ₹1,440\nAmount = 3260 + 1440 = ₹4,700",
    "exam": "CHSL - 9 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 168,
    "question": "A total simple interest of ₹4,050 was earned on a sum invested at 9% per annum for 5 years. What is the sum invested (in ₹)?",
    "options": [
      "8,300",
      "9,000",
      "7,500",
      "9,050"
    ],
    "correct": 1,
    "answer": "9,000",
    "solution": "SI = P × 9 × 5/100 = 0.45P\n0.45P = 4050\nP = ₹9,000",
    "exam": "CHSL - 9 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 169,
    "question": "What will be the amount payable on ₹36,000 in 2 years if the rates of simple interest for successive years are 8% and 6% respectively?",
    "options": [
      "₹38,880",
      "₹41,760",
      "₹41,040",
      "₹40,320"
    ],
    "correct": 2,
    "answer": "₹41,040",
    "solution": "Simple interest for 2 years = 8% + 6% = 14% of 36000 = ₹5,040\nAmount = 36000 + 5040 = ₹41,040",
    "exam": "CHSL - 9 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 170,
    "question": "A sum on simple interest at the rate of 5% per annum amounts to ₹4,160 in 6 years. Find the sum.",
    "options": [
      "₹2,900",
      "₹3,100",
      "₹2,800",
      "₹3,200"
    ],
    "correct": 3,
    "answer": "₹3,200",
    "solution": "Interest for 6 years = 30% of the sum\nAmount = 1.3 × sum = 4160\nSum = ₹3,200",
    "exam": "CHSL Tier II - 18 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 171,
    "question": "If an increase of 40% is observed on an amount in 4 years at simple interest, what will be the compound interest on ₹80,000 after 4 years at the same rate of interest?",
    "options": [
      "₹17,128",
      "₹37,128",
      "₹39,724",
      "₹29,728"
    ],
    "correct": 1,
    "answer": "₹37,128",
    "solution": "Rate = 40% ÷ 4 = 10% per annum\nAmount = 80000 × 1.1⁴ = 80000 × 1.4641 = ₹1,17,128\nCI = ₹37,128",
    "exam": "CHSL Tier II - 18 Nov 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 172,
    "question": "The simple interest on a certain sum for 4 years at 14% per annum is ₹6,160 less than the simple interest on the same sum at the same rate for 8 years. Find the sum.",
    "options": [
      "₹9,000",
      "₹12,000",
      "₹11,000",
      "₹10,000"
    ],
    "correct": 2,
    "answer": "₹11,000",
    "solution": "The difference is the interest for 4 extra years = 4 × 14% = 56% of the sum\n56% of P = 6160\nP = 6160 ÷ 0.56 = ₹11,000",
    "exam": "CPO - 28 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 173,
    "question": "A part of ₹48,500 is invested at a simple interest of 15% per annum. The rest of the money is invested at the rate of 10% simple interest per annum after 2 years of the first investment. The ratio of interest after 5 years from the time when the first amount was invested is 5 : 3. How much is the second part that was invested (in ₹) at the rate of 10% simple interest?",
    "options": [
      "29,100",
      "20,940",
      "19,400",
      "24,900"
    ],
    "correct": 0,
    "answer": "29,100",
    "solution": "First part x earns 15% for 5 years = 0.75x\nSecond part (48500 − x) earns 10% for 3 years = 0.3(48500 − x)\n0.75x : 0.3(48500 − x) = 5 : 3 gives 2.25x = 1.5(48500 − x)\n3.75x = 72750, x = 19400\nSecond part = 48500 − 19400 = ₹29,100",
    "exam": "CPO - 29 Jun 2024 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 174,
    "question": "Sita takes a loan of Rs. 35,000 at an interest rate of 10% compound interest, compounded annually. She agrees to pay two equal instalments in 2 years, one instalment at the end of each year. Find the value of each instalment. (Round off to the nearest integer)",
    "options": [
      "₹10,167",
      "₹30,167",
      "₹20,167",
      "₹40,167"
    ],
    "correct": 2,
    "answer": "₹20,167",
    "solution": "Let each instalment = x\nx/1.1 + x/1.21 = 35000\nx(1.1 + 1)/1.21 = 35000\nx = 35000 × 1.21/2.1 ≈ ₹20,167",
    "exam": "CPO - 29 Jun 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 175,
    "question": "If the simple interest on a certain sum of money for 20 months at the rate of 19.2% per annum exceeds the simple interest on the same sum for 15 months at the rate of 11.2% p.a. by ₹2,920, then what is the sum (in ₹, to the nearest hundreds)?",
    "options": [
      "16,620",
      "12,660",
      "16,660",
      "16,200"
    ],
    "correct": 3,
    "answer": "16,200",
    "solution": "First SI = P × 19.2% × 20/12 = 0.32P\nSecond SI = P × 11.2% × 15/12 = 0.14P\n0.18P = 2920, P ≈ 16222\nTo the nearest hundred = ₹16,200",
    "exam": "CPO - 29 Jun 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 176,
    "question": "A man borrowed ₹29,000 for 3 years and ₹45,000 for 5 years at the same rate of simple interest. If he paid a total interest of ₹62,400, then what was the rate of interest?",
    "options": [
      "18%",
      "20%",
      "27%",
      "25%"
    ],
    "correct": 1,
    "answer": "20%",
    "solution": "Interest = (29000 × 3 + 45000 × 5) × r/100 = 312000 × r/100\n3120r = 62400 → r = 20%",
    "exam": "CPO - 29 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 177,
    "question": "The compound interest (compounding half yearly) received on Rs. 2200 for 1.5 years is Rs. 3836.8. What is the rate of interest per annum?",
    "options": [
      "65 percent",
      "60 percent",
      "80 percent",
      "75 percent"
    ],
    "correct": 2,
    "answer": "80 percent",
    "solution": "Amount = 2200 + 3836.8 = 6036.8, which is 3 half-year periods.\n(1 + r)³ = 6036.8 ÷ 2200 = 2.744 → 1 + r = 1.4\nHalf-yearly rate 40%, so annual rate = 80%",
    "exam": "GD Con - 24 Feb 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 178,
    "question": "The difference between simple interest on a certain sum at the annual rate of 11 percent for 8 years and 9 years is Rs. 132. What is the sum?",
    "options": [
      "Rs. 1300",
      "Rs. 1450",
      "Rs. 1100",
      "Rs. 1200"
    ],
    "correct": 3,
    "answer": "Rs. 1200",
    "solution": "The difference is one year's interest: P × 11/100 = 132\nP = Rs. 1200",
    "exam": "GD Con - 24 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 179,
    "question": "What will be the compound interest (compounding annually) on a sum of Rs. 9000 at the rate of 32 percent per annum for 2 years?",
    "options": [
      "Rs. 6400.4",
      "Rs. 6908.3",
      "Rs. 6790.7",
      "Rs. 6681.6"
    ],
    "correct": 3,
    "answer": "Rs. 6681.6",
    "solution": "Amount = 9000 × 1.32² = 9000 × 1.7424 = 15681.6\nCI = 15681.6 − 9000 = Rs. 6681.6",
    "exam": "GD Con - 24 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 180,
    "question": "The difference between simple interest on a certain sum at the annual rate of 10 percent for 7 years and 8 years is Rs. 57. What is the sum?",
    "options": [
      "Rs. 550",
      "Rs. 610",
      "Rs. 570",
      "Rs. 590"
    ],
    "correct": 2,
    "answer": "Rs. 570",
    "solution": "The difference is one year's interest: P × 10/100 = 57\nP = Rs. 570",
    "exam": "GD Con - 24 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 181,
    "question": "What is that rate of simple interest at which a sum of money becomes three times of itself in 24 years?",
    "options": [
      "9.28 percent",
      "10.28 percent",
      "8.33 percent",
      "8.68 percent"
    ],
    "correct": 2,
    "answer": "8.33 percent",
    "solution": "Interest = 3P − P = 2P = 200% of P in 24 years\nRate = 200 ÷ 24 ≈ 8.33% per annum",
    "exam": "GD Con - 24 Feb 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 182,
    "question": "A principal is lent at a certain rate of compound interest (compounding annually). The amount at the end of 3 years is Rs. 13310 and at the end of 4 years is Rs. 14641. What is the principal?",
    "options": [
      "Rs. 14500",
      "Rs. 10700",
      "Rs. 12200",
      "Rs. 10000"
    ],
    "correct": 3,
    "answer": "Rs. 10000",
    "solution": "1 + r = 14641 ÷ 13310 = 1.1, so r = 10%\nP = 13310 ÷ 1.1³ = 13310 ÷ 1.331 = Rs. 10000",
    "exam": "GD Con - 24 Feb 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 183,
    "question": "The difference between simple interest on a certain sum at the annual rate of 12 percent for (3/2) years and (7/2) years is Rs. 1920. What is the sum?",
    "options": [
      "Rs. 6000",
      "Rs. 14000",
      "Rs. 8000",
      "Rs. 12000"
    ],
    "correct": 2,
    "answer": "Rs. 8000",
    "solution": "Time difference = 7/2 − 3/2 = 2 years\nInterest for 2 years = 24% of P = 1920\nP = 1920 ÷ 0.24 = Rs. 8000",
    "exam": "GD Con - 24 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 184,
    "question": "Rs. 17000 is lent at compound interest at an annual rate of 22 percent for 1 year (compounding annually). If the compounding of interest is done half yearly, then how much more interest will be obtained?",
    "options": [
      "Rs. 210.8",
      "Rs. 205.7",
      "Rs. 204.4",
      "Rs. 208.8"
    ],
    "correct": 1,
    "answer": "Rs. 205.7",
    "solution": "Annual: 17000 × 0.22 = 3740\nHalf-yearly: rate 11% for 2 periods → 17000 × (1.11² − 1) = 17000 × 0.2321 = 3945.7\nExtra interest = 3945.7 − 3740 = Rs. 205.7",
    "exam": "GD Con - 24 Feb 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 185,
    "question": "A certain sum amounts to Rs. 1320 in 2 years and Rs. 1380 in 3 years at simple interest. What is the annual rate of interest?",
    "options": [
      "8 percent",
      "10 percent",
      "4 percent",
      "5 percent"
    ],
    "correct": 3,
    "answer": "5 percent",
    "solution": "Interest for 1 year = 1380 − 1320 = 60\nPrincipal = 1320 − 2 × 60 = 1200\nRate = 60/1200 × 100 = 5%",
    "exam": "GD Con - 26 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 186,
    "question": "A principal amount is lent at a certain rate of compound interest (compounded annually). At the end of the 1st year, the amount becomes Rs. 1150 and at the end of the 2nd year it becomes Rs. 1322.5. What is the principal amount?",
    "options": [
      "Rs. 1750",
      "Rs. 1000",
      "Rs. 1450",
      "Rs. 1600"
    ],
    "correct": 1,
    "answer": "Rs. 1000",
    "solution": "Interest in year 2 = 1322.5 − 1150 = 172.5\nRate = 172.5/1150 × 100 = 15%\nPrincipal = 1150 ÷ 1.15 = Rs. 1000",
    "exam": "GD Con - 26 Feb 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 187,
    "question": "A certain sum becomes 5 times of itself in 8 years at a rate of simple interest. In 24 years it will become how many times of itself at the same rate of simple interest?",
    "options": [
      "11",
      "13",
      "12",
      "10"
    ],
    "correct": 1,
    "answer": "13",
    "solution": "In 8 years SI = 4P, so SI per 8 years = 4P\nIn 24 years SI = 3 × 4P = 12P\nAmount = P + 12P = 13 times",
    "exam": "GD Con - 26 Feb 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 188,
    "question": "On a sum, simple interest at the annual rate of 10 percent for 7 years is Rs. 21630. What will be the compound interest on the same sum at the annual rate of 20 percent (compounding annually) for 2 years?",
    "options": [
      "Rs. 12570",
      "Rs. 13596",
      "Rs. 12788",
      "Rs. 13484"
    ],
    "correct": 1,
    "answer": "Rs. 13596",
    "solution": "SI = 70% of P = 21630 → P = 30900\nCI at 20% for 2 years = 1.2² − 1 = 44% of P\nCI = 0.44 × 30900 = Rs. 13596",
    "exam": "GD Con - 26 Feb 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 189,
    "question": "Rs. 20000 is lent at compound interest at an annual rate of 18 percent for 1 year (compounding annually). If the compounding of interest is done half yearly, then how much more interest will be obtained?",
    "options": [
      "Rs. 190",
      "Rs. 142",
      "Rs. 162",
      "Rs. 150"
    ],
    "correct": 2,
    "answer": "Rs. 162",
    "solution": "Annual: 20000 × 0.18 = 3600\nHalf-yearly: 9% for 2 periods → 20000 × (1.09² − 1) = 20000 × 0.1881 = 3762\nExtra = 3762 − 3600 = Rs. 162",
    "exam": "GD Con - 26 Feb 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 190,
    "question": "A sum of Rs. 7000 is invested in a scheme of simple interest. The rate of interest in this scheme is 20 percent per annum. If Rs. 1750 interest is obtained, then for how many months is the sum invested?",
    "options": [
      "21 months",
      "24 months",
      "15 months",
      "18 months"
    ],
    "correct": 2,
    "answer": "15 months",
    "solution": "Interest per year = 20% of 7000 = 1400\nTime = 1750 ÷ 1400 = 1.25 years\n= 15 months",
    "exam": "GD Con - 26 Feb 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 191,
    "question": "The compound interest on Rs. 24000 for 2 years (compounded half yearly) is Rs. 25766.4. What is the annual rate of interest?",
    "options": [
      "55 percent",
      "40 percent",
      "60 percent",
      "20 percent"
    ],
    "correct": 1,
    "answer": "40 percent",
    "solution": "Amount = 24000 + 25766.4 = 49766.4\n4 half-years: (1 + r)⁴ = 49766.4/24000 = 2.0736 = 1.2⁴\nHalf-yearly rate = 20%, so annual rate = 40%",
    "exam": "GD Con - 26 Feb 2024 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 192,
    "question": "A principal amount is invested at simple interest at the rate of 8% per annum. If the interest received after 2 years is $320, find the principal amount.",
    "options": [
      "$2000",
      "$2100",
      "$2150",
      "$1800"
    ],
    "correct": 0,
    "answer": "$2000",
    "solution": "SI for 2 years = 16% of P = 320\nP = 320 ÷ 0.16 = $2000",
    "exam": "GD Con - 26 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 193,
    "question": "The difference between compound interest (compounding annually) and simple interest on a sum of Rs. 10,00,000 for 2 years is Rs. 2401. Find the rate of interest per annum.",
    "options": [
      "4.9%",
      "6.1%",
      "5.0%",
      "5.2%"
    ],
    "correct": 0,
    "answer": "4.9%",
    "solution": "For 2 years, CI − SI = P × (r/100)²\n1000000 × (r/100)² = 2401 → (r/100)² = 0.002401\nr/100 = 0.049 → r = 4.9%",
    "exam": "GD Con - 27 Feb 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 194,
    "question": "The simple interest received on a sum is 81/100 of the sum. The number of years is equal to the annual rate of interest. What is the annual rate of interest?",
    "options": [
      "12.5 percent",
      "10.5 percent",
      "9 percent",
      "11 percent"
    ],
    "correct": 2,
    "answer": "9 percent",
    "solution": "SI = P × r × t/100 with t = r\nP × r²/100 = 81P/100\nr² = 81 → r = 9%",
    "exam": "GD Con - 27 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 195,
    "question": "If a certain sum of money becomes thrice of itself in 7 years 3 months at simple interest, then what will be the annual rate of interest?",
    "options": [
      "30.23 percent",
      "25.68 percent",
      "29.27 percent",
      "27.58 percent"
    ],
    "correct": 3,
    "answer": "27.58 percent",
    "solution": "Interest = 3P − P = 2P, i.e. 200% of P\nTime = 7.25 years\nRate = 200 ÷ 7.25 ≈ 27.58% per annum",
    "exam": "GD Con - 27 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 196,
    "question": "At what rate per annum will ₹ 33,000 yield a compound interest of ₹ 31,680 in 2 years interest being compounded yearly?",
    "options": [
      "30%",
      "50%",
      "55%",
      "40%"
    ],
    "correct": 3,
    "answer": "40%",
    "solution": "Amount = 33000 + 31680 = 64680\n(1 + r)² = 64680/33000 = 1.96\n1 + r = 1.4, so r = 40%",
    "exam": "GD Con - 27 Feb 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 197,
    "question": "A sum of money invested at compound interest (compounded annually) becomes 3.24 times itself in 2 years. What is the annual rate of interest?",
    "options": [
      "80 percent",
      "75 percent",
      "60 percent",
      "90 percent"
    ],
    "correct": 0,
    "answer": "80 percent",
    "solution": "(1 + r)² = 3.24\n1 + r = 1.8\nr = 0.8 = 80%",
    "exam": "GD Con - 27 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 198,
    "question": "At what rate of simple interest will a certain sum of money become three times itself in 36 years?",
    "options": [
      "5.80 percent",
      "6.28 percent",
      "5.20 percent",
      "5.55 percent"
    ],
    "correct": 3,
    "answer": "5.55 percent",
    "solution": "Interest = 3P − P = 2P, i.e. 200% of P\nRate = 200 ÷ 36 ≈ 5.55% per annum",
    "exam": "GD Con - 27 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 199,
    "question": "A sum of ₹717 becomes ₹874.74 in 5 years at a certain rate of simple interest. If the rate of interest is increased by 3.1%, then what will be the simple interest (in ₹) of ₹717 in 5 years?",
    "options": [
      "279.125",
      "268.875",
      "211.115",
      "201.135"
    ],
    "correct": 1,
    "answer": "268.875",
    "solution": "SI = 874.74 − 717 = 157.74\nRate = 157.74 × 100 ÷ (717 × 5) = 4.4%\nNew rate = 4.4 + 3.1 = 7.5%\nSI = 717 × 7.5 × 5 / 100 = ₹268.875",
    "exam": "MTS - 11 Nov 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 200,
    "question": "What sum (in ₹) will earn a simple interest of ₹360 in 3 years at 16% per year rate of interest?",
    "options": [
      "375",
      "1500",
      "1000",
      "750"
    ],
    "correct": 3,
    "answer": "750",
    "solution": "P = SI × 100 / (R × T)\n= 360 × 100 / (16 × 3) = ₹750",
    "exam": "MTS - 11 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 201,
    "question": "Find the simple interest (in ₹) on ₹3000 as a sum borrowed at 6% per year rate of interest for 3 years.",
    "options": [
      "480",
      "540",
      "580",
      "500"
    ],
    "correct": 1,
    "answer": "540",
    "solution": "SI = P × R × T / 100\n= 3000 × 6 × 3 / 100 = ₹540",
    "exam": "MTS - 11 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 202,
    "question": "Find the simple interest (in ₹) on ₹2500 as a sum borrowed at 5% per year rate of interest for 2 years.",
    "options": [
      "290",
      "250",
      "190",
      "210"
    ],
    "correct": 1,
    "answer": "250",
    "solution": "SI = P × R × T / 100\n= 2500 × 5 × 2 / 100 = ₹250",
    "exam": "MTS - 11 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 203,
    "question": "₹7,000 becomes ₹7,567 in 2 years at simple interest at a certain rate percentage. Find the principal amount (in ₹) that will become ₹24,050 in 5 years at the same rate of interest.",
    "options": [
      "24,000",
      "20,000",
      "12,500",
      "18,300"
    ],
    "correct": 1,
    "answer": "20,000",
    "solution": "SI = 567 in 2 years, so rate = 567 × 100 ÷ (7000 × 2) = 4.05%\nIn 5 years interest = 20.25% of P\n1.2025P = 24050\nP = ₹20,000",
    "exam": "MTS - 11 Nov 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 204,
    "question": "Find the simple interest (in ₹) on ₹3500 as a sum borrowed at 3% per year rate of interest for 3 years.",
    "options": [
      "355",
      "275",
      "255",
      "315"
    ],
    "correct": 3,
    "answer": "315",
    "solution": "SI = P × R × T / 100\n= 3500 × 3 × 3 / 100 = ₹315",
    "exam": "MTS - 11 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 205,
    "question": "Find the simple interest (in ₹) on ₹2000 as a sum borrowed at 8% per year rate of interest for 5 years.",
    "options": [
      "740",
      "760",
      "800",
      "840"
    ],
    "correct": 2,
    "answer": "800",
    "solution": "SI = P × R × T ÷ 100 = 2000 × 8 × 5 ÷ 100 = ₹800.",
    "exam": "MTS - 11 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 206,
    "question": "How long (in years) will it take for a sum of money invested at 4% per annum on simple interest to increase its value by 30%?",
    "options": [
      "8 1/2",
      "4 1/2",
      "5 1/2",
      "7 1/2"
    ],
    "correct": 3,
    "answer": "7 1/2",
    "solution": "Interest needed = 30% of the principal.\nEach year earns 4%, so time = 30 ÷ 4 = 7.5 = 7 1/2 years.",
    "exam": "MTS - 11 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 207,
    "question": "A sum was deposited at a certain rate of simple interest for 4 years. If it had been a 5% higher rate of interest, then it would have amounted to ₹5,200 more. The sum deposited is:",
    "options": [
      "₹13,000",
      "₹10,400",
      "₹25,000",
      "₹26,000"
    ],
    "correct": 3,
    "answer": "₹26,000",
    "solution": "Extra interest = P × 5 × 4 ÷ 100 = 20% of P.\n0.2P = 5200 → P = ₹26,000.",
    "exam": "MTS - 11 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 208,
    "question": "Find the simple interest (in ₹) on ₹2500 as a sum borrowed at 4% per year rate of interest for 6 years.",
    "options": [
      "540",
      "640",
      "560",
      "600"
    ],
    "correct": 3,
    "answer": "600",
    "solution": "SI = 2500 × 4 × 6 ÷ 100 = ₹600.",
    "exam": "MTS - 12 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 209,
    "question": "A person lent a sum of ₹30,000 on simple interest for 12 years, with an interest rate of 8% per annum for the first 4 years, 10% per annum for the next 3 years, and 15% per annum for last 5 years. How much interest (in ₹) will he earn at the end of 12 years?",
    "options": [
      "41100",
      "40200",
      "40800",
      "38000"
    ],
    "correct": 0,
    "answer": "41100",
    "solution": "Total rate-years = 8 × 4 + 10 × 3 + 15 × 5 = 32 + 30 + 75 = 137%.\nInterest = 30000 × 137 ÷ 100 = ₹41,100.",
    "exam": "MTS - 12 Nov 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 210,
    "question": "What sum (in ₹) will earn a simple interest of ₹240 in 4 years at 20% per year rate of interest?",
    "options": [
      "600",
      "150",
      "450",
      "300"
    ],
    "correct": 3,
    "answer": "300",
    "solution": "P = SI × 100 ÷ (R × T) = 240 × 100 ÷ (20 × 4) = ₹300.",
    "exam": "MTS - 12 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 211,
    "question": "What sum of money (in ₹) will produce ₹75 as simple interest in 4 years at 1 1/2% per annum?",
    "options": [
      "1,210",
      "1,240",
      "1,250",
      "1,200"
    ],
    "correct": 2,
    "answer": "1,250",
    "solution": "P = SI × 100 ÷ (R × T) = 75 × 100 ÷ (1.5 × 4).\nP = 7500 ÷ 6 = ₹1,250.",
    "exam": "MTS - 12 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 212,
    "question": "Find the simple interest (in ₹) on ₹3000 as a sum borrowed at 6% per year rate of interest for 6 years.",
    "options": [
      "1020",
      "1040",
      "1120",
      "1080"
    ],
    "correct": 3,
    "answer": "1080",
    "solution": "SI = 3000 × 6 × 6 ÷ 100 = ₹1080.",
    "exam": "MTS - 12 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 213,
    "question": "Find the simple interest (in ₹) on ₹2500 as a sum borrowed at 3% per year rate of interest for 2 years.",
    "options": [
      "150",
      "90",
      "110",
      "190"
    ],
    "correct": 0,
    "answer": "150",
    "solution": "SI = 2500 × 3 × 2 ÷ 100 = ₹150.",
    "exam": "MTS - 12 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 214,
    "question": "A sum of money at simple interest amounts to ₹2,500 in three years and ₹3,000 in five years. What is the rate of interest (correct up to two decimal places)?",
    "options": [
      "15%",
      "14.25%",
      "14.29%",
      "13.56%"
    ],
    "correct": 2,
    "answer": "14.29%",
    "solution": "Interest for 2 years = 3000 − 2500 = 500, so ₹250 per year.\nPrincipal = 2500 − 3 × 250 = ₹1750.\nRate = 250 ÷ 1750 × 100 ≈ 14.29%.",
    "exam": "MTS - 12 Nov 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 215,
    "question": "Find the simple interest (in ₹) on ₹3500 as a sum borrowed at 6% per year rate of interest for 6 years.",
    "options": [
      "1300",
      "1220",
      "1260",
      "1200"
    ],
    "correct": 2,
    "answer": "1260",
    "solution": "SI = 3500 × 6 × 6 ÷ 100 = ₹1260.",
    "exam": "MTS - 12 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 216,
    "question": "Find the simple interest (in ₹) on ₹2500 as a sum borrowed at 3% per year rate of interest for 3 years.",
    "options": [
      "165",
      "185",
      "265",
      "225"
    ],
    "correct": 3,
    "answer": "225",
    "solution": "SI = 2500 × 3 × 3 ÷ 100 = ₹225.",
    "exam": "MTS - 12 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 217,
    "question": "A sum of ₹12,000 becomes double at simple interest in 7 years at a certain rate of simple interest. Find the time (in years) it takes for the amount to become ₹60,000 at the same rate of interest.",
    "options": [
      "28",
      "30",
      "20",
      "25"
    ],
    "correct": 0,
    "answer": "28",
    "solution": "Doubling means interest = 100% of P in 7 years.\n₹60,000 is 5 times P, so interest = 400% of P.\nTime = 4 × 7 = 28 years.",
    "exam": "MTS - 13 Nov 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 218,
    "question": "Find the simple interest (in ₹) on ₹2500 as a sum borrowed at 7% per year rate of interest for 2 years.",
    "options": [
      "390",
      "290",
      "310",
      "350"
    ],
    "correct": 3,
    "answer": "350",
    "solution": "SI = 2500 × 7 × 2 ÷ 100 = ₹350.",
    "exam": "MTS - 13 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 219,
    "question": "Find the simple interest (in ₹) on ₹2500 as a sum borrowed at 7% per year rate of interest for 4 years.",
    "options": [
      "640",
      "660",
      "700",
      "740"
    ],
    "correct": 2,
    "answer": "700",
    "solution": "SI = 2500 × 7 × 4 ÷ 100 = ₹700.",
    "exam": "MTS - 13 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 220,
    "question": "What sum (in ₹) will earn a simple interest of ₹240 in 4 years at 4% per year rate of interest?",
    "options": [
      "750",
      "1500",
      "2000",
      "3000"
    ],
    "correct": 1,
    "answer": "1500",
    "solution": "P = SI × 100 ÷ (R × T) = 240 × 100 ÷ (4 × 4) = ₹1500.",
    "exam": "MTS - 13 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 221,
    "question": "Calculate the simple interest on ₹36,000 at 8 1/3% per annum for a period of 7 months.",
    "options": [
      "₹1,800",
      "₹1,850",
      "₹1,700",
      "₹1,750"
    ],
    "correct": 3,
    "answer": "₹1,750",
    "solution": "Yearly interest = 36000 × 25/3 ÷ 100 = ₹3000.\nFor 7 months = 3000 × 7/12 = ₹1750.",
    "exam": "MTS - 13 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 222,
    "question": "Find the simple interest (in ₹) on ₹2000 as a sum borrowed at 6% per year rate of interest for 4 years.",
    "options": [
      "440",
      "520",
      "420",
      "480"
    ],
    "correct": 3,
    "answer": "480",
    "solution": "SI = 2000 × 6 × 4 ÷ 100 = ₹480.",
    "exam": "MTS - 13 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 223,
    "question": "What sum (in ₹) will earn a simple interest of ₹240 in 3 years at 20% per year rate of interest?",
    "options": [
      "400",
      "200",
      "600",
      "800"
    ],
    "correct": 0,
    "answer": "400",
    "solution": "P = SI × 100 ÷ (R × T)\nP = 240 × 100 ÷ (20 × 3) = ₹400",
    "exam": "MTS - 13 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 224,
    "question": "What sum (in ₹) will earn a simple interest of ₹360 in 2 years at 20% per year rate of interest?",
    "options": [
      "1200",
      "1800",
      "450",
      "900"
    ],
    "correct": 3,
    "answer": "900",
    "solution": "P = SI × 100 ÷ (R × T)\nP = 360 × 100 ÷ (20 × 2) = ₹900",
    "exam": "MTS - 13 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 225,
    "question": "The difference between simple interests on a certain sum at the annual rate of 6% for 6 years and 8% for 8 years is ₹1,176. What is the sum?",
    "options": [
      "₹4,400",
      "₹4,000",
      "₹3,800",
      "₹4,200"
    ],
    "correct": 3,
    "answer": "₹4,200",
    "solution": "SI at 8% for 8 years = 64% of P; at 6% for 6 years = 36% of P\nDifference = 28% of P = 1176\nP = 1176 ÷ 0.28 = ₹4,200",
    "exam": "MTS - 13 Nov 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 226,
    "question": "Find the simple interest (in ₹) on ₹3000 as a sum borrowed at 4% per year rate of interest for 5 years.",
    "options": [
      "640",
      "560",
      "600",
      "540"
    ],
    "correct": 2,
    "answer": "600",
    "solution": "SI = P × R × T ÷ 100\nSI = 3000 × 4 × 5 ÷ 100 = ₹600",
    "exam": "MTS - 14 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 227,
    "question": "How long (in months) will it take a sum of money invested at 5% per annum on simple interest to increase its value by 22.5%?",
    "options": [
      "48",
      "44",
      "50",
      "54"
    ],
    "correct": 3,
    "answer": "54",
    "solution": "Interest needed = 22.5% of the sum\nTime = 22.5 ÷ 5 = 4.5 years\n4.5 × 12 = 54 months",
    "exam": "MTS - 14 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 228,
    "question": "Find the simple interest (in ₹) on ₹2500 as a sum borrowed at 7% per year rate of interest for 6 years.",
    "options": [
      "990",
      "1010",
      "1050",
      "1090"
    ],
    "correct": 2,
    "answer": "1050",
    "solution": "SI = P × R × T ÷ 100\nSI = 2500 × 7 × 6 ÷ 100 = ₹1050",
    "exam": "MTS - 14 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 229,
    "question": "The rate of interest p.a. at which a sum becomes three times of itself in 20 years at simple interest will be:",
    "options": [
      "8%",
      "12%",
      "6%",
      "10%"
    ],
    "correct": 3,
    "answer": "10%",
    "solution": "Amount = 3P, so SI = 2P\n2P = P × R × 20 ÷ 100\nR = 200 ÷ 20 = 10%",
    "exam": "MTS - 14 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 230,
    "question": "Find the simple interest (in ₹) on ₹3000 as a sum borrowed at 4% per year rate of interest for 4 years.",
    "options": [
      "520",
      "420",
      "480",
      "440"
    ],
    "correct": 2,
    "answer": "480",
    "solution": "SI = P × R × T ÷ 100\nSI = 3000 × 4 × 4 ÷ 100 = ₹480",
    "exam": "MTS - 14 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 231,
    "question": "What sum (in ₹) will earn a simple interest of ₹360 in 3 years at 8% per year rate of interest?",
    "options": [
      "3000",
      "750",
      "2000",
      "1500"
    ],
    "correct": 3,
    "answer": "1500",
    "solution": "P = SI × 100 ÷ (R × T)\nP = 360 × 100 ÷ 24 = ₹1500",
    "exam": "MTS - 14 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 232,
    "question": "For a sum of ₹15,000 the rate of interest of 8.5% per annum simple interest, find the interest earned (in ₹) in 5 years 3 months.",
    "options": [
      "21,375",
      "21,693.75",
      "6,375",
      "6,693.75"
    ],
    "correct": 3,
    "answer": "6,693.75",
    "solution": "Time = 5.25 years\nSI = 15000 × 8.5 × 5.25 ÷ 100 = ₹6,693.75",
    "exam": "MTS - 14 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 233,
    "question": "Find the simple interest (in ₹) on ₹3500 as a sum borrowed at 7% per year rate of interest for 4 years.",
    "options": [
      "980",
      "920",
      "1020",
      "940"
    ],
    "correct": 0,
    "answer": "980",
    "solution": "SI = P × R × T ÷ 100\nSI = 3500 × 7 × 4 ÷ 100 = ₹980",
    "exam": "MTS - 14 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 234,
    "question": "What sum (in ₹) will earn a simple interest of ₹360 in 3 years at 12% per year rate of interest?",
    "options": [
      "1500",
      "500",
      "2000",
      "1000"
    ],
    "correct": 3,
    "answer": "1000",
    "solution": "P = SI × 100 ÷ (R × T)\nP = 360 × 100 ÷ 36 = ₹1000",
    "exam": "MTS - 14 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 235,
    "question": "The simple interest on a certain sum for 4 years at 23% per annum is ₹11,960 less than the simple interest on the same sum for 8 years. Find the sum.",
    "options": [
      "₹13,000",
      "₹12,500",
      "₹13,500",
      "₹12,000"
    ],
    "correct": 0,
    "answer": "₹13,000",
    "solution": "Extra 4 years at 23% = 92% of the sum\n0.92 × P = 11960\nP = ₹13,000",
    "exam": "MTS - 14 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 236,
    "question": "Find the simple interest (in ₹) on ₹2500 as a sum borrowed at 6% per year rate of interest for 5 years.",
    "options": [
      "790",
      "750",
      "690",
      "710"
    ],
    "correct": 1,
    "answer": "750",
    "solution": "SI = P × R × T ÷ 100\nSI = 2500 × 6 × 5 ÷ 100 = ₹750",
    "exam": "MTS - 14 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 237,
    "question": "Find the simple interest (in ₹) on ₹3500 as a sum borrowed at 6% per year rate of interest for 3 years.",
    "options": [
      "630",
      "570",
      "670",
      "590"
    ],
    "correct": 0,
    "answer": "630",
    "solution": "SI = P × R × T ÷ 100\nSI = 3500 × 6 × 3 ÷ 100 = ₹630",
    "exam": "MTS - 14 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 238,
    "question": "A sum of money invested at simple interest becomes 5 times in 12 years. How many times will it become in 27 years?",
    "options": [
      "9",
      "11",
      "12",
      "10"
    ],
    "correct": 3,
    "answer": "10",
    "solution": "Interest in 12 years = 4P → P/3 per year\nInterest in 27 years = 9P\nAmount = P + 9P = 10 times",
    "exam": "MTS - 14 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 239,
    "question": "What sum (in ₹) will earn a simple interest of ₹240 in 3 years at 4% per year rate of interest?",
    "options": [
      "1000",
      "2000",
      "4000",
      "3000"
    ],
    "correct": 1,
    "answer": "2000",
    "solution": "P = SI × 100 ÷ (R × T)\nP = 240 × 100 ÷ 12 = ₹2000",
    "exam": "MTS - 14 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 240,
    "question": "What sum (in ₹) will earn a simple interest of ₹240 in 3 years at 8% per year rate of interest?",
    "options": [
      "500",
      "1000",
      "2000",
      "1500"
    ],
    "correct": 1,
    "answer": "1000",
    "solution": "P = SI × 100 ÷ (R × T)\nP = 240 × 100 ÷ 24 = ₹1000",
    "exam": "MTS - 14 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 241,
    "question": "Find the simple interest on ₹550 for 8 months at 3 paise per rupee per month.",
    "options": [
      "₹134",
      "₹132",
      "₹130",
      "₹131"
    ],
    "correct": 1,
    "answer": "₹132",
    "solution": "Interest per month = 550 × ₹0.03 = ₹16.50\nFor 8 months = 16.50 × 8 = ₹132",
    "exam": "MTS - 14 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 242,
    "question": "Find the simple interest (in ₹) on ₹2000 as a sum borrowed at 6% per year rate of interest for 3 years.",
    "options": [
      "320",
      "400",
      "360",
      "300"
    ],
    "correct": 2,
    "answer": "360",
    "solution": "SI = P × R × T ÷ 100\n= 2000 × 6 × 3 ÷ 100 = ₹360",
    "exam": "MTS - 14 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 243,
    "question": "Find the simple interest (in ₹) on ₹3500 as a sum borrowed at 7% per year rate of interest for 3 years.",
    "options": [
      "695",
      "775",
      "735",
      "675"
    ],
    "correct": 2,
    "answer": "735",
    "solution": "SI = 3500 × 7 × 3 ÷ 100\n= ₹735",
    "exam": "MTS - 14 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 244,
    "question": "Find the simple interest (in ₹) on ₹3000 as a sum borrowed at 8% per year rate of interest for 6 years.",
    "options": [
      "1440",
      "1400",
      "1380",
      "1480"
    ],
    "correct": 0,
    "answer": "1440",
    "solution": "SI = 3000 × 8 × 6 ÷ 100\n= ₹1440",
    "exam": "MTS - 15 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 245,
    "question": "Vipul, Ashima, and Priya invested a total of ₹21,000 at 3%, 6%, and 5% per annum, respectively, on simple interest. If at the end of the year, all three persons received an equal amount of interest, then the amount (in ₹) invested by Ashima is:",
    "options": [
      "3,000",
      "4,000",
      "5,000",
      "2,000"
    ],
    "correct": 2,
    "answer": "5,000",
    "solution": "Equal interest means 3a = 6b = 5c\nSo a : b : c = 1/3 : 1/6 : 1/5 = 10 : 5 : 6\nAshima's share = 5/21 × 21000 = ₹5,000",
    "exam": "MTS - 15 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 246,
    "question": "Find the simple interest (in ₹) on ₹2000 as a sum borrowed at 7% per year rate of interest for 3 years.",
    "options": [
      "380",
      "420",
      "360",
      "460"
    ],
    "correct": 1,
    "answer": "420",
    "solution": "SI = 2000 × 7 × 3 ÷ 100\n= ₹420",
    "exam": "MTS - 15 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 247,
    "question": "Find the simple interest (in ₹) on ₹2000 as a sum borrowed at 9% per year rate of interest for 5 years.",
    "options": [
      "940",
      "860",
      "840",
      "900"
    ],
    "correct": 3,
    "answer": "900",
    "solution": "SI = 2000 × 9 × 5 ÷ 100\n= ₹900",
    "exam": "MTS - 15 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 248,
    "question": "Find the simple interest (in ₹) on ₹2500 as a sum borrowed at 8% per year rate of interest for 6 years.",
    "options": [
      "1200",
      "1140",
      "1240",
      "1160"
    ],
    "correct": 0,
    "answer": "1200",
    "solution": "SI = 2500 × 8 × 6 ÷ 100\n= ₹1200",
    "exam": "MTS - 15 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 249,
    "question": "Find the simple interest (in ₹) on ₹2000 as a sum borrowed at 7% per year rate of interest for 2 years.",
    "options": [
      "320",
      "240",
      "220",
      "280"
    ],
    "correct": 3,
    "answer": "280",
    "solution": "SI = 2000 × 7 × 2 ÷ 100\n= ₹280",
    "exam": "MTS - 15 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 250,
    "question": "Find the simple interest on ₹3,500 at 15% per annum for 5 years.",
    "options": [
      "₹2,675",
      "₹2,700",
      "₹2,625",
      "₹2,650"
    ],
    "correct": 2,
    "answer": "₹2,625",
    "solution": "SI = 3500 × 15 × 5 ÷ 100\n= ₹2,625",
    "exam": "MTS - 15 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 251,
    "question": "Find the simple interest (in ₹) on ₹4000 as a sum borrowed at 4% per year rate of interest for 5 years.",
    "options": [
      "840",
      "760",
      "800",
      "740"
    ],
    "correct": 2,
    "answer": "800",
    "solution": "SI = 4000 × 4 × 5 ÷ 100\n= ₹800",
    "exam": "MTS - 15 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 252,
    "question": "Find the simple interest (in ₹) on ₹3000 as a sum borrowed at 7% per year rate of interest for 6 years.",
    "options": [
      "1220",
      "1260",
      "1200",
      "1300"
    ],
    "correct": 1,
    "answer": "1260",
    "solution": "SI = 3000 × 7 × 6 ÷ 100\n= ₹1260",
    "exam": "MTS - 16 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 253,
    "question": "Find the simple interest (in ₹) on ₹3500 as a sum borrowed at 4% per year rate of interest for 6 years.",
    "options": [
      "840",
      "880",
      "800",
      "780"
    ],
    "correct": 0,
    "answer": "840",
    "solution": "SI = 3500 × 4 × 6 ÷ 100\n= ₹840",
    "exam": "MTS - 16 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 254,
    "question": "Simple interest on a given sum for 3 years at a rate of 17% per year is ₹7,140 less than the simple interest on the same sum for 5 years. Find the sum.",
    "options": [
      "₹21,000",
      "₹22,000",
      "₹23,000",
      "₹20,000"
    ],
    "correct": 0,
    "answer": "₹21,000",
    "solution": "The difference is interest for 2 years = 2 × 17% = 34% of the sum\n34% of P = 7140\nP = 7140 ÷ 0.34 = ₹21,000",
    "exam": "MTS - 16 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 255,
    "question": "Find the simple interest (in ₹) on ₹940 for 3 years at 5% per annum.",
    "options": [
      "₹140",
      "₹142",
      "₹141",
      "₹143"
    ],
    "correct": 2,
    "answer": "₹141",
    "solution": "SI = 940 × 5 × 3 ÷ 100\n= ₹141",
    "exam": "MTS - 16 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 256,
    "question": "Find the simple interest (in ₹) on ₹3500 as a sum borrowed at 5% per year rate of interest for 2 years.",
    "options": [
      "350",
      "390",
      "310",
      "290"
    ],
    "correct": 0,
    "answer": "350",
    "solution": "SI = 3500 × 5 × 2 ÷ 100\n= ₹350",
    "exam": "MTS - 16 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 257,
    "question": "Find the simple interest (in ₹) on ₹3500 as a sum borrowed at 6% per year rate of interest for 4 years.",
    "options": [
      "780",
      "840",
      "800",
      "880"
    ],
    "correct": 1,
    "answer": "840",
    "solution": "SI = 3500 × 6 × 4 ÷ 100\n= ₹840",
    "exam": "MTS - 16 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 258,
    "question": "Lokesh received an amount of ₹10,500 in 5 years, including simple interest, on a principal amount of ₹7,500. What would be the total amount he receives if the interest rate is increased by 4%?",
    "options": [
      "₹12,595",
      "₹12,550",
      "₹12,000",
      "₹11,500"
    ],
    "correct": 2,
    "answer": "₹12,000",
    "solution": "SI = 10500 − 7500 = ₹3000\nRate = 3000 × 100 ÷ (7500 × 5) = 8%\nNew rate = 12%, new SI = 7500 × 12 × 5 ÷ 100 = ₹4500\nAmount = 7500 + 4500 = ₹12,000",
    "exam": "MTS - 16 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 259,
    "question": "Find the simple interest (in ₹) on ₹3000 as a sum borrowed at 4% per year rate of interest for 6 years.",
    "options": [
      "680",
      "760",
      "720",
      "660"
    ],
    "correct": 2,
    "answer": "720",
    "solution": "SI = P × R × T ÷ 100\n= 3000 × 4 × 6 ÷ 100 = ₹720",
    "exam": "MTS - 16 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 260,
    "question": "Find the simple interest (in ₹) on ₹3000 as a sum borrowed at 4% per year rate of interest for 2 years.",
    "options": [
      "280",
      "180",
      "200",
      "240"
    ],
    "correct": 3,
    "answer": "240",
    "solution": "SI = 3000 × 4 × 2 ÷ 100\n= ₹240",
    "exam": "MTS - 16 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 261,
    "question": "Find the simple interest (in ₹) on ₹2500 as a sum borrowed at 8% per year rate of interest for 2 years.",
    "options": [
      "440",
      "400",
      "360",
      "340"
    ],
    "correct": 1,
    "answer": "400",
    "solution": "SI = 2500 × 8 × 2 ÷ 100\n= ₹400",
    "exam": "MTS - 17 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 262,
    "question": "Find the simple interest (in ₹) on ₹2000 as a sum borrowed at 6% per year rate of interest for 5 years.",
    "options": [
      "640",
      "560",
      "540",
      "600"
    ],
    "correct": 3,
    "answer": "600",
    "solution": "SI = 2000 × 6 × 5 ÷ 100\n= ₹600",
    "exam": "MTS - 17 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 263,
    "question": "A certain sum of money will be ₹10,800 in 5 years. If simple interest is two-third of the principal, then the rate of interest p.a. is equal to:",
    "options": [
      "13 2/3 %",
      "12 2/3 %",
      "12 1/2 %",
      "13 1/3 %"
    ],
    "correct": 3,
    "answer": "13 1/3 %",
    "solution": "P + 2P/3 = 10800 → P = 6480, SI = 4320\nRate = 4320 × 100 ÷ (6480 × 5)\n= 40/3 = 13 1/3 %",
    "exam": "MTS - 17 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 264,
    "question": "Rakesh obtained a simple interest of ₹3,195 on a certain principal in 6 years at the rate of 15% per annum. What amount of simple interest would he get if he invested ₹1,250 more than the previous principal for 3 years at the same rate of interest?",
    "options": [
      "₹2,255",
      "₹2,050",
      "₹2,160",
      "₹2,400"
    ],
    "correct": 2,
    "answer": "₹2,160",
    "solution": "P = 3195 × 100 ÷ (15 × 6) = ₹3550\nNew principal = 3550 + 1250 = ₹4800\nSI = 4800 × 15 × 3 ÷ 100 = ₹2160",
    "exam": "MTS - 17 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 265,
    "question": "Find the simple interest (in ₹) on ₹2000 as a sum borrowed at 7% per year rate of interest for 6 years.",
    "options": [
      "840",
      "780",
      "800",
      "880"
    ],
    "correct": 0,
    "answer": "840",
    "solution": "SI = 2000 × 7 × 6 ÷ 100\n= ₹840",
    "exam": "MTS - 17 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 266,
    "question": "Find the simple interest (in ₹) on ₹2500 as a sum borrowed at 5% per year rate of interest for 3 years.",
    "options": [
      "335",
      "415",
      "375",
      "315"
    ],
    "correct": 2,
    "answer": "375",
    "solution": "SI = 2500 × 5 × 3 ÷ 100\n= ₹375",
    "exam": "MTS - 17 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 267,
    "question": "Find the simple interest (in ₹) on ₹3000 as a sum borrowed at 7% per year rate of interest for 3 years.",
    "options": [
      "570",
      "590",
      "630",
      "670"
    ],
    "correct": 2,
    "answer": "630",
    "solution": "SI = 3000 × 7 × 3 ÷ 100\n= ₹630",
    "exam": "MTS - 17 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 268,
    "question": "A person invested a certain sum of money at 6% per annum simple interest and another sum at 8% per annum simple interest at the same time. After 4 years, he received interest ₹1,560 from both sums. One-fifth of the first sum is equal to one-sixth of the second sum. Find the total sum invested.",
    "options": [
      "₹6,000",
      "₹5,000",
      "₹5,500",
      "₹4,500"
    ],
    "correct": 2,
    "answer": "₹5,500",
    "solution": "x/5 = y/6, so x = 5k and y = 6k\nInterest = 5k × 24% + 6k × 32% = 1.2k + 1.92k = 3.12k\n3.12k = 1560 → k = 500\nTotal = 11k = ₹5,500",
    "exam": "MTS - 17 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 269,
    "question": "What sum (in ₹) will earn a simple interest of ₹360 in 2 years at 8% per year rate of interest?",
    "options": [
      "2250",
      "1125",
      "3000",
      "4500"
    ],
    "correct": 0,
    "answer": "2250",
    "solution": "P = SI × 100 ÷ (R × T)\n= 360 × 100 ÷ 16 = ₹2250",
    "exam": "MTS - 17 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 270,
    "question": "Find the simple interest (in ₹) on ₹2500 as a sum borrowed at 6% per year rate of interest for 6 years.",
    "options": [
      "900",
      "840",
      "940",
      "860"
    ],
    "correct": 0,
    "answer": "900",
    "solution": "SI = 2500 × 6 × 6 ÷ 100\n= ₹900",
    "exam": "MTS - 18 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 271,
    "question": "What sum of money, when lent at 6% for 4 years, will produce the same interest as ₹800 earns in 5 years at 4 1/2 %?",
    "options": [
      "₹700",
      "₹650",
      "₹750",
      "₹625"
    ],
    "correct": 2,
    "answer": "₹750",
    "solution": "Interest on 800 = 800 × 4.5 × 5 ÷ 100 = ₹180\nP × 6 × 4 ÷ 100 = 180\nP = 18000 ÷ 24 = ₹750",
    "exam": "MTS - 18 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 272,
    "question": "Find the simple interest (in ₹) on ₹3500 as a sum borrowed at 7% per year rate of interest for 2 years.",
    "options": [
      "450",
      "430",
      "490",
      "530"
    ],
    "correct": 2,
    "answer": "490",
    "solution": "SI = 3500 × 7 × 2 ÷ 100\n= ₹490",
    "exam": "MTS - 18 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 273,
    "question": "Find the simple interest (in ₹) on ₹3000 as a sum borrowed at 3% per year rate of interest for 6 years.",
    "options": [
      "500",
      "480",
      "540",
      "580"
    ],
    "correct": 2,
    "answer": "540",
    "solution": "SI = 3000 × 3 × 6 ÷ 100\n= ₹540",
    "exam": "MTS - 18 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 274,
    "question": "The simple interest on a sum of ₹4,200 at the end of 3 years is ₹756. What will be the simple interest (in ₹) on ₹5,400 at the same rate and for the same time period?",
    "options": [
      "980",
      "972",
      "998",
      "987"
    ],
    "correct": 1,
    "answer": "972",
    "solution": "Same rate and time, so SI ∝ principal\nSI = 756 × 5400 ÷ 4200 = ₹972",
    "exam": "MTS - 18 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 275,
    "question": "Find the simple interest (in ₹) on ₹4000 as a sum borrowed at 4% per year rate of interest for 6 years.",
    "options": [
      "920",
      "1000",
      "900",
      "960"
    ],
    "correct": 3,
    "answer": "960",
    "solution": "SI = 4000 × 4 × 6 ÷ 100\n= ₹960",
    "exam": "MTS - 18 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 276,
    "question": "The simple interest on a certain deposit at 5.5% per annum is ₹264 in one year. How much additional interest will be earned in one year on the same deposit at 6.5% per annum?",
    "options": [
      "₹49",
      "₹47.5",
      "₹48",
      "₹46.5"
    ],
    "correct": 2,
    "answer": "₹48",
    "solution": "Principal = 264 ÷ 0.055 = ₹4800\nExtra rate = 6.5% − 5.5% = 1%\nAdditional interest = 1% of 4800 = ₹48",
    "exam": "MTS - 18 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 277,
    "question": "Find the simple interest (in ₹) on ₹2500 as a sum borrowed at 9% per year rate of interest for 3 years.",
    "options": [
      "715",
      "675",
      "635",
      "615"
    ],
    "correct": 1,
    "answer": "675",
    "solution": "SI = P × R × T ÷ 100\n= 2500 × 9 × 3 ÷ 100 = ₹675",
    "exam": "MTS - 18 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 278,
    "question": "Find the simple interest (in ₹) on ₹3000 as a sum borrowed at 5% per year rate of interest for 5 years.",
    "options": [
      "790",
      "710",
      "690",
      "750"
    ],
    "correct": 3,
    "answer": "750",
    "solution": "SI = 3000 × 5 × 5 ÷ 100\n= ₹750",
    "exam": "MTS - 18 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 279,
    "question": "Find the simple interest (in ₹) on ₹2500 as a sum borrowed at 7% per year rate of interest for 5 years.",
    "options": [
      "915",
      "815",
      "835",
      "875"
    ],
    "correct": 3,
    "answer": "875",
    "solution": "SI = P × R × T ÷ 100\n= 2500 × 7 × 5 ÷ 100 = ₹875",
    "exam": "MTS - 1 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 280,
    "question": "A borrows ₹89,500 for 3 years at 7% p.a. simple interest. B borrows the same amount at simple interest of 9% for the first year, 8% for the second year, and 7% for the third year. What is the total simple interest (in ₹) paid by A and B?",
    "options": [
      "42,075",
      "40,275",
      "47,025",
      "45,027"
    ],
    "correct": 1,
    "answer": "40,275",
    "solution": "A's total rate = 7 × 3 = 21%\nB's total rate = 9 + 8 + 7 = 24%\nCombined = 45% of 89,500 = ₹40,275",
    "exam": "MTS - 1 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 281,
    "question": "What sum (in ₹) will earn a simple interest of ₹240 in 4 years at 12% per year rate of interest?",
    "options": [
      "750",
      "500",
      "250",
      "1000"
    ],
    "correct": 1,
    "answer": "500",
    "solution": "P = SI × 100 ÷ (R × T)\n= 240 × 100 ÷ 48 = ₹500",
    "exam": "MTS - 1 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 282,
    "question": "Find the simple interest (in ₹) on ₹2500 as a sum borrowed at 4% per year rate of interest for 4 years.",
    "options": [
      "440",
      "400",
      "360",
      "340"
    ],
    "correct": 1,
    "answer": "400",
    "solution": "SI = P × R × T / 100\n= 2500 × 4 × 4 / 100 = ₹400",
    "exam": "MTS - 1 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 283,
    "question": "Find the simple interest (in ₹) on ₹2500 as a sum borrowed at 4% per year rate of interest for 5 years.",
    "options": [
      "460",
      "540",
      "440",
      "500"
    ],
    "correct": 3,
    "answer": "500",
    "solution": "SI = P × R × T / 100\n= 2500 × 4 × 5 / 100 = ₹500",
    "exam": "MTS - 1 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 284,
    "question": "A person deposited ₹2,500 in a bank that pays 8% simple interest. He withdrew ₹1,000 (from amount) at the end of the first year. What will be his balance after 4 years?",
    "options": [
      "₹2,018",
      "₹2,108",
      "₹2,280",
      "₹2,480"
    ],
    "correct": 1,
    "answer": "₹2,108",
    "solution": "After year 1: 2500 + 8% of 2500 = 2700\nAfter withdrawal: 2700 − 1000 = 1700\nSI for next 3 years = 1700 × 8 × 3 / 100 = 408\nBalance = 1700 + 408 = ₹2,108",
    "exam": "MTS - 1 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 285,
    "question": "Find the simple interest (in ₹) on ₹2500 as a sum borrowed at 5% per year rate of interest for 5 years.",
    "options": [
      "565",
      "625",
      "585",
      "665"
    ],
    "correct": 1,
    "answer": "625",
    "solution": "SI = 2500 × 5 × 5 ÷ 100\n= ₹625",
    "exam": "MTS - 21 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 286,
    "question": "A sum of money was lent on simple interest. After 7 years its simple interest became 7/10 of it. Find the rate of interest per annum.",
    "options": [
      "8%",
      "12%",
      "10%",
      "5%"
    ],
    "correct": 2,
    "answer": "10%",
    "solution": "SI = 7/10 of P = 70% of P in 7 years\nRate = 70 ÷ 7 = 10% per annum",
    "exam": "MTS - 21 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 287,
    "question": "Find the simple interest (in ₹) on ₹3500 as a sum borrowed at 4% per year rate of interest for 4 years.",
    "options": [
      "520",
      "500",
      "560",
      "600"
    ],
    "correct": 2,
    "answer": "560",
    "solution": "SI = 3500 × 4 × 4 ÷ 100\n= ₹560",
    "exam": "MTS - 21 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 288,
    "question": "Find the simple interest (in ₹) on ₹3500 as a sum borrowed at 3% per year rate of interest for 6 years.",
    "options": [
      "670",
      "570",
      "630",
      "590"
    ],
    "correct": 2,
    "answer": "630",
    "solution": "SI = 3500 × 3 × 6 ÷ 100\n= ₹630",
    "exam": "MTS - 21 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 289,
    "question": "A sum of money amounts to ₹7,436 after 6 years and ₹9,460 after 10 years at the same rate of simple interest. Find the rate of interest per annum.",
    "options": [
      "12.5%",
      "13%",
      "11.5%",
      "12%"
    ],
    "correct": 2,
    "answer": "11.5%",
    "solution": "SI for 4 years = 9460 − 7436 = 2024 → ₹506 per year\nPrincipal = 7436 − 6 × 506 = 4400\nRate = 506/4400 × 100 = 11.5%",
    "exam": "MTS - 21 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 290,
    "question": "Find the simple interest (in ₹) on ₹2500 as a sum borrowed at 5% per year rate of interest for 6 years.",
    "options": [
      "690",
      "710",
      "790",
      "750"
    ],
    "correct": 3,
    "answer": "750",
    "solution": "SI = 2500 × 5 × 6 ÷ 100\n= ₹750",
    "exam": "MTS - 21 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 291,
    "question": "Divyansh invested 1/4 of his capital at 10%, 1/5 at 20% and the remaining at 30% simple interest per annum, respectively. If his annual income is ₹3,220, then find the capital (in ₹).",
    "options": [
      "17,000",
      "13,500",
      "14,000",
      "15,300"
    ],
    "correct": 2,
    "answer": "14,000",
    "solution": "Remaining part = 1 − 1/4 − 1/5 = 11/20\nOverall rate = 1/4 × 10 + 1/5 × 20 + 11/20 × 30 = 2.5 + 4 + 16.5 = 23%\nCapital = 3220 ÷ 0.23 = ₹14,000",
    "exam": "MTS - 21 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 292,
    "question": "Find the simple interest (in ₹) on ₹3000 as a sum borrowed at 3% per year rate of interest for 3 years.",
    "options": [
      "230",
      "310",
      "210",
      "270"
    ],
    "correct": 3,
    "answer": "270",
    "solution": "SI = 3000 × 3 × 3 ÷ 100\n= ₹270",
    "exam": "MTS - 21 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 293,
    "question": "Find the simple interest (in ₹) on ₹2500 as a sum borrowed at 3% per year rate of interest for 4 years.",
    "options": [
      "300",
      "240",
      "340",
      "260"
    ],
    "correct": 0,
    "answer": "300",
    "solution": "SI = 2500 × 3 × 4 ÷ 100\n= ₹300",
    "exam": "MTS - 21 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 294,
    "question": "A borrows ₹7,500 for 4 years at 8% p.a. simple interest. B borrows the same amount at simple interest of 9% for the first year, 10% for the second year and 6% for the next two years. What is simple interest paid by A and B in total (in ₹)?",
    "options": [
      "4,275",
      "4,545",
      "4,175",
      "4,725"
    ],
    "correct": 3,
    "answer": "4,725",
    "solution": "A: 8% × 4 = 32% of 7500 = 2400\nB: 9 + 10 + 6 + 6 = 31% of 7500 = 2325\nTotal = 2400 + 2325 = ₹4725",
    "exam": "MTS - 22 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 295,
    "question": "Find the simple interest (in ₹) on ₹3000 as a sum borrowed at 9% per year rate of interest for 4 years.",
    "options": [
      "1080",
      "1040",
      "1020",
      "1120"
    ],
    "correct": 0,
    "answer": "1080",
    "solution": "SI = 3000 × 9 × 4 ÷ 100\n= ₹1080",
    "exam": "MTS - 22 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 296,
    "question": "What sum (in ₹) will earn a simple interest of ₹240 in 4 years at 8% per year rate of interest?",
    "options": [
      "375",
      "750",
      "1500",
      "1000"
    ],
    "correct": 1,
    "answer": "750",
    "solution": "P = SI × 100 ÷ (R × T)\n= 240 × 100 ÷ 32 = ₹750",
    "exam": "MTS - 22 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 297,
    "question": "Find the simple interest (in ₹) on ₹3500 as a sum borrowed at 3% per year rate of interest for 5 years.",
    "options": [
      "525",
      "465",
      "485",
      "565"
    ],
    "correct": 0,
    "answer": "525",
    "solution": "SI = 3500 × 3 × 5 ÷ 100\n= ₹525",
    "exam": "MTS - 22 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 298,
    "question": "Find the simple interest (in ₹) on ₹3500 as a sum borrowed at 5% per year rate of interest for 3 years.",
    "options": [
      "565",
      "485",
      "465",
      "525"
    ],
    "correct": 3,
    "answer": "525",
    "solution": "SI = 3500 × 5 × 3 ÷ 100\n= ₹525",
    "exam": "MTS - 22 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 299,
    "question": "A person borrows some money on simple interest. After 15 years, the simple interest will be 19/15 of the borrowed amount. What is the rate of interest per annum?",
    "options": [
      "7 4/9%",
      "5 4/9%",
      "8 4/9%",
      "6 4/9%"
    ],
    "correct": 2,
    "answer": "8 4/9%",
    "solution": "SI = 19/15 × P in 15 years\nRate = (19/15 × 100) ÷ 15 = 1900/225\n= 76/9 = 8 4/9%",
    "exam": "MTS - 22 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 300,
    "question": "Find the simple interest (in ₹) on ₹3500 as a sum borrowed at 3% per year rate of interest for 4 years.",
    "options": [
      "460",
      "360",
      "380",
      "420"
    ],
    "correct": 3,
    "answer": "420",
    "solution": "SI = P × R × T / 100\n= 3500 × 3 × 4 / 100 = ₹420",
    "exam": "MTS - 22 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 301,
    "question": "Find the simple interest (in ₹) on ₹3500 as a sum borrowed at 5% per year rate of interest for 6 years.",
    "options": [
      "1010",
      "1090",
      "990",
      "1050"
    ],
    "correct": 3,
    "answer": "1050",
    "solution": "SI = P × R × T / 100\n= 3500 × 5 × 6 / 100 = ₹1050",
    "exam": "MTS - 22 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 302,
    "question": "Pooja invested a certain sum in a scheme at simple interest of r% per annum for 12.5 years and got interest equal to 3/4 of the sum invested. The value of r is:",
    "options": [
      "6",
      "7 1/2",
      "4",
      "5 3/4"
    ],
    "correct": 0,
    "answer": "6",
    "solution": "SI = 3/4 P = P × r × 12.5 / 100\nr × 12.5 = 75\nr = 6",
    "exam": "MTS - 22 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 303,
    "question": "Rohit invested a sum of money at simple interest and it became double itself in 4 1/6 years. The rate of interest per annum was:",
    "options": [
      "25%",
      "22 1/2%",
      "23 1/2%",
      "24%"
    ],
    "correct": 3,
    "answer": "24%",
    "solution": "Doubling means SI = P\nP = P × R × (25/6) / 100\nR = 100 × 6/25 = 24%",
    "exam": "MTS - 23 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 304,
    "question": "Find the simple interest (in ₹) on ₹3500 as a sum borrowed at 4% per year rate of interest for 2 years.",
    "options": [
      "240",
      "220",
      "320",
      "280"
    ],
    "correct": 3,
    "answer": "280",
    "solution": "SI = 3500 × 4 × 2 / 100\n= ₹280",
    "exam": "MTS - 23 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 305,
    "question": "What sum (in ₹) will earn a simple interest of ₹240 in 2 years at 8% per year rate of interest?",
    "options": [
      "2500",
      "1500",
      "750",
      "3000"
    ],
    "correct": 1,
    "answer": "1500",
    "solution": "P = SI × 100 ÷ (R × T)\n= 240 × 100 ÷ 16 = ₹1500",
    "exam": "MTS - 23 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 306,
    "question": "What will be the ratio of simple interest earned by a certain amount at the same rate of interest for 12 years and that for 15 years?",
    "options": [
      "4 : 5",
      "2 : 3",
      "2 : 5",
      "3 : 4"
    ],
    "correct": 0,
    "answer": "4 : 5",
    "solution": "With the same principal and rate, SI is proportional to time\nRatio = 12 : 15 = 4 : 5",
    "exam": "MTS - 23 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 307,
    "question": "Find the simple interest (in ₹) on ₹3000 as a sum borrowed at 8% per year rate of interest for 2 years.",
    "options": [
      "520",
      "480",
      "420",
      "440"
    ],
    "correct": 1,
    "answer": "480",
    "solution": "SI = 3000 × 8 × 2 / 100\n= ₹480",
    "exam": "MTS - 23 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 308,
    "question": "Find the simple interest (in ₹) on ₹2000 as a sum borrowed at 9% per year rate of interest for 4 years.",
    "options": [
      "660",
      "680",
      "760",
      "720"
    ],
    "correct": 3,
    "answer": "720",
    "solution": "SI = 2000 × 9 × 4 / 100\n= ₹720",
    "exam": "MTS - 23 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 309,
    "question": "After how many years will a sum of ₹8,925 at simple interest fetch a total amount of ₹12,941.25 at the rate of 9% per annum?",
    "options": [
      "5 years",
      "4 years",
      "3 years",
      "6 years"
    ],
    "correct": 0,
    "answer": "5 years",
    "solution": "SI = 12941.25 − 8925 = ₹4016.25\nSI per year = 8925 × 9/100 = ₹803.25\nTime = 4016.25 ÷ 803.25 = 5 years",
    "exam": "MTS - 23 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 310,
    "question": "Find the simple interest (in ₹) on ₹3000 as a sum borrowed at 8% per year rate of interest for 3 years.",
    "options": [
      "720",
      "760",
      "660",
      "680"
    ],
    "correct": 0,
    "answer": "720",
    "solution": "SI = 3000 × 8 × 3 / 100\n= ₹720",
    "exam": "MTS - 23 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 311,
    "question": "Find the simple interest (in ₹) on ₹2000 as a sum borrowed at 9% per year rate of interest for 3 years.",
    "options": [
      "480",
      "580",
      "540",
      "500"
    ],
    "correct": 2,
    "answer": "540",
    "solution": "SI = 2000 × 9 × 3 / 100\n= ₹540",
    "exam": "MTS - 23 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 312,
    "question": "Find the simple interest (in ₹) on ₹2500 as a sum borrowed at 6% per year rate of interest for 4 years.",
    "options": [
      "600",
      "540",
      "640",
      "560"
    ],
    "correct": 0,
    "answer": "600",
    "solution": "SI = 2500 × 6 × 4 / 100\n= ₹600",
    "exam": "MTS - 28 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 313,
    "question": "The simple interest on a sum is 7/13 of the principal for 21 years. What is the rate (in percentage) of interest per annum? (Rounded to two decimal places)",
    "options": [
      "4.26",
      "3.21",
      "2.56",
      "3.97"
    ],
    "correct": 2,
    "answer": "2.56",
    "solution": "7/13 × P = P × R × 21 / 100\nR = 700 ÷ (13 × 21) = 700 ÷ 273\nR ≈ 2.56%",
    "exam": "MTS - 28 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 314,
    "question": "Find the simple interest (in ₹) on ₹2000 as a sum borrowed at 6% per year rate of interest for 6 years.",
    "options": [
      "660",
      "760",
      "720",
      "680"
    ],
    "correct": 2,
    "answer": "720",
    "solution": "SI = 2000 × 6 × 6 / 100\n= ₹720",
    "exam": "MTS - 28 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 315,
    "question": "Arun has taken some money as loan on simple interest for 6 years. The money lender levied interest at 4% per annum for the first 2 years, at 8% per annum for the next 3 years and at 12% per annum for the period beyond 5 years. If Arun clears his loan by paying ₹5,472, then what was the sum (in ₹) he had taken as loan?",
    "options": [
      "3,800",
      "3,040",
      "12,436",
      "6,840"
    ],
    "correct": 0,
    "answer": "3,800",
    "solution": "Total rate = 2 × 4 + 3 × 8 + 1 × 12 = 44%\nAmount = 1.44 × P = 5472\nP = ₹3,800",
    "exam": "MTS - 28 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 316,
    "question": "Find the simple interest (in ₹) on ₹3000 as a sum borrowed at 8% per year rate of interest for 4 years.",
    "options": [
      "960",
      "900",
      "1000",
      "920"
    ],
    "correct": 0,
    "answer": "960",
    "solution": "SI = 3000 × 8 × 4 / 100\n= ₹960",
    "exam": "MTS - 28 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 317,
    "question": "What sum (in ₹) will earn a simple interest of ₹360 in 2 years at 4% per year rate of interest?",
    "options": [
      "6000",
      "9000",
      "2250",
      "4500"
    ],
    "correct": 3,
    "answer": "4500",
    "solution": "P = SI × 100 ÷ (R × T)\n= 360 × 100 ÷ 8 = ₹4500",
    "exam": "MTS - 28 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 318,
    "question": "Find the simple interest (in ₹) on ₹3500 as a sum borrowed at 4% per year rate of interest for 3 years.",
    "options": [
      "360",
      "380",
      "420",
      "460"
    ],
    "correct": 2,
    "answer": "420",
    "solution": "SI = P × R × T ÷ 100\n= 3500 × 4 × 3 ÷ 100 = ₹420",
    "exam": "MTS - 28 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 319,
    "question": "Find the simple interest (in ₹) on ₹3500 as a sum borrowed at 7% per year rate of interest for 5 years.",
    "options": [
      "1185",
      "1225",
      "1165",
      "1265"
    ],
    "correct": 1,
    "answer": "1225",
    "solution": "SI = 3500 × 7 × 5 ÷ 100\n= ₹1225",
    "exam": "MTS - 28 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 320,
    "question": "Sunita borrows ₹5,500 for 3 years at 6.5% per annum simple interest. She immediately lends it to Vedanshi at 9.3% per annum simple interest for 3 years. Find her gain (in ₹) in the transaction per year.",
    "options": [
      "161",
      "149",
      "157",
      "154"
    ],
    "correct": 3,
    "answer": "154",
    "solution": "Rate difference = 9.3% − 6.5% = 2.8%\nGain per year = 5500 × 2.8 ÷ 100 = ₹154",
    "exam": "MTS - 28 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 321,
    "question": "Find the simple interest (in ₹) on ₹3500 as a sum borrowed at 6% per year rate of interest for 2 years.",
    "options": [
      "380",
      "420",
      "460",
      "360"
    ],
    "correct": 1,
    "answer": "420",
    "solution": "SI = 3500 × 6 × 2 ÷ 100\n= ₹420",
    "exam": "MTS - 29 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 322,
    "question": "Find the simple interest (in ₹) on ₹2000 as a sum borrowed at 7% per year rate of interest for 5 years.",
    "options": [
      "640",
      "700",
      "740",
      "660"
    ],
    "correct": 1,
    "answer": "700",
    "solution": "SI = 2000 × 7 × 5 ÷ 100\n= ₹700",
    "exam": "MTS - 29 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 323,
    "question": "The simple interest on a certain sum at the rate of 12.5% p.a. for 3 years and 6 months is ₹6,750 less than the principal. Find out the principal.",
    "options": [
      "₹12,000",
      "₹12,350",
      "₹10,000",
      "₹10,650"
    ],
    "correct": 0,
    "answer": "₹12,000",
    "solution": "SI = P × 12.5 × 3.5 ÷ 100 = 0.4375P\nP − 0.4375P = 6750 → 0.5625P = 6750\nP = ₹12,000",
    "exam": "MTS - 29 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 324,
    "question": "Find the simple interest (in ₹) on ₹4000 as a sum borrowed at 4% per year rate of interest for 4 years.",
    "options": [
      "600",
      "640",
      "580",
      "680"
    ],
    "correct": 1,
    "answer": "640",
    "solution": "SI = 4000 × 4 × 4 ÷ 100\n= ₹640",
    "exam": "MTS - 29 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 325,
    "question": "In how many years will ₹4,000 invested at the rate of 18% per annum simple interest amount to ₹5,800?",
    "options": [
      "3.5",
      "3",
      "2",
      "2.5"
    ],
    "correct": 3,
    "answer": "2.5",
    "solution": "SI = 5800 − 4000 = 1800\nSI per year = 4000 × 18% = 720\nTime = 1800 ÷ 720 = 2.5 years",
    "exam": "MTS - 29 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 326,
    "question": "Find the simple interest (in ₹) on ₹4000 as a sum borrowed at 4% per year rate of interest for 2 years.",
    "options": [
      "360",
      "280",
      "320",
      "260"
    ],
    "correct": 2,
    "answer": "320",
    "solution": "SI = 4000 × 4 × 2 ÷ 100\n= ₹320",
    "exam": "MTS - 29 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 327,
    "question": "What sum (in ₹) will earn a simple interest of ₹240 in 4 years at 16% per year rate of interest?",
    "options": [
      "800",
      "375",
      "750",
      "500"
    ],
    "correct": 1,
    "answer": "375",
    "solution": "SI = P × R × T ÷ 100\n240 = P × 16 × 4 ÷ 100 = 0.64P\nP = ₹375",
    "exam": "MTS - 29 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 328,
    "question": "Find the simple interest (in ₹) on ₹2500 as a sum borrowed at 4% per year rate of interest for 2 years.",
    "options": [
      "160",
      "240",
      "140",
      "200"
    ],
    "correct": 3,
    "answer": "200",
    "solution": "SI = 2500 × 4 × 2 ÷ 100\n= ₹200",
    "exam": "MTS - 29 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 329,
    "question": "The money invested by Gopal at simple interest amounts to ₹16,150 in 3 years and to ₹16,540 in 4 years. What was the principal amount invested by him?",
    "options": [
      "₹14,980",
      "₹11,150",
      "₹18,150",
      "₹16,150"
    ],
    "correct": 0,
    "answer": "₹14,980",
    "solution": "SI for 1 year = 16540 − 16150 = 390\nSI for 3 years = 1170\nPrincipal = 16150 − 1170 = ₹14,980",
    "exam": "MTS - 29 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 330,
    "question": "Find the simple interest (in ₹) on ₹2500 as a sum borrowed at 5% per year rate of interest for 4 years.",
    "options": [
      "460",
      "440",
      "540",
      "500"
    ],
    "correct": 3,
    "answer": "500",
    "solution": "SI = 2500 × 5 × 4 ÷ 100\n= ₹500",
    "exam": "MTS - 30 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 331,
    "question": "Find the simple interest (in ₹) on ₹3000 as a sum borrowed at 5% per year rate of interest for 4 years.",
    "options": [
      "600",
      "540",
      "640",
      "560"
    ],
    "correct": 0,
    "answer": "600",
    "solution": "SI = 3000 × 5 × 4 ÷ 100\n= ₹600",
    "exam": "MTS - 30 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 332,
    "question": "A cooperative society increases the annual rate of simple interest from 10% to 16½%, then the yearly income of a person increases by ₹1,077.70. The simple interest (in ₹) on the sum at 10% for four years will be:",
    "options": [
      "9,120.3",
      "6,632",
      "16,580",
      "8,240"
    ],
    "correct": 1,
    "answer": "6,632",
    "solution": "Rate increase = 6.5%\n6.5% of P = 1077.70 → P = ₹16,580\nSI at 10% for 4 years = 16580 × 40% = ₹6,632",
    "exam": "MTS - 30 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 333,
    "question": "What sum (in ₹) will earn a simple interest of ₹360 in 2 years at 16% per year rate of interest?",
    "options": [
      "2250",
      "725",
      "1850",
      "1125"
    ],
    "correct": 3,
    "answer": "1125",
    "solution": "360 = P × 16 × 2 ÷ 100 = 0.32P\nP = 360 ÷ 0.32 = ₹1125",
    "exam": "MTS - 30 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 334,
    "question": "Raghu lends ₹9,600 and ₹11,800 at simple interest to two different persons for the same time at the rate of 7% per annum and 8% per annum, respectively. If he had received ₹9,696 as total interest from both, find the time period for which the amounts were lent.",
    "options": [
      "12 years",
      "6 years",
      "10 years",
      "8 years"
    ],
    "correct": 1,
    "answer": "6 years",
    "solution": "Interest per year = 9600 × 7% + 11800 × 8% = 672 + 944 = 1616\nTime = 9696 ÷ 1616 = 6 years",
    "exam": "MTS - 30 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 335,
    "question": "Find the simple interest (in ₹) on ₹2500 as a sum borrowed at 8% per year rate of interest for 4 years.",
    "options": [
      "740",
      "760",
      "840",
      "800"
    ],
    "correct": 3,
    "answer": "800",
    "solution": "SI = 2500 × 8 × 4 ÷ 100\n= ₹800",
    "exam": "MTS - 30 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 336,
    "question": "A money lender lent out ₹40,000 in two parts, one at 7% p.a. and the other at 6% p.a. If the total annual simple interest on the amount is ₹2,550, what is the amount of money lent at 7%?",
    "options": [
      "₹21,000",
      "₹26,000",
      "₹15,000",
      "₹18,000"
    ],
    "correct": 2,
    "answer": "₹15,000",
    "solution": "Let x be lent at 7%, so 40000 − x at 6%.\n0.07x + 0.06(40000 − x) = 2550\n0.01x + 2400 = 2550\nx = ₹15,000",
    "exam": "MTS - 30 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 337,
    "question": "Find the simple interest (in ₹) on ₹2000 as a sum borrowed at 8% per year rate of interest for 6 years.",
    "options": [
      "960",
      "900",
      "1000",
      "920"
    ],
    "correct": 0,
    "answer": "960",
    "solution": "SI = P × R × T ÷ 100\n= 2000 × 8 × 6 ÷ 100 = ₹960",
    "exam": "MTS - 30 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 338,
    "question": "What sum (in ₹) will earn a simple interest of ₹240 in 2 years at 4% per year rate of interest?",
    "options": [
      "3000",
      "1500",
      "6000",
      "4000"
    ],
    "correct": 0,
    "answer": "3000",
    "solution": "P = SI × 100 ÷ (R × T)\n= 240 × 100 ÷ (4 × 2) = ₹3000",
    "exam": "MTS - 30 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 339,
    "question": "Find the simple interest (in ₹) on ₹3500 as a sum borrowed at 7% per year rate of interest for 6 years.",
    "options": [
      "1410",
      "1470",
      "1510",
      "1430"
    ],
    "correct": 1,
    "answer": "1470",
    "solution": "SI = 3500 × 7 × 6 ÷ 100\n= ₹1470",
    "exam": "MTS - 30 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 340,
    "question": "A sum invested at 5% simple interest per annum grows to ₹806 in 6 years. If the amount remains the same, how much will it grow at a 12% simple interest rate in 5 years?",
    "options": [
      "₹1,120",
      "₹992",
      "₹1,000",
      "₹985"
    ],
    "correct": 1,
    "answer": "₹992",
    "solution": "Amount = P(1 + 0.30) = 806, so P = ₹620\nAt 12% for 5 years: interest = 60% of 620 = ₹372\nAmount = 620 + 372 = ₹992",
    "exam": "MTS - 30 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 341,
    "question": "Find the simple interest (in ₹) on ₹3000 as a sum borrowed at 7% per year rate of interest for 5 years.",
    "options": [
      "1090",
      "1010",
      "990",
      "1050"
    ],
    "correct": 3,
    "answer": "1050",
    "solution": "SI = 3000 × 7 × 5 ÷ 100\n= ₹1050",
    "exam": "MTS - 30 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 342,
    "question": "Rohan deposited ₹500 for 2 years, ₹650 for 4 years and ₹1,300 for 6 years, at the same rate of interest. He received the total simple interest of ₹1,140. What is the rate of interest per annum?",
    "options": [
      "11%",
      "10.5%",
      "9.5%",
      "10%"
    ],
    "correct": 3,
    "answer": "10%",
    "solution": "Sum of P × T = 500×2 + 650×4 + 1300×6 = 1000 + 2600 + 7800 = 11400\nR = 1140 × 100 ÷ 11400 = 10%",
    "exam": "MTS - 30 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 343,
    "question": "Find the simple interest (in ₹) on ₹2500 as a sum borrowed at 6% per year rate of interest for 3 years.",
    "options": [
      "390",
      "490",
      "450",
      "410"
    ],
    "correct": 2,
    "answer": "450",
    "solution": "SI = 2500 × 6 × 3 ÷ 100\n= ₹450",
    "exam": "MTS - 30 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 344,
    "question": "Find the simple interest (in ₹) on ₹3500 as a sum borrowed at 5% per year rate of interest for 5 years.",
    "options": [
      "815",
      "875",
      "915",
      "835"
    ],
    "correct": 1,
    "answer": "875",
    "solution": "SI = 3500 × 5 × 5 ÷ 100\n= ₹875",
    "exam": "MTS - 30 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 345,
    "question": "Sharad invested two equal amounts for 6 years and 3 years at the rate of 7% and 9% per annum, respectively. The sum of their simple interest is ₹1,587. The invested amount (in ₹) by Sharad is:",
    "options": [
      "4,600",
      "4,650",
      "4,550",
      "4,374"
    ],
    "correct": 0,
    "answer": "4,600",
    "solution": "Let each amount be P.\nP × 42% + P × 27% = 0.69P = 1587\nP = ₹2,300\nTotal invested = 2 × 2300 = ₹4,600",
    "exam": "MTS - 30 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 346,
    "question": "Find the simple interest (in ₹) on ₹2000 as a sum borrowed at 9% per year rate of interest for 2 years.",
    "options": [
      "400",
      "320",
      "360",
      "300"
    ],
    "correct": 2,
    "answer": "360",
    "solution": "SI = 2000 × 9 × 2 ÷ 100\n= ₹360",
    "exam": "MTS - 30 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 347,
    "question": "Find the simple interest (in ₹) on ₹3000 as a sum borrowed at 9% per year rate of interest for 3 years.",
    "options": [
      "850",
      "770",
      "750",
      "810"
    ],
    "correct": 3,
    "answer": "810",
    "solution": "SI = 3000 × 9 × 3 ÷ 100\n= ₹810",
    "exam": "MTS - 30 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 348,
    "question": "Find the simple interest (in ₹) on ₹2000 as a sum borrowed at 8% per year rate of interest for 4 years.",
    "options": [
      "680",
      "640",
      "580",
      "600"
    ],
    "correct": 1,
    "answer": "640",
    "solution": "SI = 2000 × 8 × 4 ÷ 100\n= ₹640",
    "exam": "MTS - 4 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 349,
    "question": "Find the simple interest (in ₹) on ₹3500 as a sum borrowed at 5% per year rate of interest for 4 years.",
    "options": [
      "740",
      "640",
      "700",
      "660"
    ],
    "correct": 2,
    "answer": "700",
    "solution": "SI = 3500 × 5 × 4 ÷ 100\n= ₹700",
    "exam": "MTS - 4 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 350,
    "question": "For what sum will the simple interest at 3 3/4 % per annum be ₹210 in 2 1/3 years?",
    "options": [
      "₹2,250",
      "₹1,600",
      "₹2,400",
      "₹1,980"
    ],
    "correct": 2,
    "answer": "₹2,400",
    "solution": "R × T = 15/4 × 7/3 = 35/4\nP = 210 × 100 ÷ (35/4) = 21000 × 4/35\n= ₹2,400",
    "exam": "MTS - 4 Nov 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 351,
    "question": "Find the simple interest (in ₹) on ₹3000 as a sum borrowed at 3% per year rate of interest for 5 years.",
    "options": [
      "390",
      "450",
      "410",
      "490"
    ],
    "correct": 1,
    "answer": "450",
    "solution": "SI = 3000 × 3 × 5 ÷ 100\n= ₹450",
    "exam": "MTS - 4 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 352,
    "question": "If a sum doubles itself on a certain rate of simple interest in 10 years, then at the same rate of interest, the sum will become 4 times itself in:",
    "options": [
      "30 years",
      "40 years",
      "25 years",
      "20 years"
    ],
    "correct": 0,
    "answer": "30 years",
    "solution": "Doubling means interest = 100% of P in 10 years.\n4 times needs interest = 300% of P.\nTime = 3 × 10 = 30 years",
    "exam": "MTS - 4 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 353,
    "question": "Find the simple interest (in ₹) on ₹3000 as a sum borrowed at 5% per year rate of interest for 3 years.",
    "options": [
      "410",
      "390",
      "450",
      "490"
    ],
    "correct": 2,
    "answer": "450",
    "solution": "SI = 3000 × 5 × 3 ÷ 100\n= ₹450",
    "exam": "MTS - 4 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 354,
    "question": "Find the simple interest (in ₹) on ₹2500 as a sum borrowed at 8% per year rate of interest for 3 years.",
    "options": [
      "640",
      "600",
      "560",
      "540"
    ],
    "correct": 1,
    "answer": "600",
    "solution": "SI = P × R × T / 100\n= 2500 × 8 × 3 / 100 = ₹600",
    "exam": "MTS - 4 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 355,
    "question": "Find the simple interest (in ₹) on ₹2500 as a sum borrowed at 6% per year rate of interest for 2 years.",
    "options": [
      "340",
      "300",
      "240",
      "260"
    ],
    "correct": 1,
    "answer": "300",
    "solution": "SI = 2500 × 6 × 2 / 100\n= ₹300",
    "exam": "MTS - 4 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 356,
    "question": "Ram borrowed ₹20,000 at 6% per annum and ₹25,000 at 8% per annum, for the same duration. He had to pay ₹9,600 in all as interest. What is the time period?",
    "options": [
      "4 years",
      "3 years",
      "2 years",
      "5 years"
    ],
    "correct": 1,
    "answer": "3 years",
    "solution": "Interest per year = 1200 + 2000 = ₹3200\nTime = 9600/3200 = 3 years",
    "exam": "MTS - 4 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 357,
    "question": "Find the simple interest (in ₹) on ₹3500 as a sum borrowed at 6% per year rate of interest for 5 years.",
    "options": [
      "1090",
      "1010",
      "1050",
      "990"
    ],
    "correct": 2,
    "answer": "1050",
    "solution": "SI = 3500 × 6 × 5 / 100\n= ₹1050",
    "exam": "MTS - 5 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 358,
    "question": "Find the simple interest (in ₹) on ₹3000 as a sum borrowed at 3% per year rate of interest for 2 years.",
    "options": [
      "140",
      "120",
      "220",
      "180"
    ],
    "correct": 3,
    "answer": "180",
    "solution": "SI = 3000 × 3 × 2 / 100\n= ₹180",
    "exam": "MTS - 5 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 359,
    "question": "Kumar took a loan from a bank at the rate of 9.5% per annum at simple interest. After 6 years he had to pay ₹3,705 as interest only for the period. The principal amount borrowed by him was:",
    "options": [
      "₹5,800",
      "₹2,100",
      "₹8,200",
      "₹6,500"
    ],
    "correct": 3,
    "answer": "₹6,500",
    "solution": "P = SI × 100 / (R × T)\n= 3705 × 100 / (9.5 × 6) = 370500/57 = ₹6,500",
    "exam": "MTS - 5 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 360,
    "question": "Ram borrows a sum of ₹24,000 from his friend Soham on 31 December 2021 on the condition that he will return the same after one year with simple interest at 18% per annum. However, Ram is able to return the money on 1 August 2022. What amount does Ram have to return to Soham?",
    "options": [
      "₹25,520",
      "₹26,250",
      "₹26,520",
      "₹25,250"
    ],
    "correct": 2,
    "answer": "₹26,520",
    "solution": "Period from 31 Dec 2021 to 1 Aug 2022 ≈ 7 months = 7/12 year\nSI = 24000 × 18 × 7 / (100 × 12) = ₹2,520\nAmount = 24000 + 2520 = ₹26,520",
    "exam": "MTS - 5 Nov 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 361,
    "question": "Find the simple interest (in ₹) on ₹3000 as a sum borrowed at 9% per year rate of interest for 5 years.",
    "options": [
      "1310",
      "1390",
      "1350",
      "1290"
    ],
    "correct": 2,
    "answer": "1350",
    "solution": "SI = 3000 × 9 × 5 / 100\n= ₹1350",
    "exam": "MTS - 5 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 362,
    "question": "Find the simple interest (in ₹) on ₹2500 as a sum borrowed at 8% per year rate of interest for 5 years.",
    "options": [
      "1040",
      "1000",
      "960",
      "940"
    ],
    "correct": 1,
    "answer": "1000",
    "solution": "SI = 2500 × 8 × 5 / 100\n= ₹1000",
    "exam": "MTS - 5 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 363,
    "question": "At what rate of simple interest will a sum of money double itself in 12 years?",
    "options": [
      "18%",
      "8 1/3%",
      "12%",
      "16 2/3%"
    ],
    "correct": 1,
    "answer": "8 1/3%",
    "solution": "To double, SI = P\nP = P × R × 12 / 100, so R = 100/12\n= 8 1/3%",
    "exam": "MTS - 5 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 364,
    "question": "Find the simple interest (in ₹) on ₹2500 as a sum borrowed at 9% per year rate of interest for 5 years.",
    "options": [
      "1065",
      "1085",
      "1125",
      "1165"
    ],
    "correct": 2,
    "answer": "1125",
    "solution": "SI = 2500 × 9 × 5 / 100\n= ₹1125",
    "exam": "MTS - 5 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 365,
    "question": "Find the simple interest (in ₹) on ₹3500 as a sum borrowed at 4% per year rate of interest for 5 years.",
    "options": [
      "640",
      "740",
      "660",
      "700"
    ],
    "correct": 3,
    "answer": "700",
    "solution": "SI = 3500 × 4 × 5 / 100\n= ₹700",
    "exam": "MTS - 5 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 366,
    "question": "Find the simple interest (in ₹) on ₹2500 as a sum borrowed at 9% per year rate of interest for 6 years.",
    "options": [
      "1290",
      "1350",
      "1310",
      "1390"
    ],
    "correct": 1,
    "answer": "1350",
    "solution": "SI = 2500 × 9 × 6 / 100\n= ₹1350",
    "exam": "MTS - 7 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 367,
    "question": "A sum of ₹2,380 is lent out into two parts, one at 25% p.a. and another at 20% p.a. If the total annual income is ₹500, find the money (in ₹) lent at 25% rate.",
    "options": [
      "320",
      "560",
      "480",
      "240"
    ],
    "correct": 2,
    "answer": "480",
    "solution": "Let x be lent at 25%\n0.25x + 0.20(2380 − x) = 500\n0.05x = 500 − 476 = 24, so x = ₹480",
    "exam": "MTS - 7 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 368,
    "question": "Find the simple interest (in ₹) on ₹3000 as a sum borrowed at 6% per year rate of interest for 4 years.",
    "options": [
      "680",
      "660",
      "720",
      "760"
    ],
    "correct": 2,
    "answer": "720",
    "solution": "SI = 3000 × 6 × 4 / 100\n= ₹720",
    "exam": "MTS - 7 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 369,
    "question": "At what rate percent per annum on simple interest will ₹760 amount to ₹912 in 5 years?",
    "options": [
      "3%",
      "6%",
      "5%",
      "4%"
    ],
    "correct": 3,
    "answer": "4%",
    "solution": "SI = 912 − 760 = ₹152\nR = 152 × 100 / (760 × 5) = 4%",
    "exam": "MTS - 7 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 370,
    "question": "Find the simple interest (in ₹) on ₹4000 as a sum borrowed at 4% per year rate of interest for 3 years.",
    "options": [
      "480",
      "440",
      "420",
      "520"
    ],
    "correct": 0,
    "answer": "480",
    "solution": "SI = 4000 × 4 × 3 / 100\n= ₹480",
    "exam": "MTS - 7 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 371,
    "question": "Find the simple interest (in ₹) on ₹3000 as a sum borrowed at 6% per year rate of interest for 5 years.",
    "options": [
      "940",
      "860",
      "900",
      "840"
    ],
    "correct": 2,
    "answer": "900",
    "solution": "SI = 3000 × 6 × 5 / 100\n= ₹900",
    "exam": "MTS - 7 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 372,
    "question": "Find the simple interest (in ₹) on ₹3000 as a sum borrowed at 4% per year rate of interest for 3 years.",
    "options": [
      "300",
      "400",
      "360",
      "320"
    ],
    "correct": 2,
    "answer": "360",
    "solution": "SI = P × R × T ÷ 100\n= 3000 × 4 × 3 ÷ 100 = ₹360",
    "exam": "MTS - 7 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 373,
    "question": "Find the simple interest (in ₹) on ₹3500 as a sum borrowed at 3% per year rate of interest for 2 years.",
    "options": [
      "150",
      "250",
      "170",
      "210"
    ],
    "correct": 3,
    "answer": "210",
    "solution": "SI = 3500 × 3 × 2 ÷ 100\n= ₹210",
    "exam": "MTS - 7 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 374,
    "question": "Find the simple interest (in ₹) on ₹3000 as a sum borrowed at 3% per year rate of interest for 4 years.",
    "options": [
      "400",
      "320",
      "360",
      "300"
    ],
    "correct": 2,
    "answer": "360",
    "solution": "SI = 3000 × 3 × 4 ÷ 100\n= ₹360",
    "exam": "MTS - 8 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 375,
    "question": "Rakesh rented out an amount to Samarth for 6 years at simple interest rate. At the end of the 6th year, Samarth paid 8/7 of the amount to Rakesh to clear out the amount. The rate of simple interest per annum was:",
    "options": [
      "2 8/21%",
      "2 7/21%",
      "2 3/20%",
      "2 1/12%"
    ],
    "correct": 0,
    "answer": "2 8/21%",
    "solution": "Amount = 8/7 P, so SI = P/7\nR = SI × 100 ÷ (P × T) = 100 ÷ (7 × 6) = 100/42\n= 50/21 = 2 8/21%",
    "exam": "MTS - 8 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 376,
    "question": "Find the simple interest (in ₹) on ₹2500 as a sum borrowed at 3% per year rate of interest for 6 years.",
    "options": [
      "390",
      "490",
      "410",
      "450"
    ],
    "correct": 3,
    "answer": "450",
    "solution": "SI = 2500 × 3 × 6 ÷ 100\n= ₹450",
    "exam": "MTS - 8 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 377,
    "question": "Find the simple interest (in ₹) on ₹3000 as a sum borrowed at 8% per year rate of interest for 5 years.",
    "options": [
      "1240",
      "1200",
      "1160",
      "1140"
    ],
    "correct": 1,
    "answer": "1200",
    "solution": "SI = 3000 × 8 × 5 ÷ 100\n= ₹1200",
    "exam": "MTS - 8 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 378,
    "question": "The simple interest on a certain sum of money at the rate of 5% per annum for 9 years is ₹1,260. At what rate of interest can the same amount of interest be received on the same sum after 6 years?",
    "options": [
      "8.5%",
      "7.5%",
      "6.5%",
      "8.0%"
    ],
    "correct": 1,
    "answer": "7.5%",
    "solution": "Same interest on the same sum, so R × T stays constant\n5 × 9 = R × 6\nR = 45 ÷ 6 = 7.5%",
    "exam": "MTS - 8 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 379,
    "question": "Find the simple interest (in ₹) on ₹2000 as a sum borrowed at 7% per year rate of interest for 4 years.",
    "options": [
      "500",
      "560",
      "600",
      "520"
    ],
    "correct": 1,
    "answer": "560",
    "solution": "SI = 2000 × 7 × 4 ÷ 100\n= ₹560",
    "exam": "MTS - 8 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 380,
    "question": "Find the simple interest (in ₹) on ₹4000 as a sum borrowed at 3% per year rate of interest for 6 years.",
    "options": [
      "660",
      "720",
      "680",
      "760"
    ],
    "correct": 1,
    "answer": "720",
    "solution": "SI = 4000 × 3 × 6 ÷ 100\n= ₹720",
    "exam": "MTS - 8 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 381,
    "question": "What sum (in ₹) will earn a simple interest of ₹240 in 2 years at 16% per year rate of interest?",
    "options": [
      "750",
      "375",
      "1000",
      "1500"
    ],
    "correct": 0,
    "answer": "750",
    "solution": "P = SI × 100 ÷ (R × T)\n= 240 × 100 ÷ 32 = ₹750",
    "exam": "MTS - 8 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 382,
    "question": "At a certain rate of simple interest, a sum becomes ₹9,430 in 3 years and ₹11,070 in 7 years. Find the sum.",
    "options": [
      "₹8,350",
      "₹8,200",
      "₹7,800",
      "₹8,000"
    ],
    "correct": 1,
    "answer": "₹8,200",
    "solution": "Interest for 4 years = 11070 − 9430 = 1640, so ₹410 per year\nInterest for 3 years = 1230\nSum = 9430 − 1230 = ₹8,200",
    "exam": "MTS - 9 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 383,
    "question": "Find the simple interest (in ₹) on ₹2500 as a sum borrowed at 9% per year rate of interest for 4 years.",
    "options": [
      "940",
      "840",
      "900",
      "860"
    ],
    "correct": 2,
    "answer": "900",
    "solution": "SI = 2500 × 9 × 4 ÷ 100\n= ₹900",
    "exam": "MTS - 9 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 384,
    "question": "Find the simple interest (in ₹) on ₹2500 as a sum borrowed at 7% per year rate of interest for 3 years.",
    "options": [
      "465",
      "565",
      "525",
      "485"
    ],
    "correct": 2,
    "answer": "525",
    "solution": "SI = 2500 × 7 × 3 ÷ 100\n= ₹525",
    "exam": "MTS - 9 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 385,
    "question": "What sum (in ₹) will earn a simple interest of ₹240 in 3 years at 16% per year rate of interest?",
    "options": [
      "250",
      "750",
      "1000",
      "500"
    ],
    "correct": 3,
    "answer": "500",
    "solution": "P = SI × 100 ÷ (R × T)\n= 240 × 100 ÷ 48 = ₹500",
    "exam": "MTS - 9 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 386,
    "question": "Find the simple interest (in ₹) on ₹3000 as a sum borrowed at 9% per year rate of interest for 2 years.",
    "options": [
      "540",
      "580",
      "500",
      "480"
    ],
    "correct": 0,
    "answer": "540",
    "solution": "SI = 3000 × 9 × 2 ÷ 100\n= ₹540",
    "exam": "MTS - 9 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 387,
    "question": "Find the simple interest on ₹36,000 at an annual rate of 22% over an 8 month period.",
    "options": [
      "₹5,275",
      "₹5,290",
      "₹5,280",
      "₹5,270"
    ],
    "correct": 2,
    "answer": "₹5,280",
    "solution": "T = 8/12 = 2/3 year\nSI = 36000 × 22/100 × 2/3\n= ₹5,280",
    "exam": "MTS - 9 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 388,
    "question": "Find the simple interest (in ₹) on ₹3000 as a sum borrowed at 9% per year rate of interest for 6 years.",
    "options": [
      "1660",
      "1580",
      "1620",
      "1560"
    ],
    "correct": 2,
    "answer": "1620",
    "solution": "SI = P × R × T ÷ 100\n= 3000 × 9 × 6 ÷ 100 = ₹1620",
    "exam": "MTS - 9 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 389,
    "question": "Find the simple interest (in ₹) on ₹2000 as a sum borrowed at 8% per year rate of interest for 2 years.",
    "options": [
      "260",
      "320",
      "280",
      "360"
    ],
    "correct": 1,
    "answer": "320",
    "solution": "SI = P × R × T ÷ 100\n= 2000 × 8 × 2 ÷ 100 = ₹320",
    "exam": "MTS - 9 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 390,
    "question": "A specific amount of money is loaned out at a simple interest rate, resulting in ₹15,000 in 2 years and ₹20,000 in 4 years. The rate percentage per annum is:",
    "options": [
      "25%",
      "20%",
      "15%",
      "18%"
    ],
    "correct": 0,
    "answer": "25%",
    "solution": "Interest for 2 years = 20000 − 15000 = ₹5000, so ₹2500 per year\nPrincipal = 15000 − 5000 = ₹10000\nRate = 2500 ÷ 10000 × 100 = 25%",
    "exam": "MTS - 9 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 391,
    "question": "A certain amount is lent at x% p.a. simple interest for 3 years. Instead, if the amount was lent at 3x% p.a. simple interest for 'y' more years, then the simple interest would have been seven times the earlier interest. What is the value of y?",
    "options": [
      "3",
      "4",
      "5",
      "6"
    ],
    "correct": 1,
    "answer": "4",
    "solution": "Earlier SI ∝ x × 3 = 3x\nNew SI ∝ 3x × (3 + y)\n3x(3 + y) = 7 × 3x → 3 + y = 7 → y = 4",
    "exam": "CGL - 21 Jul 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 392,
    "question": "R wants to deposit ₹80,000 in the bank for a year. In his account, the bank gives 12% simple annual interest but charges ₹3,000 as a processing fee for the account. What would be his percentage earnings in the account?",
    "options": [
      "8.75%",
      "9%",
      "8.5%",
      "8.25%"
    ],
    "correct": 3,
    "answer": "8.25%",
    "solution": "Interest = 12% of 80000 = ₹9,600\nNet earning = 9600 − 3000 = ₹6,600\nPercentage = 6600/80000 × 100 = 8.25%",
    "exam": "CGL - 21 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 393,
    "question": "The rate at which a sum becomes four times of itself in 12 years at simple interest will be:",
    "options": [
      "20%",
      "25%",
      "35%",
      "30%"
    ],
    "correct": 1,
    "answer": "25%",
    "solution": "Interest = 4P − P = 3P in 12 years\nRate = 300%/12 = 25% per annum",
    "exam": "CGL - 24 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 394,
    "question": "The simple interest on ₹800 for 6 years at 5.5% per annum is equal to the simple interest on ₹600 at 4% per annum for a certain period of time. The period of time is:",
    "options": [
      "11 years",
      "9 years",
      "12 years",
      "10 years"
    ],
    "correct": 0,
    "answer": "11 years",
    "solution": "SI = 800 × 6 × 5.5/100 = ₹264\n600 × 4 × t/100 = 24t\n24t = 264 → t = 11 years",
    "exam": "CGL - 24 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 395,
    "question": "The interest on a certain deposit at 4.5% p.a. is ₹135 in one year. How much will the additional interest in one year be on the same deposit at 5% p.a.?",
    "options": [
      "₹16",
      "₹15",
      "₹14",
      "₹18"
    ],
    "correct": 1,
    "answer": "₹15",
    "solution": "Deposit = 135/0.045 = ₹3,000\nExtra rate = 0.5%\nAdditional interest = 0.5% of 3000 = ₹15",
    "exam": "CGL - 24 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 396,
    "question": "The time required for a sum of money to amount to three times itself at 8% simple interest p.a. will be:",
    "options": [
      "35 years",
      "25 years",
      "30 years",
      "20 years"
    ],
    "correct": 1,
    "answer": "25 years",
    "solution": "Amount = 3P, so interest = 2P = 200% of P\nTime = 200 ÷ 8 = 25 years",
    "exam": "CGL - 24 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 397,
    "question": "The simple interest on a certain sum at the rate of 12.5% per annum for 6 years is ₹13,500 less than the principal. Find the simple interest.",
    "options": [
      "₹13,500",
      "₹54,000",
      "₹40,000",
      "₹40,500"
    ],
    "correct": 3,
    "answer": "₹40,500",
    "solution": "SI = P × 12.5 × 6/100 = 0.75P\nP − 0.75P = 13500 → P = 54000\nSI = 0.75 × 54000 = ₹40,500",
    "exam": "CGL - 25 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 398,
    "question": "₹8,500 becomes ₹11,050 in 6 years at a certain rate of simple interest. If the rate becomes 1.8 times of itself, the amount of the same principal in 5 years will be:",
    "options": [
      "₹15,625",
      "₹14,350",
      "₹13,550",
      "₹12,325"
    ],
    "correct": 3,
    "answer": "₹12,325",
    "solution": "SI = 11050 − 8500 = 2550 in 6 years → rate = 2550/(8500 × 6) × 100 = 5%\nNew rate = 9%\nSI for 5 years = 8500 × 9 × 5/100 = 3825\nAmount = 8500 + 3825 = ₹12,325",
    "exam": "CGL - 25 Jul 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 399,
    "question": "The rate of simple interest for which ₹9,000 will amount to ₹10,200 in 4 years is:",
    "options": [
      "4 2/3%",
      "7 1/3%",
      "5 1/2%",
      "3 1/3%"
    ],
    "correct": 3,
    "answer": "3 1/3%",
    "solution": "SI = 10200 − 9000 = 1200\nRate = 1200 × 100/(9000 × 4) = 10/3\n= 3 1/3%",
    "exam": "CGL - 25 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 400,
    "question": "S deposits a total of ₹50,000 in two accounts which give 8% and 12% simple interest annually, respectively. After one year, he gets a total ₹5,200. How much money does he deposit in the account with a 12% interest rate?",
    "options": [
      "₹30,000",
      "₹32,000",
      "₹20,000",
      "₹25,000"
    ],
    "correct": 0,
    "answer": "₹30,000",
    "solution": "Let x be at 12%, so 50000 − x at 8%\n0.12x + 0.08(50000 − x) = 5200\n4000 + 0.04x = 5200 → x = ₹30,000",
    "exam": "CGL - 25 Jul 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 401,
    "question": "At what rate percent per annum simple interest, a sum of money triples itself in 16 years?",
    "options": [
      "11.5%",
      "11%",
      "12%",
      "12.5%"
    ],
    "correct": 3,
    "answer": "12.5%",
    "solution": "Tripling means SI = 2P.\n2P = P × R × 16/100, so R = 200/16 = 12.5%.",
    "exam": "CGL - 26 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 402,
    "question": "The interest earned on ₹21,000 in 3 years at simple interest is ₹6,400. What is the rate of interest per annum?",
    "options": [
      "10 5/63 %",
      "10 2/63 %",
      "10 13/63 %",
      "10 10/63 %"
    ],
    "correct": 3,
    "answer": "10 10/63 %",
    "solution": "R = SI × 100/(P × T) = 6400 × 100/(21000 × 3).\n= 640/63 = 10 10/63 %.",
    "exam": "CGL - 26 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 403,
    "question": "What is the present worth of ₹1,100 due in 2 years at 5% simple interest per annum?",
    "options": [
      "₹3,000",
      "₹2,000",
      "₹1,000",
      "₹1,500"
    ],
    "correct": 2,
    "answer": "₹1,000",
    "solution": "Present worth × (1 + 2 × 5/100) = 1100.\nPresent worth = 1100 ÷ 1.1 = ₹1,000.",
    "exam": "CGL - 26 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 404,
    "question": "A sum of money at simple interest amounts to ₹1,200 in 3 years and to ₹1,350 in 4 years. The sum is:",
    "options": [
      "₹650",
      "₹850",
      "₹450",
      "₹750"
    ],
    "correct": 3,
    "answer": "₹750",
    "solution": "Interest for 1 year = 1350 − 1200 = ₹150.\nInterest for 3 years = ₹450.\nSum = 1200 − 450 = ₹750.",
    "exam": "CGL - 26 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 405,
    "question": "Find the simple interest on ₹27,000 at 14 2/3 % per annum for 8 months.",
    "options": [
      "₹2,600",
      "₹2,630",
      "₹2,610",
      "₹2,640"
    ],
    "correct": 3,
    "answer": "₹2,640",
    "solution": "Rate = 44/3 %; time = 8/12 = 2/3 year.\nSI = 27000 × 44/300 × 2/3.\n= 3960 × 2/3 = ₹2,640.",
    "exam": "CGL - 27 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 406,
    "question": "The simple interest on an amount for 6 years at 4% p.a. is ₹7,500 less than the simple interest on the same amount for 11 years. Find the amount.",
    "options": [
      "₹38,000",
      "₹37,500",
      "₹37,000",
      "₹38,500"
    ],
    "correct": 1,
    "answer": "₹37,500",
    "solution": "The extra 5 years give interest of 5 × 4% = 20% of the amount\n20% of P = 7500 → P = ₹37,500",
    "exam": "CGL - 27 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 407,
    "question": "In what time will ₹3,720 amount to ₹5,282.4 at 12% simple interest per annum?",
    "options": [
      "3 years",
      "3 1/2 years",
      "5 1/2 years",
      "5 years"
    ],
    "correct": 1,
    "answer": "3 1/2 years",
    "solution": "Interest = 5282.4 − 3720 = ₹1,562.4\nInterest per year = 12% of 3720 = ₹446.4\nTime = 1562.4 ÷ 446.4 = 3.5 years",
    "exam": "CGL - 27 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 408,
    "question": "A man invested ₹4,500 at 5% per annum and ₹5,500 at 8% per annum simple interest. Both investments were for 4 years each. The amount received from the lower rate of interest is what per cent (rounded off to the nearest integer) of the amount received from the higher rate of interest?",
    "options": [
      "63%",
      "74%",
      "51%",
      "48%"
    ],
    "correct": 1,
    "answer": "74%",
    "solution": "Amount at 5%: 4500 × 1.20 = ₹5,400\nAmount at 8%: 5500 × 1.32 = ₹7,260\n5400/7260 × 100 ≈ 74%",
    "exam": "CHSL - 10 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 409,
    "question": "If the difference between the simple interest and the compound interest for 3 years at the rate of 10% per annum on a certain sum is equal to ₹310, then that sum of money is:",
    "options": [
      "₹8,000",
      "₹9,500",
      "₹12,000",
      "₹10,000"
    ],
    "correct": 3,
    "answer": "₹10,000",
    "solution": "For 3 years: CI − SI = P × (r/100)² × (3 + r/100)\n= P × 0.01 × 3.1 = 0.031P\n0.031P = 310 → P = ₹10,000",
    "exam": "CHSL - 10 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 410,
    "question": "At a certain annual rate (rounded off to the nearest integer) of simple interest, a sum of money becomes nine times its original value in 21 years. By how much does the rate of interest change if the same sum of money has to become 12 times its original value in 25 years?",
    "options": [
      "Decreases by 6%",
      "Increases by 6%",
      "Increases by 8%",
      "Decreases by 8%"
    ],
    "correct": 1,
    "answer": "Increases by 6%",
    "solution": "Nine times means interest = 800% in 21 years → rate = 800/21 ≈ 38%\nTwelve times means interest = 1100% in 25 years → rate = 44%\nChange = 44 − 38 = increase of 6%",
    "exam": "CHSL - 10 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 411,
    "question": "What is the difference between the compound interest on ₹6,400 for 1 year at 5% per annum compounded yearly and half-yearly?",
    "options": [
      "₹8",
      "₹9",
      "₹4",
      "₹7"
    ],
    "correct": 2,
    "answer": "₹4",
    "solution": "Yearly: 5% of 6400 = ₹320\nHalf-yearly: 6400 × (1.025² − 1) = 6400 × 0.050625 = ₹324\nDifference = ₹4",
    "exam": "CHSL - 10 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 412,
    "question": "At what annual rate (rounded off to the nearest integer) of simple interest will a sum of money become five times its initial value in 18 years?",
    "options": [
      "18%",
      "20%",
      "22%",
      "24%"
    ],
    "correct": 2,
    "answer": "22%",
    "solution": "Five times means interest = 400% of the sum\nRate = 400 ÷ 18 ≈ 22.2% ≈ 22%",
    "exam": "CHSL - 10 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 413,
    "question": "In what time will ₹3,20,000 amount to ₹4,05,000 if compounded at 12.5% per annum?",
    "options": [
      "1 year",
      "2 years",
      "3 years",
      "4 years"
    ],
    "correct": 1,
    "answer": "2 years",
    "solution": "12.5% = 1/8, so each year multiplies by 9/8\n405000 ÷ 320000 = 81/64 = (9/8)²\nTime = 2 years",
    "exam": "CHSL - 10 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 414,
    "question": "An amount of ₹P was put at simple interest at a certain rate for 4 years. If it had been put at a 6% higher rate for the same period, it would have fetched ₹600 more interest. What is the value of 2.5P?",
    "options": [
      "₹3,750",
      "₹6,250",
      "₹4,850",
      "₹2,500"
    ],
    "correct": 1,
    "answer": "₹6,250",
    "solution": "Extra interest = P × 6 × 4/100 = 600\n0.24P = 600 → P = 2500\n2.5P = 6250",
    "exam": "CHSL - 10 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 415,
    "question": "Simple interest and compound interest (compounding annually) on a principal at a certain rate of interest for 2 years is Rs.1600 and Rs.1760 respectively. What is the principal?",
    "options": [
      "Rs. 10000",
      "Rs. 7000",
      "Rs. 6000",
      "Rs. 4000"
    ],
    "correct": 3,
    "answer": "Rs. 4000",
    "solution": "SI for one year = 1600 ÷ 2 = 800\nCI − SI = 160 = interest on 800 for one year\nRate = 160/800 × 100 = 20%\nPrincipal = 800 ÷ 0.2 = Rs. 4000",
    "exam": "CHSL - 10 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 416,
    "question": "Rs. 6000 is lent at the annual rate of 10 percent for 2 years. Which of the following statement(s) is/are correct?\nI. Simple interest to be received on this sum is Rs. 1200\nII. Compound Interest (compounding annually) to be received on this sum is Rs. 1260",
    "options": [
      "Statement I is correct",
      "Both statement I and II are correct",
      "Statement II is correct",
      "None of them are correct."
    ],
    "correct": 1,
    "answer": "Both statement I and II are correct",
    "solution": "SI = 6000 × 10 × 2/100 = 1200, so I is true\nCI = 6000 × (1.1² − 1) = 6000 × 0.21 = 1260, so II is true\nBoth are correct",
    "exam": "CHSL - 10 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 417,
    "question": "Nutan received two loan offers, one from a bank and one from an app. The app offered Rs.10,000 for 2 years at 15 percent annual compound interest, and the bank offered the same amount at the same rate and for the same time but at simple interest. Find the difference between the interests.",
    "options": [
      "Rs.400",
      "Rs.375",
      "Rs.250",
      "Rs. 225"
    ],
    "correct": 3,
    "answer": "Rs. 225",
    "solution": "For 2 years, CI − SI = P(r/100)²\n= 10000 × (15/100)² = 10000 × 0.0225 = Rs. 225",
    "exam": "CHSL - 10 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 418,
    "question": "The simple interest on a sum for 5 years is equal to 20 percent of the principal. In how many years will the interest be equal to the principal?",
    "options": [
      "12 years",
      "24 years",
      "25 years",
      "20 years"
    ],
    "correct": 2,
    "answer": "25 years",
    "solution": "20% in 5 years → rate = 4% per year\nInterest = 100% of principal needs 100 ÷ 4 = 25 years",
    "exam": "CHSL - 10 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 419,
    "question": "A man invested ₹4,400 at 10% and ₹7,500 at 8% simple interest. What amount (in ₹) will he get from his investments after 12 years?",
    "options": [
      "24,830",
      "24,380",
      "28,380",
      "28,840"
    ],
    "correct": 1,
    "answer": "24,380",
    "solution": "SI on 4400 = 4400 × 10 × 12/100 = 5280\nSI on 7500 = 7500 × 8 × 12/100 = 7200\nAmount = 4400 + 7500 + 5280 + 7200 = ₹24,380",
    "exam": "CHSL - 11 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 420,
    "question": "A deposited ₹1,56,250 at 8% simple interest for 2 years. How much more money will A have in his account at the end of two years, if at the same rate of interest the sum is invested in compound interest, compounded annually?",
    "options": [
      "₹1,740.90",
      "₹1,000",
      "₹2,000",
      "₹1,540.40"
    ],
    "correct": 1,
    "answer": "₹1,000",
    "solution": "For 2 years, CI − SI = P(r/100)²\n= 1,56,250 × (8/100)² = 1,56,250 × 0.0064\n= ₹1,000",
    "exam": "CHSL - 11 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 421,
    "question": "A sum of ₹12,000 amounts to ₹15,000 in 5 years at the rate of simple interest. What is the rate of interest per annum?",
    "options": [
      "8%",
      "7%",
      "6%",
      "5%"
    ],
    "correct": 3,
    "answer": "5%",
    "solution": "SI = 15,000 − 12,000 = 3,000\nRate = 3000 × 100/(12000 × 5) = 5%",
    "exam": "CHSL - 11 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 422,
    "question": "The simple interest on a sum of money in 6 years at the rate of 15% per annum is ₹1,440 less than the simple interest accrued on the same sum in 9 years at 18% per annum. What is the sum of money (in ₹)?",
    "options": [
      "1,800",
      "2,000",
      "2,700",
      "2,400"
    ],
    "correct": 1,
    "answer": "2,000",
    "solution": "SI rates: 9 × 18 = 162% and 6 × 15 = 90%\nDifference = 72% of P = 1440\nP = ₹2,000",
    "exam": "CHSL - 11 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 423,
    "question": "A sum of ₹10,000 was invested at a rate of 10% per annum for a period of 2 years, compounded half-yearly. Find the compound interest.",
    "options": [
      "₹2,151.0625",
      "₹2,055",
      "₹2,255",
      "₹2,155.0625"
    ],
    "correct": 3,
    "answer": "₹2,155.0625",
    "solution": "Half-yearly rate = 5%, periods = 4\nAmount = 10000 × 1.05⁴ = 12,155.0625\nCI = ₹2,155.0625",
    "exam": "CHSL - 11 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 424,
    "question": "The simple interest accrued on a certain principal is Rs. 1200 in 3 years at the rate of 8% per annum. What would be the compound interest (compounding annually) accrued on twice of that principal at the rate of 10% per annum in 2 years?",
    "options": [
      "Rs. 1,050",
      "Rs. 2,150",
      "Rs. 2,100",
      "Rs. 1,100"
    ],
    "correct": 2,
    "answer": "Rs. 2,100",
    "solution": "Principal = 1200 × 100/(8 × 3) = Rs. 5,000\nTwice = Rs. 10,000\nCI = 10000 × (1.1² − 1) = 10000 × 0.21 = Rs. 2,100",
    "exam": "CHSL - 13 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 425,
    "question": "Rs. 6000 is lent at compound interest (compounded half-yearly) at the rate of 20 percent per annum. What will be the compound interest for 18 months?",
    "options": [
      "Rs. 2036",
      "Rs. 1986",
      "Rs. 1876",
      "Rs. 1825"
    ],
    "correct": 1,
    "answer": "Rs. 1986",
    "solution": "Half-yearly rate = 10%, periods = 18/6 = 3\nAmount = 6000 × (1.1)³ = 6000 × 1.331 = 7986\nCI = 7986 − 6000 = Rs. 1986",
    "exam": "CHSL - 13 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 426,
    "question": "At a certain rate of simple interest, a sum of Rs. 2,000 becomes Rs. 3,120 in two years. What is the annual rate of interest?",
    "options": [
      "33% per annum",
      "34% per annum",
      "30% per annum",
      "28% per annum"
    ],
    "correct": 3,
    "answer": "28% per annum",
    "solution": "SI = 3120 − 2000 = 1120\nRate = (1120 × 100)/(2000 × 2) = 28% per annum",
    "exam": "CHSL - 13 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 427,
    "question": "A certain sum becomes Rs. 1,050 in 5 years and Rs. 1,230 in 8 years at simple interest. What is the sum?",
    "options": [
      "Rs. 950",
      "Rs. 700",
      "Rs. 650",
      "Rs. 750"
    ],
    "correct": 3,
    "answer": "Rs. 750",
    "solution": "SI for 3 years = 1230 − 1050 = 180 ⇒ 60 per year\nSI for 5 years = 300\nSum = 1050 − 300 = Rs. 750",
    "exam": "CHSL - 13 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 428,
    "question": "A money lender lent ₹30,000 in two parts, one at the rate of 8% and the other at 9%. If the total annual simple interest on the amount is ₹2,650, then what is the amount of money lent at the rate of 8%?",
    "options": [
      "₹6,000",
      "₹5,000",
      "₹4,500",
      "₹5,500"
    ],
    "correct": 1,
    "answer": "₹5,000",
    "solution": "Let x be lent at 8%\n0.08x + 0.09(30000 − x) = 2650\n2700 − 0.01x = 2650\nx = ₹5,000",
    "exam": "CHSL - 14 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 429,
    "question": "What sum will become ₹9,826 in 18 months if the rate of interest is 2 1/2% per annum and the interest is compounded half-yearly?",
    "options": [
      "₹9,392.00",
      "₹9,444.00",
      "₹9,512.45",
      "₹9,466.55"
    ],
    "correct": 3,
    "answer": "₹9,466.55",
    "solution": "Half-yearly rate = 1.25%, periods = 3\nP × (1.0125)³ = 9826\n(1.0125)³ ≈ 1.03797\nP = 9826/1.03797 ≈ ₹9,466.55",
    "exam": "CHSL - 14 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 430,
    "question": "A man borrowed a certain sum of money at the rate of 10% per annum simple interest for the first three years and 15% per annum simple interest for the period beyond three years. If he pays a total interest of ₹2,884.50 at the end of 7 years, then the sum of money (in ₹) that he borrowed is:",
    "options": [
      "3,860",
      "3,090",
      "4,550",
      "3,205"
    ],
    "correct": 3,
    "answer": "3,205",
    "solution": "Interest = P × (10% × 3 + 15% × 4) = P × 90%\n0.9P = 2884.50\nP = ₹3,205",
    "exam": "CHSL - 14 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 431,
    "question": "If ₹2,000 is invested at a simple interest rate of 5% per annum and the interest is added to the principal after 10 years, then in how many years will it amount to ₹4,000 at the same rate of interest?",
    "options": [
      "18 2/3 years",
      "16 1/3 years",
      "16 2/3 years",
      "18 1/3 years"
    ],
    "correct": 2,
    "answer": "16 2/3 years",
    "solution": "Interest in 10 years = 2000 × 5% × 10 = ₹1000, new principal = ₹3000\nInterest needed = 4000 − 3000 = ₹1000\nTime = 1000 ÷ (3000 × 5%) = 6 2/3 years\nTotal = 10 + 6 2/3 = 16 2/3 years",
    "exam": "CHSL - 14 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 432,
    "question": "In 't' years, the simple interest earned on a certain amount at the rate of 10% per annum is 5/8th of the principal amount. If the rate of interest is made three-fourth of 10% and the simple interest remains the same, which of the following statements is true about the changed value of time?",
    "options": [
      "It remains the same as 't'.",
      "It becomes three-fourth of the time 't'.",
      "It increases to 8 1/3 years.",
      "It decreases to 5 1/2 years."
    ],
    "correct": 2,
    "answer": "It increases to 8 1/3 years.",
    "solution": "SI = 5/8 P = 62.5% of P\nAt 10%: t = 62.5 ÷ 10 = 6.25 years\nNew rate = 7.5%: time = 62.5 ÷ 7.5 = 8 1/3 years",
    "exam": "CHSL - 14 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 433,
    "question": "A person lent Rs.12,000 to B for 3 years and Rs.10,000 to C for 4 years on simple interest at the same rate of interest and received Rs 6,080 in all from both of them as interest. What is the annual rate of interest?",
    "options": [
      "15 percent",
      "8 percent",
      "11 percent",
      "5 percent"
    ],
    "correct": 1,
    "answer": "8 percent",
    "solution": "Interest = (12000 × 3 + 10000 × 4) × r/100\n= 76000 × r/100 = 6080\nr = 8 percent",
    "exam": "CHSL - 14 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 434,
    "question": "At what rate of compound interest (compounding annually) per annum will a sum of Rs.1,000 become Rs.1,060.90 in 2 years?",
    "options": [
      "2% per annum",
      "4% per annum",
      "3% per annum",
      "5% per annum"
    ],
    "correct": 2,
    "answer": "3% per annum",
    "solution": "(1 + r/100)² = 1060.90/1000 = 1.0609\n1 + r/100 = 1.03\nr = 3% per annum",
    "exam": "CHSL - 14 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 435,
    "question": "A person invested a total sum of Rs. 15,500 in three different schemes of simple interest at the annual rate of 4 percent, 6 percent and 10 percent. At the end of one year he got same interest in all three schemes. What is the sum invested at the rate of 6 percent?",
    "options": [
      "Rs. 5400",
      "Rs. 5000",
      "Rs. 5500",
      "Rs. 6500"
    ],
    "correct": 1,
    "answer": "Rs. 5000",
    "solution": "Equal interest means 4a = 6b = 10c\na : b : c = 1/4 : 1/6 : 1/10 = 15 : 10 : 6\nTotal parts = 31, one part = 15500 ÷ 31 = 500\nSum at 6% = 10 × 500 = Rs. 5000",
    "exam": "CHSL - 14 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 436,
    "question": "The difference between simple interest on a certain sum at the annual rate of 8 percent for 5 years and 6 years is Rs. 26. What is the sum?",
    "options": [
      "Rs. 325",
      "Rs. 240",
      "Rs. 290",
      "Rs. 360"
    ],
    "correct": 0,
    "answer": "Rs. 325",
    "solution": "The difference is one year's simple interest\n8% of P = 26\nP = 26 × 100/8 = Rs. 325",
    "exam": "CHSL - 15 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 437,
    "question": "At a certain sum of money with the interest rate of 6% per annum for 4 years, the simple interest is Rs. 4500. Find the compound interest (compounding annually) of 2 years at the same sum when the rate of interest is 4% per annum.",
    "options": [
      "Rs.1,530",
      "Rs.1,430",
      "Rs.1,830",
      "Rs.1,560"
    ],
    "correct": 0,
    "answer": "Rs.1,530",
    "solution": "Principal = 4500 × 100/(6 × 4) = Rs. 18750\nCI for 2 years at 4% = 18750 × (1.04² − 1)\n= 18750 × 0.0816 = Rs. 1530",
    "exam": "CHSL - 15 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 438,
    "question": "Rs. P are invested at 5% per annum of simple interest. After T years an interest of Rs.82 is earned and the amount becomes Rs.902. What is the value of T?",
    "options": [
      "4 years",
      "1 year",
      "3 years",
      "2 years"
    ],
    "correct": 3,
    "answer": "2 years",
    "solution": "P = 902 − 82 = Rs. 820\n820 × 5 × T/100 = 82\n41T = 82, so T = 2 years",
    "exam": "CHSL - 15 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 439,
    "question": "Rajeev invested Rs.3,000 for 2 years at compound interest (compounded annually) in a company which paid him interest of Rs.1,320. What will be the annual rate of interest at which Rajeev invested his money?",
    "options": [
      "30 percent",
      "24 percent",
      "16 percent",
      "20 percent"
    ],
    "correct": 3,
    "answer": "20 percent",
    "solution": "Amount = 3000 + 1320 = 4320\n(1 + r)² = 4320/3000 = 1.44\n1 + r = 1.2, so r = 20%",
    "exam": "CHSL - 15 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 440,
    "question": "What amount a man would have received on a principal of Rs.7,500 after two years at simple interest at the rate of 7 per cent per annum?",
    "options": [
      "Rs.8,400",
      "Rs.8,550",
      "Rs.7,600",
      "Rs.7,400"
    ],
    "correct": 1,
    "answer": "Rs.8,550",
    "solution": "SI = 7500 × 7 × 2/100 = 1050.\nAmount = 7500 + 1050 = Rs.8,550.",
    "exam": "CHSL - 16 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 441,
    "question": "A sum of Rs.3000 is invested in a simple interest scheme. The rate of interest in this scheme is 10 percent per annum. If an interest of Rs.1200 is received, then for how many months was the sum invested?",
    "options": [
      "36 months",
      "30 months",
      "48 months",
      "40 months"
    ],
    "correct": 2,
    "answer": "48 months",
    "solution": "Interest per year = 10% of 3000 = 300.\nTime = 1200/300 = 4 years = 48 months.",
    "exam": "CHSL - 16 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 442,
    "question": "A person took a loan of Rs.8000 at compound interest at the rate of 20 percent per annum. If the interest is compounded half-yearly, then what amount will be paid after 1.5 years?",
    "options": [
      "Rs.11488",
      "Rs.10648",
      "Rs.9865",
      "Rs.10825"
    ],
    "correct": 1,
    "answer": "Rs.10648",
    "solution": "Half-yearly rate = 10%, number of periods = 3.\nAmount = 8000 × 1.1³ = 8000 × 1.331 = Rs.10648.",
    "exam": "CHSL - 16 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 443,
    "question": "A sum becomes 1.96 times of itself in 2 years when invested at compound interest (compounding annually). What is the annual rate of interest?",
    "options": [
      "20 percent",
      "25 percent",
      "40 percent",
      "30 percent"
    ],
    "correct": 2,
    "answer": "40 percent",
    "solution": "(1 + r)² = 1.96, so 1 + r = 1.4.\nRate = 40 percent.",
    "exam": "CHSL - 16 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 444,
    "question": "The simple interest on a sum of ₹7,400 for 36 months is ₹888. What is the rate percentage of interest per annum?",
    "options": [
      "3%",
      "8%",
      "5%",
      "4%"
    ],
    "correct": 3,
    "answer": "4%",
    "solution": "Time = 3 years.\nRate = 888 × 100/(7400 × 3) = 88800/22200 = 4%.",
    "exam": "CHSL - 17 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 445,
    "question": "The difference between the simple and compound interest on a certain sum of money at an 8% rate of interest per annum for two years is ₹56. Find the sum.",
    "options": [
      "₹8,750",
      "₹7,058",
      "₹7,805",
      "₹8,057"
    ],
    "correct": 0,
    "answer": "₹8,750",
    "solution": "For 2 years, CI − SI = P × (r/100)².\n56 = P × 0.0064.\nP = ₹8,750.",
    "exam": "CHSL - 17 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 446,
    "question": "Compound interest on a certain sum of money invested for 1.5 years at the rate of 10% per annum, compounded half yearly is ₹5,044. What is the sum?",
    "options": [
      "₹32,000",
      "₹37,044",
      "₹33,000",
      "₹22,000"
    ],
    "correct": 0,
    "answer": "₹32,000",
    "solution": "Half-yearly: rate 5% per period, 3 periods\nAmount factor = 1.05³ = 1.157625, so CI = 0.157625 × P\n0.157625 × P = 5044\nP = ₹32,000",
    "exam": "CHSL - 17 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 447,
    "question": "The sum of money at simple interest amounts to ₹750 in 3 years and to ₹825 in 4 years. The sum is:",
    "options": [
      "₹475",
      "₹500",
      "₹550",
      "₹525"
    ],
    "correct": 3,
    "answer": "₹525",
    "solution": "SI for 1 year = 825 − 750 = ₹75\nSI for 3 years = ₹225\nSum = 750 − 225 = ₹525",
    "exam": "CHSL - 17 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 448,
    "question": "A man borrows ₹4,000 from a bank at 10% per annum simple interest and clears the debt in three years. If the installments paid at the end of the first, and second year to clear the debt are ₹1,500, and ₹2,500, respectively, what amount (in ₹) should be paid at the end of the third year to clear the debt?",
    "options": [
      "700",
      "650",
      "500",
      "550"
    ],
    "correct": 1,
    "answer": "650",
    "solution": "Amount due after 3 years = 4000 + 4000 × 10% × 3 = ₹5200\nValue of ₹1500 at end of year 3 = 1500 + 1500 × 10% × 2 = ₹1800\nValue of ₹2500 at end of year 3 = 2500 + 250 = ₹2750\nLast payment = 5200 − 1800 − 2750 = ₹650",
    "exam": "CHSL - 17 Aug 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 449,
    "question": "If a sum of money at simple interest becomes 45 times in 110 years, then in how many years will that sum become 23 times?",
    "options": [
      "48",
      "60",
      "55",
      "50"
    ],
    "correct": 2,
    "answer": "55",
    "solution": "Becoming 45 times means SI = 44 × P in 110 years\nBecoming 23 times needs SI = 22 × P\nTime = 110 × 22/44 = 55 years",
    "exam": "CHSL - 17 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 450,
    "question": "The compound interest accrued on a sum of ₹20,000 at the end of 2 years compounded annually is ₹2,050. Find the compound interest at the end of the 3rd year.",
    "options": [
      "₹3,153.50",
      "₹2,852.50",
      "₹3,152.50",
      "₹3,154.50"
    ],
    "correct": 2,
    "answer": "₹3,152.50",
    "solution": "2050/20000 = 0.1025 = 1.05² − 1, so rate = 5%\nAmount after 3 years = 20000 × 1.05³ = ₹23,152.50\nCI = ₹3,152.50",
    "exam": "CHSL - 17 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 451,
    "question": "A sum of Rs. 3000 becomes Rs. 6000 when invested in a scheme of simple interest. If the annual rate of interest and the number of years for which the sum was invested are same, then what is the annual rate of interest?",
    "options": [
      "5 percent",
      "20 percent",
      "10 percent",
      "15 percent"
    ],
    "correct": 2,
    "answer": "10 percent",
    "solution": "SI = 6000 − 3000 = 3000 = P, so R × T = 100\nR = T, so R² = 100\nR = 10%",
    "exam": "CHSL - 17 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 452,
    "question": "What is the compound interest for 1 year on a sum of Rs. 18000 at the annual rate of 20 percent per annum compounding half yearly?",
    "options": [
      "Rs. 3780",
      "Rs. 2450",
      "Rs. 4500",
      "Rs. 3650"
    ],
    "correct": 0,
    "answer": "Rs. 3780",
    "solution": "Half-yearly: 10% per period, 2 periods\nCI = 18000 × (1.1² − 1) = 18000 × 0.21\n= Rs. 3780",
    "exam": "CHSL - 17 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 453,
    "question": "A sum amounts to Rs. 6580 in 2 years and amounts to Rs. 7896 in 3 years on compound interest (compounding annually) at the same rate of interest. What is the annual rate of interest?",
    "options": [
      "30 percent",
      "40 percent",
      "15 percent",
      "20 percent"
    ],
    "correct": 3,
    "answer": "20 percent",
    "solution": "Interest in year 3 = 7896 − 6580 = 1316 on 6580\nRate = 1316/6580 × 100 = 20%",
    "exam": "CHSL - 17 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 454,
    "question": "What will be the difference between the interest on a sum of Rs.2,000 at 7% per annum for 3 years and that on a sum of Rs.3,200 at 6% per annum for 2 years?",
    "options": [
      "Rs.36",
      "Rs.44",
      "Rs.30",
      "Rs.40"
    ],
    "correct": 0,
    "answer": "Rs.36",
    "solution": "Simple interest on 2000 = 2000 × 7 × 3/100 = 420\nSimple interest on 3200 = 3200 × 6 × 2/100 = 384\nDifference = Rs. 36",
    "exam": "CHSL - 20 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 455,
    "question": "A certain sum becomes 4 times of itself in 5 years at a rate of simple interest. In 15 years it will become how many times of itself at the same rate of simple interest?",
    "options": [
      "12",
      "10",
      "9",
      "8"
    ],
    "correct": 1,
    "answer": "10",
    "solution": "Interest in 5 years = 3 × principal\nInterest in 15 years = 9 × principal\nAmount = 1 + 9 = 10 times",
    "exam": "CHSL - 20 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 456,
    "question": "The difference between the compound interest (compounding half yearly) for 1 year and the simple interest for 1 year on a certain sum lent out at the annual rate of 10 percent is Rs. 25. What is the sum?",
    "options": [
      "Rs. 12000",
      "Rs. 6000",
      "Rs. 8000",
      "Rs. 10000"
    ],
    "correct": 3,
    "answer": "Rs. 10000",
    "solution": "Half-yearly: rate 5% for 2 periods\nCI − SI = P × (5/100)² = P/400\nP/400 = 25, so P = Rs. 10000",
    "exam": "CHSL - 20 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 457,
    "question": "A sum of Rs.4,000 becomes Rs.4,960 in 4 years at simple interest. If the rate of interest becomes 1.5 times of itself, then how much this sum will become after 4 years?",
    "options": [
      "Rs.5,440",
      "Rs.5,680",
      "Rs.5,280",
      "Rs.4,890"
    ],
    "correct": 0,
    "answer": "Rs.5,440",
    "solution": "SI = 960 in 4 years, so rate = 960 × 100 ÷ (4000 × 4) = 6%\nNew rate = 9%\nNew SI = 4000 × 9 × 4 ÷ 100 = 1440\nAmount = 4000 + 1440 = Rs.5,440",
    "exam": "CHSL - 20 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 458,
    "question": "A sum of money becomes three times of itself at the rate of 10 percent per annum on simple interest. Which of the following statement(s) is/are correct?\nI. It will become 5 times of itself at the rate of 20 percent per annum on simple interest in the same time period.\nII. It will become 7 times of itself at the rate of 30 percent per annum on simple interest in the same time period.",
    "options": [
      "Only II",
      "Neither I nor II",
      "Only I",
      "Both I and II"
    ],
    "correct": 3,
    "answer": "Both I and II",
    "solution": "SI = 2P at 10%, so time = 20 years\nAt 20% for 20 years: SI = 4P, amount = 5P, so I is correct\nAt 30% for 20 years: SI = 6P, amount = 7P, so II is correct",
    "exam": "CHSL - 21 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 459,
    "question": "In how much time will a sum of Rs. 12500 amounts to Rs. 20000 at the rate of 8 percent per annum at simple interest?",
    "options": [
      "10 years",
      "7.5 years",
      "8 years",
      "12.5 years"
    ],
    "correct": 1,
    "answer": "7.5 years",
    "solution": "SI = 20000 − 12500 = 7500\nSI per year = 8% of 12500 = 1000\nTime = 7500 ÷ 1000 = 7.5 years",
    "exam": "CHSL - 21 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 460,
    "question": "A man borrows a sum of Rs.12,000 which amounts to Rs.13,200 in 2 years on simple interest. What would have been the amount if the rate of interest was doubled?",
    "options": [
      "Rs.13,400",
      "Rs.14,400",
      "Rs.12,400",
      "Rs.14,000"
    ],
    "correct": 1,
    "answer": "Rs.14,400",
    "solution": "SI = 13200 − 12000 = 1200\nDoubling the rate doubles the SI to 2400\nAmount = 12000 + 2400 = Rs.14,400",
    "exam": "CHSL - 21 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 461,
    "question": "A person borrows Rs. 20000 at the rate of 6 percent per annum on simple interest for 3 years. He immediately lends it to another person at the rate of 8.5 percent per annum on simple interest for 3 years. What is the value of gain per year?",
    "options": [
      "Rs. 1500",
      "Rs. 500",
      "Rs. 800",
      "Rs. 200"
    ],
    "correct": 1,
    "answer": "Rs. 500",
    "solution": "Rate difference = 8.5% − 6% = 2.5%\nGain per year = 2.5% of 20000 = Rs. 500",
    "exam": "CHSL - 21 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 462,
    "question": "Ravi borrowed some money at the rate of 5% per annum for the first three years, 8% per annum for the next two years, and 10% per annum for the period beyond 5 years. If he paid a total simple interest of ₹12,750 at the end of 7 years, then how much money did he borrow?",
    "options": [
      "₹25,000",
      "₹26,000",
      "₹27,000",
      "₹24,000"
    ],
    "correct": 0,
    "answer": "₹25,000",
    "solution": "Total rate = 3 × 5 + 2 × 8 + 2 × 10 = 51%\nPrincipal = 12750 × 100/51 = ₹25,000",
    "exam": "CHSL - 7 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 463,
    "question": "What will be the present value of ₹13,230 due two years hence, when the interest is compounded at the rate of 5% per annum?",
    "options": [
      "₹13,000",
      "₹10,500",
      "₹11,500",
      "₹12,000"
    ],
    "correct": 3,
    "answer": "₹12,000",
    "solution": "PV = 13230/(1.05)²\n= 13230/1.1025 = ₹12,000",
    "exam": "CHSL - 7 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 464,
    "question": "Akhilesh invested a certain sum which amounted to ₹82,000 in 2 years at 6% per annum compound interest, compounded annually. What was the sum invested (in ₹) by Akhilesh? (round off to the nearest integer)",
    "options": [
      "73,980",
      "72,680",
      "72,980",
      "70,980"
    ],
    "correct": 2,
    "answer": "72,980",
    "solution": "P = 82000/(1.06)²\n= 82000/1.1236 ≈ 72,979.7\n≈ ₹72,980",
    "exam": "CHSL - 7 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 465,
    "question": "Kalyan invested ₹12,000 for two years, in which interest was compounded at the rate of 5% in the first year and 10% in the second year. What will be the compound interest (in ₹) at the end of two years?",
    "options": [
      "1,920",
      "1,860",
      "1,880",
      "1,900"
    ],
    "correct": 1,
    "answer": "1,860",
    "solution": "Amount = 12000 × 1.05 × 1.10 = 13860\nCI = 13860 − 12000 = ₹1,860",
    "exam": "CHSL - 7 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 466,
    "question": "A person invested a certain sum at 12% simple interest and another sum at 10% simple interest. He received an annual interest of ₹130. However, if he had interchanged the invested sums, he would have received ₹4 more as interest. How much did he originally invest at 12% simple interest?",
    "options": [
      "₹500",
      "₹600",
      "₹650",
      "₹560"
    ],
    "correct": 0,
    "answer": "₹500",
    "solution": "0.12a + 0.10b = 130 and 0.10a + 0.12b = 134\nAdding: 0.22(a + b) = 264, so a + b = 1200\nSubtracting: 0.02(a − b) = −4, so a − b = −200\na = ₹500",
    "exam": "CHSL - 7 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 467,
    "question": "Radha deposited ₹1,60,000 at a 10% rate of compound interest per annum for two years. If the interest is compounded semi-annually, then what is the compound interest (in ₹)?",
    "options": [
      "16,400",
      "34,481",
      "74,256",
      "33,600"
    ],
    "correct": 1,
    "answer": "34,481",
    "solution": "Rate 5% per half-year for 4 periods\nAmount = 160000 × (1.05)⁴ = 194481\nCI = ₹34,481",
    "exam": "CHSL - 7 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 468,
    "question": "If a sum of money becomes ₹6,000 in 3 years and ₹10,500 in 7 years and 6 months at the same rate of simple interest, then what is the rate of interest?",
    "options": [
      "33 1/3 %",
      "25 1/2 %",
      "45 2/3 %",
      "66 1/3 %"
    ],
    "correct": 0,
    "answer": "33 1/3 %",
    "solution": "SI for 4.5 years = 10500 − 6000 = 4500, so ₹1000 per year\nPrincipal = 6000 − 3 × 1000 = 3000\nRate = 1000/3000 × 100 = 33 1/3 %",
    "exam": "CHSL - 7 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 469,
    "question": "Find the compound interest on ₹10,000 for 1 1/2 years at 20% per annum, interest is payable half-yearly.",
    "options": [
      "₹3,315",
      "₹3,310",
      "₹3,305",
      "₹3,320"
    ],
    "correct": 1,
    "answer": "₹3,310",
    "solution": "Rate 10% per half-year for 3 periods\nAmount = 10000 × (1.1)³ = 13310\nCI = ₹3,310",
    "exam": "CHSL - 8 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 470,
    "question": "What is the amount (in ₹) of debt that will be discharged in 6 equal instalments of ₹800 each, if the debt is due in 6 years at 5% per annum?",
    "options": [
      "6,600",
      "7,500",
      "8,000",
      "5,400"
    ],
    "correct": 3,
    "answer": "5,400",
    "solution": "At simple interest, instalments paid early earn interest until the due date\nInterest = 800 × 5% × (5 + 4 + 3 + 2 + 1 + 0) = 40 × 15 = 600\nDebt = 6 × 800 + 600 = ₹5,400",
    "exam": "CHSL - 8 Aug 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 471,
    "question": "What is the approximate present value (in ₹ lakh) of an income of ₹2.1 lakh to be received after 2 years if the rate of interest is 5%?",
    "options": [
      "1.815",
      "1.975",
      "1.725",
      "1.905"
    ],
    "correct": 3,
    "answer": "1.905",
    "solution": "Present value = amount ÷ (1 + r/100)^n\n= 2.1 ÷ (1.05)² = 2.1 ÷ 1.1025\n≈ 1.905 lakh",
    "exam": "CHSL - 8 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 472,
    "question": "On a sum of money for 2 years compound interest and simple interest are ₹550 and ₹500. Find the rate of interest (in per annum).",
    "options": [
      "40%",
      "10%",
      "20%",
      "30%"
    ],
    "correct": 2,
    "answer": "20%",
    "solution": "SI for 1 year = 500 ÷ 2 = 250\nCI − SI = 50 is interest on 250 for 1 year\nRate = 50/250 × 100 = 20%",
    "exam": "CHSL - 8 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 473,
    "question": "Basanthi deposited ₹50,000 in a co-operative bank which is giving compound interest at the rate of 10% per annum. What will be her interest in the 3rd year?",
    "options": [
      "₹66,550",
      "₹6,050",
      "₹5,050",
      "₹10,050"
    ],
    "correct": 1,
    "answer": "₹6,050",
    "solution": "Amount after 2 years = 50000 × 1.1² = ₹60,500\nInterest in 3rd year = 10% of 60,500 = ₹6,050",
    "exam": "CHSL - 8 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 474,
    "question": "If the simple interest on ₹2,500 is more than the interest on ₹1,500 by ₹360 in 3 years, then find the rate of interest per annum.",
    "options": [
      "11%",
      "9%",
      "10%",
      "12%"
    ],
    "correct": 3,
    "answer": "12%",
    "solution": "The extra ₹360 is SI on ₹1,000 for 3 years\n360 = 1000 × r × 3/100\nr = 12%",
    "exam": "CHSL - 8 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 475,
    "question": "Simple interest on a certain sum is one-fourth of the sum and the interest rate per annum is four times the number of years. If the rate of interest increases by 2%, then how much will the simple interest (in ₹) be on ₹3,600 for 6 years?",
    "options": [
      "2,562",
      "2,514",
      "2,642",
      "2,592"
    ],
    "correct": 3,
    "answer": "2,592",
    "solution": "R × T/100 = 1/4 with R = 4T, so 4T² = 25, T = 2.5 and R = 10%\nNew rate = 12%\nSI = 3600 × 12 × 6/100 = ₹2,592",
    "exam": "CHSL - 9 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 476,
    "question": "The difference between the simple interest and the compound interest on a certain amount at 9% per annum for two years is ₹162, what is the principal?",
    "options": [
      "₹19700",
      "₹19000",
      "₹20000",
      "₹19500"
    ],
    "correct": 2,
    "answer": "₹20000",
    "solution": "For 2 years, CI − SI = P × (r/100)²\n162 = P × 0.0081\nP = ₹20,000",
    "exam": "CHSL - 9 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 477,
    "question": "A money-lender claims he lends money at a simple rate of interest of 8% per annum. But he cleverly includes the interest amount in the principal when he calculates it every six months. The effective rate of interest becomes:",
    "options": [
      "8.16%",
      "8.2%",
      "8.8%",
      "8.25%"
    ],
    "correct": 0,
    "answer": "8.16%",
    "solution": "This is 4% compounded every half year\nAmount on 100 after 1 year = 100 × 1.04² = 108.16\nEffective rate = 8.16%",
    "exam": "CHSL - 9 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 478,
    "question": "What is the present value of ₹9,360 at an interest rate 20% at the end of two years compounded annually?",
    "options": [
      "₹6,400",
      "₹6,450",
      "₹6,500",
      "₹6,550"
    ],
    "correct": 2,
    "answer": "₹6,500",
    "solution": "Present value = 9360/(1.2)².\n= 9360/1.44 = ₹6,500.",
    "exam": "CHSL - 9 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 479,
    "question": "How long will it take for a sum of ₹450 to accumulate ₹81 in interest at a simple interest rate of 4.5% per annum?",
    "options": [
      "4.5 years",
      "4 years",
      "3 years",
      "3.5 years"
    ],
    "correct": 1,
    "answer": "4 years",
    "solution": "SI = P × R × T/100, so 81 = 450 × 4.5 × T/100.\n81 = 20.25T, so T = 4 years.",
    "exam": "CHSL - 9 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 480,
    "question": "The simple interest (in ₹, rounded off to the tens place) on ₹12,300 from 22 May 1993 to 2 August 1993 (both days are included) at the rate of 12% per annum is:",
    "options": [
      "300",
      "200",
      "250",
      "350"
    ],
    "correct": 0,
    "answer": "300",
    "solution": "Days: May 10 + June 30 + July 31 + August 2 = 73 days = 1/5 year.\nSI = 12300 × 12 × (1/5)/100 = 295.2.\nRounded to the tens: ₹300.",
    "exam": "CHSL - 9 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 481,
    "question": "What will be the compound interest on Rs.14,000 for 2 years at the rate of 10% per annum compounded annually?",
    "options": [
      "Rs.1,490",
      "Rs.6,940",
      "Rs.3,490",
      "Rs.2,940"
    ],
    "correct": 3,
    "answer": "Rs.2,940",
    "solution": "Amount = 14000 × 1.1² = 16940.\nCI = 16940 − 14000 = Rs.2,940.",
    "exam": "CHSL - 9 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 482,
    "question": "A sum of money at simple interest amounts to Rs.403 in 3 years at the rate of 10% per annum. What is the value of the sum?",
    "options": [
      "Rs.400",
      "Rs.380",
      "Rs.310",
      "Rs.345"
    ],
    "correct": 2,
    "answer": "Rs.310",
    "solution": "Amount = P(1 + 3 × 10/100) = 1.3P.\n1.3P = 403, so P = Rs.310.",
    "exam": "CHSL - 9 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 483,
    "question": "1/2 of a certain sum is lent at 20 percent rate of interest. 2/5 of the remaining sum is lent at 25 percent rate of interest. The remaining sum is lent at 10 percent rate of interest. If the simple interest received on the total sum for 2 years is Rs. 360, then what is the sum?",
    "options": [
      "Rs. 1200",
      "Rs. 800",
      "Rs. 1000",
      "Rs. 1400"
    ],
    "correct": 2,
    "answer": "Rs. 1000",
    "solution": "Let sum = x. Parts: x/2 at 20%, x/5 at 25%, 3x/10 at 10%.\nYearly interest = 0.1x + 0.05x + 0.03x = 0.18x.\n2 years: 0.36x = 360, so x = Rs. 1000.",
    "exam": "CHSL - 9 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 484,
    "question": "Compound interest (compounding annually) on a sum for 2 years is Rs. 4180. If rate of interest is 20 percent per annum, then what is the sum?",
    "options": [
      "Rs. 8800",
      "Rs. 9800",
      "Rs. 9500",
      "Rs. 8500"
    ],
    "correct": 2,
    "answer": "Rs. 9500",
    "solution": "CI factor for 2 years = 1.2² − 1 = 0.44\n0.44P = 4180\nP = Rs. 9500",
    "exam": "CHSL - 9 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 485,
    "question": "After 55 years, a sum invested at simple interest at the rate of r percent becomes twice of itself. What is the value of 'r'?",
    "options": [
      "17/20%",
      "11/30%",
      "13/15%",
      "20/11%"
    ],
    "correct": 3,
    "answer": "20/11%",
    "solution": "Doubling means SI = principal\nP × r × 55/100 = P\nr = 100/55 = 20/11%",
    "exam": "MTS - 10 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 486,
    "question": "The difference between compound interest and simple interest on an amount of Rs. 14,400 for 2 years is Rs. 3600. Find the rate of interest.",
    "options": [
      "30%",
      "35%",
      "10%",
      "50%"
    ],
    "correct": 3,
    "answer": "50%",
    "solution": "For 2 years, CI − SI = P × (r/100)²\n14400 × r²/10000 = 3600\nr² = 2500, so r = 50%",
    "exam": "MTS - 10 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 487,
    "question": "A sum of money at simple interest amounts to Rs. 212 in 2 years and to Rs. 224 in 4 years. The sum is:",
    "options": [
      "Rs. 400",
      "Rs. 200",
      "Rs. 100",
      "Rs. 500"
    ],
    "correct": 1,
    "answer": "Rs. 200",
    "solution": "Interest for 2 years = 224 − 212 = 12\nSum = 212 − 12 = Rs. 200",
    "exam": "MTS - 10 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 488,
    "question": "The difference between compound interest and simple interest on Rs. x at 25% per annum for 2 years is Rs. 325. Find the value of x.",
    "options": [
      "Rs. 5200",
      "Rs. 4000",
      "Rs. 5300",
      "Rs. 2400"
    ],
    "correct": 0,
    "answer": "Rs. 5200",
    "solution": "For 2 years, CI − SI = x × (25/100)² = x/16\nx/16 = 325\nx = Rs. 5200",
    "exam": "MTS - 10 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 489,
    "question": "In how many least number of complete years will a sum of money become more than four times of itself at the rate of 14 percent per annum on simple interest?",
    "options": [
      "20 years",
      "25 years",
      "29 years",
      "22 years"
    ],
    "correct": 3,
    "answer": "22 years",
    "solution": "Amount > 4P means SI > 3P, i.e. more than 300% of P\n14 × t > 300, t > 21.43\nLeast whole number of years = 22",
    "exam": "MTS - 10 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 490,
    "question": "A sum of Rs. 500 becomes Rs. 580 at simple interest in 2 years. In how many years will the sum of Rs. 650 amount to Rs. 858 at the same rate of simple interest?",
    "options": [
      "4 years",
      "8 years",
      "5 years",
      "6 years"
    ],
    "correct": 0,
    "answer": "4 years",
    "solution": "SI = 80 in 2 years on 500, rate = 80/(500 × 2) × 100 = 8%\nSI needed = 858 − 650 = 208\nYearly SI on 650 = 52\nTime = 208 ÷ 52 = 4 years",
    "exam": "MTS - 10 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 491,
    "question": "The difference in simple interest on a certain sum at 6% per annum for 5 years and 5% per annum for 4 years is Rs. 422. Find the sum.",
    "options": [
      "Rs. 2570",
      "Rs. 4220",
      "Rs. 6500",
      "Rs. 1990"
    ],
    "correct": 1,
    "answer": "Rs. 4220",
    "solution": "Interest rates over the periods: 6 × 5 = 30%, 5 × 4 = 20%\nDifference = 10% of sum = 422\nSum = Rs. 4220",
    "exam": "MTS - 11 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 492,
    "question": "A sum becomes Rs. 27720 in 7 years at the rate of 14 percent per annum on simple interest. What is the sum?",
    "options": [
      "Rs. 13000",
      "Rs. 14700",
      "Rs. 15000",
      "Rs. 14000"
    ],
    "correct": 3,
    "answer": "Rs. 14000",
    "solution": "Total interest = 14 × 7 = 98% of sum\nAmount = 198% of sum = 27720\nSum = 27720 ÷ 1.98 = Rs. 14000",
    "exam": "MTS - 11 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 493,
    "question": "A person lent certain sum of money at the rate of 6 percent per annum on simple interest and the interest received in 13 years is Rs. 220 less than the sum lent. What is the sum lent?",
    "options": [
      "Rs. 1000",
      "Rs. 600",
      "Rs. 800",
      "Rs. 1200"
    ],
    "correct": 0,
    "answer": "Rs. 1000",
    "solution": "Interest in 13 years = 6 × 13 = 78% of sum\nSum − interest = 22% of sum = 220\nSum = Rs. 1000",
    "exam": "MTS - 11 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 494,
    "question": "On a sum, simple interest at the annual rate of 12 percent for 6 years is Rs. 28800. What will be the compound interest on the same sum at the annual rate of 20 percent (compounding annually) for 2 years?",
    "options": [
      "Rs. 17600",
      "Rs. 19200",
      "Rs. 12000",
      "Rs. 14400"
    ],
    "correct": 0,
    "answer": "Rs. 17600",
    "solution": "SI = 72% of sum = 28800, sum = 40000\nCI for 2 years at 20% = 20 + 20 + 4 = 44%\n44% of 40000 = Rs. 17600",
    "exam": "MTS - 11 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 495,
    "question": "What is the maturity value of Rs. 7416 at the end of 3 years at 8.33% simple interest?",
    "options": [
      "Rs.10400",
      "Rs.9270",
      "Rs.9990",
      "Rs.8840"
    ],
    "correct": 1,
    "answer": "Rs.9270",
    "solution": "8.33% ≈ 1/12 per year\n3 years interest = 3/12 = 1/4 of 7416 = 1854\nAmount = 7416 + 1854 = Rs. 9270",
    "exam": "MTS - 11 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 496,
    "question": "The simple interest received on a sum is 4/9 of the sum. The number of years is equal to the annual rate of interest. What is the annual rate of interest?",
    "options": [
      "7.5 percent",
      "6.66 percent",
      "6 percent",
      "5.25 percent"
    ],
    "correct": 1,
    "answer": "6.66 percent",
    "solution": "SI/P = R × T/100 with T = R\nR²/100 = 4/9, R² = 400/9\nR = 20/3 = 6.66%",
    "exam": "MTS - 11 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 497,
    "question": "What sum of money (in ₹) will earn an interest of ₹1,800 at the rate of 6% per annum simple interest in five years?",
    "options": [
      "18,000",
      "6,000",
      "8,000",
      "5,000"
    ],
    "correct": 1,
    "answer": "6,000",
    "solution": "P = SI × 100 / (R × T)\n= 1800 × 100 / 30 = ₹6,000",
    "exam": "MTS - 11 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 498,
    "question": "An amount of ₹2,000 amounts to ₹2,880 in 2 years. What will be the rate of interest if compounded annually?",
    "options": [
      "12%",
      "28%",
      "10%",
      "20%"
    ],
    "correct": 3,
    "answer": "20%",
    "solution": "(1 + r)² = 2880/2000 = 1.44\n1 + r = 1.2\nr = 20%",
    "exam": "MTS - 11 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 499,
    "question": "What is the compound interest (in ₹) on ₹20,500 for 2 years at 10% per annum, if the interest is compounded annually?",
    "options": [
      "5,403",
      "4,305",
      "4,530",
      "4,350"
    ],
    "correct": 1,
    "answer": "4,305",
    "solution": "CI for 2 years at 10% = 10 + 10 + 1 = 21%\n21% of 20500 = ₹4,305",
    "exam": "MTS - 11 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 500,
    "question": "₹8,000 becomes ₹9,800 in three years at simple interest rate. If the rate of interest becomes two times of itself, then what will be the amount of the same principal in four years?",
    "options": [
      "₹10,800",
      "₹11,800",
      "₹12,800",
      "₹13,500"
    ],
    "correct": 2,
    "answer": "₹12,800",
    "solution": "SI = 1800 in 3 years, rate = 1800/(8000 × 3) × 100 = 7.5%\nNew rate = 15%, 4 years = 60%\nAmount = 8000 × 1.6 = ₹12,800",
    "exam": "MTS - 11 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 501,
    "question": "A certain sum of money lent out at simple interest amounts to ₹12,600 in 2 years and ₹16,200 in 4 years. The rate per cent per annum is:",
    "options": [
      "25%",
      "12 6/7%",
      "17 1/2%",
      "20%"
    ],
    "correct": 3,
    "answer": "20%",
    "solution": "Interest for 2 years = 16200 − 12600 = 3600, so 1800 per year\nPrincipal = 12600 − 3600 = 9000\nRate = 1800/9000 × 100 = 20%",
    "exam": "MTS - 11 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 502,
    "question": "In how many years will ₹1,60,000 become ₹2,79,841 at a compound interest (compounded annually) rate of 15% per annum?",
    "options": [
      "6",
      "3",
      "5",
      "4"
    ],
    "correct": 3,
    "answer": "4",
    "solution": "279841/160000 = (23/20)^n\n23^4 = 279841 and 20^4 = 160000\nSo n = 4 years",
    "exam": "MTS - 11 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 503,
    "question": "How much time will it take for an amount of Rs.450 to yield Rs.47.25 as interest at 3.5% per annum of simple interest?",
    "options": [
      "1 year",
      "2 years",
      "3 years",
      "4 years"
    ],
    "correct": 2,
    "answer": "3 years",
    "solution": "Interest per year = 450 × 3.5/100 = 15.75\nTime = 47.25 ÷ 15.75 = 3 years",
    "exam": "MTS - 12 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 504,
    "question": "Simple interest on a sum for three months at the rate of 15 percent per annum is Rs. 600. What is the sum?",
    "options": [
      "Rs. 16000",
      "Rs. 4000",
      "Rs. 1600",
      "Rs. 32000"
    ],
    "correct": 0,
    "answer": "Rs. 16000",
    "solution": "Three months = 1/4 year\nP × 15 × 1/4 ÷ 100 = 600\nP = 600 × 400/15 = Rs. 16000",
    "exam": "MTS - 12 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 505,
    "question": "What is the compound interest on Rs.16400 for 1 year at 9% per annum when compounded half-yearly?",
    "options": [
      "Rs.1640.40",
      "Rs.1608.20",
      "Rs.1509.21",
      "Rs.1680.90"
    ],
    "correct": 2,
    "answer": "Rs.1509.21",
    "solution": "Half-yearly rate = 4.5%, periods = 2\nAmount = 16400 × 1.045² = 16400 × 1.092025 = 17909.21\nCI = 17909.21 − 16400 = Rs.1509.21",
    "exam": "MTS - 12 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 506,
    "question": "Find compound interest on Rs. 60000 at 10% per annum for 5 years, compounded annually.",
    "options": [
      "Rs.3456.87",
      "Rs.34563.12",
      "Rs.36630.60",
      "Rs.3254.98"
    ],
    "correct": 2,
    "answer": "Rs.36630.60",
    "solution": "Amount = 60000 × 1.1^5 = 60000 × 1.61051 = 96630.60\nCI = 96630.60 − 60000 = Rs.36630.60",
    "exam": "MTS - 12 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 507,
    "question": "The simple interest on a sum of money is four times the principal. The rate per cent per annum and time in years are equal. Find the rate per cent per annum.",
    "options": [
      "10%",
      "12%",
      "15%",
      "20%"
    ],
    "correct": 3,
    "answer": "20%",
    "solution": "SI = P × R × T/100 = 4P, so R × T = 400\nR = T, so R² = 400\nR = 20%",
    "exam": "MTS - 12 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 508,
    "question": "Hema invested ₹1,728 at the rate of compound interest (compounded annually) for 3 years. She got ₹4,096 after the specified period. Find the rate of interest per annum.",
    "options": [
      "33 1/2%",
      "30 1/2%",
      "33 1/3%",
      "30 1/3%"
    ],
    "correct": 2,
    "answer": "33 1/3%",
    "solution": "4096/1728 = (16/12)³ = (4/3)³\n1 + R/100 = 4/3\nR = 33 1/3%",
    "exam": "MTS - 12 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 509,
    "question": "Find the simple interest on ₹8,000 at the rate of 10% per annum in 6 years.",
    "options": [
      "₹4,200",
      "₹4,400",
      "₹4,800",
      "₹4,600"
    ],
    "correct": 2,
    "answer": "₹4,800",
    "solution": "SI = P × R × T/100\n= 8000 × 10 × 6/100 = ₹4,800",
    "exam": "MTS - 12 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 510,
    "question": "A bank offers compound interest at the rate 5% per annum calculated half yearly on its deposits. A customer deposits ₹2,400 each on 1st January and 1st July of a year. Find the amount he received at the end of the year.",
    "options": [
      "₹180.50",
      "₹4,981.50",
      "₹181.50",
      "₹4,081.50"
    ],
    "correct": 1,
    "answer": "₹4,981.50",
    "solution": "Half-yearly rate = 2.5%\nJanuary deposit grows for 2 periods: 2400 × 1.025² = 2521.50\nJuly deposit grows for 1 period: 2400 × 1.025 = 2460\nTotal = ₹4,981.50",
    "exam": "MTS - 12 Sep 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 511,
    "question": "The simple interest on a certain sum at 10% per annum for two years and three years differ by ₹500. Find the sum.",
    "options": [
      "₹5,500",
      "₹5,000",
      "₹6,000",
      "₹4,500"
    ],
    "correct": 1,
    "answer": "₹5,000",
    "solution": "The difference is the SI for one year = ₹500.\n10% of sum = 500, so sum = ₹5,000.",
    "exam": "MTS - 12 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 512,
    "question": "A sum of ₹15,000 was lent for 3 years at the rate of 4%, 5%, 6% per annum, respectively, at compound interest for the first year, second year and third year compounded annually. Find the compound interest for 3 years.",
    "options": [
      "₹2,380.60",
      "₹2,382.60",
      "₹2,362.80",
      "₹2,380.80"
    ],
    "correct": 2,
    "answer": "₹2,362.80",
    "solution": "Amount = 15000 × 1.04 × 1.05 × 1.06.\n= 15000 × 1.15752 = ₹17,362.80.\nCI = 17,362.80 − 15,000 = ₹2,362.80.",
    "exam": "MTS - 12 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 513,
    "question": "Simple Interest received by a person in 15 years on a principal of Rs. 6000 is 150 percent of the principal. What is the annual rate of interest?",
    "options": [
      "20 percent",
      "30 percent",
      "10 percent",
      "25 percent"
    ],
    "correct": 2,
    "answer": "10 percent",
    "solution": "SI = 150% of 6000 = 9000.\nRate = (9000 × 100) ÷ (6000 × 15) = 10%.",
    "exam": "MTS - 13 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 514,
    "question": "A sum becomes Rs. 33800 in 2 years and Rs. 43,940 in 3 years, when lent in a scheme of compound interest (compounding annually). If double the sum is invested in the same scheme for 2 years, then what will be the amount obtained at end of 2 years?",
    "options": [
      "Rs. 62480",
      "Rs. 67600",
      "Rs. 71240",
      "Rs. 60,420"
    ],
    "correct": 1,
    "answer": "Rs. 67600",
    "solution": "43940 ÷ 33800 = 1.3, so rate = 30%.\nAmount after 2 years is proportional to the sum.\nDouble the sum gives 2 × 33800 = Rs. 67600.",
    "exam": "MTS - 13 Jun 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 515,
    "question": "The simple interest received on a sum at the rate of 8 percent per annum is 2/5 of the sum. What is the time period?",
    "options": [
      "6 years",
      "5 years",
      "4 years",
      "7.5 years"
    ],
    "correct": 1,
    "answer": "5 years",
    "solution": "SI = 40% of the sum.\nTime = 40 ÷ 8 = 5 years.",
    "exam": "MTS - 13 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 516,
    "question": "If the time period increases by 5 years, then simple interest increases by Rs. 3600 on a sum of Rs. 6000. What is the annual rate of interest?",
    "options": [
      "15 percent",
      "12 percent",
      "12.5 percent",
      "10 percent"
    ],
    "correct": 1,
    "answer": "12 percent",
    "solution": "SI for 5 years = 3600.\nRate = (3600 × 100) ÷ (6000 × 5) = 12%.",
    "exam": "MTS - 13 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 517,
    "question": "If interest is being compounded half yearly and rate of interest is 20 percent per annum, then in how much time Rs. 15000 will become Rs. 19965 at compound interest?",
    "options": [
      "12 months",
      "30 months",
      "24 months",
      "18 months"
    ],
    "correct": 3,
    "answer": "18 months",
    "solution": "Half-yearly rate = 10%.\n19965 ÷ 15000 = 1.331 = 1.1³.\n3 half-years = 18 months.",
    "exam": "MTS - 13 Jun 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 518,
    "question": "A person lent certain sum of money at the annual rate of 5 percent on simple interest. In 4 years, the interest amounted to Rs. 800. What is the sum lent?",
    "options": [
      "Rs. 4000",
      "Rs. 2000",
      "Rs. 1600",
      "Rs. 3200"
    ],
    "correct": 0,
    "answer": "Rs. 4000",
    "solution": "Sum = (800 × 100) ÷ (5 × 4).\n= Rs. 4000.",
    "exam": "MTS - 13 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 519,
    "question": "On what sum of money will the difference between the simple interest and compound interest (compounded annually) for 3 years at 5% per annum be ₹15.25?",
    "options": [
      "₹2,500",
      "₹1,000",
      "₹4,000",
      "₹2,000"
    ],
    "correct": 3,
    "answer": "₹2,000",
    "solution": "For 3 years, CI − SI = P × r²(300 + r)/100³.\n= P × 25 × 305/1000000 = 0.007625P.\n0.007625P = 15.25, so P = ₹2,000.",
    "exam": "MTS - 13 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 520,
    "question": "In how many years will ₹2,000 invested at the rate of 11% p.a. simple interest, amount to ₹3,100?",
    "options": [
      "3",
      "4",
      "2",
      "5"
    ],
    "correct": 3,
    "answer": "5",
    "solution": "SI = 3100 − 2000 = 1100.\nSI per year = 11% of 2000 = 220.\nTime = 1100 ÷ 220 = 5 years.",
    "exam": "MTS - 13 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 521,
    "question": "What sum of money (in ₹) will amount to ₹20,400 at the rate of 9% per annum simple interest in four years?",
    "options": [
      "18,000",
      "12,000",
      "20,000",
      "15,000"
    ],
    "correct": 3,
    "answer": "15,000",
    "solution": "Total SI rate = 9 × 4 = 36%, so amount = 1.36 × P.\nP = 20400 ÷ 1.36 = ₹15,000.",
    "exam": "MTS - 13 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 522,
    "question": "A person invests ₹5,000 at a simple interest rate of 5% per annum for 5 years. At the end of 5 years, she reinvests the entire amount at the same rate of interest for another 3 years. What will be the total interest earned by the person at the end of 8 years?",
    "options": [
      "₹2,156.50",
      "₹2,256.50",
      "₹2,323.50",
      "₹2,187.50"
    ],
    "correct": 3,
    "answer": "₹2,187.50",
    "solution": "First 5 years: SI = 5000 × 5 × 5/100 = 1250, amount = 6250\nNext 3 years: SI = 6250 × 5 × 3/100 = 937.50\nTotal interest = 1250 + 937.50 = ₹2,187.50",
    "exam": "MTS - 13 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 523,
    "question": "Find the compound interest (in ₹) on ₹500 in 2 years at 20% per annum if the interest being compounded half-yearly.",
    "options": [
      "232.05",
      "132.05",
      "225.08",
      "264.05"
    ],
    "correct": 0,
    "answer": "232.05",
    "solution": "Half-yearly: rate 10%, 4 periods.\nAmount = 500 × (1.1)⁴ = 500 × 1.4641 = 732.05\nCI = 732.05 − 500 = ₹232.05",
    "exam": "MTS - 13 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 524,
    "question": "What is that rate of simple interest at which a sum of money becomes three times of itself in 36 years?",
    "options": [
      "7.28 percent",
      "6.86 percent",
      "5.55 percent",
      "6.28 percent"
    ],
    "correct": 2,
    "answer": "5.55 percent",
    "solution": "Becoming 3 times means interest = 2 × principal = 200%.\nRate = 200 ÷ 36 ≈ 5.55% per year",
    "exam": "MTS - 14 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 525,
    "question": "A sum of Rs.6000 is divided into two parts. The annual simple interest on the first part at the annual rate of 10 percent is equal to the annual simple interest on the second part at the annual rate of 15 percent. How much is the interest on each part for one year?",
    "options": [
      "Rs.300",
      "Rs.330",
      "Rs.360",
      "Rs.420"
    ],
    "correct": 2,
    "answer": "Rs.360",
    "solution": "10% of A = 15% of B → A : B = 3 : 2\nA = 3600, B = 2400\nInterest = 10% of 3600 = Rs.360",
    "exam": "MTS - 14 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 526,
    "question": "Rs. 30000 is lent at compound interest (compounded annually) for 3 years. If the rate of interest is 10 percent for the first year, 20 percent for the second year and 30 percent for the third year, then what will be the total compound interest?",
    "options": [
      "Rs. 21480",
      "Rs. 19270",
      "Rs. 20560",
      "Rs. 22580"
    ],
    "correct": 0,
    "answer": "Rs. 21480",
    "solution": "Amount = 30000 × 1.1 × 1.2 × 1.3 = 51480\nCI = 51480 − 30000 = Rs. 21480",
    "exam": "MTS - 14 Jun 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 527,
    "question": "If at compound interest a certain sum becomes 2 times of itself in 5 years, then in how many years it will become 8 times of itself?",
    "options": [
      "18 years",
      "12 years",
      "20 years",
      "15 years"
    ],
    "correct": 3,
    "answer": "15 years",
    "solution": "2 times in 5 years.\n8 = 2³, so it takes 3 × 5 = 15 years",
    "exam": "MTS - 14 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 528,
    "question": "A sum of Rs.2600 is invested in a scheme of simple interest. It becomes Rs.3320 in 3 years. How much this sum will become in 5 years?",
    "options": [
      "Rs.3800",
      "Rs.4200",
      "Rs.3600",
      "Rs.4500"
    ],
    "correct": 0,
    "answer": "Rs.3800",
    "solution": "SI for 3 years = 3320 − 2600 = 720 → 240 per year\nSI for 5 years = 1200\nAmount = 2600 + 1200 = Rs.3800",
    "exam": "MTS - 14 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 529,
    "question": "The amount received on a certain sum after 3 years and 5 years on compound interest (compounding annually) is Rs. 20,736 and Rs. 29,859.84 respectively. What is that sum?",
    "options": [
      "Rs. 9000",
      "Rs. 14000",
      "Rs. 15000",
      "Rs. 12000"
    ],
    "correct": 3,
    "answer": "Rs. 12000",
    "solution": "(1 + r)² = 29859.84 ÷ 20736 = 1.44 → r = 20%\nSum = 20736 ÷ (1.2)³ = 20736 ÷ 1.728 = Rs. 12000",
    "exam": "MTS - 14 Jun 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 530,
    "question": "A certain sum is invested at a simple interest rate of 12% per annum for a certain period of time. If the sum becomes four times the principal at the end of the period, what is the duration of the investment?",
    "options": [
      "22 years",
      "24 years",
      "25 years",
      "20 years"
    ],
    "correct": 2,
    "answer": "25 years",
    "solution": "Four times means interest = 300% of principal.\nTime = 300 ÷ 12 = 25 years",
    "exam": "MTS - 14 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 531,
    "question": "Mr. Kalra borrowed ₹1,35,000 to meet the expenses of his son's education. If the rate of interest is 12% per annum compounded annually, then how much amount will he have to make after 2 years and 3 months to settle the account?",
    "options": [
      "₹1,74,424.32",
      "₹1,50,640.40",
      "₹1,49,920.32",
      "₹1,74,760"
    ],
    "correct": 0,
    "answer": "₹1,74,424.32",
    "solution": "After 2 years: 135000 × 1.12² = 169344\nFor 3 months, rate = 12 × 3/12 = 3%\nAmount = 169344 × 1.03 = ₹1,74,424.32",
    "exam": "MTS - 14 Sep 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 532,
    "question": "A sum of ₹800 amounts to ₹1,040 in 3 years at simple interest. If the interest rate is increased by 3%, find the amount.",
    "options": [
      "₹1,102",
      "₹1,212",
      "₹1,112",
      "₹1,012"
    ],
    "correct": 2,
    "answer": "₹1,112",
    "solution": "SI = 240 in 3 years → rate = 240/(800 × 3) × 100 = 10%\nNew rate 13%: SI = 800 × 13 × 3/100 = 312\nAmount = 800 + 312 = ₹1,112",
    "exam": "MTS - 14 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 533,
    "question": "Money is doubled in a bank account in 7 years, when the interest is compounded annually. What time in years is needed to make an amount 8 times in the bank?",
    "options": [
      "21",
      "14",
      "35",
      "28"
    ],
    "correct": 0,
    "answer": "21",
    "solution": "Doubles every 7 years.\n8 = 2³, so time = 3 × 7 = 21 years",
    "exam": "MTS - 14 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 534,
    "question": "What is the amount (in ₹) due on a sum of money ₹12,500 after one year if the compound interest is payable half-yearly at 12% per annum?",
    "options": [
      "14,450",
      "14,540",
      "15,440",
      "14,045"
    ],
    "correct": 3,
    "answer": "14,045",
    "solution": "Half-yearly rate = 6%, periods = 2.\nAmount = 12500 × 1.06 × 1.06\n= 12500 × 1.1236 = ₹14,045",
    "exam": "MTS - 14 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 535,
    "question": "A sum at simple interest of 5.5% per annum amounts to ₹7,503 in 4 years. Find the sum (in ₹).",
    "options": [
      "5,350",
      "6,150",
      "5,980",
      "5,520"
    ],
    "correct": 1,
    "answer": "6,150",
    "solution": "Interest for 4 years = 5.5 × 4 = 22% of the sum.\nAmount = 1.22 × P = 7503.\nP = 7503 ÷ 1.22 = ₹6,150",
    "exam": "MTS - 14 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 536,
    "question": "A sum of Rs.1500 amounts to Rs.2175 in 3 years at simple interest. If rate of interest is increased by 3 percent, then what will be the new amount?",
    "options": [
      "Rs.2310",
      "Rs.2050",
      "Rs.2460",
      "Rs.2250"
    ],
    "correct": 0,
    "answer": "Rs.2310",
    "solution": "SI = 2175 − 1500 = 675 in 3 years.\nRate = 675 × 100 ÷ (1500 × 3) = 15%.\nNew rate 18%: SI = 1500 × 18 × 3 ÷ 100 = 810.\nNew amount = 1500 + 810 = Rs.2310",
    "exam": "MTS - 15 Jun 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 537,
    "question": "The simple interest received on a sum for 20 years is 3/5 of the sum. What is the annual rate of interest?",
    "options": [
      "3 percent",
      "4 percent",
      "5 percent",
      "6 percent"
    ],
    "correct": 0,
    "answer": "3 percent",
    "solution": "SI = 3/5 P = P × R × 20 ÷ 100.\n3/5 = R/5 → R = 3%",
    "exam": "MTS - 15 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 538,
    "question": "The compound interest on Rs. 1,00,000 at 25% per annum for 2 years compounded annually is:",
    "options": [
      "Rs. 57650",
      "Rs. 50250",
      "Rs. 56250",
      "Rs. 52255"
    ],
    "correct": 2,
    "answer": "Rs. 56250",
    "solution": "Amount = 100000 × (5/4)² = 156250.\nCI = 156250 − 100000 = Rs. 56250",
    "exam": "MTS - 15 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 539,
    "question": "A sum of Rs. 3000 becomes Rs. 4320 in 2 years at a certain rate of compound interest (compounding annually). How much this sum will become after 4 years?",
    "options": [
      "Rs. 7568.5",
      "Rs. 6220.8",
      "Rs. 6516.8",
      "Rs. 5128.5"
    ],
    "correct": 1,
    "answer": "Rs. 6220.8",
    "solution": "Growth factor for 2 years = 4320/3000 = 1.44.\nFor 4 years = 1.44² = 2.0736.\nAmount = 3000 × 2.0736 = Rs. 6220.8",
    "exam": "MTS - 15 Jun 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 540,
    "question": "If a sum is invested at simple interest, then it becomes 3/2 of itself in 4 years. What is the annual rate of interest?",
    "options": [
      "6.5 percent",
      "12.5 percent",
      "17.5 percent",
      "10 percent"
    ],
    "correct": 1,
    "answer": "12.5 percent",
    "solution": "SI = 1/2 of the sum in 4 years.\nRate = 50% ÷ 4 = 12.5%",
    "exam": "MTS - 15 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 541,
    "question": "The compound interest on Rs. 60000 at 4% per annum is Rs. 4896. What is the time period in years?",
    "options": [
      "3 years",
      "1 year",
      "4 years",
      "2 years"
    ],
    "correct": 3,
    "answer": "2 years",
    "solution": "Amount = 60000 + 4896 = 64896.\n64896 ÷ 60000 = 1.0816 = 1.04².\nTime = 2 years",
    "exam": "MTS - 15 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 542,
    "question": "A sum of money at simple interest amounts to Rs. 800 in 3 years and to Rs. 900 in 4 years. The sum is:",
    "options": [
      "Rs.800",
      "Rs.600",
      "Rs.500",
      "Rs.700"
    ],
    "correct": 2,
    "answer": "Rs.500",
    "solution": "SI for 1 year = 900 − 800 = 100.\nSI for 3 years = 300.\nSum = 800 − 300 = Rs.500",
    "exam": "MTS - 15 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 543,
    "question": "A sum of money doubles itself in 12 years. Find the rate percent per annum of simple interest.",
    "options": [
      "8.33%",
      "6.25%",
      "9.09%",
      "11.11%"
    ],
    "correct": 0,
    "answer": "8.33%",
    "solution": "SI = 100% of the sum in 12 years.\nRate = 100 ÷ 12 = 8.33%",
    "exam": "MTS - 15 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 544,
    "question": "A sum of money at simple interest amounts to Rs. 610 in 3 years and to Rs. 650 in 4 years. The sum is:",
    "options": [
      "Rs. 610",
      "Rs. 570",
      "Rs. 550",
      "Rs. 490"
    ],
    "correct": 3,
    "answer": "Rs. 490",
    "solution": "SI for 1 year = 650 − 610 = 40.\nSI for 3 years = 120.\nSum = 610 − 120 = Rs. 490",
    "exam": "MTS - 15 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 545,
    "question": "A sum becomes Rs.5400 in 4 years at the rate of 20 percent per annum on simple interest. What is the sum?",
    "options": [
      "Rs.3000",
      "Rs.2500",
      "Rs.4000",
      "Rs.2000"
    ],
    "correct": 0,
    "answer": "Rs.3000",
    "solution": "Interest for 4 years = 80% of the sum.\n1.8 × P = 5400 → P = Rs.3000",
    "exam": "MTS - 15 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 546,
    "question": "A sum was lent for one year at the rate of 16 percent per annum on compound interest (compounding annually). If the compounding had been done half yearly, then the interest would have increased by Rs. 64. What was the sum lent?",
    "options": [
      "Rs. 10000",
      "Rs. 6000",
      "Rs. 14000",
      "Rs. 20000"
    ],
    "correct": 0,
    "answer": "Rs. 10000",
    "solution": "Annual compounding: interest = 16% of P\nHalf-yearly: 8% for 2 periods = (1.08² − 1) = 16.64% of P\nDifference = 0.64% of P = 64\nP = 64 ÷ 0.0064 = Rs. 10000",
    "exam": "MTS - 15 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 547,
    "question": "A sum of Rs. 600 becomes Rs. 840 at simple interest in 4 years. In how many years will the sum of Rs. 1500 amounts to Rs. 2100 at the same rate of simple interest?",
    "options": [
      "5 years",
      "4 years",
      "2 years",
      "3 years"
    ],
    "correct": 1,
    "answer": "4 years",
    "solution": "SI = 240 on 600 in 4 years → rate = 240 × 100 ÷ (600 × 4) = 10%\nFor 1500: SI = 600, yearly SI = 150\nTime = 600 ÷ 150 = 4 years",
    "exam": "MTS - 15 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 548,
    "question": "Find the compound interest on Rs. 8000 at 15% per annum for 2 years (compounded annually.)",
    "options": [
      "Rs. 2580",
      "Rs. 2450",
      "Rs. 2400",
      "Rs. 2550"
    ],
    "correct": 0,
    "answer": "Rs. 2580",
    "solution": "Amount = 8000 × 1.15² = 8000 × 1.3225 = 10580\nCI = 10580 − 8000 = Rs. 2580",
    "exam": "MTS - 16 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 549,
    "question": "The difference between simple interest and compound interest (compounding of interest is done annually) on a certain sum of money for 3 years at the rate of 20 percent per annum is Rs. 192. What is the sum?",
    "options": [
      "Rs. 1500",
      "Rs. 1400",
      "Rs. 1000",
      "Rs. 1200"
    ],
    "correct": 0,
    "answer": "Rs. 1500",
    "solution": "For 3 years, CI − SI = P × r²(300 + r)/100³\n= P × 400 × 320/1000000 = 0.128P\n0.128P = 192 → P = Rs. 1500",
    "exam": "MTS - 16 Jun 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 550,
    "question": "Simple interest on a sum for eight months at the rate of 8 percent per annum is Rs. 240. What is the value of sum?",
    "options": [
      "Rs. 7500",
      "Rs. 6000",
      "Rs. 7200",
      "Rs. 4500"
    ],
    "correct": 3,
    "answer": "Rs. 4500",
    "solution": "Time = 8/12 = 2/3 year\nP = 240 × 100 ÷ (8 × 2/3) = 24000 × 3/16\nP = Rs. 4500",
    "exam": "MTS - 16 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 551,
    "question": "The compound interest (compounding annually) on a certain sum for 2 years at the rate of 20 percent per annum is Rs. 2420. What will be the simple interest on the same sum for 3 years at the same rate of interest?",
    "options": [
      "Rs. 3300",
      "Rs. 3000",
      "Rs. 3800",
      "Rs. 4200"
    ],
    "correct": 0,
    "answer": "Rs. 3300",
    "solution": "CI for 2 years at 20% = (1.2² − 1)P = 0.44P\n0.44P = 2420 → P = 5500\nSI for 3 years = 5500 × 20 × 3/100 = Rs. 3300",
    "exam": "MTS - 16 Jun 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 552,
    "question": "The simple interest on a sum for 5 years is Rs. 7590. The rate of interest for the first 3 years is 6 percent per annum and for the next 2 years is 14 percent per annum. What is the sum?",
    "options": [
      "Rs. 17000",
      "Rs. 15000",
      "Rs. 14000",
      "Rs. 16500"
    ],
    "correct": 3,
    "answer": "Rs. 16500",
    "solution": "Total rate = 3 × 6 + 2 × 14 = 46%\n46% of P = 7590\nP = 7590 ÷ 0.46 = Rs. 16500",
    "exam": "MTS - 16 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 553,
    "question": "A principal of Rs. 16000 is invested at simple interest for 4 years. If the per annum rate of interest is 20 percent, then what will be the amount after 4 years?",
    "options": [
      "Rs. 23480",
      "Rs. 28800",
      "Rs. 26480",
      "Rs. 30420"
    ],
    "correct": 1,
    "answer": "Rs. 28800",
    "solution": "SI = 16000 × 20 × 4/100 = 12800\nAmount = 16000 + 12800 = Rs. 28800",
    "exam": "MTS - 16 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 554,
    "question": "What is the compound interest on Rs. 8400 for 2 years at 10% per annum compounded annually?",
    "options": [
      "Rs. 10164",
      "Rs. 840",
      "Rs. 5064",
      "Rs. 1764"
    ],
    "correct": 3,
    "answer": "Rs. 1764",
    "solution": "Amount = 8400 × 1.1² = 8400 × 1.21 = 10164\nCI = 10164 − 8400 = Rs. 1764",
    "exam": "MTS - 16 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 555,
    "question": "A sum of money at simple interest amounts to Rs.5704 in 3 years and to Rs.6072 in 4 years. The sum is:",
    "options": [
      "Rs.5020",
      "Rs.4800",
      "Rs.4600",
      "Rs.4980"
    ],
    "correct": 2,
    "answer": "Rs.4600",
    "solution": "SI for 1 year = 6072 − 5704 = 368\nSI for 3 years = 1104\nSum = 5704 − 1104 = Rs. 4600",
    "exam": "MTS - 16 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 556,
    "question": "A sum of Rs. 21850 amounts to Rs. 28623.50 in 5 years at the rate of simple interest. The rate percent is:",
    "options": [
      "7.2% p.a.",
      "4.8% p.a.",
      "6.2% p.a.",
      "6.8% p.a."
    ],
    "correct": 2,
    "answer": "6.2% p.a.",
    "solution": "SI = 28623.50 − 21850 = 6773.50\nRate = 6773.50 × 100 ÷ (21850 × 5) = 6.2% p.a.",
    "exam": "MTS - 16 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 557,
    "question": "What will be the ratio of simple interest earned by certain amount at the same rate of interest for 8 years and 20 years?",
    "options": [
      "5:7",
      "2:5",
      "3:5",
      "4:3"
    ],
    "correct": 1,
    "answer": "2:5",
    "solution": "With the same principal and rate, SI is proportional to time\nRatio = 8 : 20 = 2 : 5",
    "exam": "MTS - 16 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 558,
    "question": "If a certain sum of money becomes double of itself in 3 years 6 months at simple interest, then what will be the annual rate of interest?",
    "options": [
      "22.5 percent",
      "28.57 percent",
      "30.53 percent",
      "26.57 percent"
    ],
    "correct": 1,
    "answer": "28.57 percent",
    "solution": "SI = principal, so SI = 100% of P in 3.5 years\nRate = 100 ÷ 3.5 = 28.57% per annum",
    "exam": "MTS - 16 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 559,
    "question": "A sum of Rs. 14500 will become Rs. 16675 in 36 months at some rate of simple interest. What is the rate of interest per annum?",
    "options": [
      "6% per annum",
      "5% per annum",
      "4% per annum",
      "7% per annum"
    ],
    "correct": 1,
    "answer": "5% per annum",
    "solution": "SI = 16675 − 14500 = 2175\nRate = 2175 × 100 ÷ (14500 × 3) = 5% per annum",
    "exam": "MTS - 17 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 560,
    "question": "At what rate of compound interest (compounding annually) per annum will a sum of Rs. 250000 become Rs. 275625 in 2 years?",
    "options": [
      "8% per annum",
      "3% per annum",
      "10% per annum",
      "5% per annum"
    ],
    "correct": 3,
    "answer": "5% per annum",
    "solution": "275625 ÷ 250000 = 1.1025 = (1.05)²\nRate = 5% per annum",
    "exam": "MTS - 17 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 561,
    "question": "At what rate percent per annum will a sum of money triple in 20 years on simple interest?",
    "options": [
      "10% per annum",
      "12% per annum",
      "18% per annum",
      "20% per annum"
    ],
    "correct": 0,
    "answer": "10% per annum",
    "solution": "Amount = 3P, so SI = 2P = 200% of P\nRate = 200 ÷ 20 = 10% per annum",
    "exam": "MTS - 17 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 562,
    "question": "Simple Interest received by a person in 12 years on a principal of Rs. 12000 is 120 percent of the principal. What is the annual rate of interest?",
    "options": [
      "20 percent",
      "12 percent",
      "10 percent",
      "5 percent"
    ],
    "correct": 2,
    "answer": "10 percent",
    "solution": "SI = 120% of P in 12 years\nRate = 120 ÷ 12 = 10% per annum",
    "exam": "MTS - 17 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 563,
    "question": "Rs. 6000 is lent at the rate of 8 percent per annum on compound interest (compounded quarterly). What will be the compound interest of 6 months?",
    "options": [
      "Rs. 268.6",
      "Rs. 190.5",
      "Rs. 164.6",
      "Rs. 242.4"
    ],
    "correct": 3,
    "answer": "Rs. 242.4",
    "solution": "Quarterly rate = 2%, periods = 2\nAmount = 6000 × 1.02² = 6242.4\nCI = Rs. 242.4",
    "exam": "MTS - 17 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 564,
    "question": "Find the sum of money invested by a man in a scheme which offers Compound Interest (compounding annually) at a 6% rate of interest per annum if Compound Interest for 2 years is Rs. 618.",
    "options": [
      "Rs. 7000",
      "Rs. 9000",
      "Rs. 5000",
      "Rs. 4000"
    ],
    "correct": 2,
    "answer": "Rs. 5000",
    "solution": "CI for 2 years at 6% = (1.06² − 1) = 12.36% of P\nP = 618 ÷ 0.1236 = Rs. 5000",
    "exam": "MTS - 17 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 565,
    "question": "A sum of Rs. 7500 amounts to Rs. 15000 in two years at compound interest calculated annually. How much will Rs. 7500 become in four years?",
    "options": [
      "Rs. 60000",
      "Rs. 30000",
      "Rs. 50000",
      "Rs. 45000"
    ],
    "correct": 1,
    "answer": "Rs. 30000",
    "solution": "The sum doubles every 2 years\nAfter 4 years it doubles twice\n7500 × 4 = Rs. 30000",
    "exam": "MTS - 18 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 566,
    "question": "A sum of Rs. 11064 gives an interest of Rs. 2766 in x years at 5% per annum simple interest. What will be the value of x?",
    "options": [
      "3",
      "2",
      "4",
      "5"
    ],
    "correct": 3,
    "answer": "5",
    "solution": "SI = P × R × T/100\n2766 = 11064 × 5 × x/100 = 553.2x\nx = 5",
    "exam": "MTS - 18 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 567,
    "question": "What will be the simple interest on a principal of Rs. 980 for 4 years at the rate of 12 percent per annum?",
    "options": [
      "Rs. 430.4",
      "Rs. 470.4",
      "Rs. 460.4",
      "Rs. 380.4"
    ],
    "correct": 1,
    "answer": "Rs. 470.4",
    "solution": "SI = 980 × 12 × 4 ÷ 100\n= Rs. 470.4",
    "exam": "MTS - 18 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 568,
    "question": "Rs. 2400 is lent at the rate of 10 percent per annum. Which of the following statement(s) is/are correct?\nI. The compound interest (compounding annually) for 3 years is Rs. 794.4.\nII. The difference between simple interest and compound interest (compounding annually) after 3 years is Rs. 75.8",
    "options": [
      "None of the statements are correct",
      "Only statement I is correct",
      "Only statement II is correct",
      "Both statement I and II are correct"
    ],
    "correct": 1,
    "answer": "Only statement I is correct",
    "solution": "CI = 2400 × (1.1³ − 1) = 2400 × 0.331 = 794.4, so I is correct\nSI = 2400 × 10 × 3/100 = 720\nDifference = 74.4, not 75.8, so II is wrong",
    "exam": "MTS - 18 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 569,
    "question": "A sum becomes Rs. 14,400 in 3 years and Rs. 15,500 in 4 years at simple interest. Find the sum.",
    "options": [
      "Rs. 11,100",
      "Rs. 10,000",
      "Rs. 10,080",
      "Rs. 20,000"
    ],
    "correct": 0,
    "answer": "Rs. 11,100",
    "solution": "Interest for 1 year = 15500 − 14400 = Rs. 1100\nInterest for 3 years = 3300\nSum = 14400 − 3300 = Rs. 11,100",
    "exam": "MTS - 18 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 570,
    "question": "What will be the compound interest on Rs. 21000 at the rate of 10% per annum for 6 months compounded half-yearly?",
    "options": [
      "Rs. 1680",
      "Rs. 1050",
      "Rs. 1850",
      "Rs. 1250"
    ],
    "correct": 1,
    "answer": "Rs. 1050",
    "solution": "Half-yearly rate = 5%, one period in 6 months\nCI = 21000 × 5/100 = Rs. 1050",
    "exam": "MTS - 18 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 571,
    "question": "A certain sum of money becomes triple of itself in 8 years at simple interest. In how many years it will becomes five times of itself?",
    "options": [
      "16 years",
      "7 years",
      "10 years",
      "12 years"
    ],
    "correct": 0,
    "answer": "16 years",
    "solution": "Interest of 2P takes 8 years\nFive times needs interest of 4P\nTime = 8 × 4/2 = 16 years",
    "exam": "MTS - 19 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 572,
    "question": "A = Rs 6000 is invested at simple interest for 5 years and annual rate of interest is 15 percent. B = Rs. 5000 is invested at simple interest for 2 years and annual rate of interest is 20 percent. What is the ratio of interests earned in A and B respectively?",
    "options": [
      "19 : 12",
      "9 : 4",
      "16 : 5",
      "18 : 11"
    ],
    "correct": 1,
    "answer": "9 : 4",
    "solution": "SI on A = 6000 × 15 × 5/100 = Rs. 4500\nSI on B = 5000 × 20 × 2/100 = Rs. 2000\nRatio = 4500 : 2000 = 9 : 4",
    "exam": "MTS - 19 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 573,
    "question": "If the simple interest on a certain principal at 6% per annum for 8 years is Rs. 4041.60, then the principal is:",
    "options": [
      "Rs.8420",
      "Rs.6980",
      "Rs.8680",
      "Rs.7850"
    ],
    "correct": 0,
    "answer": "Rs.8420",
    "solution": "P = SI × 100/(R × T)\n= 4041.60 × 100/(6 × 8) = 404160/48 = Rs. 8420",
    "exam": "MTS - 19 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 574,
    "question": "Find the simple interest on a principal of Rs. 2250 at 6 percent per annum for 5 years.",
    "options": [
      "Rs.715",
      "Rs.625",
      "Rs.675",
      "Rs.725"
    ],
    "correct": 2,
    "answer": "Rs.675",
    "solution": "SI = P × R × T/100\n= 2250 × 6 × 5/100 = Rs. 675",
    "exam": "MTS - 19 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 575,
    "question": "The difference between compound interest and simple interest on a sum at 20% per annum for two years is Rs. 420. Find the sum (in Rs.).",
    "options": [
      "Rs. 8000",
      "Rs. 10500",
      "Rs. 9000",
      "Rs. 11000"
    ],
    "correct": 1,
    "answer": "Rs. 10500",
    "solution": "For 2 years, CI − SI = P × (R/100)²\n420 = P × 0.04\nP = Rs. 10500",
    "exam": "MTS - 19 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 576,
    "question": "Find the difference between compound interest (compounding annually) and simple interest on a sum of Rs. 56,000 for two years at 15% per annum.",
    "options": [
      "Rs. 1300",
      "Rs. 2410",
      "Rs. 1100",
      "Rs. 1260"
    ],
    "correct": 3,
    "answer": "Rs. 1260",
    "solution": "For 2 years, CI − SI = P × (R/100)²\n= 56000 × 0.15² = 56000 × 0.0225 = Rs. 1260",
    "exam": "MTS - 19 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 577,
    "question": "What is the simple interest on Rs. 14400 for 12 months, if the rate of the interest be 11% per annum?",
    "options": [
      "Rs. 1440",
      "Rs. 1680",
      "Rs. 1331",
      "Rs. 1584"
    ],
    "correct": 3,
    "answer": "Rs. 1584",
    "solution": "12 months = 1 year\nSI = 14400 × 11 × 1/100 = Rs. 1584",
    "exam": "MTS - 19 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 578,
    "question": "The difference between compound interest and simple interest on Rs. X at 7.5% per annum for 2 years is Rs. 22.50. Find the value of X.",
    "options": [
      "Rs. 4000",
      "Rs. 5000",
      "Rs. 2000",
      "Rs. 1900"
    ],
    "correct": 0,
    "answer": "Rs. 4000",
    "solution": "For 2 years, CI − SI = X × (R/100)²\n22.50 = X × 0.075² = X × 0.005625\nX = Rs. 4000",
    "exam": "MTS - 19 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 579,
    "question": "A sum of Rs. 900 is divided into two parts such that the interest on the first part at 4% simple interest per annum and that on the other part at 2% simple interest per annum are equal. What is the interest accumulated on each part in a year?",
    "options": [
      "Rs. 18",
      "Rs. 6",
      "Rs. 12",
      "Rs. 20"
    ],
    "correct": 2,
    "answer": "Rs. 12",
    "solution": "4% of A = 2% of B, so B = 2A\nA + 2A = 900, A = 300\nInterest = 4% of 300 = Rs. 12",
    "exam": "MTS - 19 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 580,
    "question": "A sum becomes Rs. 12960 in 2 years at the rate of 4 percent per annum on simple interest. What is the sum?",
    "options": [
      "Rs.10000",
      "Rs.12200",
      "Rs.12000",
      "Rs.11600"
    ],
    "correct": 2,
    "answer": "Rs.12000",
    "solution": "Interest for 2 years = 8% of the sum\nAmount = 1.08 × sum = 12960\nSum = 12960 ÷ 1.08 = Rs. 12000",
    "exam": "MTS - 19 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 581,
    "question": "Sumit lent Rs.5000 to Ram for 2 years and Rs.8000 to Mayur for 3 years on simple interest at the same rate of interest and received Rs.1700 in total from both of them as interest. What is the rate of interest per annum?",
    "options": [
      "8% per annum",
      "4% per annum",
      "5% per annum",
      "10% per annum"
    ],
    "correct": 2,
    "answer": "5% per annum",
    "solution": "Interest = 5000 × 2 × r/100 + 8000 × 3 × r/100\n= 100r + 240r = 340r\n340r = 1700, so r = 5%",
    "exam": "MTS - 19 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 582,
    "question": "Geeta deposited a certain sum of money in her bank account which amounted to ₹27,783 in 3 years at 5% per annum, the interest being compounded annually. What amount did she deposit?",
    "options": [
      "₹25,500",
      "₹25,000",
      "₹26,000",
      "₹24,000"
    ],
    "correct": 3,
    "answer": "₹24,000",
    "solution": "Amount = P × (21/20)³ = P × 9261/8000\nP = 27783 × 8000 ÷ 9261 = 3 × 8000\nP = ₹24,000",
    "exam": "MTS - 1 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 583,
    "question": "Disha invested an amount of ₹20,000 for 9 years at a simple interest per annum and obtain the total amount of ₹33,500. What is the rate of interest?",
    "options": [
      "8%",
      "8.5%",
      "7.5%",
      "9%"
    ],
    "correct": 2,
    "answer": "7.5%",
    "solution": "SI = 33500 − 20000 = 13500\nRate = 13500 × 100 ÷ (20000 × 9) = 7.5%",
    "exam": "MTS - 1 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 584,
    "question": "A sum of money deposited at simple interest amounts to ₹1,020 in three years and ₹980 in two years. The sum deposited is:",
    "options": [
      "₹900",
      "₹880",
      "₹920",
      "₹840"
    ],
    "correct": 0,
    "answer": "₹900",
    "solution": "Interest for 1 year = 1020 − 980 = ₹40\nInterest for 2 years = ₹80\nSum = 980 − 80 = ₹900",
    "exam": "MTS - 1 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 585,
    "question": "A sum of money becomes ₹6,400 in 3 years and ₹8,100 in 5 years on compound interest compounded annually. Find the rate of interest per annum.",
    "options": [
      "12 3/8%",
      "12 4/8%",
      "12 6/8%",
      "12 5/8%"
    ],
    "correct": 1,
    "answer": "12 4/8%",
    "solution": "Over the 2 years from year 3 to 5: (1 + r)² = 8100/6400 = 81/64\n1 + r = 9/8, so r = 1/8 = 12.5%\n12.5% = 12 4/8%",
    "exam": "MTS - 1 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 586,
    "question": "The difference in interests earned on ₹1,50,000 at an 8% rate of interest per annum in a year when the interest is compounded semi-annually and annually, respectively, is ₹______.",
    "options": [
      "360",
      "120",
      "240",
      "420"
    ],
    "correct": 2,
    "answer": "240",
    "solution": "Annually: 8% of 150000 = 12,000\nSemi-annually: 4% for 2 half-years: 150000 × (1.04² − 1) = 150000 × 0.0816 = 12,240\nDifference = ₹240",
    "exam": "MTS - 1 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 587,
    "question": "If ₹3,650 amounts to ₹4,526 in 3 years at simple interest, what is the rate of interest per annum?",
    "options": [
      "8%",
      "10%",
      "12%",
      "6%"
    ],
    "correct": 0,
    "answer": "8%",
    "solution": "SI = 4526 − 3650 = 876\nRate = 876 × 100 ÷ (3650 × 3) = 8%",
    "exam": "MTS - 1 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 588,
    "question": "On a certain sum the compound interest (compounding annually) for fourth year is Rs. 15000 and the compound interest (compounding annually) for sixth year is Rs. 25350. What is the rate of interest per annum?",
    "options": [
      "35 percent",
      "30 percent",
      "40 percent",
      "25 percent"
    ],
    "correct": 1,
    "answer": "30 percent",
    "solution": "CI of year 6 = CI of year 4 × (1 + r)²\n(1 + r)² = 25350 ÷ 15000 = 1.69\n1 + r = 1.3, so r = 30%",
    "exam": "MTS - 20 Jun 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 589,
    "question": "A person lent certain sum of money at the annual rate of 8 percent on simple interest and the interest received in 9 years is Rs. 560 less than the sum lent. What is the sum lent?",
    "options": [
      "Rs. 560",
      "Rs. 1000",
      "Rs. 2000",
      "Rs. 1120"
    ],
    "correct": 2,
    "answer": "Rs. 2000",
    "solution": "SI in 9 years = 8 × 9 = 72% of P\nP − 0.72P = 0.28P = 560\nP = Rs. 2000",
    "exam": "MTS - 20 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 590,
    "question": "Simple Interest received by a person in 10 years on a principal of Rs. 8500 is 180 percent of the principal. What is the annual rate of interest?",
    "options": [
      "20 percent",
      "22.5 percent",
      "25 percent",
      "18 percent"
    ],
    "correct": 3,
    "answer": "18 percent",
    "solution": "SI over 10 years = 180% of principal.\nRate = 180 ÷ 10 = 18% per annum.",
    "exam": "MTS - 20 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 591,
    "question": "A sum of Rs.3500 is lent out at simple interest in two parts. One part at the annual rate of 7 percent and another part at the annual rate of 5 percent. If the total annual interest is Rs.210, then what is the sum lent out at the rate of 7 percent?",
    "options": [
      "Rs.1750",
      "Rs.2000",
      "Rs.1500",
      "Rs.2250"
    ],
    "correct": 0,
    "answer": "Rs.1750",
    "solution": "Let x be lent at 7%.\n0.07x + 0.05(3500 − x) = 210\n0.02x + 175 = 210\nx = 35 ÷ 0.02 = Rs. 1750",
    "exam": "MTS - 20 Jun 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 592,
    "question": "Rohan borrows a certain sum at simple interest. Rate of interest is 3 percent per annum for first 3 years, 4 percent per annum for next 5 years and 6 percent per annum for next 7 years. If he paid Rs. 2485 as interest, then what is the sum borrowed?",
    "options": [
      "Rs. 2500",
      "Rs. 3500",
      "Rs. 4000",
      "Rs. 3600"
    ],
    "correct": 1,
    "answer": "Rs. 3500",
    "solution": "Total rate = 3×3 + 4×5 + 6×7 = 9 + 20 + 42 = 71%\n71% of sum = 2485\nSum = 2485 × 100 ÷ 71 = Rs. 3500",
    "exam": "MTS - 20 Jun 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 593,
    "question": "Find compound interest on Rs 165400 at 5% per annum for 4 years, compounded annually.",
    "options": [
      "Rs. 34564.98",
      "Rs. 34527.87",
      "Rs. 35644.73",
      "Rs. 54367.6"
    ],
    "correct": 2,
    "answer": "Rs. 35644.73",
    "solution": "Amount = 165400 × (1.05)^4 = 165400 × 1.21550625 = 201044.73\nCI = 201044.73 − 165400 = Rs. 35644.73",
    "exam": "MTS - 20 Jun 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 594,
    "question": "The difference between compound interest and simple interest on a sum of Rs. 16,000 for two years is Rs. 160. Find the per annum rate of interest.",
    "options": [
      "12%",
      "10%",
      "11%",
      "15%"
    ],
    "correct": 1,
    "answer": "10%",
    "solution": "For 2 years, CI − SI = P × (r/100)²\n16000 × r²/10000 = 160\nr² = 100 → r = 10%",
    "exam": "MTS - 2 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 595,
    "question": "Jaya invested Rs. 14800 at 8.5% per annum on simple interest. The interest earned after 6 months is:",
    "options": [
      "Rs. 642",
      "Rs. 598",
      "Rs. 629",
      "Rs. 580"
    ],
    "correct": 2,
    "answer": "Rs. 629",
    "solution": "SI = P × R × T/100\n= 14800 × 8.5 × (1/2)/100\n= Rs. 629",
    "exam": "MTS - 2 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 596,
    "question": "Rs. 7205 are invested in a scheme of compound interest (compounding annually). If the rate of interest is 20% per annum, then what is the interest earned (in Rs) in 1 year?",
    "options": [
      "Rs. 1422",
      "Rs. 1540",
      "Rs. 1441",
      "Rs. 1544"
    ],
    "correct": 2,
    "answer": "Rs. 1441",
    "solution": "For one year, compound interest equals simple interest\nInterest = 7205 × 20/100 = Rs. 1441",
    "exam": "MTS - 2 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 597,
    "question": "A sum fetched a simple interest of Rs. 3360 at a rate of 6% per year in 7 years. Find the sum.",
    "options": [
      "Rs. 8000",
      "Rs. 9500",
      "Rs. 7500",
      "Rs. 6000"
    ],
    "correct": 0,
    "answer": "Rs. 8000",
    "solution": "Principal = SI × 100 ÷ (R × T)\n= 3360 × 100 ÷ (6 × 7) = 336000 ÷ 42 = Rs. 8000",
    "exam": "MTS - 2 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 598,
    "question": "The difference in simple interest and compound interest on a certain sum of money in 2 years at 3% per annum is 90 paisa. What is the sum?",
    "options": [
      "Rs. 9000",
      "Rs. 5000",
      "Rs. 3000",
      "Rs. 1000"
    ],
    "correct": 3,
    "answer": "Rs. 1000",
    "solution": "For 2 years, CI − SI = P × (r/100)²\n0.90 = P × (3/100)² = P × 9/10000\nP = 0.90 × 10000 ÷ 9 = Rs. 1000",
    "exam": "MTS - 3 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 599,
    "question": "If interest is being compounded half yearly, then what sum will amount to Rs. 51840 in 2 years at the rate of 40 percent per annum on compound interest?",
    "options": [
      "Rs.25000",
      "Rs.15000",
      "Rs.20000",
      "Rs.30000"
    ],
    "correct": 0,
    "answer": "Rs.25000",
    "solution": "Half-yearly rate = 20%, periods = 4\nAmount = P × (1.2)⁴ = 2.0736P\nP = 51840 ÷ 2.0736 = Rs. 25000",
    "exam": "MTS - 3 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 600,
    "question": "A sum of Rs. 28500 is lent out at 6.4% per annum simple interest for 10 years. What will be amount after 10 years?",
    "options": [
      "Rs. 285000",
      "Rs. 46740",
      "Rs. 40290",
      "Rs. 32480"
    ],
    "correct": 1,
    "answer": "Rs. 46740",
    "solution": "SI = 28500 × 6.4 × 10 ÷ 100 = Rs. 18240\nAmount = 28500 + 18240 = Rs. 46740",
    "exam": "MTS - 4 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 601,
    "question": "Find the compound interest (CI) on Rs. 12,600 for 2 years at 10% per annum compounded annually.",
    "options": [
      "Rs. 3146",
      "Rs. 2646",
      "Rs. 3646",
      "Rs. 2645"
    ],
    "correct": 1,
    "answer": "Rs. 2646",
    "solution": "Amount = 12600 × 1.1 × 1.1 = 15246\nCI = 15246 − 12600 = Rs. 2646",
    "exam": "MTS - 4 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 602,
    "question": "At what rate of compound interest per annum, a sum of Rs.20000 becomes Rs.23152.50 in 1 year 6 months compounded half-yearly?",
    "options": [
      "10% per annum",
      "5% per annum",
      "12% per annum",
      "8% per annum"
    ],
    "correct": 0,
    "answer": "10% per annum",
    "solution": "3 half-years: 23152.50 ÷ 20000 = 1.157625 = (1.05)³\nHalf-yearly rate = 5%\nAnnual rate = 10%",
    "exam": "MTS - 4 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 603,
    "question": "Priya borrowed a certain sum at the rate of 12% per annum. If she paid Rs. 10176 at the end of 2 years as interest compounded annually. What was the sum she borrowed?",
    "options": [
      "Rs. 30000",
      "Rs. 20000",
      "Rs. 50000",
      "Rs. 40000"
    ],
    "correct": 3,
    "answer": "Rs. 40000",
    "solution": "CI = P[(1.12)² − 1] = 0.2544P\n0.2544P = 10176\nP = Rs. 40000",
    "exam": "MTS - 4 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 604,
    "question": "How much time will it take for an amount of Rs. 600 to yield Rs. 54 as interest at 3% per annum of simple interest?",
    "options": [
      "1 year",
      "2 years",
      "4 years",
      "3 years"
    ],
    "correct": 3,
    "answer": "3 years",
    "solution": "Interest per year = 600 × 3/100 = Rs. 18\nTime = 54 ÷ 18 = 3 years",
    "exam": "MTS - 4 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 605,
    "question": "At what rate of interest per annum, compounded annually, will an amount of ₹8,000 yield a compound interest of ₹904.2 in 2 years?",
    "options": [
      "6%",
      "8%",
      "10%",
      "5.5%"
    ],
    "correct": 3,
    "answer": "5.5%",
    "solution": "Amount = 8000 + 904.2 = 8904.2\n(1 + r/100)² = 8904.2 ÷ 8000 = 1.113025\n1 + r/100 = 1.055 → r = 5.5%",
    "exam": "MTS - 4 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 606,
    "question": "A car dealer borrows ₹20,000 from a bank for a period of 2 years at a simple interest rate of 8% per annum. If he repays the loan in full at the end of the 2-year period, how much will he have to pay?",
    "options": [
      "₹3,600",
      "₹23,600",
      "₹23,200",
      "₹3,200"
    ],
    "correct": 2,
    "answer": "₹23,200",
    "solution": "SI = 20000 × 8 × 2 ÷ 100 = ₹3,200\nAmount = 20000 + 3200 = ₹23,200",
    "exam": "MTS - 4 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 607,
    "question": "A sum invested at the rate of 6% simple interest per annum grows to ₹1,13,880 in 5 years. What is the simple interest, if the same amount is invested for 8 years at the rate of 9% per annum?",
    "options": [
      "₹63,072",
      "₹60,565",
      "₹65,392",
      "₹58,050"
    ],
    "correct": 0,
    "answer": "₹63,072",
    "solution": "Amount = P × (1 + 6 × 5/100) = 1.3P = 113880\nP = ₹87,600\nSI = 87600 × 9 × 8 ÷ 100 = ₹63,072",
    "exam": "MTS - 4 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 608,
    "question": "Find the compound interest (compounded annually) on ₹2,000 for 2 1/2 years at 10% per annum.",
    "options": [
      "₹561",
      "₹500",
      "₹521",
      "₹541"
    ],
    "correct": 3,
    "answer": "₹541",
    "solution": "After 2 years: 2000 × 1.1 × 1.1 = 2420\nHalf year at 5%: 2420 × 1.05 = 2541\nCI = 2541 − 2000 = ₹541",
    "exam": "MTS - 4 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 609,
    "question": "The ratio of principal and amount is 5 : 6 for one year. Find the rate of simple interest per annum.",
    "options": [
      "10%",
      "11%",
      "15%",
      "20%"
    ],
    "correct": 3,
    "answer": "20%",
    "solution": "Let P = 5, A = 6, so SI = 1 for 1 year\nRate = 1/5 × 100 = 20%",
    "exam": "MTS - 4 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 610,
    "question": "The difference between the compound interest (compounded annually) and simple interest for an amount of ₹85,000 in 2 years is ₹850. Find the rate of interest per annum.",
    "options": [
      "5%",
      "10%",
      "8%",
      "12%"
    ],
    "correct": 1,
    "answer": "10%",
    "solution": "For 2 years, CI − SI = P(r/100)²\n85000 × r²/10000 = 850\nr² = 100, so r = 10%",
    "exam": "MTS - 4 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 611,
    "question": "A sum of ₹5,345, when invested at a certain rate of simple interest per annum for 10 years, earns an interest of ₹2,672.50 on maturity. What is the rate of simple interest per annum?",
    "options": [
      "4.5%",
      "8%",
      "5%",
      "6.5%"
    ],
    "correct": 2,
    "answer": "5%",
    "solution": "SI = P × R × T/100\n2672.50 = 5345 × R × 10/100 = 534.5R\nR = 5%",
    "exam": "MTS - 5 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 612,
    "question": "₹1,250 at 12% per annum compounded annually will amount to ₹1,568 in:",
    "options": [
      "4 years",
      "1 year",
      "2 years",
      "3 years"
    ],
    "correct": 2,
    "answer": "2 years",
    "solution": "1568/1250 = 1.2544\n1.12² = 1.2544\nSo n = 2 years",
    "exam": "MTS - 5 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 613,
    "question": "Find the amount of ₹75,000 for one year at the rate of 16% per annum, if the interest is compounded quarterly. (rounded off to two decimal places)",
    "options": [
      "₹87,379.40",
      "₹89,773.40",
      "₹87,937.40",
      "₹87,739.40"
    ],
    "correct": 3,
    "answer": "₹87,739.40",
    "solution": "Quarterly rate = 4%, 4 quarters\nAmount = 75000 × 1.04^4 = 75000 × 1.16985856\n≈ ₹87,739.40",
    "exam": "MTS - 5 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 614,
    "question": "How much simple interest will ₹6,000 earn in 15 months at the rate of 12% per annum?",
    "options": [
      "₹900",
      "₹600",
      "₹750",
      "₹800"
    ],
    "correct": 0,
    "answer": "₹900",
    "solution": "15 months = 1.25 years\nSI = 6000 × 12 × 1.25/100 = ₹900",
    "exam": "MTS - 5 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 615,
    "question": "In how many years will a sum of ₹18,000 at 20% per annum compounded half yearly become ₹23,958?",
    "options": [
      "1 1/2",
      "3 1/2",
      "1 1/4",
      "2 1/2"
    ],
    "correct": 0,
    "answer": "1 1/2",
    "solution": "Half-yearly rate = 10%\n23958/18000 = 1.331 = 1.1³\nSo 3 half-years = 1 1/2 years",
    "exam": "MTS - 5 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 616,
    "question": "A sum of money becomes seven times in 16 years at simple interest per annum. Find the per annum rate of interest.",
    "options": [
      "25.8%",
      "39.2%",
      "20.3%",
      "37.5%"
    ],
    "correct": 3,
    "answer": "37.5%",
    "solution": "Interest = 7P − P = 6P in 16 years\nRate = 6 × 100/16 = 37.5%",
    "exam": "MTS - 5 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 617,
    "question": "Find the simple interest (in ₹) on ₹5,400 for 7 years at 4% per annum.",
    "options": [
      "1,512",
      "1,230",
      "1,380",
      "1,172"
    ],
    "correct": 0,
    "answer": "1,512",
    "solution": "SI = 5400 × 4 × 7/100\n= ₹1,512",
    "exam": "MTS - 6 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 618,
    "question": "What is the difference between the compound interest, interest compounded half yearly on ₹72,000 for 1.5 years at 10% per annum and its simple interest for 3 years at 5% per annum?",
    "options": [
      "₹559",
      "₹549",
      "₹540",
      "₹449"
    ],
    "correct": 1,
    "answer": "₹549",
    "solution": "CI: 5% per half-year for 3 periods\nAmount = 72000 × 1.05³ = 83349, CI = 11349\nSI = 72000 × 5 × 3/100 = 10800\nDifference = ₹549",
    "exam": "MTS - 6 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 619,
    "question": "The simple interest on a certain sum for 4 years at the rate of 15% p.a. is ₹4,500 less than the simple interest on the same sum for 6 years at the same rate of interest. Find the sum.",
    "options": [
      "₹12,000",
      "₹13,000",
      "₹15,000",
      "₹14,000"
    ],
    "correct": 2,
    "answer": "₹15,000",
    "solution": "Difference = SI for 2 years = 30% of P\n0.30P = 4500\nP = ₹15,000",
    "exam": "MTS - 6 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 620,
    "question": "At what rate per annum will a sum of ₹6,400 fetch a compound interest (compounded annually) of ₹1,344 in 2 years?",
    "options": [
      "10%",
      "8%",
      "12%",
      "5%"
    ],
    "correct": 0,
    "answer": "10%",
    "solution": "Amount = 6400 + 1344 = 7744\n7744/6400 = 1.21 = 1.1²\nRate = 10%",
    "exam": "MTS - 6 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 621,
    "question": "What will be the amount due on ₹24,000 in 2 years when the rate of simple interest on successive years is 4% per annum and 5% per annum, respectively?",
    "options": [
      "₹24,960",
      "₹25,200",
      "₹26,208",
      "₹26,160"
    ],
    "correct": 3,
    "answer": "₹26,160",
    "solution": "Total SI rate = 4% + 5% = 9%\nSI = 24000 × 9/100 = ₹2,160\nAmount = 24000 + 2160 = ₹26,160",
    "exam": "MTS - 6 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 622,
    "question": "What sum of money invested at 8% per annum in 1 1/2 years, compounded half-yearly, shall become ₹17,576?",
    "options": [
      "₹16,500",
      "₹15,000",
      "₹15,525",
      "₹15,625"
    ],
    "correct": 3,
    "answer": "₹15,625",
    "solution": "Half-yearly rate = 4%, periods = 3\nP × (26/25)³ = 17576\nP = 17576 × 15625 ÷ 17576 = ₹15,625",
    "exam": "MTS - 6 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 623,
    "question": "What is the effective annual rate of interest corresponding to a nominal rate of 10% per annum payable half-yearly?",
    "options": [
      "10.25%",
      "12.75%",
      "9.25%",
      "11.50%"
    ],
    "correct": 0,
    "answer": "10.25%",
    "solution": "Half-yearly rate = 5% for 2 periods\nEffective rate = 5 + 5 + (5 × 5)/100 = 10.25%",
    "exam": "MTS - 8 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 624,
    "question": "The difference between the compound interest (compounding annually) and simple interest on a sum at the rate of 30 percent per annum for 2 years is Rs. 3600. What is the sum?",
    "options": [
      "Rs. 75000",
      "Rs. 40000",
      "Rs. 50000",
      "Rs. 60000"
    ],
    "correct": 1,
    "answer": "Rs. 40000",
    "solution": "For 2 years, CI − SI = P × (R/100)²\n3600 = P × 0.09\nP = Rs. 40000",
    "exam": "MTS - 8 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 625,
    "question": "What will be the simple interest on a principal of Rs. 2400 for 6 years at the rate of 8 percent per annum?",
    "options": [
      "Rs. 1082",
      "Rs. 972",
      "Rs. 1232",
      "Rs. 1152"
    ],
    "correct": 3,
    "answer": "Rs. 1152",
    "solution": "SI = P × R × T / 100\n= 2400 × 8 × 6 / 100 = Rs. 1152",
    "exam": "MTS - 8 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 626,
    "question": "A mobile phone bought for Rs. 25000. The value of that mobile phone depreciates by 5% per annum due to its use. The value of the mobile phone after 2 years is:",
    "options": [
      "Rs. 22562.50",
      "Rs. 23842.50",
      "Rs. 21546.50",
      "Rs. 24800.50"
    ],
    "correct": 0,
    "answer": "Rs. 22562.50",
    "solution": "Value = 25000 × (0.95)²\n= 25000 × 0.9025 = Rs. 22562.50",
    "exam": "MTS - 8 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 627,
    "question": "Rs. 20000 is lent at compound interest at an annual rate of 16 percent for 1 year. If the compounding of interest is done half yearly, then how much interest will be obtained?",
    "options": [
      "Rs. 3180",
      "Rs. 3396",
      "Rs. 3224",
      "Rs. 3328"
    ],
    "correct": 3,
    "answer": "Rs. 3328",
    "solution": "Half-yearly rate = 8%, periods = 2\nAmount = 20000 × 1.08² = 23328\nInterest = Rs. 3328",
    "exam": "MTS - 8 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 628,
    "question": "A deposited ₹62,500 at the rate of 8% per annum compounded half yearly, then what is the compound interest at the end of two years?",
    "options": [
      "₹18,161.12",
      "₹12,171.72",
      "₹10,821.18",
      "₹10,616.16"
    ],
    "correct": 3,
    "answer": "₹10,616.16",
    "solution": "Half-yearly rate = 4%, periods = 4\nAmount = 62500 × (1.04)⁴ = 62500 × 1.16985856 = 73116.16\nCI = 73116.16 − 62500 = ₹10,616.16",
    "exam": "MTS - 8 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 629,
    "question": "Vinita obtained an amount of ₹23,340 as simple interest on a certain amount at 15% per annum after 8 years. What was the amount invested by Vinita?",
    "options": [
      "₹20,450",
      "₹18,650",
      "₹17,490",
      "₹19,450"
    ],
    "correct": 3,
    "answer": "₹19,450",
    "solution": "SI = P × 15 × 8/100 = 1.2P\n1.2P = 23340\nP = ₹19,450",
    "exam": "MTS - 8 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 630,
    "question": "In a certain time, a sum becomes 5 times at the rate of 6% per annum on simple interest. At what rate of interest, the same sum becomes 8 times in the same duration?",
    "options": [
      "8.5%",
      "10.5%",
      "5.5%",
      "12.5%"
    ],
    "correct": 1,
    "answer": "10.5%",
    "solution": "5 times means SI = 4P, so 6 × T = 400, T = 200/3 years\n8 times means SI = 7P, so R × 200/3 = 700\nR = 10.5%",
    "exam": "MTS - 8 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 631,
    "question": "Find the amount if ₹10,200 is invested at the rate of 8% per annum compound interest for 1 1/2 years when interest is compounded half yearly (up to two decimal places).",
    "options": [
      "₹11,743.61",
      "₹11,473.61",
      "₹11,764.28",
      "₹11,347.28"
    ],
    "correct": 1,
    "answer": "₹11,473.61",
    "solution": "Half-yearly rate = 4%, periods = 3\nAmount = 10200 × (1.04)³ = 10200 × 1.124864\n= ₹11,473.61",
    "exam": "MTS - 8 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 632,
    "question": "If the ratio of the principal and the simple interest for 5 years is 10 : 7, then the rate of interest per annum is:",
    "options": [
      "18%",
      "16%",
      "12%",
      "14%"
    ],
    "correct": 3,
    "answer": "14%",
    "solution": "Let P = 10, SI = 7\nR = SI × 100 / (P × T) = 7 × 100 / (10 × 5)\n= 14%",
    "exam": "MTS - 8 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 633,
    "question": "What will be the compound interest on ₹30,000 at 10% per annum for 1 1/2 years, when interest is compounded half-yearly?",
    "options": [
      "₹4,728.75",
      "₹4,800.75",
      "₹5,728.75",
      "₹4,928.75"
    ],
    "correct": 0,
    "answer": "₹4,728.75",
    "solution": "Half-yearly: rate = 5%, periods = 3\nAmount = 30000 × (1.05)³ = 30000 × 1.157625 = 34,728.75\nCI = 34,728.75 − 30,000 = ₹4,728.75",
    "exam": "MTS - 8 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 634,
    "question": "What is the compound interest on Rs. 10000 in 1 year 6 month at 10% per annum, the interest being compounded half-yearly?",
    "options": [
      "Rs. 1625.50",
      "Rs. 1576.25",
      "Rs. 1826.50",
      "Rs. 1422.25"
    ],
    "correct": 1,
    "answer": "Rs. 1576.25",
    "solution": "Half-yearly: rate = 5%, periods = 3\nAmount = 10000 × (1.05)³ = 11576.25\nCI = Rs. 1576.25",
    "exam": "MTS - 9 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 635,
    "question": "On a certain sum, the simple interest for 2 years is Rs. 12000. If the sum is Rs. 12000, then what will be the compound interest (compounding annually) on the same sum at the same rate of interest for 3 years?",
    "options": [
      "Rs. 29250",
      "Rs. 29300",
      "Rs. 28500",
      "Rs. 22750"
    ],
    "correct": 2,
    "answer": "Rs. 28500",
    "solution": "SI for 2 years = 12000 on 12000, so rate = 50% per year\nAmount after 3 years = 12000 × (1.5)³ = 12000 × 3.375 = 40500\nCI = 40500 − 12000 = Rs. 28500",
    "exam": "MTS - 9 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 636,
    "question": "The compound interest (compounding annually) on a certain sum for 2 years at the rate of 60 percent per annum is Rs. 6240. What will be the simple interest on the same sum for 3 years at the same rate of interest?",
    "options": [
      "Rs. 6800",
      "Rs. 7200",
      "Rs. 7100",
      "Rs. 6500"
    ],
    "correct": 1,
    "answer": "Rs. 7200",
    "solution": "CI = P[(1.6)² − 1] = 1.56P = 6240, so P = 4000\nSI for 3 years = 4000 × 60 × 3/100\n= Rs. 7200",
    "exam": "MTS - 9 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 637,
    "question": "A person lent certain sum of money at the annual rate of 20 percent on simple interest. In 10 years, the interest amounted to Rs. 800 more than the sum lent. What is the sum lent?",
    "options": [
      "Rs. 800",
      "Rs. 500",
      "Rs. 1200",
      "Rs. 400"
    ],
    "correct": 0,
    "answer": "Rs. 800",
    "solution": "SI in 10 years = P × 20 × 10/100 = 2P\n2P − P = 800\nP = Rs. 800",
    "exam": "MTS - 9 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 638,
    "question": "What is the compound interest on Rs. 20000 at 10% per annum for 1 year 6 months, compounded half yearly?",
    "options": [
      "Rs. 3215.5",
      "Rs. 3200",
      "Rs. 3152.5",
      "Rs. 3300"
    ],
    "correct": 2,
    "answer": "Rs. 3152.5",
    "solution": "Half-yearly: rate = 5%, periods = 3\nAmount = 20000 × (1.05)³ = 23152.5\nCI = Rs. 3152.5",
    "exam": "MTS - 9 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 639,
    "question": "If interest is being compounded annually, then what sum will amount to Rs. 4036.8 in 2 years at the rate of 16 percent per annum at compound interest?",
    "options": [
      "Rs. 3000",
      "Rs. 1500",
      "Rs. 4000",
      "Rs. 2500"
    ],
    "correct": 0,
    "answer": "Rs. 3000",
    "solution": "Amount = P × (1.16)² = 1.3456P\n1.3456P = 4036.8\nP = Rs. 3000",
    "exam": "MTS - 9 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 640,
    "question": "Find the amount when ₹12,000 is invested at 15% per annum compound interest for 3 years.",
    "options": [
      "₹18250.50",
      "₹17250.50",
      "₹19250.50",
      "₹16250.50"
    ],
    "correct": 0,
    "answer": "₹18250.50",
    "solution": "Amount = 12000 × (1.15)³\n(1.15)³ = 1.520875\nAmount = 12000 × 1.520875 = ₹18250.50",
    "exam": "CGL - 10 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 641,
    "question": "A company borrowed ₹10,00,000. After 4 years, one-fourth of the loan was repaid, and after 7 years another one-third of the original loan was repaid. The remaining principal was repaid after 10 years. If the rate of simple interest was 9% per annum, calculate the total interest paid.",
    "options": [
      "₹6,75,000",
      "₹6,60,000",
      "₹6,20,000",
      "₹6,00,000"
    ],
    "correct": 0,
    "answer": "₹6,75,000",
    "solution": "1/4 part = 2,50,000 for 4 years: 2,50,000 × 0.09 × 4 = 90,000\n1/3 part = 3,33,333.33 for 7 years: × 0.09 × 7 = 2,10,000\nRemaining 4,16,666.67 for 10 years: × 0.09 × 10 = 3,75,000\nTotal interest = ₹6,75,000",
    "exam": "CGL - 10 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 642,
    "question": "A sum of ₹25,000 is divided into two parts. The first part is invested for 6 years at 8% per annum and the second part for 3 years at 10% per annum. If the ratio of the interest earned on the first part to that on the second part is 8 : 5, find the amount of the first part.",
    "options": [
      "₹10,000",
      "₹12,500",
      "₹15,100",
      "₹16,000"
    ],
    "correct": 1,
    "answer": "₹12,500",
    "solution": "Interest on first part = 48% of x; on second = 30% of (25000 − x)\n48x : 30(25000 − x) = 8 : 5\n240x = 240(25000 − x) → x = ₹12,500",
    "exam": "CGL - 10 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 643,
    "question": "₹3,00,000 is invested at 10% compound interest. After 1 year, ₹50,000 is withdrawn. Find the final amount after 2 years.",
    "options": [
      "₹3,08,000",
      "₹3,68,000",
      "₹3,48,000",
      "₹3,98,000"
    ],
    "correct": 0,
    "answer": "₹3,08,000",
    "solution": "After year 1: 300000 × 1.1 = 330000\nAfter withdrawal: 280000\nAfter year 2: 280000 × 1.1 = ₹3,08,000",
    "exam": "CGL - 10 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 644,
    "question": "A sum of ₹1,000 is invested for 2 years at 10% per annum compound interest, compounded annually. Find the compound interest earned at the end of 2 years (in ₹).",
    "options": [
      "210",
      "230",
      "200",
      "220"
    ],
    "correct": 0,
    "answer": "210",
    "solution": "Amount = 1000 × 1.1² = 1210\nCI = 1210 − 1000 = ₹210",
    "exam": "CGL - 12 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 645,
    "question": "Yuvraj deposited a certain sum of money at 20% rate of interest per annum, compounded annually. At the end of 2 years, Yuvraj received a total amount of ₹34,668. What was the sum of money deposited by Yuvraj?",
    "options": [
      "₹23,790",
      "₹24,075",
      "₹23,641",
      "₹23,925"
    ],
    "correct": 1,
    "answer": "₹24,075",
    "solution": "P × 1.2² = 34668\nP = 34668/1.44 = ₹24,075",
    "exam": "CGL - 12 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 646,
    "question": "Find the compound interest on ₹12,000 at 10% per annum for 1 year 6 months, compounded annually.",
    "options": [
      "₹1460",
      "₹1860",
      "₹1560",
      "₹1660"
    ],
    "correct": 1,
    "answer": "₹1860",
    "solution": "After 1 year: 12000 × 1.1 = ₹13,200\nFor the remaining 6 months: 13200 × 10% × 1/2 = ₹660\nAmount = ₹13,860\nCI = 13860 − 12000 = ₹1860",
    "exam": "CGL - 12 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 647,
    "question": "A sum was lent at simple interest at a certain rate for 2 years. Had it been lent at a 4% higher rate, it would have fetched ₹480 more. If the same sum is lent for 5 years at 10%, what will the simple interest be?",
    "options": [
      "₹2,500",
      "₹3,000",
      "₹2,000",
      "₹3,200"
    ],
    "correct": 1,
    "answer": "₹3,000",
    "solution": "Extra interest = P × 4 × 2/100 = 480 → P = ₹6000\nSI = 6000 × 10 × 5/100 = ₹3000",
    "exam": "CGL - 12 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 648,
    "question": "An amount doubles in 5 years at compound interest. How many years will it take for the amount to grow to 8 times its original value?",
    "options": [
      "15",
      "16",
      "17",
      "18"
    ],
    "correct": 0,
    "answer": "15",
    "solution": "8 = 2³\nIt doubles three times, each taking 5 years\n3 × 5 = 15 years",
    "exam": "CGL - 12 Sep 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 649,
    "question": "A sum becomes ₹6,600 in 2 years and ₹7,920 in 3 years at compound interest. What is the original principal?",
    "options": [
      "₹4,000.33",
      "₹5,583.33",
      "₹4,583.33",
      "₹6,583.33"
    ],
    "correct": 2,
    "answer": "₹4,583.33",
    "solution": "Interest in 3rd year = 7920 − 6600 = 1320\nRate = 1320/6600 × 100 = 20%\nP = 6600 ÷ (1.2)² = 6600 ÷ 1.44 ≈ ₹4,583.33",
    "exam": "CGL - 12 Sep 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 650,
    "question": "Find the compound interest on ₹8,000 at 12% per annum for 3 years 4 months, compounded annually.",
    "options": [
      "₹3,000",
      "₹4,000",
      "₹3,689",
      "₹3,600"
    ],
    "correct": 2,
    "answer": "₹3,689",
    "solution": "After 3 years: 8000 × 1.12³ = ₹11,239.42\nFor 4 months: rate = 12 × 4/12 = 4%\nAmount = 11239.42 × 1.04 ≈ ₹11,689\nCI ≈ ₹3,689",
    "exam": "CGL - 12 Sep 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 651,
    "question": "A lent ₹5000 to B for 2 years and ₹3000 to C for 4 years, both at the same simple interest rate. In total, he received ₹2200 as interest from both borrowers. What is the rate of interest per annum?",
    "options": [
      "10%",
      "12%",
      "15%",
      "17%"
    ],
    "correct": 0,
    "answer": "10%",
    "solution": "Interest = 5000 × 2 × r/100 + 3000 × 4 × r/100 = 100r + 120r = 220r\n220r = 2200 → r = 10%",
    "exam": "CGL - 12 Sep 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 652,
    "question": "The compound interest on a sum of ₹10000 for 2 years is ₹2544, when the interest is compounded annually. If the rate of interest per annum is halved and the time duration is doubled, then the compound interest (in ₹, correct to nearest paise) will be:",
    "options": [
      "2724.67",
      "2642.77",
      "2742.67",
      "2624.77"
    ],
    "correct": 3,
    "answer": "2624.77",
    "solution": "Amount = 12544 = 10000(1 + r)², so (1 + r)² = 1.2544 and r = 12%.\nNew rate 6%, new time 4 years.\n1.06⁴ = 1.26247696.\nCI = 10000 × 0.26247696 ≈ ₹2624.77.",
    "exam": "CGL - 13 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 653,
    "question": "The difference between compound interest (compounded annually) and simple interest for 3 years at the rate of 18% per annum is ₹25,758. What is the principal lent?",
    "options": [
      "₹3,50,000",
      "₹3,00,000",
      "₹2,50,000",
      "₹4,00,000"
    ],
    "correct": 2,
    "answer": "₹2,50,000",
    "solution": "For 3 years, CI − SI = P × r² × (3 + r), with r = 0.18.\n= P × 0.0324 × 3.18 = 0.103032 P.\nP = 25758 ÷ 0.103032 = ₹2,50,000.",
    "exam": "CGL - 13 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 654,
    "question": "An amount of ₹5,000 is invested at 12% compound interest. What will be the amount after 2 years?",
    "options": [
      "₹5972",
      "₹6172",
      "₹6072",
      "₹6272"
    ],
    "correct": 3,
    "answer": "₹6272",
    "solution": "Amount = 5000 × 1.12².\n1.12² = 1.2544.\n5000 × 1.2544 = ₹6272.",
    "exam": "CGL - 13 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 655,
    "question": "A medium-sized furniture manufacturer borrowed a certain amount from a nationalized bank to expand its production unit. The loan was sanctioned at a fixed rate of simple interest. After 8 years, the total amount repaid was ₹7,20,000, which included ₹2,40,000 as interest. Had the company borrowed ₹1,50,000 more at the same rate and for the same duration, determine the total repayment amount.",
    "options": [
      "₹8,66,000",
      "₹9,45,000",
      "₹7,22,000",
      "₹6,66,000"
    ],
    "correct": 1,
    "answer": "₹9,45,000",
    "solution": "Principal = 720000 − 240000 = 4,80,000.\nInterest is 240000/480000 = 50% of the principal over 8 years.\nNew principal = 6,30,000; interest = 3,15,000.\nRepayment = ₹9,45,000.",
    "exam": "CGL - 13 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 656,
    "question": "A sum of ₹15,000 is lent in two parts such that the simple interest on the first part at 10% for 5 years is double the simple interest on the second part at 12.5% for 4 years. What is the difference between the two parts?",
    "options": [
      "₹3,000",
      "₹5,000",
      "₹2,500",
      "₹4,000"
    ],
    "correct": 1,
    "answer": "₹5,000",
    "solution": "Let first part = x. SI₁ = 0.5x, SI₂ = 0.5(15000 − x).\n0.5x = 2 × 0.5(15000 − x) ⇒ x = 30000 − 2x ⇒ x = 10000\nParts: ₹10,000 and ₹5,000\nDifference = ₹5,000",
    "exam": "CGL - 13 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 657,
    "question": "₹1,80,000 is invested at 10% compound interest. After the first year's interest is added, 20% of the interest is withdrawn. Find the balance at the end of 2 years.",
    "options": [
      "₹2,53,840",
      "₹2,13,840",
      "₹2,73,840",
      "₹2,93,840"
    ],
    "correct": 1,
    "answer": "₹2,13,840",
    "solution": "First-year interest = 18,000; amount = 1,98,000\nWithdrawn = 20% of 18,000 = 3,600 ⇒ balance = 1,94,400\nAfter year 2: 1,94,400 × 1.1 = ₹2,13,840",
    "exam": "CGL - 13 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 658,
    "question": "The compound interest on a principal at 20% p.a. for 1.5 years, compounded annually, is ₹3,400. Find the principal.",
    "options": [
      "₹10,625",
      "₹12,000",
      "₹15,000",
      "₹18,150"
    ],
    "correct": 0,
    "answer": "₹10,625",
    "solution": "For 1.5 years: full year at 20%, then half year at 10%.\nAmount factor = 1.2 × 1.1 = 1.32, so CI = 0.32P.\n0.32P = 3,400, so P = ₹10,625.",
    "exam": "CGL - 13 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 659,
    "question": "A sum of ₹1,25,000 is invested at 12% compound interest per annum. After how many years will it grow to ₹1,75,616?",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "correct": 1,
    "answer": "3",
    "solution": "1,75,616 ÷ 1,25,000 = 1.404928.\n1.12² = 1.2544 and 1.12³ = 1.404928.\nSo n = 3 years.",
    "exam": "CGL - 13 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 660,
    "question": "A person invests ₹24,000 in two schemes - Scheme A at 18% and Scheme B at 12%, both simple interest. After 1 year, total interest is ₹3,840. How much in Scheme A?",
    "options": [
      "₹8,000",
      "₹10,000",
      "₹12,000",
      "₹16,000"
    ],
    "correct": 3,
    "answer": "₹16,000",
    "solution": "0.18A + 0.12(24,000 − A) = 3,840.\n2,880 + 0.06A = 3,840, so 0.06A = 960.\nA = ₹16,000.",
    "exam": "CGL - 13 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 661,
    "question": "The compound interest on a certain sum for the second year and third year are ₹3,960 and ₹4,356 respectively, at the same rate percent per annum, compounded yearly. The sum (in ₹) and the rate of interest (p.a.) are respectively:",
    "options": [
      "30000 and 10%",
      "36000 and 10%",
      "42000 and 9%",
      "45000 and 9%"
    ],
    "correct": 1,
    "answer": "36000 and 10%",
    "solution": "Rate = (4356 − 3960)/3960 × 100 = 10%\nCI for 2nd year = P × 1.1 × 0.1 = 0.11P = 3960\nP = ₹36,000",
    "exam": "CGL - 14 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 662,
    "question": "A sum of money amounts to ₹11,616 at the end of 2 years and to ₹14,055.36 at the end of 4 years at compound interest, compounded annually. Find the rate of interest per annum and the original principal amount.",
    "options": [
      "Principal = ₹9,200, Rate = 9%",
      "Principal = ₹8,600, Rate = 8%",
      "Principal = ₹8,000, Rate = 7%",
      "Principal = ₹9,600, Rate = 10%"
    ],
    "correct": 3,
    "answer": "Principal = ₹9,600, Rate = 10%",
    "solution": "(1 + r)² = 14,055.36/11,616 = 1.21 ⇒ r = 10%\nPrincipal = 11,616 ÷ 1.21 = ₹9,600",
    "exam": "CGL - 14 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 663,
    "question": "Find the compound interest on ₹20,000 at 15% per annum for 2 years 4 months, compounded annually.",
    "options": [
      "₹8072.50",
      "₹7772.50",
      "₹8772.50",
      "₹7072.50"
    ],
    "correct": 1,
    "answer": "₹7772.50",
    "solution": "After 2 years: 20,000 × 1.15² = 26,450\n4 months = 1/3 year, rate 5%: 26,450 × 1.05 = 27,772.50\nCI = 27,772.50 − 20,000 = ₹7,772.50",
    "exam": "CGL - 14 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 664,
    "question": "Find the compound interest on ₹12,000 at 8% per annum for 2 years 6 months, compounded annually.",
    "options": [
      "₹2,000",
      "₹2,140.8",
      "₹2,556.67",
      "₹2,500"
    ],
    "correct": 2,
    "answer": "₹2,556.67",
    "solution": "After 2 years: 12000 × 1.08² = 13,996.80\nHalf year at 4%: 13,996.80 × 1.04 ≈ 14,556.67\nCI = 14,556.67 − 12,000 = ₹2,556.67",
    "exam": "CGL - 14 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 665,
    "question": "A certain amount grows to ₹8000 in 2 years and ₹8800 in 3 years. Determine the simple interest rate per annum.",
    "options": [
      "8.5%",
      "10%",
      "12.5%",
      "15%"
    ],
    "correct": 2,
    "answer": "12.5%",
    "solution": "SI for 1 year = 8800 − 8000 = 800\nPrincipal = 8000 − 2 × 800 = 6400\nRate = 800/6400 × 100 = 12.5%",
    "exam": "CGL - 14 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 666,
    "question": "Karan borrowed money at SI: 6% for first 4 years, 8% for next 3 years, 10% beyond 7 years. Total interest after 9 years is ₹4,760. How much did he borrow?",
    "options": [
      "₹6,000",
      "₹7,000",
      "₹8,000",
      "₹9,000"
    ],
    "correct": 1,
    "answer": "₹7,000",
    "solution": "Total rate = 6 × 4 + 8 × 3 + 10 × 2 = 68%\nPrincipal = 4760 ÷ 0.68 = ₹7,000",
    "exam": "CGL - 14 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 667,
    "question": "A sum of money amounts to ₹9,440 in 3 years and to ₹10,400 in 5 years at a certain rate of simple interest. If the interest rate increases by 2%, in how many years will the original principal double?",
    "options": [
      "10 years 4 months",
      "12 years 8 months",
      "12 years 6 months",
      "10 years 2 months"
    ],
    "correct": 2,
    "answer": "12 years 6 months",
    "solution": "SI for 2 years = 960, so 480 per year\nP = 9440 − 1440 = 8000, rate = 480/8000 = 6%\nNew rate 8%: doubling needs 100/8 = 12.5 years = 12 years 6 months",
    "exam": "CGL - 15 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 668,
    "question": "₹40,000 is invested with annual compounding. The interest rate is 8% for the first year, 12% for the second year, and 10% for the third year. Find the compound interest earned.",
    "options": [
      "₹14,666.90",
      "₹12,444.40",
      "₹11,111.20",
      "₹13,222.40"
    ],
    "correct": 3,
    "answer": "₹13,222.40",
    "solution": "Amount = 40000 × 1.08 × 1.12 × 1.10\n= 43200 × 1.12 × 1.10 = 48384 × 1.10 = 53222.40\nCI = 53222.40 − 40000 = ₹13,222.40",
    "exam": "CGL - 15 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 669,
    "question": "The simple interest on a sum of money for 15 years is equal to 3/4 of the principal. If the principal is increased by 50% after 10 years, what will be the total interest at the end of the 15-year period?",
    "options": [
      "7/8 of the original principal",
      "5/8 of the original principal",
      "1/8 of the original principal",
      "3/8 of the original principal"
    ],
    "correct": 0,
    "answer": "7/8 of the original principal",
    "solution": "Rate = (3/4) ÷ 15 = 5% per year\nFirst 10 years: 50% of P = P/2\nLast 5 years on 1.5P: 1.5P × 25% = 3P/8\nTotal = P/2 + 3P/8 = 7P/8",
    "exam": "CGL - 15 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 670,
    "question": "₹1,20,000 is deposited at 10% per annum compound interest. After the first year, 50% of the interest is withdrawn. Find the balance at the end of the second year.",
    "options": [
      "₹1,88,600",
      "₹1,68,600",
      "₹1,38,600",
      "₹1,58,600"
    ],
    "correct": 2,
    "answer": "₹1,38,600",
    "solution": "After year 1: 1,32,000; interest 12,000, half withdrawn → 1,26,000\nAfter year 2: 1,26,000 × 1.1 = ₹1,38,600",
    "exam": "CGL - 15 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 671,
    "question": "In how many years will Rs. 80,000 become Rs. 1,06,480 at 10% compound interest per annum?",
    "options": [
      "3",
      "4",
      "5",
      "7"
    ],
    "correct": 0,
    "answer": "3",
    "solution": "106480 ÷ 80000 = 1.331\n1.1³ = 1.331\nSo n = 3 years",
    "exam": "CGL - 15 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 672,
    "question": "Kavya invested amounts in three schemes P, Q, and R at simple interest rates of 11% p.a., 13% p.a., and 16% p.a. respectively. If the total interest in one year was ₹2,850 and the amount in Scheme R was 200% of Scheme P and 300% of Scheme Q, what was the amount invested in Scheme Q?",
    "options": [
      "₹3677",
      "₹2750",
      "₹3000",
      "₹3250"
    ],
    "correct": 0,
    "answer": "₹3677",
    "solution": "R = 2P = 3Q, so take R = 6k, P = 3k, Q = 2k\nInterest = 0.11(3k) + 0.13(2k) + 0.16(6k) = 1.55k\n1.55k = 2850, k ≈ 1838.7\nQ = 2k ≈ ₹3677",
    "exam": "CGL - 15 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 673,
    "question": "Priya borrowed ₹40,000 from two lenders under simple-interest terms: Lender M charges 8% p.a. (simple interest), Lender N charges 5% p.a. (simple interest). Priya kept both loans for exactly 5 years and then paid the accumulated interest, which was ₹14,000. If she had interchanged the principal amounts, her five-year interest outgo would have been ₹2,000 less. How much did she borrow from Lender M at 8% p.a.?",
    "options": [
      "₹25,000",
      "₹22,000",
      "₹26,667",
      "₹16,000"
    ],
    "correct": 2,
    "answer": "₹26,667",
    "solution": "Let x be borrowed from M\n5-year interest = 0.40x + 0.25(40000 − x) = 10000 + 0.15x = 14000\nx = 4000/0.15 ≈ ₹26,667\nCheck: swapped interest = 16000 − 0.15x = 12000, which is ₹2,000 less",
    "exam": "CGL - 15 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 674,
    "question": "Find the compound interest on ₹9,500 at 11% p.a. for 2 years 6 months, compounded annually.",
    "options": [
      "₹2,848.72",
      "₹2,798.25",
      "₹2,850",
      "₹2,950.50"
    ],
    "correct": 0,
    "answer": "₹2,848.72",
    "solution": "After 2 years: 9500 × 1.11² = 9500 × 1.2321 = 11,704.95\nHalf year at 11%/2 = 5.5%: 11704.95 × 1.055 = 12,348.72\nCI = 12348.72 − 9500 = ₹2,848.72",
    "exam": "CGL - 15 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 675,
    "question": "If the amount at the end of the 4th year and 5th year on a certain principal at compound interest is ₹24,000 and ₹26,400 respectively, find the rate of interest per annum.",
    "options": [
      "8%",
      "9%",
      "10%",
      "11%"
    ],
    "correct": 2,
    "answer": "10%",
    "solution": "One year's interest on ₹24,000 = 26400 − 24000 = ₹2,400\nRate = 2400/24000 × 100 = 10%",
    "exam": "CGL - 15 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 676,
    "question": "A loan of Rs. 47600 is to be paid back in two equal annual instalments. If the interest charged is 12 1/2 % per annum, compounded annually, then how much is each installment?",
    "options": [
      "Rs. 28530",
      "Rs. 29200",
      "Rs. 28350",
      "Rs. 23800"
    ],
    "correct": 2,
    "answer": "Rs. 28350",
    "solution": "Rate = 1/8, so discount factor = 8/9\n47600 = x(8/9) + x(64/81) = 136x/81\nx = 47600 × 81/136 = Rs. 28350",
    "exam": "CGL - 16 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 677,
    "question": "The compound interest (compounding half yearly) received on Rs. 6000 for 1.5 years is Rs. 1986. What is the rate of interest per annum?",
    "options": [
      "20 percent",
      "25 percent",
      "40 percent",
      "30 percent"
    ],
    "correct": 0,
    "answer": "20 percent",
    "solution": "Amount = 6000 + 1986 = 7986\n7986/6000 = 1.331 = 1.1³ over 3 half-years\nRate per half-year = 10%, so 20% per annum",
    "exam": "CGL - 16 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 678,
    "question": "An engineer splits an investment of ₹6,00,000 into two equal parts. The first part is invested at an annual simple interest rate of 8%, and the second part is invested at an annual simple interest rate of 11%. If both parts are invested for a duration of 5 years, calculate the total simple interest earned from both investments combined.",
    "options": [
      "₹2,00,000",
      "₹2,25,000",
      "₹2,22,000",
      "₹2,85,000"
    ],
    "correct": 3,
    "answer": "₹2,85,000",
    "solution": "Each part = ₹3,00,000\nFirst: 300000 × 8% × 5 = 1,20,000\nSecond: 300000 × 11% × 5 = 1,65,000\nTotal = ₹2,85,000",
    "exam": "CGL - 16 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 679,
    "question": "A laptop is available for ₹66,550 by cash payment or by paying ₹50,000 as down payment and the balance in three equal annual instalments. If interest is charged at 10% per annum compounded annually, what is the amount of each instalment?",
    "options": [
      "₹6,655",
      "₹6,500",
      "₹6,750",
      "₹6,810"
    ],
    "correct": 0,
    "answer": "₹6,655",
    "solution": "Balance = 66550 − 50000 = ₹16,550\nx/1.1 + x/1.21 + x/1.331 = 16550\nMultiply by 1.331: x(1.21 + 1.1 + 1) = 3.31x = 22028.05\nx = ₹6,655",
    "exam": "CGL - 16 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 680,
    "question": "A certain sum of money amounts to ₹5,832 in 2 years at 8% per annum compound interest. Find the principal.",
    "options": [
      "₹4000",
      "₹4700",
      "₹5000",
      "₹5500"
    ],
    "correct": 2,
    "answer": "₹5000",
    "solution": "Amount = P × 1.08² = 1.1664P\nP = 5832 ÷ 1.1664 = ₹5000",
    "exam": "CGL - 16 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 681,
    "question": "A textile trader borrowed ₹1,25,000 and agreed to repay the loan under simple interest terms. After 4 years, he repaid ₹1,65,000. If he had borrowed ₹2,00,000 at the same rate for 7 years, calculate the amount he would have repaid.",
    "options": [
      "₹3,12,000",
      "₹3,55,000",
      "₹3,88,000",
      "₹3,19,000"
    ],
    "correct": 0,
    "answer": "₹3,12,000",
    "solution": "Interest = 165000 − 125000 = 40000 in 4 years\nRate = 40000 ÷ (125000 × 4) × 100 = 8%\nNew interest = 200000 × 8% × 7 = 1,12,000\nAmount = ₹3,12,000",
    "exam": "CGL - 16 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 682,
    "question": "A sum of ₹80,000 is invested at a compound interest rate of 7% per annum compounded quarterly. What is the amount after 1 year?",
    "options": [
      "≈ ₹85,816.30",
      "≈ ₹85,600",
      "≈ ₹85,748.72",
      "≈ ₹85,900.62"
    ],
    "correct": 2,
    "answer": "≈ ₹85,748.72",
    "solution": "Quarterly rate = 7/4 = 1.75%, 4 periods\nAmount = 80000 × 1.0175⁴\n1.0175⁴ ≈ 1.071859\nAmount ≈ ₹85,748.72",
    "exam": "CGL - 16 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 683,
    "question": "A sum becomes ₹15,876 in 2 years at 12% compound interest annually. Find the principal.",
    "options": [
      "₹12,656.25",
      "₹12,500",
      "₹12,332.75",
      "₹12,400"
    ],
    "correct": 0,
    "answer": "₹12,656.25",
    "solution": "Amount = P × (1.12)² = 1.2544P\nP = 15876 ÷ 1.2544 = ₹12,656.25",
    "exam": "CGL - 16 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 684,
    "question": "A laptop is available for ₹25,800 in cash or for ₹4,200 as a down payment and three equal annual instalments. If the seller charges interest at 12% per annum compounded annually, calculate the amount of each instalment.",
    "options": [
      "₹8,993",
      "₹9,150",
      "₹9,452",
      "₹9,720"
    ],
    "correct": 0,
    "answer": "₹8,993",
    "solution": "Balance = 25800 − 4200 = ₹21,600\nx/1.12 + x/1.12² + x/1.12³ = 21600\nx × 2.4018 = 21600\nx ≈ ₹8,993",
    "exam": "CGL - 16 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Hard"
  },
  {
    "id": 685,
    "question": "A person invested certain amounts in three different schemes A, B, and C at simple interest rates of 8% p.a., 10% p.a., and 13% p.a. respectively. If the total interest in one year was ₹3,360 and the amount invested in Scheme C was 300% of the amount in Scheme A and 400% of the amount in Scheme B, what was the amount invested in Scheme A?",
    "options": [
      "₹7,127",
      "₹7,500",
      "₹6,165",
      "₹8,500"
    ],
    "correct": 2,
    "answer": "₹6,165",
    "solution": "C = 3A = 4B; let C = 12k, A = 4k, B = 3k\nInterest = 0.32k + 0.30k + 1.56k = 2.18k = 3360\nk ≈ 1541.3, so A = 4k ≈ ₹6,165",
    "exam": "CGL - 16 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 686,
    "question": "A sum of money amounts to ₹13,225 in 2 years at 15% Compound Interest annually. Find the sum.",
    "options": [
      "₹10,000",
      "₹9,500",
      "₹11,000",
      "₹10,500"
    ],
    "correct": 0,
    "answer": "₹10,000",
    "solution": "A = P × (1.15)² = 1.3225P\nP = 13225 ÷ 1.3225 = ₹10,000",
    "exam": "CGL - 16 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 687,
    "question": "₹800 is lent at a certain rate of simple interest. After 4 months, another ₹1200 is lent at a rate which is twice the original rate. If the total simple interest after 1 year is ₹96, find the original rate.",
    "options": [
      "4%",
      "5%",
      "8%",
      "7%"
    ],
    "correct": 0,
    "answer": "4%",
    "solution": "Let rate = r%\n₹800 for 1 year: 8r\n₹1200 at 2r% for 8 months: 1200 × 2r × (8/12)/100 = 16r\n8r + 16r = 96, so r = 4%",
    "exam": "CGL - 17 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 688,
    "question": "A sum of ₹12000 is divided into two parts and lent at 6% and 11% simple interest respectively. If the total annual interest earned is ₹960, find the amount lent at 11%.",
    "options": [
      "₹5000",
      "₹4800",
      "₹7000",
      "₹8000"
    ],
    "correct": 1,
    "answer": "₹4800",
    "solution": "Let x be lent at 11%, so 12000 − x at 6%\n0.11x + 0.06(12000 − x) = 960\n0.05x + 720 = 960\nx = ₹4800",
    "exam": "CGL - 17 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 689,
    "question": "A sum of ₹8000 amounts to ₹9245 in 2 years at compound interest (compounded annually). What is the annual rate of interest?",
    "options": [
      "6.5%",
      "7%",
      "7.5%",
      "8%"
    ],
    "correct": 2,
    "answer": "7.5%",
    "solution": "(1 + r)² = 9245/8000 = 1.155625\n1 + r = 1.075\nr = 7.5%",
    "exam": "CGL - 17 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 690,
    "question": "An amount of ₹8000 is divided into two parts, the first part is lent at 5% simple interest and the second at 8% simple interest. If the total annual interest earned is ₹520, find the sum lent at 5%.",
    "options": [
      "₹4500",
      "₹3500",
      "₹4000",
      "₹5000"
    ],
    "correct": 2,
    "answer": "₹4000",
    "solution": "Let x be lent at 5%: 0.05x + 0.08(8000 − x) = 520.\n640 − 0.03x = 520 → 0.03x = 120.\nx = ₹4000.",
    "exam": "CGL - 17 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 691,
    "question": "A woman invests ₹20,000. She lends one part to A for 2 years at 8% per annum SI and the rest to B for 2 years at 12% per annum SI. If the total interest from both is ₹4,160, find the amount lent to A.",
    "options": [
      "₹6,000",
      "₹8,000",
      "₹12,000",
      "₹14,000"
    ],
    "correct": 1,
    "answer": "₹8,000",
    "solution": "Two-year rates: 16% for A, 24% for B.\n0.16x + 0.24(20000 − x) = 4160 → 4800 − 0.08x = 4160.\n0.08x = 640 → x = ₹8,000.",
    "exam": "CGL - 17 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 692,
    "question": "X borrowed ₹8000 from Y on 10 January 2024 at a simple interest rate of 12% per annum. X decided to repay the loan on 10 July 2024. How much total amount must X return to Y?",
    "options": [
      "₹8400",
      "₹8560",
      "₹8480",
      "₹8600"
    ],
    "correct": 2,
    "answer": "₹8480",
    "solution": "10 January to 10 July = 6 months = 1/2 year.\nSI = 8000 × 12 × 1/2 ÷ 100 = ₹480.\nAmount = 8000 + 480 = ₹8480.",
    "exam": "CGL - 18 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 693,
    "question": "A person invested a total sum of ₹4500 in three different schemes of simple interest at 3%, 4%, and 6% per annum. At the end of one year, he got the same interest from all three schemes. What was the amount (in ₹) invested at 4%?",
    "options": [
      "₹1000",
      "₹1500",
      "₹2000",
      "₹1200"
    ],
    "correct": 1,
    "answer": "₹1500",
    "solution": "Equal interest: 3a = 4b = 6c = k, so a : b : c = 1/3 : 1/4 : 1/6 = 4 : 3 : 2.\nTotal parts = 9, 1 part = 4500 ÷ 9 = 500.\nAt 4%: 3 × 500 = ₹1500.",
    "exam": "CGL - 18 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 694,
    "question": "Amit borrowed Rs. 1500 at simple interest for a number of years equal to the rate of interest. At the end of the loan term, he paid Rs. 540 in interest. What was the interest rate?",
    "options": [
      "6%",
      "5%",
      "7%",
      "8%"
    ],
    "correct": 0,
    "answer": "6%",
    "solution": "1500 × r × r/100 = 540\n15r² = 540, so r² = 36\nr = 6%",
    "exam": "CGL - 18 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 695,
    "question": "A person invested ₹15,000 in two different schemes. He invested one part for 5 years at 4% simple interest and the other part for the same duration at 6% simple interest. If the interest earned from the second part was ₹1,500 more than the interest earned from the first part, how much money was invested in the second scheme?",
    "options": [
      "₹7,000",
      "₹8,000",
      "₹9,000",
      "₹10,000"
    ],
    "correct": 2,
    "answer": "₹9,000",
    "solution": "Let x be in the 6% scheme, 15000 − x in the 4% scheme\nInterest: 0.30x and 0.20(15000 − x)\n0.30x − 3000 + 0.20x = 1500\n0.5x = 4500, so x = ₹9,000",
    "exam": "CGL - 18 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 696,
    "question": "A charitable trust of ₹8,00,000 earns simple interest at 8% per annum. This interest is used to fund three grants. If the first and second grants are ₹25,000 and ₹20,000 respectively, what is the value of the third grant?",
    "options": [
      "₹19,000",
      "₹22,000",
      "₹15,000",
      "₹24,000"
    ],
    "correct": 0,
    "answer": "₹19,000",
    "solution": "Annual interest = 800000 × 8/100 = ₹64,000\nThird grant = 64000 − 25000 − 20000 = ₹19,000",
    "exam": "CGL - 18 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 697,
    "question": "Suppose ₹P is invested, and after 3 years at 10% simple interest, it yields ₹Q interest. If ₹Q is then invested for 3 years at 10% simple interest, it yields ₹R interest. Which of the following is true?",
    "options": [
      "Q = P + R",
      "Q² = PR",
      "P = Q + R",
      "P² = QR"
    ],
    "correct": 1,
    "answer": "Q² = PR",
    "solution": "Q = P × 30/100 = 0.3P\nR = 0.3Q\nQ/P = R/Q = 0.3, so Q² = PR",
    "exam": "CGL - 18 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 698,
    "question": "Sneha lent ₹24,000 to Vikas on 4 April 2024 at a simple interest rate of 5% per annum. Vikas plans to pay back the entire amount on 16 June 2024. What is the total amount Vikas needs to return?",
    "options": [
      "₹24,120",
      "₹24,180",
      "₹24,240",
      "₹24,300"
    ],
    "correct": 2,
    "answer": "₹24,240",
    "solution": "Days: April 26 + May 31 + June 16 = 73 days = 73/365 = 1/5 year.\nSI = 24000 × 5 × (1/5) ÷ 100 = ₹240.\nAmount = 24000 + 240 = ₹24,240.",
    "exam": "CGL - 19 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 699,
    "question": "If P, Q, and R are three amounts of money such that Q is the simple interest on P, and R is the simple interest on Q, all for the same time and at the same rate of interest, then which of the following is true?",
    "options": [
      "Q² = PR",
      "P² = QR",
      "R² = PQ",
      "P + Q = R"
    ],
    "correct": 0,
    "answer": "Q² = PR",
    "solution": "With the same rate and time, SI = k × principal for a fixed k.\nQ = kP and R = kQ, so Q/P = R/Q.\nHence Q² = PR.",
    "exam": "CGL - 19 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 700,
    "question": "A person invested ₹12,000 at 5% simple interest and ₹8,000 at 10% simple interest for the same period. If the total interest earned is ₹2,800, what was the time duration?",
    "options": [
      "1 year",
      "3 years",
      "2 years",
      "4 years"
    ],
    "correct": 2,
    "answer": "2 years",
    "solution": "Interest per year = 12000 × 5% + 8000 × 10% = 600 + 800 = ₹1400\nTime = 2800 ÷ 1400 = 2 years",
    "exam": "CGL - 19 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 701,
    "question": "At what rate of simple interest per annum will ₹5,000 amount to ₹6,500 in 3 years?",
    "options": [
      "8%",
      "10%",
      "12%",
      "15%"
    ],
    "correct": 1,
    "answer": "10%",
    "solution": "SI = 6500 − 5000 = ₹1500\nRate = 1500 × 100 ÷ (5000 × 3) = 10%",
    "exam": "CGL - 19 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 702,
    "question": "A sum of money triples itself in 8 years at simple interest. In how many years will it become 7 times itself at the same interest rate?",
    "options": [
      "18 years",
      "24 years",
      "20 years",
      "16 years"
    ],
    "correct": 1,
    "answer": "24 years",
    "solution": "Tripling means interest = 2 × principal in 8 years, so 25% per year.\nBecoming 7 times needs interest = 6 × principal = 600%\nTime = 600 ÷ 25 = 24 years",
    "exam": "CGL - 19 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 703,
    "question": "A total of ₹2200 is invested in three parts at 1%, 2%, and 3% per annum simple interest respectively. If the interest earned from each part after one year is equal, what is the sum invested at 3%?",
    "options": [
      "₹600",
      "₹800",
      "₹1200",
      "₹400"
    ],
    "correct": 3,
    "answer": "₹400",
    "solution": "Equal interest means parts are in the ratio 1/1 : 1/2 : 1/3 = 6 : 3 : 2\nTotal parts = 11, so one part = 2200 ÷ 11 = 200\nSum at 3% = 2 × 200 = ₹400",
    "exam": "CGL - 19 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 704,
    "question": "A sum of money amounts to ₹12,000 in 5 years and ₹14,400 in 9 years at simple interest. What is the principal?",
    "options": [
      "₹8,000",
      "₹9,000",
      "₹10,000",
      "₹10,500"
    ],
    "correct": 1,
    "answer": "₹9,000",
    "solution": "Interest for 4 years = 14400 − 12000 = 2400, so 600 per year\nInterest for 5 years = 3000\nPrincipal = 12000 − 3000 = ₹9,000",
    "exam": "CGL - 1 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 705,
    "question": "A sum of money becomes ₹1,452 in 2 years and ₹1,320 in 1 year. Find the rate of compound interest.",
    "options": [
      "12%",
      "10%",
      "5%",
      "8%"
    ],
    "correct": 1,
    "answer": "10%",
    "solution": "Amount after year 2 ÷ amount after year 1 = 1 + r/100\n1452/1320 = 1.1\nRate = 10%",
    "exam": "CGL - 1 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 706,
    "question": "A trader borrowed ₹90,000 at a fixed rate of simple interest. After 5 years, he repaid ₹1,21,500. If he had borrowed ₹1,50,000 at the same rate and for the same period, what would have been the total amount repaid?",
    "options": [
      "₹1,04,500",
      "₹2,02,500",
      "₹2,03,300",
      "₹1,05,900"
    ],
    "correct": 1,
    "answer": "₹2,02,500",
    "solution": "SI = 121500 − 90000 = 31500\nRate = 31500 × 100/(90000 × 5) = 7%\nSI on 150000 = 150000 × 7 × 5/100 = 52500\nAmount = ₹2,02,500",
    "exam": "CGL - 1 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 707,
    "question": "A person invested a total sum of ₹2700 in three different schemes of simple interest at 3%, 4%, and 6% per annum. At the end of one year, he got the same interest from all three schemes. What was the amount (in ₹) invested at 4%?",
    "options": [
      "₹1200",
      "₹900",
      "₹600",
      "₹800"
    ],
    "correct": 1,
    "answer": "₹900",
    "solution": "Equal interest means amounts are in the ratio 1/3 : 1/4 : 1/6 = 4 : 3 : 2\nTotal parts = 9, one part = 2700 ÷ 9 = 300\nAmount at 4% = 3 × 300 = ₹900",
    "exam": "CGL - 20 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 708,
    "question": "A sum becomes 3 times of itself in 8 years under simple interest. In how many years will it become 7 times itself at the same rate?",
    "options": [
      "16 years",
      "20 years",
      "24 years",
      "28 years"
    ],
    "correct": 2,
    "answer": "24 years",
    "solution": "Interest of 200% in 8 years means 25% per year.\n7 times needs 600% interest\nTime = 600 ÷ 25 = 24 years",
    "exam": "CGL - 20 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 709,
    "question": "A certain amount triples its initial value after 8 years of compounding interest. How many years will it take for it to grow to eighty-one times its original amount?",
    "options": [
      "24",
      "30",
      "32",
      "36"
    ],
    "correct": 2,
    "answer": "32",
    "solution": "Under compound interest the amount triples every 8 years.\n81 = 3^4, so it takes 4 × 8 = 32 years.",
    "exam": "CGL - 20 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 710,
    "question": "A businessman took a loan of ₹12,000 from a bank on 1 May 2025 with simple interest at 8% per annum. He decided to clear the loan on 1 November 2025. How much amount did he pay back to the bank?",
    "options": [
      "₹12,450",
      "₹12,480",
      "₹12,520",
      "₹12,600"
    ],
    "correct": 1,
    "answer": "₹12,480",
    "solution": "1 May to 1 November = 6 months = 1/2 year.\nSI = 12000 × 8 × 1/2 ÷ 100 = ₹480.\nAmount = ₹12,480.",
    "exam": "CGL - 20 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 711,
    "question": "How much will the compound interest on Rs. 24000 at 16% per annum for 9 months if it is compounded quarterly?",
    "options": [
      "2,887",
      "3,107",
      "3,012",
      "2,997"
    ],
    "correct": 3,
    "answer": "2,997",
    "solution": "Quarterly rate = 4%, and 9 months = 3 quarters.\nAmount = 24000 × 1.04³ = 24000 × 1.124864 = 26996.74.\nCI ≈ 26996.74 − 24000 ≈ Rs. 2,997.",
    "exam": "CGL - 20 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 712,
    "question": "What is the compound interest on Rs. 12000 for 2 years at 5% per annum?",
    "options": [
      "1200",
      "1230",
      "1260",
      "1300"
    ],
    "correct": 1,
    "answer": "1230",
    "solution": "Amount = 12000 × (1.05)² = 12000 × 1.1025 = 13230\nCI = 13230 − 12000 = Rs. 1230",
    "exam": "CGL - 21 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 713,
    "question": "A certain sum becomes 5 times itself in 12 years at simple interest. In how many years will it become 9 times itself at the same rate?",
    "options": [
      "20 years",
      "22 years",
      "24 years",
      "26 years"
    ],
    "correct": 2,
    "answer": "24 years",
    "solution": "Interest of 4P is earned in 12 years, so P per 3 years\nTo become 9 times, interest needed = 8P\nTime = 8 × 3 = 24 years",
    "exam": "CGL - 21 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 714,
    "question": "A sum of money invested at compound interest amounts to three times itself in 5 years. In how many years will it become 27 times itself?",
    "options": [
      "12 years",
      "15 years",
      "18 years",
      "20 years"
    ],
    "correct": 1,
    "answer": "15 years",
    "solution": "The sum triples every 5 years\n27 = 3³, so it needs 3 such periods\nTime = 3 × 5 = 15 years",
    "exam": "CGL - 21 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 715,
    "question": "If the simple interest on a sum of Rs. P at 8% per annum for 3 years is equal to the simple interest on Rs. Q at 6% per annum for 4 years, then what is the ratio of P to Q?",
    "options": [
      "1:2",
      "3:4",
      "4:3",
      "1:1"
    ],
    "correct": 3,
    "answer": "1:1",
    "solution": "P × 8 × 3 = Q × 6 × 4\n24P = 24Q, so P : Q = 1 : 1",
    "exam": "CGL - 21 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 716,
    "question": "A businessman invests Rs. 85,000 at a rate of 10% compound interest per annum, compounded annually. Find the interest for the 3rd year only.",
    "options": [
      "Rs. 10,285",
      "Rs. 9,350",
      "Rs. 8,500",
      "Rs. 11,250"
    ],
    "correct": 0,
    "answer": "Rs. 10,285",
    "solution": "Amount after 2 years = 85000 × 1.1² = 102850\nInterest in 3rd year = 10% of 102850 = Rs. 10,285",
    "exam": "CGL - 21 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 717,
    "question": "Navneeta lent ₹8200 to Kavya at 3% annual compound interest for 3 years. The amount Navneeta receives after 3 years is: (approximately)",
    "options": [
      "₹8960",
      "₹6340",
      "₹7740",
      "₹8741"
    ],
    "correct": 0,
    "answer": "₹8960",
    "solution": "Amount = 8200 × 1.03³ = 8200 × 1.092727.\n≈ ₹8960.",
    "exam": "CGL - 22 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 718,
    "question": "A sum fetched a total simple interest of ₹1376.70 at the rate of interest of 5% per annum in 6 years. What is the sum?",
    "options": [
      "₹4520",
      "₹4589",
      "₹4890",
      "₹5210"
    ],
    "correct": 1,
    "answer": "₹4589",
    "solution": "SI = P × 5 × 6/100 = 0.3P.\nP = 1376.70 ÷ 0.3 = ₹4589.",
    "exam": "CGL - 22 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 719,
    "question": "Find the annual rate of compound interest at which a sum of ₹8,000 becomes ₹9,261 in 3 years.",
    "options": [
      "2%",
      "5%",
      "8%",
      "10%"
    ],
    "correct": 1,
    "answer": "5%",
    "solution": "(1 + r)³ = 9261/8000 = (21/20)³.\n1 + r = 21/20, so r = 5%.",
    "exam": "CGL - 22 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 720,
    "question": "A trader invested ₹8,40,000. One-third was invested for 12 years, one-fourth for 10 years, and the remainder for 8 years. All investments earned 10% per annum simple interest. Find the total interest.",
    "options": [
      "₹8,00,000",
      "₹8,29,000",
      "₹8,26,000",
      "₹8,20,000"
    ],
    "correct": 2,
    "answer": "₹8,26,000",
    "solution": "Parts: ₹2,80,000, ₹2,10,000 and ₹3,50,000.\nInterest = 280000 × 1.2 + 210000 × 1.0 + 350000 × 0.8.\n= 336000 + 210000 + 280000 = ₹8,26,000.",
    "exam": "CGL - 22 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 721,
    "question": "Anurag and Bhavya have equal savings. Anurag invests all his savings at 10% compound interest per annum for 2 years. Bhavya invests 66 2/3% of her savings at R% simple interest per annum and the remaining 33 1/3% at 6% simple interest per annum, both for 2 years. If their interests are equal, what is R + 7 1/4?",
    "options": [
      "20%",
      "18%",
      "21%",
      "22%"
    ],
    "correct": 0,
    "answer": "20%",
    "solution": "Anurag's CI for 2 years at 10% = 21% of P.\nBhavya: (2/3)(2R)% + (1/3)(12)% = (4R/3 + 4)% of P\n4R/3 + 4 = 21, so R = 12.75\nR + 7.25 = 20%",
    "exam": "CGL - 22 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 722,
    "question": "A loan of ₹18,000 is repaid in 11 equal monthly instalments of ₹1,800 each, payable at the end of successive months starting from the first month. If interest is simple, what annual rate of interest is implied by these instalments under the standard average-due-date method?",
    "options": [
      "20%",
      "18%",
      "22%",
      "24%"
    ],
    "correct": 0,
    "answer": "20%",
    "solution": "Total paid = 11 × 1800 = 19800, so interest = 1800.\nAverage due date of instalments at months 1 to 11 = 6 months.\nTreat ₹18,000 as borrowed for 6 months: 18000 × r × 1/2 = 1800\nr = 20% per annum",
    "exam": "CGL - 22 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 723,
    "question": "The value of a sum of ₹6,400 increases to ₹8,100 in 2 years under compound interest. Calculate the rate of interest per annum.",
    "options": [
      "15.5%",
      "8.5%",
      "12.5%",
      "5.5%"
    ],
    "correct": 2,
    "answer": "12.5%",
    "solution": "(1 + r)² = 8100/6400 = (9/8)²\n1 + r = 9/8, so r = 1/8 = 12.5%",
    "exam": "CGL - 22 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 724,
    "question": "A shipping company invested ₹25,00,000. One-fifth was invested at 8% simple interest per annum, two-fifths at 10% simple interest per annum, and the remainder at 12% simple interest per annum. Find the total interest generated over 7 years.",
    "options": [
      "₹17,30,000",
      "₹18,20,000",
      "₹16,25,000",
      "₹15,50,000"
    ],
    "correct": 1,
    "answer": "₹18,20,000",
    "solution": "Parts: ₹5,00,000 at 8%, ₹10,00,000 at 10%, ₹10,00,000 at 12%.\nYearly interest = 40,000 + 1,00,000 + 1,20,000 = 2,60,000\nOver 7 years = ₹18,20,000",
    "exam": "CGL - 22 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 725,
    "question": "A sum of money becomes 2.25 times itself in 2 years at compound interest. What is the rate of interest?",
    "options": [
      "40%",
      "50%",
      "60%",
      "75%"
    ],
    "correct": 1,
    "answer": "50%",
    "solution": "(1 + r)² = 2.25.\n1 + r = 1.5.\nr = 50%.",
    "exam": "CGL - 22 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 726,
    "question": "What will be the compound interest on a sum of Rs. 40,000 after 3 years at the rate of 5% p.a.?",
    "options": [
      "6,105",
      "6,205",
      "6,305",
      "6,405"
    ],
    "correct": 2,
    "answer": "6,305",
    "solution": "Amount = 40000 × 1.05³ = 40000 × 1.157625 = 46305.\nCI = 46305 − 40000 = Rs. 6,305.",
    "exam": "CGL - 22 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 727,
    "question": "If the simple interest on a certain sum of money for 4 years at 5% per annum is ₹800, what would be the simple interest on the same sum for 6 years at 10% per annum?",
    "options": [
      "₹2,000",
      "₹2,200",
      "₹2,400",
      "₹2,600"
    ],
    "correct": 2,
    "answer": "₹2,400",
    "solution": "P × 5 × 4/100 = 800 → P = 4000.\nNew SI = 4000 × 10 × 6/100.\n= ₹2,400.",
    "exam": "CGL - 22 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 728,
    "question": "What will be the amount to be paid at the end of 3 years on Rs. 6000 at 5% per annum compounded annually?",
    "options": [
      "6,845.75",
      "7,045.75",
      "6,945.75",
      "6,955.75"
    ],
    "correct": 2,
    "answer": "6,945.75",
    "solution": "Amount = 6000 × 1.05³.\n= 6000 × 1.157625 = Rs. 6,945.75.",
    "exam": "CGL - 22 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 729,
    "question": "A certain sum amounts to ₹1,08,864 at the rate of 40% per annum in two years, with interest compounded half-yearly. What will be the amount payable (in ₹) on the same sum at the same rate and for the same time, if the interest is compounded annually?",
    "options": [
      "1,07,300",
      "1,02,900",
      "1,08,200",
      "1,07,600"
    ],
    "correct": 1,
    "answer": "1,02,900",
    "solution": "Half-yearly: 20% for 4 periods, factor 1.2⁴ = 2.0736\nPrincipal = 108864 ÷ 2.0736 = 52500\nAnnually: 52500 × 1.4² = 52500 × 1.96 = 102900",
    "exam": "CGL - 23 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 730,
    "question": "The simple interest earned on three different sums is in the ratio 5 : 7 : 9. The sums are in the ratio 10 : 14 : 15, and the time periods are in the ratio 3 : 4 : 5. What is the ratio of the rates of interest?",
    "options": [
      "100 : 78 : 64",
      "100 : 78 : 72",
      "100 : 75 : 72",
      "100 : 75 : 64"
    ],
    "correct": 2,
    "answer": "100 : 75 : 72",
    "solution": "Rate ∝ SI ÷ (Principal × Time)\n5/30 : 7/56 : 9/75 = 1/6 : 1/8 : 3/25\nMultiply by 600: 100 : 75 : 72",
    "exam": "CGL - 23 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 731,
    "question": "A sum of money doubles itself in 5 years at compound interest. Find the approximate rate of interest per annum.",
    "options": [
      "10.87%",
      "14.87%",
      "21.87%",
      "19.87%"
    ],
    "correct": 1,
    "answer": "14.87%",
    "solution": "(1 + r)⁵ = 2.\n1 + r = 2^(1/5) ≈ 1.1487.\nr ≈ 14.87%.",
    "exam": "CGL - 23 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 732,
    "question": "A farmer borrows ₹2,00,000 at simple interest. After 9 years, he repays a total amount of ₹2,88,000 to fully settle the loan. If another farmer borrows ₹3,00,000 at the same rate for 15 years, how much more interest would he pay compared to the first farmer?",
    "options": [
      "₹1,32,000",
      "₹1,34,000",
      "₹1,39,000",
      "₹1,44,000"
    ],
    "correct": 0,
    "answer": "₹1,32,000",
    "solution": "First farmer's interest = 2,88,000 − 2,00,000 = 88,000.\nSI ∝ principal × time: second = 88,000 × (3/2) × (15/9) = 2,20,000.\nExtra = 2,20,000 − 88,000 = ₹1,32,000.",
    "exam": "CGL - 23 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 733,
    "question": "A remote district had a population of 2,50,000 which grew to 2,81,382 over a span of few years. If the average annual population growth rate was 4%, approximately how many years did it take to reach the new population?",
    "options": [
      "2 years",
      "3 years",
      "4 years",
      "5 years"
    ],
    "correct": 1,
    "answer": "3 years",
    "solution": "Growth factor = 281382 ÷ 250000 ≈ 1.1255\n1.04² = 1.0816, 1.04³ = 1.1249\n1.1249 is closest to 1.1255, so about 3 years",
    "exam": "CGL - 23 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 734,
    "question": "A retailer borrows ₹2,00,000 from a bank at a 10% compound interest rate per annum for 2 years to set up a delivery system. After 2 years, the total amount paid includes a 15% service tax on the compound interest. He then distributes this total cost equally across 1000 deliveries. Estimate the average delivery cost (in ₹), rounded to the nearest rupee?",
    "options": [
      "₹250",
      "₹254",
      "₹248",
      "₹262"
    ],
    "correct": 2,
    "answer": "₹248",
    "solution": "Amount = 200000 × 1.1² = ₹2,42,000, so CI = ₹42,000\nService tax = 15% of 42000 = ₹6,300\nTotal paid = 242000 + 6300 = ₹2,48,300\nPer delivery = 248300 ÷ 1000 ≈ ₹248",
    "exam": "CGL - 23 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 735,
    "question": "The compound interest on a certain sum for 2 years at 10% per annum is ₹840. Find the simple interest on the same sum at the same rate and period.",
    "options": [
      "₹850",
      "₹820",
      "₹780",
      "₹800"
    ],
    "correct": 3,
    "answer": "₹800",
    "solution": "CI for 2 years at 10% = 21% of P = 840, so P = ₹4,000\nSI = 4000 × 10 × 2/100 = ₹800",
    "exam": "CGL - 23 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 736,
    "question": "A sum amounts to ₹6,600 in 2 years and ₹7,200 in 4 years at simple interest. What is the rate of interest per annum?",
    "options": [
      "6%",
      "8%",
      "5%",
      "9%"
    ],
    "correct": 2,
    "answer": "5%",
    "solution": "Interest for 2 years = 7200 − 6600 = 600, so 300 per year.\nPrincipal = 6600 − 600 = 6000.\nRate = 300/6000 × 100 = 5%.",
    "exam": "CGL - 23 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 737,
    "question": "A sum of money doubles itself at compound interest in 15 years. In how many years will it become eight times?",
    "options": [
      "45",
      "40",
      "42",
      "35"
    ],
    "correct": 0,
    "answer": "45",
    "solution": "8 = 2³, so the sum must double three times.\nTime = 3 × 15 = 45 years.",
    "exam": "CGL - 23 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 738,
    "question": "In 10 years, the simple interest on certain sum of money is 7/20 of the principal. The annual rate of interest is:",
    "options": [
      "3%",
      "3.5%",
      "3.75%",
      "4%"
    ],
    "correct": 1,
    "answer": "3.5%",
    "solution": "SI = 7/20 P = 35% of P over 10 years\nRate = 35 ÷ 10 = 3.5% per annum",
    "exam": "CGL - 24 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 739,
    "question": "When the difference between compound interest, compounded annually, and simple interest for three years is ₹217 at 10% interest per annum, the principal is ₹_____.",
    "options": [
      "8,200",
      "7,420",
      "7,000",
      "6,425"
    ],
    "correct": 2,
    "answer": "7,000",
    "solution": "For 3 years, CI − SI = P(r/100)²(3 + r/100)\n= P × 0.01 × 3.1 = 0.031P\n0.031P = 217 → P = ₹7,000",
    "exam": "CGL - 24 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 740,
    "question": "A sum of money becomes 3 times in 6 years at compound interest. Find the approximate annual rate of interest.",
    "options": [
      "10%",
      "14%",
      "17%",
      "20%"
    ],
    "correct": 3,
    "answer": "20%",
    "solution": "(1 + r)⁶ = 3\nTry 20%: 1.2² = 1.44, 1.2⁶ = 1.44³ ≈ 2.99\nSo r ≈ 20%",
    "exam": "CGL - 24 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 741,
    "question": "A woman invested one-third of her savings at 8% simple interest for 6 years and the remaining amount at 10% simple interest for 4 years. At the end of the investment periods, the total simple interest earned from both investments was ₹18,240. Determine her total savings.",
    "options": [
      "₹43,452",
      "₹42,750",
      "₹44,521",
      "₹45,100"
    ],
    "correct": 1,
    "answer": "₹42,750",
    "solution": "Interest on S/3 = (S/3) × 48% = 0.16S\nInterest on 2S/3 = (2S/3) × 40% ≈ 0.2667S\nTotal = 0.42667S = 18240\nS = ₹42,750",
    "exam": "CGL - 24 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 742,
    "question": "A cooperative bank lends ₹5,00,000 to a trader at simple interest. After 8 years, he repays a total amount of ₹7,00,000 to settle the loan. Another trader borrows ₹7,50,000 at the same rate but for 12 years. Calculate the difference in interest paid by the second trader compared to the first.",
    "options": [
      "₹2,80,000",
      "₹2,25,000",
      "₹2,50,000",
      "₹1,50,000"
    ],
    "correct": 2,
    "answer": "₹2,50,000",
    "solution": "First interest = 7,00,000 − 5,00,000 = 2,00,000\nRate = 2,00,000 × 100/(5,00,000 × 8) = 5%\nSecond interest = 7,50,000 × 5 × 12/100 = 4,50,000\nDifference = ₹2,50,000",
    "exam": "CGL - 24 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 743,
    "question": "A sum of ₹8000 is lent out in two parts, one at 5% simple interest and the other at 7% simple interest. If the annual interest is ₹500, the sum lent at 7% is:",
    "options": [
      "₹3000",
      "₹4000",
      "₹4500",
      "₹5000"
    ],
    "correct": 3,
    "answer": "₹5000",
    "solution": "Let ₹x be lent at 7%, so ₹(8000 − x) at 5%\n0.07x + 0.05(8000 − x) = 500\n0.02x + 400 = 500 ⇒ x = 5000\nSum at 7% = ₹5000",
    "exam": "CGL - 24 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 744,
    "question": "Vidhya lent Rs. 6000 to Kavya for 3 years at the rate of 4% per annum compound interest. Calculate the amount that Vidhya will get after 3 years.",
    "options": [
      "6,849.18",
      "6,750.18",
      "6,749.18",
      "6,649.18"
    ],
    "correct": 2,
    "answer": "6,749.18",
    "solution": "Amount = 6000 × (1.04)³\n(1.04)³ = 1.124864\nAmount = 6000 × 1.124864 = Rs. 6,749.18",
    "exam": "CGL - 24 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 745,
    "question": "A man got 10% of his investment as profit. If he invested Rs. 5000, and the profit was reinvested, what will be the total value after the second year with the same profit rate?",
    "options": [
      "Rs. 6000",
      "Rs. 6050",
      "Rs. 6100",
      "Rs. 6150"
    ],
    "correct": 1,
    "answer": "Rs. 6050",
    "solution": "Reinvesting the profit means compounding at 10%\nAfter year 1: 5000 × 1.1 = 5500\nAfter year 2: 5500 × 1.1 = Rs. 6050",
    "exam": "CGL - 24 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 746,
    "question": "What will the ratio be of the simple interest earned on a given amount at the same interest rate over 6 years compared to that earned over 9 years?",
    "options": [
      "1:3",
      "1:4",
      "2:3",
      "None of these"
    ],
    "correct": 2,
    "answer": "2:3",
    "solution": "Simple interest is proportional to time when principal and rate are fixed\nRatio = 6:9 = 2:3",
    "exam": "CGL - 24 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 747,
    "question": "A certain sum amounts to Rs. 1,600 in two years and to Rs. 2,000 in three years at compound interest when compounded annually. Find the rate of interest.",
    "options": [
      "21%",
      "19%",
      "25%",
      "20%"
    ],
    "correct": 2,
    "answer": "25%",
    "solution": "Interest in the 3rd year = 2000 − 1600 = 400\nIt is earned on 1600, so rate = 400/1600 × 100 = 25%",
    "exam": "CGL - 25 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 748,
    "question": "A donor deposits ₹8,00,000 in a trust that earns 10% simple interest annually. The interest is used to distribute three annual awards. If the second and third awards are ₹35,000 and ₹20,000 respectively, what is the value of the first award?",
    "options": [
      "25,000",
      "30,000",
      "35,000",
      "45,000"
    ],
    "correct": 0,
    "answer": "25,000",
    "solution": "Annual interest = 10% of 8,00,000 = ₹80,000\nFirst award = 80,000 − 35,000 − 20,000 = ₹25,000",
    "exam": "CGL - 25 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 749,
    "question": "Albert invested an amount of Rs. 6000 in a fixed deposit scheme for 3 years at a compound interest rate of 5% p.a. How much will Albert get on maturity of the fixed deposit?",
    "options": [
      "6,955.75",
      "6,445.75",
      "6,345.75",
      "6,945.75"
    ],
    "correct": 3,
    "answer": "6,945.75",
    "solution": "Amount = 6000 × (1.05)³\n(1.05)³ = 1.157625\nAmount = 6000 × 1.157625 = Rs. 6,945.75",
    "exam": "CGL - 25 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 750,
    "question": "Calculate the compound interest on Rs. 5000 for 2 years at 20% per annum when compounded half yearly.",
    "options": [
      "2,120.50",
      "2,520.50",
      "2,322.50",
      "2,320.50"
    ],
    "correct": 3,
    "answer": "2,320.50",
    "solution": "Half-yearly: rate 10%, 4 periods\nAmount = 5000 × 1.1⁴ = 5000 × 1.4641 = 7320.50\nCI = 7320.50 − 5000 = Rs. 2,320.50",
    "exam": "CGL - 25 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 751,
    "question": "If the amount is Rs. 600 and the Principal is Rs. 450, which is compounded yearly for 1 year, calculate the rate of interest.",
    "options": [
      "40%",
      "45%",
      "33.33%",
      "35%"
    ],
    "correct": 2,
    "answer": "33.33%",
    "solution": "Interest for 1 year = 600 − 450 = 150\nRate = 150/450 × 100 = 33.33%",
    "exam": "CGL - 26 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 752,
    "question": "If P = Rs. 1,500, R = 8.5%, and T = 2.5 years, find the simple interest.",
    "options": [
      "Rs. 315",
      "Rs. 310",
      "Rs. 318.75",
      "Rs. 320"
    ],
    "correct": 2,
    "answer": "Rs. 318.75",
    "solution": "SI = P × R × T / 100\n= 1500 × 8.5 × 2.5 / 100 = Rs. 318.75",
    "exam": "CGL - 26 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 753,
    "question": "In how many years will a sum of Rs. 4,000 give a simple interest of Rs. 1,200 at 10% per annum?",
    "options": [
      "2 years",
      "2 years 6 months",
      "3 years",
      "3 years 3 months"
    ],
    "correct": 2,
    "answer": "3 years",
    "solution": "SI per year = 10% of 4000 = 400\nTime = 1200 ÷ 400 = 3 years",
    "exam": "CGL - 26 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 754,
    "question": "Consider the following statements regarding simple interest:\n1. The simple interest on 8,000 for 3 years at 5% per annum is 1,200.\n2. If a sum of money doubles in 10 years at simple interest, then it will become 1.5 times in 6 years.\n3. The simple interest rate required for an amount to become 2.5 times in 5 years is 30%.\nOf these statements, which are correct?",
    "options": [
      "Only 1 is correct",
      "1 and 2 are correct",
      "1 and 3 are correct",
      "All 1, 2, and 3 are correct"
    ],
    "correct": 2,
    "answer": "1 and 3 are correct",
    "solution": "1: 8000 × 5 × 3/100 = 1200, true.\n2: Doubling in 10 years means 10% a year; 1.5 times needs 5 years, so false.\n3: Interest = 150% in 5 years, so 30% a year, true.\nSo 1 and 3 are correct.",
    "exam": "CGL - 26 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 755,
    "question": "The production of bottles rose to 26000 from 16000 in 2 years. Find the rate of growth per annum.",
    "options": [
      "26.47%",
      "37.47%",
      "28.47%",
      "27.47%"
    ],
    "correct": 3,
    "answer": "27.47%",
    "solution": "Growth is compounded: (1 + r)² = 26000/16000 = 1.625\n1 + r = √1.625 ≈ 1.2747\nr ≈ 27.47% per annum",
    "exam": "CGL - 26 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 756,
    "question": "Rs. 1500 is lent out at 6% per annum simple interest for 3 years. Find the amount after 3 years.",
    "options": [
      "1900",
      "2000",
      "1600",
      "1770"
    ],
    "correct": 3,
    "answer": "1770",
    "solution": "SI = 1500 × 6 × 3/100 = 270\nAmount = 1500 + 270 = Rs. 1770",
    "exam": "CGL - 26 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 757,
    "question": "Ria invests ₹P in Scheme A, which offers simple interest at 15% per annum for 4 years, and ₹(P + 1,680) in Scheme B, which offers compound interest at 25% per annum for 2 years, compounded annually. If the ratio of the amounts received from Scheme A and Scheme B is 4 : 5, what is the value of P?",
    "options": [
      "₹6,000",
      "₹5,600",
      "₹6,400",
      "₹7,200"
    ],
    "correct": 0,
    "answer": "₹6,000",
    "solution": "Amount A = P × 1.6\nAmount B = (P + 1680) × (5/4)² = (P + 1680) × 25/16\n1.6P × 5 = 4 × (25/16)(P + 1680) → 8P = 6.25P + 10500\nP = 10500 ÷ 1.75 = ₹6,000",
    "exam": "CGL - 27 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 758,
    "question": "Person A borrows ₹18,000 at 13⅓% per annum simple interest and person B borrows ₹24,000 at 8⅓% per annum simple interest on the same date. At the instant when their payable amounts become equal, what is the total simple interest payable by A and B together?",
    "options": [
      "₹60,000",
      "₹62,000",
      "₹64,000",
      "₹66,000"
    ],
    "correct": 3,
    "answer": "₹66,000",
    "solution": "Yearly SI: A = 18000 × 40/300 = 2400; B = 24000 × 25/300 = 2000\n18000 + 2400t = 24000 + 2000t → t = 15 years\nSI: A = 36000, B = 30000\nTotal = ₹66,000",
    "exam": "CGL - 27 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 759,
    "question": "A vendor invests the same cost price in two items, each costing ₹40,000. He sells one item at a 25% profit and the other at a 25% loss. The average selling price of the two items becomes the principal invested in a 2-year compound interest scheme at 10% per annum. Using algebraic identities, what is the compound interest earned on this investment?",
    "options": [
      "₹8,500",
      "₹8,000",
      "₹8,025",
      "₹8,400"
    ],
    "correct": 3,
    "answer": "₹8,400",
    "solution": "Selling prices: 50,000 and 30,000; average = 40,000\nCI for 2 years at 10% = 40,000 × (1.1² − 1) = 40,000 × 0.21\n= ₹8,400",
    "exam": "CGL - 27 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 760,
    "question": "A total of ₹12,000 is divided between Scheme A and Scheme B. ₹P is invested in A at 12 1/2% simple interest per annum for 3 years and ₹(12,000 − P) in B at 20% compound interest per annum for 2 years. If Scheme B earns ₹64 more interest than Scheme A, find P.",
    "options": [
      "₹6,000",
      "₹6,400",
      "₹6,800",
      "₹7,200"
    ],
    "correct": 1,
    "answer": "₹6,400",
    "solution": "SI in A = P × 12.5% × 3 = 0.375P\nCI in B = (12000 − P)(1.44 − 1) = 0.44(12000 − P)\n0.44(12000 − P) − 0.375P = 64 → 5280 − 0.815P = 64\nP = 5216 ÷ 0.815 = ₹6,400",
    "exam": "CGL - 28 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 761,
    "question": "A person divides ₹47,200 into three parts and invests all three at 6 1/4% per annum simple interest for 4 years, 8 years and 16 years respectively. If the amounts received at the end of the respective periods are equal, what is the difference between the part invested for 4 years and the part invested for 16 years?",
    "options": [
      "₹6,400",
      "₹6,800",
      "₹7,000",
      "₹7,200"
    ],
    "correct": 3,
    "answer": "₹7,200",
    "solution": "Amount factors: 1 + 0.25 = 5/4, 1 + 0.5 = 3/2, 1 + 1 = 2\nParts ∝ 4/5 : 2/3 : 1/2 = 24 : 20 : 15 (total 59)\nOne unit = 47200 ÷ 59 = 800\nDifference = (24 − 15) × 800 = ₹7,200",
    "exam": "CGL - 28 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 762,
    "question": "A sum of ₹50,000 is invested for 3 years. For the first year, the interest is 10% per annum compounded annually; for the second year, it is 20% per annum compounded half-yearly; and for the final year, it is 20% per annum compounded quarterly. Find the approximate total amount after 3 years (round your answer to the nearest rupee). (Take 1.05^4 ≈ 1.2155)",
    "options": [
      "₹99,280",
      "₹80,311",
      "₹80,892",
      "₹1,11,372"
    ],
    "correct": 2,
    "answer": "₹80,892",
    "solution": "Year 1: 50000 × 1.1 = 55000\nYear 2: 10% per half-year twice: 55000 × 1.21 = 66550\nYear 3: 5% per quarter four times: 66550 × 1.2155 ≈ 80891.5\nAmount ≈ ₹80,892",
    "exam": "CGL - 28 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 763,
    "question": "A person invested ₹1,20,000. Two years later, he invested another ₹80,000 at the same simple interest rate. Eight years after the first investment, the combined interest from both investments was ₹1,08,000. Find the rate of interest.",
    "options": [
      "8.5%",
      "5.5%",
      "6.5%",
      "7.5%"
    ],
    "correct": 3,
    "answer": "7.5%",
    "solution": "First sum runs 8 years, second sum 6 years\nInterest = (120000 × 8 + 80000 × 6) × r/100 = 14400r\n14400r = 108000 → r = 7.5%",
    "exam": "CGL - 28 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 764,
    "question": "A sum of money amounts to Rs. 825 in 3 years and to Rs. 950 in 4 years at some rate of simple interest. The sum is:",
    "options": [
      "400/-",
      "410/-",
      "450/-",
      "550/-"
    ],
    "correct": 2,
    "answer": "450/-",
    "solution": "Interest for 1 year = 950 − 825 = 125\nInterest for 3 years = 375\nSum = 825 − 375 = Rs. 450",
    "exam": "CGL - 30 Sep 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 765,
    "question": "A man invests ₹4,000 for 3 years at a certain rate of simple interest. If the principal is increased by ₹2,000 and the rate is kept the same, the interest increases by ₹360. What was the original rate of interest?",
    "options": [
      "5%",
      "8%",
      "6%",
      "10%"
    ],
    "correct": 2,
    "answer": "6%",
    "solution": "The extra ₹360 is the interest on ₹2,000 for 3 years\nR = 360 × 100 / (2000 × 3)\nR = 6%",
    "exam": "CGL - 30 Sep 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 766,
    "question": "₹2,50,000 is invested at 8% compound interest. After 1 year, ₹40,000 is withdrawn. Find the amount after 2 years.",
    "options": [
      "₹2,98,400",
      "₹2,78,400",
      "₹2,48,400",
      "₹2,08,400"
    ],
    "correct": 2,
    "answer": "₹2,48,400",
    "solution": "After year 1: 250000 × 1.08 = 270000\nAfter withdrawal: 270000 − 40000 = 230000\nAfter year 2: 230000 × 1.08 = ₹2,48,400",
    "exam": "CGL - 30 Sep 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 767,
    "question": "The amounts at the end of the 3rd and 4th years on a certain sum are ₹13,310 and ₹14,641 respectively at compound interest. Find the principal.",
    "options": [
      "₹8500",
      "₹9000",
      "₹10000",
      "₹12000"
    ],
    "correct": 2,
    "answer": "₹10000",
    "solution": "Growth factor = 14641 ÷ 13310 = 1.1, so rate = 10%\nP × 1.1³ = 13310\nP = 13310 ÷ 1.331 = ₹10000",
    "exam": "CGL - 5 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 768,
    "question": "A sum of money lent at simple interest amounts to 1.6 times the principal after a certain time. If the rate of interest is numerically double the time (in years), find the approximate annual rate of interest.",
    "options": [
      "9%",
      "11%",
      "16%",
      "14%"
    ],
    "correct": 1,
    "answer": "11%",
    "solution": "SI = 0.6P = P × R × T/100 with R = 2T\n2T² = 60 → T = √30 ≈ 5.48 years\nR = 2T ≈ 10.95% ≈ 11%",
    "exam": "CGL - 5 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 769,
    "question": "A certain amount becomes ₹27,000 in 3 years when compounded annually. It is known that the cube root of the amount and the square root of the principal are both natural numbers. What is the rate of interest per annum?",
    "options": [
      "10%",
      "15%",
      "20%",
      "25%"
    ],
    "correct": 2,
    "answer": "20%",
    "solution": "∛27000 = 30, so 30 = ∛P × (1 + r/100)\nTry r = 20%: P = 27000 ÷ 1.2³ = 27000 ÷ 1.728 = 15625\n√15625 = 125, a natural number, so r = 20%",
    "exam": "CGL - 5 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 770,
    "question": "The compound interest on a sum for 2 years at 12% per annum compounded annually is ₹2,544. What is the principal amount?",
    "options": [
      "₹10,000",
      "₹12,000",
      "₹13,000",
      "₹11,500"
    ],
    "correct": 0,
    "answer": "₹10,000",
    "solution": "CI = P[(1.12)² − 1] = 0.2544P\n0.2544P = 2544\nP = ₹10,000",
    "exam": "CGL - 5 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 771,
    "question": "The amount of a sum at the end of the 1st year is ₹4,500 and at the end of the 2nd year is ₹4,950. Find its approximate principal.",
    "options": [
      "₹3981",
      "₹4001",
      "₹3801",
      "₹4091"
    ],
    "correct": 3,
    "answer": "₹4091",
    "solution": "Taking compound interest, rate = (4950 − 4500)/4500 = 10%\nPrincipal = 4500 ÷ 1.1 ≈ ₹4091",
    "exam": "CGL - 6 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 772,
    "question": "A cooperative housing society borrowed ₹4,50,000 to repair its buildings. The society paid back ₹6,12,000 after 9 years. Find the rate of simple interest and determine how much interest was paid every year.",
    "options": [
      "5% per annum, ₹21,000",
      "2% per annum, ₹19,000",
      "4% per annum, ₹18,000",
      "3% per annum, ₹17,000"
    ],
    "correct": 2,
    "answer": "4% per annum, ₹18,000",
    "solution": "Total interest = 612000 − 450000 = ₹1,62,000\nPer year = 162000/9 = ₹18,000\nRate = 18000/450000 × 100 = 4%",
    "exam": "CGL - 6 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 773,
    "question": "A person divided a sum of ₹17,200 into two parts and invested them at 8% and 10% per annum simple interest respectively. If the total interest received after 2 years is ₹3,008, what is the difference between the two parts?",
    "options": [
      "₹4,000",
      "₹4,400",
      "₹5,200",
      "₹3,600"
    ],
    "correct": 1,
    "answer": "₹4,400",
    "solution": "Let the 8% part be a: 0.16a + 0.20(17200 − a) = 3008\n3440 − 0.04a = 3008, so a = 10800\nOther part = 6400; difference = ₹4,400",
    "exam": "CGL - 6 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 774,
    "question": "A man deposits ₹2,00,000 at 10% p.a. compound interest. After the first year's interest is credited, he withdraws 40% of the interest earned. Find the balance at the end of the second year.",
    "options": [
      "₹2,93,200",
      "₹2,63,200",
      "₹2,33,200",
      "₹2,03,200"
    ],
    "correct": 2,
    "answer": "₹2,33,200",
    "solution": "Year 1 interest = ₹20,000; he withdraws 40% = ₹8,000\nBalance = 2,20,000 − 8,000 = ₹2,12,000\nAfter year 2: 2,12,000 × 1.1 = ₹2,33,200",
    "exam": "CGL - 6 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 775,
    "question": "Money is invested at simple interest for 3 years at a certain rate. If the rate were increased by 2%, the interest earned would increase by ₹540. Find the principal (sum of money).",
    "options": [
      "₹8,500",
      "₹9,000",
      "₹7,000",
      "₹8,000"
    ],
    "correct": 1,
    "answer": "₹9,000",
    "solution": "Extra interest = P × 2% × 3 = 0.06P\n0.06P = 540, so P = ₹9,000",
    "exam": "CGL - 7 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 776,
    "question": "An investment of ₹2,500 earns compound interest at 10% per annum. What will be the amount after 4 years?",
    "options": [
      "₹3360.25",
      "₹3660.25",
      "₹3460.25",
      "₹3560.25"
    ],
    "correct": 1,
    "answer": "₹3660.25",
    "solution": "A = 2500 × (1.1)⁴ = 2500 × 1.4641\n= ₹3660.25",
    "exam": "CGL - 7 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 777,
    "question": "Find the compound interest on ₹5,000 at 12% per annum for 1 year 4 months, compounded annually.",
    "options": [
      "₹824",
      "₹804",
      "₹900",
      "₹800"
    ],
    "correct": 0,
    "answer": "₹824",
    "solution": "After 1 year: 5000 × 1.12 = 5600\nFor the remaining 4 months, rate = 12 × 4/12 = 4%\nAmount = 5600 × 1.04 = 5824\nCI = 5824 − 5000 = ₹824",
    "exam": "CGL - 7 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 778,
    "question": "What is the compound interest on a sum of Rs. 10,000 at 14% p.a. for 2 5/7 years where the interest is compounded yearly? (nearest to Rs. 1)",
    "options": [
      "Rs. 4,259",
      "Rs. 4,296",
      "Rs. 4,439",
      "Rs. 4,394"
    ],
    "correct": 1,
    "answer": "Rs. 4,296",
    "solution": "After 2 years: 10000 × 1.14² = 12996\nFor 5/7 year: rate = 5/7 × 14% = 10%, so 12996 × 1.1 = 14295.6\nCI = 14295.6 − 10000 ≈ Rs. 4,296",
    "exam": "CGL - 8 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 779,
    "question": "On a certain sum of money, Neha received a compound interest (interest compounded annually) of ₹308 in 2 years. She received a simple interest of ₹280 on the same amount for the same time period. What is the rate of interest per annum?",
    "options": [
      "18%",
      "12%",
      "16%",
      "20%"
    ],
    "correct": 3,
    "answer": "20%",
    "solution": "SI for one year = 280 ÷ 2 = ₹140\nCI − SI = 28 = interest on 140 for one year\nRate = 28/140 × 100 = 20%",
    "exam": "CGL - 8 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 780,
    "question": "A sum becomes 9 times its original value in 4 years at compound interest. In how many years will it become 81 times the original sum?",
    "options": [
      "8 years",
      "7 years",
      "5 years",
      "6 years"
    ],
    "correct": 0,
    "answer": "8 years",
    "solution": "81 = 9², so it needs two 4-year periods\nTime = 2 × 4 = 8 years",
    "exam": "CGL - 8 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 781,
    "question": "A farmer borrowed ₹2,50,000 at simple interest under a rural loan scheme. After 7 years, he paid ₹3,72,500. If another farmer had borrowed ₹4,00,000 at the same rate but for 10 years, how much more interest would the second farmer pay compared with the interest paid by the first farmer?",
    "options": [
      "₹1,50,900",
      "₹1,51,000",
      "₹1,55,200",
      "₹1,57,500"
    ],
    "correct": 3,
    "answer": "₹1,57,500",
    "solution": "First interest = 3,72,500 − 2,50,000 = ₹1,22,500\nRate = 122500 ÷ (250000 × 7) × 100 = 7%\nSecond interest = 400000 × 7% × 10 = ₹2,80,000\nDifference = ₹1,57,500",
    "exam": "CGL - 8 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 782,
    "question": "A sum of ₹10,500 becomes ₹13,650 in 3 years at a certain rate of simple interest. If the rate of interest is increased by 2%, what will the same sum amount to in the same time?",
    "options": [
      "₹14,280",
      "₹13,850",
      "₹14,500",
      "₹14,100"
    ],
    "correct": 0,
    "answer": "₹14,280",
    "solution": "SI = 13,650 − 10,500 = 3,150 in 3 years, i.e. ₹1,050 a year\nRate = 1,050/10,500 × 100 = 10%\nNew rate 12%: SI = 10,500 × 12 × 3/100 = 3,780\nAmount = 10,500 + 3,780 = ₹14,280",
    "exam": "CGL - 8 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 783,
    "question": "A sum of ₹1,00,000 is invested at compound interest at 12% per annum, compounded quarterly. What will be the amount after 1 year?",
    "options": [
      "₹1,12,550.88",
      "₹1,12,360.45",
      "₹1,12,480",
      "₹1,12,640.25"
    ],
    "correct": 0,
    "answer": "₹1,12,550.88",
    "solution": "Quarterly rate = 3%, number of quarters = 4\nAmount = 100000 × (1.03)⁴\n(1.03)⁴ = 1.12550881\nAmount = ₹1,12,550.88",
    "exam": "CGL - 8 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 784,
    "question": "Find the compound interest on ₹10,000 for 1.5 years at 10% per annum, compounded half-yearly.",
    "options": [
      "₹1547",
      "₹1552",
      "₹1576",
      "₹1585"
    ],
    "correct": 2,
    "answer": "₹1576",
    "solution": "Half-yearly rate = 5%, periods = 3\nAmount = 10000 × (1.05)³ = 11576.25\nCI = 11576.25 − 10000 ≈ ₹1576",
    "exam": "CGL - 8 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 785,
    "question": "Find the simple interest (in ₹) if a sum of ₹600 is borrowed for 2.5 years at 12% per annum.",
    "options": [
      "160",
      "180",
      "280",
      "230"
    ],
    "correct": 1,
    "answer": "180",
    "solution": "SI = P × R × T / 100\n= 600 × 12 × 2.5 / 100 = ₹180",
    "exam": "CGL - 9 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 786,
    "question": "The ratio of the interest received when Rs. (x + 500) is invested at 32% p.a. simple interest for 4 years to the interest received when Rs. (x − 500) is invested at 20% p.a. compound interest, compounded annually for 2 years, is 64 : 11. Find the value of x.",
    "options": [
      "Rs. 1,600",
      "Rs. 1,500",
      "Rs. 1,100",
      "Rs. 1,000"
    ],
    "correct": 1,
    "answer": "Rs. 1,500",
    "solution": "SI = 1.28(x + 500); CI = (1.2² − 1)(x − 500) = 0.44(x − 500)\n1.28(x + 500) × 11 = 0.44(x − 500) × 64\n14.08(x + 500) = 28.16(x − 500)\nx + 500 = 2x − 1000, so x = Rs. 1,500",
    "exam": "CGL - 9 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 787,
    "question": "A bank offers 4.5% compound interest per annum calculated on a half-yearly basis. A customer deposits ₹8,138 each on 1 January and 1 July of a year. At the end of the year, the interest is: (correct to two decimal places)",
    "options": [
      "₹538.12",
      "₹553.43",
      "₹562.53",
      "₹540.05"
    ],
    "correct": 1,
    "answer": "₹553.43",
    "solution": "Half-yearly rate = 2.25%\nJanuary deposit, 2 periods: 8138 × (1.0225² − 1) = 370.33\nJuly deposit, 1 period: 8138 × 0.0225 = 183.11\nTotal interest = ₹553.43",
    "exam": "CGL - 9 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Hard"
  },
  {
    "id": 788,
    "question": "A sum of ₹2,500 amounts to ₹2,916 in 2 years at compound interest. Find the rate of interest.",
    "options": [
      "15%",
      "8%",
      "12%",
      "6%"
    ],
    "correct": 1,
    "answer": "8%",
    "solution": "2916/2500 = 1.1664 = (1.08)²\nSo 1 + r/100 = 1.08\nRate = 8%",
    "exam": "CGL - 9 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 789,
    "question": "At what rate of interest per annum will a sum of ₹15,625 amount to ₹19,683 in 1 year 6 months, if the interest is compounded half-yearly?",
    "options": [
      "8%",
      "16%",
      "18%",
      "20%"
    ],
    "correct": 1,
    "answer": "16%",
    "solution": "19683/15625 = (27/25)³, and 1.5 years = 3 half-years.\nRate per half-year = 2/25 = 8%.\nAnnual rate = 2 × 8% = 16%",
    "exam": "CGL Tier II - 19 Jan 2026 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 790,
    "question": "A certain sum becomes three times itself in 10 years at simple interest. In how many years will it become six times itself at the same rate?",
    "options": [
      "20 years",
      "25 years",
      "30 years",
      "35 years"
    ],
    "correct": 1,
    "answer": "25 years",
    "solution": "SI = 2P in 10 years → P/5 per year\nTo become 6P, SI needed = 5P\nTime = 5P ÷ (P/5) = 25 years",
    "exam": "CHSL - 13 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 791,
    "question": "Aman invests a total amount of Rs. P in two schemes. He invests Rs. 3,000 in Scheme X for 3 years at simple interest and the remaining amount in Scheme Y for 6 years at a rate which is 4% more than that of Scheme X. The amount invested in Scheme X is 25% less than that invested in Scheme Y. If the total simple interest earned is Rs. 2,520, what is the rate of interest of Scheme X?",
    "options": [
      "8.52%",
      "4.73%",
      "12.94%",
      "15.36%"
    ],
    "correct": 1,
    "answer": "4.73%",
    "solution": "3000 = 75% of Y → Y = 4000\nLet rate of X = r%\n3000 × 3 × r/100 + 4000 × 6 × (r + 4)/100 = 2520\n90r + 240r + 960 = 2520 → 330r = 1560\nr ≈ 4.73%",
    "exam": "CHSL - 13 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Hard"
  },
  {
    "id": 792,
    "question": "A person invests a total of ₹30,000 in two schemes. Scheme A offers simple interest at 5% per annum, while Scheme B offers simple interest at 8% per annum. After 2 years, the total interest earned is ₹4,200. How much money was invested in Scheme A?",
    "options": [
      "₹10,000",
      "₹15,000",
      "₹18,000",
      "₹20,000"
    ],
    "correct": 0,
    "answer": "₹10,000",
    "solution": "Let A = x; B = 30000 − x\n0.10x + 0.16(30000 − x) = 4200\n4800 − 0.06x = 4200 → x = 10,000",
    "exam": "CHSL - 14 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 793,
    "question": "A machine costs ₹90,000 and depreciates at the rate of 8% per annum. What will be its value after 2 years?",
    "options": [
      "₹76,176",
      "₹77,280",
      "₹78,000",
      "₹79,200"
    ],
    "correct": 0,
    "answer": "₹76,176",
    "solution": "Value = 90000 × 0.92²\n= 90000 × 0.8464 = ₹76,176",
    "exam": "CHSL - 14 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 794,
    "question": "The amounts at the end of the 3rd and 4th years on a certain sum at compound interest are ₹6,655 and ₹7,320.50 respectively. Find the rate of interest per annum.",
    "options": [
      "9%",
      "10%",
      "12%",
      "8%"
    ],
    "correct": 1,
    "answer": "10%",
    "solution": "One year's growth = 7320.50/6655 = 1.1\nRate = 10%",
    "exam": "CHSL - 14 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 795,
    "question": "The amount at the end of the 3rd and 4th years on a certain principal at compound interest is Rs. 13,310 and Rs. 14,641 respectively. Find the principal.",
    "options": [
      "Rs. 10,000",
      "Rs. 11,000",
      "Rs. 12,100",
      "Rs. 9,000"
    ],
    "correct": 0,
    "answer": "Rs. 10,000",
    "solution": "Growth factor = 14641/13310 = 1.1, so rate = 10%\nP × 1.1³ = 13310\nP = 13310/1.331 = Rs. 10,000",
    "exam": "CHSL - 14 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 796,
    "question": "The difference between compound interest and simple interest on a sum for 2 years at 12% per annum is Rs. 72. What is the sum?",
    "options": [
      "Rs. 2,000",
      "Rs. 2,500",
      "Rs. 5,000",
      "Rs. 4,000"
    ],
    "correct": 2,
    "answer": "Rs. 5,000",
    "solution": "For 2 years, CI − SI = P × (r/100)²\n72 = P × 0.0144\nP = Rs. 5,000",
    "exam": "CHSL - 14 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 797,
    "question": "A sum of Rs. x amounts to Rs. 9280 at 8% per annum in the same time in which Rs. 10,000 amounts to Rs. 12,000 at 10% per annum, both at simple interest. The value of x is:",
    "options": [
      "Rs. 6,000",
      "Rs. 7,200",
      "Rs. 7,500",
      "Rs. 8,000"
    ],
    "correct": 3,
    "answer": "Rs. 8,000",
    "solution": "SI = 2000 = 10000 × 10 × T/100 → T = 2 years\nx(1 + 16/100) = 9280\nx = 9280/1.16 = Rs. 8,000",
    "exam": "CHSL - 14 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 798,
    "question": "A person borrows Rs. 15,000 at 10% per annum simple interest for 4 years. What is the total interest he will pay at the end of the period?",
    "options": [
      "Rs. 5,000",
      "Rs. 6,000",
      "Rs. 4,500",
      "Rs. 7,500"
    ],
    "correct": 1,
    "answer": "Rs. 6,000",
    "solution": "SI = 15000 × 10 × 4/100\n= Rs. 6,000",
    "exam": "CHSL - 14 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 799,
    "question": "A certain sum is invested at compound interest, compounded annually. The interest earned in the first year is Rs. 1,800 and in the second year is Rs. 2,160. Find 50% of the principal amount.",
    "options": [
      "Rs. 4,500",
      "Rs. 6,000",
      "Rs. 5,000",
      "Rs. 7,000"
    ],
    "correct": 0,
    "answer": "Rs. 4,500",
    "solution": "Extra interest in year 2 = 360 = interest on 1800\nRate = 360/1800 = 20%\nPrincipal = 1800/0.2 = 9000\n50% of it = Rs. 4,500",
    "exam": "CHSL - 15 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 800,
    "question": "If Rs. 40,000 is invested at a compound interest of 16% p.a. for 18 months, compounded every 6 months, find the interest earned.",
    "options": [
      "Rs. 9,856.76",
      "Rs. 10,388.48",
      "Rs. 11,200.98",
      "Rs. 8,960.56"
    ],
    "correct": 1,
    "answer": "Rs. 10,388.48",
    "solution": "Half-yearly rate = 8%, periods = 18/6 = 3.\nA = 40000 × 1.08³ = 40000 × 1.259712 = 50388.48.\nCI = 50388.48 − 40000 = Rs. 10,388.48.",
    "exam": "CHSL - 17 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 801,
    "question": "Rs. 15,000 is invested at the rate of 10% p.a. for 3 years at simple interest in scheme A. The amount received is then invested for 2 years at 5% p.a., compounded annually in scheme B. Find the final amount.",
    "options": [
      "Rs. 21,498.75",
      "Rs. 19,845.65",
      "Rs. 20,250.45",
      "Rs. 19,500.25"
    ],
    "correct": 0,
    "answer": "Rs. 21,498.75",
    "solution": "Scheme A: 15000 × (1 + 0.30) = 19500.\nScheme B: 19500 × 1.05² = 19500 × 1.1025 = Rs. 21,498.75.",
    "exam": "CHSL - 17 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 802,
    "question": "A woman lends out a sum of money by putting 50% of it at 6.5% p.a. simple interest and the remaining 50% at 9.5% p.a. simple interest. After 3 years her total interest income is Rs. 4,860. What was the original sum (principal) she lent?",
    "options": [
      "Rs. 20,250",
      "Rs. 24,000",
      "Rs. 26,000",
      "Rs. 28,000"
    ],
    "correct": 0,
    "answer": "Rs. 20,250",
    "solution": "Equal halves, so the effective rate = (6.5 + 9.5)/2 = 8% p.a.\nInterest in 3 years = 24% of P = 4860.\nP = 4860 ÷ 0.24 = Rs. 20,250.",
    "exam": "CHSL - 18 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 803,
    "question": "A certain sum, when invested for 3 years at 10% per annum compound interest, compounded annually, amounts to Rs. 53,240. Find the sum invested (in Rs.).",
    "options": [
      "Rs. 40,000",
      "Rs. 41,000",
      "Rs. 42,000",
      "Rs. 43,000"
    ],
    "correct": 0,
    "answer": "Rs. 40,000",
    "solution": "P × 1.1³ = 53240\nP = 53240/1.331 = Rs. 40,000",
    "exam": "CHSL - 19 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 804,
    "question": "A sum of money becomes 4 times itself in 15 years at simple interest. In how many years will it become 7 times itself at the same rate?",
    "options": [
      "25 years",
      "30 years",
      "35 years",
      "40 years"
    ],
    "correct": 1,
    "answer": "30 years",
    "solution": "Interest = 3P in 15 years, so 3P takes 15 years\nTo become 7 times, interest = 6P\nTime = 15 × 6/3 = 30 years",
    "exam": "CHSL - 20 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 805,
    "question": "If a sum becomes three times itself in 20 years under simple interest, what is the annual rate of interest?",
    "options": [
      "5%",
      "8%",
      "10%",
      "12%"
    ],
    "correct": 2,
    "answer": "10%",
    "solution": "Interest = 2P in 20 years\nRate = (2P × 100)/(P × 20) = 10%",
    "exam": "CHSL - 20 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 806,
    "question": "Priya invested a certain sum at a simple interest of r% p.a. such that it amounts to 160% of itself in 4 years. Find the interest earned when Rs. 3500 is invested at a simple interest of r% p.a. for 3 years.",
    "options": [
      "Rs. 1575",
      "Rs. 1200",
      "Rs. 1350",
      "Rs. 1500"
    ],
    "correct": 0,
    "answer": "Rs. 1575",
    "solution": "Interest = 60% in 4 years, so r = 15%\nSI = 3500 × 15 × 3/100 = Rs. 1575",
    "exam": "CHSL - 21 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 807,
    "question": "Rohan distributed 75% of his total money between Neha and Arjun in the ratio 4:5. Neha invested her share at 8% p.a. and Arjun at 7% p.a. simple interest for 5 years. If the difference in the interest earned by Arjun and Neha is Rs. 1,800, then what is the total amount Rohan had?",
    "options": [
      "Rs. 80,000",
      "Rs. 90,000",
      "Rs. 144,000",
      "Rs. 100,000"
    ],
    "correct": 2,
    "answer": "Rs. 144,000",
    "solution": "Let Neha get 4k and Arjun 5k.\nNeha's interest = 4k × 40% = 1.6k; Arjun's = 5k × 35% = 1.75k\n0.15k = 1800, so k = 12000\nDistributed = 9k = 108000 = 75% of total\nTotal = 108000 ÷ 0.75 = Rs. 1,44,000",
    "exam": "CHSL - 21 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Hard"
  },
  {
    "id": 808,
    "question": "A sum of Rs. 5,000 amounts to Rs. 6,050 in 4 years at a certain rate of interest, compounded annually. Find the amount received after 2 years when Rs. 1,800 are invested at the same rate of compound interest (compounded annually).",
    "options": [
      "Rs. 1,980",
      "Rs. 2,058",
      "Rs. 2,145",
      "Rs. 2,200"
    ],
    "correct": 0,
    "answer": "Rs. 1,980",
    "solution": "(1 + r)^4 = 6050/5000 = 1.21\nSo (1 + r)² = √1.21 = 1.1\nAmount after 2 years = 1800 × 1.1 = Rs. 1,980",
    "exam": "CHSL - 21 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 809,
    "question": "A certain sum amounts to Rs. 2,400 in 2 years and Rs. 2,800 in 5 years. Find the principal amount.",
    "options": [
      "Rs. 1,800",
      "Rs. 1,900",
      "Rs. 2,000",
      "Rs. 2,133.33"
    ],
    "correct": 3,
    "answer": "Rs. 2,133.33",
    "solution": "Taking simple interest: interest for 3 years = 2800 − 2400 = 400\nInterest per year = 400/3 ≈ 133.33\nPrincipal = 2400 − 2 × 133.33 = Rs. 2,133.33",
    "exam": "CHSL - 21 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 810,
    "question": "A sum of money is invested at compound interest. The amount after 2 years is ₹15,972 and after 3 years it becomes ₹17,888.64. What is the rate of interest per annum?",
    "options": [
      "10%",
      "12%",
      "14%",
      "16%"
    ],
    "correct": 1,
    "answer": "12%",
    "solution": "Interest for the 3rd year = 17888.64 − 15972 = 1916.64\nRate = 1916.64/15972 × 100 = 12%",
    "exam": "CHSL Tier II - 10 Apr 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 811,
    "question": "A sum of money at simple interest doubles in 8 years. It will become four times in:",
    "options": [
      "24 years",
      "22 years",
      "28 years",
      "18 years"
    ],
    "correct": 0,
    "answer": "24 years",
    "solution": "Doubling means interest = 100% of the sum in 8 years.\nFour times means interest = 300% of the sum.\nTime = 3 × 8 = 24 years.",
    "exam": "CPO - 10 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 812,
    "question": "The principal is 1600, the interest rate is 8%, and the time is 5 years. What will be the simple interest?",
    "options": [
      "640",
      "620",
      "600",
      "590"
    ],
    "correct": 0,
    "answer": "640",
    "solution": "SI = P × R × T / 100\n= 1600 × 8 × 5 / 100 = 640",
    "exam": "CPO - 10 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 813,
    "question": "What will be the ratio of simple interest earned by a certain amount at the same rate of interest for 14 years and 18 years?",
    "options": [
      "1 : 3",
      "5 : 9",
      "9 : 11",
      "7 : 9"
    ],
    "correct": 3,
    "answer": "7 : 9",
    "solution": "With the same principal and rate, SI is proportional to time.\nRatio = 14 : 18 = 7 : 9",
    "exam": "CPO - 10 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 814,
    "question": "If Roshan lent Rs. 6,000 at 9% per annum compound interest, what will be the amount he needs to be paid after 2 years?",
    "options": [
      "7,528.60",
      "7,428.60",
      "7,128.60",
      "7,228.60"
    ],
    "correct": 2,
    "answer": "7,128.60",
    "solution": "Amount = 6000 × (1.09)²\n(1.09)² = 1.1881\nAmount = 6000 × 1.1881 = Rs. 7,128.60",
    "exam": "CPO - 11 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 815,
    "question": "A sum of money amounts to Rs. 800 in 3 years and to Rs. 920 in 4 years at some rate of simple interest. The sum is how much?",
    "options": [
      "400",
      "440",
      "350",
      "380"
    ],
    "correct": 1,
    "answer": "440",
    "solution": "SI for 1 year = 920 − 800 = 120\nSI for 3 years = 3 × 120 = 360\nSum = 800 − 360 = Rs. 440",
    "exam": "CPO - 11 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 816,
    "question": "Ravi borrowed $ 5,000 from a bank at an interest rate of 6% per annum for 4 years. Calculate the simple interest and the total amount he has to repay after 4 years.",
    "options": [
      "SI = $ 1,000; Total = $ 6,000",
      "SI = $ 1,200; Total = $ 6,200",
      "SI = $ 1,400; Total = $ 6,400",
      "SI = $ 1,500; Total = $ 6,500"
    ],
    "correct": 1,
    "answer": "SI = $ 1,200; Total = $ 6,200",
    "solution": "SI = 5000 × 6 × 4/100 = $ 1,200\nTotal = 5000 + 1200 = $ 6,200",
    "exam": "CPO - 11 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 817,
    "question": "How much will the interest be for Rs. 1900 at 9% per annum for 3 years?",
    "options": [
      "512",
      "513",
      "511",
      "514"
    ],
    "correct": 1,
    "answer": "513",
    "solution": "SI = P × R × T/100\n= 1900 × 9 × 3/100 = Rs. 513",
    "exam": "CPO - 9 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 818,
    "question": "Anita took a loan of Rs. 8,000 at a simple interest rate of 7% per annum for 3 years. What will be the simple interest and the total amount she has to repay after 3 years?",
    "options": [
      "SI = Rs. 1,680; Total = Rs. 9,680",
      "SI = Rs. 1,600; Total = Rs. 9,600",
      "SI = Rs. 1,700; Total = Rs. 9,700",
      "SI = Rs. 1,800; Total = Rs. 9,800"
    ],
    "correct": 0,
    "answer": "SI = Rs. 1,680; Total = Rs. 9,680",
    "solution": "SI = 8000 × 7 × 3/100 = Rs. 1,680\nTotal = 8000 + 1680 = Rs. 9,680",
    "exam": "CPO - 9 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 819,
    "question": "Aman invested Rs. 6,000 in a scheme that gives 5% simple interest per annum. What will be the interest earned and the total amount after 5 years?",
    "options": [
      "SI = Rs. 1,200; Total = Rs. 7,200",
      "SI = Rs. 1,500; Total = Rs. 7,500",
      "SI = Rs. 1,000; Total = Rs. 7,000",
      "SI = Rs. 1,400; Total = Rs. 7,400"
    ],
    "correct": 1,
    "answer": "SI = Rs. 1,500; Total = Rs. 7,500",
    "solution": "SI = 6000 × 5 × 5/100 = Rs. 1,500\nTotal = 6000 + 1500 = Rs. 7,500",
    "exam": "CPO - 9 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 820,
    "question": "A sum of money invested at compound interest amounts to Rs. 1,000 in 3 years and 1,200 in 4 years. Find the rate of interest.",
    "options": [
      "20%",
      "30%",
      "35%",
      "42%"
    ],
    "correct": 0,
    "answer": "20%",
    "solution": "In the 4th year, 1000 grows to 1200.\nRate = 200/1000 × 100 = 20%",
    "exam": "CPO - 9 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 821,
    "question": "A sum becomes Rs. 11,650 in 5 years and Rs. 12,076 in 6 years at simple interest. What is the sum?",
    "options": [
      "9,230",
      "9,340",
      "9,420",
      "9,520"
    ],
    "correct": 3,
    "answer": "9,520",
    "solution": "SI for 1 year = 12076 − 11650 = 426\nSI for 5 years = 2130\nSum = 11650 − 2130 = 9520",
    "exam": "CPO - 9 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 822,
    "question": "Raj has ₹1612 with him. He divided it amongst his sons Varun and Ashish and asked them to invest it at 8% rate of interest compounded annually. It was seen that Varun and Ashish got same amount after 18 and 19 years respectively. How much (in ₹) did Raj give to Varun?",
    "options": [
      "875",
      "775",
      "837",
      "687"
    ],
    "correct": 2,
    "answer": "837",
    "solution": "V × 1.08^18 = A × 1.08^19, so V = 1.08A\nV + A = 2.08A = 1612, so A = 775\nVarun got 1612 − 775 = ₹837",
    "exam": "GD Con - 10 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 823,
    "question": "Govind invested some money in HDFC at 3% per annum rate of interest. What would be the corresponding simple interest (in ₹) if after 2 years, Govind got ₹203 as compound interest, considering annual compounding?",
    "options": [
      "200",
      "195",
      "215",
      "210"
    ],
    "correct": 0,
    "answer": "200",
    "solution": "2-year CI rate at 3% = 3 + 3 + 0.09 = 6.09%\nSI rate for 2 years = 6%\nSI = 203 × 6 ÷ 6.09 = ₹200",
    "exam": "GD Con - 10 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 824,
    "question": "Vijay invests a sum of ₹5400 and Mohan invests a sum of ₹9400 at the same rate of simple interest per annum. If, at the end of 4 years, Mohan gets ₹360 more interest than Vijay, then find the rate of interest per annum (in percentage).",
    "options": [
      "1.5",
      "2.25",
      "3.25",
      "4.25"
    ],
    "correct": 1,
    "answer": "2.25",
    "solution": "Difference in principal = 9400 − 5400 = 4000\n4000 × r × 4 ÷ 100 = 360\nr = 2.25%",
    "exam": "GD Con - 10 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 825,
    "question": "Sachin has two grandsons Chetan and Vipul. 13 year old Chetan gets some money from Sachin’s wealth and 14 year old Vipul gets rest of the money. But Chetan and Vipul will get money only when they turn 23 years old. Till then the money is in a bank getting interest at rate 8% compounded annually. When both turn 23, they receive the same amount. How much had Sachin given Vipul (in ₹) initially, if total money with Sachin was ₹23400?",
    "options": [
      "11000",
      "12150",
      "11250",
      "12500"
    ],
    "correct": 1,
    "answer": "12150",
    "solution": "Chetan's money grows 10 years, Vipul's 9 years\nC × 1.08^10 = V × 1.08^9, so V = 1.08C\n2.08C = 23400, C = 11250\nVipul = 23400 − 11250 = ₹12150",
    "exam": "GD Con - 10 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 826,
    "question": "If at same rate of interest, in 2 years, the simple interest is ₹44 and compound interest is ₹46, then what is the principal (in ₹)?",
    "options": [
      "237",
      "235",
      "246",
      "242"
    ],
    "correct": 3,
    "answer": "242",
    "solution": "SI per year = 22\nCI − SI = 2 = interest on 22 for 1 year, so r = 2/22 = 1/11\nP = 22 ÷ (1/11) = ₹242",
    "exam": "GD Con - 10 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 827,
    "question": "Keshav invests a sum of ₹5400 and Tushar invests a sum of ₹10200 at the same rate of simple interest per annum. If, at the end of 3 years, Tushar gets ₹360 more interest than Keshav, then find the rate of interest per annum (in percentage).",
    "options": [
      "1.5",
      "3.5",
      "2.5",
      "4.5"
    ],
    "correct": 2,
    "answer": "2.5",
    "solution": "Difference in principal = 4800\n4800 × r × 3 ÷ 100 = 360\nr = 2.5%",
    "exam": "GD Con - 10 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 828,
    "question": "Nitin has ₹1224 with him. He divided it amongst his sons Pravin and Rishi and asked them to invest it at 4% rate of interest compounded annually. It was seen that Pravin and Rishi got same amount after 14 and 15 years respectively. How much (in ₹) did Nitin give to Rishi?",
    "options": [
      "624",
      "600",
      "724",
      "450"
    ],
    "correct": 1,
    "answer": "600",
    "solution": "P × 1.04^14 = R × 1.04^15, so P = 1.04R\nP + R = 2.04R = 1224\nR = ₹600",
    "exam": "GD Con - 10 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 829,
    "question": "Mohan invests a sum of ₹5400 and Varun invests a sum of ₹9400 at the same rate of simple interest per annum. If, at the end of 6 years, Varun gets ₹480 more interest than Mohan, then find the rate of interest per annum (in percentage).",
    "options": [
      "4",
      "2.5",
      "3",
      "2"
    ],
    "correct": 3,
    "answer": "2",
    "solution": "Difference in principal = 4000\n4000 × r × 6 ÷ 100 = 480\nr = 2%",
    "exam": "GD Con - 10 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 830,
    "question": "If at same rate of interest, in 2 years, the simple interest is ₹40 and compound interest is ₹56, then what is the principal (in ₹)?",
    "options": [
      "25",
      "18",
      "29",
      "20"
    ],
    "correct": 0,
    "answer": "25",
    "solution": "SI per year = 20\nCI − SI = 16 = interest on 20 for 1 year, so r = 16/20 = 80%\nP = 20 ÷ 0.8 = ₹25",
    "exam": "GD Con - 10 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 831,
    "question": "Gopal invests a sum of ₹5400 and Akshay invests a sum of ₹10200 at the same rate of simple interest per annum. If, at the end of 4 years, Akshay gets ₹720 more interest than Gopal, then find the rate of interest per annum (in percentage).",
    "options": [
      "3.75",
      "5.75",
      "2.75",
      "1.75"
    ],
    "correct": 0,
    "answer": "3.75",
    "solution": "Extra interest comes from the extra principal 10200 − 5400 = ₹4800.\n4800 × R × 4 ÷ 100 = 720.\nR = 720 ÷ 192 = 3.75%.",
    "exam": "GD Con - 11 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 832,
    "question": "When difference between compound and simple interest for three years is ₹93 at 10% interest per annum, the principal is ₹______",
    "options": [
      "3000",
      "2425",
      "3420",
      "4200"
    ],
    "correct": 0,
    "answer": "3000",
    "solution": "For 3 years, CI − SI = P × (r/100)² × (3 + r/100).\n= P × 0.01 × 3.1 = 0.031P.\n0.031P = 93, so P = ₹3000.",
    "exam": "GD Con - 11 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 833,
    "question": "Ashok has ₹1612 with him. He divided it amongst his sons Raj and Varun and asked them to invest it at 8% rate of interest compounded annually. It was seen that Raj and Varun got same amount after 14 and 15 years respectively. How much (in ₹) did Ashok give to Raj?",
    "options": [
      "687",
      "837",
      "775",
      "875"
    ],
    "correct": 1,
    "answer": "837",
    "solution": "R × 1.08^14 = V × 1.08^15, so R = 1.08V.\nR : V = 108 : 100 = 27 : 25.\nRaj's share = 1612 × 27/52 = ₹837.",
    "exam": "GD Con - 11 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 834,
    "question": "The simple interest on a principal amount (in ₹) is ₹387 for a period of 2 years at the rate of 6% per annum. The principal amount (in ₹) is:",
    "options": [
      "3234",
      "3225",
      "3221",
      "3228"
    ],
    "correct": 1,
    "answer": "3225",
    "solution": "P = SI × 100 ÷ (R × T).\n= 387 × 100 ÷ 12 = ₹3225.",
    "exam": "GD Con - 11 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 835,
    "question": "When difference between compound and simple interest for three years is ₹124 at 10% interest per annum, the principal is ₹______",
    "options": [
      "4000",
      "4420",
      "5200",
      "3425"
    ],
    "correct": 0,
    "answer": "4000",
    "solution": "For 3 years, CI − SI = P × (r/100)² × (3 + r/100).\n= P × 0.01 × 3.1 = 0.031P.\n0.031P = 124, so P = ₹4000.",
    "exam": "GD Con - 11 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 836,
    "question": "Vijay has ₹1218 with him. He divided it amongst his sons Ajay and Prakash and asked them to invest it at 10% rate of interest compounded annually. It was seen that Ajay and Prakash got same amount after 14 and 15 years respectively. How much (in ₹) did Vijay give to Prakash?",
    "options": [
      "638",
      "580",
      "430",
      "738"
    ],
    "correct": 1,
    "answer": "580",
    "solution": "A × 1.1^14 = P × 1.1^15, so A = 1.1P.\nA + P = 2.1P = 1218.\nP = ₹580.",
    "exam": "GD Con - 11 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 837,
    "question": "Anil has ₹1224 with him. He divided it amongst his sons Ashok and Raj and asked them to invest it at 4% rate of interest compounded annually. It was seen that Ashok and Raj got same amount after 13 and 14 years respectively. How much (in ₹) did Anil give to Raj?",
    "options": [
      "450",
      "624",
      "600",
      "724"
    ],
    "correct": 2,
    "answer": "600",
    "solution": "A × 1.04^13 = R × 1.04^14, so A = 1.04R.\nA + R = 2.04R = 1224.\nR = ₹600.",
    "exam": "GD Con - 11 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 838,
    "question": "The simple interest on a principal amount (in ₹) is ₹284 for a period of 2 years at the rate of 5% per annum. The principal amount (in ₹) is:",
    "options": [
      "2832",
      "2840",
      "2844",
      "2845"
    ],
    "correct": 1,
    "answer": "2840",
    "solution": "P = SI × 100 ÷ (R × T).\n= 284 × 100 ÷ 10 = ₹2840.",
    "exam": "GD Con - 11 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 839,
    "question": "Akshay has ₹1218 with him. He divided it amongst his sons Arjun and Kartik and asked them to invest it at 10% rate of interest compounded annually. It was seen that Arjun and Kartik got same amount after 12 and 13 years respectively. How much (in ₹) did Akshay give to Kartik?",
    "options": [
      "430",
      "738",
      "580",
      "638"
    ],
    "correct": 2,
    "answer": "580",
    "solution": "A × 1.1^12 = K × 1.1^13, so A = 1.1K.\nA + K = 2.1K = 1218.\nK = ₹580.",
    "exam": "GD Con - 11 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 840,
    "question": "Baban has two grandsons Rakesh and Shivam. 13 year old Rakesh gets some money from Baban's wealth and 14 year old Shivam gets rest of the money. But Rakesh and Shivam will get money only when they turn 22 years old. Till then the money is in a bank getting interest at rate 10% compounded annually. When both turn 22, they receive the same amount. How much had Baban given Shivam (in ₹) initially, if total money with Baban was ₹23100?",
    "options": [
      "10750",
      "12100",
      "11000",
      "12450"
    ],
    "correct": 1,
    "answer": "12100",
    "solution": "Rakesh's share grows 9 years, Shivam's 8 years.\nR × 1.1^9 = S × 1.1^8, so S = 1.1R\nR + 1.1R = 23100, so R = 11000\nShivam = 12100",
    "exam": "GD Con - 12 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 841,
    "question": "The simple interest on a principal amount (in ₹) is ₹531 for a period of 5 years at the rate of 9% per annum. The principal amount (in ₹) is:",
    "options": [
      "1171",
      "1186",
      "1179",
      "1180"
    ],
    "correct": 3,
    "answer": "1180",
    "solution": "P = SI × 100 ÷ (R × T)\n= 531 × 100 ÷ 45 = 1180",
    "exam": "GD Con - 12 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 842,
    "question": "Raghu invested some money in HDFC at 4% per annum rate of interest. What would be the corresponding simple interest (in ₹) if after 2 years, Raghu got ₹102 as compound interest, considering annual compounding?",
    "options": [
      "115",
      "110",
      "100",
      "95"
    ],
    "correct": 2,
    "answer": "100",
    "solution": "CI for 2 years at 4% = P × (1.04² − 1) = 0.0816P = 102\nP = 1250\nSI = 1250 × 4 × 2/100 = 100",
    "exam": "GD Con - 12 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 843,
    "question": "Vipul invests a sum of ₹5400 and Vijay invests a sum of ₹9400 at the same rate of simple interest per annum. If, at the end of 4 years, Vijay gets ₹840 more interest than Vipul, then find the rate of interest per annum (in percentage).",
    "options": [
      "4.25",
      "3.25",
      "7.25",
      "5.25"
    ],
    "correct": 3,
    "answer": "5.25",
    "solution": "Difference in principal = 4000\n4000 × R × 4/100 = 840\nR = 5.25%",
    "exam": "GD Con - 12 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 844,
    "question": "If at same rate of interest, in 2 years, the simple interest is ₹40 and compound interest is ₹60, then what is the principal (in ₹)?",
    "options": [
      "13",
      "24",
      "15",
      "20"
    ],
    "correct": 3,
    "answer": "20",
    "solution": "SI per year = 20, so P × r = 20\nCI − SI = P × r² = 20, so r = 1 (100%)\nP = 20",
    "exam": "GD Con - 12 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 845,
    "question": "David has two grandsons Rodney and Amit. 15 year old Rodney gets some money from David's wealth and 16 year old Amit gets rest of the money. But Rodney and Amit will get money only when they turn 22 years old. Till then the money is in a bank getting interest at rate 8% compounded annually. When both turn 22, they receive the same amount. How much had David given Amit (in ₹) initially, if total money with David was ₹23400?",
    "options": [
      "12150",
      "12500",
      "11000",
      "11250"
    ],
    "correct": 0,
    "answer": "12150",
    "solution": "Rodney's share grows 7 years, Amit's 6 years.\nR × 1.08^7 = A × 1.08^6, so A = 1.08R\n2.08R = 23400, so R = 11250\nAmit = 12150",
    "exam": "GD Con - 12 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 846,
    "question": "The simple interest on a principal amount (in ₹) is ₹191 for a period of 5 years at the rate of 2% per annum. The principal amount (in ₹) is:",
    "options": [
      "1910",
      "1908",
      "1914",
      "1913"
    ],
    "correct": 0,
    "answer": "1910",
    "solution": "P = 191 × 100 ÷ (2 × 5)\n= 1910",
    "exam": "GD Con - 12 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 847,
    "question": "Ashish has two grandsons Ketan and Mahesh. 15 year old Ketan gets some money from Ashish's wealth and 16 year old Mahesh gets rest of the money. But Ketan and Mahesh will get money only when they turn 23 years old. Till then the money is in a bank getting interest at rate 4% compounded annually. When both turn 23, they receive the same amount. How much had Ashish given Mahesh (in ₹) initially, if total money with Ashish was ₹25500?",
    "options": [
      "12500",
      "12250",
      "13350",
      "13000"
    ],
    "correct": 3,
    "answer": "13000",
    "solution": "Ketan's share grows for 8 years, Mahesh's for 7 years.\nK × 1.04^8 = M × 1.04^7, so M = 1.04K\nK + 1.04K = 25500 → K = 12500\nM = 25500 − 12500 = ₹13000",
    "exam": "GD Con - 13 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 848,
    "question": "Ramu invested some money in HDFC at 4% per annum rate of interest. What would be the corresponding simple interest (in ₹) if after 2 years, Ramu got ₹127.5 as compound interest, considering annual compounding?",
    "options": [
      "135",
      "120",
      "125",
      "140"
    ],
    "correct": 2,
    "answer": "125",
    "solution": "CI for 2 years at 4% = P × (1.04² − 1) = 0.0816P\n0.0816P = 127.5 → P = ₹1562.5\nSI = 1562.5 × 4 × 2 ÷ 100 = ₹125",
    "exam": "GD Con - 13 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 849,
    "question": "Shivam invests a sum of ₹5400 and Rupesh invests a sum of ₹9400 at the same rate of simple interest per annum. If, at the end of 4 years, Rupesh gets ₹600 more interest than Shivam, then find the rate of interest per annum (in percentage).",
    "options": [
      "2.75",
      "5.75",
      "3.75",
      "1.75"
    ],
    "correct": 2,
    "answer": "3.75",
    "solution": "Difference in principal = 9400 − 5400 = ₹4000\n4000 × R × 4 ÷ 100 = 600\nR = 600 ÷ 160 = 3.75%",
    "exam": "GD Con - 13 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 850,
    "question": "Vijay invests a sum of ₹5400 and Mohan invests a sum of ₹9400 at the same rate of simple interest per annum. If, at the end of 6 years, Mohan gets ₹600 more interest than Vijay, then find the rate of interest per annum (in percentage).",
    "options": [
      "3.5",
      "4.5",
      "1.5",
      "2.5"
    ],
    "correct": 3,
    "answer": "2.5",
    "solution": "Difference in principal = 9400 − 5400 = ₹4000\n4000 × R × 6 ÷ 100 = 600\nR = 600 ÷ 240 = 2.5%",
    "exam": "GD Con - 13 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 851,
    "question": "Rishi has ₹1612 with him. He divided it amongst his sons Shan and Piyush and asked them to invest it at 8% rate of interest compounded annually. It was seen that Shan and Piyush got same amount after 19 and 20 years respectively. How much (in ₹) did Rishi give to Shan?",
    "options": [
      "687",
      "837",
      "875",
      "775"
    ],
    "correct": 1,
    "answer": "837",
    "solution": "S × 1.08^19 = P × 1.08^20, so S = 1.08P\n1.08P + P = 1612 → P = 1612 ÷ 2.08 = 775\nShan's share = 1612 − 775 = ₹837",
    "exam": "GD Con - 13 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 852,
    "question": "If at same rate of interest, in 2 years, the simple interest is ₹42 and compound interest is ₹63, then what is the principal (in ₹)?",
    "options": [
      "21",
      "14",
      "16",
      "25"
    ],
    "correct": 0,
    "answer": "21",
    "solution": "SI for one year = 42 ÷ 2 = ₹21\nCI − SI = 21 = interest on first year's interest\nRate = 21 ÷ 21 × 100 = 100%\nP = 21 ÷ 1 = ₹21",
    "exam": "GD Con - 13 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 853,
    "question": "When difference between compound and simple interest for three years is ₹155 at 10% interest per annum, the principal is ₹______",
    "options": [
      "4425",
      "5420",
      "5000",
      "6200"
    ],
    "correct": 2,
    "answer": "5000",
    "solution": "For 3 years: CI − SI = P × r²(300 + r)/100³\n= P × 100 × 310 ÷ 1000000 = 0.031P\n0.031P = 155 → P = ₹5000",
    "exam": "GD Con - 13 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 854,
    "question": "Siddhant invested some money in HDFC at 4% per annum rate of interest. What would be the corresponding simple interest (in ₹) if after 2 years, Siddhant got ₹255 as compound interest, considering annual compounding?",
    "options": [
      "245",
      "250",
      "265",
      "260"
    ],
    "correct": 1,
    "answer": "250",
    "solution": "CI for 2 years at 4% = P × (1.04² − 1) = 0.0816P\n0.0816P = 255 → P = ₹3125\nSI = 3125 × 4 × 2 ÷ 100 = ₹250",
    "exam": "GD Con - 13 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 855,
    "question": "The simple interest on a principal amount (in ₹) is ₹888 for a period of 8 years at the rate of 2% per annum. The principal amount (in ₹) is:",
    "options": [
      "5544",
      "5546",
      "5540",
      "5550"
    ],
    "correct": 3,
    "answer": "5550",
    "solution": "P = SI × 100 ÷ (R × T)\n= 888 × 100 ÷ 16 = ₹5550",
    "exam": "GD Con - 13 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 856,
    "question": "The simple interest on a principal amount (in ₹) is ₹486 for a period of 3 years at the rate of 8% per annum. The principal amount (in ₹) is:",
    "options": [
      "2015",
      "2027",
      "2029",
      "2025"
    ],
    "correct": 3,
    "answer": "2025",
    "solution": "P = SI × 100 ÷ (R × T)\n= 486 × 100 ÷ 24 = ₹2025",
    "exam": "GD Con - 17 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 857,
    "question": "When difference between compound and simple interest for three years is ₹122 at 5% interest per annum, the principal is ₹______",
    "options": [
      "16000",
      "15425",
      "16420",
      "17200"
    ],
    "correct": 0,
    "answer": "16000",
    "solution": "For 3 years, CI − SI = P × r² × (3 + r), with r = 0.05\n= P × 0.0025 × 3.05 = 0.007625P\n0.007625P = 122 → P = ₹16000",
    "exam": "GD Con - 17 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 858,
    "question": "When difference between compound and simple interest for three years is ₹186 at 10% interest per annum, the principal is ₹______",
    "options": [
      "5425",
      "6420",
      "7200",
      "6000"
    ],
    "correct": 3,
    "answer": "6000",
    "solution": "CI − SI for 3 years = P × r² × (3 + r), r = 0.1\n= P × 0.01 × 3.1 = 0.031P\n0.031P = 186 → P = ₹6000",
    "exam": "GD Con - 17 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 859,
    "question": "Shivam has two grandsons Rupesh and Mandar. 12 year old Rupesh gets some money from Shivam's wealth and 13 year old Mandar gets rest of the money. But Rupesh and Mandar will get money only when they turn 23 years old. Till then the money is in a bank getting interest at rate 8% compounded annually. When both turn 23, they receive the same amount. How much had Shivam given Mandar (in ₹) initially, if total money with Shivam was ₹24700?",
    "options": [
      "11875",
      "13175",
      "11625",
      "12825"
    ],
    "correct": 3,
    "answer": "12825",
    "solution": "Rupesh's money grows 11 years, Mandar's 10 years\nR × 1.08^11 = M × 1.08^10, so M = 1.08R\nR + 1.08R = 24700 → R = 11875\nM = 24700 − 11875 = ₹12825",
    "exam": "GD Con - 17 Feb 2025 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 860,
    "question": "Nirmal invests a sum of ₹5400 and Rakesh invests a sum of ₹9400 at the same rate of simple interest per annum. If, at the end of 5 years, Rakesh gets ₹360 more interest than Nirmal, then find the rate of interest per annum (in percentage).",
    "options": [
      "3.2",
      "3.8",
      "1.8",
      "2.2"
    ],
    "correct": 2,
    "answer": "1.8",
    "solution": "Difference in principal = 9400 − 5400 = ₹4000\n4000 × 5 × R/100 = 360\nR = 1.8%",
    "exam": "GD Con - 17 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 861,
    "question": "Pravin has ₹1224 with him. He divided it amongst his sons Rishi and Shan and asked them to invest it at 4% rate of interest compounded annually. It was seen that Rishi and Shan got same amount after 15 and 16 years respectively. How much (in ₹) did Pravin give to Shan?",
    "options": [
      "600",
      "724",
      "450",
      "624"
    ],
    "correct": 0,
    "answer": "600",
    "solution": "R × 1.04^15 = S × 1.04^16, so R = 1.04S\n1.04S + S = 1224 → 2.04S = 1224\nS = ₹600",
    "exam": "GD Con - 17 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 862,
    "question": "Varun has ₹1230 with him. He divided it amongst his sons Ashish and Arun and asked them to invest it at 5% rate of interest compounded annually. It was seen that Ashish and Arun got same amount after 11 and 12 years respectively. How much (in ₹) did Varun give to Arun?",
    "options": [
      "600",
      "450",
      "730",
      "630"
    ],
    "correct": 0,
    "answer": "600",
    "solution": "Ashish × 1.05^11 = Arun × 1.05^12, so Ashish = 1.05 × Arun\n2.05 × Arun = 1230\nArun = ₹600",
    "exam": "GD Con - 17 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 863,
    "question": "Rakesh invests a sum of ₹5400 and Shivam invests a sum of ₹10200 at the same rate of simple interest per annum. If, at the end of 4 years, Shivam gets ₹480 more interest than Rakesh, then find the rate of interest per annum (in percentage).",
    "options": [
      "2.5",
      "3.5",
      "1.5",
      "4.5"
    ],
    "correct": 0,
    "answer": "2.5",
    "solution": "Difference in principal = 10200 − 5400 = ₹4800\n4800 × 4 × R/100 = 480\nR = 2.5%",
    "exam": "GD Con - 17 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 864,
    "question": "Veer has ₹1632 with him. He divided it amongst his sons Nitin and Pravin and asked them to invest it at 4% rate of interest compounded annually. It was seen that Nitin and Pravin got same amount after 12 and 13 years respectively. How much (in ₹) did Veer give to Nitin?",
    "options": [
      "800",
      "832",
      "682",
      "900"
    ],
    "correct": 1,
    "answer": "832",
    "solution": "Nitin × 1.04^12 = Pravin × 1.04^13, so Nitin = 1.04 × Pravin\n2.04 × Pravin = 1632 → Pravin = 800\nNitin = 1632 − 800 = ₹832",
    "exam": "GD Con - 17 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 865,
    "question": "Find the simple interest (in ₹) on ₹2000 at 6.75% per annum rate of interest for the period from 3 February 2023 to 17 April 2023.",
    "options": [
      "25",
      "28",
      "27",
      "26"
    ],
    "correct": 2,
    "answer": "27",
    "solution": "Days: Feb 25 + Mar 31 + Apr 17 = 73 days = 73/365 = 1/5 year\nSI = 2000 × 6.75 × (1/5) ÷ 100 = 27",
    "exam": "GD Con - 18 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 866,
    "question": "Manoj has ₹1230 with him. He divided it amongst his sons Anand and Anil and asked them to invest it at 5% rate of interest compounded annually. It was seen that Anand and Anil got same amount after 12 and 13 years respectively. How much (in ₹) did Manoj give to Anil?",
    "options": [
      "600",
      "630",
      "730",
      "450"
    ],
    "correct": 0,
    "answer": "600",
    "solution": "Anand x, Anil y: x(1.05)¹² = y(1.05)¹³\nSo x = 1.05y, x : y = 21 : 20\nAnil = 1230 × 20/41 = 600",
    "exam": "GD Con - 18 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 867,
    "question": "If at same rate of interest, in 2 years, the simple interest is ₹42 and compound interest is ₹45, then what is the principal (in ₹)?",
    "options": [
      "147",
      "151",
      "140",
      "142"
    ],
    "correct": 0,
    "answer": "147",
    "solution": "SI for 1 year = 21\nCI − SI = 3 = interest on 21 for 1 year → r = 3/21 × 100 = 100/7 %\nP = 21 × 100 ÷ (100/7) = 147",
    "exam": "GD Con - 18 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 868,
    "question": "Raj has ₹1218 with him. He divided it amongst his sons Varun and Ashish and asked them to invest it at 10% rate of interest compounded annually. It was seen that Varun and Ashish got same amount after 13 and 14 years respectively. How much (in ₹) did Raj give to Ashish?",
    "options": [
      "638",
      "738",
      "430",
      "580"
    ],
    "correct": 3,
    "answer": "580",
    "solution": "Varun x, Ashish y: x(1.1)¹³ = y(1.1)¹⁴\nx = 1.1y, so x : y = 11 : 10\nAshish = 1218 × 10/21 = 580",
    "exam": "GD Con - 18 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 869,
    "question": "If at same rate of interest, in 2 years, the simple interest is ₹40 and compound interest is ₹50, then what is the principal (in ₹)?",
    "options": [
      "40",
      "35",
      "33",
      "44"
    ],
    "correct": 0,
    "answer": "40",
    "solution": "SI for 1 year = 20\nCI − SI = 10 = interest on 20 for 1 year → r = 50%\nP = 20 ÷ 0.5 = 40",
    "exam": "GD Con - 18 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 870,
    "question": "Chetan invests a sum of ₹5400 and Vipul invests a sum of ₹10200 at the same rate of simple interest per annum. If, at the end of 3 years, Vipul gets ₹720 more interest than Chetan, then find the rate of interest per annum (in percentage).",
    "options": [
      "4",
      "3",
      "5",
      "7"
    ],
    "correct": 2,
    "answer": "5",
    "solution": "Difference in principal = 4800\n4800 × r × 3 ÷ 100 = 720\nr = 5%",
    "exam": "GD Con - 18 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 871,
    "question": "Rupesh has two grandsons Mandar and Ketan. 13 year old Mandar gets some money from Rupesh's wealth and 14 year old Ketan gets rest of the money. But Mandar and Ketan will get money only when they turn 23 years old. Till then the money is in a bank getting interest at rate 5% compounded annually. When both turn 23, they receive the same amount. How much had Rupesh given Ketan (in ₹) initially, if total money with Rupesh was ₹24600?",
    "options": [
      "12950",
      "12000",
      "12600",
      "11750"
    ],
    "correct": 2,
    "answer": "12600",
    "solution": "Mandar's money grows 10 years, Ketan's 9 years\nM(1.05)¹⁰ = K(1.05)⁹ → K = 1.05M, so M : K = 20 : 21\nKetan = 24600 × 21/41 = 12600",
    "exam": "GD Con - 18 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 872,
    "question": "Akshay invests a sum of ₹5400 and Atul invests a sum of ₹9400 at the same rate of simple interest per annum. If, at the end of 4 years, Atul gets ₹720 more interest than Akshay, then find the rate of interest per annum (in percentage).",
    "options": [
      "6.5",
      "4.5",
      "3.5",
      "2.5"
    ],
    "correct": 1,
    "answer": "4.5",
    "solution": "Difference in principal = 4000\n4000 × r × 4 ÷ 100 = 720\nr = 4.5%",
    "exam": "GD Con - 18 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 873,
    "question": "If at same rate of interest, in 2 years, the simple interest is ₹40 and compound interest is ₹45, then what is the principal (in ₹)?",
    "options": [
      "80",
      "84",
      "75",
      "73"
    ],
    "correct": 0,
    "answer": "80",
    "solution": "SI for 1 year = 20\nCI − SI = 5 = interest on 20 for 1 year → r = 25%\nP = 20 ÷ 0.25 = 80",
    "exam": "GD Con - 18 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 874,
    "question": "The simple interest on a principal amount (in ₹) is ₹576 for a period of 3 years at the rate of 6% per annum. The principal amount (in ₹) is:",
    "options": [
      "3202",
      "3206",
      "3200",
      "3213"
    ],
    "correct": 2,
    "answer": "3200",
    "solution": "P = SI × 100 ÷ (R × T)\n= 576 × 100 ÷ 18 = ₹3200",
    "exam": "GD Con - 19 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 875,
    "question": "If at same rate of interest, in 2 years, the simple interest is ₹42 and compound interest is ₹43, then what is the principal (in ₹)?",
    "options": [
      "441",
      "434",
      "436",
      "445"
    ],
    "correct": 0,
    "answer": "441",
    "solution": "SI per year = ₹21; CI − SI = ₹1 = interest on 21 for one year\nRate = 1/21\nP = 21 ÷ (1/21) = ₹441",
    "exam": "GD Con - 19 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 876,
    "question": "When difference between compound and simple interest for three years is ₹217 at 10% interest per annum, the principal is ₹______",
    "options": [
      "7420",
      "6425",
      "8200",
      "7000"
    ],
    "correct": 3,
    "answer": "7000",
    "solution": "CI − SI for 3 years = P × r² × (3 + r), r = 0.1\n= 0.031P = 217\nP = ₹7000",
    "exam": "GD Con - 19 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 877,
    "question": "Veer has ₹1224 with him. He divided it amongst his sons Nitin and Pravin and asked them to invest it at 4% rate of interest compounded annually. It was seen that Nitin and Pravin got same amount after 19 and 20 years respectively. How much (in ₹) did Veer give to Pravin?",
    "options": [
      "450",
      "624",
      "600",
      "724"
    ],
    "correct": 2,
    "answer": "600",
    "solution": "Nitin × 1.04^19 = Pravin × 1.04^20, so Nitin = 1.04 × Pravin\n2.04 × Pravin = 1224\nPravin = ₹600",
    "exam": "GD Con - 19 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 878,
    "question": "The simple interest on a principal amount (in ₹) is ₹487 for a period of 2 years at the rate of 5% per annum. The principal amount (in ₹) is:",
    "options": [
      "4870",
      "4877",
      "4861",
      "4873"
    ],
    "correct": 0,
    "answer": "4870",
    "solution": "P = SI × 100 ÷ (R × T)\n= 487 × 100 ÷ 10 = ₹4870",
    "exam": "GD Con - 19 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 879,
    "question": "Amit invests a sum of ₹5400 and Gopal invests a sum of ₹9400 at the same rate of simple interest per annum. If, at the end of 5 years, Gopal gets ₹600 more interest than Amit, then find the rate of interest per annum (in percentage).",
    "options": [
      "3",
      "4",
      "2",
      "5"
    ],
    "correct": 0,
    "answer": "3",
    "solution": "Difference in principal = 9400 − 5400 = 4000\n4000 × R × 5 / 100 = 600\nR = 3%",
    "exam": "GD Con - 19 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 880,
    "question": "Govind invested some money in HDFC at 4% per annum rate of interest. What would be the corresponding simple interest (in ₹) if after 2 years, Govind got ₹280.5 as compound interest, considering annual compounding?",
    "options": [
      "270",
      "290",
      "285",
      "275"
    ],
    "correct": 3,
    "answer": "275",
    "solution": "CI for 2 years at 4% = P × (1.04² − 1) = 0.0816P\n0.0816P = 280.5, so P = 3437.5\nSI = 3437.5 × 4 × 2 / 100 = 275",
    "exam": "GD Con - 19 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 881,
    "question": "Shan has ₹1218 with him. He divided it amongst his sons Piyush and Manoj and asked them to invest it at 10% rate of interest compounded annually. It was seen that Piyush and Manoj got same amount after 18 and 19 years respectively. How much (in ₹) did Shan give to Manoj?",
    "options": [
      "638",
      "430",
      "738",
      "580"
    ],
    "correct": 3,
    "answer": "580",
    "solution": "P × 1.1^18 = M × 1.1^19, so P = 1.1M\nP + M = 2.1M = 1218\nM = 580",
    "exam": "GD Con - 19 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 882,
    "question": "The simple interest on a principal amount (in ₹) is ₹177 for a period of 5 years at the rate of 2% per annum. The principal amount (in ₹) is:",
    "options": [
      "1764",
      "1773",
      "1771",
      "1770"
    ],
    "correct": 3,
    "answer": "1770",
    "solution": "P = SI × 100 ÷ (R × T)\n= 177 × 100 ÷ (2 × 5) = ₹1770",
    "exam": "GD Con - 20 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 883,
    "question": "Veer has ₹1617 with him. He divided it amongst his sons Nitin and Pravin and asked them to invest it at 10% rate of interest compounded annually. It was seen that Nitin and Pravin got same amount after 16 and 17 years respectively. How much (in ₹) did Veer give to Nitin?",
    "options": [
      "847",
      "697",
      "870",
      "770"
    ],
    "correct": 0,
    "answer": "847",
    "solution": "N × 1.1^16 = P × 1.1^17, so N = 1.1P\nN : P = 11 : 10\nNitin's share = 1617 × 11/21 = ₹847",
    "exam": "GD Con - 20 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 884,
    "question": "Rodney has two grandsons Amit and Gopal. 11 year old Amit gets some money from Rodney's wealth and 12 year old Gopal gets rest of the money. But Amit and Gopal will get money only when they turn 23 years old. Till then the money is in a bank getting interest at rate 10% compounded annually. When both turn 23, they receive the same amount. How much had Rodney given Gopal (in ₹) initially, if total money with Rodney was ₹23100?",
    "options": [
      "12450",
      "11000",
      "12100",
      "10750"
    ],
    "correct": 2,
    "answer": "12100",
    "solution": "Amit's money grows for 12 years, Gopal's for 11 years\nA × 1.1^12 = G × 1.1^11, so G = 1.1A\nG : A = 11 : 10\nGopal's share = 23100 × 11/21 = ₹12100",
    "exam": "GD Con - 20 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 885,
    "question": "Atul invests a sum of ₹5400 and Nirmal invests a sum of ₹10200 at the same rate of simple interest per annum. If, at the end of 5 years, Nirmal gets ₹480 more interest than Atul, then find the rate of interest per annum (in percentage).",
    "options": [
      "2",
      "4",
      "3",
      "5"
    ],
    "correct": 0,
    "answer": "2",
    "solution": "Difference in principal = 10200 − 5400 = 4800\n4800 × R × 5/100 = 480\nR = 2%",
    "exam": "GD Con - 20 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 886,
    "question": "Ashok has ₹1617 with him. He divided it amongst his sons Raj and Varun and asked them to invest it at 10% rate of interest compounded annually. It was seen that Raj and Varun got same amount after 18 and 19 years respectively. How much (in ₹) did Ashok give to Raj?",
    "options": [
      "847",
      "870",
      "770",
      "697"
    ],
    "correct": 0,
    "answer": "847",
    "solution": "R × 1.1^18 = V × 1.1^19, so R = 1.1V\nR : V = 11 : 10\nRaj's share = 1617 × 11/21 = ₹847",
    "exam": "GD Con - 20 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 887,
    "question": "Pramod has two grandsons Ashish and Ketan. 13 year old Ashish gets some money from Pramod's wealth and 14 year old Ketan gets rest of the money. But Ashish and Ketan will get money only when they turn 24 years old. Till then the money is in a bank getting interest at rate 4% compounded annually. When both turn 24, they receive the same amount. How much had Pramod given Ketan (in ₹) initially, if total money with Pramod was ₹25500?",
    "options": [
      "12250",
      "13000",
      "13350",
      "12500"
    ],
    "correct": 1,
    "answer": "13000",
    "solution": "Ashish's money grows for 11 years, Ketan's for 10 years\nA × 1.04^11 = K × 1.04^10, so K = 1.04A\nK : A = 26 : 25\nKetan's share = 25500 × 26/51 = ₹13000",
    "exam": "GD Con - 20 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 888,
    "question": "If at same rate of interest, in 2 years, the simple interest is ₹40 and compound interest is ₹80, then what is the principal (in ₹)?",
    "options": [
      "3",
      "10",
      "14",
      "5"
    ],
    "correct": 1,
    "answer": "10",
    "solution": "SI per year = 40 ÷ 2 = 20, so P × r = 20\nCI − SI for 2 years = P × r² = 80 − 40 = 40\nr = 40 ÷ 20 = 2 (i.e. 200%)\nP = 20 ÷ 2 = ₹10",
    "exam": "GD Con - 20 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 889,
    "question": "Vipul invests a sum of ₹5400 and Vijay invests a sum of ₹9400 at the same rate of simple interest per annum. If, at the end of 5 years, Vijay gets ₹480 more interest than Vipul, then find the rate of interest per annum (in percentage).",
    "options": [
      "4.4",
      "3.4",
      "1.4",
      "2.4"
    ],
    "correct": 3,
    "answer": "2.4",
    "solution": "Difference in principal = 9400 − 5400 = 4000\n4000 × R × 5/100 = 480\n200R = 480, R = 2.4%",
    "exam": "GD Con - 20 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 890,
    "question": "If at same rate of interest, in 2 years, the simple interest is ₹40 and compound interest is ₹41, then what is the principal (in ₹)?",
    "options": [
      "404",
      "400",
      "395",
      "393"
    ],
    "correct": 1,
    "answer": "400",
    "solution": "SI per year = 20, so P × r = 20\nCI − SI = P × r² = 1\nr = 1/20 = 5%\nP = 20 ÷ (1/20) = ₹400",
    "exam": "GD Con - 20 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 891,
    "question": "Mahesh has ₹1617 with him. He divided it amongst his sons Vijay and Ajay and asked them to invest it at 10% rate of interest compounded annually. It was seen that Vijay and Ajay got same amount after 19 and 20 years respectively. How much (in ₹) did Mahesh give to Vijay?",
    "options": [
      "870",
      "697",
      "847",
      "770"
    ],
    "correct": 2,
    "answer": "847",
    "solution": "V × 1.1^19 = A × 1.1^20, so V = 1.1A\nV : A = 11 : 10\nVijay's share = 1617 × 11/21 = 847",
    "exam": "GD Con - 21 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 892,
    "question": "The simple interest on a principal amount (in ₹) is ₹540 for a period of 4 years at the rate of 2% per annum. The principal amount (in ₹) is:",
    "options": [
      "6745",
      "6743",
      "6750",
      "6755"
    ],
    "correct": 2,
    "answer": "6750",
    "solution": "P = SI × 100 ÷ (R × T)\nP = 540 × 100 ÷ 8 = 6750",
    "exam": "GD Con - 21 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 893,
    "question": "Atul has two grandsons Baban and Rakesh. 11 year old Baban gets some money from Atul's wealth and 12 year old Rakesh gets rest of the money. But Baban and Rakesh will get money only when they turn 24 years old. Till then the money is in a bank getting interest at rate 5% compounded annually. When both turn 24, they receive the same amount. How much had Atul given Rakesh (in ₹) initially, if total money with Atul was ₹24600?",
    "options": [
      "12600",
      "11750",
      "12000",
      "12950"
    ],
    "correct": 0,
    "answer": "12600",
    "solution": "Baban's money grows 13 years, Rakesh's 12 years\nB × 1.05^13 = R × 1.05^12, so R = 1.05B\nB : R = 20 : 21\nRakesh = 24600 × 21/41 = 12600",
    "exam": "GD Con - 21 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 894,
    "question": "When difference between compound and simple interest for three years is ₹152 at 4% interest per annum, the principal is ₹______",
    "options": [
      "32450",
      "30675",
      "31250",
      "31670"
    ],
    "correct": 2,
    "answer": "31250",
    "solution": "For 3 years, CI − SI = P × r² × (300 + r) ÷ 100³\n152 = P × 16 × 304 ÷ 1000000\nP = 152 × 1000000 ÷ 4864 = 31250",
    "exam": "GD Con - 21 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 895,
    "question": "Shan has ₹1617 with him. He divided it amongst his sons Piyush and Manoj and asked them to invest it at 10% rate of interest compounded annually. It was seen that Piyush and Manoj got same amount after 11 and 12 years respectively. How much (in ₹) did Shan give to Piyush?",
    "options": [
      "847",
      "697",
      "870",
      "770"
    ],
    "correct": 0,
    "answer": "847",
    "solution": "P × 1.1^11 = M × 1.1^12, so P = 1.1M\nP : M = 11 : 10\nPiyush = 1617 × 11/21 = 847",
    "exam": "GD Con - 21 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 896,
    "question": "The simple interest on a principal amount (in ₹) is ₹168 for a period of 8 years at the rate of 4% per annum. The principal amount (in ₹) is:",
    "options": [
      "517",
      "527",
      "534",
      "525"
    ],
    "correct": 3,
    "answer": "525",
    "solution": "P = 168 × 100 ÷ (4 × 8)\nP = 16800 ÷ 32 = 525",
    "exam": "GD Con - 21 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 897,
    "question": "Akshay invests a sum of ₹5400 and Atul invests a sum of ₹9400 at the same rate of simple interest per annum. If, at the end of 6 years, Atul gets ₹360 more interest than Akshay, then find the rate of interest per annum (in percentage).",
    "options": [
      "4.5",
      "2.5",
      "3.5",
      "1.5"
    ],
    "correct": 3,
    "answer": "1.5",
    "solution": "Extra interest comes from the extra principal 9400 − 5400 = 4000\n4000 × R × 6 ÷ 100 = 360\nR = 1.5%",
    "exam": "GD Con - 21 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 898,
    "question": "Anand has ₹1612 with him. He divided it amongst his sons Anil and Ashok and asked them to invest it at 8% rate of interest compounded annually. It was seen that Anil and Ashok got same amount after 11 and 12 years respectively. How much (in ₹) did Anand give to Anil?",
    "options": [
      "837",
      "687",
      "775",
      "875"
    ],
    "correct": 0,
    "answer": "837",
    "solution": "Anil × 1.08^11 = Ashok × 1.08^12, so Anil = 1.08 × Ashok\nAnil : Ashok = 27 : 25\nAnil = 1612 × 27/52 = 837",
    "exam": "GD Con - 21 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 899,
    "question": "Anand has ₹1218 with him. He divided it amongst his sons Anil and Ashok and asked them to invest it at 10% rate of interest compounded annually. It was seen that Anil and Ashok got same amount after 15 and 16 years respectively. How much (in ₹) did Anand give to Ashok?",
    "options": [
      "580",
      "638",
      "430",
      "738"
    ],
    "correct": 0,
    "answer": "580",
    "solution": "Anil × 1.1^15 = Ashok × 1.1^16, so Anil = 1.1 × Ashok\nAnil : Ashok = 11 : 10\nAshok = 1218 × 10/21 = 580",
    "exam": "GD Con - 21 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 900,
    "question": "Yogesh invested some money in HDFC at 4% per annum rate of interest. What would be the corresponding simple interest (in ₹) if after 2 years, Yogesh got ₹229.5 as compound interest, considering annual compounding?",
    "options": [
      "235",
      "225",
      "240",
      "220"
    ],
    "correct": 1,
    "answer": "225",
    "solution": "CI for 2 years at 4% = 8.16% of P, SI = 8% of P\nSI = 229.5 × 8 ÷ 8.16\n= ₹225",
    "exam": "GD Con - 25 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 901,
    "question": "A sum of ₹x amounts to ₹75867 in 2 1/2 years at 12% p.a., interest compounded after every 10 months. What is the value of x?",
    "options": [
      "56000",
      "58000",
      "55000",
      "57000"
    ],
    "correct": 3,
    "answer": "57000",
    "solution": "Rate per 10 months = 12 × 10/12 = 10%\n2 1/2 years = 30 months = 3 periods\nx × 1.1³ = 75867, so x = 75867 ÷ 1.331 = 57000",
    "exam": "GD Con - 25 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 902,
    "question": "Gopal invests a sum of ₹5400 and Akshay invests a sum of ₹9400 at the same rate of simple interest per annum. If, at the end of 6 years, Akshay gets ₹720 more interest than Gopal, then find the rate of interest per annum (in percentage).",
    "options": [
      "5",
      "2",
      "3",
      "4"
    ],
    "correct": 2,
    "answer": "3",
    "solution": "Difference in principal = 4000\n4000 × R × 6 ÷ 100 = 720\nR = 3%",
    "exam": "GD Con - 25 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 903,
    "question": "Ashok has ₹1612 with him. He divided it amongst his sons Raj and Varun and asked them to invest it at 8% rate of interest compounded annually. It was seen that Raj and Varun got same amount after 16 and 17 years respectively. How much (in ₹) did Ashok give to Raj?",
    "options": [
      "837",
      "875",
      "775",
      "687"
    ],
    "correct": 0,
    "answer": "837",
    "solution": "R × 1.08^16 = V × 1.08^17, so R = 1.08V\nR : V = 27 : 25\nRaj's share = 1612 × 27/52 = ₹837",
    "exam": "GD Con - 25 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 904,
    "question": "Amit invests a sum of ₹5400 and Gopal invests a sum of ₹10200 at the same rate of simple interest per annum. If, at the end of 4 years, Gopal gets ₹960 more interest than Amit, then find the rate of interest per annum (in percentage).",
    "options": [
      "3",
      "5",
      "7",
      "4"
    ],
    "correct": 1,
    "answer": "5",
    "solution": "Difference in principal = 4800\n4800 × R × 4/100 = 960\n192R = 960, R = 5%",
    "exam": "GD Con - 25 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 905,
    "question": "Mukund has two grandsons Sachin and Chetan. 13 year old Sachin gets some money from Mukund's wealth and 14 year old Chetan gets rest of the money. But Sachin and Chetan will get money only when they turn 23 years old. Till then the money is in a bank getting interest at rate 10% compounded annually. When both turn 23, they receive the same amount. How much had Mukund given Chetan (in ₹) initially, if total money with Mukund was ₹25200?",
    "options": [
      "12000",
      "11750",
      "13200",
      "13550"
    ],
    "correct": 2,
    "answer": "13200",
    "solution": "Sachin's money grows for 10 years, Chetan's for 9 years\nS × 1.1^10 = C × 1.1^9, so C = 1.1S\nC : S = 11 : 10\nChetan's share = 25200 × 11/21 = ₹13200",
    "exam": "GD Con - 25 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 906,
    "question": "The simple interest on a principal amount (in ₹) is ₹714 for a period of 3 years at the rate of 7% per annum. The principal amount (in ₹) is:",
    "options": [
      "3400",
      "3409",
      "3401",
      "3406"
    ],
    "correct": 0,
    "answer": "3400",
    "solution": "P = SI × 100 ÷ (R × T)\n= 714 × 100 ÷ 21 = ₹3400",
    "exam": "GD Con - 25 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 907,
    "question": "Ashish has ₹1218 with him. He divided it amongst his sons Arun and Mahesh and asked them to invest it at 10% rate of interest compounded annually. It was seen that Arun and Mahesh got same amount after 11 and 12 years respectively. How much (in ₹) did Ashish give to Mahesh?",
    "options": [
      "738",
      "580",
      "638",
      "430"
    ],
    "correct": 1,
    "answer": "580",
    "solution": "A × 1.1^11 = M × 1.1^12, so A = 1.1M\nA : M = 11 : 10\nMahesh's share = 1218 × 10/21 = ₹580",
    "exam": "GD Con - 25 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 908,
    "question": "If at same rate of interest, in 2 years, the simple interest is ₹42 and compound interest is ₹49, then what is the principal (in ₹)?",
    "options": [
      "56",
      "67",
      "58",
      "63"
    ],
    "correct": 3,
    "answer": "63",
    "solution": "SI per year = 21, so P × r = 21\nCI − SI = P × r² = 7\nr = 7/21 = 1/3\nP = 21 ÷ (1/3) = ₹63",
    "exam": "GD Con - 25 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 909,
    "question": "If at same rate of interest, in 2 years, the simple interest is ₹42 and compound interest is ₹51, then what is the principal (in ₹)?",
    "options": [
      "44",
      "49",
      "42",
      "53"
    ],
    "correct": 1,
    "answer": "49",
    "solution": "SI for one year = 21\nCI − SI = 9 = interest on 21 for one year → r = 9/21 = 3/7\nP × 3/7 = 21 → P = 49",
    "exam": "GD Con - 4 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 910,
    "question": "Mandar has two grandsons Ketan and Tushar. 11 year old Ketan gets some money from Mandar's wealth and 12 year old Tushar gets rest of the money. But Ketan and Tushar will get money only when they turn 22 years old. Till then the money is in a bank getting interest at rate 8% compounded annually. When both turn 22, they receive the same amount. How much had Mandar given Tushar (in ₹) initially, if total money with Mandar was ₹24700?",
    "options": [
      "11625",
      "13175",
      "12825",
      "11875"
    ],
    "correct": 2,
    "answer": "12825",
    "solution": "Ketan's money grows 11 years, Tushar's 10 years\nK × 1.08¹¹ = T × 1.08¹⁰ → T = 1.08K\nK + 1.08K = 24700 → K = 11875\nT = 24700 − 11875 = 12825",
    "exam": "GD Con - 4 Feb 2025 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 911,
    "question": "Vipul invests a sum of ₹5400 and Vijay invests a sum of ₹9400 at the same rate of simple interest per annum. If, at the end of 5 years, Vijay gets ₹840 more interest than Vipul, then find the rate of interest per annum (in percentage).",
    "options": [
      "6.2",
      "3.2",
      "2.2",
      "4.2"
    ],
    "correct": 3,
    "answer": "4.2",
    "solution": "Extra interest comes from extra principal 9400 − 5400 = 4000\n4000 × r × 5/100 = 840\nr = 4.2%",
    "exam": "GD Con - 4 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 912,
    "question": "Sarang invested some money in HDFC at 4% per annum rate of interest. What would be the corresponding simple interest (in ₹) if after 2 years, Sarang got ₹153 as compound interest, considering annual compounding?",
    "options": [
      "145",
      "160",
      "150",
      "165"
    ],
    "correct": 2,
    "answer": "150",
    "solution": "CI for 2 years at 4% = 8.16% of P\nP = 153/0.0816 = 1875\nSI = 1875 × 4 × 2/100 = 150",
    "exam": "GD Con - 4 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 913,
    "question": "Amit invests a sum of ₹5400 and Gopal invests a sum of ₹9400 at the same rate of simple interest per annum. If, at the end of 4 years, Gopal gets ₹480 more interest than Amit, then find the rate of interest per annum (in percentage).",
    "options": [
      "5",
      "3",
      "2",
      "4"
    ],
    "correct": 1,
    "answer": "3",
    "solution": "Extra principal = 9400 − 5400 = 4000\n4000 × r × 4/100 = 480\nr = 3%",
    "exam": "GD Con - 4 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 914,
    "question": "Nitin has ₹1617 with him. He divided it amongst his sons Pravin and Rishi and asked them to invest it at 10% rate of interest compounded annually. It was seen that Pravin and Rishi got same amount after 17 and 18 years respectively. How much (in ₹) did Nitin give to Pravin?",
    "options": [
      "697",
      "870",
      "770",
      "847"
    ],
    "correct": 3,
    "answer": "847",
    "solution": "P × 1.1¹⁷ = R × 1.1¹⁸ → P = 1.1R\n1.1R + R = 1617 → R = 770\nP = 1617 − 770 = 847",
    "exam": "GD Con - 4 Feb 2025 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 915,
    "question": "Vijay has ₹1224 with him. He divided it amongst his sons Ajay and Prakash and asked them to invest it at 4% rate of interest compounded annually. It was seen that Ajay and Prakash got same amount after 18 and 19 years respectively. How much (in ₹) did Vijay give to Prakash?",
    "options": [
      "450",
      "724",
      "624",
      "600"
    ],
    "correct": 3,
    "answer": "600",
    "solution": "A × 1.04¹⁸ = P × 1.04¹⁹ → A = 1.04P\n1.04P + P = 1224 → 2.04P = 1224\nP = 600",
    "exam": "GD Con - 4 Feb 2025 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 916,
    "question": "The simple interest on a principal amount (in ₹) is ₹318 for a period of 2 years at the rate of 6% per annum. The principal amount (in ₹) is:",
    "options": [
      "2651",
      "2650",
      "2655",
      "2656"
    ],
    "correct": 1,
    "answer": "2650",
    "solution": "P = SI × 100/(R × T)\n= 318 × 100/12 = 2650",
    "exam": "GD Con - 4 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 917,
    "question": "Mahesh has ₹1617 with him. He divided it amongst his sons Vijay and Ajay and asked them to invest it at 10% rate of interest compounded annually. It was seen that Vijay and Ajay got same amount after 13 and 14 years respectively. How much (in ₹) did Mahesh give to Vijay?",
    "options": [
      "870",
      "697",
      "770",
      "847"
    ],
    "correct": 3,
    "answer": "847",
    "solution": "V × 1.1¹³ = A × 1.1¹⁴ → V = 1.1A\n2.1A = 1617 → A = 770\nV = 1617 − 770 = 847",
    "exam": "GD Con - 4 Feb 2025 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 918,
    "question": "The simple interest on a principal amount (in ₹) is ₹824 for a period of 4 years at the rate of 8% per annum. The principal amount (in ₹) is:",
    "options": [
      "2577",
      "2573",
      "2571",
      "2575"
    ],
    "correct": 3,
    "answer": "2575",
    "solution": "P = SI × 100 ÷ (R × T)\nP = 824 × 100 ÷ 32 = ₹2575",
    "exam": "GD Con - 5 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 919,
    "question": "Shan has ₹1612 with him. He divided it amongst his sons Piyush and Manoj and asked them to invest it at 8% rate of interest compounded annually. It was seen that Piyush and Manoj got same amount after 12 and 13 years respectively. How much (in ₹) did Shan give to Piyush?",
    "options": [
      "687",
      "875",
      "837",
      "775"
    ],
    "correct": 2,
    "answer": "837",
    "solution": "P × 1.08^12 = M × 1.08^13, so P = 1.08M\nP : M = 108 : 100 = 27 : 25\nPiyush's share = 1612 × 27/52 = ₹837",
    "exam": "GD Con - 5 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 920,
    "question": "When difference between compound and simple interest for three years is ₹244 at 5% interest per annum, the principal is ₹______",
    "options": [
      "31425",
      "33200",
      "32000",
      "32420"
    ],
    "correct": 2,
    "answer": "32000",
    "solution": "For 3 years, CI − SI = P × r² × (3 + r), with r = 0.05\n= P × 0.0025 × 3.05 = 0.007625P\n0.007625P = 244, so P = ₹32000",
    "exam": "GD Con - 5 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 921,
    "question": "Mahesh has ₹1617 with him. He divided it amongst his sons Vijay and Ajay and asked them to invest it at 10% rate of interest compounded annually. It was seen that Vijay and Ajay got same amount after 15 and 16 years respectively. How much (in ₹) did Mahesh give to Vijay?",
    "options": [
      "847",
      "697",
      "870",
      "770"
    ],
    "correct": 0,
    "answer": "847",
    "solution": "V × 1.1^15 = A × 1.1^16, so V = 1.1A\nV : A = 11 : 10\nVijay's share = 1617 × 11/21 = ₹847",
    "exam": "GD Con - 5 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 922,
    "question": "Amit invests a sum of ₹5400 and Gopal invests a sum of ₹9400 at the same rate of simple interest per annum. If, at the end of 6 years, Gopal gets ₹960 more interest than Amit, then find the rate of interest per annum (in percentage).",
    "options": [
      "6",
      "3",
      "4",
      "2"
    ],
    "correct": 2,
    "answer": "4",
    "solution": "Extra interest comes from the extra principal 9400 − 5400 = ₹4000\n4000 × R × 6/100 = 960\n240R = 960, so R = 4%",
    "exam": "GD Con - 5 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 923,
    "question": "Manoj has ₹1612 with him. He divided it amongst his sons Anand and Anil and asked them to invest it at 8% rate of interest compounded annually. It was seen that Anand and Anil got same amount after 13 and 14 years respectively. How much (in ₹) did Manoj give to Anand?",
    "options": [
      "875",
      "775",
      "687",
      "837"
    ],
    "correct": 3,
    "answer": "837",
    "solution": "Anand × 1.08^13 = Anil × 1.08^14, so Anand = 1.08 × Anil\nAnand : Anil = 27 : 25\nAnand's share = 1612 × 27/52 = ₹837",
    "exam": "GD Con - 5 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 924,
    "question": "If at same rate of interest, in 2 years, the simple interest is ₹40 and compound interest is ₹65, then what is the principal (in ₹)?",
    "options": [
      "11",
      "16",
      "20",
      "9"
    ],
    "correct": 1,
    "answer": "16",
    "solution": "SI for one year = 40 ÷ 2 = ₹20\nCI − SI = 25 = interest on ₹20 for one year, so rate = 25/20 = 125%\nPrincipal = 20 ÷ 1.25 = ₹16",
    "exam": "GD Con - 5 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 925,
    "question": "Amit invests a sum of ₹5400 and Gopal invests a sum of ₹9400 at the same rate of simple interest per annum. If, at the end of 3 years, Gopal gets ₹840 more interest than Amit, then find the rate of interest per annum (in percentage).",
    "options": [
      "5",
      "7",
      "9",
      "6"
    ],
    "correct": 1,
    "answer": "7",
    "solution": "Extra principal = 9400 − 5400 = ₹4000\n4000 × R × 3/100 = 840\n120R = 840, so R = 7%",
    "exam": "GD Con - 5 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 926,
    "question": "When difference between compound and simple interest for three years is ₹228 at 4% interest per annum, the principal is ₹______",
    "options": [
      "46875",
      "48075",
      "47295",
      "46300"
    ],
    "correct": 0,
    "answer": "46875",
    "solution": "For 3 years, CI − SI = P × r² × (3 + r), with r = 0.04\n= P × 0.0016 × 3.04 = 0.004864P\n0.004864P = 228, so P = ₹46875",
    "exam": "GD Con - 5 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 927,
    "question": "Ashish has ₹1617 with him. He divided it amongst his sons Arun and Mahesh and asked them to invest it at 10% rate of interest compounded annually. It was seen that Arun and Mahesh got same amount after 14 and 15 years respectively. How much (in ₹) did Ashish give to Arun?",
    "options": [
      "697",
      "770",
      "847",
      "870"
    ],
    "correct": 2,
    "answer": "847",
    "solution": "Arun × 1.1^14 = Mahesh × 1.1^15, so Arun = 1.1 × Mahesh\nArun : Mahesh = 11 : 10\nArun's share = 1617 × 11/21 = ₹847",
    "exam": "GD Con - 6 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 928,
    "question": "A sum of ₹x amounts to ₹54571 in 2 1/2 years at 12% p.a., interest compounded after every 10 months. What is the value of x?",
    "options": [
      "41000",
      "39000",
      "42000",
      "40000"
    ],
    "correct": 0,
    "answer": "41000",
    "solution": "Rate per 10 months = 12 × 10/12 = 10%\n2 1/2 years = 30 months = 3 periods\nx × 1.1³ = 54571, so x = 54571 ÷ 1.331 = ₹41000",
    "exam": "GD Con - 6 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 929,
    "question": "Varun invests a sum of ₹5400 and Ashish invests a sum of ₹9400 at the same rate of simple interest per annum. If, at the end of 3 years, Ashish gets ₹960 more interest than Varun, then find the rate of interest per annum (in percentage).",
    "options": [
      "8",
      "10",
      "7",
      "6"
    ],
    "correct": 0,
    "answer": "8",
    "solution": "Extra principal = 9400 − 5400 = ₹4000\n4000 × R × 3/100 = 960\n120R = 960, so R = 8%",
    "exam": "GD Con - 6 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 930,
    "question": "The simple interest on a principal amount (in ₹) is ₹378 for a period of 5 years at the rate of 9% per annum. The principal amount (in ₹) is:",
    "options": [
      "840",
      "844",
      "845",
      "837"
    ],
    "correct": 0,
    "answer": "840",
    "solution": "P = SI × 100 ÷ (R × T)\nP = 378 × 100 ÷ (9 × 5) = 37800 ÷ 45 = ₹840",
    "exam": "GD Con - 6 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 931,
    "question": "Manoj has ₹1224 with him. He divided it amongst his sons Anand and Anil and asked them to invest it at 4% rate of interest compounded annually. It was seen that Anand and Anil got same amount after 17 and 18 years respectively. How much (in ₹) did Manoj give to Anil?",
    "options": [
      "724",
      "450",
      "600",
      "624"
    ],
    "correct": 2,
    "answer": "600",
    "solution": "Anand × 1.04^17 = Anil × 1.04^18, so Anand = 1.04 × Anil\nAnand : Anil = 26 : 25\nAnil = 1224 × 25/51 = ₹600",
    "exam": "GD Con - 6 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 932,
    "question": "Ashok has ₹1612 with him. He divided it amongst his sons Raj and Varun and asked them to invest it at 8% rate of interest compounded annually. It was seen that Raj and Varun got same amount after 15 and 16 years respectively. How much (in ₹) did Ashok give to Raj?",
    "options": [
      "687",
      "837",
      "875",
      "775"
    ],
    "correct": 1,
    "answer": "837",
    "solution": "Raj × 1.08^15 = Varun × 1.08^16, so Raj = 1.08 × Varun\nRaj : Varun = 27 : 25\nRaj = 1612 × 27/52 = ₹837",
    "exam": "GD Con - 6 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 933,
    "question": "Pravin has ₹1612 with him. He divided it amongst his sons Rishi and Shan and asked them to invest it at 8% rate of interest compounded annually. It was seen that Rishi and Shan got same amount after 17 and 18 years respectively. How much (in ₹) did Pravin give to Rishi?",
    "options": [
      "687",
      "775",
      "875",
      "837"
    ],
    "correct": 3,
    "answer": "837",
    "solution": "Rishi × 1.08^17 = Shan × 1.08^18, so Rishi = 1.08 × Shan\nRishi : Shan = 27 : 25\nRishi = 1612 × 27/52 = ₹837",
    "exam": "GD Con - 6 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 934,
    "question": "Mukund invests a sum of ₹5400 and Sachin invests a sum of ₹9400 at the same rate of simple interest per annum. If, at the end of 4 years, Sachin gets ₹960 more interest than Mukund, then find the rate of interest per annum (in percentage).",
    "options": [
      "5",
      "4",
      "6",
      "8"
    ],
    "correct": 2,
    "answer": "6",
    "solution": "Extra interest comes from 9400 − 5400 = ₹4000\n4000 × R × 4/100 = 960\nR = 960 ÷ 160 = 6%",
    "exam": "GD Con - 6 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 935,
    "question": "If at same rate of interest, in 2 years, the simple interest is ₹44 and compound interest is ₹45, then what is the principal (in ₹)?",
    "options": [
      "488",
      "477",
      "484",
      "479"
    ],
    "correct": 2,
    "answer": "484",
    "solution": "SI for 1 year = 22; CI − SI = 1 = interest on 22 for 1 year\nRate = 1/22 × 100 = 50/11 %\nP = 22 × 100 ÷ (50/11) = ₹484",
    "exam": "GD Con - 6 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 936,
    "question": "When difference between compound and simple interest for three years is ₹183 at 5% interest per annum, the principal is ₹______",
    "options": [
      "24420",
      "23425",
      "24000",
      "25200"
    ],
    "correct": 2,
    "answer": "24000",
    "solution": "For 3 years: CI − SI = P × r² × (300 + r) ÷ 100³\n183 = P × 25 × 305 ÷ 1000000 = 0.007625 P\nP = ₹24000",
    "exam": "GD Con - 7 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 937,
    "question": "Govind invested some money in HDFC at 4% per annum rate of interest. What would be the corresponding simple interest (in ₹) if after 2 years, Govind got ₹178.5 as compound interest, considering annual compounding?",
    "options": [
      "175",
      "185",
      "170",
      "190"
    ],
    "correct": 0,
    "answer": "175",
    "solution": "CI for 2 years at 4% = 8.16% of P\nP = 178.5 ÷ 0.0816 = ₹2187.5\nSI = 8% of 2187.5 = ₹175",
    "exam": "GD Con - 7 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 938,
    "question": "Mukund invests a sum of ₹5400 and Sachin invests a sum of ₹9400 at the same rate of simple interest per annum. If, at the end of 5 years, Sachin gets ₹960 more interest than Mukund, then find the rate of interest per annum (in percentage).",
    "options": [
      "3.8",
      "6.8",
      "2.8",
      "4.8"
    ],
    "correct": 3,
    "answer": "4.8",
    "solution": "Extra interest comes from 9400 − 5400 = ₹4000\n4000 × R × 5/100 = 960\nR = 960 ÷ 200 = 4.8%",
    "exam": "GD Con - 7 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 939,
    "question": "The simple interest on a principal amount (in ₹) is ₹524 for a period of 2 years at the rate of 5% per annum. The principal amount (in ₹) is:",
    "options": [
      "5240",
      "5239",
      "5249",
      "5234"
    ],
    "correct": 0,
    "answer": "5240",
    "solution": "P = SI × 100 ÷ (R × T)\n= 524 × 100 ÷ 10 = ₹5240",
    "exam": "GD Con - 7 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 940,
    "question": "Ajay invested some money in HDFC at 4% per annum rate of interest. What would be the corresponding simple interest (in ₹) if after 2 years, Ajay got ₹204 as compound interest, considering annual compounding?",
    "options": [
      "215",
      "200",
      "210",
      "195"
    ],
    "correct": 1,
    "answer": "200",
    "solution": "CI for 2 years at 4% = P × (1.04² − 1) = 0.0816P\n0.0816P = 204 → P = 2500\nSI = 2500 × 4 × 2 ÷ 100 = ₹200",
    "exam": "GD Con - 7 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 941,
    "question": "Krish has ₹1224 with him. He divided it amongst his sons Veer and Nitin and asked them to invest it at 4% rate of interest compounded annually. It was seen that Veer and Nitin got same amount after 12 and 13 years respectively. How much (in ₹) did Krish give to Nitin?",
    "options": [
      "624",
      "600",
      "450",
      "724"
    ],
    "correct": 1,
    "answer": "600",
    "solution": "V × 1.04^12 = N × 1.04^13, so V = 1.04N\nV + N = 2.04N = 1224\nN = ₹600",
    "exam": "GD Con - 7 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 942,
    "question": "If at same rate of interest, in 2 years, the simple interest is ₹40 and compound interest is ₹44, then what is the principal (in ₹)?",
    "options": [
      "100",
      "95",
      "104",
      "93"
    ],
    "correct": 0,
    "answer": "100",
    "solution": "SI per year = ₹20; CI − SI = ₹4 = interest on 20 for 1 year\nRate = 4/20 = 20%\nP = 20 ÷ 0.20 = ₹100",
    "exam": "GD Con - 7 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 943,
    "question": "Ketan has two grandsons Mahesh and David. 15 year old Mahesh gets some money from Ketan's wealth and 16 year old David gets rest of the money. But Mahesh and David will get money only when they turn 22 years old. Till then the money is in a bank getting interest at rate 10% compounded annually. When both turn 22, they receive the same amount. How much had Ketan given David (in ₹) initially, if total money with Ketan was ₹25200?",
    "options": [
      "12000",
      "13550",
      "11750",
      "13200"
    ],
    "correct": 3,
    "answer": "13200",
    "solution": "Mahesh's money grows 7 years, David's 6 years\nM × 1.1^7 = D × 1.1^6, so D = 1.1M\n2.1M = 25200 → M = 12000\nD = ₹13200",
    "exam": "GD Con - 7 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 944,
    "question": "The simple interest on a principal amount (in ₹) is ₹360 for a period of 4 years at the rate of 2% per annum. The principal amount (in ₹) is:",
    "options": [
      "4490",
      "4501",
      "4508",
      "4500"
    ],
    "correct": 3,
    "answer": "4500",
    "solution": "P = SI × 100 ÷ (R × T)\n= 360 × 100 ÷ 8 = ₹4500",
    "exam": "GD Con - 7 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 945,
    "question": "A farmer borrowed ₹10,500 from a village cooperative at 7% simple interest per annum. After 2 years, he repaid the amount along with a processing fee of ₹525. Find the total amount he paid back.",
    "options": [
      "₹12,495",
      "₹11,970",
      "₹12,475",
      "₹12,500"
    ],
    "correct": 0,
    "answer": "₹12,495",
    "solution": "SI = 10500 × 7 × 2 ÷ 100 = ₹1470\nTotal = 10500 + 1470 + 525 = ₹12495",
    "exam": "MTS - 10 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 946,
    "question": "A music teacher borrowed ₹8,200 from a friend at 6.5% simple interest per annum. After 3 years, he repaid the amount along with a small donation of ₹280 to his friend's charity. Find the total amount he paid.",
    "options": [
      "₹10,079",
      "₹10,179",
      "₹10,189",
      "₹10,000"
    ],
    "correct": 0,
    "answer": "₹10,079",
    "solution": "SI = 8200 × 6.5 × 3 ÷ 100 = ₹1599\nTotal = 8200 + 1599 + 280 = ₹10079",
    "exam": "MTS - 12 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 947,
    "question": "A certain sum becomes Rs. 5,000 in 2 years and Rs. 6,500 in 5 years under simple interest. Find the principal sum and the annual rate of interest.",
    "options": [
      "Principal = 4,000, Rate = 10.5%",
      "Principal = 4,000, Rate = 12.5%",
      "Principal = 4,200, Rate = 11.5%",
      "Principal = 3,800, Rate = 12.0%"
    ],
    "correct": 1,
    "answer": "Principal = 4,000, Rate = 12.5%",
    "solution": "SI for 3 years = 6500 − 5000 = 1500, so 500 per year\nPrincipal = 5000 − 2 × 500 = 4000\nRate = 500/4000 × 100 = 12.5%",
    "exam": "MTS - 5 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 948,
    "question": "A total sum is divided into three parts in the ratio 1:4:5. These parts are invested for 3 years at 4% p.a., 5% p.a., and 6% p.a. simple interest respectively. If the total simple interest earned from all three investments after 3 years is Rs. 4,860, find the total sum invested.",
    "options": [
      "Rs. 25,000",
      "Rs. 28,000",
      "Rs. 30,000",
      "Rs. 35,000"
    ],
    "correct": 2,
    "answer": "Rs. 30,000",
    "solution": "Parts: x, 4x, 5x\nSI = x(0.12) + 4x(0.15) + 5x(0.18) = 0.12x + 0.6x + 0.9x = 1.62x\n1.62x = 4860, so x = 3000\nTotal = 10x = Rs. 30,000",
    "exam": "MTS - 5 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 949,
    "question": "A lender lends Rs. 15,000 at 6% per annum simple interest for t years and then lends an additional Rs. 5,000 at 10% per annum simple interest for the same period t. If the total simple interest at the end of t years is Rs. 5,600, find t (in years).",
    "options": [
      "3 years",
      "4 years",
      "5 years",
      "6 years"
    ],
    "correct": 1,
    "answer": "4 years",
    "solution": "Interest per year: 15000 × 6% = 900 and 5000 × 10% = 500\nTotal per year = 1400\nt = 5600 ÷ 1400 = 4 years",
    "exam": "MTS - 5 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 950,
    "question": "A man borrowed Rs. 20,000 at 8% per annum simple interest. After 4 years, he repaid the borrowed money along with the interest by giving a laptop worth Rs. 15,000 and the remaining in cash. Find the amount of cash he paid.",
    "options": [
      "Rs. 10,400",
      "Rs. 11,400",
      "Rs. 12,400",
      "Rs. 13,400"
    ],
    "correct": 1,
    "answer": "Rs. 11,400",
    "solution": "SI = 20000 × 8 × 4 ÷ 100 = 6400\nAmount due = 20000 + 6400 = 26400\nCash = 26400 − 15000 = Rs. 11,400",
    "exam": "MTS - 5 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  }
];

export const easyMcqQuestions = [];

export const mcqQuestions = [];
