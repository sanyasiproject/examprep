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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Hard"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Hard"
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
    "difficulty": "Hard"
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
    "difficulty": "Hard"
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
    "difficulty": "Medium"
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
    "difficulty": "Hard"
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
    "difficulty": "Hard"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Hard"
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
    "difficulty": "Medium"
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
    "difficulty": "Hard"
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
    "difficulty": "Hard"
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
    "difficulty": "Hard"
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
    "difficulty": "Hard"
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
    "difficulty": "Hard"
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
    "difficulty": "Medium"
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
    "difficulty": "Hard"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Hard"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Hard"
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
    "difficulty": "Medium"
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
    "difficulty": "Hard"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Hard"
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
    "difficulty": "Hard"
  }
];

export const easyMcqQuestions = [];

export const mcqQuestions = [];
