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
  }
];

export const easyMcqQuestions = [];

export const mcqQuestions = [];
