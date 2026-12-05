export const theory = [
  {
    title: "Fundamental Concept",
    content: `Time & Work is one of the most important topics in quantitative aptitude for competitive exams. It deals with the relationship between the number of workers, the time taken to complete a task, and the amount of work done.

If a person can complete a piece of work in 'n' days, then in 1 day that person completes 1/n of the work. This fraction (1/n) is called the **work rate** or **efficiency** of the person.

**Key idea:** Work = Rate x Time. If you know any two, you can find the third.`
  },
  {
    title: "Combined Work",
    content: `If A can do a work in 'a' days and B can do the same work in 'b' days, then:
- A's 1 day work = 1/a
- B's 1 day work = 1/b
- (A + B)'s 1 day work = 1/a + 1/b = (a + b)/(ab)
- A and B together can finish the work in **ab/(a + b)** days.

**Three or More Workers:**
If A, B, and C can individually complete a work in a, b, and c days respectively:
- Together they finish in 1/(1/a + 1/b + 1/c) days.`
  },
  {
    title: "LCM Method (Shortcut)",
    content: `Instead of using fractions, assume Total Work = LCM of the given days. Then each person's per-day work becomes a whole number, making calculations much faster.

**Example:** A does in 12 days, B in 15 days. LCM(12,15) = 60 units.
- A's rate = 60/12 = 5 units/day
- B's rate = 60/15 = 4 units/day
- Together = 9 units/day. Time = 60/9 = 20/3 days.

**Exam tip:** The LCM method is almost always faster than the fraction method in competitive exams.`
  },
  {
    title: "Workers Joining or Leaving Midway",
    content: `When a worker joins after some days or leaves before the work is completed, calculate the work done in each phase separately. The sum of fractional works done in all phases equals 1 (the whole work).

**Alternate Day Work:**
When A and B work on alternate days (A on day 1, B on day 2, A on day 3, ...), find the work done in 2 consecutive days (one cycle), then determine how many full cycles fit and handle the remainder.`
  },
  {
    title: "Efficiency Ratio & Men-Days-Hours",
    content: `**Efficiency Ratio:**
If A is k times as efficient as B, and B takes 'b' days, then A takes b/k days.

**Men-Days-Hours Concept (Chain Rule):**
M1 x D1 x H1 / W1 = M2 x D2 x H2 / W2
Where M = number of men, D = days, H = hours per day, W = work done.

**Work Equivalence:**
If 1 man = 2 women = 3 children (in terms of work capacity), then:
- 1 man's work = 2 women's work = 3 children's work
- To convert: find the work capacity ratio and substitute.`
  },
  {
    title: "Pipes and Cisterns",
    content: `Filling pipes do positive work, emptying pipes (leaks) do negative work.
- If a pipe fills a tank in 'a' hours, its rate = 1/a (positive).
- If a leak empties the tank in 'b' hours, its rate = 1/b (negative).
- Net rate when both operate = 1/a - 1/b.

**Competitive/Destructive Work:**
When one agent builds and another destroys (e.g., one pipe fills, another empties), net work = builder's rate - destroyer's rate.`
  },
  {
    title: "Work and Wages & Special Cases",
    content: `**Work and Wages:**
Wages are distributed in the ratio of total work done by each person.
Wages of A : Wages of B = r_A : r_B = (days taken by B) : (days taken by A).

**Percentage-Based Work:**
If a person completes x% of work per day, then total days = 100/x.

**Contractor Problems:**
A contractor employs workers to finish in planned days. If after some days, work is behind schedule, additional workers are needed. Use: remaining work / (new rate) = remaining days.

**Increasing/Decreasing Workers:**
If additional workers join each day, the total work done forms an arithmetic series. Sum = n/2 x (2a + (n-1)d).`
  }
];

export const formulas = [
  {
    title: "Basic Combined Work",
    formula: "Time = (a * b) / (a + b)",
    description: "If A can do work in 'a' days and B in 'b' days, together they finish in ab/(a+b) days."
  },
  {
    title: "Work Rate",
    formula: "Rate = 1 / Time",
    description: "If a person completes the work in 'n' days, their per-day work rate is 1/n."
  },
  {
    title: "Three Workers Combined",
    formula: "Time = 1 / (1/a + 1/b + 1/c)",
    description: "If A, B, C take a, b, c days individually, together they finish in 1/(1/a + 1/b + 1/c) days."
  },
  {
    title: "Work Done",
    formula: "Work Done = Rate * Time",
    description: "The fraction of work completed equals the work rate multiplied by the number of days worked."
  },
  {
    title: "Men-Days-Hours Formula",
    formula: "M1 * D1 * H1 / W1 = M2 * D2 * H2 / W2",
    description: "Chain rule connecting number of workers, days, hours per day, and total work. Used when any of these variables change."
  },
  {
    title: "Efficiency Ratio",
    formula: "Time_A / Time_B = Efficiency_B / Efficiency_A",
    description: "Time taken is inversely proportional to efficiency. If A is twice as efficient as B, A takes half the time."
  },
  {
    title: "Remaining Work",
    formula: "Remaining Work = 1 - Work Done",
    description: "After some portion of work is completed, the remaining fraction is (1 - completed fraction)."
  },
  {
    title: "Wages Distribution",
    formula: "Wage_A / Wage_B = Work_A / Work_B",
    description: "Wages are distributed in proportion to the amount of work done by each person."
  },
  {
    title: "Pipes - Net Filling Rate",
    formula: "Net Rate = 1/a - 1/b",
    description: "If a filling pipe takes 'a' hours and a leak empties in 'b' hours (b > a for net filling), net rate = 1/a - 1/b."
  },
  {
    title: "LCM Method",
    formula: "Total Work = LCM of individual times; Rate = Total Work / Individual Time",
    description: "Assume total work as LCM of all given times. Each person's rate becomes a whole number, simplifying arithmetic."
  },
  {
    title: "Work Equivalence",
    formula: "n1 * e1 = n2 * e2",
    description: "If 1 man = k women in efficiency, then n men = n*k women. Used for converting between different types of workers."
  },
  {
    title: "Percentage Efficiency",
    formula: "Days = 100 / (Efficiency %)",
    description: "If a worker completes x% of work per day, total days needed = 100/x."
  }
];

export const sampleQuestions = [
  {
    id: 1,
    question: "A can do a piece of work in 10 days and B can do it in 15 days. In how many days will they finish it working together?",
    solution: "A's 1 day work = 1/10. B's 1 day work = 1/15. Combined = 1/10 + 1/15 = (3+2)/30 = 5/30 = 1/6. Together they finish in 6 days.\n\nBy LCM method: Total work = LCM(10,15) = 30 units. A = 3 units/day, B = 2 units/day. Combined = 5 units/day. Time = 30/5 = 6 days."
  },
  {
    id: 2,
    question: "A can complete a work in 12 days. B is 50% more efficient than A. How many days does B need to finish the same work?",
    solution: "A's rate = 1/12. B is 50% more efficient, so B's rate = 1.5 x (1/12) = 1/8. B can finish the work in 8 days.\n\nAlternatively: Efficiency ratio A:B = 2:3. Time ratio = 3:2. B takes 12 x (2/3) = 8 days."
  },
  {
    id: 3,
    question: "A and B together can do a piece of work in 12 days. A alone can do it in 20 days. B works alone for 10 days and then A joins. In how many more days will the work be finished?",
    solution: "B's rate = 1/12 - 1/20 = (5-3)/60 = 1/30. B works alone 10 days: 10/30 = 1/3 done. Remaining = 2/3. A+B rate = 1/12. Time = (2/3) / (1/12) = 8 days."
  },
  {
    id: 4,
    question: "12 men can complete a work in 18 days working 8 hours a day. How many men are needed to complete the same work in 12 days working 6 hours a day?",
    solution: "Using M1 x D1 x H1 = M2 x D2 x H2:\n12 x 18 x 8 = M2 x 12 x 6\n1728 = 72 x M2\nM2 = 24 men."
  },
  {
    id: 5,
    question: "A pipe can fill a tank in 6 hours. Another pipe can empty the tank in 10 hours. If both pipes are opened together, in how many hours will the tank be filled?",
    solution: "Filling rate = 1/6 per hour. Emptying rate = 1/10 per hour. Net rate = 1/6 - 1/10 = (5-3)/30 = 2/30 = 1/15. The tank will be filled in 15 hours.\n\nBy LCM method: LCM(6,10) = 30 units. Fill = 5 units/hr, Empty = 3 units/hr. Net = 2 units/hr. Time = 30/2 = 15 hours."
  }
];

export const practiceQuestions = [
  {
    "id": 1,
    "question": "A and B can do a work in 10 days and 40 days, respectively. How long will it take together to complete the work?",
    "options": [
      "12 days",
      "8 days",
      "15 days",
      "20 days"
    ],
    "correct": 1,
    "answer": "8 days",
    "solution": "A does 1/10 of the work per day and B does 1/40 per day.\nTogether per day: 1/10 + 1/40 = 4/40 + 1/40 = 5/40 = 1/8.\nSo together they need 8 days.",
    "exam": "CHSL - 1 July 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 2,
    "question": "A and B can do a piece of work in 8 days and B alone can do the same work in 16 days. In how many days can A alone do the same work?",
    "options": [
      "24 days",
      "10 days",
      "18 days",
      "16 days"
    ],
    "correct": 3,
    "answer": "16 days",
    "solution": "Take total work = LCM(8, 16) = 16 units.\nA + B do 16/8 = 2 units per day.\nB alone does 16/16 = 1 unit per day.\nSo A does 2 - 1 = 1 unit per day.\nA alone needs 16/1 = 16 days.",
    "exam": "CHSL - 1 July 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 3,
    "question": "A and B can do a piece of work in 9 days and 15 days, respectively. If they work together, then the work will be completed in:",
    "options": [
      "3 3/8 days",
      "2 1/8 days",
      "5 5/8 days",
      "4 5/8 days"
    ],
    "correct": 2,
    "answer": "5 5/8 days",
    "solution": "A's rate = 1/9 per day, B's rate = 1/15 per day.\nCombined rate = 1/9 + 1/15 = (5 + 3)/45 = 8/45.\nTime together = 45/8 = 5 5/8 days.",
    "exam": "CHSL - 1 July 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 4,
    "question": "Arvind works 4 times as fast as Suresh. If Suresh can complete a work in 20 days alone, then find the number of days in which Arvind and Suresh can together finish the work.",
    "options": [
      "6",
      "5",
      "3",
      "4"
    ],
    "correct": 3,
    "answer": "4",
    "solution": "Let Suresh do 1 unit/day; Arvind is 4 times as fast, so 4 units/day.\nSuresh takes 20 days, so total work = 20 units.\nTogether they do 4 + 1 = 5 units/day.\nTime = 20/5 = 4 days.",
    "exam": "CPO - 27 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 5,
    "question": "A and B can do a work in 13 days and 26 days, respectively. If they work for a day alternately, starting with A, then in how many days will the work be completed?",
    "options": [
      "16",
      "17",
      "14",
      "13"
    ],
    "correct": 1,
    "answer": "17",
    "solution": "Total work = LCM(13, 26) = 26 units.\nA does 26/13 = 2 units/day, B does 1 unit/day.\nWorking on alternate days, each 2-day pair gives 3 units.\nIn 16 days (8 pairs): 24 units done, 2 units left.\nOn day 17 A does exactly 2 units, so the work takes 17 days.",
    "exam": "CPO - 27 Jun 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 6,
    "question": "A can complete 4/5 part of a work in 10 days. B is 5 times as efficient as A. In how many days will B alone complete the same work?",
    "options": [
      "2.5 days",
      "2 days",
      "1.5 days",
      "3 days"
    ],
    "correct": 0,
    "answer": "2.5 days",
    "solution": "A does 4/5 of the work in 10 days, so A's rate = (4/5)/10 = 2/25 per day.\nB works 5 times as fast: 5 × 2/25 = 2/5 per day.\nB alone needs 1 ÷ 2/5 = 5/2 = 2.5 days.",
    "exam": "GD Con - 29 Feb 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 7,
    "question": "B alone can complete half of a work in 150 days. In 30 days what percentage of the work will be completed by B?",
    "options": [
      "11 percent",
      "15 percent",
      "10 percent",
      "12.5 percent"
    ],
    "correct": 2,
    "answer": "10 percent",
    "solution": "B does half the work in 150 days, so B alone needs 300 days for the whole work.\nB's rate = 1/300 per day.\nIn 30 days B does 30/300 = 1/10 of the work.\nThat is 10% of the work.",
    "exam": "GD Con - 29 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 8,
    "question": "If D can do 10 percent of a work in 3 days, then D can complete the entire work in how many days?",
    "options": [
      "42 days",
      "31 days",
      "30 days",
      "36 days"
    ],
    "correct": 2,
    "answer": "30 days",
    "solution": "D finishes 10% of the work in 3 days.\nThe full work is 10 times that much.\nTime = 3 × 10 = 30 days.",
    "exam": "GD Con - 29 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 9,
    "question": "Three friends can complete a puzzle in 4 hours. If they invite two more friends to help, how long will it take to complete the same puzzle?",
    "options": [
      "132 minutes",
      "120 minutes",
      "130 minutes",
      "144 minutes"
    ],
    "correct": 3,
    "answer": "144 minutes",
    "solution": "Three friends finish the puzzle in 4 hours, so 3R = 1/4 where R is one person's hourly rate.\nR = 1/12 puzzle per hour.\nFive people work at 5/12 puzzle per hour.\nTime = 12/5 = 2.4 hours = 2.4 × 60 = 144 minutes.",
    "exam": "GD Con - 29 Feb 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 10,
    "question": "C and D together can complete work in 40 days. C is 40 percent more efficient than D. C alone can complete the same work in how many days?",
    "options": [
      "470/7",
      "480/11",
      "480/7",
      "460/9"
    ],
    "correct": 2,
    "answer": "480/7",
    "solution": "Let D's rate be x per day; C is 40% more efficient, so C's rate = 1.4x.\nTogether they finish in 40 days: x + 1.4x = 2.4x = 1/40.\nx = 1/96, so C's rate = 1.4/96 = 7/480.\nC alone needs 480/7 days.",
    "exam": "GD Con - 29 Feb 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 11,
    "question": "Raj is 20 percent less efficient than Rahul. If Rahul can make a computer in 20 days, then Raj can make the same computer in how many days?",
    "options": [
      "27 days",
      "35 days",
      "30 days",
      "25 days"
    ],
    "correct": 3,
    "answer": "25 days",
    "solution": "Rahul makes a computer in 20 days, so his rate = 1/20 per day.\nRaj is 20% less efficient: 0.8 × 1/20 = 1/25 per day.\nRaj needs 25 days.",
    "exam": "GD Con - 29 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 12,
    "question": "A alone can complete a work in 20/3 days. A and B together can complete it in 5 days. How long will B alone take to complete the work?",
    "options": [
      "15 days",
      "18 days",
      "22 days",
      "20 days"
    ],
    "correct": 3,
    "answer": "20 days",
    "solution": "A alone needs 20/3 days, so A's rate = 3/20 per day.\nA + B finish in 5 days, so combined rate = 1/5 = 4/20.\nB's rate = 4/20 - 3/20 = 1/20.\nB alone needs 20 days.",
    "exam": "GD Con - 29 Feb 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 13,
    "question": "Arvind can do a work in 20 days and Bakshi in 22 days. If they work on it together for 5 days, then the fraction of the work that is left is:",
    "options": [
      "28/15",
      "17/7",
      "23/44",
      "63/20"
    ],
    "correct": 2,
    "answer": "23/44",
    "solution": "Total work = LCM(20, 22) = 220 units.\nArvind does 220/20 = 11 units/day, Bakshi does 220/22 = 10 units/day.\nIn 5 days together: 5 × 21 = 105 units.\nWork left = 220 - 105 = 115 units.\nFraction left = 115/220 = 23/44.",
    "exam": "GD Con - 21 Feb 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 14,
    "question": "P and Q together can complete a work in 30 days. Q and R together can complete the same work in 37.5 days. R and P together can complete the same work in 150 days. In how many days can all three complete the same work while working together?",
    "options": [
      "20 days",
      "25 days",
      "35 days",
      "30 days"
    ],
    "correct": 3,
    "answer": "30 days",
    "solution": "Total work = LCM(30, 37.5, 150) = 150 units.\nP + Q = 150/30 = 5, Q + R = 150/37.5 = 4, R + P = 150/150 = 1 unit/day.\nAdding: 2(P + Q + R) = 10, so P + Q + R = 5 units/day.\nTime together = 150/5 = 30 days.",
    "exam": "GD Con - 21 Feb 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 15,
    "question": "A and B can complete a job together in 12.5 days; B and C can complete the same job together in 18.75 days, while C and A can complete the same job together in 15 days. In how many days will A, B, and C together be able to complete the same job alongside D, who is only 40% as efficient as C?",
    "options": [
      "9 1/3",
      "9 2/3",
      "9 7/27",
      "9 17/27"
    ],
    "correct": 2,
    "answer": "9 7/27",
    "solution": "Total work = LCM(12.5, 18.75, 15) = 75 units.\nA + B = 75/12.5 = 6, B + C = 75/18.75 = 4, A + C = 75/15 = 5 units/day.\nA + B + C = (6 + 4 + 5)/2 = 7.5 units/day, so C = 7.5 - 6 = 1.5.\nD = 0.4 × C = 0.6 units/day.\nAll four: 7.5 + 0.6 = 8.1 units/day.\nTime = 75/8.1 = 250/27 = 9 7/27 days.",
    "exam": "CGL Tier II - 26 Oct 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 16,
    "question": "A and B can individually complete a piece of work in 18 days and 30 days, respectively. A and B started working together, but A left 16 2/3 days before the work is completed and B alone completed the rest of the work. For how many days did A work?",
    "options": [
      "4",
      "5",
      "6",
      "3"
    ],
    "correct": 1,
    "answer": "5",
    "solution": "Total work = LCM(18, 30) = 90 units.\nA does 90/18 = 5 units/day, B does 90/30 = 3 units/day.\nB works alone for 50/3 days: 50/3 × 3 = 50 units.\nRemaining = 90 - 50 = 40 units.\nA and B together: 40/(5 + 3) = 5 days.",
    "exam": "CGL - 20 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 17,
    "question": "(N + 18) persons, each working for 7.5 hours a day, can complete 48% of a work in 20 days. (N + 12) persons can complete the remaining work in 30 days if each of them works for 6.5 hours per day. Determine the value of N.",
    "options": [
      "18",
      "16",
      "20",
      "22"
    ],
    "correct": 0,
    "answer": "18",
    "solution": "Use (men × days × hours)/work = constant.\nFirst part: (N + 18) men, 20 days, 7.5 h/day, 48% of work.\nSecond part: (N + 12) men, 30 days, 6.5 h/day, remaining 52%.\n(N + 18) × 7.5 × 20/48 = (N + 12) × 30 × 6.5/52.\n3.125(N + 18) = 3.75(N + 12), so 0.625N = 56.25 - 45 = 11.25.\nN = 18.",
    "exam": "CGL - 19 July 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 18,
    "question": "Sarthak and Mohan have been assigned a work to design a room for a ceremony. Sarthak can design the entire room in 12 days, while Mohan can design the room in 15 days. In how many days will the work be completed if they work together? (Rounded off to 2 decimal places).",
    "options": [
      "5.67",
      "6.67",
      "7.33",
      "6.00"
    ],
    "correct": 1,
    "answer": "6.67",
    "solution": "Total work = LCM(12, 15) = 60 units.\nSarthak does 60/12 = 5 units/day, Mohan does 60/15 = 4 units/day.\nTogether: 60/(5 + 4) = 60/9 = 6.67 days.",
    "exam": "CGL - 17 July 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 19,
    "question": "A alone can finish a work in 15 days. A works only for the first two days and the last two days. The rest work is done by B and the work is completed in 20 days. In how many days A and B together can finish the work?",
    "options": [
      "90/8",
      "80/7",
      "80/9",
      "70/8"
    ],
    "correct": 2,
    "answer": "80/9",
    "solution": "Let A's and B's daily rates be x and y; A alone needs 15 days, so total = 15x.\nA worked the first and last 2 days (4 days) and B worked 16 days: 4x + 16y = 15x.\nSo 16y = 11x, giving x : y = 16 : 11.\nTotal work = 15 × 16 = 240 units.\nTogether they do 16 + 11 = 27 units/day, so time = 240/27 = 80/9 days.",
    "exam": "CGL - 18 July 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 20,
    "question": "Amar can complete a work in 15 days, and Prem, in 12 days. Starting with Amar, they work on alternate days. In how many days will the work be completed?",
    "options": [
      "13 2/5",
      "12 1/6",
      "13 1/2",
      "13"
    ],
    "correct": 0,
    "answer": "13 2/5",
    "solution": "Total work = LCM(15, 12) = 60 units.\nAmar does 4 units/day, Prem does 5 units/day.\nOn alternate days starting with Amar, each 2-day pair gives 9 units.\nIn 13 days (6 pairs + Amar's day): 54 + 4 = 58 units.\nRemaining 2 units are done by Prem in 2/5 day.\nTotal = 13 2/5 days.",
    "exam": "CGL - 18 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 21,
    "question": "A and B alone can do a piece of work in 4 and 9 days, respectively. In how many days will the work be completed, if they both work on alternate days, starting with B?",
    "options": [
      "5 1/3",
      "5 2/3",
      "5",
      "5 1/4"
    ],
    "correct": 1,
    "answer": "5 2/3",
    "solution": "Total work = LCM(4, 9) = 36 units.\nA does 9 units/day, B does 4 units/day.\nOn alternate days starting with B, each 2-day pair gives 13 units.\nIn 5 days (2 pairs + B's day): 26 + 4 = 30 units.\nRemaining 6 units are done by A in 6/9 = 2/3 day.\nTotal = 5 2/3 days.",
    "exam": "CGL - 18 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 22,
    "question": "Raja and Rocky together can complete painting work in 5 days. Together, they both start painting, but after 2 days, Rocky falls sick and leaves the work. If Raja completes the remaining painting in 4 days, find the number of days in which Rocky alone can do the work.",
    "options": [
      "12 days",
      "15 days",
      "20 days",
      "10 days"
    ],
    "correct": 2,
    "answer": "20 days",
    "solution": "Let Raja's and Rocky's daily rates be X and Y; together they finish in 5 days.\nFrom the question: 2(X + Y) + 4X = 5(X + Y).\nThis gives 6X + 2Y = 5X + 5Y, so X = 3Y.\nTotal work = 5 × (3 + 1) = 20 units with Y = 1.\nRocky alone needs 20/1 = 20 days.",
    "exam": "CGL - 18 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 23,
    "question": "A and B can do a piece of work in 5 days and 10 days, respectively. They began the work together, but A left after some days and B finished the remaining work in 8 days. After how many days did A leave?",
    "options": [
      "3 1/8",
      "5 1/8",
      "6 1/8",
      "2/3"
    ],
    "correct": 3,
    "answer": "2/3",
    "solution": "Total work = LCM(5, 10) = 10 units.\nA does 2 units/day, B does 1 unit/day.\nLet A leave after D days; B works 8 days in all.\n(A + B) × D + B × 8 = 10, so 3D + 8 = 10.\nD = 2/3.",
    "exam": "CGL - 18 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 24,
    "question": "A and B can finish a work in 10 days, B and C can finish it in 12 days and C and A can finish it in 6 days. In how many days A alone can finish the work?",
    "options": [
      "120/9",
      "12",
      "120/11",
      "121/12"
    ],
    "correct": 2,
    "answer": "120/11",
    "solution": "Total work = LCM(10, 12, 6) = 60 units.\nA + B = 6, B + C = 5, C + A = 10 units/day.\n2(A + B + C) = 21, so A + B + C = 21/2.\nA = 21/2 - 5 = 11/2 units/day (subtracting B + C).\nA alone needs 60 ÷ 11/2 = 120/11 days.",
    "exam": "CGL - 18 July 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 25,
    "question": "Pratima and Diksha can complete typing work separately in 10 hours and 15 hours, respectively. After typing for 4 hours alone, Pratima leaves the work. In how many hours will Diksha complete the remaining typing work?",
    "options": [
      "8",
      "10",
      "9",
      "7"
    ],
    "correct": 2,
    "answer": "9",
    "solution": "Total work = LCM(10, 15) = 30 units.\nPratima does 3 units/hour, Diksha does 2 units/hour.\nPratima works 4 hours: 4 × 3 = 12 units.\nRemaining 18 units are done by Diksha in 18/2 = 9 hours.",
    "exam": "CGL - 17 July 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 26,
    "question": "12 men and 16 boys can do a piece of work in 5 days, while 13 men and 24 boys can do it in 4 days. In how many days can 29 men and 22 boys complete the work?",
    "options": [
      "2.5",
      "2.45",
      "2.6",
      "2.4"
    ],
    "correct": 0,
    "answer": "2.5",
    "solution": "Let a man's and a boy's daily rates be M and B.\n(12M + 16B) × 5 = (13M + 24B) × 4, so 60M + 80B = 52M + 96B.\n8M = 16B, so M = 2B (take B = 1, M = 2).\nTotal work = (24 + 16) × 5 = 200 units.\n29 men and 22 boys do 58 + 22 = 80 units/day.\nTime = 200/80 = 2.5 days.",
    "exam": "CGL - 17 July 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 27,
    "question": "15 men and 21 women, working together, can do a job in 56 days, while 12 men and 24 women, working together, can do the same job in 64 days. In how many days can the same job be done by 18 men and 24 women, working together?",
    "options": [
      "47 6/19",
      "47 5/19",
      "47 9/19",
      "47 3/19"
    ],
    "correct": 3,
    "answer": "47 3/19",
    "solution": "Let a man's and a woman's daily rates be M and W.\n(15M + 21W) × 56 = (12M + 24W) × 64, so 840M + 1176W = 768M + 1536W.\n72M = 360W, so M = 5W (take W = 1, M = 5).\nTotal work = (75 + 21) × 56 = 5376 units.\n18 men and 24 women do 90 + 24 = 114 units/day.\nTime = 5376/114 = 896/19 = 47 3/19 days.",
    "exam": "CGL - 17 July 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 28,
    "question": "A can do 20% of a job in 7 days and B can do 25% of the job in 7 days if they worked alone. How much of the job (in percentage) can they complete in 7 days if they worked together?",
    "options": [
      "38%",
      "52%",
      "56%",
      "45%"
    ],
    "correct": 3,
    "answer": "45%",
    "solution": "A does 20% in 7 days, so A alone needs 35 days.\nB does 25% in 7 days, so B alone needs 28 days.\nTotal work = LCM(35, 28) = 140 units; A does 4, B does 5 units/day.\nIn 7 days together: 7 × 9 = 63 units.\nPercentage = 63/140 × 100 = 45%.",
    "exam": "CGL - 17 July 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 29,
    "question": "A can complete a work in 18 days, while B can complete it in 12 days. B worked on it for 4 days. How long will A take to finish the remaining work?",
    "options": [
      "16 days",
      "12 days",
      "14 days",
      "10 days"
    ],
    "correct": 1,
    "answer": "12 days",
    "solution": "Total work = LCM(18, 12) = 36 units.\nA does 2 units/day, B does 3 units/day.\nB works 4 days: 12 units.\nRemaining 24 units are done by A in 24/2 = 12 days.",
    "exam": "CGL - 17 July 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 30,
    "question": "A and B can finish a piece of work in 12 days and 18 days respectively. A starts the work and they work alternately, then in how many days will the work be completed?",
    "options": [
      "14 2/3",
      "14 1/3",
      "15 1/3",
      "15 2/3"
    ],
    "correct": 1,
    "answer": "14 1/3",
    "solution": "Total work = LCM(12, 18) = 36 units.\nA does 3 units/day, B does 2 units/day.\nOn alternate days (A first), each 2-day pair gives 5 units.\nIn 14 days (7 pairs): 35 units, leaving 1 unit.\nOn day 15 A does 1 unit in 1/3 day.\nTotal = 14 1/3 days.",
    "exam": "CGL - 20 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 31,
    "question": "In a factory, a piece of work is completed by Raima in 15 days while Joe can finish it in 10 days. The factory manager has to complete the work as soon as possible and so he orders Joe and Raima to work together. How many days will they take to complete the work?",
    "options": [
      "5",
      "8",
      "7",
      "6"
    ],
    "correct": 3,
    "answer": "6",
    "solution": "Raima's 1 day work = 1/15, Joe's 1 day work = 1/10\nTogether per day = 1/15 + 1/10 = (2 + 3)/30 = 5/30 = 1/6\nTime taken together = 6 days",
    "exam": "CGL - 20 July 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 32,
    "question": "A, B and C can do a work in 10 days, 15 days, and 20 days, respectively. They finished that work together and got Rs. 2,600 as wages. Find C's wage.",
    "options": [
      "Rs 550",
      "Rs 600",
      "Rs 575",
      "Rs 625"
    ],
    "correct": 1,
    "answer": "Rs 600",
    "solution": "1 day work: A = 1/10, B = 1/15, C = 1/20\nWages are shared in the ratio of work done = 1/10 : 1/15 : 1/20\nMultiply by 60: ratio = 6 : 4 : 3 (total 13 parts)\nC's wage = 3/13 × 2600 = Rs 600",
    "exam": "CGL - 20 July 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 33,
    "question": "A man can finish a work in 10 days and a woman can finish it in 12 days. In how many days will the work be finished by a man and a woman, working together every day?",
    "options": [
      "60/11",
      "61/10",
      "31/10",
      "30/11"
    ],
    "correct": 0,
    "answer": "60/11",
    "solution": "Man's 1 day work = 1/10, woman's 1 day work = 1/12\nTogether per day = 1/10 + 1/12 = (6 + 5)/60 = 11/60\nTime taken = 60/11 days",
    "exam": "CGL - 20 July 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 34,
    "question": "If one man or two women or three boys can finish a work in 121 days, then how many days will one man, one woman and one boy together take to finish the same work?",
    "options": [
      "66",
      "44",
      "88",
      "55"
    ],
    "correct": 0,
    "answer": "66",
    "solution": "1 man = 2 women = 3 boys, so 1 woman = M/2 and 1 boy = M/3 (in man-units)\nOne man + one woman + one boy = M + M/2 + M/3 = 11M/6\nWork = 1 man × 121 days\nDays needed = 121 ÷ (11/6) = 121 × 6/11 = 66 days",
    "exam": "CGL - 20 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 35,
    "question": "14 Persons can build a house in 60 days. How long will it take 30 persons to build the same house, provided that they all work at the same rate?",
    "options": [
      "28 days",
      "30 days",
      "32 days",
      "56 days"
    ],
    "correct": 0,
    "answer": "28 days",
    "solution": "Work = persons × days = 14 × 60 = 840 person-days\nWith 30 persons: D = 840/30\nD = 28 days",
    "exam": "CGL - 19 July 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 36,
    "question": "(N + 15) persons, each working for 9 hours a day, can complete 36% of a work in 8 days. (N + 9) persons can complete the remaining work in 20 days, if each of them works for 7 hours per day. Determine the value of N.",
    "options": [
      "55",
      "52",
      "64",
      "50"
    ],
    "correct": 0,
    "answer": "55",
    "solution": "Use (men × days × hours)/work = constant\nFirst part: (N + 15) × 8 × 9 done 36% = 0.36 of work\nSecond part: (N + 9) × 20 × 7 did the remaining 64% = 0.64\n(N + 15) × 72/0.36 = (N + 9) × 140/0.64, i.e. (N + 15) × 200 = (N + 9) × 218.75\nDivide by 6.25: 32(N + 15) = 35(N + 9) ⇒ 32N + 480 = 35N + 315\n3N = 165 ⇒ N = 55",
    "exam": "CGL - 19 July 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 37,
    "question": "12 men can complete a work in 10 days. How many more men are required to complete the work in 6 days?",
    "options": [
      "24",
      "10",
      "8",
      "20"
    ],
    "correct": 2,
    "answer": "8",
    "solution": "Work = 12 men × 10 days = 120 man-days\nMen needed for 6 days = 120/6 = 20\nExtra men required = 20 - 12 = 8",
    "exam": "CGL - 19 July 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 38,
    "question": "A can do a work in 4 days and B in 12 days. If they work on it together for 2 days, then the fraction of the work that will be left is:",
    "options": [
      "2/3",
      "2/5",
      "1/3",
      "1/5"
    ],
    "correct": 2,
    "answer": "1/3",
    "solution": "Take total work = LCM(4, 12) = 12 units\nA's rate = 12/4 = 3 units/day, B's rate = 12/12 = 1 unit/day\nTogether = 4 units/day; in 2 days they do 8 units\nWork left = 12 - 8 = 4 units\nFraction left = 4/12 = 1/3",
    "exam": "CGL - 19 July 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 39,
    "question": "Anil and Bipin together can complete a work in 15 days, while Bipin alone can finish it 20 days. In how many days can Anil alone finish the work?",
    "options": [
      "40",
      "60",
      "65",
      "30"
    ],
    "correct": 1,
    "answer": "60",
    "solution": "Take total work = LCM(15, 20) = 60 units\nAnil + Bipin rate = 60/15 = 4 units/day\nBipin's rate = 60/20 = 3 units/day\nAnil's rate = 4 - 3 = 1 unit/day\nAnil alone takes 60/1 = 60 days",
    "exam": "CGL - 19 July 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 40,
    "question": "In a company, a piece of work can be completed in 4, 6, and 18 days alone by R, S, and T, respectively. In how many days will the work be completed if they work together? (Rounded off to 2 decimal places)",
    "options": [
      "3.32",
      "2.12",
      "42",
      "3.21"
    ],
    "correct": 1,
    "answer": "2.12",
    "solution": "Take total work = LCM(4, 6, 18) = 36 units\nRates: R = 36/4 = 9, S = 36/6 = 6, T = 36/18 = 2 units/day\nCombined rate = 9 + 6 + 2 = 17 units/day\nTime = 36/17 ≈ 2.12 days",
    "exam": "CGL - 18 July 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 41,
    "question": "Supraja and Kausalya can complete a work in 30 days and 20 days, respectively. If Supraja starts the work and they work on alternate days, in how many days will 75% of the work be completed?",
    "options": [
      "28",
      "24",
      "20",
      "18"
    ],
    "correct": 3,
    "answer": "18",
    "solution": "Take total work = LCM(30, 20) = 60 units\nSupraja's rate = 2 units/day, Kausalya's rate = 3 units/day\nWorking alternately, each 2-day cycle completes 2 + 3 = 5 units\n75% of the work = 3/4 × 60 = 45 units\nCycles needed = 45/5 = 9, so days = 9 × 2 = 18 days",
    "exam": "CGL - 20 July 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 42,
    "question": "A and B working together can finish a piece of work in 8 days while B alone can do it in 24 days. In how many days can A alone finish the work?",
    "options": [
      "10",
      "16",
      "12",
      "14"
    ],
    "correct": 2,
    "answer": "12",
    "solution": "Take total work = LCM(8, 24) = 24 units\nA + B rate = 24/8 = 3 units/day\nB's rate = 24/24 = 1 unit/day\nA's rate = 3 - 1 = 2 units/day\nA alone takes 24/2 = 12 days",
    "exam": "CGL - 20 July 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 43,
    "question": "P and Q can do a job in 24 days, Q and R can do it in 30 days, while P and R can do it in 40 days. X is four times as efficient as P, Y is half as efficient as Q, and Z is 2.5 times as efficient as R. Determine the number of days required to complete the same job if X, Y and Z work together.",
    "options": [
      "9",
      "12",
      "8",
      "10"
    ],
    "correct": 3,
    "answer": "10",
    "solution": "Take total work = LCM(24, 30, 40) = 120 units\nP + Q = 5, Q + R = 4, P + R = 3 units/day\nP + Q + R = (5 + 4 + 3)/2 = 6 ⇒ P = 6 - 4 = 2, Q = 6 - 3 = 3, R = 6 - 5 = 1\nX = 4 × 2 = 8, Y = 3/2 = 1.5, Z = 2.5 × 1 = 2.5 units/day\nX + Y + Z = 12 units/day ⇒ time = 120/12 = 10 days",
    "exam": "CGL - 20 July 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 44,
    "question": "Suresh and Anil are working on a special project. Suresh takes 5 hours to type 40 pages and Anil needs 6 hours to type 32 pages on a computer. How much time will it take them to type a 110-page assignment if they work on two different computers?",
    "options": [
      "8 hours 15 minutes",
      "8 hours",
      "7 hours 35 minutes",
      "8 hours 40 minutes"
    ],
    "correct": 0,
    "answer": "8 hours 15 minutes",
    "solution": "Suresh types 40 pages in 5 hours ⇒ 8 pages/hour\nAnil types 32 pages in 6 hours ⇒ 16/3 pages/hour\nCombined rate = 8 + 16/3 = 40/3 pages/hour\nTime for 110 pages = 110 ÷ (40/3) = 330/40 = 8.25 hours\n8.25 hours = 8 hours 15 minutes",
    "exam": "CGL - 18 July 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 45,
    "question": "A man and a woman can finish a work together in half the time taken by a woman and a boy together. A boy can finish the work alone in 20 days and 2 women together can finish it in 30 days. In how many days will the work be finished by 4 men?",
    "options": [
      "2",
      "2.14",
      "2.5",
      "3"
    ],
    "correct": 1,
    "answer": "2.14",
    "solution": "Take total work = LCM(20, 60) = 60 units (2 women take 30 days, so 1 woman takes 60 days)\nBoy's rate = 60/20 = 3, woman's rate = 60/60 = 1 unit/day\nWoman + boy = 4 units/day\nMan + woman takes half the time, so has double the rate = 8 units/day\nMan's rate = 8 - 1 = 7 units/day\n4 men take 60/(4 × 7) = 60/28 ≈ 2.14 days",
    "exam": "CGL - 18 July 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 46,
    "question": "If Mohit can complete 2/3th of the work in 24 days, then in how many days can 1/9th of the work be complete by him?",
    "options": [
      "8",
      "4",
      "6",
      "5"
    ],
    "correct": 1,
    "answer": "4",
    "solution": "2/3 of the work takes 24 days\nWhole work takes 24 × 3/2 = 36 days\n1/9 of the work takes 36 × 1/9 = 4 days",
    "exam": "CGL - 19 July 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 47,
    "question": "It takes A and B, 3 and 6 hours, respectively, to complete a certain work. If they work on the alternate hour. How long will it take them to accomplish the task?",
    "options": [
      "3 hours",
      "4 hours",
      "2 hours",
      "4.5 hours"
    ],
    "correct": 1,
    "answer": "4 hours",
    "solution": "Take total work = LCM(3, 6) = 6 units\nA's rate = 2 units/hour, B's rate = 1 unit/hour\nWorking on alternate hours, every 2 hours = 2 + 1 = 3 units\n6 units need 2 such cycles = 4 hours",
    "exam": "CGL - 19 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 48,
    "question": "X, Y, and Z completed a work costing Rs. 3,400. X worked for 5 days, Y for 7 days, and Z for 10 days. If their daily wages are in the ratio of 4 : 5 : 3, how much amount will be received by X?",
    "options": [
      "Rs. 700",
      "Rs. 900",
      "Rs. 800",
      "Rs. 600"
    ],
    "correct": 2,
    "answer": "Rs. 800",
    "solution": "Share of total wages = days worked × daily wage ratio\nX : Y : Z = 5 × 4 : 7 × 5 : 10 × 3 = 20 : 35 : 30 = 4 : 7 : 6\nTotal parts = 17 ⇒ 17k = 3400 ⇒ k = 200\nX's share = 4 × 200 = Rs 800",
    "exam": "CGL - 20 July 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 49,
    "question": "Susan can type 12 pages in 6 minutes. Mary can type 6 pages in 12 minutes. Working together, how many pages can they type in 32 minutes?",
    "options": [
      "80",
      "65",
      "70",
      "75"
    ],
    "correct": 0,
    "answer": "80",
    "solution": "Susan's rate = 12/6 = 2 pages/min\nMary's rate = 6/12 = 0.5 pages/min\nTogether = 2.5 pages/min\nIn 32 minutes: 2.5 × 32 = 80 pages",
    "exam": "CGL - 19 July 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 50,
    "question": "Work done by 8 men is completed in 10 days. The same work can be completed in 12 days when done by 10 women. How many days will it take to complete when 4 men and 4 women are employed to perform the same job?",
    "options": [
      "12",
      "6",
      "10",
      "8"
    ],
    "correct": 0,
    "answer": "12",
    "solution": "Let rates be M (man) and W (woman)\n8M × 10 = 10W × 12 ⇒ 80M = 120W ⇒ M/W = 3/2\nTake M = 3, W = 2 ⇒ total work = 8 × 3 × 10 = 240 units\n4 men + 4 women = 4 × 3 + 4 × 2 = 20 units/day\nTime = 240/20 = 12 days",
    "exam": "CGL - 19 July 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 51,
    "question": "10 women can do a work in 6 days and 6 men can do the same work in 5 days. If all these men and women work together, then how many days will they take to finish this work?",
    "options": [
      "2 8/11",
      "4 6/11",
      "1 2/11",
      "3 4/11"
    ],
    "correct": 0,
    "answer": "2 8/11",
    "solution": "Let rates be M (man) and W (woman)\n10W × 6 = 6M × 5 ⇒ 60W = 30M ⇒ M/W = 2/1\nTake W = 1, M = 2 ⇒ total work = 10 × 1 × 6 = 60 units\n10 women + 6 men = 10 + 12 = 22 units/day\nTime = 60/22 = 30/11 = 2 8/11 days",
    "exam": "CGL - 19 July 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 52,
    "question": "While baking a cake for 15 people, Jaya used 2.4 kg of flour. How much flour will she need to bake a similar cake for 36 people?",
    "options": [
      "5.60 kg",
      "6.00 kg",
      "5.88 kg",
      "5.76 kg"
    ],
    "correct": 3,
    "answer": "5.76 kg",
    "solution": "Flour per person = 2.4/15 = 0.16 kg\nFor 36 people = 0.16 × 36 = 5.76 kg",
    "exam": "CGL - 21 July 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 53,
    "question": "A works 5.4 times as fast as B, and A takes 22 days less than B to complete the job when each works alone. Calculate the number of days taken to complete the same job if A and B work together.",
    "options": [
      "4 1/4",
      "4 3/16",
      "4 7/32",
      "4 5/32"
    ],
    "correct": 2,
    "answer": "4 7/32",
    "solution": "Efficiency A : B = 5.4 : 1 = 27 : 5, so time A : B = 5 : 27\nLet A take 5x days and B take 27x days\n27x - 5x = 22 ⇒ 22x = 22 ⇒ x = 1\nA takes 5 days, B takes 27 days\nTake total work = LCM(5, 27) = 135 units; rates A = 27, B = 5\nTogether: 135/(27 + 5) = 135/32 = 4 7/32 days",
    "exam": "CGL - 21 July 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 54,
    "question": "Amit can complete a piece of work in 5 hours; Jeevan and Paul together can complete it in 4 hours, while Amit and Paul together can complete it in 3 hours. Approximately, how many hours will Jeevan alone take to complete the work (rounded off to the nearest integer)?",
    "options": [
      "5",
      "6",
      "9",
      "8"
    ],
    "correct": 2,
    "answer": "9",
    "solution": "Take total work = LCM(5, 4, 3) = 60 units\nAmit's rate = 60/5 = 12, Jeevan + Paul = 60/4 = 15, Amit + Paul = 60/3 = 20\nPaul's rate = 20 - 12 = 8\nJeevan's rate = 15 - 8 = 7\nJeevan alone = 60/7 ≈ 8.57 ≈ 9 hours",
    "exam": "CGL - 21 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 55,
    "question": "If A and B together can do a piece of work in 20 days, and A alone can do the same work in 30 days, then in how many days can B alone complete the same work?",
    "options": [
      "45",
      "40",
      "60",
      "50"
    ],
    "correct": 2,
    "answer": "60",
    "solution": "Take total work = LCM(20, 30) = 60 units\nA's rate = 60/30 = 2, A + B rate = 60/20 = 3\nB's rate = 3 - 2 = 1 unit/day\nB alone takes 60/1 = 60 days",
    "exam": "CGL - 21 July 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 56,
    "question": "A worker completes 3/5 of a work in 12 days. In how many days will the complete 3/4 of the work?",
    "options": [
      "18",
      "20",
      "16",
      "15"
    ],
    "correct": 3,
    "answer": "15",
    "solution": "3/5 of the work takes 12 days\nWhole work takes 12 ÷ (3/5) = 20 days\n3/4 of the work takes 20 × 3/4 = 15 days",
    "exam": "CGL - 21 July 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 57,
    "question": "If 3 goats or 5 sheep can graze a field in 54 days, then in how many days can 6 goats and 8 sheep graze the same field?",
    "options": [
      "15",
      "12",
      "10",
      "8"
    ],
    "correct": 0,
    "answer": "15",
    "solution": "3 goats graze as much as 5 sheep ⇒ 3G = 5S ⇒ G : S = 5 : 3\nTake goat rate = 5, sheep rate = 3\nTotal work = 3 goats × 5 × 54 = 810 units\n6 goats + 8 sheep = 6 × 5 + 8 × 3 = 54 units/day\nDays = 810/54 = 15",
    "exam": "CPO - 3 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 58,
    "question": "A, B, and C can do a piece of work in 20 days, 30 days, and 60 days respectively. If A works daily and on every third day B and C also work with A, then in how many days, will the work be completed?",
    "options": [
      "21",
      "18",
      "12",
      "15"
    ],
    "correct": 3,
    "answer": "15",
    "solution": "Take total work = LCM(20, 30, 60) = 60 units\nRates: A = 3, B = 2, C = 1 unit/day\nIn each 3-day cycle: A, A, then A + B + C = 3 + 3 + 6 = 12 units\n60 units need 60/12 = 5 cycles\nDays = 5 × 3 = 15",
    "exam": "CPO - 3 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 59,
    "question": "P, Q, and R, when working individually, can complete a job in, respectively, 36 days, 48 days, and 144 days. P, Q, and R start working together. P leaves the job 12 days before completion and Q leaves the job 8 days before completion. R works from the beginning till the end of the job. Determine the total number of days taken to complete the job.",
    "options": [
      "24",
      "27",
      "30",
      "25"
    ],
    "correct": 1,
    "answer": "27",
    "solution": "Take total work = LCM(36, 48, 144) = 144 units\nRates: P = 4, Q = 3, R = 1 unit/day\nLet the job take n days: P works n - 12 days, Q works n - 8 days, R works n days\n4(n - 12) + 3(n - 8) + n = 144\n8n - 72 = 144 ⇒ 8n = 216 ⇒ n = 27 days",
    "exam": "CPO - 3 Oct 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 60,
    "question": "P and Q can do a work together in 30 days. Q and R can do the same work together in 24 days and R and P can do it together in 20 days. They started the work together, but Q and R left after 10 days. How many more days will P take to finish the remaining work?",
    "options": [
      "23",
      "21",
      "18",
      "19"
    ],
    "correct": 2,
    "answer": "18",
    "solution": "Take total work = LCM(30, 24, 20) = 120 units\nP + Q = 4, Q + R = 5, R + P = 6 units/day\nP + Q + R = (4 + 5 + 6)/2 = 7.5 ⇒ P = 7.5 - 5 = 2.5\nIn 10 days together: 7.5 × 10 = 75 units\nRemaining = 120 - 75 = 45 units\nP alone takes 45/2.5 = 18 days",
    "exam": "CPO - 03 Oct 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 61,
    "question": "A can do a piece of work in 8 days, while B can do it in 7 days. If they work at it alternately beginning with A, then in how many days will the work be completed?",
    "options": [
      "8",
      "8 1/2",
      "7 1/2",
      "7"
    ],
    "correct": 2,
    "answer": "7 1/2",
    "solution": "Take total work = LCM(8, 7) = 56 units\nA's rate = 7, B's rate = 8 units/day\nEvery 2 days (A then B) = 15 units; after 6 days = 45 units\nDay 7 (A): 45 + 7 = 52 units; 4 units left\nDay 8 (B) needs 4/8 = 1/2 day\nTotal = 7 1/2 days",
    "exam": "CPO - 03 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 62,
    "question": "John can do a piece of work alone in 20 days, while Ravi can do the same piece of work alone in 28 days. In how many days can the duo complete the same work if they work together?",
    "options": [
      "11 1/3",
      "12 2/3",
      "11 2/3",
      "12 1/3"
    ],
    "correct": 2,
    "answer": "11 2/3",
    "solution": "Take total work = LCM(20, 28) = 140 units\nJohn's rate = 140/20 = 7, Ravi's rate = 140/28 = 5 units/day\nTogether = 12 units/day\nTime = 140/12 = 35/3 = 11 2/3 days",
    "exam": "CPO - 03 Oct 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 63,
    "question": "When A alone does a piece of work, he takes 25 days more than the time taken by A and B to do the work together. On the other hand, B alone takes 16 days more than the time taken by A and B to do the work together. How many days will A and B, working together, take to do the work?",
    "options": [
      "24",
      "20",
      "23",
      "22"
    ],
    "correct": 1,
    "answer": "20",
    "solution": "If A alone takes D + a days and B alone takes D + b days, where D is the time together, then D = √(a × b)\nHere a = 25, b = 16\nD = √(25 × 16) = 5 × 4 = 20 days",
    "exam": "CPO - 04 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 64,
    "question": "A1 alone can do a work in 12 days and A2 alone can do the same work in 15 days. With the help of A3, they finish the same work in 5 days. In how many days A3 alone can do the same work?",
    "options": [
      "16 days",
      "20 days",
      "24 days",
      "27 days"
    ],
    "correct": 1,
    "answer": "20 days",
    "solution": "Take total work = LCM(12, 15, 5) = 60 units\nA1's rate = 60/12 = 5, A2's rate = 60/15 = 4\nA1 + A2 + A3 = 60/5 = 12 units/day\nA3's rate = 12 - (5 + 4) = 3\nA3 alone takes 60/3 = 20 days",
    "exam": "MTS - 2 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 65,
    "question": "Mahesh, Suresh, and Raju together can complete a work in 18 days. Mahesh and Suresh together can complete the same work in 72 days. Raju alone can finish the same work in how many days?",
    "options": [
      "21 days",
      "24 days",
      "34 days",
      "18 days"
    ],
    "correct": 1,
    "answer": "24 days",
    "solution": "Take total work = LCM(18, 72) = 72 units\nMahesh + Suresh + Raju = 72/18 = 4 units/day\nMahesh + Suresh = 72/72 = 1 unit/day\nRaju's rate = 4 - 1 = 3 units/day\nRaju alone takes 72/3 = 24 days",
    "exam": "MTS - 2 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 66,
    "question": "Working 12 hours per day, Raj can complete a work in 12 days. How many hours per day he should work so as to finish the same work in 9 days?",
    "options": [
      "20 hours",
      "24 hours",
      "12 hours",
      "16 hours"
    ],
    "correct": 3,
    "answer": "16 hours",
    "solution": "Total work = 12 days × 12 hours = 144 hours.\nLet the required hours per day be H for 9 days.\n9 × H = 144\nH = 16 hours per day.",
    "exam": "MTS - 2 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 67,
    "question": "X and Y together can do a piece of work in 30 days. Z alone can do it in 60 days. If they worked together, then in how many days they can finish the work?",
    "options": [
      "50 days",
      "25 days",
      "45 days",
      "20 days"
    ],
    "correct": 3,
    "answer": "20 days",
    "solution": "Take total work = LCM(30, 60) = 60 units.\nX + Y efficiency = 60/30 = 2 units/day.\nZ efficiency = 60/60 = 1 unit/day.\nX + Y + Z = 3 units/day.\nTime = 60/3 = 20 days.",
    "exam": "MTS - 03 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 68,
    "question": "P alone can complete a work in 15 days and Q alone can complete the same work in 12 days. They start the work together but after 3 days P leaves the work. How much time will Q take to finish the remaining work?",
    "options": [
      "7.2 days",
      "7.8 days",
      "8.5 days",
      "6.6 days"
    ],
    "correct": 3,
    "answer": "6.6 days",
    "solution": "Take total work = LCM(15, 12) = 60 units.\nP = 60/15 = 4 units/day, Q = 60/12 = 5 units/day.\nIn 3 days together they do (4 + 5) × 3 = 27 units.\nRemaining = 60 - 27 = 33 units.\nQ alone needs 33/5 = 6.6 days.",
    "exam": "MTS - 03 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 69,
    "question": "A, B, and C together can do a piece of work in 6 days. A and B together can do the same work in 12 days. B alone can do the same work in 18 days. In how many days can A and C together do the same work?",
    "options": [
      "9 days",
      "10.5 days",
      "8 days",
      "7.5 days"
    ],
    "correct": 0,
    "answer": "9 days",
    "solution": "Take total work = LCM(6, 12, 18) = 36 units.\nA + B + C = 36/6 = 6, A + B = 36/12 = 3, B = 36/18 = 2 units/day.\nA = 3 - 2 = 1 unit/day; C = 6 - 3 = 3 units/day.\nA + C = 1 + 3 = 4 units/day.\nTime = 36/4 = 9 days.",
    "exam": "MTS - 15 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 70,
    "question": "A can do a piece of work alone in 40 days. A and B together can do the same work in 10 days. C is 50% less efficient than B. In how many days can A and C together complete the same work?",
    "options": [
      "20 days",
      "24 days",
      "16 days",
      "12 days"
    ],
    "correct": 2,
    "answer": "16 days",
    "solution": "Take total work = LCM(40, 10) = 40 units.\nA = 40/40 = 1, A + B = 40/10 = 4, so B = 3 units/day.\nC is 50% less efficient than B: C = 3 × 0.5 = 1.5 units/day.\nA + C = 1 + 1.5 = 2.5 units/day.\nTime = 40/2.5 = 16 days.",
    "exam": "MTS - 15 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 71,
    "question": "P1 and P2 can do a piece of work together in 14 days, P2 and P3 can do the same work together in 21 days, while P3 and P1 can do it together in 42 days. How much work can all the 3 together do in 12 days?",
    "options": [
      "5/6",
      "5/7",
      "6/7",
      "3/7"
    ],
    "correct": 2,
    "answer": "6/7",
    "solution": "Take total work = LCM(14, 21, 42) = 42 units.\nP1 + P2 = 3, P2 + P3 = 2, P3 + P1 = 1 unit/day.\nAdding: 2(P1 + P2 + P3) = 6, so P1 + P2 + P3 = 3 units/day.\nIn 12 days they do 12 × 3 = 36 units.\nFraction = 36/42 = 6/7.",
    "exam": "MTS - 15 July 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 72,
    "question": "N1 alone can do 20% of a piece of work in 6 days, N2 alone can do 20% of the same work in 4 days, and N3 alone can do 50% of the same work in 12 days. In how many days can they complete the work, if all of them work together?",
    "options": [
      "10 days",
      "120/13 days",
      "8 days",
      "120/17 days"
    ],
    "correct": 2,
    "answer": "8 days",
    "solution": "N1 does 20% in 6 days, so full work in 6 × 5 = 30 days.\nN2 does 20% in 4 days, so full work in 20 days.\nN3 does 50% in 12 days, so full work in 24 days.\nTotal work = LCM(30, 20, 24) = 120 units; efficiencies 4, 6, 5.\nTogether = 15 units/day, time = 120/15 = 8 days.",
    "exam": "MTS - 15 July 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 73,
    "question": "Aadish can complete a work in 14 days. If he worked for 8 days, then what fraction of the work would be left?",
    "options": [
      "2/7",
      "3/7",
      "4/7",
      "1/7"
    ],
    "correct": 1,
    "answer": "3/7",
    "solution": "Take total work = 14 units, so Aadish does 1 unit per day.\nIn 8 days he completes 8 units.\nWork left = 14 - 8 = 6 units.\nFraction left = 6/14 = 3/7.",
    "exam": "MTS - 18 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 74,
    "question": "A and B together can do a piece of work in 24 days. A alone can do this work in 40 days. In how many days can B alone do this work?",
    "options": [
      "40 days",
      "56 days",
      "60 days",
      "16 days"
    ],
    "correct": 2,
    "answer": "60 days",
    "solution": "Take total work = LCM(24, 40) = 120 units.\nA + B = 120/24 = 5 units/day.\nA = 120/40 = 3 units/day.\nB = 5 - 3 = 2 units/day.\nB alone takes 120/2 = 60 days.",
    "exam": "MTS - 18 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 75,
    "question": "At a refugee camp, the food supplies were enough to feed 300 refugees for 45 days. But 60 more refugees joined after 15 days. For how many days would the rest of the food supplies last?",
    "options": [
      "23 days",
      "24 days",
      "22 days",
      "25 days"
    ],
    "correct": 3,
    "answer": "25 days",
    "solution": "Total work in man-days = 300 × 45 = 13500.\nWork done by 300 men in 15 days = 4500.\nRemaining = 13500 - 4500 = 9000 man-days.\nWith 360 men: 9000/360 = 25 days.",
    "exam": "MTS - 15 July 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 76,
    "question": "Samira can do a piece of work in 9 days. Sujata can do 1/3 of the same work in 3 days. If Samira worked alone for 2 days and left, then in how many days can Sujata alone complete the remaining work?",
    "options": [
      "12 days",
      "9 days",
      "8 days",
      "7 days"
    ],
    "correct": 3,
    "answer": "7 days",
    "solution": "Samira finishes in 9 days; Sujata does 1/3 in 3 days, so 9 days for all.\nTake total work = 9 units; each does 1 unit/day.\nSamira works 2 days: 2 units done.\nRemaining = 7 units.\nSujata needs 7/1 = 7 days.",
    "exam": "MTS - 18 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 77,
    "question": "A work that could be completed in 10 days was completed in 8 days as 5 more men joined at the start of work. What was the total number of men before the 5 men joined?",
    "options": [
      "18",
      "10",
      "20",
      "12"
    ],
    "correct": 2,
    "answer": "20",
    "solution": "Let the initial number of men be x.\nWork is equal: x × 10 = (x + 5) × 8.\n10x = 8x + 40\n2x = 40, so x = 20.",
    "exam": "MTS - 19 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 78,
    "question": "35 girls can complete a piece of work in 12 days. If 5 fewer girls are put on the work, in how many days can they complete the work?",
    "options": [
      "12",
      "15",
      "13",
      "14"
    ],
    "correct": 3,
    "answer": "14",
    "solution": "Total work = 35 girls × 12 days = 420 girl-days.\n30 girls need 420/30 = 14 days.",
    "exam": "MTS - 19 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 79,
    "question": "B1 and B2 can do a piece of work together in 8 days, B2 and B3 can do the same work together in 16 days, while B1 and B3 can do it together in 32 days. What percentage of the total work can all the 3 people, working together, do in 4 days?",
    "options": [
      "43.75%",
      "40.75%",
      "38.5%",
      "41.25%"
    ],
    "correct": 0,
    "answer": "43.75%",
    "solution": "Take total work = LCM(8, 16, 32) = 32 units.\nB1 + B2 = 4, B2 + B3 = 2, B1 + B3 = 1 unit/day.\nAdding: 2(B1 + B2 + B3) = 7, so all three = 3.5 units/day.\nIn 4 days they do 3.5 × 4 = 14 units.\nPercentage = 14/32 × 100 = 43.75%.",
    "exam": "MTS - 19 July 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 80,
    "question": "X and Y, working together, can complete a work in 30 days, Y and Z, working together, can complete the same work in 40 days. and Z and X, working together, can complete the same work in 24 days. In how many days can X, Y and Z, working together, complete the work?",
    "options": [
      "10 days",
      "5 days",
      "15 days",
      "20 days"
    ],
    "correct": 3,
    "answer": "20 days",
    "solution": "Take total work = LCM(30, 40, 24) = 120 units.\nX + Y = 4, Y + Z = 3, Z + X = 5 units/day.\nAdding: 2(X + Y + Z) = 12, so X + Y + Z = 6 units/day.\nTime = 120/6 = 20 days.",
    "exam": "MTS - 19 July 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 81,
    "question": "A and B can do a piece of work together in 10 days, B and C can do the same work together in 15 days, while C and A can do the same work together in 20 days. In how many days can A, B, and C do the same work, working together?",
    "options": [
      "60/11",
      "60/13",
      "120/11",
      "120/13"
    ],
    "correct": 3,
    "answer": "120/13",
    "solution": "Take total work = LCM(10, 15, 20) = 60 units.\nA + B = 6, B + C = 4, C + A = 3 units/day.\nAdding: 2(A + B + C) = 13, so A + B + C = 13/2 units/day.\nTime = 60 ÷ (13/2) = 120/13 days.",
    "exam": "MTS - 19 July 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 82,
    "question": "A work can be completed by X men in 15 days. 10 more men join them after 3 days. The remaining work is now completed in 8 days. What is the value of X?",
    "options": [
      "16",
      "20",
      "12",
      "24"
    ],
    "correct": 1,
    "answer": "20",
    "solution": "Total work = 15X man-days.\nX men in the first 3 days do 3X.\nRemaining = 12X, done by (X + 10) men in 8 days.\n8(X + 10) = 12X, so 8X + 80 = 12X.\n4X = 80, X = 20.",
    "exam": "MTS - 19 July 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 83,
    "question": "8 girls and 12 boys can complete a piece of work in 4 days, while 10 girls and 6 boys can complete it in 6 days. How long will 5 girls and 3 boys take to complete this same piece of work?",
    "options": [
      "12 days",
      "14 days",
      "11 days",
      "13 days"
    ],
    "correct": 0,
    "answer": "12 days",
    "solution": "Let a girl do G and a boy do B units per day.\n(8G + 12B) × 4 = (10G + 6B) × 6 gives 32G + 48B = 60G + 36B.\n12B = 28G, so G/B = 3/7; take G = 3, B = 7.\nTotal work = (24 + 84) × 4 = 432 units.\n5 girls + 3 boys = 15 + 21 = 36 units/day.\nTime = 432/36 = 12 days.",
    "exam": "MTS - 20 July 2022 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 84,
    "question": "An army camp of 250 men has provision for 350 days. After 25 days, 50 men died due to an epidemic. The food will last for ___ additional days.",
    "options": [
      "425 days",
      "450 days",
      "406 days",
      "407 days"
    ],
    "correct": 2,
    "answer": "406 days",
    "solution": "After 25 days, food is left for 250 men for 350 - 25 = 325 days.\nThat food = 250 × 325 man-days.\nMen remaining = 250 - 50 = 200.\nDays = 250 × 325/200 = 406.25, about 406 days.",
    "exam": "MTS - 20 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 85,
    "question": "Work can be completed by N men in 15 days. 5 men leave work after 3 days. The remaining work was completed in 18 days. What is the value of N?",
    "options": [
      "18",
      "21",
      "15",
      "12"
    ],
    "correct": 2,
    "answer": "15",
    "solution": "Let the number of men be N.\nN × 15 = N × 3 + (N - 5) × 18\n15N = 3N + 18N - 90\n15N = 21N - 90\n6N = 90, N = 15.",
    "exam": "MTS - 20 July 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 86,
    "question": "A work could be completed in 100 days by some workers. Due to the absence of 16 workers, the work was completed in 108 days. Find the original number of workers.",
    "options": [
      "204",
      "254",
      "226",
      "216"
    ],
    "correct": 3,
    "answer": "216",
    "solution": "Let the original number of men be x.\nx × 100 = (x - 16) × 108\n100x = 108x - 1728\n8x = 1728\nx = 216.",
    "exam": "MTS - 20 July 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 87,
    "question": "10 horses can graze a field in 14 days, and 10 sheep take 28 days to graze the same field. How many days will 5 horses and 10 sheep take to graze the same field?",
    "options": [
      "28",
      "10",
      "14",
      "20"
    ],
    "correct": 2,
    "answer": "14",
    "solution": "10 horses × 14 days = 10 sheep × 28 days, so a horse eats twice a sheep.\nTake horse = 2 units/day, sheep = 1 unit/day.\nTotal = 10 × 2 × 14 = 280 units.\nGiven group: 5 horses + 10 sheep = 10 + 10 = 20 units/day.\nTime = 280/20 = 14 days.",
    "exam": "MTS - 25 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 88,
    "question": "22 boys, working together, can complete a work in 10 days, whereas 25 boys and 12 girls take 8 days to complete the same work. In how many days can only 6 girls, working together, complete the same work?",
    "options": [
      "170",
      "177",
      "175",
      "176"
    ],
    "correct": 3,
    "answer": "176",
    "solution": "22B × 10 = (25B + 12G) × 8\n220B = 200B + 96G, so 20B = 96G and B/G = 24/5.\nTake B = 24, G = 5.\nTotal work = 22 × 24 × 10 = 5280.\n6 girls do 6 × 5 = 30 per day.\nTime = 5280/30 = 176 days.",
    "exam": "MTS - 25 July 2022 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 89,
    "question": "Rakshanth is twice as good as a tradesman as Verma and together they finish a piece of work in 19 days. In how many days will Verma alone finish the work?",
    "options": [
      "38 days",
      "57 days",
      "76 days",
      "50 days"
    ],
    "correct": 1,
    "answer": "57 days",
    "solution": "Rakshanth is twice as good, so if Verma does 1 unit/day, Rakshanth does 2.\nTogether 3 units/day for 19 days: total = 57 units.\nVerma alone needs 57/1 = 57 days.",
    "exam": "NTPC - 11 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 90,
    "question": "S and T can finish a work in 50 days. They worked together for 20 days and then left. How much of the work is left?",
    "options": [
      "3/5",
      "1/3",
      "1/2",
      "2/5"
    ],
    "correct": 0,
    "answer": "3/5",
    "solution": "S and T together do 1/50 of the work per day.\nIn 20 days they do 20/50 = 2/5.\nWork left = 1 - 2/5 = 3/5.",
    "exam": "NTPC - 30 March 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 91,
    "question": "P can do a work in 10 days. Q can do the same work in 15 days. If they work together for 5 days, how much of the work will they complete?",
    "options": [
      "1/2",
      "2/3",
      "1/3",
      "5/6"
    ],
    "correct": 3,
    "answer": "5/6",
    "solution": "P's rate = 1/10, Q's rate = 1/15 per day.\nTogether: 1/10 + 1/15 = 3/30 + 2/30 = 1/6 per day.\nIn 5 days: 5 × 1/6 = 5/6 of the work.",
    "exam": "NTPC - 30 March 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 92,
    "question": "X can finish 25% of the work in a day. Y can do 12.5% of the same work in a day. In how many days, will both of them finish the work together?",
    "options": [
      "2.67 days",
      "2.33 days",
      "3.53 days",
      "3.67 days"
    ],
    "correct": 0,
    "answer": "2.67 days",
    "solution": "X does 25% and Y does 12.5% per day.\nTogether: 37.5% = 3/8 of the work per day.\nTime = 8/3 = 2.67 days.",
    "exam": "NTPC - 31 March 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 93,
    "question": "B is thrice as efficient as A and C is 0.75 times as efficient as A. What is the ratio of the number of days taken by A, B, and C when they work individually?",
    "options": [
      "4 : 1 : 3",
      "3 : 1 : 4",
      "2 : 3 : 1",
      "5 : 1 : 2"
    ],
    "correct": 1,
    "answer": "3 : 1 : 4",
    "solution": "Let A's efficiency be 1; then B = 3 and C = 0.75.\nDays are inversely proportional to efficiency: 1 : 1/3 : 1/0.75 = 1 : 1/3 : 4/3.\nMultiply by 3: 3 : 1 : 4.",
    "exam": "NTPC - 16 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 94,
    "question": "Atul can do a piece of work in 18 days, and Aaravya is 50% more efficient than Atul. How much more time does Atul take than Aaravya to do the same piece of work?",
    "options": [
      "12 days",
      "6 days",
      "18 days",
      "10 days"
    ],
    "correct": 1,
    "answer": "6 days",
    "solution": "Aaravya is 1.5 times as efficient as Atul.\nAaravya's time = 18/1.5 = 12 days.\nAtul takes 18 - 12 = 6 days more.",
    "exam": "NTPC - 16 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 95,
    "question": "Arun and Amit can do a piece of work in 9 days and 12 days respectively. If they work for alternate days and Amit starts the work first, then in how many days 35/36 parts of the whole work will be completed?",
    "options": [
      "10 days",
      "12 days",
      "5 days",
      "8 days"
    ],
    "correct": 0,
    "answer": "10 days",
    "solution": "Total work = LCM(9, 12) = 36 units; Arun does 4, Amit does 3 units/day.\nEach 2-day pair (Amit then Arun) gives 7 units.\n35/36 of the work = 35 units.\n35/7 = 5 pairs, i.e. 10 days.",
    "exam": "NTPC - 12 April 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 96,
    "question": "12 men and 16 women together can complete a work in 4 days. It takes 80 days for one man alone to complete the same work, then how many days would be required for one woman alone to complete the same work?",
    "options": [
      "160",
      "150",
      "130",
      "175"
    ],
    "correct": 0,
    "answer": "160",
    "solution": "One man does 1/80 of the work per day, so 12 men do 12/80 = 3/20 per day.\nAll of them together do 1/4 per day.\n16 women do 1/4 - 3/20 = 2/20 = 1/10 per day.\nOne woman does 1/160 per day, so she needs 160 days.",
    "exam": "NTPC - 12 April 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 97,
    "question": "A certain number of men agreed to do a work in 20 days. 5 men did not come to work. Others completed the work in 40 days. Find the number of men who had agreed to do the work originally.",
    "options": [
      "8",
      "10",
      "12",
      "15"
    ],
    "correct": 1,
    "answer": "10",
    "solution": "Let the original number of men be M; the work equals M × 20 man-days.\nWith M - 5 men it took 40 days: (M - 5) × 40 = 20M.\n40M - 200 = 20M, so 20M = 200.\nM = 10.",
    "exam": "NTPC - 9 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 98,
    "question": "A works thrice as fast as B. If B can complete a work in 280 days independently, then find the number of days A and B can finish the work together.",
    "options": [
      "64",
      "66",
      "68",
      "70"
    ],
    "correct": 3,
    "answer": "70",
    "solution": "B alone needs 280 days; A is three times as fast, so A needs 280/3 days.\nCombined rate = 1/280 + 3/280 = 4/280 = 1/70.\nTogether they need 70 days.",
    "exam": "UP SI - 17 Nov 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 99,
    "question": "A can finish a work in 134 days and B can do the same work in 201 days. Working together, they will complete the same work in how many days?",
    "options": [
      "74.4",
      "76.4",
      "78.4",
      "80.4"
    ],
    "correct": 3,
    "answer": "80.4",
    "solution": "Time together = (134 × 201)/(134 + 201).\n= 26934/335.\n= 80.4 days.",
    "exam": "UP SI - 29 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 100,
    "question": "A can do a piece of work in 98 days, B can do it in 147 days, and C can do the same work alone in 196 days. On the first day, A worked alone, on the second day B and C worked together, on the third day A and C worked together. If they repeat this cycle, then in how many days can the total work be completed?",
    "options": [
      "80 1/3",
      "84 1/3",
      "82 1/3",
      "86 1/3"
    ],
    "correct": 0,
    "answer": "80 1/3",
    "solution": "Total work = LCM(98, 147, 196) = 588 units; A = 6, B = 4, C = 3 units/day.\nDay 1: A = 6; day 2: B + C = 7; day 3: A + C = 9; one 3-day cycle = 22 units.\n26 cycles (78 days) give 572 units, leaving 16.\nDay 79: A does 6 (10 left); day 80: B + C do 7 (3 left).\nDay 81: A + C do 9 units/day, so 3 units take 1/3 day.\nTotal = 80 1/3 days.",
    "exam": "UP SI - 25 Nov 2021 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 101,
    "question": "Fifteen persons working 12 hours a day earn Rs. 18,000 per week. How many rupees will 18 persons working 9 hours a day earn per week?",
    "options": [
      "Rs.16,020",
      "Rs.12,600",
      "Rs.12,060",
      "Rs.16,200"
    ],
    "correct": 3,
    "answer": "Rs.16,200",
    "solution": "Earnings are proportional to persons × hours per day (days per week are the same).\nW1/(M1×H1) = W2/(M2×H2)\n18000/(15×12) = W2/(18×9)\nW2 = 18000 × 162 / 180 = 100 × 162\nW2 = Rs. 16,200",
    "exam": "CHSL - 1 July 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 102,
    "question": "A and B undertake a project worth ₹36,000. A alone can do the work in 25 days. They worked together for 5 days. For the next five days, B worked alone. After that, substituted B and completed the remaining work in 5 days. The share of A in the earnings is:",
    "options": [
      "Rs. 14,400",
      "Rs. 21,400",
      "Rs.14,600",
      "Rs.21,600"
    ],
    "correct": 0,
    "answer": "Rs. 14,400",
    "solution": "A worked 5 days with B and 5 more days alone at the end: 10 days in total; B also worked 10 days.\nWork by A in 10 days = 10/25 = 2/5 of the job.\nWork by B = 1 - 2/5 = 3/5 of the job.\nEarnings are shared in the ratio of work done, 2 : 3.\nA's share = 2/5 × 36000 = Rs. 14,400",
    "exam": "CPO - 04 Oct 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 103,
    "question": "Tripti can construct a divider alone in 4 days while Rajan can construct it alone in 3 days. If they construct it together and get a payment of Rs. 14000, then what is Tripti's share?",
    "options": [
      "Rs.8000",
      "Rs.7000",
      "Rs.5000",
      "Rs.6000"
    ],
    "correct": 3,
    "answer": "Rs.6000",
    "solution": "Take total work = LCM(4, 3) = 12 units.\nTripti's efficiency = 12/4 = 3 units/day; Rajan's = 12/3 = 4 units/day.\nPayment is shared in the ratio of efficiencies, 3 : 4.\nTripti's share = 14000 × 3/7 = Rs. 6000",
    "exam": "MTS - 03 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 104,
    "question": "A can complete 3/4th of the work in 9 days, and B can complete 2/5th of the work in 12 days. With the help of C, all three together complete the whole work in 60/11 days and earn Rs. 330. If money is shared in the ratio of work done, then find the difference in the share of C and the share of A.",
    "options": [
      "Rs.40",
      "Rs.30",
      "Rs.70",
      "Rs.60"
    ],
    "correct": 1,
    "answer": "Rs.30",
    "solution": "A alone: 9 × 4/3 = 12 days; B alone: 12 × 5/2 = 30 days.\nTake total work = 60 units. A = 60/12 = 5 units/day, B = 60/30 = 2 units/day.\nA + B + C = 60 ÷ (60/11) = 11 units/day, so C = 11 - 7 = 4 units/day.\nRs. 330 is split 5 : 2 : 4, so 1 part = 330/11 = Rs. 30.\nC - A = (4 - 5) parts, a difference of 1 part = Rs. 30",
    "exam": "GD Con - 31 Jan 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 105,
    "question": "P and Q completed a work together and were paid Rs 1080 and Rs 1440, respectively. If P can do the entire work in 20 days, how many days did they take to complete the work together?",
    "options": [
      "6 3/7",
      "8 4/7",
      "8 3/7",
      "6 4/7"
    ],
    "correct": 1,
    "answer": "8 4/7",
    "solution": "Payment ratio P : Q = 1080 : 1440 = 3 : 4, which equals the ratio of their efficiencies.\nLet P = 3 units/day and Q = 4 units/day.\nTotal work = 20 × 3 = 60 units.\nTogether they do 7 units/day.\nTime = 60/7 = 8 4/7 days",
    "exam": "CGL - 20 April 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 106,
    "question": "A, B and C can do work in 8, 10, and 12 days respectively. After completing the work together, they received Rs. 5,550. What is the share of B (in Rs) in the amount received?",
    "options": [
      "1,800",
      "1,696",
      "1,500",
      "1,850"
    ],
    "correct": 0,
    "answer": "1,800",
    "solution": "Efficiency is the reciprocal of time: 1/8 : 1/10 : 1/12.\nMultiply by 120: 15 : 12 : 10 (sum 37).\nB's share = 5550 × 12/37 = 150 × 12\nB's share = Rs. 1,800",
    "exam": "CGL - 12 April 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 107,
    "question": "A and B can complete a work in 10 days and 15 days, respectively. They got a total of Rs. 1,250 for that work. What will be B's share?",
    "options": [
      "Rs. 400",
      "Rs. 500",
      "Rs. 600",
      "Rs. 200"
    ],
    "correct": 1,
    "answer": "Rs. 500",
    "solution": "Take total work = LCM(10, 15) = 30 units.\nA = 30/10 = 3 units/day, B = 30/15 = 2 units/day.\nMoney is shared 3 : 2.\nB's share = 1250 × 2/5 = Rs. 500",
    "exam": "CPO - 9 Nov 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 108,
    "question": "K1 can do a piece of work alone in 4 days, K2 can do the same work alone in 8 days, while K3 can do it alone in 32 days. They work together and complete the work, and receive a total of ₹3900 as payment for doing the work. What is the share of the person who received the maximum amount?",
    "options": [
      "₹1,200",
      "₹2,400",
      "₹2,000",
      "₹1600"
    ],
    "correct": 1,
    "answer": "₹2,400",
    "solution": "Take total work = 32 units.\nK1 = 32/4 = 8, K2 = 32/8 = 4, K3 = 32/32 = 1 unit/day (sum 13).\nThe largest share goes to K1, the most efficient.\nK1's share = 3900 × 8/13 = 300 × 8 = ₹2,400",
    "exam": "MTS - 15 July 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 109,
    "question": "P can do a piece of work alone in 16 days, Q can do the same work alone in 24 days, while R can do it alone in 48 days. They work together and complete the work, and receive a total of ₹744 as payment for doing the work. What is the share of the person who received the smallest amount?",
    "options": [
      "₹132",
      "₹112",
      "₹118",
      "₹124"
    ],
    "correct": 3,
    "answer": "₹124",
    "solution": "Take total work = LCM(16, 24, 48) = 48 units.\nP = 3, Q = 2, R = 1 unit/day; shares are 3x, 2x, x.\n3x + 2x + x = 744, so 6x = 744 and x = 124.\nThe smallest share (R) = ₹124",
    "exam": "MTS - 18 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 110,
    "question": "A, B, and C together can complete a work in 10 days. A and B together can do the same work in 12 days. If A, B, and C received ₹9,000 for doing the work together, then what was the share of C from the above amount?",
    "options": [
      "₹3,000",
      "₹3,750",
      "₹1,500",
      "₹2,250"
    ],
    "correct": 2,
    "answer": "₹1,500",
    "solution": "Take total work = 60 units.\nA + B + C = 60/10 = 6 units/day; A + B = 60/12 = 5 units/day.\nC = 6 - 5 = 1 unit/day.\nC's share = 9000 × 1/6 = ₹1,500",
    "exam": "MTS - 21 July 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 111,
    "question": "A alone can complete a piece of work in 18 days and B alone can complete the same work in 24 days. A and B undertook the work for Rs. 22500. They took the help of C and completed the work in 8 days. How much is to be paid to A?",
    "options": [
      "Rs. 5192",
      "Rs. 10000",
      "Rs. 9000",
      "Rs. 7500"
    ],
    "correct": 1,
    "answer": "Rs. 10000",
    "solution": "Take total work = LCM(18, 24, 8) = 72 units.\nA = 72/18 = 4 units/day, B = 72/24 = 3 units/day, A + B + C = 72/8 = 9 units/day.\nAll three work the same 8 days, so money is shared in the ratio of efficiency.\nA's share = 22500 × 4/9 = Rs. 10000",
    "exam": "GD Con - 10 Dec 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 112,
    "question": "A, B and C completes a work in 5 days, 6 days and 8 days, respectively. If they work together and get ₹2,950 for the work, how much amount does B get?",
    "options": [
      "₹1200",
      "₹1000",
      "₹1150",
      "₹1050"
    ],
    "correct": 1,
    "answer": "₹1000",
    "solution": "Take total work = LCM(5, 6, 8) = 120 units.\nA = 24, B = 20, C = 15 units/day (sum 59).\nB's share = 2950 × 20/59 = 50 × 20\nB's share = ₹1000",
    "exam": "GD Con - 22 Nov 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 113,
    "question": "Mayank, Deepak and Pawan, each of them working alone can complete a work in 5, 10 and 15 days respectively. If all three of them work together to complete a work and earn Rs. 12,000, what will be Deepak's share of the earnings?",
    "options": [
      "Rs. 2000",
      "Rs. 6000",
      "Rs. 3272",
      "Rs. 3000"
    ],
    "correct": 2,
    "answer": "Rs. 3272",
    "solution": "Take total work = LCM(5, 10, 15) = 30 units.\nMayank = 6, Deepak = 3, Pawan = 2 units/day (sum 11).\nDeepak's share = 12000 × 3/11 = 3272.7...\nNearest option: Rs. 3272",
    "exam": "NTPC - 16 April 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 114,
    "question": "Rs.1092 is divided among 2 men, 6 women and 8 boys so that the shares of a man, a woman, and a boy are in the ratio 3: 2: 1. Then, how much does a man get? (In Rs.)",
    "options": [
      "126",
      "120",
      "122",
      "124"
    ],
    "correct": 0,
    "answer": "126",
    "solution": "Let a man, a woman and a boy get 3x, 2x and x.\nTotal = 2 × 3x + 6 × 2x + 8 × x = 26x.\n26x = 1092, so x = 42.\nA man gets 3 × 42 = Rs. 126",
    "exam": "UP SI - 22 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 115,
    "question": "Rs. 1144 is divided among 2 men, 6 women, and 8 boys so that the share of a man, a woman and a boy are in the ratio 3: 2: 1. Then, how much does a man get? (In Rs.)",
    "options": [
      "132",
      "102",
      "122",
      "112"
    ],
    "correct": 0,
    "answer": "132",
    "solution": "Let a man, a woman and a boy get 3x, 2x and x.\nTotal = 2 × 3x + 6 × 2x + 8 × x = 26x.\n26x = 1144, so x = 44.\nA man gets 3 × 44 = Rs. 132",
    "exam": "UP SI - 14 Nov 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 116,
    "question": "A and B can complete a piece of work in 15 days and 10 days respectively. They got a contract to complete the work for Rs. 35000. The share of A (in Rs.) in the contracted money will be:",
    "options": [
      "14000",
      "15000",
      "7000",
      "21000"
    ],
    "correct": 0,
    "answer": "14000",
    "solution": "Take total work = LCM(15, 10) = 30 units.\nA = 30/15 = 2, B = 30/10 = 3 units/day.\nMoney is shared 2 : 3.\nA's share = 35000 × 2/5 = Rs. 14,000",
    "exam": "CHSL - 8 July 2019 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 117,
    "question": "A and B can complete a piece of work in 15 days and 10 days respectively. They got a contract to complete the work for Rs.75000. The share of A (in Rs.) in the contracted money will be:",
    "options": [
      "45,000",
      "40,000",
      "30,000",
      "35,000"
    ],
    "correct": 2,
    "answer": "30,000",
    "solution": "Take total work = LCM(15, 10) = 30 units.\nA = 2, B = 3 units/day.\nMoney is shared 2 : 3.\nA's share = 75000 × 2/5 = Rs. 30,000",
    "exam": "CHSL - 8 July 2019 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 118,
    "question": "A, B and C working alone can do a piece of work in 15, 30, 75 days respectively. They work together and get Rs 1615 for completing the work. What is the difference in shares of A and C?",
    "options": [
      "Rs 760",
      "Rs 620",
      "Rs 680",
      "Rs 540"
    ],
    "correct": 0,
    "answer": "Rs 760",
    "solution": "Take total work = LCM(15, 30, 75) = 150 units.\nA = 10, B = 5, C = 2 units/day (sum 17).\n1 part = 1615/17 = 95.\nA = 10 × 95 = 950; C = 2 × 95 = 190.\nDifference = 950 - 190 = Rs. 760",
    "exam": "MTS - 5 Aug 2019 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 119,
    "question": "Arjun and Anurag complete a job in 6 days and 7 days respectively. They worked together and earned a total of Rs. 780. Find Arjun's share in this amount. (in Rs.)",
    "options": [
      "560",
      "490",
      "350",
      "420"
    ],
    "correct": 3,
    "answer": "420",
    "solution": "Time ratio Arjun : Anurag = 6 : 7, so efficiency ratio = 7 : 6.\nMoney is shared 7 : 6 (sum 13).\nArjun's share = 780 × 7/13 = 60 × 7 = Rs. 420",
    "exam": "ALP - 14 Aug 2018 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 120,
    "question": "A and B can complete a piece of work in 10 days and 15 days respectively. B starts the work and is joined by A after 5 days. If they earn a total of ₹ 60, what are their individual shares?",
    "options": [
      "₹24,₹36",
      "₹30,₹30",
      "₹20,₹40",
      "₹25,₹35"
    ],
    "correct": 0,
    "answer": "₹24,₹36",
    "solution": "Take total work = LCM(10, 15) = 30 units; A = 3, B = 2 units/day.\nB alone for 5 days does 10 units; 20 units remain.\nTogether (5 units/day) they finish it in 20/5 = 4 days.\nWork by A = 4 × 3 = 12 units; by B = 10 + 4 × 2 = 18 units.\nA = 60 × 12/30 = ₹24; B = 60 × 18/30 = ₹36",
    "exam": "ALP - 20 Aug 2018 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 121,
    "question": "A and B can do a work in 12 days and 16 days, respectively. If they work together for 6 days, then the fraction of the work left is _____.",
    "options": [
      "7/8",
      "5/7",
      "1/7",
      "1/8"
    ],
    "correct": 3,
    "answer": "1/8",
    "solution": "Together per day = 1/12 + 1/16 = 7/48\nIn 6 days = 42/48 = 7/8\nLeft = 1/8",
    "exam": "CGL - 19 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 122,
    "question": "Varun and Raju, working together, can complete a job in 40 hours whereas Varun alone can complete the same job in 50 hours. The number of hours required by Raju to complete the job alone is:",
    "options": [
      "170",
      "150",
      "200",
      "190"
    ],
    "correct": 2,
    "answer": "200",
    "solution": "Raju's rate = 1/40 − 1/50 = (5 − 4)/200 = 1/200\nRaju alone takes 200 hours",
    "exam": "CGL - 26 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 123,
    "question": "Rajesh, in his printing press, got an order to print some books, out of which he completed 17/27 of the order in 34 days. In how many days did he complete the entire order of printing?",
    "options": [
      "54",
      "60",
      "56",
      "20"
    ],
    "correct": 0,
    "answer": "54",
    "solution": "17/27 of the work takes 34 days\nWhole work = 34 × 27/17\n= 54 days",
    "exam": "CGL - 9 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 124,
    "question": "Rani and Adya, working separately, can finish a task in 12 days and 16 days, respectively. They work in stretches of one day alternately. If Rani starts working first, then the task will be completed in",
    "options": [
      "12 1/3 days",
      "12 2/3 days",
      "13 2/3 days",
      "13 1/3 days"
    ],
    "correct": 2,
    "answer": "13 2/3 days",
    "solution": "Total work = LCM(12, 16) = 48 units; Rani does 4/day, Adya 3/day.\nEvery 2 days: 7 units. In 12 days: 6 × 7 = 42 units, 6 left.\nDay 13 (Rani): 4 units, 2 left.\nAdya needs 2/3 day, so total = 13 2/3 days",
    "exam": "CGL Tier II - 18 Jan 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 125,
    "question": "To complete a piece of work, P takes half as many days as Q needs. If together they can complete the work in 36 days, how many days will Q take to complete the work alone?",
    "options": [
      "24",
      "108",
      "84",
      "60"
    ],
    "correct": 1,
    "answer": "108",
    "solution": "Let Q take x days, so P takes x/2 days.\n1/x + 2/x = 3/x = 1/36\nx = 108 days",
    "exam": "CHSL - 10 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 126,
    "question": "55 workers can complete a work in 16 days. How many more workers will be required to complete the same work in 10 days?",
    "options": [
      "88",
      "68",
      "31",
      "33"
    ],
    "correct": 3,
    "answer": "33",
    "solution": "Total work = 55 × 16 = 880 worker-days\nWorkers needed for 10 days = 880 ÷ 10 = 88\nExtra workers = 88 − 55 = 33",
    "exam": "CHSL - 10 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 127,
    "question": "P and Q can do a work in 12 days and 9 days, respectively. Together they did the work and earned ₹63,000. What is P's share (in ₹) in this?",
    "options": [
      "27,000",
      "21,000",
      "9,000",
      "36,000"
    ],
    "correct": 0,
    "answer": "27,000",
    "solution": "Wages are shared in the ratio of work rates: 1/12 : 1/9 = 3 : 4\nP's share = 3/7 × 63000 = ₹27,000",
    "exam": "CHSL - 10 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 128,
    "question": "Reena and Riya together can complete a work in 36 days. Riya and Geeta together can complete it in 54 days. Reena and Geeta together can complete it in 81 days. In how many days can Reena alone complete the work?",
    "options": [
      "87 4/7 days",
      "82 4/7 days",
      "92 4/7 days",
      "97 4/7 days"
    ],
    "correct": 2,
    "answer": "92 4/7 days",
    "solution": "Adding all three pairs: 2(all three) = 1/36 + 1/54 + 1/81 = 19/324 per day.\nAll three = 19/648 per day.\nReena = 19/648 − 1/54 = 7/648 per day.\nReena alone = 648/7 = 92 4/7 days",
    "exam": "CHSL - 10 Jul 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 129,
    "question": "P completes a work in 12 days and Q completes the same work in 24 days. In how many days can P and Q together complete the work?",
    "options": [
      "12 days",
      "16 days",
      "6 days",
      "8 days"
    ],
    "correct": 3,
    "answer": "8 days",
    "solution": "Together per day = 1/12 + 1/24 = 3/24 = 1/8\nTime = 8 days",
    "exam": "CHSL - 10 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 130,
    "question": "Nirmal completed a school project in 45 days. If Amit is 25% more efficient than Nirmal, how many days will Amit take to complete the same work?",
    "options": [
      "25",
      "30",
      "38",
      "36"
    ],
    "correct": 3,
    "answer": "36",
    "solution": "Efficiency ratio Amit : Nirmal = 5 : 4, so time ratio = 4 : 5.\nAmit's time = 45 × 4/5 = 36 days",
    "exam": "CHSL - 11 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 131,
    "question": "Meera can complete a work in 20 days, Nina in 30 days and Seema in 40 days. Meera and Seema worked together for 4 days and then Nina replaced Meera. In how many days in all was the work completed?",
    "options": [
      "14",
      "20",
      "16",
      "18"
    ],
    "correct": 2,
    "answer": "16",
    "solution": "Meera + Seema for 4 days: 4 × (1/20 + 1/40) = 4 × 3/40 = 3/10.\nRemaining 7/10 by Nina + Seema at 1/30 + 1/40 = 7/120 per day → 12 days.\nTotal = 4 + 12 = 16 days",
    "exam": "CHSL - 11 Jul 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 132,
    "question": "Tina completes half of a work in 6 days. Later, with Ram's help, she completes the remaining work in 4 days. In how many days can Ram alone complete the entire work?",
    "options": [
      "21 days",
      "18 days",
      "24 days",
      "12 days"
    ],
    "correct": 2,
    "answer": "24 days",
    "solution": "Tina's rate = (1/2) ÷ 6 = 1/12 per day.\nTogether: (1/2) ÷ 4 = 1/8 per day.\nRam = 1/8 − 1/12 = 1/24 per day → 24 days",
    "exam": "CHSL - 11 Jul 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 133,
    "question": "X, Y and Z can do a piece of work in 24 days, 5 days and 12 days respectively. If they work together, in how many days can they complete the same work?",
    "options": [
      "7/24 days",
      "1/24 days",
      "4 days",
      "3 1/13 days"
    ],
    "correct": 3,
    "answer": "3 1/13 days",
    "solution": "One day's work = 1/24 + 1/5 + 1/12 = (5 + 24 + 10)/120 = 39/120\nTime = 120/39 = 40/13 = 3 1/13 days",
    "exam": "CHSL - 11 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 134,
    "question": "Twelve men, working 9 hours a day, complete a piece of work in 24 days. In how many days can 8 men complete the same work, working 12 hours a day?",
    "options": [
      "28 days",
      "27 days",
      "21 days",
      "24 days"
    ],
    "correct": 1,
    "answer": "27 days",
    "solution": "Total work = 12 × 9 × 24 man-hours\n8 × 12 × D = 12 × 9 × 24\nD = 2592/96 = 27 days",
    "exam": "CHSL - 2 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 135,
    "question": "47 masons can dig a 35 m long trench in one day. How many masons will be needed to dig a similar 105 m long trench in one day?",
    "options": [
      "94",
      "141",
      "70",
      "128"
    ],
    "correct": 1,
    "answer": "141",
    "solution": "Length is 105/35 = 3 times\nMasons needed = 47 × 3 = 141",
    "exam": "CHSL - 2 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 136,
    "question": "A and B, working together, take 15 days to complete a piece of work. If A alone can complete this work in 18 days, how long will B take to complete the same work?",
    "options": [
      "8 days",
      "33 days",
      "15 days",
      "90 days"
    ],
    "correct": 3,
    "answer": "90 days",
    "solution": "B's one day's work = 1/15 − 1/18\n= (6 − 5)/90 = 1/90\nB takes 90 days",
    "exam": "CHSL - 2 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 137,
    "question": "Joy completed a project in 15 days. If Tim is 25% more efficient than Joy, how many days will Tim take to complete the same work?",
    "options": [
      "16 days",
      "12 days",
      "10 days",
      "8 days"
    ],
    "correct": 1,
    "answer": "12 days",
    "solution": "Efficiency ratio Joy : Tim = 4 : 5\nTime is inversely proportional to efficiency\nTim's time = 15 × 4/5 = 12 days",
    "exam": "CHSL - 3 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 138,
    "question": "18 people can complete 1/5 of a work in 10 days. How many people will be needed to complete 2/5 of the same work in 5 days?",
    "options": [
      "36",
      "72",
      "90",
      "54"
    ],
    "correct": 1,
    "answer": "72",
    "solution": "1/5 work = 18 × 10 = 180 person-days\n2/5 work = 360 person-days\nPeople needed = 360 ÷ 5 = 72",
    "exam": "CHSL - 3 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 139,
    "question": "A and B can complete a work in 12 days. B and C can complete the same work in 15 days, and C and A in 10 days. In how many days can A alone complete the work?",
    "options": [
      "17 1/7",
      "9 1/8",
      "16 1/7",
      "13 3/7"
    ],
    "correct": 0,
    "answer": "17 1/7",
    "solution": "2(A + B + C) = 1/12 + 1/15 + 1/10 = 15/60 → A + B + C = 1/8\nA = 1/8 − 1/15 = 7/120\nA alone takes 120/7 = 17 1/7 days",
    "exam": "CHSL - 3 Jul 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 140,
    "question": "Riya and Sangeeta can complete a work in 6 days and 8 days respectively. Riya starts the work alone and after 3 days Sangeeta joins her. They both complete the remaining work. How many days did it take to complete the whole work?",
    "options": [
      "4 5/7 days",
      "4 4/7 days",
      "4 2/7 days",
      "4 3/7 days"
    ],
    "correct": 0,
    "answer": "4 5/7 days",
    "solution": "Riya in 3 days = 3/6 = 1/2 of the work\nTogether per day = 1/6 + 1/8 = 7/24\nRemaining 1/2 takes (1/2) ÷ (7/24) = 12/7 days\nTotal = 3 + 12/7 = 33/7 = 4 5/7 days",
    "exam": "CHSL - 3 Jul 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 141,
    "question": "A and B can complete a work in 15 days, B and C in 30 days, and C and A in 45 days. If they work together, in how many days will they complete the work?",
    "options": [
      "8 3/11",
      "11 2/3",
      "11 1/3",
      "16 4/11"
    ],
    "correct": 3,
    "answer": "16 4/11",
    "solution": "2(A + B + C) = 1/15 + 1/30 + 1/45 = (6 + 3 + 2)/90 = 11/90\nA + B + C = 11/180\nTime = 180/11 = 16 4/11 days",
    "exam": "CHSL - 4 Jul 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 142,
    "question": "A can complete a work in 20 days and B can complete the same work in 10 days. With the help of C, working together they completed the work in 5 days. In how many days can C alone complete the work?",
    "options": [
      "20",
      "15",
      "25",
      "10"
    ],
    "correct": 0,
    "answer": "20",
    "solution": "A + B + C = 1/5 per day\nA + B = 1/20 + 1/10 = 3/20\nC = 1/5 − 3/20 = 1/20 → 20 days",
    "exam": "CHSL - 4 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 143,
    "question": "8 workers are engaged to complete a work in 12 days. After 2 days, due to some urgency, the work is to be finished in the next 2 days. How many more workers will be required to complete it on time?",
    "options": [
      "36",
      "32",
      "40",
      "30"
    ],
    "correct": 1,
    "answer": "32",
    "solution": "Total work = 8 × 12 = 96 worker-days\nDone in 2 days = 16, left = 80\nWorkers needed for 2 days = 40\nExtra workers = 40 − 8 = 32",
    "exam": "CHSL - 4 Jul 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 144,
    "question": "Akhil can complete a work in 24 days. Shyam can complete the same work in 12 days. If they both work together, in how many days can they complete the same work?",
    "options": [
      "6 days",
      "10 days",
      "12 days",
      "8 days"
    ],
    "correct": 3,
    "answer": "8 days",
    "solution": "One day's work = 1/24 + 1/12 = 3/24 = 1/8\nTogether they take 8 days",
    "exam": "CHSL - 4 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 145,
    "question": "Sapna, working alone, completes a work in 12 hours. If Sapna and Riya, working together at their respective constant rates, complete the same work in 8 hours, then in how many hours can Riya complete it working alone?",
    "options": [
      "20",
      "18",
      "16",
      "24"
    ],
    "correct": 3,
    "answer": "24",
    "solution": "Riya's rate = 1/8 − 1/12 = 1/24\nRiya alone takes 24 hours",
    "exam": "CHSL - 5 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 146,
    "question": "Shobhita can complete a painting work in 20 hours while Saroj can complete the same work in 15 hours. If Shobhita and Saroj work together, in how much time (in hours) can the whole painting work be completed?",
    "options": [
      "8",
      "8 4/7",
      "7",
      "7 4/7"
    ],
    "correct": 1,
    "answer": "8 4/7",
    "solution": "Work per hour = 1/20 + 1/15 = 7/60\nTime = 60/7 = 8 4/7 hours",
    "exam": "CHSL - 5 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 147,
    "question": "A man and a woman can do a work in 12 days and 8 days respectively. In how many days will 6 men and 4 women complete this work?",
    "options": [
      "1",
      "3/4",
      "1/2",
      "2"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "One day's work = 6/12 + 4/8 = 1/2 + 1/2 = 1\nThey finish in 1 day",
    "exam": "CHSL - 5 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 148,
    "question": "X and Y can complete a work in 18 days; Y and Z can complete the same work in 24 days. If all three together can complete the same work in 12 days, in how many days can X and Z complete the work?",
    "options": [
      "12 3/5 days",
      "14 2/5 days",
      "5 days",
      "7 days"
    ],
    "correct": 1,
    "answer": "14 2/5 days",
    "solution": "X = 1/12 − 1/24 = 1/24 per day\nZ = 1/12 − 1/18 = 1/36 per day\nX + Z = 3/72 + 2/72 = 5/72 → 72/5 = 14 2/5 days",
    "exam": "CHSL - 5 Jul 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 149,
    "question": "Antony and Julie together can complete the work of decorating a floor in 15 days, and Julie alone can complete the same work in 20 days. In how many days can Antony alone complete the floor decoration work?",
    "options": [
      "45",
      "50",
      "55",
      "60"
    ],
    "correct": 3,
    "answer": "60",
    "solution": "Antony's one-day work = 1/15 − 1/20 = 1/60\nAntony alone takes 60 days",
    "exam": "CHSL - 8 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 150,
    "question": "Rohan takes 10 hours to mow a large field of grass. He and Mohan together can mow it in 4 hours. How long would it take Mohan to mow the field if he works alone?",
    "options": [
      "40/3 hours",
      "20/3 hours",
      "10/3 hours",
      "16/3 hours"
    ],
    "correct": 1,
    "answer": "20/3 hours",
    "solution": "Mohan's rate = 1/4 − 1/10 = 3/20 per hour\nTime = 20/3 hours",
    "exam": "CHSL - 8 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 151,
    "question": "R and S can complete a work in 10 days, S and T can complete it in 12 days, and T and R can complete it in 8 days. If they all work together, in how many days will the work be completed?",
    "options": [
      "240/37",
      "240/31",
      "240/39",
      "240/33"
    ],
    "correct": 0,
    "answer": "240/37",
    "solution": "2(R + S + T) = 1/10 + 1/12 + 1/8 = 37/120\nR + S + T = 37/240 per day\nTime = 240/37 days",
    "exam": "CHSL - 8 Jul 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 152,
    "question": "If R works 10 hours per day, he can complete a work in 6 days. If S works 8 hours per day, he can complete it in 5 days. If both start working together and work 6 hours per day, in how many days will the work be completed?",
    "options": [
      "5",
      "4",
      "6",
      "3"
    ],
    "correct": 1,
    "answer": "4",
    "solution": "R needs 60 hours, S needs 40 hours\nTogether per hour = 1/60 + 1/40 = 1/24 → 24 hours\nAt 6 hours per day = 4 days",
    "exam": "CHSL - 8 Jul 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 153,
    "question": "Tanvi can complete a work in 25 days, and Tai can complete the same work in 30 days. They worked together for 5 days. What fraction of the work is left?",
    "options": [
      "11/12",
      "19/30",
      "11/30",
      "1/12"
    ],
    "correct": 1,
    "answer": "19/30",
    "solution": "Work in 5 days = 5 × (1/25 + 1/30) = 5 × 11/150 = 11/30\nWork left = 1 − 11/30 = 19/30",
    "exam": "CHSL - 8 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 154,
    "question": "Rohan alone can complete a work in 12 days and Hari alone in 16 days. They work together for 3 days and then Rohan leaves. Hari then works alone and finishes the work. The whole work will be completed in ________.",
    "options": [
      "12 1/3 days",
      "12 days",
      "12 2/3 days",
      "9 days"
    ],
    "correct": 1,
    "answer": "12 days",
    "solution": "Together per day = 1/12 + 1/16 = 7/48\nIn 3 days = 21/48; remaining = 27/48\nHari needs 27/48 × 16 = 9 days\nTotal = 3 + 9 = 12 days",
    "exam": "CHSL - 9 Jul 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 155,
    "question": "30 men working 5 hours a day can complete a work in 18 days. In how many days will 20 men working 7 hours a day complete the same work?",
    "options": [
      "16 5/7",
      "11 3/7",
      "13 1/7",
      "19 2/7"
    ],
    "correct": 3,
    "answer": "19 2/7",
    "solution": "Total work = 30 × 5 × 18 = 2700 man-hours\nPer day now = 20 × 7 = 140 man-hours\nDays = 2700 ÷ 140 = 19 2/7",
    "exam": "CHSL - 9 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 156,
    "question": "If 6 engineers can complete a work in 5 days and 5 skilled workers can complete the same work in 7 days, how much time (in days) will 7 engineers and 4 skilled workers take to complete the same work?",
    "options": [
      "3 64/73",
      "2 65/73",
      "2 64/73",
      "2 64/70"
    ],
    "correct": 2,
    "answer": "2 64/73",
    "solution": "One engineer does 1/30 per day; one worker does 1/35 per day\n7/30 + 4/35 = (49 + 24)/210 = 73/210\nDays = 210/73 = 2 64/73",
    "exam": "CHSL - 9 Jul 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 157,
    "question": "A, working alone, can complete a work in 4 days. B, working alone, can complete the same work in 12 days. If they work together, in how many days will the work be completed?",
    "options": [
      "4",
      "3",
      "8",
      "6"
    ],
    "correct": 1,
    "answer": "3",
    "solution": "Together per day = 1/4 + 1/12 = 4/12 = 1/3\nDays = 3",
    "exam": "CHSL - 9 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 158,
    "question": "Ratnesh and Vineet worked on alternate days, starting with Ratnesh. The entire work got completed in 54 3/4 days. If Ratnesh alone can finish the work in 48 days, then in how many days can Vineet alone do the work?",
    "options": [
      "66",
      "64",
      "60",
      "62"
    ],
    "correct": 1,
    "answer": "64",
    "solution": "In 54 3/4 days Ratnesh works 27 3/4 days and Vineet 27 days.\nRatnesh does 27.75/48 of the work; Vineet does 20.25/48\nVineet's time = 27 × 48 ÷ 20.25 = 64 days",
    "exam": "CHSL Tier II - 18 Nov 2024 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 159,
    "question": "P can do a piece of work in 30 days and Q in 40 days. They work together for 4 days and then Q leaves. The number of days taken by P to finish the remaining work is:",
    "options": [
      "28 days",
      "23 days",
      "30 days",
      "7 days"
    ],
    "correct": 1,
    "answer": "23 days",
    "solution": "Work in 4 days = 4 × (1/30 + 1/40) = 4 × 7/120 = 7/30\nRemaining = 23/30\nP needs (23/30) × 30 = 23 days",
    "exam": "CPO - 28 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 160,
    "question": "Tarun is twice as good as Tripti in doing a work. Together, they can complete the work in 16 days. In how many days can Tripti alone complete the same work?",
    "options": [
      "48",
      "24",
      "50",
      "25"
    ],
    "correct": 0,
    "answer": "48",
    "solution": "Efficiency Tarun : Tripti = 2 : 1\nTotal work = 3 × 16 = 48 units\nTripti alone = 48 ÷ 1 = 48 days",
    "exam": "CPO - 28 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 161,
    "question": "Amita can build a room in the same amount of time that Bina and Sita working together can build. If Amita and Bina together could do it in 25 days and Sita alone in 35 days, then how many days are required for Bina alone to do the same work?",
    "options": [
      "180 Days",
      "165 Days",
      "152 Days",
      "175 Days"
    ],
    "correct": 3,
    "answer": "175 Days",
    "solution": "A = B + S (daily work)\nA + B = 1/25, so 2B + S = 1/25\n2B = 1/25 − 1/35 = 2/175, B = 1/175\nBina alone takes 175 days",
    "exam": "CPO - 29 Jun 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 162,
    "question": "Akash and Vikash can complete a work in 40 days and 60 days, respectively. In how many days will the entire work be completed if they work on alternate days, starting with Akash?",
    "options": [
      "52",
      "50",
      "48",
      "42"
    ],
    "correct": 2,
    "answer": "48",
    "solution": "Total work = 120 units; Akash 3/day, Vikash 2/day\nEvery 2 days = 5 units\n120 ÷ 5 = 24 pairs = 48 days",
    "exam": "CPO - 29 Jun 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 163,
    "question": "Rajan and Rajat can do a work in 64 days and 48 days, respectively. Starting with Rajat, they work on alternate days. In how many days will the work be completed?",
    "options": [
      "55",
      "54 3/4",
      "54",
      "55 3/4"
    ],
    "correct": 1,
    "answer": "54 3/4",
    "solution": "Total work = 192 units; Rajan 3/day, Rajat 4/day\nEvery 2 days = 7 units; 27 pairs (54 days) = 189 units\n3 units left on day 55, done by Rajat in 3/4 day\nTotal = 54 3/4 days",
    "exam": "CPO - 29 Jun 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 164,
    "question": "A hostel had food provision for 300 students for a month. After 20 days, 50 students left the hostel. How long would the remaining food last? (1 month = 30 days)",
    "options": [
      "14 days",
      "12 days",
      "10 days",
      "16 days"
    ],
    "correct": 1,
    "answer": "12 days",
    "solution": "Food left = 300 students × 10 days = 3000 student-days\nRemaining students = 250\nDays = 3000 ÷ 250 = 12",
    "exam": "CPO - 29 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 165,
    "question": "Sapna is double efficient as compared to Rakesh. If they both work together on a project and complete it in 48 days, then the number of days in which Sapna alone can complete the project is:",
    "options": [
      "68",
      "72",
      "52",
      "69 1/2"
    ],
    "correct": 1,
    "answer": "72",
    "solution": "Efficiency Sapna : Rakesh = 2 : 1\nTotal work = 3 × 48 = 144 units\nSapna alone = 144 ÷ 2 = 72 days",
    "exam": "CPO - 29 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 166,
    "question": "If 12 people can print 540 identical books in 10 days, then how many more people will be required to print 720 such books in 8 days?",
    "options": [
      "8",
      "6",
      "12",
      "4"
    ],
    "correct": 0,
    "answer": "8",
    "solution": "One person prints 540 ÷ (12 × 10) = 4.5 books a day\nPeople needed = 720 ÷ (8 × 4.5) = 20\nExtra = 20 − 12 = 8",
    "exam": "CPO - 29 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 167,
    "question": "Sumit and Rajiv, working together, can do a job in 20 hours whereas Sumit alone can do the same job in 25 hours. In how many hours can Rajiv alone do the job?",
    "options": [
      "90",
      "100",
      "70",
      "80"
    ],
    "correct": 1,
    "answer": "100",
    "solution": "Rajiv per hour = 1/20 − 1/25 = 1/100\nRajiv alone takes 100 hours.",
    "exam": "CPO - 29 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 168,
    "question": "Anil and Karan together can do a work in 20 days. Karan and Himanshu together can do the same work in 25 days. Himanshu and Anil together can do the same work in 50 days. In how many days can Himanshu alone do the same work?",
    "options": [
      "240 days",
      "180 days",
      "250 days",
      "200 days"
    ],
    "correct": 3,
    "answer": "200 days",
    "solution": "2(A + K + H) = 1/20 + 1/25 + 1/50 = 11/100\nA + K + H = 11/200 per day\nH = 11/200 − 1/20 = 1/200\nHimanshu alone takes 200 days.",
    "exam": "GD Con - 24 Feb 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 169,
    "question": "T alone can complete a work in 90 days. In how many days will T complete 20 percent of the same work?",
    "options": [
      "21 days",
      "20 days",
      "18 days",
      "7 days"
    ],
    "correct": 2,
    "answer": "18 days",
    "solution": "20% of 90 days = 18 days",
    "exam": "GD Con - 24 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 170,
    "question": "A is four times as good a workman as B and together they finish a piece of work in 84/15 days. In how many days can A alone finish the work?",
    "options": [
      "15 days",
      "7 days",
      "9 days",
      "10 days"
    ],
    "correct": 1,
    "answer": "7 days",
    "solution": "Let B do b per day, A does 4b; together 5b = 15/84\nb = 1/28, so A = 4/28 = 1/7 per day\nA alone takes 7 days.",
    "exam": "GD Con - 24 Feb 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 171,
    "question": "If 25 workers can build a wall in 10 days, how many days will it take for 20 workers to build a similar wall?",
    "options": [
      "25/4 days",
      "23/3 days",
      "21/2 days",
      "25/2 days"
    ],
    "correct": 3,
    "answer": "25/2 days",
    "solution": "Total work = 25 × 10 = 250 worker-days\nDays = 250 ÷ 20 = 25/2 days",
    "exam": "GD Con - 24 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 172,
    "question": "B1 and B2 together can complete a work in 20 days. B2 alone can complete the same work in 60 days. In how many days can B1 alone complete the same work?",
    "options": [
      "10 days",
      "35 days",
      "30 days",
      "25 days"
    ],
    "correct": 2,
    "answer": "30 days",
    "solution": "B1 per day = 1/20 − 1/60 = 2/60 = 1/30\nB1 alone takes 30 days.",
    "exam": "GD Con - 24 Feb 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 173,
    "question": "After working for 8 days, Payal finds that only 10 percent of the work is completed. She employs Pinky who is 50 percent more efficient than Payal. How many more days will they together take to complete the remaining work?",
    "options": [
      "25 days",
      "28.8 days",
      "27 days",
      "30 days"
    ],
    "correct": 1,
    "answer": "28.8 days",
    "solution": "Payal does 10% in 8 days → whole work in 80 days, rate 1/80\nPinky rate = 1.5/80, together 2.5/80\nRemaining 0.9 ÷ (2.5/80) = 28.8 days",
    "exam": "GD Con - 24 Feb 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 174,
    "question": "Shyam can complete 3/5 part of a work in 10 days. Rakhi is 1.5 times as efficient as Shyam. In how many days will Rakhi alone complete the same work?",
    "options": [
      "18 days",
      "22 days",
      "100/9 days",
      "20 days"
    ],
    "correct": 2,
    "answer": "100/9 days",
    "solution": "Shyam does the whole work in 10 × 5/3 = 50/3 days\nRakhi is 1.5 times as efficient, so she takes (50/3) ÷ 1.5\n= 100/9 days",
    "exam": "GD Con - 24 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 175,
    "question": "Tom and Jerry can paint a house together in 9 days. If Tom alone can paint the same house in 15 days, how long will it take for Jerry to paint the house alone?",
    "options": [
      "45/2 days",
      "45/7 days",
      "41/3 days",
      "41/5 days"
    ],
    "correct": 0,
    "answer": "45/2 days",
    "solution": "Jerry's one-day work = 1/9 − 1/15 = (5 − 3)/45 = 2/45\nJerry alone = 45/2 days",
    "exam": "GD Con - 24 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 176,
    "question": "Mohan and Rohan undertook a work for Rs. 3300. Mohan alone can do the work in 10 days and Rohan can do the same work in 12 days. If they work together, what is the difference between the amounts received by them?",
    "options": [
      "Rs. 370",
      "Rs. 400",
      "Rs. 350",
      "Rs. 300"
    ],
    "correct": 3,
    "answer": "Rs. 300",
    "solution": "Wages are shared in the ratio of efficiency = 1/10 : 1/12 = 6 : 5\nMohan = 3300 × 6/11 = 1800, Rohan = 3300 × 5/11 = 1500\nDifference = Rs. 300",
    "exam": "GD Con - 26 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 177,
    "question": "C alone can finish a work in 50 days and D alone can finish the same work in half the number of days taken by C. In how many days can both of them together finish 3/10 of the total work?",
    "options": [
      "4 days",
      "5 days",
      "6.5 days",
      "6 days"
    ],
    "correct": 1,
    "answer": "5 days",
    "solution": "D takes 50 ÷ 2 = 25 days\nTogether per day = 1/50 + 1/25 = 3/50\nTime for 3/10 work = (3/10) ÷ (3/50) = 5 days",
    "exam": "GD Con - 26 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 178,
    "question": "Y and Z together can complete a work in 20 days. Z alone can complete the same work in 60 days. In how many days will Y alone complete the same work?",
    "options": [
      "35 days",
      "42 days",
      "30 days",
      "37 days"
    ],
    "correct": 2,
    "answer": "30 days",
    "solution": "Y's one-day work = 1/20 − 1/60 = 2/60 = 1/30\nY alone takes 30 days",
    "exam": "GD Con - 26 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 179,
    "question": "Chetan alone can do a work in 6 days working 5 hours a day. Rashmi alone can do the same work in 2 days working 10 hours a day. How many hours do they need to work together in a day to complete the same work in 4 days?",
    "options": [
      "2.5 hours",
      "5 hours",
      "4 hours",
      "3 hours"
    ],
    "correct": 3,
    "answer": "3 hours",
    "solution": "Chetan needs 30 hours, Rashmi needs 20 hours\nTogether per hour = 1/30 + 1/20 = 1/12, so 12 hours in all\nHours per day = 12 ÷ 4 = 3 hours",
    "exam": "GD Con - 26 Feb 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 180,
    "question": "A alone can do a work in 40 days and B alone can do the same work in 60 days. In how many days will they together complete the same work?",
    "options": [
      "24 days",
      "32 days",
      "25 days",
      "29 days"
    ],
    "correct": 0,
    "answer": "24 days",
    "solution": "Together per day = 1/40 + 1/60 = (3 + 2)/120 = 1/24\nTime = 24 days",
    "exam": "GD Con - 26 Feb 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 181,
    "question": "Sneha alone can complete a work in 30 days and Anju alone can complete the same work in 45 days. Anju alone worked for first 15 days and then left the work. In how many days will Sneha alone complete the remaining work?",
    "options": [
      "28 days",
      "21 days",
      "27 days",
      "20 days"
    ],
    "correct": 3,
    "answer": "20 days",
    "solution": "Anju's work in 15 days = 15/45 = 1/3\nRemaining = 2/3\nSneha's time = 2/3 × 30 = 20 days",
    "exam": "GD Con - 26 Feb 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 182,
    "question": "X alone can finish a work in 20 days and Y alone can finish the same work in 50 days. They start the work together, but after 5 days X leaves the work. In how many days will Y finish the remaining work?",
    "options": [
      "35 days",
      "37 days",
      "32.5 days",
      "36 days"
    ],
    "correct": 2,
    "answer": "32.5 days",
    "solution": "Together per day = 1/20 + 1/50 = 7/100\nWork in 5 days = 35/100\nRemaining = 65/100, Y takes 65/100 × 50 = 32.5 days",
    "exam": "GD Con - 26 Feb 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 183,
    "question": "E, F and G together can complete a work in 20 days. E and F together can complete the same work in 50 days. In how many days can G alone complete the same work?",
    "options": [
      "110/3 days",
      "32 days",
      "100/3 days",
      "35 days"
    ],
    "correct": 2,
    "answer": "100/3 days",
    "solution": "G's one-day work = 1/20 − 1/50 = (5 − 2)/100 = 3/100\nG alone = 100/3 days",
    "exam": "GD Con - 26 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 184,
    "question": "D alone can complete half of a work in 100 days. In 47 days what percentage of the work will be completed by D?",
    "options": [
      "23.5 percent",
      "20.5 percent",
      "21 percent",
      "26.5 percent"
    ],
    "correct": 0,
    "answer": "23.5 percent",
    "solution": "D does the whole work in 200 days\nWork in 47 days = 47/200\n= 23.5%",
    "exam": "GD Con - 27 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 185,
    "question": "Amit is thrice as good a workman as Vinit and therefore is able to finish a work in 32 days less than Vinit. In how many days can they together complete the same work?",
    "options": [
      "24 days",
      "48 days",
      "12 days",
      "36 days"
    ],
    "correct": 2,
    "answer": "12 days",
    "solution": "Let Amit take t days, then Vinit takes 3t days\n3t − t = 32 → t = 16; Vinit = 48 days\nTogether per day = 1/16 + 1/48 = 4/48 = 1/12\nTogether = 12 days",
    "exam": "GD Con - 27 Feb 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 186,
    "question": "M and N together can complete a work in 40 days. M is 50 percent more efficient than N. M alone can complete the same work in how many days?",
    "options": [
      "100/9 days",
      "210/11 days",
      "100/7 days",
      "200/3 days"
    ],
    "correct": 3,
    "answer": "200/3 days",
    "solution": "Efficiency M : N = 3 : 2\nTotal work = (3 + 2) × 40 = 200 units\nM alone = 200 ÷ 3 = 200/3 days",
    "exam": "GD Con - 27 Feb 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 187,
    "question": "Prince is thrice as good a workman as Raman and therefore is able to finish a work in 28 days less than Raman. In how many days can they together complete the same work?",
    "options": [
      "35 days",
      "30 days",
      "10.5 days",
      "42 days"
    ],
    "correct": 2,
    "answer": "10.5 days",
    "solution": "Let Prince take x days; Raman takes 3x days\n3x − x = 28, so x = 14; Raman = 42 days\nTogether per day: 1/14 + 1/42 = 4/42\nTime = 42/4 = 10.5 days",
    "exam": "GD Con - 27 Feb 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 188,
    "question": "R and S can complete a work in 15 days and 60 days respectively. They work on alternate days, with R working on the first day. In how many days will the whole work be completed?",
    "options": [
      "47 days",
      "25 days",
      "48 days",
      "24 days"
    ],
    "correct": 3,
    "answer": "24 days",
    "solution": "Total work = LCM(15, 60) = 60 units; R does 4, S does 1 per day\nEvery 2 days: 4 + 1 = 5 units\n60 ÷ 5 = 12 pairs of days\nTime = 12 × 2 = 24 days",
    "exam": "GD Con - 27 Feb 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 189,
    "question": "Three friends can build a wall in 5 days. If two more friends join them, how many days will it take to complete the same wall?",
    "options": [
      "4.5 days",
      "3.5 days",
      "4 days",
      "3 days"
    ],
    "correct": 3,
    "answer": "3 days",
    "solution": "Work = 3 × 5 = 15 person-days\nWith 5 friends: 15 ÷ 5 = 3 days",
    "exam": "GD Con - 27 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 190,
    "question": "16 women can finish a task in 20 days and 20 men take 32 days to finish the same task. How many days will 8 women and 16 men take to finish the same task?",
    "options": [
      "20",
      "32",
      "10",
      "16"
    ],
    "correct": 0,
    "answer": "20",
    "solution": "Task = 16 × 20 = 320 woman-days = 20 × 32 = 640 man-days, so 1 woman = 2 men.\n8 women + 16 men = 16 + 16 = 32 men.\nDays = 640 ÷ 32 = 20.",
    "exam": "MTS - 12 Nov 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 191,
    "question": "A total of 24 men working 7 hours a day can complete a task in 10 days. In how many days will 21 men working 9 hours a day complete the same task?",
    "options": [
      "7 7/8 days",
      "6 6/7 days",
      "9 9/10 days",
      "8 8/9 days"
    ],
    "correct": 3,
    "answer": "8 8/9 days",
    "solution": "Work = 24 × 7 × 10 = 1680 man-hours\nDays = 1680 ÷ (21 × 9) = 1680 ÷ 189\n= 80/9 = 8 8/9 days",
    "exam": "MTS - 21 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 192,
    "question": "A earns ₹88 per hour and works for 10 hours. B earns ₹95 per hour and works for 8 hours. The ratio of per day wages of A to B is:",
    "options": [
      "19 : 22",
      "21 : 19",
      "22 : 19",
      "19 : 21"
    ],
    "correct": 2,
    "answer": "22 : 19",
    "solution": "A per day = 88 × 10 = 880\nB per day = 95 × 8 = 760\nRatio = 880 : 760 = 22 : 19",
    "exam": "MTS - 22 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 193,
    "question": "If Anil takes 5 days to complete a task when he works for 8 hours a day, how many days will he take to complete the task if he works 6 hours a day?",
    "options": [
      "7 1/2 days",
      "6 2/3 days",
      "7 2/3 days",
      "6 days"
    ],
    "correct": 1,
    "answer": "6 2/3 days",
    "solution": "Total work = 5 × 8 = 40 hours\nDays at 6 hours a day = 40 ÷ 6 = 6 2/3 days",
    "exam": "MTS - 30 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 194,
    "question": "If 80 workers took 25 days to finish a task, how many days will it take to finish the same task if 20 more workers join?",
    "options": [
      "12",
      "16",
      "20",
      "8"
    ],
    "correct": 2,
    "answer": "20",
    "solution": "Total work = 80 × 25 = 2000 worker-days\nWith 100 workers: 2000/100 = 20 days",
    "exam": "MTS - 4 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 195,
    "question": "In a company, if 40 workers can make 50 bags in 4 days, then how many bags will 24 workers make in 8 days?",
    "options": [
      "45",
      "60",
      "54",
      "40"
    ],
    "correct": 1,
    "answer": "60",
    "solution": "Bags are proportional to workers × days\n50 bags for 40 × 4 = 160 worker-days\n24 × 8 = 192 worker-days gives 50 × 192/160 = 60 bags",
    "exam": "MTS - 9 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 196,
    "question": "Rekha alone can complete a work in 16 days, and Bina alone can complete the same work in 12 days. Starting with Rekha, they work on alternate days. The total work will be completed in:",
    "options": [
      "12 3/4 days",
      "12 days",
      "13 days",
      "13 3/4 days"
    ],
    "correct": 3,
    "answer": "13 3/4 days",
    "solution": "Let total work = 48 units; Rekha does 3/day, Bina 4/day\nEvery 2 days: 7 units; 6 such cycles (12 days) = 42 units\nDay 13 (Rekha): 3 units → 45 done, 3 left\nBina needs 3/4 day → total 13 3/4 days",
    "exam": "CGL - 21 Jul 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 197,
    "question": "A can do 20% of a work in 4 days, and B can do 33 1/3% of the same work in 10 days. They worked together for 9 days and then C completed the remaining work in 6 days. B and C together will complete 75% of the same work in:",
    "options": [
      "12 days",
      "9 days",
      "11 days",
      "10 days"
    ],
    "correct": 3,
    "answer": "10 days",
    "solution": "A takes 20 days, B takes 30 days for the whole work\nIn 9 days A + B do 9 × (1/20 + 1/30) = 9 × 1/12 = 3/4\nC does 1/4 in 6 days → C takes 24 days\nB + C per day = 1/30 + 1/24 = 9/120\nTime for 3/4 = (3/4) ÷ (9/120) = 10 days",
    "exam": "CGL - 21 Jul 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 198,
    "question": "Richa, Rita and Reena can independently complete a work in 8 hours, 12 hours and 24 hours, respectively. If they work together, how much time will they take to complete that work?",
    "options": [
      "4 hours",
      "5 hours",
      "2 hours",
      "3 hours"
    ],
    "correct": 0,
    "answer": "4 hours",
    "solution": "Combined rate = 1/8 + 1/12 + 1/24\n= (3 + 2 + 1)/24 = 1/4 per hour\nTime = 4 hours",
    "exam": "CGL - 21 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 199,
    "question": "A is 40% more efficient than B. How much time will they take to work together to complete a job, which A alone could have done in 31 days?",
    "options": [
      "217/12 days",
      "515/32 days",
      "215/12 days",
      "517/32 days"
    ],
    "correct": 0,
    "answer": "217/12 days",
    "solution": "Efficiency A : B = 140 : 100 = 7 : 5\nWork = 7 × 31 = 217 units\nTogether they do 7 + 5 = 12 units/day\nTime = 217/12 days",
    "exam": "CGL - 21 Jul 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 200,
    "question": "A can do a piece of work in 8 days, while B can do it in 18 days. In how many days will the work be completed if they both work on alternate days starting with B?",
    "options": [
      "11 1/3",
      "12 1/3",
      "10",
      "10 1/3"
    ],
    "correct": 0,
    "answer": "11 1/3",
    "solution": "Let work = 72 units; A does 9/day, B does 4/day\nEach 2-day cycle (B then A) = 13 units; 5 cycles (10 days) = 65 units\nDay 11 (B): 4 units → 69 done, 3 left\nA needs 3/9 = 1/3 day → total 11 1/3 days",
    "exam": "CGL - 21 Jul 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 201,
    "question": "Ajeet works 4 times as fast as Sohan. If Sohan can complete a work in 20 days independently, the number of days in which Ajeet and Sohan can together finish the work is:",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "correct": 2,
    "answer": "4",
    "solution": "Ajeet alone takes 20/4 = 5 days\nTogether: 1/5 + 1/20 = 5/20 = 1/4 per day\nTime = 4 days",
    "exam": "CGL - 21 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 202,
    "question": "P, Q and R can complete a piece of work in 10 days, 15 days and 20 days, respectively. If they work together, in how many days can they finish the same work?",
    "options": [
      "4 8/13",
      "4 3/7",
      "4 7/13",
      "4 5/7"
    ],
    "correct": 0,
    "answer": "4 8/13",
    "solution": "Combined rate = 1/10 + 1/15 + 1/20 = (6 + 4 + 3)/60 = 13/60\nTime = 60/13 = 4 8/13 days",
    "exam": "CGL - 24 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 203,
    "question": "P takes twice as long as Q or three times as long as R to complete a task. If they work together, they can complete the task in two days. How long will it take Q to complete the task on his own?",
    "options": [
      "8 days",
      "6 days",
      "5 days",
      "7 days"
    ],
    "correct": 1,
    "answer": "6 days",
    "solution": "Let P take 6k days; then Q takes 3k and R takes 2k\nCombined rate = 1/6k + 2/6k + 3/6k = 1/k\nTogether 2 days → k = 2\nQ alone = 3k = 6 days",
    "exam": "CGL - 24 Jul 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 204,
    "question": "A can do a certain piece of work in 1.5 times the number of days in which B and C together can do it. If A and B together can do the said piece of work in 30 days and C alone can do it in 120 days, then how many days will B take to do this piece of work alone?",
    "options": [
      "75",
      "45",
      "60",
      "50"
    ],
    "correct": 2,
    "answer": "60",
    "solution": "Let B's daily rate = b; A's rate = (b + 1/120)/1.5\nA + B = 1/30 → (2/3)(b + 1/120) + b = 1/30\n(5/3)b = 1/30 − 1/180 = 5/180 → b = 1/60\nB alone takes 60 days",
    "exam": "CGL - 24 Jul 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 205,
    "question": "Aarti can type 85 pages in 10 hours. Aarti and Bina together can type 500 pages in 40 hours. How much time will Bina take to type 40 pages?",
    "options": [
      "10 hours",
      "15 hours",
      "14 hours",
      "12 hours"
    ],
    "correct": 0,
    "answer": "10 hours",
    "solution": "Aarti = 8.5 pages/h; together = 500/40 = 12.5 pages/h\nBina = 12.5 − 8.5 = 4 pages/h\n40 pages take 10 hours",
    "exam": "CGL - 24 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 206,
    "question": "P and Q together can complete a piece of work in 6 days. If P can alone complete the work in 18 days, then the number of days required for Q to finish the work is:",
    "options": [
      "10 days",
      "8 days",
      "11 days",
      "9 days"
    ],
    "correct": 3,
    "answer": "9 days",
    "solution": "Q's rate = 1/6 − 1/18 = 2/18 = 1/9\nQ alone takes 9 days",
    "exam": "CGL - 24 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 207,
    "question": "Ram can copy 60 pages in 15 hours. If Ram and Riya together can copy 180 pages in 30 hours, then in how many hours can Riya copy 20 pages?",
    "options": [
      "29 hours",
      "12 hours",
      "20 hours",
      "10 hours"
    ],
    "correct": 3,
    "answer": "10 hours",
    "solution": "Ram = 4 pages/h; together = 180/30 = 6 pages/h\nRiya = 2 pages/h\n20 pages take 10 hours",
    "exam": "CGL - 24 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 208,
    "question": "4 women and 7 men earn a total of ₹11,480 in 7 days, while 10 women and 17 men earn a total of ₹36,360 in 9 days. How much will 11 women and 9 men together earn (in ₹) in 13 days?",
    "options": [
      "42770",
      "42640",
      "42510",
      "42900"
    ],
    "correct": 1,
    "answer": "42640",
    "solution": "Daily: 4w + 7m = 11480/7 = 1640 and 10w + 17m = 36360/9 = 4040\nSolving: m = ₹120, w = ₹200 per day\n11w + 9m = 2200 + 1080 = ₹3,280 per day\nIn 13 days = ₹42,640",
    "exam": "CGL - 24 Jul 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 209,
    "question": "A can complete a work in 9 days and B in 12 days. If they work together on it for 5 days, then the fraction of the work left is:",
    "options": [
      "1/35",
      "1/36",
      "5/36",
      "35/36"
    ],
    "correct": 1,
    "answer": "1/36",
    "solution": "Together per day = 1/9 + 1/12 = 7/36\nIn 5 days = 35/36\nWork left = 1/36",
    "exam": "CGL - 24 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 210,
    "question": "A, B and C together can complete a work in 12 days. A as well as B alone can do the same work in 36 days. In how many days can C alone complete the same work?",
    "options": [
      "48",
      "25",
      "12",
      "36"
    ],
    "correct": 3,
    "answer": "36",
    "solution": "A and B each do 1/36 per day\nC = 1/12 − 2/36 = 3/36 − 2/36 = 1/36\nC alone takes 36 days",
    "exam": "CGL - 24 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 211,
    "question": "6 labourers can finish a work in 16 days. 10 labourers are available, but the work is to be finished by 8 days. How many more labourers are to be called to finish the work in time?",
    "options": [
      "2",
      "0",
      "4",
      "1"
    ],
    "correct": 0,
    "answer": "2",
    "solution": "Total work = 6 × 16 = 96 man-days\nLabourers needed for 8 days = 96 ÷ 8 = 12\nExtra labourers = 12 − 10 = 2",
    "exam": "CGL - 24 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 212,
    "question": "R, S and T can finish a work in 20, 15 and 10 days, respectively. R works on all days and S and T work on alternate days with T starting the work on the first day. In how many days is the work finished?",
    "options": [
      "61/7",
      "50/7",
      "52/7",
      "57/8"
    ],
    "correct": 2,
    "answer": "52/7",
    "solution": "Take total work = 60 units: R = 3, S = 4, T = 6 units/day\nDay 1 (R+T) = 9, Day 2 (R+S) = 7, so 16 units per 2 days\nAfter 6 days: 48 units; day 7 (R+T) adds 9 → 57 units\nRemaining 3 units on day 8 at 7 units/day = 3/7 day\nTotal = 7 + 3/7 = 52/7 days",
    "exam": "CGL - 24 Jul 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 213,
    "question": "4 men and 6 women can complete a work in 8 days, while 3 men and 7 women can complete it in 10 days. In how many days will 10 women complete it?",
    "options": [
      "44",
      "40",
      "15",
      "16"
    ],
    "correct": 1,
    "answer": "40",
    "solution": "Take work = 40 units: 4m + 6w = 5 and 3m + 7w = 4\nMultiply: 12m + 18w = 15 and 12m + 28w = 16 → 10w = 1, w = 0.1\n10 women do 1 unit/day\nDays = 40 ÷ 1 = 40",
    "exam": "CGL - 24 Jul 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 214,
    "question": "4 men and 6 women can complete a work in 8 days, while 3 men and 7 women can complete it in 10 days. In how many days will 25 women complete it?",
    "options": [
      "20",
      "16",
      "25",
      "18"
    ],
    "correct": 1,
    "answer": "16",
    "solution": "Take work = 40 units: 4m + 6w = 5 and 3m + 7w = 4\n12m + 18w = 15 and 12m + 28w = 16 → w = 0.1\n25 women do 2.5 units/day\nDays = 40 ÷ 2.5 = 16",
    "exam": "CGL - 25 Jul 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 215,
    "question": "A group of men decided to do a job in 13 days but 9 men left the work after each day. The work, as a result, got completed in 16 days. How many men were initially in the group?",
    "options": [
      "378",
      "360",
      "330",
      "380"
    ],
    "correct": 1,
    "answer": "360",
    "solution": "Let there be n men; planned work = 13n man-days\nActual = n + (n − 9) + … over 16 days = 16n − 9(0 + 1 + … + 15)\n= 16n − 9 × 120 = 16n − 1080\n13n = 16n − 1080 → n = 360",
    "exam": "CGL - 25 Jul 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 216,
    "question": "Raju and Rajat working together take 5 days to complete a piece of work. If Raju alone can do this work in 7 days, how long would Rajat take to complete the same work?",
    "options": [
      "18 days",
      "16.5 days",
      "17 days",
      "17.5 days"
    ],
    "correct": 3,
    "answer": "17.5 days",
    "solution": "Rajat's rate = 1/5 − 1/7 = 2/35\nTime = 35/2 = 17.5 days",
    "exam": "CGL - 25 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 217,
    "question": "P and Q together complete a job in 4 2/5 days. R and S complete the same job in 4 8/9 days. If P, Q, R and S work together, how many days do they need to complete the same job?",
    "options": [
      "2 7/18",
      "1 7/18",
      "1 6/19",
      "2 6/19"
    ],
    "correct": 3,
    "answer": "2 6/19",
    "solution": "P + Q rate = 5/22 per day; R + S rate = 9/44 per day\nCombined = 10/44 + 9/44 = 19/44\nTime = 44/19 = 2 6/19 days",
    "exam": "CGL - 25 Jul 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 218,
    "question": "A can finish a work in 60 days. He works at it for 15 days and then B alone finishes the remaining work in 48 days. In how much time can A and B working together finish the work?",
    "options": [
      "960/31 days",
      "171/37 days",
      "51 days",
      "45 days"
    ],
    "correct": 0,
    "answer": "960/31 days",
    "solution": "A does 15/60 = 1/4 of the work\nB does 3/4 in 48 days, so B alone takes 64 days\nTogether: 1/60 + 1/64 = 31/960\nTime = 960/31 days",
    "exam": "CGL - 25 Jul 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 219,
    "question": "A can complete 1/3 of a work in 7 days and B can complete 2/7 of the same work in 10 days. In how many days can both A and B together complete the work?",
    "options": [
      "12 3/8",
      "11 7/8",
      "13 1/8",
      "15 1/7"
    ],
    "correct": 2,
    "answer": "13 1/8",
    "solution": "A alone = 7 × 3 = 21 days; B alone = 10 × 7/2 = 35 days\nTogether = (21 × 35)/(21 + 35) = 735/56\n= 13 1/8 days",
    "exam": "CGL - 25 Jul 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 220,
    "question": "A is 50% more efficient than B. B worked to finish the same work in 20 days. If A and B worked together, then how much time will they take to finish the same work?",
    "options": [
      "10 days",
      "7 days",
      "8 days",
      "9 days"
    ],
    "correct": 2,
    "answer": "8 days",
    "solution": "Efficiency ratio A : B = 3 : 2\nWork = 2 × 20 = 40 units\nTogether = 40 ÷ (3 + 2) = 8 days",
    "exam": "CGL - 25 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 221,
    "question": "2 men can finish a work in 6 days and 3 women can finish the same work in 4 days. In how many days will the work be finished by 1 man and 2 women, working together every day?",
    "options": [
      "4",
      "6",
      "8",
      "9"
    ],
    "correct": 0,
    "answer": "4",
    "solution": "Work = 2 × 6 = 12 man-days = 3 × 4 = 12 woman-days\nSo 1 man = 1 woman in efficiency\n1 man + 2 women = 3 units/day → 12 ÷ 3 = 4 days",
    "exam": "CGL - 25 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 222,
    "question": "A can complete a piece of work in 14 days, while A and B together can complete it in 3 1/2 days. How long will B alone take to complete it?",
    "options": [
      "4 days",
      "5 days",
      "3/14 days",
      "14/3 days"
    ],
    "correct": 3,
    "answer": "14/3 days",
    "solution": "A + B rate = 2/7 = 4/14; A's rate = 1/14\nB's rate = 3/14\nB alone = 14/3 days",
    "exam": "CGL - 25 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 223,
    "question": "A group of college students had decided to complete a project in 10 days. As 2 students dropped out every day, the project got completed at the end of the 15th day. The number of students at the beginning of the project was:",
    "options": [
      "42",
      "40",
      "35",
      "45"
    ],
    "correct": 0,
    "answer": "42",
    "solution": "Let there be n students; work = 10n student-days\nActual = 15n − 2(0 + 1 + … + 14) = 15n − 210\n10n = 15n − 210 → n = 42",
    "exam": "CGL - 25 Jul 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 224,
    "question": "4 men, working together, can finish a work in 18 days. How many more men are required to finish the same work in 12 days?",
    "options": [
      "4",
      "3",
      "2",
      "6"
    ],
    "correct": 2,
    "answer": "2",
    "solution": "Work = 4 × 18 = 72 man-days\nMen for 12 days = 72 ÷ 12 = 6\nExtra men = 6 − 4 = 2",
    "exam": "CGL - 25 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 225,
    "question": "20 women and 15 men together can complete a work in 6 days. It takes 150 days for a single woman to complete the work. In how many days can a single man complete the work?",
    "options": [
      "450",
      "225",
      "350",
      "210"
    ],
    "correct": 0,
    "answer": "450",
    "solution": "20 women do 20/150 = 2/15 of the work per day\n15 men do 1/6 − 2/15 = 1/30 per day\n1 man does 1/450 per day → 450 days",
    "exam": "CGL - 25 Jul 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 226,
    "question": "4 men's work is equal to 6 women's work, and 4 women's work is equal to 6 boys' work. A boy can finish the work in 60 days. In how many days can the work be finished by a man and a woman together?",
    "options": [
      "16",
      "24",
      "20",
      "12"
    ],
    "correct": 0,
    "answer": "16",
    "solution": "1 woman = 1.5 boys; 1 man = 1.5 women = 2.25 boys.\nMan + woman = 3.75 boys.\nWork = 60 boy-days, so time = 60 ÷ 3.75 = 16 days.",
    "exam": "CGL - 26 Jul 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 227,
    "question": "A group of men decided to do a job in 11 days but 16 men left the work after each day. The work, as a result, got completed in 15 days. How many men were there initially in the group?",
    "options": [
      "400",
      "480",
      "420",
      "450"
    ],
    "correct": 2,
    "answer": "420",
    "solution": "Let there be n men; work = 11n man-days.\nOver 15 days: n + (n − 16) + … + (n − 224) = 15n − 16(0 + 1 + … + 14) = 15n − 1680.\n15n − 1680 = 11n, so n = 420.",
    "exam": "CGL - 26 Jul 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 228,
    "question": "A can complete a piece of work alone in 120 days, while A and B, working together, can complete this piece of work in 72 days. In how many days can B, working alone, complete this piece of work?",
    "options": [
      "180",
      "200",
      "160",
      "216"
    ],
    "correct": 0,
    "answer": "180",
    "solution": "B's one-day work = 1/72 − 1/120 = (5 − 3)/360 = 1/180.\nB alone takes 180 days.",
    "exam": "CGL - 26 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 229,
    "question": "10 women take 16 days to complete a work which can be completed by 6 men in 8 days. 12 men started working and after 2 days 6 men left, and 5 women joined them. In how many days will the work be completed?",
    "options": [
      "3/2",
      "16/5",
      "5/2",
      "26/5"
    ],
    "correct": 3,
    "answer": "26/5",
    "solution": "160 woman-days = 48 man-days, so 1 woman = 0.3 man; work = 48 man-days.\n12 men in 2 days do 24 man-days; 24 remain.\n6 men + 5 women = 6 + 1.5 = 7.5 men → 24 ÷ 7.5 = 16/5 days more.\nTotal time = 2 + 16/5 = 26/5 days.",
    "exam": "CGL - 26 Jul 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 230,
    "question": "X, Y and Z can complete a work in 5 days, 15 days and 30 days, respectively. In how many days can the work be completed if X is assisted by Y and Z together, on every second day?",
    "options": [
      "5 days",
      "4 days",
      "7 days",
      "6 days"
    ],
    "correct": 1,
    "answer": "4 days",
    "solution": "Total work = 30 units; X = 6, Y = 2, Z = 1 units/day.\nDay 1: X alone = 6; day 2: X + Y + Z = 9; every 2 days = 15 units.\n30 units take 4 days.",
    "exam": "CGL - 26 Jul 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 231,
    "question": "Abraham can complete a work in 9 days, while Andrew can complete the same work in 6 days. In how many days can they complete the work if they work together?",
    "options": [
      "2",
      "3 3/5",
      "2 3/5",
      "3"
    ],
    "correct": 1,
    "answer": "3 3/5",
    "solution": "Together per day: 1/9 + 1/6 = 5/18.\nTime = 18/5 = 3 3/5 days.",
    "exam": "CGL - 26 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 232,
    "question": "A, B and C can finish a work in 15 days working alternately in the same order. The efficiency of A is the same as that of B, and the efficiency of C is equal to that of A. In how many days will the work be finished if they work alternately in the order C, A and B?",
    "options": [
      "12",
      "14",
      "15",
      "16"
    ],
    "correct": 2,
    "answer": "15",
    "solution": "All three have equal efficiency.\nSo the order of working does not matter.\nThe work still takes 15 days.",
    "exam": "CGL - 26 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 233,
    "question": "15 men complete a work in 10 days. 15 women complete the same work in 12 days. If all these men and women work together, then the number of days required to complete that work is:",
    "options": [
      "5 5/11",
      "4 3/11",
      "7 2/11",
      "6 4/11"
    ],
    "correct": 0,
    "answer": "5 5/11",
    "solution": "Together per day: 1/10 + 1/12 = 11/60.\nTime = 60/11 = 5 5/11 days.",
    "exam": "CGL - 26 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 234,
    "question": "Ramesh alone can complete a work in 24 days. Ramesh and Somesh can complete it in 8 days. How long will Somesh alone take to complete the work?",
    "options": [
      "10 days",
      "15 days",
      "14 days",
      "12 days"
    ],
    "correct": 3,
    "answer": "12 days",
    "solution": "Somesh's one-day work = 1/8 − 1/24 = 2/24 = 1/12.\nSomesh alone takes 12 days.",
    "exam": "CGL - 26 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 235,
    "question": "Ashok and Anil undertake to do a piece of work for ₹4,500. Ashok alone could do the work in the 8 days and Anil in 12 days. With the assistance of Amar, they finished the work in 4 days. What is the share of Amar?",
    "options": [
      "₹1,500",
      "₹750",
      "₹2,250",
      "₹2,500"
    ],
    "correct": 1,
    "answer": "₹750",
    "solution": "In 4 days Ashok does 4/8 = 1/2 and Anil does 4/12 = 1/3.\nAmar does 1 − 1/2 − 1/3 = 1/6 of the work.\nAmar's share = 4500 × 1/6 = ₹750.",
    "exam": "CGL - 27 Jul 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 236,
    "question": "A man, a woman and a boy can complete a job in 3, 5 and 15 days, respectively. How many boys must assist 1 man and 1 woman to complete the job in 1/5 of a day?",
    "options": [
      "67",
      "35",
      "56",
      "47"
    ],
    "correct": 0,
    "answer": "67",
    "solution": "In 1/5 day: man does 1/15, woman 1/25, each boy 1/75.\nRemaining = 1 − 5/75 − 3/75 = 67/75.\nBoys needed = 67.",
    "exam": "CGL - 27 Jul 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 237,
    "question": "If A, B and C can do a work in 6 days, 9 days and 11 days, respectively, then, working together, how many days will they take to do the work?",
    "options": [
      "1 52/73",
      "4 52/73",
      "2 52/73",
      "3 52/73"
    ],
    "correct": 2,
    "answer": "2 52/73",
    "solution": "Together per day: 1/6 + 1/9 + 1/11 = (33 + 22 + 18)/198 = 73/198.\nTime = 198/73 = 2 52/73 days.",
    "exam": "CGL - 27 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 238,
    "question": "P, Q and R can complete a piece of work in 9, 12 and 18 days, respectively. Working together, how much work can they complete in one day?",
    "options": [
      "2/3",
      "1/2",
      "1/3",
      "1/4"
    ],
    "correct": 3,
    "answer": "1/4",
    "solution": "One day's work = 1/9 + 1/12 + 1/18\n= (4 + 3 + 2)/36 = 9/36 = 1/4",
    "exam": "CGL - 27 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 239,
    "question": "Ram and Ramesh can do a work in 12 days, Ramesh and Somesh in 15 days and Somesh and Ram in 10 days. If Ram, Ramesh and Somesh work together, in how many days will they complete the work?",
    "options": [
      "10",
      "8",
      "12",
      "6"
    ],
    "correct": 1,
    "answer": "8",
    "solution": "Adding the pairs counts each person twice: 1/12 + 1/15 + 1/10 = 15/60 = 1/4\nAll three together = 1/8 per day\nTime = 8 days",
    "exam": "CGL - 27 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 240,
    "question": "A, B and C can do a piece of work in 20, 30 and 60 days, respectively. In how many days can A do the work if he is assisted by both B and C on every third day?",
    "options": [
      "10",
      "15",
      "12",
      "18"
    ],
    "correct": 1,
    "answer": "15",
    "solution": "In a 3-day cycle: A works 2 days alone, then A + B + C on day 3\nWork = 2/20 + (1/20 + 1/30 + 1/60) = 1/10 + 1/10 = 1/5\nWhole work = 5 cycles = 15 days",
    "exam": "CGL - 27 Jul 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 241,
    "question": "Benny can do a piece of work in 24 days. Chethan and David can do the same work individually in 36 and 48 days, respectively. All of them begin the work together. However, Benny leaves the work 4 days before the completion of work and Chethan leaves the work 10 days before the completion of the work. David worked till the end and completed the work. Find the number of days in which the work was completed.",
    "options": [
      "16",
      "20",
      "18",
      "15"
    ],
    "correct": 0,
    "answer": "16",
    "solution": "Total work = LCM(24, 36, 48) = 144 units; rates 6, 4, 3 per day\nIf the work takes T days: 6(T − 4) + 4(T − 10) + 3T = 144\n13T − 64 = 144 → T = 16 days",
    "exam": "CGL - 27 Jul 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 242,
    "question": "Sara can finish a work in 18 days and Tara can complete the same work in 15 days. Tara worked for 10 days and left the job. In how many days can Sara finish the remaining work alone?",
    "options": [
      "6",
      "7",
      "8",
      "5"
    ],
    "correct": 0,
    "answer": "6",
    "solution": "Tara's 10 days = 10/15 = 2/3 of the work\nRemaining 1/3 takes Sara 18 × 1/3 = 6 days",
    "exam": "CGL - 27 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 243,
    "question": "40 men can complete a work in 30 days. However, if 10 men leave the group, how many days will the group take to complete the work?",
    "options": [
      "40",
      "35",
      "45",
      "50"
    ],
    "correct": 0,
    "answer": "40",
    "solution": "Total work = 40 × 30 = 1200 man-days\n30 men need 1200 ÷ 30 = 40 days",
    "exam": "CGL - 27 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 244,
    "question": "A can finish a job in 8 hours and B can finish the same job in 12 hours independently. If they work simultaneously, in how many hours can they do the same job?",
    "options": [
      "4.8",
      "3.7",
      "4.5",
      "3.2"
    ],
    "correct": 0,
    "answer": "4.8",
    "solution": "Together per hour = 1/8 + 1/12 = 5/24\nTime = 24/5 = 4.8 hours",
    "exam": "CGL - 27 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 245,
    "question": "Ram can complete a piece work in 15 days, Rohan in 25 days, and Rohit in 30 days. Rohan and Rohit worked together for 2 days and then Rohit was replaced by Ram. In how many days altogether was the work completed?",
    "options": [
      "10 days",
      "8 days",
      "12 days",
      "7 days"
    ],
    "correct": 0,
    "answer": "10 days",
    "solution": "Total work = 150 units; Ram 10, Rohan 6, Rohit 5 units/day\nFirst 2 days: 2 × (6 + 5) = 22 units; 128 left\nRohan + Ram: 128 ÷ 16 = 8 days\nTotal = 2 + 8 = 10 days",
    "exam": "CGL - 27 Jul 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 246,
    "question": "If a man completed a work in 10 days and the same work was completed by a woman in 8 days, how many days will it take to complete if they work together?",
    "options": [
      "38/8",
      "40/7",
      "40/9",
      "42/9"
    ],
    "correct": 2,
    "answer": "40/9",
    "solution": "Together per day = 1/10 + 1/8 = 9/40\nTime = 40/9 days",
    "exam": "CHSL - 10 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 247,
    "question": "X, Y and Z can complete a piece of work in 20, 12 and 28 days, respectively. If all work together, the approximate number of days to complete the work will be:",
    "options": [
      "6",
      "7",
      "4",
      "5"
    ],
    "correct": 0,
    "answer": "6",
    "solution": "One day's work = 1/20 + 1/12 + 1/28 = (21 + 35 + 15)/420 = 71/420\nDays = 420/71 ≈ 5.9 ≈ 6",
    "exam": "CHSL - 10 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 248,
    "question": "George can do 35% of the total work in 6 days. Jim and George together completed a piece of work in 12 days. In how many days could Jim, working alone, complete the entire task?",
    "options": [
      "36",
      "40",
      "42",
      "45"
    ],
    "correct": 1,
    "answer": "40",
    "solution": "George's rate = 0.35/6 = 7/120 per day\nJim's rate = 1/12 − 7/120 = 3/120 = 1/40\nJim alone takes 40 days",
    "exam": "CHSL - 10 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 249,
    "question": "A can finish a work in 24 days and B in 30 days, individually. They work together for 11 days. The percentage of the work still to be finished will be:",
    "options": [
      "18%",
      "16%",
      "17.5%",
      "12.5%"
    ],
    "correct": 2,
    "answer": "17.5%",
    "solution": "One day together = 1/24 + 1/30 = 9/120\n11 days = 99/120 = 82.5%\nRemaining = 100 − 82.5 = 17.5%",
    "exam": "CHSL - 10 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 250,
    "question": "Raj alone can complete a work in 20 days and Pratap alone can complete the same work in half of the time taken by Raj. In how many days will both together complete 3/5 part of the total work?",
    "options": [
      "10 days",
      "4 days",
      "6 days",
      "8 days"
    ],
    "correct": 1,
    "answer": "4 days",
    "solution": "Pratap takes 10 days\nTogether per day = 1/20 + 1/10 = 3/20\nTime for 3/5 work = (3/5) ÷ (3/20) = 4 days",
    "exam": "CHSL - 10 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 251,
    "question": "If A alone can complete a work in 20 days and B alone can complete the same work in 30 days, then which of the following statement(s) is/are correct?\nI. Ratio of efficiency of A and B is 3 : 2.\nII. Working together A and B can complete the same work in 12 days.",
    "options": [
      "Neither I nor II",
      "Both I and II",
      "Only II",
      "Only I"
    ],
    "correct": 1,
    "answer": "Both I and II",
    "solution": "Efficiency ∝ 1/time: 1/20 : 1/30 = 3 : 2, so I is true\nTogether per day = 1/20 + 1/30 = 5/60 = 1/12, so 12 days\nBoth I and II are correct",
    "exam": "CHSL - 10 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 252,
    "question": "P alone can complete a work in 10 days whereas Q alone can complete the same work in 15 days. To complete the work in 4 days, R is employed. How many days does R alone take to complete the work?",
    "options": [
      "9 days",
      "6 days",
      "12 days",
      "8 days"
    ],
    "correct": 2,
    "answer": "12 days",
    "solution": "P + Q per day = 1/10 + 1/15 = 1/6\nAll three per day = 1/4\nR = 1/4 − 1/6 = 1/12 → 12 days",
    "exam": "CHSL - 10 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 253,
    "question": "If A can complete 2/3 part of a work in 60 days, then in how many days will A complete 1/5 part of the same work?",
    "options": [
      "20 days",
      "15 days",
      "18 days",
      "12 days"
    ],
    "correct": 2,
    "answer": "18 days",
    "solution": "Whole work = 60 ÷ 2/3 = 90 days\n1/5 of the work = 90 ÷ 5 = 18 days",
    "exam": "CHSL - 10 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 254,
    "question": "30 women working 5 hours a day can complete a work in 18 days. In how many days will 21 women working 8 hours a day complete the same work?",
    "options": [
      "18 7/13 days",
      "17 11/13 days",
      "16 1/14 days",
      "13 3/14 days"
    ],
    "correct": 2,
    "answer": "16 1/14 days",
    "solution": "Total work = 30 × 5 × 18 = 2700 woman-hours\nDays = 2700 ÷ (21 × 8) = 2700/168\n= 16 12/168 = 16 1/14 days",
    "exam": "CHSL - 11 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 255,
    "question": "A can do a work in 18 days and B in 24 days. If they work on it together for 5 days, then find the fraction of the work which is left.",
    "options": [
      "35/72",
      "7/72",
      "37/72",
      "33/72"
    ],
    "correct": 2,
    "answer": "37/72",
    "solution": "One day together = 1/18 + 1/24 = 7/72\nIn 5 days = 35/72\nLeft = 1 − 35/72 = 37/72",
    "exam": "CHSL - 11 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 256,
    "question": "Brijesh can complete a work in 4 days, Ashish in 5 days, and Anand in 10 days. What will be the time taken by Brijesh, Ashish, and Anand to complete the work together?",
    "options": [
      "1 9/11 days",
      "2 days",
      "1 day",
      "2 9/11 days"
    ],
    "correct": 0,
    "answer": "1 9/11 days",
    "solution": "One day together = 1/4 + 1/5 + 1/10 = 11/20\nTime = 20/11 = 1 9/11 days",
    "exam": "CHSL - 11 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 257,
    "question": "If 18 mechanics can repair 90 cars in 10 days, how many mechanics will be required to repair 150 cars in 12 days?",
    "options": [
      "25",
      "30",
      "20",
      "27"
    ],
    "correct": 0,
    "answer": "25",
    "solution": "One car needs 18 × 10/90 = 2 mechanic-days\n150 cars need 300 mechanic-days\nMechanics = 300/12 = 25",
    "exam": "CHSL - 11 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 258,
    "question": "The ratio of time taken in completing a work by a man and woman is 2 : 3. The man and the woman can complete the work together in 24 days. In how many days can the woman complete the work alone?",
    "options": [
      "20 days",
      "40 days",
      "60 days",
      "30 days"
    ],
    "correct": 2,
    "answer": "60 days",
    "solution": "Let the man take 2k days and the woman 3k days\n1/(2k) + 1/(3k) = 5/(6k) = 1/24, so k = 20\nWoman alone = 3k = 60 days",
    "exam": "CHSL - 13 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 259,
    "question": "A can do a piece of work in 9 days. B is 80% more efficient than A. In how many days will B and A together complete the same work?",
    "options": [
      "54/13 days",
      "44/13 days",
      "47/14 days",
      "45/14 days"
    ],
    "correct": 3,
    "answer": "45/14 days",
    "solution": "A's work per day = 1/9\nB's work per day = 1.8/9\nTogether = 2.8/9 per day\nDays = 9/2.8 = 45/14",
    "exam": "CHSL - 13 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 260,
    "question": "If 50 boys can finish a work in 30 days by working 6 hours per day, then how many hours per day should 25 boys work to finish that work within 24 days?",
    "options": [
      "18 hours",
      "10 hours",
      "12 hours",
      "15 hours"
    ],
    "correct": 3,
    "answer": "15 hours",
    "solution": "Total work = 50 × 30 × 6 = 9000 boy-hours\nHours per day = 9000/(25 × 24) = 15 hours",
    "exam": "CHSL - 13 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 261,
    "question": "A can complete a piece of work in 9 days. B and C can complete the same work in 12 days and 18 days respectively. If A, B, C work together, then in how many days will they complete the work?",
    "options": [
      "10",
      "8",
      "4",
      "15"
    ],
    "correct": 2,
    "answer": "4",
    "solution": "Work per day = 1/9 + 1/12 + 1/18\n= (4 + 3 + 2)/36 = 1/4\nDays = 4",
    "exam": "CHSL - 14 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 262,
    "question": "A can finish a work in 25 days, and B can do the same work in 15 days. B worked for 10 days and left the job. A alone can finish the remaining work in how many days?",
    "options": [
      "7 1/3 days",
      "6 1/3 days",
      "8 1/3 days",
      "5 1/3 days"
    ],
    "correct": 2,
    "answer": "8 1/3 days",
    "solution": "B's work in 10 days = 10/15 = 2/3\nRemaining = 1/3\nA's time = 1/3 × 25 = 25/3 = 8 1/3 days",
    "exam": "CHSL - 14 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 263,
    "question": "Jason can do a piece of work alone in 23.4 days, while Rafique can do the same piece of work alone in 39 days. In how many days can the duo complete the same work if they work together?",
    "options": [
      "14.750",
      "14.625",
      "14.875",
      "14.375"
    ],
    "correct": 1,
    "answer": "14.625",
    "solution": "Together time = (23.4 × 39) ÷ (23.4 + 39)\n= 912.6 ÷ 62.4 = 14.625 days",
    "exam": "CHSL - 14 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 264,
    "question": "Ram can complete a piece of work in 18 days, Reena can complete the same work in 12 days, and with the help of Shyam, they finish the same work in six days. In how many days can Shyam alone complete the same work?",
    "options": [
      "42 days",
      "36 days",
      "30 days",
      "24 days"
    ],
    "correct": 1,
    "answer": "36 days",
    "solution": "Shyam's one-day work = 1/6 − 1/18 − 1/12\n= (6 − 2 − 3)/36 = 1/36\nShyam alone takes 36 days",
    "exam": "CHSL - 14 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 265,
    "question": "10 women do half of the total work in 20 days. How many more women will be required to complete the remaining work in 10 days?",
    "options": [
      "30",
      "40",
      "20",
      "10"
    ],
    "correct": 3,
    "answer": "10",
    "solution": "Half the work = 10 × 20 = 200 woman-days\nRemaining half in 10 days needs 200 ÷ 10 = 20 women\nExtra women = 20 − 10 = 10",
    "exam": "CHSL - 14 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 266,
    "question": "12 men can do a work in 8 days while 4 boys can do it in 40 days. In how many days 9 boys and 3 men together will complete the same work?",
    "options": [
      "10 days",
      "280/13 days",
      "80/7 days",
      "260/17 days"
    ],
    "correct": 2,
    "answer": "80/7 days",
    "solution": "Work = 96 man-days = 160 boy-days\nOne day of 9 boys + 3 men = 9/160 + 3/96 = 9/160 + 5/160 = 14/160 = 7/80\nTime = 80/7 days",
    "exam": "CHSL - 14 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 267,
    "question": "A, B and C together can finish a piece of work in 20 days. A alone can finish the work in 40 days. What part of the work B and C together can finish in a day?",
    "options": [
      "1/5",
      "1/20",
      "1/10",
      "1/40"
    ],
    "correct": 3,
    "answer": "1/40",
    "solution": "B + C per day = 1/20 − 1/40\n= 2/40 − 1/40 = 1/40",
    "exam": "CHSL - 14 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 268,
    "question": "A is thrice as good a workman as B and together they can finish a work in 32 days. In how many days will B alone complete the same work?",
    "options": [
      "96 days",
      "104 days",
      "112 days",
      "128 days"
    ],
    "correct": 3,
    "answer": "128 days",
    "solution": "Let B do 1 unit/day, then A does 3 units/day\nTotal work = (3 + 1) × 32 = 128 units\nB alone takes 128 ÷ 1 = 128 days",
    "exam": "CHSL - 14 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 269,
    "question": "Rahul alone can complete a work in 10 days and Sonu alone can complete the same work in 15 days. If they work together for 4 days, then what part of total work is left?",
    "options": [
      "2/5",
      "2/3",
      "1/5",
      "1/3"
    ],
    "correct": 3,
    "answer": "1/3",
    "solution": "One day's work together = 1/10 + 1/15 = 1/6\nIn 4 days = 4/6 = 2/3\nWork left = 1 − 2/3 = 1/3",
    "exam": "CHSL - 15 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 270,
    "question": "O, T and P can do a piece of work in 3, 4 and 6 hours respectively. If they are working together, then in how much time they will finish the work?",
    "options": [
      "1 hour 15 minutes",
      "1 hour 10 minutes",
      "1 hour",
      "1 hour 20 minutes"
    ],
    "correct": 3,
    "answer": "1 hour 20 minutes",
    "solution": "Work per hour = 1/3 + 1/4 + 1/6 = 9/12 = 3/4\nTime = 4/3 hours\n= 1 hour 20 minutes",
    "exam": "CHSL - 15 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 271,
    "question": "P, Q and R can complete a work alone in 12, 15 and 20 days respectively. They started the work together. P left the work 8 days before the work was completed and Q left the work 5 days after P had left. R completed the remaining work alone. How many days will be required to complete the whole work?",
    "options": [
      "32/3 days",
      "10 days",
      "28/3 days",
      "25/3 days"
    ],
    "correct": 2,
    "answer": "28/3 days",
    "solution": "Let total time = T days; P works T − 8, Q works T − 3, R works T days\n(T − 8)/12 + (T − 3)/15 + T/20 = 1\n5(T − 8) + 4(T − 3) + 3T = 60, so 12T = 112\nT = 28/3 days",
    "exam": "CHSL - 15 Mar 2023 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 272,
    "question": "4 men and 7 women can do a work in 8 days. 7 men and 4 women can do the same work in 5 days. Find the number of days in which 8 women can finish the work.",
    "options": [
      "60 Days",
      "55 Days",
      "40 Days",
      "45 Days"
    ],
    "correct": 1,
    "answer": "55 Days",
    "solution": "8(4m + 7w) = 5(7m + 4w) gives 36w = 3m, so 1 man = 12 women.\nWork = 8 × (48 + 7) = 440 woman-days.\n8 women take 440/8 = 55 days.",
    "exam": "CHSL - 16 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 273,
    "question": "Anuj's efficiency is 150 percent of Vinod's efficiency. If Anuj can complete a work in 20 days, then in how many days will they together complete the same work?",
    "options": [
      "15 days",
      "12 days",
      "6 days",
      "9 days"
    ],
    "correct": 1,
    "answer": "12 days",
    "solution": "Vinod is 2/3 as efficient, so he takes 30 days.\nTogether per day = 1/20 + 1/30 = 1/12.\nThey take 12 days.",
    "exam": "CHSL - 16 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 274,
    "question": "8 men or 10 boys can complete a work in 174 days. In how many days will 12 men and 14 boys complete the same work?",
    "options": [
      "60 days",
      "84 days",
      "72 days",
      "50 days"
    ],
    "correct": 0,
    "answer": "60 days",
    "solution": "8 men = 10 boys, so 1 man = 1.25 boys.\nWork = 10 × 174 = 1740 boy-days.\n12 men + 14 boys = 15 + 14 = 29 boys; days = 1740/29 = 60.",
    "exam": "CHSL - 16 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 275,
    "question": "A work can be completed by 8 boys in 48 days. If 2 boys leave after working for 24 days, then how many days will be needed to complete the remaining work?",
    "options": [
      "20 days",
      "24 days",
      "32 days",
      "30 days"
    ],
    "correct": 2,
    "answer": "32 days",
    "solution": "Total work = 8 × 48 = 384 boy-days.\nDone in 24 days = 192; remaining = 192.\n6 boys need 192/6 = 32 days.",
    "exam": "CHSL - 16 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 276,
    "question": "Raju and Ramu together can do a piece of work in 8 days, and Raju alone can do it in 12 days. In how many days can Ramu alone do it?",
    "options": [
      "18 days",
      "20 days",
      "22 days",
      "24 days"
    ],
    "correct": 3,
    "answer": "24 days",
    "solution": "Ramu's one-day work = 1/8 − 1/12 = 1/24.\nRamu alone takes 24 days.",
    "exam": "CHSL - 17 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 277,
    "question": "Raju and Akber take 4 hours and 6 hours to type 32 pages and 48 pages, respectively, on a computer. They are given an assignment of typing 256 pages. If they work together, typing on two different computers, starting at the same time, how much time will they take to complete the assignment (in hours)?",
    "options": [
      "16",
      "14",
      "18",
      "12"
    ],
    "correct": 0,
    "answer": "16",
    "solution": "Raju: 32/4 = 8 pages per hour\nAkber: 48/6 = 8 pages per hour\nTogether: 16 pages per hour\nTime = 256/16 = 16 hours",
    "exam": "CHSL - 17 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 278,
    "question": "Three men or five women can do a work in 57 days. In how many days can nine men and four women do that same work?",
    "options": [
      "16 days",
      "18 days",
      "14 days",
      "15 days"
    ],
    "correct": 3,
    "answer": "15 days",
    "solution": "3 men = 5 women, so 1 man = 5/3 women\n9 men + 4 women = 15 + 4 = 19 women\nWork = 5 × 57 woman-days\nDays = 5 × 57/19 = 15",
    "exam": "CHSL - 17 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 279,
    "question": "A can complete a task in the same time in which B and C work together. If A and B could complete it jointly in 10 days and C alone in 50 days, then B could complete it independently in:",
    "options": [
      "26 days",
      "27 days",
      "25 days",
      "23 days"
    ],
    "correct": 2,
    "answer": "25 days",
    "solution": "A = B + C and C = 1/50 per day\nA + B = 1/10, so 2B + 1/50 = 1/10\n2B = 4/50, B = 1/25\nB alone takes 25 days",
    "exam": "CHSL - 17 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 280,
    "question": "A alone can complete a work in 40 days. 20 percent of the same work will be completed by A in how many days?",
    "options": [
      "8 days",
      "10 days",
      "5 days",
      "6 days"
    ],
    "correct": 0,
    "answer": "8 days",
    "solution": "Days for 20% = 20% of 40\n= 8 days",
    "exam": "CHSL - 17 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 281,
    "question": "Rani can do a work in 10 days, Priya can do the same work in 15 days and Guddu can do the same work in 12 days. If they do that work together and they are paid Rs. 9000, then what is the share of Priya?",
    "options": [
      "Rs. 2400",
      "Rs. 3000",
      "Rs. 3500",
      "Rs. 3600"
    ],
    "correct": 0,
    "answer": "Rs. 2400",
    "solution": "Take work = 60 units: Rani 6, Priya 4, Guddu 5 per day\nWages split 6 : 4 : 5 (15 parts)\nPriya = 9000 × 4/15 = Rs. 2400",
    "exam": "CHSL - 17 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 282,
    "question": "S does half as much work as T in 1/8 of the time taken by T. If they together complete a work in 60 days, then how may days shall S alone take to complete that work?",
    "options": [
      "80 days",
      "90 days",
      "75 days",
      "100 days"
    ],
    "correct": 2,
    "answer": "75 days",
    "solution": "Let T take t days. S does half the work in t/8 days, so S alone takes t/4 days\nTogether: 1/t + 4/t = 5/t = 1/60\nt = 300, so S takes 300/4 = 75 days",
    "exam": "CHSL - 17 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 283,
    "question": "Rama alone can do a work in 5 days working 4 hours a day. Seema alone can do the same work in 3 days working 10 hours a day. How many hours do they need to work together in a day to complete the same work in 6 days?",
    "options": [
      "1 hour",
      "3 hours",
      "5 hours",
      "2 hours"
    ],
    "correct": 3,
    "answer": "2 hours",
    "solution": "Rama needs 20 hours, Seema needs 30 hours\nTogether per hour: 1/20 + 1/30 = 1/12, so 12 hours in all\nPer day over 6 days = 12/6 = 2 hours",
    "exam": "CHSL - 17 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 284,
    "question": "A certain number of persons can complete a work in 90 days. If there be 10 persons less, it would have taken 10 days more for the work to be completed. Find the total number of persons in the beginning.",
    "options": [
      "90",
      "110",
      "85",
      "100"
    ],
    "correct": 3,
    "answer": "100",
    "solution": "n × 90 = (n − 10) × 100\n90n = 100n − 1000\nn = 100",
    "exam": "CHSL - 20 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 285,
    "question": "A alone can make a table in 30 days while B alone can make it in 15 days. B started the work alone and worked for 8 days. In how many days A alone can finish the remaining work?",
    "options": [
      "14 days",
      "10 days",
      "12 days",
      "15 days"
    ],
    "correct": 0,
    "answer": "14 days",
    "solution": "B's work in 8 days = 8/15\nRemaining = 7/15\nA's time = 30 × 7/15 = 14 days",
    "exam": "CHSL - 20 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 286,
    "question": "A and B together can complete a work in 20 days. B and C together can complete the same work in 15 days. If A, B and C all work together, then the same work gets completed in 10 days. How many days will A and C together take to complete the same work?",
    "options": [
      "8 days",
      "10 days",
      "15 days",
      "12 days"
    ],
    "correct": 3,
    "answer": "12 days",
    "solution": "A = 1/10 − 1/15 = 1/30 per day\nC = 1/10 − 1/20 = 1/20 per day\nA + C = 1/30 + 1/20 = 1/12, so 12 days",
    "exam": "CHSL - 20 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 287,
    "question": "A alone can complete a work in 20 days with full efficiency. If the efficiency of A decreases by 20 percent, then A alone can do the same work in how many days?",
    "options": [
      "30",
      "20",
      "25",
      "36"
    ],
    "correct": 2,
    "answer": "25",
    "solution": "Time is inversely proportional to efficiency\nNew efficiency = 80% of original\nTime = 20 ÷ 0.8 = 25 days",
    "exam": "CHSL - 20 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 288,
    "question": "A can complete 3/8 part of a work in 36 days. B can complete 1/2 part of the same work in 27 days. Which of the following statement(s) is/are correct?\nI. A is less efficient than B.\nII. A and B working together can complete 11/15 part of the same work in 36 days.",
    "options": [
      "Neither I nor II",
      "Only I",
      "Only II",
      "Both I and II"
    ],
    "correct": 1,
    "answer": "Only I",
    "solution": "A alone: 36 ÷ 3/8 = 96 days; B alone: 27 × 2 = 54 days\nA takes longer, so I is correct\nIn 36 days together: 36/96 + 36/54 = 3/8 + 2/3 = 25/24, not 11/15\nSo only I is correct",
    "exam": "CHSL - 21 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 289,
    "question": "A and B together can complete a work in 20 days. A is 20 percent more efficient than B. B alone can complete the same work in how many days?",
    "options": [
      "66 days",
      "33 days",
      "44 days",
      "55 days"
    ],
    "correct": 2,
    "answer": "44 days",
    "solution": "Efficiency A : B = 6 : 5\nWork = (6 + 5) × 20 = 220 units\nB alone = 220 ÷ 5 = 44 days",
    "exam": "CHSL - 21 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 290,
    "question": "A alone can complete the project in 10 days; B alone can complete it in 20 days while C alone can complete it in 30 days. They together earn Rs.1,100 for the project. By how much do the total earnings of A and C exceed the earnings of B?",
    "options": [
      "Rs.600",
      "Rs.900",
      "Rs.700",
      "Rs.500"
    ],
    "correct": 3,
    "answer": "Rs.500",
    "solution": "Work rates A : B : C = 1/10 : 1/20 : 1/30 = 6 : 3 : 2\nA + C = 8 parts, B = 3 parts, difference = 5 parts out of 11\n5/11 × 1100 = Rs.500",
    "exam": "CHSL - 21 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 291,
    "question": "To complete a wall, X takes 50 percent more time than Y. If together they complete the wall in 15 days, then how much time will X alone take to complete it?",
    "options": [
      "36.5 days",
      "42.5 days",
      "37.5 days",
      "40 days"
    ],
    "correct": 2,
    "answer": "37.5 days",
    "solution": "Let Y take y days, X takes 1.5y\n1/y + 1/(1.5y) = 1/15, so (5/3)/y = 1/15\ny = 25, X = 37.5 days",
    "exam": "CHSL - 21 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 292,
    "question": "4 men and 8 women complete a job in 10 days, and 5 men and 24 women complete the same work in 4 days. In how many days will 1 man and 1 woman complete the same work?",
    "options": [
      "63 1/3 days",
      "69 7/9 days",
      "67 1/3 days",
      "62 2/9 days"
    ],
    "correct": 3,
    "answer": "62 2/9 days",
    "solution": "10(4M + 8W) = 4(5M + 24W)\n40M + 80W = 20M + 96W, so M = 0.8W\nWork = 10(3.2W + 8W) = 112W\n1 man + 1 woman = 1.8W per day\nDays = 112/1.8 = 62 2/9",
    "exam": "CHSL - 7 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 293,
    "question": "A and B can finish a work in 6 days and 4 days, respectively. A alone worked on it for 2 days. Thereafter, B joined him. How much total time was taken by them to finish the work?",
    "options": [
      "3 3/5 days",
      "1 3/5 days",
      "3 1/5 days",
      "4 1/5 days"
    ],
    "correct": 0,
    "answer": "3 3/5 days",
    "solution": "A does 2/6 = 1/3 in 2 days\nTogether rate = 1/6 + 1/4 = 5/12\nRemaining 2/3 takes (2/3)/(5/12) = 8/5 days\nTotal = 2 + 1 3/5 = 3 3/5 days",
    "exam": "CHSL - 7 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 294,
    "question": "If Sita and Gita can do a job together in 4 days and Sita alone can do the job in 6 days, in how many days can Gita do the job alone?",
    "options": [
      "8",
      "10",
      "12",
      "14"
    ],
    "correct": 2,
    "answer": "12",
    "solution": "Gita's rate = 1/4 − 1/6 = 1/12\nGita alone takes 12 days",
    "exam": "CHSL - 7 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 295,
    "question": "A and B together can complete a piece of work in 15 days and B alone can complete it in 21 days. In how many days can A complete it alone?",
    "options": [
      "41 1/2 days",
      "52 1/2 days",
      "31 1/2 days",
      "57 1/2 days"
    ],
    "correct": 1,
    "answer": "52 1/2 days",
    "solution": "A's one-day work = 1/15 − 1/21 = (7 − 5)/105 = 2/105\nA alone takes 105/2 = 52 1/2 days",
    "exam": "CHSL - 8 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 296,
    "question": "In a camp of 70 boys, there are food provisions for 36 days. If 50 more boys join the camp, then how many days will the provisions last?",
    "options": [
      "25 days",
      "24 days",
      "21 days",
      "18 days"
    ],
    "correct": 2,
    "answer": "21 days",
    "solution": "Total food = 70 × 36 = 2520 boy-days\nNew strength = 120 boys\nDays = 2520 ÷ 120 = 21",
    "exam": "CHSL - 8 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 297,
    "question": "In an army camp, there is food provision for 500 cadets for 25 days. If 125 more persons join the army camp on the first day itself, then for how many days will the provision last?",
    "options": [
      "20",
      "15",
      "10",
      "25"
    ],
    "correct": 0,
    "answer": "20",
    "solution": "Total food = 500 × 25 = 12500 person-days\nNew strength = 625\nDays = 12500 ÷ 625 = 20",
    "exam": "CHSL - 8 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 298,
    "question": "A is twice a good worker as B and together they finish the work in 20 days. In how many days can A alone do it?",
    "options": [
      "25 days",
      "36 days",
      "20 days",
      "30 days"
    ],
    "correct": 3,
    "answer": "30 days",
    "solution": "Efficiency A : B = 2 : 1, total 3 units/day\nWork = 3 × 20 = 60 units\nA alone = 60 ÷ 2 = 30 days",
    "exam": "CHSL - 8 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 299,
    "question": "X can do a piece of work in 14 days, Y can complete the same work in 28 days and Z can do it in 42 days. In how many days can X, Y and Z together complete the work?",
    "options": [
      "7 9/11",
      "7 7/11",
      "7 5/11",
      "7 3/11"
    ],
    "correct": 1,
    "answer": "7 7/11",
    "solution": "One-day work = 1/14 + 1/28 + 1/42 = (6 + 3 + 2)/84 = 11/84\nDays = 84/11 = 7 7/11",
    "exam": "CHSL - 9 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 300,
    "question": "Three people A, B and C worked together and finished a work in 9 days. If A alone can finish the same work in 18 days, B alone in 30 days, then the number of days C alone will take is:",
    "options": [
      "36 days",
      "45 days",
      "40 days",
      "54 days"
    ],
    "correct": 1,
    "answer": "45 days",
    "solution": "C's one-day work = 1/9 − 1/18 − 1/30.\n= (10 − 5 − 3)/90 = 2/90 = 1/45.\nC alone takes 45 days.",
    "exam": "CHSL - 9 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 301,
    "question": "Tina alone can do a piece of work in 12 days and Meena alone can do the same work in 15 days. If Tina and Meena undertook to do this work for Rs.18,000, then how much amount will Meena get, if they work together?",
    "options": [
      "Rs.10,000",
      "Rs.6,000",
      "Rs.12,000",
      "Rs.8,000"
    ],
    "correct": 3,
    "answer": "Rs.8,000",
    "solution": "Wages split in the ratio of work rates: 1/12 : 1/15 = 5 : 4.\nMeena gets 4/9 × 18000 = Rs.8,000.",
    "exam": "CHSL - 9 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 302,
    "question": "P and Q together can complete a work in 20 days. If Q alone can complete the work in 25 days, then in how many days P alone can complete the same work?",
    "options": [
      "25 days",
      "100 days",
      "20 days",
      "50 days"
    ],
    "correct": 1,
    "answer": "100 days",
    "solution": "P's one-day work = 1/20 − 1/25 = (5 − 4)/100 = 1/100.\nP alone takes 100 days.",
    "exam": "CHSL - 9 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 303,
    "question": "X alone can complete a work in 18 days and Y alone can do the same work in half time of the time taken by X. Working together what part of the same work they can complete in a day?",
    "options": [
      "1/3",
      "1/5",
      "1/4",
      "1/6"
    ],
    "correct": 3,
    "answer": "1/6",
    "solution": "Y takes 9 days.\nOne day together = 1/18 + 1/9 = 3/18 = 1/6.",
    "exam": "CHSL - 9 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 304,
    "question": "Mohit and Rohit undertook a work for Rs. 4400. Mohit alone can do that work in 10 days and Rohit alone can do the same work in 15 days. If they work together, then what will be the difference in the amount they receive?",
    "options": [
      "Rs. 800",
      "Rs. 1050",
      "Rs. 900",
      "Rs. 880"
    ],
    "correct": 3,
    "answer": "Rs. 880",
    "solution": "Wages are shared in the ratio of efficiency = 1/10 : 1/15 = 3 : 2\nMohit gets 4400 × 3/5 = 2640, Rohit gets 1760\nDifference = 2640 − 1760 = Rs. 880",
    "exam": "CHSL - 9 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 305,
    "question": "A can do a piece of work in 16 days. B can do the same work in 24 days. A started the work alone. After how many days should B join him, so that the work is finished in 10 days?",
    "options": [
      "6 days",
      "2 days",
      "5 days",
      "1 day"
    ],
    "correct": 3,
    "answer": "1 day",
    "solution": "A works all 10 days: 10/16 = 5/8 of the work\nB must do 3/8, which takes 3/8 × 24 = 9 days\nB joins after 10 − 9 = 1 day",
    "exam": "MTS - 10 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 306,
    "question": "A alone can do a piece of work in 30 days. He worked at it for 5 days and then B alone finished the remaining work in 10 days. In how many days B alone can finish the entire work?",
    "options": [
      "12 days",
      "15 days",
      "10 days",
      "18 days"
    ],
    "correct": 0,
    "answer": "12 days",
    "solution": "A's 5 days = 5/30 = 1/6 of the work\nB does 5/6 in 10 days\nB alone = 10 × 6/5 = 12 days",
    "exam": "MTS - 10 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 307,
    "question": "9 boys and 12 men can complete a work in 24 days. Each boy takes thrice the time taken by a man to complete the work. In how many days will 15 men complete the same work?",
    "options": [
      "26 days",
      "30 days",
      "24 days",
      "22 days"
    ],
    "correct": 2,
    "answer": "24 days",
    "solution": "1 boy does 1/3 of a man's work, so 9 boys = 3 men\n9 boys + 12 men = 15 men\n15 men take the same 24 days",
    "exam": "MTS - 10 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 308,
    "question": "12 workers can earn Rs. 2400 in 10 days. Find the earnings of 6 workers in 6 days.",
    "options": [
      "Rs. 630",
      "Rs. 720",
      "Rs. 510",
      "Rs. 840"
    ],
    "correct": 1,
    "answer": "Rs. 720",
    "solution": "Earning per worker per day = 2400 ÷ (12 × 10) = Rs. 20\n6 workers for 6 days = 36 × 20 = Rs. 720",
    "exam": "MTS - 10 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 309,
    "question": "A, B and C are assigned to complete a work. If the ratio of time taken by A, B and C is 4:3:6. Find the ratio of their efficiency.",
    "options": [
      "3:4:2",
      "4:3:6",
      "3:4:6",
      "4:6:8"
    ],
    "correct": 0,
    "answer": "3:4:2",
    "solution": "Efficiency is inversely proportional to time.\nRatio = 1/4 : 1/3 : 1/6\nMultiply by 12: 3 : 4 : 2",
    "exam": "MTS - 10 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 310,
    "question": "Ramesh is 60 percent less efficient than Rahul. If Rahul can make a computer in 12 days, then Ramesh can make the same computer in how many days?",
    "options": [
      "30 days",
      "40 days",
      "50 days",
      "60 days"
    ],
    "correct": 0,
    "answer": "30 days",
    "solution": "Ramesh's efficiency = 40% of Rahul's\nTime is inversely proportional to efficiency\nRamesh's time = 12 ÷ 0.4 = 30 days",
    "exam": "MTS - 10 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 311,
    "question": "Seema alone can do a piece of work in 8 days and her sister Reema alone can do the same work in 24 days. If they worked together, then in how many days they will complete the work?",
    "options": [
      "8 days",
      "6 days",
      "10 days",
      "4 days"
    ],
    "correct": 1,
    "answer": "6 days",
    "solution": "One day's work = 1/8 + 1/24 = 4/24 = 1/6\nTogether they take 6 days",
    "exam": "MTS - 11 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 312,
    "question": "A and B together finish a work in 6 days. If A alone can finish the work in 10 days, then in how many days B alone can complete the work?",
    "options": [
      "15 days",
      "10 days",
      "12 days",
      "14 days"
    ],
    "correct": 0,
    "answer": "15 days",
    "solution": "B's one day work = 1/6 − 1/10 = 2/30 = 1/15\nB alone takes 15 days",
    "exam": "MTS - 11 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 313,
    "question": "A man alone can do a piece of work in 16 days, but with the help of his friend, he can do it in 8 days. In what time can his friend do it alone?",
    "options": [
      "12 days",
      "14 days",
      "16 days",
      "10 days"
    ],
    "correct": 2,
    "answer": "16 days",
    "solution": "Friend's one day work = 1/8 − 1/16 = 1/16\nFriend alone takes 16 days",
    "exam": "MTS - 11 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 314,
    "question": "Rimmi and Simmi can together finish a work in 40 days. They worked together for 30 days and then Simmi left. After another 30 days, Rimmi finished the remaining work alone. In how many days Rimmi alone can finish the work?",
    "options": [
      "120 days",
      "30 days",
      "80 days",
      "40 days"
    ],
    "correct": 0,
    "answer": "120 days",
    "solution": "In 30 days together they finish 30/40 = 3/4\nRimmi does the remaining 1/4 in 30 days\nRimmi alone = 30 × 4 = 120 days",
    "exam": "MTS - 11 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 315,
    "question": "X and Y together can do a piece of work in 45 days. If Y alone can complete it in 180 days, then in how many days X alone can complete the work?",
    "options": [
      "90 days",
      "40 days",
      "60 days",
      "80 days"
    ],
    "correct": 2,
    "answer": "60 days",
    "solution": "X's one day work = 1/45 − 1/180 = 3/180 = 1/60\nX alone takes 60 days",
    "exam": "MTS - 11 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 316,
    "question": "P and Q can do a piece of work in 24 days, while R and S can do the same work in 8 days. In how many days P, Q, R and S do it together?",
    "options": [
      "10 days",
      "6 days",
      "7 days",
      "5 days"
    ],
    "correct": 1,
    "answer": "6 days",
    "solution": "One day work = 1/24 + 1/8 = 4/24 = 1/6\nTogether they take 6 days",
    "exam": "MTS - 11 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 317,
    "question": "Mohan can complete a piece of work in 24 days. He worked for 6 days and left the work. Thereafter, Sohan finished the remaining work in 21 days. In how many days, can Mohan and Sohan together complete it?",
    "options": [
      "12 12/13 days",
      "12 9/13 days",
      "12 11/13 days",
      "12 10/13 days"
    ],
    "correct": 0,
    "answer": "12 12/13 days",
    "solution": "Mohan does 6/24 = 1/4 in 6 days\nSohan does 3/4 in 21 days, so alone 28 days\nTogether = 24 × 28 / 52 = 168/13 = 12 12/13 days",
    "exam": "MTS - 11 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 318,
    "question": "In a fort, 160 men had food for 94 days. After 10 days, 20 men left the fort. How long (in days) would the food last at the same rate?",
    "options": [
      "84",
      "90",
      "96",
      "100"
    ],
    "correct": 2,
    "answer": "96",
    "solution": "After 10 days food left for 160 men for 84 days\nNow 140 men: 160 × 84 = 140 × x\nx = 96 days",
    "exam": "MTS - 11 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 319,
    "question": "A and B working separately can do a piece of work in 16 days and 28 days, respectively. If they work on alternate days beginning with B, in how many days will the work be completed?",
    "options": [
      "18 1/2",
      "20 1/2",
      "21 1/2",
      "19 1/2"
    ],
    "correct": 1,
    "answer": "20 1/2",
    "solution": "Take total work = 112 units: A does 7/day, B does 4/day\nEach 2-day cycle = 11 units; 10 cycles (20 days) = 110 units\nDay 21 is B's: 2 units left at 4/day = 1/2 day\nTotal = 20 1/2 days",
    "exam": "MTS - 11 Sep 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 320,
    "question": "A, B and C can complete a work in 10, 15 and 25 days, respectively. The time taken by A, B and C together to do the work is:",
    "options": [
      "3 16/31 days",
      "4 26/31 days",
      "3 11/31 days",
      "4 27/31 days"
    ],
    "correct": 1,
    "answer": "4 26/31 days",
    "solution": "One day work = 1/10 + 1/15 + 1/25 = (15 + 10 + 6)/150 = 31/150\nTime = 150/31 = 4 26/31 days",
    "exam": "MTS - 11 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 321,
    "question": "Dev and Goyal together can do a piece of work in 14 days and Dev alone can do it in 27 days. In how many days can Goyal alone do it?",
    "options": [
      "21 1/13",
      "30 1/13",
      "29 1/13",
      "32 1/13"
    ],
    "correct": 2,
    "answer": "29 1/13",
    "solution": "Goyal's daily work = 1/14 − 1/27 = (27 − 14)/378 = 13/378\nDays = 378/13 = 29 1/13",
    "exam": "MTS - 11 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 322,
    "question": "A, B and C can complete a piece of work in 12 days, 24 days and 36 days, respectively. A starts working alone on the first day and then A is assisted by B on the second day and C on the third day, respectively. This pattern is repeated till the work gets completed. In how many days does the work will be over?",
    "options": [
      "9",
      "10",
      "9 1/2",
      "8 1/2"
    ],
    "correct": 2,
    "answer": "9 1/2",
    "solution": "Total work = 72 units; A = 6, B = 3, C = 2 per day\nDay 1: 6, day 2: 9, day 3: 8, so 23 units per 3 days\nAfter 9 days: 69 units; 3 left\nDay 10 is A alone at 6/day, so half a day: 9 1/2 days",
    "exam": "MTS - 11 Sep 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 323,
    "question": "Tina can do a work in 15 days and Manya can do the same work in 18 days. If they worked for 6 days, then what is the fraction of work is left?",
    "options": [
      "4/15",
      "8/15",
      "11/15",
      "11/30"
    ],
    "correct": 0,
    "answer": "4/15",
    "solution": "One day's work = 1/15 + 1/18 = 11/90\n6 days = 66/90 = 11/15\nWork left = 1 − 11/15 = 4/15",
    "exam": "MTS - 12 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 324,
    "question": "Some carpenters promised to complete a work in 20 days. When the work was started, 8 of them were absent and remaining completed the work in 40 days. What was the original number of carpenters?",
    "options": [
      "18",
      "12",
      "10",
      "16"
    ],
    "correct": 3,
    "answer": "16",
    "solution": "Let the number be n\nn × 20 = (n − 8) × 40\n20n = 320, so n = 16",
    "exam": "MTS - 12 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 325,
    "question": "There are 1200 men in a group. They have food for 80 days. After 5 days, 400 men left the group. Remaining food will last for how many days?",
    "options": [
      "125 days",
      "110.5 days",
      "140.8 days",
      "112.5 days"
    ],
    "correct": 3,
    "answer": "112.5 days",
    "solution": "After 5 days, food left = 1200 men × 75 days\nMen remaining = 800\nDays = 1200 × 75 ÷ 800 = 112.5 days",
    "exam": "MTS - 12 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 326,
    "question": "X boys can do a work in 80 days. In how much time, 2X boys will do half of the same work?",
    "options": [
      "16 days",
      "30 days",
      "12 days",
      "20 days"
    ],
    "correct": 3,
    "answer": "20 days",
    "solution": "2X boys finish the whole work in 80 ÷ 2 = 40 days\nHalf the work takes 40 ÷ 2 = 20 days",
    "exam": "MTS - 12 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 327,
    "question": "X can do a piece of work alone in 15 days while Y alone can do it in 10 days. They worked together for 3 days and remaining work is finished by Z in 1 day. If they get paid Rs 4000 for the entire work, then what is the share of Z?",
    "options": [
      "Rs.2000",
      "Rs.1000",
      "Rs.1200",
      "Rs.800"
    ],
    "correct": 0,
    "answer": "Rs.2000",
    "solution": "X + Y per day = 1/15 + 1/10 = 1/6\nIn 3 days they do 1/2; Z does the other 1/2\nZ's share = 1/2 × 4000 = Rs.2000",
    "exam": "MTS - 12 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 328,
    "question": "A is twice as efficient as B at completing a task, and together they can finish the task in 20 days. How many days would A alone take to complete the task?",
    "options": [
      "34 days",
      "30 days",
      "28days",
      "32 days"
    ],
    "correct": 1,
    "answer": "30 days",
    "solution": "Let A = 2 units/day, B = 1 unit/day\nTotal work = 3 × 20 = 60 units\nA alone = 60 ÷ 2 = 30 days",
    "exam": "MTS - 12 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 329,
    "question": "100 workers working 8 hours a day can dig a canal 2000 metres long in 25 days. Find the number of workers required to dig a similar canal of 2800 metres long in 32 days working 5 hours a day.",
    "options": [
      "170",
      "180",
      "175",
      "165"
    ],
    "correct": 2,
    "answer": "175",
    "solution": "Use M1 × H1 × D1/W1 = M2 × H2 × D2/W2\n100 × 8 × 25/2000 = M × 5 × 32/2800\nM = 100 × 8 × 25 × 2800/(2000 × 160) = 175",
    "exam": "MTS - 12 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 330,
    "question": "A and B can do a piece of work in 18 and 36 days, respectively. They start working together but A leaves after 3 days. How much time will B take to complete the remaining work?",
    "options": [
      "22 days",
      "24 days",
      "30 days",
      "27 days"
    ],
    "correct": 3,
    "answer": "27 days",
    "solution": "Together per day = 1/18 + 1/36 = 1/12\nIn 3 days: 1/4 done, 3/4 left\nB alone: 3/4 × 36 = 27 days",
    "exam": "MTS - 12 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 331,
    "question": "Working 6 hours a day, 15 persons can complete a certain work in 26 days. In how many days would 13 persons complete the same work, working 10 hours a day?",
    "options": [
      "17",
      "15",
      "20",
      "18"
    ],
    "correct": 3,
    "answer": "18",
    "solution": "Total work = 15 × 6 × 26 = 2340 person-hours\nDays = 2340 ÷ (13 × 10) = 18",
    "exam": "MTS - 12 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 332,
    "question": "A and B can do a piece of work in 10 days. B and C can do the same work in 15 days. If A is twice as good a workman as C, find in what time B alone can do the work (in days).",
    "options": [
      "10",
      "25",
      "20",
      "30"
    ],
    "correct": 3,
    "answer": "30",
    "solution": "A + B = 1/10 and B + C = 1/15.\nSubtracting: A − C = 1/30. Since A = 2C, C = 1/30.\nB = 1/15 − 1/30 = 1/30, so B alone takes 30 days.",
    "exam": "MTS - 12 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 333,
    "question": "A certain number of men complete a piece of work in 60 days. If there were 8 more men called, then the work can be finished in 10 days less than usual. The number of men originally was:",
    "options": [
      "40",
      "30",
      "60",
      "50"
    ],
    "correct": 0,
    "answer": "40",
    "solution": "M × 60 = (M + 8) × 50.\n60M − 50M = 400, so M = 40.",
    "exam": "MTS - 12 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 334,
    "question": "Rohit and Mohit can do a piece of work in 4 days, while Ram and Shyam can do the same work in 12 days. In how many days will Rohit, Mohit, Ram and Shyam do it together?",
    "options": [
      "5 days",
      "3 days",
      "4 days",
      "2 days"
    ],
    "correct": 1,
    "answer": "3 days",
    "solution": "One day's work together = 1/4 + 1/12 = 4/12 = 1/3.\nSo all four finish in 3 days.",
    "exam": "MTS - 13 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 335,
    "question": "A work was finished by L, P and Q together. L and P together finished 50 percent part of the work and P and Q together finished 60 percent part of the work. Who among the three is most efficient?",
    "options": [
      "All are equally efficient",
      "L",
      "Q",
      "P"
    ],
    "correct": 2,
    "answer": "Q",
    "solution": "L + P = 50%, so Q did 50%.\nP + Q = 60%, so L did 40% and P did 10%.\nQ did the most work, so Q is most efficient.",
    "exam": "MTS - 13 Jun 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 336,
    "question": "Mohit and Rohit undertook a work for Rs. 2200. Mohit alone can do that work in 10 days and Rohit alone can do the same work in 12 days. If they work together, then what will be the difference in the amount they receive?",
    "options": [
      "Rs. 500",
      "Rs. 200",
      "Rs. 600",
      "Rs. 400"
    ],
    "correct": 1,
    "answer": "Rs. 200",
    "solution": "Wages are shared in the ratio of efficiency = 1/10 : 1/12 = 6 : 5.\nMohit gets 1200 and Rohit gets 1000.\nDifference = Rs. 200.",
    "exam": "MTS - 13 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 337,
    "question": "U, V and W together can complete a work in 10 days. If U can work thrice as faster than V and V can work twice as faster than W, then in how many days W alone can complete the same work?",
    "options": [
      "100 days",
      "90 days",
      "63 days",
      "45 days"
    ],
    "correct": 1,
    "answer": "90 days",
    "solution": "Let W's efficiency = 1, then V = 2 and U = 6.\nTotal work = (6 + 2 + 1) × 10 = 90 units.\nW alone takes 90 days.",
    "exam": "MTS - 13 Jun 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 338,
    "question": "Some girls can do a work in 10 days. In how much time twice of such girls will complete four times of the same work?",
    "options": [
      "25 days",
      "30 days",
      "10 days",
      "20 days"
    ],
    "correct": 3,
    "answer": "20 days",
    "solution": "Twice the girls do the original work in 10 ÷ 2 = 5 days.\nFour times the work takes 4 × 5 = 20 days.",
    "exam": "MTS - 13 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 339,
    "question": "Shivam is 20 percent less efficient than Vivek. If Vivek can make a helmet in 12 days, then in how many days can Shivam make the same helmet?",
    "options": [
      "12 days",
      "18 days",
      "15 days",
      "14 days"
    ],
    "correct": 2,
    "answer": "15 days",
    "solution": "Shivam's efficiency = 0.8 × Vivek's.\nTime is inversely proportional: 12 ÷ 0.8 = 15 days.",
    "exam": "MTS - 13 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 340,
    "question": "A and B can do a piece of work in 5 days, while C and D can do the same work in 20 days. In how many days will A, B, C and D do it together?",
    "options": [
      "3",
      "4",
      "5",
      "6"
    ],
    "correct": 1,
    "answer": "4",
    "solution": "Together per day = 1/5 + 1/20 = 5/20 = 1/4.\nSo 4 days.",
    "exam": "MTS - 13 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 341,
    "question": "A and B can complete a task in 6 and 8 days, respectively. They work on alternate days, with A starting the task on the first day. How many days will it take them to complete the task?",
    "options": [
      "6",
      "6 3/4",
      "6 1/2",
      "6 1/4"
    ],
    "correct": 1,
    "answer": "6 3/4",
    "solution": "Work in 2 days = 1/6 + 1/8 = 7/24.\nAfter 6 days: 21/24 done, 3/24 = 1/8 left.\nDay 7 is A's: (1/8) ÷ (1/6) = 3/4 day.\nTotal = 6 3/4 days.",
    "exam": "MTS - 13 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 342,
    "question": "A can complete a piece of work in 40 days and B can complete the same work in 60 days. They work together for 8 days. How much work is left?",
    "options": [
      "2/5",
      "1/5",
      "2/3",
      "1/3"
    ],
    "correct": 2,
    "answer": "2/3",
    "solution": "Together per day = 1/40 + 1/60 = 1/24.\nIn 8 days: 8/24 = 1/3 done.\nWork left = 2/3.",
    "exam": "MTS - 13 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 343,
    "question": "A and B can do a piece of work in 5 days. B and C can do the same work in 8 days, while C and A can do it in 16 days. Find the time (in days) in which A, B and C can finish the work, working together.",
    "options": [
      "5 4/31",
      "4 5/31",
      "5 5/17",
      "5 5/31"
    ],
    "correct": 3,
    "answer": "5 5/31",
    "solution": "2(A + B + C) = 1/5 + 1/8 + 1/16 = 31/80.\nA + B + C = 31/160 per day.\nTime = 160/31 = 5 5/31 days.",
    "exam": "MTS - 13 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 344,
    "question": "A can complete a task in 10 days. He worked for 4 days and then stopped. B completed the remaining work in 9 days. In how many days can A and B together complete the task?",
    "options": [
      "6 days",
      "5 days",
      "4 days",
      "7 days"
    ],
    "correct": 0,
    "answer": "6 days",
    "solution": "A does 4/10 in 4 days, leaving 6/10.\nB does 6/10 in 9 days → B alone takes 15 days.\nTogether: 1/10 + 1/15 = 1/6 → 6 days",
    "exam": "MTS - 13 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 345,
    "question": "P can complete 1/5 of a work in 12 days and Q can complete 1/6 of a work in 8 days. In how many days can both P and Q together complete the work?",
    "options": [
      "26 2/3",
      "24 2/3",
      "25 4/5",
      "22 4/5"
    ],
    "correct": 0,
    "answer": "26 2/3",
    "solution": "P alone: 12 × 5 = 60 days; Q alone: 8 × 6 = 48 days\nTogether = 60 × 48 ÷ (60 + 48) = 2880 ÷ 108 = 26 2/3 days",
    "exam": "MTS - 13 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 346,
    "question": "If 10 men can do a work in 10 days, then in how much time will 2 men do the same work?",
    "options": [
      "75 days",
      "60 days",
      "25 days",
      "50 days"
    ],
    "correct": 3,
    "answer": "50 days",
    "solution": "Total work = 10 × 10 = 100 man-days\nTime for 2 men = 100 ÷ 2 = 50 days",
    "exam": "MTS - 14 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 347,
    "question": "Rashi can finish a work alone in 10 hours, Gopi alone in 8 hours and Manju alone in 12 hours. How long will they take if they worked together?",
    "options": [
      "3 11/37 hours",
      "4 7/37 hours",
      "4 3/37 hours",
      "3 9/37 hours"
    ],
    "correct": 3,
    "answer": "3 9/37 hours",
    "solution": "Work per hour = 1/10 + 1/8 + 1/12 = (12 + 15 + 10)/120 = 37/120\nTime = 120/37 = 3 9/37 hours",
    "exam": "MTS - 14 Jun 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 348,
    "question": "Rahul can complete his work in 7 days and Raj can complete the work in 4 days. How many total days will they take to complete the work together?",
    "options": [
      "14/11 days",
      "15/11 days",
      "28/13 days",
      "28/11 days"
    ],
    "correct": 3,
    "answer": "28/11 days",
    "solution": "Together = 7 × 4 ÷ (7 + 4)\n= 28/11 days",
    "exam": "MTS - 14 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 349,
    "question": "If Ashish can complete 2/3rd the work in 22 days. In how many days will he complete the whole work?",
    "options": [
      "15 days",
      "30 days",
      "22 days",
      "33 days"
    ],
    "correct": 3,
    "answer": "33 days",
    "solution": "2/3 of work = 22 days\nWhole work = 22 × 3/2 = 33 days",
    "exam": "MTS - 14 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 350,
    "question": "P is thrice as good as workman as Q and therefore is able to finish a work in 40 days less than Q. In how many days can they together complete the same work?",
    "options": [
      "20 days",
      "15 days",
      "22.5 days",
      "18 days"
    ],
    "correct": 1,
    "answer": "15 days",
    "solution": "Let P take x days, Q takes 3x days. 3x − x = 40 → x = 20\nP = 20 days, Q = 60 days\nTogether = 20 × 60 ÷ 80 = 15 days",
    "exam": "MTS - 14 Jun 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 351,
    "question": "Avi alone can do a piece of work in 60 days while Prakash alone can do it in 80 days. In how many days will they finish it together?",
    "options": [
      "250/6 days",
      "270/6 days",
      "240/7 days",
      "140/6 days"
    ],
    "correct": 2,
    "answer": "240/7 days",
    "solution": "Together = 60 × 80 ÷ (60 + 80)\n= 4800 ÷ 140 = 240/7 days",
    "exam": "MTS - 14 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 352,
    "question": "A and B can do a piece of work in 30 days and 40 days, respectively. They began the work together but after a certain time, A leaves off and B completed the remaining work in 25 days. After how many days did A leave?",
    "options": [
      "6 3/7",
      "5 3/7",
      "5 2/7",
      "6 1/7"
    ],
    "correct": 0,
    "answer": "6 3/7",
    "solution": "B alone in 25 days does 25/40 = 5/8 of the work.\nWork done together = 3/8; together they do 1/30 + 1/40 = 7/120 per day.\nDays together = 3/8 × 120/7 = 45/7 = 6 3/7",
    "exam": "MTS - 14 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 353,
    "question": "6 skilled workers can complete a work in 4 days. After three days 3 more skilled workers joined them. How many days will they now take to complete the remaining work?",
    "options": [
      "2/3",
      "1/2",
      "1/3",
      "3/4"
    ],
    "correct": 0,
    "answer": "2/3",
    "solution": "Total work = 6 × 4 = 24 worker-days\nDone in 3 days = 18, remaining = 6\nWith 9 workers: 6 ÷ 9 = 2/3 day",
    "exam": "MTS - 14 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 354,
    "question": "If Mohit, Nitu and Soma can complete a piece of work in 5 days, 6 days and 8 days, respectively, then in how many days will the work be completed if they work on alternate days starting with Mohit on first day, then Nitu on second day, then Soma on third day, then Mohit on fourth day and so on.",
    "options": [
      "5 7/12",
      "7 1/60",
      "4 7/15",
      "6 1/12"
    ],
    "correct": 3,
    "answer": "6 1/12",
    "solution": "Total work = LCM(5, 6, 8) = 120 units; rates 24, 20, 15 per day.\nOne 3-day cycle = 59 units; 2 cycles (6 days) = 118 units.\nRemaining 2 units by Mohit = 2/24 = 1/12 day\nTotal = 6 1/12 days",
    "exam": "MTS - 14 Sep 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 355,
    "question": "A, B and C working separately can do a piece of work in 11 days, 20 days and 55 days, respectively. If they work together, then the time taken to complete the work is:",
    "options": [
      "6 2/7 days",
      "5 1/7 days",
      "4 1/7 days",
      "1/7 days"
    ],
    "correct": 0,
    "answer": "6 2/7 days",
    "solution": "Take work = 220 units: rates 20, 11, 4 per day\nTogether = 35 units per day\nTime = 220/35 = 44/7 = 6 2/7 days",
    "exam": "MTS - 14 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 356,
    "question": "30 men can complete a work in 10 days. They started working and after six days, 10 more men joined them. In how many days will the total work be completed?",
    "options": [
      "8",
      "9",
      "6",
      "7"
    ],
    "correct": 1,
    "answer": "9",
    "solution": "Total work = 30 × 10 = 300 man-days.\nIn 6 days, 30 × 6 = 180 done; 120 left.\n40 men finish 120 in 120 ÷ 40 = 3 days.\nTotal = 6 + 3 = 9 days",
    "exam": "MTS - 14 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 357,
    "question": "Arin alone can do a piece of work in 6 days and Selvi alone can do the same in 8 days. Arin and Selvi undertook to do it for ₹7,200. With the help of Kevin, they completed the work in 3 days. How much is to be paid to Kevin?",
    "options": [
      "₹900",
      "₹700",
      "₹800",
      "₹600"
    ],
    "correct": 0,
    "answer": "₹900",
    "solution": "In 3 days Arin does 3/6 = 1/2, Selvi does 3/8.\nKevin's share = 1 − 1/2 − 3/8 = 1/8.\nKevin gets 7200 × 1/8 = ₹900",
    "exam": "MTS - 14 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 358,
    "question": "After working alone for 12 days, Reena finds that only 10 percent of the work is completed. She employs Priya who is 40 percent more efficient than Reena. How many more days will they together take to complete the remaining work?",
    "options": [
      "30 days",
      "50 days",
      "45 days",
      "40 days"
    ],
    "correct": 2,
    "answer": "45 days",
    "solution": "Reena alone needs 120 days, so her rate = 1/120.\nPriya's rate = 1.4/120.\nTogether = 2.4/120 = 1/50 per day.\nRemaining 0.9 work takes 0.9 × 50 = 45 days",
    "exam": "MTS - 15 Jun 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 359,
    "question": "P, Q and R alone can do a piece of work in 5, 6 and 4 days respectively. All three of them began the work together but Q left 1 days before completion of the work. In how many days was the work completed?",
    "options": [
      "70/37 days",
      "100/27 days",
      "3 days",
      "80/23 days"
    ],
    "correct": 0,
    "answer": "70/37 days",
    "solution": "Let the work take T days; Q works T − 1 days.\nT/5 + (T − 1)/6 + T/4 = 1.\nMultiply by 60: 12T + 10T − 10 + 15T = 60.\n37T = 70 → T = 70/37 days",
    "exam": "MTS - 15 Jun 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 360,
    "question": "A alone can do a work in 25 days and B alone can do the same work in 40 days. They worked together and were paid a total of Rs. 5200. What is the difference between their shares?",
    "options": [
      "Rs. 1000",
      "Rs. 800",
      "Rs. 1200",
      "Rs. 600"
    ],
    "correct": 2,
    "answer": "Rs. 1200",
    "solution": "Efficiency ratio A : B = 1/25 : 1/40 = 8 : 5.\nShares: 3200 and 2000.\nDifference = Rs. 1200",
    "exam": "MTS - 15 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 361,
    "question": "B and C can complete a work alone in 10 days and 30 days respectively. They began the work together but B left the work after some days and C completed the remaining work in 10 days. After how many days from the beginning B left the work?",
    "options": [
      "4 days",
      "6 days",
      "8 days",
      "5 days"
    ],
    "correct": 3,
    "answer": "5 days",
    "solution": "C alone in 10 days does 10/30 = 1/3.\nWork done together = 2/3.\nTogether rate = 1/10 + 1/30 = 4/30.\nDays = (2/3) ÷ (4/30) = 5 days",
    "exam": "MTS - 15 Jun 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 362,
    "question": "After working for 20 days, Shikha finds that only 20 percent of the work is done. She employs Tina who is 100 percent more efficient than Shikha. In how many days Tina alone can complete the whole work?",
    "options": [
      "40 days",
      "30 days",
      "50 days",
      "60 days"
    ],
    "correct": 2,
    "answer": "50 days",
    "solution": "Shikha alone needs 20 ÷ 0.2 = 100 days.\nTina is twice as efficient.\nTina alone = 100 ÷ 2 = 50 days",
    "exam": "MTS - 15 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 363,
    "question": "Mahesh and Suresh can complete a work alone in 20 days and 30 days respectively. They received Rs. 3300 for completing the work together. What is the share of Mahesh?",
    "options": [
      "Rs. 1720",
      "Rs. 2080",
      "Rs. 1800",
      "Rs. 1980"
    ],
    "correct": 3,
    "answer": "Rs. 1980",
    "solution": "Efficiency ratio = 1/20 : 1/30 = 3 : 2.\nMahesh = 3/5 × 3300 = Rs. 1980",
    "exam": "MTS - 15 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 364,
    "question": "Pinki and Rinki together can do a piece of work in 20 days. Rinki and Minki together can do it in 12 days while Pinki and Minki together can do it in 15 days. In how long can Rinki alone do it?",
    "options": [
      "20 days",
      "25 days",
      "30 days",
      "10 days"
    ],
    "correct": 2,
    "answer": "30 days",
    "solution": "2(P + R + M) = 1/20 + 1/12 + 1/15 = 12/60 = 1/5.\nP + R + M = 1/10.\nR = 1/10 − 1/15 = 1/30.\nRinki alone = 30 days",
    "exam": "MTS - 15 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 365,
    "question": "12 men can complete a work in 6 days working 4 hours per days. If 4 men work 8 hours per day, then in how many days the same work will be completed?",
    "options": [
      "8 days",
      "6 days",
      "9 days",
      "10 days"
    ],
    "correct": 2,
    "answer": "9 days",
    "solution": "Work = 12 × 6 × 4 = 288 man-hours.\nPer day = 4 × 8 = 32 man-hours.\nDays = 288 ÷ 32 = 9",
    "exam": "MTS - 15 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 366,
    "question": "A can do a work alone in 60 days and B can do the same work alone in 33.33% less time taken by A. Find the time taken by B to complete the work alone.",
    "options": [
      "30 days",
      "17 days",
      "22 days",
      "40 days"
    ],
    "correct": 3,
    "answer": "40 days",
    "solution": "33.33% = 1/3.\nB's time = 60 − 60/3 = 40 days",
    "exam": "MTS - 15 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 367,
    "question": "25 employees can finish work in 20 days. After how many days should 10 employees leave the job so that the work is finished in 30 days?",
    "options": [
      "7 days",
      "6 days",
      "3 days",
      "5 days"
    ],
    "correct": 3,
    "answer": "5 days",
    "solution": "Total work = 25 × 20 = 500 man-days\nLet 10 leave after x days: 25x + 15(30 − x) = 500\n10x + 450 = 500 → x = 5 days",
    "exam": "MTS - 15 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 368,
    "question": "A alone can paint a house in 35 days and B alone can do it in 70 days. Along with C, they did the job in 10 days only. In how many days C alone can do the job?",
    "options": [
      "40 days",
      "70/3 days",
      "70/4 days",
      "20 days"
    ],
    "correct": 2,
    "answer": "70/4 days",
    "solution": "C's one-day work = 1/10 − 1/35 − 1/70\n= (7 − 2 − 1)/70 = 4/70\nC alone takes 70/4 days",
    "exam": "MTS - 15 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 369,
    "question": "A can do a work in 48 days. What part of the total work can be done by A in 18 days?",
    "options": [
      "5/6",
      "3/5",
      "3/8",
      "4/9"
    ],
    "correct": 2,
    "answer": "3/8",
    "solution": "Work in one day = 1/48\nIn 18 days = 18/48 = 3/8",
    "exam": "MTS - 16 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 370,
    "question": "A can construct a divider alone in 60 days, while B alone can construct it in 80 days. If they construct it together and get Rs. 7000, then what is B's share?",
    "options": [
      "Rs. 2880",
      "Rs. 3000",
      "Rs. 3500",
      "Rs. 3200"
    ],
    "correct": 1,
    "answer": "Rs. 3000",
    "solution": "Wages are shared in ratio of work rates = 1/60 : 1/80 = 4 : 3\nB's share = 3/7 × 7000 = Rs. 3000",
    "exam": "MTS - 16 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 371,
    "question": "Sachin is 12.5 percent less efficient than Rohit. If Sachin alone can finish a work in 24 days, then in how many days will Rohit alone finish the same work?",
    "options": [
      "16 days",
      "21 days",
      "18 days",
      "20 days"
    ],
    "correct": 1,
    "answer": "21 days",
    "solution": "Sachin's efficiency = 87.5% = 7/8 of Rohit's\nTime is inversely proportional to efficiency\nRohit's time = 24 × 7/8 = 21 days",
    "exam": "MTS - 16 Jun 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 372,
    "question": "Z1 and Z2 together complete a work in 15 days. Z2 alone can complete the same work in 30 days. They took Rs. 2000 to complete the work together. What will be the share of Z1?",
    "options": [
      "Rs. 1500",
      "Rs. 2000",
      "Rs. 1000",
      "Rs. 500"
    ],
    "correct": 2,
    "answer": "Rs. 1000",
    "solution": "Z1's rate = 1/15 − 1/30 = 1/30\nZ1 and Z2 work at equal rates\nZ1's share = 2000 ÷ 2 = Rs. 1000",
    "exam": "MTS - 16 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 373,
    "question": "14 workers working 16 hours per day can demolish a building in 81 days. In how many days 18 workers working 24 hours per day can demolish the same building?",
    "options": [
      "54 days",
      "42 days",
      "70 days",
      "30 days"
    ],
    "correct": 1,
    "answer": "42 days",
    "solution": "M1 × H1 × D1 = M2 × H2 × D2\n14 × 16 × 81 = 18 × 24 × D\nD = 18144 ÷ 432 = 42 days",
    "exam": "MTS - 16 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 374,
    "question": "Reshma alone can do a work in 14 days. Bhavana is 40% more efficient than Reshma. The number of days, Bhavana alone will take to do the same piece of work is:",
    "options": [
      "10 days",
      "40 days",
      "28 days",
      "14 days"
    ],
    "correct": 0,
    "answer": "10 days",
    "solution": "Bhavana's efficiency = 1.4 × Reshma's\nTime = 14 ÷ 1.4 = 10 days",
    "exam": "MTS - 16 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 375,
    "question": "A, B and C together can complete a work in 5 days. A and B together can complete the same work in 6 days. C alone can finish the same work in how many days?",
    "options": [
      "60 days",
      "30 days",
      "15 days",
      "20 days"
    ],
    "correct": 1,
    "answer": "30 days",
    "solution": "C's one-day work = 1/5 − 1/6 = 1/30\nC alone takes 30 days",
    "exam": "MTS - 16 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 376,
    "question": "A and B together can complete a given work in 10 days. C can complete the same work alone in 15 days. In how many days can they complete the work, if all three work together?",
    "options": [
      "8 days",
      "5 days",
      "6 days",
      "10 days"
    ],
    "correct": 2,
    "answer": "6 days",
    "solution": "One day's work of A, B and C = 1/10 + 1/15 = 5/30 = 1/6\nTime taken together = 6 days",
    "exam": "MTS - 16 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 377,
    "question": "56 persons can repair a bridge in 20 days. If 14 more people join them, then how many days bridge can be repaired?",
    "options": [
      "18 days",
      "12 days",
      "16 days",
      "14 days"
    ],
    "correct": 2,
    "answer": "16 days",
    "solution": "Total work = 56 × 20 = 1120 person-days\nPersons now = 70\nDays = 1120 ÷ 70 = 16",
    "exam": "MTS - 17 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 378,
    "question": "18 men can complete a work in 50 days. If 25 men are employed, then in how many days the work will be completed?",
    "options": [
      "25 days",
      "48 days",
      "36 days",
      "32 days"
    ],
    "correct": 2,
    "answer": "36 days",
    "solution": "Work = 18 × 50 = 900 man-days\nDays = 900 ÷ 25 = 36",
    "exam": "MTS - 17 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 379,
    "question": "14 people can do work in 28 days. In how many days, can 8 people complete double the work?",
    "options": [
      "55 days",
      "98 days",
      "80 days",
      "32 days"
    ],
    "correct": 1,
    "answer": "98 days",
    "solution": "Work = 14 × 28 = 392 person-days\nDouble work = 784 person-days\nDays for 8 people = 784 ÷ 8 = 98",
    "exam": "MTS - 17 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 380,
    "question": "A alone can do a work in 16 days and B alone can do the same work in 12 days. If they worked together on it for 4 days and then A left. How long did B take to finish the remaining work?",
    "options": [
      "7 days",
      "5 days",
      "6 days",
      "8 days"
    ],
    "correct": 1,
    "answer": "5 days",
    "solution": "Together per day = 1/16 + 1/12 = 7/48\nIn 4 days = 28/48 = 7/12; remaining = 5/12\nB takes 5/12 × 12 = 5 days",
    "exam": "MTS - 17 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 381,
    "question": "A alone can complete a work in 25 days and B alone can complete the same work in 50 days. If both of them work together, then in 9 days what percent work of the total work will be completed?",
    "options": [
      "49 percent",
      "60 percent",
      "45 percent",
      "54 percent"
    ],
    "correct": 3,
    "answer": "54 percent",
    "solution": "Together per day = 1/25 + 1/50 = 3/50\nIn 9 days = 27/50\n= 54%",
    "exam": "MTS - 17 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 382,
    "question": "A alone can do (1/10) part of a work in 8 hours. B alone can do (1/5) part of same work in 4 hours. If they work together, then how many hours will they take to complete (9/16) part of the same work?",
    "options": [
      "9 hours",
      "5 hours",
      "8 hours",
      "4 hours"
    ],
    "correct": 0,
    "answer": "9 hours",
    "solution": "A does the whole work in 80 h, B in 20 h\nTogether per hour = 1/80 + 1/20 = 1/16\nTime for 9/16 = 9 hours",
    "exam": "MTS - 17 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 383,
    "question": "X alone can finish a work in 18 days, Y alone can finish the same work in 9 days. If X, Y and Z together can finish the same work in 4 days, then in how many days Z alone can finish the work?",
    "options": [
      "12 days",
      "10 days",
      "14 days",
      "16 days"
    ],
    "correct": 0,
    "answer": "12 days",
    "solution": "Z's one day work = 1/4 − 1/18 − 1/9\n= (9 − 2 − 4)/36 = 3/36 = 1/12\nZ alone takes 12 days",
    "exam": "MTS - 18 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 384,
    "question": "In a field 8 workers complete a task in 22 days. If this task is to be completed in 44 days, then how many workers will be required?",
    "options": [
      "3",
      "5",
      "2",
      "4"
    ],
    "correct": 3,
    "answer": "4",
    "solution": "Work = 8 × 22 = 176 worker-days\nWorkers = 176 ÷ 44 = 4",
    "exam": "MTS - 18 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 385,
    "question": "A can do a work in 6 days, which B alone can do in 8 days. In how many days they together can do it?",
    "options": [
      "24/7 days",
      "25/7 days",
      "27/4 days",
      "22/3 days"
    ],
    "correct": 0,
    "answer": "24/7 days",
    "solution": "Together per day = 1/6 + 1/8 = 7/24\nTime = 24/7 days",
    "exam": "MTS - 18 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 386,
    "question": "63 men can complete a work in 30 days. In how many days 21 men will do the same work?",
    "options": [
      "70 days",
      "85 days",
      "90 days",
      "88 days"
    ],
    "correct": 2,
    "answer": "90 days",
    "solution": "Work = 63 × 30 = 1890 man-days\nDays = 1890 ÷ 21 = 90",
    "exam": "MTS - 18 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 387,
    "question": "P, Q and R alone can complete a piece of work in 30 hours, 10 hours and 15 hours respectively. In how much time they will finish the work, if they worked together?",
    "options": [
      "5 hours",
      "4 hours",
      "8 hours",
      "10 hours"
    ],
    "correct": 0,
    "answer": "5 hours",
    "solution": "Work per hour = 1/30 + 1/10 + 1/15\n= (1 + 3 + 2)/30 = 6/30 = 1/5\nTime together = 5 hours",
    "exam": "MTS - 18 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 388,
    "question": "A alone can do 1/4 part of the work in 12 days. B alone can do 1/5 part of the work in 4 days. In how many days can A and B together can do the same work?",
    "options": [
      "330/13 days",
      "240/17 days",
      "210/4 days",
      "255/7 days"
    ],
    "correct": 1,
    "answer": "240/17 days",
    "solution": "A does the full work in 12 × 4 = 48 days\nB does the full work in 4 × 5 = 20 days\nTogether = (48 × 20)/(48 + 20) = 960/68 = 240/17 days",
    "exam": "MTS - 18 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 389,
    "question": "Shreyas can complete 4/5 part of a work in 16 days. Ruchi is 2.5 times as efficient as Shreyas. In how many days will Ruchi alone complete the same work?",
    "options": [
      "9 days",
      "12.5 days",
      "10 days",
      "8 days"
    ],
    "correct": 3,
    "answer": "8 days",
    "solution": "Shreyas does the full work in 16 × 5/4 = 20 days\nRuchi takes 20 ÷ 2.5 = 8 days",
    "exam": "MTS - 19 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 390,
    "question": "40 men can construct a building in 100 days. How long will it take 80 men to do this work?",
    "options": [
      "60 days",
      "80 days",
      "50 days",
      "40 days"
    ],
    "correct": 2,
    "answer": "50 days",
    "solution": "Total work = 40 × 100 = 4000 man-days\nDays for 80 men = 4000 ÷ 80 = 50 days",
    "exam": "MTS - 19 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 391,
    "question": "P1 is 4 times as efficient as P2, and together they complete a work in 16 days. In how many days will P1 alone complete the work?",
    "options": [
      "25 days",
      "18 days",
      "30 days",
      "20 days"
    ],
    "correct": 3,
    "answer": "20 days",
    "solution": "Efficiencies P1 : P2 = 4 : 1\nTotal work = (4 + 1) × 16 = 80 units\nP1 alone = 80 ÷ 4 = 20 days",
    "exam": "MTS - 19 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 392,
    "question": "Rima can complete a work in 1 day and Bhavik can complete the same work in 20 hours. How much time will they take to complete the work together?",
    "options": [
      "100/7 hours",
      "120/7 hours",
      "100/11 hours",
      "120/11 hours"
    ],
    "correct": 3,
    "answer": "120/11 hours",
    "solution": "Rima takes 24 hours, Bhavik 20 hours\nTogether = (24 × 20)/(24 + 20) = 480/44 = 120/11 hours",
    "exam": "MTS - 19 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 393,
    "question": "If 3 boys and 8 girls can do a work in 6 days, and 1 boy and 5 girls can finish the same in 12 days, find the ratio of efficiencies of a boy and a girl.",
    "options": [
      "2:1",
      "1:5",
      "2:5",
      "3:2"
    ],
    "correct": 0,
    "answer": "2:1",
    "solution": "6(3b + 8g) = 12(b + 5g)\n18b + 48g = 12b + 60g\n6b = 12g, so b : g = 2 : 1",
    "exam": "MTS - 19 Jun 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 394,
    "question": "A alone can complete a work in 16 days and B alone can complete the same work in 96 days. In how many days both A and B together can complete the same work?",
    "options": [
      "88/13 days",
      "96/7 days",
      "96/13 days",
      "88/14 days"
    ],
    "correct": 1,
    "answer": "96/7 days",
    "solution": "Together = (16 × 96)/(16 + 96)\n= 1536/112 = 96/7 days",
    "exam": "MTS - 19 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 395,
    "question": "A and B together can finish a work in 7.2 hours. If B alone can finish the same work in 18 hours, then A alone can do it in:",
    "options": [
      "18 hours",
      "12 hours",
      "10 hours",
      "15 hours"
    ],
    "correct": 1,
    "answer": "12 hours",
    "solution": "A's rate = 1/7.2 − 1/18 = 10/72 − 4/72 = 6/72 = 1/12\nA alone takes 12 hours",
    "exam": "MTS - 19 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 396,
    "question": "Vihaan is twice as efficient as Mayur and can finish a piece of work in 14 days less than Mayur. In how many days Mayur can finish this work?",
    "options": [
      "14 days",
      "21 days",
      "28 days",
      "7 days"
    ],
    "correct": 2,
    "answer": "28 days",
    "solution": "If Vihaan takes t days, Mayur takes 2t days\n2t − t = 14, so t = 14\nMayur takes 28 days",
    "exam": "MTS - 19 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 397,
    "question": "P alone can complete a work in 25 days and Q alone can complete the same work in 50 days. If both of them work together, then in 12 days what percent work of the total work will be completed?",
    "options": [
      "80 percent",
      "72 percent",
      "48 percent",
      "60 percent"
    ],
    "correct": 1,
    "answer": "72 percent",
    "solution": "Work per day = 1/25 + 1/50 = 3/50\nIn 12 days = 36/50 = 72%",
    "exam": "MTS - 19 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 398,
    "question": "Somu and Monu can do a piece of work in 8 days and 12 days respectively. If at the end of the work they got Rs.8400. What is the share of Somu?",
    "options": [
      "Rs.2360",
      "Rs.1680",
      "Rs.3480",
      "Rs.5040"
    ],
    "correct": 3,
    "answer": "Rs.5040",
    "solution": "Efficiency ratio = 1/8 : 1/12 = 3 : 2\nSomu's share = 3/5 × 8400 = Rs. 5040",
    "exam": "MTS - 19 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 399,
    "question": "X and Y together can do a work in 10 days. Y and Z together can do the same work in 15 days. Z and X together can do the same work in 12 days. In how many days can Z alone do the same work?",
    "options": [
      "80 days",
      "60 days",
      "40 days",
      "50 days"
    ],
    "correct": 2,
    "answer": "40 days",
    "solution": "2(X + Y + Z) = 1/10 + 1/15 + 1/12 = 15/60 = 1/4\nX + Y + Z = 1/8 per day\nZ = 1/8 − 1/10 = 1/40\nZ alone takes 40 days",
    "exam": "MTS - 19 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 400,
    "question": "A and B can do a piece of work in 4 days, B and C can do the same work in 5 days, A and C can do it in 10 days. If A, B, C work together, in how many days can they complete the work?",
    "options": [
      "3 11/7",
      "11 3/7",
      "3 7/11",
      "11 7/3"
    ],
    "correct": 2,
    "answer": "3 7/11",
    "solution": "2(A + B + C) = 1/4 + 1/5 + 1/10 = 11/20\nA + B + C = 11/40 of the work per day\nTime = 40/11 = 3 7/11 days",
    "exam": "MTS - 1 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 401,
    "question": "A, B and C can do a piece of work in 10, 15, 12 days, respectively. A and B worked alternately for 5 days each and left. Then C joined and completed the work. In how many days did C complete the remaining work?",
    "options": [
      "3",
      "1",
      "4",
      "2"
    ],
    "correct": 3,
    "answer": "2",
    "solution": "A's 5 days = 5/10 = 1/2 of the work\nB's 5 days = 5/15 = 1/3 of the work\nRemaining = 1 − 5/6 = 1/6\nC takes (1/6) × 12 = 2 days",
    "exam": "MTS - 1 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 402,
    "question": "Ram can do a piece of work in 18 hours. Shyam and Naresh can do it in 9 hours. Ram and Naresh can do it in 12 hours. How long will Shyam alone take to do it?",
    "options": [
      "15 hours",
      "9 hours",
      "12 hours",
      "11 hours"
    ],
    "correct": 2,
    "answer": "12 hours",
    "solution": "Naresh = 1/12 − 1/18 = 1/36 per hour\nShyam = 1/9 − 1/36 = 3/36 = 1/12 per hour\nShyam alone takes 12 hours",
    "exam": "MTS - 1 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 403,
    "question": "A can do a piece of work in 36 days, while B can do it in 48 days. B worked on it for 12 days and leaves it. How many days will A take to finish the remaining work?",
    "options": [
      "21",
      "27",
      "28",
      "32"
    ],
    "correct": 1,
    "answer": "27",
    "solution": "B's work in 12 days = 12/48 = 1/4\nRemaining = 3/4\nA takes 3/4 × 36 = 27 days",
    "exam": "MTS - 1 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 404,
    "question": "A and B can do a piece of work in 9 and 18 days, respectively. They started working together. After some days A left the work and B finished the remaining work in 15 days. After how many days did A leave?",
    "options": [
      "1",
      "2",
      "4",
      "3"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "B's 15 days = 15/18 = 5/6 of the work\nWork done together = 1/6\nTogether rate = 1/9 + 1/18 = 1/6 per day\nA left after 1 day",
    "exam": "MTS - 1 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 405,
    "question": "12 days are taken by one man and one woman together to complete the work. A man alone can complete the work in 15 days. In how many days can one woman alone complete the work?",
    "options": [
      "45 days",
      "30 days",
      "60 days",
      "12 days"
    ],
    "correct": 2,
    "answer": "60 days",
    "solution": "Woman's rate = 1/12 − 1/15 = (5 − 4)/60 = 1/60\nWoman alone takes 60 days",
    "exam": "MTS - 1 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 406,
    "question": "8 women can complete a work in 15 days. If 2 women are employed, then in how many days the work will be completed?",
    "options": [
      "44 days",
      "64 days",
      "80 days",
      "60 days"
    ],
    "correct": 3,
    "answer": "60 days",
    "solution": "Total work = 8 × 15 = 120 woman-days\nDays for 2 women = 120 ÷ 2 = 60 days",
    "exam": "MTS - 20 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 407,
    "question": "A is two times as efficient as B. A can complete a work in 20 days less than B. If both of them work together, then in how many days will the same work be completed?",
    "options": [
      "(40/3) days",
      "(27/2) days",
      "20 days",
      "15 days"
    ],
    "correct": 0,
    "answer": "(40/3) days",
    "solution": "Let A take t days; B takes 2t days.\n2t − t = 20, so A = 20 days, B = 40 days.\nTogether: 1/20 + 1/40 = 3/40 per day\nTime = 40/3 days",
    "exam": "MTS - 20 Jun 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 408,
    "question": "A alone can do a work in 4 days, which B alone can do in 6 days. In how many days they together can do it?",
    "options": [
      "7/12",
      "12/7",
      "12/5",
      "5/12"
    ],
    "correct": 2,
    "answer": "12/5",
    "solution": "Together per day: 1/4 + 1/6 = 5/12\nTime = 12/5 days",
    "exam": "MTS - 20 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 409,
    "question": "P alone can do a work in 10 days, Q alone can do the same work in 15 days and R alone can do the same work in 12 days. They jointly complete the work and earn Rs. 3000. What is the share of R?",
    "options": [
      "Rs. 1200",
      "Rs. 800",
      "Rs. 1500",
      "Rs. 1000"
    ],
    "correct": 3,
    "answer": "Rs. 1000",
    "solution": "Total work = LCM(10, 15, 12) = 60 units\nDaily work: P = 6, Q = 4, R = 5\nWages split 6 : 4 : 5, so R gets 5/15 × 3000 = Rs. 1000",
    "exam": "MTS - 20 Jun 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 410,
    "question": "If A can do 20 percent of a work in 6 days, then A can complete the entire work in how many days?",
    "options": [
      "15 days",
      "25 days",
      "30 days",
      "60 days"
    ],
    "correct": 2,
    "answer": "30 days",
    "solution": "20% = 1/5 of work takes 6 days\nWhole work = 6 × 5 = 30 days",
    "exam": "MTS - 20 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 411,
    "question": "A, B and C are accountants. A alone can file a return in 6 hours and B alone can file the same return in 10 hours. All three together can do it in 3 hours. In what time will C alone file the same return?",
    "options": [
      "15 hours",
      "4 hours",
      "7 hours",
      "8 hours"
    ],
    "correct": 0,
    "answer": "15 hours",
    "solution": "C's rate = 1/3 − 1/6 − 1/10\n= (10 − 5 − 3)/30 = 2/30 = 1/15\nC alone takes 15 hours",
    "exam": "MTS - 2 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 412,
    "question": "M alone can complete a work in 50 days and N alone can complete the same work in 100 days. If both of them work together, then in 25 days what percent of the total work will be completed?",
    "options": [
      "60 percent",
      "55 percent",
      "75 percent",
      "80 percent"
    ],
    "correct": 2,
    "answer": "75 percent",
    "solution": "Combined rate = 1/50 + 1/100 = 3/100 per day\nWork in 25 days = 25 × 3/100 = 3/4\n= 75%",
    "exam": "MTS - 2 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 413,
    "question": "It takes 6 hours to clean a garden. In 2 hours 30 minutes, how much part of the garden can be cleaned?",
    "options": [
      "5/2",
      "5/12",
      "5/8",
      "5/6"
    ],
    "correct": 1,
    "answer": "5/12",
    "solution": "Work per hour = 1/6\n2 hours 30 minutes = 5/2 hours\nPart cleaned = 5/2 × 1/6 = 5/12",
    "exam": "MTS - 2 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 414,
    "question": "D alone can do a work in 20 days and E alone can do the same work in 25 days. If they work on it together for 8 days, then the fraction of the work that is left is:",
    "options": [
      "11/25",
      "7/25",
      "9/100",
      "51/100"
    ],
    "correct": 1,
    "answer": "7/25",
    "solution": "One day's work = 1/20 + 1/25 = 9/100\nWork in 8 days = 72/100\nWork left = 28/100 = 7/25",
    "exam": "MTS - 3 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 415,
    "question": "A alone can complete half of a work in 150 days. In 50 days, what percentage of the work will be completed by A?",
    "options": [
      "16.67 percent",
      "15 percent",
      "20 percent",
      "22.5 percent"
    ],
    "correct": 0,
    "answer": "16.67 percent",
    "solution": "Whole work takes 2 × 150 = 300 days\nWork in 50 days = 50/300 = 1/6\n1/6 × 100 = 16.67%",
    "exam": "MTS - 3 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 416,
    "question": "Anil alone takes 2 hrs 40 mins to complete a work and Sumit alone can complete the same work in half time of Anil. How much time will be taken by Sumit to complete the work?",
    "options": [
      "70 mins",
      "90 mins",
      "75 mins",
      "80 mins"
    ],
    "correct": 3,
    "answer": "80 mins",
    "solution": "Anil's time = 2 h 40 min = 160 min\nSumit's time = 160 ÷ 2 = 80 min",
    "exam": "MTS - 4 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 417,
    "question": "Mia and Ria can do a piece of a work alone in 15 days and 10 days respectively. Mia started the work alone and then after 5 days Ria joined her till the completion of the work. How long did the work last?",
    "options": [
      "5 days",
      "9 days",
      "12 days",
      "4 days"
    ],
    "correct": 1,
    "answer": "9 days",
    "solution": "Mia's work in 5 days = 5/15 = 1/3\nRemaining = 2/3; together per day = 1/15 + 1/10 = 1/6\nTime together = 2/3 ÷ 1/6 = 4 days\nTotal = 5 + 4 = 9 days",
    "exam": "MTS - 4 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 418,
    "question": "There are 300 men in a group. They have food for 30 days. After 10 days, 100 more men join the group. Remaining food will last for how many days?",
    "options": [
      "20 days",
      "10 days",
      "15 days",
      "12 days"
    ],
    "correct": 2,
    "answer": "15 days",
    "solution": "After 10 days, food left = 300 × 20 = 6000 man-days\nNow 400 men\nDays = 6000 ÷ 400 = 15",
    "exam": "MTS - 4 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 419,
    "question": "Riya alone can complete a piece of work in 6 days while Siya alone can do the same work in 9 days. If they both work together, then how many days will be required to finish the work?",
    "options": [
      "45/13 days",
      "18/5 days",
      "33/17 days",
      "55/16 days"
    ],
    "correct": 1,
    "answer": "18/5 days",
    "solution": "Together per day = 1/6 + 1/9 = 5/18\nTime = 18/5 days",
    "exam": "MTS - 4 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 420,
    "question": "If 8 men working 8 hours per day for 8 days produces 64 chairs, then how many chairs 4 men will produce working 4 hours per day for 4 days?",
    "options": [
      "6",
      "8",
      "12",
      "10"
    ],
    "correct": 1,
    "answer": "8",
    "solution": "8 × 8 × 8 = 512 man-hours make 64 chairs\n4 × 4 × 4 = 64 man-hours\nChairs = 64 × 64/512 = 8",
    "exam": "MTS - 4 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 421,
    "question": "Juli and Rahul can simultaneously finish the work of painting a room in 12 days. If Juli alone can paint the room in 20 days, in how many days can Rahul alone complete the same work of painting the room?",
    "options": [
      "30",
      "25",
      "40",
      "35"
    ],
    "correct": 0,
    "answer": "30",
    "solution": "Rahul's one day work = 1/12 − 1/20 = 2/60 = 1/30\nRahul alone takes 30 days",
    "exam": "MTS - 4 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 422,
    "question": "A work can be completed by P and Q working separately in 12 and 18 days, respectively. But they work on alternate days beginning with P. How many days will it take to complete the work?",
    "options": [
      "14 1/12",
      "15",
      "14 1/3",
      "14 1/4"
    ],
    "correct": 2,
    "answer": "14 1/3",
    "solution": "Work in 2 days = 1/12 + 1/18 = 5/36\nIn 14 days: 7 × 5/36 = 35/36\nRemaining 1/36 done by P in (1/36) ÷ (1/12) = 1/3 day\nTotal = 14 1/3 days",
    "exam": "MTS - 4 Sep 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 423,
    "question": "20 men can complete a piece of work in 40 days, and 40 women can do the same work in 60 days. If 10 men and 20 women work together, then in how many days will the work be completed?",
    "options": [
      "60",
      "50",
      "48",
      "40"
    ],
    "correct": 2,
    "answer": "48",
    "solution": "Work = 20 × 40 = 800 man-days = 40 × 60 = 2400 woman-days\nSo 1 man = 3 women\n10 men + 20 women = 50 women\nDays = 2400 ÷ 50 = 48",
    "exam": "MTS - 4 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 424,
    "question": "A, B and C can complete a work in 10, 15 and 20 days, respectively. They work on alternate days such that 1st day A, 2nd day B and 3rd day C. Again 4th day A, 5th day B and so on. If they work in the same way, in how many days will the work be completed?",
    "options": [
      "13 1/4",
      "15",
      "14",
      "13 1/2"
    ],
    "correct": 3,
    "answer": "13 1/2",
    "solution": "Total work = 60 units; A = 6, B = 4, C = 3 units per day\nOne 3-day cycle = 13 units; 4 cycles (12 days) = 52 units\nDay 13 (A): 58 units; 2 units left for B = 2/4 = 1/2 day\nTotal = 13 1/2 days",
    "exam": "MTS - 4 Sep 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 425,
    "question": "If P can finish a job in 3 hours and Q can finish the same job in 6 hours independently, then they together will finish the job in x minutes. Find the value of x.",
    "options": [
      "160",
      "100",
      "150",
      "120"
    ],
    "correct": 3,
    "answer": "120",
    "solution": "Together per hour: 1/3 + 1/6 = 1/2\nTime = 2 hours = 120 minutes",
    "exam": "MTS - 4 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 426,
    "question": "A man can finish a work in 12 days and a woman can finish the same in 10 days. 2 men and 3 women work on alternate days and men start the first day. The work will be finished in ______ days.",
    "options": [
      "22/3",
      "24/5",
      "22/5",
      "21/5"
    ],
    "correct": 2,
    "answer": "22/5",
    "solution": "2 men per day = 2/12 = 5/30; 3 women per day = 3/10 = 9/30\nEvery 2 days: 14/30 of the work\nAfter 4 days: 28/30, left 2/30\nDay 5 (men): 2/30 ÷ 5/30 = 2/5 day\nTotal = 4 + 2/5 = 22/5 days",
    "exam": "MTS - 4 Sep 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 427,
    "question": "Anil works 3 times as fast as Sumit. If Sumit can complete a work in 12 days independently, then the number of days in which Anil and Sumit can together finish the work will be:",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "correct": 1,
    "answer": "3",
    "solution": "Anil takes 12/3 = 4 days\nTogether per day: 1/4 + 1/12 = 1/3\nTime = 3 days",
    "exam": "MTS - 5 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 428,
    "question": "Akash is thrice as good a workman as Arvind and therefore is able to finish a job in 30 days less than Arvind. If they work together, in how many days can they finish the job?",
    "options": [
      "11 1/4",
      "11 3/4",
      "12 3/4",
      "12 1/4"
    ],
    "correct": 0,
    "answer": "11 1/4",
    "solution": "Let Akash take x days, Arvind 3x days\n3x − x = 30, so x = 15; Arvind = 45\nTogether: 1/15 + 1/45 = 4/45\nTime = 45/4 = 11 1/4 days",
    "exam": "MTS - 5 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 429,
    "question": "Tushar, Megha, Punam and Richa can complete a piece of work in 10 days, 12 days, 15 days and 18 days, respectively. In how many days will the work be completed if each of them work on alternate days starting with Megha on first day, Punam on second day, Richa on third day, Tushar on fourth day and then again Megha on fifth day and so on?",
    "options": [
      "12",
      "13",
      "10",
      "14"
    ],
    "correct": 1,
    "answer": "13",
    "solution": "Total work = LCM 180 units\nPer day: Tushar 18, Megha 15, Punam 12, Richa 10\nOne 4-day cycle = 15 + 12 + 10 + 18 = 55 units\n3 cycles (12 days) = 165, left 15\nMegha does 15 on day 13, so 13 days",
    "exam": "MTS - 5 Sep 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 430,
    "question": "Reena, Ritu and Sita can independently complete a piece of work in 6 hours, 9 hours and 18 hours, respectively. If they work together, then how much time (in hours) will they take to complete that piece of work?",
    "options": [
      "3",
      "5",
      "4",
      "2"
    ],
    "correct": 0,
    "answer": "3",
    "solution": "Together per hour: 1/6 + 1/9 + 1/18 = (3 + 2 + 1)/18 = 1/3\nTime = 3 hours",
    "exam": "MTS - 5 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 431,
    "question": "Rashmi and Tina can do a piece of work in 20 and 30 days, respectively. If they work at it on alternate days with Rashmi beginning, then, in how many days will the work be over?",
    "options": [
      "28",
      "26",
      "24",
      "12"
    ],
    "correct": 2,
    "answer": "24",
    "solution": "Total work = 60 units; Rashmi 3/day, Tina 2/day\nEvery 2 days = 5 units\n60/5 = 12 pairs = 24 days",
    "exam": "MTS - 5 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 432,
    "question": "A man and a boy can do a piece of work in 12 days. If the man works alone for the last 3 days, it is completed in 13 days. How long would the boy take to do it alone?",
    "options": [
      "36 days",
      "18 days",
      "72 days",
      "30 days"
    ],
    "correct": 0,
    "answer": "36 days",
    "solution": "Together for 10 days: 10/12 of the work\nMan does the remaining 2/12 in 3 days, so man = 1/18 per day\nBoy = 1/12 − 1/18 = 1/36 per day\nBoy alone = 36 days",
    "exam": "MTS - 5 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 433,
    "question": "X can type 8 pages in 3 minutes. Y can type 3 pages in 5 minutes. Working together, how many pages can they type in 15 minutes?",
    "options": [
      "42",
      "40",
      "46",
      "49"
    ],
    "correct": 3,
    "answer": "49",
    "solution": "X in 15 min = 8 × 5 = 40 pages\nY in 15 min = 3 × 3 = 9 pages\nTogether = 49 pages",
    "exam": "MTS - 6 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 434,
    "question": "Surjeet alone can finish an assignment in 8 days and Manjeet alone can finish the same assignment in 6 days. Surjeet and Manjeet decided to do this assignment by working on alternate days, starting with Surjeet. In how many days will the assignment be finished?",
    "options": [
      "7 days",
      "8.5 days",
      "8 days",
      "7.5 days"
    ],
    "correct": 0,
    "answer": "7 days",
    "solution": "Total = 24 units; Surjeet 3/day, Manjeet 4/day\nEvery 2 days = 7 units; 6 days = 21 units\nDay 7 (Surjeet) adds 3, total 24\nFinished in 7 days",
    "exam": "MTS - 6 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 435,
    "question": "Pradeep is twice as good as Sandeep to complete a work. Working together, they can finish a piece of work in 28 days. In how many days can Pradeep alone finish the work?",
    "options": [
      "46",
      "40",
      "44",
      "42"
    ],
    "correct": 3,
    "answer": "42",
    "solution": "Efficiency Pradeep : Sandeep = 2 : 1\nTotal work = 3 × 28 = 84 units\nPradeep alone = 84/2 = 42 days",
    "exam": "MTS - 6 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 436,
    "question": "A and B can finish a work in 5 1/3 days. A alone can finish this work in 8 days. A and B worked on alternate days (starting with B) to finish this work. In how many days will the work be finished?",
    "options": [
      "6 days",
      "11 1/3 days",
      "11 days",
      "6 1/3 days"
    ],
    "correct": 2,
    "answer": "11 days",
    "solution": "A + B = 3/16 per day, A = 2/16, so B = 1/16\nEvery 2 days (B then A) = 3/16\n5 pairs (10 days) = 15/16\nDay 11 (B) adds 1/16, so 11 days",
    "exam": "MTS - 6 Sep 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 437,
    "question": "Aslam can do a work in 20 days and Bansi in 30 days. If they work on it together for 5 days, then, what is the fraction of the remaining work?",
    "options": [
      "7/13",
      "7/12",
      "11/12",
      "5/12"
    ],
    "correct": 1,
    "answer": "7/12",
    "solution": "One day work together = 1/20 + 1/30 = 5/60 = 1/12\nIn 5 days = 5/12\nRemaining = 1 − 5/12 = 7/12",
    "exam": "MTS - 6 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 438,
    "question": "P, Q and R can complete a piece of work in 6 days, 12 days and 15 days, respectively. P starts working alone on 1st, 4th, 7th ..., Q works alone on 2nd, 5th, 8th ... and R works alone on 3rd, 6th, 9th ... This pattern is continued till the work is completed. In how much time (in days) is the entire work done?",
    "options": [
      "10 3/5",
      "9 3/10",
      "9 1/2",
      "10 1/2"
    ],
    "correct": 1,
    "answer": "9 3/10",
    "solution": "Total work = LCM(6, 12, 15) = 60 units\nP = 10, Q = 5, R = 4 units/day; one 3-day cycle = 19 units\n3 cycles (9 days) = 57 units, 3 units left\nDay 10 is P's: 3 ÷ 10 = 3/10 day\nTotal = 9 3/10 days",
    "exam": "MTS - 6 Sep 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 439,
    "question": "Anil is 12.5 percent more efficient than Sachin. If Sachin alone can finish a work in 10 days, then in how many days will Anil alone finish the same work?",
    "options": [
      "(80/7) days",
      "(70/9) days",
      "(80/9) days",
      "(70/11) days"
    ],
    "correct": 2,
    "answer": "(80/9) days",
    "solution": "Efficiency ratio Anil : Sachin = 9 : 8\nTime ratio = 8 : 9\nAnil's time = 10 × 8/9 = 80/9 days",
    "exam": "MTS - 8 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 440,
    "question": "Rohan alone can do a work in 10 days and Mohan alone can do the same work in 15 days. In how many days will they together complete the same work?",
    "options": [
      "6 days",
      "5 days",
      "4 days",
      "7 days"
    ],
    "correct": 0,
    "answer": "6 days",
    "solution": "Together per day = 1/10 + 1/15 = 5/30 = 1/6\nTime = 6 days",
    "exam": "MTS - 8 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 441,
    "question": "Rani can do a work alone in 10 days, Priya can do the same work alone in 12 days and Guddu can do the same work alone in 15 days. If they do that work together and they are paid Rs. 6000, then what is the share of Priya?",
    "options": [
      "Rs.2500",
      "Rs.1600",
      "Rs.1800",
      "Rs.2000"
    ],
    "correct": 3,
    "answer": "Rs.2000",
    "solution": "Total work = LCM(10, 12, 15) = 60 units\nDaily work: Rani 6, Priya 5, Guddu 4\nWages are shared 6 : 5 : 4\nPriya's share = 5/15 × 6000 = Rs.2000",
    "exam": "MTS - 8 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 442,
    "question": "Suresh alone can do a work in 10 days working 1 hour a day. Shalu alone can do the same work in 2 days working 5 hours a day. How many hours do they need to work together in a day to complete the same work in 10 days?",
    "options": [
      "1.5 hours",
      "0.5 hours",
      "1 hour",
      "2 hours"
    ],
    "correct": 1,
    "answer": "0.5 hours",
    "solution": "Suresh needs 10 × 1 = 10 hours; Shalu needs 2 × 5 = 10 hours\nTogether they need 10 ÷ 2 = 5 hours in all\nOver 10 days = 5 ÷ 10 = 0.5 hours a day",
    "exam": "MTS - 8 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 443,
    "question": "A1, A2 and A3 alone can complete a piece of work in 12 hour, 24 hours and 16 hours respectively. Working together, in how much time they will complete the same work?",
    "options": [
      "5 hours 30 minutes",
      "5 hours 20 minutes",
      "4 hours 20 minutes",
      "3 hours 30 minutes"
    ],
    "correct": 1,
    "answer": "5 hours 20 minutes",
    "solution": "Total work = LCM(12, 24, 16) = 48 units\nHourly work = 4 + 2 + 3 = 9 units\nTime = 48/9 = 5 1/3 hours = 5 hours 20 minutes",
    "exam": "MTS - 8 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 444,
    "question": "A man alone can paint a house in 9 day and a woman alone can paint the house in 18 days. If 3 men and 3 women worked together, then in how many day they will paint the house?",
    "options": [
      "4 days",
      "3 days",
      "2 days",
      "6 days"
    ],
    "correct": 2,
    "answer": "2 days",
    "solution": "One day work = 3/9 + 3/18 = 1/3 + 1/6 = 1/2\nTime = 2 days",
    "exam": "MTS - 8 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 445,
    "question": "A man and woman working on alternate days can finish a work in 15 days if the man works on the first day. The same work is finished in 14.5 days if they work on alternate days and if the woman starts on the first day. The work will be finished by a man alone in _____ days.",
    "options": [
      "25",
      "21",
      "15",
      "22"
    ],
    "correct": 3,
    "answer": "22",
    "solution": "Man first (15 days): man works 8 days, woman 7 days\nWoman first (14.5 days): woman works 7.5 days, man 7 days\n8m + 7w = 7m + 7.5w, so m = 0.5w (w = 2m)\nWork = 8m + 14m = 22m, so man alone takes 22 days",
    "exam": "MTS - 8 Sep 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 446,
    "question": "A can complete a piece of work in 20 days. B can complete the same work in 36 days. If A and B work together, then the number of days required to complete the work is:",
    "options": [
      "10 6/7",
      "12 6/7",
      "12 1/7",
      "10 1/7"
    ],
    "correct": 1,
    "answer": "12 6/7",
    "solution": "Time together = (20 × 36)/(20 + 36)\n= 720/56 = 90/7 = 12 6/7 days",
    "exam": "MTS - 8 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 447,
    "question": "A and B can do a piece of work in 6 and 12 days, respectively. If they work alternately and A begins the work, in how many days will the work be completed?",
    "options": [
      "9",
      "8",
      "8 1/2",
      "9 1/2"
    ],
    "correct": 1,
    "answer": "8",
    "solution": "Total work = 12 units; A does 2 units/day, B 1 unit/day\nOne 2-day cycle = 3 units\n4 cycles = 8 days = 12 units, so the work is done in 8 days",
    "exam": "MTS - 8 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 448,
    "question": "Aisha and Razia can complete a work in 50 days and 75 days, respectively. In how many days will the entire work be completed if both of them work together?",
    "options": [
      "32",
      "25",
      "30",
      "28"
    ],
    "correct": 2,
    "answer": "30",
    "solution": "Time together = (50 × 75)/(50 + 75)\n= 3750/125 = 30 days",
    "exam": "MTS - 8 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 449,
    "question": "If 7 men working 8 hours a day for 5 days can complete a work, then how many men are required to complete the same work if they work 10 hours a day for 7 days?",
    "options": [
      "6",
      "4",
      "3",
      "5"
    ],
    "correct": 1,
    "answer": "4",
    "solution": "Total work = 7 × 8 × 5 = 280 man-hours\nMen needed = 280 ÷ (10 × 7) = 4",
    "exam": "MTS - 8 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 450,
    "question": "A can do a piece of work in 10 days and B can do it in 15 days. They work together for 2 days and then A leaves. How long will B take to finish the remaining work?",
    "options": [
      "10 days",
      "22 days",
      "12 days",
      "5 days"
    ],
    "correct": 0,
    "answer": "10 days",
    "solution": "Work per day together = 1/10 + 1/15 = 1/6\nIn 2 days = 1/3, remaining = 2/3\nB takes (2/3) × 15 = 10 days",
    "exam": "MTS - 8 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 451,
    "question": "Working 15 hours a day, Vaibhav can complete a piece of work in 35 days. How many hours a day should he work so as finish the work in 25 days?",
    "options": [
      "21 hours",
      "20 hours",
      "18 hours",
      "17 hours"
    ],
    "correct": 0,
    "answer": "21 hours",
    "solution": "Total work = 15 × 35 = 525 hours\nHours per day = 525 ÷ 25 = 21",
    "exam": "MTS - 9 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 452,
    "question": "If A can do a work in 21 days and B can do the same work in 28 days, in how many days will they complete the work if they work on alternate days?",
    "options": [
      "22 days",
      "28 days",
      "20 days",
      "24 days"
    ],
    "correct": 3,
    "answer": "24 days",
    "solution": "Total work = LCM(21, 28) = 84 units\nA does 4 units/day, B does 3 units/day\nEvery 2 days = 7 units, so 84 ÷ 7 = 12 pairs\nTime = 12 × 2 = 24 days",
    "exam": "MTS - 9 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 453,
    "question": "A and B working together can complete a job in 90 days. The ratio of their efficiencies is 3 : 5. In how many days can the faster person complete the job?",
    "options": [
      "90 days",
      "80 days",
      "144 days",
      "118 days"
    ],
    "correct": 2,
    "answer": "144 days",
    "solution": "Let efficiencies be 3 and 5 units/day\nTotal work = (3 + 5) × 90 = 720 units\nFaster person: 720 ÷ 5 = 144 days",
    "exam": "MTS - 9 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 454,
    "question": "Kapila is thrice as efficient as Vipul and together they can finish a piece of work in 30 days. In how many days Vipul alone can finish the work?",
    "options": [
      "60 days",
      "30 days",
      "90 days",
      "120 days"
    ],
    "correct": 3,
    "answer": "120 days",
    "solution": "Let Vipul do 1 unit/day, Kapila 3 units/day\nTotal work = 4 × 30 = 120 units\nVipul alone = 120 days",
    "exam": "MTS - 9 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 455,
    "question": "P alone can do a piece of work in 24 days, Q alone can do it in 30 days and R alone can do it in 20 days. In how many days they can complete it together?",
    "options": [
      "15 days",
      "18 days",
      "8 days",
      "10 days"
    ],
    "correct": 2,
    "answer": "8 days",
    "solution": "Total work = LCM(24, 30, 20) = 120 units\nP = 5, Q = 4, R = 6 units/day; together 15 units/day\nTime = 120 ÷ 15 = 8 days",
    "exam": "MTS - 9 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 456,
    "question": "35 men can complete a work in 15 days. 15 women can complete the same work in 35 days. In how many days 9 men and 16 women can complete the work?",
    "options": [
      "15 days",
      "18 days",
      "10 days",
      "21 days"
    ],
    "correct": 3,
    "answer": "21 days",
    "solution": "Work = 35 × 15 = 525 man-days = 15 × 35 = 525 woman-days\nSo 1 man = 1 woman\n9 men + 16 women = 25 workers\nTime = 525 ÷ 25 = 21 days",
    "exam": "MTS - 9 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 457,
    "question": "A takes 1.5 times as long to complete a piece of work as B and C together take. A and B together can complete the same work in 30 days, and C alone can complete it in 120 days. How many days will B alone take to complete the work?",
    "options": [
      "40 days",
      "75 days",
      "55 days",
      "60 days"
    ],
    "correct": 3,
    "answer": "60 days",
    "solution": "A's rate a = (b + c)/1.5, so 1.5a = b + 1/120\nAlso b = 1/30 − a\n1.5a = 1/30 − a + 1/120 → 2.5a = 1/24 → a = 1/60\nb = 1/30 − 1/60 = 1/60 → B takes 60 days",
    "exam": "CGL - 12 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 458,
    "question": "A can complete a task in 15 days, while B takes 20 days to finish the same task. If they work together for 4 days, what fraction of the work will still remain?",
    "options": [
      "1/4",
      "7/15",
      "8/15",
      "11/15"
    ],
    "correct": 2,
    "answer": "8/15",
    "solution": "Together per day = 1/15 + 1/20 = 7/60\nIn 4 days = 28/60 = 7/15\nRemaining = 1 − 7/15 = 8/15",
    "exam": "CGL - 12 Sep 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 459,
    "question": "A, B and C can complete a job in 30, 45 and 90 days respectively. A works every day, while B and C join A every fifth day. How long will it take to finish the task?",
    "options": [
      "25 days",
      "18 days",
      "16 days",
      "12 days"
    ],
    "correct": 0,
    "answer": "25 days",
    "solution": "Take total work = 90 units: A = 3, B = 2, C = 1 per day\nIn each 5-day block: A does 15, B and C add 3 on day 5 → 18 units\n90 ÷ 18 = 5 blocks = 25 days",
    "exam": "CGL - 12 Sep 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 460,
    "question": "The ratio of the efficiencies of two workers P and Q is 5 : 2. If P can complete a project in 12 days, how many days will Q take to complete the same project alone?",
    "options": [
      "24 days",
      "30 days",
      "35 days",
      "40 days"
    ],
    "correct": 1,
    "answer": "30 days",
    "solution": "Time is inversely proportional to efficiency\nQ's time = 12 × 5/2 = 30 days",
    "exam": "CGL - 12 Sep 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 461,
    "question": "A factory has two machines, X and Y. Machine X can produce 200 units in 5 hours, and machine Y can produce 180 units in 6 hours. If both machines work together for 3 hours and then only machine X works for 2 more hours, how many units are produced in total?",
    "options": [
      "350 units",
      "310 units",
      "290 units",
      "280 units"
    ],
    "correct": 2,
    "answer": "290 units",
    "solution": "X makes 200 ÷ 5 = 40 units/hr; Y makes 180 ÷ 6 = 30 units/hr.\nTogether for 3 hours: 70 × 3 = 210 units.\nX alone for 2 hours: 40 × 2 = 80 units.\nTotal = 210 + 80 = 290 units.",
    "exam": "CGL - 13 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 462,
    "question": "100 men have provisions for 26 days. If 48 men have left, for how many days the same provisions would last for the remaining men?",
    "options": [
      "54",
      "48",
      "50",
      "52"
    ],
    "correct": 2,
    "answer": "50",
    "solution": "Total provisions = 100 × 26 = 2600 man-days.\nRemaining men = 52.\nDays = 2600 ÷ 52 = 50.",
    "exam": "CGL - 13 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 463,
    "question": "Two drones, Alpha and Beta, are tasked with mapping a large valley. Alpha can map the entire valley alone in 10 hrs of flight, while Beta alone can do that in 15 hours of flight. Alpha's battery lasts for exactly 2 hours of continuous flight, after which it requires 1 hour of recharge. Beta's battery lasts for 3 hours of continuous flight, after which it requires 2 hours of recharge. Both start the mapping at the same time in fully charged condition. How much time will it take to completely map the valley?",
    "options": [
      "6 hrs",
      "9 hrs",
      "7 hrs",
      "8 hrs"
    ],
    "correct": 3,
    "answer": "8 hrs",
    "solution": "Valley = 30 units; Alpha maps 3/hr, Beta 2/hr.\nAlpha flies hours 1, 2, 4, 5, 7, 8; Beta flies hours 1, 2, 3, 6, 7, 8.\nRunning total: 5, 10, 12, 15, 18, 20, 25, 30.\nThe valley is done after 8 hours.",
    "exam": "CGL - 13 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 464,
    "question": "P and Q together can complete a job in 16 days. Q and R together can complete it in 24 days, and R and P together can do it in 32 days. In how many days can P alone complete the job?",
    "options": [
      "30 1/2 days",
      "32 days",
      "38 2/5 days",
      "48 days"
    ],
    "correct": 2,
    "answer": "38 2/5 days",
    "solution": "2(P + Q + R) = 1/16 + 1/24 + 1/32 = 13/96 ⇒ P + Q + R = 13/192\nP = 13/192 − 1/24 = 13/192 − 8/192 = 5/192\nP alone = 192/5 = 38 2/5 days",
    "exam": "CGL - 13 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 465,
    "question": "X can complete a project in 14 days, Y in 10 days. When Z joins them, the work is finished in 3.5 days. How many days would Z need alone?",
    "options": [
      "8 days",
      "8.75 days",
      "9.33 days",
      "10 days"
    ],
    "correct": 1,
    "answer": "8.75 days",
    "solution": "X + Y = 1/14 + 1/10 = 6/35 per day.\nX + Y + Z = 1/3.5 = 10/35 per day.\nZ = 4/35 per day, so Z alone takes 35/4 = 8.75 days.",
    "exam": "CGL - 13 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 466,
    "question": "P can complete a task in 6 days, Q can destroy it in 4 days. P works for 3 days, then Q joins for 2 days. In how many days will P finish the remaining work alone?",
    "options": [
      "6 days",
      "7.5 days",
      "4 days",
      "9 days"
    ],
    "correct": 2,
    "answer": "4 days",
    "solution": "P in 3 days does 3/6 = 1/2.\nTogether net rate = 1/6 − 1/4 = −1/12; in 2 days −1/6.\nWork done = 1/2 − 1/6 = 1/3, remaining 2/3.\nP needs (2/3) × 6 = 4 days.",
    "exam": "CGL - 13 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 467,
    "question": "X is 50% more efficient than Y, Z takes twice as much time as X and Y working together to complete a job. X, Y and Z start working together but after 4 days, Z leaves. The remaining work is completed by X and Y. If X alone can complete the entire job in 20 days, determine the total time taken to complete the work in the given scenario.",
    "options": [
      "10 days",
      "12 days",
      "15 days",
      "18 days"
    ],
    "correct": 0,
    "answer": "10 days",
    "solution": "X = 20 days, Y = 30 days; X + Y = 1/20 + 1/30 = 1/12 per day\nZ takes 24 days; all three = 1/12 + 1/24 = 1/8 per day\n4 days do 1/2; rest 1/2 by X + Y takes 6 days\nTotal = 10 days",
    "exam": "CGL - 14 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 468,
    "question": "X can do a job in 10 days, Y in 15 days. They work together for 4 days. What part of work remains?",
    "options": [
      "1/6",
      "1/5",
      "1/4",
      "1/3"
    ],
    "correct": 3,
    "answer": "1/3",
    "solution": "One day together = 1/10 + 1/15 = 1/6\n4 days = 4/6 = 2/3\nRemaining = 1 − 2/3 = 1/3",
    "exam": "CGL - 14 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 469,
    "question": "X and Y complete a task in 14 days, Y and Z in 18 days. X works 6 days, Y works 8 days, Z works 12 days to complete it. How many days for Z alone (approximate)?",
    "options": [
      "20 days",
      "22 days",
      "28 days",
      "30 days"
    ],
    "correct": 1,
    "answer": "22 days",
    "solution": "Group the work: 6 days of (X+Y) + 2 days of (Y+Z) + 10 days of Z\n6/14 + 2/18 + 10z = 1 → 34/63 + 10z = 1\n10z = 29/63 → z = 29/630\nZ alone = 630/29 ≈ 22 days",
    "exam": "CGL - 14 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Hard"
  },
  {
    "id": 470,
    "question": "P completes job in 15 days, Q in 20 days. P and Q agree for ₹6,000. With R they finish in 4 days. R's payment?",
    "options": [
      "₹1,800",
      "₹3,200",
      "₹2,400",
      "₹2,800"
    ],
    "correct": 1,
    "answer": "₹3,200",
    "solution": "In 4 days P does 4/15, Q does 4/20\nP + Q = 16/60 + 12/60 = 28/60\nR does 32/60 of the work\nR's pay = 32/60 × 6,000 = ₹3,200",
    "exam": "CGL - 14 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 471,
    "question": "Time ratio for X:Y to complete task is 5:3. Y alone takes 15 hours. X and Y together?",
    "options": [
      "8.5 hrs",
      "9.375 hrs",
      "10 hrs",
      "11 hrs"
    ],
    "correct": 1,
    "answer": "9.375 hrs",
    "solution": "X takes 15 × 5/3 = 25 hours\nTogether = (25 × 15)/(25 + 15) = 375/40 = 9.375 hours",
    "exam": "CGL - 14 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 472,
    "question": "A can complete a certain work in 20 days, while B can complete the same work in 30 days. Both start working together and continue for 6 days, after which A stops working. How many more days will B need to complete the remaining work on his own?",
    "options": [
      "12 days",
      "15 days",
      "18 days",
      "24 days"
    ],
    "correct": 1,
    "answer": "15 days",
    "solution": "Together per day = 1/20 + 1/30 = 1/12\nIn 6 days: 6/12 = 1/2 done\nB finishes 1/2 in 1/2 × 30 = 15 days",
    "exam": "CGL - 15 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 473,
    "question": "Akhil can complete a work in 24 days. Shyam can complete the same work in 12 days. If both of them work together, in how many days can they complete the same work?",
    "options": [
      "4 days",
      "6 days",
      "8 days",
      "10 days"
    ],
    "correct": 2,
    "answer": "8 days",
    "solution": "Per day = 1/24 + 1/12 = 3/24 = 1/8\nTogether they take 8 days",
    "exam": "CGL - 15 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 474,
    "question": "C is four times more efficient as a worker than D, which allows C to complete a work in 45 days less than D. If they work together, they can finish the work in:",
    "options": [
      "10 days",
      "12 days",
      "15 days",
      "18 days"
    ],
    "correct": 1,
    "answer": "12 days",
    "solution": "Take C's efficiency as 4 times D's, so D takes 4 times as long\nIf C takes t days, D takes 4t: 4t − t = 45, t = 15\nC = 15 days, D = 60 days\nTogether = 60 ÷ (4 + 1) = 12 days",
    "exam": "CGL - 15 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 475,
    "question": "P and Q can complete a work in 16 days and 24 days, respectively. They begin the work together, but Q leaves after 6 days. How many more days will P take to finish the remaining work?",
    "options": [
      "7 1/4 days",
      "8 1/2 days",
      "6 days",
      "10 1/3 days"
    ],
    "correct": 2,
    "answer": "6 days",
    "solution": "Together per day = 1/16 + 1/24 = 5/48\nIn 6 days = 30/48 = 5/8 done\nRemaining 3/8 by P = 3/8 × 16 = 6 days",
    "exam": "CGL - 15 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 476,
    "question": "M and N can complete a certain project together in 36 days. After M works for 20 days, N is left to finish the remaining work by himself in 52 days. How many days would it take for N to complete the entire project on his own?",
    "options": [
      "78 days",
      "84 days",
      "72 days",
      "96 days"
    ],
    "correct": 2,
    "answer": "72 days",
    "solution": "20m + 52n = 1 and m + n = 1/36\n20(1/36 − n) + 52n = 1, so 32n = 1 − 20/36 = 16/36\nn = 1/72, so N alone takes 72 days",
    "exam": "CGL - 15 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 477,
    "question": "10 women can do half part of the total work in 20 days. How many more women will be required to complete the remaining work in 4 days?",
    "options": [
      "35",
      "50",
      "40",
      "45"
    ],
    "correct": 2,
    "answer": "40",
    "solution": "Half the work = 10 × 20 = 200 woman-days\nRemaining half in 4 days needs 200 ÷ 4 = 50 women\nExtra women = 50 − 10 = 40",
    "exam": "CGL - 16 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 478,
    "question": "A team of 15 volunteers can plant a plot of saplings in 8 hours. On the day of the project, 5 volunteers do not show up. Assuming all volunteers work at the same pace, how long will it take the remaining team to complete the planting?",
    "options": [
      "12 hrs",
      "11.5 hrs",
      "10 hrs",
      "9.6 hrs"
    ],
    "correct": 0,
    "answer": "12 hrs",
    "solution": "Total work = 15 × 8 = 120 volunteer-hours\nRemaining volunteers = 10\nTime = 120 ÷ 10 = 12 hours",
    "exam": "CGL - 16 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 479,
    "question": "Mechanics X, Y and Z can assemble an engine alone in 15 days, 20 days and 30 days, respectively. A floor supervisor D does no physical assembling. However, due to her expertise, X's efficiency increases by 20%, that of Y increases by 25% and that of Z increases by 50%, whenever D supervises them individually. D can supervise only one person at a time, but all the three mechanics work simultaneously from start to end. Find out who should D supervise so that the assembling gets completed in the absolute minimum number of days and find the time required in that case, respectively.",
    "options": [
      "D should supervise X; 5 days",
      "D should supervise Y; 6 days",
      "D should supervise Z; 6 days",
      "D can supervise any of the three; 4 days"
    ],
    "correct": 2,
    "answer": "D should supervise Z; 6 days",
    "solution": "Total work = 60 units; X = 4, Y = 3, Z = 2 units/day (sum 9)\nGain: X +0.8, Y +0.75, Z +1.0, so supervise Z\nDaily work = 4 + 3 + 3 = 10 units\nTime = 60 ÷ 10 = 6 days",
    "exam": "CGL - 16 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 480,
    "question": "A job is completed by 3 workers in 12 days. How many days will it take for 9 workers to complete the same job?",
    "options": [
      "6 days",
      "3 days",
      "4 days",
      "5 days"
    ],
    "correct": 2,
    "answer": "4 days",
    "solution": "Total work = 3 × 12 = 36 worker-days\nDays for 9 workers = 36 ÷ 9 = 4 days",
    "exam": "CGL - 16 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 481,
    "question": "A typist can type 30 pages in 6 hours. How many pages can 4 typists type in 3 hours, assuming uniform speed?",
    "options": [
      "70",
      "90",
      "80",
      "60"
    ],
    "correct": 3,
    "answer": "60",
    "solution": "One typist types 30 ÷ 6 = 5 pages per hour\n4 typists × 3 hours × 5 = 60 pages",
    "exam": "CGL - 16 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 482,
    "question": "P and Q are hired for a project for ₹1200. P starts the work alone; Q joins when 20% of the work is completed. If Q is 1.5 times as efficient as P, calculate Q's total earnings.",
    "options": [
      "₹500",
      "₹600",
      "₹720",
      "₹576"
    ],
    "correct": 3,
    "answer": "₹576",
    "solution": "P alone does the first 20% of the work.\nRemaining 80% is shared in the ratio of efficiency P : Q = 1 : 1.5 = 2 : 3\nQ's share of work = 3/5 × 80% = 48%\nQ earns 48% of 1200 = ₹576",
    "exam": "CGL - 19 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 483,
    "question": "X, Y, and Z can complete a piece of work alone in 22, 40, and 110 days respectively. If X and Y work together on the first day, and then X and Z work together on the second day, and the same pattern repeats alternately, in how much time would the work be completed?",
    "options": [
      "12 days",
      "16 days",
      "14 days",
      "18 days"
    ],
    "correct": 1,
    "answer": "16 days",
    "solution": "Total work = LCM(22, 40, 110) = 440 units\nX = 20, Y = 11, Z = 4 units/day\nDay 1: 31 units, Day 2: 24 units, so 55 units per 2 days\n440 ÷ 55 = 8 cycles = 16 days",
    "exam": "CGL - 1 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 484,
    "question": "X alone can do a work in 15 days. Y alone can do the same work in 20 days. Z alone can do the same work in 30 days. All three together completed the work. Wages received by X out of total wages received by X, Y and Z are Rs. 6000. What are total wages (in Rs.) received by Y and Z?",
    "options": [
      "7000",
      "7200",
      "7500",
      "7800"
    ],
    "correct": 2,
    "answer": "7500",
    "solution": "Wages are shared in the ratio of efficiency: 1/15 : 1/20 : 1/30 = 4 : 3 : 2\n4 parts = 6000, so 1 part = 1500\nY + Z = 5 × 1500 = Rs. 7500",
    "exam": "CGL - 1 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 485,
    "question": "Two workers A and B working together completed a job in 8 days. If A had worked with twice efficiency as he actually did, B had worked with 60% of efficiency as he actually did. The work would have been completed in 6 days. To complete the job alone, B would require how many days?",
    "options": [
      "14 3/5 days",
      "16 4/5 days",
      "13 2/5 days",
      "18 1/5 days"
    ],
    "correct": 1,
    "answer": "16 4/5 days",
    "solution": "8(A + B) = 6(2A + 0.6B)\n8A + 8B = 12A + 3.6B, so 4.4B = 4A, A = 1.1B\nWork = 8 × 2.1B = 16.8B\nB alone = 16.8 = 16 4/5 days",
    "exam": "CGL - 1 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 486,
    "question": "P and Q can complete a work in 10 days and 30 days respectively. P starts the work and they work on alternate days. In how many days will the work be completed?",
    "options": [
      "7 days",
      "11 2/3 days",
      "14 2/3 days",
      "15 days"
    ],
    "correct": 2,
    "answer": "14 2/3 days",
    "solution": "Work = 30 units; P = 3, Q = 1 unit/day\nEvery 2 days: 4 units; 7 cycles (14 days) = 28 units\nDay 15: P does the last 2 units in 2/3 day\nTotal = 14 2/3 days",
    "exam": "CGL - 1 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 487,
    "question": "A team of 5 men and 5 women can complete a task in 12 days, while a team of 2 men and 8 women can complete the same task in 15 days. If a team of 10 women starts the work and works for 5 days, how many men must join them so that the remaining work is completed in exactly 5 more days? [Assume that each woman works with equal efficiency as the other women and same for the men.]",
    "options": [
      "8",
      "9",
      "10",
      "12"
    ],
    "correct": 0,
    "answer": "8",
    "solution": "Let total work = 60 units.\n5m + 5w = 5 and 2m + 8w = 4 → w = 1/3, m = 2/3 per day\n10 women in 5 days do 50/3; remaining = 130/3\nNeed 26/3 per day: 10/3 + k × 2/3 = 26/3 → k = 8",
    "exam": "CGL - 1 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 488,
    "question": "P, Q and R contract to do a job for Rs. 52000. P alone can do it in 10 days, Q in 15 days and R in 30 days. P starts the work alone. After 2 days, Q joins him. After 3 more days, R also joins them. Then the three of them work together till the completion of the job. What should be Q's share of the earnings?",
    "options": [
      "Rs. 12300",
      "Rs. 13500",
      "Rs. 14500",
      "Rs. 15600"
    ],
    "correct": 3,
    "answer": "Rs. 15600",
    "solution": "Total work = 30 units; P = 3, Q = 2, R = 1 per day.\nP alone 2 days: 6; P + Q 3 days: 15; done 21\nRemaining 9 at 6 per day = 1.5 days\nQ works 4.5 days = 9 units\nQ's share = 9/30 × 52000 = Rs. 15600",
    "exam": "CGL - 1 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 489,
    "question": "A & B together earn ₹1200 for a job. A works the whole time; B joins after the job is 40% done. B is 1.5 times as efficient as A. Find B's share.",
    "options": [
      "₹432",
      "₹768",
      "₹500",
      "₹600"
    ],
    "correct": 0,
    "answer": "₹432",
    "solution": "A alone does the first 40%.\nThe remaining 60% is shared A : B = 1 : 1.5 = 2 : 3\nB's work = 3/5 × 60% = 36%\nB's share = 36% of 1200 = ₹432",
    "exam": "CGL - 20 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 490,
    "question": "P can do a piece of work in 5 days, and Q can do it in 10 days. If they work together for 2 days, how much of the work will be left?",
    "options": [
      "20%",
      "30%",
      "40%",
      "50%"
    ],
    "correct": 2,
    "answer": "40%",
    "solution": "Together per day = 1/5 + 1/10 = 3/10.\nIn 2 days = 6/10 of the work.\nLeft = 4/10 = 40%.",
    "exam": "CGL - 20 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 491,
    "question": "15 women can do a work in 20 days. 12 men can complete the same work in 10 days. What is the ratio between the efficiency of a man and a woman?",
    "options": [
      "3:2",
      "5:2",
      "4:3",
      "5:3"
    ],
    "correct": 1,
    "answer": "5:2",
    "solution": "Work = 15 × 20 women-days = 12 × 10 men-days.\n300 W = 120 M, so M/W = 300/120 = 5/2.\nMan : woman = 5 : 2.",
    "exam": "CGL - 20 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 492,
    "question": "X and Y can complete a task in 15 days together. X is 50% more efficient than Y. What percentage of the work is done by X alone?",
    "options": [
      "50%",
      "55%",
      "60%",
      "65%"
    ],
    "correct": 2,
    "answer": "60%",
    "solution": "Efficiency X : Y = 3 : 2.\nWorking together, work is shared in the same ratio.\nX's share = 3/5 = 60%.",
    "exam": "CGL - 20 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 493,
    "question": "Prakash can complete a work in 20 days. In how many days will the work be completed by Rahul, if his efficiency is 25% more than that of Prakash?",
    "options": [
      "12 days",
      "15 days",
      "16 days",
      "18 days"
    ],
    "correct": 2,
    "answer": "16 days",
    "solution": "Efficiency ratio Prakash : Rahul = 4 : 5\nTime is inversely proportional: Rahul's time = 20 × 4/5 = 16 days",
    "exam": "CGL - 21 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 494,
    "question": "A group of 4 men or 6 women can complete a task in 40 days. Find the time taken by 4 men and 6 women to complete the task.",
    "options": [
      "15 Days",
      "20 Days",
      "24 Days",
      "30 Days"
    ],
    "correct": 1,
    "answer": "20 Days",
    "solution": "4 men and 6 women each form one full group that takes 40 days\nTogether there are two such groups working\nTime = 40 ÷ 2 = 20 days",
    "exam": "CGL - 21 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 495,
    "question": "A and B together can complete a work in 10 days, B and C together in 15 days and C and A together in 20 days. D is three times as efficient as C. All four work together for 3 days. Then A and C work together for 5 days. Finally B and D complete the remaining work. If ₹30,000 is divided according to actual work done, what is B's share?",
    "options": [
      "₹12,000",
      "₹12,600",
      "₹13,200",
      "₹13,800"
    ],
    "correct": 1,
    "answer": "₹12,600",
    "solution": "Total work = 60 units: A + B = 6, B + C = 4, C + A = 3, so A = 2.5, B = 3.5, C = 0.5, D = 1.5.\nAll four for 3 days: 8 × 3 = 24; A + C for 5 days: 3 × 5 = 15; 21 units remain.\nB + D (rate 5) take 21/5 = 4.2 days, so B works 3 + 4.2 = 7.2 days and does 25.2 units.\nB's share = 25.2/60 × 30000 = ₹12,600.",
    "exam": "CGL - 22 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 496,
    "question": "Machine X can purify a batch of chemicals in 12 hours. Machine Y can purify the same batch in 16 hours. A lab technician turns on Machine X and leaves the room. She returns after 5 hours and turns on Machine Y also to assist. From that point, how many hours will it take to complete purifying the rest of the batch?",
    "options": [
      "4 hrs",
      "6 hrs",
      "8 hrs",
      "9 hrs"
    ],
    "correct": 0,
    "answer": "4 hrs",
    "solution": "X does 5/12 in 5 hours; remaining = 7/12.\nX + Y per hour = 1/12 + 1/16 = 7/48\nTime = (7/12) ÷ (7/48) = 4 hrs",
    "exam": "CGL - 22 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 497,
    "question": "Forty workers working 6 hours a day complete one-fifth of a work in the first 7 days. Work then stops completely for 3 days. When work resumes, only 28 of the original workers return. Every returning or newly added worker is 25% more efficient than during the first stage and works 8 hours a day. How many new workers must be added so that the work is completed by the original 22-day deadline?",
    "options": [
      "24 workers",
      "26 workers",
      "28 workers",
      "30 workers"
    ],
    "correct": 2,
    "answer": "28 workers",
    "solution": "1/5 of work = 40 × 6 × 7 = 1680 units, so remaining 4/5 = 6720 units.\nDays left = 22 − 7 − 3 = 12\nEach worker now does 1.25 × 8 = 10 units/day.\nWorkers needed = 6720 ÷ (12 × 10) = 56, so new = 56 − 28 = 28",
    "exam": "CGL - 22 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 498,
    "question": "40 men can do a piece of work in 10 days. Find the time required by 25 men to do double the work.",
    "options": [
      "28 Days",
      "30 Days",
      "32 Days",
      "36 Days"
    ],
    "correct": 2,
    "answer": "32 Days",
    "solution": "Work = 40 × 10 = 400 man-days.\nDouble work = 800 man-days.\nDays = 800 ÷ 25 = 32.",
    "exam": "CGL - 22 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 499,
    "question": "P and Q together can do a piece of work in 15 days. P alone can do it in 24 days. In how many days can Q alone do it?",
    "options": [
      "36",
      "38",
      "40",
      "42"
    ],
    "correct": 2,
    "answer": "40",
    "solution": "Q's one-day work = 1/15 − 1/24 = (8 − 5)/120 = 1/40.\nQ alone takes 40 days.",
    "exam": "CGL - 22 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 500,
    "question": "A can do a certain work in the same time in which B and C together can do it. If A and B together could do it in 12 days and C alone in 60 days, then B alone could do it in:",
    "options": [
      "20 days",
      "24 days",
      "30 days",
      "40 days"
    ],
    "correct": 2,
    "answer": "30 days",
    "solution": "A = B + C (per day), so A + B + C = 2A.\nA + B + C = 1/12 + 1/60 = 1/10, so A = 1/20.\nB = 1/12 − 1/20 = 1/30.\nB alone takes 30 days.",
    "exam": "CGL - 22 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 501,
    "question": "25 workers can do a piece of work in 40 days. Find the percentage amount of work done by 50 workers in 5 days.",
    "options": [
      "20%",
      "30%",
      "25%",
      "40%"
    ],
    "correct": 2,
    "answer": "25%",
    "solution": "Total work = 25 × 40 = 1000 worker-days.\n50 workers in 5 days = 250 worker-days.\nShare = 250/1000 = 25%.",
    "exam": "CGL - 22 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 502,
    "question": "If 12 men can build a wall in 15 days, in how many days can 18 men complete the same work?",
    "options": [
      "8",
      "12",
      "14",
      "10"
    ],
    "correct": 3,
    "answer": "10",
    "solution": "Work = 12 × 15 = 180 man-days.\nDays = 180 ÷ 18 = 10.",
    "exam": "CGL - 22 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 503,
    "question": "A, B, C and D can complete a work individually in 16 days, 24 days, 48 days and 32 days, respectively. All four work together for 4 days. Thereafter A works at 75% of his original efficiency, B at 150%, C at 250% and D at 80%. How much total time, from the start, is required to complete the work?",
    "options": [
      "5 173/179 days",
      "6 days",
      "6 1/179 days",
      "6 2/179 days"
    ],
    "correct": 3,
    "answer": "6 2/179 days",
    "solution": "Total work = 96 units; daily rates A 6, B 4, C 2, D 3 = 15 units.\nIn 4 days: 60 units, leaving 36.\nNew rates: 4.5 + 6 + 5 + 2.4 = 17.9 units/day.\nTime = 36/17.9 = 360/179 = 2 2/179 days; total = 6 2/179 days.",
    "exam": "CGL - 23 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 504,
    "question": "A group of workers working individually can complete the project in 60 days. On the first day, only one worker starts the work. Each subsequent day, one more worker joins the team. That is 1 worker on day 1, 2 workers on day 2, 3 workers on day 3, and so on. Assuming every worker contributes equally and continuously from the day they join, estimate in how many days will the project be completed?",
    "options": [
      "10.5",
      "10",
      "9.5",
      "9"
    ],
    "correct": 0,
    "answer": "10.5",
    "solution": "Each worker alone needs 60 days, so the project = 60 worker-days\nAfter n days work done = 1 + 2 + … + n = n(n + 1)/2\nAfter 10 days: 55 worker-days, 5 left\nDay 11 has 11 workers: 5/11 ≈ 0.45 day\nTotal ≈ 10.5 days",
    "exam": "CGL - 23 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 505,
    "question": "If 10 men or 15 women can complete a work in 170 days, how long will 20 men and 20 women take for completing the same work?",
    "options": [
      "52 days",
      "50 days",
      "51 days",
      "53 days"
    ],
    "correct": 2,
    "answer": "51 days",
    "solution": "10 men = 15 women, so 1 man = 1.5 women.\nWork = 15 × 170 = 2550 woman-days.\n20 men + 20 women = 30 + 20 = 50 women.\nTime = 2550 ÷ 50 = 51 days.",
    "exam": "CGL - 23 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 506,
    "question": "A, B, C and D can complete a work individually in 20 days, 25 days, 40 days and 50 days, respectively. All four work together for 2 days. Then A, B and C continue for 3 more days. Next A and B work for 4 days. Finally C returns at 150% of his original efficiency and D returns at twice his original efficiency; C and D together finish the remaining work. If ₹31,000 is divided according to actual work done, what is C's share?",
    "options": [
      "₹3,950",
      "₹4,100",
      "₹4,250",
      "₹4,400"
    ],
    "correct": 2,
    "answer": "₹4,250",
    "solution": "Total work 200 units: A 10, B 8, C 5, D 4 per day\nDone: 2 × 27 + 3 × 23 + 4 × 18 = 195, so 5 units left\nC (7.5) and D (8) finish it; C does 5 × 7.5/15.5 ≈ 2.42\nC's work = 10 + 15 + 2.42 ≈ 27.42 units\nShare = 27.42/200 × 31000 ≈ ₹4,250",
    "exam": "CGL - 24 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 507,
    "question": "A and B can complete the work in 9 days and 36 days, respectively. A starts the work and they work alternately, one person working each day. In how many days will the entire work be completed?",
    "options": [
      "12 1/2 days",
      "9 1/4 days",
      "14 1/4 days",
      "18 1/2 days"
    ],
    "correct": 2,
    "answer": "14 1/4 days",
    "solution": "Total work 36 units: A does 4 per day, B does 1\nEvery 2 days = 5 units; 7 cycles (14 days) = 35 units\nDay 15 is A's: 1 unit takes 1/4 day\nTotal = 14 1/4 days",
    "exam": "CGL - 24 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 508,
    "question": "Two workers, Moti and Nandu, are building a brick wall that requires exactly 120 bricks. Moti lays 15 bricks per hour, but after every hour he works, he takes a 1-hour break. Nandu works continuously and lays 10 bricks per hour. Both start working together at the same time. However, a site hazard knocks down 5 bricks at the exact end of every hour. How much time will it take to complete laying 120 bricks for the very first time?",
    "options": [
      "7 hrs 52 mins",
      "8 hrs 32 mins",
      "8 hrs 48 mins",
      "9 hrs 28 mins"
    ],
    "correct": 2,
    "answer": "8 hrs 48 mins",
    "solution": "Odd hours: +25 − 5 = +20; even hours: +10 − 5 = +5\nEvery 2 hours net +25, so after 8 hours = 100 bricks\nHour 9 (Moti working): 25 per hour, 20 needed\n20/25 h = 48 min, total = 8 hrs 48 mins",
    "exam": "CGL - 24 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 509,
    "question": "A team of 12 workers can complete a project in 15 days by working 8 hrs a day. After working for 5 days, 4 workers fall sick and leave the project. The management requests the remaining workers to complete the project in the originally scheduled 15 days due to urgency. How many hours a day must the remaining workers work to complete the work within the specified time?",
    "options": [
      "12 hrs",
      "11 hrs",
      "10 hrs",
      "9 hrs"
    ],
    "correct": 0,
    "answer": "12 hrs",
    "solution": "Total work = 12 × 15 × 8 = 1440 worker-hours\nDone in 5 days = 12 × 5 × 8 = 480; left = 960\n8 workers × 10 days × h = 960, so h = 12 hrs",
    "exam": "CGL - 24 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 510,
    "question": "Sudarshan can copy 50 pages in 10 hours; Sudarshan and Prakash together can copy 300 pages in 40 hours. In how much time can Prakash copy 25 pages?",
    "options": [
      "10 hours",
      "12 hours",
      "15 hours",
      "8 hours"
    ],
    "correct": 0,
    "answer": "10 hours",
    "solution": "Sudarshan = 5 pages/h\nTogether = 300/40 = 7.5 pages/h\nPrakash = 2.5 pages/h\nTime for 25 pages = 25 ÷ 2.5 = 10 hours",
    "exam": "CGL - 24 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 511,
    "question": "Evaluate the following statements to determine if the information provided is sufficient to answer the question.\nQuestion: If P, Q, and R work together, how many days will they take to complete a project?\nStatement I: Q and R together can complete the project in 10 days.\nStatement II: P and R together can complete the project in 15 days.",
    "options": [
      "Statement I alone provides enough information to answer the question, but Statement II alone does not.",
      "Statement II alone provides enough information to answer the question, but Statement I alone does not.",
      "Both Statement I and Statement II combined are needed to answer the question, as neither statement on its own is sufficient.",
      "Even when combined, the information in both Statement I and Statement II is not enough to answer the question."
    ],
    "correct": 3,
    "answer": "Even when combined, the information in both Statement I and Statement II is not enough to answer the question.",
    "solution": "We need the rates of P, Q and R separately (or P+Q+R).\nThe statements give only Q+R and P+R, i.e. two equations in three unknowns.\nSo even together they are not enough.",
    "exam": "CGL - 25 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 512,
    "question": "The efficiency of A, B and C is 2 : 3 : 5. A alone can complete the work in 40 days. They all worked together for 5 days and then C left the work. In how many days can A and B together complete the remaining work?",
    "options": [
      "12 days",
      "10 days",
      "8 days",
      "6 days"
    ],
    "correct": 3,
    "answer": "6 days",
    "solution": "Total work = 2 × 40 = 80 units\nAll three do 10 units/day, so 5 days = 50 units\nRemaining 30 units at A + B = 5 units/day = 6 days",
    "exam": "CGL - 26 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 513,
    "question": "A, B, and C together can complete a task in 6 days. If A alone takes 12 days and B alone takes 18 days, how long will C alone take?",
    "options": [
      "19 days",
      "30 days",
      "12 days",
      "36 days"
    ],
    "correct": 3,
    "answer": "36 days",
    "solution": "C's rate = 1/6 − 1/12 − 1/18\n= (6 − 3 − 2)/36 = 1/36\nC alone takes 36 days",
    "exam": "CGL - 26 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 514,
    "question": "A contractor hires 10 workers who can complete a task in 16 days. After 4 days, he fires 2 workers. How many more days will the remaining workers take to complete the task?",
    "options": [
      "13 days",
      "14 days",
      "15 days",
      "16 days"
    ],
    "correct": 2,
    "answer": "15 days",
    "solution": "Total work = 10 × 16 = 160 worker-days\nDone in 4 days = 40, left = 120\n8 workers need 120 ÷ 8 = 15 days",
    "exam": "CGL - 26 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 515,
    "question": "Lalit can finish a work in 15 days. Laxman can finish the same work in 25 days. They work together for 5 days. If the rest of the work is finished by Lalit and Deven in 4 days, then in how many days can Deven alone finish the work?",
    "options": [
      "30 days",
      "25 days",
      "21 days",
      "20 days"
    ],
    "correct": 3,
    "answer": "20 days",
    "solution": "In 5 days: 5 × (1/15 + 1/25) = 8/15 done, 7/15 left\nLalit + Deven rate = (7/15) ÷ 4 = 7/60\nDeven = 7/60 − 4/60 = 3/60 = 1/20, so 20 days",
    "exam": "CGL - 26 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Hard"
  },
  {
    "id": 516,
    "question": "A can complete a task in 30 days, and B can complete the same task in 40 days. They work together for 10 days, and then C joins them and completes the remaining work in 5 days. How long will C alone take to complete the task?",
    "options": [
      "25 days",
      "26 days",
      "40 days",
      "27 days"
    ],
    "correct": 2,
    "answer": "40 days",
    "solution": "A + B per day = 1/30 + 1/40 = 7/120\nIn 10 days: 70/120 = 7/12 done, 5/12 left\nA + B + C rate = (5/12) ÷ 5 = 10/120\nC = 3/120 = 1/40, so 40 days",
    "exam": "CGL - 26 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Hard"
  },
  {
    "id": 517,
    "question": "A and B can complete a work in 20 days and 60 days respectively. A starts and they work alternately. Find the total number of days required.",
    "options": [
      "15 days",
      "10 days",
      "20 days",
      "30 days"
    ],
    "correct": 3,
    "answer": "30 days",
    "solution": "Work in 2 days = 1/20 + 1/60 = 4/60 = 1/15\n15 such cycles finish the work exactly\nDays = 15 × 2 = 30",
    "exam": "CGL - 27 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 518,
    "question": "Maya does 60% of a work in 18 days. She then calls Puja and both together finish the rest of the work in 6 days. How many days would Puja alone take to complete the work?",
    "options": [
      "20 days",
      "24 days",
      "25 days",
      "30 days"
    ],
    "correct": 3,
    "answer": "30 days",
    "solution": "Maya alone: 30 days (rate 1/30)\nTogether: 40% in 6 days → rate 1/15\nPuja = 1/15 − 1/30 = 1/30 → 30 days",
    "exam": "CGL - 27 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 519,
    "question": "A can finish 30% of a task in 9 days, B can complete 2/5 of the same task in 10 days, C can do 1/6 of it in 5 days, and D can complete 50% of the task in 12 days. Who among them is the fastest to complete the entire work individually?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "correct": 3,
    "answer": "D",
    "solution": "Full task: A = 9 ÷ 0.3 = 30 days, B = 10 ÷ 0.4 = 25 days\nC = 5 × 6 = 30 days, D = 12 × 2 = 24 days\nD is fastest.",
    "exam": "CGL - 27 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 520,
    "question": "A textile factory has two machines, M1 and M2, that process fabric rolls. M1 can complete a batch in 18 days, and M2 in 12 days. Both machines are scheduled to work alternate days, starting with M1 on Day 1. Due to quality checks, only 80% of M1's work and 90% of M2's work is accepted. Assuming the cycle continues until the entire batch (LCM of their working days) is accepted, in how many total days will the work be completed?",
    "options": [
      "17 days",
      "18 days",
      "19 days",
      "20 days"
    ],
    "correct": 0,
    "answer": "17 days",
    "solution": "Batch = LCM(18, 12) = 36 units; M1 does 2, M2 does 3 units a day.\nAccepted: M1 1.6, M2 2.7 units a day, so 4.3 units per 2-day cycle\nAfter 8 cycles (16 days): 34.4 units; day 17 (M1) adds 1.6 = 36\nTotal 17 days",
    "exam": "CGL - 27 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 521,
    "question": "Machine A and Machine B working together can print a batch of books in 12 hours. If Machine A works at half of its normal speed and Machine B operates at three times its normal speed, both together complete the same work in 8 hours. How long would it take Machine A, working at its normal speed alone, to print the entire batch?",
    "options": [
      "20 hrs",
      "18 hrs",
      "21 hrs",
      "24 hrs"
    ],
    "correct": 0,
    "answer": "20 hrs",
    "solution": "Let hourly rates be a and b: a + b = 1/12 and a/2 + 3b = 1/8\nSubstitute a = 1/12 − b: 1/24 + 5b/2 = 1/8 → b = 1/30\na = 1/12 − 1/30 = 1/20\nA alone takes 20 hours",
    "exam": "CGL - 28 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 522,
    "question": "Vrinda takes half of the time taken by Raunaq to finish a particular task. Raunaq takes thrice the time taken by Vrinda and Parul working together to complete the task. If Raunaq takes 4.5 days more than that taken by the three of them working together to complete the task, how many days are required by Parul to complete the task alone?",
    "options": [
      "7 days",
      "6 days",
      "5.5 days",
      "4.5 days"
    ],
    "correct": 1,
    "answer": "6 days",
    "solution": "Let Raunaq's daily rate be r; Vrinda's rate = 2r\nVrinda + Parul = 3r, so Parul's rate = r\nAll three = 4r, so they take T/4 where T is Raunaq's time\nT − T/4 = 4.5 → T = 6\nParul (same rate as Raunaq) takes 6 days",
    "exam": "CGL - 28 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 523,
    "question": "Ritesh can complete a piece of work in 20 days and Genelia can complete it in 30 days. They work on alternate days starting with Ritesh on the first day. However, on every third day of the overall working schedule, it is noticed that whoever is working on that day feels fatigued and works at exactly half of their normal efficiency. How many days will it take them to complete the work?",
    "options": [
      "25 days",
      "27.5 days",
      "28.5 days",
      "30 days"
    ],
    "correct": 2,
    "answer": "28.5 days",
    "solution": "Work = 60 units; Ritesh 3/day, Genelia 2/day\n6-day cycle: 3 + 2 + 1.5 + 2 + 3 + 1 = 12.5 units\n4 cycles (24 days) = 50 units; 10 left\nDays 25–28: 3 + 2 + 1.5 + 2 = 8.5, total 58.5\nDay 29: Ritesh needs 1.5 units = half a day → 28.5 days",
    "exam": "CGL - 28 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 524,
    "question": "Restorer M can clean an ancient fresco in 16 days, while restorer N can do it in 24 days. To avoid crowding the scaffolding, they decide to alternate working days, starting with restorer M on Day 1. How much time do they need to clean exactly 75% of the fresco?",
    "options": [
      "14 1/3 days",
      "14 1/2 days",
      "15 1/3 days",
      "15 3/4 days"
    ],
    "correct": 0,
    "answer": "14 1/3 days",
    "solution": "Total work = 48 units; M does 3/day, N does 2/day\n75% = 36 units; each 2-day cycle does 5 units\n7 cycles (14 days) = 35 units, 1 unit left\nDay 15 is M's: 1/3 day → 14 1/3 days",
    "exam": "CGL - 28 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 525,
    "question": "A and B can complete a piece of work in 15 days and 20 days respectively. They work on alternate days, starting with A. In how many days will the work be completed?",
    "options": [
      "12 days",
      "15 days",
      "25 days",
      "17 days"
    ],
    "correct": 3,
    "answer": "17 days",
    "solution": "Total work = 60 units; A does 4/day, B does 3/day\nEach 2-day cycle = 7 units; 8 cycles (16 days) = 56 units\nDay 17 (A) finishes the last 4 units\nTotal = 17 days",
    "exam": "CGL - 30 Sep 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 526,
    "question": "Sonia can do 1/3 of a work in 5 days, Tuktuk can do 2/5 of the same work in 10 days and Pamela can do 3/4 of the work in 15 days. They all start working together. After 3 days, Sonia leaves. Tuktuk and Pamela work together for another 2 days before Tuktuk leaves. Pamela then finishes the remaining work alone. For how many total days did Pamela work on the project?",
    "options": [
      "9",
      "10",
      "11",
      "12"
    ],
    "correct": 3,
    "answer": "12",
    "solution": "Full work: Sonia 15 days, Tuktuk 25 days, Pamela 20 days\nWork = 300 units; rates 20, 12, 15 per day\n3 days all: 141; next 2 days (T + P): 54; total 195\nPamela finishes 105 ÷ 15 = 7 days\nPamela worked 3 + 2 + 7 = 12 days",
    "exam": "CGL - 5 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 527,
    "question": "A and B are rivals. A is hired to do some work; A does the work while B destroys it. If A started at 2 pm and B started destroying at 3 pm, then the work finishes at 10 pm. Instead, if A started at 2 pm and B started destroying at 4 pm, then the work finishes at 6 pm. If B does not destroy at all, find the time (in minutes) that A alone would take to complete the work.",
    "options": [
      "120 minutes",
      "224 minutes",
      "144 minutes",
      "184 minutes"
    ],
    "correct": 2,
    "answer": "144 minutes",
    "solution": "Let hourly rates be a (A builds) and b (B destroys)\nCase 1: 8a − 7b = 1; Case 2: 4a − 2b = 1\nFrom case 2, b = (4a − 1)/2; substitute: 8a − 14a + 3.5 = 1 → a = 5/12\nA alone takes 12/5 h = 144 minutes",
    "exam": "CGL - 5 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 528,
    "question": "40 men can complete a job in 30 days. 60 men start the work and continue for x days. Then 20 men leave, and the remaining men complete the work in 9 days. Find the value of x.",
    "options": [
      "12",
      "13",
      "14",
      "15"
    ],
    "correct": 2,
    "answer": "14",
    "solution": "Total work = 40 × 30 = 1200 man-days\n60x + 40 × 9 = 1200\n60x = 840, so x = 14",
    "exam": "CGL - 5 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 529,
    "question": "A can complete a work in 10 days and B in 15 days. How long will it take them to finish the work if they work together?",
    "options": [
      "6 days",
      "7 days",
      "8 days",
      "9 days"
    ],
    "correct": 0,
    "answer": "6 days",
    "solution": "Together per day = 1/10 + 1/15 = (3 + 2)/30 = 1/6\nTime = 6 days",
    "exam": "CGL - 5 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 530,
    "question": "An expert potter can craft a batch of pottery in 24 hours, while his apprentice can do the same in 40 hours. They receive a large high-profile order of a batch from the owner of a hotel and decide to work on it together. However, a strict quality inspector is sent by the hotel owner at the exact end of every 4-hour joint shift. The inspector rejects exactly 20% of the pottery completed during those specific 4-hour shifts due to minor imperfections. Any final remaining items needed after the last shift are crafted under direct guidance with 0% defects. How many total hours will it take them to complete the order successfully?",
    "options": [
      "18.2 hrs",
      "17.4 hrs",
      "16.8 hrs",
      "15.5 hrs"
    ],
    "correct": 0,
    "answer": "18.2 hrs",
    "solution": "Joint rate = 1/24 + 1/40 = 1/15 batch per hour\nEach 4-hour shift: made 4/15, kept 80% = 3.2/15 batch\nAfter 4 shifts (16 h): 12.8/15 kept, 2.2/15 left\nAt 1/15 per hour with no defects that takes 2.2 h, total 18.2 h",
    "exam": "CGL - 6 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 531,
    "question": "A team of linguists is translating the text on an ancient monolith. Linguist A and linguist B working together can translate it in 12 days, linguist B and linguist C working together can do it in 15 days, while A and C working together can do it in 20 days. All three of them work together on the monolith for 6 days. Then, A and B are relocated to another site. How many more days will be required by C to finish the remaining task alone?",
    "options": [
      "20 days",
      "22 days",
      "24 days",
      "25 days"
    ],
    "correct": 2,
    "answer": "24 days",
    "solution": "2(A + B + C) = 1/12 + 1/15 + 1/20 = 12/60 = 1/5, so A + B + C = 1/10\nC = 1/10 − 1/12 = 1/60 per day\nIn 6 days 6/10 is done, 4/10 remains\nC needs (4/10) ÷ (1/60) = 24 days",
    "exam": "CGL - 6 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 532,
    "question": "A can complete a certain work alone in 10 days, while B can complete the same work in 5 days. They work together for 2 days, after which B leaves and C joins A. A and C then complete the remaining work in 3 days. Find the number of days C would take to complete 40% of the work if working alone.",
    "options": [
      "8 days",
      "10 days",
      "12 days",
      "16 days"
    ],
    "correct": 2,
    "answer": "12 days",
    "solution": "A + B in 2 days: 2 × (1/10 + 1/5) = 3/5; remaining = 2/5\nA in 3 days does 3/10, so C does 2/5 − 3/10 = 1/10 in 3 days\nC alone needs 30 days for the whole work\n40% of the work: 0.4 × 30 = 12 days",
    "exam": "CGL - 6 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 533,
    "question": "Three friends, namely Krish, John and Leena, can do a particular work with equal efficiency. Krish works 'x' hours a day for 'x' days and then stops working. Then, John works 'y' hours a day for 'y' days. Then, Leena works 16 hours a day for 16 days and finally the work gets completed. Now, Leena alone can complete the work in 29 days by working 16 hours each day. If Krish, John and Leena together start doing the work with their respective per day working hours as mentioned, in how many days will the work be done (approximately)? [Consider both 'x' and 'y' are integers]",
    "options": [
      "11",
      "13",
      "15",
      "16"
    ],
    "correct": 1,
    "answer": "13",
    "solution": "Total work = 29 × 16 = 464 hours\nx² + y² + 256 = 464, so x² + y² = 208 = 64 + 144: x, y = 8, 12\nTogether per day: 8 + 12 + 16 = 36 hours\nDays = 464 ÷ 36 ≈ 12.9 ≈ 13",
    "exam": "CGL - 6 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 534,
    "question": "A alone completes a work in 12 days. With the help of an assistant, the work is completed in 8 days. If total wages are ₹600, find the assistant's share.",
    "options": [
      "₹260",
      "₹140",
      "₹160",
      "₹200"
    ],
    "correct": 3,
    "answer": "₹200",
    "solution": "Assistant's rate = 1/8 − 1/12 = 1/24\nRatio of work A : assistant = 1/12 : 1/24 = 2 : 1\nAssistant's share = 600 × 1/3 = ₹200",
    "exam": "CGL - 6 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 535,
    "question": "A commercial property is to be painted. 60% of the total surface area is walls and 40% is ceilings. Painter E alone can paint all the walls in 6 hours, but would take 12 hours to paint all the ceilings. Painter F alone can paint all the ceilings in 4 hours, while painting the walls alone would take him 18 hours. They both start working together and divide the work in the optimal way according to their speeds. As soon as either painter finishes his initial task, he immediately starts helping the other to finish the remaining surface. How long will it take in total to paint the whole property?",
    "options": [
      "5.5 hours",
      "6 hours",
      "6.4 hours",
      "8 hours"
    ],
    "correct": 0,
    "answer": "5.5 hours",
    "solution": "Optimal split: E paints walls, F paints ceilings\nF finishes the ceilings in 4 hours; E has done 4/6 = 2/3 of the walls\nRemaining 1/3 of walls at combined rate 1/6 + 1/18 = 2/9 per hour → 1.5 hours\nTotal = 4 + 1.5 = 5.5 hours",
    "exam": "CGL - 8 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 536,
    "question": "Two software engineers, Naina and Kapil, are debugging a code block. Working independently, Naina can debug 10% of the code per hour and Kapil can debug 8% of the code per hour. However, when they work together in the same virtual environment, communication overhead reduces each one's individual efficiency by exactly 10%. If they work together for 2 hours, after which Kapil leaves, how much more time will Naina take to get a total of 40% of the code debugged?",
    "options": [
      "40 minutes",
      "42.8 minutes",
      "44.5 minutes",
      "45.6 minutes"
    ],
    "correct": 3,
    "answer": "45.6 minutes",
    "solution": "Together: 9% + 7.2% = 16.2% per hour, so 32.4% in 2 hours\nRemaining to reach 40% = 7.6%\nNaina alone at 10% per hour: 0.76 hour = 45.6 minutes",
    "exam": "CGL - 8 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 537,
    "question": "P, Q and R can complete a work in 12, 16 and 24 days respectively. They start working together, but P leaves after 3 days and Q leaves 2 days before the work is completed. In how many days will the work be completed?",
    "options": [
      "4 1/5 days",
      "5 2/5 days",
      "8 2/5 days",
      "9 1/5 days"
    ],
    "correct": 2,
    "answer": "8 2/5 days",
    "solution": "Total work = 48 units; P, Q, R do 4, 3, 2 units/day\nLet the work take T days: P works 3 days, Q works T − 2 days, R works T days\n12 + 3(T − 2) + 2T = 48\n5T = 42, so T = 8 2/5 days",
    "exam": "CGL - 8 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 538,
    "question": "Three workers A, B and C can complete a job in 12, 15 and 20 days respectively. All start working together; A leaves after 3 days, and B leaves two days after that. In how many days will C alone complete the remaining work?",
    "options": [
      "6 days",
      "7 days",
      "3 days 8 hours",
      "9 days"
    ],
    "correct": 2,
    "answer": "3 days 8 hours",
    "solution": "A works 3 days: 3/12 = 1/4\nB works 5 days: 5/15 = 1/3\nC in those 5 days: 5/20 = 1/4\nDone = 1/4 + 1/3 + 1/4 = 5/6; left = 1/6\nC needs 1/6 × 20 = 10/3 days = 3 days 8 hours",
    "exam": "CGL - 8 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 539,
    "question": "16 typists working 8 hours a day can type 172 pages in 6 days. How many typists will be required to type 215 pages in 4 days if they work 6 hours a day?",
    "options": [
      "40",
      "25",
      "35",
      "20"
    ],
    "correct": 0,
    "answer": "40",
    "solution": "M1 × H1 × D1 / W1 = M2 × H2 × D2 / W2\n16 × 8 × 6 / 172 = N × 6 × 4 / 215\nN = 16 × 48 × 215 / (172 × 24) = 40",
    "exam": "CGL - 9 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 540,
    "question": "Preeti and Avantika are two sisters whose mother asks them to arrange their wardrobe properly. Together the two sisters can finish the work in 6 days. However, if Preeti works at 25% less than her normal efficiency and Avantika works at 20% more than her normal efficiency, the same work is finished in 200/31 days. How long will Preeti alone take to arrange the whole wardrobe?",
    "options": [
      "12 days",
      "11 days",
      "10 days",
      "9 days"
    ],
    "correct": 2,
    "answer": "10 days",
    "solution": "Let daily work be p and a: p + a = 1/6\n0.75p + 1.2a = 31/200\nSubstituting a = 1/6 − p: 0.75p + 0.2 − 1.2p = 0.155\n0.45p = 0.045, so p = 1/10\nPreeti alone takes 10 days",
    "exam": "CGL - 9 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 541,
    "question": "P and Q can do a piece of work in 20 days and 30 days, respectively. They work together for 6 days, and then Q is replaced by R. If the rest of the work is completed by P and R in 8 more days, in how many days can R alone complete 60% of the work?",
    "options": [
      "34 days",
      "64 days",
      "48 days",
      "28 days"
    ],
    "correct": 2,
    "answer": "48 days",
    "solution": "P + Q in 6 days: 6 × (1/20 + 1/30) = 6 × 1/12 = 1/2.\nRemaining 1/2 done by P and R in 8 days; P does 8/20 = 2/5.\nR does 1/2 − 2/5 = 1/10 in 8 days, so R alone needs 80 days for the whole work.\n60% of the work = 0.6 × 80 = 48 days.",
    "exam": "CGL Tier II - 19 Jan 2026 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 542,
    "question": "X can complete a piece of work in 20 days and Y can complete the same work in 40 days. They work together for 4 days and then X leaves. In how many more days will Y finish the remaining work?",
    "options": [
      "12 days",
      "14 days",
      "28 days",
      "18 days"
    ],
    "correct": 2,
    "answer": "28 days",
    "solution": "Together per day = 1/20 + 1/40 = 3/40\nIn 4 days = 12/40; left = 28/40\nY alone: (28/40) ÷ (1/40) = 28 days",
    "exam": "CHSL - 13 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 543,
    "question": "A can complete a work in 15 days and B can complete the same work in 30 days. They work together for 6 days, after which B leaves. In how many more days will A complete the remaining work?",
    "options": [
      "4 days",
      "5 days",
      "6 days",
      "7 days"
    ],
    "correct": 2,
    "answer": "6 days",
    "solution": "Together per day = 1/15 + 1/30 = 1/10\nIn 6 days = 6/10; left = 4/10\nA alone: (4/10) × 15 = 6 days",
    "exam": "CHSL - 14 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 544,
    "question": "A can do a work in 24 days, B in 16 days. They start together, but after 4 days B leaves. In how many more days will A finish the remaining work?",
    "options": [
      "10 days",
      "12 days",
      "14 days",
      "16 days"
    ],
    "correct": 2,
    "answer": "14 days",
    "solution": "Together per day = 1/24 + 1/16 = 5/48\nIn 4 days = 20/48; left = 28/48\nA alone: (28/48) × 24 = 14 days",
    "exam": "CHSL - 14 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 545,
    "question": "A man and a boy together earn Rs. 960 as wages for 6 days of work. The efficiency of the man is three times that of the boy. What are the daily wages of the boy?",
    "options": [
      "Rs. 30",
      "Rs. 35",
      "Rs. 40",
      "Rs. 45"
    ],
    "correct": 2,
    "answer": "Rs. 40",
    "solution": "Daily wages together = 960/6 = 160\nMan : boy = 3 : 1\nBoy = 160 × 1/4 = Rs. 40",
    "exam": "CHSL - 15 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 546,
    "question": "M can finish the work in 20 days, and N can do the same work in 15 days. N worked for 10 days and left the job. In how many days will M alone finish the remaining work?",
    "options": [
      "20/3 days",
      "18/3 days",
      "23/4 days",
      "23/5 days"
    ],
    "correct": 0,
    "answer": "20/3 days",
    "solution": "N's work in 10 days = 10/15 = 2/3.\nRemaining = 1/3.\nM needs 1/3 × 20 = 20/3 days.",
    "exam": "CHSL - 15 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 547,
    "question": "Raj can finish a task in 18 days, and Sham can finish the same task in 27 days. They work together for 6 days. The rest of the task was finished by Raj and Tara in 3 days. How much time is required for Tara to finish this task alone?",
    "options": [
      "22 days",
      "10.8 days",
      "12 days",
      "15.6 days"
    ],
    "correct": 1,
    "answer": "10.8 days",
    "solution": "Total work = 54 units; Raj = 3/day, Sham = 2/day.\nIn 6 days: 5 × 6 = 30 units; left 24.\nRaj + Tara = 24 ÷ 3 = 8/day → Tara = 5/day.\nTara alone = 54 ÷ 5 = 10.8 days.",
    "exam": "CHSL - 15 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 548,
    "question": "P can do a certain work in the same time that Q and R together can do it. If P and Q together could do it in 8 days and R alone in 35 days, then P alone could do it in (approximate):",
    "options": [
      "12 days",
      "13 days",
      "16 days",
      "18 days"
    ],
    "correct": 1,
    "answer": "13 days",
    "solution": "P = Q + R, so P + Q + R = 2P.\nP + Q + R = 1/8 + 1/35 = 43/280.\nP = 43/560 → P alone takes 560/43 ≈ 13 days.",
    "exam": "CHSL - 15 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 549,
    "question": "M can complete the work in 10 days, N in 12 days, and O in 15 days. They work in the following manner: On the first day M works, on the second day N works, on the third day O works. The cycle repeats in the same order. In how many days will the work be completed?",
    "options": [
      "8 days",
      "10 days",
      "12 days",
      "14 days"
    ],
    "correct": 2,
    "answer": "12 days",
    "solution": "Total work = LCM(10, 12, 15) = 60 units.\nRates: M = 6, N = 5, O = 4; one 3-day cycle = 15 units.\n60 ÷ 15 = 4 cycles = 12 days.",
    "exam": "CHSL - 15 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 550,
    "question": "A piece of work is to be completed in 240 days. Due to strikes, only 75% of the days were actually worked. If the work done per working day remains constant, by what percentage should the daily work be increased to complete the work on time?",
    "options": [
      "25%",
      "30%",
      "33.33%",
      "40%"
    ],
    "correct": 2,
    "answer": "33.33%",
    "solution": "Working days = 75% of 240 = 180.\nDaily work must rise in the ratio 240 : 180 = 4 : 3.\nIncrease = 1/3 = 33.33%.",
    "exam": "CHSL - 17 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 551,
    "question": "A does 50% of the work in 12 days. He then calls in C, and they together finish the remaining work in 5 days. How long (approximate) would C alone take to do the whole work?",
    "options": [
      "24 days",
      "17 days",
      "18 days",
      "15 days"
    ],
    "correct": 1,
    "answer": "17 days",
    "solution": "A alone takes 24 days.\nA + C finish 1/2 in 5 days → A + C = 1/10 per day.\nC = 1/10 − 1/24 = 7/120 → 120/7 ≈ 17 days.",
    "exam": "CHSL - 18 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 552,
    "question": "If 6 workers can complete a task in 21 days, the time taken by 14 workers to complete the same task will be",
    "options": [
      "6 days",
      "7 days",
      "9 days",
      "10.5 days"
    ],
    "correct": 2,
    "answer": "9 days",
    "solution": "Total work = 6 × 21 = 126 worker-days.\nTime for 14 workers = 126 ÷ 14 = 9 days.",
    "exam": "CHSL - 18 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 553,
    "question": "C can complete a work in 6 days, while D can do it in 12 days. How many days will they take together?",
    "options": [
      "3 days",
      "4 days",
      "5 days",
      "6 days"
    ],
    "correct": 1,
    "answer": "4 days",
    "solution": "Together per day = 1/6 + 1/12 = 3/12 = 1/4\nTime = 4 days",
    "exam": "CHSL - 19 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 554,
    "question": "4 men and 6 boys can complete a work in 15 days, while 10 men and 20 boys can complete the same work in 5 days. In how many days will 10 men and 15 boys complete the work?",
    "options": [
      "5 days",
      "6 days",
      "4 days",
      "8 days"
    ],
    "correct": 1,
    "answer": "6 days",
    "solution": "15(4m + 6b) = 5(10m + 20b) → 60m + 90b = 50m + 100b → m = b\nWork = 15 × 10 = 150 boy-days\n10 men + 15 boys = 25 boys → 150 ÷ 25 = 6 days",
    "exam": "CHSL - 20 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 555,
    "question": "X and Y together do a piece of work in 12 days. Y alone does it in 20 days. How long will X take alone?",
    "options": [
      "25 days",
      "28 days",
      "30 days",
      "32 days"
    ],
    "correct": 2,
    "answer": "30 days",
    "solution": "X's one-day work = 1/12 − 1/20 = (5 − 3)/60 = 1/30\nX alone takes 30 days.",
    "exam": "CHSL - 21 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 556,
    "question": "P can do a job in 15 days, Q can do the same job in 10 days. How long will they take together?",
    "options": [
      "5 days",
      "6 days",
      "7 days",
      "8 days"
    ],
    "correct": 1,
    "answer": "6 days",
    "solution": "Combined one-day work = 1/15 + 1/10 = (2 + 3)/30 = 1/6\nTogether they take 6 days.",
    "exam": "CHSL - 21 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 557,
    "question": "A can do a piece of work in 18 days, while B can do it in 24 days. They work together for 6 days, after which A leaves. In how many more days will B complete the remaining work?",
    "options": [
      "8",
      "9",
      "10",
      "12"
    ],
    "correct": 2,
    "answer": "10",
    "solution": "Work in 6 days together = 6 × (1/18 + 1/24) = 6 × 7/72 = 7/12\nRemaining = 5/12\nB takes 5/12 × 24 = 10 days",
    "exam": "CHSL Tier II - 10 Apr 2026 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 558,
    "question": "Rani can complete a stitching order in 24 days. After working for 6 days, her sister joins her, and they finish it in 10 more days. In how many days can her sister alone complete the work?",
    "options": [
      "30",
      "24",
      "36",
      "48"
    ],
    "correct": 0,
    "answer": "30",
    "solution": "Rani's 6 days = 6/24 = 1/4; remaining 3/4 done together in 10 days\nTogether rate = 3/40 per day\nSister's rate = 3/40 − 1/24 = 1/30, so 30 days",
    "exam": "CPO - 11 Dec 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 559,
    "question": "A and B together can do a piece of work in 8 days. B and C can do it in 12 days, and C and A can do it in 16 days. In how many days can A alone do the work?",
    "options": [
      "19.2",
      "21",
      "24.5",
      "30"
    ],
    "correct": 0,
    "answer": "19.2",
    "solution": "2(A + B + C) = 1/8 + 1/12 + 1/16 = 13/48, so A + B + C = 13/96\nA = 13/96 − 1/12 (B + C) = 5/96\nA alone = 96/5 = 19.2 days",
    "exam": "CPO - 11 Dec 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 560,
    "question": "Prakash can do a job in 15 days. In how many days can Prakash and Jayesh together complete the job, if Jayesh is twice as fast as Prakash?",
    "options": [
      "6 days",
      "5 days",
      "10 days",
      "9 days"
    ],
    "correct": 1,
    "answer": "5 days",
    "solution": "Jayesh alone takes 15/2 = 7.5 days\nTogether rate = 1/15 + 2/15 = 3/15 = 1/5\nTime = 5 days",
    "exam": "CPO - 11 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 561,
    "question": "A and B together can do a piece of work in 20 days. A worked for 15 days and left. B finished the remaining work alone in 42 days. In how many days could B finish the whole work alone?",
    "options": [
      "80",
      "90",
      "108",
      "99"
    ],
    "correct": 2,
    "answer": "108",
    "solution": "Let rates be a and b, with a + b = 1/20\nA works 15 days, then B works 42 days: 15a + 42b = 1\n15(a + b) + 27b = 1 → 15/20 + 27b = 1 → b = 1/108\nB alone = 108 days",
    "exam": "CPO - 11 Dec 2025 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 562,
    "question": "A and B can complete a task in 12 days together. A is 25% more efficient than B. What percentage of the work is done by A alone?",
    "options": [
      "55.56%",
      "60.6%",
      "62.5%",
      "66.66%"
    ],
    "correct": 0,
    "answer": "55.56%",
    "solution": "Efficiency A : B = 125 : 100 = 5 : 4\nWorking together, work splits in the ratio 5 : 4.\nA's share = 5/9 ≈ 55.56%",
    "exam": "CPO - 11 Dec 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 563,
    "question": "A, B, and C together can complete a task in 10 days. A alone takes 20 days, and B alone takes 30 days. How long will C alone take?",
    "options": [
      "40 days",
      "45 days",
      "50 days",
      "60 days"
    ],
    "correct": 3,
    "answer": "60 days",
    "solution": "C's one-day work = 1/10 − 1/20 − 1/30\n= (6 − 3 − 2)/60 = 1/60\nC alone takes 60 days",
    "exam": "CPO - 11 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 564,
    "question": "X can complete a work in 2 days and Y in 4 days. How long will it take them to finish the work if they work together?",
    "options": [
      "1/2 days",
      "4/3 days",
      "3/4 days",
      "4/7 days"
    ],
    "correct": 1,
    "answer": "4/3 days",
    "solution": "Combined work per day = 1/2 + 1/4 = 3/4\nTime = 4/3 days",
    "exam": "CPO - 12 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 565,
    "question": "A small construction firm has 6 workers who can complete a road patching job in 8 days. If 4 more workers are added, how many days will they take to finish the same work?",
    "options": [
      "7 days",
      "6.5 days",
      "5 days",
      "4.8 days"
    ],
    "correct": 3,
    "answer": "4.8 days",
    "solution": "Total work = 6 × 8 = 48 worker-days\nWorkers now = 10\nDays = 48/10 = 4.8",
    "exam": "CPO - 12 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 566,
    "question": "5 men or 8 women can do a job in 12 days. In how many days will 10 men and 4 women together complete the same job?",
    "options": [
      "4 days",
      "4.8 days",
      "5 days",
      "7.5 days"
    ],
    "correct": 1,
    "answer": "4.8 days",
    "solution": "5 men = 8 women, so 1 man = 8/5 women\n10 men + 4 women = 16 + 4 = 20 women\nWork = 8 × 12 = 96 woman-days\nDays = 96/20 = 4.8",
    "exam": "CPO - 12 Dec 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 567,
    "question": "Raju and Pintu together can clean a garden in 10 hours. If Raju alone can do it in 15 hours, how many hours will Pintu alone take?",
    "options": [
      "20 hours",
      "30 hours",
      "25 hours",
      "40 hours"
    ],
    "correct": 1,
    "answer": "30 hours",
    "solution": "Pintu's rate = 1/10 − 1/15 = (3 − 2)/30 = 1/30\nPintu alone takes 30 hours",
    "exam": "CPO - 12 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 568,
    "question": "A and B together can complete a railway sleeper alignment in 10 days. B alone can do it in 15 days. In how many days can A alone complete the work?",
    "options": [
      "20",
      "25",
      "30",
      "40"
    ],
    "correct": 2,
    "answer": "30",
    "solution": "A's rate = 1/10 − 1/15 = 1/30\nA alone takes 30 days",
    "exam": "CPO - 12 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 569,
    "question": "A job can be done by 18 women in 10 days. After working for 4 days, 6 women leave. How many more days will the remaining women take to finish the job?",
    "options": [
      "6",
      "9",
      "8",
      "7"
    ],
    "correct": 1,
    "answer": "9",
    "solution": "Total work = 18 × 10 = 180 woman-days\nDone in 4 days = 18 × 4 = 72\nRemaining 108 by 12 women = 108 ÷ 12 = 9 days",
    "exam": "CPO - 12 Dec 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 570,
    "question": "20 girls can complete a work in 16 days. 16 boys can complete the same work in 15 days. What is the ratio between the capacity of a boy and a girl?",
    "options": [
      "2:3",
      "3:2",
      "4:3",
      "3:4"
    ],
    "correct": 2,
    "answer": "4:3",
    "solution": "20 × 16 girl-days = 16 × 15 boy-days\n320 G = 240 B\nB : G = 320 : 240 = 4 : 3",
    "exam": "CPO - 12 Dec 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 571,
    "question": "If A works twice as fast as B, and A can complete a task in 10 days, how many days will it take for B to complete the task?",
    "options": [
      "50 days",
      "40 days",
      "30 days",
      "20 days"
    ],
    "correct": 3,
    "answer": "20 days",
    "solution": "B is half as fast as A, so B takes twice as long.\n10 × 2 = 20 days",
    "exam": "CPO - 9 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 572,
    "question": "A and B can do a piece of work in 25 days and 30 days, respectively. They worked together for 6 days, after while B was replaced by P and the work was finished in the next 8 days. How long will P alone take to complete the same work?",
    "options": [
      "25 3/4 days",
      "15 1/2 days",
      "33 1/3 days",
      "30 2/5 days"
    ],
    "correct": 2,
    "answer": "33 1/3 days",
    "solution": "Take work = 150 units: A = 6/day, B = 5/day\n6 days together = 66 units, 84 units left\nA + P = 84 ÷ 8 = 10.5/day, so P = 4.5/day\nP alone = 150 ÷ 4.5 = 33 1/3 days",
    "exam": "GD Con - 10 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 573,
    "question": "A, B and C can complete a piece of work in 12, 20 and 15 days, respectively. A, B and C will complete the work while working on alternate days. C works on the 1st day, B works on the 2nd day and A works on the 3rd day and so on. In how many days will the work get complete?",
    "options": [
      "24",
      "15",
      "30",
      "12"
    ],
    "correct": 1,
    "answer": "15",
    "solution": "Work = 60 units: A = 5, B = 3, C = 4 per day\nOne 3-day cycle = 12 units\n60 ÷ 12 = 5 cycles = 15 days",
    "exam": "GD Con - 10 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 574,
    "question": "P and Q can complete a piece of work in 28 days and 35 days, respectively. P begins to do the work and they work alternatively one at a time for one day each. In how many days will the whole work be completed?",
    "options": [
      "31",
      "27",
      "18",
      "21"
    ],
    "correct": 0,
    "answer": "31",
    "solution": "Work = 140 units: P = 5, Q = 4 per day\nEvery 2 days = 9 units; 15 cycles (30 days) = 135 units\nDay 31: P does the last 5 units\nTotal = 31 days",
    "exam": "GD Con - 10 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 575,
    "question": "Ram, Ravi and Reena can do a piece of work in 16, 20 and 24 days, respectively. They began the work together but Ravi left the work 5 days before the completion of the work. In how much time did they finish the work together?",
    "options": [
      "10 5/34 days",
      "11 6/37 days",
      "8 4/37 days",
      "12 5/48 days"
    ],
    "correct": 2,
    "answer": "8 4/37 days",
    "solution": "Let the work take t days; Ravi works t − 5 days.\nt/16 + (t − 5)/20 + t/24 = 1.\nMultiply by 240: 15t + 12t − 60 + 10t = 240.\n37t = 300, so t = 8 4/37 days.",
    "exam": "GD Con - 11 Feb 2025 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 576,
    "question": "Sanjay and Tannu working separately can do a piece of work in 6 and 20 days, respectively. If they work for an alternate day, Tannu beginning, in how many days will the work be completed?",
    "options": [
      "9.5",
      "10.5",
      "11.5",
      "8.5"
    ],
    "correct": 0,
    "answer": "9.5",
    "solution": "Let work = 60 units. Sanjay does 10/day, Tannu 3/day.\nEach 2-day cycle (Tannu, Sanjay) = 13 units.\n4 cycles = 8 days, 52 units; 8 units left.\nDay 9 Tannu does 3, leaving 5; Sanjay needs 5/10 = 0.5 day.\nTotal = 9.5 days.",
    "exam": "GD Con - 11 Feb 2025 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 577,
    "question": "A can do a piece of work in 15 days and B can do it in 24 days. If they do the work alternately, in how many days will they finish the work, provided that A begins the work?",
    "options": [
      "18 1/4",
      "18 3/8",
      "17",
      "17 2/5"
    ],
    "correct": 1,
    "answer": "18 3/8",
    "solution": "Work = 120 units; A does 8/day, B does 5/day.\nEach 2-day cycle = 13 units; 9 cycles = 18 days, 117 units.\n3 units left; A needs 3/8 day.\nTotal = 18 3/8 days.",
    "exam": "GD Con - 11 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 578,
    "question": "P and Q can do a piece of work in 10 and 6 days, respectively, while R can destroy the same work in 15 days. If P and Q work on 1st day, R works on 2nd and so on. They follow the same pattern until the work gets completed. How many days will it take for the work to be completed the first time?",
    "options": [
      "8 3/4",
      "9 1/2",
      "8 1/2",
      "9 3/4"
    ],
    "correct": 0,
    "answer": "8 3/4",
    "solution": "Total work = LCM(10, 6, 15) = 30 units; P = 3, Q = 5, R = −2 per day.\nEvery 2 days: +8 − 2 = 6 units. After 6 days: 18 units.\nDay 7: 26 units; day 8: 24 units.\nDay 9: 6 more units needed at 8 per day = 3/4 day.\nTotal = 8 3/4 days",
    "exam": "GD Con - 12 Feb 2025 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 579,
    "question": "Suraj completes 1/12 of a work in nine days. At this rate, how many more days will he take to complete the work?",
    "options": [
      "90",
      "108",
      "81",
      "99"
    ],
    "correct": 3,
    "answer": "99",
    "solution": "Whole work = 9 × 12 = 108 days\nRemaining = 108 − 9 = 99 days",
    "exam": "GD Con - 12 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 580,
    "question": "A team of 20 people can complete a work in 15 days. After working for 6 days, 10 workers leave. How many additional days will it take for the remaining workers to finish the work?",
    "options": [
      "18",
      "17",
      "15",
      "16"
    ],
    "correct": 0,
    "answer": "18",
    "solution": "Remaining work = 20 × 9 = 180 man-days\nWith 10 workers: 180 ÷ 10 = 18 days",
    "exam": "GD Con - 12 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 581,
    "question": "A and B working separately can finish a work in 18 days and 24 days, respectively. A begins the work and works for two consecutive days, while B works on the 3rd day. This pattern is continued till the work is completed. In how many days will the work be completed?",
    "options": [
      "14 3/5",
      "16 2/3",
      "23 2/3",
      "19 1/2"
    ],
    "correct": 3,
    "answer": "19 1/2",
    "solution": "Total work = 72 units; A = 4/day, B = 3/day\nEach 3-day cycle = 4 + 4 + 3 = 11 units\n6 cycles (18 days) = 66 units; 6 left\nDay 19: A does 4; day 20: A needs 2 more = 1/2 day\nTotal = 19 1/2 days",
    "exam": "GD Con - 12 Feb 2025 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 582,
    "question": "A and B can do a piece of work in 28 days; B and C can do the same work in 18 days and A, B and C together can do it in 16 days. The time required (in days) to finish the work by A and C is:",
    "options": [
      "29 11/17",
      "25 11/13",
      "23 11/15",
      "27 13/19"
    ],
    "correct": 0,
    "answer": "29 11/17",
    "solution": "A = 1/16 − 1/18 = 1/144 per day\nC = 1/16 − 1/28 = 3/112 per day\nA + C = 7/1008 + 27/1008 = 34/1008\nTime = 1008/34 = 29 11/17 days",
    "exam": "GD Con - 13 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 583,
    "question": "A, B and C working separately can do a piece of work in 5, 8 and 6 days, respectively. If they all work together and earn ₹22,774 for the whole work, then find the difference between the shares of B and C.",
    "options": [
      "₹1,930",
      "₹1,560",
      "₹1,840",
      "₹2,010"
    ],
    "correct": 0,
    "answer": "₹1,930",
    "solution": "Shares are in ratio of efficiency 1/5 : 1/8 : 1/6 = 24 : 15 : 20\nOne part = 22774 ÷ 59 = ₹386\nC − B = (20 − 15) × 386 = ₹1930",
    "exam": "GD Con - 13 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 584,
    "question": "80 men can construct a small footpath in 100 days. How many more men should be employed if the job is to be finished in 25 days?",
    "options": [
      "250",
      "220",
      "210",
      "240"
    ],
    "correct": 3,
    "answer": "240",
    "solution": "Total work = 80 × 100 = 8000 man-days\nMen needed for 25 days = 8000 ÷ 25 = 320\nExtra men = 320 − 80 = 240",
    "exam": "GD Con - 13 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 585,
    "question": "Fifty-four men can complete a work in 48 days. After 8 days of working, thirty-six more men joined them. How many days will they now take to complete the remaining work?",
    "options": [
      "24",
      "20",
      "32",
      "28"
    ],
    "correct": 0,
    "answer": "24",
    "solution": "Remaining work = 54 × (48 − 8) = 2160 man-days\nMen now = 54 + 36 = 90\nDays = 2160 ÷ 90 = 24",
    "exam": "GD Con - 13 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 586,
    "question": "A, B, C and D, working separately, can do a piece of work in 5 days, 6 days, 8 days and 10 days, respectively. In how many days can A and B complete the work together, if they are assisted by C and D on alternate days, starting with C?",
    "options": [
      "3 4/25 days",
      "1 7/68 days",
      "2 5/59 days",
      "4 5/27 days"
    ],
    "correct": 2,
    "answer": "2 5/59 days",
    "solution": "Total work = 120 units; A = 24, B = 20, C = 15, D = 12 per day\nDay 1 (A+B+C) = 59, Day 2 (A+B+D) = 56 → 115 in 2 days\nRemaining 5 units on day 3 at 59 per day = 5/59 day\nTotal = 2 5/59 days",
    "exam": "GD Con - 13 Feb 2025 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 587,
    "question": "To do a certain work, Q and R work on alternate days, with Q beginning the work on the first day. Q can finish the work alone in 56 days. If the work gets completed in 37.5 days, then R alone can finish half of the same work in:",
    "options": [
      "28 days",
      "21 days",
      "14 days",
      "7 days"
    ],
    "correct": 2,
    "answer": "14 days",
    "solution": "In 37.5 days Q works on days 1, 3, …, 37 = 19 days; R works 18 days plus half of day 38 = 18.5 days\nQ's share = 19/56, so R's share = 37/56\nR's rate = (37/56) ÷ 18.5 = 1/28 per day\nHalf the work takes R 14 days",
    "exam": "GD Con - 17 Feb 2025 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 588,
    "question": "A and B can do a piece of work in 18 days, B and C can do the same work in 32 days and A and C can do the same in 52 days. The time taken by A, B and C together to do the work is:",
    "options": [
      "18 342/397 days",
      "17 341/397 days",
      "15 339/397 days",
      "16 340/397 days"
    ],
    "correct": 0,
    "answer": "18 342/397 days",
    "solution": "2(A + B + C) = 1/18 + 1/32 + 1/52 = (208 + 117 + 72)/3744 = 397/3744\nA + B + C = 397/7488 per day\nTime = 7488/397 = 18 342/397 days",
    "exam": "GD Con - 17 Feb 2025 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 589,
    "question": "A, B and C can do a piece of work in 15 days, 30 days and 40 days, respectively. A starts working on the first day, A and B works on the second day and A and C works on the third day. This pattern is repeated till the work gets completed. In how many days will the work be over?",
    "options": [
      "11 7/11",
      "13 1/4",
      "12 2/5",
      "8 3/5"
    ],
    "correct": 0,
    "answer": "11 7/11",
    "solution": "Total work = 120 units; A = 8, B = 4, C = 3 units/day\nOne 3-day cycle = 8 + 12 + 11 = 31 units\n3 cycles (9 days) = 93 units; left 27\nDay 10: 8 (19 left), day 11: 12 (7 left), then A + C need 7/11 day\nTotal = 11 7/11 days",
    "exam": "GD Con - 17 Feb 2025 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 590,
    "question": "A can complete a task in 16 days, and B can complete the same task in 24 days. If A and B work on alternate days starting with A, in how many days will the task be completed?",
    "options": [
      "20",
      "17",
      "18",
      "19"
    ],
    "correct": 3,
    "answer": "19",
    "solution": "Total work = LCM(16, 24) = 48 units; A = 3/day, B = 2/day\nEvery 2 days: 5 units\n9 cycles (18 days) = 45 units, 3 units left\nDay 19 is A's turn and A does exactly 3 units\nTotal = 19 days",
    "exam": "GD Con - 18 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 591,
    "question": "A, B and C can do a piece of work in 22 days, 24 days and 33 days, respectively. In how many days will the work be finished if, A works on the 1st day, C works on the 2nd day, B works on the 3rd day, A works on the 4th day and so on?",
    "options": [
      "24",
      "28 1/3",
      "25 1/2",
      "22 2/3"
    ],
    "correct": 2,
    "answer": "25 1/2",
    "solution": "Total = LCM(22, 24, 33) = 264 units; A = 12, B = 11, C = 8 per day\nEach 3-day cycle = 31 units; 8 cycles (24 days) = 248 units\nDay 25 (A): 12 units → 4 left\nDay 26 (C): 4/8 = 1/2 day\nTotal = 25 1/2 days",
    "exam": "GD Con - 18 Feb 2025 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 592,
    "question": "Avi can finish a piece of work in 6 days, Avni can finish it in 8 days, Aarti can do it in 12 days and Reeta can do it in 16 days. They all decided to work one by one, Avi starts the work and works for one-fourth of a day, then Avni works for one-fourth of a day, then Aarti works for one-fourth of a day and then Reeta works for the remaining one-fourth of a day. The cycle is repeated till the work finished. Who was working when the work finished?",
    "options": [
      "Aarti",
      "Reeta",
      "Avi",
      "Avni"
    ],
    "correct": 2,
    "answer": "Avi",
    "solution": "Total = LCM(6, 8, 12, 16) = 48 units; per day: 8, 6, 4, 3\nIn a quarter day: 2 + 1.5 + 1 + 0.75 = 5.25 units per full cycle\n9 cycles = 47.25 units, 0.75 unit left\nAvi starts the next cycle and can do 2 units, so Avi finishes",
    "exam": "GD Con - 18 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 593,
    "question": "M alone can finish a work in 40 days. N alone can finish the same work in 80 days. Both work together. What percentage of the total work will be finished in 8 days?",
    "options": [
      "28",
      "30",
      "32",
      "34"
    ],
    "correct": 1,
    "answer": "30",
    "solution": "Combined rate = 1/40 + 1/80 = 3/80 per day\nIn 8 days: 8 × 3/80 = 3/10 = 30%",
    "exam": "GD Con - 18 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 594,
    "question": "P and Q together can finish a work in 9 days. R alone can finish the same work in 18 days. In how many days can P, Q and R together finish 1/6 of the same work?",
    "options": [
      "1",
      "0.5",
      "1.5",
      "1.2"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "P + Q + R = 1/9 + 1/18 = 1/6 per day\nThey finish 1/6 of the work in 1 day",
    "exam": "GD Con - 18 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 595,
    "question": "A can finish a work in 16 days, and B can do the same work in 12 days. With the help of C, they completed the work in 4 days. In how many days can C alone do the same work?",
    "options": [
      "48/7",
      "48/5",
      "38/7",
      "43/7"
    ],
    "correct": 1,
    "answer": "48/5",
    "solution": "C's rate = 1/4 − 1/16 − 1/12\n= (12 − 3 − 4)/48 = 5/48\nC alone takes 48/5 days",
    "exam": "GD Con - 19 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 596,
    "question": "P, Q, R and S can complete a piece of work in 25 days, 30 days, 36 days and 40 days, respectively. They work on a rotation basis with Q working on the first day, S on the second day, P on the third day and R on the fourth day, then again Q on the fifth day and so on. In how much time will the work be completed?",
    "options": [
      "29 4/27 days",
      "31 17/25 days",
      "23 11/15 days",
      "26 7/30 days"
    ],
    "correct": 1,
    "answer": "31 17/25 days",
    "solution": "Total work = 1800 units; P = 72, Q = 60, R = 50, S = 45 per day\nOne 4-day cycle = 227 units; 7 cycles (28 days) = 1589, left 211\nDay 29 Q: 151 left; day 30 S: 106 left; day 31 P: 34 left\nR needs 34/50 = 17/25 day → total 31 17/25 days",
    "exam": "GD Con - 19 Feb 2025 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 597,
    "question": "X can do a job in 20 days, Y in 30 days and Z in 36 days. Y and Z begin the work but have to leave after 5 days. How many complete number of days will X take to finish the remaining job?",
    "options": [
      "14",
      "12",
      "15",
      "13"
    ],
    "correct": 0,
    "answer": "14",
    "solution": "Y + Z per day = 1/30 + 1/36 = 11/180\nIn 5 days: 55/180 = 11/36 done, 25/36 left\nX needs 25/36 × 20 = 13.9 days\nSo X needs 14 complete days.",
    "exam": "GD Con - 19 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 598,
    "question": "A is twice as efficient as B. A and B together can complete a work in 24 days. In how many days will B alone complete the same work?",
    "options": [
      "66",
      "68",
      "70",
      "72"
    ],
    "correct": 3,
    "answer": "72",
    "solution": "Efficiency A : B = 2 : 1, total 3 units/day\nWork = 3 × 24 = 72 units\nB alone = 72 ÷ 1 = 72 days",
    "exam": "GD Con - 19 May 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 599,
    "question": "R, M and T work for 6 days, 8 days and 10 days respectively. Together they receive ₹760 for their work. The ratio of one day's work of R, M and T is 2 : 3 : 4 respectively. How much money (in ₹) does M get?",
    "options": [
      "220",
      "230",
      "240",
      "235"
    ],
    "correct": 2,
    "answer": "240",
    "solution": "Work shares: R = 2 × 6 = 12, M = 3 × 8 = 24, T = 4 × 10 = 40\nTotal = 76\nM gets 24/76 × 760 = ₹240",
    "exam": "GD Con - 19 May 2026 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 600,
    "question": "15 men can complete a work in 40 days. How many men can complete (1/2) of the same work in 20 days?",
    "options": [
      "15",
      "14",
      "12",
      "10"
    ],
    "correct": 0,
    "answer": "15",
    "solution": "Total work = 15 × 40 = 600 man-days\nHalf work = 300 man-days\nMen = 300 ÷ 20 = 15",
    "exam": "GD Con - 19 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 601,
    "question": "M and R together can do a work in 8 days. R and P together can do the same work in 6 days. P and M together can do the same work in 12 days. Working together, what part of the work can they complete in 3 days?",
    "options": [
      "7/16",
      "9/16",
      "11/16",
      "13/16"
    ],
    "correct": 1,
    "answer": "9/16",
    "solution": "2(M + R + P) = 1/8 + 1/6 + 1/12 = 9/24\nM + R + P = 9/48 = 3/16 per day\nIn 3 days = 9/16",
    "exam": "GD Con - 19 May 2026 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 602,
    "question": "A and B can finish a work in 20 days while B and C can do it in 36 days. A started the work, worked for 5 days, then B worked for 10 days and the remaining work was finished by C in 15 days. In how many days could C alone have finished the whole work?",
    "options": [
      "16 4/11",
      "15 8/11",
      "16 8/11",
      "15 4/11"
    ],
    "correct": 0,
    "answer": "16 4/11",
    "solution": "5A + 10B + 15C = 1 can be written as 5(A + B) + 5(B + C) + 10C = 1\n5/20 + 5/36 + 10C = 1\n7/18 + 10C = 1, so C = 11/180\nC alone takes 180/11 = 16 4/11 days",
    "exam": "GD Con - 20 Feb 2025 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 603,
    "question": "One-third of a work is finished in four days by P and one-fourth of the same work is finished in six days by Q. P and Q together work for six days and the rest of the work is finished by R in two days. R alone can finish the whole work in _____ days.",
    "options": [
      "9",
      "6",
      "12",
      "8"
    ],
    "correct": 3,
    "answer": "8",
    "solution": "P alone takes 12 days, Q alone takes 24 days\nIn 6 days together: 6 × (1/12 + 1/24) = 3/4\nR does the remaining 1/4 in 2 days\nR alone takes 8 days",
    "exam": "GD Con - 20 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 604,
    "question": "Ajit and Bimal can do a piece of work in 5 and 8 days, respectively, while Chandan can destroy the same work in 12 days. Ajit works on the 1st day, Bimal works on the 2nd day, Chandan works on the 3rd day and so on. They follow the same pattern until the work gets completed. How many days will it take for the work to be completed the first time?",
    "options": [
      "9 4/5",
      "10 3/5",
      "10 2/5",
      "9 1/8"
    ],
    "correct": 1,
    "answer": "10 3/5",
    "solution": "Take total work = 120 units: Ajit 24/day, Bimal 15/day, Chandan −10/day\nOne 3-day cycle = 24 + 15 − 10 = 29 units\nAfter 9 days: 87 units; day 10 (Ajit): 111 units\nRemaining 9 units by Bimal take 9/15 = 3/5 day\nTotal = 10 3/5 days",
    "exam": "GD Con - 21 Feb 2025 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 605,
    "question": "Parth, Rizwan and Sangeeta can do a piece of work in 40, 60 and 80 days, respectively. In how many days can Parth do the work if he is assisted by Rizwan and Sangeeta on every third day?",
    "options": [
      "28 4/5",
      "29 4/5",
      "28 3/13",
      "29 3/13"
    ],
    "correct": 3,
    "answer": "29 3/13",
    "solution": "Total work = 240 units: Parth 6/day, Rizwan 4/day, Sangeeta 3/day\n3-day cycle = 6 + 6 + 13 = 25 units\n9 cycles (27 days) = 225 units; days 28 and 29 add 12, total 237\nRemaining 3 units on day 30 (all three, 13/day) take 3/13 day\nTotal = 29 3/13 days",
    "exam": "GD Con - 21 Feb 2025 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 606,
    "question": "Pinki, Chinki and Reema started a work and Reema left after 4 days when 46% of the work is completed and then work got completed in 9 more days. In how many days can Reema alone complete the work?",
    "options": [
      "18 2/11",
      "18 4/11",
      "18 9/11",
      "18 7/11"
    ],
    "correct": 0,
    "answer": "18 2/11",
    "solution": "Pinki + Chinki do the remaining 54% in 9 days: 6% per day\nAll three do 46% in 4 days: 11.5% per day\nReema = 11.5 − 6 = 5.5% per day\nReema alone = 100 ÷ 5.5 = 18 2/11 days",
    "exam": "GD Con - 21 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 607,
    "question": "A, B, C and D can do a piece of work separately in 30 days, 33 days, 36 days and 44 days, respectively. In how many days can A and B together complete the work, if A and B together are assisted by C and D on alternate two-two days starting with C for first two days, then D on next two days and again C on next two days and so on?",
    "options": [
      "6 7/24 days",
      "8 5/36 days",
      "11 13/57 days",
      "5 5/11 days"
    ],
    "correct": 2,
    "answer": "11 13/57 days",
    "solution": "Total work = LCM = 1980 units: A 66, B 60, C 55, D 45 per day\nA+B+C = 181/day, A+B+D = 171/day\n4-day cycle = 2 × 181 + 2 × 171 = 704; 8 days give 1408\nDays 9–10 (with C): 1770; day 11 (with D): 1941\nRemaining 39 units take 39/171 = 13/57 day, total 11 13/57 days",
    "exam": "GD Con - 25 Feb 2025 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 608,
    "question": "To finish a work in 8 days, 10 men are required, or 15 women are required. If 'x' men and 'y' women are required to finish the work in 12 days, then which of the following equations is correct?",
    "options": [
      "3x + 2y = 20",
      "2x + 3y = 30",
      "2x + 3y = 20",
      "3x + 2y = 30"
    ],
    "correct": 0,
    "answer": "3x + 2y = 20",
    "solution": "Work = 80 man-days = 120 woman-days\nIn 12 days: 12x/80 + 12y/120 = 1\n3x/20 + y/10 = 1\nMultiply by 20: 3x + 2y = 20",
    "exam": "GD Con - 25 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 609,
    "question": "A and B can finish a piece of work in 15 days and 20 days, respectively. If A and B work on alternate days, how many days will it take to complete the work (A starts the work)?",
    "options": [
      "16",
      "20",
      "17.5",
      "17"
    ],
    "correct": 3,
    "answer": "17",
    "solution": "Total work = 60 units; A does 4/day, B does 3/day\nEvery 2 days = 7 units; 8 pairs (16 days) = 56 units\nRemaining 4 units done by A on day 17\nTotal = 17 days",
    "exam": "GD Con - 25 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 610,
    "question": "R completed 5/8 of a work on the first day. On the second day he completed 1/3 of the remaining work. Now the remaining work is 10 units. What is the total work (in units)?",
    "options": [
      "35",
      "38",
      "40",
      "45"
    ],
    "correct": 2,
    "answer": "40",
    "solution": "Left after day 1 = 3/8\nDay 2 does 1/3 × 3/8 = 1/8, leaving 2/8 = 1/4\n1/4 of total = 10 units\nTotal = 40 units",
    "exam": "GD Con - 26 May 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 611,
    "question": "A and B were engaged for a work. A worked for 4 days and B worked for 6 days. The work done per day by A and B is 3 units and 2 units respectively. A and B got a total wage of ₹5400. What are the shares (in ₹) of A and B respectively?",
    "options": [
      "2700, 2700",
      "2800, 2600",
      "2600, 2800",
      "2500, 2900"
    ],
    "correct": 0,
    "answer": "2700, 2700",
    "solution": "Work by A = 4 × 3 = 12 units, by B = 6 × 2 = 12 units\nWages are shared in ratio 12 : 12 = 1 : 1\nEach gets 5400 ÷ 2 = ₹2700",
    "exam": "GD Con - 26 May 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 612,
    "question": "R alone can complete a work in 32 days. S alone can complete the same work in 40 days. They work together for 8 days. What part of total work is completed?",
    "options": [
      "7/20",
      "8/20",
      "9/20",
      "11/20"
    ],
    "correct": 2,
    "answer": "9/20",
    "solution": "One day's work together = 1/32 + 1/40 = 9/160\nIn 8 days = 8 × 9/160 = 9/20",
    "exam": "GD Con - 28 Apr 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 613,
    "question": "18 persons can do a work in 45 days. They are joined by 12 more persons. In how much time can this work be completed now?",
    "options": [
      "26 days",
      "27 days",
      "28 days",
      "29 days"
    ],
    "correct": 1,
    "answer": "27 days",
    "solution": "Total work = 18 × 45 = 810 person-days\nNow 18 + 12 = 30 persons\nTime = 810 ÷ 30 = 27 days",
    "exam": "GD Con - 28 Apr 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 614,
    "question": "R alone can complete a work in 40 days. S alone can complete the same work in 50 days. They work together for 10 days. What part of total work is completed?",
    "options": [
      "8/20",
      "9/20",
      "10/20",
      "11/20"
    ],
    "correct": 1,
    "answer": "9/20",
    "solution": "One day's work together = 1/40 + 1/50 = 9/200\nIn 10 days = 90/200 = 9/20",
    "exam": "GD Con - 28 Apr 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 615,
    "question": "M and R together can do a work in 8 days. R and P together can do the same work in 6 days. P and M together can do the same work in 12 days. In how many days can P alone do the same work?",
    "options": [
      "16",
      "18",
      "24",
      "20"
    ],
    "correct": 0,
    "answer": "16",
    "solution": "2(M + R + P) = 1/8 + 1/6 + 1/12 = 9/24\nM + R + P = 9/48 = 3/16\nP = 3/16 − 1/8 = 1/16, so P takes 16 days",
    "exam": "GD Con - 28 Apr 2026 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 616,
    "question": "A, B and C together can complete a work in 18 days. A and B together can complete the same work in 24 days. C alone can complete the same work in how many days?",
    "options": [
      "72",
      "69",
      "66",
      "62"
    ],
    "correct": 0,
    "answer": "72",
    "solution": "C's one day work = 1/18 − 1/24\n= (4 − 3)/72 = 1/72\nC alone takes 72 days",
    "exam": "GD Con - 28 Apr 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 617,
    "question": "X alone can do a work in 12 days. Y alone can do the same work in 18 days. Z alone can do the same work in 36 days. All three together complete the work. Wages received by X out of total wages received by X, Y and Z are Rs. 4800. What is the absolute difference (in Rs.) between the total wages of Y and Z and total wages of X and Z?",
    "options": [
      "1400",
      "1500",
      "1700",
      "1600"
    ],
    "correct": 3,
    "answer": "1600",
    "solution": "Take total work = 36 units; X, Y, Z do 3, 2, 1 units per day\nWages share in ratio 3 : 2 : 1, so 3 parts = 4800 and 1 part = 1600\n(X + Z) − (Y + Z) = X − Y = 1 part = Rs. 1600",
    "exam": "GD Con - 28 Apr 2026 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 618,
    "question": "A, B and C together can complete a work in 8 days. A and B together can complete the same work in 10 days. C alone can complete (3/8) of the same work in how many days?",
    "options": [
      "12",
      "13",
      "14",
      "15"
    ],
    "correct": 3,
    "answer": "15",
    "solution": "C's one-day work = 1/8 − 1/10 = 1/40\nC alone takes 40 days for the whole work\n3/8 of the work = 3/8 × 40 = 15 days",
    "exam": "GD Con - 29 Apr 2026 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 619,
    "question": "M and R together can do a work in 16 days. R and P together can do the same work in 24 days. P and M together can do the same work in 12 days. In how many days can P alone do the same work?",
    "options": [
      "36",
      "30",
      "48",
      "32"
    ],
    "correct": 3,
    "answer": "32",
    "solution": "2(M + R + P) = 1/16 + 1/24 + 1/12 = 9/48\nM + R + P = 9/96 = 3/32\nP = 3/32 − 1/16 = 1/32\nP alone takes 32 days",
    "exam": "GD Con - 29 Apr 2026 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 620,
    "question": "A, B and C working alone can complete a work in 10, 15 and 30 days respectively. In how many days A, B and C together can complete 30 percent of the same work?",
    "options": [
      "3/2",
      "1",
      "5/2",
      "3"
    ],
    "correct": 0,
    "answer": "3/2",
    "solution": "Together per day = 1/10 + 1/15 + 1/30 = 6/30 = 1/5\nWhole work takes 5 days\n30% of work = 0.3 × 5 = 3/2 days",
    "exam": "GD Con - 29 Apr 2026 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 621,
    "question": "M alone can complete a work in 40 days. N alone can complete the same work in 80 days. Both of them work together. After 8 days, what percent of total work is left?",
    "options": [
      "65",
      "68",
      "70",
      "72"
    ],
    "correct": 2,
    "answer": "70",
    "solution": "One day together = 1/40 + 1/80 = 3/80\nIn 8 days = 24/80 = 30% done\nWork left = 70%",
    "exam": "GD Con - 29 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 622,
    "question": "Q and R together are 5 times as efficient as P. P and R together are 3 times as efficient as Q. P, Q and R together can complete a work in 6 days. Q alone can complete the same work in how many days?",
    "options": [
      "18",
      "20",
      "24",
      "28"
    ],
    "correct": 2,
    "answer": "24",
    "solution": "P + R = 3Q, so P + Q + R = 4Q\nTogether they do 1/6 of the work per day, so Q = 1/24 per day\nQ alone takes 24 days",
    "exam": "GD Con - 29 May 2026 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 623,
    "question": "R alone can do a work in 18 days. P alone can do the same work in 24 days. G alone can do the same work in 36 days. They started and completed the work together. They received Rs. 7200 for this work. What is the share (in Rs.) of P?",
    "options": [
      "2000",
      "2200",
      "2400",
      "2800"
    ],
    "correct": 2,
    "answer": "2400",
    "solution": "Wages split in ratio of efficiency: 1/18 : 1/24 : 1/36 = 4 : 3 : 2\nP's share = 3/9 × 7200 = Rs. 2400",
    "exam": "GD Con - 30 Apr 2026 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 624,
    "question": "R alone can do a work in 12 days working 4 hours a day. S alone can do the same work in 6 days working 8 hours a day. How many hours do they need to work together in a day to complete the same work in 4 days?",
    "options": [
      "5",
      "6",
      "7",
      "8"
    ],
    "correct": 1,
    "answer": "6",
    "solution": "R needs 12 × 4 = 48 hours; S needs 6 × 8 = 48 hours\nTogether: 1/48 + 1/48 = 1/24 per hour, so 24 hours in all\nPer day over 4 days = 24 ÷ 4 = 6 hours",
    "exam": "GD Con - 30 Apr 2026 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 625,
    "question": "A can do a piece of work in 32 days and B in 48 days. They work together for 8 days and then A goes away. In how much time (in days) will B finish the 60% of the remaining work?",
    "options": [
      "18 2/5",
      "19 3/4",
      "16 4/5",
      "17 3/7"
    ],
    "correct": 2,
    "answer": "16 4/5",
    "solution": "Together per day = 1/32 + 1/48 = 5/96\nIn 8 days: 40/96 = 5/12; remaining = 7/12\n60% of 7/12 = 7/20\nB's time = 7/20 × 48 = 16.8 = 16 4/5 days",
    "exam": "GD Con - 4 Feb 2025 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 626,
    "question": "Rajeshwar can do a piece of work in 12 days, Vikram in 6 days and Tiger in 15 days. They all start the work together, but Rajeshwar leaves after 2 days and Vikram leaves 3 days before the work is completed. In how many days is the work completed?",
    "options": [
      "5 3/7",
      "5 4/7",
      "5 5/7",
      "5 6/7"
    ],
    "correct": 2,
    "answer": "5 5/7",
    "solution": "Total work = 60 units; rates R = 5, V = 10, T = 4\nLet total time = t: R works 2 days, V works t − 3, T works t\n10 + 10(t − 3) + 4t = 60 → 14t = 80\nt = 40/7 = 5 5/7 days",
    "exam": "GD Con - 4 Feb 2025 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 627,
    "question": "A fort had provision of food for 150 men for 85 days. After 15 days, 25 men left the fort. Find the number of days for which the remaining food will last.",
    "options": [
      "88",
      "84",
      "80",
      "82"
    ],
    "correct": 1,
    "answer": "84",
    "solution": "Food left = 150 × 70 man-days = 10500\nMen remaining = 125\nDays = 10500/125 = 84",
    "exam": "GD Con - 4 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 628,
    "question": "Ritu and Mona can finish painting a house together in 18 days. Ritu alone would take 27 days to finish the painting. How long will it take Mona to finish the painting on her own?",
    "options": [
      "65 days",
      "60 days",
      "44 days",
      "54 days"
    ],
    "correct": 3,
    "answer": "54 days",
    "solution": "Mona per day = 1/18 − 1/27 = (3 − 2)/54 = 1/54\nMona alone takes 54 days",
    "exam": "GD Con - 4 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 629,
    "question": "A alone can complete 40 percent part of a work in 8 days. What part of this work will be completed by A alone in 15 days?",
    "options": [
      "70%",
      "75%",
      "80%",
      "85%"
    ],
    "correct": 1,
    "answer": "75%",
    "solution": "A does 40/8 = 5% per day\nIn 15 days: 15 × 5 = 75%",
    "exam": "GD Con - 4 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 630,
    "question": "A and B are employed in a work. A worked for 6 days and B worked for 4 days. Per day work of A and B is 3 units and 5 units respectively. A and B received total wages of Rs. 4408. What is the difference between shares (in Rs.) of A and B?",
    "options": [
      "200",
      "240",
      "232",
      "248"
    ],
    "correct": 2,
    "answer": "232",
    "solution": "A's work = 6 × 3 = 18 units; B's = 4 × 5 = 20 units\nWages per unit = 4408/38 = 116\nDifference = (20 − 18) × 116 = 232",
    "exam": "GD Con - 4 May 2026 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 631,
    "question": "A work can be finished in a day by 20 men, or by 30 women, or by 50 boys. 2 men and 5 boys work on alternate days and 6 women work on all days. If men work on the first day, the work is finished in ____ days.",
    "options": [
      "4 1/3",
      "3 1/4",
      "4 1/4",
      "3 1/3"
    ],
    "correct": 3,
    "answer": "3 1/3",
    "solution": "One day's work: man = 1/20, woman = 1/30, boy = 1/50\nDay with 2 men + 6 women = 2/20 + 6/30 = 0.1 + 0.2 = 0.3\nDay with 5 boys + 6 women = 5/50 + 6/30 = 0.1 + 0.2 = 0.3\nEvery day 0.3 of the work is done, so time = 1 ÷ 0.3 = 10/3 = 3 1/3 days",
    "exam": "GD Con - 5 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 632,
    "question": "To do a certain work, A and B work on alternate days with B beginning the work on the first day. A alone can complete the same work in 22 days. If the work gets completed in 11 1/2 days, then B alone can complete 3/4th part of the original work in:",
    "options": [
      "eight days",
      "seven days",
      "six days",
      "nine days"
    ],
    "correct": 2,
    "answer": "six days",
    "solution": "B works on days 1, 3, …, 11 = 6 days; A works on days 2, 4, …, 10 and half of day 12 = 5.5 days\nA's share = 5.5/22 = 1/4 of the work\nSo B does 3/4 of the work in 6 days",
    "exam": "GD Con - 5 Feb 2025 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 633,
    "question": "4 men and 3 women finish a job in 6 days, and 5 men and 7 women can do the same job in 4 days. How long will 8 men and 6 women take to do the same job?",
    "options": [
      "6 days",
      "3 days",
      "9 days",
      "8 days"
    ],
    "correct": 1,
    "answer": "3 days",
    "solution": "6(4M + 3W) = 4(5M + 7W) gives 24M + 18W = 20M + 28W, so 4M = 10W\nM = 2.5W, so work = 6 × (10W + 3W) = 78W-days\n8M + 6W = 20W + 6W = 26W\nTime = 78 ÷ 26 = 3 days",
    "exam": "GD Con - 5 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 634,
    "question": "Q and R together are 3 times as efficient as P. P and R together are 2.5 times as efficient as Q. Q and R together can complete a work in 60 days. P alone can complete the same work in how many days?",
    "options": [
      "200",
      "180",
      "220",
      "240"
    ],
    "correct": 1,
    "answer": "180",
    "solution": "Q + R = 3P, so P + Q + R = 4P\nP + R = 2.5Q, so P + Q + R = 3.5Q, giving Q = 8P/7\nWork = (Q + R) × 60 = 3P × 60 = 180P\nP alone takes 180 days",
    "exam": "GD Con - 5 May 2026 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 635,
    "question": "Ravi can complete one-fourth of the total work in 15 days, Chavi can complete one-third of the total work in 18 days, Dhani can complete half of the total work in 24 days. In how much time can Ravi, Chavi and Dhani complete three-fourth of the work together?",
    "options": [
      "13 47/121 days",
      "10 25/31 days",
      "11 19/78 days",
      "12 23/103 days"
    ],
    "correct": 0,
    "answer": "13 47/121 days",
    "solution": "Full work: Ravi 60 days, Chavi 54 days, Dhani 48 days\nCombined rate = 1/60 + 1/54 + 1/48 = (36 + 40 + 45)/2160 = 121/2160\nTime for 3/4 work = 3/4 × 2160/121 = 1620/121 = 13 47/121 days",
    "exam": "GD Con - 6 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 636,
    "question": "A does half as much work as B in three-fourth of the time. If together they take 66 days to complete the work, how many days shall B alone take to do it?",
    "options": [
      "55",
      "66",
      "110",
      "90"
    ],
    "correct": 2,
    "answer": "110",
    "solution": "A's rate = (1/2) ÷ (3/4) = 2/3 of B's rate\nTogether rate = B × (1 + 2/3) = 5/3 × B's rate\nB alone = 66 × 5/3 = 110 days",
    "exam": "GD Con - 6 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 637,
    "question": "X can complete a task in 15 days, and Y can complete the same task in 20 days. If X and Y work on alternate days starting with X, in how many days will the work be completed?",
    "options": [
      "17",
      "22",
      "15",
      "19"
    ],
    "correct": 0,
    "answer": "17",
    "solution": "Total work = 60 units; X = 4/day, Y = 3/day\nEvery 2 days = 7 units; 8 cycles (16 days) = 56 units\nDay 17 (X) does the remaining 4 units\nTotal = 17 days",
    "exam": "GD Con - 6 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 638,
    "question": "P and Q together can complete a work in 12 days. R alone can complete the same work in 18 days. P, Q and R together can complete 1/3 part of the same work in how many days?",
    "options": [
      "2",
      "2.2",
      "2.4",
      "2.6"
    ],
    "correct": 2,
    "answer": "2.4",
    "solution": "Combined rate = 1/12 + 1/18 = 5/36 per day\nTime for 1/3 = (1/3) ÷ (5/36) = 12/5 = 2.4 days",
    "exam": "GD Con - 6 May 2026 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 639,
    "question": "Abhishek and Deepanshi undertake to do a piece of work for ₹1,000. Abhishek alone can do it in 5 days and Deepanshi alone can do it in 10 days. With the help of Chitransh, they finish it in 2 days. How much should Chitransh be paid for his contribution?",
    "options": [
      "₹200",
      "₹500",
      "₹300",
      "₹400"
    ],
    "correct": 3,
    "answer": "₹400",
    "solution": "In 2 days Abhishek does 2/5, Deepanshi does 2/10 = 1/5\nChitransh does 1 − 2/5 − 1/5 = 2/5\nChitransh's pay = 2/5 × 1000 = ₹400",
    "exam": "GD Con - 7 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 640,
    "question": "A and B can do a work in 30 days and 10 days, respectively. If they work on alternate days starting with A, then in how many days will the work be completed?",
    "options": [
      "12 1/3 days",
      "16 1/3 days",
      "15 1/3 days",
      "14 1/3 days"
    ],
    "correct": 2,
    "answer": "15 1/3 days",
    "solution": "Total work = 30 units; A does 1, B does 3 per day\nEvery 2 days = 4 units; 14 days = 28 units\nDay 15 (A) → 29 units; day 16 B needs 1 unit = 1/3 day\nTotal = 15 1/3 days",
    "exam": "GD Con - 7 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 641,
    "question": "The number of days to finish a work by A is double the number of days to finish the work by B. The number of days to finish the work by C is half the number of days to finish the work by B. A can finish the work in 12 days. If B works on the 1st day, A works on the 2nd day and C works on the 3rd day, again B works on the 4th day and so on, then the work is finished in _____ days.",
    "options": [
      "5.5",
      "5.75",
      "5",
      "5.25"
    ],
    "correct": 0,
    "answer": "5.5",
    "solution": "A = 12, B = 6, C = 3 days; work = 12 units\nPer day: B 2, A 1, C 4 → 7 units in 3 days\nDay 4 (B) → 9, day 5 (A) → 10\nDay 6 C needs 2 of 4 units = 0.5 day\nTotal = 5.5 days",
    "exam": "GD Con - 7 Feb 2025 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 642,
    "question": "S alone can complete 2/3 part of a work in 16 days. R is 4 times as efficient as S. In how many days will R alone complete the same total work?",
    "options": [
      "5",
      "6",
      "7",
      "8"
    ],
    "correct": 1,
    "answer": "6",
    "solution": "S does the whole work in 16 × 3/2 = 24 days\nR is 4 times as efficient, so R takes 24 ÷ 4 = 6 days",
    "exam": "GD Con - 8 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 643,
    "question": "40 men can build a wall in 50 days working 9 hours per day. How many men will be required to build the same wall in 75 days working 6 hours per day?",
    "options": [
      "30",
      "35",
      "40",
      "45"
    ],
    "correct": 2,
    "answer": "40",
    "solution": "Total work = 40 × 50 × 9 = 18000 man-hours\nMen needed = 18000 ÷ (75 × 6) = 18000 ÷ 450 = 40",
    "exam": "GD Con - 8 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 644,
    "question": "A alone can complete 50 percent part of a work in 10 days. What part of this work will be completed by A alone in 7 days?",
    "options": [
      "32%",
      "30%",
      "35%",
      "37%"
    ],
    "correct": 2,
    "answer": "35%",
    "solution": "A does 50% in 10 days, so 5% per day\nIn 7 days: 7 × 5% = 35%",
    "exam": "GD Con - 8 May 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 645,
    "question": "P and Q together can complete a work in 20 days. R alone can complete the same work in 30 days. P, Q and R together can do the same work in how many days?",
    "options": [
      "12",
      "10",
      "11",
      "13.5"
    ],
    "correct": 0,
    "answer": "12",
    "solution": "One day's work = 1/20 + 1/30 = 3/60 + 2/60 = 1/12\nTogether they take 12 days",
    "exam": "GD Con - 8 May 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 646,
    "question": "6 men can complete a work in 18 days. 8 women can complete the same work in 12 days. 5 boys can complete the same work in 20 days. 10 boys, 12 men and 16 women together can complete the same work in how many days?",
    "options": [
      "49/17",
      "45/17",
      "41/17",
      "3"
    ],
    "correct": 1,
    "answer": "45/17",
    "solution": "Work = 108 man-days = 96 woman-days = 100 boy-days\n10 boys do 1/10 per day, 12 men 12/108 = 1/9, 16 women 16/96 = 1/6\nTotal = 9/90 + 10/90 + 15/90 = 34/90 = 17/45\nTime = 45/17 days",
    "exam": "GD Con - 8 May 2026 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 647,
    "question": "There are 1000 men in a group. They have food for 60 days. After 10 days, 500 men left the group. Remaining food will last for how many days?",
    "options": [
      "100",
      "90",
      "110",
      "120"
    ],
    "correct": 0,
    "answer": "100",
    "solution": "After 10 days, food left = 1000 men × 50 days\nFor 500 men: 1000 × 50 / 500 = 100 days",
    "exam": "GD Con - 9 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 648,
    "question": "X alone can do a work in 10 days. Y alone can do the same work in 15 days. Z alone can do the same work in 30 days. All three together completed the work. Wages received by X out of total wages received by X, Y and Z are Rs. 8000. What are total wages (in Rs.) received by Y and Z?",
    "options": [
      "8000",
      "9000",
      "9200",
      "9600"
    ],
    "correct": 0,
    "answer": "8000",
    "solution": "Efficiencies X : Y : Z = 1/10 : 1/15 : 1/30 = 3 : 2 : 1\nWages split in the same ratio, X gets 3 parts = 8000\nY + Z get 3 parts = Rs. 8000",
    "exam": "GD Con - 9 May 2026 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 649,
    "question": "X and Y can complete a piece of work in 12 days and 18 days, respectively. They start working together, but every 3rd day, Y is absent. In how many days will the entire work be completed?",
    "options": [
      "7 days",
      "8 days",
      "8 1/3 days",
      "9 days"
    ],
    "correct": 1,
    "answer": "8 days",
    "solution": "Total work = LCM(12, 18) = 36 units; X = 3/day, Y = 2/day\nOne 3-day cycle = 5 + 5 + 3 = 13 units\nAfter 6 days: 26 units, 10 left\nDays 7 and 8 (both work): 5 + 5 = 10 units\nWork finishes in 8 days",
    "exam": "MTS - 5 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 650,
    "question": "P, Q, and R can do a job in 10, 12, and 15 days, respectively. All three work together for 2 days. Then P leaves; Q and R continue, but at only 1/2 of their normal daily hours. How many more days are needed to finish?",
    "options": [
      "5 1/3 days",
      "6 2/3 days",
      "7 1/3 days",
      "8 2/3 days"
    ],
    "correct": 1,
    "answer": "6 2/3 days",
    "solution": "Total work = 60 units; P = 6, Q = 5, R = 4 per day\n2 days together: 2 × 15 = 30 units, 30 left\nQ + R at half hours: (5 + 4)/2 = 4.5 per day\nDays = 30 ÷ 4.5 = 20/3 = 6 2/3 days",
    "exam": "MTS - 5 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 651,
    "question": "A is 25 percent more efficient than B. B alone can finish a work in 30 days. In how many days will A alone finish the same work?",
    "options": [
      "20",
      "24",
      "25",
      "28"
    ],
    "correct": 1,
    "answer": "24",
    "solution": "Efficiency ratio A : B = 5 : 4\nTime is inversely proportional to efficiency\nA's time = 30 × 4/5 = 24 days",
    "exam": "MTS - 6 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 652,
    "question": "A can do a job in 20 days, B in 30 days. They work on alternate days, with A starting the job. In how many days is the job finished?",
    "options": [
      "23",
      "23.5",
      "24",
      "24.5"
    ],
    "correct": 2,
    "answer": "24",
    "solution": "Every 2 days: 1/20 + 1/30 = 1/12 of the job\n22 days: 11/12 done, 1/12 left\nDay 23 (A): 1/12 − 1/20 = 1/30 left\nDay 24 (B) does exactly 1/30\nTotal = 24 days",
    "exam": "MTS - 6 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  }
];

export const easyMcqQuestions = [];

export const mcqQuestions = [];
