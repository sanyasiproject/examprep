export const theory = [
  {
    title: "Probability Basics: Sample Space, Events, and Classical Definition",
    content: `**Probability** measures the likelihood of an event occurring, expressed as a number between 0 and 1 (or 0% to 100%).

**Experiment:** A process that produces well-defined outcomes (e.g., tossing a coin, rolling a die).

**Sample Space (S):** The set of ALL possible outcomes of an experiment.
- Tossing a coin: S = {H, T}, n(S) = 2
- Rolling a die: S = {1, 2, 3, 4, 5, 6}, n(S) = 6
- Tossing two coins: S = {HH, HT, TH, TT}, n(S) = 4

**Event (E):** A subset of the sample space. Any collection of outcomes.
- Getting an even number on a die: E = {2, 4, 6}

**Classical Definition of Probability:**
P(E) = Number of favorable outcomes / Total number of equally likely outcomes
P(E) = n(E) / n(S)

**Key properties:**
- 0 <= P(E) <= 1 for any event E
- P(S) = 1 (certain event)
- P(empty set) = 0 (impossible event)

**Exam insight:** The classical definition applies ONLY when all outcomes are equally likely. Always verify this before applying the formula directly.`
  },
  {
    title: "Types of Events",
    content: `**Mutually Exclusive (Disjoint) Events:**
Events that CANNOT occur simultaneously. If A occurs, B cannot occur and vice versa.
P(A intersection B) = 0
Example: Getting a head and a tail on a SINGLE coin toss.

**Exhaustive Events:**
A set of events is exhaustive if their union covers the entire sample space.
Example: {Even, Odd} for a die roll are exhaustive.

**Independent Events:**
Two events are independent if the occurrence of one does NOT affect the probability of the other.
P(A intersection B) = P(A) x P(B) [for independent events]
Example: Outcomes of two separate coin tosses.

**Dependent Events:**
The occurrence of one event DOES affect the probability of the other.
P(A intersection B) = P(A) x P(B|A)

**Complementary Events:**
Event A' (or A-bar) is the complement of A. A' contains all outcomes NOT in A.
P(A) + P(A') = 1, so P(A') = 1 - P(A)
This is extremely useful: "at least one" problems are often easier solved as 1 - P(none).

**Equally Likely Events:**
Events that have the same probability of occurring.
Example: Each face of a fair die has probability 1/6.

**Exam tip:** Do NOT confuse "mutually exclusive" with "independent." Two mutually exclusive events with non-zero probabilities are always DEPENDENT (if one occurs, the other's probability drops to 0).`
  },
  {
    title: "Addition Theorem of Probability",
    content: `**For any two events A and B:**
P(A union B) = P(A) + P(B) - P(A intersection B)

This gives the probability that at least one of the events occurs.

**For mutually exclusive events (A intersection B = empty set):**
P(A union B) = P(A) + P(B)

**For three events A, B, C:**
P(A union B union C) = P(A) + P(B) + P(C) - P(A intersection B) - P(B intersection C) - P(A intersection C) + P(A intersection B intersection C)

**De Morgan's Laws in Probability:**
P(A' intersection B') = P((A union B)') = 1 - P(A union B)
P(A' union B') = P((A intersection B)') = 1 - P(A intersection B)

**Exam shortcut:** "Probability of at least one" = 1 - P(none occur).
For independent events A1, A2, ..., An:
P(at least one) = 1 - P(A1') x P(A2') x ... x P(An')

**Example:** Probability of getting at least one head in 3 coin tosses = 1 - (1/2)^3 = 1 - 1/8 = 7/8.`
  },
  {
    title: "Multiplication Theorem and Conditional Probability",
    content: `**Multiplication Theorem (General):**
P(A intersection B) = P(A) x P(B|A) = P(B) x P(A|B)
Where P(B|A) is the probability of B given that A has occurred.

**For independent events:**
P(A intersection B) = P(A) x P(B)
P(A intersection B intersection C) = P(A) x P(B) x P(C)

**Conditional Probability:**
P(A|B) = P(A intersection B) / P(B), provided P(B) > 0

This reads as: "Probability of A given B" = "Probability of both A and B" divided by "Probability of B."

**Properties of Conditional Probability:**
- 0 <= P(A|B) <= 1
- P(S|B) = 1
- P(A'|B) = 1 - P(A|B)
- If A and B are independent: P(A|B) = P(A)

**Example:** A bag has 5 red and 3 blue balls. Two balls are drawn without replacement.
P(2nd red | 1st red) = 4/7 (after removing one red, 4 red remain out of 7 total)
P(both red) = (5/8) x (4/7) = 20/56 = 5/14

**Exam trap:** Watch for "with replacement" vs "without replacement" — this changes whether events are independent or dependent.`
  },
  {
    title: "Bayes' Theorem",
    content: `**Bayes' Theorem** allows us to update the probability of an event based on new evidence.

**Formula:**
P(A_i | B) = P(A_i) x P(B | A_i) / [P(A_1) x P(B|A_1) + P(A_2) x P(B|A_2) + ... + P(A_n) x P(B|A_n)]

Where A_1, A_2, ..., A_n are mutually exclusive and exhaustive events.

**Total Probability Theorem:**
P(B) = P(A_1) x P(B|A_1) + P(A_2) x P(B|A_2) + ... + P(A_n) x P(B|A_n)

**Terminology:**
- P(A_i) = Prior probability (before observing evidence)
- P(B|A_i) = Likelihood (probability of evidence given the hypothesis)
- P(A_i|B) = Posterior probability (after observing evidence)

**Example:** Factory has 3 machines producing 30%, 45%, 25% of items. Defective rates are 2%, 3%, 5% respectively. A randomly selected item is defective. Probability it came from Machine 3:
P(M3|D) = (0.25 x 0.05) / (0.30 x 0.02 + 0.45 x 0.03 + 0.25 x 0.05)
= 0.0125 / (0.006 + 0.0135 + 0.0125)
= 0.0125 / 0.032 = 125/320 = 25/64

**Exam tip:** Draw a tree diagram for Bayes' theorem problems. It helps organize the given information and avoid calculation errors.`
  },
  {
    title: "Odds For and Against an Event",
    content: `**Odds in favor of event E:**
Odds for E = P(E) : P(E') = P(E) : (1 - P(E))
If there are 'a' favorable and 'b' unfavorable outcomes:
Odds in favor = a : b
Then P(E) = a / (a + b)

**Odds against event E:**
Odds against E = P(E') : P(E) = (1 - P(E)) : P(E)
Odds against = b : a
Then P(E) = a / (a + b)

**Converting odds to probability:**
If odds in favor are m : n, then P(E) = m / (m + n)
If odds against are m : n, then P(E) = n / (m + n)

**Example:** Odds in favor of a candidate winning are 3 : 5.
P(winning) = 3 / (3 + 5) = 3/8
P(losing) = 5/8

**Repeated Independent Trials (Binomial Distribution):**
In n independent trials, each with success probability p and failure probability q = 1 - p:
P(exactly r successes) = C(n, r) x p^r x q^(n-r)

**Example:** A coin is tossed 5 times. P(exactly 3 heads) = C(5,3) x (1/2)^3 x (1/2)^2 = 10/32 = 5/16.

**Geometric Probability:**
When the sample space is continuous (e.g., a region of area/length), probability = favorable measure / total measure.
Example: A point is randomly chosen on a line segment of length 10. P(point lies in first 3 units) = 3/10.`
  }
];

export const formulas = [
  {
    title: "Basic Probability",
    formula: "P(E) = n(E) / n(S)",
    description: "Probability of event E equals the number of favorable outcomes divided by the total number of equally likely outcomes in the sample space."
  },
  {
    title: "Complementary Probability",
    formula: "P(A') = 1 - P(A)",
    description: "Probability that event A does NOT occur equals 1 minus the probability of A. Extremely useful for 'at least one' type problems."
  },
  {
    title: "Addition Rule (General)",
    formula: "P(A union B) = P(A) + P(B) - P(A intersection B)",
    description: "Probability that at least one of A or B occurs. Subtract the intersection to avoid double counting."
  },
  {
    title: "Addition Rule (Mutually Exclusive)",
    formula: "P(A union B) = P(A) + P(B)",
    description: "When A and B cannot occur together (mutually exclusive), the intersection is zero so simply add the individual probabilities."
  },
  {
    title: "Multiplication Rule (Independent Events)",
    formula: "P(A intersection B) = P(A) x P(B)",
    description: "For independent events, the probability of both occurring is the product of their individual probabilities."
  },
  {
    title: "Multiplication Rule (Dependent Events)",
    formula: "P(A intersection B) = P(A) x P(B|A)",
    description: "For dependent events, multiply the probability of A by the conditional probability of B given A has occurred."
  },
  {
    title: "Conditional Probability",
    formula: "P(A|B) = P(A intersection B) / P(B)",
    description: "Probability of A occurring given that B has already occurred. The sample space is restricted to B."
  },
  {
    title: "Total Probability Theorem",
    formula: "P(B) = Sum of P(A_i) x P(B|A_i) for all i",
    description: "When A_1, A_2, ..., A_n form a partition of the sample space, the total probability of B is the weighted sum of conditional probabilities."
  },
  {
    title: "Bayes' Theorem",
    formula: "P(A_i|B) = [P(A_i) x P(B|A_i)] / [Sum of P(A_j) x P(B|A_j)]",
    description: "Finds the posterior probability of hypothesis A_i given observed evidence B. Used to reverse conditional probabilities."
  },
  {
    title: "Odds in Favor",
    formula: "Odds in favor = P(E) : P(E') = a : b, so P(E) = a/(a+b)",
    description: "Ratio of favorable to unfavorable outcomes. Convert to probability by dividing favorable by total."
  },
  {
    title: "Binomial Probability",
    formula: "P(X = r) = C(n,r) x p^r x q^(n-r)",
    description: "Probability of exactly r successes in n independent trials, where p is success probability and q = 1 - p is failure probability."
  },
  {
    title: "At Least One (Independent Events)",
    formula: "P(at least one) = 1 - P(none) = 1 - q1 x q2 x ... x qn",
    description: "Probability of at least one event occurring equals 1 minus the probability of none occurring. Each qi is the failure probability for the i-th trial."
  },
  {
    title: "De Morgan's Law (Probability)",
    formula: "P(A' intersection B') = 1 - P(A union B)",
    description: "Probability that neither A nor B occurs equals 1 minus the probability that at least one occurs."
  },
  {
    title: "Geometric Probability",
    formula: "P(E) = Favorable area (or length) / Total area (or length)",
    description: "When outcomes are continuous and uniformly distributed over a region, probability equals the ratio of the favorable region's measure to the total region's measure."
  },
  {
    title: "Expected Number of Successes",
    formula: "E(X) = n x p",
    description: "In n independent trials with success probability p, the expected (mean) number of successes is np. Useful for quick estimation in exam problems."
  }
];

export const sampleQuestions = [
  {
    id: 1,
    question: "A bag contains 5 red, 4 blue, and 3 green balls. Two balls are drawn at random without replacement. What is the probability that both balls are red?",
    solution: `Step 1: Total balls = 5 + 4 + 3 = 12.

Step 2: Total ways to draw 2 balls from 12 = C(12, 2) = 66.

Step 3: Ways to draw 2 red balls from 5 = C(5, 2) = 10.

Step 4: Probability = 10/66 = 5/33.

Alternative method using multiplication rule:
P(1st red) = 5/12
P(2nd red | 1st red) = 4/11
P(both red) = (5/12) x (4/11) = 20/132 = 5/33.

Answer: 5/33`
  },
  {
    id: 2,
    question: "Three coins are tossed simultaneously. What is the probability of getting at least two heads?",
    solution: `Step 1: Sample space for 3 coins: S = {HHH, HHT, HTH, THH, HTT, THT, TTH, TTT}
n(S) = 2^3 = 8.

Step 2: "At least two heads" means 2 heads OR 3 heads.
Favorable outcomes: {HHT, HTH, THH, HHH} = 4 outcomes.

Step 3: P(at least 2 heads) = 4/8 = 1/2.

Alternative using Binomial formula:
P(X >= 2) = P(X=2) + P(X=3)
= C(3,2)(1/2)^3 + C(3,3)(1/2)^3
= 3/8 + 1/8 = 4/8 = 1/2.

Answer: 1/2`
  },
  {
    id: 3,
    question: "Two dice are thrown. What is the probability that the sum of the numbers is at least 10?",
    solution: `Step 1: Total outcomes = 6 x 6 = 36.

Step 2: Favorable outcomes (sum >= 10):
Sum = 10: (4,6), (5,5), (6,4) => 3 ways
Sum = 11: (5,6), (6,5) => 2 ways
Sum = 12: (6,6) => 1 way
Total favorable = 3 + 2 + 1 = 6.

Step 3: P(sum >= 10) = 6/36 = 1/6.

Answer: 1/6`
  },
  {
    id: 4,
    question: "A card is drawn at random from a well-shuffled deck of 52 cards. What is the probability that it is either a king or a heart?",
    solution: `Step 1: Let A = drawing a king, B = drawing a heart.
P(A) = 4/52 (4 kings in the deck)
P(B) = 13/52 (13 hearts in the deck)

Step 2: A and B are NOT mutually exclusive since the King of Hearts belongs to both.
P(A intersection B) = 1/52

Step 3: Using Addition Rule:
P(A union B) = P(A) + P(B) - P(A intersection B)
= 4/52 + 13/52 - 1/52
= 16/52
= 4/13.

Answer: 4/13`
  },
  {
    id: 5,
    question: "The probability that A solves a problem is 2/3 and the probability that B solves it is 3/4. If both try independently, what is the probability that the problem is solved?",
    solution: `Step 1: P(A solves) = 2/3, P(B solves) = 3/4.
Since A and B work independently, we need P(at least one solves it).

Step 2: P(A fails) = 1 - 2/3 = 1/3.
P(B fails) = 1 - 3/4 = 1/4.

Step 3: P(both fail) = P(A fails) x P(B fails) = (1/3) x (1/4) = 1/12.
[Independent events, so we multiply.]

Step 4: P(problem is solved) = 1 - P(both fail) = 1 - 1/12 = 11/12.

Answer: 11/12`
  }
];

export const practiceQuestions = [
  {
    "id": 1,
    "question": "The distribution of 100 workmen employed in a factory according to their monthly salary, showed an average salary of ₹4,500 per month. If the median salary is found to be ₹4,900, find the mode salary.",
    "options": [
      "₹5,600",
      "₹5,500",
      "₹5,700",
      "₹5,800"
    ],
    "correct": 2,
    "answer": "₹5,700",
    "solution": "Use the empirical relation: Mode = 3 × Median − 2 × Mean.\nMode = 3 × 4900 − 2 × 4500\n= 14700 − 9000 = ₹5,700.",
    "exam": "CHSL Tier II - 10 Jan 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 2,
    "question": "Sudarsan and Abraham appear for an interview for two vacancies. The probability of Sudarsan's selection is 1/3 and that of Abraham's selection is 1/5. Find the the probability that none of them will be selected.",
    "options": [
      "8/15",
      "14/15",
      "1/15",
      "22/15"
    ],
    "correct": 0,
    "answer": "8/15",
    "solution": "P(Sudarsan not selected) = 1 − 1/3 = 2/3.\nP(Abraham not selected) = 1 − 1/5 = 4/5.\nThe events are independent, so P(neither) = 2/3 × 4/5 = 8/15.",
    "exam": "CHSL Tier II - 10 Jan 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 3,
    "question": "The runs scored by 11 players in the cricket match are as follows.\n7, 16, 121, 51, 101, 81, 1, 16, 9, 11, 16\nCalculate the median of the data.",
    "options": [
      "51",
      "11",
      "22",
      "16"
    ],
    "correct": 3,
    "answer": "16",
    "solution": "Sort the 11 values: 1, 7, 9, 11, 16, 16, 16, 51, 81, 101, 121.\nWith 11 (odd) values, the median is the 6th value.\nMedian = 16.",
    "exam": "CHSL Tier II - 10 Jan 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 4,
    "question": "Find the mean of the given distribution:\n150, 70, 135, 95, 165, 170, 55",
    "options": [
      "120",
      "100",
      "90",
      "105"
    ],
    "correct": 0,
    "answer": "120",
    "solution": "Sum = 150 + 70 + 135 + 95 + 165 + 170 + 55 = 840.\nNumber of values = 7.\nMean = 840 ÷ 7 = 120.",
    "exam": "CHSL - 1 July 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 5,
    "question": "A glass jar contains 6 white, 8 black, 4 red, and 3 blue marbles. If a single marble is chosen at random from the jar, what is the probability that it is black or blue?",
    "options": [
      "8/21",
      "11/21",
      "5/21",
      "1/7"
    ],
    "correct": 1,
    "answer": "11/21",
    "solution": "Total marbles = 6 + 8 + 4 + 3 = 21.\nFavourable (black or blue) = 8 + 3 = 11.\nProbability = 11/21.",
    "exam": "CGL Tier II - 2 March 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 6,
    "question": "Find the mode for the given distribution (rounded off to two decimal places).\nClass: 05-10, 10-15, 15-20, 20-25, 25-30, 30-35\nInterval Frequency: 8, 7, 6, 9, 11, 10",
    "options": [
      "35.25",
      "40.25",
      "30.33",
      "28.33"
    ],
    "correct": 3,
    "answer": "28.33",
    "solution": "Highest frequency is 11, so the modal class is 25-30.\nl = 25, f1 = 11, f0 = 9 (previous class), f2 = 10 (next class), h = 5.\nMode = l + [(f1 − f0)/(2f1 − f0 − f2)] × h\n= 25 + [2/(22 − 9 − 10)] × 5 = 25 + 10/3\n= 28.33.",
    "exam": "CGL Tier II - 2 March 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 7,
    "question": "The arithmetic mean of the following data is ________.\n23, 17, 20, 19, 21",
    "options": [
      "20",
      "19",
      "23",
      "21"
    ],
    "correct": 0,
    "answer": "20",
    "solution": "Sum = 23 + 17 + 20 + 19 + 21 = 100.\nMean = 100 ÷ 5 = 20.",
    "exam": "CGL Tier II - 2 March 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 8,
    "question": "Find the standard deviation of the following data (rounded off to two decimal places).\n5, 3, 4, 7",
    "options": [
      "1.48",
      "2.21",
      "4.12",
      "1.84"
    ],
    "correct": 0,
    "answer": "1.48",
    "solution": "Mean = (5 + 3 + 4 + 7)/4 = 19/4 = 4.75.\nSquared deviations: 0.0625, 3.0625, 0.5625, 5.0625; sum = 8.75.\nVariance = 8.75/4 = 2.1875.\nSD = √2.1875 ≈ 1.48.",
    "exam": "CGL Tier II - 3 March 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 9,
    "question": "The median of the following data will be ________.\n32, 25, 33, 27, 35, 29 and 30",
    "options": [
      "32",
      "27",
      "30",
      "29"
    ],
    "correct": 2,
    "answer": "30",
    "solution": "Arrange in ascending order: 25, 27, 29, 30, 32, 33, 35.\n7 values, so the median is the 4th value.\nMedian = 30.",
    "exam": "CGL Tier II - 3 March 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 10,
    "question": "A speaks the truth 5 out of 7 times and B speaks the truth 8 out of 9 times. What is the probability that they contradict each other in stating the same fact?",
    "options": [
      "1/7",
      "1/8",
      "1/4",
      "1/3"
    ],
    "correct": 3,
    "answer": "1/3",
    "solution": "P(A true) = 5/7, P(A false) = 2/7; P(B true) = 8/9, P(B false) = 1/9.\nThey contradict when exactly one tells the truth.\nP = 5/7 × 1/9 + 2/7 × 8/9 = 5/63 + 16/63\n= 21/63 = 1/3.",
    "exam": "CGL Tier II - 3 March 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 11,
    "question": "The median of a set of 11 distinct observations is 73.2. If each of the largest five observations of the set is increased by 3, then the median of the new set:",
    "options": [
      "is 3 times that of the original set",
      "is increased by 3",
      "remains the same as that of the original set",
      "is decreased by 3"
    ],
    "correct": 2,
    "answer": "remains the same as that of the original set",
    "solution": "With 11 values, the median is the 6th value in sorted order.\nOnly the largest five (7th to 11th) are increased by 3, so they stay above the 6th value.\nThe 6th value is unchanged, so the median stays 73.2.",
    "exam": "CGL Tier II - 7 March 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 12,
    "question": "What is the mode of the given data?\n5, 7, 9, 7, 3, 7, 5, 7, 8, 6, 7",
    "options": [
      "7",
      "6",
      "5",
      "3"
    ],
    "correct": 0,
    "answer": "7",
    "solution": "Count occurrences: 7 appears 5 times, 5 appears 2 times, others once.\nMode = most frequent value = 7.",
    "exam": "CGL Tier II - 7 March 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 13,
    "question": "The mode of the following data is ________.\n13, 15, 31, 12, 27, 13, 27, 30, 27, 28 and 16",
    "options": [
      "28",
      "27",
      "30",
      "31"
    ],
    "correct": 1,
    "answer": "27",
    "solution": "27 appears 3 times, 13 appears twice, the rest once.\nMode = 27.",
    "exam": "CGL Tier II - 6 March 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 14,
    "question": "The probabilities of solving a problem by three students A, B, and C are 3/7, 5/9, and 1/5 respectively. The probability that the problem will be solved is:",
    "options": [
      "155/315",
      "64/315",
      "251/315",
      "32/315"
    ],
    "correct": 2,
    "answer": "251/315",
    "solution": "P(A fails) = 4/7, P(B fails) = 4/9, P(C fails) = 4/5.\nP(nobody solves) = 4/7 × 4/9 × 4/5 = 64/315.\nP(problem solved) = 1 − 64/315 = 251/315.",
    "exam": "CGL Tier II - 6 March 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 15,
    "question": "For a sample data, mean = 60 and median = 48. For this distribution, the mode is:",
    "options": [
      "18",
      "48",
      "36",
      "24"
    ],
    "correct": 3,
    "answer": "24",
    "solution": "Use Mode = 3 × Median − 2 × Mean.\nMode = 3 × 48 − 2 × 60 = 144 − 120 = 24.",
    "exam": "CGL Tier II - 6 March 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 16,
    "question": "A person can hit a target 5 times out of 8 shots. If he fires 10 shots, what is the probability that he will hit the target twice?",
    "options": [
      "(1135 × 3^8)/8^10",
      "(1165 × 3^8)/8^10",
      "(1175 × 3^8)/8^10",
      "(1125 × 3^8)/8^10"
    ],
    "correct": 3,
    "answer": "(1125 × 3^8)/8^10",
    "solution": "P(hit) = 5/8, P(miss) = 3/8, n = 10 shots.\nP(exactly 2 hits) = 10C2 × (5/8)² × (3/8)^8.\n10C2 = 45, so P = 45 × 25 × 3^8 / 8^10.\n= (1125 × 3^8)/8^10.",
    "exam": "CGL Tier II - 7 March 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 17,
    "question": "Three cards are drawn one after another with replacements from a pack of cards. What is the probability of getting first card a Jack, second card a black card, and third card an even-numbered card?",
    "options": [
      "5/338",
      "20/338",
      "25/26",
      "5/169"
    ],
    "correct": 0,
    "answer": "5/338",
    "solution": "Draws are with replacement, so they are independent.\nP(Jack) = 4/52, P(black) = 26/52, P(even-numbered card: 2, 4, 6, 8, 10 in 4 suits) = 20/52.\nP = 4/52 × 26/52 × 20/52 = 1/13 × 1/2 × 5/13\n= 5/338.",
    "exam": "CGL Tier II - 26 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 18,
    "question": "The marks obtained by 15 students out of a maximum of 25 in a test are given as 13, 11, 16, 15, 18, 12, 13, 14, 10, 22, 15, 21, 20, 17 and 24. Find the product of the modes of this set of data.",
    "options": [
      "192",
      "210",
      "182",
      "195"
    ],
    "correct": 3,
    "answer": "195",
    "solution": "Marks: 13, 11, 16, 15, 18, 12, 13, 14, 10, 22, 15, 21, 20, 17, 24.\nCount each value: 13 appears twice and 15 appears twice; every other value appears once.\nSo the data has two modes, 13 and 15.\nProduct of the modes = 13 × 15 = 195.",
    "exam": "CGL Tier II - 26 Oct 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 19,
    "question": "A set of data presented in the form of a frequency distribution table with class intervals and their respective frequencies had a mode of 48.5. The lower boundary of the modal class was 46.5; the frequency of the modal class was 34; the frequency of the class interval just preceding the modal class was 32 and the frequency of the class interval just succeeding the modal class was 25. What was the width of the modal class?",
    "options": [
      "12",
      "10.5",
      "11",
      "10"
    ],
    "correct": 2,
    "answer": "11",
    "solution": "Mode = L + [(f1 − f0)/(2f1 − f0 − f2)] × h.\nGiven L = 46.5, f1 = 34, f0 = 32, f2 = 25, Mode = 48.5.\n2f1 − f0 − f2 = 68 − 32 − 25 = 11 and f1 − f0 = 2.\n48.5 = 46.5 + (2/11) × h, so 2 = (2/11) × h.\nh = 11.",
    "exam": "CGL Tier II - 26 Oct 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 20,
    "question": "If P(A ∪ B) = 5/9, P(A' ∪ B') = 13/27, P(A) = 11/18, then the odds against event B are:",
    "options": [
      "38/17",
      "7/57",
      "29/25",
      "47/7"
    ],
    "correct": 2,
    "answer": "29/25",
    "solution": "Note: as printed, P(A) = 11/18 exceeds P(A ∪ B) = 5/9, so the data is inconsistent; apply the standard formulas as intended.\nP(A' ∪ B') = 1 − P(A ∩ B), so P(A ∩ B) = 1 − 13/27 = 14/27.\nP(B) = P(A ∪ B) − P(A) + P(A ∩ B) = 30/54 − 33/54 + 28/54 = 25/54.\nP(B') = 1 − 25/54 = 29/54.\nOdds against B = P(B') : P(B) = 29 : 25, i.e. 29/25.",
    "exam": "CGL Tier II - 26 Oct 2023 - Shift 1",
    "difficulty": "Hard"
  },
  {
    "id": 21,
    "question": "Two dice are thrown randomly. Find the probability of getting the sum is 4.",
    "options": [
      "1/12",
      "1/2",
      "1/9",
      "1/18"
    ],
    "correct": 0,
    "answer": "1/12",
    "solution": "Two dice give 6 × 6 = 36 equally likely outcomes.\nSum 4 occurs for (1, 3), (2, 2), (3, 1): 3 outcomes.\nP = 3/36 = 1/12.",
    "exam": "CHSL Tier II - 2 Nov 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 22,
    "question": "Two cards are drawn from the pack of 52 cards. What is the probability of getting either an ace of diamond or a queen of spade?",
    "options": [
      "1/26",
      "1/13",
      "1/18",
      "1/23"
    ],
    "correct": 0,
    "answer": "1/26",
    "solution": "If two cards are drawn, P(at least one of the two named cards) = 1 − C(50,2)/C(52,2) = 1 − 1225/1326 = 101/1326, which is not among the options.\nThe intended reading is that one card is drawn.\nFavourable cards: the ace of diamonds and the queen of spades = 2.\nProbability = 2/52 = 1/26.",
    "exam": "CHSL Tier II - 2 Nov 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 23,
    "question": "What is the median of the following distribution?\n25, 87, 39, 07, 94, 31, 85, 46, 11, 29",
    "options": [
      "39",
      "44.5",
      "35",
      "31"
    ],
    "correct": 2,
    "answer": "35",
    "solution": "Ascending order: 07, 11, 25, 29, 31, 39, 46, 85, 87, 94.\nThere are 10 values (even), so the median is the mean of the 5th and 6th values.\nMedian = (31 + 39)/2 = 35.",
    "exam": "CHSL Tier II - 2 Nov 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 24,
    "question": "Find the median of the following data. 15, 30, 20, 10, 25, 35, 18, 21, 28",
    "options": [
      "30",
      "18",
      "25",
      "21"
    ],
    "correct": 3,
    "answer": "21",
    "solution": "Data: 15, 30, 20, 10, 25, 35, 18, 21, 28.\nSorted: 10, 15, 18, 20, 21, 25, 28, 30, 35.\nn = 9 (odd), so median = ((9 + 1)/2)th = 5th value.\nMedian = 21.",
    "exam": "CHSL Tier II - 26 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 25,
    "question": "Find the median of the following data. 129.75, 116.6, 12.3, 114.1, 136.6, 118.7, 13.5, 121.3",
    "options": [
      "116.60",
      "117.65",
      "118.75",
      "127.80"
    ],
    "correct": 1,
    "answer": "117.65",
    "solution": "Sorted: 12.3, 13.5, 114.1, 116.6, 118.7, 121.3, 129.75, 136.6.\nn = 8 (even), so median = average of the 4th and 5th values.\nMedian = (116.6 + 118.7)/2 = 235.3/2 = 117.65.",
    "exam": "CHSL Tier II - 26 Jun 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 26,
    "question": "If A and B events with P(A) = 3/8, P(B) = 1/2 and P(A ∩ B) = 1/4. Find P(A' ∩ B').",
    "options": [
      "1/8",
      "3/8",
      "7/8",
      "5/8"
    ],
    "correct": 1,
    "answer": "3/8",
    "solution": "Given P(A) = 3/8, P(B) = 1/2, P(A ∩ B) = 1/4.\nP(A ∪ B) = 3/8 + 1/2 − 1/4 = 5/8.\nP(Ā ∩ B̄) = 1 − P(A ∪ B) = 1 − 5/8 = 3/8.",
    "exam": "CHSL Tier II - 2 Nov 2023 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 27,
    "question": "Find the mode of the given data.\n21, 15, 16, 48, 6, 15, 44, 16, 6, 5, 15, 16, 21, 6, 15 and 43",
    "options": [
      "21",
      "16",
      "15",
      "6"
    ],
    "correct": 2,
    "answer": "15",
    "solution": "Data: 21, 15, 16, 48, 6, 15, 44, 16, 6, 5, 15, 16, 21, 6, 15, 43.\nCounts: 15 appears 4 times; 16 and 6 appear 3 times each; 21 twice; the rest once.\nThe most frequent value is 15, so mode = 15.",
    "exam": "CHSL Tier II - 2 Nov 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 28,
    "question": "Calculate the mode from the following data.\nDays of confinement: 6, 7, 8, 9, 10\nNumber of patients: 4, 6, 7, 5, 3",
    "options": [
      "8",
      "7",
      "5",
      "6"
    ],
    "correct": 0,
    "answer": "8",
    "solution": "Mode is the value with the highest frequency.\nHere the number of patients is the frequency for each number of days of confinement.\nThe highest frequency is 7 patients, which corresponds to 8 days.\nMode = 8.",
    "exam": "CHSL Tier II - 2 Nov 2023 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 29,
    "question": "Find the mean of the first 6 prime numbers?",
    "options": [
      "14/3",
      "3",
      "41/6",
      "13/2"
    ],
    "correct": 2,
    "answer": "41/6",
    "solution": "First six primes: 2, 3, 5, 7, 11, 13.\nSum = 2 + 3 + 5 + 7 + 11 + 13 = 41.\nMean = 41/6.",
    "exam": "NTPC - 29 March 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 30,
    "question": "The mean of the marks scored by 12 students of a class is 67.4. If the mean of another class consisting of 15 students is 72.3, find their combined mean.",
    "options": [
      "70.12",
      "69.85",
      "71.23",
      "68.94"
    ],
    "correct": 0,
    "answer": "70.12",
    "solution": "Total marks of class 1 = 12 × 67.4 = 808.8.\nTotal marks of class 2 = 15 × 72.3 = 1084.5.\nCombined total = 808.8 + 1084.5 = 1893.3 for 27 students.\nCombined mean = 1893.3/27 ≈ 70.12.",
    "exam": "NTPC - 3 April 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 31,
    "question": "The mode and median of the data 8, 6, 8, 7, 8, 6, 8, 7, 6 is:",
    "options": [
      "7 and 8",
      "6 and 7",
      "8 and 7",
      "6 and 8"
    ],
    "correct": 2,
    "answer": "8 and 7",
    "solution": "Data: 8, 6, 8, 7, 8, 6, 8, 7, 6.\nSorted: 6, 6, 6, 7, 7, 8, 8, 8, 8.\n8 occurs most often (4 times), so mode = 8.\nn = 9, so median is the 5th value = 7.\nMode and median are 8 and 7.",
    "exam": "NTPC - 30 March 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 32,
    "question": "The standard deviation of the set {10, 11, 12, 9, 8} is:",
    "options": [
      "1",
      "√2",
      "2",
      "2√2"
    ],
    "correct": 1,
    "answer": "√2",
    "solution": "Data: 10, 11, 12, 9, 8; mean = 50/5 = 10.\nSquared deviations: 0, 1, 4, 1, 4; sum = 10.\nVariance = 10/5 = 2.\nStandard deviation = √2.",
    "exam": "NTPC - 31 March 2021 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 33,
    "question": "The median of the following numbers arranged in ascending order is 2.5, if so find x?\n0, 0, 1, 1, 2, 2, x, 3, 3, 4, 5, 7",
    "options": [
      "2",
      "3",
      "4",
      "0"
    ],
    "correct": 1,
    "answer": "3",
    "solution": "Ordered data: 0, 0, 1, 1, 2, 2, x, 3, 3, 4, 5, 7 (12 values).\nMedian = average of the 6th and 7th values = (2 + x)/2.\n(2 + x)/2 = 2.5, so 2 + x = 5.\nx = 3.",
    "exam": "NTPC - 3 April 2021 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 34,
    "question": "If the standard deviation of a population is 7, what would be the population variance?",
    "options": [
      "14",
      "21",
      "49",
      "28"
    ],
    "correct": 2,
    "answer": "49",
    "solution": "Variance = (standard deviation)².\nSD = 7, so variance = 7² = 49.",
    "exam": "NTPC - 18 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 35,
    "question": "The mean of a distribution is 11 and the standard deviation is 5. What is the value of the coefficient variation?",
    "options": [
      "45.45%",
      "35.35%",
      "25.25%",
      "55.55%"
    ],
    "correct": 0,
    "answer": "45.45%",
    "solution": "Coefficient of variation = (SD ÷ mean) × 100.\nSD = 5, mean = 11.\nCV = (5/11) × 100 ≈ 45.45%.",
    "exam": "NTPC - 18 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 36,
    "question": "The mean of 14 observation is 11. One more observation is included and the new mean becomes 12. The 15th observation is",
    "options": [
      "20",
      "24",
      "26",
      "28"
    ],
    "correct": 2,
    "answer": "26",
    "solution": "Sum of 14 numbers = 14 × 11 = 154.\nAfter adding one number, sum of 15 numbers = 15 × 12 = 180.\nAdded number = 180 − 154 = 26.",
    "exam": "NTPC - 18 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 37,
    "question": "The mean of 12 observations is 15. One more observation is included and the new mean becomes 16. The 13th observation is:",
    "options": [
      "20",
      "24",
      "26",
      "28"
    ],
    "correct": 3,
    "answer": "28",
    "solution": "Sum of 12 numbers = 12 × 15 = 180.\nSum of 13 numbers = 13 × 16 = 208.\n13th number = 208 − 180 = 28.",
    "exam": "NTPC - 16 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 38,
    "question": "If the standard deviation of a population is 4.5, what would be the population variance?",
    "options": [
      "20.25",
      "20",
      "9",
      "18"
    ],
    "correct": 0,
    "answer": "20.25",
    "solution": "Variance = (standard deviation)².\nSD = 4.5, so variance = 4.5² = 20.25.",
    "exam": "NTPC - 16 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 39,
    "question": "If the standard deviation of a population is 3, what would be the population variance?",
    "options": [
      "9",
      "6",
      "8",
      "15"
    ],
    "correct": 0,
    "answer": "9",
    "solution": "Variance = (standard deviation)².\nSD = 3, so variance = 3² = 9.",
    "exam": "NTPC - 12 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 40,
    "question": "The variance of a set of data is 196. Then the standard deviation of the data is",
    "options": [
      "±14",
      "14",
      "96",
      "98"
    ],
    "correct": 1,
    "answer": "14",
    "solution": "Standard deviation = √variance.\nVariance = 196, so SD = √196 = 14.",
    "exam": "NTPC - 11 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 41,
    "question": "The variance of the data 2, 4, 5, 6, 8, 17 is 23.33. Then the variance of 4, 8, 10, 12, 16, 34 will be:",
    "options": [
      "11.66",
      "46.66",
      "93.3333",
      "4.83"
    ],
    "correct": 2,
    "answer": "93.3333",
    "solution": "Data 2, 4, 5, 6, 8, 17 has variance 23.33 (sum of squared deviations from mean 7 = 140, and 140/6 = 23.33).\nThe new data 4, 8, 10, 12, 16, 34 is every value multiplied by 2.\nMultiplying data by k multiplies the variance by k², here 2² = 4.\nNew variance = 140 × 4/6 = 560/6 ≈ 93.33.",
    "exam": "NTPC - 11 April 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 42,
    "question": "The mean of the data 1, 1/2, 1/2, 3/4, 1/4, 2, 1/2, 1/4, 3/4 is",
    "options": [
      "15/18",
      "13/18",
      "7/9",
      "8/9"
    ],
    "correct": 1,
    "answer": "13/18",
    "solution": "Data: 1, 1/2, 1/2, 3/4, 1/4, 2, 1/2, 1/4, 3/4 (9 values).\nIn quarters: (4 + 2 + 2 + 3 + 1 + 8 + 2 + 1 + 3)/4 = 26/4 = 13/2.\nMean = (13/2) ÷ 9 = 13/18.",
    "exam": "NTPC - 11 April 2021 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 43,
    "question": "Find the value of '?', if the mean of the data set 18, 16, 22, 13, ? = 16.",
    "options": [
      "9",
      "11",
      "10",
      "12"
    ],
    "correct": 1,
    "answer": "11",
    "solution": "Let the 5th number be x; numbers: 18, 16, 22, 13, x.\nMean 16 means total = 5 × 16 = 80.\n18 + 16 + 22 + 13 = 69, so 69 + x = 80.\nx = 11.",
    "exam": "NTPC - 9 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 44,
    "question": "Find the mean value of 2, 3, 3, 4, 6, 7.",
    "options": [
      "4.17",
      "4.15",
      "4.13",
      "4.70"
    ],
    "correct": 0,
    "answer": "4.17",
    "solution": "Numbers: 2, 3, 3, 4, 6, 7 (6 values).\nSum = 2 + 3 + 3 + 4 + 6 + 7 = 25.\nMean = 25/6 = 4.166... ≈ 4.17.",
    "exam": "NTPC - 9 April 2021 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 45,
    "question": "What is the mean of the first five Triangular Numbers?",
    "options": [
      "7",
      "6",
      "8",
      "5"
    ],
    "correct": 0,
    "answer": "7",
    "solution": "Triangular numbers: Tn = n(n + 1)/2.\nFirst five: 1, 3, 6, 10, 15.\nSum = 35, so mean = 35/5 = 7.",
    "exam": "ALP - 10 Aug 2018 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 46,
    "question": "In a cricket match, the scores of the players are considered such that the coefficient of variation of scores is 16 and the mean is 25. Then the variance is:",
    "options": [
      "4",
      "16",
      "8",
      "12"
    ],
    "correct": 1,
    "answer": "16",
    "solution": "CV = (σ/μ) × 100.\nGiven CV = 16 and μ = 25: 16 = (σ/25) × 100 = 4σ.\nσ = 4.\nVariance = σ² = 16.",
    "exam": "ALP - 14 Aug 2018 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 47,
    "question": "The median of the numbers 3, 1, 1, 5, 2 and 7 is",
    "options": [
      "3.5",
      "2",
      "3",
      "2.5"
    ],
    "correct": 3,
    "answer": "2.5",
    "solution": "Numbers: 3, 1, 1, 5, 2, 7.\nSorted: 1, 1, 2, 3, 5, 7 (6 values, even).\nMedian = average of the 3rd and 4th values = (2 + 3)/2 = 2.5.",
    "exam": "ALP - 20 Aug 2018 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 48,
    "question": "The sum of 15 observations of a data is (434 + x). If the mean of the data is x, then the value of x is",
    "options": [
      "27",
      "31",
      "25",
      "33"
    ],
    "correct": 1,
    "answer": "31",
    "solution": "Sum of 15 observations = 434 + x and the mean is x.\nx = (434 + x)/15, so 15x = 434 + x.\n14x = 434.\nx = 31.",
    "exam": "ALP - 20 Aug 2018 - Shift 2",
    "difficulty": "Easy"
  },
  {
    "id": 49,
    "question": "If the difference between the mode and median is 2, then the difference between the median and mean is: (in the given order)",
    "options": [
      "2",
      "1",
      "3",
      "4"
    ],
    "correct": 1,
    "answer": "1",
    "solution": "Given Mode − Median = 2, so Mode = Median + 2.\nEmpirical relation: Mode = 3 Median − 2 Mean.\nMedian + 2 = 3 Median − 2 Mean, so 2 Median − 2 Mean = 2.\nMedian − Mean = 1.",
    "exam": "ALP - 9 Aug 2018 - Shift 1",
    "difficulty": "Medium"
  },
  {
    "id": 50,
    "question": "If A, B, and C are denote Mean, Median, and Mode of a data and A : B = 9 : 8 then the ratio of B : C is:",
    "options": [
      "5 : 4",
      "8 : 9",
      "4 : 3",
      "7 : 6"
    ],
    "correct": 2,
    "answer": "4 : 3",
    "solution": "A = mean, B = median, C = mode; take A = 9x, B = 8x.\nMode = 3 Median − 2 Mean: C = 3(8x) − 2(9x) = 24x − 18x = 6x.\nB : C = 8x : 6x = 4 : 3.",
    "exam": "ALP - 17 Aug 2018 - Shift 2",
    "difficulty": "Medium"
  },
  {
    "id": 51,
    "question": "Let A and B be two players who are playing the game to hit the target. The probabilities of hitting the target by A and B is 2/3 and 3/4, respectively. What is the probability that exactly one of them hit the target?",
    "options": [
      "7/12",
      "1/4",
      "5/12",
      "1/12"
    ],
    "correct": 2,
    "answer": "5/12",
    "solution": "P(only A) = 2/3 × 1/4 = 2/12\nP(only B) = 1/3 × 3/4 = 3/12\nP(exactly one) = 2/12 + 3/12 = 5/12",
    "exam": "CGL Tier II - 18 Jan 2025 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 52,
    "question": "A die is cast twice and a coin is tossed thrice. Find the probability that the die will turn up a 5 each time and the coin will turn up a head every time.",
    "options": [
      "1/100",
      "1/288",
      "1/200",
      "1/50"
    ],
    "correct": 1,
    "answer": "1/288",
    "solution": "P(5 both times) = 1/6 × 1/6 = 1/36\nP(head all three times) = 1/8\nProbability = 1/36 × 1/8 = 1/288",
    "exam": "CHSL Tier II - 18 Nov 2024 - Shift 1",
    "difficulty": "Easy"
  },
  {
    "id": 53,
    "question": "A jacket, originally priced at ₹5,000, is sold with a 20% discount. The shopkeeper then faces two possibilities with the money he receives:\nPossibility 1 (75% chance): He invests the money for 2 years at a 10% annual compound interest rate.\nPossibility 2 (25% chance): He uses the money for other purposes, and it doesn't earn any interest.\nConsidering these possibilities and their likelihood, what is the average amount of money the shopkeeper can expect to have after 2 years as a result of this jacket sale?",
    "options": [
      "₹4,430",
      "₹4,730",
      "₹4,530",
      "₹4,630"
    ],
    "correct": 3,
    "answer": "₹4,630",
    "solution": "Sale money = 5000 × 0.8 = ₹4000\nIf invested: 4000 × 1.1² = ₹4840\nExpected amount = 0.75 × 4840 + 0.25 × 4000\n= 3630 + 1000 = ₹4630",
    "exam": "CGL - 16 Oct 2026 - Shift 3 (Unverified)",
    "difficulty": "Medium"
  },
  {
    "id": 54,
    "question": "A Mars exploration team deploys four independent sensors to detect underground water. Each sensor detects water correctly with probability 0.75. The mission is considered successful if at least three sensors detect water. What is the probability that the mission is successful?",
    "options": [
      "0.738",
      "0.684",
      "0.421",
      "0.812"
    ],
    "correct": 0,
    "answer": "0.738",
    "solution": "P(exactly 3) = 4 × 0.75³ × 0.25 = 0.421875\nP(all 4) = 0.75⁴ = 0.316406\nP(at least 3) = 0.738 (approx.)",
    "exam": "CHSL Tier II - 10 Apr 2026 - Shift 1",
    "difficulty": "Hard"
  }
];

export const easyMcqQuestions = [];

export const mcqQuestions = [];
