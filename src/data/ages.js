export const theory = [
  {
    title: "Present, Past and Future Ages",
    content: `Every age question is about one simple fact: **everyone gets older at the same rate**. After n years each person is n years older; n years ago each was n years younger.

- If present age = x, then age **n years ago** = x − n.
- Age **n years hence** (after n years) = x + n.
- The **difference** between two people's ages never changes.

**Standard approach:** let the present age be x, translate every sentence into an equation, then solve.

**Exam trap:** "hence" means in the future, "ago" means in the past. Read the tense carefully before adding or subtracting.

**Mini-example:** Raj is 18 now. 5 years ago he was 13; 7 years hence he will be 25.`
  },
  {
    title: "Ratio of Ages Method",
    content: `Most SSC questions give a **ratio** of present ages and another ratio at a different time.

**Method:**
- Write present ages as **ax** and **bx**.
- Shift both by the same n years: (ax + n) and (bx + n).
- Equate to the new ratio and solve for x.

**Shortcut (difference trick):** the age difference is constant, so make the difference of ratio terms equal in both ratios.
- Present 5 : 7 (difference 2), after 6 years 3 : 4 (difference 1).
- Double the second ratio: 6 : 8 (difference 2).
- Now 5 → 6 is 1 unit = 6 years, so ages are 30 and 42.

**Exam trap:** never add n to the ratio terms themselves; add n to the actual ages (ax, bx).

**Mini-example:** Ratio 2 : 3 now, difference 10 years. One unit = 10, ages 20 and 30.`
  },
  {
    title: "Times-Older Statements",
    content: `Statements like "A is k times as old as B" give **A = k × B**.

- "A is 3 times as old as B": A = 3B.
- "A was 4 times as old as B, 5 years ago": A − 5 = 4(B − 5).
- "A will be twice as old as B after 6 years": A + 6 = 2(B + 6).

**Exam trap:** "k times older than" is usually treated in exams as "k times as old as". Follow the options; if none fits, try A = B + kB.

**Shortcut:** if A = kB now and A = mB after n years, then B = n(m − 1)/(k − m).

**Mini-example:** A = 3B now, A = 2B after 8 years. B = 8 × (2 − 1)/(3 − 2) = 8, so A = 24.`
  },
  {
    title: "Sum and Product of Ages",
    content: `**Sum of ages** questions use the fact that the sum of n people's ages grows by **n × t** after t years.

- Sum of 2 ages now = S. After 5 years it is S + 10.
- Sum of 4 ages now = S. 3 years ago it was S − 12.

**Product of ages** questions lead to a quadratic. Look for two numbers with the given product and the right difference instead of solving fully.

- Ages differ by 4 and product is 96: try factor pairs of 96 → 8 × 12. Ages are 8 and 12.

**Exam trap:** when a product is given for "x years ago", first find the past ages, then add x back to get present ages.

**Mini-example:** Sum of present ages of A and B is 50. Sum 4 years ago = 50 − 8 = 42.`
  },
  {
    title: "Link with Average Age",
    content: `Age questions often hide an **average**. Convert average to total first:

**Total age** = Average × Number of members

- Each year the total of n members rises by n, and the **average rises by 1**.
- When a new member joins or leaves, compare totals, not averages.

**Classic type:** "Average age of a family of 5 is 26. The youngest is 8. What was the average age of the family when the youngest was born?"
- Total now = 130. Others now = 130 − 8 = 122.
- 8 years ago, the other 4 were 4 × 8 = 32 years younger: 122 − 32 = 90.
- At that time only 4 members existed, so average = 90 ÷ 4 = 22.5.

**Exam trap:** at the birth of the youngest, the family had one member fewer. Do not divide by the present count.`
  },
  {
    title: "Phrasing Traps and Quick Checks",
    content: `**Phrases that cause most mistakes:**

- "**x years hence**" = after x years (add x).
- "**x years ago**" = before x years (subtract x).
- "**When A was as old as B is now**" means (A − B) years ago.
- "**When B will be as old as A is now**" means (A − B) years from now.
- "**At the time of birth**" of a child, the parent's age = present age of parent − present age of child.

**Quick checks before marking an answer:**
- Ages must be positive and realistic (a father cannot be younger than 15 at his child's birth in an exam answer).
- Plug the answer back into both conditions; it takes 10 seconds and catches sign errors.

**Mini-example:** A is 40, B is 28. When A was as old as B is now, that was 12 years ago, and B was 28 − 12 = 16.`
  }
];

export const formulas = [
  { name: "Age after n years", formula: "Future age = x + n", note: "'n years hence' or 'after n years'." },
  { name: "Age n years ago", formula: "Past age = x − n", note: "'n years ago' or 'n years back'." },
  { name: "Constant difference", formula: "(A + n) − (B + n) = A − B", note: "The difference of two ages never changes." },
  { name: "Ratio method", formula: "(ax + n) / (bx + n) = c/d", note: "Present ratio a : b, ratio after n years c : d; solve for x." },
  { name: "Ratio unit from difference", formula: "1 unit = Age difference ÷ (b − a)", note: "When present ratio a : b and the age difference are known." },
  { name: "Times-older shift", formula: "If A = kB now and A + n = m(B + n), then B = n(m − 1)/(k − m)", note: "Shortcut for 'k times now, m times after n years'." },
  { name: "Sum after t years", formula: "New sum = S + (number of people) × t", note: "Use minus for t years ago." },
  { name: "Total from average", formula: "Total age = Average × Number of members", note: "Average of a group rises by 1 each year." },
  { name: "Age at child's birth", formula: "Parent's age then = Parent's age now − Child's age now", note: "Equals the constant age difference." },
  { name: "As old as B is now", formula: "Time gap = A − B years", note: "'When A was as old as B is now' = (A − B) years ago." }
];

export const sampleQuestions = [
  {
    id: 1,
    question: "The present ages of Kiran and Meena are in the ratio 5 : 7. After 6 years, the ratio will be 3 : 4. Find their present ages.",
    solution: "Let present ages be 5x and 7x.\n(5x + 6)/(7x + 6) = 3/4.\n4(5x + 6) = 3(7x + 6) → 20x + 24 = 21x + 18 → x = 6.\nKiran = 30, Meena = 42.\nCheck: after 6 years 36 : 48 = 3 : 4.",
    answer: "30 years and 42 years",
    difficulty: "Easy"
  },
  {
    id: 2,
    question: "A father is three times as old as his son. After 8 years he will be twice as old as his son. Find their present ages.",
    solution: "Let son = x, father = 3x.\nAfter 8 years: 3x + 8 = 2(x + 8).\n3x + 8 = 2x + 16 → x = 8.\nSon = 8, father = 24.",
    answer: "Son 8 years, father 24 years",
    difficulty: "Easy"
  },
  {
    id: 3,
    question: "The sum of the present ages of Arun and Bala is 60 years. Six years ago, Arun was twice as old as Bala. Find their present ages.",
    solution: "Let Bala = B, Arun = 60 − B.\nSix years ago: (60 − B − 6) = 2(B − 6).\n54 − B = 2B − 12 → 3B = 66 → B = 22.\nArun = 60 − 22 = 38.\nCheck: 6 years ago 32 and 16, and 32 = 2 × 16.",
    answer: "Arun 38 years, Bala 22 years",
    difficulty: "Medium"
  },
  {
    id: 4,
    question: "Two sisters differ in age by 4 years. Five years ago the product of their ages was 96. Find their present ages.",
    solution: "Let the younger sister's age 5 years ago be y; the elder's was y + 4.\ny(y + 4) = 96 → y² + 4y − 96 = 0 → (y + 12)(y − 8) = 0 → y = 8.\nAges 5 years ago: 8 and 12.\nPresent ages: 13 and 17.",
    answer: "13 years and 17 years",
    difficulty: "Medium"
  },
  {
    id: 5,
    question: "The average age of a family of 5 members is 26 years. The youngest member is 8 years old. What was the average age of the family at the time of the youngest member's birth?",
    solution: "Total age now = 26 × 5 = 130.\nOther 4 members now = 130 − 8 = 122.\n8 years ago they were 122 − 4 × 8 = 90.\nThe family then had 4 members, so average = 90 ÷ 4 = 22.5.",
    answer: "22.5 years",
    difficulty: "Medium"
  },
  {
    id: 6,
    question: "P's age is twice what Q's age was when P was as old as Q is now. The sum of their present ages is 63 years. Find P's present age.",
    solution: "Let P = a, Q = b (a > b).\nP was b years old (a − b) years ago; Q was then b − (a − b) = 2b − a.\na = 2(2b − a) → 3a = 4b → a : b = 4 : 3.\na + b = 63 → one unit = 9.\nP = 36, Q = 27.\nCheck: 9 years ago P was 27 and Q was 18; 36 = 2 × 18.",
    answer: "36 years",
    difficulty: "Hard"
  }
];

export const practiceQuestions = [
  {
    "id": 1,
    "question": "The age of the father 10 years ago was thrice that of his son. Ten years hence, the father's age will be twice that of his son. What is the ratio of their present ages?",
    "options": [
      "3 : 2",
      "7 : 3",
      "5 : 3",
      "5 : 2"
    ],
    "correct": 1,
    "answer": "7 : 3",
    "solution": "Let the present ages be F (father) and S (son).\n10 years ago: F − 10 = 3(S − 10), so F − 3S = −20.\n10 years hence: F + 10 = 2(S + 10), so F − 2S = 10.\nSubtracting: S = 30, then F = 10 + 60 = 70.\nRatio F : S = 70 : 30 = 7 : 3.",
    "exam": "CHSL Tier II - 10 Jan 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 2,
    "question": "The sum of the ages of a son and father is 52 years. After four years, the age of the father will be four times that of the son. What is the present age (in years) of the son?",
    "options": [
      "10",
      "9",
      "8",
      "12"
    ],
    "correct": 2,
    "answer": "8",
    "solution": "Let son = S and father = F, with S + F = 52.\nAfter 4 years: F + 4 = 4(S + 4), so F − 4S = 12.\nSubtract from the first equation: 5S = 52 − 12 = 40.\nS = 8 years.",
    "exam": "CHSL Tier II - 10 Jan 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 3,
    "question": "The age of the older of two boys is thrice that of the younger. 9 years ago it was five times that of the younger. Find the present age of each.",
    "options": [
      "15 years, 45 years",
      "12 years, 36 years",
      "17 years, 51 years",
      "18 years, 54 years"
    ],
    "correct": 3,
    "answer": "18 years, 54 years",
    "solution": "Let the younger boy be x, so the older is 3x.\n9 years ago: 3x − 9 = 5(x − 9) = 5x − 45.\n2x = 36, so x = 18.\nAges are 18 years and 54 years.",
    "exam": "CHSL - 1 July 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 4,
    "question": "Before 7 years, the ratio of ages of A and B was 3 : 4. After 9 years, the ratio of their ages will be 7 : 8. Find the present age of B.",
    "options": [
      "16 years",
      "19 years",
      "28 years",
      "23 years"
    ],
    "correct": 3,
    "answer": "23 years",
    "solution": "7 years ago the ages were 3x and 4x, so now they are 3x + 7 and 4x + 7.\n9 years from now: (3x + 16)/(4x + 16) = 7/8.\n24x + 128 = 28x + 112, so 4x = 16 and x = 4.\nB's present age = 4(4) + 7 = 23 years.",
    "exam": "CPO - 27 Jun 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 5,
    "question": "Three boys, on an average, are 25 years old, and their age are in the ratio of 3 : 5 : 7. What is the age of youngest boy?",
    "options": [
      "21 years",
      "12 years",
      "15 years",
      "24 years"
    ],
    "correct": 2,
    "answer": "15 years",
    "solution": "Total age of the 3 boys = 25 × 3 = 75.\nAges are 3x, 5x, 7x, so 15x = 75 and x = 5.\nYoungest = 3x = 15 years.",
    "exam": "CPO - 27 Jun 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 6,
    "question": "The average age of A, B and C is 20 years. Two years ago the sum of the ages of A and B was 6 more than that of C. Find the present age of C.",
    "options": [
      "25 years",
      "29 years",
      "28 years",
      "26 years"
    ],
    "correct": 3,
    "answer": "26 years",
    "solution": "A + B + C = 20 × 3 = 60.\nTwo years ago: (A − 2) + (B − 2) = (C − 2) + 6, so A + B = C + 8.\nSubstitute: C + 8 + C = 60, so 2C = 52.\nC = 26 years.",
    "exam": "CGL Tier II - 26 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 7,
    "question": "The current ages of Sudhir and Ashish are in the ratio 5 : 7. Twelve years ago, the ratio of their ages was 1 : 2. What will be the age of Sudhir five years from now?",
    "options": [
      "20 years",
      "25 years",
      "33 years",
      "28 years"
    ],
    "correct": 1,
    "answer": "25 years",
    "solution": "Let the present ages be 5x and 7x.\n12 years ago: (5x − 12)/(7x − 12) = 1/2.\n10x − 24 = 7x − 12, so 3x = 12 and x = 4.\nSudhir now = 20 years; after 5 years = 25 years.",
    "exam": "CGL - 14 July 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 8,
    "question": "The present age of Rahim is five times the present age of his daughter, Savita. Seven years from now, Rahim will be three times as old as Savita. What is the present age (in years) of Rahim?",
    "options": [
      "45",
      "35",
      "40",
      "30"
    ],
    "correct": 1,
    "answer": "35",
    "solution": "Let Savita = S, so Rahim = 5S.\nAfter 7 years: 5S + 7 = 3(S + 7) = 3S + 21.\n2S = 14, so S = 7.\nRahim = 5 × 7 = 35 years.",
    "exam": "CGL - 14 July 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 9,
    "question": "The ages of Gyanendra and Arbind are in the ratio 6 : 5. If the sum of their ages is 55 years, then what will be the ratio of their ages seven years from now?",
    "options": [
      "5 : 6",
      "37 : 32",
      "32 : 37",
      "6 : 5"
    ],
    "correct": 1,
    "answer": "37 : 32",
    "solution": "Let the ages be 6x and 5x, so 11x = 55 and x = 5.\nPresent ages: 30 and 25.\nAfter 7 years: 37 and 32.\nRatio = 37 : 32.",
    "exam": "CGL - 14 July 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 10,
    "question": "The average age of a group of friends is 27 years. If 4 new friends whose average age is 25 years join them, the average age of the entire group becomes 26 years. How many people were there in the group initially?",
    "options": [
      "3",
      "4",
      "5",
      "6"
    ],
    "correct": 1,
    "answer": "4",
    "solution": "Let the initial number of friends be N; their total age = 27N.\nThe 4 new friends add 4 × 25 = 100 years.\nNew total = 26(N + 4), so 27N + 100 = 26N + 104.\nN = 4.",
    "exam": "CGL - 20 July 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 11,
    "question": "A woman is 28 years older than her son. In three years, her age will be twice the age of her son. Find the present age of the son.",
    "options": [
      "28 years",
      "20 years",
      "22 years",
      "25 years"
    ],
    "correct": 3,
    "answer": "25 years",
    "solution": "Let the son be S, so the woman is S + 28.\nIn 3 years: S + 31 = 2(S + 3) = 2S + 6.\nS = 25 years.",
    "exam": "CGL - 19 July 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 12,
    "question": "Meenu is 38 years old. Her daughter is 8 years old. In how many years will Meenu be double her daughter's age?",
    "options": [
      "22",
      "25",
      "20",
      "24"
    ],
    "correct": 0,
    "answer": "22",
    "solution": "Let the required number of years be x.\n38 + x = 2(8 + x) = 16 + 2x.\nx = 22 years.",
    "exam": "CGL - 18 July 2023 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 13,
    "question": "The sum of the ages of Arun and Bharti is 24 years such that Arun is older. If the age of Arun and Bharti is doubled, the difference is 8 years. What is the age of Arun?",
    "options": [
      "28",
      "10",
      "16",
      "14"
    ],
    "correct": 3,
    "answer": "14",
    "solution": "Let Arun = A and Bharti = B, with A + B = 24 and A > B.\nWhen both ages are doubled the difference is 8: 2A − 2B = 8, so A − B = 4.\nAdding: 2A = 28.\nA = 14 years.",
    "exam": "CHSL Tier II - 26 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 14,
    "question": "The ages of father and son differ by 15 years. 5 years ago the father was 2 times as old as his son. Find the present age of father and son.",
    "options": [
      "35 years, 20 years",
      "30 years, 15 years",
      "40 years, 25 years",
      "45 years, 30 years"
    ],
    "correct": 0,
    "answer": "35 years, 20 years",
    "solution": "Let the father's present age be x; the son is 15 years younger, so his age is x − 15.\nFive years ago: father = x − 5, son = x − 20.\nCondition: x − 5 = 2(x − 20) ⇒ x − 5 = 2x − 40.\nSo x = 35.\nFather = 35 years, son = 35 − 15 = 20 years.",
    "exam": "CHSL Tier II - 26 Jun 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 15,
    "question": "The average age of 6 members of a family is 25 years. If the youngest member is 4 years old, then what was the average age of family just before the birth of the youngest member?",
    "options": [
      "27.2 years",
      "24.8 years",
      "32.8 years",
      "25.2 years"
    ],
    "correct": 3,
    "answer": "25.2 years",
    "solution": "Total age of the 6 members now = 6 × 25 = 150 years.\nRemove the youngest (4 years): the other 5 total 150 − 4 = 146 years.\nJust before the youngest was born (4 years ago), each of those 5 was 4 years younger: 146 − 5 × 4 = 126 years.\nAverage then = 126/5 = 25.2 years.",
    "exam": "CHSL - 02 Aug 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 16,
    "question": "There are 90 female members and 60 male members in the club. If the average age of female members is 35 years, and the average age of male members is 45 years, then find the average age (in years) of the whole club.",
    "options": [
      "39",
      "36",
      "40",
      "47"
    ],
    "correct": 0,
    "answer": "39",
    "solution": "Total age of females = 90 × 35 = 3150 years.\nTotal age of males = 60 × 45 = 2700 years.\nCombined total = 3150 + 2700 = 5850 years for 90 + 60 = 150 people.\nAverage = 5850/150 = 39 years.",
    "exam": "GD Con - 11 Jan 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 17,
    "question": "The average age of 14 students and their teacher is 20 years. If the teacher is excluded, then their average age is reduced by 1.5 years. Find the age of the teacher.",
    "options": [
      "41 years",
      "30 years",
      "39 years",
      "59 years"
    ],
    "correct": 0,
    "answer": "41 years",
    "solution": "Total of 14 students + teacher = 15 × 20 = 300 years.\nWithout the teacher the average falls by 1.5 to 18.5 years.\nTotal of 14 students = 14 × 18.5 = 259 years.\nTeacher's age = 300 − 259 = 41 years.",
    "exam": "GD Con - 11 Jan 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 18,
    "question": "The ages of A and B are in the ratio 5 : 8, respectively. After 8 years, the ratio of their ages will be 3 : 4. What is the sum of their present ages?",
    "options": [
      "13 years",
      "39 years",
      "26 years",
      "52 years"
    ],
    "correct": 2,
    "answer": "26 years",
    "solution": "Let the present ages of A and B be 5x and 8x.\nAfter 8 years: (5x + 8)/(8x + 8) = 3/4.\nCross-multiply: 20x + 32 = 24x + 24 ⇒ 4x = 8 ⇒ x = 2.\nSum of present ages = 13x = 13 × 2 = 26 years.",
    "exam": "GD Con - 17 Jan 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 19,
    "question": "At present, A is younger than B by 8 years. If 4 years ago, their ages were in the ratio 1 : 2, then what is the present age of B (in years)?",
    "options": [
      "12",
      "20",
      "11",
      "18"
    ],
    "correct": 1,
    "answer": "20",
    "solution": "Let A's present age be x, so B's is x + 8.\nFour years ago: (x − 4)/(x + 4) = 1/2.\n2(x − 4) = x + 4 ⇒ 2x − 8 = x + 4 ⇒ x = 12.\nB's present age = 12 + 8 = 20 years.",
    "exam": "CGL - 12 April 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 20,
    "question": "Three years ago, the ratio of the age of father to that of his son was 8 : 3. Seven years after that time (i.e., 4 years from now), their ages will be in the ratio 11 : 5. What is the present age (in years) of the father?",
    "options": [
      "52",
      "51",
      "48",
      "55"
    ],
    "correct": 1,
    "answer": "51",
    "solution": "Let the father's and son's ages 3 years ago be 8x and 3x.\nSeven years after that (4 years from now) they are 8x + 7 and 3x + 7.\n(8x + 7)/(3x + 7) = 11/5 ⇒ 40x + 35 = 33x + 77 ⇒ 7x = 42 ⇒ x = 6.\nFather's present age = 8x + 3 = 48 + 3 = 51 years.",
    "exam": "CGL - 18 April 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 21,
    "question": "The ratio between the present ages of A and B is 2 : 3, respectively. After 5 years, the ratio between their ages will be 3 : 4. What is B's age at present?",
    "options": [
      "20 years",
      "15 years",
      "10 years",
      "25 years"
    ],
    "correct": 1,
    "answer": "15 years",
    "solution": "Let the present ages of A and B be 2x and 3x.\nAfter 5 years: (2x + 5)/(3x + 5) = 3/4.\n4(2x + 5) = 3(3x + 5) ⇒ 8x + 20 = 9x + 15 ⇒ x = 5.\nB's present age = 3x = 15 years.",
    "exam": "CGL - 02 Dec 2022 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 22,
    "question": "The ratio of the present ages of Ram and Ramesh is 3 : 5. After 7 years the ratio of their ages will be 4 : 5. Find the present age of Ramesh.",
    "options": [
      "5 years",
      "15 years",
      "7 years",
      "12 years"
    ],
    "correct": 2,
    "answer": "7 years",
    "solution": "Let the present ages of Ram and Ramesh be 3x and 5x.\nAfter 7 years: (3x + 7)/(5x + 7) = 4/5.\n5(3x + 7) = 4(5x + 7) ⇒ 15x + 35 = 20x + 28 ⇒ 5x = 7 ⇒ x = 7/5.\nRamesh's present age = 5x = 7 years.",
    "exam": "CGL - 05 Dec 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 23,
    "question": "The present average age of four members of a family is 27 years and the average increases by 3 years when one of their relatives joins them. The age of the relative is:",
    "options": [
      "40 years",
      "42 years",
      "46 years",
      "44 years"
    ],
    "correct": 1,
    "answer": "42 years",
    "solution": "Let the relative's age be x.\nTotal of the 4 family members = 4 × 27 = 108 years.\nWith the relative, the average of 5 people is 30: (108 + x)/5 = 30.\n108 + x = 150 ⇒ x = 42 years.",
    "exam": "CHSL - 27 May 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 24,
    "question": "The average age of a group is increased by 4 years when a person whose age is 32 years is replaced by a person whose age is 56. Find the number of people in the group.",
    "options": [
      "6",
      "7",
      "8",
      "9"
    ],
    "correct": 0,
    "answer": "6",
    "solution": "Let there be n people with average x, so the total is nx.\nA person of 32 is replaced by one of 56, and the average rises by 4.\nNew total: nx − 32 + 56 = n(x + 4).\nSo 4n = 24 ⇒ n = 6 persons.",
    "exam": "CHSL - 24 May 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 25,
    "question": "A family consists of two grandparents, two parents and four grandchildren. The average age of the grandparents is 67 years, that of the parents is 35 years and that of the grandchildren is 9 years. What is the average age of the family?",
    "options": [
      "40 years",
      "30 years",
      "36 years",
      "45 years"
    ],
    "correct": 1,
    "answer": "30 years",
    "solution": "Sum of all ages = 67 × 2 + 35 × 2 + 4 × 9.\n= 134 + 70 + 36 = 240 years.\nNumber of family members = 2 + 2 + 4 = 8.\nAverage = 240/8 = 30 years.",
    "exam": "CHSL - 30 May 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 26,
    "question": "The average age of a group is increased by 6 years when a person whose age is 24 years is replaced by a person whose age is 66. Find the number of persons in the group.",
    "options": [
      "8",
      "9",
      "6",
      "7"
    ],
    "correct": 3,
    "answer": "7",
    "solution": "Let there be x people with previous average y; total = xy.\nReplacing a 24-year-old with a 66-year-old raises the total by 66 − 24 = 42.\nThe average rises by 6, so the total rises by 6x.\n6x = 42 ⇒ x = 7 people.",
    "exam": "CHSL - 2 June 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 27,
    "question": "A group of 36 students has an average present age of 14 years. When the age of the teacher is included, the average age rises by one. Calculate the teacher's age (in years).",
    "options": [
      "53",
      "54",
      "52",
      "51"
    ],
    "correct": 3,
    "answer": "51",
    "solution": "Total age of 36 students = 36 × 14 = 504 years.\nWith the teacher, 37 people average 15, total = 37 × 15 = 555 years.\nTeacher's age = 555 − 504 = 51 years.",
    "exam": "CHSL - 3 June 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 28,
    "question": "The ratio of the age of a father to his son is 3 : 2. The product of the numbers representing their age is 486. Find the ratio of their ages after 5 years.",
    "options": [
      "32 : 24",
      "32 : 21",
      "32 : 22",
      "32 : 23"
    ],
    "correct": 3,
    "answer": "32 : 23",
    "solution": "Let the father's and son's present ages be 3x and 2x.\nProduct of ages: 3x × 2x = 486 ⇒ 6x² = 486 ⇒ x² = 81 ⇒ x = 9.\nPresent ages: 27 and 18.\nAfter 5 years: 32 and 23, so the ratio is 32 : 23.",
    "exam": "CPO - 10 Nov 2022 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 29,
    "question": "The average age of two friends, A and B, is 24 years. The average age of A, B, and C is 22 years. What is the age of C?",
    "options": [
      "22 years",
      "18 years",
      "21 years",
      "20 years"
    ],
    "correct": 1,
    "answer": "18 years",
    "solution": "Average of A and B is 24, so A + B = 48.\nAverage of A, B and C is 22, so A + B + C = 66.\nC = 66 − 48 = 18 years.",
    "exam": "MTS - 20 July 2022 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 30,
    "question": "The average age of 5 children is 10 years. If two more children of ages 11 years and 16 years join, then what will be the new average age?",
    "options": [
      "11 years",
      "10 years",
      "13 years",
      "12 years"
    ],
    "correct": 0,
    "answer": "11 years",
    "solution": "Total age of 5 children = 5 × 10 = 50 years.\nAdd the two new children: 50 + 11 + 16 = 77 years.\nNumber of children = 7.\nNew average = 77/7 = 11 years.",
    "exam": "MTS - 20 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 31,
    "question": "The average age of 29 students in a class is 26 years. If the age of the teacher is also included, the average age of the class becomes 26.4 years. Find the age of the teacher.",
    "options": [
      "36 years",
      "38 years",
      "42 years",
      "32 years"
    ],
    "correct": 1,
    "answer": "38 years",
    "solution": "Total age of 29 students = 29 × 26 = 754 years.\nWith the teacher, 30 people average 26.4: total = 30 × 26.4 = 792 years.\nTeacher's age = 792 − 754 = 38 years.",
    "exam": "MTS - 21 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 32,
    "question": "4 years ago, the age of Garvit was three times that of Yuvansh, but one year ago the age of Garvit was two times that of Yuvansh. What is the difference between the ages of Garvit and Yuvansh?",
    "options": [
      "13 years",
      "11 years",
      "7 years",
      "6 years"
    ],
    "correct": 3,
    "answer": "6 years",
    "solution": "Let Yuvansh's age 4 years ago be y; Garvit's was then 3y.\nOne year ago (3 years later) their ages were y + 3 and 3y + 3.\n3y + 3 = 2(y + 3) ⇒ y = 3.\nAge difference = 3y − y = 2y = 6 years (it never changes).",
    "exam": "MTS - 21 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 33,
    "question": "The present average age of Rachel and Ross is 34 years. Find the average age of Ross and Rachel after 6 years.",
    "options": [
      "45 years",
      "38 years",
      "36 years",
      "40 years"
    ],
    "correct": 3,
    "answer": "40 years",
    "solution": "Sum of Rachel's and Ross's present ages = 2 × 34 = 68 years.\nAfter 6 years each is 6 years older: 68 + 12 = 80 years.\nAverage = 80/2 = 40 years.",
    "exam": "MTS - 21 July 2022 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 34,
    "question": "The present ages of Vishal and Shekhar are in the ratio of 14 : 17. Six years from now, their ages will be in the ratio of 17 : 20. What is Shekhar's present age?",
    "options": [
      "51 years",
      "34 years",
      "36 years",
      "17 years"
    ],
    "correct": 1,
    "answer": "34 years",
    "solution": "Let Vishal's and Shekhar's ages be 14x and 17x.\nAfter 6 years: (14x + 6)/(17x + 6) = 17/20.\n20(14x + 6) = 17(17x + 6) ⇒ 280x + 120 = 289x + 102 ⇒ 9x = 18 ⇒ x = 2.\nShekhar's present age = 17x = 34 years.",
    "exam": "MTS - 25 July 2022 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 35,
    "question": "The ratio of the mother's present age to that of the daughter is 7 : 1. After 5 years the ratio will become 4 : 1. What is the difference (in years) in their present age?",
    "options": [
      "29",
      "30",
      "28",
      "31"
    ],
    "correct": 1,
    "answer": "30",
    "solution": "Let the mother's and daughter's present ages be 7x and x.\nAfter 5 years: (7x + 5)/(x + 5) = 4/1.\n7x + 5 = 4x + 20 ⇒ 3x = 15 ⇒ x = 5.\nDifference = 7x − x = 6x = 30 years.",
    "exam": "CGL - 16 Aug 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 36,
    "question": "The ratio of the present ages of A and B is 7 : 8. After 6 years from now, the ratio of their ages will be 8 : 9. If C's present age is 10 years more than the present age of A, then the present age (in years) of C is:",
    "options": [
      "45",
      "52",
      "59",
      "56"
    ],
    "correct": 1,
    "answer": "52",
    "solution": "Let the present ages of A and B be 7x and 8x.\nAfter 6 years: (7x + 6)/(8x + 6) = 8/9.\n9(7x + 6) = 8(8x + 6) ⇒ 63x + 54 = 64x + 48 ⇒ x = 6.\nA = 7 × 6 = 42 years.\nC is 10 years older than A: C = 42 + 10 = 52 years.",
    "exam": "CGL - 17 Aug 2021 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 37,
    "question": "The present ages of A and B are in the ratio 9 : 10. The ratio of their ages 8 years from now will be 11 : 12. What will be the sum of their ages (in years) 3 years from now?",
    "options": [
      "78",
      "84",
      "82",
      "76"
    ],
    "correct": 2,
    "answer": "82",
    "solution": "Let the present ages of A and B be 9x and 10x.\nAfter 8 years: (9x + 8)/(10x + 8) = 11/12.\n12(9x + 8) = 11(10x + 8) ⇒ 108x + 96 = 110x + 88 ⇒ 2x = 8 ⇒ x = 4.\nA = 36, B = 40 now; after 3 years A = 39, B = 43.\nSum = 39 + 43 = 82 years.",
    "exam": "CHSL - 15 April 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 38,
    "question": "The ratio of the ages of A and B, four years ago, was 4 : 5. Eight years hence, the ratio of the ages of A and B will be 11 : 13. What is the ratio of their present ages?",
    "options": [
      "7 : 8",
      "8 : 7",
      "11 : 9",
      "9 : 11"
    ],
    "correct": 3,
    "answer": "9 : 11",
    "solution": "Let the present ages of A and B be x and y.\nFour years ago: (x − 4)/(y − 4) = 4/5 ⇒ 5x − 4y = 4.\nAfter 8 years: (x + 8)/(y + 8) = 11/13 ⇒ 13x − 11y = −16.\nSolving: x = 36, y = 44.\nRatio = 36 : 44 = 9 : 11.",
    "exam": "CHSL - 16 April 2021 - Shift 3",
    "difficulty": "Hard"
  },
  {
    "id": 39,
    "question": "One year ago, the ratio of the ages of A and B was 4 : 3. The ratio of their ages, after 7 years from now, will be 9 : 7. What is the present age (in years) of B?",
    "options": [
      "49",
      "52",
      "51",
      "48"
    ],
    "correct": 0,
    "answer": "49",
    "solution": "One year ago A : B = 4x : 3x, so now A = 4x + 1 and B = 3x + 1.\nAfter 7 years: (4x + 8)/(3x + 8) = 9/7.\n7(4x + 8) = 9(3x + 8) ⇒ 28x + 56 = 27x + 72 ⇒ x = 16.\nB's present age = 3 × 16 + 1 = 49 years.",
    "exam": "GD Con - 18 Nov 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 40,
    "question": "Seema is younger than Rima by 8 years. If 4 years back their age were in the ratio 1 : 2, then find the age of seema after 6 years from now.",
    "options": [
      "24",
      "18",
      "20",
      "12"
    ],
    "correct": 1,
    "answer": "18",
    "solution": "Let Reema's and Seema's present ages be R and S, with R − S = 8.\nFour years ago: (S − 4)/(R − 4) = 1/2 ⇒ 2S − 8 = R − 4 ⇒ 2S − R = 4.\nAdd the two equations: S = 12.\nSeema's age after 6 years = 12 + 6 = 18 years.",
    "exam": "GD Con - 17 Nov 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 41,
    "question": "The ratio between the present ages of A and B is 4 : 5. After 10 years, the ratio between their ages will be 5 : 6. The difference between their present ages is:",
    "options": [
      "7 years",
      "5 years",
      "8 years",
      "10 years"
    ],
    "correct": 3,
    "answer": "10 years",
    "solution": "Let the present ages of A and B be 4x and 5x.\nAfter 10 years: (4x + 10)/(5x + 10) = 5/6.\n6(4x + 10) = 5(5x + 10) ⇒ 24x + 60 = 25x + 50 ⇒ x = 10.\nDifference = 5x − 4x = x = 10 years.",
    "exam": "GD Con - 7 Dec 2021 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 42,
    "question": "The average age of 27 students in a class is 22. If the age of the teacher is also added to their ages, then the average increases by one. Find the age of the teacher.",
    "options": [
      "42",
      "48",
      "50",
      "52"
    ],
    "correct": 2,
    "answer": "50",
    "solution": "Total age of 27 students = 27 × 22 = 594 years.\nWith the teacher the average rises by 1 to 23 for 28 people.\nNew total = 28 × 23 = 644 years.\nTeacher's age = 644 − 594 = 50 years.",
    "exam": "NTPC - 29 March 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 43,
    "question": "The difference between the ages of the mother and son was 21 when the mother's age was 43. If the father is older by 3 years than the mother, what will be the difference between the ages of the son and father when the age of the father is 50 years?",
    "options": [
      "21",
      "22",
      "23",
      "24"
    ],
    "correct": 3,
    "answer": "24",
    "solution": "Mother is 21 years older than the son.\nFather is 3 years older than the mother.\nSo the father is 21 + 3 = 24 years older than the son.\nAge differences never change, so the difference is 24 years.",
    "exam": "NTPC - 31 March 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 44,
    "question": "The product of the ages of Swati and Aparna is 120. If thrice the age of Aparna is less than Swati's age by 2 years, find the age of Swati.",
    "options": [
      "18 years",
      "20 years",
      "24 years",
      "16 years"
    ],
    "correct": 1,
    "answer": "20 years",
    "solution": "Let Swati's age be a and Aparna's age be b, with a × b = 120.\nThree times Aparna's age is 2 less than Swati's: 3b = a − 2 ⇒ a = 3b + 2.\nSubstitute: b(3b + 2) = 120 ⇒ 3b² + 2b − 120 = 0 ⇒ (b − 6)(3b + 20) = 0.\nAge is positive, so b = 6.\nSwati's age = 120/6 = 20 years.",
    "exam": "NTPC - 18 April 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 45,
    "question": "4 years ago, the ratio of Vikas to Rahul's age was 3 : 5. After 6 years, this ratio would become 4 : 5. Find the present age of Rahul.",
    "options": [
      "10 years",
      "15 years",
      "14 years",
      "17 years"
    ],
    "correct": 2,
    "answer": "14 years",
    "solution": "Let Vikas's and Rahul's ages 4 years ago be 3x and 5x; now they are 3x + 4 and 5x + 4.\nSix years from now: (3x + 10)/(5x + 10) = 4/5.\n5(3x + 10) = 4(5x + 10) ⇒ 15x + 50 = 20x + 40 ⇒ 5x = 10 ⇒ x = 2.\nRahul's present age = 5 × 2 + 4 = 14 years.",
    "exam": "NTPC - 12 April 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 46,
    "question": "The difference between the ages of the two sisters is 4 years when the age of the father is 54 years. Father is 2 years older than mother. Younger sister's age is half of mother's age. Find the age of the elder sister.",
    "options": [
      "26 years",
      "27 years",
      "29 years",
      "30 years"
    ],
    "correct": 3,
    "answer": "30 years",
    "solution": "Father's age = 54 years; mother is 2 years younger: 54 − 2 = 52 years.\nYounger sister's age = half the mother's age = 52/2 = 26 years.\nThe sisters differ by 4 years.\nOlder sister's age = 26 + 4 = 30 years.",
    "exam": "NTPC - 9 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 47,
    "question": "The average age of four boys, five years ago was 9 years. On including a new boy, the present average age of all five is 15 years. Find the present age of the new boy.",
    "options": [
      "14 years",
      "6 years",
      "15 years",
      "19 years"
    ],
    "correct": 3,
    "answer": "19 years",
    "solution": "Total age of the 4 boys 5 years ago = 4 × 9 = 36 years.\nTheir present total = 36 + 4 × 5 = 56 years.\nWith the new boy, 5 boys average 15: total = 5 × 15 = 75 years.\nNew boy's age = 75 − 56 = 19 years.",
    "exam": "CGL - 4 March 2020 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 48,
    "question": "Ram's father is twice as old as Ram is. Eight years ago the age of Ram's father was 2.5 times his age. What is Ram's current age?",
    "options": [
      "25 years",
      "24 years",
      "23 years",
      "22 years"
    ],
    "correct": 1,
    "answer": "24 years",
    "solution": "Let the father's age be x and Ram's age y; the father is twice Ram's age: x = 2y.\nEight years ago: x − 8 = 2.5(y − 8).\nSubstitute: 2y − 8 = 2.5y − 20 ⇒ 0.5y = 12.\ny = 24, so Ram is 24 years old.",
    "exam": "ALP - 14 Aug 2018 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 49,
    "question": "The sum of the present ages of a father and his son is 60 years. Six years ago, the father's age was five times the age of the son. What will be the son's age after six years?",
    "options": [
      "19",
      "20",
      "15",
      "21"
    ],
    "correct": 1,
    "answer": "20",
    "solution": "Let the father's and son's present ages be F and S, with F + S = 60.\nSix years ago: F − 6 = 5(S − 6) ⇒ F − 5S = −24.\nSubtract from F + S = 60: 6S = 84 ⇒ S = 14.\nSon's age after 6 years = 14 + 6 = 20 years.",
    "exam": "ALP - 20 Aug 2018 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 50,
    "question": "Monika's father was 38 years old when she was born, while her mother was 36 years old when her brother, who was four years younger than her, was born. What is the difference between the ages of her parents?",
    "options": [
      "6 years",
      "4 years",
      "2 years",
      "3 years"
    ],
    "correct": 0,
    "answer": "6 years",
    "solution": "Monika's brother is 4 years younger than her, so he was born 4 years after Monika.\nThe mother was 36 when the brother was born, so she was 36 − 4 = 32 when Monika was born.\nThe father was 38 when Monika was born.\nDifference between the parents' ages = 38 − 32 = 6 years.",
    "exam": "ALP - 20 Aug 2018 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 51,
    "question": "The ages of two friends, Ram and Ravi, differ by 7 years. Ram’s mother Mayadevi is three times as old as Ram, and Ravi is four times as old as his brother Soham. The ages of Mayadevi and Soham differ by 65 years. Find the age of Mayadevi (in years).",
    "options": [
      "45",
      "69",
      "36",
      "85"
    ],
    "correct": 1,
    "answer": "69",
    "solution": "Let Soham = s, so Ravi = 4s and Ram = 4s + 7\nMayadevi = 3(4s + 7) = 12s + 21\n12s + 21 − s = 65, so s = 4\nMayadevi = 69",
    "exam": "CGL - 10 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 52,
    "question": "The present ages (in years) of A and B are in the ratio of 3 : 4. Five years back, the ratio of their ages was 2 : 3. What is the present age (in years) of A?",
    "options": [
      "28",
      "21",
      "15",
      "20"
    ],
    "correct": 2,
    "answer": "15",
    "solution": "Let ages be 3x and 4x\n(3x − 5)/(4x − 5) = 2/3 gives 9x − 15 = 8x − 10\nx = 5, so A = 15 years",
    "exam": "CGL - 18 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 53,
    "question": "In a family, the combined age of husband, wife and a son is 90 years. The husband is the oldest. The difference in the ages of the husband and wife is 1/3rd the age of their son. After 10 years, the age of the son would be half the age of his father. What is the present age of his mother (in years)?",
    "options": [
      "40",
      "45",
      "35",
      "30"
    ],
    "correct": 2,
    "answer": "35",
    "solution": "Let son = S; then husband H = 2(S + 10) − 10 = 2S + 10\nWife W = H − S/3\nH + W + S = 90 gives 14S/3 = 70, so S = 15\nH = 40, W = 40 − 5 = 35",
    "exam": "CGL - 19 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 54,
    "question": "Three years ago, the age of a person was six times the age of his younger brother. Eight years later, the age of the person will be three years less than twice the age of his younger brother. Find the present ages of the person and his younger brother.",
    "options": [
      "4 years and 12 years",
      "12 years and 4 years",
      "5 years and 15 years",
      "15 years and 5 years"
    ],
    "correct": 3,
    "answer": "15 years and 5 years",
    "solution": "P − 3 = 6(B − 3) and P + 8 = 2(B + 8) − 3\nSecond gives P = 2B + 5\n2B + 2 = 6B − 18, so B = 5, P = 15",
    "exam": "CGL - 19 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 55,
    "question": "The sum of the ages of 6 children born at the interval of two years each is 90 years. What is the age (in years) of the eldest child?",
    "options": [
      "10",
      "16",
      "14",
      "20"
    ],
    "correct": 3,
    "answer": "20",
    "solution": "Ages: x, x+2, ..., x+10\n6x + 30 = 90, so x = 10\nEldest = 10 + 10 = 20",
    "exam": "CGL - 19 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 56,
    "question": "10 years ago, the age of Sunita was thrice the age of her daughter Tanya. 10 years hence, the age of Sunita will be twice the age of Tanya. What is the ratio of their present ages?",
    "options": [
      "2 : 7",
      "7 : 2",
      "7 : 3",
      "3 : 7"
    ],
    "correct": 2,
    "answer": "7 : 3",
    "solution": "Let present ages be S and T.\nS − 10 = 3(T − 10) → S = 3T − 20\nS + 10 = 2(T + 10) → 3T − 10 = 2T + 20 → T = 30\nS = 70, ratio = 70 : 30 = 7 : 3",
    "exam": "CGL - 23 Sep 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 57,
    "question": "Hema is 20 years old and her sister Neha is 30 years old. How many years ago were their ages in the ratio of 3 : 5?",
    "options": [
      "5",
      "3",
      "2",
      "7"
    ],
    "correct": 0,
    "answer": "5",
    "solution": "(20 − x)/(30 − x) = 3/5\n100 − 5x = 90 − 3x → 2x = 10\nx = 5 years",
    "exam": "CGL - 23 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 58,
    "question": "The ratio of the ages of A and B, 3 years ago, was 5 : 7. The ratio of their ages, 13 years from now, will be 9 : 11. If the present age of C is 11 years less than that of B, then the present age of C, in years, is:",
    "options": [
      "31",
      "20",
      "23",
      "36"
    ],
    "correct": 1,
    "answer": "20",
    "solution": "3 years ago: A = 5k, B = 7k\n(5k + 16)/(7k + 16) = 9/11 → 55k + 176 = 63k + 144 → k = 4\nB now = 28 + 3 = 31\nC = 31 − 11 = 20",
    "exam": "CGL - 23 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 59,
    "question": "Amit's father is aged five times more than Amit. After 6 years, he would be three and a half times of Amit's age. After further 9 years, how many times of Amit's age would he be?",
    "options": [
      "2 1/4 times",
      "2 3/7 times",
      "2 3/4 times",
      "3 2/7 times"
    ],
    "correct": 1,
    "answer": "2 3/7 times",
    "solution": "'Five times more' means father = A + 5A = 6A\n6A + 6 = 3.5(A + 6) → 2.5A = 15 → A = 6, father = 36\nAfter 15 years: Amit 21, father 51\n51/21 = 17/7 = 2 3/7 times",
    "exam": "CGL - 24 Sep 2024 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 60,
    "question": "Ghanshyam is thrice as old as Akash. 10 years ago, Ghanshyam was four times as old as Akash. What is the difference between their current ages (in years)?",
    "options": [
      "65",
      "60",
      "50",
      "55"
    ],
    "correct": 1,
    "answer": "60",
    "solution": "Let Akash = A, Ghanshyam = 3A\n3A − 10 = 4(A − 10) → A = 30\nGhanshyam = 90\nDifference = 90 − 30 = 60",
    "exam": "CGL - 24 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 61,
    "question": "One year ago, the age of B was twice that of A. After 9 years, if the ratio of the ages of B and A would be 4 : 3, then the sum of their present ages is _____ years.",
    "options": [
      "17",
      "15",
      "21",
      "30"
    ],
    "correct": 0,
    "answer": "17",
    "solution": "B − 1 = 2(A − 1) → B = 2A − 1\n3(B + 9) = 4(A + 9) → 3B = 4A + 9\n6A − 3 = 4A + 9 → A = 6, B = 11\nSum = 17",
    "exam": "CGL - 24 Sep 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 62,
    "question": "Nihira is 25 years old and Punith is 30 years old. How many years ago was the ratio of their ages 3 : 4?",
    "options": [
      "10 years",
      "15 years",
      "5 years",
      "20 years"
    ],
    "correct": 0,
    "answer": "10 years",
    "solution": "(25 − x)/(30 − x) = 3/4\n100 − 4x = 90 − 3x → x = 10",
    "exam": "CGL - 25 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 63,
    "question": "Seven years ago, Prachi was four times as old as her daughter was at that time. Four years from now, Prachi will be two-and-a-half times as old as her daughter would then be. Find the sum of the present ages (in years) of Prachi and her daughter.",
    "options": [
      "77",
      "49",
      "72",
      "69"
    ],
    "correct": 3,
    "answer": "69",
    "solution": "Let present ages be P and D\nP − 7 = 4(D − 7), so P = 4D − 21\nP + 4 = 2.5(D + 4): 4D − 17 = 2.5D + 10, so D = 18\nP = 51; sum = 69",
    "exam": "CGL - 9 Sep 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 64,
    "question": "At present, A is thrice as old as B. C is 5 years elder than B. The sum of the ages of A, B, C is 75 years. The ratio of the age of B five years ago to the age of A three years from now is:",
    "options": [
      "1 : 4",
      "2 : 3",
      "1 : 5",
      "4 : 7"
    ],
    "correct": 2,
    "answer": "1 : 5",
    "solution": "3B + B + (B + 5) = 75, so B = 14 and A = 42\nB five years ago = 9, A three years later = 45\nRatio = 9 : 45 = 1 : 5",
    "exam": "CGL - 9 Sep 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 65,
    "question": "Anil and Beena are friends, and the difference between their ages is 5 years. Anil's father Dinesh is three times as old as Anil, and Beena is twice as old as her sister Charu. The ages of Dinesh and Charu differ by 45 years. If Beena is older than Anil, then find the sum of the present ages of both Dinesh and Charu.",
    "options": [
      "100 years",
      "91 years",
      "69 years",
      "78 years"
    ],
    "correct": 2,
    "answer": "69 years",
    "solution": "Let Anil = A. Then Beena = A + 5, Dinesh = 3A, Charu = (A + 5)/2\n3A − (A + 5)/2 = 45 → 5A − 5 = 90 → A = 19\nDinesh = 57, Charu = 12\nSum = 69 years",
    "exam": "CGL Tier II - 18 Jan 2025 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 66,
    "question": "The ratio of the ages of two friends is 4 : 3 which will become 6 : 5 after 4 years. What will be the sum of their ages (in years) after 22 years from now?",
    "options": [
      "50",
      "52",
      "56",
      "58"
    ],
    "correct": 3,
    "answer": "58",
    "solution": "(4x + 4)/(3x + 4) = 6/5 → 20x + 20 = 18x + 24 → x = 2\nPresent ages: 8 and 6, sum 14\nAfter 22 years: 14 + 44 = 58",
    "exam": "CGL Tier II - 20 Jan 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 67,
    "question": "Four years ago, Ravi's age was four times Kavya's age. Seven years from now, Ravi's age will be three times Kavya's age. Find the sum of their present ages.",
    "options": [
      "117 years",
      "122 years",
      "118 years",
      "115 years"
    ],
    "correct": 2,
    "answer": "118 years",
    "solution": "R − 4 = 4(K − 4) → R = 4K − 12\nR + 7 = 3(K + 7) → 4K − 5 = 3K + 21 → K = 26\nR = 92, sum = 118 years",
    "exam": "CHSL - 10 Jul 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 68,
    "question": "P got married 15 years ago. Today his age is 1 3/5 times his age at the time of marriage. At present, his son's age is 1/5 of his age. 4 years ago, what was his son's age as a fraction of P's age at that time?",
    "options": [
      "1/9",
      "1/8",
      "5/9",
      "1/10"
    ],
    "correct": 0,
    "answer": "1/9",
    "solution": "Let age at marriage = x. x + 15 = 8x/5 → x = 25, so P is 40 now\nSon = 40 ÷ 5 = 8 years\n4 years ago: son 4, P 36 → 4/36 = 1/9",
    "exam": "CHSL - 10 Jul 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 69,
    "question": "The average age of Ruby and Soni is 40 years. The ratio of their ages is 11 : 5 respectively. What is Soni's age (in years)?",
    "options": [
      "15",
      "30",
      "55",
      "25"
    ],
    "correct": 3,
    "answer": "25",
    "solution": "Sum of ages = 2 × 40 = 80\nSoni = 80 × 5/16 = 25 years",
    "exam": "CHSL - 11 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 70,
    "question": "The sum of the present ages of a father and his son is 50 years. If after 5 years the father's age will be 5 times the son's age, what was the father's age 5 years ago?",
    "options": [
      "40",
      "36",
      "43",
      "47"
    ],
    "correct": 0,
    "answer": "40",
    "solution": "F + S = 50 and F + 5 = 5(S + 5) → F = 5S + 20\n6S + 20 = 50 → S = 5, F = 45\n5 years ago father was 40",
    "exam": "CHSL - 11 Jul 2024 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 71,
    "question": "My father is presently 25 years older than me. 5 years ago, the sum of our ages was 39 years. Find my present age.",
    "options": [
      "13 years",
      "20 years",
      "15 years",
      "12 years"
    ],
    "correct": 3,
    "answer": "12 years",
    "solution": "Let my age = x, father's age = x + 25\n5 years ago: (x − 5) + (x + 20) = 39\n2x + 15 = 39, so x = 12 years",
    "exam": "CHSL - 11 Jul 2024 - Shift 4",
    "difficulty": "Easy"
  },
  {
    "id": 72,
    "question": "The ratio of the ages of a father and his son is 7 : 4. The product of the numbers representing their ages is 1372. What will be the ratio of their ages after 8 years?",
    "options": [
      "19 : 14",
      "19 : 13",
      "19 : 12",
      "19 : 11"
    ],
    "correct": 2,
    "answer": "19 : 12",
    "solution": "Ages 7k and 4k: 28k² = 1372, so k² = 49 and k = 7\nAges = 49 and 28\nAfter 8 years: 57 : 36 = 19 : 12",
    "exam": "CHSL - 2 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 73,
    "question": "In the year 2000, Monu's age was 3 times his sister's age. In the year 2010, his age was 24 years more than his sister's age. Find Monu's age in 2010.",
    "options": [
      "52 years",
      "62 years",
      "38 years",
      "46 years"
    ],
    "correct": 3,
    "answer": "46 years",
    "solution": "The age gap stays 24 years\nIn 2000: 3S − S = 24 → S = 12, Monu = 36\nIn 2010: Monu = 46 years",
    "exam": "CHSL - 4 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 74,
    "question": "10 years ago, a man's age was 5 times his son's age. After 2 years, twice his age will be equal to 4 times his son's age. What is the present age of the son (in years)?",
    "options": [
      "20",
      "16",
      "14",
      "18"
    ],
    "correct": 2,
    "answer": "14",
    "solution": "Let son = S, man = M\nM − 10 = 5(S − 10) → M = 5S − 40\n2(M + 2) = 4(S + 2) → M = 2S + 2\n5S − 40 = 2S + 2 → S = 14",
    "exam": "CHSL - 4 Jul 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 75,
    "question": "Ten years from now, a father's age will be twice his son's age. Ten years ago, the father's age was six times the son's age. After how many years from now will the ratio of their ages be 3 : 2?",
    "options": [
      "30",
      "25",
      "35",
      "20"
    ],
    "correct": 2,
    "answer": "35",
    "solution": "F + 10 = 2(S + 10) gives F = 2S + 10\nF − 10 = 6(S − 10) gives 2S = 6S − 60, so S = 15, F = 40\n(40 + n)/(15 + n) = 3/2\n80 + 2n = 45 + 3n, so n = 35",
    "exam": "CHSL - 4 Jul 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 76,
    "question": "A father's present age is 3 times his daughter's age. After 10 years, his age will be twice his daughter's age. Find the present age of the daughter.",
    "options": [
      "10 years",
      "5 years",
      "15 years",
      "20 years"
    ],
    "correct": 0,
    "answer": "10 years",
    "solution": "Let daughter = d, father = 3d\n3d + 10 = 2(d + 10)\nd = 10 years",
    "exam": "CHSL - 8 Jul 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 77,
    "question": "Ram is 20 years older than Rahul. 'n' years ago, Ram's age was three times Rahul's age. '2n' years from now, the ratio of the ages of Ram and Rahul will be 15 : 11. Find the value of 'n'.",
    "options": [
      "20",
      "30",
      "10",
      "15"
    ],
    "correct": 3,
    "answer": "15",
    "solution": "Let Rahul = H, Ram = H + 20. H + 20 − n = 3(H − n) → H = n + 10\nAfter 2n years: (3n + 30) : (3n + 10) = 15 : 11\n33n + 330 = 45n + 150 → n = 15",
    "exam": "CHSL - 8 Jul 2024 - Shift 4",
    "difficulty": "Hard"
  },
  {
    "id": 78,
    "question": "If a man's age is four times the sum of the ages of his three children, and after 6 years his age will be twice the sum of the ages of his three children, then what is the man's present age?",
    "options": [
      "60 years",
      "45 years",
      "56 years",
      "30 years"
    ],
    "correct": 0,
    "answer": "60 years",
    "solution": "Let the children's total age = S, so the man = 4S\nAfter 6 years: 4S + 6 = 2(S + 18)\n2S = 30 → S = 15\nMan's age = 60 years",
    "exam": "CHSL Tier II - 18 Nov 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 79,
    "question": "If the ratio of the ages of A and B is 3:4 and the sum of their ages is 28, then find the age of B.",
    "options": [
      "16 years",
      "18 years",
      "17 years",
      "14 years"
    ],
    "correct": 0,
    "answer": "16 years",
    "solution": "Total parts = 3 + 4 = 7\nB = 4/7 × 28 = 16 years",
    "exam": "GD Con - 26 Feb 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 80,
    "question": "The average age of Sita and Gita is 40 years. If Ritu replaces Sita, the average age becomes 38, and if Ritu replaces Gita, the average age becomes 42. What are the ages of Sita, Gita and Ritu respectively?",
    "options": [
      "44 years, 36 years and 40 years",
      "36 years, 42 years and 38 years",
      "42 years, 36 years and 38 years",
      "39 years, 42 years and 45 years"
    ],
    "correct": 0,
    "answer": "44 years, 36 years and 40 years",
    "solution": "S + G = 80, R + G = 76, S + R = 84\nAdding: 2(S + G + R) = 240 → S + G + R = 120\nS = 120 − 76 = 44, G = 120 − 84 = 36, R = 120 − 80 = 40",
    "exam": "GD Con - 26 Feb 2024 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 81,
    "question": "The ratio of the present age of the two brothers is 11 : 13 and 6 years ago the ratio of their ages was 4 : 5. What will be the ratio of their ages after 5 years?",
    "options": [
      "22 : 29",
      "31 : 34",
      "27 : 31",
      "17 : 19"
    ],
    "correct": 2,
    "answer": "27 : 31",
    "solution": "(11x − 6)/(13x − 6) = 4/5\n55x − 30 = 52x − 24 → x = 2\nPresent ages 22 and 26; after 5 years 27 and 31\nRatio = 27 : 31",
    "exam": "GD Con - 27 Feb 2024 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 82,
    "question": "The average age of a man and his son is 48 years. The ratio of their ages is 5 : 3. What is the son's age?",
    "options": [
      "38 years",
      "35 years",
      "34 years",
      "36 years"
    ],
    "correct": 3,
    "answer": "36 years",
    "solution": "Sum of ages = 2 × 48 = 96.\nSon's age = 3/8 × 96 = 36 years.",
    "exam": "MTS - 12 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 83,
    "question": "The average age of a mother and her daughter is 42 years. The ratio of their ages is 9 : 5, respectively. Find the daughter's age (in years).",
    "options": [
      "20",
      "30",
      "35",
      "25"
    ],
    "correct": 1,
    "answer": "30",
    "solution": "Sum of ages = 2 × 42 = 84.\nDaughter's age = 5/14 × 84 = 30 years.",
    "exam": "MTS - 12 Nov 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 84,
    "question": "The ratio of the present ages of Ram and Shyam is 3 : 4, and 4 years ago the ratio was 2 : 3. What will be the ratio of the ages of Ram and Shyam 4 years from now?",
    "options": [
      "1 : 5",
      "2 : 5",
      "4 : 5",
      "3 : 5"
    ],
    "correct": 2,
    "answer": "4 : 5",
    "solution": "Ages = 3x and 4x\n(3x − 4)/(4x − 4) = 2/3 → 9x − 12 = 8x − 8 → x = 4\nPresent ages 12 and 16\nAfter 4 years: 16 : 20 = 4 : 5",
    "exam": "MTS - 1 Oct 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 85,
    "question": "The average age of a husband and wife, and their child 3 years ago, was 27 years, and that of the wife and the child 5 years ago was 20 years. The present age of the husband is:",
    "options": [
      "45 years",
      "35 years",
      "40 years",
      "50 years"
    ],
    "correct": 2,
    "answer": "40 years",
    "solution": "Present sum H + W + C = 3 × 27 + 9 = 90\nPresent sum W + C = 2 × 20 + 10 = 50\nH = 90 − 50 = 40 years",
    "exam": "MTS - 21 Oct 2024 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 86,
    "question": "The ratio of the present age of A and B is 3 : 1. Five years ago, the ratio of their ages was 5 : 1. The age of A (in years) after eight years will be:",
    "options": [
      "22",
      "38",
      "30",
      "40"
    ],
    "correct": 1,
    "answer": "38",
    "solution": "Let A = 3x, B = x.\n3x − 5 = 5(x − 5), so 2x = 20, x = 10\nA = 30 now, so after 8 years A = 38",
    "exam": "MTS - 30 Sep 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 87,
    "question": "The average of the present ages of P and Q is 56 years and their ages are in the ratio 5:3. What will be the age of Q seven years hence?",
    "options": [
      "52 years",
      "42 years",
      "54 years",
      "49 years"
    ],
    "correct": 3,
    "answer": "49 years",
    "solution": "P + Q = 112\nQ = 3/8 × 112 = 42 years\nAfter 7 years Q = 49 years",
    "exam": "MTS - 8 Oct 2024 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 88,
    "question": "The average age of a family consisting of parents and a child five years ago was 27 years. Three years ago, the average age of parents was 41. The child was born ______ years ago.",
    "options": [
      "2",
      "16",
      "4",
      "8"
    ],
    "correct": 3,
    "answer": "8",
    "solution": "Total five years ago = 81, so total now = 81 + 15 = 96\nParents three years ago = 82, so parents now = 88\nChild now = 96 − 88 = 8, so born 8 years ago",
    "exam": "MTS - 9 Oct 2024 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 89,
    "question": "A family consists of a father, mother and son. The ratio of their present ages is 8 : 5 : 2 and the present age of the father is 48 years. What will be the average age of family after 3 years?",
    "options": [
      "30 years",
      "31 years",
      "33 years",
      "35 years"
    ],
    "correct": 2,
    "answer": "33 years",
    "solution": "8 parts = 48 → 1 part = 6\nAges: 48, 30, 12 → present average = 90 ÷ 3 = 30\nAfter 3 years the average rises by 3 → 33 years",
    "exam": "CHSL - 10 Mar 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 90,
    "question": "The ratio of the father's age to his son's age is 5 : 3. The product of the numbers representing their ages is 960. The ratio of their ages after 6 years will be:",
    "options": [
      "23 : 15",
      "23 : 17",
      "21 : 15",
      "21 : 17"
    ],
    "correct": 0,
    "answer": "23 : 15",
    "solution": "Let ages be 5x and 3x; 15x² = 960, so x² = 64, x = 8\nAges are 40 and 24\nAfter 6 years: 46 : 30 = 23 : 15",
    "exam": "CHSL - 11 Aug 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 91,
    "question": "Three years from now, Jitin's age will be twice the average of his present age and his age 8 years ago. What was Jitin's age 5 years ago?",
    "options": [
      "6 years",
      "7 years",
      "11 years",
      "8 years"
    ],
    "correct": 0,
    "answer": "6 years",
    "solution": "Let present age = x\nx + 3 = 2 × [x + (x − 8)]/2 = 2x − 8\nx = 11\nAge 5 years ago = 11 − 5 = 6 years",
    "exam": "CHSL - 13 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 92,
    "question": "The average age of 5 children of a family is 15 years. Average age of children together with their father and mother is 25 years. If the father is older than the mother by 4 years, then find the age of mother (in years).",
    "options": [
      "44",
      "48",
      "46",
      "52"
    ],
    "correct": 1,
    "answer": "48",
    "solution": "Children total = 5 × 15 = 75\nFamily total = 7 × 25 = 175, so father + mother = 100\nFather − mother = 4, so mother = (100 − 4)/2 = 48 years",
    "exam": "CHSL - 15 Mar 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 93,
    "question": "If the average age of Ram, Raman and Rohan is 23 years and the average age of Raman and Rohan is 27 years, then find Ram's age 5 years ago.",
    "options": [
      "10 years",
      "20 years",
      "25 years",
      "15 years"
    ],
    "correct": 0,
    "answer": "10 years",
    "solution": "Sum of all three = 69, Raman + Rohan = 54\nRam = 69 − 54 = 15 years\n5 years ago = 10 years",
    "exam": "CHSL - 15 Mar 2023 - Shift 3",
    "difficulty": "Easy"
  },
  {
    "id": 94,
    "question": "The average age of Rustam and Preetam is 30 years. The average age of Preetam and Geetam is 20 years. The average age of Rustam and Geetam is 26 years. What will be the age of the youngest of the three after 5 years?",
    "options": [
      "21 years",
      "22 years",
      "26 years",
      "25 years"
    ],
    "correct": 0,
    "answer": "21 years",
    "solution": "R + P = 60, P + G = 40, R + G = 52\nAdding: R + P + G = 76\nG = 76 − 60 = 16 (youngest); P = 24, R = 36\nAfter 5 years: 16 + 5 = 21 years",
    "exam": "CHSL - 17 Mar 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 95,
    "question": "The ratio of the present age of two girls is 3 : 4. After two year the ratio will be 7 : 9. Which of the following statement(s) is/are correct?\nI. Ratio of their ages after 10 year is 6 : 7.\nII. Ratio of their ages after 12 years is 6 : 7.",
    "options": [
      "Only II",
      "Neither I nor II",
      "Both I and II",
      "Only I"
    ],
    "correct": 0,
    "answer": "Only II",
    "solution": "(3x + 2)/(4x + 2) = 7/9 → 27x + 18 = 28x + 14 → x = 4\nAges are 12 and 16\nAfter 10 years: 22 : 26 = 11 : 13, so I is false\nAfter 12 years: 24 : 28 = 6 : 7, so II is true",
    "exam": "CHSL - 17 Mar 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 96,
    "question": "The sum of the present ages of a father and his son is 94 years. 8 years ago their respective ages were in the ratio of 2 : 1. After 10 years what will be the ratio of ages of father and son?",
    "options": [
      "35 : 22",
      "14 : 13",
      "25 : 18",
      "16 : 15"
    ],
    "correct": 0,
    "answer": "35 : 22",
    "solution": "F − 8 = 2(S − 8) → F = 2S − 8\n3S − 8 = 94 → S = 34, F = 60\nAfter 10 years: 70 : 44 = 35 : 22",
    "exam": "CHSL - 17 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 97,
    "question": "The average age of Abhay, his wife and their child 6 years ago was 42 years and that of his wife and their child 8 years ago was 30 years. Find the present age of Abhay.",
    "options": [
      "68 years",
      "63 years",
      "64 years",
      "66 years"
    ],
    "correct": 0,
    "answer": "68 years",
    "solution": "Total of three 6 years ago = 3 × 42 = 126, so now = 126 + 18 = 144\nWife + child 8 years ago = 2 × 30 = 60, so now = 60 + 16 = 76\nAbhay = 144 − 76 = 68 years",
    "exam": "CHSL - 20 Mar 2023 - Shift 4",
    "difficulty": "Medium"
  },
  {
    "id": 98,
    "question": "The present age of a father is twice that of his son. 8.5 years hence the ratio would be 7 : 4. Find the son's present age.",
    "options": [
      "25.5 years",
      "16.5 years",
      "20.5 years",
      "24.6 years"
    ],
    "correct": 0,
    "answer": "25.5 years",
    "solution": "Son = S, father = 2S\n4(2S + 8.5) = 7(S + 8.5)\n8S + 34 = 7S + 59.5\nS = 25.5 years",
    "exam": "CHSL - 7 Aug 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 99,
    "question": "2 years ago, the ratio of X and Y's age was 7 : 5 and after 2 years their age will be in the ratio 9 : 7. What is the present age of Y?",
    "options": [
      "18 years",
      "12 years",
      "16 years",
      "14 years"
    ],
    "correct": 1,
    "answer": "12 years",
    "solution": "Two years ago: X = 7k, Y = 5k.\nAfter 2 years: (7k + 4)/(5k + 4) = 9/7.\n49k + 28 = 45k + 36, so k = 2.\nY now = 5 × 2 + 2 = 12 years.",
    "exam": "MTS - 13 Jun 2023 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 100,
    "question": "The ratio of present ages of Neelam and Rajni is 6 : 5. After six years, their ages will be in the ratio of 13 : 11. What is the present age of Rajni?",
    "options": [
      "45 years",
      "75 years",
      "30 years",
      "60 years"
    ],
    "correct": 3,
    "answer": "60 years",
    "solution": "(6k + 6)/(5k + 6) = 13/11.\n66k + 66 = 65k + 78, so k = 12.\nRajni = 5 × 12 = 60 years.",
    "exam": "MTS - 13 Jun 2023 - Shift 3",
    "difficulty": "Medium"
  },
  {
    "id": 101,
    "question": "The ratio of Mohit's and Sunil's present age is 4 : 5. Mohit is 7 years younger than Sunil. What will be the ratio of Mohit's age to Sunil's age after 7 years?",
    "options": [
      "7 : 8",
      "5 : 6",
      "6 : 7",
      "8 : 9"
    ],
    "correct": 1,
    "answer": "5 : 6",
    "solution": "Ages 4k and 5k, difference k = 7\nPresent ages 28 and 35\nAfter 7 years: 35 : 42 = 5 : 6",
    "exam": "MTS - 19 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 102,
    "question": "The average age of a family of three members (mother, father and son) is 44 years. After the son's marriage, the average age of the family becomes 39 years. What is the age of the daughter-in-law?",
    "options": [
      "24 years",
      "25 years",
      "23 years",
      "22 years"
    ],
    "correct": 0,
    "answer": "24 years",
    "solution": "Total of 3 = 3 × 44 = 132\nTotal of 4 = 4 × 39 = 156\nDaughter-in-law = 156 − 132 = 24 years",
    "exam": "MTS - 5 Sep 2023 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 103,
    "question": "The ratio of ages of two students is 5 : 4. The difference between their ages is 8 years. What is the age of the younger student?",
    "options": [
      "24 years",
      "32 years",
      "40 years",
      "48 years"
    ],
    "correct": 1,
    "answer": "32 years",
    "solution": "Difference of 1 part = 8 years\nYounger = 4 × 8 = 32 years",
    "exam": "MTS - 9 May 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 104,
    "question": "If 2 times the mother's age is 28 years more than 7 times her daughter's age, and 5 times the daughter's age is 5 year less than the mother's age, then what is the difference (in years) between the ages of the mother and the daughter?",
    "options": [
      "25",
      "34",
      "29",
      "33"
    ],
    "correct": 2,
    "answer": "29",
    "solution": "2M = 7D + 28 and M = 5D + 5\n10D + 10 = 7D + 28 → D = 6, M = 35\nDifference = 29 years",
    "exam": "CGL - 10 Oct 2026 - Day paper (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 105,
    "question": "The average age of a group consisting of 10 students and their teacher is 15 years. When the teacher's age is excluded, the average age of the students decreases by 1 year. Determine the age of the teacher.",
    "options": [
      "35 years",
      "25 years",
      "55 years",
      "65 years"
    ],
    "correct": 1,
    "answer": "25 years",
    "solution": "Total of 11 people = 11 × 15 = 165\nTotal of 10 students = 10 × 14 = 140\nTeacher = 165 − 140 = 25 years",
    "exam": "CGL - 5 Oct 2026 - Shift 1 (Unverified)",
    "difficulty": "Easy"
  },
  {
    "id": 106,
    "question": "The ratio between the ages of a daughter and her father is 1:4. After 8 years, the ratio of their ages becomes 2:5. What are the ages of the daughter and father?",
    "options": [
      "8, 32",
      "10, 40",
      "12, 48",
      "14, 56"
    ],
    "correct": 0,
    "answer": "8, 32",
    "solution": "Let ages be x and 4x.\n(x + 8)/(4x + 8) = 2/5\n5x + 40 = 8x + 16, so x = 8\nAges are 8 and 32 years.",
    "exam": "CHSL - 21 Nov 2025 - Shift 1 (Memory-based)",
    "difficulty": "Easy"
  },
  {
    "id": 107,
    "question": "The ages of A and B are in the ratio 4 : 9. If the difference of their ages is 10 years, compare their ages after 4 years from now.",
    "options": [
      "12 : 19",
      "25 : 29",
      "6 : 11",
      "13 : 23"
    ],
    "correct": 2,
    "answer": "6 : 11",
    "solution": "Difference = 5 parts = 10, so 1 part = 2.\nAges now = 8 and 18.\nAfter 4 years: 12 : 22 = 6 : 11.",
    "exam": "GD Con - 11 Feb 2025 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 108,
    "question": "The present age ratio of the mother to the daughter is 7 : 2. After 12 years, their ages will be in the ratio of 9 : 4. What is the current age of the mother?",
    "options": [
      "48 years",
      "52 years",
      "42 years",
      "38 years"
    ],
    "correct": 2,
    "answer": "42 years",
    "solution": "Ages 7x and 2x: (7x + 12)/(2x + 12) = 9/4\n28x + 48 = 18x + 108, so x = 6\nMother = 42 years",
    "exam": "GD Con - 12 Feb 2025 - Shift 1",
    "difficulty": "Easy"
  }
];

export const easyMcqQuestions = [];
export const mcqQuestions = [];
