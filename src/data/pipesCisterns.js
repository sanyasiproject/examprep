export const theory = [
  {
    title: "Inlet and Outlet Pipes — Basics",
    content:
      "A pipe connected to a tank or cistern is called an inlet if it fills the tank and an outlet if it empties it. If an inlet pipe can fill a tank in T hours, the part of the tank filled in 1 hour is 1/T. Similarly, if an outlet pipe can empty a full tank in T hours, the part emptied in 1 hour is 1/T. The key idea is to work with rates (fraction of tank per unit time) rather than absolute volumes. When a problem states 'Pipe A fills in 10 hours', the rate of A is 1/10 tank per hour. Rates are always positive for inlets and treated as negative (or subtracted) for outlets when computing net effect."
  },
  {
    title: "Combined Work of Multiple Pipes",
    content:
      "When two or more pipes work together, their individual rates are added (for inlets) or subtracted (for outlets) to get the net rate. If Pipe A fills in 'a' hours and Pipe B fills in 'b' hours, opening both together gives a combined rate of (1/a + 1/b). The time to fill the tank together is 1/(1/a + 1/b) = ab/(a+b). If Pipe A is an inlet (rate 1/a) and Pipe C is an outlet (rate 1/c), the net filling rate is (1/a - 1/c) and the tank fills in ac/(c - a) hours, provided c > a. Always ensure the net rate is positive for filling; if negative, the tank is being emptied."
  },
  {
    title: "Pipes Opened Alternately or at Intervals",
    content:
      "In many problems, pipes are not opened simultaneously for the entire duration. They may be opened in turns — for example, Pipe A for 1 minute, then Pipe B for 1 minute, and so on. To solve such problems, calculate the work done in one complete cycle (e.g., 2 minutes if two pipes alternate every minute). Then find how many full cycles are needed to fill the tank, and handle any remaining fraction separately. Another variant involves one pipe being opened first for some time and then another pipe joining. In that case, compute the work done by the first pipe alone, subtract from 1, and then compute the time for the remaining work with both pipes together."
  },
  {
    title: "Leakage Problems",
    content:
      "A leak in a tank acts like an outlet pipe. If a pipe can fill a tank in 'a' hours without a leak, but takes 'b' hours with a leak (b > a), then the rate of the leak is (1/a - 1/b). The time for the leak alone to empty a full tank is ab/(b - a). Leakage problems typically give you the filling time with and without the leak and ask you to find the leak rate or the time the leak alone takes to empty the tank. The approach is always: Net rate = Inlet rate - Leak rate, and you solve for the unknown."
  },
  {
    title: "Time-Based and Efficiency Pipe Problems",
    content:
      "Some problems involve pipes with different efficiencies or pipes whose rates change over time. For example, the flow rate might decrease each hour due to pressure drop. In such cases, compute the work done in each individual hour (or time unit) separately and sum until the total reaches 1 (full tank). Another category involves finding when to close a pipe so that the tank is full at a specific time. Here, let the outlet run for 't' hours; write the equation: (inlet rate x total time) - (outlet rate x t) = 1, and solve for t."
  },
  {
    title: "Cistern Problems with Multiple Conditions",
    content:
      "Advanced problems combine several concepts: multiple inlets and outlets, some opened at different times, with or without leakage. The strategy is always the same — express every pipe's contribution as a rate, account for the duration each pipe is open, set up the equation Total Work = 1 (for filling) or 0 (for finding when the tank becomes empty), and solve. Using LCM of the filling/emptying times to convert rates into whole-number units of work often simplifies arithmetic in competitive exam settings."
  }
];

export const formulas = [
  {
    title: "Rate of Filling",
    formula: "Rate = 1/T",
    description:
      "If a pipe fills a tank in T hours, the fraction of the tank filled per hour is 1/T."
  },
  {
    title: "Rate of Emptying",
    formula: "Rate = 1/T",
    description:
      "If an outlet pipe empties a full tank in T hours, the fraction emptied per hour is 1/T."
  },
  {
    title: "Combined Filling Rate (Two Inlets)",
    formula: "Combined Rate = 1/a + 1/b",
    description:
      "When two inlet pipes with individual times 'a' and 'b' hours work together, the combined rate is the sum of individual rates."
  },
  {
    title: "Time to Fill Together (Two Inlets)",
    formula: "Time = ab / (a + b)",
    description:
      "Two inlet pipes filling in 'a' and 'b' hours respectively will together fill the tank in ab/(a+b) hours."
  },
  {
    title: "Net Rate with Inlet and Outlet",
    formula: "Net Rate = 1/a - 1/b",
    description:
      "If an inlet fills in 'a' hours and an outlet empties in 'b' hours, the net filling rate is 1/a - 1/b (positive means filling, negative means emptying)."
  },
  {
    title: "Time to Fill with Inlet and Outlet",
    formula: "Time = ab / (b - a)",
    description:
      "When an inlet (time a) and outlet (time b) work together and b > a, the tank fills in ab/(b - a) hours."
  },
  {
    title: "Three Pipes Combined",
    formula: "Net Rate = 1/a + 1/b - 1/c",
    description:
      "For two inlets (a, b hours) and one outlet (c hours) working together, the net filling rate is 1/a + 1/b - 1/c."
  },
  {
    title: "Leak Rate",
    formula: "Leak Rate = 1/a - 1/b",
    description:
      "If a pipe fills a tank in 'a' hours without leak and 'b' hours with leak, the leak rate is 1/a - 1/b."
  },
  {
    title: "Time for Leak to Empty",
    formula: "Time = ab / (b - a)",
    description:
      "The leak alone empties the full tank in ab/(b - a) hours, where 'a' is filling time without leak and 'b' is filling time with leak."
  },
  {
    title: "Alternating Pipes — Work Per Cycle",
    formula: "Work per cycle = 1/a + 1/b (for 2 units of time)",
    description:
      "If Pipe A works for 1 hour then Pipe B for 1 hour alternately, work in each 2-hour cycle is 1/a + 1/b."
  },
  {
    title: "Part Filled in Given Time",
    formula: "Part filled = Rate x Time",
    description:
      "The fraction of tank filled equals the rate of filling multiplied by the time the pipe is open."
  },
  {
    title: "Remaining Work",
    formula: "Remaining = 1 - (work already done)",
    description:
      "After some pipes have worked for a certain time, the remaining fraction to be filled is 1 minus the work already completed."
  },
  {
    title: "Time for Remaining Work",
    formula: "Time = Remaining Work / Rate",
    description:
      "The time needed to complete the remaining fraction of the tank equals the remaining work divided by the applicable rate."
  },
  {
    title: "LCM Method for Rates",
    formula: "Total capacity = LCM of individual times",
    description:
      "Take LCM of all filling/emptying times as the tank capacity in units. Each pipe's rate becomes an integer (capacity / its time), simplifying arithmetic."
  },
  {
    title: "Pipe Opened After Delay",
    formula: "1/a * t1 + (1/a + 1/b) * t2 = 1",
    description:
      "If Pipe A works alone for t1 hours and then both A and B work for t2 hours to fill the tank, this equation holds with total time = t1 + t2."
  }
];

export const sampleQuestions = [
  {
    id: 1,
    question:
      "Pipe A can fill a tank in 12 hours and Pipe B can fill the same tank in 18 hours. If both pipes are opened together, how long will it take to fill the tank?",
    solution:
      "Rate of A = 1/12 per hour. Rate of B = 1/18 per hour. Combined rate = 1/12 + 1/18 = 3/36 + 2/36 = 5/36 per hour. Time to fill = 36/5 = 7.2 hours = 7 hours 12 minutes."
  },
  {
    id: 2,
    question:
      "A pipe can fill a tank in 10 hours. Due to a leak at the bottom, the tank is filled in 15 hours. How long will the leak take to empty a full tank?",
    solution:
      "Filling rate without leak = 1/10. Filling rate with leak = 1/15. Leak rate = 1/10 - 1/15 = 3/30 - 2/30 = 1/30. The leak alone empties the tank in 30 hours."
  },
  {
    id: 3,
    question:
      "Pipe A fills a tank in 6 hours. Pipe B empties it in 8 hours. If both are opened together, how long does it take to fill the tank?",
    solution:
      "Rate of A (inlet) = 1/6. Rate of B (outlet) = 1/8. Net rate = 1/6 - 1/8 = 4/24 - 3/24 = 1/24. Time to fill = 24 hours."
  },
  {
    id: 4,
    question:
      "Two pipes A and B can fill a tank in 20 and 30 minutes respectively. If both are opened alternately for 1 minute each starting with A, how long will it take to fill the tank?",
    solution:
      "In each 2-minute cycle: A fills 1/20 and B fills 1/30. Work per cycle = 1/20 + 1/30 = 3/60 + 2/60 = 5/60 = 1/12. After 12 cycles (24 minutes), tank is full. So it takes 24 minutes."
  },
  {
    id: 5,
    question:
      "Three pipes A, B, and C can fill a tank in 10, 15, and 20 hours respectively. If all three are opened together, how long will it take to fill the tank?",
    solution:
      "Rate of A = 1/10, B = 1/15, C = 1/20. Combined rate = 1/10 + 1/15 + 1/20. LCM of 10, 15, 20 = 60. So rates = 6/60 + 4/60 + 3/60 = 13/60. Time = 60/13 hours = 4 hours and 36.9 minutes, approximately 4 hours 37 minutes."
  }
];

export const practiceQuestions = [
  {
    "id": 1,
    "question": "Two pipes can fill a cistern separately in 36 minutes and 45 minutes, respectively. A waste pipe can drain off 40 litres per minute. If all the three pipes are opened, the cistern fills in one hour. The capacity (in litres of the cistern) is:",
    "options": [
      "600",
      "1200",
      "300",
      "400"
    ],
    "correct": 1,
    "answer": "1200",
    "solution": "Let the capacity be C litres.\nFilling rates: C/36 and C/45 litres per minute; waste pipe removes 40 litres per minute.\nAll three together fill it in 60 minutes, so C/36 + C/45 − 40 = C/60.\nMultiply by 180: 5C + 4C − 3C = 7200, so 6C = 7200.\nC = 1200 litres.",
    "exam": "CHSL Tier II - 10 Jan 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 2,
    "question": "14 pumps working 8 hours a day can empty a completely filled reservoir in 18 days. How many such pumps working 12 hours a day will empty the same reservoir in 4 days?",
    "options": [
      "24",
      "42",
      "38",
      "35"
    ],
    "correct": 1,
    "answer": "42",
    "solution": "Work is constant, so pumps × days × hours stays equal.\n14 × 18 × 8 = P × 4 × 12.\nP = 2016 ÷ 48 = 42 pumps.",
    "exam": "GD Con - 29 Feb 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 3,
    "question": "An inlet pipe can fill an empty tank in 140 hours while an outlet pipe drains a completely-filled tank in 63 hours. If 8 inlet pipes and y outlet pipes are opened simultaneously, when the tank is empty, then the tank gets completely filled in 105 hours. Find the value of y.",
    "options": [
      "1",
      "4",
      "2",
      "3"
    ],
    "correct": 3,
    "answer": "3",
    "solution": "Take capacity = LCM(140, 63) = 1260 units.\nInlet rate = 1260/140 = 9 units/h; outlet rate = 1260/63 = 20 units/h.\nRequired net rate = 1260/105 = 12 units/h.\n8 × 9 − 20y = 12, so 72 − 20y = 12.\n20y = 60, y = 3.",
    "exam": "CGL - 14 July 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 4,
    "question": "Pipe A can fill an empty tank in 18 hours and pipe B can fill the same empty tank in 24 hours. If both pipes are opened simultaneously, how much time (in hours) will they take to fill the empty tank?",
    "options": [
      "11 3/7",
      "10 1/7",
      "10 2/7",
      "11 2/7"
    ],
    "correct": 2,
    "answer": "10 2/7",
    "solution": "Take capacity = LCM(18, 24) = 72 units.\nA fills 4 units/h, B fills 3 units/h.\nTogether: 7 units/h.\nTime = 72/7 = 10 2/7 hours.",
    "exam": "CGL - 14 July 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 5,
    "question": "An inlet pipe can fill an empty tank in 120 hours while an outlet pipe drains a completely-filled tank in 54 hours. If 8 inlet pipes and 3 outlet pipes are opened simultaneously, when the tank is empty, then in how many hours will the tank get completely filled?",
    "options": [
      "81",
      "96",
      "72",
      "90"
    ],
    "correct": 3,
    "answer": "90",
    "solution": "Take capacity = LCM(120, 54) = 1080 units.\nInlet rate = 9 units/h; outlet rate = 20 units/h.\nNet rate = 8 × 9 − 3 × 20 = 72 − 60 = 12 units/h.\nTime = 1080/12 = 90 hours.",
    "exam": "CGL - 20 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 6,
    "question": "Inlet Pipes A and B can together fill an empty tank in 1.5 hours. Outlet Pipe C, when opened alone, can empty the completely filled tank, in 4.5 hours. When only Pipes A and C are opened together, the empty tank is filled in 6 hours. Find the time taken by Pipe B, when opened alone, to fill the empty tank.",
    "options": [
      "3 hours 30 minutes",
      "3 hours 36 minutes",
      "3 hours 32 minutes",
      "3 hours 40 minutes"
    ],
    "correct": 1,
    "answer": "3 hours 36 minutes",
    "solution": "Take capacity = 18 units (LCM of 3/2, 9/2 and 6).\nA + B = 18 ÷ 1.5 = 12 units/h; C empties 18 ÷ 4.5 = 4 units/h.\nA − C = 18/6 = 3, so A = 3 + 4 = 7 units/h.\nB = 12 − 7 = 5 units/h.\nB alone: 18/5 = 3.6 h = 3 hours 36 minutes.",
    "exam": "CGL - 19 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 7,
    "question": "Pipe A can fill a tank in 12 minutes; pipe B can fill it in 18 minutes, and pipe C can empty the full tank in 36 minutes. If all the pipes are opened simultaneously, how much time will it take to fill the empty tank completely?",
    "options": [
      "7 minutes 30 seconds",
      "10 minutes",
      "9 minutes",
      "6 minutes"
    ],
    "correct": 2,
    "answer": "9 minutes",
    "solution": "Take capacity = LCM(12, 18, 36) = 36 units.\nA = 3, B = 2 units/min fill; C = 1 unit/min empties.\nNet rate = 3 + 2 − 1 = 4 units/min.\nTime = 36/4 = 9 minutes.",
    "exam": "CGL - 20 July 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 8,
    "question": "An inlet pipe can fill an empty tank in 4 1/2 hours while an outlet pipe drains a completely filled tank in 7 1/5 hours. The tank is initially empty, and the two pipes are alternately opened for an hour each, till the tank is completely filled, starting with the inlet pipe. In how many hours will the tank be completely filled?",
    "options": [
      "24",
      "20 1/4",
      "20 3/4",
      "22 3/8"
    ],
    "correct": 2,
    "answer": "20 3/4",
    "solution": "Inlet time 9/2 h, outlet time 36/5 h; take capacity = 36 units.\nInlet adds 8 units/h, outlet removes 5 units/h, so each 2-hour cycle adds 3 units.\nThe tank fills during an inlet hour once level + 8 reaches 36, i.e. level ≥ 28.\nAfter 10 cycles (20 h) the level is 30 units (after 9 cycles it is 27, and 27 + 8 < 36).\nRemaining 6 units take 6/8 = 3/4 h.\nTotal = 20 3/4 hours.",
    "exam": "CGL - 21 July 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 9,
    "question": "Two pipes S1 and S2 alone can fill an empty tank in 15 hours and 20 hours respectively. Pipe S3 alone can empty that completely filled tank in 40 hours. Firstly both pipes S1 and S2 are opened and after 2 hour pipe S3 is also opened. In how much time tank will be completely filled after S3 is opened?",
    "options": [
      "90/17 hours",
      "89/12 hours",
      "90/13 hours",
      "92/11 hours"
    ],
    "correct": 3,
    "answer": "92/11 hours",
    "solution": "Take capacity = LCM(15, 20, 40) = 120 units.\nS1 = 8, S2 = 6 units/h fill; S3 empties 3 units/h.\nIn the first 2 hours S1 and S2 fill 2 × 14 = 28 units.\nRemaining = 92 units at net rate 8 + 6 − 3 = 11 units/h.\nTime after S3 opens = 92/11 hours.",
    "exam": "CGL - 21 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 10,
    "question": "The speed of a boat in standing water is 6 km/h and the speed of the stream is 2.5 km/h. A man rows to a place at a distance of 59.5 kilometres and comes back to the starting point. The total time taken by him is:",
    "options": [
      "16 hours",
      "24 hours",
      "22 hours",
      "18 hours"
    ],
    "correct": 1,
    "answer": "24 hours",
    "solution": "Downstream speed = 6 + 2.5 = 8.5 km/h.\nUpstream speed = 6 − 2.5 = 3.5 km/h.\nTime downstream = 59.5/8.5 = 7 h; time upstream = 59.5/3.5 = 17 h.\nTotal time = 7 + 17 = 24 hours.",
    "exam": "CPO - 04 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 11,
    "question": "An inlet pipe can fill an empty tank in 3.6 hours, while an outlet pipe can drain a completely-filled tank in 6.3 hours. If both the pipes are opened simultaneously when the tank is empty, in how many hours will the tank get completely filled?",
    "options": [
      "9.0",
      "8.4",
      "8.1",
      "8.7"
    ],
    "correct": 1,
    "answer": "8.4",
    "solution": "Take capacity = LCM(3.6, 6.3) = 25.2 units.\nInlet rate = 25.2/3.6 = 7 units/h; outlet rate = 25.2/6.3 = 4 units/h.\nNet rate = 7 − 4 = 3 units/h.\nTime = 25.2/3 = 8.4 hours.",
    "exam": "CPO - 04 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 12,
    "question": "Two pipes can fill a cistern in 12 hours and 16 hours, respectively. The pipes are opened simultaneously and it is found that due to leakage at the bottom, it takes 90 minutes more to fill the cistern. How much time will the leakage take to empty the completely filled tank?",
    "options": [
      "36 29/49 h",
      "38 10/49 h",
      "39 13/49 h",
      "37 15/49 h"
    ],
    "correct": 1,
    "answer": "38 10/49 h",
    "solution": "Take capacity = LCM(12, 16) = 48 units; rates 4 and 3, total 7 units/h.\nWithout leak: 48/7 h. With leak: 48/7 + 3/2 = 117/14 h.\nNet rate with leak = 48 ÷ (117/14) = 672/117 = 224/39 units/h.\nLeak rate = 7 − 224/39 = 49/39 units/h.\nLeak empties the tank in 48 ÷ (49/39) = 1872/49 = 38 10/49 hours.",
    "exam": "CPO - 04 Oct 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 13,
    "question": "A tyre has two punctures. The first punctures alone would have made the tyre flat in 45 minutes, and the second puncture alone would have done it in 90 minutes. If air leaks out at a constant rate, then how long (in minutes) does it take for both the punctures together to make the tyre flat?",
    "options": [
      "45",
      "40",
      "30",
      "15"
    ],
    "correct": 2,
    "answer": "30",
    "solution": "Take total air = LCM(45, 90) = 90 units.\nFirst puncture leaks 2 units/min, second leaks 1 unit/min.\nTogether: 3 units/min.\nTime = 90/3 = 30 minutes.",
    "exam": "CGL - 21 April 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 14,
    "question": "A container is normally filled in 5 hours. However, it takes 6 hours when there is a leak at the bottom. If the container is full, in what time would the leak empty it, if no water is allowed into the container during that period?",
    "options": [
      "5 h",
      "6 h",
      "15 h",
      "30 h"
    ],
    "correct": 3,
    "answer": "30 h",
    "solution": "Take capacity = LCM(5, 6) = 30 units.\nPipe alone fills 30/5 = 6 units/h.\nPipe with leak fills 30/6 = 5 units/h.\nLeak rate = 6 − 5 = 1 unit/h.\nLeak empties the full container in 30/1 = 30 hours.",
    "exam": "CHSL - 30 May 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 15,
    "question": "Manoj and his wife Swathi fill a tank with water fetched from a well. Manoj fetches 5 litres of water in 4 minutes whereas Swathi fetches 4 litres of water in 5 minutes. Find the time taken by them together to fetch 205 litres of water.",
    "options": [
      "2 hours",
      "80 minutes",
      "100 minutes",
      "1 hour 30 minutes"
    ],
    "correct": 2,
    "answer": "100 minutes",
    "solution": "Manoj's rate = 5/4 litres/min; Swathi's rate = 4/5 litres/min.\nCombined rate = 5/4 + 4/5 = 41/20 litres/min.\nTime for 205 litres = 205 ÷ (41/20) = 205 × 20/41.\n= 100 minutes.",
    "exam": "CHSL - 3 June 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 16,
    "question": "A pipe can fill a tank in 15 hours. Due to leakage in the bottom it is filled in 20 hours. If the tank is full, and the pipe is closed, how much time will the leak take to empty the entire tank?",
    "options": [
      "60 hrs",
      "50 hrs",
      "40 hrs",
      "30 hrs"
    ],
    "correct": 0,
    "answer": "60 hrs",
    "solution": "Take tank capacity = LCM(15, 20) = 60 units.\nPipe A alone fills 60/15 = 4 units/hour.\nWith the leak, net filling rate = 60/20 = 3 units/hour.\nLeak empties 4 − 3 = 1 unit/hour.\nLeak alone empties the full tank in 60/1 = 60 hours.",
    "exam": "CHSL - 2 June 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 17,
    "question": "Pipe A can fill an empty cistern in 6 hours and pipe B can fill the same empty cistern in 8 hours. Both the pipes are opened simultaneously but after two hours, pipe A is closed. How many hours will B take to fill the remaining part of the cistern?",
    "options": [
      "2",
      "3 1/3",
      "3 2/3",
      "4"
    ],
    "correct": 1,
    "answer": "3 1/3",
    "solution": "Take capacity = LCM(6, 8) = 24 units.\nA fills 24/6 = 4 units/hour, B fills 24/8 = 3 units/hour.\nIn the first 2 hours both fill 2 × 7 = 14 units.\nRemaining = 24 − 14 = 10 units, filled by B alone.\nTime = 10/3 = 3 1/3 hours.",
    "exam": "MTS - 21 July 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 18,
    "question": "Pipes A and B can fill a tank in 12 hours and 16 hours respectively and pipe C can empty the full tank in 24 hours. All three pipes are opened together, but after 4 hours pipe B is closed. In how many hours, the empty tank will be completely filled?",
    "options": [
      "28",
      "32",
      "18",
      "14"
    ],
    "correct": 2,
    "answer": "18",
    "solution": "Take capacity = LCM(12, 16, 24) = 48 units.\nA = +4, B = +3, C = −2 units/hour.\nAll three for 4 hours: (4 + 3 − 2) × 4 = 20 units.\nRemaining 48 − 20 = 28 units filled by A and C at 4 − 2 = 2 units/hour, taking 14 hours.\nTotal time = 4 + 14 = 18 hours.",
    "exam": "CGL - 23 Aug 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 19,
    "question": "Two pipes A and B can fill an empty tank in 10 hours and 16 hours respectively. They are opened alternately for 1 hour each, opening pipe B first. In how many hours, will the empty tank be filled?",
    "options": [
      "14 2/5",
      "16 2/5",
      "10 2/5",
      "12 2/5"
    ],
    "correct": 3,
    "answer": "12 2/5",
    "solution": "Take capacity = LCM(10, 16) = 80 units.\nA fills 8 units/hour, B fills 5 units/hour; they work alternately, B first.\nEach 2-hour cycle fills 8 + 5 = 13 units.\n6 cycles (12 hours) fill 78 units, leaving 2 units.\nIt is B's turn: 2/5 hour more.\nTotal = 12 + 2/5 = 12 2/5 hours.",
    "exam": "CGL - 20 Aug 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 20,
    "question": "A tank is filled in 4 hours by three pipes A, B and C. Pipe C is 1 1/2 times as fast as B and B is 3 times as fast as A. How many hours will pipe A alone take to fill the tank?",
    "options": [
      "17",
      "30",
      "34",
      "15"
    ],
    "correct": 2,
    "answer": "34",
    "solution": "Let A fill 2Q units/hour.\nB is 3 times as fast as A: B = 6Q units/hour.\nC is 3/2 times as fast as B: C = 9Q units/hour.\nTogether: 2Q + 6Q + 9Q = 17Q per hour, so capacity = 4 × 17Q = 68Q.\nA alone needs 68Q/2Q = 34 hours.",
    "exam": "CGL - 24 Aug 2021 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 21,
    "question": "Pipes A and B can empty a full tank in 36 and 45 minutes, respectively, whereas pipe C alone can fill the tank in 15 minutes. B and C are opened together for 15 minutes, and then both are turned off and A is opened. Pipe A will empty the tank in (in minutes):",
    "options": [
      "30",
      "18",
      "20",
      "24"
    ],
    "correct": 3,
    "answer": "24",
    "solution": "Take capacity = LCM(36, 45, 15) = 180 units.\nA empties 5 units/min, B empties 4 units/min, C fills 12 units/min.\nB and C together for 15 minutes: (12 − 4) × 15 = 120 units in the tank.\nA alone empties these 120 units in 120/5 = 24 minutes.",
    "exam": "CHSL - 19 April 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 22,
    "question": "Pipe A is a filling pipe, while B and C are emptying pipes. Pipe A alone can fill a tank in 10 hours and pipe B alone can empty two third part of the tank in 20 hours. If all three pipes are opened together, the tank is completely filled in 40 hours. In how many hours can pipe C alone empty two-third part of the tank?",
    "options": [
      "24",
      "12",
      "16",
      "20"
    ],
    "correct": 2,
    "answer": "16",
    "solution": "B empties 2/3 of the tank in 20 hours, so the full tank in 20 × 3/2 = 30 hours.\nTake capacity = LCM(10, 30, 40) = 120 units.\nA = +12, B = −4, and A − B − C together = 120/40 = +3 units/hour.\nSo C empties 12 − 4 − 3 = 5 units/hour.\n2/3 of the tank = 80 units; C needs 80/5 = 16 hours.",
    "exam": "GD Con - 26 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 23,
    "question": "Pipes A and B can empty a full tank in 16 hours and 24 hours, respectively. Pipe C alone can fill the empty tank in 4 hours. If A, B and C are opened together, the tank will be 35% full after:",
    "options": [
      "3 1/5 hours",
      "3 2/5 hours",
      "2 2/5 hours",
      "2 1/5 hours"
    ],
    "correct": 2,
    "answer": "2 2/5 hours",
    "solution": "Take capacity = LCM(16, 24, 4) = 48 units.\nA empties 48/16 = 3 units/hour, B empties 48/24 = 2 units/hour, C fills 48/4 = 12 units/hour.\nNet filling rate = 12 − 3 − 2 = 7 units/hour.\n35% of 48 = 16.8 units.\nTime = 16.8/7 = 2.4 hours = 2 2/5 hours.",
    "exam": "GD Con - 17 Nov 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 24,
    "question": "There pipes A, B and C, can fill a tank in 10, 15, and 18 hours, respectively. A and C are opened for 5 hours, then only pipe A is closed and B is opened at the same time (with C). The total time taken to fill the tank completely is:",
    "options": [
      "3 2/3",
      "6 9/11",
      "5 8/11",
      "2 1/3"
    ],
    "correct": 1,
    "answer": "6 9/11",
    "solution": "Take capacity = LCM(10, 15, 18) = 90 units.\nA = 9, B = 6, C = 5 units/hour.\nA and C work for 5 hours: (9 + 5) × 5 = 70 units.\nRemaining 20 units are filled by B and C at 11 units/hour: 20/11 = 1 9/11 hours.\nTotal = 5 + 1 9/11 = 6 9/11 hours.",
    "exam": "GD Con - 22 Nov 2021 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 25,
    "question": "Pipe A and B can empty a full tank in 18 hours and 24 hours, respectively. Pipe C alone can fill the tank in 6 hours. If all the three pipes are opened together, then two third part of the tank will be full after:",
    "options": [
      "18 Hours",
      "12 Hours",
      "15 Hours",
      "22 1/2 Hours"
    ],
    "correct": 2,
    "answer": "15 Hours",
    "solution": "As printed (A 18 h, B 24 h, C 6 h): net = 1/6 − 1/18 − 1/24 = 5/72 per hour, so 2/3 takes 9.6 hours, which is not an option; the intended data is A = 15 h and B = 18 h.\nTake capacity = LCM(15, 18, 6) = 90 units.\nA empties 6, B empties 5, C fills 15 units/hour; net = 15 − 6 − 5 = 4 units/hour.\nTwo-thirds of the tank = 90 × 2/3 = 60 units.\nTime = 60/4 = 15 hours.",
    "exam": "GD Con - 7 Dec 2021 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 26,
    "question": "Pipe A and B can fill a tank in 12 h and 18 h, respectively, whereas Pipe C can empty the full tank in 8 h. A and B are opened for 4 1/2 h and then closed. C alone will empty the tank in (in h)",
    "options": [
      "5 1/4",
      "9 1/2",
      "9",
      "5"
    ],
    "correct": 3,
    "answer": "5",
    "solution": "Take capacity = LCM(12, 18, 8) = 72 units.\nA fills 6, B fills 4, C empties 9 units/hour.\nA and B for 4 1/2 hours: 10 × 9/2 = 45 units in the tank.\nC alone empties 45 units in 45/9 = 5 hours.",
    "exam": "GD Con - 3 Dec 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 27,
    "question": "A tap can fill a tank in 20 minutes. If leakage is capable of emptying the tank in 60 minutes, the tank will be filled in how much time?",
    "options": [
      "1 hour",
      "45 minutes",
      "30 minutes",
      "50 minutes"
    ],
    "correct": 2,
    "answer": "30 minutes",
    "solution": "Take capacity = LCM(20, 60) = 60 units.\nThe tap fills 60/20 = 3 units/min; the leak empties 60/60 = 1 unit/min.\nNet rate = 3 − 1 = 2 units/min.\nTime to fill = 60/2 = 30 minutes.",
    "exam": "NTPC - 9 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 28,
    "question": "Pipe P can fill the tank in 5 hours and pipe Q can fill the tank in 6 hours. Both pipes if opened together to fill a tank with twice the capacity, the tank fills in 6 hours given pipe P was closed after 'x' hours. Find the value of x.",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correct": 0,
    "answer": "1",
    "solution": "Take capacity = LCM(5, 6) = 30 units: P fills 6 units/hour, Q fills 5 units/hour.\nA tank of twice the capacity holds 60 units.\nRead literally (P runs x hours, Q runs 6 hours): 6x + 30 = 60 gives x = 5, which is not an option; the intended reading is that P is closed x hours before the tank fills.\nThen P runs (6 − x) hours and Q runs 6 hours: 6(6 − x) + 5 × 6 = 60.\n36 − 6x + 30 = 60, so 6x = 6.\nx = 1.",
    "exam": "UP SI - 22 Nov 2021 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 29,
    "question": "Three pipes A, B, and C can fill a cistern in 270 hours. After working together for 90 hours, C is closed, and then A and B fill the remaining part in 270 hours. The number of hours taken by C required to fill the cistern.",
    "options": [
      "800",
      "810",
      "820",
      "790"
    ],
    "correct": 1,
    "answer": "810",
    "solution": "A, B and C together fill 1/270 of the cistern per hour.\nIn 90 hours they fill 90/270 = 1/3; 2/3 remains.\nA and B fill that 2/3 in 270 hours, so the full cistern in 270 × 3/2 = 405 hours.\nC's rate = 1/270 − 1/405 = (3 − 2)/810 = 1/810.\nC alone fills the cistern in 810 hours.",
    "exam": "UP SI - 16 Nov 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 30,
    "question": "Pipe A can fill a tank in 155 minutes, Pipe B can fill the same tank in 93 minutes and Pipe C can empty the same tank in 62 minutes. If all three pipes are together, how many minutes will it take to fill the empty tank?",
    "options": [
      "950",
      "920",
      "930",
      "940"
    ],
    "correct": 2,
    "answer": "930",
    "solution": "Take capacity = LCM(155, 93, 62) = 930 units.\nA = 930/155 = 6, B = 930/93 = 10 units/min (filling).\nC works as an emptying pipe: 930/62 = 15 units/min.\nNet rate = 6 + 10 − 15 = 1 unit/min.\nTime = 930/1 = 930 minutes.",
    "exam": "UP SI - 17 Nov 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 31,
    "question": "Pipe A can fill a tank in 840 minutes, and Pipe B can empty the same tank in 1050 minutes. If both pipes are opened together, how many hours will it take to fill the empty tank?",
    "options": [
      "70",
      "72",
      "68",
      "74"
    ],
    "correct": 0,
    "answer": "70",
    "solution": "Take capacity = LCM(840, 1050) = 4200 units.\nA fills 4200/840 = 5 units/min; B empties 4200/1050 = 4 units/min.\nNet rate = 1 unit/min, so time = 4200 minutes.\n4200/60 = 70 hours.",
    "exam": "UP SI - 29 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 32,
    "question": "Pipe A can fill a tank in 120 hours, Pipe B can fill the same tank in 144 hours, and Pipe C can fill the same tank in 180 hours. If all three pipes are open together for the first 24 hours, then pipe B is closed. In how many hours will the remaining part of the tank be filled by Pipe A and Pipe C?",
    "options": [
      "40",
      "34",
      "36",
      "38"
    ],
    "correct": 2,
    "answer": "36",
    "solution": "Take capacity = LCM(120, 144, 180) = 720 units.\nA = 6, B = 5, C = 4 units/hour.\nAll three for 24 hours: 15 × 24 = 360 units.\nRemaining 720 − 360 = 360 units filled by A and C at 10 units/hour.\nTime after B is closed = 360/10 = 36 hours.",
    "exam": "UP SI - 20 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 33,
    "question": "Pipe A can empty a tank in 64 minutes, Pipe B can fill the same tank in 96 minutes, and Pipe C can fill the same tank in 128 minutes. If all three pipes are full, how many minutes will it take to fill the empty tank?",
    "options": [
      "364",
      "384",
      "394",
      "374"
    ],
    "correct": 1,
    "answer": "384",
    "solution": "Take capacity = LCM(64, 96, 128) = 384 units.\nA empties 6, B fills 4, C fills 3 units/min.\nNet rate = −6 + 4 + 3 = 1 unit/min.\nTime to fill = 384/1 = 384 minutes.",
    "exam": "UP SI - 1 Dec 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 34,
    "question": "Pipe A can empty a tank in 54 minutes, Pipe B can fill the same tank in 81 minutes and Pipe C can fill the same tank in 108 minutes. If all three pipes are open, how many minutes will it take to fill the empty tank?",
    "options": [
      "344",
      "314",
      "324",
      "334"
    ],
    "correct": 2,
    "answer": "324",
    "solution": "Take capacity = LCM(54, 81, 108) = 324 units.\nA empties 6, B fills 4, C fills 3 units/min.\nNet rate = −6 + 4 + 3 = 1 unit/min.\nTime to fill = 324/1 = 324 minutes.",
    "exam": "UP SI - 27 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 35,
    "question": "Pipe A can empty a tank in 56 minutes, Pipe B can fill the same tank in 84 minutes and Pipe C can fill the same tank in 112 minutes. If all three pipes work together then how much minutes will it take to fill the empty tank?",
    "options": [
      "346",
      "326",
      "356",
      "336"
    ],
    "correct": 3,
    "answer": "336",
    "solution": "Take capacity = LCM(56, 84, 112) = 336 units.\nA empties 6, B fills 4, C fills 3 units/min.\nNet rate = −6 + 4 + 3 = 1 unit/min.\nTime to fill = 336/1 = 336 minutes.",
    "exam": "UP SI - 22 Nov 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 36,
    "question": "Three pipes A, B, and C can fill a cistern in 138 hours. After working together for 46 hours, C is closed, and A and B can fill the remaining part in 138 hours. Find the number of hours taken by C alone to fill the cistern.",
    "options": [
      "414",
      "394",
      "424",
      "404"
    ],
    "correct": 0,
    "answer": "414",
    "solution": "Let the full cistern = 1. A + B + C fill 1/138 per hour.\nIn 46 hours they fill 46/138 = 1/3, leaving 2/3.\nA + B fill 2/3 in 138 hours, so A + B = 2/(3 × 138) = 1/207 per hour.\nC = 1/138 − 1/207 = (3 − 2)/414 = 1/414 per hour.\nC alone fills the cistern in 414 hours.",
    "exam": "UP SI - 22 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 37,
    "question": "Pipe A can fill a tank in 110 hours, Pipe B can fill the same tank in 132 hours and Pipe C can fill the same tank in 165 hours. If all three pipes are open together for first 22 hours and then pipe B is closed. In how many hours will the remaining part of the tank be filled by Pipe A and Pipe C?",
    "options": [
      "37",
      "33",
      "35",
      "31"
    ],
    "correct": 1,
    "answer": "33",
    "solution": "Take capacity = LCM(110, 132, 165) = 660 units.\nA = 6, B = 5, C = 4 units/hour.\nAll three for 22 hours: 15 × 22 = 330 units.\nRemaining 330 units filled by A and C at 10 units/hour.\nTime = 330/10 = 33 hours.",
    "exam": "UP SI - 23 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 38,
    "question": "Pipe A alone can fill a tank in 8 hours. Pipe B alone can fill it in 6 hours. If both the pipes are opened and after 2 hours Pipe A is closed, then the other pipe will fill the tank in ____ hours.",
    "options": [
      "6 hours",
      "3 1/2 hours",
      "4 hours",
      "2 1/2 hours"
    ],
    "correct": 3,
    "answer": "2 1/2 hours",
    "solution": "Take capacity = LCM(8, 6) = 24 units.\nA fills 3 units/hour, B fills 4 units/hour.\nBoth for 2 hours: 2 × 7 = 14 units.\nRemaining 24 − 14 = 10 units are filled by B alone.\nTime = 10/4 = 2 1/2 hours.",
    "exam": "CGL - 6 March 2020 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 39,
    "question": "One pipe can fill an empty cistern in 4 hours while another can drain the cistern when full in 10 hours. Both the pipes were turned on when the cistern was half-empty. How long will it take for the cistern to be full?",
    "options": [
      "6 hours 40 minutes",
      "3 hours 20 minutes",
      "5 hours 30 minutes",
      "4 hours 20 minutes"
    ],
    "correct": 1,
    "answer": "3 hours 20 minutes",
    "solution": "Take capacity = LCM(4, 10) = 20 units.\nFilling pipe = +5 units/hour, draining pipe = −2 units/hour; net = 3 units/hour.\nThe cistern is half empty, so 10 units remain to fill.\nTime = 10/3 = 3 1/3 hours = 3 hours 20 minutes.",
    "exam": "ALP - 13 Aug 2018 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 40,
    "question": "Two pipes can fill a cistern in 3 hours and 4 hours respectively while a 3rd pipe can drain the cistern empty in 8 hours. All the three pipes were opened together when the cistern was 1/12 full. How long did it take for the system to be completely full?",
    "options": [
      "2 hours",
      "1 hour 45 minutes",
      "2 hour 11 minutes",
      "2 hour 10 minutes"
    ],
    "correct": 0,
    "answer": "2 hours",
    "solution": "Take capacity = LCM(3, 4, 8) = 24 units.\nA = +8, B = +6, C = −3 units/hour; net = 11 units/hour.\nThe cistern is already 1/12 full: 24/12 = 2 units.\nRemaining = 22 units.\nTime = 22/11 = 2 hours.",
    "exam": "ALP - 9 Aug 2018 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 41,
    "question": "Pipes A, B and C are attached to an empty cistern. While the first two can fill the cistern in 4 and 10 hours, respectively, the third can drain the cistern, when filled, in 6 hours. If all the three pipes are opened simultaneously when the cistern is three-fifth full, how many hours will be needed to fill the cistern?",
    "options": [
      "36/11",
      "48/11",
      "60/11",
      "24/11"
    ],
    "correct": 3,
    "answer": "24/11",
    "solution": "Take capacity = LCM(4, 10, 6) = 60 litres.\nA = +15, B = +6, C = −10 litres/hour; net = 11 litres/hour.\n3/5 is already full, so 2/5 × 60 = 24 litres remain.\nTime = 24/11 hours.",
    "exam": "ALP - 10 Aug 2018 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 42,
    "question": "Pipe A can empty a filled tank in 28 hours while Pipe B can fill the same tank, when empty, in 35 hours. If alternately pipes A and B are turned on for an hour each time, starting when the tank is full, how long will it take to empty the tank?",
    "options": [
      "271 hours",
      "275 hours",
      "279 hours",
      "280 hours"
    ],
    "correct": 0,
    "answer": "271 hours",
    "solution": "Take capacity = LCM(28, 35) = 140 litres.\nA empties 5 litres/hour, B fills 4 litres/hour; they open alternately, starting with A.\nEach 2-hour cycle removes 5 − 4 = 1 litre.\nAfter 135 cycles (270 hours), 135 litres are gone and 5 litres remain.\nA's next hour empties those 5 litres: total = 270 + 1 = 271 hours.",
    "exam": "ALP - 13 Aug 2018 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 43,
    "question": "Pipes A and C can fill an empty cistern in 32 and 48 hours, respectively while Pipe B can drain the filled cistern in 24 hours. If the three pipes are turned on together when the cistern is empty, how many hours will it take for the cistern to be 2/3 full?",
    "options": [
      "96",
      "64",
      "48",
      "72"
    ],
    "correct": 1,
    "answer": "64",
    "solution": "Per hour: A fills 1/32, C fills 1/48, B drains 1/24.\nNet = 1/32 + 1/48 − 1/24 = (3 + 2 − 4)/96 = 1/96.\nTime to fill 2/3 of the cistern = 2/3 × 96 = 64 hours.",
    "exam": "ALP - 14 Aug 2018 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 44,
    "question": "A pipe can fill a sump with water in 2 hours. Because of a leak, it took 2 2/3 hours to fill the sump. The leak can drain all the water of the sump in:",
    "options": [
      "6 hours",
      "11 hours",
      "8 hours",
      "15 hours"
    ],
    "correct": 2,
    "answer": "8 hours",
    "solution": "Without the leak the pipe fills 1/2 of the sump per hour.\nWith the leak it takes 2 2/3 = 8/3 hours, so the net rate is 3/8 per hour.\nLeak rate = 1/2 − 3/8 = 1/8 per hour.\nThe leak alone drains the full sump in 8 hours.",
    "exam": "ALP - 17 Aug 2018 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 45,
    "question": "Raghu's tanker can fill a cistern in 4 hours. After half the cistern is filled, three more similar tankers are opened. What is the total time taken to fill the cistern completely?",
    "options": [
      "3h",
      "2 h 30 min",
      "2h",
      "2 h 40 min"
    ],
    "correct": 1,
    "answer": "2 h 30 min",
    "solution": "One tanker fills the cistern in 4 hours, i.e. 25% per hour.\nThe first half (50%) by one tanker takes 50/25 = 2 hours.\nThen 4 tankers work: 4 × 25% = 100% per hour.\nThe second half takes 50/100 = 0.5 hour.\nTotal = 2 h + 30 min = 2 h 30 min.",
    "exam": "ALP - 20 Aug 2018 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 46,
    "question": "Pipes A and B, when working together, can fill an empty tank in 8 hours. If B is stopped after 2 hours, it will take a total of 11 hours to fill the tank. How long would it take A to fill the empty tank alone?",
    "options": [
      "15 hours",
      "12 hours",
      "13 hours",
      "16 hours"
    ],
    "correct": 1,
    "answer": "12 hours",
    "solution": "A and B together fill 1/8 of the tank per hour.\nIn the first 2 hours they fill 2/8 = 1/4.\nA alone fills the remaining 3/4 in 11 − 2 = 9 hours.\nA's rate = (3/4)/9 = 1/12 per hour.\nA alone fills the tank in 12 hours.",
    "exam": "ALP - 14 Aug 2018 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 47,
    "question": "Two valves P and B can fill a sump in 37.5 minutes and 45 minutes respectively. Both valves are opened. The sump will be filled in just 30 minutes, if valve B is turned off after:",
    "options": [
      "6 min",
      "9 min",
      "5 min",
      "10 min"
    ],
    "correct": 1,
    "answer": "9 min",
    "solution": "Take capacity = 225 units (a common multiple of 37.5 and 45).\nP fills 225/37.5 = 6 units/min, B fills 225/45 = 5 units/min.\nP runs the full 30 minutes; B is turned off after x minutes.\n30 × 6 + 5x = 225, so 5x = 45.\nx = 9 minutes.",
    "exam": "ALP - 13 Aug 2018 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 48,
    "question": "A swimming pool is filled in 10 hours by three tankers A, B and C. Tanker C is twice as fast as B and B is twice as fast as A. How much time will tanker A alone take to fill the swimming pool?",
    "options": [
      "90 hours",
      "40 hours",
      "70 hours",
      "80 hours"
    ],
    "correct": 2,
    "answer": "70 hours",
    "solution": "Let A's rate be x; then B = 2x and C = 4x.\nTogether: x + 2x + 4x = 7x.\nThey fill the pool in 10 hours, so capacity = 70x.\nA alone needs 70x/x = 70 hours.",
    "exam": "ALP - 9 Aug 2018 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 49,
    "question": "One of the two inlet pipes works twice as efficiently as the other. The two, working alongside a drain pipe that can empty a cistern all by itself in 8 hours, can fill the empty cistern in 8 hours. How many hours will the less efficient inlet pipe take to fill the empty cistern by itself?",
    "options": [
      "12",
      "6",
      "10",
      "8"
    ],
    "correct": 0,
    "answer": "12",
    "solution": "Let the faster pipe fill the tank in Q hours and the slower in 2Q hours.\nTogether they fill 1/Q + 1/(2Q) = 3/(2Q) per hour.\nWith drain C (1/8 per hour) the net is 3/(2Q) − 1/8 = 1/8, so 3/(2Q) = 1/4.\nQ = 6, so the slower pipe takes 2Q = 12 hours.",
    "exam": "ALP - 17 Aug 2018 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 50,
    "question": "Two pipes fill a tank when working individually in 25 and 40 hours, respectively while a third pipe can drain the filled tank in 16 hours. If all the three pipes are turned on at the same time when the tank is empty, how long will it take to fill the tank completely?",
    "options": [
      "2 days 1 hour",
      "16 days 16 hours",
      "1 day 7 hours",
      "15 days 18 hours"
    ],
    "correct": 1,
    "answer": "16 days 16 hours",
    "solution": "Take capacity = LCM(25, 40, 16) = 400 units.\nA = +16, B = +10, C = −25 units/hour.\nNet rate = 16 + 10 − 25 = 1 unit/hour.\nTime = 400 hours = 16 days 16 hours (16 × 24 = 384, plus 16).",
    "exam": "ALP - 17 Aug 2018 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 51,
    "question": "Three pipes P, Q and R can fill a cistern in 40 minutes, 80 minutes and 120 minutes, respectively. Initially, all the pipes are opened. After how much time (in minutes) should the pipes Q and R be turned off so that the cistern will be completely filled in just half an hour?",
    "options": [
      "12",
      "16",
      "14",
      "10"
    ],
    "correct": 0,
    "answer": "12",
    "solution": "P runs all 30 min: 30/40 = 3/4 filled\nQ and R must fill 1/4\nQ + R per minute = 1/80 + 1/120 = 1/48\nt = 1/4 × 48 = 12 minutes",
    "exam": "CGL - 10 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 52,
    "question": "Pipe L can fill a pool in 30 hours and pipe M in 45 hours. If both the pipes are opened in an empty pool, how much time will they take to fill it?",
    "options": [
      "17 hours",
      "18 hours",
      "24 hours",
      "20 hours"
    ],
    "correct": 1,
    "answer": "18 hours",
    "solution": "Per hour: 1/30 + 1/45 = (3 + 2)/90 = 1/18\nTime = 18 hours",
    "exam": "CGL - 10 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 53,
    "question": "Pipes P and Q can completely fill a water tank in 10 hours and 15 hours, respectively. A pipe R can empty a tank filled completely with water in 12 hours. Initially, the tank is empty and only pipes P and Q are opened at 6 a.m. and pipe R is also opened at 9 a.m. By what time will the tank be completely filled?",
    "options": [
      "3 p.m.",
      "11 a.m.",
      "1 p.m.",
      "2 p.m."
    ],
    "correct": 0,
    "answer": "3 p.m.",
    "solution": "P + Q per hour = 1/10 + 1/15 = 1/6\n6 a.m. to 9 a.m.: 3 × 1/6 = 1/2 filled\nWith R: 1/6 − 1/12 = 1/12 per hour\nRemaining 1/2 takes 6 hours, so 3 p.m.",
    "exam": "CGL - 10 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 54,
    "question": "There are two pipes to fill a tank. Together, they can fill the tank in 15 minutes. If one pipe can fill the tank in one and a half times as fast as the other, the faster pipe alone can fill the tank in:",
    "options": [
      "10 minutes",
      "20 minutes",
      "25 minutes",
      "32 1/2 minutes"
    ],
    "correct": 2,
    "answer": "25 minutes",
    "solution": "Let slower rate = r, faster = 1.5r\n2.5r = 1/15, so r = 1/37.5\nFaster = 1.5/37.5 = 1/25\nFaster pipe takes 25 minutes",
    "exam": "CGL - 11 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 55,
    "question": "Pipe A usually fills a tank in 6 hours. But due to a leak at the bottom of the tank, it takes extra 2 hours to fill the tank. If the tank is full, then how much time will it take to get emptied due to the leak?",
    "options": [
      "16 hours",
      "12 hours",
      "24 hours",
      "20 hours"
    ],
    "correct": 2,
    "answer": "24 hours",
    "solution": "With the leak it takes 8 hours\nLeak rate = 1/6 − 1/8 = 1/24\nLeak empties the tank in 24 hours",
    "exam": "CGL - 11 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 56,
    "question": "The tank is filled by three pipes with different uniform flow rates. While the first two pipes are operating simultaneously, they fill the tank in the same duration that the third pipe takes to fill it alone. The second pipe can fill the tank 5 hours quicker than the first pipe, yet 4 hours slower than the third pipe. What is the time (in hours) needed for the first pipe to fill the tank?",
    "options": [
      "18",
      "9",
      "12",
      "15"
    ],
    "correct": 3,
    "answer": "15",
    "solution": "Let first pipe take x h; second x − 5, third x − 9\n1/x + 1/(x − 5) = 1/(x − 9)\nTry x = 15: 1/15 + 1/10 = 1/6 and x − 9 = 6, so it fits\nFirst pipe takes 15 hours",
    "exam": "CGL - 11 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 57,
    "question": "Two pipes, A and B, can fill a tank in 10 minutes and 20 minutes, respectively. The pipe C can empty the tank in 30 minutes. All the three pipes are opened at a time in the beginning. However, pipe C is closed 2 minutes before the tank is filled. In what time, will the tank be full (in minutes)?",
    "options": [
      "10",
      "8",
      "12",
      "6"
    ],
    "correct": 1,
    "answer": "8",
    "solution": "Let tank fill in t min; C works (t − 2) min\nt/10 + t/20 − (t − 2)/30 = 1\nMultiply by 60: 6t + 3t − 2t + 4 = 60\n7t = 56, so t = 8 minutes",
    "exam": "CGL - 12 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 58,
    "question": "Two pipes A and B can fill a tank in 48 minutes and 66 minutes, respectively. If both the pipes are opened simultaneously, then after how many minutes should pipe B be closed so that the tank gets filled in 32 minutes?",
    "options": [
      "22",
      "20",
      "16",
      "18"
    ],
    "correct": 0,
    "answer": "22",
    "solution": "A runs all 32 min: 32/48 = 2/3 of tank\nB must fill 1/3: time = 66/3 = 22 minutes",
    "exam": "CGL - 12 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 59,
    "question": "There are two pipes used to fill a tank and when operated together, they can fill the tank in 20 minutes. If one pipe can fill the tank two and a half times as quickly as the other, then the faster pipe alone can fill the tank in:",
    "options": [
      "34 min",
      "30 min",
      "32 min",
      "28 min"
    ],
    "correct": 3,
    "answer": "28 min",
    "solution": "Rates in ratio 2.5 : 1, i.e. 5 : 2; together 7 units/min\nTank = 7 × 20 = 140 units\nFaster pipe = 140 ÷ 5 = 28 min",
    "exam": "CGL - 13 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 60,
    "question": "Two pipes P and Q can fill a tank in 36 minutes and 45 minutes, respectively. If both pipes are opened together, the time taken to fill the tank is:",
    "options": [
      "10 minutes",
      "40.5 minutes",
      "20 minutes",
      "81 minutes"
    ],
    "correct": 2,
    "answer": "20 minutes",
    "solution": "Time together = (36 × 45)/(36 + 45)\n= 1620/81 = 20 minutes",
    "exam": "CGL - 13 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 61,
    "question": "Pipes A and B can fill a tank in 15 hours and 25 hours, respectively, whereas pipe C can empty the full tank in 40 hours. All three pipes are opened together, but pipe A is closed after 5 hours. After how many hours will the remaining part of the tank be filled?",
    "options": [
      "44 4/9",
      "39 4/9",
      "41 4/9",
      "43 4/9"
    ],
    "correct": 1,
    "answer": "39 4/9",
    "solution": "Take tank = 600 units: A = 40, B = 24, C = −15 per hour\nIn 5 hours: 5 × 49 = 245 units\nRemaining 355 units at B + C = 9 units/hour\nTime = 355/9 = 39 4/9 hours",
    "exam": "CGL - 17 Sep 2024 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 62,
    "question": "A cistern can be filled by two pipes in 8 minutes and 10 minutes, separately. Both the pipes are opened together for a certain time, but due to an obstruction, only 5/8 of the full quantity of water flowed through the former pipe and 3/5 through the latter pipe. However, the obstruction was suddenly removed, and the cistern was filled in 3 minutes from that moment. How long did it take before the full flow began?",
    "options": [
      "3 1/16 minutes",
      "9 6/7 minutes",
      "2 6/17 minutes",
      "2 30/37 minutes"
    ],
    "correct": 2,
    "answer": "2 6/17 minutes",
    "solution": "Obstructed rate = 5/8 × 1/8 + 3/5 × 1/10 = 5/64 + 3/50 = 221/1600\nFull rate = 1/8 + 1/10 = 9/40; in 3 minutes it fills 27/40\nEarlier part = 13/40 = 520/1600\nTime = 520/221 = 40/17 = 2 6/17 minutes",
    "exam": "CGL - 17 Sep 2024 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 63,
    "question": "Two pipes can fill a tank in 12 hours and 18 hours, respectively, while a third pipe can empty it in 8 hours. How long (in hours) will it take to fill the empty tank if all three pipes are opened simultaneously?",
    "options": [
      "36",
      "24",
      "72",
      "48"
    ],
    "correct": 2,
    "answer": "72",
    "solution": "Net rate = 1/12 + 1/18 − 1/8\n= (6 + 4 − 9)/72 = 1/72\nTime = 72 hours",
    "exam": "CGL - 17 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 64,
    "question": "Pipe X can fill a tank in 60 hours while pipe Y can fill the tank in 72 hours. Both pipes are opened together for 20 hours. How much of the tank is left empty?",
    "options": [
      "3/8",
      "1/8",
      "243/360",
      "7/18"
    ],
    "correct": 3,
    "answer": "7/18",
    "solution": "Together per hour = 1/60 + 1/72 = 11/360\nIn 20 hours = 220/360 = 11/18 filled\nEmpty = 1 − 11/18 = 7/18",
    "exam": "CGL - 18 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 65,
    "question": "Pipes A and B can fill a tank in 6 hours and 8 hours, respectively. Both pipes are opened together for 3 hours. After that pipe A is closed, and B continues to fill the tank. In how many hours will the tank be filled?",
    "options": [
      "4",
      "3",
      "6",
      "2"
    ],
    "correct": 0,
    "answer": "4",
    "solution": "In 3 hours together: 3(1/6 + 1/8) = 3 × 7/24 = 7/8\nRemaining 1/8 by B alone takes 8 × 1/8 = 1 hour\nTotal time = 3 + 1 = 4 hours",
    "exam": "CGL - 18 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 66,
    "question": "Pipe Q can fill the tank in 60 hours while pipe R may fill in 45 hours. Q and R pipes are opened together for 6 hours after which pipe W is also opened to empty the tank. All three pipes are opened simultaneously for 24 hours to reach the half level mark. How much time (in hours) will pipe W alone take to empty the entire tank?",
    "options": [
      "36",
      "48",
      "42",
      "30"
    ],
    "correct": 0,
    "answer": "36",
    "solution": "Q + R per hour = 1/60 + 1/45 = 7/180\nFirst 6 hours: 42/180; next 24 hours of Q + R: 168/180\nW must remove 42/180 + 168/180 − 90/180 = 120/180 in 24 hours\nW's rate = 5/180 = 1/36, so W alone takes 36 hours",
    "exam": "CGL - 18 Sep 2024 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 67,
    "question": "Pipe X can fill a tank in 9 hours and Pipe Y can fill it in 21 hours. If they are opened on alternate hours and Pipe X is opened first, in how many hours shall the tank be full?",
    "options": [
      "10 3/7",
      "11 3/7",
      "9 3/7",
      "12 3/7"
    ],
    "correct": 3,
    "answer": "12 3/7",
    "solution": "Tank = 63 units; X fills 7/hour, Y fills 3/hour\nEach 2-hour cycle = 10 units; 6 cycles (12 hours) = 60 units\nRemaining 3 units by X take 3/7 hour\nTotal = 12 3/7 hours",
    "exam": "CGL - 19 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 68,
    "question": "Two inlet pipes, P1 and P2, can fill a cistern in 20 hours and 30 hours, respectively. They were opened at the same time, but pipe P1 had to be closed 5 hours before the cistern was full. How many hours in total did it take for the two pipes to fill the cistern?",
    "options": [
      "15 hours",
      "9 hours",
      "12 hours",
      "10 hours"
    ],
    "correct": 0,
    "answer": "15 hours",
    "solution": "Let total time be T hours; P1 works T − 5 hours, P2 works T hours.\n(T − 5)/20 + T/30 = 1\n3(T − 5) + 2T = 60 → 5T = 75\nT = 15 hours",
    "exam": "CGL - 19 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 69,
    "question": "A tank can be filled by pipe A in 4 hours and pipe B in 6 hours. At 8:00 a.m., pipe A was opened. At what time will the tank be filled if pipe B is opened at 9:00 a.m.?",
    "options": [
      "10:16 a.m.",
      "10:22 a.m.",
      "10:48 a.m.",
      "10:18 a.m."
    ],
    "correct": 2,
    "answer": "10:48 a.m.",
    "solution": "A alone from 8 to 9 fills 1/4; 3/4 remains.\nTogether: 1/4 + 1/6 = 5/12 per hour\nTime = (3/4) ÷ (5/12) = 9/5 h = 1 h 48 min\nFilled at 10:48 a.m.",
    "exam": "CGL - 23 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 70,
    "question": "Three pipes, P, Q and R, together take four hours to fill a tank. All the three pipes were opened at the same time. After three hours, P was closed, and Q and R filled the remaining tank in two hours. How many hours will P alone take to fill the tank?",
    "options": [
      "10",
      "12",
      "8",
      "9"
    ],
    "correct": 2,
    "answer": "8",
    "solution": "In 3 hours all three fill 3/4; 1/4 remains.\nQ + R fill 1/4 in 2 hours → rate 1/8 per hour\nP's rate = 1/4 − 1/8 = 1/8 → P alone takes 8 hours",
    "exam": "CGL - 23 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 71,
    "question": "Two pipes A and B can fill a tank in 20 and 30 hours, respectively. Both pipes are opened to fill the tank, but when the tank is one-third full, a leak develops through which one-fourth of the water supplied by both pipes goes out. Find the total time (in hours) taken to fill the tank.",
    "options": [
      "11 2/5",
      "14 2/3",
      "12 1/3",
      "14"
    ],
    "correct": 1,
    "answer": "14 2/3",
    "solution": "Together: 1/20 + 1/30 = 1/12 per hour; 1/3 takes 4 hours\nWith the leak, effective rate = 3/4 × 1/12 = 1/16\nRemaining 2/3 takes 32/3 = 10 2/3 hours\nTotal = 14 2/3 hours",
    "exam": "CGL - 23 Sep 2024 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 72,
    "question": "One pipe can fill a tank 6 times faster than another pipe. If both the pipes together can fill the tank in 40 minutes, then in how many minutes will the slower pipe alone be able to fill the tank?",
    "options": [
      "290",
      "275",
      "285",
      "280"
    ],
    "correct": 3,
    "answer": "280",
    "solution": "Let the slower pipe's rate be 1 unit; the faster is 6 units.\nTogether 7 units fill the tank in 40 min → tank = 280 units\nSlower pipe alone = 280 minutes",
    "exam": "CGL - 24 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 73,
    "question": "Pipe A takes 4/5 of the time required by pipe B to fill an empty tank individually. When an outlet pipe C is also opened simultaneously with pipes A and B, it takes 4/5 more time to fill the empty tank than it takes when only pipe A and pipe B are opened together. If it takes 40 hours to fill the tank when all the three pipes are opened simultaneously, in what time (in hours) will pipe C empty the full tank, operating alone?",
    "options": [
      "45",
      "75",
      "65",
      "50"
    ],
    "correct": 3,
    "answer": "50",
    "solution": "Let A = 4k h, B = 5k h; A + B together = 20k/9 h\nWith C: (20k/9) × 9/5 = 4k = 40 → k = 10\nA = 40 h, B = 50 h; A + B rate = 9/200\nC rate = 9/200 − 1/40 = 4/200 = 1/50\nC empties in 50 h",
    "exam": "CGL - 24 Sep 2024 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 74,
    "question": "Pipe A can fill a cistern in 4 hours and Pipe B can fill the same cistern in 5 hours. Pipe C can empty a full cistern in 3 hours. If all three pipes are opened together, then the time (in minutes) taken to fill the tank is: (round to the nearest minute)",
    "options": [
      "625",
      "445",
      "514",
      "800"
    ],
    "correct": 2,
    "answer": "514",
    "solution": "Net rate = 1/4 + 1/5 − 1/3 = 7/60 per hour\nTime = 60/7 h = 3600/7 min ≈ 514 min",
    "exam": "CGL - 24 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 75,
    "question": "An inlet pipe can fill a water storage tank in 11 hours and an outlet pipe can empty the completely filled tank in 15 hours. If both pipes are opened simultaneously, the time taken to fill the empty tank (in hrs) is:",
    "options": [
      "40",
      "41 1/4",
      "49 3/4",
      "45 1/2"
    ],
    "correct": 1,
    "answer": "41 1/4",
    "solution": "Net rate = 1/11 − 1/15 = 4/165\nTime = 165/4 = 41 1/4 hours",
    "exam": "CGL - 25 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 76,
    "question": "Two pipes X and Y can fill a tank in 14 hours and 21 hours, respectively. Both pipes are opened simultaneously to fill the tank. In how many hours will the empty tank be filled?",
    "options": [
      "6 2/5 hours",
      "7 2/5 hours",
      "8 2/5 hours",
      "5 2/5 hours"
    ],
    "correct": 2,
    "answer": "8 2/5 hours",
    "solution": "Time = 14 × 21 ÷ (14 + 21) = 294 ÷ 35\n= 8.4 h = 8 2/5 hours",
    "exam": "CGL - 25 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 77,
    "question": "A tap can fill a cistern in 10 minutes and another tap can empty it in 12 minutes. If both the taps are open, the time (in hours) taken to fill the tank will be:",
    "options": [
      "2 hours",
      "2.5 hours",
      "1 hour",
      "1.5 hours"
    ],
    "correct": 2,
    "answer": "1 hour",
    "solution": "Net rate = 1/10 − 1/12 = 1/60 per minute\nTime = 60 min = 1 hour",
    "exam": "CGL - 25 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 78,
    "question": "One pipe can fill a tank four times as fast as another pipe. If together the two pipes can fill the tank in 48 minutes, the slower pipe alone will be able to fill the tank in:",
    "options": [
      "240 minutes",
      "144 minutes",
      "192 minutes",
      "288 minutes"
    ],
    "correct": 0,
    "answer": "240 minutes",
    "solution": "Let the slower pipe fill 1 unit/min and the faster 4 units/min\nTank = 5 × 48 = 240 units\nSlower pipe alone = 240 ÷ 1 = 240 minutes",
    "exam": "CGL - 26 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 79,
    "question": "A tank is filled in 45 minutes by two pipes, A and B. Pipe B fills the tank twice as fast as A. How much time (in minutes) will pipe A alone take to fill the tank?",
    "options": [
      "115",
      "135",
      "125",
      "140"
    ],
    "correct": 1,
    "answer": "135",
    "solution": "Let A fill 1 unit/min and B 2 units/min\nTank = 3 × 45 = 135 units\nA alone = 135 minutes",
    "exam": "CGL - 26 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 80,
    "question": "Fill pipe P is 21 times faster than fill pipe Q. If Q can fill a cistern in 110 minutes, find the time it takes to fill the cistern when both fill pipes are opened together.",
    "options": [
      "3 minutes",
      "5 minutes",
      "4 minutes",
      "6 minutes"
    ],
    "correct": 1,
    "answer": "5 minutes",
    "solution": "Q's rate = 1/110 per minute, P's rate = 21/110\nTogether = 22/110 = 1/5 per minute\nTime = 5 minutes",
    "exam": "CGL - 9 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 81,
    "question": "Pipes M, N and S can fill a tank in 25, 50 and 100 minutes, respectively. Initially, pipes N and S are kept open for 10 minutes, and then pipe N is shut while pipe M is opened. Pipe S is closed 15 minutes before the tank overflows. How much time (in minutes) will it take to fill the tank if the three pipes work in this pattern?",
    "options": [
      "27",
      "42",
      "30",
      "33"
    ],
    "correct": 0,
    "answer": "27",
    "solution": "Tank = 100 units; M = 4, N = 2, S = 1 unit/min\nFirst 10 min (N + S) = 30 units\nLast 15 min (M only) = 60 units\nRemaining 10 units by M + S at 5/min = 2 min\nTotal = 10 + 2 + 15 = 27 minutes",
    "exam": "CGL - 9 Sep 2024 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 82,
    "question": "A pipe can fill an overhead tank in 12 hours. But due to a leak at the bottom, it is filled in 18 hours. If the tank is full, how much time will the leak take to empty it?",
    "options": [
      "36 hours",
      "7.2 hours",
      "63 hours",
      "3.6 hours"
    ],
    "correct": 0,
    "answer": "36 hours",
    "solution": "Leak rate = 1/12 − 1/18 = (3 − 2)/36 = 1/36\nThe leak empties the full tank in 36 hours",
    "exam": "CGL - 9 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 83,
    "question": "A tank when full can be emptied by an outlet pipe A in 5.6 hours, while an inlet pipe B can fill the same empty tank in 7 hours. If pipes A and B are turned on alternatively for 1 hour each starting with pipe A when the tank is full, how long will it take to empty the tank?",
    "options": [
      "56 hours",
      "55 hours",
      "48 hours",
      "47 hours"
    ],
    "correct": 3,
    "answer": "47 hours",
    "solution": "Take capacity = 28 units: A empties 5 units/hr, B fills 4 units/hr.\nEvery 2 hours the tank loses 1 unit.\nA can finish once 5 units or less remain: after 23 cycles (46 hours), 28 − 23 = 5 units remain.\nA empties these in the next hour, so total = 47 hours",
    "exam": "CGL Tier II - 20 Jan 2025 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 84,
    "question": "A pipe can fill a tank in 30 hours. Due to a leakage at the bottom, it is filled in 50 hours. How much time will the leakage take to empty the completely filled tank?",
    "options": [
      "60 hours",
      "85 hours",
      "70 hours",
      "75 hours"
    ],
    "correct": 3,
    "answer": "75 hours",
    "solution": "Leak rate = 1/30 − 1/50 = (5 − 3)/150 = 1/75\nLeak empties the tank in 75 hours",
    "exam": "CGL - 24 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 85,
    "question": "Pipe A and pipe B running together can fill a cistern in 6 minutes. If B takes 5 minutes more than A to fill it, then the time in which A and B will fill that cistern separately will be, respectively, ______.",
    "options": [
      "15 min and 10 min",
      "15 min and 20 min",
      "25 min and 20 min",
      "10 min and 15 min"
    ],
    "correct": 3,
    "answer": "10 min and 15 min",
    "solution": "Let A take a min; B takes a + 5.\n1/a + 1/(a + 5) = 1/6 gives a² − 7a − 30 = 0.\na = 10, so A = 10 min and B = 15 min.",
    "exam": "CGL - 26 Jul 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 86,
    "question": "Pipe A can fill 50% of the tank in 6 hours and pipe B can completely fill the same tank in 18 hours. If both the pipes are opened at the same time, in how much time (in minutes) will the empty tank be completely filled?",
    "options": [
      "420",
      "425",
      "432",
      "435"
    ],
    "correct": 2,
    "answer": "432",
    "solution": "A fills the full tank in 12 h; B in 18 h.\nTogether per hour: 1/12 + 1/18 = 5/36.\nTime = 36/5 h = 7.2 h = 432 min.",
    "exam": "CGL - 26 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 87,
    "question": "Each inlet pipe can fill an empty cistern in 84 hours while each drain pipe can empty the same cistern from a filled condition in 105 hours. When the cistern is empty, 9 inlet pipes and 10 outlet pipes are simultaneously opened. After how many hours will the cistern be completely filled?",
    "options": [
      "84",
      "88",
      "80",
      "90"
    ],
    "correct": 0,
    "answer": "84",
    "solution": "Net rate = 9/84 − 10/105 = 3/28 − 2/21.\n= (9 − 8)/84 = 1/84 per hour.\nTime = 84 hours.",
    "exam": "CGL - 26 Jul 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 88,
    "question": "P can fill a tank in 5 hours. Q can fill the same tank in 10 hours. R can empty the same tank in 20 hours. How much time will all three together take to fill the tank?",
    "options": [
      "4 hours",
      "6 hours",
      "10 hours",
      "5 hours"
    ],
    "correct": 0,
    "answer": "4 hours",
    "solution": "Net work per hour = 1/5 + 1/10 − 1/20\n= (4 + 2 − 1)/20 = 5/20 = 1/4\nTime = 4 hours",
    "exam": "CHSL - 13 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 89,
    "question": "15 taps can fill a tank in 36 minutes. How many taps will be required to fill the tank in one hour?",
    "options": [
      "12",
      "9",
      "8",
      "6"
    ],
    "correct": 1,
    "answer": "9",
    "solution": "Total work = 15 × 36 = 540 tap-minutes\nTaps needed for 60 minutes = 540 ÷ 60 = 9",
    "exam": "CHSL - 15 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 90,
    "question": "An inlet pipe can fill an empty tank in 51 hours while an outlet pipe drains a completely-filled tank in 76.5 hours. If both the pipes are opened simultaneously when the tank is empty, in how many hours will the tank get completely filled?",
    "options": [
      "178.5",
      "127.5",
      "102",
      "153"
    ],
    "correct": 3,
    "answer": "153",
    "solution": "Net rate = 1/51 − 1/76.5 = 1/51 − 2/153\n= (3 − 2)/153 = 1/153\nTime = 153 hours",
    "exam": "CHSL - 8 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 91,
    "question": "5 pipes are required to fill a tank in 1 hour and 40 minutes. How long (in minutes) will it take to fill the same tank if 4 pipes of the same type are used?",
    "options": [
      "115",
      "150",
      "125",
      "140"
    ],
    "correct": 2,
    "answer": "125",
    "solution": "Work = 5 pipes × 100 min = 500 pipe-minutes\nWith 4 pipes: 500 ÷ 4 = 125 minutes",
    "exam": "MTS - 11 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 92,
    "question": "Pipe P alone can fill a tank in 18 hours and Pipe Q alone can fill the same tank in 24 hours. If both the pipes are opened on alternate hours one at a time and pipe Q is opened for first hour, then in how much time the tank will be completely full?",
    "options": [
      "(64/5) hours",
      "(78/5) hours",
      "20 hours",
      "(62/3) hours"
    ],
    "correct": 3,
    "answer": "(62/3) hours",
    "solution": "Tank = LCM(18, 24) = 72 units; P = 4/h, Q = 3/h.\nEvery 2 hours (Q then P) fill 7 units.\nAfter 20 hours: 70 units; 2 units left.\nQ's turn: 2/3 hour.\nTotal = 20 + 2/3 = 62/3 hours",
    "exam": "MTS - 15 Jun 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 93,
    "question": "Two taps P and Q can fill a tank alone in 10 hours and 12 hours respectively. If the two taps are opened at 9 a.m., then at what time should the tap P be closed to completely fill the tank at exactly 3 p.m.?",
    "options": [
      "2 p.m",
      "1 p.m",
      "3 p.m",
      "12 p.m"
    ],
    "correct": 0,
    "answer": "2 p.m",
    "solution": "Q runs 9 a.m. to 3 p.m. = 6 hours → fills 6/12 = 1/2\nP must fill 1/2 → 5 hours\nP is closed at 9 a.m. + 5 h = 2 p.m.",
    "exam": "MTS - 16 Jun 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 94,
    "question": "Two pipes can fill a tank alone in 20 hours and 24 hours respectively and a outlet pipe alone can empty 20 gallons of water per hour. All the three pipes working together can fill the same empty tank in 40 hours. What is the capacity of the tank?",
    "options": [
      "450 gallons",
      "300 gallons",
      "600 gallons",
      "480 gallons"
    ],
    "correct": 1,
    "answer": "300 gallons",
    "solution": "Outlet empties the tank in x hours: 1/20 + 1/24 − 1/x = 1/40\n1/x = (6 + 5 − 3)/120 = 1/15 → x = 15 hours\nCapacity = 15 × 20 = 300 gallons",
    "exam": "MTS - 16 Jun 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 95,
    "question": "Two taps J and L can fill a tank alone in 10 minutes and 12 minutes respectively. If an outlet tap K is opened and all three taps work together, then the same tank will be filled in 15 minutes. How much time will tap K alone take to empty the same tank?",
    "options": [
      "58/11 minutes",
      "52/3 minutes",
      "60/7 minutes",
      "56/3 minutes"
    ],
    "correct": 2,
    "answer": "60/7 minutes",
    "solution": "1/10 + 1/12 − 1/K = 1/15\n1/K = 11/60 − 4/60 = 7/60\nK = 60/7 minutes",
    "exam": "MTS - 20 Jun 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 96,
    "question": "Pipes A and B together can fill a tank in 10 hours. Pipes B and C together can fill the same tank in 12 hours. Pipes A and C together can fill the same tank in 15 hours. In how many hours can pipe B alone fill the same tank?",
    "options": [
      "120/7 hours",
      "15 hours",
      "125/11 hours",
      "155/13 hours"
    ],
    "correct": 0,
    "answer": "120/7 hours",
    "solution": "2(A + B + C) = 1/10 + 1/12 + 1/15 = 15/60 = 1/4\nA + B + C = 1/8\nB = 1/8 − 1/15 = 7/120\nB alone takes 120/7 hours",
    "exam": "MTS - 4 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 97,
    "question": "A tank is connected to 15 pipes. Some of them are inlet pipes and the rest are outlet pipes. An inlet pipe alone can fill the tank in 8 hours. An outlet pipe alone can empty the tank in 6 hours. If the tank is full and all 15 pipes are opened together, the tank is emptied in 6 hours. How many of the pipes are outlet pipes?",
    "options": [
      "5",
      "6",
      "7",
      "8"
    ],
    "correct": 2,
    "answer": "7",
    "solution": "Let inlets = x, outlets = 15 − x\nx/8 − (15 − x)/6 = −1/6\nMultiply by 24: 3x − 4(15 − x) = −4 → 7x = 56 → x = 8\nOutlet pipes = 15 − 8 = 7",
    "exam": "CGL - 10 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 98,
    "question": "A cistern is initially completely empty. Inlet pipes A and B fill 1/12 and 1/8 of the cistern per hour respectively, while outlet pipe C empties 1/8 of the cistern per hour. Sumit opens pipes A and B at time 0. According to his original plan, pipe C was to be switched on as soon as the cistern became 50% full, and Sumit would return exactly when the cistern became completely full.\n\nHowever, due to a fault, pipe C switches on as soon as the cistern is 1/3 full. All open pipes run continuously and together, and the water level always stays between 0% and 100%.\n\nIf Sumit returns at the time set by his original plan and closes all pipes at that moment, what percentage of the cistern will be filled at that time?",
    "options": [
      "75%",
      "80%",
      "85%",
      "90%"
    ],
    "correct": 3,
    "answer": "90%",
    "solution": "A + B = 1/12 + 1/8 = 5/24 per hour; A + B − C = 1/12 per hour\nPlan: 1/2 ÷ 5/24 = 2.4 h, then 1/2 ÷ 1/12 = 6 h; return at 8.4 h\nActual: 1/3 ÷ 5/24 = 1.6 h; remaining 6.8 h at 1/12 per hour = 0.567\nFilled = 1/3 + 0.567 = 0.9 = 90%",
    "exam": "CGL - 10 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 99,
    "question": "Pipe X can fill a tank in 20 hours and pipe Y can empty the same tank in 30 hours. If both pipes are opened together in an empty tank, how much time will it take to fill the tank completely?",
    "options": [
      "30 hours",
      "50 hours",
      "40 hours",
      "60 hours"
    ],
    "correct": 3,
    "answer": "60 hours",
    "solution": "Net rate = 1/20 − 1/30 = 1/60 per hour\nTime = 60 hours",
    "exam": "CGL - 10 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 100,
    "question": "Pipe A can fill a tank in 6 hours, pipe B can fill the same tank in 36 hours and pipe C can fill the same tank in 18 hours. The time taken (in hours) by them to fill one-fourth of the same tank if they operate together is:",
    "options": [
      "2",
      "1",
      "3",
      "4"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "Combined rate = 1/6 + 1/36 + 1/18 = 9/36 = 1/4 per hour\nOne-fourth of the tank takes 1 hour",
    "exam": "CGL - 12 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 101,
    "question": "A server's storage drive is at 0% capacity. A malicious script starts filling it with junk data at a rate that can fill the drive completely in 6 hours. 3 hours after the attack starts, the IT team activates Scrubber A, which alone can remove a full drive's data in 15 hours. 2 hours after Scrubber A is activated, they also turn on Scrubber B, which can remove a full drive's data in 5 hours. If the script keeps running, at exactly what time will the drive be 100% empty, if the attack started at 12:00 noon?",
    "options": [
      "7:00 PM",
      "10:30 PM",
      "12:00 midnight",
      "12:30 AM"
    ],
    "correct": 2,
    "answer": "12:00 midnight",
    "solution": "12–3 PM: script fills 3/6 = 1/2 of the drive\n3–5 PM: net rate 1/6 − 1/15 = 1/10 per hour → +2/10, drive is 7/10 full\nFrom 5 PM: net rate 1/6 − 1/15 − 1/5 = −1/10 per hour\nTime to empty = (7/10) ÷ (1/10) = 7 hours → 12:00 midnight",
    "exam": "CGL - 12 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 102,
    "question": "Three pipes A, B and C can fill a tank in 6, 8 and 12 hours respectively. All three pipes are opened together and work for 2 hours, after which pipe C is closed. How much additional time will it take to completely fill the tank after that?",
    "options": [
      "6/7 hours",
      "2/6 hours",
      "3/5 hours",
      "9/2 hours"
    ],
    "correct": 0,
    "answer": "6/7 hours",
    "solution": "A + B + C per hour = 1/6 + 1/8 + 1/12 = 9/24\nIn 2 hours = 18/24 = 3/4, leaving 1/4\nA + B per hour = 7/24\nTime = (1/4) ÷ (7/24) = 6/7 hours",
    "exam": "CGL - 12 Sep 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 103,
    "question": "Pipe X can fill a tank in 16 minutes and pipe Y can fill it in 24 minutes. A drainpipe Z can empty it in x minutes. All the three pipes are opened simultaneously at a particular point of time and after 8 minutes, pipe Z is closed. The tank becomes exactly full 4 minutes later. Find the time taken by pipe Z to empty the entirely filled tank alone.",
    "options": [
      "25 minutes",
      "28 minutes",
      "30 minutes",
      "32 minutes"
    ],
    "correct": 3,
    "answer": "32 minutes",
    "solution": "Tank = 48 units; X fills 3/min, Y fills 2/min.\nX and Y run 12 minutes: 5 × 12 = 60 units.\nZ removed 60 − 48 = 12 units in 8 minutes = 1.5 units/min.\nZ empties the tank in 48 ÷ 1.5 = 32 minutes.",
    "exam": "CGL - 13 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 104,
    "question": "Pipe P can fill a pool in 6 hours, but due to a drainage pipe Q, it takes 9 hours to fill the pool. In how many hours can the drainage pipe Q alone empty the full pool?",
    "options": [
      "12 hours",
      "18 hours",
      "16 hours",
      "24 hours"
    ],
    "correct": 1,
    "answer": "18 hours",
    "solution": "1/6 − 1/Q = 1/9\n1/Q = 1/6 − 1/9 = 1/18\nQ empties the pool in 18 hours",
    "exam": "CGL - 13 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 105,
    "question": "Pipe A can fill a tank in 6 hours, pipe B can fill the same tank in 30 hours and pipe C can fill the same tank in 20 hours. The time taken (in hours) by them to fill one-fourth of the same tank if they operate together is:",
    "options": [
      "2",
      "4",
      "3",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "Combined rate = 1/6 + 1/30 + 1/20 = (10 + 2 + 3)/60 = 1/4 tank per hour\nOne-fourth of the tank takes 1 hour",
    "exam": "CGL - 14 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 106,
    "question": "A tank, which can normally be filled in 15 hours, takes 5 additional hours to fill due to a leak at the bottom. If the tank is completely full, how long will the leak alone take to empty it?",
    "options": [
      "30 hours",
      "40 hours",
      "50 hours",
      "60 hours"
    ],
    "correct": 3,
    "answer": "60 hours",
    "solution": "With the leak it takes 20 hours.\n1/15 − 1/L = 1/20 ⇒ 1/L = 1/60\nLeak empties the tank in 60 hours",
    "exam": "CGL - 14 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 107,
    "question": "Two pipes, A and B, can fill a tank in 8 hours and 14 hours, respectively. A third pipe C, can empty the completely filled tank in 12 hours. If all three pipes are opened together in an empty tank, then how long (in hours) will it take to fill the tank?",
    "options": [
      "8 16/19",
      "9 1/19",
      "8 9/19",
      "8 11/19"
    ],
    "correct": 0,
    "answer": "8 16/19",
    "solution": "Net rate = 1/8 + 1/14 − 1/12\n= (21 + 12 − 14)/168 = 19/168\nTime = 168/19 = 8 16/19 hours",
    "exam": "CGL - 15 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 108,
    "question": "A tank can be filled in 15 hours under normal conditions. However, due to a leak at the bottom, it takes 20 hours to fill completely. If the tank is already full, how long will the leak alone take to empty it?",
    "options": [
      "60 hours",
      "40 hours",
      "50 hours",
      "70 hours"
    ],
    "correct": 0,
    "answer": "60 hours",
    "solution": "Leak rate = 1/15 − 1/20 = 1/60 per hour\nLeak empties the tank in 60 hours",
    "exam": "CGL - 15 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 109,
    "question": "Pipe A can fill a tank in 18 minutes and Pipe B can fill it in 36 minutes. Both are opened together. After 6 minutes, the rate of Pipe A becomes half and Pipe B’s rate becomes double. How many more minutes are required to fill the tank?",
    "options": [
      "5 min",
      "6 min",
      "7 min",
      "8 min"
    ],
    "correct": 1,
    "answer": "6 min",
    "solution": "Combined rate = 1/18 + 1/36 = 1/12 per min\nIn 6 min: 6/12 = 1/2 filled\nNew rate = 1/36 + 1/18 = 1/12 per min\nRemaining 1/2 takes 6 min",
    "exam": "CGL - 17 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 110,
    "question": "Tap X and Tap Y can fill a cistern in 12 hours and 15 hours respectively. An outlet pipe Z can empty it in 20 hours. If all three are opened together, how long will it take to fill the empty cistern?",
    "options": [
      "8 hours",
      "12 hours",
      "10 hours",
      "15 hours"
    ],
    "correct": 2,
    "answer": "10 hours",
    "solution": "Net rate = 1/12 + 1/15 − 1/20 = (5 + 4 − 3)/60 = 6/60 = 1/10.\nTime = 10 hours.",
    "exam": "CGL - 17 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 111,
    "question": "Two pipes A and B can fill a tank in 10 and 15 minutes respectively. After both are opened together for 3 minutes, the rate of pipe A becomes one-third, and pipe B becomes 2.5 times its original. In how many more minutes will the tank be full?",
    "options": [
      "2 min 15 sec",
      "3 min 10 sec",
      "2 min 30 sec",
      "1 min 45 sec"
    ],
    "correct": 2,
    "answer": "2 min 30 sec",
    "solution": "Together: 1/10 + 1/15 = 1/6 per min; in 3 min they fill 1/2.\nNew rates: A = 1/30, B = 2.5/15 = 1/6; total = 1/30 + 5/30 = 1/5 per min.\nTime for remaining 1/2 = (1/2) ÷ (1/5) = 2.5 min = 2 min 30 sec.",
    "exam": "CGL - 19 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 112,
    "question": "A boy and a girl are together filling a tank with water. The boy pours 5 liters of water every 4 minutes, while the girl pours 4 liters every 5 minutes. How much time will it take to fill 82 liters of water in the tank?",
    "options": [
      "35 min",
      "50 min",
      "45 min",
      "40 min"
    ],
    "correct": 3,
    "answer": "40 min",
    "solution": "Boy: 5/4 = 1.25 L/min; girl: 4/5 = 0.8 L/min.\nTogether = 2.05 L/min.\nTime = 82 ÷ 2.05 = 40 min.",
    "exam": "CGL - 20 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 113,
    "question": "A pump can empty a water reservoir in 12 hours. After 4 hours, two more identical pumps are started. What is the total time taken to empty the reservoir?",
    "options": [
      "6 hours 40 minutes",
      "7 hours",
      "8 hours",
      "5 hours 20 minutes"
    ],
    "correct": 0,
    "answer": "6 hours 40 minutes",
    "solution": "In 4 hours one pump empties 4/12 = 1/3\nRemaining 2/3 with 3 pumps at 3/12 = 1/4 per hour\nTime = (2/3) ÷ (1/4) = 8/3 h = 2 h 40 min\nTotal = 4 h + 2 h 40 min = 6 h 40 min",
    "exam": "CGL - 21 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 114,
    "question": "Two pipes, A and B, can fill a tank in 1 and 3 hours, respectively. If both pipes are opened together, how long will it take to fill the tank?",
    "options": [
      "50 minutes",
      "40 minutes",
      "35 minutes",
      "45 minutes"
    ],
    "correct": 3,
    "answer": "45 minutes",
    "solution": "Together per hour = 1 + 1/3 = 4/3 tank\nTime = 3/4 hour = 45 minutes",
    "exam": "CGL - 23 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 115,
    "question": "A water tank has three pipes attached to it. Pipe 1 and Pipe 2 are inlet pipes that fill the tank in 5/2 hours and 10/3 hours respectively. Pipe 3 is an outlet pipe that empties the full tank in 5 hours. If all three pipes are opened together, how long will it take to fill the empty tank?",
    "options": [
      "1 1/2 hours",
      "2 1/2 hours",
      "2 hours",
      "3 hours"
    ],
    "correct": 2,
    "answer": "2 hours",
    "solution": "Net rate = 2/5 + 3/10 − 1/5 per hour\n= 4/10 + 3/10 − 2/10 = 1/2\nTime = 2 hours",
    "exam": "CGL - 24 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 116,
    "question": "Two taps can fill a tub in 6 minutes and 4 minutes, respectively. A pipe can empty it in 3 minutes. If all the three are kept open simultaneously, when will the tub be full?",
    "options": [
      "10 min",
      "12 min",
      "7 min",
      "15 min"
    ],
    "correct": 1,
    "answer": "12 min",
    "solution": "Net rate per minute = 1/6 + 1/4 − 1/3\n= (2 + 3 − 4)/12 = 1/12\nTub fills in 12 minutes",
    "exam": "CGL - 24 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 117,
    "question": "An inlet pipe is attached to an empty tank which can fill the tank in exactly 1 hour at the rate of 2 cm/sec. The inlet pipe has a cross section of square shape with side 4 cm. An outlet pipe with a circular cross section is also attached to the tank and it can empty the tank at the rate of 7 cm/sec. When both these pipes function simultaneously, the tank gets exactly filled after 3 hrs 12 mins. Find the radius of the cross-section of the outlet pipe.",
    "options": [
      "3 cm",
      "2.5 cm",
      "1.5 cm",
      "1 cm"
    ],
    "correct": 3,
    "answer": "1 cm",
    "solution": "Inlet flow = 16 × 2 = 32 cm³/s; tank = 32 × 3600 = 115200 cm³\nNet flow = 115200 ÷ 11520 s = 10 cm³/s\nOutlet flow = 32 − 10 = 22 = πr² × 7\nr² = 22 × 7 ÷ (22 × 7) = 1 → r = 1 cm",
    "exam": "CGL - 27 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 118,
    "question": "Working alone, Pipe P can fill 15% of a tank in 4 hours, and Pipe Q can fill 18% of the same tank in 4 hours. If both pipes are opened together, what percentage of the tank will be filled in 4 hours?",
    "options": [
      "25%",
      "33%",
      "42%",
      "56%"
    ],
    "correct": 1,
    "answer": "33%",
    "solution": "In the same 4 hours, the parts add up\n15% + 18% = 33%",
    "exam": "CGL - 30 Sep 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 119,
    "question": "A cistern has three taps M, N and P, through which water can be taken out from it. Tap M can fill 6 buckets in 30 minutes, tap N can fill 8 buckets in 1 hour 4 minutes and tap P can fill 2 buckets in 20 minutes. When the cistern is filled up to 4/5th of its capacity, all the three taps are opened together, as a result of which the cistern gets emptied in 2 hours 40 minutes. What is the capacity of the cistern if each bucket is identical and can hold 8 liters of water (assuming there is no wastage of water)?",
    "options": [
      "720 lts",
      "680 lts",
      "650 lts",
      "544 lts"
    ],
    "correct": 1,
    "answer": "680 lts",
    "solution": "Rates per hour: M = 12, N = 8 × 60/64 = 7.5, P = 6 buckets\nTogether = 25.5 buckets/hour\nIn 8/3 hours: 25.5 × 8/3 = 68 buckets = 68 × 8 = 544 litres\nThis is 4/5 of capacity → capacity = 544 × 5/4 = 680 litres",
    "exam": "CGL - 7 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 120,
    "question": "A hemispherical tank is full of water. It is connected to a pipe that empties it at a rate of 7 litres per second. How much approximate time (in minutes) will it take to empty half the tank if the internal radius of the tank is 2.1 meters? (Use π = 22/7 and 1 m³ = 1000 litres)",
    "options": [
      "16 minutes",
      "11 minutes",
      "23 minutes",
      "46 minutes"
    ],
    "correct": 2,
    "answer": "23 minutes",
    "solution": "Volume = (2/3)πr³ = (2/3) × (22/7) × 9.261 = 19.404 m³ = 19404 litres.\nHalf the tank = 9702 litres.\nTime = 9702/7 = 1386 s ≈ 23 minutes",
    "exam": "CGL Tier II - 19 Jan 2026 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 121,
    "question": "A water tank is filled 3/8th in 15 minutes. How long to fill the full tank?",
    "options": [
      "30 mins",
      "35 mins",
      "40 mins",
      "45 mins"
    ],
    "correct": 2,
    "answer": "40 mins",
    "solution": "3/8 takes 15 min, so 1/8 takes 5 min\nFull tank = 8 × 5 = 40 min",
    "exam": "CPO - 12 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 122,
    "question": "A pipe can fill a tank in 2 2/3 hours, and another pipe empties it in 4 hours. If both are opened together, how long will it take to fill the tank?",
    "options": [
      "8 h",
      "10 h",
      "12 h",
      "16 h"
    ],
    "correct": 0,
    "answer": "8 h",
    "solution": "Filling rate = 1 ÷ (8/3) = 3/8 per hour\nNet rate = 3/8 − 1/4 = 1/8 per hour\nTime = 8 hours",
    "exam": "CPO - 9 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 123,
    "question": "A water pipe supplies water at a constant rate. In 4.5 minutes, it fills 2 1/4 liters. At this rate, how much time will it take to fill 5.625 liters?",
    "options": [
      "10 minutes",
      "11.25 minutes",
      "12 minutes",
      "12.5 minutes"
    ],
    "correct": 1,
    "answer": "11.25 minutes",
    "solution": "Rate = 2.25 ÷ 4.5 = 0.5 litre per minute\nTime = 5.625 ÷ 0.5 = 11.25 minutes",
    "exam": "CPO - 9 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 124,
    "question": "Six pipes are required to fill a tank in 1 hour 45 minutes. How long will it take if only three pipes of the same type are used?",
    "options": [
      "3 h 20 min",
      "3 h 15 min",
      "3 h 40 min",
      "3 h 30 min"
    ],
    "correct": 3,
    "answer": "3 h 30 min",
    "solution": "Half the pipes take double the time.\n105 min × 2 = 210 min = 3 h 30 min",
    "exam": "GD Con - 12 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 125,
    "question": "A pipe can fill a water tank in 36 minutes, and another can fill it in 48 minutes, but a third pipe can empty it in 18 minutes. The first two pipes are kept open for 16 minutes at the beginning, and then the third pipe is also opened. How long does it take to empty the tank?",
    "options": [
      "85 minutes",
      "112 minutes",
      "120 minutes",
      "98 minutes"
    ],
    "correct": 1,
    "answer": "112 minutes",
    "solution": "In 16 min the two pipes fill 16 × (1/36 + 1/48) = 16 × 7/144 = 7/9\nNet rate with all three = 1/36 + 1/48 − 1/18 = (4 + 3 − 8)/144 = −1/144\nTime to empty 7/9 = 7/9 × 144 = 112 minutes",
    "exam": "GD Con - 20 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 126,
    "question": "A pipe can fill a tank in 80 minutes. In how much time (in seconds) can it fill 25 percent of the tank?",
    "options": [
      "1800",
      "1200",
      "2200",
      "2400"
    ],
    "correct": 1,
    "answer": "1200",
    "solution": "25% of 80 minutes = 20 minutes\n20 × 60 = 1200 seconds",
    "exam": "GD Con - 29 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 127,
    "question": "A pipe can fill a tank in 100 minutes. In how much time (in seconds) can it fill 80 percent of the tank?",
    "options": [
      "4750",
      "4780",
      "4800",
      "4850"
    ],
    "correct": 2,
    "answer": "4800",
    "solution": "80% of 100 minutes = 80 minutes\n80 × 60 = 4800 seconds",
    "exam": "GD Con - 5 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 128,
    "question": "A pipe can empty a tank in 20 hours. What part of this tank will it empty in 5 hours?",
    "options": [
      "1/5",
      "1/4",
      "1/6",
      "1/3"
    ],
    "correct": 1,
    "answer": "1/4",
    "solution": "Part emptied per hour = 1/20\nIn 5 hours = 5/20 = 1/4",
    "exam": "GD Con - 6 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 129,
    "question": "A pipe can empty 1/3 part of a tank in 45 minutes. In how much time (in minutes) will it empty the complete tank?",
    "options": [
      "120",
      "130",
      "135",
      "150"
    ],
    "correct": 2,
    "answer": "135",
    "solution": "Full tank = 3 × 45\n= 135 minutes",
    "exam": "GD Con - 8 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 130,
    "question": "Pipes A and B alone can fill a tank in 4 hours and 6 hours respectively. Pipe C alone can empty the same tank in 12 hours. Firstly, both pipes A and B are opened and after 2 hours pipe C is also opened. In how much total time (in hours) will the tank be completely filled?",
    "options": [
      "7/2",
      "5/2",
      "9/4",
      "3"
    ],
    "correct": 1,
    "answer": "5/2",
    "solution": "A + B fill 1/4 + 1/6 = 5/12 per hour\nIn 2 hours: 10/12 filled, 2/12 left\nWith C: 5/12 − 1/12 = 4/12 per hour\nTime for the rest = (2/12) ÷ (4/12) = 1/2 hour\nTotal = 2 + 1/2 = 5/2 hours",
    "exam": "MTS - 6 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  }
];

export const easyMcqQuestions = [];

export const mcqQuestions = [];
