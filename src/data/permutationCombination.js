export const theory = [
  {
    title: "Fundamental Counting Principle",
    content: `The foundation of permutations and combinations rests on two counting rules.

**Multiplication Principle (AND rule):**
If a task can be broken into independent sub-tasks where the first can be done in m ways AND the second in n ways, then the total number of ways = m × n.

**Example:** If there are 3 shirts and 4 trousers, total outfits = 3 × 4 = 12.

**Generalisation:** If there are k successive independent stages with n₁, n₂, …, nₖ choices, total ways = n₁ × n₂ × … × nₖ.

**Addition Principle (OR rule):**
If a task can be done in m ways OR in n ways (mutually exclusive), then total ways = m + n.

**Example:** If there are 5 boys and 3 girls and we need to select one person, ways = 5 + 3 = 8.

**Exam insight:** Identify whether sub-tasks are independent (multiply) or alternative choices (add). This distinction is the single most tested concept in counting problems.

**Factorial notation:** n! = n × (n−1) × (n−2) × … × 2 × 1. By definition, 0! = 1 and 1! = 1.
Common values: 2! = 2, 3! = 6, 4! = 24, 5! = 120, 6! = 720, 7! = 5040, 8! = 40320, 10! = 3628800.`
  },
  {
    title: "Permutations",
    content: `A permutation is an arrangement of objects where ORDER MATTERS.

**nPr = n! / (n−r)!**
This gives the number of ways to arrange r objects chosen from n distinct objects.

**Example:** 5P3 = 5! / 2! = 120 / 2 = 60.

**Special cases:**
• nPn = n! (arrange all n objects)
• nP1 = n (select one object)
• nP0 = 1

**Permutation with repetition:**
When we have n objects where p are of one kind, q of another kind, r of another kind, etc.:
Number of arrangements = n! / (p! × q! × r! × …)

**Example:** Arrangements of MISSISSIPPI = 11! / (4! × 4! × 2!) = 34650. (4 S's, 4 I's, 2 P's, 1 M)

**Circular Permutation:**
Arranging n distinct objects in a circle = (n−1)!
If clockwise and anticlockwise are considered same (e.g., necklace/garland) = (n−1)! / 2

**Example:** 6 people around a table = 5! = 120. As a necklace with 6 beads = 5!/2 = 60.

**Exam tip:** Always check whether the arrangement is linear or circular, and whether repetition of objects is allowed.`
  },
  {
    title: "Combinations",
    content: `A combination is a selection of objects where ORDER DOES NOT MATTER.

**nCr = n! / [r! × (n−r)!]**

**Example:** 5C3 = 5! / (3! × 2!) = 10.

**Key Properties:**
• nC0 = nCn = 1
• nC1 = n
• nCr = nC(n−r) — symmetry property (very useful for simplification)
• nCr + nC(r−1) = (n+1)Cr — Pascal's identity
• nC0 + nC1 + nC2 + … + nCn = 2ⁿ (total subsets of a set with n elements)
• nC1 + nC2 + … + nCn = 2ⁿ − 1 (non-empty subsets)

**When to use P vs C:**
• If the question asks for "arrangements", "ways to arrange", "seat", "rank", "order" — use Permutation.
• If the question asks for "selection", "choose", "committee", "team", "group" — use Combination.

**Exam insight:** Many problems require a two-step approach: first SELECT (combination), then ARRANGE (permutation). For example, forming a 4-letter word from 7 letters = 7C4 × 4!.`

  },
  {
    title: "Special Cases: Identical Objects, Grouping, and Distribution",
    content: `**Distribution of identical objects into distinct groups:**
Number of ways to distribute n identical objects into r distinct groups = C(n+r−1, r−1).
This is the "stars and bars" theorem.

**Example:** Distribute 10 identical chocolates among 3 children = C(12, 2) = 66.
If each child must get at least one: distribute (10−3) = 7 among 3 = C(9, 2) = 36.

**Distribution of distinct objects into groups:**
Divide 2n objects into 2 equal groups:
• If groups are distinguishable (labelled): C(2n, n)
• If groups are indistinguishable (unlabelled): C(2n, n) / 2!

Divide mn objects into m groups of n each:
• Labelled groups: (mn)! / (n!)ᵐ
• Unlabelled groups: (mn)! / [(n!)ᵐ × m!]

**Selection from different groups:**
If there are groups of a, b, c, … objects and at least one must be selected from each:
Total = (2ᵃ − 1)(2ᵇ − 1)(2ᶜ − 1)…

**Exam tip:** In distribution problems, always check: (1) Are objects identical or distinct? (2) Are groups labelled or unlabelled? (3) Is zero allocation allowed? These three decisions determine which formula to use.`
  },
  {
    title: "Applications: Word Formation, Committee Selection, and Restrictions",
    content: `**Word Formation:**
• Words from n distinct letters taken r at a time = nPr
• Words from letters with repetition allowed = nʳ (each position has n choices)
• Words from LETTER with repeated letters: treat as permutation of identical objects.

**Committee Selection:**
• Select r from n people = nCr
• Select r people including k specific people = C(n−k, r−k)
• Select r people excluding k specific people = C(n−k, r)
• At least one from a sub-group: Total − (selections with none from that sub-group)

**Arrangement with Restrictions:**
• n objects with k always together: Treat k as one unit → (n−k+1)! × k!
• n objects with k never together: Total − (k always together) = n! − (n−k+1)! × k!
• No two of k objects adjacent: First arrange remaining (n−k) objects → (n−k)! ways. Then place k objects in the (n−k+1) gaps → C(n−k+1, k) × k!

**Rank of a word in dictionary:**
Count all words that come before the given word alphabetically using factorial counting at each position.

**Geometry applications:**
• Number of straight lines from n points (no 3 collinear) = nC2
• Number of triangles from n points (no 3 collinear) = nC3
• Diagonals of an n-sided polygon = nC2 − n = n(n−3)/2
• Intersection points of n non-parallel, non-concurrent lines = nC2`
  },
  {
    title: "Derangements",
    content: `A derangement is a permutation where NO element appears in its original position.

**Derangement formula:**
Dₙ = n! × [1 − 1/1! + 1/2! − 1/3! + … + (−1)ⁿ/n!]

Equivalently: Dₙ = n! × Σᵢ₌₀ⁿ (−1)ⁱ / i!

**Small values (memorise these for exams):**
D₁ = 0, D₂ = 1, D₃ = 2, D₄ = 9, D₅ = 44, D₆ = 265

**Partial derangement (exactly k objects in correct position):**
Ways = C(n, k) × D(n−k)
Choose which k are in correct position = C(n, k), then derange the rest = D(n−k).

**Example:** 4 letters in 4 envelopes. Exactly one in correct envelope = C(4,1) × D₃ = 4 × 2 = 8.

**Exam application:** Letter-envelope problems, hat problems (n people put hats in a pile), matching problems.

**Useful recursive formula:**
Dₙ = (n−1) × [D(n−1) + D(n−2)] with D₁ = 0, D₂ = 1.

**Exam tip:** For SSC/Bank exams, memorising D₁ through D₆ is sufficient. CAT may require deriving higher values using the recursive formula.`
  }
];

export const formulas = [
  {
    title: "Factorial",
    formula: "n! = n × (n−1) × (n−2) × … × 2 × 1; 0! = 1",
    description: "Product of all positive integers up to n. Foundation of all counting formulas."
  },
  {
    title: "Permutation (nPr)",
    formula: "nPr = n! / (n−r)!",
    description: "Number of ways to arrange r objects from n distinct objects where order matters."
  },
  {
    title: "Combination (nCr)",
    formula: "nCr = n! / [r! × (n−r)!]",
    description: "Number of ways to select r objects from n distinct objects where order does not matter."
  },
  {
    title: "Circular Permutation",
    formula: "(n−1)! for distinct arrangements; (n−1)!/2 for necklace/garland",
    description: "Arrangements of n distinct objects in a circle. Divide by 2 when clockwise and anticlockwise are indistinguishable."
  },
  {
    title: "Permutation with Repetition",
    formula: "n! / (p! × q! × r! × …)",
    description: "Arrangements of n objects where p are alike of one kind, q of another, r of another, etc."
  },
  {
    title: "Permutation with Repetition Allowed",
    formula: "nʳ (n to the power r)",
    description: "Number of r-length arrangements from n objects when each object can be used multiple times."
  },
  {
    title: "Pascal's Identity",
    formula: "nCr + nC(r−1) = (n+1)Cr",
    description: "Fundamental recurrence relation for binomial coefficients. Basis of Pascal's triangle."
  },
  {
    title: "Sum of Binomial Coefficients",
    formula: "nC0 + nC1 + nC2 + … + nCn = 2ⁿ",
    description: "Total number of subsets of a set with n elements, including the empty set."
  },
  {
    title: "Symmetry Property",
    formula: "nCr = nC(n−r)",
    description: "Choosing r objects to include is equivalent to choosing (n−r) objects to exclude."
  },
  {
    title: "Stars and Bars (Identical Distribution)",
    formula: "C(n+r−1, r−1)",
    description: "Number of ways to distribute n identical objects into r distinct groups (zero allowed per group)."
  },
  {
    title: "Derangement Formula",
    formula: "Dₙ = n! × [1 − 1/1! + 1/2! − 1/3! + … + (−1)ⁿ/n!]",
    description: "Number of permutations where no element is in its original position. D₁=0, D₂=1, D₃=2, D₄=9, D₅=44."
  },
  {
    title: "Derangement Recursive Formula",
    formula: "Dₙ = (n−1) × [D(n−1) + D(n−2)]",
    description: "Recursive way to compute derangements. Base cases: D₁ = 0, D₂ = 1."
  },
  {
    title: "Diagonals of a Polygon",
    formula: "n(n−3)/2",
    description: "Number of diagonals in an n-sided convex polygon. Derived from nC2 − n."
  },
  {
    title: "Objects Always Together",
    formula: "(n−k+1)! × k!",
    description: "Treat k objects as a single bundle → (n−k+1) objects to arrange, then arrange k objects within the bundle."
  },
  {
    title: "Partial Derangement",
    formula: "C(n, k) × D(n−k)",
    description: "Number of permutations of n objects where exactly k objects are in their correct positions."
  }
];

export const sampleQuestions = [
  {
    id: 1,
    question: "In how many ways can the letters of the word 'LEADER' be arranged?",
    solution: `The word LEADER has 6 letters: L, E, A, D, E, R.
Here E is repeated 2 times. All other letters appear once.

Step 1: Total letters = 6
Step 2: Repeated letters: E appears 2 times.
Step 3: Apply the formula for permutation with identical objects:
Number of arrangements = 6! / 2!
= 720 / 2
= 360

Answer: 360 ways.`
  },
  {
    id: 2,
    question: "A committee of 5 is to be formed from 6 men and 4 women. In how many ways can this be done if the committee must include at least 2 women?",
    solution: `We need at least 2 women in a committee of 5 from 6 men and 4 women.

Possible compositions:
Case 1: 2 women and 3 men = C(4,2) × C(6,3) = 6 × 20 = 120
Case 2: 3 women and 2 men = C(4,3) × C(6,2) = 4 × 15 = 60
Case 3: 4 women and 1 man = C(4,4) × C(6,1) = 1 × 6 = 6

Step: Add all cases (addition principle since they are mutually exclusive):
Total = 120 + 60 + 6 = 186

Answer: 186 ways.`
  },
  {
    id: 3,
    question: "How many 4-digit numbers can be formed using the digits 1, 2, 3, 4, 5 (without repetition) that are divisible by 4?",
    solution: `A number is divisible by 4 if the last two digits form a number divisible by 4.

Step 1: List two-digit endings from {1,2,3,4,5} divisible by 4:
12, 24, 32, 52 → 4 possible endings.

Step 2: For each valid ending, the remaining 2 positions (thousands and hundreds) are filled from the remaining 3 digits.
Ways for remaining positions = 3 × 2 = 3P2 = 6.

Step 3: Total = 4 × 6 = 24.

Answer: 24 four-digit numbers.`
  },
  {
    id: 4,
    question: "In how many ways can 8 people be seated around a circular table if 2 specific people must sit next to each other?",
    solution: `Step 1: Since 2 specific people must sit together, treat them as a single unit.
Now we have 7 units to arrange in a circle.

Step 2: Circular arrangements of 7 units = (7−1)! = 6! = 720.

Step 3: The 2 people within their unit can swap positions = 2! = 2 ways.

Step 4: Total arrangements = 720 × 2 = 1440.

Answer: 1440 ways.`
  },
  {
    id: 5,
    question: "5 letters are placed in 5 addressed envelopes. In how many ways can all letters be placed in wrong envelopes?",
    solution: `This is a classic derangement problem. We need D₅.

Using the derangement formula:
Dₙ = n! × [1 − 1/1! + 1/2! − 1/3! + … + (−1)ⁿ/n!]

D₅ = 5! × [1 − 1 + 1/2 − 1/6 + 1/24 − 1/120]
    = 120 × [0 + 0.5 − 0.1667 + 0.0417 − 0.00833]
    = 120 × [11/30]

Exact calculation:
D₅ = 120 × [1 − 1 + 1/2 − 1/6 + 1/24 − 1/120]
    = 120 − 120 + 60 − 20 + 5 − 1
    = 44

Answer: 44 ways.`
  }
];

export const practiceQuestions = [
  {
    "id": 1,
    "question": "A student has 4 shirts, 3 trousers and 2 pairs of shoes. In how many different ways can he choose one shirt, one trouser and one pair of shoes?",
    "options": [
      "24",
      "9",
      "12",
      "48"
    ],
    "correct": 0,
    "answer": "24",
    "solution": "Choices for shirt = 4\nChoices for trouser = 3\nChoices for shoes = 2\nBy the fundamental counting principle, total = 4 × 3 × 2 = 24",
    "exam": "Practice set",
    "difficulty": "Easy"
  },
  {
    "id": 2,
    "question": "There are 5 roads from town A to town B and 3 roads from town B to town C. In how many ways can a person go from A to C via B and return to A via B without using any road twice?",
    "options": [
      "225",
      "120",
      "60",
      "15"
    ],
    "correct": 1,
    "answer": "120",
    "solution": "A to B: 5 ways, B to C: 3 ways\nReturn C to B on a new road: 3 - 1 = 2 ways\nReturn B to A on a new road: 5 - 1 = 4 ways\nTotal = 5 × 3 × 2 × 4 = 120",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 3,
    "question": "A vehicle code has 2 different English letters followed by 3 different digits (0-9). How many such codes are possible?",
    "options": [
      "676000",
      "1757600",
      "468000",
      "23400"
    ],
    "correct": 2,
    "answer": "468000",
    "solution": "Letters without repetition: 26 × 25 = 650\nDigits without repetition: 10 × 9 × 8 = 720\nTotal = 650 × 720 = 468000",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 4,
    "question": "A quiz has 6 questions. Each question can be answered True, answered False, or left blank. In how many ways can a candidate respond so that at least one question is answered?",
    "options": [
      "729",
      "64",
      "63",
      "728"
    ],
    "correct": 3,
    "answer": "728",
    "solution": "Each question has 3 possible responses\nTotal responses = 3^6 = 729\nOnly one response leaves every question blank\nRequired = 729 - 1 = 728",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 5,
    "question": "How many different signals can be made by hoisting 4 different coloured flags one above another, if a signal may use any number of flags (at least one)?",
    "options": [
      "64",
      "24",
      "15",
      "40"
    ],
    "correct": 0,
    "answer": "64",
    "solution": "Order of flags matters, so use 4Pr\nUsing 1, 2, 3, 4 flags: 4P1 + 4P2 + 4P3 + 4P4\n= 4 + 12 + 24 + 24\n= 64",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 6,
    "question": "In how many ways can 3 different letters be posted in 5 letter boxes?",
    "options": [
      "243",
      "125",
      "60",
      "10"
    ],
    "correct": 1,
    "answer": "125",
    "solution": "Each letter can go into any of the 5 boxes\nLetters are posted independently\nTotal = 5 × 5 × 5 = 5^3 = 125",
    "exam": "Practice set",
    "difficulty": "Easy"
  },
  {
    "id": 7,
    "question": "In how many different ways can the letters of the word MONDAY be arranged?",
    "options": [
      "120",
      "360",
      "720",
      "5040"
    ],
    "correct": 2,
    "answer": "720",
    "solution": "MONDAY has 6 letters, all different\nNumber of arrangements = 6!\n= 720",
    "exam": "Practice set",
    "difficulty": "Easy"
  },
  {
    "id": 8,
    "question": "In how many different ways can the letters of the word BANANA be arranged?",
    "options": [
      "720",
      "120",
      "360",
      "60"
    ],
    "correct": 3,
    "answer": "60",
    "solution": "BANANA has 6 letters: A three times, N twice, B once\nArrangements = 6! / (3! × 2!)\n= 720 / 12\n= 60",
    "exam": "Practice set",
    "difficulty": "Easy"
  },
  {
    "id": 9,
    "question": "In how many ways can the letters of the word ARTICLE be arranged so that all the vowels come together?",
    "options": [
      "720",
      "1440",
      "5040",
      "144"
    ],
    "correct": 0,
    "answer": "720",
    "solution": "Vowels A, I, E form one block\nUnits: block + R, T, C, L = 5 units, arranged in 5! = 120 ways\nVowels inside the block: 3! = 6 ways\nTotal = 120 × 6 = 720",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 10,
    "question": "In how many ways can the letters of the word MOTHER be arranged so that the vowels never come together?",
    "options": [
      "240",
      "480",
      "600",
      "360"
    ],
    "correct": 1,
    "answer": "480",
    "solution": "Total arrangements = 6! = 720\nVowels O, E together: 5! × 2! = 240\nVowels never together = 720 - 240\n= 480",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 11,
    "question": "How many distinct arrangements can be made from the letters of the word ENGINEERING?",
    "options": [
      "39916800",
      "554400",
      "277200",
      "1663200"
    ],
    "correct": 2,
    "answer": "277200",
    "solution": "ENGINEERING has 11 letters: E 3, N 3, G 2, I 2, R 1\nArrangements = 11! / (3! × 3! × 2! × 2!)\n= 39916800 / 144\n= 277200",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 12,
    "question": "In how many ways can the letters of the word DAUGHTER be arranged so that the vowels occupy only the odd positions?",
    "options": [
      "720",
      "4320",
      "1440",
      "2880"
    ],
    "correct": 3,
    "answer": "2880",
    "solution": "8 letters: vowels A, U, E (3); consonants D, G, H, T, R (5)\nOdd positions 1, 3, 5, 7 = 4 places\nPlace the 3 vowels in them: 4P3 = 24 ways\nConsonants fill the other 5 places: 5! = 120 ways\nTotal = 24 × 120 = 2880",
    "exam": "Practice set",
    "difficulty": "Hard"
  },
  {
    "id": 13,
    "question": "How many arrangements of the letters of the word PENCIL begin with P and end with L?",
    "options": [
      "24",
      "120",
      "48",
      "720"
    ],
    "correct": 0,
    "answer": "24",
    "solution": "Fix P in the first place and L in the last place\nRemaining letters E, N, C, I fill 4 middle places\nArrangements = 4! = 24",
    "exam": "Practice set",
    "difficulty": "Easy"
  },
  {
    "id": 14,
    "question": "How many arrangements of the letters of the word LEADER begin with E?",
    "options": [
      "60",
      "120",
      "360",
      "24"
    ],
    "correct": 1,
    "answer": "120",
    "solution": "Put one E in the first place\nRemaining letters L, A, D, E, R are all different\nArrangements = 5! = 120",
    "exam": "Practice set",
    "difficulty": "Easy"
  },
  {
    "id": 15,
    "question": "If all the arrangements of the letters of the word SNAKE are listed in dictionary order, what is the rank of the word SNAKE?",
    "options": [
      "115",
      "96",
      "116",
      "120"
    ],
    "correct": 2,
    "answer": "116",
    "solution": "Letters in order: A, E, K, N, S\nWords starting with A, E, K, N: 4 × 4! = 96\nS_ with A, E, K second: 3 × 3! = 18, total 114\nSNA_ with E fourth: 1 × 1! = 1, total 115\nNext word is SNAKE, so rank = 116",
    "exam": "Practice set",
    "difficulty": "Hard"
  },
  {
    "id": 16,
    "question": "In how many ways can 7 persons be seated around a circular table?",
    "options": [
      "5040",
      "2520",
      "360",
      "720"
    ],
    "correct": 3,
    "answer": "720",
    "solution": "For n persons in a circle, arrangements = (n - 1)!\nHere n = 7\nArrangements = 6! = 720",
    "exam": "Practice set",
    "difficulty": "Easy"
  },
  {
    "id": 17,
    "question": "In how many ways can 8 persons sit around a round table if two particular persons must always sit together?",
    "options": [
      "1440",
      "720",
      "10080",
      "2880"
    ],
    "correct": 0,
    "answer": "1440",
    "solution": "Treat the two persons as one unit: 7 units in a circle\nCircular arrangements = (7 - 1)! = 720\nThe two can swap places: 2! = 2\nTotal = 720 × 2 = 1440",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 18,
    "question": "In how many ways can 6 persons sit around a round table if two particular persons must never sit next to each other?",
    "options": [
      "48",
      "72",
      "96",
      "120"
    ],
    "correct": 1,
    "answer": "72",
    "solution": "Total circular arrangements = (6 - 1)! = 120\nThe two together: (5 - 1)! × 2! = 48\nNever together = 120 - 48\n= 72",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 19,
    "question": "In how many ways can 9 different beads be strung into a necklace?",
    "options": [
      "40320",
      "362880",
      "20160",
      "181440"
    ],
    "correct": 2,
    "answer": "20160",
    "solution": "Circular arrangements of 9 beads = 8! = 40320\nA necklace can be flipped, so clockwise and anticlockwise are the same\nNecklaces = 8! / 2\n= 20160",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 20,
    "question": "In how many ways can 5 men and 5 women sit around a circular table so that men and women sit alternately?",
    "options": [
      "14400",
      "28800",
      "5760",
      "2880"
    ],
    "correct": 3,
    "answer": "2880",
    "solution": "Seat the 5 men around the table first: (5 - 1)! = 24 ways\nThis leaves 5 gaps between the men\nSeat the 5 women in the gaps: 5! = 120 ways\nTotal = 24 × 120 = 2880",
    "exam": "Practice set",
    "difficulty": "Hard"
  },
  {
    "id": 21,
    "question": "In how many ways can 5 boys and 3 girls stand in a row so that no two girls stand together?",
    "options": [
      "14400",
      "2400",
      "4320",
      "720"
    ],
    "correct": 0,
    "answer": "14400",
    "solution": "Arrange the 5 boys first: 5! = 120 ways\nThe boys create 6 gaps (including both ends)\nPlace the 3 girls in different gaps: 6P3 = 120 ways\nTotal = 120 × 120 = 14400",
    "exam": "Practice set",
    "difficulty": "Hard"
  },
  {
    "id": 22,
    "question": "In how many ways can 6 persons stand in a row if two particular persons A and B must always stand together?",
    "options": [
      "120",
      "240",
      "480",
      "720"
    ],
    "correct": 1,
    "answer": "240",
    "solution": "Treat A and B as one unit: 5 units\nArrange 5 units: 5! = 120\nA and B can swap: 2! = 2\nTotal = 120 × 2 = 240",
    "exam": "Practice set",
    "difficulty": "Easy"
  },
  {
    "id": 23,
    "question": "In how many ways can 7 persons stand in a row if a particular person must stand at one of the two ends?",
    "options": [
      "720",
      "5040",
      "1440",
      "2880"
    ],
    "correct": 2,
    "answer": "1440",
    "solution": "The particular person chooses an end: 2 ways\nThe other 6 persons fill the remaining places: 6! = 720\nTotal = 2 × 720 = 1440",
    "exam": "Practice set",
    "difficulty": "Easy"
  },
  {
    "id": 24,
    "question": "In how many ways can 6 persons stand in a row if person A must always be somewhere to the left of person B (not necessarily next to B)?",
    "options": [
      "720",
      "240",
      "120",
      "360"
    ],
    "correct": 3,
    "answer": "360",
    "solution": "Total arrangements = 6! = 720\nBy symmetry, A is left of B in exactly half of them\nRequired = 720 / 2\n= 360",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 25,
    "question": "In how many ways can 4 persons be seated on 10 chairs placed in a row?",
    "options": [
      "5040",
      "210",
      "10000",
      "40"
    ],
    "correct": 0,
    "answer": "5040",
    "solution": "Persons are different and chairs are different, so order matters\nWays = 10P4\n= 10 × 9 × 8 × 7\n= 5040",
    "exam": "Practice set",
    "difficulty": "Easy"
  },
  {
    "id": 26,
    "question": "How many 3-digit numbers can be formed using the digits 1 to 7 if no digit is repeated?",
    "options": [
      "343",
      "210",
      "35",
      "504"
    ],
    "correct": 1,
    "answer": "210",
    "solution": "7 digits available, none is zero\nHundreds, tens, units without repetition: 7P3\n= 7 × 6 × 5\n= 210",
    "exam": "Practice set",
    "difficulty": "Easy"
  },
  {
    "id": 27,
    "question": "How many 4-digit numbers can be formed using the digits 0, 1, 2, 3, 4, 5, 6 if no digit is repeated?",
    "options": [
      "840",
      "2058",
      "720",
      "600"
    ],
    "correct": 2,
    "answer": "720",
    "solution": "Thousands place cannot be 0: 6 choices\nHundreds place: 6 remaining digits (0 now allowed)\nTens: 5 choices, Units: 4 choices\nTotal = 6 × 6 × 5 × 4 = 720",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 28,
    "question": "How many 3-digit numbers can be formed using the digits 0, 1, 2, 3, 4, 5 if repetition of digits is allowed?",
    "options": [
      "216",
      "120",
      "100",
      "180"
    ],
    "correct": 3,
    "answer": "180",
    "solution": "Hundreds place cannot be 0: 5 choices\nTens place: 6 choices\nUnits place: 6 choices\nTotal = 5 × 6 × 6 = 180",
    "exam": "Practice set",
    "difficulty": "Easy"
  },
  {
    "id": 29,
    "question": "How many 4-digit even numbers can be formed using the digits 1, 2, 3, 4, 5, 6 without repetition?",
    "options": [
      "180",
      "360",
      "120",
      "90"
    ],
    "correct": 0,
    "answer": "180",
    "solution": "Units digit must be even: 2, 4 or 6 (3 choices)\nRemaining 5 digits fill 3 places: 5P3 = 60\nTotal = 3 × 60\n= 180",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 30,
    "question": "How many 4-digit numbers divisible by 5 can be formed using the digits 0, 2, 3, 5, 7, 9 without repetition?",
    "options": [
      "120",
      "108",
      "60",
      "96"
    ],
    "correct": 1,
    "answer": "108",
    "solution": "Case 1, units digit 0: other 3 places from 5 digits = 5P3 = 60\nCase 2, units digit 5: thousands cannot be 0, so 4 choices\nThen hundreds 4 choices, tens 3 choices = 4 × 4 × 3 = 48\nTotal = 60 + 48 = 108",
    "exam": "Practice set",
    "difficulty": "Hard"
  },
  {
    "id": 31,
    "question": "How many 4-digit numbers greater than 5000 can be formed using the digits 2, 4, 5, 7, 9 without repetition?",
    "options": [
      "120",
      "48",
      "72",
      "96"
    ],
    "correct": 2,
    "answer": "72",
    "solution": "Thousands digit must be 5, 7 or 9: 3 choices\nRemaining 4 digits fill 3 places: 4P3 = 24\nTotal = 3 × 24\n= 72",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 32,
    "question": "How many numbers between 300 and 700 can be formed using the digits 1, 3, 5, 6, 8 without repetition?",
    "options": [
      "60",
      "48",
      "24",
      "36"
    ],
    "correct": 3,
    "answer": "36",
    "solution": "Such numbers are 3-digit with hundreds digit 3, 5 or 6: 3 choices\nTens digit from remaining 4 digits: 4 choices\nUnits digit: 3 choices\nTotal = 3 × 4 × 3 = 36",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 33,
    "question": "How many 3-digit odd numbers can be formed using the digits 1, 2, 3, 4, 5, 6, 7 without repetition?",
    "options": [
      "120",
      "210",
      "150",
      "90"
    ],
    "correct": 0,
    "answer": "120",
    "solution": "Units digit must be odd: 1, 3, 5 or 7 (4 choices)\nHundreds digit from remaining 6: 6 choices\nTens digit: 5 choices\nTotal = 4 × 6 × 5 = 120",
    "exam": "Practice set",
    "difficulty": "Easy"
  },
  {
    "id": 34,
    "question": "How many 3-digit numbers divisible by 4 can be formed using the digits 1, 2, 3, 4, 5 without repetition?",
    "options": [
      "15",
      "12",
      "16",
      "24"
    ],
    "correct": 1,
    "answer": "12",
    "solution": "A number is divisible by 4 if its last two digits form a number divisible by 4\nValid endings with distinct digits: 12, 24, 32, 52 (4 endings)\nHundreds digit from the remaining 3 digits: 3 choices\nTotal = 4 × 3 = 12",
    "exam": "Practice set",
    "difficulty": "Hard"
  },
  {
    "id": 35,
    "question": "What is the sum of all the 3-digit numbers that can be formed using the digits 1, 3 and 5, each used exactly once?",
    "options": [
      "999",
      "1332",
      "1998",
      "2997"
    ],
    "correct": 2,
    "answer": "1998",
    "solution": "Numbers formed = 3! = 6\nEach digit appears in each place 6 / 3 = 2 times\nSum of digits = 1 + 3 + 5 = 9\nSum = 9 × 2 × 111 = 1998",
    "exam": "Practice set",
    "difficulty": "Hard"
  },
  {
    "id": 36,
    "question": "How many 4-digit numbers greater than 4000 can be formed using the digits 0, 1, 3, 4, 6, 8 if repetition of digits is allowed?",
    "options": [
      "648",
      "540",
      "720",
      "647"
    ],
    "correct": 3,
    "answer": "647",
    "solution": "Thousands digit 4, 6 or 8: 3 choices\nOther three places: 6 choices each = 216\nNumbers from 4000 upward = 3 × 216 = 648\nExclude 4000 itself (not greater than 4000): 648 - 1 = 647",
    "exam": "Practice set",
    "difficulty": "Hard"
  },
  {
    "id": 37,
    "question": "In how many ways can 4 different Maths books and 3 different Physics books be arranged on a shelf so that books of the same subject stay together?",
    "options": [
      "288",
      "144",
      "5040",
      "576"
    ],
    "correct": 0,
    "answer": "288",
    "solution": "Treat each subject group as one unit: 2 units, 2! = 2 ways\nMaths books within their group: 4! = 24\nPhysics books within their group: 3! = 6\nTotal = 2 × 24 × 6 = 288",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 38,
    "question": "In how many ways can the letters of the word EQUATION be arranged so that all the consonants come together?",
    "options": [
      "720",
      "4320",
      "8640",
      "2160"
    ],
    "correct": 1,
    "answer": "4320",
    "solution": "Consonants Q, T, N form one block\nUnits: block + E, U, A, I, O = 6 units, 6! = 720 ways\nConsonants inside the block: 3! = 6 ways\nTotal = 720 × 6 = 4320",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 39,
    "question": "In how many ways can the letters of the word PLANET be arranged so that vowels stay in vowel positions and consonants stay in consonant positions?",
    "options": [
      "720",
      "24",
      "48",
      "96"
    ],
    "correct": 2,
    "answer": "48",
    "solution": "Vowel positions hold A, E: 2! = 2 ways\nConsonant positions hold P, L, N, T: 4! = 24 ways\nTotal = 2 × 24\n= 48",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 40,
    "question": "How many arrangements of the letters of the word PERMUTATION begin with P and end with N?",
    "options": [
      "362880",
      "39916800",
      "19958400",
      "181440"
    ],
    "correct": 3,
    "answer": "181440",
    "solution": "Fix P first and N last\nMiddle 9 letters: E, R, M, U, T, A, T, I, O (T twice)\nArrangements = 9! / 2!\n= 362880 / 2 = 181440",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 41,
    "question": "How many arrangements of the letters of the word COMPUTER begin with a vowel?",
    "options": [
      "15120",
      "5040",
      "40320",
      "25200"
    ],
    "correct": 0,
    "answer": "15120",
    "solution": "Vowels in COMPUTER: O, U, E (3 choices for the first place)\nRemaining 7 letters fill 7 places: 7! = 5040\nTotal = 3 × 5040\n= 15120",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 42,
    "question": "In how many different ways can the letters of the word SUCCESS be arranged?",
    "options": [
      "840",
      "420",
      "5040",
      "210"
    ],
    "correct": 1,
    "answer": "420",
    "solution": "SUCCESS has 7 letters: S 3 times, C 2 times, U and E once\nArrangements = 7! / (3! × 2!)\n= 5040 / 12\n= 420",
    "exam": "Practice set",
    "difficulty": "Easy"
  },
  {
    "id": 43,
    "question": "In how many ways can the letters of the word BALLOON be arranged so that the two L's are always together?",
    "options": [
      "720",
      "1260",
      "360",
      "180"
    ],
    "correct": 2,
    "answer": "360",
    "solution": "Treat LL as one unit: B, A, LL, O, O, N = 6 units\nO appears twice among the units\nArrangements = 6! / 2!\n= 720 / 2 = 360",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 44,
    "question": "In how many ways can the letters of the word MISSISSIPPI be arranged so that all four I's come together?",
    "options": [
      "34650",
      "1680",
      "420",
      "840"
    ],
    "correct": 3,
    "answer": "840",
    "solution": "Treat IIII as one unit\nUnits: M, S, S, S, S, P, P, (IIII) = 8 units\nS repeats 4 times and P 2 times\nArrangements = 8! / (4! × 2!) = 40320 / 48 = 840",
    "exam": "Practice set",
    "difficulty": "Hard"
  },
  {
    "id": 45,
    "question": "In how many ways can 4 different prizes be given to 6 students if a student may receive any number of prizes?",
    "options": [
      "1296",
      "4096",
      "360",
      "15"
    ],
    "correct": 0,
    "answer": "1296",
    "solution": "Each prize can go to any of the 6 students\nPrizes are given independently\nTotal = 6 × 6 × 6 × 6 = 6^4\n= 1296",
    "exam": "Practice set",
    "difficulty": "Easy"
  },
  {
    "id": 46,
    "question": "In how many ways can 3 men and 3 women be seated in a row of 6 seats so that men and women sit alternately?",
    "options": [
      "36",
      "72",
      "720",
      "144"
    ],
    "correct": 1,
    "answer": "72",
    "solution": "Pattern can be M W M W M W or W M W M W M: 2 ways\nMen in their 3 seats: 3! = 6\nWomen in their 3 seats: 3! = 6\nTotal = 2 × 6 × 6 = 72",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 47,
    "question": "In how many ways can 7 persons stand in a row if A, B and C must stand together with A always in the middle of the three?",
    "options": [
      "720",
      "1440",
      "240",
      "120"
    ],
    "correct": 2,
    "answer": "240",
    "solution": "Treat A, B, C as one block: 5 units, 5! = 120 ways\nInside the block A is fixed in the middle\nB and C take the two ends: 2! = 2 ways\nTotal = 120 × 2 = 240",
    "exam": "Practice set",
    "difficulty": "Hard"
  },
  {
    "id": 48,
    "question": "In how many ways can 5 boys and 3 girls sit around a round table so that no two girls sit next to each other?",
    "options": [
      "2880",
      "720",
      "4320",
      "1440"
    ],
    "correct": 3,
    "answer": "1440",
    "solution": "Seat the 5 boys in a circle: (5 - 1)! = 24 ways\nThe boys create 5 gaps\nPlace the 3 girls in different gaps: 5P3 = 60 ways\nTotal = 24 × 60 = 1440",
    "exam": "Practice set",
    "difficulty": "Hard"
  },
  {
    "id": 49,
    "question": "How many 5-digit numbers divisible by 3 can be formed using the digits 0, 1, 2, 3, 4, 5 without repetition?",
    "options": [
      "216",
      "240",
      "120",
      "96"
    ],
    "correct": 0,
    "answer": "216",
    "solution": "Sum of all six digits = 15; drop one digit so the sum stays divisible by 3\nDrop 0 or 3\nDrop 0, digits 1, 2, 3, 4, 5: 5! = 120\nDrop 3, digits 0, 1, 2, 4, 5: 4 × 4! = 96 (first digit not 0)\nTotal = 120 + 96 = 216",
    "exam": "Practice set",
    "difficulty": "Hard"
  },
  {
    "id": 50,
    "question": "How many 5-digit numbers are palindromes (read the same forwards and backwards)?",
    "options": [
      "1000",
      "900",
      "9000",
      "810"
    ],
    "correct": 1,
    "answer": "900",
    "solution": "A 5-digit palindrome has the form abcba\nFirst digit a cannot be 0: 9 choices\nb and c: 10 choices each\nTotal = 9 × 10 × 10 = 900",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 51,
    "question": "In how many ways can a group of 5 people be chosen from 9 people?",
    "options": [
      "15120",
      "126",
      "84",
      "252"
    ],
    "correct": 1,
    "answer": "126",
    "solution": "Order does not matter, so use nCr.\nWays = 9C5 = 9C4.\n9C4 = (9 × 8 × 7 × 6)/(4 × 3 × 2 × 1) = 3024/24.\nWays = 126.",
    "exam": "Practice set",
    "difficulty": "Easy"
  },
  {
    "id": 52,
    "question": "At a meeting, each of 14 people shakes hands with every other person exactly once. How many handshakes take place?",
    "options": [
      "91",
      "182",
      "196",
      "78"
    ],
    "correct": 0,
    "answer": "91",
    "solution": "Each handshake is a selection of 2 people out of 14.\nHandshakes = 14C2.\n14C2 = (14 × 13)/2.\nHandshakes = 91.",
    "exam": "Practice set",
    "difficulty": "Easy"
  },
  {
    "id": 53,
    "question": "How many diagonals does a polygon with 11 sides have?",
    "options": [
      "55",
      "88",
      "33",
      "44"
    ],
    "correct": 3,
    "answer": "44",
    "solution": "Lines joining any 2 vertices = 11C2 = 55.\nOf these, 11 are sides of the polygon.\nDiagonals = 55 − 11 = n(n − 3)/2.\nDiagonals = 11 × 8/2 = 44.",
    "exam": "Practice set",
    "difficulty": "Easy"
  },
  {
    "id": 54,
    "question": "There are 12 points in a plane, of which exactly 5 lie on one straight line and no other three are collinear. How many triangles can be formed using these points as vertices?",
    "options": [
      "220",
      "200",
      "210",
      "205"
    ],
    "correct": 2,
    "answer": "210",
    "solution": "Triangles from 12 points if none were collinear = 12C3 = 220.\n3 points chosen from the 5 collinear points do not form a triangle.\nSuch selections = 5C3 = 10.\nTriangles = 220 − 10 = 210.",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 55,
    "question": "There are 15 points in a plane, of which 6 are collinear and no other three are collinear. How many distinct straight lines can be drawn through pairs of these points?",
    "options": [
      "90",
      "91",
      "105",
      "89"
    ],
    "correct": 1,
    "answer": "91",
    "solution": "Lines if no three were collinear = 15C2 = 105.\nThe 6 collinear points give 6C2 = 15 pairs but only 1 line.\nSubtract 15 and add back 1.\nLines = 105 − 15 + 1 = 91.",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 56,
    "question": "A committee of 5 is to be formed from 6 men and 4 women. In how many ways can this be done if the committee must include at least 2 women?",
    "options": [
      "186",
      "66",
      "192",
      "120"
    ],
    "correct": 0,
    "answer": "186",
    "solution": "Total committees = 10C5 = 252.\nWith 0 women: 6C5 = 6.\nWith exactly 1 woman: 4C1 × 6C4 = 4 × 15 = 60.\nAt least 2 women = 252 − 6 − 60 = 186.",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 57,
    "question": "A committee of 4 is to be chosen from 7 men and 5 women. In how many ways can it be chosen if it contains at most 1 woman?",
    "options": [
      "175",
      "35",
      "245",
      "210"
    ],
    "correct": 3,
    "answer": "210",
    "solution": "At most 1 woman means 0 women or 1 woman.\n0 women: 7C4 = 35.\n1 woman: 5C1 × 7C3 = 5 × 35 = 175.\nTotal = 35 + 175 = 210.",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 58,
    "question": "A team of 6 players is to be selected from 12 players. In how many ways can this be done if a particular player must always be included?",
    "options": [
      "924",
      "330",
      "462",
      "792"
    ],
    "correct": 2,
    "answer": "462",
    "solution": "The particular player is fixed in the team.\nChoose the remaining 5 players from the other 11.\nWays = 11C5 = (11 × 10 × 9 × 8 × 7)/120.\nWays = 462.",
    "exam": "Practice set",
    "difficulty": "Easy"
  },
  {
    "id": 59,
    "question": "In how many ways can a team of 5 be selected from 13 students if one particular student must never be included?",
    "options": [
      "1287",
      "792",
      "495",
      "924"
    ],
    "correct": 1,
    "answer": "792",
    "solution": "Remove the particular student from the pool.\nChoose all 5 from the remaining 12 students.\nWays = 12C5 = (12 × 11 × 10 × 9 × 8)/120.\nWays = 792.",
    "exam": "Practice set",
    "difficulty": "Easy"
  },
  {
    "id": 60,
    "question": "A group of 6 is to be chosen from 15 people. In how many ways can this be done if one particular person, A, must be included and another particular person, B, must be excluded?",
    "options": [
      "1287",
      "1716",
      "2002",
      "5005"
    ],
    "correct": 0,
    "answer": "1287",
    "solution": "A is already in the group; B is removed from the pool.\nPeople left to choose from = 15 − 2 = 13.\nPlaces left = 6 − 1 = 5.\nWays = 13C5 = 1287.",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 61,
    "question": "In how many ways can 3 men and 2 women be selected from 7 men and 6 women?",
    "options": [
      "50",
      "1287",
      "455",
      "525"
    ],
    "correct": 3,
    "answer": "525",
    "solution": "Men: 7C3 = 35 ways.\nWomen: 6C2 = 15 ways.\nBoth selections are done together, so multiply.\nWays = 35 × 15 = 525.",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 62,
    "question": "A committee of 5 is to be formed from 6 men and 5 women so that it has at least one man and at least one woman, and the men outnumber the women. In how many ways can this be done?",
    "options": [
      "200",
      "281",
      "275",
      "350"
    ],
    "correct": 2,
    "answer": "275",
    "solution": "Possible splits: 3 men + 2 women or 4 men + 1 woman.\n3M + 2W: 6C3 × 5C2 = 20 × 10 = 200.\n4M + 1W: 6C4 × 5C1 = 15 × 5 = 75.\n5 men and 0 women is not allowed (no woman).\nTotal = 200 + 75 = 275.",
    "exam": "Practice set",
    "difficulty": "Hard"
  },
  {
    "id": 63,
    "question": "If nC8 = nC12, find the value of n.",
    "options": [
      "4",
      "20",
      "10",
      "24"
    ],
    "correct": 1,
    "answer": "20",
    "solution": "Use the identity nCr = nC(n − r).\nIf nCa = nCb with a ≠ b, then a + b = n.\nn = 8 + 12.\nn = 20.",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 64,
    "question": "If nC9 = nC7, find the value of nC2.",
    "options": [
      "120",
      "240",
      "136",
      "105"
    ],
    "correct": 0,
    "answer": "120",
    "solution": "nC9 = nC7 gives n = 9 + 7 = 16.\nnC2 = 16C2.\n16C2 = (16 × 15)/2.\nnC2 = 120.",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 65,
    "question": "If nC2 = 66, find n.",
    "options": [
      "11",
      "13",
      "33",
      "12"
    ],
    "correct": 3,
    "answer": "12",
    "solution": "nC2 = n(n − 1)/2 = 66.\nn(n − 1) = 132.\n132 = 12 × 11.\nn = 12.",
    "exam": "Practice set",
    "difficulty": "Easy"
  },
  {
    "id": 66,
    "question": "If nPr = 840 and nCr = 35, find r.",
    "options": [
      "3",
      "5",
      "4",
      "6"
    ],
    "correct": 2,
    "answer": "4",
    "solution": "nPr = nCr × r!.\nr! = 840 ÷ 35 = 24.\n24 = 4!.\nr = 4.",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 67,
    "question": "If nC(r − 1) = 36, nCr = 84 and nC(r + 1) = 126, find n.",
    "options": [
      "8",
      "9",
      "10",
      "12"
    ],
    "correct": 1,
    "answer": "9",
    "solution": "nCr ÷ nC(r − 1) = (n − r + 1)/r = 84/36 = 7/3, so 3n + 3 = 10r.\nnC(r + 1) ÷ nCr = (n − r)/(r + 1) = 126/84 = 3/2, so 2n = 5r + 3.\nFrom the first, r = (3n + 3)/10; substitute: 4n = 3n + 9.\nn = 9 (and r = 3).",
    "exam": "Practice set",
    "difficulty": "Hard"
  },
  {
    "id": 68,
    "question": "If 15C(3r) = 15C(r + 3), find r.",
    "options": [
      "3",
      "2",
      "4",
      "5"
    ],
    "correct": 0,
    "answer": "3",
    "solution": "Either 3r = r + 3 or 3r + (r + 3) = 15.\n3r = r + 3 gives r = 1.5, not a whole number, so reject it.\n4r + 3 = 15 gives r = 3.\nr = 3 (check: 15C9 = 15C6).",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 69,
    "question": "Find the value of 12C10.",
    "options": [
      "132",
      "220",
      "78",
      "66"
    ],
    "correct": 3,
    "answer": "66",
    "solution": "Use nCr = nC(n − r).\n12C10 = 12C2.\n12C2 = (12 × 11)/2.\n12C10 = 66.",
    "exam": "Practice set",
    "difficulty": "Easy"
  },
  {
    "id": 70,
    "question": "In how many ways can 10 different books be divided into three groups containing 2, 3 and 5 books respectively?",
    "options": [
      "840",
      "5040",
      "2520",
      "252"
    ],
    "correct": 2,
    "answer": "2520",
    "solution": "Choose 2 books for the first group: 10C2 = 45.\nChoose 3 of the remaining 8: 8C3 = 56.\nThe last 5 form the third group: 5C5 = 1.\nGroups have different sizes, so no further division.\nWays = 45 × 56 = 2520.",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 71,
    "question": "In how many ways can 9 different toys be distributed equally among 3 children?",
    "options": [
      "280",
      "1680",
      "84",
      "504"
    ],
    "correct": 1,
    "answer": "1680",
    "solution": "First child gets 3 of 9: 9C3 = 84.\nSecond child gets 3 of 6: 6C3 = 20.\nThird child gets the remaining 3: 1 way.\nChildren are distinct, so do not divide by 3!.\nWays = 84 × 20 = 1680.",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 72,
    "question": "In how many ways can 8 people be split into 4 pairs (the pairs are not named or ordered)?",
    "options": [
      "105",
      "2520",
      "420",
      "28"
    ],
    "correct": 0,
    "answer": "105",
    "solution": "Arrange into ordered pairs: 8!/(2!)^4 = 2520.\nThe 4 pairs are unordered, so divide by 4! = 24.\nWays = 2520 ÷ 24.\nWays = 105.",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 73,
    "question": "In how many ways can 10 identical chocolates be distributed among 4 children so that each child gets at least one chocolate?",
    "options": [
      "286",
      "120",
      "210",
      "84"
    ],
    "correct": 3,
    "answer": "84",
    "solution": "Give 1 chocolate to each child first; 6 remain.\nDistribute 6 identical items among 4 children freely: (6 + 4 − 1)C(4 − 1) = 9C3.\nEquivalently, choose 3 gaps out of the 9 gaps between 10 chocolates.\nWays = 9C3 = 84.",
    "exam": "Practice set",
    "difficulty": "Hard"
  },
  {
    "id": 74,
    "question": "In how many ways can 5 different letters be posted in 3 different post boxes (any box may hold any number of letters)?",
    "options": [
      "125",
      "15",
      "243",
      "60"
    ],
    "correct": 2,
    "answer": "243",
    "solution": "Each letter can go into any of the 3 boxes.\nChoices are independent for the 5 letters.\nWays = 3 × 3 × 3 × 3 × 3 = 3^5.\nWays = 243.",
    "exam": "Practice set",
    "difficulty": "Easy"
  },
  {
    "id": 75,
    "question": "From 7 consonants and 4 vowels, how many 5-letter words (not necessarily meaningful, no letter repeated) can be formed using 3 consonants and 2 vowels?",
    "options": [
      "210",
      "25200",
      "2520",
      "50400"
    ],
    "correct": 1,
    "answer": "25200",
    "solution": "Select consonants: 7C3 = 35.\nSelect vowels: 4C2 = 6.\nArrange the 5 chosen letters: 5! = 120.\nWords = 35 × 6 × 120 = 25200.",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 76,
    "question": "From 5 boys and 4 girls, 3 boys and 2 girls are selected and seated in a row. In how many ways can this be done if the two selected girls must sit together?",
    "options": [
      "2880",
      "7200",
      "1440",
      "720"
    ],
    "correct": 0,
    "answer": "2880",
    "solution": "Select: 5C3 × 4C2 = 10 × 6 = 60.\nTreat the 2 girls as one unit: 4 units arranged in 4! = 24 ways.\nGirls swap within the unit: 2! = 2.\nWays = 60 × 24 × 2 = 2880.",
    "exam": "Practice set",
    "difficulty": "Hard"
  },
  {
    "id": 77,
    "question": "In how many ways can 4 people be chosen from 10 and seated around a circular table?",
    "options": [
      "5040",
      "210",
      "840",
      "1260"
    ],
    "correct": 3,
    "answer": "1260",
    "solution": "Select 4 people: 10C4 = 210.\n4 people around a circle: (4 − 1)! = 6.\nWays = 210 × 6.\nWays = 1260.",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 78,
    "question": "From 5 vowels and 6 consonants, 5-letter words are formed using 2 vowels and 3 consonants (no repetition). How many such words have vowels in the first and last positions?",
    "options": [
      "24000",
      "1200",
      "2400",
      "200"
    ],
    "correct": 2,
    "answer": "2400",
    "solution": "Select vowels: 5C2 = 10; select consonants: 6C3 = 20.\nVowels fill the first and last places: 2! = 2.\nConsonants fill the middle 3 places: 3! = 6.\nWords = 10 × 20 × 2 × 6 = 2400.",
    "exam": "Practice set",
    "difficulty": "Hard"
  },
  {
    "id": 79,
    "question": "How many triangles can be formed by joining the vertices of a regular decagon (10 sides)?",
    "options": [
      "720",
      "120",
      "45",
      "35"
    ],
    "correct": 1,
    "answer": "120",
    "solution": "No three vertices of a polygon are collinear.\nEach triangle is a choice of 3 vertices out of 10.\nTriangles = 10C3 = (10 × 9 × 8)/6.\nTriangles = 120.",
    "exam": "Practice set",
    "difficulty": "Easy"
  },
  {
    "id": 80,
    "question": "How many triangles can be formed from the vertices of a 10-sided polygon such that no side of the triangle is a side of the polygon?",
    "options": [
      "50",
      "120",
      "70",
      "60"
    ],
    "correct": 0,
    "answer": "50",
    "solution": "Total triangles = 10C3 = 120.\nExactly one side common: n(n − 4) = 10 × 6 = 60.\nTwo sides common: n = 10.\nRequired = 120 − 60 − 10 = 50.",
    "exam": "Practice set",
    "difficulty": "Hard"
  },
  {
    "id": 81,
    "question": "A polygon has 54 diagonals. How many sides does it have?",
    "options": [
      "9",
      "11",
      "18",
      "12"
    ],
    "correct": 3,
    "answer": "12",
    "solution": "Diagonals = n(n − 3)/2 = 54.\nn(n − 3) = 108.\n108 = 12 × 9.\nn = 12.",
    "exam": "Practice set",
    "difficulty": "Easy"
  },
  {
    "id": 82,
    "question": "At a party, every guest shook hands with every other guest exactly once. If there were 105 handshakes in all, how many guests were there?",
    "options": [
      "14",
      "16",
      "15",
      "21"
    ],
    "correct": 2,
    "answer": "15",
    "solution": "Handshakes = nC2 = n(n − 1)/2 = 105.\nn(n − 1) = 210.\n210 = 15 × 14.\nGuests = 15.",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 83,
    "question": "Team A has 8 members and Team B has 6 members. Every member of Team A shakes hands with every other member of Team A and with every member of Team B, but Team B members do not shake hands among themselves. How many handshakes are there?",
    "options": [
      "91",
      "76",
      "48",
      "62"
    ],
    "correct": 1,
    "answer": "76",
    "solution": "Within Team A: 8C2 = 28.\nBetween teams: 8 × 6 = 48.\nWithin Team B: 0.\nTotal = 28 + 48 = 76.",
    "exam": "Practice set",
    "difficulty": "Hard"
  },
  {
    "id": 84,
    "question": "A set of 5 parallel lines is intersected by another set of 7 parallel lines. How many parallelograms are formed?",
    "options": [
      "210",
      "35",
      "420",
      "12"
    ],
    "correct": 0,
    "answer": "210",
    "solution": "A parallelogram needs 2 lines from each set.\nFrom the first set: 5C2 = 10.\nFrom the second set: 7C2 = 21.\nParallelograms = 10 × 21 = 210.",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 85,
    "question": "12 straight lines are drawn in a plane such that no two are parallel and no three pass through the same point. How many points of intersection are there?",
    "options": [
      "132",
      "220",
      "144",
      "66"
    ],
    "correct": 3,
    "answer": "66",
    "solution": "Every pair of lines meets at exactly one point.\nNo three lines meet at one point, so no point is counted twice.\nPoints = 12C2 = (12 × 11)/2.\nPoints = 66.",
    "exam": "Practice set",
    "difficulty": "Easy"
  },
  {
    "id": 86,
    "question": "How many rectangles (including squares) are there on an 8 × 8 chessboard?",
    "options": [
      "784",
      "204",
      "1296",
      "1024"
    ],
    "correct": 2,
    "answer": "1296",
    "solution": "A rectangle is fixed by choosing 2 of the 9 horizontal lines and 2 of the 9 vertical lines.\n9C2 = 36 for each direction.\nRectangles = 36 × 36.\nRectangles = 1296.",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 87,
    "question": "In how many ways can a person choose one or more fruits from 5 different fruits?",
    "options": [
      "32",
      "31",
      "120",
      "25"
    ],
    "correct": 1,
    "answer": "31",
    "solution": "Each fruit is either taken or not: 2 choices each.\nTotal selections = 2^5 = 32, including choosing nothing.\nRemove the empty selection.\nWays = 32 − 1 = 31.",
    "exam": "Practice set",
    "difficulty": "Easy"
  },
  {
    "id": 88,
    "question": "A basket has 4 identical apples, 3 identical oranges and 5 different mangoes. In how many ways can at least one fruit be selected?",
    "options": [
      "639",
      "640",
      "4095",
      "479"
    ],
    "correct": 0,
    "answer": "639",
    "solution": "Apples: take 0 to 4, so 5 ways.\nOranges: take 0 to 3, so 4 ways.\nMangoes are different: 2^5 = 32 ways.\nTotal = 5 × 4 × 32 = 640, minus 1 for choosing nothing.\nWays = 639.",
    "exam": "Practice set",
    "difficulty": "Hard"
  },
  {
    "id": 89,
    "question": "A committee of 5 is to be formed from 8 men and 6 women so that it has exactly 2 women and a particular man is always included. In how many ways can it be formed?",
    "options": [
      "840",
      "525",
      "210",
      "315"
    ],
    "correct": 3,
    "answer": "315",
    "solution": "Women: 6C2 = 15.\nThe particular man takes 1 of the 3 men's places.\nOther 2 men from the remaining 7: 7C2 = 21.\nWays = 15 × 21 = 315.",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 90,
    "question": "A committee of 5 is to be chosen from 7 men and 5 women so that it has at least 2 women. Two of the women are sisters who refuse to serve together. In how many ways can the committee be formed?",
    "options": [
      "596",
      "120",
      "476",
      "356"
    ],
    "correct": 2,
    "answer": "476",
    "solution": "At least 2 women, no restriction: 5C2×7C3 + 5C3×7C2 + 5C4×7C1 + 5C5 = 350 + 210 + 35 + 1 = 596.\nCommittees with both sisters already have 2 women.\nFill the other 3 places from the remaining 10 people: 10C3 = 120.\nWays = 596 − 120 = 476.",
    "exam": "Practice set",
    "difficulty": "Hard"
  },
  {
    "id": 91,
    "question": "An exam has two sections of 6 questions each. A student must answer 8 questions in all, with at least 3 from each section. In how many ways can the student choose the questions?",
    "options": [
      "495",
      "465",
      "225",
      "345"
    ],
    "correct": 1,
    "answer": "465",
    "solution": "Possible splits: (3, 5), (4, 4), (5, 3).\n(3, 5): 6C3 × 6C5 = 20 × 6 = 120; (5, 3) is also 120.\n(4, 4): 6C4 × 6C4 = 15 × 15 = 225.\nWays = 120 + 225 + 120 = 465.",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 92,
    "question": "A student must answer 7 out of 10 questions, and the first 3 questions are compulsory. In how many ways can the student choose?",
    "options": [
      "35",
      "120",
      "210",
      "840"
    ],
    "correct": 0,
    "answer": "35",
    "solution": "The first 3 questions are fixed.\n4 more questions must be chosen from the other 7.\nWays = 7C4 = 7C3.\nWays = 35.",
    "exam": "Practice set",
    "difficulty": "Easy"
  },
  {
    "id": 93,
    "question": "In how many ways can a host invite at least 2 of his 6 friends to dinner?",
    "options": [
      "63",
      "64",
      "58",
      "57"
    ],
    "correct": 3,
    "answer": "57",
    "solution": "Total subsets of 6 friends = 2^6 = 64.\nRemove inviting nobody: 1 way.\nRemove inviting exactly 1 friend: 6 ways.\nWays = 64 − 1 − 6 = 57.",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 94,
    "question": "From 15 players, a team of 11 is to be selected and then a captain and a vice-captain are to be chosen from the team. In how many ways can this be done?",
    "options": [
      "1365",
      "75075",
      "150150",
      "15015"
    ],
    "correct": 2,
    "answer": "150150",
    "solution": "Select the team: 15C11 = 15C4 = 1365.\nCaptain from 11 players: 11 ways.\nVice-captain from remaining 10: 10 ways (roles differ, so order matters).\nWays = 1365 × 110 = 150150.",
    "exam": "Practice set",
    "difficulty": "Hard"
  },
  {
    "id": 95,
    "question": "Find the value of 8C3 + 8C4.",
    "options": [
      "84",
      "126",
      "252",
      "70"
    ],
    "correct": 1,
    "answer": "126",
    "solution": "Use the identity nCr + nC(r + 1) = (n + 1)C(r + 1).\n8C3 + 8C4 = 9C4.\n9C4 = (9 × 8 × 7 × 6)/24.\nValue = 126.",
    "exam": "Practice set",
    "difficulty": "Easy"
  },
  {
    "id": 96,
    "question": "If 2nC3 : nC3 = 11 : 1, find n.",
    "options": [
      "6",
      "5",
      "7",
      "11"
    ],
    "correct": 0,
    "answer": "6",
    "solution": "2nC3 ÷ nC3 = [2n(2n − 1)(2n − 2)] ÷ [n(n − 1)(n − 2)].\nThis simplifies to 4(2n − 1)/(n − 2) = 11.\n8n − 4 = 11n − 22, so 3n = 18.\nn = 6.",
    "exam": "Practice set",
    "difficulty": "Hard"
  },
  {
    "id": 97,
    "question": "A group of 4 people is to be chosen from 9 men and 7 women so that it contains at least one man and at least one woman. In how many ways can this be done?",
    "options": [
      "1820",
      "1694",
      "1785",
      "1659"
    ],
    "correct": 3,
    "answer": "1659",
    "solution": "Total groups = 16C4 = 1820.\nAll men: 9C4 = 126.\nAll women: 7C4 = 35.\nWays = 1820 − 126 − 35 = 1659.",
    "exam": "Practice set",
    "difficulty": "Medium"
  },
  {
    "id": 98,
    "question": "A committee of 4 is to be formed from 6 married couples so that no husband and wife are both on it. In how many ways can it be formed?",
    "options": [
      "495",
      "15",
      "240",
      "360"
    ],
    "correct": 2,
    "answer": "240",
    "solution": "Choose 4 different couples to be represented: 6C4 = 15.\nFrom each chosen couple, pick husband or wife: 2 ways each.\n2^4 = 16.\nWays = 15 × 16 = 240.",
    "exam": "Practice set",
    "difficulty": "Hard"
  },
  {
    "id": 99,
    "question": "In how many ways can 2 cards be drawn from a standard pack of 52 cards so that both are kings?",
    "options": [
      "12",
      "6",
      "16",
      "8"
    ],
    "correct": 1,
    "answer": "6",
    "solution": "There are 4 kings in the pack.\nOrder of drawing does not matter.\nWays = 4C2 = (4 × 3)/2.\nWays = 6.",
    "exam": "Practice set",
    "difficulty": "Easy"
  },
  {
    "id": 100,
    "question": "In how many ways can 6 different gifts be distributed among 3 children so that each child gets at least one gift?",
    "options": [
      "540",
      "729",
      "90",
      "537"
    ],
    "correct": 0,
    "answer": "540",
    "solution": "Without restriction: 3^6 = 729.\nSubtract cases where some child gets nothing: 3 × 2^6 = 192.\nAdd back cases where two children get nothing: 3 × 1^6 = 3.\nWays = 729 − 192 + 3 = 540.",
    "exam": "Practice set",
    "difficulty": "Hard"
  },
  {
    "id": 101,
    "question": "How many distinct triangles can be formed by selecting any three vertices of a hexagon?",
    "options": [
      "20",
      "30",
      "60",
      "120"
    ],
    "correct": 0,
    "answer": "20",
    "solution": "No three vertices of a hexagon are collinear.\nTriangles = 6C3 = (6 × 5 × 4)/(3 × 2 × 1) = 20",
    "exam": "CPO - 12 Dec 2025 - Shift 2",
    "difficulty": "Easy"
  }
];

export const easyMcqQuestions = [];

export const mcqQuestions = [];
