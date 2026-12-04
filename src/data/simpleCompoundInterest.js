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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Hard"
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
    "difficulty": "Hard"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Hard"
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
    "difficulty": "Hard"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Hard"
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
    "difficulty": "Medium"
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
    "difficulty": "Hard"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Hard"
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
    "difficulty": "Easy"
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
    "difficulty": "Easy"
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
    "difficulty": "Hard"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Hard"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
  }
];

export const easyMcqQuestions = [];

export const mcqQuestions = [];
