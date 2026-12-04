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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Hard"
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
    "difficulty": "Hard"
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
    "difficulty": "Hard"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Hard"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Hard"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Hard"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Hard"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Hard"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Hard"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Hard"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Hard"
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
    "difficulty": "Hard"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Medium"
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
    "difficulty": "Easy"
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
    "difficulty": "Medium"
  }
];

export const easyMcqQuestions = [];
export const mcqQuestions = [];
