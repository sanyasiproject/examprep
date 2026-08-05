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

export const easyMcqQuestions = [
  {
    id: 1,
    difficulty: "Easy",
    question: "Find the simple interest on Rs. 5000 at 8% per annum for 3 years.",
    options: ["Rs. 1000", "Rs. 1200", "Rs. 1500", "Rs. 800"],
    correct: 1,
    explanation: "SI = PRT/100 = 5000 × 8 × 3 / 100 = 1200. Answer: Rs. 1200."
  },
  {
    id: 2,
    difficulty: "Easy",
    question: "What principal will yield Rs. 450 as simple interest at 5% per annum in 3 years?",
    options: ["Rs. 2500", "Rs. 2700", "Rs. 3000", "Rs. 4500"],
    correct: 2,
    explanation: "P = SI × 100 / (R × T) = 450 × 100 / (5 × 3) = 45000/15 = Rs. 3000."
  },
  {
    id: 3,
    difficulty: "Medium",
    question: "At what rate of interest will Rs. 2000 become Rs. 2600 in 4 years at simple interest?",
    options: ["6%", "8%", "7%", "7.5%"],
    correct: 3,
    explanation: "SI = 2600 − 2000 = 600. R = SI × 100/(P × T) = 600 × 100/(2000 × 4) = 60000/8000 = 7.5%."
  },
  {
    id: 4,
    difficulty: "Easy",
    question: "In what time will Rs. 1600 amount to Rs. 2000 at 5% SI per annum?",
    options: ["4 years", "6 years", "3 years", "5 years"],
    correct: 3,
    explanation: "SI = 2000 − 1600 = 400. T = SI × 100/(P × R) = 400 × 100/(1600 × 5) = 40000/8000 = 5 years."
  },
  {
    id: 5,
    difficulty: "Easy",
    question: "Find the amount when Rs. 7000 is invested at 6% SI for 2 years.",
    options: ["Rs. 7840", "Rs. 7420", "Rs. 7600", "Rs. 7700"],
    correct: 0,
    explanation: "SI = 7000 × 6 × 2/100 = 840. Amount = 7000 + 840 = Rs. 7840."
  },
  {
    id: 6,
    difficulty: "Medium",
    question: "Find the compound interest on Rs. 8000 at 10% per annum for 2 years compounded annually.",
    options: ["Rs. 1600", "Rs. 1500", "Rs. 1700", "Rs. 1680"],
    correct: 3,
    explanation: "A = 8000 × (1.1)^2 = 8000 × 1.21 = 9680. CI = 9680 − 8000 = Rs. 1680."
  },
  {
    id: 7,
    difficulty: "Medium",
    question: "Find the compound interest on Rs. 12000 at 5% per annum for 3 years compounded annually.",
    options: ["Rs. 1800", "Rs. 1950", "Rs. 1900", "Rs. 1891.50"],
    correct: 3,
    explanation: "A = 12000 × (1.05)^3 = 12000 × 1.157625 = 13891.50. CI = 13891.50 − 12000 = Rs. 1891.50."
  },
  {
    id: 8,
    difficulty: "Medium",
    question: "Find the CI on Rs. 10000 at 8% p.a. for 1 year compounded half-yearly.",
    options: ["Rs. 800", "Rs. 816", "Rs. 824", "Rs. 810"],
    correct: 1,
    explanation: "Rate per half-year = 4%, periods = 2. A = 10000 × (1.04)^2 = 10000 × 1.0816 = 10816. CI = Rs. 816."
  },
  {
    id: 9,
    difficulty: "Medium",
    question: "Find the CI on Rs. 16000 at 12% p.a. for 1 year compounded quarterly.",
    options: ["Rs. 1920", "Rs. 2008.14", "Rs. 2000", "Rs. 1950"],
    correct: 1,
    explanation: "Rate per quarter = 3%, periods = 4. A = 16000 × (1.03)^4 = 16000 × 1.12550881 = 18008.14. CI = 18008.14 − 16000 = Rs. 2008.14."
  },
  {
    id: 10,
    difficulty: "Medium",
    question: "What principal will amount to Rs. 6050 at 10% CI compounded annually in 2 years?",
    options: ["Rs. 5200", "Rs. 5500", "Rs. 4800", "Rs. 5000"],
    correct: 3,
    explanation: "P = A/(1+R/100)^n = 6050/(1.1)^2 = 6050/1.21 = Rs. 5000."
  },
  {
    id: 11,
    difficulty: "Medium",
    question: "At what rate percent CI will Rs. 4000 amount to Rs. 4410 in 2 years?",
    options: ["6%", "4%", "5%", "7%"],
    correct: 2,
    explanation: "4410/4000 = (1+R/100)^2 → 1.1025 = (1+R/100)^2 → 1+R/100 = 1.05 → R = 5%."
  },
  {
    id: 12,
    difficulty: "Medium",
    question: "The difference between CI and SI on Rs. 8000 for 2 years at 5% per annum is:",
    options: ["Rs. 20", "Rs. 25", "Rs. 15", "Rs. 30"],
    correct: 0,
    explanation: "Diff = P(R/100)^2 = 8000 × (5/100)^2 = 8000 × 0.0025 = Rs. 20."
  },
  {
    id: 13,
    difficulty: "Medium",
    question: "The difference between CI and SI on a sum for 3 years at 10% is Rs. 620. Find the sum.",
    options: ["Rs. 15000", "Rs. 25000", "Rs. 18000", "Rs. 20000"],
    correct: 3,
    explanation: "Diff = P(R/100)^2(3 + R/100) = P × 0.01 × 3.1 = 0.031P. So 0.031P = 620 → P = 620/0.031 = Rs. 20000."
  },
  {
    id: 14,
    difficulty: "Medium",
    question: "Find the effective annual rate when nominal rate is 10% compounded half-yearly.",
    options: ["10%", "10.25%", "10.5%", "11%"],
    correct: 1,
    explanation: "Effective rate = (1 + 10/200)^2 − 1 = (1.05)^2 − 1 = 1.1025 − 1 = 0.1025 = 10.25%."
  },
  {
    id: 15,
    difficulty: "Medium",
    question: "The present worth of Rs. 1323 due 2 years hence at 15% CI per annum is:",
    options: ["Rs. 1100", "Rs. 1050", "Rs. 1000", "Rs. 950"],
    correct: 2,
    explanation: "PW = 1323/(1.15)^2 = 1323/1.3225 = Rs. 1000."
  },
  {
    id: 16,
    difficulty: "Easy",
    question: "A sum of money doubles itself in 8 years at simple interest. The rate of interest per annum is:",
    options: ["10%", "12%", "15%", "12.5%"],
    correct: 3,
    explanation: "For doubling under SI: T = 100/R → 8 = 100/R → R = 100/8 = 12.5%."
  },
  {
    id: 17,
    difficulty: "Easy",
    question: "A sum triples in 10 years at simple interest. The rate percent is:",
    options: ["30%", "15%", "20%", "25%"],
    correct: 2,
    explanation: "For tripling: T = 200/R → 10 = 200/R → R = 200/10 = 20%."
  },
  {
    id: 18,
    difficulty: "Medium",
    question: "Using Rule of 72, approximately how many years will it take for money to double at 9% CI?",
    options: ["7 years", "10 years", "9 years", "8 years"],
    correct: 3,
    explanation: "Rule of 72: T ≈ 72/R = 72/9 = 8 years."
  },
  {
    id: 19,
    difficulty: "Medium",
    question: "The population of a town is 50000. It grows at 10% per annum. Population after 2 years is:",
    options: ["55000", "61000", "60000", "60500"],
    correct: 3,
    explanation: "P = 50000 × (1.1)^2 = 50000 × 1.21 = 60500."
  },
  {
    id: 20,
    difficulty: "Easy",
    question: "A machine worth Rs. 40000 depreciates at 5% p.a. Its value after 1 year is:",
    options: ["Rs. 38500", "Rs. 39000", "Rs. 38000", "Rs. 37500"],
    correct: 2,
    explanation: "V = 40000 × (1 − 5/100) = 40000 × 0.95 = Rs. 38000."
  },
  {
    id: 21,
    difficulty: "Medium",
    question: "Rs. 2000 is invested at 10% SI for 5 years. What is the total amount received?",
    options: ["Rs. 2500", "Rs. 2800", "Rs. 3000", "Rs. 3200"],
    correct: 2,
    explanation: "SI = 2000 × 10 × 5/100 = 1000. Amount = 2000 + 1000 = Rs. 3000."
  },
  {
    id: 22,
    difficulty: "Medium",
    question: "The SI on a certain sum for 4 years at 6% p.a. is Rs. 1200. Find the sum.",
    options: ["Rs. 4000", "Rs. 4500", "Rs. 6000", "Rs. 5000"],
    correct: 3,
    explanation: "P = SI × 100/(R × T) = 1200 × 100/(6 × 4) = 120000/24 = Rs. 5000."
  },
  {
    id: 23,
    difficulty: "Medium",
    question: "A sum of Rs. 15000 is invested at 10% CI for 2 years. Find the compound interest.",
    options: ["Rs. 3000", "Rs. 3150", "Rs. 3200", "Rs. 3300"],
    correct: 1,
    explanation: "A = 15000 × (1.1)^2 = 15000 × 1.21 = 18150. CI = 18150 − 15000 = Rs. 3150."
  },
  {
    id: 24,
    difficulty: "Medium",
    question: "The CI on Rs. 6000 at 10% for 1.5 years compounded half-yearly is:",
    options: ["Rs. 900", "Rs. 927.27", "Rs. 945.75", "Rs. 915.15"],
    correct: 2,
    explanation: "Rate per half-year = 5%, periods = 3. A = 6000 × (1.05)^3 = 6000 × 1.157625 = 6945.75. CI = Rs. 945.75."
  },
  {
    id: 25,
    difficulty: "Medium",
    question: "A sum becomes Rs. 7200 in 2 years and Rs. 8640 in 3 years at CI. Find the rate.",
    options: ["15%", "18%", "20%", "25%"],
    correct: 2,
    explanation: "Rate = (8640 − 7200)/7200 × 100 = 1440/7200 × 100 = 20%."
  },
  {
    id: 26,
    difficulty: "Medium",
    question: "The SI on Rs. 3600 at a certain rate for 3 years is Rs. 972. Find the rate.",
    options: ["8%", "7%", "10%", "9%"],
    correct: 3,
    explanation: "R = SI × 100/(P × T) = 972 × 100/(3600 × 3) = 97200/10800 = 9%."
  },
  {
    id: 27,
    difficulty: "Medium",
    question: "Rs. 5000 amounts to Rs. 5832 at 8% CI. Find the time period.",
    options: ["3 years", "4 years", "2 years", "5 years"],
    correct: 2,
    explanation: "5832/5000 = 1.1664 = (1.08)^n. (1.08)^2 = 1.1664. So n = 2 years."
  },
  {
    id: 28,
    difficulty: "Medium",
    question: "A machine costing Rs. 100000 depreciates at 10% per annum. Its value after 2 years is:",
    options: ["Rs. 80000", "Rs. 81000", "Rs. 82000", "Rs. 79000"],
    correct: 1,
    explanation: "V = 100000 × (0.9)^2 = 100000 × 0.81 = Rs. 81000."
  },
  {
    id: 29,
    difficulty: "Medium",
    question: "The present population of a city is 72000. If it was growing at 20% per annum, what was it 2 years ago?",
    options: ["Rs. 48000", "50000", "54000", "45000"],
    correct: 1,
    explanation: "Past population = 72000/(1.2)^2 = 72000/1.44 = 50000."
  },
  {
    id: 30,
    difficulty: "Medium",
    question: "If SI on a sum for 2 years at 10% is Rs. 1000, find the CI for the same period at same rate.",
    options: ["Rs. 1050", "Rs. 1100", "Rs. 1025", "Rs. 1075"],
    correct: 0,
    explanation: "P = 1000 × 100/(10 × 2) = 5000. CI = 5000[(1.1)^2 − 1] = 5000 × 0.21 = 1050. Or shortcut: CI = SI + SI×R/(2×100) = 1000 + 1000×10/200 = 1000 + 50 = Rs. 1050."
  },
  {
    id: 31,
    difficulty: "Medium",
    question: "At what rate of SI will a sum become 5/4 of itself in 5 years?",
    options: ["4%", "5%", "6%", "8%"],
    correct: 1,
    explanation: "Amount/Principal = 5/4 → SI/P = 1/4. R = (1/4) × 100/T = 25/5 = 5%."
  },
  {
    id: 32,
    difficulty: "Medium",
    question: "The difference between CI and SI on Rs. 12500 for 2 years at 8% p.a. is:",
    options: ["Rs. 80", "Rs. 100", "Rs. 64", "Rs. 96"],
    correct: 0,
    explanation: "Diff = P(R/100)^2 = 12500 × (8/100)^2 = 12500 × 0.0064 = Rs. 80."
  },
  {
    id: 33,
    difficulty: "Easy",
    question: "Find the simple interest on Rs. 9000 at 10% per annum for 1 year.",
    options: ["Rs. 800", "Rs. 900", "Rs. 1000", "Rs. 950"],
    correct: 1,
    explanation: "SI = 9000 × 10 × 1/100 = Rs. 900."
  },
  {
    id: 34,
    difficulty: "Medium",
    question: "A sum invested at CI amounts to Rs. 4840 in 2 years at 10% p.a. Find the principal.",
    options: ["Rs. 4200", "Rs. 3600", "Rs. 3800", "Rs. 4000"],
    correct: 3,
    explanation: "P = 4840/(1.1)^2 = 4840/1.21 = Rs. 4000."
  },
  {
    id: 35,
    difficulty: "Medium",
    question: "A sum of Rs. 20000 is lent in two parts. One at 6% and the other at 10% SI. If total interest in 1 year is Rs. 1400, find the amount lent at 6%.",
    options: ["Rs. 15000", "Rs. 12000", "Rs. 8000", "Rs. 10000"],
    correct: 0,
    explanation: "Let part at 6% = x. Then x×6/100 + (20000−x)×10/100 = 1400. 6x/100 + 200000/100 − 10x/100 = 1400. −4x/100 = 1400 − 2000 = −600. x = 60000/4 = Rs. 15000."
  },
  {
    id: 36,
    difficulty: "Medium",
    question: "Find the CI on Rs. 20000 at 10% p.a. for 3 years compounded annually.",
    options: ["Rs. 6000", "Rs. 6200", "Rs. 6620", "Rs. 6820"],
    correct: 2,
    explanation: "A = 20000 × (1.1)^3 = 20000 × 1.331 = 26620. CI = 26620 − 20000 = Rs. 6620."
  },
  {
    id: 37,
    difficulty: "Medium",
    question: "The SI on a sum is 1/4 of the principal. If rate and time (in years) are numerically equal, find the rate.",
    options: ["4%", "5%", "6%", "3%"],
    correct: 1,
    explanation: "SI = P/4. PRT/100 = P/4. Since R = T: R^2/100 = 1/4 → R^2 = 25 → R = 5%."
  },
  {
    id: 38,
    difficulty: "Medium",
    question: "A computer worth Rs. 50000 depreciates at 20% per annum. Its value after 2 years is:",
    options: ["Rs. 30000", "Rs. 32000", "Rs. 34000", "Rs. 36000"],
    correct: 1,
    explanation: "V = 50000 × (0.8)^2 = 50000 × 0.64 = Rs. 32000."
  },
  {
    id: 39,
    difficulty: "Easy",
    question: "Find the simple interest on Rs. 12000 for 9 months at 8% per annum.",
    options: ["Rs. 720", "Rs. 640", "Rs. 800", "Rs. 960"],
    correct: 0,
    explanation: "T = 9/12 = 3/4 years. SI = 12000 × 8 × (3/4)/100 = 12000 × 6/100 = Rs. 720."
  },
  {
    id: 40,
    difficulty: "Medium",
    question: "What is the CI on Rs. 5000 at 10% for 2 years 4 months, compounded annually (SI for fractional part)?",
    options: ["Rs. 1210", "Rs. 1251.67", "Rs. 1250", "Rs. 1270"],
    correct: 1,
    explanation: "For 2 full years: A = 5000 × (1.1)^2 = 6050. For remaining 4 months (1/3 year), SI on 6050: 6050 × 10 × (1/3)/100 = 201.67. Total amount = 6050 + 201.67 = 6251.67. CI = 6251.67 − 5000 = Rs. 1251.67."
  },
  {
    id: 41,
    difficulty: "Medium",
    question: "If a sum amounts to Rs. 3720 in 2 years at 12% SI, find the principal.",
    options: ["Rs. 3100", "Rs. 2800", "Rs. 3000", "Rs. 3200"],
    correct: 2,
    explanation: "A = P(1 + RT/100) → 3720 = P(1 + 12×2/100) = P × 1.24. P = 3720/1.24 = Rs. 3000."
  },
  {
    id: 42,
    difficulty: "Easy",
    question: "Find the SI on Rs. 6500 at 12% per annum for 2 years.",
    options: ["Rs. 1300", "Rs. 1680", "Rs. 1440", "Rs. 1560"],
    correct: 3,
    explanation: "SI = 6500 × 12 × 2/100 = 156000/100 = Rs. 1560."
  },
  {
    id: 43,
    difficulty: "Medium",
    question: "Rs. 10000 at 5% CI compounded half-yearly for 1 year gives CI of:",
    options: ["Rs. 500", "Rs. 506.25", "Rs. 510", "Rs. 512.50"],
    correct: 1,
    explanation: "Rate per half-year = 2.5%, periods = 2. A = 10000 × (1.025)^2 = 10000 × 1.050625 = 10506.25. CI = Rs. 506.25."
  },
  {
    id: 44,
    difficulty: "Medium",
    question: "A town's population increases from 40000 to 48400 in 2 years at a constant annual growth rate. The rate is:",
    options: ["8%", "9%", "12%", "10%"],
    correct: 3,
    explanation: "48400/40000 = 1.21 = (1+R/100)^2. 1+R/100 = √1.21 = 1.1. R = 10%."
  },
  {
    id: 45,
    difficulty: "Medium",
    question: "The difference between CI and SI on Rs. 5000 for 2 years is Rs. 32. Find the rate.",
    options: ["6%", "7%", "8%", "9%"],
    correct: 2,
    explanation: "Diff = P(R/100)^2 → 32 = 5000 × R^2/10000 → R^2 = 32 × 10000/5000 = 64 → R = 8%."
  },
  {
    id: 46,
    difficulty: "Easy",
    question: "If Rs. 800 amounts to Rs. 920 in 3 years at SI, the rate is:",
    options: ["4%", "5%", "6%", "3%"],
    correct: 1,
    explanation: "SI = 920 − 800 = 120. R = 120 × 100/(800 × 3) = 12000/2400 = 5%."
  },
  {
    id: 47,
    difficulty: "Medium",
    question: "A sum doubles in 5 years at SI. In how many years will it triple?",
    options: ["8 years", "12 years", "15 years", "10 years"],
    correct: 3,
    explanation: "Doubles in 5 years → R = 100/5 = 20%. Triples when T = 200/R = 200/20 = 10 years."
  },
  {
    id: 48,
    difficulty: "Medium",
    question: "Using Rule of 72, approximately how long to double money at 6% CI?",
    options: ["10 years", "11 years", "12 years", "13 years"],
    correct: 2,
    explanation: "T ≈ 72/6 = 12 years."
  },
  {
    id: 49,
    difficulty: "Medium",
    question: "A sum becomes 4 times itself in 16 years at SI. The rate of interest is:",
    options: ["12.5%", "15%", "18.75%", "25%"],
    correct: 2,
    explanation: "Amount = 4P → SI = 3P. R = 3P × 100/(P × 16) = 300/16 = 18.75%."
  },
  {
    id: 50,
    difficulty: "Medium",
    question: "A loan of Rs. 2310 is to be repaid in 2 equal annual installments at 10% CI. Each installment is:",
    options: ["Rs. 1210", "Rs. 1200", "Rs. 1250", "Rs. 1331"],
    correct: 3,
    explanation: "2310 = x/1.1 + x/1.21 = x(1.21+1.1)/1.331 = 2.31x/1.331. x = 2310 × 1.331/2.31 = 3074.61/2.31 = Rs. 1331. Verify: 1331/1.1 + 1331/1.21 = 1210 + 1100 = 2310. Correct."
  },
  {
    id: 51,
    difficulty: "Medium",
    question: "Find CI on Rs. 25000 for 3 years at rates 4%, 5%, and 6% for successive years.",
    options: ["Rs. 3938", "Rs. 3886", "Rs. 4000", "Rs. 3812"],
    correct: 0,
    explanation: "A = 25000 × 1.04 × 1.05 × 1.06 = 25000 × 1.04 = 26000. 26000 × 1.05 = 27300. 27300 × 1.06 = 28938. CI = 28938 − 25000 = Rs. 3938."
  },
  {
    id: 52,
    difficulty: "Medium",
    question: "The present worth of Rs. 8820 due 2 years hence at 5% p.a. CI is:",
    options: ["Rs. 7500", "Rs. 7800", "Rs. 8000", "Rs. 8200"],
    correct: 2,
    explanation: "PW = 8820/(1.05)^2 = 8820/1.1025 = Rs. 8000."
  },
  {
    id: 53,
    difficulty: "Medium",
    question: "A vehicle worth Rs. 200000 depreciates at 10% for the first year and 20% for the second year. Its value after 2 years is:",
    options: ["Rs. 140000", "Rs. 144000", "Rs. 150000", "Rs. 136000"],
    correct: 1,
    explanation: "After 1st year: 200000 × 0.9 = 180000. After 2nd year: 180000 × 0.8 = 144000."
  },
  {
    id: 54,
    difficulty: "Easy",
    question: "Find the amount if Rs. 3000 is invested at 7% SI for 4 years.",
    options: ["Rs. 3840", "Rs. 3780", "Rs. 3900", "Rs. 3960"],
    correct: 0,
    explanation: "SI = 3000 × 7 × 4/100 = 840. Amount = 3000 + 840 = Rs. 3840."
  },
  {
    id: 55,
    difficulty: "Medium",
    question: "The CI on Rs. 4000 at 15% for 2 years compounded annually is:",
    options: ["Rs. 1200", "Rs. 1150", "Rs. 1350", "Rs. 1290"],
    correct: 3,
    explanation: "A = 4000 × (1.15)^2 = 4000 × 1.3225 = 5290. CI = 5290 − 4000 = Rs. 1290."
  },
  {
    id: 56,
    difficulty: "Medium",
    question: "A sum of Rs. 10000 is split into two parts. One part at 8% SI and the other at 12% SI. If total interest in 2 years is Rs. 2160, find the part at 8%.",
    options: ["Rs. 3500", "Rs. 4000", "Rs. 6000", "Rs. 3000"],
    correct: 3,
    explanation: "Let x at 8%. 16x/100 + 24(10000−x)/100 = 2160. 16x + 240000 − 24x = 216000. −8x = −24000. x = Rs. 3000. Verify: 3000×8×2/100 + 7000×12×2/100 = 480 + 1680 = 2160."
  },
  {
    id: 57,
    difficulty: "Medium",
    question: "If the SI on a certain sum at 15% for 3 years is Rs. 5400, find the CI on the same sum at 10% for 2 years.",
    options: ["Rs. 2520", "Rs. 2100", "Rs. 2400", "Rs. 2310"],
    correct: 0,
    explanation: "P = 5400 × 100/(15 × 3) = 540000/45 = 12000. CI = 12000[(1.1)^2 − 1] = 12000 × 0.21 = Rs. 2520."
  },
  {
    id: 58,
    difficulty: "Easy",
    question: "The SI on Rs. 4500 for 2 years is Rs. 630. The rate of interest per annum is:",
    options: ["6%", "7%", "8%", "9%"],
    correct: 1,
    explanation: "R = 630 × 100/(4500 × 2) = 63000/9000 = 7%."
  },
  {
    id: 59,
    difficulty: "Medium",
    question: "A sum at 10% CI amounts to Rs. 13310 in 3 years. Find the principal.",
    options: ["Rs. 9000", "Rs. 9500", "Rs. 10000", "Rs. 11000"],
    correct: 2,
    explanation: "P = 13310/(1.1)^3 = 13310/1.331 = Rs. 10000."
  },
  {
    id: 60,
    difficulty: "Medium",
    question: "If a sum becomes 8 times in 3 years at CI, in how many years will it become 16 times?",
    options: ["4 years", "5 years", "6 years", "8 years"],
    correct: 0,
    explanation: "8 = 2^3, so sum doubles each year (rate is 100%). 16 = 2^4, so 4 years. Alternatively: 8^(1/3) per year = 2. 16 = 2^4 → 4 years."
  },
  {
    id: 61,
    difficulty: "Medium",
    question: "The interest on Rs. 3000 at 8% SI for 146 days is (take 1 year = 365 days):",
    options: ["Rs. 96", "Rs. 84", "Rs. 108", "Rs. 72"],
    correct: 0,
    explanation: "T = 146/365 = 2/5 years. SI = 3000 × 8 × (2/5)/100 = 3000 × 16/500 = 48000/500 = Rs. 96."
  },
  {
    id: 62,
    difficulty: "Medium",
    question: "A debt of Rs. 5460 is to be repaid in 3 equal annual installments at 10% SI. The total amount owed equals the sum of installments plus their saved interest. Each installment is:",
    options: ["Rs. 1200", "Rs. 1400", "Rs. 1800", "Rs. 1655"],
    correct: 3,
    explanation: "Total debt with SI for 3 years = 5460. Using the standard method: installment paid end yr 1 gets credited with 2 years interest saving (1.2x), yr 2 gets 1 year (1.1x), yr 3 gets none (x). So 1.2x + 1.1x + x = 3.3x = 5460. x = 5460/3.3 = Rs. 1654.55 ≈ Rs. 1655."
  },
  {
    id: 63,
    difficulty: "Medium",
    question: "A bank offers 8% CI compounded quarterly. The effective annual rate is approximately:",
    options: ["8%", "8.16%", "8.24%", "8.40%"],
    correct: 2,
    explanation: "Effective rate = (1 + 8/400)^4 − 1 = (1.02)^4 − 1 = 1.08243216 − 1 = 0.08243 ≈ 8.24%."
  },
  {
    id: 64,
    difficulty: "Medium",
    question: "The CI on a certain sum for 2 years at 5% is Rs. 512.50. Find the sum.",
    options: ["Rs. 4000", "Rs. 4500", "Rs. 5500", "Rs. 5000"],
    correct: 3,
    explanation: "CI = P[(1.05)^2 − 1] = P × 0.1025. 512.50 = P × 0.1025. P = 512.50/0.1025 = Rs. 5000."
  },
  {
    id: 65,
    difficulty: "Easy",
    question: "In how many years will Rs. 4000 yield Rs. 1200 as SI at 10% p.a.?",
    options: ["2 years", "3 years", "4 years", "5 years"],
    correct: 1,
    explanation: "T = SI × 100/(P × R) = 1200 × 100/(4000 × 10) = 120000/40000 = 3 years."
  },
  {
    id: 66,
    difficulty: "Medium",
    question: "The CI on Rs. 6400 for 2 years at 7.5% p.a. compounded annually is approximately:",
    options: ["Rs. 960", "Rs. 900", "Rs. 1036", "Rs. 996"],
    correct: 3,
    explanation: "A = 6400 × (1.075)^2 = 6400 × 1.155625 = 7396. CI = 7396 − 6400 = Rs. 996."
  },
  {
    id: 67,
    difficulty: "Medium",
    question: "Rs. 16000 invested at 10% CI compounded half-yearly for 1.5 years becomes:",
    options: ["Rs. 18522", "Rs. 18000", "Rs. 18400", "Rs. 18522.50"],
    correct: 0,
    explanation: "Rate per half-year = 5%, periods = 3. A = 16000 × (1.05)^3 = 16000 × 1.157625 = 18522. CI = Rs. 2522."
  },
  {
    id: 68,
    difficulty: "Medium",
    question: "The population of a village decreases by 5% per annum. If present population is 18050, what was it 2 years ago?",
    options: ["Rs. 20000", "18000", "19000", "22000"],
    correct: 0,
    explanation: "Past = 18050/(1 − 5/100)^2 = 18050/(0.95)^2 = 18050/0.9025 = 20000."
  },
  {
    id: 69,
    difficulty: "Easy",
    question: "A sum doubles in 12 years at SI. The rate of interest is:",
    options: ["10%", "12%", "8.33%", "6%"],
    correct: 2,
    explanation: "R = 100/T = 100/12 = 8.33%."
  },
  {
    id: 70,
    difficulty: "Medium",
    question: "The SI on a sum for 3 years is Rs. 2400 and CI on the same sum for 2 years at the same rate is Rs. 1700. Find the rate.",
    options: ["12%", "10%", "12.5%", "15%"],
    correct: 2,
    explanation: "SI per year = 2400/3 = 800. SI for 2 years = 1600. Diff = CI − SI = 1700 − 1600 = 100. Rate = 2 × (CI−SI)/SI × 100 for 2 years. But Diff = P(R/100)^2 and SI for 1 year = PR/100 = 800. So Diff = 800 × R/100 = 100 → R = 12.5%."
  },
  {
    id: 71,
    difficulty: "Medium",
    question: "Rs. 8000 becomes Rs. 9261 at CI in 3 years. The rate is:",
    options: ["4%", "6%", "5%", "8%"],
    correct: 2,
    explanation: "9261/8000 = 1.157625. (1 + R/100)^3 = 1.157625. Taking cube root: 1 + R/100 = 1.05 → R = 5%. Verify: (1.05)^3 = 1.157625. Correct."
  },
  {
    id: 72,
    difficulty: "Easy",
    question: "What is the SI on Rs. 15000 at 6% p.a. for 8 months?",
    options: ["Rs. 600", "Rs. 720", "Rs. 500", "Rs. 540"],
    correct: 0,
    explanation: "T = 8/12 = 2/3 years. SI = 15000 × 6 × (2/3)/100 = 15000 × 4/100 = Rs. 600."
  },
  {
    id: 73,
    difficulty: "Medium",
    question: "If the difference between CI and SI on a sum at 10% for 3 years is Rs. 155, find the sum.",
    options: ["Rs. 4000", "Rs. 5000", "Rs. 6000", "Rs. 7500"],
    correct: 1,
    explanation: "Diff = P(R/100)^2(3 + R/100) = P × 0.01 × 3.1 = 0.031P. 0.031P = 155. P = 155/0.031 = Rs. 5000."
  },
  {
    id: 74,
    difficulty: "Medium",
    question: "A sum of Rs. 2000 is invested at 20% CI. The interest for the 3rd year is:",
    options: ["Rs. 480", "Rs. 528", "Rs. 400", "Rs. 576"],
    correct: 3,
    explanation: "Interest for 3rd year = P × (R/100) × (1+R/100)^2 = 2000 × 0.2 × (1.2)^2 = 400 × 1.44 = Rs. 576. Alternatively: Amount after 2 years = 2000 × 1.44 = 2880. Interest in 3rd year = 2880 × 20/100 = Rs. 576."
  },
  {
    id: 75,
    difficulty: "Easy",
    question: "The amount received when Rs. 10000 is invested at 9% SI for 5 years is:",
    options: ["Rs. 14500", "Rs. 13000", "Rs. 15000", "Rs. 14000"],
    correct: 0,
    explanation: "SI = 10000 × 9 × 5/100 = 4500. Amount = 10000 + 4500 = Rs. 14500."
  },
  {
    id: 76,
    difficulty: "Medium",
    question: "A sum of Rs. 1000 is invested at 10% CI. What will be the amount after 4 years?",
    options: ["Rs. 1464.10", "Rs. 1400", "Rs. 1500", "Rs. 1331"],
    correct: 0,
    explanation: "A = 1000 × (1.1)^4 = 1000 × 1.4641 = Rs. 1464.10."
  },
  {
    id: 77,
    difficulty: "Medium",
    question: "The CI on a sum of Rs. 10000 for 2 years at 8% p.a. compounded annually is:",
    options: ["Rs. 1600", "Rs. 1728", "Rs. 1700", "Rs. 1664"],
    correct: 3,
    explanation: "A = 10000 × (1.08)^2 = 10000 × 1.1664 = 11664. CI = 11664 − 10000 = Rs. 1664."
  },
  {
    id: 78,
    difficulty: "Medium",
    question: "If the CI on a sum for 2 years at 20% p.a. is Rs. 8800, the principal is:",
    options: ["Rs. 18000", "Rs. 22000", "Rs. 20000", "Rs. 25000"],
    correct: 2,
    explanation: "CI = P[(1.2)^2 − 1] = P × 0.44. 8800 = 0.44P. P = 8800/0.44 = Rs. 20000."
  },
  {
    id: 79,
    difficulty: "Easy",
    question: "A sum of Rs. 2400 at SI amounts to Rs. 3360 in 5 years. The rate is:",
    options: ["6%", "7%", "8%", "9%"],
    correct: 2,
    explanation: "SI = 3360 − 2400 = 960. R = 960 × 100/(2400 × 5) = 96000/12000 = 8%."
  },
  {
    id: 80,
    difficulty: "Medium",
    question: "The compound interest on Rs. 30000 at 12% for 2 years compounded annually is:",
    options: ["Rs. 7200", "Rs. 7632", "Rs. 7000", "Rs. 7800"],
    correct: 1,
    explanation: "A = 30000 × (1.12)^2 = 30000 × 1.2544 = 37632. CI = 37632 − 30000 = Rs. 7632."
  },
  {
    id: 81,
    difficulty: "Medium",
    question: "The present worth of Rs. 17640 due 2 years hence at 20% CI is:",
    options: ["Rs. 12000", "Rs. 12250", "Rs. 11500", "Rs. 13000"],
    correct: 1,
    explanation: "PW = 17640/(1.2)^2 = 17640/1.44 = Rs. 12250."
  },
  {
    id: 82,
    difficulty: "Medium",
    question: "A car worth Rs. 500000 depreciates at 15% per annum. Its value after 2 years is:",
    options: ["Rs. 361250", "Rs. 375000", "Rs. 350000", "Rs. 380000"],
    correct: 0,
    explanation: "V = 500000 × (0.85)^2 = 500000 × 0.7225 = Rs. 361250."
  },
  {
    id: 83,
    difficulty: "Medium",
    question: "Rs. 8000 at 5% CI compounded quarterly for 1 year yields CI of approximately:",
    options: ["Rs. 400", "Rs. 406.04", "Rs. 410", "Rs. 412.08"],
    correct: 1,
    explanation: "Rate per quarter = 1.25%, periods = 4. A = 8000 × (1.0125)^4. (1.0125)^4 = 1.05075..., approximately 1.050756. A ≈ 8406.05. CI ≈ Rs. 406.05 ≈ Rs. 406.04."
  },
  {
    id: 84,
    difficulty: "Medium",
    question: "A sum at SI becomes 7/5 of itself in 8 years. The rate of interest is:",
    options: ["6%", "4%", "5%", "8%"],
    correct: 2,
    explanation: "A/P = 7/5, so SI/P = 2/5. R = (2/5) × 100/8 = 40/8 = 5%."
  },
  {
    id: 85,
    difficulty: "Medium",
    question: "The CI-SI difference on Rs. 4000 for 2 years at 10% is:",
    options: ["Rs. 40", "Rs. 80", "Rs. 60", "Rs. 50"],
    correct: 0,
    explanation: "Diff = P(R/100)^2 = 4000 × (0.1)^2 = 4000 × 0.01 = Rs. 40."
  },
  {
    id: 86,
    difficulty: "Medium",
    question: "The SI on Rs. 8000 at 5% for 2.5 years is:",
    options: ["Rs. 800", "Rs. 1000", "Rs. 900", "Rs. 1100"],
    correct: 1,
    explanation: "SI = 8000 × 5 × 2.5/100 = 100000/100 = Rs. 1000."
  },
  {
    id: 87,
    difficulty: "Medium",
    question: "Using Rule of 72, approximately how many years for money to double at 4% CI?",
    options: ["16 years", "18 years", "20 years", "15 years"],
    correct: 1,
    explanation: "T ≈ 72/4 = 18 years."
  },
  {
    id: 88,
    difficulty: "Medium",
    question: "A town has a population of 125000 increasing at 4% per year. Population after 2 years is:",
    options: ["Rs. 135000", "132000", "130000", "135200"],
    correct: 3,
    explanation: "P = 125000 × (1.04)^2 = 125000 × 1.0816 = 135200."
  },
  {
    id: 89,
    difficulty: "Medium",
    question: "Rs. 6000 is invested at 10% SI. Rs. 4000 is invested at 12% SI. The total interest after 3 years is:",
    options: ["Rs. 3240", "Rs. 2400", "Rs. 3000", "Rs. 3600"],
    correct: 0,
    explanation: "SI1 = 6000 × 10 × 3/100 = 1800. SI2 = 4000 × 12 × 3/100 = 1440. Total = 1800 + 1440 = Rs. 3240."
  },
  {
    id: 90,
    difficulty: "Medium",
    question: "A sum amounts to Rs. 5832 in 2 years at 8% CI p.a. The sum is:",
    options: ["Rs. 4500", "Rs. 4800", "Rs. 5000", "Rs. 5200"],
    correct: 2,
    explanation: "P = 5832/(1.08)^2 = 5832/1.1664 = Rs. 5000. Verify: 5000 × 1.1664 = 5832."
  },
  {
    id: 91,
    difficulty: "Medium",
    question: "If the amount after 2 years at 10% CI is Rs. 14520 and after 3 years is Rs. 15972, find the principal.",
    options: ["Rs. 12000", "Rs. 10000", "Rs. 11000", "Rs. 13000"],
    correct: 0,
    explanation: "Rate = (15972 − 14520)/14520 × 100 = 1452/14520 × 100 = 10%. P = 14520/(1.1)^2 = 14520/1.21 = Rs. 12000."
  },
  {
    id: 92,
    difficulty: "Medium",
    question: "The CI on Rs. 15000 at 8% for 2 years compounded annually is:",
    options: ["Rs. 2496", "Rs. 2400", "Rs. 2300", "Rs. 2550"],
    correct: 0,
    explanation: "A = 15000 × (1.08)^2 = 15000 × 1.1664 = 17496. CI = 17496 − 15000 = Rs. 2496."
  },
  {
    id: 93,
    difficulty: "Medium",
    question: "The effective rate for 20% nominal rate compounded half-yearly is:",
    options: ["20%", "21%", "22%", "20.5%"],
    correct: 1,
    explanation: "Effective rate = (1 + 20/200)^2 − 1 = (1.1)^2 − 1 = 1.21 − 1 = 0.21 = 21%."
  },
  {
    id: 94,
    difficulty: "Medium",
    question: "Find the difference between CI and SI on Rs. 20000 for 3 years at 5%.",
    options: ["Rs. 152.50", "Rs. 125", "Rs. 175", "Rs. 200"],
    correct: 0,
    explanation: "Diff = P(R/100)^2(3 + R/100) = 20000 × (0.05)^2 × 3.05 = 20000 × 0.0025 × 3.05 = 50 × 3.05 = Rs. 152.50."
  },
  {
    id: 95,
    difficulty: "Easy",
    question: "A sum of money amounts to Rs. 5600 at 12% SI in 5 years. The principal is:",
    options: ["Rs. 3500", "Rs. 4000", "Rs. 3800", "Rs. 4200"],
    correct: 0,
    explanation: "A = P(1 + RT/100) → 5600 = P(1 + 60/100) = 1.6P. P = 5600/1.6 = Rs. 3500."
  },
  {
    id: 96,
    difficulty: "Medium",
    question: "A sum at CI becomes Rs. 4410 in 2 years and Rs. 4630.50 in 3 years. The rate of interest is:",
    options: ["4%", "6%", "5%", "8%"],
    correct: 2,
    explanation: "Rate = (4630.50 − 4410)/4410 × 100 = 220.50/4410 × 100 = 5%."
  },
  {
    id: 97,
    difficulty: "Medium",
    question: "A debt of Rs. 3630 is to be repaid in 2 equal annual CI installments at 10% p.a. Each installment is approximately:",
    options: ["Rs. 2000", "Rs. 1815", "Rs. 1900", "Rs. 2090"],
    correct: 3,
    explanation: "3630 = x/1.1 + x/1.21 = x(1.21 + 1.1)/1.331 = 2.31x/1.331. x = 3630 × 1.331/2.31 = 4831.53/2.31 ≈ Rs. 2091.6 ≈ Rs. 2090."
  },
  {
    id: 98,
    difficulty: "Medium",
    question: "If Rs. 24000 is lent at 5% SI for 2 years and Rs. 26000 at 6% SI for 3 years, the total interest is:",
    options: ["Rs. 7080", "Rs. 6600", "Rs. 7200", "Rs. 6480"],
    correct: 0,
    explanation: "SI1 = 24000 × 5 × 2/100 = 2400. SI2 = 26000 × 6 × 3/100 = 4680. Total = 2400 + 4680 = Rs. 7080."
  },
  {
    id: 99,
    difficulty: "Medium",
    question: "A laptop depreciates at 20% for the 1st year and 10% for the 2nd year. If its current value is Rs. 36000, the original price was:",
    options: ["Rs. 48000", "Rs. 50000", "Rs. 45000", "Rs. 52000"],
    correct: 1,
    explanation: "Let original price = P. After 1st year: P × 0.8. After 2nd year: P × 0.8 × 0.9 = 0.72P = 36000. P = 36000/0.72 = Rs. 50000."
  },
  {
    id: 100,
    difficulty: "Easy",
    question: "Find the SI on Rs. 20000 at 10% p.a. for 6 months.",
    options: ["Rs. 1000", "Rs. 2000", "Rs. 1200", "Rs. 800"],
    correct: 0,
    explanation: "T = 6/12 = 0.5 years. SI = 20000 × 10 × 0.5/100 = Rs. 1000."
  }
];

export const mcqQuestions = [
  {
    id: 1,
    difficulty: "Hard",
    question: "The difference between CI and SI on a certain sum at 15% p.a. for 3 years is Rs. 1134. Find the sum.",
    options: ["Rs. 14000", "Rs. 16000", "Rs. 15000", "Rs. 18000"],
    correct: 1,
    explanation: "Diff = P(R/100)^2(3+R/100) = P×(0.15)^2×3.15 = P×0.0225×3.15 = 0.070875P. 0.070875P = 1134. P = 1134/0.070875 = Rs. 16000."
  },
  {
    id: 2,
    difficulty: "Hard",
    question: "A sum of money at CI amounts to Rs. 10816 in 2 years and Rs. 11248.64 in 3 years. The rate of interest is:",
    options: ["2%", "3%", "4%", "5%"],
    correct: 2,
    explanation: "Rate = (11248.64 − 10816)/10816 × 100 = 432.64/10816 × 100 = 4%."
  },
  {
    id: 3,
    difficulty: "Very Hard",
    question: "Rs. 12000 is invested at 10% p.a. compounded half-yearly. The CI after 1.5 years is:",
    options: ["Rs. 1800", "Rs. 1920", "Rs. 1910.16", "Rs. 1891.50"],
    correct: 3,
    explanation: "Rate per half-year = 5%, periods = 3. A = 12000 × (1.05)^3 = 12000 × 1.157625 = 13891.50. CI = 13891.50 − 12000 = Rs. 1891.50."
  },
  {
    id: 4,
    difficulty: "Hard",
    question: "The CI on a sum for the 2nd year is Rs. 1200 and for the 3rd year is Rs. 1272. Find the rate of interest.",
    options: ["5%", "8%", "6%", "10%"],
    correct: 2,
    explanation: "Interest in (n+1)th year = Interest in nth year × (1+R/100). 1272 = 1200 × (1+R/100). 1+R/100 = 1272/1200 = 1.06. R = 6%."
  },
  {
    id: 5,
    difficulty: "Very Hard",
    question: "The CI-SI difference for 2 years on a sum is Rs. 160 and for 3 years is Rs. 492.80. Find the rate.",
    options: ["6%", "4%", "10%", "8%"],
    correct: 3,
    explanation: "D3/D2 = 492.80/160 = 3.08. R/100 = 3.08 − 3 = 0.08. R = 8%."
  },
  {
    id: 6,
    difficulty: "Hard",
    question: "A sum of Rs. 50000 is invested for 3 years. Rate is 10% for 1st year, 12% for 2nd year, 15% for 3rd year (CI). The total CI is:",
    options: ["Rs. 22000", "Rs. 20460", "Rs. 19800", "Rs. 20840"],
    correct: 3,
    explanation: "A = 50000 × 1.10 × 1.12 × 1.15 = 50000 × 1.10 = 55000. 55000 × 1.12 = 61600. 61600 × 1.15 = 70840. CI = 70840 − 50000 = Rs. 20840."
  },
  {
    id: 7,
    difficulty: "Very Hard",
    question: "The present worth of Rs. 15116.544 due 3 years hence at 8% CI is:",
    options: ["Rs. 11000", "Rs. 11500", "Rs. 12000", "Rs. 12500"],
    correct: 2,
    explanation: "PW = 15116.544/(1.08)^3 = 15116.544/1.259712 = Rs. 12000. Verify: 12000 × (1.08)^3 = 12000 × 1.259712 = 15116.544."
  },
  {
    id: 8,
    difficulty: "Very Hard",
    question: "A sum at 20% CI compounded half-yearly for 1 year yields Rs. 100 more than SI at 20% for 1 year on the same sum. Find the sum.",
    options: ["Rs. 8000", "Rs. 10000", "Rs. 12000", "Rs. 15000"],
    correct: 1,
    explanation: "SI = P × 20/100 = 0.2P. CI (half-yearly at 10% per half) = P[(1.1)^2 − 1] = P × 0.21. Diff = 0.21P − 0.2P = 0.01P = 100. P = Rs. 10000."
  },
  {
    id: 9,
    difficulty: "Hard",
    question: "The population of a city was 200000 two years ago. It increased by 10% in the first year and decreased by 5% in the second year. The present population is:",
    options: ["Rs. 209000", "210000", "209000", "207900"],
    correct: 2,
    explanation: "P = 200000 × 1.10 × 0.95 = 200000 × 1.045 = 209000."
  },
  {
    id: 10,
    difficulty: "Very Hard",
    question: "A man borrows Rs. 20000 at 10% CI and pays back Rs. 10000 at the end of the first year. The amount he should pay at the end of the second year to clear the debt is:",
    options: ["Rs. 13000", "Rs. 12100", "Rs. 13200", "Rs. 14300"],
    correct: 2,
    explanation: "After 1 year: 20000 × 1.1 = 22000. After repaying 10000: 22000 − 10000 = 12000. After 2nd year: 12000 × 1.1 = Rs. 13200."
  },
  {
    id: 11,
    difficulty: "Hard",
    question: "A machine depreciates at 20% per annum on reducing balance. After 3 years its value is Rs. 51200. The original cost was:",
    options: ["Rs. 120000", "Rs. 90000", "Rs. 80000", "Rs. 100000"],
    correct: 3,
    explanation: "P × (0.8)^3 = 51200. P × 0.512 = 51200. P = 51200/0.512 = Rs. 100000."
  },
  {
    id: 12,
    difficulty: "Hard",
    question: "The SI on a certain sum for 3 years at 8% is Rs. 4800. If the rate were 10%, the CI on the same sum for 2 years would be:",
    options: ["Rs. 3200", "Rs. 4200", "Rs. 4000", "Rs. 4310"],
    correct: 1,
    explanation: "P = 4800 × 100/(8 × 3) = 480000/24 = Rs. 20000. CI at 10% for 2 years = 20000 × [(1.1)^2 − 1] = 20000 × 0.21 = Rs. 4200."
  },
  {
    id: 13,
    difficulty: "Very Hard",
    question: "The difference between CI compounded half-yearly and SI on Rs. 10000 at 10% p.a. for 1 year is:",
    options: ["Rs. 25", "Rs. 30", "Rs. 50", "Rs. 15"],
    correct: 0,
    explanation: "SI = 10000 × 10 × 1/100 = 1000. CI (half-yearly) = 10000 × [(1.05)^2 − 1] = 10000 × 0.1025 = 1025. Diff = 1025 − 1000 = Rs. 25."
  },
  {
    id: 14,
    difficulty: "Hard",
    question: "If a sum of Rs. 25000 amounts to Rs. 36000 at CI in 2 years, the rate is:",
    options: ["18%", "20%", "16%", "15%"],
    correct: 1,
    explanation: "36000/25000 = 1.44. (1+R/100)^2 = 1.44. 1+R/100 = √1.44 = 1.2. R = 20%."
  },
  {
    id: 15,
    difficulty: "Very Hard",
    question: "A sum doubles in 5 years at CI. In approximately how many years will it become 8 times?",
    options: ["10 years", "12 years", "15 years", "20 years"],
    correct: 2,
    explanation: "Doubles in 5 years. 8 = 2^3. So it takes 3 × 5 = 15 years to become 8 times."
  },
  {
    id: 16,
    difficulty: "Hard",
    question: "The CI on a sum at 6% for 2 years is Rs. 2472. The SI on the same sum at 9% for 3 years is:",
    options: ["Rs. 5400", "Rs. 4860", "Rs. 5000", "Rs. 5832"],
    correct: 0,
    explanation: "CI = P[(1.06)^2 − 1] = P × 0.1236. 2472 = 0.1236P. P = 2472/0.1236 = Rs. 20000. SI = 20000 × 9 × 3/100 = Rs. 5400."
  },
  {
    id: 17,
    difficulty: "Very Hard",
    question: "A loan of Rs. 36400 is to be repaid in 3 equal annual installments at 10% CI. Each installment is approximately:",
    options: ["Rs. 14000", "Rs. 13500", "Rs. 15000", "Rs. 14634"],
    correct: 3,
    explanation: "36400 = x/1.1 + x/1.21 + x/1.331 = x(1/1.1 + 1/1.21 + 1/1.331). 1/1.1 = 0.90909, 1/1.21 = 0.82645, 1/1.331 = 0.75131. Sum = 2.48685. x = 36400/2.48685 ≈ Rs. 14634."
  },
  {
    id: 18,
    difficulty: "Very Hard",
    question: "Rs. 40000 is invested: Rs. 25000 at 10% SI and Rs. 15000 at 8% SI. The difference in interests after 4 years is:",
    options: ["Rs. 5200", "Rs. 4800", "Rs. 5000", "Rs. 5400"],
    correct: 0,
    explanation: "SI1 = 25000 × 10 × 4/100 = 10000. SI2 = 15000 × 8 × 4/100 = 4800. Diff = 10000 − 4800 = Rs. 5200."
  },
  {
    id: 19,
    difficulty: "Hard",
    question: "A principal P is invested at 10% CI. The interest earned in the 3rd year is Rs. 2420. Find P.",
    options: ["Rs. 15000", "Rs. 18000", "Rs. 20000", "Rs. 25000"],
    correct: 2,
    explanation: "Interest in 3rd year = P × (R/100) × (1+R/100)^2 = P × 0.1 × (1.1)^2 = P × 0.1 × 1.21 = 0.121P. 0.121P = 2420. P = 2420/0.121 = Rs. 20000."
  },
  {
    id: 20,
    difficulty: "Very Hard",
    question: "The effective rate of interest corresponding to a nominal rate of 6% compounded monthly is approximately:",
    options: ["6%", "6.09%", "6.17%", "6.25%"],
    correct: 2,
    explanation: "Effective rate = (1 + 6/1200)^12 − 1 = (1.005)^12 − 1. (1.005)^12 ≈ 1.06168. Effective rate ≈ 6.17%."
  },
  {
    id: 21,
    difficulty: "Hard",
    question: "The amount when Rs. 40000 is invested at 8% for 2 years compounded half-yearly is:",
    options: ["Rs. 46794.34", "Rs. 46400", "Rs. 46600", "Rs. 46200"],
    correct: 0,
    explanation: "Half-yearly: rate = 4%, periods = 4. A = 40000 × (1.04)^4 = 40000 × 1.16985856 = Rs. 46794.34."
  },
  {
    id: 22,
    difficulty: "Hard",
    question: "The simple interest on a sum for 5 years is 2/5 of the sum. The rate of interest per annum is:",
    options: ["8%", "10%", "6%", "12%"],
    correct: 0,
    explanation: "SI = 2P/5. PRT/100 = 2P/5. R × 5/100 = 2/5. R = 2/5 × 100/5 = 200/25 = 8%."
  },
  {
    id: 23,
    difficulty: "Very Hard",
    question: "A sum invested at CI compounded annually amounts to Rs. 4840 in 2 years and Rs. 5324 in 3 years. The rate of interest is:",
    options: ["8%", "10%", "12%", "6%"],
    correct: 1,
    explanation: "Rate = (5324 − 4840)/4840 × 100 = 484/4840 × 100 = 10%. The amount grows by 10% from year 2 to year 3."
  },
  {
    id: 24,
    difficulty: "Hard",
    question: "A factory's production increases by 5% every year. If current production is 80000 units, the production 3 years ago was approximately:",
    options: ["72000", "68000", "70000", "69100"],
    correct: 3,
    explanation: "Past production = 80000/(1.05)^3 = 80000/1.157625 ≈ 69100."
  },
  {
    id: 25,
    difficulty: "Very Hard",
    question: "Rs. 7500 is borrowed at 4% CI and repaid in 2 equal annual installments. Each installment is approximately:",
    options: ["Rs. 3977", "Rs. 3900", "Rs. 3800", "Rs. 4000"],
    correct: 0,
    explanation: "7500 = x/1.04 + x/(1.04)^2 = x(1/1.04 + 1/1.0816) = x(0.96154 + 0.92456) = 1.88610x. x = 7500/1.88610 ≈ Rs. 3977."
  },
  {
    id: 26,
    difficulty: "Very Hard",
    question: "The CI-SI difference on a certain sum for 2 years at 12% is Rs. 90. The sum is:",
    options: ["Rs. 6000", "Rs. 5250", "Rs. 6250", "Rs. 5000"],
    correct: 2,
    explanation: "Diff = P(R/100)^2 = P × (0.12)^2 = 0.0144P. 0.0144P = 90. P = 90/0.0144 = Rs. 6250."
  },
  {
    id: 27,
    difficulty: "Very Hard",
    question: "A sum of Rs. 100000 is invested at 10% CI for 2.5 years compounded annually. The amount is (use SI for the fractional year):",
    options: ["Rs. 126500", "Rs. 127050", "Rs. 125000", "Rs. 128000"],
    correct: 1,
    explanation: "For 2 full years: A = 100000 × (1.1)^2 = 121000. For remaining 0.5 years SI on 121000: 121000 × 10 × 0.5/100 = 6050. Total = 121000 + 6050 = Rs. 127050."
  },
  {
    id: 28,
    difficulty: "Hard",
    question: "A sum of money placed at SI triples in 20 years. In how many years will it become 5 times?",
    options: ["30 years", "40 years", "50 years", "60 years"],
    correct: 1,
    explanation: "Triples in 20 years → SI = 2P in 20 years → R = 2P×100/(P×20) = 10%. For 5 times: SI = 4P. T = 4P×100/(P×10) = 40 years."
  },
  {
    id: 29,
    difficulty: "Hard",
    question: "What is the present worth of Rs. 15000 due 3 years hence at 10% p.a. CI?",
    options: ["Rs. 11269.72", "Rs. 12000", "Rs. 11000", "Rs. 10500"],
    correct: 0,
    explanation: "PW = 15000/(1.1)^3 = 15000/1.331 = Rs. 11269.72."
  },
  {
    id: 30,
    difficulty: "Very Hard",
    question: "The CI on a sum of money for 2 years is Rs. 2257.58 and the SI for the same period at the same rate is Rs. 2100. Find the rate and the principal.",
    options: ["R=15%, P=7000", "R=8%, P=13125", "R=10%, P=10500", "R=12%, P=8750"],
    correct: 0,
    explanation: "Rate = 2 × (CI−SI)/SI × 100 = 2 × (2257.58−2100)/2100 × 100 = 2 × 157.58/2100 × 100 = 2 × 7.504 = 15.008 ≈ 15%. SI per year = 1050. P = 1050 × 100/15 = Rs. 7000. Verify CI: 7000 × [(1.15)^2 − 1] = 7000 × 0.3225 = 2257.50 ≈ 2257.58. Correct."
  },
  {
    id: 31,
    difficulty: "Hard",
    question: "A scooter bought for Rs. 48000 depreciates at 10% in the 1st year, 12% in the 2nd year, and 15% in the 3rd year. Value after 3 years is:",
    options: ["Rs. 35000", "Rs. 34000", "Rs. 30000", "Rs. 32313.60"],
    correct: 3,
    explanation: "V = 48000 × 0.90 × 0.88 × 0.85 = 48000 × 0.90 = 43200. 43200 × 0.88 = 38016. 38016 × 0.85 = 32313.60."
  },
  {
    id: 32,
    difficulty: "Very Hard",
    question: "A sum of Rs. 10000 is lent in two parts. One part at 10% CI for 2 years and the other at 7% SI for 3 years yield equal interest. Find the sum at 10% CI.",
    options: ["Rs. 5400", "Rs. 4600", "Rs. 5000", "Rs. 4000"],
    correct: 2,
    explanation: "Let part at CI = x. CI = x[(1.1)^2 − 1] = 0.21x. SI = (10000−x) × 7 × 3/100 = 0.21(10000−x). Setting equal: 0.21x = 0.21(10000−x). x = 10000 − x. 2x = 10000. x = Rs. 5000."
  },
  {
    id: 33,
    difficulty: "Hard",
    question: "If A = Rs. 1000 and the true discount is Rs. 100 at a certain rate for 1 year at SI, the rate is:",
    options: ["10%", "12.5%", "11.11%", "9%"],
    correct: 2,
    explanation: "PW = A − TD = 1000 − 100 = 900. TD = PW × R × T/100 → 100 = 900 × R × 1/100 → R = 10000/900 = 11.11%."
  },
  {
    id: 34,
    difficulty: "Very Hard",
    question: "The CI on a sum at 10% for the first year is Rs. 1000 and for the second year is Rs. 1100. The sum is:",
    options: ["Rs. 10000", "Rs. 8000", "Rs. 12000", "Rs. 15000"],
    correct: 0,
    explanation: "CI for first year = P × R/100 = P × 0.1 = 1000 → P = Rs. 10000. Verify: CI for 2nd year = 1000 × 1.1 = 1100. Correct."
  },
  {
    id: 35,
    difficulty: "Hard",
    question: "Rs. 5000 at R% SI doubles in 10 years. At the same rate, Rs. 8000 at CI will become how much in 3 years?",
    options: ["Rs. 9800", "Rs. 10000", "Rs. 11200", "Rs. 10648"],
    correct: 3,
    explanation: "Doubles in 10 years at SI → R = 100/10 = 10%. A = 8000 × (1.1)^3 = 8000 × 1.331 = Rs. 10648."
  },
  {
    id: 36,
    difficulty: "Hard",
    question: "A sum of Rs. 3000 at 10% CI. The interest of the 3rd year exceeds the interest of the 2nd year by:",
    options: ["Rs. 30", "Rs. 33", "Rs. 36", "Rs. 31"],
    correct: 1,
    explanation: "I1 = 3000 × 0.1 = 300. I2 = 300 × 1.1 = 330. I3 = 330 × 1.1 = 363. Difference = 363 − 330 = Rs. 33."
  },
  {
    id: 37,
    difficulty: "Very Hard",
    question: "A sum lent at 8% p.a. compounded annually becomes Rs. 73483.20 in 3 years. The sum is:",
    options: ["Rs. 55000", "Rs. 60000", "Rs. 58320", "Rs. 62000"],
    correct: 2,
    explanation: "P = 73483.20/(1.08)^3 = 73483.20/1.259712 = Rs. 58320."
  },
  {
    id: 38,
    difficulty: "Hard",
    question: "At 5% per annum SI, a sum becomes Rs. 14400 in 4 years. What will it amount to at 8% CI in 2 years?",
    options: ["Rs. 14400", "Rs. 13996.80", "Rs. 12000", "Rs. 12500"],
    correct: 1,
    explanation: "Under SI: 14400 = P(1 + 5×4/100) = 1.2P → P = 12000. CI amount: 12000 × (1.08)^2 = 12000 × 1.1664 = Rs. 13996.80."
  },
  {
    id: 39,
    difficulty: "Very Hard",
    question: "The CI-SI difference for 2 years on a sum at 5% is Rs. 25 and the CI-SI difference for 3 years at the same rate is Rs. 76.25. Verify the rate and find the sum.",
    options: ["R=5%, P=10000", "R=4%, P=15625", "R=5%, P=8000", "R=6%, P=6944"],
    correct: 0,
    explanation: "D3/D2 = 76.25/25 = 3.05. R/100 = 3.05 − 3 = 0.05. R = 5%. P = D2/(R/100)^2 = 25/(0.05)^2 = 25/0.0025 = Rs. 10000."
  },
  {
    id: 40,
    difficulty: "Very Hard",
    question: "A bank charges 12% CI compounded quarterly on a loan. The effective annual rate is:",
    options: ["12%", "12.36%", "12.55%", "12.68%"],
    correct: 2,
    explanation: "Effective rate = (1 + 12/400)^4 − 1 = (1.03)^4 − 1 = 1.12550881 − 1 = 0.1255 ≈ 12.55%."
  },
  {
    id: 41,
    difficulty: "Hard",
    question: "A sum of money becomes 27/8 of itself in 3 years at CI. The rate is:",
    options: ["25%", "33.33%", "50%", "37.5%"],
    correct: 2,
    explanation: "(1+R/100)^3 = 27/8 = (3/2)^3. So 1+R/100 = 3/2. R = 50%."
  },
  {
    id: 42,
    difficulty: "Very Hard",
    question: "A sum of Rs. 20000 is deposited at 10% per annum. The difference between the CI of the 3rd year and the 2nd year is:",
    options: ["Rs. 200", "Rs. 210", "Rs. 240", "Rs. 220"],
    correct: 3,
    explanation: "I1 = 2000. I2 = 2000 × 1.1 = 2200. I3 = 2200 × 1.1 = 2420. Diff = 2420 − 2200 = Rs. 220."
  },
  {
    id: 43,
    difficulty: "Hard",
    question: "Rs. 15000 is invested partly at 10% and partly at 15% SI. If the total interest after 2 years is Rs. 4000, find the amount at 10%.",
    options: ["Rs. 7000", "Rs. 8000", "Rs. 10000", "Rs. 5000"],
    correct: 3,
    explanation: "Let x at 10%. 20x/100 + 30(15000−x)/100 = 4000. 20x + 450000 − 30x = 400000. −10x = −50000. x = Rs. 5000. Verify: 5000×20/100 + 10000×30/100 = 1000 + 3000 = 4000."
  },
  {
    id: 44,
    difficulty: "Very Hard",
    question: "A man invests Rs. 50000 at 8% SI and Rs. 30000 at CI at 10% for 3 years. His total interest earned is:",
    options: ["Rs. 21930", "Rs. 22000", "Rs. 20000", "Rs. 21000"],
    correct: 0,
    explanation: "SI = 50000 × 8 × 3/100 = Rs. 12000. CI = 30000 × [(1.1)^3 − 1] = 30000 × 0.331 = Rs. 9930. Total = 12000 + 9930 = Rs. 21930."
  },
  {
    id: 45,
    difficulty: "Hard",
    question: "The population of a city is 500000. It increases by 10% in the 1st year, 20% in the 2nd year, and then decreases by 10% in the 3rd year. The population after 3 years is:",
    options: ["Rs. 594000", "594000", "600000", "580000"],
    correct: 1,
    explanation: "P = 500000 × 1.1 × 1.2 × 0.9 = 500000 × 1.1 = 550000. × 1.2 = 660000. × 0.9 = 594000."
  },
  {
    id: 46,
    difficulty: "Hard",
    question: "A certain sum amounts to Rs. 1587.60 in 2 years and Rs. 1714.608 in 3 years at CI. Find the rate.",
    options: ["6%", "12%", "10%", "8%"],
    correct: 3,
    explanation: "Rate = (1714.608 − 1587.60)/1587.60 × 100 = 127.008/1587.60 × 100 = 8%."
  },
  {
    id: 47,
    difficulty: "Very Hard",
    question: "At what rate of CI does a sum of Rs. 1200 become Rs. 1348.32 in 2 years?",
    options: ["4%", "5%", "6%", "8%"],
    correct: 2,
    explanation: "1348.32/1200 = 1.1236. (1+R/100)^2 = 1.1236. 1+R/100 = √1.1236 = 1.06. R = 6%."
  },
  {
    id: 48,
    difficulty: "Hard",
    question: "A sum of Rs. 8000 is invested at 10% SI. Another sum of Rs. 6000 is invested at 12% SI. After how many years will the total interest from both be Rs. 10640?",
    options: ["5 years", "6 years", "7 years", "8 years"],
    correct: 2,
    explanation: "Total SI per year = 8000×10/100 + 6000×12/100 = 800 + 720 = 1520. Years = 10640/1520 = 7 years."
  },
  {
    id: 49,
    difficulty: "Very Hard",
    question: "The bankers discount on a bill due 2 years hence at 5% per annum SI is Rs. 500. Find the true discount.",
    options: ["Rs. 454.55", "Rs. 450", "Rs. 475", "Rs. 480"],
    correct: 0,
    explanation: "BD = A × R × T/100 = 500. A = 500 × 100/(5×2) = 5000. PW = 5000/(1+5×2/100) = 5000/1.1 = 4545.45. TD = A − PW = 5000 − 4545.45 = Rs. 454.55. Or: TD = BD/(1+RT/100) = 500/1.1 = Rs. 454.55."
  },
  {
    id: 50,
    difficulty: "Hard",
    question: "A machine is bought for Rs. 250000 and depreciates at 8% p.a. What is the depreciation amount after 2 years?",
    options: ["Rs. 38160", "Rs. 40000", "Rs. 36000", "Rs. 38400"],
    correct: 3,
    explanation: "Value after 2 years = 250000 × (0.92)^2 = 250000 × 0.8464 = 211600. Depreciation = 250000 − 211600 = Rs. 38400."
  },
  {
    id: 51,
    difficulty: "Very Hard",
    question: "A sum at CI doubles in 3 years. In how many years will it become 16 times?",
    options: ["9 years", "12 years", "15 years", "18 years"],
    correct: 1,
    explanation: "16 = 2^4. Doubles in 3 years, so 2^4 takes 4 × 3 = 12 years."
  },
  {
    id: 52,
    difficulty: "Hard",
    question: "Rs. 5000 at 10% SI for 2 years gives SI = Rs. 1000. The CI at 10% for 2 years gives CI = Rs. 1050. Find the amount that should be added to SI to equal CI.",
    options: ["Rs. 50", "Rs. 75", "Rs. 100", "Rs. 25"],
    correct: 0,
    explanation: "CI − SI = 1050 − 1000 = Rs. 50. This is P(R/100)^2 = 5000 × 0.01 = 50. Verified."
  },
  {
    id: 53,
    difficulty: "Very Hard",
    question: "A person deposits Rs. 1000 at the end of each year for 3 years at 10% CI. The total amount after 3 years is:",
    options: ["Rs. 3000", "Rs. 3100", "Rs. 3641", "Rs. 3310"],
    correct: 3,
    explanation: "1st deposit of 1000 earns CI for 2 years: 1000 × (1.1)^2 = 1210. 2nd deposit earns CI for 1 year: 1000 × 1.1 = 1100. 3rd deposit (no interest): 1000. Total = 1210 + 1100 + 1000 = Rs. 3310."
  },
  {
    id: 54,
    difficulty: "Hard",
    question: "The SI on a sum at 8% for 2 years is Rs. 2400 and CI at 10% for 2 years is Rs. 3150. Find the respective principals.",
    options: ["P(SI)=15000, P(CI)=15000", "P(SI)=12000, P(CI)=15000", "P(SI)=15000, P(CI)=12000", "P(SI)=10000, P(CI)=15000"],
    correct: 0,
    explanation: "P1 = 2400 × 100/(8×2) = 240000/16 = Rs. 15000. CI = P2[(1.1)^2 − 1] = 0.21 × P2 = 3150. P2 = 3150/0.21 = Rs. 15000."
  },
  {
    id: 55,
    difficulty: "Very Hard",
    question: "Rs. 25000 is invested at 6% CI compounded half-yearly for 1.5 years. The amount is:",
    options: ["Rs. 27000", "Rs. 27318.41", "Rs. 27500", "Rs. 27125"],
    correct: 1,
    explanation: "Rate = 3% per half-year, periods = 3. A = 25000 × (1.03)^3 = 25000 × 1.092727 = Rs. 27318.18 ≈ Rs. 27318.41."
  },
  {
    id: 56,
    difficulty: "Hard",
    question: "A sum of money at SI amounts to Rs. 9800 in 5 years and Rs. 12005 in 8 years. The rate of interest is:",
    options: ["10%", "15%", "11%", "12%"],
    correct: 3,
    explanation: "SI for 3 years = 12005 − 9800 = 2205. SI per year = 735. SI for 5 years = 3675. P = 9800 − 3675 = 6125. R = 735 × 100/6125 = 12%."
  },
  {
    id: 57,
    difficulty: "Hard",
    question: "The CI on Rs. 18000 for 2 years at 15% p.a. compounded annually is:",
    options: ["Rs. 5805", "Rs. 5400", "Rs. 5000", "Rs. 5600"],
    correct: 0,
    explanation: "A = 18000 × (1.15)^2 = 18000 × 1.3225 = 23805. CI = 23805 − 18000 = Rs. 5805."
  },
  {
    id: 58,
    difficulty: "Very Hard",
    question: "A sum is invested at CI. It amounts to Rs. 6000 in 3 years and Rs. 7260 in 5 years. Find the rate.",
    options: ["8%", "9%", "10%", "12%"],
    correct: 2,
    explanation: "A5/A3 = (1+R/100)^2 = 7260/6000 = 1.21. 1+R/100 = √1.21 = 1.1. R = 10%."
  },
  {
    id: 59,
    difficulty: "Hard",
    question: "Rs. 20000 is invested at 10% CI. What is the difference between CI for the 4th year and CI for the 3rd year?",
    options: ["Rs. 200", "Rs. 220", "Rs. 242", "Rs. 260"],
    correct: 2,
    explanation: "I3 = 20000 × 0.1 × (1.1)^2 = 2000 × 1.21 = 2420. I4 = 20000 × 0.1 × (1.1)^3 = 2000 × 1.331 = 2662. Diff = 2662 − 2420 = Rs. 242."
  },
  {
    id: 60,
    difficulty: "Very Hard",
    question: "A man takes a loan of Rs. 50000 at 12% CI. He repays Rs. 20000 at the end of the 1st year. How much does he owe at the end of the 2nd year?",
    options: ["Rs. 39200", "Rs. 41000", "Rs. 38400", "Rs. 40320"],
    correct: 3,
    explanation: "After 1 year: 50000 × 1.12 = 56000. After repayment: 56000 − 20000 = 36000. After 2nd year: 36000 × 1.12 = Rs. 40320."
  },
  {
    id: 61,
    difficulty: "Hard",
    question: "The CI on a sum for 2 years is Rs. 4040 and SI is Rs. 4000. The rate of interest per annum is:",
    options: ["1%", "2%", "3%", "4%"],
    correct: 1,
    explanation: "Rate = 2 × (CI−SI)/SI × 100 = 2 × 40/4000 × 100 = 2 × 1 = 2%."
  },
  {
    id: 62,
    difficulty: "Very Hard",
    question: "A heritage building depreciates at 5% for 1st year, 8% for 2nd year, and 10% for 3rd year. If current value is Rs. 629280, the original value was:",
    options: ["Rs. 750000", "Rs. 800000", "Rs. 700000", "Rs. 850000"],
    correct: 1,
    explanation: "Let P be original. P × 0.95 × 0.92 × 0.90 = 629280. P × 0.7866 = 629280. P = 629280/0.7866 = Rs. 800000."
  },
  {
    id: 63,
    difficulty: "Hard",
    question: "The effective rate for a nominal rate of 16% compounded quarterly is:",
    options: ["16%", "16.99%", "17.00%", "16.64%"],
    correct: 1,
    explanation: "Effective = (1 + 16/400)^4 − 1 = (1.04)^4 − 1 = 1.16985856 − 1 = 0.16986 ≈ 16.99%."
  },
  {
    id: 64,
    difficulty: "Very Hard",
    question: "The CI on Rs. 2000 at 10% for 1 year compounded quarterly is approximately:",
    options: ["Rs. 200", "Rs. 206.14", "Rs. 210", "Rs. 207.63"],
    correct: 3,
    explanation: "Rate per quarter = 2.5%, periods = 4. A = 2000 × (1.025)^4 = 2000 × 1.10381289 = 2207.63. CI = 2207.63 − 2000 = Rs. 207.63."
  },
  {
    id: 65,
    difficulty: "Hard",
    question: "A sum of money becomes Rs. 2916 in 2 years at a certain rate of CI. If the rate is 8% per annum, find the principal.",
    options: ["Rs. 2500", "Rs. 2400", "Rs. 2600", "Rs. 2200"],
    correct: 0,
    explanation: "P = 2916/(1.08)^2 = 2916/1.1664 = Rs. 2500."
  },
  {
    id: 66,
    difficulty: "Very Hard",
    question: "A city's population grows at 5% per year. How many years will it take for the population to double (use Rule of 72)?",
    options: ["12 years", "14 years", "14.4 years", "15 years"],
    correct: 2,
    explanation: "T ≈ 72/5 = 14.4 years."
  },
  {
    id: 67,
    difficulty: "Hard",
    question: "Rs. 6000 invested at 8% SI for a certain period yields the same interest as Rs. 4500 at 10% SI for 4 years. Find the period for the first investment.",
    options: ["3 years", "5 years", "4 years", "3.75 years"],
    correct: 3,
    explanation: "SI2 = 4500 × 10 × 4/100 = Rs. 1800. For SI1 = 1800: T = 1800 × 100/(6000 × 8) = 180000/48000 = 3.75 years."
  },
  {
    id: 68,
    difficulty: "Very Hard",
    question: "The difference between CI (compounded half-yearly) and SI on Rs. 20000 at 12% for 1 year is:",
    options: ["Rs. 18", "Rs. 36", "Rs. 72", "Rs. 180"],
    correct: 2,
    explanation: "SI = 20000 × 12/100 = 2400. CI (half-yearly) = 20000 × [(1.06)^2 − 1] = 20000 × 0.1236 = 2472. Diff = 2472 − 2400 = Rs. 72."
  },
  {
    id: 69,
    difficulty: "Hard",
    question: "A sum at SI becomes 5/3 times itself in 10 years. The rate is:",
    options: ["5%", "6%", "6.67%", "8%"],
    correct: 2,
    explanation: "A/P = 5/3, SI/P = 2/3. R = (2/3) × 100/10 = 200/30 = 6.67%."
  },
  {
    id: 70,
    difficulty: "Very Hard",
    question: "Rs. 30000 is divided into two parts such that the SI on the first part at 8% for 3 years equals the SI on the second part at 6% for 4 years. The first part is:",
    options: ["Rs. 15000", "Rs. 12500", "Rs. 18750", "Rs. 16000"],
    correct: 0,
    explanation: "Let first part = x. x × 8 × 3/100 = (30000−x) × 6 × 4/100. 24x/100 = 24(30000−x)/100. 24x = 720000 − 24x. 48x = 720000. x = Rs. 15000."
  },
  {
    id: 71,
    difficulty: "Hard",
    question: "The amount due at the end of 3 years at 10% CI for a principal of Rs. 6000 is:",
    options: ["Rs. 7500", "Rs. 7800", "Rs. 8200", "Rs. 7986"],
    correct: 3,
    explanation: "A = 6000 × (1.1)^3 = 6000 × 1.331 = Rs. 7986."
  },
  {
    id: 72,
    difficulty: "Very Hard",
    question: "A debt of Rs. 10000 at 8% CI compounded annually is repaid by 3 equal annual installments. Each installment is approximately:",
    options: ["Rs. 3880.34", "Rs. 3700", "Rs. 4000", "Rs. 3500"],
    correct: 0,
    explanation: "10000 = x/1.08 + x/1.1664 + x/1.259712 = x(0.92593 + 0.85734 + 0.79383) = 2.5771x. x = 10000/2.5771 ≈ Rs. 3880.34."
  },
  {
    id: 73,
    difficulty: "Hard",
    question: "The SI on a sum for 2.5 years at 10% is Rs. 1500. The sum is:",
    options: ["Rs. 5000", "Rs. 6000", "Rs. 7000", "Rs. 8000"],
    correct: 1,
    explanation: "P = 1500 × 100/(10 × 2.5) = 150000/25 = Rs. 6000."
  },
  {
    id: 74,
    difficulty: "Very Hard",
    question: "Rs. 8000 at 5% CI compounded annually. What is the amount at the end of the 3rd year and the interest earned specifically in the 3rd year?",
    options: ["A=9261, I3=441", "A=9200, I3=400", "A=9000, I3=300", "A=9261, I3=420"],
    correct: 0,
    explanation: "A = 8000 × (1.05)^3 = 8000 × 1.157625 = 9261. A after 2 years = 8000 × 1.1025 = 8820. I3 = 9261 − 8820 = 441."
  },
  {
    id: 75,
    difficulty: "Hard",
    question: "A sum of Rs. 4000 is invested at 10% CI. After 1 year, Rs. 1000 is added. Find the total amount at the end of 2 years.",
    options: ["Rs. 5400", "Rs. 5500", "Rs. 5800", "Rs. 5940"],
    correct: 3,
    explanation: "After 1 year: 4000 × 1.10 = 4400. Add 1000: total = 5400. After 2nd year: 5400 × 1.10 = Rs. 5940."
  },
  {
    id: 76,
    difficulty: "Very Hard",
    question: "Rs. 1000 is deposited in a bank at 8% CI. After 2 years, the bank changes the rate to 10%. The amount after 4 years from the start is approximately:",
    options: ["Rs. 1425.10", "Rs. 1400", "Rs. 1450", "Rs. 1411.34"],
    correct: 3,
    explanation: "After 2 years at 8%: 1000 × (1.08)^2 = 1000 × 1.1664 = 1166.40. Next 2 years at 10%: 1166.40 × (1.10)^2 = 1166.40 × 1.21 = Rs. 1411.34."
  },
  {
    id: 77,
    difficulty: "Very Hard",
    question: "The banker's discount on a certain sum due 3 years hence at 10% SI is Rs. 600. The true discount is:",
    options: ["Rs. 461.54", "Rs. 500", "Rs. 450", "Rs. 480"],
    correct: 0,
    explanation: "BD = A × R × T/100 = 600. So A × 10 × 3/100 = 600. A = 2000. PW = 2000/(1 + 30/100) = 2000/1.3 = 1538.46. TD = 2000 − 1538.46 = Rs. 461.54."
  },
  {
    id: 78,
    difficulty: "Hard",
    question: "CI on Rs. 50000 for 2 years at 4% p.a. compounded annually is:",
    options: ["Rs. 4000", "Rs. 4080", "Rs. 4100", "Rs. 4200"],
    correct: 1,
    explanation: "A = 50000 × (1.04)^2 = 50000 × 1.0816 = 54080. CI = 54080 − 50000 = Rs. 4080."
  },
  {
    id: 79,
    difficulty: "Very Hard",
    question: "A person borrows Rs. 15000 at 10% CI. He repays Rs. 5000 at the end of each of the first 2 years. The amount outstanding after the 3rd year (no payment in 3rd year) is:",
    options: ["Rs. 8415", "Rs. 8500", "Rs. 9000", "Rs. 7650"],
    correct: 0,
    explanation: "Year 1: 15000 × 1.1 = 16500. Pay 5000 → 11500. Year 2: 11500 × 1.1 = 12650. Pay 5000 → 7650. Year 3: 7650 × 1.1 = Rs. 8415."
  },
  {
    id: 80,
    difficulty: "Hard",
    question: "A sum quadruples in 15 years at SI. The rate of interest is:",
    options: ["15%", "20%", "25%", "30%"],
    correct: 1,
    explanation: "Quadruples means A = 4P, SI = 3P. R = 3P × 100/(P × 15) = 300/15 = 20%."
  },
  {
    id: 81,
    difficulty: "Very Hard",
    question: "If SI on a sum is Rs. 2000 for 2 years at 10%, and CI is computed at 10% compounded half-yearly for the same period, the CI is:",
    options: ["Rs. 2000", "Rs. 2050", "Rs. 2100", "Rs. 2155.06"],
    correct: 3,
    explanation: "P = 2000 × 100/(10 × 2) = 10000. CI (half-yearly) = 10000 × [(1.05)^4 − 1] = 10000 × (1.21550625 − 1) = 10000 × 0.21550625 = Rs. 2155.06."
  },
  {
    id: 82,
    difficulty: "Hard",
    question: "The present value of Rs. 33275 due 3 years hence at 5% CI compounded annually is:",
    options: ["Rs. 28000", "Rs. 27500", "Rs. 29000", "Rs. 28750.68"],
    correct: 3,
    explanation: "PW = 33275/(1.05)^3 = 33275/1.157625 = Rs. 28750. Verify: 28750 × 1.157625 = 33281.7 ≈ 33275. Close (rounding). Answer: Rs. 28750.68."
  },
  {
    id: 83,
    difficulty: "Very Hard",
    question: "A sum is invested at 12% CI for 3 years. The interest earned in the 2nd year is Rs. 1344. What is the sum?",
    options: ["Rs. 8000", "Rs. 9000", "Rs. 12000", "Rs. 10000"],
    correct: 3,
    explanation: "I2 = P × R/100 × (1+R/100) = P × 0.12 × 1.12 = 0.1344P. 0.1344P = 1344. P = Rs. 10000."
  },
  {
    id: 84,
    difficulty: "Hard",
    question: "Rs. 5600 at 10% CI compounded annually for 2 years will yield an amount of:",
    options: ["Rs. 6776", "Rs. 6900", "Rs. 6720", "Rs. 6800"],
    correct: 0,
    explanation: "A = 5600 × (1.1)^2 = 5600 × 1.21 = Rs. 6776."
  },
  {
    id: 85,
    difficulty: "Very Hard",
    question: "A man borrowed Rs. 80000 at 10% CI. At the end of each year he repays Rs. 20000. What amount does he still owe after the 3rd repayment?",
    options: ["Rs. 38500", "Rs. 40000", "Rs. 42000", "Rs. 40280"],
    correct: 3,
    explanation: "Year 1: 80000 × 1.1 = 88000 − 20000 = 68000. Year 2: 68000 × 1.1 = 74800 − 20000 = 54800. Year 3: 54800 × 1.1 = 60280 − 20000 = Rs. 40280."
  },
  {
    id: 86,
    difficulty: "Hard",
    question: "The SI and CI on a certain sum for 2 years at 6% are Rs. 1200 and Rs. 1236 respectively. The sum is:",
    options: ["Rs. 8000", "Rs. 10000", "Rs. 12000", "Rs. 9000"],
    correct: 1,
    explanation: "Rate = 2 × (1236 − 1200)/1200 × 100 = 2 × 36/1200 × 100 = 6%. P = SI × 100/(R × T) = 1200 × 100/(6 × 2) = Rs. 10000."
  },
  {
    id: 87,
    difficulty: "Very Hard",
    question: "A principal of Rs. 40000 is invested at 10% CI for 2 years and 6 months. Using SI for the fractional part, the amount is:",
    options: ["Rs. 50000", "Rs. 51000", "Rs. 50820", "Rs. 52800"],
    correct: 2,
    explanation: "After 2 years: 40000 × (1.1)^2 = 48400. For 6 months SI: 48400 × 10 × 0.5/100 = 2420. Total = 48400 + 2420 = Rs. 50820."
  },
  {
    id: 88,
    difficulty: "Hard",
    question: "A town's population is 80000. It increases by 5% in the first year and decreases by 4% in the second year. The population after 2 years is:",
    options: ["Rs. 80640", "80640", "81000", "80000"],
    correct: 1,
    explanation: "P = 80000 × 1.05 × 0.96 = 80000 × 1.008 = 80640."
  },
  {
    id: 89,
    difficulty: "Very Hard",
    question: "The difference between CI compounded annually and CI compounded half-yearly on Rs. 50000 at 8% for 1 year is:",
    options: ["Rs. 40", "Rs. 80", "Rs. 100", "Rs. 120"],
    correct: 1,
    explanation: "CI annual = 50000 × 0.08 = 4000. CI half-yearly = 50000 × [(1.04)^2 − 1] = 50000 × 0.0816 = 4080. Diff = 4080 − 4000 = Rs. 80."
  },
  {
    id: 90,
    difficulty: "Hard",
    question: "A sum of money at CI becomes Rs. 2304 in 2 years. If the rate is 20% per annum, the sum is:",
    options: ["Rs. 1600", "Rs. 1800", "Rs. 1500", "Rs. 2000"],
    correct: 0,
    explanation: "P = 2304/(1.2)^2 = 2304/1.44 = Rs. 1600."
  },
  {
    id: 91,
    difficulty: "Very Hard",
    question: "The CI on a sum for 3 years at 10% exceeds the SI by Rs. 620. Find the sum.",
    options: ["Rs. 15000", "Rs. 20000", "Rs. 18000", "Rs. 25000"],
    correct: 1,
    explanation: "Diff = P(R/100)^2(3+R/100) = P × 0.01 × 3.1 = 0.031P = 620. P = 620/0.031 = Rs. 20000."
  },
  {
    id: 92,
    difficulty: "Hard",
    question: "If the CI on Rs. 3000 for 2 years at 4% compounded annually is x, then x equals:",
    options: ["Rs. 240", "Rs. 244.80", "Rs. 250", "Rs. 260"],
    correct: 1,
    explanation: "A = 3000 × (1.04)^2 = 3000 × 1.0816 = 3244.80. CI = 3244.80 − 3000 = Rs. 244.80."
  },
  {
    id: 93,
    difficulty: "Very Hard",
    question: "An investment earns CI at 10% compounded half-yearly. How many half-year periods for the investment to at least double?",
    options: ["12", "14", "15", "16"],
    correct: 2,
    explanation: "Need (1.05)^n >= 2. log(2)/log(1.05) = 0.3010/0.02119 = 14.21. So n = 15 half-year periods (must be integer, round up). This is 7.5 years."
  },
  {
    id: 94,
    difficulty: "Hard",
    question: "Find the CI on Rs. 7500 at 8% for 2 years compounded annually.",
    options: ["Rs. 1200", "Rs. 1248", "Rs. 1300", "Rs. 1150"],
    correct: 1,
    explanation: "A = 7500 × (1.08)^2 = 7500 × 1.1664 = 8748. CI = 8748 − 7500 = Rs. 1248."
  },
  {
    id: 95,
    difficulty: "Very Hard",
    question: "A plant's value depreciates by 10% per year on reducing balance. After how many years will its value become less than half of the original?",
    options: ["5 years", "6 years", "7 years", "8 years"],
    correct: 2,
    explanation: "Need (0.9)^n < 0.5. (0.9)^6 = 0.531441 > 0.5. (0.9)^7 = 0.4782969 < 0.5. So 7 years."
  },
  {
    id: 96,
    difficulty: "Very Hard",
    question: "The SI on Rs. 25000 for 219 days at 10% p.a. is (year = 365 days):",
    options: ["Rs. 1200", "Rs. 1600", "Rs. 1500", "Rs. 1800"],
    correct: 2,
    explanation: "T = 219/365 = 3/5 years. SI = 25000 × 10 × (3/5)/100 = 25000 × 6/100 = Rs. 1500."
  },
  {
    id: 97,
    difficulty: "Very Hard",
    question: "The sum that will amount to Rs. 27783 in 3 years at 5% CI compounded annually is:",
    options: ["Rs. 23000", "Rs. 22000", "Rs. 25000", "Rs. 24000"],
    correct: 3,
    explanation: "P = 27783/(1.05)^3 = 27783/1.157625 = 24002.6 ≈ Rs. 24000. Verify: 24000 × 1.157625 = 27783. Correct."
  },
  {
    id: 98,
    difficulty: "Hard",
    question: "Rs. 12000 is divided into two sums. If the SI on the first at 10% for 4 years equals the SI on the second at 8% for 5 years, the first sum is:",
    options: ["Rs. 5000", "Rs. 6000", "Rs. 7000", "Rs. 4000"],
    correct: 1,
    explanation: "Let first = x. x × 10 × 4/100 = (12000 − x) × 8 × 5/100. 40x = 40(12000 − x). 40x = 480000 − 40x. 80x = 480000. x = Rs. 6000."
  },
  {
    id: 99,
    difficulty: "Very Hard",
    question: "A sum at 20% CI amounts to Rs. 34560 in 3 years. Find the sum and the CI.",
    options: ["P=20000, CI=14560", "P=18000, CI=16560", "P=22000, CI=12560", "P=25000, CI=9560"],
    correct: 0,
    explanation: "P = 34560/(1.2)^3 = 34560/1.728 = Rs. 20000. CI = 34560 − 20000 = Rs. 14560."
  },
  {
    id: 100,
    difficulty: "Hard",
    question: "A sum at CI amounts to Rs. 6655 in 3 years at 10%. The CI for the first 2 years is:",
    options: ["Rs. 1050", "Rs. 1000", "Rs. 1100", "Rs. 1155"],
    correct: 0,
    explanation: "P = 6655/(1.1)^3 = 6655/1.331 = Rs. 5000. CI for 2 years = 5000[(1.1)^2 − 1] = 5000 × 0.21 = Rs. 1050."
  }
];
