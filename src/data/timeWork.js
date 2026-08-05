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

export const easyMcqQuestions = [
  {
    id: 1,
    question: "A can do a piece of work in 20 days and B can do it in 30 days. In how many days can they complete it working together?",
    options: ["10 days","12 days","15 days","25 days"],
    correct: 1,
    explanation: "Combined rate = 1/20 + 1/30 = (3+2)/60 = 1/12. Together they finish in 12 days.",
    difficulty: "Easy"
  },
  {
    id: 2,
    question: "If 5 men can do a work in 12 days, how many days will 10 men take to do the same work?",
    options: ["24 days","6 days","8 days","10 days"],
    correct: 1,
    explanation: "Men and days are inversely proportional. 5 x 12 = 10 x D. D = 60/10 = 6 days.",
    difficulty: "Easy"
  },
  {
    id: 3,
    question: "A can do a work in 15 days. He works for 5 days and then leaves. What fraction of the work is left?",
    options: ["1/3","1/2","2/3","3/4"],
    correct: 2,
    explanation: "Work done in 5 days = 5/15 = 1/3. Remaining = 1 - 1/3 = 2/3.",
    difficulty: "Easy"
  },
  {
    id: 4,
    question: "A is twice as efficient as B. If B alone can do a work in 24 days, in how many days can A alone do it?",
    options: ["48 days","24 days","12 days","6 days"],
    correct: 2,
    explanation: "A is twice as efficient, so A takes half the time. A's time = 24/2 = 12 days.",
    difficulty: "Easy"
  },
  {
    id: 5,
    question: "A and B together can complete a work in 8 days. If A alone can do it in 12 days, how many days will B alone take?",
    options: ["20 days","28 days","16 days","24 days"],
    correct: 3,
    explanation: "1/B = 1/8 - 1/12 = (3-2)/24 = 1/24. B alone takes 24 days.",
    difficulty: "Medium"
  },
  {
    id: 6,
    question: "6 men can complete a piece of work in 10 days. How many men are needed to complete the same work in 15 days?",
    options: ["9","3","5","4"],
    correct: 3,
    explanation: "Men x Days = constant. 6 x 10 = M x 15. M = 60/15 = 4 men.",
    difficulty: "Easy"
  },
  {
    id: 7,
    question: "A pipe can fill a tank in 12 hours. What part of the tank will be filled in 4 hours?",
    options: ["1/4","1/2","1/3","2/3"],
    correct: 2,
    explanation: "Rate = 1/12 per hour. In 4 hours, part filled = 4/12 = 1/3.",
    difficulty: "Easy"
  },
  {
    id: 8,
    question: "A can do a work in 10 days and B in 20 days. They work together for 4 days. How much work is left?",
    options: ["3/10","1/5","3/5","2/5"],
    correct: 3,
    explanation: "Combined rate = 1/10 + 1/20 = 3/20. Work done in 4 days = 12/20 = 3/5. Remaining = 1 - 3/5 = 2/5.",
    difficulty: "Medium"
  },
  {
    id: 9,
    question: "If A can do 1/3 of a work in 5 days, how many days will A take to complete the full work?",
    options: ["10 days","12 days","15 days","18 days"],
    correct: 2,
    explanation: "1/3 work in 5 days means full work = 5 x 3 = 15 days.",
    difficulty: "Easy"
  },
  {
    id: 10,
    question: "A does a work in 16 days. B does the same work in 12 days. Together, how many days will they take?",
    options: ["28/5 days","6 days","7 days","48/7 days"],
    correct: 3,
    explanation: "Combined rate = 1/16 + 1/12 = (3+4)/48 = 7/48. Time = 48/7 days.",
    difficulty: "Medium"
  },
  {
    id: 11,
    question: "A man can complete a work in 24 days. After working for 8 days, he is joined by another man equally skilled. In how many more days will they finish?",
    options: ["6 days","12 days","10 days","8 days"],
    correct: 3,
    explanation: "Work done in 8 days = 8/24 = 1/3. Remaining = 2/3. Together rate = 1/24 + 1/24 = 1/12. Time = (2/3)/(1/12) = 8 days.",
    difficulty: "Medium"
  },
  {
    id: 12,
    question: "10 women can complete a work in 8 days. How many women are needed to complete it in 5 days?",
    options: ["12","16","14","20"],
    correct: 1,
    explanation: "Women x Days = constant. 10 x 8 = W x 5. W = 80/5 = 16 women.",
    difficulty: "Easy"
  },
  {
    id: 13,
    question: "A tap can fill a tank in 10 hours and another tap can empty it in 15 hours. If both taps are opened together, in how many hours will the tank be filled?",
    options: ["25 hours","35 hours","20 hours","30 hours"],
    correct: 3,
    explanation: "Net rate = 1/10 - 1/15 = (3-2)/30 = 1/30. Tank fills in 30 hours.",
    difficulty: "Medium"
  },
  {
    id: 14,
    question: "A can do a piece of work in 40 days. He works for 8 days and then B finishes the remaining work in 16 days. How many days can B alone do the whole work?",
    options: ["25 days","30 days","20 days","24 days"],
    correct: 2,
    explanation: "A's work in 8 days = 8/40 = 1/5. Remaining = 4/5. B does 4/5 in 16 days. B does full work in 16 x 5/4 = 20 days.",
    difficulty: "Medium"
  },
  {
    id: 15,
    question: "3 men or 5 women can complete a work in 12 days. How many days will 6 men and 5 women take?",
    options: ["6 days","3 days","5 days","4 days"],
    correct: 3,
    explanation: "3 men = 5 women. 1 man = 5/3 women. 6 men = 10 women. Total = 15 women. 5 women do it in 12 days, so 15 women take (5 x 12)/15 = 4 days.",
    difficulty: "Medium"
  },
  {
    id: 16,
    question: "A and B can do a work in 12 days, B and C in 15 days, and C and A in 20 days. Together, how many days?",
    options: ["8 days","15 days","5 days","10 days"],
    correct: 3,
    explanation: "2(A+B+C) = 1/12 + 1/15 + 1/20 = (5+4+3)/60 = 1/5. A+B+C = 1/10. Together = 10 days.",
    difficulty: "Medium"
  },
  {
    id: 17,
    question: "If 8 men can build a wall in 6 days, how long will 12 men take?",
    options: ["9 days","3 days","4 days","5 days"],
    correct: 2,
    explanation: "8 x 6 = 12 x D. D = 48/12 = 4 days.",
    difficulty: "Easy"
  },
  {
    id: 18,
    question: "A does 40% of a work in 8 days. He then calls B and they finish the remaining 60% in 6 days. How many days can B alone do the work?",
    options: ["30 days","40 days","25 days","20 days"],
    correct: 3,
    explanation: "A does 40% in 8 days, so A rate = 5% per day (A alone = 20 days). A+B do 60% in 6 days = 10% per day combined. B rate = 5% per day. B alone = 100/5 = 20 days.",
    difficulty: "Medium"
  },
  {
    id: 19,
    question: "A group of men decided to do a job in 10 days, but 5 of them became absent. The rest did it in 12 days. How many men were originally there?",
    options: ["25","30","20","35"],
    correct: 1,
    explanation: "n x 10 = (n-5) x 12. 10n = 12n - 60. 2n = 60. n = 30.",
    difficulty: "Easy"
  },
  {
    id: 20,
    question: "A can do a piece of work in 6 days. B takes 12 days. A, B, and C together can do it in 3 days. C alone takes how many days?",
    options: ["10 days","8 days","12 days","14 days"],
    correct: 2,
    explanation: "1/C = 1/3 - 1/6 - 1/12 = (4-2-1)/12 = 1/12. C alone takes 12 days.",
    difficulty: "Medium"
  },
  {
    id: 21,
    question: "A can complete 2/5 of a work in 12 days. In how many days can he complete the whole work?",
    options: ["24 days","30 days","20 days","36 days"],
    correct: 1,
    explanation: "2/5 work in 12 days. Full work = 12 x 5/2 = 30 days.",
    difficulty: "Easy"
  },
  {
    id: 22,
    question: "Two taps A and B fill a tank in 20 and 30 minutes. Both opened together, how long to fill?",
    options: ["10 min","15 min","12 min","25 min"],
    correct: 2,
    explanation: "Combined = 1/20 + 1/30 = (3+2)/60 = 1/12. Time = 12 minutes.",
    difficulty: "Easy"
  },
  {
    id: 23,
    question: "A takes 5 days more than B to do a work. Together they do it in 6 days. B alone takes how many days?",
    options: ["9 days","12 days","15 days","10 days"],
    correct: 3,
    explanation: "B = x, A = x+5. 1/x + 1/(x+5) = 1/6. (2x+5)/(x^2+5x) = 1/6. x^2 - 7x - 30 = 0. (x-10)(x+3) = 0. x = 10.",
    difficulty: "Medium"
  },
  {
    id: 24,
    question: "15 men working 8 hours a day do a work in 20 days. How many days for 20 men working 6 hours a day?",
    options: ["15 days","25 days","18 days","20 days"],
    correct: 3,
    explanation: "M1 x D1 x H1 = M2 x D2 x H2. 15 x 20 x 8 = 20 x D x 6. D = 2400/120 = 20 days.",
    difficulty: "Medium"
  },
  {
    id: 25,
    question: "A is thrice as good a workman as B. If A finishes a job in 12 days, how many days together?",
    options: ["6 days","8 days","10 days","9 days"],
    correct: 3,
    explanation: "B takes 36 days (3 times A). Together = (12 x 36)/(12+36) = 432/48 = 9 days.",
    difficulty: "Medium"
  },
  {
    id: 26,
    question: "A does a job in 18 days and B in 36 days. They start together but after 4 days A leaves. How many more days for B?",
    options: ["28 days","20 days","16 days","24 days"],
    correct: 3,
    explanation: "Together rate = 1/18 + 1/36 = 1/12. Work in 4 days = 1/3. Remaining = 2/3. B rate = 1/36. Time = (2/3) x 36 = 24 days.",
    difficulty: "Medium"
  },
  {
    id: 27,
    question: "N men do a work in 40 days. With 8 more men, it takes 30 days. Find N.",
    options: ["20","32","28","24"],
    correct: 3,
    explanation: "N x 40 = (N+8) x 30. 40N = 30N + 240. 10N = 240. N = 24.",
    difficulty: "Medium"
  },
  {
    id: 28,
    question: "A paints a house in 4 days, B in 6 days. What fraction do they paint together in 1 day?",
    options: ["1/3","5/12","1/2","7/12"],
    correct: 1,
    explanation: "Combined = 1/4 + 1/6 = (3+2)/12 = 5/12.",
    difficulty: "Easy"
  },
  {
    id: 29,
    question: "A and B working together finish a work in 6 days. A alone takes 10 days. B alone takes?",
    options: ["12 days","16 days","20 days","15 days"],
    correct: 3,
    explanation: "1/B = 1/6 - 1/10 = (5-3)/30 = 1/15. B = 15 days.",
    difficulty: "Easy"
  },
  {
    id: 30,
    question: "4 men or 6 women can do work in 12 days. How long will 2 men and 3 women take?",
    options: ["10 days","14 days","12 days","8 days"],
    correct: 2,
    explanation: "4 men = 6 women. 2 men = 3 women. 2 men + 3 women = 6 women. 6 women take 12 days.",
    difficulty: "Medium"
  },
  {
    id: 31,
    question: "Working 8 hours/day, A finishes work in 5 days. Working 6 hours/day, B finishes in 10 days. Together at 8 hours/day?",
    options: ["2.5 days","4 days","5 days","3 days"],
    correct: 3,
    explanation: "A total = 40 hrs. B total = 60 hrs. Combined per hr = 1/40 + 1/60 = 1/24. At 8 hrs/day = 1/3 per day. Time = 3 days.",
    difficulty: "Medium"
  },
  {
    id: 32,
    question: "A alone does work in 10 days, B in 15 days. Total wages Rs. 5000. A's share?",
    options: ["Rs. 2000","Rs. 2500","Rs. 3000","Rs. 3500"],
    correct: 2,
    explanation: "Efficiency ratio A:B = (1/10):(1/15) = 3:2. A's share = (3/5) x 5000 = Rs. 3000.",
    difficulty: "Medium"
  },
  {
    id: 33,
    question: "A pipe fills a tank in 8 hours. A leak makes it fill in 10 hours. How long does the leak take to empty a full tank?",
    options: ["50 hours","30 hours","20 hours","40 hours"],
    correct: 3,
    explanation: "Leak rate = 1/8 - 1/10 = (5-4)/40 = 1/40. Leak empties in 40 hours.",
    difficulty: "Easy"
  },
  {
    id: 34,
    question: "A, B, C can do work in 10, 12, 15 days. They start together. After 2 days A leaves. How many more days for B and C?",
    options: ["5 days","3 days","4 days","10/3 days"],
    correct: 3,
    explanation: "LCM = 60. A = 6, B = 5, C = 4. Together 2 days = 30. Remaining = 30. B+C = 9/day. Time = 30/9 = 10/3 days.",
    difficulty: "Medium"
  },
  {
    id: 35,
    question: "A does work in 4 days, B in 12 days. They finish together and earn Rs. 2400. B's share?",
    options: ["Rs. 1800","Rs. 800","Rs. 600","Rs. 1200"],
    correct: 2,
    explanation: "Efficiency A:B = 3:1. B's share = (1/4) x 2400 = Rs. 600.",
    difficulty: "Easy"
  },
  {
    id: 36,
    question: "Two pipes fill a tank in 36 and 45 hours. A third empties it in 30 hours. All open, time to fill?",
    options: ["120 hours","45 hours","90 hours","60 hours"],
    correct: 3,
    explanation: "LCM(36,45,30) = 180. Rates: 5 + 4 - 6 = 3 units/hr. Time = 180/3 = 60 hours.",
    difficulty: "Medium"
  },
  {
    id: 37,
    question: "40 men finish work in 60 days. How many more men needed to finish in 40 days?",
    options: ["20","30","40","10"],
    correct: 0,
    explanation: "40 x 60 = M x 40. M = 60. Extra = 60 - 40 = 20.",
    difficulty: "Easy"
  },
  {
    id: 38,
    question: "A+B do work in 8 days. B+C in 12 days. A+B+C in 6 days. A+C together?",
    options: ["8 days","12 days","24 days","10 days"],
    correct: 0,
    explanation: "B = (A+B) + (B+C) - (A+B+C) = 1/8 + 1/12 - 1/6 = (3+2-4)/24 = 1/24. A+C = 1/6 - 1/24 = 3/24 = 1/8. Time = 8 days.",
    difficulty: "Medium"
  },
  {
    id: 39,
    question: "12 men do work in 36 days. How many days for 18 men?",
    options: ["18 days","22 days","30 days","24 days"],
    correct: 3,
    explanation: "12 x 36 = 18 x D. D = 432/18 = 24 days.",
    difficulty: "Easy"
  },
  {
    id: 40,
    question: "Pipe A fills tank in 4 hours. B fills in 6 hours. C empties in 12 hours. All open, time to fill?",
    options: ["2 hours","4 hours","3 hours","5 hours"],
    correct: 2,
    explanation: "LCM = 12. A = 3, B = 2, C = -1. Net = 4 units/hr. Time = 12/4 = 3 hours.",
    difficulty: "Easy"
  },
  {
    id: 41,
    question: "A does half as much work as B in 3/4 of the time. Together they take 18 days. B alone takes?",
    options: ["30 days","35 days","40 days","45 days"],
    correct: 0,
    explanation: "A's rate = 2/(3b) where b is B's time. Combined: 2/(3b) + 1/b = 5/(3b) = 1/18. 3b = 90. b = 30 days.",
    difficulty: "Medium"
  },
  {
    id: 42,
    question: "A and B together finish work in 30 days. After 20 days together, B left. A finished the rest in 20 more days. A alone takes?",
    options: ["40 days","50 days","60 days","54 days"],
    correct: 2,
    explanation: "In 20 days together: 20/30 = 2/3 done. Remaining = 1/3 done by A in 20 days. A alone = 60 days.",
    difficulty: "Medium"
  },
  {
    id: 43,
    question: "A does work in 10 days. B is 60% more efficient. B takes how many days?",
    options: ["4 days","5 days","6 days","6.25 days"],
    correct: 3,
    explanation: "B time = 10/1.6 = 6.25 days.",
    difficulty: "Medium"
  },
  {
    id: 44,
    question: "A works twice as fast as B. B completes work in 30 days. A and B together?",
    options: ["15 days","12 days","10 days","20 days"],
    correct: 2,
    explanation: "A = 15 days. Together = (15 x 30)/(15+30) = 450/45 = 10 days.",
    difficulty: "Easy"
  },
  {
    id: 45,
    question: "A job was assigned to a group. 12 men did not turn up and the remaining did it in 32 days instead of the planned 20 days. Original group size?",
    options: ["28","32","36","40"],
    correct: 1,
    explanation: "n x 20 = (n-12) x 32. 20n = 32n - 384. 12n = 384. n = 32.",
    difficulty: "Medium"
  },
  {
    id: 46,
    question: "A is twice as good as B. Together they finish in 14 days. A alone?",
    options: ["18 days","20 days","21 days","24 days"],
    correct: 2,
    explanation: "B rate = r, A rate = 2r. 3r = 1/14. r = 1/42. A = 1/21. A alone = 21 days.",
    difficulty: "Medium"
  },
  {
    id: 47,
    question: "A does work in 30 days. B is 25% more efficient. B takes?",
    options: ["20 days","22 days","24 days","25 days"],
    correct: 2,
    explanation: "B time = 30/1.25 = 24 days.",
    difficulty: "Medium"
  },
  {
    id: 48,
    question: "A tyre has two punctures. Gets flat in 9 minutes. First puncture alone: 12 minutes. Second puncture alone?",
    options: ["48 min","36 min","72 min","60 min"],
    correct: 1,
    explanation: "1/12 + 1/x = 1/9. 1/x = 1/9 - 1/12 = (4-3)/36 = 1/36. x = 36 minutes.",
    difficulty: "Medium"
  },
  {
    id: 49,
    question: "A builder builds a wall in 40 days. A destroyer demolishes it in 60 days. Both working simultaneously?",
    options: ["120 days","100 days","80 days","150 days"],
    correct: 0,
    explanation: "Net rate = 1/40 - 1/60 = (3-2)/120 = 1/120. Time = 120 days.",
    difficulty: "Medium"
  },
  {
    id: 50,
    question: "A completes 60% of a work in 15 days. How many more days for the remaining?",
    options: ["10 days","8 days","12 days","6 days"],
    correct: 0,
    explanation: "Rate = 4% per day. Remaining 40% takes 40/4 = 10 more days.",
    difficulty: "Medium"
  },
  {
    id: 51,
    question: "A cistern fills in 4 hours and empties through a leak in 6 hours. Both simultaneously, time to fill?",
    options: ["8 hours","10 hours","12 hours","14 hours"],
    correct: 2,
    explanation: "Net rate = 1/4 - 1/6 = (3-2)/12 = 1/12. Time = 12 hours.",
    difficulty: "Medium"
  },
  {
    id: 52,
    question: "7 men can complete a work in 52 days. How many days for 13 men?",
    options: ["26 days","36 days","32 days","28 days"],
    correct: 3,
    explanation: "7 x 52 = 13 x D. D = 364/13 = 28 days.",
    difficulty: "Medium"
  },
  {
    id: 53,
    question: "A, B, C together finish work in 4 days. A alone: 12 days. B alone: 18 days. C alone?",
    options: ["7 days","8 days","9 days","10 days"],
    correct: 2,
    explanation: "1/C = 1/4 - 1/12 - 1/18 = (9-3-2)/36 = 4/36 = 1/9. C = 9 days.",
    difficulty: "Medium"
  },
  {
    id: 54,
    question: "Worker paid Rs. 150/day worked and forfeits Rs. 50/day absent. In 30 days gets Rs. 2700. Days absent?",
    options: ["6 days","9 days","12 days","7 days"],
    correct: 1,
    explanation: "Let absent = a. (30-a) x 150 - 50a = 2700. 4500 - 200a = 2700. a = 9.",
    difficulty: "Medium"
  },
  {
    id: 55,
    question: "30 men finish job in 12 days. After 4 days, 6 more join. How many more days to finish?",
    options: ["6 days","20/3 days","7 days","8 days"],
    correct: 1,
    explanation: "Total = 360 man-days. Done = 120. Remaining = 240. With 36 men: 240/36 = 20/3 days.",
    difficulty: "Medium"
  },
  {
    id: 56,
    question: "A finishes work in 12 days, B in 18 days. A works 3 days and leaves. B takes how many more days?",
    options: ["13.5 days","12 days","10 days","15 days"],
    correct: 0,
    explanation: "A does 3/12 = 1/4. Remaining = 3/4. B: (3/4) x 18 = 13.5 days.",
    difficulty: "Medium"
  },
  {
    id: 57,
    question: "A works day 1, B day 2, alternating. A does work in 20 days, B in 30 days. Total days?",
    options: ["24 days","22 days","18 days","20 days"],
    correct: 0,
    explanation: "LCM = 60. A = 3/day, B = 2/day. 2-day cycle: 5 units. 12 cycles = 60 units = 24 days.",
    difficulty: "Medium"
  },
  {
    id: 58,
    question: "10 men do work in 10 days. 10 women do it in 15 days. 5 men and 5 women take?",
    options: ["10 days","12 days","15 days","8 days"],
    correct: 1,
    explanation: "1 man = 1/100/day. 1 woman = 1/150/day. 5M + 5W = 5/100 + 5/150 = 1/20 + 1/30 = 1/12. Time = 12 days.",
    difficulty: "Medium"
  },
  {
    id: 59,
    question: "2 men or 3 women or 4 boys can do work in 52 days. 1 man, 1 woman, and 1 boy together?",
    options: ["48 days","42 days","36 days","28 days"],
    correct: 0,
    explanation: "1m = 1/104, 1w = 1/156, 1b = 1/208 per day. Sum = (6+4+3)/624 = 13/624 = 1/48. Time = 48 days.",
    difficulty: "Medium"
  },
  {
    id: 60,
    question: "A does work in 9 days. After 3 days, B joins. Together they finish in 3 more days. B alone?",
    options: ["6 days","9 days","12 days","18 days"],
    correct: 1,
    explanation: "A works 6 days total: 6/9 = 2/3. B works 3 days: 1/3. B rate = 1/9. B alone = 9 days.",
    difficulty: "Medium"
  },
  {
    id: 61,
    question: "A takes 6 days less than B. Together they finish in 4 days. B alone?",
    options: ["8 days","10 days","6 days","12 days"],
    correct: 3,
    explanation: "B = x, A = x-6. 1/(x-6) + 1/x = 1/4. x^2 - 14x + 24 = 0. (x-12)(x-2) = 0. x = 12.",
    difficulty: "Medium"
  },
  {
    id: 62,
    question: "A does work in 14 days, B in 21 days. They begin together. After 7 days A leaves. How many more days for B?",
    options: ["3.5 days","5 days","7 days","10.5 days"],
    correct: 0,
    explanation: "Together rate = 1/14 + 1/21 = 5/42. In 7 days = 5/6. Remaining = 1/6. B rate = 1/21. Time = 21/6 = 3.5 days.",
    difficulty: "Medium"
  },
  {
    id: 63,
    question: "A man employs 200 men to finish work in 150 days. After 50 days only 1/4 is done. How many more men needed to finish on time?",
    options: ["100","50","75","200"],
    correct: 0,
    explanation: "1/4 work in 50 days by 200 men = 10000 man-days. Total = 40000. Remaining 3/4 = 30000 man-days in 100 days. Need 300 men. Extra = 100.",
    difficulty: "Medium"
  },
  {
    id: 64,
    question: "A and B do work in 45 and 40 days. They begin together but A leaves after some days. B finishes remaining in 23 days. When did A leave?",
    options: ["9 days","11 days","12 days","7 days"],
    correct: 0,
    explanation: "A+B work d days, B works 23 more. d(1/45+1/40) + 23/40 = 1. 17d/360 = 17/40. d = 9.",
    difficulty: "Medium"
  },
  {
    id: 65,
    question: "Garrison of 500 men has provisions for 24 days. After 4 days, 300 men arrive. Provisions last how many more days?",
    options: ["12.5 days","15 days","10 days","18 days"],
    correct: 0,
    explanation: "Total = 12000 man-days. Used = 2000. Remaining = 10000. Now 800 men: 10000/800 = 12.5 days.",
    difficulty: "Medium"
  },
  {
    id: 66,
    question: "20 workers finish in 30 days. After how many days should 5 leave so total takes 35 days?",
    options: ["15 days","20 days","10 days","25 days"],
    correct: 0,
    explanation: "Total = 600 man-days. 20x + 15(35-x) = 600. 5x = 75. x = 15 days.",
    difficulty: "Medium"
  },
  {
    id: 67,
    question: "A does 4/5 of work in 20 days. Calls B. They finish rest in 3 days. B alone for full work?",
    options: ["37.5 days","40 days","25 days","30 days"],
    correct: 0,
    explanation: "A full = 25 days. (1/25 + 1/B) x 3 = 1/5. 1/B = 1/15 - 1/25 = 2/75. B = 37.5 days.",
    difficulty: "Medium"
  },
  {
    id: 68,
    question: "24 men do work in 16 days. After 12 days, 8 leave. How many more days?",
    options: ["6 days","8 days","3 days","4 days"],
    correct: 0,
    explanation: "Total = 384. Done in 12 = 288. Remaining = 96. 16 men: 96/16 = 6 days.",
    difficulty: "Medium"
  },
  {
    id: 69,
    question: "A does work in 10, B in 12, C in 15 days. A starts alone 2 days, A+B work 3 days, then all three. Total days?",
    options: ["5 days","7 days","6 days","8 days"],
    correct: 2,
    explanation: "LCM = 60. A = 6, B = 5, C = 4. Phase 1: 12. Phase 2: 33. Sum = 45. Remaining = 15. All = 15/day: 1 day. Total = 6.",
    difficulty: "Medium"
  },
  {
    id: 70,
    question: "A does work in 6 days, B in 8 days. With C they finish in 3 days for Rs. 3200. C's share?",
    options: ["Rs. 200","Rs. 400","Rs. 300","Rs. 500"],
    correct: 1,
    explanation: "A: 3/6 = 1/2. B: 3/8. C: 1 - 1/2 - 3/8 = 1/8. Share = 3200/8 = Rs. 400.",
    difficulty: "Medium"
  },
  {
    id: 71,
    question: "A and B do work in 10 and 15 days. Start together. After 2 days C joins and rest done in 2 more days. C alone?",
    options: ["6 days","12 days","15 days","24 days"],
    correct: 0,
    explanation: "A+B = 1/6. In 2 days: 1/3. Remaining = 2/3 done by A+B+C in 2 days: rate = 1/3. C = 1/3 - 1/6 = 1/6. C = 6 days.",
    difficulty: "Medium"
  },
  {
    id: 72,
    question: "Pipes fill tank in 12 and 16 hours. Pipe C empties in 24 hours. All open 4 hours: fraction filled?",
    options: ["5/12","1/3","1/4","1/2"],
    correct: 0,
    explanation: "LCM = 48. A = 4, B = 3, C = -2. Net = 5/hr. In 4 hrs = 20. Fraction = 20/48 = 5/12.",
    difficulty: "Medium"
  },
  {
    id: 73,
    question: "2 men and 3 boys do work in 10 days. 3 men and 2 boys in 8 days. 2 men and 1 boy?",
    options: ["12.5 days","14 days","10 days","16 days"],
    correct: 0,
    explanation: "2m+3b = 1/10, 3m+2b = 1/8. Solving: b = 1/100, m = 7/200. 2m+1b = 7/100+1/100 = 2/25. Time = 12.5 days.",
    difficulty: "Medium"
  },
  {
    id: 74,
    question: "Tank inlet A fills in 10 hrs, B in 15 hrs, outlet C empties in 30 hrs. All open, time to fill?",
    options: ["6 hours","7.5 hours","8 hours","10 hours"],
    correct: 1,
    explanation: "Net = 1/10 + 1/15 - 1/30 = (3+2-1)/30 = 4/30 = 2/15. Time = 7.5 hours.",
    difficulty: "Medium"
  },
  {
    id: 75,
    question: "A does work in 10 days, B in 15 days. Alternating starting with A, total days?",
    options: ["12 days","11 days","13 days","10 days"],
    correct: 0,
    explanation: "LCM = 30. A = 3, B = 2. 2-day cycle: 5 units. 6 cycles = 30 units = 12 days.",
    difficulty: "Medium"
  },
  {
    id: 76,
    question: "A does work in 16 days, B in 12 days. Alternating starting with A, when done?",
    options: ["13 days","13 and 3/4 days","14 days","55/4 days"],
    correct: 1,
    explanation: "LCM = 48. A = 3, B = 4. 2-day cycle: 7. 6 cycles (12 days): 42. Day 13 (A): +3 = 45. Need 3 more, B does 4/day: 3/4 day. Total = 13 and 3/4.",
    difficulty: "Medium"
  },
  {
    id: 77,
    question: "A can do 1/4 of work in 3 days. B can do 1/6 in 4 days. A is how much % more efficient than B?",
    options: ["100%","50%","75%","200%"],
    correct: 0,
    explanation: "A full = 12 days. B full = 24 days. A rate/B rate = 2. A is 100% more efficient.",
    difficulty: "Medium"
  },
  {
    id: 78,
    question: "A does work in 10, B in 20. They work together 5 days. Fraction completed?",
    options: ["1/2","3/4","2/3","5/6"],
    correct: 1,
    explanation: "Combined = 1/10 + 1/20 = 3/20. In 5 days = 15/20 = 3/4.",
    difficulty: "Medium"
  },
  {
    id: 79,
    question: "4 men do work in 6 days. 6 women do it in 8 days. 3 men and 4 women?",
    options: ["24/5 days","4 days","5 days","6 days"],
    correct: 0,
    explanation: "1 man = 1/24/day. 1 woman = 1/48/day. 3M+4W = 3/24+4/48 = 1/8+1/12 = 5/24. Time = 24/5 days.",
    difficulty: "Medium"
  },
  {
    id: 80,
    question: "A+B can do work in 72 days. B+C in 120 days. A+C in 90 days. A alone?",
    options: ["80 days","100 days","120 days","150 days"],
    correct: 2,
    explanation: "2(A+B+C) = 1/72+1/120+1/90 = (5+3+4)/360 = 1/30. A+B+C = 1/60. A = 1/60-1/120 = 1/120. A = 120 days.",
    difficulty: "Medium"
  },
  {
    id: 81,
    question: "A machine does work in 40 hours at 75% efficiency. How long does it actually take?",
    options: ["50 hours","160/3 hours","55 hours","45 hours"],
    correct: 1,
    explanation: "At 75% efficiency: 40/0.75 = 160/3 hours.",
    difficulty: "Medium"
  },
  {
    id: 82,
    question: "4 men and 6 women complete work in 8 days. 3 men and 7 women in 10 days. 10 women take?",
    options: ["35 days","40 days","45 days","50 days"],
    correct: 1,
    explanation: "4m+6w = 1/8, 3m+7w = 1/10. Subtract 3(eq1) from 4(eq2): 10w = 2/5-3/8 = 1/40. w = 1/400. 10w = 1/40. Time = 40 days.",
    difficulty: "Medium"
  },
  {
    id: 83,
    question: "A is 30% more efficient than B. A finishes work in 23 days. B takes?",
    options: ["26 days","29.9 days","33 days","46 days"],
    correct: 1,
    explanation: "B time = 23 x 1.3 = 29.9 days.",
    difficulty: "Medium"
  },
  {
    id: 84,
    question: "A+B together in 20 days. B+C in 30 days. A+C in 40 days. A alone?",
    options: ["40 days","240/11 days","120/7 days","48 days"],
    correct: 3,
    explanation: "2(A+B+C) = 1/20+1/30+1/40 = (6+4+3)/120 = 13/120. A+B+C = 13/240. A = 13/240-1/30 = 5/240 = 1/48. A = 48 days.",
    difficulty: "Medium"
  },
  {
    id: 85,
    question: "A+B+C earn Rs. 1800 in 9 days. A+C earn Rs. 600 in 5 days. B+C earn Rs. 910 in 7 days. C's daily earning?",
    options: ["Rs. 60","Rs. 70","Rs. 50","Rs. 80"],
    correct: 2,
    explanation: "A+B+C = 200/day. A+C = 120/day. B+C = 130/day. B = 80. A = 70. C = 50.",
    difficulty: "Medium"
  },
  {
    id: 86,
    question: "A does 3/5 of work in 9 days. Calls B. They finish rest in 4 days. B alone?",
    options: ["20 days","24 days","30 days","36 days"],
    correct: 2,
    explanation: "A full = 15 days. Remaining 2/5 by A+B in 4 days: 1/B = 1/10 - 1/15 = 1/30. B = 30 days.",
    difficulty: "Medium"
  },
  {
    id: 87,
    question: "15 men complete work in 16 days. 24 women do it in 15 days. 36 children in 20 days. Ratio of 1 man : 1 woman : 1 child efficiency?",
    options: ["3:2:1","4:3:2","6:5:2","2:1:1"],
    correct: 0,
    explanation: "1M = 1/240, 1W = 1/360, 1C = 1/720. Multiply by 720: 3:2:1.",
    difficulty: "Medium"
  },
  {
    id: 88,
    question: "Two pipes fill tank in 10 and 12 hours. Third empties in 20 hours. All open, time to fill?",
    options: ["60/8 hours","15/2 hours","60/7 hours","10 hours"],
    correct: 1,
    explanation: "Net = 1/10+1/12-1/20. LCM = 60. = 6+5-3 = 8/60 = 2/15. Time = 15/2 = 7.5 hours.",
    difficulty: "Medium"
  },
  {
    id: 89,
    question: "A alone in 15 days. B alone in 20 days. They work together 4 days, then A leaves. B finishes rest in how many days?",
    options: ["10 days","32/3 days","8 days","12 days"],
    correct: 1,
    explanation: "Together rate = 7/60. In 4 days = 28/60 = 7/15. Remaining = 8/15. B = 1/20. Time = (8/15)x20 = 32/3 days.",
    difficulty: "Medium"
  },
  {
    id: 90,
    question: "45 men complete work in 16 days. After 6 days, 30 more join. How many more days?",
    options: ["4 days","5 days","6 days","8 days"],
    correct: 2,
    explanation: "Total = 720. Done = 270. Remaining = 450. 75 men: 450/75 = 6 days.",
    difficulty: "Medium"
  },
  {
    id: 91,
    question: "A finishes work in 18 days, B in half that time. What part do they finish in a day together?",
    options: ["1/4","1/6","1/9","2/9"],
    correct: 1,
    explanation: "A = 18 days. B = 9 days. Together = 1/18 + 1/9 = 3/18 = 1/6.",
    difficulty: "Medium"
  },
  {
    id: 92,
    question: "X does work in 40 days. Works 8 days, then Y finishes in 16 days. Together from start?",
    options: ["40/3 days","12 days","15 days","10 days"],
    correct: 0,
    explanation: "X: 8/40 = 1/5. Y does 4/5 in 16 days. Y full = 20 days. Together = 800/60 = 40/3 days.",
    difficulty: "Medium"
  },
  {
    id: 93,
    question: "Contractor employs 150 men for a job. After 12 days 1/3 done. Total planned days = 24. Extra men needed to finish on time?",
    options: ["75","50","100","150"],
    correct: 3,
    explanation: "1/3 done in 12 days by 150: total work = 5400 man-days. Remaining 2/3 = 3600 in 12 days. Need 300 men. Extra = 150.",
    difficulty: "Medium"
  },
  {
    id: 94,
    question: "A works at rate 40% of job in 10 days then B helps and 60% is done in 10 more days. B alone?",
    options: ["50 days","100/3 days","40 days","100 days"],
    correct: 0,
    explanation: "A rate = 4%/day (full in 25 days). A+B do 60% in 10 days = 6%/day. B = 2%/day. B alone = 50 days.",
    difficulty: "Medium"
  },
  {
    id: 95,
    question: "Ravi does work in 15 days, Ajay in 10 days. Together 2 days, Ravi leaves. Ajay finishes rest in?",
    options: ["6 days","20/3 days","7 days","5 days"],
    correct: 1,
    explanation: "Together rate = 1/6. 2 days = 1/3. Remaining = 2/3. Ajay = 1/10. Time = (2/3)x10 = 20/3 days.",
    difficulty: "Medium"
  },
  {
    id: 96,
    question: "A contractor employed 30 workers for a job in 38 days. After 10 days he employed 5 more. The work was completed 1 day early. Total days?",
    options: ["35 days","36 days","37 days","38 days"],
    correct: 2,
    explanation: "30 men for 10 days + 35 men for 27 days = 300 + 945 = 1245 man-days. Completed on day 37 (1 day early).",
    difficulty: "Medium"
  },
  {
    id: 97,
    question: "A alone in 10 days, B alone in 15 days. They work together for 3 days then both leave. What fraction remains?",
    options: ["1/2","3/10","7/10","2/5"],
    correct: 0,
    explanation: "Together rate = 1/10+1/15 = 1/6. In 3 days = 3/6 = 1/2. Remaining = 1/2.",
    difficulty: "Medium"
  },
  {
    id: 98,
    question: "If 5 women or 8 children can do work in 84 days, how many days for 10 women and 5 children?",
    options: ["28 days","32 days","24 days","36 days"],
    correct: 1,
    explanation: "1w = 1/420, 1c = 1/672. 10w+5c = 10/420+5/672 = 16/672+5/672 = 21/672 = 1/32. Time = 32 days.",
    difficulty: "Medium"
  },
  {
    id: 99,
    question: "A garrison of 500 men has provisions for 27 days. After 3 days, 300 more men arrive. How many more days will provisions last?",
    options: ["12 days","15 days","16 days","18 days"],
    correct: 1,
    explanation: "Total = 13500. Used = 1500. Remaining = 12000. Now 800 men: 12000/800 = 15 days.",
    difficulty: "Medium"
  },
  {
    id: 100,
    question: "A alone finishes in 35 days. B is 40% more efficient. B alone?",
    options: ["20 days","22 days","25 days","28 days"],
    correct: 2,
    explanation: "B time = 35/1.4 = 25 days.",
    difficulty: "Medium"
  }
];

export const mcqQuestions = [
  {
    id: 1,
    question: "A and B do work in 12 days. B and C in 15 days. C and A in 20 days. A alone?",
    options: ["24 days","20 days","40 days","30 days"],
    correct: 3,
    explanation: "2(A+B+C) = 1/12+1/15+1/20 = (5+4+3)/60 = 1/5. A+B+C = 1/10. A = 1/10-1/15 = 1/30. A = 30 days.",
    difficulty: "Hard"
  },
  {
    id: 2,
    question: "A is 50% as efficient as B. C does half of A+B combined output. C alone does work in 40 days. A, B, C together?",
    options: ["17 and 1/7 days","15 days","20 days","13 and 1/3 days"],
    correct: 3,
    explanation: "B rate = r. A = 0.5r. C = (A+B)/2 = 0.75r. C = 40 days: 0.75r = 1/40, r = 1/30. A = 1/60, B = 1/30, C = 1/40. Sum = (2+4+3)/120 = 3/40. Time = 40/3 = 13 and 1/3 days.",
    difficulty: "Hard"
  },
  {
    id: 3,
    question: "12 men start a work taking 18 days. After 6 days, 4 men left. How many more days for the remaining men?",
    options: ["15 days","12 days","20 days","18 days"],
    correct: 3,
    explanation: "Total = 216 man-days. Done = 72. Remaining = 144. 8 men: 144/8 = 18 days.",
    difficulty: "Hard"
  },
  {
    id: 4,
    question: "A does work in 15 days, B in 20 days. After 4 days together, fraction left?",
    options: ["1/4","1/10","7/15","8/15"],
    correct: 3,
    explanation: "Rate = 7/60. In 4 days = 7/15. Remaining = 8/15.",
    difficulty: "Hard"
  },
  {
    id: 5,
    question: "P works 12 days at 8 hrs/day. Q works 8 days at 10 hrs/day. Together at 8 hrs/day?",
    options: ["480/88 days","5 days","6 days","60/11 days"],
    correct: 3,
    explanation: "P = 96 hrs total. Q = 80 hrs. Combined/hr = 11/480. At 8 hrs/day = 11/60/day. Time = 60/11 days.",
    difficulty: "Hard"
  },
  {
    id: 6,
    question: "A and B do work in 15 and 10 days. After 2 days together, B leaves. A finishes rest. Total days?",
    options: ["8 days","10 days","15 days","12 days"],
    correct: 3,
    explanation: "2 days: (1/15+1/10)x2 = 1/3. Remaining = 2/3. A: (2/3)/(1/15) = 10 more. Total = 12.",
    difficulty: "Hard"
  },
  {
    id: 7,
    question: "Tank fills in 8 hours normally, 10 hours with a leak. Leak alone empties in?",
    options: ["20 hours","30 hours","50 hours","40 hours"],
    correct: 3,
    explanation: "Leak = 1/8 - 1/10 = 1/40. Leak empties in 40 hours.",
    difficulty: "Hard"
  },
  {
    id: 8,
    question: "Two pipes fill tank in 24 and 32 min. Both opened; when should pipe B be closed to fill in 18 min total?",
    options: ["6 min","12 min","10 min","8 min"],
    correct: 3,
    explanation: "A runs 18 min. B runs t min. 18/24 + t/32 = 1. 3/4 + t/32 = 1. t = 8 min.",
    difficulty: "Hard"
  },
  {
    id: 9,
    question: "Contractor hired 100 men for 40-day job. 100 more joined after 35 days, finished on time. Without extras, delay?",
    options: ["6 days","8 days","7 days","5 days"],
    correct: 3,
    explanation: "Work = 100x35 + 200x5 = 4500 man-days. Without extra: 4500/100 = 45 days. Delay = 5.",
    difficulty: "Hard"
  },
  {
    id: 10,
    question: "10 men in 10 days, 12 women in 10 days. 15 men and 6 women together?",
    options: ["4 days","8 days","6 days","5 days"],
    correct: 3,
    explanation: "1M = 1/100, 1W = 1/120. 15M+6W = 15/100+6/120 = 3/20+1/20 = 1/5. Time = 5 days.",
    difficulty: "Hard"
  },
  {
    id: 11,
    question: "Two taps fill cistern in 12 and 15 min. Waste pipe empties it. All open: fills in 20 min. Waste pipe alone empties in?",
    options: ["8 min","15 min","12 min","10 min"],
    correct: 3,
    explanation: "1/w = 1/12+1/15-1/20 = (5+4-3)/60 = 1/10. w = 10 min.",
    difficulty: "Hard"
  },
  {
    id: 12,
    question: "A is thrice as good as B. A takes 60 days less than B. A does it in?",
    options: ["20 days","40 days","15 days","30 days"],
    correct: 3,
    explanation: "A = x, B = 3x. 3x - x = 60. x = 30.",
    difficulty: "Hard"
  },
  {
    id: 13,
    question: "Garrison of 500 men, provisions for 27 days. After 3 days, 300 join. Provisions last how many more days?",
    options: ["18 days","12 days","16 days","15 days"],
    correct: 3,
    explanation: "Remaining provisions = 12000 man-days. 800 men: 12000/800 = 15 days.",
    difficulty: "Hard"
  },
  {
    id: 14,
    question: "3 men or 4 women build a wall in 43 days. 7 men and 5 women?",
    options: ["20 days","16 days","18 days","12 days"],
    correct: 3,
    explanation: "3m = 4w. 7m = 28w/3. 7m+5w = 43w/3. Rate of 4w = 1/43. Rate of 43w/3 = (43/3)/(4x43) = 1/12. Time = 12 days.",
    difficulty: "Hard"
  },
  {
    id: 15,
    question: "A does 4/5 of work in 20 days, calls B. They finish rest in 3 days. B alone?",
    options: ["35 days","42 days","40 days","37.5 days"],
    correct: 3,
    explanation: "A full = 25 days. (1/25+1/B)x3 = 1/5. 1/B = 2/75. B = 37.5 days.",
    difficulty: "Hard"
  },
  {
    id: 16,
    question: "A and B work in 9 and 12 days. Alternating, A starting. When done?",
    options: ["10 days","11 days","10 and 1/3 days","10 and 1/4 days"],
    correct: 3,
    explanation: "LCM = 36. A = 4, B = 3. 2-day cycle: 7. 5 cycles (10 days): 35. Day 11 (A): need 1 unit, A does 4/day: 1/4 day. Total = 10 and 1/4.",
    difficulty: "Hard"
  },
  {
    id: 17,
    question: "A works 2x as fast as B. B alone in 12 days. Together?",
    options: ["10 days","6 days","8 days","4 days"],
    correct: 3,
    explanation: "A = 6 days. Together = (6x12)/18 = 4 days.",
    difficulty: "Hard"
  },
  {
    id: 18,
    question: "A alone: 4 hours. B+C: 3 hours. A+C: 2 hours. B alone?",
    options: ["10 hours","8 hours","15 hours","12 hours"],
    correct: 3,
    explanation: "C = 1/2-1/4 = 1/4. B = 1/3-1/4 = 1/12. B = 12 hours.",
    difficulty: "Hard"
  },
  {
    id: 19,
    question: "Man and boy together: 40 days. Efficiency ratio 3:1. Boy alone?",
    options: ["80 days","100 days","120 days","160 days"],
    correct: 3,
    explanation: "3x + x = 1/40. x = 1/160. Boy = 160 days.",
    difficulty: "Hard"
  },
  {
    id: 20,
    question: "20 men do work in 24 days. After 6 days, 4 more join. How many more days?",
    options: ["15 days","18 days","12 days","14 days"],
    correct: 0,
    explanation: "Total = 480. Done = 120. Remaining = 360. 24 men: 360/24 = 15 days.",
    difficulty: "Hard"
  },
  {
    id: 21,
    question: "A finishes in 18 days. B does it in half the time. Together per day?",
    options: ["1/4","1/6","1/9","2/9"],
    correct: 1,
    explanation: "A = 18, B = 9. Together = 1/18+1/9 = 1/6.",
    difficulty: "Hard"
  },
  {
    id: 22,
    question: "Machine A: 50 items in 5 hrs. Machine B: 80 in 4 hrs. Together in 10 hrs?",
    options: ["200","300","250","100"],
    correct: 1,
    explanation: "A = 10/hr, B = 20/hr. Together = 30/hr. In 10 hrs = 300.",
    difficulty: "Hard"
  },
  {
    id: 23,
    question: "A takes 10 days less than B. Together: 12 days. B alone?",
    options: ["20 days","30 days","25 days","35 days"],
    correct: 1,
    explanation: "B = x, A = x-10. (2x-10)x12 = x(x-10). x^2-34x+120 = 0. x = 30.",
    difficulty: "Hard"
  },
  {
    id: 24,
    question: "A in 6 days, B in 8 days. For Rs. 3200, with C's help done in 3 days. C's share?",
    options: ["Rs. 200","Rs. 400","Rs. 300","Rs. 500"],
    correct: 1,
    explanation: "A: 1/2. B: 3/8. C: 1/8. Share = 3200/8 = Rs. 400.",
    difficulty: "Hard"
  },
  {
    id: 25,
    question: "A does work in 25 days. After 5 days B joins. Finished in 10 more days. B alone?",
    options: ["25 days","50 days","37.5 days","20 days"],
    correct: 0,
    explanation: "A works 15 days: 15/25 = 3/5. B works 10 days: 2/5. B full = 25 days.",
    difficulty: "Hard"
  },
  {
    id: 26,
    question: "Pipe A fills in 20 hrs, B in 30 hrs, C empties in 36 hrs. All open, time to fill 2/3 of tank?",
    options: ["12 hours","14 hours","15 hours","16 hours"],
    correct: 0,
    explanation: "LCM(20,30,36) = 180. Rates: 9+6-5 = 10/hr. 2/3 of 180 = 120. Time = 12 hrs.",
    difficulty: "Hard"
  },
  {
    id: 27,
    question: "A, B, C do work in 10, 12, 15 days. A starts 2 days, then A+B 3 days, then all. Total days?",
    options: ["5 days","7 days","6 days","8 days"],
    correct: 2,
    explanation: "LCM = 60. A=6, B=5, C=4. Phase 1: 12. Phase 2: 33. Sum=45. Remaining=15. All=15/day: 1 day. Total=6.",
    difficulty: "Hard"
  },
  {
    id: 28,
    question: "Two men undertake task for Rs. 2400. First: 8 days. Second: 12 days. With third they finish in 4 days. Third's share?",
    options: ["Rs. 200","Rs. 300","Rs. 400","Rs. 500"],
    correct: 2,
    explanation: "Man1: 1/2. Man2: 1/3. Man3: 1/6. Share = 2400/6 = Rs. 400.",
    difficulty: "Hard"
  },
  {
    id: 29,
    question: "Two pipes fill tank in 100/9 min together. One takes 5 min more than the other. Slower pipe alone?",
    options: ["20 min","25 min","30 min","15 min"],
    correct: 1,
    explanation: "Faster = x, slower = x+5. 1/x+1/(x+5) = 9/100. Solving: x = 20. Slower = 25 min.",
    difficulty: "Very Hard"
  },
  {
    id: 30,
    question: "Two pipes fill tank together in 6 hours. Larger fills 5 hours faster than smaller alone. Smaller alone?",
    options: ["10 hours","12 hours","15 hours","20 hours"],
    correct: 2,
    explanation: "Smaller = x, larger = x-5. 1/x+1/(x-5) = 1/6. x^2-17x+30 = 0. (x-15)(x-2) = 0. x = 15.",
    difficulty: "Very Hard"
  },
  {
    id: 31,
    question: "Two pipes fill in 20 and 24 min. Waste pipe empties 3 gal/min. All three fill in 15 min. Tank capacity?",
    options: ["60 gal","100 gal","120 gal","180 gal"],
    correct: 2,
    explanation: "C/20+C/24-3 = C/15. C(1/20+1/24-1/15) = 3. C(6+5-8)/120 = 3. C = 120 gallons.",
    difficulty: "Very Hard"
  },
  {
    id: 32,
    question: "A, B, C earn Rs. 300/day. A+C = 2B. B+C = 3A. C's earning?",
    options: ["Rs. 75","Rs. 100","Rs. 125","Rs. 150"],
    correct: 2,
    explanation: "A+C = 2B, so 3B = 300, B = 100. B+C = 3A. A+C = 200. A = (100+C)/3. Solving: C = 125.",
    difficulty: "Very Hard"
  },
  {
    id: 33,
    question: "A does half as much as B in 3/4 of the time. Together: 18 days. B alone?",
    options: ["30 days","35 days","40 days","45 days"],
    correct: 0,
    explanation: "A rate = 2B_rate/3. Combined: 5/(3b) = 1/18. b = 30.",
    difficulty: "Very Hard"
  },
  {
    id: 34,
    question: "A and B together: 12 days. A at 2x speed, B at 1/2 speed: 9 days. B alone?",
    options: ["36 days","24 days","18 days","27 days"],
    correct: 3,
    explanation: "a+b = 1/12. 2a+b/2 = 1/9. Solving: 3b/2 = 1/18. b = 1/27. B = 27 days.",
    difficulty: "Very Hard"
  },
  {
    id: 35,
    question: "A and B alternate days, A starting. A: 6 days, B: 8 days. When done?",
    options: ["6 and 3/4 days","7 days","6 and 3/8 days","7 and 1/4 days"],
    correct: 0,
    explanation: "LCM = 24. A = 4, B = 3. Cycle: 7. 3 cycles (6 days): 21. Day 7 (A): needs 3, does 4/day: 3/4 day. Total = 6 and 3/4.",
    difficulty: "Very Hard"
  },
  {
    id: 36,
    question: "P and Q do work in 15 and 45 days. Start together, P leaves 5 days before completion. Total days?",
    options: ["12 days","14 days","15 days","10 days"],
    correct: 2,
    explanation: "P works (d-5), Q works d days. (d-5)/15+d/45 = 1. 3(d-5)+d = 45. 4d = 60. d = 15.",
    difficulty: "Very Hard"
  },
  {
    id: 37,
    question: "x men do work in x days. y men take?",
    options: ["x^2/y days","y^2/x days","x/y^2 days","xy days"],
    correct: 0,
    explanation: "Total = x^2 man-days. y men: x^2/y days.",
    difficulty: "Hard"
  },
  {
    id: 38,
    question: "Taps A, B, C fill tank in 12, 15, 20 hours. A always on. B and C alternate hourly (B first). Time to fill?",
    options: ["6 hours","7 hours","5 hours","8 hours"],
    correct: 1,
    explanation: "LCM = 60. A=5, B=4, C=3. Hr1: A+B=9. Hr2: A+C=8. 2-hr cycle: 17. 3 cycles (6 hrs): 51. Hr 7: A+B=9. Total=60. Done in 7 hrs.",
    difficulty: "Very Hard"
  },
  {
    id: 39,
    question: "Father does job as fast as two sons together. Sons: 3 and 6 hours. Father?",
    options: ["1 hour","2 hours","3 hours","4 hours"],
    correct: 1,
    explanation: "Sons together = 1/3+1/6 = 1/2. Father = same = 1/2. Father: 2 hours.",
    difficulty: "Hard"
  },
  {
    id: 40,
    question: "16 men complete work in 12 days. 24 children in 18 days. 12 men and 8 children work 8 days, then 3 more children join. More days to finish?",
    options: ["2 days","4 days","6 days","8 days"],
    correct: 1,
    explanation: "1M = 1/192, 1C = 1/432. 12M+8C rate = 35/432. In 8 days: 35/54. Remaining: 19/54. New rate (12M+11C) = 19/216. Time = (19/54)/(19/216) = 4.",
    difficulty: "Very Hard"
  },
  {
    id: 41,
    question: "A and B together: 12 days. A alone: 20 days. If B works half day daily, how many days for A and B?",
    options: ["12 days","15 days","18 days","20 days"],
    correct: 1,
    explanation: "B = 1/12-1/20 = 1/30. B half-day = 1/60. A+B(half) = 1/20+1/60 = 4/60 = 1/15. Time = 15 days.",
    difficulty: "Very Hard"
  },
  {
    id: 42,
    question: "10 men at 8 hrs/day finish in 12 days. Men needed for 8 days at 10 hrs/day?",
    options: ["8","12","15","9"],
    correct: 1,
    explanation: "10x12x8 = Mx8x10. M = 960/80 = 12.",
    difficulty: "Hard"
  },
  {
    id: 43,
    question: "Pipe A fills in 5 hrs, B in 8 hrs, C drains in 20 hrs. All open 2 hrs, then C closed. More time to fill?",
    options: ["50/13 hours","40/13 hours","18/13 hours","2 hours"],
    correct: 2,
    explanation: "LCM = 40. A=8, B=5, C=-2. Phase 1: 11x2=22. Remaining=18. A+B=13. Time=18/13 hrs.",
    difficulty: "Very Hard"
  },
  {
    id: 44,
    question: "A working alone: 8 hrs more than together. B alone: 18 hrs more than together. Together?",
    options: ["10 hours","12 hours","15 hours","8 hours"],
    correct: 1,
    explanation: "Together = t. A = t+8, B = t+18. 1/(t+8)+1/(t+18) = 1/t. Solving: t^2 = 144. t = 12.",
    difficulty: "Very Hard"
  },
  {
    id: 45,
    question: "X, Y, Z do task in 8, 12, 16 days. Take turns (X, Y, Z, repeat). Work done on which day?",
    options: ["Day 10","Day 11","Day 12","Day 13"],
    correct: 1,
    explanation: "LCM = 48. X=6, Y=4, Z=3. 3-day cycle: 13. 3 cycles (9 days): 39. Day 10 (X): 45. Day 11 (Y): needs 3, Y does 4. Done on day 11.",
    difficulty: "Very Hard"
  },
  {
    id: 46,
    question: "A fills 1/5 of tank per hr. B fills 1/3 of remaining. C fills 2/7 of remaining. Fraction empty after 3 hours?",
    options: ["4/21","8/21","8/35","17/35"],
    correct: 1,
    explanation: "After A: empty=4/5. B fills (1/3)(4/5)=4/15, empty=8/15. C fills (2/7)(8/15)=16/105, empty=8/15-16/105=40/105=8/21.",
    difficulty: "Very Hard"
  },
  {
    id: 47,
    question: "45 men work 16 days total. After 6 days, 30 more join. More days needed?",
    options: ["4 days","5 days","6 days","8 days"],
    correct: 2,
    explanation: "Total = 720. Done = 270. Remaining = 450. 75 men: 6 days.",
    difficulty: "Hard"
  },
  {
    id: 48,
    question: "A, B, C together in 10 days. Rates 1:2:3. C alone?",
    options: ["10 days","15 days","20 days","30 days"],
    correct: 2,
    explanation: "6x = 1/10. C = 3x = 3/60 = 1/20. C = 20 days.",
    difficulty: "Hard"
  },
  {
    id: 49,
    question: "Pipe fills in 12 hrs. Leak makes it 16 hrs. Leak empties half tank in?",
    options: ["12 hours","18 hours","24 hours","36 hours"],
    correct: 2,
    explanation: "Leak = 1/12-1/16 = 1/48. Full tank: 48 hrs. Half: 24 hrs.",
    difficulty: "Hard"
  },
  {
    id: 50,
    question: "8 children + 12 men finish in 9 days. 1 child = 1/2 man. 12 men alone?",
    options: ["8 days","12 days","15 days","9 days"],
    correct: 1,
    explanation: "8 children = 4 men. Total = 16 men in 9 days = 144 man-days. 12 men: 12 days.",
    difficulty: "Hard"
  },
  {
    id: 51,
    question: "Builder builds wall in 30 days. Assistant destroys 1/3 of builder's daily output. Wall done in?",
    options: ["35 days","40 days","45 days","50 days"],
    correct: 2,
    explanation: "Net = 1/30 - 1/90 = 2/90 = 1/45. Time = 45 days.",
    difficulty: "Very Hard"
  },
  {
    id: 52,
    question: "Man, woman, boy together: 3 days. Man alone: 6 days. Boy alone: 18 days. Woman alone?",
    options: ["9 days","12 days","15 days","8 days"],
    correct: 0,
    explanation: "1/w = 1/3-1/6-1/18 = (6-3-1)/18 = 2/18 = 1/9. Woman = 9 days.",
    difficulty: "Hard"
  },
  {
    id: 53,
    question: "Cistern leaks empty in 8 hrs. Tap adds 6 litres/hr. Now empties in 12 hrs. Capacity?",
    options: ["100 litres","120 litres","144 litres","150 litres"],
    correct: 2,
    explanation: "C/8-6 = C/12. C/8-C/12 = 6. C/24 = 6. C = 144.",
    difficulty: "Very Hard"
  },
  {
    id: 54,
    question: "3 pipes fill cistern in 6 hrs. After 2 hrs C closed. A and B fill rest in 7 hrs. C alone?",
    options: ["10 hours","12 hours","14 hours","16 hours"],
    correct: 2,
    explanation: "A+B+C = 1/6. In 2 hrs: 1/3. Remaining 2/3 by A+B in 7 hrs: A+B = 2/21. C = 1/6-2/21 = 3/42 = 1/14. C = 14 hrs.",
    difficulty: "Very Hard"
  },
  {
    id: 55,
    question: "5 men do work in 6 days. 10 women in 5 days. 5 men + 10 women work 2 days, men leave. 10 women finish rest in?",
    options: ["1 day","2 days","3 days","4 days"],
    correct: 1,
    explanation: "5M = 1/6/day (adjusted to 1/10). 10W = 1/5. Together = 3/10. 2 days = 3/5. Remaining = 2/5. 10W at 1/5: 2 days.",
    difficulty: "Very Hard"
  },
  {
    id: 56,
    question: "5 women or 8 children do work in 84 days. 10 women and 5 children together?",
    options: ["28 days","32 days","24 days","36 days"],
    correct: 1,
    explanation: "1w = 1/420, 1c = 1/672. 10w+5c = 16/672+5/672 = 21/672 = 1/32. Time = 32 days.",
    difficulty: "Hard"
  },
  {
    id: 57,
    question: "A does work in 12 days, B in 15 days, C destroys it in 10 days. All three working, time to complete?",
    options: ["60 days","30 days","20 days","Never"],
    correct: 2,
    explanation: "Net = 1/12+1/15-1/10 = (5+4-6)/60 = 3/60 = 1/20. Time = 20 days.",
    difficulty: "Hard"
  },
  {
    id: 58,
    question: "Anil: 5 days. Sunil: 6 days. Sanjay: 10 days. Anil works 2 days, Sunil 3 days. Sanjay finishes rest in?",
    options: ["2 days","1 day","3 days","1.5 days"],
    correct: 1,
    explanation: "Anil: 2/5. Sunil: 1/2. Total = 9/10. Remaining = 1/10. Sanjay = 1/10/day. Time = 1 day.",
    difficulty: "Hard"
  },
  {
    id: 59,
    question: "A can complete task in 20 days. Every 5th day A rests. Total calendar days?",
    options: ["24 days","25 days","23 days","22 days"],
    correct: 0,
    explanation: "4 working days per 5-day cycle: 1/5 work per cycle. 5 cycles (25 calendar days) but last rest day unneeded: work done on day 24. Total = 24.",
    difficulty: "Very Hard"
  },
  {
    id: 60,
    question: "6 men do work in 12 days. 8 women in 18 days. 1 man : 1 woman efficiency ratio?",
    options: ["2:1","3:2","4:3","3:1"],
    correct: 0,
    explanation: "1M = 1/72/day. 1W = 1/144/day. Ratio = 2:1.",
    difficulty: "Hard"
  },
  {
    id: 61,
    question: "Workers planned to finish in 20 days. 10 absent, rest did it in 24 days. Original group size?",
    options: ["40","50","60","30"],
    correct: 2,
    explanation: "n x 20 = (n-10) x 24. 4n = 240. n = 60.",
    difficulty: "Hard"
  },
  {
    id: 62,
    question: "A and B work for Rs. 5700. A: 10 days, B: 15 days. With C they finish in 5 days. C's share?",
    options: ["Rs. 700","Rs. 950","Rs. 1500","Rs. 500"],
    correct: 1,
    explanation: "A: 5/10 = 1/2. B: 5/15 = 1/3. C: 1-1/2-1/3 = 1/6. Share = 5700/6 = Rs. 950.",
    difficulty: "Very Hard"
  },
  {
    id: 63,
    question: "A alone: 35 days. B is 40% more efficient. B alone?",
    options: ["20 days","22 days","25 days","28 days"],
    correct: 2,
    explanation: "B time = 35/1.4 = 25 days.",
    difficulty: "Hard"
  },
  {
    id: 64,
    question: "20 men do work in 15 days at 8 hrs/day. Days for 25 men at 10 hrs/day?",
    options: ["8.4 days","9 days","9.6 days","10 days"],
    correct: 2,
    explanation: "20x15x8 = 25xDx10. D = 2400/250 = 9.6.",
    difficulty: "Hard"
  },
  {
    id: 65,
    question: "Contractor: 25 labourers, 40-day plan. After 20 days, 25 more joined, finished 5 days early. Without extras, delay beyond 40?",
    options: ["5 days","10 days","4 days","8 days"],
    correct: 1,
    explanation: "Work = 25x20 + 50x15 = 1250. Without extra: 1250/25 = 50 days. Delay = 10.",
    difficulty: "Hard"
  },
  {
    id: 66,
    question: "A does 1/10 work/day, B does 1/15. Alternating (A first), total days?",
    options: ["12 days","11 days","13 days","10 days"],
    correct: 0,
    explanation: "LCM = 30. A=3, B=2. 2-day cycle: 5. 6 cycles = 30 = 12 days.",
    difficulty: "Hard"
  },
  {
    id: 67,
    question: "Pipe fills in 15 hrs. Another in 20 hrs. Third empties in 25 hrs. All open 5 hrs: fraction filled?",
    options: ["23/60","11/30","7/20","1/3"],
    correct: 0,
    explanation: "Net = (20+15-12)/300 = 23/300 per hr. In 5 hrs = 23/60.",
    difficulty: "Very Hard"
  },
  {
    id: 68,
    question: "Planned 60 days with 60 men. After 40 days only 2/5 done. Extra men needed to finish on time?",
    options: ["60","80","90","120"],
    correct: 3,
    explanation: "60 men x 40 days = 2400 man-days for 2/5. Total = 6000. Remaining 3600 in 20 days = 180 men. Extra = 120.",
    difficulty: "Very Hard"
  },
  {
    id: 69,
    question: "Two workers together: 24 days. A at 2x speed, B at 1/3 speed: 18 days. A alone (normal)?",
    options: ["40 days","48 days","36 days","30 days"],
    correct: 0,
    explanation: "a+b = 1/24. 2a+b/3 = 1/18. Solving: 5a/3 = 1/24. a = 1/40. A = 40 days.",
    difficulty: "Very Hard"
  },
  {
    id: 70,
    question: "3 inlets fill in 4, 8, 12 hrs. Outlet empties in 6 hrs. All open, time to fill?",
    options: ["24/5 hours","3 hours","6 hours","24/7 hours"],
    correct: 3,
    explanation: "LCM = 24. Inlets: 6+3+2 = 11. Outlet: -4. Net = 7. Time = 24/7 hrs.",
    difficulty: "Very Hard"
  },
  {
    id: 71,
    question: "Taps A (30 min), B (20 min) fill. C (40 min) empties. All open 10 min, C closed. More time to fill?",
    options: ["3 min","4 min","5 min","6 min"],
    correct: 2,
    explanation: "LCM = 120. A=4, B=6, C=-3. All: 7/min. 10 min = 70. Remaining = 50. A+B = 10/min. Time = 5 min.",
    difficulty: "Very Hard"
  },
  {
    id: 72,
    question: "A on day 1, B day 2, alternating. A: 36 days, B: 12 days. Total days?",
    options: ["16 days","18 days","14 days","15 days"],
    correct: 1,
    explanation: "LCM = 36. A=1, B=3. 2-day cycle: 4. 8 cycles (16 days): 32. Day 17 (A): 33. Day 18 (B): 36. Done in 18.",
    difficulty: "Very Hard"
  },
  {
    id: 73,
    question: "P, Q, R type 216 pages in 4 hrs. R-Q = Q-P. 5R = 7P. P's hourly rate?",
    options: ["15","18","21","12"],
    correct: 0,
    explanation: "Total = 54/hr. 2Q = P+R, 3Q = 54, Q = 18. P+R = 36. 5R = 7P: R = 7P/5. 12P/5 = 36. P = 15.",
    difficulty: "Very Hard"
  },
  {
    id: 74,
    question: "A: 6 days, B: 8 days. For Rs. 6400, with C done in 3 days. C's share?",
    options: ["Rs. 600","Rs. 800","Rs. 1000","Rs. 1200"],
    correct: 1,
    explanation: "A: 1/2. B: 3/8. C: 1/8. Share = 6400/8 = Rs. 800.",
    difficulty: "Very Hard"
  },
  {
    id: 75,
    question: "Garrison of 200 men, provisions 45 days. After 15 days, 60 leave. More days?",
    options: ["30 days","40 days","300/7 days","50 days"],
    correct: 2,
    explanation: "Total = 9000. Used = 3000. Remaining = 6000. 140 men: 6000/140 = 300/7 days.",
    difficulty: "Very Hard"
  },
  {
    id: 76,
    question: "A does work in 10, B in 20. Together 5 days. Fraction done?",
    options: ["1/2","3/4","2/3","5/6"],
    correct: 1,
    explanation: "Rate = 3/20. 5 days = 3/4.",
    difficulty: "Hard"
  },
  {
    id: 77,
    question: "Efficiency of A is 2x B. Together in 14 days. A starts alone 7 days, B takes over. B needs how many more days?",
    options: ["21 days","28 days","14 days","35 days"],
    correct: 1,
    explanation: "3r = 1/14. A = 1/21, B = 1/42. A does 7/21 = 1/3. Remaining 2/3. B: (2/3)x42 = 28 days.",
    difficulty: "Very Hard"
  },
  {
    id: 78,
    question: "A builds 1/12 per day. B destroys 1/8 per day. A worked 6 days alone. Both start. How many days to destroy the built wall?",
    options: ["6 days","8 days","12 days","24 days"],
    correct: 2,
    explanation: "A built 6/12 = 1/2. Net destruction = 1/8-1/12 = 1/24 per day. Time = (1/2)/(1/24) = 12 days.",
    difficulty: "Very Hard"
  },
  {
    id: 79,
    question: "A can do work in 36 days. B assists on every 3rd day only. Work finishes in 27 days. B alone?",
    options: ["81 days","108 days","54 days","36 days"],
    correct: 3,
    explanation: "A works 27 days: 27/36 = 3/4. B works 9 days: 1/4. B rate = 1/36. B alone = 36 days.",
    difficulty: "Very Hard"
  },
  {
    id: 80,
    question: "A at 80% of B's efficiency. B at 75% of C's. C does work in 12 days. A and B together?",
    options: ["80/9 days","9 days","10 days","8 days"],
    correct: 0,
    explanation: "C = 1/12. B = 3/48 = 1/16. A = 4/80 = 1/20. A+B = 9/80. Time = 80/9 days.",
    difficulty: "Very Hard"
  },
  {
    id: 81,
    question: "Two pipes fill cistern in 20 and 30 min. Both opened, first turned off after t min, fills 10 min later. Find t.",
    options: ["8 min","10 min","12 min","15 min"],
    correct: 0,
    explanation: "t/20+(t+10)/30 = 1. 3t+2t+20 = 60. 5t = 40. t = 8.",
    difficulty: "Hard"
  },
  {
    id: 82,
    question: "A: 20 days, B: 30 days. Together 5 days, A leaves. B+C (40 days alone) join after 3 more days of B alone. B+C finish rest in?",
    options: ["58/7 days","10 days","8 days","12 days"],
    correct: 0,
    explanation: "LCM(20,30,40)=120. A=6,B=4,C=3. Phase 1(A+B,5d):50. Phase 2(B,3d):12. Done=62. Remaining=58. B+C=7/day. Time=58/7.",
    difficulty: "Very Hard"
  },
  {
    id: 83,
    question: "A, B, C work at 4, 7, 5 pages/hr in shifts (A hr1, B hr2, C hr3, repeat). Hours to type 96 pages?",
    options: ["15 hours","16 hours","17 hours","18 hours"],
    correct: 3,
    explanation: "3-hr cycle: 16 pages. 96/16 = 6 cycles = 18 hours.",
    difficulty: "Very Hard"
  },
  {
    id: 84,
    question: "A and B work for Rs. 2400. A: 8 days, B: 12 days. With C finished in 4 days. C's share?",
    options: ["Rs. 200","Rs. 300","Rs. 400","Rs. 500"],
    correct: 2,
    explanation: "A: 1/2. B: 1/3. C: 1/6. Share = 2400/6 = Rs. 400.",
    difficulty: "Hard"
  },
  {
    id: 85,
    question: "12 men or 15 women do work in 14 days. 7 men and 5 women?",
    options: ["12 days","14 days","16 days","168/11 days"],
    correct: 3,
    explanation: "A+B+C = 200/day. A+C = 120/day. B+C = 130/day. B = 200-120 = 80. A = 200-130 = 70. C = 200-80-70 = 50.",
    difficulty: "Hard"
  },
  {
    id: 86,
    question: "A and B together: 12 days. A at double speed, B at half speed: 9 days. A alone (normal)?",
    options: ["36 days","24 days","108/5 days","20 days"],
    correct: 2,
    explanation: "a+b = 1/12. 2a+b/2 = 1/9. Multiply eq2 by 2: 4a+b = 2/9. Subtract eq1: 3a = 2/9-1/12 = 5/36. a = 5/108. A = 108/5 days.",
    difficulty: "Very Hard"
  },
  {
    id: 87,
    question: "A does work in 10 days, B in 20 days. They work 5 days together. Work left?",
    options: ["1/2","1/4","2/5","3/10"],
    correct: 1,
    explanation: "Rate = 3/20. 5 days = 3/4. Remaining = 1/4.",
    difficulty: "Hard"
  },
  {
    id: 88,
    question: "A pipe fills in x hrs, another empties in y hrs. Fill:empty rate ratio = 3:2. Together fill in 15 hrs. x = ?",
    options: ["5 hours","10 hours","6 hours","9 hours"],
    correct: 0,
    explanation: "y/x = 3/2, y = 3x/2. Net = 1/x-2/(3x) = 1/(3x) = 1/15. x = 5.",
    difficulty: "Very Hard"
  },
  {
    id: 89,
    question: "A and B do work in 45 and 40 days. Start together, A leaves after some days. B finishes rest in 23 days. A left after?",
    options: ["9 days","11 days","7 days","12 days"],
    correct: 0,
    explanation: "d(17/360) + 23/40 = 1. 17d/360 = 17/40. d = 9.",
    difficulty: "Very Hard"
  },
  {
    id: 90,
    question: "A fills 1/4 tank per hour. B fills 1/3 of remaining. After A then B each work 1 hour, fraction filled?",
    options: ["1/2","7/12","1/4","5/12"],
    correct: 0,
    explanation: "After A: 1/4 filled. B fills 1/3 of 3/4 = 1/4. Total = 1/2.",
    difficulty: "Very Hard"
  },
  {
    id: 91,
    question: "A works on project 10 days: 40% done. B joins, together they finish rest in 10 more days. Together from start?",
    options: ["50/3 days","15 days","16 and 2/3 days","18 days"],
    correct: 0,
    explanation: "A = 4%/day. A+B do 60% in 10 days = 6%/day. B = 2%. Together from start: 6%/day. 100/6 = 50/3 days.",
    difficulty: "Very Hard"
  },
  {
    id: 92,
    question: "Pipe can fill tank in 'x' hours and another empties in 'y' hours. x = 5, y = 15. Net time to fill?",
    options: ["7.5 hours","10 hours","15/2 hours","6 hours"],
    correct: 0,
    explanation: "Net = 1/5-1/15 = 2/15. Time = 15/2 = 7.5 hours.",
    difficulty: "Very Hard"
  },
  {
    id: 93,
    question: "20 men do work in 10 days. After 5 days, work is only 1/3 done (behind schedule). Extra men needed to finish on time?",
    options: ["10","20","8","15"],
    correct: 0,
    explanation: "A rate = 1/3 per 5 days by 20 men = 100 effective man-days for 1/3. Total = 300 man-days. Remaining 2/3 = 200 man-days in 5 days needs 40 men. Extra = 40 - 20 = 20.",
    difficulty: "Very Hard"
  },
  {
    id: 94,
    question: "A does work in 10 days. B does it in 15 days. They work together for 3 days then both leave. Fraction remaining?",
    options: ["1/2","3/10","7/10","2/5"],
    correct: 0,
    explanation: "Rate = 1/10+1/15 = 1/6. 3 days = 1/2. Remaining = 1/2.",
    difficulty: "Very Hard"
  },
  {
    id: 95,
    question: "X does work in 40 days. Works 8 days. Y finishes in 16 days. Together from start?",
    options: ["40/3 days","12 days","15 days","10 days"],
    correct: 0,
    explanation: "X: 1/5 in 8 days. Y does 4/5 in 16 = Y full 20 days. Together = 800/60 = 40/3.",
    difficulty: "Very Hard"
  },
  {
    id: 96,
    question: "A does 3/5 of work in 9 days, calls B. They finish rest in 4 days. B alone?",
    options: ["20 days","24 days","30 days","36 days"],
    correct: 2,
    explanation: "A full = 15 days. (1/15+1/B)x4 = 2/5. 1/B = 1/10-1/15 = 1/30. B = 30.",
    difficulty: "Very Hard"
  },
  {
    id: 97,
    question: "A alone: 6 days. B alone: 8 days. They work alternately, A starting. When complete?",
    options: ["6 and 3/4 days","7 days","6 and 3/8 days","7 and 1/4 days"],
    correct: 0,
    explanation: "LCM = 24. A=4,B=3. 2-day cycle:7. 3 cycles (6d):21. Day 7 (A): need 3, does 4/day: 3/4 day. Total = 6 and 3/4.",
    difficulty: "Very Hard"
  },
  {
    id: 98,
    question: "A, B, C earn Rs. 300/day total. A+C earn twice B. B+C earn thrice A. Find C.",
    options: ["Rs. 75","Rs. 100","Rs. 125","Rs. 150"],
    correct: 2,
    explanation: "A+C = 2B: 3B = 300, B = 100. A+C = 200. B+C = 3A: (100+C)/3 = A. Solving: C = 125.",
    difficulty: "Very Hard"
  },
  {
    id: 99,
    question: "P and Q do work in 15 and 45 days. Start together. P leaves 5 days early. Total days?",
    options: ["12 days","14 days","15 days","10 days"],
    correct: 2,
    explanation: "(d-5)/15+d/45 = 1. 3(d-5)+d = 45. 4d = 60. d = 15.",
    difficulty: "Very Hard"
  },
  {
    id: 100,
    question: "A works alone: 8 hrs more than together. B alone: 18 hrs more. Together?",
    options: ["10 hours","12 hours","15 hours","8 hours"],
    correct: 1,
    explanation: "t^2 = (t+8-t)(t+18-t) = 8x18 = 144. t = 12 hours.",
    difficulty: "Very Hard"
  }
];
