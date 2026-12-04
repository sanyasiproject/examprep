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

export const easyMcqQuestions = [];

export const mcqQuestions = [];
