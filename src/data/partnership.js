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
  },
  {
    "id": 51,
    "question": "A, B and C invested money in a business such that 2 times A's share, 4 times B's share and 6 times C's share are all equal. If they earned ₹44,000, find the share of A.",
    "options": [
      "₹12,000",
      "₹22,000",
      "₹24,000",
      "₹20,000"
    ],
    "correct": 2,
    "answer": "₹24,000",
    "solution": "2A = 4B = 6C → A : B : C = 1/2 : 1/4 : 1/6 = 6 : 3 : 2\nA's share = 6/11 × 44000 = ₹24,000",
    "exam": "CGL - 24 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 52,
    "question": "Three people, A, B and C, invest in a business in the ratio 2 : 3 : 5. It was decided that 9% of the profits will go to charity. If the total profit was ₹2,50,000, then find the share of C in the profit (in ₹).",
    "options": [
      "1,11,650",
      "1,13,750",
      "1,26,950",
      "1,21,850"
    ],
    "correct": 1,
    "answer": "1,13,750",
    "solution": "Profit left after charity = 91% of 2,50,000 = 2,27,500\nC's share = 5/10 × 2,27,500 = ₹1,13,750",
    "exam": "CGL - 26 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 53,
    "question": "A, B and C jointly started a business in which A invested ₹7,000 for 12 months, B invested ₹8,000 for 10 months and C invested ₹12,000 for 6 months. A was the working member, for which he received 20% of the profits as his remuneration. The total profit earned at the end of one year was ₹14,750. What is C's share (in ₹) in the profit?",
    "options": [
      "4,000",
      "3,600",
      "4,200",
      "2,950"
    ],
    "correct": 1,
    "answer": "3,600",
    "solution": "A's remuneration = 20% of 14750 = 2950; remaining = 11800\nRatio = 7000×12 : 8000×10 : 12000×6 = 84 : 80 : 72 = 21 : 20 : 18\nC's share = 18/59 × 11800 = ₹3,600",
    "exam": "CHSL Tier II - 18 Nov 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 54,
    "question": "Three partners P, Q and R invest ₹1,000, ₹1,200 and ₹1,500, respectively, in a business. What should be the share of Q if the total profit is ₹666?",
    "options": [
      "₹216",
      "₹275",
      "₹252",
      "₹284"
    ],
    "correct": 0,
    "answer": "₹216",
    "solution": "Ratio = 1000 : 1200 : 1500 = 10 : 12 : 15 (sum 37)\nQ's share = 666 × 12/37 = 18 × 12 = ₹216",
    "exam": "CHSL - 10 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 55,
    "question": "A, B and C started a business by investing ₹9,000, ₹18,000 and ₹21,000, respectively. If B's share in the profit earned by them is ₹759, then the total profit earned by them together is:",
    "options": [
      "₹2,808",
      "₹2,024",
      "₹2,504",
      "₹2,208"
    ],
    "correct": 1,
    "answer": "₹2,024",
    "solution": "Ratio = 9 : 18 : 21 = 3 : 6 : 7 (sum 16)\nB's 6 parts = 759 → 1 part = 126.5\nTotal = 16 × 126.5 = ₹2,024",
    "exam": "CHSL - 10 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 56,
    "question": "Three persons A, B and C invested some money in a business. The share of A is twice the share of B, and the share of B is thrice the share of C. After 1 year, they earned ₹6,000. Find the money A received.",
    "options": [
      "₹3,200",
      "₹3,000",
      "₹3,600",
      "₹3,500"
    ],
    "correct": 2,
    "answer": "₹3,600",
    "solution": "Let C = 1, then B = 3 and A = 6\nA : B : C = 6 : 3 : 1\nA gets 6/10 × 6000 = ₹3,600",
    "exam": "CHSL - 11 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 57,
    "question": "P, Q and R are partners and invest in a business. P invests 1/5th of total investments and Q invests 1/4th of the total investments. What is the ratio of investments of P, Q and R respectively?",
    "options": [
      "4 : 8 : 11",
      "4 : 5 : 11",
      "4 : 7 : 11",
      "4 : 5 : 9"
    ],
    "correct": 1,
    "answer": "4 : 5 : 11",
    "solution": "R's share = 1 − 1/5 − 1/4 = 11/20\nP : Q : R = 1/5 : 1/4 : 11/20 = 4/20 : 5/20 : 11/20\n= 4 : 5 : 11",
    "exam": "CHSL - 13 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 58,
    "question": "P invested Rs. 4000 for one year. Q joined him with an investment of Rs. 6000 after few months. If at the end of one year the ratio of profits of P and Q is 4 : 3, then Q joined after how many months?",
    "options": [
      "4 months",
      "3 months",
      "8 months",
      "6 months"
    ],
    "correct": 3,
    "answer": "6 months",
    "solution": "Let Q join after x months.\n(4000 × 12) : (6000 × (12 − x)) = 4 : 3\n48000 × 3 = 4 × 6000(12 − x) → 12 − x = 6\nx = 6 months",
    "exam": "CHSL - 14 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 59,
    "question": "X, Y and Z invested Rs.4,000, Rs.6,000 and Rs.8,000 respectively in a business. They invested the money for 3, 2 and 4 years respectively. If the total profit is Rs.56,000, then what is the share of Y in the profit?",
    "options": [
      "Rs.18,000",
      "Rs.12,000",
      "Rs.15,000",
      "Rs.9,000"
    ],
    "correct": 1,
    "answer": "Rs.12,000",
    "solution": "Capital × time: X = 12000, Y = 12000, Z = 32000\nRatio = 3 : 3 : 8, total 14 parts\nY's share = 3/14 × 56000 = Rs. 12000",
    "exam": "CHSL - 15 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 60,
    "question": "Anuj started a business by investing Rs.30,000. After 6 months Ajay joined him with a capital of Rs.45,000, and after 3 more months Ankit joined with a capital of Rs.60,000. At the end of the year, the profit is Rs.18,000. Find Anuj's share in the profit.",
    "options": [
      "Rs.6,000",
      "Rs.10,000",
      "Rs.12,000",
      "Rs.8,000"
    ],
    "correct": 3,
    "answer": "Rs.8,000",
    "solution": "Capital × months: Anuj 30000 × 12, Ajay 45000 × 6, Ankit 60000 × 3.\nRatio = 360 : 270 : 180 = 4 : 3 : 2.\nAnuj's share = 18000 × 4/9 = Rs.8,000.",
    "exam": "CHSL - 16 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 61,
    "question": "Nikhil and Neha invested capital in the ratio 5 : 4. The time Neha invested her money for was one year more than that invested by Nikhil. The ratio of their profits is in the ratio 6 : 5. Find the time Neha invested the money for.",
    "options": [
      "26 years",
      "23 years",
      "24 years",
      "25 years"
    ],
    "correct": 3,
    "answer": "25 years",
    "solution": "Let Nikhil's time = t, Neha's = t + 1\n5t : 4(t + 1) = 6 : 5\n25t = 24t + 24, so t = 24\nNeha's time = 25 years",
    "exam": "CHSL - 21 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 62,
    "question": "A and B enter into a partnership such that 5 times of A's investment is equal to 7 times of B's investment. If the total profit is Rs. 12000, then what is the share of A?",
    "options": [
      "Rs. 6300",
      "Rs. 7000",
      "Rs. 8000",
      "Rs. 7500"
    ],
    "correct": 1,
    "answer": "Rs. 7000",
    "solution": "5A = 7B, so A : B = 7 : 5\nA's share = 12000 × 7/12 = Rs. 7000",
    "exam": "MTS - 10 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 63,
    "question": "A and B started a business with Rs. 15000 and Rs. 30000 respectively. If A and B share profit in the ratio of 1 : 5 respectively, then what is the ratio of the time period of investment for A and B respectively?",
    "options": [
      "1 : 2",
      "2 : 5",
      "2 : 3",
      "2 : 7"
    ],
    "correct": 1,
    "answer": "2 : 5",
    "solution": "15000 × t1 : 30000 × t2 = 1 : 5\nt1 : 2t2 = 1 : 5\nt1 : t2 = 2 : 5",
    "exam": "MTS - 11 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 64,
    "question": "Arvind, Bilal, Carmen invest ₹49,000 towards a business. Arvind invests ₹5,000 more than Bilal and Bilal invests ₹4,000 more than Carmen. Out of a total profit of ₹98,000, how much does Bilal receive?",
    "options": [
      "₹34,400",
      "₹33,200",
      "₹30,500",
      "₹32,000"
    ],
    "correct": 3,
    "answer": "₹32,000",
    "solution": "Carmen = c, Bilal = c + 4000, Arvind = c + 9000\n3c + 13000 = 49000, c = 12000, Bilal = 16000\nBilal's share = 16000/49000 × 98000 = ₹32,000",
    "exam": "MTS - 11 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 65,
    "question": "Mayur and Aham enter into a partnership by making investments in the ratio 2 : 3. 10% of the total profit goes to charity. If Aham's share is ₹4,860, then what is the total profit (in ₹) earned?",
    "options": [
      "7,200",
      "9,000",
      "8,500",
      "11,000"
    ],
    "correct": 1,
    "answer": "9,000",
    "solution": "Profit shared = 90% of total P\nAham gets 3/5 of it: 0.9P × 3/5 = 0.54P\n0.54P = 4860, so P = ₹9,000",
    "exam": "MTS - 11 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 66,
    "question": "Three partners P, Q and R invested a total of Rs. 52,000 in a business. At the end of the year, P got Rs. 1430, Q got Rs. 1870 and R got Rs. 2420 as the share of profit. How much amount did Q invest in the business?",
    "options": [
      "Rs. 17000",
      "Rs. 20400",
      "Rs. 15300",
      "Rs. 18700"
    ],
    "correct": 0,
    "answer": "Rs. 17000",
    "solution": "Profit ratio = 1430 : 1870 : 2420 = 13 : 17 : 22 (sum 52).\nInvestment is in the same ratio.\nQ's investment = 52000 × 17/52 = Rs. 17000.",
    "exam": "MTS - 13 Jun 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 67,
    "question": "A, B and C started a business. A's capital is 7 times the capital of C and B's capital is 2 times the capital of A. If the profit is ₹7,920, then find the share of C (in ₹).",
    "options": [
      "350",
      "360",
      "365",
      "355"
    ],
    "correct": 1,
    "answer": "360",
    "solution": "Let C = x, then A = 7x and B = 14x.\nRatio A : B : C = 7 : 14 : 1, total 22 parts.\nC's share = 7920 ÷ 22 = ₹360",
    "exam": "MTS - 13 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 68,
    "question": "Three partners P, Q and R share profit such that 4 times of the P's share is equal to 5 times of the Q's share and equal to 8 times of the R's share. What is the ratio of the profits of P, Q and R respectively?",
    "options": [
      "12 : 8 : 7",
      "10 : 8 : 5",
      "14 : 7 : 9",
      "15 : 9 : 8"
    ],
    "correct": 1,
    "answer": "10 : 8 : 5",
    "solution": "Let 4P = 5Q = 8R = 40\nP = 10, Q = 8, R = 5\nRatio = 10 : 8 : 5",
    "exam": "MTS - 19 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 69,
    "question": "Swati starts a business with ₹4,200, and after 5 months, Bani joins Swati as her partner. After a year, the profit is divided among Swati and Bani in the ratio 2 : 5. What is Bani's contribution?",
    "options": [
      "₹18,000",
      "₹17,050",
      "₹19,000",
      "₹16,500"
    ],
    "correct": 0,
    "answer": "₹18,000",
    "solution": "Swati: 4200 × 12 = 50400; Bani: x × 7\n50400 : 7x = 2 : 5\n7x = 50400 × 5/2 = 126000\nx = ₹18,000",
    "exam": "MTS - 1 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 70,
    "question": "Rahul and Raman started a business by investing Rs.16000 and Rs.12000 respectively. After 4 months, Rahul left the business and Mohan joined the business by investing Rs.20000. At the end of the year, there was a profit of Rs.46000. What will be the share of Mohan in the profit?",
    "options": [
      "Rs.28700",
      "Rs.20000",
      "Rs 36800",
      "Rs.23400"
    ],
    "correct": 1,
    "answer": "Rs.20000",
    "solution": "Rahul: 16000 × 4 = 64000\nRaman: 12000 × 12 = 144000\nMohan: 20000 × 8 = 160000\nTotal = 368000\nMohan's share = 160000/368000 × 46000 = Rs. 20000",
    "exam": "MTS - 20 Jun 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 71,
    "question": "X, Y and Z enter into a partnership. X invests some money at the beginning. Y invests thrice the amount of X after 4 months and Z invest double the amount of Y after 9 months from the beginning. If the annual gain be Rs. 450000, then what is the share of Y?",
    "options": [
      "Rs. 200000",
      "Rs. 150000",
      "Rs. 100000",
      "Rs. 300000"
    ],
    "correct": 0,
    "answer": "Rs. 200000",
    "solution": "Let X invest x for 12 months = 12x\nY: 3x for 8 months = 24x; Z: 6x for 3 months = 18x\nRatio = 12 : 24 : 18 = 2 : 4 : 3\nY's share = 4/9 × 450000 = Rs. 200000",
    "exam": "MTS - 8 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 72,
    "question": "A and B entered a partnership for 5 years. At the start of the business, they invested ₹36,000 and ₹58,000, respectively. At the end of 5 years, their total profit was ₹94,000. What will be the share of B (in ₹) out of this profit?",
    "options": [
      "52,000",
      "46,000",
      "58,000",
      "60,000"
    ],
    "correct": 2,
    "answer": "58,000",
    "solution": "Same time period, so profit ratio = 36000 : 58000 = 18 : 29\nB's share = 94000 × 29/47 = 58,000",
    "exam": "MTS - 8 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 73,
    "question": "A and B invest in a business such that A's capital is used for 7 months and B's capital for 9 months. If the profit is divided in the ratio 7 : 10 and A's investment is ₹1,800 less than B's investment, find the total capital invested by both.",
    "options": [
      "₹38,230",
      "₹34,200",
      "₹27,220",
      "₹44,100"
    ],
    "correct": 1,
    "answer": "₹34,200",
    "solution": "7A : 9B = 7 : 10, so A/B = 9/10\nLet A = 9k, B = 10k; B − A = k = 1800\nA = 16,200, B = 18,000\nTotal = ₹34,200",
    "exam": "CGL - 10 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 74,
    "question": "A, B and C together rent a field for ₹5,250. A keeps 20 oxen in the field for 4 months, B keeps 25 oxen for 2 months and C keeps 30 oxen for 5 months. How much of the rent should B pay?",
    "options": [
      "₹850.12",
      "₹920.25",
      "₹750.55",
      "₹937.50"
    ],
    "correct": 3,
    "answer": "₹937.50",
    "solution": "Ox-months: A = 80, B = 50, C = 150; total = 280\nB's share = 5250 × 50/280\n= ₹937.50",
    "exam": "CGL - 10 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 75,
    "question": "A, B and C start a business with investments in the ratio 3 : 2 : 4. After one year, A withdraws half of his capital and B doubles his capital. After one more year, C withdraws 1/4 of his capital. What is the ratio of their profits at the end of 3 years?",
    "options": [
      "6 : 10 : 11",
      "10 : 18 : 15",
      "9 : 14 : 22",
      "14 : 11 : 19"
    ],
    "correct": 0,
    "answer": "6 : 10 : 11",
    "solution": "A: 3 + 1.5 + 1.5 = 6\nB: 2 + 4 + 4 = 10\nC: 4 + 4 + 3 = 11\nRatio = 6 : 10 : 11",
    "exam": "CGL - 10 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 76,
    "question": "X and Y start a business by investing capital in the ratio 5 : 6. At the end of 8 months, X withdraws his capital. If they receive profit in the ratio 5 : 9, for how long was Y's capital used in the business?",
    "options": [
      "10 months",
      "12 months",
      "14 months",
      "15 months"
    ],
    "correct": 1,
    "answer": "12 months",
    "solution": "Profit ratio = capital × time\n(5 × 8) : (6 × t) = 5 : 9\n40 × 9 = 5 × 6t → 360 = 30t\nt = 12 months",
    "exam": "CGL - 12 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 77,
    "question": "A and B enter a partnership investing capital in the ratio 7 : 8. At the end of 7 months, A withdraws his entire capital. B also withdraws his capital after some months. If their annual profits are in the ratio 49 : 40, for how many months did B's capital stay in the business?",
    "options": [
      "4 months",
      "5 months",
      "6 months",
      "8 months"
    ],
    "correct": 1,
    "answer": "5 months",
    "solution": "Profit ratio = capital × time\n7 × 7 : 8 × t = 49 : 40\n8t = 40 → t = 5 months",
    "exam": "CGL - 12 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 78,
    "question": "Arvind started a business by investing ₹80,000. After 4 months, Bhavin joined with ₹1,20,000. At the end of 8 months from the start, Chandan joined with ₹1,60,000. If the total profit is ₹1,05,000 at the end of the year, find the share of Chandan.",
    "options": [
      "₹26,500",
      "₹26,000",
      "₹26,200",
      "₹26,250"
    ],
    "correct": 3,
    "answer": "₹26,250",
    "solution": "Arvind: 80000 × 12 = 9,60,000\nBhavin: 120000 × 8 = 9,60,000\nChandan: 160000 × 4 = 6,40,000\nRatio = 3 : 3 : 2\nChandan = 105000 × 2/8 = ₹26,250",
    "exam": "CGL - 12 Sep 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 79,
    "question": "A and B start a business. A invests ₹80,000 for 9 months and B invests ₹1,20,000 for 6 months. What is B's share of a ₹45,000 profit?",
    "options": [
      "₹26,500",
      "₹28,000",
      "₹36,000",
      "₹22,500"
    ],
    "correct": 3,
    "answer": "₹22,500",
    "solution": "A: 80000 × 9 = 7,20,000\nB: 120000 × 6 = 7,20,000\nRatio 1 : 1, so B gets 45000/2 = ₹22,500",
    "exam": "CGL - 12 Sep 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 80,
    "question": "A and B invest ₹40,000 and ₹60,000 respectively in a business. What is A's share in a profit of ₹50,000?",
    "options": [
      "₹15,000",
      "₹20,000",
      "₹25,000",
      "₹30,000"
    ],
    "correct": 1,
    "answer": "₹20,000",
    "solution": "Ratio = 40000 : 60000 = 2 : 3\nA's share = 50000 × 2/5 = ₹20,000",
    "exam": "CGL - 12 Sep 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 81,
    "question": "A and B contribute to a business investment in the ratio 3 : 5. They earn a profit of ₹64,000. A is a working partner and receives 10% of the profit extra. What is A's total share?",
    "options": [
      "₹26,500",
      "₹28,000",
      "₹38,500",
      "₹36,000"
    ],
    "correct": 1,
    "answer": "₹28,000",
    "solution": "A's extra = 10% of 64000 = ₹6,400\nRemaining 57,600 split 3 : 5 → A gets 57600 × 3/8 = ₹21,600\nA's total = 6400 + 21600 = ₹28,000",
    "exam": "CGL - 12 Sep 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 82,
    "question": "A and B invested ₹1,20,000 and ₹1,60,000 respectively. A remained for 10 months and B for 7 months. What is the total profit if B's share is ₹16,800?",
    "options": [
      "₹34,800",
      "₹34,000",
      "₹10,000",
      "₹10,500"
    ],
    "correct": 0,
    "answer": "₹34,800",
    "solution": "A : B = 120000 × 10 : 160000 × 7 = 12,00,000 : 11,20,000 = 15 : 14\nB's 14 parts = 16800 → 1 part = 1200\nTotal = 29 × 1200 = ₹34,800",
    "exam": "CGL - 12 Sep 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 83,
    "question": "Two individuals, A and B, have rented a field. A places 21 horses in the field for 6 months and 15 cows for 2 months. B adds 15 cows for 6 months and 40 sheep for 7.5 months. If 3 horses consume the same amount of food as 5 cows, and 6 cows eat as much as 10 sheep, what portion of the rent should A cover?",
    "options": [
      "8/17",
      "19/17",
      "16/17",
      "20/17"
    ],
    "correct": 0,
    "answer": "8/17",
    "solution": "In cow units: 1 horse = 5/3 cow, 1 sheep = 3/5 cow\nA: 21 × 6 × 5/3 + 15 × 2 = 210 + 30 = 240\nB: 15 × 6 + 40 × 7.5 × 3/5 = 90 + 180 = 270\nA's share = 240/510 = 8/17",
    "exam": "CGL - 12 Sep 2025 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 84,
    "question": "Two individuals, A and B, rent a pasture. A uses 16 cows for 3 months and 20 sheep for 4 months, and B uses 30 sheep for 6 months. If 4 cows are equivalent to 8 sheep, determine A's portion of the rent.",
    "options": [
      "44/89",
      "54/89",
      "64/89",
      "74/89"
    ],
    "correct": 0,
    "answer": "44/89",
    "solution": "1 cow = 2 sheep\nA: 16 × 3 × 2 + 20 × 4 = 96 + 80 = 176 sheep-months\nB: 30 × 6 = 180 sheep-months\nA's share = 176/356 = 44/89",
    "exam": "CGL - 12 Sep 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 85,
    "question": "A and B started a business by investing capital in the ratio 5 : 3. At the end of 6 months, C joined them with an investment equal to the average of A and B. If the profit at the end of the year is ₹18,000, find C's share.",
    "options": [
      "₹3,600",
      "₹4,200",
      "₹5,000",
      "₹6,100"
    ],
    "correct": 0,
    "answer": "₹3,600",
    "solution": "Take A = 5, B = 3, so C = 4.\nCapital × months: A = 60, B = 36, C = 4 × 6 = 24. Total = 120.\nC's share = 18000 × 24/120 = ₹3,600.",
    "exam": "CGL - 13 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 86,
    "question": "A, B, and C started a partnership by investing capital such that A's capital is 125% of B's capital and B's capital is 80% of C's capital. A stayed in the business for the full year, B left after 9 months, and C joined 3 months after the start. Find the ratio of their profit shares at the end of the year.",
    "options": [
      "4 : 12 : 3",
      "10 : 9 : 12",
      "20 : 12 : 15",
      "9 : 12 : 15"
    ],
    "correct": 2,
    "answer": "20 : 12 : 15",
    "solution": "Let C = 100, then B = 80 and A = 125% of 80 = 100.\nA: 100 × 12 = 1200; B: 80 × 9 = 720; C: 100 × 9 = 900\nRatio = 1200 : 720 : 900 = 20 : 12 : 15",
    "exam": "CGL - 13 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 87,
    "question": "A and B form a partnership by making investments in the ratio of 4 : 7. Five months later, A withdraws Rs. 1,000, and B withdraws Rs. 2,000. After one year, the profit share is 29 : 49. Determine the initial investment made by A.",
    "options": [
      "₹5,200",
      "₹3,000",
      "₹4,500",
      "₹6,000"
    ],
    "correct": 1,
    "answer": "₹3,000",
    "solution": "Let investments be 4x and 7x.\nA: 4x × 5 + (4x − 1000) × 7 = 48x − 7000\nB: 7x × 5 + (7x − 2000) × 7 = 84x − 14000\n49(48x − 7000) = 29(84x − 14000) ⇒ 84x = 63000 ⇒ x = 750\nA's investment = 4 × 750 = ₹3,000",
    "exam": "CGL - 13 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 88,
    "question": "X and Y started a business by investing ₹60,000 and ₹90,000 respectively. After 6 months, X doubled his capital, while Y reduced his capital by ₹30,000. If the total annual profit is ₹62,000, what is Y's share (to the nearest integer)?",
    "options": [
      "₹28,182",
      "₹30,105",
      "₹33,000",
      "₹35,512"
    ],
    "correct": 0,
    "answer": "₹28,182",
    "solution": "X: 60,000 × 6 + 1,20,000 × 6 = 10,80,000\nY: 90,000 × 6 + 60,000 × 6 = 9,00,000\nRatio X : Y = 6 : 5\nY's share = 62,000 × 5/11 ≈ ₹28,182",
    "exam": "CGL - 13 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 89,
    "question": "P, Q, and R invested ₹30,000, ₹40,000, and ₹50,000 respectively in a business. If the profit at the end of the year is ₹36,000, what is Q's share of the profit?",
    "options": [
      "₹12,000",
      "₹11,000",
      "₹10,800",
      "₹10,000"
    ],
    "correct": 0,
    "answer": "₹12,000",
    "solution": "Ratio = 3 : 4 : 5 (total 12)\nQ's share = 36,000 × 4/12 = ₹12,000",
    "exam": "CGL - 13 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 90,
    "question": "Raj and Priya started a business with ₹1,50,000 and ₹1,20,000 respectively. After 6 months, Priya invested an additional ₹60,000 and Raj withdrew ₹30,000. What is their profit-sharing ratio at the end of 1 year?",
    "options": [
      "9:10",
      "12:11",
      "13:14",
      "10:11"
    ],
    "correct": 0,
    "answer": "9:10",
    "solution": "Raj = 1,50,000 × 6 + 1,20,000 × 6 = 16,20,000.\nPriya = 1,20,000 × 6 + 1,80,000 × 6 = 18,00,000.\nRatio = 162 : 180 = 9 : 10.",
    "exam": "CGL - 13 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 91,
    "question": "X invests ₹25,000 and Y invests ₹40,000 in a business. X receives an additional 15% bonus for administration work. The total profit is ₹75,000. What is X's share (approximate)?",
    "options": [
      "₹28,573",
      "₹33,173",
      "₹38,255",
      "₹41,250"
    ],
    "correct": 1,
    "answer": "₹33,173",
    "solution": "Capital ratio X : Y = 25,000 : 40,000 = 5 : 8.\nX's share of profit = 75,000 × 5/13 ≈ ₹28,846.\nAdding the 15% bonus on his share: 28,846 × 1.15 ≈ ₹33,173.",
    "exam": "CGL - 13 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 92,
    "question": "P and Q start a business. P invests 3 times the capital of Q. After 7 months, P withdraws one-third of his capital, and Q doubles his capital. If the total duration of the business is 12 months and the total profit is ₹60,000, find Q's share.",
    "options": [
      "₹12,000",
      "₹21,250",
      "₹18,000",
      "₹20,250"
    ],
    "correct": 1,
    "answer": "₹21,250",
    "solution": "Let Q = x, P = 3x.\nP: 3x × 7 + 2x × 5 = 31x; Q: x × 7 + 2x × 5 = 17x.\nQ's share = 60,000 × 17/48 = ₹21,250.",
    "exam": "CGL - 13 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 93,
    "question": "M and N share a rented property. M uses 16 machines for 6 months, while N uses 24 equipment for 5 months and 36 tools for 4 months. If 3 machines are equivalent to 6 equipment, and 2 equipment equal 3 tools, what portion of rent does M pay?",
    "options": [
      "10/17",
      "9/17",
      "15/17",
      "8/17"
    ],
    "correct": 3,
    "answer": "8/17",
    "solution": "1 machine = 2 equipment = 3 tools; 1 equipment = 1.5 tools.\nM = 16 × 6 × 3 = 288 tool-months.\nN = 24 × 5 × 1.5 + 36 × 4 = 180 + 144 = 324 tool-months.\nM's portion = 288/612 = 8/17.",
    "exam": "CGL - 13 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Hard"
  },
  {
    "id": 94,
    "question": "X, Y, and Z invested ₹50,000, ₹75,000, and ₹1,25,000 respectively in a business. If the total profit is ₹50,000, what is Y's share?",
    "options": [
      "₹10,000",
      "₹12,500",
      "₹15,000",
      "₹17,500"
    ],
    "correct": 2,
    "answer": "₹15,000",
    "solution": "Ratio = 50 : 75 : 125 = 2 : 3 : 5.\nY's share = 50,000 × 3/10 = ₹15,000.",
    "exam": "CGL - 13 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 95,
    "question": "In a business, Ankit invests 3/5 of the total capital for 4 months, while Chintu invests 11/40 of the total capital for 1 year. If Ankit's share of the profit is ₹40,000, what is the total profit earned by the business?",
    "options": [
      "95,000",
      "1,14,000",
      "90,000",
      "85,000"
    ],
    "correct": 0,
    "answer": "95,000",
    "solution": "Ankit: 3/5 × 4 = 96/40; Chintu: 11/40 × 12 = 132/40\nRatio = 96 : 132 = 8 : 11\nTotal profit = 40,000 × 19/8 = ₹95,000",
    "exam": "CGL - 14 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 96,
    "question": "Business partners A and B have made an initial investment of ₹4,000 and ₹5,000, respectively. A increased his investment after four months by ₹1,000, while B decreased his investment after four months by ₹1,000. C joined after another four months with ₹6,000. Determine the ratio of profits to be shared amongst A, B, and C at the end of the year.",
    "options": [
      "14 : 13 : 12",
      "12 : 11 : 2",
      "14 : 13 : 6",
      "11 : 12 : 6"
    ],
    "correct": 2,
    "answer": "14 : 13 : 6",
    "solution": "A: 4,000 × 4 + 5,000 × 8 = 56,000\nB: 5,000 × 4 + 4,000 × 8 = 52,000\nC joins after 8 months: 6,000 × 4 = 24,000\nRatio = 56 : 52 : 24 = 14 : 13 : 6",
    "exam": "CGL - 14 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 97,
    "question": "P, Q, and R invest ₹50,000, ₹75,000, and ₹1,00,000 respectively for 1 year. What is Q's share in ₹60,000 profit?",
    "options": [
      "₹16,000",
      "₹18,000",
      "₹20,000",
      "₹22,000"
    ],
    "correct": 2,
    "answer": "₹20,000",
    "solution": "Ratio = 50 : 75 : 100 = 2 : 3 : 4\nQ's share = 3/9 × 60,000 = ₹20,000",
    "exam": "CGL - 14 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 98,
    "question": "M and N invest ₹80,000 and ₹1,20,000 respectively. After one year, profit including 8% simple interest on capital is ₹30,000. What is M's share?",
    "options": [
      "₹10,800",
      "₹12,000",
      "₹13,400",
      "₹14,400"
    ],
    "correct": 1,
    "answer": "₹12,000",
    "solution": "Interest: M = 6,400, N = 9,600, total 16,000\nRemaining profit = 30,000 − 16,000 = 14,000, split 2 : 3\nM gets 5,600 from it\nM's share = 6,400 + 5,600 = ₹12,000",
    "exam": "CGL - 14 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Hard"
  },
  {
    "id": 99,
    "question": "Rajesh started a business with ₹1,00,000. After 4 months, Suresh joined with ₹1,20,000. After another 4 months, Rajesh withdrew ₹40,000. What is the ratio of their profits at the end of the year?",
    "options": [
      "11 : 12",
      "13 : 12",
      "13 : 14",
      "14 : 15"
    ],
    "correct": 1,
    "answer": "13 : 12",
    "solution": "Rajesh: 1,00,000 × 8 + 60,000 × 4 = 10,40,000\nSuresh: 1,20,000 × 8 = 9,60,000\nRatio = 104 : 96 = 13 : 12",
    "exam": "CGL - 14 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 100,
    "question": "Two individuals, P and Q, rent a field together. P has 20 oxen grazed for 5 months. Q grazes 30 buffalo for 5 months and 40 sheep for 3 months. Relationships: 2 oxen = 5 buffalo, 3 buffalo = 6 sheep. What fraction of rent should P pay?",
    "options": [
      "15/46",
      "25/46",
      "33/47",
      "19/23"
    ],
    "correct": 1,
    "answer": "25/46",
    "solution": "1 buffalo = 2/5 ox, 1 sheep = 1/2 buffalo = 1/5 ox\nP: 20 × 5 = 100 ox-months\nQ: 30 × 5 × 2/5 + 40 × 3 × 1/5 = 60 + 24 = 84 ox-months\nP's share = 100/184 = 25/46",
    "exam": "CGL - 14 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Hard"
  },
  {
    "id": 101,
    "question": "P, Q, and R started a business with capitals in ratio 1:2:4. After 4 months, R withdrew 50% of his capital. After another 2 months, Q withdrew 25% of his capital. The business continued for 12 months total. Total profit is ₹2,40,000. Find profit ratio P : Q : R.",
    "options": [
      "32 : 21 : 12",
      "21 : 12 : 33",
      "12 : 21 : 32",
      "12 : 33 : 42"
    ],
    "correct": 2,
    "answer": "12 : 21 : 32",
    "solution": "P: 1 × 12 = 12\nQ: 2 × 6 + 1.5 × 6 = 21\nR: 4 × 4 + 2 × 8 = 32\nRatio = 12 : 21 : 32",
    "exam": "CGL - 14 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 102,
    "question": "P invests ₹30,000 for 12 months, Q invests ₹40,000 for 9 months. What is P's share of ₹28,000 profit?",
    "options": [
      "₹12,000",
      "₹14,000",
      "₹16,000",
      "₹18,000"
    ],
    "correct": 1,
    "answer": "₹14,000",
    "solution": "P: 30,000 × 12 = 3,60,000; Q: 40,000 × 9 = 3,60,000\nRatio 1 : 1\nP's share = 28,000 ÷ 2 = ₹14,000",
    "exam": "CGL - 14 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 103,
    "question": "M and N start business with capital ratio 4:3. After 5 months, M withdraws ₹8,000, N doubles his. If M invested ₹40,000 and total profit of one year is ₹60,000, what is M's share?",
    "options": [
      "₹28,800",
      "₹33,600",
      "₹25,600",
      "₹35,000"
    ],
    "correct": 2,
    "answer": "₹25,600",
    "solution": "N invested ₹30,000\nM: 40,000 × 5 + 32,000 × 7 = 4,24,000\nN: 30,000 × 5 + 60,000 × 7 = 5,70,000\nM's share = 424/994 × 60,000 ≈ ₹25,600",
    "exam": "CGL - 14 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 104,
    "question": "Partnership between A and B is such that A invests ₹2,500 more than B. B's investment period is 6 months, whereas A's is 10 months. Out of the total profit of ₹5,300, A's profit share comes to ₹3,500. What was B's investment?",
    "options": [
      "₹18,000",
      "₹15,000",
      "₹24,000",
      "₹20,000"
    ],
    "correct": 1,
    "answer": "₹15,000",
    "solution": "B's share = 5300 − 3500 = 1800\n10A : 6B = 3500 : 1800 → 180A = 210B → 6A = 7B\nA = B + 2500 → 6B + 15000 = 7B → B = ₹15,000",
    "exam": "CGL - 15 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 105,
    "question": "Priya started a business with Rs. 75,000. Ravi joined 6 months later with Rs. 50,000. At what ratio will they share the profit after two years?",
    "options": [
      "2 : 5",
      "5 : 4",
      "2 : 1",
      "9 : 7"
    ],
    "correct": 2,
    "answer": "2 : 1",
    "solution": "Priya: 75000 × 24 months\nRavi: 50000 × 18 months\nRatio = 75 × 24 : 50 × 18 = 1800 : 900 = 2 : 1",
    "exam": "CGL - 15 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 106,
    "question": "X and Y invest ₹60,000 and ₹80,000 respectively in a business. After 1 year, the total profit is distributed including simple interest at 8% per annum on the capital of each partner. If the total profit including interest is ₹22,400, what is X's share of the profit?",
    "options": [
      "₹9,600",
      "₹9,200",
      "₹9,800",
      "₹10,000"
    ],
    "correct": 0,
    "answer": "₹9,600",
    "solution": "Interest: X = 8% of 60000 = 4800, Y = 8% of 80000 = 6400\nRemaining profit = 22400 − 11200 = 11200, shared 3 : 4\nX gets 3/7 × 11200 = 4800\nX's total = 4800 + 4800 = ₹9,600",
    "exam": "CGL - 15 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 107,
    "question": "Amit invested ₹1,50,000 in a business. After 5 months, Rajesh joined with ₹1,20,000. After 2 more months, Amit withdrew ₹60,000. Find their profit ratio at the end of the year.",
    "options": [
      "6:5",
      "25:14",
      "8:5",
      "19:17"
    ],
    "correct": 1,
    "answer": "25:14",
    "solution": "Amit: 150000 × 7 + 90000 × 5 = 15,00,000\nRajesh: 120000 × 7 = 8,40,000\nRatio = 1500 : 840 = 25 : 14",
    "exam": "CGL - 15 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 108,
    "question": "X invests ₹85,000 while Y invests ₹1,10,000, with X's investment lasting for 14 months and Y's for 11 months. The total profit amounts to ₹65,000. What is X's share?",
    "options": [
      "₹32,229.17",
      "₹31,000",
      "₹32,500",
      "₹33,416.67"
    ],
    "correct": 0,
    "answer": "₹32,229.17",
    "solution": "X: 85000 × 14 = 11,90,000; Y: 110000 × 11 = 12,10,000\nRatio = 119 : 121, total 240 parts\nX's share = 65000 × 119/240 = ₹32,229.17",
    "exam": "CGL - 15 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 109,
    "question": "Two friends, Ghanshyam and Kanhaiya, opened a grocery shop together. Ghanshyam invested ₹40,000 in the business, while Kanhaiya invested ₹50,000. They ran the shop together for one full year, at the end of which they made a total profit of ₹22,500, and they agreed to share this profit in the same ratio as their investments. What is Kanhaiya's share of the profit?",
    "options": [
      "₹12,500",
      "₹10,000",
      "₹13,750",
      "₹11,250"
    ],
    "correct": 0,
    "answer": "₹12,500",
    "solution": "Ratio = 40000 : 50000 = 4 : 5\nKanhaiya's share = 22500 × 5/9 = ₹12,500",
    "exam": "CGL - 16 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 110,
    "question": "A, B, and C started a business with capital in the ratio 2:3:5. At the end of 4 months, A increases his capital by 50%, and B decreases his capital by 33 1/3%. Find the profit ratio at the end of the year.",
    "options": [
      "11 : 13 : 20",
      "14 : 13 : 30",
      "8 : 7 : 15",
      "8 : 9 : 15"
    ],
    "correct": 2,
    "answer": "8 : 7 : 15",
    "solution": "A: 2 × 4 + 3 × 8 = 32\nB: 3 × 4 + 2 × 8 = 28\nC: 5 × 12 = 60\nRatio = 32 : 28 : 60 = 8 : 7 : 15",
    "exam": "CGL - 16 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 111,
    "question": "C and D invested in a business in the ratio 7:9. Their profit ratio was 14:15. If D invested his money for 10 months, for how many months did C invest?",
    "options": [
      "11 months",
      "12 months",
      "13 months",
      "14 months"
    ],
    "correct": 1,
    "answer": "12 months",
    "solution": "Profit ratio = (7 × t) : (9 × 10)\n7t/90 = 14/15\n7t = 84, so t = 12 months",
    "exam": "CGL - 16 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 112,
    "question": "P, Q, and R invested ₹30,000, ₹45,000, and ₹50,000 respectively. P's investment was for 14 months, Q's for 10 months, and R's for 8 months. The total profit is ₹70,000. What is Q's share of the profit?",
    "options": [
      "₹28,125",
      "₹30,000",
      "₹24,803",
      "₹35,250"
    ],
    "correct": 2,
    "answer": "₹24,803",
    "solution": "Capital × months: P 4,20,000, Q 4,50,000, R 4,00,000\nRatio = 42 : 45 : 40 (total 127)\nQ's share = 45/127 × 70000 ≈ ₹24,803",
    "exam": "CGL - 16 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 113,
    "question": "P and Q invested in a venture in the ratio 4:7. The profit was shared in the ratio 8:7. If P invested for 14 months, for how long did Q invest?",
    "options": [
      "6 months",
      "7 months",
      "8 months",
      "9 months"
    ],
    "correct": 1,
    "answer": "7 months",
    "solution": "Profit ratio = (4 × 14) : (7 × t) = 8 : 7\n56/(7t) = 8/7\n56t = 392, so t = 7 months",
    "exam": "CGL - 16 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 114,
    "question": "X and Y enter into a partnership with investments of ₹50,000 and ₹75,000 respectively. X stays for 9 months and Y for 8 months. If the total profit is ₹42,000, what is X's share?",
    "options": [
      "₹18,000",
      "₹20,000",
      "₹21,000",
      "₹24,000"
    ],
    "correct": 0,
    "answer": "₹18,000",
    "solution": "X : Y = 50000 × 9 : 75000 × 8 = 450000 : 600000 = 3 : 4\nX's share = 42000 × 3/7 = ₹18,000",
    "exam": "CGL - 17 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 115,
    "question": "In a partnership, A and B invest in the ratio 4:5. If the total profit is Rs. 1,10,000, how much profit does A get?",
    "options": [
      "Rs. 44,000",
      "Rs. 52,678",
      "Rs. 66,780",
      "Rs. 48,889"
    ],
    "correct": 3,
    "answer": "Rs. 48,889",
    "solution": "Profit is shared in the ratio 4:5\nA's share = 4/9 × 110000 ≈ Rs. 48,889",
    "exam": "CGL - 1 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 116,
    "question": "A and B began a joint venture by investing ₹20,000 and ₹25,000, respectively. B withdrew after four months, and C came in with an investment of ₹15,000. Four months later, A withdrew, and B re-entered with his former investment. Find the sharing ratio of their profits at the end of one year.",
    "options": [
      "4 : 8 : 3",
      "4 : 5 : 3",
      "16 : 10 : 3",
      "10 : 12 : 7"
    ],
    "correct": 1,
    "answer": "4 : 5 : 3",
    "solution": "A: 20000 × 8 = 160000\nB: 25000 × 4 + 25000 × 4 = 200000\nC: 15000 × 8 = 120000\nRatio = 16 : 20 : 12 = 4 : 5 : 3",
    "exam": "CGL - 1 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 117,
    "question": "X, Y, and Z invested in a business in the ratio 3:4:8. After a year, the total profit is Rs. 1,50,000. What is Z's share?",
    "options": [
      "Rs. 60,000",
      "Rs. 80,000",
      "Rs. 40,000",
      "Rs. 1,00,000"
    ],
    "correct": 1,
    "answer": "Rs. 80,000",
    "solution": "Total parts = 3 + 4 + 8 = 15.\nZ's share = 8/15 × 150000 = Rs. 80,000.",
    "exam": "CGL - 20 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 118,
    "question": "The investments of three partners, A, B, and C, are initially in the ratio 3:4:5. After a year, A adds ₹10,000, B adds ₹15,000, and C adds some amount to their respective investments. The new ratio of their investments becomes 5:7:9. Find the amount (in ₹) added by partner C.",
    "options": [
      "₹15,000",
      "₹20,000",
      "₹25,000",
      "₹30,000"
    ],
    "correct": 1,
    "answer": "₹20,000",
    "solution": "Let the investments be 3k, 4k, 5k.\n(3k + 10000)/(4k + 15000) = 5/7 gives 21k + 70000 = 20k + 75000, so k = 5000.\nNew A = 25000 = 5 parts, so 1 part = 5000 and new C = 9 × 5000 = 45000.\nC added 45000 − 25000 = ₹20,000.",
    "exam": "CGL - 20 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Hard"
  },
  {
    "id": 119,
    "question": "A startup has three stakeholders. P brought 30% of the capital, and Q brought the rest. R joined later and was promised 25% of the total profit for branding. If total profit was Rs. 4,00,000, how much was Q's share?",
    "options": [
      "Rs. 1,90,000",
      "Rs. 2,00,000",
      "Rs. 2,10,000",
      "Rs. 2,20,000"
    ],
    "correct": 2,
    "answer": "Rs. 2,10,000",
    "solution": "R gets 25% of 400000 = Rs. 1,00,000; remaining = Rs. 3,00,000.\nP and Q share it in the ratio 30 : 70.\nQ's share = 70% of 300000 = Rs. 2,10,000.",
    "exam": "CGL - 20 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 120,
    "question": "If the ratio of capital of P and Q is 4:5 and the time for which they invested is in the ratio 5:6, then the profit ratio is:",
    "options": [
      "3:2",
      "5:6",
      "4:5",
      "2:3"
    ],
    "correct": 3,
    "answer": "2:3",
    "solution": "Profit ratio = capital × time\nP : Q = 4×5 : 5×6 = 20 : 30 = 2 : 3",
    "exam": "CGL - 21 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 121,
    "question": "Partners P and Q entered into a business investing Rs. 60,000 and Rs. 80,000 respectively. After 4 months, R joins with Rs. 1,20,000. At year-end, the profit was Rs. 1,10,000. How much more did R earn than P?",
    "options": [
      "Rs. 5,000",
      "Rs. 8,000",
      "Rs. 10,000",
      "Rs. 12,000"
    ],
    "correct": 2,
    "answer": "Rs. 10,000",
    "solution": "P = 60000 × 12, Q = 80000 × 12, R = 120000 × 8\nRatio = 72 : 96 : 96 = 3 : 4 : 4\nOne part = 110000 ÷ 11 = 10000\nR − P = (4 − 3) × 10000 = Rs. 10,000",
    "exam": "CGL - 21 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 122,
    "question": "X and Y invested Rs. 90,000 and Rs. 60,000 respectively for a project. X takes 15% of the total profit as a management fee. If the total profit is Rs. 1,50,000, what is Y's share?",
    "options": [
      "Rs. 76,500",
      "Rs. 60,000",
      "Rs. 51,000",
      "Rs. 54,000"
    ],
    "correct": 2,
    "answer": "Rs. 51,000",
    "solution": "Fee = 15% of 150000 = 22500; remaining = 127500\nInvestment ratio X : Y = 3 : 2\nY's share = 2/5 × 127500 = Rs. 51,000",
    "exam": "CGL - 21 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 123,
    "question": "A, B, and C are partners in a business. A invested a certain amount for 6 months and claims 1/8 of the profit. B invested a certain amount for 9 months and claims 1/3 of the profit. C invested ₹1,560 for 12 months. Find the amount invested by A.",
    "options": [
      "₹800",
      "₹780",
      "₹720",
      "₹640"
    ],
    "correct": 2,
    "answer": "₹720",
    "solution": "C's share = 1 − 1/8 − 1/3 = 13/24; A's share = 3/24.\nC's capital-months = 1560 × 12 = 18720, matching 13 parts.\nA's capital-months = 18720 × 3/13 = 4320\nA's investment = 4320 ÷ 6 = ₹720",
    "exam": "CGL - 22 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 124,
    "question": "X and Y started a business by investing Rs. 60,000 and Rs. 80,000 respectively. After 4 months, Z joined with Rs. 100,000. At the end of the year, what is Z's share in a profit of Rs. 62,000?",
    "options": [
      "Rs. 18,000",
      "Rs. 20,000",
      "Rs. 24,000",
      "Rs. 30,000"
    ],
    "correct": 1,
    "answer": "Rs. 20,000",
    "solution": "Capital × months: X = 60 × 12 = 720, Y = 80 × 12 = 960, Z = 100 × 8 = 800 (thousands).\nTotal = 2480.\nZ's share = 800/2480 × 62,000 = Rs. 20,000.",
    "exam": "CGL - 22 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 125,
    "question": "P, Q, and R invest in the ratio 3:4:5. Their investment time ratio is 4:3:2. What is the ratio of their profits?",
    "options": [
      "6:5:4",
      "6:6:5",
      "12:12:15",
      "3:4:5"
    ],
    "correct": 1,
    "answer": "6:6:5",
    "solution": "Profit ∝ investment × time.\n3×4 : 4×3 : 5×2 = 12 : 12 : 10.\n= 6 : 6 : 5.",
    "exam": "CGL - 22 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 126,
    "question": "P and Q start a business with equal investments. After 6 months, P adds Rs. 15,000 more. At the end of 1 year, if the total profit is Rs. 45,000, and Q's share is Rs. 18,000, what was their initial individual investment?",
    "options": [
      "Rs. 15,000",
      "Rs. 12,000",
      "Rs. 18,000",
      "Rs. 20,000"
    ],
    "correct": 0,
    "answer": "Rs. 15,000",
    "solution": "P's share = 45000 − 18000 = 27000, so P : Q = 3 : 2.\nP = 12x + 15000 × 6, Q = 12x.\n(12x + 90000)/12x = 3/2 → 24x + 180000 = 36x → x = 15000.\nInitial investment = Rs. 15,000 each.",
    "exam": "CGL - 22 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 127,
    "question": "A and B invested in a business in the ratio 3:2. If 5% of total profit is donated to a relief fund and A's share of profit is ₹4,275, find the total profit.",
    "options": [
      "₹7,000",
      "₹7,500",
      "₹8,200",
      "₹8,000"
    ],
    "correct": 1,
    "answer": "₹7,500",
    "solution": "Let total profit = P; 95% of P is shared.\nA's share = 3/5 × 0.95P = 0.57P.\n0.57P = 4275 → P = ₹7,500.",
    "exam": "CGL - 23 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 128,
    "question": "Three people, namely Tanistha, Lisa and Tarini start a garment business in partnership. Tanistha invests 1/5th of the capital for 2/5th of the total time, Lisa invests 2/5th of the capital for 1/4th of the total time and Tarini invests the rest for the entire time. If the total profit from this business is Rs. 8062, find out Lisa's share in the profit.",
    "options": [
      "Rs. 1112",
      "Rs. 1390",
      "Rs. 1410",
      "Rs. 1468"
    ],
    "correct": 1,
    "answer": "Rs. 1390",
    "solution": "Tarini's capital = 1 − 1/5 − 2/5 = 2/5.\nCapital × time: 1/5 × 2/5 = 2/25, 2/5 × 1/4 = 1/10, 2/5 × 1 = 2/5.\nIn fiftieths: 4 : 5 : 20, total 29.\nLisa = 5/29 × 8062 = Rs. 1390.",
    "exam": "CGL - 23 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 129,
    "question": "A and B start a business with Rs. 4,00,000 and Rs. 5,00,000 respectively. After 6 months, A adds Rs. 1,00,000 more, and B withdraws Rs. 1,00,000. At the end of 1 year, they make a profit of Rs. 2,80,000. What is A's share of the profit?",
    "options": [
      "Rs. 1,20,000",
      "Rs. 1,50,000",
      "Rs. 1,40,000",
      "Rs. 1,60,000"
    ],
    "correct": 2,
    "answer": "Rs. 1,40,000",
    "solution": "A: 4 lakh × 6 + 5 lakh × 6 = 54 lakh-months\nB: 5 lakh × 6 + 4 lakh × 6 = 54 lakh-months\nRatio 1:1, so A gets 280000 ÷ 2 = Rs. 1,40,000",
    "exam": "CGL - 23 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 130,
    "question": "Partners X and Y invest Rs. 60,000 and Rs. 90,000 respectively. X works for 6 months, Y for 4 months. Profit is divided based on capital × time. Find their profit ratio.",
    "options": [
      "2:3",
      "1:1",
      "3:2",
      "4:5"
    ],
    "correct": 1,
    "answer": "1:1",
    "solution": "X: 60,000 × 6 = 3,60,000.\nY: 90,000 × 4 = 3,60,000.\nRatio = 1 : 1.",
    "exam": "CGL - 23 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 131,
    "question": "'A' and 'B' entered a joint venture. 'A' brought Rs. 1,50,000 and 'B' Rs. 2,00,000. 'A' also contributed skilled labor equivalent to Rs. 50,000. At the end of the year, they earned Rs. 1,20,000 in profit. If they agreed to divide the profit in proportion to their effective contributions, what was A's share?",
    "options": [
      "Rs. 55,000",
      "Rs. 60,000",
      "Rs. 62,500",
      "Rs. 65,000"
    ],
    "correct": 1,
    "answer": "Rs. 60,000",
    "solution": "A's effective contribution = 1,50,000 + 50,000 = 2,00,000.\nB's contribution = 2,00,000.\nRatio = 1 : 1, so A gets 1,20,000 ÷ 2 = Rs. 60,000.",
    "exam": "CGL - 23 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 132,
    "question": "A and B share profit in 7:5. If B gets Rs. 15,000, how much did A receive?",
    "options": [
      "Rs. 21,000",
      "Rs. 17,500",
      "Rs. 19,000",
      "Rs. 20,000"
    ],
    "correct": 0,
    "answer": "Rs. 21,000",
    "solution": "5 parts = 15,000 ⇒ 1 part = 3,000\nA's share = 7 × 3,000 = Rs. 21,000",
    "exam": "CGL - 24 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 133,
    "question": "'A', 'B', and 'C' formed a consulting firm. Their capital investments were Rs. 6,00,000, Rs. 4,00,000, and Rs. 5,00,000, respectively. After 3 months, 'A' withdrew Rs. 1,00,000, and 'B' added Rs. 1,00,000. The partnership lasted for 9 months. What was the ratio of their effective capital contributions?",
    "options": [
      "16:15:14",
      "16:14:15",
      "14:15:16",
      "14:16:15"
    ],
    "correct": 1,
    "answer": "16:14:15",
    "solution": "Work in lakh-months\nA = 6×3 + 5×6 = 48\nB = 4×3 + 5×6 = 42\nC = 5×9 = 45\nRatio = 48:42:45 = 16:14:15",
    "exam": "CGL - 24 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 134,
    "question": "If two partners invest for the same period but share profits in 2:3, and the total profit is Rs. 15,000, what is the capital of the second partner if the first invested Rs. 10,000?",
    "options": [
      "Rs. 15,000",
      "Rs. 20,000",
      "Rs. 25,000",
      "Rs. 18,000"
    ],
    "correct": 0,
    "answer": "Rs. 15,000",
    "solution": "Same period ⇒ capitals are in the profit ratio 2:3\n2 parts = 10,000 ⇒ 1 part = 5,000\nSecond partner's capital = 3 × 5,000 = Rs. 15,000",
    "exam": "CGL - 24 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 135,
    "question": "Three partners, A, B, and C started a firm with investments in the ratio 3:2:4. After 6 months, A doubled his capital, B halved his, and C maintained his investment. If the total profit after one year was Rs. 1,80,000, what was B's share of profit?",
    "options": [
      "Rs. 24,000",
      "Rs. 28,000",
      "Rs. 27,000",
      "Rs. 30,000"
    ],
    "correct": 2,
    "answer": "Rs. 27,000",
    "solution": "A = 3×6 + 6×6 = 54\nB = 2×6 + 1×6 = 18\nC = 4×12 = 48\nTotal = 120, B's share = 18/120 × 180000 = Rs. 27,000",
    "exam": "CGL - 25 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 136,
    "question": "Three friends, X, Y, and Z, invested in a start-up in the ratio 2:3:5. X managed the business and was entitled to an additional 15% of the total annual profit as a management fee. If the profit at the end of the year was Rs. 4,00,000, how much did Y receive?",
    "options": [
      "Rs. 1,02,000",
      "Rs. 1,12,000",
      "Rs. 1,13,000",
      "Rs. 1,04,000"
    ],
    "correct": 0,
    "answer": "Rs. 1,02,000",
    "solution": "Management fee = 15% of 4,00,000 = 60,000\nRemaining profit = 3,40,000, shared 2:3:5\nY = 3/10 × 3,40,000 = Rs. 1,02,000",
    "exam": "CGL - 25 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 137,
    "question": "A and B are partners in a business. A contributes 1/3 of the capital for 9 months and B receives 2/5 of the total profit. For how long was B's money used in the business?",
    "options": [
      "4 months",
      "6 months",
      "3 months",
      "5 months"
    ],
    "correct": 2,
    "answer": "3 months",
    "solution": "B's capital = 2/3; profit ratio A : B = 3/5 : 2/5 = 3 : 2\n(1/3 × 9) : (2/3 × t) = 3 : 2\n3 : 2t/3 = 3 : 2 → t = 3 months",
    "exam": "CGL - 27 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 138,
    "question": "In a partnership, A invests ₹4,000 for the whole year. B starts at ₹6,000 and increases to ₹8,000 after 4 months. C joins after 9 months with ₹10,000. What is the ratio by which the annual profit should be divided?",
    "options": [
      "12 : 19 : 15",
      "24 : 44 : 15",
      "12 : 22 : 15",
      "24 : 38 : 15"
    ],
    "correct": 1,
    "answer": "24 : 44 : 15",
    "solution": "A = 4000 × 12 = 48000\nB = 6000 × 4 + 8000 × 8 = 88000\nC = 10000 × 3 = 30000\n48000 : 88000 : 30000 = 24 : 44 : 15",
    "exam": "CGL - 28 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 139,
    "question": "In a company, A is a working partner, and B is a sleeping partner. The investment of A is ₹12,000, and that of B is ₹20,000. The percentage of management charge is 10% of the total gain to be received by A. The total gain is ₹9,600. What is the total gain of A?",
    "options": [
      "₹3,240",
      "₹3,600",
      "₹4,140",
      "₹4,200"
    ],
    "correct": 3,
    "answer": "₹4,200",
    "solution": "Management charge to A = 10% of 9600 = ₹960\nRemaining 8640 shared 12000 : 20000 = 3 : 5\nA's share = 8640 × 3/8 = 3240\nA's total = 960 + 3240 = ₹4,200",
    "exam": "CGL - 30 Sep 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 140,
    "question": "P and Q enter into a partnership. P invests ₹8,000 for the whole year. Q invests ₹12,000 initially but withdraws his entire amount after some months. If the profit at the end of the year is divided in the ratio 4 : 3, for how many months was Q's money invested?",
    "options": [
      "10 months",
      "4 months",
      "6 months",
      "8 months"
    ],
    "correct": 2,
    "answer": "6 months",
    "solution": "8000 × 12 : 12000 × m = 4 : 3\n96000 × 3 = 4 × 12000m\nm = 6 months",
    "exam": "CGL - 5 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 141,
    "question": "Three partners, P, Q, and R, have established a business venture. P invests three times the amount invested by Q, who, in turn, invests two-thirds of the amount of R. Given that the total annual profit earned from the business is ₹1,32,000, find the share of Q in the profit.",
    "options": [
      "₹20,000",
      "₹48,000",
      "₹36,000",
      "₹24,000"
    ],
    "correct": 3,
    "answer": "₹24,000",
    "solution": "Let R = 3; then Q = 2 and P = 6\nP : Q : R = 6 : 2 : 3 (total 11)\nQ's share = 132000 × 2/11 = ₹24,000",
    "exam": "CGL - 5 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 142,
    "question": "Two individuals, A and B, share their profit in a ratio of 3:2. A third person, C, is given a one-fourth share of the profit and contributes ₹12,000 as his capital to the business. What is the capital contribution of B?",
    "options": [
      "₹18,000",
      "₹14,400",
      "₹21,600",
      "₹15,000"
    ],
    "correct": 1,
    "answer": "₹14,400",
    "solution": "C gets 1/4, so A and B share 3/4 in 3 : 2\nA = 9/20, B = 6/20, C = 5/20\nCapital is in the same ratio: B = 12000 × 6/5 = ₹14,400",
    "exam": "CGL - 6 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 143,
    "question": "A and B invest in a business in a ratio of 3:2. Five percent of the total profit is donated to charity, and A's share amounts to ₹855. What is the total profit?",
    "options": [
      "₹1,425",
      "₹1,500",
      "₹1,537",
      "₹1,700"
    ],
    "correct": 1,
    "answer": "₹1,500",
    "solution": "Let total profit = P. Amount left after charity = 0.95P\nA's share = 3/5 × 0.95P = 0.57P\n0.57P = 855 → P = ₹1,500",
    "exam": "CGL - 7 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 144,
    "question": "A and B started a business by investing capital in the ratio 5 : 9. At the end of 8 months, A withdrew his capital. If they receive profit in the ratio 4 : 9, then for how many months was B's capital used in the business?",
    "options": [
      "6 months",
      "9 months",
      "12 months",
      "10 months"
    ],
    "correct": 3,
    "answer": "10 months",
    "solution": "Profit ratio = capital × time\n(5 × 8) : (9 × t) = 4 : 9\n40 × 9 = 36t, so t = 10 months",
    "exam": "CGL - 8 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 145,
    "question": "A and B started a business together. A's investment was three times B's investment, and the period of his investment was twice that of B. If B received ₹4,000 as profit, what was the total profit?",
    "options": [
      "₹24,000",
      "₹16,000",
      "₹20,000",
      "₹28,000"
    ],
    "correct": 3,
    "answer": "₹28,000",
    "solution": "Profit ratio A : B = (3 × 2) : (1 × 1) = 6 : 1\nB's 1 part = ₹4,000\nTotal = 7 × 4,000 = ₹28,000",
    "exam": "CGL - 8 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 146,
    "question": "Three friends, Anya, Bhavya and Chitra, launch a boutique. They initially invest capital in the ratio 3 : 4 : 6. After six months, Anya increases her investment by 40%. Simultaneously, Bhavya withdraws 1/4 of her initial capital, while Chitra leaves her investment untouched. At the end of the first year, the boutique makes a total profit of Rs. 36,000. What is Bhavya's exact share of the profit?",
    "options": [
      "Rs. 9,618.32",
      "Rs. 9,000.32",
      "Rs. 8576.24",
      "Rs. 10000.18"
    ],
    "correct": 0,
    "answer": "Rs. 9,618.32",
    "solution": "Anya: 3 × 6 + 4.2 × 6 = 43.2\nBhavya: 4 × 6 + 3 × 6 = 42\nChitra: 6 × 12 = 72; total = 157.2\nBhavya = 42/157.2 × 36000 = Rs. 9,618.32",
    "exam": "CGL - 9 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 147,
    "question": "In a partnership, A invests 1/6 of the total capital for 1/6 of the time, B invests 1/3 of the total capital for 1/3 of the time, and C invests the remaining capital for the whole time. Out of a total profit of ₹2,300, find B's share.",
    "options": [
      "₹400",
      "₹300",
      "₹600",
      "₹800"
    ],
    "correct": 0,
    "answer": "₹400",
    "solution": "C's capital = 1 − 1/6 − 1/3 = 1/2\nRatio = (1/6 × 1/6) : (1/3 × 1/3) : (1/2 × 1) = 1/36 : 4/36 : 18/36 = 1 : 4 : 18\nB's share = 4/23 × 2300 = ₹400",
    "exam": "CGL - 9 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 148,
    "question": "A partnership has A and B. A gets 15% of the annual profit for his contribution to managing the business. The remaining profit is divided between A and B in the ratio 2:3. Find the total annual profit when B's share is ₹1,200 more than A's share.",
    "options": [
      "₹70,000",
      "₹45,000",
      "₹66,000",
      "₹60,000"
    ],
    "correct": 3,
    "answer": "₹60,000",
    "solution": "Let the profit be P; remaining 0.85P is split 2 : 3\nA = 0.15P + 0.34P = 0.49P; B = 0.51P\nB − A = 0.02P = 1,200\nP = ₹60,000",
    "exam": "CGL - 9 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 149,
    "question": "P and Q started a business by investing ₹16,000 and ₹15,000 respectively. After 3 months, P withdrew ₹5,000 from his investment, while Q invested ₹5,000 more. After another 3 months, C joined the business by investing ₹21,000. Find C's share of an annual profit of ₹24,900.",
    "options": [
      "₹5,600",
      "₹6,300",
      "₹7,200",
      "₹8,100"
    ],
    "correct": 1,
    "answer": "₹6,300",
    "solution": "P: 16000 × 3 + 11000 × 9 = 147000\nQ: 15000 × 3 + 20000 × 9 = 225000\nC: 21000 × 6 = 126000; total = 498000\nC's share = 126/498 × 24900 = ₹6,300",
    "exam": "CGL - 9 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 150,
    "question": "A, B, and C invest in a business in the ratio 2:3:5. After 4 months, A increases his capital by 50%, B decreases his capital by 1/3, and C leaves the capital unchanged. At the end of the year, if the total profit is Rs. 33,000, find the share of B.",
    "options": [
      "Rs. 10,500",
      "Rs. 9,000",
      "Rs. 8,000",
      "Rs. 7,700"
    ],
    "correct": 3,
    "answer": "Rs. 7,700",
    "solution": "A: 2 × 4 + 3 × 8 = 32\nB: 3 × 4 + 2 × 8 = 28\nC: 5 × 12 = 60\nTotal = 120, so B's share = 28/120 × 33000 = Rs. 7,700",
    "exam": "CGL Tier II - 19 Jan 2026 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 151,
    "question": "X, Y, and Z form a partnership. X invests Rs. 72,000, Y invests Rs. 54,000, and Z invests Rs. 36,000. After 4 months, Y increases his investment by 20%, while Z reduces his investment by 15%. At the end of 1 year, the total profit earned is Rs. 1,08,000. What is Z's share of the profit?",
    "options": [
      "Rs. 4,84,000/23",
      "Rs. 4,86,000/23",
      "Rs. 4,87,000/23",
      "Rs. 4,85,000/23"
    ],
    "correct": 1,
    "answer": "Rs. 4,86,000/23",
    "solution": "X = 72000 × 12 = 864000\nY = 54000 × 4 + 64800 × 8 = 734400\nZ = 36000 × 4 + 30600 × 8 = 388800\nTotal = 1987200; Z's part = 388800/1987200 = 9/46\nZ's share = 108000 × 9/46 = 4,86,000/23",
    "exam": "CHSL - 13 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Hard"
  },
  {
    "id": 152,
    "question": "A, B, and C started a business. A invested Rs. 80,000, B invested Rs. 50,000, and C invested Rs. 70,000. After 6 months, A added Rs. 20,000 and B withdrew Rs. 10,000. If the total profit after 1 year is Rs. 2,40,000, how much will B receive?",
    "options": [
      "Rs. 52,683",
      "Rs. 63,000",
      "Rs. 72,000",
      "Rs. 81,000"
    ],
    "correct": 0,
    "answer": "Rs. 52,683",
    "solution": "A = 80000 × 6 + 100000 × 6 = 10,80,000\nB = 50000 × 6 + 40000 × 6 = 5,40,000\nC = 70000 × 12 = 8,40,000\nRatio = 108 : 54 : 84 = 18 : 9 : 14\nB = 240000 × 9/41 ≈ Rs. 52,683",
    "exam": "CHSL - 14 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Hard"
  },
  {
    "id": 153,
    "question": "X, Y, and Z invest Rs. 24,000, Rs. 36,000, and Rs. 60,000 respectively in a business. If the total profit after one year is Rs. 60,000, what is Y's share of the profit?",
    "options": [
      "Rs. 18,000",
      "Rs. 20,000",
      "Rs. 22,000",
      "Rs. 24,000"
    ],
    "correct": 0,
    "answer": "Rs. 18,000",
    "solution": "Ratio = 24 : 36 : 60 = 2 : 3 : 5\nY = 60000 × 3/10 = Rs. 18,000",
    "exam": "CHSL - 15 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 154,
    "question": "P and Q invested Rs. 40,000 and Rs. 60,000 respectively in a business. After 4 months, R joined them with an investment of Rs. 80,000. What will be the ratio of their profits at the end of one year?",
    "options": [
      "4 : 6 : 5",
      "5 : 6 : 8",
      "6 : 9 : 8",
      "3 : 4 : 4"
    ],
    "correct": 2,
    "answer": "6 : 9 : 8",
    "solution": "P = 40000 × 12 = 480000\nQ = 60000 × 12 = 720000\nR = 80000 × 8 = 640000\nRatio = 48 : 72 : 64 = 6 : 9 : 8",
    "exam": "CHSL - 15 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 155,
    "question": "X started a business with ₹25,000. Y joined after 3 months with ₹35,000. At the end of the year, what is their profit-sharing ratio?",
    "options": [
      "12:7",
      "25:35",
      "20:21",
      "10:7"
    ],
    "correct": 2,
    "answer": "20:21",
    "solution": "X: 25,000 × 12 = 3,00,000.\nY: 35,000 × 9 = 3,15,000.\nRatio = 300 : 315 = 20 : 21.",
    "exam": "CHSL - 15 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 156,
    "question": "P and Q invest ₹60,000 and ₹45,000 respectively. After 4 months, P withdraws all of his capital. At the end of the year, what is their profit-sharing ratio?",
    "options": [
      "8:3",
      "4:9",
      "4:3",
      "5:4"
    ],
    "correct": 1,
    "answer": "4:9",
    "solution": "P: 60,000 × 4 = 2,40,000.\nQ: 45,000 × 12 = 5,40,000.\nRatio = 24 : 54 = 4 : 9.",
    "exam": "CHSL - 15 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 157,
    "question": "A and B invest Rs. 24,000 and Rs. 36,000 respectively in a business. At the end of the year, B receives Rs. 1200 more than A as profit. What is the total profit?",
    "options": [
      "Rs. 4800",
      "Rs. 6000",
      "Rs. 7200",
      "Rs. 8400"
    ],
    "correct": 1,
    "answer": "Rs. 6000",
    "solution": "Profit ratio = 24000 : 36000 = 2 : 3.\nDifference of 1 part = 1200.\nTotal = 5 parts = Rs. 6000.",
    "exam": "CHSL - 17 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 158,
    "question": "Two partners, P and Q, invest in a business in the ratio 3 : 7. If Q's share in the profit is Rs. 1400, what is the total profit?",
    "options": [
      "1800",
      "2000",
      "2200",
      "2400"
    ],
    "correct": 1,
    "answer": "2000",
    "solution": "Q's share = 7/10 of profit.\nTotal = 1400 × 10/7 = 2000.",
    "exam": "CHSL - 17 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 159,
    "question": "X, Y, and Z invest Rs. 15,000, Rs. 25,000, and Rs. 10,000 respectively in a business for the same period. What percentage of the total profit will Y get?",
    "options": [
      "30%",
      "40%",
      "50%",
      "60%"
    ],
    "correct": 2,
    "answer": "50%",
    "solution": "Total investment = 50,000.\nY's share = 25000/50000 × 100 = 50%.",
    "exam": "CHSL - 17 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 160,
    "question": "In a partnership, the capital ratio between X and Y is 3:5. If X invested Rs 36,000, how much did Y invest?",
    "options": [
      "Rs 50,000",
      "Rs 55,000",
      "Rs 60,000",
      "Rs 65,000"
    ],
    "correct": 2,
    "answer": "Rs 60,000",
    "solution": "3 parts = 36,000 → 1 part = 12,000.\nY = 5 × 12,000 = Rs 60,000.",
    "exam": "CHSL - 18 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 161,
    "question": "X started a business with Rs. 24,000. Y joined after m months with Rs. 32,000. At the end of the year, their profit-sharing ratio is 4 : 3. What is the value of m (up to nearest integer)?",
    "options": [
      "4 months",
      "5 months",
      "6 months",
      "7 months"
    ],
    "correct": 1,
    "answer": "5 months",
    "solution": "24000 × 12 : 32000 × (12 − m) = 4 : 3\n3 × 288000 = 4 × 32000 × (12 − m)\n12 − m = 6.75 → m = 5.25 ≈ 5 months",
    "exam": "CHSL - 19 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 162,
    "question": "A, B, and C start a business. A invests Rs. 6000 for 10 months, B Rs. 5000 for 8 months, and C Rs. 4000 for 6 months. If the total profit is Rs. 589000, find the share of B.",
    "options": [
      "Rs. 120000",
      "Rs. 125000",
      "Rs. 190000",
      "Rs. 135000"
    ],
    "correct": 2,
    "answer": "Rs. 190000",
    "solution": "Capital × time: A = 60000, B = 40000, C = 24000\nRatio = 15 : 10 : 6, total 31 parts\nB's share = 589000 × 10/31 = Rs. 190000",
    "exam": "CHSL - 20 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 163,
    "question": "X and Y invested in a business and the profit-sharing ratio is 5:6. If X invested Rs. 25,000, how much did Y invest?",
    "options": [
      "Rs. 28,000",
      "Rs. 30,000",
      "Rs. 32,000",
      "Rs. 36,000"
    ],
    "correct": 1,
    "answer": "Rs. 30,000",
    "solution": "For the same period, investment ratio = profit ratio = 5 : 6\nY = 25000 × 6/5 = Rs. 30,000",
    "exam": "CHSL - 20 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 164,
    "question": "P, Q, and R invest Rs. 25,000, Rs. 35,000, and Rs. 40,000, respectively, in a business. The profit at the end of the year is Rs. 40,000. What is Q's share of the profit?",
    "options": [
      "Rs. 14,000",
      "Rs. 15,000",
      "Rs. 16,000",
      "Rs. 17,000"
    ],
    "correct": 0,
    "answer": "Rs. 14,000",
    "solution": "Ratio = 25 : 35 : 40 = 5 : 7 : 8 (total 20)\nQ's share = 7/20 × 40000 = Rs. 14,000",
    "exam": "CHSL - 21 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 165,
    "question": "Three partners A, B and C start a business. A invests 80,000 for the entire year. B invests 60,000 but joins the business after 4 months. C invests 40,000 for the entire year. At the end of the year, the total profit is 1,08,000. Find the share of B in the profit.",
    "options": [
      "24,000",
      "27,000",
      "30,000",
      "36,000"
    ],
    "correct": 1,
    "answer": "27,000",
    "solution": "A = 80000 × 12, B = 60000 × 8, C = 40000 × 12\nRatio = 960 : 480 : 480 = 2 : 1 : 1\nB's share = 108000 × 1/4 = 27,000",
    "exam": "CHSL Tier II - 10 Apr 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 166,
    "question": "A, B, and C started a business investing Rs. 50,000, Rs. 70,000, and Rs. 90,000, respectively. After 6 months, C withdrew half of his capital. At the end of the year, what is the ratio of their profits?",
    "options": [
      "20 : 28 : 27",
      "20 : 27 : 28",
      "28 : 20 : 27",
      "27 : 28 : 20"
    ],
    "correct": 0,
    "answer": "20 : 28 : 27",
    "solution": "A = 50,000 × 12 = 6,00,000\nB = 70,000 × 12 = 8,40,000\nC = 90,000 × 6 + 45,000 × 6 = 8,10,000\nRatio = 600 : 840 : 810 = 20 : 28 : 27",
    "exam": "CPO - 10 Dec 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 167,
    "question": "X and Y started a business investing Rs. 60,000 and Rs. 90,000 respectively. After 5 months, X withdrew half his capital, and Y added Rs. 30,000 more. If the total profit at year-end is Rs. 49,500, find X's share.",
    "options": [
      "Rs. 14,555",
      "Rs. 14,305",
      "Rs. 14,150",
      "Rs. 14,025"
    ],
    "correct": 3,
    "answer": "Rs. 14,025",
    "solution": "X = 60000 × 5 + 30000 × 7 = 5,10,000\nY = 90000 × 5 + 120000 × 7 = 12,90,000\nRatio = 51 : 129 = 17 : 43\nX's share = 49500 × 17/60 = Rs. 14,025",
    "exam": "CPO - 9 Dec 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 168,
    "question": "Three people named W, X and Y together start a business by investing ₹40000, ₹20000 and ₹y respectively. W invested his amount for 10 months, X and Y invested their amount for 2 more months than W. One year after starting the business, the sum of profit shares of X and Y was 35% more than that of W and the share of X was 80% of that of Y. Find the sum of the initial investment of W and Y.",
    "options": [
      "₹58000",
      "₹72000",
      "₹46000",
      "₹65000"
    ],
    "correct": 3,
    "answer": "₹65000",
    "solution": "W = 40000 × 10 = 400000; X = 20000 × 12 = 240000\nX + Y = 1.35 × 400000 = 540000, so Y's share = 300000 (X = 80% of Y checks)\n12y = 300000 → y = 25000\nW + Y = 40000 + 25000 = ₹65000",
    "exam": "MTS - 10 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Hard"
  },
  {
    "id": 169,
    "question": "A and B start a business with capitals of Rs. 20,000 and Rs. 45,000. If the profit is divided in the ratio 2 : 3, determine the ratio of the time periods of investment for A and B.",
    "options": [
      "2 : 5",
      "3 : 2",
      "1 : 5",
      "5 : 2"
    ],
    "correct": 1,
    "answer": "3 : 2",
    "solution": "Profit ratio = capital × time\n20000 × a : 45000 × b = 2 : 3\n60000a = 90000b, so a : b = 3 : 2",
    "exam": "MTS - 11 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 170,
    "question": "'P' and 'Q' started a business by investing Rs. 20,800 and Rs. 16,000, respectively. After 'T' months, 'R' joined them by investing 25% more than 'P'. If at the end of 1.5 years, the ratio of profit shares of 'Q' and 'R' is 12:13, respectively, then find the value of 'T'.",
    "options": [
      "9",
      "6",
      "11",
      "7"
    ],
    "correct": 1,
    "answer": "6",
    "solution": "R invests 20800 × 1.25 = 26000\nQ : R = 16000 × 18 : 26000 × (18 − T) = 12 : 13\n26000 × (18 − T) × 12 = 288000 × 13 → 18 − T = 12\nT = 6",
    "exam": "MTS - 12 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 171,
    "question": "A and B start a business with capital of Rs. 25,000 and Rs. 35,000. After 5 months, C joins with Rs. 40,000. After another 3 months, A withdraws Rs. 5,000, and B adds Rs. 10,000, while C continues with the same. At the end of a year, the profit is Rs. 60,000. Find the exact share of profit of C. (within 2 decimal)",
    "options": [
      "Rs. 16,470.59",
      "Rs. 19,550.24",
      "Rs. 22,780.24",
      "Rs. 31,670.24"
    ],
    "correct": 0,
    "answer": "Rs. 16,470.59",
    "solution": "A: 25000 × 8 + 20000 × 4 = 280000.\nB: 35000 × 8 + 45000 × 4 = 460000.\nC: 40000 × 7 = 280000.\nRatio 28 : 46 : 28, total 102.\nC = 60000 × 28/102 = Rs. 16,470.59.",
    "exam": "MTS - 13 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Hard"
  },
  {
    "id": 172,
    "question": "X and Y started a business with capitals of Rs. 45,000 and Rs. 55,000. After 6 months, X added Rs. 5,000 and Y withdrew Rs. 5,000. If the annual profit was Rs. 60,000, find X's share.",
    "options": [
      "Rs. 28,500",
      "Rs. 31,500",
      "Rs. 27,000",
      "Rs. 33,000"
    ],
    "correct": 0,
    "answer": "Rs. 28,500",
    "solution": "X: 45000 × 6 + 50000 × 6 = 570000.\nY: 55000 × 6 + 50000 × 6 = 630000.\nRatio = 57 : 63 = 19 : 21.\nX's share = 60000 × 19/40 = Rs. 28,500.",
    "exam": "MTS - 4 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 173,
    "question": "A and B started a business by investing a total of Rs. 10,000. If A invested for x months less than B, then find the value of x given that A's profit share is Rs. 2,000. Also, A invested Rs. 2,000 less than B, and the total profit earned at the end of the year is Rs. 10,000. (Assuming B invested for 12 months).",
    "options": [
      "5.5 months",
      "6.5 months",
      "7.5 months",
      "8.5 months"
    ],
    "correct": 2,
    "answer": "7.5 months",
    "solution": "B + (B − 2000) = 10000, so B = 6000 and A = 4000\nProfit ratio A : B = 2000 : 8000 = 1 : 4\n4000 × (12 − x) / (6000 × 12) = 1/4\n12 − x = 72000 ÷ 16000 = 4.5\nx = 7.5 months",
    "exam": "MTS - 5 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 174,
    "question": "Three partners P, Q, and R started a business. P invested Rs. 40,000, Q invested Rs. 30,000, and R invested Rs. 50,000. After 4 months, P withdrew Rs. 10,000 and Q invested Rs. 5,000 more. At the end of the year, the firm earned a profit of Rs. 70,000. Find the share of profit of partner Q.",
    "options": [
      "Rs. 15,000",
      "Rs. 30,000",
      "Rs. 25,000",
      "Rs. 20,000"
    ],
    "correct": 3,
    "answer": "Rs. 20,000",
    "solution": "P = 40000 × 4 + 30000 × 8 = 400000\nQ = 30000 × 4 + 35000 × 8 = 400000\nR = 50000 × 12 = 600000\nRatio = 4 : 4 : 6\nQ's share = 70000 × 4/14 = Rs. 20,000",
    "exam": "MTS - 6 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 175,
    "question": "Kamal and Harshit started a business by investing Rs. 4800 and Rs. 6000. After 4 months, Kamal added Rs. 1200 more and Harshit withdrew Rs. 1200 from their respective initial investment. If the annual profit earned by Harshit was Rs. 2600, then find the profit share of Kamal.",
    "options": [
      "Rs. 2800",
      "Rs. 2000",
      "Rs. 2500",
      "Rs. 2200"
    ],
    "correct": 0,
    "answer": "Rs. 2800",
    "solution": "Kamal = 4800 × 4 + 6000 × 8 = 67200\nHarshit = 6000 × 4 + 4800 × 8 = 62400\nRatio = 67200 : 62400 = 14 : 13\nKamal = 2600 × 14/13 = Rs. 2800",
    "exam": "MTS - 6 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 176,
    "question": "X, Y, and Z invest Rs. 12,000, Rs. 15,000, and Rs. 18,000, respectively. X invests for 12 months, Y for 8 months, and Z for 10 months. If the total profit is Rs. 22,000, calculate Y's share.",
    "options": [
      "Rs. 5,085.65",
      "Rs. 5,525.55",
      "Rs. 5,945.95",
      "Rs. 5,125.25"
    ],
    "correct": 2,
    "answer": "Rs. 5,945.95",
    "solution": "X = 12000 × 12 = 144000\nY = 15000 × 8 = 120000\nZ = 18000 × 10 = 180000\nRatio = 12 : 10 : 15 (total 37)\nY = 22000 × 10/37 ≈ Rs. 5,945.95",
    "exam": "MTS - 6 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 177,
    "question": "A and B start a business with investments of Rs. 18,000 and Rs. 24,000, respectively. If the profit-sharing ratio is 3:4, determine the ratio of the time periods for which A and B invested.",
    "options": [
      "1:1",
      "2:5",
      "11:17",
      "7:9"
    ],
    "correct": 0,
    "answer": "1:1",
    "solution": "Profit ratio = 18000 × t₁ : 24000 × t₂ = 3t₁ : 4t₂\n3t₁ : 4t₂ = 3 : 4, so t₁ = t₂\nRatio of times = 1 : 1",
    "exam": "MTS - 9 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  }
];

export const easyMcqQuestions = [];
export const mcqQuestions = [];
