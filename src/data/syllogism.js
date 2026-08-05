export const theory = [
  {
    title: "The Four Standard Propositions (A, E, I, O)",
    content: `Syllogism is built on four standard categorical propositions:

**Type A — Universal Affirmative:** "All A are B"
- Means every member of A is also a member of B (A ⊆ B).
- Venn: Circle A is entirely inside circle B.

**Type E — Universal Negative:** "No A are B"
- Means no member of A is a member of B (A ∩ B = ∅).
- Venn: Circles A and B do not overlap at all.

**Type I — Particular Affirmative:** "Some A are B"
- Means at least one member of A is also a member of B (A ∩ B ≠ ∅).
- Venn: Circles A and B partially overlap.

**Type O — Particular Negative:** "Some A are not B"
- Means at least one member of A is NOT a member of B.
- Venn: Part of circle A lies outside circle B.

**Exam tip:** Always identify the proposition type first — the entire solution method depends on correctly classifying each statement as A, E, I, or O.`
  },
  {
    title: "Venn Diagram Method for Syllogisms",
    content: `The Venn diagram method is the most reliable way to solve syllogism problems:

**Step 1:** Draw circles for each term mentioned in the premises.
**Step 2:** Represent each premise on the diagram:
- "All A are B" → Draw A entirely inside B.
- "No A are B" → Draw A and B completely separate.
- "Some A are B" → Draw A and B with partial overlap.
- "Some A are not B" → Ensure part of A is outside B.

**Step 3:** Check each conclusion against the diagram.
- A conclusion follows ONLY if it is true in EVERY possible valid diagram.
- If even one valid arrangement makes the conclusion false, it does NOT follow.

**Multiple valid diagrams:** For "Some A are B," the diagram could show partial overlap OR A inside B OR B inside A — all are valid. A conclusion must hold in ALL cases.

**Exam tip:** For complex problems with 3+ premises, draw the most restrictive relationships first (Universal statements before Particular ones), then check conclusions.`
  },
  {
    title: "Conversion Rules",
    content: `Conversion is forming a new proposition by interchanging the subject and predicate:

**Type A (All A are B) → Type I (Some B are A)**
- You CANNOT convert "All A are B" to "All B are A" — this is the most common exam trap!
- Valid conversion: "All dogs are animals" → "Some animals are dogs" ✓

**Type E (No A are B) → Type E (No B are A)**
- Universal Negative converts to itself.
- "No cats are dogs" → "No dogs are cats" ✓

**Type I (Some A are B) → Type I (Some B are A)**
- Particular Affirmative converts to itself.
- "Some fruits are sweet" → "Some sweet things are fruits" ✓

**Type O (Some A are not B) → NO VALID CONVERSION**
- "Some A are not B" does NOT convert to "Some B are not A."
- This is a critical rule — O-type has no valid conversion.

**Exam tip:** When a conclusion is the reverse of a premise, check the conversion rules. The most frequent error is treating "All A are B" as reversible.`
  },
  {
    title: "Valid Syllogistic Combinations",
    content: `When two premises combine, only certain conclusion types are valid:

**A + A → A (and I)**
All A are B + All B are C → All A are C (also: Some A are C)

**A + E → E (and O)**
All A are B + No B are C → No A are C (also: Some A are not C)

**A + I → I (only if aligned)**
All B are C + Some A are B → Some A are C

**E + I → O**
No B are C + Some A are B → Some A are not C

**A + O → No valid conclusion (from A's subject to O's predicate)**
All A are B + Some B are not C → No definite conclusion about A and C.

**I + I → No valid conclusion**
Some A are B + Some B are C → No definite conclusion about A and C.

**E + E → No valid conclusion**
No A are B + No B are C → No definite conclusion about A and C.

**Exam tip:** Memorize the invalid combinations (I+I, E+E, O+O, I+O, O+I) — these yield no definite conclusion and often produce "Neither follows" answers.`
  },
  {
    title: "Possibility Concepts",
    content: `Modern syllogism questions frequently test "possibility" conclusions:

**When can we say "Some A can be B" (possibility)?**
- When there is NO definite relationship preventing it.
- If the premises say nothing about A and B being related or separated, then "Some A being B is a possibility" is TRUE.

**When is possibility FALSE?**
- When the premises DEFINITELY establish that A and B are separate.
- "No A are B" → "Some A are B is a possibility" is FALSE.
- "No A are B" establishes a DEFINITE separation.

**Key rules:**
1. If "All A are B" is given → "All A are B is a possibility" is TRUE (definite includes possibility).
2. If "Some A are B" is given → "All A are B is a possibility" is TRUE (unless contradicted).
3. If "No A are B" is given → "Some A are B is a possibility" is FALSE.
4. If "Some A are not B" is given → "No A are B is a possibility" is TRUE (could be that none are, or some are).

**Exam tip:** "Definite" conclusions and "Possibility" conclusions are mutually exclusive. If something is definitely true, you cannot also say it is "only a possibility." If "All A are B" is definite, then "Some A are B is a possibility" is technically true, but "All A are B is only a possibility" is false.`
  },
  {
    title: "Complementary Pairs",
    content: `Two conclusions form a complementary pair when exactly ONE of them MUST be true (they cover all possibilities between them):

**The Complementary Pairs:**
1. "Some A are B" and "No A are B" — one MUST be true.
2. "Some A are not B" and "All A are B" — one MUST be true.

**How to use in exams:**
- If two given conclusions form a complementary pair, at least one MUST follow, even if you cannot determine which one.
- This is typically used in "Either I or II follows" type answers.

**Example:**
Premises: Some pens are pencils. Some pencils are erasers.
Conclusion I: Some pens are erasers.
Conclusion II: No pens are erasers.
Since I and II are complementary (I = "Some A are B," II = "No A are B"), one of them MUST be true → "Either I or II follows."

**Not complementary:**
- "All A are B" and "No A are B" are NOT complementary (both could be false if "Some A are B").
- "Some A are B" and "Some A are not B" are NOT complementary (both could be true simultaneously).

**Exam tip:** Always check if the two conclusions form a complementary pair before solving — it can save significant time.`
  },
  {
    title: "Handling 'Only' Statements",
    content: `The word "Only" reverses the standard "All" direction:

**"Only A are B" translates to:**
1. All B are A (the direction reverses!)
2. Some A are B (implicit)

**Example:** "Only teachers are graduates"
→ All graduates are teachers.
→ Some teachers are graduates.
It does NOT mean "All teachers are graduates."

**"Only a few A are B" translates to:**
1. Some A are B (at least a few are)
2. Some A are not B (not all are — hence "only a few")

**Example:** "Only a few cats are white"
→ Some cats are white.
→ Some cats are not white.

**"Only" vs "All":**
- "All A are B" → A ⊆ B (A inside B)
- "Only A are B" → B ⊆ A (B inside A — reversed!)

**Exam tip:** "Only" is one of the trickiest words in syllogism. Remember: "Only A are B" = "All B are A." The arrow of inclusion reverses.`
  },
  {
    title: "Coded Syllogisms",
    content: `In coded syllogisms, symbols or codes replace the standard words (All, Some, No, Some...not):

**Common coding patterns:**
- ★ or @ might mean "All"
- # or $ might mean "Some"
- % or & might mean "No"
- © or ^ might mean "Some...not"

**How to solve:**
Step 1: Read the coding key carefully.
Step 2: Translate each coded statement into standard form.
Step 3: Solve as a normal syllogism.
Step 4: Re-code the answer if required.

**Example:**
Code: A ★ B means "All A are B," A # B means "Some A are B," A % B means "No A are B"
Statements: P ★ Q, Q % R
Translation: All P are Q, No Q are R
Conclusion: No P are R (follows by A + E → E)

**Exam tip:** The logic is identical to standard syllogisms — the coding is just a comprehension wrapper. Don't rush the translation step; one wrong symbol interpretation invalidates the entire solution.`
  },
  {
    title: "Three, Four, and Five-Statement Syllogisms",
    content: `Higher-order syllogisms involve more than two premises:

**Three-statement syllogism:**
- You have 3 premises and must check conclusions drawn from any combination.
- Check each pair of premises separately, then chain results.
- Example: All A are B. All B are C. Some C are D.
  → All A are C (from first two). Some B are D? Only if B-C-D chain works.

**Four and Five-statement syllogisms (Bank Mains level):**
- Premises create a chain: A→B→C→D→E
- Conclusions can link any two terms.
- Solve by finding the chain connecting the two terms in the conclusion.
- Apply combination rules along the chain.

**Strategy:**
1. Arrange premises to form a chain (connect middle terms).
2. For each conclusion, identify which premises connect its subject and predicate.
3. Apply the combination rules step by step along the chain.

**Exam tip:** In multi-statement problems, not all premises may be needed for a given conclusion. Identify the relevant chain and ignore irrelevant premises.`
  },
  {
    title: "Obversion and Contraposition",
    content: `These are immediate inferences beyond simple conversion:

**Obversion (change quality, replace predicate with complement):**
- Type A: "All A are B" → "No A are non-B" (valid)
- Type E: "No A are B" → "All A are non-B" (valid)
- Type I: "Some A are B" → "Some A are not non-B" (valid)
- Type O: "Some A are not B" → "Some A are non-B" (valid)

**Contraposition (interchange subject and predicate, replace both with complements):**
- Type A: "All A are B" → "All non-B are non-A" (valid)
- Type E: "No A are B" → "Some non-B are non-A" (valid, but less useful)
- Type I: "Some A are B" → NOT VALID
- Type O: "Some A are not B" → "Some non-B are not non-A" (valid)

**Exam tip:** Contraposition of A-type ("All A are B" → "All non-B are non-A") is tested in advanced exams. This is also the logical basis for proof by contradiction.`
  },
  {
    title: "Definite vs Possibility Conclusions — Detailed Rules",
    content: `Understanding the distinction is crucial for modern exams:

**Definite conclusions:**
- Follow necessarily from the premises.
- Cannot be negated without contradicting the premises.
- Example: Given "All A are B" and "All B are C," the conclusion "All A are C" is definite.

**Possibility conclusions:**
- Are not ruled out by the premises.
- The premises leave room for this to be true.
- Example: Given "Some A are B" and "All B are C," it is possible that "All A are C" (not definite, but not ruled out).

**Critical distinctions:**
1. If a DEFINITE relationship exists, you CANNOT call it "only a possibility."
   "All A are B" (definite) → "Some A are B is a possibility" is TRUE but "All A are B is a possibility" is MISLEADING (it's definite, not merely possible).
2. If "No A are B" is definite, then ANY positive relationship (Some or All) as a possibility is FALSE.
3. If "Some A are not B" is given, "No A are B" as a possibility is TRUE (we only know some aren't; maybe none are).

**Exam tip:** Questions that mix definite and possibility conclusions in the same set are designed to confuse. Evaluate each conclusion independently.`
  },
  {
    title: "Common Traps and Mistakes in Syllogism",
    content: `**Trap 1: Illicit conversion of A-type**
"All A are B" does NOT mean "All B are A."
This is by far the #1 mistake in exams.

**Trap 2: Double particular premises**
Some A are B + Some B are C → NO valid conclusion about A and C.
Students often incorrectly conclude "Some A are C."

**Trap 3: Double negative premises**
No A are B + No B are C → NO valid conclusion about A and C.
Note: A and C could overlap, be separate, or one could contain the other.

**Trap 4: Confusing possibility with definite**
If "Some A are B" is given, "All A are B" is a POSSIBILITY, not definite.
If "No A are B" is given, "Some A are B" is NOT even a possibility.

**Trap 5: Ignoring the "Some...not" non-conversion**
"Some A are not B" cannot be converted to "Some B are not A."

**Trap 6: "Only" misinterpretation**
"Only A are B" ≠ "All A are B." It means "All B are A."

**Trap 7: Forgetting implicit conclusions**
"All A are B" also implies "Some A are B" and "Some B are A."

**Exam tip:** Before finalizing your answer, re-check: Did I accidentally reverse a universal? Did I draw a conclusion from two particulars? Did I confuse definite with possibility?`
  },
  {
    title: "Modern Quantifiers: Many, Most, Few",
    content: `Some competitive exams now use non-traditional quantifiers:

**"Most A are B":**
- More than half of A are B.
- Implies: Some A are B (definite).
- Also implies: Some A may not be B (possibility).

**"Many A are B":**
- A significant number of A are B (more than "some," less than "most" — context dependent).
- Treat as: Some A are B (at minimum).

**"Few A are B" / "A few A are B":**
- "Few A are B" = Only a small number → Some A are B AND Some A are not B.
- "A few A are B" = At least some → Some A are B.

**"At least some A are B":**
- Same as "Some A are B" — at minimum one.

**"At most some A are B":**
- Not all A are B → Some A are not B (definite).
- Some A may be B (possibility).

**Exam tip:** When these modern quantifiers appear, translate them to the nearest standard form (A, E, I, O) before applying syllogistic rules. "Most" and "Many" reduce to I-type for safe deduction.`
  },
  {
    title: "Reverse Syllogism (Finding Missing Premises)",
    content: `In reverse syllogism, you are given the conclusion and some premises, and must find the missing premise:

**Strategy:**
Step 1: Identify the conclusion type (A, E, I, O).
Step 2: Identify the given premise and its type.
Step 3: Use the valid combination table BACKWARDS to determine what type of missing premise is needed.

**If conclusion is A (All A are C):**
- Given: All A are B → Need: All B are C (A + A → A)

**If conclusion is E (No A are C):**
- Given: All A are B → Need: No B are C (A + E → E)
- Given: No A are B → Need: All C are B (rearrange)

**If conclusion is I (Some A are C):**
- Given: Some A are B → Need: All B are C (I + A → I)
- Given: All A are B → Need: Some B are C (A + I → I)

**If conclusion is O (Some A are not C):**
- Given: Some A are B → Need: No B are C (I + E → O)

**Exam tip:** The missing premise must create a valid syllogistic chain. Always verify by plugging the answer back in and checking the combination rules forward.`
  }
];

export const formulas = [
  {
    name: "Conversion of Type A",
    formula: "All A are B → Some B are A",
    note: "Universal Affirmative converts to Particular Affirmative only. NEVER to 'All B are A.'"
  },
  {
    name: "Conversion of Type E",
    formula: "No A are B → No B are A",
    note: "Universal Negative converts to Universal Negative (fully reversible)."
  },
  {
    name: "Conversion of Type I",
    formula: "Some A are B → Some B are A",
    note: "Particular Affirmative converts to Particular Affirmative (fully reversible)."
  },
  {
    name: "Conversion of Type O",
    formula: "Some A are not B → NO VALID CONVERSION",
    note: "Particular Negative cannot be converted. This is a critical rule — violation is the top exam error."
  },
  {
    name: "A + A Combination",
    formula: "All A are B + All B are C → All A are C",
    note: "Universal chain. Also yields: Some A are C, Some C are A."
  },
  {
    name: "A + E Combination",
    formula: "All A are B + No B are C → No A are C",
    note: "Also yields: Some A are not C. The negative 'passes through' the universal chain."
  },
  {
    name: "A + I Combination",
    formula: "All B are C + Some A are B → Some A are C",
    note: "The universal must cover the middle term of the particular. Order matters!"
  },
  {
    name: "E + I Combination",
    formula: "No B are C + Some A are B → Some A are not C",
    note: "Produces a Particular Negative conclusion."
  },
  {
    name: "I + A Combination",
    formula: "Some A are B + All B are C → Some A are C",
    note: "Middle term (B) must be the subject of the universal premise for a valid chain."
  },
  {
    name: "I + E Combination",
    formula: "Some A are B + No B are C → Some A are not C",
    note: "Equivalent to E + I with rearranged premise order."
  },
  {
    name: "Invalid: I + I",
    formula: "Some A are B + Some B are C → NO VALID CONCLUSION",
    note: "Two particular affirmatives yield nothing definite. Common trap in exams."
  },
  {
    name: "Invalid: E + E",
    formula: "No A are B + No B are C → NO VALID CONCLUSION",
    note: "Two universal negatives yield nothing definite. A and C could overlap or be separate."
  },
  {
    name: "Invalid: O + any",
    formula: "Some A are not B + [any premise] → Usually NO VALID CONCLUSION",
    note: "O-type as first premise rarely yields a valid conclusion. Verify with Venn diagram."
  },
  {
    name: "'Only' Translation",
    formula: "Only A are B = All B are A + Some A are B",
    note: "'Only' reverses the inclusion direction. 'Only teachers are graduates' = 'All graduates are teachers.'"
  },
  {
    name: "'Only a few' Translation",
    formula: "Only a few A are B = Some A are B + Some A are not B",
    note: "Generates both a Particular Affirmative and a Particular Negative."
  },
  {
    name: "Complementary Pair 1",
    formula: "Some A are B + No A are B = COMPLEMENTARY (one must be true)",
    note: "I-type and E-type for the same subject-predicate are complementary. Used for 'Either-Or' answers."
  },
  {
    name: "Complementary Pair 2",
    formula: "All A are B + Some A are not B = COMPLEMENTARY (one must be true)",
    note: "A-type and O-type for the same subject-predicate are complementary."
  },
  {
    name: "Possibility Rule — No Relation",
    formula: "If no definite relation between A and B → 'Some A are B is a possibility' is TRUE",
    note: "Absence of information means possibility exists."
  },
  {
    name: "Possibility Rule — Definite Negative",
    formula: "If 'No A are B' is definite → 'Some A are B is a possibility' is FALSE",
    note: "A definite negative blocks all positive possibilities."
  },
  {
    name: "Possibility Rule — Definite Positive",
    formula: "If 'All A are B' is definite → 'Some A are B is a possibility' is TRUE",
    note: "What is definitely true is also 'possible.' But 'All A are B is only a possibility' is false if it is definite."
  },
  {
    name: "Contraposition of Type A",
    formula: "All A are B → All non-B are non-A",
    note: "Contraposition is valid for A-type. Useful for indirect proof in complex syllogisms."
  },
  {
    name: "Obversion of Type A",
    formula: "All A are B → No A are non-B",
    note: "Change quality and complement the predicate. Valid for all four types."
  },
  {
    name: "Implicit Conclusion from A-type",
    formula: "All A are B → Some A are B (always true)",
    note: "Every universal also implies the particular. 'All' includes 'Some.'"
  },
  {
    name: "Implicit Conclusion from E-type",
    formula: "No A are B → Some A are not B (always true)",
    note: "If none are, then certainly some are not."
  },
  {
    name: "Three-Statement Chain Rule",
    formula: "Premises P1(A,B) + P2(B,C) + P3(C,D) → Check A-D by chaining valid combinations",
    note: "Solve in pairs: first combine P1+P2 for A-C conclusion, then combine that with P3 for A-D."
  },
  {
    name: "Particular from Universal",
    formula: "If All A are B and All B are C → Some C are A (by conversion of 'All A are C')",
    note: "After deriving 'All A are C,' convert to get 'Some C are A.'"
  },
  {
    name: "'At least some' Translation",
    formula: "'At least some A are B' = Some A are B",
    note: "Same as standard Particular Affirmative. 'At least' emphasizes the minimum."
  },
  {
    name: "'At most some' Translation",
    formula: "'At most some A are B' = Some A are not B (definite) + possibly Some A are B",
    note: "Means 'not all' — so definitely Some A are not B."
  },
  {
    name: "Negative Possibility",
    formula: "'It is not possible that some A are B' = No A are B (definite)",
    note: "Negating a possibility claim makes it a definite negative."
  },
  {
    name: "Reverse Syllogism — Find Missing Premise",
    formula: "Given conclusion type + one premise type → Use combination table backwards to find missing premise type",
    note: "E.g., Conclusion: All A are C, Given: All A are B → Missing: All B are C (A+A→A)."
  }
];

export const sampleQuestions = [
  {
    id: 1,
    question: "Statements: All roses are flowers. All flowers are plants.\nConclusions: I. All roses are plants. II. Some plants are roses.",
    solution: `Step 1: Identify proposition types.
- "All roses are flowers" → Type A (roses ⊆ flowers)
- "All flowers are plants" → Type A (flowers ⊆ plants)

Step 2: Draw Venn diagram.
- Circle 'roses' inside circle 'flowers,' circle 'flowers' inside circle 'plants.'
- So roses ⊂ flowers ⊂ plants.

Step 3: Check conclusions.
- Conclusion I: "All roses are plants" → A + A → A. Since roses ⊂ flowers ⊂ plants, all roses are indeed plants. FOLLOWS.
- Conclusion II: "Some plants are roses" → Convert "All roses are plants" → "Some plants are roses." FOLLOWS.

Both I and II follow.`,
    answer: "Both I and II follow",
    difficulty: "Easy"
  },
  {
    id: 2,
    question: "Statements: No dog is a cat. All cats are birds.\nConclusions: I. No dog is a bird. II. Some birds are not dogs.",
    solution: `Step 1: Identify types.
- "No dog is a cat" → Type E
- "All cats are birds" → Type A

Step 2: Combine E + A (reorder as A + E with middle term 'cats').
- All cats are birds + No dog is a cat → rearrange: No cats are dogs + All cats are birds.
- Actually, from "No dog is a cat" → "No cat is a dog" (E converts to E).
- Now: All cats are birds, No cats are dogs.
- We need dog-bird connection: No dog is a cat + All cats are birds.
- Middle term 'cat': E + A does not directly give dog-bird. Let's check via Venn diagram.

Step 3: Venn diagram.
- Dogs and cats are completely separate (no overlap).
- Cats are entirely within birds.
- Dogs could be inside birds, outside birds, or overlapping with birds (no constraint).

Step 4: Check conclusions.
- Conclusion I: "No dog is a bird" → Not necessarily true (dogs could overlap with birds via a different path). DOES NOT FOLLOW.
- Conclusion II: "Some birds are not dogs" → Since all cats are birds and no cats are dogs, there exist birds (namely cats) that are not dogs. FOLLOWS.

Only II follows.`,
    answer: "Only II follows",
    difficulty: "Medium"
  },
  {
    id: 3,
    question: "Statements: Some pens are pencils. Some pencils are erasers.\nConclusions: I. Some pens are erasers. II. No pen is an eraser.",
    solution: `Step 1: Both premises are Type I (Particular Affirmative).

Step 2: I + I combination → NO VALID CONCLUSION.
Two particular affirmatives cannot produce any definite conclusion.

Step 3: Check conclusions.
- Conclusion I: "Some pens are erasers" → Cannot be definitively concluded. DOES NOT FOLLOW.
- Conclusion II: "No pen is an eraser" → Cannot be definitively concluded. DOES NOT FOLLOW.

Step 4: Check for complementary pair.
- "Some pens are erasers" (I-type) and "No pen is an eraser" (E-type) form a COMPLEMENTARY PAIR.
- One of them MUST be true.

Either I or II follows (complementary pair).`,
    answer: "Either I or II follows",
    difficulty: "Medium"
  },
  {
    id: 4,
    question: "Statements: All books are pages. No page is a word. Some words are letters.\nConclusions: I. No book is a word. II. Some letters are not pages.",
    solution: `Step 1: Identify types.
- "All books are pages" → Type A
- "No page is a word" → Type E
- "Some words are letters" → Type I

Step 2: For Conclusion I (book-word):
- All books are pages (A) + No page is a word (E) → A + E → E: No book is a word. FOLLOWS.

Step 3: For Conclusion II (letter-page):
- No page is a word (E) → No word is a page (E-conversion).
- Some words are letters (I) + No word is a page (E) → I + E → O: Some letters are not pages?
- Actually: Some words are letters + No words are pages → We know some words are letters and no words are pages. But this tells us about words, not directly letters-pages.
- Rearranging: No page is a word, Some words are letters. Middle term = words.
- No words are pages (converted from No page is a word) + Some words are letters → E + I → O: Some letters are not pages. FOLLOWS.

Both I and II follow.`,
    answer: "Both I and II follow",
    difficulty: "Hard"
  },
  {
    id: 5,
    question: "Statements: Only doctors are surgeons. Some surgeons are teachers.\nConclusions: I. All surgeons are doctors. II. Some doctors are teachers.",
    solution: `Step 1: Translate "Only" statement.
- "Only doctors are surgeons" → All surgeons are doctors + Some doctors are surgeons.

Step 2: Premises become:
- All surgeons are doctors (Type A)
- Some surgeons are teachers (Type I)

Step 3: Check Conclusion I: "All surgeons are doctors"
- This is directly stated (from the "Only" translation). FOLLOWS.

Step 4: Check Conclusion II: "Some doctors are teachers"
- All surgeons are doctors + Some surgeons are teachers.
- Some surgeons are teachers → these surgeons are also doctors (since all surgeons are doctors).
- So some doctors are teachers. FOLLOWS.
- Formally: Some surgeons are teachers (I) + All surgeons are doctors (A, reversed: middle term = surgeons).
- Convert: Some teachers are surgeons (I→I) + All surgeons are doctors (A) → I + A → I: Some teachers are doctors → Some doctors are teachers (I→I).

Both I and II follow.`,
    answer: "Both I and II follow",
    difficulty: "Medium"
  },
  {
    id: 6,
    question: "Statements: All A are B. All B are C. No C are D.\nConclusions: I. No A are D. II. Some A being D is a possibility.",
    solution: `Step 1: Chain the premises.
- All A are B + All B are C → All A are C (A + A → A).
- All A are C + No C are D → No A are D (A + E → E).

Step 2: Check Conclusion I: "No A are D"
- Derived above: No A are D. FOLLOWS.

Step 3: Check Conclusion II: "Some A being D is a possibility"
- Since "No A are D" is DEFINITELY true, the possibility of "Some A are D" is FALSE.
- A definite negative blocks the positive possibility. DOES NOT FOLLOW.

Only I follows.`,
    answer: "Only I follows",
    difficulty: "Hard"
  },
  {
    id: 7,
    question: "Statements: Some cats are dogs. No dog is a bird. All birds are fish.\nConclusions: I. Some cats are not birds. II. No dog is a fish.",
    solution: `Step 1: For Conclusion I (cats-birds):
- Some cats are dogs (I) + No dog is a bird (E) → I + E → O: Some cats are not birds. FOLLOWS.

Step 2: For Conclusion II (dog-fish):
- No dog is a bird (E) + All birds are fish (A).
- Middle term = birds. No dog is a bird + All birds are fish.
- E + A: We know dogs and birds are separate, and birds are inside fish.
- But dogs could still be fish through some other relationship — no premise prevents dogs from being fish directly.
- Venn: Dogs are separate from birds. Birds are inside fish. Dogs could be inside fish, outside fish, or overlapping.
- Conclusion II: "No dog is a fish" → Not necessarily true. DOES NOT FOLLOW.

Only I follows.`,
    answer: "Only I follows",
    difficulty: "Hard"
  },
  {
    id: 8,
    question: "Statements: All mangoes are oranges. Some oranges are apples. No apple is a banana.\nConclusions: I. Some mangoes are apples. II. Some oranges are not bananas.",
    solution: `Step 1: For Conclusion I (mango-apple):
- All mangoes are oranges (A) + Some oranges are apples (I).
- Middle term = oranges, but the universal is "All mangoes are oranges" (mangoes ⊆ oranges).
- The "some oranges that are apples" may or may not be in the mango subset.
- A + I (where A's subject ≠ middle term of I): No valid conclusion about mangoes and apples.
- DOES NOT FOLLOW.

Step 2: For Conclusion II (oranges-bananas):
- Some oranges are apples (I) + No apple is a banana (E) → I + E → O: Some oranges are not bananas. FOLLOWS.

Only II follows.`,
    answer: "Only II follows",
    difficulty: "Medium"
  },
  {
    id: 9,
    question: "Coded Syllogism:\nCodes: A @ B means 'All A are B'; A # B means 'Some A are B'; A $ B means 'No A are B'\nStatements: P @ Q, Q $ R\nConclusions: I. P $ R   II. P # R",
    solution: `Step 1: Decode the statements.
- P @ Q → All P are Q (Type A)
- Q $ R → No Q are R (Type E)

Step 2: Combine: All P are Q + No Q are R → A + E → E: No P are R.

Step 3: Check conclusions.
- Conclusion I: P $ R → No P are R. This is exactly what we derived. FOLLOWS.
- Conclusion II: P # R → Some P are R. Since No P are R is definite, Some P are R is false. DOES NOT FOLLOW.

Only I follows.`,
    answer: "Only I follows",
    difficulty: "Medium"
  },
  {
    id: 10,
    question: "Statements: All squares are rectangles. All rectangles are parallelograms. All parallelograms are quadrilaterals. Some quadrilaterals are polygons.\nConclusions: I. All squares are quadrilaterals. II. Some polygons are squares.",
    solution: `Step 1: Chain universals.
- All squares are rectangles + All rectangles are parallelograms → All squares are parallelograms (A+A→A).
- All squares are parallelograms + All parallelograms are quadrilaterals → All squares are quadrilaterals (A+A→A).

Step 2: Check Conclusion I: "All squares are quadrilaterals" → Derived above. FOLLOWS.

Step 3: Check Conclusion II: "Some polygons are squares"
- All squares are quadrilaterals (A) + Some quadrilaterals are polygons (I).
- Middle term = quadrilaterals. "All squares are quadrilaterals" means squares ⊆ quadrilaterals.
- "Some quadrilaterals are polygons" — those quadrilaterals might or might not include squares.
- No definite conclusion about squares and polygons. DOES NOT FOLLOW.

Only I follows.`,
    answer: "Only I follows",
    difficulty: "Hard"
  }
];

export const easyMcqQuestions = [
  {
    id: 1,
    difficulty: "Medium",
    question: "Statements: Some rivers are mountains. All mountains are forests.\nConclusions: I. Some rivers are forests. II. All forests are rivers.",
    options: ["Only II follows", "Only I follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 1,
    explanation: "I + A combination: Some rivers are mountains + All mountains are forests → Some rivers are forests. Conclusion I follows. Conclusion II reverses a non-universal — invalid. Answer: Only I follows."
  },
  {
    id: 2,
    difficulty: "Easy",
    question: "Statements: All dogs are animals. All animals are living things.\nConclusions: I. All dogs are living things. II. Some living things are dogs.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 2,
    explanation: "A + A → A: All dogs are living things (I follows). Convert: Some living things are dogs (II follows). Both follow."
  },
  {
    id: 3,
    difficulty: "Medium",
    question: "Statements: No chair is a table. All tables are furniture.\nConclusions: I. No chair is furniture. II. Some furniture are not chairs.",
    options: ["Only I follows", "Both I and II follow", "Only II follows", "Neither I nor II follows"],
    correct: 2,
    explanation: "Chairs and tables are separate, tables are within furniture. Chairs could still be furniture through another path, so I doesn't follow. But since all tables are furniture and no table is a chair, those furniture items (tables) are not chairs — so Some furniture are not chairs (II follows). Answer: Only II follows."
  },
  {
    id: 4,
    difficulty: "Easy",
    question: "Statements: All pens are blue. All blue things are bright.\nConclusions: I. All pens are bright. II. All bright things are pens.",
    options: ["Only II follows", "Only I follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 1,
    explanation: "A + A → A: All pens are bright (I follows). II is illicit conversion of A-type — 'All bright are pens' doesn't follow from 'All pens are bright.' Answer: Only I follows."
  },
  {
    id: 5,
    difficulty: "Medium",
    question: "Statements: Some cats are rats. Some rats are bats.\nConclusions: I. Some cats are bats. II. No cat is a bat.",
    options: ["Only I follows", "Only II follows", "Either I or II follows", "Neither I nor II follows"],
    correct: 2,
    explanation: "I + I → No valid conclusion. Neither I nor II can be definitively concluded. However, 'Some cats are bats' (I-type) and 'No cat is a bat' (E-type) form a complementary pair — one must be true. Answer: Either I or II follows."
  },
  {
    id: 6,
    difficulty: "Medium",
    question: "Statements: All fruits are vegetables. No vegetable is a grain.\nConclusions: I. No fruit is a grain. II. Some grains are fruits.",
    options: ["Only II follows", "Only I follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 1,
    explanation: "A + E → E: All fruits are vegetables + No vegetable is a grain → No fruit is a grain (I follows). II contradicts I — if no fruit is a grain, then some grains cannot be fruits. Answer: Only I follows."
  },
  {
    id: 7,
    difficulty: "Easy",
    question: "Statements: No A is B. No B is C.\nConclusions: I. No A is C. II. Some A are C.",
    options: ["Only I follows", "Only II follows", "Either I or II follows", "Neither I nor II follows"],
    correct: 3,
    explanation: "E + E → No valid conclusion. Two universal negatives produce no definite relationship between A and C. A and C could overlap or be separate. Neither conclusion necessarily follows. Answer: Neither I nor II follows."
  },
  {
    id: 8,
    difficulty: "Medium",
    question: "Statements: All boys are students. Some students are athletes.\nConclusions: I. Some boys are athletes. II. Some athletes are students.",
    options: ["Only I follows", "Both I and II follow", "Only II follows", "Neither I nor II follows"],
    correct: 2,
    explanation: "All boys are students (A) + Some students are athletes (I): the 'some students' who are athletes may not be boys, so I doesn't follow. II: 'Some athletes are students' is the conversion of 'Some students are athletes' (I→I), which is always valid. Answer: Only II follows."
  },
  {
    id: 9,
    difficulty: "Easy",
    question: "Statements: Some apples are red. All red things are colors.\nConclusions: I. Some apples are colors. II. All colors are apples.",
    options: ["Only II follows", "Only I follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 1,
    explanation: "I + A → I: Some apples are red + All red things are colors → Some apples are colors (I follows). II is an illicit universal generalization. Answer: Only I follows."
  },
  {
    id: 10,
    difficulty: "Medium",
    question: "Statements: Only teachers are mentors. All mentors are guides.\nConclusions: I. All mentors are teachers. II. Some guides are teachers.",
    options: ["Only I follows", "Both I and II follow", "Only II follows", "Neither I nor II follows"],
    correct: 1,
    explanation: "'Only teachers are mentors' → All mentors are teachers (I follows). All mentors are teachers + All mentors are guides → Some teachers are mentors and some guides are mentors → Since all mentors are teachers, some guides are teachers (II follows). Both follow."
  },
  {
    id: 11,
    difficulty: "Medium",
    question: "Statements: All roses are flowers. Some flowers are thorns. No thorn is a leaf.\nConclusions: I. Some roses are thorns. II. Some flowers are not leaves.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 1,
    explanation: "For I: All roses are flowers + Some flowers are thorns → A + I (but middle term 'flowers' is predicate in first premise) → No valid conclusion about roses and thorns. I doesn't follow. For II: Some flowers are thorns + No thorn is a leaf → I + E → O: Some flowers are not leaves. II follows. Answer: Only II follows."
  },
  {
    id: 12,
    difficulty: "Easy",
    question: "Statements: No cat is a dog.\nConclusions: I. No dog is a cat. II. Some cats are not dogs.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 2,
    explanation: "E-type conversion: 'No cat is a dog' → 'No dog is a cat' (I follows). Implicit: 'No cat is a dog' → 'Some cats are not dogs' (E implies O) (II follows). Both follow."
  },
  {
    id: 13,
    difficulty: "Medium",
    question: "Statements: Some kings are queens. No queen is a knight. All knights are warriors.\nConclusions: I. Some kings are not knights. II. No queen is a warrior.",
    options: ["Only II follows", "Only I follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 1,
    explanation: "For I: Some kings are queens + No queen is a knight → I + E → O: Some kings are not knights. I follows. For II: No queen is a knight + All knights are warriors → E + A. Middle term = knights. No queen is a knight means queens are outside knights. But queens could still be warriors through another path. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 14,
    difficulty: "Easy",
    question: "Statements: All books are novels. All novels are stories. All stories are fictions.\nConclusions: I. All books are fictions. II. All novels are fictions.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 2,
    explanation: "Nested chain: books ⊂ novels ⊂ stories ⊂ fictions. All books are fictions (chain A+A+A→A), I follows. All novels are fictions (A+A→A), II follows. Both follow."
  },
  {
    id: 15,
    difficulty: "Medium",
    question: "Statements: All doctors are engineers. Some engineers are painters.\nConclusions: I. Some doctors are painters. II. Some painters are engineers.",
    options: ["Only I follows", "Both I and II follow", "Only II follows", "Neither I nor II follows"],
    correct: 2,
    explanation: "All doctors are engineers + Some engineers are painters → The 'some engineers' who are painters may not be in the doctor subset. I doesn't follow. II: Convert 'Some engineers are painters' → 'Some painters are engineers' (I→I). II follows. Answer: Only II follows."
  },
  {
    id: 16,
    difficulty: "Easy",
    question: "Statements: Some A are B. All B are C.\nConclusions: I. Some A are C. II. All A are C.",
    options: ["Only II follows", "Only I follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 1,
    explanation: "I + A → I: Some A are B + All B are C → Some A are C (I follows). II ('All A are C') is too strong — only 'some' A are known to be B. Answer: Only I follows."
  },
  {
    id: 17,
    difficulty: "Medium",
    question: "Statements: All phones are gadgets. No gadget is a toy.\nConclusions: I. No phone is a toy. II. Some toys are phones.",
    options: ["Only II follows", "Only I follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 1,
    explanation: "A + E → E: All phones are gadgets + No gadget is a toy → No phone is a toy. I follows. II says 'Some toys are phones,' which contradicts 'No phone is a toy.' II doesn't follow. Answer: Only I follows."
  },
  {
    id: 18,
    difficulty: "Medium",
    question: "Statements: Some stars are moons. All moons are planets. No planet is a comet.\nConclusions: I. Some stars are planets. II. Some stars are not comets.",
    options: ["Only I follows", "Both I and II follow", "Only II follows", "Neither I nor II follows"],
    correct: 1,
    explanation: "Some stars are moons + All moons are planets → I + A → I: Some stars are planets (I follows). Some stars are planets + No planet is a comet → I + E → O: Some stars are not comets (II follows). Both follow."
  },
  {
    id: 19,
    difficulty: "Easy",
    question: "Statements: All cars are vehicles.\nConclusions: I. Some vehicles are cars. II. All vehicles are cars.",
    options: ["Only II follows", "Both I and II follow", "Neither I nor II follows", "Only I follows"],
    correct: 3,
    explanation: "Conversion of A-type: 'All cars are vehicles' → 'Some vehicles are cars' (A→I). I follows. II is illicit conversion — 'All vehicles are cars' is not valid. Answer: Only I follows."
  },
  {
    id: 20,
    difficulty: "Medium",
    question: "Statements: No bird is a stone. Some stones are diamonds.\nConclusions: I. Some diamonds are not birds. II. All diamonds are birds.",
    options: ["Only II follows", "Both I and II follow", "Neither I nor II follows", "Only I follows"],
    correct: 3,
    explanation: "No bird is a stone → No stone is a bird (E→E). Some stones are diamonds + No stone is a bird → I + E → O: Some diamonds are not birds. I follows. II contradicts this. Answer: Only I follows."
  },
  {
    id: 21,
    difficulty: "Medium",
    question: "Statements: Only a few teachers are researchers. All researchers are scholars.\nConclusions: I. Some teachers are scholars. II. Some teachers are not researchers.",
    options: ["Only I follows", "Both I and II follow", "Only II follows", "Neither I nor II follows"],
    correct: 1,
    explanation: "'Only a few teachers are researchers' → Some teachers are researchers + Some teachers are not researchers. II follows directly. Some teachers are researchers + All researchers are scholars → I + A → I: Some teachers are scholars. I follows. Both follow."
  },
  {
    id: 22,
    difficulty: "Medium",
    question: "Statements: All cups are mugs. Some mugs are glasses. All glasses are bottles.\nConclusions: I. Some mugs are bottles. II. All cups are bottles.",
    options: ["Only II follows", "Both I and II follow", "Neither I nor II follows", "Only I follows"],
    correct: 3,
    explanation: "For I: Some mugs are glasses + All glasses are bottles → I + A → I: Some mugs are bottles. I follows. For II: All cups are mugs + Some mugs are glasses → A + I (middle term = mugs is predicate of A) → No valid conclusion linking cups to glasses/bottles. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 23,
    difficulty: "Easy",
    question: "Statements: Some X are Y. Some Y are Z.\nConclusions: I. Some X are Z. II. All Y are Z.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 3,
    explanation: "I + I → No valid conclusion. Two particular affirmatives cannot produce any definite conclusion. Neither I (Some X are Z) nor II (All Y are Z) follows. Answer: Neither I nor II follows."
  },
  {
    id: 24,
    difficulty: "Medium",
    question: "Statements: All tigers are lions. No lion is a deer. Some deer are rabbits.\nConclusions: I. No tiger is a deer. II. Some rabbits are not lions.",
    options: ["Only I follows", "Both I and II follow", "Only II follows", "Neither I nor II follows"],
    correct: 1,
    explanation: "For I: All tigers are lions + No lion is a deer → A + E → E: No tiger is a deer. I follows. For II: No lion is a deer → No deer is a lion. Some deer are rabbits + No deer is a lion. We need rabbits-lions. Some deer are rabbits + No deer is a lion → Rearranged: Some rabbits are deer (I→I) + No deer is a lion (E) → I + E → O: Some rabbits are not lions. II follows. Both follow."
  },
  {
    id: 25,
    difficulty: "Easy",
    question: "Statements: All oranges are fruits. Some fruits are sweet.\nConclusions: I. Some oranges are sweet. II. Some sweet things are fruits.",
    options: ["Only I follows", "Both I and II follow", "Only II follows", "Neither I nor II follows"],
    correct: 2,
    explanation: "All oranges are fruits + Some fruits are sweet: middle term 'fruits' is predicate of A-type, so no valid link to oranges. I doesn't follow. 'Some fruits are sweet' converts to 'Some sweet things are fruits' (I→I). II follows. Answer: Only II follows."
  },
  {
    id: 26,
    difficulty: "Medium",
    question: "Statements: All poets are dreamers. All dreamers are thinkers. Some thinkers are writers.\nConclusions: I. All poets are thinkers. II. Some writers are poets.",
    options: ["Only II follows", "Both I and II follow", "Neither I nor II follows", "Only I follows"],
    correct: 3,
    explanation: "All poets are dreamers + All dreamers are thinkers → A + A → A: All poets are thinkers (I follows). For II: All poets are thinkers + Some thinkers are writers → A + I with middle term as predicate of A → No valid conclusion. The 'some thinkers' who are writers may not include poets. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 27,
    difficulty: "Medium",
    question: "Statements: No man is a machine. All machines are robots.\nConclusions: I. No man is a robot. II. Some robots are not men.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 1,
    explanation: "No man is a machine + All machines are robots. Middle term = machines. No man is a machine means men and machines are separate. Machines are inside robots. But men could still be robots through a different route. I ('No man is a robot') doesn't necessarily follow. For II: All machines are robots → Some robots are machines (A→I). No machine is a man → those robots that are machines are not men → Some robots are not men. II follows. Answer: Only II follows."
  },
  {
    id: 28,
    difficulty: "Medium",
    question: "Statements: Some books are pens. All pens are pencils.\nConclusions: I. Some books are pencils. II. Some pencils are books.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 2,
    explanation: "I + A → I: Some books are pens + All pens are pencils → Some books are pencils (I follows). Convert: Some pencils are books (I→I, II follows). Both follow."
  },
  {
    id: 29,
    difficulty: "Medium",
    question: "Statements: All squares are circles. All circles are triangles.\nConclusions: I. All squares are triangles. II. Some circles are squares.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 2,
    explanation: "A + A → A: All squares are triangles (I follows). Convert 'All squares are circles' → 'Some circles are squares' (A→I, II follows). Both follow."
  },
  {
    id: 30,
    difficulty: "Medium",
    question: "Statements: All windows are doors. No door is a wall. All walls are roofs.\nConclusions: I. No window is a wall. II. Some roofs are walls.",
    options: ["Only I follows", "Both I and II follow", "Only II follows", "Neither I nor II follows"],
    correct: 1,
    explanation: "For I: All windows are doors + No door is a wall → A + E → E: No window is a wall. I follows. For II: All walls are roofs → Convert: Some roofs are walls (A→I). II follows. Both follow."
  },
  {
    id: 31,
    difficulty: "Easy",
    question: "Statements: Some dogs are cats.\nConclusions: I. Some cats are dogs. II. All dogs are cats.",
    options: ["Only II follows", "Both I and II follow", "Neither I nor II follows", "Only I follows"],
    correct: 3,
    explanation: "I-type conversion: 'Some dogs are cats' → 'Some cats are dogs' (I→I). I follows. II ('All dogs are cats') is a universal claim not supported by a particular premise. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 32,
    difficulty: "Medium",
    question: "Statements: All buses are trains. Some trains are planes. No plane is a ship.\nConclusions: I. Some buses are planes. II. Some trains are not ships.",
    options: ["Only I follows", "Both I and II follow", "Only II follows", "Neither I nor II follows"],
    correct: 2,
    explanation: "For I: All buses are trains + Some trains are planes → middle term 'trains' is predicate of A → No valid conclusion about buses and planes. I doesn't follow. For II: Some trains are planes + No plane is a ship → I + E → O: Some trains are not ships. II follows. Answer: Only II follows."
  },
  {
    id: 33,
    difficulty: "Easy",
    question: "Statements: All teachers are humans. All humans are mortals.\nConclusions: I. Some mortals are teachers. II. All teachers are mortals.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 2,
    explanation: "A + A → A: All teachers are mortals (II follows). Convert: Some mortals are teachers (A→I, I follows). Both follow."
  },
  {
    id: 34,
    difficulty: "Medium",
    question: "Statements: No fish is a bird. All birds are insects.\nConclusions: I. No fish is an insect. II. Some insects are not fish.",
    options: ["Only I follows", "Both I and II follow", "Only II follows", "Neither I nor II follows"],
    correct: 2,
    explanation: "No fish is a bird + All birds are insects. Fish and birds are separate. Birds are inside insects. But fish could still be insects directly. I ('No fish is an insect') is not guaranteed. For II: All birds are insects → Some insects are birds. No fish is a bird → Some insects (birds) are not fish. II follows. Answer: Only II follows."
  },
  {
    id: 35,
    difficulty: "Easy",
    question: "Statements: All rivers are lakes. All lakes are oceans. All oceans are seas.\nConclusions: I. All rivers are seas. II. All lakes are seas.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 2,
    explanation: "Nested chain: rivers ⊂ lakes ⊂ oceans ⊂ seas. All rivers are seas (A+A+A→A, I follows). All lakes are seas (A+A→A, II follows). Both follow."
  },
  {
    id: 36,
    difficulty: "Medium",
    question: "Statements: Some papers are books. No book is a pen. Some pens are inks.\nConclusions: I. Some papers are not pens. II. Some inks are not books.",
    options: ["Only I follows", "Both I and II follow", "Only II follows", "Neither I nor II follows"],
    correct: 1,
    explanation: "For I: Some papers are books + No book is a pen → I + E → O: Some papers are not pens. I follows. For II: Some pens are inks (I) + No book is a pen → No pen is a book → Some inks are pens (I→I). Some inks are pens + No pen is a book → Actually, rearrange: Some pens are inks + No book is a pen → No pen is a book (E→E). Some inks are pens + No pen is a book → I + E → O: Some inks are not books. II follows. Both follow."
  },
  {
    id: 37,
    difficulty: "Medium",
    question: "Statements: All singers are dancers. No dancer is a painter. All painters are artists.\nConclusions: I. No singer is a painter. II. No singer is an artist.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 0,
    explanation: "For I: All singers are dancers + No dancer is a painter → A + E → E: No singer is a painter. I follows. For II: No singer is a painter + All painters are artists → Singers and painters are separate. Painters are inside artists. But singers could be artists through another route. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 38,
    difficulty: "Easy",
    question: "Statements: All cows are animals. Some animals are wild.\nConclusions: I. Some cows are wild. II. Some wild things are animals.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 1,
    explanation: "All cows are animals + Some animals are wild: middle term 'animals' is predicate of A-type, so no valid conclusion for cows-wild. I doesn't follow. 'Some animals are wild' → 'Some wild things are animals' (I→I). II follows. Answer: Only II follows."
  },
  {
    id: 39,
    difficulty: "Medium",
    question: "Statements: All red things are hot. Some hot things are bright. All bright things are glowing.\nConclusions: I. Some hot things are glowing. II. All red things are glowing.",
    options: ["Only II follows", "Both I and II follow", "Neither I nor II follows", "Only I follows"],
    correct: 3,
    explanation: "For I: Some hot things are bright + All bright things are glowing → I + A → I: Some hot things are glowing. I follows. For II: All red are hot + Some hot are bright → no valid link from red to bright (A + I with predicate middle). Cannot chain to glowing. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 40,
    difficulty: "Easy",
    question: "Statements: No X is Y.\nConclusions: I. No Y is X. II. Some X are Y.",
    options: ["Only II follows", "Both I and II follow", "Neither I nor II follows", "Only I follows"],
    correct: 3,
    explanation: "E-type converts to E-type: 'No X is Y' → 'No Y is X' (I follows). II ('Some X are Y') directly contradicts the premise 'No X is Y.' II doesn't follow. Answer: Only I follows."
  },
  {
    id: 41,
    difficulty: "Medium",
    question: "Statements: All keys are locks. Some locks are doors. No door is a window.\nConclusions: I. Some keys are doors. II. Some locks are not windows.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 1,
    explanation: "For I: All keys are locks + Some locks are doors → A + I with predicate middle → No valid conclusion about keys and doors. I doesn't follow. For II: Some locks are doors + No door is a window → I + E → O: Some locks are not windows. II follows. Answer: Only II follows."
  },
  {
    id: 42,
    difficulty: "Medium",
    question: "Statements: All elephants are heavy. All heavy things are strong. No strong thing is weak.\nConclusions: I. All elephants are strong. II. No elephant is weak.",
    options: ["Only I follows", "Both I and II follow", "Only II follows", "Neither I nor II follows"],
    correct: 1,
    explanation: "All elephants are heavy + All heavy are strong → A+A→A: All elephants are strong (I follows). All elephants are strong + No strong is weak → A+E→E: No elephant is weak (II follows). Both follow."
  },
  {
    id: 43,
    difficulty: "Easy",
    question: "Statements: Some roses are red. Some red things are beautiful.\nConclusions: I. Some roses are beautiful. II. All red things are roses.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 3,
    explanation: "I + I → No valid conclusion. Two particular affirmatives yield nothing definite about roses and beautiful. I doesn't follow. II is an unwarranted universal. Neither follows."
  },
  {
    id: 44,
    difficulty: "Medium",
    question: "Statements: All actors are performers. Some performers are singers. All singers are musicians.\nConclusions: I. Some performers are musicians. II. Some actors are musicians.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 0,
    explanation: "For I: Some performers are singers + All singers are musicians → I + A → I: Some performers are musicians. I follows. For II: All actors are performers + Some performers are singers → A + I (predicate middle) → No valid conclusion about actors-singers/musicians. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 45,
    difficulty: "Medium",
    question: "Statements: No sun is a moon. All moons are stars. Some stars are planets.\nConclusions: I. Some stars are not suns. II. No sun is a star.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 0,
    explanation: "No sun is a moon → No moon is a sun. All moons are stars → Some stars are moons (A→I). Those moons (which are stars) are not suns. So some stars are not suns. I follows. For II: suns could be stars through another path (no restriction prevents it). II doesn't follow. Answer: Only I follows."
  },
  {
    id: 46,
    difficulty: "Medium",
    question: "Statements: All balls are round. All round things are circular.\nConclusions: I. Some circular things are balls. II. All balls are circular.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 2,
    explanation: "A + A → A: All balls are circular (II follows). Convert: Some circular things are balls (A→I, I follows). Both follow."
  },
  {
    id: 47,
    difficulty: "Medium",
    question: "Statements: All mountains are hills. No hill is a valley. Some valleys are plains.\nConclusions: I. No mountain is a valley. II. Some plains are not hills.",
    options: ["Only I follows", "Only II follows", "Neither I nor II follows", "Both I and II follow"],
    correct: 3,
    explanation: "For I: All mountains are hills + No hill is a valley → A + E → E: No mountain is a valley. I follows. For II: No hill is a valley → No valley is a hill. Some valleys are plains + No valley is a hill → Some plains are valleys (I→I) + No valley is a hill → I + E → O: Some plains are not hills. II follows. Both follow."
  },
  {
    id: 48,
    difficulty: "Easy",
    question: "Statements: All mangoes are fruits. No fruit is a vegetable.\nConclusions: I. No mango is a vegetable. II. Some mangoes are vegetables.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 0,
    explanation: "A + E → E: All mangoes are fruits + No fruit is a vegetable → No mango is a vegetable. I follows. II directly contradicts this. Answer: Only I follows."
  },
  {
    id: 49,
    difficulty: "Medium",
    question: "Statements: Some painters are sculptors. All sculptors are artists. No artist is an engineer.\nConclusions: I. Some painters are artists. II. Some painters are not engineers.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 2,
    explanation: "Some painters are sculptors + All sculptors are artists → I + A → I: Some painters are artists (I follows). Some painters are artists + No artist is an engineer → I + E → O: Some painters are not engineers (II follows). Both follow."
  },
  {
    id: 50,
    difficulty: "Medium",
    question: "Statements: All cars are bikes. No bike is a truck.\nConclusions: I. No car is a truck. II. Some bikes are cars.",
    options: ["Only I follows", "Only II follows", "Neither I nor II follows", "Both I and II follow"],
    correct: 3,
    explanation: "A + E → E: No car is a truck (I follows). Convert 'All cars are bikes' → 'Some bikes are cars' (A→I, II follows). Both follow."
  },
  {
    id: 51,
    difficulty: "Medium",
    question: "Statements: All roses are jasmine. Some jasmine are lilies.\nConclusions: I. Some roses are lilies. II. Some lilies are jasmine.",
    options: ["Only I follows", "Both I and II follow", "Only II follows", "Neither I nor II follows"],
    correct: 2,
    explanation: "All roses are jasmine + Some jasmine are lilies → A + I (predicate middle) → No valid conclusion about roses-lilies. I doesn't follow. 'Some jasmine are lilies' → 'Some lilies are jasmine' (I→I). II follows. Answer: Only II follows."
  },
  {
    id: 52,
    difficulty: "Medium",
    question: "Statements: All planets are celestial. All celestial things are universal.\nConclusions: I. All planets are universal. II. Some universal things are celestial.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 2,
    explanation: "A + A → A: All planets are universal (I follows). Convert 'All celestial are universal' → 'Some universal are celestial' (A→I, II follows). Both follow."
  },
  {
    id: 53,
    difficulty: "Medium",
    question: "Statements: No pen is an eraser. Some erasers are sharpeners. All sharpeners are tools.\nConclusions: I. Some erasers are tools. II. No pen is a tool.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 0,
    explanation: "For I: Some erasers are sharpeners + All sharpeners are tools → I + A → I: Some erasers are tools. I follows. For II: No pen is an eraser + Some erasers are tools → this chain doesn't establish pen-tool relation. Pens could be tools. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 54,
    difficulty: "Medium",
    question: "Statements: Some hats are caps. All caps are helmets. No helmet is a crown.\nConclusions: I. Some hats are helmets. II. No cap is a crown.",
    options: ["Only I follows", "Only II follows", "Neither I nor II follows", "Both I and II follow"],
    correct: 3,
    explanation: "For I: Some hats are caps + All caps are helmets → I + A → I: Some hats are helmets. I follows. For II: All caps are helmets + No helmet is a crown → A + E → E: No cap is a crown. II follows. Both follow."
  },
  {
    id: 55,
    difficulty: "Medium",
    question: "Statements: All rings are bracelets. Some bracelets are necklaces. No necklace is a chain.\nConclusions: I. Some rings are necklaces. II. Some bracelets are not chains.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 1,
    explanation: "For I: All rings are bracelets + Some bracelets are necklaces → A + I (predicate middle) → No valid conclusion. I doesn't follow. For II: Some bracelets are necklaces + No necklace is a chain → I + E → O: Some bracelets are not chains. II follows. Answer: Only II follows."
  },
  {
    id: 56,
    difficulty: "Easy",
    question: "Statements: All cats are mammals. All mammals are animals.\nConclusions: I. All cats are animals. II. All animals are cats.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 0,
    explanation: "A + A → A: All cats are animals (I follows). II is illicit A-type reversal. Not all animals are cats. Answer: Only I follows."
  },
  {
    id: 57,
    difficulty: "Medium",
    question: "Statements: All desks are tables. No table is a chair. All chairs are furniture.\nConclusions: I. No desk is a chair. II. Some furniture are not desks.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 2,
    explanation: "For I: All desks are tables + No table is a chair → A + E → E: No desk is a chair. I follows. For II: All chairs are furniture → Some furniture are chairs. No desk is a chair → those furniture that are chairs are not desks → Some furniture are not desks. II follows. Both follow."
  },
  {
    id: 58,
    difficulty: "Medium",
    question: "Statements: Some clouds are rains. All rains are storms. Some storms are floods.\nConclusions: I. Some clouds are storms. II. All rains are floods.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 0,
    explanation: "Some clouds are rains + All rains are storms → I + A → I: Some clouds are storms (I follows). For II: All rains are storms + Some storms are floods → A + I (predicate middle) → No valid conclusion about rains-floods. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 59,
    difficulty: "Medium",
    question: "Statements: No bird can swim. All fish can swim.\nConclusions: I. No bird is a fish. II. No fish is a bird.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 2,
    explanation: "No bird can swim + All fish can swim → All fish are swimmers and no bird is a swimmer → fish are within 'can swim,' birds are outside 'can swim' → No fish is a bird. II follows. Convert: No bird is a fish (E→E). I follows. Both follow."
  },
  {
    id: 60,
    difficulty: "Medium",
    question: "Statements: All metals are conductors. All conductors are useful. Some useful things are expensive.\nConclusions: I. All metals are useful. II. Some expensive things are conductors.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 0,
    explanation: "All metals are conductors + All conductors are useful → A + A → A: All metals are useful (I follows). For II: All conductors are useful + Some useful are expensive → A + I (predicate middle) → No valid link from conductors to expensive. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 61,
    difficulty: "Medium",
    question: "Statements: Some soldiers are officers. All officers are brave. All brave people are honored.\nConclusions: I. Some soldiers are honored. II. All officers are honored.",
    options: ["Only I follows", "Only II follows", "Neither I nor II follows", "Both I and II follow"],
    correct: 3,
    explanation: "All officers are brave + All brave are honored → A + A → A: All officers are honored (II follows). Some soldiers are officers + All officers are honored → I + A → I: Some soldiers are honored (I follows). Both follow."
  },
  {
    id: 62,
    difficulty: "Medium",
    question: "Statements: No flower is a weed. All weeds are plants.\nConclusions: I. No flower is a plant. II. Some plants are not flowers.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 1,
    explanation: "No flower is a weed + All weeds are plants. Flowers and weeds are separate. Weeds are inside plants. Flowers could still be plants. I doesn't follow. But all weeds are plants and no weed is a flower → some plants (weeds) are not flowers. II follows. Answer: Only II follows."
  },
  {
    id: 63,
    difficulty: "Medium",
    question: "Statements: All A are B.\nConclusions: I. Some A are B. II. Some B are A.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 2,
    explanation: "From 'All A are B': Implicit I-type: 'Some A are B' (I follows). Convert A→I: 'Some B are A' (II follows). Both follow."
  },
  {
    id: 64,
    difficulty: "Medium",
    question: "Statements: All diamonds are gems. All gems are precious. No precious thing is cheap.\nConclusions: I. No diamond is cheap. II. All gems are not cheap.",
    options: ["Only I follows", "Only II follows", "Neither I nor II follows", "Both I and II follow"],
    correct: 3,
    explanation: "All diamonds are gems + All gems are precious → A + A → A: All diamonds are precious. All diamonds are precious + No precious is cheap → A + E → E: No diamond is cheap (I follows). All gems are precious + No precious is cheap → A + E → E: No gem is cheap, i.e. All gems are not cheap (II follows). Both follow."
  },
  {
    id: 65,
    difficulty: "Medium",
    question: "Statements: Some teachers are students. No student is a principal.\nConclusions: I. Some teachers are not principals. II. No teacher is a principal.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 0,
    explanation: "Some teachers are students + No student is a principal → I + E → O: Some teachers are not principals (I follows). For II: Not all teachers need be students, and non-student teachers could be principals. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 66,
    difficulty: "Medium",
    question: "Statements: All novels are fiction. Some fiction are classics. No classic is modern.\nConclusions: I. Some fiction are not modern. II. All novels are modern.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 0,
    explanation: "Some fiction are classics + No classic is modern → I + E → O: Some fiction are not modern (I follows). For II: All novels are fiction + relationship of fiction to modern is only partial. Cannot conclude all novels are modern (and given some fiction aren't modern). II doesn't follow. Answer: Only I follows."
  },
  {
    id: 67,
    difficulty: "Easy",
    question: "Statements: All ships are boats. No boat is a car.\nConclusions: I. No ship is a car. II. Some boats are ships.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 2,
    explanation: "A + E → E: No ship is a car (I follows). Convert 'All ships are boats' → 'Some boats are ships' (A→I, II follows). Both follow."
  },
  {
    id: 68,
    difficulty: "Medium",
    question: "Statements: All ice creams are cold. All cold things are frozen. Some frozen things are hard.\nConclusions: I. All ice creams are frozen. II. Some cold things are hard.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 0,
    explanation: "All ice creams are cold + All cold are frozen → A + A → A: All ice creams are frozen (I follows). All cold are frozen + Some frozen are hard → A + I (predicate middle) → No valid conclusion for cold-hard. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 69,
    difficulty: "Medium",
    question: "Statements: Some dogs are pets. All pets are friendly. No friendly thing is dangerous.\nConclusions: I. Some dogs are friendly. II. Some dogs are not dangerous.",
    options: ["Only I follows", "Only II follows", "Neither I nor II follows", "Both I and II follow"],
    correct: 3,
    explanation: "Some dogs are pets + All pets are friendly → I + A → I: Some dogs are friendly (I follows). Some dogs are friendly + No friendly is dangerous → I + E → O: Some dogs are not dangerous (II follows). Both follow."
  },
  {
    id: 70,
    difficulty: "Medium",
    question: "Statements: All pens are inks. Some inks are bottles. All bottles are caps.\nConclusions: I. Some inks are caps. II. Some pens are caps.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 0,
    explanation: "For I: Some inks are bottles + All bottles are caps → I + A → I: Some inks are caps. I follows. For II: All pens are inks + Some inks are bottles → A + I (predicate middle) → No valid conclusion about pens-bottles-caps. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 71,
    difficulty: "Medium",
    question: "Statements: No tree is a flower. All flowers are seeds.\nConclusions: I. No tree is a seed. II. Some seeds are flowers.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 1,
    explanation: "No tree is a flower + All flowers are seeds. Trees and flowers are separate, flowers inside seeds. Trees could still be seeds. I doesn't follow. Convert 'All flowers are seeds' → 'Some seeds are flowers' (A→I). II follows. Answer: Only II follows."
  },
  {
    id: 72,
    difficulty: "Medium",
    question: "Statements: All students are learners. All learners are readers.\nConclusions: I. All students are readers. II. Some readers are learners.",
    options: ["Only I follows", "Only II follows", "Neither I nor II follows", "Both I and II follow"],
    correct: 3,
    explanation: "A + A → A: All students are readers (I follows). Convert 'All learners are readers' → 'Some readers are learners' (A→I, II follows). Both follow."
  },
  {
    id: 73,
    difficulty: "Medium",
    question: "Statements: Some heroes are legends. No legend is a myth. All myths are stories.\nConclusions: I. Some heroes are not myths. II. No legend is a story.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 0,
    explanation: "For I: Some heroes are legends + No legend is a myth → I + E → O: Some heroes are not myths. I follows. For II: No legend is a myth + All myths are stories. Legends and myths are separate, myths inside stories. Legends could still be stories. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 74,
    difficulty: "Medium",
    question: "Statements: All jackets are coats. Some coats are sweaters. No sweater is a vest.\nConclusions: I. Some jackets are sweaters. II. Some coats are not vests.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 1,
    explanation: "For I: All jackets are coats + Some coats are sweaters → A + I (predicate middle) → No valid conclusion. I doesn't follow. For II: Some coats are sweaters + No sweater is a vest → I + E → O: Some coats are not vests. II follows. Answer: Only II follows."
  },
  {
    id: 75,
    difficulty: "Medium",
    question: "Statements: All circles are ovals. All ovals are shapes. No shape is a line.\nConclusions: I. No circle is a line. II. All circles are shapes.",
    options: ["Only I follows", "Only II follows", "Neither I nor II follows", "Both I and II follow"],
    correct: 3,
    explanation: "All circles are ovals + All ovals are shapes → A + A → A: All circles are shapes (II follows). All circles are shapes + No shape is a line → A + E → E: No circle is a line (I follows). Both follow."
  },
  {
    id: 76,
    difficulty: "Medium",
    question: "Statements: Some toys are dolls. All dolls are plastic.\nConclusions: I. Some toys are plastic. II. All plastic things are dolls.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 0,
    explanation: "I + A → I: Some toys are dolls + All dolls are plastic → Some toys are plastic (I follows). II is illicit A-type reversal. Answer: Only I follows."
  },
  {
    id: 77,
    difficulty: "Medium",
    question: "Statements: All parks are gardens. Some gardens are forests. All forests are green.\nConclusions: I. Some gardens are green. II. All parks are green.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 0,
    explanation: "For I: Some gardens are forests + All forests are green → I + A → I: Some gardens are green. I follows. For II: All parks are gardens + Some gardens are forests → A + I (predicate middle) → No valid conclusion about parks-forests-green. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 78,
    difficulty: "Medium",
    question: "Statements: No city is a village. All villages are towns.\nConclusions: I. No city is a town. II. Some towns are not cities.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 1,
    explanation: "No city is a village + All villages are towns. Cities and villages are separate. Villages inside towns. Cities could still be towns. I doesn't follow. Some towns are villages (A→I) and no village is a city → Some towns (villages) are not cities. II follows. Answer: Only II follows."
  },
  {
    id: 79,
    difficulty: "Medium",
    question: "Statements: All kings are rulers. All rulers are powerful. Some powerful people are corrupt.\nConclusions: I. All kings are powerful. II. Some rulers are corrupt.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 0,
    explanation: "All kings are rulers + All rulers are powerful → A + A → A: All kings are powerful (I follows). For II: All rulers are powerful + Some powerful are corrupt → A + I (predicate middle) → No valid conclusion. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 80,
    difficulty: "Easy",
    question: "Statements: No apple is a banana. No banana is a cherry.\nConclusions: I. No apple is a cherry. II. Some apples are cherries.",
    options: ["Only I follows", "Only II follows", "Either I or II follows", "Neither I nor II follows"],
    correct: 3,
    explanation: "E + E → No valid conclusion. Two universal negatives cannot produce any definite relationship between apples and cherries. Apples and cherries could overlap or be separate. Neither follows."
  },
  {
    id: 81,
    difficulty: "Medium",
    question: "Statements: All guitars are instruments. Some instruments are expensive. No expensive thing is free.\nConclusions: I. Some instruments are not free. II. All guitars are not free.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 0,
    explanation: "Some instruments are expensive + No expensive thing is free → I + E → O: Some instruments are not free (I follows). For II: All guitars are instruments, but we can't chain to 'not free' since guitars may not be the expensive instruments. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 82,
    difficulty: "Medium",
    question: "Statements: All lakes are rivers. Some rivers are ponds. No pond is a puddle.\nConclusions: I. Some rivers are not puddles. II. No lake is a puddle.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 0,
    explanation: "For I: Some rivers are ponds + No pond is a puddle → I + E → O: Some rivers are not puddles. I follows. For II: All lakes are rivers, but we can't chain from lakes through rivers to puddles (rivers-ponds is only partial). II doesn't follow. Answer: Only I follows."
  },
  {
    id: 83,
    difficulty: "Medium",
    question: "Statements: Some shoes are sandals. All sandals are leather. All leather is durable.\nConclusions: I. Some shoes are durable. II. All sandals are durable.",
    options: ["Only I follows", "Only II follows", "Neither I nor II follows", "Both I and II follow"],
    correct: 3,
    explanation: "All sandals are leather + All leather is durable → A + A → A: All sandals are durable (II follows). Some shoes are sandals + All sandals are durable → I + A → I: Some shoes are durable (I follows). Both follow."
  },
  {
    id: 84,
    difficulty: "Medium",
    question: "Statements: All candles are wax. No wax is fire. Some fires are heat.\nConclusions: I. No candle is fire. II. Some heat is not wax.",
    options: ["Only I follows", "Only II follows", "Neither I nor II follows", "Both I and II follow"],
    correct: 3,
    explanation: "For I: All candles are wax + No wax is fire → A + E → E: No candle is fire. I follows. For II: No wax is fire → No fire is wax. Some fires are heat → Some heat is fire (I→I). Some heat is fire + No fire is wax → I + E → O: Some heat is not wax. II follows. Both follow."
  },
  {
    id: 85,
    difficulty: "Medium",
    question: "Statements: All paints are colors. Some colors are bright. No bright thing is dull.\nConclusions: I. Some paints are bright. II. Some colors are not dull.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 1,
    explanation: "For I: All paints are colors + Some colors are bright → A + I (predicate middle) → No valid conclusion. I doesn't follow. For II: Some colors are bright + No bright thing is dull → I + E → O: Some colors are not dull. II follows. Answer: Only II follows."
  },
  {
    id: 86,
    difficulty: "Medium",
    question: "Statements: All trains are fast. Some fast things are safe. All safe things are reliable.\nConclusions: I. Some fast things are reliable. II. All trains are reliable.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 0,
    explanation: "For I: Some fast are safe + All safe are reliable → I + A → I: Some fast things are reliable. I follows. For II: All trains are fast + Some fast are safe → A + I (predicate middle) → no link from trains to safe/reliable. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 87,
    difficulty: "Medium",
    question: "Statements: Some roses are thorns. No thorn is soft. All soft things are gentle.\nConclusions: I. Some roses are not soft. II. No thorn is gentle.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 0,
    explanation: "For I: Some roses are thorns + No thorn is soft → I + E → O: Some roses are not soft. I follows. For II: No thorn is soft + All soft are gentle. Thorns are outside soft, soft inside gentle. But thorns could be gentle through another path. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 88,
    difficulty: "Medium",
    question: "Statements: All bottles are containers. All containers are objects. Some objects are fragile.\nConclusions: I. All bottles are objects. II. Some containers are fragile.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 0,
    explanation: "A + A → A: All bottles are objects (I follows). All containers are objects + Some objects are fragile → A + I (predicate middle) → No valid conclusion about containers-fragile. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 89,
    difficulty: "Medium",
    question: "Statements: All rivers are water. No water is dry. All dry things are sand.\nConclusions: I. No river is dry. II. No river is sand.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 0,
    explanation: "A + E → E: All rivers are water + No water is dry → No river is dry (I follows). For II: No river is dry + All dry things are sand. Rivers are outside dry, dry inside sand. But rivers could be sand through another path. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 90,
    difficulty: "Medium",
    question: "Statements: Some chairs are tables. All tables are wood. No wood is plastic.\nConclusions: I. Some chairs are wood. II. Some chairs are not plastic.",
    options: ["Only I follows", "Only II follows", "Neither I nor II follows", "Both I and II follow"],
    correct: 3,
    explanation: "Some chairs are tables + All tables are wood → I + A → I: Some chairs are wood (I follows). Some chairs are wood + No wood is plastic → I + E → O: Some chairs are not plastic (II follows). Both follow."
  },
  {
    id: 91,
    difficulty: "Medium",
    question: "Statements: All north is south. No south is east. Some east is west.\nConclusions: I. No north is east. II. Some west is not south.",
    options: ["Only I follows", "Only II follows", "Neither I nor II follows", "Both I and II follow"],
    correct: 3,
    explanation: "For I: All north is south + No south is east → A + E → E: No north is east. I follows. For II: No south is east → No east is south. Some east is west → Some west is east (I→I). Some west is east + No east is south → I + E → O: Some west is not south. II follows. Both follow."
  },
  {
    id: 92,
    difficulty: "Medium",
    question: "Statements: All engineers are graduates. Some graduates are employed. All employed people are taxpayers.\nConclusions: I. Some graduates are taxpayers. II. Some engineers are taxpayers.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 0,
    explanation: "Some graduates are employed + All employed are taxpayers → I + A → I: Some graduates are taxpayers (I follows). For II: All engineers are graduates + Some graduates are employed → A + I (predicate middle) → No valid conclusion about engineers-employed/taxpayers. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 93,
    difficulty: "Medium",
    question: "Statements: All maps are charts. No chart is a graph. All graphs are diagrams.\nConclusions: I. No map is a graph. II. Some charts are not graphs.",
    options: ["Only I follows", "Only II follows", "Neither I nor II follows", "Both I and II follow"],
    correct: 3,
    explanation: "For I: All maps are charts + No chart is a graph → A + E → E: No map is a graph. I follows. For II: No chart is a graph → E implies O: Some charts are not graphs (from the universal negative). II follows. Both follow."
  },
  {
    id: 94,
    difficulty: "Medium",
    question: "Statements: Some birds are parrots. All parrots are colorful. No colorful thing is dull.\nConclusions: I. Some birds are colorful. II. No parrot is dull.",
    options: ["Only I follows", "Only II follows", "Neither I nor II follows", "Both I and II follow"],
    correct: 3,
    explanation: "Some birds are parrots + All parrots are colorful → I + A → I: Some birds are colorful (I follows). All parrots are colorful + No colorful is dull → A + E → E: No parrot is dull (II follows). Both follow."
  },
  {
    id: 95,
    difficulty: "Medium",
    question: "Statements: All houses are buildings. No building is a tent. Some tents are shelters.\nConclusions: I. No house is a tent. II. Some shelters are not buildings.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 2,
    explanation: "For I: All houses are buildings + No building is a tent → A + E → E: No house is a tent. I follows. For II: No building is a tent → No tent is a building. Some tents are shelters → Some shelters are tents (I→I). Some shelters are tents + No tent is a building → I + E → O: Some shelters are not buildings. II follows. Both follow."
  },
  {
    id: 96,
    difficulty: "Medium",
    question: "Statements: All drums are instruments. Some instruments are loud. No loud thing is quiet.\nConclusions: I. Some drums are loud. II. Some instruments are not quiet.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 1,
    explanation: "For I: All drums are instruments + Some instruments are loud → A + I (predicate middle) → No valid conclusion. I doesn't follow. For II: Some instruments are loud + No loud is quiet → I + E → O: Some instruments are not quiet. II follows. Answer: Only II follows."
  },
  {
    id: 97,
    difficulty: "Medium",
    question: "Statements: All clocks are watches. All watches are timepieces. No timepiece is a calendar.\nConclusions: I. All clocks are timepieces. II. No clock is a calendar.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 2,
    explanation: "A + A → A: All clocks are timepieces (I follows). All clocks are timepieces + No timepiece is a calendar → A + E → E: No clock is a calendar (II follows). Both follow."
  },
  {
    id: 98,
    difficulty: "Medium",
    question: "Statements: Some flowers are red. All red things are beautiful.\nConclusions: I. Some flowers are beautiful. II. All beautiful things are flowers.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 0,
    explanation: "I + A → I: Some flowers are red + All red are beautiful → Some flowers are beautiful (I follows). II is an illicit universal reversal. Answer: Only I follows."
  },
  {
    id: 99,
    difficulty: "Medium",
    question: "Statements: All wool is warm. Some warm things are cozy. All cozy things are comfortable.\nConclusions: I. Some warm things are comfortable. II. All wool is comfortable.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 0,
    explanation: "Some warm are cozy + All cozy are comfortable → I + A → I: Some warm are comfortable (I follows). All wool is warm + Some warm are cozy → A + I (predicate middle) → No valid conclusion about wool-cozy/comfortable. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 100,
    difficulty: "Medium",
    question: "Statements: All swords are weapons. No weapon is a shield. All shields are armors.\nConclusions: I. No sword is a shield. II. Some armors are not weapons.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 2,
    explanation: "For I: All swords are weapons + No weapon is a shield → A + E → E: No sword is a shield. I follows. For II: All shields are armors → Some armors are shields (A→I). No weapon is a shield → No shield is a weapon. Some armors are shields + No shield is a weapon → I + E → O: Some armors are not weapons. II follows. Both follow."
  }
];

export const mcqQuestions = [
  {
    id: 1,
    difficulty: "Hard",
    question: "Statements: All A are B. All B are C. Some C are D. No D is E.\nConclusions: I. Some A are D. II. Some C are not E.",
    options: ["Only II follows", "Only I follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 1,
    explanation: "For I: All A are B + All B are C → All A are C. All A are C + Some C are D → A + I (predicate middle) → No valid conclusion about A-D. I doesn't follow. For II: Some C are D + No D is E → I + E → O: Some C are not E. II follows. Answer: Only II follows."
  },
  {
    id: 2,
    difficulty: "Very Hard",
    question: "Statements: All roses are flowers. No flower is a thorn. Some thorns are sharp.\nConclusions: I. It is possible that some roses are sharp. II. No rose is a thorn.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 2,
    explanation: "For II: All roses are flowers + No flower is a thorn → A + E → E: No rose is a thorn. II follows. For I: No rose is a thorn (definite). Some thorns are sharp — but roses are separate from thorns. Are roses and sharp related? No premise connects roses to sharp either way. Since no definite negative exists between roses and sharp, 'Some roses are sharp is a possibility' is TRUE. I follows. Both follow."
  },
  {
    id: 3,
    difficulty: "Hard",
    question: "Statements: Only managers are leaders. All leaders are visionaries. Some visionaries are dreamers.\nConclusions: I. All leaders are managers. II. Some managers are visionaries.",
    options: ["Only I follows", "Both I and II follow", "Only II follows", "Neither I nor II follows"],
    correct: 1,
    explanation: "'Only managers are leaders' → All leaders are managers + Some managers are leaders. I follows directly. All leaders are managers and All leaders are visionaries → Some visionaries are leaders (A→I) → those leaders are managers → Some managers are visionaries. II follows. Both follow."
  },
  {
    id: 4,
    difficulty: "Very Hard",
    question: "Statements: Some P are Q. All Q are R. No R is S. All S are T.\nConclusions: I. Some P are not S. II. No Q is T.",
    options: ["Only II follows", "Only I follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 1,
    explanation: "Some P are Q + All Q are R → I + A → I: Some P are R. Some P are R + No R is S → I + E → O: Some P are not S. I follows. For II: All Q are R + No R is S → A + E → E: No Q is S. No Q is S + All S are T. Q and S are separate. S inside T. But Q could be T through another path. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 5,
    difficulty: "Hard",
    question: "Statements: All athletes are fit. Some fit people are not healthy. No healthy person is lazy.\nConclusions: I. Some athletes are not healthy. II. Some fit people are not lazy.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 3,
    explanation: "For I: All athletes are fit (A) + Some fit are not healthy (O). Middle term 'fit' is predicate of A-type. The 'some fit' who are not healthy may or may not include athletes. A + O with predicate middle yields no valid conclusion. I doesn't follow. For II: Some fit are not healthy + No healthy is lazy. These two premises don't share a proper middle term to chain. The not-healthy fit people have no established relation to lazy. We cannot conclude 'Some fit are not lazy' — it's possible all fit people are lazy (if none are healthy). II doesn't follow. Answer: Neither I nor II follows."
  },
  {
    id: 6,
    difficulty: "Very Hard",
    question: "Statements: Only a few pens are markers. All markers are highlighters. No highlighter is a crayon.\nConclusions: I. Some pens are not markers. II. Some pens are highlighters.",
    options: ["Only II follows", "Both I and II follow", "Only I follows", "Neither I nor II follows"],
    correct: 1,
    explanation: "'Only a few pens are markers' → Some pens are markers + Some pens are not markers. I follows (directly from 'only a few'). Some pens are markers + All markers are highlighters → I + A → I: Some pens are highlighters. II follows. Both follow."
  },
  {
    id: 7,
    difficulty: "Hard",
    question: "Statements: All cats are animals. Some animals are wild. All wild things are dangerous.\nConclusions: I. Some animals are dangerous. II. All cats are dangerous.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 0,
    explanation: "Some animals are wild + All wild are dangerous → I + A → I: Some animals are dangerous (I follows). All cats are animals + Some animals are wild → A + I (predicate middle) → No valid conclusion about cats-wild/dangerous. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 8,
    difficulty: "Very Hard",
    question: "Statements: No A is B. Some B are C. All C are D. No D is E.\nConclusions: I. Some B are not E. II. No A is E.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 0,
    explanation: "For I: Some B are C + All C are D → I + A → I: Some B are D. Some B are D + No D is E → I + E → O: Some B are not E. I follows. For II: No A is B is given. B→C→D→E doesn't connect A to E. A and E have no established chain. A could be E or not. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 9,
    difficulty: "Hard",
    question: "Coded Syllogism:\nCodes: P © Q means 'All P are Q'; P ∆ Q means 'No P are Q'; P ψ Q means 'Some P are Q'; P ω Q means 'Some P are not Q'\nStatements: M © N, N ∆ O, O ψ P\nConclusions: I. M ∆ O   II. O ω M",
    options: ["Only II follows", "Both I and II follow", "Only I follows", "Neither I nor II follows"],
    correct: 1,
    explanation: "Decode: All M are N, No N are O, Some O are P. For I: All M are N + No N are O → A + E → E: No M are O → M ∆ O. I follows. For II: No N is O → No O is N (E→E). All M are N → Some N are M (A→I). No O is N means O and N are separate. Since all M are N, and O is separate from N, O is separate from M. Actually 'No M is O' means 'No O is M' (E→E). This gives 'Some O are not M'? Only if there exist O's. Since Some O are P is given, O is non-empty. No O is M → Some O are not M (E implies O for non-empty set). II follows. Both follow."
  },
  {
    id: 10,
    difficulty: "Very Hard",
    question: "Statements: All books are pages. All pages are words. All words are letters. All letters are symbols. Some symbols are codes.\nConclusions: I. All books are symbols. II. Some codes are books.",
    options: ["Only I follows", "Both I and II follow", "Only II follows", "Neither I nor II follows"],
    correct: 0,
    explanation: "Five-statement chain: books ⊂ pages ⊂ words ⊂ letters ⊂ symbols. A+A+A+A→A: All books are symbols (I follows). For II: All books are symbols + Some symbols are codes → A + I (predicate middle) → The codes may not include books. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 11,
    difficulty: "Hard",
    question: "Statements: Some artists are musicians. No musician is a dancer. All dancers are performers.\nConclusions: I. Some artists are not dancers. II. Some performers are not musicians.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 2,
    explanation: "For I: Some artists are musicians + No musician is a dancer → I + E → O: Some artists are not dancers. I follows. For II: All dancers are performers → Some performers are dancers (A→I). No musician is a dancer → No dancer is a musician. Some performers are dancers + No dancer is a musician → I + E → O: Some performers are not musicians. II follows. Both follow."
  },
  {
    id: 12,
    difficulty: "Very Hard",
    question: "Statements: All laptops are gadgets. Some gadgets are expensive. No expensive thing is affordable.\nConclusions: I. Some laptops being expensive is a possibility. II. No laptop is affordable.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 0,
    explanation: "For I: All laptops are gadgets. Some gadgets are expensive. The expensive gadgets could include laptops — no premise prevents it. No definite negative between laptops and expensive. So 'Some laptops being expensive is a possibility' is TRUE. I follows. For II: All laptops are gadgets + Some gadgets are expensive + No expensive is affordable. We cannot chain laptops to affordable definitively — only SOME gadgets are expensive. Laptops might not be the expensive ones, and could still be affordable. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 13,
    difficulty: "Hard",
    question: "Statements: All doctors are educated. All educated people are knowledgeable. Some knowledgeable people are wise. All wise people are respected.\nConclusions: I. All doctors are knowledgeable. II. Some educated people are respected.",
    options: ["Only II follows", "Only I follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 1,
    explanation: "A + A → A: All doctors are knowledgeable (I follows). For II: All educated are knowledgeable + Some knowledgeable are wise → A + I (predicate middle) → No valid conclusion about educated-wise. Cannot chain to respected. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 14,
    difficulty: "Very Hard",
    question: "Statements: No red is blue. All blue are green. Some green are yellow. All yellow are bright.\nConclusions: I. No red is green. II. Some green are bright.",
    options: ["Only I follows", "Both I and II follow", "Only II follows", "Neither I nor II follows"],
    correct: 2,
    explanation: "For I: No red is blue + All blue are green. Red and blue are separate. Blue inside green. But red could still be green (just not through blue). I doesn't follow. For II: Some green are yellow + All yellow are bright → I + A → I: Some green are bright. II follows. Answer: Only II follows."
  },
  {
    id: 15,
    difficulty: "Hard",
    question: "Statements: All kings are rulers. No ruler is a servant. Some servants are loyal.\nConclusions: I. No king is a servant. II. It is possible that some kings are loyal.",
    options: ["Only I follows", "Both I and II follow", "Only II follows", "Neither I nor II follows"],
    correct: 1,
    explanation: "For I: All kings are rulers + No ruler is a servant → A + E → E: No king is a servant. I follows. For II: No king is a servant (derived). Some servants are loyal. Kings are separate from servants. Is there a definite negative between kings and loyal? No — loyal things could include non-servants, and kings could be loyal directly. Possibility exists. II follows. Both follow."
  },
  {
    id: 16,
    difficulty: "Very Hard",
    question: "Statements: Some W are X. All X are Y. No Y is Z.\nConclusions: I. Some W are not Z. II. It is not possible that any W is Z.",
    options: ["Only II follows", "Only I follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 1,
    explanation: "Some W are X + All X are Y → I + A → I: Some W are Y. Some W are Y + No Y is Z → I + E → O: Some W are not Z. I follows. For II: 'Not possible any W is Z' means 'No W is Z' definitively. But only SOME W are in Y (and thus excluded from Z). Other W's might be Z. So it IS possible some W are Z. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 17,
    difficulty: "Hard",
    question: "Statements: All planets are round. All round things are smooth. No smooth thing is rough.\nConclusions: I. No planet is rough. II. All round things are not rough.",
    options: ["Only II follows", "Both I and II follow", "Only I follows", "Neither I nor II follows"],
    correct: 1,
    explanation: "All planets are round + All round are smooth → A+A→A: All planets are smooth. All planets are smooth + No smooth is rough → A+E→E: No planet is rough (I follows). All round are smooth + No smooth is rough → A+E→E: No round is rough, i.e., all round things are not rough (II follows). Both follow."
  },
  {
    id: 18,
    difficulty: "Very Hard",
    question: "Reverse Syllogism: Conclusion that must follow: 'Some cats are not birds.'\nPremise given: 'Some cats are dogs.'\nWhich missing premise makes the conclusion valid?",
    options: ["All dogs are birds", "Some dogs are birds", "No dog is a bird", "All birds are dogs"],
    correct: 1,
    explanation: "We need: Some cats are dogs + [?] → Some cats are not birds (O-type conclusion). For I + E → O: Some cats are dogs + No dog is a bird → Some cats are not birds. The missing premise is 'No dog is a bird.' Answer: No dog is a bird."
  },
  {
    id: 19,
    difficulty: "Hard",
    question: "Statements: All metals are conductors. All conductors are useful. Some useful things are recyclable.\nConclusions: I. All metals are useful. II. Some conductors are recyclable.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 0,
    explanation: "A + A → A: All metals are useful (I follows). All conductors are useful + Some useful are recyclable → A + I (predicate middle) → No valid conclusion about conductors-recyclable. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 20,
    difficulty: "Very Hard",
    question: "Statements: No teacher is a student. All students are young. Some young people are energetic. All energetic people are active.\nConclusions: I. Some young people are active. II. No teacher is young.",
    options: ["Only II follows", "Both I and II follow", "Neither I nor II follows", "Only I follows"],
    correct: 3,
    explanation: "For I: Some young are energetic + All energetic are active → I + A → I: Some young are active. I follows. For II: No teacher is a student + All students are young. Teachers are outside students, students inside young. But teachers could be young without being students. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 21,
    difficulty: "Hard",
    question: "Statements: Some M are N. All N are O. Some O are P. All P are Q.\nConclusions: I. Some M are O. II. Some O are Q.",
    options: ["Only I follows", "Both I and II follow", "Only II follows", "Neither I nor II follows"],
    correct: 1,
    explanation: "For I: Some M are N + All N are O → I + A → I: Some M are O. I follows. For II: Some O are P + All P are Q → I + A → I: Some O are Q. II follows. Both follow."
  },
  {
    id: 22,
    difficulty: "Very Hard",
    question: "Statements: All poets are writers. No writer is an editor. Some editors are publishers.\nConclusions: I. No poet is an editor. II. The possibility of some poets being publishers exists.",
    options: ["Only II follows", "Neither I nor II follows", "Both I and II follow", "Only I follows"],
    correct: 1,
    explanation: "For I: All poets are writers + No writer is an editor → A + E → E: No poet is an editor. I follows. For II: No poet is an editor (derived). Some editors are publishers. Poets are separate from editors. But poets and publishers have no definite negative between them (poets are blocked from editors, not from publishers). So possibility of poets being publishers exists. II follows. Both follow."
  },
  {
    id: 23,
    difficulty: "Hard",
    question: "Statements: All glasses are fragile. Some fragile things are transparent. No transparent thing is opaque.\nConclusions: I. Some glasses are transparent. II. Some fragile things are not opaque.",
    options: ["Only I follows", "Both I and II follow", "Only II follows", "Neither I nor II follows"],
    correct: 2,
    explanation: "For I: All glasses are fragile + Some fragile are transparent → A + I (predicate middle) → No valid conclusion about glasses-transparent. I doesn't follow. For II: Some fragile are transparent + No transparent is opaque → I + E → O: Some fragile things are not opaque. II follows. Answer: Only II follows."
  },
  {
    id: 24,
    difficulty: "Very Hard",
    question: "Statements: All X are Y. No Y is Z. All Z are W.\nConclusions: I. No X is Z. II. It is possible that all X are W.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 1,
    explanation: "For I: All X are Y + No Y is Z → A + E → E: No X is Z. I follows. For II: No X is Z + All Z are W. X and Z are separate. Z inside W. But X could be W through another path — no premise blocks X from being W. 'All X are W' is a possibility (not ruled out). II follows. Both follow."
  },
  {
    id: 25,
    difficulty: "Hard",
    question: "Statements: All phones are smart. All smart things are digital. Some digital things are connected. No connected thing is offline.\nConclusions: I. All phones are digital. II. Some digital things are not offline.",
    options: ["Only I follows", "Both I and II follow", "Only II follows", "Neither I nor II follows"],
    correct: 1,
    explanation: "A + A → A: All phones are digital (I follows). Some digital are connected + No connected is offline → I + E → O: Some digital are not offline (II follows). Both follow."
  },
  {
    id: 26,
    difficulty: "Very Hard",
    question: "Statements: Only a few cats are black. All black things are dark. No dark thing is bright.\nConclusions: I. Some cats are not black. II. Some cats are not bright.",
    options: ["Only II follows", "Neither I nor II follows", "Both I and II follow", "Only I follows"],
    correct: 1,
    explanation: "'Only a few cats are black' → Some cats are black + Some cats are not black. I follows directly. Some cats are black + All black are dark → I + A → I: Some cats are dark. Some cats are dark + No dark is bright → I + E → O: Some cats are not bright. II follows. Both follow."
  },
  {
    id: 27,
    difficulty: "Hard",
    question: "Statements: Some dogs are black. All black things are dark. No dark thing is white.\nConclusions: I. Some dogs are dark. II. Some dogs are not white.",
    options: ["Only I follows", "Both I and II follow", "Only II follows", "Neither I nor II follows"],
    correct: 1,
    explanation: "Some dogs are black + All black are dark → I + A → I: Some dogs are dark (I follows). Some dogs are dark + No dark is white → I + E → O: Some dogs are not white (II follows). Both follow."
  },
  {
    id: 28,
    difficulty: "Very Hard",
    question: "Statements: All rivers are deep. Some deep things are dangerous. All dangerous things are feared. No feared thing is loved.\nConclusions: I. Some deep things are feared. II. Some rivers being loved is a possibility.",
    options: ["Only I follows", "Only II follows", "Neither I nor II follows", "Both I and II follow"],
    correct: 3,
    explanation: "For I: Some deep are dangerous + All dangerous are feared → I + A → I: Some deep things are feared. I follows. For II: All rivers are deep. Can we establish 'No river is loved'? All rivers are deep + Some deep are dangerous → A + I (predicate middle) → No valid conclusion about rivers-dangerous. So we can't chain rivers to feared or loved definitively. No premise creates a definite negative between rivers and loved. 'Some rivers being loved is a possibility' is TRUE. II follows. Both follow."
  },
  {
    id: 29,
    difficulty: "Hard",
    question: "Statements: All singers are artists. Some artists are famous. No famous person is humble.\nConclusions: I. Some singers are famous. II. Some artists are not humble.",
    options: ["Only I follows", "Both I and II follow", "Only II follows", "Neither I nor II follows"],
    correct: 2,
    explanation: "For I: All singers are artists + Some artists are famous → A + I (predicate middle) → No valid conclusion about singers-famous. I doesn't follow. For II: Some artists are famous + No famous is humble → I + E → O: Some artists are not humble. II follows. Answer: Only II follows."
  },
  {
    id: 30,
    difficulty: "Very Hard",
    question: "Statements: All A are B. All C are B. No B is D.\nConclusions: I. No A is D. II. No C is D.",
    options: ["Only I follows", "Both I and II follow", "Neither I nor II follows", "Only II follows"],
    correct: 1,
    explanation: "All A are B + No B is D → A + E → E: No A is D (I follows). All C are B + No B is D → A + E → E: No C is D (II follows). Both follow. Note: A and C are both subsets of B, and B is entirely separate from D."
  },
  {
    id: 31,
    difficulty: "Hard",
    question: "Statements: No lion is a deer. All deer are gentle. Some gentle creatures are beautiful.\nConclusions: I. Some deer are beautiful. II. No lion is gentle.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 0,
    explanation: "For I: All deer are gentle + Some gentle are beautiful → A + I (predicate middle) → No valid conclusion about deer-beautiful. I doesn't follow. For II: No lion is a deer + All deer are gentle. Lions are outside deer, deer inside gentle. Lions could be gentle without being deer. II doesn't follow. Answer: Neither I nor II follows."
  },
  {
    id: 32,
    difficulty: "Very Hard",
    question: "Statements: Some P are Q. No Q is R. All R are S. Some S are T.\nConclusions: I. Some P are not R. II. It is possible that some P are T.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 2,
    explanation: "For I: Some P are Q + No Q is R → I + E → O: Some P are not R. I follows. For II: Some P are not R doesn't mean all P are separate from R. P and T have no definite negative between them (P→Q is partial, Q→R is negative, but P could reach T independently). No premise blocks P from T. Possibility exists. II follows. Both follow."
  },
  {
    id: 33,
    difficulty: "Hard",
    question: "Statements: All ships are vessels. All vessels are crafts. No craft is a wagon.\nConclusions: I. No ship is a wagon. II. All ships are crafts.",
    options: ["Only I follows", "Only II follows", "Neither I nor II follows", "Both I and II follow"],
    correct: 3,
    explanation: "A + A → A: All ships are crafts (II follows). All ships are crafts + No craft is a wagon → A + E → E: No ship is a wagon (I follows). Both follow."
  },
  {
    id: 34,
    difficulty: "Very Hard",
    question: "Statements: All X are Y. Some Y are not Z. No Z is W.\nConclusions: I. Some Y are not W. II. Some X are not Z.",
    options: ["Neither I nor II follows", "Only I follows", "Only II follows", "Both I and II follow"],
    correct: 0,
    explanation: "For I: Some Y are not Z. No Z is W. The Y's that are NOT Z — they could be W or not W (no info). The Y's that ARE Z — they are not W. But we don't know if any Y are Z. Wait, we only know 'Some Y are not Z.' Some Y might be Z. If some Y are Z, those are not W. But 'Some Y are not W' — we can't be sure because the not-Z portion of Y has unknown relation to W. Actually, from No Z is W, we can derive: if any Y are Z, those Y are not W. But we don't know any Y ARE Z necessarily. From 'Some Y are not Z' alone, we can't conclude 'Some Y are not W.' I doesn't follow. For II: All X are Y + Some Y are not Z → A + O (predicate middle) → No valid conclusion. The Y's that are not Z might not include any X. II doesn't follow. Answer: Neither I nor II follows."
  },
  {
    id: 35,
    difficulty: "Hard",
    question: "Statements: All chairs are brown. No brown thing is white. Some white things are clean.\nConclusions: I. No chair is white. II. Some clean things are not brown.",
    options: ["Only I follows", "Only II follows", "Neither I nor II follows", "Both I and II follow"],
    correct: 3,
    explanation: "For I: All chairs are brown + No brown is white → A + E → E: No chair is white. I follows. For II: No brown is white → No white is brown. Some white are clean → Some clean are white (I→I). Some clean are white + No white is brown → I + E → O: Some clean things are not brown. II follows. Both follow."
  },
  {
    id: 36,
    difficulty: "Very Hard",
    question: "Statements: All A are B. All A are C. Some C are D.\nConclusions: I. Some B are C. II. Some B are D.",
    options: ["Only I follows", "Both I and II follow", "Only II follows", "Neither I nor II follows"],
    correct: 0,
    explanation: "All A are B → Some B are A (A→I). All A are C → Some C are A (A→I). Since all A are both B and C, those A's are both B and C → Some B are C. I follows. For II: Some C are D (given), and some B are C (derived). But 'Some B are C' + 'Some C are D' → I + I → No valid conclusion. The B-C overlap and C-D overlap might not intersect. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 37,
    difficulty: "Hard",
    question: "Statements: Some tall people are strong. All strong people are healthy. No healthy person is sick. All sick people are weak.\nConclusions: I. Some tall people are healthy. II. Some tall people are not sick.",
    options: ["Only I follows", "Only II follows", "Neither I nor II follows", "Both I and II follow"],
    correct: 3,
    explanation: "Some tall are strong + All strong are healthy → I + A → I: Some tall are healthy (I follows). Some tall are healthy + No healthy is sick → I + E → O: Some tall are not sick (II follows). Both follow."
  },
  {
    id: 38,
    difficulty: "Very Hard",
    question: "Statements: All pens are blue. No blue thing is red. All red things are hot.\nConclusions: I. No pen is red. II. No pen is hot.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 0,
    explanation: "For I: All pens are blue + No blue is red → A + E → E: No pen is red. I follows. For II: No pen is red + All red are hot. Pens are outside red. Red is inside hot. But pens could be hot without being red. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 39,
    difficulty: "Hard",
    question: "Statements: All oranges are sweet. Some sweet things are juicy. No juicy thing is sour.\nConclusions: I. Some oranges are juicy. II. Some sweet things are not sour.",
    options: ["Only II follows", "Neither I nor II follows", "Both I and II follow", "Only I follows"],
    correct: 2,
    explanation: "For I: All oranges are sweet + Some sweet are juicy → A + I (predicate middle) → No valid conclusion. I doesn't follow. For II: Some sweet are juicy + No juicy is sour → I + E → O: Some sweet things are not sour. II follows. Answer: Only II follows."
  },
  {
    id: 40,
    difficulty: "Very Hard",
    question: "Statements: Only managers are decision-makers. All decision-makers are accountable. No accountable person is careless.\nConclusions: I. All decision-makers are managers. II. No decision-maker is careless.",
    options: ["Only II follows", "Both I and II follow", "Only I follows", "Neither I nor II follows"],
    correct: 3,
    explanation: "'Only managers are decision-makers' → All decision-makers are managers (I follows). All decision-makers are accountable + No accountable is careless → A + E → E: No decision-maker is careless (II follows). Both follow."
  },
  {
    id: 41,
    difficulty: "Hard",
    question: "Statements: All diamonds are gems. No gem is cheap. Some cheap things are fake.\nConclusions: I. No diamond is cheap. II. Some fake things are not gems.",
    options: ["Only I follows", "Only II follows", "Neither I nor II follows", "Both I and II follow"],
    correct: 3,
    explanation: "For I: All diamonds are gems + No gem is cheap → A + E → E: No diamond is cheap. I follows. For II: No gem is cheap → No cheap thing is a gem (E→E). Some cheap things are fake → Some fake things are cheap (I→I). Some fake are cheap + No cheap is a gem → I + E → O: Some fake things are not gems. II follows. Both follow."
  },
  {
    id: 42,
    difficulty: "Very Hard",
    question: "Statements: Some A are B. All B are C. All C are D. No D is E. Some E are F.\nConclusions: I. Some A are D. II. It is possible that some A are F.",
    options: ["Only I follows", "Both I and II follow", "Neither I nor II follows", "Only II follows"],
    correct: 1,
    explanation: "For I: Some A are B + All B are C → I + A → I: Some A are C. Some A are C + All C are D → I + A → I: Some A are D. I follows. For II: Some A are D + No D is E → Some A are not E. But only SOME A are in D. Other A's have no established relation to E or F. No definite negative between A and F. Possibility exists. II follows. Both follow."
  },
  {
    id: 43,
    difficulty: "Hard",
    question: "Statements: All water is liquid. Some liquid is clear. All clear things are transparent.\nConclusions: I. Some liquid is transparent. II. All water is transparent.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 0,
    explanation: "For I: Some liquid is clear + All clear are transparent → I + A → I: Some liquid is transparent. I follows. For II: All water is liquid + Some liquid is clear → A + I (predicate middle) → No valid conclusion about water-clear/transparent. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 44,
    difficulty: "Very Hard",
    question: "Statements: All heroes are brave. All brave people are respected. Some respected people are feared. No feared person is loved.\nConclusions: I. Some brave people are feared. II. It is possible that some heroes are loved.",
    options: ["Only I follows", "Both I and II follow", "Only II follows", "Neither I nor II follows"],
    correct: 2,
    explanation: "For I: All brave are respected + Some respected are feared → A + I (predicate middle) → No valid conclusion about brave-feared. I doesn't follow. For II: Heroes → brave → respected. No chain definitively links heroes to feared. No premise creates definite negative between heroes and loved. 'Some heroes being loved is a possibility' is TRUE. II follows. Answer: Only II follows."
  },
  {
    id: 45,
    difficulty: "Hard",
    question: "Statements: All pens are stationery. All pencils are stationery. No stationery is a toy.\nConclusions: I. No pen is a toy. II. No pencil is a toy.",
    options: ["Only I follows", "Only II follows", "Neither I nor II follows", "Both I and II follow"],
    correct: 3,
    explanation: "All pens are stationery + No stationery is a toy → A + E → E: No pen is a toy (I follows). All pencils are stationery + No stationery is a toy → A + E → E: No pencil is a toy (II follows). Both follow."
  },
  {
    id: 46,
    difficulty: "Very Hard",
    question: "Statements: Some P are Q. All Q are R. No R is S.\nConclusions: I. Some P are not S. II. The possibility of 'All P are S' does not exist.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 2,
    explanation: "Some P are Q + All Q are R → I + A → I: Some P are R. Some P are R + No R is S → I + E → O: Some P are not S. I follows. For II: Since 'Some P are not S' is definitively proven, the statement 'All P are S' is necessarily false. Therefore the possibility of 'All P are S' does not exist. II follows. Both I and II follow."
  },
  {
    id: 47,
    difficulty: "Hard",
    question: "Statements: All roses are flowers. All lilies are flowers. Some flowers are fragrant.\nConclusions: I. Some roses are fragrant. II. Some lilies are fragrant.",
    options: ["Both I and II follow", "Only I follows", "Only II follows", "Neither I nor II follows"],
    correct: 0,
    explanation: "For I: All roses are flowers + Some flowers are fragrant → A + I (predicate middle) → Fragrant flowers may not include roses. I doesn't follow. For II: All lilies are flowers + Some flowers are fragrant → A + I (predicate middle) → Same issue. II doesn't follow. Answer: Neither I nor II follows."
  },
  {
    id: 48,
    difficulty: "Very Hard",
    question: "Statements: All M are N. No N is O. Some O are P. All P are Q.\nConclusions: I. No M is O. II. Some O are Q.",
    options: ["Only I follows", "Only II follows", "Neither I nor II follows", "Both I and II follow"],
    correct: 3,
    explanation: "For I: All M are N + No N is O → A + E → E: No M is O. I follows. For II: Some O are P + All P are Q → I + A → I: Some O are Q. II follows. Both follow."
  },
  {
    id: 49,
    difficulty: "Hard",
    question: "Reverse Syllogism: Conclusion: 'All A are C.'\nPremise given: 'All B are C.'\nWhich missing premise makes this valid?",
    options: ["All A are B", "Some A are B", "All C are A", "No A is B"],
    correct: 0,
    explanation: "Need: [?] + All B are C → All A are C. For A + A → A: the missing premise must be 'All A are B.' Then: All A are B + All B are C → All A are C. Answer: All A are B."
  },
  {
    id: 50,
    difficulty: "Very Hard",
    question: "Statements: No fast thing is slow. All slow things are steady. Some steady things are reliable. All reliable things are trustworthy.\nConclusions: I. Some steady things are trustworthy. II. No fast thing is steady.",
    options: ["Only I follows", "Only II follows", "Neither I nor II follows", "Both I and II follow"],
    correct: 0,
    explanation: "For I: Some steady are reliable + All reliable are trustworthy → I + A → I: Some steady are trustworthy. I follows. For II: No fast is slow + All slow are steady. Fast and slow are separate. Slow inside steady. But fast could be steady without being slow. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 51,
    difficulty: "Hard",
    question: "Statements: All birds can fly. Some things that fly are insects. No insect is a mammal.\nConclusions: I. Some birds are insects. II. Some flying things are not mammals.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 1,
    explanation: "For I: All birds fly + Some flying things are insects → A + I (predicate middle) → No valid conclusion. I doesn't follow. For II: Some flying things are insects + No insect is a mammal → I + E → O: Some flying things are not mammals. II follows. Answer: Only II follows."
  },
  {
    id: 52,
    difficulty: "Very Hard",
    question: "Statements: All A are B. No B is C. All C are D. Some D are E.\nConclusions: I. No A is C. II. The possibility of 'Some A are E' exists.",
    options: ["Only I follows", "Only II follows", "Neither I nor II follows", "Both I and II follow"],
    correct: 3,
    explanation: "For I: All A are B + No B is C → A + E → E: No A is C. I follows. For II: No A is C + All C are D. A is separate from C. C inside D. A could be D (and thus potentially E) — no premise prevents A from being in D or E. No definite negative between A and E. Possibility exists. II follows. Both follow."
  },
  {
    id: 53,
    difficulty: "Hard",
    question: "Statements: All teachers are educated. Some educated people are rich. All rich people are happy.\nConclusions: I. Some educated people are happy. II. Some teachers are happy.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 0,
    explanation: "For I: Some educated are rich + All rich are happy → I + A → I: Some educated are happy. I follows. For II: All teachers are educated + Some educated are rich → A + I (predicate middle) → No valid conclusion about teachers-rich/happy. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 54,
    difficulty: "Very Hard",
    question: "Coded Syllogism:\nCodes: A → B means 'All A are B'; A ↔ B means 'Some A are B'; A ⊥ B means 'No A are B'; A ≠ B means 'Some A are not B'\nStatements: P → Q, Q ⊥ R, R ↔ S\nConclusions: I. P ⊥ R   II. Some S are not Q.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 3,
    explanation: "Decode: All P are Q, No Q is R, Some R are S. For I: All P are Q + No Q is R → A + E → E: No P is R → P ⊥ R. I follows. For II: No Q is R → No R is Q (E→E). Some R are S → Some S are R (I→I). Some S are R + No R is Q → I + E → O: Some S are not Q. II follows. Both follow."
  },
  {
    id: 55,
    difficulty: "Hard",
    question: "Statements: All banks are financial. Some financial institutions are regulated. No regulated entity is corrupt.\nConclusions: I. Some banks are regulated. II. Some financial institutions are not corrupt.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 1,
    explanation: "For I: All banks are financial + Some financial are regulated → A + I (predicate middle) → No valid conclusion. I doesn't follow. For II: Some financial are regulated + No regulated is corrupt → I + E → O: Some financial institutions are not corrupt. II follows. Answer: Only II follows."
  },
  {
    id: 56,
    difficulty: "Very Hard",
    question: "Statements: All cups are bowls. All bowls are plates. No plate is a spoon. All spoons are utensils.\nConclusions: I. No cup is a spoon. II. It is possible that some cups are utensils.",
    options: ["Only I follows", "Only II follows", "Neither I nor II follows", "Both I and II follow"],
    correct: 3,
    explanation: "All cups are bowls + All bowls are plates → A + A → A: All cups are plates. All cups are plates + No plate is a spoon → A + E → E: No cup is a spoon. I follows. For II: No cup is a spoon + All spoons are utensils. Cups are outside spoons, spoons inside utensils. Cups could be utensils without being spoons. No definite negative between cups and utensils. Possibility exists. II follows. Both follow."
  },
  {
    id: 57,
    difficulty: "Hard",
    question: "Statements: Some red things are round. All round things are balls. No ball is a cube.\nConclusions: I. Some red things are balls. II. Some red things are not cubes.",
    options: ["Only I follows", "Only II follows", "Neither I nor II follows", "Both I and II follow"],
    correct: 3,
    explanation: "Some red are round + All round are balls → I + A → I: Some red are balls (I follows). Some red are balls + No ball is a cube → I + E → O: Some red things are not cubes (II follows). Both follow."
  },
  {
    id: 58,
    difficulty: "Very Hard",
    question: "Statements: All A are B. All B are C. Some C are not D. No D is E.\nConclusions: I. Some C are not E. II. All A are C.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 1,
    explanation: "For II: A + A → A: All A are C. II follows. For I: Some C are not D (given). No D is E. The C's not in D — what about E? Those C's could be E or not E (no information). The C's in D are not E (since no D is E). But do we know any C's ARE in D? We know some C's are NOT in D, but we don't know some ARE. From 'Some C are not D' + 'No D is E': these don't combine to give 'Some C are not E.' C's outside D could be E. C's inside D would not be E, but we don't know C's are inside D. Actually wait — can ALL C be not-D? Then Some C are not E wouldn't follow since all C could be E. Hmm, but 'Some C are not D' doesn't tell us about C's relation to E. I doesn't follow. Answer: Only II follows."
  },
  {
    id: 59,
    difficulty: "Hard",
    question: "Statements: All scientists are researchers. No researcher is biased. Some biased people are politicians.\nConclusions: I. No scientist is biased. II. Some politicians are not researchers.",
    options: ["Only I follows", "Only II follows", "Neither I nor II follows", "Both I and II follow"],
    correct: 3,
    explanation: "For I: All scientists are researchers + No researcher is biased → A + E → E: No scientist is biased. I follows. For II: No researcher is biased → No biased person is a researcher (E→E). Some biased are politicians → Some politicians are biased (I→I). Some politicians are biased + No biased is a researcher → I + E → O: Some politicians are not researchers. II follows. Both follow."
  },
  {
    id: 60,
    difficulty: "Very Hard",
    question: "Statements: Only a few birds are eagles. All eagles are predators. No predator is herbivore. All herbivores are peaceful.\nConclusions: I. Some birds are not eagles. II. No eagle is peaceful.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 0,
    explanation: "'Only a few birds are eagles' → Some birds are eagles + Some birds are not eagles. I follows. For II: All eagles are predators + No predator is herbivore → A + E → E: No eagle is herbivore. No eagle is herbivore + All herbivores are peaceful. Eagles are outside herbivores, herbivores inside peaceful. Eagles could be peaceful without being herbivores. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 61,
    difficulty: "Hard",
    question: "Statements: All coins are metal. All metal things are hard. Some hard things are heavy. No heavy thing is light.\nConclusions: I. All coins are hard. II. Some hard things are not light.",
    options: ["Only I follows", "Only II follows", "Neither I nor II follows", "Both I and II follow"],
    correct: 3,
    explanation: "A + A → A: All coins are hard (I follows). Some hard are heavy + No heavy is light → I + E → O: Some hard things are not light (II follows). Both follow."
  },
  {
    id: 62,
    difficulty: "Very Hard",
    question: "Statements: All M are N. All N are O. All O are P. Some P are Q. No Q is R.\nConclusions: I. All M are P. II. Some P are not R.",
    options: ["Only I follows", "Only II follows", "Neither I nor II follows", "Both I and II follow"],
    correct: 3,
    explanation: "A + A + A → A: All M are P (I follows). Some P are Q + No Q is R → I + E → O: Some P are not R (II follows). Both follow."
  },
  {
    id: 63,
    difficulty: "Hard",
    question: "Statements: Some flowers are petals. No petal is a leaf. All leaves are green.\nConclusions: I. Some flowers are not leaves. II. No petal is green.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 0,
    explanation: "For I: Some flowers are petals + No petal is a leaf → I + E → O: Some flowers are not leaves. I follows. For II: No petal is a leaf + All leaves are green. Petals are outside leaves. Leaves inside green. Petals could be green. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 64,
    difficulty: "Very Hard",
    question: "Statements: All X are Y. No Y is Z. Some Z are W. All W are V.\nConclusions: I. No X is Z. II. Some Z are V.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 3,
    explanation: "For I: All X are Y + No Y is Z → A + E → E: No X is Z. I follows. For II: Some Z are W + All W are V → I + A → I: Some Z are V. II follows. Both follow."
  },
  {
    id: 65,
    difficulty: "Hard",
    question: "Statements: All students are learners. Some learners are achievers. No achiever is a quitter.\nConclusions: I. Some students are achievers. II. Some learners are not quitters.",
    options: ["Only I follows", "Both I and II follow", "Only II follows", "Neither I nor II follows"],
    correct: 2,
    explanation: "For I: All students are learners + Some learners are achievers → A + I (predicate middle) → No valid conclusion. I doesn't follow. For II: Some learners are achievers + No achiever is a quitter → I + E → O: Some learners are not quitters. II follows. Answer: Only II follows."
  },
  {
    id: 66,
    difficulty: "Very Hard",
    question: "Statements: All A are B. Some B are C. No C is D. All D are E.\nConclusions: I. It is possible that some A are C. II. It is possible that no A is E.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 2,
    explanation: "For I: All A are B. Some B are C. A ⊆ B, and some B are C. Those C-bearing B's might include A's. No premise prevents it. So 'Some A are C is a possibility' is TRUE. I follows. For II: No definite chain connects A to E (A→B, some B→C, no C→D, all D→E). A could be E or not E — both are possible since no definite positive or negative link. 'No A is E is a possibility' is TRUE. II follows. Both follow."
  },
  {
    id: 67,
    difficulty: "Hard",
    question: "Statements: All buses are vehicles. All vehicles are machines. Some machines are old. No old thing is new.\nConclusions: I. All buses are machines. II. Some machines are not new.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 2,
    explanation: "A + A → A: All buses are machines (I follows). Some machines are old + No old is new → I + E → O: Some machines are not new (II follows). Both follow."
  },
  {
    id: 68,
    difficulty: "Very Hard",
    question: "Statements: Only graduates are eligible. All eligible people are qualified. No qualified person is rejected.\nConclusions: I. All eligible people are graduates. II. No eligible person is rejected.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 2,
    explanation: "'Only graduates are eligible' → All eligible are graduates. I follows. All eligible are qualified + No qualified is rejected → A + E → E: No eligible is rejected. II follows. Both follow."
  },
  {
    id: 69,
    difficulty: "Hard",
    question: "Statements: Some painters are artists. All artists are creative. All creative people are innovative.\nConclusions: I. Some painters are innovative. II. All artists are innovative.",
    options: ["Both I and II follow", "Only I follows", "Only II follows", "Neither I nor II follows"],
    correct: 0,
    explanation: "All artists are creative + All creative are innovative → A + A → A: All artists are innovative (II follows). Some painters are artists + All artists are innovative → I + A → I: Some painters are innovative (I follows). Both follow."
  },
  {
    id: 70,
    difficulty: "Very Hard",
    question: "Statements: All P are Q. All Q are R. Some R are S. Some S are T. No T is U.\nConclusions: I. All P are R. II. Some R are not U.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 0,
    explanation: "A + A → A: All P are R (I follows). For II: Some R are S + Some S are T → I + I → No valid conclusion about R-T. Can't chain to U. Also: Some S are T + No T is U → I + E → O: Some S are not U. But this is about S, not R. Cannot conclude about R-U. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 71,
    difficulty: "Hard",
    question: "Statements: All oranges are citrus. Some citrus fruits are sour. All sour things are tangy.\nConclusions: I. Some citrus fruits are tangy. II. All oranges are tangy.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 0,
    explanation: "For I: Some citrus are sour + All sour are tangy → I + A → I: Some citrus are tangy. I follows. For II: All oranges are citrus + Some citrus are sour → A + I (predicate middle) → No valid conclusion about oranges-sour/tangy. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 72,
    difficulty: "Very Hard",
    question: "Statements: All A are B. No C is B. Some C are D. All D are E. No E is F.\nConclusions: I. No A is C. II. Some C are not F.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 3,
    explanation: "For I: All A are B, No C is B → No C is B means C ∩ B = ∅. Since A ⊆ B, A ∩ C = ∅. No A is C. I follows. For II: Some C are D + All D are E → I + A → I: Some C are E. Some C are E + No E is F → I + E → O: Some C are not F. II follows. Both follow."
  },
  {
    id: 73,
    difficulty: "Hard",
    question: "Statements: All trees are plants. All plants are living. No living thing is a stone.\nConclusions: I. No tree is a stone. II. Some plants are not stones.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 2,
    explanation: "All trees are plants + All plants are living → A + A → A: All trees are living. All trees are living + No living is a stone → A + E → E: No tree is a stone (I follows). All plants are living + No living is a stone → A + E → E: No plant is a stone → Some plants are not stones (E implies O). II follows. Both follow."
  },
  {
    id: 74,
    difficulty: "Very Hard",
    question: "Statements: Some rich people are famous. All famous people are influential. No influential person is ignored. All ignored people are forgotten.\nConclusions: I. Some rich people are influential. II. Some rich people are not ignored.",
    options: ["Only I follows", "Only II follows", "Neither I nor II follows", "Both I and II follow"],
    correct: 3,
    explanation: "Some rich are famous + All famous are influential → I + A → I: Some rich are influential (I follows). Some rich are influential + No influential is ignored → I + E → O: Some rich are not ignored (II follows). Both follow."
  },
  {
    id: 75,
    difficulty: "Hard",
    question: "Statements: All engines are machines. No machine is manual. Some manual things are simple.\nConclusions: I. No engine is manual. II. Some simple things are not machines.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 3,
    explanation: "For I: All engines are machines + No machine is manual → A + E → E: No engine is manual. I follows. For II: No machine is manual → No manual is a machine (E→E). Some manual are simple → Some simple are manual (I→I). Some simple are manual + No manual is a machine → I + E → O: Some simple things are not machines. II follows. Both follow."
  },
  {
    id: 76,
    difficulty: "Very Hard",
    question: "Statements: All A are B. All B are C. No C is D.\nConclusions: I. No A is D. II. The possibility of 'Some A are D' exists.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 0,
    explanation: "A + A → A: All A are C. All A are C + No C is D → A + E → E: No A is D. I follows. For II: 'No A is D' is definite. Therefore 'Some A are D is a possibility' is FALSE. A definite negative blocks the positive possibility. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 77,
    difficulty: "Hard",
    question: "Statements: All novels are books. Some books are interesting. No interesting thing is boring.\nConclusions: I. Some novels are interesting. II. Some books are not boring.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 1,
    explanation: "For I: All novels are books + Some books are interesting → A + I (predicate middle) → No valid conclusion. I doesn't follow. For II: Some books are interesting + No interesting is boring → I + E → O: Some books are not boring. II follows. Answer: Only II follows."
  },
  {
    id: 78,
    difficulty: "Very Hard",
    question: "Statements: All X are Y. No Z is Y. Some Z are W. All W are V.\nConclusions: I. No X is Z. II. Some W are not Y.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 2,
    explanation: "For I: All X are Y. No Z is Y → Z ∩ Y = ∅. Since X ⊆ Y, X ∩ Z = ∅ → No X is Z. I follows. For II: No Z is Y. Some Z are W → Some W are Z (I→I). Some W are Z + No Z is Y → Hmm, we need W-Y connection. Actually: Since no Z is Y, and some Z are W, those W's that are Z are not Y. So some W are not Y. II follows. Both follow."
  },
  {
    id: 79,
    difficulty: "Hard",
    question: "Statements: All iron is strong. All strong things are durable. Some durable things are flexible.\nConclusions: I. All iron is durable. II. Some iron is flexible.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 0,
    explanation: "A + A → A: All iron is durable (I follows). All iron is durable + Some durable are flexible → A + I (predicate middle) → No valid conclusion about iron-flexible. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 80,
    difficulty: "Very Hard",
    question: "Statements: Only scientists are inventors. All inventors are thinkers. Some thinkers are philosophers. No philosopher is narrow-minded.\nConclusions: I. All inventors are scientists. II. Some thinkers are not narrow-minded.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 2,
    explanation: "'Only scientists are inventors' → All inventors are scientists. I follows. Some thinkers are philosophers + No philosopher is narrow-minded → I + E → O: Some thinkers are not narrow-minded. II follows. Both follow."
  },
  {
    id: 81,
    difficulty: "Hard",
    question: "Statements: All plastics are polymers. Some polymers are recyclable. All recyclable things are eco-friendly.\nConclusions: I. Some polymers are eco-friendly. II. Some plastics are eco-friendly.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 0,
    explanation: "Some polymers are recyclable + All recyclable are eco-friendly → I + A → I: Some polymers are eco-friendly (I follows). All plastics are polymers + Some polymers are recyclable → A + I (predicate middle) → No valid conclusion. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 82,
    difficulty: "Very Hard",
    question: "Statements: All M are N. Some N are O. No O is P. All P are Q. Some Q are R.\nConclusions: I. Some N are not P. II. It is possible that some M are R.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 2,
    explanation: "For I: Some N are O + No O is P → I + E → O: Some N are not P. I follows. For II: M→N (all). N has no definite negative to R through any chain. M could be R — no premise blocks it. Possibility exists. II follows. Both follow."
  },
  {
    id: 83,
    difficulty: "Hard",
    question: "Statements: All clouds are white. All white things are bright. No bright thing is dark. Some dark things are scary.\nConclusions: I. No cloud is dark. II. Some white things are not dark.",
    options: ["Both I and II follow", "Only I follows", "Only II follows", "Neither I nor II follows"],
    correct: 0,
    explanation: "All clouds are white + All white are bright → A + A → A: All clouds are bright. All clouds are bright + No bright is dark → A + E → E: No cloud is dark (I follows). All white are bright + No bright is dark → A + E → E: No white is dark → Some white are not dark (E implies O). II follows. Both follow."
  },
  {
    id: 84,
    difficulty: "Very Hard",
    question: "Statements: Some A are B. All B are C. All C are D. No D is E.\nConclusions: I. Some A are not E. II. No B is E.",
    options: ["Only I follows", "Only II follows", "Neither I nor II follows", "Both I and II follow"],
    correct: 3,
    explanation: "Some A are B + All B are C → I + A → I: Some A are C. Some A are C + All C are D → I + A → I: Some A are D. Some A are D + No D is E → I + E → O: Some A are not E. I follows. All B are C + All C are D → A + A → A: All B are D. All B are D + No D is E → A + E → E: No B is E. II follows. Both follow."
  },
  {
    id: 85,
    difficulty: "Hard",
    question: "Statements: All rivers flow. Some things that flow are fast. No fast thing is still.\nConclusions: I. Some rivers are fast. II. Some flowing things are not still.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 1,
    explanation: "For I: All rivers flow + Some flowing things are fast → A + I (predicate middle) → No valid conclusion. I doesn't follow. For II: Some flowing are fast + No fast is still → I + E → O: Some flowing things are not still. II follows. Answer: Only II follows."
  },
  {
    id: 86,
    difficulty: "Very Hard",
    question: "Statements: All A are B. No B is C. All C are D. All D are E. Some E are F.\nConclusions: I. No A is C. II. It is possible that some A are F.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 2,
    explanation: "For I: All A are B + No B is C → A + E → E: No A is C. I follows. For II: A is in B, separate from C. C→D→E chain. But A could be in E or F through another route. No definite negative between A and F. Possibility exists. II follows. Both follow."
  },
  {
    id: 87,
    difficulty: "Hard",
    question: "Statements: All doctors are professionals. Some professionals are wealthy. All wealthy people are influential.\nConclusions: I. Some professionals are influential. II. All doctors are influential.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 0,
    explanation: "Some professionals are wealthy + All wealthy are influential → I + A → I: Some professionals are influential. I follows. All doctors are professionals + Some professionals are wealthy → A + I (predicate middle) → No valid conclusion about doctors-wealthy/influential. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 88,
    difficulty: "Very Hard",
    question: "Statements: All P are Q. No Q is R. Some S are R. All S are T.\nConclusions: I. No P is R. II. Some T are R.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 2,
    explanation: "For I: All P are Q + No Q is R → A + E → E: No P is R. I follows. For II: Some S are R + All S are T → Since all S are T, the S's that are R are also T → Some T are R. More formally: Some S are R → those specific S are T (since All S are T). So some T are R. II follows. Both follow."
  },
  {
    id: 89,
    difficulty: "Hard",
    question: "Statements: All laptops are electronic. Some electronic things are portable. No portable thing is heavy.\nConclusions: I. Some laptops are portable. II. Some electronic things are not heavy.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 1,
    explanation: "For I: All laptops are electronic + Some electronic are portable → A + I (predicate middle) → No valid conclusion. I doesn't follow. For II: Some electronic are portable + No portable is heavy → I + E → O: Some electronic things are not heavy. II follows. Answer: Only II follows."
  },
  {
    id: 90,
    difficulty: "Very Hard",
    question: "Statements: All X are Y. All Y are Z. No Z is W. All W are V.\nConclusions: I. No X is W. II. No X is V.",
    options: ["Only I follows", "Only II follows", "Neither I nor II follows", "Both I and II follow"],
    correct: 0,
    explanation: "A + A → A: All X are Z. All X are Z + No Z is W → A + E → E: No X is W. I follows. For II: No X is W + All W are V. X is outside W. W inside V. But X could be V without being W. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 91,
    difficulty: "Hard",
    question: "Statements: All squares are quadrilaterals. All quadrilaterals are polygons. Some polygons are regular. No regular shape is asymmetric.\nConclusions: I. All squares are polygons. II. Some polygons are not asymmetric.",
    options: ["Only I follows", "Only II follows", "Neither I nor II follows", "Both I and II follow"],
    correct: 3,
    explanation: "A + A → A: All squares are polygons (I follows). Some polygons are regular + No regular is asymmetric → I + E → O: Some polygons are not asymmetric (II follows). Both follow."
  },
  {
    id: 92,
    difficulty: "Very Hard",
    question: "Statements: Only a few engineers are managers. All managers are leaders. No leader is a follower.\nConclusions: I. Some engineers are not managers. II. Some engineers are not followers.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 2,
    explanation: "'Only a few engineers are managers' → Some engineers are managers + Some engineers are not managers. I follows directly. Some engineers are managers + All managers are leaders → I + A → I: Some engineers are leaders. Some engineers are leaders + No leader is a follower → I + E → O: Some engineers are not followers. II follows. Both follow."
  },
  {
    id: 93,
    difficulty: "Hard",
    question: "Statements: Some kings are wise. All wise people are just. All just people are fair.\nConclusions: I. Some kings are fair. II. All wise people are fair.",
    options: ["Only I follows", "Only II follows", "Neither I nor II follows", "Both I and II follow"],
    correct: 3,
    explanation: "All wise are just + All just are fair → A + A → A: All wise are fair (II follows). Some kings are wise + All wise are fair → I + A → I: Some kings are fair (I follows). Both follow."
  },
  {
    id: 94,
    difficulty: "Very Hard",
    question: "Statements: All A are B. All C are D. No B is D.\nConclusions: I. No A is C. II. No A is D.",
    options: ["Only I follows", "Only II follows", "Neither I nor II follows", "Both I and II follow"],
    correct: 3,
    explanation: "For II: All A are B + No B is D → A + E → E: No A is D. II follows. For I: No A is D (derived). All C are D → C ⊆ D. Since A ∩ D = ∅ and C ⊆ D, A ∩ C = ∅ → No A is C. I follows. Both follow."
  },
  {
    id: 95,
    difficulty: "Hard",
    question: "Statements: All tigers are carnivores. Some carnivores are fierce. All fierce things are feared.\nConclusions: I. Some carnivores are feared. II. Some tigers are feared.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 0,
    explanation: "Some carnivores are fierce + All fierce are feared → I + A → I: Some carnivores are feared (I follows). All tigers are carnivores + Some carnivores are fierce → A + I (predicate middle) → No valid conclusion about tigers-fierce/feared. II doesn't follow. Answer: Only I follows."
  },
  {
    id: 96,
    difficulty: "Very Hard",
    question: "Statements: All P are Q. Some Q are R. No R is S. Some S are T. All T are U.\nConclusions: I. Some Q are not S. II. Some S are U.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 2,
    explanation: "For I: Some Q are R + No R is S → I + E → O: Some Q are not S. I follows. For II: Some S are T + All T are U → I + A → I: Some S are U. II follows. Both follow."
  },
  {
    id: 97,
    difficulty: "Hard",
    question: "Statements: All gold is precious. All precious things are valuable. No valuable thing is worthless.\nConclusions: I. All gold is valuable. II. No gold is worthless.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 2,
    explanation: "A + A → A: All gold is valuable (I follows). All gold is valuable + No valuable is worthless → A + E → E: No gold is worthless (II follows). Both follow."
  },
  {
    id: 98,
    difficulty: "Very Hard",
    question: "Reverse Syllogism: Conclusion that must follow: 'No A is C.'\nPremise given: 'No B is C.'\nWhich missing premise makes this valid?",
    options: ["Some A are B", "All A are B", "No A is B", "All B are A"],
    correct: 1,
    explanation: "Need: [?] + No B is C → No A is C (E-type conclusion). For A + E → E: All A are B + No B is C → No A is C. The missing premise is 'All A are B.' Answer: All A are B."
  },
  {
    id: 99,
    difficulty: "Hard",
    question: "Statements: All apples are fruits. Some fruits are organic. All organic things are healthy. No healthy thing is toxic.\nConclusions: I. Some fruits are healthy. II. Some fruits are not toxic.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 2,
    explanation: "Some fruits are organic + All organic are healthy → I + A → I: Some fruits are healthy (I follows). Some fruits are healthy + No healthy is toxic → I + E → O: Some fruits are not toxic (II follows). Both follow."
  },
  {
    id: 100,
    difficulty: "Very Hard",
    question: "Statements: All X are Y. All Y are Z. Some Z are W. No W is V. All V are U.\nConclusions: I. All X are Z. II. It is possible that some X are U.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    correct: 2,
    explanation: "A + A → A: All X are Z (I follows). For II: All X are Z. Some Z are W. No W is V. All V are U. X is in Z. No definite chain connects X to V or U through negation. X could be U without being V or W. No definite negative between X and U exists. Possibility of 'Some X are U' is TRUE. II follows. Both follow."
  }
];
