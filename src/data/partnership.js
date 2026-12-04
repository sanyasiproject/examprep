export const theory = [
  {
    title: "What is a Partnership",
    content: `A **partnership** is a business run by two or more people who put in money (**capital**) and agree to share the **profit** or **loss**.

The single idea behind every question: each partner's share of profit is proportional to how much money they kept in the business and for how long.

- **Profit ∝ Capital × Time**
- If all partners invest for the same time, profit is shared only in the ratio of capitals.
- If all partners invest the same capital, profit is shared only in the ratio of times.

**Loss** is shared in exactly the same ratio as profit.

**Mini-example:** A puts in 20000 and B puts in 30000 for one year. Profit ratio = 20000 : 30000 = 2 : 3. On a profit of 10000, A gets 4000 and B gets 6000.`
  },
  {
    title: "Simple vs Compound Partnership",
    content: `**Simple partnership:** all partners invest for the **same period**. Profit ratio = ratio of capitals.

**Compound partnership:** partners invest for **different periods** (someone joins late or leaves early). Profit ratio = ratio of (capital × months).

The product capital × months is called the **effective capital** or **monthly capital**. Think of it as "rupee-months".

- A joins at the start: time = 12 months.
- B joins after 3 months: time = 12 − 3 = 9 months.
- C leaves after 5 months: time = 5 months.

**Exam trap:** "joins after 4 months" means 8 months in a 12-month year, not 4. Always convert to time actually invested.

**Mini-example:** A invests 12000 for 12 months, B invests 18000 for 6 months. Effective capitals = 144000 : 108000 = 4 : 3.`
  },
  {
    title: "Working and Sleeping Partners",
    content: `A **working partner** manages the business. A **sleeping partner** only puts in money.

The working partner is often paid first for the work, then the rest is split. The question will say this as:

- a fixed **salary** (for example 2000 per month), or
- a **commission** of x% of the profit.

**Order of steps:**
- Take the salary or commission out of the total profit first.
- Split the **remaining profit** in the ratio of effective capitals.
- Working partner's total = salary/commission + his share of the remainder.

**Exam trap:** do not split the full profit first and then add the salary on top. The salary always comes out before the split.

**Mini-example:** Profit 20000, working partner gets 10% commission = 2000. The remaining 18000 is split in the capital ratio.`
  },
  {
    title: "Change in Capital During the Year",
    content: `When a partner adds or withdraws money partway through the year, break his investment into **time slabs** and add the effective capital of each slab.

**Effective capital** = C1 × t1 + C2 × t2 + …

- Withdrawal of W after t months: (C × t) + (C − W) × (12 − t)
- Addition of D after t months: (C × t) + (C + D) × (12 − t)

**Shortcut:** write a small table with one column per partner and one row per slab. Add each column, then cancel common factors (like 1000 or 10000) before forming the ratio.

**Exam trap:** when one partner changes capital, the others still count their full time with their original capital.

**Mini-example:** A starts with 30000 and withdraws 10000 after 4 months. Effective capital = 30000 × 4 + 20000 × 8 = 120000 + 160000 = 280000.`
  },
  {
    title: "Reverse Questions: Finding Capital or Time",
    content: `Many SSC questions give the **profit ratio** and ask for capital or time.

Since Profit = Capital × Time:

- **Capital ratio** = (P1/T1) : (P2/T2) : (P3/T3)
- **Time ratio** = (P1/C1) : (P2/C2) : (P3/C3)

**Shortcut:** divide each profit term by the matching known term, then clear fractions by multiplying with the LCM.

**Exam trap:** students often multiply instead of divide. If profit and time are given, capital = profit ÷ time.

**Mini-example:** Profits are in 2 : 3 and times are in 4 : 3. Capital ratio = 2/4 : 3/3 = 1/2 : 1 = 1 : 2.`
  },
  {
    title: "Quick Tricks and Common Traps",
    content: `**Tricks that save time in SSC and Bank exams:**

- Cancel zeros and common factors early. 45000 : 60000 is just 3 : 4.
- If one partner's share is asked, find only that part: share = profit × (his ratio term / sum of terms).
- If the difference of two shares is given, divide it by the difference of their ratio terms to get one unit.
- When a partner's share is given, one unit = his share ÷ his ratio term.

**Common traps:**

- Mixing up "joins after x months" (time = 12 − x) with "leaves after x months" (time = x).
- Forgetting to remove the salary or commission before splitting.
- Using years for one partner and months for another. Keep one unit.
- Interest on capital (if mentioned) is paid before profit is split, just like salary.

**Mini-example:** Ratio 5 : 3, A gets 1200 more than B. One unit = 1200 ÷ (5 − 3) = 600, so total profit = 600 × 8 = 4800.`
  }
];

export const formulas = [
  { name: "Basic profit rule", formula: "Profit ∝ Capital × Time", note: "Holds for every partner; loss is shared the same way." },
  { name: "Simple partnership", formula: "P1 : P2 = C1 : C2", note: "Use when all partners invest for the same period." },
  { name: "Equal capitals", formula: "P1 : P2 = T1 : T2", note: "Use when capitals are equal but times differ." },
  { name: "Compound partnership", formula: "P1 : P2 : P3 = C1×T1 : C2×T2 : C3×T3", note: "Use when partners join or leave at different times." },
  { name: "Partner's share", formula: "Share = Total profit × (his ratio term ÷ sum of ratio terms)", note: "Find only the share asked; no need to compute all." },
  { name: "Time after joining late", formula: "T = 12 − (months after which he joined)", note: "For a one-year period; adjust 12 for other periods." },
  { name: "Change of capital", formula: "Effective capital = C1×t1 + C2×t2 + …", note: "Split into slabs whenever capital is added or withdrawn." },
  { name: "Capital from profit and time", formula: "C1 : C2 = (P1/T1) : (P2/T2)", note: "Divide profit by time; clear fractions with LCM." },
  { name: "Time from profit and capital", formula: "T1 : T2 = (P1/C1) : (P2/C2)", note: "Divide profit by capital." },
  { name: "Working partner", formula: "Working partner's total = Salary or commission + share of (Profit − Salary or commission)", note: "Always deduct the salary or commission before the split." },
  { name: "Unit from difference", formula: "1 unit = Difference of shares ÷ Difference of ratio terms", note: "Quick way to get total profit when a difference is given." }
];

export const sampleQuestions = [
  {
    id: 1,
    question: "Ravi and Sohan start a shop with capitals of Rs 24,000 and Rs 36,000 for the same period. Out of a profit of Rs 15,000, what is Sohan's share?",
    solution: "Same period, so profit ratio = capital ratio.\nRatio = 24000 : 36000 = 2 : 3.\nSohan's share = 15000 × 3/5 = 9000.",
    answer: "Rs 9,000",
    difficulty: "Easy"
  },
  {
    id: 2,
    question: "P invests Rs 15,000 for 12 months and Q invests Rs 20,000 for 8 months. If the total profit is Rs 8,500, find the share of each.",
    solution: "Effective capitals: P = 15000 × 12 = 180000, Q = 20000 × 8 = 160000.\nRatio = 180000 : 160000 = 9 : 8.\nP's share = 8500 × 9/17 = 4500.\nQ's share = 8500 × 8/17 = 4000.",
    answer: "P = Rs 4,500, Q = Rs 4,000",
    difficulty: "Easy"
  },
  {
    id: 3,
    question: "A starts a business with Rs 40,000. B joins after 4 months with Rs 60,000 and C joins after 7 months with Rs 72,000. At the end of the year the profit is Rs 33,000. Find the share of each.",
    solution: "Times: A = 12 months, B = 12 − 4 = 8 months, C = 12 − 7 = 5 months.\nEffective capitals: A = 40000 × 12 = 480000, B = 60000 × 8 = 480000, C = 72000 × 5 = 360000.\nRatio = 480 : 480 : 360 = 4 : 4 : 3.\nOne unit = 33000 ÷ 11 = 3000.\nA = 12000, B = 12000, C = 9000.",
    answer: "A = Rs 12,000, B = Rs 12,000, C = Rs 9,000",
    difficulty: "Medium"
  },
  {
    id: 4,
    question: "M and N invest Rs 50,000 and Rs 30,000 in a business for one year. M is the working partner and gets 10% of the profit as commission; the rest is shared in the ratio of capitals. If the total profit is Rs 48,000, how much does M get in all?",
    solution: "Commission to M = 10% of 48000 = 4800.\nRemaining profit = 48000 − 4800 = 43200.\nCapital ratio = 50000 : 30000 = 5 : 3.\nM's share of remainder = 43200 × 5/8 = 27000.\nN's share = 43200 × 3/8 = 16200.\nM's total = 4800 + 27000 = 31800.",
    answer: "Rs 31,800",
    difficulty: "Medium"
  },
  {
    id: 5,
    question: "X and Y start a business with Rs 30,000 and Rs 45,000. After 4 months, X withdraws Rs 10,000 and Y adds Rs 15,000. Out of a yearly profit of Rs 23,500, find X's share.",
    solution: "X: 30000 × 4 + 20000 × 8 = 120000 + 160000 = 280000.\nY: 45000 × 4 + 60000 × 8 = 180000 + 480000 = 660000.\nRatio = 280000 : 660000 = 14 : 33.\nX's share = 23500 × 14/47 = 7000.",
    answer: "Rs 7,000",
    difficulty: "Medium"
  },
  {
    id: 6,
    question: "Three partners share profit in the ratio 5 : 6 : 8. Their periods of investment are in the ratio 5 : 4 : 2. Find the ratio of their capitals.",
    solution: "Profit = Capital × Time, so Capital = Profit ÷ Time.\nCapital ratio = 5/5 : 6/4 : 8/2 = 1 : 3/2 : 4.\nMultiply by 2: 2 : 3 : 8.",
    answer: "2 : 3 : 8",
    difficulty: "Hard"
  }
];

export const practiceQuestions = [
  {
    "id": 1,
    "question": "₹7,786 is divided among A, B and C in such a manner that the ratio of the amount of A to that of B is 3 : 4 and the ratio of the amount of B to that of C is 12 : 13. The amount of money received by B is:",
    "options": [
      "₹7,138",
      "₹2,977",
      "₹2,748",
      "₹5,038"
    ],
    "correct": 2,
    "answer": "₹2,748",
    "solution": "A : B = 3 : 4 = 9 : 12 and B : C = 12 : 13.\nSo A : B : C = 9 : 12 : 13, total 34 parts.\nOne part = 7786 ÷ 34 = 229.\nB's share = 12 × 229 = ₹2,748.",
    "exam": "CHSL Tier II - 10 Jan 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 2,
    "question": "P and Q invested in a business with an investment ratio of 4 : 9. Q invested an additional amount of Rs 5,000 then the ratio of investments of P and Q will be 2 : 5. What was the amount invested by P (in Rs)?",
    "options": [
      "18,000",
      "20,000",
      "22,000",
      "24,000"
    ],
    "correct": 1,
    "answer": "20,000",
    "solution": "Let P = 4x and Q = 9x.\nAfter Q adds 5000: 4x/(9x + 5000) = 2/5.\n20x = 18x + 10000, so x = 5000.\nP's investment = 4 × 5000 = Rs 20,000.",
    "exam": "CHSL - 2 July 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 3,
    "question": "Ajay and Vijay come together to invest in a partnership. Ajay invested Rs. 5000 for a year, and Vijay invested Rs. 2500 for x months. If the share of their profit is 4 : 3 then find the value of x.",
    "options": [
      "24",
      "15",
      "12",
      "18"
    ],
    "correct": 3,
    "answer": "18",
    "solution": "Profit ratio = capital × time.\nAjay : Vijay = (5000 × 12) : (2500 × x) = 4 : 3.\n60000 × 3 = 4 × 2500x, so 180000 = 10000x.\nx = 18 months.",
    "exam": "CPO - 27 Jun 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 4,
    "question": "A and B started a business with an investment of Rs. 2500 each. After 8 months, A withdraws 20% of the investment and B adds Rs. 500 to its investment. At the end of the year, the profit share of A is Rs.1400. Find the profit share of B.",
    "options": [
      "Rs. 1200",
      "Rs.1100",
      "Rs. 1600",
      "Rs.1400"
    ],
    "correct": 2,
    "answer": "Rs. 1600",
    "solution": "A: 2500 for 8 months, then 2000 (after 20% withdrawal) for 4 months = 20000 + 8000 = 28000.\nB: 2500 for 8 months, then 3000 for 4 months = 20000 + 12000 = 32000.\nA : B = 28000 : 32000 = 7 : 8.\nB's share = 1400 × 8/7 = Rs. 1600.",
    "exam": "CPO - 28 Jun 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 5,
    "question": "A and B entered into a partnership with their investment in the ratio of 3 : 4 and invested for 18 months and 15 months respectively. Out of the total profit, 20% of the profit goes to charity and the remaining profit is shared based on their profit ratio. If the profit obtained by A is Rs. 1800, then find the total profit.",
    "options": [
      "Rs. 4270",
      "Rs. 4200",
      "Rs. 4000",
      "Rs. 4750"
    ],
    "correct": 3,
    "answer": "Rs. 4750",
    "solution": "A : B = (3 × 18) : (4 × 15) = 54 : 60 = 9 : 10.\nDistributed profit = 1800 × 19/9 = 3800.\nThis is 80% of the total (20% went to charity).\nTotal profit = 3800 × 100/80 = Rs. 4750.",
    "exam": "CPO - 27 Jun 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 6,
    "question": "A sum of ₹17,600 was divided between Jeevan, Praveen, and Kanan, such that the ratio of the sums received by Jeevan and Praveen was 5 : 8, while the ratio of the sums received by Praveen and Kanan was 3 : 2. How much money did Jeevan receive as his share?",
    "options": [
      "₹4,850",
      "₹4,750",
      "₹4,800",
      "₹4,900"
    ],
    "correct": 2,
    "answer": "₹4,800",
    "solution": "J : P = 5 : 8 = 15 : 24 and P : K = 3 : 2 = 24 : 16.\nJ : P : K = 15 : 24 : 16, total 55 parts.\nOne part = 17600 ÷ 55 = 320.\nJeevan gets 15 × 320 = ₹4,800.",
    "exam": "CPO - 28 Jun 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 7,
    "question": "A and B started a business and the investment of A is Rs.1000 more than that of B. After 6 months, C also joined them with an investment of Rs. 5000. At the end of the year, the ratio of the profit share of A, B, and C is 8 : 6 : 5. Find the investment of B.",
    "options": [
      "Rs. 4000",
      "Rs. 3000",
      "Rs. 2000",
      "Rs. 1500"
    ],
    "correct": 1,
    "answer": "Rs. 3000",
    "solution": "Let B = a, so A = a + 1000; C = 5000 for 6 months.\nCapital-months: A = 12(a + 1000), B = 12a, C = 5000 × 6 = 30000.\nB : C = 6 : 5, so 12a/30000 = 6/5.\n12a = 36000, a = 3000.\nCheck: 48000 : 36000 : 30000 = 8 : 6 : 5. B invested Rs. 3000.",
    "exam": "GD Con - 29 Feb 2024 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 8,
    "question": "A starts a business with ₹75,000 and B joins the business 5 months later with an investment of ₹80,000. After 1 year, they earn a profit of ₹4,08,800. Find the share of A and B (in ₹).",
    "options": [
      "2,52,000 and 1,56,800",
      "2,50,000 and 1,58,800",
      "2,48,000 and 1,60,800",
      "2,49,500 and 1,59,300"
    ],
    "correct": 0,
    "answer": "2,52,000 and 1,56,800",
    "solution": "A invests for 12 months, B for 12 − 5 = 7 months.\nA : B = 75000 × 12 : 80000 × 7 = 900000 : 560000 = 45 : 28.\nOne part = 408800 ÷ 73 = 5600.\nA = 45 × 5600 = ₹2,52,000; B = 28 × 5600 = ₹1,56,800.",
    "exam": "CGL Tier II - 7 March 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 9,
    "question": "Two friends A and B started a business by investing ₹1,50,000 and ₹2,50,000, respectively. They agreed to distribute their earnings in the same ratio as their investments. After a year, the profit earned was ₹6,00,000. Each of them added ₹50,000 to their respective profits and invested in a different project. If this project gave a yield of ₹4,20,000, then A's share in the profit is:",
    "options": [
      "₹2,35,000",
      "₹1,65,000",
      "₹1,97,000",
      "₹1,84,000"
    ],
    "correct": 1,
    "answer": "₹1,65,000",
    "solution": "First profit split 150000 : 250000 = 3 : 5.\nA gets 3/8 × 600000 = 2,25,000; B gets 3,75,000.\nNew investments: A = 2,25,000 + 50,000 = 2,75,000; B = 3,75,000 + 50,000 = 4,25,000.\nNew ratio = 275 : 425 = 11 : 17.\nA's share of 4,20,000 = 11/28 × 420000 = ₹1,65,000.",
    "exam": "CGL Tier II - 26 Oct 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 10,
    "question": "A and B jointly start a business. The investment of A is equal to seven times the investment of B. Find the share of A (in ₹) in the annual profit of ₹2,75,000.",
    "options": [
      "2,40,625",
      "2,45,625",
      "2,42,365",
      "2,41,225"
    ],
    "correct": 0,
    "answer": "2,40,625",
    "solution": "A : B = 7 : 1, total 8 parts.\nOne part = 275000 ÷ 8 = 34375.\nA's share = 7 × 34375 = ₹2,40,625.",
    "exam": "CHSL Tier II - 26 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 11,
    "question": "A and B enter into a partnership with ₹25,000 and ₹50,000, respectively, in a company for a year. After 7 months, C gets into a partnership with them with ₹30,000 and A withdraws his contribution after 9 months. What would be C's share in the profit, assuming a total profit of ₹3,900 at the end of the year?",
    "options": [
      "₹1,000",
      "₹600",
      "₹800",
      "₹1,200"
    ],
    "correct": 1,
    "answer": "₹600",
    "solution": "A invests for 9 months, B for 12 months, C for 12 − 7 = 5 months.\nA : B : C = 25000 × 9 : 50000 × 12 : 30000 × 5 = 225000 : 600000 : 150000 = 3 : 8 : 2.\nTotal 13 parts.\nC's share = 3900 × 2/13 = ₹600.",
    "exam": "CHSL Tier II - 2 Nov 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 12,
    "question": "A is a working partner and B is a sleeping partner in a business. A invested Rs 30000 and B invested Rs 50,000. A receives 20% of the profit for managing the business and the rest is divided in proportion to their capital. What does B get out of the profit of Rs 10,000?",
    "options": [
      "Rs 5500",
      "Rs 5000",
      "Rs 4500",
      "Rs 4000"
    ],
    "correct": 1,
    "answer": "Rs 5000",
    "solution": "A takes 20% for managing: 20% of 10000 = 2000.\nRemaining profit = 10000 − 2000 = 8000.\nCapital ratio A : B = 30000 : 50000 = 3 : 5.\nB's share = 5/8 × 8000 = Rs 5000.",
    "exam": "CHSL - 02 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 13,
    "question": "Kapil initiated a business with an investment of ₹30,00,000 in April 2022. After six months, his friend Kunal joined him with an investment of ₹25,00,000. In February 2023 Kapil's Ex-Class fellow Saloni also invested an amount equal to the total investment made by the earlier two partners. In what ratio will the profit earned after 3 years from the date on which Kapil initiated the business be distributed?",
    "options": [
      "332 : 200 : 50",
      "108 : 75 : 143",
      "432 : 300 : 55",
      "432 : 400 : 55"
    ],
    "correct": 1,
    "answer": "108 : 75 : 143",
    "solution": "The 3-year period runs April 2022 to April 2025 = 36 months.\nKapil: 30,00,000 for 36 months; Kunal joins 6 months later: 25,00,000 for 30 months.\nSaloni joins Feb 2023 (10 months in) with 55,00,000 for 26 months.\nRatio = 30 × 36 : 25 × 30 : 55 × 26 = 1080 : 750 : 1430.\nDivide by 10: 108 : 75 : 143.",
    "exam": "CHSL - 02 Aug 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 14,
    "question": "Anam and Bikash invest in a business in the ratio 3 : 2. If in a particular month, Anam gets 3,840 as profit, the total profit is:",
    "options": [
      "5,800",
      "6,300",
      "6,550",
      "6,400"
    ],
    "correct": 3,
    "answer": "6,400",
    "solution": "Profit ratio Anam : Bikash = 3 : 2, so total = 5 units.\nAnam's 3 units = Rs 3,840, so 1 unit = 3840/3 = Rs 1,280.\nTotal profit = 5 × 1280 = Rs 6,400.",
    "exam": "CHSL - 04 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 15,
    "question": "Mohan and Sohan invested Rs. 3,000 and Rs. 4,000, respectively, in a property, and after 6 months, Sohan withdrew. If at the end of the year, their profit is Rs. 540, then what is the profit earned by Mohan?",
    "options": [
      "Rs.288",
      "Rs.324",
      "Rs.344",
      "Rs.296"
    ],
    "correct": 1,
    "answer": "Rs.324",
    "solution": "Mohan's capital-months = 3000 × 12 = 36000.\nSohan's capital-months = 4000 × 6 = 24000.\nProfit ratio Mohan : Sohan = 36000 : 24000 = 3 : 2.\nMohan's share = 540 × 3/5 = Rs 324.",
    "exam": "GD Con - 16 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 16,
    "question": "Three partners A, B, and C started a business and decided to share the profit in the ratio 2 : 3 : 5, respectively. If the share of B is Rs.7,50,000, then calculate the total profit.",
    "options": [
      "Rs.24,00,000",
      "Rs.20,00,000",
      "Rs.25,00,000",
      "Rs.27,00,000"
    ],
    "correct": 2,
    "answer": "Rs.25,00,000",
    "solution": "Profit ratio A : B : C = 2 : 3 : 5; write shares as 2x, 3x, 5x.\nB's share 3x = 7,50,000, so x = 2,50,000.\nTotal profit = 10x = Rs 25,00,000.",
    "exam": "GD Con - 1 Feb 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 17,
    "question": "In a particular year, the average monthly expenditure of Vipin was ₹6,250 during the first 4 months, ₹6,500 during the next 4 months, and ₹x during the remaining months of the year. If his total savings in the year were ₹15,000 and his monthly salary was ₹9,600, then find the value of x.",
    "options": [
      "₹12,000",
      "₹12,750",
      "₹13,000",
      "₹12,300"
    ],
    "correct": 3,
    "answer": "₹12,300",
    "solution": "Yearly salary = 9600 × 12 = Rs 1,15,200.\nYearly expenditure = income − savings = 115200 − 15000 = Rs 1,00,200.\nExpenditure is also 6250 × 4 + 6500 × 4 + 4x = 51000 + 4x.\n51000 + 4x = 100200, so 4x = 49200.\nx = Rs 12,300.",
    "exam": "GD Con - 25 Jan 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 18,
    "question": "If Ram, Robert, and Rahim started a firm by investing ₹50,000, ₹30,000, and ₹40,000 respectively for the same period, then the ratio of the share of Rahim to that of Robert is ______, out of the profit of ₹18,000.",
    "options": [
      "3 : 4",
      "2 : 3",
      "4 : 3",
      "4 : 5"
    ],
    "correct": 2,
    "answer": "4 : 3",
    "solution": "Investments 50000 : 30000 : 40000 = 5 : 3 : 4 (same period), so profits are 5x, 3x, 4x.\n5x + 3x + 4x = 18000, so x = 1500.\nRahim's profit = 4x = 6000; Robert's profit = 3x = 4500.\nRatio = 6000 : 4500 = 4 : 3.",
    "exam": "GD Con - 30 Jan 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 19,
    "question": "The ratio of the investments of A and B in a business is 7 : 5, and the ratio of their profits at the end of a year is 2 : 5. If A invested the money for 6 months, then for how much time (in months) has B invested his money?",
    "options": [
      "12",
      "21",
      "24",
      "18"
    ],
    "correct": 1,
    "answer": "21",
    "solution": "Profit share ∝ investment × time.\nLet investments of A and B be 7x and 5x, profits 2y and 5y, and B's period a months.\nFor A: 7x × 6 = 2y, so x/y = 2/42 = 1/21.\nFor B: 5x × a = 5y, so x/y = 1/a.\nEquating: 1/a = 1/21, so a = 21 months.",
    "exam": "CGL Tier II - 3 Feb 2022",
    "difficulty": "Medium"
  },
  {
    "id": 20,
    "question": "A, B, and C invested Rs 40,000, Rs 48,000, and Rs 80,000, respectively, for a business at the start of a year. After six months, for the remaining time of the year, A added Rs 4,000, B added Rs 4,000 and C withdrew Rs 4,000 every month. If the total profit is Rs 6,72,000, then what is C's share (in Rs)?",
    "options": [
      "1,96,750",
      "1,80,480",
      "2,11,200",
      "2,80,320"
    ],
    "correct": 3,
    "answer": "2,80,320",
    "solution": "Work in thousands of rupees and add up the monthly capital.\nA: 40 × 12 + 4 + 8 + 12 + 16 + 20 + 24 = 564.\nB: 48 × 12 + 4 + 8 + 12 + 16 + 20 + 24 = 660.\nC: 80 × 12 − 4 − 8 − 12 − 16 − 20 − 24 = 876.\nRatio 564 : 660 : 876, total 2100.\nC's share = (876/2100) × 6,72,000 = Rs 2,80,320.",
    "exam": "CGL - 12 April 2022 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 21,
    "question": "A, B and C start a business. A invests 33(1/3)% of the total capital, B invests 25% of the remaining, and C, the rest. If the total profit at the end of the year is Rs 2,19,000, then A's share (in Rs):",
    "options": [
      "65,000",
      "71,000",
      "73,000",
      "79,000"
    ],
    "correct": 2,
    "answer": "73,000",
    "solution": "Let the total capital be 300 units.\nA invests 1/3 of 300 = 100 units.\nB invests 1/4 of the remaining 200 = 50 units; C invests 300 − 150 = 150 units.\nRatio A : B : C = 100 : 50 : 150 = 2 : 1 : 3 (total 6).\n6 units = 2,19,000, so 1 unit = 36,500.\nA's share = 2 × 36500 = Rs 73,000.",
    "exam": "CGL - 13 April 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 22,
    "question": "A and B start a business. A invests 33(1/3)% of the total capital and B invests the remaining. If the total profit at the end of a year is ₹1,62,000, then B's share (in Rs.) is:",
    "options": [
      "108000",
      "112000",
      "120000",
      "54000"
    ],
    "correct": 0,
    "answer": "108000",
    "solution": "Let total capital be 300; A invests 1/3 of it = 100.\nB invests 300 − 100 = 200.\nRatio A : B = 1 : 2 (total 3 parts).\n3 parts = 1,62,000, so 1 part = 54,000.\nB's share = 2 × 54000 = Rs 1,08,000.",
    "exam": "CGL - 12 April 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 23,
    "question": "A, B, and C start a business. A invests 33(1/3)% of the total capital, B invests 25% of the remaining, and C invests the rest. If the total profit at the end of the year is Rs 186000, then A's share of the profit (in Rs) is:",
    "options": [
      "62000",
      "64000",
      "61000",
      "59000"
    ],
    "correct": 0,
    "answer": "62000",
    "solution": "Let total investment be 6x.\nA = 33 1/3% of 6x = 2x.\nB = 25% of the rest (4x) = x; C = 6x − 3x = 3x.\nProfit ratio = 2x : x : 3x, total 6x = 1,86,000, so x = 31,000.\nA's share = 2x = Rs 62,000.",
    "exam": "CGL - 13 April 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 24,
    "question": "Three partners shared the profit in a business in the proportion of 9 : 8 : 11. They invested their capital for 4 months, 6 months, and 18 months, respectively. What is the ratio of their capitals?",
    "options": [
      "27 : 16 : 66",
      "81 : 16 : 66",
      "81 : 48 : 22",
      "27 : 48 : 22"
    ],
    "correct": 2,
    "answer": "81 : 48 : 22",
    "solution": "Given 4P : 6Q : 18R = 9 : 8 : 11.\n4P = 9 gives P = 9/4; 6Q = 8 gives Q = 8/6; 18R = 11 gives R = 11/18.\nMultiply each by 36 (LCM of 4, 6, 18).\nP : Q : R = 81 : 48 : 22.",
    "exam": "CGL - 20 April 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 25,
    "question": "Person A started a business by investing Rs 65,000. After a few months, B joined him by investing Rs 50,000. Three months after the joining of B, C joined the two with an investment of Rs 55,000. At the end of the year, A got 50% of the profit as his share. For how many months did A alone finance the business?",
    "options": [
      "4",
      "2",
      "5",
      "3"
    ],
    "correct": 3,
    "answer": "3",
    "solution": "Let A work alone for x months; then B invests for (12 − x) months and C (joining 3 months after B) for (9 − x) months.\nRatio = 65000 × 12 : 50000 × (12 − x) : 55000 × (9 − x).\nDivide by 5000: 156 : (120 − 10x) : (99 − 11x); total = 375 − 21x.\nA gets half: 156/(375 − 21x) = 1/2.\n312 = 375 − 21x, so 21x = 63 and x = 3 months.",
    "exam": "CGL - 21 April 2022 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 26,
    "question": "Three partners X, Y, and Z started their business by investing Rs 40,000, Rs 38,000, and Rs 30,000, respectively. After 6 months, X and Z made additional investments of Rs 20,000 and Rs 15,000 respectively, whereas Y withdrew Rs 8,000. Find the share of Y (in Rs) in the total profit of Rs 38,880 made at the end of the year.",
    "options": [
      "10,950",
      "10,880",
      "9,800",
      "10,200"
    ],
    "correct": 1,
    "answer": "10,880",
    "solution": "X: 40000 × 6 + 60000 × 6 = 6,00,000.\nY: 38000 × 6 + 30000 × 6 = 4,08,000.\nZ: 30000 × 6 + 45000 × 6 = 4,50,000.\nRatio = 600 : 408 : 450 = 100 : 68 : 75 (total 243).\nY's share = 38880 × 68/243 = Rs 10,880.",
    "exam": "CGL - 21 April 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 27,
    "question": "Sunil and Gopal are business partners. Sunil invests Rs. 20,000 for 9 months and Gopal invests Rs. 30,000 for 12 months. Find Sunil's share of the profit of Rs. 60,000.",
    "options": [
      "Rs. 15000",
      "Rs. 18000",
      "Rs. 25000",
      "Rs. 20000"
    ],
    "correct": 3,
    "answer": "Rs. 20000",
    "solution": "Sunil: 20000 × 9 = 1,80,000.\nGopal: 30000 × 12 = 3,60,000.\nRatio S : G = 1 : 2 (total 3 parts).\n3 parts = 60,000, so Sunil's share = 60000/3 × 1 = Rs 20,000.",
    "exam": "NTPC - 18 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 28,
    "question": "Mohan invested Rs. 1,00,000 in a garment business. After a few months, Sohan joined him with Rs. 40000. At the end of the year the total profit was divided between them in a ratio of 3:1. After how many months did Sohan join the business?",
    "options": [
      "3",
      "2",
      "4",
      "5"
    ],
    "correct": 1,
    "answer": "2",
    "solution": "Mohan's capital-months = 1,00,000 × 12 = 12,00,000.\nLet Sohan invest Rs. 40,000 for x months: 40000x.\nProfit ratio 3 : 1, so 12,00,000 = 3 × 40000x = 120000x.\nx = 10 months.\nSohan joined after 12 − 10 = 2 months.",
    "exam": "NTPC - 16 April 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 29,
    "question": "Jalal, Amit, and Feroz enter into a partnership. Jalal invests 4 times as much as Amit, and Amit invests three-fourths of what Feroz invests. At the end of the financial year, the profit earned is Rs. 19,000. Find the share for Jalal.",
    "options": [
      "Rs. 15,000",
      "Rs. 12,000",
      "Rs. 13,000",
      "Rs. 10,000"
    ],
    "correct": 1,
    "answer": "Rs. 12,000",
    "solution": "Let Feroz invest x; Amit = (3/4)x; Jalal = 4 × (3/4)x = 3x.\nMultiply by 4: Feroz : Amit : Jalal = 4 : 3 : 12 (total 19).\nJalal's share = 19000 × 12/19 = Rs 12,000.",
    "exam": "NTPC - 12 April 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 30,
    "question": "Three friends A, B, and C invested in a business in a ratio of 3 : 2 : 6. After 6 months, C withdrew half his capital. If the total profit earned for the year is Rs. 53010. Find the profit earned by A Rs.)",
    "options": [
      "16740",
      "19740",
      "17740",
      "18740"
    ],
    "correct": 0,
    "answer": "16740",
    "solution": "Let capitals of A, B, C be 3x, 2x, 6x.\nA: 3x × 12 = 36x; B: 2x × 12 = 24x.\nC: 6x × 6 + 3x × 6 = 54x (half withdrawn after 6 months).\nRatio 36 : 24 : 54 = 6 : 4 : 9 (total 19).\n19 units = 53010, so 1 unit = 2790.\nA's profit = 6 × 2790 = Rs 16,740.",
    "exam": "UP SI - 25 Nov 2021 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 31,
    "question": "A, B, and C subscribe to a business of ₹50,000. B subscribes ₹6,000 more than C and A subscribes ₹2,000 more than B. What will be A's share of profit out of a total profit of ₹10,000?",
    "options": [
      "₹2,000",
      "₹2,500",
      "₹3,250",
      "₹4,000"
    ],
    "correct": 3,
    "answer": "₹4,000",
    "solution": "Let C subscribe x; B = x + 6000; A = x + 8000.\nx + (x + 6000) + (x + 8000) = 50000, so 3x = 36000 and x = 12000.\nA = 20000, B = 18000, C = 12000; ratio 10 : 9 : 6 (total 25).\nA's share = 10000 × 10/25 = Rs 4,000.",
    "exam": "UP SI - 25 Nov 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 32,
    "question": "Three partners A, B, and C invest a total sum of Rs.240000. At the end of the year A gets 15000 rupees, B gets 20000 rupees and C gets 25000 rupees as profit. How much amount is invested by A and C together? (In Rs.)",
    "options": [
      "170000",
      "160000",
      "190000",
      "180000"
    ],
    "correct": 1,
    "answer": "160000",
    "solution": "Profit ratio = investment ratio = 15000 : 20000 : 25000 = 3 : 4 : 5.\nInvestments are 3x, 4x, 5x with 12x = 2,40,000, so x = 20,000.\nA = 3x = 60,000 and C = 5x = 1,00,000.\nA and C together = Rs 1,60,000.",
    "exam": "UP SI - 2 Dec 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 33,
    "question": "Three friends A, B, and C invested in a business in a ratio of 8 : 5 : 6. After 6 months C withdrew half of his capital. Find the profit earned by C out of the total Rs.112000. (In Rs.)",
    "options": [
      "29000",
      "28800",
      "28900",
      "29100"
    ],
    "correct": 1,
    "answer": "28800",
    "solution": "A: 8x × 12 = 96x; B: 5x × 12 = 60x.\nC: 6x × 6 + 3x × 6 = 54x.\nRatio 96 : 60 : 54 = 16 : 10 : 9 (total 35).\nC's profit = 112000 × 9/35 = Rs 28,800.",
    "exam": "UP SI - 16 Nov 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 34,
    "question": "Three friends A, B, and C invested in a business in a ratio of 2 : 3 : 4. After 6 months, C withdrew half his capital. If the total profit earned for the year is Rs.110000 then find the profit earned by C. (In Rs.)",
    "options": [
      "42250",
      "41250",
      "43250",
      "44250"
    ],
    "correct": 1,
    "answer": "41250",
    "solution": "Let capitals be 2x, 3x, 4x.\nA: 2x × 12 = 24x; B: 3x × 12 = 36x.\nC: 4x × 6 + 2x × 6 = 36x.\nRatio 24 : 36 : 36 = 2 : 3 : 3 (total 8).\nC's profit = 110000 × 3/8 = Rs 41,250.",
    "exam": "UP SI - 13 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 35,
    "question": "Three partners, A, B, and C invest a total of Rs. 30000. At the end of the year, A gets 20400 rupees, B gets 25500 rupees, and C gets 30600 rupees as profit. How much is invested by A and C together? (In Rs.)",
    "options": [
      "23000",
      "21000",
      "20000",
      "22000"
    ],
    "correct": 2,
    "answer": "20000",
    "solution": "Same period, so investment ratio = profit ratio.\n20400 : 25500 : 30600 = 4 : 5 : 6 (total 15).\nA = 30000 × 4/15 = 8,000; C = 30000 × 6/15 = 12,000.\nA + C = Rs 20,000.",
    "exam": "UP SI - 13 Nov 2021 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 36,
    "question": "Ashok, Bharat, and Chand enter into a partnership. Ashok contributes one-third of the whole capital while Bharat contributes as much as Ashok and Chand contribute. If the profit at the end of the year is Rs. 96,000, how much would Chand receive? (in Rs.)",
    "options": [
      "42000",
      "16000",
      "28000",
      "14000"
    ],
    "correct": 1,
    "answer": "16000",
    "solution": "Let total capital = 3, so Ashok (A) = 1 and B + C = 2.\nBharat's capital = Ashok + Chand: B = 1 + C.\n1 + C + C = 2, so C = 0.5 and B = 1.5.\nRatio A : B : C = 1 : 1.5 : 0.5 = 2 : 3 : 1 (total 6).\nChand's profit = 96000 × 1/6 = Rs 16,000.",
    "exam": "UP SI - 17 Nov 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 37,
    "question": "Jothi started a business with Rs. 21,000 and was joined afterward by Boopathy with Rs. 84,000. After how many months did Boopathy join if the profits at the end of the year were divided equally?",
    "options": [
      "9",
      "4",
      "6",
      "5"
    ],
    "correct": 0,
    "answer": "9",
    "solution": "Let Boopathy join after x months, so he invests for (12 − x) months.\nEqual profit: 21000 × 12 = 84000 × (12 − x).\n12 − x = 252000/84000 = 3.\nx = 9 months.",
    "exam": "UP SI - 29 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 38,
    "question": "Manoj and Naveen started a partnership business, investing some amount in the ratio of 5: 6. Sekar joined them after six months with an amount equal to that of Naveen. In what proportion should the profit at the end of one year be distributed among Manoj, Naveen, and Sekar?",
    "options": [
      "5 : 3 : 6",
      "5 : 6 : 3",
      "6 : 3 : 5",
      "6 : 5 : 3"
    ],
    "correct": 1,
    "answer": "5 : 6 : 3",
    "solution": "Let Manoj and Naveen invest 5x and 6x; Sekar invests 6x for 6 months.\nManoj: 5x × 12 = 60x; Naveen: 6x × 12 = 72x; Sekar: 6x × 6 = 36x.\nRatio 60 : 72 : 36 = 5 : 6 : 3.",
    "exam": "UP SI - 20 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 39,
    "question": "Sruthi, Sandeep, and Amit enter into a partnership. Sruthi contributes one-third of the whole capital, while Sandeep contributes as much as Sruthi and Amit. If the profit at the end of the year is Rs. 1,20,000, how much would Amit receive? (In Rs.)",
    "options": [
      "19500",
      "20000",
      "21500",
      "25000"
    ],
    "correct": 1,
    "answer": "20000",
    "solution": "Let total capital be X and Amit's share Y.\nSruthi = X/3, so Sandeep + Amit = 2X/3; Sandeep = X/3 + Y.\nX/3 + Y + Y = 2X/3, so 2Y = X/3 and Y = X/6.\nSandeep = X/3 + X/6 = X/2.\nRatio Sruthi : Sandeep : Amit = X/3 : X/2 : X/6 = 2 : 3 : 1.\nAmit's profit = 120000 × 1/6 = Rs 20,000.",
    "exam": "UP SI - 1 Dec 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 40,
    "question": "Akash started a business with Rs.21,000 and was joined afterward by Bala with Rs.36,000. After how many months did Bala join if the profits at the end of the year are divided equally?",
    "options": [
      "4",
      "7",
      "5",
      "6"
    ],
    "correct": 2,
    "answer": "5",
    "solution": "Let Bala join after X months, investing for (12 − X) months.\nEqual profit: 21000 × 12 = 36000 × (12 − X).\n12 − X = 252000/36000 = 7.\nX = 5 months.",
    "exam": "UP SI - 21 Nov 2021 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 41,
    "question": "Abu and Dhana started a partnership business, investing some amount in the ratio of 4 : 3. Suman joined them after six months with an amount equal to Dhana. In what ratio should the profit at the end of one year be distributed among Abu, Dhana, and Suman?",
    "options": [
      "8 : 6 : 3",
      "6 : 3 : 8",
      "3 : 6 : 8",
      "8 : 3 : 6"
    ],
    "correct": 0,
    "answer": "8 : 6 : 3",
    "solution": "Abu and Dhana invest in the ratio 4 : 3; Suman invests the same as Dhana (3 parts).\nAbu and Dhana stay 12 months; Suman stays 12 − 6 = 6 months.\nRatio = 4 × 12 : 3 × 12 : 3 × 6 = 48 : 36 : 18.\nSimplified: 8 : 6 : 3.",
    "exam": "UP SI - 27 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 42,
    "question": "Giri started a business with Rs.35,000 and was joined afterward by Ganesh with Rs.60,000. After how many months did Ganesh join if the profits are equal at the end of the year?",
    "options": [
      "7",
      "4",
      "6",
      "5"
    ],
    "correct": 3,
    "answer": "5",
    "solution": "Let Ganesh join after n months, investing for (12 − n) months.\nEqual profit: 35000 × 12 = 60000 × (12 − n).\n420000 = 720000 − 60000n, so 60000n = 300000.\nn = 5.",
    "exam": "UP SI - 22 Nov 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 43,
    "question": "A and B started a business with investments of Rs.16000 and Rs.12000 respectively. after 5 months C joined with Rs. 15000. After 3 months of C's joining A withdrew, Rs.2000, and B withdrew Rs. 1000. If end of the one-year total profit share is Rs.8580. Find, the profit share of C.",
    "options": [
      "Rs. 2100",
      "Rs. 2450",
      "Rs. 2360",
      "Rs. 2260"
    ],
    "correct": 0,
    "answer": "Rs. 2100",
    "solution": "A: 16000 × 12 − 2000 × 4 = 1,84,000.\nB: 12000 × 12 − 1000 × 4 = 1,40,000.\nC: 15000 × 7 = 1,05,000.\nRatio 184 : 140 : 105 (total 429).\nC's share = 8580 × 105/429 = Rs 2,100.",
    "exam": "UP SI - 22 Nov 2021 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 44,
    "question": "A began a business with Rs. 75,000. B joins after some time with Rs. 37,500. After how many months did B join if the profits were shared in the ratio of 3 : 1 at the end of the year?",
    "options": [
      "4",
      "5",
      "6",
      "7"
    ],
    "correct": 0,
    "answer": "4",
    "solution": "Let B join after d months, investing for (12 − d) months.\n(75000 × 12) : (37500 × (12 − d)) = 3 : 1.\n900000 = 3 × 37500 × (12 − d) = 112500 × (12 − d).\n12 − d = 8, so d = 4 months.",
    "exam": "UP SI - 25 Nov 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 45,
    "question": "Varun, Ragav, and Nagesh enter into a partnership. Varun contributes one-third of the whole capital, while Ragav contributes as much as Varun and Nagesh contribute. If the profit at the end of the year is Rs. 1,02,000, how much would Nagesh receive? (In Rs.)",
    "options": [
      "28000",
      "17000",
      "16000",
      "18500"
    ],
    "correct": 1,
    "answer": "17000",
    "solution": "Let total capital = 3, so Varun = 1 and Ragav + Nagesh = 2.\nRagav = Varun + Nagesh = 1 + N.\n1 + N + N = 2, so N = 0.5 and Ragav = 1.5.\nRatio Varun : Ragav : Nagesh = 1 : 1.5 : 0.5 = 2 : 3 : 1 (total 6).\nNagesh's profit = 102000 × 1/6 = Rs 17,000.",
    "exam": "UP SI - 23 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 46,
    "question": "Vivek started a business with Rs 25,000 and was joined afterwards by Ramu with Rs 60,000. After how many months did Ramu join if the profits at the end of the year are divided equally?",
    "options": [
      "7",
      "6",
      "5",
      "4"
    ],
    "correct": 0,
    "answer": "7",
    "solution": "Let Ramu join after T months, investing for (12 − T) months.\nEqual profit: 25000 × 12 = 60000 × (12 − T).\n300000 = 720000 − 60000T, so 60000T = 420000.\nT = 7 months.",
    "exam": "UP SI - 25 Nov 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 47,
    "question": "A sum of Rs 8,200 was divided among A, B, and C in such a way that A has Rs 500 more than B, and C has Rs 300 more than A. How much was A's share ( in Rs)?",
    "options": [
      "2,300",
      "3,100",
      "2,000",
      "2,800"
    ],
    "correct": 3,
    "answer": "2,800",
    "solution": "Let A's share be x; B = x − 500; C = x + 300.\nx + (x − 500) + (x + 300) = 8200.\n3x − 200 = 8200, so 3x = 8400.\nA's share = Rs 2,800.",
    "exam": "CPO - 23 Nov 2020 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 48,
    "question": "A and B started a business investing amounts of Rs 92,500 and Rs 1,12,500, respectively. If B's share in the profit earned by them is Rs 9,000, what is the total profit ( in Rs) earned by them together?",
    "options": [
      "19,000",
      "21,240",
      "16,400",
      "20,000"
    ],
    "correct": 2,
    "answer": "16,400",
    "solution": "A : B = 92500 : 112500 = 37 : 45.\nB's 45 parts = 9000, so 1 part = 200.\nTotal profit = (37 + 45) × 200 = Rs 16,400.",
    "exam": "CPO - 23 Nov 2020 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 49,
    "question": "A, B, and C subscribe to a sum of Rs75,500 for a business. A subscribes Rs.3,500 more than B, and B subscribes Rs 4,500 more than C. Out of a total profit of Rs 45,300, how much ( in Rs) does A receive?",
    "options": [
      "12,600",
      "17,400",
      "15,000",
      "14,700"
    ],
    "correct": 1,
    "answer": "17,400",
    "solution": "Let C = x; B = x + 4500; A = x + 8000.\n3x + 12500 = 75500, so x = 21000.\nA = 29000, B = 25500, C = 21000; ratio 58 : 51 : 42 (total 151).\nA's share = 45300 × 58/151 = Rs 17,400.",
    "exam": "CPO - 25 Nov 2020 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 50,
    "question": "Umar and Avinash started a partnership with investments of Rs. 10,000 and Rs. 15,000, respectively but due to a financial emergency, the latter had to withdraw his investment after 8 months. In what ratio should the profit of the first twelve months be shared among the duo?",
    "options": [
      "3 : 2",
      "1 : 2",
      "2 : 3",
      "1 : 1"
    ],
    "correct": 3,
    "answer": "1 : 1",
    "solution": "Umar: 10000 × 12 = 1,20,000.\nAvinash: 15000 × 8 = 1,20,000.\nProfit ratio = 120000 : 120000 = 1 : 1.",
    "exam": "ALP - 9 Aug 2018 - Shift 1",
    "difficulty": "Easy"
  }
];

export const easyMcqQuestions = [];
export const mcqQuestions = [];
