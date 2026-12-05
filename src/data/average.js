export const theory = [
  {
    title: "What is an Average",
    content: `The **average** (arithmetic mean) of a set of values is their sum divided by how many values there are.

**Average = Sum of observations ÷ Number of observations**

The most useful form in exams is the reverse:

**Sum = Average × Number**

- Almost every average question is solved by converting averages into **totals**, doing the addition or subtraction on totals, and converting back.
- The average always lies between the smallest and largest value.
- If every value is increased by k, the average increases by k. If every value is multiplied by k, the average is multiplied by k.

**Mini-example:** Average of 12, 15, 18, 21 = 66 ÷ 4 = 16.5.`
  },
  {
    title: "Weighted Average of Groups",
    content: `When two or more groups with different sizes are combined, you cannot just average the averages. Use the **weighted average**:

**Combined average = (n1 × a1 + n2 × a2) ÷ (n1 + n2)**

- The combined average lies between a1 and a2, closer to the larger group.
- **Alligation shortcut:** the distances from the combined average are in the inverse ratio of group sizes. (a1 − A) : (A − a2) = n2 : n1.

**Exam trap:** averaging 72 and 62 to get 67 is wrong unless both groups are the same size.

**Mini-example:** 30 students average 72, 45 students average 62. Combined = (2160 + 2790) ÷ 75 = 66.`
  },
  {
    title: "Adding, Removing or Replacing a Member",
    content: `**Adding a member:** if n values have average A and a new value x makes the average A + d, then

**x = A + (n + 1) × d**

(The newcomer brings the old average and also gives d to everyone, including himself.)

**Removing a member:** if the average falls by d after removing one value from n,

**Removed value = A + (n − 1) × d** (for an increase after removal, use A − (n − 1) × d)

**Replacing a member:** if one person is replaced and the average of n changes by d,

**New value = Old value + n × d** (use minus if the average falls)

**Exam trap:** in replacement, the count stays n; in adding, it becomes n + 1.

**Mini-example:** Average weight of 12 people rises by 1.5 kg when a 58 kg person is replaced. New person = 58 + 12 × 1.5 = 76 kg.`
  },
  {
    title: "Consecutive Numbers and Series",
    content: `For any **arithmetic progression** (equally spaced numbers), the average is the **middle term**, which equals (first + last) ÷ 2.

- Average of first n natural numbers = (n + 1) ÷ 2
- Average of first n even numbers = n + 1
- Average of first n odd numbers = n
- Average of squares of first n natural numbers = (n + 1)(2n + 1) ÷ 6

**Shortcut:** for k consecutive numbers with average A, the largest = A + (k − 1)/2 × gap and the smallest = A − (k − 1)/2 × gap.

**Exam trap:** consecutive **odd** or **even** numbers have a gap of 2, not 1.

**Mini-example:** 9 consecutive odd numbers average 47. Largest = 47 + 4 × 2 = 55, smallest = 39.`
  },
  {
    title: "Average Speed",
    content: `**Average speed = Total distance ÷ Total time**. It is NOT the simple average of the speeds.

**Equal distances at speeds x and y** (for example, a trip out and back):

**Average speed = 2xy ÷ (x + y)** (the **harmonic mean**)

**Three equal distances at x, y, z:** 3xyz ÷ (xy + yz + zx)

**Equal times at speeds x and y:** average speed = (x + y) ÷ 2

**Exam trap:** "goes at 60 and returns at 40" is equal distance, so the answer is 48 km/h, not 50 km/h. Harmonic mean is always less than or equal to the simple mean.

**Mini-example:** 30 km/h one way, 20 km/h back. Average = 2 × 30 × 20 ÷ 50 = 24 km/h.`
  },
  {
    title: "Cricket, Run Rate and Marks Correction",
    content: `**Batting average** = Total runs ÷ Number of innings (dismissals).

**New innings shortcut:** if after n innings the average rises by d when he scores x in the (n + 1)th innings,

**New average = x − n × d**

**Run rate** = Runs ÷ Overs. Required run rate = Runs still needed ÷ Overs left.
- Remember 1 over = 6 balls; 10.3 overs means 10 overs and 3 balls = 10.5 overs.

**Marks correction:** when a value is copied wrongly,

**Correct average = Wrong average + (Correct value − Wrong value) ÷ n**

**Overlapping groups:** if the average of all 11 results is A, the first 6 is P and the last 6 is Q, the 6th result (counted twice) = 6P + 6Q − 11A.

**Mini-example:** 40 students average 62; 84 was written as 48. Correct average = 62 + 36 ÷ 40 = 62.9.`
  }
];

export const formulas = [
  { name: "Average", formula: "Average = Sum ÷ Number of observations", note: "Reverse it: Sum = Average × Number." },
  { name: "Weighted average", formula: "A = (n1×a1 + n2×a2) ÷ (n1 + n2)", note: "For combining groups of different sizes." },
  { name: "New member joins", formula: "New value = Old average + (n + 1) × increase", note: "n = old count; use minus if the average falls." },
  { name: "Member leaves", formula: "Removed value = Old average + (n − 1) × decrease", note: "n = old count; average falls by 'decrease' after removal." },
  { name: "Replacement", formula: "New value = Old value + n × change in average", note: "Count stays n; use minus if the average falls." },
  { name: "AP / consecutive numbers", formula: "Average = (First + Last) ÷ 2 = Middle term", note: "Works for any equally spaced numbers." },
  { name: "First n natural numbers", formula: "Average = (n + 1) ÷ 2", note: "First n even numbers: n + 1; first n odd numbers: n." },
  { name: "Average speed, equal distances", formula: "2xy ÷ (x + y)", note: "Harmonic mean; for three legs use 3xyz ÷ (xy + yz + zx)." },
  { name: "Average speed, equal times", formula: "(x + y) ÷ 2", note: "Simple mean only when the times are equal." },
  { name: "Cricket new average", formula: "New average = Runs in new innings − n × increase", note: "n = innings played before the new one." },
  { name: "Marks correction", formula: "Correct average = Wrong average + (Correct − Wrong) ÷ n", note: "Use the difference only; no need to recompute the total." },
  { name: "Overlapping middle term", formula: "Common value = Sum of part totals − Whole total", note: "For example 6th of 11 = 6P + 6Q − 11A." }
];

export const sampleQuestions = [
  {
    id: 1,
    question: "The average of 7 numbers is 24. When one more number is included, the average becomes 25. Find the new number.",
    solution: "Sum of 7 numbers = 7 × 24 = 168.\nSum of 8 numbers = 8 × 25 = 200.\nNew number = 200 − 168 = 32.\nShortcut: 24 + 8 × 1 = 32.",
    answer: "32",
    difficulty: "Easy"
  },
  {
    id: 2,
    question: "The average marks of 40 students were found to be 62. Later it was found that a score of 84 had been entered as 48. Find the correct average.",
    solution: "Error in total = 84 − 48 = 36 (total was 36 too low).\nCorrect average = 62 + 36/40 = 62 + 0.9 = 62.9.",
    answer: "62.9",
    difficulty: "Easy"
  },
  {
    id: 3,
    question: "A cyclist goes from town P to town Q at 60 km/h and returns at 40 km/h. Find his average speed for the whole journey.",
    solution: "Distances are equal, so use the harmonic mean.\nAverage speed = 2 × 60 × 40 ÷ (60 + 40) = 4800 ÷ 100 = 48 km/h.\nCheck with 120 km each way: time = 2 + 3 = 5 h, total 240 km, 240 ÷ 5 = 48.",
    answer: "48 km/h",
    difficulty: "Easy"
  },
  {
    id: 4,
    question: "Section A has 30 students with an average score of 72 and Section B has 45 students with an average score of 62. Find the average score of both sections together.",
    solution: "Total of A = 30 × 72 = 2160.\nTotal of B = 45 × 62 = 2790.\nCombined average = (2160 + 2790) ÷ 75 = 4950 ÷ 75 = 66.",
    answer: "66",
    difficulty: "Medium"
  },
  {
    id: 5,
    question: "A batsman scores 87 runs in his 17th innings and thereby increases his average by 3. Find his average after the 17th innings.",
    solution: "Let the new average be x; the old average was x − 3.\n16(x − 3) + 87 = 17x → 16x − 48 + 87 = 17x → x = 39.\nShortcut: New average = 87 − 16 × 3 = 39.",
    answer: "39",
    difficulty: "Medium"
  },
  {
    id: 6,
    question: "The average of 11 results is 50. The average of the first 6 results is 49 and the average of the last 6 results is 52. Find the 6th result.",
    solution: "Sum of first 6 = 6 × 49 = 294.\nSum of last 6 = 6 × 52 = 312.\nSum of all 11 = 11 × 50 = 550.\nThe 6th result is counted in both groups, so 6th = 294 + 312 − 550 = 56.",
    answer: "56",
    difficulty: "Hard"
  }
];

export const practiceQuestions = [
  {
    "id": 1,
    "question": "The average salary of all 40 employees, including 35 non-teaching staff members, of a school is ₹4,000. If the average salary of the non-teaching staff members is ₹4,200, find the average salary of the remaining staff of the school.",
    "options": [
      "₹3,600",
      "₹2,600",
      "₹2,800",
      "₹2,300"
    ],
    "correct": 1,
    "answer": "₹2,600",
    "solution": "Total salary of all 40 employees = 40 × 4000 = ₹1,60,000\nTotal salary of the 35 non-teaching staff = 35 × 4200 = ₹1,47,000\nSalary of the remaining 5 staff = 1,60,000 − 1,47,000 = ₹13,000\nTheir average salary = 13,000 ÷ 5 = ₹2,600",
    "exam": "CHSL Tier II - 10 Jan 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 2,
    "question": "The average of the first eight multiples of 6 is:",
    "options": [
      "24",
      "27",
      "30",
      "25"
    ],
    "correct": 1,
    "answer": "27",
    "solution": "First eight multiples of 6: 6, 12, 18, 24, 30, 36, 42, 48\nSum = 6 × (1 + 2 + ... + 8) = 6 × 36 = 216\nAverage = 216 ÷ 8 = 27",
    "exam": "CHSL Tier II - 10 Jan 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 3,
    "question": "Find the average of the prime numbers lying between 69 and 92.",
    "options": [
      "79",
      "82",
      "80",
      "81"
    ],
    "correct": 0,
    "answer": "79",
    "solution": "The prime numbers are 71, 73, 79, 83, 89\nSum = 71 + 73 + 79 + 83 + 89 = 395\nAverage = 395 ÷ 5 = 79",
    "exam": "CHSL Tier II - 10 Jan 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 4,
    "question": "In June, Rohit's bank account balance is ₹5,000 for 25 days, ₹20,000 for 2 days, and ₹1,500 for 3 days. What is the average balance (in ₹) in Rohit's bank account in June?",
    "options": [
      "5575",
      "5200",
      "6000",
      "5650"
    ],
    "correct": 3,
    "answer": "5650",
    "solution": "Balance of 5000 for 25 days contributes 5000 × 25 = 1,25,000\nBalance of 20000 for 2 days contributes 20000 × 2 = 40,000\nBalance of 1500 for 3 days contributes 1500 × 3 = 4,500\nTotal over June's 30 days = 1,25,000 + 40,000 + 4,500 = 1,69,500\nAverage balance = 1,69,500 ÷ 30 = Rs. 5650",
    "exam": "CHSL - 2 July 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 5,
    "question": "There are 12 workers in an office and the average age of all workers is 35 1/2 years. A new worker joins the office, the average becomes 37 years. The current age of the newly joined worker is:",
    "options": [
      "55 1/2 years",
      "57 1/2 years",
      "47 1/2 years",
      "55 years"
    ],
    "correct": 3,
    "answer": "55 years",
    "solution": "Sum of ages of 12 workers = 35½ × 12 = 426\nAfter the new worker joins, 13 workers average 37, so total = 37 × 13 = 481\nAge of new worker = 481 − 426 = 55 years",
    "exam": "CHSL - 1 July 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 6,
    "question": "Anwesha's marks in a class text of Sanskrit were incorrectly entered as 99 instead of 66. If there are 55 students in the class, then what is the increment in the average marks of the class in Sanskrit because of this typing error?",
    "options": [
      "0.4",
      "0.8",
      "0.6",
      "0.2"
    ],
    "correct": 2,
    "answer": "0.6",
    "solution": "Marks wrongly entered as 99 instead of 66, so excess = 99 − 66 = 33\nThis excess is spread over all 55 students\nIncrease in average = 33 ÷ 55 = 3/5 = 0.6",
    "exam": "CPO - 28 Jun 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 7,
    "question": "In a class, there are 60 students. The average weight of the entire class is 42 kg. If there are 36 boys in the class and the average weight of all the boys is 50 kg, then what is the average weight (in kg) of all the girls?",
    "options": [
      "32",
      "30",
      "36",
      "34"
    ],
    "correct": 1,
    "answer": "30",
    "solution": "Total weight of 60 students = 60 × 42 = 2520 kg\nTotal weight of 36 boys = 36 × 50 = 1800 kg\nNumber of girls = 60 − 36 = 24, their total weight = 2520 − 1800 = 720 kg\nAverage weight of girls = 720 ÷ 24 = 30 kg",
    "exam": "CPO - 28 Jun 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 8,
    "question": "The average weight of 17 students is 53 kg. After including a new student in that group the average weight rises by 2 kg. What is the weight of the new student?",
    "options": [
      "90 kg",
      "92 kg",
      "93 kg",
      "89 kg"
    ],
    "correct": 3,
    "answer": "89 kg",
    "solution": "Total weight of 17 students = 17 × 53 = 901 kg\nNew average for 18 students = 53 + 2 = 55 kg, total = 18 × 55 = 990 kg\nWeight of new student = 990 − 901 = 89 kg",
    "exam": "GD Con - 29 Feb 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 9,
    "question": "Which of the following statements(s) is/are correct?\nI. The average of 24 numbers is 22. If the average of the first 9 numbers is 18, then the average of the remaining numbers will be 24.4.\nII. Average of 149, 223, 520, 287 and 251 is 286.",
    "options": [
      "Only II",
      "Neither I nor II",
      "Both I and II",
      "Only I"
    ],
    "correct": 2,
    "answer": "Both I and II",
    "solution": "Statement I: total of 24 numbers = 24 × 22 = 528\nTotal of first 9 numbers = 9 × 18 = 162\nRemaining 15 numbers total 528 − 162 = 366, so their average = 366/15 = 24.4, hence I is correct\nStatement II: (149 + 223 + 520 + 287 + 251) = 1430, and 1430/5 = 286, hence II is correct\nSo both statements are correct",
    "exam": "GD Con - 29 Feb 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 10,
    "question": "The average of 48 numbers is 78. If we subtract a number 'X' from each number, then the average becomes 57. What is the value of X?",
    "options": [
      "24",
      "22",
      "21",
      "26"
    ],
    "correct": 2,
    "answer": "21",
    "solution": "Total of the 48 numbers = 48 × 78 = 3744\nSubtracting X from each number reduces the total by 48X\n(3744 − 48X)/48 = 57, so 3744 − 48X = 2736\n48X = 1008, so X = 21",
    "exam": "GD Con - 29 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 11,
    "question": "The average height of W, X, and Y is 185 cm. If the average height of W and X is 153 cm and the average height of X and Y is 152 cm, then what is the height of X?",
    "options": [
      "57 cm",
      "61 cm",
      "60 cm",
      "55 cm"
    ],
    "correct": 3,
    "answer": "55 cm",
    "solution": "W + X + Y = 3 × 185 = 555\nW + X = 2 × 153 = 306, so Y = 555 − 306 = 249\nX + Y = 2 × 152 = 304\nX = 304 − 249 = 55 cm",
    "exam": "GD Con - 29 Feb 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 12,
    "question": "The average of 9 consecutive natural numbers is 51. What is the smallest number among these numbers?",
    "options": [
      "53",
      "47",
      "67",
      "49"
    ],
    "correct": 1,
    "answer": "47",
    "solution": "Let the nine consecutive numbers be x, x + 1, ..., x + 8\nTheir sum = 9x + 36\n(9x + 36)/9 = 51, so 9x + 36 = 459\n9x = 423, so x = 47 is the smallest number",
    "exam": "GD Con - 29 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 13,
    "question": "The average runs of a player in 6 matches is 37. How many runs he must score in the next match to make his average 40?",
    "options": [
      "58",
      "69",
      "54",
      "55"
    ],
    "correct": 0,
    "answer": "58",
    "solution": "Runs in 6 matches = 6 × 37 = 222\nRequired total after 7 matches = 7 × 40 = 280\nRuns needed in the 7th match = 280 − 222 = 58",
    "exam": "GD Con - 29 Feb 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 14,
    "question": "Average age of 22 teachers is 64 years. After involving a new teacher in that group the average increases by 1 year. What is the age of the new teacher?",
    "options": [
      "93 years",
      "91 years",
      "89 years",
      "87 years"
    ],
    "correct": 3,
    "answer": "87 years",
    "solution": "Total age of 22 teachers = 22 × 64 = 1408 years\nTotal age of 23 teachers = 23 × 65 = 1495 years\nAge of new teacher = 1495 − 1408 = 87 years",
    "exam": "GD Con - 21 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 15,
    "question": "The average income of 35 employees is Rs. K. If the income of manager is also included, then the average income becomes Rs. 19000. If the income of the manager is Rs. 54000, then what is the value of K?",
    "options": [
      "Rs. 18,800",
      "Rs. 17,700",
      "Rs. 18,000",
      "Rs. 19,200"
    ],
    "correct": 2,
    "answer": "Rs. 18,000",
    "solution": "Total income of 35 employees = 35K\nWith the manager, total income = 36 × 19000 = 684000\nSo 35K + 54000 = 684000, giving 35K = 630000\nK = 630000/35 = 18000",
    "exam": "GD Con - 21 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 16,
    "question": "The average of 25, 46 and 'y' is 11. What is the value of 'y'?",
    "options": [
      "-38",
      "-34",
      "-36",
      "-37"
    ],
    "correct": 0,
    "answer": "-38",
    "solution": "(25 + 46 + y)/3 = 11\n25 + 46 + y = 33\ny = 33 − 71 = −38",
    "exam": "CGL Tier II - 26 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 17,
    "question": "The average weight of the first thirteen persons among fourteen persons is 78 kg. The weight of the 14th person is 39 kg more than the average weight of all the fourteen persons. Find the weight of the 14th person.",
    "options": [
      "118 kg",
      "98 kg",
      "110 kg",
      "120 kg"
    ],
    "correct": 3,
    "answer": "120 kg",
    "solution": "Let the average of all 14 persons be x kg; the 14th person weighs x + 39\nTotal of 14 = 13 × 78 + (x + 39) = 14x\n1014 + x + 39 = 14x, so 13x = 1053 and x = 81\nWeight of 14th person = 81 + 39 = 120 kg",
    "exam": "CGL Tier II - 26 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 18,
    "question": "According to Raghav, his weight is more than 64 kg but less than 74 kg. His sister does not agree with Raghav and she thinks that his weight is more than 60 kg but less than 69 kg. His mother's view is that his weight cannot be more than 68 kg. His father's view is that his weight cannot be more than 67 kg. If all of them are correct in their estimation, then what is the average of different probable weights of Raghav measured (in kg)?",
    "options": [
      "66",
      "97",
      "68",
      "65"
    ],
    "correct": 0,
    "answer": "66",
    "solution": "Raghav: 64 < W < 74; sister: 60 < W < 69\nMother: W ≤ 68; father: W ≤ 67\nAll conditions together: 64 < W ≤ 67\nProbable weights (in whole kg): 65, 66, 67\nAverage = (65 + 66 + 67) ÷ 3 = 198 ÷ 3 = 66 kg",
    "exam": "CGL - 18 July 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 19,
    "question": "20 students of a college went to a hotel. 19 of them spent ₹175 each on their meal and the 20th student spent ₹19 more than the average of all the 20. Find the total money spent by them.",
    "options": [
      "Rs. 3490",
      "Rs. 3540",
      "Rs. 3520",
      "Rs. 3500"
    ],
    "correct": 2,
    "answer": "Rs. 3520",
    "solution": "Let the average spend of 20 students be x, so total = 20x\n19 students spent 175 each = 3325; the 20th spent x + 19\n20x = 3325 + x + 19, so 19x = 3344 and x = 176\nTotal spent = 20 × 176 = Rs. 3520",
    "exam": "CGL - 17 July 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 20,
    "question": "The average weight of 15 persons is increased by 1.2 kg when one of them whose weight is 51 kg is replaced by a new man. The weight of the new man is:",
    "options": [
      "69 kg",
      "70 kg",
      "65 kg",
      "59 kg"
    ],
    "correct": 0,
    "answer": "69 kg",
    "solution": "Total weight increase = 15 × 1.2 = 18 kg\nThis increase comes from replacing the 51 kg person\nNew person's weight = 51 + 18 = 69 kg",
    "exam": "CGL - 20 July 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 21,
    "question": "The average of 8 numbers is 18. If one of the numbers is excluded, the average becomes 20. Find the excluded number.",
    "options": [
      "6",
      "10",
      "8",
      "4"
    ],
    "correct": 3,
    "answer": "4",
    "solution": "Total of 8 numbers = 8 × 18 = 144\nTotal of remaining 7 numbers = 7 × 20 = 140\nExcluded number = 144 − 140 = 4",
    "exam": "CGL - 19 July 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 22,
    "question": "In a group of 32 students, the average weight was 18.5 kg. When 4 students left the group, the average came down to 15.5 kg. What was the average weight (in kg) of those 4 students?",
    "options": [
      "39.5",
      "37.5",
      "27.5",
      "36.5"
    ],
    "correct": 0,
    "answer": "39.5",
    "solution": "Total of 32 students = 32 × 18.5 = 592\nTotal of remaining 28 students = 28 × 15.5 = 434\nTotal of the 4 who left = 592 − 434 = 158\nTheir average = 158/4 = 39.5",
    "exam": "CGL - 19 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 23,
    "question": "The average monthly income of the father and mother is ₹5,000. The average monthly income of the mother and her son is ₹6,000. The average monthly income of the father and his son is ₹10,000. Find the monthly income (in RS) of the father.",
    "options": [
      "9000",
      "8000",
      "12000",
      "10000"
    ],
    "correct": 0,
    "answer": "9000",
    "solution": "F + M = 2 × 5000 = 10000\nM + S = 2 × 6000 = 12000\nF + S = 2 × 10000 = 20000\nAdding: 2(F + M + S) = 42000, so F + M + S = 21000\nF = 21000 − (M + S) = 21000 − 12000 = 9000",
    "exam": "CGL - 20 July 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 24,
    "question": "In ₹150, B buys 10 pens for ₹8 each, 10 erasers for ₹5 each and some sharpeners for ₹4 each. What is the average price per item in ₹?",
    "options": [
      "8",
      "7",
      "10",
      "6"
    ],
    "correct": 3,
    "answer": "6",
    "solution": "Let the number of sharpeners be X\nCost: 10 × 8 + 10 × 5 + 4X = 130 + 4X = 150, so X = 5\nTotal items = 10 + 10 + 5 = 25\nAverage price per item = 150/25 = Rs. 6",
    "exam": "CGL - 19 July 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 25,
    "question": "The weights (in kg) of five girls of a class are 49, 42, 61, 55 and 58. What is the average weight (in kg) of these five girls?",
    "options": [
      "53",
      "54",
      "51",
      "52"
    ],
    "correct": 0,
    "answer": "53",
    "solution": "Total weight = 49 + 42 + 61 + 55 + 58 = 265\nNumber of girls = 5\nAverage = 265/5 = 53",
    "exam": "CGL - 21 July 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 26,
    "question": "The average of the square of first five even natural numbers is:",
    "options": [
      "40",
      "44",
      "42",
      "46"
    ],
    "correct": 1,
    "answer": "44",
    "solution": "First five even natural numbers: 2, 4, 6, 8, 10\nSquares: 4, 16, 36, 64, 100\nSum = 220\nAverage = 220/5 = 44",
    "exam": "CHSL Tier II - 26 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 27,
    "question": "The average weight of 40 students of a school is 52 kg. If the weight of the teacher is included, the average weight rises by 500 grams. Find the weight (in kg) of the teacher.",
    "options": [
      "71.5",
      "73.5",
      "74.5",
      "72.5"
    ],
    "correct": 3,
    "answer": "72.5",
    "solution": "Total of 40 students = 40 × 52 = 2080 kg\nNew average with teacher = 52 + 0.5 = 52.5 kg, so total of 41 = 41 × 52.5 = 2152.5 kg\nTeacher's weight = 2152.5 − 2080 = 72.5 kg\nShortcut: 52 + 41 × 0.5 = 72.5 kg",
    "exam": "CHSL Tier II - 2 Nov 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 28,
    "question": "At a Yoga center, 60% of the members are men and 40% of the members are women. If the average age of the men is 55 years and the average age of the women is 45 years, then what is the average age (in years) of all the members?",
    "options": [
      "49",
      "48",
      "50",
      "51"
    ],
    "correct": 3,
    "answer": "51",
    "solution": "Take 100 members: 60 men and 40 women\nTotal age = 60 × 55 + 40 × 45 = 3300 + 1800 = 5100\nAverage age = 5100/100 = 51 years",
    "exam": "CHSL Tier II - 2 Nov 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 29,
    "question": "The average weight of Group A and Group B is 12kg and 24 kg respectively. The ratio of members in group A to group B is 1 : 2. Find the combined average of both the groups.",
    "options": [
      "16 Kg",
      "22 Kg",
      "20 Kg",
      "18 Kg"
    ],
    "correct": 2,
    "answer": "20 Kg",
    "solution": "Let group A have x members and group B have 2x members\nTotal weight of A = 12x, of B = 24 × 2x = 48x\nCombined average = (12x + 48x)/(3x) = 60x/3x = 20 kg",
    "exam": "CHSL - 02 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 30,
    "question": "The average weight of the group of 12 players increases by 1.5 kg when a new player replaces a player who weight 63 kg. What is the weight of the new player?",
    "options": [
      "84 kg",
      "81 kg",
      "83 kg",
      "79 kg"
    ],
    "correct": 1,
    "answer": "81 kg",
    "solution": "Total increase in weight = 12 × 1.5 = 18 kg\nThe new player replaced a 63 kg player\nNew player's weight = 63 + 18 = 81 kg",
    "exam": "CHSL - 02 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 31,
    "question": "Find the average of the prime numbers lying between 51 and 77.",
    "options": [
      "65",
      "64",
      "67",
      "66"
    ],
    "correct": 1,
    "answer": "64",
    "solution": "Primes between 51 and 77: 53, 59, 61, 67, 71, 73 (6 primes)\nSum = 384\nAverage = 384/6 = 64",
    "exam": "CHSL - 02 Aug 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 32,
    "question": "The ratio of the number of men to the number of women in an office is 2 : 3. If the average weight of the men and the women in the office are 56 kg and 51 kg, respectively, find the average weight of the employees in the office. (in kg)",
    "options": [
      "53.5",
      "54",
      "53",
      "54.5"
    ],
    "correct": 2,
    "answer": "53",
    "solution": "Men : women = 2 : 3\nWeighted total = 2 × 56 + 3 × 51 = 112 + 153 = 265\nAverage = 265/5 = 53 kg",
    "exam": "CHSL - 03 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 33,
    "question": "Sudesh is the owner of a multipurpose shop. For a specific month, his profits are detailed below.\nCategory | Profit earned in\nGroceries | 50000\nCosmetics | 20000\nLadies' dresses | 10000\nIn order to estimate the expected profit for the next month, he assigns the weights of 6, 5, and 8 to the different categories in the same order. What will be the weighted average of his profits?",
    "options": [
      "25,265.18 (nearly)",
      "24,863.16 (nearly)",
      "25,163.16 (nearly)",
      "25,263.16 (nearly)"
    ],
    "correct": 3,
    "answer": "25,263.16 (nearly)",
    "solution": "Weights 6, 5 and 8 apply to the categories in order\nWeighted total = 6 × 50000 + 5 × 20000 + 8 × 10000 = 480000\nSum of weights = 6 + 5 + 8 = 19\nWeighted average = 480000/19 ≈ 25263.16",
    "exam": "CHSL - 03 Aug 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 34,
    "question": "The average monthly salary of workers in a factory is ₹6,000. The average monthly salary of 100 technicians is ₹12,000, and the average monthly salary of non-technicians is ₹4,000. Find the total number of workers in the factory.",
    "options": [
      "400",
      "300",
      "250",
      "450"
    ],
    "correct": 0,
    "answer": "400",
    "solution": "Let the total number of workers be P; non-technicians = P − 100\n6000P = 12000 × 100 + 4000(P − 100)\n6000P − 4000P = 1200000 − 400000 = 800000\n2000P = 800000, so P = 400",
    "exam": "CHSL - 03 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 35,
    "question": "The average weight of a group of 12 children is 66 kg. If 2 children, X and Y replace A and B, the new average weight becomes 65 kg. The weight of A is equal to the weight of B and the weight of X is equal to the weight of Y. Another child, C, is included in the group, and the new average weight remains 65 kg. The weight of C is equal to the weight of X. Find the weight of A.",
    "options": [
      "69 kg",
      "72 kg",
      "71 kg",
      "67 kg"
    ],
    "correct": 2,
    "answer": "71 kg",
    "solution": "Original total of 12 children = 12 × 66 = 792 kg\nAfter X and Y replace A and B, total = 12 × 65 = 780 kg, so 2A − 2X = 12 and A − X = 6\nAfter C joins, total of 13 = 13 × 65 = 845 kg, so C = 845 − 780 = 65 kg\nC = X, so X = 65 kg\nA = X + 6 = 71 kg",
    "exam": "CHSL - 04 Aug 2023 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 36,
    "question": "The average age of 30 students in a class is 12 years. The average age of a group of 5 of the students is 10 years and that of another group of 5 of them is 14 years. The average of the remaining students is:",
    "options": [
      "14 years",
      "12 years",
      "11 years",
      "13 years"
    ],
    "correct": 1,
    "answer": "12 years",
    "solution": "Total age of 30 students = 30 × 12 = 360\nTwo groups of 5: totals 5 × 10 = 50 and 5 × 14 = 70\nRemaining 20 students total = 360 − 50 − 70 = 240\nAverage = 240/20 = 12 years",
    "exam": "CHSL - 4 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 37,
    "question": "At a courier shop, the weights of 8 parcels were found to be 1.5 kg, 1.25 kg, 1.35 kg, 750 gm, 950 gm, 0.7 kg, 0.4 kg, and 0.5 kg. Find their average weight.",
    "options": [
      "875 gm",
      "900gm",
      "925 gm",
      "700 gm"
    ],
    "correct": 2,
    "answer": "925 gm",
    "solution": "Convert all weights to kg\nTotal = 1.5 + 1.25 + 1.35 + 0.75 + 0.95 + 0.7 + 0.4 + 0.5 = 7.4 kg\nAverage = 7.4/8 = 0.925 kg = 925 gm",
    "exam": "CPO - 03 Oct 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 38,
    "question": "A shopkeeper has a sale of ₹5,445, ₹5,937, ₹5,865 and ₹6,562 for 4 consecutive days. If he gets an average sale of ₹6,050 for 5 days, then his sale on the fifth day is:",
    "options": [
      "Rs. 6,131",
      "Rs. 6,341",
      "Rs. 6,441",
      "Rs. 6,231"
    ],
    "correct": 2,
    "answer": "Rs. 6,441",
    "solution": "Required 5-day total = 5 × 6050 = 30250\nFirst four days total = 5445 + 5937 + 5865 + 6562 = 23809\nFifth day sale = 30250 − 23809 = Rs. 6441",
    "exam": "CPO - 04 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 39,
    "question": "The average weight of 49 students is 53 kg. When a new student is admitted to the class, the average decreases by 500 g. Find the weight of the new student.",
    "options": [
      "48",
      "18",
      "28",
      "38"
    ],
    "correct": 2,
    "answer": "28",
    "solution": "Total of 49 students = 49 × 53 = 2597 kg\nNew average = 53 − 0.5 = 52.5, so total of 50 = 50 × 52.5 = 2625 kg\nNew student's weight = 2625 − 2597 = 28 kg",
    "exam": "CPO - 04 Oct 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 40,
    "question": "The average weight of A, B and C is 77 kg. If the average weight of A and B is 68 kg and that of B and C is 83 kg, then the weight (in kg) of B is:",
    "options": [
      "74",
      "71",
      "73",
      "67"
    ],
    "correct": 1,
    "answer": "71",
    "solution": "A + B + C = 3 × 77 = 231\nA + B = 2 × 68 = 136 and B + C = 2 × 83 = 166\nAdding the last two: A + 2B + C = 302\nB = 302 − 231 = 71 kg",
    "exam": "CPO - 04 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 41,
    "question": "The average weight of 8 students is 48 kg. If four students with an average weight of 44 kg and four students with an average weight of 58 kg are also added, then find the average weight of 16 students.",
    "options": [
      "49.5 kg",
      "48 kg",
      "49 kg",
      "48.5 kg"
    ],
    "correct": 0,
    "answer": "49.5 kg",
    "solution": "Total of 8 students = 8 × 48 = 384 kg\nAdded: 4 × 44 = 176 kg and 4 × 58 = 232 kg\nNew total = 384 + 176 + 232 = 792 kg for 16 students\nAverage = 792/16 = 49.5 kg",
    "exam": "CPO - 05 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 42,
    "question": "The average of 45 numbers was found to be 39. Later on, it was detected that a number 65 was misread as 56. Find the correct average of the given numbers.",
    "options": [
      "39.2",
      "37.2",
      "38.2",
      "36.2"
    ],
    "correct": 0,
    "answer": "39.2",
    "solution": "Wrong total = 45 × 39 = 1755\nCorrect total = 1755 − 56 + 65 = 1764\nCorrect average = 1764/45 = 39.2",
    "exam": "CPO - 05 Oct 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 43,
    "question": "Rakesh runs a coaching institute with 50 faculty members. The average monthly salary of 35 faculty members is ₹37,500. What will be the average monthly salary (in ₹) of the other 15 faculty members, if the average monthly salary of all 50 faculty members is found to be ₹30,000?",
    "options": [
      "13,000",
      "13,500",
      "12,500",
      "12,000"
    ],
    "correct": 2,
    "answer": "12,500",
    "solution": "Total salary of all 50 = 50 × 30000 = 1500000\nTotal of 35 members = 35 × 37500 = 1312500\nRemaining 15 total = 1500000 − 1312500 = 187500\nAverage of the 15 = 187500/15 = 12500",
    "exam": "CPO - 05 Oct 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 44,
    "question": "The average weight of 15 people increases by 3.2 kg when a new person comes in place of one of them, weighing 52 kg. The weight of the new person is:",
    "options": [
      "48 kg",
      "96 kg",
      "100 kg",
      "52 kg"
    ],
    "correct": 2,
    "answer": "100 kg",
    "solution": "Total increase = 15 × 3.2 = 48 kg\nThe new person replaced someone weighing 52 kg\nNew person's weight = 52 + 48 = 100 kg",
    "exam": "CPO - 03 Oct 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 45,
    "question": "What is the average of the first four multiples of 6?",
    "options": [
      "25",
      "14",
      "20",
      "15"
    ],
    "correct": 3,
    "answer": "15",
    "solution": "First four multiples of 6: 6, 12, 18, 24\nSum = 60\nAverage = 60/4 = 15",
    "exam": "MTS - 2 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 46,
    "question": "In a match, average runs scored by 4 batsmen is 48. If the runs scored by three batsmen are 58, 28 and 24 respectively, then how many runs did the fourth player score?",
    "options": [
      "68",
      "82",
      "72",
      "94"
    ],
    "correct": 1,
    "answer": "82",
    "solution": "Total runs of 4 batsmen = 4 × 48 = 192\nKnown three scores: 58 + 28 + 24 = 110\nFourth batsman = 192 − 110 = 82",
    "exam": "MTS - 03 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 47,
    "question": "The average age of six brothers is 15 years. If their father is also included, the average is increased by 7 years. Find the age of the father (in years).",
    "options": [
      "44 years",
      "77 years",
      "64 years",
      "60 years"
    ],
    "correct": 2,
    "answer": "64 years",
    "solution": "Total age of 6 brothers = 6 × 15 = 90\nWith the father, total of 7 = 7 × 22 = 154\nFather's age = 154 − 90 = 64 years",
    "exam": "MTS - 03 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 48,
    "question": "The average cost of 10 items is Rs.89. If one item costs Rs.35, then find the average cost of remaining 9 items (in Rs.).",
    "options": [
      "90",
      "95",
      "85",
      "80"
    ],
    "correct": 1,
    "answer": "95",
    "solution": "Total of 10 items = 10 × 89 = Rs. 890\nRemoving the item of Rs. 35 leaves 855\nAverage of 9 items = 855/9 = Rs. 95",
    "exam": "GD Con - 10 Jan 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 49,
    "question": "A batsman makes a score of 97 runs in the 15th innings and thus increases his average by 5. Find his average after the 15th inning.",
    "options": [
      "15",
      "82",
      "27",
      "92"
    ],
    "correct": 2,
    "answer": "27",
    "solution": "Let the average after 14 innings be x, so total = 14x\nAfter scoring 97 in the 15th innings, average becomes x + 5\n14x + 97 = 15(x + 5) = 15x + 75, so x = 22\nNew average = 22 + 5 = 27",
    "exam": "GD Con - 10 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 50,
    "question": "A farmer has 10 Parrots and 40 horses. Find the average number of legs per animal.",
    "options": [
      "3.2",
      "3.4",
      "3.6",
      "3.8"
    ],
    "correct": 2,
    "answer": "3.6",
    "solution": "Total animals = 10 parrots + 40 horses = 50\nTotal legs = 10 × 2 + 40 × 4 = 20 + 160 = 180\nAverage legs per animal = 180/50 = 3.6",
    "exam": "GD Con - 10 Jan 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 51,
    "question": "Out of 10 persons, 9 persons spent ₹15 each on their breakfast. The tenth person spent ₹9 more than the average expenditure of all of them. The total amount spent by all of them is:",
    "options": [
      "Rs. 144",
      "Rs. 135",
      "Rs. 10",
      "Rs. 160"
    ],
    "correct": 3,
    "answer": "Rs. 160",
    "solution": "9 people spent 15 each = Rs. 135\nLet the average of all 10 be x; the 10th person spent x + 9\n10x = 135 + x + 9, so 9x = 144 and x = 16\nTotal spent = 10 × 16 = Rs. 160",
    "exam": "GD Con - 11 Jan 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 52,
    "question": "What is the average of the first six even numbers?",
    "options": [
      "10",
      "5",
      "6",
      "7"
    ],
    "correct": 3,
    "answer": "7",
    "solution": "First six even numbers: 2, 4, 6, 8, 10, 12\nSum = 42\nAverage = 42/6 = 7",
    "exam": "GD Con - 12 Jan 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 53,
    "question": "The average of 9 numbers is 15. If the average of the first five numbers is 13 and the average of the last five numbers is 17, then what is the fifth number?",
    "options": [
      "16",
      "18",
      "15",
      "20"
    ],
    "correct": 2,
    "answer": "15",
    "solution": "Total of 9 numbers = 9 × 15 = 135\nFirst five total = 5 × 13 = 65; last five total = 5 × 17 = 85\nThe fifth number is counted in both groups\nFifth number = 65 + 85 − 135 = 15",
    "exam": "GD Con - 12 Jan 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 54,
    "question": "The average cost of an apple, an orange and a mango is Rs.36. The average cost of an apple and an orange is Rs.28 and that of an orange and a mango is Rs.32. The cost of an orange (in Rs.) is:",
    "options": [
      "24",
      "18",
      "16",
      "12"
    ],
    "correct": 3,
    "answer": "12",
    "solution": "A + O + M = 3 × 36 = 108\nA + O = 2 × 28 = 56 and O + M = 2 × 32 = 64\nAdding: A + 2O + M = 120\nO = 120 − 108 = Rs. 12",
    "exam": "GD Con - 13 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 55,
    "question": "The average weight of a truck and four cars is 48 kg, which is reduced by 1 kg if the weight of the truck is excluded. What is the weight of the truck?",
    "options": [
      "50 kg",
      "52 kg",
      "51 kg",
      "53 kg"
    ],
    "correct": 1,
    "answer": "52 kg",
    "solution": "Total of truck and 4 cars = 5 × 48 = 240\nAverage of 4 cars = 48 − 1 = 47, so total = 4 × 47 = 188\nTruck's weight = 240 − 188 = 52",
    "exam": "GD Con - 13 Jan 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 56,
    "question": "If a person weighing 40 kg joins, then the average weight of a group increases by 1 kg. If the weight of this person had been 28 kg, then the average weight of the group would have decreased by 1 kg. The actual average weight of the group is:",
    "options": [
      "39 kg",
      "24 kg",
      "34 kg",
      "29 kg"
    ],
    "correct": 2,
    "answer": "34 kg",
    "solution": "Let the group have n members with average A\nA 40 kg person joining raises the average by 1: 40 − A = n + 1\nA 28 kg person joining would lower it by 1: A − 28 = n + 1\nSo 40 − A = A − 28, giving 2A = 68 and A = 34 kg",
    "exam": "GD Con - 13 Jan 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 57,
    "question": "What is the average of the first 10 multiples of 3?",
    "options": [
      "16.5",
      "14.5",
      "15.5",
      "11.5"
    ],
    "correct": 0,
    "answer": "16.5",
    "solution": "First 10 multiples of 3: 3, 6, 9, ..., 30\nSum = 3 × (1 + 2 + ... + 10) = 3 × 55 = 165\nAverage = 165/10 = 16.5",
    "exam": "GD Con - 12 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 58,
    "question": "The average of 7 natural numbers is 70. Among them, six numbers are 32, 69, 72, 65, 79, and 48. What is the seventh number?",
    "options": [
      "120",
      "135",
      "125",
      "130"
    ],
    "correct": 2,
    "answer": "125",
    "solution": "Total of seven numbers = 7 × 70 = 490\nKnown six: 32 + 69 + 72 + 65 + 79 + 48 = 365\nMissing number x = 490 − 365 = 125",
    "exam": "GD Con - 13 Jan 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 59,
    "question": "The ratio of the weight of Ram, Shyam, and Mohan is 7 : 8 : 5 respectively. The average weight of Ram, Shyam, and Mohan is 80 kg. What is the average weight of Ram and Shyam?",
    "options": [
      "95 kg",
      "80 kg",
      "90 kg",
      "85 kg"
    ],
    "correct": 2,
    "answer": "90 kg",
    "solution": "Weights are 7x, 8x, 5x\n(7x + 8x + 5x)/3 = 80, so 20x = 240 and x = 12\nRam and Shyam: (7x + 8x)/2 = 15 × 12/2 = 90 kg",
    "exam": "GD Con - 16 jan 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 60,
    "question": "The average weight of 10 persons increases by 7.9 kg when a new person replaces one of them weighing 20 kg. What is the weight of the new person?",
    "options": [
      "170 kg",
      "86 kg",
      "99 kg",
      "72 kg"
    ],
    "correct": 2,
    "answer": "99 kg",
    "solution": "Let the average of 10 people be x; the new person W replaces one of 20 kg\n(10x − 20 + W)/10 = x + 7.9\n10x − 20 + W = 10x + 79\nW = 99 kg",
    "exam": "GD Con - 16 jan 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 61,
    "question": "The average salary of all the workers in a factory is Rs.3,000. Among these workers, there are 12 higher officers and their average salary is Rs.12,000. The average salary of the remaining workers is Rs.2,500. The total number of the workers is ______",
    "options": [
      "200",
      "204",
      "216",
      "228"
    ],
    "correct": 3,
    "answer": "228",
    "solution": "Let the total number of workers be x; total salary = 3000x\n12 officers earn 12 × 12000 = 144000\nRemaining (x − 12) earn 2500 each\n3000x = 144000 + 2500(x − 12) = 114000 + 2500x\n500x = 114000, so x = 228",
    "exam": "GD Con - 13 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 62,
    "question": "The average of 15 results is 60. If the average of the first eight results is 58, and that of the last six is 62, then find the ninth result.",
    "options": [
      "62",
      "60",
      "64",
      "63"
    ],
    "correct": 2,
    "answer": "64",
    "solution": "Total of all 15 results = 15 × 60 = 900\nTotal of first 8 results = 8 × 58 = 464\nTotal of last 6 results = 6 × 62 = 372\nThe 9th result is the one left over: 900 − 464 − 372 = 64",
    "exam": "GD Con - 16 Jan 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 63,
    "question": "What is the average of the first four prime numbers that are odd?",
    "options": [
      "4.6",
      "4",
      "6",
      "6.5"
    ],
    "correct": 3,
    "answer": "6.5",
    "solution": "First four odd primes: 3, 5, 7, 11\nTheir sum = 26\nAverage = 26/4 = 6.5",
    "exam": "GD Con - 12 Jan 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 64,
    "question": "A batsman in his 13th inning makes a score of 85 runs and there by increases his average by five runs. What is his average after 13th innings?",
    "options": [
      "26",
      "25",
      "23",
      "20"
    ],
    "correct": 1,
    "answer": "25",
    "solution": "Let the average after 12 innings be x, so total runs = 12x\nAfter scoring 85 in the 13th inning, average becomes x + 5\n12x + 85 = 13(x + 5) = 13x + 65\nx = 20\nNew average = 20 + 5 = 25",
    "exam": "GD Con - 16 Jan 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 65,
    "question": "The average of six consecutive odd numbers is 68. What is the cube of the difference between the highest and the lowest numbers?",
    "options": [
      "1000",
      "729",
      "512",
      "1331"
    ],
    "correct": 0,
    "answer": "1000",
    "solution": "Take the six consecutive odd numbers as x, x+2, x+4, x+6, x+8, x+10\nSum = 6x + 30 = 6 × 68 = 408\n6x = 378, so x = 63\nSmallest = 63, largest = 73, difference = 10\nCube of the difference = 10³ = 1000",
    "exam": "GD Con - 23 Jan 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 66,
    "question": "The average of the first 16 natural numbers is:",
    "options": [
      "8.5",
      "7.3",
      "6.5",
      "9.7"
    ],
    "correct": 0,
    "answer": "8.5",
    "solution": "Average of the first n natural numbers = (n + 1)/2\nHere n = 16\nAverage = (16 + 1)/2 = 17/2 = 8.5",
    "exam": "GD Con - 17 Jan 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 67,
    "question": "A bag contains 50 kg of pulses. There are three pulses, A, B, and C, mixed in it in the ratio of 4 : 3 : 3. The prices of pulses A, B, and C are ₹80 per kg, ₹60 per kg and ₹80 per kg respectively. What will be the average cost of 1 kg mixture of pulses?",
    "options": [
      "₹74",
      "₹80",
      "₹70",
      "₹72"
    ],
    "correct": 0,
    "answer": "₹74",
    "solution": "Split 50 kg in ratio 4 : 3 : 3 → A = 20 kg, B = 15 kg, C = 15 kg\nCost of A = 20 × 80 = 1600\nCost of B = 15 × 60 = 900\nCost of C = 15 × 80 = 1200\nTotal cost = 3700\nAverage price per kg = 3700/50 = Rs 74",
    "exam": "GD Con - 23 Jan 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 68,
    "question": "The weight of the five boys is recorded as 22.450 kg, 24.150 kg, 24.720 kg, 28.530 kg, and 25.150 kg. What is the average weight of all the five boys?",
    "options": [
      "29 kg",
      "27 kg",
      "25 kg",
      "26 kg"
    ],
    "correct": 2,
    "answer": "25 kg",
    "solution": "Add the five weights: 22.450 + 24.150 + 24.720 + 28.530 + 25.150 = 125 kg\nAverage = 125/5 = 25 kg",
    "exam": "GD Con - 24 Jan 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 69,
    "question": "The average weight of 100 employees in a company is 62 kg and that of the remaining 25 employees is 52 kg. Find the average weight of all the employees in the company.",
    "options": [
      "55 kg",
      "60 kg",
      "57 kg",
      "58 kg"
    ],
    "correct": 1,
    "answer": "60 kg",
    "solution": "Total weight of 100 employees = 100 × 62 = 6200 kg\nTotal weight of 25 employees = 25 × 52 = 1300 kg\nCombined total = 7500 kg for 125 employees\nAverage = 7500/125 = 60 kg",
    "exam": "GD Con - 24 Jan 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 70,
    "question": "Find the average of the first 9 prime numbers.",
    "options": [
      "98/9",
      "10 2/9",
      "11 1/9",
      "11 2/9"
    ],
    "correct": 2,
    "answer": "11 1/9",
    "solution": "First 9 primes: 2, 3, 5, 7, 11, 13, 17, 19, 23\nSum = 100\nAverage = 100/9 = 11 1/9",
    "exam": "GD Con - 23 Jan 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 71,
    "question": "Find the average of all prime numbers up to 40. (Correct to 2 decimal places)",
    "options": [
      "18.42",
      "17.42",
      "16.42",
      "19.42"
    ],
    "correct": 2,
    "answer": "16.42",
    "solution": "Primes up to 40: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37 (12 primes)\nSum = 197\nAverage = 197/12 = 16.416… ≈ 16.42",
    "exam": "GD Con - 17 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 72,
    "question": "In a sports club, 86% of the members are men, and 14% of the members are women. If the average age of the men is 25 years and the average age of the women is 35 years, then what is the average age (in years) of all the members?",
    "options": [
      "26.8",
      "26.4",
      "26.6",
      "26.2"
    ],
    "correct": 1,
    "answer": "26.4",
    "solution": "Take 100x members: men = 86x, women = 14x\nTotal age of men = 86x × 25 = 2150x\nTotal age of women = 14x × 35 = 490x\nAverage age = (2150x + 490x)/100x = 2640/100 = 26.4",
    "exam": "GD Con - 17 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 73,
    "question": "The score of the eleven players on a cricket team is as follows: 12, 9, 52, 34, 30, 22, 0, 56, 16, 27, and 72. Find the average score for the team.",
    "options": [
      "35",
      "30",
      "27",
      "34"
    ],
    "correct": 1,
    "answer": "30",
    "solution": "Scores: 12, 9, 52, 34, 30, 22, 0, 56, 16, 27, 72 (11 scores)\nSum = 330\nAverage = 330/11 = 30",
    "exam": "GD Con - 1 Feb 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 74,
    "question": "A park had an average of 30 children playing on weekdays and an average of 60 children playing on weekends. Find the average number of children playing per day in the park for June beginning with a Saturday.",
    "options": [
      "45",
      "60",
      "40",
      "30"
    ],
    "correct": 2,
    "answer": "40",
    "solution": "A 30-day month starting on Saturday has 5 Saturdays and 5 Sundays = 10 weekend days\nChildren on weekend days = 10 × 60 = 600\nRemaining weekdays = 30 − 10 = 20, children = 20 × 30 = 600\nTotal for the month = 1200\nAverage per day = 1200/30 = 40",
    "exam": "GD Con - 24 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 75,
    "question": "The average income of 74 persons is Rs.5,200 and that of a manager is Rs.6,000 then, the average income of the whole group is (consider up to two decimals):",
    "options": [
      "Rs. 5,210.66",
      "Rs. 6,200.16",
      "Rs. 5,360.86",
      "Rs. 5,510.66"
    ],
    "correct": 0,
    "answer": "Rs. 5,210.66",
    "solution": "Total income of 74 persons = 74 × 5200 = 384800\nAdd the manager's 6000: total = 390800 for 75 persons\nAverage = 390800/75 = 5210.66 (approx.)",
    "exam": "GD Con - 24 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 76,
    "question": "If A is the average of the first 5 natural numbers and B is the average of the first 5 natural numbers which are perfect squares, then what is the average of A and B?",
    "options": [
      "8",
      "10",
      "7",
      "9"
    ],
    "correct": 2,
    "answer": "7",
    "solution": "A = average of 1, 2, 3, 4, 5 = 15/5 = 3\nB = average of their squares 1, 4, 9, 16, 25 = 55/5 = 11\nAverage of A and B = (3 + 11)/2 = 7",
    "exam": "GD Con - 6 Feb 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 77,
    "question": "What is the average of the cube of the first 4 natural numbers?",
    "options": [
      "25",
      "100",
      "75",
      "50"
    ],
    "correct": 0,
    "answer": "25",
    "solution": "Cubes of 1, 2, 3, 4 are 1, 8, 27, 64\nSum = 100\nAverage = 100/4 = 25",
    "exam": "GD Con - 1 Feb 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 78,
    "question": "Find the difference between the average of the cube of the first 5 natural numbers and the average of the square of the first 5 natural numbers.",
    "options": [
      "34",
      "36",
      "30",
      "32"
    ],
    "correct": 0,
    "answer": "34",
    "solution": "Average of cubes of first n naturals = n(n + 1)²/4; for n = 5: 5 × 36/4 = 45\nAverage of squares of first n naturals = (n + 1)(2n + 1)/6; for n = 5: 6 × 11/6 = 11\nDifference = 45 − 11 = 34",
    "exam": "GD Con - 6 Feb 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 79,
    "question": "On mixing two classes A and B of students with average marks of 50 and 80, respectively, the average marks obtained are 60. Find the respective ratios of the students in classes A and B.",
    "options": [
      "3 : 2",
      "2 : 3",
      "2 : 1",
      "1 : 2"
    ],
    "correct": 2,
    "answer": "2 : 1",
    "solution": "Class A average 50, class B average 80, combined average 60\nBy alligation, A : B = (80 − 60) : (60 − 50)\n= 20 : 10 = 2 : 1",
    "exam": "GD Con - 1 Feb 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 81,
    "question": "The average weight of 45 students in a school is 55 kg. If the weight of the teacher is included, the average weight rises by 300 grams. Find the weight of the teacher.",
    "options": [
      "67.8 kg",
      "68.8 kg",
      "70.8 kg",
      "69.8 kg"
    ],
    "correct": 1,
    "answer": "68.8 kg",
    "solution": "Total weight of 45 students = 45 × 55 = 2475 kg\nWith the teacher, average becomes 55 + 0.3 = 55.3 kg for 46 persons\nNew total = 46 × 55.3 = 2543.8 kg\nTeacher's weight = 2543.8 − 2475 = 68.8 kg",
    "exam": "GD Con - 25 Jan 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 82,
    "question": "X bought a dozen pencils for a total of Rs 60 and 20 pens for Rs 200. Find the total average cost of the stationery X bought.",
    "options": [
      "Rs 8.000",
      "Rs 8.125",
      "Rs 8.250",
      "Rs 8.375"
    ],
    "correct": 1,
    "answer": "Rs 8.125",
    "solution": "12 pencils cost 60 and 20 pens cost 200\nTotal cost = 60 + 200 = 260\nTotal items = 12 + 20 = 32\nAverage price per item = 260/32 = Rs 8.125",
    "exam": "GD Con - 24 Jan 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 83,
    "question": "The marks obtained by seven students are 70, 85, 95, 86, 74, 83 and 67. What are the average marks obtained by them?",
    "options": [
      "60",
      "80",
      "50",
      "70"
    ],
    "correct": 1,
    "answer": "80",
    "solution": "Marks: 70, 85, 95, 86, 74, 83, 67\nSum = 560\nAverage = 560/7 = 80",
    "exam": "GD Con - 24 Jan 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 84,
    "question": "The average mark in a class of 25 students in the geography exam is 64. If the marks of three students were misread as 44, 46, and 61 instead of the actual marks 54, 64, and 67 respectively, then find the correct average.",
    "options": [
      "64.55",
      "65.45",
      "64.54",
      "65.36"
    ],
    "correct": 3,
    "answer": "65.36",
    "solution": "Wrong total = 25 × 64 = 1600\nRemove the misread marks 44, 46, 61 (sum 151) and add the correct marks 54, 64, 67 (sum 185)\nCorrect total = 1600 − 151 + 185 = 1634\nCorrect average = 1634/25 = 65.36",
    "exam": "GD Con - 1 Feb 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 85,
    "question": "In a golf club, 90% of members are men and the remaining are women. The average height of men is 170 cm and the average height of women is 165 cm. Find the average height of the club members.",
    "options": [
      "170.5",
      "169.5",
      "167.5",
      "168.5"
    ],
    "correct": 1,
    "answer": "169.5",
    "solution": "Take 100 members: 90 men and 10 women\nTotal height of men = 90 × 170 = 15300\nTotal height of women = 10 × 165 = 1650\nAverage height = (15300 + 1650)/100 = 169.5",
    "exam": "GD Con - 1 Feb 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 86,
    "question": "The average of 8 numbers is 24. If one of the numbers is excluded, the average becomes 22. Find the excluded number.",
    "options": [
      "35",
      "38",
      "36",
      "37"
    ],
    "correct": 1,
    "answer": "38",
    "solution": "Sum of 8 numbers = 8 × 24 = 192\nAfter removing one, sum of 7 numbers = 7 × 22 = 154\nRemoved number = 192 − 154 = 38",
    "exam": "GD Con - 25 Jan 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 87,
    "question": "The average of 29 observations is 40. If the average of the first 15 observations is 38, and that of the last 15 observations is 45, then the 15th observation is:",
    "options": [
      "29.5",
      "30",
      "85",
      "0"
    ],
    "correct": 2,
    "answer": "85",
    "solution": "Sum of all 29 observations = 29 × 40 = 1160\nFirst 15 sum = 15 × 38 = 570; last 15 sum = 15 × 45 = 675\nThe 15th observation is counted in both groups\n15th observation = 570 + 675 − 1160 = 85",
    "exam": "GD Con - 25 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 88,
    "question": "The average weight of 20 people is 75 kg. The average weight of 10 people out of them is 70 kg. The average weight of 5 people out of the remaining people is 75 kgs. Find the average weight of 5 people remaining in the end.",
    "options": [
      "80 kgs",
      "85 kgs",
      "75 kgs",
      "90 kgs"
    ],
    "correct": 1,
    "answer": "85 kgs",
    "solution": "Total of 20 people = 20 × 75 = 1500 kg\nTotal of 10 people = 10 × 70 = 700 kg\nTotal of 5 people = 5 × 75 = 375 kg\nRemaining 5 people = 1500 − 1075 = 425 kg\nTheir average = 425/5 = 85 kg",
    "exam": "GD Con - 25 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 89,
    "question": "What is the average of first five prime numbers?",
    "options": [
      "5 4/5",
      "5 3/5",
      "5 1/5",
      "5 2/5"
    ],
    "correct": 1,
    "answer": "5 3/5",
    "solution": "First five primes: 2, 3, 5, 7, 11\nSum = 28\nAverage = 28/5 = 5 3/5",
    "exam": "GD Con - 25 Jan 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 90,
    "question": "Arun applied for a job as an English teacher in a school. In the test for the job, he scored 9 in speaking, 8 in listening, 6 in writing, and 7 in interview. For calculating the final score, weights of 4, 3, 3, and 4 marks were assigned to speaking, listening, writing, and interviewing respectively. What is the weighted average score of Arun? (Round off to two decimal places)",
    "options": [
      "6.95",
      "7.57",
      "7.45",
      "7.75"
    ],
    "correct": 1,
    "answer": "7.57",
    "solution": "Weighted total = 4 × 9 + 3 × 8 + 3 × 6 + 4 × 7 = 36 + 24 + 18 + 28 = 106\nSum of weights = 4 + 3 + 3 + 4 = 14\nWeighted average = 106/14 ≈ 7.57",
    "exam": "GD Con - 27 Jan 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 91,
    "question": "The average score of 11 cricket team players in a one-day match is 32. The runs scored by the ten players are 11, 51, 2, 96, 21, 33, 0, 32, 9 and 14. What is the score of the 11th player?",
    "options": [
      "91",
      "96",
      "83",
      "79"
    ],
    "correct": 2,
    "answer": "83",
    "solution": "Total of 11 players = 11 × 32 = 352\nRuns of the other 10 players: 11 + 51 + 2 + 96 + 21 + 33 + 0 + 32 + 9 + 14 = 269\n11th player's runs = 352 − 269 = 83",
    "exam": "GD Con - 27 Jan 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 92,
    "question": "The average temperature of a certain city on different days is as follows:\nMonday, Tuesday, Wednesday and Thursday = 42°\nTuesday, Wednesday, Thursday and Friday = 44°\nWhat is the temperature on Friday if the ratio of the temperature on Monday and Friday is 3 : 5?",
    "options": [
      "20°",
      "44°",
      "42°",
      "15°"
    ],
    "correct": 0,
    "answer": "20°",
    "solution": "Mon + Tue + Wed + Thu = 4 × 42 = 168\nTue + Wed + Thu + Fri = 4 × 44 = 176\nSubtracting: Fri − Mon = 8\nWith Mon : Fri = 3 : 5, take 3x and 5x, so 2x = 8, x = 4\nFriday = 5 × 4 = 20°",
    "exam": "GD Con - 27 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 93,
    "question": "There are 75 boys and 45 girls in the class. If the average weight of boys is 60 kg and the average weight of girls is 40 kg, then find the average weight of the whole class.",
    "options": [
      "50 kg",
      "52.5 kg",
      "50.5 kg",
      "60.5 kg"
    ],
    "correct": 1,
    "answer": "52.5 kg",
    "solution": "Total weight of 75 boys = 75 × 60 = 4500 kg\nTotal weight of 45 girls = 45 × 40 = 1800 kg\nClass average = 6300/120 = 52.5 kg",
    "exam": "GD Con - 30 Jan 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 94,
    "question": "The average sales of an electronics shop in the years 2001, 2002, 2003, and 2004 is Rs.1850, and that for the years 2002, 2003, 2004, and 2005 is Rs.2125. If the sales in 2005 were Rs.1200, then find the sales in 2001. (in Rs.)",
    "options": [
      "130",
      "110",
      "120",
      "100"
    ],
    "correct": 3,
    "answer": "100",
    "solution": "Sales 2001–2004 total = 4 × 1850 = 7400\nSales 2002–2005 total = 4 × 2125 = 8500\nSubtracting: 2005 − 2001 = 1100\n2001 sales = 1200 − 1100 = Rs 100",
    "exam": "GD Con - 27 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 95,
    "question": "The average of 11 numbers is 7.5. What should be the 12th number added to them to make the average 8.5?",
    "options": [
      "11.5",
      "17.5",
      "21.5",
      "19.5"
    ],
    "correct": 3,
    "answer": "19.5",
    "solution": "Sum of 11 numbers = 11 × 7.5 = 82.5\nSum of 12 numbers = 12 × 8.5 = 102\n12th number = 102 − 82.5 = 19.5",
    "exam": "GD Con - 27 Jan 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 96,
    "question": "The average of the first five prime numbers is:",
    "options": [
      "5.2",
      "5.6",
      "5.5",
      "5.4"
    ],
    "correct": 1,
    "answer": "5.6",
    "solution": "First five primes: 2, 3, 5, 7, 11\nSum = 28\nAverage = 28/5 = 5.6",
    "exam": "GD Con - 30 Jan 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 97,
    "question": "The average mark obtained in a subject by 60 students in a class is 82. The average marks of boys and girls in that subject are 75 and 85 respectively. The number of boys in the class is:",
    "options": [
      "18",
      "32",
      "26",
      "30"
    ],
    "correct": 0,
    "answer": "18",
    "solution": "Total marks of 60 students = 60 × 82 = 4920\nLet boys = x (average 75), girls = 60 − x (average 85)\n75x + 85(60 − x) = 4920\n5100 − 10x = 4920, so x = 18 boys",
    "exam": "GD Con - 30 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 98,
    "question": "The price of 2 tables is equal to the price of 5 chairs. If the price of a chair is Rs. 500 then, what is the average price of 6 tables and 9 chairs?",
    "options": [
      "Rs 750",
      "Rs 900",
      "Rs 850",
      "Rs 800"
    ],
    "correct": 3,
    "answer": "Rs 800",
    "solution": "Chair = 500, so 5 chairs = 2500 = 2 tables\nOne table = 1250\nCost of 6 tables + 9 chairs = 7500 + 4500 = 12000\nAverage over 15 items = 12000/15 = Rs 800",
    "exam": "GD Con - 31 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 99,
    "question": "If Ram bought 15 shirts of ₹520 each, 20 pants of ₹600 each and 15 kurtas at ₹650 each, then the average value of each article is:",
    "options": [
      "₹619",
      "₹519",
      "₹691",
      "₹591"
    ],
    "correct": 3,
    "answer": "₹591",
    "solution": "Shirts: 15 × 520 = 7800\nPants: 20 × 600 = 12000\nKurtas: 15 × 650 = 9750\nTotal = 29550 for 50 articles\nAverage = 29550/50 = ₹591",
    "exam": "GD Con - 31 Jan 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 100,
    "question": "The average of the following numbers is 25. Find the value of X.\n24, 30, 12, 18, 20, 10, 40, X",
    "options": [
      "47",
      "45",
      "48",
      "46"
    ],
    "correct": 3,
    "answer": "46",
    "solution": "Total of 8 numbers = 8 × 25 = 200\nKnown numbers 24 + 30 + 12 + 18 + 20 + 10 + 40 = 154\nX = 200 − 154 = 46",
    "exam": "GD Con - 31 Jan 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 101,
    "question": "A class teacher conducted a unit test in the class. If out of 30 students, 14 scored 80 and the rest 16 students scored 65, then what is the weighted average score?",
    "options": [
      "75",
      "72",
      "70",
      "76"
    ],
    "correct": 1,
    "answer": "72",
    "solution": "Total marks = 14 × 80 + 16 × 65 = 1120 + 1040 = 2160\nNumber of students = 30\nAverage = 2160/30 = 72",
    "exam": "GD Con - 31 Jan 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 102,
    "question": "The average age of a certain number of students in a college club is 20 years. Later, 27 new students, whose average age is 22 years, joined the club. 12 students, whose average age is 19 years, left the club. As a result of this change, the average age of all the students increases by 2 years. What is the present number of students in the club?",
    "options": [
      "15",
      "42",
      "33",
      "25"
    ],
    "correct": 2,
    "answer": "33",
    "solution": "Let initial number = x with average 20\n27 join (average 22) and 12 leave (average 19); new average 22\n20x + 27 × 22 − 12 × 19 = 22(x + 15)\n20x + 366 = 22x + 330, so x = 18\nPresent number = 18 + 27 − 12 = 33",
    "exam": "GD Con - 31 Jan 2023 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 103,
    "question": "The average marks obtained by Mahesh in five subjects is 62 and he obtains 71 marks in the sixth subject. What is the average of the marks secured by Mahesh in all six subjects?",
    "options": [
      "63.5",
      "65.5",
      "64.6",
      "62.4"
    ],
    "correct": 0,
    "answer": "63.5",
    "solution": "Total of 5 subjects = 5 × 62 = 310\nAdd the sixth subject: 310 + 71 = 381\nAverage of 6 subjects = 381/6 = 63.5",
    "exam": "GD Con - 2 Feb 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 104,
    "question": "In the first 10 overs of a cricket game, the run rate was only 7.2. What should be the average run rate in the remaining 40 overs to reach the target of 272 runs?",
    "options": [
      "7",
      "4",
      "6",
      "5"
    ],
    "correct": 3,
    "answer": "5",
    "solution": "Runs in first 10 overs = 10 × 7.2 = 72\nRuns still needed = 272 − 72 = 200\nRequired rate over 40 overs = 200/40 = 5 runs per over",
    "exam": "CGL - 11 April 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 105,
    "question": "The average of twelve numbers is 42. The average of the last five numbers is 40, and that of the first four numbers is 44. The sixth number is 6 less than the fifth number and 5 less than the seventh number. The average of the sixth and seventh numbers is:",
    "options": [
      "43.5",
      "45.5",
      "44.5",
      "41.5"
    ],
    "correct": 3,
    "answer": "41.5",
    "solution": "Sum of 12 numbers = 12 × 42 = 504\nFirst 4 sum = 4 × 44 = 176; last 5 sum = 5 × 40 = 200\n5th + 6th + 7th = 504 − 376 = 128\nLet 6th = a, 7th = a + 5, 5th = a + 6: 3a + 11 = 128, a = 39\n6th = 39, 7th = 44, average = 83/2 = 41.5",
    "exam": "CGL - 19 April 2022 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 106,
    "question": "What is the average of the first six prime numbers?",
    "options": [
      "9 1/3",
      "7",
      "6",
      "6 5/6"
    ],
    "correct": 3,
    "answer": "6 5/6",
    "solution": "First six primes: 2, 3, 5, 7, 11, 13\nSum = 41\nAverage = 41/6 = 6 5/6",
    "exam": "CGL - 20 April 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 107,
    "question": "The average of 46 numbers is 50.5. The average of the first 25 numbers is 45 and that of the last 18 numbers is 56. The 28th number is 67. If the 26th and 27th numbers are excluded, then what is the average of the remaining numbers?",
    "options": [
      "51.5",
      "50.4",
      "50",
      "51"
    ],
    "correct": 2,
    "answer": "50",
    "solution": "After excluding the 26th and 27th terms, 44 terms remain\nTheir sum = 25 × 45 + 18 × 56 + 67 = 1125 + 1008 + 67 = 2200\nAverage = 2200/44 = 50",
    "exam": "CGL - 13 April 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 108,
    "question": "The average of eleven consecutive positive integers is d. If the last two numbers are excluded, by how much will the average increase or decrease?",
    "options": [
      "will increase by 1",
      "will increase by 2",
      "will decrease by 1",
      "will decrease by 2"
    ],
    "correct": 2,
    "answer": "will decrease by 1",
    "solution": "Let the 11 consecutive integers be x, x+1, …, x+10 with average d\nAverage of the 11 = x + 5 = d, so x = d − 5\nAfter dropping the last two, the 9 numbers x … x+8 have average x + 4\nNew average = d − 5 + 4 = d − 1, a decrease of 1",
    "exam": "CGL - 20 April 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 109,
    "question": "The average weight of P and his three friends is 55kg. If P has 4 kg more weight than the average weight of his three friends, what is P's weight (in kg)?",
    "options": [
      "60",
      "54",
      "58",
      "62"
    ],
    "correct": 2,
    "answer": "58",
    "solution": "Total weight of P and 3 friends = 4 × 55 = 220 kg\nLet P = x; friends' average = (220 − x)/3\nx = (220 − x)/3 + 4, so 3x − 12 = 220 − x\n4x = 232, x = 58 kg",
    "exam": "CGL - 11 April 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 110,
    "question": "The average of 52, 71, 43, 22, a, and b is 55 and the average of 42, 45, 49, 51, 42, c, and d is 53. What is the average of a, b, c, and d?",
    "options": [
      "142",
      "54.7",
      "54",
      "71"
    ],
    "correct": 3,
    "answer": "71",
    "solution": "52 + 71 + 43 + 22 + a + b = 6 × 55 = 330, so a + b = 330 − 188 = 142\n42 + 45 + 49 + 51 + 42 + c + d = 7 × 53 = 371, so c + d = 371 − 229 = 142\nAverage of a, b, c, d = (142 + 142)/4 = 71",
    "exam": "CGL - 11 April 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 111,
    "question": "The average of five numbers is 30. If one number is excluded, the average becomes 31. What is the excluded number?",
    "options": [
      "26",
      "24",
      "31",
      "30"
    ],
    "correct": 0,
    "answer": "26",
    "solution": "Sum of 5 numbers = 5 × 30 = 150\nSum of remaining 4 = 4 × 31 = 124\nExcluded number = 150 − 124 = 26",
    "exam": "CGL - 13 April 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 112,
    "question": "The average of the three numbers is 15. The average of the second and third number is 12.5. What is the first number?",
    "options": [
      "18",
      "21",
      "24",
      "20"
    ],
    "correct": 3,
    "answer": "20",
    "solution": "Sum of three numbers = 3 × 15 = 45\nSecond + third = 2 × 12.5 = 25\nFirst number = 45 − 25 = 20",
    "exam": "CGL - 19 April 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 113,
    "question": "A invested 30% more than B. B invested 40% less than C, if C invested Rs. 8,000. The average of the total amount invested by all of them together (rounded off to the nearest rupee) is:",
    "options": [
      "6,417",
      "6,215",
      "6,143",
      "6,347"
    ],
    "correct": 3,
    "answer": "6,347",
    "solution": "B = 8000 less 40% = 8000 − 3200 = 4800\nA = 4800 more 30% = 4800 + 1440 = 6240\nC = 8000\nTotal = 6240 + 4800 + 8000 = 19040\nAverage = 19040/3 = 6346.67 ≈ Rs 6347",
    "exam": "CGL - 19 April 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 114,
    "question": "The average of a set of 18 consecutive integers is 22.5. What is the largest integer in the set?",
    "options": [
      "14",
      "13",
      "31",
      "17"
    ],
    "correct": 2,
    "answer": "31",
    "solution": "Let the 18 consecutive numbers be a, a+1, …, a+17\nTheir average = (first + last)/2 = (2a + 17)/2 = 22.5\n2a + 17 = 45, so a = 14\nLargest number = 14 + 17 = 31",
    "exam": "CGL - 18 April 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 115,
    "question": "The average of sixteen numbers is 48. The average of the first six of these numbers is 45 and that of the last seven numbers is 53. The seventh and the eighth numbers are, respectively, 3 and 7 greater than the ninth number. What is the average of the ninth and seventh numbers?",
    "options": [
      "41.5",
      "40.5",
      "42",
      "39"
    ],
    "correct": 1,
    "answer": "40.5",
    "solution": "Sum of 16 numbers = 16 × 48 = 768\nFirst 6 sum = 6 × 45 = 270; last 7 sum = 7 × 53 = 371\n7th + 8th + 9th = 768 − 641 = 127\nLet 9th = x, 7th = x + 3, 8th = x + 7: 3x + 10 = 127, x = 39\nAverage of 9th and 7th = (39 + 42)/2 = 40.5",
    "exam": "CGL - 13 April 2022 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 116,
    "question": "The average of eight consecutive odd numbers is 28. The sum of the smallest and the largest number is:",
    "options": [
      "45",
      "52",
      "48",
      "56"
    ],
    "correct": 3,
    "answer": "56",
    "solution": "Write the eight consecutive odd numbers as n − 7, n − 5, n − 3, n − 1, n + 1, n + 3, n + 5, n + 7.\nTheir sum is 8n, so the average is n.\nAverage = 28, so n = 28.\nLargest = 28 + 7 = 35, smallest = 28 − 7 = 21.\nSum of largest and smallest = 35 + 21 = 56.",
    "exam": "CGL - 18 April 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 117,
    "question": "Sonali applied for a job as a Science teacher in a school. In the job test, she scored 8 in Physics, 8 in Chemistry, 6 in Biology, and 6.5 in the interview. For calculating the final score, weightage of 2, 3, 3, and 4 were assigned to Physics, Chemistry, Biology, and interview, respectively. What is the weighted average score of Sonali?",
    "options": [
      "7",
      "8.4",
      "7.2",
      "21"
    ],
    "correct": 0,
    "answer": "7",
    "solution": "Weighted average = Σ(score × weight) ÷ Σ(weights).\nProducts: 8 × 2 = 16, 8 × 3 = 24, 6 × 3 = 18, 6.5 × 4 = 26.\nSum of products = 84; sum of weights = 2 + 3 + 3 + 4 = 12.\nWeighted average = 84 ÷ 12 = 7.",
    "exam": "CGL - 06 Dec 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 118,
    "question": "The average of the marks of 25 students in a class is 19. Later, the teacher realized that the marks of two students were taken as 18 and 19 respectively, instead of 14 and 15. Find the new actual average marks of the class.",
    "options": [
      "17.43",
      "16.56",
      "18.68",
      "17.65"
    ],
    "correct": 2,
    "answer": "18.68",
    "solution": "Wrong total = 25 × 19 = 475.\nRemove the wrongly entered marks 18 and 19: 475 − 37 = 438.\nAdd the correct marks 14 and 15: 438 + 29 = 467.\nCorrect average = 467 ÷ 25 = 18.68.",
    "exam": "CGL - 01 Dec 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 119,
    "question": "The batting average for 27 innings of a cricket player is 47 runs. His highest score in an innings exceeds his lowest score by 157 runs. If these two innings are excluded, the average score of the remaining 25 innings is 42 runs. Find his highest score in an innings.",
    "options": [
      "176",
      "188",
      "186",
      "174"
    ],
    "correct": 1,
    "answer": "188",
    "solution": "Total runs in 27 innings = 47 × 27 = 1269.\nTotal runs in the other 25 innings = 42 × 25 = 1050.\nRuns in the 2 excluded innings = 1269 − 1050 = 219.\nLet the lowest score be x; highest = x + 157, so 2x + 157 = 219.\nx = 31, so highest score = 31 + 157 = 188.",
    "exam": "CGL - 01 Dec 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 120,
    "question": "The average weight of 49 students in a class is 39 kg. Seven of them whose average weight is 40 kg left the class and other seven students whose average weight is 54 kg joined the class. What is the new average weight (in kg) of the class?",
    "options": [
      "41",
      "39",
      "42",
      "40"
    ],
    "correct": 0,
    "answer": "41",
    "solution": "Original total weight = 49 × 39 = 1911 kg.\nWeight of the 7 who left = 7 × 40 = 280 kg.\nWeight of the 7 who joined = 7 × 54 = 378 kg.\nNew total = 1911 − 280 + 378 = 2009 kg.\nNew average = 2009 ÷ 49 = 41 kg.",
    "exam": "CGL - 02 Dec 2022 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 121,
    "question": "The average weight of 5 men decreases by 3 kg when one of them weighing 150 kg is replaced by another person. Find the weight of the new person.",
    "options": [
      "125 kg",
      "100kg",
      "120kg",
      "135kg"
    ],
    "correct": 3,
    "answer": "135kg",
    "solution": "Let the average of the 5 men be x, so their total is 5x.\nReplacing a 150 kg man by a new man of weight N lowers the average by 3.\n5x − 150 + N = 5(x − 3) = 5x − 15.\nN = 150 − 15 = 135 kg.",
    "exam": "CGL - 05 Dec 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 122,
    "question": "The average of eight consecutive odd numbers is 48. Find the sum of the fifth and seventh numbers.",
    "options": [
      "102",
      "86",
      "89",
      "90"
    ],
    "correct": 0,
    "answer": "102",
    "solution": "Let the 8 consecutive odd numbers be 2n + 1, 2n + 3, …, 2n + 15.\nSum = 16n + 64 = 48 × 8 = 384, so 16n = 320 and n = 20.\nThe numbers are 41, 43, 45, 47, 49, 51, 53, 55.\nThe 5th number is 49 and the 7th is 53 (2n + 9 and 2n + 13).\nRequired sum = 49 + 53 = 102.",
    "exam": "CGL - 06 Dec 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 123,
    "question": "The average mark of 60 students in a class is 62. The average marks of boys and girls in that subject are 60 and 65, respectively. The number of boys in the class is:",
    "options": [
      "36",
      "25",
      "41",
      "31"
    ],
    "correct": 0,
    "answer": "36",
    "solution": "Let there be x boys (average 60) and y girls (average 65).\n62(x + y) = 60x + 65y gives 2x = 3y, so x : y = 3 : 2.\nTotal students = 60, so boys = 3/5 × 60 = 36.",
    "exam": "CGL - 03 Dec 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 124,
    "question": "The average of the first 43 natural numbers is:",
    "options": [
      "33",
      "44",
      "43",
      "22"
    ],
    "correct": 3,
    "answer": "22",
    "solution": "Sum of the first n natural numbers = n(n + 1)/2.\nSo their average = (n + 1)/2.\nFor n = 43: average = 44/2 = 22.",
    "exam": "CHSL - 31 May 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 125,
    "question": "In a company, there are only two types of employees, workers, and officers. 35% of the employees are officers and the average monthly salary of an officer is ₹39,000 more than the combined average monthly salary of an employee. What is the difference between the average monthly salaries of an officer and a worker?",
    "options": [
      "Rs 52,650",
      "Rs 50,700",
      "Rs 64,350",
      "Rs 60,000"
    ],
    "correct": 3,
    "answer": "Rs 60,000",
    "solution": "Take 100 employees: 65 workers and 35 officers.\nLet the average salary of an officer be x and of a worker be y.\nOverall average = (35x + 65y)/100, and x = overall average + 39000.\n100x = 35x + 65y + 3900000, so 65x − 65y = 3900000.\nx − y = 60000, so the difference is Rs 60,000.",
    "exam": "CHSL - 25 May 2022 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 126,
    "question": "A worker's average income for a week is ₹180. He earned ₹115, ₹212, ₹170, ₹165, ₹185, and ₹225 from Monday to Saturday. Find his Sunday income.",
    "options": [
      "Rs 191",
      "Rs 188",
      "Rs 195",
      "Rs 178"
    ],
    "correct": 1,
    "answer": "Rs 188",
    "solution": "Total income for the 7 days = 7 × 180 = 1260.\nMonday to Saturday total = 115 + 212 + 170 + 165 + 185 + 225 = 1072.\nSunday income = 1260 − 1072 = Rs 188.",
    "exam": "CHSL - 25 May 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 127,
    "question": "15 boys and a certain number of girls appeared for a test. The average score of the boys was 26, the average score of the girls was 36, and the combined average score was 30. How many girls appeared for the test?",
    "options": [
      "10",
      "8",
      "12",
      "9"
    ],
    "correct": 0,
    "answer": "10",
    "solution": "Let the number of girls be x.\nTotal marks: 15 × 26 + 36x = 30(15 + x).\n390 + 36x = 450 + 30x.\n6x = 60, so x = 10 girls.",
    "exam": "CHSL - 24 May 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 128,
    "question": "In an examination, the average mark of 60 girls is 15 and 40 boys is 30. The average marks of the group in which the boys and girls are taken together are:",
    "options": [
      "15",
      "21",
      "24",
      "60"
    ],
    "correct": 1,
    "answer": "21",
    "solution": "Total marks of 60 girls = 60 × 15 = 900.\nTotal marks of 40 boys = 40 × 30 = 1200.\nCombined total = 2100 for 100 students.\nCombined average = 2100 ÷ 100 = 21.",
    "exam": "CHSL - 26 May 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 129,
    "question": "A grocer has a sale of ₹8,435, ₹8,927, ₹8,855, ₹9,230 and ₹8,562 in 5 consecutive weeks. How much sale must he have in the 6th week so that he gets an average sale of ₹8,500?",
    "options": [
      "₹7009",
      "₹6997",
      "₹6991",
      "₹7011"
    ],
    "correct": 2,
    "answer": "₹6991",
    "solution": "Required total for 6 weeks = 8500 × 6 = 51000.\nSum of the first five weeks = 8435 + 8927 + 8855 + 9230 + 8562 = 44009.\nSixth-week sale = 51000 − 44009 = Rs 6991.",
    "exam": "CHSL - 26 May 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 130,
    "question": "The Group Leader of a group of 6 students reported that their average weight is 46 kg. When the members of the group were asked about their individual weights, 5 of them answered: 50 kg, 52 kg, 40 kg, 44 kg, 48 kg. The 6th member said, \"I can't recall my weight\". What is his weight?",
    "options": [
      "43 kg",
      "44 kg",
      "45 kg",
      "42 kg"
    ],
    "correct": 3,
    "answer": "42 kg",
    "solution": "Total weight of 6 members = 46 × 6 = 276 kg.\nWeight of the other five = 50 + 52 + 40 + 44 + 48 = 234 kg.\nSixth member = 276 − 234 = 42 kg.",
    "exam": "CHSL - 25 May 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 131,
    "question": "In a class, there are 39 students and their average weight is 51 kg. If we include the weight of the teacher then, the average weight becomes 51.2 kg. What is the weight of the teacher?",
    "options": [
      "53 kg",
      "59 kg",
      "57 kg",
      "51kg"
    ],
    "correct": 1,
    "answer": "59 kg",
    "solution": "Total weight of 39 students = 39 × 51 = 1989 kg.\nTotal with the teacher = 40 × 51.2 = 2048 kg.\nTeacher's weight = 2048 − 1989 = 59 kg.",
    "exam": "CHSL - 24 May 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 132,
    "question": "In a test, the average score of 50 students is 66. Out of the total students, 40% are girls and the rest are boys. The average score of the boys is 20% less than that of the girls. What is the average score of the girls?",
    "options": [
      "70",
      "80",
      "75",
      "65"
    ],
    "correct": 2,
    "answer": "75",
    "solution": "Girls = 40% of 50 = 20, boys = 30.\nLet the girls' average be 5x and the boys' average be 4x.\n20 × 5x + 30 × 4x = 50 × 66, so 220x = 3300.\nx = 15, so the girls' average = 5 × 15 = 75.",
    "exam": "CHSL - 24 May 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 133,
    "question": "Find the average of the following data: 1, 2, 3, 5, 17, 21 and 28.",
    "options": [
      "13",
      "11",
      "9",
      "12"
    ],
    "correct": 1,
    "answer": "11",
    "solution": "Sum of the numbers = 1 + 2 + 3 + 5 + 17 + 21 + 28 = 77.\nThere are 7 numbers.\nAverage = 77 ÷ 7 = 11.",
    "exam": "CHSL - 24 May 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 134,
    "question": "If the average of n quantities is P and the average of m quantities is Q, then the average of (m + n) quantities is:",
    "options": [
      "(nP + mQ)/(m − n)",
      "(mP + nQ)/(m + n)",
      "(nP + mQ)/(P + Q)",
      "(nP + mQ)/(m + n)"
    ],
    "correct": 3,
    "answer": "(nP + mQ)/(m + n)",
    "solution": "n quantities with average P have total nP.\nm quantities with average Q have total mQ.\nCombined total = nP + mQ over m + n quantities.\nAverage = (nP + mQ)/(m + n).",
    "exam": "CHSL - 25 May 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 135,
    "question": "The average weight of 15 athletes and three trainers is 60 kg. When four more athletes with an average weight of 63 kg are included in the group, what is the average weight (in kg, rounded off to the nearest integer) of the group?",
    "options": [
      "61",
      "62",
      "59",
      "60"
    ],
    "correct": 0,
    "answer": "61",
    "solution": "Total weight of 15 athletes and 3 trainers = 18 × 60 = 1080 kg.\nWeight of the 4 new athletes = 4 × 63 = 252 kg.\nNew total = 1080 + 252 = 1332 kg for 22 people.\nAverage = 1332 ÷ 22 ≈ 60.55 ≈ 61 kg.",
    "exam": "CHSL - 26 May 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 136,
    "question": "The average marks scored by a student in 4 subjects is 75. But when the marks of English are added to it, the overall average became 70. How much did he score in English?",
    "options": [
      "50",
      "60",
      "55",
      "65"
    ],
    "correct": 0,
    "answer": "50",
    "solution": "Total of 4 subjects = 4 × 75 = 300.\nTotal of 5 subjects including English = 5 × 70 = 350.\nEnglish marks = 350 − 300 = 50.",
    "exam": "CHSL - 26 May 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 137,
    "question": "If the average marks of three classes of 30, 50, and 70 students are 55, 70, and 70 respectively, then the average marks of all the students are:",
    "options": [
      "67",
      "66.50",
      "69",
      "68.75"
    ],
    "correct": 0,
    "answer": "67",
    "solution": "Totals: 30 × 55 = 1650, 50 × 70 = 3500, 70 × 70 = 4900.\nCombined total = 1650 + 3500 + 4900 = 10050.\nTotal students = 30 + 50 + 70 = 150.\nAverage = 10050 ÷ 150 = 67.",
    "exam": "CHSL - 26 May 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 138,
    "question": "Rohan scored 70 and 75 marks in the first two tests. How many marks should he score in the third test to get an average of 70 marks?",
    "options": [
      "68",
      "70",
      "72.5",
      "65"
    ],
    "correct": 3,
    "answer": "65",
    "solution": "Let the third test mark be x.\nRequired total for an average of 70 over 3 tests = 210.\n70 + 75 + x = 210, so x = 210 − 145 = 65.",
    "exam": "CHSL - 26 May 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 139,
    "question": "The mean of three numbers a/3, b, and c is the same as the mean of the numbers b/3, c/3, and x. The value of 3x is (where a, b, and c are positive numbers)",
    "options": [
      "b + c",
      "a + 2b + 2c",
      "a",
      "a + 3b + 3c"
    ],
    "correct": 1,
    "answer": "a + 2b + 2c",
    "solution": "Equate the two means: (a/3 + b + c)/3 = (b/3 + c/3 + x)/3.\nMultiply both sides by 9: a + 3b + 3c = b + c + 3x.\n3x = a + 2b + 2c.",
    "exam": "CHSL - 26 May 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 140,
    "question": "In a class, there are 29 boys and 21 girls. The average score of boys in Maths is 89, whereas the average score of girls in maths is 91. What is the average of the whole class in maths?",
    "options": [
      "91",
      "89",
      "91.84",
      "89.84"
    ],
    "correct": 3,
    "answer": "89.84",
    "solution": "Boys' total = 29 × 89 = 2581.\nGirls' total = 21 × 91 = 1911.\nCombined total = 4492 for 50 students.\nAverage = 4492 ÷ 50 = 89.84.",
    "exam": "CHSL - 24 May 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 141,
    "question": "The average weight of A, B and C is 65 kg. If the average weight of A and B is 62 kg and that of B and C is 66 kg, then the weight (in kg) of B is:",
    "options": [
      "64",
      "63",
      "62",
      "61"
    ],
    "correct": 3,
    "answer": "61",
    "solution": "A + B + C = 3 × 65 = 195.\nA + B = 2 × 62 = 124, so C = 195 − 124 = 71.\nB + C = 2 × 66 = 132.\nB = 132 − 71 = 61 kg.",
    "exam": "CHSL - 30 May 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 142,
    "question": "A is the average mark of a group of 10 students in a class and A + 8 is the average of a group of 15 students which includes the group of 10 students as given. The total marks obtained by the group of 10 students is X and the total marks obtained by the group of 15 students is Y. If X : Y = 3 : 5, then the value of A + X + Y is ______.",
    "options": [
      "1964",
      "1845",
      "2012",
      "1992"
    ],
    "correct": 3,
    "answer": "1992",
    "solution": "Total marks X = 10A (10 students, average A).\nTotal marks Y = 15(A + 8) (15 students, average A + 8).\nX : Y = 3 : 5 gives 5 × 10A = 3 × 15(A + 8), so 50A = 45A + 360.\nA = 72, X = 720, Y = 15 × 80 = 1200.\nA + X + Y = 72 + 720 + 1200 = 1992.",
    "exam": "CHSL - 30 May 2022 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 143,
    "question": "The average of the natural numbers divisible by 5 from the integers −10 to 35 is:",
    "options": [
      "−13.88",
      "17.5",
      "15",
      "20"
    ],
    "correct": 3,
    "answer": "20",
    "solution": "Natural numbers between −10 and 35 divisible by 5: 5, 10, 15, 20, 25, 30, 35.\nThere are 7 of them with sum 140.\nAverage = 140 ÷ 7 = 20.",
    "exam": "CHSL - 30 May 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 144,
    "question": "The average runs scored by Sunil in 17 innings is 37. What is his score in the 17th inning, thereby, increasing his average score by 9 runs?",
    "options": [
      "81",
      "108",
      "181",
      "167"
    ],
    "correct": 2,
    "answer": "181",
    "solution": "Let the 17th-innings score be x.\nAverage after 16 innings = 37 − 9 = 28.\n16 × 28 + x = 17 × 37, so 448 + x = 629.\nx = 181.",
    "exam": "CHSL - 30 May 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 145,
    "question": "In a company, there are only two types of employees: workers and officers. The average monthly salary of an officer is ₹78,000 more than the combined average monthly salary of an employee, while the combined average monthly salary of an employee is ₹42,000 more than the average monthly salary of a worker. What percentage of all the employees are officers?",
    "options": [
      "28%",
      "35%",
      "30%",
      "32%"
    ],
    "correct": 1,
    "answer": "35%",
    "solution": "Let a worker's average salary be x; the overall average = x + 42000.\nAn officer's average = x + 42000 + 78000 = x + 120000.\nBy alligation, officers : workers = (overall − worker) : (officer − overall) = 42000 : 78000 = 7 : 13.\nOfficers = 7/20 × 100 = 35% of employees.",
    "exam": "CHSL - 30 May 2022 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 146,
    "question": "The average of 16 numbers is 23. The average of the first 7 numbers is 21 and that of the last 8 numbers is 24. Find the 8th number.",
    "options": [
      "28",
      "27",
      "29",
      "26"
    ],
    "correct": 2,
    "answer": "29",
    "solution": "Total of 16 numbers = 16 × 23 = 368.\nFirst 7 numbers total = 7 × 21 = 147.\nLast 8 numbers total = 8 × 24 = 192.\n8th number = 368 − (147 + 192) = 368 − 339 = 29.",
    "exam": "CHSL - 3 June 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 147,
    "question": "The average of six integers is 48. The average of the first five integers is 70% of the sixth integer. The sixth integer is:",
    "options": [
      "64",
      "62",
      "68",
      "58"
    ],
    "correct": 0,
    "answer": "64",
    "solution": "Total of 6 integers = 6 × 48 = 288; let the 6th be x.\nAverage of the other five = (288 − x)/5.\nThis equals 70% of x: (288 − x)/5 = 7x/10.\n2(288 − x) = 7x, so 9x = 576.\nx = 64.",
    "exam": "CHSL - 2 June 2022 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 148,
    "question": "Raman has a certain average after 9 innings. In the 10th inning, he scores 100 runs, thereby increasing his average by 8 runs. His new average is ______.",
    "options": [
      "24",
      "28",
      "20",
      "22"
    ],
    "correct": 1,
    "answer": "28",
    "solution": "Let the average over 9 innings be x.\nAfter scoring 100 in the 10th innings: (9x + 100)/10 = x + 8.\n9x + 100 = 10x + 80, so x = 20.\nNew average = 20 + 8 = 28.",
    "exam": "CHSL - 3 June 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 149,
    "question": "The average of 25 numbers is 18. The average of the first 12 of these numbers is 14 and that of the last 12 of these numbers is 17. The 13th number is:",
    "options": [
      "80",
      "78",
      "74",
      "82"
    ],
    "correct": 1,
    "answer": "78",
    "solution": "Total of 25 numbers = 25 × 18 = 450.\nFirst 12 total = 12 × 14 = 168; last 12 total = 12 × 17 = 204.\n13th number = 450 − 168 − 204 = 78.",
    "exam": "CHSL - 3 June 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 150,
    "question": "In a class there are 26 boys and 24 girls. The Math teacher administered a test and found that the average score of the whole class is 85. If the average score of the boys was 82, find the average score of the girls.",
    "options": [
      "82",
      "88.25",
      "85",
      "87.5"
    ],
    "correct": 1,
    "answer": "88.25",
    "solution": "Class total = 85 × 50 = 4250.\nBoys' total = 82 × 26 = 2132.\nGirls' total = 4250 − 2132 = 2118.\nGirls' average = 2118 ÷ 24 = 88.25.",
    "exam": "CHSL - 3 June 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 151,
    "question": "The average of a set of 15 numbers is 41. Five numbers 21, 24, 39, 47, and 97 are removed from the above set. What will the average of the remaining 10 numbers?",
    "options": [
      "39.2",
      "37.6",
      "38.7",
      "36.4"
    ],
    "correct": 2,
    "answer": "38.7",
    "solution": "Total of 15 observations = 15 × 41 = 615.\nSum of the removed numbers = 21 + 24 + 39 + 47 + 97 = 228.\nRemaining total = 615 − 228 = 387 for 10 numbers.\nAverage = 387 ÷ 10 = 38.7.",
    "exam": "MTS - 15 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 152,
    "question": "What will be the average of all the prime numbers between 9 and 22?",
    "options": [
      "14",
      "15",
      "10",
      "12"
    ],
    "correct": 1,
    "answer": "15",
    "solution": "Prime numbers between 9 and 22: 11, 13, 17, 19.\nTheir sum = 60.\nAverage = 60 ÷ 4 = 15.",
    "exam": "MTS - 15 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 153,
    "question": "What is the average of the first 10 prime numbers?",
    "options": [
      "10.9",
      "12.9",
      "11.9",
      "13.9"
    ],
    "correct": 1,
    "answer": "12.9",
    "solution": "First 10 primes: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29.\nTheir sum = 129.\nAverage = 129 ÷ 10 = 12.9.",
    "exam": "MTS - 15 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 154,
    "question": "Find the average of 12, 5, 15, 5 and 45.",
    "options": [
      "12.4",
      "22.4",
      "25.4",
      "16.4"
    ],
    "correct": 3,
    "answer": "16.4",
    "solution": "Sum of the values = 12 + 5 + 15 + 5 + 45 = 82.\nThere are 5 values.\nAverage = 82 ÷ 5 = 16.4.",
    "exam": "MTS - 15 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 155,
    "question": "In the first 20 overs of a cricket game, the run rate was only 2.4 per over. What should the run rate in the remaining 30 overs be to reach a target of 308 runs? [Give your answer correct to one decimal place.]",
    "options": [
      "5.8",
      "7.2",
      "6.4",
      "8.7"
    ],
    "correct": 3,
    "answer": "8.7",
    "solution": "Runs in the first 20 overs = 20 × 2.4 = 48.\nRuns still needed for the target of 308 = 308 − 48 = 260.\nRequired rate over the remaining 30 overs = 260 ÷ 30 ≈ 8.67.\nSo about 8.7 runs per over.",
    "exam": "MTS - 15 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 156,
    "question": "The average of nine numbers is 20. If two of these numbers are removed, then the average becomes 18. What is the sum of the two numbers that are removed?",
    "options": [
      "56",
      "58",
      "54",
      "52"
    ],
    "correct": 2,
    "answer": "54",
    "solution": "Total of 9 numbers = 9 × 20 = 180.\nTotal of 7 of them = 7 × 18 = 126.\nSum of the remaining two = 180 − 126 = 54.",
    "exam": "MTS - 15 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 157,
    "question": "Find the average of the first fifteen multiples of 11.",
    "options": [
      "55",
      "35.5",
      "88",
      "77"
    ],
    "correct": 2,
    "answer": "88",
    "solution": "The terms are the first 15 multiples of 11, an arithmetic progression.\nFor an odd number of AP terms, the average is the middle term.\nThe middle (8th) term is 8 × 11 = 88.",
    "exam": "MTS - 18 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 158,
    "question": "The average of 10 consecutive integers is (11/2). What is the average of the 'smallest four' of these integers?",
    "options": [
      "2.5",
      "3.5",
      "3",
      "2"
    ],
    "correct": 0,
    "answer": "2.5",
    "solution": "For 10 consecutive integers, the average 11/2 = 5.5 is the mean of the 5th and 6th terms.\nSo the 5th and 6th are 5 and 6, and the integers are 1 to 10.\nSmallest four: 1, 2, 3, 4 with sum 10.\nAverage = 10 ÷ 4 = 2.5.",
    "exam": "MTS - 18 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 159,
    "question": "The average weight of six persons is 30 kg. If a new person joins this group, then the average weight becomes 28 kg. What is the weight of the new person?",
    "options": [
      "22 kg",
      "14 kg",
      "15 kg",
      "16 kg"
    ],
    "correct": 3,
    "answer": "16 kg",
    "solution": "Total weight of 6 persons = 6 × 30 = 180 kg.\nWith the new person, total = 7 × 28 = 196 kg.\nNew person's weight = 196 − 180 = 16 kg.",
    "exam": "MTS - 18 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 160,
    "question": "A number X is 60% of the average of 20, 28 and 36. What is the value of the number X?",
    "options": [
      "29.5",
      "16.8",
      "25.6",
      "15.5"
    ],
    "correct": 1,
    "answer": "16.8",
    "solution": "Average of 20, 28, 36 = 84 ÷ 3 = 28.\nX is 60% of this average.\nX = 0.6 × 28 = 16.8.",
    "exam": "MTS - 15 July 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 161,
    "question": "If the average of 20, 40, 50, Y, and Z is 45, then what is the average of Y and Z?",
    "options": [
      "58.5",
      "57.5",
      "56.5",
      "55"
    ],
    "correct": 1,
    "answer": "57.5",
    "solution": "Sum of the five values = 5 × 45 = 225.\n20 + 40 + 50 + Y + Z = 225, so Y + Z = 225 − 110 = 115.\nAverage of Y and Z = 115 ÷ 2 = 57.5.",
    "exam": "MTS - 15 July 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 162,
    "question": "The mean temperature from Monday to Thursday is 39.25°C. The mean temperature from Thursday to Sunday is 40.25°C. If the sum of the daily temperatures of all the days during the week, from Monday to Sunday, is 277.5°C, then what is the temperature for Thursday?",
    "options": [
      "40.5°C",
      "38.5°C",
      "29.5°C",
      "41.5°C"
    ],
    "correct": 0,
    "answer": "40.5°C",
    "solution": "Monday to Thursday total = 4 × 39.25 = 157°.\nThursday to Sunday total = 4 × 40.25 = 161°.\nAdding these counts Thursday twice: 157 + 161 = 318°.\nAll seven days total 277.5°, so Thursday = 318 − 277.5 = 40.5°C.",
    "exam": "MTS - 15 July 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 163,
    "question": "The average of 5 terms is 15. If the first 4 terms are 12, 17, 23 and 8, what will be the fifth term?",
    "options": [
      "30",
      "20",
      "22",
      "15"
    ],
    "correct": 3,
    "answer": "15",
    "solution": "Let the fifth term be x.\nTotal of 5 terms = 5 × 15 = 75.\n12 + 17 + 23 + 8 + x = 75, so 60 + x = 75.\nx = 15.",
    "exam": "MTS - 18 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 164,
    "question": "In a classroom consisting of boys and girls, the average marks obtained by the boys is 90. If the average of the whole class is 92, and the ratio of the number of boys to that of girls is 3 : 2, what is the average marks scored by the girls?",
    "options": [
      "97",
      "95",
      "94",
      "96"
    ],
    "correct": 1,
    "answer": "95",
    "solution": "Let boys = 3x and girls = 2x.\nTotal marks of boys = 90 × 3x = 270x.\nTotal marks of the class = 92 × 5x = 460x.\nTotal marks of girls = 460x − 270x = 190x.\nAverage of girls = 190x ÷ 2x = 95.",
    "exam": "MTS - 18 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 165,
    "question": "The average of X, Y and Z is 2X. If the average of Y and Z is 20, then what is the value of X?",
    "options": [
      "6",
      "8",
      "10",
      "5"
    ],
    "correct": 1,
    "answer": "8",
    "solution": "Average of X, Y, Z = 2X, so X + Y + Z = 6X, giving Y + Z = 5X.\nAverage of Y and Z = 20, so Y + Z = 40.\nHence 5X = 40.\nX = 8.",
    "exam": "MTS - 19 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 166,
    "question": "The average of X, Y and Z is 52. The average of X and Y is 48. The average of Y and Z is 60. What is the value of Y?",
    "options": [
      "56",
      "48",
      "60",
      "54"
    ],
    "correct": 2,
    "answer": "60",
    "solution": "X + Y + Z = 3 × 52 = 156.\nX + Y = 2 × 48 = 96, so Z = 156 − 96 = 60.\nY + Z = 2 × 60 = 120, so X = 156 − 120 = 36.\nX + Z = 36 + 60 = 96.\nY = 156 − 96 = 60.",
    "exam": "MTS - 19 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 167,
    "question": "If 24X + 24Y = 192, then what is the average of X and Y?",
    "options": [
      "2",
      "6",
      "4",
      "8"
    ],
    "correct": 2,
    "answer": "4",
    "solution": "24X + 24Y = 192.\nX + Y = 192 ÷ 24 = 8.\nAverage of X and Y = 8 ÷ 2 = 4.",
    "exam": "MTS - 19 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 168,
    "question": "What will be the average of all the even numbers between 11 and 27?",
    "options": [
      "19",
      "17.5",
      "20",
      "18"
    ],
    "correct": 0,
    "answer": "19",
    "solution": "Even numbers between 11 and 27: 12, 14, 16, 18, 20, 22, 24, 26 (8 numbers).\nTheir sum = 152.\nAverage = 152 ÷ 8 = 19.\n(Shortcut: evenly spaced list, average = (12 + 26)/2 = 19.)",
    "exam": "MTS - 19 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 169,
    "question": "The average of a set of fifteen numbers is 12. If 7 is added to each of the numbers in the given set, then what will be the new average?",
    "options": [
      "84",
      "105",
      "19",
      "22"
    ],
    "correct": 2,
    "answer": "19",
    "solution": "Adding the same number to every observation raises the average by that number.\nAdding 7 to each number raises the average by 7.\nNew average = old average + 7 = 19.",
    "exam": "MTS - 19 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 170,
    "question": "The average of 10 consecutive even numbers is 25. If the even number just preceding the smallest of the 10 given numbers is also included, then what will be the new average?",
    "options": [
      "11",
      "9",
      "23",
      "24"
    ],
    "correct": 3,
    "answer": "24",
    "solution": "Sum of the 10 consecutive even numbers = 25 × 10 = 250.\nLet them be x, x + 2, …, x + 18; sum = 10x + 90 = 250, so x = 16.\nThe even number just preceding 16 is 14.\nNew total = 250 + 14 = 264 for 11 numbers.\nNew average = 264 ÷ 11 = 24.",
    "exam": "MTS - 19 July 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 171,
    "question": "The average of 12 numbers is M and the average of 8 of these numbers is P. If the average of the remaining numbers is N then, which of the following options is correct?",
    "options": [
      "3M = 2P + N",
      "4M = 2P + 3N",
      "6M = 3P + 2N",
      "6M = 2P + 3N"
    ],
    "correct": 0,
    "answer": "3M = 2P + N",
    "solution": "Sum of 12 numbers = 12M.\nSum of 8 of them = 8P; sum of the remaining 4 = 4N.\n12M = 8P + 4N.\nDivide by 4: 3M = 2P + N.",
    "exam": "MTS - 20 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 172,
    "question": "The average of 8 consecutive integers are 27/2. What is the average of the largest four of these integers?",
    "options": [
      "16.5",
      "15",
      "14.5",
      "15.5"
    ],
    "correct": 3,
    "answer": "15.5",
    "solution": "Let the eight consecutive integers be x, x + 1, …, x + 7.\nTheir average = (8x + 28)/8 = x + 7/2.\nx + 7/2 = 27/2, so x = 10.\nIntegers: 10 to 17; the largest four are 14, 15, 16, 17.\nAverage = 62 ÷ 4 = 15.5.",
    "exam": "MTS - 20 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 173,
    "question": "What is the average of 12.5, 18.4, 15.5, 16.6, and 20.4?",
    "options": [
      "15.58",
      "17.50",
      "16.68",
      "18.48"
    ],
    "correct": 2,
    "answer": "16.68",
    "solution": "Sum = 12.5 + 18.4 + 15.5 + 16.6 + 20.4 = 83.4.\nNumber of values = 5.\nAverage = 83.4 ÷ 5 = 16.68.",
    "exam": "MTS - 21 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 174,
    "question": "What is the average of the first 14 positive even numbers?",
    "options": [
      "16",
      "14",
      "15",
      "14.5"
    ],
    "correct": 2,
    "answer": "15",
    "solution": "First 14 positive even numbers: 2, 4, …, 28.\nSum = 2 × (1 + 2 + … + 14) = 2 × 105 = 210.\nAverage = 210 ÷ 14 = 15 (i.e. n + 1 with n = 14).",
    "exam": "MTS - 21 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 175,
    "question": "The average of 12 numbers is 15, and the average of the first four numbers is 13. What is the average of the remaining numbers?",
    "options": [
      "16",
      "14",
      "12",
      "18"
    ],
    "correct": 0,
    "answer": "16",
    "solution": "Sum of 12 numbers = 15 × 12 = 180.\nSum of first four = 13 × 4 = 52.\nSum of remaining eight = 180 − 52 = 128.\nAverage = 128 ÷ 8 = 16.",
    "exam": "MTS - 21 July 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 176,
    "question": "The average mark of a student in 10 papers is 80. If the highest and the lowest scores are not considered, the average is 81. If his highest score is 92, find the lowest score.",
    "options": [
      "55",
      "60",
      "62",
      "cannot be determine"
    ],
    "correct": 1,
    "answer": "60",
    "solution": "Total of 10 papers = 80 × 10 = 800.\nTotal of the other 8 papers = 81 × 8 = 648.\nHighest + lowest = 800 − 648 = 152.\nLowest = 152 − 92 = 60.",
    "exam": "MTS - 21 July 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 177,
    "question": "The average of nine consecutive even numbers is 24. What is the average of the smallest three of these 9 given numbers?",
    "options": [
      "21",
      "20",
      "18",
      "19"
    ],
    "correct": 2,
    "answer": "18",
    "solution": "Let the nine numbers be y, y + 2, …, y + 16.\nSum = 9y + 72 = 24 × 9 = 216, so y + 8 = 24 and y = 16.\nSmallest three: 16, 18, 20.\nTheir average = (3y + 6)/3 = y + 2 = 18.",
    "exam": "MTS - 21 July 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 178,
    "question": "The average marks scored by F1 and F2 is 40 more than the average marks scored by F2 and F3. If the mark scored by F3 is 90, then how many marks are obtained by F1?",
    "options": [
      "130",
      "140",
      "160",
      "170"
    ],
    "correct": 3,
    "answer": "170",
    "solution": "(F1 + F2)/2 − (F2 + F3)/2 = 40.\nF2 cancels: (F1 − F3)/2 = 40, so F1 − F3 = 80.\nF3 = 90, so F1 = 80 + 90 = 170.",
    "exam": "MTS - 20 July 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 179,
    "question": "The average of a set of ten numbers is 40. If a number is removed from the set, then the average of the remaining numbers becomes 38. What was the number that was removed?",
    "options": [
      "42",
      "54",
      "60",
      "58"
    ],
    "correct": 3,
    "answer": "58",
    "solution": "Sum of 10 numbers = 40 × 10 = 400.\nSum of remaining 9 = 38 × 9 = 342.\nRemoved number = 400 − 342 = 58.",
    "exam": "MTS - 20 July 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 180,
    "question": "The average of 30 numbers is 36. If Z is subtracted from each of these 30 numbers, then the average becomes 28. What is the value of Z?",
    "options": [
      "2",
      "8",
      "6",
      "4"
    ],
    "correct": 1,
    "answer": "8",
    "solution": "Subtracting Z from every number lowers the average by Z.\n36 − Z = 28.\nZ = 8.\n(Check with totals: 30 × 36 − 30Z = 30 × 28.)",
    "exam": "MTS - 20 July 2022 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 181,
    "question": "The average weight of A, B, C and D is 33 kg. C is 12 kg lighter than A, while B is 6 kg heavier than C. D's weight is 10 kg less than that of C. What is the average weight of A and D?",
    "options": [
      "34 kg",
      "33 kg",
      "35 kg",
      "32 kg"
    ],
    "correct": 3,
    "answer": "32 kg",
    "solution": "A = C + 12, B = C + 6, D = C − 10.\nA + B + C + D = 33 × 4 = 132.\n4C + 8 = 132, so C = 31 kg.\nA = 43 kg, D = 21 kg.\nAverage of A and D = (43 + 21)/2 = 32 kg.",
    "exam": "MTS - 25 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 182,
    "question": "The average of a certain set of 'b' numbers is 'a', and the average of a certain set of 'a' numbers is 'b'. What is the average of all the numbers taken together?",
    "options": [
      "(2b/(a + b))",
      "(2ab/(a + b))",
      "((a + b)/2a)",
      "(2a/(a + b))"
    ],
    "correct": 1,
    "answer": "(2ab/(a + b))",
    "solution": "b numbers with average a have sum ab.\na numbers with average b have sum ab.\nTotal = 2ab, count = a + b.\nCombined average = 2ab/(a + b).",
    "exam": "MTS - 25 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 183,
    "question": "The runs scored by two batsmen over 7 matches are given below.\nBatsman 1: 42, 51, 09, 78, 63, 20, 12\nBatsman 2: 30, 22, 91, 76, 84, 11, 07\nWhich batsman's average was better?",
    "options": [
      "Batsman 1 - 39.3",
      "Batsman 1 - 45.9",
      "Batsman 1 - 43.2",
      "Batsman 2- 45.9"
    ],
    "correct": 3,
    "answer": "Batsman 2- 45.9",
    "solution": "Batsman 1 total = 42 + 51 + 9 + 78 + 63 + 20 + 12 = 275; average = 275/7 ≈ 39.29.\nBatsman 2 total = 30 + 22 + 91 + 76 + 84 + 11 + 7 = 321; average = 321/7 ≈ 45.86 ≈ 45.9.\nBatsman 2 has the better average, 45.9.",
    "exam": "NTPC - 29 March 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 184,
    "question": "What is the average of first 30 multiples of 9?",
    "options": [
      "142",
      "138.5",
      "139.5",
      "143.5"
    ],
    "correct": 2,
    "answer": "139.5",
    "solution": "First 30 multiples of 9: 9, 18, …, 270.\nAverage = 9 × (1 + 2 + … + 30)/30 = 9 × 31/2.\n= 139.5.",
    "exam": "NTPC - 16 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 185,
    "question": "Three numbers are given in which the second is triple the first and is also double the third. If the average of the three numbers is 66, find the second number.",
    "options": [
      "108",
      "154",
      "36",
      "72"
    ],
    "correct": 0,
    "answer": "108",
    "solution": "Let first = 2x; second = 3 × 2x = 6x; third = 6x/2 = 3x.\nSum = 11x = 66 × 3 = 198.\nx = 18.\nSecond number = 6 × 18 = 108.",
    "exam": "NTPC - 12 April 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 186,
    "question": "The arithmetic mean of the marks scored by students of a class is 58. 20% of them secured a mean score of 60. The mean score of another 30% of the students was 40. What is the mean score of the remaining students?",
    "options": [
      "65",
      "66",
      "68",
      "70"
    ],
    "correct": 2,
    "answer": "68",
    "solution": "Take 100 students; total = 58 × 100 = 5800.\n20 students score 60 × 20 = 1200.\n30 students score 40 × 30 = 1200.\nRemaining 50 students score 5800 − 2400 = 3400.\nMean = 3400 ÷ 50 = 68.",
    "exam": "NTPC - 9 April 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 187,
    "question": "If the average marks of three classes of 60, 65 and 70 students are 60, 65, 70 respectively, find the average marks of all the students. (Approximately)",
    "options": [
      "61.2564",
      "67.2564",
      "65.2564",
      "63.2564"
    ],
    "correct": 2,
    "answer": "65.2564",
    "solution": "Total marks = 60 × 60 + 65 × 65 + 70 × 70 = 3600 + 4225 + 4900 = 12725.\nTotal students = 60 + 65 + 70 = 195.\nAverage = 12725 ÷ 195 ≈ 65.2564.",
    "exam": "UP SI - 25 Nov 2021 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 188,
    "question": "The average weight of 32 students in a class is 53.25 kg, and that of the remaining 16 students is 49.5 kg. Find the average weight of all the students in the class. (In Kg)",
    "options": [
      "48",
      "52",
      "40",
      "44"
    ],
    "correct": 1,
    "answer": "52",
    "solution": "Weight of 32 students = 32 × 53.25 = 1704 kg.\nWeight of 16 students = 16 × 49.5 = 792 kg.\nAverage = (1704 + 792) ÷ 48 = 2496 ÷ 48 = 52 kg.",
    "exam": "UP SI - 2 Dec 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 189,
    "question": "A grocer has a sale of Rs.6635, Rs.7127, Rs.7055, Rs.7430, and Rs.6462 for 5 consecutive months. How many sales must he have in the sixth month to get an average sale of Rs.6700? (In Rs.)",
    "options": [
      "5291",
      "5191",
      "5391",
      "5491"
    ],
    "correct": 3,
    "answer": "5491",
    "solution": "Required total for 6 months = 6700 × 6 = 40200.\nSum of 5 months = 6635 + 7127 + 7055 + 7430 + 6462 = 34709.\nSixth month sale = 40200 − 34709 = 5491.",
    "exam": "UP SI - 16 Nov 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 190,
    "question": "The average weight of P, Q, and R is 51 kg. If the average weight of P and Q is 45 kg and that of Q and R is 46 kg, what is the weight of Q? (In kg)",
    "options": [
      "27",
      "28",
      "29",
      "30"
    ],
    "correct": 2,
    "answer": "29",
    "solution": "P + Q + R = 51 × 3 = 153.\nP + Q = 45 × 2 = 90; Q + R = 46 × 2 = 92.\nAdding: P + 2Q + R = 182.\nQ = 182 − 153 = 29 kg.",
    "exam": "UP SI - 13 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 191,
    "question": "The average weight of P, Q, and R is 53 kg. If the average weight of P and Q is 47 kg and that of Q and R is 48 kg, what is the weight of Q? (In kg)",
    "options": [
      "29",
      "25",
      "27",
      "31"
    ],
    "correct": 3,
    "answer": "31",
    "solution": "P + Q + R = 53 × 3 = 159.\nP + Q = 47 × 2 = 94; Q + R = 48 × 2 = 96.\nQ = (94 + 96) − 159 = 31 kg.",
    "exam": "UP SI - 13 Nov 2021 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 192,
    "question": "The average weight of a kabbadi team of 139 players is 89 kg. If the weight of the manager is included, then the average increases by 1 kg. Find the weight of the manager. (In kg)",
    "options": [
      "249",
      "219",
      "239",
      "229"
    ],
    "correct": 3,
    "answer": "229",
    "solution": "Weight of 139 players = 139 × 89 = 12371 kg.\nWith the manager, 140 people average 90: 140 × 90 = 12600 kg.\nManager = 12600 − 12371 = 229 kg.\n(Shortcut: 89 + 140 × 1 = 229.)",
    "exam": "UP SI - 17 Nov 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 193,
    "question": "The average height of 47 telecom towers which are arranged in ascending order is 272 m. If the average height of the first 23 telecom towers is 272 m and that of the last 23 telecom towers is 272 m, then what is the height of the 24th telecom tower? (In m)",
    "options": [
      "274",
      "276",
      "270",
      "272"
    ],
    "correct": 3,
    "answer": "272",
    "solution": "Total height of 47 towers = 47 × 272 = 12784 m.\nFirst 23 towers = 23 × 272 = 6256 m; last 23 towers = 6256 m.\n24th tower = 12784 − (6256 + 6256) = 272 m.",
    "exam": "UP SI - 29 Nov 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 194,
    "question": "The average weight of 263 fertilizer bags is 63 kg. If the weight of the box (in which the fertilizer bags are kept) be included, the calculated average weight per fertilizer bag increases by 0.8 kg. What is the weight of the box? (In kg)",
    "options": [
      "205.4",
      "210.4",
      "215.4",
      "220.4"
    ],
    "correct": 1,
    "answer": "210.4",
    "solution": "The average is still taken per bag, i.e. over 263 bags.\nIncluding the box raises the per-bag average by 0.8 kg.\nBox weight = 263 × 0.8 = 210.4 kg.\n(Same as 263 × 63.8 − 263 × 63 = 16779.4 − 16569.)",
    "exam": "UP SI - 21 Nov 2021 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 195,
    "question": "The average of 10 data points is 56.5. In this, the average of the first 3 data is 50 and the next 4 data is 60. If the 8th data point is 10 less than the 9th data point and also 6 less than the 10th data point, then find the eighth data point.",
    "options": [
      "55",
      "51",
      "57",
      "53"
    ],
    "correct": 3,
    "answer": "53",
    "solution": "Sum of 10 points = 56.5 × 10 = 565.\nFirst 3 = 3 × 50 = 150; next 4 = 4 × 60 = 240.\n8th + 9th + 10th = 565 − 390 = 175.\nLet 8th = a; then 9th = a + 10, 10th = a + 6, so 3a + 16 = 175.\n3a = 159, a = 53.",
    "exam": "UP SI - 20 Nov 2021 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 196,
    "question": "For three consecutive years, the costs of a product were Rs. 126 per litre, Rs. 252 per liter, and Rs. 315 per liter, respectively. If a common man spends an average of Rs. 13,860 on that product, then what is the average cost of that product per litre for the next three years? (In Rs. - upto two decimals)",
    "options": [
      "198.94",
      "188.94",
      "208.94",
      "178.94"
    ],
    "correct": 0,
    "answer": "198.94",
    "solution": "Read 'next three years' as the three years whose prices are given.\nLitres bought each year: 13860/126 = 110, 13860/252 = 55, 13860/315 = 44.\nTotal litres = 110 + 55 + 44 = 209.\nTotal spent = 13860 × 3 = 41580.\nAverage cost per litre = 41580 ÷ 209 ≈ Rs. 198.94.",
    "exam": "UP SI - 27 Nov 2021 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 197,
    "question": "For three consecutive years, the costs of a product were Rs.130 per liter, Rs.260 per liter, and Rs.325 per liter respectively. If a common man spends an average of Rs. 14300 on that product, then what is the average cost of that product per liter for three years? (In Rs.)",
    "options": [
      "203.26",
      "207.26",
      "205.26",
      "209.26"
    ],
    "correct": 2,
    "answer": "205.26",
    "solution": "Litres bought each year: 14300/130 = 110, 14300/260 = 55, 14300/325 = 44.\nTotal litres = 209.\nTotal spent = 14300 × 3 = 42900.\nAverage cost per litre = 42900 ÷ 209 ≈ Rs. 205.26.",
    "exam": "UP SI - 22 Nov 2021 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 198,
    "question": "If the average marks of three classes of 70, 75 and 80 students are 70, 75, 80 respectively, find the average marks of all the students. (Approximately)",
    "options": [
      "73.222",
      "71.222",
      "69.222",
      "75.222"
    ],
    "correct": 3,
    "answer": "75.222",
    "solution": "Total marks = 70 × 70 + 75 × 75 + 80 × 80 = 4900 + 5625 + 6400 = 16925.\nTotal students = 70 + 75 + 80 = 225.\nAverage = 16925 ÷ 225 ≈ 75.222.",
    "exam": "UP SI - 22 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 199,
    "question": "The average of 10 data is 55.5. In this, the average of the first 3 data is 48 and the next 4 data is 58. If the 8th data is 11 less than the 9th data and also 6 less than the 10th data, then find the eighth data.",
    "options": [
      "58",
      "52",
      "54",
      "56"
    ],
    "correct": 2,
    "answer": "54",
    "solution": "Sum of 10 data = 55.5 × 10 = 555.\nFirst 3 = 3 × 48 = 144; next 4 = 4 × 58 = 232.\n8th + 9th + 10th = 555 − 376 = 179.\nLet 8th = a; 9th = a + 11, 10th = a + 6, so 3a + 17 = 179.\n3a = 162, a = 54.",
    "exam": "UP SI - 23 Nov 2021 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 200,
    "question": "Four numbers A, B, C, and D are such that their overall average is 16. The average of A and B is 9.5. What is the average of C and D?",
    "options": [
      "21.5",
      "22.5",
      "25.5",
      "4.23"
    ],
    "correct": 1,
    "answer": "22.5",
    "solution": "A + B + C + D = 16 × 4 = 64.\nA + B = 9.5 × 2 = 19.\nC + D = 64 − 19 = 45.\nAverage of C and D = 45 ÷ 2 = 22.5.",
    "exam": "ALP - 17 Aug 2018 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 201,
    "question": "The average of the squares of the first 45 natural numbers is",
    "options": [
      "699.67",
      "697.67",
      "696.67",
      "698.67"
    ],
    "correct": 1,
    "answer": "697.67",
    "solution": "Sum of squares = n(n + 1)(2n + 1)/6 = 45 × 46 × 91 ÷ 6 = 31395\nAverage = 31395 ÷ 45 ≈ 697.67",
    "exam": "CGL - 10 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 202,
    "question": "A group of 30 students appeared in a test. The average score of 12 students is 62, and that of the rest is 62. What is the average score of the group?",
    "options": [
      "60",
      "63",
      "62",
      "61"
    ],
    "correct": 2,
    "answer": "62",
    "solution": "Both parts average 62\nSo the whole group averages 62",
    "exam": "CGL - 11 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 203,
    "question": "Find the average of the prime numbers lying between 50 and 76.",
    "options": [
      "64",
      "60",
      "66",
      "62"
    ],
    "correct": 0,
    "answer": "64",
    "solution": "Primes: 53, 59, 61, 67, 71, 73\nSum = 384\nAverage = 384 ÷ 6 = 64",
    "exam": "CGL - 11 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 204,
    "question": "A class of 30 students appeared in a test. The average score of 12 students is 62, and that of the rest is 74. What is the average score of the class?",
    "options": [
      "67.2",
      "68.2",
      "69.2",
      "70.2"
    ],
    "correct": 2,
    "answer": "69.2",
    "solution": "Total = 12 × 62 + 18 × 74 = 744 + 1332 = 2076\nAverage = 2076 ÷ 30 = 69.2",
    "exam": "CGL - 11 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 205,
    "question": "The average of 12 numbers is 48. The average of the first 5 numbers is 45 and the average of next 4 numbers is 52. If the 10th number is 10 less than the 11th number and is 5 more than the 12th number, then the average of the 11th and 12th numbers is:",
    "options": [
      "48.5",
      "47.5",
      "46.5",
      "50.5"
    ],
    "correct": 0,
    "answer": "48.5",
    "solution": "Total = 576; first 9 numbers = 225 + 208 = 433\nLast three sum = 143\nLet 12th = y: 10th = y + 5, 11th = y + 15\n3y + 20 = 143, so y = 41 and 11th = 56\nAverage of 11th and 12th = (56 + 41) ÷ 2 = 48.5",
    "exam": "CGL - 12 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 206,
    "question": "The average of the squares of the first 46 natural numbers is",
    "options": [
      "730.5",
      "727.5",
      "729.5",
      "728.5"
    ],
    "correct": 3,
    "answer": "728.5",
    "solution": "Sum of squares = n(n + 1)(2n + 1)/6\nAverage = (n + 1)(2n + 1)/6 = 47 × 93 ÷ 6\n= 4371 ÷ 6 = 728.5",
    "exam": "CGL - 12 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 207,
    "question": "A class of 30 students appeared in a test. The average score of 12 students is 62, and that of the rest is 72. What is the average score of the class?",
    "options": [
      "67",
      "68",
      "66",
      "69"
    ],
    "correct": 1,
    "answer": "68",
    "solution": "Total = 12 × 62 + 18 × 72 = 744 + 1296 = 2040\nAverage = 2040 ÷ 30 = 68",
    "exam": "CGL - 13 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 208,
    "question": "The average of the squares of the first 47 natural numbers is",
    "options": [
      "759",
      "761",
      "762",
      "760"
    ],
    "correct": 3,
    "answer": "760",
    "solution": "Sum of squares = n(n + 1)(2n + 1)/6\nAverage = (n + 1)(2n + 1)/6 = 48 × 95/6\n= 760",
    "exam": "CGL - 17 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 209,
    "question": "A group of 30 students appeared in a test. The average score of 12 students is 62, and that of the rest is 76. What is the average score of the group?",
    "options": [
      "71.4",
      "70.4",
      "69.4",
      "68.4"
    ],
    "correct": 1,
    "answer": "70.4",
    "solution": "Total = 12 × 62 + 18 × 76 = 744 + 1368 = 2112\nAverage = 2112 ÷ 30 = 70.4",
    "exam": "CGL - 17 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 210,
    "question": "The average weight of 10 students is increased by half a kg when one of the students weighing 51 kg is replaced by a new student. Find the weight of the new student.",
    "options": [
      "45 kg",
      "56 kg",
      "66 kg",
      "75 kg"
    ],
    "correct": 1,
    "answer": "56 kg",
    "solution": "Total rises by 10 × 0.5 = 5 kg\nNew student = 51 + 5 = 56 kg",
    "exam": "CGL - 18 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 211,
    "question": "Find the average of first 125 natural numbers.",
    "options": [
      "63.5",
      "62",
      "63",
      "62.5"
    ],
    "correct": 2,
    "answer": "63",
    "solution": "Average of 1 to n = (n + 1)/2\n= 126/2 = 63",
    "exam": "CGL - 18 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 212,
    "question": "A student studying in 6th class scored the following marks in 6 subjects. The maximum marks for each subject are 100.\nSubject | Marks\nHindi | 98\nEnglish | 97\nMathematics | 93\nSocial Science | 94\nComputer | 92\nScience | 93\n\nWhat are the average marks scored by the student?",
    "options": [
      "94.5",
      "95",
      "96",
      "92.5"
    ],
    "correct": 0,
    "answer": "94.5",
    "solution": "Total = 98 + 97 + 93 + 94 + 92 + 93 = 567\nAverage = 567 ÷ 6 = 94.5",
    "exam": "CGL - 19 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 213,
    "question": "The average score of a batsman in twenty matches is 15 and in twenty-five other matches is 24. Find the average score in all the forty-five matches.",
    "options": [
      "21",
      "20",
      "19.5",
      "22"
    ],
    "correct": 1,
    "answer": "20",
    "solution": "Total = 20 × 15 + 25 × 24 = 300 + 600 = 900\nAverage = 900 ÷ 45 = 20",
    "exam": "CGL - 19 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 214,
    "question": "A class of 30 students appeared in a test. The average score of 12 students is 62, and that of the rest is 68. What is the average score of the class?",
    "options": [
      "66.6",
      "63.6",
      "65.6",
      "64.6"
    ],
    "correct": 2,
    "answer": "65.6",
    "solution": "Total = 12 × 62 + 18 × 68 = 744 + 1224 = 1968\nAverage = 1968 ÷ 30 = 65.6",
    "exam": "CGL - 19 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 215,
    "question": "In a team of seven members, the average age of six of the members is 42 years while the age of the seventh member of the team is 36 years more than the average age of all the seven members taken together. Find the age (in years) of the seventh member of the team.",
    "options": [
      "84",
      "78",
      "80",
      "90"
    ],
    "correct": 0,
    "answer": "84",
    "solution": "Sum of six = 6 × 42 = 252; let seventh = x\nx = (252 + x)/7 + 36\n7x = 252 + x + 252 → 6x = 504\nx = 84",
    "exam": "CGL - 23 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 216,
    "question": "A class of 30 students appeared in a test. The average score of 12 students is 62, and that of the rest is 60. What is the average score of the class?",
    "options": [
      "60.8",
      "59.8",
      "58.8",
      "61.8"
    ],
    "correct": 0,
    "answer": "60.8",
    "solution": "Total = 12 × 62 + 18 × 60 = 744 + 1080 = 1824\nAverage = 1824 ÷ 30 = 60.8",
    "exam": "CGL - 23 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 217,
    "question": "A class of 30 students appeared in a test. The average score of 12 students is 62, and that of the rest is 78. What is the average score of the class?",
    "options": [
      "69.6",
      "71.6",
      "70.6",
      "72.6"
    ],
    "correct": 1,
    "answer": "71.6",
    "solution": "Total = 12 × 62 + 18 × 78 = 744 + 1404 = 2148\nAverage = 2148 ÷ 30 = 71.6",
    "exam": "CGL - 24 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 218,
    "question": "The average of the squares of the first 48 natural numbers is",
    "options": [
      "792.17",
      "793.17",
      "794.17",
      "791.17"
    ],
    "correct": 0,
    "answer": "792.17",
    "solution": "Sum = n(n + 1)(2n + 1)/6\nAverage = (n + 1)(2n + 1)/6 = 49 × 97 ÷ 6\n= 4753/6 ≈ 792.17",
    "exam": "CGL - 25 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 219,
    "question": "In the 8th class, consisting of 30 students, a Mathematics test was taken. 10 students had an average score of 90. The other students had an average score of 75. What is the average score of the whole class?",
    "options": [
      "78",
      "74",
      "80",
      "76"
    ],
    "correct": 2,
    "answer": "80",
    "solution": "Total = 10 × 90 + 20 × 75 = 900 + 1500 = 2400\nAverage = 2400 ÷ 30 = 80",
    "exam": "CGL - 25 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 220,
    "question": "A class of 30 students appeared in a test. The average score of 12 students is 60, and that of the rest is 80. What is the average score of the class?",
    "options": [
      "71",
      "72",
      "70",
      "73"
    ],
    "correct": 1,
    "answer": "72",
    "solution": "Total = 12 × 60 + 18 × 80 = 720 + 1440 = 2160\nAverage = 2160 ÷ 30 = 72",
    "exam": "CGL - 25 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 221,
    "question": "In a class of 150 students (boys and girls only), the girls are 60. The average weight of boys is 52 kg and that of girls is 48 kg. What is the average weight (in kg) of the whole class?",
    "options": [
      "48.8",
      "49.6",
      "51.2",
      "50.4"
    ],
    "correct": 3,
    "answer": "50.4",
    "solution": "Boys = 150 − 60 = 90\nTotal weight = 90 × 52 + 60 × 48 = 4680 + 2880 = 7560\nAverage = 7560 ÷ 150 = 50.4 kg",
    "exam": "CGL - 26 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 222,
    "question": "The average marks (out of 100) of boys and girls in an examination are 75 and 80, respectively. If the average marks of all the students in that examination are 78, find the ratio of the number of boys to the number of girls.",
    "options": [
      "1 : 3",
      "2 : 3",
      "1 : 2",
      "3 : 4"
    ],
    "correct": 1,
    "answer": "2 : 3",
    "solution": "By alligation:\nBoys : girls = (80 − 78) : (78 − 75)\n= 2 : 3",
    "exam": "CGL - 9 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 223,
    "question": "The average temperature of a city for the first sixteen days of January is 22°C, and the average temperature for the last sixteen days of the same month is 26°C. If the average temperature for the entire month is 24°C, what is the temperature on the sixteenth day?",
    "options": [
      "23°C",
      "24°C",
      "25°C",
      "22°C"
    ],
    "correct": 1,
    "answer": "24°C",
    "solution": "January has 31 days, so day 16 is counted in both groups\n16 × 22 + 16 × 26 = 352 + 416 = 768\nWhole month = 31 × 24 = 744\nDay 16 = 768 − 744 = 24°C",
    "exam": "CGL - 9 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 224,
    "question": "A stock portfolio consists of four stocks. Stock A represents 20% of the portfolio and has a return of 6%. Stock B represents 30% of the portfolio and has a return of 8%. Stock C represents 20% of the portfolio and has a return of 4%. Stock D represents the remaining 30% of the portfolio and has a negative return of 5%. What is the average return of the portfolio?",
    "options": [
      "2.6%",
      "3.4%",
      "2.9%",
      "3.2%"
    ],
    "correct": 2,
    "answer": "2.9%",
    "solution": "Weighted average = 0.2 × 6 + 0.3 × 8 + 0.2 × 4 + 0.3 × (−5)\n= 1.2 + 2.4 + 0.8 − 1.5\n= 2.9%",
    "exam": "CGL - 9 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 225,
    "question": "The average of first 91 even numbers is",
    "options": [
      "91",
      "90",
      "92",
      "93"
    ],
    "correct": 2,
    "answer": "92",
    "solution": "Average of first n even numbers = n + 1\n= 91 + 1 = 92",
    "exam": "CGL Tier II - 18 Jan 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 226,
    "question": "Using empirical formula, calculate the mode for the following data.\n17, 20, 21, 18, 25, 28, 24, 22, 16, 24, 25, 24",
    "options": [
      "25.8",
      "30.6",
      "25",
      "32"
    ],
    "correct": 2,
    "answer": "25",
    "solution": "Mean = 264 ÷ 12 = 22\nSorted: 16, 17, 18, 20, 21, 22, 24, 24, 24, 25, 25, 28 → median = (22 + 24) ÷ 2 = 23\nEmpirical mode = 3 × median − 2 × mean = 69 − 44 = 25",
    "exam": "CGL Tier II - 18 Jan 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 227,
    "question": "If the average age of three persons is 56 years and their ages are in the ratio 2 : 5 : 7, then find the age of the youngest person.",
    "options": [
      "24 years",
      "20 years",
      "22 years",
      "26 years"
    ],
    "correct": 0,
    "answer": "24 years",
    "solution": "Total age = 3 × 56 = 168 years\n2 + 5 + 7 = 14 parts, so 1 part = 12 years\nYoungest = 2 × 12 = 24 years",
    "exam": "CGL Tier II - 18 Jan 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 228,
    "question": "The average of first 92 even numbers is",
    "options": [
      "94",
      "92",
      "93",
      "91"
    ],
    "correct": 2,
    "answer": "93",
    "solution": "Average of first n even numbers = n + 1\n= 92 + 1 = 93",
    "exam": "CGL Tier II - 20 Jan 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 229,
    "question": "The age of some students is given in years as 12, 13, 16, 18, 14, 19, 13, 17, 15 and 11. The median age (in years) of the students is:",
    "options": [
      "14",
      "14.5",
      "13.5",
      "15"
    ],
    "correct": 1,
    "answer": "14.5",
    "solution": "Sorted: 11, 12, 13, 13, 14, 15, 16, 17, 18, 19\n10 values, so median = average of 5th and 6th = (14 + 15) ÷ 2 = 14.5",
    "exam": "CGL Tier II - 20 Jan 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 230,
    "question": "A public library has an average attendance of 410 on Sundays and 230 on other days. What will be the average daily attendance in a month of 30 days that begins with a Sunday?",
    "options": [
      "254",
      "230",
      "320",
      "260"
    ],
    "correct": 3,
    "answer": "260",
    "solution": "A 30-day month starting on Sunday has 5 Sundays and 25 other days.\nTotal = 5 × 410 + 25 × 230 = 2050 + 5750 = 7800\nAverage = 7800 ÷ 30 = 260",
    "exam": "CHSL - 10 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 231,
    "question": "If the average weight of 40 apples is 33 kg and the average weight of 32 apples is 60 kg, what is the average weight (in kg) of all the apples?",
    "options": [
      "45.2",
      "46.5",
      "45",
      "44"
    ],
    "correct": 2,
    "answer": "45",
    "solution": "Total = 40 × 33 + 32 × 60 = 1320 + 1920 = 3240\nAverage = 3240 ÷ 72 = 45 kg",
    "exam": "CHSL - 10 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 232,
    "question": "In two consecutive years, 75 and 50 employees of a company appeared in a departmental exam. Of them, 84% and 52% passed respectively. What is the average pass percentage?",
    "options": [
      "41 1/5%",
      "71%",
      "41%",
      "71 1/5%"
    ],
    "correct": 3,
    "answer": "71 1/5%",
    "solution": "Passed = 84% of 75 + 52% of 50 = 63 + 26 = 89\nAverage = 89/125 × 100\n= 71.2% = 71 1/5%",
    "exam": "CHSL - 11 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 233,
    "question": "In a class of 200 students, the average marks of 50 students are 40 and the average marks of the remaining 150 students are 60. Find the weighted average of the students.",
    "options": [
      "50",
      "150",
      "55",
      "200"
    ],
    "correct": 2,
    "answer": "55",
    "solution": "Total = 50 × 40 + 150 × 60 = 2000 + 9000 = 11000\nAverage = 11000 ÷ 200 = 55",
    "exam": "CHSL - 11 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 234,
    "question": "The average of 50 numbers is 23. If each number is multiplied by 13, what will be the new average?",
    "options": [
      "650",
      "299",
      "88",
      "219"
    ],
    "correct": 1,
    "answer": "299",
    "solution": "Multiplying every number by 13 multiplies the average by 13\nNew average = 23 × 13 = 299",
    "exam": "CHSL - 11 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 235,
    "question": "The average monthly expenditure of a family was ₹2,500 during the first 4 months, ₹2,750 during the next 5 months and ₹3,550 during the last 3 months of the year. If the total savings during the year were ₹5,500, what was the average monthly income of the family?",
    "options": [
      "₹4,375",
      "₹7,355",
      "₹3,325",
      "₹5,790"
    ],
    "correct": 2,
    "answer": "₹3,325",
    "solution": "Total expenditure = 4 × 2500 + 5 × 2750 + 3 × 3550 = 10,000 + 13,750 + 10,650 = 34,400\nTotal income = 34,400 + 5,500 = 39,900\nAverage monthly income = 39,900/12 = ₹3,325",
    "exam": "CHSL - 2 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 236,
    "question": "T's salary in the twelve months of a year is: ₹12,000, ₹12,000, ₹12,000, ₹15,000, ₹15,000, ₹15,000, ₹21,000, ₹21,000, ₹21,000, ₹30,000, ₹30,000, ₹30,000. What is T's average monthly salary in ₹?",
    "options": [
      "18000",
      "18500",
      "19500",
      "19000"
    ],
    "correct": 2,
    "answer": "19500",
    "solution": "Each value appears 3 times\nAverage = (12000 + 15000 + 21000 + 30000) ÷ 4 = 78000 ÷ 4 = 19500",
    "exam": "CHSL - 3 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 237,
    "question": "If the average of 50 numbers N1, N2, …, N50 is M, find the average of the numbers N1 − 100, N2 − 100, …, N50 − 100.",
    "options": [
      "100M",
      "M − 50",
      "M − 100",
      "50M"
    ],
    "correct": 2,
    "answer": "M − 100",
    "solution": "Subtracting the same number from every value lowers the average by that number\nNew average = M − 100",
    "exam": "CHSL - 3 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 238,
    "question": "A class of 25 students took an English test. The average score of 15 students was 80. The average score of the other students was 60. What is the average score of the whole class?",
    "options": [
      "72",
      "80",
      "76",
      "74"
    ],
    "correct": 0,
    "answer": "72",
    "solution": "Total = 15 × 80 + 10 × 60 = 1200 + 600 = 1800\nAverage = 1800 ÷ 25 = 72",
    "exam": "CHSL - 3 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 239,
    "question": "Data — Ages of children observed:\nAge (years) | Number of children\n6 | 8\n7 | 3\n8 | 7\n9 | 2\n10 | 20\n\nWhat is the mean age of the children?",
    "options": [
      "8.575 years",
      "5.575 years",
      "6.575 years",
      "7.575 years"
    ],
    "correct": 0,
    "answer": "8.575 years",
    "solution": "Total children = 40\nSum of ages = 48 + 21 + 56 + 18 + 200 = 343\nMean = 343 ÷ 40 = 8.575 years",
    "exam": "CHSL - 4 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 240,
    "question": "Find the average of the natural numbers from 1 to 69 (both inclusive).",
    "options": [
      "37",
      "35",
      "33",
      "31"
    ],
    "correct": 1,
    "answer": "35",
    "solution": "Average of 1 to n = (n + 1)/2\n(69 + 1)/2 = 35",
    "exam": "CHSL - 4 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 241,
    "question": "In a college, out of a group of 72 students, the average weight of 40 boys is 33 kg and the average weight of the remaining students is 15 kg. What is the average weight of all the students in the group?",
    "options": [
      "25 kg",
      "18 kg",
      "22 kg",
      "24 kg"
    ],
    "correct": 0,
    "answer": "25 kg",
    "solution": "Total = 40 × 33 + 32 × 15 = 1320 + 480 = 1800\nAverage = 1800 ÷ 72 = 25 kg",
    "exam": "CHSL - 4 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 242,
    "question": "A person bought 4 books at ₹50 per book, 5 books at ₹60 per book and 6 books at ₹70 per book. What is the average price of a book bought by the person (rounded off to two decimal places)?",
    "options": [
      "₹50.33",
      "₹61.33",
      "₹60.33",
      "₹36.33"
    ],
    "correct": 1,
    "answer": "₹61.33",
    "solution": "Total cost = 200 + 300 + 420 = ₹920\nTotal books = 15\nAverage = 920/15 = ₹61.33",
    "exam": "CHSL - 4 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 243,
    "question": "Abhishek's marks in Maths were wrongly entered as 93 instead of 63. Due to this, the average marks of the class in Maths increased by 0.5. How many students were there in the class?",
    "options": [
      "45",
      "55",
      "60",
      "50"
    ],
    "correct": 2,
    "answer": "60",
    "solution": "Extra marks added = 93 − 63 = 30\nNumber of students = 30 ÷ 0.5 = 60",
    "exam": "CHSL - 5 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 244,
    "question": "The average age of 24 employees and their supervisor is 41 years. If the supervisor's age is removed, the average decreases by 0.75 years. What is the age of the supervisor?",
    "options": [
      "41 years 9 months",
      "40 years 9 months",
      "59 years",
      "49 years"
    ],
    "correct": 2,
    "answer": "59 years",
    "solution": "Total of 25 people = 25 × 41 = 1025\nTotal of 24 employees = 24 × 40.25 = 966\nSupervisor = 1025 − 966 = 59 years",
    "exam": "CHSL - 5 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 245,
    "question": "The weights of five friends are 67 kg, 85 kg, 70 kg, 90 kg and 103 kg. Find the average of their weights (in kg).",
    "options": [
      "83",
      "90",
      "80",
      "87"
    ],
    "correct": 0,
    "answer": "83",
    "solution": "Total = 67 + 85 + 70 + 90 + 103 = 415\nAverage = 415 ÷ 5 = 83 kg",
    "exam": "CHSL - 8 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 246,
    "question": "The average of the first 10 natural numbers is ______.",
    "options": [
      "5.5",
      "6",
      "5",
      "6.5"
    ],
    "correct": 0,
    "answer": "5.5",
    "solution": "Sum = 10 × 11 ÷ 2 = 55\nAverage = 55 ÷ 10 = 5.5",
    "exam": "CHSL - 8 Jul 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 247,
    "question": "The average weight of 35 students in a class is 40 kg. Five students of this class, whose average weight is 42 kg, leave the class. Find the average weight of the remaining 30 students.",
    "options": [
      "49 2/3 kg",
      "29 2/3 kg",
      "39 2/3 kg",
      "19 2/3 kg"
    ],
    "correct": 2,
    "answer": "39 2/3 kg",
    "solution": "Total = 35 × 40 = 1400; leaving = 5 × 42 = 210\nRemaining = 1190\nAverage = 1190 ÷ 30 = 39 2/3 kg",
    "exam": "CHSL - 8 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 248,
    "question": "In an organisation, the average salary of a group of 12 employees is ₹3,950 per month and the average salary of another group of employees is ₹1,850 per month. If the average salary of all the employees is ₹2,150, find the total number of employees.",
    "options": [
      "100",
      "84",
      "72",
      "88"
    ],
    "correct": 1,
    "answer": "84",
    "solution": "Let the second group have n employees.\n12 × 3950 + 1850n = 2150(12 + n)\n47400 − 25800 = 300n → n = 72\nTotal = 12 + 72 = 84",
    "exam": "CHSL - 9 Jul 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 249,
    "question": "The average marks obtained by the students of a class is 75. If the average marks of the girls in the class is 90 and that of the boys is 70, what is the percentage of boys in the class?",
    "options": [
      "60%",
      "65%",
      "75%",
      "70%"
    ],
    "correct": 2,
    "answer": "75%",
    "solution": "Alligation: girls : boys = (75 − 70) : (90 − 75) = 5 : 15 = 1 : 3\nBoys = 3/4 × 100 = 75%",
    "exam": "CHSL - 9 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 250,
    "question": "In a class with a certain number of students, if one student weighing 30 kg is added, the average weight of the class increases by 1 kg. If one more student weighing 30 kg is added, the average weight of the class becomes 1.5 kg more than the original average. What is the original average weight (in kg) of the class?",
    "options": [
      "26.5",
      "25.5",
      "27",
      "24"
    ],
    "correct": 2,
    "answer": "27",
    "solution": "Let n students, average A.\nFirst addition: 30 = A + (n + 1) → n = 29 − A\nSecond: 60 = 2A + 1.5(n + 2) → 60 = 2A + 1.5(31 − A)\n60 = 46.5 + 0.5A → A = 27 kg",
    "exam": "CHSL - 9 Jul 2024 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 251,
    "question": "The weights (in kg) of 7 cousins in a family are 54, 62, 65, 70, 60, 59, 55. Find the median weight.",
    "options": [
      "60 kg",
      "61.5 kg",
      "70 kg",
      "61 kg"
    ],
    "correct": 0,
    "answer": "60 kg",
    "solution": "Arrange in order: 54, 55, 59, 60, 62, 65, 70\nMedian = 4th value = 60 kg",
    "exam": "CHSL Tier II - 18 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 252,
    "question": "If 88 is replaced by 93 and 41 is replaced by 47 in the following observations, 46, 48, 63, 76, 88, 41, 35, 55, 90, 56, 92, then what would be the difference between the new median and the previous median?",
    "options": [
      "3",
      "1",
      "2",
      "0"
    ],
    "correct": 3,
    "answer": "0",
    "solution": "Old order: 35, 41, 46, 48, 55, 56, 63, 76, 88, 90, 92 → median (6th) = 56\nNew order: 35, 46, 47, 48, 55, 56, 63, 76, 90, 92, 93 → median = 56\nDifference = 0",
    "exam": "CHSL Tier II - 18 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 253,
    "question": "The average of five integers is 48. The average of the first four integers is 50% of the 5th integer. The 5th integer is:",
    "options": [
      "82",
      "78",
      "74",
      "80"
    ],
    "correct": 3,
    "answer": "80",
    "solution": "Total of five = 240. Let the 5th integer be x.\nSum of first four = 4 × x/2 = 2x\n2x + x = 240 → x = 80",
    "exam": "CHSL Tier II - 18 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 254,
    "question": "The average of 11 results is 60 and that of the first 10 is 59. The 11th result is?",
    "options": [
      "70",
      "60",
      "69",
      "59"
    ],
    "correct": 0,
    "answer": "70",
    "solution": "Sum of 11 = 660; sum of first 10 = 590\n11th result = 660 − 590 = 70",
    "exam": "CHSL Tier II - 18 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 255,
    "question": "The average of 11 results is 59 and that of the first 10 is 58. The 11th result is?",
    "options": [
      "59",
      "58",
      "68",
      "69"
    ],
    "correct": 3,
    "answer": "69",
    "solution": "Sum of 11 = 649; sum of first 10 = 580\n11th result = 649 − 580 = 69",
    "exam": "CHSL Tier II - 18 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 256,
    "question": "Data — Scores and frequencies:\nScore | Frequency\n15 | 2\n18 | 3\n21 | 4\n22 | 1\n19 | 5\n23 | 1\n24 | 2\n\nFind the mean from the table (rounded off to two decimal places).",
    "options": [
      "17.56",
      "20.82",
      "18.44",
      "19.78"
    ],
    "correct": 3,
    "answer": "19.78",
    "solution": "Σfx = 30 + 54 + 84 + 22 + 95 + 23 + 48 = 356\nΣf = 18\nMean = 356/18 ≈ 19.78",
    "exam": "CPO - 29 Jun 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 257,
    "question": "The average age of a group of 20 boys is 25 years. A boy aged 15 years leaves the group. A new boy joins the group and the average age of the group increases by 2 years. What is the age of the new boy?",
    "options": [
      "50 years",
      "57 years",
      "52 years",
      "55 years"
    ],
    "correct": 3,
    "answer": "55 years",
    "solution": "Total age rises by 20 × 2 = 40 years.\nNew boy = 15 + 40 = 55 years.",
    "exam": "GD Con - 24 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 258,
    "question": "In a group of 22 men, two men whose average age is 58 years are replaced by two new men. If the average age of the group decreases by 2 years, then what is the average age of the two new men?",
    "options": [
      "37 years",
      "32 years",
      "35 years",
      "36 years"
    ],
    "correct": 3,
    "answer": "36 years",
    "solution": "Total falls by 22 × 2 = 44 years.\nNew men total = 2 × 58 − 44 = 72\nAverage = 72 ÷ 2 = 36 years",
    "exam": "GD Con - 24 Feb 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 259,
    "question": "The average of 17 numbers is 47. If each of the numbers is multiplied by 6, then find the new average.",
    "options": [
      "265",
      "280",
      "270",
      "282"
    ],
    "correct": 3,
    "answer": "282",
    "solution": "Multiplying every number by 6 multiplies the average by 6.\n47 × 6 = 282",
    "exam": "GD Con - 24 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 260,
    "question": "There are 120 hens in a poultry. Due to the addition of 140 more hens, the expenses of the poultry increase by Rs. 4050 while the average expenditure per hen diminishes by Rs. 3. What was the original expenditure of the poultry?",
    "options": [
      "Rs. 4780",
      "Rs. 4540",
      "Rs. 4140",
      "Rs. 4350"
    ],
    "correct": 2,
    "answer": "Rs. 4140",
    "solution": "Let original average = x, total = 120x\n260(x − 3) = 120x + 4050 → 140x = 4830 → x = 34.5\nOriginal expenditure = 120 × 34.5 = Rs. 4140",
    "exam": "GD Con - 24 Feb 2024 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 261,
    "question": "In 25 consecutive natural numbers, the average of the last 13 numbers is 39. What is the average of all 25 numbers?",
    "options": [
      "37",
      "34",
      "33",
      "31"
    ],
    "correct": 2,
    "answer": "33",
    "solution": "Let the numbers be n to n + 24; the last 13 are n + 12 to n + 24.\nTheir average n + 18 = 39 → n = 21\nAverage of all = n + 12 = 33",
    "exam": "GD Con - 24 Feb 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 262,
    "question": "The average marks of 18 students was 190. But later it was found that the score of one student was wrongly entered as 46 instead of 64. What is the correct average of their score?",
    "options": [
      "192.27",
      "193.4",
      "191.25",
      "191"
    ],
    "correct": 3,
    "answer": "191",
    "solution": "Total rises by 64 − 46 = 18\nAverage rises by 18 ÷ 18 = 1\nCorrect average = 191",
    "exam": "GD Con - 24 Feb 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 263,
    "question": "The average salary of a company's eight employees is $6000 per year. If the average salary of the first 4 employees is $5500 and the average salary of the next 2 employees is $7000, what is the average salary of the remaining 2 employees to maintain the company's average salary?",
    "options": [
      "$5500",
      "$6000",
      "$4200",
      "$7300"
    ],
    "correct": 1,
    "answer": "$6000",
    "solution": "Total of all 8 = 8 × 6000 = 48000\nFirst 4 = 4 × 5500 = 22000; next 2 = 2 × 7000 = 14000\nRemaining 2 = 48000 − 36000 = 12000\nAverage = 12000 ÷ 2 = $6000",
    "exam": "GD Con - 24 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 264,
    "question": "The average of five consecutive odd numbers is 21. What is the largest number out of these five numbers?",
    "options": [
      "27",
      "31",
      "25",
      "29"
    ],
    "correct": 2,
    "answer": "25",
    "solution": "The middle number equals the average = 21\nNumbers: 17, 19, 21, 23, 25\nLargest = 25",
    "exam": "GD Con - 24 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 265,
    "question": "The average of 28 data points is 53. The average of the first 11 data points is 54 and the average of the last 18 data points is 52.5. What is the value of the 11th data point?",
    "options": [
      "55",
      "59",
      "57",
      "63"
    ],
    "correct": 0,
    "answer": "55",
    "solution": "Total of all 28 = 28 × 53 = 1484\nFirst 11 = 11 × 54 = 594; last 18 = 18 × 52.5 = 945\n11 + 18 = 29, so the 11th point is counted twice\n11th point = 594 + 945 − 1484 = 55",
    "exam": "GD Con - 26 Feb 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 266,
    "question": "The average of 25 numbers is 150. When one more number is added, the new average becomes 160. What is the newly added number?",
    "options": [
      "420",
      "410",
      "415",
      "400"
    ],
    "correct": 1,
    "answer": "410",
    "solution": "Old total = 25 × 150 = 3750\nNew total = 26 × 160 = 4160\nNew number = 4160 − 3750 = 410",
    "exam": "GD Con - 26 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 267,
    "question": "What is the average of all the multiples of 13 from 70 to 144?",
    "options": [
      "105",
      "111.5",
      "110.5",
      "109"
    ],
    "correct": 2,
    "answer": "110.5",
    "solution": "Multiples of 13 in range: 78, 91, 104, 117, 130, 143\nThey form an AP, so average = (first + last)/2\n= (78 + 143)/2 = 110.5",
    "exam": "GD Con - 26 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 268,
    "question": "Average of 50 observations was calculated as 23. Three observations 19, 33 and 66 were wrongly taken as 30, 38 and 69. What will be the correct average?",
    "options": [
      "19.92",
      "23.42",
      "22.62",
      "21.78"
    ],
    "correct": 2,
    "answer": "22.62",
    "solution": "Wrong total = 50 × 23 = 1150\nWrong values sum = 137, correct values sum = 118\nCorrect total = 1150 − 137 + 118 = 1131\nCorrect average = 1131 ÷ 50 = 22.62",
    "exam": "GD Con - 26 Feb 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 269,
    "question": "Weight of A1 is six times of A2 and A2's weight is 50 percent more than that of A3. If the average weight of all three is 299 kgs, then what is the weight of A1?",
    "options": [
      "897 kg",
      "1544 kg",
      "702 kg",
      "979 kg"
    ],
    "correct": 2,
    "answer": "702 kg",
    "solution": "Let A3 = x, then A2 = 1.5x and A1 = 9x\nTotal = 11.5x = 3 × 299 = 897 → x = 78\nA1 = 9 × 78 = 702 kg",
    "exam": "GD Con - 26 Feb 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 270,
    "question": "A new student having weight 47 kg join a class of 41 students and the average weight of the class reduces by 1.5 kg. What is the new average weight of the class?",
    "options": [
      "107.4 kg",
      "109 kg",
      "108.5 kg",
      "110 kg"
    ],
    "correct": 2,
    "answer": "108.5 kg",
    "solution": "Let old average = A\n41A + 47 = 42(A − 1.5) = 42A − 63\nA = 110 kg\nNew average = 110 − 1.5 = 108.5 kg",
    "exam": "GD Con - 26 Feb 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 271,
    "question": "Average age of a group of 27 boys is 21 years. If a boy leaves the group, then the average age becomes 21.7 years. What is the age of the boy who left the group?",
    "options": [
      "2.5 years",
      "2.8 years",
      "3.4 years",
      "2 years"
    ],
    "correct": 1,
    "answer": "2.8 years",
    "solution": "Total of 27 = 27 × 21 = 567\nTotal of 26 = 26 × 21.7 = 564.2\nAge of boy = 567 − 564.2 = 2.8 years",
    "exam": "GD Con - 26 Feb 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 272,
    "question": "There are 17 consecutive odd numbers. If the average of the first 11 numbers is X, what is the average of the last 6 numbers?",
    "options": [
      "X + 15",
      "X + 13",
      "X + 12",
      "X + 17"
    ],
    "correct": 3,
    "answer": "X + 17",
    "solution": "Let the numbers be a, a + 2, ..., a + 32\nFirst 11: a to a + 20, average a + 10 = X\nLast 6: a + 22 to a + 32, average a + 27\n= X + 17",
    "exam": "GD Con - 26 Feb 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 273,
    "question": "The average marks of 17 students was 180. But later it was found that the score of one student was wrongly entered as 72 instead of 27. What is the correct average of their score?",
    "options": [
      "183.36",
      "178.98",
      "177.35",
      "180.25"
    ],
    "correct": 2,
    "answer": "177.35",
    "solution": "Wrong total = 17 × 180 = 3060\nCorrect total = 3060 − 72 + 27 = 3015\nCorrect average = 3015 ÷ 17 ≈ 177.35",
    "exam": "GD Con - 27 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 274,
    "question": "The average of 5 consecutive numbers is 19. Find the largest of these numbers.",
    "options": [
      "23",
      "29",
      "21",
      "17"
    ],
    "correct": 2,
    "answer": "21",
    "solution": "Middle number = average = 19\nNumbers: 17, 18, 19, 20, 21\nLargest = 21",
    "exam": "GD Con - 27 Feb 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 275,
    "question": "Average of five numbers is 75. The average of first two numbers is 6 times of the average of last three numbers. What is the sum of first two numbers?",
    "options": [
      "260",
      "340",
      "315",
      "300"
    ],
    "correct": 3,
    "answer": "300",
    "solution": "Total = 5 × 75 = 375\nLet sum of first two = A, last three = B; A/2 = 6 × B/3, so A = 4B\nA + B = 375 gives 5B = 375, B = 75\nA = 4 × 75 = 300",
    "exam": "GD Con - 27 Feb 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 276,
    "question": "The average of 36 numbers is 50. If we subtract a number 'T' from each number, then the average becomes 27. What is the value of T?",
    "options": [
      "23",
      "27",
      "24",
      "22"
    ],
    "correct": 0,
    "answer": "23",
    "solution": "Subtracting T from every number lowers the average by T\nT = 50 − 27 = 23",
    "exam": "GD Con - 27 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 277,
    "question": "The average of A and B is 30. The average of B and C is 60. What is the difference between C and A?",
    "options": [
      "48",
      "62",
      "50",
      "60"
    ],
    "correct": 3,
    "answer": "60",
    "solution": "A + B = 60 and B + C = 120\nSubtract: C − A = 120 − 60 = 60",
    "exam": "GD Con - 27 Feb 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 278,
    "question": "Among four numbers, the average of the first three numbers is 24 and the average of the last three numbers is 29. If the last number is 33, find the first number.",
    "options": [
      "18",
      "17",
      "15",
      "16"
    ],
    "correct": 0,
    "answer": "18",
    "solution": "a + b + c = 72 and b + c + d = 87\nSubtract: d − a = 15\na = 33 − 15 = 18",
    "exam": "GD Con - 27 Feb 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 279,
    "question": "The average of 11 numbers is 17. If the average of the first five numbers is 16 and the average of the last five numbers is 19, then the sixth number is:",
    "options": [
      "15",
      "12",
      "17",
      "14"
    ],
    "correct": 1,
    "answer": "12",
    "solution": "Total = 11 × 17 = 187\nFirst five = 80, last five = 95\nSixth = 187 − 80 − 95 = 12",
    "exam": "MTS - 11 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 280,
    "question": "The average of 5 consecutive natural numbers is 7. Which is the largest number among these?",
    "options": [
      "8",
      "10",
      "7",
      "9"
    ],
    "correct": 3,
    "answer": "9",
    "solution": "For consecutive numbers the average is the middle number: 7\nNumbers are 5, 6, 7, 8, 9\nLargest = 9",
    "exam": "MTS - 11 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 281,
    "question": "The average of 10 numbers is 29. The average of the first 6 numbers is 22 and that of the last 6 numbers is 32. What is the average of the 5th number and the 6th number?",
    "options": [
      "27",
      "24",
      "20",
      "17"
    ],
    "correct": 3,
    "answer": "17",
    "solution": "Total = 290; first 6 = 132; last 6 = 192\n5th and 6th are counted twice: 132 + 192 − 290 = 34\nAverage = 34 ÷ 2 = 17",
    "exam": "MTS - 11 Nov 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 282,
    "question": "In a class of 40 students the ratio of boys to girls is 3 : 5. If the average marks scored by the boys in Science is 70 and the average marks scored by the whole class in Science is 60, then find the average marks scored by the girls in Science.",
    "options": [
      "56",
      "54",
      "50",
      "52"
    ],
    "correct": 1,
    "answer": "54",
    "solution": "Boys = 15, girls = 25\nClass total = 40 × 60 = 2400; boys' total = 15 × 70 = 1050\nGirls' total = 1350\nGirls' average = 1350 ÷ 25 = 54",
    "exam": "MTS - 11 Nov 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 283,
    "question": "The average marks obtained by 75 students in a certain examination is 38. Find the total marks.",
    "options": [
      "113",
      "2850",
      "1406",
      "4294"
    ],
    "correct": 1,
    "answer": "2850",
    "solution": "Total = number × average\n= 75 × 38 = 2850",
    "exam": "MTS - 11 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 284,
    "question": "In an examination, the average marks obtained by 15 students was 96, by 12 other students was 84 and by 13 other students was 68. Find the average marks of all 40 students.",
    "options": [
      "78.6",
      "68.5",
      "83.3",
      "87.6"
    ],
    "correct": 2,
    "answer": "83.3",
    "solution": "Totals: 15 × 96 = 1440, 12 × 84 = 1008, 13 × 68 = 884\nSum = 3332\nAverage = 3332 ÷ 40 = 83.3",
    "exam": "MTS - 11 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 285,
    "question": "The average weight of a family of five members (in kg) whose weights are 40 kg, 49 kg, 56 kg, 69 kg and 36 kg is:",
    "options": [
      "50",
      "49",
      "51",
      "52"
    ],
    "correct": 0,
    "answer": "50",
    "solution": "Sum = 40 + 49 + 56 + 69 + 36 = 250 kg\nAverage = 250 ÷ 5 = 50 kg",
    "exam": "MTS - 11 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 286,
    "question": "In an examination, the average marks of the student in class were 85.4. If the student had got 8 more marks in History, 12 more marks in Science, 10 more marks in Computer Science, 15 less marks in Hindi and retained the same marks in other subjects, then the average would have been 87.9. How many subjects were there in the examination?",
    "options": [
      "5",
      "7",
      "6",
      "8"
    ],
    "correct": 2,
    "answer": "6",
    "solution": "Net change in total = 8 + 12 + 10 − 15 = 15.\nAverage rises by 87.9 − 85.4 = 2.5.\nNumber of subjects = 15 ÷ 2.5 = 6.",
    "exam": "MTS - 11 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 287,
    "question": "The average marks of 60 students was found to be 48. Later on, it was discovered that a score of 68 was misread as 56. Find the correct average corresponding to the correct score.",
    "options": [
      "48.2",
      "54.2",
      "44.2",
      "40.8"
    ],
    "correct": 0,
    "answer": "48.2",
    "solution": "Total is short by 68 − 56 = 12.\nAverage increases by 12 ÷ 60 = 0.2.\nCorrect average = 48 + 0.2 = 48.2.",
    "exam": "MTS - 11 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 288,
    "question": "There are five baskets- A, B, C, D and E. Each basket has rings in it and the average number of rings in all five baskets is 42. If basket D is removed, the average number of rings in the remaining baskets is 38. How many rings are there in basket D?",
    "options": [
      "42",
      "64",
      "58",
      "38"
    ],
    "correct": 2,
    "answer": "58",
    "solution": "Total of five = 5 × 42 = 210.\nTotal of four = 4 × 38 = 152.\nBasket D = 210 − 152 = 58.",
    "exam": "MTS - 11 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 289,
    "question": "The average score of 12 girls in a test was 16.5 and that of 18 boys in the same test was 16. The average score of girls and boys taken together in the same test was:",
    "options": [
      "16.7",
      "16.4",
      "16.1",
      "16.2"
    ],
    "correct": 3,
    "answer": "16.2",
    "solution": "Girls' total = 12 × 16.5 = 198; boys' total = 18 × 16 = 288.\nCombined average = (198 + 288) ÷ 30 = 486 ÷ 30 = 16.2.",
    "exam": "MTS - 12 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 290,
    "question": "In an office having 160 staff members, 40% are females and the remaining are males. The average weight of females is 58 kg and that of males is 63 kg. Find the average weight of all staff members.",
    "options": [
      "61 kg",
      "58 kg",
      "68 kg",
      "79 kg"
    ],
    "correct": 0,
    "answer": "61 kg",
    "solution": "Females = 64, males = 96.\nTotal weight = 64 × 58 + 96 × 63 = 3712 + 6048 = 9760.\nAverage = 9760 ÷ 160 = 61 kg.",
    "exam": "MTS - 12 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 291,
    "question": "The average of seven consecutive natural numbers is 56. The greatest number among them is:",
    "options": [
      "60",
      "58",
      "61",
      "59"
    ],
    "correct": 3,
    "answer": "59",
    "solution": "For consecutive numbers the average is the middle (4th) number, 56.\nGreatest = 56 + 3 = 59.",
    "exam": "MTS - 12 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 292,
    "question": "The average of the first, second and third observations is 39, while the average of the second, third and fourth observations is 35. If the fourth observation is 3/5 times that of the first, then the value of the fourth observation is:",
    "options": [
      "18",
      "36",
      "27",
      "45"
    ],
    "correct": 0,
    "answer": "18",
    "solution": "First + second + third = 117; second + third + fourth = 105.\nSo first − fourth = 12.\nWith fourth = 3/5 × first: first − 3/5 first = 12 → first = 30.\nFourth = 3/5 × 30 = 18.",
    "exam": "MTS - 12 Nov 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 293,
    "question": "The average score of 30 students (boys and girls only) in a class test was 16.2 and that of 18 boys in the same test was 16. The average score of girls in the same test was:",
    "options": [
      "16.7",
      "16.5",
      "16.3",
      "16.1"
    ],
    "correct": 1,
    "answer": "16.5",
    "solution": "Class total = 30 × 16.2 = 486; boys' total = 18 × 16 = 288.\nGirls' total = 198 for 12 girls.\nGirls' average = 198 ÷ 12 = 16.5.",
    "exam": "MTS - 12 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 294,
    "question": "The average salary of all 50 employees including 5 officers of a company is ₹855. If the average salary of the officers is ₹2,550, find the average salary of the remaining staff of the company. (Rounded to the nearest integer.)",
    "options": [
      "₹657",
      "₹677",
      "₹667",
      "₹637"
    ],
    "correct": 2,
    "answer": "₹667",
    "solution": "Total salary = 50 × 855 = ₹42,750; officers = 5 × 2550 = ₹12,750.\nRemaining 45 staff = ₹30,000.\nAverage = 30000 ÷ 45 ≈ ₹667.",
    "exam": "MTS - 12 Nov 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 295,
    "question": "Harsha obtained 72, 63 and 81 marks (out of 100) in Maths, Physics and Chemistry, respectively. What is the average of his marks?",
    "options": [
      "63",
      "81",
      "72",
      "84"
    ],
    "correct": 2,
    "answer": "72",
    "solution": "Total = 72 + 63 + 81 = 216.\nAverage = 216 ÷ 3 = 72.",
    "exam": "MTS - 12 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 296,
    "question": "In a hospital, 60% of the patients are men, 25% of the patients are women, and 15% of the patients are children. If the average age of the men is 40 years, that of the women is 36 years, and that of the children is 8 years. What is the average age of all the patients?",
    "options": [
      "34.2 years",
      "32.4 years",
      "23.4 years",
      "24.3 years"
    ],
    "correct": 0,
    "answer": "34.2 years",
    "solution": "Weighted average = 0.60 × 40 + 0.25 × 36 + 0.15 × 8.\n= 24 + 9 + 1.2 = 34.2 years.",
    "exam": "MTS - 12 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 297,
    "question": "The average of 7 numbers is 55. If the first 4 numbers are 48, 62, 135 and 74, then what will be the average of the remaining numbers?",
    "options": [
      "22",
      "31",
      "25",
      "19"
    ],
    "correct": 0,
    "answer": "22",
    "solution": "Total of 7 numbers = 7 × 55 = 385.\nFirst four sum = 48 + 62 + 135 + 74 = 319.\nRemaining 3 sum to 66, average = 22.",
    "exam": "MTS - 13 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 298,
    "question": "The average weight of 6 children increases by 1.5 kg when a new child comes in place of one of them weighing 12 kg. The weight of the new child is:",
    "options": [
      "21 kg",
      "14 kg",
      "22 kg",
      "14.5 kg"
    ],
    "correct": 0,
    "answer": "21 kg",
    "solution": "Total weight rises by 6 × 1.5 = 9 kg.\nNew child = 12 + 9 = 21 kg.",
    "exam": "MTS - 13 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 299,
    "question": "The average height of a group of 10 students is 172 cm. Two more students of height 178 cm and 165 cm joined the group and 3 students of average height 160 cm leave the group. What is the new average height (in cm, rounded off to 1 decimal place) of the group after the changes?",
    "options": [
      "174.6",
      "170.5",
      "175.9",
      "169.7"
    ],
    "correct": 2,
    "answer": "175.9",
    "solution": "Total = 1720 + 178 + 165 − 3 × 160 = 1583.\nStudents left = 10 + 2 − 3 = 9.\nNew average = 1583 ÷ 9 ≈ 175.9 cm.",
    "exam": "MTS - 13 Nov 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 300,
    "question": "The average weight of a family of five members (in kg) whose weights are 40 kg, 49 kg, 56 kg, 71 kg and 36 kg is:",
    "options": [
      "51.4",
      "50.4",
      "52.4",
      "49.4"
    ],
    "correct": 1,
    "answer": "50.4",
    "solution": "Total = 40 + 49 + 56 + 71 + 36 = 252 kg.\nAverage = 252 ÷ 5 = 50.4 kg.",
    "exam": "MTS - 13 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 301,
    "question": "The average age of the 28 boys in a class is 16 years and that of the 26 girls is 15 years. The approximate average age (in years) for the whole class is:",
    "options": [
      "15",
      "14 1/2",
      "15 1/2",
      "14 3/4"
    ],
    "correct": 2,
    "answer": "15 1/2",
    "solution": "Total age = 28 × 16 + 26 × 15 = 448 + 390 = 838.\nAverage = 838 ÷ 54 ≈ 15.52 ≈ 15 1/2 years.",
    "exam": "MTS - 13 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 302,
    "question": "The average weight of a family of five members (in kg) whose weights are 40 kg, 49 kg, 56 kg, 71 kg and 35 kg is:",
    "options": [
      "52.2",
      "51.2",
      "50.2",
      "49.2"
    ],
    "correct": 2,
    "answer": "50.2",
    "solution": "Total = 40 + 49 + 56 + 71 + 35 = 251 kg.\nAverage = 251 ÷ 5 = 50.2 kg.",
    "exam": "MTS - 13 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 303,
    "question": "The average weight of a family of five members (in kg) whose weights are 40 kg, 49 kg, 56 kg, 69 kg and 39 kg is:",
    "options": [
      "51.6",
      "52.6",
      "50.6",
      "49.6"
    ],
    "correct": 2,
    "answer": "50.6",
    "solution": "Sum = 40 + 49 + 56 + 69 + 39 = 253\nAverage = 253 ÷ 5 = 50.6 kg",
    "exam": "MTS - 13 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 304,
    "question": "The average weight of a family of five members (in kg) whose weights are 40 kg, 49 kg, 56 kg, 68 kg and 37 kg is:",
    "options": [
      "51",
      "49",
      "50",
      "52"
    ],
    "correct": 2,
    "answer": "50",
    "solution": "Sum = 40 + 49 + 56 + 68 + 37 = 250\nAverage = 250 ÷ 5 = 50 kg",
    "exam": "MTS - 13 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 305,
    "question": "In a group of sports persons, 20 wrestlers have an average weight of 90 kg, while some athletes have an average weight of 68 kg. If the average weight of all sports persons is 78 kg, then the number of athletes is:",
    "options": [
      "39",
      "24",
      "30",
      "52"
    ],
    "correct": 1,
    "answer": "24",
    "solution": "Wrestlers are 90 − 78 = 12 kg above the average; athletes are 78 − 68 = 10 kg below\n20 × 12 = n × 10\nn = 240 ÷ 10 = 24",
    "exam": "MTS - 13 Nov 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 306,
    "question": "The average score of boys in an examination in a school is 71 and that of the girls is 73. The average score of the school is 71.8. The ratio of the number of boys to that of the girls that appeared in the examination is:",
    "options": [
      "4 : 3",
      "3 : 4",
      "3 : 2",
      "2 : 3"
    ],
    "correct": 2,
    "answer": "3 : 2",
    "solution": "By alligation: boys : girls = (73 − 71.8) : (71.8 − 71)\n= 1.2 : 0.8 = 3 : 2",
    "exam": "MTS - 13 Nov 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 307,
    "question": "Among three numbers, the second number is half of the first number and the third number is 4 less than the second number. If the average of the first and third numbers is 16, what is the second number?",
    "options": [
      "12",
      "10",
      "18",
      "16"
    ],
    "correct": 0,
    "answer": "12",
    "solution": "Let second = s, so first = 2s and third = s − 4\n(2s + s − 4)/2 = 16 → 3s − 4 = 32\ns = 12",
    "exam": "MTS - 14 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 308,
    "question": "A class teacher conducted a unit test in the class. If out of 25 students, 11 students' average score is 77 and rest 14 students' average score is 69, then the weighted average score is:",
    "options": [
      "68.54",
      "72.52",
      "74.65",
      "70.29"
    ],
    "correct": 1,
    "answer": "72.52",
    "solution": "Total = 11 × 77 + 14 × 69 = 847 + 966 = 1813\nWeighted average = 1813 ÷ 25 = 72.52",
    "exam": "MTS - 14 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 309,
    "question": "A park has an average number of 420 visitors on Sunday and 120 on other days. The average number of visitors per day in a month of 30 days beginning with Sunday, is:",
    "options": [
      "270",
      "170",
      "150",
      "160"
    ],
    "correct": 1,
    "answer": "170",
    "solution": "Sundays fall on days 1, 8, 15, 22, 29 → 5 Sundays, 25 other days\nTotal = 5 × 420 + 25 × 120 = 2100 + 3000 = 5100\nAverage = 5100 ÷ 30 = 170",
    "exam": "MTS - 14 Nov 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 310,
    "question": "The average of 20 results is 15 and the average of other 25 results is 24. What is the average of all the results?",
    "options": [
      "40",
      "22",
      "39",
      "20"
    ],
    "correct": 3,
    "answer": "20",
    "solution": "Total = 20 × 15 + 25 × 24 = 300 + 600 = 900\nAverage = 900 ÷ 45 = 20",
    "exam": "MTS - 14 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 311,
    "question": "The average of six numbers is 30. If one number is excluded, the average becomes 28. Find the excluded number.",
    "options": [
      "30",
      "35",
      "36",
      "40"
    ],
    "correct": 3,
    "answer": "40",
    "solution": "Total of 6 numbers = 6 × 30 = 180\nTotal of 5 numbers = 5 × 28 = 140\nExcluded number = 180 − 140 = 40",
    "exam": "MTS - 14 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 312,
    "question": "The average of 20, 40, 60, 80, 100, 120 and 140 is:",
    "options": [
      "70",
      "80",
      "90",
      "85"
    ],
    "correct": 1,
    "answer": "80",
    "solution": "Sum = 560\nAverage = 560 ÷ 7 = 80",
    "exam": "MTS - 14 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 313,
    "question": "The average income of 25 persons is ₹2,400 and that of another 20 persons is ₹1,500. The average income of all of them together is:",
    "options": [
      "₹2,100",
      "₹1,950",
      "₹2,000",
      "₹2,150"
    ],
    "correct": 2,
    "answer": "₹2,000",
    "solution": "Total = 25 × 2400 + 20 × 1500 = 60000 + 30000 = 90000\nAverage = 90000 ÷ 45 = ₹2,000",
    "exam": "MTS - 14 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 314,
    "question": "The average weight of Rakesh and his five friends is 62 kg. If Rakesh is 6 kg heavier than the average weight of his five friends, then find the weight of Rakesh.",
    "options": [
      "61 kg",
      "62 kg",
      "67 kg",
      "68 kg"
    ],
    "correct": 2,
    "answer": "67 kg",
    "solution": "Total of 6 people = 6 × 62 = 372\nLet friends' average = a; Rakesh = a + 6\n5a + a + 6 = 372 → a = 61\nRakesh = 67 kg",
    "exam": "MTS - 14 Nov 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 315,
    "question": "The average weight of a family of five members (in kg) whose weights are 40 kg, 49 kg, 56 kg, 68 kg and 38 kg is:",
    "options": [
      "51.2",
      "49.2",
      "52.2",
      "50.2"
    ],
    "correct": 3,
    "answer": "50.2",
    "solution": "Sum = 40 + 49 + 56 + 68 + 38 = 251\nAverage = 251 ÷ 5 = 50.2 kg",
    "exam": "MTS - 14 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 316,
    "question": "In a school, the average salary of 12 teachers was ₹71,400. If the average salary of the teachers, principal and vice principal was ₹89,500, then what was the average salary of the principal and vice principal (in ₹)?",
    "options": [
      "1,76,800",
      "1,18,900",
      "1,98,100",
      "2,11,000"
    ],
    "correct": 2,
    "answer": "1,98,100",
    "solution": "Total of 14 = 14 × 89500 = 12,53,000\nTotal of 12 teachers = 12 × 71400 = 8,56,800\nPrincipal + vice principal = 3,96,200\nAverage = 3,96,200 ÷ 2 = 1,98,100",
    "exam": "MTS - 14 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 317,
    "question": "The average weight of a family of five members (in kg) whose weights are 40 kg, 49 kg, 56 kg, 67 kg and 37 kg is:",
    "options": [
      "50.8",
      "51.8",
      "49.8",
      "48.8"
    ],
    "correct": 2,
    "answer": "49.8",
    "solution": "Sum = 40 + 49 + 56 + 67 + 37 = 249\nAverage = 249 ÷ 5 = 49.8 kg",
    "exam": "MTS - 14 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 318,
    "question": "The average weight of 20 boys in a class is 65 kg and that of remaining 35 boys is 32 kg. What is the average weight of all the boys in the class?",
    "options": [
      "46 kg",
      "48 kg",
      "44 kg",
      "56 kg"
    ],
    "correct": 2,
    "answer": "44 kg",
    "solution": "Total = 20 × 65 + 35 × 32 = 1300 + 1120 = 2420\nAverage = 2420 ÷ 55 = 44 kg",
    "exam": "MTS - 14 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 319,
    "question": "The average of five numbers, where the difference between any two consecutive numbers is 5, is 215. Find the least number.",
    "options": [
      "220",
      "225",
      "205",
      "215"
    ],
    "correct": 2,
    "answer": "205",
    "solution": "For equally spaced numbers, the average is the middle (3rd) number = 215\nLeast number = 215 − 2 × 5 = 205",
    "exam": "MTS - 14 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 320,
    "question": "Out of 8 lecturers of a college, one lecturer retires and at his place a new lecturer of age 32 years joins. As a result, the average age of lecturers is reduced by 4 years. The age of the retired lecturer is:",
    "options": [
      "63 years",
      "65 years",
      "62 years",
      "64 years"
    ],
    "correct": 3,
    "answer": "64 years",
    "solution": "Total age falls by 8 × 4 = 32 years\nRetired − new = 32\nRetired = 32 + 32 = 64 years",
    "exam": "MTS - 14 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 321,
    "question": "The average age of a class of 65 boys is 14 years. The average age of 20 of them is 14 years, and the average age of another 15 boys is 12 years. What will be the average age (in years) of the remaining boys?",
    "options": [
      "16",
      "17",
      "14",
      "15"
    ],
    "correct": 3,
    "answer": "15",
    "solution": "Total age = 65 × 14 = 910\nKnown groups = 20 × 14 + 15 × 12 = 280 + 180 = 460\nRemaining 30 boys = 910 − 460 = 450\nAverage = 450 ÷ 30 = 15 years",
    "exam": "MTS - 14 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 322,
    "question": "A man purchased 3 bags of cement at the rate of ₹2,200 each, 4 bags of cement at ₹2,550 each and 5 bags of cement at the rate of ₹3,120 each. What is the average cost of one bag of cement?",
    "options": [
      "₹2,700",
      "₹2,800",
      "₹2,623",
      "₹2,805"
    ],
    "correct": 0,
    "answer": "₹2,700",
    "solution": "Total cost = 3 × 2200 + 4 × 2550 + 5 × 3120 = 6600 + 10200 + 15600 = 32400\nAverage = 32400 ÷ 12 = ₹2,700",
    "exam": "MTS - 14 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 323,
    "question": "The average height of a group of 50 students is 175 cm. If another group of 40 students with average height of 180 cm is included, what is the average (in cm, to the nearest cm) of the combined group?",
    "options": [
      "178",
      "177",
      "174",
      "176"
    ],
    "correct": 1,
    "answer": "177",
    "solution": "Total height = 50 × 175 + 40 × 180 = 8750 + 7200 = 15950\nAverage = 15950 ÷ 90 = 177.2 ≈ 177 cm",
    "exam": "MTS - 14 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 324,
    "question": "The average age of 14 students and their teacher is 18 years. If the teacher's age is excluded, the average reduces by 1 year. What is the teacher's age?",
    "options": [
      "32",
      "35",
      "37",
      "34"
    ],
    "correct": 0,
    "answer": "32",
    "solution": "Total with teacher = 15 × 18 = 270\nTotal of students = 14 × 17 = 238\nTeacher's age = 270 − 238 = 32 years",
    "exam": "MTS - 15 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 325,
    "question": "When a class of 40 students took a science test, 25 students had an average score of 80, and the remaining students had an average score of 90. What was the average score of the whole class?",
    "options": [
      "82.75",
      "80.75",
      "83.75",
      "81.75"
    ],
    "correct": 2,
    "answer": "83.75",
    "solution": "Total = 25 × 80 + 15 × 90 = 2000 + 1350 = 3350\nAverage = 3350 ÷ 40 = 83.75",
    "exam": "MTS - 15 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 326,
    "question": "If the average marks of three batches of 40, 50 and 60 students, respectively, is 50, 60 and 75, then the average marks of all the students is:",
    "options": [
      "70.00",
      "63.33",
      "65.50",
      "61.25"
    ],
    "correct": 1,
    "answer": "63.33",
    "solution": "Total marks = 40 × 50 + 50 × 60 + 60 × 75 = 2000 + 3000 + 4500 = 9500\nTotal students = 150\nAverage = 9500 ÷ 150 = 63.33",
    "exam": "MTS - 15 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 327,
    "question": "The batting average of a cricket player for 40 innings is 60 runs. His highest score in an innings exceeds his lowest score by 110 runs. If these two innings are excluded, the average score of the remaining 38 innings is 58 runs. Find his highest score.",
    "options": [
      "153",
      "220",
      "310",
      "290"
    ],
    "correct": 0,
    "answer": "153",
    "solution": "Total runs = 40 × 60 = 2400\nRemaining 38 innings = 38 × 58 = 2204\nHighest + lowest = 196, highest − lowest = 110\nHighest = (196 + 110) ÷ 2 = 153",
    "exam": "MTS - 15 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 328,
    "question": "The average weight of a family of five members (in kg) whose weights are 40 kg, 49 kg, 56 kg, 72 kg and 39 kg is:",
    "options": [
      "52.2",
      "51.2",
      "50.2",
      "53.2"
    ],
    "correct": 1,
    "answer": "51.2",
    "solution": "Total = 40 + 49 + 56 + 72 + 39 = 256 kg\nAverage = 256 ÷ 5 = 51.2 kg",
    "exam": "MTS - 15 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 329,
    "question": "The average weight of a certain number of apples in a basket was 0.5 kg. If 10 apples with an average weight of 0.7 kg are removed from the basket and 5 apples with an average weight of 0.6 kg are added to the basket, then the average weight of the apples in the basket decreases by 0.1 kg. What was the initial number of apples in the basket?",
    "options": [
      "20",
      "21",
      "19",
      "18"
    ],
    "correct": 0,
    "answer": "20",
    "solution": "Let n apples, total weight 0.5n kg\nNew total = 0.5n − 7 + 3 = 0.5n − 4, new count = n − 5\n0.5n − 4 = 0.4(n − 5) = 0.4n − 2\n0.1n = 2, so n = 20",
    "exam": "MTS - 15 Oct 2024 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 330,
    "question": "The average mark in an exam was 60. Due to some assessment errors, the marks of 115 students had to be changed from 85 to 50 each, and the new average is 55. The total number of students who appeared in the examination was:",
    "options": [
      "763",
      "805",
      "902",
      "1000"
    ],
    "correct": 1,
    "answer": "805",
    "solution": "Total marks fell by 115 × (85 − 50) = 4025\nAverage fell by 60 − 55 = 5\nNumber of students = 4025 ÷ 5 = 805",
    "exam": "MTS - 15 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 331,
    "question": "The average weight of 30 male workers in a company is 62.5 kg and that of the remaining 20 female workers is 54.5 kg. The average weight of the total workers in the company is:",
    "options": [
      "59.3 kg",
      "58.5 kg",
      "59.5 kg",
      "58.3 kg"
    ],
    "correct": 0,
    "answer": "59.3 kg",
    "solution": "Total = 30 × 62.5 + 20 × 54.5 = 1875 + 1090 = 2965 kg\nAverage = 2965 ÷ 50 = 59.3 kg",
    "exam": "MTS - 15 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 332,
    "question": "A student's final grade is determined by their final examination scores (weighted at 60%) and a final project score (weighted at 40%). If the student scores 75 in the final examination and 90 in the project, then the final grade of the student is:",
    "options": [
      "82.5",
      "81.5",
      "81",
      "82"
    ],
    "correct": 2,
    "answer": "81",
    "solution": "Weighted grade = 0.6 × 75 + 0.4 × 90\n= 45 + 36 = 81",
    "exam": "MTS - 15 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 333,
    "question": "The average weight of a family of five members (in kg) whose weights are 40 kg, 49 kg, 56 kg, 67 kg and 38 kg is:",
    "options": [
      "52",
      "51",
      "50",
      "49"
    ],
    "correct": 2,
    "answer": "50",
    "solution": "Total = 40 + 49 + 56 + 67 + 38 = 250 kg\nAverage = 250 ÷ 5 = 50 kg",
    "exam": "MTS - 15 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 334,
    "question": "The average of nine consecutive integers is 54. The second largest of these numbers is:",
    "options": [
      "57",
      "50",
      "58",
      "59"
    ],
    "correct": 0,
    "answer": "57",
    "solution": "The middle (5th) number is the average, 54\nThe numbers are 50 to 58\nSecond largest = 57",
    "exam": "MTS - 15 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 335,
    "question": "The individual weights (in kg) of six boys are 55, 56, 57, 60, 59 and 55. A new boy joins the group, and the mean weight of the group becomes 62 kg. Find the weight of the new boy (in kg).",
    "options": [
      "94",
      "90",
      "92",
      "82"
    ],
    "correct": 2,
    "answer": "92",
    "solution": "Sum of six weights = 55 + 56 + 57 + 60 + 59 + 55 = 342\nSum of seven = 7 × 62 = 434\nNew boy = 434 − 342 = 92 kg",
    "exam": "MTS - 16 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 336,
    "question": "The average age of four boys Shikhar, Mukesh, Anil, and Anish is 25 years. If the ages of Shikhar, Mukesh, and Anil are 15, 25, and 29 years, then what is the age (in years) of Anish?",
    "options": [
      "29",
      "32",
      "30",
      "31"
    ],
    "correct": 3,
    "answer": "31",
    "solution": "Total age = 4 × 25 = 100\nAnish = 100 − (15 + 25 + 29) = 31 years",
    "exam": "MTS - 16 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 337,
    "question": "There are 98 women in a group and their average weight is 52 kg. If 7 women of average weight 60 kg leave the group and two new women of average weight 80 kg join the group, then what will be the new average weight of women in the group now?",
    "options": [
      "54 kg",
      "50 kg",
      "56 kg",
      "52 kg"
    ],
    "correct": 3,
    "answer": "52 kg",
    "solution": "Total = 98 × 52 = 5096 kg\nNew total = 5096 − 7 × 60 + 2 × 80 = 4836 kg\nNew count = 98 − 7 + 2 = 93\nAverage = 4836 ÷ 93 = 52 kg",
    "exam": "MTS - 16 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 338,
    "question": "Which of the following is true about average?",
    "options": [
      "The average of six consecutive even integers is an even natural number.",
      "The average of six consecutive odd integers is an odd natural number.",
      "The average of six consecutive odd integers is an even integer.",
      "The average of six consecutive odd integers is an odd integer."
    ],
    "correct": 2,
    "answer": "The average of six consecutive odd integers is an even integer.",
    "solution": "The average of six consecutive terms is the mean of the 3rd and 4th terms\nFor odd integers, e.g. 1, 3, 5, 7, 9, 11: average = (5 + 7)/2 = 6, an even integer\nFor even integers, e.g. 2 to 12: average = 7, which is odd, so option 1 fails",
    "exam": "MTS - 16 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 339,
    "question": "The average weight of 12 students and two teachers is 55 kg. When one teacher weighing 68 kg is included in the group, then the average weight of the group (in kg) is:",
    "options": [
      "54.5",
      "56.5",
      "56",
      "55"
    ],
    "correct": 2,
    "answer": "56",
    "solution": "Total of 14 people = 14 × 55 = 770 kg\nWith the new teacher = 770 + 68 = 838 kg for 15 people\nAverage = 838 ÷ 15 ≈ 55.9, which is about 56 kg",
    "exam": "MTS - 16 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 340,
    "question": "In a group of 260 people, one-fourth are women, two-fifth are men and the rest are children. The average age of women is five-sixth of the average age of men, and the average age of children is one-third of the average age of men. If the average age of men is 48 years, what is the average age of the group in years?",
    "options": [
      "34.8",
      "32.7",
      "38.4",
      "42.7"
    ],
    "correct": 0,
    "answer": "34.8",
    "solution": "Women = 65 (avg 40), men = 104 (avg 48), children = 91 (avg 16)\nTotal age = 65 × 40 + 104 × 48 + 91 × 16 = 2600 + 4992 + 1456 = 9048\nAverage = 9048 ÷ 260 = 34.8 years",
    "exam": "MTS - 16 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 341,
    "question": "Two classes took the same test. One class of 20 students made an average grade of 85%, the other class of 30 students made an average grade of 70%. The average grade for all students across both classes is:",
    "options": [
      "76%",
      "75%",
      "74%",
      "72%"
    ],
    "correct": 0,
    "answer": "76%",
    "solution": "Total = 20 × 85 + 30 × 70 = 1700 + 2100 = 3800\nAverage = 3800 ÷ 50 = 76%",
    "exam": "MTS - 16 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 342,
    "question": "The management batch of a college has two sections, A and B. Section A has 22 students and their average marks are 75, whereas section B has 30 students and their average marks are 60. What are the average marks of the whole batch? (Round off to two decimal places)",
    "options": [
      "65.23",
      "58",
      "66.35",
      "59.34"
    ],
    "correct": 2,
    "answer": "66.35",
    "solution": "Total marks = 22 × 75 + 30 × 60 = 1650 + 1800 = 3450\nStudents = 52\nAverage = 3450 ÷ 52 ≈ 66.35",
    "exam": "MTS - 16 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 343,
    "question": "24 boys and a certain number of girls appeared for an exam. The average score of the boys was 42 and the average score of the girls was 34, while the combined average score was 38. How many girls appeared for the exam?",
    "options": [
      "28",
      "30",
      "24",
      "26"
    ],
    "correct": 2,
    "answer": "24",
    "solution": "Boys are 42 − 38 = 4 above average; girls are 38 − 34 = 4 below\n24 × 4 = g × 4\ng = 24",
    "exam": "MTS - 16 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 344,
    "question": "The average of 17 results is 62. The average of the first eight is 48 and that of the last eight is 84. The ninth result is:",
    "options": [
      "2.5",
      "−1.5",
      "−2",
      "2"
    ],
    "correct": 2,
    "answer": "−2",
    "solution": "Total of 17 = 17 × 62 = 1054\nFirst 8 = 8 × 48 = 384, last 8 = 8 × 84 = 672\nNinth = 1054 − 384 − 672 = −2",
    "exam": "MTS - 16 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 345,
    "question": "A student's overall grade is determined by their scores in three subjects: Mathematics, English, and Science, with weights of 40%, 30%, and 30%, respectively. If the student scores 80, 90, and 75 in these subjects, respectively, the overall grade of the student is:",
    "options": [
      "82.5",
      "82",
      "81.5",
      "81"
    ],
    "correct": 2,
    "answer": "81.5",
    "solution": "Weighted score = 0.4 × 80 + 0.3 × 90 + 0.3 × 75\n= 32 + 27 + 22.5 = 81.5",
    "exam": "MTS - 17 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 346,
    "question": "A batsman scored the following runs in the last 5 innings: 1st − 92, 2nd − 53, 3rd − 35, 4th − X, 5th − 27. Find his score in the 4th innings if the average score is 43.",
    "options": [
      "4",
      "12",
      "10",
      "8"
    ],
    "correct": 3,
    "answer": "8",
    "solution": "Total = 5 × 43 = 215\nKnown innings = 92 + 53 + 35 + 27 = 207\nX = 215 − 207 = 8",
    "exam": "MTS - 17 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 347,
    "question": "The average weight of a family of five members (in kg) whose weights are 40 kg, 49 kg, 56 kg, 72 kg and 37 kg is:",
    "options": [
      "49.8",
      "51.8",
      "52.8",
      "50.8"
    ],
    "correct": 3,
    "answer": "50.8",
    "solution": "Sum = 40 + 49 + 56 + 72 + 37 = 254\nAverage = 254 ÷ 5 = 50.8 kg",
    "exam": "MTS - 17 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 348,
    "question": "The average weight of 20 boys is 60 kg. Together with 30 girls, the average weight of all boys and girls is 54 kg. What is the average weight of 30 girls in kg?",
    "options": [
      "50",
      "52",
      "54",
      "55"
    ],
    "correct": 0,
    "answer": "50",
    "solution": "Total of 50 = 50 × 54 = 2700 kg\nBoys = 20 × 60 = 1200 kg\nGirls' average = 1500 ÷ 30 = 50 kg",
    "exam": "MTS - 17 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 349,
    "question": "Five athletes are weighed consecutively, and after each measurement, their average weight is calculated. If the average weight increases by 1.5 kg each time, then how much heavier is the last player than the first player?",
    "options": [
      "15.5 kg",
      "12 kg",
      "10 kg",
      "18 kg"
    ],
    "correct": 1,
    "answer": "12 kg",
    "solution": "Let first weight = a; after 4 more steps average = a + 6\nAverage of first 4 = a + 4.5\nFifth weight = 5(a + 6) − 4(a + 4.5) = a + 12\nDifference = 12 kg",
    "exam": "MTS - 17 Oct 2024 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 350,
    "question": "The average age of a class of 39 students is 20 years. If the age of the teacher is included, then the average increases by 6 months. Find the age of the teacher (in years).",
    "options": [
      "30",
      "40",
      "50",
      "45"
    ],
    "correct": 1,
    "answer": "40",
    "solution": "Students' total = 39 × 20 = 780\nNew total = 40 × 20.5 = 820\nTeacher = 820 − 780 = 40 years",
    "exam": "MTS - 17 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 351,
    "question": "The average weight of a family of five members (in kg) whose weights are 40 kg, 49 kg, 56 kg, 71 kg and 38 kg is:",
    "options": [
      "52.8",
      "49.8",
      "51.8",
      "50.8"
    ],
    "correct": 3,
    "answer": "50.8",
    "solution": "Sum = 40 + 49 + 56 + 71 + 38 = 254\nAverage = 254 ÷ 5 = 50.8 kg",
    "exam": "MTS - 17 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 352,
    "question": "Amithab has scored an average of 72 runs in his six interschool matches. In the next match, he scored 96 runs. What is his revised average score?",
    "options": [
      "75.428",
      "74",
      "75",
      "75.3"
    ],
    "correct": 0,
    "answer": "75.428",
    "solution": "Total of 6 matches = 6 × 72 = 432\nNew total = 432 + 96 = 528\nRevised average = 528 ÷ 7 ≈ 75.428",
    "exam": "MTS - 17 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 353,
    "question": "The average weight of a group of 8 people is 70 kg. After a new person joins the group, the average weight becomes 72 kg. What is the weight (in kg) of the new person?",
    "options": [
      "86",
      "87",
      "89",
      "88"
    ],
    "correct": 3,
    "answer": "88",
    "solution": "Old total = 8 × 70 = 560 kg\nNew total = 9 × 72 = 648 kg\nNew person = 648 − 560 = 88 kg",
    "exam": "MTS - 17 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 354,
    "question": "The average of 70 values is 40. If each value is multiplied by 20, what will be the changed average?",
    "options": [
      "60",
      "1400",
      "90",
      "800"
    ],
    "correct": 3,
    "answer": "800",
    "solution": "Multiplying every value by 20 multiplies the average by 20\nNew average = 40 × 20 = 800",
    "exam": "MTS - 17 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 355,
    "question": "There are five persons with weights 58 kg, 38 kg, 45 kg, 34 kg and 55 kg. What is the average weight (in kg) of those persons whose weight is less than the average weight of the five persons?",
    "options": [
      "39",
      "37",
      "43",
      "41"
    ],
    "correct": 0,
    "answer": "39",
    "solution": "Average of five = 230 ÷ 5 = 46 kg\nBelow 46: 38, 45, 34\nTheir average = 117 ÷ 3 = 39 kg",
    "exam": "MTS - 18 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 356,
    "question": "The average of five numbers is 206. The average of two of them is 205. The average of another two of those numbers is 207.5. How many numbers can be accurately identified with this information?",
    "options": [
      "None",
      "Three",
      "Two",
      "One"
    ],
    "correct": 3,
    "answer": "One",
    "solution": "Total of five = 1030\nFirst pair = 410, second pair = 415\nFifth number = 1030 − 825 = 205 is fixed\nThe numbers inside each pair cannot be found, so only one is known",
    "exam": "MTS - 18 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 357,
    "question": "The average of some natural numbers is 27. If 69 is added to the first number and 12 is subtracted from the last number, the average becomes 32.7. Then the number of natural numbers is:",
    "options": [
      "5",
      "8",
      "7",
      "10"
    ],
    "correct": 3,
    "answer": "10",
    "solution": "Net change in total = 69 − 12 = 57\nChange in average = 32.7 − 27 = 5.7\nn = 57 ÷ 5.7 = 10",
    "exam": "MTS - 18 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 358,
    "question": "The average weight of a family of five members (in kg) whose weights are 40 kg, 49 kg, 56 kg, 67 kg and 39 kg is:",
    "options": [
      "49.2",
      "50.2",
      "51.2",
      "52.2"
    ],
    "correct": 1,
    "answer": "50.2",
    "solution": "Sum = 40 + 49 + 56 + 67 + 39 = 251\nAverage = 251 ÷ 5 = 50.2 kg",
    "exam": "MTS - 18 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 359,
    "question": "In an office, the average salary of 22 staff members was ₹81,400. If the average salary of staff and the Vice Chairman was ₹89,600, then how much is the salary of the Vice Chairman (in ₹)?",
    "options": [
      "2,17,000",
      "3,00,000",
      "1,97,300",
      "2,70,000"
    ],
    "correct": 3,
    "answer": "2,70,000",
    "solution": "Total with Vice Chairman = 23 × 89600 = 20,60,800\nStaff total = 22 × 81400 = 17,90,800\nVice Chairman = 20,60,800 − 17,90,800 = ₹2,70,000",
    "exam": "MTS - 18 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 360,
    "question": "The average weight of a family of five members (in kg) whose weights are 40 kg, 49 kg, 56 kg, 72 kg and 36 kg is:",
    "options": [
      "52.6",
      "50.6",
      "51.6",
      "49.6"
    ],
    "correct": 1,
    "answer": "50.6",
    "solution": "Sum = 40 + 49 + 56 + 72 + 36 = 253\nAverage = 253 ÷ 5 = 50.6 kg",
    "exam": "MTS - 18 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 361,
    "question": "In a class, there are 30 boys and 20 girls. The average score of boys in Physics is 92, whereas the average score of girls in Physics is 83. Find the average score of the whole class in Physics.",
    "options": [
      "92.6",
      "88.4",
      "89.3",
      "96.2"
    ],
    "correct": 1,
    "answer": "88.4",
    "solution": "Total = 30 × 92 + 20 × 83 = 2760 + 1660 = 4420\nAverage = 4420 ÷ 50 = 88.4",
    "exam": "MTS - 18 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 362,
    "question": "What is the average of the first 40 natural numbers?",
    "options": [
      "40.5",
      "20.5",
      "10.5",
      "50.5"
    ],
    "correct": 1,
    "answer": "20.5",
    "solution": "Average of first n natural numbers = (n + 1) ÷ 2\n= 41 ÷ 2 = 20.5",
    "exam": "MTS - 18 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 363,
    "question": "Eight persons went to a restaurant for lunch. Seven of them spent ₹80 each on their meals, while the eighth person spent ₹70 more than the average expenditure of all eight persons. What was the total amount spent by all the individuals?",
    "options": [
      "₹780",
      "₹640",
      "₹720",
      "₹560"
    ],
    "correct": 2,
    "answer": "₹720",
    "solution": "Let the total be T, so the average is T/8.\n7 × 80 + (T/8 + 70) = T\n630 = 7T/8\nT = ₹720",
    "exam": "MTS - 18 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 364,
    "question": "The average weight of a certain number of students in a group was 72 kg. If 11 students, with an average weight of 76 kg each, leave the group, and 5 students, each with an average weight of 79 kg, join the group, the average weight of the students in the group decreases by 0.6 kg. The number of students initially in the group was:",
    "options": [
      "19",
      "25",
      "21",
      "17"
    ],
    "correct": 2,
    "answer": "21",
    "solution": "Let n students. New total = 72n − 11×76 + 5×79 = 72n − 441\nNew count = n − 6, new average = 71.4\n71.4(n − 6) = 72n − 441\n0.6n = 12.6 → n = 21",
    "exam": "MTS - 1 Oct 2024 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 365,
    "question": "The average of 9 numbers is 3. If the average of the first 8 of these numbers is 2, the 9th number is:",
    "options": [
      "15",
      "14",
      "12",
      "11"
    ],
    "correct": 3,
    "answer": "11",
    "solution": "Sum of 9 numbers = 27\nSum of first 8 = 16\n9th number = 27 − 16 = 11",
    "exam": "MTS - 1 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 366,
    "question": "Find the average of 300, 129, 49, 120 and 102.",
    "options": [
      "120",
      "130",
      "140",
      "150"
    ],
    "correct": 2,
    "answer": "140",
    "solution": "Sum = 300 + 129 + 49 + 120 + 102 = 700\nAverage = 700 ÷ 5 = 140",
    "exam": "MTS - 1 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 367,
    "question": "The average weight of a group of 20 women was calculated as 58.5 kg and it was later discovered that the weight of one of the women was read as 35 kg, whereas her actual weight was 65 kg. What is the actual average weight of the group of 20 women?",
    "options": [
      "40 kg",
      "50 kg",
      "70 kg",
      "60 kg"
    ],
    "correct": 3,
    "answer": "60 kg",
    "solution": "Error in total = 65 − 35 = 30 kg\nAverage rises by 30 ÷ 20 = 1.5 kg\nActual average = 58.5 + 1.5 = 60 kg",
    "exam": "MTS - 1 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 368,
    "question": "A class of 30 students appeared in a test. The average score of 12 students is 80, and that of the rest is 70. What is the average score of the class?",
    "options": [
      "87",
      "77",
      "74",
      "67"
    ],
    "correct": 2,
    "answer": "74",
    "solution": "Total of 12 students = 12 × 80 = 960\nTotal of other 18 = 18 × 70 = 1260\nClass average = 2220 ÷ 30 = 74",
    "exam": "MTS - 1 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 369,
    "question": "There are two groups C and D of a class consisting of 32 and 40 students, respectively. If the average weight of group C is 60 kg and that of group D is 33 kg, then find the average weight of the whole class.",
    "options": [
      "45.2 kg",
      "45 kg",
      "44 kg",
      "46.5 kg"
    ],
    "correct": 1,
    "answer": "45 kg",
    "solution": "Total weight = 32 × 60 + 40 × 33 = 1920 + 1320 = 3240\nAverage = 3240 ÷ 72 = 45 kg",
    "exam": "MTS - 21 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 370,
    "question": "The average weight of two persons A and B is 70 kg. Another person C joins A and B and the average weight now becomes 72 kg. If another person D, whose weight is 2 kg less than that of C, replaces A, then the average weight of B, C and D becomes 70 kg. Find the weight of A (in kg).",
    "options": [
      "74",
      "75",
      "80",
      "73"
    ],
    "correct": 2,
    "answer": "80",
    "solution": "A + B = 140; A + B + C = 216 → C = 76\nD = 74\nB + C + D = 210 → B = 60\nA = 140 − 60 = 80 kg",
    "exam": "MTS - 21 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 371,
    "question": "The average weight of a family of five members (in kg) whose weights are 40 kg, 49 kg, 56 kg, 65 kg and 39 kg is:",
    "options": [
      "49.8",
      "48.8",
      "51.8",
      "50.8"
    ],
    "correct": 0,
    "answer": "49.8",
    "solution": "Sum = 40 + 49 + 56 + 65 + 39 = 249\nAverage = 249 ÷ 5 = 49.8 kg",
    "exam": "MTS - 21 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 372,
    "question": "Find the arithmetic mean of 5, 15, 25, 26, and 27.",
    "options": [
      "17.6",
      "20.6",
      "18.6",
      "19.6"
    ],
    "correct": 3,
    "answer": "19.6",
    "solution": "Sum = 5 + 15 + 25 + 26 + 27 = 98\nMean = 98 ÷ 5 = 19.6",
    "exam": "MTS - 21 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 373,
    "question": "The average of nine consecutive numbers is 45. The largest number among these numbers is:",
    "options": [
      "41",
      "50",
      "48",
      "49"
    ],
    "correct": 3,
    "answer": "49",
    "solution": "The middle (5th) number = average = 45\nLargest = 45 + 4 = 49",
    "exam": "MTS - 21 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 374,
    "question": "The average age of a class of 39 students is 15 years. If the age of the teacher be included, then the average increases by 3 months. Find the age of the teacher.",
    "options": [
      "24 years",
      "26 years",
      "27 years",
      "25 years"
    ],
    "correct": 3,
    "answer": "25 years",
    "solution": "New average = 15.25 years for 40 people\nTeacher = 40 × 15.25 − 39 × 15 = 610 − 585\n= 25 years",
    "exam": "MTS - 21 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 375,
    "question": "The average age of 40 students in a class is 12 years. The average age of the students increased by 4 months due to 20 new admissions in the class. The average age of the newly admitted students is:",
    "options": [
      "14 years",
      "13 years",
      "14 years 6 months",
      "13 years 4 months"
    ],
    "correct": 1,
    "answer": "13 years",
    "solution": "New average = 12 1/3 years for 60 students → total 740\nOld total = 40 × 12 = 480\nNew students' average = 260 ÷ 20 = 13 years",
    "exam": "MTS - 21 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 376,
    "question": "The average of runs scored by a player in 22 innings is 40 runs. How many runs should he score in the 23rd innings so that his average is increased by 6 runs?",
    "options": [
      "188 runs",
      "178 runs",
      "158 runs",
      "148 runs"
    ],
    "correct": 1,
    "answer": "178 runs",
    "solution": "Needed total = 23 × 46 = 1058\nCurrent total = 22 × 40 = 880\nRuns needed = 1058 − 880 = 178",
    "exam": "MTS - 22 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 377,
    "question": "The average of 42 numbers is 25 and that of other 28 numbers is 40. What is the average of all the numbers?",
    "options": [
      "69",
      "31",
      "70",
      "30"
    ],
    "correct": 1,
    "answer": "31",
    "solution": "Total = 42 × 25 + 28 × 40 = 1050 + 1120 = 2170\nAverage = 2170 ÷ 70 = 31",
    "exam": "MTS - 22 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 378,
    "question": "John has scored 60% in statistics and 70% in mathematics. A weightage of 2 is given to statistics and a weightage of 4 is given to mathematics. Which of the following expressions represents the weighted average of the two scores?",
    "options": [
      "(2 + 60% × 4 + 70%)/(2 + 4)",
      "(2 × 60% + 4 × 70%)/(2 + 4)",
      "(2 × 60% × 40 × 70%)/(2 × 4)",
      "(2 × 60% + 4 × 70%)/(2 × 4)"
    ],
    "correct": 1,
    "answer": "(2 × 60% + 4 × 70%)/(2 + 4)",
    "solution": "Weighted average = sum of (weight × score) ÷ sum of weights\n= (2 × 60% + 4 × 70%)/(2 + 4)",
    "exam": "MTS - 22 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 379,
    "question": "The average height of 50 students in a class was 105 cm. A group of five students with an average height of 95 cm were admitted to this class. What is the average height (in cm) of the class of 55 students? (correct to the nearest integer)",
    "options": [
      "102",
      "100",
      "105",
      "104"
    ],
    "correct": 3,
    "answer": "104",
    "solution": "Total = 50 × 105 + 5 × 95 = 5250 + 475 = 5725\nAverage = 5725 ÷ 55 ≈ 104.09 ≈ 104 cm",
    "exam": "MTS - 22 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 380,
    "question": "Find the average of the first 15 multiples of 5.",
    "options": [
      "45",
      "35",
      "30",
      "40"
    ],
    "correct": 3,
    "answer": "40",
    "solution": "Multiples are 5 × 1, 5 × 2, …, 5 × 15.\nAverage = 5 × (average of 1 to 15) = 5 × 8 = 40",
    "exam": "MTS - 22 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 381,
    "question": "The mean of the first 7 odd prime numbers is (rounded off to two decimal places):",
    "options": [
      "5.41",
      "8.61",
      "7.91",
      "10.71"
    ],
    "correct": 3,
    "answer": "10.71",
    "solution": "First 7 odd primes: 3, 5, 7, 11, 13, 17, 19\nSum = 75\nMean = 75 ÷ 7 = 10.71",
    "exam": "MTS - 22 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 382,
    "question": "The average weight of 16 containers is 80 kg. If 8 new containers are added, the new average increases by 2.5 kg. The average weight of the 8 new containers is:",
    "options": [
      "87 kg",
      "87.5 kg",
      "82.5 kg",
      "160 kg"
    ],
    "correct": 1,
    "answer": "87.5 kg",
    "solution": "Old total = 16 × 80 = 1280 kg\nNew total = 24 × 82.5 = 1980 kg\nNew containers = 1980 − 1280 = 700 kg\nAverage = 700 ÷ 8 = 87.5 kg",
    "exam": "MTS - 22 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 383,
    "question": "The average of 41 numbers is 62. The average of the first 18 numbers is 65.5, and the average of the last 24 numbers is 61.5. If the 18th number from the beginning is excluded, then what is the average of the remaining numbers?",
    "options": [
      "61.625",
      "60.725",
      "61.325",
      "60.5"
    ],
    "correct": 1,
    "answer": "60.725",
    "solution": "Total = 41 × 62 = 2542\nFirst 18 = 18 × 65.5 = 1179, last 24 = 24 × 61.5 = 1476\n18 + 24 = 42, so the 18th number is counted twice: 1179 + 1476 − 2542 = 113\nAverage of remaining 40 = (2542 − 113) ÷ 40 = 60.725",
    "exam": "MTS - 23 Oct 2024 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 384,
    "question": "The average weight of 11 persons is increased by 4.5 kg when one of them, whose weight is 50.5 kg, is replaced by a new person. The weight of the new person is:",
    "options": [
      "95.5 kg",
      "100 kg",
      "90.5 kg",
      "98.5 kg"
    ],
    "correct": 1,
    "answer": "100 kg",
    "solution": "Total increase = 11 × 4.5 = 49.5 kg\nNew person = 50.5 + 49.5 = 100 kg",
    "exam": "MTS - 23 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 385,
    "question": "The average of five numbers is 62. The average of the first two numbers is 48 and that of the last two numbers is 52. What is the third number?",
    "options": [
      "110",
      "100",
      "95",
      "105"
    ],
    "correct": 0,
    "answer": "110",
    "solution": "Total = 5 × 62 = 310\nFirst two = 96, last two = 104\nThird = 310 − 96 − 104 = 110",
    "exam": "MTS - 23 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 386,
    "question": "The average weight of a family of five members (in kg) whose weights are 40 kg, 49 kg, 56 kg, 66 kg and 36 kg is:",
    "options": [
      "50.4",
      "49.4",
      "51.4",
      "48.4"
    ],
    "correct": 1,
    "answer": "49.4",
    "solution": "Sum = 40 + 49 + 56 + 66 + 36 = 247\nAverage = 247 ÷ 5 = 49.4 kg",
    "exam": "MTS - 23 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 387,
    "question": "If the average of the first 15 multiples of 9 is x, then x is:",
    "options": [
      "114",
      "68",
      "72",
      "78"
    ],
    "correct": 2,
    "answer": "72",
    "solution": "Average of 9 × 1 to 9 × 15 = 9 × (average of 1 to 15)\n= 9 × 8 = 72",
    "exam": "MTS - 23 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 388,
    "question": "A student saves an average of ₹4,000 per month for the first three months. How much should be saved (in ₹) on an average per month over the next 9 months to average ₹4,375 per month over the whole year?",
    "options": [
      "4000",
      "4200",
      "4500",
      "4187.5"
    ],
    "correct": 2,
    "answer": "4500",
    "solution": "Yearly total = 12 × 4375 = ₹52,500\nFirst 3 months = ₹12,000\nNext 9 months = 40,500 ÷ 9 = ₹4,500 per month",
    "exam": "MTS - 23 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 389,
    "question": "In an experiment to determine the refractive index of water, a student took five sets of observations and got the values for the refractive index of water as 1.32, 1.37, 1.36, 1.39 and 1.31. What is its average value?",
    "options": [
      "1.33",
      "1.34",
      "1.36",
      "1.35"
    ],
    "correct": 3,
    "answer": "1.35",
    "solution": "Sum = 1.32 + 1.37 + 1.36 + 1.39 + 1.31 = 6.75\nAverage = 6.75 ÷ 5 = 1.35",
    "exam": "MTS - 23 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 390,
    "question": "In an NCC camp, the average weight was 72 kg. If 5 cadets having average weight 76 kg leave and 11 cadets of average weight 79 kg join the group, the average weight of the cadets in the group increases by 0.6 kg. The number of cadets, initially in the group was:",
    "options": [
      "91",
      "85",
      "89",
      "81"
    ],
    "correct": 2,
    "answer": "89",
    "solution": "Let n cadets. New total = 72n − 380 + 869 = 72n + 489\nNew count = n + 6, new average = 72.6\n72n + 489 = 72.6n + 435.6\n0.6n = 53.4, so n = 89",
    "exam": "MTS - 23 Oct 2024 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 391,
    "question": "Find the average of the numbers 1, −1, 0 and 2.",
    "options": [
      "4",
      "2",
      "0.5",
      "1.5"
    ],
    "correct": 2,
    "answer": "0.5",
    "solution": "Sum = 1 − 1 + 0 + 2 = 2\nAverage = 2 ÷ 4 = 0.5",
    "exam": "MTS - 23 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 392,
    "question": "The average score in the Mathematics exam of a class of 60 students is 52. A group of 8 boys with an average score of 40 left the class and another group of 10 boys with an average score of 43 joined the class. What is the new average score of the class? (correct to one decimal place)",
    "options": [
      "50.5",
      "53.9",
      "55.7",
      "52.1"
    ],
    "correct": 3,
    "answer": "52.1",
    "solution": "Old total = 60 × 52 = 3120\nNew total = 3120 − 320 + 430 = 3230\nNew count = 62\nAverage = 3230 ÷ 62 ≈ 52.1",
    "exam": "MTS - 23 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 393,
    "question": "The average of five numbers is 38. If one number is excluded, their average is 36. Find the excluded number.",
    "options": [
      "49",
      "41",
      "46",
      "38"
    ],
    "correct": 2,
    "answer": "46",
    "solution": "Total of 5 = 5 × 38 = 190\nTotal of 4 = 4 × 36 = 144\nExcluded number = 190 − 144 = 46",
    "exam": "MTS - 28 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 394,
    "question": "The average weight of 40 athletes and 5 trainers is 72 kg. When six more athletes of average weight 65 kg are included in the group, what is the average weight (in kg) of the group? (Rounded off to 2 decimal places)",
    "options": [
      "72.25",
      "71.18",
      "65.21",
      "69.37"
    ],
    "correct": 1,
    "answer": "71.18",
    "solution": "Old total = 45 × 72 = 3240 kg\nAdded = 6 × 65 = 390 kg\nNew average = 3630 ÷ 51 ≈ 71.18 kg",
    "exam": "MTS - 28 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 395,
    "question": "Find the average of all odd numbers between 10 and 30.",
    "options": [
      "40",
      "20",
      "10",
      "30"
    ],
    "correct": 1,
    "answer": "20",
    "solution": "Odd numbers are 11, 13, …, 29\nAverage = (11 + 29)/2 = 20",
    "exam": "MTS - 28 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 396,
    "question": "A family of seven minors and some adults has an average wheat consumption of 11.10 kg. The average consumption for minors is 5.5 kg per person, and for adults, it is 16 kg per person. Find the number of adults in the family.",
    "options": [
      "8",
      "10",
      "5",
      "6"
    ],
    "correct": 0,
    "answer": "8",
    "solution": "Let n adults\n7 × 5.5 + 16n = 11.1(7 + n)\n38.5 + 16n = 77.7 + 11.1n\n4.9n = 39.2, so n = 8",
    "exam": "MTS - 28 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 397,
    "question": "A batsman scores 152 runs in his 15th inning, which increases his average score by 5 runs. Find the average score per inning of the batsman after the 15th innings.",
    "options": [
      "85",
      "77",
      "41",
      "82"
    ],
    "correct": 3,
    "answer": "82",
    "solution": "Let the new average be x, old average x − 5\n14(x − 5) + 152 = 15x\nx = 152 − 70 = 82",
    "exam": "MTS - 28 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 398,
    "question": "The average weight of a family of five members (in kg) whose weights are 40 kg, 49 kg, 56 kg, 71 kg and 37 kg is:",
    "options": [
      "51.6",
      "52.6",
      "49.6",
      "50.6"
    ],
    "correct": 3,
    "answer": "50.6",
    "solution": "Sum = 40 + 49 + 56 + 71 + 37 = 253\nAverage = 253 ÷ 5 = 50.6 kg",
    "exam": "MTS - 28 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 399,
    "question": "The average weight of a family of five members (in kg) whose weights are 40 kg, 49 kg, 56 kg, 72 kg and 35 kg is:",
    "options": [
      "50.4",
      "52.4",
      "49.4",
      "51.4"
    ],
    "correct": 0,
    "answer": "50.4",
    "solution": "Sum = 40 + 49 + 56 + 72 + 35 = 252\nAverage = 252 ÷ 5 = 50.4 kg",
    "exam": "MTS - 28 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 400,
    "question": "The mean of five numbers is 55. If one of the numbers is excluded, the mean gets reduced by 5. Which of the following is the excluded number?",
    "options": [
      "75",
      "55",
      "65",
      "50"
    ],
    "correct": 0,
    "answer": "75",
    "solution": "Sum of 5 numbers = 5 × 55 = 275\nSum of remaining 4 = 4 × 50 = 200\nExcluded number = 275 − 200 = 75",
    "exam": "MTS - 28 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 401,
    "question": "The average weight of a family of five members (in kg) whose weights are 40 kg, 49 kg, 56 kg, 68 kg and 39 kg is:",
    "options": [
      "49.4",
      "51.4",
      "50.4",
      "52.4"
    ],
    "correct": 2,
    "answer": "50.4",
    "solution": "Sum = 40 + 49 + 56 + 68 + 39 = 252\nAverage = 252 ÷ 5 = 50.4 kg",
    "exam": "MTS - 28 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 402,
    "question": "The average weight of a family of five members (in kg) whose weights are 40 kg, 49 kg, 56 kg, 70 kg and 36 kg is:",
    "options": [
      "52.2",
      "50.2",
      "49.2",
      "51.2"
    ],
    "correct": 1,
    "answer": "50.2",
    "solution": "Sum = 40 + 49 + 56 + 70 + 36 = 251\nAverage = 251 ÷ 5 = 50.2 kg",
    "exam": "MTS - 29 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 403,
    "question": "Find the average of all the numbers between 21 and 70 which when divided by 3 leave the remainder 2.",
    "options": [
      "65.5",
      "45.5",
      "55.6",
      "55.4"
    ],
    "correct": 1,
    "answer": "45.5",
    "solution": "Numbers: 23, 26, 29, …, 68 (an arithmetic progression)\nAverage of an AP = (first + last) ÷ 2\n= (23 + 68) ÷ 2 = 45.5",
    "exam": "MTS - 29 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 404,
    "question": "The average weight of a family of five members (in kg) whose weights are 40 kg, 49 kg, 56 kg, 70 kg and 38 kg is:",
    "options": [
      "52.6",
      "51.6",
      "49.6",
      "50.6"
    ],
    "correct": 3,
    "answer": "50.6",
    "solution": "Sum = 40 + 49 + 56 + 70 + 38 = 253\nAverage = 253 ÷ 5 = 50.6 kg",
    "exam": "MTS - 29 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 405,
    "question": "The average of 7 numbers is 10.8. If the average of the first three is 10.5 and that of the last three is 11.4, find the value of the middle number.",
    "options": [
      "9.7",
      "9.8",
      "9.9",
      "9.5"
    ],
    "correct": 2,
    "answer": "9.9",
    "solution": "Total = 7 × 10.8 = 75.6\nFirst three = 31.5, last three = 34.2\nMiddle number = 75.6 − 31.5 − 34.2 = 9.9",
    "exam": "MTS - 29 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 406,
    "question": "The average of 11 consecutive numbers is 30. The smallest number among these is:",
    "options": [
      "18",
      "28",
      "25",
      "12"
    ],
    "correct": 2,
    "answer": "25",
    "solution": "For consecutive numbers the average is the middle (6th) number = 30.\nSmallest = 30 − 5 = 25",
    "exam": "MTS - 29 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 407,
    "question": "The average of 10 observations is 46. It was realised later that an observation was misread as 42 in place of 142. Find the correct average.",
    "options": [
      "45",
      "54",
      "65",
      "56"
    ],
    "correct": 3,
    "answer": "56",
    "solution": "Wrong total = 10 × 46 = 460\nCorrect total = 460 − 42 + 142 = 560\nCorrect average = 560 ÷ 10 = 56",
    "exam": "MTS - 29 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 408,
    "question": "The average age of 6 children and their father is 13 years, and this average is reduced by 4 years if the father is excluded. How old is the father?",
    "options": [
      "42 years",
      "37 years",
      "41 years",
      "38 years"
    ],
    "correct": 1,
    "answer": "37 years",
    "solution": "Total of 7 = 7 × 13 = 91\nTotal of 6 children = 6 × 9 = 54\nFather = 91 − 54 = 37 years",
    "exam": "MTS - 29 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 409,
    "question": "In the first 24 matches, a cricket player averages 60 runs. The overall average for all 32 matches is 80. Determine the average for the last 8 matches.",
    "options": [
      "130",
      "110",
      "140",
      "120"
    ],
    "correct": 2,
    "answer": "140",
    "solution": "Total for 32 matches = 32 × 80 = 2560\nFirst 24 matches = 24 × 60 = 1440\nLast 8 average = (2560 − 1440) ÷ 8 = 140",
    "exam": "MTS - 29 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 410,
    "question": "In a math exam, two students scored 95, six students scored 90, three students scored 80, and one student scored 50. What was the average score of the class?",
    "options": [
      "85",
      "78.75",
      "82",
      "96.25"
    ],
    "correct": 0,
    "answer": "85",
    "solution": "Total = 2×95 + 6×90 + 3×80 + 1×50 = 190 + 540 + 240 + 50 = 1020\nStudents = 12\nAverage = 1020 ÷ 12 = 85",
    "exam": "MTS - 29 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 411,
    "question": "S gets 78, 75, 68, 64 and 58 marks in Hindi, English, Chemistry, Physics and Mathematics, respectively. What are his average marks per subject?",
    "options": [
      "66.6",
      "68.6",
      "68.8",
      "66.8"
    ],
    "correct": 1,
    "answer": "68.6",
    "solution": "Total = 78 + 75 + 68 + 64 + 58 = 343\nAverage = 343 ÷ 5 = 68.6",
    "exam": "MTS - 30 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 412,
    "question": "In a group of 200 members, 45% are teenagers and the remaining are adults. The average weight of the whole group is 62 kg. If the average weight of teenagers is 56 kg, then the nearest integral value of the average weight of adults is ________.",
    "options": [
      "79 kg",
      "67 kg",
      "84 kg",
      "65 kg"
    ],
    "correct": 1,
    "answer": "67 kg",
    "solution": "Total weight = 200 × 62 = 12400 kg\nTeenagers: 90 × 56 = 5040 kg\nAdults: 110 members, weight 7360 kg\nAverage = 7360 ÷ 110 ≈ 66.9 ≈ 67 kg",
    "exam": "MTS - 30 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 413,
    "question": "The average of the first twelve multiples of 11 is:",
    "options": [
      "68.5",
      "70.5",
      "71.5",
      "69.5"
    ],
    "correct": 2,
    "answer": "71.5",
    "solution": "Average of 11, 22, …, 132 = 11 × average of 1 to 12\n= 11 × 6.5 = 71.5",
    "exam": "MTS - 30 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 414,
    "question": "What will be the average of all the odd numbers from 11 to 71 (both inclusive)?",
    "options": [
      "39",
      "41",
      "47",
      "31"
    ],
    "correct": 1,
    "answer": "41",
    "solution": "The odd numbers form an AP.\nAverage = (first + last) ÷ 2 = (11 + 71) ÷ 2 = 41",
    "exam": "MTS - 30 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 415,
    "question": "The average weight of 14 persons out of 16 persons is 75 kg. The total weight of the remaining two persons is 48 kg more than the average weight of all 16 persons. Find the average weight of the remaining two persons.",
    "options": [
      "54.6 kg",
      "48.6 kg",
      "60.6 kg",
      "66.6 kg"
    ],
    "correct": 2,
    "answer": "60.6 kg",
    "solution": "Let the average of all 16 be A; the two weigh A + 48 in total.\n16A = 14 × 75 + A + 48 → 15A = 1098 → A = 73.2\nTwo persons total = 121.2 kg\nTheir average = 60.6 kg",
    "exam": "MTS - 30 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 416,
    "question": "What will be the average of the odd numbers from 1 to 51, both inclusive?",
    "options": [
      "26",
      "26.5",
      "25",
      "24"
    ],
    "correct": 0,
    "answer": "26",
    "solution": "The odd numbers form an AP.\nAverage = (1 + 51) ÷ 2 = 26",
    "exam": "MTS - 30 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 417,
    "question": "The average of first 9 whole numbers is:",
    "options": [
      "4.5",
      "5",
      "3",
      "4"
    ],
    "correct": 3,
    "answer": "4",
    "solution": "First 9 whole numbers: 0, 1, 2, …, 8\nAverage = (0 + 8) ÷ 2 = 4",
    "exam": "MTS - 30 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 418,
    "question": "If the average of nine numbers is 360, then what is the sum of the nine numbers?",
    "options": [
      "3240",
      "1620",
      "3420",
      "40"
    ],
    "correct": 0,
    "answer": "3240",
    "solution": "Sum = average × count\nSum = 360 × 9 = 3240",
    "exam": "MTS - 30 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 419,
    "question": "The average monthly pocket money of Ram and Shyam is ₹2,460, Shyam and Manohar is ₹2,380 and Manohar and Ram is ₹2,760. Find the monthly pocket money of Ram alone.",
    "options": [
      "₹2,840",
      "₹2,048",
      "₹2,408",
      "₹2,480"
    ],
    "correct": 0,
    "answer": "₹2,840",
    "solution": "R + S = 4920, S + M = 4760, M + R = 5520\nAdding: 2(R + S + M) = 15200, so R + S + M = 7600\nR = 7600 − 4760 = ₹2,840",
    "exam": "MTS - 30 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 420,
    "question": "In Class I there are 12 students of average age 20 years, and in Class II there are 16 students of average age 23 years. What is the average age (approximately) of both the classes?",
    "options": [
      "17.6 years",
      "20.7 years",
      "21.7 years",
      "15.3 years"
    ],
    "correct": 2,
    "answer": "21.7 years",
    "solution": "Total age = 12 × 20 + 16 × 23 = 240 + 368 = 608\nAverage = 608 ÷ 28 ≈ 21.7 years",
    "exam": "MTS - 30 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 421,
    "question": "Two sections A and B of class VIII consist of 42 and 38 students, respectively. If the average marks of section A is 400 and that of section B is 320, find the average marks of the whole class.",
    "options": [
      "360",
      "310",
      "362",
      "576"
    ],
    "correct": 2,
    "answer": "362",
    "solution": "Total = 42 × 400 + 38 × 320 = 16800 + 12160 = 28960\nAverage = 28960 ÷ 80 = 362",
    "exam": "MTS - 30 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 422,
    "question": "In a 100-marks test, the average of marks scored by 50 students was found to be 65. Later on, it was discovered that a score of 88 was misread as 68. Find the correct average.",
    "options": [
      "65.60",
      "65.40",
      "65.70",
      "65.50"
    ],
    "correct": 1,
    "answer": "65.40",
    "solution": "Total rises by 88 − 68 = 20\nAverage rises by 20 ÷ 50 = 0.4\nCorrect average = 65.40",
    "exam": "MTS - 30 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 423,
    "question": "The average monthly expenditure of a family was ₹8,600 during the first three months, ₹9,750 during the next four months and ₹9,920 during the last five months of a year. If the total savings during the year was ₹65,300, the average monthly income (in ₹) of the family was:",
    "options": [
      "14,597",
      "15,794",
      "15,479",
      "14,975"
    ],
    "correct": 3,
    "answer": "14,975",
    "solution": "Expenditure = 3 × 8600 + 4 × 9750 + 5 × 9920 = 25800 + 39000 + 49600 = 114400\nIncome = 114400 + 65300 = 179700\nMonthly average = 179700 ÷ 12 = ₹14,975",
    "exam": "MTS - 30 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 424,
    "question": "The average monthly income of A and B is ₹3,590. The average monthly income of B and C is ₹4,250. The average monthly income of A and C is ₹6,500. What is the monthly income of C?",
    "options": [
      "₹7,545",
      "₹6,984",
      "₹8,190",
      "₹7,160"
    ],
    "correct": 3,
    "answer": "₹7,160",
    "solution": "A + B = 7180, B + C = 8500, A + C = 13000\nA + B + C = 28680 ÷ 2 = 14340\nC = 14340 − 7180 = ₹7,160",
    "exam": "MTS - 30 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 425,
    "question": "The mean (rounded off to two decimal places) of the first 6 odd prime numbers is:",
    "options": [
      "10.71",
      "8.61",
      "7.93",
      "9.33"
    ],
    "correct": 3,
    "answer": "9.33",
    "solution": "First 6 odd primes: 3, 5, 7, 11, 13, 17\nSum = 56\nMean = 56 ÷ 6 ≈ 9.33",
    "exam": "MTS - 30 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 426,
    "question": "The average of the sales of an electronics shop in the years 1991, 1992, 1993 and 1994 is 2000, and that for the years 1992, 1993, 1994 and 1995 is 2200. If the sales in 1995 are 1800, find the sales in 1991.",
    "options": [
      "1200",
      "500",
      "800",
      "1000"
    ],
    "correct": 3,
    "answer": "1000",
    "solution": "S91 + (92 to 94) = 8000\n(92 to 94) + S95 = 8800\nS95 − S91 = 800, so S91 = 1800 − 800 = 1000",
    "exam": "MTS - 30 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 427,
    "question": "In the first 5 overs of a T-20 international cricket match, the run rate was only 5.6. What should be the run rate (approximately) in the remaining 15 overs to reach a target of 185 runs?",
    "options": [
      "9.55",
      "10.25",
      "10.46",
      "11.15"
    ],
    "correct": 2,
    "answer": "10.46",
    "solution": "Runs in 5 overs = 5 × 5.6 = 28\nRuns needed = 185 − 28 = 157\nRequired rate = 157 ÷ 15 ≈ 10.46",
    "exam": "MTS - 30 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 428,
    "question": "In a mock test conducted by a coaching institute, 20 students scored an average of 75% marks and the remaining 15 students scored an average of 54% marks. Find the average score.",
    "options": [
      "66%",
      "62%",
      "63%",
      "67%"
    ],
    "correct": 0,
    "answer": "66%",
    "solution": "Total = 20 × 75 + 15 × 54 = 1500 + 810 = 2310\nAverage = 2310 ÷ 35 = 66%",
    "exam": "MTS - 30 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 429,
    "question": "The average weight of a family of five members (in kg) whose weights are 40 kg, 49 kg, 56 kg, 68 kg and 35 kg is:",
    "options": [
      "48.6",
      "51.6",
      "50.6",
      "49.6"
    ],
    "correct": 3,
    "answer": "49.6",
    "solution": "Sum = 40 + 49 + 56 + 68 + 35 = 248\nAverage = 248 ÷ 5 = 49.6 kg",
    "exam": "MTS - 30 Sep 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 430,
    "question": "The average of the numbers 253, 245, 325, 120 and 115 + 2K is 212. Find the average of the numbers 353, 354, 225, 220 and 110 + 3K.",
    "options": [
      "253",
      "250",
      "251",
      "252"
    ],
    "correct": 0,
    "answer": "253",
    "solution": "Sum = 5 × 212 = 1060\n253 + 245 + 325 + 120 + 115 + 2K = 1058 + 2K = 1060, so K = 1\nSecond set: 353 + 354 + 225 + 220 + 113 = 1265\nAverage = 1265 ÷ 5 = 253",
    "exam": "MTS - 30 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 431,
    "question": "The average weight of a class of 115 students is 52.4 kg. If the average weight of the 63 boys is 60 kg, then find the average weight (in kg) of the girls in the class. (Rounded off to one decimal place)",
    "options": [
      "47.6",
      "43.2",
      "45.5",
      "41.8"
    ],
    "correct": 1,
    "answer": "43.2",
    "solution": "Class total = 115 × 52.4 = 6026\nBoys' total = 63 × 60 = 3780\nGirls = 52, total 2246\nAverage = 2246 ÷ 52 ≈ 43.2 kg",
    "exam": "MTS - 30 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 432,
    "question": "The average score obtained by 64 boys and a certain number of girls in a test is 59.15, while the average score obtained by the boys is 55.25. If the average score of the girls is 68.75, then how many girls appeared for the test?",
    "options": [
      "25",
      "28",
      "27",
      "26"
    ],
    "correct": 3,
    "answer": "26",
    "solution": "Boys' shortfall = 64 × (59.15 − 55.25) = 64 × 3.9 = 249.6\nGirls' excess per head = 68.75 − 59.15 = 9.6\nGirls = 249.6 ÷ 9.6 = 26",
    "exam": "MTS - 30 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 433,
    "question": "The average weight of a family of five members (in kg) whose weights are 40 kg, 49 kg, 56 kg, 67 kg and 35 kg is:",
    "options": [
      "49.4",
      "51.4",
      "48.4",
      "50.4"
    ],
    "correct": 0,
    "answer": "49.4",
    "solution": "Sum = 40 + 49 + 56 + 67 + 35 = 247\nAverage = 247 ÷ 5 = 49.4 kg",
    "exam": "MTS - 4 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 434,
    "question": "The average weight of a family of five members (in kg) whose weights are 40 kg, 49 kg, 56 kg, 66 kg and 39 kg is:",
    "options": [
      "51",
      "50",
      "49",
      "52"
    ],
    "correct": 1,
    "answer": "50",
    "solution": "Sum = 40 + 49 + 56 + 66 + 39 = 250\nAverage = 250 ÷ 5 = 50 kg",
    "exam": "MTS - 4 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 435,
    "question": "The average of nine numbers is 6. When three new numbers are included, the average of the twelve numbers becomes 7.5. The average of the three new numbers is:",
    "options": [
      "12",
      "12.5",
      "8",
      "11.5"
    ],
    "correct": 0,
    "answer": "12",
    "solution": "Sum of 12 = 12 × 7.5 = 90; sum of 9 = 54\nSum of new 3 = 36\nAverage = 36 ÷ 3 = 12",
    "exam": "MTS - 4 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 436,
    "question": "The salary of T in January, February and March is ₹15,000 per month. His salary in July, August, September, October, November and December is ₹30,000 per month. His average salary per month for the year is ₹27,000. What is his salary (in ₹) in April, May and June per month?",
    "options": [
      "33000",
      "28000",
      "31000",
      "25000"
    ],
    "correct": 0,
    "answer": "33000",
    "solution": "Year total = 12 × 27000 = 3,24,000\nKnown = 3 × 15000 + 6 × 30000 = 2,25,000\nApril to June total = 99,000\nPer month = 33,000",
    "exam": "MTS - 4 Nov 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 437,
    "question": "The average weight of a family of five members (in kg) whose weights are 40 kg, 49 kg, 56 kg, 69 kg and 35 kg is:",
    "options": [
      "50.8",
      "49.8",
      "48.8",
      "51.8"
    ],
    "correct": 1,
    "answer": "49.8",
    "solution": "Sum = 40 + 49 + 56 + 69 + 35 = 249\nAverage = 249 ÷ 5 = 49.8 kg",
    "exam": "MTS - 4 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 438,
    "question": "In a school, class 11th has three sections A, B and C. There are 30 students in Section A, 36 students in Section B, and 40 students in Section C. The average marks scored by the students in Section A, Section B and Section C in the Mathematics annual exam are 90, 85 and 70, respectively. Find the average marks scored by the whole class, correct to two places of decimals.",
    "options": [
      "58.70",
      "80.57",
      "80.75",
      "58.07"
    ],
    "correct": 2,
    "answer": "80.75",
    "solution": "Total = 30 × 90 + 36 × 85 + 40 × 70 = 2700 + 3060 + 2800 = 8560\nStudents = 106\nAverage = 8560 ÷ 106 ≈ 80.75",
    "exam": "MTS - 4 Nov 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 439,
    "question": "The marks obtained by A in Mathematics, English and Biology are 71 out of 100, 82 out of 150 and 177 out of 200, respectively. What is the average score?",
    "options": [
      "11/15",
      "11/16",
      "12/13",
      "13/21"
    ],
    "correct": 0,
    "answer": "11/15",
    "solution": "Total marks obtained = 71 + 82 + 177 = 330\nTotal maximum marks = 100 + 150 + 200 = 450\nAverage score = 330/450 = 11/15",
    "exam": "MTS - 4 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 440,
    "question": "In an examination, the average score of a student was 71.9. If the student would have got 28 more marks in English, 22 more marks in Mathematics, 16 more marks in Computer Science, 14 more marks in History, 10 less marks in Hindi, and retained the same marks in other subjects, then the average score would have been 80.65. How many subjects were there in the examination?",
    "options": [
      "8",
      "7",
      "6",
      "9"
    ],
    "correct": 0,
    "answer": "8",
    "solution": "Net change in total = 28 + 22 + 16 + 14 − 10 = 70\nChange in average = 80.65 − 71.9 = 8.75\nNumber of subjects = 70/8.75 = 8",
    "exam": "MTS - 4 Nov 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 441,
    "question": "The average weight of X, Y and Z is 67 kg. The average weight of X and Y is 64 kg and that of Y and Z is 52 kg. The weight of Y (in kg) is:",
    "options": [
      "28",
      "31",
      "33",
      "30"
    ],
    "correct": 1,
    "answer": "31",
    "solution": "X + Y + Z = 201, X + Y = 128, Y + Z = 104\nY = 128 + 104 − 201 = 31 kg",
    "exam": "MTS - 4 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 442,
    "question": "A class of 42 students took a Physics test. 18 students had an average score of 95. The other students had an average score of 73. What is the average score (rounded off to one decimal place) of the whole class?",
    "options": [
      "82.4",
      "79.6",
      "90.7",
      "86.1"
    ],
    "correct": 0,
    "answer": "82.4",
    "solution": "Total = 18 × 95 + 24 × 73 = 1710 + 1752 = 3462\nAverage = 3462/42 ≈ 82.4",
    "exam": "MTS - 5 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 443,
    "question": "The average of 8 numbers 127, 432, p, 89, q, 99, 842 and 76 is 221 and the numbers p and q are two-digit numbers. If the units digit of p is one less than that of q and tens digit of q is one less than that of p, then the sum of the digits of p is:",
    "options": [
      "14",
      "13",
      "11",
      "12"
    ],
    "correct": 2,
    "answer": "11",
    "solution": "Total = 8 × 221 = 1768; known numbers sum to 1665, so p + q = 103\nq has tens digit 1 less and units digit 1 more than p, so q = p − 10 + 1 = p − 9\n2p − 9 = 103 so p = 56 (and q = 47)\nSum of digits of p = 5 + 6 = 11",
    "exam": "MTS - 5 Nov 2024 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 444,
    "question": "The average weight of 5 persons sitting in a boat is 28 kg. If the average weight of the boat and the persons sitting in the boat is 56 kg, what is the weight of the boat?",
    "options": [
      "196 kg",
      "232 kg",
      "122 kg",
      "242 kg"
    ],
    "correct": 0,
    "answer": "196 kg",
    "solution": "Persons total = 5 × 28 = 140 kg\nBoat + persons = 6 × 56 = 336 kg\nBoat = 336 − 140 = 196 kg",
    "exam": "MTS - 5 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 445,
    "question": "The average of all the numbers between 8 and 68 that are divisible by 9 is:",
    "options": [
      "33",
      "40.5",
      "36",
      "31.5"
    ],
    "correct": 2,
    "answer": "36",
    "solution": "Numbers: 9, 18, 27, ..., 63 (an arithmetic series)\nAverage = (9 + 63)/2 = 36",
    "exam": "MTS - 5 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 446,
    "question": "What is the difference between the average of prime numbers between 30 and 50 and the average of multiples of 3 between 20 and 50?",
    "options": [
      "2.6",
      "4.5",
      "5.3",
      "3.2"
    ],
    "correct": 2,
    "answer": "5.3",
    "solution": "Primes: 31, 37, 41, 43, 47; average = 199/5 = 39.8\nMultiples of 3: 21 to 48; average = (21 + 48)/2 = 34.5\nDifference = 39.8 − 34.5 = 5.3",
    "exam": "MTS - 5 Nov 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 447,
    "question": "The monthly incomes of Selva for 3 months of a year are ₹19,500, ₹21,500 and ₹22,000. What is Selva's average income per month for these 3 months?",
    "options": [
      "₹21,500",
      "₹21,000",
      "₹20,500",
      "₹20,000"
    ],
    "correct": 1,
    "answer": "₹21,000",
    "solution": "Total = 19500 + 21500 + 22000 = ₹63,000\nAverage = 63000/3 = ₹21,000",
    "exam": "MTS - 5 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 448,
    "question": "Find the average of the first 10 natural numbers.",
    "options": [
      "5.5",
      "55.5",
      "50",
      "50.5"
    ],
    "correct": 0,
    "answer": "5.5",
    "solution": "Sum = 10 × 11/2 = 55\nAverage = 55/10 = 5.5",
    "exam": "MTS - 5 Nov 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 449,
    "question": "In a factory, the average monthly salary of 25 unskilled workers is ₹11,950, that of 20 mechanics is ₹24,000 and that of 5 supervisors is ₹35,000. The average monthly salary of all the employees is:",
    "options": [
      "₹19,225",
      "₹19,075",
      "₹19,055",
      "₹19,180"
    ],
    "correct": 1,
    "answer": "₹19,075",
    "solution": "Total = 25 × 11950 + 20 × 24000 + 5 × 35000\n= 298750 + 480000 + 175000 = 953750\nAverage = 953750/50 = ₹19,075",
    "exam": "MTS - 5 Nov 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 450,
    "question": "A library has an average number of 768 visitors on Monday, and 258 visitors on other days. Find the average number of visitors per day in a month of 30 days, beginning with Tuesday.",
    "options": [
      "236",
      "263",
      "326",
      "362"
    ],
    "correct": 2,
    "answer": "326",
    "solution": "Starting Tuesday, Mondays fall on days 7, 14, 21, 28: 4 Mondays\nTotal = 4 × 768 + 26 × 258 = 3072 + 6708 = 9780\nAverage = 9780/30 = 326",
    "exam": "MTS - 5 Nov 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 451,
    "question": "The average age of 12 men is increased by 6 years when three of them, whose ages are 36, 40 and 44 years, are replaced by 3 persons. What is the average age of the 3 persons?",
    "options": [
      "64 years",
      "50 years",
      "58 years",
      "67 years"
    ],
    "correct": 0,
    "answer": "64 years",
    "solution": "Total increase = 12 × 6 = 72 years\nAges removed = 36 + 40 + 44 = 120\nNew persons total = 120 + 72 = 192, average = 64 years",
    "exam": "MTS - 7 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 452,
    "question": "The average age of a group of 32 women is 60 years and that of another group of 40 men is 33 years. The average age of the two groups mixed together is:",
    "options": [
      "46.5 years",
      "48 years",
      "45 years",
      "42 years"
    ],
    "correct": 2,
    "answer": "45 years",
    "solution": "Total age = 32 × 60 + 40 × 33 = 1920 + 1320 = 3240\nAverage = 3240/72 = 45 years",
    "exam": "MTS - 7 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 453,
    "question": "The average weight of a family of five members (in kg) whose weights are 40 kg, 49 kg, 56 kg, 67 kg and 36 kg is:",
    "options": [
      "51.6",
      "48.6",
      "49.6",
      "50.6"
    ],
    "correct": 2,
    "answer": "49.6",
    "solution": "Total = 40 + 49 + 56 + 67 + 36 = 248 kg\nAverage = 248/5 = 49.6 kg",
    "exam": "MTS - 7 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 454,
    "question": "The average weight of a family of five members (in kg) whose weights are 40 kg, 49 kg, 56 kg, 66 kg and 35 kg is:",
    "options": [
      "50.2",
      "49.2",
      "51.2",
      "48.2"
    ],
    "correct": 1,
    "answer": "49.2",
    "solution": "Total = 40 + 49 + 56 + 66 + 35 = 246 kg\nAverage = 246/5 = 49.2 kg",
    "exam": "MTS - 7 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 455,
    "question": "The average of seven consecutive numbers is 95. Find the middle number in the series of seven consecutive numbers.",
    "options": [
      "98",
      "95",
      "92",
      "96"
    ],
    "correct": 1,
    "answer": "95",
    "solution": "For consecutive numbers the average equals the middle term\nMiddle number = 95",
    "exam": "MTS - 7 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 456,
    "question": "The average weight of a family of five members (in kg) whose weights are 40 kg, 49 kg, 56 kg, 66 kg and 37 kg is:",
    "options": [
      "49.6",
      "48.6",
      "50.6",
      "51.6"
    ],
    "correct": 0,
    "answer": "49.6",
    "solution": "Sum = 40 + 49 + 56 + 66 + 37 = 248\nAverage = 248 ÷ 5 = 49.6 kg",
    "exam": "MTS - 7 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 457,
    "question": "The mean of the first 8 odd natural numbers is:",
    "options": [
      "5",
      "6",
      "8",
      "7"
    ],
    "correct": 2,
    "answer": "8",
    "solution": "Sum of first n odd numbers = n² = 64\nMean = 64 ÷ 8 = 8",
    "exam": "MTS - 7 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 458,
    "question": "The average age of 11 players of a cricket team is increased by 2 months, when two of them aged 20 years and 21 years, respectively, are replaced by two new players. Find the average age of the two new players (in years).",
    "options": [
      "21 5/12",
      "20 1/2",
      "18 5/12",
      "18 1/4"
    ],
    "correct": 0,
    "answer": "21 5/12",
    "solution": "Total age rises by 11 × 2 = 22 months = 1 10/12 years\nNew players' total = 20 + 21 + 1 10/12 = 42 10/12 years\nAverage = 42 10/12 ÷ 2 = 21 5/12 years",
    "exam": "MTS - 8 Oct 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 459,
    "question": "The average of the first six multiples of 7 is:",
    "options": [
      "25.1",
      "23.2",
      "24.5",
      "22.4"
    ],
    "correct": 2,
    "answer": "24.5",
    "solution": "Average of 1 to 6 = 3.5\nAverage of first six multiples of 7 = 7 × 3.5 = 24.5",
    "exam": "MTS - 8 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 460,
    "question": "The average weight of a family of five members (in kg) whose weights are 40 kg, 49 kg, 56 kg, 70 kg and 39 kg is:",
    "options": [
      "52.8",
      "49.8",
      "51.8",
      "50.8"
    ],
    "correct": 3,
    "answer": "50.8",
    "solution": "Sum = 40 + 49 + 56 + 70 + 39 = 254\nAverage = 254 ÷ 5 = 50.8 kg",
    "exam": "MTS - 8 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 461,
    "question": "The average weight of a family of five members (in kg) whose weights are 40 kg, 49 kg, 56 kg, 70 kg and 35 kg is:",
    "options": [
      "51",
      "52",
      "49",
      "50"
    ],
    "correct": 3,
    "answer": "50",
    "solution": "Sum = 40 + 49 + 56 + 70 + 35 = 250\nAverage = 250 ÷ 5 = 50 kg",
    "exam": "MTS - 8 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 462,
    "question": "The average weight of three friends Ram, Ramesh and Shyam is 76 kg. Somesh joins them and the average weight of the four friends becomes 74 kg. If Mohan, whose weight is 2 kg more than that of Somesh replaces Ramesh, the average weight of Ram, Shyam, Somesh and Mohan becomes 68 kg. Find the weight of Ramesh.",
    "options": [
      "84 kg",
      "89 kg",
      "94 kg",
      "75 kg"
    ],
    "correct": 2,
    "answer": "94 kg",
    "solution": "Ram + Ramesh + Shyam = 228; with Somesh = 296, so Somesh = 68, Mohan = 70\nRam + Shyam + Somesh + Mohan = 272, so Ram + Shyam = 272 − 138 = 134\nRamesh = 228 − 134 = 94 kg",
    "exam": "MTS - 8 Oct 2024 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 463,
    "question": "A tunnel elevator can carry a maximum of 15 passengers with an average weight of 81 kg. However, four persons beyond the maximum capacity entered the elevator, resulting in an average weight of 82 kg and causing it to be overloaded. Find the average weight (in kg) of the additional four persons.",
    "options": [
      "85.75",
      "90.41",
      "102.37",
      "100"
    ],
    "correct": 0,
    "answer": "85.75",
    "solution": "Total of 19 persons = 19 × 82 = 1558\nTotal of 15 persons = 15 × 81 = 1215\nFour persons = 343, average = 343 ÷ 4 = 85.75 kg",
    "exam": "MTS - 8 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 464,
    "question": "The average weight of a family of five members (in kg) whose weights are 40 kg, 49 kg, 56 kg, 65 kg and 38 kg is:",
    "options": [
      "50.6",
      "48.6",
      "51.6",
      "49.6"
    ],
    "correct": 3,
    "answer": "49.6",
    "solution": "Sum = 40 + 49 + 56 + 65 + 38 = 248\nAverage = 248 ÷ 5 = 49.6 kg",
    "exam": "MTS - 8 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 465,
    "question": "There are 40 students in a class. Their average weight is 60 kg. Two students left the class. Then the average weight is reduced by 500 g. Find the weight of the two students who left the class (in kg).",
    "options": [
      "139",
      "129",
      "130",
      "140"
    ],
    "correct": 0,
    "answer": "139",
    "solution": "Total of 40 = 40 × 60 = 2400 kg\nTotal of 38 = 38 × 59.5 = 2261 kg\nTwo students = 2400 − 2261 = 139 kg",
    "exam": "MTS - 8 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 466,
    "question": "The average weight of a family of five members (in kg) whose weights are 40 kg, 49 kg, 56 kg, 66 kg and 38 kg is:",
    "options": [
      "50.8",
      "49.8",
      "51.8",
      "48.8"
    ],
    "correct": 1,
    "answer": "49.8",
    "solution": "Sum = 40 + 49 + 56 + 66 + 38 = 249\nAverage = 249 ÷ 5 = 49.8 kg",
    "exam": "MTS - 8 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 467,
    "question": "The mean of marks secured by 3 students in grade A of class XI is 83, that of 4 students of grade B is 76 and that of 5 students of grade C is 85. What will be the mean of marks of the students of three grades of Class XI?",
    "options": [
      "80.5",
      "81",
      "80",
      "81.5"
    ],
    "correct": 3,
    "answer": "81.5",
    "solution": "Total = 3 × 83 + 4 × 76 + 5 × 85 = 249 + 304 + 425 = 978\nStudents = 12\nMean = 978 ÷ 12 = 81.5",
    "exam": "MTS - 8 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 468,
    "question": "The average weight of a family of five members (in kg) whose weights are 40 kg, 49 kg, 56 kg, 71 kg and 39 kg is:",
    "options": [
      "51",
      "53",
      "52",
      "50"
    ],
    "correct": 0,
    "answer": "51",
    "solution": "Sum = 40 + 49 + 56 + 71 + 39 = 255\nAverage = 255 ÷ 5 = 51 kg",
    "exam": "MTS - 9 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 469,
    "question": "The average of four girls' age is 12 years. The ages of three of them are 7, 12 and 13 years. Find the age of the fourth girl.",
    "options": [
      "16 years",
      "14 years",
      "17 years",
      "15 years"
    ],
    "correct": 0,
    "answer": "16 years",
    "solution": "Total age = 4 × 12 = 48\nThree girls = 7 + 12 + 13 = 32\nFourth girl = 48 − 32 = 16 years",
    "exam": "MTS - 9 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 470,
    "question": "The average weight of a family of five members (in kg) whose weights are 40 kg, 49 kg, 56 kg, 69 kg and 37 kg is:",
    "options": [
      "49.2",
      "51.2",
      "52.2",
      "50.2"
    ],
    "correct": 3,
    "answer": "50.2",
    "solution": "Sum = 40 + 49 + 56 + 69 + 37 = 251\nAverage = 251 ÷ 5 = 50.2 kg",
    "exam": "MTS - 9 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 471,
    "question": "Akash, Ajay, Sonia, Anju and Rohit are in a group. The average marks scored by their group is 27. Akash left the group and now the average of the remaining students is 24. How many marks did Akash score?",
    "options": [
      "39",
      "35",
      "32",
      "15"
    ],
    "correct": 0,
    "answer": "39",
    "solution": "Total of 5 = 5 × 27 = 135\nTotal of 4 = 4 × 24 = 96\nAkash = 135 − 96 = 39",
    "exam": "MTS - 9 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 472,
    "question": "The average weight of a family of 8 members is 56 kg. The grandfather and the grandmother came to visit the family. Now, the average weight of 10 members of the family is 64 kg. Find the average weight (in kg) of the grandparents.",
    "options": [
      "96",
      "90",
      "92",
      "94"
    ],
    "correct": 0,
    "answer": "96",
    "solution": "Total of 10 = 640, total of 8 = 448\nGrandparents = 640 − 448 = 192\nAverage = 192 ÷ 2 = 96 kg",
    "exam": "MTS - 9 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 473,
    "question": "For 8 innings, a cricketer has an average of 68 runs. In the ninth inning, he scores 220 runs. His average score increased by (rounded off to the nearest whole number):",
    "options": [
      "61",
      "17",
      "23",
      "85"
    ],
    "correct": 1,
    "answer": "17",
    "solution": "Total after 8 innings = 8 × 68 = 544\nTotal after 9 innings = 544 + 220 = 764\nNew average = 764 ÷ 9 ≈ 84.89\nIncrease = 84.89 − 68 ≈ 16.89 ≈ 17",
    "exam": "MTS - 9 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 474,
    "question": "A dozen oranges cost ₹96, 2 dozen apples cost ₹240 and 4 pineapples cost ₹180. What is the average cost (in ₹) per piece?",
    "options": [
      "12.9",
      "12.6",
      "16.2",
      "19.2"
    ],
    "correct": 0,
    "answer": "12.9",
    "solution": "Total pieces = 12 + 24 + 4 = 40\nTotal cost = 96 + 240 + 180 = ₹516\nAverage = 516 ÷ 40 = ₹12.9",
    "exam": "MTS - 9 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 475,
    "question": "The average weight of a family of five members (in kg) whose weights are 40 kg, 49 kg, 56 kg, 65 kg and 37 kg is:",
    "options": [
      "51.4",
      "50.4",
      "48.4",
      "49.4"
    ],
    "correct": 3,
    "answer": "49.4",
    "solution": "Sum = 40 + 49 + 56 + 65 + 37 = 247\nAverage = 247 ÷ 5 = 49.4 kg",
    "exam": "MTS - 9 Oct 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 476,
    "question": "There are 15 students in a class. Their average weight is 40 kg. When one student leaves the class, the average weight is 39.5 kg. What is the weight of the student who left the class (where kg means kilogram)?",
    "options": [
      "47 kg",
      "42 kg",
      "52 kg",
      "48 kg"
    ],
    "correct": 0,
    "answer": "47 kg",
    "solution": "Total weight = 15 × 40 = 600 kg\nRemaining 14 students = 14 × 39.5 = 553 kg\nStudent who left = 600 − 553 = 47 kg",
    "exam": "CGL - 21 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 477,
    "question": "College P has 180 students scoring average marks of 88 and college Q has 320 students scoring average marks of 72. Find the average marks of both the colleges together.",
    "options": [
      "82.00",
      "75.25",
      "77.76",
      "80.00"
    ],
    "correct": 2,
    "answer": "77.76",
    "solution": "Total marks = 180 × 88 + 320 × 72 = 15840 + 23040 = 38880\nTotal students = 500\nAverage = 38880/500 = 77.76",
    "exam": "CGL - 21 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 478,
    "question": "During a school excursion each student of junior school was charged ₹325 and each student of senior school was charged ₹400. If there were 80 students from junior school and the combined average amount charged per student was ₹352, then how many students from senior school went for the excursion?",
    "options": [
      "55",
      "45",
      "50",
      "40"
    ],
    "correct": 1,
    "answer": "45",
    "solution": "Let n senior students\n80 × 325 + 400n = 352(80 + n)\n26000 + 400n = 28160 + 352n\n48n = 2160 → n = 45",
    "exam": "CGL - 24 Jul 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 479,
    "question": "In a class of 60 students, 20 are girls. The average weight of the boys in the class is 40 kg, while that of all the girls is 35 kg. What is the average weight (in kg) of the entire class (correct to two decimal places)?",
    "options": [
      "36.67",
      "38.33",
      "33.33",
      "40.67"
    ],
    "correct": 1,
    "answer": "38.33",
    "solution": "Boys = 40, total weight = 40 × 40 = 1600 kg\nGirls total = 20 × 35 = 700 kg\nAverage = 2300/60 ≈ 38.33 kg",
    "exam": "CGL - 24 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 480,
    "question": "In an examination a candidate had to sit for three papers A, B, and C. The candidate secured 75% marks in Paper A, 80% marks in Paper B, and 60% marks in Paper C. If the weightage assigned to Papers A, B, and C were 40%, 50% and 10%, respectively, then find the weighted percentage of marks obtained by the candidate, when all the three papers were taken together.",
    "options": [
      "77%",
      "74%",
      "72%",
      "76%"
    ],
    "correct": 3,
    "answer": "76%",
    "solution": "Weighted % = 0.4 × 75 + 0.5 × 80 + 0.1 × 60\n= 30 + 40 + 6 = 76%",
    "exam": "CGL - 24 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 481,
    "question": "Ram has an average score of 65 runs in 19 innings in cricket matches. Find out how many runs are to be scored by him in the 20th innings to raise the average score to 67.",
    "options": [
      "135",
      "105",
      "115",
      "195"
    ],
    "correct": 1,
    "answer": "105",
    "solution": "Total after 19 innings = 65 × 19 = 1235\nNeeded total after 20 innings = 67 × 20 = 1340\nRuns in 20th innings = 1340 − 1235 = 105",
    "exam": "CGL - 25 Jul 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 482,
    "question": "In a class of 60 students, there are 35 boys. The average weight of boys is 42 kg and the average weight of the full class is 46.5 kg. Find the average weight of girls in the class.",
    "options": [
      "48.7 kg",
      "49.7 kg",
      "52.8 kg",
      "56.7 kg"
    ],
    "correct": 2,
    "answer": "52.8 kg",
    "solution": "Total weight = 60 × 46.5 = 2790 kg; boys = 35 × 42 = 1470 kg.\nGirls (25) total = 1320 kg.\nAverage = 1320 ÷ 25 = 52.8 kg.",
    "exam": "CGL - 26 Jul 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 483,
    "question": "In an examination of 7 papers of 100 marks each, there were 3 mathematics papers, 2 English papers and 2 Hindi papers. D gets average marks of 45, 55 and 60 in mathematics, English and Hindi, respectively. What are the average marks per paper?",
    "options": [
      "56.5",
      "52.1",
      "55.6",
      "54.1"
    ],
    "correct": 1,
    "answer": "52.1",
    "solution": "Total = 3 × 45 + 2 × 55 + 2 × 60 = 135 + 110 + 120 = 365.\nAverage = 365 ÷ 7 ≈ 52.1.",
    "exam": "CGL - 26 Jul 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 484,
    "question": "The average of all prime numbers between 32 and 69 is:",
    "options": [
      "52.5",
      "60",
      "51",
      "56.5"
    ],
    "correct": 2,
    "answer": "51",
    "solution": "Primes: 37, 41, 43, 47, 53, 59, 61, 67 (8 numbers)\nSum = 408\nAverage = 408 ÷ 8 = 51",
    "exam": "CGL - 27 Jul 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 485,
    "question": "A man bought 13 chairs at ₹150 each and 15 chairs at ₹130 each. The average price of a chair (to the nearest rupee) is:",
    "options": [
      "₹130",
      "₹145",
      "₹142",
      "₹139"
    ],
    "correct": 3,
    "answer": "₹139",
    "solution": "Total cost = 13 × 150 + 15 × 130 = 1950 + 1950 = ₹3,900\nAverage = 3900 ÷ 28 ≈ 139.3 ≈ ₹139",
    "exam": "CHSL - 10 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 486,
    "question": "Average of the height of 286 students of a school is 50 unit. If the average of the height of the boys is 53 unit and the average of the height of the girls is 31 unit, then what will be the ratio of the total height of boys and the total height of girls respectively?",
    "options": [
      "1004 : 91",
      "530 : 31",
      "1007 : 93",
      "1111 : 62"
    ],
    "correct": 2,
    "answer": "1007 : 93",
    "solution": "Total height = 286 × 50 = 14300\nLet boys = b: 53b + 31(286 − b) = 14300 → 22b = 5434 → b = 247, girls = 39\nBoys' total = 13091, girls' total = 1209\nRatio = 13091 : 1209 = 1007 : 93",
    "exam": "CHSL - 10 Mar 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 487,
    "question": "If in the sales department of a company, the average salary per employee is Rs.350, average salary of 10 senior employees is Rs.450 per employee and average salary of remaining staff is Rs.250 per employee, then what is the total number of employees working in the sales department?",
    "options": [
      "30",
      "20",
      "15",
      "25"
    ],
    "correct": 1,
    "answer": "20",
    "solution": "Let remaining staff = n\n10 × 450 + 250n = 350(10 + n)\n4500 + 250n = 3500 + 350n → n = 10\nTotal = 20",
    "exam": "CHSL - 10 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 488,
    "question": "Out of 5 subjects, Rakesh's average marks in the first 3 subjects were 75 and his average marks in the last 3 subjects were 82. If his marks in the third subject were 66, what were his average marks in all 5 subjects?",
    "options": [
      "80",
      "76",
      "81",
      "84"
    ],
    "correct": 2,
    "answer": "81",
    "solution": "First 3 total = 225, last 3 total = 246\nThe third subject is counted twice: total = 225 + 246 − 66 = 405\nAverage = 405 ÷ 5 = 81",
    "exam": "CHSL - 10 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 489,
    "question": "The average of 17 consecutive natural numbers is 41. What is the smallest of these numbers?",
    "options": [
      "35",
      "33",
      "29",
      "27"
    ],
    "correct": 1,
    "answer": "33",
    "solution": "For consecutive numbers the average is the middle (9th) number = 41\nSmallest = 41 − 8 = 33",
    "exam": "CHSL - 10 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 490,
    "question": "The average weight of a class of 30 students is 45 kg. One of the students whose weight is 48.5 kg is replaced by another student and the average weight was increased by 200 g. Find the weight of the new student.",
    "options": [
      "54.5 kg",
      "50 kg",
      "55 kg",
      "51 kg"
    ],
    "correct": 0,
    "answer": "54.5 kg",
    "solution": "Total weight rises by 30 × 0.2 = 6 kg\nNew student = 48.5 + 6 = 54.5 kg",
    "exam": "CHSL - 11 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 491,
    "question": "10th class of 40 students took a Maths test. 25 students had an average score of 60. The other students had an average score of 80. What is the average score of the whole class?",
    "options": [
      "66.5",
      "65.5",
      "67.5",
      "68.5"
    ],
    "correct": 2,
    "answer": "67.5",
    "solution": "Total = 25 × 60 + 15 × 80 = 1500 + 1200 = 2700\nAverage = 2700/40 = 67.5",
    "exam": "CHSL - 11 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 492,
    "question": "The average of 10 consecutive integers is 33/2. What is the average of first three integers?",
    "options": [
      "12",
      "13",
      "15",
      "11"
    ],
    "correct": 1,
    "answer": "13",
    "solution": "Average 16.5 means the two middle numbers are 16 and 17\nThe integers run from 12 to 21\nAverage of 12, 13, 14 = 13",
    "exam": "CHSL - 13 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 493,
    "question": "The average age of a husband, wife and child 2 years ago was 28 years, and the average age of the husband and child 5 years ago was 21 years. What is the present age of the wife?",
    "options": [
      "38 years",
      "36 years",
      "42 years",
      "40 years"
    ],
    "correct": 0,
    "answer": "38 years",
    "solution": "Present sum of 3 ages = 3 × 28 + 3 × 2 = 90\nPresent sum of husband and child = 2 × 21 + 2 × 5 = 52\nWife = 90 − 52 = 38 years",
    "exam": "CHSL - 13 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 494,
    "question": "The average monthly income of A and B is Rs. 7,000. The average monthly income of B and C is Rs. 7,750 and the average monthly income of C and A is Rs. 6,750. What is the monthly income of B?",
    "options": [
      "Rs. 6,500",
      "Rs. 8,000",
      "Rs. 7,500",
      "Rs. 6,000"
    ],
    "correct": 1,
    "answer": "Rs. 8,000",
    "solution": "A + B = 14000, B + C = 15500, C + A = 13500\nA + B + C = 43000/2 = 21500\nB = 21500 − 13500 = Rs. 8,000",
    "exam": "CHSL - 13 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 495,
    "question": "The average weight of 45 students of a school is 55 kg. If the weight of the teacher is included, the average weight rises by 500 grams. Find the weight (in kg) of the teacher.",
    "options": [
      "78",
      "77",
      "79",
      "80"
    ],
    "correct": 0,
    "answer": "78",
    "solution": "Total of 45 students = 45 × 55 = 2475\nNew total = 46 × 55.5 = 2553\nTeacher = 2553 − 2475 = 78 kg",
    "exam": "CHSL - 14 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 496,
    "question": "Average of the marks of 132 students of a college is 50. If the average of the marks of the passed students is 55 and the average of the marks of the failed students is 35, then what will be the respective ratio of the total marks of passed students and the total marks of failed students?",
    "options": [
      "1 : 3",
      "11 : 7",
      "33 : 7",
      "21 : 8"
    ],
    "correct": 2,
    "answer": "33 : 7",
    "solution": "Total = 132 × 50 = 6600\nLet p pass: 55p + 35(132 − p) = 6600 → 20p = 1980 → p = 99, failed = 33\nPassed total = 99 × 55 = 5445, failed total = 33 × 35 = 1155\nRatio = 5445 : 1155 = 33 : 7",
    "exam": "CHSL - 14 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 497,
    "question": "The average of 16 numbers is 35. It was found later that four numbers 18, 17, 24 and 35 were taken by mistake. What is the new average after removing these numbers?",
    "options": [
      "38.83",
      "42.33",
      "46.66",
      "33.33"
    ],
    "correct": 0,
    "answer": "38.83",
    "solution": "Total = 16 × 35 = 560\nRemove 18 + 17 + 24 + 35 = 94 → 466\nNew average = 466 ÷ 12 = 38.83",
    "exam": "CHSL - 14 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 498,
    "question": "10 consecutive numbers are given. If the average of the two numbers given in the middle is 13.5, then what is the sum of the first 6 numbers?",
    "options": [
      "58",
      "55",
      "67",
      "69"
    ],
    "correct": 3,
    "answer": "69",
    "solution": "The middle two (5th and 6th) are 13 and 14.\nThe numbers are 9 to 18.\nFirst 6: 9 + 10 + 11 + 12 + 13 + 14 = 69",
    "exam": "CHSL - 14 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 499,
    "question": "Average of 6 consecutive even numbers is 35. What will be the sum of smallest and largest even number among these 6 numbers?",
    "options": [
      "68",
      "72",
      "70",
      "66"
    ],
    "correct": 2,
    "answer": "70",
    "solution": "For numbers in arithmetic progression, average = (smallest + largest)/2\nSmallest + largest = 2 × 35 = 70",
    "exam": "CHSL - 14 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 500,
    "question": "The average weight of 100 students is 34 kg. The average weight of first 49 students is 34 kg and of last 50 students is 32 kg. What is the weight of the 50th student?",
    "options": [
      "138 kg",
      "134 kg",
      "130 kg",
      "136 kg"
    ],
    "correct": 1,
    "answer": "134 kg",
    "solution": "Total weight = 100 × 34 = 3400 kg\nFirst 49 = 49 × 34 = 1666 kg; last 50 = 50 × 32 = 1600 kg\n50th student = 3400 − 1666 − 1600 = 134 kg",
    "exam": "CHSL - 14 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 501,
    "question": "The average age of 14 friends is 14 years. If the age of 15th friend is added, then the average remains same. What is the age of the 15th friend?",
    "options": [
      "15 years",
      "18 years",
      "14 years",
      "12 years"
    ],
    "correct": 2,
    "answer": "14 years",
    "solution": "If adding a person does not change the average, that person's age equals the average\nAge of 15th friend = 14 years",
    "exam": "CHSL - 15 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 502,
    "question": "The average runs scored by a batsman in 7 matches is 49 and in other 9 matches the average is 27. What is the average runs scored by the batsman in these 16 matches?",
    "options": [
      "35.725",
      "28.475",
      "40.25",
      "36.625"
    ],
    "correct": 3,
    "answer": "36.625",
    "solution": "Total runs = 7 × 49 + 9 × 27 = 343 + 243 = 586\nAverage = 586 ÷ 16 = 36.625",
    "exam": "CHSL - 15 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 503,
    "question": "x, y and z are 3 values, such that x + y = 12, y + z = 17 and z + x = 19. What is the average of x, y and z?",
    "options": [
      "10",
      "8",
      "6",
      "4"
    ],
    "correct": 1,
    "answer": "8",
    "solution": "Adding: 2(x + y + z) = 48, so x + y + z = 24.\nAverage = 24/3 = 8.",
    "exam": "CHSL - 16 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 504,
    "question": "Average of 15 numbers is 53. A number is removed and the average of 14 numbers now becomes 55. Which number was removed?",
    "options": [
      "26",
      "23",
      "25",
      "24"
    ],
    "correct": 2,
    "answer": "25",
    "solution": "Sum of 15 numbers = 15 × 53 = 795.\nSum of 14 numbers = 14 × 55 = 770.\nRemoved number = 795 − 770 = 25.",
    "exam": "CHSL - 16 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 505,
    "question": "What will be the average of the first 8 positive even numbers divisible by 9?",
    "options": [
      "45",
      "63",
      "72",
      "81"
    ],
    "correct": 3,
    "answer": "81",
    "solution": "Even multiples of 9 are multiples of 18: 18, 36, …, 144.\nAverage = (18 + 144)/2 = 81.",
    "exam": "CHSL - 16 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 506,
    "question": "In a company, the average age of female employees is 24 years. The average age of all the employees is 32 years. If the number of male and female employees is equal, then what will be the average age of the male employees?",
    "options": [
      "38 years",
      "40 years",
      "42 years",
      "48 years"
    ],
    "correct": 1,
    "answer": "40 years",
    "solution": "With equal numbers, the overall average is the mean of the two averages.\n(24 + m)/2 = 32, so m = 40 years.",
    "exam": "CHSL - 16 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 507,
    "question": "The average age of a team of 12 players is 24 years. If the age of the coach is also included, the average age increases by 2 years. What is the age of the coach?",
    "options": [
      "57 years",
      "52 years",
      "53 years",
      "50 years"
    ],
    "correct": 3,
    "answer": "50 years",
    "solution": "Total of 12 players = 288.\nTotal with coach = 13 × 26 = 338.\nCoach = 338 − 288 = 50 years.",
    "exam": "CHSL - 16 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 508,
    "question": "A shopkeeper has a sale of Rs.10,000, Rs.7,500, Rs.8,000 and Rs.10,500 for 4 consecutive months. How much sale must he have in the fifth month so he gets an average sale of Rs.9,000 in five months?",
    "options": [
      "Rs.10,200",
      "Rs.8,500",
      "Rs.11,000",
      "Rs.9,000"
    ],
    "correct": 3,
    "answer": "Rs.9,000",
    "solution": "Required total = 5 × 9000 = 45000.\nFirst four months = 36000.\nFifth month = Rs.9,000.",
    "exam": "CHSL - 16 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 509,
    "question": "The average weight of 64 students is 48 kg and the average weight of another class of 32 students is 24 kg. Find the average weight of both classes combined.",
    "options": [
      "34 kg",
      "36 kg",
      "40 kg",
      "32 kg"
    ],
    "correct": 2,
    "answer": "40 kg",
    "solution": "Total weight = 64 × 48 + 32 × 24 = 3072 + 768 = 3840 kg\nTotal students = 96\nAverage = 3840/96 = 40 kg",
    "exam": "CHSL - 17 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 510,
    "question": "The average marks scored by three students on a test were 55. When two more students (A and B) were added, the new average marks were reduced by 5. If B scores 15 marks more than A, what were the marks scored by A?",
    "options": [
      "33",
      "35",
      "40",
      "30"
    ],
    "correct": 1,
    "answer": "35",
    "solution": "Total of 3 = 165; total of 5 = 5 × 50 = 250\nA + B = 85 and B = A + 15\n2A + 15 = 85, A = 35",
    "exam": "CHSL - 17 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 511,
    "question": "What is the average of all prime numbers between 30 and 50?",
    "options": [
      "38.5",
      "39.8",
      "34.2",
      "36.5"
    ],
    "correct": 1,
    "answer": "39.8",
    "solution": "Primes: 31, 37, 41, 43, 47\nSum = 199\nAverage = 199/5 = 39.8",
    "exam": "CHSL - 17 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 512,
    "question": "Average of 8 values is 36. If 4 is subtracted from each of the first three values and 5 is added in the each of the next five values, then what will be the new average?",
    "options": [
      "34.325",
      "36.350",
      "38.325",
      "37.625"
    ],
    "correct": 3,
    "answer": "37.625",
    "solution": "Sum = 8 × 36 = 288\nChange = −3 × 4 + 5 × 5 = +13\nNew average = 301/8 = 37.625",
    "exam": "CHSL - 17 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 513,
    "question": "The average age of Ram and Shyam is 28 years. If Rahim replaces Ram, then the average age will become 26 years. If Rahim replaces Shyam, then the average age will become 30 years. What are the respective ages of Ram, Shyam and Rahim?",
    "options": [
      "32 years, 24 years and 28 years",
      "34 years, 40 years and 30 years",
      "48 years, 40 years and 26 years",
      "38 years, 44 years and 36 years"
    ],
    "correct": 0,
    "answer": "32 years, 24 years and 28 years",
    "solution": "Ram + Shyam = 56, Rahim + Shyam = 52, Ram + Rahim = 60\nRam − Rahim = 4 and Ram + Rahim = 60 → Ram = 32, Rahim = 28\nShyam = 56 − 32 = 24",
    "exam": "CHSL - 17 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 514,
    "question": "The average weight of R, P and K is 40 kg. If the average weight of P and K is 45 kg and average weight of R and K is 35 kg, then what is the weight of K?",
    "options": [
      "40 kg",
      "70 kg",
      "90 kg",
      "120 kg"
    ],
    "correct": 0,
    "answer": "40 kg",
    "solution": "R + P + K = 120, P + K = 90, R + K = 70\nR = 120 − 90 = 30\nK = 70 − 30 = 40 kg",
    "exam": "CHSL - 20 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 515,
    "question": "The average marks obtained by 120 students in an examination is 50. If the average marks of passed students is 70 and average marks of the failed students is 30, then what is the number of students who passed the examination?",
    "options": [
      "100",
      "60",
      "80",
      "40"
    ],
    "correct": 1,
    "answer": "60",
    "solution": "Let p students pass: 70p + 30(120 − p) = 6000\n40p = 2400\np = 60",
    "exam": "CHSL - 20 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 516,
    "question": "A man spends Rs.2,300 monthly on average for the first four months and Rs.1,800 monthly for the next eight months and saves Rs.12,400 a year. Find his monthly income.",
    "options": [
      "Rs.3,000",
      "Rs.2,400",
      "Rs.2,200",
      "Rs.2,100"
    ],
    "correct": 0,
    "answer": "Rs.3,000",
    "solution": "Yearly spending = 4 × 2300 + 8 × 1800 = 9200 + 14400 = 23600\nYearly income = 23600 + 12400 = 36000\nMonthly income = 36000/12 = Rs. 3,000",
    "exam": "CHSL - 20 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 517,
    "question": "There are 5 numbers, where first number is double of second number and two-third of third number. The average of 5 numbers is 60. If the sum of remaining two numbers is 120, then find the value of the 3rd number.",
    "options": [
      "120",
      "90",
      "80",
      "60"
    ],
    "correct": 1,
    "answer": "90",
    "solution": "Sum of 5 numbers = 300, so first three sum to 180\nLet first = a: second = a/2, third = 3a/2\na + a/2 + 3a/2 = 3a = 180, so a = 60\nThird number = 90",
    "exam": "CHSL - 21 Mar 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 518,
    "question": "Average weight of 10 persons is 40 kg. A new person join the group and average weight of 11 persons becomes 42 kg. What will be the weight of new person?",
    "options": [
      "58 kg",
      "60 kg",
      "62 kg",
      "64 kg"
    ],
    "correct": 2,
    "answer": "62 kg",
    "solution": "Old total = 10 × 40 = 400 kg\nNew total = 11 × 42 = 462 kg\nNew person = 462 − 400 = 62 kg",
    "exam": "CHSL - 21 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 519,
    "question": "The average of 5 consecutive even numbers is A. If next 5 even numbers are also included, then what is the average of these 10 numbers?",
    "options": [
      "A + 7",
      "A + 2",
      "A + 9",
      "A + 5"
    ],
    "correct": 3,
    "answer": "A + 5",
    "solution": "The 5 numbers are A − 4 to A + 4\nThe next 5 are A + 6 to A + 14, average A + 10\nAverage of all 10 = (A + A + 10)/2 = A + 5",
    "exam": "CHSL - 21 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 520,
    "question": "The average of marks obtained by X and Y is 35 less than the average marks obtained by Y and Z. If the marks obtained by Z is 85, what is the marks obtained by X?",
    "options": [
      "155",
      "15",
      "35",
      "25"
    ],
    "correct": 1,
    "answer": "15",
    "solution": "(Y + Z)/2 − (X + Y)/2 = 35\n(Z − X)/2 = 35, so Z − X = 70\nX = 85 − 70 = 15",
    "exam": "CHSL - 21 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 521,
    "question": "The average marks obtained by 80 students in an examination is 50. If the average marks of passed students is 55 and the number of students who failed the examination are 30, then what is the average marks of students who failed the examination?",
    "options": [
      "41.66",
      "46.66",
      "40.33",
      "52.33"
    ],
    "correct": 0,
    "answer": "41.66",
    "solution": "Total = 80 × 50 = 4000\nPassed = 50 students, total 50 × 55 = 2750\nFailed total = 1250, average = 1250 ÷ 30 = 41.66",
    "exam": "CHSL - 21 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 522,
    "question": "Rajendra works as a delivery boy in a multinational company. The company pays him ₹90 per delivery. In a fortnight having 15 consecutive working days, his average daily earning is ₹540. If his average earning for the first 7 days is ₹519 per day and for the last 7 days is ₹546 per day, then what are his earnings on the 8th day of the fortnight?",
    "options": [
      "₹681",
      "₹661",
      "₹571",
      "₹645"
    ],
    "correct": 3,
    "answer": "₹645",
    "solution": "Total for 15 days = 15 × 540 = 8100\nFirst 7 days = 7 × 519 = 3633\nLast 7 days = 7 × 546 = 3822\n8th day = 8100 − 3633 − 3822 = ₹645",
    "exam": "CHSL - 7 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 523,
    "question": "The average age of a class of 25 students at a place is 14 years. Five new students with an average age of 14.6 years are added to it. What will be the average age of the 30 students in the class?",
    "options": [
      "13.1 years",
      "16.1 years",
      "15.1 years",
      "14.1 years"
    ],
    "correct": 3,
    "answer": "14.1 years",
    "solution": "Total = 25 × 14 + 5 × 14.6 = 350 + 73 = 423\nAverage = 423/30 = 14.1 years",
    "exam": "CHSL - 7 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 524,
    "question": "If A = 1/7 and B = 1/8 and the average of A, B and C is 1/13, then the value of C is:",
    "options": [
      "−31/728",
      "−27/728",
      "−89/728",
      "−49/728"
    ],
    "correct": 1,
    "answer": "−27/728",
    "solution": "A + B + C = 3/13\nC = 3/13 − 1/7 − 1/8\n= (168 − 104 − 91)/728 = −27/728",
    "exam": "CHSL - 8 Aug 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 525,
    "question": "The average number of runs scored by a cricketer in 42 innings is 30. The difference between his maximum and minimum scores in an inning is 100. If these two innings are not taken into consideration, then the average score of the remaining 40 innings is 28. What are the maximum runs scored by him in an inning?",
    "options": [
      "120",
      "105",
      "115",
      "110"
    ],
    "correct": 0,
    "answer": "120",
    "solution": "Total = 42 × 30 = 1260; remaining 40 innings = 40 × 28 = 1120\nMax + Min = 140 and Max − Min = 100\nMax = 120",
    "exam": "CHSL - 8 Aug 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 526,
    "question": "During a donation drive week of school, students determined to donate an average sum of ₹8,000 on each working day of the School, collectively (there was no holiday in the donation week except Sunday). From Monday to Friday, they collected ₹7,230, ₹6,435, ₹6,927, ₹6,855, and ₹6,562, respectively. How much they must collect on Saturday to meet their target?",
    "options": [
      "₹6,991",
      "₹13,991",
      "₹6,000",
      "₹4,991"
    ],
    "correct": 1,
    "answer": "₹13,991",
    "solution": "Target for 6 days = 6 × 8000 = ₹48,000\nMonday to Friday = 7230 + 6435 + 6927 + 6855 + 6562 = ₹34,009\nSaturday = 48000 − 34009 = ₹13,991",
    "exam": "CHSL - 9 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 527,
    "question": "The average of 18 integers is found to be 41. It was detected that by mistake the integer 127 was copied as 341, while calculating the average. Then the correct average is:",
    "options": [
      "23 1/7",
      "33 1/9",
      "29 1/9",
      "37 1/3"
    ],
    "correct": 2,
    "answer": "29 1/9",
    "solution": "Wrong total = 18 × 41 = 738.\nCorrect total = 738 − 341 + 127 = 524.\nCorrect average = 524/18 = 29 1/9.",
    "exam": "CHSL - 9 Aug 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 528,
    "question": "Find the average of prime numbers lying between 69 and 92.",
    "options": [
      "76",
      "77",
      "78",
      "79"
    ],
    "correct": 3,
    "answer": "79",
    "solution": "Primes: 71, 73, 79, 83, 89.\nSum = 395, average = 395/5 = 79.",
    "exam": "CHSL - 9 Aug 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 529,
    "question": "The average age of 30 students is 15 years. It was observed that while calculating the average age, the age of a student was taken as 15 years instead of 9 years. What will be the correct average age?",
    "options": [
      "14.2 years",
      "16.4 years",
      "15.6 years",
      "14.8 years"
    ],
    "correct": 3,
    "answer": "14.8 years",
    "solution": "Wrong total = 30 × 15 = 450.\nCorrect total = 450 − 15 + 9 = 444.\nCorrect average = 444/30 = 14.8 years.",
    "exam": "CHSL - 9 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 530,
    "question": "The average of 32, 34, 38, 21, 26 and x is 30. What will be the value of x?",
    "options": [
      "31",
      "29",
      "27",
      "28"
    ],
    "correct": 1,
    "answer": "29",
    "solution": "Total = 6 × 30 = 180.\n32 + 34 + 38 + 21 + 26 = 151.\nx = 180 − 151 = 29.",
    "exam": "CHSL - 9 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 531,
    "question": "The average age of 120 members of a society is 62.5 years. By addition of 30 new members, the average age becomes 58.2 years. What is the average age of newly joined members?",
    "options": [
      "40 years",
      "41 years",
      "39 years",
      "42 years"
    ],
    "correct": 1,
    "answer": "41 years",
    "solution": "Old total = 120 × 62.5 = 7500.\nNew total = 150 × 58.2 = 8730.\nNew members' total = 1230, average = 1230/30 = 41 years.",
    "exam": "CHSL - 9 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 532,
    "question": "Average weight of 20 persons is 60 kg. A new person joins the group and average weight of 21 persons becomes 59 kg. What will be the weight of new person?",
    "options": [
      "41 kg",
      "29 kg",
      "39 kg",
      "40 kg"
    ],
    "correct": 2,
    "answer": "39 kg",
    "solution": "New total = 21 × 59 = 1239.\nOld total = 20 × 60 = 1200.\nNew person = 39 kg.",
    "exam": "CHSL - 9 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 533,
    "question": "The average age of a class of 6 girls is x years. Four new girls having ages x − 2, x + 4, x + 8 and x + 10 joins the class. What is the new average age of the class?",
    "options": [
      "x − 2",
      "x + 2",
      "x + 5",
      "x + 1"
    ],
    "correct": 1,
    "answer": "x + 2",
    "solution": "Old total = 6x; new girls total = 4x + 20.\nNew average = (10x + 20)/10 = x + 2.",
    "exam": "CHSL - 9 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 534,
    "question": "Average weight of 15 persons is 30 kg. A new person whose weight is 78 kg joins the group. What will be the average weight of 16 persons?",
    "options": [
      "31.5 kg",
      "34 kg",
      "33 kg",
      "32 kg"
    ],
    "correct": 2,
    "answer": "33 kg",
    "solution": "Total = 15 × 30 + 78 = 528.\nAverage = 528/16 = 33 kg.",
    "exam": "CHSL - 9 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 535,
    "question": "Average of 9 consecutive odd numbers is 27. If the previous and next odd number to these 9 odd numbers are also included, then what will be the new average?",
    "options": [
      "32",
      "28",
      "29",
      "27"
    ],
    "correct": 3,
    "answer": "27",
    "solution": "The numbers are 19, 21, …, 35 with middle value 27\nAdding 17 and 37 keeps the set symmetric about 27\nNew average = 27",
    "exam": "CHSL - 9 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 536,
    "question": "In a school average weight of girls and boys are 30 kg and 36 kg. If number of girls is twice of the number of boys, then what will be the average weight of all the students in school?",
    "options": [
      "31 kg",
      "31.5 kg",
      "32 kg",
      "33 kg"
    ],
    "correct": 2,
    "answer": "32 kg",
    "solution": "Girls : boys = 2 : 1\nAverage = (2 × 30 + 1 × 36) ÷ 3 = 96 ÷ 3 = 32 kg",
    "exam": "CHSL - 9 Mar 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 537,
    "question": "Average price of 20 pens is Rs. 18. If 12 new pens are added, then the average price rise by Rs. 4. What is the total price of the new pens?",
    "options": [
      "Rs. 384",
      "Rs. 368",
      "Rs. 328",
      "Rs. 344"
    ],
    "correct": 3,
    "answer": "Rs. 344",
    "solution": "Old total = 20 × 18 = 360\nNew total = 32 × 22 = 704\nNew pens = 704 − 360 = Rs. 344",
    "exam": "MTS - 10 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 538,
    "question": "The average expenditure of Raman for 5 days is Rs. 160. If his expenditure for the first 4 days is Rs. 90, Rs. 135, Rs. 75 and Rs. 180 respectively, then what is his expenditure on the 5th day?",
    "options": [
      "Rs. 360",
      "Rs. 320",
      "Rs. 280",
      "Rs. 250"
    ],
    "correct": 1,
    "answer": "Rs. 320",
    "solution": "Total for 5 days = 5 × 160 = 800\nFirst 4 days = 90 + 135 + 75 + 180 = 480\n5th day = 800 − 480 = Rs. 320",
    "exam": "MTS - 10 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 539,
    "question": "Average of 4 numbers is 45. Average of first two numbers is thrice the average of other two numbers. What is the sum of first two numbers?",
    "options": [
      "122",
      "105",
      "125",
      "135"
    ],
    "correct": 3,
    "answer": "135",
    "solution": "Sum of all 4 = 180\nLet the averages be 3a and a: 2(3a) + 2a = 180, so a = 22.5\nSum of first two = 2 × 67.5 = 135",
    "exam": "MTS - 10 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 540,
    "question": "The average height of 40 sticks is 156 cm. Some sticks of average height 162 cm are taken out. If the new average height is 150 cm, then how many sticks are remaining?",
    "options": [
      "25",
      "20",
      "16",
      "32"
    ],
    "correct": 1,
    "answer": "20",
    "solution": "Total height = 40 × 156 = 6240\nLet n remain: 150n + 162(40 − n) = 6240\n6480 − 12n = 6240, so n = 20",
    "exam": "MTS - 10 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 541,
    "question": "The average of 5 numbers is 48. The average of the two numbers is 40 while the average of the other two is 58. Find the value of the remaining number.",
    "options": [
      "44",
      "34",
      "40",
      "30"
    ],
    "correct": 0,
    "answer": "44",
    "solution": "Total of 5 numbers = 5 × 48 = 240\nTwo numbers = 80, other two = 116\nRemaining = 240 − 80 − 116 = 44",
    "exam": "MTS - 10 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 542,
    "question": "What is the average of first 57 natural numbers?",
    "options": [
      "35",
      "29",
      "42",
      "40.5"
    ],
    "correct": 1,
    "answer": "29",
    "solution": "Average of first n natural numbers = (n + 1)/2\n= 58/2 = 29",
    "exam": "MTS - 11 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 543,
    "question": "Average weight of 25 members of a group is 39 kg. Average weight of 27 members of another group is 21 kg. What will be the total weight of the members of both the groups?",
    "options": [
      "1426 kg",
      "1542 kg",
      "1507 kg",
      "1714 kg"
    ],
    "correct": 1,
    "answer": "1542 kg",
    "solution": "First group = 25 × 39 = 975 kg\nSecond group = 27 × 21 = 567 kg\nTotal = 1542 kg",
    "exam": "MTS - 11 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 544,
    "question": "The average salary of all the employees in an organization is Rs. 10000. The average salary of 10 technicians is Rs. 8000 and the average salary of the rest is Rs. 14000. The total number of employees in the organization is:",
    "options": [
      "21",
      "18",
      "15",
      "12"
    ],
    "correct": 2,
    "answer": "15",
    "solution": "Technicians are 2000 below average: shortfall = 10 × 2000 = 20000\nEach of the rest is 4000 above: n × 4000 = 20000, n = 5\nTotal = 10 + 5 = 15",
    "exam": "MTS - 11 May 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 545,
    "question": "The average weight of some students in class 12th was 56 kg. When seven students whose average weight was 58 kg joined the class, the average weight of all the students increased by 200 gm. Find the number of students in the class in the beginning.",
    "options": [
      "56",
      "77",
      "49",
      "63"
    ],
    "correct": 3,
    "answer": "63",
    "solution": "New average = 56.2 kg\n56n + 7 × 58 = 56.2(n + 7)\n406 − 393.4 = 0.2n, n = 63",
    "exam": "MTS - 11 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 546,
    "question": "The average weight of 15 parcels is 20 kg. Addition of another new parcel increases the average weight by 250 grams. What is the weight of the new parcel?",
    "options": [
      "28 kg",
      "24 kg",
      "22 kg",
      "26 kg"
    ],
    "correct": 1,
    "answer": "24 kg",
    "solution": "New average = 20.25 kg for 16 parcels\nNew parcel = 20 + 16 × 0.25\n= 24 kg",
    "exam": "MTS - 11 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 547,
    "question": "The mean of 23 observations is 36. If the mean of the first 12 observations is 32 and that of the last 12 observations is 39, find the 12th observation.",
    "options": [
      "26",
      "23",
      "24",
      "25"
    ],
    "correct": 2,
    "answer": "24",
    "solution": "First 12 + last 12 count the 12th twice\n12 × 32 + 12 × 39 = 384 + 468 = 852\n12th = 852 − 23 × 36 = 852 − 828 = 24",
    "exam": "MTS - 11 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 548,
    "question": "The average marks of 21 papers is 50. The average marks of the first 11 papers is 52 and that of the last 11 papers is 45. Find the marks of the 11th paper.",
    "options": [
      "17",
      "14",
      "20",
      "15"
    ],
    "correct": 0,
    "answer": "17",
    "solution": "Total of 21 papers = 21 × 50 = 1050\nFirst 11 = 11 × 52 = 572, last 11 = 11 × 45 = 495\nThe 11th paper is counted twice: 572 + 495 − 1050 = 17",
    "exam": "MTS - 11 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 549,
    "question": "The average age of 25 students in a group is 14 years. When the teacher's age is included, the average increases by 1.5 years. What is the teacher's age (in years)?",
    "options": [
      "42",
      "50",
      "53",
      "46"
    ],
    "correct": 2,
    "answer": "53",
    "solution": "Students' total = 25 × 14 = 350\nNew total = 26 × 15.5 = 403\nTeacher = 403 − 350 = 53 years",
    "exam": "MTS - 11 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 550,
    "question": "In a class of 70 students, 70% are girls and the remaining are boys. If the average of the girl's marks is 30 and that of the boys is 40, what is the average mark for the whole class?",
    "options": [
      "33",
      "38",
      "30",
      "35"
    ],
    "correct": 0,
    "answer": "33",
    "solution": "Girls = 49, boys = 21\nTotal = 49 × 30 + 21 × 40 = 1470 + 840 = 2310\nAverage = 2310 ÷ 70 = 33",
    "exam": "MTS - 12 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 551,
    "question": "The average of 15 numbers is 45. One more number is added, and the new average becomes 50. What is that new number?",
    "options": [
      "125",
      "118",
      "105",
      "115"
    ],
    "correct": 0,
    "answer": "125",
    "solution": "Old total = 15 × 45 = 675\nNew total = 16 × 50 = 800\nNew number = 800 − 675 = 125",
    "exam": "MTS - 12 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 552,
    "question": "The average of 5 consecutive natural numbers is 43. The largest of these numbers is:",
    "options": [
      "41",
      "43",
      "45",
      "46"
    ],
    "correct": 2,
    "answer": "45",
    "solution": "The middle number equals the average, 43\nNumbers are 41, 42, 43, 44, 45\nLargest = 45",
    "exam": "MTS - 12 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 553,
    "question": "There are 75 students in the hostel. Due to new admissions, 15 new students join the mess, and the daily expenses of the mess increased by ₹240, while the average expenditure per head diminished by ₹5. What was the original expenditure (in ₹) of the mess?",
    "options": [
      "3,450",
      "4,530",
      "3,540",
      "4,350"
    ],
    "correct": 0,
    "answer": "3,450",
    "solution": "Let the original average = x\n75x + 240 = 90(x − 5)\n15x = 690, so x = 46\nOriginal expenditure = 75 × 46 = ₹3,450",
    "exam": "MTS - 12 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 554,
    "question": "The average age of the boys in the class was 16 years. When 4 boys whose average age was 13 years are admitted to the class, the average age of the class was reduced by 6 months. How many boys were there initially in the class?",
    "options": [
      "22",
      "20",
      "18",
      "25"
    ],
    "correct": 1,
    "answer": "20",
    "solution": "Let there be n boys\n16n + 4 × 13 = 15.5(n + 4)\n16n + 52 = 15.5n + 62, so 0.5n = 10\nn = 20",
    "exam": "MTS - 12 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 555,
    "question": "In a school, the average height of the students of the tenth standard is 100 cm. The average height of boys is 118 cm, whereas the average height of girls is 95 cm. What is the number of girls in the class if there are 20 boys?",
    "options": [
      "72",
      "63",
      "54",
      "36"
    ],
    "correct": 0,
    "answer": "72",
    "solution": "Let girls = g\n20 × 118 + 95g = 100(20 + g)\n2360 + 95g = 2000 + 100g\ng = 72",
    "exam": "MTS - 12 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 556,
    "question": "The average score of 22 players in an IPL match is 72. Out of these 22 players, the average score of 10 players is 80, the next 5 players got an average of 75 and the rest 5 players got an average of 55. Then the average score of the remaining two players is:",
    "options": [
      "65",
      "67",
      "72",
      "80"
    ],
    "correct": 1,
    "answer": "67",
    "solution": "Total = 22 × 72 = 1584\nKnown 20 players = 800 + 375 + 275 = 1450\nRemaining two = 134, average = 67",
    "exam": "MTS - 12 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 557,
    "question": "In a subject, there are 40 marks for practical and 110 marks for theory. In another subject, the practical marks are 60 and the theory marks are 40. If R gets an average mark of 40 in practical and an average mark of 60 in theory, then his average marks per subject are ______.",
    "options": [
      "80",
      "60",
      "100",
      "40"
    ],
    "correct": 2,
    "answer": "100",
    "solution": "Total practical marks over 2 subjects = 2 × 40 = 80.\nTotal theory marks over 2 subjects = 2 × 60 = 120.\nTotal = 200, so average per subject = 200 ÷ 2 = 100.",
    "exam": "MTS - 12 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 558,
    "question": "If the average of 7, x, 13, 16 and 9 is 10, then the value of x is:",
    "options": [
      "4",
      "6",
      "8",
      "5"
    ],
    "correct": 3,
    "answer": "5",
    "solution": "Sum = 5 × 10 = 50.\n7 + 13 + 16 + 9 = 45, so x = 50 − 45 = 5.",
    "exam": "MTS - 12 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 559,
    "question": "In a class of 50 students, there are 30 girls who scored an average of 88 marks. If the class average is 78, what are the average marks of boys?",
    "options": [
      "72",
      "63",
      "80",
      "83"
    ],
    "correct": 1,
    "answer": "63",
    "solution": "Class total = 50 × 78 = 3900.\nGirls' total = 30 × 88 = 2640.\nBoys' average = (3900 − 2640) ÷ 20 = 63.",
    "exam": "MTS - 12 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 560,
    "question": "Average of 24 observations is 41. Average of first 9 observations is 42. Average of last 16 observations is 39. What is the value of 9th observation?",
    "options": [
      "14",
      "24",
      "18",
      "20"
    ],
    "correct": 2,
    "answer": "18",
    "solution": "Total = 24 × 41 = 984.\nFirst 9 + last 16 = 378 + 624 = 1002 (9th counted twice).\n9th observation = 1002 − 984 = 18.",
    "exam": "MTS - 13 Jun 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 561,
    "question": "A group of students has an average weight of 42 kg. One student of weight 48 kg leaves the group and another student of weight 44 kg joins the group. If the new average weight becomes 41.6 kg, then how many students are there in the group?",
    "options": [
      "15",
      "10",
      "8",
      "12"
    ],
    "correct": 1,
    "answer": "10",
    "solution": "Total weight falls by 48 − 44 = 4 kg.\nAverage falls by 0.4 kg, so n × 0.4 = 4.\nn = 10.",
    "exam": "MTS - 13 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 562,
    "question": "The average weight of 20 students in a class is 55 kg. If the weight of the class teacher is included, the average is increased by 0.5 kg. The weight of the class teacher is:",
    "options": [
      "67.2 kg",
      "63.5 kg",
      "65.5 kg",
      "68.4 kg"
    ],
    "correct": 2,
    "answer": "65.5 kg",
    "solution": "New total = 21 × 55.5 = 1165.5.\nOld total = 20 × 55 = 1100.\nTeacher = 65.5 kg.",
    "exam": "MTS - 13 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 563,
    "question": "While calculating the average marks of a class, the score increased by 0.5 when marks of one student is wrongly entered as 54 instead of 45. The number of students in the class is:",
    "options": [
      "36",
      "18",
      "45",
      "54"
    ],
    "correct": 1,
    "answer": "18",
    "solution": "Extra marks = 54 − 45 = 9.\nAverage rose by 0.5, so n = 9 ÷ 0.5 = 18.",
    "exam": "MTS - 13 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 564,
    "question": "If the average marks of three sections of Class IX, having 25, 35 and 40 students, respectively, is 60, 70 and 80, then the average marks of all the students of Class IX is:",
    "options": [
      "75",
      "71.5",
      "70.5",
      "72"
    ],
    "correct": 1,
    "answer": "71.5",
    "solution": "Total = 25 × 60 + 35 × 70 + 40 × 80 = 1500 + 2450 + 3200 = 7150.\nAverage = 7150 ÷ 100 = 71.5.",
    "exam": "MTS - 13 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 565,
    "question": "The average expenditure of 32 persons is ₹6,000 and that of another 40 persons is ₹3,300. The average expenditure of the whole group is:",
    "options": [
      "₹4,800",
      "₹4,500",
      "₹4,650",
      "₹4,162"
    ],
    "correct": 1,
    "answer": "₹4,500",
    "solution": "Total = 32 × 6000 + 40 × 3300 = 192000 + 132000 = 324000\nAverage = 324000 ÷ 72 = ₹4,500",
    "exam": "MTS - 13 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 566,
    "question": "What is the average of natural numbers from 1 to 73?",
    "options": [
      "28",
      "37",
      "30",
      "34"
    ],
    "correct": 1,
    "answer": "37",
    "solution": "Average of 1 to n = (n + 1)/2\n(73 + 1)/2 = 37",
    "exam": "MTS - 13 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 567,
    "question": "The sum of 11 numbers is 660. Find their average.",
    "options": [
      "66",
      "60",
      "10",
      "80"
    ],
    "correct": 1,
    "answer": "60",
    "solution": "Average = sum ÷ count\n= 660 ÷ 11 = 60",
    "exam": "MTS - 14 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 568,
    "question": "The average height of P, Q and R is 160 cm. If the average height of P and Q is 140 cm and that of Q and R is 129 cm, then what is the height of Q?",
    "options": [
      "72 cm",
      "62 cm",
      "58 cm",
      "78 cm"
    ],
    "correct": 2,
    "answer": "58 cm",
    "solution": "P + Q + R = 480, P + Q = 280, Q + R = 258\nQ = 280 + 258 − 480 = 58 cm",
    "exam": "MTS - 14 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 569,
    "question": "The price of a T-shirt is ₹450, and the price of a jeans is ₹1,650. If you buy three T-shirts and two jeans, what is the average cost of each item?",
    "options": [
      "₹900",
      "₹920",
      "₹910",
      "₹930"
    ],
    "correct": 3,
    "answer": "₹930",
    "solution": "Total = 3 × 450 + 2 × 1650 = 1350 + 3300 = 4650\nAverage = 4650 ÷ 5 = ₹930",
    "exam": "MTS - 14 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 570,
    "question": "S gets 65, 74, 62, 68 and 68 marks in Hindi, English, Mathematics, Physics and Chemistry, respectively. His average marks in Mathematics, Hindi and English are _____ more than the average marks in Mathematics, Physics and Chemistry.",
    "options": [
      "0.5",
      "1.33",
      "1.67",
      "1"
    ],
    "correct": 3,
    "answer": "1",
    "solution": "Maths, Hindi, English: (62 + 65 + 74)/3 = 201/3 = 67\nMaths, Physics, Chemistry: (62 + 68 + 68)/3 = 198/3 = 66\nDifference = 1",
    "exam": "MTS - 14 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 571,
    "question": "The average weight of a group of 20 persons is 40 kg. The average weight of another group of 40 persons is K kg. If the average weight of all the 60 persons is 60 kg, then what is the value of K?",
    "options": [
      "80",
      "60",
      "40",
      "70"
    ],
    "correct": 3,
    "answer": "70",
    "solution": "Total = 60 × 60 = 3600 kg.\nFirst group = 20 × 40 = 800 kg.\n40K = 2800 → K = 70",
    "exam": "MTS - 15 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 572,
    "question": "Average of 40 results is 15. If 5 is subtracted from each result, then what will be the new average of the results?",
    "options": [
      "12",
      "15",
      "11",
      "10"
    ],
    "correct": 3,
    "answer": "10",
    "solution": "Subtracting 5 from every value lowers the average by 5.\nNew average = 15 − 5 = 10",
    "exam": "MTS - 15 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 573,
    "question": "The sum of 10 numbers is 686. What is their average?",
    "options": [
      "67.5",
      "65.5",
      "68.6",
      "66.6"
    ],
    "correct": 2,
    "answer": "68.6",
    "solution": "Average = 686 ÷ 10 = 68.6",
    "exam": "MTS - 15 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 574,
    "question": "Among four students sitting in a row, average age of last three students is 48 years and the average age of first three students is 50 years. If the age of first student is 56 years, then what is the age of the last student?",
    "options": [
      "30 years",
      "40 years",
      "50 years",
      "60 years"
    ],
    "correct": 2,
    "answer": "50 years",
    "solution": "First three = 150, so 2nd + 3rd = 150 − 56 = 94.\nLast three = 144.\nLast student = 144 − 94 = 50 years",
    "exam": "MTS - 15 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 575,
    "question": "What is the average of first 10 natural numbers?",
    "options": [
      "5.5",
      "10",
      "5",
      "10.5"
    ],
    "correct": 0,
    "answer": "5.5",
    "solution": "Sum = 10 × 11 ÷ 2 = 55.\nAverage = 55 ÷ 10 = 5.5",
    "exam": "MTS - 15 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 576,
    "question": "In a match, average of runs scored by 7 players is 63. If the runs scored by 6 players are 130, 42, 24, 53, 45 and 54, then how many runs did the 7th player score?",
    "options": [
      "93",
      "90",
      "85",
      "87"
    ],
    "correct": 0,
    "answer": "93",
    "solution": "Total runs of 7 players = 7 × 63 = 441\nRuns of 6 players = 130 + 42 + 24 + 53 + 45 + 54 = 348\n7th player = 441 − 348 = 93",
    "exam": "MTS - 15 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 577,
    "question": "The average of 4 consecutive numbers is 35.5. Find the highest number among these numbers.",
    "options": [
      "37",
      "36",
      "40",
      "39"
    ],
    "correct": 0,
    "answer": "37",
    "solution": "Average of 4 consecutive numbers lies between the 2nd and 3rd\nSo numbers are 34, 35, 36, 37\nHighest = 37",
    "exam": "MTS - 15 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 578,
    "question": "The average of 7 consecutive odd numbers is A. If next 3 and previous 2 odd numbers to these 7 odd numbers are also included, then what is the new average of these 12 consecutive odd numbers?",
    "options": [
      "A + 1",
      "A − 2",
      "A + 2",
      "A + 3"
    ],
    "correct": 0,
    "answer": "A + 1",
    "solution": "The 7 numbers are A − 6 to A + 6\nNew 12 numbers run from A − 10 to A + 12\nAverage = (A − 10 + A + 12)/2 = A + 1",
    "exam": "MTS - 16 Jun 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 579,
    "question": "Average of 9 numbers is 47. If a number is removed, then the average becomes 48. Which number was removed?",
    "options": [
      "39",
      "42",
      "45",
      "40"
    ],
    "correct": 0,
    "answer": "39",
    "solution": "Total of 9 numbers = 9 × 47 = 423\nTotal of 8 numbers = 8 × 48 = 384\nRemoved number = 423 − 384 = 39",
    "exam": "MTS - 16 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 580,
    "question": "Average of 8 numbers is 44. The average of first three numbers is 50 and the average of next two numbers is 52. If the sixth number is 6 and 8 less than seventh and eighth number respectively, then what is the value of eighth number?",
    "options": [
      "36",
      "32",
      "40",
      "56"
    ],
    "correct": 0,
    "answer": "36",
    "solution": "Total = 8 × 44 = 352\nFirst five = 150 + 104 = 254 → last three = 98\nLet sixth = x: x + (x + 6) + (x + 8) = 98 → x = 28\nEighth = 28 + 8 = 36",
    "exam": "MTS - 16 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 581,
    "question": "The average of 21 numbers is 60. If each number is increased by 20, then find the number by which the average is increased.",
    "options": [
      "12",
      "18",
      "15",
      "20"
    ],
    "correct": 3,
    "answer": "20",
    "solution": "Adding the same amount to every number raises the average by that amount\nAverage increases by 20",
    "exam": "MTS - 16 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 582,
    "question": "The average age of four brothers is 24 years. If their father is included, the average is increased by 6 years. Find the age of the father (in years).",
    "options": [
      "50 years",
      "52 years",
      "54 years",
      "55 years"
    ],
    "correct": 2,
    "answer": "54 years",
    "solution": "Total of 4 brothers = 4 × 24 = 96\nNew total of 5 = 5 × 30 = 150\nFather = 150 − 96 = 54 years",
    "exam": "MTS - 16 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 583,
    "question": "Average of 11 numbers is 8. If every number is tripled, then what will be the new average of the numbers?",
    "options": [
      "8",
      "24",
      "16",
      "32"
    ],
    "correct": 1,
    "answer": "24",
    "solution": "Tripling every number triples the average\nNew average = 3 × 8 = 24",
    "exam": "MTS - 17 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 584,
    "question": "What is the average of first five multiples of 11?",
    "options": [
      "11",
      "55",
      "33",
      "22"
    ],
    "correct": 2,
    "answer": "33",
    "solution": "Multiples: 11, 22, 33, 44, 55\nAverage = middle term = 33",
    "exam": "MTS - 17 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 585,
    "question": "The average of 10 numbers is 8. If each number is multiplied by 10, then the new average will be:",
    "options": [
      "80",
      "18",
      "8",
      "50"
    ],
    "correct": 0,
    "answer": "80",
    "solution": "Multiplying every number by 10 multiplies the average by 10\nNew average = 80",
    "exam": "MTS - 17 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 586,
    "question": "A student scored 77, 80, 88, 73 and 62 marks out of 100 in five subjects. What are his average marks?",
    "options": [
      "74",
      "76",
      "75",
      "78"
    ],
    "correct": 1,
    "answer": "76",
    "solution": "Total = 77 + 80 + 88 + 73 + 62 = 380\nAverage = 380 ÷ 5 = 76",
    "exam": "MTS - 18 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 587,
    "question": "The average age of P, Q and R is 19 years and that of P and Q is 20 years. R's present age is:",
    "options": [
      "17 years",
      "15 years",
      "20 years",
      "22 years"
    ],
    "correct": 0,
    "answer": "17 years",
    "solution": "P + Q + R = 3 × 19 = 57\nP + Q = 2 × 20 = 40\nR = 57 − 40 = 17 years",
    "exam": "MTS - 18 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 588,
    "question": "The average of the set of scores 512, 528, 556, 584 and 615 is:",
    "options": [
      "586",
      "559",
      "530",
      "600"
    ],
    "correct": 1,
    "answer": "559",
    "solution": "Sum = 512 + 528 + 556 + 584 + 615 = 2795\nAverage = 2795 ÷ 5 = 559",
    "exam": "MTS - 19 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 589,
    "question": "The average of marks obtained by S1 and S2 is 30 more than the average marks obtained by S2 and S3. If the marks obtained by S3 is 50, then what are the marks obtained by S1?",
    "options": [
      "80",
      "105",
      "95",
      "110"
    ],
    "correct": 3,
    "answer": "110",
    "solution": "(S1 + S2)/2 − (S2 + S3)/2 = 30\nS1 − S3 = 60\nS1 = 50 + 60 = 110",
    "exam": "MTS - 19 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 590,
    "question": "Find the average of all prime numbers less than 13.",
    "options": [
      "4.8",
      "5.5",
      "5.6",
      "6.2"
    ],
    "correct": 2,
    "answer": "5.6",
    "solution": "Primes below 13: 2, 3, 5, 7, 11\nSum = 28\nAverage = 28 ÷ 5 = 5.6",
    "exam": "MTS - 19 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 591,
    "question": "Seven friends each spent Rs. 16 at a hotel and the eighth friend spent Rs. 35 more than the average spending of all eight. How much did they spend in total?",
    "options": [
      "Rs. 168",
      "Rs. 176",
      "Rs. 148",
      "Rs. 160"
    ],
    "correct": 0,
    "answer": "Rs. 168",
    "solution": "Let the average be a\n7 × 16 + (a + 35) = 8a\n147 = 7a, so a = 21\nTotal = 8 × 21 = Rs. 168",
    "exam": "MTS - 19 Jun 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 592,
    "question": "What is the average of the squares of the first 13 natural numbers?",
    "options": [
      "65",
      "74",
      "63",
      "72"
    ],
    "correct": 2,
    "answer": "63",
    "solution": "Sum of squares = n(n + 1)(2n + 1)/6 = 13 × 14 × 27/6 = 819\nAverage = 819 ÷ 13 = 63",
    "exam": "MTS - 19 Jun 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 593,
    "question": "Average age of 14 teachers is 56 years. After involving a new teacher in that group, the average rises by 2 years. What is the age of the new teacher?",
    "options": [
      "86 years",
      "72 years",
      "84 years",
      "78 years"
    ],
    "correct": 0,
    "answer": "86 years",
    "solution": "Old total = 14 × 56 = 784\nNew total = 15 × 58 = 870\nNew teacher = 870 − 784 = 86 years",
    "exam": "MTS - 19 Jun 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 594,
    "question": "The average weight of A, B and C is 40 kg. If the average weight of A and B is 35 kg and that of B and C is 31 kg, then what is the weight of B?",
    "options": [
      "12 kg",
      "50 kg",
      "24 kg",
      "36 kg"
    ],
    "correct": 0,
    "answer": "12 kg",
    "solution": "A + B + C = 120, A + B = 70, B + C = 62\nB = 70 + 62 − 120 = 12 kg",
    "exam": "MTS - 19 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 595,
    "question": "The mean of 20 observations was 42. It was found later that an observation 54 was wrongly taken as 45. The corrected new mean is:",
    "options": [
      "45.42",
      "43.5",
      "44.25",
      "42.45"
    ],
    "correct": 3,
    "answer": "42.45",
    "solution": "Wrong total = 20 × 42 = 840\nCorrect total = 840 − 45 + 54 = 849\nNew mean = 849 ÷ 20 = 42.45",
    "exam": "MTS - 19 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 596,
    "question": "What will be the average of all the even numbers between 5 and 29?",
    "options": [
      "14",
      "19",
      "22",
      "17"
    ],
    "correct": 3,
    "answer": "17",
    "solution": "Even numbers are 6, 8, ..., 28 (an arithmetic sequence)\nAverage = (6 + 28) ÷ 2 = 17",
    "exam": "MTS - 19 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 597,
    "question": "In a class of 37 students, there are 22 girls. The average weight of these girls is 46 kg and the average weight of the whole class is 50 kg. What is the average weight (in kg) of the boys in that class? (Rounded off to 2 decimal places)",
    "options": [
      "60.74",
      "55.87",
      "61.35",
      "58.25"
    ],
    "correct": 1,
    "answer": "55.87",
    "solution": "Total weight = 37 × 50 = 1850 kg; girls = 22 × 46 = 1012 kg\nBoys = 15 with total 838 kg\nAverage = 838 ÷ 15 ≈ 55.87 kg",
    "exam": "MTS - 1 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 598,
    "question": "Student gets 62, 58, 72, 58 and 83 marks in Sanskrit, English, Mathematics, Social and Computer Science, respectively. His average marks in Mathematics, Social and Computer Science are ______ more than the average marks in Sanskrit, English and Mathematics.",
    "options": [
      "9",
      "8",
      "6",
      "7"
    ],
    "correct": 3,
    "answer": "7",
    "solution": "Maths, Social, CS: (72 + 58 + 83) ÷ 3 = 213 ÷ 3 = 71\nSanskrit, English, Maths: (62 + 58 + 72) ÷ 3 = 192 ÷ 3 = 64\nDifference = 71 − 64 = 7",
    "exam": "MTS - 1 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 599,
    "question": "The average marks of 13 students in a subject is 66. If the average of the first seven students is 67 and that of the last seven students is 69, then the marks of the seventh student is:",
    "options": [
      "99",
      "91",
      "97",
      "94"
    ],
    "correct": 3,
    "answer": "94",
    "solution": "The 7th student is counted in both groups\n7 × 67 + 7 × 69 = 469 + 483 = 952\nTotal of all 13 = 13 × 66 = 858\n7th student = 952 − 858 = 94",
    "exam": "MTS - 1 Sep 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 600,
    "question": "A group of boys has an average weight of 42 kg. One boy weighing 48 kg leaves the group and another boy weighing 38 kg joins the group. If the average now becomes 41 kg, then how many boys are there in the group?",
    "options": [
      "8",
      "10",
      "12",
      "6"
    ],
    "correct": 1,
    "answer": "10",
    "solution": "Total weight falls by 48 − 38 = 10 kg\nAverage falls by 1 kg, so n × 1 = 10\nn = 10",
    "exam": "MTS - 20 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 601,
    "question": "The average of 15 results is 52. If the average of first 8 results is 56 and that of the last 8 results is 55, then what will be the value of 8th result?",
    "options": [
      "92",
      "96",
      "116",
      "108"
    ],
    "correct": 3,
    "answer": "108",
    "solution": "The 8th result is counted in both groups.\nFirst 8 sum = 448, last 8 sum = 440, all 15 sum = 780\n8th result = 448 + 440 − 780 = 108",
    "exam": "MTS - 20 Jun 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 602,
    "question": "The average of p, q, r and s is 30. If the average of p and q is 12, then what will be the average of r and s?",
    "options": [
      "50",
      "52",
      "48",
      "56"
    ],
    "correct": 2,
    "answer": "48",
    "solution": "p + q + r + s = 4 × 30 = 120\np + q = 2 × 12 = 24\nr + s = 96 → average = 48",
    "exam": "MTS - 2 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 603,
    "question": "The average of 10 numbers is 42. If each number is increased by 5, then what will be the new average?",
    "options": [
      "42",
      "47",
      "92",
      "57"
    ],
    "correct": 1,
    "answer": "47",
    "solution": "Adding 5 to every number adds 5 to the average\nNew average = 42 + 5 = 47",
    "exam": "MTS - 2 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 604,
    "question": "Eleven friends spent Rs. 18 each on a tour and the twelfth friend spent Rs. 11 less than the average expenditure of all twelve of them. What is the total money spent by twelve friends?",
    "options": [
      "Rs.204",
      "Rs.215",
      "Rs.212",
      "Rs.208"
    ],
    "correct": 0,
    "answer": "Rs.204",
    "solution": "Let the total be T, so the average is T/12\nT = 11 × 18 + (T/12 − 11) = 187 + T/12\n11T/12 = 187 → T = Rs. 204",
    "exam": "MTS - 2 May 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 605,
    "question": "The average age of 6 members of a family is 20 years. If the age of the servant is included, then the average age increases by 20 percent. What is the age of the servant?",
    "options": [
      "52 years",
      "56 years",
      "50 years",
      "48 years"
    ],
    "correct": 3,
    "answer": "48 years",
    "solution": "Total age of 6 members = 6 × 20 = 120\nNew average = 20 × 1.2 = 24, total for 7 = 168\nServant's age = 168 − 120 = 48 years",
    "exam": "MTS - 2 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 606,
    "question": "The average of numbers A and B is 16. The average of numbers B and C is 40. What is the difference between C and A?",
    "options": [
      "48",
      "12",
      "80",
      "66"
    ],
    "correct": 0,
    "answer": "48",
    "solution": "A + B = 32, B + C = 80\nSubtract: C − A = 80 − 32 = 48",
    "exam": "MTS - 3 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 607,
    "question": "The average of 24 numbers is 43. If we subtract a number 'M' from each number, then the average becomes 38. What was the value of M?",
    "options": [
      "12",
      "5",
      "7",
      "10"
    ],
    "correct": 1,
    "answer": "5",
    "solution": "Subtracting M from every number lowers the average by M\nM = 43 − 38 = 5",
    "exam": "MTS - 4 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 608,
    "question": "The average age of Ram and Rahim is 10 years. The average age of Rahim and Ramesh is 15 years. The average age of Ram and Ramesh is 20 years. What is the age of the eldest of the three?",
    "options": [
      "25 years",
      "10 years",
      "30 years",
      "15 years"
    ],
    "correct": 0,
    "answer": "25 years",
    "solution": "Ram + Rahim = 20, Rahim + Ramesh = 30, Ram + Ramesh = 40\nSum of all three = 90 ÷ 2 = 45\nRamesh = 45 − 20 = 25, Ram = 15, Rahim = 5\nEldest = 25 years",
    "exam": "MTS - 4 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 609,
    "question": "What is the average of prime numbers between 12 and 25?",
    "options": [
      "20",
      "24",
      "23",
      "18"
    ],
    "correct": 3,
    "answer": "18",
    "solution": "Primes: 13, 17, 19, 23\nSum = 72\nAverage = 72 ÷ 4 = 18",
    "exam": "MTS - 4 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 610,
    "question": "The average weight of 10 boys is increased by 3 kg if one of them weighing 40 kg is replaced by a new boy. The weight of the new boy is:",
    "options": [
      "45 kg",
      "70 kg",
      "80 kg",
      "40 kg"
    ],
    "correct": 1,
    "answer": "70 kg",
    "solution": "Total weight rises by 10 × 3 = 30 kg\nNew boy = 40 + 30 = 70 kg",
    "exam": "MTS - 4 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 611,
    "question": "The average of the first 10 prime number is:",
    "options": [
      "12.9",
      "9.7",
      "11.9",
      "13.4"
    ],
    "correct": 0,
    "answer": "12.9",
    "solution": "First 10 primes: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29\nSum = 129\nAverage = 129 ÷ 10 = 12.9",
    "exam": "MTS - 4 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 612,
    "question": "The average of the first 69 natural numbers is:",
    "options": [
      "34",
      "35",
      "33",
      "36"
    ],
    "correct": 1,
    "answer": "35",
    "solution": "Average of first n natural numbers = (n + 1)/2\n= 70/2 = 35",
    "exam": "MTS - 4 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 613,
    "question": "The average weight of 17 men is 63 kg and the average weight of 36 women is 54 kg. What is the average weight (in kg) of all the men and women together? (Rounded off to the nearest integer)",
    "options": [
      "59",
      "62",
      "57",
      "52"
    ],
    "correct": 2,
    "answer": "57",
    "solution": "Total = 17 × 63 + 36 × 54 = 1071 + 1944 = 3015\nAverage = 3015 ÷ 53 ≈ 56.9\nRounded = 57 kg",
    "exam": "MTS - 4 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 614,
    "question": "The average height of 25 boys was calculated to be 150 cm. It was detected later that one value of 160 cm was wrongly copied as 135 cm for the computation of the mean. Find the correct mean height (in cm).",
    "options": [
      "152",
      "158",
      "154",
      "151"
    ],
    "correct": 3,
    "answer": "151",
    "solution": "Wrong total = 25 × 150 = 3750\nCorrect total = 3750 − 135 + 160 = 3775\nCorrect mean = 3775/25 = 151",
    "exam": "MTS - 4 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 615,
    "question": "Susauth purchased 3 packs of oil at the rate of ₹20 each, 4 packs of oil at ₹21 each and 3 packs of oil at the rate of ₹22 each. What is the average cost of one pack of oil?",
    "options": [
      "₹21.5",
      "₹20",
      "₹20.5",
      "₹21"
    ],
    "correct": 3,
    "answer": "₹21",
    "solution": "Total = 3×20 + 4×21 + 3×22 = 60 + 84 + 66 = 210\nPacks = 10, average = ₹21",
    "exam": "MTS - 4 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 616,
    "question": "The average height of a class of 50 students is 170 cm. What will be the average height (in cm, rounded off to the nearest integer) of the rest of the students if the average height of 15 of the students is 180 cm?",
    "options": [
      "162",
      "166",
      "175",
      "174"
    ],
    "correct": 1,
    "answer": "166",
    "solution": "Total = 50 × 170 = 8500\n15 students = 15 × 180 = 2700\nRest 35 students = 5800\n5800/35 ≈ 165.7 ≈ 166",
    "exam": "MTS - 5 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 617,
    "question": "What is the average of the first 13 multiples of 3?",
    "options": [
      "21",
      "39",
      "42",
      "35"
    ],
    "correct": 0,
    "answer": "21",
    "solution": "Average = 3 × (average of 1 to 13)\n= 3 × 7 = 21",
    "exam": "MTS - 5 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 618,
    "question": "A school has two sections of a class. Section A has 30 students and Section B has 20 students. The average score of the students in Section A is 85, and the average score of the students in Section B is 70. What is the overall average score of the class?",
    "options": [
      "81",
      "80",
      "79",
      "78"
    ],
    "correct": 2,
    "answer": "79",
    "solution": "Total = 30 × 85 + 20 × 70 = 2550 + 1400 = 3950\nAverage = 3950/50 = 79",
    "exam": "MTS - 5 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 619,
    "question": "In a group of people, 70% are men and 30% are women. The average age of the men is 50 years and that of the women is 40 years. Find the average age of all the members in the group (in years).",
    "options": [
      "48",
      "47",
      "46",
      "45"
    ],
    "correct": 1,
    "answer": "47",
    "solution": "Weighted average = 0.7 × 50 + 0.3 × 40\n= 35 + 12 = 47 years",
    "exam": "MTS - 5 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 620,
    "question": "Find the arithmetic mean of 28, 21, 39, 33, 36, 23.",
    "options": [
      "30",
      "32",
      "26",
      "28"
    ],
    "correct": 0,
    "answer": "30",
    "solution": "Sum = 28 + 21 + 39 + 33 + 36 + 23 = 180\nMean = 180/6 = 30",
    "exam": "MTS - 5 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 621,
    "question": "Four books and eight pens were bought for ₹260. If the average price of a book is ₹35, then the average price of a pen would be:",
    "options": [
      "₹31",
      "₹5",
      "₹15",
      "₹10"
    ],
    "correct": 2,
    "answer": "₹15",
    "solution": "Books cost 4 × 35 = ₹140\nPens cost 260 − 140 = ₹120\nAverage pen price = 120/8 = ₹15",
    "exam": "MTS - 6 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 622,
    "question": "The average weight of 20 students of a class was 30.5 kg. After 6 new students joined the class, its average weight increased by 2 kg. Find the average weight of the 6 new students who joined the class (rounded off to one decimal place).",
    "options": [
      "30.5 kg",
      "32.5 kg",
      "39.2 kg",
      "38.5 kg"
    ],
    "correct": 2,
    "answer": "39.2 kg",
    "solution": "Old total = 20 × 30.5 = 610\nNew total = 26 × 32.5 = 845\n6 new students = 235, average = 235/6 ≈ 39.2 kg",
    "exam": "MTS - 6 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 623,
    "question": "A batsman makes 96 runs in the 13th innings and thus his average increases by 3. Find his average after 13 innings.",
    "options": [
      "65",
      "50",
      "70",
      "60"
    ],
    "correct": 3,
    "answer": "60",
    "solution": "Let average after 12 innings = x\n12x + 96 = 13(x + 3), so x = 57\nAverage after 13 innings = 60",
    "exam": "MTS - 6 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 624,
    "question": "In ABC club, 88% members are men and 12% members are women. If the average age of the men is 25 years and that of the women is 50 years, then what is the average age of all the members?",
    "options": [
      "27",
      "28",
      "26",
      "29"
    ],
    "correct": 1,
    "answer": "28",
    "solution": "Average = 0.88 × 25 + 0.12 × 50\n= 22 + 6 = 28 years",
    "exam": "MTS - 6 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 625,
    "question": "The average of four consecutive odd numbers is 58. What is the lowest number?",
    "options": [
      "51",
      "57",
      "55",
      "53"
    ],
    "correct": 2,
    "answer": "55",
    "solution": "Numbers: x, x+2, x+4, x+6; average = x + 3\nx + 3 = 58, so x = 55",
    "exam": "MTS - 6 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 626,
    "question": "What is the average of the prime numbers between 46 and 99, correct to two decimal places?",
    "options": [
      "80.27",
      "82.70",
      "70.82",
      "72.80"
    ],
    "correct": 2,
    "answer": "70.82",
    "solution": "Primes: 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97 (11 primes)\nSum = 779\nAverage = 779 ÷ 11 = 70.82",
    "exam": "MTS - 6 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 627,
    "question": "In April, Mr. Khan observed that his balance in his bank account is ₹5,600 for the first 24 days, ₹12,000 for the next two days and ₹37,500 in the last 4 days of the month. What is his daily average balance for April?",
    "options": [
      "₹10,280",
      "₹15,280",
      "₹10,480",
      "₹14,280"
    ],
    "correct": 0,
    "answer": "₹10,280",
    "solution": "April has 30 days\nTotal = 5600 × 24 + 12000 × 2 + 37500 × 4 = 134400 + 24000 + 150000 = 308400\nAverage = 308400 ÷ 30 = ₹10,280",
    "exam": "MTS - 6 Sep 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 628,
    "question": "The average runs of a cricket player of 10 innings were 40. How many runs must she make in her next inning so as to increase her average of runs by 3?",
    "options": [
      "43",
      "53",
      "73",
      "63"
    ],
    "correct": 2,
    "answer": "73",
    "solution": "Total runs in 10 innings = 400\nRequired total in 11 innings = 11 × 43 = 473\nRuns needed = 473 − 400 = 73",
    "exam": "MTS - 8 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 629,
    "question": "The average of five consecutive numbers is 53. What is the biggest of these numbers?",
    "options": [
      "52",
      "55",
      "53",
      "54"
    ],
    "correct": 1,
    "answer": "55",
    "solution": "The middle (3rd) number equals the average = 53\nNumbers: 51, 52, 53, 54, 55\nBiggest = 55",
    "exam": "MTS - 8 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 630,
    "question": "The average of five consecutive odd numbers is 37. What is the sum of the highest and the lowest number?",
    "options": [
      "8",
      "74",
      "41",
      "66"
    ],
    "correct": 1,
    "answer": "74",
    "solution": "Middle number = 37\nNumbers: 33, 35, 37, 39, 41\nHighest + lowest = 41 + 33 = 74",
    "exam": "MTS - 8 May 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 631,
    "question": "There are 48 students in a class. Their average weight is 48 kg. When one student leaves the class, the average weight reduces by 200 grams. What is the weight of the student who left the class?",
    "options": [
      "57.4 kg",
      "54.7 kg",
      "45.7 kg",
      "47.5 kg"
    ],
    "correct": 0,
    "answer": "57.4 kg",
    "solution": "Total weight = 48 × 48 = 2304 kg\nNew total = 47 × 47.8 = 2246.6 kg\nWeight of student who left = 2304 − 2246.6 = 57.4 kg",
    "exam": "MTS - 8 Sep 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 632,
    "question": "The average weight of A, B and C is 43 kg. If the average weight of A and B is 40 kg and that of B and C is 41 kg, then the weight (in kg) of B is?",
    "options": [
      "41",
      "43",
      "33",
      "37"
    ],
    "correct": 2,
    "answer": "33",
    "solution": "A + B + C = 129, A + B = 80, B + C = 82\nB = 80 + 82 − 129 = 33 kg",
    "exam": "MTS - 8 Sep 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 633,
    "question": "The average of a batsman in 20 innings is 41 runs. In the next inning, he scored 41 runs. What will be his new average?",
    "options": [
      "39",
      "41",
      "38",
      "36"
    ],
    "correct": 1,
    "answer": "41",
    "solution": "Scoring exactly the current average leaves the average unchanged\n(20 × 41 + 41) ÷ 21 = 41",
    "exam": "MTS - 8 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 634,
    "question": "A student's marks were incorrectly entered as 44 instead of 86. Due to this, the average of the class got decreased by 3/2. What is the number of students in the class?",
    "options": [
      "24",
      "28",
      "36",
      "30"
    ],
    "correct": 1,
    "answer": "28",
    "solution": "Shortfall in total = 86 − 44 = 42\nDrop in average = 42/n = 3/2\nn = 28",
    "exam": "MTS - 8 Sep 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 635,
    "question": "The average age of 15 members of a committee is increased by 4 years when two members whose ages are 60 years and 70 years are replaced by the two new members. What is the average age of the new members?",
    "options": [
      "105 years",
      "80 years",
      "85 years",
      "95 years"
    ],
    "correct": 3,
    "answer": "95 years",
    "solution": "Total age rises by 15 × 4 = 60 years\nNew members' total = 60 + 70 + 60 = 190\nAverage = 190 ÷ 2 = 95 years",
    "exam": "MTS - 9 May 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 636,
    "question": "The average of five consecutive odd numbers is 15. What is the smallest of these five numbers?",
    "options": [
      "11",
      "13",
      "15",
      "9"
    ],
    "correct": 0,
    "answer": "11",
    "solution": "The middle number equals the average = 15\nNumbers: 11, 13, 15, 17, 19\nSmallest = 11",
    "exam": "MTS - 9 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 637,
    "question": "The average of the series 500, 505, 515, 530, 550 is:",
    "options": [
      "520",
      "515",
      "505",
      "530"
    ],
    "correct": 0,
    "answer": "520",
    "solution": "Sum = 500 + 505 + 515 + 530 + 550 = 2600\nAverage = 2600 ÷ 5 = 520",
    "exam": "MTS - 9 May 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 638,
    "question": "The average weight of a class of 24 students is 35 kg. When the teacher's weight is also included, the average increases by 400 grams. Find the teacher's weight.",
    "options": [
      "45 kg",
      "65 kg",
      "35 kg",
      "55 kg"
    ],
    "correct": 0,
    "answer": "45 kg",
    "solution": "Total of students = 24 × 35 = 840 kg\nNew total = 25 × 35.4 = 885 kg\nTeacher = 885 − 840 = 45 kg",
    "exam": "CGL - 10 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 639,
    "question": "The average weight of 15 players of a cricket team is 68 kg. If the captain, who weighs 80 kg, is replaced by a new player, the average weight of the team decreases by 0.8 kg. What is the weight of the new player?",
    "options": [
      "56 kg",
      "68 kg",
      "72 kg",
      "92 kg"
    ],
    "correct": 1,
    "answer": "68 kg",
    "solution": "Total decrease = 15 × 0.8 = 12 kg\nNew player = 80 − 12 = 68 kg",
    "exam": "CGL - 10 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 640,
    "question": "What is the value of (2x + 7y), if mean of the following distribution is 53?\nClass | 0-20 | 20-40 | 40-60 | 60-80 | 80-100 | Total\nFrequency | 7 | 11 | x | 8 | y | 60",
    "options": [
      "137",
      "127",
      "133",
      "151"
    ],
    "correct": 2,
    "answer": "133",
    "solution": "7 + 11 + x + 8 + y = 60 → x + y = 34\nΣfx = 70 + 330 + 50x + 560 + 90y = 53 × 60 = 3180 → 5x + 9y = 222\n5(34 − y) + 9y = 222 → y = 13, x = 21\n2x + 7y = 42 + 91 = 133",
    "exam": "CGL - 12 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 641,
    "question": "The average of five numbers is 27, and when one number is excluded the average becomes 25. Find the excluded number.",
    "options": [
      "45",
      "35",
      "55",
      "65"
    ],
    "correct": 1,
    "answer": "35",
    "solution": "Sum of five numbers = 5 × 27 = 135\nSum of remaining four = 4 × 25 = 100\nExcluded number = 135 − 100 = 35",
    "exam": "CGL - 12 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 642,
    "question": "What is the average of all integers between 100 and 250 that are exactly divisible by 11?",
    "options": [
      "176",
      "186",
      "196",
      "146"
    ],
    "correct": 0,
    "answer": "176",
    "solution": "Multiples of 11 in range: 110, 121, …, 242\nThey form an AP, so average = (first + last)/2\n= (110 + 242)/2 = 176",
    "exam": "CGL - 12 Sep 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 643,
    "question": "The average of 15 numbers is 80. The average of the first 6 numbers is 72. The average of the next 6 numbers is 25% more than the average of the first 6 numbers. The 13th number is 8 more than the 15th number, and the 14th number is 10 less than the 15th number. What is the average of the 13th and 14th numbers?",
    "options": [
      "70.89",
      "85",
      "75.67",
      "80.65"
    ],
    "correct": 2,
    "answer": "75.67",
    "solution": "Total = 15 × 80 = 1200; first 6 = 432; next 6 = 6 × 90 = 540\nLast three = 1200 − 972 = 228\nLet 15th = x: (x + 8) + (x − 10) + x = 228 → x = 230/3\n13th + 14th = 2x − 2 = 454/3\nAverage = 227/3 ≈ 75.67",
    "exam": "CGL - 12 Sep 2025 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 644,
    "question": "In a team of 75 employees, the average monthly sales per employee is ₹1.8 lakh. If 30 junior employees average ₹1.2 lakh each, what is the average monthly sales figure (in ₹ lakh) for the senior employees?",
    "options": [
      "₹4.2 lakh",
      "₹2.2 lakh",
      "₹2.8 lakh",
      "₹2.7 lakh"
    ],
    "correct": 1,
    "answer": "₹2.2 lakh",
    "solution": "Total = 75 × 1.8 = 135 lakh\nJuniors = 30 × 1.2 = 36 lakh\nSeniors (45) = 99 lakh → average = 99/45 = ₹2.2 lakh",
    "exam": "CGL - 12 Sep 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 645,
    "question": "Three groups of students have average ages 18, 20 and 22 respectively. If the numbers of students in the three groups are in the ratio 2 : 3 : 5, what is the overall average age?",
    "options": [
      "19.6",
      "20.6",
      "15.6",
      "14.6"
    ],
    "correct": 1,
    "answer": "20.6",
    "solution": "Weighted total = 2 × 18 + 3 × 20 + 5 × 22 = 36 + 60 + 110 = 206\nAverage = 206 ÷ 10 = 20.6",
    "exam": "CGL - 12 Sep 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 646,
    "question": "The average of 11 numbers is 68. If the average of the first five is 63 and the average of the last five is 72, find the 6th number.",
    "options": [
      "73",
      "74",
      "75",
      "76"
    ],
    "correct": 0,
    "answer": "73",
    "solution": "Total = 11 × 68 = 748\nFirst five = 315, last five = 360\n6th number = 748 − 315 − 360 = 73",
    "exam": "CGL - 12 Sep 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 647,
    "question": "What is the average of all integers between 300 and 450 that are exactly divisible by 13?",
    "options": [
      "277",
      "377",
      "477",
      "577"
    ],
    "correct": 1,
    "answer": "377",
    "solution": "First multiple = 312 (13 × 24), last = 442 (13 × 34)\nThey form an AP, so average = (312 + 442)/2 = 377",
    "exam": "CGL - 12 Sep 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 648,
    "question": "The average of 5 numbers is 20. If each number is multiplied by 2, what will be the new average?",
    "options": [
      "30",
      "40",
      "20",
      "10"
    ],
    "correct": 1,
    "answer": "40",
    "solution": "Multiplying every number by 2 multiplies the average by 2.\nNew average = 20 × 2 = 40",
    "exam": "CGL - 13 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 649,
    "question": "A student's average marks in 8 tests were 74. To achieve an average of at least 76 after 9 tests, what minimum marks must the student score in the ninth test?",
    "options": [
      "76",
      "90",
      "92",
      "94"
    ],
    "correct": 2,
    "answer": "92",
    "solution": "Total needed after 9 tests = 76 × 9 = 684\nTotal so far = 74 × 8 = 592\nNinth test = 684 − 592 = 92",
    "exam": "CGL - 13 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 650,
    "question": "A cricketer's average score over a series of matches is 42. If she scores 138 runs in the next match, her average increases to 46. How many matches did she play before this?",
    "options": [
      "23",
      "22",
      "24",
      "26"
    ],
    "correct": 0,
    "answer": "23",
    "solution": "Let n be the earlier matches: 42n + 138 = 46(n + 1).\n138 − 46 = 4n, so n = 23.",
    "exam": "CGL - 13 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 651,
    "question": "The average of 15 numbers is 72. The average of the first 6 numbers is 65. The average of the next 5 numbers is 20% higher than the average of the first 6. The 12th number is 8 less than the 15th, and the 13th is 5 greater than the 15th, and the 14th number is 78. What is the average of the 12th and 13th numbers?",
    "options": [
      "73.5",
      "80",
      "78",
      "76.5"
    ],
    "correct": 0,
    "answer": "73.5",
    "solution": "Total = 15 × 72 = 1080; first 6 = 390; next 5 = 5 × 78 = 390.\nNumbers 12 to 15 = 1080 − 780 = 300, so 12th + 13th + 15th = 300 − 78 = 222.\nLet 15th = x: (x − 8) + (x + 5) + x = 222, so x = 75.\n12th = 67, 13th = 80; average = 73.5.",
    "exam": "CGL - 13 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Hard"
  },
  {
    "id": 652,
    "question": "The average monthly salary of 30 workers is ₹35,000. The average salary of 10 junior staff is ₹25,000. What is the average salary for the remaining workers?",
    "options": [
      "₹37,500",
      "₹40,000",
      "₹42,500",
      "₹45,000"
    ],
    "correct": 1,
    "answer": "₹40,000",
    "solution": "Total = 30 × 35,000 = 10,50,000.\nJunior total = 2,50,000; the other 20 earn 8,00,000.\nAverage = 8,00,000 ÷ 20 = ₹40,000.",
    "exam": "CGL - 13 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 653,
    "question": "A student's average score in 12 exams is 72. If his highest score is excluded, the average becomes 70. What is his highest score?",
    "options": [
      "92",
      "94",
      "96",
      "98"
    ],
    "correct": 1,
    "answer": "94",
    "solution": "Total of 12 = 12 × 72 = 864.\nTotal of other 11 = 11 × 70 = 770.\nHighest = 864 − 770 = 94.",
    "exam": "CGL - 13 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 654,
    "question": "The average of 7 numbers is 30. If the average of the first three numbers is 25 and the average of the last three numbers is 35, what is the value of the fourth number?",
    "options": [
      "40",
      "30",
      "50",
      "60"
    ],
    "correct": 1,
    "answer": "30",
    "solution": "Total = 7 × 30 = 210\nFirst three = 75, last three = 105\nFourth = 210 − 75 − 105 = 30",
    "exam": "CGL - 14 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 655,
    "question": "Three numbers are such that when the average of any two is added to the third, the results are 200, 180, and 160. What is the average of the three numbers?",
    "options": [
      "80",
      "85",
      "90",
      "95"
    ],
    "correct": 2,
    "answer": "90",
    "solution": "Let the sum be S. (a + b)/2 + c = (S + c)/2\nAdding all three: (3S + S)/2 = 2S = 200 + 180 + 160 = 540\nS = 270, average = 90",
    "exam": "CGL - 14 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 656,
    "question": "The average age of 30 students in a class is 15 years. When a new student is admitted, the average increases by 0.5 years. What is the age of the new student?",
    "options": [
      "30.5",
      "23.5",
      "24.5",
      "35.5"
    ],
    "correct": 0,
    "answer": "30.5",
    "solution": "Old total = 30 × 15 = 450\nNew total = 31 × 15.5 = 480.5\nNew student = 480.5 − 450 = 30.5 years",
    "exam": "CGL - 14 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 657,
    "question": "The monthly average salary for 6 employees plus one manager is ₹18,000. If the manager earns ₹30,000, what is the average salary of the 6 employees?",
    "options": [
      "₹16,800",
      "₹17,000",
      "₹16,000",
      "₹15,600"
    ],
    "correct": 2,
    "answer": "₹16,000",
    "solution": "Total of 7 = 7 × 18,000 = 1,26,000\nEmployees = 1,26,000 − 30,000 = 96,000\nAverage = 96,000 ÷ 6 = ₹16,000",
    "exam": "CGL - 14 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 658,
    "question": "A factory has 100 workers, of whom 40% are women. The average monthly salary of women is ₹50,000, while men earn ₹60,000. What is the overall average monthly salary (in ₹000s) of the workforce?",
    "options": [
      "56",
      "56.5",
      "57",
      "57.5"
    ],
    "correct": 0,
    "answer": "56",
    "solution": "Weighted average = 0.4 × 50 + 0.6 × 60\n= 20 + 36 = 56 (₹000s)",
    "exam": "CGL - 14 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 659,
    "question": "In a society, men, women and children live. The average ages of men, women, and children are 48, 42, and 12, respectively. The average age of men and women is 46, while the average age of women and children is 30. So what will be the average age of children and men?",
    "options": [
      "24 years",
      "39 years",
      "42 years",
      "45 years"
    ],
    "correct": 1,
    "answer": "39 years",
    "solution": "48m + 42w = 46(m + w) → m = 2w\n42w + 12c = 30(w + c) → c = 2w/3\nMen and children: (96w + 8w)/(2w + 2w/3) = 104w/(8w/3) = 39 years",
    "exam": "CGL - 15 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Hard"
  },
  {
    "id": 660,
    "question": "The average height of 15 students is 160 cm. If two students leave, the new average becomes 159 cm. What is the average height of the two students who left?",
    "options": [
      "164.5 cm",
      "166.5 cm",
      "168.5 cm",
      "170.5 cm"
    ],
    "correct": 1,
    "answer": "166.5 cm",
    "solution": "Total of 15 = 15 × 160 = 2400 cm\nTotal of 13 = 13 × 159 = 2067 cm\nTwo students together = 2400 − 2067 = 333 cm\nAverage = 333 ÷ 2 = 166.5 cm",
    "exam": "CGL - 15 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 661,
    "question": "What is the average of all numbers between 2000 and 2400 that are divisible by 50?",
    "options": [
      "2200",
      "2175",
      "2250",
      "2300"
    ],
    "correct": 0,
    "answer": "2200",
    "solution": "Numbers: 2050, 2100, …, 2350 (an arithmetic sequence)\nAverage = (first + last)/2 = (2050 + 2350)/2 = 2200",
    "exam": "CGL - 15 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 662,
    "question": "Three numbers are such that when the sum of any two of them is added to one-fourth of the third, the results are 156, 148, and 140 respectively. What is the average of the three numbers?",
    "options": [
      "56.88",
      "60",
      "65.77",
      "68"
    ],
    "correct": 2,
    "answer": "65.77",
    "solution": "Adding all three equations: 2S + S/4 = 156 + 148 + 140 = 444\n9S/4 = 444, so S = 197.33\nAverage = 197.33 ÷ 3 ≈ 65.78, i.e. about 65.77",
    "exam": "CGL - 15 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 663,
    "question": "Given that the average of five numbers is 27, and that excluding one number results in an average of 25 for the remaining four numbers, determine the value of the excluded number.",
    "options": [
      "45",
      "35",
      "55",
      "75"
    ],
    "correct": 1,
    "answer": "35",
    "solution": "Sum of five = 5 × 27 = 135\nSum of four = 4 × 25 = 100\nExcluded number = 135 − 100 = 35",
    "exam": "CGL - 16 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 664,
    "question": "A village health centre recorded the number of patients attending over six days in a bar diagram: 120, 150, 130, 140, 110, and 160. Based on this data, what is the average number of patients per day?",
    "options": [
      "145",
      "140",
      "135",
      "130"
    ],
    "correct": 2,
    "answer": "135",
    "solution": "Sum = 120 + 150 + 130 + 140 + 110 + 160 = 810\nAverage = 810 ÷ 6 = 135",
    "exam": "CGL - 16 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 665,
    "question": "The average of 11 numbers is 48. When one number is removed, the average becomes 45. What number was removed?",
    "options": [
      "72",
      "78",
      "81",
      "84"
    ],
    "correct": 1,
    "answer": "78",
    "solution": "Total of 11 = 11 × 48 = 528\nTotal of 10 = 10 × 45 = 450\nRemoved = 528 − 450 = 78",
    "exam": "CGL - 16 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 666,
    "question": "There are 7 consecutive integers and 6 consecutive integers. The average of the 7 integers is 3 less than the average of the 6 integers. The sum of the 6 integers is 6 more than the sum of the 7 integers. Find the average of the 7 integers.",
    "options": [
      "7",
      "8",
      "12",
      "10"
    ],
    "correct": 2,
    "answer": "12",
    "solution": "Let the average of the 7 integers be a, so their sum is 7a\nSum of the 6 integers = 6(a + 3) = 6a + 18\n6a + 18 = 7a + 6, so a = 12",
    "exam": "CGL - 16 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 667,
    "question": "The average weight of a team of 10 players increases by 2.5 kg when two players weighing 58 kg and 62 kg are replaced by two new players. What is the average weight of these two new players?",
    "options": [
      "70 kg",
      "72.5 kg",
      "75 kg",
      "77.5 kg"
    ],
    "correct": 1,
    "answer": "72.5 kg",
    "solution": "Total rises by 10 × 2.5 = 25 kg\nNew pair = 58 + 62 + 25 = 145 kg\nAverage = 145 ÷ 2 = 72.5 kg",
    "exam": "CGL - 16 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 668,
    "question": "The average weight of 11 players is 72 kg. If the coach's weight is excluded, the average decreases by 1 kg. What is the weight of the coach?",
    "options": [
      "81 kg",
      "82 kg",
      "83 kg",
      "84 kg"
    ],
    "correct": 1,
    "answer": "82 kg",
    "solution": "Total of the 11 (coach included) = 11 × 72 = 792 kg\nWithout the coach, 10 remain with average 71 → 710 kg\nCoach = 792 − 710 = 82 kg",
    "exam": "CGL - 16 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 669,
    "question": "The average height of 50 students was calculated as 170 cm. Later, it was found that the height of one student was misread as 178 cm instead of 158 cm. Find the correct average height.",
    "options": [
      "169.2 cm",
      "170.4 cm",
      "169.6 cm",
      "171.2 cm"
    ],
    "correct": 2,
    "answer": "169.6 cm",
    "solution": "Total was 20 cm too high\nAverage falls by 20/50 = 0.4 cm\nCorrect average = 170 − 0.4 = 169.6 cm",
    "exam": "CGL - 17 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 670,
    "question": "The average weight of 25 workers is 64 kg. If the manager is excluded, the average weight decreases by 1 kg. What is the weight of the manager?",
    "options": [
      "88 kg",
      "89 kg",
      "90 kg",
      "91 kg"
    ],
    "correct": 0,
    "answer": "88 kg",
    "solution": "Total of the 25 (manager included) = 25 × 64 = 1600 kg\nWithout the manager, 24 remain with average 63 → 1512 kg\nManager = 1600 − 1512 = 88 kg",
    "exam": "CGL - 17 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 671,
    "question": "A batsman typically scores 40 runs in 20 innings. To raise his average by two, how many runs does he need to score in the twenty-first inning?",
    "options": [
      "80",
      "82",
      "79",
      "86"
    ],
    "correct": 1,
    "answer": "82",
    "solution": "Reading: his average over 20 innings is 40, so total = 800\nNew average = 42 over 21 innings, total = 882\nRuns needed = 882 − 800 = 82",
    "exam": "CGL - 1 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 672,
    "question": "Three numbers are in the ratio 3:5:7. If their average is 60, what is the difference between the largest and the smallest number?",
    "options": [
      "36",
      "42",
      "48",
      "54"
    ],
    "correct": 2,
    "answer": "48",
    "solution": "Sum = 3 × 60 = 180; total parts = 15, so 1 part = 12.\nNumbers: 36, 60, 84.\nDifference = 84 − 36 = 48.",
    "exam": "CGL - 20 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 673,
    "question": "The average of a group of 9 numbers is 45. If the first five numbers have an average of 42 and the last five numbers have an average of 49, what is the fifth number?",
    "options": [
      "48",
      "50",
      "52",
      "54"
    ],
    "correct": 1,
    "answer": "50",
    "solution": "Total of 9 numbers = 9 × 45 = 405\nFirst five + last five = 5×42 + 5×49 = 210 + 245 = 455\nThe fifth number is counted twice: 455 − 405 = 50",
    "exam": "CGL - 21 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 674,
    "question": "The average weight of 12 boxes is 20 kg. If the heaviest box weighs 25 kg and the lightest weighs 11 kg, what is the average weight of the remaining boxes?",
    "options": [
      "19.8 kg",
      "20.4 kg",
      "20.6 kg",
      "21.2 kg"
    ],
    "correct": 1,
    "answer": "20.4 kg",
    "solution": "Total = 12 × 20 = 240 kg\nRemaining 10 boxes = 240 − 25 − 11 = 204 kg\nAverage = 204 ÷ 10 = 20.4 kg",
    "exam": "CGL - 21 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 675,
    "question": "If the average of a, b, and c is 60, and the average of a and b is 55, what is the value of c?",
    "options": [
      "75",
      "65",
      "70",
      "80"
    ],
    "correct": 2,
    "answer": "70",
    "solution": "a + b + c = 180\na + b = 110\nc = 180 − 110 = 70",
    "exam": "CGL - 21 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 676,
    "question": "There are 125 students in a hostel. Food is provided to them by the hostel mess. Due to new admissions, 60 new students join the mess, and the daily expenses of the mess increase by ₹1,650, while the average expenditure per head diminishes by ₹24. What was the original daily expenditure (in ₹, to the nearest tens) of the mess?",
    "options": [
      "12980",
      "16280",
      "18290",
      "12690"
    ],
    "correct": 3,
    "answer": "12690",
    "solution": "Let the original average be a; original expense = 125a.\n185(a − 24) = 125a + 1650 gives 60a = 6090, so a = 101.5.\nOriginal expense = 125 × 101.5 = 12687.5 ≈ ₹12,690.",
    "exam": "CGL - 22 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 677,
    "question": "The average of 5 consecutive odd natural numbers is 27. Previous 5 consecutive odd natural numbers to these 5 odd natural numbers are also included. What will be the average of newly added numbers?",
    "options": [
      "9",
      "17",
      "15",
      "11"
    ],
    "correct": 1,
    "answer": "17",
    "solution": "The numbers are 23, 25, 27, 29, 31.\nThe previous five odd numbers are 13, 15, 17, 19, 21.\nTheir average = 17.",
    "exam": "CGL - 22 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 678,
    "question": "If the average temperature for Monday, Tuesday, and Wednesday was 40°C, the average for Tuesday, Wednesday, and Thursday was 40°C. If the temperature on Thursday was 40°C, what was the temperature on Monday?",
    "options": [
      "50°C",
      "40°C",
      "30°C",
      "20°C"
    ],
    "correct": 1,
    "answer": "40°C",
    "solution": "Mon + Tue + Wed = 120 and Tue + Wed + Thu = 120\nSo Mon = Thu = 40°C",
    "exam": "CGL - 22 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 679,
    "question": "The average weight of 30 students in a class is 50 kg. If the weight of the teacher is added, the average rises to 51 kg. What is the teacher's weight?",
    "options": [
      "75 kg",
      "78 kg",
      "80 kg",
      "81 kg"
    ],
    "correct": 3,
    "answer": "81 kg",
    "solution": "Total of 30 students = 30 × 50 = 1500 kg.\nTotal of 31 people = 31 × 51 = 1581 kg.\nTeacher = 1581 − 1500 = 81 kg.",
    "exam": "CGL - 22 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 680,
    "question": "The average score of 40 students in an exam is 75. If the marks of one student were wrongly entered as 95 instead of 55, what is the CORRECT average?",
    "options": [
      "74.5",
      "76",
      "74",
      "73.5"
    ],
    "correct": 2,
    "answer": "74",
    "solution": "Wrong total = 40 × 75 = 3000.\nCorrect total = 3000 − 95 + 55 = 2960.\nCorrect average = 2960 ÷ 40 = 74.",
    "exam": "CGL - 22 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 681,
    "question": "The average weight of 12 children increases by 1.5 kg when a new child comes in place of one child who weighed 42 kg. What might be the weight of the new child?",
    "options": [
      "61 kg",
      "62 kg",
      "60 kg",
      "59 kg"
    ],
    "correct": 2,
    "answer": "60 kg",
    "solution": "Total increase = 12 × 1.5 = 18 kg\nNew child = 42 + 18 = 60 kg",
    "exam": "CGL - 23 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 682,
    "question": "The average of 20 numbers was calculated as 35. It was later discovered that a number 85 was misread as 45. What is the correct average?",
    "options": [
      "54",
      "37",
      "24",
      "47"
    ],
    "correct": 1,
    "answer": "37",
    "solution": "Wrong total = 20 × 35 = 700.\nCorrect total = 700 − 45 + 85 = 740.\nCorrect average = 740 ÷ 20 = 37.",
    "exam": "CGL - 23 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 683,
    "question": "The average of 5 consecutive multiples of 7 is 84. What is the largest multiple in this sequence?",
    "options": [
      "70",
      "91",
      "98",
      "105"
    ],
    "correct": 2,
    "answer": "98",
    "solution": "For 5 equally spaced numbers the average is the middle one: 84.\nThe numbers are 70, 77, 84, 91, 98.\nLargest = 98.",
    "exam": "CGL - 23 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 684,
    "question": "The average of a certain number of quantities is 60. If each quantity is multiplied by 3, what will be the new average?",
    "options": [
      "60",
      "180",
      "120",
      "240"
    ],
    "correct": 1,
    "answer": "180",
    "solution": "Multiplying every value by 3 multiplies the average by 3\nNew average = 60 × 3 = 180",
    "exam": "CGL - 23 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 685,
    "question": "A group of 6 friends went to a cafe. If 5 of them paid Rs. 300 each and the sixth paid Rs. y, the average bill per person came out to be Rs. 320. What is the value of y?",
    "options": [
      "Rs. 400",
      "Rs. 420",
      "Rs. 450",
      "Rs. 380"
    ],
    "correct": 1,
    "answer": "Rs. 420",
    "solution": "Total = 6 × 320 = Rs. 1,920\nFive paid 5 × 300 = Rs. 1,500\ny = 1920 − 1500 = Rs. 420",
    "exam": "CGL - 23 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 686,
    "question": "A group of 6 students went on a trip and spent Rs. 1200 in total. If one of them spent Rs. 300 while the rest spent equally, what was the average spending of the other 5 students?",
    "options": [
      "Rs. 180",
      "Rs. 200",
      "Rs. 220",
      "Rs. 240"
    ],
    "correct": 0,
    "answer": "Rs. 180",
    "solution": "Spending of the other 5 = 1200 − 300 = 900.\nAverage = 900 ÷ 5 = Rs. 180.",
    "exam": "CGL - 23 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 687,
    "question": "A student took 7 tests and had an average of 72. If his average after 8 tests increased to 73, what was his score on the 8th test?",
    "options": [
      "79",
      "78",
      "80",
      "81"
    ],
    "correct": 2,
    "answer": "80",
    "solution": "Total of 7 tests = 7 × 72 = 504.\nTotal of 8 tests = 8 × 73 = 584.\n8th test score = 584 − 504 = 80.",
    "exam": "CGL - 23 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 688,
    "question": "The average of 5 different numbers is 24. If the smallest number is 15, what is the average of the remaining four numbers?",
    "options": [
      "27.25",
      "26.25",
      "25.5",
      "24.5"
    ],
    "correct": 1,
    "answer": "26.25",
    "solution": "Sum of 5 numbers = 5 × 24 = 120.\nSum of the other four = 120 − 15 = 105.\nAverage = 105 ÷ 4 = 26.25.",
    "exam": "CGL - 23 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 689,
    "question": "The average score of 25 students in a test is 68. The top 5 scorers had an average of 80, and the lowest 5 had an average of 50. What is the average of the remaining 15 students?",
    "options": [
      "70",
      "68",
      "72",
      "66"
    ],
    "correct": 0,
    "answer": "70",
    "solution": "Total = 25 × 68 = 1700.\nTop 5 = 400, lowest 5 = 250.\nRemaining 15 = 1700 − 650 = 1050; average = 1050 ÷ 15 = 70.",
    "exam": "CGL - 23 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 690,
    "question": "There are 85 members in group A, 23 members in group B and 42 members in group C. All the members of these groups went to a restaurant. The average amounts spent on each member of groups A, B and C are ₹407, ₹365 and ₹280, respectively. The overall average amount (in ₹) spent per member is:",
    "options": [
      "362",
      "363",
      "368",
      "365"
    ],
    "correct": 3,
    "answer": "365",
    "solution": "Total = 85 × 407 + 23 × 365 + 42 × 280\n= 34595 + 8395 + 11760 = 54750\nMembers = 150, average = 54750 ÷ 150 = ₹365",
    "exam": "CGL - 24 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 691,
    "question": "A cricketer has played 8 innings with an average score of 40. In the next inning, he scores 80. What will be the new average?",
    "options": [
      "40.44",
      "46.44",
      "44.44",
      "48.44"
    ],
    "correct": 2,
    "answer": "44.44",
    "solution": "Total of 8 innings = 8 × 40 = 320\nNew total = 320 + 80 = 400\nNew average = 400 ÷ 9 = 44.44",
    "exam": "CGL - 24 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 692,
    "question": "In a company, the average salary of 5 junior employees is Rs. 30,000, and that of 4 senior employees is Rs. 60,000. What is the combined average salary?",
    "options": [
      "Rs. 30,333.33",
      "Rs. 30,000.33",
      "Rs. 33,333.33",
      "Rs. 43,333.33"
    ],
    "correct": 3,
    "answer": "Rs. 43,333.33",
    "solution": "Total = 5 × 30,000 + 4 × 60,000 = 3,90,000\nCombined average = 3,90,000 ÷ 9 = Rs. 43,333.33",
    "exam": "CGL - 24 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 693,
    "question": "In a company, the average salary of 5 engineers is Rs. 60,000. If one engineer leaves and the average salary becomes Rs. 58,000, what was the salary of the engineer who left?",
    "options": [
      "Rs. 70,000",
      "Rs. 68,000",
      "Rs. 64,000",
      "Rs. 62,000"
    ],
    "correct": 1,
    "answer": "Rs. 68,000",
    "solution": "Total of 5 = 5 × 60,000 = 3,00,000\nTotal of 4 = 4 × 58,000 = 2,32,000\nSalary of the one who left = 3,00,000 − 2,32,000 = Rs. 68,000",
    "exam": "CGL - 24 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 694,
    "question": "The average of 9 numbers is 63. When one number is removed, the average becomes 60. What number was removed?",
    "options": [
      "87",
      "90",
      "84",
      "78"
    ],
    "correct": 0,
    "answer": "87",
    "solution": "Total of 9 = 9 × 63 = 567\nTotal of 8 = 8 × 60 = 480\nRemoved number = 567 − 480 = 87",
    "exam": "CGL - 24 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 695,
    "question": "The average of 12 results is 75. If the top two results are excluded, the average becomes 72. What is the average of the top two results?",
    "options": [
      "90",
      "84",
      "96",
      "99"
    ],
    "correct": 0,
    "answer": "90",
    "solution": "Total of 12 = 900; total of 10 = 720\nTop two sum = 180\nAverage = 180 ÷ 2 = 90",
    "exam": "CGL - 24 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 696,
    "question": "The average of three numbers is 35. The first number is 20% more than the second, and the third is 20% less than the second. What is the second number?",
    "options": [
      "35",
      "36",
      "37.5",
      "40"
    ],
    "correct": 0,
    "answer": "35",
    "solution": "Let second = x; first = 1.2x, third = 0.8x\nSum = 3x = 3 × 35 = 105\nx = 35",
    "exam": "CGL - 24 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 697,
    "question": "The average score of a batsman in 20 innings is 42. If his highest score of 120 is excluded, what is the new average?",
    "options": [
      "37.89",
      "38.89",
      "39.89",
      "36.89"
    ],
    "correct": 0,
    "answer": "37.89",
    "solution": "Total runs = 20 × 42 = 840\nWithout 120: 840 − 120 = 720 in 19 innings\nNew average = 720 ÷ 19 ≈ 37.89",
    "exam": "CGL - 25 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 698,
    "question": "The average of 8 numbers is 56. If two of them are removed and the new average becomes 54, what is the average of the two removed numbers?",
    "options": [
      "60",
      "61",
      "62",
      "63"
    ],
    "correct": 2,
    "answer": "62",
    "solution": "Total of 8 = 8 × 56 = 448\nTotal of 6 = 6 × 54 = 324\nSum of removed two = 124, average = 62",
    "exam": "CGL - 25 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 699,
    "question": "A class of 60 students has an average score of 75. If 5 new students are added and the class average increases by 1, what is the average score of the 5 new students?",
    "options": [
      "90",
      "85",
      "80",
      "88"
    ],
    "correct": 3,
    "answer": "88",
    "solution": "Old total = 60 × 75 = 4500\nNew total = 65 × 76 = 4940\nNew students' total = 440, average = 88",
    "exam": "CGL - 25 Sep 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 700,
    "question": "If the average of ten numbers is 50 and the average of the first six numbers is 45, what is the average of the last four numbers?",
    "options": [
      "55",
      "62.5",
      "60",
      "57.5"
    ],
    "correct": 3,
    "answer": "57.5",
    "solution": "Total of 10 = 500, total of first 6 = 270\nLast 4 total = 230, average = 230/4 = 57.5",
    "exam": "CGL - 25 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 701,
    "question": "An investor tracks 5 stocks. Four of them have an average return of 8%. If the overall average return is 9%, what was the return on the fifth stock?",
    "options": [
      "14%",
      "13%",
      "12%",
      "11%"
    ],
    "correct": 1,
    "answer": "13%",
    "solution": "Total of 5 = 5 × 9 = 45\nTotal of 4 = 4 × 8 = 32\nFifth stock = 45 − 32 = 13%",
    "exam": "CGL - 25 Sep 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 702,
    "question": "The average age of 10 students in a class increases by 1 year when a 30-year-old teacher joins them. What was the original average age of the students?",
    "options": [
      "18",
      "19",
      "20",
      "21"
    ],
    "correct": 1,
    "answer": "19",
    "solution": "Let average = x: 10x + 30 = 11(x + 1)\n10x + 30 = 11x + 11\nx = 19",
    "exam": "CGL - 26 Sep 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 703,
    "question": "The average weight of 8 persons increases by 2.5 kg when a new person comes in place of one of them weighing 65 kg. What is the weight of the new person?",
    "options": [
      "75 kg",
      "85 kg",
      "65 kg",
      "45 kg"
    ],
    "correct": 1,
    "answer": "85 kg",
    "solution": "Total increase = 8 × 2.5 = 20 kg\nNew person = 65 + 20 = 85 kg",
    "exam": "CGL - 27 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 704,
    "question": "Given that the average of four consecutive even numbers is 15, determine the second largest number in the sequence.",
    "options": [
      "12",
      "16",
      "14",
      "18"
    ],
    "correct": 1,
    "answer": "16",
    "solution": "Let the numbers be x, x+2, x+4, x+6; average = x + 3 = 15 → x = 12\nNumbers: 12, 14, 16, 18\nSecond largest = 16",
    "exam": "CGL - 28 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 705,
    "question": "What is the average of the first 20 positive multiples of 7?",
    "options": [
      "70.5",
      "71.5",
      "73.5",
      "77"
    ],
    "correct": 2,
    "answer": "73.5",
    "solution": "Average of 7, 14, …, 140 = (first + last)/2\n= (7 + 140)/2 = 73.5",
    "exam": "CGL - 30 Sep 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 706,
    "question": "The average of 15 numbers is 72. The average of the first 8 numbers is 69, while the average of the last 6 numbers is 75. What is the ninth number?",
    "options": [
      "66",
      "72",
      "78",
      "84"
    ],
    "correct": 2,
    "answer": "78",
    "solution": "Total = 15 × 72 = 1080\nFirst 8 = 552, last 6 = 450\nNinth = 1080 − 552 − 450 = 78",
    "exam": "CGL - 6 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 707,
    "question": "The average monthly expenditure of 36 families in a housing complex is ₹25,000. If 9 families, whose average expenditure is 40% higher than the overall initial average, move out, what is the percentage decrease in the overall average expenditure of the remaining families?",
    "options": [
      "8.00%",
      "10.00%",
      "12.50%",
      "13.33%"
    ],
    "correct": 3,
    "answer": "13.33%",
    "solution": "Total = 36 × 25000 = 9,00,000\nLeaving 9 families: 9 × 35000 = 3,15,000\nNew average = 5,85,000 ÷ 27 = 21,666.67\nDecrease = 3,333.33/25,000 = 13.33%",
    "exam": "CGL - 7 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 708,
    "question": "A group of 12 students appeared for a physics test. The average of the top 6 scores was 84.5, and the average of the bottom 6 scores was 72.75. Later, it was found that a decimal error had occurred, and one of the scores from the bottom half was mistakenly recorded as 58.2 instead of 85.2. What is the corrected overall average of the group?",
    "options": [
      "80.25",
      "79.95",
      "81.00",
      "80.875"
    ],
    "correct": 3,
    "answer": "80.875",
    "solution": "Recorded total = 6 × 84.5 + 6 × 72.75 = 507 + 436.5 = 943.5\nCorrection = 85.2 − 58.2 = 27, so total = 970.5\nAverage = 970.5 ÷ 12 = 80.875",
    "exam": "CGL - 8 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 709,
    "question": "The average weight of all the students of a class is 36.5 kg. The average weight of all the boys is 40 kg and that of all the girls is 32.3 kg. The ratio of the number of boys to the number of girls is:",
    "options": [
      "6 : 5",
      "7 : 5",
      "5 : 7",
      "5 : 6"
    ],
    "correct": 0,
    "answer": "6 : 5",
    "solution": "Boys : Girls = (36.5 − 32.3) : (40 − 36.5)\n= 4.2 : 3.5 = 6 : 5",
    "exam": "CGL - 9 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 710,
    "question": "The average of seven consecutive numbers is 20. Find the largest of these numbers.",
    "options": [
      "24",
      "23",
      "32",
      "45"
    ],
    "correct": 1,
    "answer": "23",
    "solution": "The middle (4th) number equals the average, 20\nNumbers are 17 to 23\nLargest = 23",
    "exam": "CGL - 9 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 711,
    "question": "A person spends an average of ₹1800 per month in the first four months and an average of ₹2000 per month in the next eight months. If he saves ₹5600 in a year, find his average monthly income.",
    "options": [
      "₹1200",
      "₹4500",
      "₹6500",
      "₹2400"
    ],
    "correct": 3,
    "answer": "₹2400",
    "solution": "Yearly spending = 4 × 1800 + 8 × 2000 = 23200\nYearly income = 23200 + 5600 = 28800\nMonthly average = 28800 ÷ 12 = ₹2400",
    "exam": "CGL - 9 Oct 2026 - Shift 2 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 712,
    "question": "If the mode of the data set {a, a + 2, a + 4, a + 6, a + 6, a + 6, a + 8} is 26, find a.",
    "options": [
      "10",
      "20",
      "40",
      "30"
    ],
    "correct": 1,
    "answer": "20",
    "solution": "a + 6 occurs most often, so it is the mode.\na + 6 = 26 → a = 20",
    "exam": "CGL Tier II - 19 Jan 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 713,
    "question": "A set of n values x₁, x₂, ..., xₙ has a standard deviation of 5. The standard deviation of n values x₁ − 7, x₂ − 7, ..., xₙ − 7 will be:",
    "options": [
      "0",
      "5",
      "7",
      "10"
    ],
    "correct": 1,
    "answer": "5",
    "solution": "Subtracting the same number from every value shifts the data but not its spread.\nSo the standard deviation stays 5.",
    "exam": "CGL Tier II - 19 Jan 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 714,
    "question": "The marks obtained by 9 students in a test are: 5, 8, 7, 9, 6, 7, 8, 7, 10. Determine: (i) Mode of the marks, (ii) Number of students scoring above average.",
    "options": [
      "Mode = 7, Number of students scoring above average = 4",
      "Mode = 8, Number of students scoring above average = 4",
      "Mode = 8, Number of students scoring above average = 3",
      "Mode = 7, Number of students scoring above average = 3"
    ],
    "correct": 0,
    "answer": "Mode = 7, Number of students scoring above average = 4",
    "solution": "7 occurs 3 times, so mode = 7.\nMean = 67/9 ≈ 7.44.\nAbove average: 8, 9, 8, 10 → 4 students.",
    "exam": "CGL Tier II - 19 Jan 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 715,
    "question": "The weekly expenditure (in dollars) of 5 families on groceries is: Family A = 250, Family B = 400, Family C = 350, Family D = 500, Family E = 300. Determine: (i) Average expenditure, (ii) Family spending above average, (iii) Difference between highest and lowest expenditure.",
    "options": [
      "Average = $360, Families above average = B,D, Difference = $200",
      "Average = $360, Families above average = B,D, Difference = $250",
      "Average = $360, Families above average = C,D, Difference = $250",
      "Average = $350, Families above average = B,D, Difference = $250"
    ],
    "correct": 1,
    "answer": "Average = $360, Families above average = B,D, Difference = $250",
    "solution": "Average = 1800/5 = $360.\nAbove 360: B (400) and D (500).\nDifference = 500 − 250 = $250",
    "exam": "CGL Tier II - 19 Jan 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 716,
    "question": "The average of 10 numbers is 38. If each of the first 5 numbers is increased by 4 and each of the remaining 5 numbers is decreased by 2, what will be the new average?",
    "options": [
      "38",
      "39",
      "40",
      "41"
    ],
    "correct": 1,
    "answer": "39",
    "solution": "Change in total = 5 × 4 − 5 × 2 = 10\nChange in average = 10/10 = 1\nNew average = 39",
    "exam": "CHSL - 13 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 717,
    "question": "In a group of 8 persons, 5 men and 3 women spent an average of ₹145 each. If the average spending of the men was ₹160, what was the average spending of the women?",
    "options": [
      "₹100",
      "₹110",
      "₹120",
      "₹130"
    ],
    "correct": 2,
    "answer": "₹120",
    "solution": "Total = 8 × 145 = 1160\nMen = 5 × 160 = 800\nWomen's average = 360/3 = ₹120",
    "exam": "CHSL - 14 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 718,
    "question": "The average of 9 numbers is 40. If the first five numbers have an average of 38 and the last five numbers have an average of 44, find the middle number.",
    "options": [
      "36",
      "50",
      "40",
      "46"
    ],
    "correct": 1,
    "answer": "50",
    "solution": "The 5th number is counted in both groups\nMiddle = 5 × 38 + 5 × 44 − 9 × 40\n= 190 + 220 − 360 = 50",
    "exam": "CHSL - 14 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 719,
    "question": "A student scored 25% higher marks in English than in History. If the average marks obtained in the two subjects is 90, what are his marks in History?",
    "options": [
      "56",
      "80",
      "64",
      "72"
    ],
    "correct": 1,
    "answer": "80",
    "solution": "History = H, English = 1.25H\nH + 1.25H = 180 → 2.25H = 180\nH = 80",
    "exam": "CHSL - 15 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 720,
    "question": "The average score of 20 students in a class test was calculated as 64.5. Later, it was discovered that the marks of one student were mistakenly recorded as 55 instead of 75. What is the correct average score of the class after correction?",
    "options": [
      "65.3",
      "65.5",
      "66.0",
      "64.8"
    ],
    "correct": 1,
    "answer": "65.5",
    "solution": "Total rises by 75 − 55 = 20\nAverage rises by 20/20 = 1\nCorrect average = 65.5",
    "exam": "CHSL - 15 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 721,
    "question": "A class consists of 100 students with an average age of 18 years. Later, some new students join the class. As a result, the average age becomes 17.6 years. If the average age of the new students is 16 years, find the number of students who joined later.",
    "options": [
      "20",
      "25",
      "30",
      "35"
    ],
    "correct": 1,
    "answer": "25",
    "solution": "Let x students join.\n1800 + 16x = 17.6(100 + x)\n1800 + 16x = 1760 + 17.6x → 1.6x = 40 → x = 25.",
    "exam": "CHSL - 17 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 722,
    "question": "The average of 20 numbers is 35. If each number is tripled and then 8 is subtracted from each, what will be the new average?",
    "options": [
      "95",
      "97",
      "99",
      "101"
    ],
    "correct": 1,
    "answer": "97",
    "solution": "The average undergoes the same change as each number.\nNew average = 3 × 35 − 8 = 97.",
    "exam": "CHSL - 18 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 723,
    "question": "The average age of 12 members in a team is the same as it was 3 years ago because 4 members, whose current average age is 32 years, were replaced by 4 new members. What is the average age of the newcomers?",
    "options": [
      "14 years",
      "16 years",
      "18 years",
      "23 years"
    ],
    "correct": 3,
    "answer": "23 years",
    "solution": "In 3 years the old team's total age rose by 12 × 3 = 36.\nThe replacement must cut the total by 36: 4 × 32 − 4x = 36.\n128 − 4x = 36 → x = 23 years.",
    "exam": "CHSL - 18 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 724,
    "question": "L, M, N and O have different amounts. M has 3 times the amount L has. O has 50% less than M. The amount N has equals the average of all four persons. If the sum of amounts L and N is Rs. 5,600, find the amount N has. (approximate value)",
    "options": [
      "Rs. 2,460",
      "Rs. 2,805",
      "Rs. 3,200",
      "Rs. 3,623"
    ],
    "correct": 3,
    "answer": "Rs. 3,623",
    "solution": "M = 3L, O = 1.5L\n4N = L + 3L + 1.5L + N → 3N = 5.5L → N = 11L/6\nL + N = 17L/6 = 5600 → L ≈ 1976.5\nN ≈ Rs. 3,623",
    "exam": "CHSL - 19 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Hard"
  },
  {
    "id": 725,
    "question": "The average age of 30 students is 16 years. If the teacher's age is included, the average rises by 1 year. Later, another teacher joins, and the average rises by 1 more year. What is the age of the second teacher?",
    "options": [
      "46 years",
      "48 years",
      "49 years",
      "52 years"
    ],
    "correct": 2,
    "answer": "49 years",
    "solution": "Students' total = 30 × 16 = 480\nWith first teacher: 31 × 17 = 527\nWith second teacher: 32 × 18 = 576\nSecond teacher = 576 − 527 = 49 years",
    "exam": "CHSL - 19 Nov 2025 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 726,
    "question": "In a hostel, the average age of 24 students was 16 years. Later, 6 students left and 6 new students joined. The average age of the new group became 15.5 years. If the average age of the 6 students who left was 19 years, find the average age of the 6 students who joined.",
    "options": [
      "12 years",
      "17 years",
      "13 years",
      "13.5 years"
    ],
    "correct": 1,
    "answer": "17 years",
    "solution": "Old total = 24 × 16 = 384\nNew total = 24 × 15.5 = 372\nAges of those who left = 6 × 19 = 114\nAges of those who joined = 372 − (384 − 114) = 102\nAverage = 102 ÷ 6 = 17 years",
    "exam": "CHSL - 21 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 727,
    "question": "In a training institute, there are three types of mock tests. The average score of a student in the first and second test is 78.4. The average score in the second and third test is 81.6. The average of the first and third test is 76.8. Find the marks obtained in the second test.",
    "options": [
      "79.5",
      "80.2",
      "83.2",
      "82.4"
    ],
    "correct": 2,
    "answer": "83.2",
    "solution": "A + B = 156.8, B + C = 163.2, A + C = 153.6\nAdding: 2(A + B + C) = 473.6, so A + B + C = 236.8\nB = 236.8 − 153.6 = 83.2",
    "exam": "CHSL - 21 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 728,
    "question": "The average score of 4 tests is 72 marks. If the difference between the highest and lowest score is 28 and the remaining two scores are 70 and 74, find the highest score.",
    "options": [
      "82",
      "84",
      "86",
      "88"
    ],
    "correct": 2,
    "answer": "86",
    "solution": "Total = 4 × 72 = 288\nHighest + lowest = 288 − 70 − 74 = 144\nHighest − lowest = 28\nHighest = (144 + 28)/2 = 86",
    "exam": "CHSL - 21 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 729,
    "question": "Average of 5 consecutive odd numbers is 35. Find the largest number.",
    "options": [
      "43",
      "41",
      "39",
      "45"
    ],
    "correct": 2,
    "answer": "39",
    "solution": "The middle number equals the average, 35.\nNumbers: 31, 33, 35, 37, 39\nLargest = 39",
    "exam": "CHSL - 21 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 730,
    "question": "Average of first 15 odd numbers is",
    "options": [
      "13",
      "14",
      "15",
      "16"
    ],
    "correct": 2,
    "answer": "15",
    "solution": "Sum of first n odd numbers = n²\nSum = 225\nAverage = 225 ÷ 15 = 15",
    "exam": "CHSL - 21 Nov 2025 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 731,
    "question": "A futuristic satellite network has two clusters. Cluster A has 20 satellites with average signal strength 80 units. Cluster B has 30 satellites with average signal strength 100 units. Due to calibration, signals of cluster A increase by 10% and cluster B decrease by 5%. Find the new combined mean signal strength.",
    "options": [
      "90.8 units",
      "98 units",
      "92.2 units",
      "94.5 units"
    ],
    "correct": 2,
    "answer": "92.2 units",
    "solution": "New average of A = 88, total = 20 × 88 = 1760\nNew average of B = 95, total = 30 × 95 = 2850\nCombined mean = (1760 + 2850)/50 = 4610/50 = 92.2 units",
    "exam": "CHSL Tier II - 10 Apr 2026 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 732,
    "question": "The average of 12 numbers is 46. When two numbers, 72 and 84, are removed and three new numbers are added, the new average becomes 48. What is the average of the three numbers added?",
    "options": [
      "76",
      "58",
      "60",
      "64"
    ],
    "correct": 0,
    "answer": "76",
    "solution": "Original sum = 12 × 46 = 552; after removal = 552 − 156 = 396\nNew sum = 13 × 48 = 624\nSum of added numbers = 228, average = 76",
    "exam": "CHSL Tier II - 10 Apr 2026 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 733,
    "question": "The average of 15 numbers is 38. If the average of the first 7 numbers is 41 and that of the last 7 numbers is 35, what is the middle number?",
    "options": [
      "40",
      "38",
      "42",
      "36"
    ],
    "correct": 1,
    "answer": "38",
    "solution": "Total = 15 × 38 = 570\nFirst 7 = 287, last 7 = 245\nMiddle number = 570 − 287 − 245 = 38",
    "exam": "CHSL Tier II - 10 Apr 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 734,
    "question": "The standard deviation of a dataset is 6. If each observation is multiplied by 2 and then increased by 5, what will be the new standard deviation?",
    "options": [
      "6",
      "12",
      "17",
      "18"
    ],
    "correct": 1,
    "answer": "12",
    "solution": "Adding a constant does not change the standard deviation\nMultiplying by 2 doubles it\nNew SD = 2 × 6 = 12",
    "exam": "CHSL Tier II - 10 Apr 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 735,
    "question": "A student scores an average of 70 marks in the first 4 tests. What must he score in the 5th test to have an overall average of 75?",
    "options": [
      "90",
      "95",
      "85",
      "80"
    ],
    "correct": 1,
    "answer": "95",
    "solution": "Total needed = 5 × 75 = 375\nFirst 4 tests = 4 × 70 = 280\n5th test = 375 − 280 = 95",
    "exam": "CPO - 11 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 736,
    "question": "A shopkeeper sells 5 types of fruits. The average cost of each fruit is ₹40. What is the total cost of all fruits?",
    "options": [
      "₹210",
      "₹180",
      "₹200",
      "₹220"
    ],
    "correct": 2,
    "answer": "₹200",
    "solution": "Total = number × average\n= 5 × 40 = ₹200",
    "exam": "CPO - 11 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 737,
    "question": "The average of 3.25, 2 1/2 and 4.75 is:",
    "options": [
      "3.5",
      "3.6",
      "3.25",
      "3.75"
    ],
    "correct": 0,
    "answer": "3.5",
    "solution": "Sum = 3.25 + 2.5 + 4.75 = 10.5\nAverage = 10.5/3 = 3.5",
    "exam": "CPO - 11 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 738,
    "question": "A student scored marks in 5 subjects: 72, 68, 74, 70, and one unknown subject. If his average is 71, what is the missing mark?",
    "options": [
      "70",
      "72",
      "71",
      "69"
    ],
    "correct": 2,
    "answer": "71",
    "solution": "Total = 71 × 5 = 355\nKnown sum = 72 + 68 + 74 + 70 = 284\nMissing mark = 355 − 284 = 71",
    "exam": "CPO - 11 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 739,
    "question": "The average of 5 numbers is 20. What is the sum of these numbers?",
    "options": [
      "90",
      "80",
      "100",
      "120"
    ],
    "correct": 2,
    "answer": "100",
    "solution": "Sum = average × count\n= 20 × 5 = 100",
    "exam": "CPO - 12 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 740,
    "question": "The average age of a class of 30 students is 15 years. If the teacher's age is included, the average becomes 16 years. Find the teacher's age in years.",
    "options": [
      "44",
      "46",
      "48",
      "50"
    ],
    "correct": 1,
    "answer": "46",
    "solution": "Total of students = 30 × 15 = 450\nTotal with teacher = 31 × 16 = 496\nTeacher's age = 496 − 450 = 46",
    "exam": "CPO - 12 Dec 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 741,
    "question": "The average weight of 5 boys is 60 kg. If one boy weighing 75 kg leaves, what is the new average weight?",
    "options": [
      "56.25 kg",
      "57.5 kg",
      "58.75 kg",
      "59 kg"
    ],
    "correct": 0,
    "answer": "56.25 kg",
    "solution": "Total = 5 × 60 = 300 kg\nAfter he leaves: 300 − 75 = 225 kg for 4 boys\nNew average = 225 ÷ 4 = 56.25 kg",
    "exam": "CPO - 12 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 742,
    "question": "The average weight of 7 boxes is 12 kg. What is the total weight?",
    "options": [
      "74 kg",
      "72 kg",
      "78 kg",
      "84 kg"
    ],
    "correct": 3,
    "answer": "84 kg",
    "solution": "Total = average × count\n= 12 × 7 = 84 kg",
    "exam": "CPO - 12 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 743,
    "question": "The average of 20 numbers is 40. If the sum of the first 10 numbers is 380, what is the average of the remaining 10 numbers?",
    "options": [
      "42",
      "40",
      "44",
      "38"
    ],
    "correct": 0,
    "answer": "42",
    "solution": "Total = 800\nRemaining 10 sum = 800 − 380 = 420\nAverage = 42",
    "exam": "CPO - 9 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 744,
    "question": "There are 81 members in group A, 29 members in group B and 70 members in group C. All the members of these groups went to a restaurant. The average amount spent on each member of group A, B and C is ₹467, ₹117 and ₹378, respectively. The total average amount (in ₹) spent per member is:",
    "options": [
      "375",
      "380",
      "376",
      "377"
    ],
    "correct": 2,
    "answer": "376",
    "solution": "Total = 81×467 + 29×117 + 70×378 = 37827 + 3393 + 26460 = 67680\nMembers = 180\nAverage = 67680 ÷ 180 = 376",
    "exam": "GD Con - 10 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 745,
    "question": "Six persons went to a hotel to have their meals. Five of them spent ₹30 each on their meals. The sixth person spent ₹50 more than the average expenditure of all the six. What was the total money spent by all the persons?",
    "options": [
      "₹270",
      "₹240",
      "₹300",
      "₹264"
    ],
    "correct": 1,
    "answer": "₹240",
    "solution": "Let the average be a; sixth spent a + 50\n6a = 150 + a + 50, so 5a = 200, a = 40\nTotal = 6 × 40 = ₹240",
    "exam": "GD Con - 10 Feb 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 746,
    "question": "The average age of 57 students of a class is 13 years. If the age of the teacher is also included, the average age of the whole group becomes 14 years. The age (in years) of the teacher is:",
    "options": [
      "70",
      "69",
      "72",
      "71"
    ],
    "correct": 3,
    "answer": "71",
    "solution": "Teacher = 58 × 14 − 57 × 13\n= 812 − 741 = 71 years",
    "exam": "GD Con - 10 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 747,
    "question": "The average weight of Kiran, Mahesh and Ram is 46 kg. If the average weight of Kiran and Mahesh be 40 kg and that of Mahesh and Ram be 47 kg, then the weight of Mahesh (in kg) is:",
    "options": [
      "56",
      "51",
      "36",
      "46"
    ],
    "correct": 2,
    "answer": "36",
    "solution": "K + M + R = 138, K + M = 80, M + R = 94\nM = 80 + 94 − 138 = 36 kg",
    "exam": "GD Con - 10 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 748,
    "question": "The average age of 22 students of a class is 47 years. If the age of the teacher is also included, the average age of the whole group becomes 48 years. The age (in years) of the teacher is:",
    "options": [
      "71",
      "67",
      "70",
      "69"
    ],
    "correct": 2,
    "answer": "70",
    "solution": "Total with teacher = 23 × 48 = 1104.\nTotal of students = 22 × 47 = 1034.\nTeacher = 1104 − 1034 = 70 years.",
    "exam": "GD Con - 11 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 749,
    "question": "In an English exam of 50 marks of a class, 20 students had an average score of 40 marks, 25 students had an average score of 34 marks and 15 students had an average score of 26 marks. What is the weighted average score of the entire class?",
    "options": [
      "35",
      "33",
      "34",
      "36"
    ],
    "correct": 2,
    "answer": "34",
    "solution": "Total = 20×40 + 25×34 + 15×26 = 800 + 850 + 390 = 2040.\nStudents = 60.\nAverage = 2040 ÷ 60 = 34.",
    "exam": "GD Con - 11 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 750,
    "question": "The average weight of Atul, Baban and Rakesh is 46 kg. If the average weight of Atul and Baban be 39 kg and that of Baban and Rakesh be 50 kg, then the weight of Baban (in kg) is:",
    "options": [
      "60",
      "50",
      "55",
      "40"
    ],
    "correct": 3,
    "answer": "40",
    "solution": "A + B + R = 138; A + B = 78; B + R = 100.\nR = 138 − 78 = 60.\nB = 100 − 60 = 40 kg.",
    "exam": "GD Con - 11 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 751,
    "question": "The time period of a simple pendulum is found to be 2.2 sec, 1.8 sec, 2 sec, 1.6 sec and 2.4 sec. What is the average time period (in sec)?",
    "options": [
      "2.4",
      "2.2",
      "2",
      "1.6"
    ],
    "correct": 2,
    "answer": "2",
    "solution": "Sum = 2.2 + 1.8 + 2 + 1.6 + 2.4 = 10.\nAverage = 10 ÷ 5 = 2 sec.",
    "exam": "GD Con - 11 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 752,
    "question": "The average weight of Amit, Gopal and Akshay is 45 kg. If the average weight of Amit and Gopal be 43 kg and that of Gopal and Akshay be 47 kg, then the weight of Gopal (in kg) is:",
    "options": [
      "65",
      "55",
      "60",
      "45"
    ],
    "correct": 3,
    "answer": "45",
    "solution": "Total of three = 135; Amit + Gopal = 86; Gopal + Akshay = 94\nGopal = 86 + 94 − 135 = 45 kg",
    "exam": "GD Con - 12 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 753,
    "question": "There are 38 members in group A, 31 members in group B and 52 members in group C. All the members of these groups went to a restaurant. The average amount spent on each member of group A, B and C is ₹375, ₹309 and ₹298, respectively. The total average amount (in ₹) spent per member is:",
    "options": [
      "330",
      "329",
      "325",
      "327"
    ],
    "correct": 2,
    "answer": "325",
    "solution": "Total = 38 × 375 + 31 × 309 + 52 × 298 = 14250 + 9579 + 15496 = 39325\nMembers = 121\nAverage = 39325 ÷ 121 = 325",
    "exam": "GD Con - 12 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 754,
    "question": "The average of 12 numbers is 49.5. The average of the first 5 numbers is 45, and the average of the next 4 numbers is 53.25. What is the average of the remaining three numbers?",
    "options": [
      "84",
      "52",
      "62",
      "26"
    ],
    "correct": 1,
    "answer": "52",
    "solution": "Total = 12 × 49.5 = 594\nFirst 5 = 225, next 4 = 213\nRemaining 3 = 156, average = 52",
    "exam": "GD Con - 12 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 755,
    "question": "There are 30 members in group A, 76 members in group B and 44 members in group C. All the members of these groups went to a restaurant. The average amount spent on each member of group A, B and C is ₹249, ₹168 and ₹498, respectively. The total average amount (in ₹) spent per member is:",
    "options": [
      "284",
      "282",
      "281",
      "279"
    ],
    "correct": 2,
    "answer": "281",
    "solution": "Total = 30 × 249 + 76 × 168 + 44 × 498 = 7470 + 12768 + 21912 = 42150\nMembers = 150\nAverage = 42150 ÷ 150 = 281",
    "exam": "GD Con - 12 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 756,
    "question": "The average score of 5 players of a cricket team is 55. It is also observed that 3 of these 5 players have an average score of 55. What will be the average score of the remaining two players?",
    "options": [
      "55",
      "50",
      "45",
      "60"
    ],
    "correct": 0,
    "answer": "55",
    "solution": "Total of 5 = 275, total of 3 = 165\nRemaining two = 110\nAverage = 110 ÷ 2 = 55",
    "exam": "GD Con - 13 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 757,
    "question": "The average weight of Gopal, Akshay and Atul is 45 kg. If the average weight of Gopal and Akshay be 43 kg and that of Akshay and Atul be 43 kg, then the weight of Akshay (in kg) is:",
    "options": [
      "37",
      "57",
      "47",
      "52"
    ],
    "correct": 0,
    "answer": "37",
    "solution": "G + Ak + At = 135\nG + Ak = 86 → At = 49\nAk + At = 86 → Ak = 86 − 49 = 37 kg",
    "exam": "GD Con - 13 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 758,
    "question": "The average weight of Anwar, Amit and Gopal is 46 kg. If the average weight of Anwar and Amit be 39 kg and that of Amit and Gopal be 44 kg, then the weight of Amit (in kg) is:",
    "options": [
      "43",
      "38",
      "48",
      "28"
    ],
    "correct": 3,
    "answer": "28",
    "solution": "Anwar + Amit + Gopal = 138\nAnwar + Amit = 78 → Gopal = 60\nAmit + Gopal = 88 → Amit = 28 kg",
    "exam": "GD Con - 13 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 759,
    "question": "The average pocket money of three children X, Y and Z of a family is ₹2,500 in a particular month. Y spends double and Z spends triple of what X spends during that month. If the average of their unspent money is ₹2,100, then X spends (in ₹):",
    "options": [
      "400",
      "600",
      "200",
      "300"
    ],
    "correct": 2,
    "answer": "200",
    "solution": "Total money = 3 × 2500 = ₹7500\nTotal unspent = 3 × 2100 = ₹6300\nTotal spent = 1200 = x + 2x + 3x = 6x\nx = ₹200",
    "exam": "GD Con - 13 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 760,
    "question": "The average weight of Chetan, Vipul and Mohan is 46 kg. If the average weight of Chetan and Vipul be 40 kg and that of Vipul and Mohan be 44 kg, then the weight of Vipul (in kg) is:",
    "options": [
      "40",
      "30",
      "50",
      "45"
    ],
    "correct": 1,
    "answer": "30",
    "solution": "C + V + M = 138, C + V = 80, V + M = 88\nV = 80 + 88 − 138 = 30 kg",
    "exam": "GD Con - 17 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 761,
    "question": "A soap company produces two kinds of soaps having weight 500 gm and 650 gm, respectively. If 200 soaps of the first kind and 300 soaps of the second kind were produced, then what is the weighted average weight (in gm) of the soaps?",
    "options": [
      "620",
      "590",
      "610",
      "600"
    ],
    "correct": 1,
    "answer": "590",
    "solution": "Total weight = 200 × 500 + 300 × 650 = 100000 + 195000 = 295000 gm\nWeighted average = 295000 ÷ 500 = 590 gm",
    "exam": "GD Con - 17 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 762,
    "question": "The average of 21 numbers is 74. The average of the first 11 numbers is 72.8 and that of the last 11 numbers is 77.2. If the 10th number is five less than the 11th number and if 10th and 11th numbers are excluded, then what is the average of the remaining numbers? (correct to nearest integer)",
    "options": [
      "71",
      "70",
      "73",
      "72"
    ],
    "correct": 3,
    "answer": "72",
    "solution": "Total = 21 × 74 = 1554\nFirst 11 + last 11 = 800.8 + 849.2 = 1650, so 11th number = 1650 − 1554 = 96\n10th number = 91\nRemaining average = (1554 − 187) ÷ 19 = 1367 ÷ 19 ≈ 71.95 ≈ 72",
    "exam": "GD Con - 17 Feb 2025 - Shift 2",
    "difficulty": "Hard"
  },
  {
    "id": 763,
    "question": "The average age of 26 students of a class is 43 years. If the age of the teacher is also included, the average age of the whole group becomes 44 years. The age (in years) of the teacher is:",
    "options": [
      "68",
      "72",
      "67",
      "70"
    ],
    "correct": 3,
    "answer": "70",
    "solution": "Teacher's age = 27 × 44 − 26 × 43\n= 1188 − 1118 = 70 years",
    "exam": "GD Con - 17 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 764,
    "question": "There are 13 members in group A, 10 members in group B and 45 members in group C. All the members of these groups went to a restaurant. The average amount spent on each member of group A, B and C is ₹367, ₹112 and ₹401, respectively. The total average amount (in ₹) spent per member is:",
    "options": [
      "350",
      "354",
      "352",
      "355"
    ],
    "correct": 2,
    "answer": "352",
    "solution": "Total = 13×367 + 10×112 + 45×401 = 4771 + 1120 + 18045 = 23936\nMembers = 68\nAverage = 23936 ÷ 68 = 352",
    "exam": "GD Con - 18 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 765,
    "question": "In an experiment, the refractive index of water was found to be 1.35, 1.29, 1.32 and 1.36. What is the average refractive index of water?",
    "options": [
      "1.36",
      "1.33",
      "1.32",
      "1.30"
    ],
    "correct": 1,
    "answer": "1.33",
    "solution": "Sum = 1.35 + 1.29 + 1.32 + 1.36 = 5.32\nAverage = 5.32 ÷ 4 = 1.33",
    "exam": "GD Con - 18 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 766,
    "question": "Aditya appeared in a competitive exam in which the final grades are determined by three different exams of 100 marks having weights 20%, 35% and 45%, respectively. If Aditya scored 80, 70 and 60 marks in these exams, respectively, then what is the weighted average score of Aditya?",
    "options": [
      "67",
      "66.5",
      "67.5",
      "66"
    ],
    "correct": 2,
    "answer": "67.5",
    "solution": "Weighted average = 0.20×80 + 0.35×70 + 0.45×60\n= 16 + 24.5 + 27 = 67.5",
    "exam": "GD Con - 18 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 767,
    "question": "The average age of 40 students in a class is 12 years. The average age of group of 5 of students is 10 years and that of another group of 5 of them is 14 years. The average age of the remaining students is:",
    "options": [
      "13 years",
      "12 years",
      "10 years",
      "11 years"
    ],
    "correct": 1,
    "answer": "12 years",
    "solution": "Total = 40 × 12 = 480\nTwo groups = 50 + 70 = 120\nRemaining 30 students: 360 ÷ 30 = 12 years",
    "exam": "GD Con - 18 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 768,
    "question": "The average age of 48 students of a class is 10 years. If the age of the teacher is also included, the average age of the whole group becomes 11 years. The age (in years) of the teacher is:",
    "options": [
      "65",
      "62",
      "59",
      "60"
    ],
    "correct": 2,
    "answer": "59",
    "solution": "Students' total = 48 × 10 = 480\nWith teacher = 49 × 11 = 539\nTeacher = 539 − 480 = 59",
    "exam": "GD Con - 18 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 769,
    "question": "The average of 4 numbers is 28. One of these numbers is 24. 24 is replaced with a new number. The new average becomes 34. What is the new number?",
    "options": [
      "32",
      "46",
      "48",
      "54"
    ],
    "correct": 2,
    "answer": "48",
    "solution": "Average rises by 6, so the total rises by 4 × 6 = 24\nNew number = 24 + 24 = 48",
    "exam": "GD Con - 18 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 770,
    "question": "The average weight of Shivam, Rupesh and Mandar is 46 kg. If the average weight of Shivam and Rupesh be 39 kg and that of Rupesh and Mandar be 48 kg, then the weight of Rupesh (in kg) is:",
    "options": [
      "36",
      "56",
      "46",
      "51"
    ],
    "correct": 0,
    "answer": "36",
    "solution": "S + R + M = 138, S + R = 78, R + M = 96\nR = 78 + 96 − 138 = 36 kg",
    "exam": "GD Con - 19 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 771,
    "question": "The average of 19 consecutive natural numbers is 41. What is the smallest number among these numbers?",
    "options": [
      "30",
      "32",
      "31",
      "33"
    ],
    "correct": 1,
    "answer": "32",
    "solution": "The average is the middle (10th) number = 41\nSmallest = 41 − 9 = 32",
    "exam": "GD Con - 19 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 772,
    "question": "The average weight of Mohan, Mohammad and Ashish is 46 kg. If the average weight of Mohan and Mohammad be 39 kg and that of Mohammad and Ashish be 47 kg, then the weight of Mohammad (in kg) is:",
    "options": [
      "44",
      "49",
      "54",
      "34"
    ],
    "correct": 3,
    "answer": "34",
    "solution": "Total = 138, Mohan + Mohammad = 78, Mohammad + Ashish = 94\nMohammad = 78 + 94 − 138 = 34 kg",
    "exam": "GD Con - 19 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 773,
    "question": "The average marks of the first 12 students in a class was 33, and the average marks of the next 8 students of the class was 45. What is the average marks of the class? (correct to one decimal place)",
    "options": [
      "45.6",
      "46.5",
      "37.8",
      "38.7"
    ],
    "correct": 2,
    "answer": "37.8",
    "solution": "Total = 12 × 33 + 8 × 45 = 396 + 360 = 756\nAverage = 756 ÷ 20 = 37.8",
    "exam": "GD Con - 19 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 774,
    "question": "The average weight of Mohan, Mohammad and Ashish is 45 kg. If the average weight of Mohan and Mohammad be 43 kg and that of Mohammad and Ashish be 46 kg, then the weight of Mohammad (in kg) is:",
    "options": [
      "53",
      "63",
      "43",
      "58"
    ],
    "correct": 2,
    "answer": "43",
    "solution": "Sum of all three = 135\nMohan + Mohammad = 86, Mohammad + Ashish = 92\nMohammad = 86 + 92 − 135 = 43 kg",
    "exam": "GD Con - 19 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 775,
    "question": "The average of 14 numbers is 45. The average of 5 of them is 'x'. The average of the remaining numbers is 35. What is the value of 'x'?",
    "options": [
      "63",
      "69",
      "54",
      "48"
    ],
    "correct": 0,
    "answer": "63",
    "solution": "Total = 14 × 45 = 630\nRemaining 9 numbers total = 9 × 35 = 315\n5x = 630 − 315 = 315, so x = 63",
    "exam": "GD Con - 19 May 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 776,
    "question": "In a match, the average of runs scored by 7 players is 60. The runs scored by the first 6 players are 125, 50, 18, 36, 40 and 42 respectively. How many players scored fewer runs than the 7th player?",
    "options": [
      "4",
      "5",
      "1",
      "3"
    ],
    "correct": 1,
    "answer": "5",
    "solution": "Total = 7 × 60 = 420\nFirst six = 311, so 7th player = 109\nPlayers below 109: 50, 18, 36, 40, 42 = 5",
    "exam": "GD Con - 19 May 2026 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 777,
    "question": "The average weight of Mukund, Sachin and Chetan is 46 kg. If the average weight of Mukund and Sachin be 39 kg and that of Sachin and Chetan be 45 kg, then the weight of Sachin (in kg) is:",
    "options": [
      "50",
      "45",
      "40",
      "30"
    ],
    "correct": 3,
    "answer": "30",
    "solution": "M + S + C = 3 × 46 = 138\nM + S = 78 and S + C = 90\nAdding: M + 2S + C = 168\nS = 168 − 138 = 30 kg",
    "exam": "GD Con - 20 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 778,
    "question": "Five persons in a group have salaries of ₹15,000, ₹25,000, ₹30,000, ₹12,000 and ₹18,000, respectively. What is the average salary (in ₹) per person of the group?",
    "options": [
      "18,000",
      "20,000",
      "21,000",
      "19,000"
    ],
    "correct": 1,
    "answer": "20,000",
    "solution": "Total = 15000 + 25000 + 30000 + 12000 + 18000 = 100000\nAverage = 100000 ÷ 5 = ₹20,000",
    "exam": "GD Con - 20 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 779,
    "question": "There are 44 members in group A, 26 members in group B and 45 members in group C. All the members of these groups went to a restaurant. The average amount spent on each member of group A, B and C is ₹403, ₹383 and ₹228, respectively. The total average amount (in ₹) spent per member is:",
    "options": [
      "330",
      "334",
      "329",
      "327"
    ],
    "correct": 0,
    "answer": "330",
    "solution": "Total = 44 × 403 + 26 × 383 + 45 × 228\n= 17732 + 9958 + 10260 = 37950\nMembers = 115\nAverage = 37950 ÷ 115 = ₹330",
    "exam": "GD Con - 20 Feb 2025 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 780,
    "question": "The average age of 52 students of a class is 12 years. If the age of the teacher is also included, the average age of the whole group becomes 13 years. The age (in years) of the teacher is:",
    "options": [
      "63",
      "68",
      "66",
      "65"
    ],
    "correct": 3,
    "answer": "65",
    "solution": "Total of students = 52 × 12 = 624\nTotal with teacher = 53 × 13 = 689\nTeacher's age = 689 − 624 = 65 years",
    "exam": "GD Con - 20 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 781,
    "question": "The average weight of Tushar, Salil and Mukund is 45 kg. If the average weight of Tushar and Salil be 43 kg and that of Salil and Mukund be 44 kg, then the weight of Salil (in kg) is:",
    "options": [
      "54",
      "59",
      "39",
      "49"
    ],
    "correct": 2,
    "answer": "39",
    "solution": "T + S + M = 135, T + S = 86, S + M = 88\nS = 86 + 88 − 135 = 39 kg",
    "exam": "GD Con - 21 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 782,
    "question": "There are 50 students in a class. If the average weight of 39 students is 32 kg and the average weight of the entire class is 34 kg, then what is the average weight (in kg) of rest of the 11 students of the class? (Correct up to two decimal places)",
    "options": [
      "42.18",
      "41.09",
      "40.19",
      "43.08"
    ],
    "correct": 1,
    "answer": "41.09",
    "solution": "Total = 50 × 34 = 1700 kg\n39 students = 39 × 32 = 1248 kg\nRest = 452 ÷ 11 = 41.09 kg",
    "exam": "GD Con - 21 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 783,
    "question": "If the average marks of three sections of Class X, having 35, 40, and 25 students, respectively, are 90, 88, and 80, then the average marks of all the students of Class X, is:",
    "options": [
      "76.8",
      "78.6",
      "87.6",
      "86.7"
    ],
    "correct": 3,
    "answer": "86.7",
    "solution": "Total = 35 × 90 + 40 × 88 + 25 × 80 = 3150 + 3520 + 2000 = 8670\nStudents = 100\nAverage = 86.7",
    "exam": "GD Con - 21 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 784,
    "question": "The average weight of Rakesh, Shivam and Rupesh is 46 kg. If the average weight of Rakesh and Shivam be 40 kg and that of Shivam and Rupesh be 48 kg, then the weight of Shivam (in kg) is:",
    "options": [
      "38",
      "53",
      "48",
      "58"
    ],
    "correct": 0,
    "answer": "38",
    "solution": "Sum of all three = 138, Rakesh + Shivam = 80, Shivam + Rupesh = 96\nShivam = 80 + 96 − 138 = 38 kg",
    "exam": "GD Con - 21 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 785,
    "question": "Find the average of 309, 125, 90, 45, 125 and 104.",
    "options": [
      "130",
      "136",
      "139",
      "133"
    ],
    "correct": 3,
    "answer": "133",
    "solution": "Sum = 309 + 125 + 90 + 45 + 125 + 104 = 798\nAverage = 798 ÷ 6 = 133",
    "exam": "GD Con - 21 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 786,
    "question": "The average weight of Tushar, Salil and Mukund is 46 kg. If the average weight of Tushar and Salil be 40 kg and that of Salil and Mukund be 46 kg, then the weight of Salil (in kg) is:",
    "options": [
      "34",
      "49",
      "44",
      "54"
    ],
    "correct": 0,
    "answer": "34",
    "solution": "T + S + M = 138, T + S = 80, S + M = 92\nS = 80 + 92 − 138 = 34 kg",
    "exam": "GD Con - 21 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 787,
    "question": "The average age of 28 students of a class is 40 years. If the age of the teacher is also included, the average age of the whole group becomes 41 years. The age (in years) of the teacher is:",
    "options": [
      "74",
      "67",
      "70",
      "69"
    ],
    "correct": 3,
    "answer": "69",
    "solution": "Teacher = 29 × 41 − 28 × 40\n= 1189 − 1120 = 69 years",
    "exam": "GD Con - 25 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 788,
    "question": "12 chairs and 6 tables were bought for ₹12,600. If the average cost of a table is ₹1,500, then find the average cost of a chair.",
    "options": [
      "₹350",
      "₹500",
      "₹250",
      "₹300"
    ],
    "correct": 3,
    "answer": "₹300",
    "solution": "Tables cost 6 × 1500 = 9000\nChairs cost 12600 − 9000 = 3600\nAverage per chair = 3600 ÷ 12 = ₹300",
    "exam": "GD Con - 25 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 789,
    "question": "If the average marks of three sections of Class IX, having 30, 45 and 50 students, respectively, is 80, 75 and 90, then the average marks of all the students of Class IX, is:",
    "options": [
      "85.6",
      "82.2",
      "78.4",
      "80.9"
    ],
    "correct": 1,
    "answer": "82.2",
    "solution": "Total marks = 30 × 80 + 45 × 75 + 50 × 90\n= 2400 + 3375 + 4500 = 10275\nStudents = 125\nAverage = 10275 ÷ 125 = 82.2",
    "exam": "GD Con - 25 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 790,
    "question": "The average weight of Akshay, Atul and Baban is 46 kg. If the average weight of Akshay and Atul be 39 kg and that of Atul and Baban be 46 kg, then the weight of Atul (in kg) is:",
    "options": [
      "42",
      "52",
      "32",
      "47"
    ],
    "correct": 2,
    "answer": "32",
    "solution": "Sum of all three = 138\nAkshay + Atul = 78, Atul + Baban = 92\nAtul = 78 + 92 − 138 = 32 kg",
    "exam": "GD Con - 25 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 791,
    "question": "In a class, the average score of boys is 75 with 20 boys and the average score of girls is 85 with 30 girls. What is the overall average score of the class?",
    "options": [
      "82",
      "80",
      "81",
      "83"
    ],
    "correct": 2,
    "answer": "81",
    "solution": "Total = 20 × 75 + 30 × 85 = 1500 + 2550 = 4050\nAverage = 4050 ÷ 50 = 81",
    "exam": "GD Con - 25 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 792,
    "question": "The average weight of Mohammad, Ashish and Kiran is 46 kg. If the average weight of Mohammad and Ashish be 40 kg and that of Ashish and Kiran be 42 kg, then the weight of Ashish (in kg) is:",
    "options": [
      "41",
      "26",
      "46",
      "36"
    ],
    "correct": 1,
    "answer": "26",
    "solution": "Sum of all three = 138\nM + A = 80, A + K = 84\nAshish = 80 + 84 − 138 = 26 kg",
    "exam": "GD Con - 25 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 793,
    "question": "The average of 11 numbers is 12. Each number becomes 5 times itself. What will be the new average of the numbers?",
    "options": [
      "52",
      "65",
      "57",
      "60"
    ],
    "correct": 3,
    "answer": "60",
    "solution": "Multiplying every number by 5 multiplies the average by 5\nNew average = 12 × 5 = 60",
    "exam": "GD Con - 26 May 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 794,
    "question": "What is the average of all odd natural numbers between 4 and 24?",
    "options": [
      "25",
      "14",
      "9",
      "19"
    ],
    "correct": 1,
    "answer": "14",
    "solution": "Odd numbers between 4 and 24: 5, 7, ..., 23\nThey form an AP, so average = (5 + 23)/2 = 14",
    "exam": "GD Con - 26 May 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 795,
    "question": "The average of three values is 30. First value is 1/3 of the third value. Third value is 15 more than second value. What is the first value?",
    "options": [
      "15",
      "25",
      "45",
      "30"
    ],
    "correct": 0,
    "answer": "15",
    "solution": "Sum = 90; let third = c, first = c/3, second = c − 15\nc/3 + c − 15 + c = 90 → 7c/3 = 105 → c = 45\nFirst value = 45/3 = 15",
    "exam": "GD Con - 29 May 2026 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 796,
    "question": "Average of 25 numbers is 'N'. Each number is divided by 9. What will be the new average of these 25 numbers?",
    "options": [
      "N/12",
      "N/9",
      "N/3",
      "N/7"
    ],
    "correct": 1,
    "answer": "N/9",
    "solution": "Dividing every number by 9 divides the average by 9\nNew average = N/9",
    "exam": "GD Con - 29 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 797,
    "question": "The average age of 9 persons is 12 years. If the age of 10th persons is added, then the average remains same. What is the age (in years) of the 10th person?",
    "options": [
      "12",
      "14",
      "11",
      "15"
    ],
    "correct": 0,
    "answer": "12",
    "solution": "If the average does not change, the new value equals the average\nAge of 10th person = 12 years",
    "exam": "GD Con - 29 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 798,
    "question": "The average weight of Gopal, Akshay and Atul is 46 kg. If the average weight of Gopal and Akshay be 40 kg and that of Akshay and Atul be 45 kg, then the weight of Akshay (in kg) is:",
    "options": [
      "47",
      "42",
      "32",
      "52"
    ],
    "correct": 2,
    "answer": "32",
    "solution": "G + A + T = 138\nG + A = 80, A + T = 90\nA = 80 + 90 − 138 = 32",
    "exam": "GD Con - 4 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 799,
    "question": "The average age of 48 students of a class is 22 years. If the age of the teacher is also included, the average age of the whole group becomes 23 years. The age (in years) of the teacher is:",
    "options": [
      "60",
      "71",
      "68",
      "70"
    ],
    "correct": 1,
    "answer": "71",
    "solution": "Students' total = 48 × 22 = 1056\nGroup total = 49 × 23 = 1127\nTeacher = 1127 − 1056 = 71",
    "exam": "GD Con - 4 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 800,
    "question": "The average score of 7 players was initially recorded as 55. However, it was later discovered that a score of 35 had been mistakenly read as 53. Determine the correct average score. (Rounded up to two decimal places)",
    "options": [
      "54.31",
      "32.43",
      "52.43",
      "42.08"
    ],
    "correct": 2,
    "answer": "52.43",
    "solution": "Recorded total = 7 × 55 = 385\nCorrect total = 385 − 53 + 35 = 367\nAverage = 367/7 ≈ 52.43",
    "exam": "GD Con - 4 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 801,
    "question": "The average age of 54 students of a class is 37 years. If the age of the teacher is also included, the average age of the whole group becomes 38 years. The age (in years) of the teacher is:",
    "options": [
      "92",
      "95",
      "97",
      "90"
    ],
    "correct": 0,
    "answer": "92",
    "solution": "Students' total = 54 × 37 = 1998\nGroup total = 55 × 38 = 2090\nTeacher = 2090 − 1998 = 92",
    "exam": "GD Con - 4 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 802,
    "question": "The average weight of Mandar, Ketan and Tushar is 45 kg. If the average weight of Mandar and Ketan be 43 kg and that of Ketan and Tushar be 48 kg, then the weight of Ketan (in kg) is:",
    "options": [
      "62",
      "47",
      "67",
      "57"
    ],
    "correct": 1,
    "answer": "47",
    "solution": "M + K + T = 3 × 45 = 135\nM + K = 86, so T = 135 − 86 = 49\nK + T = 96, so K = 96 − 49 = 47 kg",
    "exam": "GD Con - 5 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 803,
    "question": "A university has 500 faculty members (male and female only) out of which females are 60%. The average height of females is 162 cm and that of males is 168 cm. What is the average faculty height (in cm) of the university?",
    "options": [
      "125.4",
      "176.4",
      "146.4",
      "164.4"
    ],
    "correct": 3,
    "answer": "164.4",
    "solution": "Weighted average = 0.6 × 162 + 0.4 × 168\n= 97.2 + 67.2 = 164.4 cm",
    "exam": "GD Con - 5 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 804,
    "question": "The average age of 30 students in a group is 18 years. When the teacher's age is included, the average age of the group increases by 1 year. What is the teacher's age (in years)?",
    "options": [
      "49",
      "56",
      "40",
      "45"
    ],
    "correct": 0,
    "answer": "49",
    "solution": "Total of 30 students = 30 × 18 = 540\nTotal of 31 people = 31 × 19 = 589\nTeacher's age = 589 − 540 = 49 years",
    "exam": "GD Con - 5 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 805,
    "question": "The average weight of Anwar, Amit and Gopal is 45 kg. If the average weight of Anwar and Amit be 43 kg and that of Amit and Gopal be 42 kg, then the weight of Amit (in kg) is:",
    "options": [
      "35",
      "45",
      "55",
      "50"
    ],
    "correct": 0,
    "answer": "35",
    "solution": "Anwar + Amit + Gopal = 135\nAnwar + Amit = 86, so Gopal = 49\nAmit + Gopal = 84, so Amit = 84 − 49 = 35 kg",
    "exam": "GD Con - 5 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 806,
    "question": "The average age of 39 students of a class is 39 years. If the age of the teacher is also included, the average age of the whole group becomes 40 years. The age (in years) of the teacher is:",
    "options": [
      "81",
      "77",
      "79",
      "83"
    ],
    "correct": 2,
    "answer": "79",
    "solution": "Total of 39 students = 39 × 39 = 1521\nTotal of 40 people = 40 × 40 = 1600\nTeacher's age = 1600 − 1521 = 79 years",
    "exam": "GD Con - 5 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 807,
    "question": "In a race, there are 100 bikes, consisting of yellow and green bikes. The average speed of all the bikes is 35 km/hr. The average speed of the yellow bikes is 55 km/hr, and the average speed of the green bikes is 30 km/hr. How many of the bikes are green?",
    "options": [
      "50",
      "80",
      "65",
      "70"
    ],
    "correct": 1,
    "answer": "80",
    "solution": "Let yellow bikes = y\n55y + 30(100 − y) = 3500\n25y = 500, so y = 20\nGreen bikes = 100 − 20 = 80",
    "exam": "GD Con - 6 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 808,
    "question": "The average weight of Rupesh, Mandar and Ketan is 45 kg. If the average weight of Rupesh and Mandar be 43 kg and that of Mandar and Ketan be 45 kg, then the weight of Mandar (in kg) is:",
    "options": [
      "56",
      "41",
      "61",
      "51"
    ],
    "correct": 1,
    "answer": "41",
    "solution": "R + M + K = 135\nR + M = 86, so K = 49\nM + K = 90, so M = 90 − 49 = 41 kg",
    "exam": "GD Con - 6 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 809,
    "question": "The average weight of Mahesh, Ram and Anwar is 46 kg. If the average weight of Mahesh and Ram be 39 kg and that of Ram and Anwar be 49 kg, then the weight of Ram (in kg) is:",
    "options": [
      "53",
      "58",
      "38",
      "48"
    ],
    "correct": 2,
    "answer": "38",
    "solution": "M + R + A = 138, M + R = 78, R + A = 98\nR = 78 + 98 − 138 = 38 kg",
    "exam": "GD Con - 6 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 810,
    "question": "Ramesh’s expenditure in January, February, March and April was ₹28,312, ₹32,252, ₹25,012 and ₹33,500, respectively. What was his average expenditure (in ₹) during these four months?",
    "options": [
      "28,999",
      "29,769",
      "27,969",
      "30,696"
    ],
    "correct": 1,
    "answer": "29,769",
    "solution": "Total = 28312 + 32252 + 25012 + 33500 = 119076\nAverage = 119076 ÷ 4 = ₹29,769",
    "exam": "GD Con - 6 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 811,
    "question": "There are 49 members in group A, 35 members in group B and 31 members in group C. All the members of these groups went to a restaurant. The average amount spent on each member of group A, B and C is ₹106, ₹141 and ₹226, respectively. The total average amount (in ₹) spent per member is:",
    "options": [
      "146",
      "145",
      "154",
      "149"
    ],
    "correct": 3,
    "answer": "149",
    "solution": "Total = 49 × 106 + 35 × 141 + 31 × 226 = 5194 + 4935 + 7006 = 17135\nMembers = 115\nAverage = 17135 ÷ 115 = ₹149",
    "exam": "GD Con - 6 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 812,
    "question": "The average weight of 27 students of a class is 53 kg. If the weight of the teacher is included, the average rises by 700 grams. Find the weight (in kg) of the teacher.",
    "options": [
      "65.5",
      "78.3",
      "62.8",
      "72.6"
    ],
    "correct": 3,
    "answer": "72.6",
    "solution": "New average = 53.7 kg for 28 people\nTeacher = 53 + 28 × 0.7 = 53 + 19.6 = 72.6 kg",
    "exam": "GD Con - 6 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 813,
    "question": "There are two numbers such that the first number is half of the second number. If their average is 66, then what is the first number?",
    "options": [
      "65",
      "42",
      "88",
      "44"
    ],
    "correct": 3,
    "answer": "44",
    "solution": "Let numbers be x and 2x\nx + 2x = 2 × 66 = 132\nx = 44",
    "exam": "GD Con - 6 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 814,
    "question": "Average of 14 numbers is 'm'. Average of 5 numbers among them is 23. Average of the remaining numbers is 37. What is the value of 'm'?",
    "options": [
      "28",
      "30",
      "32",
      "38"
    ],
    "correct": 2,
    "answer": "32",
    "solution": "Sum = 5 × 23 + 9 × 37 = 115 + 333 = 448\nm = 448 ÷ 14 = 32",
    "exam": "GD Con - 6 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 815,
    "question": "The average of thirteen numbers is 57. The average of first three numbers is 48, and that of the next seven numbers is 58. The 11th number is two times the 12th number and 12th number is 3 less than the 13th number. What is the average of the 11th and 13th numbers?",
    "options": [
      "18",
      "72",
      "27",
      "36"
    ],
    "correct": 1,
    "answer": "72",
    "solution": "Total = 13 × 57 = 741; first 3 = 144; next 7 = 406\nLast three sum = 741 − 144 − 406 = 191\nLet 12th = y: 2y + y + (y + 3) = 191, so y = 47\n11th = 94, 13th = 50; average = 72",
    "exam": "GD Con - 7 Feb 2025 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 816,
    "question": "The average age of 59 students of a class is 22 years. If the age of the teacher is also included, the average age of the whole group becomes 23 years. The age (in years) of the teacher is:",
    "options": [
      "81",
      "83",
      "84",
      "82"
    ],
    "correct": 3,
    "answer": "82",
    "solution": "Teacher = 60 × 23 − 59 × 22\n= 1380 − 1298 = 82 years",
    "exam": "GD Con - 7 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 817,
    "question": "The average age of 40 students of a class is 12 years. If the age of the teacher is also included, the average age of the whole group becomes 13 years. The age (in years) of the teacher is:",
    "options": [
      "50",
      "51",
      "53",
      "56"
    ],
    "correct": 2,
    "answer": "53",
    "solution": "Total with teacher = 41 × 13 = 533\nStudents' total = 40 × 12 = 480\nTeacher = 533 − 480 = 53 years",
    "exam": "GD Con - 7 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 818,
    "question": "The average age of 35 students in a group is 15 years. When the teacher's age is included, the average age of the group increases by 1.25 years. What is the teacher's age (in years)?",
    "options": [
      "45",
      "60",
      "55",
      "50"
    ],
    "correct": 1,
    "answer": "60",
    "solution": "New average = 16.25, total = 36 × 16.25 = 585\nStudents' total = 35 × 15 = 525\nTeacher = 585 − 525 = 60 years",
    "exam": "GD Con - 7 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 819,
    "question": "The average weight of Ashish, Kiran and Mahesh is 46 kg. If the average weight of Ashish and Kiran be 40 kg and that of Kiran and Mahesh be 43 kg, then the weight of Kiran (in kg) is:",
    "options": [
      "38",
      "28",
      "48",
      "43"
    ],
    "correct": 1,
    "answer": "28",
    "solution": "A + K + M = 138, A + K = 80, K + M = 86\nK = 80 + 86 − 138 = 28 kg",
    "exam": "GD Con - 7 Feb 2025 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 820,
    "question": "The average age of 96 workers in a factory is 32 years. The average age of the men is 41 years and that of the women is 25 years. Find the number of women in the factory.",
    "options": [
      "54",
      "57",
      "67",
      "62"
    ],
    "correct": 0,
    "answer": "54",
    "solution": "Total age = 96 × 32 = 3072\n41(96 − w) + 25w = 3072 → 3936 − 16w = 3072\nw = 54",
    "exam": "GD Con - 7 Feb 2025 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 821,
    "question": "Average of 8 numbers is P. One number is removed. New average is P + 2. Which number was removed?",
    "options": [
      "P − 14",
      "P − 21",
      "P − 18",
      "P − 17"
    ],
    "correct": 0,
    "answer": "P − 14",
    "solution": "Sum of 8 numbers = 8P\nSum of remaining 7 = 7(P + 2) = 7P + 14\nRemoved number = 8P − 7P − 14 = P − 14",
    "exam": "GD Con - 8 May 2026 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 822,
    "question": "23 consecutive natural numbers are given. These numbers are in ascending order. The average of last 11 numbers is 34. What is the average of all 23 numbers?",
    "options": [
      "25",
      "22",
      "24",
      "28"
    ],
    "correct": 3,
    "answer": "28",
    "solution": "Let the numbers be a, a + 1, ..., a + 22\nLast 11 are a + 12 to a + 22, average a + 17 = 34, so a = 17\nAverage of all 23 = middle number a + 11 = 28",
    "exam": "GD Con - 8 May 2026 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 823,
    "question": "The average of 24 numbers is 34. A number 'M' is subtracted from each number. New average of these 24 numbers is 29. What is the value of 'M'?",
    "options": [
      "5",
      "12",
      "4",
      "7"
    ],
    "correct": 0,
    "answer": "5",
    "solution": "Subtracting M from every number lowers the average by M\nM = 34 − 29 = 5",
    "exam": "GD Con - 8 May 2026 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 824,
    "question": "The average weight of A, B and C is 30 kg. The average weight of A and B is 34 kg. The average weight of B and C is 28 kg. What is the weight (in kg) of B?",
    "options": [
      "34",
      "37",
      "35",
      "30"
    ],
    "correct": 0,
    "answer": "34",
    "solution": "A + B + C = 90, A + B = 68, B + C = 56\nB = (A + B) + (B + C) − (A + B + C) = 68 + 56 − 90 = 34 kg",
    "exam": "GD Con - 8 May 2026 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 825,
    "question": "Average of 8 numbers is 30. One of these numbers is 20. 20 is replaced with a new number. New average becomes 42. What is that new number?",
    "options": [
      "108",
      "116",
      "124",
      "112"
    ],
    "correct": 1,
    "answer": "116",
    "solution": "Sum rises by 8 × (42 − 30) = 96\nNew number = 20 + 96 = 116",
    "exam": "GD Con - 8 May 2026 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 826,
    "question": "Difference between the averages of l, m and m, n is 23. What will be the difference between l and n?",
    "options": [
      "46",
      "54",
      "38",
      "60"
    ],
    "correct": 0,
    "answer": "46",
    "solution": "(l + m)/2 − (m + n)/2 = (l − n)/2 = 23\nl − n = 46",
    "exam": "GD Con - 9 May 2026 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 827,
    "question": "There are 7 numbers 34, 46, X, 22, 55, 25 and Y. Average of X and Y is 17.5. What is the average of these 7 numbers?",
    "options": [
      "34",
      "33",
      "28",
      "31"
    ],
    "correct": 3,
    "answer": "31",
    "solution": "X + Y = 35\nSum = 34 + 46 + 22 + 55 + 25 + 35 = 217\nAverage = 217 ÷ 7 = 31",
    "exam": "MTS - 10 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 828,
    "question": "The average of 11 consecutive natural numbers is A. What is the sum of the largest and the smallest numbers?",
    "options": [
      "4A",
      "5A",
      "2A",
      "3A"
    ],
    "correct": 2,
    "answer": "2A",
    "solution": "For consecutive numbers, average = (smallest + largest)/2\nSo smallest + largest = 2A",
    "exam": "MTS - 10 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 829,
    "question": "19 consecutive natural numbers are given in ascending order. The average of the last 7 numbers is 25. What is the average of all 19 numbers?",
    "options": [
      "19",
      "17",
      "20",
      "15"
    ],
    "correct": 0,
    "answer": "19",
    "solution": "Last 7 are the 13th to 19th; their middle (16th) = 25\nSo the 1st number = 10\nAverage of all 19 = 10th number = 19",
    "exam": "MTS - 10 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 830,
    "question": "Average of 17 consecutive natural numbers starting with 'a' is x. What will be the average of 17 consecutive natural numbers starting with 'a + 6'?",
    "options": [
      "x + 2",
      "x + 6",
      "x + 7",
      "x + 3"
    ],
    "correct": 1,
    "answer": "x + 6",
    "solution": "Every number in the new list is 6 more than the matching number in the old list\nSo the average also rises by 6: x + 6",
    "exam": "MTS - 10 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 831,
    "question": "The average weight of P, Q, and R is 45 kg. If the average weight of P and Q is 40 kg, and that of Q and R is 43 kg, what is the weight of R?",
    "options": [
      "54 kg",
      "55 kg",
      "45 kg",
      "65 kg"
    ],
    "correct": 1,
    "answer": "55 kg",
    "solution": "P + Q + R = 135 and P + Q = 80\nR = 135 − 80 = 55 kg",
    "exam": "MTS - 10 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 832,
    "question": "Average of first 'N' odd natural numbers is 21. What is the value of 'N'?",
    "options": [
      "21",
      "23",
      "19",
      "17"
    ],
    "correct": 0,
    "answer": "21",
    "solution": "Sum of first N odd numbers = N²\nAverage = N² ÷ N = N\nSo N = 21",
    "exam": "MTS - 10 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 833,
    "question": "What will be the average of all the odd natural numbers between 8 and 30?",
    "options": [
      "25",
      "14",
      "9",
      "19"
    ],
    "correct": 3,
    "answer": "19",
    "solution": "Odd numbers are 9, 11, …, 29 (an arithmetic sequence)\nAverage = (9 + 29) ÷ 2 = 19",
    "exam": "MTS - 10 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 834,
    "question": "Average of first 'N' odd natural numbers is 27. What is the value of 'N'?",
    "options": [
      "23",
      "25",
      "27",
      "29"
    ],
    "correct": 2,
    "answer": "27",
    "solution": "Sum of first N odd numbers = N²\nAverage = N² ÷ N = N\nSo N = 27",
    "exam": "MTS - 11 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 835,
    "question": "The average of 8 consecutive odd natural numbers is 24. Which is the smallest number out of these 8 numbers?",
    "options": [
      "15",
      "13",
      "17",
      "19"
    ],
    "correct": 2,
    "answer": "17",
    "solution": "Average lies between the 4th and 5th numbers: 23 and 25\nNumbers are 17, 19, 21, 23, 25, 27, 29, 31\nSmallest = 17",
    "exam": "MTS - 11 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 836,
    "question": "The average of three values is 50. First value is 1/2 of the third value. Third value is 30 more than second value. What is the first value?",
    "options": [
      "36",
      "42",
      "30",
      "28"
    ],
    "correct": 0,
    "answer": "36",
    "solution": "Sum = 150; let third = c, first = c/2, second = c − 30\nc/2 + c − 30 + c = 150\n2.5c = 180, c = 72\nFirst value = 36",
    "exam": "MTS - 11 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 837,
    "question": "The average of five numbers is 40. If one number is removed, then the average becomes 36. What is the removed number?",
    "options": [
      "56",
      "58",
      "64",
      "60"
    ],
    "correct": 0,
    "answer": "56",
    "solution": "Sum of 5 numbers = 200\nSum of remaining 4 = 144\nRemoved number = 200 − 144 = 56",
    "exam": "MTS - 11 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 838,
    "question": "There are total 24 hats of blue and red colour. The average cost of blue colour hats is Rs. 65. The average cost of red colour hats is Rs. 35. The average cost of all the hats is Rs. 50. What is the number of red colour hats?",
    "options": [
      "12",
      "16",
      "14",
      "13"
    ],
    "correct": 0,
    "answer": "12",
    "solution": "Blue : red = (50 − 35) : (65 − 50) = 15 : 15 = 1 : 1\nRed hats = 24 ÷ 2 = 12",
    "exam": "MTS - 11 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 839,
    "question": "Average of first 'N' multiples of 3 is 66. What is the value of 'N'?",
    "options": [
      "35",
      "38",
      "47",
      "43"
    ],
    "correct": 3,
    "answer": "43",
    "solution": "Average of 3, 6, …, 3N = 3(N + 1)/2\n3(N + 1)/2 = 66, so N + 1 = 44\nN = 43",
    "exam": "MTS - 11 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 840,
    "question": "In a class, the average age of 28 boys is 13 years. Two boys whose ages are 'x' years and 21 years leave the class. If the new average age of the class is 13 years, then what is the value of 'x'?",
    "options": [
      "7",
      "5",
      "10",
      "13"
    ],
    "correct": 1,
    "answer": "5",
    "solution": "Average unchanged, so the two leavers also average 13\nx + 21 = 26\nx = 5",
    "exam": "MTS - 11 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 841,
    "question": "7 numbers are in arithmetic progression. Average of first and last number of this progression is 9. What is the average of these 7 numbers?",
    "options": [
      "13",
      "15",
      "7",
      "9"
    ],
    "correct": 3,
    "answer": "9",
    "solution": "In an AP, the average of all terms = (first + last)/2\nAverage = 9",
    "exam": "MTS - 12 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 842,
    "question": "The average of 10 consecutive natural numbers is 35/2. These numbers are in ascending order. What is the average of the last three numbers?",
    "options": [
      "21",
      "19",
      "20",
      "23"
    ],
    "correct": 0,
    "answer": "21",
    "solution": "Average 17.5 lies between the 5th and 6th numbers, so they are 17 and 18\nNumbers run from 13 to 22\nLast three: 20, 21, 22 → average 21",
    "exam": "MTS - 12 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 843,
    "question": "Average marks of X, Y and Z is 90. Marks of X and Z are 86 and 68 respectively. What are the total marks of Y and Z?",
    "options": [
      "180",
      "176",
      "184",
      "188"
    ],
    "correct": 2,
    "answer": "184",
    "solution": "Total = 3 × 90 = 270\nY = 270 − 86 − 68 = 116\nY + Z = 116 + 68 = 184",
    "exam": "MTS - 12 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 844,
    "question": "What is the average of the squares of first 14 natural numbers?",
    "options": [
      "76.5",
      "74",
      "72.5",
      "78"
    ],
    "correct": 2,
    "answer": "72.5",
    "solution": "Sum of squares = n(n + 1)(2n + 1)/6 = 14 × 15 × 29 ÷ 6 = 1015\nAverage = 1015 ÷ 14 = 72.5",
    "exam": "MTS - 12 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 845,
    "question": "Average of 7 numbers is 28. One of these numbers is 22. 22 is replaced with a new number. New average becomes 30. What is that new number?",
    "options": [
      "38",
      "36",
      "39",
      "37"
    ],
    "correct": 1,
    "answer": "36",
    "solution": "Increase in total = 7 × (30 − 28) = 14\nNew number = 22 + 14 = 36",
    "exam": "MTS - 12 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 846,
    "question": "Average of 6 numbers is P. One number is removed. New average is P + 5. Which number was removed?",
    "options": [
      "P − 15",
      "P − 25",
      "P − 30",
      "P − 20"
    ],
    "correct": 1,
    "answer": "P − 25",
    "solution": "Total of 6 numbers = 6P.\nTotal of remaining 5 = 5(P + 5) = 5P + 25.\nRemoved number = 6P − 5P − 25 = P − 25.",
    "exam": "MTS - 12 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 847,
    "question": "Average age of a group of 16 boys is 24 years. Two boys with ages 19 years and 18 years left the group. One boy with age 43 years joined the group. What is the new average age (in years) of the group?",
    "options": [
      "21",
      "31",
      "28",
      "26"
    ],
    "correct": 3,
    "answer": "26",
    "solution": "Total = 16 × 24 = 384.\nNew total = 384 − 19 − 18 + 43 = 390, with 15 boys.\nAverage = 390 ÷ 15 = 26.",
    "exam": "MTS - 12 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 848,
    "question": "12 numbers are in arithmetic progression. Average of first and last number of this progression is 16. What is the average of these 12 numbers?",
    "options": [
      "14",
      "16",
      "15",
      "13"
    ],
    "correct": 1,
    "answer": "16",
    "solution": "In an AP, the average of all terms equals the average of the first and last terms.\nAverage = 16.",
    "exam": "MTS - 13 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 849,
    "question": "The average of 17 consecutive natural numbers is 30. 5 previous consecutive natural numbers to these 17 natural numbers are also included. What is the smallest number among these 22 numbers?",
    "options": [
      "13",
      "14",
      "16",
      "17"
    ],
    "correct": 3,
    "answer": "17",
    "solution": "The middle (9th) number is 30, so the 17 numbers are 22 to 38.\nThe 5 numbers before them are 17 to 21.\nSmallest = 17.",
    "exam": "MTS - 13 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 850,
    "question": "The average age of 14 persons is 13 years. If the age of 15th persons is added, then the average remains same. What is the age (in years) of the 15th person?",
    "options": [
      "9",
      "11",
      "13",
      "16"
    ],
    "correct": 2,
    "answer": "13",
    "solution": "If the average does not change, the new person's age equals the average.\nAge = 13 years.",
    "exam": "MTS - 13 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 851,
    "question": "The average age of 6 people in a class is 22 years. If the teacher's age is removed, the average decreases by 2 years. What is the teacher's age?",
    "options": [
      "32",
      "34",
      "30",
      "28"
    ],
    "correct": 0,
    "answer": "32",
    "solution": "Total of 6 = 6 × 22 = 132.\nTotal of remaining 5 = 5 × 20 = 100.\nTeacher's age = 132 − 100 = 32.",
    "exam": "MTS - 4 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 852,
    "question": "The average of 15 numbers is 40. Five numbers 10, 12, 18, 20, and 30 were removed. What will be the new average?",
    "options": [
      "45",
      "48",
      "51",
      "54"
    ],
    "correct": 2,
    "answer": "51",
    "solution": "Total = 15 × 40 = 600\nRemoved sum = 10 + 12 + 18 + 20 + 30 = 90\nNew total = 510 for 10 numbers\nNew average = 510 ÷ 10 = 51",
    "exam": "MTS - 6 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 853,
    "question": "The average of 15 numbers is Y and one of these numbers is 85. If 85 is replaced with 40, then what will be the new average?",
    "options": [
      "Y − 2",
      "Y − 3",
      "Y + 3",
      "Y + 5"
    ],
    "correct": 1,
    "answer": "Y − 3",
    "solution": "Change in total = 40 − 85 = −45\nChange in average = −45 ÷ 15 = −3\nNew average = Y − 3",
    "exam": "MTS - 6 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 854,
    "question": "The average of 19 consecutive natural numbers is A. What is the sum of the largest and the smallest numbers?",
    "options": [
      "3A",
      "A/3",
      "2A",
      "A/2"
    ],
    "correct": 2,
    "answer": "2A",
    "solution": "For consecutive numbers the average is the middle term\nSmallest = A − 9, largest = A + 9\nSum = 2A",
    "exam": "MTS - 6 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 855,
    "question": "The average of 8 consecutive even natural numbers is 57. These numbers are in ascending order. What is the value of the third number?",
    "options": [
      "50",
      "54",
      "52",
      "56"
    ],
    "correct": 1,
    "answer": "54",
    "solution": "The average 57 sits between the 4th and 5th numbers: 56 and 58\nNumbers: 50, 52, 54, 56, 58, 60, 62, 64\nThird number = 54",
    "exam": "MTS - 6 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 856,
    "question": "The average of 10 numbers is X and one of these numbers is 54. If 54 is replaced with 20, then what will be the new average?",
    "options": [
      "X + 3",
      "X − 3.4",
      "X − 4.2",
      "X + 2.8"
    ],
    "correct": 1,
    "answer": "X − 3.4",
    "solution": "Change in total = 20 − 54 = −34\nChange in average = −34 ÷ 10 = −3.4\nNew average = X − 3.4",
    "exam": "MTS - 6 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 857,
    "question": "What is the average of first 25 prime natural numbers?",
    "options": [
      "64.25",
      "42.4",
      "46.5",
      "37.5"
    ],
    "correct": 1,
    "answer": "42.4",
    "solution": "The first 25 primes are 2, 3, 5, …, 97\nTheir sum = 1060\nAverage = 1060 ÷ 25 = 42.4",
    "exam": "MTS - 6 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 858,
    "question": "Average of 30 observations is 60. Average of first 15 observations is 62. Average of last 16 observations is 55. What is the value of 15th observation?",
    "options": [
      "14",
      "7",
      "10",
      "12"
    ],
    "correct": 2,
    "answer": "10",
    "solution": "Total = 30 × 60 = 1800\nFirst 15 = 930, last 16 = 880\nThe 15th is counted twice: 930 + 880 − 1800 = 10",
    "exam": "MTS - 9 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Medium"
  },
  {
    "id": 859,
    "question": "What will be the average of all the odd natural numbers between 6 and 44?",
    "options": [
      "25",
      "20",
      "15",
      "28"
    ],
    "correct": 0,
    "answer": "25",
    "solution": "Odd numbers: 7, 9, ..., 43 (an arithmetic progression)\nAverage = (first + last)/2 = (7 + 43)/2 = 25",
    "exam": "MTS - 9 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 860,
    "question": "Average of first 'N' even natural numbers is 55. What is the value of 'N'?",
    "options": [
      "54",
      "56",
      "52",
      "50"
    ],
    "correct": 0,
    "answer": "54",
    "solution": "Sum of first N even numbers = N(N + 1)\nAverage = N + 1 = 55\nN = 54",
    "exam": "MTS - 9 Feb 2026 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 861,
    "question": "What is the average of the first 28 multiples of 17?",
    "options": [
      "236.5",
      "249",
      "246.5",
      "256.5"
    ],
    "correct": 2,
    "answer": "246.5",
    "solution": "Average of 17 × (1, 2, ..., 28) = 17 × average of 1 to 28\n= 17 × 29/2 = 246.5",
    "exam": "MTS - 9 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 862,
    "question": "Average age of 5 boys is 15 years. Average age of 10 girls is 12 years. What is the combined average age (in years) of these boys and girls?",
    "options": [
      "15",
      "12",
      "13",
      "19"
    ],
    "correct": 2,
    "answer": "13",
    "solution": "Total age = 5 × 15 + 10 × 12 = 75 + 120 = 195\nCombined average = 195 ÷ 15 = 13 years",
    "exam": "MTS - 9 Feb 2026 - Shift 2 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 863,
    "question": "Average of consecutive natural numbers from 20 to 'N' is 44. What is the value of N? (where N is a natural number)",
    "options": [
      "75",
      "73",
      "68",
      "70"
    ],
    "correct": 2,
    "answer": "68",
    "solution": "Average of consecutive numbers = (first + last) ÷ 2\n(20 + N) ÷ 2 = 44\n20 + N = 88, so N = 68",
    "exam": "MTS - 9 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 864,
    "question": "In a class, the average age of 28 boys is 23 years. Two boys whose ages are 'x' years and 27 years leave the class. If the new average age of the class is 23 years, then what is the value of 'x'?",
    "options": [
      "19",
      "23",
      "27",
      "14"
    ],
    "correct": 0,
    "answer": "19",
    "solution": "Total age of 28 boys = 28 × 23 = 644\nTotal of remaining 26 boys = 26 × 23 = 598\nx + 27 = 644 − 598 = 46\nx = 19",
    "exam": "MTS - 9 Feb 2026 - Shift 3 (Memory-based)",
    "difficulty": "Easy"
  }
];

export const easyMcqQuestions = [];
export const mcqQuestions = [];
